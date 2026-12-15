export const id = 210;
export const ids = [210];
export const modules = {
  11907: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => iy
    });
    var kO = EO(1836),
      LO = EO(21),
      zO = EO(6736),
      nO = EO(58),
      dO = EO(1759);
    var BO = EO(2436),
      HO = EO(1829),
      QO = EO(1631),
      hO = EO(1358),
      VO = EO(11910),
      tO = EO(11919),
      gO = EO(11924),
      wO = EO(2854),
      bO = EO(685),
      DO = EO(1286),
      UO = EO(1352),
      RO = EO(24),
      KO = EO(1391),
      cO = EO(2158),
      FO = EO(92),
      fO = EO(741),
      GO = EO(2710),
      ZO = EO(1603),
      vO = EO(1745),
      JO = EO(5952),
      pO = EO(6492),
      mO = EO(6295),
      jO = EO(6212),
      sO = EO(5777),
      oO = EO(2871),
      iO = EO(109),
      lO = EO(11930),
      TO = EO(111),
      uO = EO(395),
      qO = EO(699),
      xO = EO(6235),
      NO = EO(393),
      IO = EO(1812),
      YO = EO(1637),
      XO = EO(11948),
      aO = EO(5614),
      CO = EO(1265);

    function PO() {
      (0, nO.useEffect)((() => {
        aO.g.skipPlayWait()
      }), [])
    }

    function rO(OO) {
      let {
        onApply: yO,
        onSkip: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return PO(), (0, CO.jsx)(YO.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, CO.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [kO("customTexturePack:downloadPrompt"), (0, CO.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: kO("customTexturePack:authorWarning")
          }), (0, CO.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: kO("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: yO
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: EO
        }
      })
    }

    function WO(OO) {
      let {
        onRetry: yO,
        onSkip: EO
      } = OO;
      return PO(), (0, CO.jsx)(YO.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: yO
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: EO
        }
      })
    }
    async function AO(OO, yO) {
      let EO = !1;
      const kO = QO.NotificationProvider.showCustomPopup({
          body: yO => OO((() => {
            EO = !0, yO()
          }), yO),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        LO = () => {
          kO.tearDownNotification()
        };
      return null === yO || void 0 === yO || yO.addEventListener("abort", LO, {
        once: !0
      }), await kO.getResult(), null === yO || void 0 === yO || yO.removeEventListener("abort", LO), EO && !(null !== yO && void 0 !== yO && yO.aborted)
    }

    function eO() {
      return AO(((OO, yO) => (0, CO.jsx)(rO, {
        onApply: OO,
        onSkip: yO
      })))
    }
    eO.failed = (OO, yO) => {
      return (0, IO.g)(yO) ? Promise.resolve(!1) : AO(((OO, yO) => (0, CO.jsx)(WO, {
        onRetry: OO,
        onSkip: yO
      })), EO);
      var EO
    };
    let SO = {
      wanted: !1
    };
    let MO = null;

    function Oy(OO) {
      OO.setGamePackConfirm(eO), MO = OO
    }
    var yy = EO(1123),
      Ey = EO(6226),
      ky = EO(6200),
      Ly = EO(2231),
      zy = EO(11954),
      ny = EO(2195),
      dy = EO(11960),
      By = EO(2772),
      Hy = EO(11965),
      Qy = EO(6017);
    class hy extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Vy = EO(6806),
      ty = EO(11973),
      gy = EO(1478),
      wy = EO(2149),
      by = EO(11979),
      Dy = EO(1069),
      Uy = EO(11985),
      Ry = EO(1807),
      Ky = EO(1085),
      cy = EO(3117),
      Fy = EO(860);

    function fy() {
      !(0, Fy.k)("portrait_fov_v1") && (0, Ky.i)() && ((0, Fy.p)("portrait_fov_v1"), (0, cy.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Ry.flushClientAnalyticsEvents)())
    }
    var Gy = EO(1056);

    function Zy(OO, yO, EO) {
      let kO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, lO.i)();
      const LO = (0, lO.f)((0, iO.b)(OO, yO), kO);
      return void 0 === EO ? LO : (0, iO.m)(LO, EO)
    }

    function vy() {
      BO.gameBridge.send("setLookSensitivity", (0, Uy.e)())
    }
    const Jy = 45e3;

    function py(OO) {
      return wO.b.setupDiscordLobby(OO, "classic").then((() => ({
        next: "matchmake",
        discordContext: OO
      }))).catch((OO => (console.error("Failed to setup discord lobby", OO), {
        next: "back"
      })))
    }

    function my(OO) {
      switch (OO.next) {
        case "joinWithContext":
          return py(OO.discordContext);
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

    function jy(OO) {
      if (null === OO || void 0 === OO || !OO.isError()) return !1;
      const yO = OO.asError();
      return yO.code === bO.n.REQUEST_TO_MATCHMAKING && !(0, wy.d)(yO.debugResult.error)
    }

    function sy(OO) {
      return !0 === (null === OO || void 0 === OO ? void 0 : OO.isError()) && !0 === OO.asError().debugResult.serverWaitEnded
    }
    async function oy(OO, yO, EO, kO) {
      const nO = (0, Vy.K)(yO);
      async function dO(OO, yO, EO, dO) {
        if (dO.aborted) return null;
        null === LO.e.get("gameEntrySource") && (0, LO.n)("directPlayUrl"), (0, XO.loadWasmPlay)().catch((() => {})), LO.e.set({
          gameState: "findingLobby"
        }), RO.l.Bh("loadingScreenState", "loadingPage:findingLobby");
        const HO = await DO.userContextManager.getCurrentUserContext();
        HO.markTrafficCodeWanted(), HO.playerHasRank("admin") || BO.gameBridge.send("setRequestedReview", null), BO.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: yO,
          discordContext: OO instanceof uO.h ? OO.getSerialisableParams() : null
        });
        const QO = aO.g.playInputAt();
        (0, Ly.i)(null !== QO && void 0 !== QO ? QO : performance.now()), kO.fromTap = null !== QO, kO.mark("phase_join_started");
        const hO = await async function(OO, yO, EO, kO, LO, nO, dO) {
          try {
            await (0, Gy.l)(zO.reqLibsLoadedPromise, Jy, "Required libraries timed out")
          } catch (BO) {
            const OO = BO instanceof Gy.f ? `Required libraries still loading after ${Jy/1e3} s: ${(0,zO.requiredLibsPending)().join(", ")}` : BO.toString();
            return KO.e.errorWithCode(OO, bO.n.LOAD_REQUIRED_LIBS, {
              error: BO,
              severity: "medium"
            })
          }
          return RO.l.Bh("matchmakeAndPlayStepCompleted", {
            step: bO.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), dO.mark("phase_libs"), (0, zO.matchmakeAndPlayMaybeUnloaded)(OO, yO, EO, kO, LO, nO, dO)
        }(OO, yO, EO, HO, dO, nO, kO), VO = hO.isError() ? hO.asError() : null;
        if (dO.aborted) return VO && (0, dy.g)(hO), BO.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== VO && void 0 !== VO && VO.debugResult.xy) return console.log("Join cancelled:", VO.message), null;
        if (VO) return hO;
        const {
          gameNameWithVariation: tO,
          lobbyName: gO
        } = hO.getValue();
        return vy(), (0, gy.T)().setGameViewShown(!0), HO.recordJoin(tO, gO), (0, xO.h)(tO), (0, ZO.R)(), hO
      }
      return nO && (0, LO.n)("updateRejoin"), (0, By.h)((async LO => {
        kO.mark("phase_prepared");
        const zO = UO.m.waitOnCheckFromPlay();
        try {
          var HO;
          let kO = OO,
            zO = await dO(kO, yO, EO, LO);
          for (let OO = 0; nO && OO < Vy.j; OO++) {
            if (sy(zO)) {
              if ("string" !== typeof kO || !(0, NO.E)(kO)) break;
              OO = Vy.j - 1, (0, ty.k)(LO)
            }
            if (!jy(zO) || !await (0, Vy.L)((0, Vy.r)(OO), LO)) break;
            kO = (0, Vy.t)(kO, OO + 1, "string" === typeof kO && (0, NO.E)(kO)), zO = await dO(kO, yO, EO, LO)
          }
          return null !== (HO = zO) && void 0 !== HO && HO.isError() && (0, dy.g)(zO), zO
        } catch (QO) {
          if ((0, ny.reportClientError)("matchmake_failed", QO, "unexpected"), BO.gameBridge.send("leaveGame", {
              reloadPath: LO.aborted ? null : "/"
            }), LO.aborted) return null;
          throw QO
        } finally {
          zO()
        }
      }), (async OO => {
        var EO;
        if (nO) return;
        const kO = (0, ZO.H)();
        null !== kO && (await kO, OO.aborted) || (null !== (EO = TO.b[yO]) && void 0 !== EO && EO.playAdBeforeMatchmaking ? (aO.g.skipPlayWait(), await new Promise((OO => {
          (0, ZO.hb)((() => {
            OO(!0)
          }), "video_start")
        }))) : (0, ZO.hb)((() => {}), "video_start"))
      }))
    }

    function iy() {
      const {
        t: OO
      } = (0, hO.B)(), yO = (0, HO.useNavigatePreserveSearch)(), EO = (0, kO.s)(), wO = (0, kO.z)(), UO = (0, nO.useRef)({
        t: OO,
        navigate: yO
      });
      UO.current = {
        t: OO,
        navigate: yO
      };
      const iO = (0, nO.useRef)("");
      iO.current = EO.pathname + EO.search;
      const {
        gameState: uO,
        clientEscMenuOptions: xO
      } = (0, LO.r)(["gameState", "clientEscMenuOptions"]), IO = (0, nO.useRef)(null), YO = (0, nO.useRef)(!1), PO = (0, nO.useRef)(!1), [rO, WO] = (0, nO.useState)(0);
      (0, dO.g)(gy.d, (() => {
        PO.current = !0, WO((OO => OO + 1))
      })), (0, nO.useEffect)((() => () => {
        RO.l.Bh("leftPlayPage")
      }), []), (0, By.l)(), (0, By.o)(), (0, nO.useEffect)((() => {
        let OO = !0;
        return (0, XO.loadWasmPlay)().then((yO => {
          OO && Oy(yO)
        })).catch((() => {})), () => {
          var yO;
          OO = !1, SO.wanted = !1, null === (yO = MO) || void 0 === yO || yO.setGamePackConfirm(null), MO = null
        }
      }), []), (0, nO.useEffect)((() => {
        var OO, yO, kO, nO;
        const dO = PO.current;
        PO.current = !1;
        const {
          t: hO,
          navigate: vO
        } = UO.current, JO = (0, yy.r)(wO, EO.search);
        if (wO.lobbyName && !new URLSearchParams(EO.search).has("lobby")) return void vO(Zy(JO.gameNameWithVariation, JO.lobbyName, JO.review), {
          replace: !0
        });
        let uO = Promise.resolve({
          next: "matchmake"
        });
        const xO = (0, yy.g)(EO.pathname, JO.lobbyName, LO.e.get("discordContext"));
        if (EO.pathname === yy.e) {
          if (null === xO) return void vO("/")
        } else if (!JO.gameNameWithVariation || !(0, NO.B)(JO.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${JO.gameNameWithVariation}`), void vO(-1);
        const rO = IO.current;
        if (!dO && null !== rO && JO.gameNameWithVariation === rO.gameNameWithVariation && JO.lobbyName === rO.lobbyName) return;
        if (BO.gameBridge.latest("connectedGame").replay) return void(0, By.d)(null);
        if ("releaseCountdown" === (null === (OO = (0, oO.g)(JO.gameNameWithVariation)) || void 0 === OO ? void 0 : OO.type)) return console.error(`Game hasn't been released yet: ${JO.gameNameWithVariation}`), void vO(-1);
        null !== xO ? uO = py(xO) : (0, fO.isDiscordClient)() && (0, yy.k)(JO.lobbyName) && (uO = (0, yy.o)(JO.lobbyName, {
          getActivitySdk: () => ZO.bloxdSdkManager.discordActivity(),
          getUserContext: () => DO.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Ey.d
        }).then(my, (() => ({
          next: "matchmake"
        }))));
        const WO = YO.current;
        YO.current = !1, (0, ZO.L)(), BO.gameBridge.send("setRequestedReview", null !== (yO = JO.review) && void 0 !== yO ? yO : null), LO.e.set({
          gameState: "loadingScreen"
        });
        const AO = function() {
            SO.wanted = !1;
            const OO = {
              wanted: !0
            };
            return SO = OO, () => OO.wanted
          }(),
          eO = new zy.d,
          MO = JO.gameNameWithVariation,
          ny = void 0 !== MO && (0, qO.k)(MO);
        let dy = Promise.resolve();
        if (MO) {
          const OO = Promise.all([(0, XO.loadWasmPlay)(), DO.userContextManager.getCurrentUserContext()]).then((OO => {
            let [yO, EO] = OO;
            if (eO.mark("phase_pack_begin"), AO()) return (0, by.g)(), Oy(yO), yO.packForGame(MO, EO, AO)
          })).catch((OO => {
            console.error("Failed to check for custom texture pack", OO)
          })).then((() => {
            eO.mark("phase_pack")
          }));
          dy = OO;
          const yO = ny ? OO : (0, XO.loadWasmPlay)().catch((() => {})),
            EO = uO;
          uO = yO.then((() => EO))
        }(0, by.k)(dy);
        const Vy = {
          game: JO.gameNameWithVariation,
          custom: ny,
          lobbyName: null !== (kO = JO.lobbyName) && void 0 !== kO ? kO : null,
          direct: null !== JO.directJoinVmUrl && void 0 !== JO.directJoinVmUrl,
          discord: null !== xO || (0, yy.k)(JO.lobbyName),
          adBeforeMatchmaking: void 0 !== MO && !0 === (null === (nO = TO.b[MO]) || void 0 === nO ? void 0 : nO.playAdBeforeMatchmaking),
          afterAnother: null !== IO.current || (0, By.b)()
        };
        (0, Hy.k)(null), (0, Qy.b)();
        const ty = void 0 === (gy = Vy).game || gy.custom || gy.direct || gy.discord || gy.adBeforeMatchmaking || gy.afterAnother ? null : () => {
          (0, Ly.e)(function() {
            var OO;
            return null !== (OO = aO.g.playInputAt()) && void 0 !== OO ? OO : performance.now()
          }()),
          function(OO, yO, EO, kO) {
            const LO = (0, Hy.h)();
            zO.matchmakingLibrariesPromise.then((OO => {
              OO.loadGameAheadOfCode(yO, kO)
            })).catch((() => {})), (0, Hy.k)({
              key: (0, Hy.d)(OO, yO),
              settled: Promise.all([zO.matchmakingLibrariesPromise, DO.userContextManager.getCurrentUserContext()]).then((kO => {
                let [zO, nO] = kO;
                if ((0, Hy.h)() !== LO) throw new hy;
                return EO.mark("phase_ahead_sent"), zO.matchmakeForAhead(OO, yO, nO).then((OO => (EO.markAnswer("ahead", OO), OO)))
              })).catch((OO => ({
                result: OO instanceof hy ? KO.e.errorWithCode(OO.message, bO.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  xy: !0
                }) : KO.e.errorWithCode(String(OO), bO.n.REQUEST_TO_MATCHMAKING, {
                  error: OO,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Vy.lobbyName, Vy.game, eO, cy)
        };
        var gy;
        const Dy = null !== IO.current;
        IO.current = null, (0, By.d)(null);
        const Uy = () => {
          WO || BO.gameBridge.latest("connectedGame").review ? (0, HO.navigateToHomePage)() : (YO.current = Dy, vO(-1))
        };
        let Ry = !1;
        const Ky = EO.pathname + EO.search,
          cy = () => !Ry && iO.current === Ky;
        return (0, Hy.b)(uO, ty, (OO => {
          let {
            next: yO,
            discordContext: EO
          } = OO;
          cy() && (eO.mark("phase_gate"), "matchmake" === yO ? oy(null !== EO && void 0 !== EO ? EO : JO.lobbyName, EO ? "classic" : JO.gameNameWithVariation, JO.directJoinVmUrl, eO).then((OO => {
            if (null !== OO && cy())
              if (OO.isError()) {
                var yO, EO;
                const kO = OO.asError(),
                  zO = null !== (yO = kO.debugResult.severity) && void 0 !== yO ? yO : "high";
                if (RO.l.Bh("joinFailed", {
                    step: null !== (EO = kO.code) && void 0 !== EO ? EO : null,
                    severity: zO
                  }), (0, wy.d)(kO.debugResult.error)) return void wy.e.reload();
                if (kO.code === bO.n.SHADER_PACK) return void(0, ky.d)(kO.message, vO);
                const nO = LO.e.get("gameEntrySource"),
                  dO = (0, lO.i)(),
                  HO = kO.code === bO.n.INITIALISE_WEBGL ? (0, mO.b)() : null,
                  {
                    error: wO
                  } = kO.debugResult;
                let DO;
                if ((0, gO.c)(hO, kO)) DO = Promise.resolve(!1);
                else if (null !== HO) DO = (0, mO.g)(HO);
                else if (wO instanceof sO.h) DO = (0, jO.h)(wO);
                else {
                  let OO;
                  switch (zO) {
                    case "low":
                      OO = "face-diagonal-mouth";
                      break;
                    case "medium":
                      OO = "face-worried";
                      break;
                    case "high":
                      OO = "face-dizzy"
                  }
                  const yO = wO instanceof Gy.f;
                  let EO = (0, VO.e)(kO.message);
                  yO ? EO = hO("general:gameFilesStalled") : kO.debugResult.gameServerUnreachable ? EO = hO((0, FO.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, tO.d)(kO.debugResult.joinFailure) && (EO = hO((0, tO.h)()));
                  DO = QO.NotificationProvider.showPromptPopup({
                    icon: OO,
                    title: bO.E[kO.code],
                    subtitle: (0, CO.jsxs)(CO.Fragment, {
                      children: [EO, wO instanceof Error && !yO && (0, CO.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, CO.jsx)(pO.c, {
                          errorString: wO.stack
                        })
                      })]
                    }),
                    confirmText: hO("general:tryAgain"),
                    cancelText: hO("general:cancel")
                  }).getResult().then((OO => !0 === OO))
                }
                DO.then((OO => {
                  if (OO) {
                    (0, LO.n)(nO);
                    const OO = Zy(JO.gameNameWithVariation, JO.lobbyName, JO.review, dO);
                    "low" === zO ? vO(OO) : (0, cO.reloadBloxd)(OO)
                  }
                })), BO.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Uy()
              } else {
                const {
                  gameNameWithVariation: yO,
                  lobbyName: EO
                } = OO.getValue();
                IO.current = {
                  gameNameWithVariation: yO,
                  lobbyName: EO
                };
                const kO = Zy(yO, EO, JO.review);
                vO(kO, {
                  replace: !0
                })
              }
          })).catch((OO => {
            if (!cy()) return;
            RO.l.Bh("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const yO = (0, lO.i)();
            QO.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, CO.jsxs)(CO.Fragment, {
                children: [hO("homePage:pleaseCopyError"), (0, CO.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, CO.jsx)(pO.c, {
                    errorString: OO.stack
                  })
                })]
              }),
              confirmText: hO("general:tryAgain"),
              cancelText: hO("general:cancel")
            }).getResult().then((OO => {
              !0 === OO && (0, cO.reloadBloxd)(Zy(JO.gameNameWithVariation, JO.lobbyName, JO.review, yO))
            })), Uy()
          })) : "discordLogin" === yO ? ((0, GO.c)(), (0, HO.navigateToHomePage)()) : vO(-1))
        }), cy), () => {
          Ry = !0
        }
      }), [wO, EO.search, EO.pathname, rO]), (0, nO.useEffect)((() => {
        const OO = "inGame" === uO && (0, JO.o)();
        xO.disableFullscreen && (0, vO.e)() ? (0, vO.g)() : xO.disableFullscreen || !(0, vO.f)() || OO || (0, vO.m)({
          automatic: !0
        })
      }), [uO, xO]), (0, nO.useEffect)((() => {
        "inGame" === uO && vy()
      }), [uO, xO]), (0, nO.useEffect)((() => {
        if ("inGame" !== uO) return;
        const OO = (0, Dy.p)(vy),
          yO = (0, RO.n)("appManagerUpdated|isTouchScreen", vy),
          EO = ((0, Dy.j)() && fy(), (0, Dy.p)((OO => {
            OO && fy()
          })));
        return () => {
          OO(), yO(), EO()
        }
      }), [uO]);
      const AO = function(OO) {
          const yO = (0, LO.l)(OO),
            [EO, kO] = (0, nO.useState)(0),
            [zO, BO] = (0, nO.useState)(!1);
          (0, dO.g)("gameJoined", (() => {
            (0, LO.l)(LO.e.get("gameState")) && (kO((OO => OO + 1)), BO(!0))
          })), (0, nO.useEffect)((() => {
            yO || BO(!1)
          }), [yO]);
          const HO = "inGame" === OO;
          return {
            mounted: HO || yO && zO,
            shown: HO,
            key: EO
          }
        }(uO),
        eO = function() {
          const [, OO] = (0, nO.useState)(0);
          return (0, nO.useEffect)((() => {
            if (void 0 !== zO.JoinWaitPrewarm) return;
            let yO = !0;
            return zO.inGameUiLibrariesPromise.then((() => {
              yO && OO((OO => OO + 1))
            }), (() => {})), () => {
              yO = !1
            }
          }), []), zO.JoinWaitPrewarm
        }();
      return (0, CO.jsxs)(CO.Fragment, {
        children: [(0, LO.l)(uO) && void 0 !== eO && (0, CO.jsx)(eO, {}), AO.mounted && (0, CO.jsx)(zO.InGameUi, {
          shown: AO.shown
        }, AO.key)]
      })
    }
  },
  11924: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => bO,
      g: () => DO
    });
    var kO = EO(685),
      LO = EO(809),
      zO = EO(699),
      nO = EO(1213),
      dO = EO(393),
      BO = EO(2436),
      HO = EO(2871),
      QO = EO(1812),
      hO = EO(1631),
      VO = EO(1286),
      tO = EO(11919),
      gO = EO(1829),
      wO = EO(1850);

    function bO(OO, yO) {
      const EO = !0 === yO.debugResult.gameRefused,
        zO = EO || yO.code === kO.n.REQUEST_TO_MATCHMAKING ? (0, tO.l)(yO.message) : null;
      if (null !== zO) return cO(OO, OO((0, tO.r)(zO)), OO(tO.n[zO])), !0;
      if (EO) return async function(OO) {
        const {
          gameNameWithVariation: yO,
          lobbyName: EO,
          shownLobbyName: kO
        } = BO.gameBridge.latest("connectedGame"), LO = "classic" === yO && (0, dO.z)(EO) ? kO : await (0, HO.e)(OO, yO, EO);
        return "" !== LO ? OO("general:cantJoinGame", {
          game: LO
        }) : OO("general:cantJoinThisGame")
      }(OO).then((EO => {
        cO(OO, EO, yO.message)
      })), !0;
      const {
        joinFailure: nO
      } = yO.debugResult, QO = "refused" === (null === nO || void 0 === nO ? void 0 : nO.at) ? nO.code : null;
      return QO === LO.e.reviewLobbyEmpty.code ? (cO(OO, OO("general:cantJoinThisGame"), LO.e.reviewLobbyEmpty.text), !0) : QO === LO.e.schematicNotPublished.code ? (async function(OO, yO) {
        const EO = UO(),
          kO = await KO(EO);
        if (null === kO || kO.gamePublished || !await async function(OO) {
            const yO = await VO.userContextManager.getCurrentUserContext();
            return !yO.playerHasRank("developer") || yO.getPlayerName() === OO.owner.name
          }(kO)) return void cO(OO, OO("general:cantJoinThisGame"), yO);
        await RO(OO, "rocket-launch", OO("studio:gameNotPublishedTitle", {
          game: kO.name
        }), OO("studio:publishInStudio"), EO)
      }(OO, yO.message), !0) : (QO === LO.e.schematicBanned.code || QO === LO.e.customGameTakenDown.code) && (KO(UO()).then((yO => {
        DO(OO, yO)
      })), !0)
    }

    function DO(OO, yO) {
      !0 !== (null === yO || void 0 === yO ? void 0 : yO.takenDown) ? cO(OO, OO("general:cantJoinThisGame"), LO.e.customGameTakenDown.text) : RO(OO, "lock", OO("studio:gameTakenDownTitle", {
        game: yO.name
      }), OO("studio:viewInStudio"), yO.schematicId)
    }

    function UO() {
      return (0, zO.r)(BO.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function RO(OO, yO, EO, kO, LO) {
      !0 === await hO.NotificationProvider.showPromptPopup({
        icon: yO,
        title: EO,
        confirmText: kO,
        cancelText: OO("general:cancel")
      }).getResult() && (0, gO.navigatePreserveSearch)((0, wO.r)((0, nO.d)(LO), "manage"))
    }
    async function KO(OO) {
      try {
        return await QO.d.getGame(await VO.userContextManager.getCurrentUserContext(), OO, !0)
      } catch (yO) {
        return (0, QO.g)(yO) || console.error(`Failed to get game ${OO}`, yO), null
      }
    }

    function cO(OO, yO, EO) {
      hO.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: yO,
        subtitle: EO,
        confirmText: OO("general:ok"),
        cancelText: ""
      })
    }
  },
  11930: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => wO,
      f: () => gO,
      i: () => tO,
      j: () => VO
    });
    const kO = {
      reason: "matchNotKept"
    };
    const LO = "replays/m/",
      zO = "A-Za-z0-9_",
      nO = new RegExp(`^${LO.replace(/\//g,"\\/")}\\d{8}\\/[${zO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var dO = EO(685),
      BO = EO(1812),
      HO = EO(104),
      QO = EO(1286),
      hO = EO(11939);

    function VO() {
      const OO = HO.currentUrl.getSearchParam(HO.MATCH_REPLAY_PARAM);
      return null === OO ? null : (HO.currentUrl.removeSearchParam(HO.MATCH_REPLAY_PARAM), function(OO) {
        return "string" === typeof OO && nO.test(OO)
      }(OO) ? OO : null)
    }

    function tO() {
      return HO.currentUrl.getSearchParam(HO.MATCH_REPLAY_PARAM)
    }

    function gO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tO();
      if (null === yO) return OO;
      const EO = new URL(OO, window.location.origin);
      return EO.searchParams.set(HO.MATCH_REPLAY_PARAM, yO), EO.pathname + EO.search + EO.hash
    }
    async function wO(OO) {
      (0, hO.i)(hO.c.matchDownloading);
      try {
        return {
          bytes: await BO.d.getMatchReplay(await QO.userContextManager.getCurrentUserContext(), OO),
          source: {
            fileName: OO.slice(OO.lastIndexOf("/") + 1)
          }
        }
      } catch (EO) {
        const OO = EO instanceof dO.b && 435 === EO.httpCode && ("object" === typeof(yO = EO.responseBody) && null !== yO && yO.reason === kO.reason) ? hO.c.matchNotKept : hO.c.matchDownloadFailed;
        throw new Error(OO.text, {
          cause: EO
        })
      } finally {
        (0, hO.f)(hO.c.matchDownloading)
      }
      var yO
    }
  },
  11939: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      f: () => HO,
      i: () => QO,
      k: () => BO
    });
    var kO = EO(24);
    const LO = 1500,
      zO = 1e3,
      nO = {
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
      dO = new Set(Object.values(nO).filter((OO => "Error" === OO.type)).map((OO => OO.text)));

    function BO(OO) {
      return OO instanceof Error && dO.has(OO.message) ? OO.message : void 0
    }

    function HO(OO) {
      kO.l.Bh("hideBottomMessage", OO.text)
    }

    function QO(OO) {
      var yO;
      const EO = null !== (yO = OO.timeoutMs) && void 0 !== yO ? yO : "Error" === OO.type ? LO : zO;
      kO.l.Bh("showBottomMessage", {
        message: OO.text,
        timeoutLength: EO,
        type: OO.type
      })
    }
  },
  11979: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO,
      f: () => nO,
      g: () => dO,
      k: () => zO
    });
    let kO = Promise.resolve(),
      LO = !1;

    function zO(OO) {
      kO = OO, LO = !1;
      const yO = () => {
        kO === OO && (LO = !1)
      };
      OO.then(yO, yO)
    }

    function nO() {
      return kO
    }

    function dO() {
      LO = !0
    }

    function BO() {
      return LO
    }
  },
  11919: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => zO,
      d: () => BO,
      f: () => nO,
      h: () => QO,
      l: () => hO,
      n: () => tO,
      r: () => VO
    });
    var kO = EO(809),
      LO = EO(6594);

    function zO(OO) {
      return nO(OO) === kO.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function nO(OO) {
      return "object" === typeof OO && null !== OO ? OO.code : void 0
    }
    const dO = new Set([kO.e.failedConnectionArgs.code, kO.e.failedConnectionArgs2.code, kO.e.failedConnectionArgs4.code, kO.e.failedConnectionArgs5.code]);

    function BO(OO) {
      return "refused" === (null === OO || void 0 === OO ? void 0 : OO.at) && dO.has(OO.code)
    }
    let HO = 0;

    function QO() {
      return HO++, 1 === HO ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hO(OO) {
      var yO;
      return null !== (yO = Object.keys(LO.d).find((yO => LO.d[yO] === OO))) && void 0 !== yO ? yO : null
    }

    function VO(OO) {
      return "notWhitelisted" === OO ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const tO = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11985: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO
    });
    var kO = EO(21),
      LO = EO(1069),
      zO = EO(92);

    function nO() {
      const OO = kO.e.get("clientEscMenuOptions");
      return kO.e.get("isTouchScreen") || (0, zO.isMobile)() ? (0, LO.n)(OO) : OO.mouseSensitivity
    }
  },
  11910: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => HO,
      e: () => BO
    });
    var kO = EO(404);

    function LO(OO) {
      if (!OO.startsWith("{")) return OO;
      let yO;
      try {
        yO = JSON.parse(OO)
      } catch {
        return OO
      }
      return function(OO) {
        if (null === (0, kO.zd)(OO)) return !1;
        const {
          params: yO
        } = OO;
        return void 0 === yO || "object" === typeof yO && null !== yO && Object.values(yO).every((OO => "string" === typeof OO))
      }(yO) ? yO : OO
    }
    var zO = EO(1358),
      nO = EO(1400);

    function dO(OO) {
      return (0, zO.x)(nO.d.get().getCurrentLanguageCode(), OO.translationKey, OO.params)
    }

    function BO(OO) {
      const yO = LO(OO);
      return "string" === typeof yO ? yO : dO(yO)
    }

    function HO(OO) {
      const yO = LO(OO);
      return "string" === typeof yO ? yO : dO({
        translationKey: "moderation:kicked",
        params: {
          reason: dO(yO)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);