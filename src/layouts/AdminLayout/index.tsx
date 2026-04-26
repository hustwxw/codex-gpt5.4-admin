import {
  BellOutlined,
  LogoutOutlined,
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  ReloadOutlined,
} from '@ant-design/icons';
import { history, Outlet, useLocation, useModel } from '@umijs/max';
import { Avatar, Breadcrumb, Button, Dropdown, Layout, Menu, Space, Spin, Tabs, Tooltip, theme } from 'antd';
import type { TabsProps } from 'antd';
import classNames from 'classnames';
import { useEffect, useMemo, useState } from 'react';
import LocaleSwitch from '@/components/LocaleSwitch';
import navigationTree from '@/constants/navigation';
import { useAppIntl } from '@/locales';
import { logout } from '@/services/auth';
import { buildMenuItems, findAncestorMenuKeys, findRouteChain, routeMetaMap } from '@/utils/navigation';
import styles from './index.module.less';

interface LayoutTabPane {
  key: string;
  titleKey: string;
  closable: boolean;
}

interface LayoutTabsState {
  activeKey: string;
  items: LayoutTabPane[];
}

const STORAGE_KEY = 'frame_admin_tabs';

/** 关闭 Tab 时获取回退的 Tab */
const getTabFallback = (
  items: LayoutTabPane[],
  currentKey: string,
): LayoutTabPane => {
  const currentIndex = items.findIndex((item) => item.key === currentKey);
  return (
    items[currentIndex - 1] ??
    items[currentIndex] ??
    items[0] ?? { key: '/dashboard', titleKey: 'menu.dashboard', closable: false }
  );
};

const createDefaultTabs = (): LayoutTabsState => ({
  activeKey: '/dashboard',
  items: [
    {
      key: '/dashboard',
      titleKey: 'menu.dashboard',
      closable: false,
    },
  ],
});

const getPersistedTabs = (): LayoutTabsState => {
  if (typeof window === 'undefined') {
    return createDefaultTabs();
  }

  const raw = window.sessionStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return createDefaultTabs();
  }

  try {
    const parsed = JSON.parse(raw) as Partial<LayoutTabsState>;

    if (!Array.isArray(parsed.items) || !parsed.items.length || typeof parsed.activeKey !== 'string') {
      return createDefaultTabs();
    }

    return {
      activeKey: parsed.activeKey,
      items: parsed.items.map((item) => ({
        key: item.key ?? '/dashboard',
        titleKey: item.titleKey ?? routeMetaMap.get(item.key ?? '')?.titleKey ?? 'menu.dashboard',
        closable: item.closable ?? item.key !== '/dashboard',
      })),
    };
  } catch {
    return createDefaultTabs();
  }
};

