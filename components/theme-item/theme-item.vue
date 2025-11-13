<template>
	<view class="theme-item">
		<navigator :url="'/pages/classList/classList?classid=' + item._id + '&name=' + item.name" class="box" v-if="!more">
			<image :src="item.picurl" mode="aspectFill"></image>
			<view class="time">·{{getTimeAgo(item.updateTime)}}更新</view>
			<view class="type">{{item.name}}</view>
		</navigator>
		<navigator url="/pages/classify/classify" open-type="reLaunch" class="box more" v-if="more">
			<image src="../../commons/images/banner-2.jpg" mode="aspectFill"></image>
			<!-- <view class="time">·3天前更新</view> -->
			<view class="type">
				<uni-icons type="more-filled" size="34" color="#fff"></uni-icons>
				<view class="text">更多</view>
			</view>
		</navigator>
	</view>
</template>

<script setup>
defineProps({
	more: {
		type: Boolean,
		default: false
	},
	item: {
		type: Object,
		default: () => ({
			picurl: "../../commons/images/banner-2.jpg",
			updateTime: Date.now(),
			title: '分类标题'
		})
	}
})

const getTimeAgo = (timestamp) => {
  // 转换为数字类型
  const inputTime = Number(timestamp);
  
  // 验证时间戳是否有效
  if (isNaN(inputTime) || inputTime <= 0) {
    return null;
  }
  
  const now = Date.now();
  const diff = now - inputTime;
  
  // 如果时间戳是未来的时间，返回null
  if (diff < 0) {
    return null;
  }
  
  // 定义时间常量（毫秒）
  const MINUTE = 60 * 1000;
  const HOUR = 60 * MINUTE;
  const DAY = 24 * HOUR;
  const MONTH = 30 * DAY; // 近似值，每月按30天计算
  const THREE_MONTHS = 3 * MONTH;
  
  // 如果超过三个月，返回null
  if (diff >= THREE_MONTHS) {
    return '更久前';
  }
  
  // 计算各个时间单位
  const minutes = Math.floor(diff / MINUTE);
  const hours = Math.floor(diff / HOUR);
  const days = Math.floor(diff / DAY);
  const months = Math.floor(diff / MONTH);
  
  if (months > 0) {
    return `${months}个月前`;
  } else if (days > 0) {
    return `${days}天前`;
  } else if (hours > 0) {
    return `${hours}小时前`;
  } else if (minutes > 0) {
    return `${minutes}分钟前`;
  } else {
    return '刚刚';
  }
}

</script>

<style lang="scss">
.theme-item {
	.box {
		height: 340rpx;
		position: relative;
		overflow: hidden;
		border-radius: 10rpx;
		
		&:last-child {
			margin-right: 0;
		}
		
		image {
			width: 100%;
			height: 100%;
		}
		
		.time {
			color: #fff;
			position: absolute;
			top: 0;
			left: 0;
			padding: 6rpx 14rpx;
			background-color: pink;
			border-bottom-right-radius: 10rpx;
			font-size: 22rpx;
			transform: scale(0.8);
			transform-origin: left top;
		}
		
		.type {
			width: 100%;
			padding: 15rpx 0;
			color: #fff;
			text-align: center;
			background-color: rgba(0, 0, 0, 0.2);
			position: absolute;
			left: 0;
			bottom: 0;
			backdrop-filter: blur(20rpx);
			font-size: 30rpx
		}
	}
	.more {
		.type {
			height: 100%;
			display: flex;
			flex-direction: column;
			align-items: center;
			justify-content: center;
		}
	}
}
</style>