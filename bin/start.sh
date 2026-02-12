#! /bin/bash
ln -sf /export/App/nginx/nginx.conf /export/servers/nginx/conf/
mkdir -p /dev/shm/nginx_temp/client_body
sudo /export/servers/nginx/sbin/nginx -c /export/servers/nginx/conf/nginx.conf

echo start success
echo git