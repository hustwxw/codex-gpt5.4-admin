import type { CurrentUser } from '@/services/auth';

interface InitialState {
  currentUser?: CurrentUser;
}

export default function access(initialState: InitialState | undefined) {
  const currentUser = initialState?.currentUser;
  const roles = currentUser?.roles ?? [];
  const permissions = currentUser?.permissions ?? [];
  const isAdmin = roles.includes('admin');

  return {
    isLogin: Boolean(currentUser),
    canAdmin: isAdmin,
    canViewSystem: isAdmin || permissions.includes('system:view'),
    canViewUser: isAdmin || permissions.includes('user:view'),
    canViewRole: isAdmin || permissions.includes('role:view'),
  };
}