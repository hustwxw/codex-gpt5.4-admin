export type AppIconKey =
  | 'DashboardOutlined'
  | 'TeamOutlined'
  | 'SafetyCertificateOutlined'
  | 'SettingOutlined'
  | 'UserOutlined';

export interface AppRouteMeta {
  key: string;
  path: string;
  titleKey: string;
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
    titleKey: 'menu.dashboard',
    icon: 'DashboardOutlined',
    component: '@/pages/Dashboard',
    tabClosable: false,
  },
  {
    key: 'system',
    path: '/system',
    titleKey: 'menu.system',
    icon: 'SettingOutlined',
    access: 'canViewSystem',
    redirect: '/system/user',
    children: [
      {
        key: 'system-user',
        path: '/system/user',
        titleKey: 'menu.system.user',
        icon: 'TeamOutlined',
        component: '@/pages/System/User',
        access: 'canViewUser',
      },
      {
        key: 'system-role',
        path: '/system/role',
        titleKey: 'menu.system.role',
        icon: 'SafetyCertificateOutlined',
        component: '@/pages/System/Role',
        access: 'canViewRole',
      },
    ],
  },
  {
    key: 'profile',
    path: '/profile',
    titleKey: 'menu.profile',
    icon: 'UserOutlined',
    component: '@/pages/Profile',
  },
];

export default navigationTree;
