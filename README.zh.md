# dsh-plugin-task-console

**当前任务的只读实时时间线：步骤、花费、工具结果、异常与下一步——只观察，不改变。**

14 个 DSH Agent 生命周期只读可观测插件之一（主题：**任务现场控制台**）。它只读取会话事件的元数据——从不读取提示词、工具调用内容或文件内容——且不发起任何网络请求。它**不会**暂停、注入、重试或终止任何操作：只观察，无副作用。

![/task-console 真实终端输出](https://raw.githubusercontent.com/SSHOOTING/dsh-plugin-task-console/main/docs/demo.png)

## 安装

```powershell
dsh plugin --profile web add dsh-plugin-task-console
```

需要 Node `^22.19.0 || >=24` 与 DSH `>=0.2.0-rc.2 <0.3.0`。

## 30 秒演示

1. 正常使用 DSH 几轮。
2. 在任意会话输入 `/task-console`。
3. 得到最近 12 个事件的紧凑只读时间线；用 `/task-console --json` 获取机器可读输出。

```text
[task-console] 10 step(s) · 1 error(s) · ~2440 tokens · last=request/context
  [MODEL] request/header
  [MODEL] request/context
  [TOOL] tool/start
  [TOOL] tool/end
  [TOOL] tool/call
  [TOOL] tool/result
  [ERROR] error
  [TOOL] tool/result
  [INFO] assistant/message
  [MODEL] request/context
Read-only · no side effects · /task-console --json for machine output
```

## 它读取什么

只读取会话事件元数据：事件类型、工具名、token 计数与路由名。任何疑似凭据的值在显示前都会被脱敏。不读取、存储或传输文件内容与提示词。

## 它明确不做什么

没有 pause / inject / retry / terminate 命令——那些需要宿主的变更 API 和副作用。旧文案曾宣传这些能力，v0.1.1 已删除该声明以匹配真实行为。

## 许可

MIT — SSHOOTING。
