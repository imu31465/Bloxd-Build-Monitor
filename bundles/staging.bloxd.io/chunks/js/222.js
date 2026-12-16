export const id = 222;
export const ids = [222];
export const modules = {
  12432: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => iP
    });
    var Fw = Uw(2030),
      Dw = Uw(18),
      uw = Uw(7234),
      jw = Uw(76),
      pw = Uw(1938);
    var ow = Uw(2629),
      Lw = Uw(2014),
      Kw = Uw(1813),
      tw = Uw(1527),
      ew = Uw(12435),
      Qw = Uw(12439),
      hw = Uw(12441),
      Ew = Uw(3096),
      Zw = Uw(776),
      gw = Uw(1462),
      Ww = Uw(1524),
      nw = Uw(25),
      sw = Uw(1573),
      aw = Uw(2360),
      Aw = Uw(127),
      lw = Uw(868),
      dw = Uw(2947),
      Hw = Uw(1768),
      qw = Uw(1927),
      Mw = Uw(6353),
      mw = Uw(6963),
      fw = Uw(6774),
      Bw = Uw(6673),
      zw = Uw(6153),
      Yw = Uw(3111),
      Sw = Uw(148),
      iw = Uw(12444),
      kw = Uw(157),
      xw = Uw(457),
      Gw = Uw(810),
      vw = Uw(6695),
      Cw = Uw(448),
      yw = Uw(1998),
      Rw = Uw(1817),
      Ow = Uw(12452),
      Tw = Uw(5969),
      Jw = Uw(1428);

    function Vw() {
      (0, jw.useEffect)((() => {
        Tw.g.skipPlayWait()
      }), [])
    }

    function rw(ww) {
      let {
        onApply: Pw,
        onSkip: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return Vw(), (0, Jw.jsx)(Rw.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Jw.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Fw("customTexturePack:downloadPrompt"), (0, Jw.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Fw("customTexturePack:authorWarning")
          }), (0, Jw.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Fw("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Pw
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Uw
        }
      })
    }

    function Iw(ww) {
      let {
        onRetry: Pw,
        onSkip: Uw
      } = ww;
      return Vw(), (0, Jw.jsx)(Rw.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Pw
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Uw
        }
      })
    }
    async function Xw(ww, Pw) {
      let Uw = !1;
      const Fw = Kw.NotificationProvider.showCustomPopup({
          body: Pw => ww((() => {
            Uw = !0, Pw()
          }), Pw),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Dw = () => {
          Fw.tearDownNotification()
        };
      return null === Pw || void 0 === Pw || Pw.addEventListener("abort", Dw, {
        once: !0
      }), await Fw.getResult(), null === Pw || void 0 === Pw || Pw.removeEventListener("abort", Dw), Uw && !(null !== Pw && void 0 !== Pw && Pw.aborted)
    }

    function Nw() {
      return Xw(((ww, Pw) => (0, Jw.jsx)(rw, {
        onApply: ww,
        onSkip: Pw
      })))
    }
    Nw.failed = (ww, Pw) => {
      return (0, yw.i)(Pw) ? Promise.resolve(!1) : Xw(((ww, Pw) => (0, Jw.jsx)(Iw, {
        onRetry: ww,
        onSkip: Pw
      })), Uw);
      var Uw
    };
    let bw = {
      wanted: !1
    };
    let wP = null;

    function PP(ww) {
      ww.setGamePackConfirm(Nw), wP = ww
    }
    var UP = Uw(1217),
      FP = Uw(6688),
      DP = Uw(6662),
      uP = Uw(2441),
      jP = Uw(12459),
      pP = Uw(2414),
      oP = Uw(12464),
      LP = Uw(3018),
      KP = Uw(12471),
      tP = Uw(6415);
    class eP extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var QP = Uw(7312),
      hP = Uw(12477),
      EP = Uw(1644),
      ZP = Uw(2355),
      gP = Uw(12484),
      WP = Uw(1177),
      nP = Uw(12488),
      sP = Uw(1993),
      aP = Uw(1188),
      AP = Uw(3348),
      lP = Uw(849);

    function dP() {
      !(0, lP.f)("portrait_fov_v1") && (0, aP.j)() && ((0, lP.l)("portrait_fov_v1"), (0, AP.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, sP.flushClientAnalyticsEvents)())
    }
    var HP = Uw(1161);

    function qP(ww, Pw, Uw) {
      let Fw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, iw.g)();
      const Dw = (0, iw.e)((0, Sw.b)(ww, Pw), Fw);
      return void 0 === Uw ? Dw : (0, Sw.o)(Dw, Uw)
    }

    function MP() {
      ow.gameBridge.send("setLookSensitivity", (0, nP.b)())
    }
    const mP = 45e3;

    function fP(ww) {
      return Ew.d.setupDiscordLobby(ww, "classic").then((() => ({
        next: "matchmake",
        discordContext: ww
      }))).catch((ww => (console.error("Failed to setup discord lobby", ww), {
        next: "back"
      })))
    }

    function BP(ww) {
      switch (ww.next) {
        case "joinWithContext":
          return fP(ww.discordContext);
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

    function zP(ww) {
      if (null === ww || void 0 === ww || !ww.isError()) return !1;
      const Pw = ww.asError();
      return Pw.code === Zw.n.REQUEST_TO_MATCHMAKING && !(0, ZP.d)(Pw.debugResult.error)
    }

    function YP(ww) {
      return !0 === (null === ww || void 0 === ww ? void 0 : ww.isError()) && !0 === ww.asError().debugResult.serverWaitEnded
    }
    async function SP(ww, Pw, Uw, Fw) {
      const jw = (0, QP.Q)(Pw);
      async function pw(ww, Pw, Uw, pw) {
        if (pw.aborted) return null;
        null === Dw.d.get("gameEntrySource") && (0, Dw.m)("directPlayUrl"), (0, Ow.loadWasmPlay)().catch((() => {})), Dw.d.set({
          gameState: "findingLobby"
        }), nw.l.Kt("loadingScreenState", "loadingPage:findingLobby");
        const Lw = await gw.userContextManager.getCurrentUserContext();
        Lw.markTrafficCodeWanted(), Lw.playerHasRank("admin") || ow.gameBridge.send("setRequestedReview", null), ow.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Pw,
          discordContext: ww instanceof xw.f ? ww.getSerialisableParams() : null
        });
        const Kw = Tw.g.playInputAt();
        (0, uP.j)(null !== Kw && void 0 !== Kw ? Kw : performance.now()), Fw.fromTap = null !== Kw, Fw.mark("phase_join_started");
        const tw = await async function(ww, Pw, Uw, Fw, Dw, jw, pw) {
          try {
            await (0, HP.n)(uw.reqLibsLoadedPromise, mP, "Required libraries timed out")
          } catch (ow) {
            const ww = ow instanceof HP.h ? `Required libraries still loading after ${mP/1e3} s: ${(0,uw.requiredLibsPending)().join(", ")}` : ow.toString();
            return sw.e.errorWithCode(ww, Zw.n.LOAD_REQUIRED_LIBS, {
              error: ow,
              severity: "medium"
            })
          }
          return nw.l.Kt("matchmakeAndPlayStepCompleted", {
            step: Zw.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), pw.mark("phase_libs"), (0, uw.matchmakeAndPlayMaybeUnloaded)(ww, Pw, Uw, Fw, Dw, jw, pw)
        }(ww, Pw, Uw, Lw, pw, jw, Fw), ew = tw.isError() ? tw.asError() : null;
        if (pw.aborted) return ew && (0, oP.e)(tw), ow.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== ew && void 0 !== ew && ew.debugResult.bP) return console.log("Join cancelled:", ew.message), null;
        if (ew) return tw;
        const {
          gameNameWithVariation: Qw,
          lobbyName: hw
        } = tw.getValue();
        return MP(), (0, EP.eb)().setGameViewShown(!0), Lw.recordJoin(Qw, hw), (0, vw.g)(Qw), (0, Hw.O)(), tw
      }
      return jw && (0, Dw.m)("updateRejoin"), (0, LP.m)((async Dw => {
        Fw.mark("phase_prepared");
        const uw = Ww.g.waitOnCheckFromPlay();
        try {
          var Lw;
          let Fw = ww,
            uw = await pw(Fw, Pw, Uw, Dw);
          for (let ww = 0; jw && ww < QP.n; ww++) {
            if (YP(uw)) {
              if ("string" !== typeof Fw || !(0, Cw.I)(Fw)) break;
              ww = QP.n - 1, (0, hP.m)(Dw)
            }
            if (!zP(uw) || !await (0, QP.T)((0, QP.w)(ww), Dw)) break;
            Fw = (0, QP.A)(Fw, ww + 1, "string" === typeof Fw && (0, Cw.I)(Fw)), uw = await pw(Fw, Pw, Uw, Dw)
          }
          return null !== (Lw = uw) && void 0 !== Lw && Lw.isError() && (0, oP.e)(uw), uw
        } catch (Kw) {
          if ((0, pP.reportClientError)("matchmake_failed", Kw, "unexpected"), ow.gameBridge.send("leaveGame", {
              reloadPath: Dw.aborted ? null : "/"
            }), Dw.aborted) return null;
          throw Kw
        } finally {
          uw()
        }
      }), (async ww => {
        var Uw;
        if (jw) return;
        const Fw = (0, Hw.B)();
        null !== Fw && (await Fw, ww.aborted) || (null !== (Uw = kw.b[Pw]) && void 0 !== Uw && Uw.playAdBeforeMatchmaking ? (Tw.g.skipPlayWait(), await new Promise((ww => {
          (0, Hw.gb)((() => {
            ww(!0)
          }), "video_start")
        }))) : (0, Hw.gb)((() => {}), "video_start"))
      }))
    }

    function iP() {
      const {
        t: ww
      } = (0, tw.F)(), Pw = (0, Lw.useNavigatePreserveSearch)(), Uw = (0, Fw.t)(), Ew = (0, Fw.A)(), Ww = (0, jw.useRef)({
        t: ww,
        navigate: Pw
      });
      Ww.current = {
        t: ww,
        navigate: Pw
      };
      const Sw = (0, jw.useRef)("");
      Sw.current = Uw.pathname + Uw.search;
      const {
        gameState: xw,
        clientEscMenuOptions: vw
      } = (0, Dw.p)(["gameState", "clientEscMenuOptions"]), yw = (0, jw.useRef)(null), Rw = (0, jw.useRef)(!1), Vw = (0, jw.useRef)(!1), [rw, Iw] = (0, jw.useState)(0);
      (0, pw.i)(EP.e, (() => {
        Vw.current = !0, Iw((ww => ww + 1))
      })), (0, jw.useEffect)((() => () => {
        nw.l.Kt("leftPlayPage")
      }), []), (0, LP.q)(), (0, LP.t)(), (0, jw.useEffect)((() => {
        let ww = !0;
        return (0, Ow.loadWasmPlay)().then((Pw => {
          ww && PP(Pw)
        })).catch((() => {})), () => {
          var Pw;
          ww = !1, bw.wanted = !1, null === (Pw = wP) || void 0 === Pw || Pw.setGamePackConfirm(null), wP = null
        }
      }), []), (0, jw.useEffect)((() => {
        var ww, Pw, Fw, jw;
        const pw = Vw.current;
        Vw.current = !1;
        const {
          t: tw,
          navigate: qw
        } = Ww.current, Mw = (0, UP.l)(Ew, Uw.search);
        if (Ew.lobbyName && !new URLSearchParams(Uw.search).has("lobby")) return void qw(qP(Mw.gameNameWithVariation, Mw.lobbyName, Mw.review), {
          replace: !0
        });
        let xw = Promise.resolve({
          next: "matchmake"
        });
        const vw = (0, UP.d)(Uw.pathname, Mw.lobbyName, Dw.d.get("discordContext"));
        if (Uw.pathname === UP.c) {
          if (null === vw) return void qw("/")
        } else if (!Mw.gameNameWithVariation || !(0, Cw.G)(Mw.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Mw.gameNameWithVariation}`), void qw(-1);
        const rw = yw.current;
        if (!pw && null !== rw && Mw.gameNameWithVariation === rw.gameNameWithVariation && Mw.lobbyName === rw.lobbyName) return;
        if (ow.gameBridge.latest("connectedGame").replay) return void(0, LP.k)(null);
        if ("releaseCountdown" === (null === (ww = (0, Yw.l)(Mw.gameNameWithVariation)) || void 0 === ww ? void 0 : ww.type)) return console.error(`Game hasn't been released yet: ${Mw.gameNameWithVariation}`), void qw(-1);
        null !== vw ? xw = fP(vw) : (0, lw.isDiscordClient)() && (0, UP.g)(Mw.lobbyName) && (xw = (0, UP.h)(Mw.lobbyName, {
          getActivitySdk: () => Hw.bloxdSdkManager.discordActivity(),
          getUserContext: () => gw.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: FP.e
        }).then(BP, (() => ({
          next: "matchmake"
        }))));
        const Iw = Rw.current;
        Rw.current = !1, (0, Hw.I)(), ow.gameBridge.send("setRequestedReview", null !== (Pw = Mw.review) && void 0 !== Pw ? Pw : null), Dw.d.set({
          gameState: "loadingScreen"
        });
        const Xw = function() {
            bw.wanted = !1;
            const ww = {
              wanted: !0
            };
            return bw = ww, () => ww.wanted
          }(),
          Nw = new jP.d,
          wP = Mw.gameNameWithVariation,
          pP = void 0 !== wP && (0, Gw.j)(wP);
        let oP = Promise.resolve();
        if (wP) {
          const ww = Promise.all([(0, Ow.loadWasmPlay)(), gw.userContextManager.getCurrentUserContext()]).then((ww => {
            let [Pw, Uw] = ww;
            if (Nw.mark("phase_pack_begin"), Xw()) return (0, gP.h)(), PP(Pw), Pw.packForGame(wP, Uw, Xw)
          })).catch((ww => {
            console.error("Failed to check for custom texture pack", ww)
          })).then((() => {
            Nw.mark("phase_pack")
          }));
          oP = ww;
          const Pw = pP ? ww : (0, Ow.loadWasmPlay)().catch((() => {})),
            Uw = xw;
          xw = Pw.then((() => Uw))
        }(0, gP.i)(oP);
        const QP = {
          game: Mw.gameNameWithVariation,
          custom: pP,
          lobbyName: null !== (Fw = Mw.lobbyName) && void 0 !== Fw ? Fw : null,
          direct: null !== Mw.directJoinVmUrl && void 0 !== Mw.directJoinVmUrl,
          discord: null !== vw || (0, UP.g)(Mw.lobbyName),
          adBeforeMatchmaking: void 0 !== wP && !0 === (null === (jw = kw.b[wP]) || void 0 === jw ? void 0 : jw.playAdBeforeMatchmaking),
          afterAnother: null !== yw.current || (0, LP.d)()
        };
        (0, KP.i)(null), (0, tP.e)();
        const hP = void 0 === (EP = QP).game || EP.custom || EP.direct || EP.discord || EP.adBeforeMatchmaking || EP.afterAnother ? null : () => {
          (0, uP.f)(function() {
            var ww;
            return null !== (ww = Tw.g.playInputAt()) && void 0 !== ww ? ww : performance.now()
          }()),
          function(ww, Pw, Uw, Fw) {
            const Dw = (0, KP.h)();
            uw.matchmakingLibrariesPromise.then((ww => {
              ww.loadGameAheadOfCode(Pw, Fw)
            })).catch((() => {})), (0, KP.i)({
              key: (0, KP.f)(ww, Pw),
              settled: Promise.all([uw.matchmakingLibrariesPromise, gw.userContextManager.getCurrentUserContext()]).then((Fw => {
                let [uw, jw] = Fw;
                if ((0, KP.h)() !== Dw) throw new eP;
                return Uw.mark("phase_ahead_sent"), uw.matchmakeForAhead(ww, Pw, jw).then((ww => (Uw.markAnswer("ahead", ww), ww)))
              })).catch((ww => ({
                result: ww instanceof eP ? sw.e.errorWithCode(ww.message, Zw.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  bP: !0
                }) : sw.e.errorWithCode(String(ww), Zw.n.REQUEST_TO_MATCHMAKING, {
                  error: ww,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(QP.lobbyName, QP.game, Nw, AP)
        };
        var EP;
        const WP = null !== yw.current;
        yw.current = null, (0, LP.k)(null);
        const nP = () => {
          Iw || ow.gameBridge.latest("connectedGame").review ? (0, Lw.navigateToHomePage)() : (Rw.current = WP, qw(-1))
        };
        let sP = !1;
        const aP = Uw.pathname + Uw.search,
          AP = () => !sP && Sw.current === aP;
        return (0, KP.d)(xw, hP, (ww => {
          let {
            next: Pw,
            discordContext: Uw
          } = ww;
          AP() && (Nw.mark("phase_gate"), "matchmake" === Pw ? SP(null !== Uw && void 0 !== Uw ? Uw : Mw.lobbyName, Uw ? "classic" : Mw.gameNameWithVariation, Mw.directJoinVmUrl, Nw).then((ww => {
            if (null !== ww && AP())
              if (ww.isError()) {
                var Pw, Uw;
                const Fw = ww.asError(),
                  uw = null !== (Pw = Fw.debugResult.severity) && void 0 !== Pw ? Pw : "high";
                if (nw.l.Kt("joinFailed", {
                    step: null !== (Uw = Fw.code) && void 0 !== Uw ? Uw : null,
                    severity: uw
                  }), (0, ZP.d)(Fw.debugResult.error)) return void ZP.h.reload();
                if (Fw.code === Zw.n.SHADER_PACK) return void(0, DP.d)(Fw.message, qw);
                const jw = Dw.d.get("gameEntrySource"),
                  pw = (0, iw.g)(),
                  Lw = Fw.code === Zw.n.INITIALISE_WEBGL ? (0, fw.d)() : null,
                  {
                    error: Ew
                  } = Fw.debugResult;
                let gw;
                if ((0, hw.d)(tw, Fw)) gw = Promise.resolve(!1);
                else if (null !== Lw) gw = (0, fw.i)(Lw);
                else if (Ew instanceof zw.m) gw = (0, Bw.g)(Ew);
                else {
                  let ww;
                  switch (uw) {
                    case "low":
                      ww = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ww = "face-worried";
                      break;
                    case "high":
                      ww = "face-dizzy"
                  }
                  const Pw = Ew instanceof HP.h;
                  let Uw = (0, ew.d)(Fw.message);
                  Pw ? Uw = tw("general:gameFilesStalled") : Fw.debugResult.gameServerUnreachable ? Uw = tw((0, Aw.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Qw.f)(Fw.debugResult.joinFailure) && (Uw = tw((0, Qw.k)()));
                  gw = Kw.NotificationProvider.showPromptPopup({
                    icon: ww,
                    title: Zw.G[Fw.code],
                    subtitle: (0, Jw.jsxs)(Jw.Fragment, {
                      children: [Uw, Ew instanceof Error && !Pw && (0, Jw.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Jw.jsx)(mw.e, {
                          errorString: Ew.stack
                        })
                      })]
                    }),
                    confirmText: tw("general:tryAgain"),
                    cancelText: tw("general:cancel")
                  }).getResult().then((ww => !0 === ww))
                }
                gw.then((ww => {
                  if (ww) {
                    (0, Dw.m)(jw);
                    const ww = qP(Mw.gameNameWithVariation, Mw.lobbyName, Mw.review, pw);
                    "low" === uw ? qw(ww) : (0, aw.reloadBloxd)(ww)
                  }
                })), ow.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), nP()
              } else {
                const {
                  gameNameWithVariation: Pw,
                  lobbyName: Uw
                } = ww.getValue();
                yw.current = {
                  gameNameWithVariation: Pw,
                  lobbyName: Uw
                };
                const Fw = qP(Pw, Uw, Mw.review);
                qw(Fw, {
                  replace: !0
                })
              }
          })).catch((ww => {
            if (!AP()) return;
            nw.l.Kt("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Pw = (0, iw.g)();
            Kw.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Jw.jsxs)(Jw.Fragment, {
                children: [tw("homePage:pleaseCopyError"), (0, Jw.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Jw.jsx)(mw.e, {
                    errorString: ww.stack
                  })
                })]
              }),
              confirmText: tw("general:tryAgain"),
              cancelText: tw("general:cancel")
            }).getResult().then((ww => {
              !0 === ww && (0, aw.reloadBloxd)(qP(Mw.gameNameWithVariation, Mw.lobbyName, Mw.review, Pw))
            })), nP()
          })) : "discordLogin" === Pw ? ((0, dw.e)(), (0, Lw.navigateToHomePage)()) : qw(-1))
        }), AP), () => {
          sP = !0
        }
      }), [Ew, Uw.search, Uw.pathname, rw]), (0, jw.useEffect)((() => {
        const ww = "inGame" === xw && (0, Mw.l)();
        vw.disableFullscreen && (0, qw.f)() ? (0, qw.l)() : vw.disableFullscreen || !(0, qw.j)() || ww || (0, qw.v)({
          automatic: !0
        })
      }), [xw, vw]), (0, jw.useEffect)((() => {
        "inGame" === xw && MP()
      }), [xw, vw]), (0, jw.useEffect)((() => {
        if ("inGame" !== xw) return;
        const ww = (0, WP.u)(MP),
          Pw = (0, nw.o)("appManagerUpdated|isTouchScreen", MP),
          Uw = ((0, WP.q)() && dP(), (0, WP.u)((ww => {
            ww && dP()
          })));
        return () => {
          ww(), Pw(), Uw()
        }
      }), [xw]);
      const Xw = function(ww) {
          const Pw = (0, Dw.i)(ww),
            [Uw, Fw] = (0, jw.useState)(0),
            [uw, ow] = (0, jw.useState)(!1);
          (0, pw.i)("gameJoined", (() => {
            (0, Dw.i)(Dw.d.get("gameState")) && (Fw((ww => ww + 1)), ow(!0))
          })), (0, jw.useEffect)((() => {
            Pw || ow(!1)
          }), [Pw]);
          const Lw = "inGame" === ww;
          return {
            mounted: Lw || Pw && uw,
            shown: Lw,
            key: Uw
          }
        }(xw),
        Nw = function() {
          const [, ww] = (0, jw.useState)(0);
          return (0, jw.useEffect)((() => {
            if (void 0 !== uw.JoinWaitPrewarm) return;
            let Pw = !0;
            return uw.inGameUiLibrariesPromise.then((() => {
              Pw && ww((ww => ww + 1))
            }), (() => {})), () => {
              Pw = !1
            }
          }), []), uw.JoinWaitPrewarm
        }();
      return (0, Jw.jsxs)(Jw.Fragment, {
        children: [(0, Dw.i)(xw) && void 0 !== Nw && (0, Jw.jsx)(Nw, {}), Xw.mounted && (0, Jw.jsx)(uw.InGameUi, {
          shown: Xw.shown
        }, Xw.key)]
      })
    }
  },
  12441: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => Zw,
      h: () => gw
    });
    var Fw = Uw(776),
      Dw = Uw(958),
      uw = Uw(810),
      jw = Uw(1366),
      pw = Uw(448),
      ow = Uw(2629),
      Lw = Uw(3111),
      Kw = Uw(1998),
      tw = Uw(1813),
      ew = Uw(1462),
      Qw = Uw(12439),
      hw = Uw(2014),
      Ew = Uw(2047);

    function Zw(ww, Pw) {
      const Uw = !0 === Pw.debugResult.gameRefused,
        uw = Uw || Pw.code === Fw.n.REQUEST_TO_MATCHMAKING ? (0, Qw.l)(Pw.message) : null;
      if (null !== uw) return aw(ww, ww((0, Qw.p)(uw)), ww(Qw.m[uw])), !0;
      if (Uw) return async function(ww) {
        const {
          gameNameWithVariation: Pw,
          lobbyName: Uw,
          shownLobbyName: Fw
        } = ow.gameBridge.latest("connectedGame"), Dw = "classic" === Pw && (0, pw.E)(Uw) ? Fw : await (0, Lw.j)(ww, Pw, Uw);
        return "" !== Dw ? ww("general:cantJoinGame", {
          game: Dw
        }) : ww("general:cantJoinThisGame")
      }(ww).then((Uw => {
        aw(ww, Uw, Pw.message)
      })), !0;
      const {
        joinFailure: jw
      } = Pw.debugResult, Kw = "refused" === (null === jw || void 0 === jw ? void 0 : jw.at) ? jw.code : null;
      return Kw === Dw.e.reviewLobbyEmpty.code ? (aw(ww, ww("general:cantJoinThisGame"), Dw.e.reviewLobbyEmpty.text), !0) : Kw === Dw.e.schematicNotPublished.code ? (async function(ww, Pw) {
        const Uw = Ww(),
          Fw = await sw(Uw);
        if (null === Fw || Fw.gamePublished || !await async function(ww) {
            const Pw = await ew.userContextManager.getCurrentUserContext();
            return !Pw.playerHasRank("developer") || Pw.getPlayerName() === ww.owner.name
          }(Fw)) return void aw(ww, ww("general:cantJoinThisGame"), Pw);
        await nw(ww, "rocket-launch", ww("studio:gameNotPublishedTitle", {
          game: Fw.name
        }), ww("studio:publishInStudio"), Uw)
      }(ww, Pw.message), !0) : (Kw === Dw.e.schematicBanned.code || Kw === Dw.e.customGameTakenDown.code) && (sw(Ww()).then((Pw => {
        gw(ww, Pw)
      })), !0)
    }

    function gw(ww, Pw) {
      !0 !== (null === Pw || void 0 === Pw ? void 0 : Pw.takenDown) ? aw(ww, ww("general:cantJoinThisGame"), Dw.e.customGameTakenDown.text) : nw(ww, "lock", ww("studio:gameTakenDownTitle", {
        game: Pw.name
      }), ww("studio:viewInStudio"), Pw.schematicId)
    }

    function Ww() {
      return (0, uw.s)(ow.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function nw(ww, Pw, Uw, Fw, Dw) {
      !0 === await tw.NotificationProvider.showPromptPopup({
        icon: Pw,
        title: Uw,
        confirmText: Fw,
        cancelText: ww("general:cancel")
      }).getResult() && (0, hw.navigatePreserveSearch)((0, Ew.p)((0, jw.d)(Dw), "manage"))
    }
    async function sw(ww) {
      try {
        return await Kw.e.getGame(await ew.userContextManager.getCurrentUserContext(), ww, !0)
      } catch (Pw) {
        return (0, Kw.i)(Pw) || console.error(`Failed to get game ${ww}`, Pw), null
      }
    }

    function aw(ww, Pw, Uw) {
      tw.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Pw,
        subtitle: Uw,
        confirmText: ww("general:ok"),
        cancelText: ""
      })
    }
  },
  12444: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Ew,
      e: () => hw,
      g: () => Qw,
      k: () => ew
    });
    const Fw = {
      reason: "matchNotKept"
    };
    const Dw = "replays/m/",
      uw = "A-Za-z0-9_",
      jw = new RegExp(`^${Dw.replace(/\//g,"\\/")}\\d{8}\\/[${uw}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var pw = Uw(776),
      ow = Uw(1998),
      Lw = Uw(142),
      Kw = Uw(1462),
      tw = Uw(12450);

    function ew() {
      const ww = Lw.currentUrl.getSearchParam(Lw.MATCH_REPLAY_PARAM);
      return null === ww ? null : (Lw.currentUrl.removeSearchParam(Lw.MATCH_REPLAY_PARAM), function(ww) {
        return "string" === typeof ww && jw.test(ww)
      }(ww) ? ww : null)
    }

    function Qw() {
      return Lw.currentUrl.getSearchParam(Lw.MATCH_REPLAY_PARAM)
    }

    function hw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qw();
      if (null === Pw) return ww;
      const Uw = new URL(ww, window.location.origin);
      return Uw.searchParams.set(Lw.MATCH_REPLAY_PARAM, Pw), Uw.pathname + Uw.search + Uw.hash
    }
    async function Ew(ww) {
      (0, tw.j)(tw.d.matchDownloading);
      try {
        return {
          bytes: await ow.e.getMatchReplay(await Kw.userContextManager.getCurrentUserContext(), ww),
          source: {
            fileName: ww.slice(ww.lastIndexOf("/") + 1)
          }
        }
      } catch (Uw) {
        const ww = Uw instanceof pw.d && 435 === Uw.httpCode && ("object" === typeof(Pw = Uw.responseBody) && null !== Pw && Pw.reason === Fw.reason) ? tw.d.matchNotKept : tw.d.matchDownloadFailed;
        throw new Error(ww.text, {
          cause: Uw
        })
      } finally {
        (0, tw.g)(tw.d.matchDownloading)
      }
      var Pw
    }
  },
  12450: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      g: () => Lw,
      j: () => Kw,
      m: () => ow
    });
    var Fw = Uw(25);
    const Dw = 1500,
      uw = 1e3,
      jw = {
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
      pw = new Set(Object.values(jw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function ow(ww) {
      return ww instanceof Error && pw.has(ww.message) ? ww.message : void 0
    }

    function Lw(ww) {
      Fw.l.Kt("hideBottomMessage", ww.text)
    }

    function Kw(ww) {
      var Pw;
      const Uw = null !== (Pw = ww.timeoutMs) && void 0 !== Pw ? Pw : "Error" === ww.type ? Dw : uw;
      Fw.l.Kt("showBottomMessage", {
        message: ww.text,
        timeoutLength: Uw,
        type: ww.type
      })
    }
  },
  12484: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => ow,
      d: () => jw,
      h: () => pw,
      i: () => uw
    });
    let Fw = Promise.resolve(),
      Dw = !1;

    function uw(ww) {
      Fw = ww, Dw = !1;
      const Pw = () => {
        Fw === ww && (Dw = !1)
      };
      ww.then(Pw, Pw)
    }

    function jw() {
      return Fw
    }

    function pw() {
      Dw = !0
    }

    function ow() {
      return Dw
    }
  },
  12439: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => ow,
      h: () => jw,
      k: () => Kw,
      l: () => tw,
      m: () => Qw,
      p: () => ew
    });
    var Fw = Uw(958),
      Dw = Uw(7080);

    function uw(ww) {
      return jw(ww) === Fw.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function jw(ww) {
      return "object" === typeof ww && null !== ww ? ww.code : void 0
    }
    const pw = new Set([Fw.e.failedConnectionArgs.code, Fw.e.failedConnectionArgs2.code, Fw.e.failedConnectionArgs4.code, Fw.e.failedConnectionArgs5.code]);

    function ow(ww) {
      return "refused" === (null === ww || void 0 === ww ? void 0 : ww.at) && pw.has(ww.code)
    }
    let Lw = 0;

    function Kw() {
      return Lw++, 1 === Lw ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function tw(ww) {
      var Pw;
      return null !== (Pw = Object.keys(Dw.d).find((Pw => Dw.d[Pw] === ww))) && void 0 !== Pw ? Pw : null
    }

    function ew(ww) {
      return "notWhitelisted" === ww ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Qw = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12488: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => jw
    });
    var Fw = Uw(18),
      Dw = Uw(1177),
      uw = Uw(127);

    function jw() {
      const ww = Fw.d.get("clientEscMenuOptions");
      return Fw.d.get("isTouchScreen") || (0, uw.isMobile)() ? (0, Dw.s)(ww) : ww.mouseSensitivity
    }
  },
  12435: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Lw,
      d: () => ow
    });
    var Fw = Uw(472);

    function Dw(ww) {
      if (!ww.startsWith("{")) return ww;
      let Pw;
      try {
        Pw = JSON.parse(ww)
      } catch {
        return ww
      }
      return function(ww) {
        if (null === (0, Fw.Pd)(ww)) return !1;
        const {
          params: Pw
        } = ww;
        return void 0 === Pw || "object" === typeof Pw && null !== Pw && Object.values(Pw).every((ww => "string" === typeof ww))
      }(Pw) ? Pw : ww
    }
    var uw = Uw(1527),
      jw = Uw(1577);

    function pw(ww) {
      return (0, uw.A)(jw.i.get().getCurrentLanguageCode(), ww.translationKey, ww.params)
    }

    function ow(ww) {
      const Pw = Dw(ww);
      return "string" === typeof Pw ? Pw : pw(Pw)
    }

    function Lw(ww) {
      const Pw = Dw(ww);
      return "string" === typeof Pw ? Pw : pw({
        translationKey: "moderation:kicked",
        params: {
          reason: pw(Pw)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);