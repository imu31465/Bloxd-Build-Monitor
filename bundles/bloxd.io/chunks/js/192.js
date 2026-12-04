export const id = 192;
export const ids = [192];
export const modules = {
  10973: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => uF
    });
    var KF = IF(867);
    class sF {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, cF)
      }
      marked() {
        return KF.J.flatMap((FF => {
          var cF;
          const IF = null !== (cF = this.marks.get(FF)) && void 0 !== cF ? cF : AF.marks.get(FF);
          return void 0 === IF ? [] : [
            [FF, IF]
          ]
        }))
      }
    }
    const AF = new sF;

    function uF(FF) {
      AF.mark(FF)
    }
  },
  10970: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      importClientLoad: () => GF,
      loadWasmPlay: () => YF,
      loadWasmPlayAhead: () => zF,
      loadWasmPreviews: () => BF
    });
    var KF = IF(4970),
      sF = IF(3404),
      AF = IF(2623),
      uF = IF(6006),
      iF = IF(5310),
      bF = IF(6034),
      oF = IF(10973);
    let rF = null;

    function GF() {
      return Promise.all([IF.e(99), IF.e(116), IF.e(142), IF.e(266), IF.e(160), IF.e(159), IF.e(271), IF.e(78)]).then((() => IF(44113)))
    }

    function kF() {
      return Promise.all([IF.e(95), IF.e(99), IF.e(116), IF.e(142), IF.e(266), IF.e(160), IF.e(159), IF.e(241), IF.e(188), IF.e(268), IF.e(114), IF.e(255), IF.e(271), IF.e(83)]).then((() => IF(44134)))
    }

    function QF() {
      Promise.all([IF.e(92), IF.e(96), IF.e(93), IF.e(97), IF.e(94), IF.e(95), IF.e(116), IF.e(113), IF.e(333), IF.e(334), IF.e(226), IF.e(306), IF.e(255), IF.e(60)]).then((() => IF(44248))).catch((() => {}))
    }

    function YF() {
      return uF.e.cancelDownloadForJoin(), (0, iF.e)(), (0, sF.f)(), (0, bF.d)(), (0, AF.g)(), QF(), GF().then((FF => {
        let {
          startJoinLoad: cF
        } = FF;
        cF()
      }), (() => {})), rF ??= kF().then((FF => ((0, oF.f)("phase_chunk"), FF.startWasmPlay(), (0, oF.f)("phase_start"), FF.followPageUiPack((FF => {
        KF.b.showGamePack(FF)
      })), FF)), (FF => {
        throw rF = null, FF
      })), rF
    }

    function zF() {
      return QF(), IF.e(135).then((() => IF(44289))).catch((() => {})), kF().then((() => {
        (0, oF.f)("phase_chunk")
      }))
    }

    function BF() {
      return kF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);