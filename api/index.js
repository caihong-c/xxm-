import request from "@/utils/request.js"

export const apiGetBanner = () => {
	return request({
		url: '/homeBanner'
	})
}
export const apiGetRandom = () => {
	return request({
		url: '/randomWall'
	})
}
export const apiGetWallNews = (data) => {
	return request({
		url: '/wallNewsList',
		data
	})
}
// 搜索
export const apiGetSearchWall = (data) => {
	return request({
		url: '/searchWall',
		data
	})
}