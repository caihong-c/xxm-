<template>
	<view class="classList">
		<view class="content">
			<navigator :url="'/pages/preview/preview?id=' + item._id" class="item" v-for="item in list" :key="item._id">
				<image :src="item.smallPicurl" mode="aspectFill"></image>
			</navigator>
		</view>
		<view class="loadingLayout">
			<uni-load-more :status="status"></uni-load-more>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		onLoad,
		onShow,
		onReachBottom,
		onShareAppMessage
	} from "@dcloudio/uni-app"
	import {
		apiGetClassifyList,
		apiGetUserWallList
	} from "@/api/classify.js"

	let list = ref([])
	let queryParams = ref({
		pageNum: 1,
		pageSize: 12,
	})
	let total = ref(0)
	let status = ref('loading')
	let name = ref('')

	onLoad((option) => {
		uni.setNavigationBarTitle({
			title: option.name
		})
		name.value = option.name
		if (option?.type) {
			queryParams.value.type = option.type
			getUserWallList()
		} else {
			queryParams.value.classid = option.classid || option.id
			getClassifyList()

		}
	})

	onReachBottom(() => {
		if (queryParams.value.pageNum * queryParams.value.pageSize < total.value) {

			queryParams.value.pageNum++
			status.value = 'loading'
			getClassifyList()
		} else {
			status.value = 'noMore'
		}

	})

	const getClassifyList = async () => {
		const res = await apiGetClassifyList(queryParams.value)
		list.value = [...list.value, ...res.data]
		total.value = res.total
		uni.setStorageSync('classifyList', list.value)
		if (queryParams.value.pageNum * queryParams.value.pageSize >= total.value) status.value = 'noMore'
	}
	const getUserWallList = async () => {
		const res = await apiGetUserWallList(queryParams.value)
		list.value = [...list.value, ...res.data]
		total.value = res.data.length
		uni.setStorageSync('classifyList', list.value)
		if (queryParams.value.pageNum * queryParams.value.pageSize >= total.value) status.value = 'noMore'
	}

	// 分享给朋友
	onShareAppMessage(() => {
		return {
			title: '咸虾米壁纸',
			path: '/pages/classList/classList?classid=' + queryParams.value.classid + '&name=' + name.value
		}
	})
</script>

<style lang="scss" scoped>
	.classList {
		padding: 5rpx;

		.content {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 5rpx;
			overflow: auto;

			.item {
				height: 440rpx;
				border-radius: 15rpx;
				overflow: hidden;

				image {
					width: 100%;
					height: 100%;
					display: block;
				}
			}
		}
	}
</style>