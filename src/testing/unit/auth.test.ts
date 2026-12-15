import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { AuthProvider, useAuth } from '../../interface/contexts/AuthContext';

// Mock fetch globally
global.fetch = vi.fn();

describe('AuthContext', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <AuthProvider>{children}</AuthProvider>
  );

  it('should initialize with null user and loading true', () => {
    const { result } = renderHook(() => useAuth(), { wrapper });
    
    expect(result.current.user).toBeNull();
    expect(result.current.isLoading).toBe(true);
  });

  it('should load user from token on init', async () => {
    const mockUser = {
      id: '123',
      institution_id: 'inst-1',
      email: 'test@example.com',
      full_name: 'Test User',
      role: 'student' as const
    };

    (fetch as vi.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });

    localStorage.setItem('auth_token', 'valid-token');

    const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
    
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    
    expect(result.current.user).toEqual(mockUser);
    expect(fetch).toHaveBeenCalledWith('/api/auth/me', {
      headers: { Authorization: 'Bearer valid-token' }
    });
  });

  it('should clear token on failed auth', async () => {
    (fetch as vi.Mock).mockResolvedValueOnce({
      ok: false,
      status: 401
    });

    localStorage.setItem('auth_token', 'invalid-token');

    const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
    
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    
    expect(result.current.user).toBeNull();
    expect(localStorage.getItem('auth_token')).toBeNull();
  });

  it('should login successfully', async () => {
    const mockUser = {
      id: '123',
      institution_id: 'inst-1',
      email: 'test@example.com',
      full_name: 'Test User',
      role: 'student' as const
    };

    (fetch as vi.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ token: 'new-token', user: mockUser })
    });

    const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
    
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    
    await act(async () => {
      await result.current.login('test@example.com', 'password');
    });
    
    expect(result.current.user).toEqual(mockUser);
    expect(localStorage.getItem('auth_token')).toBe('new-token');
  });

  it('should throw on login failure', async () => {
    (fetch as vi.Mock).mockResolvedValueOnce({
      ok: false,
      json: async () => ({ message: 'Invalid credentials' })
    });

    const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
    
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    
    await expect(
      act(async () => {
        await result.current.login('test@example.com', 'wrong');
      })
    ).rejects.toThrow('Invalid credentials');
  });

  it('should logout and clear user', async () => {
    const mockUser = {
      id: '123',
      institution_id: 'inst-1',
      email: 'test@example.com',
      full_name: 'Test User',
      role: 'student' as const
    };

    (fetch as vi.Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => mockUser
    });

    localStorage.setItem('auth_token', 'valid-token');

    const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
    
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.user).toEqual(mockUser);
    
    act(() => {
      result.current.logout();
    });
    
    expect(result.current.user).toBeNull();
    expect(localStorage.getItem('auth_token')).toBeNull();
  });

  describe('hasRole', () => {
    it('should return false when no user', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });
      expect(result.current.hasRole('student')).toBe(false);
    });

    it('should check single role', async () => {
      const mockUser = {
        id: '123',
        institution_id: 'inst-1',
        email: 'test@example.com',
        full_name: 'Test User',
        role: 'admin' as const
      };

      (fetch as vi.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      localStorage.setItem('auth_token', 'valid-token');

      const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));
      
      expect(result.current.hasRole('admin')).toBe(true);
      expect(result.current.hasRole('student')).toBe(false);
    });

    it('should check multiple roles', async () => {
      const mockUser = {
        id: '123',
        institution_id: 'inst-1',
        email: 'test@example.com',
        full_name: 'Test User',
        role: 'faculty' as const
      };

      (fetch as vi.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      localStorage.setItem('auth_token', 'valid-token');

      const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));
      
      expect(result.current.hasRole(['faculty', 'staff'])).toBe(true);
      expect(result.current.hasRole(['admin', 'super_admin'])).toBe(false);
    });
  });

  describe('hasPermission', () => {
    it('should return false when no user', () => {
      const { result } = renderHook(() => useAuth(), { wrapper });
      expect(result.current.hasPermission('users.read')).toBe(false);
    });

    it('should grant all permissions to super_admin', async () => {
      const mockUser = {
        id: '123',
        institution_id: 'inst-1',
        email: 'test@example.com',
        full_name: 'Test User',
        role: 'super_admin' as const
      };

      (fetch as vi.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      localStorage.setItem('auth_token', 'valid-token');

      const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));
      
      expect(result.current.hasPermission('any.permission')).toBe(true);
      expect(result.current.hasPermission('users.delete', 'resource-123')).toBe(true);
    });

    it('should check admin permissions', async () => {
      const mockUser = {
        id: '123',
        institution_id: 'inst-1',
        email: 'test@example.com',
        full_name: 'Test User',
        role: 'admin' as const
      };

      (fetch as vi.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      localStorage.setItem('auth_token', 'valid-token');

      const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));
      
      expect(result.current.hasPermission('users.create')).toBe(true);
      expect(result.current.hasPermission('courses.read')).toBe(true);
      expect(result.current.hasPermission('fees.payments.create')).toBe(true);
      expect(result.current.hasPermission('placements.applications.manage')).toBe(true);
    });

    it('should check faculty permissions', async () => {
      const mockUser = {
        id: '123',
        institution_id: 'inst-1',
        email: 'test@example.com',
        full_name: 'Test User',
        role: 'faculty' as const
      };

      (fetch as vi.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      localStorage.setItem('auth_token', 'valid-token');

      const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));
      
      expect(result.current.hasPermission('courses.faculty.read')).toBe(true);
      expect(result.current.hasPermission('assessments.faculty.create')).toBe(true);
      expect(result.current.hasPermission('enrollments.faculty.read')).toBe(true);
      expect(result.current.hasPermission('users.delete')).toBe(false);
    });

    it('should check student permissions', async () => {
      const mockUser = {
        id: '123',
        institution_id: 'inst-1',
        email: 'test@example.com',
        full_name: 'Test User',
        role: 'student' as const
      };

      (fetch as vi.Mock).mockResolvedValueOnce({
        ok: true,
        json: async () => mockUser
      });

      localStorage.setItem('auth_token', 'valid-token');

      const { result, waitFor } = renderHook(() => useAuth(), { wrapper });
      await waitFor(() => expect(result.current.isLoading).toBe(false));
      
      expect(result.current.hasPermission('self.read')).toBe(true);
      expect(result.current.hasPermission('courses.student.read')).toBe(true);
      expect(result.current.hasPermission('enrollments.self.create')).toBe(true);
      expect(result.current.hasPermission('submissions.student.create')).toBe(true);
      expect(result.current.hasPermission('users.create')).toBe(false);
    });
  });
});