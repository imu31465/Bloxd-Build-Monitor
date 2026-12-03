export const id = 192;
export const ids = [192];
export const modules = {
  10974: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      f: () => pU
    });
    var tU = FU(209);
    class aU {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, uU)
      }
      marked() {
        return tU.R.flatMap((UU => {
          var uU;
          const FU = null !== (uU = this.marks.get(UU)) && void 0 !== uU ? uU : gU.marks.get(UU);
          return void 0 === FU ? [] : [
            [UU, FU]
          ]
        }))
      }
    }
    const gU = new aU;

    function pU(UU) {
      gU.mark(UU)
    }
  },
  10969: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      importClientLoad: () => oU,
      loadWasmPlay: () => xU,
      loadWasmPlayAhead: () => LU,
      loadWasmPreviews: () => eU
    });
    var tU = FU(5144),
      aU = FU(3472),
      gU = FU(2756),
      pU = FU(6175),
      nU = FU(5548),
      NU = FU(6205),
      dU = FU(10974);
    let AU = null;

    function oU() {
      return Promise.all([FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(271), FU.e(78)]).then((() => FU(44477)))
    }

    function WU() {
      return Promise.all([FU.e(95), FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(241), FU.e(188), FU.e(268), FU.e(114), FU.e(255), FU.e(271), FU.e(83)]).then((() => FU(44511)))
    }

    function KU() {
      Promise.all([FU.e(92), FU.e(96), FU.e(93), FU.e(97), FU.e(94), FU.e(95), FU.e(116), FU.e(113), FU.e(334), FU.e(335), FU.e(226), FU.e(307), FU.e(255), FU.e(60)]).then((() => FU(44653))).catch((() => {}))
    }

    function xU() {
      return pU.e.cancelDownloadForJoin(), (0, nU.e)(), (0, aU.e)(), (0, NU.g)(), (0, gU.h)(), KU(), oU().then((UU => {
        let {
          startJoinLoad: uU
        } = UU;
        uU()
      }), (() => {})), AU ??= WU().then((UU => ((0, dU.f)("phase_chunk"), UU.startWasmPlay(), (0, dU.f)("phase_start"), UU.followPageUiPack((UU => {
        tU.e.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function LU() {
      return KU(), FU.e(135).then((() => FU(44686))).catch((() => {})), WU().then((() => {
        (0, dU.f)("phase_chunk")
      }))
    }

    function eU() {
      return WU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);