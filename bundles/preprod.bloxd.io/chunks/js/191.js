export const id = 191;
export const ids = [191];
export const modules = {
  10500: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF
    });
    var HF = pF(175);
    class oF {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, jF)
      }
      marked() {
        return HF.K.flatMap((FF => {
          var jF;
          const pF = null !== (jF = this.marks.get(FF)) && void 0 !== jF ? jF : vF.marks.get(FF);
          return void 0 === pF ? [] : [
            [FF, pF]
          ]
        }))
      }
    }
    const vF = new oF;

    function WF(FF) {
      vF.mark(FF)
    }
  },
  10495: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      importClientLoad: () => qF,
      loadWasmPlay: () => lF,
      loadWasmPlayAhead: () => sF,
      loadWasmPreviews: () => ZF
    });
    var HF = pF(4678),
      oF = pF(3177),
      vF = pF(2424),
      WF = pF(5831),
      tF = pF(5129),
      KF = pF(5849),
      zF = pF(10500);
    let CF = null;

    function qF() {
      return Promise.all([pF.e(95), pF.e(112), pF.e(138), pF.e(256), pF.e(160), pF.e(159), pF.e(261), pF.e(75)]).then((() => pF(43439)))
    }

    function gF() {
      return Promise.all([pF.e(92), pF.e(95), pF.e(112), pF.e(138), pF.e(256), pF.e(160), pF.e(159), pF.e(235), pF.e(187), pF.e(258), pF.e(110), pF.e(245), pF.e(261), pF.e(80)]).then((() => pF(43468)))
    }

    function iF() {
      Promise.all([pF.e(89), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(112), pF.e(109), pF.e(319), pF.e(222), pF.e(292), pF.e(259), pF.e(245), pF.e(58)]).then((() => pF(43624))).catch((() => {}))
    }

    function lF() {
      return WF.c.cancelDownloadForJoin(), (0, tF.b)(), (0, oF.d)(), (0, KF.e)(), (0, vF.g)(), iF(), qF().then((FF => {
        let {
          startJoinLoad: jF
        } = FF;
        jF()
      }), (() => {})), CF ??= gF().then((FF => ((0, zF.f)("phase_chunk"), FF.startWasmPlay(), (0, zF.f)("phase_start"), FF.followPageUiPack((FF => {
        HF.d.showGamePack(FF)
      })), FF)), (FF => {
        throw CF = null, FF
      })), CF
    }

    function sF() {
      return iF(), pF.e(131).then((() => pF(43665))).catch((() => {})), gF().then((() => {
        (0, zF.f)("phase_chunk")
      }))
    }

    function ZF() {
      return gF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);