export const id = 228;
export const ids = [228];
export const modules = {
  12881: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => JR
    });
    var rk = jk(2044),
      Yk = jk(21),
      Qk = jk(7281),
      wk = jk(76),
      Tk = jk(1963);
    var ck = jk(2604),
      yk = jk(2034),
      Uk = jk(1828),
      Ak = jk(1528),
      Ck = jk(12890),
      Ek = jk(12896),
      Gk = jk(12899),
      Lk = jk(3089),
      Dk = jk(761),
      bk = jk(1463),
      Bk = jk(1525),
      Ik = jk(29),
      dk = jk(1576),
      lk = jk(2375),
      Sk = jk(117),
      qk = jk(835),
      nk = jk(2956),
      Kk = jk(1787),
      ak = jk(1949),
      pk = jk(6128);

    function zk() {
      (0, ak.i)();
      const kk = () => {
          setTimeout(ak.A, 0)
        },
        Rk = Rk => {
          (function(kk) {
            return !/^F\d+$/.test(kk.key) && (0, pk.b)(kk)
          })(Rk) && kk()
        };
      return window.addEventListener("click", kk), window.addEventListener("keydown", Rk), () => {
        window.removeEventListener("click", kk), window.removeEventListener("keydown", Rk)
      }
    }
    var Fk = jk(6448),
      Hk = jk(6972),
      Zk = jk(6812),
      tk = jk(6711),
      Xk = jk(6277),
      xk = jk(3109),
      Jk = jk(138),
      Nk = jk(12908),
      vk = jk(147),
      fk = jk(454),
      ik = jk(782),
      Vk = jk(6733),
      sk = jk(446),
      uk = jk(2015),
      Pk = jk(1833),
      mk = jk(12925),
      hk = jk(6056),
      gk = jk(1413);

    function ek() {
      (0, wk.useEffect)((() => {
        hk.f.skipPlayWait()
      }), [])
    }

    function Wk(kk) {
      let {
        onApply: Rk,
        onSkip: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return ek(), (0, gk.jsx)(Pk.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, gk.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [rk("customTexturePack:downloadPrompt"), (0, gk.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: rk("customTexturePack:authorWarning")
          }), (0, gk.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: rk("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Rk
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: jk
        }
      })
    }

    function Ok(kk) {
      let {
        onRetry: Rk,
        onSkip: jk
      } = kk;
      return ek(), (0, gk.jsx)(Pk.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Rk
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: jk
        }
      })
    }
    async function Mk(kk, Rk) {
      let jk = !1;
      const rk = Uk.NotificationProvider.showCustomPopup({
          body: Rk => kk((() => {
            jk = !0, Rk()
          }), Rk),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Yk = () => {
          rk.tearDownNotification()
        };
      return null === Rk || void 0 === Rk || Rk.addEventListener("abort", Yk, {
        once: !0
      }), await rk.getResult(), null === Rk || void 0 === Rk || Rk.removeEventListener("abort", Yk), jk && !(null !== Rk && void 0 !== Rk && Rk.aborted)
    }

    function kR() {
      return Mk(((kk, Rk) => (0, gk.jsx)(Wk, {
        onApply: kk,
        onSkip: Rk
      })))
    }
    kR.failed = (kk, Rk) => {
      return (0, uk.e)(Rk) ? Promise.resolve(!1) : Mk(((kk, Rk) => (0, gk.jsx)(Ok, {
        onRetry: kk,
        onSkip: Rk
      })), jk);
      var jk
    };
    let RR = {
      wanted: !1
    };
    let jR = null;

    function rR(kk) {
      kk.setGamePackConfirm(kR), jR = kk
    }
    var YR = jk(1232),
      QR = jk(6722),
      wR = jk(6696),
      TR = jk(2445),
      cR = jk(12928),
      yR = jk(2421),
      UR = jk(12932),
      AR = jk(3027),
      CR = jk(12935),
      ER = jk(6515);
    class GR extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var LR = jk(7351),
      DR = jk(12940),
      bR = jk(1663),
      BR = jk(2368),
      IR = jk(12944),
      dR = jk(1175),
      lR = jk(12951),
      SR = jk(2009),
      qR = jk(1192),
      nR = jk(3318),
      KR = jk(817);

    function aR() {
      !(0, KR.g)("portrait_fov_v1") && (0, qR.e)() && ((0, KR.k)("portrait_fov_v1"), (0, nR.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, SR.flushClientAnalyticsEvents)())
    }
    var pR = jk(1163);

    function zR(kk, Rk, jk) {
      let rk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Nk.j)();
      const Yk = (0, Nk.f)((0, Jk.e)(kk, Rk), rk);
      return void 0 === jk ? Yk : (0, Jk.q)(Yk, jk)
    }

    function FR() {
      ck.gameBridge.send("setLookSensitivity", (0, lR.b)())
    }
    const HR = 45e3;

    function ZR(kk) {
      return Lk.c.setupDiscordLobby(kk, "classic").then((() => ({
        next: "matchmake",
        discordContext: kk
      }))).catch((kk => (console.error("Failed to setup discord lobby", kk), {
        next: "back"
      })))
    }

    function oR(kk) {
      switch (kk.next) {
        case "joinWithContext":
          return ZR(kk.discordContext);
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

    function tR(kk) {
      if (null === kk || void 0 === kk || !kk.isError()) return !1;
      const Rk = kk.asError();
      return Rk.code === Dk.k.REQUEST_TO_MATCHMAKING && !(0, BR.d)(Rk.debugResult.error)
    }

    function XR(kk) {
      return !0 === (null === kk || void 0 === kk ? void 0 : kk.isError()) && !0 === kk.asError().debugResult.serverWaitEnded
    }
    async function xR(kk, Rk, jk, rk) {
      const wk = (0, LR.C)(Rk);
      async function Tk(kk, Rk, jk, Tk) {
        if (Tk.aborted) return null;
        null === Yk.c.get("gameEntrySource") && (0, Yk.m)("directPlayUrl"), (0, mk.loadWasmPlay)().catch((() => {})), Yk.c.set({
          gameState: "findingLobby"
        }), Ik.l.EA("loadingScreenState", "loadingPage:findingLobby");
        const yk = await bk.userContextManager.getCurrentUserContext();
        yk.markTrafficCodeWanted(), yk.playerHasRank("admin") || ck.gameBridge.send("setRequestedReview", null), ck.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Rk,
          discordContext: kk instanceof fk.f ? kk.getSerialisableParams() : null
        });
        const Uk = hk.f.playInputAt();
        (0, TR.f)(null !== Uk && void 0 !== Uk ? Uk : performance.now()), rk.fromTap = null !== Uk, rk.mark("phase_join_started");
        const Ak = await async function(kk, Rk, jk, rk, Yk, wk, Tk) {
          try {
            await (0, pR.g)(Qk.reqLibsLoadedPromise, HR, "Required libraries timed out")
          } catch (ck) {
            const kk = ck instanceof pR.e ? `Required libraries still loading after ${HR/1e3} s: ${(0,Qk.requiredLibsPending)().join(", ")}` : ck.toString();
            return dk.b.errorWithCode(kk, Dk.k.LOAD_REQUIRED_LIBS, {
              error: ck,
              severity: "medium"
            })
          }
          return Ik.l.EA("matchmakeAndPlayStepCompleted", {
            step: Dk.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Tk.mark("phase_libs"), (0, Qk.matchmakeAndPlayMaybeUnloaded)(kk, Rk, jk, rk, Yk, wk, Tk)
        }(kk, Rk, jk, yk, Tk, wk, rk), Ck = Ak.isError() ? Ak.asError() : null;
        if (Tk.aborted) return Ck && (0, UR.g)(Ak), ck.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Ck && void 0 !== Ck && Ck.debugResult.ij) return console.log("Join cancelled:", Ck.message), null;
        if (Ck) return Ak;
        const {
          gameNameWithVariation: Ek,
          lobbyName: Gk
        } = Ak.getValue();
        return FR(), (0, bR.jb)().setGameViewShown(!0), yk.recordJoin(Ek, Gk), (0, Vk.f)(Ek), (0, Kk.Y)(), Ak
      }
      return wk && (0, Yk.m)("updateRejoin"), (0, AR.j)((async Yk => {
        rk.mark("phase_prepared");
        const Qk = Bk.o.waitOnCheckFromPlay();
        try {
          var yk;
          let rk = kk,
            Qk = await Tk(rk, Rk, jk, Yk);
          for (let kk = 0; wk && kk < LR.h; kk++) {
            if (XR(Qk)) {
              if ("string" !== typeof rk || !(0, sk.F)(rk)) break;
              kk = LR.h - 1, (0, DR.h)(Yk)
            }
            if (!tR(Qk) || !await (0, LR.F)((0, LR.n)(kk), Yk)) break;
            rk = (0, LR.q)(rk, kk + 1, "string" === typeof rk && (0, sk.F)(rk)), Qk = await Tk(rk, Rk, jk, Yk)
          }
          return null !== (yk = Qk) && void 0 !== yk && yk.isError() && (0, UR.g)(Qk), Qk
        } catch (Uk) {
          if ((0, yR.reportClientError)("matchmake_failed", Uk, "unexpected"), ck.gameBridge.send("leaveGame", {
              reloadPath: Yk.aborted ? null : "/"
            }), Yk.aborted) return null;
          throw Uk
        } finally {
          Qk()
        }
      }), (async kk => {
        var jk;
        if (wk) return;
        const rk = (0, Kk.J)();
        null !== rk && (await rk, kk.aborted) || (null !== (jk = vk.c[Rk]) && void 0 !== jk && jk.playAdBeforeMatchmaking ? (hk.f.skipPlayWait(), await new Promise((kk => {
          (0, Kk.sb)((() => {
            kk(!0)
          }), "video_start")
        }))) : (0, Kk.sb)((() => {}), "video_start"))
      }))
    }

    function JR() {
      const {
        t: kk
      } = (0, Ak.D)(), Rk = (0, yk.useNavigatePreserveSearch)(), jk = (0, rk.v)(), Lk = (0, rk.E)(), Bk = (0, wk.useRef)({
        t: kk,
        navigate: Rk
      });
      Bk.current = {
        t: kk,
        navigate: Rk
      };
      const pk = (0, wk.useRef)("");
      pk.current = jk.pathname + jk.search;
      const {
        gameState: Jk,
        clientEscMenuOptions: fk
      } = (0, Yk.p)(["gameState", "clientEscMenuOptions"]), Vk = (0, wk.useRef)(null), uk = (0, wk.useRef)(!1), Pk = (0, wk.useRef)(!1), [ek, Wk] = (0, wk.useState)(0);
      (0, Tk.e)(bR.b, (() => {
        Pk.current = !0, Wk((kk => kk + 1))
      })), (0, wk.useEffect)((() => () => {
        Ik.l.EA("leftPlayPage")
      }), []), (0, AR.m)(), (0, AR.n)(), (0, wk.useEffect)((() => {
        let kk = !0;
        return (0, mk.loadWasmPlay)().then((Rk => {
          kk && rR(Rk)
        })).catch((() => {})), () => {
          var Rk;
          kk = !1, RR.wanted = !1, null === (Rk = jR) || void 0 === Rk || Rk.setGamePackConfirm(null), jR = null
        }
      }), []), (0, wk.useEffect)((() => {
        var kk, Rk, rk, wk;
        const Tk = Pk.current;
        Pk.current = !1;
        const {
          t: Ak,
          navigate: ak
        } = Bk.current, zk = (0, YR.j)(Lk, jk.search);
        if (Lk.lobbyName && !new URLSearchParams(jk.search).has("lobby")) return void ak(zR(zk.gameNameWithVariation, zk.lobbyName, zk.review), {
          replace: !0
        });
        let Fk = Promise.resolve({
          next: "matchmake"
        });
        const Jk = (0, YR.d)(jk.pathname, zk.lobbyName, Yk.c.get("discordContext"));
        if (jk.pathname === YR.b) {
          if (null === Jk) return void ak("/")
        } else if (!zk.gameNameWithVariation || !(0, sk.B)(zk.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${zk.gameNameWithVariation}`), void ak(-1);
        const fk = Vk.current;
        if (!Tk && null !== fk && zk.gameNameWithVariation === fk.gameNameWithVariation && zk.lobbyName === fk.lobbyName) return;
        if (ck.gameBridge.latest("connectedGame").replay) return void(0, AR.h)(null);
        if ("releaseCountdown" === (null === (kk = (0, xk.j)(zk.gameNameWithVariation)) || void 0 === kk ? void 0 : kk.type)) return console.error(`Game hasn't been released yet: ${zk.gameNameWithVariation}`), void ak(-1);
        null !== Jk ? Fk = ZR(Jk) : (0, qk.isDiscordClient)() && (0, YR.e)(zk.lobbyName) && (Fk = (0, YR.h)(zk.lobbyName, {
          getActivitySdk: () => Kk.bloxdSdkManager.discordActivity(),
          getUserContext: () => bk.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: QR.b
        }).then(oR, (() => ({
          next: "matchmake"
        }))));
        const ek = uk.current;
        uk.current = !1, (0, Kk.R)(), ck.gameBridge.send("setRequestedReview", null !== (Rk = zk.review) && void 0 !== Rk ? Rk : null), Yk.c.set({
          gameState: "loadingScreen"
        });
        const Wk = function() {
            RR.wanted = !1;
            const kk = {
              wanted: !0
            };
            return RR = kk, () => kk.wanted
          }(),
          Ok = new cR.b,
          Mk = zk.gameNameWithVariation,
          kR = void 0 !== Mk && (0, ik.j)(Mk);
        let jR = Promise.resolve();
        if (Mk) {
          const kk = Promise.all([(0, mk.loadWasmPlay)(), bk.userContextManager.getCurrentUserContext()]).then((kk => {
            let [Rk, jk] = kk;
            if (Ok.mark("phase_pack_begin"), Wk()) return (0, IR.l)(), rR(Rk), Rk.packForGame(Mk, jk, Wk)
          })).catch((kk => {
            console.error("Failed to check for custom texture pack", kk)
          })).then((() => {
            Ok.mark("phase_pack")
          }));
          jR = kk;
          const Rk = kR ? kk : (0, mk.loadWasmPlay)().catch((() => {})),
            jk = Fk;
          Fk = Rk.then((() => jk))
        }(0, IR.m)(jR);
        const yR = {
          game: zk.gameNameWithVariation,
          custom: kR,
          lobbyName: null !== (rk = zk.lobbyName) && void 0 !== rk ? rk : null,
          direct: null !== zk.directJoinVmUrl && void 0 !== zk.directJoinVmUrl,
          discord: null !== Jk || (0, YR.e)(zk.lobbyName),
          adBeforeMatchmaking: void 0 !== Mk && !0 === (null === (wk = vk.c[Mk]) || void 0 === wk ? void 0 : wk.playAdBeforeMatchmaking),
          afterAnother: null !== Vk.current || (0, AR.e)()
        };
        (0, CR.p)(null), (0, ER.c)();
        const UR = void 0 === (LR = yR).game || LR.custom || LR.direct || LR.discord || LR.adBeforeMatchmaking || LR.afterAnother ? null : () => {
          (0, TR.e)(function() {
            var kk;
            return null !== (kk = hk.f.playInputAt()) && void 0 !== kk ? kk : performance.now()
          }()),
          function(kk, Rk, jk, rk) {
            const Yk = (0, CR.m)();
            Qk.matchmakingLibrariesPromise.then((kk => {
              kk.loadGameAheadOfCode(Rk, rk)
            })).catch((() => {})), (0, CR.p)({
              key: (0, CR.i)(kk, Rk),
              settled: Promise.all([Qk.matchmakingLibrariesPromise, bk.userContextManager.getCurrentUserContext()]).then((rk => {
                let [Qk, wk] = rk;
                if ((0, CR.m)() !== Yk) throw new GR;
                return jk.mark("phase_ahead_sent"), Qk.matchmakeForAhead(kk, Rk, wk).then((kk => (jk.markAnswer("ahead", kk), kk)))
              })).catch((kk => ({
                result: kk instanceof GR ? dk.b.errorWithCode(kk.message, Dk.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  ij: !0
                }) : dk.b.errorWithCode(String(kk), Dk.k.REQUEST_TO_MATCHMAKING, {
                  error: kk,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(yR.lobbyName, yR.game, Ok, SR)
        };
        var LR;
        const DR = null !== Vk.current;
        Vk.current = null, (0, AR.h)(null);
        const bR = () => {
          ek || ck.gameBridge.latest("connectedGame").review ? (0, yk.navigateToHomePage)() : (uk.current = DR, ak(-1))
        };
        let dR = !1;
        const lR = jk.pathname + jk.search,
          SR = () => !dR && pk.current === lR;
        return (0, CR.e)(Fk, UR, (kk => {
          let {
            next: Rk,
            discordContext: jk
          } = kk;
          SR() && (Ok.mark("phase_gate"), "matchmake" === Rk ? xR(null !== jk && void 0 !== jk ? jk : zk.lobbyName, jk ? "classic" : zk.gameNameWithVariation, zk.directJoinVmUrl, Ok).then((kk => {
            if (null !== kk && SR())
              if (kk.isError()) {
                var Rk, jk;
                const rk = kk.asError(),
                  Qk = null !== (Rk = rk.debugResult.severity) && void 0 !== Rk ? Rk : "high";
                if (Ik.l.EA("joinFailed", {
                    step: null !== (jk = rk.code) && void 0 !== jk ? jk : null,
                    severity: Qk
                  }), (0, BR.d)(rk.debugResult.error)) return void BR.g.reload();
                if (rk.code === Dk.k.SHADER_PACK) return void(0, wR.e)(rk.message, ak);
                const wk = Yk.c.get("gameEntrySource"),
                  Tk = (0, Nk.j)(),
                  yk = rk.code === Dk.k.INITIALISE_WEBGL ? (0, Zk.c)() : null,
                  {
                    error: Lk
                  } = rk.debugResult;
                let bk;
                if ((0, Gk.e)(Ak, rk)) bk = Promise.resolve(!1);
                else if (null !== yk) bk = (0, Zk.h)(yk);
                else if (Lk instanceof Xk.p) bk = (0, tk.g)(Lk);
                else {
                  let kk;
                  switch (Qk) {
                    case "low":
                      kk = "face-diagonal-mouth";
                      break;
                    case "medium":
                      kk = "face-worried";
                      break;
                    case "high":
                      kk = "face-dizzy"
                  }
                  const Rk = Lk instanceof pR.e;
                  let jk = (0, Ck.h)(rk.message);
                  Rk ? jk = Ak("general:gameFilesStalled") : rk.debugResult.gameServerUnreachable ? jk = Ak((0, Sk.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Ek.f)(rk.debugResult.joinFailure) && (jk = Ak((0, Ek.k)()));
                  bk = Uk.NotificationProvider.showPromptPopup({
                    icon: kk,
                    title: Dk.E[rk.code],
                    subtitle: (0, gk.jsxs)(gk.Fragment, {
                      children: [jk, Lk instanceof Error && !Rk && (0, gk.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, gk.jsx)(Hk.e, {
                          errorString: Lk.stack
                        })
                      })]
                    }),
                    confirmText: Ak("general:tryAgain"),
                    cancelText: Ak("general:cancel")
                  }).getResult().then((kk => !0 === kk))
                }
                bk.then((kk => {
                  if (kk) {
                    (0, Yk.m)(wk);
                    const kk = zR(zk.gameNameWithVariation, zk.lobbyName, zk.review, Tk);
                    "low" === Qk ? ak(kk) : (0, lk.reloadBloxd)(kk)
                  }
                })), ck.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), bR()
              } else {
                const {
                  gameNameWithVariation: Rk,
                  lobbyName: jk
                } = kk.getValue();
                Vk.current = {
                  gameNameWithVariation: Rk,
                  lobbyName: jk
                };
                const rk = zR(Rk, jk, zk.review);
                ak(rk, {
                  replace: !0
                })
              }
          })).catch((kk => {
            if (!SR()) return;
            Ik.l.EA("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Rk = (0, Nk.j)();
            Uk.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, gk.jsxs)(gk.Fragment, {
                children: [Ak("homePage:pleaseCopyError"), (0, gk.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, gk.jsx)(Hk.e, {
                    errorString: kk.stack
                  })
                })]
              }),
              confirmText: Ak("general:tryAgain"),
              cancelText: Ak("general:cancel")
            }).getResult().then((kk => {
              !0 === kk && (0, lk.reloadBloxd)(zR(zk.gameNameWithVariation, zk.lobbyName, zk.review, Rk))
            })), bR()
          })) : "discordLogin" === Rk ? ((0, nk.d)(), (0, yk.navigateToHomePage)()) : ak(-1))
        }), SR), () => {
          dR = !0
        }
      }), [Lk, jk.search, jk.pathname, ek]), (0, wk.useEffect)((() => {
        const kk = "inGame" === Jk && (0, Fk.j)();
        fk.disableFullscreen && (0, ak.k)() ? (0, ak.q)() : fk.disableFullscreen || !(0, ak.o)() || kk || (0, ak.C)({
          automatic: !0
        })
      }), [Jk, fk]), (0, wk.useEffect)((() => {
        if ("inGame" === Jk && !fk.disableFullscreen && !(0, Sk.isMobile)()) return zk()
      }), [Jk, fk.disableFullscreen]), (0, wk.useEffect)((() => {
        "inGame" === Jk && FR()
      }), [Jk, fk]), (0, wk.useEffect)((() => {
        if ("inGame" !== Jk) return;
        const kk = (0, dR.w)(FR),
          Rk = (0, Ik.p)("appManagerUpdated|isTouchScreen", FR),
          jk = ((0, dR.p)() && aR(), (0, dR.w)((kk => {
            kk && aR()
          })));
        return () => {
          kk(), Rk(), jk()
        }
      }), [Jk]);
      const Ok = function(kk) {
          const Rk = (0, Yk.j)(kk),
            [jk, rk] = (0, wk.useState)(0),
            [Qk, ck] = (0, wk.useState)(!1);
          (0, Tk.e)("gameJoined", (() => {
            (0, Yk.j)(Yk.c.get("gameState")) && (rk((kk => kk + 1)), ck(!0))
          })), (0, wk.useEffect)((() => {
            Rk || ck(!1)
          }), [Rk]);
          const yk = "inGame" === kk;
          return {
            mounted: yk || Rk && Qk,
            shown: yk,
            key: jk
          }
        }(Jk),
        Mk = function() {
          const [, kk] = (0, wk.useState)(0);
          return (0, wk.useEffect)((() => {
            if (void 0 !== Qk.JoinWaitPrewarm) return;
            let Rk = !0;
            return Qk.inGameUiLibrariesPromise.then((() => {
              Rk && kk((kk => kk + 1))
            }), (() => {})), () => {
              Rk = !1
            }
          }), []), Qk.JoinWaitPrewarm
        }();
      return (0, gk.jsxs)(gk.Fragment, {
        children: [(0, Yk.j)(Jk) && void 0 !== Mk && (0, gk.jsx)(Mk, {}), Ok.mounted && (0, gk.jsx)(Qk.InGameUi, {
          shown: Ok.shown
        }, Ok.key)]
      })
    }
  },
  12899: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Dk,
      f: () => bk
    });
    var rk = jk(761),
      Yk = jk(933),
      Qk = jk(782),
      wk = jk(1356),
      Tk = jk(446),
      ck = jk(2604),
      yk = jk(3109),
      Uk = jk(2015),
      Ak = jk(1828),
      Ck = jk(1463),
      Ek = jk(12896),
      Gk = jk(2034),
      Lk = jk(2061);

    function Dk(kk, Rk) {
      const jk = !0 === Rk.debugResult.gameRefused,
        Qk = jk || Rk.code === rk.k.REQUEST_TO_MATCHMAKING ? (0, Ek.l)(Rk.message) : null;
      if (null !== Qk) return lk(kk, kk((0, Ek.t)(Qk)), kk(Ek.p[Qk])), !0;
      if (jk) return async function(kk) {
        const {
          gameNameWithVariation: Rk,
          lobbyName: jk,
          shownLobbyName: rk
        } = ck.gameBridge.latest("connectedGame"), Yk = "classic" === Rk && (0, Tk.y)(jk) ? rk : await (0, yk.h)(kk, Rk, jk);
        return "" !== Yk ? kk("general:cantJoinGame", {
          game: Yk
        }) : kk("general:cantJoinThisGame")
      }(kk).then((jk => {
        lk(kk, jk, Rk.message)
      })), !0;
      const {
        joinFailure: wk
      } = Rk.debugResult, Uk = "refused" === (null === wk || void 0 === wk ? void 0 : wk.at) ? wk.code : null;
      return Uk === Yk.c.reviewLobbyEmpty.code ? (lk(kk, kk("general:cantJoinThisGame"), Yk.c.reviewLobbyEmpty.text), !0) : Uk === Yk.c.schematicNotPublished.code ? (async function(kk, Rk) {
        const jk = Bk(),
          rk = await dk(jk);
        if (null === rk || rk.gamePublished || !await async function(kk) {
            const Rk = await Ck.userContextManager.getCurrentUserContext();
            return !Rk.playerHasRank("developer") || Rk.getPlayerName() === kk.owner.name
          }(rk)) return void lk(kk, kk("general:cantJoinThisGame"), Rk);
        await Ik(kk, "rocket-launch", kk("studio:gameNotPublishedTitle", {
          game: rk.name
        }), kk("studio:publishInStudio"), jk)
      }(kk, Rk.message), !0) : (Uk === Yk.c.schematicBanned.code || Uk === Yk.c.customGameTakenDown.code) && (dk(Bk()).then((Rk => {
        bk(kk, Rk)
      })), !0)
    }

    function bk(kk, Rk) {
      !0 !== (null === Rk || void 0 === Rk ? void 0 : Rk.takenDown) ? lk(kk, kk("general:cantJoinThisGame"), Yk.c.customGameTakenDown.text) : Ik(kk, "lock", kk("studio:gameTakenDownTitle", {
        game: Rk.name
      }), kk("studio:viewInStudio"), Rk.schematicId)
    }

    function Bk() {
      return (0, Qk.t)(ck.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Ik(kk, Rk, jk, rk, Yk) {
      !0 === await Ak.NotificationProvider.showPromptPopup({
        icon: Rk,
        title: jk,
        confirmText: rk,
        cancelText: kk("general:cancel")
      }).getResult() && (0, Gk.navigatePreserveSearch)((0, Lk.n)((0, wk.c)(Yk), "manage"))
    }
    async function dk(kk) {
      try {
        return await Uk.d.getGame(await Ck.userContextManager.getCurrentUserContext(), kk, !0)
      } catch (Rk) {
        return (0, Uk.e)(Rk) || console.error(`Failed to get game ${kk}`, Rk), null
      }
    }

    function lk(kk, Rk, jk) {
      Ak.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Rk,
        subtitle: jk,
        confirmText: kk("general:ok"),
        cancelText: ""
      })
    }
  },
  12908: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Lk,
      f: () => Gk,
      j: () => Ek,
      k: () => Ck
    });
    const rk = {
      reason: "matchNotKept"
    };
    const Yk = "replays/m/",
      Qk = "A-Za-z0-9_",
      wk = new RegExp(`^${Yk.replace(/\//g,"\\/")}\\d{8}\\/[${Qk}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Tk = jk(761),
      ck = jk(2015),
      yk = jk(132),
      Uk = jk(1463),
      Ak = jk(12916);

    function Ck() {
      const kk = yk.currentUrl.getSearchParam(yk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (yk.currentUrl.removeSearchParam(yk.MATCH_REPLAY_PARAM), function(kk) {
        return "string" === typeof kk && wk.test(kk)
      }(kk) ? kk : null)
    }

    function Ek() {
      return yk.currentUrl.getSearchParam(yk.MATCH_REPLAY_PARAM)
    }

    function Gk(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ek();
      if (null === Rk) return kk;
      const jk = new URL(kk, window.location.origin);
      return jk.searchParams.set(yk.MATCH_REPLAY_PARAM, Rk), jk.pathname + jk.search + jk.hash
    }
    async function Lk(kk) {
      (0, Ak.f)(Ak.b.matchDownloading);
      try {
        return {
          bytes: await ck.d.getMatchReplay(await Uk.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1)
          }
        }
      } catch (jk) {
        const kk = jk instanceof Tk.d && 435 === jk.httpCode && ("object" === typeof(Rk = jk.responseBody) && null !== Rk && Rk.reason === rk.reason) ? Ak.b.matchNotKept : Ak.b.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: jk
        })
      } finally {
        (0, Ak.c)(Ak.b.matchDownloading)
      }
      var Rk
    }
  },
  12916: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk,
      c: () => yk,
      f: () => Uk,
      i: () => ck
    });
    var rk = jk(29);
    const Yk = 1500,
      Qk = 1e3,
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
      Tk = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function ck(kk) {
      return kk instanceof Error && Tk.has(kk.message) ? kk.message : void 0
    }

    function yk(kk) {
      rk.l.EA("hideBottomMessage", kk.text)
    }

    function Uk(kk) {
      var Rk;
      const jk = null !== (Rk = kk.timeoutMs) && void 0 !== Rk ? Rk : "Error" === kk.type ? Yk : Qk;
      rk.l.EA("showBottomMessage", {
        message: kk.text,
        timeoutLength: jk,
        type: kk.type
      })
    }
  },
  12944: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => ck,
      i: () => wk,
      l: () => Tk,
      m: () => Qk
    });
    let rk = Promise.resolve(),
      Yk = !1;

    function Qk(kk) {
      rk = kk, Yk = !1;
      const Rk = () => {
        rk === kk && (Yk = !1)
      };
      kk.then(Rk, Rk)
    }

    function wk() {
      return rk
    }

    function Tk() {
      Yk = !0
    }

    function ck() {
      return Yk
    }
  },
  12896: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Qk,
      f: () => ck,
      g: () => wk,
      k: () => Uk,
      l: () => Ak,
      p: () => Ek,
      t: () => Ck
    });
    var rk = jk(933),
      Yk = jk(7094);

    function Qk(kk) {
      return wk(kk) === rk.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function wk(kk) {
      return "object" === typeof kk && null !== kk ? kk.code : void 0
    }
    const Tk = new Set([rk.c.failedConnectionArgs.code, rk.c.failedConnectionArgs2.code, rk.c.failedConnectionArgs4.code, rk.c.failedConnectionArgs5.code]);

    function ck(kk) {
      return "refused" === (null === kk || void 0 === kk ? void 0 : kk.at) && Tk.has(kk.code)
    }
    let yk = 0;

    function Uk() {
      return yk++, 1 === yk ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ak(kk) {
      var Rk;
      return null !== (Rk = Object.keys(Yk.d).find((Rk => Yk.d[Rk] === kk))) && void 0 !== Rk ? Rk : null
    }

    function Ck(kk) {
      return "notWhitelisted" === kk ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ek = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  12951: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(21),
      Yk = jk(1175),
      Qk = jk(117);

    function wk() {
      const kk = rk.c.get("clientEscMenuOptions");
      return rk.c.get("isTouchScreen") || (0, Qk.isMobile)() ? (0, Yk.t)(kk) : kk.mouseSensitivity
    }
  },
  12890: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => yk,
      h: () => ck
    });
    var rk = jk(472);

    function Yk(kk) {
      if (!kk.startsWith("{")) return kk;
      let Rk;
      try {
        Rk = JSON.parse(kk)
      } catch {
        return kk
      }
      return function(kk) {
        if (null === (0, rk.Td)(kk)) return !1;
        const {
          params: Rk
        } = kk;
        return void 0 === Rk || "object" === typeof Rk && null !== Rk && Object.values(Rk).every((kk => "string" === typeof kk))
      }(Rk) ? Rk : kk
    }
    var Qk = jk(1528),
      wk = jk(1583);

    function Tk(kk) {
      return (0, Qk.v)(wk.i.get().getCurrentLanguageCode(), kk.translationKey, kk.params)
    }

    function ck(kk) {
      const Rk = Yk(kk);
      return "string" === typeof Rk ? Rk : Tk(Rk)
    }

    function yk(kk) {
      const Rk = Yk(kk);
      return "string" === typeof Rk ? Rk : Tk({
        translationKey: "moderation:kicked",
        params: {
          reason: Tk(Rk)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);