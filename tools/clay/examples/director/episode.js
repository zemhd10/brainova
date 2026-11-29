export const EP = {
  title: 'uji sutradara',
  shots: [
    { at: 'a', loc: 'warung', light: 'night', cam: { type: 'wide' }, cast: { ningsih: { at: 'warung.counter', expr: 'smile', arms: 'front' } } },
    { at: 'b', loc: 'warung', cam: { type: 'two', on: ['bimo', 'ningsih'] }, inherit: true, cast: { bimo: { at: 'warung.buyer', expr: 'smile', enter: { from: 'warung.road', by: 'walk', dur: 30 } } } },
    { at: 'c', loc: 'rumah', cam: { type: 'mcu', on: 'wiryo', side: 'right' }, cast: { wiryo: { at: 'rumah.door', expr: 'smile', arms: 'belly' } } },
    { at: 'd', loc: 'rumah', cam: { type: 'insert', on: 'door' }, inherit: true, world: { door: [0, 1] } },
    { at: 'e', loc: 'beringin', light: 'dark', cam: { type: 'wide' }, cast: { poci: { at: 'beringin.front', expr: 'grin' }, kunti: { at: 'beringin.left', arms: 'reach' }, gendu: { at: 'beringin.under' }, ucil: { at: 'beringin.right', hold: 'gorengan', expr: 'grin' } } },
    { at: 'f', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'kunti' }, inherit: true },
    { at: 'g', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'gendu' }, inherit: true },
    { at: 'h', loc: 'beringin', light: 'dark', cam: { type: 'cu', on: 'ucil', side: 'left' }, inherit: true },
    { at: 'i', loc: 'pos', cam: { type: 'medium', on: 'bimo' }, cast: { bimo: { at: 'pos.front2', expr: 'shock', arms: 'up', enter: { from: 'gang.far', by: 'run', dur: 40 } } }, fx: [{ type: 'pop', text: '!', at: 'i', near: 'bimo', size: 500, dy: 0.45 }] },
  ],
};
