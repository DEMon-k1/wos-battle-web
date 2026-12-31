import createEngine from './engine.mjs';

let engine;
self.onmessage = async ({ data: { wire, level } }) => {
  try {
    engine ??= createEngine();
    const module = await engine;
    const result = module.ccall('wos_battle', 'string', ['string', 'number'], [wire, level]);
    if (!result) throw new Error('試算条件が正しくありません。');
    self.postMessage({ result: JSON.parse(result) });
  } catch (error) {
    self.postMessage({ error: error.message || '計算を完了できませんでした。' });
  }
};
