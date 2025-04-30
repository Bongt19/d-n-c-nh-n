# Sử dụng Node.js LTS version
FROM node:18-alpine

# Tạo thư mục làm việc
WORKDIR /app

# Cài đặt các dependencies cần thiết
RUN apk add --no-cache python3 make g++

# Copy package.json và package-lock.json
COPY package*.json ./

# Cài đặt dependencies với các flags để tăng độ ổn định
RUN npm install --legacy-peer-deps --verbose

# Copy toàn bộ source code
COPY . .

# Build ứng dụng
RUN npm run build

# Expose port 3000
EXPOSE 3000

# Khởi chạy ứng dụng
CMD ["npm", "start"] 