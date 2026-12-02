(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["故障 1 · DNS", "dig missing.demo.test +short", "查询无法访问的域名", "用户报告 missing.demo.test 无法访问。", "", 80, "没有返回地址；继续检查 DNS 响应。"],
    ["故障 1 · DNS", "dig missing.demo.test", "查看域名解析的完整响应", "上一条查询没有返回地址。", ";; ->>HEADER<<- opcode: QUERY, status: NXDOMAIN, id: 1234\n;; ANSWER SECTION:", 80, "NXDOMAIN 表示解析器认为该名称不存在。"],
    ["故障 1 · DNS", "cat /etc/resolv.conf", "查看当前 DNS 服务器", "检查客户端使用的解析器。", "nameserver 192.0.2.53", 75, "当前使用 192.0.2.53 作为 DNS 服务器。"],
    ["故障 1 · DNS", "dig @192.0.2.53 known.demo.test +short", "查询一个已知域名", "用同一 DNS 服务器查询已知存在的名称。", "192.0.2.10", 75, "解析器能回答其他域名；应检查 missing.demo.test 的 DNS 记录。"],
    ["故障 1 · DNS", "curl -I http://missing.demo.test", "确认应用访问错误", "客户端仍使用当前解析器。", "curl: (6) Could not resolve host: missing.demo.test", 85, "请求未能解析域名，尚未建立 HTTP 连接。"],
    ["故障 2 · 端口", "dig api.demo.test +short", "查询 API 的地址", "api.demo.test:8080 无法连接。", "192.0.2.20", 80, "域名已解析到 192.0.2.20。"],
    ["故障 2 · 端口", "curl -i http://api.demo.test:8080/healthz", "请求 API 健康检查", "DNS 已返回 192.0.2.20。", "curl: (7) Failed to connect to api.demo.test port 8080: Connection refused", 85, "连接被拒绝；检查目标主机的监听状态。"],
    ["故障 2 · 端口", "ss -tln", "查看目标主机的监听端口", "以下命令在 192.0.2.20 上运行。", "State  Recv-Q Send-Q Local Address:Port Peer Address:Port\nLISTEN 0      128          0.0.0.0:22        0.0.0.0:*", 85, "没有进程监听 8080；继续检查服务。"],
    ["故障 2 · 服务", "systemctl status demo-api --no-pager", "查看 API 服务状态", "命令在目标主机上运行。", "● demo-api.service - Demo API\n     Loaded: loaded (/etc/systemd/system/demo-api.service; enabled)\n     Active: failed (Result: exit-code)", 85, "demo-api 启动失败。"],
    ["故障 2 · 日志", "journalctl -u demo-api -n 2 --no-pager", "查看 API 服务日志", "demo-api 当前处于 failed 状态。", "Jan 01 10:00:00 host demo-api[210]: ERROR missing /etc/demo-api/config.yaml\nJan 01 10:00:01 host systemd[1]: demo-api.service: Failed with result 'exit-code'.", 80, "日志显示缺少配置文件，应检查部署配置。"],
    ["故障 3 · DNS", "dig frontend.demo.test +short", "查询前端服务地址", "frontend.demo.test 返回服务不可用。", "192.0.2.30", 80, "域名解析正常，继续检查 HTTP 响应。"],
    ["故障 3 · HTTP", "curl -i http://frontend.demo.test/", "查看前端 HTTP 响应", "前端地址为 192.0.2.30。", "HTTP/1.1 503 Service Unavailable\nContent-Type: text/plain\n\nupstream unavailable", 90, "前端能够响应，但报告上游不可用。"],
    ["故障 3 · 端口", "ss -tlnp", "查看前端主机的监听进程", "以下命令在前端主机上运行。", "State  Recv-Q Send-Q Local Address:Port Peer Address:Port Process\nLISTEN 0      128          0.0.0.0:80        0.0.0.0:* users:((\"proxy\",pid=120,fd=6))", 85, "代理监听 80 端口；预期的本机上游端口 9000 未监听。"],
    ["故障 3 · 上游", "curl -i http://127.0.0.1:9000/healthz", "检查本机上游健康状态", "代理配置的上游地址是 127.0.0.1:9000。", "curl: (7) Failed to connect to 127.0.0.1 port 9000: Connection refused", 85, "上游连接被拒绝；查看代理日志。"],
    ["故障 3 · 日志", "journalctl -u demo-proxy -n 2 --no-pager", "查看代理错误日志", "命令在前端主机上运行。", "Jan 01 10:05:00 host proxy[120]: connect() failed (111: Connection refused) while connecting to upstream\nJan 01 10:05:00 host proxy[120]: upstream: http://127.0.0.1:9000/healthz", 80, "DNS 和前端均可用；应检查本机上游服务及其监听端口。"]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore, explanation]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {}, gameName: "网络排障"
  });
})();
