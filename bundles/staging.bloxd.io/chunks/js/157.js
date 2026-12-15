export const id = 157;
export const ids = [157];
export const modules = {
  9303: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => dO
    });
    var kO = EO(92);
    const LO = "AW-16469618203",
      zO = !(0, kO.isMobileApp)();

    function nO() {
      zO && window.gtag("config", LO)
    }

    function dO() {
      zO && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${LO}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41137: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO,
      g: () => nO,
      j: () => dO
    });
    let kO = !1;
    const LO = [];

    function zO() {
      return kO
    }

    function nO(OO) {
      if (kO === OO) return !1;
      kO = OO;
      for (const yO of LO) yO();
      return !0
    }

    function dO(OO) {
      LO.push(OO)
    }
  },
  41128: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => dO,
      e: () => nO,
      h: () => BO
    });
    var kO = EO(41130);
    let LO = 0;
    const zO = new Set;

    function nO(OO) {
      LO++;
      const yO = (0, kO.g)(),
        EO = () => {
          if (yO(), LO--, 0 === LO)
            for (const OO of [...zO]) OO()
        };
      return OO.then(EO, EO), OO
    }

    function dO() {
      return LO > 0
    }

    function BO(OO) {
      return new Promise((yO => {
        let EO = !1;
        const kO = () => {
            EO || (EO = !0, clearTimeout(nO), zO.delete(kO), setTimeout(yO, 0))
          },
          nO = setTimeout(kO, OO);
        0 !== LO ? zO.add(kO) : kO()
      }))
    }
  },
  41118: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => nO,
      f: () => zO
    });
    const kO = 2;

    function LO(OO) {
      var yO;
      return !0 !== (null === OO || void 0 === OO ? void 0 : OO.saveData) && !/2g$/.test(null !== (yO = null === OO || void 0 === OO ? void 0 : OO.effectiveType) && void 0 !== yO ? yO : "")
    }

    function zO() {
      return LO(navigator.connection)
    }

    function nO(OO) {
      return function(OO, yO, EO) {
        return void 0 !== OO && LO(OO) && "cellular" !== OO.type && (EO || void 0 !== yO && yO > 0 && yO <= kO)
      }(navigator.connection, navigator.hardwareConcurrency, OO)
    }
  },
  41109: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      loadCharacterCustomisationUI: () => ly,
      loadCharacterPreview: () => Ty,
      loadGameAheadOfCode: () => iy,
      matchmakeAndPlay: () => Ny,
      matchmakeForAhead: () => zy,
      setUpGame: () => uy
    });
    var kO = EO(1391),
      LO = EO(685),
      zO = EO(21),
      nO = EO(6738),
      dO = EO(41118),
      BO = EO(910),
      HO = EO(6086),
      QO = EO(5386),
      hO = EO(5402),
      VO = EO(5341),
      tO = EO(5416);
    var gO = EO(92),
      wO = EO(32),
      bO = EO(5411);
    const DO = "shaderPackListingCheckedAt",
      UO = 36e5;
    var RO = EO(692),
      KO = EO(395),
      cO = EO(8983),
      FO = EO(393),
      fO = EO(41132),
      GO = EO(24),
      ZO = EO(1378),
      vO = EO(2231),
      JO = EO(2048),
      pO = EO(2295),
      mO = EO(5614),
      jO = EO(1603),
      sO = EO(1611),
      oO = EO(1812),
      iO = EO(1363),
      lO = EO(41121),
      TO = EO(8978),
      uO = EO(2131),
      qO = EO(9303),
      xO = EO(6017),
      NO = EO(11965),
      IO = EO(41128),
      YO = EO(11973),
      XO = EO(809),
      aO = EO(892),
      CO = EO(11960),
      PO = EO(1571),
      rO = EO(2192);
    const WO = {
        timeout: {
          ok: "retry_ok:timeout",
          failed: "retry_failed:timeout",
          unreadable: "retry_skipped_flag_unreadable:timeout"
        },
        network: {
          ok: "retry_ok:network",
          failed: "retry_failed:network",
          unreadable: "retry_skipped_flag_unreadable:network"
        },
        matchmake: {
          ok: "retry_ok:matchmake",
          failed: "retry_failed:matchmake",
          unreadable: "retry_skipped_flag_unreadable:matchmake"
        },
        place_gone: {
          ok: "retry_ok:place_gone",
          failed: "retry_failed:place_gone",
          unreadable: "retry_skipped_flag_unreadable:place_gone"
        }
      },
      AO = new Set([...TO.d, "seat_timeout"]);

    function eO(OO, yO) {
      if (!OO.isError() || yO.direct || yO.review) return null;
      const {
        code: EO,
        debugResult: kO
      } = OO.asError(), {
        xy: zO,
        gameRefused: nO,
        rematch: dO,
        gameServerUnreachable: BO,
        joinFailure: HO,
        error: QO
      } = kO;
      return !0 === zO || !0 === nO || !0 === dO ? null : EO === LO.n.REQUEST_TO_MATCHMAKING ? (0, rO.d)(QO) && !yO.updateRejoin && !0 !== kO.serverWaitEnded ? "matchmake" : null : EO !== LO.n.CONNECT_TO_GAME_SERVER || void 0 === HO ? null : "refused" === HO.at ? HO.code === XO.e.lobbyIsFull.code && yO.quickPlay ? "place_gone" : null : void 0 !== BO && AO.has(HO.at) ? "timedOut" === BO ? "timeout" : "network" : null
    }
    const SO = {
      readFlag: () => (0, PO.n)(aO.d, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: TO.h,
      reportFailure: CO.g,
      reportOutcome: vO.r,
      now: () => performance.now()
    };
    async function MO(OO, yO, EO) {
      var kO;
      let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : SO;
      const zO = await OO(!1),
        nO = eO(zO, yO);
      if (null === nO || !0 === (null === (kO = yO.matchmadeAgain) || void 0 === kO ? void 0 : kO.call(yO))) return zO;
      LO.reportFailure(zO);
      const dO = LO.now();
      if (!await async function(OO, yO, EO, kO) {
          const {
            route: LO
          } = EO;
          if (yO.aborted || EO.pageHidden() || LO.holdsAlias() || LO.aliasFailurePending() || !LO.hasAutoRetry()) return !1;
          let zO = await EO.readFlag();
          if (!1 === zO || yO.aborted) return !1;
          if (!await LO.waitToRetry(yO) || EO.pageHidden()) return !1;
          if (null === zO) {
            if (zO = await EO.readFlag(), yO.aborted) return !1;
            null === zO && EO.reportOutcome(WO[OO].unreadable, EO.now() - kO)
          }
          return !0 === zO && !EO.pageHidden() && LO.takeAutoRetry()
        }(nO, EO, LO, dO)) return zO;
      console.log(`Joining again after a ${nO} failure`);
      const BO = await OO(!0);
      return EO.aborted ? BO.isError() ? zO : BO : BO.isError() && !(0, CO.d)(BO.asError().debugResult) ? BO : (LO.reportOutcome(BO.isError() ? WO[nO].failed : WO[nO].ok, LO.now() - dO), BO.isError() && function(OO, yO) {
        return null !== eO(OO, {
          ...yO,
          updateRejoin: !1
        }) || !0 === OO.asError().debugResult.rematch
      }(BO, yO) ? zO : BO)
    }

    function Oy(OO) {
      null !== OO && TO.h.afterAliasJoinLeft(performance.now() - OO)
    }

    function yy() {
      return kO.e.errorWithCode("Left the game while it loaded", LO.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        xy: !0
      })
    }

    function Ey(OO, yO, EO, kO, LO) {
      const zO = ky(OO);
      !(0, RO.C)(zO) && (0, xO.e)() && oO.d.getLobbyKnownPlayers(EO, yO, zO).then((OO => {
        !0 !== (null === kO || void 0 === kO ? void 0 : kO.aborted) && (0, xO.i)(OO.knownPlayers, LO)
      })).catch((OO => {
        console.warn("Couldn't read the lobby's friends and network players", OO), !0 !== (null === kO || void 0 === kO ? void 0 : kO.aborted) && (0, xO.i)([], LO)
      }))
    }

    function ky(OO) {
      return OO instanceof KO.h ? OO.getLobbyName() : OO
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const Ly = 1e4;

    function zy(OO, yO, EO, zO) {
      let nO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        dO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : nO,
        BO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        HO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, JO.k)();
      const QO = performance.now();
      return (0, IO.e)(async function(OO, yO, EO, zO) {
        let nO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          BO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          HO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, RO.C)(OO) && !(OO instanceof KO.h) && OO.length > FO.J) return console.error("Invalid lobby ID:", OO), kO.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", LO.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let QO = (0, xO.b)(nO);
        const hO = () => {
          (0, xO.d)(QO) && (0, xO.b)(dO)
        };
        BO && Ey(OO, yO, EO, zO, QO);
        return await oO.d.matchmakePlayer(EO, OO, yO, (0, lO.e)(), HO, (0, sO.l)()).then((LO => {
          if (!1 === LO.succeeded) return hO(), (0, YO.g)(LO.failReason, LO.retryAfterMs);
          const {
            gameServerHost: nO,
            lobbyName: dO,
            gameNameWithVariation: HO
          } = LO, VO = ky(OO);
          if (void 0 !== LO.knownPlayers || (0, RO.C)(VO)) {
            var tO;
            (0, xO.i)(null !== (tO = LO.knownPlayers) && void 0 !== tO ? tO : [], QO)
          } else {
            ((0, FO.ib)(VO) !== (0, FO.ib)(dO) || !(0, FO.z)(dO) && (0, fO.d)(HO) !== (0, fO.d)(yO)) && !0 !== (null === zO || void 0 === zO ? void 0 : zO.aborted) && (0, xO.d)(QO) ? (QO = (0, xO.b)(), Ey(dO, HO, EO, zO, QO)) : !BO && !0 !== (null === zO || void 0 === zO ? void 0 : zO.aborted) && (0, xO.d)(QO) && Ey(OO, yO, EO, zO, QO)
          }
          const gO = ny(TO.h.hostFor(nO));
          return gO.isError() ? (hO(), gO.asError().forward()) : kO.e.value({
            endpoint: gO.getValue(),
            gameNameWithVariation: HO,
            lobbyName: dO
          })
        })).catch((OO => (console.error("Bad response from the matchmaking server:", OO), hO(), (0, YO.h)(OO))))
      }(OO, yO, EO, zO, dO, nO, BO, HO).then((OO => ({
        result: OO,
        at: performance.now(),
        askedAt: QO
      }))))
    }

    function ny(OO) {
      const yO = iO.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(OO);
      return yO.isError() ? kO.e.errorWithCode(yO.asError().message, LO.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : kO.e.value(yO.getValue())
    }
    window.leaveGame = () => {
      (0, sO.p)("/")
    };
    var dy = EO(2463),
      By = EO(399),
      Hy = EO(41137),
      Qy = EO(2167),
      hy = EO(1962),
      Vy = EO(2407),
      ty = EO(1238);

    function gy() {
      return !1 !== dy.e.get("canCustomiseChar")
    }
    let wy = !1;
    var by = EO(6746),
      Dy = EO(1400),
      Uy = EO(834),
      Ry = EO(41142),
      Ky = EO(1523),
      cy = EO(11948);
    let Fy = !1;

    function fy() {
      return {
        joinStarted: nO.c,
        language: Dy.d.get().getCurrentLanguageCode()
      }
    }

    function Gy() {
      return new Promise((OO => {
        (0, by.x)(OO)
      }))
    }

    function Zy() {
      (0, nO.c)() || (0, cy.loadWasmPlayAhead)().catch((OO => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", OO)
      }))
    }

    function vy(OO) {
      Fy || (0, Ry.d)({
        step: "skip",
        reason: OO
      })
    }

    function Jy() {
      (0, nO.c)() ? vy("join_first"): (0, cy.importClientLoad)().then((async OO => {
        if ((0, nO.c)()) return void vy("join_first");
        Fy = !0, (0, Ky.o)("prefetch");
        const yO = OO.startLoadAheadOfJoin(fy());
        (0, Uy.b)((() => {
          (0, nO.c)() || OO.probeWebgl2AheadOfJoin()
        })), await yO, (0, Uy.b)(Zy)
      }), (OO => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", OO), vy("chunk_failed")
      }))
    }
    var py = EO(5947),
      my = EO(1163),
      jy = EO(1286);

    function sy() {
      jy.userContextManager.getCurrentUserContext().then((OO => {
        OO.markTrafficCodeWanted()
      }), (() => {}))
    }
    let oy = null;

    function iy(OO, yO) {
      (oy ??= (0, PO.n)(aO.t).then((OO => !0 === OO), (() => !1)), oy).then((async EO => {
        if (!EO || !yO()) return;
        const kO = await (0, cy.loadWasmPlay)();
        yO() && kO.loadGameAheadOfCode(OO, yO)
      })).catch((() => {}))
    }

    function ly() {
      return Promise.all([EO.e(277), EO.e(284)]).then((() => EO(54370)))
    }

    function Ty() {
      return EO.e(277).then((() => EO(54379)))
    }
    async function uy() {
      return await async function() {
        if ((0, by.f)()) {
          if ((0, dO.f)()) try {
            await (0, by.u)("wasm loads ahead");
            const OO = await (0, cy.importClientLoad)();
            Fy = !0, await Promise.race([OO.startLoadAheadOfJoin(fy()), Gy()]), await (0, by.u)("wasm previews");
            const {
              pagePreviews: yO
            } = await Promise.all([EO.e(199), EO.e(104), EO.e(119), EO.e(273), EO.e(292), EO.e(179), EO.e(125), EO.e(270), EO.e(271), EO.e(107), EO.e(56), EO.e(178), EO.e(295), EO.e(82)]).then((() => EO(54392)));
            yO().prefetch((0, by.f)() ? by.u : void 0)
          } catch (OO) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", OO)
          }
          await Gy()
        }
      }(), (0, cy.loadWasmPreviews)()
    }
    wy || (wy = !0, document.addEventListener("keydown", (OO => {
      ! function(OO, yO) {
        var EO, kO, LO;
        if (!zO.e.get("isKeydownEnabled") || OO.repeat || (0, Qy.c)(OO)) return;
        if ("Escape" !== OO.key && (0, Qy.f)(OO.target)) return;
        const nO = OO.code;
        "Escape" === OO.key ? (0, hy.j)(OO) : null !== (EO = Vy.w.OpenSettings) && void 0 !== EO && EO.includes(nO) ? ty.b ? (0, hy.M)(OO) : (0, hy.Q)(OO, By.m.SETTINGS) : null !== (kO = Vy.w.OpenCharacterCustomization) && void 0 !== kO && kO.includes(nO) ? (0, Hy.c)() || (0, hy.Q)(OO, By.m.CUSTOMISATION, yO()) : null !== (LO = Vy.w.ShowDebugOverlay) && void 0 !== LO && LO.includes(nO) && zO.e.set({
          showDebugOverlay: !zO.e.get("showDebugOverlay")
        })
      }(OO, gy)
    }))), (0, dO.f)() ? (0, Ky.f)((() => {
      (0, HO.f)(Jy)
    })) : vy("save_data");
    const qy = zO.e.get("router");
    null === qy ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function OO(yO) {
        if ((0, my.d)(yO.state.location.pathname)) return sy(), void(0, cy.loadWasmPlay)().catch((() => {}));
        const EO = yO.subscribe((kO => {
          (0, my.d)(kO.location.pathname) && (EO(), sy(), (0, py.c)().then((() => {
            OO(yO)
          })))
        }))
      }(qy),
      function() {
        const {
          canUseShaderPacks: OO
        } = gO.featureFlags.settings;
        var yO, kO;
        (0, hO.m)(OO) && !(0, hO.j)(OO) && (yO = wO.i.getItem(DO), kO = Date.now(), "number" !== typeof yO || kO < yO || kO - yO >= UO) && (0, HO.f)((() => {
          (async function() {
            if ("landingPage" !== zO.e.get("gameState")) return;
            const OO = await (0, bO.h)();
            if (void 0 === (null === OO || void 0 === OO ? void 0 : OO.listing)) return;
            wO.i.setItem(DO, Date.now());
            const {
              followListingUpdates: yO
            } = await Promise.all([EO.e(104), EO.e(176), EO.e(175), EO.e(173)]).then((() => EO(54386)));
            await yO(OO, OO.listing) || wO.i.removeItem(DO)
          })().catch((OO => {
            console.error("Failed to check the shader pack listing for an update", OO)
          }))
        }))
      }(), VO.shaderPackPage.prefetchHint() && (0, dO.f)() && (0, HO.f)((() => {
        (0, nO.c)() || (0, QO.e)() || (0, tO.shaderPackPresetTestUndecided)() || (0, tO.shaderPackPresetTestLeftHere)() || (0, BO.e)() || ((0, hO.b)(!0), VO.shaderPackPage.loadAhead().finally((() => {
          (0, hO.b)(!1)
        })))
      }));
    const xy = function(OO) {
      const yO = function(OO) {
        return async function(yO, EO, zO, nO, dO, BO, HO) {
          let {
            retrying: QO,
            state: hO
          } = yO;
          const VO = QO ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let tO, gO = performance.now();
          BO.addEventListener("abort", (() => {
            (0, xO.b)()
          }), {
            once: !0
          });
          const {
            serverWait: wO
          } = hO, bO = function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return zy(EO, zO, dO, BO, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, RO.C)(nO)) {
            if (BO.aborted) return yy();
            const OO = EO instanceof KO.h || QO ? null : (0, NO.n)((0, NO.d)(EO, zO));
            let yO = await (null !== OO && void 0 !== OO ? OO : bO(!1, QO)),
              kO = null === OO ? yO : null;
            if (null !== OO && performance.now() - yO.at > Ly && !BO.aborted) {
              const OO = await bO(!0);
              kO = OO, OO.result.isError() && !yO.result.isError() || (yO = OO)
            }
            const LO = await (0, YO.m)(yO, (OO => bO(!1, !1, !0, OO)), wO);
            if (null === LO) return yy();
            LO !== yO && (kO = LO), null !== kO && (null === VO || void 0 === VO || VO.markAnswer("own", kO)), yO = LO;
            const nO = yO.result;
            if (gO = yO.at, BO.aborted || mO.g.matchmakingEnded(nO.isError() ? null : yO.at), nO.isError()) {
              const OO = nO.asError();
              return console.log("Join room did not succeed, reason:", OO.message), OO.forward()
            }
            tO = nO.getValue(), TO.h.afterMatchmade(tO.endpoint)
          } else {
            mO.g.skipPlayWait(), Ey(EO, zO, dO, BO, (0, xO.b)());
            const OO = ny(nO.replace("https://", "").replace("http://", ""));
            if (OO.isError()) return OO.asError().forward();
            tO = {
              endpoint: OO.getValue(),
              gameNameWithVariation: zO,
              lobbyName: EO instanceof KO.h ? EO.getLobbyName() : EO
            }
          }
          if (BO.aborted) return yy();
          console.log(`Connecting to ${tO.gameNameWithVariation} in lobby ${tO.lobbyName} on game server ${tO.endpoint}`), GO.l.Bh("matchmakeAndPlayStepCompleted", {
            step: LO.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, vO.k)((0, RO.C)(nO) ? VO : null), hO.loadStartMarked || (pO.c.markGameLoadStart((0, uO.d)()), hO.loadStartMarked = !0), (0, sO.v)({
            websocketUrl: tO.endpoint,
            gameNameWithVariation: tO.gameNameWithVariation,
            lobbyName: tO.lobbyName
          }), GO.l.Bh("loadingScreenState", "loadingPage:loadingGame");
          const DO = async () => {
            const OO = await async function(OO, yO, EO) {
              const kO = await (0, YO.m)(await OO(!1, !1), (yO => OO(!0, yO)), EO);
              if (null === kO) return yy();
              const LO = kO.result;
              if (!LO.isError() && !yO.aborted) {
                const {
                  endpoint: OO,
                  gameNameWithVariation: yO,
                  lobbyName: EO
                } = LO.getValue();
                (0, sO.v)({
                  websocketUrl: OO,
                  gameNameWithVariation: yO,
                  lobbyName: EO
                })
              }
              return LO
            }(((OO, yO) => bO(!1, !0, OO, yO)), BO, wO);
            return OO.isError() || (tO = OO.getValue(), gO = performance.now()), OO
          }, UO = !(0, RO.C)(nO), FO = yO => OO({
            place: tO,
            userContext: dO,
            direct: UO,
            matchedAt: gO,
            rematch: DO
          }, yO), fO = () => (0, cO.i)(new URL(tO.endpoint).hostname), JO = fO() ? performance.now() : null, oO = UO ? {
            result: await FO(BO),
            blockedAt: null,
            failureChecked: !1
          } : await async function(OO, yO, EO) {
            const kO = new ZO.d(EO),
              LO = new AbortController;
            let zO = null,
              nO = !1,
              dO = null;
            const BO = TO.h.checkStalledJoin(OO, LO.signal, (() => nO)).then((OO => {
              dO = OO, "blocked" === OO && (zO = performance.now(), kO.controller.abort())
            }));
            try {
              const OO = await yO(kO.signal);
              return nO = OO.isError() && void 0 !== OO.asError().debugResult.gameServerUnreachable, LO.abort(), nO && await BO, {
                result: OO,
                blockedAt: zO,
                failureChecked: "reported" === dO
              }
            } finally {
              LO.abort(), kO.unfollow()
            }
          }(tO.endpoint, FO, BO);
          let iO = null !== JO && void 0 !== JO ? JO : oO.blockedAt,
            lO = oO.result;
          const IO = () => null === iO ? null : performance.now() - iO,
            XO = lO.isError() && !0 === lO.asError().debugResult.rematch,
            aO = XO && !QO;
          let CO = null;
          if (!lO.isError() || UO || BO.aborted || XO || null !== oO.blockedAt || oO.failureChecked || (CO = await TO.h.afterJoinFailed(tO.endpoint, lO.asError().debugResult, IO())), lO.isError() && !UO && ("reroute" === CO || !BO.aborted && (aO || null !== oO.blockedAt))) {
            if (XO || (iO ??= performance.now(), GO.l.Bh("gameServerRouteSwitched")), BO.aborted) return Oy(iO), yy();
            console.log("Matchmaking again"), hO.matchmadeAgain = !0;
            const OO = await DO();
            if (OO.isError()) return OO.asError().forward();
            if (BO.aborted) return Oy(iO), yy();
            lO = await FO(BO), CO = null, !lO.isError() || BO.aborted || XO && !fO() || (CO = await TO.h.afterJoinFailed(tO.endpoint, lO.asError().debugResult, IO()))
          }
          if (lO.isError() && "retry" === CO && !BO.aborted && TO.h.takeAutoRetry()) {
            if (!await TO.h.waitToRetry(BO)) return yy();
            console.log("Joining through Cloudflare again"), hO.matchmadeAgain = !0;
            const OO = await DO();
            if (BO.aborted) return yy();
            if (OO.isError()) return TO.h.afterAutoRetryFailed(null), lO.asError().forward();
            if (lO = await FO(BO), lO.isError() && !BO.aborted) {
              const OO = lO.asError().debugResult;
              await TO.h.afterJoinFailed(tO.endpoint, OO, null), TO.h.afterAutoRetryFailed(OO)
            } else if (!lO.isError()) {
              var PO;
              TO.h.afterAutoRetryJoined(null !== (PO = IO()) && void 0 !== PO ? PO : 0)
            }
          }
          return lO.isError() ? (!0 === lO.asError().debugResult.xy && BO.aborted && Oy(iO), lO.asError().forward()) : (TO.h.afterJoined(tO.endpoint), GO.l.Bh("joinedGame", {
            gameNameWithVariation: tO.gameNameWithVariation,
            lobbyName: tO.lobbyName
          }), (0, jO.V)(), (0, qO.f)(), kO.e.value({
            gameNameWithVariation: tO.gameNameWithVariation,
            lobbyName: tO.lobbyName
          }))
        }
      }(OO);
      return function() {
        for (var OO = arguments.length, EO = new Array(OO), kO = 0; kO < OO; kO++) EO[kO] = arguments[kO];
        const [LO, , zO, , nO, dO] = EO, BO = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new YO.d(nO, (OO => {
            GO.l.Bh("waitingForServer", OO)
          }))
        };
        return MO((OO => yO({
          retrying: OO,
          state: BO
        }, ...EO)), {
          direct: !(0, RO.C)(zO),
          quickPlay: (0, RO.C)(LO),
          updateRejoin: dO,
          review: (0, sO.l)(),
          matchmadeAgain: () => BO.matchmadeAgain
        }, nO)
      }
    }((async function(OO, yO) {
      let {
        place: EO,
        userContext: zO,
        direct: nO,
        matchedAt: dO,
        rematch: BO
      } = OO;
      const HO = nO ? 1 / 0 : dO;
      let QO;
      try {
        QO = await (0, cy.loadWasmPlay)()
      } catch (hO) {
        return console.error("The wasm client did not load:", hO), (0, sO.v)({
          websocketUrl: null
        }), kO.e.errorWithCode(String(hO), LO.n.CONNECT_TO_GAME_SERVER, {
          error: hO,
          severity: yO.aborted ? "low" : "medium",
          xy: yO.aborted
        })
      }
      return QO.playWasmGame({
        userContext: zO,
        place: EO,
        matchedAt: HO,
        rematch: BO
      }, yO)
    }));

    function Ny() {
      return (0, cy.loadWasmPlay)().catch((() => {})), xy(...arguments)
    }
  },
  8978: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => QO,
      h: () => tO
    });
    var kO = EO(8983),
      LO = EO(32),
      zO = EO(741),
      nO = EO(1378),
      dO = EO(2306),
      BO = EO(8980),
      HO = EO(2231);
    const QO = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      hO = "gameServerRoute";
    async function VO(OO) {
      if (!OO.ok) {
        const yO = await OO.text().catch((() => ""));
        return 403 === OO.status && yO === kO.d ? "ipv6Refused" : "other"
      }
      const yO = await OO.json().catch((() => null));
      return "object" === typeof yO && null !== yO && Number.isFinite(yO.version) ? "ours" : "other"
    }
    const tO = new class {
      constructor(OO) {
        this.deps = OO, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(OO) {
        return (0, kO.k)(OO) && this.holdsAlias() ? (0, kO.e)(OO) : OO
      }
      async afterJoinFailed(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const LO = new URL(OO).hostname;
        return (0, kO.i)(LO) ? await this.afterAliasJoinFailed(LO, yO, EO) : void 0 !== yO.gameServerUnreachable && this.checksJoinsTo(LO) && this.settle(await this.check(LO)) ? "reroute" : null
      }
      holdsAlias() {
        return this.deps.enabled && "cloudflare" === this.heldRoute()
      }
      aliasFailurePending() {
        return null !== this.aliasFailedAt
      }
      hasAutoRetry() {
        return this.autoRetriesLeft > 0
      }
      takeAutoRetry() {
        return !(this.autoRetriesLeft <= 0) && (this.autoRetriesLeft--, !0)
      }
      async waitToRetry(OO) {
        const yO = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(yO, OO).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(OO) {
        this.deps.enabled && this.deps.Dh("game_server_route", "cf_retry_joined", OO)
      }
      afterAutoRetryFailed(OO) {
        if (!this.deps.enabled) return;
        if (null === OO) return void this.deps.Dh("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: yO
        } = OO;
        void 0 === yO ? this.deps.Dh("game_server_route", "cf_retry_failed:other", 0) : "refused" === yO.at ? this.deps.Dh("game_server_route", "cf_retry_failed:refused", yO.code) : this.deps.Dh("game_server_route", `cf_retry_failed:${yO.at}`, yO.code)
      }
      afterMatchmade(OO) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const yO = (0, kO.i)(new URL(OO).hostname);
        this.deps.Dh("game_server_route", yO ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(OO, yO, EO) {
        const kO = new URL(OO).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(kO) || !await this.deps.seatLegs.whenSlow(yO)) return null;
        const LO = this.deps.seatLegs.answered,
          zO = await this.check(kO);
        return EO() ? this.settle(zO) ? "blocked" : "reported" : "blocked" !== zO.outcome || yO.aborted || this.deps.seatLegs.answered !== LO ? null : (this.settle(zO), "blocked")
      }
      afterAliasJoinLeft(OO) {
        this.deps.enabled && this.deps.Dh("game_server_route", "cf_join_left", OO)
      }
      afterJoined(OO) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const yO = new URL(OO).hostname,
          EO = (0, kO.i)(yO);
        if (EO) this.deps.Dh("game_server_route", "cf_join", 0);
        else if (!(0, kO.k)(yO) || this.deps.random() >= .01) return;
        const LO = EO ? (0, kO.h)(yO) : yO;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(LO, "direct", "direct_failed"), await this.reportRtt((0, kO.e)(LO), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(OO, yO, EO) {
        var kO;
        let {
          gameServerUnreachable: LO,
          joinFailure: zO
        } = yO;
        return void 0 === zO ? null : "refused" === zO.at ? (this.deps.Dh("game_server_route", "cf_join_refused", zO.code), null) : (this.deps.Dh("game_server_route", `cf_join_failed:${zO.at}`, zO.code), null !== EO && this.deps.Dh("game_server_route", "cf_failed_since_route", EO), this.aliasFailedAt = this.deps.now(), void 0 === LO ? null : "cloudflare" === (null === (kO = this.stored()) || void 0 === kO ? void 0 : kO.route) && "ours" === (await this.probeHost(OO)).answer ? "cloudflare" === this.heldRoute() && QO.has(zO.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(OO) {
        return (0, kO.k)(OO) && "direct" !== this.heldRoute()
      }
      settle(OO) {
        let {
          outcome: yO,
          cfMs: EO
        } = OO;
        return this.deps.Dh("game_server_route", yO, EO), "blocked" === yO && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(OO) {
        const yO = this.probeHost((0, kO.e)(OO));
        if ("none" !== (await this.probeHost(OO)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: EO,
          ms: LO
        } = await yO;
        return "ours" !== EO && "ipv6Refused" !== EO ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(OO)).answer ? {
          outcome: "direct_reachable",
          cfMs: LO
        } : {
          outcome: "ipv6Refused" === EO ? "blocked_ipv6" : "blocked",
          cfMs: LO
        }
      }
      async reportRtt(OO, yO, EO) {
        const kO = "ours" === (await this.probeHost(OO)).answer ? await this.probeHost(OO) : null;
        "ours" === (null === kO || void 0 === kO ? void 0 : kO.answer) ? this.deps.Dh("game_server_rtt", yO, kO.ms): this.deps.Dh("game_server_rtt", EO, 0)
      }
      probeHost(OO) {
        return this.deps.probe(`https://${OO}/version`, 8e3)
      }
      stored() {
        return function(OO) {
          if ("object" !== typeof OO || null === OO) return null;
          const {
            route: yO,
            until: EO
          } = OO;
          return "cloudflare" !== yO && "direct" !== yO || "number" !== typeof EO ? null : {
            route: yO,
            until: EO
          }
        }(this.deps.storage.getItem(hO))
      }
      heldRoute() {
        const OO = this.stored();
        return null !== OO && OO.until > this.deps.now() ? OO.route : null
      }
      store(OO) {
        this.deps.storage.setItem(hO, OO)
      }
    }({
      storage: LO.i,
      probe: async function(OO, yO) {
        const EO = performance.now(),
          kO = await (0, nO.r)(OO, {
            cache: "no-store"
          }, yO, (async OO => {
            const yO = Math.round(performance.now() - EO);
            return {
              answer: await VO(OO),
              ms: yO
            }
          }));
        return null !== kO && void 0 !== kO ? kO : {
          answer: "none",
          ms: 0
        }
      },
      Dh: HO.D,
      enabled: !(0, zO.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: OO => new Promise((yO => {
        setTimeout(yO, OO)
      })),
      sleep: dO.d,
      seatLegs: BO.h
    })
  },
  41126: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => VO,
      h: () => QO,
      k: () => tO,
      n: () => hO
    });
    var kO = EO(404),
      LO = EO(1048),
      zO = EO(1140),
      nO = EO(32);
    const dO = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      BO = "playSessionGameNameWithVariation",
      HO = "wasMatchmakePlayer";

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
      (0, zO.f)(OO, dO)
    }

    function hO() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).setItem(HO, !0)
    }

    function VO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k;
      return (0, zO.c)(OO, dO)
    }

    function tO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nO.k;
      const EO = (0, zO.c)(yO, dO),
        QO = function(OO) {
          const yO = OO.getItem(BO);
          return "string" !== typeof yO ? null : yO
        }(yO),
        hO = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).getItem(HO)
        }(yO);
      let VO;
      return VO = null !== EO && null !== QO && (0, zO.d)(yO, dO) && function(OO, yO, EO) {
          const LO = (0, kO.Cb)(OO),
            zO = (0, kO.Cb)(yO),
            nO = (0, kO.Ab)(OO),
            dO = (0, kO.Ab)(yO);
          return !(LO !== zO || !EO) || LO === zO && nO === dO
        }(QO, OO, hO) ? EO : (0, LO.g)(), (0, zO.i)(yO, dO, VO), yO.setItem(BO, OO),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nO.k).removeItem(HO)
        }(yO), VO
    }
  },
  41121: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => GO,
      g: () => ZO
    });
    var kO = EO(699),
      LO = EO(118),
      zO = EO(937),
      nO = EO(696),
      dO = EO(3758),
      BO = EO(404),
      HO = EO(701),
      QO = EO(2264),
      hO = EO(1489),
      VO = EO(6483),
      tO = EO(92),
      gO = EO(741),
      wO = EO(2158),
      bO = EO(718),
      DO = EO(41126),
      UO = EO(32),
      RO = EO(1136),
      KO = EO(1982),
      cO = EO(943),
      FO = EO(40693),
      fO = EO(1611);

    function GO() {
      var OO, yO;
      return [...null !== (OO = navigator.languages) && void 0 !== OO ? OO : [null !== (yO = navigator.language) && void 0 !== yO ? yO : "none"], "En-GB"]
    }

    function ZO(OO, yO, EO, ZO, vO) {
      const JO = (0, kO.k)(yO) ? (0, kO.r)(yO) : null,
        pO = OO.isLoggedIn() && void 0 !== (0, LO.e)(zO.l, gO.siteUsed) ? (0, cO.d)() : null,
        {
          review: mO
        } = (0, fO.e)(),
        jO = {
          cookies: (0, wO.getAllCookiesForGameNameWithVariation)(yO),
          isMobile: (0, tO.isMobile)(),
          isUsingCustomGameTexturePack: null !== JO && vO(JO),
          generalCookies: {
            joinDiscord: !!UO.i.getItem("DiscordPressed"),
            newGo: VO.c,
            ...(0, KO.d)(OO.getMetricsCookies()),
            trafficCode: ZO,
            compliance: tO.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, tO.getBrowserName)(),
            version: (0, tO.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, tO.getPlatformType)(),
            deviceType: (0, bO.d)()
          },
          isLoggedIn: OO.isLoggedIn(),
          lobbyName: EO,
          languages: GO(),
          version: nO.b,
          siteUsed: gO.siteUsed,
          subsiteUsed: gO.subsiteUsed,
          playSessionId: (0, DO.k)(yO),
          visitSessionId: (0, RO.getVisitSessionId)(),
          clientReason: QO.s.reason,
          budgetBasis: (0, FO.g)(),
          utcOffsetMinutes: (0, dO.k)(),
          ...null !== hO.k && {
            diagClaim: hO.k.claimId
          },
          ...null !== pO && {
            webGpuLoss: pO
          },
          ...null !== mO && {
            review: mO
          }
        };
      return null !== JO && (0, BO.tc)(JO) ? (jO.lobbyName = (0, kO.h)(JO, (0, kO.n)(yO), EO), {
        roomName: `classic_${HO.i}`,
        joinOptions: jO
      }) : {
        roomName: yO,
        joinOptions: jO
      }
    }
  },
  41142: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(1484);

    function LO(OO) {
      const yO = Math.round(performance.now());
      if ("finish" === OO.step) {
        const {
          tookMs: EO,
          ...LO
        } = OO;
        (0, kO.logClientMeasurement)("wasm_load_ahead", {
          ms: yO,
          took: Math.round(EO)
        }, LO)
      } else(0, kO.logClientMeasurement)("wasm_load_ahead", {
        ms: yO
      }, OO)
    }
  },
  8983: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => BO,
      e: () => LO,
      h: () => zO,
      i: () => nO,
      k: () => dO
    });
    const kO = "cf-";

    function LO(OO) {
      return `${kO}${OO}`
    }

    function zO(OO) {
      return OO.slice(kO.length)
    }

    function nO(OO) {
      return OO.startsWith(LO("game-server-"))
    }

    function dO(OO) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(OO)
    }
    const BO = "ipv6_unsupported"
  },
  41132: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(111);

    function LO(OO) {
      var yO, EO;
      return null !== (yO = null === (EO = (0, kO.p)(OO)) || void 0 === EO ? void 0 : EO.defaultListedVariation) && void 0 !== yO ? yO : OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);