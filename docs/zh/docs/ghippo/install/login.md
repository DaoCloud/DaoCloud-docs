
# 登录

用户在使用一个新系统前，在这个系统中是没有任何数据的，系统也无法识别这个新用户。为了标识用户身份、绑定用户数据，用户需要一个能唯一标识用户身份的帐号。

在 __用户与访问控制__ 中通过管理员创建新用户的方式为用户分配一个附有一定权限的账号。该用户产生的所有行为都将关联到自己的帐号。

用户通过账号/密码进行登录，系统验证身份是否合法，如果验证合法，则用户成功登录。

!!! note

    如果用户登录后 24 小时内无任何操作，将自动退出登录状态。如果登录的用户始终活跃，将持续处于登录状态。

用户登录的简单流程如下图。

```mermaid
graph TB

user[输入用户名] --> pass[输入密码] --> judge([点击登录并校验用户名和密码])
judge -.正确.->success[登录成功]
judge -.错误.->fail[提示错误]
```

用户登录界面如下图。具体登录画面，请与实际产品为准。

![登录界面](https://docs.daocloud.io/daocloud-docs-images/docs/ghippo/images/login02.png)

## 通过调整导航顺序设置登录后的默认入口

用户登录 d.run 或 DCE 后，系统会按导航顺序选择默认入口。
本节以 **容器管理** -> **集群列表** 为例，介绍如何通过自定义资源调整导航顺序。
自定义资源独立于 Helm 管理的内置资源，左侧导航会按新的顺序展示。

1. 查看 Kubernetes 上下文，将下文的 `[你的集群]` 替换为目标集群对应的 `NAME`。

    ```shell
    kubectl config get-contexts
    ```

2. 查询 **容器管理** 的一级入口和所属分类。

    ```shell
    kubectl --context "[你的集群]" get gproductnavigators.ghippo.io -o "custom-columns=RESOURCE:.metadata.name,DISPLAY_ZH:.spec.localizedName.zh-CN,CATEGORY:.spec.category,ORDER:.spec.order,URL:.spec.url"
    kubectl --context "[你的集群]" get navigatorcategories.ghippo.io -o "custom-columns=RESOURCE:.metadata.name,ORDER:.spec.order"
    ```

    在第一条命令的 `DISPLAY_ZH` 列找到 **容器管理**，记下其 `RESOURCE` 和 `CATEGORY`。
    再根据 `CATEGORY` 在第二条命令的输出中找到对应的分类资源名和排序值。
    按 `order` 从大到小排列分类及同级菜单。

3. 将 **容器管理** 所在的分类移到最上方。

    1. **确定分类资源名和新排序值。** 将 `[分类资源名]` 替换为第 2 步查到的分类资源名。
       将 `110` 替换为大于所有现有分类排序值的整数。
    2. **创建自定义分类。** 下方命令复制原分类的 `spec`，
       并创建名为 `[分类资源名]-custom` 的资源。
       命令需要 Python 3。如果终端使用 `python3`，将 `python` 替换为 `python3`。
       如果同名自定义资源已存在，跳到下一小步。

        ```shell
        kubectl --context "[你的集群]" get navigatorcategories.ghippo.io "[分类资源名]" -o json |
        python3 -c "
        import json, sys
        r = json.load(sys.stdin)
        r['spec'].update(isCustom=True, order=int(sys.argv[1]))
        r['metadata'] = {'name': r['metadata']['name'] + '-custom'}
        r.pop('status', None)
        print(json.dumps(r))
        " 110 |
        kubectl --context "[你的集群]" create -f -
        ```

    3. **更新已有的自定义分类。** 如果第 2 小步已成功创建资源，跳过此操作。
       如果同名自定义分类原本就存在，先记录它的原排序值，再更新其 `order`。

        ```shell
        kubectl --context "[你的集群]" patch navigatorcategories.ghippo.io "[分类资源名]-custom" --type=merge -p "spec: {order: 110}"
        ```

4. 按需将 **容器管理** 移到所属分类的首位。

    如果 **容器管理** 已排在所属分类的首位，可以跳过本步。
    将 `[一级入口资源名]` 替换为第 2 步中 **容器管理** 所在行的 `RESOURCE`，
    将 `110` 替换为大于同分类下其他一级入口排序值的整数。

    ```shell
    kubectl --context "[你的集群]" \
      get gproductnavigators.ghippo.io "[一级入口资源名]" -o json |
    python3 -c "
    from textwrap import dedent
    exec(dedent('''
        import json, sys
        resource = json.load(sys.stdin)
        resource['spec'].update(isCustom=True, order=int(sys.argv[1]))
        name = resource['metadata']['name']
        resource['metadata'] = {'name': name + '-custom'}
        resource.pop('status', None)
        print(json.dumps(resource))
    '''))
    " 110 |
    kubectl --context "[你的集群]" create -f -
    ```

    如果已有覆盖同一入口的自定义资源，请先记录其原排序值，
    再将 `[自定义入口资源名]` 替换为该资源的实际名称并更新排序。

    ```shell
    kubectl --context "[你的集群]" \
      patch gproductnavigators.ghippo.io "[自定义入口资源名]" \
      --type=merge -p "spec: {order: 110}"
    ```

5. 从平台首页重新登录并验证。

    确认登录后进入 **容器管理**。如果该模块的默认路由指向 **集群列表**，
    登录后会打开 **集群列表**（`/kpanda/clusters`）。

    如需恢复排序，删除本次新建的自定义资源。
    如果更新了已有的自定义资源，请将其排序值恢复为原值。
