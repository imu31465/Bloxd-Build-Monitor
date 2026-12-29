export const id = 235;
export const ids = [234, 235];
export const modules = {
  13905: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Tk,
      i: () => ik
    });
    var Xk = Ck(891),
      Sk = Ck(2349);
    class Tk {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(kk) || this.marks.set(kk, ek)
      }
      markAnswer(kk, ek) {
        this.mark("ahead" === kk ? "phase_ahead_answered" : "phase_own_answered", ek.at);
        const Ck = "ahead" === kk ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ek.askedAt || this.asks.has(Ck) || this.asks.set(Ck, {
          sentAtMs: ek.askedAt,
          readAtMs: ek.at
        })
      }
      arrivals() {
        return Xk.hb.flatMap((kk => {
          const ek = this.asks.get(kk),
            Ck = void 0 === ek ? void 0 : (0, Sk.f)(ek.sentAtMs, ek.readAtMs);
          return void 0 === Ck ? [] : [
            [kk, Ck]
          ]
        }))
      }
      marked() {
        return Xk.hb.flatMap((kk => {
          var ek;
          const Ck = null !== (ek = this.marks.get(kk)) && void 0 !== ek ? ek : wk.marks.get(kk);
          return void 0 === Ck ? [] : [
            [kk, Ck]
          ]
        }))
      }
    }
    const wk = new Tk;

    function ik(kk) {
      wk.mark(kk)
    }
  },
  13914: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk,
      i: () => Tk,
      m: () => ik,
      n: () => wk,
      o: () => Gk
    });
    let Xk = null,
      Sk = 0;

    function Tk(kk, ek) {
      return `${ek}\n${null!==kk&&void 0!==kk?kk:""}`
    }

    function wk(kk) {
      null === kk && Sk++, Xk = kk
    }

    function ik() {
      return Sk
    }

    function Gk(kk) {
      const ek = Xk;
      return Xk = null, null !== ek && ek.key === kk ? ek.settled : null
    }

    function Vk(kk, ek, Ck, Xk) {
      let Sk = !1;
      const Tk = () => {
        null !== ek && !Sk && Xk() && (Sk = !0, ek())
      };
      null !== ek && setTimeout(Tk, 0), kk.then((kk => {
        Tk(), Ck(kk)
      }))
    }
  },
  13898: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      importClientLoad: () => Kk,
      loadWasmPlay: () => Ak,
      loadWasmPlayAhead: () => yk,
      loadWasmPreviews: () => Uk
    });
    var Xk = Ck(6772),
      Sk = Ck(3448),
      Tk = Ck(3193),
      wk = Ck(7903),
      ik = Ck(5812),
      Gk = Ck(7929),
      Vk = Ck(13905),
      Yk = Ck(6550),
      dk = Ck(26);
    let uk = null;

    function Kk() {
      return Promise.all([Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(172), Ck.e(123), Ck.e(316), Ck.e(305), Ck.e(205), Ck.e(315), Ck.e(84)]).then((() => Ck(44735)))
    }

    function Qk() {
      return Promise.all([Ck.e(103), Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(166), Ck.e(152), Ck.e(172), Ck.e(123), Ck.e(316), Ck.e(305), Ck.e(312), Ck.e(290), Ck.e(205), Ck.e(349), Ck.e(335), Ck.e(311), Ck.e(322), Ck.e(315), Ck.e(126), Ck.e(91)]).then((() => Ck(44792)))
    }

    function Jk() {
      Promise.all([Ck.e(102), Ck.e(104), Ck.e(103), Ck.e(105), Ck.e(101), Ck.e(122), Ck.e(347), Ck.e(348), Ck.e(312), Ck.e(111), Ck.e(335), Ck.e(124), Ck.e(307), Ck.e(126), Ck.e(65)]).then((() => Ck(45058))).catch((() => {}))
    }
    let Pk = null,
      xk = !1;

    function ck() {
      Ck.e(351).then((() => Ck(45105))).then((kk => {
        kk.loadIconPack()
      }), (kk => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", kk)
      }))
    }

    function Ak() {
      return wk.b.cancelDownloadForJoin(), (0, ik.b)(), (0, Sk.e)(), (0, Gk.d)(), (0, Tk.m)(), Pk = null, (0, Yk.k)() && (0, Tk.y)(ck), (0, Yk.g)() && (xk || (xk = !0, dk.k.subscribe("gameJoined", (() => {
        Pk = null
      })), dk.k.subscribe("gamePlayable", (() => {
        Pk = performance.now()
      }))), Ck.e(54).then((() => Ck(45107))).then((kk => {
        let {
          startJsHeapCutReport: ek
        } = kk;
        ek(Pk)
      })).catch((kk => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", kk)
      }))), Jk(), Kk().then((kk => {
        let {
          startJoinLoad: ek
        } = kk;
        ek()
      }), (() => {})), uk ??= Qk().then((kk => ((0, Vk.i)("phase_chunk"), kk.startWasmPlay(), (0, Vk.i)("phase_start"), kk.followPageUiPack((kk => {
        Xk.c.showGamePack(kk)
      })), kk)), (kk => {
        throw uk = null, kk
      })), uk
    }

    function yk() {
      return Jk(), Ck.e(161).then((() => Ck(45113))).catch((() => {})), Qk().then((() => {
        (0, Vk.i)("phase_chunk")
      }))
    }

    function Uk() {
      return Qk().then((kk => {
        kk.startWasmPreviews(), kk.prefetchWasmPreviews()
      }))
    }
  },
  13911: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Vk,
      d: () => Yk
    });
    var Xk = Ck(417),
      Sk = Ck(2534),
      Tk = Ck(6871),
      wk = Ck(7391),
      ik = Ck(2495);
    const Gk = new WeakSet;

    function Vk(kk) {
      return !0 !== kk.ik && !(0, ik.d)(kk.error)
    }

    function Yk(kk) {
      const ek = kk.asError(),
        {
          debugResult: Ck
        } = ek;
      if (Gk.has(Ck) || !Vk(Ck)) return;
      Gk.add(Ck), console.log("Failed to join lobby:", ek.message);
      const ik = "timedOut" === Ck.gameServerUnreachable;
      (0, Sk.reportClientError)("matchmake_failed", ek.message, ik ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Xk.k[ek.code]);
      const {
        error: Yk
      } = Ck;
      if (Yk instanceof Tk.j && "default" !== Yk.packSource) {
        const kk = (0, wk.e)("js", "game" === Yk.packSource ? "game" : "page", (0, wk.i)(Yk));
        (0, Sk.reportClientError)("texture_pack", Yk, kk)
      }
    }
  },
  13922: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => uk,
      e: () => Gk,
      f: () => Vk,
      j: () => dk,
      m: () => Kk
    });
    var Xk = Ck(417),
      Sk = Ck(1552),
      Tk = Ck(2529);
    const wk = 5e3;

    function ik(kk) {
      return kk.code !== Xk.k.REQUEST_TO_MATCHMAKING || !0 === kk.debugResult.ik ? null : void 0 !== kk.debugResult.error ? (0, Tk.e)(kk.debugResult.error) ? "unreachable" : null : kk.message === Xk.o || kk.message === Xk.j ? "noServer" : null
    }

    function Gk(kk, ek) {
      return Sk.d.errorWithCode(kk, Xk.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ek && Number.isFinite(ek) ? {
          retryAfterMs: ek
        } : {}
      })
    }

    function Vk(kk) {
      return Sk.d.errorWithCode(String(kk), Xk.k.REQUEST_TO_MATCHMAKING, {
        error: kk,
        severity: "medium"
      })
    }
    const Yk = new WeakSet;

    function dk(kk) {
      Yk.add(kk)
    }
    class uk {
      constructor(kk, ek) {
        this.joinSignal = kk, this.onWaiting = ek, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Yk.has(kk) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Ck = function(kk, ek) {
            let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Xk = Math.min(Math.max(kk * 2 ** ek, 2e3), 15e3);
            return Math.round(Xk * (.75 + .5 * Ck()))
          }(kk, null === ek ? this.restartWaits : this.transientWaits),
          Xk = performance.now();
        let Sk;
        return null === ek ? (this.deadline ??= Xk + 18e4, Sk = this.deadline) : (this.transientDeadline ??= ek + 6e4, Sk = this.transientDeadline), Xk + Ck > Sk ? "over" : (null === ek ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(kk, ek) {
            if (ek.aborted) return Promise.resolve(!1);
            return new Promise((Ck => {
              const Xk = () => {
                  clearTimeout(Sk), Ck(!1)
                },
                Sk = setTimeout((() => {
                  ek.removeEventListener("abort", Xk), Ck(!0)
                }), kk);
              ek.addEventListener("abort", Xk, {
                once: !0
              })
            }))
          }(Ck, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Kk(kk, ek, Ck) {
      let Xk = kk,
        Tk = !1;
      for (;;) {
        var Gk;
        if (!Xk.result.isError()) return Ck.placed(), Xk;
        const kk = Xk.result.asError(),
          {
            retryAfterMs: Vk,
            ...Yk
          } = kk.debugResult,
          dk = void 0 === Vk ? ik(kk) : null;
        if (void 0 === Vk && null === dk) return Xk;
        const uk = await Ck.waitToAskAgain(null !== Vk && void 0 !== Vk ? Vk : wk, null === dk ? null : null !== (Gk = Xk.askedAt) && void 0 !== Gk ? Gk : Xk.at);
        if ("left" === uk) return null;
        if ("over" === uk) {
          if (null !== dk && !Tk) return Xk;
          return {
            result: Sk.d.errorWithCode(kk.message, kk.code, {
              ...Yk,
              serverWaitEnded: !0
            }),
            at: Xk.at,
            askedAt: Xk.askedAt
          }
        }
        Tk ||= null !== dk, Xk = await ek("unreachable" === dk)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);