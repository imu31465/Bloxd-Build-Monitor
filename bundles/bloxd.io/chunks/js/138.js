export const id = 138;
export const ids = [138, 198];
export const modules = {
  11781: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => An
    });
    var tN = eN(1886),
      ON = eN(21),
      VN = eN(6700),
      uN = eN(77),
      KN = eN(1791);
    var HN = eN(2428),
      FN = eN(1875),
      fN = eN(1666),
      rN = eN(1441),
      dN = eN(11784),
      LN = eN(11792),
      BN = eN(11794),
      jN = eN(2840),
      TN = eN(730),
      hN = eN(1375),
      RN = eN(1434),
      XN = eN(27),
      YN = eN(1478),
      gN = eN(2152),
      JN = eN(125),
      iN = eN(817),
      wN = eN(2707),
      ZN = eN(1635),
      bN = eN(1783),
      GN = eN(5918),
      sN = eN(6479),
      cN = eN(6258),
      oN = eN(6184),
      yN = eN(5712),
      CN = eN(2859),
      MN = eN(138),
      DN = eN(11803),
      pN = eN(143),
      vN = eN(429),
      IN = eN(757),
      SN = eN(6213),
      kN = eN(423),
      UN = eN(5762),
      QN = eN(2788),
      lN = eN(5629),
      xN = eN(1670),
      aN = eN(1811),
      PN = eN(7408),
      EN = eN(1862),
      mN = eN(11817),
      WN = eN(5523),
      zN = eN(1521);

    function qN() {
      (0, uN.useEffect)((() => {
        WN.f.skipPlayWait()
      }), [])
    }

    function AN(NN) {
      let {
        onApply: nN,
        onSkip: eN
      } = NN;
      const {
        t: tN
      } = (0, rN.D)();
      return qN(), (0, zN.jsx)(xN.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, zN.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [tN("customTexturePack:downloadPrompt"), (0, zN.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: tN("customTexturePack:authorWarning")
          }), (0, zN.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: tN("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: nN
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: eN
        }
      })
    }

    function Nn(NN) {
      let {
        onRetry: nN,
        onSkip: eN
      } = NN;
      return qN(), (0, zN.jsx)(xN.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: nN
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: eN
        }
      })
    }
    async function nn(NN, nN) {
      let eN = !1;
      const tN = fN.NotificationProvider.showCustomPopup({
          body: nN => NN((() => {
            eN = !0, nN()
          }), nN),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        ON = () => {
          tN.tearDownNotification()
        };
      return null === nN || void 0 === nN || nN.addEventListener("abort", ON, {
        once: !0
      }), await tN.getResult(), null === nN || void 0 === nN || nN.removeEventListener("abort", ON), eN && !(null !== nN && void 0 !== nN && nN.aborted)
    }

    function en(NN) {
      return nn(((NN, nN) => (0, zN.jsx)(Nn, {
        onRetry: NN,
        onSkip: nN
      })), NN)
    }

    function tn() {
      return nn(((NN, nN) => (0, zN.jsx)(AN, {
        onApply: NN,
        onSkip: nN
      })))
    }
    tn.failed = (NN, nN) => (0, EN.h)(nN) ? Promise.resolve(!1) : en();
    let On = {
      wanted: !1
    };
    let Vn = null;

    function un(NN) {
      NN.setGamePackConfirm(tn), Vn = NN
    }
    var Kn = eN(2757),
      Hn = eN(40),
      Fn = eN(5726),
      fn = eN(7475);
    const rn = 1e4;
    async function dn(NN, nN) {
      const eN = await (0, PN.d)(nN);
      if (eN) return {
        pack: eN,
        key: nN
      };
      const tN = await hN.userContextManager.getCurrentUserContext(),
        ON = (await EN.d.getGame(tN, NN, !0)).customTexturePackKey;
      if (!ON) return null;
      const VN = await (0, PN.d)(ON);
      if (!VN) throw new Error("The texture pack could not be found");
      return {
        pack: VN,
        key: ON
      }
    }

    function Ln(NN) {
      let {
        schematicId: nN,
        texturePackKey: eN,
        fetched: tN,
        onClose: ON
      } = NN;
      const [VN, KN] = (0, uN.useState)("prompt"), [HN, FN] = (0, uN.useState)(null), fN = (0, Kn.e)();

      function rN() {
        ON()
      }
      return "prompt" === VN ? (0, zN.jsx)(AN, {
        onApply: async function() {
          KN("downloading");
          try {
            const NN = null !== tN && void 0 !== tN ? tN : await dn(nN, eN);
            if (!fN.current) return;
            if (!NN) return void ON();
            if ((0, UN.l)(NN.pack)) return void KN("refused");
            const VN = lN.c.toJson(),
              uN = lN.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (lN.c.setFromJson(NN.pack, "customGame"), await lN.c.saveTemporaryTexturePack(NN.key), fN.current) return void(0, gN.reloadBloxd)();
            lN.c.setFromJson(VN, uN), await (0, Fn.s)(Hn.e)
          } catch (NN) {
            FN(NN instanceof Error ? NN.message : String(NN)), KN("error")
          }
        },
        onSkip: rN
      }) : "downloading" === VN ? (0, zN.jsx)(xN.i, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, zN.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, zN.jsx)(aN.c, {
            showFace: !0
          })
        })
      }) : "error" === VN ? (0, zN.jsx)(xN.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: HN,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: rN
        }
      }) : "refused" === VN ? (0, zN.jsx)(xN.i, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: rN
        }
      }) : null
    }
    async function Bn(NN, nN) {
      await lN.c.indexedDbValuesAreLoaded();
      const eN = await hN.userContextManager.getCurrentUserContext(),
        tN = (0, IN.o)(NN);
      let ON;
      try {
        ON = await (0, PN.e)(eN, tN)
      } catch (FN) {
        return console.error("Failed to get game", FN), void(null !== nN && void 0 !== nN && nN.aborted || (0, EN.h)(FN) || lN.c.isUsingCustomGameTexturePack(tN) || !await en(nN) || await Bn(NN, nN))
      }
      if (null !== nN && void 0 !== nN && nN.aborted) return;
      const VN = ON.customTexturePackKey;
      if (!VN) return void(lN.c.isUsingTemporaryTexturePack() && ((0, gN.reloadBloxd)(), await new Promise((() => {}))));
      if (lN.c.isUsingTemporaryTexturePack() && lN.c.getTemporaryTexturePackSource() === VN) return;
      let uN;
      if (!lN.c.isUsingTemporaryTexturePack() && lN.c.getId() === QN.s.CUSTOM) {
        let NN, eN;
        try {
          NN = await Promise.race([dn(tN, VN), new Promise((NN => {
            eN = window.setTimeout(NN, rn)
          }))])
        } catch (FN) {
          console.error("Failed to fetch the game's texture pack to compare", FN)
        } finally {
          window.clearTimeout(eN)
        }
        if (null !== nN && void 0 !== nN && nN.aborted || null === NN) return;
        if (void 0 !== NN && !(0, UN.l)(NN.pack) && (0, fn.d)(NN.pack, lN.c.toJson())) return void lN.c.noteOwnPackIsGamePack(NN.key);
        uN = NN
      }
      const KN = fN.NotificationProvider.showCustomPopup({
          body: NN => (0, zN.jsx)(Ln, {
            schematicId: tN,
            texturePackKey: VN,
            fetched: uN,
            onClose: NN
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        HN = () => {
          KN.tearDownNotification()
        };
      null === nN || void 0 === nN || nN.addEventListener("abort", HN, {
        once: !0
      }), await KN.getResult(), null === nN || void 0 === nN || nN.removeEventListener("abort", HN)
    }
    var jn = eN(4364),
      Tn = eN(6204),
      hn = eN(6171),
      Rn = eN(2236),
      Xn = eN(11819),
      Yn = eN(2196),
      gn = eN(11823),
      Jn = eN(2761),
      wn = eN(11825),
      Zn = eN(5991);
    class bn extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var Gn = eN(6759),
      sn = eN(11833),
      cn = eN(1542),
      yn = eN(2146),
      Cn = eN(1060),
      Mn = eN(11840),
      Dn = eN(1224),
      pn = eN(11846),
      vn = eN(1855),
      In = eN(1241),
      Sn = eN(3096),
      kn = eN(935);

    function Un() {
      !(0, kn.k)("portrait_fov_v1") && (0, In.e)() && ((0, kn.o)("portrait_fov_v1"), (0, Sn.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, vn.flushClientAnalyticsEvents)())
    }
    var Qn = eN(1211);

    function xn(NN, nN, eN) {
      let tN = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, DN.k)();
      const ON = (0, DN.h)((0, MN.d)(NN, nN), tN);
      return void 0 === eN ? ON : (0, MN.r)(ON, eN)
    }

    function an() {
      HN.gameBridge.send("setLookSensitivity", (0, pn.c)())
    }
    const Pn = 45e3;

    function En(NN) {
      return jN.d.setupDiscordLobby(NN, "classic").then((() => ({
        next: "matchmake",
        discordContext: NN
      }))).catch((NN => (console.error("Failed to setup discord lobby", NN), {
        next: "back"
      })))
    }

    function mn(NN) {
      switch (NN.next) {
        case "joinWithContext":
          return En(NN.discordContext);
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

    function Wn(NN) {
      if (null === NN || void 0 === NN || !NN.isError()) return !1;
      const nN = NN.asError();
      return nN.code === TN.n.REQUEST_TO_MATCHMAKING && !(0, yn.d)(nN.debugResult.error)
    }

    function zn(NN) {
      return !0 === (null === NN || void 0 === NN ? void 0 : NN.isError()) && !0 === NN.asError().debugResult.serverWaitEnded
    }
    async function qn(NN, nN, eN, tN) {
      const uN = (0, Gn.E)(nN);
      async function KN(NN, nN, eN, KN) {
        if (KN.aborted) return null;
        null === ON.d.get("gameEntrySource") && (0, ON.o)("directPlayUrl"), Cn.F && (0, mN.loadWasmPlay)().catch((() => {})), ON.d.set({
          gameState: "findingLobby"
        }), XN.k.dr("loadingScreenState", "loadingPage:findingLobby");
        const FN = await hN.userContextManager.getCurrentUserContext();
        FN.playerHasRank("admin") || HN.gameBridge.send("setRequestedReview", null), HN.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: nN,
          discordContext: NN instanceof vN.i ? NN.getSerialisableParams() : null
        });
        const fN = WN.f.playInputAt();
        (0, Rn.j)(null !== fN && void 0 !== fN ? fN : performance.now()), tN.fromTap = null !== fN, tN.mark("phase_join_started");
        const rN = await async function(NN, nN, eN, tN, ON, uN, KN) {
          try {
            await (0, Qn.k)(VN.reqLibsLoadedPromise, Pn, "Required libraries timed out")
          } catch (HN) {
            const NN = HN instanceof Qn.d ? `Required libraries still loading after ${Pn/1e3} s: ${(0,VN.requiredLibsPending)().join(", ")}` : HN.toString();
            return YN.c.errorWithCode(NN, TN.n.LOAD_REQUIRED_LIBS, {
              error: HN,
              severity: "medium"
            })
          }
          return XN.k.dr("matchmakeAndPlayStepCompleted", {
            step: TN.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), KN.mark("phase_libs"), (0, VN.matchmakeAndPlayMaybeUnloaded)(NN, nN, eN, tN, ON, uN, KN)
        }(NN, nN, eN, FN, KN, uN, tN), dN = rN.isError() ? rN.asError() : null;
        if (KN.aborted) return dN && (0, gn.f)(rN), HN.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== dN && void 0 !== dN && dN.debugResult.HV) return console.log("Join cancelled:", dN.message), null;
        if (dN) return rN;
        const {
          gameNameWithVariation: LN,
          lobbyName: BN
        } = rN.getValue();
        return an(), (0, cn.W)().setGameViewShown(!0), FN.recordJoin(LN, BN), (0, SN.d)(LN), (0, ZN.L)(), rN
      }
      return uN && (0, ON.o)("updateRejoin"), (0, Jn.l)((async ON => {
        tN.mark("phase_prepared");
        const VN = RN.j.waitOnCheckFromPlay();
        try {
          var FN;
          let tN = NN,
            VN = await KN(tN, nN, eN, ON);
          for (let NN = 0; uN && NN < Gn.k; NN++) {
            if (zn(VN)) {
              if ("string" !== typeof tN || !(0, kN.E)(tN)) break;
              NN = Gn.k - 1, (0, sn.i)(ON)
            }
            if (!Wn(VN) || !await (0, Gn.F)((0, Gn.q)(NN), ON)) break;
            tN = (0, Gn.r)(tN, NN + 1, "string" === typeof tN && (0, kN.E)(tN)), VN = await KN(tN, nN, eN, ON)
          }
          return null !== (FN = VN) && void 0 !== FN && FN.isError() && (0, gn.f)(VN), VN
        } catch (fN) {
          if ((0, Yn.reportClientError)("matchmake_failed", fN, "unexpected"), HN.gameBridge.send("leaveGame", {
              reloadPath: ON.aborted ? null : "/"
            }), ON.aborted) return null;
          throw fN
        } finally {
          VN()
        }
      }), (async NN => {
        var eN;
        if (uN) return;
        const tN = (0, ZN.D)();
        null !== tN && (await tN, NN.aborted) || (null !== (eN = pN.b[nN]) && void 0 !== eN && eN.playAdBeforeMatchmaking ? (WN.f.skipPlayWait(), await new Promise((NN => {
          (0, ZN.eb)((() => {
            NN(!0)
          }), "video_start")
        }))) : (0, ZN.eb)((() => {}), "video_start"))
      }))
    }

    function An() {
      const {
        t: NN
      } = (0, rN.D)(), nN = (0, FN.useNavigatePreserveSearch)(), eN = (0, tN.w)(), jN = (0, tN.I)(), RN = (0, uN.useRef)({
        t: NN,
        navigate: nN
      });
      RN.current = {
        t: NN,
        navigate: nN
      };
      const MN = (0, uN.useRef)("");
      MN.current = eN.pathname + eN.search;
      const {
        gameState: vN,
        clientEscMenuOptions: SN
      } = (0, ON.s)(["gameState", "clientEscMenuOptions"]), UN = (0, uN.useRef)(null), QN = (0, uN.useRef)(!1), lN = (0, uN.useRef)(!1), [xN, aN] = (0, uN.useState)(0);
      var PN;
      (0, KN.e)(cn.d, (() => {
        lN.current = !0, aN((NN => NN + 1))
      })), (0, uN.useEffect)((() => () => {
        XN.k.dr("leftPlayPage")
      }), []), (0, Jn.p)(), (0, Jn.s)(), PN = Cn.F, (0, uN.useEffect)((() => {
        if (!PN) return;
        let NN = !0;
        return (0, mN.loadWasmPlay)().then((nN => {
          NN && un(nN)
        })).catch((() => {})), () => {
          var nN;
          NN = !1, On.wanted = !1, null === (nN = Vn) || void 0 === nN || nN.setGamePackConfirm(null), Vn = null
        }
      }), [PN]), (0, uN.useEffect)((() => {
        var NN, nN, tN, uN;
        (0, VN.needGameClientNow)();
        const KN = lN.current;
        lN.current = !1;
        const {
          t: rN,
          navigate: bN
        } = RN.current, GN = (0, jn.m)(jN, eN.search);
        if (jN.lobbyName && !new URLSearchParams(eN.search).has("lobby")) return void bN(xn(GN.gameNameWithVariation, GN.lobbyName, GN.review), {
          replace: !0
        });
        let vN = Promise.resolve({
          next: "matchmake"
        });
        const SN = new AbortController,
          xN = (0, jn.i)(eN.pathname, GN.lobbyName, ON.d.get("discordContext"));
        if (eN.pathname === jn.e) {
          if (null === xN) return void bN("/")
        } else if (!GN.gameNameWithVariation || !(0, kN.D)(GN.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${GN.gameNameWithVariation}`), void bN(-1);
        const aN = UN.current;
        if (!KN && null !== aN && GN.gameNameWithVariation === aN.gameNameWithVariation && GN.lobbyName === aN.lobbyName) return;
        if (HN.gameBridge.latest("connectedGame").replay) return void(0, Jn.j)(null);
        if ("releaseCountdown" === (null === (NN = (0, CN.h)(GN.gameNameWithVariation)) || void 0 === NN ? void 0 : NN.type)) return console.error(`Game hasn't been released yet: ${GN.gameNameWithVariation}`), void bN(-1);
        null !== xN ? vN = En(xN) : (0, iN.isDiscordClient)() && (0, jn.j)(GN.lobbyName) && (vN = (0, jn.l)(GN.lobbyName, {
          getActivitySdk: () => ZN.bloxdSdkManager.discordActivity(),
          getUserContext: () => hN.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: Tn.c
        }).then(mn, (() => ({
          next: "matchmake"
        }))));
        const PN = QN.current;
        QN.current = !1, (0, ZN.F)(), HN.gameBridge.send("setRequestedReview", null !== (nN = GN.review) && void 0 !== nN ? nN : null), ON.d.set({
          gameState: "loadingScreen"
        });
        const EN = function() {
            On.wanted = !1;
            const NN = {
              wanted: !0
            };
            return On = NN, () => NN.wanted
          }(),
          qN = new Xn.b,
          AN = GN.gameNameWithVariation,
          Nn = void 0 !== AN && (0, IN.k)(AN);
        let nn = Promise.resolve();
        if (AN && (Cn.F || Nn)) {
          const NN = (Cn.F ? Promise.all([(0, mN.loadWasmPlay)(), hN.userContextManager.getCurrentUserContext()]).then((NN => {
            let [nN, eN] = NN;
            if (qN.mark("phase_pack_begin"), EN()) return (0, Mn.i)(), un(nN), nN.packForGame(AN, eN, EN)
          })) : Bn(AN, SN.signal)).catch((NN => {
            console.error("Failed to check for custom texture pack", NN)
          })).then((() => {
            qN.mark("phase_pack")
          }));
          nn = NN;
          const nN = Cn.F && !Nn ? (0, mN.loadWasmPlay)().catch((() => {})) : NN,
            eN = vN;
          vN = nN.then((() => eN))
        }
        Cn.F && (0, Mn.m)(nn);
        const en = {
          wasm: Cn.F,
          game: GN.gameNameWithVariation,
          custom: Nn,
          lobbyName: null !== (tN = GN.lobbyName) && void 0 !== tN ? tN : null,
          direct: null !== GN.directJoinVmUrl && void 0 !== GN.directJoinVmUrl,
          discord: null !== xN || (0, jn.j)(GN.lobbyName),
          adBeforeMatchmaking: void 0 !== AN && !0 === (null === (uN = pN.b[AN]) || void 0 === uN ? void 0 : uN.playAdBeforeMatchmaking),
          afterAnother: null !== UN.current || (0, Jn.c)()
        };
        (0, wn.n)(null), (0, Zn.d)();
        const tn = !(Vn = en).wasm || void 0 === Vn.game || Vn.custom || Vn.direct || Vn.discord || Vn.adBeforeMatchmaking || Vn.afterAnother ? null : () => {
          (0, Rn.g)(function() {
            var NN;
            return null !== (NN = WN.f.playInputAt()) && void 0 !== NN ? NN : performance.now()
          }()),
          function(NN, nN, eN, tN) {
            const ON = (0, wn.k)();
            VN.matchmakingLibrariesPromise.then((NN => {
              var eN;
              null === (eN = NN.loadGameAheadOfCode) || void 0 === eN || eN.call(NN, nN, tN)
            })).catch((() => {})), (0, wn.n)({
              key: (0, wn.g)(NN, nN),
              settled: Promise.all([VN.matchmakingLibrariesPromise, hN.userContextManager.getCurrentUserContext()]).then((tN => {
                let [VN, uN] = tN;
                if ((0, wn.k)() !== ON) throw new bn;
                if (void 0 === VN.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return eN.mark("phase_ahead_sent"), VN.matchmakeForAhead(NN, nN, uN).then((NN => (eN.markAnswer("ahead", NN), NN)))
              })).catch((NN => ({
                result: NN instanceof bn ? YN.c.errorWithCode(NN.message, TN.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  HV: !0
                }) : YN.c.errorWithCode(String(NN), TN.n.REQUEST_TO_MATCHMAKING, {
                  error: NN,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(en.lobbyName, en.game, qN, rn)
        };
        var Vn;
        const Kn = null !== UN.current;
        UN.current = null, (0, Jn.j)(null);
        const Hn = () => {
          PN || HN.gameBridge.latest("connectedGame").review ? (0, FN.navigateToHomePage)() : (QN.current = Kn, bN(-1))
        };
        let Fn = !1;
        const fn = eN.pathname + eN.search,
          rn = () => !Fn && MN.current === fn;
        return (0, wn.c)(vN, tn, (NN => {
          let {
            next: nN,
            discordContext: eN
          } = NN;
          rn() && (qN.mark("phase_gate"), "matchmake" === nN ? qn(null !== eN && void 0 !== eN ? eN : GN.lobbyName, eN ? "classic" : GN.gameNameWithVariation, GN.directJoinVmUrl, qN).then((NN => {
            if (null !== NN && rn())
              if (NN.isError()) {
                var nN, eN;
                const tN = NN.asError(),
                  VN = null !== (nN = tN.debugResult.severity) && void 0 !== nN ? nN : "high";
                if (XN.k.dr("joinFailed", {
                    step: null !== (eN = tN.code) && void 0 !== eN ? eN : null,
                    severity: VN
                  }), (0, yn.d)(tN.debugResult.error)) return void yn.f.reload();
                if (tN.code === TN.n.SHADER_PACK) return void(0, hn.e)(tN.message, bN);
                const uN = ON.d.get("gameEntrySource"),
                  KN = (0, DN.k)(),
                  FN = tN.code === TN.n.INITIALISE_WEBGL ? (0, cN.c)() : null,
                  {
                    error: jN
                  } = tN.debugResult;
                let hN;
                if ((0, BN.d)(rN, tN)) hN = Promise.resolve(!1);
                else if (null !== FN) hN = (0, cN.o)(FN);
                else if (jN instanceof yN.l) hN = (0, oN.g)(jN);
                else {
                  let NN;
                  switch (VN) {
                    case "low":
                      NN = "face-diagonal-mouth";
                      break;
                    case "medium":
                      NN = "face-worried";
                      break;
                    case "high":
                      NN = "face-dizzy"
                  }
                  const nN = jN instanceof Qn.d;
                  let eN = (0, dN.h)(tN.message);
                  nN ? eN = rN("general:gameFilesStalled") : tN.debugResult.gameServerUnreachable ? eN = rN((0, JN.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, LN.g)(tN.debugResult.joinFailure) && (eN = rN((0, LN.m)()));
                  hN = fN.NotificationProvider.showPromptPopup({
                    icon: NN,
                    title: TN.H[tN.code],
                    subtitle: (0, zN.jsxs)(zN.Fragment, {
                      children: [eN, jN instanceof Error && !nN && (0, zN.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, zN.jsx)(sN.c, {
                          errorString: jN.stack
                        })
                      })]
                    }),
                    confirmText: rN("general:tryAgain"),
                    cancelText: rN("general:cancel")
                  }).getResult().then((NN => !0 === NN))
                }
                hN.then((NN => {
                  if (NN) {
                    (0, ON.o)(uN);
                    const NN = xn(GN.gameNameWithVariation, GN.lobbyName, GN.review, KN);
                    "low" === VN ? bN(NN) : (0, gN.reloadBloxd)(NN)
                  }
                })), HN.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), Hn()
              } else {
                const {
                  gameNameWithVariation: nN,
                  lobbyName: eN
                } = NN.getValue();
                UN.current = {
                  gameNameWithVariation: nN,
                  lobbyName: eN
                };
                const tN = xn(nN, eN, GN.review);
                bN(tN, {
                  replace: !0
                })
              }
          })).catch((NN => {
            if (!rn()) return;
            XN.k.dr("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const nN = (0, DN.k)();
            fN.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, zN.jsxs)(zN.Fragment, {
                children: [rN("homePage:pleaseCopyError"), (0, zN.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, zN.jsx)(sN.c, {
                    errorString: NN.stack
                  })
                })]
              }),
              confirmText: rN("general:tryAgain"),
              cancelText: rN("general:cancel")
            }).getResult().then((NN => {
              !0 === NN && (0, gN.reloadBloxd)(xn(GN.gameNameWithVariation, GN.lobbyName, GN.review, nN))
            })), Hn()
          })) : "discordLogin" === nN ? ((0, wN.c)(), (0, FN.navigateToHomePage)()) : bN(-1))
        }), rn), () => {
          Fn = !0, SN.abort()
        }
      }), [jN, eN.search, eN.pathname, xN]), (0, uN.useEffect)((() => {
        const NN = "inGame" === vN && (0, GN.q)();
        SN.disableFullscreen && (0, bN.e)() ? (0, bN.g)() : SN.disableFullscreen || !(0, bN.f)() || NN || (0, bN.n)({
          automatic: !0
        })
      }), [vN, SN]), (0, uN.useEffect)((() => {
        "inGame" === vN && an()
      }), [vN, SN]), (0, uN.useEffect)((() => {
        if ("inGame" !== vN) return;
        const NN = (0, Dn.M)(an),
          nN = (0, XN.l)("appManagerUpdated|isTouchScreen", an),
          eN = ((0, Dn.C)() && Un(), (0, Dn.M)((NN => {
            NN && Un()
          })));
        return () => {
          NN(), nN(), eN()
        }
      }), [vN]), (0, uN.useEffect)((() => {
        "inGame" !== vN && ON.d.set({
          openInGameMenuName: null
        })
      }), [vN]);
      const EN = function(NN) {
        const nN = (0, ON.k)(NN),
          [eN, tN] = (0, uN.useState)(0),
          [VN, HN] = (0, uN.useState)(!1);
        (0, KN.e)("gameJoined", (() => {
          (0, ON.k)(ON.d.get("gameState")) && (tN((NN => NN + 1)), HN(!0))
        })), (0, uN.useEffect)((() => {
          nN || HN(!1)
        }), [nN]);
        const FN = "inGame" === NN;
        return {
          mounted: FN || nN && VN,
          shown: FN,
          key: eN
        }
      }(vN);
      return (0, zN.jsx)(zN.Fragment, {
        children: EN.mounted && (0, zN.jsx)(VN.InGameUi, {
          shown: EN.shown
        }, EN.key)
      })
    }
  },
  7408: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => uN,
      e: () => VN
    });
    var tN = eN(1448),
      ON = eN(1862);
    async function VN(NN, nN) {
      try {
        return await ON.d.getGame(NN, nN, !0)
      } catch (eN) {
        if ((0, ON.h)(eN)) throw eN;
        return console.error("Failed to get game, asking again", eN), await ON.d.getGame(NN, nN, !0)
      }
    }
    async function uN(NN) {
      const nN = await fetch(`${tN.clientSideServerUrls.s3Url}/${NN}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === nN.status || 403 === nN.status) return null;
      if (!nN.ok) throw new Error(`Failed to download the texture pack (${nN.status})`);
      return await nN.json()
    }
  },
  11794: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => TN,
      f: () => hN
    });
    var tN = eN(730),
      ON = eN(888),
      VN = eN(757),
      uN = eN(1329),
      KN = eN(423),
      HN = eN(2428),
      FN = eN(2859),
      fN = eN(1862),
      rN = eN(1666),
      dN = eN(1375),
      LN = eN(11792),
      BN = eN(1875),
      jN = eN(1903);

    function TN(NN, nN) {
      const eN = !0 === nN.debugResult.gameRefused,
        VN = eN || nN.code === tN.n.REQUEST_TO_MATCHMAKING ? (0, LN.q)(nN.message) : null;
      if (null !== VN) return gN(NN, NN((0, LN.u)(VN)), NN(LN.s[VN])), !0;
      if (eN) return async function(NN) {
        const {
          gameNameWithVariation: nN,
          lobbyName: eN,
          shownLobbyName: tN
        } = HN.gameBridge.latest("connectedGame"), ON = "classic" === nN && (0, KN.C)(eN) ? tN : await (0, FN.f)(NN, nN, eN);
        return "" !== ON ? NN("general:cantJoinGame", {
          game: ON
        }) : NN("general:cantJoinThisGame")
      }(NN).then((eN => {
        gN(NN, eN, nN.message)
      })), !0;
      const {
        joinFailure: uN
      } = nN.debugResult, fN = "refused" === (null === uN || void 0 === uN ? void 0 : uN.at) ? uN.code : null;
      return fN === ON.b.reviewLobbyEmpty.code ? (gN(NN, NN("general:cantJoinThisGame"), ON.b.reviewLobbyEmpty.text), !0) : fN === ON.b.schematicNotPublished.code ? (async function(NN, nN) {
        const eN = RN(),
          tN = await YN(eN);
        if (null === tN || tN.gamePublished || !await async function(NN) {
            const nN = await dN.userContextManager.getCurrentUserContext();
            return !nN.playerHasRank("developer") || nN.getPlayerName() === NN.owner.name
          }(tN)) return void gN(NN, NN("general:cantJoinThisGame"), nN);
        await XN(NN, "rocket-launch", NN("studio:gameNotPublishedTitle", {
          game: tN.name
        }), NN("studio:publishInStudio"), eN)
      }(NN, nN.message), !0) : (fN === ON.b.schematicBanned.code || fN === ON.b.customGameTakenDown.code) && (YN(RN()).then((nN => {
        hN(NN, nN)
      })), !0)
    }

    function hN(NN, nN) {
      !0 !== (null === nN || void 0 === nN ? void 0 : nN.takenDown) ? gN(NN, NN("general:cantJoinThisGame"), ON.b.customGameTakenDown.text) : XN(NN, "lock", NN("studio:gameTakenDownTitle", {
        game: nN.name
      }), NN("studio:viewInStudio"), nN.schematicId)
    }

    function RN() {
      return (0, VN.o)(HN.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function XN(NN, nN, eN, tN, ON) {
      !0 === await rN.NotificationProvider.showPromptPopup({
        icon: nN,
        title: eN,
        confirmText: tN,
        cancelText: NN("general:cancel")
      }).getResult() && (0, BN.navigatePreserveSearch)((0, jN.t)((0, uN.c)(ON), "manage"))
    }
    async function YN(NN) {
      try {
        return await fN.d.getGame(await dN.userContextManager.getCurrentUserContext(), NN, !0)
      } catch (nN) {
        return (0, fN.h)(nN) || console.error(`Failed to get game ${NN}`, nN), null
      }
    }

    function gN(NN, nN, eN) {
      rN.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: nN,
        subtitle: eN,
        confirmText: NN("general:ok"),
        cancelText: ""
      })
    }
  },
  11819: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => VN,
      c: () => KN
    });
    var tN = eN(880),
      ON = eN(2070);
    class VN {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(NN) || this.marks.set(NN, nN)
      }
      markAnswer(NN, nN) {
        this.mark("ahead" === NN ? "phase_ahead_answered" : "phase_own_answered", nN.at);
        const eN = "ahead" === NN ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === nN.askedAt || this.asks.has(eN) || this.asks.set(eN, {
          sentAtMs: nN.askedAt,
          readAtMs: nN.at
        })
      }
      arrivals() {
        return tN.M.flatMap((NN => {
          const nN = this.asks.get(NN),
            eN = void 0 === nN ? void 0 : (0, ON.d)(nN.sentAtMs, nN.readAtMs);
          return void 0 === eN ? [] : [
            [NN, eN]
          ]
        }))
      }
      marked() {
        return tN.M.flatMap((NN => {
          var nN;
          const eN = null !== (nN = this.marks.get(NN)) && void 0 !== nN ? nN : uN.marks.get(NN);
          return void 0 === eN ? [] : [
            [NN, eN]
          ]
        }))
      }
    }
    const uN = new VN;

    function KN(NN) {
      uN.mark(NN)
    }
  },
  11803: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => jN,
      h: () => BN,
      k: () => LN,
      l: () => dN
    });
    const tN = {
      reason: "matchNotKept"
    };
    const ON = "replays/m/",
      VN = "A-Za-z0-9_",
      uN = new RegExp(`^${ON.replace(/\//g,"\\/")}\\d{8}\\/[${VN}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var KN = eN(730),
      HN = eN(1862),
      FN = eN(133),
      fN = eN(1375),
      rN = eN(11812);

    function dN() {
      const NN = FN.currentUrl.getSearchParam(FN.MATCH_REPLAY_PARAM);
      return null === NN ? null : (FN.currentUrl.removeSearchParam(FN.MATCH_REPLAY_PARAM), function(NN) {
        return "string" === typeof NN && uN.test(NN)
      }(NN) ? NN : null)
    }

    function LN() {
      return FN.currentUrl.getSearchParam(FN.MATCH_REPLAY_PARAM)
    }

    function BN(NN) {
      let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LN();
      if (null === nN) return NN;
      const eN = new URL(NN, window.location.origin);
      return eN.searchParams.set(FN.MATCH_REPLAY_PARAM, nN), eN.pathname + eN.search + eN.hash
    }
    async function jN(NN) {
      (0, rN.h)(rN.e.matchDownloading);
      try {
        return {
          bytes: await HN.d.getMatchReplay(await fN.userContextManager.getCurrentUserContext(), NN),
          source: {
            fileName: NN.slice(NN.lastIndexOf("/") + 1)
          }
        }
      } catch (eN) {
        const NN = eN instanceof KN.e && 435 === eN.httpCode && ("object" === typeof(nN = eN.responseBody) && null !== nN && nN.reason === tN.reason) ? rN.e.matchNotKept : rN.e.matchDownloadFailed;
        throw new Error(NN.text, {
          cause: eN
        })
      } finally {
        (0, rN.f)(rN.e.matchDownloading)
      }
      var nN
    }
  },
  11812: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => uN,
      f: () => FN,
      h: () => fN,
      i: () => HN
    });
    var tN = eN(27);
    const ON = 1500,
      VN = 1e3,
      uN = {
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
      KN = new Set(Object.values(uN).filter((NN => "Error" === NN.type)).map((NN => NN.text)));

    function HN(NN) {
      return NN instanceof Error && KN.has(NN.message) ? NN.message : void 0
    }

    function FN(NN) {
      tN.k.dr("hideBottomMessage", NN.text)
    }

    function fN(NN) {
      var nN;
      const eN = null !== (nN = NN.timeoutMs) && void 0 !== nN ? nN : "Error" === NN.type ? ON : VN;
      tN.k.dr("showBottomMessage", {
        message: NN.text,
        timeoutLength: eN,
        type: NN.type
      })
    }
  },
  11840: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => HN,
      f: () => uN,
      i: () => KN,
      m: () => VN
    });
    let tN = Promise.resolve(),
      ON = !1;

    function VN(NN) {
      tN = NN, ON = !1;
      const nN = () => {
        tN === NN && (ON = !1)
      };
      NN.then(nN, nN)
    }

    function uN() {
      return tN
    }

    function KN() {
      ON = !0
    }

    function HN() {
      return ON
    }
  },
  11825: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => FN,
      g: () => VN,
      k: () => KN,
      n: () => uN,
      q: () => HN
    });
    let tN = null,
      ON = 0;

    function VN(NN, nN) {
      return `${nN}\n${null!==NN&&void 0!==NN?NN:""}`
    }

    function uN(NN) {
      null === NN && ON++, tN = NN
    }

    function KN() {
      return ON
    }

    function HN(NN) {
      const nN = tN;
      return tN = null, null !== nN && nN.key === NN ? nN.settled : null
    }

    function FN(NN, nN, eN, tN) {
      let ON = !1;
      const VN = () => {
        null !== nN && !ON && tN() && (ON = !0, nN())
      };
      null !== nN && setTimeout(VN, 0), NN.then((NN => {
        VN(), eN(NN)
      }))
    }
  },
  11817: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      importClientLoad: () => rN,
      loadWasmPlay: () => BN,
      loadWasmPlayAhead: () => jN,
      loadWasmPreviews: () => TN
    });
    var tN = eN(5629),
      ON = eN(3015),
      VN = eN(2768),
      uN = eN(6673),
      KN = eN(4788),
      HN = eN(6705),
      FN = eN(11819);
    let fN = null;

    function rN() {
      return Promise.all([eN.e(101), eN.e(120), eN.e(148), eN.e(275), eN.e(164), eN.e(165), eN.e(281), eN.e(80)]).then((() => eN(45411)))
    }

    function dN() {
      return Promise.all([eN.e(97), eN.e(101), eN.e(120), eN.e(148), eN.e(275), eN.e(164), eN.e(165), eN.e(250), eN.e(194), eN.e(313), eN.e(119), eN.e(281), eN.e(264), eN.e(348), eN.e(85)]).then((() => eN(45442)))
    }

    function LN() {
      Promise.all([eN.e(94), eN.e(98), eN.e(95), eN.e(99), eN.e(96), eN.e(97), eN.e(120), eN.e(346), eN.e(347), eN.e(116), eN.e(232), eN.e(282), eN.e(264), eN.e(60)]).then((() => eN(45579))).catch((() => {}))
    }

    function BN() {
      return uN.c.cancelDownloadForJoin(), (0, KN.e)(), (0, ON.e)(), (0, HN.i)(), (0, VN.g)(), LN(), rN().then((NN => {
        let {
          startJoinLoad: nN
        } = NN;
        nN()
      }), (() => {})), fN ??= dN().then((NN => ((0, FN.c)("phase_chunk"), NN.startWasmPlay(), (0, FN.c)("phase_start"), NN.followPageUiPack((NN => {
        tN.c.showGamePack(NN)
      })), NN)), (NN => {
        throw fN = null, NN
      })), fN
    }

    function jN() {
      return LN(), eN.e(140).then((() => eN(45617))).catch((() => {})), dN().then((() => {
        (0, FN.c)("phase_chunk")
      }))
    }

    function TN() {
      return dN().then((NN => {
        NN.startWasmPreviews(), NN.prefetchWasmPreviews()
      }))
    }
  },
  11823: (NN, nN, eN) => {
    eN.d(nN, {
      b: () => FN,
      f: () => fN
    });
    var tN = eN(730),
      ON = eN(2196),
      VN = eN(5712),
      uN = eN(6179),
      KN = eN(2146);
    const HN = new WeakSet;

    function FN(NN) {
      return !0 !== NN.HV && !(0, KN.d)(NN.error)
    }

    function fN(NN) {
      const nN = NN.asError(),
        {
          debugResult: eN
        } = nN;
      if (HN.has(eN) || !FN(eN)) return;
      HN.add(eN), console.log("Failed to join lobby:", nN.message);
      const KN = "timedOut" === eN.gameServerUnreachable;
      (0, ON.reportClientError)("matchmake_failed", nN.message, KN ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : tN.n[nN.code]);
      const {
        error: fN
      } = eN;
      if (fN instanceof VN.l && "default" !== fN.packSource) {
        const NN = (0, uN.c)("js", "game" === fN.packSource ? "game" : "page", (0, uN.g)(fN));
        (0, ON.reportClientError)("texture_pack", fN, NN)
      }
    }
  },
  11792: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => VN,
      g: () => HN,
      j: () => uN,
      m: () => fN,
      q: () => rN,
      s: () => LN,
      u: () => dN
    });
    var tN = eN(888),
      ON = eN(6586);

    function VN(NN) {
      return uN(NN) === tN.b.gameOrPluginOnPlayerAuthRejected.code
    }

    function uN(NN) {
      return "object" === typeof NN && null !== NN ? NN.code : void 0
    }
    const KN = new Set([tN.b.failedConnectionArgs.code, tN.b.failedConnectionArgs2.code, tN.b.failedConnectionArgs4.code, tN.b.failedConnectionArgs5.code]);

    function HN(NN) {
      return "refused" === (null === NN || void 0 === NN ? void 0 : NN.at) && KN.has(NN.code)
    }
    let FN = 0;

    function fN() {
      return FN++, 1 === FN ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function rN(NN) {
      var nN;
      return null !== (nN = Object.keys(ON.c).find((nN => ON.c[nN] === NN))) && void 0 !== nN ? nN : null
    }

    function dN(NN) {
      return "notWhitelisted" === NN ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LN = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11846: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => uN
    });
    var tN = eN(21),
      ON = eN(1224),
      VN = eN(125);

    function uN() {
      const NN = tN.d.get("clientEscMenuOptions");
      return tN.d.get("isTouchScreen") || (0, VN.isMobile)() ? (0, ON.J)(NN) : NN.mouseSensitivity
    }
  },
  11784: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => FN,
      h: () => HN
    });
    var tN = eN(448);

    function ON(NN) {
      if (!NN.startsWith("{")) return NN;
      let nN;
      try {
        nN = JSON.parse(NN)
      } catch {
        return NN
      }
      return function(NN) {
        if (null === (0, tN.wf)(NN)) return !1;
        const {
          params: nN
        } = NN;
        return void 0 === nN || "object" === typeof nN && null !== nN && Object.values(nN).every((NN => "string" === typeof NN))
      }(nN) ? nN : NN
    }
    var VN = eN(1441),
      uN = eN(1485);

    function KN(NN) {
      return (0, VN.x)(uN.f.get().getCurrentLanguageCode(), NN.translationKey, NN.params)
    }

    function HN(NN) {
      const nN = ON(NN);
      return "string" === typeof nN ? nN : KN(nN)
    }

    function FN(NN) {
      const nN = ON(NN);
      return "string" === typeof nN ? nN : KN({
        translationKey: "moderation:kicked",
        params: {
          reason: KN(nN)
        }
      })
    }
  },
  11833: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => dN,
      d: () => HN,
      f: () => FN,
      i: () => rN,
      l: () => LN
    });
    var tN = eN(730),
      ON = eN(1478),
      VN = eN(2190);
    const uN = 5e3;

    function KN(NN) {
      return NN.code !== tN.n.REQUEST_TO_MATCHMAKING || !0 === NN.debugResult.HV ? null : void 0 !== NN.debugResult.error ? (0, VN.h)(NN.debugResult.error) ? "unreachable" : null : NN.message === tN.q || NN.message === tN.k ? "noServer" : null
    }

    function HN(NN, nN) {
      return ON.c.errorWithCode(NN, tN.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== nN && Number.isFinite(nN) ? {
          retryAfterMs: nN
        } : {}
      })
    }

    function FN(NN) {
      return ON.c.errorWithCode(String(NN), tN.n.REQUEST_TO_MATCHMAKING, {
        error: NN,
        severity: "medium"
      })
    }
    const fN = new WeakSet;

    function rN(NN) {
      fN.add(NN)
    }
    class dN {
      constructor(NN, nN) {
        this.joinSignal = NN, this.onWaiting = nN, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, fN.has(NN) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const eN = function(NN, nN) {
            let eN = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const tN = Math.min(Math.max(NN * 2 ** nN, 2e3), 15e3);
            return Math.round(tN * (.75 + .5 * eN()))
          }(NN, null === nN ? this.restartWaits : this.transientWaits),
          tN = performance.now();
        let ON;
        return null === nN ? (this.deadline ??= tN + 18e4, ON = this.deadline) : (this.transientDeadline ??= nN + 6e4, ON = this.transientDeadline), tN + eN > ON ? "over" : (null === nN ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(NN, nN) {
            if (nN.aborted) return Promise.resolve(!1);
            return new Promise((eN => {
              const tN = () => {
                  clearTimeout(ON), eN(!1)
                },
                ON = setTimeout((() => {
                  nN.removeEventListener("abort", tN), eN(!0)
                }), NN);
              nN.addEventListener("abort", tN, {
                once: !0
              })
            }))
          }(eN, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function LN(NN, nN, eN) {
      let tN = NN,
        VN = !1;
      for (;;) {
        var HN;
        if (!tN.result.isError()) return eN.placed(), tN;
        const NN = tN.result.asError(),
          {
            retryAfterMs: FN,
            ...fN
          } = NN.debugResult,
          rN = void 0 === FN ? KN(NN) : null;
        if (void 0 === FN && null === rN) return tN;
        const dN = await eN.waitToAskAgain(null !== FN && void 0 !== FN ? FN : uN, null === rN ? null : null !== (HN = tN.askedAt) && void 0 !== HN ? HN : tN.at);
        if ("left" === dN) return null;
        if ("over" === dN) {
          if (null !== rN && !VN) return tN;
          return {
            result: ON.c.errorWithCode(NN.message, NN.code, {
              ...fN,
              serverWaitEnded: !0
            }),
            at: tN.at,
            askedAt: tN.askedAt
          }
        }
        VN ||= null !== rN, tN = await nN("unreachable" === rN)
      }
    }
  },
  7475: (NN, nN, eN) => {
    function tN(NN, nN) {
      return uN(NN, nN)
    }

    function ON(NN, nN) {
      return uN(VN(NN), VN(nN))
    }

    function VN(NN) {
      var nN, eN, tN, ON, VN;
      return {
        textureOverrides: null !== (nN = NN.textureOverrides) && void 0 !== nN ? nN : {},
        modelOverrides: null !== (eN = NN.modelOverrides) && void 0 !== eN ? eN : {},
        skyBoxes: null !== (tN = NN.skyBoxes) && void 0 !== tN ? tN : {},
        customCss: null !== (ON = NN.customCss) && void 0 !== ON ? ON : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (VN = NN.animations) && void 0 !== VN ? VN : {}
      }
    }

    function uN(NN, nN) {
      if (NN === nN) return !0;
      if ("object" !== typeof NN || "object" !== typeof nN || null === NN || null === nN || Array.isArray(NN) !== Array.isArray(nN)) return !1;
      const eN = NN,
        tN = nN,
        ON = Object.keys(eN);
      return ON.length === Object.keys(tN).length && ON.every((NN => Object.prototype.hasOwnProperty.call(tN, NN) && uN(eN[NN], tN[NN])))
    }
    eN.d(nN, {
      d: () => ON,
      f: () => tN
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);