import { createVaporApp, type VaporComponent } from 'vue'
import App from './App.vue'
import router from './router'
import { RouterLink, RouterView } from 'vue-router/experimental/vapor'
import './assets/main.css'

const app = createVaporApp(App as unknown as VaporComponent)

app.use(router)
app.component('RouterLink', RouterLink)
app.component('RouterView', RouterView)

app.mount('#app')
