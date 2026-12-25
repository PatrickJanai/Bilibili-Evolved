import { defineComponentMetadata } from '@/components/define'
import { addComponentListener, getComponentSettings } from '@/core/settings'

const componentName = 'hideFeedsHotSearchAndCommunity'
const centeredClass = 'be-hide-feeds-hot-search-and-community-center'

type Options = {
  centerLayout: boolean
}

const apply = () => {
  const { centerLayout } = getComponentSettings(componentName).options as Options
  // 旧版本安装的组件设置中可能没有 `centerLayout` 键 (值为 `undefined`), 此时应回退到默认开启
  document.documentElement.classList.toggle(centeredClass, centerLayout !== false)
}

export const component = defineComponentMetadata({
  name: componentName,
  displayName: '隐藏动态页热搜与社区中心',
  tags: [componentsTags.feeds, componentsTags.style],
  author: {
    name: 'PatrickJanai',
    link: 'https://github.com/PatrickJanai',
  },
  entry: ({ metadata }) => {
    addComponentListener(`${metadata.name}.centerLayout`, apply)
    apply()
  },
  reload: apply,
  unload: () => {
    document.documentElement.classList.remove(centeredClass)
  },
  urlInclude: [
    // 仅动态首页
    /^https:\/\/t\.bilibili\.com\/$/,
  ],
  instantStyles: [
    {
      name: componentName,
      style: () => import('./hide-feeds-hot-search-and-community.scss'),
      important: true,
    },
  ],
  options: {
    centerLayout: {
      displayName: '整体居中显示',
      defaultValue: true,
    },
  },
})
