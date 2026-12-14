export const id = 210;
export const ids = [210];
export const modules = {
  11962: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => co
    });
    var Zp = gp(2030),
      Tp = gp(18),
      zp = gp(6892),
      Op = gp(64),
      Dp = gp(1946);
    var ap = gp(2611),
      Bp = gp(2023),
      Ip = gp(1840),
      lp = gp(1521),
      bp = gp(11966),
      jp = gp(11970),
      qp = gp(11974),
      Cp = gp(3033),
      ip = gp(762),
      Up = gp(1446),
      rp = gp(1514),
      dp = gp(20),
      Vp = gp(1571),
      vp = gp(2348),
      Sp = gp(106),
      Rp = gp(848),
      Fp = gp(2893),
      Ap = gp(1803),
      yp = gp(1941),
      sp = gp(6200),
      Jp = gp(6646),
      Lp = gp(6494),
      kp = gp(6423),
      Mp = gp(6010),
      np = gp(3048),
      Xp = gp(127),
      mp = gp(11983),
      Wp = gp(129),
      cp = gp(430),
      Gp = gp(792),
      wp = gp(6443),
      Pp = gp(421),
      Hp = gp(2011),
      Yp = gp(1844),
      xp = gp(11992),
      Qp = gp(5843),
      Ep = gp(1620);

    function hp() {
      (0, Op.useEffect)((() => {
        Qp.g.skipPlayWait()
      }), [])
    }

    function tp(pp) {
      let {
        onApply: op,
        onSkip: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return hp(), (0, Ep.jsx)(Yp.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Ep.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Zp("customTexturePack:downloadPrompt"), (0, Ep.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Zp("customTexturePack:authorWarning")
          }), (0, Ep.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Zp("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: op
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: gp
        }
      })
    }

    function ep(pp) {
      let {
        onRetry: op,
        onSkip: gp
      } = pp;
      return hp(), (0, Ep.jsx)(Yp.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: op
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: gp
        }
      })
    }
    async function fp(pp, op) {
      let gp = !1;
      const Zp = Ip.NotificationProvider.showCustomPopup({
          body: op => pp((() => {
            gp = !0, op()
          }), op),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Tp = () => {
          Zp.tearDownNotification()
        };
      return null === op || void 0 === op || op.addEventListener("abort", Tp, {
        once: !0
      }), await Zp.getResult(), null === op || void 0 === op || op.removeEventListener("abort", Tp), gp && !(null !== op && void 0 !== op && op.aborted)
    }

    function Kp() {
      return fp(((pp, op) => (0, Ep.jsx)(tp, {
        onApply: pp,
        onSkip: op
      })))
    }
    Kp.failed = (pp, op) => {
      return (0, Hp.f)(op) ? Promise.resolve(!1) : fp(((pp, op) => (0, Ep.jsx)(ep, {
        onRetry: pp,
        onSkip: op
      })), gp);
      var gp
    };
    let Np = {
      wanted: !1
    };
    let po = null;

    function oo(pp) {
      pp.setGamePackConfirm(Kp), po = pp
    }
    var go = gp(1249),
      Zo = gp(6431),
      To = gp(6415),
      zo = gp(2425),
      Oo = gp(12e3),
      Do = gp(2397),
      ao = gp(12007),
      Bo = gp(2970),
      Io = gp(12016),
      bo = gp(6240);
    class jo extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var qo = gp(6960),
      Co = gp(12023),
      io = gp(1678),
      Uo = gp(2339),
      ro = gp(12028),
      Vo = gp(1198),
      vo = gp(12030),
      So = gp(2007),
      Ro = gp(1212),
      Fo = gp(3289),
      Ao = gp(988);

    function yo() {
      !(0, Ao.f)("portrait_fov_v1") && (0, Ro.i)() && ((0, Ao.l)("portrait_fov_v1"), (0, Fo.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, So.flushClientAnalyticsEvents)())
    }
    var so = gp(1190);

    function Jo(pp, op, gp) {
      let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, mp.j)();
      const Tp = (0, mp.h)((0, Xp.c)(pp, op), Zp);
      return void 0 === gp ? Tp : (0, Xp.l)(Tp, gp)
    }

    function Lo() {
      ap.gameBridge.send("setLookSensitivity", (0, vo.e)())
    }
    const ko = 45e3;

    function Mo(pp) {
      return Cp.e.setupDiscordLobby(pp, "classic").then((() => ({
        next: "matchmake",
        discordContext: pp
      }))).catch((pp => (console.error("Failed to setup discord lobby", pp), {
        next: "back"
      })))
    }

    function no(pp) {
      switch (pp.next) {
        case "joinWithContext":
          return Mo(pp.discordContext);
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

    function Xo(pp) {
      if (null === pp || void 0 === pp || !pp.isError()) return !1;
      const op = pp.asError();
      return op.code === ip.o.REQUEST_TO_MATCHMAKING && !(0, Uo.d)(op.debugResult.error)
    }

    function mo(pp) {
      return !0 === (null === pp || void 0 === pp ? void 0 : pp.isError()) && !0 === pp.asError().debugResult.serverWaitEnded
    }
    async function Wo(pp, op, gp, Zp) {
      const Op = (0, qo.E)(op);
      async function Dp(pp, op, gp, Dp) {
        if (Dp.aborted) return null;
        null === Tp.b.get("gameEntrySource") && (0, Tp.j)("directPlayUrl"), (0, xp.loadWasmPlay)().catch((() => {})), Tp.b.set({
          gameState: "findingLobby"
        }), dp.e.Zl("loadingScreenState", "loadingPage:findingLobby");
        const Bp = await Up.userContextManager.getCurrentUserContext();
        Bp.markTrafficCodeWanted(), Bp.playerHasRank("admin") || ap.gameBridge.send("setRequestedReview", null), ap.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: op,
          discordContext: pp instanceof cp.h ? pp.getSerialisableParams() : null
        });
        const Ip = Qp.g.playInputAt();
        (0, zo.l)(null !== Ip && void 0 !== Ip ? Ip : performance.now()), Zp.fromTap = null !== Ip, Zp.mark("phase_join_started");
        const lp = await async function(pp, op, gp, Zp, Tp, Op, Dp) {
          try {
            await (0, so.m)(zp.reqLibsLoadedPromise, ko, "Required libraries timed out")
          } catch (ap) {
            const pp = ap instanceof so.f ? `Required libraries still loading after ${ko/1e3} s: ${(0,zp.requiredLibsPending)().join(", ")}` : ap.toString();
            return Vp.b.errorWithCode(pp, ip.o.LOAD_REQUIRED_LIBS, {
              error: ap,
              severity: "medium"
            })
          }
          return dp.e.Zl("matchmakeAndPlayStepCompleted", {
            step: ip.o.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Dp.mark("phase_libs"), (0, zp.matchmakeAndPlayMaybeUnloaded)(pp, op, gp, Zp, Tp, Op, Dp)
        }(pp, op, gp, Bp, Dp, Op, Zp), bp = lp.isError() ? lp.asError() : null;
        if (Dp.aborted) return bp && (0, ao.f)(lp), ap.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== bp && void 0 !== bp && bp.debugResult.Qo) return console.log("Join cancelled:", bp.message), null;
        if (bp) return lp;
        const {
          gameNameWithVariation: jp,
          lobbyName: qp
        } = lp.getValue();
        return Lo(), (0, io.N)().setGameViewShown(!0), Bp.recordJoin(jp, qp), (0, wp.g)(jp), (0, Ap.W)(), lp
      }
      return Op && (0, Tp.j)("updateRejoin"), (0, Bo.j)((async Tp => {
        Zp.mark("phase_prepared");
        const zp = rp.m.waitOnCheckFromPlay();
        try {
          var Bp;
          let Zp = pp,
            zp = await Dp(Zp, op, gp, Tp);
          for (let pp = 0; Op && pp < qo.h; pp++) {
            if (mo(zp)) {
              if ("string" !== typeof Zp || !(0, Pp.y)(Zp)) break;
              pp = qo.h - 1, (0, Co.g)(Tp)
            }
            if (!Xo(zp) || !await (0, qo.H)((0, qo.n)(pp), Tp)) break;
            Zp = (0, qo.r)(Zp, pp + 1, "string" === typeof Zp && (0, Pp.y)(Zp)), zp = await Dp(Zp, op, gp, Tp)
          }
          return null !== (Bp = zp) && void 0 !== Bp && Bp.isError() && (0, ao.f)(zp), zp
        } catch (Ip) {
          if ((0, Do.reportClientError)("matchmake_failed", Ip, "unexpected"), ap.gameBridge.send("leaveGame", {
              reloadPath: Tp.aborted ? null : "/"
            }), Tp.aborted) return null;
          throw Ip
        } finally {
          zp()
        }
      }), (async pp => {
        var gp;
        if (Op) return;
        const Zp = (0, Ap.H)();
        null !== Zp && (await Zp, pp.aborted) || (null !== (gp = Wp.e[op]) && void 0 !== gp && gp.playAdBeforeMatchmaking ? (Qp.g.skipPlayWait(), await new Promise((pp => {
          (0, Ap.mb)((() => {
            pp(!0)
          }), "video_start")
        }))) : (0, Ap.mb)((() => {}), "video_start"))
      }))
    }

    function co() {
      const {
        t: pp
      } = (0, lp.D)(), op = (0, Bp.useNavigatePreserveSearch)(), gp = (0, Zp.r)(), Cp = (0, Zp.x)(), rp = (0, Op.useRef)({
        t: pp,
        navigate: op
      });
      rp.current = {
        t: pp,
        navigate: op
      };
      const Xp = (0, Op.useRef)("");
      Xp.current = gp.pathname + gp.search;
      const {
        gameState: cp,
        clientEscMenuOptions: wp
      } = (0, Tp.m)(["gameState", "clientEscMenuOptions"]), Hp = (0, Op.useRef)(null), Yp = (0, Op.useRef)(!1), hp = (0, Op.useRef)(!1), [tp, ep] = (0, Op.useState)(0);
      (0, Dp.f)(io.b, (() => {
        hp.current = !0, ep((pp => pp + 1))
      })), (0, Op.useEffect)((() => () => {
        dp.e.Zl("leftPlayPage")
      }), []), (0, Bo.n)(), (0, Bo.o)(), (0, Op.useEffect)((() => {
        let pp = !0;
        return (0, xp.loadWasmPlay)().then((op => {
          pp && oo(op)
        })).catch((() => {})), () => {
          var op;
          pp = !1, Np.wanted = !1, null === (op = po) || void 0 === op || op.setGamePackConfirm(null), po = null
        }
      }), []), (0, Op.useEffect)((() => {
        var pp, op, Zp, Op;
        const Dp = hp.current;
        hp.current = !1;
        const {
          t: lp,
          navigate: yp
        } = rp.current, sp = (0, go.o)(Cp, gp.search);
        if (Cp.lobbyName && !new URLSearchParams(gp.search).has("lobby")) return void yp(Jo(sp.gameNameWithVariation, sp.lobbyName, sp.review), {
          replace: !0
        });
        let cp = Promise.resolve({
          next: "matchmake"
        });
        const wp = (0, go.e)(gp.pathname, sp.lobbyName, Tp.b.get("discordContext"));
        if (gp.pathname === go.d) {
          if (null === wp) return void yp("/")
        } else if (!sp.gameNameWithVariation || !(0, Pp.x)(sp.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${sp.gameNameWithVariation}`), void yp(-1);
        const tp = Hp.current;
        if (!Dp && null !== tp && sp.gameNameWithVariation === tp.gameNameWithVariation && sp.lobbyName === tp.lobbyName) return;
        if (ap.gameBridge.latest("connectedGame").replay) return void(0, Bo.i)(null);
        if ("releaseCountdown" === (null === (pp = (0, np.f)(sp.gameNameWithVariation)) || void 0 === pp ? void 0 : pp.type)) return console.error(`Game hasn't been released yet: ${sp.gameNameWithVariation}`), void yp(-1);
        null !== wp ? cp = Mo(wp) : (0, Rp.isDiscordClient)() && (0, go.i)(sp.lobbyName) && (cp = (0, go.m)(sp.lobbyName, {
          getActivitySdk: () => Ap.bloxdSdkManager.discordActivity(),
          getUserContext: () => Up.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Zo.b
        }).then(no, (() => ({
          next: "matchmake"
        }))));
        const ep = Yp.current;
        Yp.current = !1, (0, Ap.S)(), ap.gameBridge.send("setRequestedReview", null !== (op = sp.review) && void 0 !== op ? op : null), Tp.b.set({
          gameState: "loadingScreen"
        });
        const fp = function() {
            Np.wanted = !1;
            const pp = {
              wanted: !0
            };
            return Np = pp, () => pp.wanted
          }(),
          Kp = new Oo.d,
          po = sp.gameNameWithVariation,
          Do = void 0 !== po && (0, Gp.l)(po);
        let ao = Promise.resolve();
        if (po) {
          const pp = Promise.all([(0, xp.loadWasmPlay)(), Up.userContextManager.getCurrentUserContext()]).then((pp => {
            let [op, gp] = pp;
            if (Kp.mark("phase_pack_begin"), fp()) return (0, ro.k)(), oo(op), op.packForGame(po, gp, fp)
          })).catch((pp => {
            console.error("Failed to check for custom texture pack", pp)
          })).then((() => {
            Kp.mark("phase_pack")
          }));
          ao = pp;
          const op = Do ? pp : (0, xp.loadWasmPlay)().catch((() => {})),
            gp = cp;
          cp = op.then((() => gp))
        }(0, ro.n)(ao);
        const qo = {
          game: sp.gameNameWithVariation,
          custom: Do,
          lobbyName: null !== (Zp = sp.lobbyName) && void 0 !== Zp ? Zp : null,
          direct: null !== sp.directJoinVmUrl && void 0 !== sp.directJoinVmUrl,
          discord: null !== wp || (0, go.i)(sp.lobbyName),
          adBeforeMatchmaking: void 0 !== po && !0 === (null === (Op = Wp.e[po]) || void 0 === Op ? void 0 : Op.playAdBeforeMatchmaking),
          afterAnother: null !== Hp.current || (0, Bo.c)()
        };
        (0, Io.i)(null), (0, bo.d)();
        const Co = void 0 === (io = qo).game || io.custom || io.direct || io.discord || io.adBeforeMatchmaking || io.afterAnother ? null : () => {
          (0, zo.h)(function() {
            var pp;
            return null !== (pp = Qp.g.playInputAt()) && void 0 !== pp ? pp : performance.now()
          }()),
          function(pp, op, gp, Zp) {
            const Tp = (0, Io.g)();
            zp.matchmakingLibrariesPromise.then((pp => {
              pp.loadGameAheadOfCode(op, Zp)
            })).catch((() => {})), (0, Io.i)({
              key: (0, Io.f)(pp, op),
              settled: Promise.all([zp.matchmakingLibrariesPromise, Up.userContextManager.getCurrentUserContext()]).then((Zp => {
                let [zp, Op] = Zp;
                if ((0, Io.g)() !== Tp) throw new jo;
                return gp.mark("phase_ahead_sent"), zp.matchmakeForAhead(pp, op, Op).then((pp => (gp.markAnswer("ahead", pp), pp)))
              })).catch((pp => ({
                result: pp instanceof jo ? Vp.b.errorWithCode(pp.message, ip.o.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Qo: !0
                }) : Vp.b.errorWithCode(String(pp), ip.o.REQUEST_TO_MATCHMAKING, {
                  error: pp,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(qo.lobbyName, qo.game, Kp, Fo)
        };
        var io;
        const Vo = null !== Hp.current;
        Hp.current = null, (0, Bo.i)(null);
        const vo = () => {
          ep || ap.gameBridge.latest("connectedGame").review ? (0, Bp.navigateToHomePage)() : (Yp.current = Vo, yp(-1))
        };
        let So = !1;
        const Ro = gp.pathname + gp.search,
          Fo = () => !So && Xp.current === Ro;
        return (0, Io.c)(cp, Co, (pp => {
          let {
            next: op,
            discordContext: gp
          } = pp;
          Fo() && (Kp.mark("phase_gate"), "matchmake" === op ? Wo(null !== gp && void 0 !== gp ? gp : sp.lobbyName, gp ? "classic" : sp.gameNameWithVariation, sp.directJoinVmUrl, Kp).then((pp => {
            if (null !== pp && Fo())
              if (pp.isError()) {
                var op, gp;
                const Zp = pp.asError(),
                  zp = null !== (op = Zp.debugResult.severity) && void 0 !== op ? op : "high";
                if (dp.e.Zl("joinFailed", {
                    step: null !== (gp = Zp.code) && void 0 !== gp ? gp : null,
                    severity: zp
                  }), (0, Uo.d)(Zp.debugResult.error)) return void Uo.g.reload();
                if (Zp.code === ip.o.SHADER_PACK) return void(0, To.b)(Zp.message, yp);
                const Op = Tp.b.get("gameEntrySource"),
                  Dp = (0, mp.j)(),
                  Bp = Zp.code === ip.o.INITIALISE_WEBGL ? (0, Lp.e)() : null,
                  {
                    error: Cp
                  } = Zp.debugResult;
                let Up;
                if ((0, qp.d)(lp, Zp)) Up = Promise.resolve(!1);
                else if (null !== Bp) Up = (0, Lp.j)(Bp);
                else if (Cp instanceof Mp.m) Up = (0, kp.f)(Cp);
                else {
                  let pp;
                  switch (zp) {
                    case "low":
                      pp = "face-diagonal-mouth";
                      break;
                    case "medium":
                      pp = "face-worried";
                      break;
                    case "high":
                      pp = "face-dizzy"
                  }
                  const op = Cp instanceof so.f;
                  let gp = (0, bp.d)(Zp.message);
                  op ? gp = lp("general:gameFilesStalled") : Zp.debugResult.gameServerUnreachable ? gp = lp((0, Sp.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, jp.g)(Zp.debugResult.joinFailure) && (gp = lp((0, jp.m)()));
                  Up = Ip.NotificationProvider.showPromptPopup({
                    icon: pp,
                    title: ip.N[Zp.code],
                    subtitle: (0, Ep.jsxs)(Ep.Fragment, {
                      children: [gp, Cp instanceof Error && !op && (0, Ep.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Ep.jsx)(Jp.e, {
                          errorString: Cp.stack
                        })
                      })]
                    }),
                    confirmText: lp("general:tryAgain"),
                    cancelText: lp("general:cancel")
                  }).getResult().then((pp => !0 === pp))
                }
                Up.then((pp => {
                  if (pp) {
                    (0, Tp.j)(Op);
                    const pp = Jo(sp.gameNameWithVariation, sp.lobbyName, sp.review, Dp);
                    "low" === zp ? yp(pp) : (0, vp.reloadBloxd)(pp)
                  }
                })), ap.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), vo()
              } else {
                const {
                  gameNameWithVariation: op,
                  lobbyName: gp
                } = pp.getValue();
                Hp.current = {
                  gameNameWithVariation: op,
                  lobbyName: gp
                };
                const Zp = Jo(op, gp, sp.review);
                yp(Zp, {
                  replace: !0
                })
              }
          })).catch((pp => {
            if (!Fo()) return;
            dp.e.Zl("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const op = (0, mp.j)();
            Ip.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Ep.jsxs)(Ep.Fragment, {
                children: [lp("homePage:pleaseCopyError"), (0, Ep.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Ep.jsx)(Jp.e, {
                    errorString: pp.stack
                  })
                })]
              }),
              confirmText: lp("general:tryAgain"),
              cancelText: lp("general:cancel")
            }).getResult().then((pp => {
              !0 === pp && (0, vp.reloadBloxd)(Jo(sp.gameNameWithVariation, sp.lobbyName, sp.review, op))
            })), vo()
          })) : "discordLogin" === op ? ((0, Fp.b)(), (0, Bp.navigateToHomePage)()) : yp(-1))
        }), Fo), () => {
          So = !0
        }
      }), [Cp, gp.search, gp.pathname, tp]), (0, Op.useEffect)((() => {
        const pp = "inGame" === cp && (0, sp.l)();
        wp.disableFullscreen && (0, yp.e)() ? (0, yp.k)() : wp.disableFullscreen || !(0, yp.h)() || pp || (0, yp.s)({
          automatic: !0
        })
      }), [cp, wp]), (0, Op.useEffect)((() => {
        "inGame" === cp && Lo()
      }), [cp, wp]), (0, Op.useEffect)((() => {
        if ("inGame" !== cp) return;
        const pp = (0, Vo.t)(Lo),
          op = (0, dp.f)("appManagerUpdated|isTouchScreen", Lo),
          gp = ((0, Vo.n)() && yo(), (0, Vo.t)((pp => {
            pp && yo()
          })));
        return () => {
          pp(), op(), gp()
        }
      }), [cp]);
      const fp = function(pp) {
          const op = (0, Tp.h)(pp),
            [gp, Zp] = (0, Op.useState)(0),
            [zp, ap] = (0, Op.useState)(!1);
          (0, Dp.f)("gameJoined", (() => {
            (0, Tp.h)(Tp.b.get("gameState")) && (Zp((pp => pp + 1)), ap(!0))
          })), (0, Op.useEffect)((() => {
            op || ap(!1)
          }), [op]);
          const Bp = "inGame" === pp;
          return {
            mounted: Bp || op && zp,
            shown: Bp,
            key: gp
          }
        }(cp),
        Kp = function() {
          const [, pp] = (0, Op.useState)(0);
          return (0, Op.useEffect)((() => {
            if (void 0 !== zp.JoinWaitPrewarm) return;
            let op = !0;
            return zp.inGameUiLibrariesPromise.then((() => {
              op && pp((pp => pp + 1))
            }), (() => {})), () => {
              op = !1
            }
          }), []), zp.JoinWaitPrewarm
        }();
      return (0, Ep.jsxs)(Ep.Fragment, {
        children: [(0, Tp.h)(cp) && void 0 !== Kp && (0, Ep.jsx)(Kp, {}), fp.mounted && (0, Ep.jsx)(zp.InGameUi, {
          shown: fp.shown
        }, fp.key)]
      })
    }
  },
  11974: (pp, op, gp) => {
    gp.d(op, {
      d: () => ip,
      f: () => Up
    });
    var Zp = gp(762),
      Tp = gp(937),
      zp = gp(792),
      Op = gp(1362),
      Dp = gp(421),
      ap = gp(2611),
      Bp = gp(3048),
      Ip = gp(2011),
      lp = gp(1840),
      bp = gp(1446),
      jp = gp(11970),
      qp = gp(2023),
      Cp = gp(2050);

    function ip(pp, op) {
      const gp = !0 === op.debugResult.gameRefused,
        zp = gp || op.code === Zp.o.REQUEST_TO_MATCHMAKING ? (0, jp.o)(op.message) : null;
      if (null !== zp) return vp(pp, pp((0, jp.t)(zp)), pp(jp.q[zp])), !0;
      if (gp) return async function(pp) {
        const {
          gameNameWithVariation: op,
          lobbyName: gp,
          shownLobbyName: Zp
        } = ap.gameBridge.latest("connectedGame"), Tp = "classic" === op && (0, Dp.u)(gp) ? Zp : await (0, Bp.e)(pp, op, gp);
        return "" !== Tp ? pp("general:cantJoinGame", {
          game: Tp
        }) : pp("general:cantJoinThisGame")
      }(pp).then((gp => {
        vp(pp, gp, op.message)
      })), !0;
      const {
        joinFailure: Op
      } = op.debugResult, Ip = "refused" === (null === Op || void 0 === Op ? void 0 : Op.at) ? Op.code : null;
      return Ip === Tp.d.reviewLobbyEmpty.code ? (vp(pp, pp("general:cantJoinThisGame"), Tp.d.reviewLobbyEmpty.text), !0) : Ip === Tp.d.schematicNotPublished.code ? (async function(pp, op) {
        const gp = rp(),
          Zp = await Vp(gp);
        if (null === Zp || Zp.gamePublished || !await async function(pp) {
            const op = await bp.userContextManager.getCurrentUserContext();
            return !op.playerHasRank("developer") || op.getPlayerName() === pp.owner.name
          }(Zp)) return void vp(pp, pp("general:cantJoinThisGame"), op);
        await dp(pp, "rocket-launch", pp("studio:gameNotPublishedTitle", {
          game: Zp.name
        }), pp("studio:publishInStudio"), gp)
      }(pp, op.message), !0) : (Ip === Tp.d.schematicBanned.code || Ip === Tp.d.customGameTakenDown.code) && (Vp(rp()).then((op => {
        Up(pp, op)
      })), !0)
    }

    function Up(pp, op) {
      !0 !== (null === op || void 0 === op ? void 0 : op.takenDown) ? vp(pp, pp("general:cantJoinThisGame"), Tp.d.customGameTakenDown.text) : dp(pp, "lock", pp("studio:gameTakenDownTitle", {
        game: op.name
      }), pp("studio:viewInStudio"), op.schematicId)
    }

    function rp() {
      return (0, zp.t)(ap.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function dp(pp, op, gp, Zp, Tp) {
      !0 === await lp.NotificationProvider.showPromptPopup({
        icon: op,
        title: gp,
        confirmText: Zp,
        cancelText: pp("general:cancel")
      }).getResult() && (0, qp.navigatePreserveSearch)((0, Cp.q)((0, Op.c)(Tp), "manage"))
    }
    async function Vp(pp) {
      try {
        return await Ip.d.getGame(await bp.userContextManager.getCurrentUserContext(), pp, !0)
      } catch (op) {
        return (0, Ip.f)(op) || console.error(`Failed to get game ${pp}`, op), null
      }
    }

    function vp(pp, op, gp) {
      lp.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: op,
        subtitle: gp,
        confirmText: pp("general:ok"),
        cancelText: ""
      })
    }
  },
  11983: (pp, op, gp) => {
    gp.d(op, {
      e: () => Cp,
      h: () => qp,
      j: () => jp,
      k: () => bp
    });
    const Zp = {
      reason: "matchNotKept"
    };
    const Tp = "replays/m/",
      zp = "A-Za-z0-9_",
      Op = new RegExp(`^${Tp.replace(/\//g,"\\/")}\\d{8}\\/[${zp}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Dp = gp(762),
      ap = gp(2011),
      Bp = gp(120),
      Ip = gp(1446),
      lp = gp(11990);

    function bp() {
      const pp = Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM);
      return null === pp ? null : (Bp.currentUrl.removeSearchParam(Bp.MATCH_REPLAY_PARAM), function(pp) {
        return "string" === typeof pp && Op.test(pp)
      }(pp) ? pp : null)
    }

    function jp() {
      return Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM)
    }

    function qp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jp();
      if (null === op) return pp;
      const gp = new URL(pp, window.location.origin);
      return gp.searchParams.set(Bp.MATCH_REPLAY_PARAM, op), gp.pathname + gp.search + gp.hash
    }
    async function Cp(pp) {
      (0, lp.h)(lp.c.matchDownloading);
      try {
        return {
          bytes: await ap.d.getMatchReplay(await Ip.userContextManager.getCurrentUserContext(), pp),
          source: {
            fileName: pp.slice(pp.lastIndexOf("/") + 1)
          }
        }
      } catch (gp) {
        const pp = gp instanceof Dp.b && 435 === gp.httpCode && ("object" === typeof(op = gp.responseBody) && null !== op && op.reason === Zp.reason) ? lp.c.matchNotKept : lp.c.matchDownloadFailed;
        throw new Error(pp.text, {
          cause: gp
        })
      } finally {
        (0, lp.d)(lp.c.matchDownloading)
      }
      var op
    }
  },
  11990: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => Bp,
      h: () => Ip,
      k: () => ap
    });
    var Zp = gp(20);
    const Tp = 1500,
      zp = 1e3,
      Op = {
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
      Dp = new Set(Object.values(Op).filter((pp => "Error" === pp.type)).map((pp => pp.text)));

    function ap(pp) {
      return pp instanceof Error && Dp.has(pp.message) ? pp.message : void 0
    }

    function Bp(pp) {
      Zp.e.Zl("hideBottomMessage", pp.text)
    }

    function Ip(pp) {
      var op;
      const gp = null !== (op = pp.timeoutMs) && void 0 !== op ? op : "Error" === pp.type ? Tp : zp;
      Zp.e.Zl("showBottomMessage", {
        message: pp.text,
        timeoutLength: gp,
        type: pp.type
      })
    }
  },
  12028: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      g: () => Op,
      k: () => Dp,
      n: () => zp
    });
    let Zp = Promise.resolve(),
      Tp = !1;

    function zp(pp) {
      Zp = pp, Tp = !1;
      const op = () => {
        Zp === pp && (Tp = !1)
      };
      pp.then(op, op)
    }

    function Op() {
      return Zp
    }

    function Dp() {
      Tp = !0
    }

    function ap() {
      return Tp
    }
  },
  11970: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      g: () => ap,
      k: () => Op,
      m: () => Ip,
      o: () => lp,
      q: () => jp,
      t: () => bp
    });
    var Zp = gp(937),
      Tp = gp(6752);

    function zp(pp) {
      return Op(pp) === Zp.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Op(pp) {
      return "object" === typeof pp && null !== pp ? pp.code : void 0
    }
    const Dp = new Set([Zp.d.failedConnectionArgs.code, Zp.d.failedConnectionArgs2.code, Zp.d.failedConnectionArgs4.code, Zp.d.failedConnectionArgs5.code]);

    function ap(pp) {
      return "refused" === (null === pp || void 0 === pp ? void 0 : pp.at) && Dp.has(pp.code)
    }
    let Bp = 0;

    function Ip() {
      return Bp++, 1 === Bp ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function lp(pp) {
      var op;
      return null !== (op = Object.keys(Tp.e).find((op => Tp.e[op] === pp))) && void 0 !== op ? op : null
    }

    function bp(pp) {
      return "notWhitelisted" === pp ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jp = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12030: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op
    });
    var Zp = gp(18),
      Tp = gp(1198),
      zp = gp(106);

    function Op() {
      const pp = Zp.b.get("clientEscMenuOptions");
      return Zp.b.get("isTouchScreen") || (0, zp.isMobile)() ? (0, Tp.r)(pp) : pp.mouseSensitivity
    }
  },
  11966: (pp, op, gp) => {
    gp.d(op, {
      b: () => Bp,
      d: () => ap
    });
    var Zp = gp(441);

    function Tp(pp) {
      if (!pp.startsWith("{")) return pp;
      let op;
      try {
        op = JSON.parse(pp)
      } catch {
        return pp
      }
      return function(pp) {
        if (null === (0, Zp.Od)(pp)) return !1;
        const {
          params: op
        } = pp;
        return void 0 === op || "object" === typeof op && null !== op && Object.values(op).every((pp => "string" === typeof pp))
      }(op) ? op : pp
    }
    var zp = gp(1521),
      Op = gp(1574);

    function Dp(pp) {
      return (0, zp.y)(Op.f.get().getCurrentLanguageCode(), pp.translationKey, pp.params)
    }

    function ap(pp) {
      const op = Tp(pp);
      return "string" === typeof op ? op : Dp(op)
    }

    function Bp(pp) {
      const op = Tp(pp);
      return "string" === typeof op ? op : Dp({
        translationKey: "moderation:kicked",
        params: {
          reason: Dp(op)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);