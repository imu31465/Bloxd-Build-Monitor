export const id = 161;
export const ids = [161, 162];
export const modules = {
  7989: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      e: () => uw
    });
    var Fw = Uw(1538),
      Dw = Uw(1998);
    async function uw(ww, Pw) {
      try {
        return await Dw.e.getGame(ww, Pw, !0)
      } catch (Uw) {
        if ((0, Dw.i)(Uw)) throw Uw;
        return console.error("Failed to get game, asking again", Uw), await Dw.e.getGame(ww, Pw, !0)
      }
    }
    async function jw(ww) {
      const Pw = await fetch(`${Fw.clientSideServerUrls.s3Url}/${ww}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Pw.status || 403 === Pw.status) return null;
      if (!Pw.ok) throw new Error(`Failed to download the texture pack (${Pw.status})`);
      return await Pw.json()
    }
  },
  12477: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      g: () => ow,
      i: () => Lw,
      m: () => tw,
      o: () => Qw
    });
    var Fw = Uw(776),
      Dw = Uw(1573),
      uw = Uw(2410);
    const jw = 5e3;

    function pw(ww) {
      return ww.code !== Fw.n.REQUEST_TO_MATCHMAKING || !0 === ww.debugResult.bP ? null : void 0 !== ww.debugResult.error ? (0, uw.d)(ww.debugResult.error) ? "unreachable" : null : ww.message === Fw.q || ww.message === Fw.k ? "noServer" : null
    }

    function ow(ww, Pw) {
      return Dw.e.errorWithCode(ww, Fw.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Pw && Number.isFinite(Pw) ? {
          retryAfterMs: Pw
        } : {}
      })
    }

    function Lw(ww) {
      return Dw.e.errorWithCode(String(ww), Fw.n.REQUEST_TO_MATCHMAKING, {
        error: ww,
        severity: "medium"
      })
    }
    const Kw = new WeakSet;

    function tw(ww) {
      Kw.add(ww)
    }
    class ew {
      constructor(ww, Pw) {
        this.joinSignal = ww, this.onWaiting = Pw, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Kw.has(ww) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Uw = function(ww, Pw) {
            let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Fw = Math.min(Math.max(ww * 2 ** Pw, 2e3), 15e3);
            return Math.round(Fw * (.75 + .5 * Uw()))
          }(ww, null === Pw ? this.restartWaits : this.transientWaits),
          Fw = performance.now();
        let Dw;
        return null === Pw ? (this.deadline ??= Fw + 18e4, Dw = this.deadline) : (this.transientDeadline ??= Pw + 6e4, Dw = this.transientDeadline), Fw + Uw > Dw ? "over" : (null === Pw ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ww, Pw) {
            if (Pw.aborted) return Promise.resolve(!1);
            return new Promise((Uw => {
              const Fw = () => {
                  clearTimeout(Dw), Uw(!1)
                },
                Dw = setTimeout((() => {
                  Pw.removeEventListener("abort", Fw), Uw(!0)
                }), ww);
              Pw.addEventListener("abort", Fw, {
                once: !0
              })
            }))
          }(Uw, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Qw(ww, Pw, Uw) {
      let Fw = ww,
        uw = !1;
      for (;;) {
        var ow;
        if (!Fw.result.isError()) return Uw.placed(), Fw;
        const ww = Fw.result.asError(),
          {
            retryAfterMs: Lw,
            ...Kw
          } = ww.debugResult,
          tw = void 0 === Lw ? pw(ww) : null;
        if (void 0 === Lw && null === tw) return Fw;
        const ew = await Uw.waitToAskAgain(null !== Lw && void 0 !== Lw ? Lw : jw, null === tw ? null : null !== (ow = Fw.askedAt) && void 0 !== ow ? ow : Fw.at);
        if ("left" === ew) return null;
        if ("over" === ew) {
          if (null !== tw && !uw) return Fw;
          return {
            result: Dw.e.errorWithCode(ww.message, ww.code, {
              ...Kw,
              serverWaitEnded: !0
            }),
            at: Fw.at,
            askedAt: Fw.askedAt
          }
        }
        uw ||= null !== tw, Fw = await Pw("unreachable" === tw)
      }
    }
  },
  44098: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      gamePackSource: () => Dw
    });
    var Fw = Uw(7989);

    function Dw(ww) {
      return {
        packKey: async Pw => (await (0, Fw.e)(ww, Pw)).customTexturePackKey,
        fetchPack: Fw.c
      }
    }
  },
  56392: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      fetchGuestContext: () => hw,
      guestJoinTarget: () => aw,
      guestJoinWithPack: () => Zw,
      guestPackForGame: () => Ew,
      invalidateGuestTrafficCode: () => sw
    });
    var Fw = Uw(1573),
      Dw = Uw(1538),
      uw = Uw(1998),
      jw = Uw(127),
      pw = Uw(41738),
      ow = Uw(12477),
      Lw = Uw(1462),
      Kw = Uw(41390),
      tw = Uw(44098),
      ew = Uw(43824);

    function Qw() {
      if (jw.featureFlags.useTurnstile) throw new Kw.TurnstilePageError
    }

    function hw() {
      return (0, Lw.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ww => (console.warn("the guest context didn't load", ww), null)))
    }
    async function Ew(ww, Pw, Uw, Fw) {
      try {
        const Dw = await Uw;
        if (null === Dw) return void console.warn(`the texture pack step for ${ww} has no guest context: the pack in play stays`);
        await Pw.packForGame(ww, (0, tw.gamePackSource)(Dw), Fw)
      } catch (Dw) {
        console.warn(`the texture pack step for ${ww} failed: the pack in play stays`, Dw)
      }
    }
    async function Zw(ww, Pw, Uw, Fw) {
      Qw();
      const Dw = hw();
      return await Uw(((Pw, Uw) => Ew(ww, Pw, Dw, Uw))), aw(ww, Pw, Fw(), await Dw)
    }
    let gw = null,
      Ww = null;
    async function nw() {
      if ((null === gw || gw.hasExpired()) && (Ww ??= (0, Lw.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ww => {
          gw = ww
        })).finally((() => {
          Ww = null
        })), await Ww), null === gw) throw new Error("no guest context to post as");
      return gw.getMetricsCookies()
    }
    async function sw() {
      var ww;
      await (null === (ww = gw) || void 0 === ww ? void 0 : ww.invalidateTrafficCode())
    }
    async function aw(ww, Pw, Uw) {
      let jw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Qw();
      const Kw = null !== jw && void 0 !== jw ? jw : await (0, Lw.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (gw = Kw, Kw.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const tw = await async function(ww, Pw, Uw) {
        const Dw = async Dw => {
          const jw = performance.now();
          let Lw;
          try {
            const jw = await uw.e.matchmakePlayer(ww, Pw, Uw, (0, pw.d)(), Dw);
            Lw = "gameServerHost" in jw ? Fw.e.value(jw) : (0, ow.g)(jw.failReason)
          } catch (tw) {
            Lw = (0, ow.i)(tw)
          }
          return {
            result: Lw,
            at: performance.now(),
            askedAt: jw
          }
        }, jw = new ow.d((new AbortController).signal, (() => {})), Lw = await (0, ow.o)(await Dw(!1), Dw, jw);
        if (!Lw.result.isError()) return Lw.result.getValue();
        const Kw = Lw.result.asError(),
          {
            error: tw
          } = Kw.debugResult;
        if (tw instanceof Error) throw tw;
        if (void 0 !== tw) throw new Error(Kw.message);
        throw new Error(`matchmaking refused: ${Kw.message}`)
      }(Kw, Pw, ww), hw = performance.now(), Ew = Dw.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(tw.gameServerHost);
      if (Ew.isError()) throw new Error(`no socket URL for ${tw.gameServerHost}: ${Ew.asError().message}`);
      const Zw = {
        endpoint: Ew.getValue(),
        gameNameWithVariation: tw.gameNameWithVariation,
        lobbyName: tw.lobbyName
      };
      return {
        target: {
          ...await (0, ew.e)(Kw, Zw, Uw, !1),
          postCookies: nw
        },
        matchedAt: hw,
        freshMs: ew.c
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);