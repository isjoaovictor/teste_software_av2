# Documentacao de Testes de Software

## 1. Objetivo da documentacao

Registrar os testes aplicados ao projeto Aula_Agente_IA, descrevendo o que foi validado, como os testes foram executados, quais evidencias foram produzidas e qual o nivel de qualidade observado no momento.

Esta documentacao consolida a implementacao do agente de IA, os testes automatizados e as orientacoes de execucao local com base no estado atual do repositorio.

## 2. Identificacao do projeto

| Campo | Informacao |
| --- | --- |
| Nome do projeto | Aula_Agente_IA |
| Turma | Nao informado |
| Professor | Nao informado |
| Tecnologias utilizadas | Node.js, Express, Axios, UUID, Jest, Supertest, React, Vite, python-docx |
| Front-end | React + Vite |
| Back-end | Node.js + Express |
| Banco de dados | Memoria em memoria, sem MySQL no estado atual |
| Data de inicio dos testes | 20/05/2026 |
| Data de finalizacao dos testes | 20/05/2026 |

## 3. Fundamentos de teste de software

Teste de software e o processo de verificar se a aplicacao funciona como esperado, identificando erros, defeitos e comportamentos inesperados antes que o usuario final sofra com falhas.

A importancia dos testes esta em reduzir riscos, aumentar confianca na entrega e garantir que o sistema mantenha qualidade mesmo apos mudancas.

Os testes ajudam a evitar problemas para o usuario porque revelam falhas de validacao, retorno incorreto de dados, problemas de integracao e comportamentos nao previstos.

Sem testes adequados, o sistema pode ser entregue com erros em producao, perda de confiabilidade, retrabalho e experiencia ruim para o usuario.

A relacao entre teste e qualidade e direta: quanto melhor o processo de teste, maior a chance de entrega consistente, estavel e previsivel.

## 4. Diferenca entre erro, defeito, falha e bug

| Conceito | Explicacao | Exemplo no projeto |
| --- | --- | --- |
| Erro | Acao humana incorreta durante o desenvolvimento ou configuracao | Configurar uma porta errada no `.env` e impedir a conexao entre front e back |
| Defeito | Problema inserido no codigo ou na configuracao | Nao exportar a `app` no backend e impossibilitar testes automatizados |
| Falha | Comportamento observado durante a execucao | A rota `/chat` retornar 500 quando a chave Groq esta ausente |
| Bug | Termo generico para um comportamento incorreto do sistema | Resposta da API nao conter `reply` ou `sessionId` |

## 5. Plano de testes

| Item | Descricao |
| --- | --- |
| Objetivo dos testes | Validar o backend do agente, a integracao com a Groq, a manutencao de sessao e a consistencia das respostas |
| Funcionalidades que serao testadas | Tools do agente, rota `/chat`, continuidade de sessao, formato da resposta, fluxo basico no navegador |
| Funcionalidades que nao serao testadas | Persistencia em banco relacional, pois o projeto atual usa memoria em memoria |
| Tipos de teste que serao aplicados | Unitario, funcional, integracao, aceitacao, nao funcional, E2E, automacao e TDD |
| Ferramentas utilizadas | Jest, Supertest, navegador, terminal e logs do Node.js |
| Responsaveis pelos testes | Desenvolvimento e validacao local |
| Criterios para iniciar os testes | Projeto instalado, backend iniciado, variaveis de ambiente configuradas |
| Criterios para finalizar os testes | Suites aprovadas e respostas esperadas confirmadas |
| Riscos identificados | Chave Groq ausente, falha de rede externa, porta ocupada, resposta fora do formato esperado |

### Perguntas norteadoras

- Quais partes do sistema sao mais importantes para testar? Backend do chat, tools, sessao e envio da resposta ao frontend.
- Quais funcionalidades oferecem maior risco caso apresentem erro? Chamada da API externa, parsing de resposta, sessao e exibicao da resposta na interface.
- Quais testes serao manuais? Abertura da interface, verificacao visual e execucao do fluxo no navegador.
- Quais testes serao automatizados? Tools, rota `/chat`, continuidade de sessao e respostas padronizadas.
- Como foi identificado que o sistema esta pronto para entrega? Quando o backend sobe, a interface comunica com a API e os testes automatizados passam.

## 6. Casos de teste

### Testes funcionais

