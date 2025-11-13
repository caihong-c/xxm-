import request from "../utils/request";

export const apiGetClassify = (data) => {
	return request({
		url: '/classify',
		data
	})
}
export const apiGetClassifyList = (data) => {
	return request({
		url: '/wallList',
		data
	})
}
// 评分下载列表
export const apiGetUserWallList = (data) => {
	return request({
		url: '/userWallList',
		data
	})
}