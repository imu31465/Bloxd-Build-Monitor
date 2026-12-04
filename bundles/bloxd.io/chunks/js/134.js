export const id = 134;
export const ids = [134, 135];
export const modules = {
  6785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Gs
    });
    var fs = xs(1429),
      Bs = xs(1831);
    async function Gs(ss, ds) {
      try {
        return await Bs.b.getGame(ss, ds, !0)
      } catch (xs) {
        if ((0, Bs.f)(xs)) throw xs;
        return console.error("Failed to get game, asking again", xs), await Bs.b.getGame(ss, ds, !0)
      }
    }
    async function Ys(ss) {
      const ds = await fetch(`${fs.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ds.status || 403 === ds.status) return null;
      if (!ds.ok) throw new Error(`Failed to download the texture pack (${ds.status})`);
      return await ds.json()
    }
  },
  11030: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      g: () => rs,
      k: () => Es,
      l: () => Ns,
      m: () => ws
    });
    var fs = xs(724),
      Bs = xs(1469),
      Gs = xs(2150);
    const Ys = 5e3;

    function Xs(ss) {
      return ss.code !== fs.i.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.Wj ? null : void 0 !== ss.debugResult.error ? (0, Gs.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === fs.j ? "noServer" : null
    }

    function rs(ss, ds) {
      return Bs.c.errorWithCode(ss, fs.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ds && Number.isFinite(ds) ? {
          retryAfterMs: ds
        } : {}
      })
    }

    function Es(ss) {
      return Bs.c.errorWithCode(String(ss), fs.i.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const qs = new WeakSet;

    function Ns(ss) {
      qs.add(ss)
    }
    class Ks {
      constructor(ss, ds) {
        this.joinSignal = ss, this.onWaiting = ds, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, qs.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const xs = function(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const fs = Math.min(Math.max(ss * 2 ** ds, 2e3), 15e3);
            return Math.round(fs * (.75 + .5 * xs()))
          }(ss, null === ds ? this.restartWaits : this.transientWaits),
          fs = performance.now();
        let Bs;
        return null === ds ? (this.deadline ??= fs + 18e4, Bs = this.deadline) : (this.transientDeadline ??= ds + 6e4, Bs = this.transientDeadline), fs + xs > Bs ? "over" : (null === ds ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, ds) {
            if (ds.aborted) return Promise.resolve(!1);
            return new Promise((xs => {
              const fs = () => {
                  clearTimeout(Bs), xs(!1)
                },
                Bs = setTimeout((() => {
                  ds.removeEventListener("abort", fs), xs(!0)
                }), ss);
              ds.addEventListener("abort", fs, {
                once: !0
              })
            }))
          }(xs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function ws(ss, ds, xs) {
      let fs = ss,
        Gs = !1;
      for (;;) {
        var rs;
        if (!fs.result.isError()) return xs.placed(), fs;
        const ss = fs.result.asError(),
          {
            retryAfterMs: Es,
            ...qs
          } = ss.debugResult,
          Ns = void 0 === Es ? Xs(ss) : null;
        if (void 0 === Es && null === Ns) return fs;
        const Ks = await xs.waitToAskAgain(null !== Es && void 0 !== Es ? Es : Ys, null === Ns ? null : null !== (rs = fs.askedAt) && void 0 !== rs ? rs : fs.at);
        if ("left" === Ks) return null;
        if ("over" === Ks) {
          if (null !== Ns && !Gs) return fs;
          return {
            result: Bs.c.errorWithCode(ss.message, ss.code, {
              ...qs,
              serverWaitEnded: !0
            }),
            at: fs.at,
            askedAt: fs.askedAt
          }
        }
        Gs ||= null !== Ns, fs = await ds("unreachable" === Ns)
      }
    }
  },
  44637: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      gamePackSource: () => Bs
    });
    var fs = xs(6785);

    function Bs(ss) {
      return {
        packKey: async ds => (await (0, fs.f)(ss, ds)).customTexturePackKey,
        fetchPack: fs.b
      }
    }
  },
  57478: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      fetchGuestContext: () => Ls,
      guestJoinTarget: () => gs,
      guestJoinWithPack: () => Fs,
      guestPackForGame: () => Vs,
      invalidateGuestTrafficCode: () => us
    });
    var fs = xs(1469),
      Bs = xs(1429),
      Gs = xs(1831),
      Ys = xs(117),
      Xs = xs(39636),
      rs = xs(11030),
      Es = xs(1339),
      qs = xs(39171),
      Ns = xs(44637),
      Ks = xs(44480);

    function ws() {
      if (Ys.featureFlags.useTurnstile) throw new qs.TurnstilePageError
    }

    function Ls() {
      return (0, Es.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ss => (console.warn("the guest context didn't load", ss), null)))
    }
    async function Vs(ss, ds, xs, fs) {
      try {
        const Bs = await xs;
        if (null === Bs) return void console.warn(`the texture pack step for ${ss} has no guest context: the pack in play stays`);
        await ds.packForGame(ss, (0, Ns.gamePackSource)(Bs), fs)
      } catch (Bs) {
        console.warn(`the texture pack step for ${ss} failed: the pack in play stays`, Bs)
      }
    }
    async function Fs(ss, ds, xs, fs) {
      ws();
      const Bs = Ls();
      return await xs(((ds, xs) => Vs(ss, ds, Bs, xs))), gs(ss, ds, fs(), await Bs)
    }
    let is = null,
      Os = null;
    async function ps() {
      if ((null === is || is.hasExpired()) && (Os ??= (0, Es.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ss => {
          is = ss
        })).finally((() => {
          Os = null
        })), await Os), null === is) throw new Error("no guest context to post as");
      return is.getMetricsCookies()
    }
    async function us() {
      var ss;
      await (null === (ss = is) || void 0 === ss ? void 0 : ss.invalidateTrafficCode())
    }
    async function gs(ss, ds, xs) {
      let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      ws();
      const qs = null !== Ys && void 0 !== Ys ? Ys : await (0, Es.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (is = qs, qs.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Ns = await async function(ss, ds, xs) {
        const Bs = async Bs => {
          const Ys = performance.now();
          let Es;
          try {
            const Ys = await Gs.b.matchmakePlayer(ss, ds, xs, (0, Xs.c)(), Bs);
            Es = "gameServerHost" in Ys ? fs.c.value(Ys) : (0, rs.g)(Ys.failReason)
          } catch (Ns) {
            Es = (0, rs.k)(Ns)
          }
          return {
            result: Es,
            at: performance.now(),
            askedAt: Ys
          }
        }, Ys = new rs.e((new AbortController).signal, (() => {})), Es = await (0, rs.m)(await Bs(!1), Bs, Ys);
        if (!Es.result.isError()) return Es.result.getValue();
        const qs = Es.result.asError(),
          {
            error: Ns
          } = qs.debugResult;
        if (Ns instanceof Error) throw Ns;
        if (void 0 !== Ns) throw new Error(qs.message);
        throw new Error(`matchmaking refused: ${qs.message}`)
      }(qs, ds, ss), Ls = performance.now(), Vs = Bs.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ns.gameServerHost);
      if (Vs.isError()) throw new Error(`no socket URL for ${Ns.gameServerHost}: ${Vs.asError().message}`);
      const Fs = {
        endpoint: Vs.getValue(),
        gameNameWithVariation: Ns.gameNameWithVariation,
        lobbyName: Ns.lobbyName
      };
      return {
        target: {
          ...await (0, Ks.h)(qs, Fs, xs, !1),
          postCookies: ps
        },
        matchedAt: Ls,
        freshMs: Ks.d
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);