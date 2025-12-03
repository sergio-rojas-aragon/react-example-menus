# 🚀 Frontend React 

Proyecto **frontend** desarrollado con **React + TypeScript + Vite**, conectado a un **backend propio**. Incluye integración con Redux Toolkit, persistencia de estado, Material UI, Bootstrap, Font Awesome y varias librerías adicionales.

---

## 📌 Cambios realizados

* Se agregó una sección de **Requisitos del entorno** indicando la versión de Node recomendada.
* En **Librerías principales** se añadieron las versiones solicitadas: TypeScript, Redux, Material UI, Bootstrap, Axios y Font Awesome.


---

## 🛠️ Requisitos del entorno

* **Node**: `24.11.1` (recomendado)
* **NPM**: `>=10`
* **React**: `^19.2.0`

**Archivos útiles (recomendado incluir en el repo):**

* `.nvmrc` → `24.11.1`
* `.node-version` → `24.11.1`

**Ejemplo `package.json` (fragmento) para advertencias:**

```json
"engines": {
  "node": "24.11.1",
  "npm": ">=10"
}
```

> Recomendación: añadir `.nvmrc` y `.node-version` al repositorio para que otros desarrolladores puedan usar la misma versión de Node con `nvm use` o herramientas equivalentes.

---

## 📦 Tecnologías principales

* **React** 19
* **TypeScript** 5.9.3
* **Vite** 7
* **Redux Toolkit** 2.11.0
* **Material UI (@mui/material)** 7.3.5
* **Bootstrap** 5.3.8
* **Axios** 1.13.2
* **Font Awesome** (paquetes listados abajo)
* **React Router DOM** 7

---

## 📚 Lista de librerías utilizadas

### **Dependencias**

| Librería                          | Versión |
| --------------------------------- | ------- |
| @emotion/react                    | 11.14.0 |
| @emotion/styled                   | 11.14.1 |
| @fortawesome/fontawesome-free     | 7.1.0   |
| @fortawesome/fontawesome-svg-core | 7.1.0   |
| @fortawesome/free-solid-svg-icons | 7.1.0   |
| @fortawesome/react-fontawesome    | 3.1.1   |
| @mui/material                     | 7.3.5   |
| @reduxjs/toolkit                  | 2.11.0  |
| axios                             | 1.13.2  |
| bootstrap                         | 5.3.8   |
| bootstrap-icons                   | 1.13.1  |
| react                             | 19.2.0  |
| react-bootstrap                   | 2.10.10 |
| react-dom                         | 19.2.0  |
| react-redux                       | 9.2.0   |
| react-router-dom                  | 7.9.6   |
| redux-persist                     | 6.0.0   |

### **Dependencias de desarrollo**

| Librería                    | Versión |
| --------------------------- | ------- |
| @eslint/js                  | 9.39.1  |
| @types/node                 | 24.10.1 |
| @types/react                | 19.2.5  |
| @types/react-dom            | 19.2.3  |
| @vitejs/plugin-react        | 5.1.1   |
| eslint                      | 9.39.1  |
| eslint-plugin-react-hooks   | 7.0.1   |
| eslint-plugin-react-refresh | 0.4.24  |
| globals                     | 16.5.0  |
| prettier                    | 3.7.3   |
| typescript                  | 5.9.3   |
| typescript-eslint           | 8.46.4  |
| vite                        | 7.2.4   |

---

## 🛠️ Instalación y ejecución

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
cd gdi-frontend-nuevo
```

2. Instalar dependencias:

```bash
npm install
```

3. Ejecutar en modo desarrollo:

```bash
npm run dev
```

4. Compilar para producción:

```bash
npm run build
```

5. Previsualizar build:

```bash
npm run preview
```

---

## 🔗 Conexión con el Backend

El proyecto se comunica con un backend propio mediante **Axios**. Para configurar la URL del backend, se recomienda usar variables de entorno con el prefijo `VITE_`, por ejemplo:

```
VITE_API_URL=https://tu-backend.example/api
```

---

## 🧹 Linting & Formateo

* **ESLint** configurado para React + TypeScript
* **Prettier** para formateo del código

Script útil:

```bash
npm run lint
```

---

## 🧩 Scripts disponibles

| Comando           | Descripción                             |
| ----------------- | --------------------------------------- |
| `npm run dev`     | Ejecuta el servidor de desarrollo       |
| `npm run build`   | Construye la aplicación para producción |
| `npm run preview` | Previsualiza la build                   |
| `npm run lint`    | Ejecuta ESLint                          |

---

## 📄 Licencia

Proyecto privado — todos los derechos reservados.

---

Si quieres que además genere los archivos `.nvmrc` y `.node-version`, y/o que actualice el `package.json` con el bloque `engines`, dímelo y los preparo.
