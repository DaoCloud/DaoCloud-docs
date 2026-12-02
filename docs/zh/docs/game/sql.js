(() => {
  if (!document.getElementById("kubectl-game")) return;

  const context = "users 表：Ana 28 岁、Bo 20 岁、Chen 35 岁、Di 20 岁；城市分别为 Beijing、Shanghai、Beijing、Shanghai。";
  const exercises = [
    ["查询 · 全部", "SELECT * FROM users;", "查看所有用户", "id | name | age | city\n1 | Ana | 28 | Beijing\n2 | Bo | 20 | Shanghai\n3 | Chen | 35 | Beijing\n4 | Di | 20 | Shanghai", 95],
    ["查询 · 字段", "SELECT name FROM users;", "只查看用户名", "name\nAna\nBo\nChen\nDi", 95],
    ["查询 · 多列", "SELECT name, age FROM users;", "查看用户名和年龄", "name | age\nAna | 28\nBo | 20\nChen | 35\nDi | 20", 90],
    ["筛选 · 数值", "SELECT name FROM users WHERE age > 25;", "查找年龄大于 25 的用户", "name\nAna\nChen", 90],
    ["筛选 · 文本", "SELECT name FROM users WHERE city = 'Beijing';", "查找北京的用户", "name\nAna\nChen", 90],
    ["筛选 · 组合", "SELECT name FROM users WHERE city = 'Shanghai' AND age = 20;", "查找上海年龄为 20 的用户", "name\nBo\nDi", 80],
    ["排序 · 升序", "SELECT name FROM users ORDER BY name;", "按姓名升序排列", "name\nAna\nBo\nChen\nDi", 85],
    ["排序 · 降序", "SELECT name, age FROM users ORDER BY age DESC, id;", "按年龄降序排列", "name | age\nChen | 35\nAna | 28\nBo | 20\nDi | 20", 85],
    ["查询 · 限制", "SELECT name FROM users ORDER BY id LIMIT 2;", "查看前两位用户", "name\nAna\nBo", 80],
    ["查询 · 去重", "SELECT DISTINCT city FROM users ORDER BY city;", "列出不重复的城市", "city\nBeijing\nShanghai", 75],
    ["统计 · 数量", "SELECT COUNT(*) FROM users;", "统计用户数量", "COUNT(*)\n4", 90],
    ["统计 · 平均", "SELECT AVG(age) FROM users;", "计算平均年龄", "AVG(age)\n25.75", 75],
    ["统计 · 最大值", "SELECT MAX(age) FROM users;", "查看最大年龄", "MAX(age)\n35", 75],
    ["统计 · 分组", "SELECT city, COUNT(*) FROM users GROUP BY city ORDER BY city;", "统计每个城市的用户数量", "city | COUNT(*)\nBeijing | 2\nShanghai | 2", 80],
    ["筛选 · 模糊匹配", "SELECT name FROM users WHERE name LIKE 'A%';", "查找姓名以 A 开头的用户", "name\nAna", 80]
  ];

  const levels = exercises.map(([tag, command, title, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  const normalizeAnswer = value => value.replace(/'(?:''|[^'])*'|[A-Za-z_][A-Za-z_0-9]*/g, part => part.startsWith("'") ? part : part.toLowerCase()).replace(/;$/, "");
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {},
    gameName: "SQL", itemName: "语句", normalizeAnswer
  });
})();
