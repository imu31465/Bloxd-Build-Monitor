export const id = 133;
export const ids = [133, 192];
export const modules = {
  11146: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => NC
    });
    var ks = ts(1853),
      os = ts(12),
      Es = ts(6155),
      Ps = ts(49),
      Os = ts(1762);
    var zs = ts(2347),
      hs = ts(1839),
      ps = ts(1636),
      xs = ts(1428),
      Ds = ts(11152),
      qs = ts(11156),
      fs = ts(11161),
      Hs = ts(6027),
      Ts = ts(692),
      Ms = ts(1350),
      ws = ts(1421),
      Xs = ts(14),
      As = ts(1455),
      Ss = ts(2083),
      us = ts(91),
      ns = ts(763),
      vs = ts(2635),
      ls = ts(1610),
      Vs = ts(1746),
      Gs = ts(5371),
      as = ts(5966),
      Fs = ts(5734),
      Bs = ts(5652),
      bs = ts(5179),
      cs = ts(3730),
      Ks = ts(103),
      Rs = ts(11166),
      Ls = ts(108),
      gs = ts(389),
      Us = ts(717),
      ys = ts(5687),
      Ws = ts(380),
      is = ts(5221),
      rs = ts(2730),
      Zs = ts(5092),
      Qs = ts(1645),
      Is = ts(1778),
      Ys = ts(6861),
      ds = ts(1824),
      es = ts(11171),
      Ns = ts(4781),
      ms = ts(1516);

    function sC() {
      (0, Ps.useEffect)((() => {
        Ns.i.skipPlayWait()
      }), [])
    }

    function CC(ss) {
      let {
        onApply: Cs,
        onSkip: ts
      } = ss;
      const {
        t: ks
      } = (0, xs.F)();
      return sC(), (0, ms.jsx)(Qs.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, ms.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [ks("customTexturePack:downloadPrompt"), (0, ms.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: ks("customTexturePack:authorWarning")
          }), (0, ms.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: ks("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Cs
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: ts
        }
      })
    }

    function tC(ss) {
      let {
        onRetry: Cs,
        onSkip: ts
      } = ss;
      return sC(), (0, ms.jsx)(Qs.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Cs
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: ts
        }
      })
    }
    async function kC(ss, Cs) {
      let ts = !1;
      const ks = ps.NotificationProvider.showCustomPopup({
          body: Cs => ss((() => {
            ts = !0, Cs()
          }), Cs),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        os = () => {
          ks.tearDownNotification()
        };
      return null === Cs || void 0 === Cs || Cs.addEventListener("abort", os, {
        once: !0
      }), await ks.getResult(), null === Cs || void 0 === Cs || Cs.removeEventListener("abort", os), ts && !(null !== Cs && void 0 !== Cs && Cs.aborted)
    }

    function oC(ss) {
      return kC(((ss, Cs) => (0, ms.jsx)(tC, {
        onRetry: ss,
        onSkip: Cs
      })), ss)
    }

    function EC() {
      return kC(((ss, Cs) => (0, ms.jsx)(CC, {
        onApply: ss,
        onSkip: Cs
      })))
    }
    EC.failed = (ss, Cs) => (0, ds.g)(Cs) ? Promise.resolve(!1) : oC();
    let PC = {
      wanted: !1
    };
    let OC = null;

    function zC(ss) {
      ss.setGamePackConfirm(EC), OC = ss
    }
    var hC = ts(2693),
      pC = ts(21),
      xC = ts(5193),
      DC = ts(6932);
    const qC = 1e4;
    async function fC(ss, Cs) {
      const ts = await (0, Ys.b)(Cs);
      if (ts) return {
        pack: ts,
        key: Cs
      };
      const ks = await Ms.userContextManager.getCurrentUserContext(),
        os = (await ds.e.getGame(ks, ss, !0)).customTexturePackKey;
      if (!os) return null;
      const Es = await (0, Ys.b)(os);
      if (!Es) throw new Error("The texture pack could not be found");
      return {
        pack: Es,
        key: os
      }
    }

    function HC(ss) {
      let {
        schematicId: Cs,
        texturePackKey: ts,
        fetched: ks,
        onClose: os
      } = ss;
      const [Es, Os] = (0, Ps.useState)("prompt"), [zs, hs] = (0, Ps.useState)(null), ps = (0, hC.e)();

      function xs() {
        os()
      }
      return "prompt" === Es ? (0, ms.jsx)(CC, {
        onApply: async function() {
          Os("downloading");
          try {
            const ss = null !== ks && void 0 !== ks ? ks : await fC(Cs, ts);
            if (!ps.current) return;
            if (!ss) return void os();
            if ((0, is.i)(ss.pack)) return void Os("refused");
            const Es = Zs.d.toJson(),
              Ps = Zs.d.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (Zs.d.setFromJson(ss.pack, "customGame"), await Zs.d.saveTemporaryTexturePack(ss.key), ps.current) return void(0, Ss.reloadBloxd)();
            Zs.d.setFromJson(Es, Ps), await (0, xC.s)(pC.f)
          } catch (ss) {
            hs(ss instanceof Error ? ss.message : String(ss)), Os("error")
          }
        },
        onSkip: xs
      }) : "downloading" === Es ? (0, ms.jsx)(Qs.g, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, ms.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, ms.jsx)(Is.b, {
            showFace: !0
          })
        })
      }) : "error" === Es ? (0, ms.jsx)(Qs.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: zs,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: xs
        }
      }) : "refused" === Es ? (0, ms.jsx)(Qs.g, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: xs
        }
      }) : null
    }
    async function TC(ss, Cs) {
      await Zs.d.indexedDbValuesAreLoaded();
      const ts = await Ms.userContextManager.getCurrentUserContext(),
        ks = (0, Us.p)(ss);
      let os;
      try {
        os = await (0, Ys.e)(ts, ks)
      } catch (hs) {
        return console.error("Failed to get game", hs), void(null !== Cs && void 0 !== Cs && Cs.aborted || (0, ds.g)(hs) || Zs.d.isUsingCustomGameTexturePack(ks) || !await oC(Cs) || await TC(ss, Cs))
      }
      if (null !== Cs && void 0 !== Cs && Cs.aborted) return;
      const Es = os.customTexturePackKey;
      if (!Es) return void(Zs.d.isUsingTemporaryTexturePack() && ((0, Ss.reloadBloxd)(), await new Promise((() => {}))));
      if (Zs.d.isUsingTemporaryTexturePack() && Zs.d.getTemporaryTexturePackSource() === Es) return;
      let Ps;
      if (!Zs.d.isUsingTemporaryTexturePack() && Zs.d.getId() === rs.q.CUSTOM) {
        let ss, ts;
        try {
          ss = await Promise.race([fC(ks, Es), new Promise((ss => {
            ts = window.setTimeout(ss, qC)
          }))])
        } catch (hs) {
          console.error("Failed to fetch the game's texture pack to compare", hs)
        } finally {
          window.clearTimeout(ts)
        }
        if (null !== Cs && void 0 !== Cs && Cs.aborted || null === ss) return;
        if (void 0 !== ss && !(0, is.i)(ss.pack) && (0, DC.c)(ss.pack, Zs.d.toJson())) return void Zs.d.noteOwnPackIsGamePack(ss.key);
        Ps = ss
      }
      const Os = ps.NotificationProvider.showCustomPopup({
          body: ss => (0, ms.jsx)(HC, {
            schematicId: ks,
            texturePackKey: Es,
            fetched: Ps,
            onClose: ss
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        zs = () => {
          Os.tearDownNotification()
        };
      null === Cs || void 0 === Cs || Cs.addEventListener("abort", zs, {
        once: !0
      }), await Os.getResult(), null === Cs || void 0 === Cs || Cs.removeEventListener("abort", zs)
    }
    var MC = ts(4145),
      wC = ts(5673),
      XC = ts(5637),
      AC = ts(2157),
      SC = ts(11178),
      uC = ts(2126),
      nC = ts(11187),
      vC = ts(2701),
      lC = ts(11196),
      VC = ts(5414);
    class GC extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var aC = ts(6222),
      FC = ts(11201),
      BC = ts(1540),
      bC = ts(2080),
      cC = ts(994),
      KC = ts(11203),
      RC = ts(1176),
      LC = ts(1815),
      gC = ts(1193),
      UC = ts(2767),
      yC = ts(881);

    function WC() {
      !(0, yC.i)("portrait_fov_v1") && (0, gC.j)() && ((0, yC.n)("portrait_fov_v1"), (0, UC.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, LC.flushClientAnalyticsEvents)())
    }
    var iC = ts(1170);

    function rC(ss, Cs, ts) {
      let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Rs.h)();
      const os = (0, Rs.d)((0, Ks.b)(ss, Cs), ks);
      return void 0 === ts ? os : (0, Ks.q)(os, ts)
    }

    function ZC() {
      const ss = os.c.get("clientEscMenuOptions");
      zs.gameBridge.send("setLookSensitivity", os.c.get("isTouchScreen") ? (0, RC.I)(ss) : ss.mouseSensitivity)
    }
    const QC = 45e3;

    function JC(ss) {
      return Hs.d.setupDiscordLobby(ss, "classic").then((() => ({
        next: "matchmake",
        discordContext: ss
      }))).catch((ss => (console.error("Failed to setup discord lobby", ss), {
        next: "back"
      })))
    }

    function IC(ss) {
      switch (ss.next) {
        case "joinWithContext":
          return JC(ss.discordContext);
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

    function YC(ss) {
      if (null === ss || void 0 === ss || !ss.isError()) return !1;
      const Cs = ss.asError();
      return Cs.code === Ts.j.REQUEST_TO_MATCHMAKING && !(0, bC.e)(Cs.debugResult.error)
    }

    function dC(ss) {
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isError()) && !0 === ss.asError().debugResult.serverWaitEnded
    }
    async function eC(ss, Cs, ts, ks) {
      const Ps = (0, aC.F)(Cs);
      async function Os(ss, Cs, ts, Os) {
        if (Os.aborted) return null;
        null === os.c.get("gameEntrySource") && (0, os.g)("directPlayUrl"), cC.G && (0, es.loadWasmPlay)().catch((() => {})), os.c.set({
          gameState: "findingLobby"
        }), Xs.j.vx("loadingScreenState", "loadingPage:findingLobby");
        const hs = await Ms.userContextManager.getCurrentUserContext();
        hs.playerHasRank("admin") || zs.gameBridge.send("setRequestedReview", null), zs.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Cs,
          discordContext: ss instanceof gs.i ? ss.getSerialisableParams() : null
        });
        const ps = Ns.i.playInputAt();
        (0, AC.j)(null !== ps && void 0 !== ps ? ps : performance.now()), ks.fromTap = null !== ps, ks.mark("phase_join_started");
        const xs = await async function(ss, Cs, ts, ks, os, Ps, Os) {
          try {
            await (0, iC.k)(Es.reqLibsLoadedPromise, QC, "Required libraries timed out")
          } catch (zs) {
            const ss = zs instanceof iC.f ? `Required libraries still loading after ${QC/1e3} s: ${(0,Es.requiredLibsPending)().join(", ")}` : zs.toString();
            return As.e.errorWithCode(ss, Ts.j.LOAD_REQUIRED_LIBS, {
              error: zs,
              severity: "medium"
            })
          }
          return Xs.j.vx("matchmakeAndPlayStepCompleted", {
            step: Ts.j.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Os.mark("phase_libs"), (0, Es.matchmakeAndPlayMaybeUnloaded)(ss, Cs, ts, ks, os, Ps, Os)
        }(ss, Cs, ts, hs, Os, Ps, ks), Ds = xs.isError() ? xs.asError() : null;
        if (Os.aborted) return Ds && (0, nC.d)(xs), zs.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Ds && void 0 !== Ds && Ds.debugResult.kC) return console.log("Join cancelled:", Ds.message), null;
        if (Ds) return xs;
        const {
          gameNameWithVariation: qs,
          lobbyName: fs
        } = xs.getValue();
        return ZC(), (0, BC.V)().setGameViewShown(!0), hs.recordJoin(qs, fs), (0, ys.f)(qs), (0, ls.J)(), xs
      }
      return Ps && (0, os.g)("updateRejoin"), (0, vC.i)((async os => {
        ks.mark("phase_prepared");
        const Es = ws.l.waitOnCheckFromPlay();
        try {
          var hs;
          let ks = ss,
            Es = await Os(ks, Cs, ts, os);
          for (let ss = 0; Ps && ss < aC.k; ss++) {
            if (dC(Es)) {
              if ("string" !== typeof ks || !(0, Ws.z)(ks)) break;
              ss = aC.k - 1, (0, FC.l)(os)
            }
            if (!YC(Es) || !await (0, aC.I)((0, aC.n)(ss), os)) break;
            ks = (0, aC.q)(ks, ss + 1, "string" === typeof ks && (0, Ws.z)(ks)), Es = await Os(ks, Cs, ts, os)
          }
          return null !== (hs = Es) && void 0 !== hs && hs.isError() && (0, nC.d)(Es), Es
        } catch (ps) {
          if ((0, uC.reportClientError)("matchmake_failed", ps, "unexpected"), zs.gameBridge.send("leaveGame", {
              reloadPath: os.aborted ? null : "/"
            }), os.aborted) return null;
          throw ps
        } finally {
          Es()
        }
      }), (async ss => {
        var ts;
        if (Ps) return;
        const ks = (0, ls.A)();
        null !== ks && (await ks, ss.aborted) || (null !== (ts = Ls.d[Cs]) && void 0 !== ts && ts.playAdBeforeMatchmaking ? (Ns.i.skipPlayWait(), await new Promise((ss => {
          (0, ls.$)((() => {
            ss(!0)
          }), "video_start")
        }))) : (0, ls.$)((() => {}), "video_start"))
      }))
    }

    function NC() {
      const {
        t: ss
      } = (0, xs.F)(), Cs = (0, hs.useNavigatePreserveSearch)(), ts = (0, ks.r)(), Hs = (0, ks.z)(), ws = (0, Ps.useRef)({
        t: ss,
        navigate: Cs
      });
      ws.current = {
        t: ss,
        navigate: Cs
      };
      const Ks = (0, Ps.useRef)("");
      Ks.current = ts.pathname + ts.search;
      const {
        gameState: gs,
        clientEscMenuOptions: ys
      } = (0, os.j)(["gameState", "clientEscMenuOptions"]), is = (0, Ps.useRef)(null), rs = (0, Ps.useRef)(!1), Zs = (0, Ps.useRef)(!1), [Qs, Is] = (0, Ps.useState)(0);
      var Ys;
      (0, Os.e)(BC.e, (() => {
        Zs.current = !0, Is((ss => ss + 1))
      })), (0, Ps.useEffect)((() => () => {
        Xs.j.vx("leftPlayPage")
      }), []), (0, vC.j)(), (0, vC.n)(), Ys = cC.G, (0, Ps.useEffect)((() => {
        if (!Ys) return;
        let ss = !0;
        return (0, es.loadWasmPlay)().then((Cs => {
          ss && zC(Cs)
        })).catch((() => {})), () => {
          var Cs;
          ss = !1, PC.wanted = !1, null === (Cs = OC) || void 0 === Cs || Cs.setGamePackConfirm(null), OC = null
        }
      }), [Ys]), (0, Ps.useEffect)((() => {
        var ss, Cs, ks, Ps;
        (0, Es.needGameClientNow)();
        const Os = Zs.current;
        Zs.current = !1;
        const {
          t: xs,
          navigate: Vs
        } = ws.current, Gs = (0, MC.l)(Hs, ts.search);
        if (Hs.lobbyName && !new URLSearchParams(ts.search).has("lobby")) return void Vs(rC(Gs.gameNameWithVariation, Gs.lobbyName, Gs.review), {
          replace: !0
        });
        let gs = Promise.resolve({
          next: "matchmake"
        });
        const ys = new AbortController,
          Qs = (0, MC.e)(ts.pathname, Gs.lobbyName, os.c.get("discordContext"));
        if (ts.pathname === MC.d) {
          if (null === Qs) return void Vs("/")
        } else if (!Gs.gameNameWithVariation || !(0, Ws.y)(Gs.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Gs.gameNameWithVariation}`), void Vs(-1);
        const Is = is.current;
        if (!Os && null !== Is && Gs.gameNameWithVariation === Is.gameNameWithVariation && Gs.lobbyName === Is.lobbyName) return;
        if (zs.gameBridge.latest("connectedGame").replay) return void(0, vC.g)(null);
        if ("releaseCountdown" === (null === (ss = (0, cs.k)(Gs.gameNameWithVariation)) || void 0 === ss ? void 0 : ss.type)) return console.error(`Game hasn't been released yet: ${Gs.gameNameWithVariation}`), void Vs(-1);
        null !== Qs ? gs = JC(Qs) : (0, ns.isDiscordClient)() && (0, MC.i)(Gs.lobbyName) && (gs = (0, MC.j)(Gs.lobbyName, {
          getActivitySdk: () => ls.l.discordActivity(),
          getUserContext: () => Ms.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: wC.b
        }).then(IC, (() => ({
          next: "matchmake"
        }))));
        const Ys = rs.current;
        rs.current = !1, (0, ls.C)(), zs.gameBridge.send("setRequestedReview", null !== (Cs = Gs.review) && void 0 !== Cs ? Cs : null), os.c.set({
          gameState: "loadingScreen"
        });
        const ds = function() {
            PC.wanted = !1;
            const ss = {
              wanted: !0
            };
            return PC = ss, () => ss.wanted
          }(),
          sC = new SC.d,
          CC = Gs.gameNameWithVariation,
          tC = void 0 !== CC && (0, Us.j)(CC);
        let kC = Promise.resolve();
        if (CC && (cC.G || tC)) {
          const ss = (cC.G ? Promise.all([(0, es.loadWasmPlay)(), Ms.userContextManager.getCurrentUserContext()]).then((ss => {
            let [Cs, ts] = ss;
            if (sC.mark("phase_pack_begin"), ds()) return zC(Cs), Cs.packForGame(CC, ts, ds)
          })) : TC(CC, ys.signal)).catch((ss => {
            console.error("Failed to check for custom texture pack", ss)
          })).then((() => {
            sC.mark("phase_pack")
          }));
          kC = ss;
          const Cs = cC.G && !tC ? (0, es.loadWasmPlay)().catch((() => {})) : ss,
            ts = gs;
          gs = Cs.then((() => ts))
        }
        cC.G && (0, KC.h)(kC);
        const oC = {
          wasm: cC.G,
          game: Gs.gameNameWithVariation,
          custom: tC,
          lobbyName: null !== (ks = Gs.lobbyName) && void 0 !== ks ? ks : null,
          direct: null !== Gs.directJoinVmUrl && void 0 !== Gs.directJoinVmUrl,
          discord: null !== Qs || (0, MC.i)(Gs.lobbyName),
          adBeforeMatchmaking: void 0 !== CC && !0 === (null === (Ps = Ls.d[CC]) || void 0 === Ps ? void 0 : Ps.playAdBeforeMatchmaking),
          afterAnother: null !== is.current || (0, vC.c)()
        };
        (0, lC.i)(null), (0, VC.b)();
        const EC = !(OC = oC).wasm || void 0 === OC.game || OC.custom || OC.direct || OC.discord || OC.adBeforeMatchmaking || OC.afterAnother ? null : () => {
          (0, AC.g)(function() {
            var ss;
            return null !== (ss = Ns.i.playInputAt()) && void 0 !== ss ? ss : performance.now()
          }()),
          function(ss, Cs, ts, ks) {
            const os = (0, lC.h)();
            Es.matchmakingLibrariesPromise.then((ss => {
              var ts;
              null === (ts = ss.loadGameAheadOfCode) || void 0 === ts || ts.call(ss, Cs, ks)
            })).catch((() => {})), (0, lC.i)({
              key: (0, lC.f)(ss, Cs),
              settled: Promise.all([Es.matchmakingLibrariesPromise, Ms.userContextManager.getCurrentUserContext()]).then((ks => {
                let [Es, Ps] = ks;
                if ((0, lC.h)() !== os) throw new GC;
                if (void 0 === Es.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return ts.mark("phase_ahead_sent"), Es.matchmakeForAhead(ss, Cs, Ps).then((ss => (ts.mark("phase_ahead_answered", ss.at), ss)))
              })).catch((ss => ({
                result: ss instanceof GC ? As.e.errorWithCode(ss.message, Ts.j.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  kC: !0
                }) : As.e.errorWithCode(String(ss), Ts.j.REQUEST_TO_MATCHMAKING, {
                  error: ss,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(oC.lobbyName, oC.game, sC, qC)
        };
        var OC;
        const hC = null !== is.current;
        is.current = null, (0, vC.g)(null);
        const pC = () => {
          Ys || zs.gameBridge.latest("connectedGame").review ? (0, hs.navigateToHomePage)() : (rs.current = hC, Vs(-1))
        };
        let xC = !1;
        const DC = ts.pathname + ts.search,
          qC = () => !xC && Ks.current === DC;
        return (0, lC.d)(gs, EC, (ss => {
          let {
            next: Cs,
            discordContext: ts
          } = ss;
          qC() && (sC.mark("phase_gate"), "matchmake" === Cs ? eC(null !== ts && void 0 !== ts ? ts : Gs.lobbyName, ts ? "classic" : Gs.gameNameWithVariation, Gs.directJoinVmUrl, sC).then((ss => {
            if (null !== ss && qC())
              if (ss.isError()) {
                var Cs, ts;
                const ks = ss.asError(),
                  Es = null !== (Cs = ks.debugResult.severity) && void 0 !== Cs ? Cs : "high";
                if (Xs.j.vx("joinFailed", {
                    step: null !== (ts = ks.code) && void 0 !== ts ? ts : null,
                    severity: Es
                  }), (0, bC.e)(ks.debugResult.error)) return void bC.g.reload();
                if (ks.code === Ts.j.SHADER_PACK) return void(0, XC.d)(ks.message, Vs);
                const Ps = os.c.get("gameEntrySource"),
                  Os = (0, Rs.h)(),
                  hs = ks.code === Ts.j.INITIALISE_WEBGL ? (0, Fs.e)() : null,
                  {
                    error: Hs
                  } = ks.debugResult;
                let Ms;
                if ((0, fs.d)(xs, ks)) Ms = Promise.resolve(!1);
                else if (null !== hs) Ms = (0, Fs.k)(hs);
                else if (Hs instanceof bs.k) Ms = (0, Bs.f)(Hs);
                else {
                  let ss;
                  switch (Es) {
                    case "low":
                      ss = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ss = "face-worried";
                      break;
                    case "high":
                      ss = "face-dizzy"
                  }
                  const Cs = Hs instanceof iC.f;
                  let ts = (0, Ds.f)(ks.message);
                  Cs ? ts = xs("general:gameFilesStalled") : ks.debugResult.gameServerUnreachable ? ts = xs((0, us.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, qs.f)(ks.debugResult.joinFailure) && (ts = xs((0, qs.m)()));
                  Ms = ps.NotificationProvider.showPromptPopup({
                    icon: ss,
                    title: Ts.B[ks.code],
                    subtitle: (0, ms.jsxs)(ms.Fragment, {
                      children: [ts, Hs instanceof Error && !Cs && (0, ms.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, ms.jsx)(as.c, {
                          errorString: Hs.stack
                        })
                      })]
                    }),
                    confirmText: xs("general:tryAgain"),
                    cancelText: xs("general:cancel")
                  }).getResult().then((ss => !0 === ss))
                }
                Ms.then((ss => {
                  if (ss) {
                    (0, os.g)(Ps);
                    const ss = rC(Gs.gameNameWithVariation, Gs.lobbyName, Gs.review, Os);
                    "low" === Es ? Vs(ss) : (0, Ss.reloadBloxd)(ss)
                  }
                })), zs.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), pC()
              } else {
                const {
                  gameNameWithVariation: Cs,
                  lobbyName: ts
                } = ss.getValue();
                is.current = {
                  gameNameWithVariation: Cs,
                  lobbyName: ts
                };
                const ks = rC(Cs, ts, Gs.review);
                Vs(ks, {
                  replace: !0
                })
              }
          })).catch((ss => {
            if (!qC()) return;
            Xs.j.vx("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Cs = (0, Rs.h)();
            ps.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, ms.jsxs)(ms.Fragment, {
                children: [xs("homePage:pleaseCopyError"), (0, ms.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, ms.jsx)(as.c, {
                    errorString: ss.stack
                  })
                })]
              }),
              confirmText: xs("general:tryAgain"),
              cancelText: xs("general:cancel")
            }).getResult().then((ss => {
              !0 === ss && (0, Ss.reloadBloxd)(rC(Gs.gameNameWithVariation, Gs.lobbyName, Gs.review, Cs))
            })), pC()
          })) : "discordLogin" === Cs ? ((0, vs.c)(), (0, hs.navigateToHomePage)()) : Vs(-1))
        }), qC), () => {
          xC = !0, ys.abort()
        }
      }), [Hs, ts.search, ts.pathname, Qs]), (0, Ps.useEffect)((() => {
        const ss = "inGame" === gs && (0, Gs.l)();
        ys.disableFullscreen && (0, Vs.g)() ? (0, Vs.l)() : ys.disableFullscreen || !(0, Vs.i)() || ss || (0, Vs.t)({
          automatic: !0
        })
      }), [gs, ys]), (0, Ps.useEffect)((() => {
        "inGame" === gs && ZC()
      }), [gs, ys]), (0, Ps.useEffect)((() => {
        if ("inGame" !== gs) return;
        const ss = (0, RC.J)(ZC),
          Cs = ((0, RC.A)() && WC(), (0, RC.J)((ss => {
            ss && WC()
          })));
        return () => {
          ss(), Cs()
        }
      }), [gs]), (0, Ps.useEffect)((() => {
        "inGame" !== gs && os.c.set({
          openInGameMenuName: null
        })
      }), [gs]);
      const ds = function(ss) {
        const Cs = (0, os.e)(ss),
          [ts, ks] = (0, Ps.useState)(0),
          [Es, zs] = (0, Ps.useState)(!1);
        (0, Os.e)("gameJoined", (() => {
          (0, os.e)(os.c.get("gameState")) && (ks((ss => ss + 1)), zs(!0))
        })), (0, Ps.useEffect)((() => {
          Cs || zs(!1)
        }), [Cs]);
        const hs = "inGame" === ss;
        return {
          mounted: hs || Cs && Es,
          shown: hs,
          key: ts
        }
      }(gs);
      return (0, ms.jsx)(ms.Fragment, {
        children: ds.mounted && (0, ms.jsx)(Es.InGameUi, {
          shown: ds.shown
        }, ds.key)
      })
    }
  },
  6861: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      e: () => Es
    });
    var ks = ts(1438),
      os = ts(1824);
    async function Es(ss, Cs) {
      try {
        return await os.e.getGame(ss, Cs, !0)
      } catch (ts) {
        if ((0, os.g)(ts)) throw ts;
        return console.error("Failed to get game, asking again", ts), await os.e.getGame(ss, Cs, !0)
      }
    }
    async function Ps(ss) {
      const Cs = await fetch(`${ks.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Cs.status || 403 === Cs.status) return null;
      if (!Cs.ok) throw new Error(`Failed to download the texture pack (${Cs.status})`);
      return await Cs.json()
    }
  },
  11161: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ts,
      g: () => Ms
    });
    var ks = ts(692),
      os = ts(831),
      Es = ts(717),
      Ps = ts(1300),
      Os = ts(380),
      zs = ts(2347),
      hs = ts(3730),
      ps = ts(1824),
      xs = ts(1636),
      Ds = ts(1350),
      qs = ts(11156),
      fs = ts(1839),
      Hs = ts(1870);

    function Ts(ss, Cs) {
      const ts = !0 === Cs.debugResult.gameRefused,
        Es = ts || Cs.code === ks.j.REQUEST_TO_MATCHMAKING ? (0, qs.o)(Cs.message) : null;
      if (null !== Es) return Ss(ss, ss((0, qs.v)(Es)), ss(qs.s[Es])), !0;
      if (ts) return async function(ss) {
        const {
          gameNameWithVariation: Cs,
          lobbyName: ts,
          shownLobbyName: ks
        } = zs.gameBridge.latest("connectedGame"), os = "classic" === Cs && (0, Os.x)(ts) ? ks : await (0, hs.h)(ss, Cs, ts);
        return "" !== os ? ss("general:cantJoinGame", {
          game: os
        }) : ss("general:cantJoinThisGame")
      }(ss).then((ts => {
        Ss(ss, ts, Cs.message)
      })), !0;
      const {
        joinFailure: Ps
      } = Cs.debugResult, ps = "refused" === (null === Ps || void 0 === Ps ? void 0 : Ps.at) ? Ps.code : null;
      return ps === os.b.reviewLobbyEmpty.code ? (Ss(ss, ss("general:cantJoinThisGame"), os.b.reviewLobbyEmpty.text), !0) : ps === os.b.schematicNotPublished.code ? (async function(ss, Cs) {
        const ts = ws(),
          ks = await As(ts);
        if (null === ks || ks.gamePublished || !await async function(ss) {
            const Cs = await Ds.userContextManager.getCurrentUserContext();
            return !Cs.playerHasRank("developer") || Cs.getPlayerName() === ss.owner.name
          }(ks)) return void Ss(ss, ss("general:cantJoinThisGame"), Cs);
        await Xs(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: ks.name
        }), ss("studio:publishInStudio"), ts)
      }(ss, Cs.message), !0) : (ps === os.b.schematicBanned.code || ps === os.b.customGameTakenDown.code) && (As(ws()).then((Cs => {
        Ms(ss, Cs)
      })), !0)
    }

    function Ms(ss, Cs) {
      !0 !== (null === Cs || void 0 === Cs ? void 0 : Cs.takenDown) ? Ss(ss, ss("general:cantJoinThisGame"), os.b.customGameTakenDown.text) : Xs(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: Cs.name
      }), ss("studio:viewInStudio"), Cs.schematicId)
    }

    function ws() {
      return (0, Es.p)(zs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Xs(ss, Cs, ts, ks, os) {
      !0 === await xs.NotificationProvider.showPromptPopup({
        icon: Cs,
        title: ts,
        confirmText: ks,
        cancelText: ss("general:cancel")
      }).getResult() && (0, fs.navigatePreserveSearch)((0, Hs.q)((0, Ps.b)(os), "manage"))
    }
    async function As(ss) {
      try {
        return await ps.e.getGame(await Ds.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (Cs) {
        return (0, ps.g)(Cs) || console.error(`Failed to get game ${ss}`, Cs), null
      }
    }

    function Ss(ss, Cs, ts) {
      xs.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Cs,
        subtitle: ts,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  11178: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => os,
      f: () => Ps
    });
    var ks = ts(818);
    class os {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, Cs)
      }
      marked() {
        return ks.T.flatMap((ss => {
          var Cs;
          const ts = null !== (Cs = this.marks.get(ss)) && void 0 !== Cs ? Cs : Es.marks.get(ss);
          return void 0 === ts ? [] : [
            [ss, ts]
          ]
        }))
      }
    }
    const Es = new os;

    function Ps(ss) {
      Es.mark(ss)
    }
  },
  11166: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Hs,
      d: () => fs,
      h: () => qs,
      k: () => Ds
    });
    const ks = {
      reason: "matchNotKept"
    };
    const os = "replays/m/",
      Es = "A-Za-z0-9_",
      Ps = new RegExp(`^${os.replace(/\//g,"\\/")}\\d{8}\\/[${Es}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Os = ts(692),
      zs = ts(1824),
      hs = ts(100),
      ps = ts(1350),
      xs = ts(11169);

    function Ds() {
      const ss = hs.currentUrl.getSearchParam(hs.MATCH_REPLAY_PARAM);
      return null === ss ? null : (hs.currentUrl.removeSearchParam(hs.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Ps.test(ss)
      }(ss) ? ss : null)
    }

    function qs() {
      return hs.currentUrl.getSearchParam(hs.MATCH_REPLAY_PARAM)
    }

    function fs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qs();
      if (null === Cs) return ss;
      const ts = new URL(ss, window.location.origin);
      return ts.searchParams.set(hs.MATCH_REPLAY_PARAM, Cs), ts.pathname + ts.search + ts.hash
    }
    async function Hs(ss) {
      (0, xs.g)(xs.b.matchDownloading);
      try {
        return {
          bytes: await zs.e.getMatchReplay(await ps.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (ts) {
        const ss = ts instanceof Os.b && 435 === ts.httpCode && ("object" === typeof(Cs = ts.responseBody) && null !== Cs && Cs.reason === ks.reason) ? xs.b.matchNotKept : xs.b.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: ts
        })
      } finally {
        (0, xs.f)(xs.b.matchDownloading)
      }
      var Cs
    }
  },
  11169: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ps,
      f: () => hs,
      g: () => ps,
      h: () => zs
    });
    var ks = ts(14);
    const os = 1500,
      Es = 1e3,
      Ps = {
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
      Os = new Set(Object.values(Ps).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function zs(ss) {
      return ss instanceof Error && Os.has(ss.message) ? ss.message : void 0
    }

    function hs(ss) {
      ks.j.vx("hideBottomMessage", ss.text)
    }

    function ps(ss) {
      var Cs;
      const ts = null !== (Cs = ss.timeoutMs) && void 0 !== Cs ? Cs : "Error" === ss.type ? os : Es;
      ks.j.vx("showBottomMessage", {
        message: ss.text,
        timeoutLength: ts,
        type: ss.type
      })
    }
  },
  11203: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Es,
      h: () => os
    });
    let ks = Promise.resolve();

    function os(ss) {
      ks = ss
    }

    function Es() {
      return ks
    }
  },
  11196: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs,
      f: () => Es,
      h: () => Os,
      i: () => Ps,
      l: () => zs
    });
    let ks = null,
      os = 0;

    function Es(ss, Cs) {
      return `${Cs}\n${null!==ss&&void 0!==ss?ss:""}`
    }

    function Ps(ss) {
      null === ss && os++, ks = ss
    }

    function Os() {
      return os
    }

    function zs(ss) {
      const Cs = ks;
      return ks = null, null !== Cs && Cs.key === ss ? Cs.settled : null
    }

    function hs(ss, Cs, ts, ks) {
      let os = !1;
      const Es = () => {
        null !== Cs && !os && ks() && (os = !0, Cs())
      };
      null !== Cs && setTimeout(Es, 0), ss.then((ss => {
        Es(), ts(ss)
      }))
    }
  },
  11171: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      importClientLoad: () => xs,
      loadWasmPlay: () => fs,
      loadWasmPlayAhead: () => Hs,
      loadWasmPreviews: () => Ts
    });
    var ks = ts(5092),
      os = ts(3455),
      Es = ts(2708),
      Ps = ts(6137),
      Os = ts(5448),
      zs = ts(6157),
      hs = ts(11178);
    let ps = null;

    function xs() {
      return Promise.all([ts.e(99), ts.e(116), ts.e(142), ts.e(266), ts.e(160), ts.e(159), ts.e(271), ts.e(78)]).then((() => ts(44226)))
    }

    function Ds() {
      return Promise.all([ts.e(95), ts.e(99), ts.e(116), ts.e(142), ts.e(266), ts.e(160), ts.e(159), ts.e(241), ts.e(188), ts.e(268), ts.e(114), ts.e(255), ts.e(271), ts.e(83)]).then((() => ts(44257)))
    }

    function qs() {
      Promise.all([ts.e(92), ts.e(96), ts.e(93), ts.e(97), ts.e(94), ts.e(95), ts.e(116), ts.e(113), ts.e(333), ts.e(334), ts.e(226), ts.e(306), ts.e(255), ts.e(60)]).then((() => ts(44401))).catch((() => {}))
    }

    function fs() {
      return Ps.d.cancelDownloadForJoin(), (0, Os.d)(), (0, os.d)(), (0, zs.c)(), (0, Es.h)(), qs(), xs().then((ss => {
        let {
          startJoinLoad: Cs
        } = ss;
        Cs()
      }), (() => {})), ps ??= Ds().then((ss => ((0, hs.f)("phase_chunk"), ss.startWasmPlay(), (0, hs.f)("phase_start"), ss.followPageUiPack((ss => {
        ks.d.showGamePack(ss)
      })), ss)), (ss => {
        throw ps = null, ss
      })), ps
    }

    function Hs() {
      return qs(), ts.e(135).then((() => ts(44445))).catch((() => {})), Ds().then((() => {
        (0, hs.f)("phase_chunk")
      }))
    }

    function Ts() {
      return Ds().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  11187: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => hs,
      d: () => ps
    });
    var ks = ts(692),
      os = ts(2126),
      Es = ts(5179),
      Ps = ts(5645),
      Os = ts(2080);
    const zs = new WeakSet;

    function hs(ss) {
      return !0 !== ss.kC && !(0, Os.e)(ss.error)
    }

    function ps(ss) {
      const Cs = ss.asError(),
        {
          debugResult: ts
        } = Cs;
      if (zs.has(ts) || !hs(ts)) return;
      zs.add(ts), console.log("Failed to join lobby:", Cs.message);
      const Os = "timedOut" === ts.gameServerUnreachable;
      (0, os.reportClientError)("matchmake_failed", Cs.message, Os ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : ks.j[Cs.code]);
      const {
        error: ps
      } = ts;
      if (ps instanceof Es.k && "default" !== ps.packSource) {
        const ss = (0, Ps.g)("js", "game" === ps.packSource ? "game" : "page", (0, Ps.k)(ps));
        (0, os.reportClientError)("texture_pack", ps, ss)
      }
    }
  },
  11156: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Es,
      f: () => zs,
      i: () => Ps,
      m: () => ps,
      o: () => xs,
      s: () => qs,
      v: () => Ds
    });
    var ks = ts(831),
      os = ts(6071);

    function Es(ss) {
      return Ps(ss) === ks.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ps(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Os = new Set([ks.b.failedConnectionArgs.code, ks.b.failedConnectionArgs2.code, ks.b.failedConnectionArgs4.code, ks.b.failedConnectionArgs5.code]);

    function zs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Os.has(ss.code)
    }
    let hs = 0;

    function ps() {
      return hs++, 1 === hs ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function xs(ss) {
      var Cs;
      return null !== (Cs = Object.keys(os.e).find((Cs => os.e[Cs] === ss))) && void 0 !== Cs ? Cs : null
    }

    function Ds(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const qs = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11152: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => hs,
      f: () => zs
    });
    var ks = ts(404);

    function os(ss) {
      if (!ss.startsWith("{")) return ss;
      let Cs;
      try {
        Cs = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, ks.hf)(ss)) return !1;
        const {
          params: Cs
        } = ss;
        return void 0 === Cs || "object" === typeof Cs && null !== Cs && Object.values(Cs).every((ss => "string" === typeof ss))
      }(Cs) ? Cs : ss
    }
    var Es = ts(1428),
      Ps = ts(1464);

    function Os(ss) {
      return (0, Es.z)(Ps.g.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function zs(ss) {
      const Cs = os(ss);
      return "string" === typeof Cs ? Cs : Os(Cs)
    }

    function hs(ss) {
      const Cs = os(ss);
      return "string" === typeof Cs ? Cs : Os({
        translationKey: "moderation:kicked",
        params: {
          reason: Os(Cs)
        }
      })
    }
  },
  11201: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ds,
      h: () => zs,
      k: () => hs,
      l: () => xs,
      m: () => qs
    });
    var ks = ts(692),
      os = ts(1455),
      Es = ts(2118);
    const Ps = 5e3;

    function Os(ss) {
      return ss.code !== ks.j.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.kC ? null : void 0 !== ss.debugResult.error ? (0, Es.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === ks.l ? "noServer" : null
    }

    function zs(ss, Cs) {
      return os.e.errorWithCode(ss, ks.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Cs && Number.isFinite(Cs) ? {
          retryAfterMs: Cs
        } : {}
      })
    }

    function hs(ss) {
      return os.e.errorWithCode(String(ss), ks.j.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const ps = new WeakSet;

    function xs(ss) {
      ps.add(ss)
    }
    class Ds {
      constructor(ss, Cs) {
        this.joinSignal = ss, this.onWaiting = Cs, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ps.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const ts = function(ss, Cs) {
            let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const ks = Math.min(Math.max(ss * 2 ** Cs, 2e3), 15e3);
            return Math.round(ks * (.75 + .5 * ts()))
          }(ss, null === Cs ? this.restartWaits : this.transientWaits),
          ks = performance.now();
        let os;
        return null === Cs ? (this.deadline ??= ks + 18e4, os = this.deadline) : (this.transientDeadline ??= Cs + 6e4, os = this.transientDeadline), ks + ts > os ? "over" : (null === Cs ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, Cs) {
            if (Cs.aborted) return Promise.resolve(!1);
            return new Promise((ts => {
              const ks = () => {
                  clearTimeout(os), ts(!1)
                },
                os = setTimeout((() => {
                  Cs.removeEventListener("abort", ks), ts(!0)
                }), ss);
              Cs.addEventListener("abort", ks, {
                once: !0
              })
            }))
          }(ts, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function qs(ss, Cs, ts) {
      let ks = ss,
        Es = !1;
      for (;;) {
        var zs;
        if (!ks.result.isError()) return ts.placed(), ks;
        const ss = ks.result.asError(),
          {
            retryAfterMs: hs,
            ...ps
          } = ss.debugResult,
          xs = void 0 === hs ? Os(ss) : null;
        if (void 0 === hs && null === xs) return ks;
        const Ds = await ts.waitToAskAgain(null !== hs && void 0 !== hs ? hs : Ps, null === xs ? null : null !== (zs = ks.askedAt) && void 0 !== zs ? zs : ks.at);
        if ("left" === Ds) return null;
        if ("over" === Ds) {
          if (null !== xs && !Es) return ks;
          return {
            result: os.e.errorWithCode(ss.message, ss.code, {
              ...ps,
              serverWaitEnded: !0
            }),
            at: ks.at,
            askedAt: ks.askedAt
          }
        }
        Es ||= null !== xs, ks = await Cs("unreachable" === xs)
      }
    }
  },
  6932: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return Ps(ss, Cs)
    }

    function os(ss, Cs) {
      return Ps(Es(ss), Es(Cs))
    }

    function Es(ss) {
      var Cs, ts, ks, os, Es;
      return {
        textureOverrides: null !== (Cs = ss.textureOverrides) && void 0 !== Cs ? Cs : {},
        modelOverrides: null !== (ts = ss.modelOverrides) && void 0 !== ts ? ts : {},
        skyBoxes: null !== (ks = ss.skyBoxes) && void 0 !== ks ? ks : {},
        customCss: null !== (os = ss.customCss) && void 0 !== os ? os : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Es = ss.animations) && void 0 !== Es ? Es : {}
      }
    }

    function Ps(ss, Cs) {
      if (ss === Cs) return !0;
      if ("object" !== typeof ss || "object" !== typeof Cs || null === ss || null === Cs || Array.isArray(ss) !== Array.isArray(Cs)) return !1;
      const ts = ss,
        ks = Cs,
        os = Object.keys(ts);
      return os.length === Object.keys(ks).length && os.every((ss => Object.prototype.hasOwnProperty.call(ks, ss) && Ps(ts[ss], ks[ss])))
    }
    ts.d(Cs, {
      c: () => os,
      e: () => ks
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);