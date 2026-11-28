export const id = 186;
export const ids = [186];
export const modules = {
  10266: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      e: () => WJ
    });
    var eJ = cJ(171);
    class sJ {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(JJ) || this.marks.set(JJ, ZJ)
      }
      marked() {
        return eJ.M.flatMap((JJ => {
          var ZJ;
          const cJ = null !== (ZJ = this.marks.get(JJ)) && void 0 !== ZJ ? ZJ : nJ.marks.get(JJ);
          return void 0 === cJ ? [] : [
            [JJ, cJ]
          ]
        }))
      }
    }
    const nJ = new sJ;

    function WJ(JJ) {
      nJ.mark(JJ)
    }
  },
  10258: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      importClientLoad: () => hJ,
      loadWasmPlay: () => CJ,
      loadWasmPlayAhead: () => tJ,
      loadWasmPreviews: () => gJ
    });
    var eJ = cJ(4468),
      sJ = cJ(3260),
      nJ = cJ(2315),
      WJ = cJ(5469),
      PJ = cJ(4847),
      xJ = cJ(5487),
      FJ = cJ(10266);
    let iJ = null;

    function hJ() {
      return Promise.all([cJ.e(91), cJ.e(105), cJ.e(241), cJ.e(158), cJ.e(245), cJ.e(161), cJ.e(256), cJ.e(71)]).then((() => cJ(42647)))
    }

    function SJ() {
      return Promise.all([cJ.e(88), cJ.e(91), cJ.e(105), cJ.e(241), cJ.e(158), cJ.e(245), cJ.e(223), cJ.e(161), cJ.e(251), cJ.e(243), cJ.e(103), cJ.e(247), cJ.e(256), cJ.e(76)]).then((() => cJ(42841)))
    }

    function RJ() {
      Promise.all([cJ.e(85), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(105), cJ.e(102), cJ.e(307), cJ.e(127), cJ.e(281), cJ.e(255), cJ.e(247), cJ.e(55)]).then((() => cJ(42981))).catch((() => {}))
    }

    function CJ() {
      return WJ.e.cancelDownloadForJoin(), (0, PJ.c)(), (0, sJ.d)(), (0, xJ.f)(), (0, nJ.j)(), RJ(), hJ().then((JJ => {
        let {
          startJoinLoad: ZJ
        } = JJ;
        ZJ()
      }), (() => {})), iJ ??= SJ().then((JJ => ((0, FJ.e)("phase_chunk"), JJ.startWasmPlay(), (0, FJ.e)("phase_start"), JJ.followPageUiPack((JJ => {
        eJ.e.showGamePack(JJ)
      })), JJ)), (JJ => {
        throw iJ = null, JJ
      })), iJ
    }

    function tJ() {
      return RJ(), cJ.e(132).then((() => cJ(43023))).catch((() => {})), SJ().then((() => {
        (0, FJ.e)("phase_chunk")
      }))
    }

    function gJ() {
      return SJ().then((JJ => {
        JJ.startWasmPreviews(), JJ.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);