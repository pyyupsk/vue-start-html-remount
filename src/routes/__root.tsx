import { defineComponent } from 'vue'
import {
  Body,
  HeadContent,
  Html,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/vue-router'
import css from '../styles.css?url'

const RootComponent = defineComponent({
  setup() {
    return () => (
      <Html>
        <head>
          <HeadContent />
        </head>
        <Body>
          <Outlet />
          <Scripts />
        </Body>
      </Html>
    )
  },
})

export const Route = createRootRoute({
  head: () => ({
    meta: [{ charSet: 'utf-8' }, { title: 'Html remount' }],
    links: [{ rel: 'stylesheet', href: css }],
  }),
  component: RootComponent,
})
