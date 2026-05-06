// ⚠️ 使用 Giscus 前需要：
// 1. 在 GitHub 仓库 Settings -> Discussions 中启用 Discussions
// 2. 访问 https://giscus.app/ 获取 repoId 和 categoryId
// 3. 替换下面的 TODO_REPO_ID 和 TODO_CATEGORY_ID

import Giscus from '@giscus/react'

export default function GiscusComments() {
  return (
    <div className="mt-12 pt-8 border-t border-[#E5E5E5]">
      <h3 className="text-xl font-semibold text-[#2D2D2D] mb-4">Community Discussion</h3>
      <p className="text-sm text-[#5D5D5D] mb-4">
        Share your experience, ask questions, or suggest improvements.
      </p>
      <Giscus
        repo="vastralan2001/ai-hues"
        repoId="TODO_REPO_ID"
        category="Project Comments"
        categoryId="TODO_CATEGORY_ID"
        mapping="pathname"
        strict="0"
        reactionsEnabled="1"
        emitMetadata="0"
        inputPosition="bottom"
        theme="light"
        lang="en"
        loading="lazy"
      />
    </div>
  )
}
