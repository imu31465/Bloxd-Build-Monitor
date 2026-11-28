export const id = 131;
export const ids = [131, 186];
export const modules = {
  10234: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => IZ
    });
    var eJ = cJ(1623),
      sJ = cJ(16),
      nJ = cJ(5479),
      WJ = cJ(45),
      PJ = cJ(1532);
    var xJ = cJ(2085),
      FJ = cJ(1610),
      iJ = cJ(1427),
      hJ = cJ(1201),
      SJ = cJ(10239),
      RJ = cJ(10243),
      CJ = cJ(5399),
      tJ = cJ(150),
      gJ = cJ(1140),
      pJ = cJ(18),
      qJ = cJ(1273),
      jJ = cJ(1880),
      IJ = cJ(80),
      wJ = cJ(1377),
      LJ = cJ(1515),
      AJ = cJ(5329),
      bJ = cJ(5119),
      EJ = cJ(5070),
      HJ = cJ(4538),
      aJ = cJ(3376),
      vJ = cJ(1389),
      zJ = cJ(829),
      QJ = cJ(1250),
      VJ = cJ(1084),
      GJ = cJ(1247),
      kJ = cJ(4599),
      dJ = cJ(4468),
      MJ = cJ(1433),
      YJ = cJ(1400),
      uJ = cJ(5992),
      OJ = cJ(10258),
      KJ = cJ(4171),
      lJ = cJ(1317);

    function NJ(JJ) {
      let {
        onApply: ZJ,
        onSkip: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)();
      return (0, WJ.useEffect)((() => {
        KJ.g.skipPlayWait()
      }), []), (0, lJ.jsx)(MJ.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, lJ.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [eJ("customTexturePack:downloadPrompt"), (0, lJ.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: eJ("customTexturePack:authorWarning")
          }), (0, lJ.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: eJ("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: ZJ
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: cJ
        }
      })
    }
    async function yJ() {
      let JJ = !1;
      const ZJ = iJ.NotificationProvider.showCustomPopup({
        body: ZJ => (0, lJ.jsx)(NJ, {
          onApply: () => {
            JJ = !0, ZJ()
          },
          onSkip: ZJ
        }),
        disableExitButton: !0,
        disablePressBackgroundToClose: !0
      });
      return await ZJ.getResult(), JJ
    }
    let DJ = {
      wanted: !1
    };
    let BJ = null;

    function rJ(JJ) {
      JJ.setGamePackConfirm(yJ), BJ = JJ
    }
    var mJ = cJ(4824),
      fJ = cJ(1591),
      XJ = cJ(31),
      UJ = cJ(4549);

    function TJ(JJ) {
      let {
        schematicId: ZJ,
        texturePackKey: cJ,
        onClose: eJ
      } = JJ;
      const [sJ, nJ] = (0, WJ.useState)("prompt"), [PJ, xJ] = (0, WJ.useState)(null), FJ = (0, mJ.b)();

      function iJ() {
        eJ()
      }
      return "prompt" === sJ ? (0, lJ.jsx)(NJ, {
        onApply: async function() {
          nJ("downloading");
          try {
            const JJ = await async function(JJ, ZJ) {
              const cJ = await (0, uJ.e)(ZJ);
              if (cJ) return {
                pack: cJ,
                key: ZJ
              };
              const eJ = await gJ.userContextManager.getCurrentUserContext(),
                sJ = (await fJ.b.getGame(eJ, JJ, !0)).customTexturePackKey;
              if (!sJ) return null;
              const nJ = await (0, uJ.e)(sJ);
              if (!nJ) throw new Error("The texture pack could not be found");
              return {
                pack: nJ,
                key: sJ
              }
            }(ZJ, cJ);
            if (!FJ.current) return;
            if (!JJ) return void eJ();
            if ((0, kJ.k)(JJ.pack)) return void nJ("refused");
            const sJ = dJ.e.toJson(),
              WJ = dJ.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (dJ.e.setFromJson(JJ.pack, "customGame"), await dJ.e.saveTemporaryTexturePack(JJ.key), FJ.current) return void(0, jJ.reloadBloxd)();
            dJ.e.setFromJson(sJ, WJ), await (0, UJ.n)(XJ.h)
          } catch (JJ) {
            xJ(JJ instanceof Error ? JJ.message : String(JJ)), nJ("error")
          }
        },
        onSkip: iJ
      }) : "downloading" === sJ ? (0, lJ.jsx)(MJ.i, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, lJ.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, lJ.jsx)(YJ.d, {
            showFace: !0
          })
        })
      }) : "error" === sJ ? (0, lJ.jsx)(MJ.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: PJ,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: iJ
        }
      }) : "refused" === sJ ? (0, lJ.jsx)(MJ.i, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: iJ
        }
      }) : null
    }
    var oJ = cJ(10269),
      JZ = cJ(5061),
      ZZ = cJ(1929),
      cZ = cJ(10266),
      eZ = cJ(1911),
      sZ = cJ(10275),
      nZ = cJ(2310),
      WZ = cJ(10280);
    var PZ = cJ(5542),
      xZ = cJ(10289),
      FZ = cJ(1332),
      iZ = cJ(1877),
      hZ = cJ(676),
      SZ = cJ(10291),
      RZ = cJ(770),
      CZ = cJ(1777);

    function tZ() {
      const JJ = sJ.d.get("clientEscMenuOptions");
      xJ.gameBridge.send("setLookSensitivity", sJ.d.get("isTouchScreen") ? (0, RZ.s)(JJ) : JJ.mouseSensitivity)
    }
    const gZ = 45e3;

    function pZ(JJ) {
      if (null === JJ || void 0 === JJ || !JJ.isError()) return !1;
      const ZJ = JJ.asError();
      return ZJ.code === tJ.j.REQUEST_TO_MATCHMAKING && !(0, iZ.c)(ZJ.debugResult.error)
    }

    function qZ(JJ) {
      return !0 === (null === JJ || void 0 === JJ ? void 0 : JJ.isError()) && !0 === JJ.asError().debugResult.serverWaitEnded
    }
    async function jZ(JJ, ZJ, cJ, eJ) {
      const WJ = (0, PZ.L)(ZJ);
      async function PJ(JJ, ZJ, cJ, PJ) {
        if (PJ.aborted) return null;
        null === sJ.d.get("gameEntrySource") && (0, sJ.m)("directPlayUrl"), hZ.E && (0, OJ.loadWasmPlay)().catch((() => {})), sJ.d.set({
          gameState: "findingLobby"
        }), pJ.j.ph("loadingScreenState", "loadingPage:findingLobby");
        const FJ = await gJ.userContextManager.getCurrentUserContext();
        xJ.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: ZJ,
          discordContext: JJ instanceof QJ.f ? JJ.getSerialisableParams() : null
        });
        const iJ = KJ.g.playInputAt();
        (0, ZZ.f)(null !== iJ && void 0 !== iJ ? iJ : performance.now()), eJ.fromTap = null !== iJ, eJ.mark("phase_join_started");
        const hJ = await async function(JJ, ZJ, cJ, eJ, sJ, WJ, PJ) {
          try {
            await (0, CZ.f)(nJ.reqLibsLoadedPromise, gZ, "Required libraries timed out")
          } catch (xJ) {
            const JJ = xJ instanceof CZ.d ? `Required libraries still loading after ${gZ/1e3} s: ${(0,nJ.requiredLibsPending)().join(", ")}` : xJ.toString();
            return qJ.b.errorWithCode(JJ, tJ.j.LOAD_REQUIRED_LIBS, {
              error: xJ,
              severity: "medium"
            })
          }
          return pJ.j.ph("matchmakeAndPlayStepCompleted", {
            step: tJ.j.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), PJ.mark("phase_libs"), (0, nJ.matchmakeAndPlayMaybeUnloaded)(JJ, ZJ, cJ, eJ, sJ, WJ, PJ)
        }(JJ, ZJ, cJ, FJ, PJ, WJ, eJ), SJ = hJ.isError() ? hJ.asError() : null;
        if (PJ.aborted) return SJ && (0, sZ.f)(hJ), xJ.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== SJ && void 0 !== SJ && SJ.debugResult.QJ) return console.log("Join cancelled:", SJ.message), null;
        if (SJ) return hJ;
        const {
          gameNameWithVariation: RJ,
          lobbyName: CJ
        } = hJ.getValue();
        return tZ(), (0, FZ.N)().setGameViewShown(!0), FJ.recordJoin(RJ, CJ), (0, wJ.N)(), hJ
      }
      return WJ && (0, sJ.m)("updateRejoin"), (0, nZ.i)((async sJ => {
        eJ.mark("phase_prepared");
        try {
          var nJ;
          let eJ = JJ,
            xJ = await PJ(eJ, ZJ, cJ, sJ);
          for (let JJ = 0; WJ && JJ < PZ.k; JJ++) {
            if (qZ(xJ)) {
              if ("string" !== typeof eJ || !(0, GJ.G)(eJ)) break;
              JJ = PZ.k - 1, (0, xZ.g)(sJ)
            }
            if (!pZ(xJ) || !await (0, PZ.O)((0, PZ.x)(JJ), sJ)) break;
            eJ = (0, PZ.y)(eJ, JJ + 1, "string" === typeof eJ && (0, GJ.G)(eJ)), xJ = await PJ(eJ, ZJ, cJ, sJ)
          }
          return null !== (nJ = xJ) && void 0 !== nJ && nJ.isError() && (0, sZ.f)(xJ), xJ
        } catch (FJ) {
          if ((0, eZ.reportClientError)("matchmake_failed", FJ, "unexpected"), xJ.gameBridge.send("leaveGame", {
              reloadPath: sJ.aborted ? null : "/"
            }), sJ.aborted) return null;
          throw FJ
        }
      }), (async JJ => {
        var cJ;
        if (WJ) return;
        const eJ = (0, wJ.F)();
        null !== eJ && (await eJ, JJ.aborted) || (null !== (cJ = zJ.d[ZJ]) && void 0 !== cJ && cJ.playAdBeforeMatchmaking ? (KJ.g.skipPlayWait(), await new Promise((JJ => {
          (0, wJ.eb)((() => {
            JJ(!0)
          }), "video_start")
        }))) : (0, wJ.eb)((() => {}), "video_start"))
      }))
    }

    function IZ() {
      const {
        t: JJ
      } = (0, hJ.y)(), ZJ = (0, FJ.useNavigatePreserveSearch)(), cJ = (0, eJ.q)(), QJ = (0, eJ.y)(), kJ = (0, WJ.useRef)({
        t: JJ,
        navigate: ZJ
      });
      kJ.current = {
        t: JJ,
        navigate: ZJ
      };
      const MJ = (0, WJ.useRef)("");
      MJ.current = cJ.pathname + cJ.search;
      const {
        gameState: YJ,
        clientEscMenuOptions: uJ
      } = (0, sJ.n)(["gameState", "clientEscMenuOptions"]), KJ = (0, WJ.useRef)(null), NJ = (0, WJ.useRef)(!1), yJ = (0, WJ.useRef)(!1), [mJ, XJ] = (0, WJ.useState)(0);
      var UJ;
      (0, PJ.f)(FZ.d, (() => {
        yJ.current = !0, XJ((JJ => JJ + 1))
      })), (0, WJ.useEffect)((() => () => {
        pJ.j.ph("leftPlayPage")
      }), []), (0, nZ.j)(), (0, nZ.n)(), UJ = hZ.E, (0, WJ.useEffect)((() => {
        if (!UJ) return;
        let JJ = !0;
        return (0, OJ.loadWasmPlay)().then((ZJ => {
          JJ && rJ(ZJ)
        })).catch((() => {})), () => {
          var ZJ;
          JJ = !1, DJ.wanted = !1, null === (ZJ = BJ) || void 0 === ZJ || ZJ.setGamePackConfirm(null), BJ = null
        }
      }), [UJ]), (0, WJ.useEffect)((() => {
        var JJ, ZJ, eJ;
        (0, nJ.needGameClientNow)();
        const WJ = yJ.current;
        yJ.current = !1;
        const {
          t: PJ,
          navigate: hJ
        } = kJ.current, LJ = (0, oJ.d)(QJ, cJ.search);
        if (QJ.lobbyName && !new URLSearchParams(cJ.search).has("lobby")) return void hJ((0, vJ.c)(LJ.gameNameWithVariation, LJ.lobbyName), {
          replace: !0
        });
        let YJ = Promise.resolve({
          shouldMatchmake: !0
        });
        const uJ = new AbortController;
        if ("/play/discord-custom-lobby" === cJ.pathname) {
          const JJ = sJ.d.get("discordContext");
          if (!JJ) return void hJ("/");
          YJ = CJ.c.setupDiscordLobby(JJ, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: JJ
          }))).catch((ZJ => (console.error("Failed to setup discord lobby", ZJ), {
            shouldMatchmake: !1,
            discordContext: JJ
          })))
        } else if (!LJ.gameNameWithVariation || !(0, GJ.F)(LJ.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${LJ.gameNameWithVariation}`), void hJ(-1);
        const BJ = KJ.current;
        if (!WJ && null !== BJ && LJ.gameNameWithVariation === BJ.gameNameWithVariation && LJ.lobbyName === BJ.lobbyName) return;
        if (xJ.gameBridge.latest("connectedGame").replay) return void(0, nZ.f)(null);
        if ("releaseCountdown" === (null === (JJ = (0, aJ.j)(LJ.gameNameWithVariation)) || void 0 === JJ ? void 0 : JJ.type)) return console.error(`Game hasn't been released yet: ${LJ.gameNameWithVariation}`), void hJ(-1);
        const mJ = NJ.current;
        NJ.current = !1, (0, wJ.I)(), sJ.d.set({
          gameState: "loadingScreen"
        });
        const XJ = function() {
            DJ.wanted = !1;
            const JJ = {
              wanted: !0
            };
            return DJ = JJ, () => JJ.wanted
          }(),
          UJ = new cZ.b,
          ZZ = LJ.gameNameWithVariation,
          eZ = void 0 !== ZZ && (0, VJ.k)(ZZ);
        let sZ = Promise.resolve();
        if (ZZ && (hZ.E || eZ)) {
          const JJ = hZ.E ? Promise.all([(0, OJ.loadWasmPlay)(), gJ.userContextManager.getCurrentUserContext()]).then((JJ => {
            let [ZJ, cJ] = JJ;
            if (UJ.mark("phase_pack_begin"), XJ()) return rJ(ZJ), ZJ.packForGame(ZZ, cJ, XJ)
          })) : async function(JJ, ZJ) {
            await dJ.e.indexedDbValuesAreLoaded();
            const cJ = await gJ.userContextManager.getCurrentUserContext(),
              eJ = (0, VJ.q)(JJ);
            let sJ;
            try {
              sJ = await fJ.b.getGame(cJ, eJ, !0)
            } catch (xJ) {
              return void console.error("Failed to get game", xJ)
            }
            if (null !== ZJ && void 0 !== ZJ && ZJ.aborted) return;
            const nJ = sJ.customTexturePackKey;
            if (!nJ) return void(dJ.e.isUsingTemporaryTexturePack() && ((0, jJ.reloadBloxd)(), await new Promise((() => {}))));
            if (dJ.e.isUsingTemporaryTexturePack() && dJ.e.getTemporaryTexturePackSource() === nJ) return;
            const WJ = iJ.NotificationProvider.showCustomPopup({
                body: JJ => (0, lJ.jsx)(TJ, {
                  schematicId: eJ,
                  texturePackKey: nJ,
                  onClose: JJ
                }),
                disableExitButton: !0,
                disablePressBackgroundToClose: !0
              }),
              PJ = () => {
                WJ.tearDownNotification()
              };
            null === ZJ || void 0 === ZJ || ZJ.addEventListener("abort", PJ, {
              once: !0
            }), await WJ.getResult(), null === ZJ || void 0 === ZJ || ZJ.removeEventListener("abort", PJ)
          }(ZZ, uJ.signal), ZJ = JJ.catch((JJ => {
            console.error("Failed to check for custom texture pack", JJ)
          })).then((() => {
            UJ.mark("phase_pack")
          }));
          sZ = ZJ;
          const cJ = hZ.E && !eZ ? (0, OJ.loadWasmPlay)().catch((() => {})) : ZJ,
            eJ = YJ;
          YJ = cJ.then((() => eJ))
        }
        hZ.E && (0, SZ.f)(sZ);
        const PZ = {
          wasm: hZ.E,
          game: LJ.gameNameWithVariation,
          custom: eZ,
          lobbyName: null !== (ZJ = LJ.lobbyName) && void 0 !== ZJ ? ZJ : null,
          direct: null !== LJ.directJoinVmUrl && void 0 !== LJ.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === cJ.pathname,
          adBeforeMatchmaking: void 0 !== ZZ && !0 === (null === (eJ = zJ.d[ZZ]) || void 0 === eJ ? void 0 : eJ.playAdBeforeMatchmaking),
          afterAnother: null !== KJ.current || (0, nZ.c)()
        };
        (0, WZ.e)(null);
        const xZ = !(FZ = PZ).wasm || void 0 === FZ.game || FZ.custom || FZ.direct || FZ.discord || FZ.adBeforeMatchmaking || FZ.afterAnother ? null : () => {
          ! function(JJ, ZJ, cJ) {
            (0, WZ.e)({
              key: (0, WZ.c)(JJ, ZJ),
              settled: Promise.all([nJ.matchmakingLibrariesPromise, gJ.userContextManager.getCurrentUserContext()]).then((eJ => {
                let [sJ, nJ] = eJ;
                if (void 0 === sJ.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return cJ.mark("phase_ahead_sent"), sJ.matchmakeForAhead(JJ, ZJ, nJ).then((JJ => (cJ.mark("phase_ahead_answered", JJ.at), JJ)))
              })).catch((JJ => ({
                result: qJ.b.errorWithCode(String(JJ), tJ.j.REQUEST_TO_MATCHMAKING, {
                  error: JJ,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(PZ.lobbyName, PZ.game, UJ)
        };
        var FZ;
        const RZ = null !== KJ.current;
        KJ.current = null, (0, nZ.f)(null);
        const tZ = () => {
          mJ ? (0, FJ.navigateToHomePage)() : (NJ.current = RZ, hJ(-1))
        };
        let gZ = !1;
        const pZ = cJ.pathname + cJ.search,
          qZ = () => !gZ && MJ.current === pZ;
        return (0, WZ.b)(YJ, xZ, (JJ => {
          let {
            shouldMatchmake: ZJ,
            discordContext: cJ
          } = JJ;
          qZ() && (UJ.mark("phase_gate"), ZJ ? jZ(null !== cJ && void 0 !== cJ ? cJ : LJ.lobbyName, cJ ? "classic" : LJ.gameNameWithVariation, LJ.directJoinVmUrl, UJ).then((JJ => {
            if (null !== JJ && qZ())
              if (JJ.isError()) {
                var ZJ, cJ;
                const eJ = JJ.asError(),
                  nJ = null !== (ZJ = eJ.debugResult.severity) && void 0 !== ZJ ? ZJ : "high";
                if (pJ.j.ph("joinFailed", {
                    step: null !== (cJ = eJ.code) && void 0 !== cJ ? cJ : null,
                    severity: nJ
                  }), (0, iZ.c)(eJ.debugResult.error)) return void iZ.g.reload();
                if (eJ.code === tJ.j.SHADER_PACK) return void(0, JZ.d)(eJ.message, hJ);
                const WJ = sJ.d.get("gameEntrySource"),
                  FJ = eJ.code === tJ.j.INITIALISE_WEBGL ? (0, bJ.d)() : null,
                  {
                    error: CJ
                  } = eJ.debugResult;
                let gJ;
                if ((0, RJ.c)(PJ, eJ)) gJ = Promise.resolve(!1);
                else if (null !== FJ) gJ = (0, bJ.j)(FJ);
                else if (CJ instanceof HJ.q) gJ = (0, EJ.g)(CJ);
                else {
                  let JJ;
                  switch (nJ) {
                    case "low":
                      JJ = "face-diagonal-mouth";
                      break;
                    case "medium":
                      JJ = "face-worried";
                      break;
                    case "high":
                      JJ = "face-dizzy"
                  }
                  const ZJ = CJ instanceof CZ.d;
                  let cJ = (0, SJ.f)(eJ.message);
                  ZJ ? cJ = PJ("general:gameFilesStalled") : eJ.debugResult.gameServerUnreachable && (cJ = PJ((0, IJ.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  gJ = iJ.NotificationProvider.showPromptPopup({
                    icon: JJ,
                    title: tJ.A[eJ.code],
                    subtitle: (0, lJ.jsxs)(lJ.Fragment, {
                      children: [cJ, CJ instanceof Error && !ZJ && (0, lJ.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, lJ.jsx)(AJ.d, {
                          errorString: CJ.stack
                        })
                      })]
                    }),
                    confirmText: PJ("general:tryAgain"),
                    cancelText: PJ("general:cancel")
                  }).getResult().then((JJ => !0 === JJ))
                }
                gJ.then((JJ => {
                  if (JJ) {
                    (0, sJ.m)(WJ);
                    const JJ = (0, vJ.c)(LJ.gameNameWithVariation, LJ.lobbyName);
                    "low" === nJ ? hJ(JJ) : (0, jJ.reloadBloxd)(JJ)
                  }
                })), xJ.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), tZ()
              } else {
                const {
                  gameNameWithVariation: ZJ,
                  lobbyName: cJ
                } = JJ.getValue();
                KJ.current = {
                  gameNameWithVariation: ZJ,
                  lobbyName: cJ
                };
                const eJ = (0, vJ.c)(ZJ, cJ);
                hJ(eJ, {
                  replace: !0
                })
              }
          })).catch((JJ => {
            if (!qZ()) return;
            pJ.j.ph("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            iJ.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, lJ.jsxs)(lJ.Fragment, {
                children: [PJ("homePage:pleaseCopyError"), (0, lJ.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, lJ.jsx)(AJ.d, {
                    errorString: JJ.stack
                  })
                })]
              }),
              confirmText: PJ("general:tryAgain"),
              cancelText: PJ("general:cancel")
            }).getResult().then((JJ => {
              !0 === JJ && (0, jJ.reloadBloxd)((0, vJ.c)(LJ.gameNameWithVariation, LJ.lobbyName))
            })), tZ()
          })) : hJ(-1))
        }), qZ), () => {
          gZ = !0, uJ.abort()
        }
      }), [QJ, cJ.search, cJ.pathname, mJ]), (0, WJ.useEffect)((() => {
        uJ.disableFullscreen && (0, LJ.e)() ? (0, LJ.i)() : !uJ.disableFullscreen && (0, LJ.h)() && (0, LJ.r)({
          automatic: !0
        })
      }), [YJ, uJ]), (0, WJ.useEffect)((() => {
        "inGame" === YJ && tZ()
      }), [YJ, uJ]), (0, WJ.useEffect)((() => {
        "inGame" !== YJ && sJ.d.set({
          openInGameMenuName: null
        })
      }), [YJ]);
      const ZZ = function(JJ) {
        const ZJ = (0, sJ.j)(JJ),
          [cJ, eJ] = (0, WJ.useState)(0),
          [nJ, xJ] = (0, WJ.useState)(!1);
        (0, PJ.f)("gameJoined", (() => {
          (0, sJ.j)(sJ.d.get("gameState")) && (eJ((JJ => JJ + 1)), xJ(!0))
        })), (0, WJ.useEffect)((() => {
          ZJ || xJ(!1)
        }), [ZJ]);
        const FJ = "inGame" === JJ;
        return {
          mounted: FJ || ZJ && nJ,
          shown: FJ,
          key: cJ
        }
      }(YJ);
      return (0, lJ.jsx)(lJ.Fragment, {
        children: ZZ.mounted && (0, lJ.jsx)(nJ.InGameUi, {
          shown: ZZ.shown
        }, ZZ.key)
      })
    }
  },
  5992: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => sJ
    });
    var eJ = cJ(1215);
    async function sJ(JJ) {
      const ZJ = await fetch(`${eJ.clientSideServerUrls.s3Url}/${JJ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ZJ.status || 403 === ZJ.status) return null;
      if (!ZJ.ok) throw new Error(`Failed to download the texture pack (${ZJ.status})`);
      return await ZJ.json()
    }
  },
  10243: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => gJ,
      f: () => pJ
    });
    var eJ = cJ(150),
      sJ = cJ(186),
      nJ = cJ(1084),
      WJ = cJ(1091),
      PJ = cJ(1247),
      xJ = cJ(2085),
      FJ = cJ(3376),
      iJ = cJ(1591),
      hJ = cJ(1427),
      SJ = cJ(1140),
      RJ = cJ(10250),
      CJ = cJ(1610),
      tJ = cJ(1637);

    function gJ(JJ, ZJ) {
      const cJ = !0 === ZJ.debugResult.gameRefused,
        nJ = cJ || ZJ.code === eJ.j.REQUEST_TO_MATCHMAKING ? (0, RJ.f)(ZJ.message) : null;
      if (null !== nJ) return wJ(JJ, JJ((0, RJ.k)(nJ)), JJ(RJ.h[nJ])), !0;
      if (cJ) return async function(JJ) {
        const {
          gameNameWithVariation: ZJ,
          lobbyName: cJ,
          shownLobbyName: eJ
        } = xJ.gameBridge.latest("connectedGame"), sJ = "classic" === ZJ && (0, PJ.C)(cJ) ? eJ : await (0, FJ.i)(JJ, ZJ, cJ);
        return "" !== sJ ? JJ("general:cantJoinGame", {
          game: sJ
        }) : JJ("general:cantJoinThisGame")
      }(JJ).then((cJ => {
        wJ(JJ, cJ, ZJ.message)
      })), !0;
      const {
        joinFailure: WJ
      } = ZJ.debugResult, iJ = "refused" === (null === WJ || void 0 === WJ ? void 0 : WJ.at) ? WJ.code : null;
      return iJ === sJ.e.schematicNotPublished.code ? (async function(JJ, ZJ) {
        const cJ = qJ(),
          eJ = await IJ(cJ);
        if (null === eJ || eJ.gamePublished) return void wJ(JJ, JJ("general:cantJoinThisGame"), ZJ);
        await jJ(JJ, "rocket-launch", JJ("studio:gameNotPublishedTitle", {
          game: eJ.name
        }), JJ("studio:publishInStudio"), cJ)
      }(JJ, ZJ.message), !0) : (iJ === sJ.e.schematicBanned.code || iJ === sJ.e.customGameTakenDown.code) && (IJ(qJ()).then((ZJ => {
        pJ(JJ, ZJ)
      })), !0)
    }

    function pJ(JJ, ZJ) {
      !0 !== (null === ZJ || void 0 === ZJ ? void 0 : ZJ.takenDown) ? wJ(JJ, JJ("general:cantJoinThisGame"), sJ.e.customGameTakenDown.text) : jJ(JJ, "lock", JJ("studio:gameTakenDownTitle", {
        game: ZJ.name
      }), JJ("studio:viewInStudio"), ZJ.schematicId)
    }

    function qJ() {
      return (0, nJ.q)(xJ.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function jJ(JJ, ZJ, cJ, eJ, sJ) {
      !0 === await hJ.NotificationProvider.showPromptPopup({
        icon: ZJ,
        title: cJ,
        confirmText: eJ,
        cancelText: JJ("general:cancel")
      }).getResult() && (0, CJ.navigatePreserveSearch)((0, tJ.q)((0, WJ.d)(sJ), "manage"))
    }
    async function IJ(JJ) {
      try {
        return await iJ.b.getGame(await SJ.userContextManager.getCurrentUserContext(), JJ, !0)
      } catch (ZJ) {
        return (0, iJ.f)(ZJ) || console.error(`Failed to get game ${JJ}`, ZJ), null
      }
    }

    function wJ(JJ, ZJ, cJ) {
      hJ.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ZJ,
        subtitle: cJ,
        confirmText: JJ("general:ok"),
        cancelText: ""
      })
    }
  },
  10269: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => WJ
    });
    var eJ = cJ(1389),
      sJ = cJ(1247),
      nJ = cJ(640);

    function WJ(JJ) {
      return JJ = function(JJ, ZJ) {
        var cJ;
        const eJ = new URLSearchParams(ZJ),
          sJ = eJ.get("lobby"),
          nJ = eJ.get("vm"),
          WJ = null !== (cJ = sJ) && void 0 !== cJ ? cJ : JJ.lobbyName,
          PJ = null !== nJ && void 0 !== nJ ? nJ : JJ.directJoinVmUrl;
        if (WJ === JJ.lobbyName && PJ === JJ.directJoinVmUrl) return JJ;
        return {
          ...JJ,
          lobbyName: WJ,
          directJoinVmUrl: PJ
        }
      }(JJ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), JJ = function(JJ) {
        if ((0, nJ.G)(JJ.directJoinVmUrl)) return JJ;
        const ZJ = (0, sJ.V)(JJ.directJoinVmUrl);
        null === ZJ && (JJ.directJoinVmUrl = void 0);
        return JJ
      }(JJ = function(JJ) {
        if ((0, nJ.G)(JJ.gameNameWithVariation)) return JJ;
        return JJ.gameNameWithVariation = (0, eJ.j)(JJ.gameNameWithVariation), JJ
      }(JJ))
    }
  },
  10266: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => sJ,
      e: () => WJ
    });
    var eJ = cJ(171);
    class sJ {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(JJ) || this.marks.set(JJ, ZJ)
      }
      marked() {
        return eJ.M.flatMap((JJ => {
          var ZJ;
          const cJ = null !== (ZJ = this.marks.get(JJ)) && void 0 !== ZJ ? ZJ : nJ.marks.get(JJ);
          return void 0 === cJ ? [] : [
            [JJ, cJ]
          ]
        }))
      }
    }
    const nJ = new sJ;

    function WJ(JJ) {
      nJ.mark(JJ)
    }
  },
  10291: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => nJ,
      f: () => sJ
    });
    let eJ = Promise.resolve();

    function sJ(JJ) {
      eJ = JJ
    }

    function nJ() {
      return eJ
    }
  },
  10280: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => PJ,
      c: () => sJ,
      e: () => nJ,
      g: () => WJ
    });
    let eJ = null;

    function sJ(JJ, ZJ) {
      return `${ZJ}\n${null!==JJ&&void 0!==JJ?JJ:""}`
    }

    function nJ(JJ) {
      eJ = JJ
    }

    function WJ(JJ) {
      const ZJ = eJ;
      return eJ = null, null !== ZJ && ZJ.key === JJ ? ZJ.settled : null
    }

    function PJ(JJ, ZJ, cJ, eJ) {
      let sJ = !1;
      const nJ = () => {
        null !== ZJ && !sJ && eJ() && (sJ = !0, ZJ())
      };
      null !== ZJ && setTimeout(nJ, 0), JJ.then((JJ => {
        nJ(), cJ(JJ)
      }))
    }
  },
  10258: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      importClientLoad: () => hJ,
      loadWasmPlay: () => CJ,
      loadWasmPlayAhead: () => tJ,
      loadWasmPreviews: () => gJ
    });
    var eJ = cJ(4468),
      sJ = cJ(3260),
      nJ = cJ(2315),
      WJ = cJ(5469),
      PJ = cJ(4847),
      xJ = cJ(5487),
      FJ = cJ(10266);
    let iJ = null;

    function hJ() {
      return Promise.all([cJ.e(91), cJ.e(105), cJ.e(241), cJ.e(158), cJ.e(245), cJ.e(161), cJ.e(256), cJ.e(71)]).then((() => cJ(42647)))
    }

    function SJ() {
      return Promise.all([cJ.e(88), cJ.e(91), cJ.e(105), cJ.e(241), cJ.e(158), cJ.e(245), cJ.e(223), cJ.e(161), cJ.e(251), cJ.e(243), cJ.e(103), cJ.e(247), cJ.e(256), cJ.e(76)]).then((() => cJ(42841)))
    }

    function RJ() {
      Promise.all([cJ.e(85), cJ.e(89), cJ.e(86), cJ.e(87), cJ.e(88), cJ.e(105), cJ.e(102), cJ.e(307), cJ.e(127), cJ.e(281), cJ.e(255), cJ.e(247), cJ.e(55)]).then((() => cJ(42981))).catch((() => {}))
    }

    function CJ() {
      return WJ.e.cancelDownloadForJoin(), (0, PJ.c)(), (0, sJ.d)(), (0, xJ.f)(), (0, nJ.j)(), RJ(), hJ().then((JJ => {
        let {
          startJoinLoad: ZJ
        } = JJ;
        ZJ()
      }), (() => {})), iJ ??= SJ().then((JJ => ((0, FJ.e)("phase_chunk"), JJ.startWasmPlay(), (0, FJ.e)("phase_start"), JJ.followPageUiPack((JJ => {
        eJ.e.showGamePack(JJ)
      })), JJ)), (JJ => {
        throw iJ = null, JJ
      })), iJ
    }

    function tJ() {
      return RJ(), cJ.e(132).then((() => cJ(43023))).catch((() => {})), SJ().then((() => {
        (0, FJ.e)("phase_chunk")
      }))
    }

    function gJ() {
      return SJ().then((JJ => {
        JJ.startWasmPreviews(), JJ.prefetchWasmPreviews()
      }))
    }
  },
  10275: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      c: () => FJ,
      f: () => iJ
    });
    var eJ = cJ(150),
      sJ = cJ(1911),
      nJ = cJ(4538),
      WJ = cJ(5064),
      PJ = cJ(1877);
    const xJ = new WeakSet;

    function FJ(JJ) {
      return !0 !== JJ.QJ && !(0, PJ.c)(JJ.error)
    }

    function iJ(JJ) {
      const ZJ = JJ.asError(),
        {
          debugResult: cJ
        } = ZJ;
      if (xJ.has(cJ) || !FJ(cJ)) return;
      xJ.add(cJ), console.log("Failed to join lobby:", ZJ.message);
      const PJ = "timedOut" === cJ.gameServerUnreachable;
      (0, sJ.reportClientError)("matchmake_failed", ZJ.message, PJ ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : eJ.j[ZJ.code]);
      const {
        error: iJ
      } = cJ;
      if (iJ instanceof nJ.q && "default" !== iJ.packSource) {
        const JJ = (0, WJ.h)("js", "game" === iJ.packSource ? "game" : "page", (0, WJ.j)(iJ));
        (0, sJ.reportClientError)("texture_pack", iJ, JJ)
      }
    }
  },
  10250: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => nJ,
      c: () => WJ,
      f: () => PJ,
      h: () => FJ,
      k: () => xJ
    });
    var eJ = cJ(186),
      sJ = cJ(5438);

    function nJ(JJ) {
      return WJ(JJ) === eJ.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WJ(JJ) {
      return "object" === typeof JJ && null !== JJ ? JJ.code : void 0
    }

    function PJ(JJ) {
      var ZJ;
      return null !== (ZJ = Object.keys(sJ.e).find((ZJ => sJ.e[ZJ] === JJ))) && void 0 !== ZJ ? ZJ : null
    }

    function xJ(JJ) {
      return "notWhitelisted" === JJ ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const FJ = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10239: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => FJ,
      f: () => xJ
    });
    var eJ = cJ(378);

    function sJ(JJ) {
      if (!JJ.startsWith("{")) return JJ;
      let ZJ;
      try {
        ZJ = JSON.parse(JJ)
      } catch {
        return JJ
      }
      return function(JJ) {
        if (null === (0, eJ.Ze)(JJ)) return !1;
        const {
          params: ZJ
        } = JJ;
        return void 0 === ZJ || "object" === typeof ZJ && null !== ZJ && Object.values(ZJ).every((JJ => "string" === typeof JJ))
      }(ZJ) ? ZJ : JJ
    }
    var nJ = cJ(1201),
      WJ = cJ(1278);

    function PJ(JJ) {
      return (0, nJ.t)(WJ.d.get().getCurrentLanguageCode(), JJ.translationKey, JJ.params)
    }

    function xJ(JJ) {
      const ZJ = sJ(JJ);
      return "string" === typeof ZJ ? ZJ : PJ(ZJ)
    }

    function FJ(JJ) {
      const ZJ = sJ(JJ);
      return "string" === typeof ZJ ? ZJ : PJ({
        translationKey: "moderation:kicked",
        params: {
          reason: PJ(ZJ)
        }
      })
    }
  },
  10289: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => WJ,
      g: () => nJ,
      k: () => PJ
    });
    var eJ = cJ(1273);
    const sJ = new WeakSet;

    function nJ(JJ) {
      sJ.add(JJ)
    }
    class WJ {
      constructor(JJ, ZJ) {
        this.joinSignal = JJ, this.onWaiting = ZJ, this.deadline = null, this.waits = 0, sJ.has(JJ) && (this.deadline = performance.now())
      }
      async waitToAskAgain(JJ) {
        if (this.joinSignal.aborted) return "left";
        const ZJ = function(JJ, ZJ) {
            let cJ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const eJ = Math.min(Math.max(JJ * 2 ** ZJ, 2e3), 15e3);
            return Math.round(eJ * (.75 + .5 * cJ()))
          }(JJ, this.waits),
          cJ = performance.now();
        return this.deadline ??= cJ + 18e4, cJ + ZJ > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
          function(JJ, ZJ) {
            if (ZJ.aborted) return Promise.resolve(!1);
            return new Promise((cJ => {
              const eJ = () => {
                  clearTimeout(sJ), cJ(!1)
                },
                sJ = setTimeout((() => {
                  ZJ.removeEventListener("abort", eJ), cJ(!0)
                }), JJ);
              ZJ.addEventListener("abort", eJ, {
                once: !0
              })
            }))
          }(ZJ, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.waits > 0 && this.onWaiting(!1)
      }
    }
    async function PJ(JJ, ZJ, cJ) {
      let sJ = JJ;
      for (;;) {
        if (!sJ.result.isError()) return cJ.placed(), sJ;
        const JJ = sJ.result.asError(),
          {
            retryAfterMs: nJ,
            ...WJ
          } = JJ.debugResult;
        if (void 0 === nJ) return sJ;
        const PJ = await cJ.waitToAskAgain(nJ);
        if ("left" === PJ) return null;
        if ("over" === PJ) {
          return {
            result: eJ.b.errorWithCode(JJ.message, JJ.code, {
              ...WJ,
              serverWaitEnded: !0
            }),
            at: sJ.at
          }
        }
        sJ = await ZJ()
      }
    }
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);