export const id = 138;
export const ids = [138, 197];
export const modules = {
  11297: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => tJ
    });
    var AP = RP(1871),
      fP = RP(16),
      sP = RP(6354),
      SP = RP(71),
      GP = RP(1781);
    var lP = RP(2404),
      wP = RP(1857),
      IP = RP(1658),
      gP = RP(1442),
      jP = RP(11301),
      vP = RP(11304),
      yP = RP(11308),
      zP = RP(6233),
      pP = RP(756),
      xP = RP(1364),
      LP = RP(1434),
      HP = RP(23),
      ZP = RP(1481),
      nP = RP(2160),
      DP = RP(115),
      TP = RP(832),
      hP = RP(2691),
      aP = RP(1630),
      YP = RP(1771),
      iP = RP(5613),
      WP = RP(6162),
      mP = RP(5927),
      OP = RP(5851),
      rP = RP(5402),
      XP = RP(3812),
      oP = RP(134),
      NP = RP(11317),
      cP = RP(143),
      FP = RP(436),
      kP = RP(779),
      qP = RP(5880),
      eP = RP(433),
      dP = RP(5452),
      KP = RP(2780),
      BP = RP(5319),
      QP = RP(1664),
      CP = RP(1797),
      MP = RP(7066),
      UP = RP(1843),
      tP = RP(11324),
      bP = RP(5215),
      VP = RP(1536);

    function EP() {
      (0, SP.useEffect)((() => {
        bP.e.skipPlayWait()
      }), [])
    }

    function uP(PP) {
      let {
        onApply: JP,
        onSkip: RP
      } = PP;
      const {
        t: AP
      } = (0, gP.A)();
      return EP(), (0, VP.jsx)(QP.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, VP.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [AP("customTexturePack:downloadPrompt"), (0, VP.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: AP("customTexturePack:authorWarning")
          }), (0, VP.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: AP("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: JP
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: RP
        }
      })
    }

    function PJ(PP) {
      let {
        onRetry: JP,
        onSkip: RP
      } = PP;
      return EP(), (0, VP.jsx)(QP.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: JP
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: RP
        }
      })
    }
    async function JJ(PP, JP) {
      let RP = !1;
      const AP = IP.NotificationProvider.showCustomPopup({
          body: JP => PP((() => {
            RP = !0, JP()
          }), JP),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        fP = () => {
          AP.tearDownNotification()
        };
      return null === JP || void 0 === JP || JP.addEventListener("abort", fP, {
        once: !0
      }), await AP.getResult(), null === JP || void 0 === JP || JP.removeEventListener("abort", fP), RP && !(null !== JP && void 0 !== JP && JP.aborted)
    }

    function RJ(PP) {
      return JJ(((PP, JP) => (0, VP.jsx)(PJ, {
        onRetry: PP,
        onSkip: JP
      })), PP)
    }

    function AJ() {
      return JJ(((PP, JP) => (0, VP.jsx)(uP, {
        onApply: PP,
        onSkip: JP
      })))
    }
    AJ.failed = (PP, JP) => (0, UP.f)(JP) ? Promise.resolve(!1) : RJ();
    let fJ = {
      wanted: !1
    };
    let sJ = null;

    function SJ(PP) {
      PP.setGamePackConfirm(AJ), sJ = PP
    }
    var GJ = RP(2753),
      lJ = RP(36),
      wJ = RP(5418),
      IJ = RP(7129);
    const gJ = 1e4;
    async function jJ(PP, JP) {
      const RP = await (0, MP.c)(JP);
      if (RP) return {
        pack: RP,
        key: JP
      };
      const AP = await xP.userContextManager.getCurrentUserContext(),
        fP = (await UP.e.getGame(AP, PP, !0)).customTexturePackKey;
      if (!fP) return null;
      const sP = await (0, MP.c)(fP);
      if (!sP) throw new Error("The texture pack could not be found");
      return {
        pack: sP,
        key: fP
      }
    }

    function vJ(PP) {
      let {
        schematicId: JP,
        texturePackKey: RP,
        fetched: AP,
        onClose: fP
      } = PP;
      const [sP, GP] = (0, SP.useState)("prompt"), [lP, wP] = (0, SP.useState)(null), IP = (0, GJ.d)();

      function gP() {
        fP()
      }
      return "prompt" === sP ? (0, VP.jsx)(uP, {
        onApply: async function() {
          GP("downloading");
          try {
            const PP = null !== AP && void 0 !== AP ? AP : await jJ(JP, RP);
            if (!IP.current) return;
            if (!PP) return void fP();
            if ((0, dP.j)(PP.pack)) return void GP("refused");
            const sP = BP.c.toJson(),
              SP = BP.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (BP.c.setFromJson(PP.pack, "customGame"), await BP.c.saveTemporaryTexturePack(PP.key), IP.current) return void(0, nP.reloadBloxd)();
            BP.c.setFromJson(sP, SP), await (0, wJ.o)(lJ.g)
          } catch (PP) {
            wP(PP instanceof Error ? PP.message : String(PP)), GP("error")
          }
        },
        onSkip: gP
      }) : "downloading" === sP ? (0, VP.jsx)(QP.j, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, VP.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, VP.jsx)(CP.b, {
            showFace: !0
          })
        })
      }) : "error" === sP ? (0, VP.jsx)(QP.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: lP,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: gP
        }
      }) : "refused" === sP ? (0, VP.jsx)(QP.j, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: gP
        }
      }) : null
    }
    async function yJ(PP, JP) {
      await BP.c.indexedDbValuesAreLoaded();
      const RP = await xP.userContextManager.getCurrentUserContext(),
        AP = (0, kP.u)(PP);
      let fP;
      try {
        fP = await (0, MP.g)(RP, AP)
      } catch (wP) {
        return console.error("Failed to get game", wP), void(null !== JP && void 0 !== JP && JP.aborted || (0, UP.f)(wP) || BP.c.isUsingCustomGameTexturePack(AP) || !await RJ(JP) || await yJ(PP, JP))
      }
      if (null !== JP && void 0 !== JP && JP.aborted) return;
      const sP = fP.customTexturePackKey;
      if (!sP) return void(BP.c.isUsingTemporaryTexturePack() && ((0, nP.reloadBloxd)(), await new Promise((() => {}))));
      if (BP.c.isUsingTemporaryTexturePack() && BP.c.getTemporaryTexturePackSource() === sP) return;
      let SP;
      if (!BP.c.isUsingTemporaryTexturePack() && BP.c.getId() === KP.o.CUSTOM) {
        let PP, RP;
        try {
          PP = await Promise.race([jJ(AP, sP), new Promise((PP => {
            RP = window.setTimeout(PP, gJ)
          }))])
        } catch (wP) {
          console.error("Failed to fetch the game's texture pack to compare", wP)
        } finally {
          window.clearTimeout(RP)
        }
        if (null !== JP && void 0 !== JP && JP.aborted || null === PP) return;
        if (void 0 !== PP && !(0, dP.j)(PP.pack) && (0, IJ.b)(PP.pack, BP.c.toJson())) return void BP.c.noteOwnPackIsGamePack(PP.key);
        SP = PP
      }
      const GP = IP.NotificationProvider.showCustomPopup({
          body: PP => (0, VP.jsx)(vJ, {
            schematicId: AP,
            texturePackKey: sP,
            fetched: SP,
            onClose: PP
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        lP = () => {
          GP.tearDownNotification()
        };
      null === JP || void 0 === JP || JP.addEventListener("abort", lP, {
        once: !0
      }), await GP.getResult(), null === JP || void 0 === JP || JP.removeEventListener("abort", lP)
    }
    var zJ = RP(4233),
      pJ = RP(5870),
      xJ = RP(5841),
      LJ = RP(2240),
      HJ = RP(11328),
      ZJ = RP(2216),
      nJ = RP(11336),
      DJ = RP(2769),
      TJ = RP(11339),
      hJ = RP(5659);
    class aJ extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var YJ = RP(6410),
      iJ = RP(11347),
      WJ = RP(1554),
      mJ = RP(2152),
      OJ = RP(1054),
      rJ = RP(11356),
      XJ = RP(1214),
      oJ = RP(1835),
      NJ = RP(1229),
      cJ = RP(2983),
      FJ = RP(948);

    function kJ() {
      !(0, FJ.m)("portrait_fov_v1") && (0, NJ.h)() && ((0, FJ.t)("portrait_fov_v1"), (0, cJ.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, oJ.flushClientAnalyticsEvents)())
    }
    var qJ = RP(1205);

    function eJ(PP, JP, RP) {
      let AP = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, NP.g)();
      const fP = (0, NP.f)((0, oP.d)(PP, JP), AP);
      return void 0 === RP ? fP : (0, oP.o)(fP, RP)
    }

    function dJ() {
      const PP = fP.e.get("clientEscMenuOptions");
      lP.gameBridge.send("setLookSensitivity", fP.e.get("isTouchScreen") ? (0, XJ.I)(PP) : PP.mouseSensitivity)
    }
    const KJ = 45e3;

    function BJ(PP) {
      return zP.e.setupDiscordLobby(PP, "classic").then((() => ({
        next: "matchmake",
        discordContext: PP
      }))).catch((PP => (console.error("Failed to setup discord lobby", PP), {
        next: "back"
      })))
    }

    function QJ(PP) {
      switch (PP.next) {
        case "joinWithContext":
          return BJ(PP.discordContext);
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

    function CJ(PP) {
      if (null === PP || void 0 === PP || !PP.isError()) return !1;
      const JP = PP.asError();
      return JP.code === pP.p.REQUEST_TO_MATCHMAKING && !(0, mJ.e)(JP.debugResult.error)
    }

    function MJ(PP) {
      return !0 === (null === PP || void 0 === PP ? void 0 : PP.isError()) && !0 === PP.asError().debugResult.serverWaitEnded
    }
    async function UJ(PP, JP, RP, AP) {
      const SP = (0, YJ.E)(JP);
      async function GP(PP, JP, RP, GP) {
        if (GP.aborted) return null;
        null === fP.e.get("gameEntrySource") && (0, fP.m)("directPlayUrl"), OJ.B && (0, tP.loadWasmPlay)().catch((() => {})), fP.e.set({
          gameState: "findingLobby"
        }), HP.m.lg("loadingScreenState", "loadingPage:findingLobby");
        const wP = await xP.userContextManager.getCurrentUserContext();
        wP.playerHasRank("admin") || lP.gameBridge.send("setRequestedReview", null), lP.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: JP,
          discordContext: PP instanceof FP.e ? PP.getSerialisableParams() : null
        });
        const IP = bP.e.playInputAt();
        (0, LJ.h)(null !== IP && void 0 !== IP ? IP : performance.now()), AP.fromTap = null !== IP, AP.mark("phase_join_started");
        const gP = await async function(PP, JP, RP, AP, fP, SP, GP) {
          try {
            await (0, qJ.k)(sP.reqLibsLoadedPromise, KJ, "Required libraries timed out")
          } catch (lP) {
            const PP = lP instanceof qJ.e ? `Required libraries still loading after ${KJ/1e3} s: ${(0,sP.requiredLibsPending)().join(", ")}` : lP.toString();
            return ZP.e.errorWithCode(PP, pP.p.LOAD_REQUIRED_LIBS, {
              error: lP,
              severity: "medium"
            })
          }
          return HP.m.lg("matchmakeAndPlayStepCompleted", {
            step: pP.p.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), GP.mark("phase_libs"), (0, sP.matchmakeAndPlayMaybeUnloaded)(PP, JP, RP, AP, fP, SP, GP)
        }(PP, JP, RP, wP, GP, SP, AP), jP = gP.isError() ? gP.asError() : null;
        if (GP.aborted) return jP && (0, nJ.f)(gP), lP.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== jP && void 0 !== jP && jP.debugResult.NR) return console.log("Join cancelled:", jP.message), null;
        if (jP) return gP;
        const {
          gameNameWithVariation: vP,
          lobbyName: yP
        } = gP.getValue();
        return dJ(), (0, WJ.U)().setGameViewShown(!0), wP.recordJoin(vP, yP), (0, qP.e)(vP), (0, aP.C)(), gP
      }
      return SP && (0, fP.m)("updateRejoin"), (0, DJ.i)((async fP => {
        AP.mark("phase_prepared");
        const sP = LP.l.waitOnCheckFromPlay();
        try {
          var wP;
          let AP = PP,
            sP = await GP(AP, JP, RP, fP);
          for (let PP = 0; SP && PP < YJ.j; PP++) {
            if (MJ(sP)) {
              if ("string" !== typeof AP || !(0, eP.O)(AP)) break;
              PP = YJ.j - 1, (0, iJ.j)(fP)
            }
            if (!CJ(sP) || !await (0, YJ.I)((0, YJ.o)(PP), fP)) break;
            AP = (0, YJ.q)(AP, PP + 1, "string" === typeof AP && (0, eP.O)(AP)), sP = await GP(AP, JP, RP, fP)
          }
          return null !== (wP = sP) && void 0 !== wP && wP.isError() && (0, nJ.f)(sP), sP
        } catch (IP) {
          if ((0, ZJ.reportClientError)("matchmake_failed", IP, "unexpected"), lP.gameBridge.send("leaveGame", {
              reloadPath: fP.aborted ? null : "/"
            }), fP.aborted) return null;
          throw IP
        } finally {
          sP()
        }
      }), (async PP => {
        var RP;
        if (SP) return;
        const AP = (0, aP.s)();
        null !== AP && (await AP, PP.aborted) || (null !== (RP = cP.e[JP]) && void 0 !== RP && RP.playAdBeforeMatchmaking ? (bP.e.skipPlayWait(), await new Promise((PP => {
          (0, aP.S)((() => {
            PP(!0)
          }), "video_start")
        }))) : (0, aP.S)((() => {}), "video_start"))
      }))
    }

    function tJ() {
      const {
        t: PP
      } = (0, gP.A)(), JP = (0, wP.useNavigatePreserveSearch)(), RP = (0, AP.s)(), zP = (0, AP.A)(), LP = (0, SP.useRef)({
        t: PP,
        navigate: JP
      });
      LP.current = {
        t: PP,
        navigate: JP
      };
      const oP = (0, SP.useRef)("");
      oP.current = RP.pathname + RP.search;
      const {
        gameState: FP,
        clientEscMenuOptions: qP
      } = (0, fP.q)(["gameState", "clientEscMenuOptions"]), dP = (0, SP.useRef)(null), KP = (0, SP.useRef)(!1), BP = (0, SP.useRef)(!1), [QP, CP] = (0, SP.useState)(0);
      var MP;
      (0, GP.h)(WJ.e, (() => {
        BP.current = !0, CP((PP => PP + 1))
      })), (0, SP.useEffect)((() => () => {
        HP.m.lg("leftPlayPage")
      }), []), (0, DJ.m)(), (0, DJ.q)(), MP = OJ.B, (0, SP.useEffect)((() => {
        if (!MP) return;
        let PP = !0;
        return (0, tP.loadWasmPlay)().then((JP => {
          PP && SJ(JP)
        })).catch((() => {})), () => {
          var JP;
          PP = !1, fJ.wanted = !1, null === (JP = sJ) || void 0 === JP || JP.setGamePackConfirm(null), sJ = null
        }
      }), [MP]), (0, SP.useEffect)((() => {
        var PP, JP, AP, SP;
        (0, sP.needGameClientNow)();
        const GP = BP.current;
        BP.current = !1;
        const {
          t: gP,
          navigate: YP
        } = LP.current, iP = (0, zJ.k)(zP, RP.search);
        if (zP.lobbyName && !new URLSearchParams(RP.search).has("lobby")) return void YP(eJ(iP.gameNameWithVariation, iP.lobbyName, iP.review), {
          replace: !0
        });
        let FP = Promise.resolve({
          next: "matchmake"
        });
        const qP = new AbortController,
          QP = (0, zJ.e)(RP.pathname, iP.lobbyName, fP.e.get("discordContext"));
        if (RP.pathname === zJ.b) {
          if (null === QP) return void YP("/")
        } else if (!iP.gameNameWithVariation || !(0, eP.L)(iP.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${iP.gameNameWithVariation}`), void YP(-1);
        const CP = dP.current;
        if (!GP && null !== CP && iP.gameNameWithVariation === CP.gameNameWithVariation && iP.lobbyName === CP.lobbyName) return;
        if (lP.gameBridge.latest("connectedGame").replay) return void(0, DJ.g)(null);
        if ("releaseCountdown" === (null === (PP = (0, XP.h)(iP.gameNameWithVariation)) || void 0 === PP ? void 0 : PP.type)) return console.error(`Game hasn't been released yet: ${iP.gameNameWithVariation}`), void YP(-1);
        null !== QP ? FP = BJ(QP) : (0, TP.isDiscordClient)() && (0, zJ.f)(iP.lobbyName) && (FP = (0, zJ.h)(iP.lobbyName, {
          getActivitySdk: () => aP.bloxdSdkManager.discordActivity(),
          getUserContext: () => xP.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: pJ.c
        }).then(QJ, (() => ({
          next: "matchmake"
        }))));
        const MP = KP.current;
        KP.current = !1, (0, aP.w)(), lP.gameBridge.send("setRequestedReview", null !== (JP = iP.review) && void 0 !== JP ? JP : null), fP.e.set({
          gameState: "loadingScreen"
        });
        const UP = function() {
            fJ.wanted = !1;
            const PP = {
              wanted: !0
            };
            return fJ = PP, () => PP.wanted
          }(),
          EP = new HJ.b,
          uP = iP.gameNameWithVariation,
          PJ = void 0 !== uP && (0, kP.o)(uP);
        let JJ = Promise.resolve();
        if (uP && (OJ.B || PJ)) {
          const PP = (OJ.B ? Promise.all([(0, tP.loadWasmPlay)(), xP.userContextManager.getCurrentUserContext()]).then((PP => {
            let [JP, RP] = PP;
            if (EP.mark("phase_pack_begin"), UP()) return SJ(JP), JP.packForGame(uP, RP, UP)
          })) : yJ(uP, qP.signal)).catch((PP => {
            console.error("Failed to check for custom texture pack", PP)
          })).then((() => {
            EP.mark("phase_pack")
          }));
          JJ = PP;
          const JP = OJ.B && !PJ ? (0, tP.loadWasmPlay)().catch((() => {})) : PP,
            RP = FP;
          FP = JP.then((() => RP))
        }
        OJ.B && (0, rJ.f)(JJ);
        const RJ = {
          wasm: OJ.B,
          game: iP.gameNameWithVariation,
          custom: PJ,
          lobbyName: null !== (AP = iP.lobbyName) && void 0 !== AP ? AP : null,
          direct: null !== iP.directJoinVmUrl && void 0 !== iP.directJoinVmUrl,
          discord: null !== QP || (0, zJ.f)(iP.lobbyName),
          adBeforeMatchmaking: void 0 !== uP && !0 === (null === (SP = cP.e[uP]) || void 0 === SP ? void 0 : SP.playAdBeforeMatchmaking),
          afterAnother: null !== dP.current || (0, DJ.b)()
        };
        (0, TJ.k)(null), (0, hJ.d)();
        const AJ = !(sJ = RJ).wasm || void 0 === sJ.game || sJ.custom || sJ.direct || sJ.discord || sJ.adBeforeMatchmaking || sJ.afterAnother ? null : () => {
          (0, LJ.e)(function() {
            var PP;
            return null !== (PP = bP.e.playInputAt()) && void 0 !== PP ? PP : performance.now()
          }()),
          function(PP, JP, RP, AP) {
            const fP = (0, TJ.g)();
            sP.matchmakingLibrariesPromise.then((PP => {
              var RP;
              null === (RP = PP.loadGameAheadOfCode) || void 0 === RP || RP.call(PP, JP, AP)
            })).catch((() => {})), (0, TJ.k)({
              key: (0, TJ.f)(PP, JP),
              settled: Promise.all([sP.matchmakingLibrariesPromise, xP.userContextManager.getCurrentUserContext()]).then((AP => {
                let [sP, SP] = AP;
                if ((0, TJ.g)() !== fP) throw new aJ;
                if (void 0 === sP.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return RP.mark("phase_ahead_sent"), sP.matchmakeForAhead(PP, JP, SP).then((PP => (RP.markAnswer("ahead", PP), PP)))
              })).catch((PP => ({
                result: PP instanceof aJ ? ZP.e.errorWithCode(PP.message, pP.p.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  NR: !0
                }) : ZP.e.errorWithCode(String(PP), pP.p.REQUEST_TO_MATCHMAKING, {
                  error: PP,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(RJ.lobbyName, RJ.game, EP, gJ)
        };
        var sJ;
        const GJ = null !== dP.current;
        dP.current = null, (0, DJ.g)(null);
        const lJ = () => {
          MP || lP.gameBridge.latest("connectedGame").review ? (0, wP.navigateToHomePage)() : (KP.current = GJ, YP(-1))
        };
        let wJ = !1;
        const IJ = RP.pathname + RP.search,
          gJ = () => !wJ && oP.current === IJ;
        return (0, TJ.b)(FP, AJ, (PP => {
          let {
            next: JP,
            discordContext: RP
          } = PP;
          gJ() && (EP.mark("phase_gate"), "matchmake" === JP ? UJ(null !== RP && void 0 !== RP ? RP : iP.lobbyName, RP ? "classic" : iP.gameNameWithVariation, iP.directJoinVmUrl, EP).then((PP => {
            if (null !== PP && gJ())
              if (PP.isError()) {
                var JP, RP;
                const AP = PP.asError(),
                  sP = null !== (JP = AP.debugResult.severity) && void 0 !== JP ? JP : "high";
                if (HP.m.lg("joinFailed", {
                    step: null !== (RP = AP.code) && void 0 !== RP ? RP : null,
                    severity: sP
                  }), (0, mJ.e)(AP.debugResult.error)) return void mJ.h.reload();
                if (AP.code === pP.p.SHADER_PACK) return void(0, xJ.d)(AP.message, YP);
                const SP = fP.e.get("gameEntrySource"),
                  GP = (0, NP.g)(),
                  wP = AP.code === pP.p.INITIALISE_WEBGL ? (0, mP.d)() : null,
                  {
                    error: zP
                  } = AP.debugResult;
                let xP;
                if ((0, yP.e)(gP, AP)) xP = Promise.resolve(!1);
                else if (null !== wP) xP = (0, mP.g)(wP);
                else if (zP instanceof rP.k) xP = (0, OP.i)(zP);
                else {
                  let PP;
                  switch (sP) {
                    case "low":
                      PP = "face-diagonal-mouth";
                      break;
                    case "medium":
                      PP = "face-worried";
                      break;
                    case "high":
                      PP = "face-dizzy"
                  }
                  const JP = zP instanceof qJ.e;
                  let RP = (0, jP.f)(AP.message);
                  JP ? RP = gP("general:gameFilesStalled") : AP.debugResult.gameServerUnreachable ? RP = gP((0, DP.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, vP.e)(AP.debugResult.joinFailure) && (RP = gP((0, vP.k)()));
                  xP = IP.NotificationProvider.showPromptPopup({
                    icon: PP,
                    title: pP.K[AP.code],
                    subtitle: (0, VP.jsxs)(VP.Fragment, {
                      children: [RP, zP instanceof Error && !JP && (0, VP.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, VP.jsx)(WP.b, {
                          errorString: zP.stack
                        })
                      })]
                    }),
                    confirmText: gP("general:tryAgain"),
                    cancelText: gP("general:cancel")
                  }).getResult().then((PP => !0 === PP))
                }
                xP.then((PP => {
                  if (PP) {
                    (0, fP.m)(SP);
                    const PP = eJ(iP.gameNameWithVariation, iP.lobbyName, iP.review, GP);
                    "low" === sP ? YP(PP) : (0, nP.reloadBloxd)(PP)
                  }
                })), lP.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), lJ()
              } else {
                const {
                  gameNameWithVariation: JP,
                  lobbyName: RP
                } = PP.getValue();
                dP.current = {
                  gameNameWithVariation: JP,
                  lobbyName: RP
                };
                const AP = eJ(JP, RP, iP.review);
                YP(AP, {
                  replace: !0
                })
              }
          })).catch((PP => {
            if (!gJ()) return;
            HP.m.lg("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const JP = (0, NP.g)();
            IP.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, VP.jsxs)(VP.Fragment, {
                children: [gP("homePage:pleaseCopyError"), (0, VP.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, VP.jsx)(WP.b, {
                    errorString: PP.stack
                  })
                })]
              }),
              confirmText: gP("general:tryAgain"),
              cancelText: gP("general:cancel")
            }).getResult().then((PP => {
              !0 === PP && (0, nP.reloadBloxd)(eJ(iP.gameNameWithVariation, iP.lobbyName, iP.review, JP))
            })), lJ()
          })) : "discordLogin" === JP ? ((0, hP.b)(), (0, wP.navigateToHomePage)()) : YP(-1))
        }), gJ), () => {
          wJ = !0, qP.abort()
        }
      }), [zP, RP.search, RP.pathname, QP]), (0, SP.useEffect)((() => {
        const PP = "inGame" === FP && (0, iP.m)();
        qP.disableFullscreen && (0, YP.c)() ? (0, YP.h)() : qP.disableFullscreen || !(0, YP.e)() || PP || (0, YP.o)({
          automatic: !0
        })
      }), [FP, qP]), (0, SP.useEffect)((() => {
        "inGame" === FP && dJ()
      }), [FP, qP]), (0, SP.useEffect)((() => {
        if ("inGame" !== FP) return;
        const PP = (0, XJ.J)(dJ),
          JP = ((0, XJ.E)() && kJ(), (0, XJ.J)((PP => {
            PP && kJ()
          })));
        return () => {
          PP(), JP()
        }
      }), [FP]), (0, SP.useEffect)((() => {
        "inGame" !== FP && fP.e.set({
          openInGameMenuName: null
        })
      }), [FP]);
      const UP = function(PP) {
        const JP = (0, fP.j)(PP),
          [RP, AP] = (0, SP.useState)(0),
          [sP, lP] = (0, SP.useState)(!1);
        (0, GP.h)("gameJoined", (() => {
          (0, fP.j)(fP.e.get("gameState")) && (AP((PP => PP + 1)), lP(!0))
        })), (0, SP.useEffect)((() => {
          JP || lP(!1)
        }), [JP]);
        const wP = "inGame" === PP;
        return {
          mounted: wP || JP && sP,
          shown: wP,
          key: RP
        }
      }(FP);
      return (0, VP.jsx)(VP.Fragment, {
        children: UP.mounted && (0, VP.jsx)(sP.InGameUi, {
          shown: UP.shown
        }, UP.key)
      })
    }
  },
  7066: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => SP,
      g: () => sP
    });
    var AP = RP(1453),
      fP = RP(1843);
    async function sP(PP, JP) {
      try {
        return await fP.e.getGame(PP, JP, !0)
      } catch (RP) {
        if ((0, fP.f)(RP)) throw RP;
        return console.error("Failed to get game, asking again", RP), await fP.e.getGame(PP, JP, !0)
      }
    }
    async function SP(PP) {
      const JP = await fetch(`${AP.clientSideServerUrls.s3Url}/${PP}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === JP.status || 403 === JP.status) return null;
      if (!JP.ok) throw new Error(`Failed to download the texture pack (${JP.status})`);
      return await JP.json()
    }
  },
  11308: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      g: () => xP
    });
    var AP = RP(756),
      fP = RP(898),
      sP = RP(779),
      SP = RP(1316),
      GP = RP(433),
      lP = RP(2404),
      wP = RP(3812),
      IP = RP(1843),
      gP = RP(1658),
      jP = RP(1364),
      vP = RP(11304),
      yP = RP(1857),
      zP = RP(1890);

    function pP(PP, JP) {
      const RP = !0 === JP.debugResult.gameRefused,
        sP = RP || JP.code === AP.p.REQUEST_TO_MATCHMAKING ? (0, vP.l)(JP.message) : null;
      if (null !== sP) return nP(PP, PP((0, vP.q)(sP)), PP(vP.n[sP])), !0;
      if (RP) return async function(PP) {
        const {
          gameNameWithVariation: JP,
          lobbyName: RP,
          shownLobbyName: AP
        } = lP.gameBridge.latest("connectedGame"), fP = "classic" === JP && (0, GP.K)(RP) ? AP : await (0, wP.e)(PP, JP, RP);
        return "" !== fP ? PP("general:cantJoinGame", {
          game: fP
        }) : PP("general:cantJoinThisGame")
      }(PP).then((RP => {
        nP(PP, RP, JP.message)
      })), !0;
      const {
        joinFailure: SP
      } = JP.debugResult, IP = "refused" === (null === SP || void 0 === SP ? void 0 : SP.at) ? SP.code : null;
      return IP === fP.b.reviewLobbyEmpty.code ? (nP(PP, PP("general:cantJoinThisGame"), fP.b.reviewLobbyEmpty.text), !0) : IP === fP.b.schematicNotPublished.code ? (async function(PP, JP) {
        const RP = LP(),
          AP = await ZP(RP);
        if (null === AP || AP.gamePublished || !await async function(PP) {
            const JP = await jP.userContextManager.getCurrentUserContext();
            return !JP.playerHasRank("developer") || JP.getPlayerName() === PP.owner.name
          }(AP)) return void nP(PP, PP("general:cantJoinThisGame"), JP);
        await HP(PP, "rocket-launch", PP("studio:gameNotPublishedTitle", {
          game: AP.name
        }), PP("studio:publishInStudio"), RP)
      }(PP, JP.message), !0) : (IP === fP.b.schematicBanned.code || IP === fP.b.customGameTakenDown.code) && (ZP(LP()).then((JP => {
        xP(PP, JP)
      })), !0)
    }

    function xP(PP, JP) {
      !0 !== (null === JP || void 0 === JP ? void 0 : JP.takenDown) ? nP(PP, PP("general:cantJoinThisGame"), fP.b.customGameTakenDown.text) : HP(PP, "lock", PP("studio:gameTakenDownTitle", {
        game: JP.name
      }), PP("studio:viewInStudio"), JP.schematicId)
    }

    function LP() {
      return (0, sP.u)(lP.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function HP(PP, JP, RP, AP, fP) {
      !0 === await gP.NotificationProvider.showPromptPopup({
        icon: JP,
        title: RP,
        confirmText: AP,
        cancelText: PP("general:cancel")
      }).getResult() && (0, yP.navigatePreserveSearch)((0, zP.v)((0, SP.c)(fP), "manage"))
    }
    async function ZP(PP) {
      try {
        return await IP.e.getGame(await jP.userContextManager.getCurrentUserContext(), PP, !0)
      } catch (JP) {
        return (0, IP.f)(JP) || console.error(`Failed to get game ${PP}`, JP), null
      }
    }

    function nP(PP, JP, RP) {
      gP.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: JP,
        subtitle: RP,
        confirmText: PP("general:ok"),
        cancelText: ""
      })
    }
  },
  11328: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      d: () => GP
    });
    var AP = RP(886),
      fP = RP(2052);
    class sP {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(PP) || this.marks.set(PP, JP)
      }
      markAnswer(PP, JP) {
        this.mark("ahead" === PP ? "phase_ahead_answered" : "phase_own_answered", JP.at);
        const RP = "ahead" === PP ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === JP.askedAt || this.asks.has(RP) || this.asks.set(RP, {
          sentAtMs: JP.askedAt,
          readAtMs: JP.at
        })
      }
      arrivals() {
        return AP.O.flatMap((PP => {
          const JP = this.asks.get(PP),
            RP = void 0 === JP ? void 0 : (0, fP.c)(JP.sentAtMs, JP.readAtMs);
          return void 0 === RP ? [] : [
            [PP, RP]
          ]
        }))
      }
      marked() {
        return AP.O.flatMap((PP => {
          var JP;
          const RP = null !== (JP = this.marks.get(PP)) && void 0 !== JP ? JP : SP.marks.get(PP);
          return void 0 === RP ? [] : [
            [PP, RP]
          ]
        }))
      }
    }
    const SP = new sP;

    function GP(PP) {
      SP.mark(PP)
    }
  },
  11317: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => zP,
      f: () => yP,
      g: () => vP,
      h: () => jP
    });
    const AP = {
      reason: "matchNotKept"
    };
    const fP = "replays/m/",
      sP = "A-Za-z0-9_",
      SP = new RegExp(`^${fP.replace(/\//g,"\\/")}\\d{8}\\/[${sP}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var GP = RP(756),
      lP = RP(1843),
      wP = RP(127),
      IP = RP(1364),
      gP = RP(11319);

    function jP() {
      const PP = wP.currentUrl.getSearchParam(wP.MATCH_REPLAY_PARAM);
      return null === PP ? null : (wP.currentUrl.removeSearchParam(wP.MATCH_REPLAY_PARAM), function(PP) {
        return "string" === typeof PP && SP.test(PP)
      }(PP) ? PP : null)
    }

    function vP() {
      return wP.currentUrl.getSearchParam(wP.MATCH_REPLAY_PARAM)
    }

    function yP(PP) {
      let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vP();
      if (null === JP) return PP;
      const RP = new URL(PP, window.location.origin);
      return RP.searchParams.set(wP.MATCH_REPLAY_PARAM, JP), RP.pathname + RP.search + RP.hash
    }
    async function zP(PP) {
      (0, gP.k)(gP.d.matchDownloading);
      try {
        return {
          bytes: await lP.e.getMatchReplay(await IP.userContextManager.getCurrentUserContext(), PP),
          source: {
            fileName: PP.slice(PP.lastIndexOf("/") + 1)
          }
        }
      } catch (RP) {
        const PP = RP instanceof GP.d && 435 === RP.httpCode && ("object" === typeof(JP = RP.responseBody) && null !== JP && JP.reason === AP.reason) ? gP.d.matchNotKept : gP.d.matchDownloadFailed;
        throw new Error(PP.text, {
          cause: RP
        })
      } finally {
        (0, gP.g)(gP.d.matchDownloading)
      }
      var JP
    }
  },
  11319: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => SP,
      g: () => wP,
      k: () => IP,
      l: () => lP
    });
    var AP = RP(23);
    const fP = 1500,
      sP = 1e3,
      SP = {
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
      GP = new Set(Object.values(SP).filter((PP => "Error" === PP.type)).map((PP => PP.text)));

    function lP(PP) {
      return PP instanceof Error && GP.has(PP.message) ? PP.message : void 0
    }

    function wP(PP) {
      AP.m.lg("hideBottomMessage", PP.text)
    }

    function IP(PP) {
      var JP;
      const RP = null !== (JP = PP.timeoutMs) && void 0 !== JP ? JP : "Error" === PP.type ? fP : sP;
      AP.m.lg("showBottomMessage", {
        message: PP.text,
        timeoutLength: RP,
        type: PP.type
      })
    }
  },
  11356: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => sP,
      f: () => fP
    });
    let AP = Promise.resolve();

    function fP(PP) {
      AP = PP
    }

    function sP() {
      return AP
    }
  },
  11339: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => wP,
      f: () => sP,
      g: () => GP,
      k: () => SP,
      l: () => lP
    });
    let AP = null,
      fP = 0;

    function sP(PP, JP) {
      return `${JP}\n${null!==PP&&void 0!==PP?PP:""}`
    }

    function SP(PP) {
      null === PP && fP++, AP = PP
    }

    function GP() {
      return fP
    }

    function lP(PP) {
      const JP = AP;
      return AP = null, null !== JP && JP.key === PP ? JP.settled : null
    }

    function wP(PP, JP, RP, AP) {
      let fP = !1;
      const sP = () => {
        null !== JP && !fP && AP() && (fP = !0, JP())
      };
      null !== JP && setTimeout(sP, 0), PP.then((PP => {
        sP(), RP(PP)
      }))
    }
  },
  11324: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      importClientLoad: () => gP,
      loadWasmPlay: () => yP,
      loadWasmPlayAhead: () => zP,
      loadWasmPreviews: () => pP
    });
    var AP = RP(5319),
      fP = RP(2897),
      sP = RP(2772),
      SP = RP(6326),
      GP = RP(4639),
      lP = RP(6356),
      wP = RP(11328);
    let IP = null;

    function gP() {
      return Promise.all([RP.e(101), RP.e(120), RP.e(148), RP.e(270), RP.e(165), RP.e(166), RP.e(275), RP.e(80)]).then((() => RP(45198)))
    }

    function jP() {
      return Promise.all([RP.e(97), RP.e(101), RP.e(120), RP.e(148), RP.e(270), RP.e(165), RP.e(166), RP.e(245), RP.e(194), RP.e(308), RP.e(119), RP.e(275), RP.e(259), RP.e(344), RP.e(85)]).then((() => RP(45233)))
    }

    function vP() {
      Promise.all([RP.e(94), RP.e(98), RP.e(95), RP.e(99), RP.e(96), RP.e(97), RP.e(120), RP.e(342), RP.e(343), RP.e(116), RP.e(231), RP.e(276), RP.e(259), RP.e(60)]).then((() => RP(45383))).catch((() => {}))
    }

    function yP() {
      return SP.b.cancelDownloadForJoin(), (0, GP.b)(), (0, fP.f)(), (0, lP.f)(), (0, sP.i)(), vP(), gP().then((PP => {
        let {
          startJoinLoad: JP
        } = PP;
        JP()
      }), (() => {})), IP ??= jP().then((PP => ((0, wP.d)("phase_chunk"), PP.startWasmPlay(), (0, wP.d)("phase_start"), PP.followPageUiPack((PP => {
        AP.c.showGamePack(PP)
      })), PP)), (PP => {
        throw IP = null, PP
      })), IP
    }

    function zP() {
      return vP(), RP.e(140).then((() => RP(45425))).catch((() => {})), jP().then((() => {
        (0, wP.d)("phase_chunk")
      }))
    }

    function pP() {
      return jP().then((PP => {
        PP.startWasmPreviews(), PP.prefetchWasmPreviews()
      }))
    }
  },
  11336: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => wP,
      f: () => IP
    });
    var AP = RP(756),
      fP = RP(2216),
      sP = RP(5402),
      SP = RP(5846),
      GP = RP(2152);
    const lP = new WeakSet;

    function wP(PP) {
      return !0 !== PP.NR && !(0, GP.e)(PP.error)
    }

    function IP(PP) {
      const JP = PP.asError(),
        {
          debugResult: RP
        } = JP;
      if (lP.has(RP) || !wP(RP)) return;
      lP.add(RP), console.log("Failed to join lobby:", JP.message);
      const GP = "timedOut" === RP.gameServerUnreachable;
      (0, fP.reportClientError)("matchmake_failed", JP.message, GP ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : AP.p[JP.code]);
      const {
        error: IP
      } = RP;
      if (IP instanceof sP.k && "default" !== IP.packSource) {
        const PP = (0, SP.g)("js", "game" === IP.packSource ? "game" : "page", (0, SP.h)(IP));
        (0, fP.reportClientError)("texture_pack", IP, PP)
      }
    }
  },
  11304: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => sP,
      e: () => lP,
      g: () => SP,
      k: () => IP,
      l: () => gP,
      n: () => vP,
      q: () => jP
    });
    var AP = RP(898),
      fP = RP(6269);

    function sP(PP) {
      return SP(PP) === AP.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function SP(PP) {
      return "object" === typeof PP && null !== PP ? PP.code : void 0
    }
    const GP = new Set([AP.b.failedConnectionArgs.code, AP.b.failedConnectionArgs2.code, AP.b.failedConnectionArgs4.code, AP.b.failedConnectionArgs5.code]);

    function lP(PP) {
      return "refused" === (null === PP || void 0 === PP ? void 0 : PP.at) && GP.has(PP.code)
    }
    let wP = 0;

    function IP() {
      return wP++, 1 === wP ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function gP(PP) {
      var JP;
      return null !== (JP = Object.keys(fP.d).find((JP => fP.d[JP] === PP))) && void 0 !== JP ? JP : null
    }

    function jP(PP) {
      return "notWhitelisted" === PP ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const vP = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11301: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => wP,
      f: () => lP
    });
    var AP = RP(457);

    function fP(PP) {
      if (!PP.startsWith("{")) return PP;
      let JP;
      try {
        JP = JSON.parse(PP)
      } catch {
        return PP
      }
      return function(PP) {
        if (null === (0, AP.cf)(PP)) return !1;
        const {
          params: JP
        } = PP;
        return void 0 === JP || "object" === typeof JP && null !== JP && Object.values(JP).every((PP => "string" === typeof PP))
      }(JP) ? JP : PP
    }
    var sP = RP(1442),
      SP = RP(1486);

    function GP(PP) {
      return (0, sP.x)(SP.g.get().getCurrentLanguageCode(), PP.translationKey, PP.params)
    }

    function lP(PP) {
      const JP = fP(PP);
      return "string" === typeof JP ? JP : GP(JP)
    }

    function wP(PP) {
      const JP = fP(PP);
      return "string" === typeof JP ? JP : GP({
        translationKey: "moderation:kicked",
        params: {
          reason: GP(JP)
        }
      })
    }
  },
  11347: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => jP,
      c: () => lP,
      g: () => wP,
      j: () => gP,
      n: () => vP
    });
    var AP = RP(756),
      fP = RP(1481),
      sP = RP(2211);
    const SP = 5e3;

    function GP(PP) {
      return PP.code !== AP.p.REQUEST_TO_MATCHMAKING || !0 === PP.debugResult.NR ? null : void 0 !== PP.debugResult.error ? (0, sP.f)(PP.debugResult.error) ? "unreachable" : null : PP.message === AP.t || PP.message === AP.n ? "noServer" : null
    }

    function lP(PP, JP) {
      return fP.e.errorWithCode(PP, AP.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== JP && Number.isFinite(JP) ? {
          retryAfterMs: JP
        } : {}
      })
    }

    function wP(PP) {
      return fP.e.errorWithCode(String(PP), AP.p.REQUEST_TO_MATCHMAKING, {
        error: PP,
        severity: "medium"
      })
    }
    const IP = new WeakSet;

    function gP(PP) {
      IP.add(PP)
    }
    class jP {
      constructor(PP, JP) {
        this.joinSignal = PP, this.onWaiting = JP, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, IP.has(PP) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const RP = function(PP, JP) {
            let RP = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const AP = Math.min(Math.max(PP * 2 ** JP, 2e3), 15e3);
            return Math.round(AP * (.75 + .5 * RP()))
          }(PP, null === JP ? this.restartWaits : this.transientWaits),
          AP = performance.now();
        let fP;
        return null === JP ? (this.deadline ??= AP + 18e4, fP = this.deadline) : (this.transientDeadline ??= JP + 6e4, fP = this.transientDeadline), AP + RP > fP ? "over" : (null === JP ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(PP, JP) {
            if (JP.aborted) return Promise.resolve(!1);
            return new Promise((RP => {
              const AP = () => {
                  clearTimeout(fP), RP(!1)
                },
                fP = setTimeout((() => {
                  JP.removeEventListener("abort", AP), RP(!0)
                }), PP);
              JP.addEventListener("abort", AP, {
                once: !0
              })
            }))
          }(RP, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function vP(PP, JP, RP) {
      let AP = PP,
        sP = !1;
      for (;;) {
        var lP;
        if (!AP.result.isError()) return RP.placed(), AP;
        const PP = AP.result.asError(),
          {
            retryAfterMs: wP,
            ...IP
          } = PP.debugResult,
          gP = void 0 === wP ? GP(PP) : null;
        if (void 0 === wP && null === gP) return AP;
        const jP = await RP.waitToAskAgain(null !== wP && void 0 !== wP ? wP : SP, null === gP ? null : null !== (lP = AP.askedAt) && void 0 !== lP ? lP : AP.at);
        if ("left" === jP) return null;
        if ("over" === jP) {
          if (null !== gP && !sP) return AP;
          return {
            result: fP.e.errorWithCode(PP.message, PP.code, {
              ...IP,
              serverWaitEnded: !0
            }),
            at: AP.at,
            askedAt: AP.askedAt
          }
        }
        sP ||= null !== gP, AP = await JP("unreachable" === gP)
      }
    }
  },
  7129: (PP, JP, RP) => {
    function AP(PP, JP) {
      return SP(PP, JP)
    }

    function fP(PP, JP) {
      return SP(sP(PP), sP(JP))
    }

    function sP(PP) {
      var JP, RP, AP, fP, sP;
      return {
        textureOverrides: null !== (JP = PP.textureOverrides) && void 0 !== JP ? JP : {},
        modelOverrides: null !== (RP = PP.modelOverrides) && void 0 !== RP ? RP : {},
        skyBoxes: null !== (AP = PP.skyBoxes) && void 0 !== AP ? AP : {},
        customCss: null !== (fP = PP.customCss) && void 0 !== fP ? fP : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (sP = PP.animations) && void 0 !== sP ? sP : {}
      }
    }

    function SP(PP, JP) {
      if (PP === JP) return !0;
      if ("object" !== typeof PP || "object" !== typeof JP || null === PP || null === JP || Array.isArray(PP) !== Array.isArray(JP)) return !1;
      const RP = PP,
        AP = JP,
        fP = Object.keys(RP);
      return fP.length === Object.keys(AP).length && fP.every((PP => Object.prototype.hasOwnProperty.call(AP, PP) && SP(RP[PP], AP[PP])))
    }
    RP.d(JP, {
      b: () => fP,
      c: () => AP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);