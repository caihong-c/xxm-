<template>
	<view class="user pageBg">
		<view :style="{height: getStatusBarHeight() + getTitleBarHight() + 'px'}"></view>
		<view class="userInfo">
			<view class="image">
				<image src="../../static/wode-copy.png" mode="aspectFill"></image>
			</view>
			<text class="ip">{{userInfo.IP}}</text>
			<text
				class="address">地址：{{userInfo.address.city || userInfo.address.province || userInfo.address.country}}</text>
		</view>

		<view class="section">
			<view class="list">
				<navigator url="/pages/classList/classList?name=我的下载&type=download" class="row">
					<view class="left">
						<uni-icons type="download-filled" size="20"></uni-icons>
						<text class="text">我的下载</text>
					</view>
					<view class="right">
						<text class="text">{{userInfo.downloadSize}}</text>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</navigator>
				<navigator url="/pages/classList/classList?name=我的评分&type=score" class="row">
					<view class="left">
						<uni-icons type="star-filled" size="20"></uni-icons>
						<text class="text">我的评分</text>
					</view>
					<view class="right">
						<text class="text">{{userInfo.scoreSize}}</text>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</navigator>
				<view class="row">
					<view class="left">
						<uni-icons type="chatboxes-filled" size="20"></uni-icons>
						<text class="text">联系客服</text>
						<view class="customer">
							<!-- #ifdef MP -->
							<button type="default" open-type="contact">联系客服</button>
							<!-- #endif -->
							<!-- #ifndef MP -->
							<button @click="callPhone">拨打电话</button>
							<!-- #endif -->
						</view>
					</view>
					<view class="right">
						<text class="text"></text>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</view>
			</view>
		</view>

		<view class="section">
			<view class="list">
				<navigator url="/pages/notice/detail?id=653507c6466d417a3718e94b&name=订阅更新" class="row">
					<view class="left">
						<uni-icons type="notification-filled" size="20"></uni-icons>
						<text class="text">订阅更新</text>
					</view>
					<view class="right">
						<text class="text"></text>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</navigator>
				<navigator url="/pages/notice/detail?id=65360ea7bd0220d7635bd34b&name=常见问题" class="row">
					<view class="left">
						<uni-icons type="flag-filled" size="20"></uni-icons>
						<text class="text">常见问题</text>
					</view>
					<view class="right">
						<text class="text"></text>
						<uni-icons type="right" size="15" color="#aaa"></uni-icons>
					</view>
				</navigator>
			</view>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		getStatusBarHeight,
		getTitleBarHight
	} from '@/utils/statusTitleBarHeight.js'
	import {
		apiGetUserInfo
	} from "@/api/user.js"
	import {
		onShow
	} from "@dcloudio/uni-app"

	let userInfo = ref({
		address: {}
	})

	const callPhone = () => {
		uni.makePhoneCall({
			phoneNumber: '19637482632'
		})
	}

	onShow(async () => {
		const res = await apiGetUserInfo()
		userInfo.value = res.data

	})
</script>

<style lang="scss" scoped>
	.user {
		.userInfo {
			display: flex;
			flex-direction: column;
			justify-content: center;
			align-items: center;
			padding: 50rpx 0;

			.image {
				width: 160rpx;
				height: 160rpx;
				border-radius: 16rpx;
				overflow: hidden;

				image {
					width: 100%;
					height: 100%;
				}
			}

			.ip {
				font-size: 44rpx;
				padding: 16rpx;
				color: #333;
			}

			.address {
				font-size: 28rpx;
				color: #aaa;
			}
		}

		.section {
			width: 690rpx;
			margin: 50rpx 30rpx;
			padding: 30rpx 20rpx;
			border: 1px solid #eee;
			box-shadow: 0 0 30rpx rgba(0, 0, 0, 0.05);
			border-radius: 14rpx;
			overflow: hidden;

			.list {
				.row {
					padding: 20rpx;
					display: flex;
					justify-content: space-between;
					align-items: center;
					border-bottom: 1rpx solid #eee;
					position: relative;

					&:last-child {
						border-bottom: none;
					}

					.left {
						height: 100%;
						display: flex;
						justify-content: center;
						align-items: center;
						color: #666;

						:deep(.uni-icons) {
							color: $brand-theme-color !important;
						}

						.text {
							margin-left: 10rpx;
						}

						.customer {
							width: 100%;
							position: absolute;
							left: 0;

							button {
								background-color: transparent;
								color: #666;
								padding: 0 !important;
								opacity: 0;
							}
						}
					}

					.right {
						height: 100%;
						display: flex;
						justify-content: center;
						align-items: center;
						color: #666;

						.text {
							margin-right: 10rpx;
						}
					}
				}
			}
		}
	}
</style>