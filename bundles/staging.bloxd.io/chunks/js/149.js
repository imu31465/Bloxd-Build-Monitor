export const id = 149;
export const ids = [149, 150];
export const modules = {
  7379: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      e: () => vx
    });
    var Kx = Hx(1404),
      rx = Hx(1834);
    async function vx(xx, Ex) {
      try {
        return await rx.d.getGame(xx, Ex, !0)
      } catch (Hx) {
        if ((0, rx.h)(Hx)) throw Hx;
        return console.error("Failed to get game, asking again", Hx), await rx.d.getGame(xx, Ex, !0)
      }
    }
    async function Bx(xx) {
      const Ex = await fetch(`${Kx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ex.status || 403 === Ex.status) return null;
      if (!Ex.ok) throw new Error(`Failed to download the texture pack (${Ex.status})`);
      return await Ex.json()
    }
  },
  11733: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => hx,
      f: () => fx,
      g: () => cx,
      j: () => px,
      m: () => Px
    });
    var Kx = Hx(727),
      rx = Hx(1432),
      vx = Hx(2218);
    const Bx = 5e3;

    function ox(xx) {
      return xx.code !== Kx.q.REQUEST_TO_MATCHMAKING || !0 === xx.debugResult.SK ? null : void 0 !== xx.debugResult.error ? (0, vx.c)(xx.debugResult.error) ? "unreachable" : null : xx.message === Kx.t || xx.message === Kx.m ? "noServer" : null
    }

    function fx(xx, Ex) {
      return rx.b.errorWithCode(xx, Kx.q.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Ex && Number.isFinite(Ex) ? {
          retryAfterMs: Ex
        } : {}
      })
    }

    function cx(xx) {
      return rx.b.errorWithCode(String(xx), Kx.q.REQUEST_TO_MATCHMAKING, {
        error: xx,
        severity: "medium"
      })
    }
    const Tx = new WeakSet;

    function px(xx) {
      Tx.add(xx)
    }
    class hx {
      constructor(xx, Ex) {
        this.joinSignal = xx, this.onWaiting = Ex, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Tx.has(xx) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Hx = function(xx, Ex) {
            let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Kx = Math.min(Math.max(xx * 2 ** Ex, 2e3), 15e3);
            return Math.round(Kx * (.75 + .5 * Hx()))
          }(xx, null === Ex ? this.restartWaits : this.transientWaits),
          Kx = performance.now();
        let rx;
        return null === Ex ? (this.deadline ??= Kx + 18e4, rx = this.deadline) : (this.transientDeadline ??= Ex + 6e4, rx = this.transientDeadline), Kx + Hx > rx ? "over" : (null === Ex ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(xx, Ex) {
            if (Ex.aborted) return Promise.resolve(!1);
            return new Promise((Hx => {
              const Kx = () => {
                  clearTimeout(rx), Hx(!1)
                },
                rx = setTimeout((() => {
                  Ex.removeEventListener("abort", Kx), Hx(!0)
                }), xx);
              Ex.addEventListener("abort", Kx, {
                once: !0
              })
            }))
          }(Hx, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Px(xx, Ex, Hx) {
      let Kx = xx,
        vx = !1;
      for (;;) {
        var fx;
        if (!Kx.result.isError()) return Hx.placed(), Kx;
        const xx = Kx.result.asError(),
          {
            retryAfterMs: cx,
            ...Tx
          } = xx.debugResult,
          px = void 0 === cx ? ox(xx) : null;
        if (void 0 === cx && null === px) return Kx;
        const hx = await Hx.waitToAskAgain(null !== cx && void 0 !== cx ? cx : Bx, null === px ? null : null !== (fx = Kx.askedAt) && void 0 !== fx ? fx : Kx.at);
        if ("left" === hx) return null;
        if ("over" === hx) {
          if (null !== px && !vx) return Kx;
          return {
            result: rx.b.errorWithCode(xx.message, xx.code, {
              ...Tx,
              serverWaitEnded: !0
            }),
            at: Kx.at,
            askedAt: Kx.askedAt
          }
        }
        vx ||= null !== px, Kx = await Ex("unreachable" === px)
      }
    }
  },
  42455: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      gamePackSource: () => rx
    });
    var Kx = Hx(7379);

    function rx(xx) {
      return {
        packKey: async Ex => (await (0, Kx.e)(xx, Ex)).customTexturePackKey,
        fetchPack: Kx.d
      }
    }
  },
  54384: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      fetchGuestContext: () => Zx,
      guestJoinTarget: () => ax,
      guestJoinWithPack: () => Yx,
      guestPackForGame: () => jx,
      invalidateGuestTrafficCode: () => ux
    });
    var Kx = Hx(1432),
      rx = Hx(1404),
      vx = Hx(1834),
      Bx = Hx(113),
      ox = Hx(40438),
      fx = Hx(11733),
      cx = Hx(1331),
      Tx = Hx(40032),
      px = Hx(42455),
      hx = Hx(42229);

    function Px() {
      if (Bx.featureFlags.useTurnstile) throw new Tx.TurnstilePageError
    }

    function Zx() {
      return (0, cx.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((xx => (console.warn("the guest context didn't load", xx), null)))
    }
    async function jx(xx, Ex, Hx, Kx) {
      try {
        const rx = await Hx;
        if (null === rx) return void console.warn(`the texture pack step for ${xx} has no guest context: the pack in play stays`);
        await Ex.packForGame(xx, (0, px.gamePackSource)(rx), Kx)
      } catch (rx) {
        console.warn(`the texture pack step for ${xx} failed: the pack in play stays`, rx)
      }
    }
    async function Yx(xx, Ex, Hx, Kx) {
      Px();
      const rx = Zx();
      return await Hx(((Ex, Hx) => jx(xx, Ex, rx, Hx))), ax(xx, Ex, Kx(), await rx)
    }
    let Sx = null,
      dx = null;
    async function Gx() {
      if ((null === Sx || Sx.hasExpired()) && (dx ??= (0, cx.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((xx => {
          Sx = xx
        })).finally((() => {
          dx = null
        })), await dx), null === Sx) throw new Error("no guest context to post as");
      return Sx.getMetricsCookies()
    }
    async function ux() {
      var xx;
      await (null === (xx = Sx) || void 0 === xx ? void 0 : xx.invalidateTrafficCode())
    }
    async function ax(xx, Ex, Hx) {
      let Bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Px();
      const Tx = null !== Bx && void 0 !== Bx ? Bx : await (0, cx.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (Sx = Tx, Tx.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const px = await async function(xx, Ex, Hx) {
        const rx = async rx => {
          const Bx = performance.now();
          let cx;
          try {
            const Bx = await vx.d.matchmakePlayer(xx, Ex, Hx, (0, ox.b)(), rx);
            cx = "gameServerHost" in Bx ? Kx.b.value(Bx) : (0, fx.f)(Bx.failReason)
          } catch (px) {
            cx = (0, fx.g)(px)
          }
          return {
            result: cx,
            at: performance.now(),
            askedAt: Bx
          }
        }, Bx = new fx.e((new AbortController).signal, (() => {})), cx = await (0, fx.m)(await rx(!1), rx, Bx);
        if (!cx.result.isError()) return cx.result.getValue();
        const Tx = cx.result.asError(),
          {
            error: px
          } = Tx.debugResult;
        if (px instanceof Error) throw px;
        if (void 0 !== px) throw new Error(Tx.message);
        throw new Error(`matchmaking refused: ${Tx.message}`)
      }(Tx, Ex, xx), Zx = performance.now(), jx = rx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(px.gameServerHost);
      if (jx.isError()) throw new Error(`no socket URL for ${px.gameServerHost}: ${jx.asError().message}`);
      const Yx = {
        endpoint: jx.getValue(),
        gameNameWithVariation: px.gameNameWithVariation,
        lobbyName: px.lobbyName
      };
      return {
        target: {
          ...await (0, hx.d)(Tx, Yx, Hx, !1),
          postCookies: Gx
        },
        matchedAt: Zx,
        freshMs: hx.b
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);