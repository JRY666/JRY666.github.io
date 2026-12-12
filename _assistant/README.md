# 蔚蓝助手 · 站长通道

访客在本机使用 Qwen2.5 0.5B，无需服务端。ChatGPT 网页链接打开访问者自己的账号。仅站长可以调用本站付费 API，ChatGPT 订阅不包含 API 额度。未配置时站长登录按钮隐藏。

## 部署到 Cloudflare Workers

1. 在 OpenAI 控制台创建单独的项目和受限 API 密钥，允许 Responses API 写入。确认可用额度、模型权限和预算提醒。预算提醒不会强制停止扣费。
2. 在电脑上安装 Node.js 22 或更新版本，进入仓库的 `_assistant` 目录。运行下方命令，记下输出的 HTTPS Worker 地址。此时服务返回 503，直至密钥齐全。

   ```sh
   node test.mjs
   npx wrangler@4 login
   npx wrangler@4 deploy
   ```

3. 在 [GitHub OAuth Apps](https://github.com/settings/developers) 新建 OAuth App。主页填 `https://jry666.github.io`，回调填 Worker 地址后加 `/callback`。无需仓库权限。保存 Client ID 并生成 Client Secret。
4. 在同一目录分别运行以下命令，按提示输入 GitHub Client ID、GitHub Client Secret 和 OpenAI 项目密钥。不要把这些值写入代码、聊天或 Git 提交。

   ```sh
   npx wrangler@4 secret put GH_CLIENT
   npx wrangler@4 secret put GH_SECRET
   npx wrangler@4 secret put OPENAI_API_KEY
   ```

5. 在仓库根目录的 `assistant.js` 第一行将空字符串改为 Worker 的 HTTPS 地址，不带末尾斜杠。提交这个公开地址。等 GitHub Pages 更新后，点击「问 AI → 站长登录」并用 JRY666 授权。登录后消息才会交给 OpenAI，测试提问会产生 API 费用。

## 权限和限额

- `wrangler.toml` 固定允许的 GitHub 数字账号 ID、博客来源及模型名。修改后重新 deploy。登录使用 GitHub 的公开用户身份。浏览器只保留半小时的临时令牌，关闭对话框时清除本页的令牌。已签发令牌到期前仍有效，紧急情况下轮换 GH_SECRET。
- 每个 Cloudflare 节点每分钟限制 5 次请求，单次最多 1100 个输出 token。限流无法代替总预算控制。停用付费通道可运行 `npx wrangler@4 secret delete OPENAI_API_KEY`。
- `node test.mjs` 使用模拟服务校验权限，不请求真实模型。部署后请确认其他 GitHub 账号无法进入站长模式。
