# POC Event-Driven con NestJS

## Qué hace este código

Este proyecto es un ejemplo mínimo de arquitectura orientada a eventos usando NestJS y `@nestjs/event-emitter`:

- Expone un endpoint `GET /`.
- El controlador invoca `createUser()` en el servicio de aplicación.
- El servicio crea un evento `user.created` con `userId` y `email`.
- Un listener (`NotificationService`) escucha ese evento y simula el envío de un email (log en consola).

## Sirve para...

- Desacoplar lógica de negocio de efectos secundarios (notificaciones, auditoría, métricas, etc.).
- Extender el flujo sin modificar el servicio principal (agregar nuevos listeners).
- Probar patrones de arquitectura event-driven dentro de un monolito modular.

## Cómo ejecutar

```bash
npm install
npm run start:dev
```

La app queda escuchando en `http://localhost:3000` (o el puerto indicado en `PORT`).

## Endpoint de ejemplo

```bash
curl http://localhost:3000/
```

Salida esperada en consola (aproximada):

- `User created: 1, test@test.cl`
- `Sending welcome email to test@test.cl`

## Estructura clave

- `src/app.controller.ts`: endpoint que dispara la creación de usuario.
- `src/app.service.ts`: lógica y emisión del evento.
- `src/user-create-event.ts`: clase del evento.
- `src/notification.service.ts`: listener del evento.
- `src/app.module.ts`: registro del EventEmitter.
