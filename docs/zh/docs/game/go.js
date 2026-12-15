(() => {
  if (!document.getElementById("kubectl-game")) return;

  const exercises = [
    ["入门 · 输出", 'fmt.Println("Hello, Go!")', "输出一条问候", "代码位于 main 函数内，已导入 fmt。", "Hello, Go!", 95],
    ["变量 · 声明", 'name := "Go"; fmt.Println(name)', "声明并输出变量", "代码位于 main 函数内，已导入 fmt。", "Go", 95],
    ["常量 · 声明", 'const port = 8080; fmt.Println(port)', "声明并输出常量", "代码位于 main 函数内，已导入 fmt。", "8080", 85],
    ["运算 · 算术", "fmt.Println(7 / 2)", "计算整数除法", "代码位于 main 函数内，已导入 fmt。", "3", 80],
    ["运算 · 取余", "fmt.Println(7 % 2)", "计算整数的余数", "代码位于 main 函数内，已导入 fmt。", "1", 75],
    ["条件 · 比较", "fmt.Println(3 > 2)", "比较两个整数", "代码位于 main 函数内，已导入 fmt。", "true", 85],
    ["条件 · 分支", 'if 3 > 2 { fmt.Println("yes") }', "满足条件时输出结果", "代码位于 main 函数内，已导入 fmt。", "yes", 90],
    ["循环 · 遍历", "for i := 1; i <= 3; i++ { fmt.Println(i) }", "循环输出 1 到 3", "代码位于 main 函数内，已导入 fmt。", "1\n2\n3", 85],
    ["切片 · 创建", "fmt.Println([]int{1, 2, 3})", "创建并输出整数切片", "代码位于 main 函数内，已导入 fmt。", "[1 2 3]", 90],
    ["切片 · 长度", "fmt.Println(len([]int{1, 2, 3}))", "计算切片长度", "代码位于 main 函数内，已导入 fmt。", "3", 90],
    ["切片 · 追加", "fmt.Println(append([]int{1, 2}, 3))", "向切片追加元素", "代码位于 main 函数内，已导入 fmt。", "[1 2 3]", 85],
    ["映射 · 查询", 'fmt.Println(map[string]int{"web": 8080}["web"])', "通过键查询映射中的值", "代码位于 main 函数内，已导入 fmt。", "8080", 80],
    ["字符串 · 大写", 'fmt.Println(strings.ToUpper("go"))', "将字符串转换为大写", "代码位于 main 函数内，已导入 fmt 和 strings。", "GO", 75],
    ["字符串 · 包含", 'fmt.Println(strings.Contains("hello", "ell"))', "检查字符串是否包含指定内容", "代码位于 main 函数内，已导入 fmt 和 strings。", "true", 80],
    ["函数 · 调用", "fmt.Println(func(a, b int) int { return a + b }(2, 3))", "调用函数计算两个数之和", "代码位于 main 函数内，已导入 fmt。", "5", 70],
    ["变量 · 类型", "var count int = 3; fmt.Println(count)", "声明指定类型的变量", "代码位于 main 函数内，已导入 fmt。", "3", 90],
    ["变量 · 零值", "var ready bool; fmt.Println(ready)", "查看布尔类型的零值", "代码位于 main 函数内，已导入 fmt。", "false", 80],
    ["变量 · 交换", "a, b := 1, 2; a, b = b, a; fmt.Println(a, b)", "交换两个变量的值", "代码位于 main 函数内，已导入 fmt。", "2 1", 75],
    ["运算 · 浮点", "fmt.Println(7.0 / 2)", "计算浮点数除法", "代码位于 main 函数内，已导入 fmt。", "3.5", 80],
    ["运算 · 逻辑", "fmt.Println(true && false)", "计算逻辑与", "代码位于 main 函数内，已导入 fmt。", "false", 80],
    ["条件 · 分支", 'if n := 2; n > 3 { fmt.Println("large") } else { fmt.Println("small") }', "使用条件分支选择结果", "代码位于 main 函数内，已导入 fmt。", "small", 85],
    ["条件 · 多分支", 'switch n := 2; n { case 1: fmt.Println("one"); case 2: fmt.Println("two") }', "使用 switch 匹配分支", "代码位于 main 函数内，已导入 fmt。", "two", 80],
    ["循环 · 跳过", "for i := 1; i <= 3; i++ { if i == 2 { continue }; fmt.Println(i) }", "循环中跳过指定值", "代码位于 main 函数内，已导入 fmt。", "1\n3", 75],
    ["循环 · 中断", "for i := 1; i <= 3; i++ { if i == 3 { break }; fmt.Println(i) }", "提前结束循环", "代码位于 main 函数内，已导入 fmt。", "1\n2", 75],
    ["切片 · 下标", "fmt.Println([]int{10, 20, 30}[1])", "按下标读取切片元素", "Go 的下标从 0 开始；已导入 fmt。", "20", 90],
    ["切片 · 截取", "fmt.Println([]int{1, 2, 3, 4}[1:3])", "截取切片的一部分", "结束下标不包含在结果中；已导入 fmt。", "[2 3]", 85],
    ["切片 · 遍历", "for i, v := range []int{10, 20} { fmt.Println(i, v) }", "遍历切片的下标和值", "代码位于 main 函数内，已导入 fmt。", "0 10\n1 20", 90],
    ["切片 · 创建", "s := make([]int, 2); fmt.Println(s)", "创建包含两个零值的切片", "代码位于 main 函数内，已导入 fmt。", "[0 0]", 80],
    ["映射 · 存在", '_, ok := map[string]int{"web": 8080}["api"]; fmt.Println(ok)', "检查映射中是否存在某个键", "代码位于 main 函数内，已导入 fmt。", "false", 80],
    ["映射 · 删除", 'm := map[string]int{"web": 8080}; delete(m, "web"); fmt.Println(len(m))', "删除映射中的键", "代码位于 main 函数内，已导入 fmt。", "0", 75],
    ["函数 · 多返回值", "sum, diff := func(a, b int) (int, int) { return a + b, a - b }(5, 2); fmt.Println(sum, diff)", "接收函数的多个返回值", "代码位于 main 函数内，已导入 fmt。", "7 3", 80],
    ["结构体 · 创建", 'type User struct { Name string; Age int }; u := User{Name: "Ana", Age: 28}; fmt.Println(u.Name, u.Age)', "创建结构体并读取字段", "类型声明位于 main 函数内，已导入 fmt。", "Ana 28", 85],
    ["指针 · 取值", "n := 3; p := &n; fmt.Println(*p)", "通过指针读取变量的值", "代码位于 main 函数内，已导入 fmt。", "3", 75],
    ["错误 · 成功", 'n, err := strconv.Atoi("42"); if err == nil { fmt.Println(n) }', "检查整数转换是否成功", "代码位于 main 函数内，已导入 fmt 和 strconv。", "42", 85],
    ["错误 · 失败", '_, err := strconv.Atoi("bad"); if err != nil { fmt.Println("转换失败") }', "处理整数转换错误", "代码位于 main 函数内，已导入 fmt 和 strconv。", "转换失败", 85],
    ["字符串 · 去空格", 'fmt.Println(strings.TrimSpace(" go "))', "去掉字符串两端空格", "代码位于 main 函数内，已导入 fmt 和 strings。", "go", 80],
    ["字符串 · 分割", 'fmt.Println(strings.Split("a,b,c", ","))', "按分隔符拆分字符串", "代码位于 main 函数内，已导入 fmt 和 strings。", "[a b c]", 80],
    ["字符串 · 拼接", 'fmt.Println(strings.Join([]string{"a", "b"}, "-"))', "连接字符串切片", "代码位于 main 函数内，已导入 fmt 和 strings。", "a-b", 80],
    ["字符串 · 替换", 'fmt.Println(strings.ReplaceAll("go go", "go", "Go"))', "替换字符串中的所有匹配项", "代码位于 main 函数内，已导入 fmt 和 strings。", "Go Go", 75],
    ["格式 · 输出", 'fmt.Printf("name=%s age=%d\\n", "Ana", 28)', "使用格式化输出", "代码位于 main 函数内，已导入 fmt。", "name=Ana age=28", 85],
    ["转换 · 整数", "fmt.Println(strconv.Itoa(42))", "将整数转换为字符串", "代码位于 main 函数内，已导入 fmt 和 strconv。", "42", 75],
    ["排序 · 整数", "nums := []int{3, 1, 2}; sort.Ints(nums); fmt.Println(nums)", "对整数切片排序", "代码位于 main 函数内，已导入 fmt 和 sort。", "[1 2 3]", 80],
    ["JSON · 编码", 'data, _ := json.Marshal([]int{1, 2}); fmt.Println(string(data))', "将切片编码为 JSON", "编码此整数切片不会失败；已导入 fmt 和 encoding/json。", "[1,2]", 80],
    ["JSON · 解码", 'var nums []int; err := json.Unmarshal([]byte("[1,2]"), &nums); if err == nil { fmt.Println(nums) }', "解析 JSON 数组", "代码位于 main 函数内，已导入 fmt 和 encoding/json。", "[1 2]", 80],
    ["时间 · 间隔", "fmt.Println(2 * time.Second)", "表示两秒的时间间隔", "代码位于 main 函数内，已导入 fmt 和 time。", "2s", 75],
    ["延迟 · 执行", 'defer fmt.Println("end"); fmt.Println("start")', "在函数返回前执行延迟调用", "以下单行独立位于 main 函数内，已导入 fmt。", "start\nend", 75],
    ["通道 · 收发", 'ch := make(chan string, 1); ch <- "hello"; fmt.Println(<-ch)', "向带缓冲通道发送并接收数据", "代码位于 main 函数内，已导入 fmt。", "hello", 70],
    ["类型 · 接口", 'var v any = "go"; s, ok := v.(string); fmt.Println(s, ok)', "使用类型断言读取接口值", "示例使用 Go 1.18 或更新版本，已导入 fmt。", "go true", 70],
    ["错误 · 创建", 'err := errors.New("invalid input"); fmt.Println(err)', "创建并输出错误", "代码位于 main 函数内，已导入 fmt 和 errors。", "invalid input", 75],
    ["字符串 · 前缀", 'fmt.Println(strings.HasPrefix("gopher", "go"))', "检查字符串是否以指定前缀开头", "代码位于 main 函数内，已导入 fmt 和 strings。", "true", 75]
  ];

  const levels = exercises.map(([tag, command, title, context, output, frequencyScore]) => ({
    tag, title, context, answers: [command], output, frequencyScore, explanation: `${title}。`
  }));
  window.startCommandGame({
    levels, outputFor: index => levels[index].output, resetEnvironment: () => {},
    gameName: "Go", itemName: "代码", prompt: ">"
  });
})();
