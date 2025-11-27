<!--  -->
<template>
<div>
    <h1>{{ msg }}</h1>
    <h2 @click="showName">学校姓名：{{ name }}</h2>
    <h2>学校地址：{{ adress }}</h2>
</div>
</template>



<script>
//引入一个混合
import {mixin} from '../mixin'
export default {
    name:'MySchool',
    data(){
        return {
            name:'南工',
            msg:"我是一所学校",
            adress:'南京'
        
        }
    },
    mixins:[mixin]
   
}
</script>



<style scoped>
   
</style>