
import Vue from 'vue'//引入vue框架核心库
import App from './App.vue' //所有组件的外壳组件

//引入插件
import plugins from './plugins'



//关闭Vue生产提示
Vue.config.productionTip = false

//应用插件
Vue.use(plugins)



new Vue({
  render: h => h(App),


  //原始写法
  // render(createElement) {
  //   return createElement(App);
  // }


  // template: '<App/>', //如果不引入完全的vue，要用render
  // components: { App }


}).$mount('#app')
