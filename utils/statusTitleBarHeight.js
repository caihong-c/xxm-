const SYSTEM_INFO = uni.getSystemInfoSync()

export const getStatusBarHeight = () => SYSTEM_INFO.statusBarHeight || 15
export const getTitleBarHight = () => {
	 // #ifdef MP-WEIXIN
	 const MENU_INFO = uni.getMenuButtonBoundingClientRect()
	return (MENU_INFO.top - getStatusBarHeight()) * 2 + MENU_INFO.height
	// #endif
	// #ifndef MP-WEIXIN
	return 40
	// #endif
}