import request from "@/utils/request.js";

// 用户信息
export const apiGetUserInfo = () => {
	return request({
		url: '/userInfo'
	})
}