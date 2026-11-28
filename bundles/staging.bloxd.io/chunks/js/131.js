export const id = 131;
export const ids = [131, 186];
export const modules = {
  10094: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => zj
    });
    var dt = bt(1616),
      qt = bt(16),
      Kt = bt(5398),
      Wt = bt(44),
      Dt = bt(1539);
    var Qt = bt(2063),
      Ct = bt(1600),
      Jt = bt(1461),
      Vt = bt(1204),
      pt = bt(10097),
      It = bt(10102),
      Tt = bt(5329),
      nt = bt(142),
      ot = bt(1145),
      rt = bt(19),
      it = bt(1265),
      Rt = bt(1880),
      zt = bt(75),
      lt = bt(1390),
      Bt = bt(1535),
      Yt = bt(5278),
      Nt = bt(5077),
      vt = bt(5013),
      Ot = bt(4461),
      St = bt(3253),
      Mt = bt(1412),
      Ht = bt(830),
      ct = bt(1254),
      st = bt(1076),
      mt = bt(1246),
      et = bt(4521),
      Ut = bt(4381),
      Gt = bt(1466),
      xt = bt(1427),
      ht = bt(5917),
      Zt = bt(10112),
      Pt = bt(4085),
      ut = bt(1317);

    function gt(tt) {
      let {
        onApply: jt,
        onSkip: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)();
      return (0, Wt.useEffect)((() => {
        Pt.d.skipPlayWait()
      }), []), (0, ut.jsx)(Gt.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, ut.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [dt("customTexturePack:downloadPrompt"), (0, ut.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: dt("customTexturePack:authorWarning")
          }), (0, ut.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: dt("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: jt
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: bt
        }
      })
    }
    async function Xt() {
      let tt = !1;
      const jt = Jt.NotificationProvider.showCustomPopup({
        body: jt => (0, ut.jsx)(gt, {
          onApply: () => {
            tt = !0, jt()
          },
          onSkip: jt
        }),
        disableExitButton: !0,
        disablePressBackgroundToClose: !0
      });
      return await jt.getResult(), tt
    }
    let Et = {
      wanted: !1
    };
    let Ft = null;

    function yt(tt) {
      tt.setGamePackConfirm(Xt), Ft = tt
    }
    var Lt = bt(4748),
      kt = bt(1590),
      ft = bt(27),
      wt = bt(4472);

    function At(tt) {
      let {
        schematicId: jt,
        texturePackKey: bt,
        onClose: dt
      } = tt;
      const [qt, Kt] = (0, Wt.useState)("prompt"), [Dt, Qt] = (0, Wt.useState)(null), Ct = (0, Lt.e)();

      function Jt() {
        dt()
      }
      return "prompt" === qt ? (0, ut.jsx)(gt, {
        onApply: async function() {
          Kt("downloading");
          try {
            const tt = await async function(tt, jt) {
              const bt = await (0, ht.e)(jt);
              if (bt) return {
                pack: bt,
                key: jt
              };
              const dt = await ot.userContextManager.getCurrentUserContext(),
                qt = (await kt.c.getGame(dt, tt, !0)).customTexturePackKey;
              if (!qt) return null;
              const Kt = await (0, ht.e)(qt);
              if (!Kt) throw new Error("The texture pack could not be found");
              return {
                pack: Kt,
                key: qt
              }
            }(jt, bt);
            if (!Ct.current) return;
            if (!tt) return void dt();
            if ((0, et.j)(tt.pack)) return void Kt("refused");
            const qt = Ut.e.toJson(),
              Wt = Ut.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (Ut.e.setFromJson(tt.pack, "customGame"), await Ut.e.saveTemporaryTexturePack(tt.key), Ct.current) return void(0, Rt.reloadBloxd)();
            Ut.e.setFromJson(qt, Wt), await (0, wt.s)(ft.e)
          } catch (tt) {
            Qt(tt instanceof Error ? tt.message : String(tt)), Kt("error")
          }
        },
        onSkip: Jt
      }) : "downloading" === qt ? (0, ut.jsx)(Gt.j, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, ut.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, ut.jsx)(xt.b, {
            showFace: !0
          })
        })
      }) : "error" === qt ? (0, ut.jsx)(Gt.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: Dt,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Jt
        }
      }) : "refused" === qt ? (0, ut.jsx)(Gt.j, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Jt
        }
      }) : null
    }
    var tj = bt(10120),
      jj = bt(5003),
      bj = bt(1929),
      dj = bt(10117),
      qj = bt(1908),
      Kj = bt(10126),
      Wj = bt(2285),
      Dj = bt(10131);
    var aj = bt(5465),
      Qj = bt(10140),
      Cj = bt(1340),
      Jj = bt(1873),
      Vj = bt(670),
      pj = bt(10145),
      Ij = bt(772),
      Tj = bt(1775);

    function nj() {
      const tt = qt.e.get("clientEscMenuOptions");
      Qt.gameBridge.send("setLookSensitivity", qt.e.get("isTouchScreen") ? (0, Ij.p)(tt) : tt.mouseSensitivity)
    }
    const oj = 45e3;

    function rj(tt) {
      if (null === tt || void 0 === tt || !tt.isError()) return !1;
      const jt = tt.asError();
      return jt.code === nt.k.REQUEST_TO_MATCHMAKING && !(0, Jj.c)(jt.debugResult.error)
    }

    function ij(tt) {
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isError()) && !0 === tt.asError().debugResult.serverWaitEnded
    }
    async function Rj(tt, jt, bt, dt) {
      const Wt = (0, aj.I)(jt);
      async function Dt(tt, jt, bt, Dt) {
        if (Dt.aborted) return null;
        null === qt.e.get("gameEntrySource") && (0, qt.j)("directPlayUrl"), Vj.C && (0, Zt.loadWasmPlay)().catch((() => {})), qt.e.set({
          gameState: "findingLobby"
        }), rt.k.kC("loadingScreenState", "loadingPage:findingLobby");
        const Ct = await ot.userContextManager.getCurrentUserContext();
        Qt.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: jt,
          discordContext: tt instanceof ct.e ? tt.getSerialisableParams() : null
        });
        const Jt = Pt.d.playInputAt();
        (0, bj.i)(null !== Jt && void 0 !== Jt ? Jt : performance.now()), dt.fromTap = null !== Jt, dt.mark("phase_join_started");
        const Vt = await async function(tt, jt, bt, dt, qt, Wt, Dt) {
          try {
            await (0, Tj.h)(Kt.reqLibsLoadedPromise, oj, "Required libraries timed out")
          } catch (Qt) {
            const tt = Qt instanceof Tj.d ? `Required libraries still loading after ${oj/1e3} s: ${(0,Kt.requiredLibsPending)().join(", ")}` : Qt.toString();
            return it.b.errorWithCode(tt, nt.k.LOAD_REQUIRED_LIBS, {
              error: Qt,
              severity: "medium"
            })
          }
          return rt.k.kC("matchmakeAndPlayStepCompleted", {
            step: nt.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Dt.mark("phase_libs"), (0, Kt.matchmakeAndPlayMaybeUnloaded)(tt, jt, bt, dt, qt, Wt, Dt)
        }(tt, jt, bt, Ct, Dt, Wt, dt), pt = Vt.isError() ? Vt.asError() : null;
        if (Dt.aborted) return pt && (0, Kj.g)(Vt), Qt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== pt && void 0 !== pt && pt.debugResult.Gt) return console.log("Join cancelled:", pt.message), null;
        if (pt) return Vt;
        const {
          gameNameWithVariation: It,
          lobbyName: Tt
        } = Vt.getValue();
        return nj(), (0, Cj.J)().setGameViewShown(!0), Ct.recordJoin(It, Tt), (0, lt.J)(), Vt
      }
      return Wt && (0, qt.j)("updateRejoin"), (0, Wj.g)((async qt => {
        dt.mark("phase_prepared");
        try {
          var Kt;
          let dt = tt,
            Qt = await Dt(dt, jt, bt, qt);
          for (let tt = 0; Wt && tt < aj.h; tt++) {
            if (ij(Qt)) {
              if ("string" !== typeof dt || !(0, mt.F)(dt)) break;
              tt = aj.h - 1, (0, Qj.d)(qt)
            }
            if (!rj(Qt) || !await (0, aj.K)((0, aj.u)(tt), qt)) break;
            dt = (0, aj.x)(dt, tt + 1, "string" === typeof dt && (0, mt.F)(dt)), Qt = await Dt(dt, jt, bt, qt)
          }
          return null !== (Kt = Qt) && void 0 !== Kt && Kt.isError() && (0, Kj.g)(Qt), Qt
        } catch (Ct) {
          if ((0, qj.reportClientError)("matchmake_failed", Ct, "unexpected"), Qt.gameBridge.send("leaveGame", {
              reloadPath: qt.aborted ? null : "/"
            }), qt.aborted) return null;
          throw Ct
        }
      }), (async tt => {
        var bt;
        if (Wt) return;
        const dt = (0, lt.C)();
        null !== dt && (await dt, tt.aborted) || (null !== (bt = Ht.d[jt]) && void 0 !== bt && bt.playAdBeforeMatchmaking ? (Pt.d.skipPlayWait(), await new Promise((tt => {
          (0, lt.Z)((() => {
            tt(!0)
          }), "video_start")
        }))) : (0, lt.Z)((() => {}), "video_start"))
      }))
    }

    function zj() {
      const {
        t: tt
      } = (0, Vt.J)(), jt = (0, Ct.useNavigatePreserveSearch)(), bt = (0, dt.r)(), ct = (0, dt.C)(), et = (0, Wt.useRef)({
        t: tt,
        navigate: jt
      });
      et.current = {
        t: tt,
        navigate: jt
      };
      const Gt = (0, Wt.useRef)("");
      Gt.current = bt.pathname + bt.search;
      const {
        gameState: xt,
        clientEscMenuOptions: ht
      } = (0, qt.m)(["gameState", "clientEscMenuOptions"]), Pt = (0, Wt.useRef)(null), gt = (0, Wt.useRef)(!1), Xt = (0, Wt.useRef)(!1), [Lt, ft] = (0, Wt.useState)(0);
      var wt;
      (0, Dt.g)(Cj.d, (() => {
        Xt.current = !0, ft((tt => tt + 1))
      })), (0, Wt.useEffect)((() => () => {
        rt.k.kC("leftPlayPage")
      }), []), (0, Wj.i)(), (0, Wj.j)(), wt = Vj.C, (0, Wt.useEffect)((() => {
        if (!wt) return;
        let tt = !0;
        return (0, Zt.loadWasmPlay)().then((jt => {
          tt && yt(jt)
        })).catch((() => {})), () => {
          var jt;
          tt = !1, Et.wanted = !1, null === (jt = Ft) || void 0 === jt || jt.setGamePackConfirm(null), Ft = null
        }
      }), [wt]), (0, Wt.useEffect)((() => {
        var tt, jt, dt;
        (0, Kt.needGameClientNow)();
        const Wt = Xt.current;
        Xt.current = !1;
        const {
          t: Dt,
          navigate: Vt
        } = et.current, Bt = (0, tj.d)(ct, bt.search);
        if (ct.lobbyName && !new URLSearchParams(bt.search).has("lobby")) return void Vt((0, Mt.e)(Bt.gameNameWithVariation, Bt.lobbyName), {
          replace: !0
        });
        let xt = Promise.resolve({
          shouldMatchmake: !0
        });
        const ht = new AbortController;
        if ("/play/discord-custom-lobby" === bt.pathname) {
          const tt = qt.e.get("discordContext");
          if (!tt) return void Vt("/");
          xt = Tt.c.setupDiscordLobby(tt, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: tt
          }))).catch((jt => (console.error("Failed to setup discord lobby", jt), {
            shouldMatchmake: !1,
            discordContext: tt
          })))
        } else if (!Bt.gameNameWithVariation || !(0, mt.E)(Bt.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Bt.gameNameWithVariation}`), void Vt(-1);
        const Ft = Pt.current;
        if (!Wt && null !== Ft && Bt.gameNameWithVariation === Ft.gameNameWithVariation && Bt.lobbyName === Ft.lobbyName) return;
        if (Qt.gameBridge.latest("connectedGame").replay) return void(0, Wj.f)(null);
        if ("releaseCountdown" === (null === (tt = (0, St.h)(Bt.gameNameWithVariation)) || void 0 === tt ? void 0 : tt.type)) return console.error(`Game hasn't been released yet: ${Bt.gameNameWithVariation}`), void Vt(-1);
        const Lt = gt.current;
        gt.current = !1, (0, lt.F)(), qt.e.set({
          gameState: "loadingScreen"
        });
        const ft = function() {
            Et.wanted = !1;
            const tt = {
              wanted: !0
            };
            return Et = tt, () => tt.wanted
          }(),
          wt = new dj.b,
          bj = Bt.gameNameWithVariation,
          qj = void 0 !== bj && (0, st.m)(bj);
        let Kj = Promise.resolve();
        if (bj && (Vj.C || qj)) {
          const tt = Vj.C ? Promise.all([(0, Zt.loadWasmPlay)(), ot.userContextManager.getCurrentUserContext()]).then((tt => {
            let [jt, bt] = tt;
            if (wt.mark("phase_pack_begin"), ft()) return yt(jt), jt.packForGame(bj, bt, ft)
          })) : async function(tt, jt) {
            await Ut.e.indexedDbValuesAreLoaded();
            const bt = await ot.userContextManager.getCurrentUserContext(),
              dt = (0, st.q)(tt);
            let qt;
            try {
              qt = await kt.c.getGame(bt, dt, !0)
            } catch (Qt) {
              return void console.error("Failed to get game", Qt)
            }
            if (null !== jt && void 0 !== jt && jt.aborted) return;
            const Kt = qt.customTexturePackKey;
            if (!Kt) return void(Ut.e.isUsingTemporaryTexturePack() && ((0, Rt.reloadBloxd)(), await new Promise((() => {}))));
            if (Ut.e.isUsingTemporaryTexturePack() && Ut.e.getTemporaryTexturePackSource() === Kt) return;
            const Wt = Jt.NotificationProvider.showCustomPopup({
                body: tt => (0, ut.jsx)(At, {
                  schematicId: dt,
                  texturePackKey: Kt,
                  onClose: tt
                }),
                disableExitButton: !0,
                disablePressBackgroundToClose: !0
              }),
              Dt = () => {
                Wt.tearDownNotification()
              };
            null === jt || void 0 === jt || jt.addEventListener("abort", Dt, {
              once: !0
            }), await Wt.getResult(), null === jt || void 0 === jt || jt.removeEventListener("abort", Dt)
          }(bj, ht.signal), jt = tt.catch((tt => {
            console.error("Failed to check for custom texture pack", tt)
          })).then((() => {
            wt.mark("phase_pack")
          }));
          Kj = jt;
          const bt = Vj.C && !qj ? (0, Zt.loadWasmPlay)().catch((() => {})) : jt,
            dt = xt;
          xt = bt.then((() => dt))
        }
        Vj.C && (0, pj.g)(Kj);
        const aj = {
          wasm: Vj.C,
          game: Bt.gameNameWithVariation,
          custom: qj,
          lobbyName: null !== (jt = Bt.lobbyName) && void 0 !== jt ? jt : null,
          direct: null !== Bt.directJoinVmUrl && void 0 !== Bt.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === bt.pathname,
          adBeforeMatchmaking: void 0 !== bj && !0 === (null === (dt = Ht.d[bj]) || void 0 === dt ? void 0 : dt.playAdBeforeMatchmaking),
          afterAnother: null !== Pt.current || (0, Wj.d)()
        };
        (0, Dj.j)(null);
        const Qj = !(Cj = aj).wasm || void 0 === Cj.game || Cj.custom || Cj.direct || Cj.discord || Cj.adBeforeMatchmaking || Cj.afterAnother ? null : () => {
          ! function(tt, jt, bt) {
            (0, Dj.j)({
              key: (0, Dj.g)(tt, jt),
              settled: Promise.all([Kt.matchmakingLibrariesPromise, ot.userContextManager.getCurrentUserContext()]).then((dt => {
                let [qt, Kt] = dt;
                if (void 0 === qt.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return bt.mark("phase_ahead_sent"), qt.matchmakeForAhead(tt, jt, Kt).then((tt => (bt.mark("phase_ahead_answered", tt.at), tt)))
              })).catch((tt => ({
                result: it.b.errorWithCode(String(tt), nt.k.REQUEST_TO_MATCHMAKING, {
                  error: tt,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(aj.lobbyName, aj.game, wt)
        };
        var Cj;
        const Ij = null !== Pt.current;
        Pt.current = null, (0, Wj.f)(null);
        const nj = () => {
          Lt ? (0, Ct.navigateToHomePage)() : (gt.current = Ij, Vt(-1))
        };
        let oj = !1;
        const rj = bt.pathname + bt.search,
          ij = () => !oj && Gt.current === rj;
        return (0, Dj.c)(xt, Qj, (tt => {
          let {
            shouldMatchmake: jt,
            discordContext: bt
          } = tt;
          ij() && (wt.mark("phase_gate"), jt ? Rj(null !== bt && void 0 !== bt ? bt : Bt.lobbyName, bt ? "classic" : Bt.gameNameWithVariation, Bt.directJoinVmUrl, wt).then((tt => {
            if (null !== tt && ij())
              if (tt.isError()) {
                var jt, bt;
                const dt = tt.asError(),
                  Kt = null !== (jt = dt.debugResult.severity) && void 0 !== jt ? jt : "high";
                if (rt.k.kC("joinFailed", {
                    step: null !== (bt = dt.code) && void 0 !== bt ? bt : null,
                    severity: Kt
                  }), (0, Jj.c)(dt.debugResult.error)) return void Jj.d.reload();
                if (dt.code === nt.k.SHADER_PACK) return void(0, jj.c)(dt.message, Vt);
                const Wt = qt.e.get("gameEntrySource"),
                  Ct = dt.code === nt.k.INITIALISE_WEBGL ? (0, Nt.e)() : null,
                  {
                    error: Tt
                  } = dt.debugResult;
                let ot;
                if ((0, It.c)(Dt, dt)) ot = Promise.resolve(!1);
                else if (null !== Ct) ot = (0, Nt.n)(Ct);
                else if (Tt instanceof Ot.o) ot = (0, vt.i)(Tt);
                else {
                  let tt;
                  switch (Kt) {
                    case "low":
                      tt = "face-diagonal-mouth";
                      break;
                    case "medium":
                      tt = "face-worried";
                      break;
                    case "high":
                      tt = "face-dizzy"
                  }
                  const jt = Tt instanceof Tj.d;
                  let bt = (0, pt.d)(dt.message);
                  jt ? bt = Dt("general:gameFilesStalled") : dt.debugResult.gameServerUnreachable && (bt = Dt((0, zt.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  ot = Jt.NotificationProvider.showPromptPopup({
                    icon: tt,
                    title: nt.G[dt.code],
                    subtitle: (0, ut.jsxs)(ut.Fragment, {
                      children: [bt, Tt instanceof Error && !jt && (0, ut.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, ut.jsx)(Yt.b, {
                          errorString: Tt.stack
                        })
                      })]
                    }),
                    confirmText: Dt("general:tryAgain"),
                    cancelText: Dt("general:cancel")
                  }).getResult().then((tt => !0 === tt))
                }
                ot.then((tt => {
                  if (tt) {
                    (0, qt.j)(Wt);
                    const tt = (0, Mt.e)(Bt.gameNameWithVariation, Bt.lobbyName);
                    "low" === Kt ? Vt(tt) : (0, Rt.reloadBloxd)(tt)
                  }
                })), Qt.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), nj()
              } else {
                const {
                  gameNameWithVariation: jt,
                  lobbyName: bt
                } = tt.getValue();
                Pt.current = {
                  gameNameWithVariation: jt,
                  lobbyName: bt
                };
                const dt = (0, Mt.e)(jt, bt);
                Vt(dt, {
                  replace: !0
                })
              }
          })).catch((tt => {
            if (!ij()) return;
            rt.k.kC("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            Jt.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, ut.jsxs)(ut.Fragment, {
                children: [Dt("homePage:pleaseCopyError"), (0, ut.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, ut.jsx)(Yt.b, {
                    errorString: tt.stack
                  })
                })]
              }),
              confirmText: Dt("general:tryAgain"),
              cancelText: Dt("general:cancel")
            }).getResult().then((tt => {
              !0 === tt && (0, Rt.reloadBloxd)((0, Mt.e)(Bt.gameNameWithVariation, Bt.lobbyName))
            })), nj()
          })) : Vt(-1))
        }), ij), () => {
          oj = !0, ht.abort()
        }
      }), [ct, bt.search, bt.pathname, Lt]), (0, Wt.useEffect)((() => {
        ht.disableFullscreen && (0, Bt.d)() ? (0, Bt.f)() : !ht.disableFullscreen && (0, Bt.e)() && (0, Bt.o)({
          automatic: !0
        })
      }), [xt, ht]), (0, Wt.useEffect)((() => {
        "inGame" === xt && nj()
      }), [xt, ht]), (0, Wt.useEffect)((() => {
        "inGame" !== xt && qt.e.set({
          openInGameMenuName: null
        })
      }), [xt]);
      const bj = function(tt) {
        const jt = (0, qt.h)(tt),
          [bt, dt] = (0, Wt.useState)(0),
          [Kt, Qt] = (0, Wt.useState)(!1);
        (0, Dt.g)("gameJoined", (() => {
          (0, qt.h)(qt.e.get("gameState")) && (dt((tt => tt + 1)), Qt(!0))
        })), (0, Wt.useEffect)((() => {
          jt || Qt(!1)
        }), [jt]);
        const Ct = "inGame" === tt;
        return {
          mounted: Ct || jt && Kt,
          shown: Ct,
          key: bt
        }
      }(xt);
      return (0, ut.jsx)(ut.Fragment, {
        children: bj.mounted && (0, ut.jsx)(Kt.InGameUi, {
          shown: bj.shown
        }, bj.key)
      })
    }
  },
  5917: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    var dt = bt(1215);
    async function qt(tt) {
      const jt = await fetch(`${dt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jt.status || 403 === jt.status) return null;
      if (!jt.ok) throw new Error(`Failed to download the texture pack (${jt.status})`);
      return await jt.json()
    }
  },
  10102: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => ot,
      d: () => rt
    });
    var dt = bt(142),
      qt = bt(182),
      Kt = bt(1076),
      Wt = bt(1093),
      Dt = bt(1246),
      Qt = bt(2063),
      Ct = bt(3253),
      Jt = bt(1590),
      Vt = bt(1461),
      pt = bt(1145),
      It = bt(10105),
      Tt = bt(1600),
      nt = bt(1632);

    function ot(tt, jt) {
      const bt = !0 === jt.debugResult.gameRefused,
        Kt = bt || jt.code === dt.k.REQUEST_TO_MATCHMAKING ? (0, It.g)(jt.message) : null;
      if (null !== Kt) return lt(tt, tt((0, It.l)(Kt)), tt(It.k[Kt])), !0;
      if (bt) return async function(tt) {
        const {
          gameNameWithVariation: jt,
          lobbyName: bt,
          shownLobbyName: dt
        } = Qt.gameBridge.latest("connectedGame"), qt = "classic" === jt && (0, Dt.D)(bt) ? dt : await (0, Ct.f)(tt, jt, bt);
        return "" !== qt ? tt("general:cantJoinGame", {
          game: qt
        }) : tt("general:cantJoinThisGame")
      }(tt).then((bt => {
        lt(tt, bt, jt.message)
      })), !0;
      const {
        joinFailure: Wt
      } = jt.debugResult, Jt = "refused" === (null === Wt || void 0 === Wt ? void 0 : Wt.at) ? Wt.code : null;
      return Jt === qt.b.schematicNotPublished.code ? (async function(tt, jt) {
        const bt = it(),
          dt = await zt(bt);
        if (null === dt || dt.gamePublished) return void lt(tt, tt("general:cantJoinThisGame"), jt);
        await Rt(tt, "rocket-launch", tt("studio:gameNotPublishedTitle", {
          game: dt.name
        }), tt("studio:publishInStudio"), bt)
      }(tt, jt.message), !0) : (Jt === qt.b.schematicBanned.code || Jt === qt.b.customGameTakenDown.code) && (zt(it()).then((jt => {
        rt(tt, jt)
      })), !0)
    }

    function rt(tt, jt) {
      !0 !== (null === jt || void 0 === jt ? void 0 : jt.takenDown) ? lt(tt, tt("general:cantJoinThisGame"), qt.b.customGameTakenDown.text) : Rt(tt, "lock", tt("studio:gameTakenDownTitle", {
        game: jt.name
      }), tt("studio:viewInStudio"), jt.schematicId)
    }

    function it() {
      return (0, Kt.q)(Qt.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Rt(tt, jt, bt, dt, qt) {
      !0 === await Vt.NotificationProvider.showPromptPopup({
        icon: jt,
        title: bt,
        confirmText: dt,
        cancelText: tt("general:cancel")
      }).getResult() && (0, Tt.navigatePreserveSearch)((0, nt.u)((0, Wt.b)(qt), "manage"))
    }
    async function zt(tt) {
      try {
        return await Jt.c.getGame(await pt.userContextManager.getCurrentUserContext(), tt, !0)
      } catch (jt) {
        return (0, Jt.g)(jt) || console.error(`Failed to get game ${tt}`, jt), null
      }
    }

    function lt(tt, jt, bt) {
      Vt.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: jt,
        subtitle: bt,
        confirmText: tt("general:ok"),
        cancelText: ""
      })
    }
  },
  10120: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    var dt = bt(1412),
      qt = bt(1246),
      Kt = bt(645);

    function Wt(tt) {
      return tt = function(tt, jt) {
        var bt;
        const dt = new URLSearchParams(jt),
          qt = dt.get("lobby"),
          Kt = dt.get("vm"),
          Wt = null !== (bt = qt) && void 0 !== bt ? bt : tt.lobbyName,
          Dt = null !== Kt && void 0 !== Kt ? Kt : tt.directJoinVmUrl;
        if (Wt === tt.lobbyName && Dt === tt.directJoinVmUrl) return tt;
        return {
          ...tt,
          lobbyName: Wt,
          directJoinVmUrl: Dt
        }
      }(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), tt = function(tt) {
        if ((0, Kt.C)(tt.directJoinVmUrl)) return tt;
        const jt = (0, qt.T)(tt.directJoinVmUrl);
        null === jt && (tt.directJoinVmUrl = void 0);
        return tt
      }(tt = function(tt) {
        if ((0, Kt.C)(tt.gameNameWithVariation)) return tt;
        return tt.gameNameWithVariation = (0, dt.n)(tt.gameNameWithVariation), tt
      }(tt))
    }
  },
  10117: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => qt,
      e: () => Wt
    });
    var dt = bt(175);
    class qt {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, jt)
      }
      marked() {
        return dt.P.flatMap((tt => {
          var jt;
          const bt = null !== (jt = this.marks.get(tt)) && void 0 !== jt ? jt : Kt.marks.get(tt);
          return void 0 === bt ? [] : [
            [tt, bt]
          ]
        }))
      }
    }
    const Kt = new qt;

    function Wt(tt) {
      Kt.mark(tt)
    }
  },
  10145: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt,
      g: () => qt
    });
    let dt = Promise.resolve();

    function qt(tt) {
      dt = tt
    }

    function Kt() {
      return dt
    }
  },
  10131: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => qt,
      j: () => Kt,
      m: () => Wt
    });
    let dt = null;

    function qt(tt, jt) {
      return `${jt}\n${null!==tt&&void 0!==tt?tt:""}`
    }

    function Kt(tt) {
      dt = tt
    }

    function Wt(tt) {
      const jt = dt;
      return dt = null, null !== jt && jt.key === tt ? jt.settled : null
    }

    function Dt(tt, jt, bt, dt) {
      let qt = !1;
      const Kt = () => {
        null !== jt && !qt && dt() && (qt = !0, jt())
      };
      null !== jt && setTimeout(Kt, 0), tt.then((tt => {
        Kt(), bt(tt)
      }))
    }
  },
  10112: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      importClientLoad: () => Vt,
      loadWasmPlay: () => Tt,
      loadWasmPlayAhead: () => nt,
      loadWasmPreviews: () => ot
    });
    var dt = bt(4381),
      qt = bt(3169),
      Kt = bt(2293),
      Wt = bt(5387),
      Dt = bt(4763),
      Qt = bt(5405),
      Ct = bt(10117);
    let Jt = null;

    function Vt() {
      return Promise.all([bt.e(91), bt.e(105), bt.e(241), bt.e(158), bt.e(245), bt.e(161), bt.e(256), bt.e(71)]).then((() => bt(42523)))
    }

    function pt() {
      return Promise.all([bt.e(88), bt.e(91), bt.e(105), bt.e(241), bt.e(158), bt.e(245), bt.e(223), bt.e(161), bt.e(251), bt.e(243), bt.e(103), bt.e(247), bt.e(256), bt.e(76)]).then((() => bt(42699)))
    }

    function It() {
      Promise.all([bt.e(85), bt.e(89), bt.e(86), bt.e(87), bt.e(88), bt.e(105), bt.e(102), bt.e(307), bt.e(127), bt.e(281), bt.e(255), bt.e(247), bt.e(55)]).then((() => bt(42835))).catch((() => {}))
    }

    function Tt() {
      return Wt.b.cancelDownloadForJoin(), (0, Dt.c)(), (0, qt.e)(), (0, Qt.f)(), (0, Kt.e)(), It(), Vt().then((tt => {
        let {
          startJoinLoad: jt
        } = tt;
        jt()
      }), (() => {})), Jt ??= pt().then((tt => ((0, Ct.e)("phase_chunk"), tt.startWasmPlay(), (0, Ct.e)("phase_start"), tt.followPageUiPack((tt => {
        dt.e.showGamePack(tt)
      })), tt)), (tt => {
        throw Jt = null, tt
      })), Jt
    }

    function nt() {
      return It(), bt.e(132).then((() => bt(42875))).catch((() => {})), pt().then((() => {
        (0, Ct.e)("phase_chunk")
      }))
    }

    function ot() {
      return pt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  },
  10126: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      g: () => Jt
    });
    var dt = bt(142),
      qt = bt(1908),
      Kt = bt(4461),
      Wt = bt(5009),
      Dt = bt(1873);
    const Qt = new WeakSet;

    function Ct(tt) {
      return !0 !== tt.Gt && !(0, Dt.c)(tt.error)
    }

    function Jt(tt) {
      const jt = tt.asError(),
        {
          debugResult: bt
        } = jt;
      if (Qt.has(bt) || !Ct(bt)) return;
      Qt.add(bt), console.log("Failed to join lobby:", jt.message);
      const Dt = "timedOut" === bt.gameServerUnreachable;
      (0, qt.reportClientError)("matchmake_failed", jt.message, Dt ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : dt.k[jt.code]);
      const {
        error: Jt
      } = bt;
      if (Jt instanceof Kt.o && "default" !== Jt.packSource) {
        const tt = (0, Wt.h)("js", "game" === Jt.packSource ? "game" : "page", (0, Wt.j)(Jt));
        (0, qt.reportClientError)("texture_pack", Jt, tt)
      }
    }
  },
  10105: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Kt,
      f: () => Wt,
      g: () => Dt,
      k: () => Ct,
      l: () => Qt
    });
    var dt = bt(182),
      qt = bt(5363);

    function Kt(tt) {
      return Wt(tt) === dt.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Wt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }

    function Dt(tt) {
      var jt;
      return null !== (jt = Object.keys(qt.b).find((jt => qt.b[jt] === tt))) && void 0 !== jt ? jt : null
    }

    function Qt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ct = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10097: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      d: () => Qt
    });
    var dt = bt(348);

    function qt(tt) {
      if (!tt.startsWith("{")) return tt;
      let jt;
      try {
        jt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, dt.Ne)(tt)) return !1;
        const {
          params: jt
        } = tt;
        return void 0 === jt || "object" === typeof jt && null !== jt && Object.values(jt).every((tt => "string" === typeof tt))
      }(jt) ? jt : tt
    }
    var Kt = bt(1204),
      Wt = bt(1274);

    function Dt(tt) {
      return (0, Kt.D)(Wt.g.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Qt(tt) {
      const jt = qt(tt);
      return "string" === typeof jt ? jt : Dt(jt)
    }

    function Ct(tt) {
      const jt = qt(tt);
      return "string" === typeof jt ? jt : Dt({
        translationKey: "moderation:kicked",
        params: {
          reason: Dt(jt)
        }
      })
    }
  },
  10140: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      d: () => Kt,
      h: () => Dt
    });
    var dt = bt(1265);
    const qt = new WeakSet;

    function Kt(tt) {
      qt.add(tt)
    }
    class Wt {
      constructor(tt, jt) {
        this.joinSignal = tt, this.onWaiting = jt, this.deadline = null, this.waits = 0, qt.has(tt) && (this.deadline = performance.now())
      }
      async waitToAskAgain(tt) {
        if (this.joinSignal.aborted) return "left";
        const jt = function(tt, jt) {
            let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const dt = Math.min(Math.max(tt * 2 ** jt, 2e3), 15e3);
            return Math.round(dt * (.75 + .5 * bt()))
          }(tt, this.waits),
          bt = performance.now();
        return this.deadline ??= bt + 18e4, bt + jt > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
          function(tt, jt) {
            if (jt.aborted) return Promise.resolve(!1);
            return new Promise((bt => {
              const dt = () => {
                  clearTimeout(qt), bt(!1)
                },
                qt = setTimeout((() => {
                  jt.removeEventListener("abort", dt), bt(!0)
                }), tt);
              jt.addEventListener("abort", dt, {
                once: !0
              })
            }))
          }(jt, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.waits > 0 && this.onWaiting(!1)
      }
    }
    async function Dt(tt, jt, bt) {
      let qt = tt;
      for (;;) {
        if (!qt.result.isError()) return bt.placed(), qt;
        const tt = qt.result.asError(),
          {
            retryAfterMs: Kt,
            ...Wt
          } = tt.debugResult;
        if (void 0 === Kt) return qt;
        const Dt = await bt.waitToAskAgain(Kt);
        if ("left" === Dt) return null;
        if ("over" === Dt) {
          return {
            result: dt.b.errorWithCode(tt.message, tt.code, {
              ...Wt,
              serverWaitEnded: !0
            }),
            at: qt.at
          }
        }
        qt = await jt()
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);