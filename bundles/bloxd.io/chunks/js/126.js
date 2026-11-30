export const id = 126;
export const ids = [126, 185];
export const modules = {
  10313: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => TD
    });
    var oC = lC(1767),
      aC = lC(22),
      PC = lC(5722),
      AC = lC(81),
      KC = lC(1692);
    var LC = lC(2215),
      vC = lC(1763),
      bC = lC(1607),
      cC = lC(1312),
      hC = lC(10321),
      kC = lC(10327),
      QC = lC(5641),
      rC = lC(191),
      yC = lC(1237),
      iC = lC(29),
      XC = lC(1378),
      RC = lC(2004),
      EC = lC(125),
      xC = lC(1523),
      nC = lC(1676),
      wC = lC(4930),
      uC = lC(5582),
      jC = lC(5369),
      SC = lC(5300),
      BC = lC(4696),
      sC = lC(3466),
      ZC = lC(1557),
      UC = lC(10337),
      TC = lC(907),
      dC = lC(1361),
      MC = lC(1180),
      IC = lC(5318),
      eC = lC(1355),
      qC = lC(4755),
      tC = lC(4595),
      FC = lC(1615),
      JC = lC(1572),
      OC = lC(6143),
      VC = lC(10349),
      HC = lC(4282),
      WC = lC(1431);

    function mC(CC) {
      let {
        onApply: DC,
        onSkip: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)();
      return (0, AC.useEffect)((() => {
        HC.f.skipPlayWait()
      }), []), (0, WC.jsx)(FC.h, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, WC.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [oC("customTexturePack:downloadPrompt"), (0, WC.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: oC("customTexturePack:authorWarning")
          }), (0, WC.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: oC("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: DC
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: lC
        }
      })
    }
    async function fC() {
      let CC = !1;
      const DC = bC.NotificationProvider.showCustomPopup({
        body: DC => (0, WC.jsx)(mC, {
          onApply: () => {
            CC = !0, DC()
          },
          onSkip: DC
        }),
        disableExitButton: !0,
        disablePressBackgroundToClose: !0
      });
      return await DC.getResult(), CC
    }
    let GC = {
      wanted: !1
    };
    let gC = null;

    function zC(CC) {
      CC.setGamePackConfirm(fC), gC = CC
    }
    var YC = lC(5021),
      NC = lC(1750),
      pC = lC(46),
      CD = lC(4711);

    function DD(CC) {
      let {
        schematicId: DC,
        texturePackKey: lC,
        onClose: oC
      } = CC;
      const [aC, PC] = (0, AC.useState)("prompt"), [KC, LC] = (0, AC.useState)(null), vC = (0, YC.c)();

      function bC() {
        oC()
      }
      return "prompt" === aC ? (0, WC.jsx)(mC, {
        onApply: async function() {
          PC("downloading");
          try {
            const CC = await async function(CC, DC) {
              const lC = await (0, OC.b)(DC);
              if (lC) return {
                pack: lC,
                key: DC
              };
              const oC = await yC.userContextManager.getCurrentUserContext(),
                aC = (await NC.e.getGame(oC, CC, !0)).customTexturePackKey;
              if (!aC) return null;
              const PC = await (0, OC.b)(aC);
              if (!PC) throw new Error("The texture pack could not be found");
              return {
                pack: PC,
                key: aC
              }
            }(DC, lC);
            if (!vC.current) return;
            if (!CC) return void oC();
            if ((0, qC.l)(CC.pack)) return void PC("refused");
            const aC = tC.e.toJson(),
              AC = tC.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (tC.e.setFromJson(CC.pack, "customGame"), await tC.e.saveTemporaryTexturePack(CC.key), vC.current) return void(0, RC.reloadBloxd)();
            tC.e.setFromJson(aC, AC), await (0, CD.q)(pC.h)
          } catch (CC) {
            LC(CC instanceof Error ? CC.message : String(CC)), PC("error")
          }
        },
        onSkip: bC
      }) : "downloading" === aC ? (0, WC.jsx)(FC.h, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, WC.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, WC.jsx)(JC.e, {
            showFace: !0
          })
        })
      }) : "error" === aC ? (0, WC.jsx)(FC.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: KC,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: bC
        }
      }) : "refused" === aC ? (0, WC.jsx)(FC.h, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: bC
        }
      }) : null
    }
    var lD = lC(10357),
      oD = lC(5285),
      aD = lC(2058),
      PD = lC(10352),
      AD = lC(2033),
      KD = lC(10365),
      LD = lC(2458),
      vD = lC(10371),
      bD = lC(5005);
    class cD extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var hD = lC(5786),
      kD = lC(10379),
      QD = lC(1450),
      rD = lC(2002),
      yD = lC(728),
      iD = lC(10385),
      XD = lC(839),
      RD = lC(1744),
      ED = lC(853),
      xD = lC(2516),
      nD = lC(305);

    function wD() {
      !(0, nD.g)("portrait_fov_v1") && (0, ED.i)() && ((0, nD.j)("portrait_fov_v1"), (0, xD.e)("portrait_fov_v1", "portrait_fov.start"), (0, RD.flushClientAnalyticsEvents)())
    }
    var uD = lC(1907);

    function jD(CC, DC) {
      let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, UC.i)();
      return (0, UC.g)((0, ZC.e)(CC, DC), lC)
    }

    function SD() {
      const CC = aC.e.get("clientEscMenuOptions");
      LC.gameBridge.send("setLookSensitivity", aC.e.get("isTouchScreen") ? (0, XD.D)(CC) : CC.mouseSensitivity)
    }
    const BD = 45e3;

    function sD(CC) {
      if (null === CC || void 0 === CC || !CC.isError()) return !1;
      const DC = CC.asError();
      return DC.code === rC.k.REQUEST_TO_MATCHMAKING && !(0, rD.d)(DC.debugResult.error)
    }

    function ZD(CC) {
      return !0 === (null === CC || void 0 === CC ? void 0 : CC.isError()) && !0 === CC.asError().debugResult.serverWaitEnded
    }
    async function UD(CC, DC, lC, oC) {
      const AC = (0, hD.H)(DC);
      async function KC(CC, DC, lC, KC) {
        if (KC.aborted) return null;
        null === aC.e.get("gameEntrySource") && (0, aC.k)("directPlayUrl"), yD.I && (0, VC.loadWasmPlay)().catch((() => {})), aC.e.set({
          gameState: "findingLobby"
        }), iC.h.zb("loadingScreenState", "loadingPage:findingLobby");
        const vC = await yC.userContextManager.getCurrentUserContext();
        LC.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: DC,
          discordContext: CC instanceof dC.i ? CC.getSerialisableParams() : null
        });
        const bC = HC.f.playInputAt();
        (0, aD.f)(null !== bC && void 0 !== bC ? bC : performance.now()), oC.fromTap = null !== bC, oC.mark("phase_join_started");
        const cC = await async function(CC, DC, lC, oC, aC, AC, KC) {
          try {
            await (0, uD.j)(PC.reqLibsLoadedPromise, BD, "Required libraries timed out")
          } catch (LC) {
            const CC = LC instanceof uD.f ? `Required libraries still loading after ${BD/1e3} s: ${(0,PC.requiredLibsPending)().join(", ")}` : LC.toString();
            return XC.d.errorWithCode(CC, rC.k.LOAD_REQUIRED_LIBS, {
              error: LC,
              severity: "medium"
            })
          }
          return iC.h.zb("matchmakeAndPlayStepCompleted", {
            step: rC.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), KC.mark("phase_libs"), (0, PC.matchmakeAndPlayMaybeUnloaded)(CC, DC, lC, oC, aC, AC, KC)
        }(CC, DC, lC, vC, KC, AC, oC), hC = cC.isError() ? cC.asError() : null;
        if (KC.aborted) return hC && (0, KD.e)(cC), LC.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== hC && void 0 !== hC && hC.debugResult.NC) return console.log("Join cancelled:", hC.message), null;
        if (hC) return cC;
        const {
          gameNameWithVariation: kC,
          lobbyName: QC
        } = cC.getValue();
        return SD(), (0, QD.U)().setGameViewShown(!0), vC.recordJoin(kC, QC), (0, IC.e)(kC), (0, xC.P)(), cC
      }
      return AC && (0, aC.k)("updateRejoin"), (0, LD.i)((async aC => {
        oC.mark("phase_prepared");
        try {
          var PC;
          let oC = CC,
            LC = await KC(oC, DC, lC, aC);
          for (let CC = 0; AC && CC < hD.j; CC++) {
            if (ZD(LC)) {
              if ("string" !== typeof oC || !(0, eC.E)(oC)) break;
              CC = hD.j - 1, (0, kD.g)(aC)
            }
            if (!sD(LC) || !await (0, hD.L)((0, hD.q)(CC), aC)) break;
            oC = (0, hD.s)(oC, CC + 1, "string" === typeof oC && (0, eC.E)(oC)), LC = await KC(oC, DC, lC, aC)
          }
          return null !== (PC = LC) && void 0 !== PC && PC.isError() && (0, KD.e)(LC), LC
        } catch (vC) {
          if ((0, AD.reportClientError)("matchmake_failed", vC, "unexpected"), LC.gameBridge.send("leaveGame", {
              reloadPath: aC.aborted ? null : "/"
            }), aC.aborted) return null;
          throw vC
        }
      }), (async CC => {
        var lC;
        if (AC) return;
        const oC = (0, xC.G)();
        null !== oC && (await oC, CC.aborted) || (null !== (lC = TC.d[DC]) && void 0 !== lC && lC.playAdBeforeMatchmaking ? (HC.f.skipPlayWait(), await new Promise((CC => {
          (0, xC.cb)((() => {
            CC(!0)
          }), "video_start")
        }))) : (0, xC.cb)((() => {}), "video_start"))
      }))
    }

    function TD() {
      const {
        t: CC
      } = (0, cC.E)(), DC = (0, vC.useNavigatePreserveSearch)(), lC = (0, oC.r)(), ZC = (0, oC.z)(), dC = (0, AC.useRef)({
        t: CC,
        navigate: DC
      });
      dC.current = {
        t: CC,
        navigate: DC
      };
      const IC = (0, AC.useRef)("");
      IC.current = lC.pathname + lC.search;
      const {
        gameState: qC,
        clientEscMenuOptions: FC
      } = (0, aC.n)(["gameState", "clientEscMenuOptions"]), JC = (0, AC.useRef)(null), OC = (0, AC.useRef)(!1), mC = (0, AC.useRef)(!1), [fC, YC] = (0, AC.useState)(0);
      var pC;
      (0, KC.h)(QD.d, (() => {
        mC.current = !0, YC((CC => CC + 1))
      })), (0, AC.useEffect)((() => () => {
        iC.h.zb("leftPlayPage")
      }), []), (0, LD.j)(), (0, LD.n)(), pC = yD.I, (0, AC.useEffect)((() => {
        if (!pC) return;
        let CC = !0;
        return (0, VC.loadWasmPlay)().then((DC => {
          CC && zC(DC)
        })).catch((() => {})), () => {
          var DC;
          CC = !1, GC.wanted = !1, null === (DC = gC) || void 0 === DC || DC.setGamePackConfirm(null), gC = null
        }
      }), [pC]), (0, AC.useEffect)((() => {
        var CC, DC, oC;
        (0, PC.needGameClientNow)();
        const AC = mC.current;
        mC.current = !1;
        const {
          t: KC,
          navigate: cC
        } = dC.current, nC = (0, lD.c)(ZC, lC.search);
        if (ZC.lobbyName && !new URLSearchParams(lC.search).has("lobby")) return void cC(jD(nC.gameNameWithVariation, nC.lobbyName), {
          replace: !0
        });
        let wC = Promise.resolve({
          shouldMatchmake: !0
        });
        const qC = new AbortController;
        if ("/play/discord-custom-lobby" === lC.pathname) {
          const CC = aC.e.get("discordContext");
          if (!CC) return void cC("/");
          wC = QC.b.setupDiscordLobby(CC, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: CC
          }))).catch((DC => (console.error("Failed to setup discord lobby", DC), {
            shouldMatchmake: !1,
            discordContext: CC
          })))
        } else if (!nC.gameNameWithVariation || !(0, eC.B)(nC.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${nC.gameNameWithVariation}`), void cC(-1);
        const FC = JC.current;
        if (!AC && null !== FC && nC.gameNameWithVariation === FC.gameNameWithVariation && nC.lobbyName === FC.lobbyName) return;
        if (LC.gameBridge.latest("connectedGame").replay) return void(0, LD.f)(null);
        if ("releaseCountdown" === (null === (CC = (0, sC.h)(nC.gameNameWithVariation)) || void 0 === CC ? void 0 : CC.type)) return console.error(`Game hasn't been released yet: ${nC.gameNameWithVariation}`), void cC(-1);
        const fC = OC.current;
        OC.current = !1, (0, xC.J)(), aC.e.set({
          gameState: "loadingScreen"
        });
        const gC = function() {
            GC.wanted = !1;
            const CC = {
              wanted: !0
            };
            return GC = CC, () => CC.wanted
          }(),
          YC = new PD.e,
          pC = nC.gameNameWithVariation,
          CD = void 0 !== pC && (0, MC.l)(pC);
        let AD = Promise.resolve();
        if (pC && (yD.I || CD)) {
          const CC = yD.I ? Promise.all([(0, VC.loadWasmPlay)(), yC.userContextManager.getCurrentUserContext()]).then((CC => {
            let [DC, lC] = CC;
            if (YC.mark("phase_pack_begin"), gC()) return zC(DC), DC.packForGame(pC, lC, gC)
          })) : async function(CC, DC) {
            await tC.e.indexedDbValuesAreLoaded();
            const lC = await yC.userContextManager.getCurrentUserContext(),
              oC = (0, MC.n)(CC);
            let aC;
            try {
              aC = await NC.e.getGame(lC, oC, !0)
            } catch (LC) {
              return void console.error("Failed to get game", LC)
            }
            if (null !== DC && void 0 !== DC && DC.aborted) return;
            const PC = aC.customTexturePackKey;
            if (!PC) return void(tC.e.isUsingTemporaryTexturePack() && ((0, RC.reloadBloxd)(), await new Promise((() => {}))));
            if (tC.e.isUsingTemporaryTexturePack() && tC.e.getTemporaryTexturePackSource() === PC) return;
            const AC = bC.NotificationProvider.showCustomPopup({
                body: CC => (0, WC.jsx)(DD, {
                  schematicId: oC,
                  texturePackKey: PC,
                  onClose: CC
                }),
                disableExitButton: !0,
                disablePressBackgroundToClose: !0
              }),
              KC = () => {
                AC.tearDownNotification()
              };
            null === DC || void 0 === DC || DC.addEventListener("abort", KC, {
              once: !0
            }), await AC.getResult(), null === DC || void 0 === DC || DC.removeEventListener("abort", KC)
          }(pC, qC.signal), DC = CC.catch((CC => {
            console.error("Failed to check for custom texture pack", CC)
          })).then((() => {
            YC.mark("phase_pack")
          }));
          AD = DC;
          const lC = yD.I && !CD ? (0, VC.loadWasmPlay)().catch((() => {})) : DC,
            oC = wC;
          wC = lC.then((() => oC))
        }
        yD.I && (0, iD.f)(AD);
        const KD = {
          wasm: yD.I,
          game: nC.gameNameWithVariation,
          custom: CD,
          lobbyName: null !== (DC = nC.lobbyName) && void 0 !== DC ? DC : null,
          direct: null !== nC.directJoinVmUrl && void 0 !== nC.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === lC.pathname,
          adBeforeMatchmaking: void 0 !== pC && !0 === (null === (oC = TC.d[pC]) || void 0 === oC ? void 0 : oC.playAdBeforeMatchmaking),
          afterAnother: null !== JC.current || (0, LD.b)()
        };
        (0, vD.k)(null), (0, bD.c)();
        const hD = !(kD = KD).wasm || void 0 === kD.game || kD.custom || kD.direct || kD.discord || kD.adBeforeMatchmaking || kD.afterAnother ? null : () => {
          (0, aD.c)(function() {
            var CC;
            return null !== (CC = HC.f.playInputAt()) && void 0 !== CC ? CC : performance.now()
          }()),
          function(CC, DC, lC, oC) {
            const aC = (0, vD.i)();
            PC.matchmakingLibrariesPromise.then((CC => {
              var lC;
              null === (lC = CC.loadGameAheadOfCode) || void 0 === lC || lC.call(CC, DC, oC)
            })).catch((() => {})), (0, vD.k)({
              key: (0, vD.g)(CC, DC),
              settled: Promise.all([PC.matchmakingLibrariesPromise, yC.userContextManager.getCurrentUserContext()]).then((oC => {
                let [PC, AC] = oC;
                if ((0, vD.i)() !== aC) throw new cD;
                if (void 0 === PC.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return lC.mark("phase_ahead_sent"), PC.matchmakeForAhead(CC, DC, AC).then((CC => (lC.mark("phase_ahead_answered", CC.at), CC)))
              })).catch((CC => ({
                result: CC instanceof cD ? XC.d.errorWithCode(CC.message, rC.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  NC: !0
                }) : XC.d.errorWithCode(String(CC), rC.k.REQUEST_TO_MATCHMAKING, {
                  error: CC,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(KD.lobbyName, KD.game, YC, xD)
        };
        var kD;
        const QD = null !== JC.current;
        JC.current = null, (0, LD.f)(null);
        const XD = () => {
          fC ? (0, vC.navigateToHomePage)() : (OC.current = QD, cC(-1))
        };
        let RD = !1;
        const ED = lC.pathname + lC.search,
          xD = () => !RD && IC.current === ED;
        return (0, vD.c)(wC, hD, (CC => {
          let {
            shouldMatchmake: DC,
            discordContext: lC
          } = CC;
          xD() && (YC.mark("phase_gate"), DC ? UD(null !== lC && void 0 !== lC ? lC : nC.lobbyName, lC ? "classic" : nC.gameNameWithVariation, nC.directJoinVmUrl, YC).then((CC => {
            if (null !== CC && xD())
              if (CC.isError()) {
                var DC, lC;
                const oC = CC.asError(),
                  PC = null !== (DC = oC.debugResult.severity) && void 0 !== DC ? DC : "high";
                if (iC.h.zb("joinFailed", {
                    step: null !== (lC = oC.code) && void 0 !== lC ? lC : null,
                    severity: PC
                  }), (0, rD.d)(oC.debugResult.error)) return void rD.h.reload();
                if (oC.code === rC.k.SHADER_PACK) return void(0, oD.b)(oC.message, cC);
                const AC = aC.e.get("gameEntrySource"),
                  vC = (0, UC.i)(),
                  QC = oC.code === rC.k.INITIALISE_WEBGL ? (0, jC.d)() : null,
                  {
                    error: yC
                  } = oC.debugResult;
                let XC;
                if ((0, kC.d)(KC, oC)) XC = Promise.resolve(!1);
                else if (null !== QC) XC = (0, jC.l)(QC);
                else if (yC instanceof BC.n) XC = (0, SC.d)(yC);
                else {
                  let CC;
                  switch (PC) {
                    case "low":
                      CC = "face-diagonal-mouth";
                      break;
                    case "medium":
                      CC = "face-worried";
                      break;
                    case "high":
                      CC = "face-dizzy"
                  }
                  const DC = yC instanceof uD.f;
                  let lC = (0, hC.d)(oC.message);
                  DC ? lC = KC("general:gameFilesStalled") : oC.debugResult.gameServerUnreachable && (lC = KC((0, EC.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  XC = bC.NotificationProvider.showPromptPopup({
                    icon: CC,
                    title: rC.B[oC.code],
                    subtitle: (0, WC.jsxs)(WC.Fragment, {
                      children: [lC, yC instanceof Error && !DC && (0, WC.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, WC.jsx)(uC.e, {
                          errorString: yC.stack
                        })
                      })]
                    }),
                    confirmText: KC("general:tryAgain"),
                    cancelText: KC("general:cancel")
                  }).getResult().then((CC => !0 === CC))
                }
                XC.then((CC => {
                  if (CC) {
                    (0, aC.k)(AC);
                    const CC = jD(nC.gameNameWithVariation, nC.lobbyName, vC);
                    "low" === PC ? cC(CC) : (0, RC.reloadBloxd)(CC)
                  }
                })), LC.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), XD()
              } else {
                const {
                  gameNameWithVariation: DC,
                  lobbyName: lC
                } = CC.getValue();
                JC.current = {
                  gameNameWithVariation: DC,
                  lobbyName: lC
                };
                const oC = jD(DC, lC);
                cC(oC, {
                  replace: !0
                })
              }
          })).catch((CC => {
            if (!xD()) return;
            iC.h.zb("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const DC = (0, UC.i)();
            bC.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, WC.jsxs)(WC.Fragment, {
                children: [KC("homePage:pleaseCopyError"), (0, WC.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, WC.jsx)(uC.e, {
                    errorString: CC.stack
                  })
                })]
              }),
              confirmText: KC("general:tryAgain"),
              cancelText: KC("general:cancel")
            }).getResult().then((CC => {
              !0 === CC && (0, RC.reloadBloxd)(jD(nC.gameNameWithVariation, nC.lobbyName, DC))
            })), XD()
          })) : cC(-1))
        }), xD), () => {
          RD = !0, qC.abort()
        }
      }), [ZC, lC.search, lC.pathname, fC]), (0, AC.useEffect)((() => {
        const CC = "inGame" === qC && (0, wC.o)();
        FC.disableFullscreen && (0, nC.h)() ? (0, nC.n)() : FC.disableFullscreen || !(0, nC.k)() || CC || (0, nC.x)({
          automatic: !0
        })
      }), [qC, FC]), (0, AC.useEffect)((() => {
        "inGame" === qC && SD()
      }), [qC, FC]), (0, AC.useEffect)((() => {
        if ("inGame" !== qC) return;
        const CC = (0, XD.G)(SD),
          DC = ((0, XD.A)() && wD(), (0, XD.G)((CC => {
            CC && wD()
          })));
        return () => {
          CC(), DC()
        }
      }), [qC]), (0, AC.useEffect)((() => {
        "inGame" !== qC && aC.e.set({
          openInGameMenuName: null
        })
      }), [qC]);
      const CD = function(CC) {
        const DC = (0, aC.g)(CC),
          [lC, oC] = (0, AC.useState)(0),
          [PC, LC] = (0, AC.useState)(!1);
        (0, KC.h)("gameJoined", (() => {
          (0, aC.g)(aC.e.get("gameState")) && (oC((CC => CC + 1)), LC(!0))
        })), (0, AC.useEffect)((() => {
          DC || LC(!1)
        }), [DC]);
        const vC = "inGame" === CC;
        return {
          mounted: vC || DC && PC,
          shown: vC,
          key: lC
        }
      }(qC);
      return (0, WC.jsx)(WC.Fragment, {
        children: CD.mounted && (0, WC.jsx)(PC.InGameUi, {
          shown: CD.shown
        }, CD.key)
      })
    }
  },
  6143: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => aC
    });
    var oC = lC(1321);
    async function aC(CC) {
      const DC = await fetch(`${oC.clientSideServerUrls.s3Url}/${CC}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === DC.status || 403 === DC.status) return null;
      if (!DC.ok) throw new Error(`Failed to download the texture pack (${DC.status})`);
      return await DC.json()
    }
  },
  10327: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => yC,
      f: () => iC
    });
    var oC = lC(191),
      aC = lC(226),
      PC = lC(1180),
      AC = lC(1194),
      KC = lC(1355),
      LC = lC(2215),
      vC = lC(3466),
      bC = lC(1750),
      cC = lC(1607),
      hC = lC(1237),
      kC = lC(10335),
      QC = lC(1763),
      rC = lC(1790);

    function yC(CC, DC) {
      const lC = !0 === DC.debugResult.gameRefused,
        PC = lC || DC.code === oC.k.REQUEST_TO_MATCHMAKING ? (0, kC.h)(DC.message) : null;
      if (null !== PC) return xC(CC, CC((0, kC.p)(PC)), CC(kC.l[PC])), !0;
      if (lC) return async function(CC) {
        const {
          gameNameWithVariation: DC,
          lobbyName: lC,
          shownLobbyName: oC
        } = LC.gameBridge.latest("connectedGame"), aC = "classic" === DC && (0, KC.z)(lC) ? oC : await (0, vC.f)(CC, DC, lC);
        return "" !== aC ? CC("general:cantJoinGame", {
          game: aC
        }) : CC("general:cantJoinThisGame")
      }(CC).then((lC => {
        xC(CC, lC, DC.message)
      })), !0;
      const {
        joinFailure: AC
      } = DC.debugResult, bC = "refused" === (null === AC || void 0 === AC ? void 0 : AC.at) ? AC.code : null;
      return bC === aC.b.schematicNotPublished.code ? (async function(CC, DC) {
        const lC = XC(),
          oC = await EC(lC);
        if (null === oC || oC.gamePublished) return void xC(CC, CC("general:cantJoinThisGame"), DC);
        await RC(CC, "rocket-launch", CC("studio:gameNotPublishedTitle", {
          game: oC.name
        }), CC("studio:publishInStudio"), lC)
      }(CC, DC.message), !0) : (bC === aC.b.schematicBanned.code || bC === aC.b.customGameTakenDown.code) && (EC(XC()).then((DC => {
        iC(CC, DC)
      })), !0)
    }

    function iC(CC, DC) {
      !0 !== (null === DC || void 0 === DC ? void 0 : DC.takenDown) ? xC(CC, CC("general:cantJoinThisGame"), aC.b.customGameTakenDown.text) : RC(CC, "lock", CC("studio:gameTakenDownTitle", {
        game: DC.name
      }), CC("studio:viewInStudio"), DC.schematicId)
    }

    function XC() {
      return (0, PC.n)(LC.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function RC(CC, DC, lC, oC, aC) {
      !0 === await cC.NotificationProvider.showPromptPopup({
        icon: DC,
        title: lC,
        confirmText: oC,
        cancelText: CC("general:cancel")
      }).getResult() && (0, QC.navigatePreserveSearch)((0, rC.r)((0, AC.d)(aC), "manage"))
    }
    async function EC(CC) {
      try {
        return await bC.e.getGame(await hC.userContextManager.getCurrentUserContext(), CC, !0)
      } catch (DC) {
        return (0, bC.i)(DC) || console.error(`Failed to get game ${CC}`, DC), null
      }
    }

    function xC(CC, DC, lC) {
      cC.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: DC,
        subtitle: lC,
        confirmText: CC("general:ok"),
        cancelText: ""
      })
    }
  },
  10357: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC
    });
    var oC = lC(1557),
      aC = lC(1355),
      PC = lC(702);

    function AC(CC) {
      return CC = function(CC, DC) {
        var lC;
        const oC = new URLSearchParams(DC),
          aC = oC.get("lobby"),
          PC = oC.get("vm"),
          AC = null !== (lC = aC) && void 0 !== lC ? lC : CC.lobbyName,
          KC = null !== PC && void 0 !== PC ? PC : CC.directJoinVmUrl;
        if (AC === CC.lobbyName && KC === CC.directJoinVmUrl) return CC;
        return {
          ...CC,
          lobbyName: AC,
          directJoinVmUrl: KC
        }
      }(CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), CC = function(CC) {
        if ((0, PC.O)(CC.directJoinVmUrl)) return CC;
        const DC = (0, aC.T)(CC.directJoinVmUrl);
        null === DC && (CC.directJoinVmUrl = void 0);
        return CC
      }(CC = function(CC) {
        if ((0, PC.O)(CC.gameNameWithVariation)) return CC;
        return CC.gameNameWithVariation = (0, oC.m)(CC.gameNameWithVariation), CC
      }(CC))
    }
  },
  10352: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => aC,
      g: () => AC
    });
    var oC = lC(216);
    class aC {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(CC) || this.marks.set(CC, DC)
      }
      marked() {
        return oC.T.flatMap((CC => {
          var DC;
          const lC = null !== (DC = this.marks.get(CC)) && void 0 !== DC ? DC : PC.marks.get(CC);
          return void 0 === lC ? [] : [
            [CC, lC]
          ]
        }))
      }
    }
    const PC = new aC;

    function AC(CC) {
      PC.mark(CC)
    }
  },
  10337: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => rC,
      g: () => QC,
      i: () => kC,
      j: () => hC
    });
    const oC = {
      reason: "matchNotKept"
    };
    const aC = "replays/m/",
      PC = "A-Za-z0-9_",
      AC = new RegExp(`^${aC.replace(/\//g,"\\/")}\\d{8}\\/[${PC}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var KC = lC(191),
      LC = lC(1750),
      vC = lC(137),
      bC = lC(1237),
      cC = lC(10340);

    function hC() {
      const CC = vC.currentUrl.getSearchParam(vC.MATCH_REPLAY_PARAM);
      return null === CC ? null : (vC.currentUrl.removeSearchParam(vC.MATCH_REPLAY_PARAM), function(CC) {
        return "string" === typeof CC && AC.test(CC)
      }(CC) ? CC : null)
    }

    function kC() {
      return vC.currentUrl.getSearchParam(vC.MATCH_REPLAY_PARAM)
    }

    function QC(CC) {
      let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kC();
      if (null === DC) return CC;
      const lC = new URL(CC, window.location.origin);
      return lC.searchParams.set(vC.MATCH_REPLAY_PARAM, DC), lC.pathname + lC.search + lC.hash
    }
    async function rC(CC) {
      (0, cC.k)(cC.d.matchDownloading);
      try {
        return {
          bytes: await LC.e.getMatchReplay(await bC.userContextManager.getCurrentUserContext(), CC),
          source: {
            fileName: CC.slice(CC.lastIndexOf("/") + 1)
          }
        }
      } catch (lC) {
        const CC = lC instanceof KC.e && 435 === lC.httpCode && ("object" === typeof(DC = lC.responseBody) && null !== DC && DC.reason === oC.reason) ? cC.d.matchNotKept : cC.d.matchDownloadFailed;
        throw new Error(CC.text, {
          cause: lC
        })
      } finally {
        (0, cC.h)(cC.d.matchDownloading)
      }
      var DC
    }
  },
  10340: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => AC,
      h: () => vC,
      k: () => bC,
      n: () => LC
    });
    var oC = lC(29);
    const aC = 1500,
      PC = 1e3,
      AC = {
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
      KC = new Set(Object.values(AC).filter((CC => "Error" === CC.type)).map((CC => CC.text)));

    function LC(CC) {
      return CC instanceof Error && KC.has(CC.message) ? CC.message : void 0
    }

    function vC(CC) {
      oC.h.zb("hideBottomMessage", CC.text)
    }

    function bC(CC) {
      var DC;
      const lC = null !== (DC = CC.timeoutMs) && void 0 !== DC ? DC : "Error" === CC.type ? aC : PC;
      oC.h.zb("showBottomMessage", {
        message: CC.text,
        timeoutLength: lC,
        type: CC.type
      })
    }
  },
  10385: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC,
      f: () => aC
    });
    let oC = Promise.resolve();

    function aC(CC) {
      oC = CC
    }

    function PC() {
      return oC
    }
  },
  10371: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      g: () => PC,
      i: () => KC,
      k: () => AC,
      l: () => LC
    });
    let oC = null,
      aC = 0;

    function PC(CC, DC) {
      return `${DC}\n${null!==CC&&void 0!==CC?CC:""}`
    }

    function AC(CC) {
      null === CC && aC++, oC = CC
    }

    function KC() {
      return aC
    }

    function LC(CC) {
      const DC = oC;
      return oC = null, null !== DC && DC.key === CC ? DC.settled : null
    }

    function vC(CC, DC, lC, oC) {
      let aC = !1;
      const PC = () => {
        null !== DC && !aC && oC() && (aC = !0, DC())
      };
      null !== DC && setTimeout(PC, 0), CC.then((CC => {
        PC(), lC(CC)
      }))
    }
  },
  10349: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      importClientLoad: () => cC,
      loadWasmPlay: () => QC,
      loadWasmPlayAhead: () => rC,
      loadWasmPreviews: () => yC
    });
    var oC = lC(4595),
      aC = lC(3237),
      PC = lC(2462),
      AC = lC(5711),
      KC = lC(5039),
      LC = lC(5731),
      vC = lC(10352);
    let bC = null;

    function cC() {
      return Promise.all([lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(254), lC.e(72)]).then((() => lC(43183)))
    }

    function hC() {
      return Promise.all([lC.e(89), lC.e(92), lC.e(106), lC.e(247), lC.e(246), lC.e(157), lC.e(154), lC.e(226), lC.e(182), lC.e(249), lC.e(104), lC.e(235), lC.e(254), lC.e(77)]).then((() => lC(43210)))
    }

    function kC() {
      Promise.all([lC.e(86), lC.e(90), lC.e(87), lC.e(88), lC.e(89), lC.e(106), lC.e(103), lC.e(313), lC.e(216), lC.e(287), lC.e(252), lC.e(235), lC.e(56)]).then((() => lC(43341))).catch((() => {}))
    }

    function QC() {
      return AC.b.cancelDownloadForJoin(), (0, KC.e)(), (0, aC.i)(), (0, LC.g)(), (0, PC.k)(), kC(), cC().then((CC => {
        let {
          startJoinLoad: DC
        } = CC;
        DC()
      }), (() => {})), bC ??= hC().then((CC => ((0, vC.g)("phase_chunk"), CC.startWasmPlay(), (0, vC.g)("phase_start"), CC.followPageUiPack((CC => {
        oC.e.showGamePack(CC)
      })), CC)), (CC => {
        throw bC = null, CC
      })), bC
    }

    function rC() {
      return kC(), lC.e(127).then((() => lC(43390))).catch((() => {})), hC().then((() => {
        (0, vC.g)("phase_chunk")
      }))
    }

    function yC() {
      return hC().then((CC => {
        CC.startWasmPreviews(), CC.prefetchWasmPreviews()
      }))
    }
  },
  10365: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => vC,
      e: () => bC
    });
    var oC = lC(191),
      aC = lC(2033),
      PC = lC(4696),
      AC = lC(5291),
      KC = lC(2002);
    const LC = new WeakSet;

    function vC(CC) {
      return !0 !== CC.NC && !(0, KC.d)(CC.error)
    }

    function bC(CC) {
      const DC = CC.asError(),
        {
          debugResult: lC
        } = DC;
      if (LC.has(lC) || !vC(lC)) return;
      LC.add(lC), console.log("Failed to join lobby:", DC.message);
      const KC = "timedOut" === lC.gameServerUnreachable;
      (0, aC.reportClientError)("matchmake_failed", DC.message, KC ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : oC.k[DC.code]);
      const {
        error: bC
      } = lC;
      if (bC instanceof PC.n && "default" !== bC.packSource) {
        const CC = (0, AC.f)("js", "game" === bC.packSource ? "game" : "page", (0, AC.g)(bC));
        (0, aC.reportClientError)("texture_pack", bC, CC)
      }
    }
  },
  10335: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => AC,
      h: () => KC,
      l: () => vC,
      p: () => LC
    });
    var oC = lC(226),
      aC = lC(5671);

    function PC(CC) {
      return AC(CC) === oC.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function AC(CC) {
      return "object" === typeof CC && null !== CC ? CC.code : void 0
    }

    function KC(CC) {
      var DC;
      return null !== (DC = Object.keys(aC.b).find((DC => aC.b[DC] === CC))) && void 0 !== DC ? DC : null
    }

    function LC(CC) {
      return "notWhitelisted" === CC ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vC = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10321: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => vC,
      d: () => LC
    });
    var oC = lC(382);

    function aC(CC) {
      if (!CC.startsWith("{")) return CC;
      let DC;
      try {
        DC = JSON.parse(CC)
      } catch {
        return CC
      }
      return function(CC) {
        if (null === (0, oC.Ge)(CC)) return !1;
        const {
          params: DC
        } = CC;
        return void 0 === DC || "object" === typeof DC && null !== DC && Object.values(DC).every((CC => "string" === typeof CC))
      }(DC) ? DC : CC
    }
    var PC = lC(1312),
      AC = lC(1386);

    function KC(CC) {
      return (0, PC.A)(AC.e.get().getCurrentLanguageCode(), CC.translationKey, CC.params)
    }

    function LC(CC) {
      const DC = aC(CC);
      return "string" === typeof DC ? DC : KC(DC)
    }

    function vC(CC) {
      const DC = aC(CC);
      return "string" === typeof DC ? DC : KC({
        translationKey: "moderation:kicked",
        params: {
          reason: KC(DC)
        }
      })
    }
  },
  10379: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => AC,
      g: () => PC,
      h: () => KC
    });
    var oC = lC(1378);
    const aC = new WeakSet;

    function PC(CC) {
      aC.add(CC)
    }
    class AC {
      constructor(CC, DC) {
        this.joinSignal = CC, this.onWaiting = DC, this.deadline = null, this.waits = 0, aC.has(CC) && (this.deadline = performance.now())
      }
      async waitToAskAgain(CC) {
        if (this.joinSignal.aborted) return "left";
        const DC = function(CC, DC) {
            let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const oC = Math.min(Math.max(CC * 2 ** DC, 2e3), 15e3);
            return Math.round(oC * (.75 + .5 * lC()))
          }(CC, this.waits),
          lC = performance.now();
        return this.deadline ??= lC + 18e4, lC + DC > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
          function(CC, DC) {
            if (DC.aborted) return Promise.resolve(!1);
            return new Promise((lC => {
              const oC = () => {
                  clearTimeout(aC), lC(!1)
                },
                aC = setTimeout((() => {
                  DC.removeEventListener("abort", oC), lC(!0)
                }), CC);
              DC.addEventListener("abort", oC, {
                once: !0
              })
            }))
          }(DC, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.waits > 0 && this.onWaiting(!1)
      }
    }
    async function KC(CC, DC, lC) {
      let aC = CC;
      for (;;) {
        if (!aC.result.isError()) return lC.placed(), aC;
        const CC = aC.result.asError(),
          {
            retryAfterMs: PC,
            ...AC
          } = CC.debugResult;
        if (void 0 === PC) return aC;
        const KC = await lC.waitToAskAgain(PC);
        if ("left" === KC) return null;
        if ("over" === KC) {
          return {
            result: oC.d.errorWithCode(CC.message, CC.code, {
              ...AC,
              serverWaitEnded: !0
            }),
            at: aC.at
          }
        }
        aC = await DC()
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);