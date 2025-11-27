<!--  -->
<template>
<div>
    <h1>{{ msg }}</h1>
    <h2 @click="showName">学生姓名：{{ name }}</h2>
    <h2>学生性别：{{ sex }}</h2>
</div>
</template>



<script>
//引入一个混合
import {mixin} from '../mixin'
export default {
    name:'MyStudent',
    data(){
        return {
            name:'张三',
            msg:"我是一个学生",
            sex:'男'
        }
    },
    mixins:[mixin]
}
</script>



<style scoped>
   
</style>