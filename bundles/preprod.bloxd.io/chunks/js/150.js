export const id = 150;
export const ids = [150, 151];
export const modules = {
  7621: (pp, op, gp) => {
    gp.d(op, {
      b: () => Op,
      d: () => zp
    });
    var Zp = gp(1531),
      Tp = gp(2011);
    async function zp(pp, op) {
      try {
        return await Tp.d.getGame(pp, op, !0)
      } catch (gp) {
        if ((0, Tp.f)(gp)) throw gp;
        return console.error("Failed to get game, asking again", gp), await Tp.d.getGame(pp, op, !0)
      }
    }
    async function Op(pp) {
      const op = await fetch(`${Zp.clientSideServerUrls.s3Url}/${pp}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === op.status || 403 === op.status) return null;
      if (!op.ok) throw new Error(`Failed to download the texture pack (${op.status})`);
      return await op.json()
    }
  },
  12023: (pp, op, gp) => {
    gp.d(op, {
      d: () => bp,
      e: () => ap,
      f: () => Bp,
      g: () => lp,
      k: () => jp
    });
    var Zp = gp(762),
      Tp = gp(1571),
      zp = gp(2389);
    const Op = 5e3;

    function Dp(pp) {
      return pp.code !== Zp.o.REQUEST_TO_MATCHMAKING || !0 === pp.debugResult.Qo ? null : void 0 !== pp.debugResult.error ? (0, zp.f)(pp.debugResult.error) ? "unreachable" : null : pp.message === Zp.s || pp.message === Zp.k ? "noServer" : null
    }

    function ap(pp, op) {
      return Tp.b.errorWithCode(pp, Zp.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== op && Number.isFinite(op) ? {
          retryAfterMs: op
        } : {}
      })
    }

    function Bp(pp) {
      return Tp.b.errorWithCode(String(pp), Zp.o.REQUEST_TO_MATCHMAKING, {
        error: pp,
        severity: "medium"
      })
    }
    const Ip = new WeakSet;

    function lp(pp) {
      Ip.add(pp)
    }
    class bp {
      constructor(pp, op) {
        this.joinSignal = pp, this.onWaiting = op, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ip.has(pp) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const gp = function(pp, op) {
            let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Zp = Math.min(Math.max(pp * 2 ** op, 2e3), 15e3);
            return Math.round(Zp * (.75 + .5 * gp()))
          }(pp, null === op ? this.restartWaits : this.transientWaits),
          Zp = performance.now();
        let Tp;
        return null === op ? (this.deadline ??= Zp + 18e4, Tp = this.deadline) : (this.transientDeadline ??= op + 6e4, Tp = this.transientDeadline), Zp + gp > Tp ? "over" : (null === op ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(pp, op) {
            if (op.aborted) return Promise.resolve(!1);
            return new Promise((gp => {
              const Zp = () => {
                  clearTimeout(Tp), gp(!1)
                },
                Tp = setTimeout((() => {
                  op.removeEventListener("abort", Zp), gp(!0)
                }), pp);
              op.addEventListener("abort", Zp, {
                once: !0
              })
            }))
          }(gp, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function jp(pp, op, gp) {
      let Zp = pp,
        zp = !1;
      for (;;) {
        var ap;
        if (!Zp.result.isError()) return gp.placed(), Zp;
        const pp = Zp.result.asError(),
          {
            retryAfterMs: Bp,
            ...Ip
          } = pp.debugResult,
          lp = void 0 === Bp ? Dp(pp) : null;
        if (void 0 === Bp && null === lp) return Zp;
        const bp = await gp.waitToAskAgain(null !== Bp && void 0 !== Bp ? Bp : Op, null === lp ? null : null !== (ap = Zp.askedAt) && void 0 !== ap ? ap : Zp.at);
        if ("left" === bp) return null;
        if ("over" === bp) {
          if (null !== lp && !zp) return Zp;
          return {
            result: Tp.b.errorWithCode(pp.message, pp.code, {
              ...Ip,
              serverWaitEnded: !0
            }),
            at: Zp.at,
            askedAt: Zp.askedAt
          }
        }
        zp ||= null !== lp, Zp = await op("unreachable" === lp)
      }
    }
  },
  43279: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      gamePackSource: () => Tp
    });
    var Zp = gp(7621);

    function Tp(pp) {
      return {
        packKey: async op => (await (0, Zp.d)(pp, op)).customTexturePackKey,
        fetchPack: Zp.b
      }
    }
  },
  55559: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      fetchGuestContext: () => qp,
      guestJoinTarget: () => vp,
      guestJoinWithPack: () => ip,
      guestPackForGame: () => Cp,
      invalidateGuestTrafficCode: () => Vp
    });
    var Zp = gp(1571),
      Tp = gp(1531),
      zp = gp(2011),
      Op = gp(106),
      Dp = gp(41232),
      ap = gp(12023),
      Bp = gp(1446),
      Ip = gp(40864),
      lp = gp(43279),
      bp = gp(43055);

    function jp() {
      if (Op.featureFlags.useTurnstile) throw new Ip.TurnstilePageError
    }

    function qp() {
      return (0, Bp.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((pp => (console.warn("the guest context didn't load", pp), null)))
    }
    async function Cp(pp, op, gp, Zp) {
      try {
        const Tp = await gp;
        if (null === Tp) return void console.warn(`the texture pack step for ${pp} has no guest context: the pack in play stays`);
        await op.packForGame(pp, (0, lp.gamePackSource)(Tp), Zp)
      } catch (Tp) {
        console.warn(`the texture pack step for ${pp} failed: the pack in play stays`, Tp)
      }
    }
    async function ip(pp, op, gp, Zp) {
      jp();
      const Tp = qp();
      return await gp(((op, gp) => Cp(pp, op, Tp, gp))), vp(pp, op, Zp(), await Tp)
    }
    let Up = null,
      rp = null;
    async function dp() {
      if ((null === Up || Up.hasExpired()) && (rp ??= (0, Bp.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((pp => {
          Up = pp
        })).finally((() => {
          rp = null
        })), await rp), null === Up) throw new Error("no guest context to post as");
      return Up.getMetricsCookies()
    }
    async function Vp() {
      var pp;
      await (null === (pp = Up) || void 0 === pp ? void 0 : pp.invalidateTrafficCode())
    }
    async function vp(pp, op, gp) {
      let Op = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      jp();
      const Ip = null !== Op && void 0 !== Op ? Op : await (0, Bp.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Up = Ip, Ip.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const lp = await async function(pp, op, gp) {
        const Tp = async Tp => {
          const Op = performance.now();
          let Bp;
          try {
            const Op = await zp.d.matchmakePlayer(pp, op, gp, (0, Dp.b)(), Tp);
            Bp = "gameServerHost" in Op ? Zp.b.value(Op) : (0, ap.e)(Op.failReason)
          } catch (lp) {
            Bp = (0, ap.f)(lp)
          }
          return {
            result: Bp,
            at: performance.now(),
            askedAt: Op
          }
        }, Op = new ap.d((new AbortController).signal, (() => {})), Bp = await (0, ap.k)(await Tp(!1), Tp, Op);
        if (!Bp.result.isError()) return Bp.result.getValue();
        const Ip = Bp.result.asError(),
          {
            error: lp
          } = Ip.debugResult;
        if (lp instanceof Error) throw lp;
        if (void 0 !== lp) throw new Error(Ip.message);
        throw new Error(`matchmaking refused: ${Ip.message}`)
      }(Ip, op, pp), qp = performance.now(), Cp = Tp.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(lp.gameServerHost);
      if (Cp.isError()) throw new Error(`no socket URL for ${lp.gameServerHost}: ${Cp.asError().message}`);
      const ip = {
        endpoint: Cp.getValue(),
        gameNameWithVariation: lp.gameNameWithVariation,
        lobbyName: lp.lobbyName
      };
      return {
        target: {
          ...await (0, bp.i)(Ip, ip, gp, !1),
          postCookies: dp
        },
        matchedAt: qp,
        freshMs: bp.e
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);