import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  resolve:{
    alias:[
      {
        //引入src中内容可更高效
        find:'@',
        replacement:'/src'
      }
    ]
  }
})
