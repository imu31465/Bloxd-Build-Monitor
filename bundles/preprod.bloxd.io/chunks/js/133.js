export const id = 133;
export const ids = [133, 192];
export const modules = {
  10938: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => fR
    });
    var WI = sI(1934),
      QI = sI(30),
      TI = sI(6187),
      eI = sI(73),
      gI = sI(1825);
    var MI = sI(2452),
      OI = sI(1918),
      lI = sI(1703),
      AI = sI(1468),
      cI = sI(10947),
      zI = sI(10952),
      JI = sI(6078),
      qI = sI(197),
      XI = sI(1394),
      wI = sI(1463),
      EI = sI(35),
      kI = sI(1517),
      bI = sI(2200),
      xI = sI(117),
      SI = sI(1672),
      HI = sI(1813),
      pI = sI(5387),
      vI = sI(6024),
      KI = sI(5772),
      rI = sI(5706),
      dI = sI(5179),
      jI = sI(3737),
      nI = sI(1697),
      ZI = sI(10964),
      LI = sI(1012),
      CI = sI(1504),
      FI = sI(1326),
      iI = sI(5726),
      mI = sI(1498),
      VI = sI(5229),
      DI = sI(2784),
      BI = sI(5109),
      tI = sI(1710),
      fI = sI(1845),
      YI = sI(6645),
      UI = sI(1895),
      GI = sI(10968),
      uI = sI(4752),
      NI = sI(1575);

    function aI() {
      (0, eI.useEffect)((() => {
        uI.g.skipPlayWait()
      }), [])
    }

    function oI(II) {
      let {
        onApply: RI,
        onSkip: sI
      } = II;
      const {
        t: WI
      } = (0, AI.H)();
      return aI(), (0, NI.jsx)(tI.k, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, NI.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [WI("customTexturePack:downloadPrompt"), (0, NI.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: WI("customTexturePack:authorWarning")
          }), (0, NI.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: WI("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: RI
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: sI
        }
      })
    }

    function PI(II) {
      let {
        onRetry: RI,
        onSkip: sI
      } = II;
      return aI(), (0, NI.jsx)(tI.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: RI
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: sI
        }
      })
    }
    async function yI(II, RI) {
      let sI = !1;
      const WI = lI.NotificationProvider.showCustomPopup({
          body: RI => II((() => {
            sI = !0, RI()
          }), RI),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        QI = () => {
          WI.tearDownNotification()
        };
      return null === RI || void 0 === RI || RI.addEventListener("abort", QI, {
        once: !0
      }), await WI.getResult(), null === RI || void 0 === RI || RI.removeEventListener("abort", QI), sI && !(null !== RI && void 0 !== RI && RI.aborted)
    }

    function hI(II) {
      return yI(((II, RI) => (0, NI.jsx)(PI, {
        onRetry: II,
        onSkip: RI
      })), II)
    }

    function IR() {
      return yI(((II, RI) => (0, NI.jsx)(oI, {
        onApply: II,
        onSkip: RI
      })))
    }
    IR.failed = (II, RI) => (0, UI.d)(RI) ? Promise.resolve(!1) : hI();
    let RR = {
      wanted: !1
    };
    let sR = null;

    function WR(II) {
      II.setGamePackConfirm(IR), sR = II
    }
    var QR = sI(2763),
      TR = sI(43),
      eR = sI(5191),
      gR = sI(6715);
    const MR = 1e4;
    async function OR(II, RI) {
      const sI = await (0, YI.d)(RI);
      if (sI) return {
        pack: sI,
        key: RI
      };
      const WI = await XI.userContextManager.getCurrentUserContext(),
        QI = (await UI.c.getGame(WI, II, !0)).customTexturePackKey;
      if (!QI) return null;
      const TI = await (0, YI.d)(QI);
      if (!TI) throw new Error("The texture pack could not be found");
      return {
        pack: TI,
        key: QI
      }
    }

    function lR(II) {
      let {
        schematicId: RI,
        texturePackKey: sI,
        fetched: WI,
        onClose: QI
      } = II;
      const [TI, gI] = (0, eI.useState)("prompt"), [MI, OI] = (0, eI.useState)(null), lI = (0, QR.b)();

      function AI() {
        QI()
      }
      return "prompt" === TI ? (0, NI.jsx)(oI, {
        onApply: async function() {
          gI("downloading");
          try {
            const II = null !== WI && void 0 !== WI ? WI : await OR(RI, sI);
            if (!lI.current) return;
            if (!II) return void QI();
            if ((0, VI.l)(II.pack)) return void gI("refused");
            const TI = BI.c.toJson(),
              eI = BI.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (BI.c.setFromJson(II.pack, "customGame"), await BI.c.saveTemporaryTexturePack(II.key), lI.current) return void(0, bI.reloadBloxd)();
            BI.c.setFromJson(TI, eI), await (0, eR.j)(TR.i)
          } catch (II) {
            OI(II instanceof Error ? II.message : String(II)), gI("error")
          }
        },
        onSkip: AI
      }) : "downloading" === TI ? (0, NI.jsx)(tI.k, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, NI.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, NI.jsx)(fI.b, {
            showFace: !0
          })
        })
      }) : "error" === TI ? (0, NI.jsx)(tI.k, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: MI,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: AI
        }
      }) : "refused" === TI ? (0, NI.jsx)(tI.k, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: AI
        }
      }) : null
    }
    async function AR(II, RI) {
      await BI.c.indexedDbValuesAreLoaded();
      const sI = await XI.userContextManager.getCurrentUserContext(),
        WI = (0, FI.o)(II);
      let QI;
      try {
        QI = await (0, YI.g)(sI, WI)
      } catch (OI) {
        return console.error("Failed to get game", OI), void(null !== RI && void 0 !== RI && RI.aborted || (0, UI.d)(OI) || BI.c.isUsingCustomGameTexturePack(WI) || !await hI(RI) || await AR(II, RI))
      }
      if (null !== RI && void 0 !== RI && RI.aborted) return;
      const TI = QI.customTexturePackKey;
      if (!TI) return void(BI.c.isUsingTemporaryTexturePack() && ((0, bI.reloadBloxd)(), await new Promise((() => {}))));
      if (BI.c.isUsingTemporaryTexturePack() && BI.c.getTemporaryTexturePackSource() === TI) return;
      let eI;
      if (!BI.c.isUsingTemporaryTexturePack() && BI.c.getId() === DI.n.CUSTOM) {
        let II, sI;
        try {
          II = await Promise.race([OR(WI, TI), new Promise((II => {
            sI = window.setTimeout(II, MR)
          }))])
        } catch (OI) {
          console.error("Failed to fetch the game's texture pack to compare", OI)
        } finally {
          window.clearTimeout(sI)
        }
        if (null !== RI && void 0 !== RI && RI.aborted || null === II) return;
        if (void 0 !== II && !(0, VI.l)(II.pack) && (0, gR.d)(II.pack, BI.c.toJson())) return void BI.c.noteOwnPackIsGamePack(II.key);
        eI = II
      }
      const gI = lI.NotificationProvider.showCustomPopup({
          body: II => (0, NI.jsx)(lR, {
            schematicId: WI,
            texturePackKey: TI,
            fetched: eI,
            onClose: II
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        MI = () => {
          gI.tearDownNotification()
        };
      null === RI || void 0 === RI || RI.addEventListener("abort", MI, {
        once: !0
      }), await gI.getResult(), null === RI || void 0 === RI || RI.removeEventListener("abort", MI)
    }
    var cR = sI(10983),
      zR = sI(5695),
      JR = sI(2281),
      qR = sI(10974),
      XR = sI(2254),
      wR = sI(10985),
      ER = sI(2768),
      kR = sI(10987),
      bR = sI(5446);
    class xR extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var SR = sI(6250),
      HR = sI(10991),
      pR = sI(1605),
      vR = sI(2192),
      KR = sI(777),
      rR = sI(10999),
      dR = sI(936),
      jR = sI(1887),
      nR = sI(952),
      ZR = sI(2820),
      LR = sI(329);

    function CR() {
      !(0, LR.h)("portrait_fov_v1") && (0, nR.e)() && ((0, LR.k)("portrait_fov_v1"), (0, ZR.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, jR.flushClientAnalyticsEvents)())
    }
    var FR = sI(928);

    function iR(II, RI) {
      let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, ZI.i)();
      return (0, ZI.f)((0, nI.c)(II, RI), sI)
    }

    function mR() {
      const II = QI.b.get("clientEscMenuOptions");
      MI.gameBridge.send("setLookSensitivity", QI.b.get("isTouchScreen") ? (0, dR.N)(II) : II.mouseSensitivity)
    }
    const VR = 45e3;

    function DR(II) {
      if (null === II || void 0 === II || !II.isError()) return !1;
      const RI = II.asError();
      return RI.code === qI.k.REQUEST_TO_MATCHMAKING && !(0, vR.b)(RI.debugResult.error)
    }

    function BR(II) {
      return !0 === (null === II || void 0 === II ? void 0 : II.isError()) && !0 === II.asError().debugResult.serverWaitEnded
    }
    async function tR(II, RI, sI, WI) {
      const eI = (0, SR.E)(RI);
      async function gI(II, RI, sI, gI) {
        if (gI.aborted) return null;
        null === QI.b.get("gameEntrySource") && (0, QI.j)("directPlayUrl"), KR.H && (0, GI.loadWasmPlay)().catch((() => {})), QI.b.set({
          gameState: "findingLobby"
        }), EI.m.QA("loadingScreenState", "loadingPage:findingLobby");
        const OI = await XI.userContextManager.getCurrentUserContext();
        MI.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: RI,
          discordContext: II instanceof CI.d ? II.getSerialisableParams() : null
        });
        const lI = uI.g.playInputAt();
        (0, JR.i)(null !== lI && void 0 !== lI ? lI : performance.now()), WI.fromTap = null !== lI, WI.mark("phase_join_started");
        const AI = await async function(II, RI, sI, WI, QI, eI, gI) {
          try {
            await (0, FR.o)(TI.reqLibsLoadedPromise, VR, "Required libraries timed out")
          } catch (MI) {
            const II = MI instanceof FR.i ? `Required libraries still loading after ${VR/1e3} s: ${(0,TI.requiredLibsPending)().join(", ")}` : MI.toString();
            return kI.b.errorWithCode(II, qI.k.LOAD_REQUIRED_LIBS, {
              error: MI,
              severity: "medium"
            })
          }
          return EI.m.QA("matchmakeAndPlayStepCompleted", {
            step: qI.k.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), gI.mark("phase_libs"), (0, TI.matchmakeAndPlayMaybeUnloaded)(II, RI, sI, WI, QI, eI, gI)
        }(II, RI, sI, OI, gI, eI, WI), cI = AI.isError() ? AI.asError() : null;
        if (gI.aborted) return cI && (0, wR.d)(AI), MI.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== cI && void 0 !== cI && cI.debugResult.AI) return console.log("Join cancelled:", cI.message), null;
        if (cI) return AI;
        const {
          gameNameWithVariation: zI,
          lobbyName: JI
        } = AI.getValue();
        return mR(), (0, pR.ab)().setGameViewShown(!0), OI.recordJoin(zI, JI), (0, iI.h)(zI), (0, SI.J)(), AI
      }
      return eI && (0, QI.j)("updateRejoin"), (0, ER.l)((async QI => {
        WI.mark("phase_prepared");
        const TI = wI.i.waitOnCheckFromPlay();
        try {
          var OI;
          let WI = II,
            TI = await gI(WI, RI, sI, QI);
          for (let II = 0; eI && II < SR.g; II++) {
            if (BR(TI)) {
              if ("string" !== typeof WI || !(0, mI.L)(WI)) break;
              II = SR.g - 1, (0, HR.j)(QI)
            }
            if (!DR(TI) || !await (0, SR.G)((0, SR.m)(II), QI)) break;
            WI = (0, SR.n)(WI, II + 1, "string" === typeof WI && (0, mI.L)(WI)), TI = await gI(WI, RI, sI, QI)
          }
          return null !== (OI = TI) && void 0 !== OI && OI.isError() && (0, wR.d)(TI), TI
        } catch (lI) {
          if ((0, XR.reportClientError)("matchmake_failed", lI, "unexpected"), MI.gameBridge.send("leaveGame", {
              reloadPath: QI.aborted ? null : "/"
            }), QI.aborted) return null;
          throw lI
        } finally {
          TI()
        }
      }), (async II => {
        var sI;
        if (eI) return;
        const WI = (0, SI.C)();
        null !== WI && (await WI, II.aborted) || (null !== (sI = LI.b[RI]) && void 0 !== sI && sI.playAdBeforeMatchmaking ? (uI.g.skipPlayWait(), await new Promise((II => {
          (0, SI.ab)((() => {
            II(!0)
          }), "video_start")
        }))) : (0, SI.ab)((() => {}), "video_start"))
      }))
    }

    function fR() {
      const {
        t: II
      } = (0, AI.H)(), RI = (0, OI.useNavigatePreserveSearch)(), sI = (0, WI.w)(), wI = (0, WI.E)(), nI = (0, eI.useRef)({
        t: II,
        navigate: RI
      });
      nI.current = {
        t: II,
        navigate: RI
      };
      const CI = (0, eI.useRef)("");
      CI.current = sI.pathname + sI.search;
      const {
        gameState: iI,
        clientEscMenuOptions: VI
      } = (0, QI.n)(["gameState", "clientEscMenuOptions"]), DI = (0, eI.useRef)(null), BI = (0, eI.useRef)(!1), tI = (0, eI.useRef)(!1), [fI, YI] = (0, eI.useState)(0);
      var UI;
      (0, gI.g)(pR.b, (() => {
        tI.current = !0, YI((II => II + 1))
      })), (0, eI.useEffect)((() => () => {
        EI.m.QA("leftPlayPage")
      }), []), (0, ER.p)(), (0, ER.r)(), UI = KR.H, (0, eI.useEffect)((() => {
        if (!UI) return;
        let II = !0;
        return (0, GI.loadWasmPlay)().then((RI => {
          II && WR(RI)
        })).catch((() => {})), () => {
          var RI;
          II = !1, RR.wanted = !1, null === (RI = sR) || void 0 === RI || RI.setGamePackConfirm(null), sR = null
        }
      }), [UI]), (0, eI.useEffect)((() => {
        var II, RI, WI;
        (0, TI.needGameClientNow)();
        const eI = tI.current;
        tI.current = !1;
        const {
          t: gI,
          navigate: AI
        } = nI.current, HI = (0, cR.c)(wI, sI.search);
        if (wI.lobbyName && !new URLSearchParams(sI.search).has("lobby")) return void AI(iR(HI.gameNameWithVariation, HI.lobbyName), {
          replace: !0
        });
        let pI = Promise.resolve({
          shouldMatchmake: !0
        });
        const iI = new AbortController;
        if ("/play/discord-custom-lobby" === sI.pathname) {
          const II = QI.b.get("discordContext");
          if (!II) return void AI("/");
          pI = JI.c.setupDiscordLobby(II, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: II
          }))).catch((RI => (console.error("Failed to setup discord lobby", RI), {
            shouldMatchmake: !1,
            discordContext: II
          })))
        } else if (!HI.gameNameWithVariation || !(0, mI.I)(HI.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${HI.gameNameWithVariation}`), void AI(-1);
        const VI = DI.current;
        if (!eI && null !== VI && HI.gameNameWithVariation === VI.gameNameWithVariation && HI.lobbyName === VI.lobbyName) return;
        if (MI.gameBridge.latest("connectedGame").replay) return void(0, ER.h)(null);
        if ("releaseCountdown" === (null === (II = (0, jI.e)(HI.gameNameWithVariation)) || void 0 === II ? void 0 : II.type)) return console.error(`Game hasn't been released yet: ${HI.gameNameWithVariation}`), void AI(-1);
        const fI = BI.current;
        BI.current = !1, (0, SI.E)(), QI.b.set({
          gameState: "loadingScreen"
        });
        const YI = function() {
            RR.wanted = !1;
            const II = {
              wanted: !0
            };
            return RR = II, () => II.wanted
          }(),
          UI = new qR.e,
          aI = HI.gameNameWithVariation,
          oI = void 0 !== aI && (0, FI.k)(aI);
        let PI = Promise.resolve();
        if (aI && (KR.H || oI)) {
          const II = (KR.H ? Promise.all([(0, GI.loadWasmPlay)(), XI.userContextManager.getCurrentUserContext()]).then((II => {
            let [RI, sI] = II;
            if (UI.mark("phase_pack_begin"), YI()) return WR(RI), RI.packForGame(aI, sI, YI)
          })) : AR(aI, iI.signal)).catch((II => {
            console.error("Failed to check for custom texture pack", II)
          })).then((() => {
            UI.mark("phase_pack")
          }));
          PI = II;
          const RI = KR.H && !oI ? (0, GI.loadWasmPlay)().catch((() => {})) : II,
            sI = pI;
          pI = RI.then((() => sI))
        }
        KR.H && (0, rR.g)(PI);
        const yI = {
          wasm: KR.H,
          game: HI.gameNameWithVariation,
          custom: oI,
          lobbyName: null !== (RI = HI.lobbyName) && void 0 !== RI ? RI : null,
          direct: null !== HI.directJoinVmUrl && void 0 !== HI.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === sI.pathname,
          adBeforeMatchmaking: void 0 !== aI && !0 === (null === (WI = LI.b[aI]) || void 0 === WI ? void 0 : WI.playAdBeforeMatchmaking),
          afterAnother: null !== DI.current || (0, ER.d)()
        };
        (0, kR.l)(null), (0, bR.c)();
        const hI = !(IR = yI).wasm || void 0 === IR.game || IR.custom || IR.direct || IR.discord || IR.adBeforeMatchmaking || IR.afterAnother ? null : () => {
          (0, JR.g)(function() {
            var II;
            return null !== (II = uI.g.playInputAt()) && void 0 !== II ? II : performance.now()
          }()),
          function(II, RI, sI, WI) {
            const QI = (0, kR.h)();
            TI.matchmakingLibrariesPromise.then((II => {
              var sI;
              null === (sI = II.loadGameAheadOfCode) || void 0 === sI || sI.call(II, RI, WI)
            })).catch((() => {})), (0, kR.l)({
              key: (0, kR.g)(II, RI),
              settled: Promise.all([TI.matchmakingLibrariesPromise, XI.userContextManager.getCurrentUserContext()]).then((WI => {
                let [TI, eI] = WI;
                if ((0, kR.h)() !== QI) throw new xR;
                if (void 0 === TI.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return sI.mark("phase_ahead_sent"), TI.matchmakeForAhead(II, RI, eI).then((II => (sI.mark("phase_ahead_answered", II.at), II)))
              })).catch((II => ({
                result: II instanceof xR ? kI.b.errorWithCode(II.message, qI.k.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  AI: !0
                }) : kI.b.errorWithCode(String(II), qI.k.REQUEST_TO_MATCHMAKING, {
                  error: II,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(yI.lobbyName, yI.game, UI, gR)
        };
        var IR;
        const sR = null !== DI.current;
        DI.current = null, (0, ER.h)(null);
        const QR = () => {
          fI ? (0, OI.navigateToHomePage)() : (BI.current = sR, AI(-1))
        };
        let TR = !1;
        const eR = sI.pathname + sI.search,
          gR = () => !TR && CI.current === eR;
        return (0, kR.e)(pI, hI, (II => {
          let {
            shouldMatchmake: RI,
            discordContext: sI
          } = II;
          gR() && (UI.mark("phase_gate"), RI ? tR(null !== sI && void 0 !== sI ? sI : HI.lobbyName, sI ? "classic" : HI.gameNameWithVariation, HI.directJoinVmUrl, UI).then((II => {
            if (null !== II && gR())
              if (II.isError()) {
                var RI, sI;
                const WI = II.asError(),
                  TI = null !== (RI = WI.debugResult.severity) && void 0 !== RI ? RI : "high";
                if (EI.m.QA("joinFailed", {
                    step: null !== (sI = WI.code) && void 0 !== sI ? sI : null,
                    severity: TI
                  }), (0, vR.b)(WI.debugResult.error)) return void vR.d.reload();
                if (WI.code === qI.k.SHADER_PACK) return void(0, zR.b)(WI.message, AI);
                const eI = QI.b.get("gameEntrySource"),
                  OI = (0, ZI.i)(),
                  JI = WI.code === qI.k.INITIALISE_WEBGL ? (0, KI.e)() : null,
                  {
                    error: XI
                  } = WI.debugResult;
                let wI;
                if ((0, zI.e)(gI, WI)) wI = Promise.resolve(!1);
                else if (null !== JI) wI = (0, KI.o)(JI);
                else if (XI instanceof dI.n) wI = (0, rI.f)(XI);
                else {
                  let II;
                  switch (TI) {
                    case "low":
                      II = "face-diagonal-mouth";
                      break;
                    case "medium":
                      II = "face-worried";
                      break;
                    case "high":
                      II = "face-dizzy"
                  }
                  const RI = XI instanceof FR.i;
                  let sI = (0, cI.e)(WI.message);
                  RI ? sI = gI("general:gameFilesStalled") : WI.debugResult.gameServerUnreachable && (sI = gI((0, xI.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  wI = lI.NotificationProvider.showPromptPopup({
                    icon: II,
                    title: qI.D[WI.code],
                    subtitle: (0, NI.jsxs)(NI.Fragment, {
                      children: [sI, XI instanceof Error && !RI && (0, NI.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, NI.jsx)(vI.c, {
                          errorString: XI.stack
                        })
                      })]
                    }),
                    confirmText: gI("general:tryAgain"),
                    cancelText: gI("general:cancel")
                  }).getResult().then((II => !0 === II))
                }
                wI.then((II => {
                  if (II) {
                    (0, QI.j)(eI);
                    const II = iR(HI.gameNameWithVariation, HI.lobbyName, OI);
                    "low" === TI ? AI(II) : (0, bI.reloadBloxd)(II)
                  }
                })), MI.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), QR()
              } else {
                const {
                  gameNameWithVariation: RI,
                  lobbyName: sI
                } = II.getValue();
                DI.current = {
                  gameNameWithVariation: RI,
                  lobbyName: sI
                };
                const WI = iR(RI, sI);
                AI(WI, {
                  replace: !0
                })
              }
          })).catch((II => {
            if (!gR()) return;
            EI.m.QA("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const RI = (0, ZI.i)();
            lI.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, NI.jsxs)(NI.Fragment, {
                children: [gI("homePage:pleaseCopyError"), (0, NI.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, NI.jsx)(vI.c, {
                    errorString: II.stack
                  })
                })]
              }),
              confirmText: gI("general:tryAgain"),
              cancelText: gI("general:cancel")
            }).getResult().then((II => {
              !0 === II && (0, bI.reloadBloxd)(iR(HI.gameNameWithVariation, HI.lobbyName, RI))
            })), QR()
          })) : AI(-1))
        }), gR), () => {
          TR = !0, iI.abort()
        }
      }), [wI, sI.search, sI.pathname, fI]), (0, eI.useEffect)((() => {
        const II = "inGame" === iI && (0, pI.o)();
        VI.disableFullscreen && (0, HI.e)() ? (0, HI.k)() : VI.disableFullscreen || !(0, HI.g)() || II || (0, HI.t)({
          automatic: !0
        })
      }), [iI, VI]), (0, eI.useEffect)((() => {
        "inGame" === iI && mR()
      }), [iI, VI]), (0, eI.useEffect)((() => {
        if ("inGame" !== iI) return;
        const II = (0, dR.O)(mR),
          RI = ((0, dR.E)() && CR(), (0, dR.O)((II => {
            II && CR()
          })));
        return () => {
          II(), RI()
        }
      }), [iI]), (0, eI.useEffect)((() => {
        "inGame" !== iI && QI.b.set({
          openInGameMenuName: null
        })
      }), [iI]);
      const aI = function(II) {
        const RI = (0, QI.f)(II),
          [sI, WI] = (0, eI.useState)(0),
          [TI, MI] = (0, eI.useState)(!1);
        (0, gI.g)("gameJoined", (() => {
          (0, QI.f)(QI.b.get("gameState")) && (WI((II => II + 1)), MI(!0))
        })), (0, eI.useEffect)((() => {
          RI || MI(!1)
        }), [RI]);
        const OI = "inGame" === II;
        return {
          mounted: OI || RI && TI,
          shown: OI,
          key: sI
        }
      }(iI);
      return (0, NI.jsx)(NI.Fragment, {
        children: aI.mounted && (0, NI.jsx)(TI.InGameUi, {
          shown: aI.shown
        }, aI.key)
      })
    }
  },
  6645: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => TI
    });
    var WI = sI(1475),
      QI = sI(1895);
    async function TI(II, RI) {
      try {
        return await QI.c.getGame(II, RI, !0)
      } catch (sI) {
        if ((0, QI.d)(sI)) throw sI;
        return console.error("Failed to get game, asking again", sI), await QI.c.getGame(II, RI, !0)
      }
    }
    async function eI(II) {
      const RI = await fetch(`${WI.clientSideServerUrls.s3Url}/${II}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RI.status || 403 === RI.status) return null;
      if (!RI.ok) throw new Error(`Failed to download the texture pack (${RI.status})`);
      return await RI.json()
    }
  },
  10952: (II, RI, sI) => {
    sI.d(RI, {
      e: () => XI,
      i: () => wI
    });
    var WI = sI(197),
      QI = sI(237),
      TI = sI(1326),
      eI = sI(1339),
      gI = sI(1498),
      MI = sI(2452),
      OI = sI(3737),
      lI = sI(1895),
      AI = sI(1703),
      cI = sI(1394),
      zI = sI(10959),
      JI = sI(1918),
      qI = sI(1954);

    function XI(II, RI) {
      const sI = !0 === RI.debugResult.gameRefused,
        TI = sI || RI.code === WI.k.REQUEST_TO_MATCHMAKING ? (0, zI.j)(RI.message) : null;
      if (null !== TI) return xI(II, II((0, zI.l)(TI)), II(zI.k[TI])), !0;
      if (sI) return async function(II) {
        const {
          gameNameWithVariation: RI,
          lobbyName: sI,
          shownLobbyName: WI
        } = MI.gameBridge.latest("connectedGame"), QI = "classic" === RI && (0, gI.F)(sI) ? WI : await (0, OI.d)(II, RI, sI);
        return "" !== QI ? II("general:cantJoinGame", {
          game: QI
        }) : II("general:cantJoinThisGame")
      }(II).then((sI => {
        xI(II, sI, RI.message)
      })), !0;
      const {
        joinFailure: eI
      } = RI.debugResult, lI = "refused" === (null === eI || void 0 === eI ? void 0 : eI.at) ? eI.code : null;
      return lI === QI.e.schematicNotPublished.code ? (async function(II, RI) {
        const sI = EI(),
          WI = await bI(sI);
        if (null === WI || WI.gamePublished || !await async function(II) {
            const RI = await cI.userContextManager.getCurrentUserContext();
            return !RI.playerHasRank("developer") || RI.getPlayerName() === II.owner.name
          }(WI)) return void xI(II, II("general:cantJoinThisGame"), RI);
        await kI(II, "rocket-launch", II("studio:gameNotPublishedTitle", {
          game: WI.name
        }), II("studio:publishInStudio"), sI)
      }(II, RI.message), !0) : (lI === QI.e.schematicBanned.code || lI === QI.e.customGameTakenDown.code) && (bI(EI()).then((RI => {
        wI(II, RI)
      })), !0)
    }

    function wI(II, RI) {
      !0 !== (null === RI || void 0 === RI ? void 0 : RI.takenDown) ? xI(II, II("general:cantJoinThisGame"), QI.e.customGameTakenDown.text) : kI(II, "lock", II("studio:gameTakenDownTitle", {
        game: RI.name
      }), II("studio:viewInStudio"), RI.schematicId)
    }

    function EI() {
      return (0, TI.o)(MI.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function kI(II, RI, sI, WI, QI) {
      !0 === await AI.NotificationProvider.showPromptPopup({
        icon: RI,
        title: sI,
        confirmText: WI,
        cancelText: II("general:cancel")
      }).getResult() && (0, JI.navigatePreserveSearch)((0, qI.t)((0, eI.d)(QI), "manage"))
    }
    async function bI(II) {
      try {
        return await lI.c.getGame(await cI.userContextManager.getCurrentUserContext(), II, !0)
      } catch (RI) {
        return (0, lI.d)(RI) || console.error(`Failed to get game ${II}`, RI), null
      }
    }

    function xI(II, RI, sI) {
      AI.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: RI,
        subtitle: sI,
        confirmText: II("general:ok"),
        cancelText: ""
      })
    }
  },
  10983: (II, RI, sI) => {
    sI.d(RI, {
      c: () => eI
    });
    var WI = sI(1697),
      QI = sI(1498),
      TI = sI(744);

    function eI(II) {
      return II = function(II, RI) {
        var sI;
        const WI = new URLSearchParams(RI),
          QI = WI.get("lobby"),
          TI = WI.get("vm"),
          eI = null !== (sI = QI) && void 0 !== sI ? sI : II.lobbyName,
          gI = null !== TI && void 0 !== TI ? TI : II.directJoinVmUrl;
        if (eI === II.lobbyName && gI === II.directJoinVmUrl) return II;
        return {
          ...II,
          lobbyName: eI,
          directJoinVmUrl: gI
        }
      }(II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), II = function(II) {
        if ((0, TI.L)(II.directJoinVmUrl)) return II;
        const RI = (0, QI.Y)(II.directJoinVmUrl);
        null === RI && (II.directJoinVmUrl = void 0);
        return II
      }(II = function(II) {
        if ((0, TI.L)(II.gameNameWithVariation)) return II;
        return II.gameNameWithVariation = (0, WI.k)(II.gameNameWithVariation), II
      }(II))
    }
  },
  10974: (II, RI, sI) => {
    sI.d(RI, {
      e: () => QI,
      h: () => eI
    });
    var WI = sI(226);
    class QI {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(II) || this.marks.set(II, RI)
      }
      marked() {
        return WI.P.flatMap((II => {
          var RI;
          const sI = null !== (RI = this.marks.get(II)) && void 0 !== RI ? RI : TI.marks.get(II);
          return void 0 === sI ? [] : [
            [II, sI]
          ]
        }))
      }
    }
    const TI = new QI;

    function eI(II) {
      TI.mark(II)
    }
  },
  10964: (II, RI, sI) => {
    sI.d(RI, {
      b: () => qI,
      f: () => JI,
      i: () => zI,
      m: () => cI
    });
    const WI = {
      reason: "matchNotKept"
    };
    const QI = "replays/m/",
      TI = "A-Za-z0-9_",
      eI = new RegExp(`^${QI.replace(/\//g,"\\/")}\\d{8}\\/[${TI}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var gI = sI(197),
      MI = sI(1895),
      OI = sI(133),
      lI = sI(1394),
      AI = sI(10966);

    function cI() {
      const II = OI.currentUrl.getSearchParam(OI.MATCH_REPLAY_PARAM);
      return null === II ? null : (OI.currentUrl.removeSearchParam(OI.MATCH_REPLAY_PARAM), function(II) {
        return "string" === typeof II && eI.test(II)
      }(II) ? II : null)
    }

    function zI() {
      return OI.currentUrl.getSearchParam(OI.MATCH_REPLAY_PARAM)
    }

    function JI(II) {
      let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zI();
      if (null === RI) return II;
      const sI = new URL(II, window.location.origin);
      return sI.searchParams.set(OI.MATCH_REPLAY_PARAM, RI), sI.pathname + sI.search + sI.hash
    }
    async function qI(II) {
      (0, AI.h)(AI.d.matchDownloading);
      try {
        return {
          bytes: await MI.c.getMatchReplay(await lI.userContextManager.getCurrentUserContext(), II),
          source: {
            fileName: II.slice(II.lastIndexOf("/") + 1)
          }
        }
      } catch (sI) {
        const II = sI instanceof gI.c && 435 === sI.httpCode && ("object" === typeof(RI = sI.responseBody) && null !== RI && RI.reason === WI.reason) ? AI.d.matchNotKept : AI.d.matchDownloadFailed;
        throw new Error(II.text, {
          cause: sI
        })
      } finally {
        (0, AI.g)(AI.d.matchDownloading)
      }
      var RI
    }
  },
  10966: (II, RI, sI) => {
    sI.d(RI, {
      d: () => eI,
      g: () => OI,
      h: () => lI,
      k: () => MI
    });
    var WI = sI(35);
    const QI = 1500,
      TI = 1e3,
      eI = {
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
      gI = new Set(Object.values(eI).filter((II => "Error" === II.type)).map((II => II.text)));

    function MI(II) {
      return II instanceof Error && gI.has(II.message) ? II.message : void 0
    }

    function OI(II) {
      WI.m.QA("hideBottomMessage", II.text)
    }

    function lI(II) {
      var RI;
      const sI = null !== (RI = II.timeoutMs) && void 0 !== RI ? RI : "Error" === II.type ? QI : TI;
      WI.m.QA("showBottomMessage", {
        message: II.text,
        timeoutLength: sI,
        type: II.type
      })
    }
  },
  10999: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => QI
    });
    let WI = Promise.resolve();

    function QI(II) {
      WI = II
    }

    function TI() {
      return WI
    }
  },
  10987: (II, RI, sI) => {
    sI.d(RI, {
      e: () => OI,
      g: () => TI,
      h: () => gI,
      l: () => eI,
      n: () => MI
    });
    let WI = null,
      QI = 0;

    function TI(II, RI) {
      return `${RI}\n${null!==II&&void 0!==II?II:""}`
    }

    function eI(II) {
      null === II && QI++, WI = II
    }

    function gI() {
      return QI
    }

    function MI(II) {
      const RI = WI;
      return WI = null, null !== RI && RI.key === II ? RI.settled : null
    }

    function OI(II, RI, sI, WI) {
      let QI = !1;
      const TI = () => {
        null !== RI && !QI && WI() && (QI = !0, RI())
      };
      null !== RI && setTimeout(TI, 0), II.then((II => {
        TI(), sI(II)
      }))
    }
  },
  10968: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      importClientLoad: () => AI,
      loadWasmPlay: () => JI,
      loadWasmPlayAhead: () => qI,
      loadWasmPreviews: () => XI
    });
    var WI = sI(5109),
      QI = sI(3469),
      TI = sI(2770),
      eI = sI(6165),
      gI = sI(5471),
      MI = sI(6195),
      OI = sI(10974);
    let lI = null;

    function AI() {
      return Promise.all([sI.e(99), sI.e(116), sI.e(142), sI.e(266), sI.e(160), sI.e(159), sI.e(271), sI.e(78)]).then((() => sI(44282)))
    }

    function cI() {
      return Promise.all([sI.e(95), sI.e(99), sI.e(116), sI.e(142), sI.e(266), sI.e(160), sI.e(159), sI.e(241), sI.e(188), sI.e(268), sI.e(114), sI.e(255), sI.e(271), sI.e(83)]).then((() => sI(44310)))
    }

    function zI() {
      Promise.all([sI.e(92), sI.e(96), sI.e(93), sI.e(97), sI.e(94), sI.e(95), sI.e(116), sI.e(113), sI.e(334), sI.e(335), sI.e(226), sI.e(307), sI.e(255), sI.e(60)]).then((() => sI(44456))).catch((() => {}))
    }

    function JI() {
      return eI.e.cancelDownloadForJoin(), (0, gI.b)(), (0, QI.e)(), (0, MI.f)(), (0, TI.j)(), zI(), AI().then((II => {
        let {
          startJoinLoad: RI
        } = II;
        RI()
      }), (() => {})), lI ??= cI().then((II => ((0, OI.h)("phase_chunk"), II.startWasmPlay(), (0, OI.h)("phase_start"), II.followPageUiPack((II => {
        WI.c.showGamePack(II)
      })), II)), (II => {
        throw lI = null, II
      })), lI
    }

    function qI() {
      return zI(), sI.e(135).then((() => sI(44492))).catch((() => {})), cI().then((() => {
        (0, OI.h)("phase_chunk")
      }))
    }

    function XI() {
      return cI().then((II => {
        II.startWasmPreviews(), II.prefetchWasmPreviews()
      }))
    }
  },
  10985: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      d: () => lI
    });
    var WI = sI(197),
      QI = sI(2254),
      TI = sI(5179),
      eI = sI(5698),
      gI = sI(2192);
    const MI = new WeakSet;

    function OI(II) {
      return !0 !== II.AI && !(0, gI.b)(II.error)
    }

    function lI(II) {
      const RI = II.asError(),
        {
          debugResult: sI
        } = RI;
      if (MI.has(sI) || !OI(sI)) return;
      MI.add(sI), console.log("Failed to join lobby:", RI.message);
      const gI = "timedOut" === sI.gameServerUnreachable;
      (0, QI.reportClientError)("matchmake_failed", RI.message, gI ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : WI.k[RI.code]);
      const {
        error: lI
      } = sI;
      if (lI instanceof TI.n && "default" !== lI.packSource) {
        const II = (0, eI.h)("js", "game" === lI.packSource ? "game" : "page", (0, eI.l)(lI));
        (0, QI.reportClientError)("texture_pack", lI, II)
      }
    }
  },
  10959: (II, RI, sI) => {
    sI.d(RI, {
      d: () => TI,
      g: () => eI,
      j: () => gI,
      k: () => OI,
      l: () => MI
    });
    var WI = sI(237),
      QI = sI(6128);

    function TI(II) {
      return eI(II) === WI.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function eI(II) {
      return "object" === typeof II && null !== II ? II.code : void 0
    }

    function gI(II) {
      var RI;
      return null !== (RI = Object.keys(QI.b).find((RI => QI.b[RI] === II))) && void 0 !== RI ? RI : null
    }

    function MI(II) {
      return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const OI = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10947: (II, RI, sI) => {
    sI.d(RI, {
      b: () => OI,
      e: () => MI
    });
    var WI = sI(421);

    function QI(II) {
      if (!II.startsWith("{")) return II;
      let RI;
      try {
        RI = JSON.parse(II)
      } catch {
        return II
      }
      return function(II) {
        if (null === (0, WI.We)(II)) return !1;
        const {
          params: RI
        } = II;
        return void 0 === RI || "object" === typeof RI && null !== RI && Object.values(RI).every((II => "string" === typeof II))
      }(RI) ? RI : II
    }
    var TI = sI(1468),
      eI = sI(1525);

    function gI(II) {
      return (0, TI.B)(eI.e.get().getCurrentLanguageCode(), II.translationKey, II.params)
    }

    function MI(II) {
      const RI = QI(II);
      return "string" === typeof RI ? RI : gI(RI)
    }

    function OI(II) {
      const RI = QI(II);
      return "string" === typeof RI ? RI : gI({
        translationKey: "moderation:kicked",
        params: {
          reason: gI(RI)
        }
      })
    }
  },
  10991: (II, RI, sI) => {
    sI.d(RI, {
      c: () => cI,
      d: () => MI,
      f: () => OI,
      j: () => AI,
      k: () => zI
    });
    var WI = sI(197),
      QI = sI(1517),
      TI = sI(2246);
    const eI = 5e3;

    function gI(II) {
      return II.code !== WI.k.REQUEST_TO_MATCHMAKING || !0 === II.debugResult.AI ? null : void 0 !== II.debugResult.error ? (0, TI.e)(II.debugResult.error) ? "unreachable" : null : II.message === WI.n ? "noServer" : null
    }

    function MI(II, RI) {
      return QI.b.errorWithCode(II, WI.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== RI && Number.isFinite(RI) ? {
          retryAfterMs: RI
        } : {}
      })
    }

    function OI(II) {
      return QI.b.errorWithCode(String(II), WI.k.REQUEST_TO_MATCHMAKING, {
        error: II,
        severity: "medium"
      })
    }
    const lI = new WeakSet;

    function AI(II) {
      lI.add(II)
    }
    class cI {
      constructor(II, RI) {
        this.joinSignal = II, this.onWaiting = RI, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, lI.has(II) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const sI = function(II, RI) {
            let sI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const WI = Math.min(Math.max(II * 2 ** RI, 2e3), 15e3);
            return Math.round(WI * (.75 + .5 * sI()))
          }(II, null === RI ? this.restartWaits : this.transientWaits),
          WI = performance.now();
        let QI;
        return null === RI ? (this.deadline ??= WI + 18e4, QI = this.deadline) : (this.transientDeadline ??= RI + 6e4, QI = this.transientDeadline), WI + sI > QI ? "over" : (null === RI ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(II, RI) {
            if (RI.aborted) return Promise.resolve(!1);
            return new Promise((sI => {
              const WI = () => {
                  clearTimeout(QI), sI(!1)
                },
                QI = setTimeout((() => {
                  RI.removeEventListener("abort", WI), sI(!0)
                }), II);
              RI.addEventListener("abort", WI, {
                once: !0
              })
            }))
          }(sI, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function zI(II, RI, sI) {
      let WI = II,
        TI = !1;
      for (;;) {
        var MI;
        if (!WI.result.isError()) return sI.placed(), WI;
        const II = WI.result.asError(),
          {
            retryAfterMs: OI,
            ...lI
          } = II.debugResult,
          AI = void 0 === OI ? gI(II) : null;
        if (void 0 === OI && null === AI) return WI;
        const cI = await sI.waitToAskAgain(null !== OI && void 0 !== OI ? OI : eI, null === AI ? null : null !== (MI = WI.askedAt) && void 0 !== MI ? MI : WI.at);
        if ("left" === cI) return null;
        if ("over" === cI) {
          if (null !== AI && !TI) return WI;
          return {
            result: QI.b.errorWithCode(II.message, II.code, {
              ...lI,
              serverWaitEnded: !0
            }),
            at: WI.at,
            askedAt: WI.askedAt
          }
        }
        TI ||= null !== AI, WI = await RI("unreachable" === AI)
      }
    }
  },
  6715: (II, RI, sI) => {
    function WI(II, RI) {
      return eI(II, RI)
    }

    function QI(II, RI) {
      return eI(TI(II), TI(RI))
    }

    function TI(II) {
      var RI, sI, WI, QI, TI;
      return {
        textureOverrides: null !== (RI = II.textureOverrides) && void 0 !== RI ? RI : {},
        modelOverrides: null !== (sI = II.modelOverrides) && void 0 !== sI ? sI : {},
        skyBoxes: null !== (WI = II.skyBoxes) && void 0 !== WI ? WI : {},
        customCss: null !== (QI = II.customCss) && void 0 !== QI ? QI : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (TI = II.animations) && void 0 !== TI ? TI : {}
      }
    }

    function eI(II, RI) {
      if (II === RI) return !0;
      if ("object" !== typeof II || "object" !== typeof RI || null === II || null === RI || Array.isArray(II) !== Array.isArray(RI)) return !1;
      const sI = II,
        WI = RI,
        QI = Object.keys(sI);
      return QI.length === Object.keys(WI).length && QI.every((II => Object.prototype.hasOwnProperty.call(WI, II) && eI(sI[II], WI[II])))
    }
    sI.d(RI, {
      d: () => QI,
      f: () => WI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);