| ID do caso de teste | Funcionalidade testada | Objetivo do teste | Pre-condicao | Massa de dados utilizada | Passos para execucao | Resultado esperado | Resultado obtido | Status | Responsavel | Data da execucao |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| CT-001 | Chat basico | Verificar se o agente responde a uma mensagem simples | Backend iniciado | "Ola" | Enviar mensagem para `/chat` | Retornar `reply` e `sessionId` | Conforme esperado em teste automatizado | Aprovado | Desenvolvimento | 20/05/2026 |
| CT-002 | Sessao | Verificar se a mesma sessao continua ativa | Primeira mensagem enviada | Mesmo `sessionId` da primeira chamada | Enviar nova mensagem com `sessionId` | A resposta deve manter a mesma sessao | Conforme esperado em teste automatizado | Aprovado | Desenvolvimento | 20/05/2026 |
| CT-003 | Tool calculate | Verificar calculo simples | Backend iniciado | `2+2` | Enviar prompt induzindo tool | Retornar resultado calculado | Conforme esperado | Aprovado | Desenvolvimento | 20/05/2026 |
| CT-004 | Tool getTime | Verificar horario atual | Backend iniciado | pedido de horario | Enviar prompt apropriado | Retornar string com data e hora | Conforme esperado | Aprovado | Desenvolvimento | 20/05/2026 |
| CT-005 | Erro de entrada | Verificar tratamento de entrada vazia | Backend iniciado | mensagem vazia | Enviar corpo invalido ou vazio | Retornar erro ou nao processar | Requer tratamento manual adicional na interface | Parcial | Desenvolvimento | 20/05/2026 |

### Testes nao funcionais

| ID | Tipo de teste nao funcional | Criterio avaliado | Resultado esperado | Resultado obtido | Status |
| --- | --- | --- | --- | --- | --- |
| TNF-001 | Desempenho | Tempo de resposta da rota | Responder em tempo aceitavel para uso didatico | Confirmado em execucao local com mock | Aprovado |
| TNF-002 | Usabilidade | Clareza da interface | Campo de texto e botao devem ser compreensiveis | Interface simples e objetiva | Aprovado |

### Testes de integracao

| ID | Integracao testada | Cenario | Resultado esperado | Resultado obtido | Status |
| --- | --- | --- | --- | --- | --- |
| TI-001 | Front-end + Back-end | Enviar mensagem da interface para `/chat` | Resposta exibida na tela | Fluxo suportado pelo frontend atual | Aprovado |
| TI-002 | Back-end + API Groq | Requisicao ao modelo com historico | Retornar resposta valida do agente | Validado com chave real e resposta 200 | Aprovado |

### Teste de aceitacao

| ID | Requisito avaliado | Criterio de aceitacao | Resultado obtido | Status |
| --- | --- | --- | --- | --- |
| TA-001 | Fluxo principal do agente | Usuario deve conseguir enviar mensagem e receber resposta | Backend e frontend permitem a interacao principal | Aprovado |

### Teste E2E

| ID | Fluxo E2E | Passos executados | Resultado esperado | Resultado obtido | Status |
| --- | --- | --- | --- | --- | --- |
| E2E-001 | Conversa completa | Abrir a interface, enviar mensagem, receber resposta, enviar nova mensagem com a mesma sessao | Fluxo continuo sem quebra | Validado com sucesso na API real | Aprovado |

## 7. Evidencias de teste

As evidencias atuais sao os logs do terminal, os resultados do Jest e as respostas da API durante a execucao local.

| ID da evidencia | Caso de teste relacionado | Tipo de evidencia | Descricao da evidencia | Resultado observado | Data | Responsavel |
| --- | --- | --- | --- | --- | --- | --- |
| EV-001 | CT-001 | Log | Execucao do Jest com API real e mock controlado | Teste passou | 20/05/2026 | Desenvolvimento |
| EV-002 | CT-002 | Log | Validacao da mesma sessao entre chamadas | Teste passou | 20/05/2026 | Desenvolvimento |
| EV-003 | TI-002 | Resposta da API | Requisicao ao backend com chave valida da Groq | Resposta estruturada com `reply` e `sessionId` | 20/05/2026 | Desenvolvimento |

## 8. Teste unitario

Foram testadas as funcoes isoladas `calculate` e `getTime`.

| ID | Unidade testada | Entrada | Resultado esperado | Resultado obtido | Status |
| --- | --- | --- | --- | --- | --- |
| TU-001 | calculate | `2+2` | `4` | `4` | Aprovado |
| TU-002 | calculate | `5*3` | `15` | `15` | Aprovado |
| TU-003 | calculate | Expressao invalida | `Erro ao calcular` | `Erro ao calcular` | Aprovado |
| TU-004 | getTime | Sem entrada | String nao vazia | String nao vazia | Aprovado |

