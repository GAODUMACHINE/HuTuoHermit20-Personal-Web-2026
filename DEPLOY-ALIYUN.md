# 阿里云上线清单

目标域名：`hutuohermit20.top`  
当前站点类型：纯静态 HTML/CSS/JS，不需要 Node.js 常驻进程，也不需要数据库。用 Nginx 直接托管即可。

## 零、当前仓库状态

远端地址：

```text
https://github.com/GAODUMACHINE/HuTuoHermit20-Personal-Web-2026
```

该地址目前对未登录请求返回 `404`，因此它大概率是私有仓库，或者尚未完整创建。当前执行环境没有 Git、GitHub CLI 或 GitHub 凭据，所以不能替你把提交推送到远端。不要在聊天中发送 Personal Access Token、SSH 私钥或服务器密码。

如果远端确实是空仓库，并准备使用本机的 Git for Windows 或 GitHub Desktop：

```powershell
cd <项目目录>
git init -b main
git add .
git commit -m "feat: initialize empty personal knowledge site"
git remote add origin https://github.com/GAODUMACHINE/HuTuoHermit20-Personal-Web-2026.git
git push -u origin main
```

如果远端已经存在 README 或其它提交，不要使用强推。先把远端克隆到另一个目录，再按需复制本项目的公开站点文件。

## 一、先在阿里云完成域名与网络

1. 在阿里云域名控制台确认域名状态正常、已完成实名认证。
2. 如果 ECS 在中国内地地域，先完成 ICP 备案。备案负责人、主体和网站信息要真实；备案通过前，域名访问内地服务器可能被拦截。
3. 在 ECS 控制台确认服务器的公网 IP。建议绑定弹性公网 IP，之后更换实例时不必重新解析。
4. 进入 ECS 安全组，入方向允许：
   - `80/TCP`，来源 `0.0.0.0/0`，用于 HTTP 和证书签发。
   - `443/TCP`，来源 `0.0.0.0/0`，用于 HTTPS。
   - `22/TCP`，来源只填你的公网 IP，不要默认开放给所有人。
5. 进入云解析 DNS，添加两条 A 记录：

   | 主机记录 | 记录类型 | 记录值 | TTL |
   | --- | --- | --- | --- |
   | `@` | `A` | ECS 公网 IP | 600 |
   | `www` | `A` | ECS 公网 IP | 600 |

6. 先确认域名当前使用哪一组权威 DNS。如果域名控制台仍显示 Cloudflare 等外部 NS，那么在阿里云云解析中添加记录不会生效；要么把 NS 改回阿里云分配的名称服务器，要么直接在当前权威 DNS 服务商处添加上面的 A 记录。
7. 删除冲突的旧 A/AAAA 记录。不要同时把 `@` 配成 A 记录和 CNAME。
8. 在本地验证：

   ```powershell
   Resolve-DnsName hutuohermit20.top
   Resolve-DnsName www.hutuohermit20.top
   ```

   两个结果都应指向 ECS 公网 IP。DNS 通常几分钟生效，最长可能需要数小时。

如果后续使用阿里云 CDN 或全站加速，则源站填 ECS 公网 IP，域名侧改为 CDN 提供的 CNAME。不要把 A 记录和 CNAME 同时放在同一主机记录上。

## 二、准备 ECS

以下示例假设 Ubuntu 24.04，登录名为 `deploy`，站点目录为 `/var/www/hutuohermit20.top`。

```bash
ssh root@服务器公网IP

apt update
apt install -y nginx git

adduser --disabled-password --gecos "" deploy
usermod -aG sudo deploy
mkdir -p /var/www/hutuohermit20.top
chown -R deploy:deploy /var/www/hutuohermit20.top
```

阿里云控制台中的 Ubuntu 镜像一般使用 `ubuntu` 用户和密钥登录。只要把下面命令中的用户名一致地换成你实际使用的用户即可。

## 三、把代码放到服务器

当前 GitHub 仓库是私有仓库，因此服务器必须先获得读取权限。推荐使用 GitHub Deploy Key，只给这一个仓库读取权限。

在服务器执行：

```bash
ssh-keygen -t ed25519 -C "hutuo-aliyun-deploy"
cat ~/.ssh/id_ed25519.pub
```

复制公钥，在 GitHub 仓库：

`Settings → Deploy keys → Add deploy key`

粘贴公钥，名称填 `hutuo-aliyun-ecs`，不要勾选写权限。然后：

