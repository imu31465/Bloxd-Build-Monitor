export const id = 171;
export const ids = [171];
export const modules = {
  10192: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => uO
    });
    var TO = MO(96);
    const SO = "AW-16469618203",
      HO = !(0, TO.isMobileApp)();

    function IO() {
      HO && window.gtag("config", SO)
    }

    function uO() {
      HO && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${SO}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41819: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => HO,
      h: () => IO,
      i: () => uO
    });
    let TO = !1;
    const SO = [];

    function HO() {
      return TO
    }

    function IO(OO) {
      if (TO === OO) return !1;
      TO = OO;
      for (const DO of SO) DO();
      return !0
    }

    function uO(OO) {
      SO.push(OO)
    }
  },
  41810: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => uO,
      d: () => IO,
      g: () => kO
    });
    var TO = MO(41813);
    let SO = 0;
    const HO = new Set;

    function IO(OO) {
      SO++;
      const DO = (0, TO.f)(),
        MO = () => {
          if (DO(), SO--, 0 === SO)
            for (const OO of [...HO]) OO()
        };
      return OO.then(MO, MO), OO
    }

    function uO() {
      return SO > 0
    }

    function kO(OO) {
      return new Promise((DO => {
        let MO = !1;
        const TO = () => {
            MO || (MO = !0, clearTimeout(IO), HO.delete(TO), setTimeout(DO, 0))
          },
          IO = setTimeout(TO, OO);
        0 !== SO ? HO.add(TO) : TO()
      }))
    }
  },
  41787: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => HO
    });
    const TO = 2;

    function SO(OO) {
      var DO;
      return !0 !== (null === OO || void 0 === OO ? void 0 : OO.saveData) && !/2g$/.test(null !== (DO = null === OO || void 0 === OO ? void 0 : OO.effectiveType) && void 0 !== DO ? DO : "")
    }

    function HO() {
      return SO(navigator.connection)
    }

    function IO(OO) {
      return function(OO, DO, MO) {
        return void 0 !== OO && SO(OO) && "cellular" !== OO.type && (MO || void 0 !== DO && DO > 0 && DO <= TO)
      }(navigator.connection, navigator.hardwareConcurrency, OO)
    }
  },
  41782: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      loadCharacterCustomisationUI: () => ND,
      loadCharacterPreview: () => lD,
      loadGameAheadOfCode: () => fD,
      matchmakeAndPlay: () => rD,
      matchmakeForAhead: () => ID,
      setUpGame: () => dD
    });
    var TO = MO(1538),
      SO = MO(662),
      HO = MO(13),
      IO = MO(7233),
      uO = MO(41787),
      kO = MO(957),
      aO = MO(2143),
      QO = MO(5667),
      LO = MO(5684),
      gO = MO(5637),
      zO = MO(5691),
      EO = MO(5711);
    var PO = MO(96),
      xO = MO(27),
      XO = MO(5689);
    const pO = "shaderPackListingCheckedAt",
      wO = 36e5;
    var CO = MO(675),
      ZO = MO(374),
      KO = MO(9481),
      UO = MO(372),
      sO = MO(41815),
      AO = MO(18),
      RO = MO(1520),
      jO = MO(2420),
      eO = MO(2207),
      yO = MO(2466),
      iO = MO(5964),
      YO = MO(1770),
      WO = MO(1779),
      fO = MO(1989),
      NO = MO(1501),
      lO = MO(41794),
      dO = MO(9463),
      qO = MO(2310),
      hO = MO(10192),
      rO = MO(6442),
      cO = MO(12921),
      JO = MO(41810),
      BO = MO(12927),
      mO = MO(861),
      FO = MO(937),
      tO = MO(12913),
      oO = MO(1748),
      vO = MO(2379);
    const VO = {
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
      bO = new Set([...dO.b, "seat_timeout"]);

    function GO(OO, DO) {
      if (!OO.isError() || DO.direct || DO.review) return null;
      const {
        code: MO,
        debugResult: TO
      } = OO.asError(), {
        WO: HO,
        gameRefused: IO,
        rematch: uO,
        gameServerUnreachable: kO,
        joinFailure: aO,
        error: QO
      } = TO;
      return !0 === HO || !0 === IO || !0 === uO ? null : MO === SO.l.REQUEST_TO_MATCHMAKING ? (0, vO.f)(QO) && !DO.updateRejoin && !0 !== TO.serverWaitEnded ? "matchmake" : null : MO !== SO.l.CONNECT_TO_GAME_SERVER || void 0 === aO ? null : "refused" === aO.at ? aO.code === mO.d.lobbyIsFull.code && DO.quickPlay ? "place_gone" : null : void 0 !== kO && bO.has(aO.at) ? "timedOut" === kO ? "timeout" : "network" : null
    }
    const nO = {
      readFlag: () => (0, oO.l)(FO.b, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: dO.d,
      reportFailure: tO.e,
      reportOutcome: jO.t,
      now: () => performance.now()
    };
    async function OD(OO, DO, MO) {
      var TO;
      let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : nO;
      const HO = await OO(!1),
        IO = GO(HO, DO);
      if (null === IO || !0 === (null === (TO = DO.matchmadeAgain) || void 0 === TO ? void 0 : TO.call(DO))) return HO;
      SO.reportFailure(HO);
      const uO = SO.now();
      if (!await async function(OO, DO, MO, TO) {
          const {
            route: SO
          } = MO;
          if (DO.aborted || MO.pageHidden() || SO.holdsAlias() || SO.aliasFailurePending() || !SO.hasAutoRetry()) return !1;
          let HO = await MO.readFlag();
          if (!1 === HO || DO.aborted) return !1;
          if (!await SO.waitToRetry(DO) || MO.pageHidden()) return !1;
          if (null === HO) {
            if (HO = await MO.readFlag(), DO.aborted) return !1;
            null === HO && MO.reportOutcome(VO[OO].unreadable, MO.now() - TO)
          }
          return !0 === HO && !MO.pageHidden() && SO.takeAutoRetry()
        }(IO, MO, SO, uO)) return HO;
      console.log(`Joining again after a ${IO} failure`);
      const kO = await OO(!0);
      return MO.aborted ? kO.isError() ? HO : kO : kO.isError() && !(0, tO.b)(kO.asError().debugResult) ? kO : (SO.reportOutcome(kO.isError() ? VO[IO].failed : VO[IO].ok, SO.now() - uO), kO.isError() && function(OO, DO) {
        return null !== GO(OO, {
          ...DO,
          updateRejoin: !1
        }) || !0 === OO.asError().debugResult.rematch
      }(kO, DO) ? HO : kO)
    }

    function DD(OO) {
      null !== OO && dO.d.afterAliasJoinLeft(performance.now() - OO)
    }

    function MD() {
      return TO.d.errorWithCode("Left the game while it loaded", SO.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        WO: !0
      })
    }

    function TD(OO, DO, MO, TO, SO) {
      const HO = SD(OO);
      !(0, CO.B)(HO) && (0, rO.h)() && fO.d.getLobbyKnownPlayers(MO, DO, HO).then((OO => {
        !0 !== (null === TO || void 0 === TO ? void 0 : TO.aborted) && (0, rO.i)(OO.knownPlayers, SO)
      })).catch((OO => {
        console.warn("Couldn't read the lobby's friends and network players", OO), !0 !== (null === TO || void 0 === TO ? void 0 : TO.aborted) && (0, rO.i)([], SO)
      }))
    }

    function SD(OO) {
      return OO instanceof ZO.e ? OO.getLobbyName() : OO
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const HD = 1e4;

    function ID(OO, DO, MO, HO) {
      let IO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        uO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : IO,
        kO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        aO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, eO.l)();
      const QO = performance.now();
      return (0, JO.d)(async function(OO, DO, MO, HO) {
        let IO = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          uO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          kO = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          aO = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, CO.B)(OO) && !(OO instanceof ZO.e) && OO.length > UO.L) return console.error("Invalid lobby ID:", OO), TO.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", SO.l.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let QO = (0, rO.b)(IO);
        const LO = () => {
          (0, rO.f)(QO) && (0, rO.b)(uO)
        };
        kO && TD(OO, DO, MO, HO, QO);
        return await fO.d.matchmakePlayer(MO, OO, DO, (0, lO.e)(), aO, (0, WO.j)()).then((SO => {
          if (!1 === SO.succeeded) return LO(), (0, BO.h)(SO.failReason, SO.retryAfterMs);
          const {
            gameServerHost: IO,
            lobbyName: uO,
            gameNameWithVariation: aO
          } = SO, gO = SD(OO);
          if (void 0 !== SO.knownPlayers || (0, CO.B)(gO)) {
            var zO;
            (0, rO.i)(null !== (zO = SO.knownPlayers) && void 0 !== zO ? zO : [], QO)
          } else {
            ((0, UO.nb)(gO) !== (0, UO.nb)(uO) || !(0, UO.C)(uO) && (0, sO.c)(aO) !== (0, sO.c)(DO)) && !0 !== (null === HO || void 0 === HO ? void 0 : HO.aborted) && (0, rO.f)(QO) ? (QO = (0, rO.b)(), TD(uO, aO, MO, HO, QO)) : !kO && !0 !== (null === HO || void 0 === HO ? void 0 : HO.aborted) && (0, rO.f)(QO) && TD(OO, DO, MO, HO, QO)
          }
          const EO = uD(dO.d.hostFor(IO));
          return EO.isError() ? (LO(), EO.asError().forward()) : TO.d.value({
            endpoint: EO.getValue(),
            gameNameWithVariation: aO,
            lobbyName: uO
          })
        })).catch((OO => (console.error("Bad response from the matchmaking server:", OO), LO(), (0, BO.j)(OO))))
      }(OO, DO, MO, HO, uO, IO, kO, aO).then((OO => ({
        result: OO,
        at: performance.now(),
        askedAt: QO
      }))))
    }

    function uD(OO) {
      const DO = NO.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(OO);
      return DO.isError() ? TO.d.errorWithCode(DO.asError().message, SO.l.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : TO.d.value(DO.getValue())
    }
    window.leaveGame = () => {
      (0, WO.k)("/")
    };
    var kD = MO(2627),
      aD = MO(383),
      QD = MO(41819),
      LD = MO(2345),
      gD = MO(2146),
      zD = MO(2573);

    function ED() {
      return !1 !== kD.c.get("canCustomiseChar")
    }
    let PD = !1;
    var xD = MO(7238),
      XD = MO(1540),
      pD = MO(888),
      wD = MO(41826),
      CD = MO(1680),
      ZD = MO(12902);
    let KD = !1;

    function UD() {
      return {
        joinStarted: IO.c,
        language: XD.d.get().getCurrentLanguageCode()
      }
    }

    function sD() {
      return new Promise((OO => {
        (0, xD.w)(OO)
      }))
    }

    function AD() {
      (0, IO.c)() || (0, ZD.loadWasmPlayAhead)().catch((OO => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", OO)
      }))
    }

    function RD(OO) {
      KD || (0, wD.e)({
        step: "skip",
        reason: OO
      })
    }

    function jD() {
      (0, IO.c)() ? RD("join_first"): (0, ZD.importClientLoad)().then((async OO => {
        if ((0, IO.c)()) return void RD("join_first");
        KD = !0, (0, CD.p)("prefetch");
        const DO = OO.startLoadAheadOfJoin(UD());
        (0, pD.d)((() => {
          (0, IO.c)() || OO.probeWebgl2AheadOfJoin()
        })), await DO, (0, pD.d)(AD)
      }), (OO => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", OO), RD("chunk_failed")
      }))
    }
    var eD = MO(2136),
      yD = MO(1217),
      iD = MO(1415);

    function YD() {
      iD.userContextManager.getCurrentUserContext().then((OO => {
        OO.markTrafficCodeWanted()
      }), (() => {}))
    }
    let WD = null;

    function fD(OO, DO) {
      (WD ??= (0, oO.l)(FO.v).then((OO => !0 === OO), (() => !1)), WD).then((async MO => {
        if (!MO || !DO()) return;
        const TO = await (0, ZD.loadWasmPlay)();
        DO() && TO.loadGameAheadOfCode(OO, DO)
      })).catch((() => {}))
    }

    function ND() {
      return Promise.all([MO.e(270), MO.e(307)]).then((() => MO(55430)))
    }

    function lD() {
      return MO.e(270).then((() => MO(55434)))
    }
    async function dD() {
      return await async function() {
        if ((0, xD.h)()) {
          if ((0, uO.h)()) try {
            await (0, xD.v)("wasm loads ahead");
            const OO = await (0, ZD.importClientLoad)();
            KD = !0, await Promise.race([OO.startLoadAheadOfJoin(UD()), sD()]), await (0, xD.v)("wasm previews");
            const {
              pagePreviews: DO
            } = await Promise.all([MO.e(219), MO.e(110), MO.e(125), MO.e(296), MO.e(315), MO.e(200), MO.e(295), MO.e(132), MO.e(294), MO.e(116), MO.e(61), MO.e(199), MO.e(352), MO.e(87)]).then((() => MO(55448)));
            DO().prefetch((0, xD.h)() ? xD.v : void 0)
          } catch (OO) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", OO)
          }
          await sD()
        }
      }(), (0, ZD.loadWasmPreviews)()
    }
    PD || (PD = !0, document.addEventListener("keydown", (OO => {
      ! function(OO, DO) {
        var MO, TO, SO;
        if (!HO.e.get("isKeydownEnabled") || OO.repeat || (0, LD.b)(OO)) return;
        if ("Escape" !== OO.key && (0, LD.d)(OO.target)) return;
        const IO = OO.code;
        "Escape" === OO.key ? (0, gD.j)(OO) : null !== (MO = zD.w.OpenSettings) && void 0 !== MO && MO.includes(IO) ? (0, gD.P)(OO) : null !== (TO = zD.w.OpenCharacterCustomization) && void 0 !== TO && TO.includes(IO) ? (0, QD.e)() || (0, gD.R)(OO, aD.s.CUSTOMISATION, DO()) : null !== (SO = zD.w.ShowDebugOverlay) && void 0 !== SO && SO.includes(IO) && HO.e.set({
          showDebugOverlay: !HO.e.get("showDebugOverlay")
        })
      }(OO, ED)
    }))), (0, uO.h)() ? (0, CD.d)((() => {
      (0, aO.f)(jD)
    })) : RD("save_data");
    const qD = HO.e.get("router");
    null === qD ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function OO(DO) {
        if ((0, yD.d)(DO.state.location.pathname)) return YD(), void(0, ZD.loadWasmPlay)().catch((() => {}));
        const MO = DO.subscribe((TO => {
          (0, yD.d)(TO.location.pathname) && (MO(), YD(), (0, eD.d)().then((() => {
            OO(DO)
          })))
        }))
      }(qD),
      function() {
        const {
          canUseShaderPacks: OO
        } = PO.featureFlags.settings;
        var DO, TO;
        (0, LO.m)(OO) && !(0, LO.i)(OO) && (DO = xO.g.getItem(pO), TO = Date.now(), "number" !== typeof DO || TO < DO || TO - DO >= wO) && (0, aO.f)((() => {
          (async function() {
            if ("landingPage" !== HO.e.get("gameState")) return;
            const OO = await (0, XO.f)();
            if (void 0 === (null === OO || void 0 === OO ? void 0 : OO.listing)) return;
            xO.g.setItem(pO, Date.now());
            const {
              followListingUpdates: DO
            } = await Promise.all([MO.e(110), MO.e(196), MO.e(197), MO.e(144)]).then((() => MO(55439)));
            await DO(OO, OO.listing) || xO.g.removeItem(pO)
          })().catch((OO => {
            console.error("Failed to check the shader pack listing for an update", OO)
          }))
        }))
      }(), gO.shaderPackPage.prefetchHint() && (0, uO.h)() && (0, aO.f)((() => {
        (0, IO.c)() || (0, QO.b)() || (0, zO.shaderPackPresetTestUndecided)() || (0, EO.shaderPackPresetV2Undecided)() || (0, zO.shaderPackPresetTestLeftHere)() || (0, kO.b)() || ((0, LO.e)(!0), gO.shaderPackPage.loadAhead().finally((() => {
          (0, LO.e)(!1)
        })))
      }));
    const hD = function(OO) {
      const DO = function(OO) {
        return async function(DO, MO, HO, IO, uO, kO, aO) {
          let {
            retrying: QO,
            state: LO
          } = DO;
          const gO = QO ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let zO, EO = performance.now();
          kO.addEventListener("abort", (() => {
            (0, rO.b)()
          }), {
            once: !0
          });
          const {
            serverWait: PO
          } = LO, xO = function() {
            let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return ID(MO, HO, uO, kO, OO, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, CO.B)(IO)) {
            if (kO.aborted) return MD();
            const OO = MO instanceof ZO.e || QO ? null : (0, cO.i)((0, cO.c)(MO, HO));
            let DO = await (null !== OO && void 0 !== OO ? OO : xO(!1, QO)),
              TO = null === OO ? DO : null;
            if (null !== OO && performance.now() - DO.at > HD && !kO.aborted) {
              const OO = await xO(!0);
              TO = OO, OO.result.isError() && !DO.result.isError() || (DO = OO)
            }
            const SO = await (0, BO.p)(DO, (OO => xO(!1, !1, !0, OO)), PO);
            if (null === SO) return MD();
            SO !== DO && (TO = SO), null !== TO && (null === gO || void 0 === gO || gO.markAnswer("own", TO)), DO = SO;
            const IO = DO.result;
            if (EO = DO.at, kO.aborted || iO.e.matchmakingEnded(IO.isError() ? null : DO.at), IO.isError()) {
              const OO = IO.asError();
              return console.log("Join room did not succeed, reason:", OO.message), OO.forward()
            }
            zO = IO.getValue(), dO.d.afterMatchmade(zO.endpoint)
          } else {
            iO.e.skipPlayWait(), TD(MO, HO, uO, kO, (0, rO.b)());
            const OO = uD(IO.replace("https://", "").replace("http://", ""));
            if (OO.isError()) return OO.asError().forward();
            zO = {
              endpoint: OO.getValue(),
              gameNameWithVariation: HO,
              lobbyName: MO instanceof ZO.e ? MO.getLobbyName() : MO
            }
          }
          if (kO.aborted) return MD();
          console.log(`Connecting to ${zO.gameNameWithVariation} in lobby ${zO.lobbyName} on game server ${zO.endpoint}`), AO.k.kL("matchmakeAndPlayStepCompleted", {
            step: SO.l.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, jO.l)((0, CO.B)(IO) ? gO : null), LO.loadStartMarked || (yO.d.markGameLoadStart((0, qO.f)()), LO.loadStartMarked = !0), (0, WO.o)({
            websocketUrl: zO.endpoint,
            gameNameWithVariation: zO.gameNameWithVariation,
            lobbyName: zO.lobbyName
          }), AO.k.kL("loadingScreenState", "loadingPage:loadingGame");
          const XO = async () => {
            const OO = await async function(OO, DO, MO) {
              const TO = await (0, BO.p)(await OO(!1, !1), (DO => OO(!0, DO)), MO);
              if (null === TO) return MD();
              const SO = TO.result;
              if (!SO.isError() && !DO.aborted) {
                const {
                  endpoint: OO,
                  gameNameWithVariation: DO,
                  lobbyName: MO
                } = SO.getValue();
                (0, WO.o)({
                  websocketUrl: OO,
                  gameNameWithVariation: DO,
                  lobbyName: MO
                })
              }
              return SO
            }(((OO, DO) => xO(!1, !0, OO, DO)), kO, PO);
            return OO.isError() || (zO = OO.getValue(), EO = performance.now()), OO
          }, pO = !(0, CO.B)(IO), wO = DO => OO({
            place: zO,
            userContext: uO,
            direct: pO,
            matchedAt: EO,
            rematch: XO
          }, DO), UO = () => (0, KO.j)(new URL(zO.endpoint).hostname), sO = UO() ? performance.now() : null, eO = pO ? {
            result: await wO(kO),
            blockedAt: null,
            failureChecked: !1
          } : await async function(OO, DO, MO) {
            const TO = new RO.d(MO),
              SO = new AbortController;
            let HO = null,
              IO = !1,
              uO = null;
            const kO = dO.d.checkStalledJoin(OO, SO.signal, (() => IO)).then((OO => {
              uO = OO, "blocked" === OO && (HO = performance.now(), TO.controller.abort())
            }));
            try {
              const OO = await DO(TO.signal);
              return IO = OO.isError() && void 0 !== OO.asError().debugResult.gameServerUnreachable, SO.abort(), IO && await kO, {
                result: OO,
                blockedAt: HO,
                failureChecked: "reported" === uO
              }
            } finally {
              SO.abort(), TO.unfollow()
            }
          }(zO.endpoint, wO, kO);
          let fO = null !== sO && void 0 !== sO ? sO : eO.blockedAt,
            NO = eO.result;
          const lO = () => null === fO ? null : performance.now() - fO,
            JO = NO.isError() && !0 === NO.asError().debugResult.rematch,
            mO = JO && !QO;
          let FO = null;
          if (!NO.isError() || pO || kO.aborted || JO || null !== eO.blockedAt || eO.failureChecked || (FO = await dO.d.afterJoinFailed(zO.endpoint, NO.asError().debugResult, lO())), NO.isError() && !pO && ("reroute" === FO || !kO.aborted && (mO || null !== eO.blockedAt))) {
            if (JO || (fO ??= performance.now(), AO.k.kL("gameServerRouteSwitched")), kO.aborted) return DD(fO), MD();
            console.log("Matchmaking again"), LO.matchmadeAgain = !0;
            const OO = await XO();
            if (OO.isError()) return OO.asError().forward();
            if (kO.aborted) return DD(fO), MD();
            NO = await wO(kO), FO = null, !NO.isError() || kO.aborted || JO && !UO() || (FO = await dO.d.afterJoinFailed(zO.endpoint, NO.asError().debugResult, lO()))
          }
          if (NO.isError() && "retry" === FO && !kO.aborted && dO.d.takeAutoRetry()) {
            if (!await dO.d.waitToRetry(kO)) return MD();
            console.log("Joining through Cloudflare again"), LO.matchmadeAgain = !0;
            const OO = await XO();
            if (kO.aborted) return MD();
            if (OO.isError()) return dO.d.afterAutoRetryFailed(null), NO.asError().forward();
            if (NO = await wO(kO), NO.isError() && !kO.aborted) {
              const OO = NO.asError().debugResult;
              await dO.d.afterJoinFailed(zO.endpoint, OO, null), dO.d.afterAutoRetryFailed(OO)
            } else if (!NO.isError()) {
              var tO;
              dO.d.afterAutoRetryJoined(null !== (tO = lO()) && void 0 !== tO ? tO : 0)
            }
          }
          return NO.isError() ? (!0 === NO.asError().debugResult.WO && kO.aborted && DD(fO), NO.asError().forward()) : (dO.d.afterJoined(zO.endpoint), AO.k.kL("joinedGame", {
            gameNameWithVariation: zO.gameNameWithVariation,
            lobbyName: zO.lobbyName
          }), (0, YO.bb)(), (0, hO.h)(), TO.d.value({
            gameNameWithVariation: zO.gameNameWithVariation,
            lobbyName: zO.lobbyName
          }))
        }
      }(OO);
      return function() {
        for (var OO = arguments.length, MO = new Array(OO), TO = 0; TO < OO; TO++) MO[TO] = arguments[TO];
        const [SO, , HO, , IO, uO] = MO, kO = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new BO.e(IO, (OO => {
            AO.k.kL("waitingForServer", OO)
          }))
        };
        return OD((OO => DO({
          retrying: OO,
          state: kO
        }, ...MO)), {
          direct: !(0, CO.B)(HO),
          quickPlay: (0, CO.B)(SO),
          updateRejoin: uO,
          review: (0, WO.j)(),
          matchmadeAgain: () => kO.matchmadeAgain
        }, IO)
      }
    }((async function(OO, DO) {
      let {
        place: MO,
        userContext: HO,
        direct: IO,
        matchedAt: uO,
        rematch: kO
      } = OO;
      const aO = IO ? 1 / 0 : uO;
      let QO;
      try {
        QO = await (0, ZD.loadWasmPlay)()
      } catch (LO) {
        return console.error("The wasm client did not load:", LO), (0, WO.o)({
          websocketUrl: null
        }), TO.d.errorWithCode(String(LO), SO.l.CONNECT_TO_GAME_SERVER, {
          error: LO,
          severity: DO.aborted ? "low" : "medium",
          WO: DO.aborted
        })
      }
      return QO.playWasmGame({
        userContext: HO,
        place: MO,
        matchedAt: aO,
        rematch: kO
      }, DO)
    }));

    function rD() {
      return (0, ZD.loadWasmPlay)().catch((() => {})), hD(...arguments)
    }
  },
  9463: (OO, DO, MO) => {
    MO.d(DO, {
      b: () => QO,
      d: () => zO
    });
    var TO = MO(9481),
      SO = MO(27),
      HO = MO(761),
      IO = MO(1520),
      uO = MO(2476),
      kO = MO(9472),
      aO = MO(2420);
    const QO = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      LO = "gameServerRoute";
    async function gO(OO) {
      if (!OO.ok) {
        const DO = await OO.text().catch((() => ""));
        return 403 === OO.status && DO === TO.e ? "ipv6Refused" : "other"
      }
      const DO = await OO.json().catch((() => null));
      return "object" === typeof DO && null !== DO && Number.isFinite(DO.version) ? "ours" : "other"
    }
    const zO = new class {
      constructor(OO) {
        this.deps = OO, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(OO) {
        return (0, TO.k)(OO) && this.holdsAlias() ? (0, TO.h)(OO) : OO
      }
      async afterJoinFailed(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const SO = new URL(OO).hostname;
        return (0, TO.j)(SO) ? await this.afterAliasJoinFailed(SO, DO, MO) : void 0 !== DO.gameServerUnreachable && this.checksJoinsTo(SO) && this.settle(await this.check(SO)) ? "reroute" : null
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
        const DO = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(DO, OO).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(OO) {
        this.deps.enabled && this.deps.xL("game_server_route", "cf_retry_joined", OO)
      }
      afterAutoRetryFailed(OO) {
        if (!this.deps.enabled) return;
        if (null === OO) return void this.deps.xL("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: DO
        } = OO;
        void 0 === DO ? this.deps.xL("game_server_route", "cf_retry_failed:other", 0) : "refused" === DO.at ? this.deps.xL("game_server_route", "cf_retry_failed:refused", DO.code) : this.deps.xL("game_server_route", `cf_retry_failed:${DO.at}`, DO.code)
      }
      afterMatchmade(OO) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const DO = (0, TO.j)(new URL(OO).hostname);
        this.deps.xL("game_server_route", DO ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(OO, DO, MO) {
        const TO = new URL(OO).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(TO) || !await this.deps.seatLegs.whenSlow(DO)) return null;
        const SO = this.deps.seatLegs.answered,
          HO = await this.check(TO);
        return MO() ? this.settle(HO) ? "blocked" : "reported" : "blocked" !== HO.outcome || DO.aborted || this.deps.seatLegs.answered !== SO ? null : (this.settle(HO), "blocked")
      }
      afterAliasJoinLeft(OO) {
        this.deps.enabled && this.deps.xL("game_server_route", "cf_join_left", OO)
      }
      afterJoined(OO) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const DO = new URL(OO).hostname,
          MO = (0, TO.j)(DO);
        if (MO) this.deps.xL("game_server_route", "cf_join", 0);
        else if (!(0, TO.k)(DO) || this.deps.random() >= .01) return;
        const SO = MO ? (0, TO.i)(DO) : DO;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(SO, "direct", "direct_failed"), await this.reportRtt((0, TO.h)(SO), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(OO, DO, MO) {
        var TO;
        let {
          gameServerUnreachable: SO,
          joinFailure: HO
        } = DO;
        return void 0 === HO ? null : "refused" === HO.at ? (this.deps.xL("game_server_route", "cf_join_refused", HO.code), null) : (this.deps.xL("game_server_route", `cf_join_failed:${HO.at}`, HO.code), null !== MO && this.deps.xL("game_server_route", "cf_failed_since_route", MO), this.aliasFailedAt = this.deps.now(), void 0 === SO ? null : "cloudflare" === (null === (TO = this.stored()) || void 0 === TO ? void 0 : TO.route) && "ours" === (await this.probeHost(OO)).answer ? "cloudflare" === this.heldRoute() && QO.has(HO.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(OO) {
        return (0, TO.k)(OO) && "direct" !== this.heldRoute()
      }
      settle(OO) {
        let {
          outcome: DO,
          cfMs: MO
        } = OO;
        return this.deps.xL("game_server_route", DO, MO), "blocked" === DO && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(OO) {
        const DO = this.probeHost((0, TO.h)(OO));
        if ("none" !== (await this.probeHost(OO)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: MO,
          ms: SO
        } = await DO;
        return "ours" !== MO && "ipv6Refused" !== MO ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(OO)).answer ? {
          outcome: "direct_reachable",
          cfMs: SO
        } : {
          outcome: "ipv6Refused" === MO ? "blocked_ipv6" : "blocked",
          cfMs: SO
        }
      }
      async reportRtt(OO, DO, MO) {
        const TO = "ours" === (await this.probeHost(OO)).answer ? await this.probeHost(OO) : null;
        "ours" === (null === TO || void 0 === TO ? void 0 : TO.answer) ? this.deps.xL("game_server_rtt", DO, TO.ms): this.deps.xL("game_server_rtt", MO, 0)
      }
      probeHost(OO) {
        return this.deps.probe(`https://${OO}/version`, 8e3)
      }
      stored() {
        return function(OO) {
          if ("object" !== typeof OO || null === OO) return null;
          const {
            route: DO,
            until: MO
          } = OO;
          return "cloudflare" !== DO && "direct" !== DO || "number" !== typeof MO ? null : {
            route: DO,
            until: MO
          }
        }(this.deps.storage.getItem(LO))
      }
      heldRoute() {
        const OO = this.stored();
        return null !== OO && OO.until > this.deps.now() ? OO.route : null
      }
      store(OO) {
        this.deps.storage.setItem(LO, OO)
      }
    }({
      storage: SO.g,
      probe: async function(OO, DO) {
        const MO = performance.now(),
          TO = await (0, IO.r)(OO, {
            cache: "no-store"
          }, DO, (async OO => {
            const DO = Math.round(performance.now() - MO);
            return {
              answer: await gO(OO),
              ms: DO
            }
          }));
        return null !== TO && void 0 !== TO ? TO : {
          answer: "none",
          ms: 0
        }
      },
      xL: aO.F,
      enabled: !(0, HO.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: OO => new Promise((DO => {
        setTimeout(DO, OO)
      })),
      sleep: uO.d,
      seatLegs: kO.k
    })
  },
  41803: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => gO,
      g: () => QO,
      j: () => zO,
      m: () => LO
    });
    var TO = MO(390),
      SO = MO(1086),
      HO = MO(1178),
      IO = MO(27);
    const uO = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      kO = "playSessionGameNameWithVariation",
      aO = "wasMatchmakePlayer";

    function QO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
      (0, HO.h)(OO, uO)
    }

    function LO() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).setItem(aO, !0)
    }

    function gO() {
      let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i;
      return (0, HO.c)(OO, uO)
    }

    function zO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : IO.i;
      const MO = (0, HO.c)(DO, uO),
        QO = function(OO) {
          const DO = OO.getItem(kO);
          return "string" !== typeof DO ? null : DO
        }(DO),
        LO = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).getItem(aO)
        }(DO);
      let gO;
      return gO = null !== MO && null !== QO && (0, HO.g)(DO, uO) && function(OO, DO, MO) {
          const SO = (0, TO.Xb)(OO),
            HO = (0, TO.Xb)(DO),
            IO = (0, TO.Rb)(OO),
            uO = (0, TO.Rb)(DO);
          return !(SO !== HO || !MO) || SO === HO && IO === uO
        }(QO, OO, LO) ? MO : (0, SO.d)(), (0, HO.i)(DO, uO, gO), DO.setItem(kO, OO),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : IO.i).removeItem(aO)
        }(DO), gO
    }
  },
  41794: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO,
      g: () => AO
    });
    var TO = MO(685),
      SO = MO(115),
      HO = MO(976),
      IO = MO(679),
      uO = MO(3892),
      kO = MO(390),
      aO = MO(693),
      QO = MO(2444),
      LO = MO(1636),
      gO = MO(6953),
      zO = MO(96),
      EO = MO(761),
      PO = MO(2341),
      xO = MO(718),
      XO = MO(41803),
      pO = MO(27),
      wO = MO(1173),
      CO = MO(2155),
      ZO = MO(983),
      KO = MO(41428),
      UO = MO(1779);

    function sO() {
      var OO, DO;
      return [...null !== (OO = navigator.languages) && void 0 !== OO ? OO : [null !== (DO = navigator.language) && void 0 !== DO ? DO : "none"], "EN-gb"]
    }

    function AO(OO, DO, MO, AO, RO) {
      const jO = (0, TO.m)(DO) ? (0, TO.w)(DO) : null,
        eO = OO.isLoggedIn() && void 0 !== (0, SO.e)(HO.j, EO.siteUsed) ? (0, ZO.f)() : null,
        {
          review: yO
        } = (0, UO.b)(),
        iO = {
          cookies: (0, PO.getAllCookiesForGameNameWithVariation)(DO),
          isMobile: (0, zO.isMobile)(),
          isUsingCustomGameTexturePack: null !== jO && RO(jO),
          generalCookies: {
            joinDiscord: !!pO.g.getItem("DiscordPressed"),
            newGo: gO.b,
            ...(0, CO.f)(OO.getMetricsCookies()),
            trafficCode: AO,
            compliance: zO.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, zO.getBrowserName)(),
            version: (0, zO.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, zO.getPlatformType)(),
            deviceType: (0, xO.c)()
          },
          isLoggedIn: OO.isLoggedIn(),
          lobbyName: MO,
          languages: sO(),
          version: IO.b,
          siteUsed: EO.siteUsed,
          subsiteUsed: EO.subsiteUsed,
          playSessionId: (0, XO.j)(DO),
          visitSessionId: (0, wO.getVisitSessionId)(),
          clientReason: QO.p.reason,
          budgetBasis: (0, KO.g)(),
          utcOffsetMinutes: (0, uO.j)(),
          ...null !== LO.o && {
            diagClaim: LO.o.claimId
          },
          ...null !== eO && {
            webGpuLoss: eO
          },
          ...null !== yO && {
            review: yO
          }
        };
      return null !== jO && (0, kO.Pc)(jO) ? (iO.lobbyName = (0, TO.i)(jO, (0, TO.t)(DO), MO), {
        roomName: `classic_${aO.e}`,
        joinOptions: iO
      }) : {
        roomName: DO,
        joinOptions: iO
      }
    }
  },
  41826: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => SO
    });
    var TO = MO(1627);

    function SO(OO) {
      const DO = Math.round(performance.now());
      if ("finish" === OO.step) {
        const {
          tookMs: MO,
          ...SO
        } = OO;
        (0, TO.logClientMeasurement)("wasm_load_ahead", {
          ms: DO,
          took: Math.round(MO)
        }, SO)
      } else(0, TO.logClientMeasurement)("wasm_load_ahead", {
        ms: DO
      }, OO)
    }
  },
  9481: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => kO,
      h: () => SO,
      i: () => HO,
      j: () => IO,
      k: () => uO
    });
    const TO = "cf-";

    function SO(OO) {
      return `${TO}${OO}`
    }

    function HO(OO) {
      return OO.slice(TO.length)
    }

    function IO(OO) {
      return OO.startsWith(SO("game-server-"))
    }

    function uO(OO) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(OO)
    }
    const kO = "ipv6_unsupported"
  },
  41815: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => SO
    });
    var TO = MO(111);

    function SO(OO) {
      var DO, MO;
      return null !== (DO = null === (MO = (0, TO.k)(OO)) || void 0 === MO ? void 0 : MO.defaultListedVariation) && void 0 !== DO ? DO : OO
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);