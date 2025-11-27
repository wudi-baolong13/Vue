<!--  -->
<template>
<div class=''>
    <h1 v-text="msg" ref="title"></h1>
    <button ref="btn" @click="showDom">点击输出上方的DOM元素</button>
    <MySchool ref="sch"/>
</div>
</template>



<script>
//ref被用来给元素或子元素注册引用信息（id的替代者）
import MySchool from './components/MySchool';
export default {
  name: 'App',
  data(){
    return {
      msg:'欢迎学习Vue.js'
    }
  },
  components: {MySchool},
  methods:{
    showDom(){
      console.log(this.$refs.title) //真实DOM元素
      console.log(this.$refs.btn) //真实DOM元素
      console.log(this.$refs.sch) //School组件的实例对象（vue component）
    }
  }
}
</script>



<style scoped>

</style>