export default [
	{
		path: '/user',
		layout: false,
		routes: [
			{
				path: '/user/login',
				layout: false,
				name: 'login',
				component: './user/Login',
			},
			{
				path: '/user',
				redirect: '/user/login',
			},
		],
	},

	///////////////////////////////////
	// DEFAULT MENU
	{
		path: '/dashboard',
		name: 'Dashboard',
		component: './TrangChu',
		icon: 'HomeOutlined',
	},
	{
		path: '/gioi-thieu',
		name: 'About',
		component: './TienIch/GioiThieu',
		hideInMenu: true,
	},
	{
		path: '/random-user',
		name: 'RandomUser',
		component: './RandomUser',
		icon: 'ArrowsAltOutlined',
	},
	{
		path: '/todo-list',
		name: 'TodoList',
		icon: 'OrderedListOutlined',
		component: './TodoList',
	},
	{
		path: '/bai1',
		name: 'Bai1',
		icon: 'FileOutlined',
		component: './Bai1/Gamedoanso',
	},
	{
		path: '/bai2',
		name: 'Bai2',
		icon: 'FileOutlined',
		component: './Bai2',
	},
	{
		path: '/bai5',
		name: 'Bai5',
		icon: 'FileOutlined',
		component: './Bai5/applications',
	},
	{
		path: '/baitap',
		name: 'BaiTap',
		icon: 'FileOutlined',
		routes: [
			{
				path: '/baitap',
				component: './Baitap',
			},
			{
				path: '/baitap/van-bang',
				component: './Baitap/VanBang',
			},
			{
				path: '/baitap/so-van-bang',
				component: './Baitap/SoVanBang',
			},
			{
				path: '/baitap/tra-cuu',
				component: './Baitap/TraCuu',
			},
			{
				path: '/baitap/cau-hinh',
				component: './Baitap/CauHinh',
			},
		],
	},

	// DANH MUC HE THONG
	// {
	// 	name: 'DanhMuc',
	// 	path: '/danh-muc',
	// 	icon: 'copy',
	// 	routes: [
	// 		{
	// 			name: 'ChucVu',
	// 			path: 'chuc-vu',
	// 			component: './DanhMuc/ChucVu',
	// 		},
	// 	],
	// },

	{
		path: '/notification',
		routes: [
			{
				path: './subscribe',
				exact: true,
				component: './ThongBao/Subscribe',
			},
			{
				path: './check',
				exact: true,
				component: './ThongBao/Check',
			},
			{
				path: './',
				exact: true,
				component: './ThongBao/NotifOneSignal',
			},
		],
		layout: false,
		hideInMenu: true,
	},
	{
		path: '/',
	},
	{
		path: '/403',
		component: './exception/403/403Page',
		layout: false,
	},
	{
		path: '/hold-on',
		component: './exception/DangCapNhat',
		layout: false,
	},
	{
		component: './exception/404',
	},
];
