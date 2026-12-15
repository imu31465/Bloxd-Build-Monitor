export const id = 216;
export const ids = [216];
export const modules = {
  12263: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => KJ
    });
    var kD = FD(1952),
      sD = FD(18),
      UD = FD(6969),
      xD = FD(66),
      dD = FD(1855);
    var uD = FD(2711),
      pD = FD(1942),
      zD = FD(1748),
      jD = FD(1447),
      tD = FD(12268),
      eD = FD(12274),
      yD = FD(12279),
      hD = FD(3095),
      rD = FD(708),
      GD = FD(1393),
      BD = FD(1442),
      LD = FD(22),
      SD = FD(1490),
      fD = FD(2481),
      nD = FD(105),
      qD = FD(791),
      ID = FD(2974),
      cD = FD(1710),
      CD = FD(1851),
      ZD = FD(6190),
      VD = FD(6731),
      bD = FD(6562),
      TD = FD(6479),
      iD = FD(5997),
      mD = FD(3109),
      KD = FD(123),
      ED = FD(12284),
      YD = FD(128),
      MD = FD(412),
      ND = FD(734),
      aD = FD(6508),
      RD = FD(409),
      HD = FD(1927),
      oD = FD(1755),
      gD = FD(12295),
      vD = FD(5828),
      PD = FD(1349);

    function lD() {
      (0, xD.useEffect)((() => {
        vD.f.skipPlayWait()
      }), [])
    }

    function OD(DD) {
      let {
        onApply: JD,
        onSkip: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return lD(), (0, PD.jsx)(oD.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, PD.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [kD("customTexturePack:downloadPrompt"), (0, PD.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: kD("customTexturePack:authorWarning")
          }), (0, PD.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: kD("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: JD
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: FD
        }
      })
    }

    function QD(DD) {
      let {
        onRetry: JD,
        onSkip: FD
      } = DD;
      return lD(), (0, PD.jsx)(oD.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: JD
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: FD
        }
      })
    }
    async function XD(DD, JD) {
      let FD = !1;
      const kD = zD.NotificationProvider.showCustomPopup({
          body: JD => DD((() => {
            FD = !0, JD()
          }), JD),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        sD = () => {
          kD.tearDownNotification()
        };
      return null === JD || void 0 === JD || JD.addEventListener("abort", sD, {
        once: !0
      }), await kD.getResult(), null === JD || void 0 === JD || JD.removeEventListener("abort", sD), FD && !(null !== JD && void 0 !== JD && JD.aborted)
    }

    function wD() {
      return XD(((DD, JD) => (0, PD.jsx)(OD, {
        onApply: DD,
        onSkip: JD
      })))
    }
    wD.failed = (DD, JD) => {
      return (0, HD.e)(JD) ? Promise.resolve(!1) : XD(((DD, JD) => (0, PD.jsx)(QD, {
        onRetry: DD,
        onSkip: JD
      })), FD);
      var FD
    };
    let WD = {
      wanted: !1
    };
    let AD = null;

    function DJ(DD) {
      DD.setGamePackConfirm(wD), AD = DD
    }
    var JJ = FD(1169),
      FJ = FD(6499),
      kJ = FD(6467),
      sJ = FD(2547),
      UJ = FD(12303),
      xJ = FD(2522),
      dJ = FD(12306),
      uJ = FD(3031),
      pJ = FD(12315),
      zJ = FD(6253);
    class jJ extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var tJ = FD(7044),
      eJ = FD(12317),
      yJ = FD(1578),
      hJ = FD(2475),
      rJ = FD(12321),
      GJ = FD(1119),
      BJ = FD(12324),
      LJ = FD(1921),
      SJ = FD(1131),
      fJ = FD(3241),
      nJ = FD(916);

    function qJ() {
      !(0, nJ.h)("portrait_fov_v1") && (0, SJ.j)() && ((0, nJ.n)("portrait_fov_v1"), (0, fJ.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, LJ.flushClientAnalyticsEvents)())
    }
    var IJ = FD(1104);

    function cJ(DD, JD, FD) {
      let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ED.k)();
      const sD = (0, ED.i)((0, KD.c)(DD, JD), kD);
      return void 0 === FD ? sD : (0, KD.r)(sD, FD)
    }

    function CJ() {
      uD.gameBridge.send("setLookSensitivity", (0, BJ.d)())
    }
    const ZJ = 45e3;

    function VJ(DD) {
      return hD.d.setupDiscordLobby(DD, "classic").then((() => ({
        next: "matchmake",
        discordContext: DD
      }))).catch((DD => (console.error("Failed to setup discord lobby", DD), {
        next: "back"
      })))
    }

    function bJ(DD) {
      switch (DD.next) {
        case "joinWithContext":
          return VJ(DD.discordContext);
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

    function TJ(DD) {
      if (null === DD || void 0 === DD || !DD.isError()) return !1;
      const JD = DD.asError();
      return JD.code === rD.g.REQUEST_TO_MATCHMAKING && !(0, hJ.b)(JD.debugResult.error)
    }

    function iJ(DD) {
      return !0 === (null === DD || void 0 === DD ? void 0 : DD.isError()) && !0 === DD.asError().debugResult.serverWaitEnded
    }
    async function mJ(DD, JD, FD, kD) {
      const xD = (0, tJ.L)(JD);
      async function dD(DD, JD, FD, dD) {
        if (dD.aborted) return null;
        null === sD.e.get("gameEntrySource") && (0, sD.m)("directPlayUrl"), (0, gD.loadWasmPlay)().catch((() => {})), sD.e.set({
          gameState: "findingLobby"
        }), LD.h.zj("loadingScreenState", "loadingPage:findingLobby");
        const pD = await GD.userContextManager.getCurrentUserContext();
        pD.markTrafficCodeWanted(), pD.playerHasRank("admin") || uD.gameBridge.send("setRequestedReview", null), uD.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: JD,
          discordContext: DD instanceof MD.h ? DD.getSerialisableParams() : null
        });
        const zD = vD.f.playInputAt();
        (0, sJ.g)(null !== zD && void 0 !== zD ? zD : performance.now()), kD.fromTap = null !== zD, kD.mark("phase_join_started");
        const jD = await async function(DD, JD, FD, kD, sD, xD, dD) {
          try {
            await (0, IJ.i)(UD.reqLibsLoadedPromise, ZJ, "Required libraries timed out")
          } catch (uD) {
            const DD = uD instanceof IJ.e ? `Required libraries still loading after ${ZJ/1e3} s: ${(0,UD.requiredLibsPending)().join(", ")}` : uD.toString();
            return SD.d.errorWithCode(DD, rD.g.LOAD_REQUIRED_LIBS, {
              error: uD,
              severity: "medium"
            })
          }
          return LD.h.zj("matchmakeAndPlayStepCompleted", {
            step: rD.g.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), dD.mark("phase_libs"), (0, UD.matchmakeAndPlayMaybeUnloaded)(DD, JD, FD, kD, sD, xD, dD)
        }(DD, JD, FD, pD, dD, xD, kD), tD = jD.isError() ? jD.asError() : null;
        if (dD.aborted) return tD && (0, dJ.e)(jD), uD.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== tD && void 0 !== tD && tD.debugResult.yD) return console.log("Join cancelled:", tD.message), null;
        if (tD) return jD;
        const {
          gameNameWithVariation: eD,
          lobbyName: yD
        } = jD.getValue();
        return CJ(), (0, yJ.ab)().setGameViewShown(!0), pD.recordJoin(eD, yD), (0, aD.g)(eD), (0, cD.L)(), jD
      }
      return xD && (0, sD.m)("updateRejoin"), (0, uJ.l)((async sD => {
        kD.mark("phase_prepared");
        const UD = BD.l.waitOnCheckFromPlay();
        try {
          var pD;
          let kD = DD,
            UD = await dD(kD, JD, FD, sD);
          for (let DD = 0; xD && DD < tJ.l; DD++) {
            if (iJ(UD)) {
              if ("string" !== typeof kD || !(0, RD.F)(kD)) break;
              DD = tJ.l - 1, (0, eJ.k)(sD)
            }
            if (!TJ(UD) || !await (0, tJ.N)((0, tJ.t)(DD), sD)) break;
            kD = (0, tJ.w)(kD, DD + 1, "string" === typeof kD && (0, RD.F)(kD)), UD = await dD(kD, JD, FD, sD)
          }
          return null !== (pD = UD) && void 0 !== pD && pD.isError() && (0, dJ.e)(UD), UD
        } catch (zD) {
          if ((0, xJ.reportClientError)("matchmake_failed", zD, "unexpected"), uD.gameBridge.send("leaveGame", {
              reloadPath: sD.aborted ? null : "/"
            }), sD.aborted) return null;
          throw zD
        } finally {
          UD()
        }
      }), (async DD => {
        var FD;
        if (xD) return;
        const kD = (0, cD.B)();
        null !== kD && (await kD, DD.aborted) || (null !== (FD = YD.b[JD]) && void 0 !== FD && FD.playAdBeforeMatchmaking ? (vD.f.skipPlayWait(), await new Promise((DD => {
          (0, cD.ab)((() => {
            DD(!0)
          }), "video_start")
        }))) : (0, cD.ab)((() => {}), "video_start"))
      }))
    }

    function KJ() {
      const {
        t: DD
      } = (0, jD.I)(), JD = (0, pD.useNavigatePreserveSearch)(), FD = (0, kD.p)(), hD = (0, kD.u)(), BD = (0, xD.useRef)({
        t: DD,
        navigate: JD
      });
      BD.current = {
        t: DD,
        navigate: JD
      };
      const KD = (0, xD.useRef)("");
      KD.current = FD.pathname + FD.search;
      const {
        gameState: MD,
        clientEscMenuOptions: aD
      } = (0, sD.p)(["gameState", "clientEscMenuOptions"]), HD = (0, xD.useRef)(null), oD = (0, xD.useRef)(!1), lD = (0, xD.useRef)(!1), [OD, QD] = (0, xD.useState)(0);
      (0, dD.f)(yJ.d, (() => {
        lD.current = !0, QD((DD => DD + 1))
      })), (0, xD.useEffect)((() => () => {
        LD.h.zj("leftPlayPage")
      }), []), (0, uJ.m)(), (0, uJ.q)(), (0, xD.useEffect)((() => {
        let DD = !0;
        return (0, gD.loadWasmPlay)().then((JD => {
          DD && DJ(JD)
        })).catch((() => {})), () => {
          var JD;
          DD = !1, WD.wanted = !1, null === (JD = AD) || void 0 === JD || JD.setGamePackConfirm(null), AD = null
        }
      }), []), (0, xD.useEffect)((() => {
        var DD, JD, kD, xD;
        const dD = lD.current;
        lD.current = !1;
        const {
          t: jD,
          navigate: CD
        } = BD.current, ZD = (0, JJ.o)(hD, FD.search);
        if (hD.lobbyName && !new URLSearchParams(FD.search).has("lobby")) return void CD(cJ(ZD.gameNameWithVariation, ZD.lobbyName, ZD.review), {
          replace: !0
        });
        let MD = Promise.resolve({
          next: "matchmake"
        });
        const aD = (0, JJ.h)(FD.pathname, ZD.lobbyName, sD.e.get("discordContext"));
        if (FD.pathname === JJ.e) {
          if (null === aD) return void CD("/")
        } else if (!ZD.gameNameWithVariation || !(0, RD.D)(ZD.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${ZD.gameNameWithVariation}`), void CD(-1);
        const OD = HD.current;
        if (!dD && null !== OD && ZD.gameNameWithVariation === OD.gameNameWithVariation && ZD.lobbyName === OD.lobbyName) return;
        if (uD.gameBridge.latest("connectedGame").replay) return void(0, uJ.k)(null);
        if ("releaseCountdown" === (null === (DD = (0, mD.k)(ZD.gameNameWithVariation)) || void 0 === DD ? void 0 : DD.type)) return console.error(`Game hasn't been released yet: ${ZD.gameNameWithVariation}`), void CD(-1);
        null !== aD ? MD = VJ(aD) : (0, qD.isDiscordClient)() && (0, JJ.k)(ZD.lobbyName) && (MD = (0, JJ.l)(ZD.lobbyName, {
          getActivitySdk: () => cD.bloxdSdkManager.discordActivity(),
          getUserContext: () => GD.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: FJ.b
        }).then(bJ, (() => ({
          next: "matchmake"
        }))));
        const QD = oD.current;
        oD.current = !1, (0, cD.H)(), uD.gameBridge.send("setRequestedReview", null !== (JD = ZD.review) && void 0 !== JD ? JD : null), sD.e.set({
          gameState: "loadingScreen"
        });
        const XD = function() {
            WD.wanted = !1;
            const DD = {
              wanted: !0
            };
            return WD = DD, () => DD.wanted
          }(),
          wD = new UJ.c,
          AD = ZD.gameNameWithVariation,
          xJ = void 0 !== AD && (0, ND.n)(AD);
        let dJ = Promise.resolve();
        if (AD) {
          const DD = Promise.all([(0, gD.loadWasmPlay)(), GD.userContextManager.getCurrentUserContext()]).then((DD => {
            let [JD, FD] = DD;
            if (wD.mark("phase_pack_begin"), XD()) return (0, rJ.i)(), DJ(JD), JD.packForGame(AD, FD, XD)
          })).catch((DD => {
            console.error("Failed to check for custom texture pack", DD)
          })).then((() => {
            wD.mark("phase_pack")
          }));
          dJ = DD;
          const JD = xJ ? DD : (0, gD.loadWasmPlay)().catch((() => {})),
            FD = MD;
          MD = JD.then((() => FD))
        }(0, rJ.k)(dJ);
        const tJ = {
          game: ZD.gameNameWithVariation,
          custom: xJ,
          lobbyName: null !== (kD = ZD.lobbyName) && void 0 !== kD ? kD : null,
          direct: null !== ZD.directJoinVmUrl && void 0 !== ZD.directJoinVmUrl,
          discord: null !== aD || (0, JJ.k)(ZD.lobbyName),
          adBeforeMatchmaking: void 0 !== AD && !0 === (null === (xD = YD.b[AD]) || void 0 === xD ? void 0 : xD.playAdBeforeMatchmaking),
          afterAnother: null !== HD.current || (0, uJ.d)()
        };
        (0, pJ.k)(null), (0, zJ.d)();
        const eJ = void 0 === (yJ = tJ).game || yJ.custom || yJ.direct || yJ.discord || yJ.adBeforeMatchmaking || yJ.afterAnother ? null : () => {
          (0, sJ.f)(function() {
            var DD;
            return null !== (DD = vD.f.playInputAt()) && void 0 !== DD ? DD : performance.now()
          }()),
          function(DD, JD, FD, kD) {
            const sD = (0, pJ.g)();
            UD.matchmakingLibrariesPromise.then((DD => {
              DD.loadGameAheadOfCode(JD, kD)
            })).catch((() => {})), (0, pJ.k)({
              key: (0, pJ.e)(DD, JD),
              settled: Promise.all([UD.matchmakingLibrariesPromise, GD.userContextManager.getCurrentUserContext()]).then((kD => {
                let [UD, xD] = kD;
                if ((0, pJ.g)() !== sD) throw new jJ;
                return FD.mark("phase_ahead_sent"), UD.matchmakeForAhead(DD, JD, xD).then((DD => (FD.markAnswer("ahead", DD), DD)))
              })).catch((DD => ({
                result: DD instanceof jJ ? SD.d.errorWithCode(DD.message, rD.g.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  yD: !0
                }) : SD.d.errorWithCode(String(DD), rD.g.REQUEST_TO_MATCHMAKING, {
                  error: DD,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(tJ.lobbyName, tJ.game, wD, fJ)
        };
        var yJ;
        const GJ = null !== HD.current;
        HD.current = null, (0, uJ.k)(null);
        const BJ = () => {
          QD || uD.gameBridge.latest("connectedGame").review ? (0, pD.navigateToHomePage)() : (oD.current = GJ, CD(-1))
        };
        let LJ = !1;
        const SJ = FD.pathname + FD.search,
          fJ = () => !LJ && KD.current === SJ;
        return (0, pJ.c)(MD, eJ, (DD => {
          let {
            next: JD,
            discordContext: FD
          } = DD;
          fJ() && (wD.mark("phase_gate"), "matchmake" === JD ? mJ(null !== FD && void 0 !== FD ? FD : ZD.lobbyName, FD ? "classic" : ZD.gameNameWithVariation, ZD.directJoinVmUrl, wD).then((DD => {
            if (null !== DD && fJ())
              if (DD.isError()) {
                var JD, FD;
                const kD = DD.asError(),
                  UD = null !== (JD = kD.debugResult.severity) && void 0 !== JD ? JD : "high";
                if (LD.h.zj("joinFailed", {
                    step: null !== (FD = kD.code) && void 0 !== FD ? FD : null,
                    severity: UD
                  }), (0, hJ.b)(kD.debugResult.error)) return void hJ.d.reload();
                if (kD.code === rD.g.SHADER_PACK) return void(0, kJ.d)(kD.message, CD);
                const xD = sD.e.get("gameEntrySource"),
                  dD = (0, ED.k)(),
                  pD = kD.code === rD.g.INITIALISE_WEBGL ? (0, bD.e)() : null,
                  {
                    error: hD
                  } = kD.debugResult;
                let GD;
                if ((0, yD.c)(jD, kD)) GD = Promise.resolve(!1);
                else if (null !== pD) GD = (0, bD.h)(pD);
                else if (hD instanceof iD.n) GD = (0, TD.f)(hD);
                else {
                  let DD;
                  switch (UD) {
                    case "low":
                      DD = "face-diagonal-mouth";
                      break;
                    case "medium":
                      DD = "face-worried";
                      break;
                    case "high":
                      DD = "face-dizzy"
                  }
                  const JD = hD instanceof IJ.e;
                  let FD = (0, tD.f)(kD.message);
                  JD ? FD = jD("general:gameFilesStalled") : kD.debugResult.gameServerUnreachable ? FD = jD((0, nD.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, eD.d)(kD.debugResult.joinFailure) && (FD = jD((0, eD.l)()));
                  GD = zD.NotificationProvider.showPromptPopup({
                    icon: DD,
                    title: rD.x[kD.code],
                    subtitle: (0, PD.jsxs)(PD.Fragment, {
                      children: [FD, hD instanceof Error && !JD && (0, PD.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, PD.jsx)(VD.d, {
                          errorString: hD.stack
                        })
                      })]
                    }),
                    confirmText: jD("general:tryAgain"),
                    cancelText: jD("general:cancel")
                  }).getResult().then((DD => !0 === DD))
                }
                GD.then((DD => {
                  if (DD) {
                    (0, sD.m)(xD);
                    const DD = cJ(ZD.gameNameWithVariation, ZD.lobbyName, ZD.review, dD);
                    "low" === UD ? CD(DD) : (0, fD.reloadBloxd)(DD)
                  }
                })), uD.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), BJ()
              } else {
                const {
                  gameNameWithVariation: JD,
                  lobbyName: FD
                } = DD.getValue();
                HD.current = {
                  gameNameWithVariation: JD,
                  lobbyName: FD
                };
                const kD = cJ(JD, FD, ZD.review);
                CD(kD, {
                  replace: !0
                })
              }
          })).catch((DD => {
            if (!fJ()) return;
            LD.h.zj("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const JD = (0, ED.k)();
            zD.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, PD.jsxs)(PD.Fragment, {
                children: [jD("homePage:pleaseCopyError"), (0, PD.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, PD.jsx)(VD.d, {
                    errorString: DD.stack
                  })
                })]
              }),
              confirmText: jD("general:tryAgain"),
              cancelText: jD("general:cancel")
            }).getResult().then((DD => {
              !0 === DD && (0, fD.reloadBloxd)(cJ(ZD.gameNameWithVariation, ZD.lobbyName, ZD.review, JD))
            })), BJ()
          })) : "discordLogin" === JD ? ((0, ID.e)(), (0, pD.navigateToHomePage)()) : CD(-1))
        }), fJ), () => {
          LJ = !0
        }
      }), [hD, FD.search, FD.pathname, OD]), (0, xD.useEffect)((() => {
        const DD = "inGame" === MD && (0, ZD.j)();
        aD.disableFullscreen && (0, CD.h)() ? (0, CD.m)() : aD.disableFullscreen || !(0, CD.i)() || DD || (0, CD.q)({
          automatic: !0
        })
      }), [MD, aD]), (0, xD.useEffect)((() => {
        "inGame" === MD && CJ()
      }), [MD, aD]), (0, xD.useEffect)((() => {
        if ("inGame" !== MD) return;
        const DD = (0, GJ.v)(CJ),
          JD = (0, LD.j)("appManagerUpdated|isTouchScreen", CJ),
          FD = ((0, GJ.q)() && qJ(), (0, GJ.v)((DD => {
            DD && qJ()
          })));
        return () => {
          DD(), JD(), FD()
        }
      }), [MD]);
      const XD = function(DD) {
          const JD = (0, sD.l)(DD),
            [FD, kD] = (0, xD.useState)(0),
            [UD, uD] = (0, xD.useState)(!1);
          (0, dD.f)("gameJoined", (() => {
            (0, sD.l)(sD.e.get("gameState")) && (kD((DD => DD + 1)), uD(!0))
          })), (0, xD.useEffect)((() => {
            JD || uD(!1)
          }), [JD]);
          const pD = "inGame" === DD;
          return {
            mounted: pD || JD && UD,
            shown: pD,
            key: FD
          }
        }(MD),
        wD = function() {
          const [, DD] = (0, xD.useState)(0);
          return (0, xD.useEffect)((() => {
            if (void 0 !== UD.JoinWaitPrewarm) return;
            let JD = !0;
            return UD.inGameUiLibrariesPromise.then((() => {
              JD && DD((DD => DD + 1))
            }), (() => {})), () => {
              JD = !1
            }
          }), []), UD.JoinWaitPrewarm
        }();
      return (0, PD.jsxs)(PD.Fragment, {
        children: [(0, sD.l)(MD) && void 0 !== wD && (0, PD.jsx)(wD, {}), XD.mounted && (0, PD.jsx)(UD.InGameUi, {
          shown: XD.shown
        }, XD.key)]
      })
    }
  },
  12279: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => rD,
      e: () => GD
    });
    var kD = FD(708),
      sD = FD(870),
      UD = FD(734),
      xD = FD(1299),
      dD = FD(409),
      uD = FD(2711),
      pD = FD(3109),
      zD = FD(1927),
      jD = FD(1748),
      tD = FD(1393),
      eD = FD(12274),
      yD = FD(1942),
      hD = FD(1968);

    function rD(DD, JD) {
      const FD = !0 === JD.debugResult.gameRefused,
        UD = FD || JD.code === kD.g.REQUEST_TO_MATCHMAKING ? (0, eD.p)(JD.message) : null;
      if (null !== UD) return fD(DD, DD((0, eD.s)(UD)), DD(eD.r[UD])), !0;
      if (FD) return async function(DD) {
        const {
          gameNameWithVariation: JD,
          lobbyName: FD,
          shownLobbyName: kD
        } = uD.gameBridge.latest("connectedGame"), sD = "classic" === JD && (0, dD.z)(FD) ? kD : await (0, pD.g)(DD, JD, FD);
        return "" !== sD ? DD("general:cantJoinGame", {
          game: sD
        }) : DD("general:cantJoinThisGame")
      }(DD).then((FD => {
        fD(DD, FD, JD.message)
      })), !0;
      const {
        joinFailure: xD
      } = JD.debugResult, zD = "refused" === (null === xD || void 0 === xD ? void 0 : xD.at) ? xD.code : null;
      return zD === sD.d.reviewLobbyEmpty.code ? (fD(DD, DD("general:cantJoinThisGame"), sD.d.reviewLobbyEmpty.text), !0) : zD === sD.d.schematicNotPublished.code ? (async function(DD, JD) {
        const FD = BD(),
          kD = await SD(FD);
        if (null === kD || kD.gamePublished || !await async function(DD) {
            const JD = await tD.userContextManager.getCurrentUserContext();
            return !JD.playerHasRank("developer") || JD.getPlayerName() === DD.owner.name
          }(kD)) return void fD(DD, DD("general:cantJoinThisGame"), JD);
        await LD(DD, "rocket-launch", DD("studio:gameNotPublishedTitle", {
          game: kD.name
        }), DD("studio:publishInStudio"), FD)
      }(DD, JD.message), !0) : (zD === sD.d.schematicBanned.code || zD === sD.d.customGameTakenDown.code) && (SD(BD()).then((JD => {
        GD(DD, JD)
      })), !0)
    }

    function GD(DD, JD) {
      !0 !== (null === JD || void 0 === JD ? void 0 : JD.takenDown) ? fD(DD, DD("general:cantJoinThisGame"), sD.d.customGameTakenDown.text) : LD(DD, "lock", DD("studio:gameTakenDownTitle", {
        game: JD.name
      }), DD("studio:viewInStudio"), JD.schematicId)
    }

    function BD() {
      return (0, UD.y)(uD.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function LD(DD, JD, FD, kD, sD) {
      !0 === await jD.NotificationProvider.showPromptPopup({
        icon: JD,
        title: FD,
        confirmText: kD,
        cancelText: DD("general:cancel")
      }).getResult() && (0, yD.navigatePreserveSearch)((0, hD.s)((0, xD.b)(sD), "manage"))
    }
    async function SD(DD) {
      try {
        return await zD.b.getGame(await tD.userContextManager.getCurrentUserContext(), DD, !0)
      } catch (JD) {
        return (0, zD.e)(JD) || console.error(`Failed to get game ${DD}`, JD), null
      }
    }

    function fD(DD, JD, FD) {
      jD.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: JD,
        subtitle: FD,
        confirmText: DD("general:ok"),
        cancelText: ""
      })
    }
  },
  12284: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => hD,
      i: () => yD,
      k: () => eD,
      l: () => tD
    });
    const kD = {
      reason: "matchNotKept"
    };
    const sD = "replays/m/",
      UD = "A-Za-z0-9_",
      xD = new RegExp(`^${sD.replace(/\//g,"\\/")}\\d{8}\\/[${UD}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var dD = FD(708),
      uD = FD(1927),
      pD = FD(121),
      zD = FD(1393),
      jD = FD(12289);

    function tD() {
      const DD = pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM);
      return null === DD ? null : (pD.currentUrl.removeSearchParam(pD.MATCH_REPLAY_PARAM), function(DD) {
        return "string" === typeof DD && xD.test(DD)
      }(DD) ? DD : null)
    }

    function eD() {
      return pD.currentUrl.getSearchParam(pD.MATCH_REPLAY_PARAM)
    }

    function yD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eD();
      if (null === JD) return DD;
      const FD = new URL(DD, window.location.origin);
      return FD.searchParams.set(pD.MATCH_REPLAY_PARAM, JD), FD.pathname + FD.search + FD.hash
    }
    async function hD(DD) {
      (0, jD.i)(jD.e.matchDownloading);
      try {
        return {
          bytes: await uD.b.getMatchReplay(await zD.userContextManager.getCurrentUserContext(), DD),
          source: {
            fileName: DD.slice(DD.lastIndexOf("/") + 1)
          }
        }
      } catch (FD) {
        const DD = FD instanceof dD.c && 435 === FD.httpCode && ("object" === typeof(JD = FD.responseBody) && null !== JD && JD.reason === kD.reason) ? jD.e.matchNotKept : jD.e.matchDownloadFailed;
        throw new Error(DD.text, {
          cause: FD
        })
      } finally {
        (0, jD.g)(jD.e.matchDownloading)
      }
      var JD
    }
  },
  12289: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => pD,
      i: () => zD,
      m: () => uD
    });
    var kD = FD(22);
    const sD = 1500,
      UD = 1e3,
      xD = {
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
      dD = new Set(Object.values(xD).filter((DD => "Error" === DD.type)).map((DD => DD.text)));

    function uD(DD) {
      return DD instanceof Error && dD.has(DD.message) ? DD.message : void 0
    }

    function pD(DD) {
      kD.h.zj("hideBottomMessage", DD.text)
    }

    function zD(DD) {
      var JD;
      const FD = null !== (JD = DD.timeoutMs) && void 0 !== JD ? JD : "Error" === DD.type ? sD : UD;
      kD.h.zj("showBottomMessage", {
        message: DD.text,
        timeoutLength: FD,
        type: DD.type
      })
    }
  },
  12321: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => uD,
      e: () => xD,
      i: () => dD,
      k: () => UD
    });
    let kD = Promise.resolve(),
      sD = !1;

    function UD(DD) {
      kD = DD, sD = !1;
      const JD = () => {
        kD === DD && (sD = !1)
      };
      DD.then(JD, JD)
    }

    function xD() {
      return kD
    }

    function dD() {
      sD = !0
    }

    function uD() {
      return sD
    }
  },
  12274: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => UD,
      d: () => uD,
      h: () => xD,
      l: () => zD,
      p: () => jD,
      r: () => eD,
      s: () => tD
    });
    var kD = FD(870),
      sD = FD(6837);

    function UD(DD) {
      return xD(DD) === kD.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function xD(DD) {
      return "object" === typeof DD && null !== DD ? DD.code : void 0
    }
    const dD = new Set([kD.d.failedConnectionArgs.code, kD.d.failedConnectionArgs2.code, kD.d.failedConnectionArgs4.code, kD.d.failedConnectionArgs5.code]);

    function uD(DD) {
      return "refused" === (null === DD || void 0 === DD ? void 0 : DD.at) && dD.has(DD.code)
    }
    let pD = 0;

    function zD() {
      return pD++, 1 === pD ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function jD(DD) {
      var JD;
      return null !== (JD = Object.keys(sD.c).find((JD => sD.c[JD] === DD))) && void 0 !== JD ? JD : null
    }

    function tD(DD) {
      return "notWhitelisted" === DD ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const eD = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12324: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD
    });
    var kD = FD(18),
      sD = FD(1119),
      UD = FD(105);

    function xD() {
      const DD = kD.e.get("clientEscMenuOptions");
      return kD.e.get("isTouchScreen") || (0, UD.isMobile)() ? (0, sD.u)(DD) : DD.mouseSensitivity
    }
  },
  12268: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => pD,
      f: () => uD
    });
    var kD = FD(424);

    function sD(DD) {
      if (!DD.startsWith("{")) return DD;
      let JD;
      try {
        JD = JSON.parse(DD)
      } catch {
        return DD
      }
      return function(DD) {
        if (null === (0, kD.Yd)(DD)) return !1;
        const {
          params: JD
        } = DD;
        return void 0 === JD || "object" === typeof JD && null !== JD && Object.values(JD).every((DD => "string" === typeof DD))
      }(JD) ? JD : DD
    }
    var UD = FD(1447),
      xD = FD(1495);

    function dD(DD) {
      return (0, UD.B)(xD.g.get().getCurrentLanguageCode(), DD.translationKey, DD.params)
    }

    function uD(DD) {
      const JD = sD(DD);
      return "string" === typeof JD ? JD : dD(JD)
    }

    function pD(DD) {
      const JD = sD(DD);
      return "string" === typeof JD ? JD : dD({
        translationKey: "moderation:kicked",
        params: {
          reason: dD(JD)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);