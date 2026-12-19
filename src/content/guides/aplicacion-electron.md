---
title: "Aplicación Electron"
author: "Santino Fuentes"
description: "Guía para crear una aplicación Electron desde cero"
publicationDate: 2026-12-14
updatedDate: 2026-12-14
readTime: "14 minutos"
tags: ["Software"]
image:
  url: "src/assets/icons/file.svg"
  alt: "Logo de archivo"
---

Esta guía es un resumen simplificado de la guía oficial de la [documentación oficial de Electron](https://www.electronjs.org/es/docs/latest/tutorial/quick-start), este es el procedimiento para crear una app Electron desde 0.
# Prerrequisitos
## Instalar Node.js
Para usar Electron, debemos instalar [Node.js](https://nodejs.org/en/download/). Te recomendamos que uses la última versión `LTS` disponible, para ello ejecutamos
```bash
sudo pacman -S nodejs npm # ArchLinux
sudo apt install nodejs # Debian y derivados (npm viene incluido)
```
Una vez instalado verificamos la versión ejecutando
```
node -v && npm -v
```
y si la terminal nos responde con algo así
```bash
v21.7.3
10.8.0
```
entonces nuestro sistema ya dispone de Node.js y npm.
> [!NOTA]
> Como Electron incrusta Node.js en su binario, la versión de Node.js en la que se ejecuta tu código no está relacionada con la versión ejecutada en tu sistema.
# Crear el entorno de trabajo
Primero creamos el directorio principal del proyecto *(esto puede estar en cualquier lugar del árbol de directorios de nuestro sistema)*
```bash
mkdir MiAplicacion && cd MiAplicacion
```
ya posicionados en el directorio principal, iniciamos un paquete `npm`
```bash
npm init -y
```
mas adelante podemos modificar los atributos de su configuración.

Luego, instalamos el paquete `electron` en las `devDependencies` de nuestra aplicación. 

```bash
npm install --save-dev electron
```

>[!TIP]
>Si no disponemos de una alta velocidad de descarga, puede parecer que la descarga se ha quedado colgada *(tranquilamente puede ocurrir)*, para quienes somos algo ansiosos y queremos ver qué es lo que está pasando, podemos agregar la opción `--verbose` al final para que nos muestre qué es lo que se esta descargando.  

Finalmente, para ejecutar Electron de una manera sencilla, en el campo `scripts` del archivo de configuración `package.json`, añadimos un comando `start` como se muestra a continuación:

```json
{
  "scripts": {
    "start": "electron ."
  }
}
```
Con esto configurado, podremos correr la aplicación directamente ejecutando el comando
```bash
npm start
```

Ahora creamos los archivos principales para el proyecto, éstos son `main.js` e `index.html`
```bash
touch main.js index.html
```
