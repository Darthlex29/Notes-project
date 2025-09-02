#!/bin/bash

# Termina el script inmediatamente si un comando falla.
set -e

echo "🚀 Iniciando la aplicación Full Stack..."

# 1. Verificar que Docker esté en ejecución.
if ! docker info > /dev/null 2>&1; then
  echo "❌ Docker no está en ejecución. Por favor, inicia Docker y vuelve a intentarlo."
  exit 1
fi

# 2. Detener contenedores existentes para un inicio limpio.
echo "🛑 Deteniendo cualquier contenedor existente..."
docker-compose down

# 3. Crear el archivo .env para el backend si no existe.
echo "📄 Creando archivo .env para el backend..."
cat << 'EOF' > ./backend/.env
PORT=3000
DB_HOST=db
DB_PORT=5432
DB_NAME=notes_db
DB_USER=postgres
DB_PASSWORD=root
JWT_SECRET=jwt_hyper_ultra_secret
JWT_EXPIRATION=1d
CORS_ORIGIN=http://localhost:5173
EOF

# 4. Construir las imágenes y levantar los servicios en modo detached.
echo "🛠️  Construyendo y arrancando los contenedores..."
docker-compose up --build -d

# 5. Mostrar los logs para confirmar que todo funciona.
echo "✅ ¡Aplicación iniciada con éxito! Mostrando logs..."
echo "Presiona Ctrl+C para dejar de ver los logs."
docker-compose logs -f