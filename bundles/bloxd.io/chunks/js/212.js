export const id = 212;
export const ids = [211, 212];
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
  12016: (pp, op, gp) => {
    gp.d(op, {
      c: () => Bp,
      f: () => zp,
      g: () => Dp,
      i: () => Op,
      j: () => ap
    });
    let Zp = null,
      Tp = 0;

    function zp(pp, op) {
      return `${op}\n${null!==pp&&void 0!==pp?pp:""}`
    }

    function Op(pp) {
      null === pp && Tp++, Zp = pp
    }

    function Dp() {
      return Tp
    }

    function ap(pp) {
      const op = Zp;
      return Zp = null, null !== op && op.key === pp ? op.settled : null
    }

    function Bp(pp, op, gp, Zp) {
      let Tp = !1;
      const zp = () => {
        null !== op && !Tp && Zp() && (Tp = !0, op())
      };
      null !== op && setTimeout(zp, 0), pp.then((pp => {
        zp(), gp(pp)
      }))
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
  },
  12007: (pp, op, gp) => {
    gp.d(op, {
      c: () => Bp,
      f: () => Ip
    });
    var Zp = gp(762),
      Tp = gp(2397),
      zp = gp(6010),
      Op = gp(6421),
      Dp = gp(2339);
    const ap = new WeakSet;

    function Bp(pp) {
      return !0 !== pp.Qo && !(0, Dp.d)(pp.error)
    }

    function Ip(pp) {
      const op = pp.asError(),
        {
          debugResult: gp
        } = op;
      if (ap.has(gp) || !Bp(gp)) return;
      ap.add(gp), console.log("Failed to join lobby:", op.message);
      const Dp = "timedOut" === gp.gameServerUnreachable;
      (0, Tp.reportClientError)("matchmake_failed", op.message, Dp ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Zp.o[op.code]);
      const {
        error: Ip
      } = gp;
      if (Ip instanceof zp.m && "default" !== Ip.packSource) {
        const pp = (0, Op.f)("js", "game" === Ip.packSource ? "game" : "page", (0, Op.j)(Ip));
        (0, Tp.reportClientError)("texture_pack", Ip, pp)
      }
    }
  },
  12023: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp,
      e: () => ap,
      f: () => Bp,
      g: () => lp,
      k: () => jp
    });
    var Zp = gp(762),
      Tp = gp(1571),
      zp = gp(2389);
    const Op = 5e3;

    function Dp(pp) {
      return pp.code !== Zp.o.REQUEST_TO_MATCHMAKING || !0 === pp.debugResult.Qo ? null : void 0 !== pp.debugResult.error ? (0, zp.f)(pp.debugResult.error) ? "unreachable" : null : pp.message === Zp.s || pp.message === Zp.k ? "noServer" : null
    }

    function ap(pp, op) {
      return Tp.b.errorWithCode(pp, Zp.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== op && Number.isFinite(op) ? {
          retryAfterMs: op
        } : {}
      })
    }

    function Bp(pp) {
      return Tp.b.errorWithCode(String(pp), Zp.o.REQUEST_TO_MATCHMAKING, {
        error: pp,
        severity: "medium"
      })
    }
    const Ip = new WeakSet;

    function lp(pp) {
      Ip.add(pp)
    }
    class bp {
      constructor(pp, op) {
        this.joinSignal = pp, this.onWaiting = op, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ip.has(pp) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const gp = function(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Zp = Math.min(Math.max(pp * 2 ** op, 2e3), 15e3);
            return Math.round(Zp * (.75 + .5 * gp()))
          }(pp, null === op ? this.restartWaits : this.transientWaits),
          Zp = performance.now();
        let Tp;
        return null === op ? (this.deadline ??= Zp + 18e4, Tp = this.deadline) : (this.transientDeadline ??= op + 6e4, Tp = this.transientDeadline), Zp + gp > Tp ? "over" : (null === op ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(pp, op) {
            if (op.aborted) return Promise.resolve(!1);
            return new Promise((gp => {
              const Zp = () => {
                  clearTimeout(Tp), gp(!1)
                },
                Tp = setTimeout((() => {
                  op.removeEventListener("abort", Zp), gp(!0)
                }), pp);
              op.addEventListener("abort", Zp, {
                once: !0
              })
            }))
          }(gp, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function jp(pp, op, gp) {
      let Zp = pp,
        zp = !1;
      for (;;) {
        var ap;
        if (!Zp.result.isError()) return gp.placed(), Zp;
        const pp = Zp.result.asError(),
          {
            retryAfterMs: Bp,
            ...Ip
          } = pp.debugResult,
          lp = void 0 === Bp ? Dp(pp) : null;
        if (void 0 === Bp && null === lp) return Zp;
        const bp = await gp.waitToAskAgain(null !== Bp && void 0 !== Bp ? Bp : Op, null === lp ? null : null !== (ap = Zp.askedAt) && void 0 !== ap ? ap : Zp.at);
        if ("left" === bp) return null;
        if ("over" === bp) {
          if (null !== lp && !zp) return Zp;
          return {
            result: Tp.b.errorWithCode(pp.message, pp.code, {
              ...Ip,
              serverWaitEnded: !0
            }),
            at: Zp.at,
            askedAt: Zp.askedAt
          }
        }
        zp ||= null !== lp, Zp = await op("unreachable" === lp)
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);