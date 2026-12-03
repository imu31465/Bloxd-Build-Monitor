export const id = 133;
export const ids = [133, 192];
export const modules = {
  10934: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Ru
    });
    var tU = FU(1872),
      aU = FU(22),
      gU = FU(6197),
      pU = FU(55),
      nU = FU(1789);
    var NU = FU(2400),
      dU = FU(1862),
      AU = FU(1667),
      oU = FU(1424),
      WU = FU(10942),
      KU = FU(10947),
      xU = FU(6102),
      LU = FU(177),
      eU = FU(1345),
      bU = FU(1415),
      qU = FU(25),
      CU = FU(1492),
      vU = FU(2155),
      iU = FU(101),
      sU = FU(1640),
      GU = FU(1772),
      PU = FU(5448),
      hU = FU(6041),
      EU = FU(5821),
      yU = FU(5768),
      cU = FU(5242),
      zU = FU(3755),
      JU = FU(1663),
      SU = FU(10953),
      ZU = FU(990),
      jU = FU(1474),
      QU = FU(1299),
      rU = FU(5783),
      IU = FU(1471),
      kU = FU(5307),
      BU = FU(2769),
      MU = FU(5144),
      XU = FU(1670),
      RU = FU(1811),
      fU = FU(6609),
      lU = FU(1849),
      OU = FU(10969),
      TU = FU(4842),
      HU = FU(1548);

    function mU() {
      (0, pU.useEffect)((() => {
        TU.d.skipPlayWait()
      }), [])
    }

    function wU(UU) {
      let {
        onApply: uU,
        onSkip: FU
      } = UU;
      const {
        t: tU
      } = (0, oU.C)();
      return mU(), (0, HU.jsx)(XU.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, HU.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [tU("customTexturePack:downloadPrompt"), (0, HU.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: tU("customTexturePack:authorWarning")
          }), (0, HU.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: tU("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: uU
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: FU
        }
      })
    }

    function YU(UU) {
      let {
        onRetry: uU,
        onSkip: FU
      } = UU;
      return mU(), (0, HU.jsx)(XU.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: uU
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: FU
        }
      })
    }
    async function VU(UU, uU) {
      let FU = !1;
      const tU = AU.NotificationProvider.showCustomPopup({
          body: uU => UU((() => {
            FU = !0, uU()
          }), uU),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        aU = () => {
          tU.tearDownNotification()
        };
      return null === uU || void 0 === uU || uU.addEventListener("abort", aU, {
        once: !0
      }), await tU.getResult(), null === uU || void 0 === uU || uU.removeEventListener("abort", aU), FU && !(null !== uU && void 0 !== uU && uU.aborted)
    }

    function DU(UU) {
      return VU(((UU, uU) => (0, HU.jsx)(YU, {
        onRetry: UU,
        onSkip: uU
      })), UU)
    }

    function Uu() {
      return VU(((UU, uU) => (0, HU.jsx)(wU, {
        onApply: UU,
        onSkip: uU
      })))
    }
    Uu.failed = (UU, uU) => (0, lU.g)(uU) ? Promise.resolve(!1) : DU();
    let uu = {
      wanted: !1
    };
    let Fu = null;

    function tu(UU) {
      UU.setGamePackConfirm(Uu), Fu = UU
    }
    var au = FU(2734),
      gu = FU(34),
      pu = FU(5258),
      nu = FU(6665);
    const Nu = 1e4;
    async function du(UU, uU) {
      const FU = await (0, fU.c)(uU);
      if (FU) return {
        pack: FU,
        key: uU
      };
      const tU = await eU.userContextManager.getCurrentUserContext(),
        aU = (await lU.e.getGame(tU, UU, !0)).customTexturePackKey;
      if (!aU) return null;
      const gU = await (0, fU.c)(aU);
      if (!gU) throw new Error("The texture pack could not be found");
      return {
        pack: gU,
        key: aU
      }
    }

    function Au(UU) {
      let {
        schematicId: uU,
        texturePackKey: FU,
        fetched: tU,
        onClose: aU
      } = UU;
      const [gU, nU] = (0, pU.useState)("prompt"), [NU, dU] = (0, pU.useState)(null), AU = (0, au.c)();

      function oU() {
        aU()
      }
      return "prompt" === gU ? (0, HU.jsx)(wU, {
        onApply: async function() {
          nU("downloading");
          try {
            const UU = null !== tU && void 0 !== tU ? tU : await du(uU, FU);
            if (!AU.current) return;
            if (!UU) return void aU();
            if ((0, kU.j)(UU.pack)) return void nU("refused");
            const gU = MU.e.toJson(),
              pU = MU.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (MU.e.setFromJson(UU.pack, "customGame"), await MU.e.saveTemporaryTexturePack(UU.key), AU.current) return void(0, vU.reloadBloxd)();
            MU.e.setFromJson(gU, pU), await (0, pu.m)(gu.e)
          } catch (UU) {
            dU(UU instanceof Error ? UU.message : String(UU)), nU("error")
          }
        },
        onSkip: oU
      }) : "downloading" === gU ? (0, HU.jsx)(XU.j, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, HU.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, HU.jsx)(RU.d, {
            showFace: !0
          })
        })
      }) : "error" === gU ? (0, HU.jsx)(XU.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: NU,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: oU
        }
      }) : "refused" === gU ? (0, HU.jsx)(XU.j, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: oU
        }
      }) : null
    }
    async function ou(UU, uU) {
      await MU.e.indexedDbValuesAreLoaded();
      const FU = await eU.userContextManager.getCurrentUserContext(),
        tU = (0, QU.o)(UU);
      let aU;
      try {
        aU = await (0, fU.f)(FU, tU)
      } catch (dU) {
        return console.error("Failed to get game", dU), void(null !== uU && void 0 !== uU && uU.aborted || (0, lU.g)(dU) || MU.e.isUsingCustomGameTexturePack(tU) || !await DU(uU) || await ou(UU, uU))
      }
      if (null !== uU && void 0 !== uU && uU.aborted) return;
      const gU = aU.customTexturePackKey;
      if (!gU) return void(MU.e.isUsingTemporaryTexturePack() && ((0, vU.reloadBloxd)(), await new Promise((() => {}))));
      if (MU.e.isUsingTemporaryTexturePack() && MU.e.getTemporaryTexturePackSource() === gU) return;
      let pU;
      if (!MU.e.isUsingTemporaryTexturePack() && MU.e.getId() === BU.o.CUSTOM) {
        let UU, FU;
        try {
          UU = await Promise.race([du(tU, gU), new Promise((UU => {
            FU = window.setTimeout(UU, Nu)
          }))])
        } catch (dU) {
          console.error("Failed to fetch the game's texture pack to compare", dU)
        } finally {
          window.clearTimeout(FU)
        }
        if (null !== uU && void 0 !== uU && uU.aborted || null === UU) return;
        if (void 0 !== UU && !(0, kU.j)(UU.pack) && (0, nu.d)(UU.pack, MU.e.toJson())) return void MU.e.noteOwnPackIsGamePack(UU.key);
        pU = UU
      }
      const nU = AU.NotificationProvider.showCustomPopup({
          body: UU => (0, HU.jsx)(Au, {
            schematicId: tU,
            texturePackKey: gU,
            fetched: pU,
            onClose: UU
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        NU = () => {
          nU.tearDownNotification()
        };
      null === uU || void 0 === uU || uU.addEventListener("abort", NU, {
        once: !0
      }), await nU.getResult(), null === uU || void 0 === uU || uU.removeEventListener("abort", NU)
    }
    var Wu = FU(10980),
      Ku = FU(5756),
      xu = FU(2226),
      Lu = FU(10974),
      eu = FU(2204),
      bu = FU(10984),
      qu = FU(2747),
      Cu = FU(10993),
      vu = FU(5513);
    class iu extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var su = FU(6259),
      Gu = FU(11002),
      Pu = FU(1576),
      hu = FU(2150),
      Eu = FU(755),
      yu = FU(11004),
      cu = FU(895),
      zu = FU(1843),
      Ju = FU(917),
      Su = FU(2803),
      Zu = FU(301);

    function ju() {
      !(0, Zu.k)("portrait_fov_v1") && (0, Ju.j)() && ((0, Zu.r)("portrait_fov_v1"), (0, Su.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, zu.flushClientAnalyticsEvents)())
    }
    var Qu = FU(888);

    function ru(UU, uU) {
      let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, SU.i)();
      return (0, SU.h)((0, JU.c)(UU, uU), FU)
    }

    function Iu() {
      const UU = aU.d.get("clientEscMenuOptions");
      NU.gameBridge.send("setLookSensitivity", aU.d.get("isTouchScreen") ? (0, cu.B)(UU) : UU.mouseSensitivity)
    }
    const ku = 45e3;

    function Bu(UU) {
      if (null === UU || void 0 === UU || !UU.isError()) return !1;
      const uU = UU.asError();
      return uU.code === LU.i.REQUEST_TO_MATCHMAKING && !(0, hu.e)(uU.debugResult.error)
    }

    function Mu(UU) {
      return !0 === (null === UU || void 0 === UU ? void 0 : UU.isError()) && !0 === UU.asError().debugResult.serverWaitEnded
    }
    async function Xu(UU, uU, FU, tU) {
      const pU = (0, su.W)(uU);
      async function nU(UU, uU, FU, nU) {
        if (nU.aborted) return null;
        null === aU.d.get("gameEntrySource") && (0, aU.k)("directPlayUrl"), Eu.H && (0, OU.loadWasmPlay)().catch((() => {})), aU.d.set({
          gameState: "findingLobby"
        }), qU.h.ao("loadingScreenState", "loadingPage:findingLobby");
        const dU = await eU.userContextManager.getCurrentUserContext();
        NU.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: uU,
          discordContext: UU instanceof jU.f ? UU.getSerialisableParams() : null
        });
        const AU = TU.d.playInputAt();
        (0, xu.f)(null !== AU && void 0 !== AU ? AU : performance.now()), tU.fromTap = null !== AU, tU.mark("phase_join_started");
        const oU = await async function(UU, uU, FU, tU, aU, pU, nU) {
          try {
            await (0, Qu.h)(gU.reqLibsLoadedPromise, ku, "Required libraries timed out")
          } catch (NU) {
            const UU = NU instanceof Qu.c ? `Required libraries still loading after ${ku/1e3} s: ${(0,gU.requiredLibsPending)().join(", ")}` : NU.toString();
            return CU.e.errorWithCode(UU, LU.i.LOAD_REQUIRED_LIBS, {
              error: NU,
              severity: "medium"
            })
          }
          return qU.h.ao("matchmakeAndPlayStepCompleted", {
            step: LU.i.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), nU.mark("phase_libs"), (0, gU.matchmakeAndPlayMaybeUnloaded)(UU, uU, FU, tU, aU, pU, nU)
        }(UU, uU, FU, dU, nU, pU, tU), WU = oU.isError() ? oU.asError() : null;
        if (nU.aborted) return WU && (0, bu.i)(oU), NU.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== WU && void 0 !== WU && WU.debugResult.oU) return console.log("Join cancelled:", WU.message), null;
        if (WU) return oU;
        const {
          gameNameWithVariation: KU,
          lobbyName: xU
        } = oU.getValue();
        return Iu(), (0, Pu.O)().setGameViewShown(!0), dU.recordJoin(KU, xU), (0, rU.i)(KU), (0, sU.L)(), oU
      }
      return pU && (0, aU.k)("updateRejoin"), (0, qu.i)((async aU => {
        tU.mark("phase_prepared");
        const gU = bU.l.waitOnCheckFromPlay();
        try {
          var dU;
          let tU = UU,
            gU = await nU(tU, uU, FU, aU);
          for (let UU = 0; pU && UU < su.o; UU++) {
            if (Mu(gU)) {
              if ("string" !== typeof tU || !(0, IU.I)(tU)) break;
              UU = su.o - 1, (0, Gu.h)(aU)
            }
            if (!Bu(gU) || !await (0, su.Z)((0, su.y)(UU), aU)) break;
            tU = (0, su.C)(tU, UU + 1, "string" === typeof tU && (0, IU.I)(tU)), gU = await nU(tU, uU, FU, aU)
          }
          return null !== (dU = gU) && void 0 !== dU && dU.isError() && (0, bu.i)(gU), gU
        } catch (AU) {
          if ((0, eu.reportClientError)("matchmake_failed", AU, "unexpected"), NU.gameBridge.send("leaveGame", {
              reloadPath: aU.aborted ? null : "/"
            }), aU.aborted) return null;
          throw AU
        } finally {
          gU()
        }
      }), (async UU => {
        var FU;
        if (pU) return;
        const tU = (0, sU.D)();
        null !== tU && (await tU, UU.aborted) || (null !== (FU = ZU.c[uU]) && void 0 !== FU && FU.playAdBeforeMatchmaking ? (TU.d.skipPlayWait(), await new Promise((UU => {
          (0, sU.eb)((() => {
            UU(!0)
          }), "video_start")
        }))) : (0, sU.eb)((() => {}), "video_start"))
      }))
    }

    function Ru() {
      const {
        t: UU
      } = (0, oU.C)(), uU = (0, dU.useNavigatePreserveSearch)(), FU = (0, tU.u)(), bU = (0, tU.D)(), JU = (0, pU.useRef)({
        t: UU,
        navigate: uU
      });
      JU.current = {
        t: UU,
        navigate: uU
      };
      const jU = (0, pU.useRef)("");
      jU.current = FU.pathname + FU.search;
      const {
        gameState: rU,
        clientEscMenuOptions: kU
      } = (0, aU.m)(["gameState", "clientEscMenuOptions"]), BU = (0, pU.useRef)(null), MU = (0, pU.useRef)(!1), XU = (0, pU.useRef)(!1), [RU, fU] = (0, pU.useState)(0);
      var lU;
      (0, nU.d)(Pu.d, (() => {
        XU.current = !0, fU((UU => UU + 1))
      })), (0, pU.useEffect)((() => () => {
        qU.h.ao("leftPlayPage")
      }), []), (0, qu.m)(), (0, qu.n)(), lU = Eu.H, (0, pU.useEffect)((() => {
        if (!lU) return;
        let UU = !0;
        return (0, OU.loadWasmPlay)().then((uU => {
          UU && tu(uU)
        })).catch((() => {})), () => {
          var uU;
          UU = !1, uu.wanted = !1, null === (uU = Fu) || void 0 === uU || uU.setGamePackConfirm(null), Fu = null
        }
      }), [lU]), (0, pU.useEffect)((() => {
        var UU, uU, tU;
        (0, gU.needGameClientNow)();
        const pU = XU.current;
        XU.current = !1;
        const {
          t: nU,
          navigate: oU
        } = JU.current, GU = (0, Wu.c)(bU, FU.search);
        if (bU.lobbyName && !new URLSearchParams(FU.search).has("lobby")) return void oU(ru(GU.gameNameWithVariation, GU.lobbyName), {
          replace: !0
        });
        let PU = Promise.resolve({
          shouldMatchmake: !0
        });
        const rU = new AbortController;
        if ("/play/discord-custom-lobby" === FU.pathname) {
          const UU = aU.d.get("discordContext");
          if (!UU) return void oU("/");
          PU = xU.d.setupDiscordLobby(UU, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: UU
          }))).catch((uU => (console.error("Failed to setup discord lobby", uU), {
            shouldMatchmake: !1,
            discordContext: UU
          })))
        } else if (!GU.gameNameWithVariation || !(0, IU.E)(GU.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${GU.gameNameWithVariation}`), void oU(-1);
        const kU = BU.current;
        if (!pU && null !== kU && GU.gameNameWithVariation === kU.gameNameWithVariation && GU.lobbyName === kU.lobbyName) return;
        if (NU.gameBridge.latest("connectedGame").replay) return void(0, qu.g)(null);
        if ("releaseCountdown" === (null === (UU = (0, zU.j)(GU.gameNameWithVariation)) || void 0 === UU ? void 0 : UU.type)) return console.error(`Game hasn't been released yet: ${GU.gameNameWithVariation}`), void oU(-1);
        const RU = MU.current;
        MU.current = !1, (0, sU.E)(), aU.d.set({
          gameState: "loadingScreen"
        });
        const fU = function() {
            uu.wanted = !1;
            const UU = {
              wanted: !0
            };
            return uu = UU, () => UU.wanted
          }(),
          lU = new Lu.b,
          mU = GU.gameNameWithVariation,
          wU = void 0 !== mU && (0, QU.g)(mU);
        let YU = Promise.resolve();
        if (mU && (Eu.H || wU)) {
          const UU = (Eu.H ? Promise.all([(0, OU.loadWasmPlay)(), eU.userContextManager.getCurrentUserContext()]).then((UU => {
            let [uU, FU] = UU;
            if (lU.mark("phase_pack_begin"), fU()) return tu(uU), uU.packForGame(mU, FU, fU)
          })) : ou(mU, rU.signal)).catch((UU => {
            console.error("Failed to check for custom texture pack", UU)
          })).then((() => {
            lU.mark("phase_pack")
          }));
          YU = UU;
          const uU = Eu.H && !wU ? (0, OU.loadWasmPlay)().catch((() => {})) : UU,
            FU = PU;
          PU = uU.then((() => FU))
        }
        Eu.H && (0, yu.f)(YU);
        const VU = {
          wasm: Eu.H,
          game: GU.gameNameWithVariation,
          custom: wU,
          lobbyName: null !== (uU = GU.lobbyName) && void 0 !== uU ? uU : null,
          direct: null !== GU.directJoinVmUrl && void 0 !== GU.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === FU.pathname,
          adBeforeMatchmaking: void 0 !== mU && !0 === (null === (tU = ZU.c[mU]) || void 0 === tU ? void 0 : tU.playAdBeforeMatchmaking),
          afterAnother: null !== BU.current || (0, qu.c)()
        };
        (0, Cu.j)(null), (0, vu.e)();
        const DU = !(Uu = VU).wasm || void 0 === Uu.game || Uu.custom || Uu.direct || Uu.discord || Uu.adBeforeMatchmaking || Uu.afterAnother ? null : () => {
          (0, xu.d)(function() {
            var UU;
            return null !== (UU = TU.d.playInputAt()) && void 0 !== UU ? UU : performance.now()
          }()),
          function(UU, uU, FU, tU) {
            const aU = (0, Cu.h)();
            gU.matchmakingLibrariesPromise.then((UU => {
              var FU;
              null === (FU = UU.loadGameAheadOfCode) || void 0 === FU || FU.call(UU, uU, tU)
            })).catch((() => {})), (0, Cu.j)({
              key: (0, Cu.g)(UU, uU),
              settled: Promise.all([gU.matchmakingLibrariesPromise, eU.userContextManager.getCurrentUserContext()]).then((tU => {
                let [gU, pU] = tU;
                if ((0, Cu.h)() !== aU) throw new iu;
                if (void 0 === gU.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return FU.mark("phase_ahead_sent"), gU.matchmakeForAhead(UU, uU, pU).then((UU => (FU.mark("phase_ahead_answered", UU.at), UU)))
              })).catch((UU => ({
                result: UU instanceof iu ? CU.e.errorWithCode(UU.message, LU.i.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  oU: !0
                }) : CU.e.errorWithCode(String(UU), LU.i.REQUEST_TO_MATCHMAKING, {
                  error: UU,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(VU.lobbyName, VU.game, lU, nu)
        };
        var Uu;
        const Fu = null !== BU.current;
        BU.current = null, (0, qu.g)(null);
        const au = () => {
          RU ? (0, dU.navigateToHomePage)() : (MU.current = Fu, oU(-1))
        };
        let gu = !1;
        const pu = FU.pathname + FU.search,
          nu = () => !gu && jU.current === pu;
        return (0, Cu.e)(PU, DU, (UU => {
          let {
            shouldMatchmake: uU,
            discordContext: FU
          } = UU;
          nu() && (lU.mark("phase_gate"), uU ? Xu(null !== FU && void 0 !== FU ? FU : GU.lobbyName, FU ? "classic" : GU.gameNameWithVariation, GU.directJoinVmUrl, lU).then((UU => {
            if (null !== UU && nu())
              if (UU.isError()) {
                var uU, FU;
                const tU = UU.asError(),
                  gU = null !== (uU = tU.debugResult.severity) && void 0 !== uU ? uU : "high";
                if (qU.h.ao("joinFailed", {
                    step: null !== (FU = tU.code) && void 0 !== FU ? FU : null,
                    severity: gU
                  }), (0, hu.e)(tU.debugResult.error)) return void hu.h.reload();
                if (tU.code === LU.i.SHADER_PACK) return void(0, Ku.b)(tU.message, oU);
                const pU = aU.d.get("gameEntrySource"),
                  dU = (0, SU.i)(),
                  xU = tU.code === LU.i.INITIALISE_WEBGL ? (0, EU.d)() : null,
                  {
                    error: eU
                  } = tU.debugResult;
                let bU;
                if ((0, KU.c)(nU, tU)) bU = Promise.resolve(!1);
                else if (null !== xU) bU = (0, EU.m)(xU);
                else if (eU instanceof cU.p) bU = (0, yU.g)(eU);
                else {
                  let UU;
                  switch (gU) {
                    case "low":
                      UU = "face-diagonal-mouth";
                      break;
                    case "medium":
                      UU = "face-worried";
                      break;
                    case "high":
                      UU = "face-dizzy"
                  }
                  const uU = eU instanceof Qu.c;
                  let FU = (0, WU.i)(tU.message);
                  uU ? FU = nU("general:gameFilesStalled") : tU.debugResult.gameServerUnreachable && (FU = nU((0, iU.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  bU = AU.NotificationProvider.showPromptPopup({
                    icon: UU,
                    title: LU.z[tU.code],
                    subtitle: (0, HU.jsxs)(HU.Fragment, {
                      children: [FU, eU instanceof Error && !uU && (0, HU.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, HU.jsx)(hU.d, {
                          errorString: eU.stack
                        })
                      })]
                    }),
                    confirmText: nU("general:tryAgain"),
                    cancelText: nU("general:cancel")
                  }).getResult().then((UU => !0 === UU))
                }
                bU.then((UU => {
                  if (UU) {
                    (0, aU.k)(pU);
                    const UU = ru(GU.gameNameWithVariation, GU.lobbyName, dU);
                    "low" === gU ? oU(UU) : (0, vU.reloadBloxd)(UU)
                  }
                })), NU.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), au()
              } else {
                const {
                  gameNameWithVariation: uU,
                  lobbyName: FU
                } = UU.getValue();
                BU.current = {
                  gameNameWithVariation: uU,
                  lobbyName: FU
                };
                const tU = ru(uU, FU);
                oU(tU, {
                  replace: !0
                })
              }
          })).catch((UU => {
            if (!nu()) return;
            qU.h.ao("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const uU = (0, SU.i)();
            AU.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, HU.jsxs)(HU.Fragment, {
                children: [nU("homePage:pleaseCopyError"), (0, HU.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, HU.jsx)(hU.d, {
                    errorString: UU.stack
                  })
                })]
              }),
              confirmText: nU("general:tryAgain"),
              cancelText: nU("general:cancel")
            }).getResult().then((UU => {
              !0 === UU && (0, vU.reloadBloxd)(ru(GU.gameNameWithVariation, GU.lobbyName, uU))
            })), au()
          })) : oU(-1))
        }), nu), () => {
          gu = !0, rU.abort()
        }
      }), [bU, FU.search, FU.pathname, RU]), (0, pU.useEffect)((() => {
        const UU = "inGame" === rU && (0, PU.m)();
        kU.disableFullscreen && (0, GU.h)() ? (0, GU.j)() : kU.disableFullscreen || !(0, GU.i)() || UU || (0, GU.m)({
          automatic: !0
        })
      }), [rU, kU]), (0, pU.useEffect)((() => {
        "inGame" === rU && Iu()
      }), [rU, kU]), (0, pU.useEffect)((() => {
        if ("inGame" !== rU) return;
        const UU = (0, cu.E)(Iu),
          uU = ((0, cu.t)() && ju(), (0, cu.E)((UU => {
            UU && ju()
          })));
        return () => {
          UU(), uU()
        }
      }), [rU]), (0, pU.useEffect)((() => {
        "inGame" !== rU && aU.d.set({
          openInGameMenuName: null
        })
      }), [rU]);
      const mU = function(UU) {
        const uU = (0, aU.h)(UU),
          [FU, tU] = (0, pU.useState)(0),
          [gU, NU] = (0, pU.useState)(!1);
        (0, nU.d)("gameJoined", (() => {
          (0, aU.h)(aU.d.get("gameState")) && (tU((UU => UU + 1)), NU(!0))
        })), (0, pU.useEffect)((() => {
          uU || NU(!1)
        }), [uU]);
        const dU = "inGame" === UU;
        return {
          mounted: dU || uU && gU,
          shown: dU,
          key: FU
        }
      }(rU);
      return (0, HU.jsx)(HU.Fragment, {
        children: mU.mounted && (0, HU.jsx)(gU.InGameUi, {
          shown: mU.shown
        }, mU.key)
      })
    }
  },
  6609: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU,
      f: () => gU
    });
    var tU = FU(1437),
      aU = FU(1849);
    async function gU(UU, uU) {
      try {
        return await aU.e.getGame(UU, uU, !0)
      } catch (FU) {
        if ((0, aU.g)(FU)) throw FU;
        return console.error("Failed to get game, asking again", FU), await aU.e.getGame(UU, uU, !0)
      }
    }
    async function pU(UU) {
      const uU = await fetch(`${tU.clientSideServerUrls.s3Url}/${UU}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === uU.status || 403 === uU.status) return null;
      if (!uU.ok) throw new Error(`Failed to download the texture pack (${uU.status})`);
      return await uU.json()
    }
  },
  10947: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => eU,
      g: () => bU
    });
    var tU = FU(177),
      aU = FU(221),
      gU = FU(1299),
      pU = FU(1314),
      nU = FU(1471),
      NU = FU(2400),
      dU = FU(3755),
      AU = FU(1849),
      oU = FU(1667),
      WU = FU(1345),
      KU = FU(10951),
      xU = FU(1862),
      LU = FU(1887);

    function eU(UU, uU) {
      const FU = !0 === uU.debugResult.gameRefused,
        gU = FU || uU.code === tU.i.REQUEST_TO_MATCHMAKING ? (0, KU.i)(uU.message) : null;
      if (null !== gU) return iU(UU, UU((0, KU.n)(gU)), UU(KU.j[gU])), !0;
      if (FU) return async function(UU) {
        const {
          gameNameWithVariation: uU,
          lobbyName: FU,
          shownLobbyName: tU
        } = NU.gameBridge.latest("connectedGame"), aU = "classic" === uU && (0, nU.A)(FU) ? tU : await (0, dU.h)(UU, uU, FU);
        return "" !== aU ? UU("general:cantJoinGame", {
          game: aU
        }) : UU("general:cantJoinThisGame")
      }(UU).then((FU => {
        iU(UU, FU, uU.message)
      })), !0;
      const {
        joinFailure: pU
      } = uU.debugResult, AU = "refused" === (null === pU || void 0 === pU ? void 0 : pU.at) ? pU.code : null;
      return AU === aU.d.schematicNotPublished.code ? (async function(UU, uU) {
        const FU = qU(),
          tU = await vU(FU);
        if (null === tU || tU.gamePublished || !await async function(UU) {
            const uU = await WU.userContextManager.getCurrentUserContext();
            return !uU.playerHasRank("developer") || uU.getPlayerName() === UU.owner.name
          }(tU)) return void iU(UU, UU("general:cantJoinThisGame"), uU);
        await CU(UU, "rocket-launch", UU("studio:gameNotPublishedTitle", {
          game: tU.name
        }), UU("studio:publishInStudio"), FU)
      }(UU, uU.message), !0) : (AU === aU.d.schematicBanned.code || AU === aU.d.customGameTakenDown.code) && (vU(qU()).then((uU => {
        bU(UU, uU)
      })), !0)
    }

    function bU(UU, uU) {
      !0 !== (null === uU || void 0 === uU ? void 0 : uU.takenDown) ? iU(UU, UU("general:cantJoinThisGame"), aU.d.customGameTakenDown.text) : CU(UU, "lock", UU("studio:gameTakenDownTitle", {
        game: uU.name
      }), UU("studio:viewInStudio"), uU.schematicId)
    }

    function qU() {
      return (0, gU.o)(NU.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function CU(UU, uU, FU, tU, aU) {
      !0 === await oU.NotificationProvider.showPromptPopup({
        icon: uU,
        title: FU,
        confirmText: tU,
        cancelText: UU("general:cancel")
      }).getResult() && (0, xU.navigatePreserveSearch)((0, LU.s)((0, pU.b)(aU), "manage"))
    }
    async function vU(UU) {
      try {
        return await AU.e.getGame(await WU.userContextManager.getCurrentUserContext(), UU, !0)
      } catch (uU) {
        return (0, AU.g)(uU) || console.error(`Failed to get game ${UU}`, uU), null
      }
    }

    function iU(UU, uU, FU) {
      oU.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: uU,
        subtitle: FU,
        confirmText: UU("general:ok"),
        cancelText: ""
      })
    }
  },
  10980: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => pU
    });
    var tU = FU(1663),
      aU = FU(1471),
      gU = FU(721);

    function pU(UU) {
      return UU = function(UU, uU) {
        var FU;
        const tU = new URLSearchParams(uU),
          aU = tU.get("lobby"),
          gU = tU.get("vm"),
          pU = null !== (FU = aU) && void 0 !== FU ? FU : UU.lobbyName,
          nU = null !== gU && void 0 !== gU ? gU : UU.directJoinVmUrl;
        if (pU === UU.lobbyName && nU === UU.directJoinVmUrl) return UU;
        return {
          ...UU,
          lobbyName: pU,
          directJoinVmUrl: nU
        }
      }(UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), UU = function(UU) {
        if ((0, gU.Q)(UU.directJoinVmUrl)) return UU;
        const uU = (0, aU.bb)(UU.directJoinVmUrl);
        null === uU && (UU.directJoinVmUrl = void 0);
        return UU
      }(UU = function(UU) {
        if ((0, gU.Q)(UU.gameNameWithVariation)) return UU;
        return UU.gameNameWithVariation = (0, tU.k)(UU.gameNameWithVariation), UU
      }(UU))
    }
  },
  10974: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => aU,
      f: () => pU
    });
    var tU = FU(209);
    class aU {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(UU) || this.marks.set(UU, uU)
      }
      marked() {
        return tU.R.flatMap((UU => {
          var uU;
          const FU = null !== (uU = this.marks.get(UU)) && void 0 !== uU ? uU : gU.marks.get(UU);
          return void 0 === FU ? [] : [
            [UU, FU]
          ]
        }))
      }
    }
    const gU = new aU;

    function pU(UU) {
      gU.mark(UU)
    }
  },
  10953: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => LU,
      h: () => xU,
      i: () => KU,
      l: () => WU
    });
    const tU = {
      reason: "matchNotKept"
    };
    const aU = "replays/m/",
      gU = "A-Za-z0-9_",
      pU = new RegExp(`^${aU.replace(/\//g,"\\/")}\\d{8}\\/[${gU}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var nU = FU(177),
      NU = FU(1849),
      dU = FU(112),
      AU = FU(1345),
      oU = FU(10960);

    function WU() {
      const UU = dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM);
      return null === UU ? null : (dU.currentUrl.removeSearchParam(dU.MATCH_REPLAY_PARAM), function(UU) {
        return "string" === typeof UU && pU.test(UU)
      }(UU) ? UU : null)
    }

    function KU() {
      return dU.currentUrl.getSearchParam(dU.MATCH_REPLAY_PARAM)
    }

    function xU(UU) {
      let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : KU();
      if (null === uU) return UU;
      const FU = new URL(UU, window.location.origin);
      return FU.searchParams.set(dU.MATCH_REPLAY_PARAM, uU), FU.pathname + FU.search + FU.hash
    }
    async function LU(UU) {
      (0, oU.f)(oU.b.matchDownloading);
      try {
        return {
          bytes: await NU.e.getMatchReplay(await AU.userContextManager.getCurrentUserContext(), UU),
          source: {
            fileName: UU.slice(UU.lastIndexOf("/") + 1)
          }
        }
      } catch (FU) {
        const UU = FU instanceof nU.c && 435 === FU.httpCode && ("object" === typeof(uU = FU.responseBody) && null !== uU && uU.reason === tU.reason) ? oU.b.matchNotKept : oU.b.matchDownloadFailed;
        throw new Error(UU.text, {
          cause: FU
        })
      } finally {
        (0, oU.c)(oU.b.matchDownloading)
      }
      var uU
    }
  },
  10960: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => pU,
      c: () => dU,
      f: () => AU,
      i: () => NU
    });
    var tU = FU(25);
    const aU = 1500,
      gU = 1e3,
      pU = {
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
      nU = new Set(Object.values(pU).filter((UU => "Error" === UU.type)).map((UU => UU.text)));

    function NU(UU) {
      return UU instanceof Error && nU.has(UU.message) ? UU.message : void 0
    }

    function dU(UU) {
      tU.h.ao("hideBottomMessage", UU.text)
    }

    function AU(UU) {
      var uU;
      const FU = null !== (uU = UU.timeoutMs) && void 0 !== uU ? uU : "Error" === UU.type ? aU : gU;
      tU.h.ao("showBottomMessage", {
        message: UU.text,
        timeoutLength: FU,
        type: UU.type
      })
    }
  },
  11004: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU,
      f: () => aU
    });
    let tU = Promise.resolve();

    function aU(UU) {
      tU = UU
    }

    function gU() {
      return tU
    }
  },
  10993: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      g: () => gU,
      h: () => nU,
      j: () => pU,
      n: () => NU
    });
    let tU = null,
      aU = 0;

    function gU(UU, uU) {
      return `${uU}\n${null!==UU&&void 0!==UU?UU:""}`
    }

    function pU(UU) {
      null === UU && aU++, tU = UU
    }

    function nU() {
      return aU
    }

    function NU(UU) {
      const uU = tU;
      return tU = null, null !== uU && uU.key === UU ? uU.settled : null
    }

    function dU(UU, uU, FU, tU) {
      let aU = !1;
      const gU = () => {
        null !== uU && !aU && tU() && (aU = !0, uU())
      };
      null !== uU && setTimeout(gU, 0), UU.then((UU => {
        gU(), FU(UU)
      }))
    }
  },
  10969: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      importClientLoad: () => oU,
      loadWasmPlay: () => xU,
      loadWasmPlayAhead: () => LU,
      loadWasmPreviews: () => eU
    });
    var tU = FU(5144),
      aU = FU(3472),
      gU = FU(2756),
      pU = FU(6175),
      nU = FU(5548),
      NU = FU(6205),
      dU = FU(10974);
    let AU = null;

    function oU() {
      return Promise.all([FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(271), FU.e(78)]).then((() => FU(44477)))
    }

    function WU() {
      return Promise.all([FU.e(95), FU.e(99), FU.e(116), FU.e(142), FU.e(266), FU.e(160), FU.e(159), FU.e(241), FU.e(188), FU.e(268), FU.e(114), FU.e(255), FU.e(271), FU.e(83)]).then((() => FU(44511)))
    }

    function KU() {
      Promise.all([FU.e(92), FU.e(96), FU.e(93), FU.e(97), FU.e(94), FU.e(95), FU.e(116), FU.e(113), FU.e(334), FU.e(335), FU.e(226), FU.e(307), FU.e(255), FU.e(60)]).then((() => FU(44653))).catch((() => {}))
    }

    function xU() {
      return pU.e.cancelDownloadForJoin(), (0, nU.e)(), (0, aU.e)(), (0, NU.g)(), (0, gU.h)(), KU(), oU().then((UU => {
        let {
          startJoinLoad: uU
        } = UU;
        uU()
      }), (() => {})), AU ??= WU().then((UU => ((0, dU.f)("phase_chunk"), UU.startWasmPlay(), (0, dU.f)("phase_start"), UU.followPageUiPack((UU => {
        tU.e.showGamePack(UU)
      })), UU)), (UU => {
        throw AU = null, UU
      })), AU
    }

    function LU() {
      return KU(), FU.e(135).then((() => FU(44686))).catch((() => {})), WU().then((() => {
        (0, dU.f)("phase_chunk")
      }))
    }

    function eU() {
      return WU().then((UU => {
        UU.startWasmPreviews(), UU.prefetchWasmPreviews()
      }))
    }
  },
  10984: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      i: () => AU
    });
    var tU = FU(177),
      aU = FU(2204),
      gU = FU(5242),
      pU = FU(5764),
      nU = FU(2150);
    const NU = new WeakSet;

    function dU(UU) {
      return !0 !== UU.oU && !(0, nU.e)(UU.error)
    }

    function AU(UU) {
      const uU = UU.asError(),
        {
          debugResult: FU
        } = uU;
      if (NU.has(FU) || !dU(FU)) return;
      NU.add(FU), console.log("Failed to join lobby:", uU.message);
      const nU = "timedOut" === FU.gameServerUnreachable;
      (0, aU.reportClientError)("matchmake_failed", uU.message, nU ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : tU.i[uU.code]);
      const {
        error: AU
      } = FU;
      if (AU instanceof gU.p && "default" !== AU.packSource) {
        const UU = (0, pU.f)("js", "game" === AU.packSource ? "game" : "page", (0, pU.i)(AU));
        (0, aU.reportClientError)("texture_pack", AU, UU)
      }
    }
  },
  10951: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => gU,
      g: () => pU,
      i: () => nU,
      j: () => dU,
      n: () => NU
    });
    var tU = FU(221),
      aU = FU(6136);

    function gU(UU) {
      return pU(UU) === tU.d.gameOrPluginOnPlayerAuthRejected.code
    }

    function pU(UU) {
      return "object" === typeof UU && null !== UU ? UU.code : void 0
    }

    function nU(UU) {
      var uU;
      return null !== (uU = Object.keys(aU.e).find((uU => aU.e[uU] === UU))) && void 0 !== uU ? uU : null
    }

    function NU(UU) {
      return "notWhitelisted" === UU ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const dU = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10942: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => dU,
      i: () => NU
    });
    var tU = FU(384);

    function aU(UU) {
      if (!UU.startsWith("{")) return UU;
      let uU;
      try {
        uU = JSON.parse(UU)
      } catch {
        return UU
      }
      return function(UU) {
        if (null === (0, tU.Le)(UU)) return !1;
        const {
          params: uU
        } = UU;
        return void 0 === uU || "object" === typeof uU && null !== uU && Object.values(uU).every((UU => "string" === typeof UU))
      }(uU) ? uU : UU
    }
    var gU = FU(1424),
      pU = FU(1498);

    function nU(UU) {
      return (0, gU.x)(pU.h.get().getCurrentLanguageCode(), UU.translationKey, UU.params)
    }

    function NU(UU) {
      const uU = aU(UU);
      return "string" === typeof uU ? uU : nU(uU)
    }

    function dU(UU) {
      const uU = aU(UU);
      return "string" === typeof uU ? uU : nU({
        translationKey: "moderation:kicked",
        params: {
          reason: nU(uU)
        }
      })
    }
  },
  11002: (UU, uU, FU) => {
    FU.d(uU, {
      b: () => WU,
      d: () => NU,
      e: () => dU,
      h: () => oU,
      j: () => KU
    });
    var tU = FU(177),
      aU = FU(1492),
      gU = FU(2201);
    const pU = 5e3;

    function nU(UU) {
      return UU.code !== tU.i.REQUEST_TO_MATCHMAKING || !0 === UU.debugResult.oU ? null : void 0 !== UU.debugResult.error ? (0, gU.b)(UU.debugResult.error) ? "unreachable" : null : UU.message === tU.j ? "noServer" : null
    }

    function NU(UU, uU) {
      return aU.e.errorWithCode(UU, tU.i.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== uU && Number.isFinite(uU) ? {
          retryAfterMs: uU
        } : {}
      })
    }

    function dU(UU) {
      return aU.e.errorWithCode(String(UU), tU.i.REQUEST_TO_MATCHMAKING, {
        error: UU,
        severity: "medium"
      })
    }
    const AU = new WeakSet;

    function oU(UU) {
      AU.add(UU)
    }
    class WU {
      constructor(UU, uU) {
        this.joinSignal = UU, this.onWaiting = uU, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, AU.has(UU) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const FU = function(UU, uU) {
            let FU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const tU = Math.min(Math.max(UU * 2 ** uU, 2e3), 15e3);
            return Math.round(tU * (.75 + .5 * FU()))
          }(UU, null === uU ? this.restartWaits : this.transientWaits),
          tU = performance.now();
        let aU;
        return null === uU ? (this.deadline ??= tU + 18e4, aU = this.deadline) : (this.transientDeadline ??= uU + 6e4, aU = this.transientDeadline), tU + FU > aU ? "over" : (null === uU ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(UU, uU) {
            if (uU.aborted) return Promise.resolve(!1);
            return new Promise((FU => {
              const tU = () => {
                  clearTimeout(aU), FU(!1)
                },
                aU = setTimeout((() => {
                  uU.removeEventListener("abort", tU), FU(!0)
                }), UU);
              uU.addEventListener("abort", tU, {
                once: !0
              })
            }))
          }(FU, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function KU(UU, uU, FU) {
      let tU = UU,
        gU = !1;
      for (;;) {
        var NU;
        if (!tU.result.isError()) return FU.placed(), tU;
        const UU = tU.result.asError(),
          {
            retryAfterMs: dU,
            ...AU
          } = UU.debugResult,
          oU = void 0 === dU ? nU(UU) : null;
        if (void 0 === dU && null === oU) return tU;
        const WU = await FU.waitToAskAgain(null !== dU && void 0 !== dU ? dU : pU, null === oU ? null : null !== (NU = tU.askedAt) && void 0 !== NU ? NU : tU.at);
        if ("left" === WU) return null;
        if ("over" === WU) {
          if (null !== oU && !gU) return tU;
          return {
            result: aU.e.errorWithCode(UU.message, UU.code, {
              ...AU,
              serverWaitEnded: !0
            }),
            at: tU.at,
            askedAt: tU.askedAt
          }
        }
        gU ||= null !== oU, tU = await uU("unreachable" === oU)
      }
    }
  },
  6665: (UU, uU, FU) => {
    function tU(UU, uU) {
      return pU(UU, uU)
    }

    function aU(UU, uU) {
      return pU(gU(UU), gU(uU))
    }

    function gU(UU) {
      var uU, FU, tU, aU, gU;
      return {
        textureOverrides: null !== (uU = UU.textureOverrides) && void 0 !== uU ? uU : {},
        modelOverrides: null !== (FU = UU.modelOverrides) && void 0 !== FU ? FU : {},
        skyBoxes: null !== (tU = UU.skyBoxes) && void 0 !== tU ? tU : {},
        customCss: null !== (aU = UU.customCss) && void 0 !== aU ? aU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (gU = UU.animations) && void 0 !== gU ? gU : {}
      }
    }

    function pU(UU, uU) {
      if (UU === uU) return !0;
      if ("object" !== typeof UU || "object" !== typeof uU || null === UU || null === uU || Array.isArray(UU) !== Array.isArray(uU)) return !1;
      const FU = UU,
        tU = uU,
        aU = Object.keys(FU);
      return aU.length === Object.keys(tU).length && aU.every((UU => Object.prototype.hasOwnProperty.call(tU, UU) && pU(FU[UU], tU[UU])))
    }
    FU.d(uU, {
      d: () => aU,
      e: () => tU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);