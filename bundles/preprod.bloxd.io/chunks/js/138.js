export const id = 138;
export const ids = [138, 198];
export const modules = {
  11601: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => Sp
    });
    var Lt = ht(1857),
      Rt = ht(22),
      At = ht(6659),
      bt = ht(64),
      Ut = ht(1760);
    var Gt = ht(2391),
      et = ht(1847),
      kt = ht(1631),
      mt = ht(1418),
      Tt = ht(11607),
      Ot = ht(11613),
      rt = ht(11615),
      ft = ht(2755),
      Kt = ht(707),
      it = ht(1348),
      qt = ht(1413),
      ot = ht(26),
      It = ht(1452),
      Qt = ht(2169),
      Yt = ht(97),
      Bt = ht(781),
      Dt = ht(2623),
      Mt = ht(1605),
      Ct = ht(1750),
      jt = ht(5828),
      lt = ht(6432),
      Xt = ht(6168),
      st = ht(6084),
      dt = ht(5642),
      Wt = ht(2767),
      ut = ht(118),
      Pt = ht(11618),
      gt = ht(123),
      Ft = ht(421),
      nt = ht(741),
      vt = ht(6115),
      Zt = ht(417),
      yt = ht(5687),
      Nt = ht(2707),
      wt = ht(5543),
      xt = ht(1640),
      Ht = ht(1771),
      Vt = ht(7316),
      ct = ht(1823),
      zt = ht(11629),
      Et = ht(5445),
      St = ht(1504);

    function Jt() {
      (0, bt.useEffect)((() => {
        Et.f.skipPlayWait()
      }), [])
    }

    function tp(tt) {
      let {
        onApply: pt,
        onSkip: ht
      } = tt;
      const {
        t: Lt
      } = (0, mt.A)();
      return Jt(), (0, St.jsx)(xt.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, St.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Lt("customTexturePack:downloadPrompt"), (0, St.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Lt("customTexturePack:authorWarning")
          }), (0, St.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Lt("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: pt
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: ht
        }
      })
    }

    function pp(tt) {
      let {
        onRetry: pt,
        onSkip: ht
      } = tt;
      return Jt(), (0, St.jsx)(xt.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: pt
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: ht
        }
      })
    }
    async function hp(tt, pt) {
      let ht = !1;
      const Lt = kt.NotificationProvider.showCustomPopup({
          body: pt => tt((() => {
            ht = !0, pt()
          }), pt),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Rt = () => {
          Lt.tearDownNotification()
        };
      return null === pt || void 0 === pt || pt.addEventListener("abort", Rt, {
        once: !0
      }), await Lt.getResult(), null === pt || void 0 === pt || pt.removeEventListener("abort", Rt), ht && !(null !== pt && void 0 !== pt && pt.aborted)
    }

    function Lp(tt) {
      return hp(((tt, pt) => (0, St.jsx)(pp, {
        onRetry: tt,
        onSkip: pt
      })), tt)
    }

    function Rp() {
      return hp(((tt, pt) => (0, St.jsx)(tp, {
        onApply: tt,
        onSkip: pt
      })))
    }
    Rp.failed = (tt, pt) => (0, ct.g)(pt) ? Promise.resolve(!1) : Lp();
    let Ap = {
      wanted: !1
    };
    let bp = null;

    function Up(tt) {
      tt.setGamePackConfirm(Rp), bp = tt
    }
    var Gp = ht(2680),
      ep = ht(39),
      kp = ht(5653),
      mp = ht(7374);
    const Tp = 1e4;
    async function Op(tt, pt) {
      const ht = await (0, Vt.e)(pt);
      if (ht) return {
        pack: ht,
        key: pt
      };
      const Lt = await it.userContextManager.getCurrentUserContext(),
        Rt = (await ct.d.getGame(Lt, tt, !0)).customTexturePackKey;
      if (!Rt) return null;
      const At = await (0, Vt.e)(Rt);
      if (!At) throw new Error("The texture pack could not be found");
      return {
        pack: At,
        key: Rt
      }
    }

    function rp(tt) {
      let {
        schematicId: pt,
        texturePackKey: ht,
        fetched: Lt,
        onClose: Rt
      } = tt;
      const [At, Ut] = (0, bt.useState)("prompt"), [Gt, et] = (0, bt.useState)(null), kt = (0, Gp.d)();

      function mt() {
        Rt()
      }
      return "prompt" === At ? (0, St.jsx)(tp, {
        onApply: async function() {
          Ut("downloading");
          try {
            const tt = null !== Lt && void 0 !== Lt ? Lt : await Op(pt, ht);
            if (!kt.current) return;
            if (!tt) return void Rt();
            if ((0, yt.l)(tt.pack)) return void Ut("refused");
            const At = wt.b.toJson(),
              bt = wt.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (wt.b.setFromJson(tt.pack, "customGame"), await wt.b.saveTemporaryTexturePack(tt.key), kt.current) return void(0, Qt.reloadBloxd)();
            wt.b.setFromJson(At, bt), await (0, kp.r)(ep.f)
          } catch (tt) {
            et(tt instanceof Error ? tt.message : String(tt)), Ut("error")
          }
        },
        onSkip: mt
      }) : "downloading" === At ? (0, St.jsx)(xt.k, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, St.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, St.jsx)(Ht.b, {
            showFace: !0
          })
        })
      }) : "error" === At ? (0, St.jsx)(xt.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: Gt,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: mt
        }
      }) : "refused" === At ? (0, St.jsx)(xt.k, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: mt
        }
      }) : null
    }
    async function fp(tt, pt) {
      await wt.b.indexedDbValuesAreLoaded();
      const ht = await it.userContextManager.getCurrentUserContext(),
        Lt = (0, nt.o)(tt);
      let Rt;
      try {
        Rt = await (0, Vt.f)(ht, Lt)
      } catch (et) {
        return console.error("Failed to get game", et), void(null !== pt && void 0 !== pt && pt.aborted || (0, ct.g)(et) || wt.b.isUsingCustomGameTexturePack(Lt) || !await Lp(pt) || await fp(tt, pt))
      }
      if (null !== pt && void 0 !== pt && pt.aborted) return;
      const At = Rt.customTexturePackKey;
      if (!At) return void(wt.b.isUsingTemporaryTexturePack() && ((0, Qt.reloadBloxd)(), await new Promise((() => {}))));
      if (wt.b.isUsingTemporaryTexturePack() && wt.b.getTemporaryTexturePackSource() === At) return;
      let bt;
      if (!wt.b.isUsingTemporaryTexturePack() && wt.b.getId() === Nt.s.CUSTOM) {
        let tt, ht;
        try {
          tt = await Promise.race([Op(Lt, At), new Promise((tt => {
            ht = window.setTimeout(tt, Tp)
          }))])
        } catch (et) {
          console.error("Failed to fetch the game's texture pack to compare", et)
        } finally {
          window.clearTimeout(ht)
        }
        if (null !== pt && void 0 !== pt && pt.aborted || null === tt) return;
        if (void 0 !== tt && !(0, yt.l)(tt.pack) && (0, mp.b)(tt.pack, wt.b.toJson())) return void wt.b.noteOwnPackIsGamePack(tt.key);
        bt = tt
      }
      const Ut = kt.NotificationProvider.showCustomPopup({
          body: tt => (0, St.jsx)(rp, {
            schematicId: Lt,
            texturePackKey: At,
            fetched: bt,
            onClose: tt
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Gt = () => {
          Ut.tearDownNotification()
        };
      null === pt || void 0 === pt || pt.addEventListener("abort", Gt, {
        once: !0
      }), await Ut.getResult(), null === pt || void 0 === pt || pt.removeEventListener("abort", Gt)
    }
    var Kp = ht(4293),
      ip = ht(6097),
      qp = ht(6076),
      op = ht(2232),
      Ip = ht(11632),
      Qp = ht(2215),
      Yp = ht(11634),
      Bp = ht(2689),
      Dp = ht(11642),
      Mp = ht(5890);
    class Cp extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var jp = ht(6712),
      lp = ht(11648),
      Xp = ht(1526),
      sp = ht(2165),
      dp = ht(1026),
      Wp = ht(11651),
      Pp = ht(1180),
      gp = ht(11653),
      Fp = ht(1815),
      np = ht(1194),
      vp = ht(2984),
      Zp = ht(914);

    function yp() {
      !(0, Zp.i)("portrait_fov_v1") && (0, np.g)() && ((0, Zp.p)("portrait_fov_v1"), (0, vp.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Fp.flushClientAnalyticsEvents)())
    }
    var Np = ht(1166);

    function wp(tt, pt, ht) {
      let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Pt.g)();
      const Rt = (0, Pt.e)((0, ut.e)(tt, pt), Lt);
      return void 0 === ht ? Rt : (0, ut.r)(Rt, ht)
    }

    function xp() {
      Gt.gameBridge.send("setLookSensitivity", (0, gp.c)())
    }
    const Hp = 45e3;

    function Vp(tt) {
      return ft.c.setupDiscordLobby(tt, "classic").then((() => ({
        next: "matchmake",
        discordContext: tt
      }))).catch((tt => (console.error("Failed to setup discord lobby", tt), {
        next: "back"
      })))
    }

    function cp(tt) {
      switch (tt.next) {
        case "joinWithContext":
          return Vp(tt.discordContext);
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

    function zp(tt) {
      if (null === tt || void 0 === tt || !tt.isError()) return !1;
      const pt = tt.asError();
      return pt.code === Kt.k.REQUEST_TO_MATCHMAKING && !(0, sp.d)(pt.debugResult.error)
    }

    function ap(tt) {
      return !0 === (null === tt || void 0 === tt ? void 0 : tt.isError()) && !0 === tt.asError().debugResult.serverWaitEnded
    }
    async function Ep(tt, pt, ht, Lt) {
      const bt = (0, jp.I)(pt);
      async function Ut(tt, pt, ht, Ut) {
        if (Ut.aborted) return null;
        null === Rt.b.get("gameEntrySource") && (0, Rt.k)("directPlayUrl"), dp.A && (0, zt.loadWasmPlay)().catch((() => {})), Rt.b.set({
          gameState: "findingLobby"
        }), ot.m.bm("loadingScreenState", "loadingPage:findingLobby");
        const et = await it.userContextManager.getCurrentUserContext();
        et.playerHasRank("admin") || Gt.gameBridge.send("setRequestedReview", null), Gt.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: pt,
          discordContext: tt instanceof Ft.f ? tt.getSerialisableParams() : null
        });
        const kt = Et.f.playInputAt();
        (0, op.h)(null !== kt && void 0 !== kt ? kt : performance.now()), Lt.fromTap = null !== kt, Lt.mark("phase_join_started");
        const mt = await async function(tt, pt, ht, Lt, Rt, bt, Ut) {
          try {
            await (0, Np.l)(At.reqLibsLoadedPromise, Hp, "Required libraries timed out")
          } catch (Gt) {
            const tt = Gt instanceof Np.g ? `Required libraries still loading after ${Hp/1e3} s: ${(0,At.requiredLibsPending)().join(", ")}` : Gt.toString();
            return It.d.errorWithCode(tt, Kt.k.LOAD_REQUIRED_LIBS, {
              error: Gt,
              severity: "medium"
            })
          }
          return ot.m.bm("matchmakeAndPlayStepCompleted", {
            step: Kt.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Ut.mark("phase_libs"), (0, At.matchmakeAndPlayMaybeUnloaded)(tt, pt, ht, Lt, Rt, bt, Ut)
        }(tt, pt, ht, et, Ut, bt, Lt), Tt = mt.isError() ? mt.asError() : null;
        if (Ut.aborted) return Tt && (0, Yp.d)(mt), Gt.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== Tt && void 0 !== Tt && Tt.debugResult.pA) return console.log("Join cancelled:", Tt.message), null;
        if (Tt) return mt;
        const {
          gameNameWithVariation: Ot,
          lobbyName: rt
        } = mt.getValue();
        return xp(), (0, Xp.O)().setGameViewShown(!0), et.recordJoin(Ot, rt), (0, vt.f)(Ot), (0, Mt.G)(), mt
      }
      return bt && (0, Rt.k)("updateRejoin"), (0, Bp.h)((async Rt => {
        Lt.mark("phase_prepared");
        const At = qt.h.waitOnCheckFromPlay();
        try {
          var et;
          let Lt = tt,
            At = await Ut(Lt, pt, ht, Rt);
          for (let tt = 0; bt && tt < jp.j; tt++) {
            if (ap(At)) {
              if ("string" !== typeof Lt || !(0, Zt.H)(Lt)) break;
              tt = jp.j - 1, (0, lp.k)(Rt)
            }
            if (!zp(At) || !await (0, jp.L)((0, jp.q)(tt), Rt)) break;
            Lt = (0, jp.s)(Lt, tt + 1, "string" === typeof Lt && (0, Zt.H)(Lt)), At = await Ut(Lt, pt, ht, Rt)
          }
          return null !== (et = At) && void 0 !== et && et.isError() && (0, Yp.d)(At), At
        } catch (kt) {
          if ((0, Qp.reportClientError)("matchmake_failed", kt, "unexpected"), Gt.gameBridge.send("leaveGame", {
              reloadPath: Rt.aborted ? null : "/"
            }), Rt.aborted) return null;
          throw kt
        } finally {
          At()
        }
      }), (async tt => {
        var ht;
        if (bt) return;
        const Lt = (0, Mt.A)();
        null !== Lt && (await Lt, tt.aborted) || (null !== (ht = gt.d[pt]) && void 0 !== ht && ht.playAdBeforeMatchmaking ? (Et.f.skipPlayWait(), await new Promise((tt => {
          (0, Mt.U)((() => {
            tt(!0)
          }), "video_start")
        }))) : (0, Mt.U)((() => {}), "video_start"))
      }))
    }

    function Sp() {
      const {
        t: tt
      } = (0, mt.A)(), pt = (0, et.useNavigatePreserveSearch)(), ht = (0, Lt.p)(), ft = (0, Lt.w)(), qt = (0, bt.useRef)({
        t: tt,
        navigate: pt
      });
      qt.current = {
        t: tt,
        navigate: pt
      };
      const ut = (0, bt.useRef)("");
      ut.current = ht.pathname + ht.search;
      const {
        gameState: Ft,
        clientEscMenuOptions: vt
      } = (0, Rt.l)(["gameState", "clientEscMenuOptions"]), yt = (0, bt.useRef)(null), Nt = (0, bt.useRef)(!1), wt = (0, bt.useRef)(!1), [xt, Ht] = (0, bt.useState)(0);
      var Vt;
      (0, Ut.e)(Xp.c, (() => {
        wt.current = !0, Ht((tt => tt + 1))
      })), (0, bt.useEffect)((() => () => {
        ot.m.bm("leftPlayPage")
      }), []), (0, Bp.j)(), (0, Bp.l)(), Vt = dp.A, (0, bt.useEffect)((() => {
        if (!Vt) return;
        let tt = !0;
        return (0, zt.loadWasmPlay)().then((pt => {
          tt && Up(pt)
        })).catch((() => {})), () => {
          var pt;
          tt = !1, Ap.wanted = !1, null === (pt = bp) || void 0 === pt || pt.setGamePackConfirm(null), bp = null
        }
      }), [Vt]), (0, bt.useEffect)((() => {
        var tt, pt, Lt, bt;
        (0, At.needGameClientNow)();
        const Ut = wt.current;
        wt.current = !1;
        const {
          t: mt,
          navigate: Ct
        } = qt.current, jt = (0, Kp.q)(ft, ht.search);
        if (ft.lobbyName && !new URLSearchParams(ht.search).has("lobby")) return void Ct(wp(jt.gameNameWithVariation, jt.lobbyName, jt.review), {
          replace: !0
        });
        let Ft = Promise.resolve({
          next: "matchmake"
        });
        const vt = new AbortController,
          xt = (0, Kp.g)(ht.pathname, jt.lobbyName, Rt.b.get("discordContext"));
        if (ht.pathname === Kp.c) {
          if (null === xt) return void Ct("/")
        } else if (!jt.gameNameWithVariation || !(0, Zt.G)(jt.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${jt.gameNameWithVariation}`), void Ct(-1);
        const Ht = yt.current;
        if (!Ut && null !== Ht && jt.gameNameWithVariation === Ht.gameNameWithVariation && jt.lobbyName === Ht.lobbyName) return;
        if (Gt.gameBridge.latest("connectedGame").replay) return void(0, Bp.g)(null);
        if ("releaseCountdown" === (null === (tt = (0, Wt.k)(jt.gameNameWithVariation)) || void 0 === tt ? void 0 : tt.type)) return console.error(`Game hasn't been released yet: ${jt.gameNameWithVariation}`), void Ct(-1);
        null !== xt ? Ft = Vp(xt) : (0, Bt.isDiscordClient)() && (0, Kp.k)(jt.lobbyName) && (Ft = (0, Kp.m)(jt.lobbyName, {
          getActivitySdk: () => Mt.bloxdSdkManager.discordActivity(),
          getUserContext: () => it.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: ip.b
        }).then(cp, (() => ({
          next: "matchmake"
        }))));
        const Vt = Nt.current;
        Nt.current = !1, (0, Mt.C)(), Gt.gameBridge.send("setRequestedReview", null !== (pt = jt.review) && void 0 !== pt ? pt : null), Rt.b.set({
          gameState: "loadingScreen"
        });
        const ct = function() {
            Ap.wanted = !1;
            const tt = {
              wanted: !0
            };
            return Ap = tt, () => tt.wanted
          }(),
          Jt = new Ip.d,
          tp = jt.gameNameWithVariation,
          pp = void 0 !== tp && (0, nt.j)(tp);
        let hp = Promise.resolve();
        if (tp && (dp.A || pp)) {
          const tt = (dp.A ? Promise.all([(0, zt.loadWasmPlay)(), it.userContextManager.getCurrentUserContext()]).then((tt => {
            let [pt, ht] = tt;
            if (Jt.mark("phase_pack_begin"), ct()) return (0, Wp.g)(), Up(pt), pt.packForGame(tp, ht, ct)
          })) : fp(tp, vt.signal)).catch((tt => {
            console.error("Failed to check for custom texture pack", tt)
          })).then((() => {
            Jt.mark("phase_pack")
          }));
          hp = tt;
          const pt = dp.A && !pp ? (0, zt.loadWasmPlay)().catch((() => {})) : tt,
            ht = Ft;
          Ft = pt.then((() => ht))
        }
        dp.A && (0, Wp.i)(hp);
        const Lp = {
          wasm: dp.A,
          game: jt.gameNameWithVariation,
          custom: pp,
          lobbyName: null !== (Lt = jt.lobbyName) && void 0 !== Lt ? Lt : null,
          direct: null !== jt.directJoinVmUrl && void 0 !== jt.directJoinVmUrl,
          discord: null !== xt || (0, Kp.k)(jt.lobbyName),
          adBeforeMatchmaking: void 0 !== tp && !0 === (null === (bt = gt.d[tp]) || void 0 === bt ? void 0 : bt.playAdBeforeMatchmaking),
          afterAnother: null !== yt.current || (0, Bp.d)()
        };
        (0, Dp.k)(null), (0, Mp.c)();
        const Rp = !(bp = Lp).wasm || void 0 === bp.game || bp.custom || bp.direct || bp.discord || bp.adBeforeMatchmaking || bp.afterAnother ? null : () => {
          (0, op.g)(function() {
            var tt;
            return null !== (tt = Et.f.playInputAt()) && void 0 !== tt ? tt : performance.now()
          }()),
          function(tt, pt, ht, Lt) {
            const Rt = (0, Dp.i)();
            At.matchmakingLibrariesPromise.then((tt => {
              var ht;
              null === (ht = tt.loadGameAheadOfCode) || void 0 === ht || ht.call(tt, pt, Lt)
            })).catch((() => {})), (0, Dp.k)({
              key: (0, Dp.e)(tt, pt),
              settled: Promise.all([At.matchmakingLibrariesPromise, it.userContextManager.getCurrentUserContext()]).then((Lt => {
                let [At, bt] = Lt;
                if ((0, Dp.i)() !== Rt) throw new Cp;
                if (void 0 === At.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return ht.mark("phase_ahead_sent"), At.matchmakeForAhead(tt, pt, bt).then((tt => (ht.markAnswer("ahead", tt), tt)))
              })).catch((tt => ({
                result: tt instanceof Cp ? It.d.errorWithCode(tt.message, Kt.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  pA: !0
                }) : It.d.errorWithCode(String(tt), Kt.k.REQUEST_TO_MATCHMAKING, {
                  error: tt,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Lp.lobbyName, Lp.game, Jt, Tp)
        };
        var bp;
        const Gp = null !== yt.current;
        yt.current = null, (0, Bp.g)(null);
        const ep = () => {
          Vt || Gt.gameBridge.latest("connectedGame").review ? (0, et.navigateToHomePage)() : (Nt.current = Gp, Ct(-1))
        };
        let kp = !1;
        const mp = ht.pathname + ht.search,
          Tp = () => !kp && ut.current === mp;
        return (0, Dp.b)(Ft, Rp, (tt => {
          let {
            next: pt,
            discordContext: ht
          } = tt;
          Tp() && (Jt.mark("phase_gate"), "matchmake" === pt ? Ep(null !== ht && void 0 !== ht ? ht : jt.lobbyName, ht ? "classic" : jt.gameNameWithVariation, jt.directJoinVmUrl, Jt).then((tt => {
            if (null !== tt && Tp())
              if (tt.isError()) {
                var pt, ht;
                const Lt = tt.asError(),
                  At = null !== (pt = Lt.debugResult.severity) && void 0 !== pt ? pt : "high";
                if (ot.m.bm("joinFailed", {
                    step: null !== (ht = Lt.code) && void 0 !== ht ? ht : null,
                    severity: At
                  }), (0, sp.d)(Lt.debugResult.error)) return void sp.f.reload();
                if (Lt.code === Kt.k.SHADER_PACK) return void(0, qp.b)(Lt.message, Ct);
                const bt = Rt.b.get("gameEntrySource"),
                  Ut = (0, Pt.g)(),
                  et = Lt.code === Kt.k.INITIALISE_WEBGL ? (0, Xt.c)() : null,
                  {
                    error: ft
                  } = Lt.debugResult;
                let it;
                if ((0, rt.e)(mt, Lt)) it = Promise.resolve(!1);
                else if (null !== et) it = (0, Xt.k)(et);
                else if (ft instanceof dt.s) it = (0, st.c)(ft);
                else {
                  let tt;
                  switch (At) {
                    case "low":
                      tt = "face-diagonal-mouth";
                      break;
                    case "medium":
                      tt = "face-worried";
                      break;
                    case "high":
                      tt = "face-dizzy"
                  }
                  const pt = ft instanceof Np.g;
                  let ht = (0, Tt.e)(Lt.message);
                  pt ? ht = mt("general:gameFilesStalled") : Lt.debugResult.gameServerUnreachable ? ht = mt((0, Yt.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Ot.e)(Lt.debugResult.joinFailure) && (ht = mt((0, Ot.i)()));
                  it = kt.NotificationProvider.showPromptPopup({
                    icon: tt,
                    title: Kt.z[Lt.code],
                    subtitle: (0, St.jsxs)(St.Fragment, {
                      children: [ht, ft instanceof Error && !pt && (0, St.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, St.jsx)(lt.e, {
                          errorString: ft.stack
                        })
                      })]
                    }),
                    confirmText: mt("general:tryAgain"),
                    cancelText: mt("general:cancel")
                  }).getResult().then((tt => !0 === tt))
                }
                it.then((tt => {
                  if (tt) {
                    (0, Rt.k)(bt);
                    const tt = wp(jt.gameNameWithVariation, jt.lobbyName, jt.review, Ut);
                    "low" === At ? Ct(tt) : (0, Qt.reloadBloxd)(tt)
                  }
                })), Gt.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), ep()
              } else {
                const {
                  gameNameWithVariation: pt,
                  lobbyName: ht
                } = tt.getValue();
                yt.current = {
                  gameNameWithVariation: pt,
                  lobbyName: ht
                };
                const Lt = wp(pt, ht, jt.review);
                Ct(Lt, {
                  replace: !0
                })
              }
          })).catch((tt => {
            if (!Tp()) return;
            ot.m.bm("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const pt = (0, Pt.g)();
            kt.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, St.jsxs)(St.Fragment, {
                children: [mt("homePage:pleaseCopyError"), (0, St.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, St.jsx)(lt.e, {
                    errorString: tt.stack
                  })
                })]
              }),
              confirmText: mt("general:tryAgain"),
              cancelText: mt("general:cancel")
            }).getResult().then((tt => {
              !0 === tt && (0, Qt.reloadBloxd)(wp(jt.gameNameWithVariation, jt.lobbyName, jt.review, pt))
            })), ep()
          })) : "discordLogin" === pt ? ((0, Dt.e)(), (0, et.navigateToHomePage)()) : Ct(-1))
        }), Tp), () => {
          kp = !0, vt.abort()
        }
      }), [ft, ht.search, ht.pathname, xt]), (0, bt.useEffect)((() => {
        const tt = "inGame" === Ft && (0, jt.l)();
        vt.disableFullscreen && (0, Ct.i)() ? (0, Ct.o)() : vt.disableFullscreen || !(0, Ct.m)() || tt || (0, Ct.u)({
          automatic: !0
        })
      }), [Ft, vt]), (0, bt.useEffect)((() => {
        "inGame" === Ft && xp()
      }), [Ft, vt]), (0, bt.useEffect)((() => {
        if ("inGame" !== Ft) return;
        const tt = (0, Pp.K)(xp),
          pt = (0, ot.o)("appManagerUpdated|isTouchScreen", xp),
          ht = ((0, Pp.y)() && yp(), (0, Pp.K)((tt => {
            tt && yp()
          })));
        return () => {
          tt(), pt(), ht()
        }
      }), [Ft]), (0, bt.useEffect)((() => {
        "inGame" !== Ft && Rt.b.set({
          openInGameMenuName: null
        })
      }), [Ft]);
      const ct = function(tt) {
        const pt = (0, Rt.g)(tt),
          [ht, Lt] = (0, bt.useState)(0),
          [At, Gt] = (0, bt.useState)(!1);
        (0, Ut.e)("gameJoined", (() => {
          (0, Rt.g)(Rt.b.get("gameState")) && (Lt((tt => tt + 1)), Gt(!0))
        })), (0, bt.useEffect)((() => {
          pt || Gt(!1)
        }), [pt]);
        const et = "inGame" === tt;
        return {
          mounted: et || pt && At,
          shown: et,
          key: ht
        }
      }(Ft);
      return (0, St.jsx)(St.Fragment, {
        children: ct.mounted && (0, St.jsx)(At.InGameUi, {
          shown: ct.shown
        }, ct.key)
      })
    }
  },
  7316: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => bt,
      f: () => At
    });
    var Lt = ht(1429),
      Rt = ht(1823);
    async function At(tt, pt) {
      try {
        return await Rt.d.getGame(tt, pt, !0)
      } catch (ht) {
        if ((0, Rt.g)(ht)) throw ht;
        return console.error("Failed to get game, asking again", ht), await Rt.d.getGame(tt, pt, !0)
      }
    }
    async function bt(tt) {
      const pt = await fetch(`${Lt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === pt.status || 403 === pt.status) return null;
      if (!pt.ok) throw new Error(`Failed to download the texture pack (${pt.status})`);
      return await pt.json()
    }
  },
  11615: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      f: () => it
    });
    var Lt = ht(707),
      Rt = ht(864),
      At = ht(741),
      bt = ht(1300),
      Ut = ht(417),
      Gt = ht(2391),
      et = ht(2767),
      kt = ht(1823),
      mt = ht(1631),
      Tt = ht(1348),
      Ot = ht(11613),
      rt = ht(1847),
      ft = ht(1874);

    function Kt(tt, pt) {
      const ht = !0 === pt.debugResult.gameRefused,
        At = ht || pt.code === Lt.k.REQUEST_TO_MATCHMAKING ? (0, Ot.j)(pt.message) : null;
      if (null !== At) return Qt(tt, tt((0, Ot.q)(At)), tt(Ot.m[At])), !0;
      if (ht) return async function(tt) {
        const {
          gameNameWithVariation: pt,
          lobbyName: ht,
          shownLobbyName: Lt
        } = Gt.gameBridge.latest("connectedGame"), Rt = "classic" === pt && (0, Ut.C)(ht) ? Lt : await (0, et.g)(tt, pt, ht);
        return "" !== Rt ? tt("general:cantJoinGame", {
          game: Rt
        }) : tt("general:cantJoinThisGame")
      }(tt).then((ht => {
        Qt(tt, ht, pt.message)
      })), !0;
      const {
        joinFailure: bt
      } = pt.debugResult, kt = "refused" === (null === bt || void 0 === bt ? void 0 : bt.at) ? bt.code : null;
      return kt === Rt.c.reviewLobbyEmpty.code ? (Qt(tt, tt("general:cantJoinThisGame"), Rt.c.reviewLobbyEmpty.text), !0) : kt === Rt.c.schematicNotPublished.code ? (async function(tt, pt) {
        const ht = qt(),
          Lt = await It(ht);
        if (null === Lt || Lt.gamePublished || !await async function(tt) {
            const pt = await Tt.userContextManager.getCurrentUserContext();
            return !pt.playerHasRank("developer") || pt.getPlayerName() === tt.owner.name
          }(Lt)) return void Qt(tt, tt("general:cantJoinThisGame"), pt);
        await ot(tt, "rocket-launch", tt("studio:gameNotPublishedTitle", {
          game: Lt.name
        }), tt("studio:publishInStudio"), ht)
      }(tt, pt.message), !0) : (kt === Rt.c.schematicBanned.code || kt === Rt.c.customGameTakenDown.code) && (It(qt()).then((pt => {
        it(tt, pt)
      })), !0)
    }

    function it(tt, pt) {
      !0 !== (null === pt || void 0 === pt ? void 0 : pt.takenDown) ? Qt(tt, tt("general:cantJoinThisGame"), Rt.c.customGameTakenDown.text) : ot(tt, "lock", tt("studio:gameTakenDownTitle", {
        game: pt.name
      }), tt("studio:viewInStudio"), pt.schematicId)
    }

    function qt() {
      return (0, At.o)(Gt.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function ot(tt, pt, ht, Lt, Rt) {
      !0 === await mt.NotificationProvider.showPromptPopup({
        icon: pt,
        title: ht,
        confirmText: Lt,
        cancelText: tt("general:cancel")
      }).getResult() && (0, rt.navigatePreserveSearch)((0, ft.u)((0, bt.d)(Rt), "manage"))
    }
    async function It(tt) {
      try {
        return await kt.d.getGame(await Tt.userContextManager.getCurrentUserContext(), tt, !0)
      } catch (pt) {
        return (0, kt.g)(pt) || console.error(`Failed to get game ${tt}`, pt), null
      }
    }

    function Qt(tt, pt, ht) {
      mt.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: pt,
        subtitle: ht,
        confirmText: tt("general:ok"),
        cancelText: ""
      })
    }
  },
  11632: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      f: () => Ut
    });
    var Lt = ht(856),
      Rt = ht(2054);
    class At {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, pt)
      }
      markAnswer(tt, pt) {
        this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", pt.at);
        const ht = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === pt.askedAt || this.asks.has(ht) || this.asks.set(ht, {
          sentAtMs: pt.askedAt,
          readAtMs: pt.at
        })
      }
      arrivals() {
        return Lt.L.flatMap((tt => {
          const pt = this.asks.get(tt),
            ht = void 0 === pt ? void 0 : (0, Rt.d)(pt.sentAtMs, pt.readAtMs);
          return void 0 === ht ? [] : [
            [tt, ht]
          ]
        }))
      }
      marked() {
        return Lt.L.flatMap((tt => {
          var pt;
          const ht = null !== (pt = this.marks.get(tt)) && void 0 !== pt ? pt : bt.marks.get(tt);
          return void 0 === ht ? [] : [
            [tt, ht]
          ]
        }))
      }
    }
    const bt = new At;

    function Ut(tt) {
      bt.mark(tt)
    }
  },
  11618: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => ft,
      e: () => rt,
      g: () => Ot,
      i: () => Tt
    });
    const Lt = {
      reason: "matchNotKept"
    };
    const Rt = "replays/m/",
      At = "A-Za-z0-9_",
      bt = new RegExp(`^${Rt.replace(/\//g,"\\/")}\\d{8}\\/[${At}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Ut = ht(707),
      Gt = ht(1823),
      et = ht(111),
      kt = ht(1348),
      mt = ht(11620);

    function Tt() {
      const tt = et.currentUrl.getSearchParam(et.MATCH_REPLAY_PARAM);
      return null === tt ? null : (et.currentUrl.removeSearchParam(et.MATCH_REPLAY_PARAM), function(tt) {
        return "string" === typeof tt && bt.test(tt)
      }(tt) ? tt : null)
    }

    function Ot() {
      return et.currentUrl.getSearchParam(et.MATCH_REPLAY_PARAM)
    }

    function rt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ot();
      if (null === pt) return tt;
      const ht = new URL(tt, window.location.origin);
      return ht.searchParams.set(et.MATCH_REPLAY_PARAM, pt), ht.pathname + ht.search + ht.hash
    }
    async function ft(tt) {
      (0, mt.d)(mt.b.matchDownloading);
      try {
        return {
          bytes: await Gt.d.getMatchReplay(await kt.userContextManager.getCurrentUserContext(), tt),
          source: {
            fileName: tt.slice(tt.lastIndexOf("/") + 1)
          }
        }
      } catch (ht) {
        const tt = ht instanceof Ut.b && 435 === ht.httpCode && ("object" === typeof(pt = ht.responseBody) && null !== pt && pt.reason === Lt.reason) ? mt.b.matchNotKept : mt.b.matchDownloadFailed;
        throw new Error(tt.text, {
          cause: ht
        })
      } finally {
        (0, mt.c)(mt.b.matchDownloading)
      }
      var pt
    }
  },
  11620: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => bt,
      c: () => et,
      d: () => kt,
      e: () => Gt
    });
    var Lt = ht(26);
    const Rt = 1500,
      At = 1e3,
      bt = {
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
      Ut = new Set(Object.values(bt).filter((tt => "Error" === tt.type)).map((tt => tt.text)));

    function Gt(tt) {
      return tt instanceof Error && Ut.has(tt.message) ? tt.message : void 0
    }

    function et(tt) {
      Lt.m.bm("hideBottomMessage", tt.text)
    }

    function kt(tt) {
      var pt;
      const ht = null !== (pt = tt.timeoutMs) && void 0 !== pt ? pt : "Error" === tt.type ? Rt : At;
      Lt.m.bm("showBottomMessage", {
        message: tt.text,
        timeoutLength: ht,
        type: tt.type
      })
    }
  },
  11651: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Gt,
      e: () => bt,
      g: () => Ut,
      i: () => At
    });
    let Lt = Promise.resolve(),
      Rt = !1;

    function At(tt) {
      Lt = tt, Rt = !1;
      const pt = () => {
        Lt === tt && (Rt = !1)
      };
      tt.then(pt, pt)
    }

    function bt() {
      return Lt
    }

    function Ut() {
      Rt = !0
    }

    function Gt() {
      return Rt
    }
  },
  11642: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et,
      e: () => At,
      i: () => Ut,
      k: () => bt,
      o: () => Gt
    });
    let Lt = null,
      Rt = 0;

    function At(tt, pt) {
      return `${pt}\n${null!==tt&&void 0!==tt?tt:""}`
    }

    function bt(tt) {
      null === tt && Rt++, Lt = tt
    }

    function Ut() {
      return Rt
    }

    function Gt(tt) {
      const pt = Lt;
      return Lt = null, null !== pt && pt.key === tt ? pt.settled : null
    }

    function et(tt, pt, ht, Lt) {
      let Rt = !1;
      const At = () => {
        null !== pt && !Rt && Lt() && (Rt = !0, pt())
      };
      null !== pt && setTimeout(At, 0), tt.then((tt => {
        At(), ht(tt)
      }))
    }
  },
  11629: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      importClientLoad: () => mt,
      loadWasmPlay: () => rt,
      loadWasmPlayAhead: () => ft,
      loadWasmPreviews: () => Kt
    });
    var Lt = ht(5543),
      Rt = ht(2908),
      At = ht(2695),
      bt = ht(6639),
      Ut = ht(4685),
      Gt = ht(6668),
      et = ht(11632);
    let kt = null;

    function mt() {
      return Promise.all([ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(281), ht.e(80)]).then((() => ht(45492)))
    }

    function Tt() {
      return Promise.all([ht.e(97), ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(194), ht.e(313), ht.e(119), ht.e(281), ht.e(264), ht.e(348), ht.e(85)]).then((() => ht(45527)))
    }

    function Ot() {
      Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).catch((() => {}))
    }

    function rt() {
      return bt.b.cancelDownloadForJoin(), (0, Ut.b)(), (0, Rt.g)(), (0, Gt.h)(), (0, At.j)(), Ot(), mt().then((tt => {
        let {
          startJoinLoad: pt
        } = tt;
        pt()
      }), (() => {})), kt ??= Tt().then((tt => ((0, et.f)("phase_chunk"), tt.startWasmPlay(), (0, et.f)("phase_start"), tt.followPageUiPack((tt => {
        Lt.b.showGamePack(tt)
      })), tt)), (tt => {
        throw kt = null, tt
      })), kt
    }

    function ft() {
      return Ot(), ht.e(140).then((() => ht(45709))).catch((() => {})), Tt().then((() => {
        (0, et.f)("phase_chunk")
      }))
    }

    function Kt() {
      return Tt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  },
  11634: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => et,
      d: () => kt
    });
    var Lt = ht(707),
      Rt = ht(2215),
      At = ht(5642),
      bt = ht(6078),
      Ut = ht(2165);
    const Gt = new WeakSet;

    function et(tt) {
      return !0 !== tt.pA && !(0, Ut.d)(tt.error)
    }

    function kt(tt) {
      const pt = tt.asError(),
        {
          debugResult: ht
        } = pt;
      if (Gt.has(ht) || !et(ht)) return;
      Gt.add(ht), console.log("Failed to join lobby:", pt.message);
      const Ut = "timedOut" === ht.gameServerUnreachable;
      (0, Rt.reportClientError)("matchmake_failed", pt.message, Ut ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Lt.k[pt.code]);
      const {
        error: kt
      } = ht;
      if (kt instanceof At.s && "default" !== kt.packSource) {
        const tt = (0, bt.e)("js", "game" === kt.packSource ? "game" : "page", (0, bt.i)(kt));
        (0, Rt.reportClientError)("texture_pack", kt, tt)
      }
    }
  },
  11613: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      e: () => Gt,
      f: () => bt,
      i: () => kt,
      j: () => mt,
      m: () => Ot,
      q: () => Tt
    });
    var Lt = ht(864),
      Rt = ht(6550);

    function At(tt) {
      return bt(tt) === Lt.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function bt(tt) {
      return "object" === typeof tt && null !== tt ? tt.code : void 0
    }
    const Ut = new Set([Lt.c.failedConnectionArgs.code, Lt.c.failedConnectionArgs2.code, Lt.c.failedConnectionArgs4.code, Lt.c.failedConnectionArgs5.code]);

    function Gt(tt) {
      return "refused" === (null === tt || void 0 === tt ? void 0 : tt.at) && Ut.has(tt.code)
    }
    let et = 0;

    function kt() {
      return et++, 1 === et ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function mt(tt) {
      var pt;
      return null !== (pt = Object.keys(Rt.c).find((pt => Rt.c[pt] === tt))) && void 0 !== pt ? pt : null
    }

    function Tt(tt) {
      return "notWhitelisted" === tt ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ot = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11653: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt
    });
    var Lt = ht(22),
      Rt = ht(1180),
      At = ht(97);

    function bt() {
      const tt = Lt.b.get("clientEscMenuOptions");
      return Lt.b.get("isTouchScreen") || (0, At.isMobile)() ? (0, Rt.G)(tt) : tt.mouseSensitivity
    }
  },
  11607: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => et,
      e: () => Gt
    });
    var Lt = ht(432);

    function Rt(tt) {
      if (!tt.startsWith("{")) return tt;
      let pt;
      try {
        pt = JSON.parse(tt)
      } catch {
        return tt
      }
      return function(tt) {
        if (null === (0, Lt.$e)(tt)) return !1;
        const {
          params: pt
        } = tt;
        return void 0 === pt || "object" === typeof pt && null !== pt && Object.values(pt).every((tt => "string" === typeof tt))
      }(pt) ? pt : tt
    }
    var At = ht(1418),
      bt = ht(1460);

    function Ut(tt) {
      return (0, At.w)(bt.f.get().getCurrentLanguageCode(), tt.translationKey, tt.params)
    }

    function Gt(tt) {
      const pt = Rt(tt);
      return "string" === typeof pt ? pt : Ut(pt)
    }

    function et(tt) {
      const pt = Rt(tt);
      return "string" === typeof pt ? pt : Ut({
        translationKey: "moderation:kicked",
        params: {
          reason: Ut(pt)
        }
      })
    }
  },
  11648: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      f: () => Gt,
      g: () => et,
      k: () => mt,
      o: () => Ot
    });
    var Lt = ht(707),
      Rt = ht(1452),
      At = ht(2213);
    const bt = 5e3;

    function Ut(tt) {
      return tt.code !== Lt.k.REQUEST_TO_MATCHMAKING || !0 === tt.debugResult.pA ? null : void 0 !== tt.debugResult.error ? (0, At.h)(tt.debugResult.error) ? "unreachable" : null : tt.message === Lt.m || tt.message === Lt.h ? "noServer" : null
    }

    function Gt(tt, pt) {
      return Rt.d.errorWithCode(tt, Lt.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== pt && Number.isFinite(pt) ? {
          retryAfterMs: pt
        } : {}
      })
    }

    function et(tt) {
      return Rt.d.errorWithCode(String(tt), Lt.k.REQUEST_TO_MATCHMAKING, {
        error: tt,
        severity: "medium"
      })
    }
    const kt = new WeakSet;

    function mt(tt) {
      kt.add(tt)
    }
    class Tt {
      constructor(tt, pt) {
        this.joinSignal = tt, this.onWaiting = pt, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, kt.has(tt) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const ht = function(tt, pt) {
            let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Lt = Math.min(Math.max(tt * 2 ** pt, 2e3), 15e3);
            return Math.round(Lt * (.75 + .5 * ht()))
          }(tt, null === pt ? this.restartWaits : this.transientWaits),
          Lt = performance.now();
        let Rt;
        return null === pt ? (this.deadline ??= Lt + 18e4, Rt = this.deadline) : (this.transientDeadline ??= pt + 6e4, Rt = this.transientDeadline), Lt + ht > Rt ? "over" : (null === pt ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(tt, pt) {
            if (pt.aborted) return Promise.resolve(!1);
            return new Promise((ht => {
              const Lt = () => {
                  clearTimeout(Rt), ht(!1)
                },
                Rt = setTimeout((() => {
                  pt.removeEventListener("abort", Lt), ht(!0)
                }), tt);
              pt.addEventListener("abort", Lt, {
                once: !0
              })
            }))
          }(ht, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ot(tt, pt, ht) {
      let Lt = tt,
        At = !1;
      for (;;) {
        var Gt;
        if (!Lt.result.isError()) return ht.placed(), Lt;
        const tt = Lt.result.asError(),
          {
            retryAfterMs: et,
            ...kt
          } = tt.debugResult,
          mt = void 0 === et ? Ut(tt) : null;
        if (void 0 === et && null === mt) return Lt;
        const Tt = await ht.waitToAskAgain(null !== et && void 0 !== et ? et : bt, null === mt ? null : null !== (Gt = Lt.askedAt) && void 0 !== Gt ? Gt : Lt.at);
        if ("left" === Tt) return null;
        if ("over" === Tt) {
          if (null !== mt && !At) return Lt;
          return {
            result: Rt.d.errorWithCode(tt.message, tt.code, {
              ...kt,
              serverWaitEnded: !0
            }),
            at: Lt.at,
            askedAt: Lt.askedAt
          }
        }
        At ||= null !== mt, Lt = await pt("unreachable" === mt)
      }
    }
  },
  7374: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return bt(tt, pt)
    }

    function Rt(tt, pt) {
      return bt(At(tt), At(pt))
    }

    function At(tt) {
      var pt, ht, Lt, Rt, At;
      return {
        textureOverrides: null !== (pt = tt.textureOverrides) && void 0 !== pt ? pt : {},
        modelOverrides: null !== (ht = tt.modelOverrides) && void 0 !== ht ? ht : {},
        skyBoxes: null !== (Lt = tt.skyBoxes) && void 0 !== Lt ? Lt : {},
        customCss: null !== (Rt = tt.customCss) && void 0 !== Rt ? Rt : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (At = tt.animations) && void 0 !== At ? At : {}
      }
    }

    function bt(tt, pt) {
      if (tt === pt) return !0;
      if ("object" !== typeof tt || "object" !== typeof pt || null === tt || null === pt || Array.isArray(tt) !== Array.isArray(pt)) return !1;
      const ht = tt,
        Lt = pt,
        Rt = Object.keys(ht);
      return Rt.length === Object.keys(Lt).length && Rt.every((tt => Object.prototype.hasOwnProperty.call(Lt, tt) && bt(ht[tt], Lt[tt])))
    }
    ht.d(pt, {
      b: () => Rt,
      f: () => Lt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);