export const id = 202;
export const ids = [202];
export const modules = {
  11549: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => dr
    });
    var mr = or(852),
      xr = or(1981);
    class Vr {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(rr) || this.marks.set(rr, Wr)
      }
      markAnswer(rr, Wr) {
        this.mark("ahead" === rr ? "phase_ahead_answered" : "phase_own_answered", Wr.at);
        const or = "ahead" === rr ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Wr.askedAt || this.asks.has(or) || this.asks.set(or, {
          sentAtMs: Wr.askedAt,
          readAtMs: Wr.at
        })
      }
      arrivals() {
        return mr.J.flatMap((rr => {
          const Wr = this.asks.get(rr),
            or = void 0 === Wr ? void 0 : (0, xr.c)(Wr.sentAtMs, Wr.readAtMs);
          return void 0 === or ? [] : [
            [rr, or]
          ]
        }))
      }
      marked() {
        return mr.J.flatMap((rr => {
          var Wr;
          const or = null !== (Wr = this.marks.get(rr)) && void 0 !== Wr ? Wr : Zr.marks.get(rr);
          return void 0 === or ? [] : [
            [rr, or]
          ]
        }))
      }
    }
    const Zr = new Vr;

    function dr(rr) {
      Zr.mark(rr)
    }
  },
  11543: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      importClientLoad: () => nr,
      loadWasmPlay: () => Br,
      loadWasmPlayAhead: () => Nr,
      loadWasmPreviews: () => Ur
    });
    var mr = or(5505),
      xr = or(2902),
      Vr = or(2654),
      Zr = or(6430),
      dr = or(4717),
      Rr = or(6469),
      gr = or(11549);
    let Xr = null;

    function nr() {
      return Promise.all([or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(173), or.e(81)]).then((() => or(42006)))
    }

    function Sr() {
      return Promise.all([or.e(100), or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(251), or.e(173), or.e(103), or.e(275), or.e(282), or.e(123), or.e(310), or.e(88)]).then((() => or(42053)))
    }

    function Er() {
      Promise.all([or.e(97), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(119), or.e(308), or.e(309), or.e(118), or.e(290), or.e(278), or.e(123), or.e(61)]).then((() => or(42239))).catch((() => {}))
    }

    function Br() {
      return Zr.c.cancelDownloadForJoin(), (0, dr.d)(), (0, xr.d)(), (0, Rr.e)(), (0, Vr.f)(), Er(), nr().then((rr => {
        let {
          startJoinLoad: Wr
        } = rr;
        Wr()
      }), (() => {})), Xr ??= Sr().then((rr => ((0, gr.f)("phase_chunk"), rr.startWasmPlay(), (0, gr.f)("phase_start"), rr.followPageUiPack((rr => {
        mr.c.showGamePack(rr)
      })), rr)), (rr => {
        throw Xr = null, rr
      })), Xr
    }

    function Nr() {
      return Er(), or.e(149).then((() => or(42300))).catch((() => {})), Sr().then((() => {
        (0, gr.f)("phase_chunk")
      }))
    }

    function Ur() {
      return Sr().then((rr => {
        rr.startWasmPreviews(), rr.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);