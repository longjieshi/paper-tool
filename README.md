# AI科研工具箱动态网站

这是一个面向科研知识分享、AI 工具导航、职称文章需求登记和本科毕设任务拆解的网站。项目包含前台网站、后台管理系统和 MySQL 数据库表结构。

## 功能

- 前台工具导航：工具条目来自数据库，可在后台新增和删除。
- 知识库：文章条目来自数据库，可持续更新。
- 微信入口：后台可修改微信号和说明文案。
- 需求登记：用户提交姓名、微信、电话、身份、需求场景和留言后保存到数据库。
- 后台管理：登录后查看用户信息、管理工具、管理知识文章和站点设置。

## 腾讯云 CVM 部署方式

推荐使用一台腾讯云轻量应用服务器或 CVM，数据库直接放在同一台服务器上。最简单的部署方式是 Docker Compose：一个容器运行网站，一个容器运行 MySQL，数据保存在服务器磁盘卷中。

### 1. 准备服务器

先登录服务器，然后运行初始化脚本：

```bash
sudo bash deploy/tencent-cvm-setup.sh
```

脚本会安装：

- Docker
- Docker Compose
- Nginx

服务器安全组建议开放：

- `80`：HTTP
- `443`：HTTPS
- `22`：SSH

`3000` 端口可以只在服务器本机使用，通过 Nginx 反向代理访问。

如果你还没有域名，可以先用服务器公网 IP 访问 `http://服务器IP:3000` 测试。

### 2. 配置环境变量

复制示例配置：

```bash
cp .env.example .env
```

编辑 `.env`，至少修改这些值：

```bash
DB_USER=paper_user
DB_PASSWORD=换成强密码
DB_NAME=paper_business
MYSQL_ROOT_PASSWORD=换成更强的root密码
SESSION_COOKIE=paper_session
SESSION_DAYS=7
```

### 3. 启动网站和数据库

```bash
docker compose up -d --build
```

第一次启动时，MySQL 会自动执行 `db/schema.sql`，创建后台、用户信息、工具、文章和设置表。

### 4. 创建后台管理员

```bash
docker compose exec web npm run admin:create
```

按提示输入用户名和密码。密码至少 8 位。

### 5. 访问后台

- 前台：`http://服务器IP:3000`
- 后台：`http://服务器IP:3000/admin`

正式上线建议配置域名和 HTTPS，再用 Nginx 转发到本机 `3000` 端口。

### 6. Nginx 反向代理示例

配置模板在 `deploy/nginx-paper-business.conf`。把 `your-domain.com` 换成你的域名，然后复制到服务器：

```bash
sudo cp deploy/nginx-paper-business.conf /etc/nginx/conf.d/paper-business.conf
sudo nginx -t
sudo systemctl reload nginx
```

## 本地开发

本地需要先准备 MySQL，并创建 `.env`。然后运行：

```bash
npm install
npm run db:init
npm run admin:create
npm run dev
```

打开：

- `http://localhost:3000`
- `http://localhost:3000/admin`

## 重要提醒

- 如果服务器在中国大陆，并绑定域名对外访问，通常需要完成ICP备案。
- 网站收集用户联系方式，建议上线前增加隐私政策页面和明确的用户同意说明。
- 后台密码请使用强密码，不要把 `.env` 上传到公开仓库。
