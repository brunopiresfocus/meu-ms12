// Comunicação com o MS12. Por enquanto só o serviço padrão de bateria (0x180f):
// o canal 0xff00 fica intocado até o formato dos comandos ser confirmado em captura.
const MS12 = {
  async conectar(aoMudarBateria, aoDesconectar) {
    // shortcut: aceita qualquer aparelho na lista; filtrar por nome ("Jiditech") se a lista ficar confusa.
    const dev = await navigator.bluetooth.requestDevice({ acceptAllDevices: true, optionalServices: [0x180f] });
    dev.addEventListener('gattserverdisconnected', aoDesconectar);
    const gatt = await dev.gatt.connect();
    const bat = await (await gatt.getPrimaryService(0x180f)).getCharacteristic(0x2a19);
    bat.addEventListener('characteristicvaluechanged', (e) => aoMudarBateria(e.target.value.getUint8(0)));
    aoMudarBateria((await bat.readValue()).getUint8(0));
    try {
      await bat.startNotifications(); // avisos padrão do Bluetooth quando a carga muda
    } catch {
      // sem avisos: fica o valor lido na conexão
    }
    return dev;
  },
};
