<template>
	<view class="preview">
		<swiper :interval="3000" :duration="1000" circular :current="currentIndex" @change="handleChange">
			<swiper-item v-for="item in classifyList" :key="item._id">
				<image @click="showMask = !showMask" :src="item.picurl" mode="aspectFill" :lazy-load="true"></image>
			</swiper-item>
		</swiper>

		<view class="mask" v-show="showMask" @click="showMask = !showMask">
			<view class="goback" :style="{top: getStatusBarHeight() + 5 + 'px'}" @click="goBack">
				<uni-icons type="left" size="22" color="#fff"></uni-icons>
			</view>
			<view class="count">{{currentIndex+1}} / {{classifyList.length}}</view>
			<view class="time">
				<uni-dateformat :date="Date.now()" format="hh:mm"></uni-dateformat>
			</view>
			<view class="date">
				<uni-dateformat :date="Date.now()" format="MM月dd日"></uni-dateformat>
			</view>
			<view class="footer" @click.stop>
				<view class="box" @click="showMsg">
					<uni-icons type="info" size="28"></uni-icons>
					<view class="text">信息</view>
				</view>
				<view class="box" @click="handleRate">
					<uni-icons type="star" size="28"></uni-icons>
					<view class="text">{{currentInfo.score}}分</view>
				</view>
				<view class="box" @click="handleDownload">
					<uni-icons type="arrow-down" size="28"></uni-icons>
					<view class="text">下载</view>
				</view>
			</view>
		</view>

		<uni-popup ref="infoPopup" type="bottom" background-color="#fff">
			<view class="info">
				<view class="header">
					<view class="text">壁纸信息</view>
					<uni-icons type="closeempty" size="20" @click="infoPopup.close()"></uni-icons>
				</view>
				<scroll-view scroll-y="true" class="scroll-y">
					<view class="content">
						<view class="item">
							<view class="label">壁纸ID：</view>
							<text class="value" selectable>{{currentInfo._id}}</text>
						</view>
						<view class="item">
							<view class="label">发布者：</view>
							<text class="value author" selectable>{{currentInfo.nickname}}</text>
						</view>
						<view class="item">
							<view class="label">评分：</view>
							<view class="value rate">
								<uni-rate :value="currentInfo.score" readonly="true" touchable size="16" />
								<text>{{currentInfo.score}}分</text>
							</view>
						</view>
						<view class="item">
							<view class="label">摘要：</view>
							<text class="value" selectable>{{currentInfo.description}}</text>
						</view>
						<view class="item">
							<view class="label">标签：</view>
							<view class="value tags">
								<view class="tag" v-for="item in currentInfo.tabs" :key="item">{{item}}</view>
							</view>
						</view>
					</view>
					<view class="order">声明：本图片来自用户投稿，非商业使用，用于免费学习交流，如侵犯了您的权益，您可以拷贝壁纸ID举报至平台。</view>
				</scroll-view>
			</view>
		</uni-popup>

		<uni-popup ref="ratePopup" type="center" background-color="#fff">
			<view class="info" style="width: 480rpx;">
				<view class="header">
					<view class="text">{{currentInfo.userScore ? '已经评分过了~' : '评分'}}</view>
					<uni-icons type="closeempty" size="20" @click="ratePopup.close()"></uni-icons>
				</view>
				<view style="width: 100%; display: flex; align-items: center; justify-content: center; margin: 20rpx;">
					<uni-rate v-model="rate" size="28" allow-half @change="rateChange"
						:readonly="currentInfo.userScore" />
					<text style="margin-left: 10rpx; color: #ffca3e;">{{rate}}分</text>
				</view>
				<view style="display: flex; align-items: center; justify-content: center;">
					<button size="mini" type="default" plain :disabled="!rate || currentInfo.userScore"
						@click="submitRate">确认评分</button>
				</view>
			</view>
		</uni-popup>
	</view>
</template>

