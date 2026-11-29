export const id = 131;
export const ids = [131, 186];
export const modules = {
  10127: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => uR
    });
    var fX = CX(1676),
      aX = CX(23),
      nX = CX(5358),
      AX = CX(58),
      oX = CX(1585);
    var iX = CX(2140),
      LX = CX(1665),
      cX = CX(1503),
      dX = CX(1275),
      hX = CX(10136),
      PX = CX(10142),
      GX = CX(5280),
      NX = CX(177),
      eX = CX(1216),
      bX = CX(27),
      QX = CX(1332),
      TX = CX(1926),
      uX = CX(104),
      jX = CX(1445),
      SX = CX(1573),
      zX = CX(5230),
      WX = CX(5013),
      ZX = CX(4967),
      JX = CX(4463),
      pX = CX(3371),
      BX = CX(1466),
      VX = CX(879),
      MX = CX(1317),
      UX = CX(1157),
      FX = CX(1314),
      xX = CX(4522),
      yX = CX(4389),
      kX = CX(1512),
      mX = CX(1479),
      vX = CX(5858),
      KX = CX(10150),
      qX = CX(4096),
      lX = CX(1373);

    function YX(XX) {
      let {
        onApply: RX,
        onSkip: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)();
      return (0, AX.useEffect)((() => {
        qX.g.skipPlayWait()
      }), []), (0, lX.jsx)(kX.g, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, lX.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [fX("customTexturePack:downloadPrompt"), (0, lX.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: fX("customTexturePack:authorWarning")
          }), (0, lX.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: fX("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: RX
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: CX
        }
      })
    }
    async function DX() {
      let XX = !1;
      const RX = cX.NotificationProvider.showCustomPopup({
        body: RX => (0, lX.jsx)(YX, {
          onApply: () => {
            XX = !0, RX()
          },
          onSkip: RX
        }),
        disableExitButton: !0,
        disablePressBackgroundToClose: !0
      });
      return await RX.getResult(), XX
    }
    let IX = {
      wanted: !1
    };
    let wX = null;

    function HX(XX) {
      XX.setGamePackConfirm(DX), wX = XX
    }
    var sX = CX(4731),
      OX = CX(1649),
      gX = CX(34),
      EX = CX(4476);

    function tX(XX) {
      let {
        schematicId: RX,
        texturePackKey: CX,
        onClose: fX
      } = XX;
      const [aX, nX] = (0, AX.useState)("prompt"), [oX, iX] = (0, AX.useState)(null), LX = (0, sX.b)();

      function cX() {
        fX()
      }
      return "prompt" === aX ? (0, lX.jsx)(YX, {
        onApply: async function() {
          nX("downloading");
          try {
            const XX = await async function(XX, RX) {
              const CX = await (0, vX.e)(RX);
              if (CX) return {
                pack: CX,
                key: RX
              };
              const fX = await eX.userContextManager.getCurrentUserContext(),
                aX = (await OX.b.getGame(fX, XX, !0)).customTexturePackKey;
              if (!aX) return null;
              const nX = await (0, vX.e)(aX);
              if (!nX) throw new Error("The texture pack could not be found");
              return {
                pack: nX,
                key: aX
              }
            }(RX, CX);
            if (!LX.current) return;
            if (!XX) return void fX();
            if ((0, xX.i)(XX.pack)) return void nX("refused");
            const aX = yX.d.toJson(),
              AX = yX.d.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (yX.d.setFromJson(XX.pack, "customGame"), await yX.d.saveTemporaryTexturePack(XX.key), LX.current) return void(0, TX.reloadBloxd)();
            yX.d.setFromJson(aX, AX), await (0, EX.m)(gX.g)
          } catch (XX) {
            iX(XX instanceof Error ? XX.message : String(XX)), nX("error")
          }
        },
        onSkip: cX
      }) : "downloading" === aX ? (0, lX.jsx)(kX.g, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, lX.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, lX.jsx)(mX.c, {
            showFace: !0
          })
        })
      }) : "error" === aX ? (0, lX.jsx)(kX.g, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: oX,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: cX
        }
      }) : "refused" === aX ? (0, lX.jsx)(kX.g, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: cX
        }
      }) : null
    }
    var rX = CX(10160),
      XR = CX(4958),
      RR = CX(1976),
      CR = CX(10157),
      fR = CX(1961),
      aR = CX(10168),
      nR = CX(2362),
      AR = CX(10172);
    var oR = CX(5412),
      iR = CX(10178),
      LR = CX(1400),
      cR = CX(1921),
      dR = CX(710),
      hR = CX(10182),
      PR = CX(823),
      GR = CX(1837);

    function NR() {
      const XX = aX.d.get("clientEscMenuOptions");
      iX.gameBridge.send("setLookSensitivity", aX.d.get("isTouchScreen") ? (0, PR.v)(XX) : XX.mouseSensitivity)
    }
    const eR = 45e3;

    function bR(XX) {
      if (null === XX || void 0 === XX || !XX.isError()) return !1;
      const RX = XX.asError();
      return RX.code === NX.l.REQUEST_TO_MATCHMAKING && !(0, cR.b)(RX.debugResult.error)
    }

    function QR(XX) {
      return !0 === (null === XX || void 0 === XX ? void 0 : XX.isError()) && !0 === XX.asError().debugResult.serverWaitEnded
    }
    async function TR(XX, RX, CX, fX) {
      const AX = (0, oR.J)(RX);
      async function oX(XX, RX, CX, oX) {
        if (oX.aborted) return null;
        null === aX.d.get("gameEntrySource") && (0, aX.k)("directPlayUrl"), dR.I && (0, KX.loadWasmPlay)().catch((() => {})), aX.d.set({
          gameState: "findingLobby"
        }), bX.j.ed("loadingScreenState", "loadingPage:findingLobby");
        const LX = await eX.userContextManager.getCurrentUserContext();
        iX.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: RX,
          discordContext: XX instanceof MX.d ? XX.getSerialisableParams() : null
        });
        const cX = qX.g.playInputAt();
        (0, RR.f)(null !== cX && void 0 !== cX ? cX : performance.now()), fX.fromTap = null !== cX, fX.mark("phase_join_started");
        const dX = await async function(XX, RX, CX, fX, aX, AX, oX) {
          try {
            await (0, GR.j)(nX.reqLibsLoadedPromise, eR, "Required libraries timed out")
          } catch (iX) {
            const XX = iX instanceof GR.f ? `Required libraries still loading after ${eR/1e3} s: ${(0,nX.requiredLibsPending)().join(", ")}` : iX.toString();
            return QX.d.errorWithCode(XX, NX.l.LOAD_REQUIRED_LIBS, {
              error: iX,
              severity: "medium"
            })
          }
          return bX.j.ed("matchmakeAndPlayStepCompleted", {
            step: NX.l.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), oX.mark("phase_libs"), (0, nX.matchmakeAndPlayMaybeUnloaded)(XX, RX, CX, fX, aX, AX, oX)
        }(XX, RX, CX, LX, oX, AX, fX), hX = dX.isError() ? dX.asError() : null;
        if (oX.aborted) return hX && (0, aR.h)(dX), iX.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== hX && void 0 !== hX && hX.debugResult.MX) return console.log("Join cancelled:", hX.message), null;
        if (hX) return dX;
        const {
          gameNameWithVariation: PX,
          lobbyName: GX
        } = dX.getValue();
        return NR(), (0, LR.M)().setGameViewShown(!0), LX.recordJoin(PX, GX), (0, jX.P)(), dX
      }
      return AX && (0, aX.k)("updateRejoin"), (0, nR.n)((async aX => {
        fX.mark("phase_prepared");
        try {
          var nX;
          let fX = XX,
            iX = await oX(fX, RX, CX, aX);
          for (let XX = 0; AX && XX < oR.m; XX++) {
            if (QR(iX)) {
              if ("string" !== typeof fX || !(0, FX.E)(fX)) break;
              XX = oR.m - 1, (0, iR.e)(aX)
            }
            if (!bR(iX) || !await (0, oR.M)((0, oR.u)(XX), aX)) break;
            fX = (0, oR.y)(fX, XX + 1, "string" === typeof fX && (0, FX.E)(fX)), iX = await oX(fX, RX, CX, aX)
          }
          return null !== (nX = iX) && void 0 !== nX && nX.isError() && (0, aR.h)(iX), iX
        } catch (LX) {
          if ((0, fR.reportClientError)("matchmake_failed", LX, "unexpected"), iX.gameBridge.send("leaveGame", {
              reloadPath: aX.aborted ? null : "/"
            }), aX.aborted) return null;
          throw LX
        }
      }), (async XX => {
        var CX;
        if (AX) return;
        const fX = (0, jX.I)();
        null !== fX && (await fX, XX.aborted) || (null !== (CX = VX.c[RX]) && void 0 !== CX && CX.playAdBeforeMatchmaking ? (qX.g.skipPlayWait(), await new Promise((XX => {
          (0, jX.cb)((() => {
            XX(!0)
          }), "video_start")
        }))) : (0, jX.cb)((() => {}), "video_start"))
      }))
    }

    function uR() {
      const {
        t: XX
      } = (0, dX.E)(), RX = (0, LX.useNavigatePreserveSearch)(), CX = (0, fX.r)(), MX = (0, fX.x)(), xX = (0, AX.useRef)({
        t: XX,
        navigate: RX
      });
      xX.current = {
        t: XX,
        navigate: RX
      };
      const kX = (0, AX.useRef)("");
      kX.current = CX.pathname + CX.search;
      const {
        gameState: mX,
        clientEscMenuOptions: vX
      } = (0, aX.n)(["gameState", "clientEscMenuOptions"]), qX = (0, AX.useRef)(null), YX = (0, AX.useRef)(!1), DX = (0, AX.useRef)(!1), [sX, gX] = (0, AX.useState)(0);
      var EX;
      (0, oX.c)(LR.b, (() => {
        DX.current = !0, gX((XX => XX + 1))
      })), (0, AX.useEffect)((() => () => {
        bX.j.ed("leftPlayPage")
      }), []), (0, nR.q)(), (0, nR.s)(), EX = dR.I, (0, AX.useEffect)((() => {
        if (!EX) return;
        let XX = !0;
        return (0, KX.loadWasmPlay)().then((RX => {
          XX && HX(RX)
        })).catch((() => {})), () => {
          var RX;
          XX = !1, IX.wanted = !1, null === (RX = wX) || void 0 === RX || RX.setGamePackConfirm(null), wX = null
        }
      }), [EX]), (0, AX.useEffect)((() => {
        var XX, RX, fX;
        (0, nX.needGameClientNow)();
        const AX = DX.current;
        DX.current = !1;
        const {
          t: oX,
          navigate: dX
        } = xX.current, SX = (0, rX.d)(MX, CX.search);
        if (MX.lobbyName && !new URLSearchParams(CX.search).has("lobby")) return void dX((0, BX.b)(SX.gameNameWithVariation, SX.lobbyName), {
          replace: !0
        });
        let mX = Promise.resolve({
          shouldMatchmake: !0
        });
        const vX = new AbortController;
        if ("/play/discord-custom-lobby" === CX.pathname) {
          const XX = aX.d.get("discordContext");
          if (!XX) return void dX("/");
          mX = GX.d.setupDiscordLobby(XX, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: XX
          }))).catch((RX => (console.error("Failed to setup discord lobby", RX), {
            shouldMatchmake: !1,
            discordContext: XX
          })))
        } else if (!SX.gameNameWithVariation || !(0, FX.C)(SX.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${SX.gameNameWithVariation}`), void dX(-1);
        const wX = qX.current;
        if (!AX && null !== wX && SX.gameNameWithVariation === wX.gameNameWithVariation && SX.lobbyName === wX.lobbyName) return;
        if (iX.gameBridge.latest("connectedGame").replay) return void(0, nR.j)(null);
        if ("releaseCountdown" === (null === (XX = (0, pX.g)(SX.gameNameWithVariation)) || void 0 === XX ? void 0 : XX.type)) return console.error(`Game hasn't been released yet: ${SX.gameNameWithVariation}`), void dX(-1);
        const sX = YX.current;
        YX.current = !1, (0, jX.J)(), aX.d.set({
          gameState: "loadingScreen"
        });
        const gX = function() {
            IX.wanted = !1;
            const XX = {
              wanted: !0
            };
            return IX = XX, () => XX.wanted
          }(),
          EX = new CR.c,
          RR = SX.gameNameWithVariation,
          fR = void 0 !== RR && (0, UX.j)(RR);
        let aR = Promise.resolve();
        if (RR && (dR.I || fR)) {
          const XX = dR.I ? Promise.all([(0, KX.loadWasmPlay)(), eX.userContextManager.getCurrentUserContext()]).then((XX => {
            let [RX, CX] = XX;
            if (EX.mark("phase_pack_begin"), gX()) return HX(RX), RX.packForGame(RR, CX, gX)
          })) : async function(XX, RX) {
            await yX.d.indexedDbValuesAreLoaded();
            const CX = await eX.userContextManager.getCurrentUserContext(),
              fX = (0, UX.o)(XX);
            let aX;
            try {
              aX = await OX.b.getGame(CX, fX, !0)
            } catch (iX) {
              return void console.error("Failed to get game", iX)
            }
            if (null !== RX && void 0 !== RX && RX.aborted) return;
            const nX = aX.customTexturePackKey;
            if (!nX) return void(yX.d.isUsingTemporaryTexturePack() && ((0, TX.reloadBloxd)(), await new Promise((() => {}))));
            if (yX.d.isUsingTemporaryTexturePack() && yX.d.getTemporaryTexturePackSource() === nX) return;
            const AX = cX.NotificationProvider.showCustomPopup({
                body: XX => (0, lX.jsx)(tX, {
                  schematicId: fX,
                  texturePackKey: nX,
                  onClose: XX
                }),
                disableExitButton: !0,
                disablePressBackgroundToClose: !0
              }),
              oX = () => {
                AX.tearDownNotification()
              };
            null === RX || void 0 === RX || RX.addEventListener("abort", oX, {
              once: !0
            }), await AX.getResult(), null === RX || void 0 === RX || RX.removeEventListener("abort", oX)
          }(RR, vX.signal), RX = XX.catch((XX => {
            console.error("Failed to check for custom texture pack", XX)
          })).then((() => {
            EX.mark("phase_pack")
          }));
          aR = RX;
          const CX = dR.I && !fR ? (0, KX.loadWasmPlay)().catch((() => {})) : RX,
            fX = mX;
          mX = CX.then((() => fX))
        }
        dR.I && (0, hR.g)(aR);
        const oR = {
          wasm: dR.I,
          game: SX.gameNameWithVariation,
          custom: fR,
          lobbyName: null !== (RX = SX.lobbyName) && void 0 !== RX ? RX : null,
          direct: null !== SX.directJoinVmUrl && void 0 !== SX.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === CX.pathname,
          adBeforeMatchmaking: void 0 !== RR && !0 === (null === (fX = VX.c[RR]) || void 0 === fX ? void 0 : fX.playAdBeforeMatchmaking),
          afterAnother: null !== qX.current || (0, nR.d)()
        };
        (0, AR.i)(null);
        const iR = !(LR = oR).wasm || void 0 === LR.game || LR.custom || LR.direct || LR.discord || LR.adBeforeMatchmaking || LR.afterAnother ? null : () => {
          ! function(XX, RX, CX) {
            (0, AR.i)({
              key: (0, AR.h)(XX, RX),
              settled: Promise.all([nX.matchmakingLibrariesPromise, eX.userContextManager.getCurrentUserContext()]).then((fX => {
                let [aX, nX] = fX;
                if (void 0 === aX.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return CX.mark("phase_ahead_sent"), aX.matchmakeForAhead(XX, RX, nX).then((XX => (CX.mark("phase_ahead_answered", XX.at), XX)))
              })).catch((XX => ({
                result: QX.d.errorWithCode(String(XX), NX.l.REQUEST_TO_MATCHMAKING, {
                  error: XX,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(oR.lobbyName, oR.game, EX)
        };
        var LR;
        const PR = null !== qX.current;
        qX.current = null, (0, nR.j)(null);
        const NR = () => {
          sX ? (0, LX.navigateToHomePage)() : (YX.current = PR, dX(-1))
        };
        let eR = !1;
        const bR = CX.pathname + CX.search,
          QR = () => !eR && kX.current === bR;
        return (0, AR.e)(mX, iR, (XX => {
          let {
            shouldMatchmake: RX,
            discordContext: CX
          } = XX;
          QR() && (EX.mark("phase_gate"), RX ? TR(null !== CX && void 0 !== CX ? CX : SX.lobbyName, CX ? "classic" : SX.gameNameWithVariation, SX.directJoinVmUrl, EX).then((XX => {
            if (null !== XX && QR())
              if (XX.isError()) {
                var RX, CX;
                const fX = XX.asError(),
                  nX = null !== (RX = fX.debugResult.severity) && void 0 !== RX ? RX : "high";
                if (bX.j.ed("joinFailed", {
                    step: null !== (CX = fX.code) && void 0 !== CX ? CX : null,
                    severity: nX
                  }), (0, cR.b)(fX.debugResult.error)) return void cR.f.reload();
                if (fX.code === NX.l.SHADER_PACK) return void(0, XR.c)(fX.message, dX);
                const AX = aX.d.get("gameEntrySource"),
                  LX = fX.code === NX.l.INITIALISE_WEBGL ? (0, WX.e)() : null,
                  {
                    error: GX
                  } = fX.debugResult;
                let eX;
                if ((0, PX.b)(oX, fX)) eX = Promise.resolve(!1);
                else if (null !== LX) eX = (0, WX.n)(LX);
                else if (GX instanceof JX.l) eX = (0, ZX.e)(GX);
                else {
                  let XX;
                  switch (nX) {
                    case "low":
                      XX = "face-diagonal-mouth";
                      break;
                    case "medium":
                      XX = "face-worried";
                      break;
                    case "high":
                      XX = "face-dizzy"
                  }
                  const RX = GX instanceof GR.f;
                  let CX = (0, hX.h)(fX.message);
                  RX ? CX = oX("general:gameFilesStalled") : fX.debugResult.gameServerUnreachable && (CX = oX((0, uX.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  eX = cX.NotificationProvider.showPromptPopup({
                    icon: XX,
                    title: NX.B[fX.code],
                    subtitle: (0, lX.jsxs)(lX.Fragment, {
                      children: [CX, GX instanceof Error && !RX && (0, lX.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, lX.jsx)(zX.e, {
                          errorString: GX.stack
                        })
                      })]
                    }),
                    confirmText: oX("general:tryAgain"),
                    cancelText: oX("general:cancel")
                  }).getResult().then((XX => !0 === XX))
                }
                eX.then((XX => {
                  if (XX) {
                    (0, aX.k)(AX);
                    const XX = (0, BX.b)(SX.gameNameWithVariation, SX.lobbyName);
                    "low" === nX ? dX(XX) : (0, TX.reloadBloxd)(XX)
                  }
                })), iX.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), NR()
              } else {
                const {
                  gameNameWithVariation: RX,
                  lobbyName: CX
                } = XX.getValue();
                qX.current = {
                  gameNameWithVariation: RX,
                  lobbyName: CX
                };
                const fX = (0, BX.b)(RX, CX);
                dX(fX, {
                  replace: !0
                })
              }
          })).catch((XX => {
            if (!QR()) return;
            bX.j.ed("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            cX.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, lX.jsxs)(lX.Fragment, {
                children: [oX("homePage:pleaseCopyError"), (0, lX.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, lX.jsx)(zX.e, {
                    errorString: XX.stack
                  })
                })]
              }),
              confirmText: oX("general:tryAgain"),
              cancelText: oX("general:cancel")
            }).getResult().then((XX => {
              !0 === XX && (0, TX.reloadBloxd)((0, BX.b)(SX.gameNameWithVariation, SX.lobbyName))
            })), NR()
          })) : dX(-1))
        }), QR), () => {
          eR = !0, vX.abort()
        }
      }), [MX, CX.search, CX.pathname, sX]), (0, AX.useEffect)((() => {
        vX.disableFullscreen && (0, SX.e)() ? (0, SX.l)() : !vX.disableFullscreen && (0, SX.h)() && (0, SX.v)({
          automatic: !0
        })
      }), [mX, vX]), (0, AX.useEffect)((() => {
        "inGame" === mX && NR()
      }), [mX, vX]), (0, AX.useEffect)((() => {
        "inGame" !== mX && aX.d.set({
          openInGameMenuName: null
        })
      }), [mX]);
      const RR = function(XX) {
        const RX = (0, aX.g)(XX),
          [CX, fX] = (0, AX.useState)(0),
          [nX, iX] = (0, AX.useState)(!1);
        (0, oX.c)("gameJoined", (() => {
          (0, aX.g)(aX.d.get("gameState")) && (fX((XX => XX + 1)), iX(!0))
        })), (0, AX.useEffect)((() => {
          RX || iX(!1)
        }), [RX]);
        const LX = "inGame" === XX;
        return {
          mounted: LX || RX && nX,
          shown: LX,
          key: CX
        }
      }(mX);
      return (0, lX.jsx)(lX.Fragment, {
        children: RR.mounted && (0, lX.jsx)(nX.InGameUi, {
          shown: RR.shown
        }, RR.key)
      })
    }
  },
  5858: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => aX
    });
    var fX = CX(1288);
    async function aX(XX) {
      const RX = await fetch(`${fX.clientSideServerUrls.s3Url}/${XX}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === RX.status || 403 === RX.status) return null;
      if (!RX.ok) throw new Error(`Failed to download the texture pack (${RX.status})`);
      return await RX.json()
    }
  },
  10142: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      d: () => bX
    });
    var fX = CX(177),
      aX = CX(210),
      nX = CX(1157),
      AX = CX(1168),
      oX = CX(1314),
      iX = CX(2140),
      LX = CX(3371),
      cX = CX(1649),
      dX = CX(1503),
      hX = CX(1216),
      PX = CX(10144),
      GX = CX(1665),
      NX = CX(1693);

    function eX(XX, RX) {
      const CX = !0 === RX.debugResult.gameRefused,
        nX = CX || RX.code === fX.l.REQUEST_TO_MATCHMAKING ? (0, PX.g)(RX.message) : null;
      if (null !== nX) return jX(XX, XX((0, PX.m)(nX)), XX(PX.k[nX])), !0;
      if (CX) return async function(XX) {
        const {
          gameNameWithVariation: RX,
          lobbyName: CX,
          shownLobbyName: fX
        } = iX.gameBridge.latest("connectedGame"), aX = "classic" === RX && (0, oX.A)(CX) ? fX : await (0, LX.f)(XX, RX, CX);
        return "" !== aX ? XX("general:cantJoinGame", {
          game: aX
        }) : XX("general:cantJoinThisGame")
      }(XX).then((CX => {
        jX(XX, CX, RX.message)
      })), !0;
      const {
        joinFailure: AX
      } = RX.debugResult, cX = "refused" === (null === AX || void 0 === AX ? void 0 : AX.at) ? AX.code : null;
      return cX === aX.c.schematicNotPublished.code ? (async function(XX, RX) {
        const CX = QX(),
          fX = await uX(CX);
        if (null === fX || fX.gamePublished) return void jX(XX, XX("general:cantJoinThisGame"), RX);
        await TX(XX, "rocket-launch", XX("studio:gameNotPublishedTitle", {
          game: fX.name
        }), XX("studio:publishInStudio"), CX)
      }(XX, RX.message), !0) : (cX === aX.c.schematicBanned.code || cX === aX.c.customGameTakenDown.code) && (uX(QX()).then((RX => {
        bX(XX, RX)
      })), !0)
    }

    function bX(XX, RX) {
      !0 !== (null === RX || void 0 === RX ? void 0 : RX.takenDown) ? jX(XX, XX("general:cantJoinThisGame"), aX.c.customGameTakenDown.text) : TX(XX, "lock", XX("studio:gameTakenDownTitle", {
        game: RX.name
      }), XX("studio:viewInStudio"), RX.schematicId)
    }

    function QX() {
      return (0, nX.o)(iX.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function TX(XX, RX, CX, fX, aX) {
      !0 === await dX.NotificationProvider.showPromptPopup({
        icon: RX,
        title: CX,
        confirmText: fX,
        cancelText: XX("general:cancel")
      }).getResult() && (0, GX.navigatePreserveSearch)((0, NX.u)((0, AX.b)(aX), "manage"))
    }
    async function uX(XX) {
      try {
        return await cX.b.getGame(await hX.userContextManager.getCurrentUserContext(), XX, !0)
      } catch (RX) {
        return (0, cX.c)(RX) || console.error(`Failed to get game ${XX}`, RX), null
      }
    }

    function jX(XX, RX, CX) {
      dX.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: RX,
        subtitle: CX,
        confirmText: XX("general:ok"),
        cancelText: ""
      })
    }
  },
  10160: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => AX
    });
    var fX = CX(1466),
      aX = CX(1314),
      nX = CX(685);

    function AX(XX) {
      return XX = function(XX, RX) {
        var CX;
        const fX = new URLSearchParams(RX),
          aX = fX.get("lobby"),
          nX = fX.get("vm"),
          AX = null !== (CX = aX) && void 0 !== CX ? CX : XX.lobbyName,
          oX = null !== nX && void 0 !== nX ? nX : XX.directJoinVmUrl;
        if (AX === XX.lobbyName && oX === XX.directJoinVmUrl) return XX;
        return {
          ...XX,
          lobbyName: AX,
          directJoinVmUrl: oX
        }
      }(XX, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), XX = function(XX) {
        if ((0, nX.E)(XX.directJoinVmUrl)) return XX;
        const RX = (0, aX.R)(XX.directJoinVmUrl);
        null === RX && (XX.directJoinVmUrl = void 0);
        return XX
      }(XX = function(XX) {
        if ((0, nX.E)(XX.gameNameWithVariation)) return XX;
        return XX.gameNameWithVariation = (0, fX.h)(XX.gameNameWithVariation), XX
      }(XX))
    }
  },
  10157: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => aX,
      d: () => AX
    });
    var fX = CX(202);
    class aX {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(XX) || this.marks.set(XX, RX)
      }
      marked() {
        return fX.T.flatMap((XX => {
          var RX;
          const CX = null !== (RX = this.marks.get(XX)) && void 0 !== RX ? RX : nX.marks.get(XX);
          return void 0 === CX ? [] : [
            [XX, CX]
          ]
        }))
      }
    }
    const nX = new aX;

    function AX(XX) {
      nX.mark(XX)
    }
  },
  10182: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => nX,
      g: () => aX
    });
    let fX = Promise.resolve();

    function aX(XX) {
      fX = XX
    }

    function nX() {
      return fX
    }
  },
  10172: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => oX,
      h: () => aX,
      i: () => nX,
      m: () => AX
    });
    let fX = null;

    function aX(XX, RX) {
      return `${RX}\n${null!==XX&&void 0!==XX?XX:""}`
    }

    function nX(XX) {
      fX = XX
    }

    function AX(XX) {
      const RX = fX;
      return fX = null, null !== RX && RX.key === XX ? RX.settled : null
    }

    function oX(XX, RX, CX, fX) {
      let aX = !1;
      const nX = () => {
        null !== RX && !aX && fX() && (aX = !0, RX())
      };
      null !== RX && setTimeout(nX, 0), XX.then((XX => {
        nX(), CX(XX)
      }))
    }
  },
  10150: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      importClientLoad: () => dX,
      loadWasmPlay: () => GX,
      loadWasmPlayAhead: () => NX,
      loadWasmPreviews: () => eX
    });
    var fX = CX(4389),
      aX = CX(3255),
      nX = CX(2364),
      AX = CX(5346),
      oX = CX(4750),
      iX = CX(5367),
      LX = CX(10157);
    let cX = null;

    function dX() {
      return Promise.all([CX.e(91), CX.e(105), CX.e(241), CX.e(158), CX.e(245), CX.e(161), CX.e(256), CX.e(71)]).then((() => CX(42663)))
    }

    function hX() {
      return Promise.all([CX.e(88), CX.e(91), CX.e(105), CX.e(241), CX.e(158), CX.e(245), CX.e(223), CX.e(161), CX.e(251), CX.e(243), CX.e(103), CX.e(247), CX.e(256), CX.e(76)]).then((() => CX(42867)))
    }

    function PX() {
      Promise.all([CX.e(85), CX.e(89), CX.e(86), CX.e(87), CX.e(88), CX.e(105), CX.e(102), CX.e(307), CX.e(127), CX.e(281), CX.e(255), CX.e(247), CX.e(55)]).then((() => CX(43017))).catch((() => {}))
    }

    function GX() {
      return AX.b.cancelDownloadForJoin(), (0, oX.e)(), (0, aX.h)(), (0, iX.e)(), (0, nX.g)(), PX(), dX().then((XX => {
        let {
          startJoinLoad: RX
        } = XX;
        RX()
      }), (() => {})), cX ??= hX().then((XX => ((0, LX.d)("phase_chunk"), XX.startWasmPlay(), (0, LX.d)("phase_start"), XX.followPageUiPack((XX => {
        fX.d.showGamePack(XX)
      })), XX)), (XX => {
        throw cX = null, XX
      })), cX
    }

    function NX() {
      return PX(), CX.e(132).then((() => CX(43052))).catch((() => {})), hX().then((() => {
        (0, LX.d)("phase_chunk")
      }))
    }

    function eX() {
      return hX().then((XX => {
        XX.startWasmPreviews(), XX.prefetchWasmPreviews()
      }))
    }
  },
  10168: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => LX,
      h: () => cX
    });
    var fX = CX(177),
      aX = CX(1961),
      nX = CX(4463),
      AX = CX(4961),
      oX = CX(1921);
    const iX = new WeakSet;

    function LX(XX) {
      return !0 !== XX.MX && !(0, oX.b)(XX.error)
    }

    function cX(XX) {
      const RX = XX.asError(),
        {
          debugResult: CX
        } = RX;
      if (iX.has(CX) || !LX(CX)) return;
      iX.add(CX), console.log("Failed to join lobby:", RX.message);
      const oX = "timedOut" === CX.gameServerUnreachable;
      (0, aX.reportClientError)("matchmake_failed", RX.message, oX ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : fX.l[RX.code]);
      const {
        error: cX
      } = CX;
      if (cX instanceof nX.l && "default" !== cX.packSource) {
        const XX = (0, AX.g)("js", "game" === cX.packSource ? "game" : "page", (0, AX.j)(cX));
        (0, aX.reportClientError)("texture_pack", cX, XX)
      }
    }
  },
  10144: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      f: () => AX,
      g: () => oX,
      k: () => LX,
      m: () => iX
    });
    var fX = CX(210),
      aX = CX(5316);

    function nX(XX) {
      return AX(XX) === fX.c.gameOrPluginOnPlayerAuthRejected.code
    }

    function AX(XX) {
      return "object" === typeof XX && null !== XX ? XX.code : void 0
    }

    function oX(XX) {
      var RX;
      return null !== (RX = Object.keys(aX.b).find((RX => aX.b[RX] === XX))) && void 0 !== RX ? RX : null
    }

    function iX(XX) {
      return "notWhitelisted" === XX ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const LX = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10136: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => LX,
      h: () => iX
    });
    var fX = CX(395);

    function aX(XX) {
      if (!XX.startsWith("{")) return XX;
      let RX;
      try {
        RX = JSON.parse(XX)
      } catch {
        return XX
      }
      return function(XX) {
        if (null === (0, fX.nf)(XX)) return !1;
        const {
          params: RX
        } = XX;
        return void 0 === RX || "object" === typeof RX && null !== RX && Object.values(RX).every((XX => "string" === typeof XX))
      }(RX) ? RX : XX
    }
    var nX = CX(1275),
      AX = CX(1335);

    function oX(XX) {
      return (0, nX.z)(AX.d.get().getCurrentLanguageCode(), XX.translationKey, XX.params)
    }

    function iX(XX) {
      const RX = aX(XX);
      return "string" === typeof RX ? RX : oX(RX)
    }

    function LX(XX) {
      const RX = aX(XX);
      return "string" === typeof RX ? RX : oX({
        translationKey: "moderation:kicked",
        params: {
          reason: oX(RX)
        }
      })
    }
  },
  10178: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => AX,
      e: () => nX,
      i: () => oX
    });
    var fX = CX(1332);
    const aX = new WeakSet;

    function nX(XX) {
      aX.add(XX)
    }
    class AX {
      constructor(XX, RX) {
        this.joinSignal = XX, this.onWaiting = RX, this.deadline = null, this.waits = 0, aX.has(XX) && (this.deadline = performance.now())
      }
      async waitToAskAgain(XX) {
        if (this.joinSignal.aborted) return "left";
        const RX = function(XX, RX) {
            let CX = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const fX = Math.min(Math.max(XX * 2 ** RX, 2e3), 15e3);
            return Math.round(fX * (.75 + .5 * CX()))
          }(XX, this.waits),
          CX = performance.now();
        return this.deadline ??= CX + 18e4, CX + RX > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
          function(XX, RX) {
            if (RX.aborted) return Promise.resolve(!1);
            return new Promise((CX => {
              const fX = () => {
                  clearTimeout(aX), CX(!1)
                },
                aX = setTimeout((() => {
                  RX.removeEventListener("abort", fX), CX(!0)
                }), XX);
              RX.addEventListener("abort", fX, {
                once: !0
              })
            }))
          }(RX, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.waits > 0 && this.onWaiting(!1)
      }
    }
    async function oX(XX, RX, CX) {
      let aX = XX;
      for (;;) {
        if (!aX.result.isError()) return CX.placed(), aX;
        const XX = aX.result.asError(),
          {
            retryAfterMs: nX,
            ...AX
          } = XX.debugResult;
        if (void 0 === nX) return aX;
        const oX = await CX.waitToAskAgain(nX);
        if ("left" === oX) return null;
        if ("over" === oX) {
          return {
            result: fX.d.errorWithCode(XX.message, XX.code, {
              ...AX,
              serverWaitEnded: !0
            }),
            at: aX.at
          }
        }
        aX = await RX()
      }
    }
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);