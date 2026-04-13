export type AppIconKey =
  | 'DashboardOutlined'
  | 'TeamOutlined'
  | 'SafetyCertificateOutlined'
  | 'SettingOutlined'
  | 'UserOutlined';

export interface AppRouteMeta {
  key: string;
  path: string;
  title: string;
  icon?: AppIconKey;
  component?: string;
  access?: string;
  hideInMenu?: boolean;
  tabClosable?: boolean;
  redirect?: string;
  children?: AppRouteMeta[];
}

const navigationTree: AppRouteMeta[] = [
  {
    key: 'dashboard',
    path: '/dashboard',
    title: '工作台',
    icon: 'DashboardOutlined',
    component: '@/pages/Dashboard',
    tabClosable: false,
  },
  {
    key: 'system',
    path: '/system',
    title: '系统管理',
    icon: 'SettingOutlined',
    access: 'canViewSystem',
    redirect: '/system/user',
    children: [
      {
        key: 'system-user',
        path: '/system/user',
        title: '用户管理',
        icon: 'TeamOutlined',
        component: '@/pages/System/User',
        access: 'canViewUser',
      },
      {
        key: 'system-role',
        path: '/system/role',
        title: '角色管理',
        icon: 'SafetyCertificateOutlined',
        component: '@/pages/System/Role',
        access: 'canViewRole',
      },
    ],
  },
  {
    key: 'profile',
    path: '/profile',
    title: '个人中心',
    icon: 'UserOutlined',
    component: '@/pages/Profile',
  },
];

export default navigationTree;