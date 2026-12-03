# 1. Start from a lightweight, pinned Nginx Alpine image
FROM nginx:1.30.8-alpine

# 2. Remove the default Nginx welcome page
RUN rm -rf /usr/share/nginx/html/*

# 3. Copy our dashboard files into Nginx's public web folder
COPY app/ /usr/share/nginx/html/

# 4. Document that the container listens on HTTP port 80
EXPOSE 80