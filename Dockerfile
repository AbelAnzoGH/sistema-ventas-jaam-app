# Construir el proyeecti de angualar
FROM node:22 as build 

#crear directorio de trabajo
WORKDIR /app

#para que mi apliacion se contruya copiamos el archivo package.json de dependencias
COPY package*.json ./   

#instalar las dependencias
RUN npm install

#cuando termine copiar todo el codigo que genero
COPY . .

#ejecutar el comando de construccion
RUN npm run build --configuration=production

#-------------------- generar el contenedor con el compilado nginx --------------------
FROM nginx:alpine

#copiar el build generado desde node (build) hacia el contenedor de nginx

COPY --from=build /app/dist/sistema-ventas-jaam-app/browser /usr/share/nginx/html

#configurar nginx para rutas SPA
COPY ./nginx.conf /etc/nginx/conf.d/default.conf

#exponer el puerto 80
EXPOSE 80   

#comando para ejecutar nginx
CMD ["nginx", "-g", "daemon off;"]