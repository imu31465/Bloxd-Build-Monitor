export const id = 230;
export const ids = [229, 230];
export const modules = {
  12928: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      c: () => Tk
    });
    var rk = jk(920),
      Yk = jk(2271);
    class Qk {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(kk) || this.marks.set(kk, Rk)
      }
      markAnswer(kk, Rk) {
        this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", Rk.at);
        const jk = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Rk.askedAt || this.asks.has(jk) || this.asks.set(jk, {
          sentAtMs: Rk.askedAt,
          readAtMs: Rk.at
        })
      }
      arrivals() {
        return rk.U.flatMap((kk => {
          const Rk = this.asks.get(kk),
            jk = void 0 === Rk ? void 0 : (0, Yk.c)(Rk.sentAtMs, Rk.readAtMs);
          return void 0 === jk ? [] : [
            [kk, jk]
          ]
        }))
      }
      marked() {
        return rk.U.flatMap((kk => {
          var Rk;
          const jk = null !== (Rk = this.marks.get(kk)) && void 0 !== Rk ? Rk : wk.marks.get(kk);
          return void 0 === jk ? [] : [
            [kk, jk]
          ]
        }))
      }
    }
    const wk = new Qk;

    function Tk(kk) {
      wk.mark(kk)
    }
  },
  12935: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk,
      i: () => Qk,
      m: () => Tk,
      p: () => wk,
      s: () => ck
    });
    let rk = null,
      Yk = 0;

    function Qk(kk, Rk) {
      return `${Rk}\n${null!==kk&&void 0!==kk?kk:""}`
    }

    function wk(kk) {
      null === kk && Yk++, rk = kk
    }

    function Tk() {
      return Yk
    }

    function ck(kk) {
      const Rk = rk;
      return rk = null, null !== Rk && Rk.key === kk ? Rk.settled : null
    }

    function yk(kk, Rk, jk, rk) {
      let Yk = !1;
      const Qk = () => {
        null !== Rk && !Yk && rk() && (Yk = !0, Rk())
      };
      null !== Rk && setTimeout(Qk, 0), kk.then((kk => {
        Qk(), jk(kk)
      }))
    }
  },
  12925: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      importClientLoad: () => Ek,
      loadWasmPlay: () => Ik,
      loadWasmPlayAhead: () => dk,
      loadWasmPreviews: () => lk
    });
    var rk = jk(6164),
      Yk = jk(3242),
      Qk = jk(3031),
      wk = jk(7244),
      Tk = jk(5161),
      ck = jk(7286),
      yk = jk(12928),
      Uk = jk(5975),
      Ak = jk(29);
    let Ck = null;

    function Ek() {
      return Promise.all([jk.e(110), jk.e(125), jk.e(315), jk.e(200), jk.e(172), jk.e(295), jk.e(322), jk.e(199), jk.e(321), jk.e(86)]).then((() => jk(43947)))
    }

    function Gk() {
      return Promise.all([jk.e(106), jk.e(110), jk.e(125), jk.e(315), jk.e(200), jk.e(172), jk.e(295), jk.e(322), jk.e(294), jk.e(199), jk.e(109), jk.e(337), jk.e(318), jk.e(354), jk.e(353), jk.e(325), jk.e(321), jk.e(129), jk.e(355), jk.e(93)]).then((() => jk(44012)))
    }

    function Lk() {
      Promise.all([jk.e(104), jk.e(105), jk.e(107), jk.e(106), jk.e(108), jk.e(103), jk.e(125), jk.e(351), jk.e(352), jk.e(115), jk.e(337), jk.e(323), jk.e(314), jk.e(129), jk.e(66)]).then((() => jk(44226))).catch((() => {}))
    }
    let Dk = null,
      bk = !1;

    function Bk() {
      jk.e(357).then((() => jk(44292))).then((kk => {
        kk.loadIconPack()
      }), (kk => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
      }))
    }

    function Ik() {
      return wk.b.cancelDownloadForJoin(), (0, Tk.e)(), (0, Yk.f)(), (0, ck.e)(), (0, Qk.j)(), Dk = null, (0, Uk.k)() && (0, Qk.w)(Bk), (0, Uk.g)() && (bk || (bk = !0, Ak.l.subscribe("gameJoined", (() => {
        Dk = null
      })), Ak.l.subscribe("gamePlayable", (() => {
        Dk = performance.now()
      }))), jk.e(55).then((() => jk(44298))).then((kk => {
        let {
          startJsHeapCutReport: Rk
        } = kk;
        Rk(Dk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
      }))), Lk(), Ek().then((kk => {
        let {
          startJoinLoad: Rk
        } = kk;
        Rk()
      }), (() => {})), Ck ??= Gk().then((kk => ((0, yk.c)("phase_chunk"), kk.startWasmPlay(), (0, yk.c)("phase_start"), kk.followPageUiPack((kk => {
        rk.c.showGamePack(kk)
      })), kk)), (kk => {
        throw Ck = null, kk
      })), Ck
    }

    function dk() {
      return Lk(), jk.e(164).then((() => jk(44307))).catch((() => {})), Gk().then((() => {
        (0, yk.c)("phase_chunk")
      }))
    }

    function lk() {
      return Gk().then((kk => {
        kk.startWasmPreviews(), kk.prefetchWasmPreviews()
      }))
    }
  },
  12932: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk,
      g: () => Uk
    });
    var rk = jk(761),
      Yk = jk(2421),
      Qk = jk(6277),
      wk = jk(6703),
      Tk = jk(2368);
    const ck = new WeakSet;

    function yk(kk) {
      return !0 !== kk.ij && !(0, Tk.d)(kk.error)
    }

    function Uk(kk) {
      const Rk = kk.asError(),
        {
          debugResult: jk
        } = Rk;
      if (ck.has(jk) || !yk(jk)) return;
      ck.add(jk), console.log("Failed to join lobby:", Rk.message);
      const Tk = "timedOut" === jk.gameServerUnreachable;
      (0, Yk.reportClientError)("matchmake_failed", Rk.message, Tk ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : rk.k[Rk.code]);
      const {
        error: Uk
      } = jk;
      if (Uk instanceof Qk.p && "default" !== Uk.packSource) {
        const kk = (0, wk.f)("js", "game" === Uk.packSource ? "game" : "page", (0, wk.i)(Uk));
        (0, Yk.reportClientError)("texture_pack", Uk, kk)
      }
    }
  },
  12940: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ck,
      d: () => ck,
      e: () => yk,
      h: () => Ak,
      l: () => Ek
    });
    var rk = jk(761),
      Yk = jk(1576),
      Qk = jk(2412);
    const wk = 5e3;

    function Tk(kk) {
      return kk.code !== rk.k.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.ij ? null : void 0 !== kk.debugResult.error ? (0, Qk.f)(kk.debugResult.error) ? "unreachable" : null : kk.message === rk.o || kk.message === rk.j ? "noServer" : null
    }

    function ck(kk, Rk) {
      return Yk.b.errorWithCode(kk, rk.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Rk && Number.isFinite(Rk) ? {
          retryAfterMs: Rk
        } : {}
      })
    }

    function yk(kk) {
      return Yk.b.errorWithCode(String(kk), rk.k.REQUEST_TO_MATCHMAKING, {
        error: kk,
        severity: "medium"
      })
    }
    const Uk = new WeakSet;

    function Ak(kk) {
      Uk.add(kk)
    }
    class Ck {
      constructor(kk, Rk) {
        this.joinSignal = kk, this.onWaiting = Rk, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Uk.has(kk) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const jk = function(kk, Rk) {
            let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const rk = Math.min(Math.max(kk * 2 ** Rk, 2e3), 15e3);
            return Math.round(rk * (.75 + .5 * jk()))
          }(kk, null === Rk ? this.restartWaits : this.transientWaits),
          rk = performance.now();
        let Yk;
        return null === Rk ? (this.deadline ??= rk + 18e4, Yk = this.deadline) : (this.transientDeadline ??= Rk + 6e4, Yk = this.transientDeadline), rk + jk > Yk ? "over" : (null === Rk ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(kk, Rk) {
            if (Rk.aborted) return Promise.resolve(!1);
            return new Promise((jk => {
              const rk = () => {
                  clearTimeout(Yk), jk(!1)
                },
                Yk = setTimeout((() => {
                  Rk.removeEventListener("abort", rk), jk(!0)
                }), kk);
              Rk.addEventListener("abort", rk, {
                once: !0
              })
            }))
          }(jk, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ek(kk, Rk, jk) {
      let rk = kk,
        Qk = !1;
      for (;;) {
        var ck;
        if (!rk.result.isError()) return jk.placed(), rk;
        const kk = rk.result.asError(),
          {
            retryAfterMs: yk,
            ...Uk
          } = kk.debugResult,
          Ak = void 0 === yk ? Tk(kk) : null;
        if (void 0 === yk && null === Ak) return rk;
        const Ck = await jk.waitToAskAgain(null !== yk && void 0 !== yk ? yk : wk, null === Ak ? null : null !== (ck = rk.askedAt) && void 0 !== ck ? ck : rk.at);
        if ("left" === Ck) return null;
        if ("over" === Ck) {
          if (null !== Ak && !Qk) return rk;
          return {
            result: Yk.b.errorWithCode(kk.message, kk.code, {
              ...Uk,
              serverWaitEnded: !0
            }),
            at: rk.at,
            askedAt: rk.askedAt
          }
        }
        Qk ||= null !== Ak, rk = await Rk("unreachable" === Ak)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);