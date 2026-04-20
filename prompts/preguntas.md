# Preguntas del Arquitecto de Software

¡Hola! Excelente desafío. Para asegurarme de que diseñemos la mejor solución y cumplamos con todos los requisitos técnicos, necesito que me aclares algunos detalles antes de armar nuestro plan de acción.

Por favor, revisa y responde las siguientes preguntas:

### 1. Infraestructura (`docker-compose.yml`)
En los requerimientos mencionaste: *"Debo usar obligatoriamente el siguiente archivo docker-compose.yml [...] //Aca iria el documento docker-compose//"*. 
Sin embargo, el archivo `docker-compose.yml` actualmente está vacío. ¿Podrías proporcionar el contenido exacto que te enviaron para ese archivo, o prefieres que yo genere uno estándar para PostgreSQL?

version: "3.9"
services:
    mediafy-db:
        image: postgres:16-alpine
        container_name: test-postgres
        restart: unless-stopped
        environment:
            POSTGRES_USER: test
            POSTGRES_PASSWORD: test
            POSTGRES_DB: test
        ports:
            - "5432:5432"
        volumes:
            - mediafy_pg_data:/var/lib/postgresql/data
        healthcheck:
            test: [ "CMD-SHELL", "pg_isready -U test" ]
            interval: 5s
            timeout: 5s
            retries: 5
volumes:
    mediafy_pg_data:

### 2. Frontend: Next.js y Estilos
Para lograr una interfaz prolija y una buena UX (que es uno de los requisitos extra):
- ¿Estás de acuerdo con utilizar el **App Router** de Next.js (el estándar actual)?
- ¿Hay alguna restricción sobre el uso de librerías de estilos? Te sugeriría usar **Tailwind CSS** junto con **shadcn/ui** o **Material UI** para darle un aspecto muy profesional rápidamente. ¿Te parece bien?


Me gustaria usar tailwind solamente

no quiero usar app router

### 3. Despliegue (Deploy Online)
El requisito extra pide un "Deploy online accesible". Como tenemos un Frontend (Next.js), un Backend (NestJS) y una Base de Datos (PostgreSQL):
- Para el Frontend, Vercel es ideal.
- Para el Backend y la Base de Datos, plataformas como Render o Railway son gratuitas y fáciles de usar.
¿Tienes cuentas creadas en alguna de estas plataformas o alguna preferencia específica donde debamos hacer el despliegue?

al final no hay que hacer el deploy por ahora, podemos omitirlo

### 4. Detalles del Modelo de Datos
El modelo base tiene `id`, `nombre`, `email` y `telefono`.
- ¿El `id` prefieres que sea un UUID (recomendado) o un entero autoincremental?
- ¿Necesitas que valide el formato exacto del teléfono y del email en el backend, o con una validación estándar es suficiente?

el modelo de base de datos deberia tener id, nombre y email

quiero usar un uuid

estaria bueno agregarle validaciones al email 

---
*Una vez que me respondas estas preguntas, procederé a crear el archivo `plan.md` con la arquitectura detallada, las partes del sistema, y el paso a paso estructurado para empezar el desarrollo.*
