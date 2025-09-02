# frontend/Dockerfile.dev

# Usamos una imagen oficial de Node.js
FROM node:20

# Creamos un directorio de trabajo en el contenedor
WORKDIR /app

# Copiamos los archivos necesarios para instalar dependencias
COPY package*.json ./

# Instalamos dependencias
RUN npm install

# Copiamos el resto del código
COPY . .

# Exponemos el puerto del servidor de desarrollo de Vite/React
EXPOSE 5173

# Comando para iniciar el servidor de desarrollo
CMD ["npm", "run", "dev", "--", "--host"]