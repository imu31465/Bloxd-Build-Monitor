export const id = 129;
export const ids = [129, 191];
export const modules = {
  10389: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => YM
    });
    var Be = Pe(1780),
      fe = Pe(24),
      Ee = Pe(5678),
      Ne = Pe(59),
      Qe = Pe(1697);
    var Fe = Pe(2269),
      ge = Pe(1769),
      Ue = Pe(1605),
      Ke = Pe(1355),
      ke = Pe(10391),
      ie = Pe(10396),
      de = Pe(5564),
      me = Pe(177),
      Oe = Pe(1276),
      Re = Pe(26),
      ue = Pe(1411),
      Ze = Pe(2034),
      Se = Pe(105),
      re = Pe(1540),
      Ie = Pe(1692),
      De = Pe(4889),
      be = Pe(5517),
      ve = Pe(5285),
      ne = Pe(5220),
      Ae = Pe(4691),
      ae = Pe(3443),
      oe = Pe(1564),
      we = Pe(10408),
      Je = Pe(928),
      Xe = Pe(1400),
      le = Pe(1211),
      Ge = Pe(5236),
      Ve = Pe(1394),
      ye = Pe(4751),
      Le = Pe(2535),
      Ce = Pe(4601),
      We = Pe(1612),
      Ye = Pe(1576),
      Te = Pe(6149),
      xe = Pe(1754),
      He = Pe(10419),
      qe = Pe(4262),
      ze = Pe(1456);

    function pe() {
      (0, Ne.useEffect)((() => {
        qe.d.skipPlayWait()
      }), [])
    }

    function ce(ee) {
      let {
        onApply: Me,
        onSkip: Pe
      } = ee;
      const {
        t: Be
      } = (0, Ke.A)();
      return pe(), (0, ze.jsx)(We.j, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, ze.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [Be("customTexturePack:downloadPrompt"), (0, ze.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: Be("customTexturePack:authorWarning")
          }), (0, ze.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: Be("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Me
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Pe
        }
      })
    }

    function je(ee) {
      let {
        onRetry: Me,
        onSkip: Pe
      } = ee;
      return pe(), (0, ze.jsx)(We.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Me
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Pe
        }
      })
    }
    async function se(ee, Me) {
      let Pe = !1;
      const Be = Ue.NotificationProvider.showCustomPopup({
          body: Me => ee((() => {
            Pe = !0, Me()
          }), Me),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        fe = () => {
          Be.tearDownNotification()
        };
      return null === Me || void 0 === Me || Me.addEventListener("abort", fe, {
        once: !0
      }), await Be.getResult(), null === Me || void 0 === Me || Me.removeEventListener("abort", fe), Pe && !(null !== Me && void 0 !== Me && Me.aborted)
    }

    function he(ee) {
      return se(((ee, Me) => (0, ze.jsx)(je, {
        onRetry: ee,
        onSkip: Me
      })), ee)
    }

    function te() {
      return se(((ee, Me) => (0, ze.jsx)(ce, {
        onApply: ee,
        onSkip: Me
      })))
    }
    te.failed = (ee, Me) => (0, xe.g)(Me) ? Promise.resolve(!1) : he();
    let eM = {
      wanted: !1
    };
    let MM = null;

    function PM(ee) {
      ee.setGamePackConfirm(te), MM = ee
    }
    var BM = Pe(4956),
      fM = Pe(36),
      EM = Pe(4704),
      NM = Pe(6220);
    const QM = 1e4;
    async function FM(ee, Me) {
      const Pe = await (0, Te.d)(Me);
      if (Pe) return {
        pack: Pe,
        key: Me
      };
      const Be = await Oe.userContextManager.getCurrentUserContext(),
        fe = (await xe.e.getGame(Be, ee, !0)).customTexturePackKey;
      if (!fe) return null;
      const Ee = await (0, Te.d)(fe);
      if (!Ee) throw new Error("The texture pack could not be found");
      return {
        pack: Ee,
        key: fe
      }
    }

    function gM(ee) {
      let {
        schematicId: Me,
        texturePackKey: Pe,
        fetched: Be,
        onClose: fe
      } = ee;
      const [Ee, Qe] = (0, Ne.useState)("prompt"), [Fe, ge] = (0, Ne.useState)(null), Ue = (0, BM.b)();

      function Ke() {
        fe()
      }
      return "prompt" === Ee ? (0, ze.jsx)(ce, {
        onApply: async function() {
          Qe("downloading");
          try {
            const ee = null !== Be && void 0 !== Be ? Be : await FM(Me, Pe);
            if (!Ue.current) return;
            if (!ee) return void fe();
            if ((0, ye.k)(ee.pack)) return void Qe("refused");
            const Ee = Ce.e.toJson(),
              Ne = Ce.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (Ce.e.setFromJson(ee.pack, "customGame"), await Ce.e.saveTemporaryTexturePack(ee.key), Ue.current) return void(0, Ze.reloadBloxd)();
            Ce.e.setFromJson(Ee, Ne), await (0, EM.p)(fM.g)
          } catch (ee) {
            ge(ee instanceof Error ? ee.message : String(ee)), Qe("error")
          }
        },
        onSkip: Ke
      }) : "downloading" === Ee ? (0, ze.jsx)(We.j, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, ze.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, ze.jsx)(Ye.d, {
            showFace: !0
          })
        })
      }) : "error" === Ee ? (0, ze.jsx)(We.j, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: Fe,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Ke
        }
      }) : "refused" === Ee ? (0, ze.jsx)(We.j, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Ke
        }
      }) : null
    }
    async function UM(ee, Me) {
      await Ce.e.indexedDbValuesAreLoaded();
      const Pe = await Oe.userContextManager.getCurrentUserContext(),
        Be = (0, le.s)(ee);
      let fe;
      try {
        fe = await (0, Te.h)(Pe, Be)
      } catch (ge) {
        return console.error("Failed to get game", ge), void(null !== Me && void 0 !== Me && Me.aborted || (0, xe.g)(ge) || Ce.e.isUsingCustomGameTexturePack(Be) || !await he(Me) || await UM(ee, Me))
      }
      if (null !== Me && void 0 !== Me && Me.aborted) return;
      const Ee = fe.customTexturePackKey;
      if (!Ee) return void(Ce.e.isUsingTemporaryTexturePack() && ((0, Ze.reloadBloxd)(), await new Promise((() => {}))));
      if (Ce.e.isUsingTemporaryTexturePack() && Ce.e.getTemporaryTexturePackSource() === Ee) return;
      let Ne;
      if (!Ce.e.isUsingTemporaryTexturePack() && Ce.e.getId() === Le.o.CUSTOM) {
        let ee, Pe;
        try {
          ee = await Promise.race([FM(Be, Ee), new Promise((ee => {
            Pe = window.setTimeout(ee, QM)
          }))])
        } catch (ge) {
          console.error("Failed to fetch the game's texture pack to compare", ge)
        } finally {
          window.clearTimeout(Pe)
        }
        if (null !== Me && void 0 !== Me && Me.aborted || null === ee) return;
        if (void 0 !== ee && !(0, ye.k)(ee.pack) && (0, NM.d)(ee.pack, Ce.e.toJson())) return void Ce.e.noteOwnPackIsGamePack(ee.key);
        Ne = ee
      }
      const Qe = Ue.NotificationProvider.showCustomPopup({
          body: ee => (0, ze.jsx)(gM, {
            schematicId: Be,
            texturePackKey: Ee,
            fetched: Ne,
            onClose: ee
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Fe = () => {
          Qe.tearDownNotification()
        };
      null === Me || void 0 === Me || Me.addEventListener("abort", Fe, {
        once: !0
      }), await Qe.getResult(), null === Me || void 0 === Me || Me.removeEventListener("abort", Fe)
    }
    var KM = Pe(10431),
      kM = Pe(5206),
      iM = Pe(2102),
      dM = Pe(10425),
      mM = Pe(2070),
      OM = Pe(10436),
      RM = Pe(2516),
      uM = Pe(10441),
      ZM = Pe(4934);
    class SM extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var rM = Pe(5754),
      IM = Pe(10450),
      DM = Pe(1471),
      bM = Pe(2025),
      vM = Pe(696),
      nM = Pe(10458),
      AM = Pe(855),
      aM = Pe(1745),
      oM = Pe(873),
      wM = Pe(2572),
      JM = Pe(282);

    function XM() {
      !(0, JM.g)("portrait_fov_v1") && (0, oM.h)() && ((0, JM.k)("portrait_fov_v1"), (0, wM.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, aM.flushClientAnalyticsEvents)())
    }
    var lM = Pe(1924);

    function GM(ee, Me) {
      let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, we.g)();
      return (0, we.d)((0, oe.e)(ee, Me), Pe)
    }

    function VM() {
      const ee = fe.d.get("clientEscMenuOptions");
      Fe.gameBridge.send("setLookSensitivity", fe.d.get("isTouchScreen") ? (0, AM.K)(ee) : ee.mouseSensitivity)
    }
    const yM = 45e3;

    function LM(ee) {
      if (null === ee || void 0 === ee || !ee.isError()) return !1;
      const Me = ee.asError();
      return Me.code === me.m.REQUEST_TO_MATCHMAKING && !(0, bM.b)(Me.debugResult.error)
    }

    function CM(ee) {
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isError()) && !0 === ee.asError().debugResult.serverWaitEnded
    }
    async function WM(ee, Me, Pe, Be) {
      const Ne = (0, rM.B)(Me);
      async function Qe(ee, Me, Pe, Qe) {
        if (Qe.aborted) return null;
        null === fe.d.get("gameEntrySource") && (0, fe.k)("directPlayUrl"), vM.E && (0, He.loadWasmPlay)().catch((() => {})), fe.d.set({
          gameState: "findingLobby"
        }), Re.i.cU("loadingScreenState", "loadingPage:findingLobby");
        const ge = await Oe.userContextManager.getCurrentUserContext();
        Fe.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Me,
          discordContext: ee instanceof Xe.h ? ee.getSerialisableParams() : null
        });
        const Ue = qe.d.playInputAt();
        (0, iM.d)(null !== Ue && void 0 !== Ue ? Ue : performance.now()), Be.fromTap = null !== Ue, Be.mark("phase_join_started");
        const Ke = await async function(ee, Me, Pe, Be, fe, Ne, Qe) {
          try {
            await (0, lM.n)(Ee.reqLibsLoadedPromise, yM, "Required libraries timed out")
          } catch (Fe) {
            const ee = Fe instanceof lM.i ? `Required libraries still loading after ${yM/1e3} s: ${(0,Ee.requiredLibsPending)().join(", ")}` : Fe.toString();
            return ue.e.errorWithCode(ee, me.m.LOAD_REQUIRED_LIBS, {
              error: Fe,
              severity: "medium"
            })
          }
          return Re.i.cU("matchmakeAndPlayStepCompleted", {
            step: me.m.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), Qe.mark("phase_libs"), (0, Ee.matchmakeAndPlayMaybeUnloaded)(ee, Me, Pe, Be, fe, Ne, Qe)
        }(ee, Me, Pe, ge, Qe, Ne, Be), ke = Ke.isError() ? Ke.asError() : null;
        if (Qe.aborted) return ke && (0, OM.g)(Ke), Fe.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== ke && void 0 !== ke && ke.debugResult.Le) return console.log("Join cancelled:", ke.message), null;
        if (ke) return Ke;
        const {
          gameNameWithVariation: ie,
          lobbyName: de
        } = Ke.getValue();
        return VM(), (0, DM.ab)().setGameViewShown(!0), ge.recordJoin(ie, de), (0, Ge.e)(ie), (0, re.L)(), Ke
      }
      return Ne && (0, fe.k)("updateRejoin"), (0, RM.n)((async fe => {
        Be.mark("phase_prepared");
        try {
          var Ee;
          let Be = ee,
            Fe = await Qe(Be, Me, Pe, fe);
          for (let ee = 0; Ne && ee < rM.h; ee++) {
            if (CM(Fe)) {
              if ("string" !== typeof Be || !(0, Ve.C)(Be)) break;
              ee = rM.h - 1, (0, IM.k)(fe)
            }
            if (!LM(Fe) || !await (0, rM.C)((0, rM.m)(ee), fe)) break;
            Be = (0, rM.q)(Be, ee + 1, "string" === typeof Be && (0, Ve.C)(Be)), Fe = await Qe(Be, Me, Pe, fe)
          }
          return null !== (Ee = Fe) && void 0 !== Ee && Ee.isError() && (0, OM.g)(Fe), Fe
        } catch (ge) {
          if ((0, mM.reportClientError)("matchmake_failed", ge, "unexpected"), Fe.gameBridge.send("leaveGame", {
              reloadPath: fe.aborted ? null : "/"
            }), fe.aborted) return null;
          throw ge
        }
      }), (async ee => {
        var Pe;
        if (Ne) return;
        const Be = (0, re.D)();
        null !== Be && (await Be, ee.aborted) || (null !== (Pe = Je.d[Me]) && void 0 !== Pe && Pe.playAdBeforeMatchmaking ? (qe.d.skipPlayWait(), await new Promise((ee => {
          (0, re.X)((() => {
            ee(!0)
          }), "video_start")
        }))) : (0, re.X)((() => {}), "video_start"))
      }))
    }

    function YM() {
      const {
        t: ee
      } = (0, Ke.A)(), Me = (0, ge.useNavigatePreserveSearch)(), Pe = (0, Be.r)(), oe = (0, Be.A)(), Xe = (0, Ne.useRef)({
        t: ee,
        navigate: Me
      });
      Xe.current = {
        t: ee,
        navigate: Me
      };
      const Ge = (0, Ne.useRef)("");
      Ge.current = Pe.pathname + Pe.search;
      const {
        gameState: ye,
        clientEscMenuOptions: Le
      } = (0, fe.o)(["gameState", "clientEscMenuOptions"]), Ce = (0, Ne.useRef)(null), We = (0, Ne.useRef)(!1), Ye = (0, Ne.useRef)(!1), [Te, xe] = (0, Ne.useState)(0);
      var pe;
      (0, Qe.h)(DM.b, (() => {
        Ye.current = !0, xe((ee => ee + 1))
      })), (0, Ne.useEffect)((() => () => {
        Re.i.cU("leftPlayPage")
      }), []), (0, RM.r)(), (0, RM.t)(), pe = vM.E, (0, Ne.useEffect)((() => {
        if (!pe) return;
        let ee = !0;
        return (0, He.loadWasmPlay)().then((Me => {
          ee && PM(Me)
        })).catch((() => {})), () => {
          var Me;
          ee = !1, eM.wanted = !1, null === (Me = MM) || void 0 === Me || Me.setGamePackConfirm(null), MM = null
        }
      }), [pe]), (0, Ne.useEffect)((() => {
        var ee, Me, Be;
        (0, Ee.needGameClientNow)();
        const Ne = Ye.current;
        Ye.current = !1;
        const {
          t: Qe,
          navigate: Ke
        } = Xe.current, Ie = (0, KM.e)(oe, Pe.search);
        if (oe.lobbyName && !new URLSearchParams(Pe.search).has("lobby")) return void Ke(GM(Ie.gameNameWithVariation, Ie.lobbyName), {
          replace: !0
        });
        let De = Promise.resolve({
          shouldMatchmake: !0
        });
        const ye = new AbortController;
        if ("/play/discord-custom-lobby" === Pe.pathname) {
          const ee = fe.d.get("discordContext");
          if (!ee) return void Ke("/");
          De = de.c.setupDiscordLobby(ee, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: ee
          }))).catch((Me => (console.error("Failed to setup discord lobby", Me), {
            shouldMatchmake: !1,
            discordContext: ee
          })))
        } else if (!Ie.gameNameWithVariation || !(0, Ve.B)(Ie.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${Ie.gameNameWithVariation}`), void Ke(-1);
        const Le = Ce.current;
        if (!Ne && null !== Le && Ie.gameNameWithVariation === Le.gameNameWithVariation && Ie.lobbyName === Le.lobbyName) return;
        if (Fe.gameBridge.latest("connectedGame").replay) return void(0, RM.k)(null);
        if ("releaseCountdown" === (null === (ee = (0, ae.e)(Ie.gameNameWithVariation)) || void 0 === ee ? void 0 : ee.type)) return console.error(`Game hasn't been released yet: ${Ie.gameNameWithVariation}`), void Ke(-1);
        const Te = We.current;
        We.current = !1, (0, re.G)(), fe.d.set({
          gameState: "loadingScreen"
        });
        const xe = function() {
            eM.wanted = !1;
            const ee = {
              wanted: !0
            };
            return eM = ee, () => ee.wanted
          }(),
          pe = new dM.b,
          ce = Ie.gameNameWithVariation,
          je = void 0 !== ce && (0, le.m)(ce);
        let se = Promise.resolve();
        if (ce && (vM.E || je)) {
          const ee = (vM.E ? Promise.all([(0, He.loadWasmPlay)(), Oe.userContextManager.getCurrentUserContext()]).then((ee => {
            let [Me, Pe] = ee;
            if (pe.mark("phase_pack_begin"), xe()) return PM(Me), Me.packForGame(ce, Pe, xe)
          })) : UM(ce, ye.signal)).catch((ee => {
            console.error("Failed to check for custom texture pack", ee)
          })).then((() => {
            pe.mark("phase_pack")
          }));
          se = ee;
          const Me = vM.E && !je ? (0, He.loadWasmPlay)().catch((() => {})) : ee,
            Pe = De;
          De = Me.then((() => Pe))
        }
        vM.E && (0, nM.d)(se);
        const he = {
          wasm: vM.E,
          game: Ie.gameNameWithVariation,
          custom: je,
          lobbyName: null !== (Me = Ie.lobbyName) && void 0 !== Me ? Me : null,
          direct: null !== Ie.directJoinVmUrl && void 0 !== Ie.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === Pe.pathname,
          adBeforeMatchmaking: void 0 !== ce && !0 === (null === (Be = Je.d[ce]) || void 0 === Be ? void 0 : Be.playAdBeforeMatchmaking),
          afterAnother: null !== Ce.current || (0, RM.e)()
        };
        (0, uM.l)(null), (0, ZM.c)();
        const te = !(MM = he).wasm || void 0 === MM.game || MM.custom || MM.direct || MM.discord || MM.adBeforeMatchmaking || MM.afterAnother ? null : () => {
          (0, iM.c)(function() {
            var ee;
            return null !== (ee = qe.d.playInputAt()) && void 0 !== ee ? ee : performance.now()
          }()),
          function(ee, Me, Pe, Be) {
            const fe = (0, uM.i)();
            Ee.matchmakingLibrariesPromise.then((ee => {
              var Pe;
              null === (Pe = ee.loadGameAheadOfCode) || void 0 === Pe || Pe.call(ee, Me, Be)
            })).catch((() => {})), (0, uM.l)({
              key: (0, uM.f)(ee, Me),
              settled: Promise.all([Ee.matchmakingLibrariesPromise, Oe.userContextManager.getCurrentUserContext()]).then((Be => {
                let [Ee, Ne] = Be;
                if ((0, uM.i)() !== fe) throw new SM;
                if (void 0 === Ee.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return Pe.mark("phase_ahead_sent"), Ee.matchmakeForAhead(ee, Me, Ne).then((ee => (Pe.mark("phase_ahead_answered", ee.at), ee)))
              })).catch((ee => ({
                result: ee instanceof SM ? ue.e.errorWithCode(ee.message, me.m.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Le: !0
                }) : ue.e.errorWithCode(String(ee), me.m.REQUEST_TO_MATCHMAKING, {
                  error: ee,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(he.lobbyName, he.game, pe, QM)
        };
        var MM;
        const BM = null !== Ce.current;
        Ce.current = null, (0, RM.k)(null);
        const fM = () => {
          Te ? (0, ge.navigateToHomePage)() : (We.current = BM, Ke(-1))
        };
        let EM = !1;
        const NM = Pe.pathname + Pe.search,
          QM = () => !EM && Ge.current === NM;
        return (0, uM.d)(De, te, (ee => {
          let {
            shouldMatchmake: Me,
            discordContext: Pe
          } = ee;
          QM() && (pe.mark("phase_gate"), Me ? WM(null !== Pe && void 0 !== Pe ? Pe : Ie.lobbyName, Pe ? "classic" : Ie.gameNameWithVariation, Ie.directJoinVmUrl, pe).then((ee => {
            if (null !== ee && QM())
              if (ee.isError()) {
                var Me, Pe;
                const Be = ee.asError(),
                  Ee = null !== (Me = Be.debugResult.severity) && void 0 !== Me ? Me : "high";
                if (Re.i.cU("joinFailed", {
                    step: null !== (Pe = Be.code) && void 0 !== Pe ? Pe : null,
                    severity: Ee
                  }), (0, bM.b)(Be.debugResult.error)) return void bM.f.reload();
                if (Be.code === me.m.SHADER_PACK) return void(0, kM.b)(Be.message, Ke);
                const Ne = fe.d.get("gameEntrySource"),
                  ge = (0, we.g)(),
                  de = Be.code === me.m.INITIALISE_WEBGL ? (0, ve.b)() : null,
                  {
                    error: Oe
                  } = Be.debugResult;
                let ue;
                if ((0, ie.e)(Qe, Be)) ue = Promise.resolve(!1);
                else if (null !== de) ue = (0, ve.j)(de);
                else if (Oe instanceof Ae.k) ue = (0, ne.h)(Oe);
                else {
                  let ee;
                  switch (Ee) {
                    case "low":
                      ee = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ee = "face-worried";
                      break;
                    case "high":
                      ee = "face-dizzy"
                  }
                  const Me = Oe instanceof lM.i;
                  let Pe = (0, ke.e)(Be.message);
                  Me ? Pe = Qe("general:gameFilesStalled") : Be.debugResult.gameServerUnreachable && (Pe = Qe((0, Se.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  ue = Ue.NotificationProvider.showPromptPopup({
                    icon: ee,
                    title: me.I[Be.code],
                    subtitle: (0, ze.jsxs)(ze.Fragment, {
                      children: [Pe, Oe instanceof Error && !Me && (0, ze.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, ze.jsx)(be.c, {
                          errorString: Oe.stack
                        })
                      })]
                    }),
                    confirmText: Qe("general:tryAgain"),
                    cancelText: Qe("general:cancel")
                  }).getResult().then((ee => !0 === ee))
                }
                ue.then((ee => {
                  if (ee) {
                    (0, fe.k)(Ne);
                    const ee = GM(Ie.gameNameWithVariation, Ie.lobbyName, ge);
                    "low" === Ee ? Ke(ee) : (0, Ze.reloadBloxd)(ee)
                  }
                })), Fe.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), fM()
              } else {
                const {
                  gameNameWithVariation: Me,
                  lobbyName: Pe
                } = ee.getValue();
                Ce.current = {
                  gameNameWithVariation: Me,
                  lobbyName: Pe
                };
                const Be = GM(Me, Pe);
                Ke(Be, {
                  replace: !0
                })
              }
          })).catch((ee => {
            if (!QM()) return;
            Re.i.cU("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Me = (0, we.g)();
            Ue.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, ze.jsxs)(ze.Fragment, {
                children: [Qe("homePage:pleaseCopyError"), (0, ze.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, ze.jsx)(be.c, {
                    errorString: ee.stack
                  })
                })]
              }),
              confirmText: Qe("general:tryAgain"),
              cancelText: Qe("general:cancel")
            }).getResult().then((ee => {
              !0 === ee && (0, Ze.reloadBloxd)(GM(Ie.gameNameWithVariation, Ie.lobbyName, Me))
            })), fM()
          })) : Ke(-1))
        }), QM), () => {
          EM = !0, ye.abort()
        }
      }), [oe, Pe.search, Pe.pathname, Te]), (0, Ne.useEffect)((() => {
        const ee = "inGame" === ye && (0, De.i)();
        Le.disableFullscreen && (0, Ie.e)() ? (0, Ie.j)() : Le.disableFullscreen || !(0, Ie.i)() || ee || (0, Ie.r)({
          automatic: !0
        })
      }), [ye, Le]), (0, Ne.useEffect)((() => {
        "inGame" === ye && VM()
      }), [ye, Le]), (0, Ne.useEffect)((() => {
        if ("inGame" !== ye) return;
        const ee = (0, AM.N)(VM),
          Me = ((0, AM.B)() && XM(), (0, AM.N)((ee => {
            ee && XM()
          })));
        return () => {
          ee(), Me()
        }
      }), [ye]), (0, Ne.useEffect)((() => {
        "inGame" !== ye && fe.d.set({
          openInGameMenuName: null
        })
      }), [ye]);
      const ce = function(ee) {
        const Me = (0, fe.i)(ee),
          [Pe, Be] = (0, Ne.useState)(0),
          [Ee, Fe] = (0, Ne.useState)(!1);
        (0, Qe.h)("gameJoined", (() => {
          (0, fe.i)(fe.d.get("gameState")) && (Be((ee => ee + 1)), Fe(!0))
        })), (0, Ne.useEffect)((() => {
          Me || Fe(!1)
        }), [Me]);
        const ge = "inGame" === ee;
        return {
          mounted: ge || Me && Ee,
          shown: ge,
          key: Pe
        }
      }(ye);
      return (0, ze.jsx)(ze.Fragment, {
        children: ce.mounted && (0, ze.jsx)(Ee.InGameUi, {
          shown: ce.shown
        }, ce.key)
      })
    }
  },
  6149: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne,
      h: () => Ee
    });
    var Be = Pe(1363),
      fe = Pe(1754);
    async function Ee(ee, Me) {
      try {
        return await fe.e.getGame(ee, Me, !0)
      } catch (Pe) {
        if ((0, fe.g)(Pe)) throw Pe;
        return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
      }
    }
    async function Ne(ee) {
      const Me = await fetch(`${Be.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Me.status || 403 === Me.status) return null;
      if (!Me.ok) throw new Error(`Failed to download the texture pack (${Me.status})`);
      return await Me.json()
    }
  },
  10396: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      f: () => Re
    });
    var Be = Pe(177),
      fe = Pe(219),
      Ee = Pe(1211),
      Ne = Pe(1223),
      Qe = Pe(1394),
      Fe = Pe(2269),
      ge = Pe(3443),
      Ue = Pe(1754),
      Ke = Pe(1605),
      ke = Pe(1276),
      ie = Pe(10404),
      de = Pe(1769),
      me = Pe(1799);

    function Oe(ee, Me) {
      const Pe = !0 === Me.debugResult.gameRefused,
        Ee = Pe || Me.code === Be.m.REQUEST_TO_MATCHMAKING ? (0, ie.j)(Me.message) : null;
      if (null !== Ee) return re(ee, ee((0, ie.p)(Ee)), ee(ie.m[Ee])), !0;
      if (Pe) return async function(ee) {
        const {
          gameNameWithVariation: Me,
          lobbyName: Pe,
          shownLobbyName: Be
        } = Fe.gameBridge.latest("connectedGame"), fe = "classic" === Me && (0, Qe.A)(Pe) ? Be : await (0, ge.c)(ee, Me, Pe);
        return "" !== fe ? ee("general:cantJoinGame", {
          game: fe
        }) : ee("general:cantJoinThisGame")
      }(ee).then((Pe => {
        re(ee, Pe, Me.message)
      })), !0;
      const {
        joinFailure: Ne
      } = Me.debugResult, Ue = "refused" === (null === Ne || void 0 === Ne ? void 0 : Ne.at) ? Ne.code : null;
      return Ue === fe.c.schematicNotPublished.code ? (async function(ee, Me) {
        const Pe = ue(),
          Be = await Se(Pe);
        if (null === Be || Be.gamePublished) return void re(ee, ee("general:cantJoinThisGame"), Me);
        await Ze(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
          game: Be.name
        }), ee("studio:publishInStudio"), Pe)
      }(ee, Me.message), !0) : (Ue === fe.c.schematicBanned.code || Ue === fe.c.customGameTakenDown.code) && (Se(ue()).then((Me => {
        Re(ee, Me)
      })), !0)
    }

    function Re(ee, Me) {
      !0 !== (null === Me || void 0 === Me ? void 0 : Me.takenDown) ? re(ee, ee("general:cantJoinThisGame"), fe.c.customGameTakenDown.text) : Ze(ee, "lock", ee("studio:gameTakenDownTitle", {
        game: Me.name
      }), ee("studio:viewInStudio"), Me.schematicId)
    }

    function ue() {
      return (0, Ee.s)(Fe.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function Ze(ee, Me, Pe, Be, fe) {
      !0 === await Ke.NotificationProvider.showPromptPopup({
        icon: Me,
        title: Pe,
        confirmText: Be,
        cancelText: ee("general:cancel")
      }).getResult() && (0, de.navigatePreserveSearch)((0, me.x)((0, Ne.d)(fe), "manage"))
    }
    async function Se(ee) {
      try {
        return await Ue.e.getGame(await ke.userContextManager.getCurrentUserContext(), ee, !0)
      } catch (Me) {
        return (0, Ue.g)(Me) || console.error(`Failed to get game ${ee}`, Me), null
      }
    }

    function re(ee, Me, Pe) {
      Ke.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Me,
        subtitle: Pe,
        confirmText: ee("general:ok"),
        cancelText: ""
      })
    }
  },
  10431: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne
    });
    var Be = Pe(1564),
      fe = Pe(1394),
      Ee = Pe(666);

    function Ne(ee) {
      return ee = function(ee, Me) {
        var Pe;
        const Be = new URLSearchParams(Me),
          fe = Be.get("lobby"),
          Ee = Be.get("vm"),
          Ne = null !== (Pe = fe) && void 0 !== Pe ? Pe : ee.lobbyName,
          Qe = null !== Ee && void 0 !== Ee ? Ee : ee.directJoinVmUrl;
        if (Ne === ee.lobbyName && Qe === ee.directJoinVmUrl) return ee;
        return {
          ...ee,
          lobbyName: Ne,
          directJoinVmUrl: Qe
        }
      }(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), ee = function(ee) {
        if ((0, Ee.M)(ee.directJoinVmUrl)) return ee;
        const Me = (0, fe.Q)(ee.directJoinVmUrl);
        null === Me && (ee.directJoinVmUrl = void 0);
        return ee
      }(ee = function(ee) {
        if ((0, Ee.M)(ee.gameNameWithVariation)) return ee;
        return ee.gameNameWithVariation = (0, Be.k)(ee.gameNameWithVariation), ee
      }(ee))
    }
  },
  10425: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe,
      c: () => Ne
    });
    var Be = Pe(207);
    class fe {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Me)
      }
      marked() {
        return Be.T.flatMap((ee => {
          var Me;
          const Pe = null !== (Me = this.marks.get(ee)) && void 0 !== Me ? Me : Ee.marks.get(ee);
          return void 0 === Pe ? [] : [
            [ee, Pe]
          ]
        }))
      }
    }
    const Ee = new fe;

    function Ne(ee) {
      Ee.mark(ee)
    }
  },
  10408: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => me,
      d: () => de,
      g: () => ie,
      h: () => ke
    });
    const Be = {
      reason: "matchNotKept"
    };
    const fe = "replays/m/",
      Ee = "A-Za-z0-9_",
      Ne = new RegExp(`^${fe.replace(/\//g,"\\/")}\\d{8}\\/[${Ee}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var Qe = Pe(177),
      Fe = Pe(1754),
      ge = Pe(121),
      Ue = Pe(1276),
      Ke = Pe(10410);

    function ke() {
      const ee = ge.currentUrl.getSearchParam(ge.MATCH_REPLAY_PARAM);
      return null === ee ? null : (ge.currentUrl.removeSearchParam(ge.MATCH_REPLAY_PARAM), function(ee) {
        return "string" === typeof ee && Ne.test(ee)
      }(ee) ? ee : null)
    }

    function ie() {
      return ge.currentUrl.getSearchParam(ge.MATCH_REPLAY_PARAM)
    }

    function de(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie();
      if (null === Me) return ee;
      const Pe = new URL(ee, window.location.origin);
      return Pe.searchParams.set(ge.MATCH_REPLAY_PARAM, Me), Pe.pathname + Pe.search + Pe.hash
    }
    async function me(ee) {
      (0, Ke.g)(Ke.b.matchDownloading);
      try {
        return {
          bytes: await Fe.e.getMatchReplay(await Ue.userContextManager.getCurrentUserContext(), ee),
          source: {
            fileName: ee.slice(ee.lastIndexOf("/") + 1)
          }
        }
      } catch (Pe) {
        const ee = Pe instanceof Qe.e && 435 === Pe.httpCode && ("object" === typeof(Me = Pe.responseBody) && null !== Me && Me.reason === Be.reason) ? Ke.b.matchNotKept : Ke.b.matchDownloadFailed;
        throw new Error(ee.text, {
          cause: Pe
        })
      } finally {
        (0, Ke.c)(Ke.b.matchDownloading)
      }
      var Me
    }
  },
  10410: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ne,
      c: () => ge,
      g: () => Ue,
      j: () => Fe
    });
    var Be = Pe(26);
    const fe = 1500,
      Ee = 1e3,
      Ne = {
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
      Qe = new Set(Object.values(Ne).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function Fe(ee) {
      return ee instanceof Error && Qe.has(ee.message) ? ee.message : void 0
    }

    function ge(ee) {
      Be.i.cU("hideBottomMessage", ee.text)
    }

    function Ue(ee) {
      var Me;
      const Pe = null !== (Me = ee.timeoutMs) && void 0 !== Me ? Me : "Error" === ee.type ? fe : Ee;
      Be.i.cU("showBottomMessage", {
        message: ee.text,
        timeoutLength: Pe,
        type: ee.type
      })
    }
  },
  10458: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      d: () => fe
    });
    let Be = Promise.resolve();

    function fe(ee) {
      Be = ee
    }

    function Ee() {
      return Be
    }
  },
  10441: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      f: () => Ee,
      i: () => Qe,
      l: () => Ne,
      n: () => Fe
    });
    let Be = null,
      fe = 0;

    function Ee(ee, Me) {
      return `${Me}\n${null!==ee&&void 0!==ee?ee:""}`
    }

    function Ne(ee) {
      null === ee && fe++, Be = ee
    }

    function Qe() {
      return fe
    }

    function Fe(ee) {
      const Me = Be;
      return Be = null, null !== Me && Me.key === ee ? Me.settled : null
    }

    function ge(ee, Me, Pe, Be) {
      let fe = !1;
      const Ee = () => {
        null !== Me && !fe && Be() && (fe = !0, Me())
      };
      null !== Me && setTimeout(Ee, 0), ee.then((ee => {
        Ee(), Pe(ee)
      }))
    }
  },
  10419: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      importClientLoad: () => Ke,
      loadWasmPlay: () => de,
      loadWasmPlayAhead: () => me,
      loadWasmPreviews: () => Oe
    });
    var Be = Pe(4601),
      fe = Pe(3206),
      Ee = Pe(2518),
      Ne = Pe(5659),
      Qe = Pe(4969),
      Fe = Pe(5685),
      ge = Pe(10425);
    let Ue = null;

    function Ke() {
      return Promise.all([Pe.e(95), Pe.e(112), Pe.e(138), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(261), Pe.e(75)]).then((() => Pe(43647)))
    }

    function ke() {
      return Promise.all([Pe.e(92), Pe.e(95), Pe.e(112), Pe.e(138), Pe.e(256), Pe.e(160), Pe.e(159), Pe.e(235), Pe.e(187), Pe.e(258), Pe.e(110), Pe.e(245), Pe.e(261), Pe.e(80)]).then((() => Pe(43680)))
    }

    function ie() {
      Promise.all([Pe.e(89), Pe.e(93), Pe.e(90), Pe.e(91), Pe.e(92), Pe.e(112), Pe.e(109), Pe.e(319), Pe.e(222), Pe.e(292), Pe.e(259), Pe.e(245), Pe.e(58)]).then((() => Pe(43820))).catch((() => {}))
    }

    function de() {
      return Ne.d.cancelDownloadForJoin(), (0, Qe.d)(), (0, fe.f)(), (0, Fe.f)(), (0, Ee.g)(), ie(), Ke().then((ee => {
        let {
          startJoinLoad: Me
        } = ee;
        Me()
      }), (() => {})), Ue ??= ke().then((ee => ((0, ge.c)("phase_chunk"), ee.startWasmPlay(), (0, ge.c)("phase_start"), ee.followPageUiPack((ee => {
        Be.e.showGamePack(ee)
      })), ee)), (ee => {
        throw Ue = null, ee
      })), Ue
    }

    function me() {
      return ie(), Pe.e(131).then((() => Pe(43853))).catch((() => {})), ke().then((() => {
        (0, ge.c)("phase_chunk")
      }))
    }

    function Oe() {
      return ke().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  },
  10436: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => ge,
      g: () => Ue
    });
    var Be = Pe(177),
      fe = Pe(2070),
      Ee = Pe(4691),
      Ne = Pe(5213),
      Qe = Pe(2025);
    const Fe = new WeakSet;

    function ge(ee) {
      return !0 !== ee.Le && !(0, Qe.b)(ee.error)
    }

    function Ue(ee) {
      const Me = ee.asError(),
        {
          debugResult: Pe
        } = Me;
      if (Fe.has(Pe) || !ge(Pe)) return;
      Fe.add(Pe), console.log("Failed to join lobby:", Me.message);
      const Qe = "timedOut" === Pe.gameServerUnreachable;
      (0, fe.reportClientError)("matchmake_failed", Me.message, Qe ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Be.m[Me.code]);
      const {
        error: Ue
      } = Pe;
      if (Ue instanceof Ee.k && "default" !== Ue.packSource) {
        const ee = (0, Ne.i)("js", "game" === Ue.packSource ? "game" : "page", (0, Ne.j)(Ue));
        (0, fe.reportClientError)("texture_pack", Ue, ee)
      }
    }
  },
  10404: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ee,
      g: () => Ne,
      j: () => Qe,
      m: () => ge,
      p: () => Fe
    });
    var Be = Pe(219),
      fe = Pe(5607);

    function Ee(ee) {
      return Ne(ee) === Be.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function Ne(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }

    function Qe(ee) {
      var Me;
      return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
    }

    function Fe(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const ge = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10391: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => ge,
      e: () => Fe
    });
    var Be = Pe(349);

    function fe(ee) {
      if (!ee.startsWith("{")) return ee;
      let Me;
      try {
        Me = JSON.parse(ee)
      } catch {
        return ee
      }
      return function(ee) {
        if (null === (0, Be.Pe)(ee)) return !1;
        const {
          params: Me
        } = ee;
        return void 0 === Me || "object" === typeof Me && null !== Me && Object.values(Me).every((ee => "string" === typeof ee))
      }(Me) ? Me : ee
    }
    var Ee = Pe(1355),
      Ne = Pe(1415);

    function Qe(ee) {
      return (0, Ee.v)(Ne.e.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
    }

    function Fe(ee) {
      const Me = fe(ee);
      return "string" === typeof Me ? Me : Qe(Me)
    }

    function ge(ee) {
      const Me = fe(ee);
      return "string" === typeof Me ? Me : Qe({
        translationKey: "moderation:kicked",
        params: {
          reason: Qe(Me)
        }
      })
    }
  },
  10450: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => ke,
      f: () => Fe,
      j: () => ge,
      k: () => Ke,
      n: () => ie
    });
    var Be = Pe(177),
      fe = Pe(1411),
      Ee = Pe(2126);
    const Ne = 5e3;

    function Qe(ee) {
      return ee.code !== Be.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.Le ? null : void 0 !== ee.debugResult.error ? (0, Ee.c)(ee.debugResult.error) ? "unreachable" : null : ee.message === Be.p ? "noServer" : null
    }

    function Fe(ee, Me) {
      return fe.e.errorWithCode(ee, Be.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Me && Number.isFinite(Me) ? {
          retryAfterMs: Me
        } : {}
      })
    }

    function ge(ee) {
      return fe.e.errorWithCode(String(ee), Be.m.REQUEST_TO_MATCHMAKING, {
        error: ee,
        severity: "medium"
      })
    }
    const Ue = new WeakSet;

    function Ke(ee) {
      Ue.add(ee)
    }
    class ke {
      constructor(ee, Me) {
        this.joinSignal = ee, this.onWaiting = Me, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Ue.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Pe = function(ee, Me) {
            let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Be = Math.min(Math.max(ee * 2 ** Me, 2e3), 15e3);
            return Math.round(Be * (.75 + .5 * Pe()))
          }(ee, null === Me ? this.restartWaits : this.transientWaits),
          Be = performance.now();
        let fe;
        return null === Me ? (this.deadline ??= Be + 18e4, fe = this.deadline) : (this.transientDeadline ??= Me + 6e4, fe = this.transientDeadline), Be + Pe > fe ? "over" : (null === Me ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ee, Me) {
            if (Me.aborted) return Promise.resolve(!1);
            return new Promise((Pe => {
              const Be = () => {
                  clearTimeout(fe), Pe(!1)
                },
                fe = setTimeout((() => {
                  Me.removeEventListener("abort", Be), Pe(!0)
                }), ee);
              Me.addEventListener("abort", Be, {
                once: !0
              })
            }))
          }(Pe, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function ie(ee, Me, Pe) {
      let Be = ee,
        Ee = !1;
      for (;;) {
        var Fe;
        if (!Be.result.isError()) return Pe.placed(), Be;
        const ee = Be.result.asError(),
          {
            retryAfterMs: ge,
            ...Ue
          } = ee.debugResult,
          Ke = void 0 === ge ? Qe(ee) : null;
        if (void 0 === ge && null === Ke) return Be;
        const ke = await Pe.waitToAskAgain(null !== ge && void 0 !== ge ? ge : Ne, null === Ke ? null : null !== (Fe = Be.askedAt) && void 0 !== Fe ? Fe : Be.at);
        if ("left" === ke) return null;
        if ("over" === ke) {
          if (null !== Ke && !Ee) return Be;
          return {
            result: fe.e.errorWithCode(ee.message, ee.code, {
              ...Ue,
              serverWaitEnded: !0
            }),
            at: Be.at,
            askedAt: Be.askedAt
          }
        }
        Ee ||= null !== Ke, Be = await Me("unreachable" === Ke)
      }
    }
  },
  6220: (ee, Me, Pe) => {
    function Be(ee, Me) {
      return Ne(ee, Me)
    }

    function fe(ee, Me) {
      return Ne(Ee(ee), Ee(Me))
    }

    function Ee(ee) {
      var Me, Pe, Be, fe, Ee;
      return {
        textureOverrides: null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {},
        modelOverrides: null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {},
        skyBoxes: null !== (Be = ee.skyBoxes) && void 0 !== Be ? Be : {},
        customCss: null !== (fe = ee.customCss) && void 0 !== fe ? fe : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Ee = ee.animations) && void 0 !== Ee ? Ee : {}
      }
    }

    function Ne(ee, Me) {
      if (ee === Me) return !0;
      if ("object" !== typeof ee || "object" !== typeof Me || null === ee || null === Me || Array.isArray(ee) !== Array.isArray(Me)) return !1;
      const Pe = ee,
        Be = Me,
        fe = Object.keys(Pe);
      return fe.length === Object.keys(Be).length && fe.every((ee => Object.prototype.hasOwnProperty.call(Be, ee) && Ne(Pe[ee], Be[ee])))
    }
    Pe.d(Me, {
      d: () => fe,
      e: () => Be
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);