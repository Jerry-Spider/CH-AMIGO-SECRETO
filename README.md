# Amigo Secreto

Una aplicación sencilla desarrollada en **JavaScript**, **HTML** y **CSS** para practicar los conceptos básicos de programación: variables, tipos de datos, funciones, condicionales, bucles, eventos y manipulación del DOM.

---

## Funcionalidad

- Permite a los usuarios ingresar nombres de amigos mediante un campo de texto.
- Valida que el nombre no esté vacío.
- Muestra una lista de los nombres ingresados.
- Realiza un **sorteo aleatorio** entre los amigos ingresados.
- Solo se puede sortear si hay al menos **dos amigos** en la lista.
- Después del sorteo, se habilita un botón **Nuevo Amigo Secreto** que reinicia el juego.

---

## Estructura del proyecto

```
.
├── index.html      # Estructura base del proyecto
├── style.css       # Estilos de la aplicación
├── app.js          # Lógica en JavaScript (interactividad)
└── README.md       # Documentación del proyecto
```

---

## Tecnologías utilizadas

- **HTML** → estructura de la aplicación.  
- **CSS** → estilos y diseño visual.  
- **JavaScript** → lógica del sorteo y manipulación del DOM.  

---

## Conceptos básicos reforzados

- Variables (`let`, `const`)
- Tipos de datos: *string*, *number*, *boolean*, *array*, *object*
- Condicionales (`if`, `else if`, `else`)
- Bucles (`for`, `while`)
- Funciones (`function`)
- Eventos (`onclick`)
- DOM: `document.getElementById`, `createElement`, `appendChild`
- Métodos de strings (`trim`)
- Generación de números aleatorios (`Math.random`, `Math.floor`)

---

## ¿Cómo usarlo?

1. Clona este repositorio o descarga los archivos.
2. Abre `index.html` en tu navegador.
3. Ingresa los nombres de tus amigos y pulsa **Añadir**.
4. Una vez que tengas al menos dos nombres, pulsa **Sortear amigo**.
5. Se mostrará el amigo secreto elegido al azar.
6. Si deseas comenzar un nuevo sorteo, pulsa **Nuevo Amigo Secreto**.

---

## Próximas mejoras (ideas)

- Evitar nombres repetidos.
- Permitir eliminar nombres de la lista.
- Agregar animaciones al sorteo.
- Guardar la lista en el navegador con **localStorage**.
- Mejorar la validación de entradas (ej. no aceptar números o caracteres especiales).

---

## Autor

Proyecto creado por **Jerry Spider** como práctica de programación y fundamentos de **JavaScript**.
