# Blueprint: Agente de Calificación y Closer 24/7

Este documento detalla la arquitectura técnica, la lógica de negocio y los principios de ingeniería necesarios para construir un agente de IA autónomo capaz de calificar leads y agendar reuniones de ventas de alto valor sin intervención humana.

---

## 1. Visión del Producto (The "Closer" Value Proposition)

El Agente 24/7 no es un buscador de información; es un **especialista en conversión**. Su objetivo principal es transformar una visita anónima en una reunión confirmada en Calendly, pasando por un filtro estricto de calificación para asegurar que el tiempo del equipo de ventas solo se dedique a leads de alta calidad.

---

## 2. Lógica de Negocio y Flujo de Conversación

### A. Matriz de Calificación (BANT+)
El agente opera bajo el framework BANT (Budget, Authority, Need, Timeline), adaptado para una interacción conversacional fluida:

1.  **Presupuesto (Budget)**: Identificar si el cliente tiene la capacidad financiera para el servicio sin preguntar directamente "¿cuánto dinero tienes?". Se usan técnicas de "anclaje de precios" o rangos de inversión.
2.  **Necesidad (Need)**: Profundizar en los "puntos de dolor" (pain points). El agente debe diagnosticar antes de recetar.
3.  **Urgencia (Timeline)**: ¿Es un problema para hoy o para el próximo trimestre?
4.  **Aptitud (Authority)**: Asegurarse de hablar con el tomador de decisiones.

### B. Gestión de Objeciones
El sistema debe poseer un módulo de "Refutación de Objeciones" basado en una base de conocimientos (Knowledge Base). Si el usuario dice "es muy caro", el agente no se rinde; resalta el ROI o el valor estratégico.

### C. El Gatillo de Cierre (The Closing Trigger)
Solo cuando la "Puntuación de Lead" (Lead Score) supera un umbral predefinido (ej. 80/100), el agente inyecta dinámicamente el widget de Calendly en el chat.

---

## 3. Arquitectura del Sistema

### Diagrama de Flujo Lógico
```mermaid
graph TD
    A[Visitante Landing Page] --> B[Agente Proactivo-Saludo]
    B --> C{Fase de Diagnóstico}
    C -->|Identifica Problema| D[Cálculo de Lead Score]
    D --> E{Es Calificado?}
    E -->|No| F[Entrega de Recursos Gratuitos/Lead Magnet]
    E -->|Sí| G[Cierre: Inyección de Calendly]
    G --> H[Confirmación y Seguimiento CRM]
    
    subgraph IA Orchestration
    D
    C
    end
```

### Componentes Core:
1.  **Frontend (UI/UX)**:
    *   **Dashboard de Control**: Donde el dueño del negocio configura el precio, el tono del agente y los criterios de calificación.
    *   **Chat Híbrido**: Interfaz ultra rápida que permite streaming de texto para reducir la percepción de latencia.
2.  **Motor de IA (Intelligence Layer)**:
    *   **Orquestación**: Uso de Vercel AI SDK para manejar el flujo de estados.
    *   **Memoria de Corto Plazo**: Contexto de la conversación actual (Redis o State local).
    *   **Memoria de Largo Plazo (RAG)**: Búsqueda vectorial en Supabase para responder dudas técnicas sobre el servicio.
3.  **Backend & Integraciones**:
    *   **Webhooks**: Para notificar a Slack o al CRM (HubSpot/Zapier) cuando un lead ha sido calificado.
    *   **Calendly API**: Verificación de disponibilidad en tiempo real.

---

## 4. Principios de Programación y Buenas Prácticas

Para que esta aplicación sea escalable y mantenible por una sola persona asistida por IA, aplicamos:

### A. Modularidad y Separation of Concerns (SoC)
*   **Logic vs View**: La lógica de calificación de la IA reside en el servidor (Server Actions / API Routes), no en el cliente. Esto protege el "System Prompt" de ser robado por usuarios malintencionados.
*   **Hooks Personalizados**: Encapsular la lógica del chat en `useChat` para facilitar cambios de UI sin romper la lógica.

### B. Clean Code & SOLID
*   **Single Responsibility**: El componente Chat solo renderiza mensajes. Una función `calculateLeadScore` separada se encarga de la lógica matemática de calificación.
*   **Open/Closed**: El sistema debe permitir añadir nuevos servicios o nichos simplemente cambiando un archivo de configuración (`config.ts`), sin tocar el código core.

### C. Estrategia de Promp Engineering (System Instructions)
El agente no recibe instrucciones vagas. Se utiliza un **Prompt Estructurado** con:
*   **Persona**: "Eres un Senior Sales Executive de [X Empresa]".
*   **Restricciones**: "Nunca hables de temas fuera del negocio", "No des el link de Calendly hasta confirmar presupuesto".
*   **Formato de Salida**: Instrucciones para que la IA devuelva metadatos ocultos (ej: `{"qualified": true, "score": 85}`) que el frontend interpreta para mostrar botones de acción.

---

## 5. Especificaciones Técnicas (The Stack)

1.  **Framework**: Next.js 16 (App Router) por su SEO y manejo de streaming.
2.  **Base de Datos**: Supabase (PostgreSQL + pgvector) para el almacenamiento de leads y búsqueda semántica.
3.  **Estilado**: Vanilla CSS o Tailwind (si se prefiere rapidez) centrado en **Dark Mode y Glassmorphism** para una estética premium.
4.  **Modelo de IA**: GPT-4o o Claude 3.5 Sonnet por su razonamiento lógico superior en ventas.
5.  **Seguridad**:
    *   **Rate Limiting**: Evitar que bots consuman los tokens de IA.
    *   **RLS (Row Level Security)**: Asegurar que el dueño del negocio solo vea sus propios leads.

---

## 6. Hoja de Ruta (MVP)

1.  **Fase 1**: Landing Page estática con Chat UI básica.
2.  **Fase 2**: Integración de IA con el "Contexto de Negocio".
3.  **Fase 3**: Lógica de calificación (Lead Scoring) y validación de emails.
4.  **Fase 4**: Integración real con Calendly y Webhooks de notificación.
5.  **Fase 5**: Dashboard de analíticas (cuántos entraron vs cuántos agendaron).

---

> [!IMPORTANT]
> **Lo más importante al crear esta aplicación:**
> El valor no está en el chat, sino en la **restricción**. Si el agente deja pasar a cualquiera, el equipo de ventas odiará la herramienta. La IA debe tener el "coraje" de decir "Lo siento, creo que aún no estamos listos para trabajar juntos, pero te recomiendo este recurso gratuito". Eso es lo que genera autoridad.
