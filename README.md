# Website Blocker - Extensión de Chrome

Esta es una extensión de Chrome que te permite bloquear sitios web específicos para ayudarte a mantener el enfoque y la productividad.

## Características

- Bloqueo de sitios web específicos
- Interfaz sencilla y fácil de usar
- Almacenamiento sincronizado entre dispositivos
- Capacidad para agregar y eliminar sitios de la lista de bloqueo

## Instalación

1. Clona este repositorio o descarga los archivos
2. Abre Chrome y navega a `chrome://extensions/`
3. Activa el "Modo desarrollador" usando el interruptor en la esquina superior derecha
4. Haz clic en "Cargar descomprimida"
5. Selecciona la carpeta que contiene los archivos de la extensión

## Uso

1. Haz clic en el icono de la extensión en la barra de herramientas de Chrome
2. En el campo de texto, ingresa el dominio que deseas bloquear (ejemplo: facebook.com)
3. Haz clic en "Bloquear Sitio"
4. El sitio será bloqueado inmediatamente

Para desbloquear un sitio:

1. Abre la extensión
2. Encuentra el sitio en la lista de sitios bloqueados
3. Haz clic en el botón "Eliminar" junto al sitio

## Estructura de Archivos

- `manifest.json`: Configuración de la extensión
- `popup.html`: Interfaz de usuario
- `popup.js`: Lógica de la interfaz de usuario
- `background.js`: Script de fondo para el bloqueo de sitios
- `images/`: Carpeta con los iconos de la extensión

## Tecnologías Utilizadas

- Manifest V3
- Chrome DeclarativeNetRequest API
- Chrome Storage API
- JavaScript
- HTML
- CSS

## Notas de Seguridad

Esta extensión requiere los siguientes permisos:

- `declarativeNetRequest`: Para bloquear sitios web
- `storage`: Para guardar la lista de sitios bloqueados
- `tabs`: Para acceder a las pestañas y aplicar el bloqueo

## Contribuir

Si deseas contribuir a este proyecto:

1. Haz un fork del repositorio
2. Crea una nueva rama para tus cambios
3. Realiza tus cambios
4. Envía un pull request

## Licencia

Este proyecto está bajo la Licencia MIT. Siéntete libre de usar, modificar y distribuir el código como desees.
