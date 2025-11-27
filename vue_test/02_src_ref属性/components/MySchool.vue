<!--  -->
<template>
<div class='school'>
    <h2>学校名称：{{ name }}</h2>
    <h2>学校地址：{{ adress }}</h2>
</div>
</template>



<script>
export default {
    name:'MySchool',
    data(){
        return {
            name:'尚硅谷',
            adress:'北京'
        }
    },
}
</script>



<style scoped>
    .school{
        background-color: yellow;
    }
</style>