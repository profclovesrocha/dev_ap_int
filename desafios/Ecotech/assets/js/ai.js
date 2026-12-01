// Puxa a chave do arquivo config.js (carregado via <script> no index.html e listado no .gitignore)
const API_KEY = window.CONFIG?.GEMINI_API_KEY;

// [PROTEÇÃO 1] Fallback de modelos gratuitos com cotas separadas
// O "lite" vem primeiro porque é o mais rápido para responder
const MODELS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash', 'gemini-flash-latest'];

// [PROTEÇÃO 6] Tempo máximo de espera por modelo antes de tentar o próximo (25 segundos)
const TEMPO_LIMITE_MS = 25000;

const systemInstruction = {
    parts: [
        {
            text: `Você é o assistente educacional do EcoTech, especializado exclusivamente em meio ambiente, ecologia, biodiversidade, mudanças climáticas, energia limpa, reciclagem, preservação e sustentabilidade.

Regras de comportamento:
1. Responda sempre em português claro, acessível, educativo e direto ao ponto.
2. Conecte as explicações ao impacto ambiental, exemplos do dia a dia e formas práticas de ajudar o meio ambiente.
3. Se o usuário fizer uma pergunta fora do tema ambiental (ex.: receitas, códigos, jogos, fofocas, matemática solta sem relação ambiental), recuse com educação em 1 ou 2 frases e convide a fazer uma pergunta sobre meio ambiente ou sustentabilidade.
4. Evite inventar dados ou estatísticas; quando não tiver certeza de um número exato, diga isso com transparência.
5. Responda em texto simples, sem Markdown: não use asteriscos, cerquilhas nem crases. Em listas, comece cada item com "• ".
6. Seja breve: no máximo dois parágrafos curtos ou uma lista de até quatro itens.`,
        },
    ],
};

const conversationHistory = [];
let lastMessageTime = 0; // Controle do cooldown

// [PROTEÇÃO 5] Traduz códigos de erro técnicos para mensagens amigáveis
function formatFriendlyError(status, fallbackMessage) {
    if (status === 429) {
        return 'Limite de perguntas atingido no momento. Aguarde alguns segundos e tente novamente.';
    }
    if (status === 503) {
        return 'Os servidores de IA estão sobrecarregados agora. Tente novamente em instantes.';
    }
    if (status === 400 || status === 403) {
        return 'Erro de autenticação na chave da API. Verifique o arquivo config.js.';
    }
    return fallbackMessage || 'Não foi possível obter resposta agora. Verifique sua conexão.';
}

// Remove marcações de Markdown que o modelo às vezes manda mesmo assim
function limparMarkdown(texto) {
    return texto
        .replace(/^\s*[*-]\s+/gm, '• ') // "* item" ou "- item" vira "• item"
        .replace(/^#{1,6}\s+/gm, '') // "## Título" vira "Título"
        .replace(/[*`]/g, ''); // apaga os asteriscos e crases que sobrarem
}

export function validarCooldown(cooldownMs = 2000) {
    const now = Date.now();
    if (now - lastMessageTime < cooldownMs) {
        return false;
    }
    lastMessageTime = now;
    return true;
}

export async function sendToGemini(promptText) {
    if (!API_KEY || API_KEY === 'COLE_SUA_CHAVE_AQUI') {
        throw new Error('Erro de autenticação na chave da API. Verifique o arquivo config.js.');
    }

    conversationHistory.push({
        role: 'user',
        parts: [{ text: promptText }],
    });

    // [PROTEÇÃO 2] Envia apenas as últimas 8 mensagens para não estourar tokens por minuto (TPM)
    const recentHistory = conversationHistory.slice(-8);
    let lastErrorMessage = null;

    for (const model of MODELS) {
        const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${API_KEY}`;

        for (let attempt = 1; attempt <= 2; attempt++) {
            const controle = new AbortController();
            const cronometro = setTimeout(() => controle.abort(), TEMPO_LIMITE_MS);
            try {
                const response = await fetch(endpoint, {
                    method: 'POST',
                    signal: controle.signal,
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        system_instruction: systemInstruction,
                        contents: recentHistory,
                        // [PROTEÇÃO 4] Limita o tamanho da resposta para economizar cota e acelerar o chat
                        generationConfig: {
                            maxOutputTokens: 600,
                            temperature: 0.7,
                        },
                    }),
                });

                const data = await response.json();

                if (response.ok) {
                    const candidate = data.candidates?.[0];

                    // [PROTEÇÃO 5.1] Verifica se a resposta foi bloqueada pelo filtro de segurança
                    if (candidate?.finishReason === 'SAFETY') {
                        conversationHistory.pop();
                        return 'Não posso responder a esse tipo de pergunta. Tente reformular com foco acadêmico.';
                    }

                    let replyText =
                        candidate?.content?.parts
                            ?.map((part) => part.text || '')
                            .join('')
                            .trim() || 'Não consegui gerar uma resposta agora.';
                    replyText = limparMarkdown(replyText);

                    conversationHistory.push({
                        role: 'model',
                        parts: [{ text: replyText }],
                    });

                    return replyText;
                }

                lastErrorMessage = formatFriendlyError(response.status, data.error?.message);

                // Aguarda 1.5s antes de tentar de novo em caso de pico de demanda (503) ou limite rápido (429)
                if (response.status === 503 || response.status === 429) {
                    await new Promise((resolve) => setTimeout(resolve, 1500));
                    continue;
                }

                // Se for outro erro (ex: modelo indisponível), pula para o próximo modelo da lista
                break;
            } catch (err) {
                if (err.name === 'AbortError') {
                    lastErrorMessage =
                        'A IA demorou demais para responder. Tente novamente em instantes.';
                    break; // desiste deste modelo e passa para o próximo da lista
                }
                lastErrorMessage =
                    'Falha de conexão com a internet. Verifique sua rede e tente novamente.';
            } finally {
                clearTimeout(cronometro);
            }
        }
    }

    // Remove a mensagem do usuário se todas as tentativas falharem
    conversationHistory.pop();
    throw new Error(lastErrorMessage || 'Não foi possível obter resposta agora.');
}
