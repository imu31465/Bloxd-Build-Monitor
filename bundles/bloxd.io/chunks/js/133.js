export const id = 133;
export const ids = [133, 192];
export const modules = {
  10897: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => rM
    });
    var Ps = qs(1867),
      as = qs(25),
      Ys = qs(6033),
      bs = qs(60),
      gs = qs(1777);
    var vs = qs(2375),
      Fs = qs(1855),
      zs = qs(1666),
      Xs = qs(1467),
      ds = qs(10905),
      os = qs(10910),
      Bs = qs(10919),
      Os = qs(5916),
      is = qs(753),
      Ds = qs(1377),
      ts = qs(1462),
      Gs = qs(28),
      Zs = qs(1504),
      Us = qs(2114),
      Qs = qs(90),
      Ws = qs(830),
      Es = qs(2615),
      cs = qs(1644),
      Ss = qs(1770),
      ps = qs(5261),
      Hs = qs(5874),
      Ks = qs(5645),
      ns = qs(5573),
      Is = qs(5084),
      ks = qs(3721),
      xs = qs(105),
      Ls = qs(10926),
      Ts = qs(107),
      ls = qs(429),
      As = qs(782),
      fs = qs(5607),
      Rs = qs(422),
      ys = qs(5131),
      Cs = qs(2713),
      es = qs(4989),
      hs = qs(1673),
      Ns = qs(1796),
      us = qs(6691),
      Vs = qs(1831),
      ws = qs(10937),
      rs = qs(4688),
      ms = qs(1552);

    function sM() {
      (0, bs.useEffect)((() => {
        rs.h.skipPlayWait()
      }), [])
    }

    function MM(ss) {
      let {
        onApply: Ms,
        onSkip: qs
      } = ss;
      const {
        t: Ps
      } = (0, Xs.H)();
      return sM(), (0, ms.jsx)(hs.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, ms.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Ps("customTexturePack:downloadPrompt"), (0, ms.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Ps("customTexturePack:authorWarning")
          }), (0, ms.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Ps("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Ms
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: qs
        }
      })
    }

    function qM(ss) {
      let {
        onRetry: Ms,
        onSkip: qs
      } = ss;
      return sM(), (0, ms.jsx)(hs.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Ms
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: qs
        }
      })
    }
    async function PM(ss, Ms) {
      let qs = !1;
      const Ps = zs.NotificationProvider.showCustomPopup({
          body: Ms => ss((() => {
            qs = !0, Ms()
          }), Ms),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        as = () => {
          Ps.tearDownNotification()
        };
      return null === Ms || void 0 === Ms || Ms.addEventListener("abort", as, {
        once: !0
      }), await Ps.getResult(), null === Ms || void 0 === Ms || Ms.removeEventListener("abort", as), qs && !(null !== Ms && void 0 !== Ms && Ms.aborted)
    }

    function aM(ss) {
      return PM(((ss, Ms) => (0, ms.jsx)(qM, {
        onRetry: ss,
        onSkip: Ms
      })), ss)
    }

    function YM() {
      return PM(((ss, Ms) => (0, ms.jsx)(MM, {
        onApply: ss,
        onSkip: Ms
      })))
    }
    YM.failed = (ss, Ms) => (0, Vs.f)(Ms) ? Promise.resolve(!1) : aM();
    let bM = {
      wanted: !1
    };
    let gM = null;

    function vM(ss) {
      ss.setGamePackConfirm(YM), gM = ss
    }
    var FM = qs(2673),
      zM = qs(36),
      XM = qs(5093),
      dM = qs(6770);
    const oM = 1e4;
    async function BM(ss, Ms) {
      const qs = await (0, us.b)(Ms);
      if (qs) return {
        pack: qs,
        key: Ms
      };
      const Ps = await Ds.userContextManager.getCurrentUserContext(),
        as = (await Vs.e.getGame(Ps, ss, !0)).customTexturePackKey;
      if (!as) return null;
      const Ys = await (0, us.b)(as);
      if (!Ys) throw new Error("The texture pack could not be found");
      return {
        pack: Ys,
        key: as
      }
    }

    function OM(ss) {
      let {
        schematicId: Ms,
        texturePackKey: qs,
        fetched: Ps,
        onClose: as
      } = ss;
      const [Ys, gs] = (0, bs.useState)("prompt"), [vs, Fs] = (0, bs.useState)(null), zs = (0, FM.c)();

      function Xs() {
        as()
      }
      return "prompt" === Ys ? (0, ms.jsx)(MM, {
        onApply: async function() {
          gs("downloading");
          try {
            const ss = null !== Ps && void 0 !== Ps ? Ps : await BM(Ms, qs);
            if (!zs.current) return;
            if (!ss) return void as();
            if ((0, ys.h)(ss.pack)) return void gs("refused");
            const Ys = es.b.toJson(),
              bs = es.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (es.b.setFromJson(ss.pack, "customGame"), await es.b.saveTemporaryTexturePack(ss.key), zs.current) return void(0, Us.reloadBloxd)();
            es.b.setFromJson(Ys, bs), await (0, XM.r)(zM.f)
          } catch (ss) {
            Fs(ss instanceof Error ? ss.message : String(ss)), gs("error")
          }
        },
        onSkip: Xs
      }) : "downloading" === Ys ? (0, ms.jsx)(hs.i, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, ms.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, ms.jsx)(Ns.c, {
            showFace: !0
          })
        })
      }) : "error" === Ys ? (0, ms.jsx)(hs.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: vs,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Xs
        }
      }) : "refused" === Ys ? (0, ms.jsx)(hs.i, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Xs
        }
      }) : null
    }
    async function JM(ss, Ms) {
      await es.b.indexedDbValuesAreLoaded();
      const qs = await Ds.userContextManager.getCurrentUserContext(),
        Ps = (0, As.u)(ss);
      let as;
      try {
        as = await (0, us.d)(qs, Ps)
      } catch (Fs) {
        return console.error("Failed to get game", Fs), void(null !== Ms && void 0 !== Ms && Ms.aborted || (0, Vs.f)(Fs) || es.b.isUsingCustomGameTexturePack(Ps) || !await aM(Ms) || await JM(ss, Ms))
      }
      if (null !== Ms && void 0 !== Ms && Ms.aborted) return;
      const Ys = as.customTexturePackKey;
      if (!Ys) return void(es.b.isUsingTemporaryTexturePack() && ((0, Us.reloadBloxd)(), await new Promise((() => {}))));
      if (es.b.isUsingTemporaryTexturePack() && es.b.getTemporaryTexturePackSource() === Ys) return;
      let bs;
      if (!es.b.isUsingTemporaryTexturePack() && es.b.getId() === Cs.l.CUSTOM) {
        let ss, qs;
        try {
          ss = await Promise.race([BM(Ps, Ys), new Promise((ss => {
            qs = window.setTimeout(ss, oM)
          }))])
        } catch (Fs) {
          console.error("Failed to fetch the game's texture pack to compare", Fs)
        } finally {
          window.clearTimeout(qs)
        }
        if (null !== Ms && void 0 !== Ms && Ms.aborted || null === ss) return;
        if (void 0 !== ss && !(0, ys.h)(ss.pack) && (0, dM.e)(ss.pack, es.b.toJson())) return void es.b.noteOwnPackIsGamePack(ss.key);
        bs = ss
      }
      const gs = zs.NotificationProvider.showCustomPopup({
          body: ss => (0, ms.jsx)(OM, {
            schematicId: Ps,
            texturePackKey: Ys,
            fetched: bs,
            onClose: ss
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        vs = () => {
          gs.tearDownNotification()
        };
      null === Ms || void 0 === Ms || Ms.addEventListener("abort", vs, {
        once: !0
      }), await gs.getResult(), null === Ms || void 0 === Ms || Ms.removeEventListener("abort", vs)
    }
    var iM = qs(4095),
      DM = qs(5590),
      tM = qs(5559),
      GM = qs(2200),
      ZM = qs(10942),
      UM = qs(2168),
      QM = qs(10948),
      WM = qs(2685),
      EM = qs(10950),
      cM = qs(5325);
    class SM extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var pM = qs(6097),
      HM = qs(10954),
      KM = qs(1576),
      nM = qs(2111),
      IM = qs(1048),
      kM = qs(10959),
      xM = qs(1200),
      LM = qs(1825),
      TM = qs(1222),
      lM = qs(2748),
      AM = qs(964);

    function fM() {
      !(0, AM.j)("portrait_fov_v1") && (0, TM.l)() && ((0, AM.p)("portrait_fov_v1"), (0, lM.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, LM.flushClientAnalyticsEvents)())
    }
    var RM = qs(1191);

    function yM(ss, Ms, qs) {
      let Ps = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ls.j)();
      const as = (0, Ls.h)((0, xs.e)(ss, Ms), Ps);
      return void 0 === qs ? as : (0, xs.o)(as, qs)
    }

    function CM() {
      const ss = as.d.get("clientEscMenuOptions");
      vs.gameBridge.send("setLookSensitivity", as.d.get("isTouchScreen") ? (0, xM.G)(ss) : ss.mouseSensitivity)
    }
    const eM = 45e3;

    function hM(ss) {
      return Os.b.setupDiscordLobby(ss, "classic").then((() => ({
        next: "matchmake",
        discordContext: ss
      }))).catch((ss => (console.error("Failed to setup discord lobby", ss), {
        next: "back"
      })))
    }

    function NM(ss) {
      switch (ss.next) {
        case "joinWithContext":
          return hM(ss.discordContext);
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

    function uM(ss) {
      if (null === ss || void 0 === ss || !ss.isError()) return !1;
      const Ms = ss.asError();
      return Ms.code === is.h.REQUEST_TO_MATCHMAKING && !(0, nM.e)(Ms.debugResult.error)
    }

    function VM(ss) {
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isError()) && !0 === ss.asError().debugResult.serverWaitEnded
    }
    async function wM(ss, Ms, qs, Ps) {
      const bs = (0, pM.J)(Ms);
      async function gs(ss, Ms, qs, gs) {
        if (gs.aborted) return null;
        null === as.d.get("gameEntrySource") && (0, as.l)("directPlayUrl"), IM.J && (0, ws.loadWasmPlay)().catch((() => {})), as.d.set({
          gameState: "findingLobby"
        }), Gs.l.ez("loadingScreenState", "loadingPage:findingLobby");
        const Fs = await Ds.userContextManager.getCurrentUserContext();
        Fs.playerHasRank("admin") || vs.gameBridge.send("setRequestedReview", null), vs.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Ms,
          discordContext: ss instanceof ls.i ? ss.getSerialisableParams() : null
        });
        const zs = rs.h.playInputAt();
        (0, GM.i)(null !== zs && void 0 !== zs ? zs : performance.now()), Ps.fromTap = null !== zs, Ps.mark("phase_join_started");
        const Xs = await async function(ss, Ms, qs, Ps, as, bs, gs) {
          try {
            await (0, RM.l)(Ys.reqLibsLoadedPromise, eM, "Required libraries timed out")
          } catch (vs) {
            const ss = vs instanceof RM.f ? `Required libraries still loading after ${eM/1e3} s: ${(0,Ys.requiredLibsPending)().join(", ")}` : vs.toString();
            return Zs.b.errorWithCode(ss, is.h.LOAD_REQUIRED_LIBS, {
              error: vs,
              severity: "medium"
            })
          }
          return Gs.l.ez("matchmakeAndPlayStepCompleted", {
            step: is.h.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), gs.mark("phase_libs"), (0, Ys.matchmakeAndPlayMaybeUnloaded)(ss, Ms, qs, Ps, as, bs, gs)
        }(ss, Ms, qs, Fs, gs, bs, Ps), ds = Xs.isError() ? Xs.asError() : null;
        if (gs.aborted) return ds && (0, QM.c)(Xs), vs.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== ds && void 0 !== ds && ds.debugResult.PM) return console.log("Join cancelled:", ds.message), null;
        if (ds) return Xs;
        const {
          gameNameWithVariation: os,
          lobbyName: Bs
        } = Xs.getValue();
        return CM(), (0, KM.Z)().setGameViewShown(!0), Fs.recordJoin(os, Bs), (0, fs.g)(os), (0, cs.O)(), Xs
      }
      return bs && (0, as.l)("updateRejoin"), (0, WM.j)((async as => {
        Ps.mark("phase_prepared");
        const Ys = ts.k.waitOnCheckFromPlay();
        try {
          var Fs;
          let Ps = ss,
            Ys = await gs(Ps, Ms, qs, as);
          for (let ss = 0; bs && ss < pM.n; ss++) {
            if (VM(Ys)) {
              if ("string" !== typeof Ps || !(0, Rs.I)(Ps)) break;
              ss = pM.n - 1, (0, HM.o)(as)
            }
            if (!uM(Ys) || !await (0, pM.N)((0, pM.u)(ss), as)) break;
            Ps = (0, pM.y)(Ps, ss + 1, "string" === typeof Ps && (0, Rs.I)(Ps)), Ys = await gs(Ps, Ms, qs, as)
          }
          return null !== (Fs = Ys) && void 0 !== Fs && Fs.isError() && (0, QM.c)(Ys), Ys
        } catch (zs) {
          if ((0, UM.reportClientError)("matchmake_failed", zs, "unexpected"), vs.gameBridge.send("leaveGame", {
              reloadPath: as.aborted ? null : "/"
            }), as.aborted) return null;
          throw zs
        } finally {
          Ys()
        }
      }), (async ss => {
        var qs;
        if (bs) return;
        const Ps = (0, cs.G)();
        null !== Ps && (await Ps, ss.aborted) || (null !== (qs = Ts.c[Ms]) && void 0 !== qs && qs.playAdBeforeMatchmaking ? (rs.h.skipPlayWait(), await new Promise((ss => {
          (0, cs.cb)((() => {
            ss(!0)
          }), "video_start")
        }))) : (0, cs.cb)((() => {}), "video_start"))
      }))
    }

    function rM() {
      const {
        t: ss
      } = (0, Xs.H)(), Ms = (0, Fs.useNavigatePreserveSearch)(), qs = (0, Ps.y)(), Os = (0, Ps.G)(), ts = (0, bs.useRef)({
        t: ss,
        navigate: Ms
      });
      ts.current = {
        t: ss,
        navigate: Ms
      };
      const xs = (0, bs.useRef)("");
      xs.current = qs.pathname + qs.search;
      const {
        gameState: ls,
        clientEscMenuOptions: fs
      } = (0, as.p)(["gameState", "clientEscMenuOptions"]), ys = (0, bs.useRef)(null), Cs = (0, bs.useRef)(!1), es = (0, bs.useRef)(!1), [hs, Ns] = (0, bs.useState)(0);
      var us;
      (0, gs.f)(KM.c, (() => {
        es.current = !0, Ns((ss => ss + 1))
      })), (0, bs.useEffect)((() => () => {
        Gs.l.ez("leftPlayPage")
      }), []), (0, WM.n)(), (0, WM.q)(), us = IM.J, (0, bs.useEffect)((() => {
        if (!us) return;
        let ss = !0;
        return (0, ws.loadWasmPlay)().then((Ms => {
          ss && vM(Ms)
        })).catch((() => {})), () => {
          var Ms;
          ss = !1, bM.wanted = !1, null === (Ms = gM) || void 0 === Ms || Ms.setGamePackConfirm(null), gM = null
        }
      }), [us]), (0, bs.useEffect)((() => {
        var ss, Ms, Ps, bs;
        (0, Ys.needGameClientNow)();
        const gs = es.current;
        es.current = !1;
        const {
          t: Xs,
          navigate: Ss
        } = ts.current, ps = (0, iM.l)(Os, qs.search);
        if (Os.lobbyName && !new URLSearchParams(qs.search).has("lobby")) return void Ss(yM(ps.gameNameWithVariation, ps.lobbyName, ps.review), {
          replace: !0
        });
        let ls = Promise.resolve({
          next: "matchmake"
        });
        const fs = new AbortController,
          hs = (0, iM.g)(qs.pathname, ps.lobbyName, as.d.get("discordContext"));
        if (qs.pathname === iM.d) {
          if (null === hs) return void Ss("/")
        } else if (!ps.gameNameWithVariation || !(0, Rs.G)(ps.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${ps.gameNameWithVariation}`), void Ss(-1);
        const Ns = ys.current;
        if (!gs && null !== Ns && ps.gameNameWithVariation === Ns.gameNameWithVariation && ps.lobbyName === Ns.lobbyName) return;
        if (vs.gameBridge.latest("connectedGame").replay) return void(0, WM.g)(null);
        if ("releaseCountdown" === (null === (ss = (0, ks.i)(ps.gameNameWithVariation)) || void 0 === ss ? void 0 : ss.type)) return console.error(`Game hasn't been released yet: ${ps.gameNameWithVariation}`), void Ss(-1);
        null !== hs ? ls = hM(hs) : (0, Ws.isDiscordClient)() && (0, iM.h)(ps.lobbyName) && (ls = (0, iM.j)(ps.lobbyName, {
          getActivitySdk: () => cs.m.discordActivity(),
          getUserContext: () => Ds.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: DM.c
        }).then(NM, (() => ({
          next: "matchmake"
        }))));
        const us = Cs.current;
        Cs.current = !1, (0, cs.J)(), vs.gameBridge.send("setRequestedReview", null !== (Ms = ps.review) && void 0 !== Ms ? Ms : null), as.d.set({
          gameState: "loadingScreen"
        });
        const Vs = function() {
            bM.wanted = !1;
            const ss = {
              wanted: !0
            };
            return bM = ss, () => ss.wanted
          }(),
          sM = new ZM.d,
          MM = ps.gameNameWithVariation,
          qM = void 0 !== MM && (0, As.o)(MM);
        let PM = Promise.resolve();
        if (MM && (IM.J || qM)) {
          const ss = (IM.J ? Promise.all([(0, ws.loadWasmPlay)(), Ds.userContextManager.getCurrentUserContext()]).then((ss => {
            let [Ms, qs] = ss;
            if (sM.mark("phase_pack_begin"), Vs()) return vM(Ms), Ms.packForGame(MM, qs, Vs)
          })) : JM(MM, fs.signal)).catch((ss => {
            console.error("Failed to check for custom texture pack", ss)
          })).then((() => {
            sM.mark("phase_pack")
          }));
          PM = ss;
          const Ms = IM.J && !qM ? (0, ws.loadWasmPlay)().catch((() => {})) : ss,
            qs = ls;
          ls = Ms.then((() => qs))
        }
        IM.J && (0, kM.g)(PM);
        const aM = {
          wasm: IM.J,
          game: ps.gameNameWithVariation,
          custom: qM,
          lobbyName: null !== (Ps = ps.lobbyName) && void 0 !== Ps ? Ps : null,
          direct: null !== ps.directJoinVmUrl && void 0 !== ps.directJoinVmUrl,
          discord: null !== hs || (0, iM.h)(ps.lobbyName),
          adBeforeMatchmaking: void 0 !== MM && !0 === (null === (bs = Ts.c[MM]) || void 0 === bs ? void 0 : bs.playAdBeforeMatchmaking),
          afterAnother: null !== ys.current || (0, WM.c)()
        };
        (0, EM.i)(null), (0, cM.c)();
        const YM = !(gM = aM).wasm || void 0 === gM.game || gM.custom || gM.direct || gM.discord || gM.adBeforeMatchmaking || gM.afterAnother ? null : () => {
          (0, GM.f)(function() {
            var ss;
            return null !== (ss = rs.h.playInputAt()) && void 0 !== ss ? ss : performance.now()
          }()),
          function(ss, Ms, qs, Ps) {
            const as = (0, EM.g)();
            Ys.matchmakingLibrariesPromise.then((ss => {
              var qs;
              null === (qs = ss.loadGameAheadOfCode) || void 0 === qs || qs.call(ss, Ms, Ps)
            })).catch((() => {})), (0, EM.i)({
              key: (0, EM.e)(ss, Ms),
              settled: Promise.all([Ys.matchmakingLibrariesPromise, Ds.userContextManager.getCurrentUserContext()]).then((Ps => {
                let [Ys, bs] = Ps;
                if ((0, EM.g)() !== as) throw new SM;
                if (void 0 === Ys.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return qs.mark("phase_ahead_sent"), Ys.matchmakeForAhead(ss, Ms, bs).then((ss => (qs.mark("phase_ahead_answered", ss.at), ss)))
              })).catch((ss => ({
                result: ss instanceof SM ? Zs.b.errorWithCode(ss.message, is.h.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  PM: !0
                }) : Zs.b.errorWithCode(String(ss), is.h.REQUEST_TO_MATCHMAKING, {
                  error: ss,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(aM.lobbyName, aM.game, sM, oM)
        };
        var gM;
        const FM = null !== ys.current;
        ys.current = null, (0, WM.g)(null);
        const zM = () => {
          us || vs.gameBridge.latest("connectedGame").review ? (0, Fs.navigateToHomePage)() : (Cs.current = FM, Ss(-1))
        };
        let XM = !1;
        const dM = qs.pathname + qs.search,
          oM = () => !XM && xs.current === dM;
        return (0, EM.b)(ls, YM, (ss => {
          let {
            next: Ms,
            discordContext: qs
          } = ss;
          oM() && (sM.mark("phase_gate"), "matchmake" === Ms ? wM(null !== qs && void 0 !== qs ? qs : ps.lobbyName, qs ? "classic" : ps.gameNameWithVariation, ps.directJoinVmUrl, sM).then((ss => {
            if (null !== ss && oM())
              if (ss.isError()) {
                var Ms, qs;
                const Ps = ss.asError(),
                  Ys = null !== (Ms = Ps.debugResult.severity) && void 0 !== Ms ? Ms : "high";
                if (Gs.l.ez("joinFailed", {
                    step: null !== (qs = Ps.code) && void 0 !== qs ? qs : null,
                    severity: Ys
                  }), (0, nM.e)(Ps.debugResult.error)) return void nM.g.reload();
                if (Ps.code === is.h.SHADER_PACK) return void(0, tM.b)(Ps.message, Ss);
                const bs = as.d.get("gameEntrySource"),
                  gs = (0, Ls.j)(),
                  Fs = Ps.code === is.h.INITIALISE_WEBGL ? (0, Ks.d)() : null,
                  {
                    error: Os
                  } = Ps.debugResult;
                let Ds;
                if ((0, Bs.c)(Xs, Ps)) Ds = Promise.resolve(!1);
                else if (null !== Fs) Ds = (0, Ks.l)(Fs);
                else if (Os instanceof Is.m) Ds = (0, ns.f)(Os);
                else {
                  let ss;
                  switch (Ys) {
                    case "low":
                      ss = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ss = "face-worried";
                      break;
                    case "high":
                      ss = "face-dizzy"
                  }
                  const Ms = Os instanceof RM.f;
                  let qs = (0, ds.h)(Ps.message);
                  Ms ? qs = Xs("general:gameFilesStalled") : Ps.debugResult.gameServerUnreachable ? qs = Xs((0, Qs.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, os.c)(Ps.debugResult.joinFailure) && (qs = Xs((0, os.g)()));
                  Ds = zs.NotificationProvider.showPromptPopup({
                    icon: ss,
                    title: is.B[Ps.code],
                    subtitle: (0, ms.jsxs)(ms.Fragment, {
                      children: [qs, Os instanceof Error && !Ms && (0, ms.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, ms.jsx)(Hs.b, {
                          errorString: Os.stack
                        })
                      })]
                    }),
                    confirmText: Xs("general:tryAgain"),
                    cancelText: Xs("general:cancel")
                  }).getResult().then((ss => !0 === ss))
                }
                Ds.then((ss => {
                  if (ss) {
                    (0, as.l)(bs);
                    const ss = yM(ps.gameNameWithVariation, ps.lobbyName, ps.review, gs);
                    "low" === Ys ? Ss(ss) : (0, Us.reloadBloxd)(ss)
                  }
                })), vs.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), zM()
              } else {
                const {
                  gameNameWithVariation: Ms,
                  lobbyName: qs
                } = ss.getValue();
                ys.current = {
                  gameNameWithVariation: Ms,
                  lobbyName: qs
                };
                const Ps = yM(Ms, qs, ps.review);
                Ss(Ps, {
                  replace: !0
                })
              }
          })).catch((ss => {
            if (!oM()) return;
            Gs.l.ez("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Ms = (0, Ls.j)();
            zs.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, ms.jsxs)(ms.Fragment, {
                children: [Xs("homePage:pleaseCopyError"), (0, ms.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, ms.jsx)(Hs.b, {
                    errorString: ss.stack
                  })
                })]
              }),
              confirmText: Xs("general:tryAgain"),
              cancelText: Xs("general:cancel")
            }).getResult().then((ss => {
              !0 === ss && (0, Us.reloadBloxd)(yM(ps.gameNameWithVariation, ps.lobbyName, ps.review, Ms))
            })), zM()
          })) : "discordLogin" === Ms ? ((0, Es.d)(), (0, Fs.navigateToHomePage)()) : Ss(-1))
        }), oM), () => {
          XM = !0, fs.abort()
        }
      }), [Os, qs.search, qs.pathname, hs]), (0, bs.useEffect)((() => {
        const ss = "inGame" === ls && (0, ps.h)();
        fs.disableFullscreen && (0, Ss.f)() ? (0, Ss.m)() : fs.disableFullscreen || !(0, Ss.j)() || ss || (0, Ss.r)({
          automatic: !0
        })
      }), [ls, fs]), (0, bs.useEffect)((() => {
        "inGame" === ls && CM()
      }), [ls, fs]), (0, bs.useEffect)((() => {
        if ("inGame" !== ls) return;
        const ss = (0, xM.K)(CM),
          Ms = ((0, xM.z)() && fM(), (0, xM.K)((ss => {
            ss && fM()
          })));
        return () => {
          ss(), Ms()
        }
      }), [ls]), (0, bs.useEffect)((() => {
        "inGame" !== ls && as.d.set({
          openInGameMenuName: null
        })
      }), [ls]);
      const Vs = function(ss) {
        const Ms = (0, as.k)(ss),
          [qs, Ps] = (0, bs.useState)(0),
          [Ys, vs] = (0, bs.useState)(!1);
        (0, gs.f)("gameJoined", (() => {
          (0, as.k)(as.d.get("gameState")) && (Ps((ss => ss + 1)), vs(!0))
        })), (0, bs.useEffect)((() => {
          Ms || vs(!1)
        }), [Ms]);
        const Fs = "inGame" === ss;
        return {
          mounted: Fs || Ms && Ys,
          shown: Fs,
          key: qs
        }
      }(ls);
      return (0, ms.jsx)(ms.Fragment, {
        children: Vs.mounted && (0, ms.jsx)(Ys.InGameUi, {
          shown: Vs.shown
        }, Vs.key)
      })
    }
  },
  6691: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      d: () => Ys
    });
    var Ps = qs(1480),
      as = qs(1831);
    async function Ys(ss, Ms) {
      try {
        return await as.e.getGame(ss, Ms, !0)
      } catch (qs) {
        if ((0, as.f)(qs)) throw qs;
        return console.error("Failed to get game, asking again", qs), await as.e.getGame(ss, Ms, !0)
      }
    }
    async function bs(ss) {
      const Ms = await fetch(`${Ps.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Ms.status || 403 === Ms.status) return null;
      if (!Ms.ok) throw new Error(`Failed to download the texture pack (${Ms.status})`);
      return await Ms.json()
    }
  },
  10919: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => Ds
    });
    var Ps = qs(753),
      as = qs(902),
      Ys = qs(782),
      bs = qs(1326),
      gs = qs(422),
      vs = qs(2375),
      Fs = qs(3721),
      zs = qs(1831),
      Xs = qs(1666),
      ds = qs(1377),
      os = qs(10910),
      Bs = qs(1855),
      Os = qs(1880);

    function is(ss, Ms) {
      const qs = !0 === Ms.debugResult.gameRefused,
        Ys = qs || Ms.code === Ps.h.REQUEST_TO_MATCHMAKING ? (0, os.h)(Ms.message) : null;
      if (null !== Ys) return Us(ss, ss((0, os.m)(Ys)), ss(os.k[Ys])), !0;
      if (qs) return async function(ss) {
        const {
          gameNameWithVariation: Ms,
          lobbyName: qs,
          shownLobbyName: Ps
        } = vs.gameBridge.latest("connectedGame"), as = "classic" === Ms && (0, gs.C)(qs) ? Ps : await (0, Fs.h)(ss, Ms, qs);
        return "" !== as ? ss("general:cantJoinGame", {
          game: as
        }) : ss("general:cantJoinThisGame")
      }(ss).then((qs => {
        Us(ss, qs, Ms.message)
      })), !0;
      const {
        joinFailure: bs
      } = Ms.debugResult, zs = "refused" === (null === bs || void 0 === bs ? void 0 : bs.at) ? bs.code : null;
      return zs === as.b.reviewLobbyEmpty.code ? (Us(ss, ss("general:cantJoinThisGame"), as.b.reviewLobbyEmpty.text), !0) : zs === as.b.schematicNotPublished.code ? (async function(ss, Ms) {
        const qs = ts(),
          Ps = await Zs(qs);
        if (null === Ps || Ps.gamePublished || !await async function(ss) {
            const Ms = await ds.userContextManager.getCurrentUserContext();
            return !Ms.playerHasRank("developer") || Ms.getPlayerName() === ss.owner.name
          }(Ps)) return void Us(ss, ss("general:cantJoinThisGame"), Ms);
        await Gs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: Ps.name
        }), ss("studio:publishInStudio"), qs)
      }(ss, Ms.message), !0) : (zs === as.b.schematicBanned.code || zs === as.b.customGameTakenDown.code) && (Zs(ts()).then((Ms => {
        Ds(ss, Ms)
      })), !0)
    }

    function Ds(ss, Ms) {
      !0 !== (null === Ms || void 0 === Ms ? void 0 : Ms.takenDown) ? Us(ss, ss("general:cantJoinThisGame"), as.b.customGameTakenDown.text) : Gs(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: Ms.name
      }), ss("studio:viewInStudio"), Ms.schematicId)
    }

    function ts() {
      return (0, Ys.u)(vs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Gs(ss, Ms, qs, Ps, as) {
      !0 === await Xs.NotificationProvider.showPromptPopup({
        icon: Ms,
        title: qs,
        confirmText: Ps,
        cancelText: ss("general:cancel")
      }).getResult() && (0, Bs.navigatePreserveSearch)((0, Os.v)((0, bs.e)(as), "manage"))
    }
    async function Zs(ss) {
      try {
        return await zs.e.getGame(await ds.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (Ms) {
        return (0, zs.f)(Ms) || console.error(`Failed to get game ${ss}`, Ms), null
      }
    }

    function Us(ss, Ms, qs) {
      Xs.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Ms,
        subtitle: qs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  10942: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => as,
      f: () => bs
    });
    var Ps = qs(891);
    class as {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Ms)
      }
      marked() {
        return Ps.F.flatMap((ss => {
          var Ms;
          const qs = null !== (Ms = this.marks.get(ss)) && void 0 !== Ms ? Ms : Ys.marks.get(ss);
          return void 0 === qs ? [] : [
            [ss, qs]
          ]
        }))
      }
    }
    const Ys = new as;

    function bs(ss) {
      Ys.mark(ss)
    }
  },
  10926: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Os,
      h: () => Bs,
      j: () => os,
      l: () => ds
    });
    const Ps = {
      reason: "matchNotKept"
    };
    const as = "replays/m/",
      Ys = "A-Za-z0-9_",
      bs = new RegExp(`^${as.replace(/\//g,"\\/")}\\d{8}\\/[${Ys}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var gs = qs(753),
      vs = qs(1831),
      Fs = qs(103),
      zs = qs(1377),
      Xs = qs(10933);

    function ds() {
      const ss = Fs.currentUrl.getSearchParam(Fs.MATCH_REPLAY_PARAM);
      return null === ss ? null : (Fs.currentUrl.removeSearchParam(Fs.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && bs.test(ss)
      }(ss) ? ss : null)
    }

    function os() {
      return Fs.currentUrl.getSearchParam(Fs.MATCH_REPLAY_PARAM)
    }

    function Bs(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : os();
      if (null === Ms) return ss;
      const qs = new URL(ss, window.location.origin);
      return qs.searchParams.set(Fs.MATCH_REPLAY_PARAM, Ms), qs.pathname + qs.search + qs.hash
    }
    async function Os(ss) {
      (0, Xs.i)(Xs.b.matchDownloading);
      try {
        return {
          bytes: await vs.e.getMatchReplay(await zs.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (qs) {
        const ss = qs instanceof gs.b && 435 === qs.httpCode && ("object" === typeof(Ms = qs.responseBody) && null !== Ms && Ms.reason === Ps.reason) ? Xs.b.matchNotKept : Xs.b.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: qs
        })
      } finally {
        (0, Xs.e)(Xs.b.matchDownloading)
      }
      var Ms
    }
  },
  10933: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => bs,
      e: () => Fs,
      i: () => zs,
      j: () => vs
    });
    var Ps = qs(28);
    const as = 1500,
      Ys = 1e3,
      bs = {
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
      gs = new Set(Object.values(bs).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function vs(ss) {
      return ss instanceof Error && gs.has(ss.message) ? ss.message : void 0
    }

    function Fs(ss) {
      Ps.l.ez("hideBottomMessage", ss.text)
    }

    function zs(ss) {
      var Ms;
      const qs = null !== (Ms = ss.timeoutMs) && void 0 !== Ms ? Ms : "Error" === ss.type ? as : Ys;
      Ps.l.ez("showBottomMessage", {
        message: ss.text,
        timeoutLength: qs,
        type: ss.type
      })
    }
  },
  10959: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ys,
      g: () => as
    });
    let Ps = Promise.resolve();

    function as(ss) {
      Ps = ss
    }

    function Ys() {
      return Ps
    }
  },
  10950: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Fs,
      e: () => Ys,
      g: () => gs,
      i: () => bs,
      l: () => vs
    });
    let Ps = null,
      as = 0;

    function Ys(ss, Ms) {
      return `${Ms}\n${null!==ss&&void 0!==ss?ss:""}`
    }

    function bs(ss) {
      null === ss && as++, Ps = ss
    }

    function gs() {
      return as
    }

    function vs(ss) {
      const Ms = Ps;
      return Ps = null, null !== Ms && Ms.key === ss ? Ms.settled : null
    }

    function Fs(ss, Ms, qs, Ps) {
      let as = !1;
      const Ys = () => {
        null !== Ms && !as && Ps() && (as = !0, Ms())
      };
      null !== Ms && setTimeout(Ys, 0), ss.then((ss => {
        Ys(), qs(ss)
      }))
    }
  },
  10937: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      importClientLoad: () => Xs,
      loadWasmPlay: () => Bs,
      loadWasmPlayAhead: () => Os,
      loadWasmPreviews: () => is
    });
    var Ps = qs(4989),
      as = qs(3427),
      Ys = qs(2694),
      bs = qs(6013),
      gs = qs(5353),
      vs = qs(6038),
      Fs = qs(10942);
    let zs = null;

    function Xs() {
      return Promise.all([qs.e(99), qs.e(116), qs.e(142), qs.e(266), qs.e(160), qs.e(159), qs.e(271), qs.e(78)]).then((() => qs(44195)))
    }

    function ds() {
      return Promise.all([qs.e(95), qs.e(99), qs.e(116), qs.e(142), qs.e(266), qs.e(160), qs.e(159), qs.e(241), qs.e(188), qs.e(268), qs.e(114), qs.e(255), qs.e(271), qs.e(83)]).then((() => qs(44217)))
    }

    function os() {
      Promise.all([qs.e(92), qs.e(96), qs.e(93), qs.e(97), qs.e(94), qs.e(95), qs.e(116), qs.e(113), qs.e(333), qs.e(334), qs.e(226), qs.e(306), qs.e(255), qs.e(60)]).then((() => qs(44345))).catch((() => {}))
    }

    function Bs() {
      return bs.b.cancelDownloadForJoin(), (0, gs.c)(), (0, as.e)(), (0, vs.g)(), (0, Ys.h)(), os(), Xs().then((ss => {
        let {
          startJoinLoad: Ms
        } = ss;
        Ms()
      }), (() => {})), zs ??= ds().then((ss => ((0, Fs.f)("phase_chunk"), ss.startWasmPlay(), (0, Fs.f)("phase_start"), ss.followPageUiPack((ss => {
        Ps.b.showGamePack(ss)
      })), ss)), (ss => {
        throw zs = null, ss
      })), zs
    }

    function Os() {
      return os(), qs.e(135).then((() => qs(44394))).catch((() => {})), ds().then((() => {
        (0, Fs.f)("phase_chunk")
      }))
    }

    function is() {
      return ds().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  10948: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Fs,
      c: () => zs
    });
    var Ps = qs(753),
      as = qs(2168),
      Ys = qs(5084),
      bs = qs(5565),
      gs = qs(2111);
    const vs = new WeakSet;

    function Fs(ss) {
      return !0 !== ss.PM && !(0, gs.e)(ss.error)
    }

    function zs(ss) {
      const Ms = ss.asError(),
        {
          debugResult: qs
        } = Ms;
      if (vs.has(qs) || !Fs(qs)) return;
      vs.add(qs), console.log("Failed to join lobby:", Ms.message);
      const gs = "timedOut" === qs.gameServerUnreachable;
      (0, as.reportClientError)("matchmake_failed", Ms.message, gs ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Ps.h[Ms.code]);
      const {
        error: zs
      } = qs;
      if (zs instanceof Ys.m && "default" !== zs.packSource) {
        const ss = (0, bs.e)("js", "game" === zs.packSource ? "game" : "page", (0, bs.i)(zs));
        (0, as.reportClientError)("texture_pack", zs, ss)
      }
    }
  },
  10910: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys,
      c: () => vs,
      f: () => bs,
      g: () => zs,
      h: () => Xs,
      k: () => os,
      m: () => ds
    });
    var Ps = qs(902),
      as = qs(5949);

    function Ys(ss) {
      return bs(ss) === Ps.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function bs(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const gs = new Set([Ps.b.failedConnectionArgs.code, Ps.b.failedConnectionArgs2.code, Ps.b.failedConnectionArgs4.code, Ps.b.failedConnectionArgs5.code]);

    function vs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && gs.has(ss.code)
    }
    let Fs = 0;

    function zs() {
      return Fs++, 1 === Fs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Xs(ss) {
      var Ms;
      return null !== (Ms = Object.keys(as.d).find((Ms => as.d[Ms] === ss))) && void 0 !== Ms ? Ms : null
    }

    function ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const os = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10905: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Fs,
      h: () => vs
    });
    var Ps = qs(450);

    function as(ss) {
      if (!ss.startsWith("{")) return ss;
      let Ms;
      try {
        Ms = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, Ps._e)(ss)) return !1;
        const {
          params: Ms
        } = ss;
        return void 0 === Ms || "object" === typeof Ms && null !== Ms && Object.values(Ms).every((ss => "string" === typeof ss))
      }(Ms) ? Ms : ss
    }
    var Ys = qs(1467),
      bs = qs(1511);

    function gs(ss) {
      return (0, Ys.B)(bs.f.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function vs(ss) {
      const Ms = as(ss);
      return "string" === typeof Ms ? Ms : gs(Ms)
    }

    function Fs(ss) {
      const Ms = as(ss);
      return "string" === typeof Ms ? Ms : gs({
        translationKey: "moderation:kicked",
        params: {
          reason: gs(Ms)
        }
      })
    }
  },
  10954: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => ds,
      h: () => vs,
      l: () => Fs,
      o: () => Xs,
      p: () => os
    });
    var Ps = qs(753),
      as = qs(1504),
      Ys = qs(2161);
    const bs = 5e3;

    function gs(ss) {
      return ss.code !== Ps.h.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.PM ? null : void 0 !== ss.debugResult.error ? (0, Ys.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === Ps.i ? "noServer" : null
    }

    function vs(ss, Ms) {
      return as.b.errorWithCode(ss, Ps.h.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Ms && Number.isFinite(Ms) ? {
          retryAfterMs: Ms
        } : {}
      })
    }

    function Fs(ss) {
      return as.b.errorWithCode(String(ss), Ps.h.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const zs = new WeakSet;

    function Xs(ss) {
      zs.add(ss)
    }
    class ds {
      constructor(ss, Ms) {
        this.joinSignal = ss, this.onWaiting = Ms, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, zs.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const qs = function(ss, Ms) {
            let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Ps = Math.min(Math.max(ss * 2 ** Ms, 2e3), 15e3);
            return Math.round(Ps * (.75 + .5 * qs()))
          }(ss, null === Ms ? this.restartWaits : this.transientWaits),
          Ps = performance.now();
        let as;
        return null === Ms ? (this.deadline ??= Ps + 18e4, as = this.deadline) : (this.transientDeadline ??= Ms + 6e4, as = this.transientDeadline), Ps + qs > as ? "over" : (null === Ms ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, Ms) {
            if (Ms.aborted) return Promise.resolve(!1);
            return new Promise((qs => {
              const Ps = () => {
                  clearTimeout(as), qs(!1)
                },
                as = setTimeout((() => {
                  Ms.removeEventListener("abort", Ps), qs(!0)
                }), ss);
              Ms.addEventListener("abort", Ps, {
                once: !0
              })
            }))
          }(qs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function os(ss, Ms, qs) {
      let Ps = ss,
        Ys = !1;
      for (;;) {
        var vs;
        if (!Ps.result.isError()) return qs.placed(), Ps;
        const ss = Ps.result.asError(),
          {
            retryAfterMs: Fs,
            ...zs
          } = ss.debugResult,
          Xs = void 0 === Fs ? gs(ss) : null;
        if (void 0 === Fs && null === Xs) return Ps;
        const ds = await qs.waitToAskAgain(null !== Fs && void 0 !== Fs ? Fs : bs, null === Xs ? null : null !== (vs = Ps.askedAt) && void 0 !== vs ? vs : Ps.at);
        if ("left" === ds) return null;
        if ("over" === ds) {
          if (null !== Xs && !Ys) return Ps;
          return {
            result: as.b.errorWithCode(ss.message, ss.code, {
              ...zs,
              serverWaitEnded: !0
            }),
            at: Ps.at,
            askedAt: Ps.askedAt
          }
        }
        Ys ||= null !== Xs, Ps = await Ms("unreachable" === Xs)
      }
    }
  },
  6770: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return bs(ss, Ms)
    }

    function as(ss, Ms) {
      return bs(Ys(ss), Ys(Ms))
    }

    function Ys(ss) {
      var Ms, qs, Ps, as, Ys;
      return {
        textureOverrides: null !== (Ms = ss.textureOverrides) && void 0 !== Ms ? Ms : {},
        modelOverrides: null !== (qs = ss.modelOverrides) && void 0 !== qs ? qs : {},
        skyBoxes: null !== (Ps = ss.skyBoxes) && void 0 !== Ps ? Ps : {},
        customCss: null !== (as = ss.customCss) && void 0 !== as ? as : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ys = ss.animations) && void 0 !== Ys ? Ys : {}
      }
    }

    function bs(ss, Ms) {
      if (ss === Ms) return !0;
      if ("object" !== typeof ss || "object" !== typeof Ms || null === ss || null === Ms || Array.isArray(ss) !== Array.isArray(Ms)) return !1;
      const qs = ss,
        Ps = Ms,
        as = Object.keys(qs);
      return as.length === Object.keys(Ps).length && as.every((ss => Object.prototype.hasOwnProperty.call(Ps, ss) && bs(qs[ss], Ps[ss])))
    }
    qs.d(Ms, {
      e: () => as,
      g: () => Ps
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);