export const id = 138;
export const ids = [138, 198];
export const modules = {
  11499: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => iw
    });
    var us = Gs(1826),
      ns = Gs(22),
      cs = Gs(6538),
      Es = Gs(67),
      Ks = Gs(1730);
    var bs = Gs(2309),
      os = Gs(1817),
      Zs = Gs(1618),
      Us = Gs(1389),
      Ps = Gs(11508),
      xs = Gs(11514),
      qs = Gs(11520),
      ks = Gs(2710),
      Qs = Gs(676),
      Ms = Gs(1315),
      ls = Gs(1383),
      Cs = Gs(25),
      ms = Gs(1428),
      gs = Gs(2090),
      rs = Gs(100),
      Ds = Gs(763),
      ys = Gs(2585),
      Fs = Gs(1583),
      zs = Gs(1713),
      Os = Gs(5774),
      Is = Gs(6332),
      es = Gs(6100),
      Bs = Gs(6020),
      Hs = Gs(5588),
      Ts = Gs(2725),
      hs = Gs(119),
      Ss = Gs(11527),
      ts = Gs(123),
      Rs = Gs(401),
      Ws = Gs(716),
      Vs = Gs(6045),
      Ls = Gs(394),
      ps = Gs(5636),
      vs = Gs(2667),
      Ys = Gs(5490),
      as = Gs(1622),
      fs = Gs(1749),
      Ns = Gs(7266),
      Xs = Gs(1798),
      As = Gs(11538),
      ds = Gs(5398),
      is = Gs(1481);

    function sw() {
      (0, Es.useEffect)((() => {
        ds.f.skipPlayWait()
      }), [])
    }

    function ww(ss) {
      let {
        onApply: ws,
        onSkip: Gs
      } = ss;
      const {
        t: us
      } = (0, Us.B)();
      return sw(), (0, is.jsx)(as.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, is.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [us("customTexturePack:downloadPrompt"), (0, is.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: us("customTexturePack:authorWarning")
          }), (0, is.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: us("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: ws
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Gs
        }
      })
    }

    function Gw(ss) {
      let {
        onRetry: ws,
        onSkip: Gs
      } = ss;
      return sw(), (0, is.jsx)(as.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: ws
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Gs
        }
      })
    }
    async function uw(ss, ws) {
      let Gs = !1;
      const us = Zs.NotificationProvider.showCustomPopup({
          body: ws => ss((() => {
            Gs = !0, ws()
          }), ws),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        ns = () => {
          us.tearDownNotification()
        };
      return null === ws || void 0 === ws || ws.addEventListener("abort", ns, {
        once: !0
      }), await us.getResult(), null === ws || void 0 === ws || ws.removeEventListener("abort", ns), Gs && !(null !== ws && void 0 !== ws && ws.aborted)
    }

    function nw(ss) {
      return uw(((ss, ws) => (0, is.jsx)(Gw, {
        onRetry: ss,
        onSkip: ws
      })), ss)
    }

    function Ew() {
      return uw(((ss, ws) => (0, is.jsx)(ww, {
        onApply: ss,
        onSkip: ws
      })))
    }
    Ew.failed = (ss, ws) => (0, Xs.h)(ws) ? Promise.resolve(!1) : nw();
    let Jw = {
      wanted: !1
    };
    let Kw = null;

    function jw(ss) {
      ss.setGamePackConfirm(Ew), Kw = ss
    }
    var bw = Gs(2643),
      ow = Gs(41),
      Zw = Gs(5600),
      Uw = Gs(7326);
    const Pw = 1e4;
    async function xw(ss, ws) {
      const Gs = await (0, Ns.d)(ws);
      if (Gs) return {
        pack: Gs,
        key: ws
      };
      const us = await Ms.userContextManager.getCurrentUserContext(),
        ns = (await Xs.e.getGame(us, ss, !0)).customTexturePackKey;
      if (!ns) return null;
      const cs = await (0, Ns.d)(ns);
      if (!cs) throw new Error("The texture pack could not be found");
      return {
        pack: cs,
        key: ns
      }
    }

    function qw(ss) {
      let {
        schematicId: ws,
        texturePackKey: Gs,
        fetched: us,
        onClose: ns
      } = ss;
      const [cs, Ks] = (0, Es.useState)("prompt"), [bs, os] = (0, Es.useState)(null), Zs = (0, bw.e)();

      function Us() {
        ns()
      }
      return "prompt" === cs ? (0, is.jsx)(ww, {
        onApply: async function() {
          Ks("downloading");
          try {
            const ss = null !== us && void 0 !== us ? us : await xw(ws, Gs);
            if (!Zs.current) return;
            if (!ss) return void ns();
            if ((0, ps.h)(ss.pack)) return void Ks("refused");
            const cs = Ys.c.toJson(),
              Es = Ys.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (Ys.c.setFromJson(ss.pack, "customGame"), await Ys.c.saveTemporaryTexturePack(ss.key), Zs.current) return void(0, gs.reloadBloxd)();
            Ys.c.setFromJson(cs, Es), await (0, Zw.p)(ow.e)
          } catch (ss) {
            os(ss instanceof Error ? ss.message : String(ss)), Ks("error")
          }
        },
        onSkip: Us
      }) : "downloading" === cs ? (0, is.jsx)(as.g, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, is.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, is.jsx)(fs.d, {
            showFace: !0
          })
        })
      }) : "error" === cs ? (0, is.jsx)(as.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: bs,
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
      }) : "refused" === cs ? (0, is.jsx)(as.g, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Us
        }
      }) : null
    }
    async function kw(ss, ws) {
      await Ys.c.indexedDbValuesAreLoaded();
      const Gs = await Ms.userContextManager.getCurrentUserContext(),
        us = (0, Ws.o)(ss);
      let ns;
      try {
        ns = await (0, Ns.e)(Gs, us)
      } catch (os) {
        return console.error("Failed to get game", os), void(null !== ws && void 0 !== ws && ws.aborted || (0, Xs.h)(os) || Ys.c.isUsingCustomGameTexturePack(us) || !await nw(ws) || await kw(ss, ws))
      }
      if (null !== ws && void 0 !== ws && ws.aborted) return;
      const cs = ns.customTexturePackKey;
      if (!cs) return void(Ys.c.isUsingTemporaryTexturePack() && ((0, gs.reloadBloxd)(), await new Promise((() => {}))));
      if (Ys.c.isUsingTemporaryTexturePack() && Ys.c.getTemporaryTexturePackSource() === cs) return;
      let Es;
      if (!Ys.c.isUsingTemporaryTexturePack() && Ys.c.getId() === vs.r.CUSTOM) {
        let ss, Gs;
        try {
          ss = await Promise.race([xw(us, cs), new Promise((ss => {
            Gs = window.setTimeout(ss, Pw)
          }))])
        } catch (os) {
          console.error("Failed to fetch the game's texture pack to compare", os)
        } finally {
          window.clearTimeout(Gs)
        }
        if (null !== ws && void 0 !== ws && ws.aborted || null === ss) return;
        if (void 0 !== ss && !(0, ps.h)(ss.pack) && (0, Uw.b)(ss.pack, Ys.c.toJson())) return void Ys.c.noteOwnPackIsGamePack(ss.key);
        Es = ss
      }
      const Ks = Zs.NotificationProvider.showCustomPopup({
          body: ss => (0, is.jsx)(qw, {
            schematicId: us,
            texturePackKey: cs,
            fetched: Es,
            onClose: ss
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        bs = () => {
          Ks.tearDownNotification()
        };
      null === ws || void 0 === ws || ws.addEventListener("abort", bs, {
        once: !0
      }), await Ks.getResult(), null === ws || void 0 === ws || ws.removeEventListener("abort", bs)
    }
    var Qw = Gs(4255),
      Mw = Gs(6038),
      lw = Gs(6010),
      Cw = Gs(2155),
      mw = Gs(11543),
      gw = Gs(2132),
      rw = Gs(11550),
      Dw = Gs(2649),
      yw = Gs(11554),
      Fw = Gs(5831);
    class zw extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Ow = Gs(6607),
      Iw = Gs(11561),
      ew = Gs(1505),
      Bw = Gs(2088),
      Hw = Gs(987),
      Tw = Gs(11569),
      hw = Gs(1155),
      Sw = Gs(11571),
      tw = Gs(1795),
      Rw = Gs(1181),
      Ww = Gs(2956),
      Vw = Gs(890);

    function Lw() {
      !(0, Vw.f)("portrait_fov_v1") && (0, Rw.h)() && ((0, Vw.j)("portrait_fov_v1"), (0, Ww.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, tw.flushClientAnalyticsEvents)())
    }
    var pw = Gs(1145);

    function vw(ss, ws, Gs) {
      let us = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ss.l)();
      const ns = (0, Ss.h)((0, hs.b)(ss, ws), us);
      return void 0 === Gs ? ns : (0, hs.r)(ns, Gs)
    }

    function Yw() {
      bs.gameBridge.send("setLookSensitivity", (0, Sw.c)())
    }
    const aw = 45e3;

    function fw(ss) {
      return ks.b.setupDiscordLobby(ss, "classic").then((() => ({
        next: "matchmake",
        discordContext: ss
      }))).catch((ss => (console.error("Failed to setup discord lobby", ss), {
        next: "back"
      })))
    }

    function Nw(ss) {
      switch (ss.next) {
        case "joinWithContext":
          return fw(ss.discordContext);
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

    function Xw(ss) {
      if (null === ss || void 0 === ss || !ss.isError()) return !1;
      const ws = ss.asError();
      return ws.code === Qs.p.REQUEST_TO_MATCHMAKING && !(0, Bw.b)(ws.debugResult.error)
    }

    function Aw(ss) {
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isError()) && !0 === ss.asError().debugResult.serverWaitEnded
    }
    async function dw(ss, ws, Gs, us) {
      const Es = (0, Ow.t)(ws);
      async function Ks(ss, ws, Gs, Ks) {
        if (Ks.aborted) return null;
        null === ns.e.get("gameEntrySource") && (0, ns.p)("directPlayUrl"), Hw.B && (0, As.loadWasmPlay)().catch((() => {})), ns.e.set({
          gameState: "findingLobby"
        }), Cs.j.bo("loadingScreenState", "loadingPage:findingLobby");
        const os = await Ms.userContextManager.getCurrentUserContext();
        os.playerHasRank("admin") || bs.gameBridge.send("setRequestedReview", null), bs.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: ws,
          discordContext: ss instanceof Rs.e ? ss.getSerialisableParams() : null
        });
        const Zs = ds.f.playInputAt();
        (0, Cw.i)(null !== Zs && void 0 !== Zs ? Zs : performance.now()), us.fromTap = null !== Zs, us.mark("phase_join_started");
        const Us = await async function(ss, ws, Gs, us, ns, Es, Ks) {
          try {
            await (0, pw.l)(cs.reqLibsLoadedPromise, aw, "Required libraries timed out")
          } catch (bs) {
            const ss = bs instanceof pw.g ? `Required libraries still loading after ${aw/1e3} s: ${(0,cs.requiredLibsPending)().join(", ")}` : bs.toString();
            return ms.b.errorWithCode(ss, Qs.p.LOAD_REQUIRED_LIBS, {
              error: bs,
              severity: "medium"
            })
          }
          return Cs.j.bo("matchmakeAndPlayStepCompleted", {
            step: Qs.p.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Ks.mark("phase_libs"), (0, cs.matchmakeAndPlayMaybeUnloaded)(ss, ws, Gs, us, ns, Es, Ks)
        }(ss, ws, Gs, os, Ks, Es, us), Ps = Us.isError() ? Us.asError() : null;
        if (Ks.aborted) return Ps && (0, rw.d)(Us), bs.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Ps && void 0 !== Ps && Ps.debugResult.Kc) return console.log("Join cancelled:", Ps.message), null;
        if (Ps) return Us;
        const {
          gameNameWithVariation: xs,
          lobbyName: qs
        } = Us.getValue();
        return Yw(), (0, ew.cb)().setGameViewShown(!0), os.recordJoin(xs, qs), (0, Vs.f)(xs), (0, Fs.F)(), Us
      }
      return Es && (0, ns.p)("updateRejoin"), (0, Dw.m)((async ns => {
        us.mark("phase_prepared");
        const cs = ls.i.waitOnCheckFromPlay();
        try {
          var os;
          let us = ss,
            cs = await Ks(us, ws, Gs, ns);
          for (let ss = 0; Es && ss < Ow.f; ss++) {
            if (Aw(cs)) {
              if ("string" !== typeof us || !(0, Ls.C)(us)) break;
              ss = Ow.f - 1, (0, Iw.i)(ns)
            }
            if (!Xw(cs) || !await (0, Ow.v)((0, Ow.l)(ss), ns)) break;
            us = (0, Ow.m)(us, ss + 1, "string" === typeof us && (0, Ls.C)(us)), cs = await Ks(us, ws, Gs, ns)
          }
          return null !== (os = cs) && void 0 !== os && os.isError() && (0, rw.d)(cs), cs
        } catch (Zs) {
          if ((0, gw.reportClientError)("matchmake_failed", Zs, "unexpected"), bs.gameBridge.send("leaveGame", {
              reloadPath: ns.aborted ? null : "/"
            }), ns.aborted) return null;
          throw Zs
        } finally {
          cs()
        }
      }), (async ss => {
        var Gs;
        if (Es) return;
        const us = (0, Fs.B)();
        null !== us && (await us, ss.aborted) || (null !== (Gs = ts.d[ws]) && void 0 !== Gs && Gs.playAdBeforeMatchmaking ? (ds.f.skipPlayWait(), await new Promise((ss => {
          (0, Fs.Z)((() => {
            ss(!0)
          }), "video_start")
        }))) : (0, Fs.Z)((() => {}), "video_start"))
      }))
    }

    function iw() {
      const {
        t: ss
      } = (0, Us.B)(), ws = (0, os.useNavigatePreserveSearch)(), Gs = (0, us.p)(), ks = (0, us.y)(), ls = (0, Es.useRef)({
        t: ss,
        navigate: ws
      });
      ls.current = {
        t: ss,
        navigate: ws
      };
      const hs = (0, Es.useRef)("");
      hs.current = Gs.pathname + Gs.search;
      const {
        gameState: Rs,
        clientEscMenuOptions: Vs
      } = (0, ns.t)(["gameState", "clientEscMenuOptions"]), ps = (0, Es.useRef)(null), vs = (0, Es.useRef)(!1), Ys = (0, Es.useRef)(!1), [as, fs] = (0, Es.useState)(0);
      var Ns;
      (0, Ks.i)(ew.e, (() => {
        Ys.current = !0, fs((ss => ss + 1))
      })), (0, Es.useEffect)((() => () => {
        Cs.j.bo("leftPlayPage")
      }), []), (0, Dw.p)(), (0, Dw.s)(), Ns = Hw.B, (0, Es.useEffect)((() => {
        if (!Ns) return;
        let ss = !0;
        return (0, As.loadWasmPlay)().then((ws => {
          ss && jw(ws)
        })).catch((() => {})), () => {
          var ws;
          ss = !1, Jw.wanted = !1, null === (ws = Kw) || void 0 === ws || ws.setGamePackConfirm(null), Kw = null
        }
      }), [Ns]), (0, Es.useEffect)((() => {
        var ss, ws, us, Es;
        (0, cs.needGameClientNow)();
        const Ks = Ys.current;
        Ys.current = !1;
        const {
          t: Us,
          navigate: zs
        } = ls.current, Os = (0, Qw.p)(ks, Gs.search);
        if (ks.lobbyName && !new URLSearchParams(Gs.search).has("lobby")) return void zs(vw(Os.gameNameWithVariation, Os.lobbyName, Os.review), {
          replace: !0
        });
        let Rs = Promise.resolve({
          next: "matchmake"
        });
        const Vs = new AbortController,
          as = (0, Qw.h)(Gs.pathname, Os.lobbyName, ns.e.get("discordContext"));
        if (Gs.pathname === Qw.d) {
          if (null === as) return void zs("/")
        } else if (!Os.gameNameWithVariation || !(0, Ls.B)(Os.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Os.gameNameWithVariation}`), void zs(-1);
        const fs = ps.current;
        if (!Ks && null !== fs && Os.gameNameWithVariation === fs.gameNameWithVariation && Os.lobbyName === fs.lobbyName) return;
        if (bs.gameBridge.latest("connectedGame").replay) return void(0, Dw.l)(null);
        if ("releaseCountdown" === (null === (ss = (0, Ts.h)(Os.gameNameWithVariation)) || void 0 === ss ? void 0 : ss.type)) return console.error(`Game hasn't been released yet: ${Os.gameNameWithVariation}`), void zs(-1);
        null !== as ? Rs = fw(as) : (0, Ds.isDiscordClient)() && (0, Qw.j)(Os.lobbyName) && (Rs = (0, Qw.n)(Os.lobbyName, {
          getActivitySdk: () => Fs.bloxdSdkManager.discordActivity(),
          getUserContext: () => Ms.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Mw.c
        }).then(Nw, (() => ({
          next: "matchmake"
        }))));
        const Ns = vs.current;
        vs.current = !1, (0, Fs.C)(), bs.gameBridge.send("setRequestedReview", null !== (ws = Os.review) && void 0 !== ws ? ws : null), ns.e.set({
          gameState: "loadingScreen"
        });
        const Xs = function() {
            Jw.wanted = !1;
            const ss = {
              wanted: !0
            };
            return Jw = ss, () => ss.wanted
          }(),
          sw = new mw.d,
          ww = Os.gameNameWithVariation,
          Gw = void 0 !== ww && (0, Ws.l)(ww);
        let uw = Promise.resolve();
        if (ww && (Hw.B || Gw)) {
          const ss = (Hw.B ? Promise.all([(0, As.loadWasmPlay)(), Ms.userContextManager.getCurrentUserContext()]).then((ss => {
            let [ws, Gs] = ss;
            if (sw.mark("phase_pack_begin"), Xs()) return (0, Tw.i)(), jw(ws), ws.packForGame(ww, Gs, Xs)
          })) : kw(ww, Vs.signal)).catch((ss => {
            console.error("Failed to check for custom texture pack", ss)
          })).then((() => {
            sw.mark("phase_pack")
          }));
          uw = ss;
          const ws = Hw.B && !Gw ? (0, As.loadWasmPlay)().catch((() => {})) : ss,
            Gs = Rs;
          Rs = ws.then((() => Gs))
        }
        Hw.B && (0, Tw.m)(uw);
        const nw = {
          wasm: Hw.B,
          game: Os.gameNameWithVariation,
          custom: Gw,
          lobbyName: null !== (us = Os.lobbyName) && void 0 !== us ? us : null,
          direct: null !== Os.directJoinVmUrl && void 0 !== Os.directJoinVmUrl,
          discord: null !== as || (0, Qw.j)(Os.lobbyName),
          adBeforeMatchmaking: void 0 !== ww && !0 === (null === (Es = ts.d[ww]) || void 0 === Es ? void 0 : Es.playAdBeforeMatchmaking),
          afterAnother: null !== ps.current || (0, Dw.e)()
        };
        (0, yw.l)(null), (0, Fw.e)();
        const Ew = !(Kw = nw).wasm || void 0 === Kw.game || Kw.custom || Kw.direct || Kw.discord || Kw.adBeforeMatchmaking || Kw.afterAnother ? null : () => {
          (0, Cw.g)(function() {
            var ss;
            return null !== (ss = ds.f.playInputAt()) && void 0 !== ss ? ss : performance.now()
          }()),
          function(ss, ws, Gs, us) {
            const ns = (0, yw.h)();
            cs.matchmakingLibrariesPromise.then((ss => {
              var Gs;
              null === (Gs = ss.loadGameAheadOfCode) || void 0 === Gs || Gs.call(ss, ws, us)
            })).catch((() => {})), (0, yw.l)({
              key: (0, yw.d)(ss, ws),
              settled: Promise.all([cs.matchmakingLibrariesPromise, Ms.userContextManager.getCurrentUserContext()]).then((us => {
                let [cs, Es] = us;
                if ((0, yw.h)() !== ns) throw new zw;
                if (void 0 === cs.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return Gs.mark("phase_ahead_sent"), cs.matchmakeForAhead(ss, ws, Es).then((ss => (Gs.markAnswer("ahead", ss), ss)))
              })).catch((ss => ({
                result: ss instanceof zw ? ms.b.errorWithCode(ss.message, Qs.p.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Kc: !0
                }) : ms.b.errorWithCode(String(ss), Qs.p.REQUEST_TO_MATCHMAKING, {
                  error: ss,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(nw.lobbyName, nw.game, sw, Pw)
        };
        var Kw;
        const bw = null !== ps.current;
        ps.current = null, (0, Dw.l)(null);
        const ow = () => {
          Ns || bs.gameBridge.latest("connectedGame").review ? (0, os.navigateToHomePage)() : (vs.current = bw, zs(-1))
        };
        let Zw = !1;
        const Uw = Gs.pathname + Gs.search,
          Pw = () => !Zw && hs.current === Uw;
        return (0, yw.b)(Rs, Ew, (ss => {
          let {
            next: ws,
            discordContext: Gs
          } = ss;
          Pw() && (sw.mark("phase_gate"), "matchmake" === ws ? dw(null !== Gs && void 0 !== Gs ? Gs : Os.lobbyName, Gs ? "classic" : Os.gameNameWithVariation, Os.directJoinVmUrl, sw).then((ss => {
            if (null !== ss && Pw())
              if (ss.isError()) {
                var ws, Gs;
                const us = ss.asError(),
                  cs = null !== (ws = us.debugResult.severity) && void 0 !== ws ? ws : "high";
                if (Cs.j.bo("joinFailed", {
                    step: null !== (Gs = us.code) && void 0 !== Gs ? Gs : null,
                    severity: cs
                  }), (0, Bw.b)(us.debugResult.error)) return void Bw.f.reload();
                if (us.code === Qs.p.SHADER_PACK) return void(0, lw.e)(us.message, zs);
                const Es = ns.e.get("gameEntrySource"),
                  Ks = (0, Ss.l)(),
                  os = us.code === Qs.p.INITIALISE_WEBGL ? (0, es.b)() : null,
                  {
                    error: ks
                  } = us.debugResult;
                let Ms;
                if ((0, qs.b)(Us, us)) Ms = Promise.resolve(!1);
                else if (null !== os) Ms = (0, es.i)(os);
                else if (ks instanceof Hs.n) Ms = (0, Bs.f)(ks);
                else {
                  let ss;
                  switch (cs) {
                    case "low":
                      ss = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ss = "face-worried";
                      break;
                    case "high":
                      ss = "face-dizzy"
                  }
                  const ws = ks instanceof pw.g;
                  let Gs = (0, Ps.i)(us.message);
                  ws ? Gs = Us("general:gameFilesStalled") : us.debugResult.gameServerUnreachable ? Gs = Us((0, rs.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, xs.g)(us.debugResult.joinFailure) && (Gs = Us((0, xs.k)()));
                  Ms = Zs.NotificationProvider.showPromptPopup({
                    icon: ss,
                    title: Qs.L[us.code],
                    subtitle: (0, is.jsxs)(is.Fragment, {
                      children: [Gs, ks instanceof Error && !ws && (0, is.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, is.jsx)(Is.e, {
                          errorString: ks.stack
                        })
                      })]
                    }),
                    confirmText: Us("general:tryAgain"),
                    cancelText: Us("general:cancel")
                  }).getResult().then((ss => !0 === ss))
                }
                Ms.then((ss => {
                  if (ss) {
                    (0, ns.p)(Es);
                    const ss = vw(Os.gameNameWithVariation, Os.lobbyName, Os.review, Ks);
                    "low" === cs ? zs(ss) : (0, gs.reloadBloxd)(ss)
                  }
                })), bs.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), ow()
              } else {
                const {
                  gameNameWithVariation: ws,
                  lobbyName: Gs
                } = ss.getValue();
                ps.current = {
                  gameNameWithVariation: ws,
                  lobbyName: Gs
                };
                const us = vw(ws, Gs, Os.review);
                zs(us, {
                  replace: !0
                })
              }
          })).catch((ss => {
            if (!Pw()) return;
            Cs.j.bo("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const ws = (0, Ss.l)();
            Zs.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, is.jsxs)(is.Fragment, {
                children: [Us("homePage:pleaseCopyError"), (0, is.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, is.jsx)(Is.e, {
                    errorString: ss.stack
                  })
                })]
              }),
              confirmText: Us("general:tryAgain"),
              cancelText: Us("general:cancel")
            }).getResult().then((ss => {
              !0 === ss && (0, gs.reloadBloxd)(vw(Os.gameNameWithVariation, Os.lobbyName, Os.review, ws))
            })), ow()
          })) : "discordLogin" === ws ? ((0, ys.c)(), (0, os.navigateToHomePage)()) : zs(-1))
        }), Pw), () => {
          Zw = !0, Vs.abort()
        }
      }), [ks, Gs.search, Gs.pathname, as]), (0, Es.useEffect)((() => {
        const ss = "inGame" === Rs && (0, Os.g)();
        Vs.disableFullscreen && (0, zs.e)() ? (0, zs.i)() : Vs.disableFullscreen || !(0, zs.h)() || ss || (0, zs.n)({
          automatic: !0
        })
      }), [Rs, Vs]), (0, Es.useEffect)((() => {
        "inGame" === Rs && Yw()
      }), [Rs, Vs]), (0, Es.useEffect)((() => {
        if ("inGame" !== Rs) return;
        const ss = (0, hw.K)(Yw),
          ws = (0, Cs.n)("appManagerUpdated|isTouchScreen", Yw),
          Gs = ((0, hw.B)() && Lw(), (0, hw.K)((ss => {
            ss && Lw()
          })));
        return () => {
          ss(), ws(), Gs()
        }
      }), [Rs]), (0, Es.useEffect)((() => {
        "inGame" !== Rs && ns.e.set({
          openInGameMenuName: null
        })
      }), [Rs]);
      const Xs = function(ss) {
        const ws = (0, ns.l)(ss),
          [Gs, us] = (0, Es.useState)(0),
          [cs, bs] = (0, Es.useState)(!1);
        (0, Ks.i)("gameJoined", (() => {
          (0, ns.l)(ns.e.get("gameState")) && (us((ss => ss + 1)), bs(!0))
        })), (0, Es.useEffect)((() => {
          ws || bs(!1)
        }), [ws]);
        const os = "inGame" === ss;
        return {
          mounted: os || ws && cs,
          shown: os,
          key: Gs
        }
      }(Rs);
      return (0, is.jsx)(is.Fragment, {
        children: Xs.mounted && (0, is.jsx)(cs.InGameUi, {
          shown: Xs.shown
        }, Xs.key)
      })
    }
  },
  7266: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => cs
    });
    var us = Gs(1396),
      ns = Gs(1798);
    async function cs(ss, ws) {
      try {
        return await ns.e.getGame(ss, ws, !0)
      } catch (Gs) {
        if ((0, ns.h)(Gs)) throw Gs;
        return console.error("Failed to get game, asking again", Gs), await ns.e.getGame(ss, ws, !0)
      }
    }
    async function Es(ss) {
      const ws = await fetch(`${us.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ws.status || 403 === ws.status) return null;
      if (!ws.ok) throw new Error(`Failed to download the texture pack (${ws.status})`);
      return await ws.json()
    }
  },
  11520: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Qs,
      d: () => Ms
    });
    var us = Gs(676),
      ns = Gs(838),
      cs = Gs(716),
      Es = Gs(1277),
      Ks = Gs(394),
      bs = Gs(2309),
      os = Gs(2725),
      Zs = Gs(1798),
      Us = Gs(1618),
      Ps = Gs(1315),
      xs = Gs(11514),
      qs = Gs(1817),
      ks = Gs(1840);

    function Qs(ss, ws) {
      const Gs = !0 === ws.debugResult.gameRefused,
        cs = Gs || ws.code === us.p.REQUEST_TO_MATCHMAKING ? (0, xs.m)(ws.message) : null;
      if (null !== cs) return gs(ss, ss((0, xs.u)(cs)), ss(xs.q[cs])), !0;
      if (Gs) return async function(ss) {
        const {
          gameNameWithVariation: ws,
          lobbyName: Gs,
          shownLobbyName: us
        } = bs.gameBridge.latest("connectedGame"), ns = "classic" === ws && (0, Ks.y)(Gs) ? us : await (0, os.g)(ss, ws, Gs);
        return "" !== ns ? ss("general:cantJoinGame", {
          game: ns
        }) : ss("general:cantJoinThisGame")
      }(ss).then((Gs => {
        gs(ss, Gs, ws.message)
      })), !0;
      const {
        joinFailure: Es
      } = ws.debugResult, Zs = "refused" === (null === Es || void 0 === Es ? void 0 : Es.at) ? Es.code : null;
      return Zs === ns.e.reviewLobbyEmpty.code ? (gs(ss, ss("general:cantJoinThisGame"), ns.e.reviewLobbyEmpty.text), !0) : Zs === ns.e.schematicNotPublished.code ? (async function(ss, ws) {
        const Gs = ls(),
          us = await ms(Gs);
        if (null === us || us.gamePublished || !await async function(ss) {
            const ws = await Ps.userContextManager.getCurrentUserContext();
            return !ws.playerHasRank("developer") || ws.getPlayerName() === ss.owner.name
          }(us)) return void gs(ss, ss("general:cantJoinThisGame"), ws);
        await Cs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: us.name
        }), ss("studio:publishInStudio"), Gs)
      }(ss, ws.message), !0) : (Zs === ns.e.schematicBanned.code || Zs === ns.e.customGameTakenDown.code) && (ms(ls()).then((ws => {
        Ms(ss, ws)
      })), !0)
    }

    function Ms(ss, ws) {
      !0 !== (null === ws || void 0 === ws ? void 0 : ws.takenDown) ? gs(ss, ss("general:cantJoinThisGame"), ns.e.customGameTakenDown.text) : Cs(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: ws.name
      }), ss("studio:viewInStudio"), ws.schematicId)
    }

    function ls() {
      return (0, cs.o)(bs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Cs(ss, ws, Gs, us, ns) {
      !0 === await Us.NotificationProvider.showPromptPopup({
        icon: ws,
        title: Gs,
        confirmText: us,
        cancelText: ss("general:cancel")
      }).getResult() && (0, qs.navigatePreserveSearch)((0, ks.r)((0, Es.e)(ns), "manage"))
    }
    async function ms(ss) {
      try {
        return await Zs.e.getGame(await Ps.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (ws) {
        return (0, Zs.h)(ws) || console.error(`Failed to get game ${ss}`, ws), null
      }
    }

    function gs(ss, ws, Gs) {
      Us.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ws,
        subtitle: Gs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  11543: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => Ks
    });
    var us = Gs(824),
      ns = Gs(1998);
    class cs {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, ws)
      }
      markAnswer(ss, ws) {
        this.mark("ahead" === ss ? "phase_ahead_answered" : "phase_own_answered", ws.at);
        const Gs = "ahead" === ss ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ws.askedAt || this.asks.has(Gs) || this.asks.set(Gs, {
          sentAtMs: ws.askedAt,
          readAtMs: ws.at
        })
      }
      arrivals() {
        return us.M.flatMap((ss => {
          const ws = this.asks.get(ss),
            Gs = void 0 === ws ? void 0 : (0, ns.e)(ws.sentAtMs, ws.readAtMs);
          return void 0 === Gs ? [] : [
            [ss, Gs]
          ]
        }))
      }
      marked() {
        return us.M.flatMap((ss => {
          var ws;
          const Gs = null !== (ws = this.marks.get(ss)) && void 0 !== ws ? ws : Es.marks.get(ss);
          return void 0 === Gs ? [] : [
            [ss, Gs]
          ]
        }))
      }
    }
    const Es = new cs;

    function Ks(ss) {
      Es.mark(ss)
    }
  },
  11527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ks,
      h: () => qs,
      l: () => xs,
      n: () => Ps
    });
    const us = {
      reason: "matchNotKept"
    };
    const ns = "replays/m/",
      cs = "A-Za-z0-9_",
      Es = new RegExp(`^${ns.replace(/\//g,"\\/")}\\d{8}\\/[${cs}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Ks = Gs(676),
      bs = Gs(1798),
      os = Gs(110),
      Zs = Gs(1315),
      Us = Gs(11531);

    function Ps() {
      const ss = os.currentUrl.getSearchParam(os.MATCH_REPLAY_PARAM);
      return null === ss ? null : (os.currentUrl.removeSearchParam(os.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Es.test(ss)
      }(ss) ? ss : null)
    }

    function xs() {
      return os.currentUrl.getSearchParam(os.MATCH_REPLAY_PARAM)
    }

    function qs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xs();
      if (null === ws) return ss;
      const Gs = new URL(ss, window.location.origin);
      return Gs.searchParams.set(os.MATCH_REPLAY_PARAM, ws), Gs.pathname + Gs.search + Gs.hash
    }
    async function ks(ss) {
      (0, Us.j)(Us.e.matchDownloading);
      try {
        return {
          bytes: await bs.e.getMatchReplay(await Zs.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (Gs) {
        const ss = Gs instanceof Ks.c && 435 === Gs.httpCode && ("object" === typeof(ws = Gs.responseBody) && null !== ws && ws.reason === us.reason) ? Us.e.matchNotKept : Us.e.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: Gs
        })
      } finally {
        (0, Us.g)(Us.e.matchDownloading)
      }
      var ws
    }
  },
  11531: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => Es,
      g: () => os,
      j: () => Zs,
      n: () => bs
    });
    var us = Gs(25);
    const ns = 1500,
      cs = 1e3,
      Es = {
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
      Ks = new Set(Object.values(Es).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function bs(ss) {
      return ss instanceof Error && Ks.has(ss.message) ? ss.message : void 0
    }

    function os(ss) {
      us.j.bo("hideBottomMessage", ss.text)
    }

    function Zs(ss) {
      var ws;
      const Gs = null !== (ws = ss.timeoutMs) && void 0 !== ws ? ws : "Error" === ss.type ? ns : cs;
      us.j.bo("showBottomMessage", {
        message: ss.text,
        timeoutLength: Gs,
        type: ss.type
      })
    }
  },
  11569: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      e: () => Es,
      i: () => Ks,
      m: () => cs
    });
    let us = Promise.resolve(),
      ns = !1;

    function cs(ss) {
      us = ss, ns = !1;
      const ws = () => {
        us === ss && (ns = !1)
      };
      ss.then(ws, ws)
    }

    function Es() {
      return us
    }

    function Ks() {
      ns = !0
    }

    function bs() {
      return ns
    }
  },
  11554: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => os,
      d: () => cs,
      h: () => Ks,
      l: () => Es,
      n: () => bs
    });
    let us = null,
      ns = 0;

    function cs(ss, ws) {
      return `${ws}\n${null!==ss&&void 0!==ss?ss:""}`
    }

    function Es(ss) {
      null === ss && ns++, us = ss
    }

    function Ks() {
      return ns
    }

    function bs(ss) {
      const ws = us;
      return us = null, null !== ws && ws.key === ss ? ws.settled : null
    }

    function os(ss, ws, Gs, us) {
      let ns = !1;
      const cs = () => {
        null !== ws && !ns && us() && (ns = !0, ws())
      };
      null !== ws && setTimeout(cs, 0), ss.then((ss => {
        cs(), Gs(ss)
      }))
    }
  },
  11538: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      importClientLoad: () => Us,
      loadWasmPlay: () => qs,
      loadWasmPlayAhead: () => ks,
      loadWasmPreviews: () => Qs
    });
    var us = Gs(5490),
      ns = Gs(2872),
      cs = Gs(2657),
      Es = Gs(6517),
      Ks = Gs(4630),
      bs = Gs(6544),
      os = Gs(11543);
    let Zs = null;

    function Us() {
      return Promise.all([Gs.e(101), Gs.e(120), Gs.e(148), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(281), Gs.e(80)]).then((() => Gs(45155)))
    }

    function Ps() {
      return Promise.all([Gs.e(97), Gs.e(101), Gs.e(120), Gs.e(148), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(250), Gs.e(194), Gs.e(313), Gs.e(119), Gs.e(281), Gs.e(264), Gs.e(348), Gs.e(85)]).then((() => Gs(45177)))
    }

    function xs() {
      Promise.all([Gs.e(94), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(120), Gs.e(346), Gs.e(347), Gs.e(116), Gs.e(232), Gs.e(282), Gs.e(264), Gs.e(60)]).then((() => Gs(45292))).catch((() => {}))
    }

    function qs() {
      return Es.b.cancelDownloadForJoin(), (0, Ks.d)(), (0, ns.f)(), (0, bs.c)(), (0, cs.h)(), xs(), Us().then((ss => {
        let {
          startJoinLoad: ws
        } = ss;
        ws()
      }), (() => {})), Zs ??= Ps().then((ss => ((0, os.g)("phase_chunk"), ss.startWasmPlay(), (0, os.g)("phase_start"), ss.followPageUiPack((ss => {
        us.c.showGamePack(ss)
      })), ss)), (ss => {
        throw Zs = null, ss
      })), Zs
    }

    function ks() {
      return xs(), Gs.e(140).then((() => Gs(45333))).catch((() => {})), Ps().then((() => {
        (0, os.g)("phase_chunk")
      }))
    }

    function Qs() {
      return Ps().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  11550: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os,
      d: () => Zs
    });
    var us = Gs(676),
      ns = Gs(2132),
      cs = Gs(5588),
      Es = Gs(6013),
      Ks = Gs(2088);
    const bs = new WeakSet;

    function os(ss) {
      return !0 !== ss.Kc && !(0, Ks.b)(ss.error)
    }

    function Zs(ss) {
      const ws = ss.asError(),
        {
          debugResult: Gs
        } = ws;
      if (bs.has(Gs) || !os(Gs)) return;
      bs.add(Gs), console.log("Failed to join lobby:", ws.message);
      const Ks = "timedOut" === Gs.gameServerUnreachable;
      (0, ns.reportClientError)("matchmake_failed", ws.message, Ks ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : us.p[ws.code]);
      const {
        error: Zs
      } = Gs;
      if (Zs instanceof cs.n && "default" !== Zs.packSource) {
        const ss = (0, Es.f)("js", "game" === Zs.packSource ? "game" : "page", (0, Es.j)(Zs));
        (0, ns.reportClientError)("texture_pack", Zs, ss)
      }
    }
  },
  11514: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => bs,
      i: () => Es,
      k: () => Zs,
      m: () => Us,
      q: () => xs,
      u: () => Ps
    });
    var us = Gs(838),
      ns = Gs(6450);

    function cs(ss) {
      return Es(ss) === us.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Es(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Ks = new Set([us.e.failedConnectionArgs.code, us.e.failedConnectionArgs2.code, us.e.failedConnectionArgs4.code, us.e.failedConnectionArgs5.code]);

    function bs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Ks.has(ss.code)
    }
    let os = 0;

    function Zs() {
      return os++, 1 === os ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Us(ss) {
      var ws;
      return null !== (ws = Object.keys(ns.b).find((ws => ns.b[ws] === ss))) && void 0 !== ws ? ws : null
    }

    function Ps(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const xs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11571: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es
    });
    var us = Gs(22),
      ns = Gs(1155),
      cs = Gs(100);

    function Es() {
      const ss = us.e.get("clientEscMenuOptions");
      return us.e.get("isTouchScreen") || (0, cs.isMobile)() ? (0, ns.I)(ss) : ss.mouseSensitivity
    }
  },
  11508: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => os,
      i: () => bs
    });
    var us = Gs(418);

    function ns(ss) {
      if (!ss.startsWith("{")) return ss;
      let ws;
      try {
        ws = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, us.We)(ss)) return !1;
        const {
          params: ws
        } = ss;
        return void 0 === ws || "object" === typeof ws && null !== ws && Object.values(ws).every((ss => "string" === typeof ss))
      }(ws) ? ws : ss
    }
    var cs = Gs(1389),
      Es = Gs(1436);

    function Ks(ss) {
      return (0, cs.z)(Es.f.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function bs(ss) {
      const ws = ns(ss);
      return "string" === typeof ws ? ws : Ks(ws)
    }

    function os(ss) {
      const ws = ns(ss);
      return "string" === typeof ws ? ws : Ks({
        translationKey: "moderation:kicked",
        params: {
          reason: Ks(ws)
        }
      })
    }
  },
  11561: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ps,
      e: () => bs,
      g: () => os,
      i: () => Us,
      k: () => xs
    });
    var us = Gs(676),
      ns = Gs(1428),
      cs = Gs(2128);
    const Es = 5e3;

    function Ks(ss) {
      return ss.code !== us.p.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.Kc ? null : void 0 !== ss.debugResult.error ? (0, cs.c)(ss.debugResult.error) ? "unreachable" : null : ss.message === us.s || ss.message === us.o ? "noServer" : null
    }

    function bs(ss, ws) {
      return ns.b.errorWithCode(ss, us.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ws && Number.isFinite(ws) ? {
          retryAfterMs: ws
        } : {}
      })
    }

    function os(ss) {
      return ns.b.errorWithCode(String(ss), us.p.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const Zs = new WeakSet;

    function Us(ss) {
      Zs.add(ss)
    }
    class Ps {
      constructor(ss, ws) {
        this.joinSignal = ss, this.onWaiting = ws, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Zs.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Gs = function(ss, ws) {
            let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const us = Math.min(Math.max(ss * 2 ** ws, 2e3), 15e3);
            return Math.round(us * (.75 + .5 * Gs()))
          }(ss, null === ws ? this.restartWaits : this.transientWaits),
          us = performance.now();
        let ns;
        return null === ws ? (this.deadline ??= us + 18e4, ns = this.deadline) : (this.transientDeadline ??= ws + 6e4, ns = this.transientDeadline), us + Gs > ns ? "over" : (null === ws ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, ws) {
            if (ws.aborted) return Promise.resolve(!1);
            return new Promise((Gs => {
              const us = () => {
                  clearTimeout(ns), Gs(!1)
                },
                ns = setTimeout((() => {
                  ws.removeEventListener("abort", us), Gs(!0)
                }), ss);
              ws.addEventListener("abort", us, {
                once: !0
              })
            }))
          }(Gs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function xs(ss, ws, Gs) {
      let us = ss,
        cs = !1;
      for (;;) {
        var bs;
        if (!us.result.isError()) return Gs.placed(), us;
        const ss = us.result.asError(),
          {
            retryAfterMs: os,
            ...Zs
          } = ss.debugResult,
          Us = void 0 === os ? Ks(ss) : null;
        if (void 0 === os && null === Us) return us;
        const Ps = await Gs.waitToAskAgain(null !== os && void 0 !== os ? os : Es, null === Us ? null : null !== (bs = us.askedAt) && void 0 !== bs ? bs : us.at);
        if ("left" === Ps) return null;
        if ("over" === Ps) {
          if (null !== Us && !cs) return us;
          return {
            result: ns.b.errorWithCode(ss.message, ss.code, {
              ...Zs,
              serverWaitEnded: !0
            }),
            at: us.at,
            askedAt: us.askedAt
          }
        }
        cs ||= null !== Us, us = await ws("unreachable" === Us)
      }
    }
  },
  7326: (ss, ws, Gs) => {
    function us(ss, ws) {
      return Es(ss, ws)
    }

    function ns(ss, ws) {
      return Es(cs(ss), cs(ws))
    }

    function cs(ss) {
      var ws, Gs, us, ns, cs;
      return {
        textureOverrides: null !== (ws = ss.textureOverrides) && void 0 !== ws ? ws : {},
        modelOverrides: null !== (Gs = ss.modelOverrides) && void 0 !== Gs ? Gs : {},
        skyBoxes: null !== (us = ss.skyBoxes) && void 0 !== us ? us : {},
        customCss: null !== (ns = ss.customCss) && void 0 !== ns ? ns : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cs = ss.animations) && void 0 !== cs ? cs : {}
      }
    }

    function Es(ss, ws) {
      if (ss === ws) return !0;
      if ("object" !== typeof ss || "object" !== typeof ws || null === ss || null === ws || Array.isArray(ss) !== Array.isArray(ws)) return !1;
      const Gs = ss,
        us = ws,
        ns = Object.keys(Gs);
      return ns.length === Object.keys(us).length && ns.every((ss => Object.prototype.hasOwnProperty.call(us, ss) && Es(Gs[ss], us[ss])))
    }
    Gs.d(ws, {
      b: () => ns,
      f: () => us
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);