export const id = 126;
export const ids = [126, 185];
export const modules = {
  10324: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => uQ
    });
    var Ts = fs(1685),
      ws = fs(20),
      Ds = fs(5744),
      Ks = fs(53),
      ls = fs(1600);
    var Fs = fs(2147),
      vs = fs(1672),
      Us = fs(1521),
      Hs = fs(1260),
      as = fs(10333),
      Bs = fs(10342),
      Os = fs(5632),
      As = fs(155),
      Ms = fs(1192),
      ys = fs(28),
      es = fs(1324),
      ns = fs(1921),
      Ns = fs(101),
      cs = fs(1452),
      Gs = fs(1588),
      Cs = fs(4931),
      ks = fs(5580),
      hs = fs(5362),
      Zs = fs(5294),
      Ls = fs(4701),
      ds = fs(3403),
      ts = fs(1481),
      rs = fs(10352),
      us = fs(869),
      Is = fs(1310),
      ps = fs(1132),
      xs = fs(5314),
      qs = fs(1303),
      ms = fs(4750),
      is = fs(4600),
      Vs = fs(1524),
      Es = fs(1491),
      zs = fs(6116),
      Ys = fs(10368),
      gs = fs(4269),
      bs = fs(1357);

    function Ws(ss) {
      let {
        onApply: Qs,
        onSkip: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)();
      return (0, Ks.useEffect)((() => {
        gs.e.skipPlayWait()
      }), []), (0, bs.jsx)(Vs.h, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, bs.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Ts("customTexturePack:downloadPrompt"), (0, bs.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Ts("customTexturePack:authorWarning")
          }), (0, bs.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Ts("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Qs
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: fs
        }
      })
    }
    async function Xs() {
      let ss = !1;
      const Qs = Us.NotificationProvider.showCustomPopup({
        body: Qs => (0, bs.jsx)(Ws, {
          onApply: () => {
            ss = !0, Qs()
          },
          onSkip: Qs
        }),
        disableExitButton: !0,
        disablePressBackgroundToClose: !0
      });
      return await Qs.getResult(), ss
    }
    let Rs = {
      wanted: !1
    };
    let Ps = null;

    function os(ss) {
      ss.setGamePackConfirm(Xs), Ps = ss
    }
    var Ss = fs(5023),
      sQ = fs(1653),
      QQ = fs(34),
      fQ = fs(4712);

    function TQ(ss) {
      let {
        schematicId: Qs,
        texturePackKey: fs,
        onClose: Ts
      } = ss;
      const [ws, Ds] = (0, Ks.useState)("prompt"), [ls, Fs] = (0, Ks.useState)(null), vs = (0, Ss.b)();

      function Us() {
        Ts()
      }
      return "prompt" === ws ? (0, bs.jsx)(Ws, {
        onApply: async function() {
          Ds("downloading");
          try {
            const ss = await async function(ss, Qs) {
              const fs = await (0, zs.c)(Qs);
              if (fs) return {
                pack: fs,
                key: Qs
              };
              const Ts = await Ms.userContextManager.getCurrentUserContext(),
                ws = (await sQ.c.getGame(Ts, ss, !0)).customTexturePackKey;
              if (!ws) return null;
              const Ds = await (0, zs.c)(ws);
              if (!Ds) throw new Error("The texture pack could not be found");
              return {
                pack: Ds,
                key: ws
              }
            }(Qs, fs);
            if (!vs.current) return;
            if (!ss) return void Ts();
            if ((0, ms.k)(ss.pack)) return void Ds("refused");
            const ws = is.d.toJson(),
              Ks = is.d.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (is.d.setFromJson(ss.pack, "customGame"), await is.d.saveTemporaryTexturePack(ss.key), vs.current) return void(0, ns.reloadBloxd)();
            is.d.setFromJson(ws, Ks), await (0, fQ.r)(QQ.g)
          } catch (ss) {
            Fs(ss instanceof Error ? ss.message : String(ss)), Ds("error")
          }
        },
        onSkip: Us
      }) : "downloading" === ws ? (0, bs.jsx)(Vs.h, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, bs.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, bs.jsx)(Es.c, {
            showFace: !0
          })
        })
      }) : "error" === ws ? (0, bs.jsx)(Vs.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: ls,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Us
        }
      }) : "refused" === ws ? (0, bs.jsx)(Vs.h, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Us
        }
      }) : null
    }
    var wQ = fs(10373),
      DQ = fs(5284),
      KQ = fs(1982),
      lQ = fs(10371),
      FQ = fs(1949),
      vQ = fs(10380),
      UQ = fs(2364),
      HQ = fs(10383),
      aQ = fs(5008);
    class BQ extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var OQ = fs(5785),
      AQ = fs(10386),
      MQ = fs(1380),
      yQ = fs(1914),
      eQ = fs(676),
      nQ = fs(10391),
      NQ = fs(795),
      cQ = fs(1650),
      GQ = fs(815),
      jQ = fs(2406),
      CQ = fs(272);

    function kQ() {
      !(0, CQ.i)("portrait_fov_v1") && (0, GQ.f)() && ((0, CQ.n)("portrait_fov_v1"), (0, jQ.e)("portrait_fov_v1", "portrait_fov.start"), (0, cQ.flushClientAnalyticsEvents)())
    }
    var hQ = fs(1814);

    function ZQ(ss, Qs) {
      let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, rs.h)();
      return (0, rs.f)((0, ts.e)(ss, Qs), fs)
    }

    function LQ() {
      const ss = ws.d.get("clientEscMenuOptions");
      Fs.gameBridge.send("setLookSensitivity", ws.d.get("isTouchScreen") ? (0, NQ.D)(ss) : ss.mouseSensitivity)
    }
    const dQ = 45e3;

    function tQ(ss) {
      if (null === ss || void 0 === ss || !ss.isError()) return !1;
      const Qs = ss.asError();
      return Qs.code === As.h.REQUEST_TO_MATCHMAKING && !(0, yQ.c)(Qs.debugResult.error)
    }

    function JQ(ss) {
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isError()) && !0 === ss.asError().debugResult.serverWaitEnded
    }
    async function rQ(ss, Qs, fs, Ts) {
      const Ks = (0, OQ.G)(Qs);
      async function ls(ss, Qs, fs, ls) {
        if (ls.aborted) return null;
        null === ws.d.get("gameEntrySource") && (0, ws.l)("directPlayUrl"), eQ.G && (0, Ys.loadWasmPlay)().catch((() => {})), ws.d.set({
          gameState: "findingLobby"
        }), ys.k.oU("loadingScreenState", "loadingPage:findingLobby");
        const vs = await Ms.userContextManager.getCurrentUserContext();
        Fs.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Qs,
          discordContext: ss instanceof Is.e ? ss.getSerialisableParams() : null
        });
        const Us = gs.e.playInputAt();
        (0, KQ.g)(null !== Us && void 0 !== Us ? Us : performance.now()), Ts.fromTap = null !== Us, Ts.mark("phase_join_started");
        const Hs = await async function(ss, Qs, fs, Ts, ws, Ks, ls) {
          try {
            await (0, hQ.l)(Ds.reqLibsLoadedPromise, dQ, "Required libraries timed out")
          } catch (Fs) {
            const ss = Fs instanceof hQ.h ? `Required libraries still loading after ${dQ/1e3} s: ${(0,Ds.requiredLibsPending)().join(", ")}` : Fs.toString();
            return es.d.errorWithCode(ss, As.h.LOAD_REQUIRED_LIBS, {
              error: Fs,
              severity: "medium"
            })
          }
          return ys.k.oU("matchmakeAndPlayStepCompleted", {
            step: As.h.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), ls.mark("phase_libs"), (0, Ds.matchmakeAndPlayMaybeUnloaded)(ss, Qs, fs, Ts, ws, Ks, ls)
        }(ss, Qs, fs, vs, ls, Ks, Ts), as = Hs.isError() ? Hs.asError() : null;
        if (ls.aborted) return as && (0, vQ.f)(Hs), Fs.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== as && void 0 !== as && as.debugResult.wQ) return console.log("Join cancelled:", as.message), null;
        if (as) return Hs;
        const {
          gameNameWithVariation: Bs,
          lobbyName: Os
        } = Hs.getValue();
        return LQ(), (0, MQ.V)().setGameViewShown(!0), vs.recordJoin(Bs, Os), (0, xs.g)(Bs), (0, cs.M)(), Hs
      }
      return Ks && (0, ws.l)("updateRejoin"), (0, UQ.k)((async ws => {
        Ts.mark("phase_prepared");
        try {
          var Ds;
          let Ts = ss,
            Fs = await ls(Ts, Qs, fs, ws);
          for (let ss = 0; Ks && ss < OQ.l; ss++) {
            if (JQ(Fs)) {
              if ("string" !== typeof Ts || !(0, qs.P)(Ts)) break;
              ss = OQ.l - 1, (0, AQ.g)(ws)
            }
            if (!tQ(Fs) || !await (0, OQ.K)((0, OQ.p)(ss), ws)) break;
            Ts = (0, OQ.t)(Ts, ss + 1, "string" === typeof Ts && (0, qs.P)(Ts)), Fs = await ls(Ts, Qs, fs, ws)
          }
          return null !== (Ds = Fs) && void 0 !== Ds && Ds.isError() && (0, vQ.f)(Fs), Fs
        } catch (vs) {
          if ((0, FQ.reportClientError)("matchmake_failed", vs, "unexpected"), Fs.gameBridge.send("leaveGame", {
              reloadPath: ws.aborted ? null : "/"
            }), ws.aborted) return null;
          throw vs
        }
      }), (async ss => {
        var fs;
        if (Ks) return;
        const Ts = (0, cs.E)();
        null !== Ts && (await Ts, ss.aborted) || (null !== (fs = us.b[Qs]) && void 0 !== fs && fs.playAdBeforeMatchmaking ? (gs.e.skipPlayWait(), await new Promise((ss => {
          (0, cs.bb)((() => {
            ss(!0)
          }), "video_start")
        }))) : (0, cs.bb)((() => {}), "video_start"))
      }))
    }

    function uQ() {
      const {
        t: ss
      } = (0, Hs.D)(), Qs = (0, vs.useNavigatePreserveSearch)(), fs = (0, Ts.s)(), ts = (0, Ts.B)(), Is = (0, Ks.useRef)({
        t: ss,
        navigate: Qs
      });
      Is.current = {
        t: ss,
        navigate: Qs
      };
      const xs = (0, Ks.useRef)("");
      xs.current = fs.pathname + fs.search;
      const {
        gameState: ms,
        clientEscMenuOptions: Vs
      } = (0, ws.o)(["gameState", "clientEscMenuOptions"]), Es = (0, Ks.useRef)(null), zs = (0, Ks.useRef)(!1), Ws = (0, Ks.useRef)(!1), [Xs, Ss] = (0, Ks.useState)(0);
      var QQ;
      (0, ls.f)(MQ.d, (() => {
        Ws.current = !0, Ss((ss => ss + 1))
      })), (0, Ks.useEffect)((() => () => {
        ys.k.oU("leftPlayPage")
      }), []), (0, UQ.m)(), (0, UQ.n)(), QQ = eQ.G, (0, Ks.useEffect)((() => {
        if (!QQ) return;
        let ss = !0;
        return (0, Ys.loadWasmPlay)().then((Qs => {
          ss && os(Qs)
        })).catch((() => {})), () => {
          var Qs;
          ss = !1, Rs.wanted = !1, null === (Qs = Ps) || void 0 === Qs || Qs.setGamePackConfirm(null), Ps = null
        }
      }), [QQ]), (0, Ks.useEffect)((() => {
        var ss, Qs, Ts;
        (0, Ds.needGameClientNow)();
        const Ks = Ws.current;
        Ws.current = !1;
        const {
          t: ls,
          navigate: Hs
        } = Is.current, Gs = (0, wQ.e)(ts, fs.search);
        if (ts.lobbyName && !new URLSearchParams(fs.search).has("lobby")) return void Hs(ZQ(Gs.gameNameWithVariation, Gs.lobbyName), {
          replace: !0
        });
        let Cs = Promise.resolve({
          shouldMatchmake: !0
        });
        const ms = new AbortController;
        if ("/play/discord-custom-lobby" === fs.pathname) {
          const ss = ws.d.get("discordContext");
          if (!ss) return void Hs("/");
          Cs = Os.e.setupDiscordLobby(ss, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: ss
          }))).catch((Qs => (console.error("Failed to setup discord lobby", Qs), {
            shouldMatchmake: !1,
            discordContext: ss
          })))
        } else if (!Gs.gameNameWithVariation || !(0, qs.O)(Gs.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Gs.gameNameWithVariation}`), void Hs(-1);
        const Vs = Es.current;
        if (!Ks && null !== Vs && Gs.gameNameWithVariation === Vs.gameNameWithVariation && Gs.lobbyName === Vs.lobbyName) return;
        if (Fs.gameBridge.latest("connectedGame").replay) return void(0, UQ.j)(null);
        if ("releaseCountdown" === (null === (ss = (0, ds.i)(Gs.gameNameWithVariation)) || void 0 === ss ? void 0 : ss.type)) return console.error(`Game hasn't been released yet: ${Gs.gameNameWithVariation}`), void Hs(-1);
        const Xs = zs.current;
        zs.current = !1, (0, cs.G)(), ws.d.set({
          gameState: "loadingScreen"
        });
        const Ps = function() {
            Rs.wanted = !1;
            const ss = {
              wanted: !0
            };
            return Rs = ss, () => ss.wanted
          }(),
          Ss = new lQ.d,
          QQ = Gs.gameNameWithVariation,
          fQ = void 0 !== QQ && (0, ps.i)(QQ);
        let FQ = Promise.resolve();
        if (QQ && (eQ.G || fQ)) {
          const ss = eQ.G ? Promise.all([(0, Ys.loadWasmPlay)(), Ms.userContextManager.getCurrentUserContext()]).then((ss => {
            let [Qs, fs] = ss;
            if (Ss.mark("phase_pack_begin"), Ps()) return os(Qs), Qs.packForGame(QQ, fs, Ps)
          })) : async function(ss, Qs) {
            await is.d.indexedDbValuesAreLoaded();
            const fs = await Ms.userContextManager.getCurrentUserContext(),
              Ts = (0, ps.m)(ss);
            let ws;
            try {
              ws = await sQ.c.getGame(fs, Ts, !0)
            } catch (Fs) {
              return void console.error("Failed to get game", Fs)
            }
            if (null !== Qs && void 0 !== Qs && Qs.aborted) return;
            const Ds = ws.customTexturePackKey;
            if (!Ds) return void(is.d.isUsingTemporaryTexturePack() && ((0, ns.reloadBloxd)(), await new Promise((() => {}))));
            if (is.d.isUsingTemporaryTexturePack() && is.d.getTemporaryTexturePackSource() === Ds) return;
            const Ks = Us.NotificationProvider.showCustomPopup({
                body: ss => (0, bs.jsx)(TQ, {
                  schematicId: Ts,
                  texturePackKey: Ds,
                  onClose: ss
                }),
                disableExitButton: !0,
                disablePressBackgroundToClose: !0
              }),
              ls = () => {
                Ks.tearDownNotification()
              };
            null === Qs || void 0 === Qs || Qs.addEventListener("abort", ls, {
              once: !0
            }), await Ks.getResult(), null === Qs || void 0 === Qs || Qs.removeEventListener("abort", ls)
          }(QQ, ms.signal), Qs = ss.catch((ss => {
            console.error("Failed to check for custom texture pack", ss)
          })).then((() => {
            Ss.mark("phase_pack")
          }));
          FQ = Qs;
          const fs = eQ.G && !fQ ? (0, Ys.loadWasmPlay)().catch((() => {})) : Qs,
            Ts = Cs;
          Cs = fs.then((() => Ts))
        }
        eQ.G && (0, nQ.i)(FQ);
        const vQ = {
          wasm: eQ.G,
          game: Gs.gameNameWithVariation,
          custom: fQ,
          lobbyName: null !== (Qs = Gs.lobbyName) && void 0 !== Qs ? Qs : null,
          direct: null !== Gs.directJoinVmUrl && void 0 !== Gs.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === fs.pathname,
          adBeforeMatchmaking: void 0 !== QQ && !0 === (null === (Ts = us.b[QQ]) || void 0 === Ts ? void 0 : Ts.playAdBeforeMatchmaking),
          afterAnother: null !== Es.current || (0, UQ.e)()
        };
        (0, HQ.k)(null), (0, aQ.e)();
        const OQ = !(AQ = vQ).wasm || void 0 === AQ.game || AQ.custom || AQ.direct || AQ.discord || AQ.adBeforeMatchmaking || AQ.afterAnother ? null : () => {
          (0, KQ.d)(function() {
            var ss;
            return null !== (ss = gs.e.playInputAt()) && void 0 !== ss ? ss : performance.now()
          }()),
          function(ss, Qs, fs, Ts) {
            const ws = (0, HQ.h)();
            Ds.matchmakingLibrariesPromise.then((ss => {
              var fs;
              null === (fs = ss.loadGameAheadOfCode) || void 0 === fs || fs.call(ss, Qs, Ts)
            })).catch((() => {})), (0, HQ.k)({
              key: (0, HQ.e)(ss, Qs),
              settled: Promise.all([Ds.matchmakingLibrariesPromise, Ms.userContextManager.getCurrentUserContext()]).then((Ts => {
                let [Ds, Ks] = Ts;
                if ((0, HQ.h)() !== ws) throw new BQ;
                if (void 0 === Ds.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return fs.mark("phase_ahead_sent"), Ds.matchmakeForAhead(ss, Qs, Ks).then((ss => (fs.mark("phase_ahead_answered", ss.at), ss)))
              })).catch((ss => ({
                result: ss instanceof BQ ? es.d.errorWithCode(ss.message, As.h.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  wQ: !0
                }) : es.d.errorWithCode(String(ss), As.h.REQUEST_TO_MATCHMAKING, {
                  error: ss,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(vQ.lobbyName, vQ.game, Ss, jQ)
        };
        var AQ;
        const MQ = null !== Es.current;
        Es.current = null, (0, UQ.j)(null);
        const NQ = () => {
          Xs ? (0, vs.navigateToHomePage)() : (zs.current = MQ, Hs(-1))
        };
        let cQ = !1;
        const GQ = fs.pathname + fs.search,
          jQ = () => !cQ && xs.current === GQ;
        return (0, HQ.d)(Cs, OQ, (ss => {
          let {
            shouldMatchmake: Qs,
            discordContext: fs
          } = ss;
          jQ() && (Ss.mark("phase_gate"), Qs ? rQ(null !== fs && void 0 !== fs ? fs : Gs.lobbyName, fs ? "classic" : Gs.gameNameWithVariation, Gs.directJoinVmUrl, Ss).then((ss => {
            if (null !== ss && jQ())
              if (ss.isError()) {
                var Qs, fs;
                const Ts = ss.asError(),
                  Ds = null !== (Qs = Ts.debugResult.severity) && void 0 !== Qs ? Qs : "high";
                if (ys.k.oU("joinFailed", {
                    step: null !== (fs = Ts.code) && void 0 !== fs ? fs : null,
                    severity: Ds
                  }), (0, yQ.c)(Ts.debugResult.error)) return void yQ.g.reload();
                if (Ts.code === As.h.SHADER_PACK) return void(0, DQ.d)(Ts.message, Hs);
                const Ks = ws.d.get("gameEntrySource"),
                  vs = (0, rs.h)(),
                  Os = Ts.code === As.h.INITIALISE_WEBGL ? (0, hs.e)() : null,
                  {
                    error: Ms
                  } = Ts.debugResult;
                let es;
                if ((0, Bs.e)(ls, Ts)) es = Promise.resolve(!1);
                else if (null !== Os) es = (0, hs.m)(Os);
                else if (Ms instanceof Ls.k) es = (0, Zs.f)(Ms);
                else {
                  let ss;
                  switch (Ds) {
                    case "low":
                      ss = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ss = "face-worried";
                      break;
                    case "high":
                      ss = "face-dizzy"
                  }
                  const Qs = Ms instanceof hQ.h;
                  let fs = (0, as.h)(Ts.message);
                  Qs ? fs = ls("general:gameFilesStalled") : Ts.debugResult.gameServerUnreachable && (fs = ls((0, Ns.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  es = Us.NotificationProvider.showPromptPopup({
                    icon: ss,
                    title: As.w[Ts.code],
                    subtitle: (0, bs.jsxs)(bs.Fragment, {
                      children: [fs, Ms instanceof Error && !Qs && (0, bs.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, bs.jsx)(ks.e, {
                          errorString: Ms.stack
                        })
                      })]
                    }),
                    confirmText: ls("general:tryAgain"),
                    cancelText: ls("general:cancel")
                  }).getResult().then((ss => !0 === ss))
                }
                es.then((ss => {
                  if (ss) {
                    (0, ws.l)(Ks);
                    const ss = ZQ(Gs.gameNameWithVariation, Gs.lobbyName, vs);
                    "low" === Ds ? Hs(ss) : (0, ns.reloadBloxd)(ss)
                  }
                })), Fs.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), NQ()
              } else {
                const {
                  gameNameWithVariation: Qs,
                  lobbyName: fs
                } = ss.getValue();
                Es.current = {
                  gameNameWithVariation: Qs,
                  lobbyName: fs
                };
                const Ts = ZQ(Qs, fs);
                Hs(Ts, {
                  replace: !0
                })
              }
          })).catch((ss => {
            if (!jQ()) return;
            ys.k.oU("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Qs = (0, rs.h)();
            Us.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, bs.jsxs)(bs.Fragment, {
                children: [ls("homePage:pleaseCopyError"), (0, bs.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, bs.jsx)(ks.e, {
                    errorString: ss.stack
                  })
                })]
              }),
              confirmText: ls("general:tryAgain"),
              cancelText: ls("general:cancel")
            }).getResult().then((ss => {
              !0 === ss && (0, ns.reloadBloxd)(ZQ(Gs.gameNameWithVariation, Gs.lobbyName, Qs))
            })), NQ()
          })) : Hs(-1))
        }), jQ), () => {
          cQ = !0, ms.abort()
        }
      }), [ts, fs.search, fs.pathname, Xs]), (0, Ks.useEffect)((() => {
        const ss = "inGame" === ms && (0, Cs.h)();
        Vs.disableFullscreen && (0, Gs.c)() ? (0, Gs.i)() : Vs.disableFullscreen || !(0, Gs.f)() || ss || (0, Gs.o)({
          automatic: !0
        })
      }), [ms, Vs]), (0, Ks.useEffect)((() => {
        "inGame" === ms && LQ()
      }), [ms, Vs]), (0, Ks.useEffect)((() => {
        if ("inGame" !== ms) return;
        const ss = (0, NQ.G)(LQ),
          Qs = ((0, NQ.y)() && kQ(), (0, NQ.G)((ss => {
            ss && kQ()
          })));
        return () => {
          ss(), Qs()
        }
      }), [ms]), (0, Ks.useEffect)((() => {
        "inGame" !== ms && ws.d.set({
          openInGameMenuName: null
        })
      }), [ms]);
      const fQ = function(ss) {
        const Qs = (0, ws.j)(ss),
          [fs, Ts] = (0, Ks.useState)(0),
          [Ds, Fs] = (0, Ks.useState)(!1);
        (0, ls.f)("gameJoined", (() => {
          (0, ws.j)(ws.d.get("gameState")) && (Ts((ss => ss + 1)), Fs(!0))
        })), (0, Ks.useEffect)((() => {
          Qs || Fs(!1)
        }), [Qs]);
        const vs = "inGame" === ss;
        return {
          mounted: vs || Qs && Ds,
          shown: vs,
          key: fs
        }
      }(ms);
      return (0, bs.jsx)(bs.Fragment, {
        children: fQ.mounted && (0, bs.jsx)(Ds.InGameUi, {
          shown: fQ.shown
        }, fQ.key)
      })
    }
  },
  6116: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ws
    });
    var Ts = fs(1272);
    async function ws(ss) {
      const Qs = await fetch(`${Ts.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qs.status || 403 === Qs.status) return null;
      if (!Qs.ok) throw new Error(`Failed to download the texture pack (${Qs.status})`);
      return await Qs.json()
    }
  },
  10342: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ms,
      h: () => ys
    });
    var Ts = fs(155),
      ws = fs(192),
      Ds = fs(1132),
      Ks = fs(1146),
      ls = fs(1303),
      Fs = fs(2147),
      vs = fs(3403),
      Us = fs(1653),
      Hs = fs(1521),
      as = fs(1192),
      Bs = fs(10348),
      Os = fs(1672),
      As = fs(1702);

    function Ms(ss, Qs) {
      const fs = !0 === Qs.debugResult.gameRefused,
        Ds = fs || Qs.code === Ts.h.REQUEST_TO_MATCHMAKING ? (0, Bs.j)(Qs.message) : null;
      if (null !== Ds) return cs(ss, ss((0, Bs.o)(Ds)), ss(Bs.n[Ds])), !0;
      if (fs) return async function(ss) {
        const {
          gameNameWithVariation: Qs,
          lobbyName: fs,
          shownLobbyName: Ts
        } = Fs.gameBridge.latest("connectedGame"), ws = "classic" === Qs && (0, ls.N)(fs) ? Ts : await (0, vs.e)(ss, Qs, fs);
        return "" !== ws ? ss("general:cantJoinGame", {
          game: ws
        }) : ss("general:cantJoinThisGame")
      }(ss).then((fs => {
        cs(ss, fs, Qs.message)
      })), !0;
      const {
        joinFailure: Ks
      } = Qs.debugResult, Us = "refused" === (null === Ks || void 0 === Ks ? void 0 : Ks.at) ? Ks.code : null;
      return Us === ws.e.schematicNotPublished.code ? (async function(ss, Qs) {
        const fs = es(),
          Ts = await Ns(fs);
        if (null === Ts || Ts.gamePublished) return void cs(ss, ss("general:cantJoinThisGame"), Qs);
        await ns(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: Ts.name
        }), ss("studio:publishInStudio"), fs)
      }(ss, Qs.message), !0) : (Us === ws.e.schematicBanned.code || Us === ws.e.customGameTakenDown.code) && (Ns(es()).then((Qs => {
        ys(ss, Qs)
      })), !0)
    }

    function ys(ss, Qs) {
      !0 !== (null === Qs || void 0 === Qs ? void 0 : Qs.takenDown) ? cs(ss, ss("general:cantJoinThisGame"), ws.e.customGameTakenDown.text) : ns(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: Qs.name
      }), ss("studio:viewInStudio"), Qs.schematicId)
    }

    function es() {
      return (0, Ds.m)(Fs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function ns(ss, Qs, fs, Ts, ws) {
      !0 === await Hs.NotificationProvider.showPromptPopup({
        icon: Qs,
        title: fs,
        confirmText: Ts,
        cancelText: ss("general:cancel")
      }).getResult() && (0, Os.navigatePreserveSearch)((0, As.r)((0, Ks.b)(ws), "manage"))
    }
    async function Ns(ss) {
      try {
        return await Us.c.getGame(await as.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (Qs) {
        return (0, Us.g)(Qs) || console.error(`Failed to get game ${ss}`, Qs), null
      }
    }

    function cs(ss, Qs, fs) {
      Hs.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Qs,
        subtitle: fs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  10373: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks
    });
    var Ts = fs(1481),
      ws = fs(1303),
      Ds = fs(641);

    function Ks(ss) {
      return ss = function(ss, Qs) {
        var fs;
        const Ts = new URLSearchParams(Qs),
          ws = Ts.get("lobby"),
          Ds = Ts.get("vm"),
          Ks = null !== (fs = ws) && void 0 !== fs ? fs : ss.lobbyName,
          ls = null !== Ds && void 0 !== Ds ? Ds : ss.directJoinVmUrl;
        if (Ks === ss.lobbyName && ls === ss.directJoinVmUrl) return ss;
        return {
          ...ss,
          lobbyName: Ks,
          directJoinVmUrl: ls
        }
      }(ss, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), ss = function(ss) {
        if ((0, Ds.O)(ss.directJoinVmUrl)) return ss;
        const Qs = (0, ws.$)(ss.directJoinVmUrl);
        null === Qs && (ss.directJoinVmUrl = void 0);
        return ss
      }(ss = function(ss) {
        if ((0, Ds.O)(ss.gameNameWithVariation)) return ss;
        return ss.gameNameWithVariation = (0, Ts.l)(ss.gameNameWithVariation), ss
      }(ss))
    }
  },
  10371: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ws,
      e: () => Ks
    });
    var Ts = fs(179);
    class ws {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Qs)
      }
      marked() {
        return Ts.Q.flatMap((ss => {
          var Qs;
          const fs = null !== (Qs = this.marks.get(ss)) && void 0 !== Qs ? Qs : Ds.marks.get(ss);
          return void 0 === fs ? [] : [
            [ss, fs]
          ]
        }))
      }
    }
    const Ds = new ws;

    function Ks(ss) {
      Ds.mark(ss)
    }
  },
  10352: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => As,
      f: () => Os,
      h: () => Bs,
      l: () => as
    });
    const Ts = {
      reason: "matchNotKept"
    };
    const ws = "replays/m/",
      Ds = "A-Za-z0-9_",
      Ks = new RegExp(`^${ws.replace(/\//g,"\\/")}\\d{8}\\/[${Ds}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var ls = fs(155),
      Fs = fs(1653),
      vs = fs(106),
      Us = fs(1192),
      Hs = fs(10361);

    function as() {
      const ss = vs.currentUrl.getSearchParam(vs.MATCH_REPLAY_PARAM);
      return null === ss ? null : (vs.currentUrl.removeSearchParam(vs.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Ks.test(ss)
      }(ss) ? ss : null)
    }

    function Bs() {
      return vs.currentUrl.getSearchParam(vs.MATCH_REPLAY_PARAM)
    }

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bs();
      if (null === Qs) return ss;
      const fs = new URL(ss, window.location.origin);
      return fs.searchParams.set(vs.MATCH_REPLAY_PARAM, Qs), fs.pathname + fs.search + fs.hash
    }
    async function As(ss) {
      (0, Hs.e)(Hs.b.matchDownloading);
      try {
        return {
          bytes: await Fs.c.getMatchReplay(await Us.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (fs) {
        const ss = fs instanceof ls.d && 435 === fs.httpCode && ("object" === typeof(Qs = fs.responseBody) && null !== Qs && Qs.reason === Ts.reason) ? Hs.b.matchNotKept : Hs.b.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: fs
        })
      } finally {
        (0, Hs.c)(Hs.b.matchDownloading)
      }
      var Qs
    }
  },
  10361: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      c: () => vs,
      e: () => Us,
      g: () => Fs
    });
    var Ts = fs(28);
    const ws = 1500,
      Ds = 1e3,
      Ks = {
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
      ls = new Set(Object.values(Ks).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function Fs(ss) {
      return ss instanceof Error && ls.has(ss.message) ? ss.message : void 0
    }

    function vs(ss) {
      Ts.k.oU("hideBottomMessage", ss.text)
    }

    function Us(ss) {
      var Qs;
      const fs = null !== (Qs = ss.timeoutMs) && void 0 !== Qs ? Qs : "Error" === ss.type ? ws : Ds;
      Ts.k.oU("showBottomMessage", {
        message: ss.text,
        timeoutLength: fs,
        type: ss.type
      })
    }
  },
  10391: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ds,
      i: () => ws
    });
    let Ts = Promise.resolve();

    function ws(ss) {
      Ts = ss
    }

    function Ds() {
      return Ts
    }
  },
  10383: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      e: () => Ds,
      h: () => ls,
      k: () => Ks,
      n: () => Fs
    });
    let Ts = null,
      ws = 0;

    function Ds(ss, Qs) {
      return `${Qs}\n${null!==ss&&void 0!==ss?ss:""}`
    }

    function Ks(ss) {
      null === ss && ws++, Ts = ss
    }

    function ls() {
      return ws
    }

    function Fs(ss) {
      const Qs = Ts;
      return Ts = null, null !== Qs && Qs.key === ss ? Qs.settled : null
    }

    function vs(ss, Qs, fs, Ts) {
      let ws = !1;
      const Ds = () => {
        null !== Qs && !ws && Ts() && (ws = !0, Qs())
      };
      null !== Qs && setTimeout(Ds, 0), ss.then((ss => {
        Ds(), fs(ss)
      }))
    }
  },
  10368: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      importClientLoad: () => Hs,
      loadWasmPlay: () => Os,
      loadWasmPlayAhead: () => As,
      loadWasmPreviews: () => Ms
    });
    var Ts = fs(4600),
      ws = fs(3121),
      Ds = fs(2369),
      Ks = fs(5729),
      ls = fs(5045),
      Fs = fs(5746),
      vs = fs(10371);
    let Us = null;

    function Hs() {
      return Promise.all([fs.e(92), fs.e(106), fs.e(247), fs.e(246), fs.e(157), fs.e(154), fs.e(254), fs.e(72)]).then((() => fs(43069)))
    }

    function as() {
      return Promise.all([fs.e(89), fs.e(92), fs.e(106), fs.e(247), fs.e(246), fs.e(157), fs.e(154), fs.e(226), fs.e(182), fs.e(249), fs.e(104), fs.e(235), fs.e(254), fs.e(77)]).then((() => fs(43095)))
    }

    function Bs() {
      Promise.all([fs.e(86), fs.e(90), fs.e(87), fs.e(88), fs.e(89), fs.e(106), fs.e(103), fs.e(313), fs.e(216), fs.e(287), fs.e(252), fs.e(235), fs.e(56)]).then((() => fs(43237))).catch((() => {}))
    }

    function Os() {
      return Ks.e.cancelDownloadForJoin(), (0, ls.e)(), (0, ws.e)(), (0, Fs.f)(), (0, Ds.i)(), Bs(), Hs().then((ss => {
        let {
          startJoinLoad: Qs
        } = ss;
        Qs()
      }), (() => {})), Us ??= as().then((ss => ((0, vs.e)("phase_chunk"), ss.startWasmPlay(), (0, vs.e)("phase_start"), ss.followPageUiPack((ss => {
        Ts.d.showGamePack(ss)
      })), ss)), (ss => {
        throw Us = null, ss
      })), Us
    }

    function As() {
      return Bs(), fs.e(127).then((() => fs(43269))).catch((() => {})), as().then((() => {
        (0, vs.e)("phase_chunk")
      }))
    }

    function Ms() {
      return as().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  10380: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => vs,
      f: () => Us
    });
    var Ts = fs(155),
      ws = fs(1949),
      Ds = fs(4701),
      Ks = fs(5289),
      ls = fs(1914);
    const Fs = new WeakSet;

    function vs(ss) {
      return !0 !== ss.wQ && !(0, ls.c)(ss.error)
    }

    function Us(ss) {
      const Qs = ss.asError(),
        {
          debugResult: fs
        } = Qs;
      if (Fs.has(fs) || !vs(fs)) return;
      Fs.add(fs), console.log("Failed to join lobby:", Qs.message);
      const ls = "timedOut" === fs.gameServerUnreachable;
      (0, ws.reportClientError)("matchmake_failed", Qs.message, ls ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Ts.h[Qs.code]);
      const {
        error: Us
      } = fs;
      if (Us instanceof Ds.k && "default" !== Us.packSource) {
        const ss = (0, Ks.d)("js", "game" === Us.packSource ? "game" : "page", (0, Ks.f)(Us));
        (0, ws.reportClientError)("texture_pack", Us, ss)
      }
    }
  },
  10348: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      h: () => Ks,
      j: () => ls,
      n: () => vs,
      o: () => Fs
    });
    var Ts = fs(192),
      ws = fs(5674);

    function Ds(ss) {
      return Ks(ss) === Ts.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ks(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }

    function ls(ss) {
      var Qs;
      return null !== (Qs = Object.keys(ws.c).find((Qs => ws.c[Qs] === ss))) && void 0 !== Qs ? Qs : null
    }

    function Fs(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10333: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      h: () => Fs
    });
    var Ts = fs(351);

    function ws(ss) {
      if (!ss.startsWith("{")) return ss;
      let Qs;
      try {
        Qs = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, Ts.Je)(ss)) return !1;
        const {
          params: Qs
        } = ss;
        return void 0 === Qs || "object" === typeof Qs && null !== Qs && Object.values(Qs).every((ss => "string" === typeof ss))
      }(Qs) ? Qs : ss
    }
    var Ds = fs(1260),
      Ks = fs(1326);

    function ls(ss) {
      return (0, Ds.A)(Ks.e.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function Fs(ss) {
      const Qs = ws(ss);
      return "string" === typeof Qs ? Qs : ls(Qs)
    }

    function vs(ss) {
      const Qs = ws(ss);
      return "string" === typeof Qs ? Qs : ls({
        translationKey: "moderation:kicked",
        params: {
          reason: ls(Qs)
        }
      })
    }
  },
  10386: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      g: () => Ds,
      i: () => ls
    });
    var Ts = fs(1324);
    const ws = new WeakSet;

    function Ds(ss) {
      ws.add(ss)
    }
    class Ks {
      constructor(ss, Qs) {
        this.joinSignal = ss, this.onWaiting = Qs, this.deadline = null, this.waits = 0, ws.has(ss) && (this.deadline = performance.now())
      }
      async waitToAskAgain(ss) {
        if (this.joinSignal.aborted) return "left";
        const Qs = function(ss, Qs) {
            let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Ts = Math.min(Math.max(ss * 2 ** Qs, 2e3), 15e3);
            return Math.round(Ts * (.75 + .5 * fs()))
          }(ss, this.waits),
          fs = performance.now();
        return this.deadline ??= fs + 18e4, fs + Qs > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
          function(ss, Qs) {
            if (Qs.aborted) return Promise.resolve(!1);
            return new Promise((fs => {
              const Ts = () => {
                  clearTimeout(ws), fs(!1)
                },
                ws = setTimeout((() => {
                  Qs.removeEventListener("abort", Ts), fs(!0)
                }), ss);
              Qs.addEventListener("abort", Ts, {
                once: !0
              })
            }))
          }(Qs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.waits > 0 && this.onWaiting(!1)
      }
    }
    async function ls(ss, Qs, fs) {
      let ws = ss;
      for (;;) {
        if (!ws.result.isError()) return fs.placed(), ws;
        const ss = ws.result.asError(),
          {
            retryAfterMs: Ds,
            ...Ks
          } = ss.debugResult;
        if (void 0 === Ds) return ws;
        const ls = await fs.waitToAskAgain(Ds);
        if ("left" === ls) return null;
        if ("over" === ls) {
          return {
            result: Ts.d.errorWithCode(ss.message, ss.code, {
              ...Ks,
              serverWaitEnded: !0
            }),
            at: ws.at
          }
        }
        ws = await Qs()
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);