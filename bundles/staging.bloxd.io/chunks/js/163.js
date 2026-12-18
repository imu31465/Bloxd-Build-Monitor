export const id = 163;
export const ids = [163, 164];
export const modules = {
  8096: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      g: () => ye
    });
    var Me = Ne(1541),
      qe = Ne(2006);
    async function ye(ee, Pe) {
      try {
        return await qe.c.getGame(ee, Pe, !0)
      } catch (Ne) {
        if ((0, qe.e)(Ne)) throw Ne;
        return console.error("Failed to get game, asking again", Ne), await qe.c.getGame(ee, Pe, !0)
      }
    }
    async function Ye(ee) {
      const Pe = await fetch(`${Me.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Pe.status || 403 === Pe.status) return null;
      if (!Pe.ok) throw new Error(`Failed to download the texture pack (${Pe.status})`);
      return await Pe.json()
    }
  },
  13025: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      i: () => le,
      m: () => se,
      n: () => xe,
      q: () => Le
    });
    var Me = Ne(742),
      qe = Ne(1583),
      ye = Ne(2427);
    const Ye = 5e3;

    function te(ee) {
      return ee.code !== Me.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.fN ? null : void 0 !== ee.debugResult.error ? (0, ye.h)(ee.debugResult.error) ? "unreachable" : null : ee.message === Me.o || ee.message === Me.k ? "noServer" : null
    }

    function le(ee, Pe) {
      return qe.e.errorWithCode(ee, Me.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Pe && Number.isFinite(Pe) ? {
          retryAfterMs: Pe
        } : {}
      })
    }

    function se(ee) {
      return qe.e.errorWithCode(String(ee), Me.m.REQUEST_TO_MATCHMAKING, {
        error: ee,
        severity: "medium"
      })
    }
    const Qe = new WeakSet;

    function xe(ee) {
      Qe.add(ee)
    }
    class Re {
      constructor(ee, Pe) {
        this.joinSignal = ee, this.onWaiting = Pe, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Qe.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Ne = function(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Me = Math.min(Math.max(ee * 2 ** Pe, 2e3), 15e3);
            return Math.round(Me * (.75 + .5 * Ne()))
          }(ee, null === Pe ? this.restartWaits : this.transientWaits),
          Me = performance.now();
        let qe;
        return null === Pe ? (this.deadline ??= Me + 18e4, qe = this.deadline) : (this.transientDeadline ??= Pe + 6e4, qe = this.transientDeadline), Me + Ne > qe ? "over" : (null === Pe ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ee, Pe) {
            if (Pe.aborted) return Promise.resolve(!1);
            return new Promise((Ne => {
              const Me = () => {
                  clearTimeout(qe), Ne(!1)
                },
                qe = setTimeout((() => {
                  Pe.removeEventListener("abort", Me), Ne(!0)
                }), ee);
              Pe.addEventListener("abort", Me, {
                once: !0
              })
            }))
          }(Ne, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Le(ee, Pe, Ne) {
      let Me = ee,
        ye = !1;
      for (;;) {
        var le;
        if (!Me.result.isError()) return Ne.placed(), Me;
        const ee = Me.result.asError(),
          {
            retryAfterMs: se,
            ...Qe
          } = ee.debugResult,
          xe = void 0 === se ? te(ee) : null;
        if (void 0 === se && null === xe) return Me;
        const Re = await Ne.waitToAskAgain(null !== se && void 0 !== se ? se : Ye, null === xe ? null : null !== (le = Me.askedAt) && void 0 !== le ? le : Me.at);
        if ("left" === Re) return null;
        if ("over" === Re) {
          if (null !== xe && !ye) return Me;
          return {
            result: qe.e.errorWithCode(ee.message, ee.code, {
              ...Qe,
              serverWaitEnded: !0
            }),
            at: Me.at,
            askedAt: Me.askedAt
          }
        }
        ye ||= null !== xe, Me = await Pe("unreachable" === xe)
      }
    }
  },
  44108: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      gamePackSource: () => qe
    });
    var Me = Ne(8096);

    function qe(ee) {
      return {
        packKey: async Pe => (await (0, Me.g)(ee, Pe)).customTexturePackKey,
        fetchPack: Me.c
      }
    }
  },
  56013: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      fetchGuestContext: () => me,
      guestJoinTarget: () => Fe,
      guestJoinWithPack: () => ue,
      guestPackForGame: () => he,
      invalidateGuestTrafficCode: () => Ve
    });
    var Me = Ne(1583),
      qe = Ne(1541),
      ye = Ne(2006),
      Ye = Ne(99),
      te = Ne(41756),
      le = Ne(13025),
      se = Ne(1464),
      Qe = Ne(41408),
      xe = Ne(44108),
      Re = Ne(43854);

    function Le() {
      if (Ye.featureFlags.useTurnstile) throw new Qe.TurnstilePageError
    }

    function me() {
      return (0, se.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ee => (console.warn("the guest context didn't load", ee), null)))
    }
    async function he(ee, Pe, Ne, Me) {
      try {
        const qe = await Ne;
        if (null === qe) return void console.warn(`the texture pack step for ${ee} has no guest context: the pack in play stays`);
        await Pe.packForGame(ee, (0, xe.gamePackSource)(qe), Me)
      } catch (qe) {
        console.warn(`the texture pack step for ${ee} failed: the pack in play stays`, qe)
      }
    }
    async function ue(ee, Pe, Ne, Me) {
      Le();
      const qe = me();
      return await Ne(((Pe, Ne) => he(ee, Pe, qe, Ne))), Fe(ee, Pe, Me(), await qe)
    }
    let He = null,
      Xe = null;
    async function de() {
      if ((null === He || He.hasExpired()) && (Xe ??= (0, se.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ee => {
          He = ee
        })).finally((() => {
          Xe = null
        })), await Xe), null === He) throw new Error("no guest context to post as");
      return He.getMetricsCookies()
    }
    async function Ve() {
      var ee;
      await (null === (ee = He) || void 0 === ee ? void 0 : ee.invalidateTrafficCode())
    }
    async function Fe(ee, Pe, Ne) {
      let Ye = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Le();
      const Qe = null !== Ye && void 0 !== Ye ? Ye : await (0, se.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (He = Qe, Qe.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const xe = await async function(ee, Pe, Ne) {
        const qe = async qe => {
          const Ye = performance.now();
          let se;
          try {
            const Ye = await ye.c.matchmakePlayer(ee, Pe, Ne, (0, te.c)(), qe);
            se = "gameServerHost" in Ye ? Me.e.value(Ye) : (0, le.i)(Ye.failReason)
          } catch (xe) {
            se = (0, le.m)(xe)
          }
          return {
            result: se,
            at: performance.now(),
            askedAt: Ye
          }
        }, Ye = new le.e((new AbortController).signal, (() => {})), se = await (0, le.q)(await qe(!1), qe, Ye);
        if (!se.result.isError()) return se.result.getValue();
        const Qe = se.result.asError(),
          {
            error: xe
          } = Qe.debugResult;
        if (xe instanceof Error) throw xe;
        if (void 0 !== xe) throw new Error(Qe.message);
        throw new Error(`matchmaking refused: ${Qe.message}`)
      }(Qe, Pe, ee), me = performance.now(), he = qe.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xe.gameServerHost);
      if (he.isError()) throw new Error(`no socket URL for ${xe.gameServerHost}: ${he.asError().message}`);
      const ue = {
        endpoint: he.getValue(),
        gameNameWithVariation: xe.gameNameWithVariation,
        lobbyName: xe.lobbyName
      };
      return {
        target: {
          ...await (0, Re.g)(Qe, ue, Ne, !1),
          postCookies: de
        },
        matchedAt: me,
        freshMs: Re.c
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);