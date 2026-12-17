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
- `index.html`: protótipo visual, dados de exemplo, sem comunicação com o relógio.
- `diagnostico.html` + `js/diagnostico.js`: conecta e lista serviços e características (somente leitura). Lê também fabricante/modelo/firmware (0x180a) e desconecta ao terminar. **Ainda não testado no relógio.**
- `docs/protocolo.md`: modelo para registrar o resultado da etapa 1 (ainda vazio).
- Protocolo do MS12: **desconhecido**.

## Etapas
1. [ ] Rodar o diagnóstico no Bluefy e salvar o resultado em `docs/protocolo.md`. Conferir os UUIDs também no nRF Connect.
2. [ ] Capturar o tráfego do XOfit (Android com log HCI, ou perfil de log Bluetooth da Apple no iPhone).
3. [ ] Decodificar comandos: hora, notificação, procurar relógio, alarmes.
4. [ ] Criar `js/ms12.js` com os comandos e ligar à interface.
5. [ ] Mostradores (por último; é o mais difícil).

## Regras
- Não enviar escrita ao relógio com comando não confirmado em captura. Nunca mexer em serviços de atualização de firmware (OTA/DFU).
- Web Bluetooth só enxerga serviços declarados em `optionalServices`: ao achar um UUID novo no nRF Connect, adicionar à lista.
- Marcar na tela o que é dado de exemplo.
