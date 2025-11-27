<!--  -->
<template>
<div class=''>
    <MyStudent name="李四" sex="女" :age="18"/>
    <hr>
    <MyStudent name="张三" sex="男" :age="18"/>
    <hr>
    <MyStudent/>
</div>
</template>



<script>


import MyStudent from './components/MyStudent.vue';
export default {
  name: 'App',
  components: {MyStudent},

}
</script>



<style scoped>

</style>