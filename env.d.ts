/// <reference types="vite/client" />
declare module '*.svg?component' {
  import type { VaporComponent } from 'vue'
  const component: VaporComponent
  export default component
}
