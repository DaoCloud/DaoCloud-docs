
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
管理员可以提高目标一级入口的排序优先级，让用户登录后优先进入某个模块。
调整后，左侧导航也会按新的顺序展示。

1. 查看可用的 Kubernetes 上下文。

    ```shell
    kubectl config get-contexts
    ```

2. 查询目标一级入口的资源名和所属分类。
   将 `[你的集群]` 替换为目标集群 `NAME` 列的值。

    ```shell
    kubectl --context "[你的集群]" get gproductnavigators.ghippo.io -o "custom-columns=RESOURCE:.metadata.name,DISPLAY_ZH:.spec.localizedName.zh-CN,CATEGORY:.spec.category,ORDER:.spec.order,URL:.spec.url"
    ```

    在 `DISPLAY_ZH` 列找到目标栏，例如「容器管理」。
    记下同一行的 `RESOURCE` 和 `CATEGORY`，分别对应入口资源名和所属分类。
    `ORDER` 是入口在分类内的排序值，`URL` 是入口地址。

3. 查看导航分类的排序。

    ```shell
    kubectl --context "[你的集群]" get navigatorcategories.ghippo.io -o "custom-columns=RESOURCE:.metadata.name,CATEGORY:.spec.name,ORDER:.spec.order"
    ```

    一级入口的 `spec.category` 与导航分类的 `spec.name` 对应。
    将第 2 步记下的 `CATEGORY` 与 `CATEGORY` 列匹配，找到对应的分类资源，
    记下同一行的 `RESOURCE` 和原有的 `ORDER`。
    分类之间和同一分类内的一级入口都按 `order` 从大到小排列。

4. 将目标分类移到导航最上方。

    将 `[分类资源名]` 替换为上一步查到的分类资源名。
    将 `110` 替换为大于所有现有分类排序值的整数。

    ```shell
    kubectl --context "[你的集群]" patch navigatorcategories.ghippo.io "[分类资源名]" --type=merge --patch "spec: {order: 110}"
    ```

    如果目标入口已排在该分类首位，可以跳过下面的命令。
    否则，先记录目标入口原有的 `ORDER`，再将 `[一级入口资源名]`
    替换为第 2 步查到的资源名，并将 `110` 改为大于该分类其他入口的值。

    ```shell
    kubectl --context "[你的集群]" patch gproductnavigators.ghippo.io "[一级入口资源名]" --type=merge --patch "spec: {order: 110}"
    ```

5. 在未登录的浏览器窗口中打开 d.run 或 DCE 平台首页并登录。

    确认目标栏排在左侧导航最上方，并检查实际打开的页面。
    以「容器管理」为例，可检查是否进入集群列表（`/kpanda/clusters`）。
    最终打开的子页面由容器管理模块的路由决定，登录账号需有访问权限。

如需恢复原排序，再次执行相同的 `kubectl patch` 命令，
将修改过的 `order` 分别改回记录的原值。
