import {
  DashboardOutlined,
  SafetyCertificateOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from '@ant-design/icons';
import type { MenuProps } from 'antd';
import navigationTree, { type AppIconKey, type AppRouteMeta } from '@/constants/navigation';

const iconMap: Record<AppIconKey, JSX.Element> = {
  DashboardOutlined: <DashboardOutlined />,
  TeamOutlined: <TeamOutlined />,
  SafetyCertificateOutlined: <SafetyCertificateOutlined />,
  SettingOutlined: <SettingOutlined />,
  UserOutlined: <UserOutlined />,
};

export interface FlatRouteMeta extends AppRouteMeta {
  parentPath?: string;
}

export const flattenRoutes = (nodes: AppRouteMeta[], parentPath?: string): FlatRouteMeta[] =>
  nodes.flatMap((node) => {
    const current: FlatRouteMeta[] = node.component
      ? [
          {
            ...node,
            parentPath,
          },
        ]
      : [];

    return current.concat(flattenRoutes(node.children ?? [], node.path));
  });

export const flatRouteList = flattenRoutes(navigationTree);
export const routeMetaMap = new Map(flatRouteList.map((route) => [route.path, route]));

export const buildMenuItems = (nodes: AppRouteMeta[]): MenuProps['items'] =>
  nodes
    .filter((node) => !node.hideInMenu)
    .map((node) => ({
      key: node.path,
      icon: node.icon ? iconMap[node.icon] : undefined,
      label: node.title,
      children: node.children ? buildMenuItems(node.children) : undefined,
    }));

export const menuItems = buildMenuItems(navigationTree);

export const findRouteChain = (pathname: string, nodes = navigationTree): AppRouteMeta[] => {
  for (const node of nodes) {
    if (node.path === pathname) {
      return [node];
    }

    if (node.children) {
      const childChain = findRouteChain(pathname, node.children);

      if (childChain.length) {
        return [node, ...childChain];
      }
    }
  }

  return [];
};

export const findAncestorMenuKeys = (pathname: string) =>
  findRouteChain(pathname)
    .slice(0, -1)
    .map((item) => item.path);