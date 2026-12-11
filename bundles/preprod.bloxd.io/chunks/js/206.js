export const id = 206;
export const ids = [206];
export const modules = {
  11679: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => gE
    });
    var Kx = Hx(1857),
      rx = Hx(25),
      vx = Hx(6641),
      Bx = Hx(76),
      ox = Hx(1766);
    var fx = Hx(2437),
      cx = Hx(1845),
      Tx = Hx(1662),
      px = Hx(1391),
      hx = Hx(11684),
      Px = Hx(11689),
      Zx = Hx(11695),
      jx = Hx(2837),
      Yx = Hx(727),
      Sx = Hx(1331),
      dx = Hx(1388),
      Gx = Hx(30),
      ux = Hx(1432),
      ax = Hx(2185),
      Rx = Hx(113),
      tx = Hx(799),
      Ax = Hx(2706),
      bx = Hx(1632),
      Qx = Hx(1755),
      nx = Hx(5900),
      wx = Hx(6402),
      Dx = Hx(6252),
      Fx = Hx(6164),
      Xx = Hx(5686),
      qx = Hx(2855),
      gx = Hx(136),
      Vx = Hx(11703),
      Ix = Hx(139),
      lx = Hx(450),
      yx = Hx(742),
      Ux = Hx(6191),
      kx = Hx(444),
      Mx = Hx(1834),
      Jx = Hx(1667),
      ex = Hx(11714),
      mx = Hx(5529),
      Lx = Hx(1482);

    function Ox() {
      (0, Bx.useEffect)((() => {
        mx.h.skipPlayWait()
      }), [])
    }

    function Wx(xx) {
      let {
        onApply: Ex,
        onSkip: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return Ox(), (0, Lx.jsx)(Jx.l, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Lx.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Kx("customTexturePack:downloadPrompt"), (0, Lx.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Kx("customTexturePack:authorWarning")
          }), (0, Lx.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Kx("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Ex
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Hx
        }
      })
    }

    function ix(xx) {
      let {
        onRetry: Ex,
        onSkip: Hx
      } = xx;
      return Ox(), (0, Lx.jsx)(Jx.l, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Ex
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Hx
        }
      })
    }
    async function zx(xx, Ex) {
      let Hx = !1;
      const Kx = Tx.NotificationProvider.showCustomPopup({
          body: Ex => xx((() => {
            Hx = !0, Ex()
          }), Ex),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        rx = () => {
          Kx.tearDownNotification()
        };
      return null === Ex || void 0 === Ex || Ex.addEventListener("abort", rx, {
        once: !0
      }), await Kx.getResult(), null === Ex || void 0 === Ex || Ex.removeEventListener("abort", rx), Hx && !(null !== Ex && void 0 !== Ex && Ex.aborted)
    }

    function Nx() {
      return zx(((xx, Ex) => (0, Lx.jsx)(Wx, {
        onApply: xx,
        onSkip: Ex
      })))
    }
    Nx.failed = (xx, Ex) => {
      return (0, Mx.h)(Ex) ? Promise.resolve(!1) : zx(((xx, Ex) => (0, Lx.jsx)(ix, {
        onRetry: xx,
        onSkip: Ex
      })), Hx);
      var Hx
    };
    let Cx = {
      wanted: !1
    };
    let sx = null;

    function xE(xx) {
      xx.setGamePackConfirm(Nx), sx = xx
    }
    var EE = Hx(1153),
      HE = Hx(6181),
      KE = Hx(6154),
      rE = Hx(2252),
      vE = Hx(11719),
      BE = Hx(2225),
      oE = Hx(11724),
      fE = Hx(2782),
      cE = Hx(11728),
      TE = Hx(5961);
    class pE extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var hE = Hx(6714),
      PE = Hx(11733),
      ZE = Hx(1520),
      jE = Hx(2177),
      YE = Hx(11739),
      SE = Hx(1118),
      dE = Hx(11742),
      GE = Hx(1830),
      uE = Hx(1134),
      aE = Hx(3095),
      RE = Hx(917);

    function tE() {
      !(0, RE.i)("portrait_fov_v1") && (0, uE.l)() && ((0, RE.p)("portrait_fov_v1"), (0, aE.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, GE.flushClientAnalyticsEvents)())
    }
    var AE = Hx(1107);

    function bE(xx, Ex, Hx) {
      let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Vx.i)();
      const rx = (0, Vx.h)((0, gx.b)(xx, Ex), Kx);
      return void 0 === Hx ? rx : (0, gx.o)(rx, Hx)
    }

    function QE() {
      fx.gameBridge.send("setLookSensitivity", (0, dE.b)())
    }
    const nE = 45e3;

    function wE(xx) {
      return jx.c.setupDiscordLobby(xx, "classic").then((() => ({
        next: "matchmake",
        discordContext: xx
      }))).catch((xx => (console.error("Failed to setup discord lobby", xx), {
        next: "back"
      })))
    }

    function DE(xx) {
      switch (xx.next) {
        case "joinWithContext":
          return wE(xx.discordContext);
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

    function FE(xx) {
      if (null === xx || void 0 === xx || !xx.isError()) return !1;
      const Ex = xx.asError();
      return Ex.code === Yx.q.REQUEST_TO_MATCHMAKING && !(0, jE.c)(Ex.debugResult.error)
    }

    function XE(xx) {
      return !0 === (null === xx || void 0 === xx ? void 0 : xx.isError()) && !0 === xx.asError().debugResult.serverWaitEnded
    }
    async function qE(xx, Ex, Hx, Kx) {
      const Bx = (0, hE.K)(Ex);
      async function ox(xx, Ex, Hx, ox) {
        if (ox.aborted) return null;
        null === rx.d.get("gameEntrySource") && (0, rx.i)("directPlayUrl"), (0, ex.loadWasmPlay)().catch((() => {})), rx.d.set({
          gameState: "findingLobby"
        }), Gx.l.ap("loadingScreenState", "loadingPage:findingLobby");
        const cx = await Sx.userContextManager.getCurrentUserContext();
        cx.markTrafficCodeWanted(), cx.playerHasRank("admin") || fx.gameBridge.send("setRequestedReview", null), fx.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Ex,
          discordContext: xx instanceof lx.h ? xx.getSerialisableParams() : null
        });
        const Tx = mx.h.playInputAt();
        (0, rE.f)(null !== Tx && void 0 !== Tx ? Tx : performance.now()), Kx.fromTap = null !== Tx, Kx.mark("phase_join_started");
        const px = await async function(xx, Ex, Hx, Kx, rx, Bx, ox) {
          try {
            await (0, AE.i)(vx.reqLibsLoadedPromise, nE, "Required libraries timed out")
          } catch (fx) {
            const xx = fx instanceof AE.e ? `Required libraries still loading after ${nE/1e3} s: ${(0,vx.requiredLibsPending)().join(", ")}` : fx.toString();
            return ux.b.errorWithCode(xx, Yx.q.LOAD_REQUIRED_LIBS, {
              error: fx,
              severity: "medium"
            })
          }
          return Gx.l.ap("matchmakeAndPlayStepCompleted", {
            step: Yx.q.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), ox.mark("phase_libs"), (0, vx.matchmakeAndPlayMaybeUnloaded)(xx, Ex, Hx, Kx, rx, Bx, ox)
        }(xx, Ex, Hx, cx, ox, Bx, Kx), hx = px.isError() ? px.asError() : null;
        if (ox.aborted) return hx && (0, oE.i)(px), fx.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== hx && void 0 !== hx && hx.debugResult.SK) return console.log("Join cancelled:", hx.message), null;
        if (hx) return px;
        const {
          gameNameWithVariation: Px,
          lobbyName: Zx
        } = px.getValue();
        return QE(), (0, ZE.W)().setGameViewShown(!0), cx.recordJoin(Px, Zx), (0, Ux.e)(Px), (0, bx.P)(), px
      }
      return Bx && (0, rx.i)("updateRejoin"), (0, fE.l)((async rx => {
        Kx.mark("phase_prepared");
        const vx = dx.m.waitOnCheckFromPlay();
        try {
          var cx;
          let Kx = xx,
            vx = await ox(Kx, Ex, Hx, rx);
          for (let xx = 0; Bx && xx < hE.i; xx++) {
            if (XE(vx)) {
              if ("string" !== typeof Kx || !(0, kx.D)(Kx)) break;
              xx = hE.i - 1, (0, PE.j)(rx)
            }
            if (!FE(vx) || !await (0, hE.M)((0, hE.m)(xx), rx)) break;
            Kx = (0, hE.p)(Kx, xx + 1, "string" === typeof Kx && (0, kx.D)(Kx)), vx = await ox(Kx, Ex, Hx, rx)
          }
          return null !== (cx = vx) && void 0 !== cx && cx.isError() && (0, oE.i)(vx), vx
        } catch (Tx) {
          if ((0, BE.reportClientError)("matchmake_failed", Tx, "unexpected"), fx.gameBridge.send("leaveGame", {
              reloadPath: rx.aborted ? null : "/"
            }), rx.aborted) return null;
          throw Tx
        } finally {
          vx()
        }
      }), (async xx => {
        var Hx;
        if (Bx) return;
        const Kx = (0, bx.H)();
        null !== Kx && (await Kx, xx.aborted) || (null !== (Hx = Ix.d[Ex]) && void 0 !== Hx && Hx.playAdBeforeMatchmaking ? (mx.h.skipPlayWait(), await new Promise((xx => {
          (0, bx.ib)((() => {
            xx(!0)
          }), "video_start")
        }))) : (0, bx.ib)((() => {}), "video_start"))
      }))
    }

    function gE() {
      const {
        t: xx
      } = (0, px.J)(), Ex = (0, cx.useNavigatePreserveSearch)(), Hx = (0, Kx.r)(), jx = (0, Kx.w)(), dx = (0, Bx.useRef)({
        t: xx,
        navigate: Ex
      });
      dx.current = {
        t: xx,
        navigate: Ex
      };
      const gx = (0, Bx.useRef)("");
      gx.current = Hx.pathname + Hx.search;
      const {
        gameState: lx,
        clientEscMenuOptions: Ux
      } = (0, rx.j)(["gameState", "clientEscMenuOptions"]), Mx = (0, Bx.useRef)(null), Jx = (0, Bx.useRef)(!1), Ox = (0, Bx.useRef)(!1), [Wx, ix] = (0, Bx.useState)(0);
      (0, ox.g)(ZE.d, (() => {
        Ox.current = !0, ix((xx => xx + 1))
      })), (0, Bx.useEffect)((() => () => {
        Gx.l.ap("leftPlayPage")
      }), []), (0, fE.o)(), (0, fE.p)(), (0, Bx.useEffect)((() => {
        let xx = !0;
        return (0, ex.loadWasmPlay)().then((Ex => {
          xx && xE(Ex)
        })).catch((() => {})), () => {
          var Ex;
          xx = !1, Cx.wanted = !1, null === (Ex = sx) || void 0 === Ex || Ex.setGamePackConfirm(null), sx = null
        }
      }), []), (0, Bx.useEffect)((() => {
        var xx, Ex, Kx, Bx;
        const ox = Ox.current;
        Ox.current = !1;
        const {
          t: px,
          navigate: Qx
        } = dx.current, nx = (0, EE.l)(jx, Hx.search);
        if (jx.lobbyName && !new URLSearchParams(Hx.search).has("lobby")) return void Qx(bE(nx.gameNameWithVariation, nx.lobbyName, nx.review), {
          replace: !0
        });
        let lx = Promise.resolve({
          next: "matchmake"
        });
        const Ux = (0, EE.d)(Hx.pathname, nx.lobbyName, rx.d.get("discordContext"));
        if (Hx.pathname === EE.b) {
          if (null === Ux) return void Qx("/")
        } else if (!nx.gameNameWithVariation || !(0, kx.B)(nx.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${nx.gameNameWithVariation}`), void Qx(-1);
        const Wx = Mx.current;
        if (!ox && null !== Wx && nx.gameNameWithVariation === Wx.gameNameWithVariation && nx.lobbyName === Wx.lobbyName) return;
        if (fx.gameBridge.latest("connectedGame").replay) return void(0, fE.j)(null);
        if ("releaseCountdown" === (null === (xx = (0, qx.g)(nx.gameNameWithVariation)) || void 0 === xx ? void 0 : xx.type)) return console.error(`Game hasn't been released yet: ${nx.gameNameWithVariation}`), void Qx(-1);
        null !== Ux ? lx = wE(Ux) : (0, tx.isDiscordClient)() && (0, EE.g)(nx.lobbyName) && (lx = (0, EE.j)(nx.lobbyName, {
          getActivitySdk: () => bx.bloxdSdkManager.discordActivity(),
          getUserContext: () => Sx.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: HE.c
        }).then(DE, (() => ({
          next: "matchmake"
        }))));
        const ix = Jx.current;
        Jx.current = !1, (0, bx.J)(), fx.gameBridge.send("setRequestedReview", null !== (Ex = nx.review) && void 0 !== Ex ? Ex : null), rx.d.set({
          gameState: "loadingScreen"
        });
        const zx = function() {
            Cx.wanted = !1;
            const xx = {
              wanted: !0
            };
            return Cx = xx, () => xx.wanted
          }(),
          Nx = new vE.d,
          sx = nx.gameNameWithVariation,
          BE = void 0 !== sx && (0, yx.l)(sx);
        let oE = Promise.resolve();
        if (sx) {
          const xx = Promise.all([(0, ex.loadWasmPlay)(), Sx.userContextManager.getCurrentUserContext()]).then((xx => {
            let [Ex, Hx] = xx;
            if (Nx.mark("phase_pack_begin"), zx()) return (0, YE.e)(), xE(Ex), Ex.packForGame(sx, Hx, zx)
          })).catch((xx => {
            console.error("Failed to check for custom texture pack", xx)
          })).then((() => {
            Nx.mark("phase_pack")
          }));
          oE = xx;
          const Ex = BE ? xx : (0, ex.loadWasmPlay)().catch((() => {})),
            Hx = lx;
          lx = Ex.then((() => Hx))
        }(0, YE.h)(oE);
        const hE = {
          game: nx.gameNameWithVariation,
          custom: BE,
          lobbyName: null !== (Kx = nx.lobbyName) && void 0 !== Kx ? Kx : null,
          direct: null !== nx.directJoinVmUrl && void 0 !== nx.directJoinVmUrl,
          discord: null !== Ux || (0, EE.g)(nx.lobbyName),
          adBeforeMatchmaking: void 0 !== sx && !0 === (null === (Bx = Ix.d[sx]) || void 0 === Bx ? void 0 : Bx.playAdBeforeMatchmaking),
          afterAnother: null !== Mx.current || (0, fE.d)()
        };
        (0, cE.n)(null), (0, TE.d)();
        const PE = void 0 === (ZE = hE).game || ZE.custom || ZE.direct || ZE.discord || ZE.adBeforeMatchmaking || ZE.afterAnother ? null : () => {
          (0, rE.e)(function() {
            var xx;
            return null !== (xx = mx.h.playInputAt()) && void 0 !== xx ? xx : performance.now()
          }()),
          function(xx, Ex, Hx, Kx) {
            const rx = (0, cE.j)();
            vx.matchmakingLibrariesPromise.then((xx => {
              xx.loadGameAheadOfCode(Ex, Kx)
            })).catch((() => {})), (0, cE.n)({
              key: (0, cE.h)(xx, Ex),
              settled: Promise.all([vx.matchmakingLibrariesPromise, Sx.userContextManager.getCurrentUserContext()]).then((Kx => {
                let [vx, Bx] = Kx;
                if ((0, cE.j)() !== rx) throw new pE;
                return Hx.mark("phase_ahead_sent"), vx.matchmakeForAhead(xx, Ex, Bx).then((xx => (Hx.markAnswer("ahead", xx), xx)))
              })).catch((xx => ({
                result: xx instanceof pE ? ux.b.errorWithCode(xx.message, Yx.q.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  SK: !0
                }) : ux.b.errorWithCode(String(xx), Yx.q.REQUEST_TO_MATCHMAKING, {
                  error: xx,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(hE.lobbyName, hE.game, Nx, aE)
        };
        var ZE;
        const SE = null !== Mx.current;
        Mx.current = null, (0, fE.j)(null);
        const dE = () => {
          ix || fx.gameBridge.latest("connectedGame").review ? (0, cx.navigateToHomePage)() : (Jx.current = SE, Qx(-1))
        };
        let GE = !1;
        const uE = Hx.pathname + Hx.search,
          aE = () => !GE && gx.current === uE;
        return (0, cE.d)(lx, PE, (xx => {
          let {
            next: Ex,
            discordContext: Hx
          } = xx;
          aE() && (Nx.mark("phase_gate"), "matchmake" === Ex ? qE(null !== Hx && void 0 !== Hx ? Hx : nx.lobbyName, Hx ? "classic" : nx.gameNameWithVariation, nx.directJoinVmUrl, Nx).then((xx => {
            if (null !== xx && aE())
              if (xx.isError()) {
                var Ex, Hx;
                const Kx = xx.asError(),
                  vx = null !== (Ex = Kx.debugResult.severity) && void 0 !== Ex ? Ex : "high";
                if (Gx.l.ap("joinFailed", {
                    step: null !== (Hx = Kx.code) && void 0 !== Hx ? Hx : null,
                    severity: vx
                  }), (0, jE.c)(Kx.debugResult.error)) return void jE.d.reload();
                if (Kx.code === Yx.q.SHADER_PACK) return void(0, KE.b)(Kx.message, Qx);
                const Bx = rx.d.get("gameEntrySource"),
                  ox = (0, Vx.i)(),
                  cx = Kx.code === Yx.q.INITIALISE_WEBGL ? (0, Dx.d)() : null,
                  {
                    error: jx
                  } = Kx.debugResult;
                let Sx;
                if ((0, Zx.d)(px, Kx)) Sx = Promise.resolve(!1);
                else if (null !== cx) Sx = (0, Dx.f)(cx);
                else if (jx instanceof Xx.o) Sx = (0, Fx.h)(jx);
                else {
                  let xx;
                  switch (vx) {
                    case "low":
                      xx = "face-diagonal-mouth";
                      break;
                    case "medium":
                      xx = "face-worried";
                      break;
                    case "high":
                      xx = "face-dizzy"
                  }
                  const Ex = jx instanceof AE.e;
                  let Hx = (0, hx.d)(Kx.message);
                  Ex ? Hx = px("general:gameFilesStalled") : Kx.debugResult.gameServerUnreachable ? Hx = px((0, Rx.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Px.f)(Kx.debugResult.joinFailure) && (Hx = px((0, Px.m)()));
                  Sx = Tx.NotificationProvider.showPromptPopup({
                    icon: xx,
                    title: Yx.L[Kx.code],
                    subtitle: (0, Lx.jsxs)(Lx.Fragment, {
                      children: [Hx, jx instanceof Error && !Ex && (0, Lx.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Lx.jsx)(wx.b, {
                          errorString: jx.stack
                        })
                      })]
                    }),
                    confirmText: px("general:tryAgain"),
                    cancelText: px("general:cancel")
                  }).getResult().then((xx => !0 === xx))
                }
                Sx.then((xx => {
                  if (xx) {
                    (0, rx.i)(Bx);
                    const xx = bE(nx.gameNameWithVariation, nx.lobbyName, nx.review, ox);
                    "low" === vx ? Qx(xx) : (0, ax.reloadBloxd)(xx)
                  }
                })), fx.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), dE()
              } else {
                const {
                  gameNameWithVariation: Ex,
                  lobbyName: Hx
                } = xx.getValue();
                Mx.current = {
                  gameNameWithVariation: Ex,
                  lobbyName: Hx
                };
                const Kx = bE(Ex, Hx, nx.review);
                Qx(Kx, {
                  replace: !0
                })
              }
          })).catch((xx => {
            if (!aE()) return;
            Gx.l.ap("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Ex = (0, Vx.i)();
            Tx.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Lx.jsxs)(Lx.Fragment, {
                children: [px("homePage:pleaseCopyError"), (0, Lx.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Lx.jsx)(wx.b, {
                    errorString: xx.stack
                  })
                })]
              }),
              confirmText: px("general:tryAgain"),
              cancelText: px("general:cancel")
            }).getResult().then((xx => {
              !0 === xx && (0, ax.reloadBloxd)(bE(nx.gameNameWithVariation, nx.lobbyName, nx.review, Ex))
            })), dE()
          })) : "discordLogin" === Ex ? ((0, Ax.d)(), (0, cx.navigateToHomePage)()) : Qx(-1))
        }), aE), () => {
          GE = !0
        }
      }), [jx, Hx.search, Hx.pathname, Wx]), (0, Bx.useEffect)((() => {
        const xx = "inGame" === lx && (0, nx.j)();
        Ux.disableFullscreen && (0, Qx.g)() ? (0, Qx.o)() : Ux.disableFullscreen || !(0, Qx.k)() || xx || (0, Qx.v)({
          automatic: !0
        })
      }), [lx, Ux]), (0, Bx.useEffect)((() => {
        "inGame" === lx && QE()
      }), [lx, Ux]), (0, Bx.useEffect)((() => {
        if ("inGame" !== lx) return;
        const xx = (0, SE.w)(QE),
          Ex = (0, Gx.p)("appManagerUpdated|isTouchScreen", QE),
          Hx = ((0, SE.q)() && tE(), (0, SE.w)((xx => {
            xx && tE()
          })));
        return () => {
          xx(), Ex(), Hx()
        }
      }), [lx]), (0, Bx.useEffect)((() => {
        "inGame" !== lx && rx.d.set({
          openInGameMenuName: null
        })
      }), [lx]);
      const zx = function(xx) {
          const Ex = (0, rx.h)(xx),
            [Hx, Kx] = (0, Bx.useState)(0),
            [vx, fx] = (0, Bx.useState)(!1);
          (0, ox.g)("gameJoined", (() => {
            (0, rx.h)(rx.d.get("gameState")) && (Kx((xx => xx + 1)), fx(!0))
          })), (0, Bx.useEffect)((() => {
            Ex || fx(!1)
          }), [Ex]);
          const cx = "inGame" === xx;
          return {
            mounted: cx || Ex && vx,
            shown: cx,
            key: Hx
          }
        }(lx),
        Nx = function() {
          const [, xx] = (0, Bx.useState)(0);
          return (0, Bx.useEffect)((() => {
            if (void 0 !== vx.JoinWaitPrewarm) return;
            let Ex = !0;
            return vx.inGameUiLibrariesPromise.then((() => {
              Ex && xx((xx => xx + 1))
            }), (() => {})), () => {
              Ex = !1
            }
          }), []), vx.JoinWaitPrewarm
        }();
      return (0, Lx.jsxs)(Lx.Fragment, {
        children: [(0, rx.h)(lx) && void 0 !== Nx && (0, Lx.jsx)(Nx, {}), zx.mounted && (0, Lx.jsx)(vx.InGameUi, {
          shown: zx.shown
        }, zx.key)]
      })
    }
  },
  11695: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      h: () => Sx
    });
    var Kx = Hx(727),
      rx = Hx(873),
      vx = Hx(742),
      Bx = Hx(1273),
      ox = Hx(444),
      fx = Hx(2437),
      cx = Hx(2855),
      Tx = Hx(1834),
      px = Hx(1662),
      hx = Hx(1331),
      Px = Hx(11689),
      Zx = Hx(1845),
      jx = Hx(1870);

    function Yx(xx, Ex) {
      const Hx = !0 === Ex.debugResult.gameRefused,
        vx = Hx || Ex.code === Kx.q.REQUEST_TO_MATCHMAKING ? (0, Px.q)(Ex.message) : null;
      if (null !== vx) return ax(xx, xx((0, Px.v)(vx)), xx(Px.t[vx])), !0;
      if (Hx) return async function(xx) {
        const {
          gameNameWithVariation: Ex,
          lobbyName: Hx,
          shownLobbyName: Kx
        } = fx.gameBridge.latest("connectedGame"), rx = "classic" === Ex && (0, ox.x)(Hx) ? Kx : await (0, cx.f)(xx, Ex, Hx);
        return "" !== rx ? xx("general:cantJoinGame", {
          game: rx
        }) : xx("general:cantJoinThisGame")
      }(xx).then((Hx => {
        ax(xx, Hx, Ex.message)
      })), !0;
      const {
        joinFailure: Bx
      } = Ex.debugResult, Tx = "refused" === (null === Bx || void 0 === Bx ? void 0 : Bx.at) ? Bx.code : null;
      return Tx === rx.e.reviewLobbyEmpty.code ? (ax(xx, xx("general:cantJoinThisGame"), rx.e.reviewLobbyEmpty.text), !0) : Tx === rx.e.schematicNotPublished.code ? (async function(xx, Ex) {
        const Hx = dx(),
          Kx = await ux(Hx);
        if (null === Kx || Kx.gamePublished || !await async function(xx) {
            const Ex = await hx.userContextManager.getCurrentUserContext();
            return !Ex.playerHasRank("developer") || Ex.getPlayerName() === xx.owner.name
          }(Kx)) return void ax(xx, xx("general:cantJoinThisGame"), Ex);
        await Gx(xx, "rocket-launch", xx("studio:gameNotPublishedTitle", {
          game: Kx.name
        }), xx("studio:publishInStudio"), Hx)
      }(xx, Ex.message), !0) : (Tx === rx.e.schematicBanned.code || Tx === rx.e.customGameTakenDown.code) && (ux(dx()).then((Ex => {
        Sx(xx, Ex)
      })), !0)
    }

    function Sx(xx, Ex) {
      !0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.takenDown) ? ax(xx, xx("general:cantJoinThisGame"), rx.e.customGameTakenDown.text) : Gx(xx, "lock", xx("studio:gameTakenDownTitle", {
        game: Ex.name
      }), xx("studio:viewInStudio"), Ex.schematicId)
    }

    function dx() {
      return (0, vx.p)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Gx(xx, Ex, Hx, Kx, rx) {
      !0 === await px.NotificationProvider.showPromptPopup({
        icon: Ex,
        title: Hx,
        confirmText: Kx,
        cancelText: xx("general:cancel")
      }).getResult() && (0, Zx.navigatePreserveSearch)((0, jx.p)((0, Bx.e)(rx), "manage"))
    }
    async function ux(xx) {
      try {
        return await Tx.d.getGame(await hx.userContextManager.getCurrentUserContext(), xx, !0)
      } catch (Ex) {
        return (0, Tx.h)(Ex) || console.error(`Failed to get game ${xx}`, Ex), null
      }
    }

    function ax(xx, Ex, Hx) {
      px.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Ex,
        subtitle: Hx,
        confirmText: xx("general:ok"),
        cancelText: ""
      })
    }
  },
  11703: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => jx,
      h: () => Zx,
      i: () => Px,
      m: () => hx
    });
    const Kx = {
      reason: "matchNotKept"
    };
    const rx = "replays/m/",
      vx = "A-Za-z0-9_",
      Bx = new RegExp(`^${rx.replace(/\//g,"\\/")}\\d{8}\\/[${vx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var ox = Hx(727),
      fx = Hx(1834),
      cx = Hx(127),
      Tx = Hx(1331),
      px = Hx(11706);

    function hx() {
      const xx = cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM);
      return null === xx ? null : (cx.currentUrl.removeSearchParam(cx.MATCH_REPLAY_PARAM), function(xx) {
        return "string" === typeof xx && Bx.test(xx)
      }(xx) ? xx : null)
    }

    function Px() {
      return cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM)
    }

    function Zx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px();
      if (null === Ex) return xx;
      const Hx = new URL(xx, window.location.origin);
      return Hx.searchParams.set(cx.MATCH_REPLAY_PARAM, Ex), Hx.pathname + Hx.search + Hx.hash
    }
    async function jx(xx) {
      (0, px.h)(px.e.matchDownloading);
      try {
        return {
          bytes: await fx.d.getMatchReplay(await Tx.userContextManager.getCurrentUserContext(), xx),
          source: {
            fileName: xx.slice(xx.lastIndexOf("/") + 1)
          }
        }
      } catch (Hx) {
        const xx = Hx instanceof ox.c && 435 === Hx.httpCode && ("object" === typeof(Ex = Hx.responseBody) && null !== Ex && Ex.reason === Kx.reason) ? px.e.matchNotKept : px.e.matchDownloadFailed;
        throw new Error(xx.text, {
          cause: Hx
        })
      } finally {
        (0, px.g)(px.e.matchDownloading)
      }
      var Ex
    }
  },
  11706: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Bx,
      g: () => cx,
      h: () => Tx,
      l: () => fx
    });
    var Kx = Hx(30);
    const rx = 1500,
      vx = 1e3,
      Bx = {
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
      ox = new Set(Object.values(Bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));

    function fx(xx) {
      return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
    }

    function cx(xx) {
      Kx.l.ap("hideBottomMessage", xx.text)
    }

    function Tx(xx) {
      var Ex;
      const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
      Kx.l.ap("showBottomMessage", {
        message: xx.text,
        timeoutLength: Hx,
        type: xx.type
      })
    }
  },
  11739: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      d: () => Bx,
      e: () => ox,
      h: () => vx
    });
    let Kx = Promise.resolve(),
      rx = !1;

    function vx(xx) {
      Kx = xx, rx = !1;
      const Ex = () => {
        Kx === xx && (rx = !1)
      };
      xx.then(Ex, Ex)
    }

    function Bx() {
      return Kx
    }

    function ox() {
      rx = !0
    }

    function fx() {
      return rx
    }
  },
  11689: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => vx,
      f: () => fx,
      j: () => Bx,
      m: () => Tx,
      q: () => px,
      t: () => Px,
      v: () => hx
    });
    var Kx = Hx(873),
      rx = Hx(6524);

    function vx(xx) {
      return Bx(xx) === Kx.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Bx(xx) {
      return "object" === typeof xx && null !== xx ? xx.code : void 0
    }
    const ox = new Set([Kx.e.failedConnectionArgs.code, Kx.e.failedConnectionArgs2.code, Kx.e.failedConnectionArgs4.code, Kx.e.failedConnectionArgs5.code]);

    function fx(xx) {
      return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && ox.has(xx.code)
    }
    let cx = 0;

    function Tx() {
      return cx++, 1 === cx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function px(xx) {
      var Ex;
      return null !== (Ex = Object.keys(rx.c).find((Ex => rx.c[Ex] === xx))) && void 0 !== Ex ? Ex : null
    }

    function hx(xx) {
      return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Px = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11742: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx
    });
    var Kx = Hx(25),
      rx = Hx(1118),
      vx = Hx(113);

    function Bx() {
      const xx = Kx.d.get("clientEscMenuOptions");
      return Kx.d.get("isTouchScreen") || (0, vx.isMobile)() ? (0, rx.s)(xx) : xx.mouseSensitivity
    }
  },
  11684: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => cx,
      d: () => fx
    });
    var Kx = Hx(468);

    function rx(xx) {
      if (!xx.startsWith("{")) return xx;
      let Ex;
      try {
        Ex = JSON.parse(xx)
      } catch {
        return xx
      }
      return function(xx) {
        if (null === (0, Kx.ce)(xx)) return !1;
        const {
          params: Ex
        } = xx;
        return void 0 === Ex || "object" === typeof Ex && null !== Ex && Object.values(Ex).every((xx => "string" === typeof xx))
      }(Ex) ? Ex : xx
    }
    var vx = Hx(1391),
      Bx = Hx(1435);

    function ox(xx) {
      return (0, vx.E)(Bx.c.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
    }

    function fx(xx) {
      const Ex = rx(xx);
      return "string" === typeof Ex ? Ex : ox(Ex)
    }

    function cx(xx) {
      const Ex = rx(xx);
      return "string" === typeof Ex ? Ex : ox({
        translationKey: "moderation:kicked",
        params: {
          reason: ox(Ex)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);