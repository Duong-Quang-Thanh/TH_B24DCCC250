import { defineConfig } from 'umi';

export default defineConfig({
  hash: true,

  routes: [],

  theme: {
    'primary-color': '#1890ff',
  },

  define: {
    'process.env.APP_CONFIG_PRIMARY_COLOR': '#1890ff',
  },

  fastRefresh: {},
});