<template>
	<view class="Layout pageBg">
		<custom-nav-bar title="首页"></custom-nav-bar>
		<view class="banner">
			<swiper :indicator-dots="true" indicator-color="rgba(255, 255, 255, 0.3)" indicator-active-color="#fff"
				:autoplay="true" :interval="3000" :circular="true" :duration="1000">
				<swiper-item v-for="item in bannerList" :key="item._id">
					<view class="swiper-item">
						<image :src="item.picurl" mode="aspectFill" @click="goToClassify(item)"></image>
					</view>
				</swiper-item>
			</swiper>
		</view>
		<view class="notice">
			<view class="left">
				<uni-icons type="sound-filled" size="20"></uni-icons>
				<text>公告</text>
			</view>
			<view class="center">
				<swiper :vertical="true" :autoplay="true" :interval="2000" :circular="true">
					<swiper-item v-for="item in wallNewsList" :key="item._id">
						<navigator :url="'/pages/notice/detail?id=' + item._id">{{item.title}}</navigator>
					</swiper-item>
				</swiper>
			</view>
			<view class="right">
				<uni-icons type="right" size="16" color="#333"></uni-icons>
			</view>
		</view>
		<!-- 每日推荐 -->
		<view class="select">
			<common-title>
				<template #name>每日推荐</template>
				<template #custom>
					<view class="date">
						<uni-icons type="calendar" size="18" class="icon"></uni-icons>
						<uni-dateformat :date="Date.now()" format="dd"></uni-dateformat>号
					</view>
				</template>
			</common-title>
			<view class="content">
				<scroll-view scroll-x="true" class="scroll-x">
					<view class="scroll-view-item-H" v-for="item in randomList" :key="item._id" @click="goToPreview(item)">
						<image :src="item.smallPicurl" mode="aspectFill" />
					</view>
				</scroll-view>
			</view>
		</view>
		<!-- 专题精选 -->
		<view class="theme">
			<common-title>
				<template #name>专题精选</template>
				<template #custom>
					<navigator url="/pages/classify/classify" open-type="reLaunch">更多</navigator>
				</template>
			</common-title>
			<view class="content">
				<theme-item v-for="(item, index) in classifyList" :key="item._id" :item="item"></theme-item>
				<theme-item :more="true"></theme-item>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		apiGetBanner,
		apiGetRandom,
		apiGetWallNews
	} from "@/api/index.js"
	import {
		apiGetClassify
	} from "@/api/classify.js"
	import {
		onShow, onShareAppMessage, onShareTimeline
	} from "@dcloudio/uni-app"

	let bannerList = ref([])
	let randomList = ref([])
	let wallNewsList = ref([])
	let classifyList = ref([])

	const goToPreview = (item) => {
		uni.setStorageSync('classifyList', [item])
		uni.navigateTo({
			url: '/pages/preview/preview?id=' + item._id
		})
	}

	const getBanner = async () => {
		const res = await apiGetBanner()
		bannerList.value = res.data
	}
	const getRandom = async () => {
		const res = await apiGetRandom()
		randomList.value = res.data
	}
	const getWallNews = async () => {
		const res = await apiGetWallNews({
			select: true
		})
		wallNewsList.value = res.data
	}
	const getClassify = async () => {
		const res = await apiGetClassify({
			select: true
		})
		classifyList.value = res.data
	}
	const goToClassify = item => {
		if(item.target == 'self') {
			uni.navigateTo({
				url: '/pages/classList/classList?' + item.url
			})
		} else {
			uni.navigateToMiniProgram({
				appId: item.appid,
				path: item.url
			})
		}
	}
	// 分享给朋友
	onShareAppMessage(() => {
		return {
			title: '咸虾米壁纸',
			path: '/pages/index/index'
		}
	})
	// 分享到朋友圈
	onShareTimeline(() => {
		return {
			title: '咸虾米壁纸小程序'
		}
	})

	onShow(() => {

		getBanner()
		getRandom()
		getWallNews()
		getClassify()
	})
</script>

<style lang="scss" scoped>
	.Layout {
		width: 750rpx;
		display: flex;
		flex-direction: column;
		align-items: center;

		.banner {
			width: 100%;
			padding: 30rpx 0;

			swiper {
				width: 100%;
				height: 340rpx;

				.swiper-item {
					width: 100%;
					height: 100%;
					padding: 0 30rpx;

					image {
						width: 100%;
						height: 100%;
						border-radius: 10rpx;
					}
				}
			}
		}

		.notice {
			width: calc(100% - 60rpx);
			height: 80rpx;
			background-color: #f9f9f9;
			border-radius: 40rpx;
			display: flex;
			justify-content: space-between;
			align-items: center;
			padding: 10rpx 30rpx;

			.left {
				width: 100rpx;
				height: 100%;
				display: flex;
				justify-content: center;
				align-items: center;

				text {
					font-weight: 600;
					font-size: 28rpx;
					color: $brand-theme-color;
				}

				:deep(.uni-icons) {
					color: $brand-theme-color !important;
				}
			}

			.center {
				flex: 1;
				height: 100%;
				margin: 0 30rpx;

				swiper {
					width: 100%;
					height: 100%;

					swiper-item {
						width: 100%;
						height: 100%;
						display: flex;
						align-items: center;

						navigator {
							width: 100%;
							color: #666;
							font-size: 30rpx;
							overflow: hidden;
							white-space: nowrap;
							text-overflow: ellipsis;
						}
					}
				}
			}

			.right {
				width: 38rpx;
				height: 100%;
				display: flex;
				justify-content: center;
				align-items: center;
			}
		}

		.select {
			padding: 30rpx 0;

			.date {
				color: $brand-theme-color;

				.icon {
					margin-right: 6rpx;
				}

				:deep(.uni-icons) {
					color: $brand-theme-color !important;
				}
			}

			.content {
				width: 720rpx;
				margin-left: 30rpx;
				margin-top: 30rpx;

				.scroll-x {
					width: 100%;
					white-space: nowrap;

					.scroll-view-item-H {
						display: inline-block;
						width: 200rpx;
						height: 430rpx;
						margin-right: 15rpx;


						&:last-child {
							margin-right: 30rpx;
						}

						image {
							width: 100%;
							height: 100%;
							border-radius: 10rpx;
						}
					}
				}
			}
		}

		.theme {
			width: 100%;

			.content {
				width: 100%;
				padding: 30rpx 30rpx 50rpx;
				display: grid;
				grid-template-columns: repeat(3, 1fr);
				gap: 15rpx;

				.box {
					background-color: $brand-theme-color;
				}
			}
		}
	}
</style>