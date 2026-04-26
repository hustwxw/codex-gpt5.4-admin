export interface CurrentUser {
  id: string;
  name: string;
  avatar: string;
  roles: string[];
  permissions: string[];
}

export interface LoginPayload {
  username: string;
  password: string;
}

const TOKEN_KEY = 'frame_admin_token';
const USER_KEY = 'frame_admin_user';
const canUseDOM = typeof window !== 'undefined';

/**
 * 认证服务 - MOCK 数据
 *
 * ⚠️ 注意：此文件仅用于本地开发演示！
 * 生产环境请替换为真实的 API 调用和后端认证服务。
 */

// MOCK 用户数据（密码验证在 mock 层面跳过，仅用于演示）
const mockUsers: Record<string, CurrentUser> = {
  admin: {
    id: '1',
    name: 'Alex Chen',
    avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=Admin',
    roles: ['admin'],
    permissions: ['system:view', 'user:view', 'role:view'],
  },
  editor: {
    id: '2',
    name: 'Mia Wang',
    avatar: 'https://api.dicebear.com/9.x/initials/svg?seed=Editor',
    roles: ['editor'],
    permissions: ['user:view'],
  },
};

const wait = (ms: number) =>
  new Promise((resolve) => {
    if (!canUseDOM) {
      resolve(undefined);
      return;
    }

    window.setTimeout(resolve, ms);
  });

export const getToken = () => (canUseDOM ? window.localStorage.getItem(TOKEN_KEY) : null);

export const setToken = (token: string) => {
  if (canUseDOM) {
    window.localStorage.setItem(TOKEN_KEY, token);
  }
};

export const clearToken = () => {
  if (canUseDOM) {
    window.localStorage.removeItem(TOKEN_KEY);
  }
};

export const getCurrentUser = (): CurrentUser | undefined => {
  if (!canUseDOM) {
    return undefined;
  }

  const raw = window.localStorage.getItem(USER_KEY);

  if (!raw) {
    return undefined;
  }

  try {
    return JSON.parse(raw) as CurrentUser;
  } catch {
    return undefined;
  }
};

export const setCurrentUser = (user: CurrentUser) => {
  if (canUseDOM) {
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
  }
};

export const clearCurrentUser = () => {
  if (canUseDOM) {
    window.localStorage.removeItem(USER_KEY);
  }
};

export const login = async ({ username }: LoginPayload) => {
  await wait(350);
  const normalized = username.trim().toLowerCase();
  const user = mockUsers[normalized] ?? mockUsers.editor;

  setToken(`mock-token-${normalized || 'guest'}`);
  setCurrentUser(user);

  return user;
};

export const logout = () => {
  clearToken();
  clearCurrentUser();
};
