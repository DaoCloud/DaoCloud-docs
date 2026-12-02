(() => {
  if (!document.getElementById("kubectl-game")) return;
  const exercises = [
    ["入门 · 帮助", "./dce5-installer --help", "查看安装器帮助", "假设已准备安装器；不同版本的参数可能不同。", "模拟：显示 dce5-installer 的命令帮助。", 90, "实际部署前应查看安装版本的帮助。"],
    ["入门 · 部署帮助", "./offline/dce5-installer cluster-create --help", "查看集群部署参数", "假设当前目录存在 offline 安装目录。", "Usage: dce5-installer cluster-create [flags]\n-c, --clusterConfig string\n-m, --manifest string\n--upgrade string（模拟节选）", 85, "cluster-create 的选项包括配置文件、组件清单和升级范围。"],
    ["配置 · 单节点", "./dce5-installer generate-config --master=1", "生成单控制节点模板", "假设当前安装器支持 generate-config。", "模拟：已生成单控制节点的 clusterConfig 模板。", 80, "生成的模板需要根据实际环境填写和检查。"],
    ["配置 · 高可用", "./dce5-installer generate-config --master=3", "生成三控制节点模板", "假设计划使用三个控制节点。", "模拟：已生成三控制节点的 clusterConfig 模板。", 75, "生成模板不代表节点已准备就绪。"],
    ["配置 · 工作节点", "./dce5-installer generate-config --master=3 --worker=3", "生成含工作节点的模板", "假设计划使用三个控制节点和三个工作节点。", "模拟：已生成包含 3 个控制节点和 3 个工作节点的模板。", 75, "节点地址和凭据仍需按实际环境配置。"],
    ["配置 · 内建离线", "./dce5-installer generate-config --master=1 --access-type=builtin", "生成内建离线模板", "假设计划使用单控制节点和内建离线资源。", "模拟：已生成内建离线资源配置模板。", 75, "builtin 表示使用内建离线资源。"],
    ["配置 · 外部离线", "./dce5-installer generate-config --master=1 --access-type=external", "生成外部资源模板", "假设计划使用外部离线资源。", "模拟：已生成外部资源配置模板。", 70, "external 场景需要准备相应外部资源。"],
    ["配置 · 社区版", "./dce5-installer generate-config --install-mode=install-app", "生成现有集群安装模板", "假设计划将 DCE 社区版安装到已有 Kubernetes 集群。", "模拟：已生成 install-app 配置模板。", 80, "install-app 用于已有 Kubernetes 集群场景。"],
    ["配置 · 社区版离线", "./dce5-installer generate-config --install-mode=install-app --access-type=builtin", "生成社区版离线模板", "假设计划使用已有集群和内建离线资源。", "模拟：已生成 install-app 内建离线模板。", 70, "模板仍需根据集群和离线资源调整。"],
    ["安装 · 集群", "./offline/dce5-installer cluster-create -c ./offline/sample/clusterConfig.yaml -m ./offline/sample/manifest.yaml", "部署 DCE 集群", "假设离线资源和配置已经准备；真实命令会修改集群。", "模拟：开始执行集群和软件栈部署。", 90, "-c 指定集群配置，-m 指定组件清单。"],
    ["安装 · 社区版", "./dce5-installer install-app -c clusterConfig.yaml -z", "在线安装社区版", "假设 Kubernetes 集群和配置文件已准备。", "模拟：开始在已有集群安装社区版。", 80, "-z 使用最小化副本设置，须结合实际容量评估。"],
    ["升级 · 产品", "./offline/dce5-installer cluster-create -c ./offline/sample/clusterConfig.yaml -m ./offline/sample/manifest.yaml --upgrade gproduct", "升级产品功能模块", "假设已完成备份和升级前检查。", "模拟：开始升级产品功能模块。", 80, "gproduct 指定产品组件升级范围。"],
    ["升级 · 基础设施", "./offline/dce5-installer cluster-create -c ./offline/sample/clusterConfig.yaml -m ./offline/sample/manifest.yaml --upgrade infrastructure", "升级基础设施模块", "假设已完成备份和升级前检查。", "模拟：开始升级基础设施模块。", 75, "infrastructure 对应基础设施组件。"],
    ["升级 · 组合", "./offline/dce5-installer cluster-create -c ./offline/sample/clusterConfig.yaml -m ./offline/sample/manifest.yaml --upgrade infrastructure,gproduct", "升级基础设施和产品模块", "假设已确认版本兼容并完成升级准备。", "模拟：开始升级基础设施和产品模块。", 75, "多个升级范围以逗号分隔。"],
    ["安装 · 步骤", "./dce5-installer cluster-create -c clusterConfig.yaml -m manifest-enterprise.yaml -j11", "执行安装步骤 11", "假设升级前需执行文档中的数据库准备步骤。", "模拟：开始执行第 11 步。", 65, "步骤编号依赖安装器版本和部署方式，实际操作需查阅指南。"],
    ["安装 · 排障", "./dist/dce5-installer cluster-create -c ./sample/clusterConfig.yaml -m ./sample/manifest.yaml --max-tasks 2", "限制并发安装任务", "假设离线部署文件与配置已就绪。", "模拟：开始部署，最大并发任务数为 2。", 70, "--max-tasks 用于控制并发任务数量。"],
    ["离线资源 · ISO", "dce5-installer import-artifact --iso-path=/home/iso/TencentOS-Server-3.1-TK4-x86_64-minimal-2209.3.iso", "导入操作系统 ISO", "假设安装器版本不低于 v0.9.0，ISO 文件存在。", "模拟：开始导入指定 ISO 资源。", 70, "import-artifact 可导入离线资源；实际路径须存在。"],
    ["离线资源 · 软件包", "dce5-installer import-artifact --os-pkgs-path=/home/os-pkgs/os-pkgs-tencent31-v0.6.2.tar.gz", "导入操作系统软件包", "假设安装器版本不低于 v0.9.0，软件包存在。", "模拟：开始导入指定操作系统软件包。", 70, "软件包应与目标操作系统及架构匹配。"],
    ["离线资源 · 目录", "dce5-installer import-artifact --offline-path=/home/offline/", "导入离线资源目录", "假设安装器版本不低于 v0.9.0，离线资源目录存在。", "模拟：开始导入 /home/offline/ 中的离线资源。", 70, "导入前应检查离线资源与目标版本的兼容性。"],
    ["升级 · 证书", "dce5-installer cluster-create -c clusterconfig.yaml -m manifest.yaml --update-kind-certs", "更新 kind 证书", "假设符合文档中的证书更新场景，安装器版本至少为 v0.20.0。", "模拟：开始更新 kind 证书。", 60, "证书更新会影响集群访问，实际执行前应查阅对应版本的 FAQ。"]
  ];
  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({ tag, title, context, answers: [command], output, frequencyScore, explanation }));
  window.startCommandGame({ levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "DaoCloud 安装器" });
})();
