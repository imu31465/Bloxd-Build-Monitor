export const id = 134;
export const ids = [134, 135];
export const modules = {
  6645: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => TI
    });
    var WI = sI(1475),
      QI = sI(1895);
    async function TI(II, RI) {
      try {
        return await QI.c.getGame(II, RI, !0)
      } catch (sI) {
        if ((0, QI.d)(sI)) throw sI;
        return console.error("Failed to get game, asking again", sI), await QI.c.getGame(II, RI, !0)
      }
    }
    async function eI(II) {
      const RI = await fetch(`${WI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RI.status || 403 === RI.status) return null;
      if (!RI.ok) throw new Error(`Failed to download the texture pack (${RI.status})`);
      return await RI.json()
    }
  },
  10991: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      d: () => MI,
      f: () => OI,
      j: () => AI,
      k: () => zI
    });
    var WI = sI(197),
      QI = sI(1517),
      TI = sI(2246);
    const eI = 5e3;

    function gI(II) {
      return II.code !== WI.k.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.AI ? null : void 0 !== II.debugResult.error ? (0, TI.e)(II.debugResult.error) ? "unreachable" : null : II.message === WI.n ? "noServer" : null
    }

    function MI(II, RI) {
      return QI.b.errorWithCode(II, WI.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== RI && Number.isFinite(RI) ? {
          retryAfterMs: RI
        } : {}
      })
    }

    function OI(II) {
      return QI.b.errorWithCode(String(II), WI.k.REQUEST_TO_MATCHMAKING, {
        error: II,
        severity: "medium"
      })
    }
    const lI = new WeakSet;

    function AI(II) {
      lI.add(II)
    }
    class cI {
      constructor(II, RI) {
        this.joinSignal = II, this.onWaiting = RI, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, lI.has(II) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const sI = function(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const WI = Math.min(Math.max(II * 2 ** RI, 2e3), 15e3);
            return Math.round(WI * (.75 + .5 * sI()))
          }(II, null === RI ? this.restartWaits : this.transientWaits),
          WI = performance.now();
        let QI;
        return null === RI ? (this.deadline ??= WI + 18e4, QI = this.deadline) : (this.transientDeadline ??= RI + 6e4, QI = this.transientDeadline), WI + sI > QI ? "over" : (null === RI ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(II, RI) {
            if (RI.aborted) return Promise.resolve(!1);
            return new Promise((sI => {
              const WI = () => {
                  clearTimeout(QI), sI(!1)
                },
                QI = setTimeout((() => {
                  RI.removeEventListener("abort", WI), sI(!0)
                }), II);
              RI.addEventListener("abort", WI, {
                once: !0
              })
            }))
          }(sI, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function zI(II, RI, sI) {
      let WI = II,
        TI = !1;
      for (;;) {
        var MI;
        if (!WI.result.isError()) return sI.placed(), WI;
        const II = WI.result.asError(),
          {
            retryAfterMs: OI,
            ...lI
          } = II.debugResult,
          AI = void 0 === OI ? gI(II) : null;
        if (void 0 === OI && null === AI) return WI;
        const cI = await sI.waitToAskAgain(null !== OI && void 0 !== OI ? OI : eI, null === AI ? null : null !== (MI = WI.askedAt) && void 0 !== MI ? MI : WI.at);
        if ("left" === cI) return null;
        if ("over" === cI) {
          if (null !== AI && !TI) return WI;
          return {
            result: QI.b.errorWithCode(II.message, II.code, {
              ...lI,
              serverWaitEnded: !0
            }),
            at: WI.at,
            askedAt: WI.askedAt
          }
        }
        TI ||= null !== AI, WI = await RI("unreachable" === AI)
      }
    }
  },
  44492: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      gamePackSource: () => QI
    });
    var WI = sI(6645);

    function QI(II) {
      return {
        packKey: async RI => (await (0, WI.g)(II, RI)).customTexturePackKey,
        fetchPack: WI.d
      }
    }
  },
  57461: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      fetchGuestContext: () => JI,
      guestJoinTarget: () => xI,
      guestJoinWithPack: () => XI,
      guestPackForGame: () => qI,
      invalidateGuestTrafficCode: () => bI
    });
    var WI = sI(1517),
      QI = sI(1475),
      TI = sI(1895),
      eI = sI(117),
      gI = sI(39593),
      MI = sI(10991),
      OI = sI(1394),
      lI = sI(39186),
      AI = sI(44492),
      cI = sI(44321);

    function zI() {
      if (eI.featureFlags.useTurnstile) throw new lI.TurnstilePageError
    }

    function JI() {
      return (0, OI.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((II => (console.warn("the guest context didn't load", II), null)))
    }
    async function qI(II, RI, sI, WI) {
      try {
        const QI = await sI;
        if (null === QI) return void console.warn(`the texture pack step for ${II} has no guest context: the pack in play stays`);
        await RI.packForGame(II, (0, AI.gamePackSource)(QI), WI)
      } catch (QI) {
        console.warn(`the texture pack step for ${II} failed: the pack in play stays`, QI)
      }
    }
    async function XI(II, RI, sI, WI) {
      zI();
      const QI = JI();
      return await sI(((RI, sI) => qI(II, RI, QI, sI))), xI(II, RI, WI(), await QI)
    }
    let wI = null,
      EI = null;
    async function kI() {
      if ((null === wI || wI.hasExpired()) && (EI ??= (0, OI.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((II => {
          wI = II
        })).finally((() => {
          EI = null
        })), await EI), null === wI) throw new Error("no guest context to post as");
      return wI.getMetricsCookies()
    }
    async function bI() {
      var II;
      await (null === (II = wI) || void 0 === II ? void 0 : II.invalidateTrafficCode())
    }
    async function xI(II, RI, sI) {
      let eI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      zI();
      const lI = null !== eI && void 0 !== eI ? eI : await (0, OI.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (wI = lI, lI.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const AI = await async function(II, RI, sI) {
        const QI = async QI => {
          const eI = performance.now();
          let OI;
          try {
            const eI = await TI.c.matchmakePlayer(II, RI, sI, (0, gI.e)(), QI);
            OI = "gameServerHost" in eI ? WI.b.value(eI) : (0, MI.d)(eI.failReason)
          } catch (AI) {
            OI = (0, MI.f)(AI)
          }
          return {
            result: OI,
            at: performance.now(),
            askedAt: eI
          }
        }, eI = new MI.c((new AbortController).signal, (() => {})), OI = await (0, MI.k)(await QI(!1), QI, eI);
        if (!OI.result.isError()) return OI.result.getValue();
        const lI = OI.result.asError(),
          {
            error: AI
          } = lI.debugResult;
        if (AI instanceof Error) throw AI;
        if (void 0 !== AI) throw new Error(lI.message);
        throw new Error(`matchmaking refused: ${lI.message}`)
      }(lI, RI, II), JI = performance.now(), qI = QI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(AI.gameServerHost);
      if (qI.isError()) throw new Error(`no socket URL for ${AI.gameServerHost}: ${qI.asError().message}`);
      const XI = {
        endpoint: qI.getValue(),
        gameNameWithVariation: AI.gameNameWithVariation,
        lobbyName: AI.lobbyName
      };
      return {
        target: {
          ...await (0, cI.h)(lI, XI, sI, !1),
          postCookies: kI
        },
        matchedAt: JI,
        freshMs: cI.d
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);