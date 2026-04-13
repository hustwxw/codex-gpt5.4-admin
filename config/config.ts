import { defineConfig } from '@umijs/max';
import routes from './routes';

export default defineConfig({
  antd: {},
  access: {},
  model: {},
  request: {},
  initialState: {},
  dva: {
    immer: {},
  },
  routes,
  fastRefresh: true,
  npmClient: 'npm',
});