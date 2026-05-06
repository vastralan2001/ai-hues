import MockDiscussion from './MockDiscussion'

export default function GiscusComments() {
  // 纯预览模式 —— AI 生成的模拟评论
  // 要启用真实 Giscus 评论：
  // 1. npm install @giscus/react
  // 2. 创建 RealGiscus 组件（封装 Giscus）
  // 3. 在 GitHub 仓库启用 Discussions
  // 4. 访问 https://giscus.app/ 获取 repoId 和 categoryId
  return <MockDiscussion />
}
