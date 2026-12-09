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
    ["筛选 · 模糊匹配", "SELECT name FROM users WHERE name LIKE 'A%';", "查找姓名以 A 开头的用户", "name\nAna", 80],
    ["查询 · 编号", "SELECT id, name FROM users;", "查看用户编号和姓名", "id | name\n1 | Ana\n2 | Bo\n3 | Chen\n4 | Di", 90],
    ["查询 · 城市", "SELECT name, city FROM users;", "查看用户和所在城市", "name | city\nAna | Beijing\nBo | Shanghai\nChen | Beijing\nDi | Shanghai", 90],
    ["筛选 · 等于", "SELECT name FROM users WHERE age = 20;", "查找年龄为 20 的用户", "name\nBo\nDi", 90],
    ["筛选 · 不等于", "SELECT name FROM users WHERE city != 'Beijing';", "查找不在北京的用户", "name\nBo\nDi", 80],
    ["筛选 · 大于等于", "SELECT name FROM users WHERE age >= 28;", "查找年龄至少为 28 的用户", "name\nAna\nChen", 85],
    ["筛选 · 小于", "SELECT name FROM users WHERE age < 28;", "查找年龄小于 28 的用户", "name\nBo\nDi", 85],
    ["筛选 · 范围", "SELECT name FROM users WHERE age BETWEEN 20 AND 28;", "查找年龄在 20 到 28 之间的用户", "name\nAna\nBo\nDi", 80],
    ["筛选 · 集合", "SELECT name FROM users WHERE id IN (1, 3);", "查找编号为 1 或 3 的用户", "name\nAna\nChen", 85],
    ["筛选 · 排除", "SELECT name FROM users WHERE id NOT IN (1, 3);", "排除编号为 1 或 3 的用户", "name\nBo\nDi", 75],
    ["筛选 · 或", "SELECT name FROM users WHERE age = 28 OR age = 35;", "查找年龄为 28 或 35 的用户", "name\nAna\nChen", 80],
    ["筛选 · 非", "SELECT name FROM users WHERE NOT age = 20;", "查找年龄不为 20 的用户", "name\nAna\nChen", 70],
    ["筛选 · 后缀", "SELECT name FROM users WHERE name LIKE '%i';", "查找姓名以 i 结尾的用户", "name\nDi", 75],
    ["筛选 · 子串", "SELECT name FROM users WHERE name LIKE '%h%';", "查找姓名中包含 h 的用户", "name\nChen", 75],
    ["排序 · 编号", "SELECT name FROM users ORDER BY id DESC;", "按编号降序排列用户", "name\nDi\nChen\nBo\nAna", 85],
    ["排序 · 年龄", "SELECT name, age FROM users ORDER BY age, id;", "按年龄升序排列用户", "name | age\nBo | 20\nDi | 20\nAna | 28\nChen | 35", 85],
    ["排序 · 城市", "SELECT name, city FROM users ORDER BY city, name;", "按城市和姓名排序", "name | city\nAna | Beijing\nChen | Beijing\nBo | Shanghai\nDi | Shanghai", 80],
    ["分页 · 偏移", "SELECT name FROM users ORDER BY id LIMIT 2 OFFSET 1;", "从第二位用户开始查看两条记录", "name\nBo\nChen", 80],
    ["分页 · 最后一条", "SELECT name FROM users ORDER BY id DESC LIMIT 1;", "查看编号最大的用户", "name\nDi", 80],
    ["统计 · 最小值", "SELECT MIN(age) FROM users;", "查看最小年龄", "MIN(age)\n20", 80],
    ["统计 · 总和", "SELECT SUM(age) FROM users;", "计算年龄总和", "SUM(age)\n103", 75],
    ["统计 · 去重", "SELECT COUNT(DISTINCT city) FROM users;", "统计不同城市的数量", "COUNT(DISTINCT city)\n2", 80],
    ["统计 · 条件", "SELECT COUNT(*) FROM users WHERE age = 20;", "统计年龄为 20 的用户", "COUNT(*)\n2", 85],
    ["统计 · 分组", "SELECT age, COUNT(*) FROM users GROUP BY age ORDER BY age;", "按年龄统计用户数量", "age | COUNT(*)\n20 | 2\n28 | 1\n35 | 1", 80],
    ["统计 · 分组筛选", "SELECT age FROM users GROUP BY age HAVING COUNT(*) > 1;", "查找有多个用户的年龄", "age\n20", 75],
    ["统计 · 城市平均", "SELECT city, AVG(age) FROM users GROUP BY city ORDER BY city;", "计算各城市的平均年龄", "city | AVG(age)\nBeijing | 31.5\nShanghai | 20.0", 75],
    ["表达式 · 计算", "SELECT name, age + 1 AS next_age FROM users;", "计算每个用户下一年的年龄", "name | next_age\nAna | 29\nBo | 21\nChen | 36\nDi | 21", 75],
    ["表达式 · 别名", "SELECT name AS user_name FROM users;", "为查询结果列设置别名", "user_name\nAna\nBo\nChen\nDi", 85],
    ["表达式 · 条件", "SELECT name, CASE WHEN age >= 28 THEN 'senior' ELSE 'junior' END AS category FROM users;", "按年龄为用户分类", "name | category\nAna | senior\nBo | junior\nChen | senior\nDi | junior", 75],
    ["字符串 · 大写", "SELECT UPPER(name) FROM users;", "将用户名转换为大写", "UPPER(name)\nANA\nBO\nCHEN\nDI", 75],
    ["字符串 · 长度", "SELECT name, LENGTH(name) FROM users;", "计算用户名的字符数", "name | LENGTH(name)\nAna | 3\nBo | 2\nChen | 4\nDi | 2", 75],
    ["字符串 · 提取", "SELECT SUBSTR(name, 1, 1) FROM users;", "提取用户名的首字符", "SUBSTR(name, 1, 1)\nA\nB\nC\nD", 70],
    ["子查询 · 最大值", "SELECT name FROM users WHERE age = (SELECT MAX(age) FROM users);", "查找年龄最大的用户", "name\nChen", 75],
    ["子查询 · 平均值", "SELECT name FROM users WHERE age > (SELECT AVG(age) FROM users);", "查找年龄高于平均值的用户", "name\nAna\nChen", 75],
    ["空值 · 默认值", "SELECT COALESCE(NULL, 'unknown');", "为空值提供默认结果", "COALESCE(NULL, 'unknown')\nunknown", 75],
    ["查询 · 常量", "SELECT 2 + 3 AS total;", "计算表达式并命名结果", "total\n5", 70]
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
