require('dotenv').config({ override: true });
const express = require('express');
const cors = require('cors');
const axios = require('axios');
const { v4: uuidv4 } = require('uuid');

const app = express();
app.use(cors());
app.use(express.json());

// Memória simples em memória (para fins de aula)
const sessions = {};

// Tools do agente
const tools = {
  getTime: () => new Date().toLocaleString(),

  calculate: (expression) => {
    try {
      // remove caracteres não numéricos/operadores para segurança
      const cleanExpr = String(expression).replace(/[^0-9+\-*/().]/g, '');
      // eslint-disable-next-line no-eval
      return eval(cleanExpr).toString();
    } catch {
      return 'Erro ao calcular';
    }
  }
};

const SYSTEM_PROMPT = `
Você é um Agente de IA inteligente.

Você pode:
- Conversar naturalmente
- Usar ferramentas quando necessário

TOOLS DISPONÍVEIS:
1. getTime -> retorna horário atual
2. calculate(expression) -> faz cálculos

Quando precisar usar uma ferramenta, responda no formato:
TOOL: nome_da_tool | argumento

Exemplo:
TOOL: calculate | 2+2

Caso contrário, responda normalmente.
`;

app.post('/chat', async (req, res) => {
  const { message, sessionId } = req.body;
  const id = sessionId || uuidv4();

  if (!sessions[id]) {
    sessions[id] = [{ role: 'system', content: SYSTEM_PROMPT }];
  }

  sessions[id].push({ role: 'user', content: message });

  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: process.env.GROQ_MODEL || 'llama-3.1-8b-instant',
        messages: sessions[id]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const reply = response.data.choices?.[0]?.message?.content || response.data.choices?.[0]?.content || '';

    // Detecta TOOL: em qualquer posição e captura nome e argumento
    const toolMatch = String(reply).match(/TOOL:\s*(\w+)\s*\|\s*(.+)/i);
    if (toolMatch) {
      const toolName = toolMatch[1];
      const arg = toolMatch[2].trim();

      if (tools[toolName]) {
        const result = tools[toolName](arg);
        sessions[id].push({ role: 'assistant', content: `Resultado da tool ${toolName}: ${result}` });
        res.json({ reply: `🛠️ Resultado: ${result}`, sessionId: id });
        return;
      }

      res.json({ reply: 'Tool não encontrada', sessionId: id });
      return;
    }

    // Se o LLM não retornou TOOL:, mas a mensagem do usuário contém uma expressão simples (ex: "Quanto é 2+2?"), execute calculate
    const userExprMatch = String(message).match(/([0-9]+\s*[+\-*/]\s*[0-9]+)/);
    if (userExprMatch) {
      const expr = userExprMatch[1];
      const result = tools.calculate(expr);
      sessions[id].push({ role: 'assistant', content: `Resultado da tool calculate: ${result}` });
      res.json({ reply: `🛠️ Resultado: ${result}`, sessionId: id });
      return;
    }

    sessions[id].push({ role: 'assistant', content: reply });
    res.json({ reply, sessionId: id });
  } catch (err) {
    console.error(err.response?.data || err.message);
    res.status(500).json({ error: 'Erro no agente' });
  }
});

const PORT = process.env.PORT || 3000;
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🤖 Agente rodando em http://localhost:${PORT}`);
  });
}

module.exports = { app, tools };
