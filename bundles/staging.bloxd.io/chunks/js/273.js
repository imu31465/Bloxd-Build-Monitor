export const id = 273;
export const ids = [273];
export const modules = {
  39513: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      rasterNametag: () => SP
    });
    var AP = RP(39520),
      fP = RP(39524),
      sP = RP(39608);
    async function SP(PP) {
      var JP;
      await sP.l.load();
      const RP = {
          name: PP.name,
          info: null,
          colour: null !== (JP = PP.nameColour) && void 0 !== JP ? JP : "default",
          ranks: PP.ranks,
          effects: [],
          health: null,
          qS: null,
          hideNameSeed: null,
          player: !PP.isYou && void 0 === PP.relation
        },
        SP = document.createElement("canvas");
      SP.getContext("2d", {
        willReadFrequently: !0
      });
      const [GP, lP] = (0, fP.d)((0, fP.f)(AP.e.Nametag, RP), SP, !0);
      return 0 === GP || 0 === lP ? null : {
        src: SP.toDataURL("image/png"),
        width: GP,
        height: lP
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);