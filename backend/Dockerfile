FROM python:3.11-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 DATABASE_URL="file:/app/data/dev.db"
RUN apt-get update && apt-get install -y --no-install-recommends \
    openssl \
    libssl3 \
    libatomic1 \
    && rm -rf /var/lib/apt/lists/*
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
RUN mkdir -p /app/data && prisma generate
EXPOSE 5000
CMD ["sh", "-c", "prisma db push && python app.py"]
