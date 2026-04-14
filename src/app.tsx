import Footer from '@/components/Footer';
import RightContent from '@/components/RightContent';
import { notification } from 'antd';
import 'moment/locale/vi';
import type { RunTimeLayoutConfig } from 'umi';
import { history } from 'umi';
import ErrorBoundary from './components/ErrorBoundary';
// import LoadingPage from './components/Loading';
import { OIDCBounder } from './components/OIDCBounder';
import OneSignalBounder from './components/OneSignalBounder';
import TechnicalSupportBounder from './components/TechnicalSupportBounder';
import NotAccessible from './pages/exception/403';
import NotFoundContent from './pages/exception/404';
import './styles/global.less';
import { currentRole } from './utils/ip';

// ProLayout configuration
export const layout: RunTimeLayoutConfig = ({ initialState }) => ({
	unAccessible: (
		<OIDCBounder>
			<TechnicalSupportBounder>
				<NotAccessible />
			</TechnicalSupportBounder>
		</OIDCBounder>
	),
	noFound: <NotFoundContent />,
	rightContentRender: () => <RightContent />,
	disableContentMargin: false,
	footerRender: () => <Footer />,
	onPageChange: () => {
		if (initialState?.currentUser) {
			const { location } = history;
			if (
				currentRole &&
				!initialState?.authorizedPermissions?.find((item) => item.rsname === currentRole)
			) {
				history.push('/403');
			}
		}
	},
});
