import request from "@/utils/request.js";

// 资讯详情
export const apiGetallNewsDetail = (data) => {
	return request({
		url: '/wallNewsDetail',
		data
	})
}