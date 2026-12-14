export const id = 209;
export const ids = [209];
export const modules = {
  11719: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT,
      g: () => YT
    });
    var dT = NT(869),
      yT = NT(2104);
    class rT {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(TT) || this.marks.set(TT, wT)
      }
      markAnswer(TT, wT) {
        this.mark("ahead" === TT ? "phase_ahead_answered" : "phase_own_answered", wT.at);
        const NT = "ahead" === TT ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === wT.askedAt || this.asks.has(NT) || this.asks.set(NT, {
          sentAtMs: wT.askedAt,
          readAtMs: wT.at
        })
      }
      arrivals() {
        return dT.O.flatMap((TT => {
          const wT = this.asks.get(TT),
            NT = void 0 === wT ? void 0 : (0, yT.f)(wT.sentAtMs, wT.readAtMs);
          return void 0 === NT ? [] : [
            [TT, NT]
          ]
        }))
      }
      marked() {
        return dT.O.flatMap((TT => {
          var wT;
          const NT = null !== (wT = this.marks.get(TT)) && void 0 !== wT ? wT : xT.marks.get(TT);
          return void 0 === NT ? [] : [
            [TT, NT]
          ]
        }))
      }
    }
    const xT = new rT;

    function YT(TT) {
      xT.mark(TT)
    }
  },
  11716: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      importClientLoad: () => hT,
      loadWasmPlay: () => BT,
      loadWasmPlayAhead: () => FT,
      loadWasmPreviews: () => RT
    });
    var dT = NT(5698),
      yT = NT(3073),
      rT = NT(2840),
      xT = NT(6698),
      YT = NT(4863),
      GT = NT(6742),
      oT = NT(11719);
    let VT = null;

    function hT() {
      return Promise.all([NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178), NT.e(292), NT.e(264), NT.e(177), NT.e(290), NT.e(81)]).then((() => NT(41930)))
    }

    function mT() {
      return Promise.all([NT.e(100), NT.e(104), NT.e(119), NT.e(285), NT.e(157), NT.e(178), NT.e(292), NT.e(264), NT.e(263), NT.e(177), NT.e(103), NT.e(288), NT.e(297), NT.e(290), NT.e(123), NT.e(324), NT.e(88)]).then((() => NT(41991)))
    }

    function WT() {
      Promise.all([NT.e(97), NT.e(101), NT.e(98), NT.e(100), NT.e(102), NT.e(99), NT.e(119), NT.e(322), NT.e(323), NT.e(118), NT.e(304), NT.e(293), NT.e(123), NT.e(61)]).then((() => NT(42170))).catch((() => {}))
    }

    function BT() {
      return xT.e.cancelDownloadForJoin(), (0, YT.b)(), (0, yT.e)(), (0, GT.i)(), (0, rT.h)(), WT(), hT().then((TT => {
        let {
          startJoinLoad: wT
        } = TT;
        wT()
      }), (() => {})), VT ??= mT().then((TT => ((0, oT.g)("phase_chunk"), TT.startWasmPlay(), (0, oT.g)("phase_start"), TT.followPageUiPack((TT => {
        dT.d.showGamePack(TT)
      })), TT)), (TT => {
        throw VT = null, TT
      })), VT
    }

    function FT() {
      return WT(), NT.e(150).then((() => NT(42238))).catch((() => {})), mT().then((() => {
        (0, oT.g)("phase_chunk")
      }))
    }

    function RT() {
      return mT().then((TT => {
        TT.startWasmPreviews(), TT.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);