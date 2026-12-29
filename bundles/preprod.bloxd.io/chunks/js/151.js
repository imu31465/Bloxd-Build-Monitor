export const id = 151;
export const ids = [150, 151];
export const modules = {
  13869: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => ze
    });
    var Xk = Ck(2092),
      Sk = Ck(21),
      Tk = Ck(7920),
      wk = Ck(62),
      ik = Ck(1994);
    var Gk = Ck(2756),
      Vk = Ck(2079),
      Yk = Ck(1874),
      dk = Ck(1510),
      uk = Ck(13877),
      Kk = Ck(13884),
      Qk = Ck(13891),
      Jk = Ck(3259),
      Pk = Ck(417),
      xk = Ck(1420),
      ck = Ck(1502),
      Ak = Ck(26),
      yk = Ck(1552),
      Uk = Ck(2501),
      Rk = Ck(116),
      lk = Ck(814),
      pk = Ck(3101),
      nk = Ck(1797),
      fk = Ck(1988),
      Zk = Ck(6736);

    function ak() {
      (0, fk.h)();
      const kk = () => {
          setTimeout(fk.t, 0)
        },
        ek = ek => {
          (function(kk) {
            return !/^F\d+$/.test(kk.key) && (0, Zk.b)(kk)
          })(ek) && kk()
        };
      return window.addEventListener("click", kk), window.addEventListener("keydown", ek), () => {
        window.removeEventListener("click", kk), window.removeEventListener("keydown", ek)
      }
    }
    var qk = Ck(7089),
      bk = Ck(7697),
      rk = Ck(7490),
      Mk = Ck(7399),
      jk = Ck(6871),
      Lk = Ck(3272),
      zk = Ck(132),
      hk = Ck(10965),
      Dk = Ck(135),
      Ek = Ck(747),
      sk = Ck(149),
      Ik = Ck(7422),
      tk = Ck(745),
      Wk = Ck(2058),
      Hk = Ck(1876),
      vk = Ck(13898),
      mk = Ck(6653),
      Ok = Ck(1402);

    function gk() {
      (0, wk.useEffect)((() => {
        mk.g.skipPlayWait()
      }), [])
    }

    function Nk(kk) {
      let {
        onApply: ek,
        onSkip: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return gk(), (0, Ok.jsx)(Hk.n, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Ok.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Xk("customTexturePack:downloadPrompt"), (0, Ok.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Xk("customTexturePack:authorWarning")
          }), (0, Ok.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Xk("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: ek
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ck
        }
      })
    }

    function Bk(kk) {
      let {
        onRetry: ek,
        onSkip: Ck
      } = kk;
      return gk(), (0, Ok.jsx)(Hk.n, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: ek
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ck
        }
      })
    }
    async function Fk(kk, ek) {
      let Ck = !1;
      const Xk = Yk.NotificationProvider.showCustomPopup({
          body: ek => kk((() => {
            Ck = !0, ek()
          }), ek),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Sk = () => {
          Xk.tearDownNotification()
        };
      return null === ek || void 0 === ek || ek.addEventListener("abort", Sk, {
        once: !0
      }), await Xk.getResult(), null === ek || void 0 === ek || ek.removeEventListener("abort", Sk), Ck && !(null !== ek && void 0 !== ek && ek.aborted)
    }

    function ke() {
      return Fk(((kk, ek) => (0, Ok.jsx)(Nk, {
        onApply: kk,
        onSkip: ek
      })))
    }
    ke.failed = (kk, ek) => {
      return (0, Wk.e)(ek) ? Promise.resolve(!1) : Fk(((kk, ek) => (0, Ok.jsx)(Bk, {
        onRetry: kk,
        onSkip: ek
      })), Ck);
      var Ck
    };
    let ee = {
      wanted: !1
    };
    let Ce = null;

    function Xe(kk) {
      kk.setGamePackConfirm(ke), Ce = kk
    }
    var Se = Ck(1211),
      oe = Ck(2659),
      Te = Ck(2637),
      we = Ck(7386),
      ie = Ck(2560),
      Ge = Ck(13905),
      Ve = Ck(2534),
      Ye = Ck(13911),
      de = Ck(3187),
      ue = Ck(13914),
      Ke = Ck(7133);
    class Qe extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Je = Ck(8049),
      Pe = Ck(13922),
      xe = Ck(1635),
      ce = Ck(2495),
      Ae = Ck(13924),
      ye = Ck(1165),
      Ue = Ck(13933),
      Re = Ck(2056),
      le = Ck(1187),
      pe = Ck(3527),
      ne = Ck(795);

    function fe() {
      !(0, ne.g)("portrait_fov_v1") && (0, le.g)() && ((0, ne.m)("portrait_fov_v1"), (0, pe.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Re.flushClientAnalyticsEvents)())
    }
    var Ze = Ck(1152);

    function ae(kk, ek, Ck) {
      let Xk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, hk.g)();
      const Sk = (0, hk.e)((0, zk.d)(kk, ek), Xk);
      return void 0 === Ck ? Sk : (0, zk.v)(Sk, Ck)
    }

    function qe() {
      Gk.gameBridge.send("setLookSensitivity", (0, Ue.d)())
    }
    const be = 45e3;

    function re(kk, ek) {
      return Jk.d.setupDiscordLobby(kk, "classic").then((() => ({
        next: "matchmake",
        discordContext: kk
      }))).catch((async kk => {
        if (console.error("Failed to setup discord lobby", kk), null !== Sk.b.get("discordContext") || !ek()) return {
          next: "back"
        };
        const Ck = await (0, Te.c)();
        return null === Ck ? {
          next: "home"
        } : re(Ck, ek)
      }))
    }

    function Me(kk) {
      if (null === kk || void 0 === kk || !kk.isError()) return !1;
      const ek = kk.asError();
      return ek.code === Pk.k.REQUEST_TO_MATCHMAKING && !(0, ce.d)(ek.debugResult.error)
    }

    function je(kk) {
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isError()) && !0 === kk.asError().debugResult.serverWaitEnded
    }
    async function Le(kk, ek, Ck, Xk) {
      const wk = (0, Je.I)(ek);
      async function ik(kk, ek, Ck, ik) {
        if (ik.aborted) return null;
        null === Sk.b.get("gameEntrySource") && (0, Sk.n)("directPlayUrl"), (0, vk.loadWasmPlay)().catch((() => {})), Sk.b.set({
          gameState: "findingLobby"
        }), Ak.k.Xd("loadingScreenState", "loadingPage:findingLobby");
        const Vk = await xk.userContextManager.getCurrentUserContext();
        Vk.markTrafficCodeWanted(), Vk.playerHasRank("admin") || Gk.gameBridge.send("setRequestedReview", null), Gk.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: ek,
          discordContext: kk instanceof Ek.f ? kk.getSerialisableParams() : null
        });
        const Yk = mk.g.playInputAt();
        (0, ie.h)(null !== Yk && void 0 !== Yk ? Yk : performance.now()), Xk.fromTap = null !== Yk, Xk.mark("phase_join_started");
        const dk = await async function(kk, ek, Ck, Xk, Sk, wk, ik) {
          try {
            await (0, Ze.g)(Tk.reqLibsLoadedPromise, be, "Required libraries timed out")
          } catch (Gk) {
            const kk = Gk instanceof Ze.e ? `Required libraries still loading after ${be/1e3} s: ${(0,Tk.requiredLibsPending)().join(", ")}` : Gk.toString();
            return yk.d.errorWithCode(kk, Pk.k.LOAD_REQUIRED_LIBS, {
              error: Gk,
              severity: "medium"
            })
          }
          return Ak.k.Xd("matchmakeAndPlayStepCompleted", {
            step: Pk.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), ik.mark("phase_libs"), (0, Tk.matchmakeAndPlayMaybeUnloaded)(kk, ek, Ck, Xk, Sk, wk, ik)
        }(kk, ek, Ck, Vk, ik, wk, Xk), uk = dk.isError() ? dk.asError() : null;
        if (ik.aborted) return uk && (0, Ye.d)(dk), Gk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== uk && void 0 !== uk && uk.debugResult.ik) return console.log("Join cancelled:", uk.message), null;
        if (uk) return dk;
        const {
          gameNameWithVariation: Kk,
          lobbyName: Qk
        } = dk.getValue();
        return qe(), (0, xe.sb)().setGameViewShown(!0), Vk.recordJoin(Kk, Qk), (0, Ik.d)(Kk), (0, nk.Y)(), dk
      }
      return wk && (0, Sk.n)("updateRejoin"), (0, de.k)((async Sk => {
        Xk.mark("phase_prepared");
        const Tk = ck.i.waitOnCheckFromPlay();
        try {
          var Vk;
          let Xk = kk,
            Tk = await ik(Xk, ek, Ck, Sk);
          for (let kk = 0; wk && kk < Je.m; kk++) {
            if (je(Tk)) {
              if ("string" !== typeof Xk || !(0, tk.B)(Xk)) break;
              kk = Je.m - 1, (0, Pe.j)(Sk)
            }
            if (!Me(Tk) || !await (0, Je.J)((0, Je.v)(kk), Sk)) break;
            Xk = (0, Je.w)(Xk, kk + 1, "string" === typeof Xk && (0, tk.B)(Xk)), Tk = await ik(Xk, ek, Ck, Sk)
          }
          return null !== (Vk = Tk) && void 0 !== Vk && Vk.isError() && (0, Ye.d)(Tk), Tk
        } catch (Yk) {
          if ((0, Ve.reportClientError)("matchmake_failed", Yk, "unexpected"), Gk.gameBridge.send("leaveGame", {
              reloadPath: Sk.aborted ? null : "/"
            }), Sk.aborted) return null;
          throw Yk
        } finally {
          Tk()
        }
      }), (async kk => {
        var Ck;
        if (wk) return;
        const Xk = (0, nk.F)();
        null !== Xk && (await Xk, kk.aborted) || (null !== (Ck = Dk.b[ek]) && void 0 !== Ck && Ck.playAdBeforeMatchmaking ? (mk.g.skipPlayWait(), await new Promise((kk => {
          (0, nk.ob)((() => {
            kk(!0)
          }), "video_start")
        }))) : (0, nk.ob)((() => {}), "video_start"))
      }))
    }

    function ze() {
      const {
        t: kk
      } = (0, dk.D)(), ek = (0, Vk.useNavigatePreserveSearch)(), Ck = (0, Xk.x)(), Jk = (0, Xk.F)(), ck = (0, wk.useRef)({
        t: kk,
        navigate: ek
      });
      ck.current = {
        t: kk,
        navigate: ek
      };
      const Zk = (0, wk.useRef)("");
      Zk.current = Ck.pathname + Ck.search;
      const {
        gameState: zk,
        clientEscMenuOptions: Ek
      } = (0, Sk.r)(["gameState", "clientEscMenuOptions"]), Ik = (0, wk.useRef)(null), Wk = (0, wk.useRef)(!1), Hk = (0, wk.useRef)(!1), [gk, Nk] = (0, wk.useState)(0);
      (0, ik.h)(xe.d, (() => {
        Hk.current = !0, Nk((kk => kk + 1))
      })), (0, wk.useEffect)((() => () => {
        Ak.k.Xd("leftPlayPage")
      }), []), (0, de.l)(), (0, de.o)(), (0, wk.useEffect)((() => {
        let kk = !0;
        return (0, vk.loadWasmPlay)().then((ek => {
          kk && Xe(ek)
        })).catch((() => {})), () => {
          var ek;
          kk = !1, ee.wanted = !1, null === (ek = Ce) || void 0 === ek || ek.setGamePackConfirm(null), Ce = null
        }
      }), []), (0, wk.useEffect)((() => {
        var kk, ek, Xk, wk;
        const ik = Hk.current;
        Hk.current = !1;
        const {
          t: dk,
          navigate: fk
        } = ck.current, ak = (0, Se.m)(Jk, Ck.search);
        if (Jk.lobbyName && !new URLSearchParams(Ck.search).has("lobby")) return void fk(ae(ak.gameNameWithVariation, ak.lobbyName, ak.review), {
          replace: !0
        });
        let qk = Promise.resolve({
          next: "matchmake"
        });
        const zk = (0, Se.g)(Ck.pathname, ak.lobbyName, Sk.b.get("discordContext"));
        if (Ck.pathname === Se.e) {
          if (null === zk) return void fk("/")
        } else if (!ak.gameNameWithVariation || !(0, tk.y)(ak.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${ak.gameNameWithVariation}`), void fk(-1);
        const Ek = Ik.current;
        if (!ik && null !== Ek && ak.gameNameWithVariation === Ek.gameNameWithVariation && ak.lobbyName === Ek.lobbyName) return;
        if (Gk.gameBridge.latest("connectedGame").replay) return void(0, de.g)(null);
        if ("releaseCountdown" === (null === (kk = (0, Lk.l)(ak.gameNameWithVariation)) || void 0 === kk ? void 0 : kk.type)) return console.error(`Game hasn't been released yet: ${ak.gameNameWithVariation}`), void fk(-1);
        let gk = !1;
        const Nk = Ck.pathname + Ck.search,
          Bk = () => !gk && Zk.current === Nk;
        null !== zk ? qk = re(zk, Bk) : (0, lk.isDiscordClient)() && (0, Se.i)(ak.lobbyName) && (qk = (0, Se.j)(ak.lobbyName, {
          getActivitySdk: () => nk.bloxdSdkManager.discordActivity(),
          getUserContext: () => xk.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: oe.c,
          activityDiscordContextByLoggingInAgain: async () => Bk() ? await (0, Te.c)() : null
        }).then((kk => function(kk, ek) {
          switch (kk.next) {
            case "joinWithContext":
              return re(kk.discordContext, ek);
            case "discordLogin":
            case "home":
              return {
                next: kk.next
              };
            case "joinByName":
              return {
                next: "matchmake"
              }
          }
        }(kk, Bk)), (() => ({
          next: "matchmake"
        }))));
        const Fk = Wk.current;
        Wk.current = !1, (0, nk.R)(), Gk.gameBridge.send("setRequestedReview", null !== (ek = ak.review) && void 0 !== ek ? ek : null), Sk.b.set({
          gameState: "loadingScreen"
        });
        const ke = function() {
            ee.wanted = !1;
            const kk = {
              wanted: !0
            };
            return ee = kk, () => kk.wanted
          }(),
          Ce = new Ge.e,
          Ve = ak.gameNameWithVariation,
          Ye = void 0 !== Ve && (0, sk.k)(Ve);
        let Je = Promise.resolve();
        if (Ve) {
          const kk = Promise.all([(0, vk.loadWasmPlay)(), xk.userContextManager.getCurrentUserContext()]).then((kk => {
            let [ek, Ck] = kk;
            if (Ce.mark("phase_pack_begin"), ke()) return (0, Ae.h)(), Xe(ek), ek.packForGame(Ve, Ck, ke)
          })).catch((kk => {
            console.error("Failed to check for custom texture pack", kk)
          })).then((() => {
            Ce.mark("phase_pack")
          }));
          Je = kk;
          const ek = Ye ? kk : (0, vk.loadWasmPlay)().catch((() => {})),
            Ck = qk;
          qk = ek.then((() => Ck))
        }(0, Ae.j)(Je);
        const Pe = {
          game: ak.gameNameWithVariation,
          custom: Ye,
          lobbyName: null !== (Xk = ak.lobbyName) && void 0 !== Xk ? Xk : null,
          direct: null !== ak.directJoinVmUrl && void 0 !== ak.directJoinVmUrl,
          discord: null !== zk || (0, Se.i)(ak.lobbyName),
          adBeforeMatchmaking: void 0 !== Ve && !0 === (null === (wk = Dk.b[Ve]) || void 0 === wk ? void 0 : wk.playAdBeforeMatchmaking),
          afterAnother: null !== Ik.current || (0, de.b)()
        };
        (0, ue.n)(null), (0, Ke.c)();
        const xe = void 0 === (ye = Pe).game || ye.custom || ye.direct || ye.discord || ye.adBeforeMatchmaking || ye.afterAnother ? null : () => {
          (0, ie.f)(function() {
            var kk;
            return null !== (kk = mk.g.playInputAt()) && void 0 !== kk ? kk : performance.now()
          }()),
          function(kk, ek, Ck, Xk) {
            const Sk = (0, ue.m)();
            Tk.matchmakingLibrariesPromise.then((kk => {
              kk.loadGameAheadOfCode(ek, Xk)
            })).catch((() => {})), (0, ue.n)({
              key: (0, ue.i)(kk, ek),
              settled: Promise.all([Tk.matchmakingLibrariesPromise, xk.userContextManager.getCurrentUserContext()]).then((Xk => {
                let [Tk, wk] = Xk;
                if ((0, ue.m)() !== Sk) throw new Qe;
                return Ck.mark("phase_ahead_sent"), Tk.matchmakeForAhead(kk, ek, wk).then((kk => (Ck.markAnswer("ahead", kk), kk)))
              })).catch((kk => ({
                result: kk instanceof Qe ? yk.d.errorWithCode(kk.message, Pk.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  ik: !0
                }) : yk.d.errorWithCode(String(kk), Pk.k.REQUEST_TO_MATCHMAKING, {
                  error: kk,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Pe.lobbyName, Pe.game, Ce, Bk)
        };
        var ye;
        const Ue = null !== Ik.current;
        Ik.current = null, (0, de.g)(null);
        const Re = () => {
          Fk || Gk.gameBridge.latest("connectedGame").review ? (0, Vk.navigateToHomePage)() : (Wk.current = Ue, fk(-1))
        };
        return (0, ue.e)(qk, xe, (kk => {
          let {
            next: ek,
            discordContext: Ck
          } = kk;
          Bk() && (Ce.mark("phase_gate"), "matchmake" === ek ? Le(null !== Ck && void 0 !== Ck ? Ck : ak.lobbyName, Ck ? "classic" : ak.gameNameWithVariation, ak.directJoinVmUrl, Ce).then((kk => {
            if (null !== kk && Bk())
              if (kk.isError()) {
                var ek, Ck;
                const Xk = kk.asError(),
                  Tk = null !== (ek = Xk.debugResult.severity) && void 0 !== ek ? ek : "high";
                if (Ak.k.Xd("joinFailed", {
                    step: null !== (Ck = Xk.code) && void 0 !== Ck ? Ck : null,
                    severity: Tk
                  }), (0, ce.d)(Xk.debugResult.error)) return void ce.h.reload();
                if (Xk.code === Pk.k.SHADER_PACK) return void(0, we.d)(Xk.message, fk);
                const wk = Sk.b.get("gameEntrySource"),
                  ik = (0, hk.g)(),
                  Vk = Xk.code === Pk.k.INITIALISE_WEBGL ? (0, rk.c)() : null,
                  {
                    error: Jk
                  } = Xk.debugResult;
                let xk;
                if ((0, Qk.d)(dk, Xk)) xk = Promise.resolve(!1);
                else if (null !== Vk) xk = (0, rk.h)(Vk);
                else if (Jk instanceof jk.j) xk = (0, Mk.h)(Jk);
                else {
                  let kk;
                  switch (Tk) {
                    case "low":
                      kk = "face-diagonal-mouth";
                      break;
                    case "medium":
                      kk = "face-worried";
                      break;
                    case "high":
                      kk = "face-dizzy"
                  }
                  const ek = Jk instanceof Ze.e;
                  let Ck = (0, uk.i)(Xk.message);
                  ek ? Ck = dk("general:gameFilesStalled") : Xk.debugResult.gameServerUnreachable ? Ck = dk((0, Rk.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Kk.g)(Xk.debugResult.joinFailure) && (Ck = dk((0, Kk.i)()));
                  xk = Yk.NotificationProvider.showPromptPopup({
                    icon: kk,
                    title: Pk.E[Xk.code],
                    subtitle: (0, Ok.jsxs)(Ok.Fragment, {
                      children: [Ck, Jk instanceof Error && !ek && (0, Ok.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Ok.jsx)(bk.e, {
                          errorString: Jk.stack
                        })
                      })]
                    }),
                    confirmText: dk("general:tryAgain"),
                    cancelText: dk("general:cancel")
                  }).getResult().then((kk => !0 === kk))
                }
                xk.then((kk => {
                  if (kk) {
                    (0, Sk.n)(wk);
                    const kk = ae(ak.gameNameWithVariation, ak.lobbyName, ak.review, ik);
                    "low" === Tk ? fk(kk) : (0, Uk.reloadBloxd)(kk)
                  }
                })), Gk.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Re()
              } else {
                const {
                  gameNameWithVariation: ek,
                  lobbyName: Ck
                } = kk.getValue();
                Ik.current = {
                  gameNameWithVariation: ek,
                  lobbyName: Ck
                };
                const Xk = ae(ek, Ck, ak.review);
                fk(Xk, {
                  replace: !0
                })
              }
          })).catch((kk => {
            if (!Bk()) return;
            Ak.k.Xd("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const ek = (0, hk.g)();
            Yk.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Ok.jsxs)(Ok.Fragment, {
                children: [dk("homePage:pleaseCopyError"), (0, Ok.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Ok.jsx)(bk.e, {
                    errorString: kk.stack
                  })
                })]
              }),
              confirmText: dk("general:tryAgain"),
              cancelText: dk("general:cancel")
            }).getResult().then((kk => {
              !0 === kk && (0, Uk.reloadBloxd)(ae(ak.gameNameWithVariation, ak.lobbyName, ak.review, ek))
            })), Re()
          })) : "discordLogin" === ek ? ((0, pk.c)(), (0, Vk.navigateToHomePage)()) : "home" === ek ? (0, Vk.navigateToHomePage)() : fk(-1))
        }), Bk), () => {
          gk = !0
        }
      }), [Jk, Ck.search, Ck.pathname, gk]), (0, wk.useEffect)((() => {
        const kk = "inGame" === zk && (0, qk.l)();
        Ek.disableFullscreen && (0, fk.i)() ? (0, fk.n)() : Ek.disableFullscreen || !(0, fk.j)() || kk || (0, fk.v)({
          automatic: !0
        })
      }), [zk, Ek]), (0, wk.useEffect)((() => {
        if ("inGame" === zk && !Ek.disableFullscreen && !(0, Rk.isMobile)()) return ak()
      }), [zk, Ek.disableFullscreen]), (0, wk.useEffect)((() => {
        "inGame" === zk && qe()
      }), [zk, Ek]), (0, wk.useEffect)((() => {
        if ("inGame" !== zk) return;
        const kk = (0, ye.y)(qe),
          ek = (0, Ak.l)("appManagerUpdated|isTouchScreen", qe),
          Ck = ((0, ye.r)() && fe(), (0, ye.y)((kk => {
            kk && fe()
          })));
        return () => {
          kk(), ek(), Ck()
        }
      }), [zk]);
      const Bk = function(kk) {
          const ek = (0, Sk.j)(kk),
            [Ck, Xk] = (0, wk.useState)(0),
            [Tk, Gk] = (0, wk.useState)(!1);
          (0, ik.h)("gameJoined", (() => {
            (0, Sk.j)(Sk.b.get("gameState")) && (Xk((kk => kk + 1)), Gk(!0))
          })), (0, wk.useEffect)((() => {
            ek || Gk(!1)
          }), [ek]);
          const Vk = "inGame" === kk;
          return {
            mounted: Vk || ek && Tk,
            shown: Vk,
            key: Ck
          }
        }(zk),
        Fk = function() {
          const [, kk] = (0, wk.useState)(0);
          return (0, wk.useEffect)((() => {
            if (void 0 !== Tk.JoinWaitPrewarm) return;
            let ek = !0;
            return Tk.inGameUiLibrariesPromise.then((() => {
              ek && kk((kk => kk + 1))
            }), (() => {})), () => {
              ek = !1
            }
          }), []), Tk.JoinWaitPrewarm
        }();
      return (0, Ok.jsxs)(Ok.Fragment, {
        children: [(0, Sk.j)(zk) && void 0 !== Fk && (0, Ok.jsx)(Fk, {}), Bk.mounted && (0, Ok.jsx)(Tk.InGameUi, {
          shown: Bk.shown
        }, Bk.key)]
      })
    }
  },
  13891: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk,
      g: () => xk
    });
    var Xk = Ck(417),
      Sk = Ck(900),
      Tk = Ck(149),
      wk = Ck(1340),
      ik = Ck(745),
      Gk = Ck(2756),
      Vk = Ck(3272),
      Yk = Ck(2058),
      dk = Ck(1874),
      uk = Ck(1420),
      Kk = Ck(13884),
      Qk = Ck(2079),
      Jk = Ck(2102);

    function Pk(kk, ek) {
      const Ck = !0 === ek.debugResult.gameRefused,
        Tk = Ck || ek.code === Xk.k.REQUEST_TO_MATCHMAKING ? (0, Kk.k)(ek.message) : null;
      if (null !== Tk) return Uk(kk, kk((0, Kk.q)(Tk)), kk(Kk.n[Tk])), !0;
      if (Ck) return async function(kk) {
        const {
          gameNameWithVariation: ek,
          lobbyName: Ck,
          shownLobbyName: Xk
        } = Gk.gameBridge.latest("connectedGame"), Sk = "classic" === ek && (0, ik.w)(Ck) ? Xk : await (0, Vk.i)(kk, ek, Ck);
        return "" !== Sk ? kk("general:cantJoinGame", {
          game: Sk
        }) : kk("general:cantJoinThisGame")
      }(kk).then((Ck => {
        Uk(kk, Ck, ek.message)
      })), !0;
      const {
        joinFailure: wk
      } = ek.debugResult, Yk = "refused" === (null === wk || void 0 === wk ? void 0 : wk.at) ? wk.code : null;
      return Yk === Sk.e.reviewLobbyEmpty.code ? (Uk(kk, kk("general:cantJoinThisGame"), Sk.e.reviewLobbyEmpty.text), !0) : Yk === Sk.e.schematicNotPublished.code ? (async function(kk, ek) {
        const Ck = ck(),
          Xk = await yk(Ck);
        if (null === Xk || Xk.gamePublished || !await async function(kk) {
            const ek = await uk.userContextManager.getCurrentUserContext();
            return !ek.playerHasRank("developer") || ek.getPlayerName() === kk.owner.name
          }(Xk)) return void Uk(kk, kk("general:cantJoinThisGame"), ek);
        await Ak(kk, "rocket-launch", kk("studio:gameNotPublishedTitle", {
          game: Xk.name
        }), kk("studio:publishInStudio"), Ck)
      }(kk, ek.message), !0) : (Yk === Sk.e.schematicBanned.code || Yk === Sk.e.customGameTakenDown.code) && (yk(ck()).then((ek => {
        xk(kk, ek)
      })), !0)
    }

    function xk(kk, ek) {
      !0 !== (null === ek || void 0 === ek ? void 0 : ek.takenDown) ? Uk(kk, kk("general:cantJoinThisGame"), Sk.e.customGameTakenDown.text) : Ak(kk, "lock", kk("studio:gameTakenDownTitle", {
        game: ek.name
      }), kk("studio:viewInStudio"), ek.schematicId)
    }

    function ck() {
      return (0, Tk.u)(Gk.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Ak(kk, ek, Ck, Xk, Sk) {
      !0 === await dk.NotificationProvider.showPromptPopup({
        icon: ek,
        title: Ck,
        confirmText: Xk,
        cancelText: kk("general:cancel")
      }).getResult() && (0, Qk.navigatePreserveSearch)((0, Jk.s)((0, wk.b)(Sk), "manage"))
    }
    async function yk(kk) {
      try {
        return await Yk.c.getGame(await uk.userContextManager.getCurrentUserContext(), kk, !0)
      } catch (ek) {
        return (0, Yk.e)(ek) || console.error(`Failed to get game ${kk}`, ek), null
      }
    }

    function Uk(kk, ek, Ck) {
      dk.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ek,
        subtitle: Ck,
        confirmText: kk("general:ok"),
        cancelText: ""
      })
    }
  },
  10965: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      e: () => Qk,
      g: () => Kk,
      k: () => dk,
      o: () => uk
    });
    var Xk = Ck(10978),
      Sk = Ck(417),
      Tk = Ck(2058),
      wk = Ck(129),
      ik = Ck(1420),
      Gk = Ck(10969);
    const Vk = "~potg",
      Yk = "~start";

    function dk(kk, ek) {
      const {
        from: Ck,
        followEntityId: Sk
      } = ek, Tk = null !== Sk && Xk.b.test(Sk) ? `~${Sk}` : "";
      return "start" === Ck ? "" === Tk ? kk : `${kk}${Yk}${Tk}` : `${kk}${Vk}${Tk}`
    }

    function uk() {
      const kk = wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (wk.currentUrl.removeSearchParam(wk.MATCH_REPLAY_PARAM), function(kk) {
        const ek = kk.includes(Yk),
          Ck = ek ? Yk : Vk,
          Sk = kk.indexOf(Ck),
          Tk = Sk < 0 ? kk : kk.slice(0, Sk);
        if (!(0, Xk.j)(Tk)) return null;
        if (Sk < 0) return {
          key: Tk,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const wk = kk.slice(Sk + Ck.length);
        return "" === wk || wk.startsWith("~") ? {
          key: Tk,
          start: {
            from: ek ? "start" : "playOfTheGame",
            followEntityId: Xk.b.test(wk.slice(1)) ? wk.slice(1) : null
          }
        } : null
      }(kk))
    }

    function Kk() {
      return wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM)
    }

    function Qk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kk();
      if (null === ek) return kk;
      const Ck = new URL(kk, window.location.origin);
      return Ck.searchParams.set(wk.MATCH_REPLAY_PARAM, ek), Ck.pathname + Ck.search + Ck.hash
    }
    async function Jk(kk) {
      (0, Gk.l)(Gk.d.matchDownloading);
      try {
        return {
          bytes: await Tk.c.getMatchReplay(await ik.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1),
            matchKey: kk
          }
        }
      } catch (ek) {
        const kk = ek instanceof Sk.b && 435 === ek.httpCode && (0, Xk.f)(ek.responseBody) ? Gk.d.matchNotKept : Gk.d.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: ek
        })
      } finally {
        (0, Gk.h)(Gk.d.matchDownloading)
      }
    }
  },
  10969: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Vk,
      l: () => Yk,
      o: () => Gk
    });
    var Xk = Ck(26);
    const Sk = 1500,
      Tk = 1e3,
      wk = {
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
      ik = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Gk(kk) {
      return kk instanceof Error && ik.has(kk.message) ? kk.message : void 0
    }

    function Vk(kk) {
      Xk.k.Xd("hideBottomMessage", kk.text)
    }

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
      Xk.k.Xd("showBottomMessage", {
        message: kk.text,
        timeoutLength: Ck,
        type: kk.type
      })
    }
  },
  13924: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk,
      e: () => wk,
      h: () => ik,
      j: () => Tk
    });
    let Xk = Promise.resolve(),
      Sk = !1;

    function Tk(kk) {
      Xk = kk, Sk = !1;
      const ek = () => {
        Xk === kk && (Sk = !1)
      };
      kk.then(ek, ek)
    }

    function wk() {
      return Xk
    }

    function ik() {
      Sk = !0
    }

    function Gk() {
      return Sk
    }
  },
  13884: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Tk,
      g: () => Gk,
      h: () => wk,
      i: () => Yk,
      k: () => dk,
      n: () => Kk,
      q: () => uk
    });
    var Xk = Ck(900),
      Sk = Ck(8779);

    function Tk(kk) {
      return wk(kk) === Xk.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const ik = new Set([Xk.e.failedConnectionArgs.code, Xk.e.failedConnectionArgs2.code, Xk.e.failedConnectionArgs4.code, Xk.e.failedConnectionArgs5.code]);

    function Gk(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && ik.has(kk.code)
    }
    let Vk = 0;

    function Yk() {
      return Vk++, 1 === Vk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function dk(kk) {
      var ek;
      return null !== (ek = Object.keys(Sk.b).find((ek => Sk.b[ek] === kk))) && void 0 !== ek ? ek : null
    }

    function uk(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Kk = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13933: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(21),
      Sk = Ck(1165),
      Tk = Ck(116);

    function wk() {
      const kk = Xk.b.get("clientEscMenuOptions");
      return Xk.b.get("isTouchScreen") || (0, Tk.isMobile)() ? (0, Sk.u)(kk) : kk.mouseSensitivity
    }
  },
  13877: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Vk,
      i: () => Gk
    });
    var Xk = Ck(156);

    function Sk(kk) {
      if (!kk.startsWith("{")) return kk;
      let ek;
      try {
        ek = JSON.parse(kk)
      } catch {
        return kk
      }
      return function(kk) {
        if (null === (0, Xk.ud)(kk)) return !1;
        const {
          params: ek
        } = kk;
        return void 0 === ek || "object" === typeof ek && null !== ek && Object.values(ek).every((kk => "string" === typeof kk))
      }(ek) ? ek : kk
    }
    var Tk = Ck(1510),
      wk = Ck(1554);

    function ik(kk) {
      return (0, Tk.x)(wk.e.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
    }

    function Gk(kk) {
      const ek = Sk(kk);
      return "string" === typeof ek ? ek : ik(ek)
    }

    function Vk(kk) {
      const ek = Sk(kk);
      return "string" === typeof ek ? ek : ik({
        translationKey: "moderation:kicked",
        params: {
          reason: ik(ek)
        }
      })
    }
  },
  10978: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      d: () => wk,
      f: () => Sk,
      j: () => uk
    });
    const Xk = {
      reason: "matchNotKept"
    };

    function Sk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Xk.reason
    }
    const Tk = "replays/m/",
      wk = 7776e6,
      ik = "A-Za-z0-9_",
      Gk = new RegExp(`^${Tk.replace(/\//g,"\\/")}\\d{8}\\/[${ik}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Vk(kk) {
      return "string" === typeof kk && Gk.test(kk)
    }
    const Yk = /^[0-9A-Za-z_-]{1,24}$/;
    const dk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gk.source})|(${dk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function uk(kk) {
      return Vk(kk) || function(kk) {
        return "string" === typeof kk && dk.test(kk)
      }(kk)
    }
  },
  8779: (kk, ek, Ck) => {
    Ck.d(ek, {
      A: () => Tk,
      D: () => ik,
      F: () => Vk,
      b: () => wk,
      e: () => Sk,
      f: () => dk,
      h: () => uk,
      i: () => Pk,
      l: () => Gk,
      p: () => Xk,
      t: () => Kk,
      v: () => Qk,
      x: () => Jk
    });
    const Xk = ["public", "unlisted", "private"],
      Sk = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Tk = 20,
      wk = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      ik = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Gk = ["default", "customSchematic"],
      Vk = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Yk = ["survival", "peaceful", "creative"],
      dk = ["default", "flat", "twoDimensions", "skyGrid"],
      uk = ["dayNight", "fallDamage", "survivalGuns"],
      Kk = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Qk(kk) {
      return Yk.includes(kk)
    }

    function Jk(kk) {
      return dk.includes(kk)
    }
    const Pk = ["global", "perLobby", "none"]
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);