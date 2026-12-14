export const id = 210;
export const ids = [210];
export const modules = {
  12158: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => iQ
    });
    var lY = bY(1976),
      HY = bY(16),
      vY = bY(6939),
      qY = bY(64),
      BY = bY(1897);
    var VY = bY(2547),
      yY = bY(1968),
      pY = bY(1776),
      ZY = bY(1517),
      fY = bY(12164),
      CY = bY(12170),
      oY = bY(12179),
      FY = bY(2953),
      xY = bY(720),
      KY = bY(1447),
      eY = bY(1508),
      DY = bY(18),
      GY = bY(1555),
      AY = bY(2297),
      LY = bY(105),
      mY = bY(802),
      PY = bY(2814),
      rY = bY(1760),
      jY = bY(1882),
      cY = bY(6086),
      hY = bY(6664),
      wY = bY(6484),
      dY = bY(6383),
      gY = bY(5887),
      zY = bY(2969),
      iY = bY(124),
      uY = bY(12185),
      OY = bY(131),
      WY = bY(432),
      tY = bY(753),
      EY = bY(6414),
      UY = bY(425),
      NY = bY(1956),
      IY = bY(1785),
      sY = bY(12199),
      nY = bY(5733),
      MY = bY(1418);

    function aY() {
      (0, qY.useEffect)((() => {
        nY.g.skipPlayWait()
      }), [])
    }

    function XY(YY) {
      let {
        onApply: QY,
        onSkip: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return aY(), (0, MY.jsx)(IY.h, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, MY.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [lY("customTexturePack:downloadPrompt"), (0, MY.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: lY("customTexturePack:authorWarning")
          }), (0, MY.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: lY("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: QY
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: bY
        }
      })
    }

    function TY(YY) {
      let {
        onRetry: QY,
        onSkip: bY
      } = YY;
      return aY(), (0, MY.jsx)(IY.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: QY
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: bY
        }
      })
    }
    async function RY(YY, QY) {
      let bY = !1;
      const lY = pY.NotificationProvider.showCustomPopup({
          body: QY => YY((() => {
            bY = !0, QY()
          }), QY),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        HY = () => {
          lY.tearDownNotification()
        };
      return null === QY || void 0 === QY || QY.addEventListener("abort", HY, {
        once: !0
      }), await lY.getResult(), null === QY || void 0 === QY || QY.removeEventListener("abort", HY), bY && !(null !== QY && void 0 !== QY && QY.aborted)
    }

    function SY() {
      return RY(((YY, QY) => (0, MY.jsx)(XY, {
        onApply: YY,
        onSkip: QY
      })))
    }
    SY.failed = (YY, QY) => {
      return (0, NY.d)(QY) ? Promise.resolve(!1) : RY(((YY, QY) => (0, MY.jsx)(TY, {
        onRetry: YY,
        onSkip: QY
      })), bY);
      var bY
    };
    let JY = {
      wanted: !1
    };
    let kY = null;

    function YQ(YY) {
      YY.setGamePackConfirm(SY), kY = YY
    }
    var QQ = bY(1243),
      bQ = bY(6400),
      lQ = bY(6372),
      HQ = bY(2371),
      vQ = bY(12207),
      qQ = bY(2345),
      BQ = bY(12212),
      VQ = bY(2875),
      yQ = bY(12218),
      pQ = bY(6152);
    class ZQ extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var fQ = bY(7015),
      CQ = bY(12220),
      oQ = bY(1636),
      FQ = bY(2289),
      xQ = bY(12228),
      KQ = bY(1192),
      eQ = bY(12235),
      DQ = bY(1951),
      GQ = bY(1203),
      AQ = bY(3177),
      LQ = bY(978);

    function mQ() {
      !(0, LQ.j)("portrait_fov_v1") && (0, GQ.g)() && ((0, LQ.r)("portrait_fov_v1"), (0, AQ.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, DQ.flushClientAnalyticsEvents)())
    }
    var PQ = bY(1180);

    function rQ(YY, QY, bY) {
      let lY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, uY.h)();
      const HY = (0, uY.e)((0, iY.b)(YY, QY), lY);
      return void 0 === bY ? HY : (0, iY.o)(HY, bY)
    }

    function jQ() {
      VY.gameBridge.send("setLookSensitivity", (0, eQ.c)())
    }
    const cQ = 45e3;

    function hQ(YY) {
      return FY.e.setupDiscordLobby(YY, "classic").then((() => ({
        next: "matchmake",
        discordContext: YY
      }))).catch((YY => (console.error("Failed to setup discord lobby", YY), {
        next: "back"
      })))
    }

    function wQ(YY) {
      switch (YY.next) {
        case "joinWithContext":
          return hQ(YY.discordContext);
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

    function dQ(YY) {
      if (null === YY || void 0 === YY || !YY.isError()) return !1;
      const QY = YY.asError();
      return QY.code === xY.l.REQUEST_TO_MATCHMAKING && !(0, FQ.b)(QY.debugResult.error)
    }

    function gQ(YY) {
      return !0 === (null === YY || void 0 === YY ? void 0 : YY.isError()) && !0 === YY.asError().debugResult.serverWaitEnded
    }
    async function zQ(YY, QY, bY, lY) {
      const qY = (0, fQ.P)(QY);
      async function BY(YY, QY, bY, BY) {
        if (BY.aborted) return null;
        null === HY.d.get("gameEntrySource") && (0, HY.l)("directPlayUrl"), (0, sY.loadWasmPlay)().catch((() => {})), HY.d.set({
          gameState: "findingLobby"
        }), DY.n.Rp("loadingScreenState", "loadingPage:findingLobby");
        const yY = await KY.userContextManager.getCurrentUserContext();
        yY.markTrafficCodeWanted(), yY.playerHasRank("admin") || VY.gameBridge.send("setRequestedReview", null), VY.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: QY,
          discordContext: YY instanceof WY.e ? YY.getSerialisableParams() : null
        });
        const pY = nY.g.playInputAt();
        (0, HQ.h)(null !== pY && void 0 !== pY ? pY : performance.now()), lY.fromTap = null !== pY, lY.mark("phase_join_started");
        const ZY = await async function(YY, QY, bY, lY, HY, qY, BY) {
          try {
            await (0, PQ.h)(vY.reqLibsLoadedPromise, cQ, "Required libraries timed out")
          } catch (VY) {
            const YY = VY instanceof PQ.e ? `Required libraries still loading after ${cQ/1e3} s: ${(0,vY.requiredLibsPending)().join(", ")}` : VY.toString();
            return GY.d.errorWithCode(YY, xY.l.LOAD_REQUIRED_LIBS, {
              error: VY,
              severity: "medium"
            })
          }
          return DY.n.Rp("matchmakeAndPlayStepCompleted", {
            step: xY.l.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), BY.mark("phase_libs"), (0, vY.matchmakeAndPlayMaybeUnloaded)(YY, QY, bY, lY, HY, qY, BY)
        }(YY, QY, bY, yY, BY, qY, lY), fY = ZY.isError() ? ZY.asError() : null;
        if (BY.aborted) return fY && (0, BQ.c)(ZY), VY.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== fY && void 0 !== fY && fY.debugResult.iQ) return console.log("Join cancelled:", fY.message), null;
        if (fY) return ZY;
        const {
          gameNameWithVariation: CY,
          lobbyName: oY
        } = ZY.getValue();
        return jQ(), (0, oQ.Y)().setGameViewShown(!0), yY.recordJoin(CY, oY), (0, EY.d)(CY), (0, rY.Y)(), ZY
      }
      return qY && (0, HY.l)("updateRejoin"), (0, VQ.j)((async HY => {
        lY.mark("phase_prepared");
        const vY = eY.f.waitOnCheckFromPlay();
        try {
          var yY;
          let lY = YY,
            vY = await BY(lY, QY, bY, HY);
          for (let YY = 0; qY && YY < fQ.k; YY++) {
            if (gQ(vY)) {
              if ("string" !== typeof lY || !(0, UY.B)(lY)) break;
              YY = fQ.k - 1, (0, CQ.f)(HY)
            }
            if (!dQ(vY) || !await (0, fQ.T)((0, fQ.r)(YY), HY)) break;
            lY = (0, fQ.v)(lY, YY + 1, "string" === typeof lY && (0, UY.B)(lY)), vY = await BY(lY, QY, bY, HY)
          }
          return null !== (yY = vY) && void 0 !== yY && yY.isError() && (0, BQ.c)(vY), vY
        } catch (pY) {
          if ((0, qQ.reportClientError)("matchmake_failed", pY, "unexpected"), VY.gameBridge.send("leaveGame", {
              reloadPath: HY.aborted ? null : "/"
            }), HY.aborted) return null;
          throw pY
        } finally {
          vY()
        }
      }), (async YY => {
        var bY;
        if (qY) return;
        const lY = (0, rY.G)();
        null !== lY && (await lY, YY.aborted) || (null !== (bY = OY.d[QY]) && void 0 !== bY && bY.playAdBeforeMatchmaking ? (nY.g.skipPlayWait(), await new Promise((YY => {
          (0, rY.mb)((() => {
            YY(!0)
          }), "video_start")
        }))) : (0, rY.mb)((() => {}), "video_start"))
      }))
    }

    function iQ() {
      const {
        t: YY
      } = (0, ZY.B)(), QY = (0, yY.useNavigatePreserveSearch)(), bY = (0, lY.r)(), FY = (0, lY.B)(), eY = (0, qY.useRef)({
        t: YY,
        navigate: QY
      });
      eY.current = {
        t: YY,
        navigate: QY
      };
      const iY = (0, qY.useRef)("");
      iY.current = bY.pathname + bY.search;
      const {
        gameState: WY,
        clientEscMenuOptions: EY
      } = (0, HY.o)(["gameState", "clientEscMenuOptions"]), NY = (0, qY.useRef)(null), IY = (0, qY.useRef)(!1), aY = (0, qY.useRef)(!1), [XY, TY] = (0, qY.useState)(0);
      (0, BY.e)(oQ.d, (() => {
        aY.current = !0, TY((YY => YY + 1))
      })), (0, qY.useEffect)((() => () => {
        DY.n.Rp("leftPlayPage")
      }), []), (0, VQ.l)(), (0, VQ.n)(), (0, qY.useEffect)((() => {
        let YY = !0;
        return (0, sY.loadWasmPlay)().then((QY => {
          YY && YQ(QY)
        })).catch((() => {})), () => {
          var QY;
          YY = !1, JY.wanted = !1, null === (QY = kY) || void 0 === QY || QY.setGamePackConfirm(null), kY = null
        }
      }), []), (0, qY.useEffect)((() => {
        var YY, QY, lY, qY;
        const BY = aY.current;
        aY.current = !1;
        const {
          t: ZY,
          navigate: jY
        } = eY.current, cY = (0, QQ.p)(FY, bY.search);
        if (FY.lobbyName && !new URLSearchParams(bY.search).has("lobby")) return void jY(rQ(cY.gameNameWithVariation, cY.lobbyName, cY.review), {
          replace: !0
        });
        let WY = Promise.resolve({
          next: "matchmake"
        });
        const EY = (0, QQ.h)(bY.pathname, cY.lobbyName, HY.d.get("discordContext"));
        if (bY.pathname === QQ.d) {
          if (null === EY) return void jY("/")
        } else if (!cY.gameNameWithVariation || !(0, UY.A)(cY.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${cY.gameNameWithVariation}`), void jY(-1);
        const XY = NY.current;
        if (!BY && null !== XY && cY.gameNameWithVariation === XY.gameNameWithVariation && cY.lobbyName === XY.lobbyName) return;
        if (VY.gameBridge.latest("connectedGame").replay) return void(0, VQ.h)(null);
        if ("releaseCountdown" === (null === (YY = (0, zY.i)(cY.gameNameWithVariation)) || void 0 === YY ? void 0 : YY.type)) return console.error(`Game hasn't been released yet: ${cY.gameNameWithVariation}`), void jY(-1);
        null !== EY ? WY = hQ(EY) : (0, mY.isDiscordClient)() && (0, QQ.j)(cY.lobbyName) && (WY = (0, QQ.l)(cY.lobbyName, {
          getActivitySdk: () => rY.bloxdSdkManager.discordActivity(),
          getUserContext: () => KY.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: bQ.b
        }).then(wQ, (() => ({
          next: "matchmake"
        }))));
        const TY = IY.current;
        IY.current = !1, (0, rY.R)(), VY.gameBridge.send("setRequestedReview", null !== (QY = cY.review) && void 0 !== QY ? QY : null), HY.d.set({
          gameState: "loadingScreen"
        });
        const RY = function() {
            JY.wanted = !1;
            const YY = {
              wanted: !0
            };
            return JY = YY, () => YY.wanted
          }(),
          SY = new vQ.b,
          kY = cY.gameNameWithVariation,
          qQ = void 0 !== kY && (0, tY.m)(kY);
        let BQ = Promise.resolve();
        if (kY) {
          const YY = Promise.all([(0, sY.loadWasmPlay)(), KY.userContextManager.getCurrentUserContext()]).then((YY => {
            let [QY, bY] = YY;
            if (SY.mark("phase_pack_begin"), RY()) return (0, xQ.i)(), YQ(QY), QY.packForGame(kY, bY, RY)
          })).catch((YY => {
            console.error("Failed to check for custom texture pack", YY)
          })).then((() => {
            SY.mark("phase_pack")
          }));
          BQ = YY;
          const QY = qQ ? YY : (0, sY.loadWasmPlay)().catch((() => {})),
            bY = WY;
          WY = QY.then((() => bY))
        }(0, xQ.k)(BQ);
        const fQ = {
          game: cY.gameNameWithVariation,
          custom: qQ,
          lobbyName: null !== (lY = cY.lobbyName) && void 0 !== lY ? lY : null,
          direct: null !== cY.directJoinVmUrl && void 0 !== cY.directJoinVmUrl,
          discord: null !== EY || (0, QQ.j)(cY.lobbyName),
          adBeforeMatchmaking: void 0 !== kY && !0 === (null === (qY = OY.d[kY]) || void 0 === qY ? void 0 : qY.playAdBeforeMatchmaking),
          afterAnother: null !== NY.current || (0, VQ.d)()
        };
        (0, yQ.k)(null), (0, pQ.c)();
        const CQ = void 0 === (oQ = fQ).game || oQ.custom || oQ.direct || oQ.discord || oQ.adBeforeMatchmaking || oQ.afterAnother ? null : () => {
          (0, HQ.g)(function() {
            var YY;
            return null !== (YY = nY.g.playInputAt()) && void 0 !== YY ? YY : performance.now()
          }()),
          function(YY, QY, bY, lY) {
            const HY = (0, yQ.g)();
            vY.matchmakingLibrariesPromise.then((YY => {
              YY.loadGameAheadOfCode(QY, lY)
            })).catch((() => {})), (0, yQ.k)({
              key: (0, yQ.d)(YY, QY),
              settled: Promise.all([vY.matchmakingLibrariesPromise, KY.userContextManager.getCurrentUserContext()]).then((lY => {
                let [vY, qY] = lY;
                if ((0, yQ.g)() !== HY) throw new ZQ;
                return bY.mark("phase_ahead_sent"), vY.matchmakeForAhead(YY, QY, qY).then((YY => (bY.markAnswer("ahead", YY), YY)))
              })).catch((YY => ({
                result: YY instanceof ZQ ? GY.d.errorWithCode(YY.message, xY.l.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  iQ: !0
                }) : GY.d.errorWithCode(String(YY), xY.l.REQUEST_TO_MATCHMAKING, {
                  error: YY,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(fQ.lobbyName, fQ.game, SY, AQ)
        };
        var oQ;
        const KQ = null !== NY.current;
        NY.current = null, (0, VQ.h)(null);
        const eQ = () => {
          TY || VY.gameBridge.latest("connectedGame").review ? (0, yY.navigateToHomePage)() : (IY.current = KQ, jY(-1))
        };
        let DQ = !1;
        const GQ = bY.pathname + bY.search,
          AQ = () => !DQ && iY.current === GQ;
        return (0, yQ.c)(WY, CQ, (YY => {
          let {
            next: QY,
            discordContext: bY
          } = YY;
          AQ() && (SY.mark("phase_gate"), "matchmake" === QY ? zQ(null !== bY && void 0 !== bY ? bY : cY.lobbyName, bY ? "classic" : cY.gameNameWithVariation, cY.directJoinVmUrl, SY).then((YY => {
            if (null !== YY && AQ())
              if (YY.isError()) {
                var QY, bY;
                const lY = YY.asError(),
                  vY = null !== (QY = lY.debugResult.severity) && void 0 !== QY ? QY : "high";
                if (DY.n.Rp("joinFailed", {
                    step: null !== (bY = lY.code) && void 0 !== bY ? bY : null,
                    severity: vY
                  }), (0, FQ.b)(lY.debugResult.error)) return void FQ.c.reload();
                if (lY.code === xY.l.SHADER_PACK) return void(0, lQ.c)(lY.message, jY);
                const qY = HY.d.get("gameEntrySource"),
                  BY = (0, uY.h)(),
                  yY = lY.code === xY.l.INITIALISE_WEBGL ? (0, wY.b)() : null,
                  {
                    error: FY
                  } = lY.debugResult;
                let KY;
                if ((0, oY.b)(ZY, lY)) KY = Promise.resolve(!1);
                else if (null !== yY) KY = (0, wY.i)(yY);
                else if (FY instanceof gY.m) KY = (0, dY.c)(FY);
                else {
                  let YY;
                  switch (vY) {
                    case "low":
                      YY = "face-diagonal-mouth";
                      break;
                    case "medium":
                      YY = "face-worried";
                      break;
                    case "high":
                      YY = "face-dizzy"
                  }
                  const QY = FY instanceof PQ.e;
                  let bY = (0, fY.f)(lY.message);
                  QY ? bY = ZY("general:gameFilesStalled") : lY.debugResult.gameServerUnreachable ? bY = ZY((0, LY.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, CY.f)(lY.debugResult.joinFailure) && (bY = ZY((0, CY.n)()));
                  KY = pY.NotificationProvider.showPromptPopup({
                    icon: YY,
                    title: xY.G[lY.code],
                    subtitle: (0, MY.jsxs)(MY.Fragment, {
                      children: [bY, FY instanceof Error && !QY && (0, MY.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, MY.jsx)(hY.b, {
                          errorString: FY.stack
                        })
                      })]
                    }),
                    confirmText: ZY("general:tryAgain"),
                    cancelText: ZY("general:cancel")
                  }).getResult().then((YY => !0 === YY))
                }
                KY.then((YY => {
                  if (YY) {
                    (0, HY.l)(qY);
                    const YY = rQ(cY.gameNameWithVariation, cY.lobbyName, cY.review, BY);
                    "low" === vY ? jY(YY) : (0, AY.reloadBloxd)(YY)
                  }
                })), VY.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), eQ()
              } else {
                const {
                  gameNameWithVariation: QY,
                  lobbyName: bY
                } = YY.getValue();
                NY.current = {
                  gameNameWithVariation: QY,
                  lobbyName: bY
                };
                const lY = rQ(QY, bY, cY.review);
                jY(lY, {
                  replace: !0
                })
              }
          })).catch((YY => {
            if (!AQ()) return;
            DY.n.Rp("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const QY = (0, uY.h)();
            pY.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, MY.jsxs)(MY.Fragment, {
                children: [ZY("homePage:pleaseCopyError"), (0, MY.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, MY.jsx)(hY.b, {
                    errorString: YY.stack
                  })
                })]
              }),
              confirmText: ZY("general:tryAgain"),
              cancelText: ZY("general:cancel")
            }).getResult().then((YY => {
              !0 === YY && (0, AY.reloadBloxd)(rQ(cY.gameNameWithVariation, cY.lobbyName, cY.review, QY))
            })), eQ()
          })) : "discordLogin" === QY ? ((0, PY.d)(), (0, yY.navigateToHomePage)()) : jY(-1))
        }), AQ), () => {
          DQ = !0
        }
      }), [FY, bY.search, bY.pathname, XY]), (0, qY.useEffect)((() => {
        const YY = "inGame" === WY && (0, cY.l)();
        EY.disableFullscreen && (0, jY.e)() ? (0, jY.m)() : EY.disableFullscreen || !(0, jY.i)() || YY || (0, jY.v)({
          automatic: !0
        })
      }), [WY, EY]), (0, qY.useEffect)((() => {
        "inGame" === WY && jQ()
      }), [WY, EY]), (0, qY.useEffect)((() => {
        if ("inGame" !== WY) return;
        const YY = (0, KQ.z)(jQ),
          QY = (0, DY.p)("appManagerUpdated|isTouchScreen", jQ),
          bY = ((0, KQ.s)() && mQ(), (0, KQ.z)((YY => {
            YY && mQ()
          })));
        return () => {
          YY(), QY(), bY()
        }
      }), [WY]);
      const RY = function(YY) {
          const QY = (0, HY.j)(YY),
            [bY, lY] = (0, qY.useState)(0),
            [vY, VY] = (0, qY.useState)(!1);
          (0, BY.e)("gameJoined", (() => {
            (0, HY.j)(HY.d.get("gameState")) && (lY((YY => YY + 1)), VY(!0))
          })), (0, qY.useEffect)((() => {
            QY || VY(!1)
          }), [QY]);
          const yY = "inGame" === YY;
          return {
            mounted: yY || QY && vY,
            shown: yY,
            key: bY
          }
        }(WY),
        SY = function() {
          const [, YY] = (0, qY.useState)(0);
          return (0, qY.useEffect)((() => {
            if (void 0 !== vY.JoinWaitPrewarm) return;
            let QY = !0;
            return vY.inGameUiLibrariesPromise.then((() => {
              QY && YY((YY => YY + 1))
            }), (() => {})), () => {
              QY = !1
            }
          }), []), vY.JoinWaitPrewarm
        }();
      return (0, MY.jsxs)(MY.Fragment, {
        children: [(0, HY.j)(WY) && void 0 !== SY && (0, MY.jsx)(SY, {}), RY.mounted && (0, MY.jsx)(vY.InGameUi, {
          shown: RY.shown
        }, RY.key)]
      })
    }
  },
  12179: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => xY,
      e: () => KY
    });
    var lY = bY(720),
      HY = bY(912),
      vY = bY(753),
      qY = bY(1354),
      BY = bY(425),
      VY = bY(2547),
      yY = bY(2969),
      pY = bY(1956),
      ZY = bY(1776),
      fY = bY(1447),
      CY = bY(12170),
      oY = bY(1968),
      FY = bY(1991);

    function xY(YY, QY) {
      const bY = !0 === QY.debugResult.gameRefused,
        vY = bY || QY.code === lY.l.REQUEST_TO_MATCHMAKING ? (0, CY.o)(QY.message) : null;
      if (null !== vY) return AY(YY, YY((0, CY.s)(vY)), YY(CY.p[vY])), !0;
      if (bY) return async function(YY) {
        const {
          gameNameWithVariation: QY,
          lobbyName: bY,
          shownLobbyName: lY
        } = VY.gameBridge.latest("connectedGame"), HY = "classic" === QY && (0, BY.x)(bY) ? lY : await (0, yY.f)(YY, QY, bY);
        return "" !== HY ? YY("general:cantJoinGame", {
          game: HY
        }) : YY("general:cantJoinThisGame")
      }(YY).then((bY => {
        AY(YY, bY, QY.message)
      })), !0;
      const {
        joinFailure: qY
      } = QY.debugResult, pY = "refused" === (null === qY || void 0 === qY ? void 0 : qY.at) ? qY.code : null;
      return pY === HY.e.reviewLobbyEmpty.code ? (AY(YY, YY("general:cantJoinThisGame"), HY.e.reviewLobbyEmpty.text), !0) : pY === HY.e.schematicNotPublished.code ? (async function(YY, QY) {
        const bY = eY(),
          lY = await GY(bY);
        if (null === lY || lY.gamePublished || !await async function(YY) {
            const QY = await fY.userContextManager.getCurrentUserContext();
            return !QY.playerHasRank("developer") || QY.getPlayerName() === YY.owner.name
          }(lY)) return void AY(YY, YY("general:cantJoinThisGame"), QY);
        await DY(YY, "rocket-launch", YY("studio:gameNotPublishedTitle", {
          game: lY.name
        }), YY("studio:publishInStudio"), bY)
      }(YY, QY.message), !0) : (pY === HY.e.schematicBanned.code || pY === HY.e.customGameTakenDown.code) && (GY(eY()).then((QY => {
        KY(YY, QY)
      })), !0)
    }

    function KY(YY, QY) {
      !0 !== (null === QY || void 0 === QY ? void 0 : QY.takenDown) ? AY(YY, YY("general:cantJoinThisGame"), HY.e.customGameTakenDown.text) : DY(YY, "lock", YY("studio:gameTakenDownTitle", {
        game: QY.name
      }), YY("studio:viewInStudio"), QY.schematicId)
    }

    function eY() {
      return (0, vY.x)(VY.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function DY(YY, QY, bY, lY, HY) {
      !0 === await ZY.NotificationProvider.showPromptPopup({
        icon: QY,
        title: bY,
        confirmText: lY,
        cancelText: YY("general:cancel")
      }).getResult() && (0, oY.navigatePreserveSearch)((0, FY.u)((0, qY.e)(HY), "manage"))
    }
    async function GY(YY) {
      try {
        return await pY.c.getGame(await fY.userContextManager.getCurrentUserContext(), YY, !0)
      } catch (QY) {
        return (0, pY.d)(QY) || console.error(`Failed to get game ${YY}`, QY), null
      }
    }

    function AY(YY, QY, bY) {
      ZY.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: QY,
        subtitle: bY,
        confirmText: YY("general:ok"),
        cancelText: ""
      })
    }
  },
  12185: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => FY,
      e: () => oY,
      h: () => CY,
      j: () => fY
    });
    const lY = {
      reason: "matchNotKept"
    };
    const HY = "replays/m/",
      vY = "A-Za-z0-9_",
      qY = new RegExp(`^${HY.replace(/\//g,"\\/")}\\d{8}\\/[${vY}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var BY = bY(720),
      VY = bY(1956),
      yY = bY(118),
      pY = bY(1447),
      ZY = bY(12191);

    function fY() {
      const YY = yY.currentUrl.getSearchParam(yY.MATCH_REPLAY_PARAM);
      return null === YY ? null : (yY.currentUrl.removeSearchParam(yY.MATCH_REPLAY_PARAM), function(YY) {
        return "string" === typeof YY && qY.test(YY)
      }(YY) ? YY : null)
    }

    function CY() {
      return yY.currentUrl.getSearchParam(yY.MATCH_REPLAY_PARAM)
    }

    function oY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : CY();
      if (null === QY) return YY;
      const bY = new URL(YY, window.location.origin);
      return bY.searchParams.set(yY.MATCH_REPLAY_PARAM, QY), bY.pathname + bY.search + bY.hash
    }
    async function FY(YY) {
      (0, ZY.k)(ZY.e.matchDownloading);
      try {
        return {
          bytes: await VY.c.getMatchReplay(await pY.userContextManager.getCurrentUserContext(), YY),
          source: {
            fileName: YY.slice(YY.lastIndexOf("/") + 1)
          }
        }
      } catch (bY) {
        const YY = bY instanceof BY.d && 435 === bY.httpCode && ("object" === typeof(QY = bY.responseBody) && null !== QY && QY.reason === lY.reason) ? ZY.e.matchNotKept : ZY.e.matchDownloadFailed;
        throw new Error(YY.text, {
          cause: bY
        })
      } finally {
        (0, ZY.i)(ZY.e.matchDownloading)
      }
      var QY
    }
  },
  12191: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      i: () => yY,
      k: () => pY,
      l: () => VY
    });
    var lY = bY(18);
    const HY = 1500,
      vY = 1e3,
      qY = {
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
      BY = new Set(Object.values(qY).filter((YY => "Error" === YY.type)).map((YY => YY.text)));

    function VY(YY) {
      return YY instanceof Error && BY.has(YY.message) ? YY.message : void 0
    }

    function yY(YY) {
      lY.n.Rp("hideBottomMessage", YY.text)
    }

    function pY(YY) {
      var QY;
      const bY = null !== (QY = YY.timeoutMs) && void 0 !== QY ? QY : "Error" === YY.type ? HY : vY;
      lY.n.Rp("showBottomMessage", {
        message: YY.text,
        timeoutLength: bY,
        type: YY.type
      })
    }
  },
  12228: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => VY,
      f: () => qY,
      i: () => BY,
      k: () => vY
    });
    let lY = Promise.resolve(),
      HY = !1;

    function vY(YY) {
      lY = YY, HY = !1;
      const QY = () => {
        lY === YY && (HY = !1)
      };
      YY.then(QY, QY)
    }

    function qY() {
      return lY
    }

    function BY() {
      HY = !0
    }

    function VY() {
      return HY
    }
  },
  12170: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => vY,
      f: () => VY,
      j: () => qY,
      n: () => pY,
      o: () => ZY,
      p: () => CY,
      s: () => fY
    });
    var lY = bY(912),
      HY = bY(6793);

    function vY(YY) {
      return qY(YY) === lY.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function qY(YY) {
      return "object" === typeof YY && null !== YY ? YY.code : void 0
    }
    const BY = new Set([lY.e.failedConnectionArgs.code, lY.e.failedConnectionArgs2.code, lY.e.failedConnectionArgs4.code, lY.e.failedConnectionArgs5.code]);

    function VY(YY) {
      return "refused" === (null === YY || void 0 === YY ? void 0 : YY.at) && BY.has(YY.code)
    }
    let yY = 0;

    function pY() {
      return yY++, 1 === yY ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function ZY(YY) {
      var QY;
      return null !== (QY = Object.keys(HY.d).find((QY => HY.d[QY] === YY))) && void 0 !== QY ? QY : null
    }

    function fY(YY) {
      return "notWhitelisted" === YY ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const CY = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12235: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => qY
    });
    var lY = bY(16),
      HY = bY(1192),
      vY = bY(105);

    function qY() {
      const YY = lY.d.get("clientEscMenuOptions");
      return lY.d.get("isTouchScreen") || (0, vY.isMobile)() ? (0, HY.v)(YY) : YY.mouseSensitivity
    }
  },
  12164: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => yY,
      f: () => VY
    });
    var lY = bY(446);

    function HY(YY) {
      if (!YY.startsWith("{")) return YY;
      let QY;
      try {
        QY = JSON.parse(YY)
      } catch {
        return YY
      }
      return function(YY) {
        if (null === (0, lY._d)(YY)) return !1;
        const {
          params: QY
        } = YY;
        return void 0 === QY || "object" === typeof QY && null !== QY && Object.values(QY).every((YY => "string" === typeof YY))
      }(QY) ? QY : YY
    }
    var vY = bY(1517),
      qY = bY(1561);

    function BY(YY) {
      return (0, vY.w)(qY.g.get().getCurrentLanguageCode(), YY.translationKey, YY.params)
    }

    function VY(YY) {
      const QY = HY(YY);
      return "string" === typeof QY ? QY : BY(QY)
    }

    function yY(YY) {
      const QY = HY(YY);
      return "string" === typeof QY ? QY : BY({
        translationKey: "moderation:kicked",
        params: {
          reason: BY(QY)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);