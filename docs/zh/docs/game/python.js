(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["入门 · 输出", 'print("Hello, Python!")', "输出一条问候", "每关都是独立的 Python 3 示例。", "Hello, Python!", 95],
    ["变量 · 赋值", 'name = "Python"; print(name)', "赋值并输出变量", "每关都是独立的 Python 3 示例。", "Python", 95],
    ["运算 · 算术", "print(7 // 2)", "计算整数的向下取整除法", "每关都是独立的 Python 3 示例。", "3", 85],
    ["运算 · 取余", "print(7 % 2)", "计算整数的余数", "每关都是独立的 Python 3 示例。", "1", 80],
    ["条件 · 比较", "print(3 > 2)", "比较两个整数", "每关都是独立的 Python 3 示例。", "True", 90],
    ["条件 · 分支", 'print("yes" if 3 > 2 else "no")', "根据条件选择输出", "每关都是独立的 Python 3 示例。", "yes", 85],
    ["循环 · 遍历", "for i in range(1, 4): print(i)", "循环输出 1 到 3", "每关都是独立的 Python 3 示例。", "1\n2\n3", 90],
    ["列表 · 创建", "print([1, 2, 3])", "创建并输出列表", "每关都是独立的 Python 3 示例。", "[1, 2, 3]", 95],
    ["列表 · 长度", "print(len([1, 2, 3]))", "计算列表长度", "每关都是独立的 Python 3 示例。", "3", 90],
    ["列表 · 切片", "print([1, 2, 3, 4][1:3])", "提取列表的一部分", "切片不包含结束位置的元素。", "[2, 3]", 85],
    ["列表 · 推导", "print([n * 2 for n in range(3)])", "用列表推导式生成结果", "range(3) 产生 0、1、2。", "[0, 2, 4]", 80],
    ["字典 · 查询", 'print({"web": 8080}["web"])', "通过键查询字典中的值", "每关都是独立的 Python 3 示例。", "8080", 85],
    ["字符串 · 大写", 'print("python".upper())', "将字符串转换为大写", "每关都是独立的 Python 3 示例。", "PYTHON", 80],
    ["字符串 · 包含", 'print("ell" in "hello")', "检查字符串是否包含指定内容", "每关都是独立的 Python 3 示例。", "True", 85],
    ["函数 · 调用", "print((lambda a, b: a + b)(2, 3))", "调用函数计算两个数之和", "这里使用匿名函数。", "5", 65],
    ["变量 · 类型", "print(type(42).__name__)", "查看变量的类型名称", "每关都是独立的 Python 3 示例。", "int", 85],
    ["变量 · 交换", "a, b = 1, 2; a, b = b, a; print(a, b)", "交换两个变量的值", "每关都是独立的 Python 3 示例。", "2 1", 80],
    ["运算 · 浮点", "print(7 / 2)", "计算除法并得到浮点数", "每关都是独立的 Python 3 示例。", "3.5", 90],
    ["运算 · 幂", "print(2 ** 3)", "计算整数的幂", "每关都是独立的 Python 3 示例。", "8", 80],
    ["运算 · 逻辑", "print(True and False)", "计算逻辑与", "每关都是独立的 Python 3 示例。", "False", 85],
    ["条件 · 分支", 'if 3 > 2: print("yes")', "满足条件时输出结果", "每关都是独立的 Python 3 示例。", "yes", 90],
    ["循环 · 筛选", "for i in range(1, 4): print(i) if i != 2 else None", "遍历时只输出指定值", "range(1, 4) 产生 1、2、3。", "1\n3", 75],
    ["循环 · 下标", 'for i, v in enumerate(["a", "b"]): print(i, v)', "遍历列表的下标和值", "enumerate 默认从 0 开始计数。", "0 a\n1 b", 85],
    ["列表 · 下标", "print([10, 20, 30][1])", "按下标读取列表元素", "Python 的下标从 0 开始。", "20", 90],
    ["列表 · 末尾", "print([10, 20, 30][-1])", "读取列表的最后一个元素", "负下标从列表末尾开始计数。", "30", 85],
    ["列表 · 追加", "items = [1, 2]; items.append(3); print(items)", "向列表追加元素", "每关都是独立的 Python 3 示例。", "[1, 2, 3]", 90],
    ["列表 · 排序", "print(sorted([3, 1, 2]))", "返回排序后的列表", "sorted 不会修改输入列表。", "[1, 2, 3]", 85],
    ["列表 · 筛选", "print([n for n in range(5) if n % 2 == 0])", "用列表推导式筛选偶数", "range(5) 产生 0 到 4。", "[0, 2, 4]", 80],
    ["元组 · 创建", 'print((1, "go"))', "创建并输出元组", "元组是不可变序列。", "(1, 'go')", 75],
    ["集合 · 成员", "print(2 in {1, 2, 3})", "检查集合是否包含元素", "每关都是独立的 Python 3 示例。", "True", 80],
    ["字典 · 默认值", 'print({"web": 8080}.get("api", 0))', "查询不存在的键并返回默认值", "get 在键不存在时返回指定的默认值。", "0", 90],
    ["字典 · 更新", 'ports = {"web": 80}; ports["web"] = 8080; print(ports["web"])', "更新字典中的值", "每关都是独立的 Python 3 示例。", "8080", 85],
    ["字典 · 推导", "print({n: n * n for n in range(3)}[2])", "用字典推导式计算平方", "range(3) 产生 0、1、2。", "4", 75],
    ["字符串 · 去空格", 'print(" python ".strip())', "去掉字符串两端空格", "每关都是独立的 Python 3 示例。", "python", 85],
    ["字符串 · 分割", 'print("a,b,c".split(","))', "按分隔符拆分字符串", "每关都是独立的 Python 3 示例。", "['a', 'b', 'c']", 85],
    ["字符串 · 拼接", 'print("-".join(["a", "b"]))', "连接字符串列表", "每关都是独立的 Python 3 示例。", "a-b", 80],
    ["字符串 · 替换", 'print("go go".replace("go", "Go"))', "替换字符串中的匹配项", "每关都是独立的 Python 3 示例。", "Go Go", 80],
    ["格式 · 输出", 'name = "Ana"; print(f"hello {name}")', "使用 f-string 格式化字符串", "每关都是独立的 Python 3 示例。", "hello Ana", 90],
    ["转换 · 整数", 'print(int("42"))', "将字符串转换为整数", "转换的字符串必须是有效整数。", "42", 85],
    ["转换 · 字符串", "print(str(42) + \"!\")", "将整数转换为字符串", "每关都是独立的 Python 3 示例。", "42!", 85],
    ["聚合 · 求和", "print(sum([1, 2, 3]))", "计算列表元素之和", "每关都是独立的 Python 3 示例。", "6", 85],
    ["聚合 · 最大值", "print(max([3, 1, 2]))", "查找列表中的最大值", "每关都是独立的 Python 3 示例。", "3", 85],
    ["函数 · 定义", "def add(a, b): return a + b", "定义一个求和函数", "函数定义本身不会打印结果。", "", 90],
    ["函数 · 默认参数", "print((lambda n=2: n * 3)())", "调用带默认参数的函数", "这里使用匿名函数。", "6", 75],
    ["错误 · 捕获", 'with suppress(ValueError): print("开始"); int("bad")', "忽略指定的转换异常", "已从 contextlib 导入 suppress；转换失败后结束 with 代码块。", "开始", 65],
    ["错误 · 类型", 'print(type(ValueError("invalid")).__name__)', "查看异常的类型名称", "这里只创建异常对象，不抛出异常。", "ValueError", 65],
    ["JSON · 编码", 'print(json.dumps([1, 2]))', "将列表编码为 JSON", "示例已导入 json。", "[1, 2]", 80],
    ["JSON · 解码", 'print(json.loads("[1, 2]")[0])', "解析 JSON 数组并读取首项", "示例已导入 json。", "1", 80],
    ["数学 · 平方根", "print(math.sqrt(9))", "计算平方根", "示例已导入 math。", "3.0", 75],
    ["日期 · 解析", 'print(date.fromisoformat("2026-01-02").year)', "解析日期并读取年份", "示例已从 datetime 导入 date。", "2026", 75]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {},
    gameName: "Python", itemName: "代码", prompt: ">"
  });
})();