const AdminLayout = () => {
  const location = useLocation();
  const { initialState, refresh } = useModel('@@initialState');
  const { token } = theme.useToken();
  const { t } = useAppIntl();
  const currentUser = initialState?.currentUser;
  const [collapsed, setCollapsed] = useState(false);
  const [openKeys, setOpenKeys] = useState<string[]>(findAncestorMenuKeys(location.pathname));
  const [tabs, setTabs] = useState<LayoutTabsState>(getPersistedTabs);
  // 标记初始状态是否已解析，避免异步加载期间内容闪烁
  const [isReady, setIsReady] = useState(false);

  const menuItems = useMemo(() => buildMenuItems(navigationTree, t), [t]);

  const breadcrumbItems = useMemo(
    () => findRouteChain(location.pathname).map((item) => ({ title: t(item.titleKey) })),
    [location.pathname, t],
  );

  const tabItems = useMemo<TabsProps['items']>(
    () =>
      tabs.items.map((item) => ({
        key: item.key,
        label: t(item.titleKey),
        closable: item.closable,
      })),
    [tabs.items, t],
  );

  // 等待 initialState 解析完成
  useEffect(() => {
    if (initialState !== undefined) {
      setIsReady(true);
    }
  }, [initialState]);

  useEffect(() => {
    if (isReady && !currentUser) {
      const redirect = encodeURIComponent(window.location.pathname);
      history.replace(`/login?redirect=${redirect}`);
    }
  }, [isReady, currentUser]);

  useEffect(() => {
    const routeMeta = routeMetaMap.get(location.pathname);

    if (!routeMeta) {
      return;
    }

    setTabs((prev) => {
      const existed = prev.items.some((item) => item.key === location.pathname);
      const nextItems = existed
        ? prev.items
        : prev.items.concat({
            key: location.pathname,
            titleKey: routeMeta.titleKey,
            closable: routeMeta.tabClosable !== false,
          });

      return {
        activeKey: location.pathname,
        items: nextItems,
      };
    });
    setOpenKeys(findAncestorMenuKeys(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(tabs));
    }
  }, [tabs]);

  const handleLogout = async () => {
    logout();
    setTabs(createDefaultTabs());
    await refresh();
    history.replace('/login');
  };

// 初始状态未解析或无用户时显示 loading
  if (!isReady || !currentUser) {
    return (
      <div style={{ display: 'grid', placeItems: 'center', minHeight: '100vh', background: '#f3f6fb' }}>
        <Spin size="large" />
      </div>
    );
  }

  return (
    <Layout className={styles.shell}>
      <Layout.Sider
        className={styles.sider}
        collapsible
        collapsed={collapsed}
        trigger={null}
        width={248}
        collapsedWidth={76}
      >
        <div className={classNames(styles.brand, collapsed && styles.brandCollapsed)}>
          <div className={styles.brandBadge}>F</div>
          {!collapsed && (
            <div>
              <div className={styles.brandTitle}>Frame Admin</div>
              <div className={styles.brandDesc}>{t('layout.brandDesc')}</div>
            </div>
          )}
        </div>

        <Menu
          mode="inline"
          theme="dark"
          items={menuItems}
          selectedKeys={[location.pathname]}
          openKeys={openKeys}
          onOpenChange={(keys) => setOpenKeys(keys as string[])}
          onClick={({ key }) => history.push(String(key))}
        />
      </Layout.Sider>

      <Layout>
        <Layout.Header className={styles.header}>
          <Space size={16}>
            <Button
              type="text"
              size="large"
              icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
              onClick={() => setCollapsed((prev) => !prev)}
            />
            <Breadcrumb items={breadcrumbItems} />
          </Space>

          <Space size={12}>
            <LocaleSwitch size="small" />
            <Tooltip title={t('layout.refreshUser')}>
              <Button type="text" icon={<ReloadOutlined />} onClick={() => refresh()} />
            </Tooltip>
            <Tooltip title={t('layout.notifications')}>
              <Button type="text" icon={<BellOutlined />} />
            </Tooltip>
            <Dropdown
              menu={{
                items: [
                  {
                    key: 'logout',
                    label: t('layout.logout'),
                    icon: <LogoutOutlined />,
                    onClick: handleLogout,
                  },
                ],
              }}
            >
              <Space className={styles.userBlock}>
                <Avatar src={currentUser.avatar} size={36}>
                  {currentUser.name.slice(0, 1)}
                </Avatar>
                <div className={styles.userText}>
                  <div className={styles.userName}>{currentUser.name}</div>
                  <div className={styles.userRole}>
                    {currentUser.roles.map((role) => t(`page.users.role.${role}`)).join(' / ') || initialState?.settings.appName}
                  </div>
                </div>
              </Space>
            </Dropdown>
          </Space>
        </Layout.Header>

        <div className={styles.tabsBar} style={{ background: token.colorBgContainer }}>
          <Tabs
            type="editable-card"
            hideAdd
            activeKey={tabs.activeKey}
            items={tabItems}
            onChange={(key) => {
              setTabs((prev) => ({ ...prev, activeKey: key }));
              history.push(key);
            }}
            onEdit={(targetKey, action) => {
              if (action !== 'remove') {
                return;
              }

              setTabs((prev) => {
                const currentKey = String(targetKey);
                const currentTab = prev.items.find((item) => item.key === currentKey);

                if (!currentTab || !currentTab.closable) {
                  return prev;
                }

                const nextItems = prev.items.filter((item) => item.key !== currentKey);
                const fallback = getTabFallback(nextItems, currentKey);

                const nextState = {
                  activeKey: prev.activeKey === currentKey ? fallback.key : prev.activeKey,
                  items: nextItems.length ? nextItems : createDefaultTabs().items,
                };

                if (prev.activeKey === currentKey) {
                  history.push(nextState.activeKey);
                }

                return nextState;
              });
            }}
          />
        </div>

        <Layout.Content className={styles.content}>
          <div className={styles.contentInner}>
            <Outlet />
          </div>
        </Layout.Content>
      </Layout>
    </Layout>
  );
};

export default AdminLayout;
