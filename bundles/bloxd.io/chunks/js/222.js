export const id = 222;
export const ids = [222];
export const modules = {
  12623: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => GJ
    });
    var pI = iI(2089),
      rI = iI(12),
      mI = iI(7313),
      EI = iI(66),
      gI = iI(2002);
    var wI = iI(2679),
      MI = iI(2083),
      uI = iI(1857),
      xI = iI(1566),
      kI = iI(12625),
      eI = iI(12627),
      PI = iI(12630),
      DI = iI(3132),
      LI = iI(765),
      XI = iI(1488),
      HI = iI(1562),
      qI = iI(19),
      hI = iI(1604),
      ZI = iI(2421),
      KI = iI(114),
      yI = iI(870),
      cI = iI(2976),
      nI = iI(1821),
      CI = iI(1991),
      FI = iI(6473),
      NI = iI(7060),
      AI = iI(6850),
      VI = iI(6762),
      bI = iI(6287),
      WI = iI(3153),
      GI = iI(128),
      jI = iI(12637),
      oI = iI(134),
      fI = iI(448),
      sI = iI(792),
      tI = iI(6787),
      SI = iI(441),
      TI = iI(2066),
      dI = iI(1866),
      aI = iI(12653),
      OI = iI(6089),
      YI = iI(1453);

    function RI() {
      (0, EI.useEffect)((() => {
        OI.f.skipPlayWait()
      }), [])
    }

    function QI(II) {
      let {
        onApply: JI,
        onSkip: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return RI(), (0, YI.jsx)(dI.f, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, YI.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [pI("customTexturePack:downloadPrompt"), (0, YI.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: pI("customTexturePack:authorWarning")
          }), (0, YI.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: pI("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: JI
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: iI
        }
      })
    }

    function UI(II) {
      let {
        onRetry: JI,
        onSkip: iI
      } = II;
      return RI(), (0, YI.jsx)(dI.f, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: JI
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: iI
        }
      })
    }
    async function lI(II, JI) {
      let iI = !1;
      const pI = uI.NotificationProvider.showCustomPopup({
          body: JI => II((() => {
            iI = !0, JI()
          }), JI),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        rI = () => {
          pI.tearDownNotification()
        };
      return null === JI || void 0 === JI || JI.addEventListener("abort", rI, {
        once: !0
      }), await pI.getResult(), null === JI || void 0 === JI || JI.removeEventListener("abort", rI), iI && !(null !== JI && void 0 !== JI && JI.aborted)
    }

    function vI() {
      return lI(((II, JI) => (0, YI.jsx)(QI, {
        onApply: II,
        onSkip: JI
      })))
    }
    vI.failed = (II, JI) => {
      return (0, TI.i)(JI) ? Promise.resolve(!1) : lI(((II, JI) => (0, YI.jsx)(UI, {
        onRetry: II,
        onSkip: JI
      })), iI);
      var iI
    };
    let zI = {
      wanted: !1
    };
    let BI = null;

    function IJ(II) {
      II.setGamePackConfirm(vI), BI = II
    }
    var JJ = iI(1239),
      iJ = iI(6777),
      pJ = iI(6752),
      rJ = iI(2485),
      mJ = iI(12656),
      EJ = iI(2462),
      gJ = iI(12658),
      wJ = iI(3044),
      MJ = iI(12666),
      uJ = iI(6534);
    class xJ extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var kJ = iI(7385),
      eJ = iI(12673),
      PJ = iI(1689),
      DJ = iI(2412),
      LJ = iI(12677),
      XJ = iI(1177),
      HJ = iI(12679),
      qJ = iI(2063),
      hJ = iI(1195),
      ZJ = iI(3396),
      KJ = iI(853);

    function yJ() {
      !(0, KJ.f)("portrait_fov_v1") && (0, hJ.g)() && ((0, KJ.k)("portrait_fov_v1"), (0, ZJ.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, qJ.flushClientAnalyticsEvents)())
    }
    var cJ = iI(1169);

    function nJ(II, JI, iI) {
      let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jI.j)();
      const rI = (0, jI.g)((0, GI.d)(II, JI), pI);
      return void 0 === iI ? rI : (0, GI.m)(rI, iI)
    }

    function CJ() {
      wI.gameBridge.send("setLookSensitivity", (0, HJ.e)())
    }
    const FJ = 45e3;

    function NJ(II) {
      return DI.d.setupDiscordLobby(II, "classic").then((() => ({
        next: "matchmake",
        discordContext: II
      }))).catch((II => (console.error("Failed to setup discord lobby", II), {
        next: "back"
      })))
    }

    function AJ(II) {
      switch (II.next) {
        case "joinWithContext":
          return NJ(II.discordContext);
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

    function VJ(II) {
      if (null === II || void 0 === II || !II.isError()) return !1;
      const JI = II.asError();
      return JI.code === LI.n.REQUEST_TO_MATCHMAKING && !(0, DJ.c)(JI.debugResult.error)
    }

    function bJ(II) {
      return !0 === (null === II || void 0 === II ? void 0 : II.isError()) && !0 === II.asError().debugResult.serverWaitEnded
    }
    async function WJ(II, JI, iI, pI) {
      const EI = (0, kJ.E)(JI);
      async function gI(II, JI, iI, gI) {
        if (gI.aborted) return null;
        null === rI.d.get("gameEntrySource") && (0, rI.k)("directPlayUrl"), (0, aI.loadWasmPlay)().catch((() => {})), rI.d.set({
          gameState: "findingLobby"
        }), qI.p.Mx("loadingScreenState", "loadingPage:findingLobby");
        const MI = await XI.userContextManager.getCurrentUserContext();
        MI.markTrafficCodeWanted(), MI.playerHasRank("admin") || wI.gameBridge.send("setRequestedReview", null), wI.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: JI,
          discordContext: II instanceof fI.d ? II.getSerialisableParams() : null
        });
        const uI = OI.f.playInputAt();
        (0, rJ.f)(null !== uI && void 0 !== uI ? uI : performance.now()), pI.fromTap = null !== uI, pI.mark("phase_join_started");
        const xI = await async function(II, JI, iI, pI, rI, EI, gI) {
          try {
            await (0, cJ.i)(mI.reqLibsLoadedPromise, FJ, "Required libraries timed out")
          } catch (wI) {
            const II = wI instanceof cJ.d ? `Required libraries still loading after ${FJ/1e3} s: ${(0,mI.requiredLibsPending)().join(", ")}` : wI.toString();
            return hI.c.errorWithCode(II, LI.n.LOAD_REQUIRED_LIBS, {
              error: wI,
              severity: "medium"
            })
          }
          return qI.p.Mx("matchmakeAndPlayStepCompleted", {
            step: LI.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), gI.mark("phase_libs"), (0, mI.matchmakeAndPlayMaybeUnloaded)(II, JI, iI, pI, rI, EI, gI)
        }(II, JI, iI, MI, gI, EI, pI), kI = xI.isError() ? xI.asError() : null;
        if (gI.aborted) return kI && (0, gJ.f)(xI), wI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== kI && void 0 !== kI && kI.debugResult.lJ) return console.log("Join cancelled:", kI.message), null;
        if (kI) return xI;
        const {
          gameNameWithVariation: eI,
          lobbyName: PI
        } = xI.getValue();
        return CJ(), (0, PJ.$)().setGameViewShown(!0), MI.recordJoin(eI, PI), (0, tI.h)(eI), (0, nI.U)(), xI
      }
      return EI && (0, rI.k)("updateRejoin"), (0, wJ.k)((async rI => {
        pI.mark("phase_prepared");
        const mI = HI.k.waitOnCheckFromPlay();
        try {
          var MI;
          let pI = II,
            mI = await gI(pI, JI, iI, rI);
          for (let II = 0; EI && II < kJ.h; II++) {
            if (bJ(mI)) {
              if ("string" !== typeof pI || !(0, SI.w)(pI)) break;
              II = kJ.h - 1, (0, eJ.k)(rI)
            }
            if (!VJ(mI) || !await (0, kJ.H)((0, kJ.n)(II), rI)) break;
            pI = (0, kJ.o)(pI, II + 1, "string" === typeof pI && (0, SI.w)(pI)), mI = await gI(pI, JI, iI, rI)
          }
          return null !== (MI = mI) && void 0 !== MI && MI.isError() && (0, gJ.f)(mI), mI
        } catch (uI) {
          if ((0, EJ.reportClientError)("matchmake_failed", uI, "unexpected"), wI.gameBridge.send("leaveGame", {
              reloadPath: rI.aborted ? null : "/"
            }), rI.aborted) return null;
          throw uI
        } finally {
          mI()
        }
      }), (async II => {
        var iI;
        if (EI) return;
        const pI = (0, nI.G)();
        null !== pI && (await pI, II.aborted) || (null !== (iI = oI.d[JI]) && void 0 !== iI && iI.playAdBeforeMatchmaking ? (OI.f.skipPlayWait(), await new Promise((II => {
          (0, nI.db)((() => {
            II(!0)
          }), "video_start")
        }))) : (0, nI.db)((() => {}), "video_start"))
      }))
    }

    function GJ() {
      const {
        t: II
      } = (0, xI.D)(), JI = (0, MI.useNavigatePreserveSearch)(), iI = (0, pI.r)(), DI = (0, pI.A)(), HI = (0, EI.useRef)({
        t: II,
        navigate: JI
      });
      HI.current = {
        t: II,
        navigate: JI
      };
      const GI = (0, EI.useRef)("");
      GI.current = iI.pathname + iI.search;
      const {
        gameState: fI,
        clientEscMenuOptions: tI
      } = (0, rI.o)(["gameState", "clientEscMenuOptions"]), TI = (0, EI.useRef)(null), dI = (0, EI.useRef)(!1), RI = (0, EI.useRef)(!1), [QI, UI] = (0, EI.useState)(0);
      (0, gI.d)(PJ.d, (() => {
        RI.current = !0, UI((II => II + 1))
      })), (0, EI.useEffect)((() => () => {
        qI.p.Mx("leftPlayPage")
      }), []), (0, wJ.m)(), (0, wJ.p)(), (0, EI.useEffect)((() => {
        let II = !0;
        return (0, aI.loadWasmPlay)().then((JI => {
          II && IJ(JI)
        })).catch((() => {})), () => {
          var JI;
          II = !1, zI.wanted = !1, null === (JI = BI) || void 0 === JI || JI.setGamePackConfirm(null), BI = null
        }
      }), []), (0, EI.useEffect)((() => {
        var II, JI, pI, EI;
        const gI = RI.current;
        RI.current = !1;
        const {
          t: xI,
          navigate: CI
        } = HI.current, FI = (0, JJ.p)(DI, iI.search);
        if (DI.lobbyName && !new URLSearchParams(iI.search).has("lobby")) return void CI(nJ(FI.gameNameWithVariation, FI.lobbyName, FI.review), {
          replace: !0
        });
        let fI = Promise.resolve({
          next: "matchmake"
        });
        const tI = (0, JJ.f)(iI.pathname, FI.lobbyName, rI.d.get("discordContext"));
        if (iI.pathname === JJ.d) {
          if (null === tI) return void CI("/")
        } else if (!FI.gameNameWithVariation || !(0, SI.v)(FI.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${FI.gameNameWithVariation}`), void CI(-1);
        const QI = TI.current;
        if (!gI && null !== QI && FI.gameNameWithVariation === QI.gameNameWithVariation && FI.lobbyName === QI.lobbyName) return;
        if (wI.gameBridge.latest("connectedGame").replay) return void(0, wJ.i)(null);
        if ("releaseCountdown" === (null === (II = (0, WI.k)(FI.gameNameWithVariation)) || void 0 === II ? void 0 : II.type)) return console.error(`Game hasn't been released yet: ${FI.gameNameWithVariation}`), void CI(-1);
        null !== tI ? fI = NJ(tI) : (0, yI.isDiscordClient)() && (0, JJ.j)(FI.lobbyName) && (fI = (0, JJ.l)(FI.lobbyName, {
          getActivitySdk: () => nI.bloxdSdkManager.discordActivity(),
          getUserContext: () => XI.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: iJ.e
        }).then(AJ, (() => ({
          next: "matchmake"
        }))));
        const UI = dI.current;
        dI.current = !1, (0, nI.P)(), wI.gameBridge.send("setRequestedReview", null !== (JI = FI.review) && void 0 !== JI ? JI : null), rI.d.set({
          gameState: "loadingScreen"
        });
        const lI = function() {
            zI.wanted = !1;
            const II = {
              wanted: !0
            };
            return zI = II, () => II.wanted
          }(),
          vI = new mJ.d,
          BI = FI.gameNameWithVariation,
          EJ = void 0 !== BI && (0, sI.k)(BI);
        let gJ = Promise.resolve();
        if (BI) {
          const II = Promise.all([(0, aI.loadWasmPlay)(), XI.userContextManager.getCurrentUserContext()]).then((II => {
            let [JI, iI] = II;
            if (vI.mark("phase_pack_begin"), lI()) return (0, LJ.h)(), IJ(JI), JI.packForGame(BI, iI, lI)
          })).catch((II => {
            console.error("Failed to check for custom texture pack", II)
          })).then((() => {
            vI.mark("phase_pack")
          }));
          gJ = II;
          const JI = EJ ? II : (0, aI.loadWasmPlay)().catch((() => {})),
            iI = fI;
          fI = JI.then((() => iI))
        }(0, LJ.j)(gJ);
        const kJ = {
          game: FI.gameNameWithVariation,
          custom: EJ,
          lobbyName: null !== (pI = FI.lobbyName) && void 0 !== pI ? pI : null,
          direct: null !== FI.directJoinVmUrl && void 0 !== FI.directJoinVmUrl,
          discord: null !== tI || (0, JJ.j)(FI.lobbyName),
          adBeforeMatchmaking: void 0 !== BI && !0 === (null === (EI = oI.d[BI]) || void 0 === EI ? void 0 : EI.playAdBeforeMatchmaking),
          afterAnother: null !== TI.current || (0, wJ.d)()
        };
        (0, MJ.h)(null), (0, uJ.e)();
        const eJ = void 0 === (PJ = kJ).game || PJ.custom || PJ.direct || PJ.discord || PJ.adBeforeMatchmaking || PJ.afterAnother ? null : () => {
          (0, rJ.d)(function() {
            var II;
            return null !== (II = OI.f.playInputAt()) && void 0 !== II ? II : performance.now()
          }()),
          function(II, JI, iI, pI) {
            const rI = (0, MJ.g)();
            mI.matchmakingLibrariesPromise.then((II => {
              II.loadGameAheadOfCode(JI, pI)
            })).catch((() => {})), (0, MJ.h)({
              key: (0, MJ.f)(II, JI),
              settled: Promise.all([mI.matchmakingLibrariesPromise, XI.userContextManager.getCurrentUserContext()]).then((pI => {
                let [mI, EI] = pI;
                if ((0, MJ.g)() !== rI) throw new xJ;
                return iI.mark("phase_ahead_sent"), mI.matchmakeForAhead(II, JI, EI).then((II => (iI.markAnswer("ahead", II), II)))
              })).catch((II => ({
                result: II instanceof xJ ? hI.c.errorWithCode(II.message, LI.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  lJ: !0
                }) : hI.c.errorWithCode(String(II), LI.n.REQUEST_TO_MATCHMAKING, {
                  error: II,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(kJ.lobbyName, kJ.game, vI, ZJ)
        };
        var PJ;
        const XJ = null !== TI.current;
        TI.current = null, (0, wJ.i)(null);
        const HJ = () => {
          UI || wI.gameBridge.latest("connectedGame").review ? (0, MI.navigateToHomePage)() : (dI.current = XJ, CI(-1))
        };
        let qJ = !1;
        const hJ = iI.pathname + iI.search,
          ZJ = () => !qJ && GI.current === hJ;
        return (0, MJ.e)(fI, eJ, (II => {
          let {
            next: JI,
            discordContext: iI
          } = II;
          ZJ() && (vI.mark("phase_gate"), "matchmake" === JI ? WJ(null !== iI && void 0 !== iI ? iI : FI.lobbyName, iI ? "classic" : FI.gameNameWithVariation, FI.directJoinVmUrl, vI).then((II => {
            if (null !== II && ZJ())
              if (II.isError()) {
                var JI, iI;
                const pI = II.asError(),
                  mI = null !== (JI = pI.debugResult.severity) && void 0 !== JI ? JI : "high";
                if (qI.p.Mx("joinFailed", {
                    step: null !== (iI = pI.code) && void 0 !== iI ? iI : null,
                    severity: mI
                  }), (0, DJ.c)(pI.debugResult.error)) return void DJ.d.reload();
                if (pI.code === LI.n.SHADER_PACK) return void(0, pJ.c)(pI.message, CI);
                const EI = rI.d.get("gameEntrySource"),
                  gI = (0, jI.j)(),
                  MI = pI.code === LI.n.INITIALISE_WEBGL ? (0, AI.e)() : null,
                  {
                    error: DI
                  } = pI.debugResult;
                let XI;
                if ((0, PI.c)(xI, pI)) XI = Promise.resolve(!1);
                else if (null !== MI) XI = (0, AI.i)(MI);
                else if (DI instanceof bI.m) XI = (0, VI.d)(DI);
                else {
                  let II;
                  switch (mI) {
                    case "low":
                      II = "face-diagonal-mouth";
                      break;
                    case "medium":
                      II = "face-worried";
                      break;
                    case "high":
                      II = "face-dizzy"
                  }
                  const JI = DI instanceof cJ.d;
                  let iI = (0, kI.f)(pI.message);
                  JI ? iI = xI("general:gameFilesStalled") : pI.debugResult.gameServerUnreachable ? iI = xI((0, KI.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, eI.d)(pI.debugResult.joinFailure) && (iI = xI((0, eI.g)()));
                  XI = uI.NotificationProvider.showPromptPopup({
                    icon: II,
                    title: LI.K[pI.code],
                    subtitle: (0, YI.jsxs)(YI.Fragment, {
                      children: [iI, DI instanceof Error && !JI && (0, YI.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, YI.jsx)(NI.d, {
                          errorString: DI.stack
                        })
                      })]
                    }),
                    confirmText: xI("general:tryAgain"),
                    cancelText: xI("general:cancel")
                  }).getResult().then((II => !0 === II))
                }
                XI.then((II => {
                  if (II) {
                    (0, rI.k)(EI);
                    const II = nJ(FI.gameNameWithVariation, FI.lobbyName, FI.review, gI);
                    "low" === mI ? CI(II) : (0, ZI.reloadBloxd)(II)
                  }
                })), wI.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), HJ()
              } else {
                const {
                  gameNameWithVariation: JI,
                  lobbyName: iI
                } = II.getValue();
                TI.current = {
                  gameNameWithVariation: JI,
                  lobbyName: iI
                };
                const pI = nJ(JI, iI, FI.review);
                CI(pI, {
                  replace: !0
                })
              }
          })).catch((II => {
            if (!ZJ()) return;
            qI.p.Mx("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const JI = (0, jI.j)();
            uI.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, YI.jsxs)(YI.Fragment, {
                children: [xI("homePage:pleaseCopyError"), (0, YI.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, YI.jsx)(NI.d, {
                    errorString: II.stack
                  })
                })]
              }),
              confirmText: xI("general:tryAgain"),
              cancelText: xI("general:cancel")
            }).getResult().then((II => {
              !0 === II && (0, ZI.reloadBloxd)(nJ(FI.gameNameWithVariation, FI.lobbyName, FI.review, JI))
            })), HJ()
          })) : "discordLogin" === JI ? ((0, cI.e)(), (0, MI.navigateToHomePage)()) : CI(-1))
        }), ZJ), () => {
          qJ = !0
        }
      }), [DI, iI.search, iI.pathname, QI]), (0, EI.useEffect)((() => {
        const II = "inGame" === fI && (0, FI.j)();
        tI.disableFullscreen && (0, CI.f)() ? (0, CI.k)() : tI.disableFullscreen || !(0, CI.j)() || II || (0, CI.q)({
          automatic: !0
        })
      }), [fI, tI]), (0, EI.useEffect)((() => {
        "inGame" === fI && CJ()
      }), [fI, tI]), (0, EI.useEffect)((() => {
        if ("inGame" !== fI) return;
        const II = (0, XJ.y)(CJ),
          JI = (0, qI.r)("appManagerUpdated|isTouchScreen", CJ),
          iI = ((0, XJ.r)() && yJ(), (0, XJ.y)((II => {
            II && yJ()
          })));
        return () => {
          II(), JI(), iI()
        }
      }), [fI]);
      const lI = function(II) {
          const JI = (0, rI.i)(II),
            [iI, pI] = (0, EI.useState)(0),
            [mI, wI] = (0, EI.useState)(!1);
          (0, gI.d)("gameJoined", (() => {
            (0, rI.i)(rI.d.get("gameState")) && (pI((II => II + 1)), wI(!0))
          })), (0, EI.useEffect)((() => {
            JI || wI(!1)
          }), [JI]);
          const MI = "inGame" === II;
          return {
            mounted: MI || JI && mI,
            shown: MI,
            key: iI
          }
        }(fI),
        vI = function() {
          const [, II] = (0, EI.useState)(0);
          return (0, EI.useEffect)((() => {
            if (void 0 !== mI.JoinWaitPrewarm) return;
            let JI = !0;
            return mI.inGameUiLibrariesPromise.then((() => {
              JI && II((II => II + 1))
            }), (() => {})), () => {
              JI = !1
            }
          }), []), mI.JoinWaitPrewarm
        }();
      return (0, YI.jsxs)(YI.Fragment, {
        children: [(0, rI.i)(fI) && void 0 !== vI && (0, YI.jsx)(vI, {}), lI.mounted && (0, YI.jsx)(mI.InGameUi, {
          shown: lI.shown
        }, lI.key)]
      })
    }
  },
  12630: (II, JI, iI) => {
    iI.d(JI, {
      c: () => LI,
      f: () => XI
    });
    var pI = iI(765),
      rI = iI(955),
      mI = iI(792),
      EI = iI(1395),
      gI = iI(441),
      wI = iI(2679),
      MI = iI(3153),
      uI = iI(2066),
      xI = iI(1857),
      kI = iI(1488),
      eI = iI(12627),
      PI = iI(2083),
      DI = iI(2107);

    function LI(II, JI) {
      const iI = !0 === JI.debugResult.gameRefused,
        mI = iI || JI.code === pI.n.REQUEST_TO_MATCHMAKING ? (0, eI.k)(JI.message) : null;
      if (null !== mI) return ZI(II, II((0, eI.o)(mI)), II(eI.n[mI])), !0;
      if (iI) return async function(II) {
        const {
          gameNameWithVariation: JI,
          lobbyName: iI,
          shownLobbyName: pI
        } = wI.gameBridge.latest("connectedGame"), rI = "classic" === JI && (0, gI.s)(iI) ? pI : await (0, MI.i)(II, JI, iI);
        return "" !== rI ? II("general:cantJoinGame", {
          game: rI
        }) : II("general:cantJoinThisGame")
      }(II).then((iI => {
        ZI(II, iI, JI.message)
      })), !0;
      const {
        joinFailure: EI
      } = JI.debugResult, uI = "refused" === (null === EI || void 0 === EI ? void 0 : EI.at) ? EI.code : null;
      return uI === rI.e.reviewLobbyEmpty.code ? (ZI(II, II("general:cantJoinThisGame"), rI.e.reviewLobbyEmpty.text), !0) : uI === rI.e.schematicNotPublished.code ? (async function(II, JI) {
        const iI = HI(),
          pI = await hI(iI);
        if (null === pI || pI.gamePublished || !await async function(II) {
            const JI = await kI.userContextManager.getCurrentUserContext();
            return !JI.playerHasRank("developer") || JI.getPlayerName() === II.owner.name
          }(pI)) return void ZI(II, II("general:cantJoinThisGame"), JI);
        await qI(II, "rocket-launch", II("studio:gameNotPublishedTitle", {
          game: pI.name
        }), II("studio:publishInStudio"), iI)
      }(II, JI.message), !0) : (uI === rI.e.schematicBanned.code || uI === rI.e.customGameTakenDown.code) && (hI(HI()).then((JI => {
        XI(II, JI)
      })), !0)
    }

    function XI(II, JI) {
      !0 !== (null === JI || void 0 === JI ? void 0 : JI.takenDown) ? ZI(II, II("general:cantJoinThisGame"), rI.e.customGameTakenDown.text) : qI(II, "lock", II("studio:gameTakenDownTitle", {
        game: JI.name
      }), II("studio:viewInStudio"), JI.schematicId)
    }

    function HI() {
      return (0, mI.y)(wI.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function qI(II, JI, iI, pI, rI) {
      !0 === await xI.NotificationProvider.showPromptPopup({
        icon: JI,
        title: iI,
        confirmText: pI,
        cancelText: II("general:cancel")
      }).getResult() && (0, PI.navigatePreserveSearch)((0, DI.t)((0, EI.d)(rI), "manage"))
    }
    async function hI(II) {
      try {
        return await uI.e.getGame(await kI.userContextManager.getCurrentUserContext(), II, !0)
      } catch (JI) {
        return (0, uI.i)(JI) || console.error(`Failed to get game ${II}`, JI), null
      }
    }

    function ZI(II, JI, iI) {
      xI.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: JI,
        subtitle: iI,
        confirmText: II("general:ok"),
        cancelText: ""
      })
    }
  },
  12637: (II, JI, iI) => {
    iI.d(JI, {
      e: () => DI,
      g: () => PI,
      j: () => eI,
      n: () => kI
    });
    const pI = {
      reason: "matchNotKept"
    };
    const rI = "replays/m/",
      mI = "A-Za-z0-9_",
      EI = new RegExp(`^${rI.replace(/\//g,"\\/")}\\d{8}\\/[${mI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var gI = iI(765),
      wI = iI(2066),
      MI = iI(121),
      uI = iI(1488),
      xI = iI(12644);

    function kI() {
      const II = MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM);
      return null === II ? null : (MI.currentUrl.removeSearchParam(MI.MATCH_REPLAY_PARAM), function(II) {
        return "string" === typeof II && EI.test(II)
      }(II) ? II : null)
    }

    function eI() {
      return MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM)
    }

    function PI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI();
      if (null === JI) return II;
      const iI = new URL(II, window.location.origin);
      return iI.searchParams.set(MI.MATCH_REPLAY_PARAM, JI), iI.pathname + iI.search + iI.hash
    }
    async function DI(II) {
      (0, xI.i)(xI.b.matchDownloading);
      try {
        return {
          bytes: await wI.e.getMatchReplay(await uI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1)
          }
        }
      } catch (iI) {
        const II = iI instanceof gI.b && 435 === iI.httpCode && ("object" === typeof(JI = iI.responseBody) && null !== JI && JI.reason === pI.reason) ? xI.b.matchNotKept : xI.b.matchDownloadFailed;
        throw new Error(II.text, {
          cause: iI
        })
      } finally {
        (0, xI.f)(xI.b.matchDownloading)
      }
      var JI
    }
  },
  12644: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => MI,
      i: () => uI,
      m: () => wI
    });
    var pI = iI(19);
    const rI = 1500,
      mI = 1e3,
      EI = {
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
      gI = new Set(Object.values(EI).filter((II => "Error" === II.type)).map((II => II.text)));

    function wI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function MI(II) {
      pI.p.Mx("hideBottomMessage", II.text)
    }

    function uI(II) {
      var JI;
      const iI = null !== (JI = II.timeoutMs) && void 0 !== JI ? JI : "Error" === II.type ? rI : mI;
      pI.p.Mx("showBottomMessage", {
        message: II.text,
        timeoutLength: iI,
        type: II.type
      })
    }
  },
  12677: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      f: () => EI,
      h: () => gI,
      j: () => mI
    });
    let pI = Promise.resolve(),
      rI = !1;

    function mI(II) {
      pI = II, rI = !1;
      const JI = () => {
        pI === II && (rI = !1)
      };
      II.then(JI, JI)
    }

    function EI() {
      return pI
    }

    function gI() {
      rI = !0
    }

    function wI() {
      return rI
    }
  },
  12627: (II, JI, iI) => {
    iI.d(JI, {
      b: () => mI,
      d: () => wI,
      f: () => EI,
      g: () => uI,
      k: () => xI,
      n: () => eI,
      o: () => kI
    });
    var pI = iI(955),
      rI = iI(7172);

    function mI(II) {
      return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function EI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }
    const gI = new Set([pI.e.failedConnectionArgs.code, pI.e.failedConnectionArgs2.code, pI.e.failedConnectionArgs4.code, pI.e.failedConnectionArgs5.code]);

    function wI(II) {
      return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
    }
    let MI = 0;

    function uI() {
      return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xI(II) {
      var JI;
      return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
    }

    function kI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const eI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12679: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI
    });
    var pI = iI(12),
      rI = iI(1177),
      mI = iI(114);

    function EI() {
      const II = pI.d.get("clientEscMenuOptions");
      return pI.d.get("isTouchScreen") || (0, mI.isMobile)() ? (0, rI.u)(II) : II.mouseSensitivity
    }
  },
  12625: (II, JI, iI) => {
    iI.d(JI, {
      b: () => MI,
      f: () => wI
    });
    var pI = iI(468);

    function rI(II) {
      if (!II.startsWith("{")) return II;
      let JI;
      try {
        JI = JSON.parse(II)
      } catch {
        return II
      }
      return function(II) {
        if (null === (0, pI.Ud)(II)) return !1;
        const {
          params: JI
        } = II;
        return void 0 === JI || "object" === typeof JI && null !== JI && Object.values(JI).every((II => "string" === typeof II))
      }(JI) ? JI : II
    }
    var mI = iI(1566),
      EI = iI(1612);

    function gI(II) {
      return (0, mI.x)(EI.i.get().getCurrentLanguageCode(), II.translationKey, II.params)
    }

    function wI(II) {
      const JI = rI(II);
      return "string" === typeof JI ? JI : gI(JI)
    }

    function MI(II) {
      const JI = rI(II);
      return "string" === typeof JI ? JI : gI({
        translationKey: "moderation:kicked",
        params: {
          reason: gI(JI)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);