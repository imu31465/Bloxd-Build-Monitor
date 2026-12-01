export const id = 131;
export const ids = [131];
export const modules = {
  6149: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Ee
    });
    var Be = Pe(1363),
      fe = Pe(1754);
    async function Ee(ee, Me) {
      try {
        return await fe.e.getGame(ee, Me, !0)
      } catch (Pe) {
        if ((0, fe.g)(Pe)) throw Pe;
        return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
      }
    }
    async function Ne(ee) {
      const Me = await fetch(`${Be.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Me.status || 403 === Me.status) return null;
      if (!Me.ok) throw new Error(`Failed to download the texture pack (${Me.status})`);
      return await Me.json()
    }
  },
  43853: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      gamePackSource: () => fe
    });
    var Be = Pe(6149);

    function fe(ee) {
      return {
        packKey: async Me => (await (0, Be.h)(ee, Me)).customTexturePackKey,
        fetchPack: Be.d
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);