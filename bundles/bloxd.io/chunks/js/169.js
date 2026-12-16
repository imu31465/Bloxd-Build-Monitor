export const id = 169;
export const ids = [169];
export const modules = {
  10003: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      f: () => gI
    });
    var pI = iI(114);
    const rI = "AW-16469618203",
      mI = !(0, pI.isMobileApp)();

    function EI() {
      mI && window.gtag("config", rI)
    }

    function gI() {
      mI && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${rI}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42223: (II, JI, iI) => {
    iI.d(JI, {
      e: () => mI,
      i: () => EI,
      m: () => gI
    });
    let pI = !1;
    const rI = [];

    function mI() {
      return pI
    }

    function EI(II) {
      if (pI === II) return !1;
      pI = II;
      for (const JI of rI) JI();
      return !0
    }

    function gI(II) {
      rI.push(II)
    }
  },
  42205: (II, JI, iI) => {
    iI.d(JI, {
      e: () => gI,
      f: () => EI,
      h: () => wI
    });
    var pI = iI(42210);
    let rI = 0;
    const mI = new Set;

    function EI(II) {
      rI++;
      const JI = (0, pI.f)(),
        iI = () => {
          if (JI(), rI--, 0 === rI)
            for (const II of [...mI]) II()
        };
      return II.then(iI, iI), II
    }

    function gI() {
      return rI > 0
    }

    function wI(II) {
      return new Promise((JI => {
        let iI = !1;
        const pI = () => {
            iI || (iI = !0, clearTimeout(EI), mI.delete(pI), setTimeout(JI, 0))
          },
          EI = setTimeout(pI, II);
        0 !== rI ? mI.add(pI) : pI()
      }))
    }
  },
  42183: (II, JI, iI) => {
    iI.d(JI, {
      d: () => EI,
      g: () => mI
    });
    const pI = 2;

    function rI(II) {
      var JI;
      return !0 !== (null === II || void 0 === II ? void 0 : II.saveData) && !/2g$/.test(null !== (JI = null === II || void 0 === II ? void 0 : II.effectiveType) && void 0 !== JI ? JI : "")
    }

    function mI() {
      return rI(navigator.connection)
    }

    function EI(II) {
      return function(II, JI, iI) {
        return void 0 !== II && rI(II) && "cellular" !== II.type && (iI || void 0 !== JI && JI > 0 && JI <= pI)
      }(navigator.connection, navigator.hardwareConcurrency, II)
    }
  },
  42177: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      loadCharacterCustomisationUI: () => jJ,
      loadCharacterPreview: () => oJ,
      loadGameAheadOfCode: () => GJ,
      matchmakeAndPlay: () => SJ,
      matchmakeForAhead: () => mJ,
      setUpGame: () => fJ
    });
    var pI = iI(1604),
      rI = iI(765),
      mI = iI(12),
      EI = iI(7319),
      gI = iI(42183),
      wI = iI(1029),
      MI = iI(6603),
      uI = iI(5828),
      xI = iI(5848),
      kI = iI(5802),
      eI = iI(5853);
    var PI = iI(114),
      DI = iI(32),
      LI = iI(5850);
    const XI = "shaderPackListingCheckedAt",
      HI = 36e5;
    var qI = iI(784),
      hI = iI(448),
      ZI = iI(9670),
      KI = iI(441),
      yI = iI(42217),
      cI = iI(19),
      nI = iI(1592),
      CI = iI(2485),
      FI = iI(2315),
      NI = iI(2536),
      AI = iI(6089),
      VI = iI(1821),
      bI = iI(1829),
      WI = iI(2066),
      GI = iI(1574),
      jI = iI(42192),
      oI = iI(9660),
      fI = iI(2394),
      sI = iI(10003),
      tI = iI(6534),
      SI = iI(12666),
      TI = iI(42205),
      dI = iI(12673),
      aI = iI(955),
      OI = iI(1015),
      YI = iI(12658),
      RI = iI(1795),
      QI = iI(2460);
    const UI = {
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
      lI = new Set([...oI.e, "seat_timeout"]);

    function vI(II, JI) {
      if (!II.isError() || JI.direct || JI.review) return null;
      const {
        code: iI,
        debugResult: pI
      } = II.asError(), {
        lJ: mI,
        gameRefused: EI,
        rematch: gI,
        gameServerUnreachable: wI,
        joinFailure: MI,
        error: uI
      } = pI;
      return !0 === mI || !0 === EI || !0 === gI ? null : iI === rI.n.REQUEST_TO_MATCHMAKING ? (0, QI.f)(uI) && !JI.updateRejoin && !0 !== pI.serverWaitEnded ? "matchmake" : null : iI !== rI.n.CONNECT_TO_GAME_SERVER || void 0 === MI ? null : "refused" === MI.at ? MI.code === aI.e.lobbyIsFull.code && JI.quickPlay ? "place_gone" : null : void 0 !== wI && lI.has(MI.at) ? "timedOut" === wI ? "timeout" : "network" : null
    }
    const zI = {
      readFlag: () => (0, RI.j)(OI.c, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: oI.i,
      reportFailure: YI.f,
      reportOutcome: CI.s,
      now: () => performance.now()
    };
    async function BI(II, JI, iI) {
      var pI;
      let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : zI;
      const mI = await II(!1),
        EI = vI(mI, JI);
      if (null === EI || !0 === (null === (pI = JI.matchmadeAgain) || void 0 === pI ? void 0 : pI.call(JI))) return mI;
      rI.reportFailure(mI);
      const gI = rI.now();
      if (!await async function(II, JI, iI, pI) {
          const {
            route: rI
          } = iI;
          if (JI.aborted || iI.pageHidden() || rI.holdsAlias() || rI.aliasFailurePending() || !rI.hasAutoRetry()) return !1;
          let mI = await iI.readFlag();
          if (!1 === mI || JI.aborted) return !1;
          if (!await rI.waitToRetry(JI) || iI.pageHidden()) return !1;
          if (null === mI) {
            if (mI = await iI.readFlag(), JI.aborted) return !1;
            null === mI && iI.reportOutcome(UI[II].unreadable, iI.now() - pI)
          }
          return !0 === mI && !iI.pageHidden() && rI.takeAutoRetry()
        }(EI, iI, rI, gI)) return mI;
      console.log(`Joining again after a ${EI} failure`);
      const wI = await II(!0);
      return iI.aborted ? wI.isError() ? mI : wI : wI.isError() && !(0, YI.b)(wI.asError().debugResult) ? wI : (rI.reportOutcome(wI.isError() ? UI[EI].failed : UI[EI].ok, rI.now() - gI), wI.isError() && function(II, JI) {
        return null !== vI(II, {
          ...JI,
          updateRejoin: !1
        }) || !0 === II.asError().debugResult.rematch
      }(wI, JI) ? mI : wI)
    }

    function IJ(II) {
      null !== II && oI.i.afterAliasJoinLeft(performance.now() - II)
    }

    function JJ() {
      return pI.c.errorWithCode("Left the game while it loaded", rI.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        lJ: !0
      })
    }

    function iJ(II, JI, iI, pI, rI) {
      const mI = pJ(II);
      !(0, qI.G)(mI) && (0, tI.h)() && WI.e.getLobbyKnownPlayers(iI, JI, mI).then((II => {
        !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)(II.knownPlayers, rI)
      })).catch((II => {
        console.warn("Couldn't read the lobby's friends and network players", II), !0 !== (null === pI || void 0 === pI ? void 0 : pI.aborted) && (0, tI.i)([], rI)
      }))
    }

    function pJ(II) {
      return II instanceof hI.d ? II.getLobbyName() : II
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const rJ = 1e4;

    function mJ(II, JI, iI, mI) {
      let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        gI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EI,
        wI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, FI.l)();
      const uI = performance.now();
      return (0, TI.f)(async function(II, JI, iI, mI) {
        let EI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          gI = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          wI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          MI = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, qI.G)(II) && !(II instanceof hI.d) && II.length > KI.y) return console.error("Invalid lobby ID:", II), pI.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", rI.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let uI = (0, tI.e)(EI);
        const xI = () => {
          (0, tI.g)(uI) && (0, tI.e)(gI)
        };
        wI && iJ(II, JI, iI, mI, uI);
        return await WI.e.matchmakePlayer(iI, II, JI, (0, jI.b)(), MI, (0, bI.j)()).then((rI => {
          if (!1 === rI.succeeded) return xI(), (0, dI.f)(rI.failReason, rI.retryAfterMs);
          const {
            gameServerHost: EI,
            lobbyName: gI,
            gameNameWithVariation: MI
          } = rI, kI = pJ(II);
          if (void 0 !== rI.knownPlayers || (0, qI.G)(kI)) {
            var eI;
            (0, tI.i)(null !== (eI = rI.knownPlayers) && void 0 !== eI ? eI : [], uI)
          } else {
            ((0, KI.$)(kI) !== (0, KI.$)(gI) || !(0, KI.s)(gI) && (0, yI.e)(MI) !== (0, yI.e)(JI)) && !0 !== (null === mI || void 0 === mI ? void 0 : mI.aborted) && (0, tI.g)(uI) ? (uI = (0, tI.e)(), iJ(gI, MI, iI, mI, uI)) : !wI && !0 !== (null === mI || void 0 === mI ? void 0 : mI.aborted) && (0, tI.g)(uI) && iJ(II, JI, iI, mI, uI)
          }
          const PI = EJ(oI.i.hostFor(EI));
          return PI.isError() ? (xI(), PI.asError().forward()) : pI.c.value({
            endpoint: PI.getValue(),
            gameNameWithVariation: MI,
            lobbyName: gI
          })
        })).catch((II => (console.error("Bad response from the matchmaking server:", II), xI(), (0, dI.i)(II))))
      }(II, JI, iI, mI, gI, EI, wI, MI).then((II => ({
        result: II,
        at: performance.now(),
        askedAt: uI
      }))))
    }

    function EJ(II) {
      const JI = GI.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(II);
      return JI.isError() ? pI.c.errorWithCode(JI.asError().message, rI.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : pI.c.value(JI.getValue())
    }
    window.leaveGame = () => {
      (0, bI.l)("/")
    };
    var gJ = iI(2706),
      wJ = iI(453),
      MJ = iI(42223),
      uJ = iI(2424),
      xJ = iI(2228),
      kJ = iI(2651),
      eJ = iI(1432);

    function PJ() {
      return !1 !== gJ.d.get("canCustomiseChar")
    }
    let DJ = !1;
    var LJ = iI(7322),
      XJ = iI(1612),
      HJ = iI(976),
      qJ = iI(42225),
      hJ = iI(1737),
      ZJ = iI(12653);
    let KJ = !1;

    function yJ() {
      return {
        joinStarted: EI.b,
        language: XJ.i.get().getCurrentLanguageCode()
      }
    }

    function cJ() {
      return new Promise((II => {
        (0, LJ.r)(II)
      }))
    }

    function nJ() {
      (0, EI.b)() || (0, ZJ.loadWasmPlayAhead)().catch((II => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", II)
      }))
    }

    function CJ(II) {
      KJ || (0, qJ.b)({
        step: "skip",
        reason: II
      })
    }

    function FJ() {
      (0, EI.b)() ? CJ("join_first"): (0, ZJ.importClientLoad)().then((async II => {
        if ((0, EI.b)()) return void CJ("join_first");
        KJ = !0, (0, hJ.r)("prefetch");
        const JI = II.startLoadAheadOfJoin(yJ());
        (0, HJ.b)((() => {
          (0, EI.b)() || II.probeWebgl2AheadOfJoin()
        })), await JI, (0, HJ.b)(nJ)
      }), (II => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", II), CJ("chunk_failed")
      }))
    }
    var NJ = iI(6468),
      AJ = iI(1309),
      VJ = iI(1488);

    function bJ() {
      VJ.userContextManager.getCurrentUserContext().then((II => {
        II.markTrafficCodeWanted()
      }), (() => {}))
    }
    let WJ = null;

    function GJ(II, JI) {
      (WJ ??= (0, RI.j)(OI.v).then((II => !0 === II), (() => !1)), WJ).then((async iI => {
        if (!iI || !JI()) return;
        const pI = await (0, ZJ.loadWasmPlay)();
        JI() && pI.loadGameAheadOfCode(II, JI)
      })).catch((() => {}))
    }

    function jJ() {
      return Promise.all([iI.e(266), iI.e(303)]).then((() => iI(56094)))
    }

    function oJ() {
      return iI.e(266).then((() => iI(56098)))
    }
    async function fJ() {
      return await async function() {
        if ((0, LJ.d)()) {
          if ((0, gI.g)()) try {
            await (0, LJ.o)("wasm loads ahead");
            const II = await (0, ZJ.importClientLoad)();
            KJ = !0, await Promise.race([II.startLoadAheadOfJoin(yJ()), cJ()]), await (0, LJ.o)("wasm previews");
            const {
              pagePreviews: JI
            } = await Promise.all([iI.e(211), iI.e(110), iI.e(292), iI.e(125), iI.e(310), iI.e(290), iI.e(190), iI.e(130), iI.e(291), iI.e(115), iI.e(61), iI.e(189), iI.e(313), iI.e(87)]).then((() => iI(56113)));
            JI().prefetch((0, LJ.d)() ? LJ.o : void 0)
          } catch (II) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", II)
          }
          await cJ()
        }
      }(), (0, ZJ.loadWasmPreviews)()
    }
    DJ || (DJ = !0, document.addEventListener("keydown", (II => {
      ! function(II, JI) {
        var iI, pI, rI;
        if (!mI.d.get("isKeydownEnabled") || II.repeat || (0, uJ.d)(II)) return;
        if ("Escape" !== II.key && (0, uJ.g)(II.target)) return;
        const EI = II.code;
        "Escape" === II.key ? (0, xJ.i)(II) : null !== (iI = kJ.B.OpenSettings) && void 0 !== iI && iI.includes(EI) ? eJ.b ? (0, xJ.Q)(II) : (0, xJ.S)(II, wJ.r.SETTINGS) : null !== (pI = kJ.B.OpenCharacterCustomization) && void 0 !== pI && pI.includes(EI) ? (0, MJ.e)() || (0, xJ.S)(II, wJ.r.CUSTOMISATION, JI()) : null !== (rI = kJ.B.ShowDebugOverlay) && void 0 !== rI && rI.includes(EI) && mI.d.set({
          showDebugOverlay: !mI.d.get("showDebugOverlay")
        })
      }(II, PJ)
    }))), (0, gI.g)() ? (0, hJ.g)((() => {
      (0, MI.g)(FJ)
    })) : CJ("save_data");
    const sJ = mI.d.get("router");
    null === sJ ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function II(JI) {
        if ((0, AJ.d)(JI.state.location.pathname)) return bJ(), void(0, ZJ.loadWasmPlay)().catch((() => {}));
        const iI = JI.subscribe((pI => {
          (0, AJ.d)(pI.location.pathname) && (iI(), bJ(), (0, NJ.i)().then((() => {
            II(JI)
          })))
        }))
      }(sJ),
      function() {
        const {
          canUseShaderPacks: II
        } = PI.featureFlags.settings;
        var JI, pI;
        (0, xI.j)(II) && !(0, xI.g)(II) && (JI = DI.g.getItem(XI), pI = Date.now(), "number" !== typeof JI || pI < JI || pI - JI >= HI) && (0, MI.g)((() => {
          (async function() {
            if ("landingPage" !== mI.d.get("gameState")) return;
            const II = await (0, LI.i)();
            if (void 0 === (null === II || void 0 === II ? void 0 : II.listing)) return;
            DI.g.setItem(XI, Date.now());
            const {
              followListingUpdates: JI
            } = await Promise.all([iI.e(110), iI.e(187), iI.e(186), iI.e(142)]).then((() => iI(56104)));
            await JI(II, II.listing) || DI.g.removeItem(XI)
          })().catch((II => {
            console.error("Failed to check the shader pack listing for an update", II)
          }))
        }))
      }(), kI.shaderPackPage.prefetchHint() && (0, gI.g)() && (0, MI.g)((() => {
        (0, EI.b)() || (0, uI.b)() || (0, eI.shaderPackPresetTestUndecided)() || (0, eI.shaderPackPresetTestLeftHere)() || (0, wI.b)() || ((0, xI.b)(!0), kI.shaderPackPage.loadAhead().finally((() => {
          (0, xI.b)(!1)
        })))
      }));
    const tJ = function(II) {
      const JI = function(II) {
        return async function(JI, iI, mI, EI, gI, wI, MI) {
          let {
            retrying: uI,
            state: xI
          } = JI;
          const kI = uI ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let eI, PI = performance.now();
          wI.addEventListener("abort", (() => {
            (0, tI.e)()
          }), {
            once: !0
          });
          const {
            serverWait: DI
          } = xI, LI = function() {
            let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return mJ(iI, mI, gI, wI, II, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : II, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, qI.G)(EI)) {
            if (wI.aborted) return JJ();
            const II = iI instanceof hI.d || uI ? null : (0, SI.j)((0, SI.f)(iI, mI));
            let JI = await (null !== II && void 0 !== II ? II : LI(!1, uI)),
              pI = null === II ? JI : null;
            if (null !== II && performance.now() - JI.at > rJ && !wI.aborted) {
              const II = await LI(!0);
              pI = II, II.result.isError() && !JI.result.isError() || (JI = II)
            }
            const rI = await (0, dI.m)(JI, (II => LI(!1, !1, !0, II)), DI);
            if (null === rI) return JJ();
            rI !== JI && (pI = rI), null !== pI && (null === kI || void 0 === kI || kI.markAnswer("own", pI)), JI = rI;
            const EI = JI.result;
            if (PI = JI.at, wI.aborted || AI.f.matchmakingEnded(EI.isError() ? null : JI.at), EI.isError()) {
              const II = EI.asError();
              return console.log("Join room did not succeed, reason:", II.message), II.forward()
            }
            eI = EI.getValue(), oI.i.afterMatchmade(eI.endpoint)
          } else {
            AI.f.skipPlayWait(), iJ(iI, mI, gI, wI, (0, tI.e)());
            const II = EJ(EI.replace("https://", "").replace("http://", ""));
            if (II.isError()) return II.asError().forward();
            eI = {
              endpoint: II.getValue(),
              gameNameWithVariation: mI,
              lobbyName: iI instanceof hI.d ? iI.getLobbyName() : iI
            }
          }
          if (wI.aborted) return JJ();
          console.log(`Connecting to ${eI.gameNameWithVariation} in lobby ${eI.lobbyName} on game server ${eI.endpoint}`), cI.p.Mx("matchmakeAndPlayStepCompleted", {
            step: rI.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, CI.j)((0, qI.G)(EI) ? kI : null), xI.loadStartMarked || (NI.b.markGameLoadStart((0, fI.d)()), xI.loadStartMarked = !0), (0, bI.s)({
            websocketUrl: eI.endpoint,
            gameNameWithVariation: eI.gameNameWithVariation,
            lobbyName: eI.lobbyName
          }), cI.p.Mx("loadingScreenState", "loadingPage:loadingGame");
          const XI = async () => {
            const II = await async function(II, JI, iI) {
              const pI = await (0, dI.m)(await II(!1, !1), (JI => II(!0, JI)), iI);
              if (null === pI) return JJ();
              const rI = pI.result;
              if (!rI.isError() && !JI.aborted) {
                const {
                  endpoint: II,
                  gameNameWithVariation: JI,
                  lobbyName: iI
                } = rI.getValue();
                (0, bI.s)({
                  websocketUrl: II,
                  gameNameWithVariation: JI,
                  lobbyName: iI
                })
              }
              return rI
            }(((II, JI) => LI(!1, !0, II, JI)), wI, DI);
            return II.isError() || (eI = II.getValue(), PI = performance.now()), II
          }, HI = !(0, qI.G)(EI), KI = JI => II({
            place: eI,
            userContext: gI,
            direct: HI,
            matchedAt: PI,
            rematch: XI
          }, JI), yI = () => (0, ZI.q)(new URL(eI.endpoint).hostname), FI = yI() ? performance.now() : null, WI = HI ? {
            result: await KI(wI),
            blockedAt: null,
            failureChecked: !1
          } : await async function(II, JI, iI) {
            const pI = new nI.d(iI),
              rI = new AbortController;
            let mI = null,
              EI = !1,
              gI = null;
            const wI = oI.i.checkStalledJoin(II, rI.signal, (() => EI)).then((II => {
              gI = II, "blocked" === II && (mI = performance.now(), pI.controller.abort())
            }));
            try {
              const II = await JI(pI.signal);
              return EI = II.isError() && void 0 !== II.asError().debugResult.gameServerUnreachable, rI.abort(), EI && await wI, {
                result: II,
                blockedAt: mI,
                failureChecked: "reported" === gI
              }
            } finally {
              rI.abort(), pI.unfollow()
            }
          }(eI.endpoint, KI, wI);
          let GI = null !== FI && void 0 !== FI ? FI : WI.blockedAt,
            jI = WI.result;
          const TI = () => null === GI ? null : performance.now() - GI,
            aI = jI.isError() && !0 === jI.asError().debugResult.rematch,
            OI = aI && !uI;
          let YI = null;
          if (!jI.isError() || HI || wI.aborted || aI || null !== WI.blockedAt || WI.failureChecked || (YI = await oI.i.afterJoinFailed(eI.endpoint, jI.asError().debugResult, TI())), jI.isError() && !HI && ("reroute" === YI || !wI.aborted && (OI || null !== WI.blockedAt))) {
            if (aI || (GI ??= performance.now(), cI.p.Mx("gameServerRouteSwitched")), wI.aborted) return IJ(GI), JJ();
            console.log("Matchmaking again"), xI.matchmadeAgain = !0;
            const II = await XI();
            if (II.isError()) return II.asError().forward();
            if (wI.aborted) return IJ(GI), JJ();
            jI = await KI(wI), YI = null, !jI.isError() || wI.aborted || aI && !yI() || (YI = await oI.i.afterJoinFailed(eI.endpoint, jI.asError().debugResult, TI()))
          }
          if (jI.isError() && "retry" === YI && !wI.aborted && oI.i.takeAutoRetry()) {
            if (!await oI.i.waitToRetry(wI)) return JJ();
            console.log("Joining through Cloudflare again"), xI.matchmadeAgain = !0;
            const II = await XI();
            if (wI.aborted) return JJ();
            if (II.isError()) return oI.i.afterAutoRetryFailed(null), jI.asError().forward();
            if (jI = await KI(wI), jI.isError() && !wI.aborted) {
              const II = jI.asError().debugResult;
              await oI.i.afterJoinFailed(eI.endpoint, II, null), oI.i.afterAutoRetryFailed(II)
            } else if (!jI.isError()) {
              var RI;
              oI.i.afterAutoRetryJoined(null !== (RI = TI()) && void 0 !== RI ? RI : 0)
            }
          }
          return jI.isError() ? (!0 === jI.asError().debugResult.lJ && wI.aborted && IJ(GI), jI.asError().forward()) : (oI.i.afterJoined(eI.endpoint), cI.p.Mx("joinedGame", {
            gameNameWithVariation: eI.gameNameWithVariation,
            lobbyName: eI.lobbyName
          }), (0, VI.W)(), (0, sI.f)(), pI.c.value({
            gameNameWithVariation: eI.gameNameWithVariation,
            lobbyName: eI.lobbyName
          }))
        }
      }(II);
      return function() {
        for (var II = arguments.length, iI = new Array(II), pI = 0; pI < II; pI++) iI[pI] = arguments[pI];
        const [rI, , mI, , EI, gI] = iI, wI = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new dI.b(EI, (II => {
            cI.p.Mx("waitingForServer", II)
          }))
        };
        return BI((II => JI({
          retrying: II,
          state: wI
        }, ...iI)), {
          direct: !(0, qI.G)(mI),
          quickPlay: (0, qI.G)(rI),
          updateRejoin: gI,
          review: (0, bI.j)(),
          matchmadeAgain: () => wI.matchmadeAgain
        }, EI)
      }
    }((async function(II, JI) {
      let {
        place: iI,
        userContext: mI,
        direct: EI,
        matchedAt: gI,
        rematch: wI
      } = II;
      const MI = EI ? 1 / 0 : gI;
      let uI;
      try {
        uI = await (0, ZJ.loadWasmPlay)()
      } catch (xI) {
        return console.error("The wasm client did not load:", xI), (0, bI.s)({
          websocketUrl: null
        }), pI.c.errorWithCode(String(xI), rI.n.CONNECT_TO_GAME_SERVER, {
          error: xI,
          severity: JI.aborted ? "low" : "medium",
          lJ: JI.aborted
        })
      }
      return uI.playWasmGame({
        userContext: mI,
        place: iI,
        matchedAt: MI,
        rematch: wI
      }, JI)
    }));

    function SJ() {
      return (0, ZJ.loadWasmPlay)().catch((() => {})), tJ(...arguments)
    }
  },
  9660: (II, JI, iI) => {
    iI.d(JI, {
      e: () => uI,
      i: () => eI
    });
    var pI = iI(9670),
      rI = iI(32),
      mI = iI(870),
      EI = iI(1592),
      gI = iI(2549),
      wI = iI(9666),
      MI = iI(2485);
    const uI = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      xI = "gameServerRoute";
    async function kI(II) {
      if (!II.ok) {
        const JI = await II.text().catch((() => ""));
        return 403 === II.status && JI === pI.e ? "ipv6Refused" : "other"
      }
      const JI = await II.json().catch((() => null));
      return "object" === typeof JI && null !== JI && Number.isFinite(JI.version) ? "ours" : "other"
    }
    const eI = new class {
      constructor(II) {
        this.deps = II, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(II) {
        return (0, pI.u)(II) && this.holdsAlias() ? (0, pI.i)(II) : II
      }
      async afterJoinFailed(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const rI = new URL(II).hostname;
        return (0, pI.q)(rI) ? await this.afterAliasJoinFailed(rI, JI, iI) : void 0 !== JI.gameServerUnreachable && this.checksJoinsTo(rI) && this.settle(await this.check(rI)) ? "reroute" : null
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
      async waitToRetry(II) {
        const JI = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(JI, II).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(II) {
        this.deps.enabled && this.deps.qx("game_server_route", "cf_retry_joined", II)
      }
      afterAutoRetryFailed(II) {
        if (!this.deps.enabled) return;
        if (null === II) return void this.deps.qx("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: JI
        } = II;
        void 0 === JI ? this.deps.qx("game_server_route", "cf_retry_failed:other", 0) : "refused" === JI.at ? this.deps.qx("game_server_route", "cf_retry_failed:refused", JI.code) : this.deps.qx("game_server_route", `cf_retry_failed:${JI.at}`, JI.code)
      }
      afterMatchmade(II) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const JI = (0, pI.q)(new URL(II).hostname);
        this.deps.qx("game_server_route", JI ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(II, JI, iI) {
        const pI = new URL(II).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(pI) || !await this.deps.seatLegs.whenSlow(JI)) return null;
        const rI = this.deps.seatLegs.answered,
          mI = await this.check(pI);
        return iI() ? this.settle(mI) ? "blocked" : "reported" : "blocked" !== mI.outcome || JI.aborted || this.deps.seatLegs.answered !== rI ? null : (this.settle(mI), "blocked")
      }
      afterAliasJoinLeft(II) {
        this.deps.enabled && this.deps.qx("game_server_route", "cf_join_left", II)
      }
      afterJoined(II) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const JI = new URL(II).hostname,
          iI = (0, pI.q)(JI);
        if (iI) this.deps.qx("game_server_route", "cf_join", 0);
        else if (!(0, pI.u)(JI) || this.deps.random() >= .01) return;
        const rI = iI ? (0, pI.m)(JI) : JI;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(rI, "direct", "direct_failed"), await this.reportRtt((0, pI.i)(rI), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(II, JI, iI) {
        var pI;
        let {
          gameServerUnreachable: rI,
          joinFailure: mI
        } = JI;
        return void 0 === mI ? null : "refused" === mI.at ? (this.deps.qx("game_server_route", "cf_join_refused", mI.code), null) : (this.deps.qx("game_server_route", `cf_join_failed:${mI.at}`, mI.code), null !== iI && this.deps.qx("game_server_route", "cf_failed_since_route", iI), this.aliasFailedAt = this.deps.now(), void 0 === rI ? null : "cloudflare" === (null === (pI = this.stored()) || void 0 === pI ? void 0 : pI.route) && "ours" === (await this.probeHost(II)).answer ? "cloudflare" === this.heldRoute() && uI.has(mI.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(II) {
        return (0, pI.u)(II) && "direct" !== this.heldRoute()
      }
      settle(II) {
        let {
          outcome: JI,
          cfMs: iI
        } = II;
        return this.deps.qx("game_server_route", JI, iI), "blocked" === JI && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(II) {
        const JI = this.probeHost((0, pI.i)(II));
        if ("none" !== (await this.probeHost(II)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: iI,
          ms: rI
        } = await JI;
        return "ours" !== iI && "ipv6Refused" !== iI ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(II)).answer ? {
          outcome: "direct_reachable",
          cfMs: rI
        } : {
          outcome: "ipv6Refused" === iI ? "blocked_ipv6" : "blocked",
          cfMs: rI
        }
      }
      async reportRtt(II, JI, iI) {
        const pI = "ours" === (await this.probeHost(II)).answer ? await this.probeHost(II) : null;
        "ours" === (null === pI || void 0 === pI ? void 0 : pI.answer) ? this.deps.qx("game_server_rtt", JI, pI.ms): this.deps.qx("game_server_rtt", iI, 0)
      }
      probeHost(II) {
        return this.deps.probe(`https://${II}/version`, 8e3)
      }
      stored() {
        return function(II) {
          if ("object" !== typeof II || null === II) return null;
          const {
            route: JI,
            until: iI
          } = II;
          return "cloudflare" !== JI && "direct" !== JI || "number" !== typeof iI ? null : {
            route: JI,
            until: iI
          }
        }(this.deps.storage.getItem(xI))
      }
      heldRoute() {
        const II = this.stored();
        return null !== II && II.until > this.deps.now() ? II.route : null
      }
      store(II) {
        this.deps.storage.setItem(xI, II)
      }
    }({
      storage: rI.g,
      probe: async function(II, JI) {
        const iI = performance.now(),
          pI = await (0, EI.q)(II, {
            cache: "no-store"
          }, JI, (async II => {
            const JI = Math.round(performance.now() - iI);
            return {
              answer: await kI(II),
              ms: JI
            }
          }));
        return null !== pI && void 0 !== pI ? pI : {
          answer: "none",
          ms: 0
        }
      },
      qx: MI.C,
      enabled: !(0, mI.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: II => new Promise((JI => {
        setTimeout(JI, II)
      })),
      sleep: gI.c,
      seatLegs: wI.g
    })
  },
  42197: (II, JI, iI) => {
    iI.d(JI, {
      b: () => kI,
      d: () => uI,
      e: () => eI,
      g: () => xI
    });
    var pI = iI(468),
      rI = iI(1167),
      mI = iI(1265),
      EI = iI(32);
    const gI = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      wI = "playSessionGameNameWithVariation",
      MI = "wasMatchmakePlayer";

    function uI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
      (0, mI.j)(II, gI)
    }

    function xI() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).setItem(MI, !0)
    }

    function kI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k;
      return (0, mI.d)(II, gI)
    }

    function eI(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EI.k;
      const iI = (0, mI.d)(JI, gI),
        uI = function(II) {
          const JI = II.getItem(wI);
          return "string" !== typeof JI ? null : JI
        }(JI),
        xI = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).getItem(MI)
        }(JI);
      let kI;
      return kI = null !== iI && null !== uI && (0, mI.g)(JI, gI) && function(II, JI, iI) {
          const rI = (0, pI.Xb)(II),
            mI = (0, pI.Xb)(JI),
            EI = (0, pI.Rb)(II),
            gI = (0, pI.Rb)(JI);
          return !(rI !== mI || !iI) || rI === mI && EI === gI
        }(uI, II, xI) ? iI : (0, rI.e)(), (0, mI.m)(JI, gI, kI), JI.setItem(wI, II),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : EI.k).removeItem(MI)
        }(JI), kI
    }
  },
  42192: (II, JI, iI) => {
    iI.d(JI, {
      b: () => cI,
      e: () => nI
    });
    var pI = iI(792),
      rI = iI(139),
      mI = iI(1058),
      EI = iI(789),
      gI = iI(4012),
      wI = iI(468),
      MI = iI(800),
      uI = iI(2513),
      xI = iI(1702),
      kI = iI(7051),
      eI = iI(114),
      PI = iI(870),
      DI = iI(2421),
      LI = iI(822),
      XI = iI(42197),
      HI = iI(32),
      qI = iI(1259),
      hI = iI(2247),
      ZI = iI(1065),
      KI = iI(41839),
      yI = iI(1829);

    function cI() {
      var II, JI;
      return [...null !== (II = navigator.languages) && void 0 !== II ? II : [null !== (JI = navigator.language) && void 0 !== JI ? JI : "none"], "En-Gb"]
    }

    function nI(II, JI, iI, nI, CI) {
      const FI = (0, pI.k)(JI) ? (0, pI.y)(JI) : null,
        NI = II.isLoggedIn() && void 0 !== (0, rI.b)(mI.o, PI.siteUsed) ? (0, ZI.g)() : null,
        {
          review: AI
        } = (0, yI.c)(),
        VI = {
          cookies: (0, DI.getAllCookiesForGameNameWithVariation)(JI),
          isMobile: (0, eI.isMobile)(),
          isUsingCustomGameTexturePack: null !== FI && CI(FI),
          generalCookies: {
            joinDiscord: !!HI.g.getItem("DiscordPressed"),
            newGo: kI.c,
            ...(0, hI.i)(II.getMetricsCookies()),
            trafficCode: nI,
            compliance: eI.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, eI.getBrowserName)(),
            version: (0, eI.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, eI.getPlatformType)(),
            deviceType: (0, LI.b)()
          },
          isLoggedIn: II.isLoggedIn(),
          lobbyName: iI,
          languages: cI(),
          version: EI.c,
          siteUsed: PI.siteUsed,
          subsiteUsed: PI.subsiteUsed,
          playSessionId: (0, XI.e)(JI),
          visitSessionId: (0, qI.getVisitSessionId)(),
          clientReason: uI.r.reason,
          budgetBasis: (0, KI.i)(),
          utcOffsetMinutes: (0, gI.h)(),
          ...null !== xI.m && {
            diagClaim: xI.m.claimId
          },
          ...null !== NI && {
            webGpuLoss: NI
          },
          ...null !== AI && {
            review: AI
          }
        };
      return null !== FI && (0, wI.Nc)(FI) ? (VI.lobbyName = (0, pI.h)(FI, (0, pI.u)(JI), iI), {
        roomName: `classic_${MI.f}`,
        joinOptions: VI
      }) : {
        roomName: JI,
        joinOptions: VI
      }
    }
  },
  42225: (II, JI, iI) => {
    iI.d(JI, {
      b: () => rI
    });
    var pI = iI(1696);

    function rI(II) {
      const JI = Math.round(performance.now());
      if ("finish" === II.step) {
        const {
          tookMs: iI,
          ...rI
        } = II;
        (0, pI.logClientMeasurement)("wasm_load_ahead", {
          ms: JI,
          took: Math.round(iI)
        }, rI)
      } else(0, pI.logClientMeasurement)("wasm_load_ahead", {
        ms: JI
      }, II)
    }
  },
  9670: (II, JI, iI) => {
    iI.d(JI, {
      e: () => wI,
      i: () => rI,
      m: () => mI,
      q: () => EI,
      u: () => gI
    });
    const pI = "cf-";

    function rI(II) {
      return `${pI}${II}`
    }

    function mI(II) {
      return II.slice(pI.length)
    }

    function EI(II) {
      return II.startsWith(rI("game-server-"))
    }

    function gI(II) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(II)
    }
    const wI = "ipv6_unsupported"
  },
  42217: (II, JI, iI) => {
    iI.d(JI, {
      e: () => rI
    });
    var pI = iI(134);

    function rI(II) {
      var JI, iI;
      return null !== (JI = null === (iI = (0, pI.m)(II)) || void 0 === iI ? void 0 : iI.defaultListedVariation) && void 0 !== JI ? JI : II
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);