```bash
cd /var/www
rmdir hutuohermit20.top
git clone git@github.com:GAODUMACHINE/HuTuoHermit20-Personal-Web-2026.git hutuohermit20.top
```

若你暂时不想在服务器配置 SSH 密钥，也可以在自己的电脑上使用 GitHub Desktop 或 Git 把仓库推上去，再用 `scp` 上传。不要通过聊天发送 GitHub PAT、SSH 私钥或服务器密码。

## 四、安装 Nginx 站点配置

把仓库中的 `deploy/nginx-hutuohermit20.top.conf` 上传到服务器：

```bash
sudo cp /var/www/hutuohermit20.top/deploy/nginx-hutuohermit20.top.conf /etc/nginx/sites-available/hutuohermit20.top
sudo ln -s /etc/nginx/sites-available/hutuohermit20.top /etc/nginx/sites-enabled/hutuohermit20.top
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl reload nginx
```

此时访问：

- `http://hutuohermit20.top`
- `http://www.hutuohermit20.top`

应当直接看到首版站点。若看不到，按顺序检查：

1. `nginx -t` 是否通过。
2. 安全组 80 端口是否开放。
3. DNS 是否指向正确公网 IP。
4. `/var/www/hutuohermit20.top/index.html` 是否存在。
5. ECS 防火墙是否额外拦截。

## 五、启用 HTTPS

首选 Let's Encrypt，免费且可自动续期：

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d hutuohermit20.top -d www.hutuohermit20.top
```

选择自动跳转 HTTPS。检查续期：

```bash
sudo certbot renew --dry-run
sudo systemctl list-timers | grep certbot
```

如果 Let's Encrypt 在中国内地网络环境下无法签发，可在阿里云数字证书管理服务申请免费证书，然后把证书文件上传到：

```text
/etc/nginx/ssl/hutuohermit20.top.pem
/etc/nginx/ssl/hutuohermit20.top.key
```

并在 Nginx 配置中取消 `listen 443 ssl` 与证书配置的注释。私钥不要提交到 GitHub。

## 六、上线后的检查

```powershell
Resolve-DnsName hutuohermit20.top
Invoke-WebRequest http://hutuohermit20.top
Invoke-WebRequest https://hutuohermit20.top
Invoke-WebRequest https://www.hutuohermit20.top
```

浏览器里检查：

1. 首页、五个栏目、文章空态和隐私页都能打开。
2. 手机宽度无横向滚动。
3. 亮暗主题切换正常。
4. 地址栏没有证书警告。
5. `http://` 会自动跳转到 `https://`。

## 七、以后更新

服务器首次拉取使用 SSH Deploy Key。之后在服务器执行：

```bash
cd /var/www/hutuohermit20.top
git pull --ff-only
```

建议再配置 GitHub Actions 自动部署。仓库已提供 `.github/workflows/deploy.yml`，需要添加以下 Actions Secrets：

- `ALIYUN_HOST`：ECS 公网 IP。
- `ALIYUN_USER`：部署用户，例如 `deploy`。
- `ALIYUN_SSH_KEY`：专用私钥的完整文本。
- `ALIYUN_PORT`：可选，默认 `22`。

只把部署公钥加入服务器 `authorized_keys`，私钥只放在 GitHub Actions Secrets 中。不要复用个人日常 SSH 密钥。

## 八、学术前沿每日更新

仓库中的 `.github/workflows/arxiv-monitor.yml` 每天北京时间约 09:17 运行：

1. 请求 arXiv API 的 `cs.AI` 与 `cs.RO` 最新论文。
2. 写入 `assets/data/arxiv.json`，并与上一份快照按 arXiv ID 去重。
3. 数据有变化时自动提交，并由部署工作流发布。

也可以进入 GitHub 仓库的 `Actions → Update arXiv cs.AI and cs.RO → Run workflow` 手动执行。第一次执行时，在仓库 `Settings → Actions → General → Workflow permissions` 中允许 `Read and write permissions`。

当前自动化只保留 arXiv 原始元数据，不做研究相关性筛选，也不写入 Zotero。若后续需要按个人研究方向筛选并归档到 Zotero，再补充研究关键词和 Zotero API 配置。

## 九、当前阶段不要做的事

- 不要把 GitHub PAT、SSH 私钥、数据库密码写进 HTML、JS、README 或 Actions YAML。
- 不要把管理后台直接暴露在静态站点目录。
- 不要在数据库和登录功能完成前宣称评论、访问统计或 B 站抓取已经可用。
- 内地 ECS 在没有备案完成时，不要反复切换解析制造无效排障。