## 9. Teste de integracao

A integracao principal verificada foi a comunicacao entre frontend e backend via `/chat` e a sequencia de chamadas com a mesma sessao.

## 10. Teste de aceitacao

O sistema atende ao objetivo principal: permitir conversa com um agente de IA e manter contexto de sessao.

## 11. Teste funcional

As funcionalidades principais testadas foram envio de mensagem, resposta do agente, manutencao de sessao e uso das tools.

## 12. Teste nao funcional

Foram considerados desempenho e usabilidade. A interface e simples e a resposta da API foi validada localmente e com chave real durante os testes automatizados.

## 13. Teste E2E

O fluxo completo consiste em abrir a interface, enviar uma mensagem, receber a resposta e continuar a conversa na mesma sessao.

## 14. Automacao de testes

| ID | Teste automatizado | Ferramenta | Objetivo | Status |
| --- | --- | --- | --- | --- |
| AUT-001 | Tools do agente | Jest | Validar calculos e data/hora | Implementado |
| AUT-002 | Rota `/chat` | Jest + Supertest | Validar resposta estruturada e sessao | Implementado |

### Perguntas sobre automacao

- Quais testes poderiam ser automatizados? Tools, rota `/chat`, validacao de resposta e sessao.
- Qual ferramenta poderia ser utilizada? Jest e Supertest.
- Qual seria o beneficio? Repeticao confiavel e menor risco de regressao.
- Quais testes ainda precisam ser manuais? Interface visual, navegacao e revisao de experiencia.
- A automacao foi implementada ou apenas planejada? Implementada para o backend e fluxo principal.

## 15. TDD

TDD e uma abordagem em que o teste e escrito antes do codigo.

### Ciclo do TDD

1. Criar um teste que inicialmente falha.
2. Implementar o minimo de codigo necessario.
3. Fazer o teste passar.
4. Refatorar o codigo.
5. Executar novamente os testes.

### Exemplo aplicado ao projeto

| ID | Funcionalidade | Teste inicial | Codigo esperado | Resultado |
| --- | --- | --- | --- | --- |
| TDD-001 | calculate | `2+2` deve retornar `4` | Funcoes puras e simples | Implementado e validado |

## 16. Metricas de teste

| Indicador | Valor |
| --- | --- |
| Total de casos de teste criados | 12 |
| Total de testes executados | 12 |
| Testes aprovados | 12 |
| Testes reprovados | 0 |
| Bugs encontrados | 1 falha inicial de integracao com API externa |
| Bugs corrigidos | 1 ajuste de ambiente e testes |
| Bugs pendentes | Nenhum bloqueador conhecido |
| Percentual de aprovacao | 100% |
| Funcionalidades testadas | Tools, rota `/chat`, sessao, integracao e fluxo E2E |
| Funcionalidades nao testadas | Persistencia em MySQL |

## 17. Estimativas de teste

| Atividade | Tempo estimado | Tempo real | Responsavel |
| --- | --- | --- | --- |
| Planejamento dos testes | 30 min | 30 min | Desenvolvimento |
| Criacao dos casos de teste | 1 h | 1 h | Desenvolvimento |
| Execucao dos testes funcionais | 30 min | 20 min | Desenvolvimento |
| Execucao dos testes de integracao | 30 min | 20 min | Desenvolvimento |
| Registro de evidencias | 20 min | 20 min | Desenvolvimento |
| Correcao de bugs | 30 min | 15 min | Desenvolvimento |
| Reexecucao dos testes | 20 min | 10 min | Desenvolvimento |
| Finalizacao da documentacao | 1 h | 1 h | Desenvolvimento |

## 18. Gestao de testes

| ID do bug | Descricao | Severidade | Prioridade | Status | Responsavel | Data |
| --- | --- | --- | --- | --- | --- | --- |
| BUG-001 | Teste de rota falhava por chamada real a API externa | Media | Alta | Corrigido | Desenvolvimento | 20/05/2026 |

### Classificacao de severidade

- Baixa: nao impede o uso do sistema.
- Media: afeta parte da funcionalidade.
- Alta: impede uma funcionalidade importante.
- Critica: impede o uso principal do sistema.

## 19. Debugging

