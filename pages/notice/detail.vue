<template>
	<view class="noticeDetail" v-if="detail">
		<view class="header">
			<view class="icon" v-if="detail.select">
				<uni-tag text="置顶" type="error" :circle="true" :inverted="true"></uni-tag>
			</view>
			<view class="title">{{detail.title}}</view>
		</view>
		<view class="content">
			<mp-html :content="detail.content" />
		</view>
		<view class="time">
			<uni-dateformat :date="detail.publish_date" format="yyyy/MM/dd hh:mm:ss"></uni-dateformat>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {onLoad} from "@dcloudio/uni-app"
	import {apiGetallNewsDetail} from "@/api/notice.js"
	
	let detail = ref(null)
	
	onLoad(async (option) => {
		const res = await apiGetallNewsDetail({id: option.id})
		detail.value = res.data
		if(option.name) {
			uni.setNavigationBarTitle({
				title: option.name
			})
		} else {
			uni.setNavigationBarTitle({
				title: '公告详情'
			})
		}
	})
</script>

<style lang="scss" scoped>
	.noticeDetail {
		padding: 20rpx 15rpx;
		.header {
			display: flex;

			.icon {
				margin-right: 10rpx;
			}

			.title {
				width: 0;
				flex: 1;
				font-size: 32rpx;
			}
		}
		
		.content {
			margin: 40rpx 0;
		}

		.time {
			color: #777;
			font-size: 28rpx;
		}
	}
</style>