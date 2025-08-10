# Use Nginx as a lightweight static server
FROM nginx:alpine

# Copy custom static site files to Nginx's default directory
COPY . /usr/share/nginx/html

# Expose port 80
EXPOSE 80
