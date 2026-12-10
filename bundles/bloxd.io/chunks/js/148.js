export const id = 148;
export const ids = [148, 149];
export const modules = {
  7195: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      d: () => Vr
    });
    var mr = or(1343),
      xr = or(1793);
    async function Vr(rr, Wr) {
      try {
        return await xr.e.getGame(rr, Wr, !0)
      } catch (or) {
        if ((0, xr.g)(or)) throw or;
        return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
      }
    }
    async function Zr(rr) {
      const Wr = await fetch(`${mr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Wr.status || 403 === Wr.status) return null;
      if (!Wr.ok) throw new Error(`Failed to download the texture pack (${Wr.status})`);
      return await Wr.json()
    }
  },
  11565: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Sr,
      d: () => Rr,
      e: () => gr,
      h: () => nr,
      j: () => Er
    });
    var mr = or(684),
      xr = or(1374),
      Vr = or(2132);
    const Zr = 5e3;

    function dr(rr) {
      return rr.code !== mr.m.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.uW ? null : void 0 !== rr.debugResult.error ? (0, Vr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === mr.n || rr.message === mr.l ? "noServer" : null
    }

    function Rr(rr, Wr) {
      return xr.b.errorWithCode(rr, mr.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Wr && Number.isFinite(Wr) ? {
          retryAfterMs: Wr
        } : {}
      })
    }

    function gr(rr) {
      return xr.b.errorWithCode(String(rr), mr.m.REQUEST_TO_MATCHMAKING, {
        error: rr,
        severity: "medium"
      })
    }
    const Xr = new WeakSet;

    function nr(rr) {
      Xr.add(rr)
    }
    class Sr {
      constructor(rr, Wr) {
        this.joinSignal = rr, this.onWaiting = Wr, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Xr.has(rr) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const or = function(rr, Wr) {
            let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const mr = Math.min(Math.max(rr * 2 ** Wr, 2e3), 15e3);
            return Math.round(mr * (.75 + .5 * or()))
          }(rr, null === Wr ? this.restartWaits : this.transientWaits),
          mr = performance.now();
        let xr;
        return null === Wr ? (this.deadline ??= mr + 18e4, xr = this.deadline) : (this.transientDeadline ??= Wr + 6e4, xr = this.transientDeadline), mr + or > xr ? "over" : (null === Wr ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(rr, Wr) {
            if (Wr.aborted) return Promise.resolve(!1);
            return new Promise((or => {
              const mr = () => {
                  clearTimeout(xr), or(!1)
                },
                xr = setTimeout((() => {
                  Wr.removeEventListener("abort", mr), or(!0)
                }), rr);
              Wr.addEventListener("abort", mr, {
                once: !0
              })
            }))
          }(or, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Er(rr, Wr, or) {
      let mr = rr,
        Vr = !1;
      for (;;) {
        var Rr;
        if (!mr.result.isError()) return or.placed(), mr;
        const rr = mr.result.asError(),
          {
            retryAfterMs: gr,
            ...Xr
          } = rr.debugResult,
          nr = void 0 === gr ? dr(rr) : null;
        if (void 0 === gr && null === nr) return mr;
        const Sr = await or.waitToAskAgain(null !== gr && void 0 !== gr ? gr : Zr, null === nr ? null : null !== (Rr = mr.askedAt) && void 0 !== Rr ? Rr : mr.at);
        if ("left" === Sr) return null;
        if ("over" === Sr) {
          if (null !== nr && !Vr) return mr;
          return {
            result: xr.b.errorWithCode(rr.message, rr.code, {
              ...Xr,
              serverWaitEnded: !0
            }),
            at: mr.at,
            askedAt: mr.askedAt
          }
        }
        Vr ||= null !== nr, mr = await Wr("unreachable" === nr)
      }
    }
  },
  42300: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      gamePackSource: () => xr
    });
    var mr = or(7195);

    function xr(rr) {
      return {
        packKey: async Wr => (await (0, mr.d)(rr, Wr)).customTexturePackKey,
        fetchPack: mr.c
      }
    }
  },
  54212: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      fetchGuestContext: () => Br,
      guestJoinTarget: () => Lr,
      guestJoinWithPack: () => Ur,
      guestPackForGame: () => Nr,
      invalidateGuestTrafficCode: () => Kr
    });
    var mr = or(1374),
      xr = or(1343),
      Vr = or(1793),
      Zr = or(103),
      dr = or(40244),
      Rr = or(11565),
      gr = or(1270),
      Xr = or(39816),
      nr = or(42300),
      Sr = or(42075);

    function Er() {
      if (Zr.featureFlags.useTurnstile) throw new Xr.TurnstilePageError
    }

    function Br() {
      return (0, gr.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((rr => (console.warn("the guest context didn't load", rr), null)))
    }
    async function Nr(rr, Wr, or, mr) {
      try {
        const xr = await or;
        if (null === xr) return void console.warn(`the texture pack step for ${rr} has no guest context: the pack in play stays`);
        await Wr.packForGame(rr, (0, nr.gamePackSource)(xr), mr)
      } catch (xr) {
        console.warn(`the texture pack step for ${rr} failed: the pack in play stays`, xr)
      }
    }
    async function Ur(rr, Wr, or, mr) {
      Er();
      const xr = Br();
      return await or(((Wr, or) => Nr(rr, Wr, xr, or))), Lr(rr, Wr, mr(), await xr)
    }
    let zr = null,
      Dr = null;
    async function pr() {
      if ((null === zr || zr.hasExpired()) && (Dr ??= (0, gr.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((rr => {
          zr = rr
        })).finally((() => {
          Dr = null
        })), await Dr), null === zr) throw new Error("no guest context to post as");
      return zr.getMetricsCookies()
    }
    async function Kr() {
      var rr;
      await (null === (rr = zr) || void 0 === rr ? void 0 : rr.invalidateTrafficCode())
    }
    async function Lr(rr, Wr, or) {
      let Zr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Er();
      const Xr = null !== Zr && void 0 !== Zr ? Zr : await (0, gr.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (zr = Xr, Xr.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const nr = await async function(rr, Wr, or) {
        const xr = async xr => {
          const Zr = performance.now();
          let gr;
          try {
            const Zr = await Vr.e.matchmakePlayer(rr, Wr, or, (0, dr.d)(), xr);
            gr = "gameServerHost" in Zr ? mr.b.value(Zr) : (0, Rr.d)(Zr.failReason)
          } catch (nr) {
            gr = (0, Rr.e)(nr)
          }
          return {
            result: gr,
            at: performance.now(),
            askedAt: Zr
          }
        }, Zr = new Rr.c((new AbortController).signal, (() => {})), gr = await (0, Rr.j)(await xr(!1), xr, Zr);
        if (!gr.result.isError()) return gr.result.getValue();
        const Xr = gr.result.asError(),
          {
            error: nr
          } = Xr.debugResult;
        if (nr instanceof Error) throw nr;
        if (void 0 !== nr) throw new Error(Xr.message);
        throw new Error(`matchmaking refused: ${Xr.message}`)
      }(Xr, Wr, rr), Br = performance.now(), Nr = xr.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(nr.gameServerHost);
      if (Nr.isError()) throw new Error(`no socket URL for ${nr.gameServerHost}: ${Nr.asError().message}`);
      const Ur = {
        endpoint: Nr.getValue(),
        gameNameWithVariation: nr.gameNameWithVariation,
        lobbyName: nr.lobbyName
      };
      return {
        target: {
          ...await (0, Sr.g)(Xr, Ur, or, !1),
          postCookies: pr
        },
        matchedAt: Br,
        freshMs: Sr.e
      }
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);