export const id = 138;
export const ids = [138, 197];
export const modules = {
  11296: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => EQ
    });
    var le = je(1863),
      Me = je(20),
      ae = je(6351),
      Re = je(69),
      ne = je(1765);
    var Ye = je(2379),
      re = je(1850),
      oe = je(1638),
      Ke = je(1412),
      ie = je(11301),
      Ae = je(11305),
      we = je(11311),
      fe = je(6225),
      Ne = je(713),
      Pe = je(1336),
      me = je(1403),
      pe = je(28),
      ce = je(1465),
      ve = je(2119),
      Se = je(117),
      he = je(799),
      Ge = je(2647),
      Fe = je(1616),
      ge = je(1752),
      te = je(5584),
      Be = je(6144),
      ze = je(5893),
      Le = je(5823),
      Te = je(5386),
      Ue = je(3828),
      qe = je(136),
      Je = je(11320),
      We = je(145),
      Ce = je(436),
      ye = je(746),
      Ie = je(5843),
      He = je(430),
      se = je(5436),
      be = je(2740),
      de = je(5312),
      ke = je(1645),
      Oe = je(1782),
      Xe = je(7041),
      xe = je(1837),
      Ee = je(11330),
      Ve = je(5211),
      ue = je(1515);

    function Ze() {
      (0, Re.useEffect)((() => {
        Ve.e.skipPlayWait()
      }), [])
    }

    function De(ee) {
      let {
        onApply: Qe,
        onSkip: je
      } = ee;
      const {
        t: le
      } = (0, Ke.F)();
      return Ze(), (0, ue.jsx)(ke.i, {
        icon: "download",
        title: "customTexturePack:downloadTitle",
        subtitle: (0, ue.jsxs)("div", {
          className: "CustomTexturePackDownloaderSubtitleText",
          children: [le("customTexturePack:downloadPrompt"), (0, ue.jsx)("div", {
            className: "CustomTexturePackDownloaderWarningText",
            children: le("customTexturePack:authorWarning")
          }), (0, ue.jsx)("div", {
            className: "CustomTexturePackDownloaderSecondaryText",
            children: le("customTexturePack:existingPackSaved")
          })]
        }),
        confirm: {
          text: "general:apply",
          onClick: Qe
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: je
        }
      })
    }

    function eQ(ee) {
      let {
        onRetry: Qe,
        onSkip: je
      } = ee;
      return Ze(), (0, ue.jsx)(ke.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: "customTexturePack:checkFailed",
        confirm: {
          text: "general:tryAgain",
          onClick: Qe
        },
        cancel: {
          text: "customTexturePack:skip",
          onClick: je
        }
      })
    }
    async function QQ(ee, Qe) {
      let je = !1;
      const le = oe.NotificationProvider.showCustomPopup({
          body: Qe => ee((() => {
            je = !0, Qe()
          }), Qe),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Me = () => {
          le.tearDownNotification()
        };
      return null === Qe || void 0 === Qe || Qe.addEventListener("abort", Me, {
        once: !0
      }), await le.getResult(), null === Qe || void 0 === Qe || Qe.removeEventListener("abort", Me), je && !(null !== Qe && void 0 !== Qe && Qe.aborted)
    }

    function jQ(ee) {
      return QQ(((ee, Qe) => (0, ue.jsx)(eQ, {
        onRetry: ee,
        onSkip: Qe
      })), ee)
    }

    function lQ() {
      return QQ(((ee, Qe) => (0, ue.jsx)(De, {
        onApply: ee,
        onSkip: Qe
      })))
    }
    lQ.failed = (ee, Qe) => (0, xe.d)(Qe) ? Promise.resolve(!1) : jQ();
    let MQ = {
      wanted: !1
    };
    let aQ = null;

    function RQ(ee) {
      ee.setGamePackConfirm(lQ), aQ = ee
    }
    var nQ = je(2703),
      YQ = je(42),
      rQ = je(5394),
      oQ = je(7104);
    const KQ = 1e4;
    async function iQ(ee, Qe) {
      const je = await (0, Xe.e)(Qe);
      if (je) return {
        pack: je,
        key: Qe
      };
      const le = await Pe.userContextManager.getCurrentUserContext(),
        Me = (await xe.b.getGame(le, ee, !0)).customTexturePackKey;
      if (!Me) return null;
      const ae = await (0, Xe.e)(Me);
      if (!ae) throw new Error("The texture pack could not be found");
      return {
        pack: ae,
        key: Me
      }
    }

    function AQ(ee) {
      let {
        schematicId: Qe,
        texturePackKey: je,
        fetched: le,
        onClose: Me
      } = ee;
      const [ae, ne] = (0, Re.useState)("prompt"), [Ye, re] = (0, Re.useState)(null), oe = (0, nQ.b)();

      function Ke() {
        Me()
      }
      return "prompt" === ae ? (0, ue.jsx)(De, {
        onApply: async function() {
          ne("downloading");
          try {
            const ee = null !== le && void 0 !== le ? le : await iQ(Qe, je);
            if (!oe.current) return;
            if (!ee) return void Me();
            if ((0, se.n)(ee.pack)) return void ne("refused");
            const ae = de.d.toJson(),
              Re = de.d.isUsingTemporaryTexturePack() ? "customGame" : "player";
            if (de.d.setFromJson(ee.pack, "customGame"), await de.d.saveTemporaryTexturePack(ee.key), oe.current) return void(0, ve.reloadBloxd)();
            de.d.setFromJson(ae, Re), await (0, rQ.n)(YQ.f)
          } catch (ee) {
            re(ee instanceof Error ? ee.message : String(ee)), ne("error")
          }
        },
        onSkip: Ke
      }) : "downloading" === ae ? (0, ue.jsx)(ke.i, {
        icon: "download",
        title: "customTexturePack:downloading",
        subtitle: (0, ue.jsx)("div", {
          className: "CustomTexturePackDownloaderLogoLoaderContainer",
          children: (0, ue.jsx)(Oe.d, {
            showFace: !0
          })
        })
      }) : "error" === ae ? (0, ue.jsx)(ke.i, {
        icon: "face-worried",
        title: "customTexturePack:errorTitle",
        subtitle: Ye,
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
      }) : "refused" === ae ? (0, ue.jsx)(ke.i, {
        icon: "face-worried",
        title: "customTexturePack:cantApplyTitle",
        subtitle: "customTexturePack:gamePackHasExternalUrls",
        confirm: {
          text: "general:continue",
          onClick: Ke
        }
      }) : null
    }
    async function wQ(ee, Qe) {
      await de.d.indexedDbValuesAreLoaded();
      const je = await Pe.userContextManager.getCurrentUserContext(),
        le = (0, ye.p)(ee);
      let Me;
      try {
        Me = await (0, Xe.i)(je, le)
      } catch (re) {
        return console.error("Failed to get game", re), void(null !== Qe && void 0 !== Qe && Qe.aborted || (0, xe.d)(re) || de.d.isUsingCustomGameTexturePack(le) || !await jQ(Qe) || await wQ(ee, Qe))
      }
      if (null !== Qe && void 0 !== Qe && Qe.aborted) return;
      const ae = Me.customTexturePackKey;
      if (!ae) return void(de.d.isUsingTemporaryTexturePack() && ((0, ve.reloadBloxd)(), await new Promise((() => {}))));
      if (de.d.isUsingTemporaryTexturePack() && de.d.getTemporaryTexturePackSource() === ae) return;
      let Re;
      if (!de.d.isUsingTemporaryTexturePack() && de.d.getId() === be.o.CUSTOM) {
        let ee, je;
        try {
          ee = await Promise.race([iQ(le, ae), new Promise((ee => {
            je = window.setTimeout(ee, KQ)
          }))])
        } catch (re) {
          console.error("Failed to fetch the game's texture pack to compare", re)
        } finally {
          window.clearTimeout(je)
        }
        if (null !== Qe && void 0 !== Qe && Qe.aborted || null === ee) return;
        if (void 0 !== ee && !(0, se.n)(ee.pack) && (0, oQ.b)(ee.pack, de.d.toJson())) return void de.d.noteOwnPackIsGamePack(ee.key);
        Re = ee
      }
      const ne = oe.NotificationProvider.showCustomPopup({
          body: ee => (0, ue.jsx)(AQ, {
            schematicId: le,
            texturePackKey: ae,
            fetched: Re,
            onClose: ee
          }),
          disableExitButton: !0,
          disablePressBackgroundToClose: !0
        }),
        Ye = () => {
          ne.tearDownNotification()
        };
      null === Qe || void 0 === Qe || Qe.addEventListener("abort", Ye, {
        once: !0
      }), await ne.getResult(), null === Qe || void 0 === Qe || Qe.removeEventListener("abort", Ye)
    }
    var fQ = je(4234),
      NQ = je(5835),
      PQ = je(5814),
      mQ = je(2206),
      pQ = je(11338),
      cQ = je(2174),
      vQ = je(11343),
      SQ = je(2716),
      hQ = je(11346),
      GQ = je(5627);
    class FQ extends Error {
      constructor() {
        super("A later join started before matchmaking ahead could")
      }
    }
    var gQ = je(6401),
      tQ = je(11355),
      BQ = je(1532),
      zQ = je(2114),
      LQ = je(1019),
      TQ = je(11360),
      UQ = je(1177),
      qQ = je(1834),
      JQ = je(1192),
      WQ = je(2938),
      CQ = je(918);

    function yQ() {
      !(0, CQ.m)("portrait_fov_v1") && (0, JQ.k)() && ((0, CQ.t)("portrait_fov_v1"), (0, WQ.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, qQ.flushClientAnalyticsEvents)())
    }
    var IQ = je(1162);

    function HQ(ee, Qe, je) {
      let le = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Je.i)();
      const Me = (0, Je.g)((0, qe.b)(ee, Qe), le);
      return void 0 === je ? Me : (0, qe.o)(Me, je)
    }

    function sQ() {
      const ee = Me.d.get("clientEscMenuOptions");
      Ye.gameBridge.send("setLookSensitivity", Me.d.get("isTouchScreen") ? (0, UQ.L)(ee) : ee.mouseSensitivity)
    }
    const bQ = 45e3;

    function dQ(ee) {
      return fe.c.setupDiscordLobby(ee, "classic").then((() => ({
        next: "matchmake",
        discordContext: ee
      }))).catch((ee => (console.error("Failed to setup discord lobby", ee), {
        next: "back"
      })))
    }

    function kQ(ee) {
      switch (ee.next) {
        case "joinWithContext":
          return dQ(ee.discordContext);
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

    function OQ(ee) {
      if (null === ee || void 0 === ee || !ee.isError()) return !1;
      const Qe = ee.asError();
      return Qe.code === Ne.p.REQUEST_TO_MATCHMAKING && !(0, zQ.e)(Qe.debugResult.error)
    }

    function XQ(ee) {
      return !0 === (null === ee || void 0 === ee ? void 0 : ee.isError()) && !0 === ee.asError().debugResult.serverWaitEnded
    }
    async function xQ(ee, Qe, je, le) {
      const Re = (0, gQ.F)(Qe);
      async function ne(ee, Qe, je, ne) {
        if (ne.aborted) return null;
        null === Me.d.get("gameEntrySource") && (0, Me.k)("directPlayUrl"), LQ.t && (0, Ee.loadWasmPlay)().catch((() => {})), Me.d.set({
          gameState: "findingLobby"
        }), pe.i.iK("loadingScreenState", "loadingPage:findingLobby");
        const re = await Pe.userContextManager.getCurrentUserContext();
        re.playerHasRank("admin") || Ye.gameBridge.send("setRequestedReview", null), Ye.gameBridge.send("setRequestedGame", {
          gameNameWithVariation: Qe,
          discordContext: ee instanceof Ce.d ? ee.getSerialisableParams() : null
        });
        const oe = Ve.e.playInputAt();
        (0, mQ.h)(null !== oe && void 0 !== oe ? oe : performance.now()), le.fromTap = null !== oe, le.mark("phase_join_started");
        const Ke = await async function(ee, Qe, je, le, Me, Re, ne) {
          try {
            await (0, IQ.i)(ae.reqLibsLoadedPromise, bQ, "Required libraries timed out")
          } catch (Ye) {
            const ee = Ye instanceof IQ.f ? `Required libraries still loading after ${bQ/1e3} s: ${(0,ae.requiredLibsPending)().join(", ")}` : Ye.toString();
            return ce.c.errorWithCode(ee, Ne.p.LOAD_REQUIRED_LIBS, {
              error: Ye,
              severity: "medium"
            })
          }
          return pe.i.iK("matchmakeAndPlayStepCompleted", {
            step: Ne.p.LOAD_REQUIRED_LIBS,
            totalSubSteps: 1
          }), ne.mark("phase_libs"), (0, ae.matchmakeAndPlayMaybeUnloaded)(ee, Qe, je, le, Me, Re, ne)
        }(ee, Qe, je, re, ne, Re, le), ie = Ke.isError() ? Ke.asError() : null;
        if (ne.aborted) return ie && (0, vQ.h)(Ke), Ye.gameBridge.send("leaveGame", {
          reloadPath: null
        }), null;
        if (null !== ie && void 0 !== ie && ie.debugResult.sj) return console.log("Join cancelled:", ie.message), null;
        if (ie) return Ke;
        const {
          gameNameWithVariation: Ae,
          lobbyName: we
        } = Ke.getValue();
        return sQ(), (0, BQ.ab)().setGameViewShown(!0), re.recordJoin(Ae, we), (0, Ie.d)(Ae), (0, Fe.E)(), Ke
      }
      return Re && (0, Me.k)("updateRejoin"), (0, SQ.k)((async Me => {
        le.mark("phase_prepared");
        const ae = me.l.waitOnCheckFromPlay();
        try {
          var re;
          let le = ee,
            ae = await ne(le, Qe, je, Me);
          for (let ee = 0; Re && ee < gQ.k; ee++) {
            if (XQ(ae)) {
              if ("string" !== typeof le || !(0, He.J)(le)) break;
              ee = gQ.k - 1, (0, tQ.l)(Me)
            }
            if (!OQ(ae) || !await (0, gQ.H)((0, gQ.r)(ee), Me)) break;
            le = (0, gQ.u)(le, ee + 1, "string" === typeof le && (0, He.J)(le)), ae = await ne(le, Qe, je, Me)
          }
          return null !== (re = ae) && void 0 !== re && re.isError() && (0, vQ.h)(ae), ae
        } catch (oe) {
          if ((0, cQ.reportClientError)("matchmake_failed", oe, "unexpected"), Ye.gameBridge.send("leaveGame", {
              reloadPath: Me.aborted ? null : "/"
            }), Me.aborted) return null;
          throw oe
        } finally {
          ae()
        }
      }), (async ee => {
        var je;
        if (Re) return;
        const le = (0, Fe.w)();
        null !== le && (await le, ee.aborted) || (null !== (je = We.d[Qe]) && void 0 !== je && je.playAdBeforeMatchmaking ? (Ve.e.skipPlayWait(), await new Promise((ee => {
          (0, Fe.W)((() => {
            ee(!0)
          }), "video_start")
        }))) : (0, Fe.W)((() => {}), "video_start"))
      }))
    }

    function EQ() {
      const {
        t: ee
      } = (0, Ke.F)(), Qe = (0, re.useNavigatePreserveSearch)(), je = (0, le.r)(), fe = (0, le.z)(), me = (0, Re.useRef)({
        t: ee,
        navigate: Qe
      });
      me.current = {
        t: ee,
        navigate: Qe
      };
      const qe = (0, Re.useRef)("");
      qe.current = je.pathname + je.search;
      const {
        gameState: Ce,
        clientEscMenuOptions: Ie
      } = (0, Me.n)(["gameState", "clientEscMenuOptions"]), se = (0, Re.useRef)(null), be = (0, Re.useRef)(!1), de = (0, Re.useRef)(!1), [ke, Oe] = (0, Re.useState)(0);
      var Xe;
      (0, ne.e)(BQ.b, (() => {
        de.current = !0, Oe((ee => ee + 1))
      })), (0, Re.useEffect)((() => () => {
        pe.i.iK("leftPlayPage")
      }), []), (0, SQ.l)(), (0, SQ.p)(), Xe = LQ.t, (0, Re.useEffect)((() => {
        if (!Xe) return;
        let ee = !0;
        return (0, Ee.loadWasmPlay)().then((Qe => {
          ee && RQ(Qe)
        })).catch((() => {})), () => {
          var Qe;
          ee = !1, MQ.wanted = !1, null === (Qe = aQ) || void 0 === Qe || Qe.setGamePackConfirm(null), aQ = null
        }
      }), [Xe]), (0, Re.useEffect)((() => {
        var ee, Qe, le, Re;
        (0, ae.needGameClientNow)();
        const ne = de.current;
        de.current = !1;
        const {
          t: Ke,
          navigate: ge
        } = me.current, te = (0, fQ.r)(fe, je.search);
        if (fe.lobbyName && !new URLSearchParams(je.search).has("lobby")) return void ge(HQ(te.gameNameWithVariation, te.lobbyName, te.review), {
          replace: !0
        });
        let Ce = Promise.resolve({
          next: "matchmake"
        });
        const Ie = new AbortController,
          ke = (0, fQ.i)(je.pathname, te.lobbyName, Me.d.get("discordContext"));
        if (je.pathname === fQ.e) {
          if (null === ke) return void ge("/")
        } else if (!te.gameNameWithVariation || !(0, He.F)(te.gameNameWithVariation)) return console.error(`Valid game name with variation is required. Received ${te.gameNameWithVariation}`), void ge(-1);
        const Oe = se.current;
        if (!ne && null !== Oe && te.gameNameWithVariation === Oe.gameNameWithVariation && te.lobbyName === Oe.lobbyName) return;
        if (Ye.gameBridge.latest("connectedGame").replay) return void(0, SQ.i)(null);
        if ("releaseCountdown" === (null === (ee = (0, Ue.h)(te.gameNameWithVariation)) || void 0 === ee ? void 0 : ee.type)) return console.error(`Game hasn't been released yet: ${te.gameNameWithVariation}`), void ge(-1);
        null !== ke ? Ce = dQ(ke) : (0, he.isDiscordClient)() && (0, fQ.m)(te.lobbyName) && (Ce = (0, fQ.p)(te.lobbyName, {
          getActivitySdk: () => Fe.bloxdSdkManager.discordActivity(),
          getUserContext: () => Pe.userContextManager.getCurrentUserContext(),
          activityDiscordContextWithin: NQ.d
        }).then(kQ, (() => ({
          next: "matchmake"
        }))));
        const Xe = be.current;
        be.current = !1, (0, Fe.z)(), Ye.gameBridge.send("setRequestedReview", null !== (Qe = te.review) && void 0 !== Qe ? Qe : null), Me.d.set({
          gameState: "loadingScreen"
        });
        const xe = function() {
            MQ.wanted = !1;
            const ee = {
              wanted: !0
            };
            return MQ = ee, () => ee.wanted
          }(),
          Ze = new pQ.d,
          De = te.gameNameWithVariation,
          eQ = void 0 !== De && (0, ye.j)(De);
        let QQ = Promise.resolve();
        if (De && (LQ.t || eQ)) {
          const ee = (LQ.t ? Promise.all([(0, Ee.loadWasmPlay)(), Pe.userContextManager.getCurrentUserContext()]).then((ee => {
            let [Qe, je] = ee;
            if (Ze.mark("phase_pack_begin"), xe()) return RQ(Qe), Qe.packForGame(De, je, xe)
          })) : wQ(De, Ie.signal)).catch((ee => {
            console.error("Failed to check for custom texture pack", ee)
          })).then((() => {
            Ze.mark("phase_pack")
          }));
          QQ = ee;
          const Qe = LQ.t && !eQ ? (0, Ee.loadWasmPlay)().catch((() => {})) : ee,
            je = Ce;
          Ce = Qe.then((() => je))
        }
        LQ.t && (0, TQ.f)(QQ);
        const jQ = {
          wasm: LQ.t,
          game: te.gameNameWithVariation,
          custom: eQ,
          lobbyName: null !== (le = te.lobbyName) && void 0 !== le ? le : null,
          direct: null !== te.directJoinVmUrl && void 0 !== te.directJoinVmUrl,
          discord: null !== ke || (0, fQ.m)(te.lobbyName),
          adBeforeMatchmaking: void 0 !== De && !0 === (null === (Re = We.d[De]) || void 0 === Re ? void 0 : Re.playAdBeforeMatchmaking),
          afterAnother: null !== se.current || (0, SQ.c)()
        };
        (0, hQ.n)(null), (0, GQ.e)();
        const lQ = !(aQ = jQ).wasm || void 0 === aQ.game || aQ.custom || aQ.direct || aQ.discord || aQ.adBeforeMatchmaking || aQ.afterAnother ? null : () => {
          (0, mQ.f)(function() {
            var ee;
            return null !== (ee = Ve.e.playInputAt()) && void 0 !== ee ? ee : performance.now()
          }()),
          function(ee, Qe, je, le) {
            const Me = (0, hQ.k)();
            ae.matchmakingLibrariesPromise.then((ee => {
              var je;
              null === (je = ee.loadGameAheadOfCode) || void 0 === je || je.call(ee, Qe, le)
            })).catch((() => {})), (0, hQ.n)({
              key: (0, hQ.g)(ee, Qe),
              settled: Promise.all([ae.matchmakingLibrariesPromise, Pe.userContextManager.getCurrentUserContext()]).then((le => {
                let [ae, Re] = le;
                if ((0, hQ.k)() !== Me) throw new FQ;
                if (void 0 === ae.matchmakeForAhead) throw new Error("the matchmaking chunk has no matchmaking ahead");
                return je.mark("phase_ahead_sent"), ae.matchmakeForAhead(ee, Qe, Re).then((ee => (je.markAnswer("ahead", ee), ee)))
              })).catch((ee => ({
                result: ee instanceof FQ ? ce.c.errorWithCode(ee.message, Ne.p.REQUEST_TO_MATCHMAKING, {
                  severity: "low",
                  sj: !0
                }) : ce.c.errorWithCode(String(ee), Ne.p.REQUEST_TO_MATCHMAKING, {
                  error: ee,
                  severity: "medium"
                }),
                at: performance.now()
              })))
            })
          }(jQ.lobbyName, jQ.game, Ze, KQ)
        };
        var aQ;
        const nQ = null !== se.current;
        se.current = null, (0, SQ.i)(null);
        const YQ = () => {
          Xe || Ye.gameBridge.latest("connectedGame").review ? (0, re.navigateToHomePage)() : (be.current = nQ, ge(-1))
        };
        let rQ = !1;
        const oQ = je.pathname + je.search,
          KQ = () => !rQ && qe.current === oQ;
        return (0, hQ.d)(Ce, lQ, (ee => {
          let {
            next: Qe,
            discordContext: je
          } = ee;
          KQ() && (Ze.mark("phase_gate"), "matchmake" === Qe ? xQ(null !== je && void 0 !== je ? je : te.lobbyName, je ? "classic" : te.gameNameWithVariation, te.directJoinVmUrl, Ze).then((ee => {
            if (null !== ee && KQ())
              if (ee.isError()) {
                var Qe, je;
                const le = ee.asError(),
                  ae = null !== (Qe = le.debugResult.severity) && void 0 !== Qe ? Qe : "high";
                if (pe.i.iK("joinFailed", {
                    step: null !== (je = le.code) && void 0 !== je ? je : null,
                    severity: ae
                  }), (0, zQ.e)(le.debugResult.error)) return void zQ.g.reload();
                if (le.code === Ne.p.SHADER_PACK) return void(0, PQ.b)(le.message, ge);
                const Re = Me.d.get("gameEntrySource"),
                  ne = (0, Je.i)(),
                  re = le.code === Ne.p.INITIALISE_WEBGL ? (0, ze.d)() : null,
                  {
                    error: fe
                  } = le.debugResult;
                let Pe;
                if ((0, we.d)(Ke, le)) Pe = Promise.resolve(!1);
                else if (null !== re) Pe = (0, ze.l)(re);
                else if (fe instanceof Te.t) Pe = (0, Le.g)(fe);
                else {
                  let ee;
                  switch (ae) {
                    case "low":
                      ee = "face-diagonal-mouth";
                      break;
                    case "medium":
                      ee = "face-worried";
                      break;
                    case "high":
                      ee = "face-dizzy"
                  }
                  const Qe = fe instanceof IQ.f;
                  let je = (0, ie.e)(le.message);
                  Qe ? je = Ke("general:gameFilesStalled") : le.debugResult.gameServerUnreachable ? je = Ke((0, Se.isMobile)() ? "general:gameServerUnreachableMobile" : "general:gameServerUnreachable") : (0, Ae.g)(le.debugResult.joinFailure) && (je = Ke((0, Ae.l)()));
                  Pe = oe.NotificationProvider.showPromptPopup({
                    icon: ee,
                    title: Ne.J[le.code],
                    subtitle: (0, ue.jsxs)(ue.Fragment, {
                      children: [je, fe instanceof Error && !Qe && (0, ue.jsx)("div", {
                        style: {
                          fontSize: "0.9rem",
                          paddingTop: "1rem"
                        },
                        children: (0, ue.jsx)(Be.d, {
                          errorString: fe.stack
                        })
                      })]
                    }),
                    confirmText: Ke("general:tryAgain"),
                    cancelText: Ke("general:cancel")
                  }).getResult().then((ee => !0 === ee))
                }
                Pe.then((ee => {
                  if (ee) {
                    (0, Me.k)(Re);
                    const ee = HQ(te.gameNameWithVariation, te.lobbyName, te.review, ne);
                    "low" === ae ? ge(ee) : (0, ve.reloadBloxd)(ee)
                  }
                })), Ye.gameBridge.send("leaveGame", {
                  reloadPath: "/"
                }), YQ()
              } else {
                const {
                  gameNameWithVariation: Qe,
                  lobbyName: je
                } = ee.getValue();
                se.current = {
                  gameNameWithVariation: Qe,
                  lobbyName: je
                };
                const le = HQ(Qe, je, te.review);
                ge(le, {
                  replace: !0
                })
              }
          })).catch((ee => {
            if (!KQ()) return;
            pe.i.iK("joinFailed", {
              step: null,
              severity: "unexpected"
            });
            const Qe = (0, Je.i)();
            oe.NotificationProvider.showPromptPopup({
              icon: "face-dizzy",
              title: "Unexpected Error",
              subtitle: (0, ue.jsxs)(ue.Fragment, {
                children: [Ke("homePage:pleaseCopyError"), (0, ue.jsx)("div", {
                  style: {
                    fontSize: "0.9rem",
                    paddingTop: "1rem"
                  },
                  children: (0, ue.jsx)(Be.d, {
                    errorString: ee.stack
                  })
                })]
              }),
              confirmText: Ke("general:tryAgain"),
              cancelText: Ke("general:cancel")
            }).getResult().then((ee => {
              !0 === ee && (0, ve.reloadBloxd)(HQ(te.gameNameWithVariation, te.lobbyName, te.review, Qe))
            })), YQ()
          })) : "discordLogin" === Qe ? ((0, Ge.d)(), (0, re.navigateToHomePage)()) : ge(-1))
        }), KQ), () => {
          rQ = !0, Ie.abort()
        }
      }), [fe, je.search, je.pathname, ke]), (0, Re.useEffect)((() => {
        const ee = "inGame" === Ce && (0, te.q)();
        Ie.disableFullscreen && (0, ge.h)() ? (0, ge.j)() : Ie.disableFullscreen || !(0, ge.i)() || ee || (0, ge.s)({
          automatic: !0
        })
      }), [Ce, Ie]), (0, Re.useEffect)((() => {
        "inGame" === Ce && sQ()
      }), [Ce, Ie]), (0, Re.useEffect)((() => {
        if ("inGame" !== Ce) return;
        const ee = (0, UQ.P)(sQ),
          Qe = ((0, UQ.B)() && yQ(), (0, UQ.P)((ee => {
            ee && yQ()
          })));
        return () => {
          ee(), Qe()
        }
      }), [Ce]), (0, Re.useEffect)((() => {
        "inGame" !== Ce && Me.d.set({
          openInGameMenuName: null
        })
      }), [Ce]);
      const xe = function(ee) {
        const Qe = (0, Me.g)(ee),
          [je, le] = (0, Re.useState)(0),
          [ae, Ye] = (0, Re.useState)(!1);
        (0, ne.e)("gameJoined", (() => {
          (0, Me.g)(Me.d.get("gameState")) && (le((ee => ee + 1)), Ye(!0))
        })), (0, Re.useEffect)((() => {
          Qe || Ye(!1)
        }), [Qe]);
        const re = "inGame" === ee;
        return {
          mounted: re || Qe && ae,
          shown: re,
          key: je
        }
      }(Ce);
      return (0, ue.jsx)(ue.Fragment, {
        children: xe.mounted && (0, ue.jsx)(ae.InGameUi, {
          shown: xe.shown
        }, xe.key)
      })
    }
  },
  7041: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      i: () => ae
    });
    var le = je(1426),
      Me = je(1837);
    async function ae(ee, Qe) {
      try {
        return await Me.b.getGame(ee, Qe, !0)
      } catch (je) {
        if ((0, Me.d)(je)) throw je;
        return console.error("Failed to get game, asking again", je), await Me.b.getGame(ee, Qe, !0)
      }
    }
    async function Re(ee) {
      const Qe = await fetch(`${le.clientSideServerUrls.s3Url}/${ee}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === Qe.status || 403 === Qe.status) return null;
      if (!Qe.ok) throw new Error(`Failed to download the texture pack (${Qe.status})`);
      return await Qe.json()
    }
  },
  11311: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ne,
      e: () => Pe
    });
    var le = je(713),
      Me = je(862),
      ae = je(746),
      Re = je(1288),
      ne = je(430),
      Ye = je(2379),
      re = je(3828),
      oe = je(1837),
      Ke = je(1638),
      ie = je(1336),
      Ae = je(11305),
      we = je(1850),
      fe = je(1876);

    function Ne(ee, Qe) {
      const je = !0 === Qe.debugResult.gameRefused,
        ae = je || Qe.code === le.p.REQUEST_TO_MATCHMAKING ? (0, Ae.n)(Qe.message) : null;
      if (null !== ae) return ve(ee, ee((0, Ae.t)(ae)), ee(Ae.r[ae])), !0;
      if (je) return async function(ee) {
        const {
          gameNameWithVariation: Qe,
          lobbyName: je,
          shownLobbyName: le
        } = Ye.gameBridge.latest("connectedGame"), Me = "classic" === Qe && (0, ne.D)(je) ? le : await (0, re.e)(ee, Qe, je);
        return "" !== Me ? ee("general:cantJoinGame", {
          game: Me
        }) : ee("general:cantJoinThisGame")
      }(ee).then((je => {
        ve(ee, je, Qe.message)
      })), !0;
      const {
        joinFailure: Re
      } = Qe.debugResult, oe = "refused" === (null === Re || void 0 === Re ? void 0 : Re.at) ? Re.code : null;
      return oe === Me.e.reviewLobbyEmpty.code ? (ve(ee, ee("general:cantJoinThisGame"), Me.e.reviewLobbyEmpty.text), !0) : oe === Me.e.schematicNotPublished.code ? (async function(ee, Qe) {
        const je = me(),
          le = await ce(je);
        if (null === le || le.gamePublished || !await async function(ee) {
            const Qe = await ie.userContextManager.getCurrentUserContext();
            return !Qe.playerHasRank("developer") || Qe.getPlayerName() === ee.owner.name
          }(le)) return void ve(ee, ee("general:cantJoinThisGame"), Qe);
        await pe(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
          game: le.name
        }), ee("studio:publishInStudio"), je)
      }(ee, Qe.message), !0) : (oe === Me.e.schematicBanned.code || oe === Me.e.customGameTakenDown.code) && (ce(me()).then((Qe => {
        Pe(ee, Qe)
      })), !0)
    }

    function Pe(ee, Qe) {
      !0 !== (null === Qe || void 0 === Qe ? void 0 : Qe.takenDown) ? ve(ee, ee("general:cantJoinThisGame"), Me.e.customGameTakenDown.text) : pe(ee, "lock", ee("studio:gameTakenDownTitle", {
        game: Qe.name
      }), ee("studio:viewInStudio"), Qe.schematicId)
    }

    function me() {
      return (0, ae.p)(Ye.gameBridge.latest("connectedGame").gameNameWithVariation)
    }
    async function pe(ee, Qe, je, le, Me) {
      !0 === await Ke.NotificationProvider.showPromptPopup({
        icon: Qe,
        title: je,
        confirmText: le,
        cancelText: ee("general:cancel")
      }).getResult() && (0, we.navigatePreserveSearch)((0, fe.w)((0, Re.b)(Me), "manage"))
    }
    async function ce(ee) {
      try {
        return await oe.b.getGame(await ie.userContextManager.getCurrentUserContext(), ee, !0)
      } catch (Qe) {
        return (0, oe.d)(Qe) || console.error(`Failed to get game ${ee}`, Qe), null
      }
    }

    function ve(ee, Qe, je) {
      Ke.NotificationProvider.showPromptPopup({
        icon: "lock",
        title: Qe,
        subtitle: je,
        confirmText: ee("general:ok"),
        cancelText: ""
      })
    }
  },
  11338: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      f: () => ne
    });
    var le = je(856),
      Me = je(2033);
    class ae {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Qe)
      }
      markAnswer(ee, Qe) {
        this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Qe.at);
        const je = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Qe.askedAt || this.asks.has(je) || this.asks.set(je, {
          sentAtMs: Qe.askedAt,
          readAtMs: Qe.at
        })
      }
      arrivals() {
        return le.J.flatMap((ee => {
          const Qe = this.asks.get(ee),
            je = void 0 === Qe ? void 0 : (0, Me.h)(Qe.sentAtMs, Qe.readAtMs);
          return void 0 === je ? [] : [
            [ee, je]
          ]
        }))
      }
      marked() {
        return le.J.flatMap((ee => {
          var Qe;
          const je = null !== (Qe = this.marks.get(ee)) && void 0 !== Qe ? Qe : Re.marks.get(ee);
          return void 0 === je ? [] : [
            [ee, je]
          ]
        }))
      }
    }
    const Re = new ae;

    function ne(ee) {
      Re.mark(ee)
    }
  },
  11320: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => fe,
      g: () => we,
      i: () => Ae,
      l: () => ie
    });
    const le = {
      reason: "matchNotKept"
    };
    const Me = "replays/m/",
      ae = "A-Za-z0-9_",
      Re = new RegExp(`^${Me.replace(/\//g,"\\/")}\\d{8}\\/[${ae}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var ne = je(713),
      Ye = je(1837),
      re = je(127),
      oe = je(1336),
      Ke = je(11323);

    function ie() {
      const ee = re.currentUrl.getSearchParam(re.MATCH_REPLAY_PARAM);
      return null === ee ? null : (re.currentUrl.removeSearchParam(re.MATCH_REPLAY_PARAM), function(ee) {
        return "string" === typeof ee && Re.test(ee)
      }(ee) ? ee : null)
    }

    function Ae() {
      return re.currentUrl.getSearchParam(re.MATCH_REPLAY_PARAM)
    }

    function we(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ae();
      if (null === Qe) return ee;
      const je = new URL(ee, window.location.origin);
      return je.searchParams.set(re.MATCH_REPLAY_PARAM, Qe), je.pathname + je.search + je.hash
    }
    async function fe(ee) {
      (0, Ke.h)(Ke.e.matchDownloading);
      try {
        return {
          bytes: await Ye.b.getMatchReplay(await oe.userContextManager.getCurrentUserContext(), ee),
          source: {
            fileName: ee.slice(ee.lastIndexOf("/") + 1)
          }
        }
      } catch (je) {
        const ee = je instanceof ne.c && 435 === je.httpCode && ("object" === typeof(Qe = je.responseBody) && null !== Qe && Qe.reason === le.reason) ? Ke.e.matchNotKept : Ke.e.matchDownloadFailed;
        throw new Error(ee.text, {
          cause: je
        })
      } finally {
        (0, Ke.f)(Ke.e.matchDownloading)
      }
      var Qe
    }
  },
  11323: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      f: () => re,
      h: () => oe,
      i: () => Ye
    });
    var le = je(28);
    const Me = 1500,
      ae = 1e3,
      Re = {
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
      ne = new Set(Object.values(Re).filter((ee => "Error" === ee.type)).map((ee => ee.text)));

    function Ye(ee) {
      return ee instanceof Error && ne.has(ee.message) ? ee.message : void 0
    }

    function re(ee) {
      le.i.iK("hideBottomMessage", ee.text)
    }

    function oe(ee) {
      var Qe;
      const je = null !== (Qe = ee.timeoutMs) && void 0 !== Qe ? Qe : "Error" === ee.type ? Me : ae;
      le.i.iK("showBottomMessage", {
        message: ee.text,
        timeoutLength: je,
        type: ee.type
      })
    }
  },
  11360: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae,
      f: () => Me
    });
    let le = Promise.resolve();

    function Me(ee) {
      le = ee
    }

    function ae() {
      return le
    }
  },
  11346: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      g: () => ae,
      k: () => ne,
      n: () => Re,
      o: () => Ye
    });
    let le = null,
      Me = 0;

    function ae(ee, Qe) {
      return `${Qe}\n${null!==ee&&void 0!==ee?ee:""}`
    }

    function Re(ee) {
      null === ee && Me++, le = ee
    }

    function ne() {
      return Me
    }

    function Ye(ee) {
      const Qe = le;
      return le = null, null !== Qe && Qe.key === ee ? Qe.settled : null
    }

    function re(ee, Qe, je, le) {
      let Me = !1;
      const ae = () => {
        null !== Qe && !Me && le() && (Me = !0, Qe())
      };
      null !== Qe && setTimeout(ae, 0), ee.then((ee => {
        ae(), je(ee)
      }))
    }
  },
  11330: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      importClientLoad: () => Ke,
      loadWasmPlay: () => we,
      loadWasmPlayAhead: () => fe,
      loadWasmPreviews: () => Ne
    });
    var le = je(5312),
      Me = je(2870),
      ae = je(2724),
      Re = je(6330),
      ne = je(4625),
      Ye = je(6353),
      re = je(11338);
    let oe = null;

    function Ke() {
      return Promise.all([je.e(101), je.e(120), je.e(148), je.e(270), je.e(165), je.e(166), je.e(275), je.e(80)]).then((() => je(45118)))
    }

    function ie() {
      return Promise.all([je.e(97), je.e(101), je.e(120), je.e(148), je.e(270), je.e(165), je.e(166), je.e(245), je.e(194), je.e(308), je.e(119), je.e(275), je.e(259), je.e(344), je.e(85)]).then((() => je(45151)))
    }

    function Ae() {
      Promise.all([je.e(94), je.e(98), je.e(95), je.e(99), je.e(96), je.e(97), je.e(120), je.e(342), je.e(343), je.e(116), je.e(231), je.e(276), je.e(259), je.e(60)]).then((() => je(45277))).catch((() => {}))
    }

    function we() {
      return Re.c.cancelDownloadForJoin(), (0, ne.b)(), (0, Me.i)(), (0, Ye.g)(), (0, ae.k)(), Ae(), Ke().then((ee => {
        let {
          startJoinLoad: Qe
        } = ee;
        Qe()
      }), (() => {})), oe ??= ie().then((ee => ((0, re.f)("phase_chunk"), ee.startWasmPlay(), (0, re.f)("phase_start"), ee.followPageUiPack((ee => {
        le.d.showGamePack(ee)
      })), ee)), (ee => {
        throw oe = null, ee
      })), oe
    }

    function fe() {
      return Ae(), je.e(140).then((() => je(45324))).catch((() => {})), ie().then((() => {
        (0, re.f)("phase_chunk")
      }))
    }

    function Ne() {
      return ie().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  },
  11343: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => re,
      h: () => oe
    });
    var le = je(713),
      Me = je(2174),
      ae = je(5386),
      Re = je(5816),
      ne = je(2114);
    const Ye = new WeakSet;

    function re(ee) {
      return !0 !== ee.sj && !(0, ne.e)(ee.error)
    }

    function oe(ee) {
      const Qe = ee.asError(),
        {
          debugResult: je
        } = Qe;
      if (Ye.has(je) || !re(je)) return;
      Ye.add(je), console.log("Failed to join lobby:", Qe.message);
      const ne = "timedOut" === je.gameServerUnreachable;
      (0, Me.reportClientError)("matchmake_failed", Qe.message, ne ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : le.p[Qe.code]);
      const {
        error: oe
      } = je;
      if (oe instanceof ae.t && "default" !== oe.packSource) {
        const ee = (0, Re.f)("js", "game" === oe.packSource ? "game" : "page", (0, Re.g)(oe));
        (0, Me.reportClientError)("texture_pack", oe, ee)
      }
    }
  },
  11305: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ae,
      g: () => Ye,
      h: () => Re,
      l: () => oe,
      n: () => Ke,
      r: () => Ae,
      t: () => ie
    });
    var le = je(862),
      Me = je(6265);

    function ae(ee) {
      return Re(ee) === le.e.gameOrPluginOnPlayerAuthRejected.code
    }

    function Re(ee) {
      return "object" === typeof ee && null !== ee ? ee.code : void 0
    }
    const ne = new Set([le.e.failedConnectionArgs.code, le.e.failedConnectionArgs2.code, le.e.failedConnectionArgs4.code, le.e.failedConnectionArgs5.code]);

    function Ye(ee) {
      return "refused" === (null === ee || void 0 === ee ? void 0 : ee.at) && ne.has(ee.code)
    }
    let re = 0;

    function oe() {
      return re++, 1 === re ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
    }

    function Ke(ee) {
      var Qe;
      return null !== (Qe = Object.keys(Me.c).find((Qe => Me.c[Qe] === ee))) && void 0 !== Qe ? Qe : null
    }

    function ie(ee) {
      return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
    }
    const Ae = {
      private: "customLobby:cantJoinPrivate",
      notWhitelisted: "customLobby:cantJoinNotWhitelisted",
      banned: "customLobby:cantJoinBanned",
      adminLocked: "customLobby:cantJoinAdminLocked"
    }
  },
  11301: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      e: () => Ye
    });
    var le = je(450);

    function Me(ee) {
      if (!ee.startsWith("{")) return ee;
      let Qe;
      try {
        Qe = JSON.parse(ee)
      } catch {
        return ee
      }
      return function(ee) {
        if (null === (0, le.Xe)(ee)) return !1;
        const {
          params: Qe
        } = ee;
        return void 0 === Qe || "object" === typeof Qe && null !== Qe && Object.values(Qe).every((ee => "string" === typeof ee))
      }(Qe) ? Qe : ee
    }
    var ae = je(1412),
      Re = je(1474);

    function ne(ee) {
      return (0, ae.z)(Re.h.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
    }

    function Ye(ee) {
      const Qe = Me(ee);
      return "string" === typeof Qe ? Qe : ne(Qe)
    }

    function re(ee) {
      const Qe = Me(ee);
      return "string" === typeof Qe ? Qe : ne({
        translationKey: "moderation:kicked",
        params: {
          reason: ne(Qe)
        }
      })
    }
  },
  11355: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ie,
      g: () => Ye,
      k: () => re,
      l: () => Ke,
      o: () => Ae
    });
    var le = je(713),
      Me = je(1465),
      ae = je(2166);
    const Re = 5e3;

    function ne(ee) {
      return ee.code !== le.p.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.sj ? null : void 0 !== ee.debugResult.error ? (0, ae.h)(ee.debugResult.error) ? "unreachable" : null : ee.message === le.s || ee.message === le.n ? "noServer" : null
    }

    function Ye(ee, Qe) {
      return Me.c.errorWithCode(ee, le.p.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Qe && Number.isFinite(Qe) ? {
          retryAfterMs: Qe
        } : {}
      })
    }

    function re(ee) {
      return Me.c.errorWithCode(String(ee), le.p.REQUEST_TO_MATCHMAKING, {
        error: ee,
        severity: "medium"
      })
    }
    const oe = new WeakSet;

    function Ke(ee) {
      oe.add(ee)
    }
    class ie {
      constructor(ee, Qe) {
        this.joinSignal = ee, this.onWaiting = Qe, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, oe.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const je = function(ee, Qe) {
            let je = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const le = Math.min(Math.max(ee * 2 ** Qe, 2e3), 15e3);
            return Math.round(le * (.75 + .5 * je()))
          }(ee, null === Qe ? this.restartWaits : this.transientWaits),
          le = performance.now();
        let Me;
        return null === Qe ? (this.deadline ??= le + 18e4, Me = this.deadline) : (this.transientDeadline ??= Qe + 6e4, Me = this.transientDeadline), le + je > Me ? "over" : (null === Qe ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ee, Qe) {
            if (Qe.aborted) return Promise.resolve(!1);
            return new Promise((je => {
              const le = () => {
                  clearTimeout(Me), je(!1)
                },
                Me = setTimeout((() => {
                  Qe.removeEventListener("abort", le), je(!0)
                }), ee);
              Qe.addEventListener("abort", le, {
                once: !0
              })
            }))
          }(je, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Ae(ee, Qe, je) {
      let le = ee,
        ae = !1;
      for (;;) {
        var Ye;
        if (!le.result.isError()) return je.placed(), le;
        const ee = le.result.asError(),
          {
            retryAfterMs: re,
            ...oe
          } = ee.debugResult,
          Ke = void 0 === re ? ne(ee) : null;
        if (void 0 === re && null === Ke) return le;
        const ie = await je.waitToAskAgain(null !== re && void 0 !== re ? re : Re, null === Ke ? null : null !== (Ye = le.askedAt) && void 0 !== Ye ? Ye : le.at);
        if ("left" === ie) return null;
        if ("over" === ie) {
          if (null !== Ke && !ae) return le;
          return {
            result: Me.c.errorWithCode(ee.message, ee.code, {
              ...oe,
              serverWaitEnded: !0
            }),
            at: le.at,
            askedAt: le.askedAt
          }
        }
        ae ||= null !== Ke, le = await Qe("unreachable" === Ke)
      }
    }
  },
  7104: (ee, Qe, je) => {
    function le(ee, Qe) {
      return Re(ee, Qe)
    }

    function Me(ee, Qe) {
      return Re(ae(ee), ae(Qe))
    }

    function ae(ee) {
      var Qe, je, le, Me, ae;
      return {
        textureOverrides: null !== (Qe = ee.textureOverrides) && void 0 !== Qe ? Qe : {},
        modelOverrides: null !== (je = ee.modelOverrides) && void 0 !== je ? je : {},
        skyBoxes: null !== (le = ee.skyBoxes) && void 0 !== le ? le : {},
        customCss: null !== (Me = ee.customCss) && void 0 !== Me ? Me : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ae = ee.animations) && void 0 !== ae ? ae : {}
      }
    }

    function Re(ee, Qe) {
      if (ee === Qe) return !0;
      if ("object" !== typeof ee || "object" !== typeof Qe || null === ee || null === Qe || Array.isArray(ee) !== Array.isArray(Qe)) return !1;
      const je = ee,
        le = Qe,
        Me = Object.keys(je);
      return Me.length === Object.keys(le).length && Me.every((ee => Object.prototype.hasOwnProperty.call(le, ee) && Re(je[ee], le[ee])))
    }
    je.d(Qe, {
      b: () => Me,
      e: () => le
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);