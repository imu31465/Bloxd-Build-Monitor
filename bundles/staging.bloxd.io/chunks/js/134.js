export const id = 134;
export const ids = [134, 135];
export const modules = {
  6691: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys
    });
    var Ps = qs(1480),
      as = qs(1831);
    async function Ys(ss, Ms) {
      try {
        return await as.e.getGame(ss, Ms, !0)
      } catch (qs) {
        if ((0, as.f)(qs)) throw qs;
        return console.error("Failed to get game, asking again", qs), await as.e.getGame(ss, Ms, !0)
      }
    }
    async function bs(ss) {
      const Ms = await fetch(`${Ps.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ms.status || 403 === Ms.status) return null;
      if (!Ms.ok) throw new Error(`Failed to download the texture pack (${Ms.status})`);
      return await Ms.json()
    }
  },
  10954: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      h: () => vs,
      l: () => Fs,
      o: () => Xs,
      p: () => os
    });
    var Ps = qs(753),
      as = qs(1504),
      Ys = qs(2161);
    const bs = 5e3;

    function gs(ss) {
      return ss.code !== Ps.h.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.PM ? null : void 0 !== ss.debugResult.error ? (0, Ys.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === Ps.i ? "noServer" : null
    }

    function vs(ss, Ms) {
      return as.b.errorWithCode(ss, Ps.h.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Ms && Number.isFinite(Ms) ? {
          retryAfterMs: Ms
        } : {}
      })
    }

    function Fs(ss) {
      return as.b.errorWithCode(String(ss), Ps.h.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const zs = new WeakSet;

    function Xs(ss) {
      zs.add(ss)
    }
    class ds {
      constructor(ss, Ms) {
        this.joinSignal = ss, this.onWaiting = Ms, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, zs.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const qs = function(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Ps = Math.min(Math.max(ss * 2 ** Ms, 2e3), 15e3);
            return Math.round(Ps * (.75 + .5 * qs()))
          }(ss, null === Ms ? this.restartWaits : this.transientWaits),
          Ps = performance.now();
        let as;
        return null === Ms ? (this.deadline ??= Ps + 18e4, as = this.deadline) : (this.transientDeadline ??= Ms + 6e4, as = this.transientDeadline), Ps + qs > as ? "over" : (null === Ms ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, Ms) {
            if (Ms.aborted) return Promise.resolve(!1);
            return new Promise((qs => {
              const Ps = () => {
                  clearTimeout(as), qs(!1)
                },
                as = setTimeout((() => {
                  Ms.removeEventListener("abort", Ps), qs(!0)
                }), ss);
              Ms.addEventListener("abort", Ps, {
                once: !0
              })
            }))
          }(qs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function os(ss, Ms, qs) {
      let Ps = ss,
        Ys = !1;
      for (;;) {
        var vs;
        if (!Ps.result.isError()) return qs.placed(), Ps;
        const ss = Ps.result.asError(),
          {
            retryAfterMs: Fs,
            ...zs
          } = ss.debugResult,
          Xs = void 0 === Fs ? gs(ss) : null;
        if (void 0 === Fs && null === Xs) return Ps;
        const ds = await qs.waitToAskAgain(null !== Fs && void 0 !== Fs ? Fs : bs, null === Xs ? null : null !== (vs = Ps.askedAt) && void 0 !== vs ? vs : Ps.at);
        if ("left" === ds) return null;
        if ("over" === ds) {
          if (null !== Xs && !Ys) return Ps;
          return {
            result: as.b.errorWithCode(ss.message, ss.code, {
              ...zs,
              serverWaitEnded: !0
            }),
            at: Ps.at,
            askedAt: Ps.askedAt
          }
        }
        Ys ||= null !== Xs, Ps = await Ms("unreachable" === Xs)
      }
    }
  },
  44394: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      gamePackSource: () => as
    });
    var Ps = qs(6691);

    function as(ss) {
      return {
        packKey: async Ms => (await (0, Ps.d)(ss, Ms)).customTexturePackKey,
        fetchPack: Ps.b
      }
    }
  },
  57464: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      fetchGuestContext: () => Bs,
      guestJoinTarget: () => Us,
      guestJoinWithPack: () => is,
      guestPackForGame: () => Os,
      invalidateGuestTrafficCode: () => Zs
    });
    var Ps = qs(1504),
      as = qs(1480),
      Ys = qs(1831),
      bs = qs(90),
      gs = qs(39439),
      vs = qs(10954),
      Fs = qs(1377),
      zs = qs(38943),
      Xs = qs(44394),
      ds = qs(44226);

    function os() {
      if (bs.featureFlags.useTurnstile) throw new zs.TurnstilePageError
    }

    function Bs() {
      return (0, Fs.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ss => (console.warn("the guest context didn't load", ss), null)))
    }
    async function Os(ss, Ms, qs, Ps) {
      try {
        const as = await qs;
        if (null === as) return void console.warn(`the texture pack step for ${ss} has no guest context: the pack in play stays`);
        await Ms.packForGame(ss, (0, Xs.gamePackSource)(as), Ps)
      } catch (as) {
        console.warn(`the texture pack step for ${ss} failed: the pack in play stays`, as)
      }
    }
    async function is(ss, Ms, qs, Ps) {
      os();
      const as = Bs();
      return await qs(((Ms, qs) => Os(ss, Ms, as, qs))), Us(ss, Ms, Ps(), await as)
    }
    let Ds = null,
      ts = null;
    async function Gs() {
      if ((null === Ds || Ds.hasExpired()) && (ts ??= (0, Fs.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ss => {
          Ds = ss
        })).finally((() => {
          ts = null
        })), await ts), null === Ds) throw new Error("no guest context to post as");
      return Ds.getMetricsCookies()
    }
    async function Zs() {
      var ss;
      await (null === (ss = Ds) || void 0 === ss ? void 0 : ss.invalidateTrafficCode())
    }
    async function Us(ss, Ms, qs) {
      let bs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      os();
      const zs = null !== bs && void 0 !== bs ? bs : await (0, Fs.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Ds = zs, zs.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Xs = await async function(ss, Ms, qs) {
        const as = async as => {
          const bs = performance.now();
          let Fs;
          try {
            const bs = await Ys.e.matchmakePlayer(ss, Ms, qs, (0, gs.c)(), as);
            Fs = "gameServerHost" in bs ? Ps.b.value(bs) : (0, vs.h)(bs.failReason)
          } catch (Xs) {
            Fs = (0, vs.l)(Xs)
          }
          return {
            result: Fs,
            at: performance.now(),
            askedAt: bs
          }
        }, bs = new vs.e((new AbortController).signal, (() => {})), Fs = await (0, vs.p)(await as(!1), as, bs);
        if (!Fs.result.isError()) return Fs.result.getValue();
        const zs = Fs.result.asError(),
          {
            error: Xs
          } = zs.debugResult;
        if (Xs instanceof Error) throw Xs;
        if (void 0 !== Xs) throw new Error(zs.message);
        throw new Error(`matchmaking refused: ${zs.message}`)
      }(zs, Ms, ss), Bs = performance.now(), Os = as.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Xs.gameServerHost);
      if (Os.isError()) throw new Error(`no socket URL for ${Xs.gameServerHost}: ${Os.asError().message}`);
      const is = {
        endpoint: Os.getValue(),
        gameNameWithVariation: Xs.gameNameWithVariation,
        lobbyName: Xs.lobbyName
      };
      return {
        target: {
          ...await (0, ds.c)(zs, is, qs, !1),
          postCookies: Gs
        },
        matchedAt: Bs,
        freshMs: ds.b
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);