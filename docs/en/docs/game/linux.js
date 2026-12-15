(() => {
  const game = document.getElementById("kubectl-game");
  if (!game) return;

  const exercises = [
    ["目录 · 入门", "pwd", "显示当前工作目录", "当前位于 /home/demo。", "", 95],
    ["目录 · 入门", "ls", "列出当前目录中的文件", "主目录中有 projects 目录和 notes.txt 文件。", "", 100],
    ["目录 · 入门", "cd /home/demo/projects", "切换到项目目录", "/home/demo/projects 是一个已有目录。", "", 95],
    ["目录 · 入门", "pwd -P", "显示当前工作目录的物理路径", "上一关切换到了项目目录。", "", 40],
    ["文件 · 查询", "ls -la", "查看所有文件及详细信息", "示例目录包含隐藏文件和 README.md。", "total 16\ndrwxr-xr-x 2 demo demo 4096 Jan  1 10:00 .\ndrwxr-xr-x 3 demo demo 4096 Jan  1 09:00 ..\n-rw-r--r-- 1 demo demo   12 Jan  1 10:00 .env\n-rw-r--r-- 1 demo demo   14 Jan  1 10:00 README.md", 90],
    ["文件 · 查询", "cat README.md", "查看文件内容", "README.md 中记录了项目简介。", "Hello, Linux!", 90],
    ["文本 · 查看", "head -n 2 app.log", "查看文件开头两行", "app.log 包含三行应用日志。", "INFO starting\nINFO ready", 75],
    ["文本 · 查看", "tail -n 2 app.log", "查看文件末尾两行", "app.log 包含三行应用日志。", "INFO ready\nERROR timeout", 90],
    ["文本 · 搜索", "grep ERROR app.log", "在日志中查找包含 ERROR 的行", "app.log 中有一行错误日志。", "ERROR timeout", 90],
    ["文本 · 统计", "wc -l app.log", "统计文件的行数", "app.log 包含三行。", "3 app.log", 65],
    ["文件 · 查找", "find . -name '*.log'", "查找当前目录下的日志文件", "当前目录和子目录各有一个日志文件。", "./app.log\n./logs/access.log", 80],
    ["文件 · 创建", "mkdir -v reports", "创建目录并显示操作结果", "当前目录中尚无 reports 目录。", "mkdir: created directory 'reports'", 75],
    ["文件 · 创建", "touch notes.txt", "创建空文件或更新文件时间", "当前目录中尚无 notes.txt；成功时通常没有输出。", "", 75],
    ["文件 · 复制", "cp -v README.md README.bak", "复制文件并显示操作结果", "当前目录中有 README.md。", "'README.md' -> 'README.bak'", 80],
    ["文件 · 移动", "mv -v notes.txt archive.txt", "重命名文件并显示操作结果", "当前目录中有 notes.txt。", "renamed 'notes.txt' -> 'archive.txt'", 80],
    ["文件 · 删除", "rm -v archive.txt", "删除文件并显示操作结果", "当前目录中有 archive.txt。真实环境执行删除前请确认路径。", "removed 'archive.txt'", 80],
    ["权限 · 文件", "chmod -v 644 notes.txt", "设置文件所有者可读写、其他用户只读", "当前目录中有 notes.txt。", "mode of 'notes.txt' changed from 0600 (rw-------) to 0644 (rw-r--r--)", 70],
    ["存储 · 目录", "du -sh logs", "汇总查看目录占用的空间", "logs 目录包含应用日志。", "12M\tlogs", 75],
    ["存储 · 磁盘", "df -h /", "以易读单位查看根文件系统空间", "示例系统的根文件系统已挂载。", "Filesystem      Size  Used Avail Use% Mounted on\n/dev/sda1        40G   12G   26G  32% /", 80],
    ["进程 · 查询", "ps aux", "查看系统进程", "示例系统中有一个应用进程。", "USER       PID %CPU %MEM    VSZ   RSS TTY      STAT START   TIME COMMAND\nroot         1  0.0  0.1  16800  4000 ?        Ss   09:00   0:01 /sbin/init\ndemo       210  0.2  0.5 120000 20000 ?        Sl   10:00   0:03 ./app", 80],
    ["内存 · 查询", "free -h", "以易读单位查看内存使用情况", "示例系统有 8 GiB 内存。", "               total        used        free      shared  buff/cache   available\nMem:           8.0Gi       2.0Gi       4.0Gi       100Mi       2.0Gi       5.5Gi\nSwap:          2.0Gi          0B       2.0Gi", 75],
    ["系统 · 查询", "uname -a", "查看内核和系统架构信息", "示例主机运行 Linux。", "Linux demo 6.8.0 #1 SMP x86_64 GNU/Linux", 60],
    ["用户 · 查询", "whoami", "查看当前用户名", "当前模拟用户是 demo。", "demo", 70],
    ["系统 · 时间", "date", "查看系统日期和时间", "示例时间为 UTC。", "Thu Jan  1 10:00:00 UTC 2026", 65],
    ["终端 · 输出", "echo 'hello linux'", "向终端输出文本", "输出一条问候消息。", "hello linux", 80],
    ["网络 · 地址", "ip addr", "查看网络接口和地址", "示例主机的 eth0 接口地址为 192.0.2.10。", "1: lo: <LOOPBACK,UP,LOWER_UP> mtu 65536\n    inet 127.0.0.1/8 scope host lo\n2: eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500\n    inet 192.0.2.10/24 scope global eth0", 85],
    ["网络 · 路由", "ip route", "查看路由表", "示例主机通过 eth0 访问默认网关。", "default via 192.0.2.1 dev eth0\n192.0.2.0/24 dev eth0 proto kernel scope link src 192.0.2.10", 75],
    ["网络 · 端口", "ss -tln", "查看正在监听的 TCP 端口", "示例主机上的应用监听 8080 端口。", "State  Recv-Q Send-Q Local Address:Port Peer Address:Port\nLISTEN 0      128          0.0.0.0:8080      0.0.0.0:*", 80],
    ["网络 · HTTP", "curl -I http://example.test", "获取 HTTP 响应头", "模拟站点 example.test 返回成功响应。", "HTTP/1.1 200 OK\nContent-Type: text/html\nContent-Length: 42", 85],
    ["网络 · 健康检查", "curl -s http://localhost:8080/healthz", "静默请求本机服务的健康检查接口", "模拟服务的健康检查返回 ok。", "ok", 85],
    ["网络 · 连通性", "ping -c 2 example.test", "发送两次 ICMP 请求检查连通性", "模拟域名解析为 192.0.2.10，主机可达。", "PING example.test (192.0.2.10) 56(84) bytes of data.\n64 bytes from 192.0.2.10: icmp_seq=1 ttl=64 time=1.0 ms\n64 bytes from 192.0.2.10: icmp_seq=2 ttl=64 time=1.1 ms\n\n--- example.test ping statistics ---\n2 packets transmitted, 2 received, 0% packet loss", 75],
    ["网络 · DNS", "dig example.test", "查询域名的 DNS 记录", "模拟 DNS 服务器返回一条 A 记录。", ";; ANSWER SECTION:\nexample.test.  300  IN  A  192.0.2.10", 65],
    ["服务 · 状态", "systemctl status nginx --no-pager", "查看 nginx 服务状态", "示例主机使用 systemd，nginx 正在运行。", "● nginx.service - A web server\n     Loaded: loaded (/usr/lib/systemd/system/nginx.service; enabled)\n     Active: active (running)", 85],
    ["服务 · 状态", "systemctl is-active nginx", "检查 nginx 服务是否正在运行", "示例主机上的 nginx 已启动。", "active", 75],
    ["服务 · 日志", "journalctl -u nginx -n 2 --no-pager", "查看 nginx 服务最近两条日志", "systemd 日志中记录了 nginx 的启动过程。", "Jan 01 10:00:00 demo systemd[1]: Starting nginx.service...\nJan 01 10:00:01 demo systemd[1]: Started nginx.service.", 80],
    ["系统 · 日志", "journalctl -p err -n 2 --no-pager", "查看最近两条错误级别的系统日志", "示例系统日志中有两条错误记录。", "Jan 01 10:01:00 demo app[210]: ERROR timeout\nJan 01 10:02:00 demo app[210]: ERROR connection refused", 65],
    ["文本 · 排序", "sort names.txt", "按字典顺序排列文本行", "names.txt 中依次包含 carol、alice、bob。", "alice\nbob\ncarol", 75],
    ["文本 · 统计", "sort names.txt | uniq -c", "排序后统计重复文本行", "names.txt 包含 bob 一次、alice 两次。", "      2 alice\n      1 bob", 75],
    ["文本 · 统计", "uniq -c sorted.txt", "统计相邻重复行", "sorted.txt 已排序，包含两行 alice 和一行 bob。", "      2 alice\n      1 bob", 65],
    ["文本 · 提取", "cut -d : -f 1 /etc/passwd", "提取账户文件中的用户名", "示例账户文件包含 root 和 demo 两个用户。", "root\ndemo", 65],
    ["文本 · 提取", "awk '{print $1}' access.log", "提取日志每行的第一列", "access.log 的第一列是客户端地址。", "192.0.2.10\n192.0.2.20", 75],
    ["文本 · 查看", "sed -n '1,2p' app.log", "打印文件的前两行", "app.log 包含三行应用日志。", "INFO starting\nINFO ready", 65],
    ["文本 · 搜索", "grep -i error app.log", "忽略大小写搜索错误日志", "app.log 中有一行 ERROR 日志。", "ERROR timeout", 85],
    ["压缩 · 打包", "tar -czf logs.tar.gz logs", "将日志目录打包并压缩", "logs 目录包含日志文件；成功时通常没有输出。", "", 80],
    ["压缩 · 查看", "tar -tzf logs.tar.gz", "列出压缩包中的文件", "示例压缩包包含 logs 目录和 access.log。", "logs/\nlogs/access.log", 70],
    ["压缩 · 解包", "tar -xzf logs.tar.gz", "解压 tar.gz 压缩包", "示例压缩包位于当前目录；成功时通常没有输出。", "", 80],
    ["压缩 · 文件", "gzip -k app.log", "压缩日志并保留原文件", "app.log 存在且 app.log.gz 尚不存在；成功时通常没有输出。", "", 55],
    ["压缩 · 查看", "zcat app.log.gz", "查看 gzip 压缩文件的内容", "压缩日志中有两行应用记录。", "INFO ready\nERROR timeout", 60],
    ["环境 · 变量", "env", "查看当前进程的环境变量", "示例环境只展示 HOME 和 PATH 两项变量。", "HOME=/home/demo\nPATH=/usr/local/bin:/usr/bin:/bin", 70],
    ["用户 · 身份", "id", "查看当前用户和所属用户组", "示例用户 demo 的 UID 和 GID 都是 1000。", "uid=1000(demo) gid=1000(demo) groups=1000(demo)", 75]
  ];

  const levels = exercises.map(([tag, command, effect, context, output, frequencyScore]) => ({
    tag,
    title: effect,
    context,
    answers: [command],
    output,
    frequencyScore,
    explanation: `${effect}。`
  }));
  let directory = "/home/demo";

  window.startCommandGame({
    levels,
    outputFor: (index, applyState) => {
      if (index === 0 || index === 3) return directory;
      if (index === 1) return directory === "/home/demo" ? "notes.txt  projects" : "app.log  README.md";
      if (index === 2 && applyState) directory = "/home/demo/projects";
      return levels[index].output;
    },
    resetEnvironment: targetIndex => { directory = targetIndex > 2 ? "/home/demo/projects" : "/home/demo"; },
    gameName: "Linux"
  });
})();
