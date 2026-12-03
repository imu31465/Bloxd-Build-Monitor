export const id = 192;
export const ids = [192];
export const modules = {
  10974: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => eI
    });
    var WI = sI(226);
    class QI {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, RI)
      }
      marked() {
        return WI.P.flatMap((II => {
          var RI;
          const sI = null !== (RI = this.marks.get(II)) && void 0 !== RI ? RI : TI.marks.get(II);
          return void 0 === sI ? [] : [
            [II, sI]
          ]
        }))
      }
    }
    const TI = new QI;

    function eI(II) {
      TI.mark(II)
    }
  },
  10968: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      importClientLoad: () => AI,
      loadWasmPlay: () => JI,
      loadWasmPlayAhead: () => qI,
      loadWasmPreviews: () => XI
    });
    var WI = sI(5109),
      QI = sI(3469),
      TI = sI(2770),
      eI = sI(6165),
      gI = sI(5471),
      MI = sI(6195),
      OI = sI(10974);
    let lI = null;

    function AI() {
      return Promise.all([sI.e(99), sI.e(116), sI.e(142), sI.e(266), sI.e(160), sI.e(159), sI.e(271), sI.e(78)]).then((() => sI(44282)))
    }

    function cI() {
      return Promise.all([sI.e(95), sI.e(99), sI.e(116), sI.e(142), sI.e(266), sI.e(160), sI.e(159), sI.e(241), sI.e(188), sI.e(268), sI.e(114), sI.e(255), sI.e(271), sI.e(83)]).then((() => sI(44310)))
    }

    function zI() {
      Promise.all([sI.e(92), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e(95), sI.e(116), sI.e(113), sI.e(334), sI.e(335), sI.e(226), sI.e(307), sI.e(255), sI.e(60)]).then((() => sI(44456))).catch((() => {}))
    }

    function JI() {
      return eI.e.cancelDownloadForJoin(), (0, gI.b)(), (0, QI.e)(), (0, MI.f)(), (0, TI.j)(), zI(), AI().then((II => {
        let {
          startJoinLoad: RI
        } = II;
        RI()
      }), (() => {})), lI ??= cI().then((II => ((0, OI.h)("phase_chunk"), II.startWasmPlay(), (0, OI.h)("phase_start"), II.followPageUiPack((II => {
        WI.c.showGamePack(II)
      })), II)), (II => {
        throw lI = null, II
      })), lI
    }

    function qI() {
      return zI(), sI.e(135).then((() => sI(44492))).catch((() => {})), cI().then((() => {
        (0, OI.h)("phase_chunk")
      }))
    }

    function XI() {
      return cI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);