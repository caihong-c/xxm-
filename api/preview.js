import request from "@/utils/request.js";

// 评分
export const apiSetupScore = (data) => {
	return request({
		url: '/setupScore',
		data
	})
}
// 壁纸下载
export const apiDownloadWall = (data) => {
	return request({
		url: '/downloadWall',
		data
	})
}