export const id = 150;
export const ids = [150, 151];
export const modules = {
  7657: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      h: () => vY
    });
    var lY = bY(1521),
      HY = bY(1956);
    async function vY(YY, QY) {
      try {
        return await HY.c.getGame(YY, QY, !0)
      } catch (bY) {
        if ((0, HY.d)(bY)) throw bY;
        return console.error("Failed to get game, asking again", bY), await HY.c.getGame(YY, QY, !0)
      }
    }
    async function qY(YY) {
      const QY = await fetch(`${lY.clientSideServerUrls.s3Url}/${YY}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === QY.status || 403 === QY.status) return null;
      if (!QY.ok) throw new Error(`Failed to download the texture pack (${QY.status})`);
      return await QY.json()
    }
  },
  12220: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      c: () => VY,
      d: () => yY,
      f: () => ZY,
      j: () => CY
    });
    var lY = bY(720),
      HY = bY(1555),
      vY = bY(2336);
    const qY = 5e3;

    function BY(YY) {
      return YY.code !== lY.l.REQUEST_TO_MATCHMAKING || !0 === YY.debugResult.iQ ? null : void 0 !== YY.debugResult.error ? (0, vY.c)(YY.debugResult.error) ? "unreachable" : null : YY.message === lY.m || YY.message === lY.i ? "noServer" : null
    }

    function VY(YY, QY) {
      return HY.d.errorWithCode(YY, lY.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== QY && Number.isFinite(QY) ? {
          retryAfterMs: QY
        } : {}
      })
    }

    function yY(YY) {
      return HY.d.errorWithCode(String(YY), lY.l.REQUEST_TO_MATCHMAKING, {
        error: YY,
        severity: "medium"
      })
    }
    const pY = new WeakSet;

    function ZY(YY) {
      pY.add(YY)
    }
    class fY {
      constructor(YY, QY) {
        this.joinSignal = YY, this.onWaiting = QY, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, pY.has(YY) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const bY = function(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const lY = Math.min(Math.max(YY * 2 ** QY, 2e3), 15e3);
            return Math.round(lY * (.75 + .5 * bY()))
          }(YY, null === QY ? this.restartWaits : this.transientWaits),
          lY = performance.now();
        let HY;
        return null === QY ? (this.deadline ??= lY + 18e4, HY = this.deadline) : (this.transientDeadline ??= QY + 6e4, HY = this.transientDeadline), lY + bY > HY ? "over" : (null === QY ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(YY, QY) {
            if (QY.aborted) return Promise.resolve(!1);
            return new Promise((bY => {
              const lY = () => {
                  clearTimeout(HY), bY(!1)
                },
                HY = setTimeout((() => {
                  QY.removeEventListener("abort", lY), bY(!0)
                }), YY);
              QY.addEventListener("abort", lY, {
                once: !0
              })
            }))
          }(bY, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function CY(YY, QY, bY) {
      let lY = YY,
        vY = !1;
      for (;;) {
        var VY;
        if (!lY.result.isError()) return bY.placed(), lY;
        const YY = lY.result.asError(),
          {
            retryAfterMs: yY,
            ...pY
          } = YY.debugResult,
          ZY = void 0 === yY ? BY(YY) : null;
        if (void 0 === yY && null === ZY) return lY;
        const fY = await bY.waitToAskAgain(null !== yY && void 0 !== yY ? yY : qY, null === ZY ? null : null !== (VY = lY.askedAt) && void 0 !== VY ? VY : lY.at);
        if ("left" === fY) return null;
        if ("over" === fY) {
          if (null !== ZY && !vY) return lY;
          return {
            result: HY.d.errorWithCode(YY.message, YY.code, {
              ...pY,
              serverWaitEnded: !0
            }),
            at: lY.at,
            askedAt: lY.askedAt
          }
        }
        vY ||= null !== ZY, lY = await QY("unreachable" === ZY)
      }
    }
  },
  43523: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      gamePackSource: () => HY
    });
    var lY = bY(7657);

    function HY(YY) {
      return {
        packKey: async QY => (await (0, lY.h)(YY, QY)).customTexturePackKey,
        fetchPack: lY.d
      }
    }
  },
  55763: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      fetchGuestContext: () => oY,
      guestJoinTarget: () => AY,
      guestJoinWithPack: () => xY,
      guestPackForGame: () => FY,
      invalidateGuestTrafficCode: () => GY
    });
    var lY = bY(1555),
      HY = bY(1521),
      vY = bY(1956),
      qY = bY(105),
      BY = bY(41439),
      VY = bY(12220),
      yY = bY(1447),
      pY = bY(41063),
      ZY = bY(43523),
      fY = bY(43282);

    function CY() {
      if (qY.featureFlags.useTurnstile) throw new pY.TurnstilePageError
    }

    function oY() {
      return (0, yY.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((YY => (console.warn("the guest context didn't load", YY), null)))
    }
    async function FY(YY, QY, bY, lY) {
      try {
        const HY = await bY;
        if (null === HY) return void console.warn(`the texture pack step for ${YY} has no guest context: the pack in play stays`);
        await QY.packForGame(YY, (0, ZY.gamePackSource)(HY), lY)
      } catch (HY) {
        console.warn(`the texture pack step for ${YY} failed: the pack in play stays`, HY)
      }
    }
    async function xY(YY, QY, bY, lY) {
      CY();
      const HY = oY();
      return await bY(((QY, bY) => FY(YY, QY, HY, bY))), AY(YY, QY, lY(), await HY)
    }
    let KY = null,
      eY = null;
    async function DY() {
      if ((null === KY || KY.hasExpired()) && (eY ??= (0, yY.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((YY => {
          KY = YY
        })).finally((() => {
          eY = null
        })), await eY), null === KY) throw new Error("no guest context to post as");
      return KY.getMetricsCookies()
    }
    async function GY() {
      var YY;
      await (null === (YY = KY) || void 0 === YY ? void 0 : YY.invalidateTrafficCode())
    }
    async function AY(YY, QY, bY) {
      let qY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      CY();
      const pY = null !== qY && void 0 !== qY ? qY : await (0, yY.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (KY = pY, pY.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const ZY = await async function(YY, QY, bY) {
        const HY = async HY => {
          const qY = performance.now();
          let yY;
          try {
            const qY = await vY.c.matchmakePlayer(YY, QY, bY, (0, BY.d)(), HY);
            yY = "gameServerHost" in qY ? lY.d.value(qY) : (0, VY.c)(qY.failReason)
          } catch (ZY) {
            yY = (0, VY.d)(ZY)
          }
          return {
            result: yY,
            at: performance.now(),
            askedAt: qY
          }
        }, qY = new VY.b((new AbortController).signal, (() => {})), yY = await (0, VY.j)(await HY(!1), HY, qY);
        if (!yY.result.isError()) return yY.result.getValue();
        const pY = yY.result.asError(),
          {
            error: ZY
          } = pY.debugResult;
        if (ZY instanceof Error) throw ZY;
        if (void 0 !== ZY) throw new Error(pY.message);
        throw new Error(`matchmaking refused: ${pY.message}`)
      }(pY, QY, YY), oY = performance.now(), FY = HY.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ZY.gameServerHost);
      if (FY.isError()) throw new Error(`no socket URL for ${ZY.gameServerHost}: ${FY.asError().message}`);
      const xY = {
        endpoint: FY.getValue(),
        gameNameWithVariation: ZY.gameNameWithVariation,
        lobbyName: ZY.lobbyName
      };
      return {
        target: {
          ...await (0, fY.f)(pY, xY, bY, !1),
          postCookies: DY
        },
        matchedAt: oY,
        freshMs: fY.d
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);