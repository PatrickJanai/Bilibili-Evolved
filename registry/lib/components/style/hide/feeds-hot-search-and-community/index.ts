import { defineComponentMetadata } from '@/components/define'

export const component = defineComponentMetadata({
  name: 'hideFeedsHotSearchAndCommunity',
  displayName: '隐藏动态页热搜与社区中心',
  tags: [componentsTags.feeds, componentsTags.style],
  author: {
    name: 'PJN',
    link: 'https://github.com/PatrickJanai',
  },
  entry: none,
  urlInclude: [
    // 仅动态首页
    /^https:\/\/t\.bilibili\.com\/$/,
  ],
  instantStyles: [
    {
      name: 'hideFeedsHotSearchAndCommunity',
      style: () => import('./hide-feeds-hot-search-and-community.scss'),
    },
  ],
})
