export const id = 134;
export const ids = [134, 135];
export const modules = {
  6861: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => Es
    });
    var ks = ts(1438),
      os = ts(1824);
    async function Es(ss, Cs) {
      try {
        return await os.e.getGame(ss, Cs, !0)
      } catch (ts) {
        if ((0, os.g)(ts)) throw ts;
        return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
      }
    }
    async function Ps(ss) {
      const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Cs.status || 403 === Cs.status) return null;
      if (!Cs.ok) throw new Error(`Failed to download the texture pack (${Cs.status})`);
      return await Cs.json()
    }
  },
  11201: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds,
      h: () => zs,
      k: () => hs,
      l: () => xs,
      m: () => qs
    });
    var ks = ts(692),
      os = ts(1455),
      Es = ts(2118);
    const Ps = 5e3;

    function Os(ss) {
      return ss.code !== ks.j.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.kC ? null : void 0 !== ss.debugResult.error ? (0, Es.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === ks.l ? "noServer" : null
    }

    function zs(ss, Cs) {
      return os.e.errorWithCode(ss, ks.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Cs && Number.isFinite(Cs) ? {
          retryAfterMs: Cs
        } : {}
      })
    }

    function hs(ss) {
      return os.e.errorWithCode(String(ss), ks.j.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const ps = new WeakSet;

    function xs(ss) {
      ps.add(ss)
    }
    class Ds {
      constructor(ss, Cs) {
        this.joinSignal = ss, this.onWaiting = Cs, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ps.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const ts = function(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const ks = Math.min(Math.max(ss * 2 ** Cs, 2e3), 15e3);
            return Math.round(ks * (.75 + .5 * ts()))
          }(ss, null === Cs ? this.restartWaits : this.transientWaits),
          ks = performance.now();
        let os;
        return null === Cs ? (this.deadline ??= ks + 18e4, os = this.deadline) : (this.transientDeadline ??= Cs + 6e4, os = this.transientDeadline), ks + ts > os ? "over" : (null === Cs ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, Cs) {
            if (Cs.aborted) return Promise.resolve(!1);
            return new Promise((ts => {
              const ks = () => {
                  clearTimeout(os), ts(!1)
                },
                os = setTimeout((() => {
                  Cs.removeEventListener("abort", ks), ts(!0)
                }), ss);
              Cs.addEventListener("abort", ks, {
                once: !0
              })
            }))
          }(ts, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function qs(ss, Cs, ts) {
      let ks = ss,
        Es = !1;
      for (;;) {
        var zs;
        if (!ks.result.isError()) return ts.placed(), ks;
        const ss = ks.result.asError(),
          {
            retryAfterMs: hs,
            ...ps
          } = ss.debugResult,
          xs = void 0 === hs ? Os(ss) : null;
        if (void 0 === hs && null === xs) return ks;
        const Ds = await ts.waitToAskAgain(null !== hs && void 0 !== hs ? hs : Ps, null === xs ? null : null !== (zs = ks.askedAt) && void 0 !== zs ? zs : ks.at);
        if ("left" === Ds) return null;
        if ("over" === Ds) {
          if (null !== xs && !Es) return ks;
          return {
            result: os.e.errorWithCode(ss.message, ss.code, {
              ...ps,
              serverWaitEnded: !0
            }),
            at: ks.at,
            askedAt: ks.askedAt
          }
        }
        Es ||= null !== xs, ks = await Cs("unreachable" === xs)
      }
    }
  },
  44445: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      gamePackSource: () => os
    });
    var ks = ts(6861);

    function os(ss) {
      return {
        packKey: async Cs => (await (0, ks.e)(ss, Cs)).customTexturePackKey,
        fetchPack: ks.b
      }
    }
  },
  57441: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      fetchGuestContext: () => fs,
      guestJoinTarget: () => Ss,
      guestJoinWithPack: () => Ts,
      guestPackForGame: () => Hs,
      invalidateGuestTrafficCode: () => As
    });
    var ks = ts(1455),
      os = ts(1438),
      Es = ts(1824),
      Ps = ts(91),
      Os = ts(39553),
      zs = ts(11201),
      hs = ts(1350),
      ps = ts(39095),
      xs = ts(44445),
      Ds = ts(44264);

    function qs() {
      if (Ps.featureFlags.useTurnstile) throw new ps.TurnstilePageError
    }

    function fs() {
      return (0, hs.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ss => (console.warn("the guest context didn't load", ss), null)))
    }
    async function Hs(ss, Cs, ts, ks) {
      try {
        const os = await ts;
        if (null === os) return void console.warn(`the texture pack step for ${ss} has no guest context: the pack in play stays`);
        await Cs.packForGame(ss, (0, xs.gamePackSource)(os), ks)
      } catch (os) {
        console.warn(`the texture pack step for ${ss} failed: the pack in play stays`, os)
      }
    }
    async function Ts(ss, Cs, ts, ks) {
      qs();
      const os = fs();
      return await ts(((Cs, ts) => Hs(ss, Cs, os, ts))), Ss(ss, Cs, ks(), await os)
    }
    let Ms = null,
      ws = null;
    async function Xs() {
      if ((null === Ms || Ms.hasExpired()) && (ws ??= (0, hs.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ss => {
          Ms = ss
        })).finally((() => {
          ws = null
        })), await ws), null === Ms) throw new Error("no guest context to post as");
      return Ms.getMetricsCookies()
    }
    async function As() {
      var ss;
      await (null === (ss = Ms) || void 0 === ss ? void 0 : ss.invalidateTrafficCode())
    }
    async function Ss(ss, Cs, ts) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      qs();
      const ps = null !== Ps && void 0 !== Ps ? Ps : await (0, hs.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Ms = ps, ps.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const xs = await async function(ss, Cs, ts) {
        const os = async os => {
          const Ps = performance.now();
          let hs;
          try {
            const Ps = await Es.e.matchmakePlayer(ss, Cs, ts, (0, Os.c)(), os);
            hs = "gameServerHost" in Ps ? ks.e.value(Ps) : (0, zs.h)(Ps.failReason)
          } catch (xs) {
            hs = (0, zs.k)(xs)
          }
          return {
            result: hs,
            at: performance.now(),
            askedAt: Ps
          }
        }, Ps = new zs.d((new AbortController).signal, (() => {})), hs = await (0, zs.m)(await os(!1), os, Ps);
        if (!hs.result.isError()) return hs.result.getValue();
        const ps = hs.result.asError(),
          {
            error: xs
          } = ps.debugResult;
        if (xs instanceof Error) throw xs;
        if (void 0 !== xs) throw new Error(ps.message);
        throw new Error(`matchmaking refused: ${ps.message}`)
      }(ps, Cs, ss), fs = performance.now(), Hs = os.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xs.gameServerHost);
      if (Hs.isError()) throw new Error(`no socket URL for ${xs.gameServerHost}: ${Hs.asError().message}`);
      const Ts = {
        endpoint: Hs.getValue(),
        gameNameWithVariation: xs.gameNameWithVariation,
        lobbyName: xs.lobbyName
      };
      return {
        target: {
          ...await (0, Ds.f)(ps, Ts, ts, !1),
          postCookies: Xs
        },
        matchedAt: fs,
        freshMs: Ds.d
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);