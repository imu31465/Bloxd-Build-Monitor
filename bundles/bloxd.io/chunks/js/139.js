export const id = 139;
export const ids = [139, 140];
export const modules = {
  7316: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => At
    });
    var Lt = ht(1429),
      Rt = ht(1823);
    async function At(tt, pt) {
      try {
        return await Rt.d.getGame(tt, pt, !0)
      } catch (ht) {
        if ((0, Rt.g)(ht)) throw ht;
        return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
      }
    }
    async function bt(tt) {
      const pt = await fetch(`${Lt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pt.status || 403 === pt.status) return null;
      if (!pt.ok) throw new Error(`Failed to download the texture pack (${pt.status})`);
      return await pt.json()
    }
  },
  11648: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      f: () => Gt,
      g: () => et,
      k: () => mt,
      o: () => Ot
    });
    var Lt = ht(707),
      Rt = ht(1452),
      At = ht(2213);
    const bt = 5e3;

    function Ut(tt) {
      return tt.code !== Lt.k.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.pA ? null : void 0 !== tt.debugResult.error ? (0, At.h)(tt.debugResult.error) ? "unreachable" : null : tt.message === Lt.m || tt.message === Lt.h ? "noServer" : null
    }

    function Gt(tt, pt) {
      return Rt.d.errorWithCode(tt, Lt.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== pt && Number.isFinite(pt) ? {
          retryAfterMs: pt
        } : {}
      })
    }

    function et(tt) {
      return Rt.d.errorWithCode(String(tt), Lt.k.REQUEST_TO_MATCHMAKING, {
        error: tt,
        severity: "medium"
      })
    }
    const kt = new WeakSet;

    function mt(tt) {
      kt.add(tt)
    }
    class Tt {
      constructor(tt, pt) {
        this.joinSignal = tt, this.onWaiting = pt, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, kt.has(tt) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const ht = function(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Lt = Math.min(Math.max(tt * 2 ** pt, 2e3), 15e3);
            return Math.round(Lt * (.75 + .5 * ht()))
          }(tt, null === pt ? this.restartWaits : this.transientWaits),
          Lt = performance.now();
        let Rt;
        return null === pt ? (this.deadline ??= Lt + 18e4, Rt = this.deadline) : (this.transientDeadline ??= pt + 6e4, Rt = this.transientDeadline), Lt + ht > Rt ? "over" : (null === pt ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(tt, pt) {
            if (pt.aborted) return Promise.resolve(!1);
            return new Promise((ht => {
              const Lt = () => {
                  clearTimeout(Rt), ht(!1)
                },
                Rt = setTimeout((() => {
                  pt.removeEventListener("abort", Lt), ht(!0)
                }), tt);
              pt.addEventListener("abort", Lt, {
                once: !0
              })
            }))
          }(ht, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ot(tt, pt, ht) {
      let Lt = tt,
        At = !1;
      for (;;) {
        var Gt;
        if (!Lt.result.isError()) return ht.placed(), Lt;
        const tt = Lt.result.asError(),
          {
            retryAfterMs: et,
            ...kt
          } = tt.debugResult,
          mt = void 0 === et ? Ut(tt) : null;
        if (void 0 === et && null === mt) return Lt;
        const Tt = await ht.waitToAskAgain(null !== et && void 0 !== et ? et : bt, null === mt ? null : null !== (Gt = Lt.askedAt) && void 0 !== Gt ? Gt : Lt.at);
        if ("left" === Tt) return null;
        if ("over" === Tt) {
          if (null !== mt && !At) return Lt;
          return {
            result: Rt.d.errorWithCode(tt.message, tt.code, {
              ...kt,
              serverWaitEnded: !0
            }),
            at: Lt.at,
            askedAt: Lt.askedAt
          }
        }
        At ||= null !== mt, Lt = await pt("unreachable" === mt)
      }
    }
  },
  45709: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      gamePackSource: () => Rt
    });
    var Lt = ht(7316);

    function Rt(tt) {
      return {
        packKey: async pt => (await (0, Lt.f)(tt, pt)).customTexturePackKey,
        fetchPack: Lt.e
      }
    }
  },
  58737: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      fetchGuestContext: () => rt,
      guestJoinTarget: () => Qt,
      guestJoinWithPack: () => Kt,
      guestPackForGame: () => ft,
      invalidateGuestTrafficCode: () => It
    });
    var Lt = ht(1452),
      Rt = ht(1429),
      At = ht(1823),
      bt = ht(97),
      Ut = ht(40506),
      Gt = ht(11648),
      et = ht(1348),
      kt = ht(40017),
      mt = ht(45709),
      Tt = ht(45533);

    function Ot() {
      if (bt.featureFlags.useTurnstile) throw new kt.TurnstilePageError
    }

    function rt() {
      return (0, et.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((tt => (console.warn("the guest context didn't load", tt), null)))
    }
    async function ft(tt, pt, ht, Lt) {
      try {
        const Rt = await ht;
        if (null === Rt) return void console.warn(`the texture pack step for ${tt} has no guest context: the pack in play stays`);
        await pt.packForGame(tt, (0, mt.gamePackSource)(Rt), Lt)
      } catch (Rt) {
        console.warn(`the texture pack step for ${tt} failed: the pack in play stays`, Rt)
      }
    }
    async function Kt(tt, pt, ht, Lt) {
      Ot();
      const Rt = rt();
      return await ht(((pt, ht) => ft(tt, pt, Rt, ht))), Qt(tt, pt, Lt(), await Rt)
    }
    let it = null,
      qt = null;
    async function ot() {
      if ((null === it || it.hasExpired()) && (qt ??= (0, et.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((tt => {
          it = tt
        })).finally((() => {
          qt = null
        })), await qt), null === it) throw new Error("no guest context to post as");
      return it.getMetricsCookies()
    }
    async function It() {
      var tt;
      await (null === (tt = it) || void 0 === tt ? void 0 : tt.invalidateTrafficCode())
    }
    async function Qt(tt, pt, ht) {
      let bt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Ot();
      const kt = null !== bt && void 0 !== bt ? bt : await (0, et.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (it = kt, kt.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const mt = await async function(tt, pt, ht) {
        const Rt = async Rt => {
          const bt = performance.now();
          let et;
          try {
            const bt = await At.d.matchmakePlayer(tt, pt, ht, (0, Ut.c)(), Rt);
            et = "gameServerHost" in bt ? Lt.d.value(bt) : (0, Gt.f)(bt.failReason)
          } catch (mt) {
            et = (0, Gt.g)(mt)
          }
          return {
            result: et,
            at: performance.now(),
            askedAt: bt
          }
        }, bt = new Gt.c((new AbortController).signal, (() => {})), et = await (0, Gt.o)(await Rt(!1), Rt, bt);
        if (!et.result.isError()) return et.result.getValue();
        const kt = et.result.asError(),
          {
            error: mt
          } = kt.debugResult;
        if (mt instanceof Error) throw mt;
        if (void 0 !== mt) throw new Error(kt.message);
        throw new Error(`matchmaking refused: ${kt.message}`)
      }(kt, pt, tt), rt = performance.now(), ft = Rt.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(mt.gameServerHost);
      if (ft.isError()) throw new Error(`no socket URL for ${mt.gameServerHost}: ${ft.asError().message}`);
      const Kt = {
        endpoint: ft.getValue(),
        gameNameWithVariation: mt.gameNameWithVariation,
        lobbyName: mt.lobbyName
      };
      return {
        target: {
          ...await (0, Tt.f)(kt, Kt, ht, !1),
          postCookies: ot
        },
        matchedAt: rt,
        freshMs: Tt.e
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);