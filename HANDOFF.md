# Case 01 V2 发布交接

- 工作目录：`/Users/brantleyhan/.codex/worktrees/case01-gh-pages-5ee8800`
- 发布分支：`gh-pages`
- 发布提交：`8de8c91da22eed0ebd324409c3ef8c5f517769ce`
- 发布前回滚节点：`case01-v2-prepublish-20261213` → `5ee88001accbb63b4125f18d3829eacbfac41e55`
- 本次修改：仅更新 Case 01 V2 的部署 JS、CSS，并新增本交接记录；其他案例、首页、关于页及公共资源未改动。
- 正式地址：`https://junchenzuoshi.github.io/han-xingxing-portfolio/case/sidekick-v2/`

## 后续维护

继续在独立 gh-pages worktree 中修改并先进行人工验收。发布前核对 `git diff --name-status 5ee8800..HEAD`，确认只包含预期文件后使用非强制快进推送。需要回滚时，将 gh-pages 恢复到 `case01-v2-prepublish-20261213` 对应提交，并重新执行线上资源验收。
