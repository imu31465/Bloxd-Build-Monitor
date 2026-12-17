export const id = 228;
export const ids = [228];
export const modules = {
  13173: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => Gj
    });
    var nU = eU(2051),
      FU = eU(15),
      OU = eU(7402),
      pU = eU(70),
      KU = eU(1970);
    var TU = eU(2690),
      wU = eU(2037),
      qU = eU(1853),
      uU = eU(1527),
      AU = eU(13177),
      lU = eU(13183),
      JU = eU(13188),
      WU = eU(3172),
      aU = eU(769),
      zU = eU(1475),
      fU = eU(1523),
      tU = eU(22),
      HU = eU(1580),
      DU = eU(2427),
      RU = eU(113),
      LU = eU(858),
      SU = eU(3025),
      cU = eU(1812),
      NU = eU(1957);
    const XU = new Set(["Escape", "Shift", "Control", "Alt", "AltGraph", "Meta", "CapsLock", "Fn", "FnLock", "NumLock", "ScrollLock", "Hyper", "Super", "Symbol", "SymbolLock"]);

    function oU(UU) {
      return !/^F\d+$/.test(UU.key) && function(UU) {
        if (XU.has(UU.key) || "Tab" === UU.key || UU.repeat || UU.isComposing || UU.ctrlKey || UU.altKey || UU.metaKey) return !1;
        const jU = UU.target;
        return !(jU instanceof Element) || !(jU instanceof HTMLInputElement || jU instanceof HTMLTextAreaElement || jU instanceof HTMLElement && jU.isContentEditable)
      }(UU)
    }
    var EU = eU(6587),
      BU = eU(7130),
      ZU = eU(6942),
      rU = eU(6865),
      YU = eU(6368),
      IU = eU(3185),
      GU = eU(127),
      hU = eU(13196),
      VU = eU(136),
      yU = eU(457),
      iU = eU(789),
      gU = eU(6887),
      QU = eU(448),
      CU = eU(2020),
      mU = eU(1858),
      kU = eU(13211),
      sU = eU(6149),
      bU = eU(1435);

    function MU() {
      (0, pU.useEffect)((() => {
        sU.g.skipPlayWait()
      }), [])
    }

    function xU(UU) {
      let {
        onApply: jU,
        onSkip: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return MU(), (0, bU.jsx)(mU.n, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, bU.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [nU("customTexturePack:downloadPrompt"), (0, bU.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: nU("customTexturePack:authorWarning")
          }), (0, bU.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: nU("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: jU
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: eU
        }
      })
    }

    function vU(UU) {
      let {
        onRetry: jU,
        onSkip: eU
      } = UU;
      return MU(), (0, bU.jsx)(mU.n, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: jU
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: eU
        }
      })
    }
    async function PU(UU, jU) {
      let eU = !1;
      const nU = qU.NotificationProvider.showCustomPopup({
          body: jU => UU((() => {
            eU = !0, jU()
          }), jU),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        FU = () => {
          nU.tearDownNotification()
        };
      return null === jU || void 0 === jU || jU.addEventListener("abort", FU, {
        once: !0
      }), await nU.getResult(), null === jU || void 0 === jU || jU.removeEventListener("abort", FU), eU && !(null !== jU && void 0 !== jU && jU.aborted)
    }

    function dU() {
      return PU(((UU, jU) => (0, bU.jsx)(xU, {
        onApply: UU,
        onSkip: jU
      })))
    }
    dU.failed = (UU, jU) => {
      return (0, CU.f)(jU) ? Promise.resolve(!1) : PU(((UU, jU) => (0, bU.jsx)(vU, {
        onRetry: UU,
        onSkip: jU
      })), eU);
      var eU
    };
    let Uj = {
      wanted: !1
    };
    let jj = null;

    function ej(UU) {
      UU.setGamePackConfirm(dU), jj = UU
    }
    var nj = eU(1232),
      Fj = eU(6874),
      Oj = eU(6852),
      pj = eU(2505),
      Kj = eU(13213),
      Tj = eU(2471),
      wj = eU(13221),
      qj = eU(3087),
      uj = eU(13225),
      Aj = eU(6646);
    class lj extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Jj = eU(7488),
      Wj = eU(13228),
      aj = eU(1679),
      zj = eU(2418),
      fj = eU(13235),
      tj = eU(1171),
      Hj = eU(13240),
      Dj = eU(2014),
      Rj = eU(1187),
      Lj = eU(3404),
      Sj = eU(843);

    function cj() {
      !(0, Sj.e)("portrait_fov_v1") && (0, Rj.l)() && ((0, Sj.g)("portrait_fov_v1"), (0, Lj.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Dj.flushClientAnalyticsEvents)())
    }
    var Nj = eU(1167);

    function Xj(UU, jU, eU) {
      let nU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, hU.j)();
      const FU = (0, hU.f)((0, GU.e)(UU, jU), nU);
      return void 0 === eU ? FU : (0, GU.q)(FU, eU)
    }

    function oj() {
      TU.gameBridge.send("setLookSensitivity", (0, Hj.b)())
    }
    const Ej = 45e3;

    function Bj(UU) {
      return WU.c.setupDiscordLobby(UU, "classic").then((() => ({
        next: "matchmake",
        discordContext: UU
      }))).catch((UU => (console.error("Failed to setup discord lobby", UU), {
        next: "back"
      })))
    }

    function Zj(UU) {
      switch (UU.next) {
        case "joinWithContext":
          return Bj(UU.discordContext);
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

    function rj(UU) {
      if (null === UU || void 0 === UU || !UU.isError()) return !1;
      const jU = UU.asError();
      return jU.code === aU.n.REQUEST_TO_MATCHMAKING && !(0, zj.c)(jU.debugResult.error)
    }

    function Yj(UU) {
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isError()) && !0 === UU.asError().debugResult.serverWaitEnded
    }
    async function Ij(UU, jU, eU, nU) {
      const pU = (0, Jj.M)(jU);
      async function KU(UU, jU, eU, KU) {
        if (KU.aborted) return null;
        null === FU.e.get("gameEntrySource") && (0, FU.m)("directPlayUrl"), (0, kU.loadWasmPlay)().catch((() => {})), FU.e.set({
          gameState: "findingLobby"
        }), tU.m.Au("loadingScreenState", "loadingPage:findingLobby");
        const wU = await zU.userContextManager.getCurrentUserContext();
        wU.markTrafficCodeWanted(), wU.playerHasRank("admin") || TU.gameBridge.send("setRequestedReview", null), TU.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: jU,
          discordContext: UU instanceof yU.f ? UU.getSerialisableParams() : null
        });
        const qU = sU.g.playInputAt();
        (0, pj.f)(null !== qU && void 0 !== qU ? qU : performance.now()), nU.fromTap = null !== qU, nU.mark("phase_join_started");
        const uU = await async function(UU, jU, eU, nU, FU, pU, KU) {
          try {
            await (0, Nj.j)(OU.reqLibsLoadedPromise, Ej, "Required libraries timed out")
          } catch (TU) {
            const UU = TU instanceof Nj.h ? `Required libraries still loading after ${Ej/1e3} s: ${(0,OU.requiredLibsPending)().join(", ")}` : TU.toString();
            return HU.e.errorWithCode(UU, aU.n.LOAD_REQUIRED_LIBS, {
              error: TU,
              severity: "medium"
            })
          }
          return tU.m.Au("matchmakeAndPlayStepCompleted", {
            step: aU.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), KU.mark("phase_libs"), (0, OU.matchmakeAndPlayMaybeUnloaded)(UU, jU, eU, nU, FU, pU, KU)
        }(UU, jU, eU, wU, KU, pU, nU), AU = uU.isError() ? uU.asError() : null;
        if (KU.aborted) return AU && (0, wj.d)(uU), TU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== AU && void 0 !== AU && AU.debugResult.ZU) return console.log("Join cancelled:", AU.message), null;
        if (AU) return uU;
        const {
          gameNameWithVariation: lU,
          lobbyName: JU
        } = uU.getValue();
        return oj(), (0, aj._)().setGameViewShown(!0), wU.recordJoin(lU, JU), (0, gU.d)(lU), (0, cU.T)(), uU
      }
      return pU && (0, FU.m)("updateRejoin"), (0, qj.l)((async FU => {
        nU.mark("phase_prepared");
        const OU = fU.k.waitOnCheckFromPlay();
        try {
          var wU;
          let nU = UU,
            OU = await KU(nU, jU, eU, FU);
          for (let UU = 0; pU && UU < Jj.k; UU++) {
            if (Yj(OU)) {
              if ("string" !== typeof nU || !(0, QU.z)(nU)) break;
              UU = Jj.k - 1, (0, Wj.m)(FU)
            }
            if (!rj(OU) || !await (0, Jj.O)((0, Jj.s)(UU), FU)) break;
            nU = (0, Jj.v)(nU, UU + 1, "string" === typeof nU && (0, QU.z)(nU)), OU = await KU(nU, jU, eU, FU)
          }
          return null !== (wU = OU) && void 0 !== wU && wU.isError() && (0, wj.d)(OU), OU
        } catch (qU) {
          if ((0, Tj.reportClientError)("matchmake_failed", qU, "unexpected"), TU.gameBridge.send("leaveGame", {
              reloadPath: FU.aborted ? null : "/"
            }), FU.aborted) return null;
          throw qU
        } finally {
          OU()
        }
      }), (async UU => {
        var eU;
        if (pU) return;
        const nU = (0, cU.I)();
        null !== nU && (await nU, UU.aborted) || (null !== (eU = VU.b[jU]) && void 0 !== eU && eU.playAdBeforeMatchmaking ? (sU.g.skipPlayWait(), await new Promise((UU => {
          (0, cU.lb)((() => {
            UU(!0)
          }), "video_start")
        }))) : (0, cU.lb)((() => {}), "video_start"))
      }))
    }

    function Gj() {
      const {
        t: UU
      } = (0, uU.P)(), jU = (0, wU.useNavigatePreserveSearch)(), eU = (0, nU.u)(), WU = (0, nU.A)(), fU = (0, pU.useRef)({
        t: UU,
        navigate: jU
      });
      fU.current = {
        t: UU,
        navigate: jU
      };
      const XU = (0, pU.useRef)("");
      XU.current = eU.pathname + eU.search;
      const {
        gameState: GU,
        clientEscMenuOptions: yU
      } = (0, FU.p)(["gameState", "clientEscMenuOptions"]), gU = (0, pU.useRef)(null), CU = (0, pU.useRef)(!1), mU = (0, pU.useRef)(!1), [MU, xU] = (0, pU.useState)(0);
      (0, KU.f)(aj.c, (() => {
        mU.current = !0, xU((UU => UU + 1))
      })), (0, pU.useEffect)((() => () => {
        tU.m.Au("leftPlayPage")
      }), []), (0, qj.p)(), (0, qj.t)(), (0, pU.useEffect)((() => {
        let UU = !0;
        return (0, kU.loadWasmPlay)().then((jU => {
          UU && ej(jU)
        })).catch((() => {})), () => {
          var jU;
          UU = !1, Uj.wanted = !1, null === (jU = jj) || void 0 === jU || jU.setGamePackConfirm(null), jj = null
        }
      }), []), (0, pU.useEffect)((() => {
        var UU, jU, nU, pU;
        const KU = mU.current;
        mU.current = !1;
        const {
          t: uU,
          navigate: NU
        } = fU.current, oU = (0, nj.m)(WU, eU.search);
        if (WU.lobbyName && !new URLSearchParams(eU.search).has("lobby")) return void NU(Xj(oU.gameNameWithVariation, oU.lobbyName, oU.review), {
          replace: !0
        });
        let EU = Promise.resolve({
          next: "matchmake"
        });
        const GU = (0, nj.d)(eU.pathname, oU.lobbyName, FU.e.get("discordContext"));
        if (eU.pathname === nj.c) {
          if (null === GU) return void NU("/")
        } else if (!oU.gameNameWithVariation || !(0, QU.v)(oU.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${oU.gameNameWithVariation}`), void NU(-1);
        const yU = gU.current;
        if (!KU && null !== yU && oU.gameNameWithVariation === yU.gameNameWithVariation && oU.lobbyName === yU.lobbyName) return;
        if (TU.gameBridge.latest("connectedGame").replay) return void(0, qj.j)(null);
        if ("releaseCountdown" === (null === (UU = (0, IU.k)(oU.gameNameWithVariation)) || void 0 === UU ? void 0 : UU.type)) return console.error(`Game hasn't been released yet: ${oU.gameNameWithVariation}`), void NU(-1);
        null !== GU ? EU = Bj(GU) : (0, LU.isDiscordClient)() && (0, nj.g)(oU.lobbyName) && (EU = (0, nj.k)(oU.lobbyName, {
          getActivitySdk: () => cU.bloxdSdkManager.discordActivity(),
          getUserContext: () => zU.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Fj.e
        }).then(Zj, (() => ({
          next: "matchmake"
        }))));
        const MU = CU.current;
        CU.current = !1, (0, cU.Q)(), TU.gameBridge.send("setRequestedReview", null !== (jU = oU.review) && void 0 !== jU ? jU : null), FU.e.set({
          gameState: "loadingScreen"
        });
        const xU = function() {
            Uj.wanted = !1;
            const UU = {
              wanted: !0
            };
            return Uj = UU, () => UU.wanted
          }(),
          vU = new Kj.b,
          PU = oU.gameNameWithVariation,
          dU = void 0 !== PU && (0, iU.i)(PU);
        let jj = Promise.resolve();
        if (PU) {
          const UU = Promise.all([(0, kU.loadWasmPlay)(), zU.userContextManager.getCurrentUserContext()]).then((UU => {
            let [jU, eU] = UU;
            if (vU.mark("phase_pack_begin"), xU()) return (0, fj.j)(), ej(jU), jU.packForGame(PU, eU, xU)
          })).catch((UU => {
            console.error("Failed to check for custom texture pack", UU)
          })).then((() => {
            vU.mark("phase_pack")
          }));
          jj = UU;
          const jU = dU ? UU : (0, kU.loadWasmPlay)().catch((() => {})),
            eU = EU;
          EU = jU.then((() => eU))
        }(0, fj.n)(jj);
        const Tj = {
          game: oU.gameNameWithVariation,
          custom: dU,
          lobbyName: null !== (nU = oU.lobbyName) && void 0 !== nU ? nU : null,
          direct: null !== oU.directJoinVmUrl && void 0 !== oU.directJoinVmUrl,
          discord: null !== GU || (0, nj.g)(oU.lobbyName),
          adBeforeMatchmaking: void 0 !== PU && !0 === (null === (pU = VU.b[PU]) || void 0 === pU ? void 0 : pU.playAdBeforeMatchmaking),
          afterAnother: null !== gU.current || (0, qj.e)()
        };
        (0, uj.j)(null), (0, Aj.d)();
        const wj = void 0 === (Jj = Tj).game || Jj.custom || Jj.direct || Jj.discord || Jj.adBeforeMatchmaking || Jj.afterAnother ? null : () => {
          (0, pj.d)(function() {
            var UU;
            return null !== (UU = sU.g.playInputAt()) && void 0 !== UU ? UU : performance.now()
          }()),
          function(UU, jU, eU, nU) {
            const FU = (0, uj.i)();
            OU.matchmakingLibrariesPromise.then((UU => {
              UU.loadGameAheadOfCode(jU, nU)
            })).catch((() => {})), (0, uj.j)({
              key: (0, uj.g)(UU, jU),
              settled: Promise.all([OU.matchmakingLibrariesPromise, zU.userContextManager.getCurrentUserContext()]).then((nU => {
                let [OU, pU] = nU;
                if ((0, uj.i)() !== FU) throw new lj;
                return eU.mark("phase_ahead_sent"), OU.matchmakeForAhead(UU, jU, pU).then((UU => (eU.markAnswer("ahead", UU), UU)))
              })).catch((UU => ({
                result: UU instanceof lj ? HU.e.errorWithCode(UU.message, aU.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  ZU: !0
                }) : HU.e.errorWithCode(String(UU), aU.n.REQUEST_TO_MATCHMAKING, {
                  error: UU,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Tj.lobbyName, Tj.game, vU, Dj)
        };
        var Jj;
        const Wj = null !== gU.current;
        gU.current = null, (0, qj.j)(null);
        const aj = () => {
          MU || TU.gameBridge.latest("connectedGame").review ? (0, wU.navigateToHomePage)() : (CU.current = Wj, NU(-1))
        };
        let tj = !1;
        const Hj = eU.pathname + eU.search,
          Dj = () => !tj && XU.current === Hj;
        return (0, uj.c)(EU, wj, (UU => {
          let {
            next: jU,
            discordContext: eU
          } = UU;
          Dj() && (vU.mark("phase_gate"), "matchmake" === jU ? Ij(null !== eU && void 0 !== eU ? eU : oU.lobbyName, eU ? "classic" : oU.gameNameWithVariation, oU.directJoinVmUrl, vU).then((UU => {
            if (null !== UU && Dj())
              if (UU.isError()) {
                var jU, eU;
                const nU = UU.asError(),
                  OU = null !== (jU = nU.debugResult.severity) && void 0 !== jU ? jU : "high";
                if (tU.m.Au("joinFailed", {
                    step: null !== (eU = nU.code) && void 0 !== eU ? eU : null,
                    severity: OU
                  }), (0, zj.c)(nU.debugResult.error)) return void zj.f.reload();
                if (nU.code === aU.n.SHADER_PACK) return void(0, Oj.c)(nU.message, NU);
                const pU = FU.e.get("gameEntrySource"),
                  KU = (0, hU.j)(),
                  wU = nU.code === aU.n.INITIALISE_WEBGL ? (0, ZU.d)() : null,
                  {
                    error: WU
                  } = nU.debugResult;
                let zU;
                if ((0, JU.e)(uU, nU)) zU = Promise.resolve(!1);
                else if (null !== wU) zU = (0, ZU.i)(wU);
                else if (WU instanceof YU.p) zU = (0, rU.g)(WU);
                else {
                  let UU;
                  switch (OU) {
                    case "low":
                      UU = "face-diagonal-mouth";
                      break;
                    case "medium":
                      UU = "face-worried";
                      break;
                    case "high":
                      UU = "face-dizzy"
                  }
                  const jU = WU instanceof Nj.h;
                  let eU = (0, AU.i)(nU.message);
                  jU ? eU = uU("general:gameFilesStalled") : nU.debugResult.gameServerUnreachable ? eU = uU((0, RU.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, lU.d)(nU.debugResult.joinFailure) && (eU = uU((0, lU.f)()));
                  zU = qU.NotificationProvider.showPromptPopup({
                    icon: UU,
                    title: aU.H[nU.code],
                    subtitle: (0, bU.jsxs)(bU.Fragment, {
                      children: [eU, WU instanceof Error && !jU && (0, bU.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, bU.jsx)(BU.c, {
                          errorString: WU.stack
                        })
                      })]
                    }),
                    confirmText: uU("general:tryAgain"),
                    cancelText: uU("general:cancel")
                  }).getResult().then((UU => !0 === UU))
                }
                zU.then((UU => {
                  if (UU) {
                    (0, FU.m)(pU);
                    const UU = Xj(oU.gameNameWithVariation, oU.lobbyName, oU.review, KU);
                    "low" === OU ? NU(UU) : (0, DU.reloadBloxd)(UU)
                  }
                })), TU.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), aj()
              } else {
                const {
                  gameNameWithVariation: jU,
                  lobbyName: eU
                } = UU.getValue();
                gU.current = {
                  gameNameWithVariation: jU,
                  lobbyName: eU
                };
                const nU = Xj(jU, eU, oU.review);
                NU(nU, {
                  replace: !0
                })
              }
          })).catch((UU => {
            if (!Dj()) return;
            tU.m.Au("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const jU = (0, hU.j)();
            qU.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, bU.jsxs)(bU.Fragment, {
                children: [uU("homePage:pleaseCopyError"), (0, bU.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, bU.jsx)(BU.c, {
                    errorString: UU.stack
                  })
                })]
              }),
              confirmText: uU("general:tryAgain"),
              cancelText: uU("general:cancel")
            }).getResult().then((UU => {
              !0 === UU && (0, DU.reloadBloxd)(Xj(oU.gameNameWithVariation, oU.lobbyName, oU.review, jU))
            })), aj()
          })) : "discordLogin" === jU ? ((0, SU.d)(), (0, wU.navigateToHomePage)()) : NU(-1))
        }), Dj), () => {
          tj = !0
        }
      }), [WU, eU.search, eU.pathname, MU]), (0, pU.useEffect)((() => {
        const UU = "inGame" === GU && (0, EU.g)();
        yU.disableFullscreen && (0, NU.j)() ? (0, NU.o)() : yU.disableFullscreen || !(0, NU.k)() || UU || (0, NU.y)({
          automatic: !0
        })
      }), [GU, yU]), (0, pU.useEffect)((() => {
        if ("inGame" === GU && !yU.disableFullscreen && !(0, RU.isMobile)()) return function() {
          (0, NU.h)();
          const UU = () => {
              setTimeout(NU.v, 0)
            },
            jU = jU => {
              oU(jU) && UU()
            };
          return window.addEventListener("click", UU), window.addEventListener("keydown", jU), () => {
            window.removeEventListener("click", UU), window.removeEventListener("keydown", jU)
          }
        }()
      }), [GU, yU.disableFullscreen]), (0, pU.useEffect)((() => {
        "inGame" === GU && oj()
      }), [GU, yU]), (0, pU.useEffect)((() => {
        if ("inGame" !== GU) return;
        const UU = (0, tj.s)(oj),
          jU = (0, tU.q)("appManagerUpdated|isTouchScreen", oj),
          eU = ((0, tj.o)() && cj(), (0, tj.s)((UU => {
            UU && cj()
          })));
        return () => {
          UU(), jU(), eU()
        }
      }), [GU]);
      const vU = function(UU) {
          const jU = (0, FU.j)(UU),
            [eU, nU] = (0, pU.useState)(0),
            [OU, TU] = (0, pU.useState)(!1);
          (0, KU.f)("gameJoined", (() => {
            (0, FU.j)(FU.e.get("gameState")) && (nU((UU => UU + 1)), TU(!0))
          })), (0, pU.useEffect)((() => {
            jU || TU(!1)
          }), [jU]);
          const wU = "inGame" === UU;
          return {
            mounted: wU || jU && OU,
            shown: wU,
            key: eU
          }
        }(GU),
        PU = function() {
          const [, UU] = (0, pU.useState)(0);
          return (0, pU.useEffect)((() => {
            if (void 0 !== OU.JoinWaitPrewarm) return;
            let jU = !0;
            return OU.inGameUiLibrariesPromise.then((() => {
              jU && UU((UU => UU + 1))
            }), (() => {})), () => {
              jU = !1
            }
          }), []), OU.JoinWaitPrewarm
        }();
      return (0, bU.jsxs)(bU.Fragment, {
        children: [(0, FU.j)(GU) && void 0 !== PU && (0, bU.jsx)(PU, {}), vU.mounted && (0, bU.jsx)(OU.InGameUi, {
          shown: vU.shown
        }, vU.key)]
      })
    }
  },
  13188: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => aU,
      i: () => zU
    });
    var nU = eU(769),
      FU = eU(938),
      OU = eU(789),
      pU = eU(1383),
      KU = eU(448),
      TU = eU(2690),
      wU = eU(3185),
      qU = eU(2020),
      uU = eU(1853),
      AU = eU(1475),
      lU = eU(13183),
      JU = eU(2037),
      WU = eU(2069);

    function aU(UU, jU) {
      const eU = !0 === jU.debugResult.gameRefused,
        OU = eU || jU.code === nU.n.REQUEST_TO_MATCHMAKING ? (0, lU.h)(jU.message) : null;
      if (null !== OU) return DU(UU, UU((0, lU.o)(OU)), UU(lU.k[OU])), !0;
      if (eU) return async function(UU) {
        const {
          gameNameWithVariation: jU,
          lobbyName: eU,
          shownLobbyName: nU
        } = TU.gameBridge.latest("connectedGame"), FU = "classic" === jU && (0, KU.u)(eU) ? nU : await (0, wU.g)(UU, jU, eU);
        return "" !== FU ? UU("general:cantJoinGame", {
          game: FU
        }) : UU("general:cantJoinThisGame")
      }(UU).then((eU => {
        DU(UU, eU, jU.message)
      })), !0;
      const {
        joinFailure: pU
      } = jU.debugResult, qU = "refused" === (null === pU || void 0 === pU ? void 0 : pU.at) ? pU.code : null;
      return qU === FU.c.reviewLobbyEmpty.code ? (DU(UU, UU("general:cantJoinThisGame"), FU.c.reviewLobbyEmpty.text), !0) : qU === FU.c.schematicNotPublished.code ? (async function(UU, jU) {
        const eU = fU(),
          nU = await HU(eU);
        if (null === nU || nU.gamePublished || !await async function(UU) {
            const jU = await AU.userContextManager.getCurrentUserContext();
            return !jU.playerHasRank("developer") || jU.getPlayerName() === UU.owner.name
          }(nU)) return void DU(UU, UU("general:cantJoinThisGame"), jU);
        await tU(UU, "rocket-launch", UU("studio:gameNotPublishedTitle", {
          game: nU.name
        }), UU("studio:publishInStudio"), eU)
      }(UU, jU.message), !0) : (qU === FU.c.schematicBanned.code || qU === FU.c.customGameTakenDown.code) && (HU(fU()).then((jU => {
        zU(UU, jU)
      })), !0)
    }

    function zU(UU, jU) {
      !0 !== (null === jU || void 0 === jU ? void 0 : jU.takenDown) ? DU(UU, UU("general:cantJoinThisGame"), FU.c.customGameTakenDown.text) : tU(UU, "lock", UU("studio:gameTakenDownTitle", {
        game: jU.name
      }), UU("studio:viewInStudio"), jU.schematicId)
    }

    function fU() {
      return (0, OU.v)(TU.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function tU(UU, jU, eU, nU, FU) {
      !0 === await uU.NotificationProvider.showPromptPopup({
        icon: jU,
        title: eU,
        confirmText: nU,
        cancelText: UU("general:cancel")
      }).getResult() && (0, JU.navigatePreserveSearch)((0, WU.q)((0, pU.d)(FU), "manage"))
    }
    async function HU(UU) {
      try {
        return await qU.e.getGame(await AU.userContextManager.getCurrentUserContext(), UU, !0)
      } catch (jU) {
        return (0, qU.f)(jU) || console.error(`Failed to get game ${UU}`, jU), null
      }
    }

    function DU(UU, jU, eU) {
      uU.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: jU,
        subtitle: eU,
        confirmText: UU("general:ok"),
        cancelText: ""
      })
    }
  },
  13196: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => WU,
      f: () => JU,
      j: () => lU,
      k: () => AU
    });
    const nU = {
      reason: "matchNotKept"
    };
    const FU = "replays/m/",
      OU = "A-Za-z0-9_",
      pU = new RegExp(`^${FU.replace(/\//g,"\\/")}\\d{8}\\/[${OU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var KU = eU(769),
      TU = eU(2020),
      wU = eU(123),
      qU = eU(1475),
      uU = eU(13204);

    function AU() {
      const UU = wU.currentUrl.getSearchParam(wU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (wU.currentUrl.removeSearchParam(wU.MATCH_REPLAY_PARAM), function(UU) {
        return "string" === typeof UU && pU.test(UU)
      }(UU) ? UU : null)
    }

    function lU() {
      return wU.currentUrl.getSearchParam(wU.MATCH_REPLAY_PARAM)
    }

    function JU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lU();
      if (null === jU) return UU;
      const eU = new URL(UU, window.location.origin);
      return eU.searchParams.set(wU.MATCH_REPLAY_PARAM, jU), eU.pathname + eU.search + eU.hash
    }
    async function WU(UU) {
      (0, uU.f)(uU.c.matchDownloading);
      try {
        return {
          bytes: await TU.e.getMatchReplay(await qU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1)
          }
        }
      } catch (eU) {
        const UU = eU instanceof KU.e && 435 === eU.httpCode && ("object" === typeof(jU = eU.responseBody) && null !== jU && jU.reason === nU.reason) ? uU.c.matchNotKept : uU.c.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: eU
        })
      } finally {
        (0, uU.e)(uU.c.matchDownloading)
      }
      var jU
    }
  },
  13204: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      e: () => wU,
      f: () => qU,
      h: () => TU
    });
    var nU = eU(22);
    const FU = 1500,
      OU = 1e3,
      pU = {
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
      KU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function TU(UU) {
      return UU instanceof Error && KU.has(UU.message) ? UU.message : void 0
    }

    function wU(UU) {
      nU.m.Au("hideBottomMessage", UU.text)
    }

    function qU(UU) {
      var jU;
      const eU = null !== (jU = UU.timeoutMs) && void 0 !== jU ? jU : "Error" === UU.type ? FU : OU;
      nU.m.Au("showBottomMessage", {
        message: UU.text,
        timeoutLength: eU,
        type: UU.type
      })
    }
  },
  13235: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => TU,
      f: () => pU,
      j: () => KU,
      n: () => OU
    });
    let nU = Promise.resolve(),
      FU = !1;

    function OU(UU) {
      nU = UU, FU = !1;
      const jU = () => {
        nU === UU && (FU = !1)
      };
      UU.then(jU, jU)
    }

    function pU() {
      return nU
    }

    function KU() {
      FU = !0
    }

    function TU() {
      return FU
    }
  },
  13183: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => OU,
      d: () => TU,
      e: () => pU,
      f: () => qU,
      h: () => uU,
      k: () => lU,
      o: () => AU
    });
    var nU = eU(938),
      FU = eU(7241);

    function OU(UU) {
      return pU(UU) === nU.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }
    const KU = new Set([nU.c.failedConnectionArgs.code, nU.c.failedConnectionArgs2.code, nU.c.failedConnectionArgs4.code, nU.c.failedConnectionArgs5.code]);

    function TU(UU) {
      return "refused" === (null === UU || void 0 === UU ? void 0 : UU.at) && KU.has(UU.code)
    }
    let wU = 0;

    function qU() {
      return wU++, 1 === wU ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function uU(UU) {
      var jU;
      return null !== (jU = Object.keys(FU.d).find((jU => FU.d[jU] === UU))) && void 0 !== jU ? jU : null
    }

    function AU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const lU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  13240: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(15),
      FU = eU(1171),
      OU = eU(113);

    function pU() {
      const UU = nU.e.get("clientEscMenuOptions");
      return nU.e.get("isTouchScreen") || (0, OU.isMobile)() ? (0, FU.p)(UU) : UU.mouseSensitivity
    }
  },
  13177: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => wU,
      i: () => TU
    });
    var nU = eU(474);

    function FU(UU) {
      if (!UU.startsWith("{")) return UU;
      let jU;
      try {
        jU = JSON.parse(UU)
      } catch {
        return UU
      }
      return function(UU) {
        if (null === (0, nU.Jd)(UU)) return !1;
        const {
          params: jU
        } = UU;
        return void 0 === jU || "object" === typeof jU && null !== jU && Object.values(jU).every((UU => "string" === typeof UU))
      }(jU) ? jU : UU
    }
    var OU = eU(1527),
      pU = eU(1586);

    function KU(UU) {
      return (0, OU.H)(pU.h.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
    }

    function TU(UU) {
      const jU = FU(UU);
      return "string" === typeof jU ? jU : KU(jU)
    }

    function wU(UU) {
      const jU = FU(UU);
      return "string" === typeof jU ? jU : KU({
        translationKey: "moderation:kicked",
        params: {
          reason: KU(jU)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);