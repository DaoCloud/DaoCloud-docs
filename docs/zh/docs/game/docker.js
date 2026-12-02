(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["入门 · 版本", "docker version --format '{{.Client.Version}}'", "查看 Docker 客户端版本", "示例客户端的版本为 27.3.1。", "27.3.1", 65],
    ["镜像 · 拉取", "docker pull nginx:1.27", "拉取指定版本的镜像", "示例环境中尚未下载 nginx:1.27。", "1.27: Pulling from library/nginx\nStatus: Downloaded newer image for nginx:1.27\ndocker.io/library/nginx:1.27", 90],
    ["镜像 · 查询", "docker image ls", "列出本地镜像", "示例环境中有 nginx:1.27。", "REPOSITORY   TAG       IMAGE ID       CREATED       SIZE\nnginx        1.27      f1e2d3c4b5a6   2 weeks ago   188MB", 90],
    ["镜像 · 构建", "docker build -t demo-web:1.0 .", "构建并标记镜像", "当前目录中有 Dockerfile。", "[+] Building 1.0s (5/5) FINISHED\n => naming to docker.io/library/demo-web:1.0", 90],
    ["容器 · 运行", "docker run -d --name web -p 8080:80 nginx:1.27", "启动容器并映射端口", "镜像已下载，容器名 web 尚未使用。", "a1b2c3d4e5f67890a1b2c3d4e5f67890a1b2c3d4e5f67890a1b2c3d4e5f67890", 95],
    ["容器 · 查询", "docker ps", "查看运行中的容器", "web 正在运行，主机端口 8080 映射到容器端口 80。", "CONTAINER ID   IMAGE        COMMAND                  STATUS          PORTS                  NAMES\na1b2c3d4e5f6   nginx:1.27   \"/docker-entrypoint…\"   Up 2 minutes    0.0.0.0:8080->80/tcp   web", 95],
    ["容器 · 查询", "docker ps -a", "查看所有容器，包括已停止的容器", "web 正在运行，old-web 已停止。", "CONTAINER ID   IMAGE        STATUS                    NAMES\na1b2c3d4e5f6   nginx:1.27   Up 2 minutes              web\nb1c2d3e4f5a6   nginx:1.27   Exited (0) 1 minute ago   old-web", 90],
    ["排障 · 日志", "docker logs web", "查看容器日志", "web 容器输出了启动日志。", "/docker-entrypoint.sh: Configuration complete; ready for start up\n2026/01/01 10:00:00 [notice] 1#1: start worker processes", 90],
    ["容器 · 执行", "docker exec web nginx -v", "在运行中的容器内查看 nginx 版本", "web 正在运行并包含 nginx。", "nginx version: nginx/1.27.0", 85],
    ["排障 · 状态", "docker inspect --format '{{.State.Status}}' web", "查看容器运行状态", "web 正在运行。", "running", 75],
    ["网络 · 端口", "docker port web", "查看容器端口映射", "web 将容器端口 80 映射到主机端口 8080。", "80/tcp -> 0.0.0.0:8080", 75],
    ["容器 · 停止", "docker stop web", "停止运行中的容器", "web 正在运行；本关仅模拟停止操作。", "web", 85],
    ["容器 · 启动", "docker start web", "启动已停止的容器", "web 已停止；本关仅模拟启动操作。", "web", 80],
    ["容器 · 删除", "docker rm web", "删除已停止的容器", "web 已停止；真实环境删除前请确认容器。", "web", 80],
    ["镜像 · 删除", "docker image rm demo-web:1.0", "删除本地镜像标签", "同一镜像还有其他标签；真实环境删除前请确认镜像。", "Untagged: demo-web:1.0", 75],
    ["入门 · 版本", "docker --version", "查看 Docker 客户端版本摘要", "示例客户端的版本为 27.3.1。", "Docker version 27.3.1, build ce12230", 85],
    ["镜像 · 查询", "docker images -q", "只列出本地镜像 ID", "示例环境中有一个本地镜像。", "f1e2d3c4b5a6", 75],
    ["镜像 · 筛选", "docker image ls nginx", "筛选 nginx 镜像", "示例环境中有 nginx:1.27。", "REPOSITORY   TAG       IMAGE ID       CREATED       SIZE\nnginx        1.27      f1e2d3c4b5a6   2 weeks ago   188MB", 80],
    ["镜像 · 标记", "docker tag nginx:1.27 demo-nginx:1.0", "为镜像添加标签", "nginx:1.27 已存在；成功时通常没有输出。", "", 80],
    ["镜像 · 详情", "docker image inspect --format '{{.Os}}' nginx:1.27", "查看镜像的操作系统", "示例镜像基于 Linux。", "linux", 70],
    ["镜像 · 详情", "docker image inspect --format '{{.Architecture}}' nginx:1.27", "查看镜像的架构", "示例镜像的架构为 amd64。", "amd64", 70],
    ["镜像 · 历史", "docker history nginx:1.27", "查看镜像层的历史", "示例仅展示部分镜像层。", "IMAGE          CREATED       CREATED BY                                      SIZE\nf1e2d3c4b5a6   2 weeks ago   CMD [\"nginx\" \"-g\" \"daemon off;\"]              0B", 70],
    ["容器 · 名称", "docker ps --format '{{.Names}}'", "只显示运行中容器的名称", "示例环境中 web 正在运行。", "web", 80],
    ["容器 · 编号", "docker ps -q", "只显示运行中容器的 ID", "示例环境中 web 正在运行。", "a1b2c3d4e5f6", 80],
    ["容器 · 筛选", "docker ps -a --filter status=exited", "筛选已停止的容器", "示例环境中 old-web 已退出。", "CONTAINER ID   IMAGE        STATUS                    NAMES\nb1c2d3e4f5a6   nginx:1.27   Exited (0) 1 minute ago   old-web", 80],
    ["容器 · 筛选", "docker ps --filter name=web", "按名称筛选运行中的容器", "示例环境中 web 正在运行。", "CONTAINER ID   IMAGE        STATUS         NAMES\na1b2c3d4e5f6   nginx:1.27   Up 2 minutes   web", 80],
    ["容器 · 重启", "docker restart web", "重启容器", "示例容器 web 已存在。", "web", 85],
    ["容器 · 重命名", "docker rename web frontend", "重命名容器", "web 已存在且 frontend 未被占用；成功时通常没有输出。", "", 65],
    ["容器 · 等待", "docker wait worker", "等待容器退出并查看退出码", "示例容器 worker 正常退出。", "0", 60],
    ["容器 · 进程", "docker top web", "查看容器内的进程", "web 运行 nginx。", "UID   PID   PPID   C   STIME   TTY   TIME       CMD\nroot  1001  1000   0   10:00   ?     00:00:00   nginx: master process", 70],
    ["容器 · 资源", "docker stats --no-stream web", "查看容器的资源使用快照", "web 正在运行，数值为模拟示例。", "CONTAINER ID   NAME   CPU %   MEM USAGE / LIMIT   MEM %\na1b2c3d4e5f6   web    0.10%   12MiB / 1GiB        1.17%", 75],
    ["容器 · 变更", "docker diff web", "查看容器文件系统的变更", "示例容器添加了一个日志文件。", "C /var/log/nginx\nA /var/log/nginx/access.log", 65],
    ["容器 · 拷贝", "docker cp web:/etc/nginx/nginx.conf ./nginx.conf", "从容器复制配置文件", "web 内存在配置文件；本关仅模拟复制。", "Successfully copied 2.56kB to ./nginx.conf", 75],
    ["容器 · 执行", "docker exec web pwd", "查看容器进程的工作目录", "web 正在运行，默认工作目录为根目录。", "/", 75],
    ["日志 · 最近", "docker logs --tail 1 web", "查看容器最近一行日志", "web 的最近一行日志为启动成功消息。", "ready for connections", 85],
    ["日志 · 时间", "docker logs --timestamps web", "查看带时间戳的容器日志", "web 有一行示例日志。", "2026-01-01T10:00:00.000000000Z ready", 75],
    ["详情 · 名称", "docker inspect --format '{{.Name}}' web", "查看容器的内部名称", "示例容器名为 web。", "/web", 70],
    ["详情 · 镜像", "docker inspect --format '{{.Config.Image}}' web", "查看创建容器使用的镜像", "web 使用 nginx:1.27。", "nginx:1.27", 75],
    ["详情 · 退出码", "docker inspect --format '{{.State.ExitCode}}' worker", "查看容器退出码", "示例容器 worker 正常退出。", "0", 75],
    ["网络 · 列表", "docker network ls", "列出 Docker 网络", "示例仅展示默认 bridge 网络。", "NETWORK ID     NAME      DRIVER    SCOPE\nc1d2e3f4a5b6   bridge    bridge    local", 80],
    ["网络 · 创建", "docker network create demo-net", "创建自定义网络", "demo-net 尚不存在。", "d1e2f3a4b5c6d7e8f90123456789012345678901234567890123456789012345", 75],
    ["网络 · 连接", "docker network connect demo-net web", "将容器连接到网络", "demo-net 和 web 已存在；成功时通常没有输出。", "", 70],
    ["网络 · 断开", "docker network disconnect demo-net web", "断开容器的网络连接", "web 已连接 demo-net；成功时通常没有输出。", "", 65],
    ["网络 · 删除", "docker network rm demo-net", "删除未使用的网络", "demo-net 已存在且没有连接容器。", "demo-net", 70],
    ["存储 · 列表", "docker volume ls", "列出 Docker 卷", "示例环境有一个数据卷。", "DRIVER    VOLUME NAME\nlocal     demo-data", 80],
    ["存储 · 创建", "docker volume create demo-data", "创建数据卷", "demo-data 尚不存在。", "demo-data", 80],
    ["存储 · 删除", "docker volume rm demo-data", "删除未使用的数据卷", "demo-data 未被容器使用；删除会丢失卷内数据。", "demo-data", 70],
    ["容器 · 挂载", "docker run -d --name db -v demo-data:/data nginx:1.27", "启动容器并挂载数据卷", "demo-data 存在，db 尚未创建。", "c1b2c3d4e5f67890a1b2c3d4e5f67890a1b2c3d4e5f67890a1b2c3d4e5f67890", 75],
    ["容器 · 环境变量", "docker run --rm nginx:1.27 printenv PATH", "运行临时容器查看环境变量", "示例镜像设置了 PATH；容器退出后自动删除。", "/usr/local/sbin:/usr/local/bin:/usr/sbin:/usr/bin:/sbin:/bin", 80],
    ["存储 · 用量", "docker system df", "查看 Docker 磁盘用量", "示例环境中有一个镜像和一个容器。", "TYPE            TOTAL     ACTIVE    SIZE      RECLAIMABLE\nImages          1         1         188MB     0B (0%)\nContainers      1         1         0B        0B (0%)", 75]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Docker"
  });
})();
