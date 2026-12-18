export const id = 319;
export const ids = [319];
export const modules = {
  41157: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      rasterNametag: () => Ye
    });
    var Me = Ne(41166),
      qe = Ne(41175),
      ye = Ne(41278);
    async function Ye(ee) {
      var Pe;
      await ye.k.load();
      const Ne = {
          name: ee.name,
          info: null,
          colour: null !== (Pe = ee.nameColour) && void 0 !== Pe ? Pe : "default",
          ranks: ee.ranks,
          effects: [],
          health: null,
          sl: null,
          hideNameSeed: null,
          player: !ee.isYou && void 0 === ee.relation
        },
        Ye = document.createElement("canvas");
      Ye.getContext("2d", {
        willReadFrequently: !0
      });
      const [te, le] = (0, qe.c)((0, qe.f)(Me.b.Nametag, Ne), Ye, !0);
      return 0 === te || 0 === le ? null : {
        src: Ye.toDataURL("image/png"),
        width: te,
        height: le
      }
    }
  },
  41183: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Pe).getContext("2d", Ne);
      const Me = document.createElement("canvas");
      return Me.width = ee, Me.height = Pe, Me.getContext("2d", Ne)
    }

    function qe(ee, Pe) {
      return ee.getContext("2d", Pe)
    }
    Ne.d(Pe, {
      e: () => qe,
      h: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);