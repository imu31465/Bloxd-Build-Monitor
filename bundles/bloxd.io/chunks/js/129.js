export const id = 129;
export const ids = [129, 191];
export const modules = {
  10344: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => AL
    });
    var pr = tr(1746),
      sr = tr(26),
      Kr = tr(5848),
      Cr = tr(72),
      br = tr(1669);
    var kr = tr(2237),
      Sr = tr(1735),
      Rr = tr(1583),
      Nr = tr(1317),
      yr = tr(10351),
      qr = tr(10353),
      Br = tr(5741),
      ar = tr(160),
      er = tr(1244),
      Zr = tr(33),
      vr = tr(1387),
      wr = tr(1995),
      xr = tr(107),
      jr = tr(1504),
      gr = tr(1660),
      cr = tr(5007),
      lr = tr(5662),
      fr = tr(5423),
      ur = tr(5346),
      Hr = tr(4799),
      Er = tr(3525),
      Yr = tr(1534),
      Fr = tr(10366),
      ir = tr(906),
      nr = tr(1371),
      Dr = tr(1190),
      Tr = tr(5360),
      Jr = tr(1362),
      Wr = tr(4857),
      Pr = tr(2531),
      or = tr(4712),
      Or = tr(1589),
      Ar = tr(1548),
      dr = tr(6247),
      Ir = tr(1716),
      Xr = tr(10376),
      Mr = tr(4410),
      hr = tr(1423);

    function mr() {
      (0, Cr.useEffect)((() => {
        Mr.h.skipPlayWait()
      }), [])
    }

    function Gr(rr) {
      let {
        onApply: Lr,
        onSkip: tr
      } = rr;
      const {
        t: pr
      } = (0, Nr.z)();
      return mr(), (0, hr.jsx)(Or.e, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, hr.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [pr("customTexturePack:downloadPrompt"), (0, hr.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: pr("customTexturePack:authorWarning")
          }), (0, hr.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: pr("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Lr
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: tr
        }
      })
    }

    function Qr(rr) {
      let {
        onRetry: Lr,
        onSkip: tr
      } = rr;
      return mr(), (0, hr.jsx)(Or.e, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Lr
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: tr
        }
      })
    }
    async function Vr(rr, Lr) {
      let tr = !1;
      const pr = Rr.NotificationProvider.showCustomPopup({
          body: Lr => rr((() => {
            tr = !0, Lr()
          }), Lr),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        sr = () => {
          pr.tearDownNotification()
        };
      return null === Lr || void 0 === Lr || Lr.addEventListener("abort", sr, {
        once: !0
      }), await pr.getResult(), null === Lr || void 0 === Lr || Lr.removeEventListener("abort", sr), tr && !(null !== Lr && void 0 !== Lr && Lr.aborted)
    }

    function zr(rr) {
      return Vr(((rr, Lr) => (0, hr.jsx)(Qr, {
        onRetry: rr,
        onSkip: Lr
      })), rr)
    }

    function Ur() {
      return Vr(((rr, Lr) => (0, hr.jsx)(Gr, {
        onApply: rr,
        onSkip: Lr
      })))
    }
    Ur.failed = (rr, Lr) => (0, Ir.d)(Lr) ? Promise.resolve(!1) : zr();
    let rL = {
      wanted: !1
    };
    let LL = null;

    function tL(rr) {
      rr.setGamePackConfirm(Ur), LL = rr
    }
    var pL = tr(5079),
      sL = tr(50),
      KL = tr(4815),
      CL = tr(6316);
    const bL = 1e4;
    async function kL(rr, Lr) {
      const tr = await (0, dr.c)(Lr);
      if (tr) return {
        pack: tr,
        key: Lr
      };
      const pr = await er.userContextManager.getCurrentUserContext(),
        sr = (await Ir.c.getGame(pr, rr, !0)).customTexturePackKey;
      if (!sr) return null;
      const Kr = await (0, dr.c)(sr);
      if (!Kr) throw new Error("The texture pack could not be found");
      return {
        pack: Kr,
        key: sr
      }
    }

    function SL(rr) {
      let {
        schematicId: Lr,
        texturePackKey: tr,
        fetched: pr,
        onClose: sr
      } = rr;
      const [Kr, br] = (0, Cr.useState)("prompt"), [kr, Sr] = (0, Cr.useState)(null), Rr = (0, pL.d)();

      function Nr() {
        sr()
      }
      return "prompt" === Kr ? (0, hr.jsx)(Gr, {
        onApply: async function() {
          br("downloading");
          try {
            const rr = null !== pr && void 0 !== pr ? pr : await kL(Lr, tr);
            if (!Rr.current) return;
            if (!rr) return void sr();
            if ((0, Wr.h)(rr.pack)) return void br("refused");
            const Kr = or.c.toJson(),
              Cr = or.c.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (or.c.setFromJson(rr.pack, "customGame"), await or.c.saveTemporaryTexturePack(rr.key), Rr.current) return void(0, wr.reloadBloxd)();
            or.c.setFromJson(Kr, Cr), await (0, KL.q)(sL.e)
          } catch (rr) {
            Sr(rr instanceof Error ? rr.message : String(rr)), br("error")
          }
        },
        onSkip: Nr
      }) : "downloading" === Kr ? (0, hr.jsx)(Or.e, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, hr.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, hr.jsx)(Ar.e, {
            showFace: !0
          })
        })
      }) : "error" === Kr ? (0, hr.jsx)(Or.e, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: kr,
        confirm: {
          text: "customTexturePack:refreshPage",
          onClick: () => {
            window.location.reload()
          }
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: Nr
        }
      }) : "refused" === Kr ? (0, hr.jsx)(Or.e, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Nr
        }
      }) : null
    }
    async function RL(rr, Lr) {
      await or.c.indexedDbValuesAreLoaded();
      const tr = await er.userContextManager.getCurrentUserContext(),
        pr = (0, Dr.m)(rr);
      let sr;
      try {
        sr = await (0, dr.f)(tr, pr)
      } catch (Sr) {
        return console.error("Failed to get game", Sr), void(null !== Lr && void 0 !== Lr && Lr.aborted || (0, Ir.d)(Sr) || or.c.isUsingCustomGameTexturePack(pr) || !await zr(Lr) || await RL(rr, Lr))
      }
      if (null !== Lr && void 0 !== Lr && Lr.aborted) return;
      const Kr = sr.customTexturePackKey;
      if (!Kr) return void(or.c.isUsingTemporaryTexturePack() && ((0, wr.reloadBloxd)(), await new Promise((() => {}))));
      if (or.c.isUsingTemporaryTexturePack() && or.c.getTemporaryTexturePackSource() === Kr) return;
      let Cr;
      if (!or.c.isUsingTemporaryTexturePack() && or.c.getId() === Pr.n.CUSTOM) {
        let rr, tr;
        try {
          rr = await Promise.race([kL(pr, Kr), new Promise((rr => {
            tr = window.setTimeout(rr, bL)
          }))])
        } catch (Sr) {
          console.error("Failed to fetch the game's texture pack to compare", Sr)
        } finally {
          window.clearTimeout(tr)
        }
        if (null !== Lr && void 0 !== Lr && Lr.aborted || null === rr) return;
        if (void 0 !== rr && !(0, Wr.h)(rr.pack) && (0, CL.b)(rr.pack, or.c.toJson())) return void or.c.noteOwnPackIsGamePack(rr.key);
        Cr = rr
      }
      const br = Rr.NotificationProvider.showCustomPopup({
          body: rr => (0, hr.jsx)(SL, {
            schematicId: pr,
            texturePackKey: Kr,
            fetched: Cr,
            onClose: rr
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        kr = () => {
          br.tearDownNotification()
        };
      null === Lr || void 0 === Lr || Lr.addEventListener("abort", kr, {
        once: !0
      }), await br.getResult(), null === Lr || void 0 === Lr || Lr.removeEventListener("abort", kr)
    }
    var NL = tr(10381),
      yL = tr(5331),
      qL = tr(2074),
      BL = tr(10378),
      aL = tr(2039),
      eL = tr(10387),
      ZL = tr(2512),
      vL = tr(10393),
      wL = tr(5058);
    class xL extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var jL = tr(5922),
      gL = tr(10400),
      cL = tr(1437),
      lL = tr(1987),
      fL = tr(693),
      uL = tr(10402),
      HL = tr(846),
      EL = tr(1711),
      YL = tr(858),
      FL = tr(2569),
      iL = tr(289);

    function nL() {
      !(0, iL.l)("portrait_fov_v1") && (0, YL.h)() && ((0, iL.p)("portrait_fov_v1"), (0, FL.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, EL.flushClientAnalyticsEvents)())
    }
    var DL = tr(1894);

    function TL(rr, Lr) {
      let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, Fr.k)();
      return (0, Fr.g)((0, Yr.d)(rr, Lr), tr)
    }

    function JL() {
      const rr = sr.d.get("clientEscMenuOptions");
      kr.gameBridge.send("setLookSensitivity", sr.d.get("isTouchScreen") ? (0, HL.G)(rr) : rr.mouseSensitivity)
    }
    const WL = 45e3;

    function PL(rr) {
      if (null === rr || void 0 === rr || !rr.isError()) return !1;
      const Lr = rr.asError();
      return Lr.code === ar.n.REQUEST_TO_MATCHMAKING && !(0, lL.b)(Lr.debugResult.error)
    }

    function oL(rr) {
      return !0 === (null === rr || void 0 === rr ? void 0 : rr.isError()) && !0 === rr.asError().debugResult.serverWaitEnded
    }
    async function OL(rr, Lr, tr, pr) {
      const Cr = (0, jL.E)(Lr);
      async function br(rr, Lr, tr, br) {
        if (br.aborted) return null;
        null === sr.d.get("gameEntrySource") && (0, sr.o)("directPlayUrl"), fL.E && (0, Xr.loadWasmPlay)().catch((() => {})), sr.d.set({
          gameState: "findingLobby"
        }), Zr.l.qN("loadingScreenState", "loadingPage:findingLobby");
        const Sr = await er.userContextManager.getCurrentUserContext();
        kr.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Lr,
          discordContext: rr instanceof nr.f ? rr.getSerialisableParams() : null
        });
        const Rr = Mr.h.playInputAt();
        (0, qL.k)(null !== Rr && void 0 !== Rr ? Rr : performance.now()), pr.fromTap = null !== Rr, pr.mark("phase_join_started");
        const Nr = await async function(rr, Lr, tr, pr, sr, Cr, br) {
          try {
            await (0, DL.h)(Kr.reqLibsLoadedPromise, WL, "Required libraries timed out")
          } catch (kr) {
            const rr = kr instanceof DL.d ? `Required libraries still loading after ${WL/1e3} s: ${(0,Kr.requiredLibsPending)().join(", ")}` : kr.toString();
            return vr.b.errorWithCode(rr, ar.n.LOAD_REQUIRED_LIBS, {
              error: kr,
              severity: "medium"
            })
          }
          return Zr.l.qN("matchmakeAndPlayStepCompleted", {
            step: ar.n.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), br.mark("phase_libs"), (0, Kr.matchmakeAndPlayMaybeUnloaded)(rr, Lr, tr, pr, sr, Cr, br)
        }(rr, Lr, tr, Sr, br, Cr, pr), yr = Nr.isError() ? Nr.asError() : null;
        if (br.aborted) return yr && (0, eL.c)(Nr), kr.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== yr && void 0 !== yr && yr.debugResult.Dr) return console.log("Join cancelled:", yr.message), null;
        if (yr) return Nr;
        const {
          gameNameWithVariation: qr,
          lobbyName: Br
        } = Nr.getValue();
        return JL(), (0, cL.U)().setGameViewShown(!0), Sr.recordJoin(qr, Br), (0, Tr.h)(qr), (0, jr.I)(), Nr
      }
      return Cr && (0, sr.o)("updateRejoin"), (0, ZL.l)((async sr => {
        pr.mark("phase_prepared");
        try {
          var Kr;
          let pr = rr,
            kr = await br(pr, Lr, tr, sr);
          for (let rr = 0; Cr && rr < jL.m; rr++) {
            if (oL(kr)) {
              if ("string" !== typeof pr || !(0, Jr.J)(pr)) break;
              rr = jL.m - 1, (0, gL.j)(sr)
            }
            if (!PL(kr) || !await (0, jL.H)((0, jL.q)(rr), sr)) break;
            pr = (0, jL.t)(pr, rr + 1, "string" === typeof pr && (0, Jr.J)(pr)), kr = await br(pr, Lr, tr, sr)
          }
          return null !== (Kr = kr) && void 0 !== Kr && Kr.isError() && (0, eL.c)(kr), kr
        } catch (Sr) {
          if ((0, aL.reportClientError)("matchmake_failed", Sr, "unexpected"), kr.gameBridge.send("leaveGame", {
              reloadPath: sr.aborted ? null : "/"
            }), sr.aborted) return null;
          throw Sr
        }
      }), (async rr => {
        var tr;
        if (Cr) return;
        const pr = (0, jr.A)();
        null !== pr && (await pr, rr.aborted) || (null !== (tr = ir.b[Lr]) && void 0 !== tr && tr.playAdBeforeMatchmaking ? (Mr.h.skipPlayWait(), await new Promise((rr => {
          (0, jr.Y)((() => {
            rr(!0)
          }), "video_start")
        }))) : (0, jr.Y)((() => {}), "video_start"))
      }))
    }

    function AL() {
      const {
        t: rr
      } = (0, Nr.z)(), Lr = (0, Sr.useNavigatePreserveSearch)(), tr = (0, pr.p)(), Yr = (0, pr.x)(), nr = (0, Cr.useRef)({
        t: rr,
        navigate: Lr
      });
      nr.current = {
        t: rr,
        navigate: Lr
      };
      const Tr = (0, Cr.useRef)("");
      Tr.current = tr.pathname + tr.search;
      const {
        gameState: Wr,
        clientEscMenuOptions: Pr
      } = (0, sr.q)(["gameState", "clientEscMenuOptions"]), or = (0, Cr.useRef)(null), Or = (0, Cr.useRef)(!1), Ar = (0, Cr.useRef)(!1), [dr, Ir] = (0, Cr.useState)(0);
      var mr;
      (0, br.d)(cL.b, (() => {
        Ar.current = !0, Ir((rr => rr + 1))
      })), (0, Cr.useEffect)((() => () => {
        Zr.l.qN("leftPlayPage")
      }), []), (0, ZL.m)(), (0, ZL.n)(), mr = fL.E, (0, Cr.useEffect)((() => {
        if (!mr) return;
        let rr = !0;
        return (0, Xr.loadWasmPlay)().then((Lr => {
          rr && tL(Lr)
        })).catch((() => {})), () => {
          var Lr;
          rr = !1, rL.wanted = !1, null === (Lr = LL) || void 0 === Lr || Lr.setGamePackConfirm(null), LL = null
        }
      }), [mr]), (0, Cr.useEffect)((() => {
        var rr, Lr, pr;
        (0, Kr.needGameClientNow)();
        const Cr = Ar.current;
        Ar.current = !1;
        const {
          t: br,
          navigate: Nr
        } = nr.current, gr = (0, NL.b)(Yr, tr.search);
        if (Yr.lobbyName && !new URLSearchParams(tr.search).has("lobby")) return void Nr(TL(gr.gameNameWithVariation, gr.lobbyName), {
          replace: !0
        });
        let cr = Promise.resolve({
          shouldMatchmake: !0
        });
        const Wr = new AbortController;
        if ("/play/discord-custom-lobby" === tr.pathname) {
          const rr = sr.d.get("discordContext");
          if (!rr) return void Nr("/");
          cr = Br.c.setupDiscordLobby(rr, "classic").then((() => ({
            shouldMatchmake: !0,
            discordContext: rr
          }))).catch((Lr => (console.error("Failed to setup discord lobby", Lr), {
            shouldMatchmake: !1,
            discordContext: rr
          })))
        } else if (!gr.gameNameWithVariation || !(0, Jr.I)(gr.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${gr.gameNameWithVariation}`), void Nr(-1);
        const Pr = or.current;
        if (!Cr && null !== Pr && gr.gameNameWithVariation === Pr.gameNameWithVariation && gr.lobbyName === Pr.lobbyName) return;
        if (kr.gameBridge.latest("connectedGame").replay) return void(0, ZL.i)(null);
        if ("releaseCountdown" === (null === (rr = (0, Er.h)(gr.gameNameWithVariation)) || void 0 === rr ? void 0 : rr.type)) return console.error(`Game hasn't been released yet: ${gr.gameNameWithVariation}`), void Nr(-1);
        const dr = Or.current;
        Or.current = !1, (0, jr.D)(), sr.d.set({
          gameState: "loadingScreen"
        });
        const Ir = function() {
            rL.wanted = !1;
            const rr = {
              wanted: !0
            };
            return rL = rr, () => rr.wanted
          }(),
          mr = new BL.b,
          Gr = gr.gameNameWithVariation,
          Qr = void 0 !== Gr && (0, Dr.g)(Gr);
        let Vr = Promise.resolve();
        if (Gr && (fL.E || Qr)) {
          const rr = (fL.E ? Promise.all([(0, Xr.loadWasmPlay)(), er.userContextManager.getCurrentUserContext()]).then((rr => {
            let [Lr, tr] = rr;
            if (mr.mark("phase_pack_begin"), Ir()) return tL(Lr), Lr.packForGame(Gr, tr, Ir)
          })) : RL(Gr, Wr.signal)).catch((rr => {
            console.error("Failed to check for custom texture pack", rr)
          })).then((() => {
            mr.mark("phase_pack")
          }));
          Vr = rr;
          const Lr = fL.E && !Qr ? (0, Xr.loadWasmPlay)().catch((() => {})) : rr,
            tr = cr;
          cr = Lr.then((() => tr))
        }
        fL.E && (0, uL.e)(Vr);
        const zr = {
          wasm: fL.E,
          game: gr.gameNameWithVariation,
          custom: Qr,
          lobbyName: null !== (Lr = gr.lobbyName) && void 0 !== Lr ? Lr : null,
          direct: null !== gr.directJoinVmUrl && void 0 !== gr.directJoinVmUrl,
          discord: "/play/discord-custom-lobby" === tr.pathname,
          adBeforeMatchmaking: void 0 !== Gr && !0 === (null === (pr = ir.b[Gr]) || void 0 === pr ? void 0 : pr.playAdBeforeMatchmaking),
          afterAnother: null !== or.current || (0, ZL.d)()
        };
        (0, vL.n)(null), (0, wL.e)();
        const Ur = !(LL = zr).wasm || void 0 === LL.game || LL.custom || LL.direct || LL.discord || LL.adBeforeMatchmaking || LL.afterAnother ? null : () => {
          (0, qL.i)(function() {
            var rr;
            return null !== (rr = Mr.h.playInputAt()) && void 0 !== rr ? rr : performance.now()
          }()),
          function(rr, Lr, tr, pr) {
            const sr = (0, vL.k)();
            Kr.matchmakingLibrariesPromise.then((rr => {
              var tr;
              null === (tr = rr.loadGameAheadOfCode) || void 0 === tr || tr.call(rr, Lr, pr)
            })).catch((() => {})), (0, vL.n)({
              key: (0, vL.g)(rr, Lr),
              settled: Promise.all([Kr.matchmakingLibrariesPromise, er.userContextManager.getCurrentUserContext()]).then((pr => {
                let [Kr, Cr] = pr;
                if ((0, vL.k)() !== sr) throw new xL;
                if (void 0 === Kr.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return tr.mark("phase_ahead_sent"), Kr.matchmakeForAhead(rr, Lr, Cr).then((rr => (tr.mark("phase_ahead_answered", rr.at), rr)))
              })).catch((rr => ({
                result: rr instanceof xL ? vr.b.errorWithCode(rr.message, ar.n.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  Dr: !0
                }) : vr.b.errorWithCode(String(rr), ar.n.REQUEST_TO_MATCHMAKING, {
                  error: rr,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(zr.lobbyName, zr.game, mr, bL)
        };
        var LL;
        const pL = null !== or.current;
        or.current = null, (0, ZL.i)(null);
        const sL = () => {
          dr ? (0, Sr.navigateToHomePage)() : (Or.current = pL, Nr(-1))
        };
        let KL = !1;
        const CL = tr.pathname + tr.search,
          bL = () => !KL && Tr.current === CL;
        return (0, vL.d)(cr, Ur, (rr => {
          let {
            shouldMatchmake: Lr,
            discordContext: tr
          } = rr;
          bL() && (mr.mark("phase_gate"), Lr ? OL(null !== tr && void 0 !== tr ? tr : gr.lobbyName, tr ? "classic" : gr.gameNameWithVariation, gr.directJoinVmUrl, mr).then((rr => {
            if (null !== rr && bL())
              if (rr.isError()) {
                var Lr, tr;
                const pr = rr.asError(),
                  Kr = null !== (Lr = pr.debugResult.severity) && void 0 !== Lr ? Lr : "high";
                if (Zr.l.qN("joinFailed", {
                    step: null !== (tr = pr.code) && void 0 !== tr ? tr : null,
                    severity: Kr
                  }), (0, lL.b)(pr.debugResult.error)) return void lL.c.reload();
                if (pr.code === ar.n.SHADER_PACK) return void(0, yL.e)(pr.message, Nr);
                const Cr = sr.d.get("gameEntrySource"),
                  Sr = (0, Fr.k)(),
                  Br = pr.code === ar.n.INITIALISE_WEBGL ? (0, fr.b)() : null,
                  {
                    error: er
                  } = pr.debugResult;
                let vr;
                if ((0, qr.b)(br, pr)) vr = Promise.resolve(!1);
                else if (null !== Br) vr = (0, fr.l)(Br);
                else if (er instanceof Hr.o) vr = (0, ur.i)(er);
                else {
                  let rr;
                  switch (Kr) {
                    case "low":
                      rr = "face-diagonal-mouth";
                      break;
                    case "medium":
                      rr = "face-worried";
                      break;
                    case "high":
                      rr = "face-dizzy"
                  }
                  const Lr = er instanceof DL.d;
                  let tr = (0, yr.e)(pr.message);
                  Lr ? tr = br("general:gameFilesStalled") : pr.debugResult.gameServerUnreachable && (tr = br((0, xr.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable"));
                  vr = Rr.NotificationProvider.showPromptPopup({
                    icon: rr,
                    title: ar.J[pr.code],
                    subtitle: (0, hr.jsxs)(hr.Fragment, {
                      children: [tr, er instanceof Error && !Lr && (0, hr.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, hr.jsx)(lr.c, {
                          errorString: er.stack
                        })
                      })]
                    }),
                    confirmText: br("general:tryAgain"),
                    cancelText: br("general:cancel")
                  }).getResult().then((rr => !0 === rr))
                }
                vr.then((rr => {
                  if (rr) {
                    (0, sr.o)(Cr);
                    const rr = TL(gr.gameNameWithVariation, gr.lobbyName, Sr);
                    "low" === Kr ? Nr(rr) : (0, wr.reloadBloxd)(rr)
                  }
                })), kr.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), sL()
              } else {
                const {
                  gameNameWithVariation: Lr,
                  lobbyName: tr
                } = rr.getValue();
                or.current = {
                  gameNameWithVariation: Lr,
                  lobbyName: tr
                };
                const pr = TL(Lr, tr);
                Nr(pr, {
                  replace: !0
                })
              }
          })).catch((rr => {
            if (!bL()) return;
            Zr.l.qN("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Lr = (0, Fr.k)();
            Rr.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, hr.jsxs)(hr.Fragment, {
                children: [br("homePage:pleaseCopyError"), (0, hr.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, hr.jsx)(lr.c, {
                    errorString: rr.stack
                  })
                })]
              }),
              confirmText: br("general:tryAgain"),
              cancelText: br("general:cancel")
            }).getResult().then((rr => {
              !0 === rr && (0, wr.reloadBloxd)(TL(gr.gameNameWithVariation, gr.lobbyName, Lr))
            })), sL()
          })) : Nr(-1))
        }), bL), () => {
          KL = !0, Wr.abort()
        }
      }), [Yr, tr.search, tr.pathname, dr]), (0, Cr.useEffect)((() => {
        const rr = "inGame" === Wr && (0, cr.f)();
        Pr.disableFullscreen && (0, gr.e)() ? (0, gr.i)() : Pr.disableFullscreen || !(0, gr.h)() || rr || (0, gr.n)({
          automatic: !0
        })
      }), [Wr, Pr]), (0, Cr.useEffect)((() => {
        "inGame" === Wr && JL()
      }), [Wr, Pr]), (0, Cr.useEffect)((() => {
        if ("inGame" !== Wr) return;
        const rr = (0, HL.J)(JL),
          Lr = ((0, HL.z)() && nL(), (0, HL.J)((rr => {
            rr && nL()
          })));
        return () => {
          rr(), Lr()
        }
      }), [Wr]), (0, Cr.useEffect)((() => {
        "inGame" !== Wr && sr.d.set({
          openInGameMenuName: null
        })
      }), [Wr]);
      const Gr = function(rr) {
        const Lr = (0, sr.k)(rr),
          [tr, pr] = (0, Cr.useState)(0),
          [Kr, kr] = (0, Cr.useState)(!1);
        (0, br.d)("gameJoined", (() => {
          (0, sr.k)(sr.d.get("gameState")) && (pr((rr => rr + 1)), kr(!0))
        })), (0, Cr.useEffect)((() => {
          Lr || kr(!1)
        }), [Lr]);
        const Sr = "inGame" === rr;
        return {
          mounted: Sr || Lr && Kr,
          shown: Sr,
          key: tr
        }
      }(Wr);
      return (0, hr.jsx)(hr.Fragment, {
        children: Gr.mounted && (0, hr.jsx)(Kr.InGameUi, {
          shown: Gr.shown
        }, Gr.key)
      })
    }
  },
  6247: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr,
      f: () => Kr
    });
    var pr = tr(1330),
      sr = tr(1716);
    async function Kr(rr, Lr) {
      try {
        return await sr.c.getGame(rr, Lr, !0)
      } catch (tr) {
        if ((0, sr.d)(tr)) throw tr;
        return console.error("Failed to get game, asking again", tr), await sr.c.getGame(rr, Lr, !0)
      }
    }
    async function Cr(rr) {
      const Lr = await fetch(`${pr.clientSideServerUrls.s3Url}/${rr}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Lr.status || 403 === Lr.status) return null;
      if (!Lr.ok) throw new Error(`Failed to download the texture pack (${Lr.status})`);
      return await Lr.json()
    }
  },
  10353: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => er,
      d: () => Zr
    });
    var pr = tr(160),
      sr = tr(192),
      Kr = tr(1190),
      Cr = tr(1201),
      br = tr(1362),
      kr = tr(2237),
      Sr = tr(3525),
      Rr = tr(1716),
      Nr = tr(1583),
      yr = tr(1244),
      qr = tr(10360),
      Br = tr(1735),
      ar = tr(1762);

    function er(rr, Lr) {
      const tr = !0 === Lr.debugResult.gameRefused,
        Kr = tr || Lr.code === pr.n.REQUEST_TO_MATCHMAKING ? (0, qr.h)(Lr.message) : null;
      if (null !== Kr) return jr(rr, rr((0, qr.n)(Kr)), rr(qr.k[Kr])), !0;
      if (tr) return async function(rr) {
        const {
          gameNameWithVariation: Lr,
          lobbyName: tr,
          shownLobbyName: pr
        } = kr.gameBridge.latest("connectedGame"), sr = "classic" === Lr && (0, br.E)(tr) ? pr : await (0, Sr.e)(rr, Lr, tr);
        return "" !== sr ? rr("general:cantJoinGame", {
          game: sr
        }) : rr("general:cantJoinThisGame")
      }(rr).then((tr => {
        jr(rr, tr, Lr.message)
      })), !0;
      const {
        joinFailure: Cr
      } = Lr.debugResult, Rr = "refused" === (null === Cr || void 0 === Cr ? void 0 : Cr.at) ? Cr.code : null;
      return Rr === sr.e.schematicNotPublished.code ? (async function(rr, Lr) {
        const tr = vr(),
          pr = await xr(tr);
        if (null === pr || pr.gamePublished) return void jr(rr, rr("general:cantJoinThisGame"), Lr);
        await wr(rr, "rocket-launch", rr("studio:gameNotPublishedTitle", {
          game: pr.name
        }), rr("studio:publishInStudio"), tr)
      }(rr, Lr.message), !0) : (Rr === sr.e.schematicBanned.code || Rr === sr.e.customGameTakenDown.code) && (xr(vr()).then((Lr => {
        Zr(rr, Lr)
      })), !0)
    }

    function Zr(rr, Lr) {
      !0 !== (null === Lr || void 0 === Lr ? void 0 : Lr.takenDown) ? jr(rr, rr("general:cantJoinThisGame"), sr.e.customGameTakenDown.text) : wr(rr, "lock", rr("studio:gameTakenDownTitle", {
        game: Lr.name
      }), rr("studio:viewInStudio"), Lr.schematicId)
    }

    function vr() {
      return (0, Kr.m)(kr.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function wr(rr, Lr, tr, pr, sr) {
      !0 === await Nr.NotificationProvider.showPromptPopup({
        icon: Lr,
        title: tr,
        confirmText: pr,
        cancelText: rr("general:cancel")
      }).getResult() && (0, Br.navigatePreserveSearch)((0, ar.t)((0, Cr.b)(sr), "manage"))
    }
    async function xr(rr) {
      try {
        return await Rr.c.getGame(await yr.userContextManager.getCurrentUserContext(), rr, !0)
      } catch (Lr) {
        return (0, Rr.d)(Lr) || console.error(`Failed to get game ${rr}`, Lr), null
      }
    }

    function jr(rr, Lr, tr) {
      Nr.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Lr,
        subtitle: tr,
        confirmText: rr("general:ok"),
        cancelText: ""
      })
    }
  },
  10381: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Cr
    });
    var pr = tr(1534),
      sr = tr(1362),
      Kr = tr(674);

    function Cr(rr) {
      return rr = function(rr, Lr) {
        var tr;
        const pr = new URLSearchParams(Lr),
          sr = pr.get("lobby"),
          Kr = pr.get("vm"),
          Cr = null !== (tr = sr) && void 0 !== tr ? tr : rr.lobbyName,
          br = null !== Kr && void 0 !== Kr ? Kr : rr.directJoinVmUrl;
        if (Cr === rr.lobbyName && br === rr.directJoinVmUrl) return rr;
        return {
          ...rr,
          lobbyName: Cr,
          directJoinVmUrl: br
        }
      }(rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), rr = function(rr) {
        if ((0, Kr.R)(rr.directJoinVmUrl)) return rr;
        const Lr = (0, sr.W)(rr.directJoinVmUrl);
        null === Lr && (rr.directJoinVmUrl = void 0);
        return rr
      }(rr = function(rr) {
        if ((0, Kr.R)(rr.gameNameWithVariation)) return rr;
        return rr.gameNameWithVariation = (0, pr.i)(rr.gameNameWithVariation), rr
      }(rr))
    }
  },
  10378: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => sr,
      c: () => Cr
    });
    var pr = tr(183);
    class sr {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(rr) || this.marks.set(rr, Lr)
      }
      marked() {
        return pr.L.flatMap((rr => {
          var Lr;
          const tr = null !== (Lr = this.marks.get(rr)) && void 0 !== Lr ? Lr : Kr.marks.get(rr);
          return void 0 === tr ? [] : [
            [rr, tr]
          ]
        }))
      }
    }
    const Kr = new sr;

    function Cr(rr) {
      Kr.mark(rr)
    }
  },
  10366: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => ar,
      g: () => Br,
      k: () => qr,
      l: () => yr
    });
    const pr = {
      reason: "matchNotKept"
    };
    const sr = "replays/m/",
      Kr = "A-Za-z0-9_",
      Cr = new RegExp(`^${sr.replace(/\//g,"\\/")}\\d{8}\\/[${Kr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var br = tr(160),
      kr = tr(1716),
      Sr = tr(120),
      Rr = tr(1244),
      Nr = tr(10371);

    function yr() {
      const rr = Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM);
      return null === rr ? null : (Sr.currentUrl.removeSearchParam(Sr.MATCH_REPLAY_PARAM), function(rr) {
        return "string" === typeof rr && Cr.test(rr)
      }(rr) ? rr : null)
    }

    function qr() {
      return Sr.currentUrl.getSearchParam(Sr.MATCH_REPLAY_PARAM)
    }

    function Br(rr) {
      let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qr();
      if (null === Lr) return rr;
      const tr = new URL(rr, window.location.origin);
      return tr.searchParams.set(Sr.MATCH_REPLAY_PARAM, Lr), tr.pathname + tr.search + tr.hash
    }
    async function ar(rr) {
      (0, Nr.h)(Nr.d.matchDownloading);
      try {
        return {
          bytes: await kr.c.getMatchReplay(await Rr.userContextManager.getCurrentUserContext(), rr),
          source: {
            fileName: rr.slice(rr.lastIndexOf("/") + 1)
          }
        }
      } catch (tr) {
        const rr = tr instanceof br.d && 435 === tr.httpCode && ("object" === typeof(Lr = tr.responseBody) && null !== Lr && Lr.reason === pr.reason) ? Nr.d.matchNotKept : Nr.d.matchDownloadFailed;
        throw new Error(rr.text, {
          cause: tr
        })
      } finally {
        (0, Nr.g)(Nr.d.matchDownloading)
      }
      var Lr
    }
  },
  10371: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Cr,
      g: () => Sr,
      h: () => Rr,
      k: () => kr
    });
    var pr = tr(33);
    const sr = 1500,
      Kr = 1e3,
      Cr = {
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
      br = new Set(Object.values(Cr).filter((rr => "Error" === rr.type)).map((rr => rr.text)));

    function kr(rr) {
      return rr instanceof Error && br.has(rr.message) ? rr.message : void 0
    }

    function Sr(rr) {
      pr.l.qN("hideBottomMessage", rr.text)
    }

    function Rr(rr) {
      var Lr;
      const tr = null !== (Lr = rr.timeoutMs) && void 0 !== Lr ? Lr : "Error" === rr.type ? sr : Kr;
      pr.l.qN("showBottomMessage", {
        message: rr.text,
        timeoutLength: tr,
        type: rr.type
      })
    }
  },
  10402: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr,
      e: () => sr
    });
    let pr = Promise.resolve();

    function sr(rr) {
      pr = rr
    }

    function Kr() {
      return pr
    }
  },
  10393: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => Sr,
      g: () => Kr,
      k: () => br,
      n: () => Cr,
      o: () => kr
    });
    let pr = null,
      sr = 0;

    function Kr(rr, Lr) {
      return `${Lr}\n${null!==rr&&void 0!==rr?rr:""}`
    }

    function Cr(rr) {
      null === rr && sr++, pr = rr
    }

    function br() {
      return sr
    }

    function kr(rr) {
      const Lr = pr;
      return pr = null, null !== Lr && Lr.key === rr ? Lr.settled : null
    }

    function Sr(rr, Lr, tr, pr) {
      let sr = !1;
      const Kr = () => {
        null !== Lr && !sr && pr() && (sr = !0, Lr())
      };
      null !== Lr && setTimeout(Kr, 0), rr.then((rr => {
        Kr(), tr(rr)
      }))
    }
  },
  10376: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      importClientLoad: () => Nr,
      loadWasmPlay: () => Br,
      loadWasmPlayAhead: () => ar,
      loadWasmPreviews: () => er
    });
    var pr = tr(4712),
      sr = tr(3247),
      Kr = tr(2520),
      Cr = tr(5829),
      br = tr(5098),
      kr = tr(5850),
      Sr = tr(10378);
    let Rr = null;

    function Nr() {
      return Promise.all([tr.e(95), tr.e(112), tr.e(138), tr.e(257), tr.e(160), tr.e(159), tr.e(262), tr.e(75)]).then((() => tr(43440)))
    }

    function yr() {
      return Promise.all([tr.e(92), tr.e(95), tr.e(112), tr.e(138), tr.e(257), tr.e(160), tr.e(159), tr.e(235), tr.e(187), tr.e(259), tr.e(110), tr.e(246), tr.e(262), tr.e(80)]).then((() => tr(43469)))
    }

    function qr() {
      Promise.all([tr.e(89), tr.e(93), tr.e(90), tr.e(91), tr.e(92), tr.e(112), tr.e(109), tr.e(320), tr.e(222), tr.e(293), tr.e(260), tr.e(246), tr.e(58)]).then((() => tr(43611))).catch((() => {}))
    }

    function Br() {
      return Cr.d.cancelDownloadForJoin(), (0, br.c)(), (0, sr.f)(), (0, kr.f)(), (0, Kr.g)(), qr(), Nr().then((rr => {
        let {
          startJoinLoad: Lr
        } = rr;
        Lr()
      }), (() => {})), Rr ??= yr().then((rr => ((0, Sr.c)("phase_chunk"), rr.startWasmPlay(), (0, Sr.c)("phase_start"), rr.followPageUiPack((rr => {
        pr.c.showGamePack(rr)
      })), rr)), (rr => {
        throw Rr = null, rr
      })), Rr
    }

    function ar() {
      return qr(), tr.e(131).then((() => tr(43646))).catch((() => {})), yr().then((() => {
        (0, Sr.c)("phase_chunk")
      }))
    }

    function er() {
      return yr().then((rr => {
        rr.startWasmPreviews(), rr.prefetchWasmPreviews()
      }))
    }
  },
  10387: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Sr,
      c: () => Rr
    });
    var pr = tr(160),
      sr = tr(2039),
      Kr = tr(4799),
      Cr = tr(5340),
      br = tr(1987);
    const kr = new WeakSet;

    function Sr(rr) {
      return !0 !== rr.Dr && !(0, br.b)(rr.error)
    }

    function Rr(rr) {
      const Lr = rr.asError(),
        {
          debugResult: tr
        } = Lr;
      if (kr.has(tr) || !Sr(tr)) return;
      kr.add(tr), console.log("Failed to join lobby:", Lr.message);
      const br = "timedOut" === tr.gameServerUnreachable;
      (0, sr.reportClientError)("matchmake_failed", Lr.message, br ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : pr.n[Lr.code]);
      const {
        error: Rr
      } = tr;
      if (Rr instanceof Kr.o && "default" !== Rr.packSource) {
        const rr = (0, Cr.f)("js", "game" === Rr.packSource ? "game" : "page", (0, Cr.j)(Rr));
        (0, sr.reportClientError)("texture_pack", Rr, rr)
      }
    }
  },
  10360: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => Cr,
      h: () => br,
      k: () => Sr,
      n: () => kr
    });
    var pr = tr(192),
      sr = tr(5780);

    function Kr(rr) {
      return Cr(rr) === pr.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Cr(rr) {
      return "object" === typeof rr && null !== rr ? rr.code : void 0
    }

    function br(rr) {
      var Lr;
      return null !== (Lr = Object.keys(sr.d).find((Lr => sr.d[Lr] === rr))) && void 0 !== Lr ? Lr : null
    }

    function kr(rr) {
      return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Sr = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  10351: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Sr,
      e: () => kr
    });
    var pr = tr(388);

    function sr(rr) {
      if (!rr.startsWith("{")) return rr;
      let Lr;
      try {
        Lr = JSON.parse(rr)
      } catch {
        return rr
      }
      return function(rr) {
        if (null === (0, pr.df)(rr)) return !1;
        const {
          params: Lr
        } = rr;
        return void 0 === Lr || "object" === typeof Lr && null !== Lr && Object.values(Lr).every((rr => "string" === typeof rr))
      }(Lr) ? Lr : rr
    }
    var Kr = tr(1317),
      Cr = tr(1389);

    function br(rr) {
      return (0, Kr.v)(Cr.d.get().getCurrentLanguageCode(), rr.translationKey, rr.params)
    }

    function kr(rr) {
      const Lr = sr(rr);
      return "string" === typeof Lr ? Lr : br(Lr)
    }

    function Sr(rr) {
      const Lr = sr(rr);
      return "string" === typeof Lr ? Lr : br({
        translationKey: "moderation:kicked",
        params: {
          reason: br(Lr)
        }
      })
    }
  },
  10400: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => yr,
      f: () => kr,
      i: () => Sr,
      j: () => Nr,
      l: () => qr
    });
    var pr = tr(160),
      sr = tr(1387),
      Kr = tr(2094);
    const Cr = 5e3;

    function br(rr) {
      return rr.code !== pr.n.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.Dr ? null : void 0 !== rr.debugResult.error ? (0, Kr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === pr.o ? "noServer" : null
    }

    function kr(rr, Lr) {
      return sr.b.errorWithCode(rr, pr.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Lr && Number.isFinite(Lr) ? {
          retryAfterMs: Lr
        } : {}
      })
    }

    function Sr(rr) {
      return sr.b.errorWithCode(String(rr), pr.n.REQUEST_TO_MATCHMAKING, {
        error: rr,
        severity: "medium"
      })
    }
    const Rr = new WeakSet;

    function Nr(rr) {
      Rr.add(rr)
    }
    class yr {
      constructor(rr, Lr) {
        this.joinSignal = rr, this.onWaiting = Lr, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Rr.has(rr) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const tr = function(rr, Lr) {
            let tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const pr = Math.min(Math.max(rr * 2 ** Lr, 2e3), 15e3);
            return Math.round(pr * (.75 + .5 * tr()))
          }(rr, null === Lr ? this.restartWaits : this.transientWaits),
          pr = performance.now();
        let sr;
        return null === Lr ? (this.deadline ??= pr + 18e4, sr = this.deadline) : (this.transientDeadline ??= Lr + 6e4, sr = this.transientDeadline), pr + tr > sr ? "over" : (null === Lr ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(rr, Lr) {
            if (Lr.aborted) return Promise.resolve(!1);
            return new Promise((tr => {
              const pr = () => {
                  clearTimeout(sr), tr(!1)
                },
                sr = setTimeout((() => {
                  Lr.removeEventListener("abort", pr), tr(!0)
                }), rr);
              Lr.addEventListener("abort", pr, {
                once: !0
              })
            }))
          }(tr, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function qr(rr, Lr, tr) {
      let pr = rr,
        Kr = !1;
      for (;;) {
        var kr;
        if (!pr.result.isError()) return tr.placed(), pr;
        const rr = pr.result.asError(),
          {
            retryAfterMs: Sr,
            ...Rr
          } = rr.debugResult,
          Nr = void 0 === Sr ? br(rr) : null;
        if (void 0 === Sr && null === Nr) return pr;
        const yr = await tr.waitToAskAgain(null !== Sr && void 0 !== Sr ? Sr : Cr, null === Nr ? null : null !== (kr = pr.askedAt) && void 0 !== kr ? kr : pr.at);
        if ("left" === yr) return null;
        if ("over" === yr) {
          if (null !== Nr && !Kr) return pr;
          return {
            result: sr.b.errorWithCode(rr.message, rr.code, {
              ...Rr,
              serverWaitEnded: !0
            }),
            at: pr.at,
            askedAt: pr.askedAt
          }
        }
        Kr ||= null !== Nr, pr = await Lr("unreachable" === Nr)
      }
    }
  },
  6316: (rr, Lr, tr) => {
    function pr(rr, Lr) {
      return Cr(rr, Lr)
    }

    function sr(rr, Lr) {
      return Cr(Kr(rr), Kr(Lr))
    }

    function Kr(rr) {
      var Lr, tr, pr, sr, Kr;
      return {
        textureOverrides: null !== (Lr = rr.textureOverrides) && void 0 !== Lr ? Lr : {},
        modelOverrides: null !== (tr = rr.modelOverrides) && void 0 !== tr ? tr : {},
        skyBoxes: null !== (pr = rr.skyBoxes) && void 0 !== pr ? pr : {},
        customCss: null !== (sr = rr.customCss) && void 0 !== sr ? sr : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Kr = rr.animations) && void 0 !== Kr ? Kr : {}
      }
    }

    function Cr(rr, Lr) {
      if (rr === Lr) return !0;
      if ("object" !== typeof rr || "object" !== typeof Lr || null === rr || null === Lr || Array.isArray(rr) !== Array.isArray(Lr)) return !1;
      const tr = rr,
        pr = Lr,
        sr = Object.keys(tr);
      return sr.length === Object.keys(pr).length && sr.every((rr => Object.prototype.hasOwnProperty.call(pr, rr) && Cr(tr[rr], pr[rr])))
    }
    tr.d(Lr, {
      b: () => sr,
      c: () => pr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);