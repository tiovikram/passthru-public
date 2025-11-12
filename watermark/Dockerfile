# Use the official Alpine Linux image as the base image
FROM alpine:latest

# Install dependencies
RUN apk update && apk add --no-cache \
    python3 \
    py3-pip \
    python3-dev \
    build-base \
    imagemagick

# Upgrade pip installation
RUN pip install --upgrade pip --break-system-packages

# Verify Python, pip, and ImageMagick installation
RUN python --version
RUN pip --version
RUN convert --version

# Create required directories
RUN mkdir /tmp/fonts
RUN mkdir /tmp/images

# Add static font files
ADD static/comfortaa.bold.ttf /tmp/fonts/

# Set the working directory
WORKDIR /app

# Create a virutal environment
RUN python3 -m venv venv

# Copy the requirements file and install Python dependencies
COPY requirements.txt .
RUN pip install -r requirements.txt --break-system-packages

# Copy the rest of the application code
COPY src/ .

# Copy the desired environment
COPY .env.prod .env

# Specify the command to run the application
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8080"]

# Expose the port the application runs on
EXPOSE 8080