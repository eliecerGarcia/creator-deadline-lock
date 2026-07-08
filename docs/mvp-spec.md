# MVP Spec - Creator Deadline Lock (Ruta 1)

## Objetivo
Crear una web app ligera que aumente disciplina diaria de publicacion de Shorts sin integraciones OAuth.

## Decisiones confirmadas

1. Estilo de ejecucion: presion fuerte.
2. Metrica principal: Shorts por dia.
3. Integracion de calendario en MVP: si, por enlace prellenado.
4. Verificacion en MVP: manual asistida.
5. Prioridad de entrega: utilidad diaria inmediata.
6. Ventana de construccion: 4-6 horas.

## Reglas de negocio
1. Un dia cuenta como cumplido si existe registro con:
   - URL valida de YouTube Short.
   - Nombre de canal no vacio.
   - Fecha de publicacion igual al dia actual.
2. Si no existe registro y la hora actual es mayor o igual a la hora de corte, el estado es incumplido.
3. Si el estado es incumplido, la app debe ofrecer enlace prellenado para crear un bloque de penalizacion en Google Calendar para el dia siguiente.

## Funcionalidades
1. Configurar hora de corte y duracion de penalizacion en minutos.
2. Registrar Short de hoy con URL, canal y fecha.
3. Mostrar estado del dia, racha y resumen ultimos 7 dias.
4. Guardar todo en localStorage.

## Fuera de alcance (MVP)
1. OAuth con Google Calendar.
2. Verificacion real contra API de YouTube.
3. Soporte multiusuario.
4. Sincronizacion cloud.

## Criterios de aceptacion
1. Usuario puede registrar un Short valido en menos de 15 segundos.
2. Al pasar hora de corte sin registro, aparece estado incumplido.
3. Estado incumplido ofrece boton que abre Google Calendar con evento prellenado.
4. Historial semanal refleja cumplimiento por fecha.
