export const id = 137;
export const ids = [137, 196];
export const modules = {
  11304: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => Ep
    });
    var Zx = gx(1855),
      Px = gx(24),
      Ux = gx(6285),
      bx = gx(74),
      Fx = gx(1764);
    var fx = gx(2406),
      zx = gx(1844),
      kx = gx(1648),
      sx = gx(1429),
      ax = gx(11312),
      wx = gx(11321),
      Nx = gx(11330),
      lx = gx(6167),
      Ix = gx(739),
      cx = gx(1376),
      vx = gx(1425),
      dx = gx(32),
      Yx = gx(1471),
      qx = gx(2157),
      hx = gx(110),
      nx = gx(825),
      ox = gx(2663),
      Lx = gx(1620),
      Tx = gx(1754),
      Cx = gx(5498),
      Hx = gx(6087),
      Bx = gx(5862),
      ex = gx(5792),
      Xx = gx(5285),
      yx = gx(3826),
      Dx = gx(133),
      Jx = gx(11332),
      Qx = gx(135),
      Kx = gx(468),
      Wx = gx(775),
      tx = gx(5817),
      Ox = gx(462),
      Vx = gx(5342),
      Mx = gx(2751),
      Gx = gx(5206),
      Sx = gx(1656),
      ux = gx(1780),
      ix = gx(7037),
      rx = gx(1834),
      mx = gx(11348),
      Ex = gx(5103),
      jx = gx(1526);

    function Rx() {
      (0, bx.useEffect)((() => {
        Ex.i.skipPlayWait()
      }), [])
    }

    function Ax(xx) {
      let {
        onApply: px,
        onSkip: gx
      } = xx;
      const {
        t: Zx
      } = (0, sx.D)();
      return Rx(), (0, jx.jsx)(Sx.h, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, jx.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Zx("customTexturePack:downloadPrompt"), (0, jx.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Zx("customTexturePack:authorWarning")
          }), (0, jx.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Zx("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: px
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: gx
        }
      })
    }

    function xp(xx) {
      let {
        onRetry: px,
        onSkip: gx
      } = xx;
      return Rx(), (0, jx.jsx)(Sx.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: px
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: gx
        }
      })
    }
    async function pp(xx, px) {
      let gx = !1;
      const Zx = kx.NotificationProvider.showCustomPopup({
          body: px => xx((() => {
            gx = !0, px()
          }), px),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Px = () => {
          Zx.tearDownNotification()
        };
      return null === px || void 0 === px || px.addEventListener("abort", Px, {
        once: !0
      }), await Zx.getResult(), null === px || void 0 === px || px.removeEventListener("abort", Px), gx && !(null !== px && void 0 !== px && px.aborted)
    }

    function gp(xx) {
      return pp(((xx, px) => (0, jx.jsx)(xp, {
        onRetry: xx,
        onSkip: px
      })), xx)
    }

    function Zp() {
      return pp(((xx, px) => (0, jx.jsx)(Ax, {
        onApply: xx,
        onSkip: px
      })))
    }
    Zp.failed = (xx, px) => (0, rx.h)(px) ? Promise.resolve(!1) : gp();
    let Pp = {
      wanted: !1
    };
    let Up = null;

    function bp(xx) {
      xx.setGamePackConfirm(Zp), Up = xx
    }
    var Fp = gx(2725),
      fp = gx(47),
      zp = gx(5294),
      kp = gx(7101);
    const sp = 1e4;
    async function ap(xx, px) {
      const gx = await (0, ix.d)(px);
      if (gx) return {
        pack: gx,
        key: px
      };
      const Zx = await cx.userContextManager.getCurrentUserContext(),
        Px = (await rx.e.getGame(Zx, xx, !0)).customTexturePackKey;
      if (!Px) return null;
      const Ux = await (0, ix.d)(Px);
      if (!Ux) throw new Error("The texture pack could not be found");
      return {
        pack: Ux,
        key: Px
      }
    }

    function wp(xx) {
      let {
        schematicId: px,
        texturePackKey: gx,
        fetched: Zx,
        onClose: Px
      } = xx;
      const [Ux, Fx] = (0, bx.useState)("prompt"), [fx, zx] = (0, bx.useState)(null), kx = (0, Fp.c)();

      function sx() {
        Px()
      }
      return "prompt" === Ux ? (0, jx.jsx)(Ax, {
        onApply: async function() {
          Fx("downloading");
          try {
            const xx = null !== Zx && void 0 !== Zx ? Zx : await ap(px, gx);
            if (!kx.current) return;
            if (!xx) return void Px();
            if ((0, Vx.k)(xx.pack)) return void Fx("refused");
            const Ux = Gx.c.toJson(),
              bx = Gx.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (Gx.c.setFromJson(xx.pack, "customGame"), await Gx.c.saveTemporaryTexturePack(xx.key), kx.current) return void(0, qx.reloadBloxd)();
            Gx.c.setFromJson(Ux, bx), await (0, zp.s)(fp.d)
          } catch (xx) {
            zx(xx instanceof Error ? xx.message : String(xx)), Fx("error")
          }
        },
        onSkip: sx
      }) : "downloading" === Ux ? (0, jx.jsx)(Sx.h, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, jx.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, jx.jsx)(ux.e, {
            showFace: !0
          })
        })
      }) : "error" === Ux ? (0, jx.jsx)(Sx.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: fx,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: sx
        }
      }) : "refused" === Ux ? (0, jx.jsx)(Sx.h, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: sx
        }
      }) : null
    }
    async function Np(xx, px) {
      await Gx.c.indexedDbValuesAreLoaded();
      const gx = await cx.userContextManager.getCurrentUserContext(),
        Zx = (0, Wx.r)(xx);
      let Px;
      try {
        Px = await (0, ix.f)(gx, Zx)
      } catch (zx) {
        return console.error("Failed to get game", zx), void(null !== px && void 0 !== px && px.aborted || (0, rx.h)(zx) || Gx.c.isUsingCustomGameTexturePack(Zx) || !await gp(px) || await Np(xx, px))
      }
      if (null !== px && void 0 !== px && px.aborted) return;
      const Ux = Px.customTexturePackKey;
      if (!Ux) return void(Gx.c.isUsingTemporaryTexturePack() && ((0, qx.reloadBloxd)(), await new Promise((() => {}))));
      if (Gx.c.isUsingTemporaryTexturePack() && Gx.c.getTemporaryTexturePackSource() === Ux) return;
      let bx;
      if (!Gx.c.isUsingTemporaryTexturePack() && Gx.c.getId() === Mx.o.CUSTOM) {
        let xx, gx;
        try {
          xx = await Promise.race([ap(Zx, Ux), new Promise((xx => {
            gx = window.setTimeout(xx, sp)
          }))])
        } catch (zx) {
          console.error("Failed to fetch the game's texture pack to compare", zx)
        } finally {
          window.clearTimeout(gx)
        }
        if (null !== px && void 0 !== px && px.aborted || null === xx) return;
        if (void 0 !== xx && !(0, Vx.k)(xx.pack) && (0, kp.b)(xx.pack, Gx.c.toJson())) return void Gx.c.noteOwnPackIsGamePack(xx.key);
        bx = xx
      }
      const Fx = kx.NotificationProvider.showCustomPopup({
          body: xx => (0, jx.jsx)(wp, {
            schematicId: Zx,
            texturePackKey: Ux,
            fetched: bx,
            onClose: xx
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        fx = () => {
          Fx.tearDownNotification()
        };
      null === px || void 0 === px || px.addEventListener("abort", fx, {
        once: !0
      }), await Fx.getResult(), null === px || void 0 === px || px.removeEventListener("abort", fx)
    }
    var lp = gx(4210),
      Ip = gx(5810),
      cp = gx(5778),
      vp = gx(2242),
      dp = gx(11355),
      Yp = gx(2215),
      qp = gx(11360),
      hp = gx(2733),
      np = gx(11362),
      op = gx(5560);
    class Lp extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Tp = gx(6360),
      Cp = gx(11365),
      Hp = gx(1547),
      Bp = gx(2149),
      ep = gx(1046),
      Xp = gx(11370),
      yp = gx(1240),
      Dp = gx(1829),
      Jp = gx(1250),
      Qp = gx(2968),
      Kp = gx(967);

    function Wp() {
      !(0, Kp.g)("portrait_fov_v1") && (0, Jp.l)() && ((0, Kp.l)("portrait_fov_v1"), (0, Qp.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Dp.flushClientAnalyticsEvents)())
    }
    var tp = gx(1233);

    function Op(xx, px, gx) {
      let Zx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Jx.h)();
      const Px = (0, Jx.g)((0, Dx.b)(xx, px), Zx);
      return void 0 === gx ? Px : (0, Dx.m)(Px, gx)
    }

    function Vp() {
      const xx = Px.e.get("clientEscMenuOptions");
      fx.gameBridge.send("setLookSensitivity", Px.e.get("isTouchScreen") ? (0, yp.D)(xx) : xx.mouseSensitivity)
    }
    const Mp = 45e3;

    function Gp(xx) {
      return lx.b.setupDiscordLobby(xx, "classic").then((() => ({
        next: "matchmake",
        discordContext: xx
      }))).catch((xx => (console.error("Failed to setup discord lobby", xx), {
        next: "back"
      })))
    }

    function Sp(xx) {
      switch (xx.next) {
        case "joinWithContext":
          return Gp(xx.discordContext);
        case "discordLogin":
          return {
            next: "discordLogin"
          };
        case "joinByName":
          return {
            next: "matchmake"
          }
      }
    }

    function ip(xx) {
      if (null === xx || void 0 === xx || !xx.isError()) return !1;
      const px = xx.asError();
      return px.code === Ix.i.REQUEST_TO_MATCHMAKING && !(0, Bp.c)(px.debugResult.error)
    }

    function rp(xx) {
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isError()) && !0 === xx.asError().debugResult.serverWaitEnded
    }
    async function mp(xx, px, gx, Zx) {
      const bx = (0, Tp.J)(px);
      async function Fx(xx, px, gx, Fx) {
        if (Fx.aborted) return null;
        null === Px.e.get("gameEntrySource") && (0, Px.l)("directPlayUrl"), ep.E && (0, mx.loadWasmPlay)().catch((() => {})), Px.e.set({
          gameState: "findingLobby"
        }), dx.m.Ak("loadingScreenState", "loadingPage:findingLobby");
        const zx = await cx.userContextManager.getCurrentUserContext();
        zx.playerHasRank("admin") || fx.gameBridge.send("setRequestedReview", null), fx.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: px,
          discordContext: xx instanceof Kx.f ? xx.getSerialisableParams() : null
        });
        const kx = Ex.i.playInputAt();
        (0, vp.g)(null !== kx && void 0 !== kx ? kx : performance.now()), Zx.fromTap = null !== kx, Zx.mark("phase_join_started");
        const sx = await async function(xx, px, gx, Zx, Px, bx, Fx) {
          try {
            await (0, tp.k)(Ux.reqLibsLoadedPromise, Mp, "Required libraries timed out")
          } catch (fx) {
            const xx = fx instanceof tp.c ? `Required libraries still loading after ${Mp/1e3} s: ${(0,Ux.requiredLibsPending)().join(", ")}` : fx.toString();
            return Yx.b.errorWithCode(xx, Ix.i.LOAD_REQUIRED_LIBS, {
              error: fx,
              severity: "medium"
            })
          }
          return dx.m.Ak("matchmakeAndPlayStepCompleted", {
            step: Ix.i.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Fx.mark("phase_libs"), (0, Ux.matchmakeAndPlayMaybeUnloaded)(xx, px, gx, Zx, Px, bx, Fx)
        }(xx, px, gx, zx, Fx, bx, Zx), ax = sx.isError() ? sx.asError() : null;
        if (Fx.aborted) return ax && (0, qp.g)(sx), fx.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== ax && void 0 !== ax && ax.debugResult.Fx) return console.log("Join cancelled:", ax.message), null;
        if (ax) return sx;
        const {
          gameNameWithVariation: wx,
          lobbyName: Nx
        } = sx.getValue();
        return Vp(), (0, Hp.Q)().setGameViewShown(!0), zx.recordJoin(wx, Nx), (0, tx.g)(wx), (0, Lx.H)(), sx
      }
      return bx && (0, Px.l)("updateRejoin"), (0, hp.k)((async Px => {
        Zx.mark("phase_prepared");
        const Ux = vx.j.waitOnCheckFromPlay();
        try {
          var zx;
          let Zx = xx,
            Ux = await Fx(Zx, px, gx, Px);
          for (let xx = 0; bx && xx < Tp.n; xx++) {
            if (rp(Ux)) {
              if ("string" !== typeof Zx || !(0, Ox.L)(Zx)) break;
              xx = Tp.n - 1, (0, Cp.l)(Px)
            }
            if (!ip(Ux) || !await (0, Tp.K)((0, Tp.u)(xx), Px)) break;
            Zx = (0, Tp.v)(Zx, xx + 1, "string" === typeof Zx && (0, Ox.L)(Zx)), Ux = await Fx(Zx, px, gx, Px)
          }
          return null !== (zx = Ux) && void 0 !== zx && zx.isError() && (0, qp.g)(Ux), Ux
        } catch (kx) {
          if ((0, Yp.reportClientError)("matchmake_failed", kx, "unexpected"), fx.gameBridge.send("leaveGame", {
              reloadPath: Px.aborted ? null : "/"
            }), Px.aborted) return null;
          throw kx
        } finally {
          Ux()
        }
      }), (async xx => {
        var gx;
        if (bx) return;
        const Zx = (0, Lx.y)();
        null !== Zx && (await Zx, xx.aborted) || (null !== (gx = Qx.d[px]) && void 0 !== gx && gx.playAdBeforeMatchmaking ? (Ex.i.skipPlayWait(), await new Promise((xx => {
          (0, Lx.T)((() => {
            xx(!0)
          }), "video_start")
        }))) : (0, Lx.T)((() => {}), "video_start"))
      }))
    }

    function Ep() {
      const {
        t: xx
      } = (0, sx.D)(), px = (0, zx.useNavigatePreserveSearch)(), gx = (0, Zx.t)(), lx = (0, Zx.y)(), vx = (0, bx.useRef)({
        t: xx,
        navigate: px
      });
      vx.current = {
        t: xx,
        navigate: px
      };
      const Dx = (0, bx.useRef)("");
      Dx.current = gx.pathname + gx.search;
      const {
        gameState: Kx,
        clientEscMenuOptions: tx
      } = (0, Px.p)(["gameState", "clientEscMenuOptions"]), Vx = (0, bx.useRef)(null), Mx = (0, bx.useRef)(!1), Gx = (0, bx.useRef)(!1), [Sx, ux] = (0, bx.useState)(0);
      var ix;
      (0, Fx.g)(Hp.d, (() => {
        Gx.current = !0, ux((xx => xx + 1))
      })), (0, bx.useEffect)((() => () => {
        dx.m.Ak("leftPlayPage")
      }), []), (0, hp.m)(), (0, hp.p)(), ix = ep.E, (0, bx.useEffect)((() => {
        if (!ix) return;
        let xx = !0;
        return (0, mx.loadWasmPlay)().then((px => {
          xx && bp(px)
        })).catch((() => {})), () => {
          var px;
          xx = !1, Pp.wanted = !1, null === (px = Up) || void 0 === px || px.setGamePackConfirm(null), Up = null
        }
      }), [ix]), (0, bx.useEffect)((() => {
        var xx, px, Zx, bx;
        (0, Ux.needGameClientNow)();
        const Fx = Gx.current;
        Gx.current = !1;
        const {
          t: sx,
          navigate: Tx
        } = vx.current, Cx = (0, lp.m)(lx, gx.search);
        if (lx.lobbyName && !new URLSearchParams(gx.search).has("lobby")) return void Tx(Op(Cx.gameNameWithVariation, Cx.lobbyName, Cx.review), {
          replace: !0
        });
        let Kx = Promise.resolve({
          next: "matchmake"
        });
        const tx = new AbortController,
          Sx = (0, lp.f)(gx.pathname, Cx.lobbyName, Px.e.get("discordContext"));
        if (gx.pathname === lp.d) {
          if (null === Sx) return void Tx("/")
        } else if (!Cx.gameNameWithVariation || !(0, Ox.H)(Cx.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Cx.gameNameWithVariation}`), void Tx(-1);
        const ux = Vx.current;
        if (!Fx && null !== ux && Cx.gameNameWithVariation === ux.gameNameWithVariation && Cx.lobbyName === ux.lobbyName) return;
        if (fx.gameBridge.latest("connectedGame").replay) return void(0, hp.g)(null);
        if ("releaseCountdown" === (null === (xx = (0, yx.k)(Cx.gameNameWithVariation)) || void 0 === xx ? void 0 : xx.type)) return console.error(`Game hasn't been released yet: ${Cx.gameNameWithVariation}`), void Tx(-1);
        null !== Sx ? Kx = Gp(Sx) : (0, nx.isDiscordClient)() && (0, lp.h)(Cx.lobbyName) && (Kx = (0, lp.j)(Cx.lobbyName, {
          getActivitySdk: () => Lx.bloxdSdkManager.discordActivity(),
          getUserContext: () => cx.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Ip.d
        }).then(Sp, (() => ({
          next: "matchmake"
        }))));
        const ix = Mx.current;
        Mx.current = !1, (0, Lx.B)(), fx.gameBridge.send("setRequestedReview", null !== (px = Cx.review) && void 0 !== px ? px : null), Px.e.set({
          gameState: "loadingScreen"
        });
        const rx = function() {
            Pp.wanted = !1;
            const xx = {
              wanted: !0
            };
            return Pp = xx, () => xx.wanted
          }(),
          Rx = new dp.e,
          Ax = Cx.gameNameWithVariation,
          xp = void 0 !== Ax && (0, Wx.l)(Ax);
        let pp = Promise.resolve();
        if (Ax && (ep.E || xp)) {
          const xx = (ep.E ? Promise.all([(0, mx.loadWasmPlay)(), cx.userContextManager.getCurrentUserContext()]).then((xx => {
            let [px, gx] = xx;
            if (Rx.mark("phase_pack_begin"), rx()) return bp(px), px.packForGame(Ax, gx, rx)
          })) : Np(Ax, tx.signal)).catch((xx => {
            console.error("Failed to check for custom texture pack", xx)
          })).then((() => {
            Rx.mark("phase_pack")
          }));
          pp = xx;
          const px = ep.E && !xp ? (0, mx.loadWasmPlay)().catch((() => {})) : xx,
            gx = Kx;
          Kx = px.then((() => gx))
        }
        ep.E && (0, Xp.h)(pp);
        const gp = {
          wasm: ep.E,
          game: Cx.gameNameWithVariation,
          custom: xp,
          lobbyName: null !== (Zx = Cx.lobbyName) && void 0 !== Zx ? Zx : null,
          direct: null !== Cx.directJoinVmUrl && void 0 !== Cx.directJoinVmUrl,
          discord: null !== Sx || (0, lp.h)(Cx.lobbyName),
          adBeforeMatchmaking: void 0 !== Ax && !0 === (null === (bx = Qx.d[Ax]) || void 0 === bx ? void 0 : bx.playAdBeforeMatchmaking),
          afterAnother: null !== Vx.current || (0, hp.e)()
        };
        (0, np.h)(null), (0, op.e)();
        const Zp = !(Up = gp).wasm || void 0 === Up.game || Up.custom || Up.direct || Up.discord || Up.adBeforeMatchmaking || Up.afterAnother ? null : () => {
          (0, vp.f)(function() {
            var xx;
            return null !== (xx = Ex.i.playInputAt()) && void 0 !== xx ? xx : performance.now()
          }()),
          function(xx, px, gx, Zx) {
            const Px = (0, np.g)();
            Ux.matchmakingLibrariesPromise.then((xx => {
              var gx;
              null === (gx = xx.loadGameAheadOfCode) || void 0 === gx || gx.call(xx, px, Zx)
            })).catch((() => {})), (0, np.h)({
              key: (0, np.e)(xx, px),
              settled: Promise.all([Ux.matchmakingLibrariesPromise, cx.userContextManager.getCurrentUserContext()]).then((Zx => {
                let [Ux, bx] = Zx;
                if ((0, np.g)() !== Px) throw new Lp;
                if (void 0 === Ux.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return gx.mark("phase_ahead_sent"), Ux.matchmakeForAhead(xx, px, bx).then((xx => (gx.markAnswer("ahead", xx), xx)))
              })).catch((xx => ({
                result: xx instanceof Lp ? Yx.b.errorWithCode(xx.message, Ix.i.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Fx: !0
                }) : Yx.b.errorWithCode(String(xx), Ix.i.REQUEST_TO_MATCHMAKING, {
                  error: xx,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(gp.lobbyName, gp.game, Rx, sp)
        };
        var Up;
        const Fp = null !== Vx.current;
        Vx.current = null, (0, hp.g)(null);
        const fp = () => {
          ix || fx.gameBridge.latest("connectedGame").review ? (0, zx.navigateToHomePage)() : (Mx.current = Fp, Tx(-1))
        };
        let zp = !1;
        const kp = gx.pathname + gx.search,
          sp = () => !zp && Dx.current === kp;
        return (0, np.c)(Kx, Zp, (xx => {
          let {
            next: px,
            discordContext: gx
          } = xx;
          sp() && (Rx.mark("phase_gate"), "matchmake" === px ? mp(null !== gx && void 0 !== gx ? gx : Cx.lobbyName, gx ? "classic" : Cx.gameNameWithVariation, Cx.directJoinVmUrl, Rx).then((xx => {
            if (null !== xx && sp())
              if (xx.isError()) {
                var px, gx;
                const Zx = xx.asError(),
                  Ux = null !== (px = Zx.debugResult.severity) && void 0 !== px ? px : "high";
                if (dx.m.Ak("joinFailed", {
                    step: null !== (gx = Zx.code) && void 0 !== gx ? gx : null,
                    severity: Ux
                  }), (0, Bp.c)(Zx.debugResult.error)) return void Bp.f.reload();
                if (Zx.code === Ix.i.SHADER_PACK) return void(0, cp.d)(Zx.message, Tx);
                const bx = Px.e.get("gameEntrySource"),
                  Fx = (0, Jx.h)(),
                  zx = Zx.code === Ix.i.INITIALISE_WEBGL ? (0, Bx.c)() : null,
                  {
                    error: lx
                  } = Zx.debugResult;
                let cx;
                if ((0, Nx.e)(sx, Zx)) cx = Promise.resolve(!1);
                else if (null !== zx) cx = (0, Bx.h)(zx);
                else if (lx instanceof Xx.k) cx = (0, ex.f)(lx);
                else {
                  let xx;
                  switch (Ux) {
                    case "low":
                      xx = "face-diagonal-mouth";
                      break;
                    case "medium":
                      xx = "face-worried";
                      break;
                    case "high":
                      xx = "face-dizzy"
                  }
                  const px = lx instanceof tp.c;
                  let gx = (0, ax.i)(Zx.message);
                  px ? gx = sx("general:gameFilesStalled") : Zx.debugResult.gameServerUnreachable ? gx = sx((0, hx.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, wx.f)(Zx.debugResult.joinFailure) && (gx = sx((0, wx.i)()));
                  cx = kx.NotificationProvider.showPromptPopup({
                    icon: xx,
                    title: Ix.D[Zx.code],
                    subtitle: (0, jx.jsxs)(jx.Fragment, {
                      children: [gx, lx instanceof Error && !px && (0, jx.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, jx.jsx)(Hx.d, {
                          errorString: lx.stack
                        })
                      })]
                    }),
                    confirmText: sx("general:tryAgain"),
                    cancelText: sx("general:cancel")
                  }).getResult().then((xx => !0 === xx))
                }
                cx.then((xx => {
                  if (xx) {
                    (0, Px.l)(bx);
                    const xx = Op(Cx.gameNameWithVariation, Cx.lobbyName, Cx.review, Fx);
                    "low" === Ux ? Tx(xx) : (0, qx.reloadBloxd)(xx)
                  }
                })), fx.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), fp()
              } else {
                const {
                  gameNameWithVariation: px,
                  lobbyName: gx
                } = xx.getValue();
                Vx.current = {
                  gameNameWithVariation: px,
                  lobbyName: gx
                };
                const Zx = Op(px, gx, Cx.review);
                Tx(Zx, {
                  replace: !0
                })
              }
          })).catch((xx => {
            if (!sp()) return;
            dx.m.Ak("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const px = (0, Jx.h)();
            kx.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, jx.jsxs)(jx.Fragment, {
                children: [sx("homePage:pleaseCopyError"), (0, jx.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, jx.jsx)(Hx.d, {
                    errorString: xx.stack
                  })
                })]
              }),
              confirmText: sx("general:tryAgain"),
              cancelText: sx("general:cancel")
            }).getResult().then((xx => {
              !0 === xx && (0, qx.reloadBloxd)(Op(Cx.gameNameWithVariation, Cx.lobbyName, Cx.review, px))
            })), fp()
          })) : "discordLogin" === px ? ((0, ox.b)(), (0, zx.navigateToHomePage)()) : Tx(-1))
        }), sp), () => {
          zp = !0, tx.abort()
        }
      }), [lx, gx.search, gx.pathname, Sx]), (0, bx.useEffect)((() => {
        const xx = "inGame" === Kx && (0, Cx.n)();
        tx.disableFullscreen && (0, Tx.f)() ? (0, Tx.l)() : tx.disableFullscreen || !(0, Tx.j)() || xx || (0, Tx.v)({
          automatic: !0
        })
      }), [Kx, tx]), (0, bx.useEffect)((() => {
        "inGame" === Kx && Vp()
      }), [Kx, tx]), (0, bx.useEffect)((() => {
        if ("inGame" !== Kx) return;
        const xx = (0, yp.G)(Vp),
          px = ((0, yp.v)() && Wp(), (0, yp.G)((xx => {
            xx && Wp()
          })));
        return () => {
          xx(), px()
        }
      }), [Kx]), (0, bx.useEffect)((() => {
        "inGame" !== Kx && Px.e.set({
          openInGameMenuName: null
        })
      }), [Kx]);
      const rx = function(xx) {
        const px = (0, Px.k)(xx),
          [gx, Zx] = (0, bx.useState)(0),
          [Ux, fx] = (0, bx.useState)(!1);
        (0, Fx.g)("gameJoined", (() => {
          (0, Px.k)(Px.e.get("gameState")) && (Zx((xx => xx + 1)), fx(!0))
        })), (0, bx.useEffect)((() => {
          px || fx(!1)
        }), [px]);
        const zx = "inGame" === xx;
        return {
          mounted: zx || px && Ux,
          shown: zx,
          key: gx
        }
      }(Kx);
      return (0, jx.jsx)(jx.Fragment, {
        children: rx.mounted && (0, jx.jsx)(Ux.InGameUi, {
          shown: rx.shown
        }, rx.key)
      })
    }
  },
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
  11330: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ix,
      i: () => cx
    });
    var Zx = gx(739),
      Px = gx(909),
      Ux = gx(775),
      bx = gx(1333),
      Fx = gx(462),
      fx = gx(2406),
      zx = gx(3826),
      kx = gx(1834),
      sx = gx(1648),
      ax = gx(1376),
      wx = gx(11321),
      Nx = gx(1844),
      lx = gx(1867);

    function Ix(xx, px) {
      const gx = !0 === px.debugResult.gameRefused,
        Ux = gx || px.code === Zx.i.REQUEST_TO_MATCHMAKING ? (0, wx.l)(px.message) : null;
      if (null !== Ux) return qx(xx, xx((0, wx.p)(Ux)), xx(wx.o[Ux])), !0;
      if (gx) return async function(xx) {
        const {
          gameNameWithVariation: px,
          lobbyName: gx,
          shownLobbyName: Zx
        } = fx.gameBridge.latest("connectedGame"), Px = "classic" === px && (0, Fx.G)(gx) ? Zx : await (0, zx.i)(xx, px, gx);
        return "" !== Px ? xx("general:cantJoinGame", {
          game: Px
        }) : xx("general:cantJoinThisGame")
      }(xx).then((gx => {
        qx(xx, gx, px.message)
      })), !0;
      const {
        joinFailure: bx
      } = px.debugResult, kx = "refused" === (null === bx || void 0 === bx ? void 0 : bx.at) ? bx.code : null;
      return kx === Px.d.reviewLobbyEmpty.code ? (qx(xx, xx("general:cantJoinThisGame"), Px.d.reviewLobbyEmpty.text), !0) : kx === Px.d.schematicNotPublished.code ? (async function(xx, px) {
        const gx = vx(),
          Zx = await Yx(gx);
        if (null === Zx || Zx.gamePublished || !await async function(xx) {
            const px = await ax.userContextManager.getCurrentUserContext();
            return !px.playerHasRank("developer") || px.getPlayerName() === xx.owner.name
          }(Zx)) return void qx(xx, xx("general:cantJoinThisGame"), px);
        await dx(xx, "rocket-launch", xx("studio:gameNotPublishedTitle", {
          game: Zx.name
        }), xx("studio:publishInStudio"), gx)
      }(xx, px.message), !0) : (kx === Px.d.schematicBanned.code || kx === Px.d.customGameTakenDown.code) && (Yx(vx()).then((px => {
        cx(xx, px)
      })), !0)
    }

    function cx(xx, px) {
      !0 !== (null === px || void 0 === px ? void 0 : px.takenDown) ? qx(xx, xx("general:cantJoinThisGame"), Px.d.customGameTakenDown.text) : dx(xx, "lock", xx("studio:gameTakenDownTitle", {
        game: px.name
      }), xx("studio:viewInStudio"), px.schematicId)
    }

    function vx() {
      return (0, Ux.r)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function dx(xx, px, gx, Zx, Px) {
      !0 === await sx.NotificationProvider.showPromptPopup({
        icon: px,
        title: gx,
        confirmText: Zx,
        cancelText: xx("general:cancel")
      }).getResult() && (0, Nx.navigatePreserveSearch)((0, lx.p)((0, bx.c)(Px), "manage"))
    }
    async function Yx(xx) {
      try {
        return await kx.e.getGame(await ax.userContextManager.getCurrentUserContext(), xx, !0)
      } catch (px) {
        return (0, kx.h)(px) || console.error(`Failed to get game ${xx}`, px), null
      }
    }

    function qx(xx, px, gx) {
      sx.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: px,
        subtitle: gx,
        confirmText: xx("general:ok"),
        cancelText: ""
      })
    }
  },
  11355: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => Fx
    });
    var Zx = gx(897),
      Px = gx(2042);
    class Ux {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, px)
      }
      markAnswer(xx, px) {
        this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", px.at);
        const gx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === px.askedAt || this.asks.has(gx) || this.asks.set(gx, {
          sentAtMs: px.askedAt,
          readAtMs: px.at
        })
      }
      arrivals() {
        return Zx.L.flatMap((xx => {
          const px = this.asks.get(xx),
            gx = void 0 === px ? void 0 : (0, Px.g)(px.sentAtMs, px.readAtMs);
          return void 0 === gx ? [] : [
            [xx, gx]
          ]
        }))
      }
      marked() {
        return Zx.L.flatMap((xx => {
          var px;
          const gx = null !== (px = this.marks.get(xx)) && void 0 !== px ? px : bx.marks.get(xx);
          return void 0 === gx ? [] : [
            [xx, gx]
          ]
        }))
      }
    }
    const bx = new Ux;

    function Fx(xx) {
      bx.mark(xx)
    }
  },
  11332: (xx, px, gx) => {
    gx.d(px, {
      e: () => lx,
      g: () => Nx,
      h: () => wx,
      l: () => ax
    });
    const Zx = {
      reason: "matchNotKept"
    };
    const Px = "replays/m/",
      Ux = "A-Za-z0-9_",
      bx = new RegExp(`^${Px.replace(/\//g,"\\/")}\\d{8}\\/[${Ux}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Fx = gx(739),
      fx = gx(1834),
      zx = gx(127),
      kx = gx(1376),
      sx = gx(11341);

    function ax() {
      const xx = zx.currentUrl.getSearchParam(zx.MATCH_REPLAY_PARAM);
      return null === xx ? null : (zx.currentUrl.removeSearchParam(zx.MATCH_REPLAY_PARAM), function(xx) {
        return "string" === typeof xx && bx.test(xx)
      }(xx) ? xx : null)
    }

    function wx() {
      return zx.currentUrl.getSearchParam(zx.MATCH_REPLAY_PARAM)
    }

    function Nx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wx();
      if (null === px) return xx;
      const gx = new URL(xx, window.location.origin);
      return gx.searchParams.set(zx.MATCH_REPLAY_PARAM, px), gx.pathname + gx.search + gx.hash
    }
    async function lx(xx) {
      (0, sx.j)(sx.c.matchDownloading);
      try {
        return {
          bytes: await fx.e.getMatchReplay(await kx.userContextManager.getCurrentUserContext(), xx),
          source: {
            fileName: xx.slice(xx.lastIndexOf("/") + 1)
          }
        }
      } catch (gx) {
        const xx = gx instanceof Fx.b && 435 === gx.httpCode && ("object" === typeof(px = gx.responseBody) && null !== px && px.reason === Zx.reason) ? sx.c.matchNotKept : sx.c.matchDownloadFailed;
        throw new Error(xx.text, {
          cause: gx
        })
      } finally {
        (0, sx.f)(sx.c.matchDownloading)
      }
      var px
    }
  },
  11341: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      f: () => zx,
      j: () => kx,
      m: () => fx
    });
    var Zx = gx(32);
    const Px = 1500,
      Ux = 1e3,
      bx = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      Fx = new Set(Object.values(bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function fx(xx) {
      return xx instanceof Error && Fx.has(xx.message) ? xx.message : void 0
    }

    function zx(xx) {
      Zx.m.Ak("hideBottomMessage", xx.text)
    }

    function kx(xx) {
      var px;
      const gx = null !== (px = xx.timeoutMs) && void 0 !== px ? px : "Error" === xx.type ? Px : Ux;
      Zx.m.Ak("showBottomMessage", {
        message: xx.text,
        timeoutLength: gx,
        type: xx.type
      })
    }
  },
  11370: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => Px
    });
    let Zx = Promise.resolve();

    function Px(xx) {
      Zx = xx
    }

    function Ux() {
      return Zx
    }
  },
  11362: (xx, px, gx) => {
    gx.d(px, {
      c: () => zx,
      e: () => Ux,
      g: () => Fx,
      h: () => bx,
      l: () => fx
    });
    let Zx = null,
      Px = 0;

    function Ux(xx, px) {
      return `${px}\n${null!==xx&&void 0!==xx?xx:""}`
    }

    function bx(xx) {
      null === xx && Px++, Zx = xx
    }

    function Fx() {
      return Px
    }

    function fx(xx) {
      const px = Zx;
      return Zx = null, null !== px && px.key === xx ? px.settled : null
    }

    function zx(xx, px, gx, Zx) {
      let Px = !1;
      const Ux = () => {
        null !== px && !Px && Zx() && (Px = !0, px())
      };
      null !== px && setTimeout(Ux, 0), xx.then((xx => {
        Ux(), gx(xx)
      }))
    }
  },
  11348: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      importClientLoad: () => sx,
      loadWasmPlay: () => Nx,
      loadWasmPlayAhead: () => lx,
      loadWasmPreviews: () => Ix
    });
    var Zx = gx(5206),
      Px = gx(2884),
      Ux = gx(2738),
      bx = gx(6264),
      Fx = gx(4595),
      fx = gx(6288),
      zx = gx(11355);
    let kx = null;

    function sx() {
      return Promise.all([gx.e(100), gx.e(119), gx.e(147), gx.e(269), gx.e(164), gx.e(165), gx.e(274), gx.e(79)]).then((() => gx(44742)))
    }

    function ax() {
      return Promise.all([gx.e(96), gx.e(100), gx.e(119), gx.e(147), gx.e(269), gx.e(164), gx.e(165), gx.e(244), gx.e(193), gx.e(307), gx.e(118), gx.e(274), gx.e(258), gx.e(342), gx.e(84)]).then((() => gx(44776)))
    }

    function wx() {
      Promise.all([gx.e(93), gx.e(97), gx.e(94), gx.e(98), gx.e(95), gx.e(96), gx.e(119), gx.e(340), gx.e(115), gx.e(341), gx.e(230), gx.e(275), gx.e(258), gx.e(60)]).then((() => gx(44931))).catch((() => {}))
    }

    function Nx() {
      return bx.c.cancelDownloadForJoin(), (0, Fx.e)(), (0, Px.f)(), (0, fx.e)(), (0, Ux.i)(), wx(), sx().then((xx => {
        let {
          startJoinLoad: px
        } = xx;
        px()
      }), (() => {})), kx ??= ax().then((xx => ((0, zx.h)("phase_chunk"), xx.startWasmPlay(), (0, zx.h)("phase_start"), xx.followPageUiPack((xx => {
        Zx.c.showGamePack(xx)
      })), xx)), (xx => {
        throw kx = null, xx
      })), kx
    }

    function lx() {
      return wx(), gx.e(139).then((() => gx(44979))).catch((() => {})), ax().then((() => {
        (0, zx.h)("phase_chunk")
      }))
    }

    function Ix() {
      return ax().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  },
  11360: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      g: () => kx
    });
    var Zx = gx(739),
      Px = gx(2215),
      Ux = gx(5285),
      bx = gx(5787),
      Fx = gx(2149);
    const fx = new WeakSet;

    function zx(xx) {
      return !0 !== xx.Fx && !(0, Fx.c)(xx.error)
    }

    function kx(xx) {
      const px = xx.asError(),
        {
          debugResult: gx
        } = px;
      if (fx.has(gx) || !zx(gx)) return;
      fx.add(gx), console.log("Failed to join lobby:", px.message);
      const Fx = "timedOut" === gx.gameServerUnreachable;
      (0, Px.reportClientError)("matchmake_failed", px.message, Fx ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Zx.i[px.code]);
      const {
        error: kx
      } = gx;
      if (kx instanceof Ux.k && "default" !== kx.packSource) {
        const xx = (0, bx.h)("js", "game" === kx.packSource ? "game" : "page", (0, bx.i)(kx));
        (0, Px.reportClientError)("texture_pack", kx, xx)
      }
    }
  },
  11321: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      f: () => fx,
      h: () => bx,
      i: () => kx,
      l: () => sx,
      o: () => wx,
      p: () => ax
    });
    var Zx = gx(909),
      Px = gx(6198);

    function Ux(xx) {
      return bx(xx) === Zx.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const Fx = new Set([Zx.d.failedConnectionArgs.code, Zx.d.failedConnectionArgs2.code, Zx.d.failedConnectionArgs4.code, Zx.d.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && Fx.has(xx.code)
    }
    let zx = 0;

    function kx() {
      return zx++, 1 === zx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function sx(xx) {
      var px;
      return null !== (px = Object.keys(Px.e).find((px => Px.e[px] === xx))) && void 0 !== px ? px : null
    }

    function ax(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const wx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11312: (xx, px, gx) => {
    gx.d(px, {
      e: () => zx,
      i: () => fx
    });
    var Zx = gx(488);

    function Px(xx) {
      if (!xx.startsWith("{")) return xx;
      let px;
      try {
        px = JSON.parse(xx)
      } catch {
        return xx
      }
      return function(xx) {
        if (null === (0, Zx.Re)(xx)) return !1;
        const {
          params: px
        } = xx;
        return void 0 === px || "object" === typeof px && null !== px && Object.values(px).every((xx => "string" === typeof xx))
      }(px) ? px : xx
    }
    var Ux = gx(1429),
      bx = gx(1480);

    function Fx(xx) {
      return (0, Ux.z)(bx.g.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
    }

    function fx(xx) {
      const px = Px(xx);
      return "string" === typeof px ? px : Fx(px)
    }

    function zx(xx) {
      const px = Px(xx);
      return "string" === typeof px ? px : Fx({
        translationKey: "moderation:kicked",
        params: {
          reason: Fx(px)
        }
      })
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
  7101: (xx, px, gx) => {
    function Zx(xx, px) {
      return bx(xx, px)
    }

    function Px(xx, px) {
      return bx(Ux(xx), Ux(px))
    }

    function Ux(xx) {
      var px, gx, Zx, Px, Ux;
      return {
        textureOverrides: null !== (px = xx.textureOverrides) && void 0 !== px ? px : {},
        modelOverrides: null !== (gx = xx.modelOverrides) && void 0 !== gx ? gx : {},
        skyBoxes: null !== (Zx = xx.skyBoxes) && void 0 !== Zx ? Zx : {},
        customCss: null !== (Px = xx.customCss) && void 0 !== Px ? Px : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ux = xx.animations) && void 0 !== Ux ? Ux : {}
      }
    }

    function bx(xx, px) {
      if (xx === px) return !0;
      if ("object" !== typeof xx || "object" !== typeof px || null === xx || null === px || Array.isArray(xx) !== Array.isArray(px)) return !1;
      const gx = xx,
        Zx = px,
        Px = Object.keys(gx);
      return Px.length === Object.keys(Zx).length && Px.every((xx => Object.prototype.hasOwnProperty.call(Zx, xx) && bx(gx[xx], Zx[xx])))
    }
    gx.d(px, {
      b: () => Px,
      c: () => Zx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);