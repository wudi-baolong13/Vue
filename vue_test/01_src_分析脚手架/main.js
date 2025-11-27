import Vue from 'vue'
import App from './App.vue'

Vue.config.productionTip = false

new Vue({
  //el: '#app',
  render: h => h(App),


  //原始写法
  // render(createElement) {
  //   return createElement(App);
  // }


  // template: '<App/>', //如果不引入完全的vue，要用render
  // components: { App }


}).$mount('#app')
