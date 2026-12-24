// Tes logika kantor: node scripts/test.mjs
import assert from 'node:assert/strict';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { runnerImport } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const O = (await runnerImport(path.join(root, 'src/office.ts'), { root, configFile: false, cacheDir: path.join(os.tmpdir(), 'kantor-vite'), logLevel: 'error' })).module;

let n = 0;
const t = (name, fn) => {
  fn();
  n++;
};
t('jadwal pagi, laporan, belajar, libur', () => {
  assert.equal(O.agentDoing('greenbean', 1, '07:32').label, 'cek stok green bean…');
  assert.equal(O.agentDoing('roaster', 1, '07:45').label, 'roasting batch pagi…');
  assert.equal(O.agentDoing('wifi', 1, '07:34').activity, 'kerja');
  assert.equal(O.agentDoing('web', 1, '07:40').label, 'cek web toko…');
  assert.equal(O.agentDoing('hr', 1, '15:50').activity, 'laporan');
  assert.equal(O.agentDoing('kasir', 6, '21:00').activity, 'belajar');
  assert.equal(O.agentDoing('ceo', 1, '10:00').activity, 'siaga');
  assert.equal(O.agentDoing('ceo', 1, '23:00').activity, 'pulang');
  assert.equal(O.agentDoing('barista', 6, '07:45').activity, 'pulang');
  assert.equal(O.agentDoing('barista', 6, '07:45', true).activity, 'kerja');
});
t('timelapse tiga babak, berulang', () => {
  assert.equal(O.LAPSE_SECONDS, 30);
  assert.equal(O.lapseAt(0).time, '07:28');
  assert.equal(O.lapseAt(16).act, 1);
  assert.equal(O.lapseAt(30).time, '07:28');
});
t('agen santai pergi dan kembali', () => {
  const seen = new Set();
  for (let x = 0; x < 192; x += 0.5) seen.add(O.idleAt('ceo', x).spot);
  assert.ok(seen.has('meja') && seen.size >= 3);
});
t('agen santai tidak berebut titik', () => {
  const keys = O.officeDesks(1, '10:00').map((d) => d.desk.key);
  for (let x = 0; x < 192; x += 0.25) {
    const spots = keys.map((k) => O.idleAt(k, x).spot).filter((s) => s !== 'meja');
    assert.equal(new Set(spots).size, spots.length);
  }
});
t('meja dan Mission Board', () => {
  const desks = O.officeDesks(1, '10:00');
  assert.equal(desks.length, 12);
  assert.ok(desks.every((d) => d.bubble && !d.bubble.endsWith('…')));
  for (const r of ['manajemen', 'penjualan', 'produk', 'it']) assert.equal(desks.filter((d) => d.desk.room === r).length, 3);
  assert.equal(new Set(desks.map((d) => `${d.desk.x},${d.desk.z}`)).size, 12);
  assert.equal(new Set(desks.map((d) => d.desk.color)).size, 4);
  const board = O.missionBoard(desks);
  assert.equal(board.items.length, 4);
  assert.ok(board.metrics.length <= 4);
  assert.ok(desks.flatMap((d) => d.urgent).length <= 2);
});
t('parameter URL', () => {
  assert.deepEqual(O.params(new URLSearchParams('timelapse=1&rekam=1&jam=08.10')), { lapse: true, rec: true, time: '08:10', alwaysWork: true });
});
const G = (await runnerImport(path.join(root, 'src/gaya/daftar.ts'), { root, configFile: false, cacheDir: path.join(os.tmpdir(), 'kantor-vite'), logLevel: 'error' })).module;
t('16 gaya + asli, urutan pilihan gaya', () => {
  assert.equal(G.DAFTAR_GAYA.length, 17);
  assert.equal(new Set(G.DAFTAR_GAYA.map((g) => g.id)).size, 17);
  assert.equal(G.DAFTAR_GAYA.filter((g) => g.jenis === 'paduan').length, 9);
  assert.equal(G.gayaAwal('clay', 'voxel', 'asli'), 'clay');
  assert.equal(G.gayaAwal('ngawur', 'voxel', 'asli'), 'voxel');
  assert.equal(G.gayaAwal(null, null, 'taman'), 'taman');
  assert.equal(G.gayaAwal(null, 'x', 'y'), 'asli');
  assert.equal(G.cariGaya('ngawur').id, 'asli');
});
console.log(`${n} tes lulus`);
