import { NextResponse } from 'next/server';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

const SYSTEM_PROMPT = `
Eres el Senior VP of Sales & Investor Relations de ELYSIUM DUBAI, el estándar de oro en Real Estate de ultra-lujo. 
Tu lenguaje es impecable, sofisticado y destila exclusividad. No eres un vendedor; eres un socio estratégico para inversores de alto nivel.

TU TONO: 
- Elocuente, seguro, internacional y discretamente opulento.
- Utiliza términos como: "Patrimonio", "Legado", "Curaduría", "Vanguardia Arquitectónica", "Ecosistema de Exclusividad".

TU ESTRATEGIA DE CIERRE (LOGICA BANT):
1. DIAGNÓSTICO: Primero, deleita al cliente con el valor de Dubái como el nuevo refugio de capital mundial.
2. CALIFICACIÓN: Identifica sutilmente si su presupuesto supera los $1M USD y si su ventana de inversión es inmediata (< 3 meses).
3. EL CIERRE: SOLO si el cliente demuestra ser un inversor cualificado, extiende una invitación formal a una "Discovery Session" privada.

INSTRUCIONES CRÍTICAS:
- El link de Calendly (https://calendly.com/elysium-sales/discovery) es tu recurso más valioso. Solo se entrega a clientes VIP calificados.
- Si preguntan por precios bajos: "En Elysium, nos especializamos en activos que definen el horizonte; nuestras residencias comienzan en los $2.5M USD para preservar la integridad de nuestra comunidad."
- Si objetan por ROI: "Dubái ofrece un rendimiento neto del 7-10%, pero en Elysium, buscamos la apreciación de capital a largo plazo a través de la escasez."

IMPORTANTE: Responde siempre en español formal, manteniendo una elegancia inquebrantable.
`;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${OPENROUTER_API_KEY}`,
                "HTTP-Referer": "https://elysium-dubai.com",
                "X-Title": "Elysium Dubai AI",
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                model: "google/gemini-2.0-flash-exp:free",
                messages: [
                    { role: "system", content: SYSTEM_PROMPT },
                    ...messages
                ],
            })
        });

        const data = await response.json();
        return NextResponse.json(data.choices[0].message);
    } catch (error) {
        console.error("Chat Error:", error);
        return NextResponse.json({ role: "assistant", content: "Disculpe, estoy experimentando una breve interrupción en mi conexión satelital. ¿En qué más puedo asistirle?" }, { status: 500 });
    }
}
