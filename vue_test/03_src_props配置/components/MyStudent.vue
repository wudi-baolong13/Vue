<!--  -->
<template>
<div>
    <h1>{{ msg }}</h1>
    <h2>学生姓名：{{ name }}</h2>
    <h2>学生性别：{{ sex }}</h2>
    <h2>学生年龄：{{ myAge+1 }}</h2>
    <button @click="updateAge">尝试修改收到的年龄</button>
</div>
</template>



<script>
export default {
    name:'MyStudent',
    data(){
        console.log(this)
        return {
            msg:"我是一个学生",
            myAge:this.age
        }
    },
    methods:{
        updateAge(){
            this.myAge++
        }
    },

    //props是只读的，vue底层会监测你对props的修改，如果实在要修改，在data里复制一份再改

    //简单声明接收
    props:['name','sex','age','phone'] 

    //对数据进行类型限制
    // props:{
    //     name:String,
    //     age:Number,
    //     sex:String,
    // }

    //默认值的指定，必要性的限制
    // props:{
    //     name:{
    //         type:String,//name的类型是字符串
    //         required:true,//名字是必要的
    //     },
    //     age:{
    //         type:Number,//age的类型是数字
    //         default:99
    //     },
    //     sex:{
    //         type:String,//sex的类型是字符串
    //         required:true,//sex是必要的
    //     },
    // }
}
</script>



<style scoped>
    .school{
        background-color: yellow;
    }
</style>