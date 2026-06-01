FROM python:3.9-slim
WORKDIR /app
COPY . /app


RUN apt-get update && apt-get install -y \
    curl \
    nodejs \
    npm \
    && rm -rf /var/lib/apt/lists/*


RUN pip install --no-cache-dir flask flask-cors cryptography
RUN npm install && npm run build


EXPOSE 5000


CMD ["python3", "password_validator.py"]