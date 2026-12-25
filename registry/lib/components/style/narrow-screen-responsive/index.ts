import { defineComponentMetadata } from '@/components/define'

const id = 'narrow-screen-responsive'

export const component = defineComponentMetadata({
  name: 'narrowScreenResponsive',
  displayName: '窄屏自适应',
  author: {
    name: 'PatrickJanai',
    link: 'https://github.com/PatrickJanai',
  },
  tags: [componentsTags.style, componentsTags.feeds],
  urlInclude: [/^https:\/\/www\.bilibili\.com\/(index\.html)?$/, /^https:\/\/t\.bilibili\.com\//],
  instantStyles: [
    {
      name: id,
      style: () => import('./narrow-screen-responsive.scss'),
      important: true,
    },
  ],
  entry: none,
})
