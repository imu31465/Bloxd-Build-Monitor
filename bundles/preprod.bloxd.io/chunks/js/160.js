export const id = 160;
export const ids = [160, 161];
export const modules = {
  8836: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      f: () => Tk
    });
    var Xk = Ck(1522),
      Sk = Ck(2058);
    async function Tk(kk, ek) {
      try {
        return await Sk.c.getGame(kk, ek, !0)
      } catch (Ck) {
        if ((0, Sk.e)(Ck)) throw Ck;
        return console.error("Failed to get game, asking again", Ck), await Sk.c.getGame(kk, ek, !0)
      }
    }
    async function wk(kk) {
      const ek = await fetch(`${Xk.clientSideServerUrls.s3Url}/${kk}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ek.status || 403 === ek.status) return null;
      if (!ek.ok) throw new Error(`Failed to download the texture pack (${ek.status})`);
      return await ek.json()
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
  },
  45113: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      gamePackSource: () => Sk
    });
    var Xk = Ck(8836);

    function Sk(kk) {
      return {
        packKey: async ek => (await (0, Xk.f)(kk, ek)).customTexturePackKey,
        fetchPack: Xk.e
      }
    }
  },
  56161: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      fetchGuestContext: () => Qk,
      guestJoinTarget: () => Uk,
      guestJoinWithPack: () => Pk,
      guestPackForGame: () => Jk,
      invalidateGuestTrafficCode: () => yk
    });
    var Xk = Ck(1552),
      Sk = Ck(1522),
      Tk = Ck(2058),
      wk = Ck(116),
      ik = Ck(42903),
      Gk = Ck(13922),
      Vk = Ck(1420),
      Yk = Ck(42520),
      dk = Ck(45113),
      uk = Ck(44823);

    function Kk() {
      if (wk.featureFlags.useTurnstile) throw new Yk.TurnstilePageError
    }

    function Qk() {
      return (0, Vk.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((kk => (console.warn("the guest context didn't load", kk), null)))
    }
    async function Jk(kk, ek, Ck, Xk) {
      try {
        const Sk = await Ck;
        if (null === Sk) return void console.warn(`the texture pack step for ${kk} has no guest context: the pack in play stays`);
        await ek.packForGame(kk, (0, dk.gamePackSource)(Sk), Xk)
      } catch (Sk) {
        console.warn(`the texture pack step for ${kk} failed: the pack in play stays`, Sk)
      }
    }
    async function Pk(kk, ek, Ck, Xk) {
      Kk();
      const Sk = Qk();
      return await Ck(((ek, Ck) => Jk(kk, ek, Sk, Ck))), Uk(kk, ek, Xk(), await Sk)
    }
    let xk = null,
      ck = null;
    async function Ak() {
      if ((null === xk || xk.hasExpired()) && (ck ??= (0, Vk.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((kk => {
          xk = kk
        })).finally((() => {
          ck = null
        })), await ck), null === xk) throw new Error("no guest context to post as");
      return xk.getMetricsCookies()
    }
    async function yk() {
      var kk;
      await (null === (kk = xk) || void 0 === kk ? void 0 : kk.invalidateTrafficCode())
    }
    async function Uk(kk, ek, Ck) {
      let wk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Kk();
      const Yk = null !== wk && void 0 !== wk ? wk : await (0, Vk.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (xk = Yk, Yk.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const dk = await async function(kk, ek, Ck) {
        const Sk = async Sk => {
          const wk = performance.now();
          let Vk;
          try {
            const wk = await Tk.c.matchmakePlayer(kk, ek, Ck, (0, ik.b)(), Sk);
            Vk = "gameServerHost" in wk ? Xk.d.value(wk) : (0, Gk.e)(wk.failReason)
          } catch (dk) {
            Vk = (0, Gk.f)(dk)
          }
          return {
            result: Vk,
            at: performance.now(),
            askedAt: wk
          }
        }, wk = new Gk.d((new AbortController).signal, (() => {})), Vk = await (0, Gk.m)(await Sk(!1), Sk, wk);
        if (!Vk.result.isError()) return Vk.result.getValue();
        const Yk = Vk.result.asError(),
          {
            error: dk
          } = Yk.debugResult;
        if (dk instanceof Error) throw dk;
        if (void 0 !== dk) throw new Error(Yk.message);
        throw new Error(`matchmaking refused: ${Yk.message}`)
      }(Yk, ek, kk), Qk = performance.now(), Jk = Sk.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(dk.gameServerHost);
      if (Jk.isError()) throw new Error(`no socket URL for ${dk.gameServerHost}: ${Jk.asError().message}`);
      const Pk = {
        endpoint: Jk.getValue(),
        gameNameWithVariation: dk.gameNameWithVariation,
        lobbyName: dk.lobbyName
      };
      return {
        target: {
          ...await (0, uk.c)(Yk, Pk, Ck, !1),
          postCookies: Ak
        },
        matchedAt: Qk,
        freshMs: uk.b
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);