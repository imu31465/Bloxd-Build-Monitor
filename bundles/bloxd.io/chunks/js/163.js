export const id = 163;
export const ids = [163, 164];
export const modules = {
  8023: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      d: () => Qk
    });
    var rk = jk(1543),
      Yk = jk(2015);
    async function Qk(kk, Rk) {
      try {
        return await Yk.d.getGame(kk, Rk, !0)
      } catch (jk) {
        if ((0, Yk.e)(jk)) throw jk;
        return console.error("Failed to get game, asking again", jk), await Yk.d.getGame(kk, Rk, !0)
      }
    }
    async function wk(kk) {
      const Rk = await fetch(`${rk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Rk.status || 403 === Rk.status) return null;
      if (!Rk.ok) throw new Error(`Failed to download the texture pack (${Rk.status})`);
      return await Rk.json()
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
  },
  44307: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      gamePackSource: () => Yk
    });
    var rk = jk(8023);

    function Yk(kk) {
      return {
        packKey: async Rk => (await (0, rk.d)(kk, Rk)).customTexturePackKey,
        fetchPack: rk.c
      }
    }
  },
  56290: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      fetchGuestContext: () => Gk,
      guestJoinTarget: () => lk,
      guestJoinWithPack: () => Dk,
      guestPackForGame: () => Lk,
      invalidateGuestTrafficCode: () => dk
    });
    var rk = jk(1576),
      Yk = jk(1543),
      Qk = jk(2015),
      wk = jk(117),
      Tk = jk(41971),
      ck = jk(12940),
      yk = jk(1463),
      Uk = jk(41650),
      Ak = jk(44307),
      Ck = jk(44039);

    function Ek() {
      if (wk.featureFlags.useTurnstile) throw new Uk.TurnstilePageError
    }

    function Gk() {
      return (0, yk.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((kk => (console.warn("the guest context didn't load", kk), null)))
    }
    async function Lk(kk, Rk, jk, rk) {
      try {
        const Yk = await jk;
        if (null === Yk) return void console.warn(`the texture pack step for ${kk} has no guest context: the pack in play stays`);
        await Rk.packForGame(kk, (0, Ak.gamePackSource)(Yk), rk)
      } catch (Yk) {
        console.warn(`the texture pack step for ${kk} failed: the pack in play stays`, Yk)
      }
    }
    async function Dk(kk, Rk, jk, rk) {
      Ek();
      const Yk = Gk();
      return await jk(((Rk, jk) => Lk(kk, Rk, Yk, jk))), lk(kk, Rk, rk(), await Yk)
    }
    let bk = null,
      Bk = null;
    async function Ik() {
      if ((null === bk || bk.hasExpired()) && (Bk ??= (0, yk.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((kk => {
          bk = kk
        })).finally((() => {
          Bk = null
        })), await Bk), null === bk) throw new Error("no guest context to post as");
      return bk.getMetricsCookies()
    }
    async function dk() {
      var kk;
      await (null === (kk = bk) || void 0 === kk ? void 0 : kk.invalidateTrafficCode())
    }
    async function lk(kk, Rk, jk) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Ek();
      const Uk = null !== wk && void 0 !== wk ? wk : await (0, yk.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (bk = Uk, Uk.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Ak = await async function(kk, Rk, jk) {
        const Yk = async Yk => {
          const wk = performance.now();
          let yk;
          try {
            const wk = await Qk.d.matchmakePlayer(kk, Rk, jk, (0, Tk.b)(), Yk);
            yk = "gameServerHost" in wk ? rk.b.value(wk) : (0, ck.d)(wk.failReason)
          } catch (Ak) {
            yk = (0, ck.e)(Ak)
          }
          return {
            result: yk,
            at: performance.now(),
            askedAt: wk
          }
        }, wk = new ck.c((new AbortController).signal, (() => {})), yk = await (0, ck.l)(await Yk(!1), Yk, wk);
        if (!yk.result.isError()) return yk.result.getValue();
        const Uk = yk.result.asError(),
          {
            error: Ak
          } = Uk.debugResult;
        if (Ak instanceof Error) throw Ak;
        if (void 0 !== Ak) throw new Error(Uk.message);
        throw new Error(`matchmaking refused: ${Uk.message}`)
      }(Uk, Rk, kk), Gk = performance.now(), Lk = Yk.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ak.gameServerHost);
      if (Lk.isError()) throw new Error(`no socket URL for ${Ak.gameServerHost}: ${Lk.asError().message}`);
      const Dk = {
        endpoint: Lk.getValue(),
        gameNameWithVariation: Ak.gameNameWithVariation,
        lobbyName: Ak.lobbyName
      };
      return {
        target: {
          ...await (0, Ck.f)(Uk, Dk, jk, !1),
          postCookies: Ik
        },
        matchedAt: Gk,
        freshMs: Ck.b
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);