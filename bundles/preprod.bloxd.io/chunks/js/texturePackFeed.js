export const id = 71;
export const ids = [71];
export const modules = {
  56056: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      startPageTexturePackFeed: () => WF
    });
    var HF = pF(1324),
      oF = pF(29),
      vF = pF(56041);

    function WF(FF, jF) {
      const pF = new vF.e({
        store: oF.f,
        warn: FF,
        oneShot: jF,
        fetchLatest: async FF => {
          const jF = await fetch(`${HF.clientSideServerUrls.texturePackUrl}/${FF}.json`, {
            cache: "reload"
          });
          if (!jF.ok) throw new Error(`fetching texture pack ${FF} answered HTTP ${jF.status}`);
          return await jF.json()
        }
      });
      return (0, vF.i)(pF), pF
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);