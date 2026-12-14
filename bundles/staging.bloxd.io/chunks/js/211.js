export const id = 211;
export const ids = [211];
export const modules = {
  12e3: (pp, op, gp) => {
    gp.d(op, {
      d: () => zp,
      h: () => Dp
    });
    var Zp = gp(923),
      Tp = gp(2233);
    class zp {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(pp) || this.marks.set(pp, op)
      }
      markAnswer(pp, op) {
        this.mark("ahead" === pp ? "phase_ahead_answered" : "phase_own_answered", op.at);
        const gp = "ahead" === pp ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === op.askedAt || this.asks.has(gp) || this.asks.set(gp, {
          sentAtMs: op.askedAt,
          readAtMs: op.at
        })
      }
      arrivals() {
        return Zp.Z.flatMap((pp => {
          const op = this.asks.get(pp),
            gp = void 0 === op ? void 0 : (0, Tp.i)(op.sentAtMs, op.readAtMs);
          return void 0 === gp ? [] : [
            [pp, gp]
          ]
        }))
      }
      marked() {
        return Zp.Z.flatMap((pp => {
          var op;
          const gp = null !== (op = this.marks.get(pp)) && void 0 !== op ? op : Op.marks.get(pp);
          return void 0 === gp ? [] : [
            [pp, gp]
          ]
        }))
      }
    }
    const Op = new zp;

    function Dp(pp) {
      Op.mark(pp)
    }
  },
  11992: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      importClientLoad: () => lp,
      loadWasmPlay: () => qp,
      loadWasmPlayAhead: () => Cp,
      loadWasmPreviews: () => ip
    });
    var Zp = gp(5932),
      Tp = gp(3207),
      zp = gp(2977),
      Op = gp(6863),
      Dp = gp(5043),
      ap = gp(6898),
      Bp = gp(12e3);
    let Ip = null;

    function lp() {
      return Promise.all([gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(299), gp.e(271), gp.e(178), gp.e(297), gp.e(81)]).then((() => gp(42975)))
    }

    function bp() {
      return Promise.all([gp.e(100), gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(270), gp.e(299), gp.e(271), gp.e(178), gp.e(103), gp.e(295), gp.e(304), gp.e(297), gp.e(123), gp.e(331), gp.e(88)]).then((() => gp(43034)))
    }

    function jp() {
      Promise.all([gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(119), gp.e(329), gp.e(330), gp.e(118), gp.e(311), gp.e(300), gp.e(123), gp.e(61)]).then((() => gp(43213))).catch((() => {}))
    }

    function qp() {
      return Op.c.cancelDownloadForJoin(), (0, Dp.b)(), (0, Tp.e)(), (0, ap.g)(), (0, zp.g)(), jp(), lp().then((pp => {
        let {
          startJoinLoad: op
        } = pp;
        op()
      }), (() => {})), Ip ??= bp().then((pp => ((0, Bp.h)("phase_chunk"), pp.startWasmPlay(), (0, Bp.h)("phase_start"), pp.followPageUiPack((pp => {
        Zp.c.showGamePack(pp)
      })), pp)), (pp => {
        throw Ip = null, pp
      })), Ip
    }

    function Cp() {
      return jp(), gp.e(151).then((() => gp(43279))).catch((() => {})), bp().then((() => {
        (0, Bp.h)("phase_chunk")
      }))
    }

    function ip() {
      return bp().then((pp => {
        pp.startWasmPreviews(), pp.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);