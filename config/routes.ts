import navigationTree, { type AppRouteMeta } from '../src/constants/navigation';

type UmiRoute = {
  path?: string;
  redirect?: string;
  component?: string;
  routes?: UmiRoute[];
  access?: string;
  name?: string;
  layout?: boolean;
};

const collectPageRoutes = (nodes: AppRouteMeta[]): UmiRoute[] =>
  nodes.flatMap((node) => {
    const current: UmiRoute[] = node.component
      ? [
          {
            path: node.path,
            component: node.component,
            access: node.access,
            name: node.key,
          },
        ]
      : [];

    return [...current, ...collectPageRoutes(node.children ?? [])];
  });

const collectRedirectRoutes = (nodes: AppRouteMeta[]): UmiRoute[] =>
  nodes.flatMap((node) => {
    const current: UmiRoute[] = node.redirect
      ? [
          {
            path: node.path,
            redirect: node.redirect,
            access: node.access,
            name: node.key,
          },
        ]
      : [];

    return [...current, ...collectRedirectRoutes(node.children ?? [])];
  });

const routes: UmiRoute[] = [
  {
    path: '/login',
    component: '@/pages/Login',
    layout: false,
  },
  {
    path: '/',
    component: '@/layouts/AdminLayout',
    routes: [
      {
        path: '/',
        redirect: '/dashboard',
      },
      ...collectRedirectRoutes(navigationTree),
      ...collectPageRoutes(navigationTree),
      {
        path: '/403',
        component: '@/pages/403',
        name: '403',
      },
      {
        path: '*',
        component: '@/pages/404',
        name: '404',
      },
    ],
  },
];

export default routes;
