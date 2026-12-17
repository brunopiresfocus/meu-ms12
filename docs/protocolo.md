# Protocolo do MS12

Resultado de `diagnostico.html`. Conferir também no nRF Connect.

## Identificação
| Item | Valor |
|---|---|
| Nome Bluetooth | Jiditech |
| Fabricante / Modelo | não informado (sem 0x2a29 / 0x2a24) |
| Firmware / Hardware | 10000 / 10000 |
| Software (0x2a28) | binário, ainda não decodificado (diagnóstico agora mostra em hex) |
| Data do teste | 17/12/2026 16:00, PC (Edge/Chrome), Bluetooth do iPhone desligado |

## Resultado do diagnóstico
```
Dispositivo: Jiditech
Data: 17/12/2026, 16:00:15

Serviço 0000ff00-0000-1000-8000-00805f9b34fb
  0000ff01-0000-1000-8000-00805f9b34fb [read, notify]
  0000ff02-0000-1000-8000-00805f9b34fb [write, writeWithoutResponse]

Serviço 0000180a-0000-1000-8000-00805f9b34fb
  00002a26-0000-1000-8000-00805f9b34fb [read]
    Firmware: 10000
  00002a27-0000-1000-8000-00805f9b34fb [read]
    Hardware: 10000
  00002a28-0000-1000-8000-00805f9b34fb [read]
    Software: (binário ilegível como texto)

Serviço 0000180f-0000-1000-8000-00805f9b34fb
  00002a19-0000-1000-8000-00805f9b34fb [read, notify]
    Bateria: 22%

Fim. Serviço que não apareceu aqui: confira no nRF Connect.
```
Observações:
- Bateria padrão (0x180f / 0x2a19, read + notify): pode ser usada no app sem engenharia reversa.
- No iPhone o relógio não apareceu no Bluefy: o iPhone mantém a conexão com o relógio mesmo com o XOfit fechado. Para testar no iPhone, é preciso soltar essa conexão antes.

## Conferência no nRF Connect
Pendente. Listar serviços que aparecem no nRF Connect e **não** apareceram acima (devem entrar em `optionalServices` em `js/diagnostico.js`).

| Serviço | Característica | Propriedades | Observação |
|---|---|---|---|
| | | | |

## Candidatos a canal de comandos
| Serviço | Escrita | Notificação | Status |
|---|---|---|---|
| 0xff00 | 0xff02 (write, writeWithoutResponse) | 0xff01 (read, notify) | provável canal do XOfit; **não confirmado em captura** |

Nenhum serviço de atualização de firmware (OTA/DFU) apareceu. Próximo passo: capturar o tráfego do XOfit (etapa 2) para descobrir o formato dos pacotes enviados em 0xff02.
