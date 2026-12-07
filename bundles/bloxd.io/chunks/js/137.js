export const id = 137;
export const ids = [137, 196];
export const modules = {
  11140: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => ZL
    });
    var Yb = Qb(1905),
      Vb = Qb(23),
      Hb = Qb(6291),
      Sb = Qb(73),
      rb = Qb(1804);
    var fb = Qb(2415),
      mb = Qb(1889),
      Ab = Qb(1694),
      Fb = Qb(1477),
      wb = Qb(11147),
      Xb = Qb(11149),
      Gb = Qb(11154),
      Tb = Qb(6168),
      kb = Qb(725),
      ib = Qb(1403),
      ab = Qb(1469),
      lb = Qb(30),
      Nb = Qb(1513),
      sb = Qb(2169),
      xb = Qb(111),
      zb = Qb(810),
      Pb = Qb(2665),
      gb = Qb(1664),
      Jb = Qb(1790),
      eb = Qb(5508),
      Kb = Qb(6103),
      pb = Qb(5863),
      Mb = Qb(5776),
      ob = Qb(5320),
      jb = Qb(3769),
      Ib = Qb(125),
      Eb = Qb(11156),
      Ob = Qb(127),
      Bb = Qb(427),
      hb = Qb(760),
      tb = Qb(5805),
      Cb = Qb(424),
      qb = Qb(5368),
      ub = Qb(2737),
      cb = Qb(5228),
      yb = Qb(1702),
      Wb = Qb(1821),
      Db = Qb(7019),
      Ub = Qb(1868),
      Zb = Qb(11168),
      nb = Qb(5111),
      vb = Qb(1569);

    function Rb() {
      (0, Sb.useEffect)((() => {
        nb.h.skipPlayWait()
      }), [])
    }

    function db(bb) {
      let {
        onApply: Lb,
        onSkip: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Fb.F)();
      return Rb(), (0, vb.jsx)(yb.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, vb.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Yb("customTexturePack:downloadPrompt"), (0, vb.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Yb("customTexturePack:authorWarning")
          }), (0, vb.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Yb("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Lb
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Qb
        }
      })
    }

    function bL(bb) {
      let {
        onRetry: Lb,
        onSkip: Qb
      } = bb;
      return Rb(), (0, vb.jsx)(yb.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Lb
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Qb
        }
      })
    }
    async function LL(bb, Lb) {
      let Qb = !1;
      const Yb = Ab.NotificationProvider.showCustomPopup({
          body: Lb => bb((() => {
            Qb = !0, Lb()
          }), Lb),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Vb = () => {
          Yb.tearDownNotification()
        };
      return null === Lb || void 0 === Lb || Lb.addEventListener("abort", Vb, {
        once: !0
      }), await Yb.getResult(), null === Lb || void 0 === Lb || Lb.removeEventListener("abort", Vb), Qb && !(null !== Lb && void 0 !== Lb && Lb.aborted)
    }

    function QL(bb) {
      return LL(((bb, Lb) => (0, vb.jsx)(bL, {
        onRetry: bb,
        onSkip: Lb
      })), bb)
    }

    function YL() {
      return LL(((bb, Lb) => (0, vb.jsx)(db, {
        onApply: bb,
        onSkip: Lb
      })))
    }
    YL.failed = (bb, Lb) => (0, Ub.f)(Lb) ? Promise.resolve(!1) : QL();
    let VL = {
      wanted: !1
    };
    let HL = null;

    function SL(bb) {
      bb.setGamePackConfirm(YL), HL = bb
    }
    var rL = Qb(2713),
      fL = Qb(40),
      mL = Qb(5331),
      AL = Qb(7081);
    const FL = 1e4;
    async function wL(bb, Lb) {
      const Qb = await (0, Db.b)(Lb);
      if (Qb) return {
        pack: Qb,
        key: Lb
      };
      const Yb = await ib.userContextManager.getCurrentUserContext(),
        Vb = (await Ub.c.getGame(Yb, bb, !0)).customTexturePackKey;
      if (!Vb) return null;
      const Hb = await (0, Db.b)(Vb);
      if (!Hb) throw new Error("The texture pack could not be found");
      return {
        pack: Hb,
        key: Vb
      }
    }

    function XL(bb) {
      let {
        schematicId: Lb,
        texturePackKey: Qb,
        fetched: Yb,
        onClose: Vb
      } = bb;
      const [Hb, rb] = (0, Sb.useState)("prompt"), [fb, mb] = (0, Sb.useState)(null), Ab = (0, rL.e)();

      function Fb() {
        Vb()
      }
      return "prompt" === Hb ? (0, vb.jsx)(db, {
        onApply: async function() {
          rb("downloading");
          try {
            const bb = null !== Yb && void 0 !== Yb ? Yb : await wL(Lb, Qb);
            if (!Ab.current) return;
            if (!bb) return void Vb();
            if ((0, qb.k)(bb.pack)) return void rb("refused");
            const Hb = cb.b.toJson(),
              Sb = cb.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (cb.b.setFromJson(bb.pack, "customGame"), await cb.b.saveTemporaryTexturePack(bb.key), Ab.current) return void(0, sb.reloadBloxd)();
            cb.b.setFromJson(Hb, Sb), await (0, mL.s)(fL.f)
          } catch (bb) {
            mb(bb instanceof Error ? bb.message : String(bb)), rb("error")
          }
        },
        onSkip: Fb
      }) : "downloading" === Hb ? (0, vb.jsx)(yb.g, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, vb.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, vb.jsx)(Wb.c, {
            showFace: !0
          })
        })
      }) : "error" === Hb ? (0, vb.jsx)(yb.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: fb,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Fb
        }
      }) : "refused" === Hb ? (0, vb.jsx)(yb.g, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Fb
        }
      }) : null
    }
    async function GL(bb, Lb) {
      await cb.b.indexedDbValuesAreLoaded();
      const Qb = await ib.userContextManager.getCurrentUserContext(),
        Yb = (0, hb.s)(bb);
      let Vb;
      try {
        Vb = await (0, Db.f)(Qb, Yb)
      } catch (mb) {
        return console.error("Failed to get game", mb), void(null !== Lb && void 0 !== Lb && Lb.aborted || (0, Ub.f)(mb) || cb.b.isUsingCustomGameTexturePack(Yb) || !await QL(Lb) || await GL(bb, Lb))
      }
      if (null !== Lb && void 0 !== Lb && Lb.aborted) return;
      const Hb = Vb.customTexturePackKey;
      if (!Hb) return void(cb.b.isUsingTemporaryTexturePack() && ((0, sb.reloadBloxd)(), await new Promise((() => {}))));
      if (cb.b.isUsingTemporaryTexturePack() && cb.b.getTemporaryTexturePackSource() === Hb) return;
      let Sb;
      if (!cb.b.isUsingTemporaryTexturePack() && cb.b.getId() === ub.p.CUSTOM) {
        let bb, Qb;
        try {
          bb = await Promise.race([wL(Yb, Hb), new Promise((bb => {
            Qb = window.setTimeout(bb, FL)
          }))])
        } catch (mb) {
          console.error("Failed to fetch the game's texture pack to compare", mb)
        } finally {
          window.clearTimeout(Qb)
        }
        if (null !== Lb && void 0 !== Lb && Lb.aborted || null === bb) return;
        if (void 0 !== bb && !(0, qb.k)(bb.pack) && (0, AL.d)(bb.pack, cb.b.toJson())) return void cb.b.noteOwnPackIsGamePack(bb.key);
        Sb = bb
      }
      const rb = Ab.NotificationProvider.showCustomPopup({
          body: bb => (0, vb.jsx)(XL, {
            schematicId: Yb,
            texturePackKey: Hb,
            fetched: Sb,
            onClose: bb
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        fb = () => {
          rb.tearDownNotification()
        };
      null === Lb || void 0 === Lb || Lb.addEventListener("abort", fb, {
        once: !0
      }), await rb.getResult(), null === Lb || void 0 === Lb || Lb.removeEventListener("abort", fb)
    }
    var TL = Qb(4179),
      kL = Qb(5790),
      iL = Qb(5767),
      aL = Qb(2250),
      lL = Qb(11171),
      NL = Qb(2219),
      sL = Qb(11180),
      xL = Qb(2722),
      zL = Qb(11186),
      PL = Qb(5553);
    class gL extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var JL = Qb(6362),
      eL = Qb(11192),
      KL = Qb(1589),
      pL = Qb(2167),
      ML = Qb(1050),
      oL = Qb(11198),
      jL = Qb(1239),
      IL = Qb(1862),
      EL = Qb(1252),
      OL = Qb(2921),
      BL = Qb(967);

    function hL() {
      !(0, BL.f)("portrait_fov_v1") && (0, EL.i)() && ((0, BL.k)("portrait_fov_v1"), (0, OL.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, IL.flushClientAnalyticsEvents)())
    }
    var tL = Qb(1231);

    function CL(bb, Lb, Qb) {
      let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Eb.f)();
      const Vb = (0, Eb.c)((0, Ib.b)(bb, Lb), Yb);
      return void 0 === Qb ? Vb : (0, Ib.r)(Vb, Qb)
    }

    function qL() {
      const bb = Vb.c.get("clientEscMenuOptions");
      fb.gameBridge.send("setLookSensitivity", Vb.c.get("isTouchScreen") ? (0, jL.J)(bb) : bb.mouseSensitivity)
    }
    const uL = 45e3;

    function cL(bb) {
      return Tb.d.setupDiscordLobby(bb, "classic").then((() => ({
        next: "matchmake",
        discordContext: bb
      }))).catch((bb => (console.error("Failed to setup discord lobby", bb), {
        next: "back"
      })))
    }

    function yL(bb) {
      switch (bb.next) {
        case "joinWithContext":
          return cL(bb.discordContext);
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

    function WL(bb) {
      if (null === bb || void 0 === bb || !bb.isError()) return !1;
      const Lb = bb.asError();
      return Lb.code === kb.m.REQUEST_TO_MATCHMAKING && !(0, pL.d)(Lb.debugResult.error)
    }

    function DL(bb) {
      return !0 === (null === bb || void 0 === bb ? void 0 : bb.isError()) && !0 === bb.asError().debugResult.serverWaitEnded
    }
    async function UL(bb, Lb, Qb, Yb) {
      const Sb = (0, JL.F)(Lb);
      async function rb(bb, Lb, Qb, rb) {
        if (rb.aborted) return null;
        null === Vb.c.get("gameEntrySource") && (0, Vb.i)("directPlayUrl"), ML.I && (0, Zb.loadWasmPlay)().catch((() => {})), Vb.c.set({
          gameState: "findingLobby"
        }), lb.i.YF("loadingScreenState", "loadingPage:findingLobby");
        const mb = await ib.userContextManager.getCurrentUserContext();
        mb.playerHasRank("admin") || fb.gameBridge.send("setRequestedReview", null), fb.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Lb,
          discordContext: bb instanceof Bb.h ? bb.getSerialisableParams() : null
        });
        const Ab = nb.h.playInputAt();
        (0, aL.i)(null !== Ab && void 0 !== Ab ? Ab : performance.now()), Yb.fromTap = null !== Ab, Yb.mark("phase_join_started");
        const Fb = await async function(bb, Lb, Qb, Yb, Vb, Sb, rb) {
          try {
            await (0, tL.m)(Hb.reqLibsLoadedPromise, uL, "Required libraries timed out")
          } catch (fb) {
            const bb = fb instanceof tL.g ? `Required libraries still loading after ${uL/1e3} s: ${(0,Hb.requiredLibsPending)().join(", ")}` : fb.toString();
            return Nb.d.errorWithCode(bb, kb.m.LOAD_REQUIRED_LIBS, {
              error: fb,
              severity: "medium"
            })
          }
          return lb.i.YF("matchmakeAndPlayStepCompleted", {
            step: kb.m.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), rb.mark("phase_libs"), (0, Hb.matchmakeAndPlayMaybeUnloaded)(bb, Lb, Qb, Yb, Vb, Sb, rb)
        }(bb, Lb, Qb, mb, rb, Sb, Yb), wb = Fb.isError() ? Fb.asError() : null;
        if (rb.aborted) return wb && (0, sL.f)(Fb), fb.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== wb && void 0 !== wb && wb.debugResult.Hb) return console.log("Join cancelled:", wb.message), null;
        if (wb) return Fb;
        const {
          gameNameWithVariation: Xb,
          lobbyName: Gb
        } = Fb.getValue();
        return qL(), (0, KL.ib)().setGameViewShown(!0), mb.recordJoin(Xb, Gb), (0, tb.e)(Xb), (0, gb.P)(), Fb
      }
      return Sb && (0, Vb.i)("updateRejoin"), (0, xL.l)((async Vb => {
        Yb.mark("phase_prepared");
        const Hb = ab.j.waitOnCheckFromPlay();
        try {
          var mb;
          let Yb = bb,
            Hb = await rb(Yb, Lb, Qb, Vb);
          for (let bb = 0; Sb && bb < JL.i; bb++) {
            if (DL(Hb)) {
              if ("string" !== typeof Yb || !(0, Cb.F)(Yb)) break;
              bb = JL.i - 1, (0, eL.l)(Vb)
            }
            if (!WL(Hb) || !await (0, JL.I)((0, JL.o)(bb), Vb)) break;
            Yb = (0, JL.q)(Yb, bb + 1, "string" === typeof Yb && (0, Cb.F)(Yb)), Hb = await rb(Yb, Lb, Qb, Vb)
          }
          return null !== (mb = Hb) && void 0 !== mb && mb.isError() && (0, sL.f)(Hb), Hb
        } catch (Ab) {
          if ((0, NL.reportClientError)("matchmake_failed", Ab, "unexpected"), fb.gameBridge.send("leaveGame", {
              reloadPath: Vb.aborted ? null : "/"
            }), Vb.aborted) return null;
          throw Ab
        } finally {
          Hb()
        }
      }), (async bb => {
        var Qb;
        if (Sb) return;
        const Yb = (0, gb.J)();
        null !== Yb && (await Yb, bb.aborted) || (null !== (Qb = Ob.d[Lb]) && void 0 !== Qb && Qb.playAdBeforeMatchmaking ? (nb.h.skipPlayWait(), await new Promise((bb => {
          (0, gb.db)((() => {
            bb(!0)
          }), "video_start")
        }))) : (0, gb.db)((() => {}), "video_start"))
      }))
    }

    function ZL() {
      const {
        t: bb
      } = (0, Fb.F)(), Lb = (0, mb.useNavigatePreserveSearch)(), Qb = (0, Yb.v)(), Tb = (0, Yb.B)(), ab = (0, Sb.useRef)({
        t: bb,
        navigate: Lb
      });
      ab.current = {
        t: bb,
        navigate: Lb
      };
      const Ib = (0, Sb.useRef)("");
      Ib.current = Qb.pathname + Qb.search;
      const {
        gameState: Bb,
        clientEscMenuOptions: tb
      } = (0, Vb.m)(["gameState", "clientEscMenuOptions"]), qb = (0, Sb.useRef)(null), ub = (0, Sb.useRef)(!1), cb = (0, Sb.useRef)(!1), [yb, Wb] = (0, Sb.useState)(0);
      var Db;
      (0, rb.d)(KL.d, (() => {
        cb.current = !0, Wb((bb => bb + 1))
      })), (0, Sb.useEffect)((() => () => {
        lb.i.YF("leftPlayPage")
      }), []), (0, xL.n)(), (0, xL.o)(), Db = ML.I, (0, Sb.useEffect)((() => {
        if (!Db) return;
        let bb = !0;
        return (0, Zb.loadWasmPlay)().then((Lb => {
          bb && SL(Lb)
        })).catch((() => {})), () => {
          var Lb;
          bb = !1, VL.wanted = !1, null === (Lb = HL) || void 0 === Lb || Lb.setGamePackConfirm(null), HL = null
        }
      }), [Db]), (0, Sb.useEffect)((() => {
        var bb, Lb, Yb, Sb;
        (0, Hb.needGameClientNow)();
        const rb = cb.current;
        cb.current = !1;
        const {
          t: Fb,
          navigate: Jb
        } = ab.current, eb = (0, TL.m)(Tb, Qb.search);
        if (Tb.lobbyName && !new URLSearchParams(Qb.search).has("lobby")) return void Jb(CL(eb.gameNameWithVariation, eb.lobbyName, eb.review), {
          replace: !0
        });
        let Bb = Promise.resolve({
          next: "matchmake"
        });
        const tb = new AbortController,
          yb = (0, TL.f)(Qb.pathname, eb.lobbyName, Vb.c.get("discordContext"));
        if (Qb.pathname === TL.e) {
          if (null === yb) return void Jb("/")
        } else if (!eb.gameNameWithVariation || !(0, Cb.B)(eb.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${eb.gameNameWithVariation}`), void Jb(-1);
        const Wb = qb.current;
        if (!rb && null !== Wb && eb.gameNameWithVariation === Wb.gameNameWithVariation && eb.lobbyName === Wb.lobbyName) return;
        if (fb.gameBridge.latest("connectedGame").replay) return void(0, xL.i)(null);
        if ("releaseCountdown" === (null === (bb = (0, jb.g)(eb.gameNameWithVariation)) || void 0 === bb ? void 0 : bb.type)) return console.error(`Game hasn't been released yet: ${eb.gameNameWithVariation}`), void Jb(-1);
        null !== yb ? Bb = cL(yb) : (0, zb.isDiscordClient)() && (0, TL.h)(eb.lobbyName) && (Bb = (0, TL.j)(eb.lobbyName, {
          getActivitySdk: () => gb.bloxdSdkManager.discordActivity(),
          getUserContext: () => ib.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: kL.c
        }).then(yL, (() => ({
          next: "matchmake"
        }))));
        const Db = ub.current;
        ub.current = !1, (0, gb.K)(), fb.gameBridge.send("setRequestedReview", null !== (Lb = eb.review) && void 0 !== Lb ? Lb : null), Vb.c.set({
          gameState: "loadingScreen"
        });
        const Ub = function() {
            VL.wanted = !1;
            const bb = {
              wanted: !0
            };
            return VL = bb, () => bb.wanted
          }(),
          Rb = new lL.b,
          db = eb.gameNameWithVariation,
          bL = void 0 !== db && (0, hb.l)(db);
        let LL = Promise.resolve();
        if (db && (ML.I || bL)) {
          const bb = (ML.I ? Promise.all([(0, Zb.loadWasmPlay)(), ib.userContextManager.getCurrentUserContext()]).then((bb => {
            let [Lb, Qb] = bb;
            if (Rb.mark("phase_pack_begin"), Ub()) return SL(Lb), Lb.packForGame(db, Qb, Ub)
          })) : GL(db, tb.signal)).catch((bb => {
            console.error("Failed to check for custom texture pack", bb)
          })).then((() => {
            Rb.mark("phase_pack")
          }));
          LL = bb;
          const Lb = ML.I && !bL ? (0, Zb.loadWasmPlay)().catch((() => {})) : bb,
            Qb = Bb;
          Bb = Lb.then((() => Qb))
        }
        ML.I && (0, oL.e)(LL);
        const QL = {
          wasm: ML.I,
          game: eb.gameNameWithVariation,
          custom: bL,
          lobbyName: null !== (Yb = eb.lobbyName) && void 0 !== Yb ? Yb : null,
          direct: null !== eb.directJoinVmUrl && void 0 !== eb.directJoinVmUrl,
          discord: null !== yb || (0, TL.h)(eb.lobbyName),
          adBeforeMatchmaking: void 0 !== db && !0 === (null === (Sb = Ob.d[db]) || void 0 === Sb ? void 0 : Sb.playAdBeforeMatchmaking),
          afterAnother: null !== qb.current || (0, xL.b)()
        };
        (0, zL.n)(null), (0, PL.c)();
        const YL = !(HL = QL).wasm || void 0 === HL.game || HL.custom || HL.direct || HL.discord || HL.adBeforeMatchmaking || HL.afterAnother ? null : () => {
          (0, aL.h)(function() {
            var bb;
            return null !== (bb = nb.h.playInputAt()) && void 0 !== bb ? bb : performance.now()
          }()),
          function(bb, Lb, Qb, Yb) {
            const Vb = (0, zL.l)();
            Hb.matchmakingLibrariesPromise.then((bb => {
              var Qb;
              null === (Qb = bb.loadGameAheadOfCode) || void 0 === Qb || Qb.call(bb, Lb, Yb)
            })).catch((() => {})), (0, zL.n)({
              key: (0, zL.h)(bb, Lb),
              settled: Promise.all([Hb.matchmakingLibrariesPromise, ib.userContextManager.getCurrentUserContext()]).then((Yb => {
                let [Hb, Sb] = Yb;
                if ((0, zL.l)() !== Vb) throw new gL;
                if (void 0 === Hb.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return Qb.mark("phase_ahead_sent"), Hb.matchmakeForAhead(bb, Lb, Sb).then((bb => (Qb.markAnswer("ahead", bb), bb)))
              })).catch((bb => ({
                result: bb instanceof gL ? Nb.d.errorWithCode(bb.message, kb.m.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Hb: !0
                }) : Nb.d.errorWithCode(String(bb), kb.m.REQUEST_TO_MATCHMAKING, {
                  error: bb,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(QL.lobbyName, QL.game, Rb, FL)
        };
        var HL;
        const rL = null !== qb.current;
        qb.current = null, (0, xL.i)(null);
        const fL = () => {
          Db || fb.gameBridge.latest("connectedGame").review ? (0, mb.navigateToHomePage)() : (ub.current = rL, Jb(-1))
        };
        let mL = !1;
        const AL = Qb.pathname + Qb.search,
          FL = () => !mL && Ib.current === AL;
        return (0, zL.d)(Bb, YL, (bb => {
          let {
            next: Lb,
            discordContext: Qb
          } = bb;
          FL() && (Rb.mark("phase_gate"), "matchmake" === Lb ? UL(null !== Qb && void 0 !== Qb ? Qb : eb.lobbyName, Qb ? "classic" : eb.gameNameWithVariation, eb.directJoinVmUrl, Rb).then((bb => {
            if (null !== bb && FL())
              if (bb.isError()) {
                var Lb, Qb;
                const Yb = bb.asError(),
                  Hb = null !== (Lb = Yb.debugResult.severity) && void 0 !== Lb ? Lb : "high";
                if (lb.i.YF("joinFailed", {
                    step: null !== (Qb = Yb.code) && void 0 !== Qb ? Qb : null,
                    severity: Hb
                  }), (0, pL.d)(Yb.debugResult.error)) return void pL.e.reload();
                if (Yb.code === kb.m.SHADER_PACK) return void(0, iL.d)(Yb.message, Jb);
                const Sb = Vb.c.get("gameEntrySource"),
                  rb = (0, Eb.f)(),
                  mb = Yb.code === kb.m.INITIALISE_WEBGL ? (0, pb.c)() : null,
                  {
                    error: Tb
                  } = Yb.debugResult;
                let ib;
                if ((0, Gb.d)(Fb, Yb)) ib = Promise.resolve(!1);
                else if (null !== mb) ib = (0, pb.i)(mb);
                else if (Tb instanceof ob.m) ib = (0, Mb.g)(Tb);
                else {
                  let bb;
                  switch (Hb) {
                    case "low":
                      bb = "face-diagonal-mouth";
                      break;
                    case "medium":
                      bb = "face-worried";
                      break;
                    case "high":
                      bb = "face-dizzy"
                  }
                  const Lb = Tb instanceof tL.g;
                  let Qb = (0, wb.g)(Yb.message);
                  Lb ? Qb = Fb("general:gameFilesStalled") : Yb.debugResult.gameServerUnreachable ? Qb = Fb((0, xb.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Xb.g)(Yb.debugResult.joinFailure) && (Qb = Fb((0, Xb.l)()));
                  ib = Ab.NotificationProvider.showPromptPopup({
                    icon: bb,
                    title: kb.H[Yb.code],
                    subtitle: (0, vb.jsxs)(vb.Fragment, {
                      children: [Qb, Tb instanceof Error && !Lb && (0, vb.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, vb.jsx)(Kb.c, {
                          errorString: Tb.stack
                        })
                      })]
                    }),
                    confirmText: Fb("general:tryAgain"),
                    cancelText: Fb("general:cancel")
                  }).getResult().then((bb => !0 === bb))
                }
                ib.then((bb => {
                  if (bb) {
                    (0, Vb.i)(Sb);
                    const bb = CL(eb.gameNameWithVariation, eb.lobbyName, eb.review, rb);
                    "low" === Hb ? Jb(bb) : (0, sb.reloadBloxd)(bb)
                  }
                })), fb.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), fL()
              } else {
                const {
                  gameNameWithVariation: Lb,
                  lobbyName: Qb
                } = bb.getValue();
                qb.current = {
                  gameNameWithVariation: Lb,
                  lobbyName: Qb
                };
                const Yb = CL(Lb, Qb, eb.review);
                Jb(Yb, {
                  replace: !0
                })
              }
          })).catch((bb => {
            if (!FL()) return;
            lb.i.YF("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Lb = (0, Eb.f)();
            Ab.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, vb.jsxs)(vb.Fragment, {
                children: [Fb("homePage:pleaseCopyError"), (0, vb.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, vb.jsx)(Kb.c, {
                    errorString: bb.stack
                  })
                })]
              }),
              confirmText: Fb("general:tryAgain"),
              cancelText: Fb("general:cancel")
            }).getResult().then((bb => {
              !0 === bb && (0, sb.reloadBloxd)(CL(eb.gameNameWithVariation, eb.lobbyName, eb.review, Lb))
            })), fL()
          })) : "discordLogin" === Lb ? ((0, Pb.e)(), (0, mb.navigateToHomePage)()) : Jb(-1))
        }), FL), () => {
          mL = !0, tb.abort()
        }
      }), [Tb, Qb.search, Qb.pathname, yb]), (0, Sb.useEffect)((() => {
        const bb = "inGame" === Bb && (0, eb.j)();
        tb.disableFullscreen && (0, Jb.e)() ? (0, Jb.l)() : tb.disableFullscreen || !(0, Jb.i)() || bb || (0, Jb.u)({
          automatic: !0
        })
      }), [Bb, tb]), (0, Sb.useEffect)((() => {
        "inGame" === Bb && qL()
      }), [Bb, tb]), (0, Sb.useEffect)((() => {
        if ("inGame" !== Bb) return;
        const bb = (0, jL.M)(qL),
          Lb = ((0, jL.x)() && hL(), (0, jL.M)((bb => {
            bb && hL()
          })));
        return () => {
          bb(), Lb()
        }
      }), [Bb]), (0, Sb.useEffect)((() => {
        "inGame" !== Bb && Vb.c.set({
          openInGameMenuName: null
        })
      }), [Bb]);
      const Ub = function(bb) {
        const Lb = (0, Vb.f)(bb),
          [Qb, Yb] = (0, Sb.useState)(0),
          [Hb, fb] = (0, Sb.useState)(!1);
        (0, rb.d)("gameJoined", (() => {
          (0, Vb.f)(Vb.c.get("gameState")) && (Yb((bb => bb + 1)), fb(!0))
        })), (0, Sb.useEffect)((() => {
          Lb || fb(!1)
        }), [Lb]);
        const mb = "inGame" === bb;
        return {
          mounted: mb || Lb && Hb,
          shown: mb,
          key: Qb
        }
      }(Bb);
      return (0, vb.jsx)(vb.Fragment, {
        children: Ub.mounted && (0, vb.jsx)(Hb.InGameUi, {
          shown: Ub.shown
        }, Ub.key)
      })
    }
  },
  7019: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      f: () => Hb
    });
    var Yb = Qb(1484),
      Vb = Qb(1868);
    async function Hb(bb, Lb) {
      try {
        return await Vb.c.getGame(bb, Lb, !0)
      } catch (Qb) {
        if ((0, Vb.f)(Qb)) throw Qb;
        return console.error("Failed to get game, asking again", Qb), await Vb.c.getGame(bb, Lb, !0)
      }
    }
    async function Sb(bb) {
      const Lb = await fetch(`${Yb.clientSideServerUrls.s3Url}/${bb}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lb.status || 403 === Lb.status) return null;
      if (!Lb.ok) throw new Error(`Failed to download the texture pack (${Lb.status})`);
      return await Lb.json()
    }
  },
  11154: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => kb,
      f: () => ib
    });
    var Yb = Qb(725),
      Vb = Qb(901),
      Hb = Qb(760),
      Sb = Qb(1360),
      rb = Qb(424),
      fb = Qb(2415),
      mb = Qb(3769),
      Ab = Qb(1868),
      Fb = Qb(1694),
      wb = Qb(1403),
      Xb = Qb(11149),
      Gb = Qb(1889),
      Tb = Qb(1916);

    function kb(bb, Lb) {
      const Qb = !0 === Lb.debugResult.gameRefused,
        Hb = Qb || Lb.code === Yb.m.REQUEST_TO_MATCHMAKING ? (0, Xb.m)(Lb.message) : null;
      if (null !== Hb) return sb(bb, bb((0, Xb.s)(Hb)), bb(Xb.q[Hb])), !0;
      if (Qb) return async function(bb) {
        const {
          gameNameWithVariation: Lb,
          lobbyName: Qb,
          shownLobbyName: Yb
        } = fb.gameBridge.latest("connectedGame"), Vb = "classic" === Lb && (0, rb.z)(Qb) ? Yb : await (0, mb.d)(bb, Lb, Qb);
        return "" !== Vb ? bb("general:cantJoinGame", {
          game: Vb
        }) : bb("general:cantJoinThisGame")
      }(bb).then((Qb => {
        sb(bb, Qb, Lb.message)
      })), !0;
      const {
        joinFailure: Sb
      } = Lb.debugResult, Ab = "refused" === (null === Sb || void 0 === Sb ? void 0 : Sb.at) ? Sb.code : null;
      return Ab === Vb.d.reviewLobbyEmpty.code ? (sb(bb, bb("general:cantJoinThisGame"), Vb.d.reviewLobbyEmpty.text), !0) : Ab === Vb.d.schematicNotPublished.code ? (async function(bb, Lb) {
        const Qb = ab(),
          Yb = await Nb(Qb);
        if (null === Yb || Yb.gamePublished || !await async function(bb) {
            const Lb = await wb.userContextManager.getCurrentUserContext();
            return !Lb.playerHasRank("developer") || Lb.getPlayerName() === bb.owner.name
          }(Yb)) return void sb(bb, bb("general:cantJoinThisGame"), Lb);
        await lb(bb, "rocket-launch", bb("studio:gameNotPublishedTitle", {
          game: Yb.name
        }), bb("studio:publishInStudio"), Qb)
      }(bb, Lb.message), !0) : (Ab === Vb.d.schematicBanned.code || Ab === Vb.d.customGameTakenDown.code) && (Nb(ab()).then((Lb => {
        ib(bb, Lb)
      })), !0)
    }

    function ib(bb, Lb) {
      !0 !== (null === Lb || void 0 === Lb ? void 0 : Lb.takenDown) ? sb(bb, bb("general:cantJoinThisGame"), Vb.d.customGameTakenDown.text) : lb(bb, "lock", bb("studio:gameTakenDownTitle", {
        game: Lb.name
      }), bb("studio:viewInStudio"), Lb.schematicId)
    }

    function ab() {
      return (0, Hb.s)(fb.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function lb(bb, Lb, Qb, Yb, Vb) {
      !0 === await Fb.NotificationProvider.showPromptPopup({
        icon: Lb,
        title: Qb,
        confirmText: Yb,
        cancelText: bb("general:cancel")
      }).getResult() && (0, Gb.navigatePreserveSearch)((0, Tb.p)((0, Sb.c)(Vb), "manage"))
    }
    async function Nb(bb) {
      try {
        return await Ab.c.getGame(await wb.userContextManager.getCurrentUserContext(), bb, !0)
      } catch (Lb) {
        return (0, Ab.f)(Lb) || console.error(`Failed to get game ${bb}`, Lb), null
      }
    }

    function sb(bb, Lb, Qb) {
      Fb.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Lb,
        subtitle: Qb,
        confirmText: bb("general:ok"),
        cancelText: ""
      })
    }
  },
  11171: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => rb
    });
    var Yb = Qb(885),
      Vb = Qb(2070);
    class Hb {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(bb) || this.marks.set(bb, Lb)
      }
      markAnswer(bb, Lb) {
        this.mark("ahead" === bb ? "phase_ahead_answered" : "phase_own_answered", Lb.at);
        const Qb = "ahead" === bb ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Lb.askedAt || this.asks.has(Qb) || this.asks.set(Qb, {
          sentAtMs: Lb.askedAt,
          readAtMs: Lb.at
        })
      }
      arrivals() {
        return Yb.L.flatMap((bb => {
          const Lb = this.asks.get(bb),
            Qb = void 0 === Lb ? void 0 : (0, Vb.f)(Lb.sentAtMs, Lb.readAtMs);
          return void 0 === Qb ? [] : [
            [bb, Qb]
          ]
        }))
      }
      marked() {
        return Yb.L.flatMap((bb => {
          var Lb;
          const Qb = null !== (Lb = this.marks.get(bb)) && void 0 !== Lb ? Lb : Sb.marks.get(bb);
          return void 0 === Qb ? [] : [
            [bb, Qb]
          ]
        }))
      }
    }
    const Sb = new Hb;

    function rb(bb) {
      Sb.mark(bb)
    }
  },
  11156: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Tb,
      c: () => Gb,
      f: () => Xb,
      g: () => wb
    });
    const Yb = {
      reason: "matchNotKept"
    };
    const Vb = "replays/m/",
      Hb = "A-Za-z0-9_",
      Sb = new RegExp(`^${Vb.replace(/\//g,"\\/")}\\d{8}\\/[${Hb}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var rb = Qb(725),
      fb = Qb(1868),
      mb = Qb(116),
      Ab = Qb(1403),
      Fb = Qb(11163);

    function wb() {
      const bb = mb.currentUrl.getSearchParam(mb.MATCH_REPLAY_PARAM);
      return null === bb ? null : (mb.currentUrl.removeSearchParam(mb.MATCH_REPLAY_PARAM), function(bb) {
        return "string" === typeof bb && Sb.test(bb)
      }(bb) ? bb : null)
    }

    function Xb() {
      return mb.currentUrl.getSearchParam(mb.MATCH_REPLAY_PARAM)
    }

    function Gb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xb();
      if (null === Lb) return bb;
      const Qb = new URL(bb, window.location.origin);
      return Qb.searchParams.set(mb.MATCH_REPLAY_PARAM, Lb), Qb.pathname + Qb.search + Qb.hash
    }
    async function Tb(bb) {
      (0, Fb.h)(Fb.e.matchDownloading);
      try {
        return {
          bytes: await fb.c.getMatchReplay(await Ab.userContextManager.getCurrentUserContext(), bb),
          source: {
            fileName: bb.slice(bb.lastIndexOf("/") + 1)
          }
        }
      } catch (Qb) {
        const bb = Qb instanceof rb.c && 435 === Qb.httpCode && ("object" === typeof(Lb = Qb.responseBody) && null !== Lb && Lb.reason === Yb.reason) ? Fb.e.matchNotKept : Fb.e.matchDownloadFailed;
        throw new Error(bb.text, {
          cause: Qb
        })
      } finally {
        (0, Fb.g)(Fb.e.matchDownloading)
      }
      var Lb
    }
  },
  11163: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      g: () => mb,
      h: () => Ab,
      j: () => fb
    });
    var Yb = Qb(30);
    const Vb = 1500,
      Hb = 1e3,
      Sb = {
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
      rb = new Set(Object.values(Sb).filter((bb => "Error" === bb.type)).map((bb => bb.text)));

    function fb(bb) {
      return bb instanceof Error && rb.has(bb.message) ? bb.message : void 0
    }

    function mb(bb) {
      Yb.i.YF("hideBottomMessage", bb.text)
    }

    function Ab(bb) {
      var Lb;
      const Qb = null !== (Lb = bb.timeoutMs) && void 0 !== Lb ? Lb : "Error" === bb.type ? Vb : Hb;
      Yb.i.YF("showBottomMessage", {
        message: bb.text,
        timeoutLength: Qb,
        type: bb.type
      })
    }
  },
  11198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb,
      e: () => Vb
    });
    let Yb = Promise.resolve();

    function Vb(bb) {
      Yb = bb
    }

    function Hb() {
      return Yb
    }
  },
  11186: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => mb,
      h: () => Hb,
      l: () => rb,
      n: () => Sb,
      r: () => fb
    });
    let Yb = null,
      Vb = 0;

    function Hb(bb, Lb) {
      return `${Lb}\n${null!==bb&&void 0!==bb?bb:""}`
    }

    function Sb(bb) {
      null === bb && Vb++, Yb = bb
    }

    function rb() {
      return Vb
    }

    function fb(bb) {
      const Lb = Yb;
      return Yb = null, null !== Lb && Lb.key === bb ? Lb.settled : null
    }

    function mb(bb, Lb, Qb, Yb) {
      let Vb = !1;
      const Hb = () => {
        null !== Lb && !Vb && Yb() && (Vb = !0, Lb())
      };
      null !== Lb && setTimeout(Hb, 0), bb.then((bb => {
        Hb(), Qb(bb)
      }))
    }
  },
  11168: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      importClientLoad: () => Fb,
      loadWasmPlay: () => Gb,
      loadWasmPlayAhead: () => Tb,
      loadWasmPreviews: () => kb
    });
    var Yb = Qb(5228),
      Vb = Qb(2856),
      Hb = Qb(2725),
      Sb = Qb(6271),
      rb = Qb(4551),
      fb = Qb(6297),
      mb = Qb(11171);
    let Ab = null;

    function Fb() {
      return Promise.all([Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(274), Qb.e(79)]).then((() => Qb(44847)))
    }

    function wb() {
      return Promise.all([Qb.e(96), Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(244), Qb.e(193), Qb.e(307), Qb.e(118), Qb.e(274), Qb.e(258), Qb.e(342), Qb.e(84)]).then((() => Qb(44865)))
    }

    function Xb() {
      Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(119), Qb.e(340), Qb.e(115), Qb.e(341), Qb.e(230), Qb.e(275), Qb.e(258), Qb.e(60)]).then((() => Qb(44977))).catch((() => {}))
    }

    function Gb() {
      return Sb.c.cancelDownloadForJoin(), (0, rb.b)(), (0, Vb.f)(), (0, fb.h)(), (0, Hb.j)(), Xb(), Fb().then((bb => {
        let {
          startJoinLoad: Lb
        } = bb;
        Lb()
      }), (() => {})), Ab ??= wb().then((bb => ((0, mb.e)("phase_chunk"), bb.startWasmPlay(), (0, mb.e)("phase_start"), bb.followPageUiPack((bb => {
        Yb.b.showGamePack(bb)
      })), bb)), (bb => {
        throw Ab = null, bb
      })), Ab
    }

    function Tb() {
      return Xb(), Qb.e(139).then((() => Qb(45021))).catch((() => {})), wb().then((() => {
        (0, mb.e)("phase_chunk")
      }))
    }

    function kb() {
      return wb().then((bb => {
        bb.startWasmPreviews(), bb.prefetchWasmPreviews()
      }))
    }
  },
  11180: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => mb,
      f: () => Ab
    });
    var Yb = Qb(725),
      Vb = Qb(2219),
      Hb = Qb(5320),
      Sb = Qb(5773),
      rb = Qb(2167);
    const fb = new WeakSet;

    function mb(bb) {
      return !0 !== bb.Hb && !(0, rb.d)(bb.error)
    }

    function Ab(bb) {
      const Lb = bb.asError(),
        {
          debugResult: Qb
        } = Lb;
      if (fb.has(Qb) || !mb(Qb)) return;
      fb.add(Qb), console.log("Failed to join lobby:", Lb.message);
      const rb = "timedOut" === Qb.gameServerUnreachable;
      (0, Vb.reportClientError)("matchmake_failed", Lb.message, rb ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Yb.m[Lb.code]);
      const {
        error: Ab
      } = Qb;
      if (Ab instanceof Hb.m && "default" !== Ab.packSource) {
        const bb = (0, Sb.e)("js", "game" === Ab.packSource ? "game" : "page", (0, Sb.f)(Ab));
        (0, Vb.reportClientError)("texture_pack", Ab, bb)
      }
    }
  },
  11149: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      g: () => fb,
      k: () => Sb,
      l: () => Ab,
      m: () => Fb,
      q: () => Xb,
      s: () => wb
    });
    var Yb = Qb(901),
      Vb = Qb(6206);

    function Hb(bb) {
      return Sb(bb) === Yb.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function Sb(bb) {
      return "object" === typeof bb && null !== bb ? bb.code : void 0
    }
    const rb = new Set([Yb.d.failedConnectionArgs.code, Yb.d.failedConnectionArgs2.code, Yb.d.failedConnectionArgs4.code, Yb.d.failedConnectionArgs5.code]);

    function fb(bb) {
      return "refused" === (null === bb || void 0 === bb ? void 0 : bb.at) && rb.has(bb.code)
    }
    let mb = 0;

    function Ab() {
      return mb++, 1 === mb ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Fb(bb) {
      var Lb;
      return null !== (Lb = Object.keys(Vb.c).find((Lb => Vb.c[Lb] === bb))) && void 0 !== Lb ? Lb : null
    }

    function wb(bb) {
      return "notWhitelisted" === bb ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Xb = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11147: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => mb,
      g: () => fb
    });
    var Yb = Qb(445);

    function Vb(bb) {
      if (!bb.startsWith("{")) return bb;
      let Lb;
      try {
        Lb = JSON.parse(bb)
      } catch {
        return bb
      }
      return function(bb) {
        if (null === (0, Yb.Ge)(bb)) return !1;
        const {
          params: Lb
        } = bb;
        return void 0 === Lb || "object" === typeof Lb && null !== Lb && Object.values(Lb).every((bb => "string" === typeof bb))
      }(Lb) ? Lb : bb
    }
    var Hb = Qb(1477),
      Sb = Qb(1518);

    function rb(bb) {
      return (0, Hb.A)(Sb.f.get().getCurrentLanguageCode(), bb.translationKey, bb.params)
    }

    function fb(bb) {
      const Lb = Vb(bb);
      return "string" === typeof Lb ? Lb : rb(Lb)
    }

    function mb(bb) {
      const Lb = Vb(bb);
      return "string" === typeof Lb ? Lb : rb({
        translationKey: "moderation:kicked",
        params: {
          reason: rb(Lb)
        }
      })
    }
  },
  11192: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => wb,
      f: () => fb,
      j: () => mb,
      l: () => Fb,
      n: () => Xb
    });
    var Yb = Qb(725),
      Vb = Qb(1513),
      Hb = Qb(2214);
    const Sb = 5e3;

    function rb(bb) {
      return bb.code !== Yb.m.REQUEST_TO_MATCHMAKING || !0 === bb.debugResult.Hb ? null : void 0 !== bb.debugResult.error ? (0, Hb.h)(bb.debugResult.error) ? "unreachable" : null : bb.message === Yb.n || bb.message === Yb.l ? "noServer" : null
    }

    function fb(bb, Lb) {
      return Vb.d.errorWithCode(bb, Yb.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Lb && Number.isFinite(Lb) ? {
          retryAfterMs: Lb
        } : {}
      })
    }

    function mb(bb) {
      return Vb.d.errorWithCode(String(bb), Yb.m.REQUEST_TO_MATCHMAKING, {
        error: bb,
        severity: "medium"
      })
    }
    const Ab = new WeakSet;

    function Fb(bb) {
      Ab.add(bb)
    }
    class wb {
      constructor(bb, Lb) {
        this.joinSignal = bb, this.onWaiting = Lb, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ab.has(bb) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Qb = function(bb, Lb) {
            let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Yb = Math.min(Math.max(bb * 2 ** Lb, 2e3), 15e3);
            return Math.round(Yb * (.75 + .5 * Qb()))
          }(bb, null === Lb ? this.restartWaits : this.transientWaits),
          Yb = performance.now();
        let Vb;
        return null === Lb ? (this.deadline ??= Yb + 18e4, Vb = this.deadline) : (this.transientDeadline ??= Lb + 6e4, Vb = this.transientDeadline), Yb + Qb > Vb ? "over" : (null === Lb ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(bb, Lb) {
            if (Lb.aborted) return Promise.resolve(!1);
            return new Promise((Qb => {
              const Yb = () => {
                  clearTimeout(Vb), Qb(!1)
                },
                Vb = setTimeout((() => {
                  Lb.removeEventListener("abort", Yb), Qb(!0)
                }), bb);
              Lb.addEventListener("abort", Yb, {
                once: !0
              })
            }))
          }(Qb, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Xb(bb, Lb, Qb) {
      let Yb = bb,
        Hb = !1;
      for (;;) {
        var fb;
        if (!Yb.result.isError()) return Qb.placed(), Yb;
        const bb = Yb.result.asError(),
          {
            retryAfterMs: mb,
            ...Ab
          } = bb.debugResult,
          Fb = void 0 === mb ? rb(bb) : null;
        if (void 0 === mb && null === Fb) return Yb;
        const wb = await Qb.waitToAskAgain(null !== mb && void 0 !== mb ? mb : Sb, null === Fb ? null : null !== (fb = Yb.askedAt) && void 0 !== fb ? fb : Yb.at);
        if ("left" === wb) return null;
        if ("over" === wb) {
          if (null !== Fb && !Hb) return Yb;
          return {
            result: Vb.d.errorWithCode(bb.message, bb.code, {
              ...Ab,
              serverWaitEnded: !0
            }),
            at: Yb.at,
            askedAt: Yb.askedAt
          }
        }
        Hb ||= null !== Fb, Yb = await Lb("unreachable" === Fb)
      }
    }
  },
  7081: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return Sb(bb, Lb)
    }

    function Vb(bb, Lb) {
      return Sb(Hb(bb), Hb(Lb))
    }

    function Hb(bb) {
      var Lb, Qb, Yb, Vb, Hb;
      return {
        textureOverrides: null !== (Lb = bb.textureOverrides) && void 0 !== Lb ? Lb : {},
        modelOverrides: null !== (Qb = bb.modelOverrides) && void 0 !== Qb ? Qb : {},
        skyBoxes: null !== (Yb = bb.skyBoxes) && void 0 !== Yb ? Yb : {},
        customCss: null !== (Vb = bb.customCss) && void 0 !== Vb ? Vb : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Hb = bb.animations) && void 0 !== Hb ? Hb : {}
      }
    }

    function Sb(bb, Lb) {
      if (bb === Lb) return !0;
      if ("object" !== typeof bb || "object" !== typeof Lb || null === bb || null === Lb || Array.isArray(bb) !== Array.isArray(Lb)) return !1;
      const Qb = bb,
        Yb = Lb,
        Vb = Object.keys(Qb);
      return Vb.length === Object.keys(Yb).length && Vb.every((bb => Object.prototype.hasOwnProperty.call(Yb, bb) && Sb(Qb[bb], Yb[bb])))
    }
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Yb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);