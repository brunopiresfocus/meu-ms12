// Somente leitura: nenhuma escrita é enviada ao relógio.
const SERVICOS = [
  0x1800, 0x1801, 0x180a, 0x180d, 0x180f, 0x1805,
  0xfee0, 0xfee7, 0xffe0, 0xfff0, 0xfee9, 0xff00, 0xfeea,
  0xae00, 0xae30, // comuns em relógios com chip JieLi
  '6e400001-b5a3-f393-e0a9-e50e24dcca9e', // UART Nordic
];
// Textos do serviço 0x180a (informações do dispositivo) que ajudam a identificar o protocolo.
const TEXTOS = { '2a29': 'Fabricante', '2a24': 'Modelo', '2a25': 'Série', '2a26': 'Firmware', '2a27': 'Hardware', '2a28': 'Software' };
const saida = document.getElementById('log');
const log = (t) => (saida.textContent += t + '\n');
// Texto legível, ou hexadecimal quando o valor é binário.
const legivel = (dv) => {
  const bytes = new Uint8Array(dv.buffer, dv.byteOffset, dv.byteLength);
  const texto = new TextDecoder().decode(bytes);
  return /^[\x20-\x7e -ÿ]*$/.test(texto)
    ? texto
    : 'hex ' + [...bytes].map((b) => b.toString(16).padStart(2, '0')).join(' ');
};

document.getElementById('conectar').onclick = async () => {
  saida.textContent = '';
  if (!navigator.bluetooth) return log('Sem Web Bluetooth. Abra no Bluefy.');
  let dev;
  try {
    dev = await navigator.bluetooth.requestDevice({
      acceptAllDevices: true,
      optionalServices: SERVICOS,
    });
    log('Dispositivo: ' + (dev.name || 'sem nome') + '\nData: ' + new Date().toLocaleString('pt-BR'));
    const gatt = await dev.gatt.connect();
    for (const s of await gatt.getPrimaryServices()) {
      log('\nServiço ' + s.uuid);
      try {
        for (const c of await s.getCharacteristics()) {
          const p = ['read', 'write', 'writeWithoutResponse', 'notify', 'indicate']
            .filter((k) => c.properties[k]);
          log('  ' + c.uuid + ' [' + p.join(', ') + ']');
          const curto = c.uuid.slice(4, 8);
          if (curto === '2a19') {
            log('    Bateria: ' + (await c.readValue()).getUint8(0) + '%');
          } else if (TEXTOS[curto] && c.properties.read) {
            log('    ' + TEXTOS[curto] + ': ' + legivel(await c.readValue()));
          }
        }
      } catch (e) {
        log('  Erro neste serviço: ' + e.message); // segue para o próximo
      }
    }
    log('\nFim. Serviço que não apareceu aqui: confira no nRF Connect.');
  } catch (e) {
    log('Erro: ' + e.message);
  } finally {
    if (dev && dev.gatt.connected) dev.gatt.disconnect(); // libera o relógio para o XOfit
  }
};

document.getElementById('copiar').onclick = () =>
  navigator.clipboard.writeText(saida.textContent).then(
    () => alert('Resultado copiado.'),
    () => {
      // Sem área de transferência: seleciona o texto para copiar à mão.
      getSelection().selectAllChildren(saida);
      alert('Copie o texto selecionado manualmente.');
    },
  );