<script setup>
	import {
		ref,
		watch
	} from 'vue';
	import {
		getStatusBarHeight
	} from '@/utils/statusTitleBarHeight.js'
	import {
		onLoad
	} from '@dcloudio/uni-app'
	import {
		apiSetupScore,
		apiDownloadWall
	} from "@/api/preview.js"

	let showMask = ref(true)
	let infoPopup = ref(null)
	let ratePopup = ref(null)
	let rate = ref(0)
	let classifyList = ref([])
	let currentIndex = ref(0)
	let currentInfo = ref({})

	const showMsg = () => {
		infoPopup.value.open()
	}
	const handleRate = () => {
		currentInfo.value.userScore ? rate.value = currentInfo.value.userScore : rate.value = 0
		ratePopup.value.open()
	}

	const rateChange = e => {
		rate.value = e.value
	}
	// 确认评分
	const submitRate = async () => {
		await apiSetupScore({
			classid: currentInfo.value.classid,
			wallId: currentInfo.value._id,
			userScore: rate.value
		})
		ratePopup.value.close()
		uni.showToast({
			title: '评分成功',
			icon: 'none'
		})
		classifyList.value[currentIndex.value].userScore = rate.value
		uni.setStorageSync('classifyList', classifyList.value)
		rate.value = 0
	}
	const handleDownload = async () => {
		try {

			uni.showLoading({
				title: '下载中'
			})
			await apiDownloadWall({
				classid: currentInfo.value.classid,
				wallId: currentInfo.value._id
			})
			uni.getImageInfo({
				src: currentInfo.value.picurl,
				success: (res) => {
					uni.saveImageToPhotosAlbum({
						filePath: res.path,
						success: () => {
							uni.showToast({
								title: '下载成功',
								icon: 'none'
							})
						}
					})
				}
			})
		} catch (e) {
			//TODO handle the exception
		} finally {
			uni.hideLoading()
		}
	}
	// 返回上一页
	const goBack = () => {
		uni.navigateBack()
	}
	// 壁纸滑动
	const handleChange = e => {
		console.log(e);
		currentIndex.value = e.detail.current
	}

	onLoad((option) => {
		let arr = uni.getStorageSync('classifyList') || []
		classifyList.value = arr.map(item => {
			return {
				...item,
				picurl: item.smallPicurl.replace('_small.webp', '.jpg')
			}
		})
		currentIndex.value = classifyList.value.findIndex(item => item._id == option.id)
		currentInfo.value = classifyList.value[currentIndex.value]
	})

	watch(currentIndex, (newVal) => {
		currentInfo.value = classifyList.value[newVal]
	})
</script>

<style lang="scss" scoped>
	.preview {
		width: 100%;
		height: 100vh;
		position: relative;

		swiper {
			width: 100%;
			height: 100%;

			image {
				width: 100%;
				height: 100%;
			}
		}

		.mask {
			// width: 100%;
			// height: 100%;
			// position: absolute;
			// top: 0;
			// left: 0;

			.goback {
				width: 60rpx;
				height: 60rpx;
				background-color: rgba(0, 0, 0, 0.4);
				display: flex;
				justify-content: center;
				align-items: center;
				border-radius: 50%;
				margin-left: 10rpx;
				position: absolute;
			}

			.count {
				width: fit-content;
				padding: 20rpx 40rpx;
				font-weight: 700;
				font-size: 28rpx;
				color: #fff;
				background-color: rgba(0, 0, 0, 0.3);
				border-radius: 40rpx;
				position: absolute;
				top: 10vh;
				left: 50%;
				transform: translate(-50%);
			}

			.time {
				width: fit-content;
				margin: auto;
				font-size: 160rpx;
				font-weight: 100;
				color: #fff;
				position: absolute;
				top: calc(10vh + 60rpx);
				left: 50%;
				transform: translate(-50%);
				text-shadow: 0 4rpx rgba(0, 0, 0, 0.3);
			}

			.date {
				width: fit-content;
				margin: auto;
				font-size: 34rpx;
				color: #fff;
				position: absolute;
				top: calc(10vh + 260rpx);
				left: 50%;
				transform: translate(-50%);
			}

			.footer {
				width: 65vw;
				padding: 20rpx 50rpx;
				position: absolute;
				left: 50%;
				bottom: 100rpx;
				transform: translate(-50%);
				display: flex;
				justify-content: space-between;
				align-items: center;
				background-color: rgba(255, 255, 255, 0.7);
				box-shadow: 0 2rpx 0 rgba(0, 0, 0, 0.1);
				border-radius: 60rpx;

				.box {
					display: flex;
					flex-direction: column;
					justify-content: center;
					align-items: center;
					padding: 2rpx 12rpx;

					.text {
						font-size: 26rpx;
						color: #777;
					}
				}
			}
		}

		.info {
			border-radius: 30rpx 30rpx 0 0;
			padding: 20rpx 30rpx 30rpx;

			.header {
				display: flex;

				.text {
					flex: 1;
					text-align: center;
					color: $brand-font-color;
				}

				:deep(.uni-icons) {
					color: $brand-font-color !important;
				}
			}

			.scroll-y {
				height: 50vh;
			}

			.content {
				padding: 10rpx 0;

				.item {
					display: flex;
					font-size: 32rpx;
					line-height: 1.7em;
					padding: 20rpx 0;

					.label {
						color: $brand-font-color;
						width: 150rpx;
						text-align: right;
						font-size: 30rpx;
					}

					.value {
						flex: 1;
						width: 0;
						color: #333;
						// white-space: normal;
						// word-break: break-all;
					}

					.author {
						color: $brand-theme-color;
					}

					.rate {
						display: flex;
						align-items: center;

						text {
							color: #777;
							margin-left: 10rpx;
						}
					}

					.tags {
						display: flex;
						align-items: center;
						flex-wrap: wrap;

						.tag {
							min-width: 150rpx;
							height: 50rpx;
							padding: 0 10rpx;
							display: flex;
							align-items: center;
							justify-content: center;
							color: $brand-theme-color;
							border: 2rpx solid $brand-theme-color;
							border-radius: 40rpx;
							margin-right: 6rpx;
							font-size: 26rpx;

							&:last-child {
								margin-right: 0;
							}
						}
					}
				}
			}

			.order {
				color: $brand-font-color;
				background-color: #f6f6f6;
				border-radius: 6rpx;
				padding: 14rpx;
				margin: 20rpx 0;
			}
		}
	}
</style>