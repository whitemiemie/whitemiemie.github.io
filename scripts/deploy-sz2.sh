#!/usr/bin/env bash
# 把当前代码构建后同步到 sz2，通过 nginx 容器对外提供访问。
#   用法：./scripts/deploy-sz2.sh          构建 + 同步 + 确保容器在跑
#         ./scripts/deploy-sz2.sh --no-build   跳过构建，只同步现有 dist/
set -euo pipefail

HOST=sz2
REMOTE_DIR=/root/sites/whitemiemie
CONTAINER=komiu-site
IMAGE=newsradar-frontend:sz2   # 复用机器上已有的 nginx 镜像，免去 docker pull
PORT=8900

cd "$(dirname "$0")/.."

if [[ "${1:-}" != "--no-build" ]]; then
  echo "==> 构建 (npm run build)"
  npm run build
fi

[[ -f dist/index.html ]] || { echo "dist/index.html 不存在，先跑 npm run build"; exit 1; }

echo "==> 同步 nginx 配置"
ssh "$HOST" "mkdir -p $REMOTE_DIR/html"
scp -q scripts/sz2-nginx.conf "$HOST:$REMOTE_DIR/nginx.conf"

echo "==> 同步静态文件到 $HOST:$REMOTE_DIR/html"
rsync -az --delete --checksum dist/ "$HOST:$REMOTE_DIR/html/"

echo "==> 确保容器 $CONTAINER 运行中"
ssh "$HOST" bash -s <<EOF
set -e
if [ -z "\$(docker ps -q -f name=^${CONTAINER}\$)" ]; then
  docker rm -f ${CONTAINER} 2>/dev/null || true
  docker run -d --name ${CONTAINER} --restart unless-stopped \
    -p ${PORT}:80 \
    -v ${REMOTE_DIR}/html:/usr/share/nginx/html:ro \
    -v ${REMOTE_DIR}/nginx.conf:/etc/nginx/conf.d/default.conf:ro \
    ${IMAGE}
else
  docker exec ${CONTAINER} nginx -s reload
fi
EOF

echo "==> 完成：http://120.77.220.54:${PORT}"
