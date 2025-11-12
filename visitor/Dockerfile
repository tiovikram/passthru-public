# Use the official Python image from the Docker Hub
FROM python:3.11

# Set the working directory in the container
WORKDIR /app

# Install necessary dependencies
RUN apt-get update && apt-get install -y \
    libnss3 \
    libatk-bridge2.0-0 \
    libgtk-3-0 \
    libxshmfence1 \
    libgbm-dev \
    libasound2

# Install Playwright and FastAPI
RUN pip install --upgrade pip
RUN pip install fastapi uvicorn playwright

# Install Playwright dependencies and browsers
RUN playwright install --with-deps

# Copy the current directory contents into the container at /app
COPY src/ /app

# Make port 8000 available to the world outside this container
EXPOSE 8000

# Run the application
CMD ["uvicorn", "app:app", "--host", "0.0.0.0", "--port", "8000"]