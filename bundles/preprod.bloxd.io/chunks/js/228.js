export const id = 228;
export const ids = [228];
export const modules = {
  12967: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => UP
    });
    var Me = Ne(2034),
      qe = Ne(23),
      ye = Ne(7308),
      Ye = Ne(64),
      te = Ne(1966);
    var le = Ne(2640),
      se = Ne(2028),
      Qe = Ne(1834),
      xe = Ne(1535),
      Re = Ne(12975),
      Le = Ne(12978),
      me = Ne(12983),
      he = Ne(3112),
      ue = Ne(742),
      He = Ne(1464),
      Xe = Ne(1530),
      de = Ne(29),
      Ve = Ne(1583),
      Fe = Ne(2398),
      Se = Ne(99),
      Ze = Ne(846),
      je = Ne(2991),
      Ke = Ne(1802),
      ze = Ne(1955),
      We = Ne(6161);

    function ke() {
      (0, ze.f)();
      const ee = () => {
          setTimeout(ze.x, 0)
        },
        Pe = Pe => {
          (function(ee) {
            return !/^F\d+$/.test(ee.key) && (0, We.d)(ee)
          })(Pe) && ee()
        };
      return window.addEventListener("click", ee), window.addEventListener("keydown", Pe), () => {
        window.removeEventListener("click", ee), window.removeEventListener("keydown", Pe)
      }
    }
    var De = Ne(6448),
      Je = Ne(7016),
      ve = Ne(6831),
      pe = Ne(6745),
      Ae = Ne(6287),
      ne = Ne(3123),
      Ue = Ne(120),
      we = Ne(12989),
      Ee = Ne(124),
      Te = Ne(445),
      oe = Ne(767),
      ge = Ne(6776),
      Ge = Ne(437),
      re = Ne(2006),
      Be = Ne(1838),
      Ce = Ne(13003),
      fe = Ne(6076),
      Ie = Ne(1411);

    function ie() {
      (0, Ye.useEffect)((() => {
        fe.d.skipPlayWait()
      }), [])
    }

    function Oe(ee) {
      let {
        onApply: Pe,
        onSkip: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return ie(), (0, Ie.jsx)(Be.m, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Ie.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Me("customTexturePack:downloadPrompt"), (0, Ie.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Me("customTexturePack:authorWarning")
          }), (0, Ie.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Me("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Pe
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ne
        }
      })
    }

    function ce(ee) {
      let {
        onRetry: Pe,
        onSkip: Ne
      } = ee;
      return ie(), (0, Ie.jsx)(Be.m, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Pe
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ne
        }
      })
    }
    async function ae(ee, Pe) {
      let Ne = !1;
      const Me = Qe.NotificationProvider.showCustomPopup({
          body: Pe => ee((() => {
            Ne = !0, Pe()
          }), Pe),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        qe = () => {
          Me.tearDownNotification()
        };
      return null === Pe || void 0 === Pe || Pe.addEventListener("abort", qe, {
        once: !0
      }), await Me.getResult(), null === Pe || void 0 === Pe || Pe.removeEventListener("abort", qe), Ne && !(null !== Pe && void 0 !== Pe && Pe.aborted)
    }

    function be() {
      return ae(((ee, Pe) => (0, Ie.jsx)(Oe, {
        onApply: ee,
        onSkip: Pe
      })))
    }
    be.failed = (ee, Pe) => {
      return (0, re.e)(Pe) ? Promise.resolve(!1) : ae(((ee, Pe) => (0, Ie.jsx)(ce, {
        onRetry: ee,
        onSkip: Pe
      })), Ne);
      var Ne
    };
    let eP = {
      wanted: !1
    };
    let PP = null;

    function NP(ee) {
      ee.setGamePackConfirm(be), PP = ee
    }
    var MP = Ne(1210),
      qP = Ne(6766),
      yP = Ne(6733),
      YP = Ne(2459),
      tP = Ne(13010),
      lP = Ne(2429),
      sP = Ne(13012),
      QP = Ne(3044),
      xP = Ne(13020),
      RP = Ne(6521);
    class LP extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var mP = Ne(7378),
      hP = Ne(13025),
      uP = Ne(1668),
      HP = Ne(2393),
      XP = Ne(13029),
      dP = Ne(1150),
      VP = Ne(13033),
      FP = Ne(2e3),
      SP = Ne(1167),
      ZP = Ne(3337),
      jP = Ne(827);

    function KP() {
      !(0, jP.h)("portrait_fov_v1") && (0, SP.i)() && ((0, jP.m)("portrait_fov_v1"), (0, ZP.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, FP.flushClientAnalyticsEvents)())
    }
    var zP = Ne(1136);

    function WP(ee, Pe, Ne) {
      let Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, we.h)();
      const qe = (0, we.g)((0, Ue.c)(ee, Pe), Me);
      return void 0 === Ne ? qe : (0, Ue.p)(qe, Ne)
    }

    function kP() {
      le.gameBridge.send("setLookSensitivity", (0, VP.e)())
    }
    const DP = 45e3;

    function JP(ee) {
      return he.c.setupDiscordLobby(ee, "classic").then((() => ({
        next: "matchmake",
        discordContext: ee
      }))).catch((ee => (console.error("Failed to setup discord lobby", ee), {
        next: "back"
      })))
    }

    function vP(ee) {
      switch (ee.next) {
        case "joinWithContext":
          return JP(ee.discordContext);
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

    function pP(ee) {
      if (null === ee || void 0 === ee || !ee.isError()) return !1;
      const Pe = ee.asError();
      return Pe.code === ue.m.REQUEST_TO_MATCHMAKING && !(0, HP.d)(Pe.debugResult.error)
    }

    function AP(ee) {
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isError()) && !0 === ee.asError().debugResult.serverWaitEnded
    }
    async function nP(ee, Pe, Ne, Me) {
      const Ye = (0, mP.H)(Pe);
      async function te(ee, Pe, Ne, te) {
        if (te.aborted) return null;
        null === qe.d.get("gameEntrySource") && (0, qe.l)("directPlayUrl"), (0, Ce.loadWasmPlay)().catch((() => {})), qe.d.set({
          gameState: "findingLobby"
        }), de.l.Dx("loadingScreenState", "loadingPage:findingLobby");
        const se = await He.userContextManager.getCurrentUserContext();
        se.markTrafficCodeWanted(), se.playerHasRank("admin") || le.gameBridge.send("setRequestedReview", null), le.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Pe,
          discordContext: ee instanceof Te.h ? ee.getSerialisableParams() : null
        });
        const Qe = fe.d.playInputAt();
        (0, YP.h)(null !== Qe && void 0 !== Qe ? Qe : performance.now()), Me.fromTap = null !== Qe, Me.mark("phase_join_started");
        const xe = await async function(ee, Pe, Ne, Me, qe, Ye, te) {
          try {
            await (0, zP.m)(ye.reqLibsLoadedPromise, DP, "Required libraries timed out")
          } catch (le) {
            const ee = le instanceof zP.h ? `Required libraries still loading after ${DP/1e3} s: ${(0,ye.requiredLibsPending)().join(", ")}` : le.toString();
            return Ve.e.errorWithCode(ee, ue.m.LOAD_REQUIRED_LIBS, {
              error: le,
              severity: "medium"
            })
          }
          return de.l.Dx("matchmakeAndPlayStepCompleted", {
            step: ue.m.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), te.mark("phase_libs"), (0, ye.matchmakeAndPlayMaybeUnloaded)(ee, Pe, Ne, Me, qe, Ye, te)
        }(ee, Pe, Ne, se, te, Ye, Me), Re = xe.isError() ? xe.asError() : null;
        if (te.aborted) return Re && (0, sP.i)(xe), le.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Re && void 0 !== Re && Re.debugResult.fN) return console.log("Join cancelled:", Re.message), null;
        if (Re) return xe;
        const {
          gameNameWithVariation: Le,
          lobbyName: me
        } = xe.getValue();
        return kP(), (0, uP.eb)().setGameViewShown(!0), se.recordJoin(Le, me), (0, ge.f)(Le), (0, Ke.ab)(), xe
      }
      return Ye && (0, qe.l)("updateRejoin"), (0, QP.o)((async qe => {
        Me.mark("phase_prepared");
        const ye = Xe.k.waitOnCheckFromPlay();
        try {
          var se;
          let Me = ee,
            ye = await te(Me, Pe, Ne, qe);
          for (let ee = 0; Ye && ee < mP.j; ee++) {
            if (AP(ye)) {
              if ("string" !== typeof Me || !(0, Ge.z)(Me)) break;
              ee = mP.j - 1, (0, hP.n)(qe)
            }
            if (!pP(ye) || !await (0, mP.I)((0, mP.o)(ee), qe)) break;
            Me = (0, mP.q)(Me, ee + 1, "string" === typeof Me && (0, Ge.z)(Me)), ye = await te(Me, Pe, Ne, qe)
          }
          return null !== (se = ye) && void 0 !== se && se.isError() && (0, sP.i)(ye), ye
        } catch (Qe) {
          if ((0, lP.reportClientError)("matchmake_failed", Qe, "unexpected"), le.gameBridge.send("leaveGame", {
              reloadPath: qe.aborted ? null : "/"
            }), qe.aborted) return null;
          throw Qe
        } finally {
          ye()
        }
      }), (async ee => {
        var Ne;
        if (Ye) return;
        const Me = (0, Ke.L)();
        null !== Me && (await Me, ee.aborted) || (null !== (Ne = Ee.d[Pe]) && void 0 !== Ne && Ne.playAdBeforeMatchmaking ? (fe.d.skipPlayWait(), await new Promise((ee => {
          (0, Ke.sb)((() => {
            ee(!0)
          }), "video_start")
        }))) : (0, Ke.sb)((() => {}), "video_start"))
      }))
    }

    function UP() {
      const {
        t: ee
      } = (0, xe.D)(), Pe = (0, se.useNavigatePreserveSearch)(), Ne = (0, Me.s)(), he = (0, Me.C)(), Xe = (0, Ye.useRef)({
        t: ee,
        navigate: Pe
      });
      Xe.current = {
        t: ee,
        navigate: Pe
      };
      const We = (0, Ye.useRef)("");
      We.current = Ne.pathname + Ne.search;
      const {
        gameState: Ue,
        clientEscMenuOptions: Te
      } = (0, qe.m)(["gameState", "clientEscMenuOptions"]), ge = (0, Ye.useRef)(null), re = (0, Ye.useRef)(!1), Be = (0, Ye.useRef)(!1), [ie, Oe] = (0, Ye.useState)(0);
      (0, te.i)(uP.c, (() => {
        Be.current = !0, Oe((ee => ee + 1))
      })), (0, Ye.useEffect)((() => () => {
        de.l.Dx("leftPlayPage")
      }), []), (0, QP.q)(), (0, QP.t)(), (0, Ye.useEffect)((() => {
        let ee = !0;
        return (0, Ce.loadWasmPlay)().then((Pe => {
          ee && NP(Pe)
        })).catch((() => {})), () => {
          var Pe;
          ee = !1, eP.wanted = !1, null === (Pe = PP) || void 0 === Pe || Pe.setGamePackConfirm(null), PP = null
        }
      }), []), (0, Ye.useEffect)((() => {
        var ee, Pe, Me, Ye;
        const te = Be.current;
        Be.current = !1;
        const {
          t: xe,
          navigate: ze
        } = Xe.current, ke = (0, MP.k)(he, Ne.search);
        if (he.lobbyName && !new URLSearchParams(Ne.search).has("lobby")) return void ze(WP(ke.gameNameWithVariation, ke.lobbyName, ke.review), {
          replace: !0
        });
        let De = Promise.resolve({
          next: "matchmake"
        });
        const Ue = (0, MP.f)(Ne.pathname, ke.lobbyName, qe.d.get("discordContext"));
        if (Ne.pathname === MP.c) {
          if (null === Ue) return void ze("/")
        } else if (!ke.gameNameWithVariation || !(0, Ge.x)(ke.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${ke.gameNameWithVariation}`), void ze(-1);
        const Te = ge.current;
        if (!te && null !== Te && ke.gameNameWithVariation === Te.gameNameWithVariation && ke.lobbyName === Te.lobbyName) return;
        if (le.gameBridge.latest("connectedGame").replay) return void(0, QP.k)(null);
        if ("releaseCountdown" === (null === (ee = (0, ne.h)(ke.gameNameWithVariation)) || void 0 === ee ? void 0 : ee.type)) return console.error(`Game hasn't been released yet: ${ke.gameNameWithVariation}`), void ze(-1);
        null !== Ue ? De = JP(Ue) : (0, Ze.isDiscordClient)() && (0, MP.g)(ke.lobbyName) && (De = (0, MP.j)(ke.lobbyName, {
          getActivitySdk: () => Ke.bloxdSdkManager.discordActivity(),
          getUserContext: () => He.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: qP.c
        }).then(vP, (() => ({
          next: "matchmake"
        }))));
        const ie = re.current;
        re.current = !1, (0, Ke.W)(), le.gameBridge.send("setRequestedReview", null !== (Pe = ke.review) && void 0 !== Pe ? Pe : null), qe.d.set({
          gameState: "loadingScreen"
        });
        const Oe = function() {
            eP.wanted = !1;
            const ee = {
              wanted: !0
            };
            return eP = ee, () => ee.wanted
          }(),
          ce = new tP.c,
          ae = ke.gameNameWithVariation,
          be = void 0 !== ae && (0, oe.h)(ae);
        let PP = Promise.resolve();
        if (ae) {
          const ee = Promise.all([(0, Ce.loadWasmPlay)(), He.userContextManager.getCurrentUserContext()]).then((ee => {
            let [Pe, Ne] = ee;
            if (ce.mark("phase_pack_begin"), Oe()) return (0, XP.d)(), NP(Pe), Pe.packForGame(ae, Ne, Oe)
          })).catch((ee => {
            console.error("Failed to check for custom texture pack", ee)
          })).then((() => {
            ce.mark("phase_pack")
          }));
          PP = ee;
          const Pe = be ? ee : (0, Ce.loadWasmPlay)().catch((() => {})),
            Ne = De;
          De = Pe.then((() => Ne))
        }(0, XP.g)(PP);
        const lP = {
          game: ke.gameNameWithVariation,
          custom: be,
          lobbyName: null !== (Me = ke.lobbyName) && void 0 !== Me ? Me : null,
          direct: null !== ke.directJoinVmUrl && void 0 !== ke.directJoinVmUrl,
          discord: null !== Ue || (0, MP.g)(ke.lobbyName),
          adBeforeMatchmaking: void 0 !== ae && !0 === (null === (Ye = Ee.d[ae]) || void 0 === Ye ? void 0 : Ye.playAdBeforeMatchmaking),
          afterAnother: null !== ge.current || (0, QP.e)()
        };
        (0, xP.h)(null), (0, RP.c)();
        const sP = void 0 === (mP = lP).game || mP.custom || mP.direct || mP.discord || mP.adBeforeMatchmaking || mP.afterAnother ? null : () => {
          (0, YP.f)(function() {
            var ee;
            return null !== (ee = fe.d.playInputAt()) && void 0 !== ee ? ee : performance.now()
          }()),
          function(ee, Pe, Ne, Me) {
            const qe = (0, xP.g)();
            ye.matchmakingLibrariesPromise.then((ee => {
              ee.loadGameAheadOfCode(Pe, Me)
            })).catch((() => {})), (0, xP.h)({
              key: (0, xP.e)(ee, Pe),
              settled: Promise.all([ye.matchmakingLibrariesPromise, He.userContextManager.getCurrentUserContext()]).then((Me => {
                let [ye, Ye] = Me;
                if ((0, xP.g)() !== qe) throw new LP;
                return Ne.mark("phase_ahead_sent"), ye.matchmakeForAhead(ee, Pe, Ye).then((ee => (Ne.markAnswer("ahead", ee), ee)))
              })).catch((ee => ({
                result: ee instanceof LP ? Ve.e.errorWithCode(ee.message, ue.m.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  fN: !0
                }) : Ve.e.errorWithCode(String(ee), ue.m.REQUEST_TO_MATCHMAKING, {
                  error: ee,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(lP.lobbyName, lP.game, ce, FP)
        };
        var mP;
        const hP = null !== ge.current;
        ge.current = null, (0, QP.k)(null);
        const uP = () => {
          ie || le.gameBridge.latest("connectedGame").review ? (0, se.navigateToHomePage)() : (re.current = hP, ze(-1))
        };
        let dP = !1;
        const VP = Ne.pathname + Ne.search,
          FP = () => !dP && We.current === VP;
        return (0, xP.c)(De, sP, (ee => {
          let {
            next: Pe,
            discordContext: Ne
          } = ee;
          FP() && (ce.mark("phase_gate"), "matchmake" === Pe ? nP(null !== Ne && void 0 !== Ne ? Ne : ke.lobbyName, Ne ? "classic" : ke.gameNameWithVariation, ke.directJoinVmUrl, ce).then((ee => {
            if (null !== ee && FP())
              if (ee.isError()) {
                var Pe, Ne;
                const Me = ee.asError(),
                  ye = null !== (Pe = Me.debugResult.severity) && void 0 !== Pe ? Pe : "high";
                if (de.l.Dx("joinFailed", {
                    step: null !== (Ne = Me.code) && void 0 !== Ne ? Ne : null,
                    severity: ye
                  }), (0, HP.d)(Me.debugResult.error)) return void HP.h.reload();
                if (Me.code === ue.m.SHADER_PACK) return void(0, yP.b)(Me.message, ze);
                const Ye = qe.d.get("gameEntrySource"),
                  te = (0, we.h)(),
                  se = Me.code === ue.m.INITIALISE_WEBGL ? (0, ve.c)() : null,
                  {
                    error: he
                  } = Me.debugResult;
                let He;
                if ((0, me.c)(xe, Me)) He = Promise.resolve(!1);
                else if (null !== se) He = (0, ve.k)(se);
                else if (he instanceof Ae.i) He = (0, pe.f)(he);
                else {
                  let ee;
                  switch (ye) {
                    case "low":
                      ee = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ee = "face-worried";
                      break;
                    case "high":
                      ee = "face-dizzy"
                  }
                  const Pe = he instanceof zP.h;
                  let Ne = (0, Re.g)(Me.message);
                  Pe ? Ne = xe("general:gameFilesStalled") : Me.debugResult.gameServerUnreachable ? Ne = xe((0, Se.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Le.c)(Me.debugResult.joinFailure) && (Ne = xe((0, Le.g)()));
                  He = Qe.NotificationProvider.showPromptPopup({
                    icon: ee,
                    title: ue.F[Me.code],
                    subtitle: (0, Ie.jsxs)(Ie.Fragment, {
                      children: [Ne, he instanceof Error && !Pe && (0, Ie.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Ie.jsx)(Je.b, {
                          errorString: he.stack
                        })
                      })]
                    }),
                    confirmText: xe("general:tryAgain"),
                    cancelText: xe("general:cancel")
                  }).getResult().then((ee => !0 === ee))
                }
                He.then((ee => {
                  if (ee) {
                    (0, qe.l)(Ye);
                    const ee = WP(ke.gameNameWithVariation, ke.lobbyName, ke.review, te);
                    "low" === ye ? ze(ee) : (0, Fe.reloadBloxd)(ee)
                  }
                })), le.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), uP()
              } else {
                const {
                  gameNameWithVariation: Pe,
                  lobbyName: Ne
                } = ee.getValue();
                ge.current = {
                  gameNameWithVariation: Pe,
                  lobbyName: Ne
                };
                const Me = WP(Pe, Ne, ke.review);
                ze(Me, {
                  replace: !0
                })
              }
          })).catch((ee => {
            if (!FP()) return;
            de.l.Dx("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Pe = (0, we.h)();
            Qe.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Ie.jsxs)(Ie.Fragment, {
                children: [xe("homePage:pleaseCopyError"), (0, Ie.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Ie.jsx)(Je.b, {
                    errorString: ee.stack
                  })
                })]
              }),
              confirmText: xe("general:tryAgain"),
              cancelText: xe("general:cancel")
            }).getResult().then((ee => {
              !0 === ee && (0, Fe.reloadBloxd)(WP(ke.gameNameWithVariation, ke.lobbyName, ke.review, Pe))
            })), uP()
          })) : "discordLogin" === Pe ? ((0, je.d)(), (0, se.navigateToHomePage)()) : ze(-1))
        }), FP), () => {
          dP = !0
        }
      }), [he, Ne.search, Ne.pathname, ie]), (0, Ye.useEffect)((() => {
        const ee = "inGame" === Ue && (0, De.n)();
        Te.disableFullscreen && (0, ze.i)() ? (0, ze.o)() : Te.disableFullscreen || !(0, ze.m)() || ee || (0, ze.z)({
          automatic: !0
        })
      }), [Ue, Te]), (0, Ye.useEffect)((() => {
        if ("inGame" === Ue && !Te.disableFullscreen && !(0, Se.isMobile)()) return ke()
      }), [Ue, Te.disableFullscreen]), (0, Ye.useEffect)((() => {
        "inGame" === Ue && kP()
      }), [Ue, Te]), (0, Ye.useEffect)((() => {
        if ("inGame" !== Ue) return;
        const ee = (0, dP.q)(kP),
          Pe = (0, de.m)("appManagerUpdated|isTouchScreen", kP),
          Ne = ((0, dP.o)() && KP(), (0, dP.q)((ee => {
            ee && KP()
          })));
        return () => {
          ee(), Pe(), Ne()
        }
      }), [Ue]);
      const ce = function(ee) {
          const Pe = (0, qe.k)(ee),
            [Ne, Me] = (0, Ye.useState)(0),
            [ye, le] = (0, Ye.useState)(!1);
          (0, te.i)("gameJoined", (() => {
            (0, qe.k)(qe.d.get("gameState")) && (Me((ee => ee + 1)), le(!0))
          })), (0, Ye.useEffect)((() => {
            Pe || le(!1)
          }), [Pe]);
          const se = "inGame" === ee;
          return {
            mounted: se || Pe && ye,
            shown: se,
            key: Ne
          }
        }(Ue),
        ae = function() {
          const [, ee] = (0, Ye.useState)(0);
          return (0, Ye.useEffect)((() => {
            if (void 0 !== ye.JoinWaitPrewarm) return;
            let Pe = !0;
            return ye.inGameUiLibrariesPromise.then((() => {
              Pe && ee((ee => ee + 1))
            }), (() => {})), () => {
              Pe = !1
            }
          }), []), ye.JoinWaitPrewarm
        }();
      return (0, Ie.jsxs)(Ie.Fragment, {
        children: [(0, qe.k)(Ue) && void 0 !== ae && (0, Ie.jsx)(ae, {}), ce.mounted && (0, Ie.jsx)(ye.InGameUi, {
          shown: ce.shown
        }, ce.key)]
      })
    }
  },
  12983: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => He
    });
    var Me = Ne(742),
      qe = Ne(923),
      ye = Ne(767),
      Ye = Ne(1341),
      te = Ne(437),
      le = Ne(2640),
      se = Ne(3123),
      Qe = Ne(2006),
      xe = Ne(1834),
      Re = Ne(1464),
      Le = Ne(12978),
      me = Ne(2028),
      he = Ne(2058);

    function ue(ee, Pe) {
      const Ne = !0 === Pe.debugResult.gameRefused,
        ye = Ne || Pe.code === Me.m.REQUEST_TO_MATCHMAKING ? (0, Le.h)(Pe.message) : null;
      if (null !== ye) return Fe(ee, ee((0, Le.j)(ye)), ee(Le.i[ye])), !0;
      if (Ne) return async function(ee) {
        const {
          gameNameWithVariation: Pe,
          lobbyName: Ne,
          shownLobbyName: Me
        } = le.gameBridge.latest("connectedGame"), qe = "classic" === Pe && (0, te.t)(Ne) ? Me : await (0, se.g)(ee, Pe, Ne);
        return "" !== qe ? ee("general:cantJoinGame", {
          game: qe
        }) : ee("general:cantJoinThisGame")
      }(ee).then((Ne => {
        Fe(ee, Ne, Pe.message)
      })), !0;
      const {
        joinFailure: Ye
      } = Pe.debugResult, Qe = "refused" === (null === Ye || void 0 === Ye ? void 0 : Ye.at) ? Ye.code : null;
      return Qe === qe.c.reviewLobbyEmpty.code ? (Fe(ee, ee("general:cantJoinThisGame"), qe.c.reviewLobbyEmpty.text), !0) : Qe === qe.c.schematicNotPublished.code ? (async function(ee, Pe) {
        const Ne = Xe(),
          Me = await Ve(Ne);
        if (null === Me || Me.gamePublished || !await async function(ee) {
            const Pe = await Re.userContextManager.getCurrentUserContext();
            return !Pe.playerHasRank("developer") || Pe.getPlayerName() === ee.owner.name
          }(Me)) return void Fe(ee, ee("general:cantJoinThisGame"), Pe);
        await de(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
          game: Me.name
        }), ee("studio:publishInStudio"), Ne)
      }(ee, Pe.message), !0) : (Qe === qe.c.schematicBanned.code || Qe === qe.c.customGameTakenDown.code) && (Ve(Xe()).then((Pe => {
        He(ee, Pe)
      })), !0)
    }

    function He(ee, Pe) {
      !0 !== (null === Pe || void 0 === Pe ? void 0 : Pe.takenDown) ? Fe(ee, ee("general:cantJoinThisGame"), qe.c.customGameTakenDown.text) : de(ee, "lock", ee("studio:gameTakenDownTitle", {
        game: Pe.name
      }), ee("studio:viewInStudio"), Pe.schematicId)
    }

    function Xe() {
      return (0, ye.w)(le.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function de(ee, Pe, Ne, Me, qe) {
      !0 === await xe.NotificationProvider.showPromptPopup({
        icon: Pe,
        title: Ne,
        confirmText: Me,
        cancelText: ee("general:cancel")
      }).getResult() && (0, me.navigatePreserveSearch)((0, he.s)((0, Ye.b)(qe), "manage"))
    }
    async function Ve(ee) {
      try {
        return await Qe.c.getGame(await Re.userContextManager.getCurrentUserContext(), ee, !0)
      } catch (Pe) {
        return (0, Qe.e)(Pe) || console.error(`Failed to get game ${ee}`, Pe), null
      }
    }

    function Fe(ee, Pe, Ne) {
      xe.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Pe,
        subtitle: Ne,
        confirmText: ee("general:ok"),
        cancelText: ""
      })
    }
  },
  12989: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      g: () => me,
      h: () => Le,
      l: () => Re
    });
    const Me = {
      reason: "matchNotKept"
    };
    const qe = "replays/m/",
      ye = "A-Za-z0-9_",
      Ye = new RegExp(`^${qe.replace(/\//g,"\\/")}\\d{8}\\/[${ye}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var te = Ne(742),
      le = Ne(2006),
      se = Ne(114),
      Qe = Ne(1464),
      xe = Ne(12995);

    function Re() {
      const ee = se.currentUrl.getSearchParam(se.MATCH_REPLAY_PARAM);
      return null === ee ? null : (se.currentUrl.removeSearchParam(se.MATCH_REPLAY_PARAM), function(ee) {
        return "string" === typeof ee && Ye.test(ee)
      }(ee) ? ee : null)
    }

    function Le() {
      return se.currentUrl.getSearchParam(se.MATCH_REPLAY_PARAM)
    }

    function me(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Le();
      if (null === Pe) return ee;
      const Ne = new URL(ee, window.location.origin);
      return Ne.searchParams.set(se.MATCH_REPLAY_PARAM, Pe), Ne.pathname + Ne.search + Ne.hash
    }
    async function he(ee) {
      (0, xe.k)(xe.e.matchDownloading);
      try {
        return {
          bytes: await le.c.getMatchReplay(await Qe.userContextManager.getCurrentUserContext(), ee),
          source: {
            fileName: ee.slice(ee.lastIndexOf("/") + 1)
          }
        }
      } catch (Ne) {
        const ee = Ne instanceof te.b && 435 === Ne.httpCode && ("object" === typeof(Pe = Ne.responseBody) && null !== Pe && Pe.reason === Me.reason) ? xe.e.matchNotKept : xe.e.matchDownloadFailed;
        throw new Error(ee.text, {
          cause: Ne
        })
      } finally {
        (0, xe.g)(xe.e.matchDownloading)
      }
      var Pe
    }
  },
  12995: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye,
      g: () => se,
      k: () => Qe,
      m: () => le
    });
    var Me = Ne(29);
    const qe = 1500,
      ye = 1e3,
      Ye = {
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
      te = new Set(Object.values(Ye).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function le(ee) {
      return ee instanceof Error && te.has(ee.message) ? ee.message : void 0
    }

    function se(ee) {
      Me.l.Dx("hideBottomMessage", ee.text)
    }

    function Qe(ee) {
      var Pe;
      const Ne = null !== (Pe = ee.timeoutMs) && void 0 !== Pe ? Pe : "Error" === ee.type ? qe : ye;
      Me.l.Dx("showBottomMessage", {
        message: ee.text,
        timeoutLength: Ne,
        type: ee.type
      })
    }
  },
  13029: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le,
      c: () => Ye,
      d: () => te,
      g: () => ye
    });
    let Me = Promise.resolve(),
      qe = !1;

    function ye(ee) {
      Me = ee, qe = !1;
      const Pe = () => {
        Me === ee && (qe = !1)
      };
      ee.then(Pe, Pe)
    }

    function Ye() {
      return Me
    }

    function te() {
      qe = !0
    }

    function le() {
      return qe
    }
  },
  12978: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      c: () => le,
      d: () => Ye,
      g: () => Qe,
      h: () => xe,
      i: () => Le,
      j: () => Re
    });
    var Me = Ne(923),
      qe = Ne(7145);

    function ye(ee) {
      return Ye(ee) === Me.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ye(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const te = new Set([Me.c.failedConnectionArgs.code, Me.c.failedConnectionArgs2.code, Me.c.failedConnectionArgs4.code, Me.c.failedConnectionArgs5.code]);

    function le(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && te.has(ee.code)
    }
    let se = 0;

    function Qe() {
      return se++, 1 === se ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xe(ee) {
      var Pe;
      return null !== (Pe = Object.keys(qe.c).find((Pe => qe.c[Pe] === ee))) && void 0 !== Pe ? Pe : null
    }

    function Re(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Le = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13033: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(23),
      qe = Ne(1150),
      ye = Ne(99);

    function Ye() {
      const ee = Me.d.get("clientEscMenuOptions");
      return Me.d.get("isTouchScreen") || (0, ye.isMobile)() ? (0, qe.p)(ee) : ee.mouseSensitivity
    }
  },
  12975: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      g: () => le
    });
    var Me = Ne(459);

    function qe(ee) {
      if (!ee.startsWith("{")) return ee;
      let Pe;
      try {
        Pe = JSON.parse(ee)
      } catch {
        return ee
      }
      return function(ee) {
        if (null === (0, Me.zd)(ee)) return !1;
        const {
          params: Pe
        } = ee;
        return void 0 === Pe || "object" === typeof Pe && null !== Pe && Object.values(Pe).every((ee => "string" === typeof ee))
      }(Pe) ? Pe : ee
    }
    var ye = Ne(1535),
      Ye = Ne(1590);

    function te(ee) {
      return (0, ye.z)(Ye.h.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
    }

    function le(ee) {
      const Pe = qe(ee);
      return "string" === typeof Pe ? Pe : te(Pe)
    }

    function se(ee) {
      const Pe = qe(ee);
      return "string" === typeof Pe ? Pe : te({
        translationKey: "moderation:kicked",
        params: {
          reason: te(Pe)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);