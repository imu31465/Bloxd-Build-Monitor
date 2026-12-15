export const id = 166;
export const ids = [166];
export const modules = {
  9622: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => dD
    });
    var kD = FD(105);
    const sD = "AW-16469618203",
      UD = !(0, kD.isMobileApp)();

    function xD() {
      UD && window.gtag("config", sD)
    }

    function dD() {
      UD && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${sD}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41869: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => UD,
      e: () => xD,
      i: () => dD
    });
    let kD = !1;
    const sD = [];

    function UD() {
      return kD
    }

    function xD(DD) {
      if (kD === DD) return !1;
      kD = DD;
      for (const JD of sD) JD();
      return !0
    }

    function dD(DD) {
      sD.push(DD)
    }
  },
  41851: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      g: () => xD,
      j: () => uD
    });
    var kD = FD(41857);
    let sD = 0;
    const UD = new Set;

    function xD(DD) {
      sD++;
      const JD = (0, kD.g)(),
        FD = () => {
          if (JD(), sD--, 0 === sD)
            for (const DD of [...UD]) DD()
        };
      return DD.then(FD, FD), DD
    }

    function dD() {
      return sD > 0
    }

    function uD(DD) {
      return new Promise((JD => {
        let FD = !1;
        const kD = () => {
            FD || (FD = !0, clearTimeout(xD), UD.delete(kD), setTimeout(JD, 0))
          },
          xD = setTimeout(kD, DD);
        0 !== sD ? UD.add(kD) : kD()
      }))
    }
  },
  41834: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => xD,
      f: () => UD
    });
    const kD = 2;

    function sD(DD) {
      var JD;
      return !0 !== (null === DD || void 0 === DD ? void 0 : DD.saveData) && !/2g$/.test(null !== (JD = null === DD || void 0 === DD ? void 0 : DD.effectiveType) && void 0 !== JD ? JD : "")
    }

    function UD() {
      return sD(navigator.connection)
    }

    function xD(DD) {
      return function(DD, JD, FD) {
        return void 0 !== DD && sD(DD) && "cellular" !== DD.type && (FD || void 0 !== JD && JD > 0 && JD <= kD)
      }(navigator.connection, navigator.hardwareConcurrency, DD)
    }
  },
  41832: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      loadCharacterCustomisationUI: () => EJ,
      loadCharacterPreview: () => YJ,
      loadGameAheadOfCode: () => KJ,
      matchmakeAndPlay: () => RJ,
      matchmakeForAhead: () => UJ,
      setUpGame: () => MJ
    });
    var kD = FD(1490),
      sD = FD(708),
      UD = FD(18),
      xD = FD(6976),
      dD = FD(41834),
      uD = FD(977),
      pD = FD(6320),
      zD = FD(5576),
      jD = FD(5589),
      tD = FD(5551),
      eD = FD(5601);
    var yD = FD(105),
      hD = FD(27),
      rD = FD(5597);
    const GD = "shaderPackListingCheckedAt",
      BD = 36e5;
    var LD = FD(723),
      SD = FD(412),
      fD = FD(9317),
      nD = FD(409),
      qD = FD(41866),
      ID = FD(22),
      cD = FD(1473),
      CD = FD(2547),
      ZD = FD(2176),
      VD = FD(2599),
      bD = FD(5828),
      TD = FD(1710),
      iD = FD(1725),
      mD = FD(1927),
      KD = FD(1455),
      ED = FD(41842),
      YD = FD(9308),
      MD = FD(2466),
      ND = FD(9622),
      aD = FD(6253),
      RD = FD(12315),
      HD = FD(41851),
      oD = FD(12317),
      gD = FD(870),
      vD = FD(953),
      PD = FD(12306),
      lD = FD(1689),
      OD = FD(2514);
    const QD = {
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
      XD = new Set([...YD.e, "seat_timeout"]);

    function wD(DD, JD) {
      if (!DD.isError() || JD.direct || JD.review) return null;
      const {
        code: FD,
        debugResult: kD
      } = DD.asError(), {
        yD: UD,
        gameRefused: xD,
        rematch: dD,
        gameServerUnreachable: uD,
        joinFailure: pD,
        error: zD
      } = kD;
      return !0 === UD || !0 === xD || !0 === dD ? null : FD === sD.g.REQUEST_TO_MATCHMAKING ? (0, OD.f)(zD) && !JD.updateRejoin && !0 !== kD.serverWaitEnded ? "matchmake" : null : FD !== sD.g.CONNECT_TO_GAME_SERVER || void 0 === pD ? null : "refused" === pD.at ? pD.code === gD.d.lobbyIsFull.code && JD.quickPlay ? "place_gone" : null : void 0 !== uD && XD.has(pD.at) ? "timedOut" === uD ? "timeout" : "network" : null
    }
    const WD = {
      readFlag: () => (0, lD.i)(vD.c, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: YD.f,
      reportFailure: PD.e,
      reportOutcome: CD.u,
      now: () => performance.now()
    };
    async function AD(DD, JD, FD) {
      var kD;
      let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : WD;
      const UD = await DD(!1),
        xD = wD(UD, JD);
      if (null === xD || !0 === (null === (kD = JD.matchmadeAgain) || void 0 === kD ? void 0 : kD.call(JD))) return UD;
      sD.reportFailure(UD);
      const dD = sD.now();
      if (!await async function(DD, JD, FD, kD) {
          const {
            route: sD
          } = FD;
          if (JD.aborted || FD.pageHidden() || sD.holdsAlias() || sD.aliasFailurePending() || !sD.hasAutoRetry()) return !1;
          let UD = await FD.readFlag();
          if (!1 === UD || JD.aborted) return !1;
          if (!await sD.waitToRetry(JD) || FD.pageHidden()) return !1;
          if (null === UD) {
            if (UD = await FD.readFlag(), JD.aborted) return !1;
            null === UD && FD.reportOutcome(QD[DD].unreadable, FD.now() - kD)
          }
          return !0 === UD && !FD.pageHidden() && sD.takeAutoRetry()
        }(xD, FD, sD, dD)) return UD;
      console.log(`Joining again after a ${xD} failure`);
      const uD = await DD(!0);
      return FD.aborted ? uD.isError() ? UD : uD : uD.isError() && !(0, PD.d)(uD.asError().debugResult) ? uD : (sD.reportOutcome(uD.isError() ? QD[xD].failed : QD[xD].ok, sD.now() - dD), uD.isError() && function(DD, JD) {
        return null !== wD(DD, {
          ...JD,
          updateRejoin: !1
        }) || !0 === DD.asError().debugResult.rematch
      }(uD, JD) ? UD : uD)
    }

    function DJ(DD) {
      null !== DD && YD.f.afterAliasJoinLeft(performance.now() - DD)
    }

    function JJ() {
      return kD.d.errorWithCode("Left the game while it loaded", sD.g.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        yD: !0
      })
    }

    function FJ(DD, JD, FD, kD, sD) {
      const UD = kJ(DD);
      !(0, LD.B)(UD) && (0, aD.f)() && mD.b.getLobbyKnownPlayers(FD, JD, UD).then((DD => {
        !0 !== (null === kD || void 0 === kD ? void 0 : kD.aborted) && (0, aD.j)(DD.knownPlayers, sD)
      })).catch((DD => {
        console.warn("Couldn't read the lobby's friends and network players", DD), !0 !== (null === kD || void 0 === kD ? void 0 : kD.aborted) && (0, aD.j)([], sD)
      }))
    }

    function kJ(DD) {
      return DD instanceof SD.h ? DD.getLobbyName() : DD
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const sJ = 1e4;

    function UJ(DD, JD, FD, UD) {
      let xD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        dD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xD,
        uD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        pD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, ZD.h)();
      const zD = performance.now();
      return (0, HD.g)(async function(DD, JD, FD, UD) {
        let xD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dD = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          uD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          pD = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, LD.B)(DD) && !(DD instanceof SD.h) && DD.length > nD.M) return console.error("Invalid lobby ID:", DD), kD.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", sD.g.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let zD = (0, aD.d)(xD);
        const jD = () => {
          (0, aD.e)(zD) && (0, aD.d)(dD)
        };
        uD && FJ(DD, JD, FD, UD, zD);
        return await mD.b.matchmakePlayer(FD, DD, JD, (0, ED.c)(), pD, (0, iD.l)()).then((sD => {
          if (!1 === sD.succeeded) return jD(), (0, oD.e)(sD.failReason, sD.retryAfterMs);
          const {
            gameServerHost: xD,
            lobbyName: dD,
            gameNameWithVariation: pD
          } = sD, tD = kJ(DD);
          if (void 0 !== sD.knownPlayers || (0, LD.B)(tD)) {
            var eD;
            (0, aD.j)(null !== (eD = sD.knownPlayers) && void 0 !== eD ? eD : [], zD)
          } else {
            ((0, nD.jb)(tD) !== (0, nD.jb)(dD) || !(0, nD.z)(dD) && (0, qD.e)(pD) !== (0, qD.e)(JD)) && !0 !== (null === UD || void 0 === UD ? void 0 : UD.aborted) && (0, aD.e)(zD) ? (zD = (0, aD.d)(), FJ(dD, pD, FD, UD, zD)) : !uD && !0 !== (null === UD || void 0 === UD ? void 0 : UD.aborted) && (0, aD.e)(zD) && FJ(DD, JD, FD, UD, zD)
          }
          const yD = xJ(YD.f.hostFor(xD));
          return yD.isError() ? (jD(), yD.asError().forward()) : kD.d.value({
            endpoint: yD.getValue(),
            gameNameWithVariation: pD,
            lobbyName: dD
          })
        })).catch((DD => (console.error("Bad response from the matchmaking server:", DD), jD(), (0, oD.g)(DD))))
      }(DD, JD, FD, UD, dD, xD, uD, pD).then((DD => ({
        result: DD,
        at: performance.now(),
        askedAt: zD
      }))))
    }

    function xJ(DD) {
      const JD = KD.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(DD);
      return JD.isError() ? kD.d.errorWithCode(JD.asError().message, sD.g.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : kD.d.value(JD.getValue())
    }
    window.leaveGame = () => {
      (0, iD.n)("/")
    };
    var dJ = FD(2742),
      uJ = FD(414),
      pJ = FD(41869),
      zJ = FD(2484),
      jJ = FD(2088),
      tJ = FD(2686),
      eJ = FD(1331);

    function yJ() {
      return !1 !== dJ.e.get("canCustomiseChar")
    }
    let hJ = !1;
    var rJ = FD(6980),
      GJ = FD(1495),
      BJ = FD(892),
      LJ = FD(41872),
      SJ = FD(1628),
      fJ = FD(12295);
    let nJ = !1;

    function qJ() {
      return {
        joinStarted: xD.b,
        language: GJ.g.get().getCurrentLanguageCode()
      }
    }

    function IJ() {
      return new Promise((DD => {
        (0, rJ.q)(DD)
      }))
    }

    function cJ() {
      (0, xD.b)() || (0, fJ.loadWasmPlayAhead)().catch((DD => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", DD)
      }))
    }

    function CJ(DD) {
      nJ || (0, LJ.c)({
        step: "skip",
        reason: DD
      })
    }

    function ZJ() {
      (0, xD.b)() ? CJ("join_first"): (0, fJ.importClientLoad)().then((async DD => {
        if ((0, xD.b)()) return void CJ("join_first");
        nJ = !0, (0, SJ.m)("prefetch");
        const JD = DD.startLoadAheadOfJoin(qJ());
        (0, BJ.d)((() => {
          (0, xD.b)() || DD.probeWebgl2AheadOfJoin()
        })), await JD, (0, BJ.d)(cJ)
      }), (DD => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", DD), CJ("chunk_failed")
      }))
    }
    var VJ = FD(6184),
      bJ = FD(1232),
      TJ = FD(1393);

    function iJ() {
      TJ.userContextManager.getCurrentUserContext().then((DD => {
        DD.markTrafficCodeWanted()
      }), (() => {}))
    }
    let mJ = null;

    function KJ(DD, JD) {
      (mJ ??= (0, lD.i)(vD.r).then((DD => !0 === DD), (() => !1)), mJ).then((async FD => {
        if (!FD || !JD()) return;
        const kD = await (0, fJ.loadWasmPlay)();
        JD() && kD.loadGameAheadOfCode(DD, JD)
      })).catch((() => {}))
    }

    function EJ() {
      return Promise.all([FD.e(265), FD.e(297)]).then((() => FD(55379)))
    }

    function YJ() {
      return FD.e(265).then((() => FD(55388)))
    }
    async function MJ() {
      return await async function() {
        if ((0, rJ.g)()) {
          if ((0, dD.f)()) try {
            await (0, rJ.p)("wasm loads ahead");
            const DD = await (0, fJ.importClientLoad)();
            nJ = !0, await Promise.race([DD.startLoadAheadOfJoin(qJ()), IJ()]), await (0, rJ.p)("wasm previews");
            const {
              pagePreviews: JD
            } = await Promise.all([FD.e(206), FD.e(107), FD.e(287), FD.e(122), FD.e(305), FD.e(284), FD.e(185), FD.e(127), FD.e(285), FD.e(110), FD.e(59), FD.e(184), FD.e(308), FD.e(85)]).then((() => FD(55393)));
            JD().prefetch((0, rJ.g)() ? rJ.p : void 0)
          } catch (DD) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", DD)
          }
          await IJ()
        }
      }(), (0, fJ.loadWasmPreviews)()
    }
    hJ || (hJ = !0, document.addEventListener("keydown", (DD => {
      ! function(DD, JD) {
        var FD, kD, sD;
        if (!UD.e.get("isKeydownEnabled") || DD.repeat || (0, zJ.e)(DD)) return;
        if ("Escape" !== DD.key && (0, zJ.g)(DD.target)) return;
        const xD = DD.code;
        "Escape" === DD.key ? (0, jJ.j)(DD) : null !== (FD = tJ.t.OpenSettings) && void 0 !== FD && FD.includes(xD) ? eJ.b ? (0, jJ.T)(DD) : (0, jJ.W)(DD, uJ.n.SETTINGS) : null !== (kD = tJ.t.OpenCharacterCustomization) && void 0 !== kD && kD.includes(xD) ? (0, pJ.b)() || (0, jJ.W)(DD, uJ.n.CUSTOMISATION, JD()) : null !== (sD = tJ.t.ShowDebugOverlay) && void 0 !== sD && sD.includes(xD) && UD.e.set({
          showDebugOverlay: !UD.e.get("showDebugOverlay")
        })
      }(DD, yJ)
    }))), (0, dD.f)() ? (0, SJ.e)((() => {
      (0, pD.f)(ZJ)
    })) : CJ("save_data");
    const NJ = UD.e.get("router");
    null === NJ ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function DD(JD) {
        if ((0, bJ.f)(JD.state.location.pathname)) return iJ(), void(0, fJ.loadWasmPlay)().catch((() => {}));
        const FD = JD.subscribe((kD => {
          (0, bJ.f)(kD.location.pathname) && (FD(), iJ(), (0, VJ.g)().then((() => {
            DD(JD)
          })))
        }))
      }(NJ),
      function() {
        const {
          canUseShaderPacks: DD
        } = yD.featureFlags.settings;
        var JD, kD;
        (0, jD.m)(DD) && !(0, jD.k)(DD) && (JD = hD.h.getItem(GD), kD = Date.now(), "number" !== typeof JD || kD < JD || kD - JD >= BD) && (0, pD.f)((() => {
          (async function() {
            if ("landingPage" !== UD.e.get("gameState")) return;
            const DD = await (0, rD.i)();
            if (void 0 === (null === DD || void 0 === DD ? void 0 : DD.listing)) return;
            hD.h.setItem(GD, Date.now());
            const {
              followListingUpdates: JD
            } = await Promise.all([FD.e(107), FD.e(182), FD.e(181), FD.e(139)]).then((() => FD(55391)));
            await JD(DD, DD.listing) || hD.h.removeItem(GD)
          })().catch((DD => {
            console.error("Failed to check the shader pack listing for an update", DD)
          }))
        }))
      }(), tD.shaderPackPage.prefetchHint() && (0, dD.f)() && (0, pD.f)((() => {
        (0, xD.b)() || (0, zD.b)() || (0, eD.shaderPackPresetTestUndecided)() || (0, eD.shaderPackPresetTestLeftHere)() || (0, uD.b)() || ((0, jD.d)(!0), tD.shaderPackPage.loadAhead().finally((() => {
          (0, jD.d)(!1)
        })))
      }));
    const aJ = function(DD) {
      const JD = function(DD) {
        return async function(JD, FD, UD, xD, dD, uD, pD) {
          let {
            retrying: zD,
            state: jD
          } = JD;
          const tD = zD ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let eD, yD = performance.now();
          uD.addEventListener("abort", (() => {
            (0, aD.d)()
          }), {
            once: !0
          });
          const {
            serverWait: hD
          } = jD, rD = function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return UJ(FD, UD, dD, uD, DD, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, LD.B)(xD)) {
            if (uD.aborted) return JJ();
            const DD = FD instanceof SD.h || zD ? null : (0, RD.o)((0, RD.e)(FD, UD));
            let JD = await (null !== DD && void 0 !== DD ? DD : rD(!1, zD)),
              kD = null === DD ? JD : null;
            if (null !== DD && performance.now() - JD.at > sJ && !uD.aborted) {
              const DD = await rD(!0);
              kD = DD, DD.result.isError() && !JD.result.isError() || (JD = DD)
            }
            const sD = await (0, oD.m)(JD, (DD => rD(!1, !1, !0, DD)), hD);
            if (null === sD) return JJ();
            sD !== JD && (kD = sD), null !== kD && (null === tD || void 0 === tD || tD.markAnswer("own", kD)), JD = sD;
            const xD = JD.result;
            if (yD = JD.at, uD.aborted || bD.f.matchmakingEnded(xD.isError() ? null : JD.at), xD.isError()) {
              const DD = xD.asError();
              return console.log("Join room did not succeed, reason:", DD.message), DD.forward()
            }
            eD = xD.getValue(), YD.f.afterMatchmade(eD.endpoint)
          } else {
            bD.f.skipPlayWait(), FJ(FD, UD, dD, uD, (0, aD.d)());
            const DD = xJ(xD.replace("https://", "").replace("http://", ""));
            if (DD.isError()) return DD.asError().forward();
            eD = {
              endpoint: DD.getValue(),
              gameNameWithVariation: UD,
              lobbyName: FD instanceof SD.h ? FD.getLobbyName() : FD
            }
          }
          if (uD.aborted) return JJ();
          console.log(`Connecting to ${eD.gameNameWithVariation} in lobby ${eD.lobbyName} on game server ${eD.endpoint}`), ID.h.zj("matchmakeAndPlayStepCompleted", {
            step: sD.g.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, CD.k)((0, LD.B)(xD) ? tD : null), jD.loadStartMarked || (VD.b.markGameLoadStart((0, MD.h)()), jD.loadStartMarked = !0), (0, iD.r)({
            websocketUrl: eD.endpoint,
            gameNameWithVariation: eD.gameNameWithVariation,
            lobbyName: eD.lobbyName
          }), ID.h.zj("loadingScreenState", "loadingPage:loadingGame");
          const GD = async () => {
            const DD = await async function(DD, JD, FD) {
              const kD = await (0, oD.m)(await DD(!1, !1), (JD => DD(!0, JD)), FD);
              if (null === kD) return JJ();
              const sD = kD.result;
              if (!sD.isError() && !JD.aborted) {
                const {
                  endpoint: DD,
                  gameNameWithVariation: JD,
                  lobbyName: FD
                } = sD.getValue();
                (0, iD.r)({
                  websocketUrl: DD,
                  gameNameWithVariation: JD,
                  lobbyName: FD
                })
              }
              return sD
            }(((DD, JD) => rD(!1, !0, DD, JD)), uD, hD);
            return DD.isError() || (eD = DD.getValue(), yD = performance.now()), DD
          }, BD = !(0, LD.B)(xD), nD = JD => DD({
            place: eD,
            userContext: dD,
            direct: BD,
            matchedAt: yD,
            rematch: GD
          }, JD), qD = () => (0, fD.i)(new URL(eD.endpoint).hostname), ZD = qD() ? performance.now() : null, mD = BD ? {
            result: await nD(uD),
            blockedAt: null,
            failureChecked: !1
          } : await async function(DD, JD, FD) {
            const kD = new cD.c(FD),
              sD = new AbortController;
            let UD = null,
              xD = !1,
              dD = null;
            const uD = YD.f.checkStalledJoin(DD, sD.signal, (() => xD)).then((DD => {
              dD = DD, "blocked" === DD && (UD = performance.now(), kD.controller.abort())
            }));
            try {
              const DD = await JD(kD.signal);
              return xD = DD.isError() && void 0 !== DD.asError().debugResult.gameServerUnreachable, sD.abort(), xD && await uD, {
                result: DD,
                blockedAt: UD,
                failureChecked: "reported" === dD
              }
            } finally {
              sD.abort(), kD.unfollow()
            }
          }(eD.endpoint, nD, uD);
          let KD = null !== ZD && void 0 !== ZD ? ZD : mD.blockedAt,
            ED = mD.result;
          const HD = () => null === KD ? null : performance.now() - KD,
            gD = ED.isError() && !0 === ED.asError().debugResult.rematch,
            vD = gD && !zD;
          let PD = null;
          if (!ED.isError() || BD || uD.aborted || gD || null !== mD.blockedAt || mD.failureChecked || (PD = await YD.f.afterJoinFailed(eD.endpoint, ED.asError().debugResult, HD())), ED.isError() && !BD && ("reroute" === PD || !uD.aborted && (vD || null !== mD.blockedAt))) {
            if (gD || (KD ??= performance.now(), ID.h.zj("gameServerRouteSwitched")), uD.aborted) return DJ(KD), JJ();
            console.log("Matchmaking again"), jD.matchmadeAgain = !0;
            const DD = await GD();
            if (DD.isError()) return DD.asError().forward();
            if (uD.aborted) return DJ(KD), JJ();
            ED = await nD(uD), PD = null, !ED.isError() || uD.aborted || gD && !qD() || (PD = await YD.f.afterJoinFailed(eD.endpoint, ED.asError().debugResult, HD()))
          }
          if (ED.isError() && "retry" === PD && !uD.aborted && YD.f.takeAutoRetry()) {
            if (!await YD.f.waitToRetry(uD)) return JJ();
            console.log("Joining through Cloudflare again"), jD.matchmadeAgain = !0;
            const DD = await GD();
            if (uD.aborted) return JJ();
            if (DD.isError()) return YD.f.afterAutoRetryFailed(null), ED.asError().forward();
            if (ED = await nD(uD), ED.isError() && !uD.aborted) {
              const DD = ED.asError().debugResult;
              await YD.f.afterJoinFailed(eD.endpoint, DD, null), YD.f.afterAutoRetryFailed(DD)
            } else if (!ED.isError()) {
              var lD;
              YD.f.afterAutoRetryJoined(null !== (lD = HD()) && void 0 !== lD ? lD : 0)
            }
          }
          return ED.isError() ? (!0 === ED.asError().debugResult.yD && uD.aborted && DJ(KD), ED.asError().forward()) : (YD.f.afterJoined(eD.endpoint), ID.h.zj("joinedGame", {
            gameNameWithVariation: eD.gameNameWithVariation,
            lobbyName: eD.lobbyName
          }), (0, TD.Q)(), (0, ND.g)(), kD.d.value({
            gameNameWithVariation: eD.gameNameWithVariation,
            lobbyName: eD.lobbyName
          }))
        }
      }(DD);
      return function() {
        for (var DD = arguments.length, FD = new Array(DD), kD = 0; kD < DD; kD++) FD[kD] = arguments[kD];
        const [sD, , UD, , xD, dD] = FD, uD = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new oD.c(xD, (DD => {
            ID.h.zj("waitingForServer", DD)
          }))
        };
        return AD((DD => JD({
          retrying: DD,
          state: uD
        }, ...FD)), {
          direct: !(0, LD.B)(UD),
          quickPlay: (0, LD.B)(sD),
          updateRejoin: dD,
          review: (0, iD.l)(),
          matchmadeAgain: () => uD.matchmadeAgain
        }, xD)
      }
    }((async function(DD, JD) {
      let {
        place: FD,
        userContext: UD,
        direct: xD,
        matchedAt: dD,
        rematch: uD
      } = DD;
      const pD = xD ? 1 / 0 : dD;
      let zD;
      try {
        zD = await (0, fJ.loadWasmPlay)()
      } catch (jD) {
        return console.error("The wasm client did not load:", jD), (0, iD.r)({
          websocketUrl: null
        }), kD.d.errorWithCode(String(jD), sD.g.CONNECT_TO_GAME_SERVER, {
          error: jD,
          severity: JD.aborted ? "low" : "medium",
          yD: JD.aborted
        })
      }
      return zD.playWasmGame({
        userContext: UD,
        place: FD,
        matchedAt: pD,
        rematch: uD
      }, JD)
    }));

    function RJ() {
      return (0, fJ.loadWasmPlay)().catch((() => {})), aJ(...arguments)
    }
  },
  9308: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => zD,
      f: () => eD
    });
    var kD = FD(9317),
      sD = FD(27),
      UD = FD(791),
      xD = FD(1473),
      dD = FD(2278),
      uD = FD(9311),
      pD = FD(2547);
    const zD = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      jD = "gameServerRoute";
    async function tD(DD) {
      if (!DD.ok) {
        const JD = await DD.text().catch((() => ""));
        return 403 === DD.status && JD === kD.c ? "ipv6Refused" : "other"
      }
      const JD = await DD.json().catch((() => null));
      return "object" === typeof JD && null !== JD && Number.isFinite(JD.version) ? "ours" : "other"
    }
    const eD = new class {
      constructor(DD) {
        this.deps = DD, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(DD) {
        return (0, kD.l)(DD) && this.holdsAlias() ? (0, kD.e)(DD) : DD
      }
      async afterJoinFailed(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const sD = new URL(DD).hostname;
        return (0, kD.i)(sD) ? await this.afterAliasJoinFailed(sD, JD, FD) : void 0 !== JD.gameServerUnreachable && this.checksJoinsTo(sD) && this.settle(await this.check(sD)) ? "reroute" : null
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
      async waitToRetry(DD) {
        const JD = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(JD, DD).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(DD) {
        this.deps.enabled && this.deps.Bj("game_server_route", "cf_retry_joined", DD)
      }
      afterAutoRetryFailed(DD) {
        if (!this.deps.enabled) return;
        if (null === DD) return void this.deps.Bj("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: JD
        } = DD;
        void 0 === JD ? this.deps.Bj("game_server_route", "cf_retry_failed:other", 0) : "refused" === JD.at ? this.deps.Bj("game_server_route", "cf_retry_failed:refused", JD.code) : this.deps.Bj("game_server_route", `cf_retry_failed:${JD.at}`, JD.code)
      }
      afterMatchmade(DD) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const JD = (0, kD.i)(new URL(DD).hostname);
        this.deps.Bj("game_server_route", JD ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(DD, JD, FD) {
        const kD = new URL(DD).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(kD) || !await this.deps.seatLegs.whenSlow(JD)) return null;
        const sD = this.deps.seatLegs.answered,
          UD = await this.check(kD);
        return FD() ? this.settle(UD) ? "blocked" : "reported" : "blocked" !== UD.outcome || JD.aborted || this.deps.seatLegs.answered !== sD ? null : (this.settle(UD), "blocked")
      }
      afterAliasJoinLeft(DD) {
        this.deps.enabled && this.deps.Bj("game_server_route", "cf_join_left", DD)
      }
      afterJoined(DD) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const JD = new URL(DD).hostname,
          FD = (0, kD.i)(JD);
        if (FD) this.deps.Bj("game_server_route", "cf_join", 0);
        else if (!(0, kD.l)(JD) || this.deps.random() >= .01) return;
        const sD = FD ? (0, kD.f)(JD) : JD;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(sD, "direct", "direct_failed"), await this.reportRtt((0, kD.e)(sD), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(DD, JD, FD) {
        var kD;
        let {
          gameServerUnreachable: sD,
          joinFailure: UD
        } = JD;
        return void 0 === UD ? null : "refused" === UD.at ? (this.deps.Bj("game_server_route", "cf_join_refused", UD.code), null) : (this.deps.Bj("game_server_route", `cf_join_failed:${UD.at}`, UD.code), null !== FD && this.deps.Bj("game_server_route", "cf_failed_since_route", FD), this.aliasFailedAt = this.deps.now(), void 0 === sD ? null : "cloudflare" === (null === (kD = this.stored()) || void 0 === kD ? void 0 : kD.route) && "ours" === (await this.probeHost(DD)).answer ? "cloudflare" === this.heldRoute() && zD.has(UD.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(DD) {
        return (0, kD.l)(DD) && "direct" !== this.heldRoute()
      }
      settle(DD) {
        let {
          outcome: JD,
          cfMs: FD
        } = DD;
        return this.deps.Bj("game_server_route", JD, FD), "blocked" === JD && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(DD) {
        const JD = this.probeHost((0, kD.e)(DD));
        if ("none" !== (await this.probeHost(DD)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: FD,
          ms: sD
        } = await JD;
        return "ours" !== FD && "ipv6Refused" !== FD ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(DD)).answer ? {
          outcome: "direct_reachable",
          cfMs: sD
        } : {
          outcome: "ipv6Refused" === FD ? "blocked_ipv6" : "blocked",
          cfMs: sD
        }
      }
      async reportRtt(DD, JD, FD) {
        const kD = "ours" === (await this.probeHost(DD)).answer ? await this.probeHost(DD) : null;
        "ours" === (null === kD || void 0 === kD ? void 0 : kD.answer) ? this.deps.Bj("game_server_rtt", JD, kD.ms): this.deps.Bj("game_server_rtt", FD, 0)
      }
      probeHost(DD) {
        return this.deps.probe(`https://${DD}/version`, 8e3)
      }
      stored() {
        return function(DD) {
          if ("object" !== typeof DD || null === DD) return null;
          const {
            route: JD,
            until: FD
          } = DD;
          return "cloudflare" !== JD && "direct" !== JD || "number" !== typeof FD ? null : {
            route: JD,
            until: FD
          }
        }(this.deps.storage.getItem(jD))
      }
      heldRoute() {
        const DD = this.stored();
        return null !== DD && DD.until > this.deps.now() ? DD.route : null
      }
      store(DD) {
        this.deps.storage.setItem(jD, DD)
      }
    }({
      storage: sD.h,
      probe: async function(DD, JD) {
        const FD = performance.now(),
          kD = await (0, xD.m)(DD, {
            cache: "no-store"
          }, JD, (async DD => {
            const JD = Math.round(performance.now() - FD);
            return {
              answer: await tD(DD),
              ms: JD
            }
          }));
        return null !== kD && void 0 !== kD ? kD : {
          answer: "none",
          ms: 0
        }
      },
      Bj: pD.H,
      enabled: !(0, UD.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: DD => new Promise((JD => {
        setTimeout(JD, DD)
      })),
      sleep: dD.c,
      seatLegs: uD.k
    })
  },
  41849: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => tD,
      i: () => zD,
      j: () => eD,
      m: () => jD
    });
    var kD = FD(424),
      sD = FD(1098),
      UD = FD(1194),
      xD = FD(27);
    const dD = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      uD = "playSessionGameNameWithVariation",
      pD = "wasMatchmakePlayer";

    function zD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
      (0, UD.h)(DD, dD)
    }

    function jD() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).setItem(pD, !0)
    }

    function tD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l;
      return (0, UD.b)(DD, dD)
    }

    function eD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xD.l;
      const FD = (0, UD.b)(JD, dD),
        zD = function(DD) {
          const JD = DD.getItem(uD);
          return "string" !== typeof JD ? null : JD
        }(JD),
        jD = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).getItem(pD)
        }(JD);
      let tD;
      return tD = null !== FD && null !== zD && (0, UD.e)(JD, dD) && function(DD, JD, FD) {
          const sD = (0, kD.cc)(DD),
            UD = (0, kD.cc)(JD),
            xD = (0, kD.Zb)(DD),
            dD = (0, kD.Zb)(JD);
          return !(sD !== UD || !FD) || sD === UD && xD === dD
        }(zD, DD, jD) ? FD : (0, sD.e)(), (0, UD.k)(JD, dD, tD), JD.setItem(uD, DD),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD.l).removeItem(pD)
        }(JD), tD
    }
  },
  41842: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ID,
      d: () => cD
    });
    var kD = FD(734),
      sD = FD(132),
      UD = FD(1001),
      xD = FD(730),
      dD = FD(3824),
      uD = FD(424),
      pD = FD(743),
      zD = FD(2578),
      jD = FD(1594),
      tD = FD(6727),
      eD = FD(105),
      yD = FD(791),
      hD = FD(2481),
      rD = FD(770),
      GD = FD(41849),
      BD = FD(27),
      LD = FD(1186),
      SD = FD(2108),
      fD = FD(1009),
      nD = FD(41450),
      qD = FD(1725);

    function ID() {
      var DD, JD;
      return [...null !== (DD = navigator.languages) && void 0 !== DD ? DD : [null !== (JD = navigator.language) && void 0 !== JD ? JD : "none"], "En-Gb"]
    }

    function cD(DD, JD, FD, cD, CD) {
      const ZD = (0, kD.n)(JD) ? (0, kD.y)(JD) : null,
        VD = DD.isLoggedIn() && void 0 !== (0, sD.b)(UD.o, yD.siteUsed) ? (0, fD.e)() : null,
        {
          review: bD
        } = (0, qD.d)(),
        TD = {
          cookies: (0, hD.getAllCookiesForGameNameWithVariation)(JD),
          isMobile: (0, eD.isMobile)(),
          isUsingCustomGameTexturePack: null !== ZD && CD(ZD),
          generalCookies: {
            joinDiscord: !!BD.h.getItem("DiscordPressed"),
            newGo: tD.c,
            ...(0, SD.g)(DD.getMetricsCookies()),
            trafficCode: cD,
            compliance: eD.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, eD.getBrowserName)(),
            version: (0, eD.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, eD.getPlatformType)(),
            deviceType: (0, rD.b)()
          },
          isLoggedIn: DD.isLoggedIn(),
          lobbyName: FD,
          languages: ID(),
          version: xD.e,
          siteUsed: yD.siteUsed,
          subsiteUsed: yD.subsiteUsed,
          playSessionId: (0, GD.j)(JD),
          visitSessionId: (0, LD.getVisitSessionId)(),
          clientReason: zD.r.reason,
          budgetBasis: (0, nD.k)(),
          utcOffsetMinutes: (0, dD.i)(),
          ...null !== jD.j && {
            diagClaim: jD.j.claimId
          },
          ...null !== VD && {
            webGpuLoss: VD
          },
          ...null !== bD && {
            review: bD
          }
        };
      return null !== ZD && (0, uD.Uc)(ZD) ? (TD.lobbyName = (0, kD.j)(ZD, (0, kD.w)(JD), FD), {
        roomName: `classic_${pD.f}`,
        joinOptions: TD
      }) : {
        roomName: JD,
        joinOptions: TD
      }
    }
  },
  41872: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => sD
    });
    var kD = FD(1585);

    function sD(DD) {
      const JD = Math.round(performance.now());
      if ("finish" === DD.step) {
        const {
          tookMs: FD,
          ...sD
        } = DD;
        (0, kD.logClientMeasurement)("wasm_load_ahead", {
          ms: JD,
          took: Math.round(FD)
        }, sD)
      } else(0, kD.logClientMeasurement)("wasm_load_ahead", {
        ms: JD
      }, DD)
    }
  },
  9317: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => uD,
      e: () => sD,
      f: () => UD,
      i: () => xD,
      l: () => dD
    });
    const kD = "cf-";

    function sD(DD) {
      return `${kD}${DD}`
    }

    function UD(DD) {
      return DD.slice(kD.length)
    }

    function xD(DD) {
      return DD.startsWith(sD("game-server-"))
    }

    function dD(DD) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(DD)
    }
    const uD = "ipv6_unsupported"
  },
  41866: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => sD
    });
    var kD = FD(128);

    function sD(DD) {
      var JD, FD;
      return null !== (JD = null === (FD = (0, kD.m)(DD)) || void 0 === FD ? void 0 : FD.defaultListedVariation) && void 0 !== JD ? JD : DD
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);