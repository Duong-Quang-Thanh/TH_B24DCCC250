// https://umijs.org/config/
import { defineConfig } from 'umi';
import defaultSettings from './config/defaultSettings';
import routes from './config/routes';

export default defineConfig({
	hash: true,
	dynamicImport: {
		loading: '@ant-design/pro-layout/es/PageLoading',
	},
	targets: {
		ie: 11,
	},
	routes,
	theme: {
		'primary-color': defaultSettings.primaryColor,
		'border-radius-base': defaultSettings.borderRadiusBase,
	},
	title: false,
	ignoreMomentLocale: true,
	manifest: {
		basePath: '/',
	},
	fastRefresh: {},
	exportStatic: {},
	define: Object.entries(process.env).reduce((result: any, [key, value]) => {
		if (key.startsWith('APP_CONFIG_')) {
			return {
				...result,
				[key]: value,
			};
		}
		return result;
	}, {}),
});
