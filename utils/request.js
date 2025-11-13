const BASE_URL = 'https://tea.qingnian8.com/api/bizhi'

const request = ({
	url,
	method = 'get',
	header = {},
	data
}) => {
	return new Promise((resolve, reject) => {
		uni.request({
			url: BASE_URL + url,
			header: {
				'access-key': 'qaz123',
				...header
			},
			data,
			method,
			timeout: '3000',
			success: (res) => {
				if (res.data.errCode == 0) {
					resolve(res.data)
				} else {
					uni.showToast({
						title: res.data.errMsg || '服务异常',
						icon: 'none'
					})
					reject(res.data)
				}
			},
			fail: (err) => {
				reject(err)
			}
		})
	})
}

export default request