export const id = 133;
export const ids = [133, 192];
export const modules = {
  10937: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => wc
    });
    var KF = IF(1786),
      sF = IF(26),
      AF = IF(6026),
      uF = IF(83),
      iF = IF(1710);
    var bF = IF(2300),
      oF = IF(1775),
      rF = IF(1590),
      GF = IF(1393),
      kF = IF(10940),
      QF = IF(10942),
      YF = IF(10951),
      zF = IF(5910),
      BF = IF(727),
      JF = IF(1322),
      SF = IF(1390),
      VF = IF(34),
      tF = IF(1434),
      RF = IF(2029),
      pF = IF(120),
      fF = IF(810),
      MF = IF(2564),
      eF = IF(1576),
      DF = IF(1692),
      LF = IF(5220),
      CF = IF(5855),
      xF = IF(5624),
      aF = IF(5547),
      qF = IF(5045),
      PF = IF(3671),
      TF = IF(137),
      dF = IF(10959),
      XF = IF(144),
      yF = IF(435),
      lF = IF(759),
      HF = IF(5580),
      OF = IF(432),
      UF = IF(5080),
      hF = IF(2639),
      mF = IF(4970),
      nF = IF(1598),
      ZF = IF(1722),
      jF = IF(6703),
      NF = IF(1756),
      wF = IF(10970),
      EF = IF(4672),
      gF = IF(1490);

    function WF() {
      (0, uF.useEffect)((() => {
        EF.d.skipPlayWait()
      }), [])
    }

    function vF(FF) {
      let {
        onApply: cF,
        onSkip: IF
      } = FF;
      const {
        t: KF
      } = (0, GF.F)();
      return WF(), (0, gF.jsx)(nF.f, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, gF.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [KF("customTexturePack:downloadPrompt"), (0, gF.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: KF("customTexturePack:authorWarning")
          }), (0, gF.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: KF("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: cF
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: IF
        }
      })
    }

    function Fc(FF) {
      let {
        onRetry: cF,
        onSkip: IF
      } = FF;
      return WF(), (0, gF.jsx)(nF.f, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: cF
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: IF
        }
      })
    }
    async function cc(FF, cF) {
      let IF = !1;
      const KF = rF.NotificationProvider.showCustomPopup({
          body: cF => FF((() => {
            IF = !0, cF()
          }), cF),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        sF = () => {
          KF.tearDownNotification()
        };
      return null === cF || void 0 === cF || cF.addEventListener("abort", sF, {
        once: !0
      }), await KF.getResult(), null === cF || void 0 === cF || cF.removeEventListener("abort", sF), IF && !(null !== cF && void 0 !== cF && cF.aborted)
    }

    function Ic(FF) {
      return cc(((FF, cF) => (0, gF.jsx)(Fc, {
        onRetry: FF,
        onSkip: cF
      })), FF)
    }

    function Kc() {
      return cc(((FF, cF) => (0, gF.jsx)(vF, {
        onApply: FF,
        onSkip: cF
      })))
    }
    Kc.failed = (FF, cF) => (0, NF.g)(cF) ? Promise.resolve(!1) : Ic();
    let sc = {
      wanted: !1
    };
    let Ac = null;

    function uc(FF) {
      FF.setGamePackConfirm(Kc), Ac = FF
    }
    var ic = IF(2607),
      bc = IF(49),
      oc = IF(5051),
      rc = IF(6771);
    const Gc = 1e4;
    async function kc(FF, cF) {
      const IF = await (0, jF.d)(cF);
      if (IF) return {
        pack: IF,
        key: cF
      };
      const KF = await JF.userContextManager.getCurrentUserContext(),
        sF = (await NF.d.getGame(KF, FF, !0)).customTexturePackKey;
      if (!sF) return null;
      const AF = await (0, jF.d)(sF);
      if (!AF) throw new Error("The texture pack could not be found");
      return {
        pack: AF,
        key: sF
      }
    }

    function Qc(FF) {
      let {
        schematicId: cF,
        texturePackKey: IF,
        fetched: KF,
        onClose: sF
      } = FF;
      const [AF, iF] = (0, uF.useState)("prompt"), [bF, oF] = (0, uF.useState)(null), rF = (0, ic.c)();

      function GF() {
        sF()
      }
      return "prompt" === AF ? (0, gF.jsx)(vF, {
        onApply: async function() {
          iF("downloading");
          try {
            const FF = null !== KF && void 0 !== KF ? KF : await kc(cF, IF);
            if (!rF.current) return;
            if (!FF) return void sF();
            if ((0, UF.m)(FF.pack)) return void iF("refused");
            const AF = mF.b.toJson(),
              uF = mF.b.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (mF.b.setFromJson(FF.pack, "customGame"), await mF.b.saveTemporaryTexturePack(FF.key), rF.current) return void(0, RF.reloadBloxd)();
            mF.b.setFromJson(AF, uF), await (0, oc.l)(bc.e)
          } catch (FF) {
            oF(FF instanceof Error ? FF.message : String(FF)), iF("error")
          }
        },
        onSkip: GF
      }) : "downloading" === AF ? (0, gF.jsx)(nF.f, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, gF.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, gF.jsx)(ZF.b, {
            showFace: !0
          })
        })
      }) : "error" === AF ? (0, gF.jsx)(nF.f, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: bF,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: GF
        }
      }) : "refused" === AF ? (0, gF.jsx)(nF.f, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: GF
        }
      }) : null
    }
    async function Yc(FF, cF) {
      await mF.b.indexedDbValuesAreLoaded();
      const IF = await JF.userContextManager.getCurrentUserContext(),
        KF = (0, lF.q)(FF);
      let sF;
      try {
        sF = await (0, jF.f)(IF, KF)
      } catch (oF) {
        return console.error("Failed to get game", oF), void(null !== cF && void 0 !== cF && cF.aborted || (0, NF.g)(oF) || mF.b.isUsingCustomGameTexturePack(KF) || !await Ic(cF) || await Yc(FF, cF))
      }
      if (null !== cF && void 0 !== cF && cF.aborted) return;
      const AF = sF.customTexturePackKey;
      if (!AF) return void(mF.b.isUsingTemporaryTexturePack() && ((0, RF.reloadBloxd)(), await new Promise((() => {}))));
      if (mF.b.isUsingTemporaryTexturePack() && mF.b.getTemporaryTexturePackSource() === AF) return;
      let uF;
      if (!mF.b.isUsingTemporaryTexturePack() && mF.b.getId() === hF.o.CUSTOM) {
        let FF, IF;
        try {
          FF = await Promise.race([kc(KF, AF), new Promise((FF => {
            IF = window.setTimeout(FF, Gc)
          }))])
        } catch (oF) {
          console.error("Failed to fetch the game's texture pack to compare", oF)
        } finally {
          window.clearTimeout(IF)
        }
        if (null !== cF && void 0 !== cF && cF.aborted || null === FF) return;
        if (void 0 !== FF && !(0, UF.m)(FF.pack) && (0, rc.d)(FF.pack, mF.b.toJson())) return void mF.b.noteOwnPackIsGamePack(FF.key);
        uF = FF
      }
      const iF = rF.NotificationProvider.showCustomPopup({
          body: FF => (0, gF.jsx)(Qc, {
            schematicId: KF,
            texturePackKey: AF,
            fetched: uF,
            onClose: FF
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        bF = () => {
          iF.tearDownNotification()
        };
      null === cF || void 0 === cF || cF.addEventListener("abort", bF, {
        once: !0
      }), await iF.getResult(), null === cF || void 0 === cF || cF.removeEventListener("abort", bF)
    }
    var zc = IF(4049),
      Bc = IF(5569),
      Jc = IF(5532),
      Sc = IF(2096),
      Vc = IF(10973),
      tc = IF(2065),
      Rc = IF(10975),
      pc = IF(2618),
      fc = IF(10979),
      Mc = IF(5278);
    class ec extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Dc = IF(6098),
      Lc = IF(10986),
      Cc = IF(1509),
      xc = IF(2025),
      ac = IF(1032),
      qc = IF(10990),
      Pc = IF(1186),
      Tc = IF(1752),
      dc = IF(1203),
      Xc = IF(2678),
      yc = IF(934);

    function lc() {
      !(0, yc.d)("portrait_fov_v1") && (0, dc.h)() && ((0, yc.i)("portrait_fov_v1"), (0, Xc.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, Tc.flushClientAnalyticsEvents)())
    }
    var Hc = IF(1180);

    function Oc(FF, cF, IF) {
      let KF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dF.g)();
      const sF = (0, dF.e)((0, TF.d)(FF, cF), KF);
      return void 0 === IF ? sF : (0, TF.q)(sF, IF)
    }

    function Uc() {
      const FF = sF.c.get("clientEscMenuOptions");
      bF.gameBridge.send("setLookSensitivity", sF.c.get("isTouchScreen") ? (0, Pc.B)(FF) : FF.mouseSensitivity)
    }
    const hc = 45e3;

    function mc(FF) {
      return zF.e.setupDiscordLobby(FF, "classic").then((() => ({
        next: "matchmake",
        discordContext: FF
      }))).catch((FF => (console.error("Failed to setup discord lobby", FF), {
        next: "back"
      })))
    }

    function nc(FF) {
      switch (FF.next) {
        case "joinWithContext":
          return mc(FF.discordContext);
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

    function Zc(FF) {
      if (null === FF || void 0 === FF || !FF.isError()) return !1;
      const cF = FF.asError();
      return cF.code === BF.j.REQUEST_TO_MATCHMAKING && !(0, xc.e)(cF.debugResult.error)
    }

    function jc(FF) {
      return !0 === (null === FF || void 0 === FF ? void 0 : FF.isError()) && !0 === FF.asError().debugResult.serverWaitEnded
    }
    async function Nc(FF, cF, IF, KF) {
      const uF = (0, Dc.J)(cF);
      async function iF(FF, cF, IF, iF) {
        if (iF.aborted) return null;
        null === sF.c.get("gameEntrySource") && (0, sF.j)("directPlayUrl"), ac.D && (0, wF.loadWasmPlay)().catch((() => {})), sF.c.set({
          gameState: "findingLobby"
        }), VF.k.YG("loadingScreenState", "loadingPage:findingLobby");
        const oF = await JF.userContextManager.getCurrentUserContext();
        oF.playerHasRank("admin") || bF.gameBridge.send("setRequestedReview", null), bF.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: cF,
          discordContext: FF instanceof yF.d ? FF.getSerialisableParams() : null
        });
        const rF = EF.d.playInputAt();
        (0, Sc.i)(null !== rF && void 0 !== rF ? rF : performance.now()), KF.fromTap = null !== rF, KF.mark("phase_join_started");
        const GF = await async function(FF, cF, IF, KF, sF, uF, iF) {
          try {
            await (0, Hc.i)(AF.reqLibsLoadedPromise, hc, "Required libraries timed out")
          } catch (bF) {
            const FF = bF instanceof Hc.e ? `Required libraries still loading after ${hc/1e3} s: ${(0,AF.requiredLibsPending)().join(", ")}` : bF.toString();
            return tF.b.errorWithCode(FF, BF.j.LOAD_REQUIRED_LIBS, {
              error: bF,
              severity: "medium"
            })
          }
          return VF.k.YG("matchmakeAndPlayStepCompleted", {
            step: BF.j.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), iF.mark("phase_libs"), (0, AF.matchmakeAndPlayMaybeUnloaded)(FF, cF, IF, KF, sF, uF, iF)
        }(FF, cF, IF, oF, iF, uF, KF), kF = GF.isError() ? GF.asError() : null;
        if (iF.aborted) return kF && (0, Rc.e)(GF), bF.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== kF && void 0 !== kF && kF.debugResult.NF) return console.log("Join cancelled:", kF.message), null;
        if (kF) return GF;
        const {
          gameNameWithVariation: QF,
          lobbyName: YF
        } = GF.getValue();
        return Uc(), (0, Cc.U)().setGameViewShown(!0), oF.recordJoin(QF, YF), (0, HF.f)(QF), (0, eF.L)(), GF
      }
      return uF && (0, sF.j)("updateRejoin"), (0, pc.q)((async sF => {
        KF.mark("phase_prepared");
        const AF = SF.j.waitOnCheckFromPlay();
        try {
          var oF;
          let KF = FF,
            AF = await iF(KF, cF, IF, sF);
          for (let FF = 0; uF && FF < Dc.i; FF++) {
            if (jc(AF)) {
              if ("string" !== typeof KF || !(0, OF.J)(KF)) break;
              FF = Dc.i - 1, (0, Lc.q)(sF)
            }
            if (!Zc(AF) || !await (0, Dc.M)((0, Dc.p)(FF), sF)) break;
            KF = (0, Dc.t)(KF, FF + 1, "string" === typeof KF && (0, OF.J)(KF)), AF = await iF(KF, cF, IF, sF)
          }
          return null !== (oF = AF) && void 0 !== oF && oF.isError() && (0, Rc.e)(AF), AF
        } catch (rF) {
          if ((0, tc.reportClientError)("matchmake_failed", rF, "unexpected"), bF.gameBridge.send("leaveGame", {
              reloadPath: sF.aborted ? null : "/"
            }), sF.aborted) return null;
          throw rF
        } finally {
          AF()
        }
      }), (async FF => {
        var IF;
        if (uF) return;
        const KF = (0, eF.G)();
        null !== KF && (await KF, FF.aborted) || (null !== (IF = XF.d[cF]) && void 0 !== IF && IF.playAdBeforeMatchmaking ? (EF.d.skipPlayWait(), await new Promise((FF => {
          (0, eF.$)((() => {
            FF(!0)
          }), "video_start")
        }))) : (0, eF.$)((() => {}), "video_start"))
      }))
    }

    function wc() {
      const {
        t: FF
      } = (0, GF.F)(), cF = (0, oF.useNavigatePreserveSearch)(), IF = (0, KF.w)(), zF = (0, KF.E)(), SF = (0, uF.useRef)({
        t: FF,
        navigate: cF
      });
      SF.current = {
        t: FF,
        navigate: cF
      };
      const TF = (0, uF.useRef)("");
      TF.current = IF.pathname + IF.search;
      const {
        gameState: yF,
        clientEscMenuOptions: HF
      } = (0, sF.n)(["gameState", "clientEscMenuOptions"]), UF = (0, uF.useRef)(null), hF = (0, uF.useRef)(!1), mF = (0, uF.useRef)(!1), [nF, ZF] = (0, uF.useState)(0);
      var jF;
      (0, iF.e)(Cc.e, (() => {
        mF.current = !0, ZF((FF => FF + 1))
      })), (0, uF.useEffect)((() => () => {
        VF.k.YG("leftPlayPage")
      }), []), (0, pc.t)(), (0, pc.x)(), jF = ac.D, (0, uF.useEffect)((() => {
        if (!jF) return;
        let FF = !0;
        return (0, wF.loadWasmPlay)().then((cF => {
          FF && uc(cF)
        })).catch((() => {})), () => {
          var cF;
          FF = !1, sc.wanted = !1, null === (cF = Ac) || void 0 === cF || cF.setGamePackConfirm(null), Ac = null
        }
      }), [jF]), (0, uF.useEffect)((() => {
        var FF, cF, KF, uF;
        (0, AF.needGameClientNow)();
        const iF = mF.current;
        mF.current = !1;
        const {
          t: GF,
          navigate: DF
        } = SF.current, LF = (0, zc.m)(zF, IF.search);
        if (zF.lobbyName && !new URLSearchParams(IF.search).has("lobby")) return void DF(Oc(LF.gameNameWithVariation, LF.lobbyName, LF.review), {
          replace: !0
        });
        let yF = Promise.resolve({
          next: "matchmake"
        });
        const HF = new AbortController,
          nF = (0, zc.e)(IF.pathname, LF.lobbyName, sF.c.get("discordContext"));
        if (IF.pathname === zc.d) {
          if (null === nF) return void DF("/")
        } else if (!LF.gameNameWithVariation || !(0, OF.F)(LF.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${LF.gameNameWithVariation}`), void DF(-1);
        const ZF = UF.current;
        if (!iF && null !== ZF && LF.gameNameWithVariation === ZF.gameNameWithVariation && LF.lobbyName === ZF.lobbyName) return;
        if (bF.gameBridge.latest("connectedGame").replay) return void(0, pc.m)(null);
        if ("releaseCountdown" === (null === (FF = (0, PF.j)(LF.gameNameWithVariation)) || void 0 === FF ? void 0 : FF.type)) return console.error(`Game hasn't been released yet: ${LF.gameNameWithVariation}`), void DF(-1);
        null !== nF ? yF = mc(nF) : (0, fF.isDiscordClient)() && (0, zc.h)(LF.lobbyName) && (yF = (0, zc.k)(LF.lobbyName, {
          getActivitySdk: () => eF.j.discordActivity(),
          getUserContext: () => JF.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Bc.c
        }).then(nc, (() => ({
          next: "matchmake"
        }))));
        const jF = hF.current;
        hF.current = !1, (0, eF.J)(), bF.gameBridge.send("setRequestedReview", null !== (cF = LF.review) && void 0 !== cF ? cF : null), sF.c.set({
          gameState: "loadingScreen"
        });
        const NF = function() {
            sc.wanted = !1;
            const FF = {
              wanted: !0
            };
            return sc = FF, () => FF.wanted
          }(),
          WF = new Vc.c,
          vF = LF.gameNameWithVariation,
          Fc = void 0 !== vF && (0, lF.l)(vF);
        let cc = Promise.resolve();
        if (vF && (ac.D || Fc)) {
          const FF = (ac.D ? Promise.all([(0, wF.loadWasmPlay)(), JF.userContextManager.getCurrentUserContext()]).then((FF => {
            let [cF, IF] = FF;
            if (WF.mark("phase_pack_begin"), NF()) return uc(cF), cF.packForGame(vF, IF, NF)
          })) : Yc(vF, HF.signal)).catch((FF => {
            console.error("Failed to check for custom texture pack", FF)
          })).then((() => {
            WF.mark("phase_pack")
          }));
          cc = FF;
          const cF = ac.D && !Fc ? (0, wF.loadWasmPlay)().catch((() => {})) : FF,
            IF = yF;
          yF = cF.then((() => IF))
        }
        ac.D && (0, qc.d)(cc);
        const Ic = {
          wasm: ac.D,
          game: LF.gameNameWithVariation,
          custom: Fc,
          lobbyName: null !== (KF = LF.lobbyName) && void 0 !== KF ? KF : null,
          direct: null !== LF.directJoinVmUrl && void 0 !== LF.directJoinVmUrl,
          discord: null !== nF || (0, zc.h)(LF.lobbyName),
          adBeforeMatchmaking: void 0 !== vF && !0 === (null === (uF = XF.d[vF]) || void 0 === uF ? void 0 : uF.playAdBeforeMatchmaking),
          afterAnother: null !== UF.current || (0, pc.e)()
        };
        (0, fc.l)(null), (0, Mc.e)();
        const Kc = !(Ac = Ic).wasm || void 0 === Ac.game || Ac.custom || Ac.direct || Ac.discord || Ac.adBeforeMatchmaking || Ac.afterAnother ? null : () => {
          (0, Sc.h)(function() {
            var FF;
            return null !== (FF = EF.d.playInputAt()) && void 0 !== FF ? FF : performance.now()
          }()),
          function(FF, cF, IF, KF) {
            const sF = (0, fc.h)();
            AF.matchmakingLibrariesPromise.then((FF => {
              var IF;
              null === (IF = FF.loadGameAheadOfCode) || void 0 === IF || IF.call(FF, cF, KF)
            })).catch((() => {})), (0, fc.l)({
              key: (0, fc.f)(FF, cF),
              settled: Promise.all([AF.matchmakingLibrariesPromise, JF.userContextManager.getCurrentUserContext()]).then((KF => {
                let [AF, uF] = KF;
                if ((0, fc.h)() !== sF) throw new ec;
                if (void 0 === AF.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return IF.mark("phase_ahead_sent"), AF.matchmakeForAhead(FF, cF, uF).then((FF => (IF.mark("phase_ahead_answered", FF.at), FF)))
              })).catch((FF => ({
                result: FF instanceof ec ? tF.b.errorWithCode(FF.message, BF.j.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  NF: !0
                }) : tF.b.errorWithCode(String(FF), BF.j.REQUEST_TO_MATCHMAKING, {
                  error: FF,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(Ic.lobbyName, Ic.game, WF, Gc)
        };
        var Ac;
        const ic = null !== UF.current;
        UF.current = null, (0, pc.m)(null);
        const bc = () => {
          jF || bF.gameBridge.latest("connectedGame").review ? (0, oF.navigateToHomePage)() : (hF.current = ic, DF(-1))
        };
        let oc = !1;
        const rc = IF.pathname + IF.search,
          Gc = () => !oc && TF.current === rc;
        return (0, fc.e)(yF, Kc, (FF => {
          let {
            next: cF,
            discordContext: IF
          } = FF;
          Gc() && (WF.mark("phase_gate"), "matchmake" === cF ? Nc(null !== IF && void 0 !== IF ? IF : LF.lobbyName, IF ? "classic" : LF.gameNameWithVariation, LF.directJoinVmUrl, WF).then((FF => {
            if (null !== FF && Gc())
              if (FF.isError()) {
                var cF, IF;
                const KF = FF.asError(),
                  AF = null !== (cF = KF.debugResult.severity) && void 0 !== cF ? cF : "high";
                if (VF.k.YG("joinFailed", {
                    step: null !== (IF = KF.code) && void 0 !== IF ? IF : null,
                    severity: AF
                  }), (0, xc.e)(KF.debugResult.error)) return void xc.i.reload();
                if (KF.code === BF.j.SHADER_PACK) return void(0, Jc.e)(KF.message, DF);
                const uF = sF.c.get("gameEntrySource"),
                  iF = (0, dF.g)(),
                  oF = KF.code === BF.j.INITIALISE_WEBGL ? (0, xF.b)() : null,
                  {
                    error: zF
                  } = KF.debugResult;
                let JF;
                if ((0, YF.d)(GF, KF)) JF = Promise.resolve(!1);
                else if (null !== oF) JF = (0, xF.l)(oF);
                else if (zF instanceof qF.n) JF = (0, aF.g)(zF);
                else {
                  let FF;
                  switch (AF) {
                    case "low":
                      FF = "face-diagonal-mouth";
                      break;
                    case "medium":
                      FF = "face-worried";
                      break;
                    case "high":
                      FF = "face-dizzy"
                  }
                  const cF = zF instanceof Hc.e;
                  let IF = (0, kF.d)(KF.message);
                  cF ? IF = GF("general:gameFilesStalled") : KF.debugResult.gameServerUnreachable ? IF = GF((0, pF.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, QF.h)(KF.debugResult.joinFailure) && (IF = GF((0, QF.j)()));
                  JF = rF.NotificationProvider.showPromptPopup({
                    icon: FF,
                    title: BF.D[KF.code],
                    subtitle: (0, gF.jsxs)(gF.Fragment, {
                      children: [IF, zF instanceof Error && !cF && (0, gF.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, gF.jsx)(CF.d, {
                          errorString: zF.stack
                        })
                      })]
                    }),
                    confirmText: GF("general:tryAgain"),
                    cancelText: GF("general:cancel")
                  }).getResult().then((FF => !0 === FF))
                }
                JF.then((FF => {
                  if (FF) {
                    (0, sF.j)(uF);
                    const FF = Oc(LF.gameNameWithVariation, LF.lobbyName, LF.review, iF);
                    "low" === AF ? DF(FF) : (0, RF.reloadBloxd)(FF)
                  }
                })), bF.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), bc()
              } else {
                const {
                  gameNameWithVariation: cF,
                  lobbyName: IF
                } = FF.getValue();
                UF.current = {
                  gameNameWithVariation: cF,
                  lobbyName: IF
                };
                const KF = Oc(cF, IF, LF.review);
                DF(KF, {
                  replace: !0
                })
              }
          })).catch((FF => {
            if (!Gc()) return;
            VF.k.YG("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const cF = (0, dF.g)();
            rF.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, gF.jsxs)(gF.Fragment, {
                children: [GF("homePage:pleaseCopyError"), (0, gF.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, gF.jsx)(CF.d, {
                    errorString: FF.stack
                  })
                })]
              }),
              confirmText: GF("general:tryAgain"),
              cancelText: GF("general:cancel")
            }).getResult().then((FF => {
              !0 === FF && (0, RF.reloadBloxd)(Oc(LF.gameNameWithVariation, LF.lobbyName, LF.review, cF))
            })), bc()
          })) : "discordLogin" === cF ? ((0, MF.d)(), (0, oF.navigateToHomePage)()) : DF(-1))
        }), Gc), () => {
          oc = !0, HF.abort()
        }
      }), [zF, IF.search, IF.pathname, nF]), (0, uF.useEffect)((() => {
        const FF = "inGame" === yF && (0, LF.p)();
        HF.disableFullscreen && (0, DF.i)() ? (0, DF.m)() : HF.disableFullscreen || !(0, DF.l)() || FF || (0, DF.r)({
          automatic: !0
        })
      }), [yF, HF]), (0, uF.useEffect)((() => {
        "inGame" === yF && Uc()
      }), [yF, HF]), (0, uF.useEffect)((() => {
        if ("inGame" !== yF) return;
        const FF = (0, Pc.D)(Uc),
          cF = ((0, Pc.v)() && lc(), (0, Pc.D)((FF => {
            FF && lc()
          })));
        return () => {
          FF(), cF()
        }
      }), [yF]), (0, uF.useEffect)((() => {
        "inGame" !== yF && sF.c.set({
          openInGameMenuName: null
        })
      }), [yF]);
      const NF = function(FF) {
        const cF = (0, sF.h)(FF),
          [IF, KF] = (0, uF.useState)(0),
          [AF, bF] = (0, uF.useState)(!1);
        (0, iF.e)("gameJoined", (() => {
          (0, sF.h)(sF.c.get("gameState")) && (KF((FF => FF + 1)), bF(!0))
        })), (0, uF.useEffect)((() => {
          cF || bF(!1)
        }), [cF]);
        const oF = "inGame" === FF;
        return {
          mounted: oF || cF && AF,
          shown: oF,
          key: IF
        }
      }(yF);
      return (0, gF.jsx)(gF.Fragment, {
        children: NF.mounted && (0, gF.jsx)(AF.InGameUi, {
          shown: NF.shown
        }, NF.key)
      })
    }
  },
  6703: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => uF,
      f: () => AF
    });
    var KF = IF(1400),
      sF = IF(1756);
    async function AF(FF, cF) {
      try {
        return await sF.d.getGame(FF, cF, !0)
      } catch (IF) {
        if ((0, sF.g)(IF)) throw IF;
        return console.error("Failed to get game, asking again", IF), await sF.d.getGame(FF, cF, !0)
      }
    }
    async function uF(FF) {
      const cF = await fetch(`${KF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === cF.status || 403 === cF.status) return null;
      if (!cF.ok) throw new Error(`Failed to download the texture pack (${cF.status})`);
      return await cF.json()
    }
  },
  10951: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => BF,
      e: () => JF
    });
    var KF = IF(727),
      sF = IF(879),
      AF = IF(759),
      uF = IF(1277),
      iF = IF(432),
      bF = IF(2300),
      oF = IF(3671),
      rF = IF(1756),
      GF = IF(1590),
      kF = IF(1322),
      QF = IF(10942),
      YF = IF(1775),
      zF = IF(1800);

    function BF(FF, cF) {
      const IF = !0 === cF.debugResult.gameRefused,
        AF = IF || cF.code === KF.j.REQUEST_TO_MATCHMAKING ? (0, QF.k)(cF.message) : null;
      if (null !== AF) return RF(FF, FF((0, QF.r)(AF)), FF(QF.o[AF])), !0;
      if (IF) return async function(FF) {
        const {
          gameNameWithVariation: cF,
          lobbyName: IF,
          shownLobbyName: KF
        } = bF.gameBridge.latest("connectedGame"), sF = "classic" === cF && (0, iF.D)(IF) ? KF : await (0, oF.i)(FF, cF, IF);
        return "" !== sF ? FF("general:cantJoinGame", {
          game: sF
        }) : FF("general:cantJoinThisGame")
      }(FF).then((IF => {
        RF(FF, IF, cF.message)
      })), !0;
      const {
        joinFailure: uF
      } = cF.debugResult, rF = "refused" === (null === uF || void 0 === uF ? void 0 : uF.at) ? uF.code : null;
      return rF === sF.c.reviewLobbyEmpty.code ? (RF(FF, FF("general:cantJoinThisGame"), sF.c.reviewLobbyEmpty.text), !0) : rF === sF.c.schematicNotPublished.code ? (async function(FF, cF) {
        const IF = SF(),
          KF = await tF(IF);
        if (null === KF || KF.gamePublished || !await async function(FF) {
            const cF = await kF.userContextManager.getCurrentUserContext();
            return !cF.playerHasRank("developer") || cF.getPlayerName() === FF.owner.name
          }(KF)) return void RF(FF, FF("general:cantJoinThisGame"), cF);
        await VF(FF, "rocket-launch", FF("studio:gameNotPublishedTitle", {
          game: KF.name
        }), FF("studio:publishInStudio"), IF)
      }(FF, cF.message), !0) : (rF === sF.c.schematicBanned.code || rF === sF.c.customGameTakenDown.code) && (tF(SF()).then((cF => {
        JF(FF, cF)
      })), !0)
    }

    function JF(FF, cF) {
      !0 !== (null === cF || void 0 === cF ? void 0 : cF.takenDown) ? RF(FF, FF("general:cantJoinThisGame"), sF.c.customGameTakenDown.text) : VF(FF, "lock", FF("studio:gameTakenDownTitle", {
        game: cF.name
      }), FF("studio:viewInStudio"), cF.schematicId)
    }

    function SF() {
      return (0, AF.q)(bF.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function VF(FF, cF, IF, KF, sF) {
      !0 === await GF.NotificationProvider.showPromptPopup({
        icon: cF,
        title: IF,
        confirmText: KF,
        cancelText: FF("general:cancel")
      }).getResult() && (0, YF.navigatePreserveSearch)((0, zF.t)((0, uF.e)(sF), "manage"))
    }
    async function tF(FF) {
      try {
        return await rF.d.getGame(await kF.userContextManager.getCurrentUserContext(), FF, !0)
      } catch (cF) {
        return (0, rF.g)(cF) || console.error(`Failed to get game ${FF}`, cF), null
      }
    }

    function RF(FF, cF, IF) {
      GF.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: cF,
        subtitle: IF,
        confirmText: FF("general:ok"),
        cancelText: ""
      })
    }
  },
  10973: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      f: () => uF
    });
    var KF = IF(867);
    class sF {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(FF) || this.marks.set(FF, cF)
      }
      marked() {
        return KF.J.flatMap((FF => {
          var cF;
          const IF = null !== (cF = this.marks.get(FF)) && void 0 !== cF ? cF : AF.marks.get(FF);
          return void 0 === IF ? [] : [
            [FF, IF]
          ]
        }))
      }
    }
    const AF = new sF;

    function uF(FF) {
      AF.mark(FF)
    }
  },
  10959: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => zF,
      e: () => YF,
      g: () => QF,
      k: () => kF
    });
    const KF = {
      reason: "matchNotKept"
    };
    const sF = "replays/m/",
      AF = "A-Za-z0-9_",
      uF = new RegExp(`^${sF.replace(/\//g,"\\/")}\\d{8}\\/[${AF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var iF = IF(727),
      bF = IF(1756),
      oF = IF(128),
      rF = IF(1322),
      GF = IF(10967);

    function kF() {
      const FF = oF.currentUrl.getSearchParam(oF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (oF.currentUrl.removeSearchParam(oF.MATCH_REPLAY_PARAM), function(FF) {
        return "string" === typeof FF && uF.test(FF)
      }(FF) ? FF : null)
    }

    function QF() {
      return oF.currentUrl.getSearchParam(oF.MATCH_REPLAY_PARAM)
    }

    function YF(FF) {
      let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : QF();
      if (null === cF) return FF;
      const IF = new URL(FF, window.location.origin);
      return IF.searchParams.set(oF.MATCH_REPLAY_PARAM, cF), IF.pathname + IF.search + IF.hash
    }
    async function zF(FF) {
      (0, GF.j)(GF.b.matchDownloading);
      try {
        return {
          bytes: await bF.d.getMatchReplay(await rF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1)
          }
        }
      } catch (IF) {
        const FF = IF instanceof iF.d && 435 === IF.httpCode && ("object" === typeof(cF = IF.responseBody) && null !== cF && cF.reason === KF.reason) ? GF.b.matchNotKept : GF.b.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: IF
        })
      } finally {
        (0, GF.f)(GF.b.matchDownloading)
      }
      var cF
    }
  },
  10967: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => uF,
      f: () => oF,
      j: () => rF,
      k: () => bF
    });
    var KF = IF(34);
    const sF = 1500,
      AF = 1e3,
      uF = {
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
      iF = new Set(Object.values(uF).filter((FF => "Error" === FF.type)).map((FF => FF.text)));

    function bF(FF) {
      return FF instanceof Error && iF.has(FF.message) ? FF.message : void 0
    }

    function oF(FF) {
      KF.k.YG("hideBottomMessage", FF.text)
    }

    function rF(FF) {
      var cF;
      const IF = null !== (cF = FF.timeoutMs) && void 0 !== cF ? cF : "Error" === FF.type ? sF : AF;
      KF.k.YG("showBottomMessage", {
        message: FF.text,
        timeoutLength: IF,
        type: FF.type
      })
    }
  },
  10990: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => AF,
      d: () => sF
    });
    let KF = Promise.resolve();

    function sF(FF) {
      KF = FF
    }

    function AF() {
      return KF
    }
  },
  10979: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => oF,
      f: () => AF,
      h: () => iF,
      l: () => uF,
      o: () => bF
    });
    let KF = null,
      sF = 0;

    function AF(FF, cF) {
      return `${cF}\n${null!==FF&&void 0!==FF?FF:""}`
    }

    function uF(FF) {
      null === FF && sF++, KF = FF
    }

    function iF() {
      return sF
    }

    function bF(FF) {
      const cF = KF;
      return KF = null, null !== cF && cF.key === FF ? cF.settled : null
    }

    function oF(FF, cF, IF, KF) {
      let sF = !1;
      const AF = () => {
        null !== cF && !sF && KF() && (sF = !0, cF())
      };
      null !== cF && setTimeout(AF, 0), FF.then((FF => {
        AF(), IF(FF)
      }))
    }
  },
  10970: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      importClientLoad: () => GF,
      loadWasmPlay: () => YF,
      loadWasmPlayAhead: () => zF,
      loadWasmPreviews: () => BF
    });
    var KF = IF(4970),
      sF = IF(3404),
      AF = IF(2623),
      uF = IF(6006),
      iF = IF(5310),
      bF = IF(6034),
      oF = IF(10973);
    let rF = null;

    function GF() {
      return Promise.all([IF.e(99), IF.e(116), IF.e(142), IF.e(266), IF.e(160), IF.e(159), IF.e(271), IF.e(78)]).then((() => IF(44113)))
    }

    function kF() {
      return Promise.all([IF.e(95), IF.e(99), IF.e(116), IF.e(142), IF.e(266), IF.e(160), IF.e(159), IF.e(241), IF.e(188), IF.e(268), IF.e(114), IF.e(255), IF.e(271), IF.e(83)]).then((() => IF(44134)))
    }

    function QF() {
      Promise.all([IF.e(92), IF.e(96), IF.e(93), IF.e(97), IF.e(94), IF.e(95), IF.e(116), IF.e(113), IF.e(333), IF.e(334), IF.e(226), IF.e(306), IF.e(255), IF.e(60)]).then((() => IF(44248))).catch((() => {}))
    }

    function YF() {
      return uF.e.cancelDownloadForJoin(), (0, iF.e)(), (0, sF.f)(), (0, bF.d)(), (0, AF.g)(), QF(), GF().then((FF => {
        let {
          startJoinLoad: cF
        } = FF;
        cF()
      }), (() => {})), rF ??= kF().then((FF => ((0, oF.f)("phase_chunk"), FF.startWasmPlay(), (0, oF.f)("phase_start"), FF.followPageUiPack((FF => {
        KF.b.showGamePack(FF)
      })), FF)), (FF => {
        throw rF = null, FF
      })), rF
    }

    function zF() {
      return QF(), IF.e(135).then((() => IF(44289))).catch((() => {})), kF().then((() => {
        (0, oF.f)("phase_chunk")
      }))
    }

    function BF() {
      return kF().then((FF => {
        FF.startWasmPreviews(), FF.prefetchWasmPreviews()
      }))
    }
  },
  10975: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      e: () => rF
    });
    var KF = IF(727),
      sF = IF(2065),
      AF = IF(5045),
      uF = IF(5538),
      iF = IF(2025);
    const bF = new WeakSet;

    function oF(FF) {
      return !0 !== FF.NF && !(0, iF.e)(FF.error)
    }

    function rF(FF) {
      const cF = FF.asError(),
        {
          debugResult: IF
        } = cF;
      if (bF.has(IF) || !oF(IF)) return;
      bF.add(IF), console.log("Failed to join lobby:", cF.message);
      const iF = "timedOut" === IF.gameServerUnreachable;
      (0, sF.reportClientError)("matchmake_failed", cF.message, iF ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : KF.j[cF.code]);
      const {
        error: rF
      } = IF;
      if (rF instanceof AF.n && "default" !== rF.packSource) {
        const FF = (0, uF.g)("js", "game" === rF.packSource ? "game" : "page", (0, uF.i)(rF));
        (0, sF.reportClientError)("texture_pack", rF, FF)
      }
    }
  },
  10942: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      h: () => bF,
      i: () => uF,
      j: () => rF,
      k: () => GF,
      o: () => QF,
      r: () => kF
    });
    var KF = IF(879),
      sF = IF(5949);

    function AF(FF) {
      return uF(FF) === KF.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function uF(FF) {
      return "object" === typeof FF && null !== FF ? FF.code : void 0
    }
    const iF = new Set([KF.c.failedConnectionArgs.code, KF.c.failedConnectionArgs2.code, KF.c.failedConnectionArgs4.code, KF.c.failedConnectionArgs5.code]);

    function bF(FF) {
      return "refused" === (null === FF || void 0 === FF ? void 0 : FF.at) && iF.has(FF.code)
    }
    let oF = 0;

    function rF() {
      return oF++, 1 === oF ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function GF(FF) {
      var cF;
      return null !== (cF = Object.keys(sF.c).find((cF => sF.c[cF] === FF))) && void 0 !== cF ? cF : null
    }

    function kF(FF) {
      return "notWhitelisted" === FF ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const QF = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10940: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => oF,
      d: () => bF
    });
    var KF = IF(450);

    function sF(FF) {
      if (!FF.startsWith("{")) return FF;
      let cF;
      try {
        cF = JSON.parse(FF)
      } catch {
        return FF
      }
      return function(FF) {
        if (null === (0, KF.cf)(FF)) return !1;
        const {
          params: cF
        } = FF;
        return void 0 === cF || "object" === typeof cF && null !== cF && Object.values(cF).every((FF => "string" === typeof FF))
      }(cF) ? cF : FF
    }
    var AF = IF(1393),
      uF = IF(1442);

    function iF(FF) {
      return (0, AF.x)(uF.h.get().getCurrentLanguageCode(), FF.translationKey, FF.params)
    }

    function bF(FF) {
      const cF = sF(FF);
      return "string" === typeof cF ? cF : iF(cF)
    }

    function oF(FF) {
      const cF = sF(FF);
      return "string" === typeof cF ? cF : iF({
        translationKey: "moderation:kicked",
        params: {
          reason: iF(cF)
        }
      })
    }
  },
  10986: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => kF,
      i: () => bF,
      m: () => oF,
      q: () => GF,
      u: () => QF
    });
    var KF = IF(727),
      sF = IF(1434),
      AF = IF(2063);
    const uF = 5e3;

    function iF(FF) {
      return FF.code !== KF.j.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.NF ? null : void 0 !== FF.debugResult.error ? (0, AF.b)(FF.debugResult.error) ? "unreachable" : null : FF.message === KF.k ? "noServer" : null
    }

    function bF(FF, cF) {
      return sF.b.errorWithCode(FF, KF.j.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== cF && Number.isFinite(cF) ? {
          retryAfterMs: cF
        } : {}
      })
    }

    function oF(FF) {
      return sF.b.errorWithCode(String(FF), KF.j.REQUEST_TO_MATCHMAKING, {
        error: FF,
        severity: "medium"
      })
    }
    const rF = new WeakSet;

    function GF(FF) {
      rF.add(FF)
    }
    class kF {
      constructor(FF, cF) {
        this.joinSignal = FF, this.onWaiting = cF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, rF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const IF = function(FF, cF) {
            let IF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const KF = Math.min(Math.max(FF * 2 ** cF, 2e3), 15e3);
            return Math.round(KF * (.75 + .5 * IF()))
          }(FF, null === cF ? this.restartWaits : this.transientWaits),
          KF = performance.now();
        let sF;
        return null === cF ? (this.deadline ??= KF + 18e4, sF = this.deadline) : (this.transientDeadline ??= cF + 6e4, sF = this.transientDeadline), KF + IF > sF ? "over" : (null === cF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(FF, cF) {
            if (cF.aborted) return Promise.resolve(!1);
            return new Promise((IF => {
              const KF = () => {
                  clearTimeout(sF), IF(!1)
                },
                sF = setTimeout((() => {
                  cF.removeEventListener("abort", KF), IF(!0)
                }), FF);
              cF.addEventListener("abort", KF, {
                once: !0
              })
            }))
          }(IF, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function QF(FF, cF, IF) {
      let KF = FF,
        AF = !1;
      for (;;) {
        var bF;
        if (!KF.result.isError()) return IF.placed(), KF;
        const FF = KF.result.asError(),
          {
            retryAfterMs: oF,
            ...rF
          } = FF.debugResult,
          GF = void 0 === oF ? iF(FF) : null;
        if (void 0 === oF && null === GF) return KF;
        const kF = await IF.waitToAskAgain(null !== oF && void 0 !== oF ? oF : uF, null === GF ? null : null !== (bF = KF.askedAt) && void 0 !== bF ? bF : KF.at);
        if ("left" === kF) return null;
        if ("over" === kF) {
          if (null !== GF && !AF) return KF;
          return {
            result: sF.b.errorWithCode(FF.message, FF.code, {
              ...rF,
              serverWaitEnded: !0
            }),
            at: KF.at,
            askedAt: KF.askedAt
          }
        }
        AF ||= null !== GF, KF = await cF("unreachable" === GF)
      }
    }
  },
  6771: (FF, cF, IF) => {
    function KF(FF, cF) {
      return uF(FF, cF)
    }

    function sF(FF, cF) {
      return uF(AF(FF), AF(cF))
    }

    function AF(FF) {
      var cF, IF, KF, sF, AF;
      return {
        textureOverrides: null !== (cF = FF.textureOverrides) && void 0 !== cF ? cF : {},
        modelOverrides: null !== (IF = FF.modelOverrides) && void 0 !== IF ? IF : {},
        skyBoxes: null !== (KF = FF.skyBoxes) && void 0 !== KF ? KF : {},
        customCss: null !== (sF = FF.customCss) && void 0 !== sF ? sF : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AF = FF.animations) && void 0 !== AF ? AF : {}
      }
    }

    function uF(FF, cF) {
      if (FF === cF) return !0;
      if ("object" !== typeof FF || "object" !== typeof cF || null === FF || null === cF || Array.isArray(FF) !== Array.isArray(cF)) return !1;
      const IF = FF,
        KF = cF,
        sF = Object.keys(IF);
      return sF.length === Object.keys(KF).length && sF.every((FF => Object.prototype.hasOwnProperty.call(KF, FF) && uF(IF[FF], KF[FF])))
    }
    IF.d(cF, {
      d: () => sF,
      h: () => KF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);