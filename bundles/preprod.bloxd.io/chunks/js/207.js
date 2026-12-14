export const id = 207;
export const ids = [207];
export const modules = {
  11674: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Kw
    });
    var dT = NT(1901),
      yT = NT(26),
      rT = NT(6734),
      xT = NT(78),
      YT = NT(1826);
    var GT = NT(2496),
      oT = NT(1891),
      VT = NT(1720),
      hT = NT(1414),
      mT = NT(11678),
      WT = NT(11687),
      BT = NT(11694),
      FT = NT(2918),
      RT = NT(714),
      ST = NT(1345),
      AT = NT(1407),
      DT = NT(32),
      MT = NT(1466),
      uT = NT(2230),
      fT = NT(120),
      kT = NT(792),
      XT = NT(2772),
      UT = NT(1693),
      lT = NT(1820),
      bT = NT(5965),
      gT = NT(6480),
      eT = NT(6318),
      LT = NT(6212),
      ET = NT(5785),
      iT = NT(2938),
      cT = NT(136),
      KT = NT(11699),
      jT = NT(143),
      PT = NT(421),
      qT = NT(741),
      zT = NT(6235),
      sT = NT(414),
      aT = NT(1876),
      pT = NT(1725),
      nT = NT(11716),
      vT = NT(5621),
      JT = NT(1513);

    function OT() {
      (0, xT.useEffect)((() => {
        vT.i.skipPlayWait()
      }), [])
    }

    function CT(TT) {
      let {
        onApply: wT,
        onSkip: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return OT(), (0, JT.jsx)(pT.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, JT.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [dT("customTexturePack:downloadPrompt"), (0, JT.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: dT("customTexturePack:authorWarning")
          }), (0, JT.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: dT("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: wT
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: NT
        }
      })
    }

    function ZT(TT) {
      let {
        onRetry: wT,
        onSkip: NT
      } = TT;
      return OT(), (0, JT.jsx)(pT.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: wT
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: NT
        }
      })
    }
    async function IT(TT, wT) {
      let NT = !1;
      const dT = VT.NotificationProvider.showCustomPopup({
          body: wT => TT((() => {
            NT = !0, wT()
          }), wT),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        yT = () => {
          dT.tearDownNotification()
        };
      return null === wT || void 0 === wT || wT.addEventListener("abort", yT, {
        once: !0
      }), await dT.getResult(), null === wT || void 0 === wT || wT.removeEventListener("abort", yT), NT && !(null !== wT && void 0 !== wT && wT.aborted)
    }

    function tT() {
      return IT(((TT, wT) => (0, JT.jsx)(CT, {
        onApply: TT,
        onSkip: wT
      })))
    }
    tT.failed = (TT, wT) => {
      return (0, aT.h)(wT) ? Promise.resolve(!1) : IT(((TT, wT) => (0, JT.jsx)(ZT, {
        onRetry: TT,
        onSkip: wT
      })), NT);
      var NT
    };
    let QT = {
      wanted: !1
    };
    let HT = null;

    function Tw(TT) {
      TT.setGamePackConfirm(tT), HT = TT
    }
    var ww = NT(1187),
      Nw = NT(6221),
      dw = NT(6205),
      yw = NT(2309),
      rw = NT(11719),
      xw = NT(2279),
      Yw = NT(11721),
      Gw = NT(2834),
      ow = NT(11723),
      Vw = NT(6013);
    class hw extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var mw = NT(6819),
      Ww = NT(11731),
      Bw = NT(1553),
      Fw = NT(2221),
      Rw = NT(11738),
      Sw = NT(1125),
      Aw = NT(11745),
      Dw = NT(1870),
      Mw = NT(1145),
      uw = NT(3160),
      fw = NT(926);

    function kw() {
      !(0, fw.e)("portrait_fov_v1") && (0, Mw.i)() && ((0, fw.j)("portrait_fov_v1"), (0, uw.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Dw.flushClientAnalyticsEvents)())
    }
    var Xw = NT(1118);

    function Uw(TT, wT, NT) {
      let dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KT.i)();
      const yT = (0, KT.f)((0, cT.c)(TT, wT), dT);
      return void 0 === NT ? yT : (0, cT.k)(yT, NT)
    }

    function lw() {
      GT.gameBridge.send("setLookSensitivity", (0, Aw.d)())
    }
    const bw = 45e3;

    function gw(TT) {
      return FT.d.setupDiscordLobby(TT, "classic").then((() => ({
        next: "matchmake",
        discordContext: TT
      }))).catch((TT => (console.error("Failed to setup discord lobby", TT), {
        next: "back"
      })))
    }

    function ew(TT) {
      switch (TT.next) {
        case "joinWithContext":
          return gw(TT.discordContext);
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

    function Lw(TT) {
      if (null === TT || void 0 === TT || !TT.isError()) return !1;
      const wT = TT.asError();
      return wT.code === RT.r.REQUEST_TO_MATCHMAKING && !(0, Fw.b)(wT.debugResult.error)
    }

    function Ew(TT) {
      return !0 === (null === TT || void 0 === TT ? void 0 : TT.isError()) && !0 === TT.asError().debugResult.serverWaitEnded
    }
    async function iw(TT, wT, NT, dT) {
      const xT = (0, mw.H)(wT);
      async function YT(TT, wT, NT, YT) {
        if (YT.aborted) return null;
        null === yT.b.get("gameEntrySource") && (0, yT.f)("directPlayUrl"), (0, nT.loadWasmPlay)().catch((() => {})), yT.b.set({
          gameState: "findingLobby"
        }), DT.h.Xh("loadingScreenState", "loadingPage:findingLobby");
        const oT = await ST.userContextManager.getCurrentUserContext();
        oT.markTrafficCodeWanted(), oT.playerHasRank("admin") || GT.gameBridge.send("setRequestedReview", null), GT.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: wT,
          discordContext: TT instanceof PT.g ? TT.getSerialisableParams() : null
        });
        const VT = vT.i.playInputAt();
        (0, yw.g)(null !== VT && void 0 !== VT ? VT : performance.now()), dT.fromTap = null !== VT, dT.mark("phase_join_started");
        const hT = await async function(TT, wT, NT, dT, yT, xT, YT) {
          try {
            await (0, Xw.m)(rT.reqLibsLoadedPromise, bw, "Required libraries timed out")
          } catch (GT) {
            const TT = GT instanceof Xw.g ? `Required libraries still loading after ${bw/1e3} s: ${(0,rT.requiredLibsPending)().join(", ")}` : GT.toString();
            return MT.c.errorWithCode(TT, RT.r.LOAD_REQUIRED_LIBS, {
              error: GT,
              severity: "medium"
            })
          }
          return DT.h.Xh("matchmakeAndPlayStepCompleted", {
            step: RT.r.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), YT.mark("phase_libs"), (0, rT.matchmakeAndPlayMaybeUnloaded)(TT, wT, NT, dT, yT, xT, YT)
        }(TT, wT, NT, oT, YT, xT, dT), mT = hT.isError() ? hT.asError() : null;
        if (YT.aborted) return mT && (0, Yw.f)(hT), GT.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== mT && void 0 !== mT && mT.debugResult.Vd) return console.log("Join cancelled:", mT.message), null;
        if (mT) return hT;
        const {
          gameNameWithVariation: WT,
          lobbyName: BT
        } = hT.getValue();
        return lw(), (0, Bw.$)().setGameViewShown(!0), oT.recordJoin(WT, BT), (0, zT.h)(WT), (0, UT.U)(), hT
      }
      return xT && (0, yT.f)("updateRejoin"), (0, Gw.k)((async yT => {
        dT.mark("phase_prepared");
        const rT = AT.l.waitOnCheckFromPlay();
        try {
          var oT;
          let dT = TT,
            rT = await YT(dT, wT, NT, yT);
          for (let TT = 0; xT && TT < mw.i; TT++) {
            if (Ew(rT)) {
              if ("string" !== typeof dT || !(0, sT.z)(dT)) break;
              TT = mw.i - 1, (0, Ww.m)(yT)
            }
            if (!Lw(rT) || !await (0, mw.I)((0, mw.o)(TT), yT)) break;
            dT = (0, mw.r)(dT, TT + 1, "string" === typeof dT && (0, sT.z)(dT)), rT = await YT(dT, wT, NT, yT)
          }
          return null !== (oT = rT) && void 0 !== oT && oT.isError() && (0, Yw.f)(rT), rT
        } catch (VT) {
          if ((0, xw.reportClientError)("matchmake_failed", VT, "unexpected"), GT.gameBridge.send("leaveGame", {
              reloadPath: yT.aborted ? null : "/"
            }), yT.aborted) return null;
          throw VT
        } finally {
          rT()
        }
      }), (async TT => {
        var NT;
        if (xT) return;
        const dT = (0, UT.E)();
        null !== dT && (await dT, TT.aborted) || (null !== (NT = jT.c[wT]) && void 0 !== NT && NT.playAdBeforeMatchmaking ? (vT.i.skipPlayWait(), await new Promise((TT => {
          (0, UT.qb)((() => {
            TT(!0)
          }), "video_start")
        }))) : (0, UT.qb)((() => {}), "video_start"))
      }))
    }

    function Kw() {
      const {
        t: TT
      } = (0, hT.G)(), wT = (0, oT.useNavigatePreserveSearch)(), NT = (0, dT.z)(), FT = (0, dT.F)(), AT = (0, xT.useRef)({
        t: TT,
        navigate: wT
      });
      AT.current = {
        t: TT,
        navigate: wT
      };
      const cT = (0, xT.useRef)("");
      cT.current = NT.pathname + NT.search;
      const {
        gameState: PT,
        clientEscMenuOptions: zT
      } = (0, yT.i)(["gameState", "clientEscMenuOptions"]), aT = (0, xT.useRef)(null), pT = (0, xT.useRef)(!1), OT = (0, xT.useRef)(!1), [CT, ZT] = (0, xT.useState)(0);
      (0, YT.i)(Bw.e, (() => {
        OT.current = !0, ZT((TT => TT + 1))
      })), (0, xT.useEffect)((() => () => {
        DT.h.Xh("leftPlayPage")
      }), []), (0, Gw.o)(), (0, Gw.p)(), (0, xT.useEffect)((() => {
        let TT = !0;
        return (0, nT.loadWasmPlay)().then((wT => {
          TT && Tw(wT)
        })).catch((() => {})), () => {
          var wT;
          TT = !1, QT.wanted = !1, null === (wT = HT) || void 0 === wT || wT.setGamePackConfirm(null), HT = null
        }
      }), []), (0, xT.useEffect)((() => {
        var TT, wT, dT, xT;
        const YT = OT.current;
        OT.current = !1;
        const {
          t: hT,
          navigate: lT
        } = AT.current, bT = (0, ww.n)(FT, NT.search);
        if (FT.lobbyName && !new URLSearchParams(NT.search).has("lobby")) return void lT(Uw(bT.gameNameWithVariation, bT.lobbyName, bT.review), {
          replace: !0
        });
        let PT = Promise.resolve({
          next: "matchmake"
        });
        const zT = (0, ww.e)(NT.pathname, bT.lobbyName, yT.b.get("discordContext"));
        if (NT.pathname === ww.d) {
          if (null === zT) return void lT("/")
        } else if (!bT.gameNameWithVariation || !(0, sT.w)(bT.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${bT.gameNameWithVariation}`), void lT(-1);
        const CT = aT.current;
        if (!YT && null !== CT && bT.gameNameWithVariation === CT.gameNameWithVariation && bT.lobbyName === CT.lobbyName) return;
        if (GT.gameBridge.latest("connectedGame").replay) return void(0, Gw.j)(null);
        if ("releaseCountdown" === (null === (TT = (0, iT.j)(bT.gameNameWithVariation)) || void 0 === TT ? void 0 : TT.type)) return console.error(`Game hasn't been released yet: ${bT.gameNameWithVariation}`), void lT(-1);
        null !== zT ? PT = gw(zT) : (0, kT.isDiscordClient)() && (0, ww.h)(bT.lobbyName) && (PT = (0, ww.l)(bT.lobbyName, {
          getActivitySdk: () => UT.bloxdSdkManager.discordActivity(),
          getUserContext: () => ST.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Nw.d
        }).then(ew, (() => ({
          next: "matchmake"
        }))));
        const ZT = pT.current;
        pT.current = !1, (0, UT.P)(), GT.gameBridge.send("setRequestedReview", null !== (wT = bT.review) && void 0 !== wT ? wT : null), yT.b.set({
          gameState: "loadingScreen"
        });
        const IT = function() {
            QT.wanted = !1;
            const TT = {
              wanted: !0
            };
            return QT = TT, () => TT.wanted
          }(),
          tT = new rw.d,
          HT = bT.gameNameWithVariation,
          xw = void 0 !== HT && (0, qT.l)(HT);
        let Yw = Promise.resolve();
        if (HT) {
          const TT = Promise.all([(0, nT.loadWasmPlay)(), ST.userContextManager.getCurrentUserContext()]).then((TT => {
            let [wT, NT] = TT;
            if (tT.mark("phase_pack_begin"), IT()) return (0, Rw.f)(), Tw(wT), wT.packForGame(HT, NT, IT)
          })).catch((TT => {
            console.error("Failed to check for custom texture pack", TT)
          })).then((() => {
            tT.mark("phase_pack")
          }));
          Yw = TT;
          const wT = xw ? TT : (0, nT.loadWasmPlay)().catch((() => {})),
            NT = PT;
          PT = wT.then((() => NT))
        }(0, Rw.i)(Yw);
        const mw = {
          game: bT.gameNameWithVariation,
          custom: xw,
          lobbyName: null !== (dT = bT.lobbyName) && void 0 !== dT ? dT : null,
          direct: null !== bT.directJoinVmUrl && void 0 !== bT.directJoinVmUrl,
          discord: null !== zT || (0, ww.h)(bT.lobbyName),
          adBeforeMatchmaking: void 0 !== HT && !0 === (null === (xT = jT.c[HT]) || void 0 === xT ? void 0 : xT.playAdBeforeMatchmaking),
          afterAnother: null !== aT.current || (0, Gw.d)()
        };
        (0, ow.j)(null), (0, Vw.d)();
        const Ww = void 0 === (Bw = mw).game || Bw.custom || Bw.direct || Bw.discord || Bw.adBeforeMatchmaking || Bw.afterAnother ? null : () => {
          (0, yw.e)(function() {
            var TT;
            return null !== (TT = vT.i.playInputAt()) && void 0 !== TT ? TT : performance.now()
          }()),
          function(TT, wT, NT, dT) {
            const yT = (0, ow.f)();
            rT.matchmakingLibrariesPromise.then((TT => {
              TT.loadGameAheadOfCode(wT, dT)
            })).catch((() => {})), (0, ow.j)({
              key: (0, ow.e)(TT, wT),
              settled: Promise.all([rT.matchmakingLibrariesPromise, ST.userContextManager.getCurrentUserContext()]).then((dT => {
                let [rT, xT] = dT;
                if ((0, ow.f)() !== yT) throw new hw;
                return NT.mark("phase_ahead_sent"), rT.matchmakeForAhead(TT, wT, xT).then((TT => (NT.markAnswer("ahead", TT), TT)))
              })).catch((TT => ({
                result: TT instanceof hw ? MT.c.errorWithCode(TT.message, RT.r.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Vd: !0
                }) : MT.c.errorWithCode(String(TT), RT.r.REQUEST_TO_MATCHMAKING, {
                  error: TT,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(mw.lobbyName, mw.game, tT, uw)
        };
        var Bw;
        const Sw = null !== aT.current;
        aT.current = null, (0, Gw.j)(null);
        const Aw = () => {
          ZT || GT.gameBridge.latest("connectedGame").review ? (0, oT.navigateToHomePage)() : (pT.current = Sw, lT(-1))
        };
        let Dw = !1;
        const Mw = NT.pathname + NT.search,
          uw = () => !Dw && cT.current === Mw;
        return (0, ow.b)(PT, Ww, (TT => {
          let {
            next: wT,
            discordContext: NT
          } = TT;
          uw() && (tT.mark("phase_gate"), "matchmake" === wT ? iw(null !== NT && void 0 !== NT ? NT : bT.lobbyName, NT ? "classic" : bT.gameNameWithVariation, bT.directJoinVmUrl, tT).then((TT => {
            if (null !== TT && uw())
              if (TT.isError()) {
                var wT, NT;
                const dT = TT.asError(),
                  rT = null !== (wT = dT.debugResult.severity) && void 0 !== wT ? wT : "high";
                if (DT.h.Xh("joinFailed", {
                    step: null !== (NT = dT.code) && void 0 !== NT ? NT : null,
                    severity: rT
                  }), (0, Fw.b)(dT.debugResult.error)) return void Fw.d.reload();
                if (dT.code === RT.r.SHADER_PACK) return void(0, dw.c)(dT.message, lT);
                const xT = yT.b.get("gameEntrySource"),
                  YT = (0, KT.i)(),
                  oT = dT.code === RT.r.INITIALISE_WEBGL ? (0, eT.c)() : null,
                  {
                    error: FT
                  } = dT.debugResult;
                let ST;
                if ((0, BT.e)(hT, dT)) ST = Promise.resolve(!1);
                else if (null !== oT) ST = (0, eT.j)(oT);
                else if (FT instanceof ET.u) ST = (0, LT.h)(FT);
                else {
                  let TT;
                  switch (rT) {
                    case "low":
                      TT = "face-diagonal-mouth";
                      break;
                    case "medium":
                      TT = "face-worried";
                      break;
                    case "high":
                      TT = "face-dizzy"
                  }
                  const wT = FT instanceof Xw.g;
                  let NT = (0, mT.f)(dT.message);
                  wT ? NT = hT("general:gameFilesStalled") : dT.debugResult.gameServerUnreachable ? NT = hT((0, fT.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, WT.g)(dT.debugResult.joinFailure) && (NT = hT((0, WT.k)()));
                  ST = VT.NotificationProvider.showPromptPopup({
                    icon: TT,
                    title: RT.N[dT.code],
                    subtitle: (0, JT.jsxs)(JT.Fragment, {
                      children: [NT, FT instanceof Error && !wT && (0, JT.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, JT.jsx)(gT.c, {
                          errorString: FT.stack
                        })
                      })]
                    }),
                    confirmText: hT("general:tryAgain"),
                    cancelText: hT("general:cancel")
                  }).getResult().then((TT => !0 === TT))
                }
                ST.then((TT => {
                  if (TT) {
                    (0, yT.f)(xT);
                    const TT = Uw(bT.gameNameWithVariation, bT.lobbyName, bT.review, YT);
                    "low" === rT ? lT(TT) : (0, uT.reloadBloxd)(TT)
                  }
                })), GT.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Aw()
              } else {
                const {
                  gameNameWithVariation: wT,
                  lobbyName: NT
                } = TT.getValue();
                aT.current = {
                  gameNameWithVariation: wT,
                  lobbyName: NT
                };
                const dT = Uw(wT, NT, bT.review);
                lT(dT, {
                  replace: !0
                })
              }
          })).catch((TT => {
            if (!uw()) return;
            DT.h.Xh("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const wT = (0, KT.i)();
            VT.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, JT.jsxs)(JT.Fragment, {
                children: [hT("homePage:pleaseCopyError"), (0, JT.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, JT.jsx)(gT.c, {
                    errorString: TT.stack
                  })
                })]
              }),
              confirmText: hT("general:tryAgain"),
              cancelText: hT("general:cancel")
            }).getResult().then((TT => {
              !0 === TT && (0, uT.reloadBloxd)(Uw(bT.gameNameWithVariation, bT.lobbyName, bT.review, wT))
            })), Aw()
          })) : "discordLogin" === wT ? ((0, XT.e)(), (0, oT.navigateToHomePage)()) : lT(-1))
        }), uw), () => {
          Dw = !0
        }
      }), [FT, NT.search, NT.pathname, CT]), (0, xT.useEffect)((() => {
        const TT = "inGame" === PT && (0, bT.m)();
        zT.disableFullscreen && (0, lT.d)() ? (0, lT.i)() : zT.disableFullscreen || !(0, lT.h)() || TT || (0, lT.n)({
          automatic: !0
        })
      }), [PT, zT]), (0, xT.useEffect)((() => {
        "inGame" === PT && lw()
      }), [PT, zT]), (0, xT.useEffect)((() => {
        if ("inGame" !== PT) return;
        const TT = (0, Sw.y)(lw),
          wT = (0, DT.i)("appManagerUpdated|isTouchScreen", lw),
          NT = ((0, Sw.r)() && kw(), (0, Sw.y)((TT => {
            TT && kw()
          })));
        return () => {
          TT(), wT(), NT()
        }
      }), [PT]), (0, xT.useEffect)((() => {
        "inGame" !== PT && yT.b.set({
          openInGameMenuName: null
        })
      }), [PT]);
      const IT = function(TT) {
          const wT = (0, yT.e)(TT),
            [NT, dT] = (0, xT.useState)(0),
            [rT, GT] = (0, xT.useState)(!1);
          (0, YT.i)("gameJoined", (() => {
            (0, yT.e)(yT.b.get("gameState")) && (dT((TT => TT + 1)), GT(!0))
          })), (0, xT.useEffect)((() => {
            wT || GT(!1)
          }), [wT]);
          const oT = "inGame" === TT;
          return {
            mounted: oT || wT && rT,
            shown: oT,
            key: NT
          }
        }(PT),
        tT = function() {
          const [, TT] = (0, xT.useState)(0);
          return (0, xT.useEffect)((() => {
            if (void 0 !== rT.JoinWaitPrewarm) return;
            let wT = !0;
            return rT.inGameUiLibrariesPromise.then((() => {
              wT && TT((TT => TT + 1))
            }), (() => {})), () => {
              wT = !1
            }
          }), []), rT.JoinWaitPrewarm
        }();
      return (0, JT.jsxs)(JT.Fragment, {
        children: [(0, yT.e)(PT) && void 0 !== tT && (0, JT.jsx)(tT, {}), IT.mounted && (0, JT.jsx)(rT.InGameUi, {
          shown: IT.shown
        }, IT.key)]
      })
    }
  },
  11694: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => RT,
      g: () => ST
    });
    var dT = NT(714),
      yT = NT(884),
      rT = NT(741),
      xT = NT(1290),
      YT = NT(414),
      GT = NT(2496),
      oT = NT(2938),
      VT = NT(1876),
      hT = NT(1720),
      mT = NT(1345),
      WT = NT(11687),
      BT = NT(1891),
      FT = NT(1920);

    function RT(TT, wT) {
      const NT = !0 === wT.debugResult.gameRefused,
        rT = NT || wT.code === dT.r.REQUEST_TO_MATCHMAKING ? (0, WT.m)(wT.message) : null;
      if (null !== rT) return uT(TT, TT((0, WT.p)(rT)), TT(WT.o[rT])), !0;
      if (NT) return async function(TT) {
        const {
          gameNameWithVariation: wT,
          lobbyName: NT,
          shownLobbyName: dT
        } = GT.gameBridge.latest("connectedGame"), yT = "classic" === wT && (0, YT.v)(NT) ? dT : await (0, oT.g)(TT, wT, NT);
        return "" !== yT ? TT("general:cantJoinGame", {
          game: yT
        }) : TT("general:cantJoinThisGame")
      }(TT).then((NT => {
        uT(TT, NT, wT.message)
      })), !0;
      const {
        joinFailure: xT
      } = wT.debugResult, VT = "refused" === (null === xT || void 0 === xT ? void 0 : xT.at) ? xT.code : null;
      return VT === yT.c.reviewLobbyEmpty.code ? (uT(TT, TT("general:cantJoinThisGame"), yT.c.reviewLobbyEmpty.text), !0) : VT === yT.c.schematicNotPublished.code ? (async function(TT, wT) {
        const NT = AT(),
          dT = await MT(NT);
        if (null === dT || dT.gamePublished || !await async function(TT) {
            const wT = await mT.userContextManager.getCurrentUserContext();
            return !wT.playerHasRank("developer") || wT.getPlayerName() === TT.owner.name
          }(dT)) return void uT(TT, TT("general:cantJoinThisGame"), wT);
        await DT(TT, "rocket-launch", TT("studio:gameNotPublishedTitle", {
          game: dT.name
        }), TT("studio:publishInStudio"), NT)
      }(TT, wT.message), !0) : (VT === yT.c.schematicBanned.code || VT === yT.c.customGameTakenDown.code) && (MT(AT()).then((wT => {
        ST(TT, wT)
      })), !0)
    }

    function ST(TT, wT) {
      !0 !== (null === wT || void 0 === wT ? void 0 : wT.takenDown) ? uT(TT, TT("general:cantJoinThisGame"), yT.c.customGameTakenDown.text) : DT(TT, "lock", TT("studio:gameTakenDownTitle", {
        game: wT.name
      }), TT("studio:viewInStudio"), wT.schematicId)
    }

    function AT() {
      return (0, rT.s)(GT.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function DT(TT, wT, NT, dT, yT) {
      !0 === await hT.NotificationProvider.showPromptPopup({
        icon: wT,
        title: NT,
        confirmText: dT,
        cancelText: TT("general:cancel")
      }).getResult() && (0, BT.navigatePreserveSearch)((0, FT.m)((0, xT.d)(yT), "manage"))
    }
    async function MT(TT) {
      try {
        return await VT.e.getGame(await mT.userContextManager.getCurrentUserContext(), TT, !0)
      } catch (wT) {
        return (0, VT.h)(wT) || console.error(`Failed to get game ${TT}`, wT), null
      }
    }

    function uT(TT, wT, NT) {
      hT.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: wT,
        subtitle: NT,
        confirmText: TT("general:ok"),
        cancelText: ""
      })
    }
  },
  11699: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => FT,
      f: () => BT,
      i: () => WT,
      l: () => mT
    });
    const dT = {
      reason: "matchNotKept"
    };
    const yT = "replays/m/",
      rT = "A-Za-z0-9_",
      xT = new RegExp(`^${yT.replace(/\//g,"\\/")}\\d{8}\\/[${rT}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var YT = NT(714),
      GT = NT(1876),
      oT = NT(129),
      VT = NT(1345),
      hT = NT(11707);

    function mT() {
      const TT = oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM);
      return null === TT ? null : (oT.currentUrl.removeSearchParam(oT.MATCH_REPLAY_PARAM), function(TT) {
        return "string" === typeof TT && xT.test(TT)
      }(TT) ? TT : null)
    }

    function WT() {
      return oT.currentUrl.getSearchParam(oT.MATCH_REPLAY_PARAM)
    }

    function BT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WT();
      if (null === wT) return TT;
      const NT = new URL(TT, window.location.origin);
      return NT.searchParams.set(oT.MATCH_REPLAY_PARAM, wT), NT.pathname + NT.search + NT.hash
    }
    async function FT(TT) {
      (0, hT.i)(hT.e.matchDownloading);
      try {
        return {
          bytes: await GT.e.getMatchReplay(await VT.userContextManager.getCurrentUserContext(), TT),
          source: {
            fileName: TT.slice(TT.lastIndexOf("/") + 1)
          }
        }
      } catch (NT) {
        const TT = NT instanceof YT.e && 435 === NT.httpCode && ("object" === typeof(wT = NT.responseBody) && null !== wT && wT.reason === dT.reason) ? hT.e.matchNotKept : hT.e.matchDownloadFailed;
        throw new Error(TT.text, {
          cause: NT
        })
      } finally {
        (0, hT.h)(hT.e.matchDownloading)
      }
      var wT
    }
  },
  11707: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      h: () => oT,
      i: () => VT,
      j: () => GT
    });
    var dT = NT(32);
    const yT = 1500,
      rT = 1e3,
      xT = {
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
      YT = new Set(Object.values(xT).filter((TT => "Error" === TT.type)).map((TT => TT.text)));

    function GT(TT) {
      return TT instanceof Error && YT.has(TT.message) ? TT.message : void 0
    }

    function oT(TT) {
      dT.h.Xh("hideBottomMessage", TT.text)
    }

    function VT(TT) {
      var wT;
      const NT = null !== (wT = TT.timeoutMs) && void 0 !== wT ? wT : "Error" === TT.type ? yT : rT;
      dT.h.Xh("showBottomMessage", {
        message: TT.text,
        timeoutLength: NT,
        type: TT.type
      })
    }
  },
  11738: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT,
      c: () => xT,
      f: () => YT,
      i: () => rT
    });
    let dT = Promise.resolve(),
      yT = !1;

    function rT(TT) {
      dT = TT, yT = !1;
      const wT = () => {
        dT === TT && (yT = !1)
      };
      TT.then(wT, wT)
    }

    function xT() {
      return dT
    }

    function YT() {
      yT = !0
    }

    function GT() {
      return yT
    }
  },
  11687: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT,
      g: () => GT,
      i: () => xT,
      k: () => VT,
      m: () => hT,
      o: () => WT,
      p: () => mT
    });
    var dT = NT(884),
      yT = NT(6587);

    function rT(TT) {
      return xT(TT) === dT.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function xT(TT) {
      return "object" === typeof TT && null !== TT ? TT.code : void 0
    }
    const YT = new Set([dT.c.failedConnectionArgs.code, dT.c.failedConnectionArgs2.code, dT.c.failedConnectionArgs4.code, dT.c.failedConnectionArgs5.code]);

    function GT(TT) {
      return "refused" === (null === TT || void 0 === TT ? void 0 : TT.at) && YT.has(TT.code)
    }
    let oT = 0;

    function VT() {
      return oT++, 1 === oT ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function hT(TT) {
      var wT;
      return null !== (wT = Object.keys(yT.e).find((wT => yT.e[wT] === TT))) && void 0 !== wT ? wT : null
    }

    function mT(TT) {
      return "notWhitelisted" === TT ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const WT = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11745: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT
    });
    var dT = NT(26),
      yT = NT(1125),
      rT = NT(120);

    function xT() {
      const TT = dT.b.get("clientEscMenuOptions");
      return dT.b.get("isTouchScreen") || (0, rT.isMobile)() ? (0, yT.v)(TT) : TT.mouseSensitivity
    }
  },
  11678: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => oT,
      f: () => GT
    });
    var dT = NT(433);

    function yT(TT) {
      if (!TT.startsWith("{")) return TT;
      let wT;
      try {
        wT = JSON.parse(TT)
      } catch {
        return TT
      }
      return function(TT) {
        if (null === (0, dT.Pd)(TT)) return !1;
        const {
          params: wT
        } = TT;
        return void 0 === wT || "object" === typeof wT && null !== wT && Object.values(wT).every((TT => "string" === typeof TT))
      }(wT) ? wT : TT
    }
    var rT = NT(1414),
      xT = NT(1475);

    function YT(TT) {
      return (0, rT.A)(xT.f.get().getCurrentLanguageCode(), TT.translationKey, TT.params)
    }

    function GT(TT) {
      const wT = yT(TT);
      return "string" === typeof wT ? wT : YT(wT)
    }

    function oT(TT) {
      const wT = yT(TT);
      return "string" === typeof wT ? wT : YT({
        translationKey: "moderation:kicked",
        params: {
          reason: YT(wT)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);