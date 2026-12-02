export const id = 129;
export const ids = [129, 187];
export const modules = {
  10684: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => qX
    });
    var tV = PV(1807),
      pV = PV(24),
      fV = PV(6012),
      IV = PV(70),
      SV = PV(1728);
    var gV = PV(2298),
      jV = PV(1799),
      ZV = PV(1634),
      cV = PV(1338),
      bV = PV(10687),
      kV = PV(10694),
      LV = PV(5901),
      TV = PV(185),
      wV = PV(1272),
      nV = PV(1332),
      eV = PV(32),
      sV = PV(1403),
      YV = PV(2068),
      UV = PV(112),
      CV = PV(1551),
      lV = PV(1712),
      EV = PV(5252),
      OV = PV(5836),
      FV = PV(5598),
      KV = PV(5542),
      rV = PV(5060),
      WV = PV(3631),
      dV = PV(1579),
      aV = PV(10705),
      iV = PV(961),
      zV = PV(1382),
      uV = PV(1232),
      vV = PV(5557),
      DV = PV(1379),
      BV = PV(5112),
      QV = PV(2637),
      oV = PV(4986),
      hV = PV(1639),
      qV = PV(1593),
      GV = PV(6433),
      JV = PV(1786),
      NV = PV(10719),
      RV = PV(4658),
      MV = PV(1452);

    function AV() {
      (0, IV.useEffect)((() => {
        RV.h.skipPlayWait()
      }), [])
    }

    function yV(VV) {
      let {
        onApply: XV,
        onSkip: PV
      } = VV;
      const {
        t: tV
      } = (0, cV.F)();
      return AV(), (0, MV.jsx)(hV.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, MV.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [tV("customTexturePack:downloadPrompt"), (0, MV.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: tV("customTexturePack:authorWarning")
          }), (0, MV.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: tV("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: XV
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: PV
        }
      })
    }

    function xV(VV) {
      let {
        onRetry: XV,
        onSkip: PV
      } = VV;
      return AV(), (0, MV.jsx)(hV.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: XV
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: PV
        }
      })
    }
    async function HV(VV, XV) {
      let PV = !1;
      const tV = ZV.NotificationProvider.showCustomPopup({
          body: XV => VV((() => {
            PV = !0, XV()
          }), XV),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        pV = () => {
          tV.tearDownNotification()
        };
      return null === XV || void 0 === XV || XV.addEventListener("abort", pV, {
        once: !0
      }), await tV.getResult(), null === XV || void 0 === XV || XV.removeEventListener("abort", pV), PV && !(null !== XV && void 0 !== XV && XV.aborted)
    }

    function mV(VV) {
      return HV(((VV, XV) => (0, MV.jsx)(xV, {
        onRetry: VV,
        onSkip: XV
      })), VV)
    }

    function VX() {
      return HV(((VV, XV) => (0, MV.jsx)(yV, {
        onApply: VV,
        onSkip: XV
      })))
    }
    VX.failed = (VV, XV) => (0, JV.g)(XV) ? Promise.resolve(!1) : mV();
    let XX = {
      wanted: !1
    };
    let PX = null;

    function tX(VV) {
      VV.setGamePackConfirm(VX), PX = VV
    }
    var pX = PV(2609),
      fX = PV(42),
      IX = PV(5070),
      SX = PV(6493);
    const gX = 1e4;
    async function jX(VV, XV) {
      const PV = await (0, GV.c)(XV);
      if (PV) return {
        pack: PV,
        key: XV
      };
      const tV = await wV.userContextManager.getCurrentUserContext(),
        pV = (await JV.e.getGame(tV, VV, !0)).customTexturePackKey;
      if (!pV) return null;
      const fV = await (0, GV.c)(pV);
      if (!fV) throw new Error("The texture pack could not be found");
      return {
        pack: fV,
        key: pV
      }
    }

    function ZX(VV) {
      let {
        schematicId: XV,
        texturePackKey: PV,
        fetched: tV,
        onClose: pV
      } = VV;
      const [fV, SV] = (0, IV.useState)("prompt"), [gV, jV] = (0, IV.useState)(null), ZV = (0, pX.b)();

      function cV() {
        pV()
      }
      return "prompt" === fV ? (0, MV.jsx)(yV, {
        onApply: async function() {
          SV("downloading");
          try {
            const VV = null !== tV && void 0 !== tV ? tV : await jX(XV, PV);
            if (!ZV.current) return;
            if (!VV) return void pV();
            if ((0, BV.n)(VV.pack)) return void SV("refused");
            const fV = oV.e.toJson(),
              IV = oV.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (oV.e.setFromJson(VV.pack, "customGame"), await oV.e.saveTemporaryTexturePack(VV.key), ZV.current) return void(0, YV.reloadBloxd)();
            oV.e.setFromJson(fV, IV), await (0, IX.p)(fX.i)
          } catch (VV) {
            jV(VV instanceof Error ? VV.message : String(VV)), SV("error")
          }
        },
        onSkip: cV
      }) : "downloading" === fV ? (0, MV.jsx)(hV.i, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, MV.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, MV.jsx)(qV.d, {
            showFace: !0
          })
        })
      }) : "error" === fV ? (0, MV.jsx)(hV.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: gV,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: cV
        }
      }) : "refused" === fV ? (0, MV.jsx)(hV.i, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: cV
        }
      }) : null
    }
    async function cX(VV, XV) {
      await oV.e.indexedDbValuesAreLoaded();
      const PV = await wV.userContextManager.getCurrentUserContext(),
        tV = (0, uV.p)(VV);
      let pV;
      try {
        pV = await (0, GV.d)(PV, tV)
      } catch (jV) {
        return console.error("Failed to get game", jV), void(null !== XV && void 0 !== XV && XV.aborted || (0, JV.g)(jV) || oV.e.isUsingCustomGameTexturePack(tV) || !await mV(XV) || await cX(VV, XV))
      }
      if (null !== XV && void 0 !== XV && XV.aborted) return;
      const fV = pV.customTexturePackKey;
      if (!fV) return void(oV.e.isUsingTemporaryTexturePack() && ((0, YV.reloadBloxd)(), await new Promise((() => {}))));
      if (oV.e.isUsingTemporaryTexturePack() && oV.e.getTemporaryTexturePackSource() === fV) return;
      let IV;
      if (!oV.e.isUsingTemporaryTexturePack() && oV.e.getId() === QV.o.CUSTOM) {
        let VV, PV;
        try {
          VV = await Promise.race([jX(tV, fV), new Promise((VV => {
            PV = window.setTimeout(VV, gX)
          }))])
        } catch (jV) {
          console.error("Failed to fetch the game's texture pack to compare", jV)
        } finally {
          window.clearTimeout(PV)
        }
        if (null !== XV && void 0 !== XV && XV.aborted || null === VV) return;
        if (void 0 !== VV && !(0, BV.n)(VV.pack) && (0, SX.b)(VV.pack, oV.e.toJson())) return void oV.e.noteOwnPackIsGamePack(VV.key);
        IV = VV
      }
      const SV = ZV.NotificationProvider.showCustomPopup({
          body: VV => (0, MV.jsx)(ZX, {
            schematicId: tV,
            texturePackKey: fV,
            fetched: IV,
            onClose: VV
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        gV = () => {
          SV.tearDownNotification()
        };
      null === XV || void 0 === XV || XV.addEventListener("abort", gV, {
        once: !0
      }), await SV.getResult(), null === XV || void 0 === XV || XV.removeEventListener("abort", gV)
    }
    var bX = PV(10733),
      kX = PV(5527),
      LX = PV(2137),
      TX = PV(10725),
      wX = PV(2114),
      nX = PV(10736),
      eX = PV(2619),
      sX = PV(10744),
      YX = PV(5310);
    class UX extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var CX = PV(6061),
      lX = PV(10746),
      EX = PV(1470),
      OX = PV(2062),
      FX = PV(701),
      KX = PV(10755),
      rX = PV(882),
      WX = PV(1780),
      dX = PV(899),
      aX = PV(2675),
      iX = PV(306);

    function zX() {
      !(0, iX.g)("portrait_fov_v1") && (0, dX.h)() && ((0, iX.l)("portrait_fov_v1"), (0, aX.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, WX.flushClientAnalyticsEvents)())
    }
    var uX = PV(873);

    function vX(VV, XV) {
      let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, aV.e)();
      return (0, aV.d)((0, dV.b)(VV, XV), PV)
    }

    function DX() {
      const VV = pV.b.get("clientEscMenuOptions");
      gV.gameBridge.send("setLookSensitivity", pV.b.get("isTouchScreen") ? (0, rX.I)(VV) : VV.mouseSensitivity)
    }
    const BX = 45e3;

    function QX(VV) {
      if (null === VV || void 0 === VV || !VV.isError()) return !1;
      const XV = VV.asError();
      return XV.code === TV.m.REQUEST_TO_MATCHMAKING && !(0, OX.d)(XV.debugResult.error)
    }

    function oX(VV) {
      return !0 === (null === VV || void 0 === VV ? void 0 : VV.isError()) && !0 === VV.asError().debugResult.serverWaitEnded
    }
    async function hX(VV, XV, PV, tV) {
      const IV = (0, CX.K)(XV);
      async function SV(VV, XV, PV, SV) {
        if (SV.aborted) return null;
        null === pV.b.get("gameEntrySource") && (0, pV.j)("directPlayUrl"), FX.F && (0, NV.loadWasmPlay)().catch((() => {})), pV.b.set({
          gameState: "findingLobby"
        }), eV.j.mZ("loadingScreenState", "loadingPage:findingLobby");
        const jV = await wV.userContextManager.getCurrentUserContext();
        gV.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: XV,
          discordContext: VV instanceof zV.f ? VV.getSerialisableParams() : null
        });
        const ZV = RV.h.playInputAt();
        (0, LX.h)(null !== ZV && void 0 !== ZV ? ZV : performance.now()), tV.fromTap = null !== ZV, tV.mark("phase_join_started");
        const cV = await async function(VV, XV, PV, tV, pV, IV, SV) {
          try {
            await (0, uX.i)(fV.reqLibsLoadedPromise, BX, "Required libraries timed out")
          } catch (gV) {
            const VV = gV instanceof uX.d ? `Required libraries still loading after ${BX/1e3} s: ${(0,fV.requiredLibsPending)().join(", ")}` : gV.toString();
            return sV.b.errorWithCode(VV, TV.m.LOAD_REQUIRED_LIBS, {
              error: gV,
              severity: "medium"
            })
          }
          return eV.j.mZ("matchmakeAndPlayStepCompleted", {
            step: TV.m.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), SV.mark("phase_libs"), (0, fV.matchmakeAndPlayMaybeUnloaded)(VV, XV, PV, tV, pV, IV, SV)
        }(VV, XV, PV, jV, SV, IV, tV), bV = cV.isError() ? cV.asError() : null;
        if (SV.aborted) return bV && (0, nX.e)(cV), gV.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== bV && void 0 !== bV && bV.debugResult.iV) return console.log("Join cancelled:", bV.message), null;
        if (bV) return cV;
        const {
          gameNameWithVariation: kV,
          lobbyName: LV
        } = cV.getValue();
        return DX(), (0, EX.O)().setGameViewShown(!0), jV.recordJoin(kV, LV), (0, vV.c)(kV), (0, CV.L)(), cV
      }
      return IV && (0, pV.j)("updateRejoin"), (0, eX.j)((async pV => {
        tV.mark("phase_prepared");
        const fV = nV.l.waitOnCheckFromPlay();
        try {
          var jV;
          let tV = VV,
            fV = await SV(tV, XV, PV, pV);
          for (let VV = 0; IV && VV < CX.h; VV++) {
            if (oX(fV)) {
              if ("string" !== typeof tV || !(0, DV.G)(tV)) break;
              VV = CX.h - 1, (0, lX.h)(pV)
            }
            if (!QX(fV) || !await (0, CX.N)((0, CX.p)(VV), pV)) break;
            tV = (0, CX.t)(tV, VV + 1, "string" === typeof tV && (0, DV.G)(tV)), fV = await SV(tV, XV, PV, pV)
          }
          return null !== (jV = fV) && void 0 !== jV && jV.isError() && (0, nX.e)(fV), fV
        } catch (ZV) {
          if ((0, wX.reportClientError)("matchmake_failed", ZV, "unexpected"), gV.gameBridge.send("leaveGame", {
              reloadPath: pV.aborted ? null : "/"
            }), pV.aborted) return null;
          throw ZV
        } finally {
          fV()
        }
      }), (async VV => {
        var PV;
        if (IV) return;
        const tV = (0, CV.D)();
        null !== tV && (await tV, VV.aborted) || (null !== (PV = iV.d[XV]) && void 0 !== PV && PV.playAdBeforeMatchmaking ? (RV.h.skipPlayWait(), await new Promise((VV => {
          (0, CV.cb)((() => {
            VV(!0)
          }), "video_start")
        }))) : (0, CV.cb)((() => {}), "video_start"))
      }))
    }

    function qX() {
      const {
        t: VV
      } = (0, cV.F)(), XV = (0, jV.useNavigatePreserveSearch)(), PV = (0, tV.s)(), nV = (0, tV.x)(), dV = (0, IV.useRef)({
        t: VV,
        navigate: XV
      });
      dV.current = {
        t: VV,
        navigate: XV
      };
      const zV = (0, IV.useRef)("");
      zV.current = PV.pathname + PV.search;
      const {
        gameState: vV,
        clientEscMenuOptions: BV
      } = (0, pV.k)(["gameState", "clientEscMenuOptions"]), QV = (0, IV.useRef)(null), oV = (0, IV.useRef)(!1), hV = (0, IV.useRef)(!1), [qV, GV] = (0, IV.useState)(0);
      var JV;
      (0, SV.f)(EX.c, (() => {
        hV.current = !0, GV((VV => VV + 1))
      })), (0, IV.useEffect)((() => () => {
        eV.j.mZ("leftPlayPage")
      }), []), (0, eX.n)(), (0, eX.r)(), JV = FX.F, (0, IV.useEffect)((() => {
        if (!JV) return;
        let VV = !0;
        return (0, NV.loadWasmPlay)().then((XV => {
          VV && tX(XV)
        })).catch((() => {})), () => {
          var XV;
          VV = !1, XX.wanted = !1, null === (XV = PX) || void 0 === XV || XV.setGamePackConfirm(null), PX = null
        }
      }), [JV]), (0, IV.useEffect)((() => {
        var VV, XV, tV;
        (0, fV.needGameClientNow)();
        const IV = hV.current;
        hV.current = !1;
        const {
          t: SV,
          navigate: cV
        } = dV.current, lV = (0, bX.e)(nV, PV.search);
        if (nV.lobbyName && !new URLSearchParams(PV.search).has("lobby")) return void cV(vX(lV.gameNameWithVariation, lV.lobbyName), {
          replace: !0
        });
        let EV = Promise.resolve({
          shouldMatchmake: !0
        });
        const vV = new AbortController;
        if ("/play/discord-custom-lobby" === PV.pathname) {
          const VV = pV.b.get("discordContext");
          if (!VV) return void cV("/");
          EV = LV.d.setupDiscordLobby(VV, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: VV
          }))).catch((XV => (console.error("Failed to setup discord lobby", XV), {
            shouldMatchmake: !1,
            discordContext: VV
          })))
        } else if (!lV.gameNameWithVariation || !(0, DV.D)(lV.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${lV.gameNameWithVariation}`), void cV(-1);
        const BV = QV.current;
        if (!IV && null !== BV && lV.gameNameWithVariation === BV.gameNameWithVariation && lV.lobbyName === BV.lobbyName) return;
        if (gV.gameBridge.latest("connectedGame").replay) return void(0, eX.i)(null);
        if ("releaseCountdown" === (null === (VV = (0, WV.h)(lV.gameNameWithVariation)) || void 0 === VV ? void 0 : VV.type)) return console.error(`Game hasn't been released yet: ${lV.gameNameWithVariation}`), void cV(-1);
        const qV = oV.current;
        oV.current = !1, (0, CV.E)(), pV.b.set({
          gameState: "loadingScreen"
        });
        const GV = function() {
            XX.wanted = !1;
            const VV = {
              wanted: !0
            };
            return XX = VV, () => VV.wanted
          }(),
          JV = new TX.c,
          AV = lV.gameNameWithVariation,
          yV = void 0 !== AV && (0, uV.k)(AV);
        let xV = Promise.resolve();
        if (AV && (FX.F || yV)) {
          const VV = (FX.F ? Promise.all([(0, NV.loadWasmPlay)(), wV.userContextManager.getCurrentUserContext()]).then((VV => {
            let [XV, PV] = VV;
            if (JV.mark("phase_pack_begin"), GV()) return tX(XV), XV.packForGame(AV, PV, GV)
          })) : cX(AV, vV.signal)).catch((VV => {
            console.error("Failed to check for custom texture pack", VV)
          })).then((() => {
            JV.mark("phase_pack")
          }));
          xV = VV;
          const XV = FX.F && !yV ? (0, NV.loadWasmPlay)().catch((() => {})) : VV,
            PV = EV;
          EV = XV.then((() => PV))
        }
        FX.F && (0, KX.g)(xV);
        const HV = {
          wasm: FX.F,
          game: lV.gameNameWithVariation,
          custom: yV,
          lobbyName: null !== (XV = lV.lobbyName) && void 0 !== XV ? XV : null,
          direct: null !== lV.directJoinVmUrl && void 0 !== lV.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === PV.pathname,
          adBeforeMatchmaking: void 0 !== AV && !0 === (null === (tV = iV.d[AV]) || void 0 === tV ? void 0 : tV.playAdBeforeMatchmaking),
          afterAnother: null !== QV.current || (0, eX.b)()
        };
        (0, sX.n)(null), (0, YX.b)();
        const mV = !(VX = HV).wasm || void 0 === VX.game || VX.custom || VX.direct || VX.discord || VX.adBeforeMatchmaking || VX.afterAnother ? null : () => {
          (0, LX.f)(function() {
            var VV;
            return null !== (VV = RV.h.playInputAt()) && void 0 !== VV ? VV : performance.now()
          }()),
          function(VV, XV, PV, tV) {
            const pV = (0, sX.l)();
            fV.matchmakingLibrariesPromise.then((VV => {
              var PV;
              null === (PV = VV.loadGameAheadOfCode) || void 0 === PV || PV.call(VV, XV, tV)
            })).catch((() => {})), (0, sX.n)({
              key: (0, sX.i)(VV, XV),
              settled: Promise.all([fV.matchmakingLibrariesPromise, wV.userContextManager.getCurrentUserContext()]).then((tV => {
                let [fV, IV] = tV;
                if ((0, sX.l)() !== pV) throw new UX;
                if (void 0 === fV.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return PV.mark("phase_ahead_sent"), fV.matchmakeForAhead(VV, XV, IV).then((VV => (PV.mark("phase_ahead_answered", VV.at), VV)))
              })).catch((VV => ({
                result: VV instanceof UX ? sV.b.errorWithCode(VV.message, TV.m.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  iV: !0
                }) : sV.b.errorWithCode(String(VV), TV.m.REQUEST_TO_MATCHMAKING, {
                  error: VV,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(HV.lobbyName, HV.game, JV, SX)
        };
        var VX;
        const PX = null !== QV.current;
        QV.current = null, (0, eX.i)(null);
        const pX = () => {
          qV ? (0, jV.navigateToHomePage)() : (oV.current = PX, cV(-1))
        };
        let fX = !1;
        const IX = PV.pathname + PV.search,
          SX = () => !fX && zV.current === IX;
        return (0, sX.e)(EV, mV, (VV => {
          let {
            shouldMatchmake: XV,
            discordContext: PV
          } = VV;
          SX() && (JV.mark("phase_gate"), XV ? hX(null !== PV && void 0 !== PV ? PV : lV.lobbyName, PV ? "classic" : lV.gameNameWithVariation, lV.directJoinVmUrl, JV).then((VV => {
            if (null !== VV && SX())
              if (VV.isError()) {
                var XV, PV;
                const tV = VV.asError(),
                  fV = null !== (XV = tV.debugResult.severity) && void 0 !== XV ? XV : "high";
                if (eV.j.mZ("joinFailed", {
                    step: null !== (PV = tV.code) && void 0 !== PV ? PV : null,
                    severity: fV
                  }), (0, OX.d)(tV.debugResult.error)) return void OX.e.reload();
                if (tV.code === TV.m.SHADER_PACK) return void(0, kX.e)(tV.message, cV);
                const IV = pV.b.get("gameEntrySource"),
                  jV = (0, aV.e)(),
                  LV = tV.code === TV.m.INITIALISE_WEBGL ? (0, FV.d)() : null,
                  {
                    error: wV
                  } = tV.debugResult;
                let nV;
                if ((0, kV.b)(SV, tV)) nV = Promise.resolve(!1);
                else if (null !== LV) nV = (0, FV.j)(LV);
                else if (wV instanceof rV.p) nV = (0, KV.d)(wV);
                else {
                  let VV;
                  switch (fV) {
                    case "low":
                      VV = "face-diagonal-mouth";
                      break;
                    case "medium":
                      VV = "face-worried";
                      break;
                    case "high":
                      VV = "face-dizzy"
                  }
                  const XV = wV instanceof uX.d;
                  let PV = (0, bV.e)(tV.message);
                  XV ? PV = SV("general:gameFilesStalled") : tV.debugResult.gameServerUnreachable && (PV = SV((0, UV.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  nV = ZV.NotificationProvider.showPromptPopup({
                    icon: VV,
                    title: TV.A[tV.code],
                    subtitle: (0, MV.jsxs)(MV.Fragment, {
                      children: [PV, wV instanceof Error && !XV && (0, MV.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, MV.jsx)(OV.c, {
                          errorString: wV.stack
                        })
                      })]
                    }),
                    confirmText: SV("general:tryAgain"),
                    cancelText: SV("general:cancel")
                  }).getResult().then((VV => !0 === VV))
                }
                nV.then((VV => {
                  if (VV) {
                    (0, pV.j)(IV);
                    const VV = vX(lV.gameNameWithVariation, lV.lobbyName, jV);
                    "low" === fV ? cV(VV) : (0, YV.reloadBloxd)(VV)
                  }
                })), gV.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), pX()
              } else {
                const {
                  gameNameWithVariation: XV,
                  lobbyName: PV
                } = VV.getValue();
                QV.current = {
                  gameNameWithVariation: XV,
                  lobbyName: PV
                };
                const tV = vX(XV, PV);
                cV(tV, {
                  replace: !0
                })
              }
          })).catch((VV => {
            if (!SX()) return;
            eV.j.mZ("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const XV = (0, aV.e)();
            ZV.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, MV.jsxs)(MV.Fragment, {
                children: [SV("homePage:pleaseCopyError"), (0, MV.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, MV.jsx)(OV.c, {
                    errorString: VV.stack
                  })
                })]
              }),
              confirmText: SV("general:tryAgain"),
              cancelText: SV("general:cancel")
            }).getResult().then((VV => {
              !0 === VV && (0, YV.reloadBloxd)(vX(lV.gameNameWithVariation, lV.lobbyName, XV))
            })), pX()
          })) : cV(-1))
        }), SX), () => {
          fX = !0, vV.abort()
        }
      }), [nV, PV.search, PV.pathname, qV]), (0, IV.useEffect)((() => {
        const VV = "inGame" === vV && (0, EV.o)();
        BV.disableFullscreen && (0, lV.h)() ? (0, lV.n)() : BV.disableFullscreen || !(0, lV.l)() || VV || (0, lV.t)({
          automatic: !0
        })
      }), [vV, BV]), (0, IV.useEffect)((() => {
        "inGame" === vV && DX()
      }), [vV, BV]), (0, IV.useEffect)((() => {
        if ("inGame" !== vV) return;
        const VV = (0, rX.L)(DX),
          XV = ((0, rX.C)() && zX(), (0, rX.L)((VV => {
            VV && zX()
          })));
        return () => {
          VV(), XV()
        }
      }), [vV]), (0, IV.useEffect)((() => {
        "inGame" !== vV && pV.b.set({
          openInGameMenuName: null
        })
      }), [vV]);
      const AV = function(VV) {
        const XV = (0, pV.i)(VV),
          [PV, tV] = (0, IV.useState)(0),
          [fV, gV] = (0, IV.useState)(!1);
        (0, SV.f)("gameJoined", (() => {
          (0, pV.i)(pV.b.get("gameState")) && (tV((VV => VV + 1)), gV(!0))
        })), (0, IV.useEffect)((() => {
          XV || gV(!1)
        }), [XV]);
        const jV = "inGame" === VV;
        return {
          mounted: jV || XV && fV,
          shown: jV,
          key: PV
        }
      }(vV);
      return (0, MV.jsx)(MV.Fragment, {
        children: AV.mounted && (0, MV.jsx)(fV.InGameUi, {
          shown: AV.shown
        }, AV.key)
      })
    }
  },
  6433: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => IV,
      d: () => fV
    });
    var tV = PV(1351),
      pV = PV(1786);
    async function fV(VV, XV) {
      try {
        return await pV.e.getGame(VV, XV, !0)
      } catch (PV) {
        if ((0, pV.g)(PV)) throw PV;
        return console.error("Failed to get game, asking again", PV), await pV.e.getGame(VV, XV, !0)
      }
    }
    async function IV(VV) {
      const XV = await fetch(`${tV.clientSideServerUrls.s3Url}/${VV}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === XV.status || 403 === XV.status) return null;
      if (!XV.ok) throw new Error(`Failed to download the texture pack (${XV.status})`);
      return await XV.json()
    }
  },
  10694: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => wV,
      d: () => nV
    });
    var tV = PV(185),
      pV = PV(219),
      fV = PV(1232),
      IV = PV(1239),
      SV = PV(1379),
      gV = PV(2298),
      jV = PV(3631),
      ZV = PV(1786),
      cV = PV(1634),
      bV = PV(1272),
      kV = PV(10700),
      LV = PV(1799),
      TV = PV(1826);

    function wV(VV, XV) {
      const PV = !0 === XV.debugResult.gameRefused,
        fV = PV || XV.code === tV.m.REQUEST_TO_MATCHMAKING ? (0, kV.f)(XV.message) : null;
      if (null !== fV) return UV(VV, VV((0, kV.k)(fV)), VV(kV.h[fV])), !0;
      if (PV) return async function(VV) {
        const {
          gameNameWithVariation: XV,
          lobbyName: PV,
          shownLobbyName: tV
        } = gV.gameBridge.latest("connectedGame"), pV = "classic" === XV && (0, SV.A)(PV) ? tV : await (0, jV.e)(VV, XV, PV);
        return "" !== pV ? VV("general:cantJoinGame", {
          game: pV
        }) : VV("general:cantJoinThisGame")
      }(VV).then((PV => {
        UV(VV, PV, XV.message)
      })), !0;
      const {
        joinFailure: IV
      } = XV.debugResult, ZV = "refused" === (null === IV || void 0 === IV ? void 0 : IV.at) ? IV.code : null;
      return ZV === pV.b.schematicNotPublished.code ? (async function(VV, XV) {
        const PV = eV(),
          tV = await YV(PV);
        if (null === tV || tV.gamePublished) return void UV(VV, VV("general:cantJoinThisGame"), XV);
        await sV(VV, "rocket-launch", VV("studio:gameNotPublishedTitle", {
          game: tV.name
        }), VV("studio:publishInStudio"), PV)
      }(VV, XV.message), !0) : (ZV === pV.b.schematicBanned.code || ZV === pV.b.customGameTakenDown.code) && (YV(eV()).then((XV => {
        nV(VV, XV)
      })), !0)
    }

    function nV(VV, XV) {
      !0 !== (null === XV || void 0 === XV ? void 0 : XV.takenDown) ? UV(VV, VV("general:cantJoinThisGame"), pV.b.customGameTakenDown.text) : sV(VV, "lock", VV("studio:gameTakenDownTitle", {
        game: XV.name
      }), VV("studio:viewInStudio"), XV.schematicId)
    }

    function eV() {
      return (0, fV.p)(gV.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function sV(VV, XV, PV, tV, pV) {
      !0 === await cV.NotificationProvider.showPromptPopup({
        icon: XV,
        title: PV,
        confirmText: tV,
        cancelText: VV("general:cancel")
      }).getResult() && (0, LV.navigatePreserveSearch)((0, TV.v)((0, IV.b)(pV), "manage"))
    }
    async function YV(VV) {
      try {
        return await ZV.e.getGame(await bV.userContextManager.getCurrentUserContext(), VV, !0)
      } catch (XV) {
        return (0, ZV.g)(XV) || console.error(`Failed to get game ${VV}`, XV), null
      }
    }

    function UV(VV, XV, PV) {
      cV.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: XV,
        subtitle: PV,
        confirmText: VV("general:ok"),
        cancelText: ""
      })
    }
  },
  10733: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV
    });
    var tV = PV(1579),
      pV = PV(1379),
      fV = PV(674);

    function IV(VV) {
      return VV = function(VV, XV) {
        var PV;
        const tV = new URLSearchParams(XV),
          pV = tV.get("lobby"),
          fV = tV.get("vm"),
          IV = null !== (PV = pV) && void 0 !== PV ? PV : VV.lobbyName,
          SV = null !== fV && void 0 !== fV ? fV : VV.directJoinVmUrl;
        if (IV === VV.lobbyName && SV === VV.directJoinVmUrl) return VV;
        return {
          ...VV,
          lobbyName: IV,
          directJoinVmUrl: SV
        }
      }(VV, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), VV = function(VV) {
        if ((0, fV.K)(VV.directJoinVmUrl)) return VV;
        const XV = (0, pV.W)(VV.directJoinVmUrl);
        null === XV && (VV.directJoinVmUrl = void 0);
        return VV
      }(VV = function(VV) {
        if ((0, fV.K)(VV.gameNameWithVariation)) return VV;
        return VV.gameNameWithVariation = (0, tV.j)(VV.gameNameWithVariation), VV
      }(VV))
    }
  },
  10725: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => pV,
      e: () => IV
    });
    var tV = PV(207);
    class pV {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(VV) || this.marks.set(VV, XV)
      }
      marked() {
        return tV.S.flatMap((VV => {
          var XV;
          const PV = null !== (XV = this.marks.get(VV)) && void 0 !== XV ? XV : fV.marks.get(VV);
          return void 0 === PV ? [] : [
            [VV, PV]
          ]
        }))
      }
    }
    const fV = new pV;

    function IV(VV) {
      fV.mark(VV)
    }
  },
  10705: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => TV,
      d: () => LV,
      e: () => kV,
      i: () => bV
    });
    const tV = {
      reason: "matchNotKept"
    };
    const pV = "replays/m/",
      fV = "A-Za-z0-9_",
      IV = new RegExp(`^${pV.replace(/\//g,"\\/")}\\d{8}\\/[${fV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var SV = PV(185),
      gV = PV(1786),
      jV = PV(121),
      ZV = PV(1272),
      cV = PV(10712);

    function bV() {
      const VV = jV.currentUrl.getSearchParam(jV.MATCH_REPLAY_PARAM);
      return null === VV ? null : (jV.currentUrl.removeSearchParam(jV.MATCH_REPLAY_PARAM), function(VV) {
        return "string" === typeof VV && IV.test(VV)
      }(VV) ? VV : null)
    }

    function kV() {
      return jV.currentUrl.getSearchParam(jV.MATCH_REPLAY_PARAM)
    }

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kV();
      if (null === XV) return VV;
      const PV = new URL(VV, window.location.origin);
      return PV.searchParams.set(jV.MATCH_REPLAY_PARAM, XV), PV.pathname + PV.search + PV.hash
    }
    async function TV(VV) {
      (0, cV.m)(cV.e.matchDownloading);
      try {
        return {
          bytes: await gV.e.getMatchReplay(await ZV.userContextManager.getCurrentUserContext(), VV),
          source: {
            fileName: VV.slice(VV.lastIndexOf("/") + 1)
          }
        }
      } catch (PV) {
        const VV = PV instanceof SV.e && 435 === PV.httpCode && ("object" === typeof(XV = PV.responseBody) && null !== XV && XV.reason === tV.reason) ? cV.e.matchNotKept : cV.e.matchDownloadFailed;
        throw new Error(VV.text, {
          cause: PV
        })
      } finally {
        (0, cV.i)(cV.e.matchDownloading)
      }
      var XV
    }
  },
  10712: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => IV,
      i: () => jV,
      m: () => ZV,
      o: () => gV
    });
    var tV = PV(32);
    const pV = 1500,
      fV = 1e3,
      IV = {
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
      SV = new Set(Object.values(IV).filter((VV => "Error" === VV.type)).map((VV => VV.text)));

    function gV(VV) {
      return VV instanceof Error && SV.has(VV.message) ? VV.message : void 0
    }

    function jV(VV) {
      tV.j.mZ("hideBottomMessage", VV.text)
    }

    function ZV(VV) {
      var XV;
      const PV = null !== (XV = VV.timeoutMs) && void 0 !== XV ? XV : "Error" === VV.type ? pV : fV;
      tV.j.mZ("showBottomMessage", {
        message: VV.text,
        timeoutLength: PV,
        type: VV.type
      })
    }
  },
  10755: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      g: () => pV
    });
    let tV = Promise.resolve();

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }
  },
  10744: (VV, XV, PV) => {
    PV.d(XV, {
      e: () => jV,
      i: () => fV,
      l: () => SV,
      n: () => IV,
      o: () => gV
    });
    let tV = null,
      pV = 0;

    function fV(VV, XV) {
      return `${XV}\n${null!==VV&&void 0!==VV?VV:""}`
    }

    function IV(VV) {
      null === VV && pV++, tV = VV
    }

    function SV() {
      return pV
    }

    function gV(VV) {
      const XV = tV;
      return tV = null, null !== XV && XV.key === VV ? XV.settled : null
    }

    function jV(VV, XV, PV, tV) {
      let pV = !1;
      const fV = () => {
        null !== XV && !pV && tV() && (pV = !0, XV())
      };
      null !== XV && setTimeout(fV, 0), VV.then((VV => {
        fV(), PV(VV)
      }))
    }
  },
  10719: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      importClientLoad: () => cV,
      loadWasmPlay: () => LV,
      loadWasmPlayAhead: () => TV,
      loadWasmPreviews: () => wV
    });
    var tV = PV(4986),
      pV = PV(3369),
      fV = PV(2625),
      IV = PV(5986),
      SV = PV(5337),
      gV = PV(6015),
      jV = PV(10725);
    let ZV = null;

    function cV() {
      return Promise.all([PV.e(95), PV.e(112), PV.e(138), PV.e(256), PV.e(157), PV.e(156), PV.e(262), PV.e(75)]).then((() => PV(43972)))
    }

    function bV() {
      return Promise.all([PV.e(92), PV.e(95), PV.e(112), PV.e(138), PV.e(256), PV.e(157), PV.e(156), PV.e(235), PV.e(183), PV.e(258), PV.e(110), PV.e(245), PV.e(262), PV.e(80)]).then((() => PV(43993)))
    }

    function kV() {
      Promise.all([PV.e(89), PV.e(93), PV.e(90), PV.e(91), PV.e(92), PV.e(112), PV.e(109), PV.e(322), PV.e(222), PV.e(295), PV.e(260), PV.e(245), PV.e(58)]).then((() => PV(44113))).catch((() => {}))
    }

    function LV() {
      return IV.d.cancelDownloadForJoin(), (0, SV.b)(), (0, pV.d)(), (0, gV.f)(), (0, fV.h)(), kV(), cV().then((VV => {
        let {
          startJoinLoad: XV
        } = VV;
        XV()
      }), (() => {})), ZV ??= bV().then((VV => ((0, jV.e)("phase_chunk"), VV.startWasmPlay(), (0, jV.e)("phase_start"), VV.followPageUiPack((VV => {
        tV.e.showGamePack(VV)
      })), VV)), (VV => {
        throw ZV = null, VV
      })), ZV
    }

    function TV() {
      return kV(), PV.e(131).then((() => PV(44150))).catch((() => {})), bV().then((() => {
        (0, jV.e)("phase_chunk")
      }))
    }

    function wV() {
      return bV().then((VV => {
        VV.startWasmPreviews(), VV.prefetchWasmPreviews()
      }))
    }
  },
  10736: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => jV,
      e: () => ZV
    });
    var tV = PV(185),
      pV = PV(2114),
      fV = PV(5060),
      IV = PV(5534),
      SV = PV(2062);
    const gV = new WeakSet;

    function jV(VV) {
      return !0 !== VV.iV && !(0, SV.d)(VV.error)
    }

    function ZV(VV) {
      const XV = VV.asError(),
        {
          debugResult: PV
        } = XV;
      if (gV.has(PV) || !jV(PV)) return;
      gV.add(PV), console.log("Failed to join lobby:", XV.message);
      const SV = "timedOut" === PV.gameServerUnreachable;
      (0, pV.reportClientError)("matchmake_failed", XV.message, SV ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : tV.m[XV.code]);
      const {
        error: ZV
      } = PV;
      if (ZV instanceof fV.p && "default" !== ZV.packSource) {
        const VV = (0, IV.h)("js", "game" === ZV.packSource ? "game" : "page", (0, IV.k)(ZV));
        (0, pV.reportClientError)("texture_pack", ZV, VV)
      }
    }
  },
  10700: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => fV,
      e: () => IV,
      f: () => SV,
      h: () => jV,
      k: () => gV
    });
    var tV = PV(219),
      pV = PV(5944);

    function fV(VV) {
      return IV(VV) === tV.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function IV(VV) {
      return "object" === typeof VV && null !== VV ? VV.code : void 0
    }

    function SV(VV) {
      var XV;
      return null !== (XV = Object.keys(pV.b).find((XV => pV.b[XV] === VV))) && void 0 !== XV ? XV : null
    }

    function gV(VV) {
      return "notWhitelisted" === VV ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const jV = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10687: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => jV,
      e: () => gV
    });
    var tV = PV(411);

    function pV(VV) {
      if (!VV.startsWith("{")) return VV;
      let XV;
      try {
        XV = JSON.parse(VV)
      } catch {
        return VV
      }
      return function(VV) {
        if (null === (0, tV.ef)(VV)) return !1;
        const {
          params: XV
        } = VV;
        return void 0 === XV || "object" === typeof XV && null !== XV && Object.values(XV).every((VV => "string" === typeof VV))
      }(XV) ? XV : VV
    }
    var fV = PV(1338),
      IV = PV(1406);

    function SV(VV) {
      return (0, fV.B)(IV.h.get().getCurrentLanguageCode(), VV.translationKey, VV.params)
    }

    function gV(VV) {
      const XV = pV(VV);
      return "string" === typeof XV ? XV : SV(XV)
    }

    function jV(VV) {
      const XV = pV(VV);
      return "string" === typeof XV ? XV : SV({
        translationKey: "moderation:kicked",
        params: {
          reason: SV(XV)
        }
      })
    }
  },
  10746: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => bV,
      f: () => gV,
      g: () => jV,
      h: () => cV,
      l: () => kV
    });
    var tV = PV(185),
      pV = PV(1403),
      fV = PV(2156);
    const IV = 5e3;

    function SV(VV) {
      return VV.code !== tV.m.REQUEST_TO_MATCHMAKING || !0 === VV.debugResult.iV ? null : void 0 !== VV.debugResult.error ? (0, fV.d)(VV.debugResult.error) ? "unreachable" : null : VV.message === tV.o ? "noServer" : null
    }

    function gV(VV, XV) {
      return pV.b.errorWithCode(VV, tV.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== XV && Number.isFinite(XV) ? {
          retryAfterMs: XV
        } : {}
      })
    }

    function jV(VV) {
      return pV.b.errorWithCode(String(VV), tV.m.REQUEST_TO_MATCHMAKING, {
        error: VV,
        severity: "medium"
      })
    }
    const ZV = new WeakSet;

    function cV(VV) {
      ZV.add(VV)
    }
    class bV {
      constructor(VV, XV) {
        this.joinSignal = VV, this.onWaiting = XV, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, ZV.has(VV) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const PV = function(VV, XV) {
            let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const tV = Math.min(Math.max(VV * 2 ** XV, 2e3), 15e3);
            return Math.round(tV * (.75 + .5 * PV()))
          }(VV, null === XV ? this.restartWaits : this.transientWaits),
          tV = performance.now();
        let pV;
        return null === XV ? (this.deadline ??= tV + 18e4, pV = this.deadline) : (this.transientDeadline ??= XV + 6e4, pV = this.transientDeadline), tV + PV > pV ? "over" : (null === XV ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(VV, XV) {
            if (XV.aborted) return Promise.resolve(!1);
            return new Promise((PV => {
              const tV = () => {
                  clearTimeout(pV), PV(!1)
                },
                pV = setTimeout((() => {
                  XV.removeEventListener("abort", tV), PV(!0)
                }), VV);
              XV.addEventListener("abort", tV, {
                once: !0
              })
            }))
          }(PV, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function kV(VV, XV, PV) {
      let tV = VV,
        fV = !1;
      for (;;) {
        var gV;
        if (!tV.result.isError()) return PV.placed(), tV;
        const VV = tV.result.asError(),
          {
            retryAfterMs: jV,
            ...ZV
          } = VV.debugResult,
          cV = void 0 === jV ? SV(VV) : null;
        if (void 0 === jV && null === cV) return tV;
        const bV = await PV.waitToAskAgain(null !== jV && void 0 !== jV ? jV : IV, null === cV ? null : null !== (gV = tV.askedAt) && void 0 !== gV ? gV : tV.at);
        if ("left" === bV) return null;
        if ("over" === bV) {
          if (null !== cV && !fV) return tV;
          return {
            result: pV.b.errorWithCode(VV.message, VV.code, {
              ...ZV,
              serverWaitEnded: !0
            }),
            at: tV.at,
            askedAt: tV.askedAt
          }
        }
        fV ||= null !== cV, tV = await XV("unreachable" === cV)
      }
    }
  },
  6493: (VV, XV, PV) => {
    function tV(VV, XV) {
      return IV(VV, XV)
    }

    function pV(VV, XV) {
      return IV(fV(VV), fV(XV))
    }

    function fV(VV) {
      var XV, PV, tV, pV, fV;
      return {
        textureOverrides: null !== (XV = VV.textureOverrides) && void 0 !== XV ? XV : {},
        modelOverrides: null !== (PV = VV.modelOverrides) && void 0 !== PV ? PV : {},
        skyBoxes: null !== (tV = VV.skyBoxes) && void 0 !== tV ? tV : {},
        customCss: null !== (pV = VV.customCss) && void 0 !== pV ? pV : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (fV = VV.animations) && void 0 !== fV ? fV : {}
      }
    }

    function IV(VV, XV) {
      if (VV === XV) return !0;
      if ("object" !== typeof VV || "object" !== typeof XV || null === VV || null === XV || Array.isArray(VV) !== Array.isArray(XV)) return !1;
      const PV = VV,
        tV = XV,
        pV = Object.keys(PV);
      return pV.length === Object.keys(tV).length && pV.every((VV => Object.prototype.hasOwnProperty.call(tV, VV) && IV(PV[VV], tV[VV])))
    }
    PV.d(XV, {
      b: () => pV,
      c: () => tV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);