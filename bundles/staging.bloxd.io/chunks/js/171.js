export const id = 171;
export const ids = [171];
export const modules = {
  10523: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => pU,
      f: () => KU
    });
    var nU = eU(113);
    const FU = "AW-16469618203",
      OU = !(0, nU.isMobileApp)();

    function pU() {
      OU && window.gtag("config", FU)
    }

    function KU() {
      OU && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${FU}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42220: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => OU,
      e: () => pU,
      i: () => KU
    });
    let nU = !1;
    const FU = [];

    function OU() {
      return nU
    }

    function pU(UU) {
      if (nU === UU) return !1;
      nU = UU;
      for (const jU of FU) jU();
      return !0
    }

    function KU(UU) {
      FU.push(UU)
    }
  },
  42206: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => KU,
      g: () => pU,
      k: () => TU
    });
    var nU = eU(42208);
    let FU = 0;
    const OU = new Set;

    function pU(UU) {
      FU++;
      const jU = (0, nU.f)(),
        eU = () => {
          if (jU(), FU--, 0 === FU)
            for (const UU of [...OU]) UU()
        };
      return UU.then(eU, eU), UU
    }

    function KU() {
      return FU > 0
    }

    function TU(UU) {
      return new Promise((jU => {
        let eU = !1;
        const nU = () => {
            eU || (eU = !0, clearTimeout(pU), OU.delete(nU), setTimeout(jU, 0))
          },
          pU = setTimeout(nU, UU);
        0 !== FU ? OU.add(nU) : nU()
      }))
    }
  },
  42186: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      g: () => OU
    });
    const nU = 2;

    function FU(UU) {
      var jU;
      return !0 !== (null === UU || void 0 === UU ? void 0 : UU.saveData) && !/2g$/.test(null !== (jU = null === UU || void 0 === UU ? void 0 : UU.effectiveType) && void 0 !== jU ? jU : "")
    }

    function OU() {
      return FU(navigator.connection)
    }

    function pU(UU) {
      return function(UU, jU, eU) {
        return void 0 !== UU && FU(UU) && "cellular" !== UU.type && (eU || void 0 !== jU && jU > 0 && jU <= nU)
      }(navigator.connection, navigator.hardwareConcurrency, UU)
    }
  },
  42181: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      loadCharacterCustomisationUI: () => Ij,
      loadCharacterPreview: () => Gj,
      loadGameAheadOfCode: () => Yj,
      matchmakeAndPlay: () => ij,
      matchmakeForAhead: () => pj,
      setUpGame: () => hj
    });
    var nU = eU(1580),
      FU = eU(769),
      OU = eU(15),
      pU = eU(7406),
      KU = eU(42186),
      TU = eU(1028),
      wU = eU(2219),
      qU = eU(5852),
      uU = eU(5874),
      AU = eU(5825),
      lU = eU(5881),
      JU = eU(5894);
    var WU = eU(113),
      aU = eU(32),
      zU = eU(5877);
    const fU = "shaderPackListingCheckedAt",
      tU = 36e5;
    var HU = eU(783),
      DU = eU(457),
      RU = eU(9832),
      LU = eU(448),
      SU = eU(42215),
      cU = eU(22),
      NU = eU(1560),
      XU = eU(2505),
      oU = eU(2311),
      EU = eU(2557),
      BU = eU(6149),
      ZU = eU(1812),
      rU = eU(1827),
      YU = eU(2020),
      IU = eU(1538),
      GU = eU(42191),
      hU = eU(9821),
      VU = eU(2408),
      yU = eU(10523),
      iU = eU(6646),
      gU = eU(13225),
      QU = eU(42206),
      CU = eU(13228),
      mU = eU(938),
      kU = eU(1010),
      sU = eU(13221),
      bU = eU(1780),
      MU = eU(2466);
    const xU = {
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
      vU = new Set([...hU.c, "seat_timeout"]);

    function PU(UU, jU) {
      if (!UU.isError() || jU.direct || jU.review) return null;
      const {
        code: eU,
        debugResult: nU
      } = UU.asError(), {
        ZU: OU,
        gameRefused: pU,
        rematch: KU,
        gameServerUnreachable: TU,
        joinFailure: wU,
        error: qU
      } = nU;
      return !0 === OU || !0 === pU || !0 === KU ? null : eU === FU.n.REQUEST_TO_MATCHMAKING ? (0, MU.c)(qU) && !jU.updateRejoin && !0 !== nU.serverWaitEnded ? "matchmake" : null : eU !== FU.n.CONNECT_TO_GAME_SERVER || void 0 === wU ? null : "refused" === wU.at ? wU.code === mU.c.lobbyIsFull.code && jU.quickPlay ? "place_gone" : null : void 0 !== TU && vU.has(wU.at) ? "timedOut" === TU ? "timeout" : "network" : null
    }
    const dU = {
      readFlag: () => (0, bU.l)(kU.c, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: hU.f,
      reportFailure: sU.d,
      reportOutcome: XU.p,
      now: () => performance.now()
    };
    async function Uj(UU, jU, eU) {
      var nU;
      let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : dU;
      const OU = await UU(!1),
        pU = PU(OU, jU);
      if (null === pU || !0 === (null === (nU = jU.matchmadeAgain) || void 0 === nU ? void 0 : nU.call(jU))) return OU;
      FU.reportFailure(OU);
      const KU = FU.now();
      if (!await async function(UU, jU, eU, nU) {
          const {
            route: FU
          } = eU;
          if (jU.aborted || eU.pageHidden() || FU.holdsAlias() || FU.aliasFailurePending() || !FU.hasAutoRetry()) return !1;
          let OU = await eU.readFlag();
          if (!1 === OU || jU.aborted) return !1;
          if (!await FU.waitToRetry(jU) || eU.pageHidden()) return !1;
          if (null === OU) {
            if (OU = await eU.readFlag(), jU.aborted) return !1;
            null === OU && eU.reportOutcome(xU[UU].unreadable, eU.now() - nU)
          }
          return !0 === OU && !eU.pageHidden() && FU.takeAutoRetry()
        }(pU, eU, FU, KU)) return OU;
      console.log(`Joining again after a ${pU} failure`);
      const TU = await UU(!0);
      return eU.aborted ? TU.isError() ? OU : TU : TU.isError() && !(0, sU.c)(TU.asError().debugResult) ? TU : (FU.reportOutcome(TU.isError() ? xU[pU].failed : xU[pU].ok, FU.now() - KU), TU.isError() && function(UU, jU) {
        return null !== PU(UU, {
          ...jU,
          updateRejoin: !1
        }) || !0 === UU.asError().debugResult.rematch
      }(TU, jU) ? OU : TU)
    }

    function jj(UU) {
      null !== UU && hU.f.afterAliasJoinLeft(performance.now() - UU)
    }

    function ej() {
      return nU.e.errorWithCode("Left the game while it loaded", FU.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ZU: !0
      })
    }

    function nj(UU, jU, eU, nU, FU) {
      const OU = Fj(UU);
      !(0, HU.I)(OU) && (0, iU.h)() && YU.e.getLobbyKnownPlayers(eU, jU, OU).then((UU => {
        !0 !== (null === nU || void 0 === nU ? void 0 : nU.aborted) && (0, iU.l)(UU.knownPlayers, FU)
      })).catch((UU => {
        console.warn("Couldn't read the lobby's friends and network players", UU), !0 !== (null === nU || void 0 === nU ? void 0 : nU.aborted) && (0, iU.l)([], FU)
      }))
    }

    function Fj(UU) {
      return UU instanceof DU.f ? UU.getLobbyName() : UU
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const Oj = 1e4;

    function pj(UU, jU, eU, OU) {
      let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        KU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pU,
        TU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        wU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, oU.m)();
      const qU = performance.now();
      return (0, QU.g)(async function(UU, jU, eU, OU) {
        let pU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          KU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          TU = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          wU = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, HU.I)(UU) && !(UU instanceof DU.f) && UU.length > LU.E) return console.error("Invalid lobby ID:", UU), nU.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", FU.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let qU = (0, iU.d)(pU);
        const uU = () => {
          (0, iU.e)(qU) && (0, iU.d)(KU)
        };
        TU && nj(UU, jU, eU, OU, qU);
        return await YU.e.matchmakePlayer(eU, UU, jU, (0, GU.b)(), wU, (0, rU.l)()).then((FU => {
          if (!1 === FU.succeeded) return uU(), (0, CU.h)(FU.failReason, FU.retryAfterMs);
          const {
            gameServerHost: pU,
            lobbyName: KU,
            gameNameWithVariation: wU
          } = FU, AU = Fj(UU);
          if (void 0 !== FU.knownPlayers || (0, HU.I)(AU)) {
            var lU;
            (0, iU.l)(null !== (lU = FU.knownPlayers) && void 0 !== lU ? lU : [], qU)
          } else {
            ((0, LU.lb)(AU) !== (0, LU.lb)(KU) || !(0, LU.u)(KU) && (0, SU.d)(wU) !== (0, SU.d)(jU)) && !0 !== (null === OU || void 0 === OU ? void 0 : OU.aborted) && (0, iU.e)(qU) ? (qU = (0, iU.d)(), nj(KU, wU, eU, OU, qU)) : !TU && !0 !== (null === OU || void 0 === OU ? void 0 : OU.aborted) && (0, iU.e)(qU) && nj(UU, jU, eU, OU, qU)
          }
          const JU = Kj(hU.f.hostFor(pU));
          return JU.isError() ? (uU(), JU.asError().forward()) : nU.e.value({
            endpoint: JU.getValue(),
            gameNameWithVariation: wU,
            lobbyName: KU
          })
        })).catch((UU => (console.error("Bad response from the matchmaking server:", UU), uU(), (0, CU.j)(UU))))
      }(UU, jU, eU, OU, KU, pU, TU, wU).then((UU => ({
        result: UU,
        at: performance.now(),
        askedAt: qU
      }))))
    }

    function Kj(UU) {
      const jU = IU.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(UU);
      return jU.isError() ? nU.e.errorWithCode(jU.asError().message, FU.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : nU.e.value(jU.getValue())
    }
    window.leaveGame = () => {
      (0, rU.o)("/")
    };
    var Tj = eU(2719),
      wj = eU(460),
      qj = eU(42220),
      uj = eU(2436),
      Aj = eU(2228),
      lj = eU(2656);

    function Jj() {
      return !1 !== Tj.e.get("canCustomiseChar")
    }
    let Wj = !1;
    var aj = eU(7410),
      zj = eU(1586),
      fj = eU(966),
      tj = eU(42228),
      Hj = eU(1728),
      Dj = eU(13211);
    let Rj = !1;

    function Lj() {
      return {
        joinStarted: pU.d,
        language: zj.h.get().getCurrentLanguageCode()
      }
    }

    function Sj() {
      return new Promise((UU => {
        (0, aj.u)(UU)
      }))
    }

    function cj() {
      (0, pU.d)() || (0, Dj.loadWasmPlayAhead)().catch((UU => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", UU)
      }))
    }

    function Nj(UU) {
      Rj || (0, tj.e)({
        step: "skip",
        reason: UU
      })
    }

    function Xj() {
      (0, pU.d)() ? Nj("join_first"): (0, Dj.importClientLoad)().then((async UU => {
        if ((0, pU.d)()) return void Nj("join_first");
        Rj = !0, (0, Hj.m)("prefetch");
        const jU = UU.startLoadAheadOfJoin(Lj());
        (0, fj.c)((() => {
          (0, pU.d)() || UU.probeWebgl2AheadOfJoin()
        })), await jU, (0, fj.c)(cj)
      }), (UU => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", UU), Nj("chunk_failed")
      }))
    }
    var oj = eU(2207),
      Ej = eU(1292),
      Bj = eU(1475);

    function Zj() {
      Bj.userContextManager.getCurrentUserContext().then((UU => {
        UU.markTrafficCodeWanted()
      }), (() => {}))
    }
    let rj = null;

    function Yj(UU, jU) {
      (rj ??= (0, bU.l)(kU.t).then((UU => !0 === UU), (() => !1)), rj).then((async eU => {
        if (!eU || !jU()) return;
        const nU = await (0, Dj.loadWasmPlay)();
        jU() && nU.loadGameAheadOfCode(UU, jU)
      })).catch((() => {}))
    }

    function Ij() {
      return Promise.all([eU.e(270), eU.e(307)]).then((() => eU(55688)))
    }

    function Gj() {
      return eU.e(270).then((() => eU(55696)))
    }
    async function hj() {
      return await async function() {
        if ((0, aj.g)()) {
          if ((0, KU.g)()) try {
            await (0, aj.r)("wasm loads ahead");
            const UU = await (0, Dj.importClientLoad)();
            Rj = !0, await Promise.race([UU.startLoadAheadOfJoin(Lj()), Sj()]), await (0, aj.r)("wasm previews");
            const {
              pagePreviews: jU
            } = await Promise.all([eU.e(219), eU.e(110), eU.e(125), eU.e(296), eU.e(315), eU.e(200), eU.e(295), eU.e(132), eU.e(294), eU.e(116), eU.e(61), eU.e(199), eU.e(352), eU.e(87)]).then((() => eU(55708)));
            jU().prefetch((0, aj.g)() ? aj.r : void 0)
          } catch (UU) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", UU)
          }
          await Sj()
        }
      }(), (0, Dj.loadWasmPreviews)()
    }
    Wj || (Wj = !0, document.addEventListener("keydown", (UU => {
      ! function(UU, jU) {
        var eU, nU, FU;
        if (!OU.e.get("isKeydownEnabled") || UU.repeat || (0, uj.e)(UU)) return;
        if ("Escape" !== UU.key && (0, uj.g)(UU.target)) return;
        const pU = UU.code;
        "Escape" === UU.key ? (0, Aj.i)(UU) : null !== (eU = lj.x.OpenSettings) && void 0 !== eU && eU.includes(pU) ? (0, Aj.O)(UU) : null !== (nU = lj.x.OpenCharacterCustomization) && void 0 !== nU && nU.includes(pU) ? (0, qj.d)() || (0, Aj.Q)(UU, wj.q.CUSTOMISATION, jU()) : null !== (FU = lj.x.ShowDebugOverlay) && void 0 !== FU && FU.includes(pU) && OU.e.set({
          showDebugOverlay: !OU.e.get("showDebugOverlay")
        })
      }(UU, Jj)
    }))), (0, KU.g)() ? (0, Hj.e)((() => {
      (0, wU.e)(Xj)
    })) : Nj("save_data");
    const Vj = OU.e.get("router");
    null === Vj ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function UU(jU) {
        if ((0, Ej.f)(jU.state.location.pathname)) return Zj(), void(0, Dj.loadWasmPlay)().catch((() => {}));
        const eU = jU.subscribe((nU => {
          (0, Ej.f)(nU.location.pathname) && (eU(), Zj(), (0, oj.h)().then((() => {
            UU(jU)
          })))
        }))
      }(Vj),
      function() {
        const {
          canUseShaderPacks: UU
        } = WU.featureFlags.settings;
        var jU, nU;
        (0, uU.l)(UU) && !(0, uU.h)(UU) && (jU = aU.g.getItem(fU), nU = Date.now(), "number" !== typeof jU || nU < jU || nU - jU >= tU) && (0, wU.e)((() => {
          (async function() {
            if ("landingPage" !== OU.e.get("gameState")) return;
            const UU = await (0, zU.e)();
            if (void 0 === (null === UU || void 0 === UU ? void 0 : UU.listing)) return;
            aU.g.setItem(fU, Date.now());
            const {
              followListingUpdates: jU
            } = await Promise.all([eU.e(110), eU.e(196), eU.e(197), eU.e(144)]).then((() => eU(55702)));
            await jU(UU, UU.listing) || aU.g.removeItem(fU)
          })().catch((UU => {
            console.error("Failed to check the shader pack listing for an update", UU)
          }))
        }))
      }(), AU.shaderPackPage.prefetchHint() && (0, KU.g)() && (0, wU.e)((() => {
        (0, pU.d)() || (0, qU.e)() || (0, lU.shaderPackPresetTestUndecided)() || (0, JU.shaderPackPresetV2Undecided)() || (0, lU.shaderPackPresetTestLeftHere)() || (0, TU.d)() || ((0, uU.c)(!0), AU.shaderPackPage.loadAhead().finally((() => {
          (0, uU.c)(!1)
        })))
      }));
    const yj = function(UU) {
      const jU = function(UU) {
        return async function(jU, eU, OU, pU, KU, TU, wU) {
          let {
            retrying: qU,
            state: uU
          } = jU;
          const AU = qU ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let lU, JU = performance.now();
          TU.addEventListener("abort", (() => {
            (0, iU.d)()
          }), {
            once: !0
          });
          const {
            serverWait: WU
          } = uU, aU = function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return pj(eU, OU, KU, TU, UU, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UU, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, HU.I)(pU)) {
            if (TU.aborted) return ej();
            const UU = eU instanceof DU.f || qU ? null : (0, gU.k)((0, gU.g)(eU, OU));
            let jU = await (null !== UU && void 0 !== UU ? UU : aU(!1, qU)),
              nU = null === UU ? jU : null;
            if (null !== UU && performance.now() - jU.at > Oj && !TU.aborted) {
              const UU = await aU(!0);
              nU = UU, UU.result.isError() && !jU.result.isError() || (jU = UU)
            }
            const FU = await (0, CU.p)(jU, (UU => aU(!1, !1, !0, UU)), WU);
            if (null === FU) return ej();
            FU !== jU && (nU = FU), null !== nU && (null === AU || void 0 === AU || AU.markAnswer("own", nU)), jU = FU;
            const pU = jU.result;
            if (JU = jU.at, TU.aborted || BU.g.matchmakingEnded(pU.isError() ? null : jU.at), pU.isError()) {
              const UU = pU.asError();
              return console.log("Join room did not succeed, reason:", UU.message), UU.forward()
            }
            lU = pU.getValue(), hU.f.afterMatchmade(lU.endpoint)
          } else {
            BU.g.skipPlayWait(), nj(eU, OU, KU, TU, (0, iU.d)());
            const UU = Kj(pU.replace("https://", "").replace("http://", ""));
            if (UU.isError()) return UU.asError().forward();
            lU = {
              endpoint: UU.getValue(),
              gameNameWithVariation: OU,
              lobbyName: eU instanceof DU.f ? eU.getLobbyName() : eU
            }
          }
          if (TU.aborted) return ej();
          console.log(`Connecting to ${lU.gameNameWithVariation} in lobby ${lU.lobbyName} on game server ${lU.endpoint}`), cU.m.Au("matchmakeAndPlayStepCompleted", {
            step: FU.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, XU.g)((0, HU.I)(pU) ? AU : null), uU.loadStartMarked || (EU.d.markGameLoadStart((0, VU.g)()), uU.loadStartMarked = !0), (0, rU.t)({
            websocketUrl: lU.endpoint,
            gameNameWithVariation: lU.gameNameWithVariation,
            lobbyName: lU.lobbyName
          }), cU.m.Au("loadingScreenState", "loadingPage:loadingGame");
          const zU = async () => {
            const UU = await async function(UU, jU, eU) {
              const nU = await (0, CU.p)(await UU(!1, !1), (jU => UU(!0, jU)), eU);
              if (null === nU) return ej();
              const FU = nU.result;
              if (!FU.isError() && !jU.aborted) {
                const {
                  endpoint: UU,
                  gameNameWithVariation: jU,
                  lobbyName: eU
                } = FU.getValue();
                (0, rU.t)({
                  websocketUrl: UU,
                  gameNameWithVariation: jU,
                  lobbyName: eU
                })
              }
              return FU
            }(((UU, jU) => aU(!1, !0, UU, jU)), TU, WU);
            return UU.isError() || (lU = UU.getValue(), JU = performance.now()), UU
          }, fU = !(0, HU.I)(pU), tU = jU => UU({
            place: lU,
            userContext: KU,
            direct: fU,
            matchedAt: JU,
            rematch: zU
          }, jU), LU = () => (0, RU.m)(new URL(lU.endpoint).hostname), SU = LU() ? performance.now() : null, oU = fU ? {
            result: await tU(TU),
            blockedAt: null,
            failureChecked: !1
          } : await async function(UU, jU, eU) {
            const nU = new NU.d(eU),
              FU = new AbortController;
            let OU = null,
              pU = !1,
              KU = null;
            const TU = hU.f.checkStalledJoin(UU, FU.signal, (() => pU)).then((UU => {
              KU = UU, "blocked" === UU && (OU = performance.now(), nU.controller.abort())
            }));
            try {
              const UU = await jU(nU.signal);
              return pU = UU.isError() && void 0 !== UU.asError().debugResult.gameServerUnreachable, FU.abort(), pU && await TU, {
                result: UU,
                blockedAt: OU,
                failureChecked: "reported" === KU
              }
            } finally {
              FU.abort(), nU.unfollow()
            }
          }(lU.endpoint, tU, TU);
          let YU = null !== SU && void 0 !== SU ? SU : oU.blockedAt,
            IU = oU.result;
          const GU = () => null === YU ? null : performance.now() - YU,
            QU = IU.isError() && !0 === IU.asError().debugResult.rematch,
            mU = QU && !qU;
          let kU = null;
          if (!IU.isError() || fU || TU.aborted || QU || null !== oU.blockedAt || oU.failureChecked || (kU = await hU.f.afterJoinFailed(lU.endpoint, IU.asError().debugResult, GU())), IU.isError() && !fU && ("reroute" === kU || !TU.aborted && (mU || null !== oU.blockedAt))) {
            if (QU || (YU ??= performance.now(), cU.m.Au("gameServerRouteSwitched")), TU.aborted) return jj(YU), ej();
            console.log("Matchmaking again"), uU.matchmadeAgain = !0;
            const UU = await zU();
            if (UU.isError()) return UU.asError().forward();
            if (TU.aborted) return jj(YU), ej();
            IU = await tU(TU), kU = null, !IU.isError() || TU.aborted || QU && !LU() || (kU = await hU.f.afterJoinFailed(lU.endpoint, IU.asError().debugResult, GU()))
          }
          if (IU.isError() && "retry" === kU && !TU.aborted && hU.f.takeAutoRetry()) {
            if (!await hU.f.waitToRetry(TU)) return ej();
            console.log("Joining through Cloudflare again"), uU.matchmadeAgain = !0;
            const UU = await zU();
            if (TU.aborted) return ej();
            if (UU.isError()) return hU.f.afterAutoRetryFailed(null), IU.asError().forward();
            if (IU = await tU(TU), IU.isError() && !TU.aborted) {
              const UU = IU.asError().debugResult;
              await hU.f.afterJoinFailed(lU.endpoint, UU, null), hU.f.afterAutoRetryFailed(UU)
            } else if (!IU.isError()) {
              var sU;
              hU.f.afterAutoRetryJoined(null !== (sU = GU()) && void 0 !== sU ? sU : 0)
            }
          }
          return IU.isError() ? (!0 === IU.asError().debugResult.ZU && TU.aborted && jj(YU), IU.asError().forward()) : (hU.f.afterJoined(lU.endpoint), cU.m.Au("joinedGame", {
            gameNameWithVariation: lU.gameNameWithVariation,
            lobbyName: lU.lobbyName
          }), (0, ZU.X)(), (0, yU.f)(), nU.e.value({
            gameNameWithVariation: lU.gameNameWithVariation,
            lobbyName: lU.lobbyName
          }))
        }
      }(UU);
      return function() {
        for (var UU = arguments.length, eU = new Array(UU), nU = 0; nU < UU; nU++) eU[nU] = arguments[nU];
        const [FU, , OU, , pU, KU] = eU, TU = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new CU.e(pU, (UU => {
            cU.m.Au("waitingForServer", UU)
          }))
        };
        return Uj((UU => jU({
          retrying: UU,
          state: TU
        }, ...eU)), {
          direct: !(0, HU.I)(OU),
          quickPlay: (0, HU.I)(FU),
          updateRejoin: KU,
          review: (0, rU.l)(),
          matchmadeAgain: () => TU.matchmadeAgain
        }, pU)
      }
    }((async function(UU, jU) {
      let {
        place: eU,
        userContext: OU,
        direct: pU,
        matchedAt: KU,
        rematch: TU
      } = UU;
      const wU = pU ? 1 / 0 : KU;
      let qU;
      try {
        qU = await (0, Dj.loadWasmPlay)()
      } catch (uU) {
        return console.error("The wasm client did not load:", uU), (0, rU.t)({
          websocketUrl: null
        }), nU.e.errorWithCode(String(uU), FU.n.CONNECT_TO_GAME_SERVER, {
          error: uU,
          severity: jU.aborted ? "low" : "medium",
          ZU: jU.aborted
        })
      }
      return qU.playWasmGame({
        userContext: OU,
        place: eU,
        matchedAt: wU,
        rematch: TU
      }, jU)
    }));

    function ij() {
      return (0, Dj.loadWasmPlay)().catch((() => {})), yj(...arguments)
    }
  },
  9821: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => qU,
      f: () => lU
    });
    var nU = eU(9832),
      FU = eU(32),
      OU = eU(858),
      pU = eU(1560),
      KU = eU(2566),
      TU = eU(9828),
      wU = eU(2505);
    const qU = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      uU = "gameServerRoute";
    async function AU(UU) {
      if (!UU.ok) {
        const jU = await UU.text().catch((() => ""));
        return 403 === UU.status && jU === nU.e ? "ipv6Refused" : "other"
      }
      const jU = await UU.json().catch((() => null));
      return "object" === typeof jU && null !== jU && Number.isFinite(jU.version) ? "ours" : "other"
    }
    const lU = new class {
      constructor(UU) {
        this.deps = UU, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(UU) {
        return (0, nU.q)(UU) && this.holdsAlias() ? (0, nU.g)(UU) : UU
      }
      async afterJoinFailed(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const FU = new URL(UU).hostname;
        return (0, nU.m)(FU) ? await this.afterAliasJoinFailed(FU, jU, eU) : void 0 !== jU.gameServerUnreachable && this.checksJoinsTo(FU) && this.settle(await this.check(FU)) ? "reroute" : null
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
      async waitToRetry(UU) {
        const jU = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(jU, UU).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(UU) {
        this.deps.enabled && this.deps.Hu("game_server_route", "cf_retry_joined", UU)
      }
      afterAutoRetryFailed(UU) {
        if (!this.deps.enabled) return;
        if (null === UU) return void this.deps.Hu("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: jU
        } = UU;
        void 0 === jU ? this.deps.Hu("game_server_route", "cf_retry_failed:other", 0) : "refused" === jU.at ? this.deps.Hu("game_server_route", "cf_retry_failed:refused", jU.code) : this.deps.Hu("game_server_route", `cf_retry_failed:${jU.at}`, jU.code)
      }
      afterMatchmade(UU) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const jU = (0, nU.m)(new URL(UU).hostname);
        this.deps.Hu("game_server_route", jU ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(UU, jU, eU) {
        const nU = new URL(UU).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(nU) || !await this.deps.seatLegs.whenSlow(jU)) return null;
        const FU = this.deps.seatLegs.answered,
          OU = await this.check(nU);
        return eU() ? this.settle(OU) ? "blocked" : "reported" : "blocked" !== OU.outcome || jU.aborted || this.deps.seatLegs.answered !== FU ? null : (this.settle(OU), "blocked")
      }
      afterAliasJoinLeft(UU) {
        this.deps.enabled && this.deps.Hu("game_server_route", "cf_join_left", UU)
      }
      afterJoined(UU) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const jU = new URL(UU).hostname,
          eU = (0, nU.m)(jU);
        if (eU) this.deps.Hu("game_server_route", "cf_join", 0);
        else if (!(0, nU.q)(jU) || this.deps.random() >= .01) return;
        const FU = eU ? (0, nU.i)(jU) : jU;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(FU, "direct", "direct_failed"), await this.reportRtt((0, nU.g)(FU), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(UU, jU, eU) {
        var nU;
        let {
          gameServerUnreachable: FU,
          joinFailure: OU
        } = jU;
        return void 0 === OU ? null : "refused" === OU.at ? (this.deps.Hu("game_server_route", "cf_join_refused", OU.code), null) : (this.deps.Hu("game_server_route", `cf_join_failed:${OU.at}`, OU.code), null !== eU && this.deps.Hu("game_server_route", "cf_failed_since_route", eU), this.aliasFailedAt = this.deps.now(), void 0 === FU ? null : "cloudflare" === (null === (nU = this.stored()) || void 0 === nU ? void 0 : nU.route) && "ours" === (await this.probeHost(UU)).answer ? "cloudflare" === this.heldRoute() && qU.has(OU.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(UU) {
        return (0, nU.q)(UU) && "direct" !== this.heldRoute()
      }
      settle(UU) {
        let {
          outcome: jU,
          cfMs: eU
        } = UU;
        return this.deps.Hu("game_server_route", jU, eU), "blocked" === jU && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(UU) {
        const jU = this.probeHost((0, nU.g)(UU));
        if ("none" !== (await this.probeHost(UU)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: eU,
          ms: FU
        } = await jU;
        return "ours" !== eU && "ipv6Refused" !== eU ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(UU)).answer ? {
          outcome: "direct_reachable",
          cfMs: FU
        } : {
          outcome: "ipv6Refused" === eU ? "blocked_ipv6" : "blocked",
          cfMs: FU
        }
      }
      async reportRtt(UU, jU, eU) {
        const nU = "ours" === (await this.probeHost(UU)).answer ? await this.probeHost(UU) : null;
        "ours" === (null === nU || void 0 === nU ? void 0 : nU.answer) ? this.deps.Hu("game_server_rtt", jU, nU.ms): this.deps.Hu("game_server_rtt", eU, 0)
      }
      probeHost(UU) {
        return this.deps.probe(`https://${UU}/version`, 8e3)
      }
      stored() {
        return function(UU) {
          if ("object" !== typeof UU || null === UU) return null;
          const {
            route: jU,
            until: eU
          } = UU;
          return "cloudflare" !== jU && "direct" !== jU || "number" !== typeof eU ? null : {
            route: jU,
            until: eU
          }
        }(this.deps.storage.getItem(uU))
      }
      heldRoute() {
        const UU = this.stored();
        return null !== UU && UU.until > this.deps.now() ? UU.route : null
      }
      store(UU) {
        this.deps.storage.setItem(uU, UU)
      }
    }({
      storage: FU.g,
      probe: async function(UU, jU) {
        const eU = performance.now(),
          nU = await (0, pU.s)(UU, {
            cache: "no-store"
          }, jU, (async UU => {
            const jU = Math.round(performance.now() - eU);
            return {
              answer: await AU(UU),
              ms: jU
            }
          }));
        return null !== nU && void 0 !== nU ? nU : {
          answer: "none",
          ms: 0
        }
      },
      Hu: wU.D,
      enabled: !(0, OU.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: UU => new Promise((jU => {
        setTimeout(jU, UU)
      })),
      sleep: KU.c,
      seatLegs: TU.f
    })
  },
  42199: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => AU,
      f: () => qU,
      j: () => lU,
      l: () => uU
    });
    var nU = eU(474),
      FU = eU(1162),
      OU = eU(1252),
      pU = eU(32);
    const KU = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      TU = "playSessionGameNameWithVariation",
      wU = "wasMatchmakePlayer";

    function qU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h;
      (0, OU.g)(UU, KU)
    }

    function uU() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).setItem(wU, !0)
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h;
      return (0, OU.e)(UU, KU)
    }

    function lU(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.h;
      const eU = (0, OU.e)(jU, KU),
        qU = function(UU) {
          const jU = UU.getItem(TU);
          return "string" !== typeof jU ? null : jU
        }(jU),
        uU = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).getItem(wU)
        }(jU);
      let AU;
      return AU = null !== eU && null !== qU && (0, OU.f)(jU, KU) && function(UU, jU, eU) {
          const FU = (0, nU.Nb)(UU),
            OU = (0, nU.Nb)(jU),
            pU = (0, nU.Ib)(UU),
            KU = (0, nU.Ib)(jU);
          return !(FU !== OU || !eU) || FU === OU && pU === KU
        }(qU, UU, uU) ? eU : (0, FU.d)(), (0, OU.k)(jU, KU, AU), jU.setItem(TU, UU),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.h).removeItem(wU)
        }(jU), AU
    }
  },
  42191: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => SU,
      d: () => cU
    });
    var nU = eU(789),
      FU = eU(144),
      OU = eU(1047),
      pU = eU(785),
      KU = eU(3977),
      TU = eU(474),
      wU = eU(794),
      qU = eU(2534),
      uU = eU(1692),
      AU = eU(7123),
      lU = eU(113),
      JU = eU(858),
      WU = eU(2427),
      aU = eU(819),
      zU = eU(42199),
      fU = eU(32),
      tU = eU(1246),
      HU = eU(2242),
      DU = eU(1054),
      RU = eU(41868),
      LU = eU(1827);

    function SU() {
      var UU, jU;
      return [...null !== (UU = navigator.languages) && void 0 !== UU ? UU : [null !== (jU = navigator.language) && void 0 !== jU ? jU : "none"], "EN-gb"]
    }

    function cU(UU, jU, eU, cU, NU) {
      const XU = (0, nU.i)(jU) ? (0, nU.v)(jU) : null,
        oU = UU.isLoggedIn() && void 0 !== (0, FU.c)(OU.i, JU.siteUsed) ? (0, DU.f)() : null,
        {
          review: EU
        } = (0, LU.d)(),
        BU = {
          cookies: (0, WU.getAllCookiesForGameNameWithVariation)(jU),
          isMobile: (0, lU.isMobile)(),
          isUsingCustomGameTexturePack: null !== XU && NU(XU),
          generalCookies: {
            joinDiscord: !!fU.g.getItem("DiscordPressed"),
            newGo: AU.e,
            ...(0, HU.g)(UU.getMetricsCookies()),
            trafficCode: cU,
            compliance: lU.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, lU.getBrowserName)(),
            version: (0, lU.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, lU.getPlatformType)(),
            deviceType: (0, aU.d)()
          },
          isLoggedIn: UU.isLoggedIn(),
          lobbyName: eU,
          languages: SU(),
          version: pU.b,
          siteUsed: JU.siteUsed,
          subsiteUsed: JU.subsiteUsed,
          playSessionId: (0, zU.j)(jU),
          visitSessionId: (0, tU.getVisitSessionId)(),
          clientReason: qU.p.reason,
          budgetBasis: (0, RU.l)(),
          utcOffsetMinutes: (0, KU.e)(),
          ...null !== uU.l && {
            diagClaim: uU.l.claimId
          },
          ...null !== oU && {
            webGpuLoss: oU
          },
          ...null !== EU && {
            review: EU
          }
        };
      return null !== XU && (0, TU.Hc)(XU) ? (BU.lobbyName = (0, nU.h)(XU, (0, nU.s)(jU), eU), {
        roomName: `classic_${wU.f}`,
        joinOptions: BU
      }) : {
        roomName: jU,
        joinOptions: BU
      }
    }
  },
  42228: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => FU
    });
    var nU = eU(1686);

    function FU(UU) {
      const jU = Math.round(performance.now());
      if ("finish" === UU.step) {
        const {
          tookMs: eU,
          ...FU
        } = UU;
        (0, nU.logClientMeasurement)("wasm_load_ahead", {
          ms: jU,
          took: Math.round(eU)
        }, FU)
      } else(0, nU.logClientMeasurement)("wasm_load_ahead", {
        ms: jU
      }, UU)
    }
  },
  9832: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => TU,
      g: () => FU,
      i: () => OU,
      m: () => pU,
      q: () => KU
    });
    const nU = "cf-";

    function FU(UU) {
      return `${nU}${UU}`
    }

    function OU(UU) {
      return UU.slice(nU.length)
    }

    function pU(UU) {
      return UU.startsWith(FU("game-server-"))
    }

    function KU(UU) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(UU)
    }
    const TU = "ipv6_unsupported"
  },
  42215: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => FU
    });
    var nU = eU(136);

    function FU(UU) {
      var jU, eU;
      return null !== (jU = null === (eU = (0, nU.k)(UU)) || void 0 === eU ? void 0 : eU.defaultListedVariation) && void 0 !== jU ? jU : UU
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);