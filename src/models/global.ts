import type { CurrentUser } from '@/services/auth';

export interface GlobalState {
  collapsed: boolean;
  currentUser?: CurrentUser;
}

const model = {
  namespace: 'global',
  state: {
    collapsed: false,
    currentUser: undefined,
  } as GlobalState,
  reducers: {
    setCollapsed(state: GlobalState, { payload }: { payload: boolean }) {
      state.collapsed = payload;
    },
    setCurrentUser(state: GlobalState, { payload }: { payload?: CurrentUser }) {
      state.currentUser = payload;
    },
  },
};

export default model;