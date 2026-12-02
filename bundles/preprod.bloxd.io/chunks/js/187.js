export const id = 187;
export const ids = [187];
export const modules = {
  10725: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => IV
    });
    var tV = PV(207);
    class pV {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(VV) || this.marks.set(VV, XV)
      }
      marked() {
        return tV.S.flatMap((VV => {
          var XV;
          const PV = null !== (XV = this.marks.get(VV)) && void 0 !== XV ? XV : fV.marks.get(VV);
          return void 0 === PV ? [] : [
            [VV, PV]
          ]
        }))
      }
    }
    const fV = new pV;

    function IV(VV) {
      fV.mark(VV)
    }
  },
  10719: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      importClientLoad: () => cV,
      loadWasmPlay: () => LV,
      loadWasmPlayAhead: () => TV,
      loadWasmPreviews: () => wV
    });
    var tV = PV(4986),
      pV = PV(3369),
      fV = PV(2625),
      IV = PV(5986),
      SV = PV(5337),
      gV = PV(6015),
      jV = PV(10725);
    let ZV = null;

    function cV() {
      return Promise.all([PV.e(95), PV.e(112), PV.e(138), PV.e(256), PV.e(157), PV.e(156), PV.e(262), PV.e(75)]).then((() => PV(43972)))
    }

    function bV() {
      return Promise.all([PV.e(92), PV.e(95), PV.e(112), PV.e(138), PV.e(256), PV.e(157), PV.e(156), PV.e(235), PV.e(183), PV.e(258), PV.e(110), PV.e(245), PV.e(262), PV.e(80)]).then((() => PV(43993)))
    }

    function kV() {
      Promise.all([PV.e(89), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(112), PV.e(109), PV.e(322), PV.e(222), PV.e(295), PV.e(260), PV.e(245), PV.e(58)]).then((() => PV(44113))).catch((() => {}))
    }

    function LV() {
      return IV.d.cancelDownloadForJoin(), (0, SV.b)(), (0, pV.d)(), (0, gV.f)(), (0, fV.h)(), kV(), cV().then((VV => {
        let {
          startJoinLoad: XV
        } = VV;
        XV()
      }), (() => {})), ZV ??= bV().then((VV => ((0, jV.e)("phase_chunk"), VV.startWasmPlay(), (0, jV.e)("phase_start"), VV.followPageUiPack((VV => {
        tV.e.showGamePack(VV)
      })), VV)), (VV => {
        throw ZV = null, VV
      })), ZV
    }

    function TV() {
      return kV(), PV.e(131).then((() => PV(44150))).catch((() => {})), bV().then((() => {
        (0, jV.e)("phase_chunk")
      }))
    }

    function wV() {
      return bV().then((VV => {
        VV.startWasmPreviews(), VV.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);