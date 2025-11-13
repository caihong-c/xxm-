<template>
	<view class="navLayout">
		<view class="navbar">
			<view class="statusBar" :style="{height: getStatusBarHeight() + 'px'}"></view>
			<view class="titleBar" :style="{height: getTitleBarHight() + 'px'}">
				<view class="title">{{title}}</view>
				<navigator url="/pages/search/search" class="search">
					<uni-icons type="search" size="18"></uni-icons>
					搜索
				</navigator>
			</view>
		</view>
		<view class="fill" :style="{height: getStatusBarHeight() + getTitleBarHight() + 'px'}"></view>
	</view>
</template>

<script setup>
import { ref } from 'vue';
import { getStatusBarHeight, getTitleBarHight } from '@/utils/statusTitleBarHeight.js'

defineProps({
	title: String
})
</script>

<style lang="scss" scoped>
	.navLayout {
		.navbar {
			position: fixed;
			top: 0;
			left: 0;
			width: 100%;
			z-index: 10;
			background: linear-gradient(to bottom, transparent, #fff 400rpx), linear-gradient(to right, #a8e6cf, #ffe4e1);

			.titleBar {
				display: flex;
				align-items: center;
				padding-left: 30rpx;

				.title {
					font-size: 44rpx;
					margin-right: 16rpx;
				}

				.search {
					width: 260rpx;
					height: 60rpx;
					background-color: rgba(255, 255, 255, 0.4);
					border: 2rpx solid #fff;
					border-radius: 30rpx;
					color: #777;
					font-size: 28rpx;
					padding: 10rpx 20rpx;
					display: flex;
					align-items: center;

					:deep(.uni-icons) {
						color: #777 !important;
						margin-right: 10rpx;
					}
				}
			}
		}
	}
</style>