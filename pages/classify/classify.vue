<template>
	<view class="classify pageBg">
		<custom-nav-bar title="分类"></custom-nav-bar>
		<view class="item">
			<theme-item v-for="item in classifyList" :key="item._id" :item="item"></theme-item>
		</view>
	</view>
</template>

<script setup>
	import {
		ref
	} from 'vue';
	import {
		apiGetClassify
	} from "@/api/classify.js"
	import {
		onShow
	} from "@dcloudio/uni-app"

	let classifyList = ref([])

	const getClassify = async () => {
		const res = await apiGetClassify({pageSize: 100})
		classifyList.value = res.data
	}

	onShow(() => {
		getClassify()
	})
</script>

<style lang="scss" scoped>
	.classify {
		padding: 30rpx;

		.item {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 15rpx
		}
	}
</style>