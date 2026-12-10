export const id = 200;
export const ids = [200];
export const modules = {
  11505: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => cW
    });
    var mr = or(1820),
      xr = or(20),
      Vr = or(6467),
      Zr = or(68),
      dr = or(1725);
    var Rr = or(2321),
      gr = or(1806),
      Xr = or(1604),
      nr = or(1329),
      Sr = or(11511),
      Er = or(11519),
      Br = or(11522),
      Nr = or(2713),
      Ur = or(684),
      zr = or(1270),
      Dr = or(1327),
      pr = or(25),
      Kr = or(1374),
      Lr = or(2083),
      lr = or(103),
      Qr = or(773),
      Fr = or(2585),
      ar = or(1574),
      Cr = or(1718),
      Ar = or(5765),
      fr = or(6266),
      wr = or(6130),
      Or = or(6017),
      kr = or(5593),
      hr = or(2735),
      cr = or(119),
      br = or(11529),
      Gr = or(125),
      tr = or(405),
      er = or(707),
      Ir = or(6048),
      vr = or(400),
      Mr = or(1793),
      Jr = or(1613),
      qr = or(11543),
      Hr = or(5404),
      ur = or(1425);

    function Tr() {
      (0, Zr.useEffect)((() => {
        Hr.f.skipPlayWait()
      }), [])
    }

    function Yr(rr) {
      let {
        onApply: Wr,
        onSkip: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return Tr(), (0, ur.jsx)(Jr.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, ur.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [mr("customTexturePack:downloadPrompt"), (0, ur.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: mr("customTexturePack:authorWarning")
          }), (0, ur.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: mr("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Wr
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: or
        }
      })
    }

    function sr(rr) {
      let {
        onRetry: Wr,
        onSkip: or
      } = rr;
      return Tr(), (0, ur.jsx)(Jr.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Wr
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: or
        }
      })
    }
    async function yr(rr, Wr) {
      let or = !1;
      const mr = Xr.NotificationProvider.showCustomPopup({
          body: Wr => rr((() => {
            or = !0, Wr()
          }), Wr),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        xr = () => {
          mr.tearDownNotification()
        };
      return null === Wr || void 0 === Wr || Wr.addEventListener("abort", xr, {
        once: !0
      }), await mr.getResult(), null === Wr || void 0 === Wr || Wr.removeEventListener("abort", xr), or && !(null !== Wr && void 0 !== Wr && Wr.aborted)
    }

    function ir() {
      return yr(((rr, Wr) => (0, ur.jsx)(Yr, {
        onApply: rr,
        onSkip: Wr
      })))
    }
    ir.failed = (rr, Wr) => {
      return (0, Mr.g)(Wr) ? Promise.resolve(!1) : yr(((rr, Wr) => (0, ur.jsx)(sr, {
        onRetry: rr,
        onSkip: Wr
      })), or);
      var or
    };
    let Pr = {
      wanted: !1
    };
    let jr = null;

    function rW(rr) {
      rr.setGamePackConfirm(ir), jr = rr
    }
    var WW = or(1121),
      oW = or(6038),
      mW = or(6009),
      xW = or(2164),
      VW = or(11549),
      ZW = or(2136),
      dW = or(11555),
      RW = or(2652),
      gW = or(11561),
      XW = or(5815);
    class nW extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var SW = or(6544),
      EW = or(11565),
      BW = or(1443),
      NW = or(2078),
      UW = or(11572),
      zW = or(1087),
      DW = or(11574),
      pW = or(1787),
      KW = or(1106),
      LW = or(2986),
      lW = or(906);

    function QW() {
      !(0, lW.e)("portrait_fov_v1") && (0, KW.g)() && ((0, lW.l)("portrait_fov_v1"), (0, LW.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, pW.flushClientAnalyticsEvents)())
    }
    var FW = or(1079);

    function aW(rr, Wr, or) {
      let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, br.h)();
      const xr = (0, br.f)((0, cr.b)(rr, Wr), mr);
      return void 0 === or ? xr : (0, cr.l)(xr, or)
    }

    function CW() {
      Rr.gameBridge.send("setLookSensitivity", (0, DW.e)())
    }
    const AW = 45e3;

    function fW(rr) {
      return Nr.d.setupDiscordLobby(rr, "classic").then((() => ({
        next: "matchmake",
        discordContext: rr
      }))).catch((rr => (console.error("Failed to setup discord lobby", rr), {
        next: "back"
      })))
    }

    function wW(rr) {
      switch (rr.next) {
        case "joinWithContext":
          return fW(rr.discordContext);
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

    function OW(rr) {
      if (null === rr || void 0 === rr || !rr.isError()) return !1;
      const Wr = rr.asError();
      return Wr.code === Ur.m.REQUEST_TO_MATCHMAKING && !(0, NW.e)(Wr.debugResult.error)
    }

    function kW(rr) {
      return !0 === (null === rr || void 0 === rr ? void 0 : rr.isError()) && !0 === rr.asError().debugResult.serverWaitEnded
    }
    async function hW(rr, Wr, or, mr) {
      const Zr = (0, SW.G)(Wr);
      async function dr(rr, Wr, or, dr) {
        if (dr.aborted) return null;
        null === xr.d.get("gameEntrySource") && (0, xr.o)("directPlayUrl"), (0, qr.loadWasmPlay)().catch((() => {})), xr.d.set({
          gameState: "findingLobby"
        }), pr.l.Un("loadingScreenState", "loadingPage:findingLobby");
        const gr = await zr.userContextManager.getCurrentUserContext();
        gr.playerHasRank("admin") || Rr.gameBridge.send("setRequestedReview", null), Rr.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Wr,
          discordContext: rr instanceof tr.i ? rr.getSerialisableParams() : null
        });
        const Xr = Hr.f.playInputAt();
        (0, xW.i)(null !== Xr && void 0 !== Xr ? Xr : performance.now()), mr.fromTap = null !== Xr, mr.mark("phase_join_started");
        const nr = await async function(rr, Wr, or, mr, xr, Zr, dr) {
          try {
            await (0, FW.k)(Vr.reqLibsLoadedPromise, AW, "Required libraries timed out")
          } catch (Rr) {
            const rr = Rr instanceof FW.f ? `Required libraries still loading after ${AW/1e3} s: ${(0,Vr.requiredLibsPending)().join(", ")}` : Rr.toString();
            return Kr.b.errorWithCode(rr, Ur.m.LOAD_REQUIRED_LIBS, {
              error: Rr,
              severity: "medium"
            })
          }
          return pr.l.Un("matchmakeAndPlayStepCompleted", {
            step: Ur.m.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), dr.mark("phase_libs"), (0, Vr.matchmakeAndPlayMaybeUnloaded)(rr, Wr, or, mr, xr, Zr, dr)
        }(rr, Wr, or, gr, dr, Zr, mr), Sr = nr.isError() ? nr.asError() : null;
        if (dr.aborted) return Sr && (0, dW.f)(nr), Rr.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Sr && void 0 !== Sr && Sr.debugResult.uW) return console.log("Join cancelled:", Sr.message), null;
        if (Sr) return nr;
        const {
          gameNameWithVariation: Er,
          lobbyName: Br
        } = nr.getValue();
        return CW(), (0, BW.Y)().setGameViewShown(!0), gr.recordJoin(Er, Br), (0, Ir.h)(Er), (0, ar.O)(), nr
      }
      return Zr && (0, xr.o)("updateRejoin"), (0, RW.n)((async xr => {
        mr.mark("phase_prepared");
        const Vr = Dr.m.waitOnCheckFromPlay();
        try {
          var gr;
          let mr = rr,
            Vr = await dr(mr, Wr, or, xr);
          for (let rr = 0; Zr && rr < SW.h; rr++) {
            if (kW(Vr)) {
              if ("string" !== typeof mr || !(0, vr.w)(mr)) break;
              rr = SW.h - 1, (0, EW.h)(xr)
            }
            if (!OW(Vr) || !await (0, SW.I)((0, SW.l)(rr), xr)) break;
            mr = (0, SW.o)(mr, rr + 1, "string" === typeof mr && (0, vr.w)(mr)), Vr = await dr(mr, Wr, or, xr)
          }
          return null !== (gr = Vr) && void 0 !== gr && gr.isError() && (0, dW.f)(Vr), Vr
        } catch (Xr) {
          if ((0, ZW.reportClientError)("matchmake_failed", Xr, "unexpected"), Rr.gameBridge.send("leaveGame", {
              reloadPath: xr.aborted ? null : "/"
            }), xr.aborted) return null;
          throw Xr
        } finally {
          Vr()
        }
      }), (async rr => {
        var or;
        if (Zr) return;
        const mr = (0, ar.I)();
        null !== mr && (await mr, rr.aborted) || (null !== (or = Gr.c[Wr]) && void 0 !== or && or.playAdBeforeMatchmaking ? (Hr.f.skipPlayWait(), await new Promise((rr => {
          (0, ar.fb)((() => {
            rr(!0)
          }), "video_start")
        }))) : (0, ar.fb)((() => {}), "video_start"))
      }))
    }

    function cW() {
      const {
        t: rr
      } = (0, nr.v)(), Wr = (0, gr.useNavigatePreserveSearch)(), or = (0, mr.n)(), Nr = (0, mr.q)(), Dr = (0, Zr.useRef)({
        t: rr,
        navigate: Wr
      });
      Dr.current = {
        t: rr,
        navigate: Wr
      };
      const cr = (0, Zr.useRef)("");
      cr.current = or.pathname + or.search;
      const {
        gameState: tr,
        clientEscMenuOptions: Ir
      } = (0, xr.s)(["gameState", "clientEscMenuOptions"]), Mr = (0, Zr.useRef)(null), Jr = (0, Zr.useRef)(!1), Tr = (0, Zr.useRef)(!1), [Yr, sr] = (0, Zr.useState)(0);
      (0, dr.e)(BW.c, (() => {
        Tr.current = !0, sr((rr => rr + 1))
      })), (0, Zr.useEffect)((() => () => {
        pr.l.Un("leftPlayPage")
      }), []), (0, RW.p)(), (0, RW.q)(), (0, Zr.useEffect)((() => {
        let rr = !0;
        return (0, qr.loadWasmPlay)().then((Wr => {
          rr && rW(Wr)
        })).catch((() => {})), () => {
          var Wr;
          rr = !1, Pr.wanted = !1, null === (Wr = jr) || void 0 === Wr || Wr.setGamePackConfirm(null), jr = null
        }
      }), []), (0, Zr.useEffect)((() => {
        var rr, Wr, mr, Zr;
        const dr = Tr.current;
        Tr.current = !1;
        const {
          t: nr,
          navigate: Cr
        } = Dr.current, Ar = (0, WW.n)(Nr, or.search);
        if (Nr.lobbyName && !new URLSearchParams(or.search).has("lobby")) return void Cr(aW(Ar.gameNameWithVariation, Ar.lobbyName, Ar.review), {
          replace: !0
        });
        let tr = Promise.resolve({
          next: "matchmake"
        });
        const Ir = (0, WW.d)(or.pathname, Ar.lobbyName, xr.d.get("discordContext"));
        if (or.pathname === WW.c) {
          if (null === Ir) return void Cr("/")
        } else if (!Ar.gameNameWithVariation || !(0, vr.u)(Ar.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Ar.gameNameWithVariation}`), void Cr(-1);
        const Yr = Mr.current;
        if (!dr && null !== Yr && Ar.gameNameWithVariation === Yr.gameNameWithVariation && Ar.lobbyName === Yr.lobbyName) return;
        if (Rr.gameBridge.latest("connectedGame").replay) return void(0, RW.j)(null);
        if ("releaseCountdown" === (null === (rr = (0, hr.j)(Ar.gameNameWithVariation)) || void 0 === rr ? void 0 : rr.type)) return console.error(`Game hasn't been released yet: ${Ar.gameNameWithVariation}`), void Cr(-1);
        null !== Ir ? tr = fW(Ir) : (0, Qr.isDiscordClient)() && (0, WW.h)(Ar.lobbyName) && (tr = (0, WW.l)(Ar.lobbyName, {
          getActivitySdk: () => ar.bloxdSdkManager.discordActivity(),
          getUserContext: () => zr.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: oW.b
        }).then(wW, (() => ({
          next: "matchmake"
        }))));
        const sr = Jr.current;
        Jr.current = !1, (0, ar.L)(), Rr.gameBridge.send("setRequestedReview", null !== (Wr = Ar.review) && void 0 !== Wr ? Wr : null), xr.d.set({
          gameState: "loadingScreen"
        });
        const yr = function() {
            Pr.wanted = !1;
            const rr = {
              wanted: !0
            };
            return Pr = rr, () => rr.wanted
          }(),
          ir = new VW.d,
          jr = Ar.gameNameWithVariation,
          ZW = void 0 !== jr && (0, er.l)(jr);
        let dW = Promise.resolve();
        if (jr) {
          const rr = Promise.all([(0, qr.loadWasmPlay)(), zr.userContextManager.getCurrentUserContext()]).then((rr => {
            let [Wr, or] = rr;
            if (ir.mark("phase_pack_begin"), yr()) return (0, UW.h)(), rW(Wr), Wr.packForGame(jr, or, yr)
          })).catch((rr => {
            console.error("Failed to check for custom texture pack", rr)
          })).then((() => {
            ir.mark("phase_pack")
          }));
          dW = rr;
          const Wr = ZW ? rr : (0, qr.loadWasmPlay)().catch((() => {})),
            or = tr;
          tr = Wr.then((() => or))
        }(0, UW.j)(dW);
        const SW = {
          game: Ar.gameNameWithVariation,
          custom: ZW,
          lobbyName: null !== (mr = Ar.lobbyName) && void 0 !== mr ? mr : null,
          direct: null !== Ar.directJoinVmUrl && void 0 !== Ar.directJoinVmUrl,
          discord: null !== Ir || (0, WW.h)(Ar.lobbyName),
          adBeforeMatchmaking: void 0 !== jr && !0 === (null === (Zr = Gr.c[jr]) || void 0 === Zr ? void 0 : Zr.playAdBeforeMatchmaking),
          afterAnother: null !== Mr.current || (0, RW.e)()
        };
        (0, gW.n)(null), (0, XW.b)();
        const EW = void 0 === (BW = SW).game || BW.custom || BW.direct || BW.discord || BW.adBeforeMatchmaking || BW.afterAnother ? null : () => {
          (0, xW.f)(function() {
            var rr;
            return null !== (rr = Hr.f.playInputAt()) && void 0 !== rr ? rr : performance.now()
          }()),
          function(rr, Wr, or, mr) {
            const xr = (0, gW.k)();
            Vr.matchmakingLibrariesPromise.then((rr => {
              rr.loadGameAheadOfCode(Wr, mr)
            })).catch((() => {})), (0, gW.n)({
              key: (0, gW.h)(rr, Wr),
              settled: Promise.all([Vr.matchmakingLibrariesPromise, zr.userContextManager.getCurrentUserContext()]).then((mr => {
                let [Vr, Zr] = mr;
                if ((0, gW.k)() !== xr) throw new nW;
                return or.mark("phase_ahead_sent"), Vr.matchmakeForAhead(rr, Wr, Zr).then((rr => (or.markAnswer("ahead", rr), rr)))
              })).catch((rr => ({
                result: rr instanceof nW ? Kr.b.errorWithCode(rr.message, Ur.m.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  uW: !0
                }) : Kr.b.errorWithCode(String(rr), Ur.m.REQUEST_TO_MATCHMAKING, {
                  error: rr,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(SW.lobbyName, SW.game, ir, LW)
        };
        var BW;
        const zW = null !== Mr.current;
        Mr.current = null, (0, RW.j)(null);
        const DW = () => {
          sr || Rr.gameBridge.latest("connectedGame").review ? (0, gr.navigateToHomePage)() : (Jr.current = zW, Cr(-1))
        };
        let pW = !1;
        const KW = or.pathname + or.search,
          LW = () => !pW && cr.current === KW;
        return (0, gW.d)(tr, EW, (rr => {
          let {
            next: Wr,
            discordContext: or
          } = rr;
          LW() && (ir.mark("phase_gate"), "matchmake" === Wr ? hW(null !== or && void 0 !== or ? or : Ar.lobbyName, or ? "classic" : Ar.gameNameWithVariation, Ar.directJoinVmUrl, ir).then((rr => {
            if (null !== rr && LW())
              if (rr.isError()) {
                var Wr, or;
                const mr = rr.asError(),
                  Vr = null !== (Wr = mr.debugResult.severity) && void 0 !== Wr ? Wr : "high";
                if (pr.l.Un("joinFailed", {
                    step: null !== (or = mr.code) && void 0 !== or ? or : null,
                    severity: Vr
                  }), (0, NW.e)(mr.debugResult.error)) return void NW.h.reload();
                if (mr.code === Ur.m.SHADER_PACK) return void(0, mW.d)(mr.message, Cr);
                const Zr = xr.d.get("gameEntrySource"),
                  dr = (0, br.h)(),
                  gr = mr.code === Ur.m.INITIALISE_WEBGL ? (0, wr.c)() : null,
                  {
                    error: Nr
                  } = mr.debugResult;
                let zr;
                if ((0, Br.c)(nr, mr)) zr = Promise.resolve(!1);
                else if (null !== gr) zr = (0, wr.e)(gr);
                else if (Nr instanceof kr.o) zr = (0, Or.f)(Nr);
                else {
                  let rr;
                  switch (Vr) {
                    case "low":
                      rr = "face-diagonal-mouth";
                      break;
                    case "medium":
                      rr = "face-worried";
                      break;
                    case "high":
                      rr = "face-dizzy"
                  }
                  const Wr = Nr instanceof FW.f;
                  let or = (0, Sr.c)(mr.message);
                  Wr ? or = nr("general:gameFilesStalled") : mr.debugResult.gameServerUnreachable ? or = nr((0, lr.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Er.f)(mr.debugResult.joinFailure) && (or = nr((0, Er.l)()));
                  zr = Xr.NotificationProvider.showPromptPopup({
                    icon: rr,
                    title: Ur.L[mr.code],
                    subtitle: (0, ur.jsxs)(ur.Fragment, {
                      children: [or, Nr instanceof Error && !Wr && (0, ur.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, ur.jsx)(fr.e, {
                          errorString: Nr.stack
                        })
                      })]
                    }),
                    confirmText: nr("general:tryAgain"),
                    cancelText: nr("general:cancel")
                  }).getResult().then((rr => !0 === rr))
                }
                zr.then((rr => {
                  if (rr) {
                    (0, xr.o)(Zr);
                    const rr = aW(Ar.gameNameWithVariation, Ar.lobbyName, Ar.review, dr);
                    "low" === Vr ? Cr(rr) : (0, Lr.reloadBloxd)(rr)
                  }
                })), Rr.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), DW()
              } else {
                const {
                  gameNameWithVariation: Wr,
                  lobbyName: or
                } = rr.getValue();
                Mr.current = {
                  gameNameWithVariation: Wr,
                  lobbyName: or
                };
                const mr = aW(Wr, or, Ar.review);
                Cr(mr, {
                  replace: !0
                })
              }
          })).catch((rr => {
            if (!LW()) return;
            pr.l.Un("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Wr = (0, br.h)();
            Xr.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, ur.jsxs)(ur.Fragment, {
                children: [nr("homePage:pleaseCopyError"), (0, ur.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, ur.jsx)(fr.e, {
                    errorString: rr.stack
                  })
                })]
              }),
              confirmText: nr("general:tryAgain"),
              cancelText: nr("general:cancel")
            }).getResult().then((rr => {
              !0 === rr && (0, Lr.reloadBloxd)(aW(Ar.gameNameWithVariation, Ar.lobbyName, Ar.review, Wr))
            })), DW()
          })) : "discordLogin" === Wr ? ((0, Fr.d)(), (0, gr.navigateToHomePage)()) : Cr(-1))
        }), LW), () => {
          pW = !0
        }
      }), [Nr, or.search, or.pathname, Yr]), (0, Zr.useEffect)((() => {
        const rr = "inGame" === tr && (0, Ar.k)();
        Ir.disableFullscreen && (0, Cr.h)() ? (0, Cr.n)() : Ir.disableFullscreen || !(0, Cr.k)() || rr || (0, Cr.x)({
          automatic: !0
        })
      }), [tr, Ir]), (0, Zr.useEffect)((() => {
        "inGame" === tr && CW()
      }), [tr, Ir]), (0, Zr.useEffect)((() => {
        if ("inGame" !== tr) return;
        const rr = (0, zW.v)(CW),
          Wr = (0, pr.m)("appManagerUpdated|isTouchScreen", CW),
          or = ((0, zW.r)() && QW(), (0, zW.v)((rr => {
            rr && QW()
          })));
        return () => {
          rr(), Wr(), or()
        }
      }), [tr]), (0, Zr.useEffect)((() => {
        "inGame" !== tr && xr.d.set({
          openInGameMenuName: null
        })
      }), [tr]);
      const yr = function(rr) {
        const Wr = (0, xr.l)(rr),
          [or, mr] = (0, Zr.useState)(0),
          [Vr, Rr] = (0, Zr.useState)(!1);
        (0, dr.e)("gameJoined", (() => {
          (0, xr.l)(xr.d.get("gameState")) && (mr((rr => rr + 1)), Rr(!0))
        })), (0, Zr.useEffect)((() => {
          Wr || Rr(!1)
        }), [Wr]);
        const gr = "inGame" === rr;
        return {
          mounted: gr || Wr && Vr,
          shown: gr,
          key: or
        }
      }(tr);
      return (0, ur.jsx)(ur.Fragment, {
        children: yr.mounted && (0, ur.jsx)(Vr.InGameUi, {
          shown: yr.shown
        }, yr.key)
      })
    }
  },
  11522: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      f: () => zr
    });
    var mr = or(684),
      xr = or(860),
      Vr = or(707),
      Zr = or(1224),
      dr = or(400),
      Rr = or(2321),
      gr = or(2735),
      Xr = or(1793),
      nr = or(1604),
      Sr = or(1270),
      Er = or(11519),
      Br = or(1806),
      Nr = or(1839);

    function Ur(rr, Wr) {
      const or = !0 === Wr.debugResult.gameRefused,
        Vr = or || Wr.code === mr.m.REQUEST_TO_MATCHMAKING ? (0, Er.p)(Wr.message) : null;
      if (null !== Vr) return Lr(rr, rr((0, Er.v)(Vr)), rr(Er.t[Vr])), !0;
      if (or) return async function(rr) {
        const {
          gameNameWithVariation: Wr,
          lobbyName: or,
          shownLobbyName: mr
        } = Rr.gameBridge.latest("connectedGame"), xr = "classic" === Wr && (0, dr.s)(or) ? mr : await (0, gr.g)(rr, Wr, or);
        return "" !== xr ? rr("general:cantJoinGame", {
          game: xr
        }) : rr("general:cantJoinThisGame")
      }(rr).then((or => {
        Lr(rr, or, Wr.message)
      })), !0;
      const {
        joinFailure: Zr
      } = Wr.debugResult, Xr = "refused" === (null === Zr || void 0 === Zr ? void 0 : Zr.at) ? Zr.code : null;
      return Xr === xr.b.reviewLobbyEmpty.code ? (Lr(rr, rr("general:cantJoinThisGame"), xr.b.reviewLobbyEmpty.text), !0) : Xr === xr.b.schematicNotPublished.code ? (async function(rr, Wr) {
        const or = Dr(),
          mr = await Kr(or);
        if (null === mr || mr.gamePublished || !await async function(rr) {
            const Wr = await Sr.userContextManager.getCurrentUserContext();
            return !Wr.playerHasRank("developer") || Wr.getPlayerName() === rr.owner.name
          }(mr)) return void Lr(rr, rr("general:cantJoinThisGame"), Wr);
        await pr(rr, "rocket-launch", rr("studio:gameNotPublishedTitle", {
          game: mr.name
        }), rr("studio:publishInStudio"), or)
      }(rr, Wr.message), !0) : (Xr === xr.b.schematicBanned.code || Xr === xr.b.customGameTakenDown.code) && (Kr(Dr()).then((Wr => {
        zr(rr, Wr)
      })), !0)
    }

    function zr(rr, Wr) {
      !0 !== (null === Wr || void 0 === Wr ? void 0 : Wr.takenDown) ? Lr(rr, rr("general:cantJoinThisGame"), xr.b.customGameTakenDown.text) : pr(rr, "lock", rr("studio:gameTakenDownTitle", {
        game: Wr.name
      }), rr("studio:viewInStudio"), Wr.schematicId)
    }

    function Dr() {
      return (0, Vr.n)(Rr.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pr(rr, Wr, or, mr, xr) {
      !0 === await nr.NotificationProvider.showPromptPopup({
        icon: Wr,
        title: or,
        confirmText: mr,
        cancelText: rr("general:cancel")
      }).getResult() && (0, Br.navigatePreserveSearch)((0, Nr.p)((0, Zr.d)(xr), "manage"))
    }
    async function Kr(rr) {
      try {
        return await Xr.e.getGame(await Sr.userContextManager.getCurrentUserContext(), rr, !0)
      } catch (Wr) {
        return (0, Xr.g)(Wr) || console.error(`Failed to get game ${rr}`, Wr), null
      }
    }

    function Lr(rr, Wr, or) {
      nr.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Wr,
        subtitle: or,
        confirmText: rr("general:ok"),
        cancelText: ""
      })
    }
  },
  11529: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Nr,
      f: () => Br,
      h: () => Er,
      j: () => Sr
    });
    const mr = {
      reason: "matchNotKept"
    };
    const xr = "replays/m/",
      Vr = "A-Za-z0-9_",
      Zr = new RegExp(`^${xr.replace(/\//g,"\\/")}\\d{8}\\/[${Vr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var dr = or(684),
      Rr = or(1793),
      gr = or(113),
      Xr = or(1270),
      nr = or(11536);

    function Sr() {
      const rr = gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM);
      return null === rr ? null : (gr.currentUrl.removeSearchParam(gr.MATCH_REPLAY_PARAM), function(rr) {
        return "string" === typeof rr && Zr.test(rr)
      }(rr) ? rr : null)
    }

    function Er() {
      return gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM)
    }

    function Br(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Er();
      if (null === Wr) return rr;
      const or = new URL(rr, window.location.origin);
      return or.searchParams.set(gr.MATCH_REPLAY_PARAM, Wr), or.pathname + or.search + or.hash
    }
    async function Nr(rr) {
      (0, nr.g)(nr.c.matchDownloading);
      try {
        return {
          bytes: await Rr.e.getMatchReplay(await Xr.userContextManager.getCurrentUserContext(), rr),
          source: {
            fileName: rr.slice(rr.lastIndexOf("/") + 1)
          }
        }
      } catch (or) {
        const rr = or instanceof dr.e && 435 === or.httpCode && ("object" === typeof(Wr = or.responseBody) && null !== Wr && Wr.reason === mr.reason) ? nr.c.matchNotKept : nr.c.matchDownloadFailed;
        throw new Error(rr.text, {
          cause: or
        })
      } finally {
        (0, nr.e)(nr.c.matchDownloading)
      }
      var Wr
    }
  },
  11536: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Zr,
      e: () => gr,
      g: () => Xr,
      i: () => Rr
    });
    var mr = or(25);
    const xr = 1500,
      Vr = 1e3,
      Zr = {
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
      dr = new Set(Object.values(Zr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));

    function Rr(rr) {
      return rr instanceof Error && dr.has(rr.message) ? rr.message : void 0
    }

    function gr(rr) {
      mr.l.Un("hideBottomMessage", rr.text)
    }

    function Xr(rr) {
      var Wr;
      const or = null !== (Wr = rr.timeoutMs) && void 0 !== Wr ? Wr : "Error" === rr.type ? xr : Vr;
      mr.l.Un("showBottomMessage", {
        message: rr.text,
        timeoutLength: or,
        type: rr.type
      })
    }
  },
  11572: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Rr,
      f: () => Zr,
      h: () => dr,
      j: () => Vr
    });
    let mr = Promise.resolve(),
      xr = !1;

    function Vr(rr) {
      mr = rr, xr = !1;
      const Wr = () => {
        mr === rr && (xr = !1)
      };
      rr.then(Wr, Wr)
    }

    function Zr() {
      return mr
    }

    function dr() {
      xr = !0
    }

    function Rr() {
      return xr
    }
  },
  11519: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Rr,
      j: () => Zr,
      l: () => Xr,
      p: () => nr,
      t: () => Er,
      v: () => Sr
    });
    var mr = or(860),
      xr = or(6364);

    function Vr(rr) {
      return Zr(rr) === mr.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Zr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }
    const dr = new Set([mr.b.failedConnectionArgs.code, mr.b.failedConnectionArgs2.code, mr.b.failedConnectionArgs4.code, mr.b.failedConnectionArgs5.code]);

    function Rr(rr) {
      return "refused" === (null === rr || void 0 === rr ? void 0 : rr.at) && dr.has(rr.code)
    }
    let gr = 0;

    function Xr() {
      return gr++, 1 === gr ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function nr(rr) {
      var Wr;
      return null !== (Wr = Object.keys(xr.d).find((Wr => xr.d[Wr] === rr))) && void 0 !== Wr ? Wr : null
    }

    function Sr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Er = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11574: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Zr
    });
    var mr = or(20),
      xr = or(1087),
      Vr = or(103);

    function Zr() {
      const rr = mr.d.get("clientEscMenuOptions");
      return mr.d.get("isTouchScreen") || (0, Vr.isMobile)() ? (0, xr.s)(rr) : rr.mouseSensitivity
    }
  },
  11511: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => gr,
      c: () => Rr
    });
    var mr = or(423);

    function xr(rr) {
      if (!rr.startsWith("{")) return rr;
      let Wr;
      try {
        Wr = JSON.parse(rr)
      } catch {
        return rr
      }
      return function(rr) {
        if (null === (0, mr.$d)(rr)) return !1;
        const {
          params: Wr
        } = rr;
        return void 0 === Wr || "object" === typeof Wr && null !== Wr && Object.values(Wr).every((rr => "string" === typeof rr))
      }(Wr) ? Wr : rr
    }
    var Vr = or(1329),
      Zr = or(1383);

    function dr(rr) {
      return (0, Vr.s)(Zr.h.get().getCurrentLanguageCode(), rr.translationKey, rr.params)
    }

    function Rr(rr) {
      const Wr = xr(rr);
      return "string" === typeof Wr ? Wr : dr(Wr)
    }

    function gr(rr) {
      const Wr = xr(rr);
      return "string" === typeof Wr ? Wr : dr({
        translationKey: "moderation:kicked",
        params: {
          reason: dr(Wr)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);