export const id = 150;
export const ids = [150, 151];
export const modules = {
  7461: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      e: () => zO
    });
    var kO = EO(1363),
      LO = EO(1812);
    async function zO(OO, yO) {
      try {
        return await LO.d.getGame(OO, yO, !0)
      } catch (EO) {
        if ((0, LO.g)(EO)) throw EO;
        return console.error("Failed to get game, asking again", EO), await LO.d.getGame(OO, yO, !0)
      }
    }
    async function nO(OO) {
      const yO = await fetch(`${kO.clientSideServerUrls.s3Url}/${OO}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === yO.status || 403 === yO.status) return null;
      if (!yO.ok) throw new Error(`Failed to download the texture pack (${yO.status})`);
      return await yO.json()
    }
  },
  11973: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO,
      g: () => BO,
      h: () => HO,
      k: () => hO,
      m: () => tO
    });
    var kO = EO(685),
      LO = EO(1391),
      zO = EO(2192);
    const nO = 5e3;

    function dO(OO) {
      return OO.code !== kO.n.REQUEST_TO_MATCHMAKING || !0 === OO.debugResult.xy ? null : void 0 !== OO.debugResult.error ? (0, zO.d)(OO.debugResult.error) ? "unreachable" : null : OO.message === kO.o || OO.message === kO.j ? "noServer" : null
    }

    function BO(OO, yO) {
      return LO.e.errorWithCode(OO, kO.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== yO && Number.isFinite(yO) ? {
          retryAfterMs: yO
        } : {}
      })
    }

    function HO(OO) {
      return LO.e.errorWithCode(String(OO), kO.n.REQUEST_TO_MATCHMAKING, {
        error: OO,
        severity: "medium"
      })
    }
    const QO = new WeakSet;

    function hO(OO) {
      QO.add(OO)
    }
    class VO {
      constructor(OO, yO) {
        this.joinSignal = OO, this.onWaiting = yO, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, QO.has(OO) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const EO = function(OO, yO) {
            let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const kO = Math.min(Math.max(OO * 2 ** yO, 2e3), 15e3);
            return Math.round(kO * (.75 + .5 * EO()))
          }(OO, null === yO ? this.restartWaits : this.transientWaits),
          kO = performance.now();
        let LO;
        return null === yO ? (this.deadline ??= kO + 18e4, LO = this.deadline) : (this.transientDeadline ??= yO + 6e4, LO = this.transientDeadline), kO + EO > LO ? "over" : (null === yO ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(OO, yO) {
            if (yO.aborted) return Promise.resolve(!1);
            return new Promise((EO => {
              const kO = () => {
                  clearTimeout(LO), EO(!1)
                },
                LO = setTimeout((() => {
                  yO.removeEventListener("abort", kO), EO(!0)
                }), OO);
              yO.addEventListener("abort", kO, {
                once: !0
              })
            }))
          }(EO, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function tO(OO, yO, EO) {
      let kO = OO,
        zO = !1;
      for (;;) {
        var BO;
        if (!kO.result.isError()) return EO.placed(), kO;
        const OO = kO.result.asError(),
          {
            retryAfterMs: HO,
            ...QO
          } = OO.debugResult,
          hO = void 0 === HO ? dO(OO) : null;
        if (void 0 === HO && null === hO) return kO;
        const VO = await EO.waitToAskAgain(null !== HO && void 0 !== HO ? HO : nO, null === hO ? null : null !== (BO = kO.askedAt) && void 0 !== BO ? BO : kO.at);
        if ("left" === VO) return null;
        if ("over" === VO) {
          if (null !== hO && !zO) return kO;
          return {
            result: LO.e.errorWithCode(OO.message, OO.code, {
              ...QO,
              serverWaitEnded: !0
            }),
            at: kO.at,
            askedAt: kO.askedAt
          }
        }
        zO ||= null !== hO, kO = await yO("unreachable" === hO)
      }
    }
  },
  43223: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      gamePackSource: () => LO
    });
    var kO = EO(7461);

    function LO(OO) {
      return {
        packKey: async yO => (await (0, kO.e)(OO, yO)).customTexturePackKey,
        fetchPack: kO.c
      }
    }
  },
  55422: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      fetchGuestContext: () => gO,
      guestJoinTarget: () => cO,
      guestJoinWithPack: () => bO,
      guestPackForGame: () => wO,
      invalidateGuestTrafficCode: () => KO
    });
    var kO = EO(1391),
      LO = EO(1363),
      zO = EO(1812),
      nO = EO(92),
      dO = EO(41121),
      BO = EO(11973),
      HO = EO(1286),
      QO = EO(40734),
      hO = EO(43223),
      VO = EO(42971);

    function tO() {
      if (nO.featureFlags.useTurnstile) throw new QO.TurnstilePageError
    }

    function gO() {
      return (0, HO.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((OO => (console.warn("the guest context didn't load", OO), null)))
    }
    async function wO(OO, yO, EO, kO) {
      try {
        const LO = await EO;
        if (null === LO) return void console.warn(`the texture pack step for ${OO} has no guest context: the pack in play stays`);
        await yO.packForGame(OO, (0, hO.gamePackSource)(LO), kO)
      } catch (LO) {
        console.warn(`the texture pack step for ${OO} failed: the pack in play stays`, LO)
      }
    }
    async function bO(OO, yO, EO, kO) {
      tO();
      const LO = gO();
      return await EO(((yO, EO) => wO(OO, yO, LO, EO))), cO(OO, yO, kO(), await LO)
    }
    let DO = null,
      UO = null;
    async function RO() {
      if ((null === DO || DO.hasExpired()) && (UO ??= (0, HO.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((OO => {
          DO = OO
        })).finally((() => {
          UO = null
        })), await UO), null === DO) throw new Error("no guest context to post as");
      return DO.getMetricsCookies()
    }
    async function KO() {
      var OO;
      await (null === (OO = DO) || void 0 === OO ? void 0 : OO.invalidateTrafficCode())
    }
    async function cO(OO, yO, EO) {
      let nO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      tO();
      const QO = null !== nO && void 0 !== nO ? nO : await (0, HO.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (DO = QO, QO.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const hO = await async function(OO, yO, EO) {
        const LO = async LO => {
          const nO = performance.now();
          let HO;
          try {
            const nO = await zO.d.matchmakePlayer(OO, yO, EO, (0, dO.e)(), LO);
            HO = "gameServerHost" in nO ? kO.e.value(nO) : (0, BO.g)(nO.failReason)
          } catch (hO) {
            HO = (0, BO.h)(hO)
          }
          return {
            result: HO,
            at: performance.now(),
            askedAt: nO
          }
        }, nO = new BO.d((new AbortController).signal, (() => {})), HO = await (0, BO.m)(await LO(!1), LO, nO);
        if (!HO.result.isError()) return HO.result.getValue();
        const QO = HO.result.asError(),
          {
            error: hO
          } = QO.debugResult;
        if (hO instanceof Error) throw hO;
        if (void 0 !== hO) throw new Error(QO.message);
        throw new Error(`matchmaking refused: ${QO.message}`)
      }(QO, yO, OO), gO = performance.now(), wO = LO.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(hO.gameServerHost);
      if (wO.isError()) throw new Error(`no socket URL for ${hO.gameServerHost}: ${wO.asError().message}`);
      const bO = {
        endpoint: wO.getValue(),
        gameNameWithVariation: hO.gameNameWithVariation,
        lobbyName: hO.lobbyName
      };
      return {
        target: {
          ...await (0, VO.g)(QO, bO, EO, !1),
          postCookies: RO
        },
        matchedAt: gO,
        freshMs: VO.e
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);