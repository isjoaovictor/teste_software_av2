require('dotenv').config({ override: true });
const request = require('supertest');

const useReal = process.env.USE_REAL_GROQ === 'true';
if (!useReal) {
	jest.mock('axios');
}

const axios = require('axios');
const { app, tools } = require('../server');

describe('Teste Unitário - Tools do Agente', () => {
	test('TU-001: calculate deve somar 2 + 2 e retornar 4', () => {
		const resultado = tools.calculate('2+2');
		expect(resultado).toBe('4');
	});

	test('TU-002: calculate deve multiplicar 5 * 3 e retornar 15', () => {
		const resultado = tools.calculate('5*3');
		expect(resultado).toBe('15');
	});

	test('TU-003: calculate deve retornar erro para expressão inválida', () => {
		const resultado = tools.calculate('10+');
		expect(resultado).toBe('Erro ao calcular');
	});

	test('TU-004: getTime deve retornar uma string com data e hora', () => {
		const resultado = tools.getTime();
		expect(typeof resultado).toBe('string');
		expect(resultado.length).toBeGreaterThan(0);
	});
});

describe('Teste Funcional - Rota /chat', () => {
	test('TF-001: POST /chat deve responder com JSON contendo reply e sessionId', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'Olá! Eu sou o Agente de IA.' } }] }
			});
		}

		const resposta = await request(app)
			.post('/chat')
			.send({ message: 'Olá, quem é você?' });

		expect(resposta.statusCode).toBe(200);
		expect(resposta.body).toHaveProperty('reply');
		expect(resposta.body).toHaveProperty('sessionId');
	});

	test('TF-002: POST /chat deve manter a mesma sessão quando sessionId é enviado', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'Continuo lembrando da conversa anterior.' } }] }
			});
		}

		const primeiraResposta = await request(app)
			.post('/chat')
			.send({ message: 'Olá' });

		const sessionId = primeiraResposta.body.sessionId;

		const segundaResposta = await request(app)
			.post('/chat')
			.send({
				message: 'Você lembra da conversa anterior?',
				sessionId
			});

		expect(segundaResposta.statusCode).toBe(200);
		expect(segundaResposta.body).toHaveProperty('reply');
		expect(segundaResposta.body.sessionId).toBe(sessionId);
	});

	test('TF-003: POST /chat com tool deve usar ferramentas corretamente', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'TOOL: calculate | 2+2' } }] }
			});
		}

		const resposta = await request(app)
			.post('/chat')
			.send({ message: 'Quanto é 2+2?' });

		expect(resposta.statusCode).toBe(200);
		expect(resposta.body.reply).toBe('🛠️ Resultado: 4');
	});
});

describe('Teste Não Funcional - Qualidade da API', () => {
	test('TNF-001: POST /chat deve responder em menos de 1000 ms', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'Olá! Eu sou o Agente de IA.' } }] }
			});
		}

		const inicio = Date.now();

		const resposta = await request(app)
			.post('/chat')
			.send({ message: 'Teste de desempenho' });

		const duracao = Date.now() - inicio;
		const limite = useReal ? 2500 : 1000;

		expect(resposta.statusCode).toBe(200);
		expect(duracao).toBeLessThan(limite);
	});

	test('TNF-002: POST /chat deve retornar resposta em formato JSON válido', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'Olá! Eu sou o Agente de IA.' } }] }
			});
		}

		const resposta = await request(app)
			.post('/chat')
			.send({ message: 'Teste de formato' });

		expect(resposta.statusCode).toBe(200);
		expect(resposta.headers['content-type']).toContain('application/json');
		expect(resposta.body).toHaveProperty('reply');
		expect(resposta.body).toHaveProperty('sessionId');
	});
});

describe('Teste E2E - Fluxo Completo do Agente', () => {
	test('E2E-001: deve permitir conversar, manter sessao e usar tool no mesmo fluxo', async () => {
		if (!useReal) {
			axios.post.mockResolvedValueOnce({
				data: { choices: [{ message: { content: 'Olá! Eu sou o Agente de IA.' } }] }
			});
		}

		const primeiraResposta = await request(app)
			.post('/chat')
			.send({ message: 'Olá, agente' });

		expect(primeiraResposta.statusCode).toBe(200);
		expect(primeiraResposta.body).toHaveProperty('reply');
		expect(primeiraResposta.body).toHaveProperty('sessionId');

		const sessionId = primeiraResposta.body.sessionId;

		if (!useReal) {
			axios.post.mockResolvedValueOnce({
				data: { choices: [{ message: { content: 'Continuo lembrando da conversa anterior.' } }] }
			});
		}

		const segundaResposta = await request(app)
			.post('/chat')
			.send({
				message: 'Você lembra de mim?',
				sessionId
			});

		expect(segundaResposta.statusCode).toBe(200);
		expect(segundaResposta.body.sessionId).toBe(sessionId);

		if (!useReal) {
			axios.post.mockResolvedValueOnce({
				data: { choices: [{ message: { content: 'TOOL: calculate | 2+2' } }] }
			});
		}

		const terceiraResposta = await request(app)
			.post('/chat')
			.send({
				message: 'Quanto é 2+2?',
				sessionId
			});

		expect(terceiraResposta.statusCode).toBe(200);
		expect(terceiraResposta.body.reply).toBe('🛠️ Resultado: 4');
		expect(terceiraResposta.body.sessionId).toBe(sessionId);
	});
});

describe('Teste de Integração - Comunicação da API', () => {
	test('TI-001: POST /chat deve integrar entrada do front com resposta do back', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'Olá! Eu sou o Agente de IA.' } }] }
			});
		}

		const resposta = await request(app)
			.post('/chat')
			.send({ message: 'Mensagem vinda do front-end' });

		expect(resposta.statusCode).toBe(200);
		expect(resposta.body).toHaveProperty('reply');
		expect(resposta.body).toHaveProperty('sessionId');
	});

	test('TI-002: POST /chat deve preservar sessao entre requisições integradas', async () => {
		if (!useReal) {
			axios.post.mockResolvedValue({
				data: { choices: [{ message: { content: 'Continuo lembrando da conversa anterior.' } }] }
			});
		}

		const primeiraResposta = await request(app)
			.post('/chat')
			.send({ message: 'Primeira mensagem da integração' });

		const sessionId = primeiraResposta.body.sessionId;

		const segundaResposta = await request(app)
			.post('/chat')
			.send({
				message: 'Segunda mensagem da integração',
				sessionId
			});

		expect(segundaResposta.statusCode).toBe(200);
		expect(segundaResposta.body.sessionId).toBe(sessionId);
		expect(segundaResposta.body).toHaveProperty('reply');
	});
});


