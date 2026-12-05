# 独立 Nginx 部署

本目录不会修改或删除现有的 LightCloudMaster 站点。所有路径都使用 `hutuohermit20.top` 专属名称。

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
