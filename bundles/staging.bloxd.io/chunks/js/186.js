export const id = 186;
export const ids = [186];
export const modules = {
  10157: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      d: () => AX
    });
    var fX = CX(202);
    class aX {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(XX) || this.marks.set(XX, RX)
      }
      marked() {
        return fX.T.flatMap((XX => {
          var RX;
          const CX = null !== (RX = this.marks.get(XX)) && void 0 !== RX ? RX : nX.marks.get(XX);
          return void 0 === CX ? [] : [
            [XX, CX]
          ]
        }))
      }
    }
    const nX = new aX;

    function AX(XX) {
      nX.mark(XX)
    }
  },
  10150: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      importClientLoad: () => dX,
      loadWasmPlay: () => GX,
      loadWasmPlayAhead: () => NX,
      loadWasmPreviews: () => eX
    });
    var fX = CX(4389),
      aX = CX(3255),
      nX = CX(2364),
      AX = CX(5346),
      oX = CX(4750),
      iX = CX(5367),
      LX = CX(10157);
    let cX = null;

    function dX() {
      return Promise.all([CX.e(91), CX.e(105), CX.e(241), CX.e(158), CX.e(245), CX.e(161), CX.e(256), CX.e(71)]).then((() => CX(42663)))
    }

    function hX() {
      return Promise.all([CX.e(88), CX.e(91), CX.e(105), CX.e(241), CX.e(158), CX.e(245), CX.e(223), CX.e(161), CX.e(251), CX.e(243), CX.e(103), CX.e(247), CX.e(256), CX.e(76)]).then((() => CX(42867)))
    }

    function PX() {
      Promise.all([CX.e(85), CX.e(89), CX.e(86), CX.e(87), CX.e(88), CX.e(105), CX.e(102), CX.e(307), CX.e(127), CX.e(281), CX.e(255), CX.e(247), CX.e(55)]).then((() => CX(43017))).catch((() => {}))
    }

    function GX() {
      return AX.b.cancelDownloadForJoin(), (0, oX.e)(), (0, aX.h)(), (0, iX.e)(), (0, nX.g)(), PX(), dX().then((XX => {
        let {
          startJoinLoad: RX
        } = XX;
        RX()
      }), (() => {})), cX ??= hX().then((XX => ((0, LX.d)("phase_chunk"), XX.startWasmPlay(), (0, LX.d)("phase_start"), XX.followPageUiPack((XX => {
        fX.d.showGamePack(XX)
      })), XX)), (XX => {
        throw cX = null, XX
      })), cX
    }

    function NX() {
      return PX(), CX.e(132).then((() => CX(43052))).catch((() => {})), hX().then((() => {
        (0, LX.d)("phase_chunk")
      }))
    }

    function eX() {
      return hX().then((XX => {
        XX.startWasmPreviews(), XX.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);