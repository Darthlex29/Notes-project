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

# Exponemos el puerto (el que usas en .env)
EXPOSE 3000

# Comando para iniciar la app
CMD ["npm", "run", "dev", "--", "--host"]
