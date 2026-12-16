export const id = 169;
export const ids = [169];
export const modules = {
  9767: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => jw,
      f: () => pw
    });
    var Fw = Uw(127);
    const Dw = "AW-16469618203",
      uw = !(0, Fw.isMobileApp)();

    function jw() {
      uw && window.gtag("config", Dw)
    }

    function pw() {
      uw && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Dw}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41767: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      b: () => uw,
      f: () => jw,
      g: () => pw
    });
    let Fw = !1;
    const Dw = [];

    function uw() {
      return Fw
    }

    function jw(ww) {
      if (Fw === ww) return !1;
      Fw = ww;
      for (const Pw of Dw) Pw();
      return !0
    }

    function pw(ww) {
      Dw.push(ww)
    }
  },
  41749: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => pw,
      h: () => jw,
      j: () => ow
    });
    var Fw = Uw(41758);
    let Dw = 0;
    const uw = new Set;

    function jw(ww) {
      Dw++;
      const Pw = (0, Fw.g)(),
        Uw = () => {
          if (Pw(), Dw--, 0 === Dw)
            for (const ww of [...uw]) ww()
        };
      return ww.then(Uw, Uw), ww
    }

    function pw() {
      return Dw > 0
    }

    function ow(ww) {
      return new Promise((Pw => {
        let Uw = !1;
        const Fw = () => {
            Uw || (Uw = !0, clearTimeout(jw), uw.delete(Fw), setTimeout(Pw, 0))
          },
          jw = setTimeout(Fw, ww);
        0 !== Dw ? uw.add(Fw) : Fw()
      }))
    }
  },
  41730: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => jw,
      g: () => uw
    });
    const Fw = 2;

    function Dw(ww) {
      var Pw;
      return !0 !== (null === ww || void 0 === ww ? void 0 : ww.saveData) && !/2g$/.test(null !== (Pw = null === ww || void 0 === ww ? void 0 : ww.effectiveType) && void 0 !== Pw ? Pw : "")
    }

    function uw() {
      return Dw(navigator.connection)
    }

    function jw(ww) {
      return function(ww, Pw, Uw) {
        return void 0 !== ww && Dw(ww) && "cellular" !== ww.type && (Uw || void 0 !== Pw && Pw > 0 && Pw <= Fw)
      }(navigator.connection, navigator.hardwareConcurrency, ww)
    }
  },
  41725: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      loadCharacterCustomisationUI: () => kP,
      loadCharacterPreview: () => xP,
      loadGameAheadOfCode: () => iP,
      matchmakeAndPlay: () => yP,
      matchmakeForAhead: () => jP,
      setUpGame: () => GP
    });
    var Fw = Uw(1573),
      Dw = Uw(776),
      uw = Uw(18),
      jw = Uw(7241),
      pw = Uw(41730),
      ow = Uw(1037),
      Lw = Uw(6478),
      Kw = Uw(5724),
      tw = Uw(5742),
      ew = Uw(5685),
      Qw = Uw(5758);
    var hw = Uw(127),
      Ew = Uw(36),
      Zw = Uw(5749);
    const gw = "shaderPackListingCheckedAt",
      Ww = 36e5;
    var nw = Uw(797),
      sw = Uw(457),
      aw = Uw(9426),
      Aw = Uw(448),
      lw = Uw(41760),
      dw = Uw(25),
      Hw = Uw(1555),
      qw = Uw(2441),
      Mw = Uw(2253),
      mw = Uw(2489),
      fw = Uw(5969),
      Bw = Uw(1768),
      zw = Uw(1784),
      Yw = Uw(1998),
      Sw = Uw(1538),
      iw = Uw(41738),
      kw = Uw(9421),
      xw = Uw(2337),
      Gw = Uw(9767),
      vw = Uw(6415),
      Cw = Uw(12471),
      yw = Uw(41749),
      Rw = Uw(12477),
      Ow = Uw(958),
      Tw = Uw(1020),
      Jw = Uw(12464),
      Vw = Uw(1739),
      rw = Uw(2410);
    const Iw = {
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
      Xw = new Set([...kw.e, "seat_timeout"]);

    function Nw(ww, Pw) {
      if (!ww.isError() || Pw.direct || Pw.review) return null;
      const {
        code: Uw,
        debugResult: Fw
      } = ww.asError(), {
        bP: uw,
        gameRefused: jw,
        rematch: pw,
        gameServerUnreachable: ow,
        joinFailure: Lw,
        error: Kw
      } = Fw;
      return !0 === uw || !0 === jw || !0 === pw ? null : Uw === Dw.n.REQUEST_TO_MATCHMAKING ? (0, rw.d)(Kw) && !Pw.updateRejoin && !0 !== Fw.serverWaitEnded ? "matchmake" : null : Uw !== Dw.n.CONNECT_TO_GAME_SERVER || void 0 === Lw ? null : "refused" === Lw.at ? Lw.code === Ow.e.lobbyIsFull.code && Pw.quickPlay ? "place_gone" : null : void 0 !== ow && Xw.has(Lw.at) ? "timedOut" === ow ? "timeout" : "network" : null
    }
    const bw = {
      readFlag: () => (0, Vw.f)(Tw.b, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: kw.g,
      reportFailure: Jw.e,
      reportOutcome: qw.s,
      now: () => performance.now()
    };
    async function wP(ww, Pw, Uw) {
      var Fw;
      let Dw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : bw;
      const uw = await ww(!1),
        jw = Nw(uw, Pw);
      if (null === jw || !0 === (null === (Fw = Pw.matchmadeAgain) || void 0 === Fw ? void 0 : Fw.call(Pw))) return uw;
      Dw.reportFailure(uw);
      const pw = Dw.now();
      if (!await async function(ww, Pw, Uw, Fw) {
          const {
            route: Dw
          } = Uw;
          if (Pw.aborted || Uw.pageHidden() || Dw.holdsAlias() || Dw.aliasFailurePending() || !Dw.hasAutoRetry()) return !1;
          let uw = await Uw.readFlag();
          if (!1 === uw || Pw.aborted) return !1;
          if (!await Dw.waitToRetry(Pw) || Uw.pageHidden()) return !1;
          if (null === uw) {
            if (uw = await Uw.readFlag(), Pw.aborted) return !1;
            null === uw && Uw.reportOutcome(Iw[ww].unreadable, Uw.now() - Fw)
          }
          return !0 === uw && !Uw.pageHidden() && Dw.takeAutoRetry()
        }(jw, Uw, Dw, pw)) return uw;
      console.log(`Joining again after a ${jw} failure`);
      const ow = await ww(!0);
      return Uw.aborted ? ow.isError() ? uw : ow : ow.isError() && !(0, Jw.c)(ow.asError().debugResult) ? ow : (Dw.reportOutcome(ow.isError() ? Iw[jw].failed : Iw[jw].ok, Dw.now() - pw), ow.isError() && function(ww, Pw) {
        return null !== Nw(ww, {
          ...Pw,
          updateRejoin: !1
        }) || !0 === ww.asError().debugResult.rematch
      }(ow, Pw) ? uw : ow)
    }

    function PP(ww) {
      null !== ww && kw.g.afterAliasJoinLeft(performance.now() - ww)
    }

    function UP() {
      return Fw.e.errorWithCode("Left the game while it loaded", Dw.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        bP: !0
      })
    }

    function FP(ww, Pw, Uw, Fw, Dw) {
      const uw = DP(ww);
      !(0, nw.C)(uw) && (0, vw.j)() && Yw.e.getLobbyKnownPlayers(Uw, Pw, uw).then((ww => {
        !0 !== (null === Fw || void 0 === Fw ? void 0 : Fw.aborted) && (0, vw.k)(ww.knownPlayers, Dw)
      })).catch((ww => {
        console.warn("Couldn't read the lobby's friends and network players", ww), !0 !== (null === Fw || void 0 === Fw ? void 0 : Fw.aborted) && (0, vw.k)([], Dw)
      }))
    }

    function DP(ww) {
      return ww instanceof sw.f ? ww.getLobbyName() : ww
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const uP = 1e4;

    function jP(ww, Pw, Uw, uw) {
      let jw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        pw = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : jw,
        ow = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Lw = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, Mw.j)();
      const Kw = performance.now();
      return (0, yw.h)(async function(ww, Pw, Uw, uw) {
        let jw = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pw = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ow = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Lw = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, nw.C)(ww) && !(ww instanceof sw.f) && ww.length > Aw.N) return console.error("Invalid lobby ID:", ww), Fw.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", Dw.n.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Kw = (0, vw.e)(jw);
        const tw = () => {
          (0, vw.i)(Kw) && (0, vw.e)(pw)
        };
        ow && FP(ww, Pw, Uw, uw, Kw);
        return await Yw.e.matchmakePlayer(Uw, ww, Pw, (0, iw.d)(), Lw, (0, zw.m)()).then((Dw => {
          if (!1 === Dw.succeeded) return tw(), (0, Rw.g)(Dw.failReason, Dw.retryAfterMs);
          const {
            gameServerHost: jw,
            lobbyName: pw,
            gameNameWithVariation: Lw
          } = Dw, ew = DP(ww);
          if (void 0 !== Dw.knownPlayers || (0, nw.C)(ew)) {
            var Qw;
            (0, vw.k)(null !== (Qw = Dw.knownPlayers) && void 0 !== Qw ? Qw : [], Kw)
          } else {
            ((0, Aw.wb)(ew) !== (0, Aw.wb)(pw) || !(0, Aw.E)(pw) && (0, lw.c)(Lw) !== (0, lw.c)(Pw)) && !0 !== (null === uw || void 0 === uw ? void 0 : uw.aborted) && (0, vw.i)(Kw) ? (Kw = (0, vw.e)(), FP(pw, Lw, Uw, uw, Kw)) : !ow && !0 !== (null === uw || void 0 === uw ? void 0 : uw.aborted) && (0, vw.i)(Kw) && FP(ww, Pw, Uw, uw, Kw)
          }
          const hw = pP(kw.g.hostFor(jw));
          return hw.isError() ? (tw(), hw.asError().forward()) : Fw.e.value({
            endpoint: hw.getValue(),
            gameNameWithVariation: Lw,
            lobbyName: pw
          })
        })).catch((ww => (console.error("Bad response from the matchmaking server:", ww), tw(), (0, Rw.i)(ww))))
      }(ww, Pw, Uw, uw, pw, jw, ow, Lw).then((ww => ({
        result: ww,
        at: performance.now(),
        askedAt: Kw
      }))))
    }

    function pP(ww) {
      const Pw = Sw.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ww);
      return Pw.isError() ? Fw.e.errorWithCode(Pw.asError().message, Dw.n.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : Fw.e.value(Pw.getValue())
    }
    window.leaveGame = () => {
      (0, zw.o)("/")
    };
    var oP = Uw(2654),
      LP = Uw(459),
      KP = Uw(41767),
      tP = Uw(2368),
      eP = Uw(2162),
      QP = Uw(2597),
      hP = Uw(1401);

    function EP() {
      return !1 !== oP.b.get("canCustomiseChar")
    }
    let ZP = !1;
    var gP = Uw(7245),
      WP = Uw(1577),
      nP = Uw(978),
      sP = Uw(41769),
      aP = Uw(1682),
      AP = Uw(12452);
    let lP = !1;

    function dP() {
      return {
        joinStarted: jw.d,
        language: WP.i.get().getCurrentLanguageCode()
      }
    }

    function HP() {
      return new Promise((ww => {
        (0, gP.v)(ww)
      }))
    }

    function qP() {
      (0, jw.d)() || (0, AP.loadWasmPlayAhead)().catch((ww => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ww)
      }))
    }

    function MP(ww) {
      lP || (0, sP.c)({
        step: "skip",
        reason: ww
      })
    }

    function mP() {
      (0, jw.d)() ? MP("join_first"): (0, AP.importClientLoad)().then((async ww => {
        if ((0, jw.d)()) return void MP("join_first");
        lP = !0, (0, aP.m)("prefetch");
        const Pw = ww.startLoadAheadOfJoin(dP());
        (0, nP.d)((() => {
          (0, jw.d)() || ww.probeWebgl2AheadOfJoin()
        })), await Pw, (0, nP.d)(qP)
      }), (ww => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ww), MP("chunk_failed")
      }))
    }
    var fP = Uw(6345),
      BP = Uw(1280),
      zP = Uw(1462);

    function YP() {
      zP.userContextManager.getCurrentUserContext().then((ww => {
        ww.markTrafficCodeWanted()
      }), (() => {}))
    }
    let SP = null;

    function iP(ww, Pw) {
      (SP ??= (0, Vw.f)(Tw.q).then((ww => !0 === ww), (() => !1)), SP).then((async Uw => {
        if (!Uw || !Pw()) return;
        const Fw = await (0, AP.loadWasmPlay)();
        Pw() && Fw.loadGameAheadOfCode(ww, Pw)
      })).catch((() => {}))
    }

    function kP() {
      return Promise.all([Uw.e(266), Uw.e(303)]).then((() => Uw(55337)))
    }

    function xP() {
      return Uw.e(266).then((() => Uw(55341)))
    }
    async function GP() {
      return await async function() {
        if ((0, gP.f)()) {
          if ((0, pw.g)()) try {
            await (0, gP.t)("wasm loads ahead");
            const ww = await (0, AP.importClientLoad)();
            lP = !0, await Promise.race([ww.startLoadAheadOfJoin(dP()), HP()]), await (0, gP.t)("wasm previews");
            const {
              pagePreviews: Pw
            } = await Promise.all([Uw.e(211), Uw.e(110), Uw.e(292), Uw.e(125), Uw.e(310), Uw.e(290), Uw.e(190), Uw.e(130), Uw.e(291), Uw.e(115), Uw.e(61), Uw.e(189), Uw.e(313), Uw.e(87)]).then((() => Uw(55349)));
            Pw().prefetch((0, gP.f)() ? gP.t : void 0)
          } catch (ww) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ww)
          }
          await HP()
        }
      }(), (0, AP.loadWasmPreviews)()
    }
    ZP || (ZP = !0, document.addEventListener("keydown", (ww => {
      ! function(ww, Pw) {
        var Uw, Fw, Dw;
        if (!uw.d.get("isKeydownEnabled") || ww.repeat || (0, tP.d)(ww)) return;
        if ("Escape" !== ww.key && (0, tP.e)(ww.target)) return;
        const jw = ww.code;
        "Escape" === ww.key ? (0, eP.j)(ww) : null !== (Uw = QP.A.OpenSettings) && void 0 !== Uw && Uw.includes(jw) ? hP.b ? (0, eP.N)(ww) : (0, eP.R)(ww, LP.p.SETTINGS) : null !== (Fw = QP.A.OpenCharacterCustomization) && void 0 !== Fw && Fw.includes(jw) ? (0, KP.b)() || (0, eP.R)(ww, LP.p.CUSTOMISATION, Pw()) : null !== (Dw = QP.A.ShowDebugOverlay) && void 0 !== Dw && Dw.includes(jw) && uw.d.set({
          showDebugOverlay: !uw.d.get("showDebugOverlay")
        })
      }(ww, EP)
    }))), (0, pw.g)() ? (0, aP.g)((() => {
      (0, Lw.c)(mP)
    })) : MP("save_data");
    const vP = uw.d.get("router");
    null === vP ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ww(Pw) {
        if ((0, BP.c)(Pw.state.location.pathname)) return YP(), void(0, AP.loadWasmPlay)().catch((() => {}));
        const Uw = Pw.subscribe((Fw => {
          (0, BP.c)(Fw.location.pathname) && (Uw(), YP(), (0, fP.c)().then((() => {
            ww(Pw)
          })))
        }))
      }(vP),
      function() {
        const {
          canUseShaderPacks: ww
        } = hw.featureFlags.settings;
        var Pw, Fw;
        (0, tw.o)(ww) && !(0, tw.l)(ww) && (Pw = Ew.h.getItem(gw), Fw = Date.now(), "number" !== typeof Pw || Fw < Pw || Fw - Pw >= Ww) && (0, Lw.c)((() => {
          (async function() {
            if ("landingPage" !== uw.d.get("gameState")) return;
            const ww = await (0, Zw.g)();
            if (void 0 === (null === ww || void 0 === ww ? void 0 : ww.listing)) return;
            Ew.h.setItem(gw, Date.now());
            const {
              followListingUpdates: Pw
            } = await Promise.all([Uw.e(110), Uw.e(187), Uw.e(186), Uw.e(142)]).then((() => Uw(55343)));
            await Pw(ww, ww.listing) || Ew.h.removeItem(gw)
          })().catch((ww => {
            console.error("Failed to check the shader pack listing for an update", ww)
          }))
        }))
      }(), ew.shaderPackPage.prefetchHint() && (0, pw.g)() && (0, Lw.c)((() => {
        (0, jw.d)() || (0, Kw.e)() || (0, Qw.shaderPackPresetTestUndecided)() || (0, Qw.shaderPackPresetTestLeftHere)() || (0, ow.c)() || ((0, tw.e)(!0), ew.shaderPackPage.loadAhead().finally((() => {
          (0, tw.e)(!1)
        })))
      }));
    const CP = function(ww) {
      const Pw = function(ww) {
        return async function(Pw, Uw, uw, jw, pw, ow, Lw) {
          let {
            retrying: Kw,
            state: tw
          } = Pw;
          const ew = Kw ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Qw, hw = performance.now();
          ow.addEventListener("abort", (() => {
            (0, vw.e)()
          }), {
            once: !0
          });
          const {
            serverWait: Ew
          } = tw, Zw = function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return jP(Uw, uw, pw, ow, ww, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ww, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, nw.C)(jw)) {
            if (ow.aborted) return UP();
            const ww = Uw instanceof sw.f || Kw ? null : (0, Cw.k)((0, Cw.f)(Uw, uw));
            let Pw = await (null !== ww && void 0 !== ww ? ww : Zw(!1, Kw)),
              Fw = null === ww ? Pw : null;
            if (null !== ww && performance.now() - Pw.at > uP && !ow.aborted) {
              const ww = await Zw(!0);
              Fw = ww, ww.result.isError() && !Pw.result.isError() || (Pw = ww)
            }
            const Dw = await (0, Rw.o)(Pw, (ww => Zw(!1, !1, !0, ww)), Ew);
            if (null === Dw) return UP();
            Dw !== Pw && (Fw = Dw), null !== Fw && (null === ew || void 0 === ew || ew.markAnswer("own", Fw)), Pw = Dw;
            const jw = Pw.result;
            if (hw = Pw.at, ow.aborted || fw.g.matchmakingEnded(jw.isError() ? null : Pw.at), jw.isError()) {
              const ww = jw.asError();
              return console.log("Join room did not succeed, reason:", ww.message), ww.forward()
            }
            Qw = jw.getValue(), kw.g.afterMatchmade(Qw.endpoint)
          } else {
            fw.g.skipPlayWait(), FP(Uw, uw, pw, ow, (0, vw.e)());
            const ww = pP(jw.replace("https://", "").replace("http://", ""));
            if (ww.isError()) return ww.asError().forward();
            Qw = {
              endpoint: ww.getValue(),
              gameNameWithVariation: uw,
              lobbyName: Uw instanceof sw.f ? Uw.getLobbyName() : Uw
            }
          }
          if (ow.aborted) return UP();
          console.log(`Connecting to ${Qw.gameNameWithVariation} in lobby ${Qw.lobbyName} on game server ${Qw.endpoint}`), dw.l.Kt("matchmakeAndPlayStepCompleted", {
            step: Dw.n.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, qw.l)((0, nw.C)(jw) ? ew : null), tw.loadStartMarked || (mw.b.markGameLoadStart((0, xw.h)()), tw.loadStartMarked = !0), (0, zw.t)({
            websocketUrl: Qw.endpoint,
            gameNameWithVariation: Qw.gameNameWithVariation,
            lobbyName: Qw.lobbyName
          }), dw.l.Kt("loadingScreenState", "loadingPage:loadingGame");
          const gw = async () => {
            const ww = await async function(ww, Pw, Uw) {
              const Fw = await (0, Rw.o)(await ww(!1, !1), (Pw => ww(!0, Pw)), Uw);
              if (null === Fw) return UP();
              const Dw = Fw.result;
              if (!Dw.isError() && !Pw.aborted) {
                const {
                  endpoint: ww,
                  gameNameWithVariation: Pw,
                  lobbyName: Uw
                } = Dw.getValue();
                (0, zw.t)({
                  websocketUrl: ww,
                  gameNameWithVariation: Pw,
                  lobbyName: Uw
                })
              }
              return Dw
            }(((ww, Pw) => Zw(!1, !0, ww, Pw)), ow, Ew);
            return ww.isError() || (Qw = ww.getValue(), hw = performance.now()), ww
          }, Ww = !(0, nw.C)(jw), Aw = Pw => ww({
            place: Qw,
            userContext: pw,
            direct: Ww,
            matchedAt: hw,
            rematch: gw
          }, Pw), lw = () => (0, aw.m)(new URL(Qw.endpoint).hostname), Mw = lw() ? performance.now() : null, Yw = Ww ? {
            result: await Aw(ow),
            blockedAt: null,
            failureChecked: !1
          } : await async function(ww, Pw, Uw) {
            const Fw = new Hw.e(Uw),
              Dw = new AbortController;
            let uw = null,
              jw = !1,
              pw = null;
            const ow = kw.g.checkStalledJoin(ww, Dw.signal, (() => jw)).then((ww => {
              pw = ww, "blocked" === ww && (uw = performance.now(), Fw.controller.abort())
            }));
            try {
              const ww = await Pw(Fw.signal);
              return jw = ww.isError() && void 0 !== ww.asError().debugResult.gameServerUnreachable, Dw.abort(), jw && await ow, {
                result: ww,
                blockedAt: uw,
                failureChecked: "reported" === pw
              }
            } finally {
              Dw.abort(), Fw.unfollow()
            }
          }(Qw.endpoint, Aw, ow);
          let Sw = null !== Mw && void 0 !== Mw ? Mw : Yw.blockedAt,
            iw = Yw.result;
          const yw = () => null === Sw ? null : performance.now() - Sw,
            Ow = iw.isError() && !0 === iw.asError().debugResult.rematch,
            Tw = Ow && !Kw;
          let Jw = null;
          if (!iw.isError() || Ww || ow.aborted || Ow || null !== Yw.blockedAt || Yw.failureChecked || (Jw = await kw.g.afterJoinFailed(Qw.endpoint, iw.asError().debugResult, yw())), iw.isError() && !Ww && ("reroute" === Jw || !ow.aborted && (Tw || null !== Yw.blockedAt))) {
            if (Ow || (Sw ??= performance.now(), dw.l.Kt("gameServerRouteSwitched")), ow.aborted) return PP(Sw), UP();
            console.log("Matchmaking again"), tw.matchmadeAgain = !0;
            const ww = await gw();
            if (ww.isError()) return ww.asError().forward();
            if (ow.aborted) return PP(Sw), UP();
            iw = await Aw(ow), Jw = null, !iw.isError() || ow.aborted || Ow && !lw() || (Jw = await kw.g.afterJoinFailed(Qw.endpoint, iw.asError().debugResult, yw()))
          }
          if (iw.isError() && "retry" === Jw && !ow.aborted && kw.g.takeAutoRetry()) {
            if (!await kw.g.waitToRetry(ow)) return UP();
            console.log("Joining through Cloudflare again"), tw.matchmadeAgain = !0;
            const ww = await gw();
            if (ow.aborted) return UP();
            if (ww.isError()) return kw.g.afterAutoRetryFailed(null), iw.asError().forward();
            if (iw = await Aw(ow), iw.isError() && !ow.aborted) {
              const ww = iw.asError().debugResult;
              await kw.g.afterJoinFailed(Qw.endpoint, ww, null), kw.g.afterAutoRetryFailed(ww)
            } else if (!iw.isError()) {
              var Vw;
              kw.g.afterAutoRetryJoined(null !== (Vw = yw()) && void 0 !== Vw ? Vw : 0)
            }
          }
          return iw.isError() ? (!0 === iw.asError().debugResult.bP && ow.aborted && PP(Sw), iw.asError().forward()) : (kw.g.afterJoined(Qw.endpoint), dw.l.Kt("joinedGame", {
            gameNameWithVariation: Qw.gameNameWithVariation,
            lobbyName: Qw.lobbyName
          }), (0, Bw.T)(), (0, Gw.f)(), Fw.e.value({
            gameNameWithVariation: Qw.gameNameWithVariation,
            lobbyName: Qw.lobbyName
          }))
        }
      }(ww);
      return function() {
        for (var ww = arguments.length, Uw = new Array(ww), Fw = 0; Fw < ww; Fw++) Uw[Fw] = arguments[Fw];
        const [Dw, , uw, , jw, pw] = Uw, ow = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Rw.d(jw, (ww => {
            dw.l.Kt("waitingForServer", ww)
          }))
        };
        return wP((ww => Pw({
          retrying: ww,
          state: ow
        }, ...Uw)), {
          direct: !(0, nw.C)(uw),
          quickPlay: (0, nw.C)(Dw),
          updateRejoin: pw,
          review: (0, zw.m)(),
          matchmadeAgain: () => ow.matchmadeAgain
        }, jw)
      }
    }((async function(ww, Pw) {
      let {
        place: Uw,
        userContext: uw,
        direct: jw,
        matchedAt: pw,
        rematch: ow
      } = ww;
      const Lw = jw ? 1 / 0 : pw;
      let Kw;
      try {
        Kw = await (0, AP.loadWasmPlay)()
      } catch (tw) {
        return console.error("The wasm client did not load:", tw), (0, zw.t)({
          websocketUrl: null
        }), Fw.e.errorWithCode(String(tw), Dw.n.CONNECT_TO_GAME_SERVER, {
          error: tw,
          severity: Pw.aborted ? "low" : "medium",
          bP: Pw.aborted
        })
      }
      return Kw.playWasmGame({
        userContext: uw,
        place: Uw,
        matchedAt: Lw,
        rematch: ow
      }, Pw)
    }));

    function yP() {
      return (0, AP.loadWasmPlay)().catch((() => {})), CP(...arguments)
    }
  },
  9421: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Kw,
      g: () => Qw
    });
    var Fw = Uw(9426),
      Dw = Uw(36),
      uw = Uw(868),
      jw = Uw(1555),
      pw = Uw(2506),
      ow = Uw(9423),
      Lw = Uw(2441);
    const Kw = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      tw = "gameServerRoute";
    async function ew(ww) {
      if (!ww.ok) {
        const Pw = await ww.text().catch((() => ""));
        return 403 === ww.status && Pw === Fw.d ? "ipv6Refused" : "other"
      }
      const Pw = await ww.json().catch((() => null));
      return "object" === typeof Pw && null !== Pw && Number.isFinite(Pw.version) ? "ours" : "other"
    }
    const Qw = new class {
      constructor(ww) {
        this.deps = ww, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(ww) {
        return (0, Fw.n)(ww) && this.holdsAlias() ? (0, Fw.h)(ww) : ww
      }
      async afterJoinFailed(ww, Pw) {
        let Uw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Dw = new URL(ww).hostname;
        return (0, Fw.m)(Dw) ? await this.afterAliasJoinFailed(Dw, Pw, Uw) : void 0 !== Pw.gameServerUnreachable && this.checksJoinsTo(Dw) && this.settle(await this.check(Dw)) ? "reroute" : null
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
      async waitToRetry(ww) {
        const Pw = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Pw, ww).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ww) {
        this.deps.enabled && this.deps.Wt("game_server_route", "cf_retry_joined", ww)
      }
      afterAutoRetryFailed(ww) {
        if (!this.deps.enabled) return;
        if (null === ww) return void this.deps.Wt("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Pw
        } = ww;
        void 0 === Pw ? this.deps.Wt("game_server_route", "cf_retry_failed:other", 0) : "refused" === Pw.at ? this.deps.Wt("game_server_route", "cf_retry_failed:refused", Pw.code) : this.deps.Wt("game_server_route", `cf_retry_failed:${Pw.at}`, Pw.code)
      }
      afterMatchmade(ww) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const Pw = (0, Fw.m)(new URL(ww).hostname);
        this.deps.Wt("game_server_route", Pw ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ww, Pw, Uw) {
        const Fw = new URL(ww).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(Fw) || !await this.deps.seatLegs.whenSlow(Pw)) return null;
        const Dw = this.deps.seatLegs.answered,
          uw = await this.check(Fw);
        return Uw() ? this.settle(uw) ? "blocked" : "reported" : "blocked" !== uw.outcome || Pw.aborted || this.deps.seatLegs.answered !== Dw ? null : (this.settle(uw), "blocked")
      }
      afterAliasJoinLeft(ww) {
        this.deps.enabled && this.deps.Wt("game_server_route", "cf_join_left", ww)
      }
      afterJoined(ww) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Pw = new URL(ww).hostname,
          Uw = (0, Fw.m)(Pw);
        if (Uw) this.deps.Wt("game_server_route", "cf_join", 0);
        else if (!(0, Fw.n)(Pw) || this.deps.random() >= .01) return;
        const Dw = Uw ? (0, Fw.i)(Pw) : Pw;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Dw, "direct", "direct_failed"), await this.reportRtt((0, Fw.h)(Dw), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ww, Pw, Uw) {
        var Fw;
        let {
          gameServerUnreachable: Dw,
          joinFailure: uw
        } = Pw;
        return void 0 === uw ? null : "refused" === uw.at ? (this.deps.Wt("game_server_route", "cf_join_refused", uw.code), null) : (this.deps.Wt("game_server_route", `cf_join_failed:${uw.at}`, uw.code), null !== Uw && this.deps.Wt("game_server_route", "cf_failed_since_route", Uw), this.aliasFailedAt = this.deps.now(), void 0 === Dw ? null : "cloudflare" === (null === (Fw = this.stored()) || void 0 === Fw ? void 0 : Fw.route) && "ours" === (await this.probeHost(ww)).answer ? "cloudflare" === this.heldRoute() && Kw.has(uw.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(ww) {
        return (0, Fw.n)(ww) && "direct" !== this.heldRoute()
      }
      settle(ww) {
        let {
          outcome: Pw,
          cfMs: Uw
        } = ww;
        return this.deps.Wt("game_server_route", Pw, Uw), "blocked" === Pw && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ww) {
        const Pw = this.probeHost((0, Fw.h)(ww));
        if ("none" !== (await this.probeHost(ww)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Uw,
          ms: Dw
        } = await Pw;
        return "ours" !== Uw && "ipv6Refused" !== Uw ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ww)).answer ? {
          outcome: "direct_reachable",
          cfMs: Dw
        } : {
          outcome: "ipv6Refused" === Uw ? "blocked_ipv6" : "blocked",
          cfMs: Dw
        }
      }
      async reportRtt(ww, Pw, Uw) {
        const Fw = "ours" === (await this.probeHost(ww)).answer ? await this.probeHost(ww) : null;
        "ours" === (null === Fw || void 0 === Fw ? void 0 : Fw.answer) ? this.deps.Wt("game_server_rtt", Pw, Fw.ms): this.deps.Wt("game_server_rtt", Uw, 0)
      }
      probeHost(ww) {
        return this.deps.probe(`https://${ww}/version`, 8e3)
      }
      stored() {
        return function(ww) {
          if ("object" !== typeof ww || null === ww) return null;
          const {
            route: Pw,
            until: Uw
          } = ww;
          return "cloudflare" !== Pw && "direct" !== Pw || "number" !== typeof Uw ? null : {
            route: Pw,
            until: Uw
          }
        }(this.deps.storage.getItem(tw))
      }
      heldRoute() {
        const ww = this.stored();
        return null !== ww && ww.until > this.deps.now() ? ww.route : null
      }
      store(ww) {
        this.deps.storage.setItem(tw, ww)
      }
    }({
      storage: Dw.h,
      probe: async function(ww, Pw) {
        const Uw = performance.now(),
          Fw = await (0, jw.n)(ww, {
            cache: "no-store"
          }, Pw, (async ww => {
            const Pw = Math.round(performance.now() - Uw);
            return {
              answer: await ew(ww),
              ms: Pw
            }
          }));
        return null !== Fw && void 0 !== Fw ? Fw : {
          answer: "none",
          ms: 0
        }
      },
      Wt: Lw.z,
      enabled: !(0, uw.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ww => new Promise((Pw => {
        setTimeout(Pw, ww)
      })),
      sleep: pw.d,
      seatLegs: ow.k
    })
  },
  41747: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ew,
      g: () => Kw,
      k: () => Qw,
      n: () => tw
    });
    var Fw = Uw(472),
      Dw = Uw(1153),
      uw = Uw(1240),
      jw = Uw(36);
    const pw = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ow = "playSessionGameNameWithVariation",
      Lw = "wasMatchmakePlayer";

    function Kw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
      (0, uw.e)(ww, pw)
    }

    function tw() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).setItem(Lw, !0)
    }

    function ew() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k;
      return (0, uw.c)(ww, pw)
    }

    function Qw(ww) {
      let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : jw.k;
      const Uw = (0, uw.c)(Pw, pw),
        Kw = function(ww) {
          const Pw = ww.getItem(ow);
          return "string" !== typeof Pw ? null : Pw
        }(Pw),
        tw = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).getItem(Lw)
        }(Pw);
      let ew;
      return ew = null !== Uw && null !== Kw && (0, uw.d)(Pw, pw) && function(ww, Pw, Uw) {
          const Dw = (0, Fw.Wb)(ww),
            uw = (0, Fw.Wb)(Pw),
            jw = (0, Fw.Tb)(ww),
            pw = (0, Fw.Tb)(Pw);
          return !(Dw !== uw || !Uw) || Dw === uw && jw === pw
        }(Kw, ww, tw) ? Uw : (0, Dw.d)(), (0, uw.i)(Pw, pw, ew), Pw.setItem(ow, ww),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jw.k).removeItem(Lw)
        }(Pw), ew
    }
  },
  41738: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => dw,
      e: () => Hw
    });
    var Fw = Uw(810),
      Dw = Uw(166),
      uw = Uw(1060),
      jw = Uw(802),
      pw = Uw(3994),
      ow = Uw(472),
      Lw = Uw(812),
      Kw = Uw(2464),
      tw = Uw(1651),
      ew = Uw(6957),
      Qw = Uw(127),
      hw = Uw(868),
      Ew = Uw(2360),
      Zw = Uw(833),
      gw = Uw(41747),
      Ww = Uw(36),
      nw = Uw(1235),
      sw = Uw(2183),
      aw = Uw(1068),
      Aw = Uw(41358),
      lw = Uw(1784);

    function dw() {
      var ww, Pw;
      return [...null !== (ww = navigator.languages) && void 0 !== ww ? ww : [null !== (Pw = navigator.language) && void 0 !== Pw ? Pw : "none"], "En-Gb"]
    }

    function Hw(ww, Pw, Uw, Hw, qw) {
      const Mw = (0, Fw.j)(Pw) ? (0, Fw.s)(Pw) : null,
        mw = ww.isLoggedIn() && void 0 !== (0, Dw.e)(uw.o, hw.siteUsed) ? (0, aw.f)() : null,
        {
          review: fw
        } = (0, lw.e)(),
        Bw = {
          cookies: (0, Ew.getAllCookiesForGameNameWithVariation)(Pw),
          isMobile: (0, Qw.isMobile)(),
          isUsingCustomGameTexturePack: null !== Mw && qw(Mw),
          generalCookies: {
            joinDiscord: !!Ww.h.getItem("DiscordPressed"),
            newGo: ew.c,
            ...(0, sw.d)(ww.getMetricsCookies()),
            trafficCode: Hw,
            compliance: Qw.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Qw.getBrowserName)(),
            version: (0, Qw.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Qw.getPlatformType)(),
            deviceType: (0, Zw.d)()
          },
          isLoggedIn: ww.isLoggedIn(),
          lobbyName: Uw,
          languages: dw(),
          version: jw.d,
          siteUsed: hw.siteUsed,
          subsiteUsed: hw.subsiteUsed,
          playSessionId: (0, gw.k)(Pw),
          visitSessionId: (0, nw.getVisitSessionId)(),
          clientReason: Kw.m.reason,
          budgetBasis: (0, Aw.h)(),
          utcOffsetMinutes: (0, pw.h)(),
          ...null !== tw.n && {
            diagClaim: tw.n.claimId
          },
          ...null !== mw && {
            webGpuLoss: mw
          },
          ...null !== fw && {
            review: fw
          }
        };
      return null !== Mw && (0, ow.Ic)(Mw) ? (Bw.lobbyName = (0, Fw.f)(Mw, (0, Fw.q)(Pw), Uw), {
        roomName: `classic_${Lw.g}`,
        joinOptions: Bw
      }) : {
        roomName: Pw,
        joinOptions: Bw
      }
    }
  },
  41769: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(1647);

    function Dw(ww) {
      const Pw = Math.round(performance.now());
      if ("finish" === ww.step) {
        const {
          tookMs: Uw,
          ...Dw
        } = ww;
        (0, Fw.logClientMeasurement)("wasm_load_ahead", {
          ms: Pw,
          took: Math.round(Uw)
        }, Dw)
      } else(0, Fw.logClientMeasurement)("wasm_load_ahead", {
        ms: Pw
      }, ww)
    }
  },
  9426: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      d: () => ow,
      h: () => Dw,
      i: () => uw,
      m: () => jw,
      n: () => pw
    });
    const Fw = "cf-";

    function Dw(ww) {
      return `${Fw}${ww}`
    }

    function uw(ww) {
      return ww.slice(Fw.length)
    }

    function jw(ww) {
      return ww.startsWith(Dw("game-server-"))
    }

    function pw(ww) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ww)
    }
    const ow = "ipv6_unsupported"
  },
  41760: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      c: () => Dw
    });
    var Fw = Uw(157);

    function Dw(ww) {
      var Pw, Uw;
      return null !== (Pw = null === (Uw = (0, Fw.l)(ww)) || void 0 === Uw ? void 0 : Uw.defaultListedVariation) && void 0 !== Pw ? Pw : ww
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);