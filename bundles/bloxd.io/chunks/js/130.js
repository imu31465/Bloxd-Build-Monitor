export const id = 130;
export const ids = [130, 131];
export const modules = {
  6149: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Ee
    });
    var Be = Pe(1363),
      fe = Pe(1754);
    async function Ee(ee, Me) {
      try {
        return await fe.e.getGame(ee, Me, !0)
      } catch (Pe) {
        if ((0, fe.g)(Pe)) throw Pe;
        return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
      }
    }
    async function Ne(ee) {
      const Me = await fetch(`${Be.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Me.status || 403 === Me.status) return null;
      if (!Me.ok) throw new Error(`Failed to download the texture pack (${Me.status})`);
      return await Me.json()
    }
  },
  10450: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke,
      f: () => Fe,
      j: () => ge,
      k: () => Ke,
      n: () => ie
    });
    var Be = Pe(177),
      fe = Pe(1411),
      Ee = Pe(2126);
    const Ne = 5e3;

    function Qe(ee) {
      return ee.code !== Be.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.Le ? null : void 0 !== ee.debugResult.error ? (0, Ee.c)(ee.debugResult.error) ? "unreachable" : null : ee.message === Be.p ? "noServer" : null
    }

    function Fe(ee, Me) {
      return fe.e.errorWithCode(ee, Be.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Me && Number.isFinite(Me) ? {
          retryAfterMs: Me
        } : {}
      })
    }

    function ge(ee) {
      return fe.e.errorWithCode(String(ee), Be.m.REQUEST_TO_MATCHMAKING, {
        error: ee,
        severity: "medium"
      })
    }
    const Ue = new WeakSet;

    function Ke(ee) {
      Ue.add(ee)
    }
    class ke {
      constructor(ee, Me) {
        this.joinSignal = ee, this.onWaiting = Me, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ue.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Pe = function(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Be = Math.min(Math.max(ee * 2 ** Me, 2e3), 15e3);
            return Math.round(Be * (.75 + .5 * Pe()))
          }(ee, null === Me ? this.restartWaits : this.transientWaits),
          Be = performance.now();
        let fe;
        return null === Me ? (this.deadline ??= Be + 18e4, fe = this.deadline) : (this.transientDeadline ??= Me + 6e4, fe = this.transientDeadline), Be + Pe > fe ? "over" : (null === Me ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ee, Me) {
            if (Me.aborted) return Promise.resolve(!1);
            return new Promise((Pe => {
              const Be = () => {
                  clearTimeout(fe), Pe(!1)
                },
                fe = setTimeout((() => {
                  Me.removeEventListener("abort", Be), Pe(!0)
                }), ee);
              Me.addEventListener("abort", Be, {
                once: !0
              })
            }))
          }(Pe, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function ie(ee, Me, Pe) {
      let Be = ee,
        Ee = !1;
      for (;;) {
        var Fe;
        if (!Be.result.isError()) return Pe.placed(), Be;
        const ee = Be.result.asError(),
          {
            retryAfterMs: ge,
            ...Ue
          } = ee.debugResult,
          Ke = void 0 === ge ? Qe(ee) : null;
        if (void 0 === ge && null === Ke) return Be;
        const ke = await Pe.waitToAskAgain(null !== ge && void 0 !== ge ? ge : Ne, null === Ke ? null : null !== (Fe = Be.askedAt) && void 0 !== Fe ? Fe : Be.at);
        if ("left" === ke) return null;
        if ("over" === ke) {
          if (null !== Ke && !Ee) return Be;
          return {
            result: fe.e.errorWithCode(ee.message, ee.code, {
              ...Ue,
              serverWaitEnded: !0
            }),
            at: Be.at,
            askedAt: Be.askedAt
          }
        }
        Ee ||= null !== Ke, Be = await Me("unreachable" === Ke)
      }
    }
  },
  43853: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      gamePackSource: () => fe
    });
    var Be = Pe(6149);

    function fe(ee) {
      return {
        packKey: async Me => (await (0, Be.h)(ee, Me)).customTexturePackKey,
        fetchPack: Be.d
      }
    }
  },
  56294: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      fetchGuestContext: () => de,
      guestJoinTarget: () => re,
      guestJoinWithPack: () => Oe,
      guestPackForGame: () => me,
      invalidateGuestTrafficCode: () => Se
    });
    var Be = Pe(1411),
      fe = Pe(1363),
      Ee = Pe(1754),
      Ne = Pe(105),
      Qe = Pe(38984),
      Fe = Pe(10450),
      ge = Pe(1276),
      Ue = Pe(38640),
      Ke = Pe(43853),
      ke = Pe(43685);

    function ie() {
      if (Ne.featureFlags.useTurnstile) throw new Ue.TurnstilePageError
    }

    function de() {
      return (0, ge.fetchAnonymousUserContext)(!0).catch((ee => (console.warn("the guest context didn't load", ee), null)))
    }
    async function me(ee, Me, Pe, Be) {
      try {
        const fe = await Pe;
        if (null === fe) return void console.warn(`the texture pack step for ${ee} has no guest context: the pack in play stays`);
        await Me.packForGame(ee, (0, Ke.gamePackSource)(fe), Be)
      } catch (fe) {
        console.warn(`the texture pack step for ${ee} failed: the pack in play stays`, fe)
      }
    }
    async function Oe(ee, Me, Pe, Be) {
      ie();
      const fe = de();
      return await Pe(((Me, Pe) => me(ee, Me, fe, Pe))), re(ee, Me, Be(), await fe)
    }
    let Re = null,
      ue = null;
    async function Ze() {
      if ((null === Re || Re.hasExpired()) && (ue ??= (0, ge.fetchAnonymousUserContext)(!0).then((ee => {
          Re = ee
        })).finally((() => {
          ue = null
        })), await ue), null === Re) throw new Error("no guest context to post as");
      return Re.getMetricsCookies()
    }
    async function Se() {
      var ee;
      await (null === (ee = Re) || void 0 === ee ? void 0 : ee.invalidateTrafficCode())
    }
    async function re(ee, Me, Pe) {
      let Ne = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      ie();
      const Ue = null !== Ne && void 0 !== Ne ? Ne : await (0, ge.fetchAnonymousUserContext)(!0);
      if (Re = Ue, Ue.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Ke = await async function(ee, Me, Pe) {
        const fe = async fe => {
          const Ne = performance.now();
          let ge;
          try {
            const Ne = await Ee.e.matchmakePlayer(ee, Me, Pe, (0, Qe.b)(), fe);
            ge = "gameServerHost" in Ne ? Be.e.value(Ne) : (0, Fe.f)(Ne.failReason)
          } catch (Ke) {
            ge = (0, Fe.j)(Ke)
          }
          return {
            result: ge,
            at: performance.now(),
            askedAt: Ne
          }
        }, Ne = new Fe.b((new AbortController).signal, (() => {})), ge = await (0, Fe.n)(await fe(!1), fe, Ne);
        if (!ge.result.isError()) return ge.result.getValue();
        const Ue = ge.result.asError(),
          {
            error: Ke
          } = Ue.debugResult;
        if (Ke instanceof Error) throw Ke;
        if (void 0 !== Ke) throw new Error(Ue.message);
        throw new Error(`matchmaking refused: ${Ue.message}`)
      }(Ue, Me, ee), de = performance.now(), me = fe.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ke.gameServerHost);
      if (me.isError()) throw new Error(`no socket URL for ${Ke.gameServerHost}: ${me.asError().message}`);
      const Oe = {
        endpoint: me.getValue(),
        gameNameWithVariation: Ke.gameNameWithVariation,
        lobbyName: Ke.lobbyName
      };
      return {
        target: {
          ...await (0, ke.f)(Ue, Oe, Pe, !1),
          postCookies: Ze
        },
        matchedAt: de,
        freshMs: ke.d
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);