# Smart Class — Plataforma de asistencia y simulación FinOps

Proyecto académico de Ingeniería del Software, Universidad Central de Chile, octubre de 2026. Smart Class reúne dos prototipos complementarios: una demo interactiva de los flujos de asistencia y un simulador financiero para estudiar su viabilidad.

## Demos
- **Dashboard FinOps:** [abrir simulador financiero](./index.html) — estimación de costes, TCO, OpEx, escenarios y exportación.
- **Demo interactiva:** [abrir simulación de asistencia](./demo.html) — vistas de profesor, estudiante y administrador; reconocimiento facial simulado, QR temporal, correcciones y auditoría.

## Objetivo
Evaluar la viabilidad económica de una propuesta de gestión digital de asistencia universitaria con reconocimiento facial opcional y alternativa QR. No es una plataforma de asistencia operativa: no hay backend, cámaras conectadas, reconocimiento real, datos personales ni credenciales.

## Funcionalidades
- Estimación Bottom-Up de desarrollo (2.728 horas base; 25.764.000 CLP antes de contingencia), hardware e instalación.
- CapEx, OpEx, TCO, coste unitario, comparación de escenarios y simulación de picos de demanda.
- Parámetros de escala, adopción, uso de API, costes y contingencias editables.
- Gráfico de evolución de costes, almacenamiento local de escenarios y exportación CSV/JSON.
- Escenario base: 1.000 estudiantes, 20 aulas, 4 edificios, 40.000 eventos mensuales y 33.600 llamadas estimadas a la API.

## Ejecutar
Abrir `index.html` en el navegador, o ejecutar `python -m http.server 8000` en esta carpeta y abrir `http://localhost:8000`. No se requieren dependencias, claves ni instalación. Para publicar ambas demos, habilitar GitHub Pages en la raíz del repositorio. La demo financiera queda en `/` y la interactiva en `/demo.html`.

## Arquitectura propuesta (no desplegada)
Paneles web para administración, profesorado y alumnado; backend de asistencia, autorización y auditoría; base de datos gestionada; conector local de cámaras; servicios externos opcionales para reconocimiento y notificaciones. Se presupuestan Amazon Rekognition, Amazon SES, Supabase y Google Cloud Run. Son componentes evaluados, no integraciones implementadas.

## Metodología
CapEx = software + hardware, con contingencia. OpEx = servicios cloud y operación local. TCO = CapEx + OpEx mensual × meses. Los costes y tarifas representan supuestos de octubre de 2026, no precios actuales. El modelo usa el total de horas y coste ponderado recuperados, no reproduce el desglose completo de tareas del documento original. El estrés es económico, no una prueba de carga real. Antes de cualquier despliegue biométrico serían necesarias evaluaciones de privacidad, seguridad, consentimiento y exactitud.

## Archivos
- `index.html`: dashboard financiero FinOps.
- `demo.html`: simulación interactiva de asistencia y gestión universitaria.
- `style.css`: diseño responsive.
- `model.js`: cálculos del simulador.
- `app.js`: interacción, visualización y exportación.
- `test.js`: comprobaciones básicas del modelo (`node test.js`).

## Competencias
Estimación de costes de software, FinOps, análisis de viabilidad, arquitectura de software conceptual, modelización de escenarios, visualización de datos, HTML, CSS y JavaScript. Trabajo académico con asistencia de IA; esta versión es una reconstrucción para portfolio, no el ZIP original de entrega.
