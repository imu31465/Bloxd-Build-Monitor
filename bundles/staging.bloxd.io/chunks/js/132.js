export const id = 132;
export const ids = [132];
export const modules = {
  5917: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(1215);
    async function qt(tt) {
      const jt = await fetch(`${dt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jt.status || 403 === jt.status) return null;
      if (!jt.ok) throw new Error(`Failed to download the texture pack (${jt.status})`);
      return await jt.json()
    }
  },
  42875: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      gamePackSource: () => Kt
    });
    var dt = bt(5917),
      qt = bt(1590);

    function Kt(tt) {
      return {
        packKey: async jt => (await qt.c.getGame(tt, jt, !0)).customTexturePackKey,
        fetchPack: dt.e
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);