import { defineComponent, onMounted } from 'vue'
import { createFileRoute } from '@tanstack/vue-router'

const Home = defineComponent({
  setup() {
    onMounted(() => console.log('Home mounted'))
    return () => <h1>Hello</h1>
  },
})

export const Route = createFileRoute('/')({ component: Home })
