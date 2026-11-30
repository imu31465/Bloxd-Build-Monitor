export const id = 185;
export const ids = [185];
export const modules = {
  10352: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      g: () => AC
    });
    var oC = lC(216);
    class aC {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(CC) || this.marks.set(CC, DC)
      }
      marked() {
        return oC.T.flatMap((CC => {
          var DC;
          const lC = null !== (DC = this.marks.get(CC)) && void 0 !== DC ? DC : PC.marks.get(CC);
          return void 0 === lC ? [] : [
            [CC, lC]
          ]
        }))
      }
    }
    const PC = new aC;

    function AC(CC) {
      PC.mark(CC)
    }
  },
  10349: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      importClientLoad: () => cC,
      loadWasmPlay: () => QC,
      loadWasmPlayAhead: () => rC,
      loadWasmPreviews: () => yC
    });
    var oC = lC(4595),
      aC = lC(3237),
      PC = lC(2462),
      AC = lC(5711),
      KC = lC(5039),
      LC = lC(5731),
      vC = lC(10352);
    let bC = null;

    function cC() {
      return Promise.all([lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(254), lC.e(72)]).then((() => lC(43183)))
    }

    function hC() {
      return Promise.all([lC.e(89), lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(226), lC.e(182), lC.e(249), lC.e(104), lC.e(235), lC.e(254), lC.e(77)]).then((() => lC(43210)))
    }

    function kC() {
      Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(106), lC.e(103), lC.e(313), lC.e(216), lC.e(287), lC.e(252), lC.e(235), lC.e(56)]).then((() => lC(43341))).catch((() => {}))
    }

    function QC() {
      return AC.b.cancelDownloadForJoin(), (0, KC.e)(), (0, aC.i)(), (0, LC.g)(), (0, PC.k)(), kC(), cC().then((CC => {
        let {
          startJoinLoad: DC
        } = CC;
        DC()
      }), (() => {})), bC ??= hC().then((CC => ((0, vC.g)("phase_chunk"), CC.startWasmPlay(), (0, vC.g)("phase_start"), CC.followPageUiPack((CC => {
        oC.e.showGamePack(CC)
      })), CC)), (CC => {
        throw bC = null, CC
      })), bC
    }

    function rC() {
      return kC(), lC.e(127).then((() => lC(43390))).catch((() => {})), hC().then((() => {
        (0, vC.g)("phase_chunk")
      }))
    }

    function yC() {
      return hC().then((CC => {
        CC.startWasmPreviews(), CC.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);