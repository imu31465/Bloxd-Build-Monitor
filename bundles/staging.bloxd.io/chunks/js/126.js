export const id = 126;
export const ids = [126, 185];
export const modules = {
  10419: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => QH
    });
    var rx = Ox(1857),
      Kx = Ox(17),
      hx = Ox(5761),
      cx = Ox(64),
      Jx = Ox(1770);
    var tx = Ox(2318),
      Sx = Ox(1844),
      Dx = Ox(1662),
      ox = Ox(1360),
      ix = Ox(10426),
      Xx = Ox(10435),
      Ix = Ox(5676),
      jx = Ox(170),
      Nx = Ox(1294),
      Ax = Ox(21),
      fx = Ox(1422),
      Tx = Ox(2082),
      ax = Ox(99),
      Px = Ox(1595),
      zx = Ox(1755),
      Wx = Ox(4978),
      Yx = Ox(5624),
      Fx = Ox(5406),
      ux = Ox(5342),
      dx = Ox(4754),
      Gx = Ox(3528),
      bx = Ox(1622),
      Mx = Ox(10446),
      Qx = Ox(941),
      mx = Ox(1408),
      sx = Ox(1235),
      nx = Ox(5363),
      lx = Ox(1399),
      ex = Ox(4797),
      px = Ox(4662),
      Ex = Ox(1665),
      Rx = Ox(1636),
      Ux = Ox(6185),
      qx = Ox(10457),
      Lx = Ox(4352),
      Vx = Ox(1484);

    function wx(xx) {
      let {
        onApply: Hx,
        onSkip: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)();
      return (0, cx.useEffect)((() => {
        Lx.c.skipPlayWait()
      }), []), (0, Vx.jsx)(Ex.e, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Vx.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [rx("customTexturePack:downloadPrompt"), (0, Vx.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: rx("customTexturePack:authorWarning")
          }), (0, Vx.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: rx("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Hx
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ox
        }
      })
    }
    async function Bx() {
      let xx = !1;
      const Hx = Dx.NotificationProvider.showCustomPopup({
        body: Hx => (0, Vx.jsx)(wx, {
          onApply: () => {
            xx = !0, Hx()
          },
          onSkip: Hx
        }),
        disableExitButton: !0,
        disablePressBackgroundToClose: !0
      });
      return await Hx.getResult(), xx
    }
    let Zx = {
      wanted: !1
    };
    let gx = null;

    function Cx(xx) {
      xx.setGamePackConfirm(Bx), gx = xx
    }
    var kx = Ox(5068),
      yx = Ox(1824),
      vx = Ox(29),
      xH = Ox(4764);

    function HH(xx) {
      let {
        schematicId: Hx,
        texturePackKey: Ox,
        onClose: rx
      } = xx;
      const [Kx, hx] = (0, cx.useState)("prompt"), [Jx, tx] = (0, cx.useState)(null), Sx = (0, kx.d)();

      function Dx() {
        rx()
      }
      return "prompt" === Kx ? (0, Vx.jsx)(wx, {
        onApply: async function() {
          hx("downloading");
          try {
            const xx = await async function(xx, Hx) {
              const Ox = await (0, Ux.c)(Hx);
              if (Ox) return {
                pack: Ox,
                key: Hx
              };
              const rx = await Nx.userContextManager.getCurrentUserContext(),
                Kx = (await yx.b.getGame(rx, xx, !0)).customTexturePackKey;
              if (!Kx) return null;
              const hx = await (0, Ux.c)(Kx);
              if (!hx) throw new Error("The texture pack could not be found");
              return {
                pack: hx,
                key: Kx
              }
            }(Hx, Ox);
            if (!Sx.current) return;
            if (!xx) return void rx();
            if ((0, ex.g)(xx.pack)) return void hx("refused");
            const Kx = px.c.toJson(),
              cx = px.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (px.c.setFromJson(xx.pack, "customGame"), await px.c.saveTemporaryTexturePack(xx.key), Sx.current) return void(0, Tx.reloadBloxd)();
            px.c.setFromJson(Kx, cx), await (0, xH.t)(vx.e)
          } catch (xx) {
            tx(xx instanceof Error ? xx.message : String(xx)), hx("error")
          }
        },
        onSkip: Dx
      }) : "downloading" === Kx ? (0, Vx.jsx)(Ex.e, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, Vx.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, Vx.jsx)(Rx.c, {
            showFace: !0
          })
        })
      }) : "error" === Kx ? (0, Vx.jsx)(Ex.e, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: Jx,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Dx
        }
      }) : "refused" === Kx ? (0, Vx.jsx)(Ex.e, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Dx
        }
      }) : null
    }
    var OH = Ox(10471),
      rH = Ox(5334),
      KH = Ox(2148),
      hH = Ox(10464),
      cH = Ox(2119),
      JH = Ox(10473),
      tH = Ox(2552),
      SH = Ox(10478),
      DH = Ox(5050);
    class oH extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var iH = Ox(5822),
      XH = Ox(10487),
      IH = Ox(1510),
      jH = Ox(2073),
      NH = Ox(769),
      AH = Ox(10492),
      fH = Ox(882),
      TH = Ox(1816),
      aH = Ox(899),
      PH = Ox(2613),
      zH = Ox(308);

    function WH() {
      !(0, zH.k)("portrait_fov_v1") && (0, aH.j)() && ((0, zH.q)("portrait_fov_v1"), (0, PH.g)("portrait_fov_v1", "portrait_fov.start"), (0, TH.flushClientAnalyticsEvents)())
    }
    var YH = Ox(1999);

    function FH(xx, Hx) {
      let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Mx.e)();
      return (0, Mx.c)((0, bx.d)(xx, Hx), Ox)
    }

    function uH() {
      const xx = Kx.b.get("clientEscMenuOptions");
      tx.gameBridge.send("setLookSensitivity", Kx.b.get("isTouchScreen") ? (0, fH.D)(xx) : xx.mouseSensitivity)
    }
    const dH = 45e3;

    function GH(xx) {
      if (null === xx || void 0 === xx || !xx.isError()) return !1;
      const Hx = xx.asError();
      return Hx.code === jx.k.REQUEST_TO_MATCHMAKING && !(0, jH.e)(Hx.debugResult.error)
    }

    function bH(xx) {
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isError()) && !0 === xx.asError().debugResult.serverWaitEnded
    }
    async function MH(xx, Hx, Ox, rx) {
      const cx = (0, iH.L)(Hx);
      async function Jx(xx, Hx, Ox, Jx) {
        if (Jx.aborted) return null;
        null === Kx.b.get("gameEntrySource") && (0, Kx.j)("directPlayUrl"), NH.G && (0, qx.loadWasmPlay)().catch((() => {})), Kx.b.set({
          gameState: "findingLobby"
        }), Ax.j.ao("loadingScreenState", "loadingPage:findingLobby");
        const Sx = await Nx.userContextManager.getCurrentUserContext();
        tx.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Hx,
          discordContext: xx instanceof mx.f ? xx.getSerialisableParams() : null
        });
        const Dx = Lx.c.playInputAt();
        (0, KH.e)(null !== Dx && void 0 !== Dx ? Dx : performance.now()), rx.fromTap = null !== Dx, rx.mark("phase_join_started");
        const ox = await async function(xx, Hx, Ox, rx, Kx, cx, Jx) {
          try {
            await (0, YH.j)(hx.reqLibsLoadedPromise, dH, "Required libraries timed out")
          } catch (tx) {
            const xx = tx instanceof YH.e ? `Required libraries still loading after ${dH/1e3} s: ${(0,hx.requiredLibsPending)().join(", ")}` : tx.toString();
            return fx.e.errorWithCode(xx, jx.k.LOAD_REQUIRED_LIBS, {
              error: tx,
              severity: "medium"
            })
          }
          return Ax.j.ao("matchmakeAndPlayStepCompleted", {
            step: jx.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Jx.mark("phase_libs"), (0, hx.matchmakeAndPlayMaybeUnloaded)(xx, Hx, Ox, rx, Kx, cx, Jx)
        }(xx, Hx, Ox, Sx, Jx, cx, rx), ix = ox.isError() ? ox.asError() : null;
        if (Jx.aborted) return ix && (0, JH.h)(ox), tx.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== ix && void 0 !== ix && ix.debugResult.rH) return console.log("Join cancelled:", ix.message), null;
        if (ix) return ox;
        const {
          gameNameWithVariation: Xx,
          lobbyName: Ix
        } = ox.getValue();
        return uH(), (0, IH.S)().setGameViewShown(!0), Sx.recordJoin(Xx, Ix), (0, nx.e)(Xx), (0, Px.M)(), ox
      }
      return cx && (0, Kx.j)("updateRejoin"), (0, tH.h)((async Kx => {
        rx.mark("phase_prepared");
        try {
          var hx;
          let rx = xx,
            tx = await Jx(rx, Hx, Ox, Kx);
          for (let xx = 0; cx && xx < iH.l; xx++) {
            if (bH(tx)) {
              if ("string" !== typeof rx || !(0, lx.I)(rx)) break;
              xx = iH.l - 1, (0, XH.f)(Kx)
            }
            if (!GH(tx) || !await (0, iH.O)((0, iH.u)(xx), Kx)) break;
            rx = (0, iH.v)(rx, xx + 1, "string" === typeof rx && (0, lx.I)(rx)), tx = await Jx(rx, Hx, Ox, Kx)
          }
          return null !== (hx = tx) && void 0 !== hx && hx.isError() && (0, JH.h)(tx), tx
        } catch (Sx) {
          if ((0, cH.reportClientError)("matchmake_failed", Sx, "unexpected"), tx.gameBridge.send("leaveGame", {
              reloadPath: Kx.aborted ? null : "/"
            }), Kx.aborted) return null;
          throw Sx
        }
      }), (async xx => {
        var Ox;
        if (cx) return;
        const rx = (0, Px.E)();
        null !== rx && (await rx, xx.aborted) || (null !== (Ox = Qx.e[Hx]) && void 0 !== Ox && Ox.playAdBeforeMatchmaking ? (Lx.c.skipPlayWait(), await new Promise((xx => {
          (0, Px.Y)((() => {
            xx(!0)
          }), "video_start")
        }))) : (0, Px.Y)((() => {}), "video_start"))
      }))
    }

    function QH() {
      const {
        t: xx
      } = (0, ox.D)(), Hx = (0, Sx.useNavigatePreserveSearch)(), Ox = (0, rx.x)(), bx = (0, rx.C)(), mx = (0, cx.useRef)({
        t: xx,
        navigate: Hx
      });
      mx.current = {
        t: xx,
        navigate: Hx
      };
      const nx = (0, cx.useRef)("");
      nx.current = Ox.pathname + Ox.search;
      const {
        gameState: ex,
        clientEscMenuOptions: Ex
      } = (0, Kx.k)(["gameState", "clientEscMenuOptions"]), Rx = (0, cx.useRef)(null), Ux = (0, cx.useRef)(!1), wx = (0, cx.useRef)(!1), [Bx, kx] = (0, cx.useState)(0);
      var vx;
      (0, Jx.e)(IH.d, (() => {
        wx.current = !0, kx((xx => xx + 1))
      })), (0, cx.useEffect)((() => () => {
        Ax.j.ao("leftPlayPage")
      }), []), (0, tH.k)(), (0, tH.m)(), vx = NH.G, (0, cx.useEffect)((() => {
        if (!vx) return;
        let xx = !0;
        return (0, qx.loadWasmPlay)().then((Hx => {
          xx && Cx(Hx)
        })).catch((() => {})), () => {
          var Hx;
          xx = !1, Zx.wanted = !1, null === (Hx = gx) || void 0 === Hx || Hx.setGamePackConfirm(null), gx = null
        }
      }), [vx]), (0, cx.useEffect)((() => {
        var xx, Hx, rx;
        (0, hx.needGameClientNow)();
        const cx = wx.current;
        wx.current = !1;
        const {
          t: Jx,
          navigate: ox
        } = mx.current, zx = (0, OH.c)(bx, Ox.search);
        if (bx.lobbyName && !new URLSearchParams(Ox.search).has("lobby")) return void ox(FH(zx.gameNameWithVariation, zx.lobbyName), {
          replace: !0
        });
        let Wx = Promise.resolve({
          shouldMatchmake: !0
        });
        const ex = new AbortController;
        if ("/play/discord-custom-lobby" === Ox.pathname) {
          const xx = Kx.b.get("discordContext");
          if (!xx) return void ox("/");
          Wx = Ix.d.setupDiscordLobby(xx, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: xx
          }))).catch((Hx => (console.error("Failed to setup discord lobby", Hx), {
            shouldMatchmake: !1,
            discordContext: xx
          })))
        } else if (!zx.gameNameWithVariation || !(0, lx.G)(zx.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${zx.gameNameWithVariation}`), void ox(-1);
        const Ex = Rx.current;
        if (!cx && null !== Ex && zx.gameNameWithVariation === Ex.gameNameWithVariation && zx.lobbyName === Ex.lobbyName) return;
        if (tx.gameBridge.latest("connectedGame").replay) return void(0, tH.f)(null);
        if ("releaseCountdown" === (null === (xx = (0, Gx.i)(zx.gameNameWithVariation)) || void 0 === xx ? void 0 : xx.type)) return console.error(`Game hasn't been released yet: ${zx.gameNameWithVariation}`), void ox(-1);
        const Bx = Ux.current;
        Ux.current = !1, (0, Px.G)(), Kx.b.set({
          gameState: "loadingScreen"
        });
        const gx = function() {
            Zx.wanted = !1;
            const xx = {
              wanted: !0
            };
            return Zx = xx, () => xx.wanted
          }(),
          kx = new hH.e,
          vx = zx.gameNameWithVariation,
          xH = void 0 !== vx && (0, sx.l)(vx);
        let cH = Promise.resolve();
        if (vx && (NH.G || xH)) {
          const xx = NH.G ? Promise.all([(0, qx.loadWasmPlay)(), Nx.userContextManager.getCurrentUserContext()]).then((xx => {
            let [Hx, Ox] = xx;
            if (kx.mark("phase_pack_begin"), gx()) return Cx(Hx), Hx.packForGame(vx, Ox, gx)
          })) : async function(xx, Hx) {
            await px.c.indexedDbValuesAreLoaded();
            const Ox = await Nx.userContextManager.getCurrentUserContext(),
              rx = (0, sx.t)(xx);
            let Kx;
            try {
              Kx = await yx.b.getGame(Ox, rx, !0)
            } catch (tx) {
              return void console.error("Failed to get game", tx)
            }
            if (null !== Hx && void 0 !== Hx && Hx.aborted) return;
            const hx = Kx.customTexturePackKey;
            if (!hx) return void(px.c.isUsingTemporaryTexturePack() && ((0, Tx.reloadBloxd)(), await new Promise((() => {}))));
            if (px.c.isUsingTemporaryTexturePack() && px.c.getTemporaryTexturePackSource() === hx) return;
            const cx = Dx.NotificationProvider.showCustomPopup({
                body: xx => (0, Vx.jsx)(HH, {
                  schematicId: rx,
                  texturePackKey: hx,
                  onClose: xx
                }),
                disableExitButton: !0,
                disablePressBackgroundToClose: !0
              }),
              Jx = () => {
                cx.tearDownNotification()
              };
            null === Hx || void 0 === Hx || Hx.addEventListener("abort", Jx, {
              once: !0
            }), await cx.getResult(), null === Hx || void 0 === Hx || Hx.removeEventListener("abort", Jx)
          }(vx, ex.signal), Hx = xx.catch((xx => {
            console.error("Failed to check for custom texture pack", xx)
          })).then((() => {
            kx.mark("phase_pack")
          }));
          cH = Hx;
          const Ox = NH.G && !xH ? (0, qx.loadWasmPlay)().catch((() => {})) : Hx,
            rx = Wx;
          Wx = Ox.then((() => rx))
        }
        NH.G && (0, AH.i)(cH);
        const JH = {
          wasm: NH.G,
          game: zx.gameNameWithVariation,
          custom: xH,
          lobbyName: null !== (Hx = zx.lobbyName) && void 0 !== Hx ? Hx : null,
          direct: null !== zx.directJoinVmUrl && void 0 !== zx.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === Ox.pathname,
          adBeforeMatchmaking: void 0 !== vx && !0 === (null === (rx = Qx.e[vx]) || void 0 === rx ? void 0 : rx.playAdBeforeMatchmaking),
          afterAnother: null !== Rx.current || (0, tH.c)()
        };
        (0, SH.k)(null), (0, DH.c)();
        const iH = !(XH = JH).wasm || void 0 === XH.game || XH.custom || XH.direct || XH.discord || XH.adBeforeMatchmaking || XH.afterAnother ? null : () => {
          (0, KH.d)(function() {
            var xx;
            return null !== (xx = Lx.c.playInputAt()) && void 0 !== xx ? xx : performance.now()
          }()),
          function(xx, Hx, Ox, rx) {
            const Kx = (0, SH.i)();
            hx.matchmakingLibrariesPromise.then((xx => {
              var Ox;
              null === (Ox = xx.loadGameAheadOfCode) || void 0 === Ox || Ox.call(xx, Hx, rx)
            })).catch((() => {})), (0, SH.k)({
              key: (0, SH.f)(xx, Hx),
              settled: Promise.all([hx.matchmakingLibrariesPromise, Nx.userContextManager.getCurrentUserContext()]).then((rx => {
                let [hx, cx] = rx;
                if ((0, SH.i)() !== Kx) throw new oH;
                if (void 0 === hx.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return Ox.mark("phase_ahead_sent"), hx.matchmakeForAhead(xx, Hx, cx).then((xx => (Ox.mark("phase_ahead_answered", xx.at), xx)))
              })).catch((xx => ({
                result: xx instanceof oH ? fx.e.errorWithCode(xx.message, jx.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  rH: !0
                }) : fx.e.errorWithCode(String(xx), jx.k.REQUEST_TO_MATCHMAKING, {
                  error: xx,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(JH.lobbyName, JH.game, kx, PH)
        };
        var XH;
        const IH = null !== Rx.current;
        Rx.current = null, (0, tH.f)(null);
        const fH = () => {
          Bx ? (0, Sx.navigateToHomePage)() : (Ux.current = IH, ox(-1))
        };
        let TH = !1;
        const aH = Ox.pathname + Ox.search,
          PH = () => !TH && nx.current === aH;
        return (0, SH.c)(Wx, iH, (xx => {
          let {
            shouldMatchmake: Hx,
            discordContext: Ox
          } = xx;
          PH() && (kx.mark("phase_gate"), Hx ? MH(null !== Ox && void 0 !== Ox ? Ox : zx.lobbyName, Ox ? "classic" : zx.gameNameWithVariation, zx.directJoinVmUrl, kx).then((xx => {
            if (null !== xx && PH())
              if (xx.isError()) {
                var Hx, Ox;
                const rx = xx.asError(),
                  hx = null !== (Hx = rx.debugResult.severity) && void 0 !== Hx ? Hx : "high";
                if (Ax.j.ao("joinFailed", {
                    step: null !== (Ox = rx.code) && void 0 !== Ox ? Ox : null,
                    severity: hx
                  }), (0, jH.e)(rx.debugResult.error)) return void jH.i.reload();
                if (rx.code === jx.k.SHADER_PACK) return void(0, rH.b)(rx.message, ox);
                const cx = Kx.b.get("gameEntrySource"),
                  Sx = (0, Mx.e)(),
                  Ix = rx.code === jx.k.INITIALISE_WEBGL ? (0, Fx.e)() : null,
                  {
                    error: Nx
                  } = rx.debugResult;
                let fx;
                if ((0, Xx.d)(Jx, rx)) fx = Promise.resolve(!1);
                else if (null !== Ix) fx = (0, Fx.l)(Ix);
                else if (Nx instanceof dx.m) fx = (0, ux.e)(Nx);
                else {
                  let xx;
                  switch (hx) {
                    case "low":
                      xx = "face-diagonal-mouth";
                      break;
                    case "medium":
                      xx = "face-worried";
                      break;
                    case "high":
                      xx = "face-dizzy"
                  }
                  const Hx = Nx instanceof YH.e;
                  let Ox = (0, ix.g)(rx.message);
                  Hx ? Ox = Jx("general:gameFilesStalled") : rx.debugResult.gameServerUnreachable && (Ox = Jx((0, ax.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  fx = Dx.NotificationProvider.showPromptPopup({
                    icon: xx,
                    title: jx.B[rx.code],
                    subtitle: (0, Vx.jsxs)(Vx.Fragment, {
                      children: [Ox, Nx instanceof Error && !Hx && (0, Vx.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Vx.jsx)(Yx.e, {
                          errorString: Nx.stack
                        })
                      })]
                    }),
                    confirmText: Jx("general:tryAgain"),
                    cancelText: Jx("general:cancel")
                  }).getResult().then((xx => !0 === xx))
                }
                fx.then((xx => {
                  if (xx) {
                    (0, Kx.j)(cx);
                    const xx = FH(zx.gameNameWithVariation, zx.lobbyName, Sx);
                    "low" === hx ? ox(xx) : (0, Tx.reloadBloxd)(xx)
                  }
                })), tx.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), fH()
              } else {
                const {
                  gameNameWithVariation: Hx,
                  lobbyName: Ox
                } = xx.getValue();
                Rx.current = {
                  gameNameWithVariation: Hx,
                  lobbyName: Ox
                };
                const rx = FH(Hx, Ox);
                ox(rx, {
                  replace: !0
                })
              }
          })).catch((xx => {
            if (!PH()) return;
            Ax.j.ao("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Hx = (0, Mx.e)();
            Dx.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Vx.jsxs)(Vx.Fragment, {
                children: [Jx("homePage:pleaseCopyError"), (0, Vx.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Vx.jsx)(Yx.e, {
                    errorString: xx.stack
                  })
                })]
              }),
              confirmText: Jx("general:tryAgain"),
              cancelText: Jx("general:cancel")
            }).getResult().then((xx => {
              !0 === xx && (0, Tx.reloadBloxd)(FH(zx.gameNameWithVariation, zx.lobbyName, Hx))
            })), fH()
          })) : ox(-1))
        }), PH), () => {
          TH = !0, ex.abort()
        }
      }), [bx, Ox.search, Ox.pathname, Bx]), (0, cx.useEffect)((() => {
        const xx = "inGame" === ex && (0, Wx.g)();
        Ex.disableFullscreen && (0, zx.f)() ? (0, zx.k)() : Ex.disableFullscreen || !(0, zx.h)() || xx || (0, zx.p)({
          automatic: !0
        })
      }), [ex, Ex]), (0, cx.useEffect)((() => {
        "inGame" === ex && uH()
      }), [ex, Ex]), (0, cx.useEffect)((() => {
        if ("inGame" !== ex) return;
        const xx = (0, fH.F)(uH),
          Hx = ((0, fH.y)() && WH(), (0, fH.F)((xx => {
            xx && WH()
          })));
        return () => {
          xx(), Hx()
        }
      }), [ex]), (0, cx.useEffect)((() => {
        "inGame" !== ex && Kx.b.set({
          openInGameMenuName: null
        })
      }), [ex]);
      const xH = function(xx) {
        const Hx = (0, Kx.f)(xx),
          [Ox, rx] = (0, cx.useState)(0),
          [hx, tx] = (0, cx.useState)(!1);
        (0, Jx.e)("gameJoined", (() => {
          (0, Kx.f)(Kx.b.get("gameState")) && (rx((xx => xx + 1)), tx(!0))
        })), (0, cx.useEffect)((() => {
          Hx || tx(!1)
        }), [Hx]);
        const Sx = "inGame" === xx;
        return {
          mounted: Sx || Hx && hx,
          shown: Sx,
          key: Ox
        }
      }(ex);
      return (0, Vx.jsx)(Vx.Fragment, {
        children: xH.mounted && (0, Vx.jsx)(hx.InGameUi, {
          shown: xH.shown
        }, xH.key)
      })
    }
  },
  6185: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Kx
    });
    var rx = Ox(1373);
    async function Kx(xx) {
      const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Hx.status || 403 === Hx.status) return null;
      if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
      return await Hx.json()
    }
  },
  10435: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Nx,
      f: () => Ax
    });
    var rx = Ox(170),
      Kx = Ox(212),
      hx = Ox(1235),
      cx = Ox(1243),
      Jx = Ox(1399),
      tx = Ox(2318),
      Sx = Ox(3528),
      Dx = Ox(1824),
      ox = Ox(1662),
      ix = Ox(1294),
      Xx = Ox(10444),
      Ix = Ox(1844),
      jx = Ox(1872);

    function Nx(xx, Hx) {
      const Ox = !0 === Hx.debugResult.gameRefused,
        hx = Ox || Hx.code === rx.k.REQUEST_TO_MATCHMAKING ? (0, Xx.j)(Hx.message) : null;
      if (null !== hx) return Px(xx, xx((0, Xx.p)(hx)), xx(Xx.m[hx])), !0;
      if (Ox) return async function(xx) {
        const {
          gameNameWithVariation: Hx,
          lobbyName: Ox,
          shownLobbyName: rx
        } = tx.gameBridge.latest("connectedGame"), Kx = "classic" === Hx && (0, Jx.C)(Ox) ? rx : await (0, Sx.f)(xx, Hx, Ox);
        return "" !== Kx ? xx("general:cantJoinGame", {
          game: Kx
        }) : xx("general:cantJoinThisGame")
      }(xx).then((Ox => {
        Px(xx, Ox, Hx.message)
      })), !0;
      const {
        joinFailure: cx
      } = Hx.debugResult, Dx = "refused" === (null === cx || void 0 === cx ? void 0 : cx.at) ? cx.code : null;
      return Dx === Kx.e.schematicNotPublished.code ? (async function(xx, Hx) {
        const Ox = fx(),
          rx = await ax(Ox);
        if (null === rx || rx.gamePublished) return void Px(xx, xx("general:cantJoinThisGame"), Hx);
        await Tx(xx, "rocket-launch", xx("studio:gameNotPublishedTitle", {
          game: rx.name
        }), xx("studio:publishInStudio"), Ox)
      }(xx, Hx.message), !0) : (Dx === Kx.e.schematicBanned.code || Dx === Kx.e.customGameTakenDown.code) && (ax(fx()).then((Hx => {
        Ax(xx, Hx)
      })), !0)
    }

    function Ax(xx, Hx) {
      !0 !== (null === Hx || void 0 === Hx ? void 0 : Hx.takenDown) ? Px(xx, xx("general:cantJoinThisGame"), Kx.e.customGameTakenDown.text) : Tx(xx, "lock", xx("studio:gameTakenDownTitle", {
        game: Hx.name
      }), xx("studio:viewInStudio"), Hx.schematicId)
    }

    function fx() {
      return (0, hx.t)(tx.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Tx(xx, Hx, Ox, rx, Kx) {
      !0 === await ox.NotificationProvider.showPromptPopup({
        icon: Hx,
        title: Ox,
        confirmText: rx,
        cancelText: xx("general:cancel")
      }).getResult() && (0, Ix.navigatePreserveSearch)((0, jx.r)((0, cx.d)(Kx), "manage"))
    }
    async function ax(xx) {
      try {
        return await Dx.b.getGame(await ix.userContextManager.getCurrentUserContext(), xx, !0)
      } catch (Hx) {
        return (0, Dx.e)(Hx) || console.error(`Failed to get game ${xx}`, Hx), null
      }
    }

    function Px(xx, Hx, Ox) {
      ox.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Hx,
        subtitle: Ox,
        confirmText: xx("general:ok"),
        cancelText: ""
      })
    }
  },
  10471: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx
    });
    var rx = Ox(1622),
      Kx = Ox(1399),
      hx = Ox(730);

    function cx(xx) {
      return xx = function(xx, Hx) {
        var Ox;
        const rx = new URLSearchParams(Hx),
          Kx = rx.get("lobby"),
          hx = rx.get("vm"),
          cx = null !== (Ox = Kx) && void 0 !== Ox ? Ox : xx.lobbyName,
          Jx = null !== hx && void 0 !== hx ? hx : xx.directJoinVmUrl;
        if (cx === xx.lobbyName && Jx === xx.directJoinVmUrl) return xx;
        return {
          ...xx,
          lobbyName: cx,
          directJoinVmUrl: Jx
        }
      }(xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), xx = function(xx) {
        if ((0, hx.O)(xx.directJoinVmUrl)) return xx;
        const Hx = (0, Kx.X)(xx.directJoinVmUrl);
        null === Hx && (xx.directJoinVmUrl = void 0);
        return xx
      }(xx = function(xx) {
        if ((0, hx.O)(xx.gameNameWithVariation)) return xx;
        return xx.gameNameWithVariation = (0, rx.o)(xx.gameNameWithVariation), xx
      }(xx))
    }
  },
  10464: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      g: () => cx
    });
    var rx = Ox(195);
    class Kx {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, Hx)
      }
      marked() {
        return rx.N.flatMap((xx => {
          var Hx;
          const Ox = null !== (Hx = this.marks.get(xx)) && void 0 !== Hx ? Hx : hx.marks.get(xx);
          return void 0 === Ox ? [] : [
            [xx, Ox]
          ]
        }))
      }
    }
    const hx = new Kx;

    function cx(xx) {
      hx.mark(xx)
    }
  },
  10446: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => jx,
      c: () => Ix,
      e: () => Xx,
      i: () => ix
    });
    const rx = {
      reason: "matchNotKept"
    };
    const Kx = "replays/m/",
      hx = "A-Za-z0-9_",
      cx = new RegExp(`^${Kx.replace(/\//g,"\\/")}\\d{8}\\/[${hx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Jx = Ox(170),
      tx = Ox(1824),
      Sx = Ox(107),
      Dx = Ox(1294),
      ox = Ox(10452);

    function ix() {
      const xx = Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM);
      return null === xx ? null : (Sx.currentUrl.removeSearchParam(Sx.MATCH_REPLAY_PARAM), function(xx) {
        return "string" === typeof xx && cx.test(xx)
      }(xx) ? xx : null)
    }

    function Xx() {
      return Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM)
    }

    function Ix(xx) {
      let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx();
      if (null === Hx) return xx;
      const Ox = new URL(xx, window.location.origin);
      return Ox.searchParams.set(Sx.MATCH_REPLAY_PARAM, Hx), Ox.pathname + Ox.search + Ox.hash
    }
    async function jx(xx) {
      (0, ox.h)(ox.d.matchDownloading);
      try {
        return {
          bytes: await tx.b.getMatchReplay(await Dx.userContextManager.getCurrentUserContext(), xx),
          source: {
            fileName: xx.slice(xx.lastIndexOf("/") + 1)
          }
        }
      } catch (Ox) {
        const xx = Ox instanceof Jx.c && 435 === Ox.httpCode && ("object" === typeof(Hx = Ox.responseBody) && null !== Hx && Hx.reason === rx.reason) ? ox.d.matchNotKept : ox.d.matchDownloadFailed;
        throw new Error(xx.text, {
          cause: Ox
        })
      } finally {
        (0, ox.f)(ox.d.matchDownloading)
      }
      var Hx
    }
  },
  10452: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx,
      f: () => Sx,
      h: () => Dx,
      i: () => tx
    });
    var rx = Ox(21);
    const Kx = 1500,
      hx = 1e3,
      cx = {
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
      Jx = new Set(Object.values(cx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function tx(xx) {
      return xx instanceof Error && Jx.has(xx.message) ? xx.message : void 0
    }

    function Sx(xx) {
      rx.j.ao("hideBottomMessage", xx.text)
    }

    function Dx(xx) {
      var Hx;
      const Ox = null !== (Hx = xx.timeoutMs) && void 0 !== Hx ? Hx : "Error" === xx.type ? Kx : hx;
      rx.j.ao("showBottomMessage", {
        message: xx.text,
        timeoutLength: Ox,
        type: xx.type
      })
    }
  },
  10492: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => Kx
    });
    let rx = Promise.resolve();

    function Kx(xx) {
      rx = xx
    }

    function hx() {
      return rx
    }
  },
  10478: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Sx,
      f: () => hx,
      i: () => Jx,
      k: () => cx,
      l: () => tx
    });
    let rx = null,
      Kx = 0;

    function hx(xx, Hx) {
      return `${Hx}\n${null!==xx&&void 0!==xx?xx:""}`
    }

    function cx(xx) {
      null === xx && Kx++, rx = xx
    }

    function Jx() {
      return Kx
    }

    function tx(xx) {
      const Hx = rx;
      return rx = null, null !== Hx && Hx.key === xx ? Hx.settled : null
    }

    function Sx(xx, Hx, Ox, rx) {
      let Kx = !1;
      const hx = () => {
        null !== Hx && !Kx && rx() && (Kx = !0, Hx())
      };
      null !== Hx && setTimeout(hx, 0), xx.then((xx => {
        hx(), Ox(xx)
      }))
    }
  },
  10457: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      importClientLoad: () => ox,
      loadWasmPlay: () => Ix,
      loadWasmPlayAhead: () => jx,
      loadWasmPreviews: () => Nx
    });
    var rx = Ox(4662),
      Kx = Ox(3279),
      hx = Ox(2559),
      cx = Ox(5753),
      Jx = Ox(5085),
      tx = Ox(5768),
      Sx = Ox(10464);
    let Dx = null;

    function ox() {
      return Promise.all([Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(254), Ox.e(72)]).then((() => Ox(43409)))
    }

    function ix() {
      return Promise.all([Ox.e(89), Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(226), Ox.e(182), Ox.e(249), Ox.e(104), Ox.e(235), Ox.e(254), Ox.e(77)]).then((() => Ox(43446)))
    }

    function Xx() {
      Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(106), Ox.e(103), Ox.e(313), Ox.e(216), Ox.e(287), Ox.e(252), Ox.e(235), Ox.e(56)]).then((() => Ox(43602))).catch((() => {}))
    }

    function Ix() {
      return cx.c.cancelDownloadForJoin(), (0, Jx.b)(), (0, Kx.g)(), (0, tx.d)(), (0, hx.h)(), Xx(), ox().then((xx => {
        let {
          startJoinLoad: Hx
        } = xx;
        Hx()
      }), (() => {})), Dx ??= ix().then((xx => ((0, Sx.g)("phase_chunk"), xx.startWasmPlay(), (0, Sx.g)("phase_start"), xx.followPageUiPack((xx => {
        rx.c.showGamePack(xx)
      })), xx)), (xx => {
        throw Dx = null, xx
      })), Dx
    }

    function jx() {
      return Xx(), Ox.e(127).then((() => Ox(43636))).catch((() => {})), ix().then((() => {
        (0, Sx.g)("phase_chunk")
      }))
    }

    function Nx() {
      return ix().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  },
  10473: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      h: () => Dx
    });
    var rx = Ox(170),
      Kx = Ox(2119),
      hx = Ox(4754),
      cx = Ox(5339),
      Jx = Ox(2073);
    const tx = new WeakSet;

    function Sx(xx) {
      return !0 !== xx.rH && !(0, Jx.e)(xx.error)
    }

    function Dx(xx) {
      const Hx = xx.asError(),
        {
          debugResult: Ox
        } = Hx;
      if (tx.has(Ox) || !Sx(Ox)) return;
      tx.add(Ox), console.log("Failed to join lobby:", Hx.message);
      const Jx = "timedOut" === Ox.gameServerUnreachable;
      (0, Kx.reportClientError)("matchmake_failed", Hx.message, Jx ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : rx.k[Hx.code]);
      const {
        error: Dx
      } = Ox;
      if (Dx instanceof hx.m && "default" !== Dx.packSource) {
        const xx = (0, cx.g)("js", "game" === Dx.packSource ? "game" : "page", (0, cx.k)(Dx));
        (0, Kx.reportClientError)("texture_pack", Dx, xx)
      }
    }
  },
  10444: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => hx,
      i: () => cx,
      j: () => Jx,
      m: () => Sx,
      p: () => tx
    });
    var rx = Ox(212),
      Kx = Ox(5712);

    function hx(xx) {
      return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function cx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }

    function Jx(xx) {
      var Hx;
      return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
    }

    function tx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sx = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10426: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Sx,
      g: () => tx
    });
    var rx = Ox(409);

    function Kx(xx) {
      if (!xx.startsWith("{")) return xx;
      let Hx;
      try {
        Hx = JSON.parse(xx)
      } catch {
        return xx
      }
      return function(xx) {
        if (null === (0, rx.we)(xx)) return !1;
        const {
          params: Hx
        } = xx;
        return void 0 === Hx || "object" === typeof Hx && null !== Hx && Object.values(Hx).every((xx => "string" === typeof xx))
      }(Hx) ? Hx : xx
    }
    var hx = Ox(1360),
      cx = Ox(1430);

    function Jx(xx) {
      return (0, hx.z)(cx.f.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
    }

    function tx(xx) {
      const Hx = Kx(xx);
      return "string" === typeof Hx ? Hx : Jx(Hx)
    }

    function Sx(xx) {
      const Hx = Kx(xx);
      return "string" === typeof Hx ? Hx : Jx({
        translationKey: "moderation:kicked",
        params: {
          reason: Jx(Hx)
        }
      })
    }
  },
  10487: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => cx,
      f: () => hx,
      j: () => Jx
    });
    var rx = Ox(1422);
    const Kx = new WeakSet;

    function hx(xx) {
      Kx.add(xx)
    }
    class cx {
      constructor(xx, Hx) {
        this.joinSignal = xx, this.onWaiting = Hx, this.deadline = null, this.waits = 0, Kx.has(xx) && (this.deadline = performance.now())
      }
      async waitToAskAgain(xx) {
        if (this.joinSignal.aborted) return "left";
        const Hx = function(xx, Hx) {
            let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const rx = Math.min(Math.max(xx * 2 ** Hx, 2e3), 15e3);
            return Math.round(rx * (.75 + .5 * Ox()))
          }(xx, this.waits),
          Ox = performance.now();
        return this.deadline ??= Ox + 18e4, Ox + Hx > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
          function(xx, Hx) {
            if (Hx.aborted) return Promise.resolve(!1);
            return new Promise((Ox => {
              const rx = () => {
                  clearTimeout(Kx), Ox(!1)
                },
                Kx = setTimeout((() => {
                  Hx.removeEventListener("abort", rx), Ox(!0)
                }), xx);
              Hx.addEventListener("abort", rx, {
                once: !0
              })
            }))
          }(Hx, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.waits > 0 && this.onWaiting(!1)
      }
    }
    async function Jx(xx, Hx, Ox) {
      let Kx = xx;
      for (;;) {
        if (!Kx.result.isError()) return Ox.placed(), Kx;
        const xx = Kx.result.asError(),
          {
            retryAfterMs: hx,
            ...cx
          } = xx.debugResult;
        if (void 0 === hx) return Kx;
        const Jx = await Ox.waitToAskAgain(hx);
        if ("left" === Jx) return null;
        if ("over" === Jx) {
          return {
            result: rx.e.errorWithCode(xx.message, xx.code, {
              ...cx,
              serverWaitEnded: !0
            }),
            at: Kx.at
          }
        }
        Kx = await Hx()
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);