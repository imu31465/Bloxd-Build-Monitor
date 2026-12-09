export const id = 140;
export const ids = [140];
export const modules = {
  7041: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      i: () => ae
    });
    var le = je(1426),
      Me = je(1837);
    async function ae(ee, Qe) {
      try {
        return await Me.b.getGame(ee, Qe, !0)
      } catch (je) {
        if ((0, Me.d)(je)) throw je;
        return console.error("Failed to get game, asking again", je), await Me.b.getGame(ee, Qe, !0)
      }
    }
    async function Re(ee) {
      const Qe = await fetch(`${le.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qe.status || 403 === Qe.status) return null;
      if (!Qe.ok) throw new Error(`Failed to download the texture pack (${Qe.status})`);
      return await Qe.json()
    }
  },
  45324: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      gamePackSource: () => Me
    });
    var le = je(7041);

    function Me(ee) {
      return {
        packKey: async Qe => (await (0, le.i)(ee, Qe)).customTexturePackKey,
        fetchPack: le.e
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);