export const id = 149;
export const ids = [149, 150];
export const modules = {
  7447: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      g: () => rT
    });
    var dT = NT(1424),
      yT = NT(1876);
    async function rT(TT, wT) {
      try {
        return await yT.e.getGame(TT, wT, !0)
      } catch (NT) {
        if ((0, yT.h)(NT)) throw NT;
        return console.error("Failed to get game, asking again", NT), await yT.e.getGame(TT, wT, !0)
      }
    }
    async function xT(TT) {
      const wT = await fetch(`${dT.clientSideServerUrls.s3Url}/${TT}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === wT.status || 403 === wT.status) return null;
      if (!wT.ok) throw new Error(`Failed to download the texture pack (${wT.status})`);
      return await wT.json()
    }
  },
  11731: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      h: () => GT,
      l: () => oT,
      m: () => hT,
      q: () => WT
    });
    var dT = NT(714),
      yT = NT(1466),
      rT = NT(2272);
    const xT = 5e3;

    function YT(TT) {
      return TT.code !== dT.r.REQUEST_TO_MATCHMAKING || !0 === TT.debugResult.Vd ? null : void 0 !== TT.debugResult.error ? (0, rT.i)(TT.debugResult.error) ? "unreachable" : null : TT.message === dT.u || TT.message === dT.n ? "noServer" : null
    }

    function GT(TT, wT) {
      return yT.c.errorWithCode(TT, dT.r.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== wT && Number.isFinite(wT) ? {
          retryAfterMs: wT
        } : {}
      })
    }

    function oT(TT) {
      return yT.c.errorWithCode(String(TT), dT.r.REQUEST_TO_MATCHMAKING, {
        error: TT,
        severity: "medium"
      })
    }
    const VT = new WeakSet;

    function hT(TT) {
      VT.add(TT)
    }
    class mT {
      constructor(TT, wT) {
        this.joinSignal = TT, this.onWaiting = wT, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, VT.has(TT) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const NT = function(TT, wT) {
            let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const dT = Math.min(Math.max(TT * 2 ** wT, 2e3), 15e3);
            return Math.round(dT * (.75 + .5 * NT()))
          }(TT, null === wT ? this.restartWaits : this.transientWaits),
          dT = performance.now();
        let yT;
        return null === wT ? (this.deadline ??= dT + 18e4, yT = this.deadline) : (this.transientDeadline ??= wT + 6e4, yT = this.transientDeadline), dT + NT > yT ? "over" : (null === wT ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(TT, wT) {
            if (wT.aborted) return Promise.resolve(!1);
            return new Promise((NT => {
              const dT = () => {
                  clearTimeout(yT), NT(!1)
                },
                yT = setTimeout((() => {
                  wT.removeEventListener("abort", dT), NT(!0)
                }), TT);
              wT.addEventListener("abort", dT, {
                once: !0
              })
            }))
          }(NT, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function WT(TT, wT, NT) {
      let dT = TT,
        rT = !1;
      for (;;) {
        var GT;
        if (!dT.result.isError()) return NT.placed(), dT;
        const TT = dT.result.asError(),
          {
            retryAfterMs: oT,
            ...VT
          } = TT.debugResult,
          hT = void 0 === oT ? YT(TT) : null;
        if (void 0 === oT && null === hT) return dT;
        const mT = await NT.waitToAskAgain(null !== oT && void 0 !== oT ? oT : xT, null === hT ? null : null !== (GT = dT.askedAt) && void 0 !== GT ? GT : dT.at);
        if ("left" === mT) return null;
        if ("over" === mT) {
          if (null !== hT && !rT) return dT;
          return {
            result: yT.c.errorWithCode(TT.message, TT.code, {
              ...VT,
              serverWaitEnded: !0
            }),
            at: dT.at,
            askedAt: dT.askedAt
          }
        }
        rT ||= null !== hT, dT = await wT("unreachable" === hT)
      }
    }
  },
  42238: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      gamePackSource: () => yT
    });
    var dT = NT(7447);

    function yT(TT) {
      return {
        packKey: async wT => (await (0, dT.g)(TT, wT)).customTexturePackKey,
        fetchPack: dT.d
      }
    }
  },
  54355: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      fetchGuestContext: () => BT,
      guestJoinTarget: () => uT,
      guestJoinWithPack: () => RT,
      guestPackForGame: () => FT,
      invalidateGuestTrafficCode: () => MT
    });
    var dT = NT(1466),
      yT = NT(1424),
      rT = NT(1876),
      xT = NT(120),
      YT = NT(40212),
      GT = NT(11731),
      oT = NT(1345),
      VT = NT(39829),
      hT = NT(42238),
      mT = NT(42007);

    function WT() {
      if (xT.featureFlags.useTurnstile) throw new VT.TurnstilePageError
    }

    function BT() {
      return (0, oT.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((TT => (console.warn("the guest context didn't load", TT), null)))
    }
    async function FT(TT, wT, NT, dT) {
      try {
        const yT = await NT;
        if (null === yT) return void console.warn(`the texture pack step for ${TT} has no guest context: the pack in play stays`);
        await wT.packForGame(TT, (0, hT.gamePackSource)(yT), dT)
      } catch (yT) {
        console.warn(`the texture pack step for ${TT} failed: the pack in play stays`, yT)
      }
    }
    async function RT(TT, wT, NT, dT) {
      WT();
      const yT = BT();
      return await NT(((wT, NT) => FT(TT, wT, yT, NT))), uT(TT, wT, dT(), await yT)
    }
    let ST = null,
      AT = null;
    async function DT() {
      if ((null === ST || ST.hasExpired()) && (AT ??= (0, oT.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((TT => {
          ST = TT
        })).finally((() => {
          AT = null
        })), await AT), null === ST) throw new Error("no guest context to post as");
      return ST.getMetricsCookies()
    }
    async function MT() {
      var TT;
      await (null === (TT = ST) || void 0 === TT ? void 0 : TT.invalidateTrafficCode())
    }
    async function uT(TT, wT, NT) {
      let xT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      WT();
      const VT = null !== xT && void 0 !== xT ? xT : await (0, oT.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (ST = VT, VT.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const hT = await async function(TT, wT, NT) {
        const yT = async yT => {
          const xT = performance.now();
          let oT;
          try {
            const xT = await rT.e.matchmakePlayer(TT, wT, NT, (0, YT.e)(), yT);
            oT = "gameServerHost" in xT ? dT.c.value(xT) : (0, GT.h)(xT.failReason)
          } catch (hT) {
            oT = (0, GT.l)(hT)
          }
          return {
            result: oT,
            at: performance.now(),
            askedAt: xT
          }
        }, xT = new GT.d((new AbortController).signal, (() => {})), oT = await (0, GT.q)(await yT(!1), yT, xT);
        if (!oT.result.isError()) return oT.result.getValue();
        const VT = oT.result.asError(),
          {
            error: hT
          } = VT.debugResult;
        if (hT instanceof Error) throw hT;
        if (void 0 !== hT) throw new Error(VT.message);
        throw new Error(`matchmaking refused: ${VT.message}`)
      }(VT, wT, TT), BT = performance.now(), FT = yT.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(hT.gameServerHost);
      if (FT.isError()) throw new Error(`no socket URL for ${hT.gameServerHost}: ${FT.asError().message}`);
      const RT = {
        endpoint: FT.getValue(),
        gameNameWithVariation: hT.gameNameWithVariation,
        lobbyName: hT.lobbyName
      };
      return {
        target: {
          ...await (0, mT.c)(VT, RT, NT, !1),
          postCookies: DT
        },
        matchedAt: BT,
        freshMs: mT.b
      }
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);