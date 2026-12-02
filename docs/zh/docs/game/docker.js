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
    ["镜像 · 删除", "docker image rm demo-web:1.0", "删除本地镜像标签", "同一镜像还有其他标签；真实环境删除前请确认镜像。", "Untagged: demo-web:1.0", 75]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "Docker"
  });
})();
