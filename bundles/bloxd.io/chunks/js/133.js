export const id = 133;
export const ids = [133, 192];
export const modules = {
  10977: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => tj
    });
    var fs = xs(1861),
      Bs = xs(16),
      Gs = xs(6112),
      Ys = xs(66),
      Xs = xs(1765);
    var rs = xs(2367),
      Es = xs(1852),
      qs = xs(1636),
      Ns = xs(1418),
      Ks = xs(10980),
      ws = xs(10988),
      Ls = xs(10992),
      Vs = xs(5995),
      Fs = xs(724),
      is = xs(1339),
      Os = xs(1414),
      ps = xs(19),
      us = xs(1469),
      gs = xs(2102),
      es = xs(117),
      Rs = xs(803),
      Ss = xs(2643),
      bs = xs(1607),
      Ws = xs(1755),
      cs = xs(5315),
      Hs = xs(5935),
      vs = xs(5687),
      Us = xs(5596),
      Ts = xs(5127),
      ys = xs(3737),
      Zs = xs(133),
      Cs = xs(10994),
      As = xs(136),
      zs = xs(443),
      as = xs(755),
      ls = xs(5627),
      os = xs(439),
      ms = xs(5172),
      Is = xs(2732),
      Qs = xs(5046),
      ks = xs(1644),
      Ps = xs(1787),
      ns = xs(6785),
      Ms = xs(1831),
      ts = xs(11001),
      hs = xs(4729),
      Ds = xs(1518);

    function sj() {
      (0, Ys.useEffect)((() => {
        hs.h.skipPlayWait()
      }), [])
    }

    function jj(ss) {
      let {
        onApply: ds,
        onSkip: xs
      } = ss;
      const {
        t: fs
      } = (0, Ns.I)();
      return sj(), (0, Ds.jsx)(ks.h, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, Ds.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [fs("customTexturePack:downloadPrompt"), (0, Ds.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: fs("customTexturePack:authorWarning")
          }), (0, Ds.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: fs("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: ds
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: xs
        }
      })
    }

    function dj(ss) {
      let {
        onRetry: ds,
        onSkip: xs
      } = ss;
      return sj(), (0, Ds.jsx)(ks.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: ds
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: xs
        }
      })
    }
    async function xj(ss, ds) {
      let xs = !1;
      const fs = qs.NotificationProvider.showCustomPopup({
          body: ds => ss((() => {
            xs = !0, ds()
          }), ds),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Bs = () => {
          fs.tearDownNotification()
        };
      return null === ds || void 0 === ds || ds.addEventListener("abort", Bs, {
        once: !0
      }), await fs.getResult(), null === ds || void 0 === ds || ds.removeEventListener("abort", Bs), xs && !(null !== ds && void 0 !== ds && ds.aborted)
    }

    function fj(ss) {
      return xj(((ss, ds) => (0, Ds.jsx)(dj, {
        onRetry: ss,
        onSkip: ds
      })), ss)
    }

    function Jj() {
      return xj(((ss, ds) => (0, Ds.jsx)(jj, {
        onApply: ss,
        onSkip: ds
      })))
    }
    Jj.failed = (ss, ds) => (0, Ms.f)(ds) ? Promise.resolve(!1) : fj();
    let Bj = {
      wanted: !1
    };
    let Gj = null;

    function Yj(ss) {
      ss.setGamePackConfirm(Jj), Gj = ss
    }
    var Xj = xs(2699),
      rj = xs(31),
      Ej = xs(5134),
      qj = xs(6853);
    const Nj = 1e4;
    async function Kj(ss, ds) {
      const xs = await (0, ns.b)(ds);
      if (xs) return {
        pack: xs,
        key: ds
      };
      const fs = await is.userContextManager.getCurrentUserContext(),
        Bs = (await Ms.b.getGame(fs, ss, !0)).customTexturePackKey;
      if (!Bs) return null;
      const Gs = await (0, ns.b)(Bs);
      if (!Gs) throw new Error("The texture pack could not be found");
      return {
        pack: Gs,
        key: Bs
      }
    }

    function wj(ss) {
      let {
        schematicId: ds,
        texturePackKey: xs,
        fetched: fs,
        onClose: Bs
      } = ss;
      const [Gs, Xs] = (0, Ys.useState)("prompt"), [rs, Es] = (0, Ys.useState)(null), qs = (0, Xj.c)();

      function Ns() {
        Bs()
      }
      return "prompt" === Gs ? (0, Ds.jsx)(jj, {
        onApply: async function() {
          Xs("downloading");
          try {
            const ss = null !== fs && void 0 !== fs ? fs : await Kj(ds, xs);
            if (!qs.current) return;
            if (!ss) return void Bs();
            if ((0, ms.m)(ss.pack)) return void Xs("refused");
            const Gs = Qs.c.toJson(),
              Ys = Qs.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (Qs.c.setFromJson(ss.pack, "customGame"), await Qs.c.saveTemporaryTexturePack(ss.key), qs.current) return void(0, gs.reloadBloxd)();
            Qs.c.setFromJson(Gs, Ys), await (0, Ej.s)(rj.g)
          } catch (ss) {
            Es(ss instanceof Error ? ss.message : String(ss)), Xs("error")
          }
        },
        onSkip: Ns
      }) : "downloading" === Gs ? (0, Ds.jsx)(ks.h, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, Ds.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, Ds.jsx)(Ps.d, {
            showFace: !0
          })
        })
      }) : "error" === Gs ? (0, Ds.jsx)(ks.h, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: rs,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ns
        }
      }) : "refused" === Gs ? (0, Ds.jsx)(ks.h, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Ns
        }
      }) : null
    }
    async function Lj(ss, ds) {
      await Qs.c.indexedDbValuesAreLoaded();
      const xs = await is.userContextManager.getCurrentUserContext(),
        fs = (0, as.n)(ss);
      let Bs;
      try {
        Bs = await (0, ns.f)(xs, fs)
      } catch (Es) {
        return console.error("Failed to get game", Es), void(null !== ds && void 0 !== ds && ds.aborted || (0, Ms.f)(Es) || Qs.c.isUsingCustomGameTexturePack(fs) || !await fj(ds) || await Lj(ss, ds))
      }
      if (null !== ds && void 0 !== ds && ds.aborted) return;
      const Gs = Bs.customTexturePackKey;
      if (!Gs) return void(Qs.c.isUsingTemporaryTexturePack() && ((0, gs.reloadBloxd)(), await new Promise((() => {}))));
      if (Qs.c.isUsingTemporaryTexturePack() && Qs.c.getTemporaryTexturePackSource() === Gs) return;
      let Ys;
      if (!Qs.c.isUsingTemporaryTexturePack() && Qs.c.getId() === Is.m.CUSTOM) {
        let ss, xs;
        try {
          ss = await Promise.race([Kj(fs, Gs), new Promise((ss => {
            xs = window.setTimeout(ss, Nj)
          }))])
        } catch (Es) {
          console.error("Failed to fetch the game's texture pack to compare", Es)
        } finally {
          window.clearTimeout(xs)
        }
        if (null !== ds && void 0 !== ds && ds.aborted || null === ss) return;
        if (void 0 !== ss && !(0, ms.m)(ss.pack) && (0, qj.e)(ss.pack, Qs.c.toJson())) return void Qs.c.noteOwnPackIsGamePack(ss.key);
        Ys = ss
      }
      const Xs = qs.NotificationProvider.showCustomPopup({
          body: ss => (0, Ds.jsx)(wj, {
            schematicId: fs,
            texturePackKey: Gs,
            fetched: Ys,
            onClose: ss
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        rs = () => {
          Xs.tearDownNotification()
        };
      null === ds || void 0 === ds || ds.addEventListener("abort", rs, {
        once: !0
      }), await Xs.getResult(), null === ds || void 0 === ds || ds.removeEventListener("abort", rs)
    }
    var Vj = xs(4111),
      Fj = xs(5618),
      ij = xs(5586),
      Oj = xs(2180),
      pj = xs(11008),
      uj = xs(2156),
      gj = xs(11015),
      ej = xs(2709),
      Rj = xs(11021),
      Sj = xs(5365);
    class bj extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Wj = xs(6184),
      cj = xs(11030),
      Hj = xs(1536),
      vj = xs(2095),
      Uj = xs(1015),
      Tj = xs(11033),
      yj = xs(1183),
      Zj = xs(1826),
      Cj = xs(1205),
      Aj = xs(2764),
      zj = xs(910);

    function aj() {
      !(0, zj.g)("portrait_fov_v1") && (0, Cj.j)() && ((0, zj.l)("portrait_fov_v1"), (0, Aj.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Zj.flushClientAnalyticsEvents)())
    }
    var lj = xs(1176);

    function oj(ss, ds, xs) {
      let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Cs.j)();
      const Bs = (0, Cs.g)((0, Zs.c)(ss, ds), fs);
      return void 0 === xs ? Bs : (0, Zs.n)(Bs, xs)
    }

    function mj() {
      const ss = Bs.c.get("clientEscMenuOptions");
      rs.gameBridge.send("setLookSensitivity", Bs.c.get("isTouchScreen") ? (0, yj.H)(ss) : ss.mouseSensitivity)
    }
    const Ij = 45e3;

    function Qj(ss) {
      return Vs.b.setupDiscordLobby(ss, "classic").then((() => ({
        next: "matchmake",
        discordContext: ss
      }))).catch((ss => (console.error("Failed to setup discord lobby", ss), {
        next: "back"
      })))
    }

    function kj(ss) {
      switch (ss.next) {
        case "joinWithContext":
          return Qj(ss.discordContext);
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

    function Pj(ss) {
      if (null === ss || void 0 === ss || !ss.isError()) return !1;
      const ds = ss.asError();
      return ds.code === Fs.i.REQUEST_TO_MATCHMAKING && !(0, vj.e)(ds.debugResult.error)
    }

    function nj(ss) {
      return !0 === (null === ss || void 0 === ss ? void 0 : ss.isError()) && !0 === ss.asError().debugResult.serverWaitEnded
    }
    async function Mj(ss, ds, xs, fs) {
      const Ys = (0, Wj.F)(ds);
      async function Xs(ss, ds, xs, Xs) {
        if (Xs.aborted) return null;
        null === Bs.c.get("gameEntrySource") && (0, Bs.l)("directPlayUrl"), Uj.D && (0, ts.loadWasmPlay)().catch((() => {})), Bs.c.set({
          gameState: "findingLobby"
        }), ps.k.EE("loadingScreenState", "loadingPage:findingLobby");
        const Es = await is.userContextManager.getCurrentUserContext();
        Es.playerHasRank("admin") || rs.gameBridge.send("setRequestedReview", null), rs.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: ds,
          discordContext: ss instanceof zs.g ? ss.getSerialisableParams() : null
        });
        const qs = hs.h.playInputAt();
        (0, Oj.f)(null !== qs && void 0 !== qs ? qs : performance.now()), fs.fromTap = null !== qs, fs.mark("phase_join_started");
        const Ns = await async function(ss, ds, xs, fs, Bs, Ys, Xs) {
          try {
            await (0, lj.j)(Gs.reqLibsLoadedPromise, Ij, "Required libraries timed out")
          } catch (rs) {
            const ss = rs instanceof lj.e ? `Required libraries still loading after ${Ij/1e3} s: ${(0,Gs.requiredLibsPending)().join(", ")}` : rs.toString();
            return us.c.errorWithCode(ss, Fs.i.LOAD_REQUIRED_LIBS, {
              error: rs,
              severity: "medium"
            })
          }
          return ps.k.EE("matchmakeAndPlayStepCompleted", {
            step: Fs.i.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Xs.mark("phase_libs"), (0, Gs.matchmakeAndPlayMaybeUnloaded)(ss, ds, xs, fs, Bs, Ys, Xs)
        }(ss, ds, xs, Es, Xs, Ys, fs), Ks = Ns.isError() ? Ns.asError() : null;
        if (Xs.aborted) return Ks && (0, gj.f)(Ns), rs.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Ks && void 0 !== Ks && Ks.debugResult.Wj) return console.log("Join cancelled:", Ks.message), null;
        if (Ks) return Ns;
        const {
          gameNameWithVariation: ws,
          lobbyName: Ls
        } = Ns.getValue();
        return mj(), (0, Hj.bb)().setGameViewShown(!0), Es.recordJoin(ws, Ls), (0, ls.g)(ws), (0, bs.S)(), Ns
      }
      return Ys && (0, Bs.l)("updateRejoin"), (0, ej.i)((async Bs => {
        fs.mark("phase_prepared");
        const Gs = Os.m.waitOnCheckFromPlay();
        try {
          var Es;
          let fs = ss,
            Gs = await Xs(fs, ds, xs, Bs);
          for (let ss = 0; Ys && ss < Wj.h; ss++) {
            if (nj(Gs)) {
              if ("string" !== typeof fs || !(0, os.G)(fs)) break;
              ss = Wj.h - 1, (0, cj.l)(Bs)
            }
            if (!Pj(Gs) || !await (0, Wj.G)((0, Wj.o)(ss), Bs)) break;
            fs = (0, Wj.r)(fs, ss + 1, "string" === typeof fs && (0, os.G)(fs)), Gs = await Xs(fs, ds, xs, Bs)
          }
          return null !== (Es = Gs) && void 0 !== Es && Es.isError() && (0, gj.f)(Gs), Gs
        } catch (qs) {
          if ((0, uj.reportClientError)("matchmake_failed", qs, "unexpected"), rs.gameBridge.send("leaveGame", {
              reloadPath: Bs.aborted ? null : "/"
            }), Bs.aborted) return null;
          throw qs
        } finally {
          Gs()
        }
      }), (async ss => {
        var xs;
        if (Ys) return;
        const fs = (0, bs.K)();
        null !== fs && (await fs, ss.aborted) || (null !== (xs = As.d[ds]) && void 0 !== xs && xs.playAdBeforeMatchmaking ? (hs.h.skipPlayWait(), await new Promise((ss => {
          (0, bs.ib)((() => {
            ss(!0)
          }), "video_start")
        }))) : (0, bs.ib)((() => {}), "video_start"))
      }))
    }

    function tj() {
      const {
        t: ss
      } = (0, Ns.I)(), ds = (0, Es.useNavigatePreserveSearch)(), xs = (0, fs.v)(), Vs = (0, fs.G)(), Os = (0, Ys.useRef)({
        t: ss,
        navigate: ds
      });
      Os.current = {
        t: ss,
        navigate: ds
      };
      const Zs = (0, Ys.useRef)("");
      Zs.current = xs.pathname + xs.search;
      const {
        gameState: zs,
        clientEscMenuOptions: ls
      } = (0, Bs.o)(["gameState", "clientEscMenuOptions"]), ms = (0, Ys.useRef)(null), Is = (0, Ys.useRef)(!1), Qs = (0, Ys.useRef)(!1), [ks, Ps] = (0, Ys.useState)(0);
      var ns;
      (0, Xs.e)(Hj.b, (() => {
        Qs.current = !0, Ps((ss => ss + 1))
      })), (0, Ys.useEffect)((() => () => {
        ps.k.EE("leftPlayPage")
      }), []), (0, ej.k)(), (0, ej.l)(), ns = Uj.D, (0, Ys.useEffect)((() => {
        if (!ns) return;
        let ss = !0;
        return (0, ts.loadWasmPlay)().then((ds => {
          ss && Yj(ds)
        })).catch((() => {})), () => {
          var ds;
          ss = !1, Bj.wanted = !1, null === (ds = Gj) || void 0 === ds || ds.setGamePackConfirm(null), Gj = null
        }
      }), [ns]), (0, Ys.useEffect)((() => {
        var ss, ds, fs, Ys;
        (0, Gs.needGameClientNow)();
        const Xs = Qs.current;
        Qs.current = !1;
        const {
          t: Ns,
          navigate: Ws
        } = Os.current, cs = (0, Vj.n)(Vs, xs.search);
        if (Vs.lobbyName && !new URLSearchParams(xs.search).has("lobby")) return void Ws(oj(cs.gameNameWithVariation, cs.lobbyName, cs.review), {
          replace: !0
        });
        let zs = Promise.resolve({
          next: "matchmake"
        });
        const ls = new AbortController,
          ks = (0, Vj.e)(xs.pathname, cs.lobbyName, Bs.c.get("discordContext"));
        if (xs.pathname === Vj.d) {
          if (null === ks) return void Ws("/")
        } else if (!cs.gameNameWithVariation || !(0, os.D)(cs.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${cs.gameNameWithVariation}`), void Ws(-1);
        const Ps = ms.current;
        if (!Xs && null !== Ps && cs.gameNameWithVariation === Ps.gameNameWithVariation && cs.lobbyName === Ps.lobbyName) return;
        if (rs.gameBridge.latest("connectedGame").replay) return void(0, ej.h)(null);
        if ("releaseCountdown" === (null === (ss = (0, ys.k)(cs.gameNameWithVariation)) || void 0 === ss ? void 0 : ss.type)) return console.error(`Game hasn't been released yet: ${cs.gameNameWithVariation}`), void Ws(-1);
        null !== ks ? zs = Qj(ks) : (0, Rs.isDiscordClient)() && (0, Vj.i)(cs.lobbyName) && (zs = (0, Vj.l)(cs.lobbyName, {
          getActivitySdk: () => bs.l.discordActivity(),
          getUserContext: () => is.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Fj.d
        }).then(kj, (() => ({
          next: "matchmake"
        }))));
        const ns = Is.current;
        Is.current = !1, (0, bs.L)(), rs.gameBridge.send("setRequestedReview", null !== (ds = cs.review) && void 0 !== ds ? ds : null), Bs.c.set({
          gameState: "loadingScreen"
        });
        const Ms = function() {
            Bj.wanted = !1;
            const ss = {
              wanted: !0
            };
            return Bj = ss, () => ss.wanted
          }(),
          sj = new pj.b,
          jj = cs.gameNameWithVariation,
          dj = void 0 !== jj && (0, as.l)(jj);
        let xj = Promise.resolve();
        if (jj && (Uj.D || dj)) {
          const ss = (Uj.D ? Promise.all([(0, ts.loadWasmPlay)(), is.userContextManager.getCurrentUserContext()]).then((ss => {
            let [ds, xs] = ss;
            if (sj.mark("phase_pack_begin"), Ms()) return Yj(ds), ds.packForGame(jj, xs, Ms)
          })) : Lj(jj, ls.signal)).catch((ss => {
            console.error("Failed to check for custom texture pack", ss)
          })).then((() => {
            sj.mark("phase_pack")
          }));
          xj = ss;
          const ds = Uj.D && !dj ? (0, ts.loadWasmPlay)().catch((() => {})) : ss,
            xs = zs;
          zs = ds.then((() => xs))
        }
        Uj.D && (0, Tj.e)(xj);
        const fj = {
          wasm: Uj.D,
          game: cs.gameNameWithVariation,
          custom: dj,
          lobbyName: null !== (fs = cs.lobbyName) && void 0 !== fs ? fs : null,
          direct: null !== cs.directJoinVmUrl && void 0 !== cs.directJoinVmUrl,
          discord: null !== ks || (0, Vj.i)(cs.lobbyName),
          adBeforeMatchmaking: void 0 !== jj && !0 === (null === (Ys = As.d[jj]) || void 0 === Ys ? void 0 : Ys.playAdBeforeMatchmaking),
          afterAnother: null !== ms.current || (0, ej.d)()
        };
        (0, Rj.g)(null), (0, Sj.d)();
        const Jj = !(Gj = fj).wasm || void 0 === Gj.game || Gj.custom || Gj.direct || Gj.discord || Gj.adBeforeMatchmaking || Gj.afterAnother ? null : () => {
          (0, Oj.d)(function() {
            var ss;
            return null !== (ss = hs.h.playInputAt()) && void 0 !== ss ? ss : performance.now()
          }()),
          function(ss, ds, xs, fs) {
            const Bs = (0, Rj.f)();
            Gs.matchmakingLibrariesPromise.then((ss => {
              var xs;
              null === (xs = ss.loadGameAheadOfCode) || void 0 === xs || xs.call(ss, ds, fs)
            })).catch((() => {})), (0, Rj.g)({
              key: (0, Rj.e)(ss, ds),
              settled: Promise.all([Gs.matchmakingLibrariesPromise, is.userContextManager.getCurrentUserContext()]).then((fs => {
                let [Gs, Ys] = fs;
                if ((0, Rj.f)() !== Bs) throw new bj;
                if (void 0 === Gs.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return xs.mark("phase_ahead_sent"), Gs.matchmakeForAhead(ss, ds, Ys).then((ss => (xs.mark("phase_ahead_answered", ss.at), ss)))
              })).catch((ss => ({
                result: ss instanceof bj ? us.c.errorWithCode(ss.message, Fs.i.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Wj: !0
                }) : us.c.errorWithCode(String(ss), Fs.i.REQUEST_TO_MATCHMAKING, {
                  error: ss,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(fj.lobbyName, fj.game, sj, Nj)
        };
        var Gj;
        const Xj = null !== ms.current;
        ms.current = null, (0, ej.h)(null);
        const rj = () => {
          ns || rs.gameBridge.latest("connectedGame").review ? (0, Es.navigateToHomePage)() : (Is.current = Xj, Ws(-1))
        };
        let Ej = !1;
        const qj = xs.pathname + xs.search,
          Nj = () => !Ej && Zs.current === qj;
        return (0, Rj.b)(zs, Jj, (ss => {
          let {
            next: ds,
            discordContext: xs
          } = ss;
          Nj() && (sj.mark("phase_gate"), "matchmake" === ds ? Mj(null !== xs && void 0 !== xs ? xs : cs.lobbyName, xs ? "classic" : cs.gameNameWithVariation, cs.directJoinVmUrl, sj).then((ss => {
            if (null !== ss && Nj())
              if (ss.isError()) {
                var ds, xs;
                const fs = ss.asError(),
                  Gs = null !== (ds = fs.debugResult.severity) && void 0 !== ds ? ds : "high";
                if (ps.k.EE("joinFailed", {
                    step: null !== (xs = fs.code) && void 0 !== xs ? xs : null,
                    severity: Gs
                  }), (0, vj.e)(fs.debugResult.error)) return void vj.i.reload();
                if (fs.code === Fs.i.SHADER_PACK) return void(0, ij.e)(fs.message, Ws);
                const Ys = Bs.c.get("gameEntrySource"),
                  Xs = (0, Cs.j)(),
                  Es = fs.code === Fs.i.INITIALISE_WEBGL ? (0, vs.d)() : null,
                  {
                    error: Vs
                  } = fs.debugResult;
                let is;
                if ((0, Ls.b)(Ns, fs)) is = Promise.resolve(!1);
                else if (null !== Es) is = (0, vs.m)(Es);
                else if (Vs instanceof Ts.p) is = (0, Us.f)(Vs);
                else {
                  let ss;
                  switch (Gs) {
                    case "low":
                      ss = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ss = "face-worried";
                      break;
                    case "high":
                      ss = "face-dizzy"
                  }
                  const ds = Vs instanceof lj.e;
                  let xs = (0, Ks.f)(fs.message);
                  ds ? xs = Ns("general:gameFilesStalled") : fs.debugResult.gameServerUnreachable ? xs = Ns((0, es.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, ws.g)(fs.debugResult.joinFailure) && (xs = Ns((0, ws.m)()));
                  is = qs.NotificationProvider.showPromptPopup({
                    icon: ss,
                    title: Fs.D[fs.code],
                    subtitle: (0, Ds.jsxs)(Ds.Fragment, {
                      children: [xs, Vs instanceof Error && !ds && (0, Ds.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, Ds.jsx)(Hs.d, {
                          errorString: Vs.stack
                        })
                      })]
                    }),
                    confirmText: Ns("general:tryAgain"),
                    cancelText: Ns("general:cancel")
                  }).getResult().then((ss => !0 === ss))
                }
                is.then((ss => {
                  if (ss) {
                    (0, Bs.l)(Ys);
                    const ss = oj(cs.gameNameWithVariation, cs.lobbyName, cs.review, Xs);
                    "low" === Gs ? Ws(ss) : (0, gs.reloadBloxd)(ss)
                  }
                })), rs.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), rj()
              } else {
                const {
                  gameNameWithVariation: ds,
                  lobbyName: xs
                } = ss.getValue();
                ms.current = {
                  gameNameWithVariation: ds,
                  lobbyName: xs
                };
                const fs = oj(ds, xs, cs.review);
                Ws(fs, {
                  replace: !0
                })
              }
          })).catch((ss => {
            if (!Nj()) return;
            ps.k.EE("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const ds = (0, Cs.j)();
            qs.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, Ds.jsxs)(Ds.Fragment, {
                children: [Ns("homePage:pleaseCopyError"), (0, Ds.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, Ds.jsx)(Hs.d, {
                    errorString: ss.stack
                  })
                })]
              }),
              confirmText: Ns("general:tryAgain"),
              cancelText: Ns("general:cancel")
            }).getResult().then((ss => {
              !0 === ss && (0, gs.reloadBloxd)(oj(cs.gameNameWithVariation, cs.lobbyName, cs.review, ds))
            })), rj()
          })) : "discordLogin" === ds ? ((0, Ss.d)(), (0, Es.navigateToHomePage)()) : Ws(-1))
        }), Nj), () => {
          Ej = !0, ls.abort()
        }
      }), [Vs, xs.search, xs.pathname, ks]), (0, Ys.useEffect)((() => {
        const ss = "inGame" === zs && (0, cs.i)();
        ls.disableFullscreen && (0, Ws.g)() ? (0, Ws.l)() : ls.disableFullscreen || !(0, Ws.k)() || ss || (0, Ws.s)({
          automatic: !0
        })
      }), [zs, ls]), (0, Ys.useEffect)((() => {
        "inGame" === zs && mj()
      }), [zs, ls]), (0, Ys.useEffect)((() => {
        if ("inGame" !== zs) return;
        const ss = (0, yj.K)(mj),
          ds = ((0, yj.y)() && aj(), (0, yj.K)((ss => {
            ss && aj()
          })));
        return () => {
          ss(), ds()
        }
      }), [zs]), (0, Ys.useEffect)((() => {
        "inGame" !== zs && Bs.c.set({
          openInGameMenuName: null
        })
      }), [zs]);
      const Ms = function(ss) {
        const ds = (0, Bs.i)(ss),
          [xs, fs] = (0, Ys.useState)(0),
          [Gs, rs] = (0, Ys.useState)(!1);
        (0, Xs.e)("gameJoined", (() => {
          (0, Bs.i)(Bs.c.get("gameState")) && (fs((ss => ss + 1)), rs(!0))
        })), (0, Ys.useEffect)((() => {
          ds || rs(!1)
        }), [ds]);
        const Es = "inGame" === ss;
        return {
          mounted: Es || ds && Gs,
          shown: Es,
          key: xs
        }
      }(zs);
      return (0, Ds.jsx)(Ds.Fragment, {
        children: Ms.mounted && (0, Ds.jsx)(Gs.InGameUi, {
          shown: Ms.shown
        }, Ms.key)
      })
    }
  },
  6785: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Gs
    });
    var fs = xs(1429),
      Bs = xs(1831);
    async function Gs(ss, ds) {
      try {
        return await Bs.b.getGame(ss, ds, !0)
      } catch (xs) {
        if ((0, Bs.f)(xs)) throw xs;
        return console.error("Failed to get game, asking again", xs), await Bs.b.getGame(ss, ds, !0)
      }
    }
    async function Ys(ss) {
      const ds = await fetch(`${fs.clientSideServerUrls.s3Url}/${ss}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ds.status || 403 === ds.status) return null;
      if (!ds.ok) throw new Error(`Failed to download the texture pack (${ds.status})`);
      return await ds.json()
    }
  },
  10992: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Fs,
      c: () => is
    });
    var fs = xs(724),
      Bs = xs(856),
      Gs = xs(755),
      Ys = xs(1294),
      Xs = xs(439),
      rs = xs(2367),
      Es = xs(3737),
      qs = xs(1831),
      Ns = xs(1636),
      Ks = xs(1339),
      ws = xs(10988),
      Ls = xs(1852),
      Vs = xs(1877);

    function Fs(ss, ds) {
      const xs = !0 === ds.debugResult.gameRefused,
        Gs = xs || ds.code === fs.i.REQUEST_TO_MATCHMAKING ? (0, ws.p)(ds.message) : null;
      if (null !== Gs) return gs(ss, ss((0, ws.u)(Gs)), ss(ws.t[Gs])), !0;
      if (xs) return async function(ss) {
        const {
          gameNameWithVariation: ds,
          lobbyName: xs,
          shownLobbyName: fs
        } = rs.gameBridge.latest("connectedGame"), Bs = "classic" === ds && (0, Xs.z)(xs) ? fs : await (0, Es.g)(ss, ds, xs);
        return "" !== Bs ? ss("general:cantJoinGame", {
          game: Bs
        }) : ss("general:cantJoinThisGame")
      }(ss).then((xs => {
        gs(ss, xs, ds.message)
      })), !0;
      const {
        joinFailure: Ys
      } = ds.debugResult, qs = "refused" === (null === Ys || void 0 === Ys ? void 0 : Ys.at) ? Ys.code : null;
      return qs === Bs.d.reviewLobbyEmpty.code ? (gs(ss, ss("general:cantJoinThisGame"), Bs.d.reviewLobbyEmpty.text), !0) : qs === Bs.d.schematicNotPublished.code ? (async function(ss, ds) {
        const xs = Os(),
          fs = await us(xs);
        if (null === fs || fs.gamePublished || !await async function(ss) {
            const ds = await Ks.userContextManager.getCurrentUserContext();
            return !ds.playerHasRank("developer") || ds.getPlayerName() === ss.owner.name
          }(fs)) return void gs(ss, ss("general:cantJoinThisGame"), ds);
        await ps(ss, "rocket-launch", ss("studio:gameNotPublishedTitle", {
          game: fs.name
        }), ss("studio:publishInStudio"), xs)
      }(ss, ds.message), !0) : (qs === Bs.d.schematicBanned.code || qs === Bs.d.customGameTakenDown.code) && (us(Os()).then((ds => {
        is(ss, ds)
      })), !0)
    }

    function is(ss, ds) {
      !0 !== (null === ds || void 0 === ds ? void 0 : ds.takenDown) ? gs(ss, ss("general:cantJoinThisGame"), Bs.d.customGameTakenDown.text) : ps(ss, "lock", ss("studio:gameTakenDownTitle", {
        game: ds.name
      }), ss("studio:viewInStudio"), ds.schematicId)
    }

    function Os() {
      return (0, Gs.n)(rs.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function ps(ss, ds, xs, fs, Bs) {
      !0 === await Ns.NotificationProvider.showPromptPopup({
        icon: ds,
        title: xs,
        confirmText: fs,
        cancelText: ss("general:cancel")
      }).getResult() && (0, Ls.navigatePreserveSearch)((0, Vs.p)((0, Ys.d)(Bs), "manage"))
    }
    async function us(ss) {
      try {
        return await qs.b.getGame(await Ks.userContextManager.getCurrentUserContext(), ss, !0)
      } catch (ds) {
        return (0, qs.f)(ds) || console.error(`Failed to get game ${ss}`, ds), null
      }
    }

    function gs(ss, ds, xs) {
      Ns.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: ds,
        subtitle: xs,
        confirmText: ss("general:ok"),
        cancelText: ""
      })
    }
  },
  11008: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Bs,
      e: () => Ys
    });
    var fs = xs(849);
    class Bs {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, ds)
      }
      marked() {
        return fs.S.flatMap((ss => {
          var ds;
          const xs = null !== (ds = this.marks.get(ss)) && void 0 !== ds ? ds : Gs.marks.get(ss);
          return void 0 === xs ? [] : [
            [ss, xs]
          ]
        }))
      }
    }
    const Gs = new Bs;

    function Ys(ss) {
      Gs.mark(ss)
    }
  },
  10994: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Vs,
      g: () => Ls,
      j: () => ws,
      k: () => Ks
    });
    const fs = {
      reason: "matchNotKept"
    };
    const Bs = "replays/m/",
      Gs = "A-Za-z0-9_",
      Ys = new RegExp(`^${Bs.replace(/\//g,"\\/")}\\d{8}\\/[${Gs}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Xs = xs(724),
      rs = xs(1831),
      Es = xs(131),
      qs = xs(1339),
      Ns = xs(10999);

    function Ks() {
      const ss = Es.currentUrl.getSearchParam(Es.MATCH_REPLAY_PARAM);
      return null === ss ? null : (Es.currentUrl.removeSearchParam(Es.MATCH_REPLAY_PARAM), function(ss) {
        return "string" === typeof ss && Ys.test(ss)
      }(ss) ? ss : null)
    }

    function ws() {
      return Es.currentUrl.getSearchParam(Es.MATCH_REPLAY_PARAM)
    }

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ws();
      if (null === ds) return ss;
      const xs = new URL(ss, window.location.origin);
      return xs.searchParams.set(Es.MATCH_REPLAY_PARAM, ds), xs.pathname + xs.search + xs.hash
    }
    async function Vs(ss) {
      (0, Ns.h)(Ns.c.matchDownloading);
      try {
        return {
          bytes: await rs.b.getMatchReplay(await qs.userContextManager.getCurrentUserContext(), ss),
          source: {
            fileName: ss.slice(ss.lastIndexOf("/") + 1)
          }
        }
      } catch (xs) {
        const ss = xs instanceof Xs.e && 435 === xs.httpCode && ("object" === typeof(ds = xs.responseBody) && null !== ds && ds.reason === fs.reason) ? Ns.c.matchNotKept : Ns.c.matchDownloadFailed;
        throw new Error(ss.text, {
          cause: xs
        })
      } finally {
        (0, Ns.e)(Ns.c.matchDownloading)
      }
      var ds
    }
  },
  10999: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      e: () => Es,
      h: () => qs,
      k: () => rs
    });
    var fs = xs(19);
    const Bs = 1500,
      Gs = 1e3,
      Ys = {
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
      Xs = new Set(Object.values(Ys).filter((ss => "Error" === ss.type)).map((ss => ss.text)));

    function rs(ss) {
      return ss instanceof Error && Xs.has(ss.message) ? ss.message : void 0
    }

    function Es(ss) {
      fs.k.EE("hideBottomMessage", ss.text)
    }

    function qs(ss) {
      var ds;
      const xs = null !== (ds = ss.timeoutMs) && void 0 !== ds ? ds : "Error" === ss.type ? Bs : Gs;
      fs.k.EE("showBottomMessage", {
        message: ss.text,
        timeoutLength: xs,
        type: ss.type
      })
    }
  },
  11033: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Gs,
      e: () => Bs
    });
    let fs = Promise.resolve();

    function Bs(ss) {
      fs = ss
    }

    function Gs() {
      return fs
    }
  },
  11021: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es,
      e: () => Gs,
      f: () => Xs,
      g: () => Ys,
      k: () => rs
    });
    let fs = null,
      Bs = 0;

    function Gs(ss, ds) {
      return `${ds}\n${null!==ss&&void 0!==ss?ss:""}`
    }

    function Ys(ss) {
      null === ss && Bs++, fs = ss
    }

    function Xs() {
      return Bs
    }

    function rs(ss) {
      const ds = fs;
      return fs = null, null !== ds && ds.key === ss ? ds.settled : null
    }

    function Es(ss, ds, xs, fs) {
      let Bs = !1;
      const Gs = () => {
        null !== ds && !Bs && fs() && (Bs = !0, ds())
      };
      null !== ds && setTimeout(Gs, 0), ss.then((ss => {
        Gs(), xs(ss)
      }))
    }
  },
  11001: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      importClientLoad: () => Ns,
      loadWasmPlay: () => Ls,
      loadWasmPlayAhead: () => Vs,
      loadWasmPreviews: () => Fs
    });
    var fs = xs(5046),
      Bs = xs(3449),
      Gs = xs(2713),
      Ys = xs(6091),
      Xs = xs(5402),
      rs = xs(6121),
      Es = xs(11008);
    let qs = null;

    function Ns() {
      return Promise.all([xs.e(99), xs.e(116), xs.e(142), xs.e(266), xs.e(160), xs.e(159), xs.e(271), xs.e(78)]).then((() => xs(44432)))
    }

    function Ks() {
      return Promise.all([xs.e(95), xs.e(99), xs.e(116), xs.e(142), xs.e(266), xs.e(160), xs.e(159), xs.e(241), xs.e(188), xs.e(268), xs.e(114), xs.e(255), xs.e(271), xs.e(83)]).then((() => xs(44468)))
    }

    function ws() {
      Promise.all([xs.e(92), xs.e(96), xs.e(93), xs.e(97), xs.e(94), xs.e(95), xs.e(116), xs.e(113), xs.e(334), xs.e(335), xs.e(226), xs.e(307), xs.e(255), xs.e(60)]).then((() => xs(44611))).catch((() => {}))
    }

    function Ls() {
      return Ys.b.cancelDownloadForJoin(), (0, Xs.c)(), (0, Bs.g)(), (0, rs.i)(), (0, Gs.f)(), ws(), Ns().then((ss => {
        let {
          startJoinLoad: ds
        } = ss;
        ds()
      }), (() => {})), qs ??= Ks().then((ss => ((0, Es.e)("phase_chunk"), ss.startWasmPlay(), (0, Es.e)("phase_start"), ss.followPageUiPack((ss => {
        fs.c.showGamePack(ss)
      })), ss)), (ss => {
        throw qs = null, ss
      })), qs
    }

    function Vs() {
      return ws(), xs.e(135).then((() => xs(44637))).catch((() => {})), Ks().then((() => {
        (0, Es.e)("phase_chunk")
      }))
    }

    function Fs() {
      return Ks().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  },
  11015: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      f: () => qs
    });
    var fs = xs(724),
      Bs = xs(2156),
      Gs = xs(5127),
      Ys = xs(5594),
      Xs = xs(2095);
    const rs = new WeakSet;

    function Es(ss) {
      return !0 !== ss.Wj && !(0, Xs.e)(ss.error)
    }

    function qs(ss) {
      const ds = ss.asError(),
        {
          debugResult: xs
        } = ds;
      if (rs.has(xs) || !Es(xs)) return;
      rs.add(xs), console.log("Failed to join lobby:", ds.message);
      const Xs = "timedOut" === xs.gameServerUnreachable;
      (0, Bs.reportClientError)("matchmake_failed", ds.message, Xs ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : fs.i[ds.code]);
      const {
        error: qs
      } = xs;
      if (qs instanceof Gs.p && "default" !== qs.packSource) {
        const ss = (0, Ys.g)("js", "game" === qs.packSource ? "game" : "page", (0, Ys.j)(qs));
        (0, Bs.reportClientError)("texture_pack", qs, ss)
      }
    }
  },
  10988: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      g: () => rs,
      i: () => Ys,
      m: () => qs,
      p: () => Ns,
      t: () => ws,
      u: () => Ks
    });
    var fs = xs(856),
      Bs = xs(6034);

    function Gs(ss) {
      return Ys(ss) === fs.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ys(ss) {
      return "object" === typeof ss && null !== ss ? ss.code : void 0
    }
    const Xs = new Set([fs.d.failedConnectionArgs.code, fs.d.failedConnectionArgs2.code, fs.d.failedConnectionArgs4.code, fs.d.failedConnectionArgs5.code]);

    function rs(ss) {
      return "refused" === (null === ss || void 0 === ss ? void 0 : ss.at) && Xs.has(ss.code)
    }
    let Es = 0;

    function qs() {
      return Es++, 1 === Es ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ns(ss) {
      var ds;
      return null !== (ds = Object.keys(Bs.b).find((ds => Bs.b[ds] === ss))) && void 0 !== ds ? ds : null
    }

    function Ks(ss) {
      return "notWhitelisted" === ss ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ws = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10980: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Es,
      f: () => rs
    });
    var fs = xs(456);

    function Bs(ss) {
      if (!ss.startsWith("{")) return ss;
      let ds;
      try {
        ds = JSON.parse(ss)
      } catch {
        return ss
      }
      return function(ss) {
        if (null === (0, fs.Ye)(ss)) return !1;
        const {
          params: ds
        } = ss;
        return void 0 === ds || "object" === typeof ds && null !== ds && Object.values(ds).every((ss => "string" === typeof ss))
      }(ds) ? ds : ss
    }
    var Gs = xs(1418),
      Ys = xs(1477);

    function Xs(ss) {
      return (0, Gs.B)(Ys.h.get().getCurrentLanguageCode(), ss.translationKey, ss.params)
    }

    function rs(ss) {
      const ds = Bs(ss);
      return "string" === typeof ds ? ds : Xs(ds)
    }

    function Es(ss) {
      const ds = Bs(ss);
      return "string" === typeof ds ? ds : Xs({
        translationKey: "moderation:kicked",
        params: {
          reason: Xs(ds)
        }
      })
    }
  },
  11030: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Ks,
      g: () => rs,
      k: () => Es,
      l: () => Ns,
      m: () => ws
    });
    var fs = xs(724),
      Bs = xs(1469),
      Gs = xs(2150);
    const Ys = 5e3;

    function Xs(ss) {
      return ss.code !== fs.i.REQUEST_TO_MATCHMAKING || !0 === ss.debugResult.Wj ? null : void 0 !== ss.debugResult.error ? (0, Gs.d)(ss.debugResult.error) ? "unreachable" : null : ss.message === fs.j ? "noServer" : null
    }

    function rs(ss, ds) {
      return Bs.c.errorWithCode(ss, fs.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== ds && Number.isFinite(ds) ? {
          retryAfterMs: ds
        } : {}
      })
    }

    function Es(ss) {
      return Bs.c.errorWithCode(String(ss), fs.i.REQUEST_TO_MATCHMAKING, {
        error: ss,
        severity: "medium"
      })
    }
    const qs = new WeakSet;

    function Ns(ss) {
      qs.add(ss)
    }
    class Ks {
      constructor(ss, ds) {
        this.joinSignal = ss, this.onWaiting = ds, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, qs.has(ss) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const xs = function(ss, ds) {
            let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const fs = Math.min(Math.max(ss * 2 ** ds, 2e3), 15e3);
            return Math.round(fs * (.75 + .5 * xs()))
          }(ss, null === ds ? this.restartWaits : this.transientWaits),
          fs = performance.now();
        let Bs;
        return null === ds ? (this.deadline ??= fs + 18e4, Bs = this.deadline) : (this.transientDeadline ??= ds + 6e4, Bs = this.transientDeadline), fs + xs > Bs ? "over" : (null === ds ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ss, ds) {
            if (ds.aborted) return Promise.resolve(!1);
            return new Promise((xs => {
              const fs = () => {
                  clearTimeout(Bs), xs(!1)
                },
                Bs = setTimeout((() => {
                  ds.removeEventListener("abort", fs), xs(!0)
                }), ss);
              ds.addEventListener("abort", fs, {
                once: !0
              })
            }))
          }(xs, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function ws(ss, ds, xs) {
      let fs = ss,
        Gs = !1;
      for (;;) {
        var rs;
        if (!fs.result.isError()) return xs.placed(), fs;
        const ss = fs.result.asError(),
          {
            retryAfterMs: Es,
            ...qs
          } = ss.debugResult,
          Ns = void 0 === Es ? Xs(ss) : null;
        if (void 0 === Es && null === Ns) return fs;
        const Ks = await xs.waitToAskAgain(null !== Es && void 0 !== Es ? Es : Ys, null === Ns ? null : null !== (rs = fs.askedAt) && void 0 !== rs ? rs : fs.at);
        if ("left" === Ks) return null;
        if ("over" === Ks) {
          if (null !== Ns && !Gs) return fs;
          return {
            result: Bs.c.errorWithCode(ss.message, ss.code, {
              ...qs,
              serverWaitEnded: !0
            }),
            at: fs.at,
            askedAt: fs.askedAt
          }
        }
        Gs ||= null !== Ns, fs = await ds("unreachable" === Ns)
      }
    }
  },
  6853: (ss, ds, xs) => {
    function fs(ss, ds) {
      return Ys(ss, ds)
    }

    function Bs(ss, ds) {
      return Ys(Gs(ss), Gs(ds))
    }

    function Gs(ss) {
      var ds, xs, fs, Bs, Gs;
      return {
        textureOverrides: null !== (ds = ss.textureOverrides) && void 0 !== ds ? ds : {},
        modelOverrides: null !== (xs = ss.modelOverrides) && void 0 !== xs ? xs : {},
        skyBoxes: null !== (fs = ss.skyBoxes) && void 0 !== fs ? fs : {},
        customCss: null !== (Bs = ss.customCss) && void 0 !== Bs ? Bs : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Gs = ss.animations) && void 0 !== Gs ? Gs : {}
      }
    }

    function Ys(ss, ds) {
      if (ss === ds) return !0;
      if ("object" !== typeof ss || "object" !== typeof ds || null === ss || null === ds || Array.isArray(ss) !== Array.isArray(ds)) return !1;
      const xs = ss,
        fs = ds,
        Bs = Object.keys(xs);
      return Bs.length === Object.keys(fs).length && Bs.every((ss => Object.prototype.hasOwnProperty.call(fs, ss) && Ys(xs[ss], fs[ss])))
    }
    xs.d(ds, {
      e: () => Bs,
      g: () => fs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);