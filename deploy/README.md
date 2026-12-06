# 独立 Nginx 部署

本目录不会修改或删除现有的 LightCloudMaster 站点。所有路径都使用 `hutuohermit20.top` 专属名称。

- 首次签发证书前使用 `nginx-hutuohermit20.top.bootstrap.conf`。
- 证书签发完成后使用 `nginx-hutuohermit20.top.conf`，其中已包含 HTTPS 与安全响应头。

## 上传文件

在项目根目录执行：

```powershell
scp .\release\hutuohermit20-static.zip .\deploy\nginx-hutuohermit20.top.conf .\deploy\install-hutuohermit20.sh deploy@47.84.79.253:/tmp/
```

用户名必须替换为服务器上具备 sudo 权限的账号。

## 安装

```bash
sudo bash /tmp/install-hutuohermit20.sh \
  /tmp/hutuohermit20-static.zip \
  /tmp/nginx-hutuohermit20.top.conf
```

脚本会：

1. 把站点解压到 `/var/www/hutuohermit20.top`。
2. 安装独立的 `/etc/nginx/sites-available/hutuohermit20.top`。
3. 只启用这个 vhost，不删除默认站点或 LightCloudMaster。
4. 执行 `nginx -t`，通过后才重载 Nginx。
5. 如果已有同名 vhost，先在同目录创建带时间戳的备份。

## 启用 HTTPS

先确认以下命令能返回服务器 IP：

```bash
getent ahostsv4 hutuohermit20.top
getent ahostsv4 www.hutuohermit20.top
```

然后：

```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d hutuohermit20.top -d www.hutuohermit20.top
```

只有 `hutuohermit20.top` 的 HTTPS 正常后，才建议强制全站 HTTPS。

## 每日同步 arXiv 数据

GitHub Actions 每天约 09:17 更新仓库中的 `assets/data/arxiv.json`。服务器上的 systemd timer 每天约 09:45 拉取该公开 JSON，校验后原子替换线上文件：

```bash
sudo install -m 0755 /tmp/refresh-arxiv.sh /usr/local/sbin/hutuo-refresh-arxiv
sudo install -m 0644 /tmp/hutuo-arxiv-refresh.service /etc/systemd/system/
sudo install -m 0644 /tmp/hutuo-arxiv-refresh.timer /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now hutuo-arxiv-refresh.timer
systemctl list-timers hutuo-arxiv-refresh.timer
```

## 版主管理服务

管理端由 `hutuo-admin.service` 提供，仅监听 `127.0.0.1:3020`，Nginx 代理：

- `https://hutuohermit20.top/yahan6504/`
- `https://hutuohermit20.top/api/public/content`

安装包和凭据哈希文件分别上传到 `/tmp` 后执行：

```bash
sudo bash /tmp/install-hutuo-admin.sh \
  /tmp/hutuo-admin.zip \
  /tmp/hutuo-admin-credentials.json \
  /tmp/hutuo-admin.service \
  /tmp/nginx-hutuohermit20.top.conf
```

凭据文件只包含账号与 scrypt 哈希，不会提交到 Git。管理数据保存在 `/var/lib/hutuo-admin`，内容快照保存在 `/var/backups/hutuo-admin`。
