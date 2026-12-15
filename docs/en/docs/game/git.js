(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["入门 · 版本", "git --version", "查看 Git 版本", "示例环境使用 Git 2.45.0。", "git version 2.45.0", 85],
    ["仓库 · 初始化", "git init", "初始化仓库", "当前目录为 /home/demo/project，尚未初始化。", "Initialized empty Git repository in /home/demo/project/.git/", 85],
    ["仓库 · 克隆", "git clone https://example.test/team/project.git", "克隆远程仓库", "示例地址仅用于演示，不会连接网络。", "Cloning into 'project'...\ndone.", 90],
    ["状态 · 查看", "git status", "查看工作区和暂存区状态", "当前位于 main 分支，README.md 有未暂存的修改。", "On branch main\nChanges not staged for commit:\n  modified:   README.md\n\nno changes added to commit", 100],
    ["状态 · 简洁", "git status -sb", "简洁查看分支和文件状态", "main 分支的 README.md 有未暂存的修改。", "## main\n M README.md", 90],
    ["暂存 · 文件", "git add README.md", "暂存指定文件", "README.md 有修改；成功时通常没有输出。", "", 100],
    ["暂存 · 全部", "git add .", "暂存当前目录及子目录的变更", "当前目录位于仓库根目录；成功时通常没有输出。", "", 95],
    ["暂存 · 已跟踪", "git add -u", "暂存已跟踪文件的修改和删除", "新文件不会被此命令暂存；成功时通常没有输出。", "", 80],
    ["差异 · 工作区", "git diff", "查看未暂存的修改", "README.md 添加了一行文本。", "diff --git a/README.md b/README.md\n--- a/README.md\n+++ b/README.md\n@@ -1 +1,2 @@\n # Project\n+Hello Git", 95],
    ["差异 · 暂存区", "git diff --staged", "查看已暂存的修改", "README.md 的修改已暂存。", "diff --git a/README.md b/README.md\n--- a/README.md\n+++ b/README.md\n@@ -1 +1,2 @@\n # Project\n+Hello Git", 90],
    ["差异 · 文件", "git diff -- README.md", "查看指定文件的未暂存修改", "README.md 添加了一行文本。", "diff --git a/README.md b/README.md\n--- a/README.md\n+++ b/README.md\n@@ -1 +1,2 @@\n # Project\n+Hello Git", 85],
    ["提交 · 创建", 'git commit -m "Update README"', "提交暂存的修改", "README.md 的修改已暂存。", "[main a1b2c3d] Update README\n 1 file changed, 1 insertion(+)", 100],
    ["历史 · 查看", "git log", "查看提交历史", "示例仓库有一次提交；仅展示部分信息。", "commit a1b2c3d4e5f6789012345678901234567890abcd\nAuthor: Demo <demo@example.test>\nDate:   Thu Jan 1 10:00:00 2026 +0000\n\n    Update README", 95],
    ["历史 · 简洁", "git log --oneline", "以单行格式查看提交历史", "示例仓库有两次提交。", "a1b2c3d Update README\nb2c3d4e Initial commit", 95],
    ["历史 · 图形", "git log --oneline --graph --all", "查看所有分支的提交关系", "示例仓库有 main 和 feature 分支。", "* a1b2c3d Add feature\n* b2c3d4e Initial commit", 85],
    ["历史 · 最近", "git log -1 --oneline", "查看最近一次提交", "最新提交更新了 README。", "a1b2c3d Update README", 85],
    ["历史 · 文件", "git log --oneline -- README.md", "查看指定文件的提交历史", "README.md 参与了两次提交。", "a1b2c3d Update README\nb2c3d4e Initial commit", 80],
    ["历史 · 详情", "git show --stat HEAD", "查看最近提交的文件统计", "最近一次提交修改了 README.md。", "commit a1b2c3d4e5f6789012345678901234567890abcd\nAuthor: Demo <demo@example.test>\nDate:   Thu Jan 1 10:00:00 2026 +0000\n\n    Update README\n\n README.md | 1 +\n 1 file changed, 1 insertion(+)", 80],
    ["分支 · 列表", "git branch", "列出本地分支", "当前分支为 main，还有 feature 分支。", "  feature\n* main", 95],
    ["分支 · 当前", "git branch --show-current", "查看当前分支名称", "当前分支为 main。", "main", 85],
    ["分支 · 创建", "git branch feature/login", "创建本地分支", "当前位于 main，目标分支尚不存在；成功时通常没有输出。", "", 85],
    ["分支 · 切换", "git switch feature/login", "切换到已有分支", "feature/login 已存在，工作区没有冲突。", "Switched to branch 'feature/login'", 90],
    ["分支 · 创建切换", "git switch -c feature/login", "创建并切换到新分支", "feature/login 尚不存在。", "Switched to a new branch 'feature/login'", 90],
    ["分支 · 合并", "git merge feature/login", "将功能分支合并到当前分支", "当前位于 main，可以快进合并。", "Updating b2c3d4e..a1b2c3d\nFast-forward\n README.md | 1 +\n 1 file changed, 1 insertion(+)", 85],
    ["分支 · 删除", "git branch -d feature/login", "删除已合并的本地分支", "feature/login 已合并且不是当前分支。", "Deleted branch feature/login (was a1b2c3d).", 80],
    ["分支 · 远程", "git branch -r", "列出远程跟踪分支", "origin 上有 main 和 feature 分支。", "  origin/feature\n  origin/main", 75],
    ["分支 · 全部", "git branch -a", "列出本地和远程跟踪分支", "本地和远程各有 main 分支。", "* main\n  remotes/origin/main", 85],
    ["远程 · 查看", "git remote -v", "查看远程仓库地址", "origin 指向示例地址。", "origin\thttps://example.test/team/project.git (fetch)\norigin\thttps://example.test/team/project.git (push)", 90],
    ["远程 · 添加", "git remote add origin https://example.test/team/project.git", "添加远程仓库", "origin 尚未配置；成功时通常没有输出。", "", 80],
    ["远程 · 下载", "git fetch origin", "获取远程更新", "origin 已配置且没有新更新；本关不连接网络。", "", 90],
    ["远程 · 拉取", "git pull --ff-only origin main", "通过快进拉取远程更新", "本地 main 已与 origin/main 一致；本关不连接网络。", "From https://example.test/team/project\n * branch            main       -> FETCH_HEAD\nAlready up to date.", 85],
    ["远程 · 推送", "git push -u origin feature/login", "推送分支并设置上游", "远程仓库可访问，feature/login 尚未推送；本关不连接网络。", "To https://example.test/team/project.git\n * [new branch]      feature/login -> feature/login\nbranch 'feature/login' set up to track 'origin/feature/login'.", 90],
    ["远程 · 地址", "git remote get-url origin", "查看远程仓库地址", "origin 指向示例地址。", "https://example.test/team/project.git", 75],
    ["撤销 · 取消暂存", "git restore --staged README.md", "取消暂存文件修改", "README.md 已暂存；工作区修改保留，成功时通常没有输出。", "", 85],
    ["撤销 · 工作区", "git restore README.md", "恢复工作区中的文件", "README.md 有未暂存修改。真实环境执行前请确认：此操作会丢弃这些修改。", "", 75],
    ["撤销 · 新提交", "git revert HEAD --no-edit", "创建新提交撤销最近一次提交", "最近提交可无冲突撤销，提交历史会保留。", "[main c3d4e5f] Revert \"Update README\"\n 1 file changed, 1 deletion(-)", 75],
    ["撤销 · 移动分支", "git reset --soft HEAD~1", "撤回最近提交并保留暂存内容", "至少有两次提交。真实环境执行前请确认，避免改写已共享的历史。", "", 65],
    ["暂存变更 · 保存", 'git stash push -m "work in progress"', "临时保存工作区修改", "工作区有已跟踪文件的未提交修改。", "Saved working directory and index state On main: work in progress", 85],
    ["暂存变更 · 列表", "git stash list", "列出已保存的临时变更", "有一条临时变更记录。", "stash@{0}: On main: work in progress", 85],
    ["暂存变更 · 详情", "git stash show --stat", "查看最近临时变更的文件统计", "最近的临时变更包含 README.md。", " README.md | 1 +\n 1 file changed, 1 insertion(+)", 75],
    ["暂存变更 · 恢复", "git stash apply", "恢复最近的临时变更并保留记录", "最近一条临时变更可无冲突应用。", "On branch main\nChanges not staged for commit:\n  modified:   README.md", 75],
    ["暂存变更 · 恢复删除", "git stash pop", "恢复并移除最近的临时变更", "最近一条临时变更可无冲突应用。", "On branch main\nChanges not staged for commit:\n  modified:   README.md\nDropped refs/stash@{0} (d4e5f6a789012345678901234567890123456789)", 80],
    ["标签 · 列表", "git tag", "列出本地标签", "仓库有两个版本标签。", "v1.0.0\nv1.1.0", 80],
    ["标签 · 创建", "git tag v1.2.0", "为当前提交创建轻量标签", "v1.2.0 尚不存在；成功时通常没有输出。", "", 75],
    ["标签 · 注解", 'git tag -a v1.2.0 -m "Release v1.2.0"', "创建带注解的标签", "v1.2.0 尚不存在；成功时通常没有输出。", "", 75],
    ["配置 · 用户名", "git config --local user.name", "查看当前仓库的提交用户名", "当前仓库配置的用户名为 Demo。", "Demo", 75],
    ["配置 · 邮箱", "git config --local user.email", "查看当前仓库的提交邮箱", "当前仓库配置了示例邮箱。", "demo@example.test", 75],
    ["文件 · 跟踪", "git ls-files", "列出已跟踪的文件", "示例仓库跟踪 README.md 和 app.py。", "README.md\napp.py", 75],
    ["文件 · 忽略", "git check-ignore debug.log", "检查文件是否被忽略", ".gitignore 包含 *.log 规则。", "debug.log", 75],
    ["文件 · 归属", "git blame -L 1,1 README.md", "查看文件首行的提交信息", "README.md 的第一行来自示例提交。", "^b2c3d4e (Demo 2026-01-01 10:00:00 +0000 1) # Project", 70]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Git"
  });
})();
