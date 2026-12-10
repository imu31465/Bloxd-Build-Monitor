export const id = 200;
export const ids = [200];
export const modules = {
  11481: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => yt
    });
    var bf = If(1853),
      ef = If(22),
      Lf = If(6483),
      nf = If(77),
      Ef = If(1761);
    var af = If(2412),
      df = If(1845),
      sf = If(1641),
      Df = If(1379),
      zf = If(11486),
      uf = If(11489),
      Xf = If(11495),
      of = If(2802),
      Cf = If(723),
      wf = If(1303),
      Uf = If(1371),
      Jf = If(28),
      rf = If(1425),
      Tf = If(2142),
      Of = If(99),
      kf = If(799),
      Kf = If(2674),
      lf = If(1622),
      Bf = If(1748),
      Qf = If(5753),
      Yf = If(6263),
      Af = If(6113),
      Sf = If(6013),
      Vf = If(5534),
      jf = If(2819),
      Rf = If(111),
      Pf = If(11502),
      yf = If(120),
      mf = If(433),
      hf = If(743),
      vf = If(6041),
      Nf = If(429),
      Gf = If(1827),
      Zf = If(1645),
      xf = If(11508),
      Mf = If(5368),
      Wf = If(1474);

    function qf() {
      (0, nf.useEffect)((() => {
        Mf.e.skipPlayWait()
      }), [])
    }

    function gf(ff) {
      let {
        onApply: tf,
        onSkip: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return qf(), (0, Wf.jsx)(Zf.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Wf.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [bf("customTexturePack:downloadPrompt"), (0, Wf.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: bf("customTexturePack:authorWarning")
          }), (0, Wf.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: bf("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: tf
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: If
        }
      })
    }

    function pf(ff) {
      let {
        onRetry: tf,
        onSkip: If
      } = ff;
      return qf(), (0, Wf.jsx)(Zf.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: tf
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: If
        }
      })
    }
    async function Ff(ff, tf) {
      let If = !1;
      const bf = sf.NotificationProvider.showCustomPopup({
          body: tf => ff((() => {
            If = !0, tf()
          }), tf),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        ef = () => {
          bf.tearDownNotification()
        };
      return null === tf || void 0 === tf || tf.addEventListener("abort", ef, {
        once: !0
      }), await bf.getResult(), null === tf || void 0 === tf || tf.removeEventListener("abort", ef), If && !(null !== tf && void 0 !== tf && tf.aborted)
    }

    function Hf() {
      return Ff(((ff, tf) => (0, Wf.jsx)(gf, {
        onApply: ff,
        onSkip: tf
      })))
    }
    Hf.failed = (ff, tf) => {
      return (0, Gf.f)(tf) ? Promise.resolve(!1) : Ff(((ff, tf) => (0, Wf.jsx)(pf, {
        onRetry: ff,
        onSkip: tf
      })), If);
      var If
    };
    let ft = {
      wanted: !1
    };
    let tt = null;

    function It(ff) {
      ff.setGamePackConfirm(Hf), tt = ff
    }
    var bt = If(1189),
      et = If(6032),
      Lt = If(6001),
      nt = If(2227),
      Et = If(11514),
      dt = If(2200),
      ct = If(11520),
      st = If(2744),
      Dt = If(11526),
      zt = If(5808);
    class ut extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Xt = If(6554),
      ot = If(11533),
      Ct = If(1490),
      wt = If(2134),
      Ut = If(11541),
      Jt = If(1144),
      rt = If(11550),
      Tt = If(1820),
      Ot = If(1167),
      kt = If(3049),
      Kt = If(944);

    function lt() {
      !(0, Kt.j)("portrait_fov_v1") && (0, Ot.i)() && ((0, Kt.q)("portrait_fov_v1"), (0, kt.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Tt.flushClientAnalyticsEvents)())
    }
    var Bt = If(1128);

    function Qt(ff, tf, If) {
      let bf = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Pf.i)();
      const ef = (0, Pf.e)((0, Rf.b)(ff, tf), bf);
      return void 0 === If ? ef : (0, Rf.o)(ef, If)
    }

    function Yt() {
      af.gameBridge.send("setLookSensitivity", (0, rt.e)())
    }
    const At = 45e3;

    function St(ff) {
      return of.e.setupDiscordLobby(ff, "classic").then((() => ({
        next: "matchmake",
        discordContext: ff
      }))).catch((ff => (console.error("Failed to setup discord lobby", ff), {
        next: "back"
      })))
    }

    function Vt(ff) {
      switch (ff.next) {
        case "joinWithContext":
          return St(ff.discordContext);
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

    function jt(ff) {
      if (null === ff || void 0 === ff || !ff.isError()) return !1;
      const tf = ff.asError();
      return tf.code === Cf.o.REQUEST_TO_MATCHMAKING && !(0, wt.b)(tf.debugResult.error)
    }

    function Rt(ff) {
      return !0 === (null === ff || void 0 === ff ? void 0 : ff.isError()) && !0 === ff.asError().debugResult.serverWaitEnded
    }
    async function Pt(ff, tf, If, bf) {
      const nf = (0, Xt.M)(tf);
      async function Ef(ff, tf, If, Ef) {
        if (Ef.aborted) return null;
        null === ef.c.get("gameEntrySource") && (0, ef.j)("directPlayUrl"), (0, xf.loadWasmPlay)().catch((() => {})), ef.c.set({
          gameState: "findingLobby"
        }), Jf.f.Os("loadingScreenState", "loadingPage:findingLobby");
        const df = await wf.userContextManager.getCurrentUserContext();
        df.playerHasRank("admin") || af.gameBridge.send("setRequestedReview", null), af.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: tf,
          discordContext: ff instanceof mf.e ? ff.getSerialisableParams() : null
        });
        const sf = Mf.e.playInputAt();
        (0, nt.f)(null !== sf && void 0 !== sf ? sf : performance.now()), bf.fromTap = null !== sf, bf.mark("phase_join_started");
        const Df = await async function(ff, tf, If, bf, ef, nf, Ef) {
          try {
            await (0, Bt.j)(Lf.reqLibsLoadedPromise, At, "Required libraries timed out")
          } catch (af) {
            const ff = af instanceof Bt.e ? `Required libraries still loading after ${At/1e3} s: ${(0,Lf.requiredLibsPending)().join(", ")}` : af.toString();
            return rf.b.errorWithCode(ff, Cf.o.LOAD_REQUIRED_LIBS, {
              error: af,
              severity: "medium"
            })
          }
          return Jf.f.Os("matchmakeAndPlayStepCompleted", {
            step: Cf.o.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Ef.mark("phase_libs"), (0, Lf.matchmakeAndPlayMaybeUnloaded)(ff, tf, If, bf, ef, nf, Ef)
        }(ff, tf, If, df, Ef, nf, bf), zf = Df.isError() ? Df.asError() : null;
        if (Ef.aborted) return zf && (0, ct.h)(Df), af.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== zf && void 0 !== zf && zf.debugResult.Ht) return console.log("Join cancelled:", zf.message), null;
        if (zf) return Df;
        const {
          gameNameWithVariation: uf,
          lobbyName: Xf
        } = Df.getValue();
        return Yt(), (0, Ct.R)().setGameViewShown(!0), df.recordJoin(uf, Xf), (0, vf.e)(uf), (0, lf.P)(), Df
      }
      return nf && (0, ef.j)("updateRejoin"), (0, st.k)((async ef => {
        bf.mark("phase_prepared");
        const Lf = Uf.m.waitOnCheckFromPlay();
        try {
          var df;
          let bf = ff,
            Lf = await Ef(bf, tf, If, ef);
          for (let ff = 0; nf && ff < Xt.m; ff++) {
            if (Rt(Lf)) {
              if ("string" !== typeof bf || !(0, Nf.w)(bf)) break;
              ff = Xt.m - 1, (0, ot.j)(ef)
            }
            if (!jt(Lf) || !await (0, Xt.N)((0, Xt.s)(ff), ef)) break;
            bf = (0, Xt.w)(bf, ff + 1, "string" === typeof bf && (0, Nf.w)(bf)), Lf = await Ef(bf, tf, If, ef)
          }
          return null !== (df = Lf) && void 0 !== df && df.isError() && (0, ct.h)(Lf), Lf
        } catch (sf) {
          if ((0, dt.reportClientError)("matchmake_failed", sf, "unexpected"), af.gameBridge.send("leaveGame", {
              reloadPath: ef.aborted ? null : "/"
            }), ef.aborted) return null;
          throw sf
        } finally {
          Lf()
        }
      }), (async ff => {
        var If;
        if (nf) return;
        const bf = (0, lf.G)();
        null !== bf && (await bf, ff.aborted) || (null !== (If = yf.e[tf]) && void 0 !== If && If.playAdBeforeMatchmaking ? (Mf.e.skipPlayWait(), await new Promise((ff => {
          (0, lf.bb)((() => {
            ff(!0)
          }), "video_start")
        }))) : (0, lf.bb)((() => {}), "video_start"))
      }))
    }

    function yt() {
      const {
        t: ff
      } = (0, Df.B)(), tf = (0, df.useNavigatePreserveSearch)(), If = (0, bf.p)(), of = (0, bf.x)(), Uf = (0, nf.useRef)({
        t: ff,
        navigate: tf
      });
      Uf.current = {
        t: ff,
        navigate: tf
      };
      const Rf = (0, nf.useRef)("");
      Rf.current = If.pathname + If.search;
      const {
        gameState: mf,
        clientEscMenuOptions: vf
      } = (0, ef.m)(["gameState", "clientEscMenuOptions"]), Gf = (0, nf.useRef)(null), Zf = (0, nf.useRef)(!1), qf = (0, nf.useRef)(!1), [gf, pf] = (0, nf.useState)(0);
      (0, Ef.e)(Ct.c, (() => {
        qf.current = !0, pf((ff => ff + 1))
      })), (0, nf.useEffect)((() => () => {
        Jf.f.Os("leftPlayPage")
      }), []), (0, st.l)(), (0, st.o)(), (0, nf.useEffect)((() => {
        let ff = !0;
        return (0, xf.loadWasmPlay)().then((tf => {
          ff && It(tf)
        })).catch((() => {})), () => {
          var tf;
          ff = !1, ft.wanted = !1, null === (tf = tt) || void 0 === tf || tf.setGamePackConfirm(null), tt = null
        }
      }), []), (0, nf.useEffect)((() => {
        var ff, tf, bf, nf;
        const Ef = qf.current;
        qf.current = !1;
        const {
          t: Df,
          navigate: Bf
        } = Uf.current, Qf = (0, bt.g)(of, If.search);
        if (of.lobbyName && !new URLSearchParams(If.search).has("lobby")) return void Bf(Qt(Qf.gameNameWithVariation, Qf.lobbyName, Qf.review), {
          replace: !0
        });
        let mf = Promise.resolve({
          next: "matchmake"
        });
        const vf = (0, bt.c)(If.pathname, Qf.lobbyName, ef.c.get("discordContext"));
        if (If.pathname === bt.b) {
          if (null === vf) return void Bf("/")
        } else if (!Qf.gameNameWithVariation || !(0, Nf.v)(Qf.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Qf.gameNameWithVariation}`), void Bf(-1);
        const gf = Gf.current;
        if (!Ef && null !== gf && Qf.gameNameWithVariation === gf.gameNameWithVariation && Qf.lobbyName === gf.lobbyName) return;
        if (af.gameBridge.latest("connectedGame").replay) return void(0, st.i)(null);
        if ("releaseCountdown" === (null === (ff = (0, jf.i)(Qf.gameNameWithVariation)) || void 0 === ff ? void 0 : ff.type)) return console.error(`Game hasn't been released yet: ${Qf.gameNameWithVariation}`), void Bf(-1);
        null !== vf ? mf = St(vf) : (0, kf.isDiscordClient)() && (0, bt.d)(Qf.lobbyName) && (mf = (0, bt.f)(Qf.lobbyName, {
          getActivitySdk: () => lf.bloxdSdkManager.discordActivity(),
          getUserContext: () => wf.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: et.d
        }).then(Vt, (() => ({
          next: "matchmake"
        }))));
        const pf = Zf.current;
        Zf.current = !1, (0, lf.K)(), af.gameBridge.send("setRequestedReview", null !== (tf = Qf.review) && void 0 !== tf ? tf : null), ef.c.set({
          gameState: "loadingScreen"
        });
        const Ff = function() {
            ft.wanted = !1;
            const ff = {
              wanted: !0
            };
            return ft = ff, () => ff.wanted
          }(),
          Hf = new Et.d,
          tt = Qf.gameNameWithVariation,
          dt = void 0 !== tt && (0, hf.l)(tt);
        let ct = Promise.resolve();
        if (tt) {
          const ff = Promise.all([(0, xf.loadWasmPlay)(), wf.userContextManager.getCurrentUserContext()]).then((ff => {
            let [tf, If] = ff;
            if (Hf.mark("phase_pack_begin"), Ff()) return (0, Ut.k)(), It(tf), tf.packForGame(tt, If, Ff)
          })).catch((ff => {
            console.error("Failed to check for custom texture pack", ff)
          })).then((() => {
            Hf.mark("phase_pack")
          }));
          ct = ff;
          const tf = dt ? ff : (0, xf.loadWasmPlay)().catch((() => {})),
            If = mf;
          mf = tf.then((() => If))
        }(0, Ut.l)(ct);
        const Xt = {
          game: Qf.gameNameWithVariation,
          custom: dt,
          lobbyName: null !== (bf = Qf.lobbyName) && void 0 !== bf ? bf : null,
          direct: null !== Qf.directJoinVmUrl && void 0 !== Qf.directJoinVmUrl,
          discord: null !== vf || (0, bt.d)(Qf.lobbyName),
          adBeforeMatchmaking: void 0 !== tt && !0 === (null === (nf = yf.e[tt]) || void 0 === nf ? void 0 : nf.playAdBeforeMatchmaking),
          afterAnother: null !== Gf.current || (0, st.e)()
        };
        (0, Dt.g)(null), (0, zt.d)();
        const ot = void 0 === (Ct = Xt).game || Ct.custom || Ct.direct || Ct.discord || Ct.adBeforeMatchmaking || Ct.afterAnother ? null : () => {
          (0, nt.d)(function() {
            var ff;
            return null !== (ff = Mf.e.playInputAt()) && void 0 !== ff ? ff : performance.now()
          }()),
          function(ff, tf, If, bf) {
            const ef = (0, Dt.f)();
            Lf.matchmakingLibrariesPromise.then((ff => {
              ff.loadGameAheadOfCode(tf, bf)
            })).catch((() => {})), (0, Dt.g)({
              key: (0, Dt.c)(ff, tf),
              settled: Promise.all([Lf.matchmakingLibrariesPromise, wf.userContextManager.getCurrentUserContext()]).then((bf => {
                let [Lf, nf] = bf;
                if ((0, Dt.f)() !== ef) throw new ut;
                return If.mark("phase_ahead_sent"), Lf.matchmakeForAhead(ff, tf, nf).then((ff => (If.markAnswer("ahead", ff), ff)))
              })).catch((ff => ({
                result: ff instanceof ut ? rf.b.errorWithCode(ff.message, Cf.o.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Ht: !0
                }) : rf.b.errorWithCode(String(ff), Cf.o.REQUEST_TO_MATCHMAKING, {
                  error: ff,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Xt.lobbyName, Xt.game, Hf, kt)
        };
        var Ct;
        const Jt = null !== Gf.current;
        Gf.current = null, (0, st.i)(null);
        const rt = () => {
          pf || af.gameBridge.latest("connectedGame").review ? (0, df.navigateToHomePage)() : (Zf.current = Jt, Bf(-1))
        };
        let Tt = !1;
        const Ot = If.pathname + If.search,
          kt = () => !Tt && Rf.current === Ot;
        return (0, Dt.b)(mf, ot, (ff => {
          let {
            next: tf,
            discordContext: If
          } = ff;
          kt() && (Hf.mark("phase_gate"), "matchmake" === tf ? Pt(null !== If && void 0 !== If ? If : Qf.lobbyName, If ? "classic" : Qf.gameNameWithVariation, Qf.directJoinVmUrl, Hf).then((ff => {
            if (null !== ff && kt())
              if (ff.isError()) {
                var tf, If;
                const bf = ff.asError(),
                  Lf = null !== (tf = bf.debugResult.severity) && void 0 !== tf ? tf : "high";
                if (Jf.f.Os("joinFailed", {
                    step: null !== (If = bf.code) && void 0 !== If ? If : null,
                    severity: Lf
                  }), (0, wt.b)(bf.debugResult.error)) return void wt.e.reload();
                if (bf.code === Cf.o.SHADER_PACK) return void(0, Lt.d)(bf.message, Bf);
                const nf = ef.c.get("gameEntrySource"),
                  Ef = (0, Pf.i)(),
                  df = bf.code === Cf.o.INITIALISE_WEBGL ? (0, Af.c)() : null,
                  {
                    error: of
                  } = bf.debugResult;
                let wf;
                if ((0, Xf.d)(Df, bf)) wf = Promise.resolve(!1);
                else if (null !== df) wf = (0, Af.h)(df);
                else if (of instanceof Vf.j) wf = (0, Sf.f)(of);
                else {
                  let ff;
                  switch (Lf) {
                    case "low":
                      ff = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ff = "face-worried";
                      break;
                    case "high":
                      ff = "face-dizzy"
                  }
                  const tf = of instanceof Bt.e;
                  let If = (0, zf.f)(bf.message);
                  tf ? If = Df("general:gameFilesStalled") : bf.debugResult.gameServerUnreachable ? If = Df((0, Of.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, uf.d)(bf.debugResult.joinFailure) && (If = Df((0, uf.g)()));
                  wf = sf.NotificationProvider.showPromptPopup({
                    icon: ff,
                    title: Cf.M[bf.code],
                    subtitle: (0, Wf.jsxs)(Wf.Fragment, {
                      children: [If, of instanceof Error && !tf && (0, Wf.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Wf.jsx)(Yf.c, {
                          errorString: of.stack
                        })
                      })]
                    }),
                    confirmText: Df("general:tryAgain"),
                    cancelText: Df("general:cancel")
                  }).getResult().then((ff => !0 === ff))
                }
                wf.then((ff => {
                  if (ff) {
                    (0, ef.j)(nf);
                    const ff = Qt(Qf.gameNameWithVariation, Qf.lobbyName, Qf.review, Ef);
                    "low" === Lf ? Bf(ff) : (0, Tf.reloadBloxd)(ff)
                  }
                })), af.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), rt()
              } else {
                const {
                  gameNameWithVariation: tf,
                  lobbyName: If
                } = ff.getValue();
                Gf.current = {
                  gameNameWithVariation: tf,
                  lobbyName: If
                };
                const bf = Qt(tf, If, Qf.review);
                Bf(bf, {
                  replace: !0
                })
              }
          })).catch((ff => {
            if (!kt()) return;
            Jf.f.Os("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const tf = (0, Pf.i)();
            sf.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Wf.jsxs)(Wf.Fragment, {
                children: [Df("homePage:pleaseCopyError"), (0, Wf.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Wf.jsx)(Yf.c, {
                    errorString: ff.stack
                  })
                })]
              }),
              confirmText: Df("general:tryAgain"),
              cancelText: Df("general:cancel")
            }).getResult().then((ff => {
              !0 === ff && (0, Tf.reloadBloxd)(Qt(Qf.gameNameWithVariation, Qf.lobbyName, Qf.review, tf))
            })), rt()
          })) : "discordLogin" === tf ? ((0, Kf.e)(), (0, df.navigateToHomePage)()) : Bf(-1))
        }), kt), () => {
          Tt = !0
        }
      }), [of, If.search, If.pathname, gf]), (0, nf.useEffect)((() => {
        const ff = "inGame" === mf && (0, Qf.j)();
        vf.disableFullscreen && (0, Bf.h)() ? (0, Bf.k)() : vf.disableFullscreen || !(0, Bf.j)() || ff || (0, Bf.p)({
          automatic: !0
        })
      }), [mf, vf]), (0, nf.useEffect)((() => {
        "inGame" === mf && Yt()
      }), [mf, vf]), (0, nf.useEffect)((() => {
        if ("inGame" !== mf) return;
        const ff = (0, Jt.o)(Yt),
          tf = (0, Jf.g)("appManagerUpdated|isTouchScreen", Yt),
          If = ((0, Jt.k)() && lt(), (0, Jt.o)((ff => {
            ff && lt()
          })));
        return () => {
          ff(), tf(), If()
        }
      }), [mf]), (0, nf.useEffect)((() => {
        "inGame" !== mf && ef.c.set({
          openInGameMenuName: null
        })
      }), [mf]);
      const Ff = function(ff) {
        const tf = (0, ef.f)(ff),
          [If, bf] = (0, nf.useState)(0),
          [Lf, af] = (0, nf.useState)(!1);
        (0, Ef.e)("gameJoined", (() => {
          (0, ef.f)(ef.c.get("gameState")) && (bf((ff => ff + 1)), af(!0))
        })), (0, nf.useEffect)((() => {
          tf || af(!1)
        }), [tf]);
        const df = "inGame" === ff;
        return {
          mounted: df || tf && Lf,
          shown: df,
          key: If
        }
      }(mf);
      return (0, Wf.jsx)(Wf.Fragment, {
        children: Ff.mounted && (0, Wf.jsx)(Lf.InGameUi, {
          shown: Ff.shown
        }, Ff.key)
      })
    }
  },
  11495: (ff, tf, If) => {
    If.d(tf, {
      d: () => Cf,
      h: () => wf
    });
    var bf = If(723),
      ef = If(876),
      Lf = If(743),
      nf = If(1273),
      Ef = If(429),
      af = If(2412),
      df = If(2819),
      sf = If(1827),
      Df = If(1641),
      zf = If(1303),
      uf = If(11489),
      Xf = If(1845),
      of = If(1873);

    function Cf(ff, tf) {
      const If = !0 === tf.debugResult.gameRefused,
        Lf = If || tf.code === bf.o.REQUEST_TO_MATCHMAKING ? (0, uf.h)(tf.message) : null;
      if (null !== Lf) return Tf(ff, ff((0, uf.p)(Lf)), ff(uf.l[Lf])), !0;
      if (If) return async function(ff) {
        const {
          gameNameWithVariation: tf,
          lobbyName: If,
          shownLobbyName: bf
        } = af.gameBridge.latest("connectedGame"), ef = "classic" === tf && (0, Ef.t)(If) ? bf : await (0, df.h)(ff, tf, If);
        return "" !== ef ? ff("general:cantJoinGame", {
          game: ef
        }) : ff("general:cantJoinThisGame")
      }(ff).then((If => {
        Tf(ff, If, tf.message)
      })), !0;
      const {
        joinFailure: nf
      } = tf.debugResult, sf = "refused" === (null === nf || void 0 === nf ? void 0 : nf.at) ? nf.code : null;
      return sf === ef.c.reviewLobbyEmpty.code ? (Tf(ff, ff("general:cantJoinThisGame"), ef.c.reviewLobbyEmpty.text), !0) : sf === ef.c.schematicNotPublished.code ? (async function(ff, tf) {
        const If = Uf(),
          bf = await rf(If);
        if (null === bf || bf.gamePublished || !await async function(ff) {
            const tf = await zf.userContextManager.getCurrentUserContext();
            return !tf.playerHasRank("developer") || tf.getPlayerName() === ff.owner.name
          }(bf)) return void Tf(ff, ff("general:cantJoinThisGame"), tf);
        await Jf(ff, "rocket-launch", ff("studio:gameNotPublishedTitle", {
          game: bf.name
        }), ff("studio:publishInStudio"), If)
      }(ff, tf.message), !0) : (sf === ef.c.schematicBanned.code || sf === ef.c.customGameTakenDown.code) && (rf(Uf()).then((tf => {
        wf(ff, tf)
      })), !0)
    }

    function wf(ff, tf) {
      !0 !== (null === tf || void 0 === tf ? void 0 : tf.takenDown) ? Tf(ff, ff("general:cantJoinThisGame"), ef.c.customGameTakenDown.text) : Jf(ff, "lock", ff("studio:gameTakenDownTitle", {
        game: tf.name
      }), ff("studio:viewInStudio"), tf.schematicId)
    }

    function Uf() {
      return (0, Lf.s)(af.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Jf(ff, tf, If, bf, ef) {
      !0 === await Df.NotificationProvider.showPromptPopup({
        icon: tf,
        title: If,
        confirmText: bf,
        cancelText: ff("general:cancel")
      }).getResult() && (0, Xf.navigatePreserveSearch)((0, of.t)((0, nf.e)(ef), "manage"))
    }
    async function rf(ff) {
      try {
        return await sf.d.getGame(await zf.userContextManager.getCurrentUserContext(), ff, !0)
      } catch (tf) {
        return (0, sf.f)(tf) || console.error(`Failed to get game ${ff}`, tf), null
      }
    }

    function Tf(ff, tf, If) {
      Df.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: tf,
        subtitle: If,
        confirmText: ff("general:ok"),
        cancelText: ""
      })
    }
  },
  11502: (ff, tf, If) => {
    If.d(tf, {
      b: () => of,
      e: () => Xf,
      i: () => uf,
      k: () => zf
    });
    const bf = {
      reason: "matchNotKept"
    };
    const ef = "replays/m/",
      Lf = "A-Za-z0-9_",
      nf = new RegExp(`^${ef.replace(/\//g,"\\/")}\\d{8}\\/[${Lf}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Ef = If(723),
      af = If(1827),
      df = If(109),
      sf = If(1303),
      Df = If(11505);

    function zf() {
      const ff = df.currentUrl.getSearchParam(df.MATCH_REPLAY_PARAM);
      return null === ff ? null : (df.currentUrl.removeSearchParam(df.MATCH_REPLAY_PARAM), function(ff) {
        return "string" === typeof ff && nf.test(ff)
      }(ff) ? ff : null)
    }

    function uf() {
      return df.currentUrl.getSearchParam(df.MATCH_REPLAY_PARAM)
    }

    function Xf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uf();
      if (null === tf) return ff;
      const If = new URL(ff, window.location.origin);
      return If.searchParams.set(df.MATCH_REPLAY_PARAM, tf), If.pathname + If.search + If.hash
    }
    async function of(ff) {
      (0, Df.j)(Df.c.matchDownloading);
      try {
        return {
          bytes: await af.d.getMatchReplay(await sf.userContextManager.getCurrentUserContext(), ff),
          source: {
            fileName: ff.slice(ff.lastIndexOf("/") + 1)
          }
        }
      } catch (If) {
        const ff = If instanceof Ef.d && 435 === If.httpCode && ("object" === typeof(tf = If.responseBody) && null !== tf && tf.reason === bf.reason) ? Df.c.matchNotKept : Df.c.matchDownloadFailed;
        throw new Error(ff.text, {
          cause: If
        })
      } finally {
        (0, Df.g)(Df.c.matchDownloading)
      }
      var tf
    }
  },
  11505: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      g: () => df,
      j: () => sf,
      m: () => af
    });
    var bf = If(28);
    const ef = 1500,
      Lf = 1e3,
      nf = {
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
      Ef = new Set(Object.values(nf).filter((ff => "Error" === ff.type)).map((ff => ff.text)));

    function af(ff) {
      return ff instanceof Error && Ef.has(ff.message) ? ff.message : void 0
    }

    function df(ff) {
      bf.f.Os("hideBottomMessage", ff.text)
    }

    function sf(ff) {
      var tf;
      const If = null !== (tf = ff.timeoutMs) && void 0 !== tf ? tf : "Error" === ff.type ? ef : Lf;
      bf.f.Os("showBottomMessage", {
        message: ff.text,
        timeoutLength: If,
        type: ff.type
      })
    }
  },
  11541: (ff, tf, If) => {
    If.d(tf, {
      e: () => af,
      i: () => nf,
      k: () => Ef,
      l: () => Lf
    });
    let bf = Promise.resolve(),
      ef = !1;

    function Lf(ff) {
      bf = ff, ef = !1;
      const tf = () => {
        bf === ff && (ef = !1)
      };
      ff.then(tf, tf)
    }

    function nf() {
      return bf
    }

    function Ef() {
      ef = !0
    }

    function af() {
      return ef
    }
  },
  11489: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf,
      d: () => af,
      f: () => nf,
      g: () => sf,
      h: () => Df,
      l: () => uf,
      p: () => zf
    });
    var bf = If(876),
      ef = If(6368);

    function Lf(ff) {
      return nf(ff) === bf.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function nf(ff) {
      return "object" === typeof ff && null !== ff ? ff.code : void 0
    }
    const Ef = new Set([bf.c.failedConnectionArgs.code, bf.c.failedConnectionArgs2.code, bf.c.failedConnectionArgs4.code, bf.c.failedConnectionArgs5.code]);

    function af(ff) {
      return "refused" === (null === ff || void 0 === ff ? void 0 : ff.at) && Ef.has(ff.code)
    }
    let df = 0;

    function sf() {
      return df++, 1 === df ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Df(ff) {
      var tf;
      return null !== (tf = Object.keys(ef.b).find((tf => ef.b[tf] === ff))) && void 0 !== tf ? tf : null
    }

    function zf(ff) {
      return "notWhitelisted" === ff ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const uf = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11550: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf
    });
    var bf = If(22),
      ef = If(1144),
      Lf = If(99);

    function nf() {
      const ff = bf.c.get("clientEscMenuOptions");
      return bf.c.get("isTouchScreen") || (0, Lf.isMobile)() ? (0, ef.m)(ff) : ff.mouseSensitivity
    }
  },
  11486: (ff, tf, If) => {
    If.d(tf, {
      e: () => df,
      f: () => af
    });
    var bf = If(452);

    function ef(ff) {
      if (!ff.startsWith("{")) return ff;
      let tf;
      try {
        tf = JSON.parse(ff)
      } catch {
        return ff
      }
      return function(ff) {
        if (null === (0, bf.Sd)(ff)) return !1;
        const {
          params: tf
        } = ff;
        return void 0 === tf || "object" === typeof tf && null !== tf && Object.values(tf).every((ff => "string" === typeof ff))
      }(tf) ? tf : ff
    }
    var Lf = If(1379),
      nf = If(1431);

    function Ef(ff) {
      return (0, Lf.w)(nf.f.get().getCurrentLanguageCode(), ff.translationKey, ff.params)
    }

    function af(ff) {
      const tf = ef(ff);
      return "string" === typeof tf ? tf : Ef(tf)
    }

    function df(ff) {
      const tf = ef(ff);
      return "string" === typeof tf ? tf : Ef({
        translationKey: "moderation:kicked",
        params: {
          reason: Ef(tf)
        }
      })
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);