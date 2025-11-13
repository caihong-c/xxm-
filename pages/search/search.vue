<template>
	<view class="searchLayout">
		<view class="">
			<uni-search-bar @confirm="search" :focus="true" v-model="searchValue" @cancel="cancel" @clear="clear">
			</uni-search-bar>
		</view>
		<view class="search" v-if="searchList.length > 0 && !isSearch">
			<view class="hearder">
				<view class="title">最近搜索</view>
				<uni-icons type="trash" size="24" color="#777" @click="handleDelete"></uni-icons>
			</view>
			<view class="content">
				<view class="item" v-for="item in searchList" :key="item" @click="handleSearch(item)">{{item}}</view>
			</view>
		</view>
		<view class="search" v-show="!isSearch">
			<view class="hearder">
				<view class="title">热门搜索</view>
			</view>
			<view class="content">
				<view class="item" v-for="item in hotList" :key="item" @click="handleSearch(item)">{{item}}</view>
			</view>
		</view>
		<view class="empty" v-show="isSearch && !data.length">
			<blue-empty img="../../static/logo.png" text="没有找到搜索结果" imgSize="200" />
		</view>
		<view class="list">
			<image :src="item.smallPicurl" mode="aspectFill" v-for="item in data" :key="item._id"
				@click="handlePreview(item)"></image>
		</view>
		<view class="loadingLayout" v-show="isSearch && searchValue && data.length > 0">
			<uni-load-more :status="status"></uni-load-more>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		apiGetSearchWall
	} from "@/api/index.js"
	import {
		onReachBottom
	} from "@dcloudio/uni-app"

	let searchValue = ref(null)
	let searchList = ref(uni.getStorageSync('searchList') || [])
	let hotList = ref(['美女', '动漫'])
	let queryParams = ref({
		pageNum: 1,
		pageSize: 12,
		keyword: ''
	})
	let total = ref(0)
	let status = ref('loading')
	let data = ref([])
	let isSearch = ref(false)

	const searchData = async () => {
		try {
			uni.showLoading({
				title: '加载中'
			})
			isSearch.value = true
			queryParams.value.keyword = searchValue.value
			const res = await apiGetSearchWall(queryParams.value)
			data.value = [...data.value, ...res.data]
			total.value = res.total
			if (queryParams.value.pageNum * queryParams.value.pageSize >= total.value) status.value = 'noMore'
		} catch (e) {
			//TODO handle the exception
		} finally {
			uni.hideLoading()
		}
	}

	const search = (e) => {
		if (searchValue.value) {
			queryParams.value.pageNum = 1
			data.value = []
			searchData()
			searchList.value = [...new Set([e.value, ...searchList.value])].slice(0, 10)
			uni.setStorageSync('searchList', searchList.value)
		} else {
			uni.showToast({
				title: '请输入搜索内容',
				icon: 'none'
			})
		}
	}
	const cancel = () => {
		isSearch.value = false
		data.value = []
	}
	const clear = () => {
		isSearch.value = false
		data.value = []
	}

	const handleDelete = () => {
		uni.showModal({
			title: '温馨提示',
			content: '确定删除最近搜索记录吗？',
			success: (res) => {
				if (res.confirm) {
					uni.removeStorageSync('searchList')
					searchList.value = []
				}
			},
		})
	}

	const handleSearch = (item) => {
		queryParams.value.pageNum = 1
		searchValue.value = item
		data.value = []
		searchList.value = [...new Set([item, ...searchList.value])].slice(0,10)
		uni.setStorageSync('searchList', searchList.value)
		searchData()
	}

	const handlePreview = item => {
		uni.setStorageSync('classifyList', [item])
		uni.navigateTo({
			url: '/pages/preview/preview?id=' + item._id
		})
	}

	onReachBottom(() => {
		console.log('触底');
		if (queryParams.value.pageNum * queryParams.value.pageSize >= total.value) {
			status.value = 'noMore'
		} else {
			queryParams.value.pageNum++
			status.value = 'loading'
			searchData()
		}
	})
</script>

<style lang="scss" scoped>
	.searchLayout {
		width: 750rpx;

		.search {
			padding: 30rpx 30rpx 0;

			.hearder {
				display: flex;
				justify-content: space-between;

				.title {
					font-size: 32rpx;
					color: #777;
				}
			}

			.content {
				margin-top: 30rpx;
				display: flex;

				.item {
					background-color: #f3f3f3;
					font-size: 28rpx;
					border-radius: 30rpx;
					margin-right: 10rpx;
					color: #484848;
					padding: 8rpx 20rpx;

					&:last-child {
						margin-right: 0;
					}
				}
			}
		}

		.list {
			width: 100%;
			padding: 15rpx;
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 15rpx;

			image {
				width: 100%;
				height: 340rpx;
			}
		}
	}
</style>