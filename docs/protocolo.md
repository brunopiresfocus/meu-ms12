# Protocolo do MS12

Preencher com o resultado de `diagnostico.html` (Bluefy) e conferir no nRF Connect.

## Identificação
| Item | Valor |
|---|---|
| Nome Bluetooth | |
| Fabricante / Modelo | |
| Firmware / Hardware | |
| Data do teste | |

## Resultado do diagnóstico (Bluefy)
```
(colar aqui o texto do botão "Copiar resultado")
```

## Conferência no nRF Connect
Listar serviços que aparecem no nRF Connect e **não** apareceram no Bluefy (devem entrar em `optionalServices` em `js/diagnostico.js`).

| Serviço | Característica | Propriedades | Observação |
|---|---|---|---|
| | | | |

## Candidatos a canal de comandos
Par provável: uma característica com `write`/`writeWithoutResponse` e outra com `notify` no mesmo serviço. Não marcar serviços de atualização de firmware (OTA/DFU).

| Serviço | Escrita | Notificação | Status |
|---|---|---|---|
| | | | não confirmado |
