# Meu MS12

App web para controlar o relógio **jiditech MS12** no iPhone, substituindo aos poucos a interface do XOfit.

## Contexto e restrições
| Item | Definição |
|---|---|
| Relógio | jiditech MS12 (app original: XOfit) |
| Celular | iPhone, navegador **Bluefy** (Web Bluetooth) |
| Computador | Sem Mac; não usar Xcode nem código nativo iOS |
| Stack | HTML, CSS e JavaScript puros, sem build |
| Hospedagem | Estática com HTTPS (ex.: GitHub Pages) |
| Idioma | Português do Brasil |

## Visual
Estilo de app de ajustes de relógio: fundo escuro, galeria de mostradores, listas agrupadas e abas inferiores. Identidade própria: não copiar ícones, mostradores ou marcas da Apple.

## Estado atual
- `index.html`: protótipo visual com botão Conectar; **só a bateria é real** (via `js/ms12.js`, serviço padrão 0x180f; testado no relógio pelo PC em 17/12/2026), o resto é exemplo.
- `js/ms12.js`: comunicação com o relógio. Hoje só bateria; o canal 0xff00 não é usado.
- `diagnostico.html` + `js/diagnostico.js`: conecta e lista serviços e características (somente leitura). Lê também fabricante/modelo/firmware (0x180a), mostra binário em hex e desconecta ao terminar. Testado no PC (Edge/Chrome) em 17/12/2026; no iPhone o relógio não aparece no Bluefy enquanto o iPhone segura a conexão.
- Publicado em https://brunopiresfocus.github.io/meu-ms12/ (repositório público brunopiresfocus/meu-ms12, Pages no branch `main`).
- Protocolo do MS12: canal provável **0xff00** (escrita 0xff02, notificação 0xff01), **não confirmado**. Ver `docs/protocolo.md`.

## Etapas
1. [~] Rodar o diagnóstico e salvar o resultado em `docs/protocolo.md` (feito no PC). Falta conferir os UUIDs no nRF Connect.
2. [ ] Capturar o tráfego do XOfit (Android com log HCI, ou perfil de log Bluetooth da Apple no iPhone).
3. [ ] Decodificar comandos: hora, notificação, procurar relógio, alarmes.
4. [ ] Criar `js/ms12.js` com os comandos e ligar à interface.
5. [ ] Mostradores (por último; é o mais difícil).

## Regras
- Não enviar escrita ao relógio com comando não confirmado em captura. Nunca mexer em serviços de atualização de firmware (OTA/DFU).
- Web Bluetooth só enxerga serviços declarados em `optionalServices`: ao achar um UUID novo no nRF Connect, adicionar à lista.
- Marcar na tela o que é dado de exemplo.
