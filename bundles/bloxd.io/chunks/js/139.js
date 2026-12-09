export const id = 139;
export const ids = [139, 140];
export const modules = {
  7041: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      i: () => ae
    });
    var le = je(1426),
      Me = je(1837);
    async function ae(ee, Qe) {
      try {
        return await Me.b.getGame(ee, Qe, !0)
      } catch (je) {
        if ((0, Me.d)(je)) throw je;
        return console.error("Failed to get game, asking again", je), await Me.b.getGame(ee, Qe, !0)
      }
    }
    async function Re(ee) {
      const Qe = await fetch(`${le.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qe.status || 403 === Qe.status) return null;
      if (!Qe.ok) throw new Error(`Failed to download the texture pack (${Qe.status})`);
      return await Qe.json()
    }
  },
  11355: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      g: () => Ye,
      k: () => re,
      l: () => Ke,
      o: () => Ae
    });
    var le = je(713),
      Me = je(1465),
      ae = je(2166);
    const Re = 5e3;

    function ne(ee) {
      return ee.code !== le.p.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.sj ? null : void 0 !== ee.debugResult.error ? (0, ae.h)(ee.debugResult.error) ? "unreachable" : null : ee.message === le.s || ee.message === le.n ? "noServer" : null
    }

    function Ye(ee, Qe) {
      return Me.c.errorWithCode(ee, le.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Qe && Number.isFinite(Qe) ? {
          retryAfterMs: Qe
        } : {}
      })
    }

    function re(ee) {
      return Me.c.errorWithCode(String(ee), le.p.REQUEST_TO_MATCHMAKING, {
        error: ee,
        severity: "medium"
      })
    }
    const oe = new WeakSet;

    function Ke(ee) {
      oe.add(ee)
    }
    class ie {
      constructor(ee, Qe) {
        this.joinSignal = ee, this.onWaiting = Qe, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, oe.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const je = function(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const le = Math.min(Math.max(ee * 2 ** Qe, 2e3), 15e3);
            return Math.round(le * (.75 + .5 * je()))
          }(ee, null === Qe ? this.restartWaits : this.transientWaits),
          le = performance.now();
        let Me;
        return null === Qe ? (this.deadline ??= le + 18e4, Me = this.deadline) : (this.transientDeadline ??= Qe + 6e4, Me = this.transientDeadline), le + je > Me ? "over" : (null === Qe ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ee, Qe) {
            if (Qe.aborted) return Promise.resolve(!1);
            return new Promise((je => {
              const le = () => {
                  clearTimeout(Me), je(!1)
                },
                Me = setTimeout((() => {
                  Qe.removeEventListener("abort", le), je(!0)
                }), ee);
              Qe.addEventListener("abort", le, {
                once: !0
              })
            }))
          }(je, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ae(ee, Qe, je) {
      let le = ee,
        ae = !1;
      for (;;) {
        var Ye;
        if (!le.result.isError()) return je.placed(), le;
        const ee = le.result.asError(),
          {
            retryAfterMs: re,
            ...oe
          } = ee.debugResult,
          Ke = void 0 === re ? ne(ee) : null;
        if (void 0 === re && null === Ke) return le;
        const ie = await je.waitToAskAgain(null !== re && void 0 !== re ? re : Re, null === Ke ? null : null !== (Ye = le.askedAt) && void 0 !== Ye ? Ye : le.at);
        if ("left" === ie) return null;
        if ("over" === ie) {
          if (null !== Ke && !ae) return le;
          return {
            result: Me.c.errorWithCode(ee.message, ee.code, {
              ...oe,
              serverWaitEnded: !0
            }),
            at: le.at,
            askedAt: le.askedAt
          }
        }
        ae ||= null !== Ke, le = await Qe("unreachable" === Ke)
      }
    }
  },
  45324: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      gamePackSource: () => Me
    });
    var le = je(7041);

    function Me(ee) {
      return {
        packKey: async Qe => (await (0, le.i)(ee, Qe)).customTexturePackKey,
        fetchPack: le.e
      }
    }
  },
  58352: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      fetchGuestContext: () => we,
      guestJoinTarget: () => ve,
      guestJoinWithPack: () => Ne,
      guestPackForGame: () => fe,
      invalidateGuestTrafficCode: () => ce
    });
    var le = je(1465),
      Me = je(1426),
      ae = je(1837),
      Re = je(117),
      ne = je(40171),
      Ye = je(11355),
      re = je(1336),
      oe = je(39667),
      Ke = je(45324),
      ie = je(45154);

    function Ae() {
      if (Re.featureFlags.useTurnstile) throw new oe.TurnstilePageError
    }

    function we() {
      return (0, re.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ee => (console.warn("the guest context didn't load", ee), null)))
    }
    async function fe(ee, Qe, je, le) {
      try {
        const Me = await je;
        if (null === Me) return void console.warn(`the texture pack step for ${ee} has no guest context: the pack in play stays`);
        await Qe.packForGame(ee, (0, Ke.gamePackSource)(Me), le)
      } catch (Me) {
        console.warn(`the texture pack step for ${ee} failed: the pack in play stays`, Me)
      }
    }
    async function Ne(ee, Qe, je, le) {
      Ae();
      const Me = we();
      return await je(((Qe, je) => fe(ee, Qe, Me, je))), ve(ee, Qe, le(), await Me)
    }
    let Pe = null,
      me = null;
    async function pe() {
      if ((null === Pe || Pe.hasExpired()) && (me ??= (0, re.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ee => {
          Pe = ee
        })).finally((() => {
          me = null
        })), await me), null === Pe) throw new Error("no guest context to post as");
      return Pe.getMetricsCookies()
    }
    async function ce() {
      var ee;
      await (null === (ee = Pe) || void 0 === ee ? void 0 : ee.invalidateTrafficCode())
    }
    async function ve(ee, Qe, je) {
      let Re = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Ae();
      const oe = null !== Re && void 0 !== Re ? Re : await (0, re.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Pe = oe, oe.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const Ke = await async function(ee, Qe, je) {
        const Me = async Me => {
          const Re = performance.now();
          let re;
          try {
            const Re = await ae.b.matchmakePlayer(ee, Qe, je, (0, ne.e)(), Me);
            re = "gameServerHost" in Re ? le.c.value(Re) : (0, Ye.g)(Re.failReason)
          } catch (Ke) {
            re = (0, Ye.k)(Ke)
          }
          return {
            result: re,
            at: performance.now(),
            askedAt: Re
          }
        }, Re = new Ye.d((new AbortController).signal, (() => {})), re = await (0, Ye.o)(await Me(!1), Me, Re);
        if (!re.result.isError()) return re.result.getValue();
        const oe = re.result.asError(),
          {
            error: Ke
          } = oe.debugResult;
        if (Ke instanceof Error) throw Ke;
        if (void 0 !== Ke) throw new Error(oe.message);
        throw new Error(`matchmaking refused: ${oe.message}`)
      }(oe, Qe, ee), we = performance.now(), fe = Me.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Ke.gameServerHost);
      if (fe.isError()) throw new Error(`no socket URL for ${Ke.gameServerHost}: ${fe.asError().message}`);
      const Ne = {
        endpoint: fe.getValue(),
        gameNameWithVariation: Ke.gameNameWithVariation,
        lobbyName: Ke.lobbyName
      };
      return {
        target: {
          ...await (0, ie.f)(oe, Ne, je, !1),
          postCookies: pe
        },
        matchedAt: we,
        freshMs: ie.c
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);