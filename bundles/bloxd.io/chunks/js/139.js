export const id = 139;
export const ids = [139, 140];
export const modules = {
  7266: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => cs
    });
    var us = Gs(1396),
      ns = Gs(1798);
    async function cs(ss, ws) {
      try {
        return await ns.e.getGame(ss, ws, !0)
      } catch (Gs) {
        if ((0, ns.h)(Gs)) throw Gs;
        return console.error("Failed to get game, asking again", Gs), await ns.e.getGame(ss, ws, !0)
      }
    }
    async function Es(ss) {
      const ws = await fetch(`${us.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ws.status || 403 === ws.status) return null;
      if (!ws.ok) throw new Error(`Failed to download the texture pack (${ws.status})`);
      return await ws.json()
    }
  },
  11561: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      e: () => bs,
      g: () => os,
      i: () => Us,
      k: () => xs
    });
    var us = Gs(676),
      ns = Gs(1428),
      cs = Gs(2128);
    const Es = 5e3;

    function Ks(ss) {
      return ss.code !== us.p.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.Kc ? null : void 0 !== ss.debugResult.error ? (0, cs.c)(ss.debugResult.error) ? "unreachable" : null : ss.message === us.s || ss.message === us.o ? "noServer" : null
    }

    function bs(ss, ws) {
      return ns.b.errorWithCode(ss, us.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ws && Number.isFinite(ws) ? {
          retryAfterMs: ws
        } : {}
      })
    }

    function os(ss) {
      return ns.b.errorWithCode(String(ss), us.p.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const Zs = new WeakSet;

    function Us(ss) {
      Zs.add(ss)
    }
    class Ps {
      constructor(ss, ws) {
        this.joinSignal = ss, this.onWaiting = ws, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Zs.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Gs = function(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const us = Math.min(Math.max(ss * 2 ** ws, 2e3), 15e3);
            return Math.round(us * (.75 + .5 * Gs()))
          }(ss, null === ws ? this.restartWaits : this.transientWaits),
          us = performance.now();
        let ns;
        return null === ws ? (this.deadline ??= us + 18e4, ns = this.deadline) : (this.transientDeadline ??= ws + 6e4, ns = this.transientDeadline), us + Gs > ns ? "over" : (null === ws ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, ws) {
            if (ws.aborted) return Promise.resolve(!1);
            return new Promise((Gs => {
              const us = () => {
                  clearTimeout(ns), Gs(!1)
                },
                ns = setTimeout((() => {
                  ws.removeEventListener("abort", us), Gs(!0)
                }), ss);
              ws.addEventListener("abort", us, {
                once: !0
              })
            }))
          }(Gs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function xs(ss, ws, Gs) {
      let us = ss,
        cs = !1;
      for (;;) {
        var bs;
        if (!us.result.isError()) return Gs.placed(), us;
        const ss = us.result.asError(),
          {
            retryAfterMs: os,
            ...Zs
          } = ss.debugResult,
          Us = void 0 === os ? Ks(ss) : null;
        if (void 0 === os && null === Us) return us;
        const Ps = await Gs.waitToAskAgain(null !== os && void 0 !== os ? os : Es, null === Us ? null : null !== (bs = us.askedAt) && void 0 !== bs ? bs : us.at);
        if ("left" === Ps) return null;
        if ("over" === Ps) {
          if (null !== Us && !cs) return us;
          return {
            result: ns.b.errorWithCode(ss.message, ss.code, {
              ...Zs,
              serverWaitEnded: !0
            }),
            at: us.at,
            askedAt: us.askedAt
          }
        }
        cs ||= null !== Us, us = await ws("unreachable" === Us)
      }
    }
  },
  45333: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      gamePackSource: () => ns
    });
    var us = Gs(7266);

    function ns(ss) {
      return {
        packKey: async ws => (await (0, us.e)(ss, ws)).customTexturePackKey,
        fetchPack: us.d
      }
    }
  },
  58448: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      fetchGuestContext: () => qs,
      guestJoinTarget: () => gs,
      guestJoinWithPack: () => Qs,
      guestPackForGame: () => ks,
      invalidateGuestTrafficCode: () => ms
    });
    var us = Gs(1428),
      ns = Gs(1396),
      cs = Gs(1798),
      Es = Gs(100),
      Ks = Gs(40362),
      bs = Gs(11561),
      os = Gs(1315),
      Zs = Gs(39889),
      Us = Gs(45333),
      Ps = Gs(45182);

    function xs() {
      if (Es.featureFlags.useTurnstile) throw new Zs.TurnstilePageError
    }

    function qs() {
      return (0, os.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ss => (console.warn("the guest context didn't load", ss), null)))
    }
    async function ks(ss, ws, Gs, us) {
      try {
        const ns = await Gs;
        if (null === ns) return void console.warn(`the texture pack step for ${ss} has no guest context: the pack in play stays`);
        await ws.packForGame(ss, (0, Us.gamePackSource)(ns), us)
      } catch (ns) {
        console.warn(`the texture pack step for ${ss} failed: the pack in play stays`, ns)
      }
    }
    async function Qs(ss, ws, Gs, us) {
      xs();
      const ns = qs();
      return await Gs(((ws, Gs) => ks(ss, ws, ns, Gs))), gs(ss, ws, us(), await ns)
    }
    let Ms = null,
      ls = null;
    async function Cs() {
      if ((null === Ms || Ms.hasExpired()) && (ls ??= (0, os.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ss => {
          Ms = ss
        })).finally((() => {
          ls = null
        })), await ls), null === Ms) throw new Error("no guest context to post as");
      return Ms.getMetricsCookies()
    }
    async function ms() {
      var ss;
      await (null === (ss = Ms) || void 0 === ss ? void 0 : ss.invalidateTrafficCode())
    }
    async function gs(ss, ws, Gs) {
      let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      xs();
      const Zs = null !== Es && void 0 !== Es ? Es : await (0, os.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Ms = Zs, Zs.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Us = await async function(ss, ws, Gs) {
        const ns = async ns => {
          const Es = performance.now();
          let os;
          try {
            const Es = await cs.e.matchmakePlayer(ss, ws, Gs, (0, Ks.e)(), ns);
            os = "gameServerHost" in Es ? us.b.value(Es) : (0, bs.e)(Es.failReason)
          } catch (Us) {
            os = (0, bs.g)(Us)
          }
          return {
            result: os,
            at: performance.now(),
            askedAt: Es
          }
        }, Es = new bs.d((new AbortController).signal, (() => {})), os = await (0, bs.k)(await ns(!1), ns, Es);
        if (!os.result.isError()) return os.result.getValue();
        const Zs = os.result.asError(),
          {
            error: Us
          } = Zs.debugResult;
        if (Us instanceof Error) throw Us;
        if (void 0 !== Us) throw new Error(Zs.message);
        throw new Error(`matchmaking refused: ${Zs.message}`)
      }(Zs, ws, ss), qs = performance.now(), ks = ns.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Us.gameServerHost);
      if (ks.isError()) throw new Error(`no socket URL for ${Us.gameServerHost}: ${ks.asError().message}`);
      const Qs = {
        endpoint: ks.getValue(),
        gameNameWithVariation: Us.gameNameWithVariation,
        lobbyName: Us.lobbyName
      };
      return {
        target: {
          ...await (0, Ps.d)(Zs, Qs, Gs, !1),
          postCookies: Cs
        },
        matchedAt: qs,
        freshMs: Ps.c
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);