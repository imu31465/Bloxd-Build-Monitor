export const id = 228;
export const ids = [228];
export const modules = {
  12868: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => lD
    });
    var TO = MO(2014),
      SO = MO(13),
      HO = MO(7228),
      IO = MO(63),
      uO = MO(1926);
    var kO = MO(2601),
      aO = MO(2005),
      QO = MO(1804),
      LO = MO(1489),
      gO = MO(12872),
      zO = MO(12880),
      EO = MO(12886),
      PO = MO(3053),
      xO = MO(662),
      XO = MO(1415),
      pO = MO(1487),
      wO = MO(18),
      CO = MO(1538),
      ZO = MO(2341),
      KO = MO(96),
      UO = MO(761),
      sO = MO(2895),
      AO = MO(1770),
      RO = MO(1913);
    const jO = new Set(["Escape", "Shift", "Control", "Alt", "AltGraph", "Meta", "CapsLock", "Fn", "FnLock", "NumLock", "ScrollLock", "Hyper", "Super", "Symbol", "SymbolLock"]);

    function eO(OO) {
      return !/^F\d+$/.test(OO.key) && function(OO) {
        if (jO.has(OO.key) || "Tab" === OO.key || OO.repeat || OO.isComposing || OO.ctrlKey || OO.altKey || OO.metaKey) return !1;
        const DO = OO.target;
        return !(DO instanceof Element) || !(DO instanceof HTMLInputElement || DO instanceof HTMLTextAreaElement || DO instanceof HTMLElement && DO.isContentEditable)
      }(OO)
    }
    var yO = MO(6375),
      iO = MO(6955),
      YO = MO(6788),
      WO = MO(6693),
      fO = MO(6162),
      NO = MO(3073),
      lO = MO(107),
      dO = MO(12892),
      qO = MO(111),
      hO = MO(374),
      rO = MO(685),
      cO = MO(6714),
      JO = MO(372),
      BO = MO(1989),
      mO = MO(1809),
      FO = MO(12902),
      tO = MO(5964),
      oO = MO(1386);

    function vO() {
      (0, IO.useEffect)((() => {
        tO.e.skipPlayWait()
      }), [])
    }

    function VO(OO) {
      let {
        onApply: DO,
        onSkip: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return vO(), (0, oO.jsx)(mO.h, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, oO.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [TO("customTexturePack:downloadPrompt"), (0, oO.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: TO("customTexturePack:authorWarning")
          }), (0, oO.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: TO("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: DO
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: MO
        }
      })
    }

    function bO(OO) {
      let {
        onRetry: DO,
        onSkip: MO
      } = OO;
      return vO(), (0, oO.jsx)(mO.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: DO
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: MO
        }
      })
    }
    async function GO(OO, DO) {
      let MO = !1;
      const TO = QO.NotificationProvider.showCustomPopup({
          body: DO => OO((() => {
            MO = !0, DO()
          }), DO),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        SO = () => {
          TO.tearDownNotification()
        };
      return null === DO || void 0 === DO || DO.addEventListener("abort", SO, {
        once: !0
      }), await TO.getResult(), null === DO || void 0 === DO || DO.removeEventListener("abort", SO), MO && !(null !== DO && void 0 !== DO && DO.aborted)
    }

    function nO() {
      return GO(((OO, DO) => (0, oO.jsx)(VO, {
        onApply: OO,
        onSkip: DO
      })))
    }
    nO.failed = (OO, DO) => {
      return (0, BO.f)(DO) ? Promise.resolve(!1) : GO(((OO, DO) => (0, oO.jsx)(bO, {
        onRetry: OO,
        onSkip: DO
      })), MO);
      var MO
    };
    let OD = {
      wanted: !1
    };
    let DD = null;

    function MD(OO) {
      OO.setGamePackConfirm(nO), DD = OO
    }
    var TD = MO(1158),
      SD = MO(6703),
      HD = MO(6679),
      ID = MO(2420),
      uD = MO(12909),
      kD = MO(2386),
      aD = MO(12913),
      QD = MO(2969),
      LD = MO(12921),
      gD = MO(6442);
    class zD extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var ED = MO(7298),
      PD = MO(12927),
      xD = MO(1624),
      XD = MO(2332),
      pD = MO(12935),
      wD = MO(1105),
      CD = MO(12941),
      ZD = MO(1981),
      KD = MO(1121),
      UD = MO(3300),
      sD = MO(748);

    function AD() {
      !(0, sD.e)("portrait_fov_v1") && (0, KD.l)() && ((0, sD.j)("portrait_fov_v1"), (0, UD.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, ZD.flushClientAnalyticsEvents)())
    }
    var RD = MO(1093);

    function jD(OO, DO, MO) {
      let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dO.f)();
      const SO = (0, dO.c)((0, lO.b)(OO, DO), TO);
      return void 0 === MO ? SO : (0, lO.k)(SO, MO)
    }

    function eD() {
      kO.gameBridge.send("setLookSensitivity", (0, CD.e)())
    }
    const yD = 45e3;

    function iD(OO) {
      return PO.e.setupDiscordLobby(OO, "classic").then((() => ({
        next: "matchmake",
        discordContext: OO
      }))).catch((OO => (console.error("Failed to setup discord lobby", OO), {
        next: "back"
      })))
    }

    function YD(OO) {
      switch (OO.next) {
        case "joinWithContext":
          return iD(OO.discordContext);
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

    function WD(OO) {
      if (null === OO || void 0 === OO || !OO.isError()) return !1;
      const DO = OO.asError();
      return DO.code === xO.l.REQUEST_TO_MATCHMAKING && !(0, XD.d)(DO.debugResult.error)
    }

    function fD(OO) {
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.isError()) && !0 === OO.asError().debugResult.serverWaitEnded
    }
    async function ND(OO, DO, MO, TO) {
      const IO = (0, ED.Q)(DO);
      async function uO(OO, DO, MO, uO) {
        if (uO.aborted) return null;
        null === SO.e.get("gameEntrySource") && (0, SO.l)("directPlayUrl"), (0, FO.loadWasmPlay)().catch((() => {})), SO.e.set({
          gameState: "findingLobby"
        }), wO.k.kL("loadingScreenState", "loadingPage:findingLobby");
        const aO = await XO.userContextManager.getCurrentUserContext();
        aO.markTrafficCodeWanted(), aO.playerHasRank("admin") || kO.gameBridge.send("setRequestedReview", null), kO.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: DO,
          discordContext: OO instanceof hO.e ? OO.getSerialisableParams() : null
        });
        const QO = tO.e.playInputAt();
        (0, ID.h)(null !== QO && void 0 !== QO ? QO : performance.now()), TO.fromTap = null !== QO, TO.mark("phase_join_started");
        const LO = await async function(OO, DO, MO, TO, SO, IO, uO) {
          try {
            await (0, RD.k)(HO.reqLibsLoadedPromise, yD, "Required libraries timed out")
          } catch (kO) {
            const OO = kO instanceof RD.e ? `Required libraries still loading after ${yD/1e3} s: ${(0,HO.requiredLibsPending)().join(", ")}` : kO.toString();
            return CO.d.errorWithCode(OO, xO.l.LOAD_REQUIRED_LIBS, {
              error: kO,
              severity: "medium"
            })
          }
          return wO.k.kL("matchmakeAndPlayStepCompleted", {
            step: xO.l.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), uO.mark("phase_libs"), (0, HO.matchmakeAndPlayMaybeUnloaded)(OO, DO, MO, TO, SO, IO, uO)
        }(OO, DO, MO, aO, uO, IO, TO), gO = LO.isError() ? LO.asError() : null;
        if (uO.aborted) return gO && (0, aD.e)(LO), kO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== gO && void 0 !== gO && gO.debugResult.WO) return console.log("Join cancelled:", gO.message), null;
        if (gO) return LO;
        const {
          gameNameWithVariation: zO,
          lobbyName: EO
        } = LO.getValue();
        return eD(), (0, xD.fb)().setGameViewShown(!0), aO.recordJoin(zO, EO), (0, cO.g)(zO), (0, AO._)(), LO
      }
      return IO && (0, SO.l)("updateRejoin"), (0, QD.l)((async SO => {
        TO.mark("phase_prepared");
        const HO = pO.l.waitOnCheckFromPlay();
        try {
          var aO;
          let TO = OO,
            HO = await uO(TO, DO, MO, SO);
          for (let OO = 0; IO && OO < ED.h; OO++) {
            if (fD(HO)) {
              if ("string" !== typeof TO || !(0, JO.H)(TO)) break;
              OO = ED.h - 1, (0, PD.m)(SO)
            }
            if (!WD(HO) || !await (0, ED.S)((0, ED.p)(OO), SO)) break;
            TO = (0, ED.t)(TO, OO + 1, "string" === typeof TO && (0, JO.H)(TO)), HO = await uO(TO, DO, MO, SO)
          }
          return null !== (aO = HO) && void 0 !== aO && aO.isError() && (0, aD.e)(HO), HO
        } catch (QO) {
          if ((0, kD.reportClientError)("matchmake_failed", QO, "unexpected"), kO.gameBridge.send("leaveGame", {
              reloadPath: SO.aborted ? null : "/"
            }), SO.aborted) return null;
          throw QO
        } finally {
          HO()
        }
      }), (async OO => {
        var MO;
        if (IO) return;
        const TO = (0, AO.N)();
        null !== TO && (await TO, OO.aborted) || (null !== (MO = qO.c[DO]) && void 0 !== MO && MO.playAdBeforeMatchmaking ? (tO.e.skipPlayWait(), await new Promise((OO => {
          (0, AO.mb)((() => {
            OO(!0)
          }), "video_start")
        }))) : (0, AO.mb)((() => {}), "video_start"))
      }))
    }

    function lD() {
      const {
        t: OO
      } = (0, LO.E)(), DO = (0, aO.useNavigatePreserveSearch)(), MO = (0, TO.s)(), PO = (0, TO.z)(), pO = (0, IO.useRef)({
        t: OO,
        navigate: DO
      });
      pO.current = {
        t: OO,
        navigate: DO
      };
      const jO = (0, IO.useRef)("");
      jO.current = MO.pathname + MO.search;
      const {
        gameState: lO,
        clientEscMenuOptions: hO
      } = (0, SO.n)(["gameState", "clientEscMenuOptions"]), cO = (0, IO.useRef)(null), BO = (0, IO.useRef)(!1), mO = (0, IO.useRef)(!1), [vO, VO] = (0, IO.useState)(0);
      (0, uO.f)(xD.b, (() => {
        mO.current = !0, VO((OO => OO + 1))
      })), (0, IO.useEffect)((() => () => {
        wO.k.kL("leftPlayPage")
      }), []), (0, QD.p)(), (0, QD.s)(), (0, IO.useEffect)((() => {
        let OO = !0;
        return (0, FO.loadWasmPlay)().then((DO => {
          OO && MD(DO)
        })).catch((() => {})), () => {
          var DO;
          OO = !1, OD.wanted = !1, null === (DO = DD) || void 0 === DO || DO.setGamePackConfirm(null), DD = null
        }
      }), []), (0, IO.useEffect)((() => {
        var OO, DO, TO, IO;
        const uO = mO.current;
        mO.current = !1;
        const {
          t: LO,
          navigate: RO
        } = pO.current, eO = (0, TD.n)(PO, MO.search);
        if (PO.lobbyName && !new URLSearchParams(MO.search).has("lobby")) return void RO(jD(eO.gameNameWithVariation, eO.lobbyName, eO.review), {
          replace: !0
        });
        let yO = Promise.resolve({
          next: "matchmake"
        });
        const lO = (0, TD.e)(MO.pathname, eO.lobbyName, SO.e.get("discordContext"));
        if (MO.pathname === TD.c) {
          if (null === lO) return void RO("/")
        } else if (!eO.gameNameWithVariation || !(0, JO.G)(eO.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${eO.gameNameWithVariation}`), void RO(-1);
        const hO = cO.current;
        if (!uO && null !== hO && eO.gameNameWithVariation === hO.gameNameWithVariation && eO.lobbyName === hO.lobbyName) return;
        if (kO.gameBridge.latest("connectedGame").replay) return void(0, QD.h)(null);
        if ("releaseCountdown" === (null === (OO = (0, NO.k)(eO.gameNameWithVariation)) || void 0 === OO ? void 0 : OO.type)) return console.error(`Game hasn't been released yet: ${eO.gameNameWithVariation}`), void RO(-1);
        null !== lO ? yO = iD(lO) : (0, UO.isDiscordClient)() && (0, TD.h)(eO.lobbyName) && (yO = (0, TD.j)(eO.lobbyName, {
          getActivitySdk: () => AO.bloxdSdkManager.discordActivity(),
          getUserContext: () => XO.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: SD.d
        }).then(YD, (() => ({
          next: "matchmake"
        }))));
        const vO = BO.current;
        BO.current = !1, (0, AO.U)(), kO.gameBridge.send("setRequestedReview", null !== (DO = eO.review) && void 0 !== DO ? DO : null), SO.e.set({
          gameState: "loadingScreen"
        });
        const VO = function() {
            OD.wanted = !1;
            const OO = {
              wanted: !0
            };
            return OD = OO, () => OO.wanted
          }(),
          bO = new uD.c,
          GO = eO.gameNameWithVariation,
          nO = void 0 !== GO && (0, rO.m)(GO);
        let DD = Promise.resolve();
        if (GO) {
          const OO = Promise.all([(0, FO.loadWasmPlay)(), XO.userContextManager.getCurrentUserContext()]).then((OO => {
            let [DO, MO] = OO;
            if (bO.mark("phase_pack_begin"), VO()) return (0, pD.k)(), MD(DO), DO.packForGame(GO, MO, VO)
          })).catch((OO => {
            console.error("Failed to check for custom texture pack", OO)
          })).then((() => {
            bO.mark("phase_pack")
          }));
          DD = OO;
          const DO = nO ? OO : (0, FO.loadWasmPlay)().catch((() => {})),
            MO = yO;
          yO = DO.then((() => MO))
        }(0, pD.m)(DD);
        const kD = {
          game: eO.gameNameWithVariation,
          custom: nO,
          lobbyName: null !== (TO = eO.lobbyName) && void 0 !== TO ? TO : null,
          direct: null !== eO.directJoinVmUrl && void 0 !== eO.directJoinVmUrl,
          discord: null !== lO || (0, TD.h)(eO.lobbyName),
          adBeforeMatchmaking: void 0 !== GO && !0 === (null === (IO = qO.c[GO]) || void 0 === IO ? void 0 : IO.playAdBeforeMatchmaking),
          afterAnother: null !== cO.current || (0, QD.e)()
        };
        (0, LD.g)(null), (0, gD.b)();
        const aD = void 0 === (ED = kD).game || ED.custom || ED.direct || ED.discord || ED.adBeforeMatchmaking || ED.afterAnother ? null : () => {
          (0, ID.f)(function() {
            var OO;
            return null !== (OO = tO.e.playInputAt()) && void 0 !== OO ? OO : performance.now()
          }()),
          function(OO, DO, MO, TO) {
            const SO = (0, LD.e)();
            HO.matchmakingLibrariesPromise.then((OO => {
              OO.loadGameAheadOfCode(DO, TO)
            })).catch((() => {})), (0, LD.g)({
              key: (0, LD.c)(OO, DO),
              settled: Promise.all([HO.matchmakingLibrariesPromise, XO.userContextManager.getCurrentUserContext()]).then((TO => {
                let [HO, IO] = TO;
                if ((0, LD.e)() !== SO) throw new zD;
                return MO.mark("phase_ahead_sent"), HO.matchmakeForAhead(OO, DO, IO).then((OO => (MO.markAnswer("ahead", OO), OO)))
              })).catch((OO => ({
                result: OO instanceof zD ? CO.d.errorWithCode(OO.message, xO.l.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  WO: !0
                }) : CO.d.errorWithCode(String(OO), xO.l.REQUEST_TO_MATCHMAKING, {
                  error: OO,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(kD.lobbyName, kD.game, bO, ZD)
        };
        var ED;
        const PD = null !== cO.current;
        cO.current = null, (0, QD.h)(null);
        const xD = () => {
          vO || kO.gameBridge.latest("connectedGame").review ? (0, aO.navigateToHomePage)() : (BO.current = PD, RO(-1))
        };
        let wD = !1;
        const CD = MO.pathname + MO.search,
          ZD = () => !wD && jO.current === CD;
        return (0, LD.b)(yO, aD, (OO => {
          let {
            next: DO,
            discordContext: MO
          } = OO;
          ZD() && (bO.mark("phase_gate"), "matchmake" === DO ? ND(null !== MO && void 0 !== MO ? MO : eO.lobbyName, MO ? "classic" : eO.gameNameWithVariation, eO.directJoinVmUrl, bO).then((OO => {
            if (null !== OO && ZD())
              if (OO.isError()) {
                var DO, MO;
                const TO = OO.asError(),
                  HO = null !== (DO = TO.debugResult.severity) && void 0 !== DO ? DO : "high";
                if (wO.k.kL("joinFailed", {
                    step: null !== (MO = TO.code) && void 0 !== MO ? MO : null,
                    severity: HO
                  }), (0, XD.d)(TO.debugResult.error)) return void XD.h.reload();
                if (TO.code === xO.l.SHADER_PACK) return void(0, HD.d)(TO.message, RO);
                const IO = SO.e.get("gameEntrySource"),
                  uO = (0, dO.f)(),
                  aO = TO.code === xO.l.INITIALISE_WEBGL ? (0, YO.c)() : null,
                  {
                    error: PO
                  } = TO.debugResult;
                let XO;
                if ((0, EO.d)(LO, TO)) XO = Promise.resolve(!1);
                else if (null !== aO) XO = (0, YO.h)(aO);
                else if (PO instanceof fO.n) XO = (0, WO.e)(PO);
                else {
                  let OO;
                  switch (HO) {
                    case "low":
                      OO = "face-diagonal-mouth";
                      break;
                    case "medium":
                      OO = "face-worried";
                      break;
                    case "high":
                      OO = "face-dizzy"
                  }
                  const DO = PO instanceof RD.e;
                  let MO = (0, gO.f)(TO.message);
                  DO ? MO = LO("general:gameFilesStalled") : TO.debugResult.gameServerUnreachable ? MO = LO((0, KO.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, zO.f)(TO.debugResult.joinFailure) && (MO = LO((0, zO.j)()));
                  XO = QO.NotificationProvider.showPromptPopup({
                    icon: OO,
                    title: xO.E[TO.code],
                    subtitle: (0, oO.jsxs)(oO.Fragment, {
                      children: [MO, PO instanceof Error && !DO && (0, oO.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, oO.jsx)(iO.c, {
                          errorString: PO.stack
                        })
                      })]
                    }),
                    confirmText: LO("general:tryAgain"),
                    cancelText: LO("general:cancel")
                  }).getResult().then((OO => !0 === OO))
                }
                XO.then((OO => {
                  if (OO) {
                    (0, SO.l)(IO);
                    const OO = jD(eO.gameNameWithVariation, eO.lobbyName, eO.review, uO);
                    "low" === HO ? RO(OO) : (0, ZO.reloadBloxd)(OO)
                  }
                })), kO.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), xD()
              } else {
                const {
                  gameNameWithVariation: DO,
                  lobbyName: MO
                } = OO.getValue();
                cO.current = {
                  gameNameWithVariation: DO,
                  lobbyName: MO
                };
                const TO = jD(DO, MO, eO.review);
                RO(TO, {
                  replace: !0
                })
              }
          })).catch((OO => {
            if (!ZD()) return;
            wO.k.kL("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const DO = (0, dO.f)();
            QO.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, oO.jsxs)(oO.Fragment, {
                children: [LO("homePage:pleaseCopyError"), (0, oO.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, oO.jsx)(iO.c, {
                    errorString: OO.stack
                  })
                })]
              }),
              confirmText: LO("general:tryAgain"),
              cancelText: LO("general:cancel")
            }).getResult().then((OO => {
              !0 === OO && (0, ZO.reloadBloxd)(jD(eO.gameNameWithVariation, eO.lobbyName, eO.review, DO))
            })), xD()
          })) : "discordLogin" === DO ? ((0, sO.c)(), (0, aO.navigateToHomePage)()) : RO(-1))
        }), ZD), () => {
          wD = !0
        }
      }), [PO, MO.search, MO.pathname, vO]), (0, IO.useEffect)((() => {
        const OO = "inGame" === lO && (0, yO.o)();
        hO.disableFullscreen && (0, RO.l)() ? (0, RO.n)() : hO.disableFullscreen || !(0, RO.m)() || OO || (0, RO.u)({
          automatic: !0
        })
      }), [lO, hO]), (0, IO.useEffect)((() => {
        if ("inGame" === lO && !hO.disableFullscreen && !(0, KO.isMobile)()) return function() {
          (0, RO.h)();
          const OO = () => {
              setTimeout(RO.t, 0)
            },
            DO = DO => {
              eO(DO) && OO()
            };
          return window.addEventListener("click", OO), window.addEventListener("keydown", DO), () => {
            window.removeEventListener("click", OO), window.removeEventListener("keydown", DO)
          }
        }()
      }), [lO, hO.disableFullscreen]), (0, IO.useEffect)((() => {
        "inGame" === lO && eD()
      }), [lO, hO]), (0, IO.useEffect)((() => {
        if ("inGame" !== lO) return;
        const OO = (0, wD.p)(eD),
          DO = (0, wO.o)("appManagerUpdated|isTouchScreen", eD),
          MO = ((0, wD.k)() && AD(), (0, wD.p)((OO => {
            OO && AD()
          })));
        return () => {
          OO(), DO(), MO()
        }
      }), [lO]);
      const bO = function(OO) {
          const DO = (0, SO.i)(OO),
            [MO, TO] = (0, IO.useState)(0),
            [HO, kO] = (0, IO.useState)(!1);
          (0, uO.f)("gameJoined", (() => {
            (0, SO.i)(SO.e.get("gameState")) && (TO((OO => OO + 1)), kO(!0))
          })), (0, IO.useEffect)((() => {
            DO || kO(!1)
          }), [DO]);
          const aO = "inGame" === OO;
          return {
            mounted: aO || DO && HO,
            shown: aO,
            key: MO
          }
        }(lO),
        GO = function() {
          const [, OO] = (0, IO.useState)(0);
          return (0, IO.useEffect)((() => {
            if (void 0 !== HO.JoinWaitPrewarm) return;
            let DO = !0;
            return HO.inGameUiLibrariesPromise.then((() => {
              DO && OO((OO => OO + 1))
            }), (() => {})), () => {
              DO = !1
            }
          }), []), HO.JoinWaitPrewarm
        }();
      return (0, oO.jsxs)(oO.Fragment, {
        children: [(0, SO.i)(lO) && void 0 !== GO && (0, oO.jsx)(GO, {}), bO.mounted && (0, oO.jsx)(HO.InGameUi, {
          shown: bO.shown
        }, bO.key)]
      })
    }
  },
  12886: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => xO,
      g: () => XO
    });
    var TO = MO(662),
      SO = MO(861),
      HO = MO(685),
      IO = MO(1309),
      uO = MO(372),
      kO = MO(2601),
      aO = MO(3073),
      QO = MO(1989),
      LO = MO(1804),
      gO = MO(1415),
      zO = MO(12880),
      EO = MO(2005),
      PO = MO(2028);

    function xO(OO, DO) {
      const MO = !0 === DO.debugResult.gameRefused,
        HO = MO || DO.code === TO.l.REQUEST_TO_MATCHMAKING ? (0, zO.l)(DO.message) : null;
      if (null !== HO) return ZO(OO, OO((0, zO.r)(HO)), OO(zO.p[HO])), !0;
      if (MO) return async function(OO) {
        const {
          gameNameWithVariation: DO,
          lobbyName: MO,
          shownLobbyName: TO
        } = kO.gameBridge.latest("connectedGame"), SO = "classic" === DO && (0, uO.C)(MO) ? TO : await (0, aO.i)(OO, DO, MO);
        return "" !== SO ? OO("general:cantJoinGame", {
          game: SO
        }) : OO("general:cantJoinThisGame")
      }(OO).then((MO => {
        ZO(OO, MO, DO.message)
      })), !0;
      const {
        joinFailure: IO
      } = DO.debugResult, QO = "refused" === (null === IO || void 0 === IO ? void 0 : IO.at) ? IO.code : null;
      return QO === SO.d.reviewLobbyEmpty.code ? (ZO(OO, OO("general:cantJoinThisGame"), SO.d.reviewLobbyEmpty.text), !0) : QO === SO.d.schematicNotPublished.code ? (async function(OO, DO) {
        const MO = pO(),
          TO = await CO(MO);
        if (null === TO || TO.gamePublished || !await async function(OO) {
            const DO = await gO.userContextManager.getCurrentUserContext();
            return !DO.playerHasRank("developer") || DO.getPlayerName() === OO.owner.name
          }(TO)) return void ZO(OO, OO("general:cantJoinThisGame"), DO);
        await wO(OO, "rocket-launch", OO("studio:gameNotPublishedTitle", {
          game: TO.name
        }), OO("studio:publishInStudio"), MO)
      }(OO, DO.message), !0) : (QO === SO.d.schematicBanned.code || QO === SO.d.customGameTakenDown.code) && (CO(pO()).then((DO => {
        XO(OO, DO)
      })), !0)
    }

    function XO(OO, DO) {
      !0 !== (null === DO || void 0 === DO ? void 0 : DO.takenDown) ? ZO(OO, OO("general:cantJoinThisGame"), SO.d.customGameTakenDown.text) : wO(OO, "lock", OO("studio:gameTakenDownTitle", {
        game: DO.name
      }), OO("studio:viewInStudio"), DO.schematicId)
    }

    function pO() {
      return (0, HO.w)(kO.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function wO(OO, DO, MO, TO, SO) {
      !0 === await LO.NotificationProvider.showPromptPopup({
        icon: DO,
        title: MO,
        confirmText: TO,
        cancelText: OO("general:cancel")
      }).getResult() && (0, EO.navigatePreserveSearch)((0, PO.r)((0, IO.e)(SO), "manage"))
    }
    async function CO(OO) {
      try {
        return await QO.d.getGame(await gO.userContextManager.getCurrentUserContext(), OO, !0)
      } catch (DO) {
        return (0, QO.f)(DO) || console.error(`Failed to get game ${OO}`, DO), null
      }
    }

    function ZO(OO, DO, MO) {
      LO.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: DO,
        subtitle: MO,
        confirmText: OO("general:ok"),
        cancelText: ""
      })
    }
  },
  12892: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => PO,
      c: () => EO,
      f: () => zO,
      i: () => gO
    });
    const TO = {
      reason: "matchNotKept"
    };
    const SO = "replays/m/",
      HO = "A-Za-z0-9_",
      IO = new RegExp(`^${SO.replace(/\//g,"\\/")}\\d{8}\\/[${HO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var uO = MO(662),
      kO = MO(1989),
      aO = MO(102),
      QO = MO(1415),
      LO = MO(12899);

    function gO() {
      const OO = aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM);
      return null === OO ? null : (aO.currentUrl.removeSearchParam(aO.MATCH_REPLAY_PARAM), function(OO) {
        return "string" === typeof OO && IO.test(OO)
      }(OO) ? OO : null)
    }

    function zO() {
      return aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM)
    }

    function EO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zO();
      if (null === DO) return OO;
      const MO = new URL(OO, window.location.origin);
      return MO.searchParams.set(aO.MATCH_REPLAY_PARAM, DO), MO.pathname + MO.search + MO.hash
    }
    async function PO(OO) {
      (0, LO.l)(LO.e.matchDownloading);
      try {
        return {
          bytes: await kO.d.getMatchReplay(await QO.userContextManager.getCurrentUserContext(), OO),
          source: {
            fileName: OO.slice(OO.lastIndexOf("/") + 1)
          }
        }
      } catch (MO) {
        const OO = MO instanceof uO.b && 435 === MO.httpCode && ("object" === typeof(DO = MO.responseBody) && null !== DO && DO.reason === TO.reason) ? LO.e.matchNotKept : LO.e.matchDownloadFailed;
        throw new Error(OO.text, {
          cause: MO
        })
      } finally {
        (0, LO.h)(LO.e.matchDownloading)
      }
      var DO
    }
  },
  12899: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO,
      h: () => aO,
      l: () => QO,
      p: () => kO
    });
    var TO = MO(18);
    const SO = 1500,
      HO = 1e3,
      IO = {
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
      uO = new Set(Object.values(IO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function kO(OO) {
      return OO instanceof Error && uO.has(OO.message) ? OO.message : void 0
    }

    function aO(OO) {
      TO.k.kL("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var DO;
      const MO = null !== (DO = OO.timeoutMs) && void 0 !== DO ? DO : "Error" === OO.type ? SO : HO;
      TO.k.kL("showBottomMessage", {
        message: OO.text,
        timeoutLength: MO,
        type: OO.type
      })
    }
  },
  12935: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      h: () => IO,
      k: () => uO,
      m: () => HO
    });
    let TO = Promise.resolve(),
      SO = !1;

    function HO(OO) {
      TO = OO, SO = !1;
      const DO = () => {
        TO === OO && (SO = !1)
      };
      OO.then(DO, DO)
    }

    function IO() {
      return TO
    }

    function uO() {
      SO = !0
    }

    function kO() {
      return SO
    }
  },
  12880: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      f: () => kO,
      g: () => IO,
      j: () => QO,
      l: () => LO,
      p: () => zO,
      r: () => gO
    });
    var TO = MO(861),
      SO = MO(7078);

    function HO(OO) {
      return IO(OO) === TO.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function IO(OO) {
      return "object" === typeof OO && null !== OO ? OO.code : void 0
    }
    const uO = new Set([TO.d.failedConnectionArgs.code, TO.d.failedConnectionArgs2.code, TO.d.failedConnectionArgs4.code, TO.d.failedConnectionArgs5.code]);

    function kO(OO) {
      return "refused" === (null === OO || void 0 === OO ? void 0 : OO.at) && uO.has(OO.code)
    }
    let aO = 0;

    function QO() {
      return aO++, 1 === aO ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function LO(OO) {
      var DO;
      return null !== (DO = Object.keys(SO.e).find((DO => SO.e[DO] === OO))) && void 0 !== DO ? DO : null
    }

    function gO(OO) {
      return "notWhitelisted" === OO ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zO = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12941: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(13),
      SO = MO(1105),
      HO = MO(96);

    function IO() {
      const OO = TO.e.get("clientEscMenuOptions");
      return TO.e.get("isTouchScreen") || (0, HO.isMobile)() ? (0, SO.l)(OO) : OO.mouseSensitivity
    }
  },
  12872: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => aO,
      f: () => kO
    });
    var TO = MO(390);

    function SO(OO) {
      if (!OO.startsWith("{")) return OO;
      let DO;
      try {
        DO = JSON.parse(OO)
      } catch {
        return OO
      }
      return function(OO) {
        if (null === (0, TO.Wd)(OO)) return !1;
        const {
          params: DO
        } = OO;
        return void 0 === DO || "object" === typeof DO && null !== DO && Object.values(DO).every((OO => "string" === typeof OO))
      }(DO) ? DO : OO
    }
    var HO = MO(1489),
      IO = MO(1540);

    function uO(OO) {
      return (0, HO.z)(IO.d.get().getCurrentLanguageCode(), OO.translationKey, OO.params)
    }

    function kO(OO) {
      const DO = SO(OO);
      return "string" === typeof DO ? DO : uO(DO)
    }

    function aO(OO) {
      const DO = SO(OO);
      return "string" === typeof DO ? DO : uO({
        translationKey: "moderation:kicked",
        params: {
          reason: uO(DO)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);