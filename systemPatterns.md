# System Patterns: Autoescuela de Sistemas

## Arquitectura de Software
El proyecto sigue una separación estricta entre la interfaz de usuario (UI) y la lógica de negocio.

### Componentes Puros (`components.js`)
- **Regla de Oro**: Todas las funciones en este archivo DEBEN ser puras.
- Solo reciben datos como argumentos y devuelven cadenas de texto HTML.
- NO manejan eventos directamente (solo definen los atributos de evento si es necesario).
- NO mantienen estado interno.
- NO interactúan con el DOM directamente.

### Lógica y Orquestación (`app.js`)
- Maneja el estado global de la aplicación (pregunta actual, puntuación, etc.).
- Gestiona los eventos de usuario.
- Orquesta el renderizado llamando a los componentes puros y actualizando el DOM.
- Contiene el banco de preguntas y la lógica de validación.

## Patrones de Diseño
- **Component-Based UI**: La interfaz se divide en piezas reutilizables y modulares.
- **State Management**: El estado se centraliza en `app.js` para facilitar el flujo de datos unidireccional.

## Estilo Visual
- **Premium Design**: Uso de CSS Vanilla con variables para colores, gradientes y sombras.
- **Responsividad**: Diseño adaptable a diferentes tamaños de pantalla.
- **Glassmorphism**: Efectos de transparencia y desenfoque en tarjetas y paneles.