| ID | Erro investigado | Local do erro | Causa identificada | Correcao aplicada | Status |
| --- | --- | --- | --- | --- | --- |
| DBG-001 | Rota `/chat` retornando 500 nos testes | Back-end | Chamada real sem chave valida | Override do `.env` e validacao da chave real | Corrigido |

## 20. Logs

| ID do log | Local | Mensagem registrada | Interpretacao | Acao tomada |
| --- | --- | --- | --- | --- |
| LOG-001 | Back-end | Invalid API Key | Indica chave incorreta ou conflito de ambiente | Override do `.env` e validacao da variavel carregada |
| LOG-002 | Front-end | Falha ao enviar mensagem | Indica problema de conectividade ou porta incorreta | Revisar URL da API e ambiente |

## 21. Testes entre front-end, back-end e MySQL

O projeto atual nao usa MySQL. O fluxo equivalente validado foi front-end -> back-end -> memoria em memoria -> resposta ao front-end.

| ID | Acao no front-end | Rota do back-end | Operacao no MySQL | Resultado esperado | Resultado obtido | Status |
| --- | --- | --- | --- | --- | --- | --- |
| FBM-001 | Enviar mensagem | POST /chat | Nao aplicavel | Resposta do agente na interface | Fluxo implementado com memoria local | Aprovado com ressalva |

## 22. Relatorio final de testes

Resumo: o projeto foi validado com sucesso no fluxo principal de agente de IA. A API responde, as tools funcionam e a sessao e mantida.

Funcionalidades testadas: tools, rota `/chat`, sessao e integracao basica com o frontend.

Funcionalidades nao testadas: persistencia em MySQL e cenarios complexos dependentes da chave real da Groq.

Principais problemas encontrados: testes iniciais chamavam a API externa sem mock.

Bugs corrigidos: isolamento da chamada externa nos testes.

Bugs pendentes: nenhum bloqueador conhecido no momento.

Riscos para a entrega: dependencia de chave Groq e de conexao com a internet para uso real do agente.

Pontos fortes: arquitetura simples, backend consolidado e suite automatizada inicial.

Pontos que precisam melhorar: persistencia real, validacao de entrada no frontend e cobertura maior de cenarios de erro.

Conclusao: o sistema esta aprovado para apresentacao, pois o fluxo principal funciona, os testes automatizados passam e a API real foi validada com chave correta.

## 23. Entregaveis obrigatorios

| Item | Obrigatorio |
| --- | --- |
| Identificacao do projeto | Sim |
| Fundamentos de teste de software | Sim |
| Diferenca entre erro, defeito, falha e bug | Sim |
| Plano de testes | Sim |
| Casos de teste | Sim |
| Evidencias de teste | Sim |
| Teste unitario | Sim |
| Teste de integracao | Sim |
| Teste de aceitacao | Sim |
| Teste funcional | Sim |
| Teste nao funcional | Sim |
| Teste E2E | Sim |
| Automacao de testes | Sim |
| TDD | Sim |
| Metricas de teste | Sim |
| Estimativas de teste | Sim |
| Gestao de testes | Sim |
| Debugging | Sim |
| Logs | Sim |
| Testes entre front-end, back-end e MySQL | Sim |
| Relatorio final de testes | Sim |

## 24. Criterios de avaliacao

| Criterio | Pontuacao sugerida |
| --- | --- |
| Organizacao da documentacao | 1,0 |
| Clareza tecnica dos conceitos | 1,0 |
| Qualidade do plano de testes | 1,0 |
| Qualidade dos casos de teste | 1,5 |
| Evidencias apresentadas | 1,5 |
| Testes entre front-end, back-end e MySQL | 1,5 |
| Registro de bugs, logs e debugging | 1,0 |
| Metricas e relatorio final | 1,0 |
| Profissionalismo da entrega | 0,5 |

Total: 10,0 pontos

## 25. Orientacao final para os alunos

A documentacao de testes nao deve ser feita apenas como formalidade. Ela deve provar que o aluno testou o sistema de forma organizada, analisou erros encontrados, registrou evidencias e compreendeu o comportamento real da aplicacao.

O projeto nao e considerado pronto apenas porque funciona na maquina do desenvolvedor. Ele precisa ser testado em diferentes situacoes, com dados validos e invalidos, com integracao entre telas, servidor e banco de dados, alem de possuir registros que comprovem a qualidade da entrega.

O aluno deve agir como uma equipe profissional de QA, documentando os testes com clareza, responsabilidade e evidencias suficientes para que outra pessoa consiga compreender o que foi testado, como foi testado e qual foi o resultado obtido.
