<!--  -->
<template>
<div>
    <h1>{{ msg }}</h1>
    <h2>学校姓名：{{ name | mySlice}}</h2>
    <h2>学校地址：{{ adress }}</h2>
    <button @click="test">点我测试一个hello方法</button>
</div>
</template>



<script>

export default {
    name:'MySchool',
    data(){
        return {
            name:'南工dadddddddd',
            msg:"我是一所学校",
            adress:'南京',
            
        
        }
    },
    methods:{
        test(){
            this.hello()
        }
    }
    

   
   
}
</script>



<style scoped>
   
</style>