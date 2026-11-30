export const id = 127;
export const ids = [127];
export const modules = {
  6116: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(1272);
    async function ws(ss) {
      const Qs = await fetch(`${Ts.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qs.status || 403 === Qs.status) return null;
      if (!Qs.ok) throw new Error(`Failed to download the texture pack (${Qs.status})`);
      return await Qs.json()
    }
  },
  43269: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      gamePackSource: () => Ds
    });
    var Ts = fs(6116),
      ws = fs(1653);

    function Ds(ss) {
      return {
        packKey: async Qs => (await ws.c.getGame(ss, Qs, !0)).customTexturePackKey,
        fetchPack: Ts.c
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);