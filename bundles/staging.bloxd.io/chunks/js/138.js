export const id = 138;
export const ids = [138, 139];
export const modules = {
  7037: (xx, px, gx) => {
    gx.d(px, {
      d: () => bx,
      f: () => Ux
    });
    var Zx = gx(1444),
      Px = gx(1834);
    async function Ux(xx, px) {
      try {
        return await Px.e.getGame(xx, px, !0)
      } catch (gx) {
        if ((0, Px.h)(gx)) throw gx;
        return console.error("Failed to get game, asking again", gx), await Px.e.getGame(xx, px, !0)
      }
    }
    async function bx(xx) {
      const px = await fetch(`${Zx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === px.status || 403 === px.status) return null;
      if (!px.ok) throw new Error(`Failed to download the texture pack (${px.status})`);
      return await px.json()
    }
  },
  11365: (xx, px, gx) => {
    gx.d(px, {
      e: () => ax,
      g: () => fx,
      i: () => zx,
      l: () => sx,
      m: () => wx
    });
    var Zx = gx(739),
      Px = gx(1471),
      Ux = gx(2208);
    const bx = 5e3;

    function Fx(xx) {
      return xx.code !== Zx.i.REQUEST_TO_MATCHMAKING || !0 === xx.debugResult.Fx ? null : void 0 !== xx.debugResult.error ? (0, Ux.d)(xx.debugResult.error) ? "unreachable" : null : xx.message === Zx.k || xx.message === Zx.h ? "noServer" : null
    }

    function fx(xx, px) {
      return Px.b.errorWithCode(xx, Zx.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== px && Number.isFinite(px) ? {
          retryAfterMs: px
        } : {}
      })
    }

    function zx(xx) {
      return Px.b.errorWithCode(String(xx), Zx.i.REQUEST_TO_MATCHMAKING, {
        error: xx,
        severity: "medium"
      })
    }
    const kx = new WeakSet;

    function sx(xx) {
      kx.add(xx)
    }
    class ax {
      constructor(xx, px) {
        this.joinSignal = xx, this.onWaiting = px, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, kx.has(xx) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const gx = function(xx, px) {
            let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Zx = Math.min(Math.max(xx * 2 ** px, 2e3), 15e3);
            return Math.round(Zx * (.75 + .5 * gx()))
          }(xx, null === px ? this.restartWaits : this.transientWaits),
          Zx = performance.now();
        let Px;
        return null === px ? (this.deadline ??= Zx + 18e4, Px = this.deadline) : (this.transientDeadline ??= px + 6e4, Px = this.transientDeadline), Zx + gx > Px ? "over" : (null === px ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(xx, px) {
            if (px.aborted) return Promise.resolve(!1);
            return new Promise((gx => {
              const Zx = () => {
                  clearTimeout(Px), gx(!1)
                },
                Px = setTimeout((() => {
                  px.removeEventListener("abort", Zx), gx(!0)
                }), xx);
              px.addEventListener("abort", Zx, {
                once: !0
              })
            }))
          }(gx, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function wx(xx, px, gx) {
      let Zx = xx,
        Ux = !1;
      for (;;) {
        var fx;
        if (!Zx.result.isError()) return gx.placed(), Zx;
        const xx = Zx.result.asError(),
          {
            retryAfterMs: zx,
            ...kx
          } = xx.debugResult,
          sx = void 0 === zx ? Fx(xx) : null;
        if (void 0 === zx && null === sx) return Zx;
        const ax = await gx.waitToAskAgain(null !== zx && void 0 !== zx ? zx : bx, null === sx ? null : null !== (fx = Zx.askedAt) && void 0 !== fx ? fx : Zx.at);
        if ("left" === ax) return null;
        if ("over" === ax) {
          if (null !== sx && !Ux) return Zx;
          return {
            result: Px.b.errorWithCode(xx.message, xx.code, {
              ...kx,
              serverWaitEnded: !0
            }),
            at: Zx.at,
            askedAt: Zx.askedAt
          }
        }
        Ux ||= null !== sx, Zx = await px("unreachable" === sx)
      }
    }
  },
  44979: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      gamePackSource: () => Px
    });
    var Zx = gx(7037);

    function Px(xx) {
      return {
        packKey: async px => (await (0, Zx.f)(xx, px)).customTexturePackKey,
        fetchPack: Zx.d
      }
    }
  },
  58e3: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      fetchGuestContext: () => Nx,
      guestJoinTarget: () => qx,
      guestJoinWithPack: () => Ix,
      guestPackForGame: () => lx,
      invalidateGuestTrafficCode: () => Yx
    });
    var Zx = gx(1471),
      Px = gx(1444),
      Ux = gx(1834),
      bx = gx(110),
      Fx = gx(39933),
      fx = gx(11365),
      zx = gx(1376),
      kx = gx(39504),
      sx = gx(44979),
      ax = gx(44784);

    function wx() {
      if (bx.featureFlags.useTurnstile) throw new kx.TurnstilePageError
    }

    function Nx() {
      return (0, zx.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((xx => (console.warn("the guest context didn't load", xx), null)))
    }
    async function lx(xx, px, gx, Zx) {
      try {
        const Px = await gx;
        if (null === Px) return void console.warn(`the texture pack step for ${xx} has no guest context: the pack in play stays`);
        await px.packForGame(xx, (0, sx.gamePackSource)(Px), Zx)
      } catch (Px) {
        console.warn(`the texture pack step for ${xx} failed: the pack in play stays`, Px)
      }
    }
    async function Ix(xx, px, gx, Zx) {
      wx();
      const Px = Nx();
      return await gx(((px, gx) => lx(xx, px, Px, gx))), qx(xx, px, Zx(), await Px)
    }
    let cx = null,
      vx = null;
    async function dx() {
      if ((null === cx || cx.hasExpired()) && (vx ??= (0, zx.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((xx => {
          cx = xx
        })).finally((() => {
          vx = null
        })), await vx), null === cx) throw new Error("no guest context to post as");
      return cx.getMetricsCookies()
    }
    async function Yx() {
      var xx;
      await (null === (xx = cx) || void 0 === xx ? void 0 : xx.invalidateTrafficCode())
    }
    async function qx(xx, px, gx) {
      let bx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      wx();
      const kx = null !== bx && void 0 !== bx ? bx : await (0, zx.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (cx = kx, kx.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const sx = await async function(xx, px, gx) {
        const Px = async Px => {
          const bx = performance.now();
          let zx;
          try {
            const bx = await Ux.e.matchmakePlayer(xx, px, gx, (0, Fx.c)(), Px);
            zx = "gameServerHost" in bx ? Zx.b.value(bx) : (0, fx.g)(bx.failReason)
          } catch (sx) {
            zx = (0, fx.i)(sx)
          }
          return {
            result: zx,
            at: performance.now(),
            askedAt: bx
          }
        }, bx = new fx.e((new AbortController).signal, (() => {})), zx = await (0, fx.m)(await Px(!1), Px, bx);
        if (!zx.result.isError()) return zx.result.getValue();
        const kx = zx.result.asError(),
          {
            error: sx
          } = kx.debugResult;
        if (sx instanceof Error) throw sx;
        if (void 0 !== sx) throw new Error(kx.message);
        throw new Error(`matchmaking refused: ${kx.message}`)
      }(kx, px, xx), Nx = performance.now(), lx = Px.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(sx.gameServerHost);
      if (lx.isError()) throw new Error(`no socket URL for ${sx.gameServerHost}: ${lx.asError().message}`);
      const Ix = {
        endpoint: lx.getValue(),
        gameNameWithVariation: sx.gameNameWithVariation,
        lobbyName: sx.lobbyName
      };
      return {
        target: {
          ...await (0, ax.e)(kx, Ix, gx, !1),
          postCookies: dx
        },
        matchedAt: Nx,
        freshMs: ax.b
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);