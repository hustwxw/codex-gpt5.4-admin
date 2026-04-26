import { routeMetaMap } from '@/utils/navigation';

export interface TabPane {
  key: string;
  titleKey: string;
  closable: boolean;
}

export interface TabsState {
  activeKey: string;
  items: TabPane[];
}

const STORAGE_KEY = 'frame_admin_tabs';

const createDefaultState = (): TabsState => ({
  activeKey: '/dashboard',
  items: [
    {
      key: '/dashboard',
      titleKey: 'menu.dashboard',
      closable: false,
    },
  ],
});

const getPersistedState = (): TabsState => {
  if (typeof window === 'undefined') {
    return createDefaultState();
  }

  const raw = window.sessionStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return createDefaultState();
  }

  try {
    const parsed = JSON.parse(raw) as Partial<TabsState>;

    if (!parsed.items?.length || typeof parsed.activeKey !== 'string') {
      return createDefaultState();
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
    return createDefaultState();
  }
};

const model = {
  namespace: 'tabs',
  state: getPersistedState(),
  reducers: {
    openTab(state: TabsState, { payload }: { payload: { path: string } }) {
      const route = routeMetaMap.get(payload.path);

      if (!route) {
        return;
      }

      const existed = state.items.find((item) => item.key === payload.path);

      if (!existed) {
        state.items.push({
          key: payload.path,
          titleKey: route.titleKey,
          closable: route.tabClosable !== false,
        });
      }

      state.activeKey = payload.path;
    },
    setActiveKey(state: TabsState, { payload }: { payload: string }) {
      state.activeKey = payload;
    },
    closeTab(state: TabsState, { payload }: { payload: string }) {
      const currentIndex = state.items.findIndex((item) => item.key === payload);
      const currentTab = state.items[currentIndex];

      if (!currentTab || !currentTab.closable) {
        return;
      }

      state.items = state.items.filter((item) => item.key !== payload);

      if (state.activeKey === payload) {
        const fallback = state.items[currentIndex - 1] ?? state.items[currentIndex] ?? state.items[0];
        state.activeKey = fallback?.key ?? '/dashboard';
      }
    },
    resetTabs() {
      return createDefaultState();
    },
  },
};

export { STORAGE_KEY };
export default model;
