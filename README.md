# Prueba Técnica Backend Node.js

Aplicación web de backend de un project manager el **cual usa un crud para productos y categorías, autenticación y autorización para los usuarios**, ademas de contar con tecnologías como:

- **JSON Web Token**
- **Express**
- **Bcrypt**
- **TypeScript**
- **Docker Compose**
- **MySQL**
- **Prisma**

Para ejecutar la aplicación sigue los siguientes pasos:

1. Ejecuta el comando `npm i` para reconstruir los `node_modules`
2. Configura las variables de entorno que vienen en el archivo `.env.example` y copialo o renombralo a `.env`
3. Genera la base de datos con el comando `docker compose up -d`, se creará el folder `mysql-db` en la raíz del proyecto
4. Crea la estructura de la base de datos con el comando `npx prisma migrate dev --name init`, se creará el folder `migrations` en la carpeta `prisma`
5. Se recomienda usar el comando `npx prisma generate` para actualizar el prisma client, se creará el folder `generated` en la carpeta `src`
6. Inicia la aplicación con el comando `npm run dev`

**Las principales rutas del proyecto son:**
- /api/users
- /api/categories
- /api/products

## Notas
- Se debe tener instalado **Node.js** para ejecutar los comandos `npm`
- Si se va a usar una base de datos ya instalada se puede omitir el **paso 3**
- El usuario de la BD debe tener permisos de **superusuario** para el **paso 4**
- El *PORT* en el paso 5 es el puerto configurado en el archivo `.env`
- Se puede omitir el comando `npx prisma generate` ya que se ejecuta automaticamente en el **paso 4**
- Puede configurar otra base de datos que [soporta prisma](https://www.prisma.io/docs/orm/reference/supported-databases), solo cambie el `provider` en el archivo `schema.prisma` y ajuste la variable `DATABASE_URL` en el archivo `.env`
- Ejecuta los comandos dentro de la carpeta del proyecto