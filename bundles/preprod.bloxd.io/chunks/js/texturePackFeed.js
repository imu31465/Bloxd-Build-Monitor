export const id = 71;
export const ids = [71];
export const modules = {
  56386: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      startPageTexturePackFeed: () => IV
    });
    var tV = PV(1351),
      pV = PV(42),
      fV = PV(56378);

    function IV(VV, XV) {
      const PV = new fV.e({
        store: pV.i,
        warn: VV,
        oneShot: XV,
        fetchLatest: async VV => {
          const XV = await fetch(`${tV.clientSideServerUrls.texturePackUrl}/${VV}.json`, {
            cache: "reload"
          });
          if (!XV.ok) throw new Error(`fetching texture pack ${VV} answered HTTP ${XV.status}`);
          return await XV.json()
        }
      });
      return (0, fV.i)(PV), PV
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);