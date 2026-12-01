export const id = 130;
export const ids = [130, 131];
export const modules = {
  6262: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      i: () => vF
    });
    var HF = pF(1324),
      oF = pF(1712);
    async function vF(FF, jF) {
      try {
        return await oF.e.getGame(FF, jF, !0)
      } catch (pF) {
        if ((0, oF.g)(pF)) throw pF;
        return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
      }
    }
    async function WF(FF) {
      const jF = await fetch(`${HF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jF.status || 403 === jF.status) return null;
      if (!jF.ok) throw new Error(`Failed to download the texture pack (${jF.status})`);
      return await jF.json()
    }
  },
  10525: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      g: () => KF,
      i: () => zF,
      l: () => qF,
      m: () => iF
    });
    var HF = pF(147),
      oF = pF(1380),
      vF = pF(2083);
    const WF = 5e3;

    function tF(FF) {
      return FF.code !== HF.j.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.xF ? null : void 0 !== FF.debugResult.error ? (0, vF.c)(FF.debugResult.error) ? "unreachable" : null : FF.message === HF.l ? "noServer" : null
    }

    function KF(FF, jF) {
      return oF.e.errorWithCode(FF, HF.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== jF && Number.isFinite(jF) ? {
          retryAfterMs: jF
        } : {}
      })
    }

    function zF(FF) {
      return oF.e.errorWithCode(String(FF), HF.j.REQUEST_TO_MATCHMAKING, {
        error: FF,
        severity: "medium"
      })
    }
    const CF = new WeakSet;

    function qF(FF) {
      CF.add(FF)
    }
    class gF {
      constructor(FF, jF) {
        this.joinSignal = FF, this.onWaiting = jF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, CF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const pF = function(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const HF = Math.min(Math.max(FF * 2 ** jF, 2e3), 15e3);
            return Math.round(HF * (.75 + .5 * pF()))
          }(FF, null === jF ? this.restartWaits : this.transientWaits),
          HF = performance.now();
        let oF;
        return null === jF ? (this.deadline ??= HF + 18e4, oF = this.deadline) : (this.transientDeadline ??= jF + 6e4, oF = this.transientDeadline), HF + pF > oF ? "over" : (null === jF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(FF, jF) {
            if (jF.aborted) return Promise.resolve(!1);
            return new Promise((pF => {
              const HF = () => {
                  clearTimeout(oF), pF(!1)
                },
                oF = setTimeout((() => {
                  jF.removeEventListener("abort", HF), pF(!0)
                }), FF);
              jF.addEventListener("abort", HF, {
                once: !0
              })
            }))
          }(pF, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function iF(FF, jF, pF) {
      let HF = FF,
        vF = !1;
      for (;;) {
        var KF;
        if (!HF.result.isError()) return pF.placed(), HF;
        const FF = HF.result.asError(),
          {
            retryAfterMs: zF,
            ...CF
          } = FF.debugResult,
          qF = void 0 === zF ? tF(FF) : null;
        if (void 0 === zF && null === qF) return HF;
        const gF = await pF.waitToAskAgain(null !== zF && void 0 !== zF ? zF : WF, null === qF ? null : null !== (KF = HF.askedAt) && void 0 !== KF ? KF : HF.at);
        if ("left" === gF) return null;
        if ("over" === gF) {
          if (null !== qF && !vF) return HF;
          return {
            result: oF.e.errorWithCode(FF.message, FF.code, {
              ...CF,
              serverWaitEnded: !0
            }),
            at: HF.at,
            askedAt: HF.askedAt
          }
        }
        vF ||= null !== qF, HF = await jF("unreachable" === qF)
      }
    }
  },
  43665: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      gamePackSource: () => oF
    });
    var HF = pF(6262);

    function oF(FF) {
      return {
        packKey: async jF => (await (0, HF.i)(FF, jF)).customTexturePackKey,
        fetchPack: HF.e
      }
    }
  },
  56015: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      fetchGuestContext: () => lF,
      guestJoinTarget: () => hF,
      guestJoinWithPack: () => ZF,
      guestPackForGame: () => sF,
      invalidateGuestTrafficCode: () => DF
    });
    var HF = pF(1380),
      oF = pF(1324),
      vF = pF(1712),
      WF = pF(84),
      tF = pF(38854),
      KF = pF(10525),
      zF = pF(1252),
      CF = pF(38525),
      qF = pF(43665),
      gF = pF(43482);

    function iF() {
      if (WF.featureFlags.useTurnstile) throw new CF.TurnstilePageError
    }

    function lF() {
      return (0, zF.fetchAnonymousUserContext)(!0).catch((FF => (console.warn("the guest context didn't load", FF), null)))
    }
    async function sF(FF, jF, pF, HF) {
      try {
        const oF = await pF;
        if (null === oF) return void console.warn(`the texture pack step for ${FF} has no guest context: the pack in play stays`);
        await jF.packForGame(FF, (0, qF.gamePackSource)(oF), HF)
      } catch (oF) {
        console.warn(`the texture pack step for ${FF} failed: the pack in play stays`, oF)
      }
    }
    async function ZF(FF, jF, pF, HF) {
      iF();
      const oF = lF();
      return await pF(((jF, pF) => sF(FF, jF, oF, pF))), hF(FF, jF, HF(), await oF)
    }
    let yF = null,
      JF = null;
    async function RF() {
      if ((null === yF || yF.hasExpired()) && (JF ??= (0, zF.fetchAnonymousUserContext)(!0).then((FF => {
          yF = FF
        })).finally((() => {
          JF = null
        })), await JF), null === yF) throw new Error("no guest context to post as");
      return yF.getMetricsCookies()
    }
    async function DF() {
      var FF;
      await (null === (FF = yF) || void 0 === FF ? void 0 : FF.invalidateTrafficCode())
    }
    async function hF(FF, jF, pF) {
      let WF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      iF();
      const CF = null !== WF && void 0 !== WF ? WF : await (0, zF.fetchAnonymousUserContext)(!0);
      if (yF = CF, CF.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const qF = await async function(FF, jF, pF) {
        const oF = async oF => {
          const WF = performance.now();
          let zF;
          try {
            const WF = await vF.e.matchmakePlayer(FF, jF, pF, (0, tF.c)(), oF);
            zF = "gameServerHost" in WF ? HF.e.value(WF) : (0, KF.g)(WF.failReason)
          } catch (qF) {
            zF = (0, KF.i)(qF)
          }
          return {
            result: zF,
            at: performance.now(),
            askedAt: WF
          }
        }, WF = new KF.e((new AbortController).signal, (() => {})), zF = await (0, KF.m)(await oF(!1), oF, WF);
        if (!zF.result.isError()) return zF.result.getValue();
        const CF = zF.result.asError(),
          {
            error: qF
          } = CF.debugResult;
        if (qF instanceof Error) throw qF;
        if (void 0 !== qF) throw new Error(CF.message);
        throw new Error(`matchmaking refused: ${CF.message}`)
      }(CF, jF, FF), lF = performance.now(), sF = oF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(qF.gameServerHost);
      if (sF.isError()) throw new Error(`no socket URL for ${qF.gameServerHost}: ${sF.asError().message}`);
      const ZF = {
        endpoint: sF.getValue(),
        gameNameWithVariation: qF.gameNameWithVariation,
        lobbyName: qF.lobbyName
      };
      return {
        target: {
          ...await (0, gF.g)(CF, ZF, pF, !1),
          postCookies: RF
        },
        matchedAt: lF,
        freshMs: gF.e
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);