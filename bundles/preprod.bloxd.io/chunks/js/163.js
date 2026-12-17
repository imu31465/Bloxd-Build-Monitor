export const id = 163;
export const ids = [163, 164];
export const modules = {
  7928: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      i: () => HO
    });
    var TO = MO(1501),
      SO = MO(1989);
    async function HO(OO, DO) {
      try {
        return await SO.d.getGame(OO, DO, !0)
      } catch (MO) {
        if ((0, SO.f)(MO)) throw MO;
        return console.error("Failed to get game, asking again", MO), await SO.d.getGame(OO, DO, !0)
      }
    }
    async function IO(OO) {
      const DO = await fetch(`${TO.clientSideServerUrls.s3Url}/${OO}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DO.status || 403 === DO.status) return null;
      if (!DO.ok) throw new Error(`Failed to download the texture pack (${DO.status})`);
      return await DO.json()
    }
  },
  12927: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => gO,
      h: () => kO,
      j: () => aO,
      m: () => LO,
      p: () => zO
    });
    var TO = MO(662),
      SO = MO(1538),
      HO = MO(2379);
    const IO = 5e3;

    function uO(OO) {
      return OO.code !== TO.l.REQUEST_TO_MATCHMAKING || !0 === OO.debugResult.WO ? null : void 0 !== OO.debugResult.error ? (0, HO.f)(OO.debugResult.error) ? "unreachable" : null : OO.message === TO.o || OO.message === TO.k ? "noServer" : null
    }

    function kO(OO, DO) {
      return SO.d.errorWithCode(OO, TO.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== DO && Number.isFinite(DO) ? {
          retryAfterMs: DO
        } : {}
      })
    }

    function aO(OO) {
      return SO.d.errorWithCode(String(OO), TO.l.REQUEST_TO_MATCHMAKING, {
        error: OO,
        severity: "medium"
      })
    }
    const QO = new WeakSet;

    function LO(OO) {
      QO.add(OO)
    }
    class gO {
      constructor(OO, DO) {
        this.joinSignal = OO, this.onWaiting = DO, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, QO.has(OO) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const MO = function(OO, DO) {
            let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const TO = Math.min(Math.max(OO * 2 ** DO, 2e3), 15e3);
            return Math.round(TO * (.75 + .5 * MO()))
          }(OO, null === DO ? this.restartWaits : this.transientWaits),
          TO = performance.now();
        let SO;
        return null === DO ? (this.deadline ??= TO + 18e4, SO = this.deadline) : (this.transientDeadline ??= DO + 6e4, SO = this.transientDeadline), TO + MO > SO ? "over" : (null === DO ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(OO, DO) {
            if (DO.aborted) return Promise.resolve(!1);
            return new Promise((MO => {
              const TO = () => {
                  clearTimeout(SO), MO(!1)
                },
                SO = setTimeout((() => {
                  DO.removeEventListener("abort", TO), MO(!0)
                }), OO);
              DO.addEventListener("abort", TO, {
                once: !0
              })
            }))
          }(MO, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function zO(OO, DO, MO) {
      let TO = OO,
        HO = !1;
      for (;;) {
        var kO;
        if (!TO.result.isError()) return MO.placed(), TO;
        const OO = TO.result.asError(),
          {
            retryAfterMs: aO,
            ...QO
          } = OO.debugResult,
          LO = void 0 === aO ? uO(OO) : null;
        if (void 0 === aO && null === LO) return TO;
        const gO = await MO.waitToAskAgain(null !== aO && void 0 !== aO ? aO : IO, null === LO ? null : null !== (kO = TO.askedAt) && void 0 !== kO ? kO : TO.at);
        if ("left" === gO) return null;
        if ("over" === gO) {
          if (null !== LO && !HO) return TO;
          return {
            result: SO.d.errorWithCode(OO.message, OO.code, {
              ...QO,
              serverWaitEnded: !0
            }),
            at: TO.at,
            askedAt: TO.askedAt
          }
        }
        HO ||= null !== LO, TO = await DO("unreachable" === LO)
      }
    }
  },
  44219: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      gamePackSource: () => SO
    });
    var TO = MO(7928);

    function SO(OO) {
      return {
        packKey: async DO => (await (0, TO.i)(OO, DO)).customTexturePackKey,
        fetchPack: TO.e
      }
    }
  },
  56493: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      fetchGuestContext: () => EO,
      guestJoinTarget: () => ZO,
      guestJoinWithPack: () => xO,
      guestPackForGame: () => PO,
      invalidateGuestTrafficCode: () => CO
    });
    var TO = MO(1538),
      SO = MO(1501),
      HO = MO(1989),
      IO = MO(96),
      uO = MO(41794),
      kO = MO(12927),
      aO = MO(1415),
      QO = MO(41468),
      LO = MO(44219),
      gO = MO(43939);

    function zO() {
      if (IO.featureFlags.useTurnstile) throw new QO.TurnstilePageError
    }

    function EO() {
      return (0, aO.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((OO => (console.warn("the guest context didn't load", OO), null)))
    }
    async function PO(OO, DO, MO, TO) {
      try {
        const SO = await MO;
        if (null === SO) return void console.warn(`the texture pack step for ${OO} has no guest context: the pack in play stays`);
        await DO.packForGame(OO, (0, LO.gamePackSource)(SO), TO)
      } catch (SO) {
        console.warn(`the texture pack step for ${OO} failed: the pack in play stays`, SO)
      }
    }
    async function xO(OO, DO, MO, TO) {
      zO();
      const SO = EO();
      return await MO(((DO, MO) => PO(OO, DO, SO, MO))), ZO(OO, DO, TO(), await SO)
    }
    let XO = null,
      pO = null;
    async function wO() {
      if ((null === XO || XO.hasExpired()) && (pO ??= (0, aO.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((OO => {
          XO = OO
        })).finally((() => {
          pO = null
        })), await pO), null === XO) throw new Error("no guest context to post as");
      return XO.getMetricsCookies()
    }
    async function CO() {
      var OO;
      await (null === (OO = XO) || void 0 === OO ? void 0 : OO.invalidateTrafficCode())
    }
    async function ZO(OO, DO, MO) {
      let IO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      zO();
      const QO = null !== IO && void 0 !== IO ? IO : await (0, aO.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (XO = QO, QO.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const LO = await async function(OO, DO, MO) {
        const SO = async SO => {
          const IO = performance.now();
          let aO;
          try {
            const IO = await HO.d.matchmakePlayer(OO, DO, MO, (0, uO.e)(), SO);
            aO = "gameServerHost" in IO ? TO.d.value(IO) : (0, kO.h)(IO.failReason)
          } catch (LO) {
            aO = (0, kO.j)(LO)
          }
          return {
            result: aO,
            at: performance.now(),
            askedAt: IO
          }
        }, IO = new kO.e((new AbortController).signal, (() => {})), aO = await (0, kO.p)(await SO(!1), SO, IO);
        if (!aO.result.isError()) return aO.result.getValue();
        const QO = aO.result.asError(),
          {
            error: LO
          } = QO.debugResult;
        if (LO instanceof Error) throw LO;
        if (void 0 !== LO) throw new Error(QO.message);
        throw new Error(`matchmaking refused: ${QO.message}`)
      }(QO, DO, OO), EO = performance.now(), PO = SO.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(LO.gameServerHost);
      if (PO.isError()) throw new Error(`no socket URL for ${LO.gameServerHost}: ${PO.asError().message}`);
      const xO = {
        endpoint: PO.getValue(),
        gameNameWithVariation: LO.gameNameWithVariation,
        lobbyName: LO.lobbyName
      };
      return {
        target: {
          ...await (0, gO.i)(QO, xO, MO, !1),
          postCookies: wO
        },
        matchedAt: EO,
        freshMs: gO.e
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);