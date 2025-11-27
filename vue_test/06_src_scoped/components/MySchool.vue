<!--  -->
<template>
<div class="demo">
    <h2>学校姓名：{{ name}}</h2>
    <h2>学校地址：{{ adress }}</h2>
</div>
</template>



<script>

export default {
    name:'MySchool',
    data(){
        return {
            name:'南工dadddddddd',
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



<style scoped lang="less">
   .demo{
        background-color: aqua;
   }


</style>