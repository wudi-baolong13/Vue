
import Vue from 'vue'//引入vue框架核心库
import App from './App.vue' //所有组件的外壳组件

import {mixin,mixin2} from './mixin' //全局引入mixin

//关闭Vue生产提示
Vue.config.productionTip = false
Vue.mixin(mixin)
Vue.mixin(mixin2)

new Vue({
  render: h => h(App),


  //原始写法
  // render(createElement) {
  //   return createElement(App);
  // }


  // template: '<App/>', //如果不引入完全的vue，要用render
  // components: { App }


}).$mount('#app')
