# 安装 Node.js 指南

## 什么是 Node.js？
Node.js 是一个 JavaScript 运行环境，用于运行后端服务和前端构建工具。

## 安装步骤

### 方式一：官方安装包（推荐）

1. 访问 Node.js 官网：https://nodejs.org/
2. 下载 LTS（长期支持）版本（推荐）
   - 当前推荐版本：v20.x 或 v18.x
3. 运行安装程序
   - 勾选 "Automatically install the necessary tools"
   - 保持默认安装路径
4. 安装完成后重启命令行窗口

### 方式二：使用 Scoop（命令行安装）

如果你已经安装了 Scoop 包管理器：
```powershell
scoop install nodejs
```

### 方式三：使用 Chocolatey

如果你已经安装了 Chocolatey：
```cmd
choco install nodejs
```

## 验证安装

安装完成后，打开新的命令行窗口，运行：
```cmd
node --version
npm --version
```

如果显示版本号，说明安装成功！

## 国内用户加速（可选）

安装完成后，可以配置淘宝镜像加速：
```cmd
npm config set registry https://registry.npmmirror.com
```

## 下一步

安装完成后，双击运行：
1. `启动后端.bat`
2. `启动前端.bat`

## 常见问题

### 问题1：安装后仍然提示找不到 npm
- 重启命令行窗口
- 重启电脑
- 检查环境变量是否包含 Node.js 路径

### 问题2：安装速度慢
- 使用国内镜像（见上方"国内用户加速"）
- 或使用 VPN

### 问题3：权限问题
- 以管理员身份运行安装程序
