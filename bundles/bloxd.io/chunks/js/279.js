export const id = 279;
export const ids = [279];
export const modules = {
  39767: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      rasterNametag: () => uN
    });
    var tN = eN(39770),
      ON = eN(39772),
      VN = eN(39880);
    async function uN(NN) {
      var nN;
      await VN.m.load();
      const eN = {
          name: NN.name,
          info: null,
          colour: null !== (nN = NN.nameColour) && void 0 !== nN ? nN : "default",
          ranks: NN.ranks,
          effects: [],
          health: null,
          Uu: null,
          hideNameSeed: null,
          player: !NN.isYou && void 0 === NN.relation
        },
        uN = document.createElement("canvas");
      uN.getContext("2d", {
        willReadFrequently: !0
      });
      const [KN, HN] = (0, ON.c)((0, ON.g)(tN.b.Nametag, eN), uN, !0);
      return 0 === KN || 0 === HN ? null : {
        src: uN.toDataURL("image/png"),
        width: KN,
        height: HN
      }
    }
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);