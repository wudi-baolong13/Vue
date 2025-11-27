<!--  -->
<template>
<div>
    <h1>{{ msg }}</h1>
    <h2>学生姓名：{{ name }}</h2>
    <h2>学生性别：{{ sex }}</h2>
    <input type="text" v-fbind:value="name">
</div>
</template>



<script>

export default {
    name:'MyStudent',
    data(){
        return {
            name:'张三',
            msg:"我是一个学生",
            sex:'男'
        }
    },
    
}
</script>



<style scoped>
   
</style>