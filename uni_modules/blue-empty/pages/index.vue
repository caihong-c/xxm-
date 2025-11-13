<template>
	<view class="h100">
		<blue-empty v-for="item in  list"   :img="item.img"  :text="item.name"  />
	</view>
</template>
<script>
	export default {
		data() {
			return {
				list:[
					{
						name:'暂无数据',
						img:'empty'
					},{
						name:'购物车空空如也',
						img:'vehicle'
					} ,{
						name:'加载失败',
						img:'load'
					} ,{
						name:'无权限',
						img:'qx'
					} ,{
						name:'无网络',
						img:'network'
					} ,{
						name:'页面不见了',
						img:'404'
					} ,{
						name:'暂无记录',
						img:'record'
					} ,{
						name:'暂无消息',
						img:'msg'
					}       
				]
			}
		},
	}
</script>

<style lang="scss">
	.h100{
		height:100vh;
	}
</style>
