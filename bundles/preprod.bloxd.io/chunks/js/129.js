export const id = 129;
export const ids = [129, 191];
export const modules = {
  10473: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Aj
    });
    var HF = pF(1742),
      oF = pF(20),
      vF = pF(5846),
      WF = pF(51),
      tF = pF(1659);
    var KF = pF(2223),
      zF = pF(1730),
      CF = pF(1571),
      qF = pF(1314),
      gF = pF(10475),
      iF = pF(10477),
      lF = pF(5744),
      sF = pF(147),
      ZF = pF(1252),
      yF = pF(23),
      JF = pF(1380),
      RF = pF(2007),
      DF = pF(84),
      hF = pF(1508),
      bF = pF(1644),
      OF = pF(5030),
      YF = pF(5682),
      XF = pF(5451),
      QF = pF(5369),
      mF = pF(4792),
      IF = pF(3442),
      MF = pF(1537),
      TF = pF(10483),
      LF = pF(930),
      xF = pF(1354),
      fF = pF(1200),
      aF = pF(5385),
      VF = pF(1348),
      EF = pF(4850),
      dF = pF(2443),
      nF = pF(4678),
      BF = pF(1579),
      AF = pF(1545),
      UF = pF(6262),
      eF = pF(1712),
      GF = pF(10495),
      SF = pF(4331),
      wF = pF(1429);

    function cF() {
      (0, WF.useEffect)((() => {
        SF.d.skipPlayWait()
      }), [])
    }

    function uF(FF) {
      let {
        onApply: jF,
        onSkip: pF
      } = FF;
      const {
        t: HF
      } = (0, qF.C)();
      return cF(), (0, wF.jsx)(BF.f, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, wF.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [HF("customTexturePack:downloadPrompt"), (0, wF.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: HF("customTexturePack:authorWarning")
          }), (0, wF.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: HF("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: jF
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: pF
        }
      })
    }

    function rF(FF) {
      let {
        onRetry: jF,
        onSkip: pF
      } = FF;
      return cF(), (0, wF.jsx)(BF.f, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: jF
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: pF
        }
      })
    }
    async function kF(FF, jF) {
      let pF = !1;
      const HF = CF.NotificationProvider.showCustomPopup({
          body: jF => FF((() => {
            pF = !0, jF()
          }), jF),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        oF = () => {
          HF.tearDownNotification()
        };
      return null === jF || void 0 === jF || jF.addEventListener("abort", oF, {
        once: !0
      }), await HF.getResult(), null === jF || void 0 === jF || jF.removeEventListener("abort", oF), pF && !(null !== jF && void 0 !== jF && jF.aborted)
    }

    function PF(FF) {
      return kF(((FF, jF) => (0, wF.jsx)(rF, {
        onRetry: FF,
        onSkip: jF
      })), FF)
    }

    function NF() {
      return kF(((FF, jF) => (0, wF.jsx)(uF, {
        onApply: FF,
        onSkip: jF
      })))
    }
    NF.failed = (FF, jF) => (0, eF.g)(jF) ? Promise.resolve(!1) : PF();
    let Fj = {
      wanted: !1
    };
    let jj = null;

    function pj(FF) {
      FF.setGamePackConfirm(NF), jj = FF
    }
    var Hj = pF(5120),
      oj = pF(29),
      vj = pF(4806),
      Wj = pF(6327);
    const tj = 1e4;
    async function Kj(FF, jF) {
      const pF = await (0, UF.e)(jF);
      if (pF) return {
        pack: pF,
        key: jF
      };
      const HF = await ZF.userContextManager.getCurrentUserContext(),
        oF = (await eF.e.getGame(HF, FF, !0)).customTexturePackKey;
      if (!oF) return null;
      const vF = await (0, UF.e)(oF);
      if (!vF) throw new Error("The texture pack could not be found");
      return {
        pack: vF,
        key: oF
      }
    }

    function zj(FF) {
      let {
        schematicId: jF,
        texturePackKey: pF,
        fetched: HF,
        onClose: oF
      } = FF;
      const [vF, tF] = (0, WF.useState)("prompt"), [KF, zF] = (0, WF.useState)(null), CF = (0, Hj.b)();

      function qF() {
        oF()
      }
      return "prompt" === vF ? (0, wF.jsx)(uF, {
        onApply: async function() {
          tF("downloading");
          try {
            const FF = null !== HF && void 0 !== HF ? HF : await Kj(jF, pF);
            if (!CF.current) return;
            if (!FF) return void oF();
            if ((0, EF.i)(FF.pack)) return void tF("refused");
            const vF = nF.d.toJson(),
              WF = nF.d.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (nF.d.setFromJson(FF.pack, "customGame"), await nF.d.saveTemporaryTexturePack(FF.key), CF.current) return void(0, RF.reloadBloxd)();
            nF.d.setFromJson(vF, WF), await (0, vj.q)(oj.f)
          } catch (FF) {
            zF(FF instanceof Error ? FF.message : String(FF)), tF("error")
          }
        },
        onSkip: qF
      }) : "downloading" === vF ? (0, wF.jsx)(BF.f, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, wF.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, wF.jsx)(AF.b, {
            showFace: !0
          })
        })
      }) : "error" === vF ? (0, wF.jsx)(BF.f, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: KF,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: qF
        }
      }) : "refused" === vF ? (0, wF.jsx)(BF.f, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: qF
        }
      }) : null
    }
    async function Cj(FF, jF) {
      await nF.d.indexedDbValuesAreLoaded();
      const pF = await ZF.userContextManager.getCurrentUserContext(),
        HF = (0, fF.m)(FF);
      let oF;
      try {
        oF = await (0, UF.i)(pF, HF)
      } catch (zF) {
        return console.error("Failed to get game", zF), void(null !== jF && void 0 !== jF && jF.aborted || (0, eF.g)(zF) || nF.d.isUsingCustomGameTexturePack(HF) || !await PF(jF) || await Cj(FF, jF))
      }
      if (null !== jF && void 0 !== jF && jF.aborted) return;
      const vF = oF.customTexturePackKey;
      if (!vF) return void(nF.d.isUsingTemporaryTexturePack() && ((0, RF.reloadBloxd)(), await new Promise((() => {}))));
      if (nF.d.isUsingTemporaryTexturePack() && nF.d.getTemporaryTexturePackSource() === vF) return;
      let WF;
      if (!nF.d.isUsingTemporaryTexturePack() && nF.d.getId() === dF.r.CUSTOM) {
        let FF, pF;
        try {
          FF = await Promise.race([Kj(HF, vF), new Promise((FF => {
            pF = window.setTimeout(FF, tj)
          }))])
        } catch (zF) {
          console.error("Failed to fetch the game's texture pack to compare", zF)
        } finally {
          window.clearTimeout(pF)
        }
        if (null !== jF && void 0 !== jF && jF.aborted || null === FF) return;
        if (void 0 !== FF && !(0, EF.i)(FF.pack) && (0, Wj.b)(FF.pack, nF.d.toJson())) return void nF.d.noteOwnPackIsGamePack(FF.key);
        WF = FF
      }
      const tF = CF.NotificationProvider.showCustomPopup({
          body: FF => (0, wF.jsx)(zj, {
            schematicId: HF,
            texturePackKey: vF,
            fetched: WF,
            onClose: FF
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        KF = () => {
          tF.tearDownNotification()
        };
      null === jF || void 0 === jF || jF.addEventListener("abort", KF, {
        once: !0
      }), await tF.getResult(), null === jF || void 0 === jF || jF.removeEventListener("abort", KF)
    }
    var qj = pF(10504),
      gj = pF(5354),
      ij = pF(2059),
      lj = pF(10500),
      sj = pF(2038),
      Zj = pF(10510),
      yj = pF(2420),
      Jj = pF(10519),
      Rj = pF(5102);
    class Dj extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var hj = pF(5903),
      bj = pF(10525),
      Oj = pF(1446),
      Yj = pF(2002),
      Xj = pF(691),
      Qj = pF(10531),
      mj = pF(856),
      Ij = pF(1710),
      Mj = pF(877),
      Tj = pF(2479),
      Lj = pF(271);

    function xj() {
      !(0, Lj.l)("portrait_fov_v1") && (0, Mj.m)() && ((0, Lj.s)("portrait_fov_v1"), (0, Tj.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Ij.flushClientAnalyticsEvents)())
    }
    var fj = pF(1897);

    function aj(FF, jF) {
      let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, TF.i)();
      return (0, TF.e)((0, MF.c)(FF, jF), pF)
    }

    function Vj() {
      const FF = oF.e.get("clientEscMenuOptions");
      KF.gameBridge.send("setLookSensitivity", oF.e.get("isTouchScreen") ? (0, mj.H)(FF) : FF.mouseSensitivity)
    }
    const Ej = 45e3;

    function dj(FF) {
      if (null === FF || void 0 === FF || !FF.isError()) return !1;
      const jF = FF.asError();
      return jF.code === sF.j.REQUEST_TO_MATCHMAKING && !(0, Yj.e)(jF.debugResult.error)
    }

    function nj(FF) {
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isError()) && !0 === FF.asError().debugResult.serverWaitEnded
    }
    async function Bj(FF, jF, pF, HF) {
      const WF = (0, hj.M)(jF);
      async function tF(FF, jF, pF, tF) {
        if (tF.aborted) return null;
        null === oF.e.get("gameEntrySource") && (0, oF.n)("directPlayUrl"), Xj.G && (0, GF.loadWasmPlay)().catch((() => {})), oF.e.set({
          gameState: "findingLobby"
        }), yF.l.Hq("loadingScreenState", "loadingPage:findingLobby");
        const zF = await ZF.userContextManager.getCurrentUserContext();
        KF.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: jF,
          discordContext: FF instanceof xF.h ? FF.getSerialisableParams() : null
        });
        const CF = SF.d.playInputAt();
        (0, ij.h)(null !== CF && void 0 !== CF ? CF : performance.now()), HF.fromTap = null !== CF, HF.mark("phase_join_started");
        const qF = await async function(FF, jF, pF, HF, oF, WF, tF) {
          try {
            await (0, fj.f)(vF.reqLibsLoadedPromise, Ej, "Required libraries timed out")
          } catch (KF) {
            const FF = KF instanceof fj.c ? `Required libraries still loading after ${Ej/1e3} s: ${(0,vF.requiredLibsPending)().join(", ")}` : KF.toString();
            return JF.e.errorWithCode(FF, sF.j.LOAD_REQUIRED_LIBS, {
              error: KF,
              severity: "medium"
            })
          }
          return yF.l.Hq("matchmakeAndPlayStepCompleted", {
            step: sF.j.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), tF.mark("phase_libs"), (0, vF.matchmakeAndPlayMaybeUnloaded)(FF, jF, pF, HF, oF, WF, tF)
        }(FF, jF, pF, zF, tF, WF, HF), gF = qF.isError() ? qF.asError() : null;
        if (tF.aborted) return gF && (0, Zj.e)(qF), KF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== gF && void 0 !== gF && gF.debugResult.xF) return console.log("Join cancelled:", gF.message), null;
        if (gF) return qF;
        const {
          gameNameWithVariation: iF,
          lobbyName: lF
        } = qF.getValue();
        return Vj(), (0, Oj.U)().setGameViewShown(!0), zF.recordJoin(iF, lF), (0, aF.i)(iF), (0, hF.N)(), qF
      }
      return WF && (0, oF.n)("updateRejoin"), (0, yj.l)((async oF => {
        HF.mark("phase_prepared");
        try {
          var vF;
          let HF = FF,
            KF = await tF(HF, jF, pF, oF);
          for (let FF = 0; WF && FF < hj.m; FF++) {
            if (nj(KF)) {
              if ("string" !== typeof HF || !(0, VF.K)(HF)) break;
              FF = hj.m - 1, (0, bj.l)(oF)
            }
            if (!dj(KF) || !await (0, hj.N)((0, hj.u)(FF), oF)) break;
            HF = (0, hj.y)(HF, FF + 1, "string" === typeof HF && (0, VF.K)(HF)), KF = await tF(HF, jF, pF, oF)
          }
          return null !== (vF = KF) && void 0 !== vF && vF.isError() && (0, Zj.e)(KF), KF
        } catch (zF) {
          if ((0, sj.reportClientError)("matchmake_failed", zF, "unexpected"), KF.gameBridge.send("leaveGame", {
              reloadPath: oF.aborted ? null : "/"
            }), oF.aborted) return null;
          throw zF
        }
      }), (async FF => {
        var pF;
        if (WF) return;
        const HF = (0, hF.E)();
        null !== HF && (await HF, FF.aborted) || (null !== (pF = LF.c[jF]) && void 0 !== pF && pF.playAdBeforeMatchmaking ? (SF.d.skipPlayWait(), await new Promise((FF => {
          (0, hF.$)((() => {
            FF(!0)
          }), "video_start")
        }))) : (0, hF.$)((() => {}), "video_start"))
      }))
    }

    function Aj() {
      const {
        t: FF
      } = (0, qF.C)(), jF = (0, zF.useNavigatePreserveSearch)(), pF = (0, HF.q)(), MF = (0, HF.v)(), xF = (0, WF.useRef)({
        t: FF,
        navigate: jF
      });
      xF.current = {
        t: FF,
        navigate: jF
      };
      const aF = (0, WF.useRef)("");
      aF.current = pF.pathname + pF.search;
      const {
        gameState: EF,
        clientEscMenuOptions: dF
      } = (0, oF.p)(["gameState", "clientEscMenuOptions"]), nF = (0, WF.useRef)(null), BF = (0, WF.useRef)(!1), AF = (0, WF.useRef)(!1), [UF, eF] = (0, WF.useState)(0);
      var cF;
      (0, tF.h)(Oj.b, (() => {
        AF.current = !0, eF((FF => FF + 1))
      })), (0, WF.useEffect)((() => () => {
        yF.l.Hq("leftPlayPage")
      }), []), (0, yj.p)(), (0, yj.t)(), cF = Xj.G, (0, WF.useEffect)((() => {
        if (!cF) return;
        let FF = !0;
        return (0, GF.loadWasmPlay)().then((jF => {
          FF && pj(jF)
        })).catch((() => {})), () => {
          var jF;
          FF = !1, Fj.wanted = !1, null === (jF = jj) || void 0 === jF || jF.setGamePackConfirm(null), jj = null
        }
      }), [cF]), (0, WF.useEffect)((() => {
        var FF, jF, HF;
        (0, vF.needGameClientNow)();
        const WF = AF.current;
        AF.current = !1;
        const {
          t: tF,
          navigate: qF
        } = xF.current, bF = (0, qj.d)(MF, pF.search);
        if (MF.lobbyName && !new URLSearchParams(pF.search).has("lobby")) return void qF(aj(bF.gameNameWithVariation, bF.lobbyName), {
          replace: !0
        });
        let OF = Promise.resolve({
          shouldMatchmake: !0
        });
        const EF = new AbortController;
        if ("/play/discord-custom-lobby" === pF.pathname) {
          const FF = oF.e.get("discordContext");
          if (!FF) return void qF("/");
          OF = lF.c.setupDiscordLobby(FF, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: FF
          }))).catch((jF => (console.error("Failed to setup discord lobby", jF), {
            shouldMatchmake: !1,
            discordContext: FF
          })))
        } else if (!bF.gameNameWithVariation || !(0, VF.J)(bF.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${bF.gameNameWithVariation}`), void qF(-1);
        const dF = nF.current;
        if (!WF && null !== dF && bF.gameNameWithVariation === dF.gameNameWithVariation && bF.lobbyName === dF.lobbyName) return;
        if (KF.gameBridge.latest("connectedGame").replay) return void(0, yj.j)(null);
        if ("releaseCountdown" === (null === (FF = (0, IF.j)(bF.gameNameWithVariation)) || void 0 === FF ? void 0 : FF.type)) return console.error(`Game hasn't been released yet: ${bF.gameNameWithVariation}`), void qF(-1);
        const UF = BF.current;
        BF.current = !1, (0, hF.H)(), oF.e.set({
          gameState: "loadingScreen"
        });
        const eF = function() {
            Fj.wanted = !1;
            const FF = {
              wanted: !0
            };
            return Fj = FF, () => FF.wanted
          }(),
          cF = new lj.b,
          uF = bF.gameNameWithVariation,
          rF = void 0 !== uF && (0, fF.k)(uF);
        let kF = Promise.resolve();
        if (uF && (Xj.G || rF)) {
          const FF = (Xj.G ? Promise.all([(0, GF.loadWasmPlay)(), ZF.userContextManager.getCurrentUserContext()]).then((FF => {
            let [jF, pF] = FF;
            if (cF.mark("phase_pack_begin"), eF()) return pj(jF), jF.packForGame(uF, pF, eF)
          })) : Cj(uF, EF.signal)).catch((FF => {
            console.error("Failed to check for custom texture pack", FF)
          })).then((() => {
            cF.mark("phase_pack")
          }));
          kF = FF;
          const jF = Xj.G && !rF ? (0, GF.loadWasmPlay)().catch((() => {})) : FF,
            pF = OF;
          OF = jF.then((() => pF))
        }
        Xj.G && (0, Qj.d)(kF);
        const PF = {
          wasm: Xj.G,
          game: bF.gameNameWithVariation,
          custom: rF,
          lobbyName: null !== (jF = bF.lobbyName) && void 0 !== jF ? jF : null,
          direct: null !== bF.directJoinVmUrl && void 0 !== bF.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === pF.pathname,
          adBeforeMatchmaking: void 0 !== uF && !0 === (null === (HF = LF.c[uF]) || void 0 === HF ? void 0 : HF.playAdBeforeMatchmaking),
          afterAnother: null !== nF.current || (0, yj.e)()
        };
        (0, Jj.o)(null), (0, Rj.e)();
        const NF = !(jj = PF).wasm || void 0 === jj.game || jj.custom || jj.direct || jj.discord || jj.adBeforeMatchmaking || jj.afterAnother ? null : () => {
          (0, ij.g)(function() {
            var FF;
            return null !== (FF = SF.d.playInputAt()) && void 0 !== FF ? FF : performance.now()
          }()),
          function(FF, jF, pF, HF) {
            const oF = (0, Jj.k)();
            vF.matchmakingLibrariesPromise.then((FF => {
              var pF;
              null === (pF = FF.loadGameAheadOfCode) || void 0 === pF || pF.call(FF, jF, HF)
            })).catch((() => {})), (0, Jj.o)({
              key: (0, Jj.h)(FF, jF),
              settled: Promise.all([vF.matchmakingLibrariesPromise, ZF.userContextManager.getCurrentUserContext()]).then((HF => {
                let [vF, WF] = HF;
                if ((0, Jj.k)() !== oF) throw new Dj;
                if (void 0 === vF.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return pF.mark("phase_ahead_sent"), vF.matchmakeForAhead(FF, jF, WF).then((FF => (pF.mark("phase_ahead_answered", FF.at), FF)))
              })).catch((FF => ({
                result: FF instanceof Dj ? JF.e.errorWithCode(FF.message, sF.j.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  xF: !0
                }) : JF.e.errorWithCode(String(FF), sF.j.REQUEST_TO_MATCHMAKING, {
                  error: FF,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(PF.lobbyName, PF.game, cF, tj)
        };
        var jj;
        const Hj = null !== nF.current;
        nF.current = null, (0, yj.j)(null);
        const oj = () => {
          UF ? (0, zF.navigateToHomePage)() : (BF.current = Hj, qF(-1))
        };
        let vj = !1;
        const Wj = pF.pathname + pF.search,
          tj = () => !vj && aF.current === Wj;
        return (0, Jj.d)(OF, NF, (FF => {
          let {
            shouldMatchmake: jF,
            discordContext: pF
          } = FF;
          tj() && (cF.mark("phase_gate"), jF ? Bj(null !== pF && void 0 !== pF ? pF : bF.lobbyName, pF ? "classic" : bF.gameNameWithVariation, bF.directJoinVmUrl, cF).then((FF => {
            if (null !== FF && tj())
              if (FF.isError()) {
                var jF, pF;
                const HF = FF.asError(),
                  vF = null !== (jF = HF.debugResult.severity) && void 0 !== jF ? jF : "high";
                if (yF.l.Hq("joinFailed", {
                    step: null !== (pF = HF.code) && void 0 !== pF ? pF : null,
                    severity: vF
                  }), (0, Yj.e)(HF.debugResult.error)) return void Yj.g.reload();
                if (HF.code === sF.j.SHADER_PACK) return void(0, gj.d)(HF.message, qF);
                const WF = oF.e.get("gameEntrySource"),
                  zF = (0, TF.i)(),
                  lF = HF.code === sF.j.INITIALISE_WEBGL ? (0, XF.c)() : null,
                  {
                    error: ZF
                  } = HF.debugResult;
                let JF;
                if ((0, iF.b)(tF, HF)) JF = Promise.resolve(!1);
                else if (null !== lF) JF = (0, XF.h)(lF);
                else if (ZF instanceof mF.s) JF = (0, QF.h)(ZF);
                else {
                  let FF;
                  switch (vF) {
                    case "low":
                      FF = "face-diagonal-mouth";
                      break;
                    case "medium":
                      FF = "face-worried";
                      break;
                    case "high":
                      FF = "face-dizzy"
                  }
                  const jF = ZF instanceof fj.c;
                  let pF = (0, gF.d)(HF.message);
                  jF ? pF = tF("general:gameFilesStalled") : HF.debugResult.gameServerUnreachable && (pF = tF((0, DF.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  JF = CF.NotificationProvider.showPromptPopup({
                    icon: FF,
                    title: sF.D[HF.code],
                    subtitle: (0, wF.jsxs)(wF.Fragment, {
                      children: [pF, ZF instanceof Error && !jF && (0, wF.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, wF.jsx)(YF.b, {
                          errorString: ZF.stack
                        })
                      })]
                    }),
                    confirmText: tF("general:tryAgain"),
                    cancelText: tF("general:cancel")
                  }).getResult().then((FF => !0 === FF))
                }
                JF.then((FF => {
                  if (FF) {
                    (0, oF.n)(WF);
                    const FF = aj(bF.gameNameWithVariation, bF.lobbyName, zF);
                    "low" === vF ? qF(FF) : (0, RF.reloadBloxd)(FF)
                  }
                })), KF.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), oj()
              } else {
                const {
                  gameNameWithVariation: jF,
                  lobbyName: pF
                } = FF.getValue();
                nF.current = {
                  gameNameWithVariation: jF,
                  lobbyName: pF
                };
                const HF = aj(jF, pF);
                qF(HF, {
                  replace: !0
                })
              }
          })).catch((FF => {
            if (!tj()) return;
            yF.l.Hq("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const jF = (0, TF.i)();
            CF.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, wF.jsxs)(wF.Fragment, {
                children: [tF("homePage:pleaseCopyError"), (0, wF.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, wF.jsx)(YF.b, {
                    errorString: FF.stack
                  })
                })]
              }),
              confirmText: tF("general:tryAgain"),
              cancelText: tF("general:cancel")
            }).getResult().then((FF => {
              !0 === FF && (0, RF.reloadBloxd)(aj(bF.gameNameWithVariation, bF.lobbyName, jF))
            })), oj()
          })) : qF(-1))
        }), tj), () => {
          vj = !0, EF.abort()
        }
      }), [MF, pF.search, pF.pathname, UF]), (0, WF.useEffect)((() => {
        const FF = "inGame" === EF && (0, OF.j)();
        dF.disableFullscreen && (0, bF.c)() ? (0, bF.g)() : dF.disableFullscreen || !(0, bF.e)() || FF || (0, bF.m)({
          automatic: !0
        })
      }), [EF, dF]), (0, WF.useEffect)((() => {
        "inGame" === EF && Vj()
      }), [EF, dF]), (0, WF.useEffect)((() => {
        if ("inGame" !== EF) return;
        const FF = (0, mj.K)(Vj),
          jF = ((0, mj.A)() && xj(), (0, mj.K)((FF => {
            FF && xj()
          })));
        return () => {
          FF(), jF()
        }
      }), [EF]), (0, WF.useEffect)((() => {
        "inGame" !== EF && oF.e.set({
          openInGameMenuName: null
        })
      }), [EF]);
      const uF = function(FF) {
        const jF = (0, oF.l)(FF),
          [pF, HF] = (0, WF.useState)(0),
          [vF, KF] = (0, WF.useState)(!1);
        (0, tF.h)("gameJoined", (() => {
          (0, oF.l)(oF.e.get("gameState")) && (HF((FF => FF + 1)), KF(!0))
        })), (0, WF.useEffect)((() => {
          jF || KF(!1)
        }), [jF]);
        const zF = "inGame" === FF;
        return {
          mounted: zF || jF && vF,
          shown: zF,
          key: pF
        }
      }(EF);
      return (0, wF.jsx)(wF.Fragment, {
        children: uF.mounted && (0, wF.jsx)(vF.InGameUi, {
          shown: uF.shown
        }, uF.key)
      })
    }
  },
  6262: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => WF,
      i: () => vF
    });
    var HF = pF(1324),
      oF = pF(1712);
    async function vF(FF, jF) {
      try {
        return await oF.e.getGame(FF, jF, !0)
      } catch (pF) {
        if ((0, oF.g)(pF)) throw pF;
        return console.error("Failed to get game, asking again", pF), await oF.e.getGame(FF, jF, !0)
      }
    }
    async function WF(FF) {
      const jF = await fetch(`${HF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === jF.status || 403 === jF.status) return null;
      if (!jF.ok) throw new Error(`Failed to download the texture pack (${jF.status})`);
      return await jF.json()
    }
  },
  10477: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => ZF,
      e: () => yF
    });
    var HF = pF(147),
      oF = pF(182),
      vF = pF(1200),
      WF = pF(1218),
      tF = pF(1348),
      KF = pF(2223),
      zF = pF(3442),
      CF = pF(1712),
      qF = pF(1571),
      gF = pF(1252),
      iF = pF(10479),
      lF = pF(1730),
      sF = pF(1759);

    function ZF(FF, jF) {
      const pF = !0 === jF.debugResult.gameRefused,
        vF = pF || jF.code === HF.j.REQUEST_TO_MATCHMAKING ? (0, iF.m)(jF.message) : null;
      if (null !== vF) return hF(FF, FF((0, iF.p)(vF)), FF(iF.n[vF])), !0;
      if (pF) return async function(FF) {
        const {
          gameNameWithVariation: jF,
          lobbyName: pF,
          shownLobbyName: HF
        } = KF.gameBridge.latest("connectedGame"), oF = "classic" === jF && (0, tF.I)(pF) ? HF : await (0, zF.g)(FF, jF, pF);
        return "" !== oF ? FF("general:cantJoinGame", {
          game: oF
        }) : FF("general:cantJoinThisGame")
      }(FF).then((pF => {
        hF(FF, pF, jF.message)
      })), !0;
      const {
        joinFailure: WF
      } = jF.debugResult, CF = "refused" === (null === WF || void 0 === WF ? void 0 : WF.at) ? WF.code : null;
      return CF === oF.e.schematicNotPublished.code ? (async function(FF, jF) {
        const pF = JF(),
          HF = await DF(pF);
        if (null === HF || HF.gamePublished) return void hF(FF, FF("general:cantJoinThisGame"), jF);
        await RF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
          game: HF.name
        }), FF("studio:publishInStudio"), pF)
      }(FF, jF.message), !0) : (CF === oF.e.schematicBanned.code || CF === oF.e.customGameTakenDown.code) && (DF(JF()).then((jF => {
        yF(FF, jF)
      })), !0)
    }

    function yF(FF, jF) {
      !0 !== (null === jF || void 0 === jF ? void 0 : jF.takenDown) ? hF(FF, FF("general:cantJoinThisGame"), oF.e.customGameTakenDown.text) : RF(FF, "lock", FF("studio:gameTakenDownTitle", {
        game: jF.name
      }), FF("studio:viewInStudio"), jF.schematicId)
    }

    function JF() {
      return (0, vF.m)(KF.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function RF(FF, jF, pF, HF, oF) {
      !0 === await qF.NotificationProvider.showPromptPopup({
        icon: jF,
        title: pF,
        confirmText: HF,
        cancelText: FF("general:cancel")
      }).getResult() && (0, lF.navigatePreserveSearch)((0, sF.q)((0, WF.c)(oF), "manage"))
    }
    async function DF(FF) {
      try {
        return await CF.e.getGame(await gF.userContextManager.getCurrentUserContext(), FF, !0)
      } catch (jF) {
        return (0, CF.g)(jF) || console.error(`Failed to get game ${FF}`, jF), null
      }
    }

    function hF(FF, jF, pF) {
      qF.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: jF,
        subtitle: pF,
        confirmText: FF("general:ok"),
        cancelText: ""
      })
    }
  },
  10504: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => WF
    });
    var HF = pF(1537),
      oF = pF(1348),
      vF = pF(654);

    function WF(FF) {
      return FF = function(FF, jF) {
        var pF;
        const HF = new URLSearchParams(jF),
          oF = HF.get("lobby"),
          vF = HF.get("vm"),
          WF = null !== (pF = oF) && void 0 !== pF ? pF : FF.lobbyName,
          tF = null !== vF && void 0 !== vF ? vF : FF.directJoinVmUrl;
        if (WF === FF.lobbyName && tF === FF.directJoinVmUrl) return FF;
        return {
          ...FF,
          lobbyName: WF,
          directJoinVmUrl: tF
        }
      }(FF, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), FF = function(FF) {
        if ((0, vF.P)(FF.directJoinVmUrl)) return FF;
        const jF = (0, oF.bb)(FF.directJoinVmUrl);
        null === jF && (FF.directJoinVmUrl = void 0);
        return FF
      }(FF = function(FF) {
        if ((0, vF.P)(FF.gameNameWithVariation)) return FF;
        return FF.gameNameWithVariation = (0, HF.i)(FF.gameNameWithVariation), FF
      }(FF))
    }
  },
  10500: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      f: () => WF
    });
    var HF = pF(175);
    class oF {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, jF)
      }
      marked() {
        return HF.K.flatMap((FF => {
          var jF;
          const pF = null !== (jF = this.marks.get(FF)) && void 0 !== jF ? jF : vF.marks.get(FF);
          return void 0 === pF ? [] : [
            [FF, pF]
          ]
        }))
      }
    }
    const vF = new oF;

    function WF(FF) {
      vF.mark(FF)
    }
  },
  10483: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => sF,
      e: () => lF,
      i: () => iF,
      k: () => gF
    });
    const HF = {
      reason: "matchNotKept"
    };
    const oF = "replays/m/",
      vF = "A-Za-z0-9_",
      WF = new RegExp(`^${oF.replace(/\//g,"\\/")}\\d{8}\\/[${vF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var tF = pF(147),
      KF = pF(1712),
      zF = pF(95),
      CF = pF(1252),
      qF = pF(10486);

    function gF() {
      const FF = zF.currentUrl.getSearchParam(zF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (zF.currentUrl.removeSearchParam(zF.MATCH_REPLAY_PARAM), function(FF) {
        return "string" === typeof FF && WF.test(FF)
      }(FF) ? FF : null)
    }

    function iF() {
      return zF.currentUrl.getSearchParam(zF.MATCH_REPLAY_PARAM)
    }

    function lF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF();
      if (null === jF) return FF;
      const pF = new URL(FF, window.location.origin);
      return pF.searchParams.set(zF.MATCH_REPLAY_PARAM, jF), pF.pathname + pF.search + pF.hash
    }
    async function sF(FF) {
      (0, qF.k)(qF.c.matchDownloading);
      try {
        return {
          bytes: await KF.e.getMatchReplay(await CF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1)
          }
        }
      } catch (pF) {
        const FF = pF instanceof tF.e && 435 === pF.httpCode && ("object" === typeof(jF = pF.responseBody) && null !== jF && jF.reason === HF.reason) ? qF.c.matchNotKept : qF.c.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: pF
        })
      } finally {
        (0, qF.g)(qF.c.matchDownloading)
      }
      var jF
    }
  },
  10486: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => WF,
      g: () => zF,
      k: () => CF,
      o: () => KF
    });
    var HF = pF(23);
    const oF = 1500,
      vF = 1e3,
      WF = {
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
      tF = new Set(Object.values(WF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function KF(FF) {
      return FF instanceof Error && tF.has(FF.message) ? FF.message : void 0
    }

    function zF(FF) {
      HF.l.Hq("hideBottomMessage", FF.text)
    }

    function CF(FF) {
      var jF;
      const pF = null !== (jF = FF.timeoutMs) && void 0 !== jF ? jF : "Error" === FF.type ? oF : vF;
      HF.l.Hq("showBottomMessage", {
        message: FF.text,
        timeoutLength: pF,
        type: FF.type
      })
    }
  },
  10531: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      d: () => oF
    });
    let HF = Promise.resolve();

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }
  },
  10519: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => zF,
      h: () => vF,
      k: () => tF,
      o: () => WF,
      r: () => KF
    });
    let HF = null,
      oF = 0;

    function vF(FF, jF) {
      return `${jF}\n${null!==FF&&void 0!==FF?FF:""}`
    }

    function WF(FF) {
      null === FF && oF++, HF = FF
    }

    function tF() {
      return oF
    }

    function KF(FF) {
      const jF = HF;
      return HF = null, null !== jF && jF.key === FF ? jF.settled : null
    }

    function zF(FF, jF, pF, HF) {
      let oF = !1;
      const vF = () => {
        null !== jF && !oF && HF() && (oF = !0, jF())
      };
      null !== jF && setTimeout(vF, 0), FF.then((FF => {
        vF(), pF(FF)
      }))
    }
  },
  10495: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      importClientLoad: () => qF,
      loadWasmPlay: () => lF,
      loadWasmPlayAhead: () => sF,
      loadWasmPreviews: () => ZF
    });
    var HF = pF(4678),
      oF = pF(3177),
      vF = pF(2424),
      WF = pF(5831),
      tF = pF(5129),
      KF = pF(5849),
      zF = pF(10500);
    let CF = null;

    function qF() {
      return Promise.all([pF.e(95), pF.e(112), pF.e(138), pF.e(256), pF.e(160), pF.e(159), pF.e(261), pF.e(75)]).then((() => pF(43439)))
    }

    function gF() {
      return Promise.all([pF.e(92), pF.e(95), pF.e(112), pF.e(138), pF.e(256), pF.e(160), pF.e(159), pF.e(235), pF.e(187), pF.e(258), pF.e(110), pF.e(245), pF.e(261), pF.e(80)]).then((() => pF(43468)))
    }

    function iF() {
      Promise.all([pF.e(89), pF.e(93), pF.e(90), pF.e(91), pF.e(92), pF.e(112), pF.e(109), pF.e(319), pF.e(222), pF.e(292), pF.e(259), pF.e(245), pF.e(58)]).then((() => pF(43624))).catch((() => {}))
    }

    function lF() {
      return WF.c.cancelDownloadForJoin(), (0, tF.b)(), (0, oF.d)(), (0, KF.e)(), (0, vF.g)(), iF(), qF().then((FF => {
        let {
          startJoinLoad: jF
        } = FF;
        jF()
      }), (() => {})), CF ??= gF().then((FF => ((0, zF.f)("phase_chunk"), FF.startWasmPlay(), (0, zF.f)("phase_start"), FF.followPageUiPack((FF => {
        HF.d.showGamePack(FF)
      })), FF)), (FF => {
        throw CF = null, FF
      })), CF
    }

    function sF() {
      return iF(), pF.e(131).then((() => pF(43665))).catch((() => {})), gF().then((() => {
        (0, zF.f)("phase_chunk")
      }))
    }

    function ZF() {
      return gF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  },
  10510: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => zF,
      e: () => CF
    });
    var HF = pF(147),
      oF = pF(2038),
      vF = pF(4792),
      WF = pF(5363),
      tF = pF(2002);
    const KF = new WeakSet;

    function zF(FF) {
      return !0 !== FF.xF && !(0, tF.e)(FF.error)
    }

    function CF(FF) {
      const jF = FF.asError(),
        {
          debugResult: pF
        } = jF;
      if (KF.has(pF) || !zF(pF)) return;
      KF.add(pF), console.log("Failed to join lobby:", jF.message);
      const tF = "timedOut" === pF.gameServerUnreachable;
      (0, oF.reportClientError)("matchmake_failed", jF.message, tF ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : HF.j[jF.code]);
      const {
        error: CF
      } = pF;
      if (CF instanceof vF.s && "default" !== CF.packSource) {
        const FF = (0, WF.d)("js", "game" === CF.packSource ? "game" : "page", (0, WF.e)(CF));
        (0, oF.reportClientError)("texture_pack", CF, FF)
      }
    }
  },
  10479: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => vF,
      i: () => WF,
      m: () => tF,
      n: () => zF,
      p: () => KF
    });
    var HF = pF(182),
      oF = pF(5785);

    function vF(FF) {
      return WF(FF) === HF.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function WF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }

    function tF(FF) {
      var jF;
      return null !== (jF = Object.keys(oF.b).find((jF => oF.b[jF] === FF))) && void 0 !== jF ? jF : null
    }

    function KF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const zF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10475: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => zF,
      d: () => KF
    });
    var HF = pF(362);

    function oF(FF) {
      if (!FF.startsWith("{")) return FF;
      let jF;
      try {
        jF = JSON.parse(FF)
      } catch {
        return FF
      }
      return function(FF) {
        if (null === (0, HF.Ke)(FF)) return !1;
        const {
          params: jF
        } = FF;
        return void 0 === jF || "object" === typeof jF && null !== jF && Object.values(jF).every((FF => "string" === typeof FF))
      }(jF) ? jF : FF
    }
    var vF = pF(1314),
      WF = pF(1389);

    function tF(FF) {
      return (0, vF.v)(WF.h.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
    }

    function KF(FF) {
      const jF = oF(FF);
      return "string" === typeof jF ? jF : tF(jF)
    }

    function zF(FF) {
      const jF = oF(FF);
      return "string" === typeof jF ? jF : tF({
        translationKey: "moderation:kicked",
        params: {
          reason: tF(jF)
        }
      })
    }
  },
  10525: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      g: () => KF,
      i: () => zF,
      l: () => qF,
      m: () => iF
    });
    var HF = pF(147),
      oF = pF(1380),
      vF = pF(2083);
    const WF = 5e3;

    function tF(FF) {
      return FF.code !== HF.j.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.xF ? null : void 0 !== FF.debugResult.error ? (0, vF.c)(FF.debugResult.error) ? "unreachable" : null : FF.message === HF.l ? "noServer" : null
    }

    function KF(FF, jF) {
      return oF.e.errorWithCode(FF, HF.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== jF && Number.isFinite(jF) ? {
          retryAfterMs: jF
        } : {}
      })
    }

    function zF(FF) {
      return oF.e.errorWithCode(String(FF), HF.j.REQUEST_TO_MATCHMAKING, {
        error: FF,
        severity: "medium"
      })
    }
    const CF = new WeakSet;

    function qF(FF) {
      CF.add(FF)
    }
    class gF {
      constructor(FF, jF) {
        this.joinSignal = FF, this.onWaiting = jF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, CF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const pF = function(FF, jF) {
            let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const HF = Math.min(Math.max(FF * 2 ** jF, 2e3), 15e3);
            return Math.round(HF * (.75 + .5 * pF()))
          }(FF, null === jF ? this.restartWaits : this.transientWaits),
          HF = performance.now();
        let oF;
        return null === jF ? (this.deadline ??= HF + 18e4, oF = this.deadline) : (this.transientDeadline ??= jF + 6e4, oF = this.transientDeadline), HF + pF > oF ? "over" : (null === jF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(FF, jF) {
            if (jF.aborted) return Promise.resolve(!1);
            return new Promise((pF => {
              const HF = () => {
                  clearTimeout(oF), pF(!1)
                },
                oF = setTimeout((() => {
                  jF.removeEventListener("abort", HF), pF(!0)
                }), FF);
              jF.addEventListener("abort", HF, {
                once: !0
              })
            }))
          }(pF, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function iF(FF, jF, pF) {
      let HF = FF,
        vF = !1;
      for (;;) {
        var KF;
        if (!HF.result.isError()) return pF.placed(), HF;
        const FF = HF.result.asError(),
          {
            retryAfterMs: zF,
            ...CF
          } = FF.debugResult,
          qF = void 0 === zF ? tF(FF) : null;
        if (void 0 === zF && null === qF) return HF;
        const gF = await pF.waitToAskAgain(null !== zF && void 0 !== zF ? zF : WF, null === qF ? null : null !== (KF = HF.askedAt) && void 0 !== KF ? KF : HF.at);
        if ("left" === gF) return null;
        if ("over" === gF) {
          if (null !== qF && !vF) return HF;
          return {
            result: oF.e.errorWithCode(FF.message, FF.code, {
              ...CF,
              serverWaitEnded: !0
            }),
            at: HF.at,
            askedAt: HF.askedAt
          }
        }
        vF ||= null !== qF, HF = await jF("unreachable" === qF)
      }
    }
  },
  6327: (FF, jF, pF) => {
    function HF(FF, jF) {
      return WF(FF, jF)
    }

    function oF(FF, jF) {
      return WF(vF(FF), vF(jF))
    }

    function vF(FF) {
      var jF, pF, HF, oF, vF;
      return {
        textureOverrides: null !== (jF = FF.textureOverrides) && void 0 !== jF ? jF : {},
        modelOverrides: null !== (pF = FF.modelOverrides) && void 0 !== pF ? pF : {},
        skyBoxes: null !== (HF = FF.skyBoxes) && void 0 !== HF ? HF : {},
        customCss: null !== (oF = FF.customCss) && void 0 !== oF ? oF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (vF = FF.animations) && void 0 !== vF ? vF : {}
      }
    }

    function WF(FF, jF) {
      if (FF === jF) return !0;
      if ("object" !== typeof FF || "object" !== typeof jF || null === FF || null === jF || Array.isArray(FF) !== Array.isArray(jF)) return !1;
      const pF = FF,
        HF = jF,
        oF = Object.keys(pF);
      return oF.length === Object.keys(HF).length && oF.every((FF => Object.prototype.hasOwnProperty.call(HF, FF) && WF(pF[FF], HF[FF])))
    }
    pF.d(jF, {
      b: () => oF,
      d: () => HF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);