export const id = 171;
export const ids = [171];
export const modules = {
  10365: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      e: () => te
    });
    var Me = Ne(99);
    const qe = "AW-16469618203",
      ye = !(0, Me.isMobileApp)();

    function Ye() {
      ye && window.gtag("config", qe)
    }

    function te() {
      ye && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${qe}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41778: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => Ye,
      h: () => te
    });
    let Me = !1;
    const qe = [];

    function ye() {
      return Me
    }

    function Ye(ee) {
      if (Me === ee) return !1;
      Me = ee;
      for (const Pe of qe) Pe();
      return !0
    }

    function te(ee) {
      qe.push(ee)
    }
  },
  41767: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => te,
      d: () => Ye,
      f: () => le
    });
    var Me = Ne(41770);
    let qe = 0;
    const ye = new Set;

    function Ye(ee) {
      qe++;
      const Pe = (0, Me.f)(),
        Ne = () => {
          if (Pe(), qe--, 0 === qe)
            for (const ee of [...ye]) ee()
        };
      return ee.then(Ne, Ne), ee
    }

    function te() {
      return qe > 0
    }

    function le(ee) {
      return new Promise((Pe => {
        let Ne = !1;
        const Me = () => {
            Ne || (Ne = !0, clearTimeout(Ye), ye.delete(Me), setTimeout(Pe, 0))
          },
          Ye = setTimeout(Me, ee);
        0 !== qe ? ye.add(Me) : Me()
      }))
    }
  },
  38466: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      d: () => ye
    });
    const Me = 2;

    function qe(ee) {
      var Pe;
      return !0 !== (null === ee || void 0 === ee ? void 0 : ee.saveData) && !/2g$/.test(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.effectiveType) && void 0 !== Pe ? Pe : "")
    }

    function ye() {
      return qe(navigator.connection)
    }

    function Ye(ee) {
      return function(ee, Pe, Ne) {
        return void 0 !== ee && qe(ee) && "cellular" !== ee.type && (Ne || void 0 !== Pe && Pe > 0 && Pe <= Me)
      }(navigator.connection, navigator.hardwareConcurrency, ee)
    }
  },
  41750: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      loadCharacterCustomisationUI: () => nP,
      loadCharacterPreview: () => UP,
      loadGameAheadOfCode: () => AP,
      matchmakeAndPlay: () => oP,
      matchmakeForAhead: () => YP,
      setUpGame: () => wP
    });
    var Me = Ne(1583),
      qe = Ne(742),
      ye = Ne(23),
      Ye = Ne(7310),
      te = Ne(38466),
      le = Ne(1014),
      se = Ne(2194),
      Qe = Ne(5800),
      xe = Ne(5818),
      Re = Ne(5762),
      Le = Ne(5829),
      me = Ne(5839);
    var he = Ne(99),
      ue = Ne(37),
      He = Ne(5822);
    const Xe = "shaderPackListingCheckedAt",
      de = 36e5;
    var Ve = Ne(755),
      Fe = Ne(445),
      Se = Ne(9608),
      Ze = Ne(437),
      je = Ne(41772),
      Ke = Ne(29),
      ze = Ne(1565),
      We = Ne(2459),
      ke = Ne(2293),
      De = Ne(2513),
      Je = Ne(6076),
      ve = Ne(1802),
      pe = Ne(1818),
      Ae = Ne(2006),
      ne = Ne(1541),
      Ue = Ne(41756),
      we = Ne(9597),
      Ee = Ne(2380),
      Te = Ne(10365),
      oe = Ne(6521),
      ge = Ne(13020),
      Ge = Ne(41767),
      re = Ne(13025),
      Be = Ne(923),
      Ce = Ne(1005),
      fe = Ne(13012),
      Ie = Ne(1775),
      ie = Ne(2427);
    const Oe = {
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
      ce = new Set([...we.c, "seat_timeout"]);

    function ae(ee, Pe) {
      if (!ee.isError() || Pe.direct || Pe.review) return null;
      const {
        code: Ne,
        debugResult: Me
      } = ee.asError(), {
        fN: ye,
        gameRefused: Ye,
        rematch: te,
        gameServerUnreachable: le,
        joinFailure: se,
        error: Qe
      } = Me;
      return !0 === ye || !0 === Ye || !0 === te ? null : Ne === qe.m.REQUEST_TO_MATCHMAKING ? (0, ie.h)(Qe) && !Pe.updateRejoin && !0 !== Me.serverWaitEnded ? "matchmake" : null : Ne !== qe.m.CONNECT_TO_GAME_SERVER || void 0 === se ? null : "refused" === se.at ? se.code === Be.c.lobbyIsFull.code && Pe.quickPlay ? "place_gone" : null : void 0 !== le && ce.has(se.at) ? "timedOut" === le ? "timeout" : "network" : null
    }
    const be = {
      readFlag: () => (0, Ie.m)(Ce.c, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: we.e,
      reportFailure: fe.i,
      reportOutcome: We.q,
      now: () => performance.now()
    };
    async function eP(ee, Pe, Ne) {
      var Me;
      let qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : be;
      const ye = await ee(!1),
        Ye = ae(ye, Pe);
      if (null === Ye || !0 === (null === (Me = Pe.matchmadeAgain) || void 0 === Me ? void 0 : Me.call(Pe))) return ye;
      qe.reportFailure(ye);
      const te = qe.now();
      if (!await async function(ee, Pe, Ne, Me) {
          const {
            route: qe
          } = Ne;
          if (Pe.aborted || Ne.pageHidden() || qe.holdsAlias() || qe.aliasFailurePending() || !qe.hasAutoRetry()) return !1;
          let ye = await Ne.readFlag();
          if (!1 === ye || Pe.aborted) return !1;
          if (!await qe.waitToRetry(Pe) || Ne.pageHidden()) return !1;
          if (null === ye) {
            if (ye = await Ne.readFlag(), Pe.aborted) return !1;
            null === ye && Ne.reportOutcome(Oe[ee].unreadable, Ne.now() - Me)
          }
          return !0 === ye && !Ne.pageHidden() && qe.takeAutoRetry()
        }(Ye, Ne, qe, te)) return ye;
      console.log(`Joining again after a ${Ye} failure`);
      const le = await ee(!0);
      return Ne.aborted ? le.isError() ? ye : le : le.isError() && !(0, fe.e)(le.asError().debugResult) ? le : (qe.reportOutcome(le.isError() ? Oe[Ye].failed : Oe[Ye].ok, qe.now() - te), le.isError() && function(ee, Pe) {
        return null !== ae(ee, {
          ...Pe,
          updateRejoin: !1
        }) || !0 === ee.asError().debugResult.rematch
      }(le, Pe) ? ye : le)
    }

    function PP(ee) {
      null !== ee && we.e.afterAliasJoinLeft(performance.now() - ee)
    }

    function NP() {
      return Me.e.errorWithCode("Left the game while it loaded", qe.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        fN: !0
      })
    }

    function MP(ee, Pe, Ne, Me, qe) {
      const ye = qP(ee);
      !(0, Ve.B)(ye) && (0, oe.j)() && Ae.c.getLobbyKnownPlayers(Ne, Pe, ye).then((ee => {
        !0 !== (null === Me || void 0 === Me ? void 0 : Me.aborted) && (0, oe.k)(ee.knownPlayers, qe)
      })).catch((ee => {
        console.warn("Couldn't read the lobby's friends and network players", ee), !0 !== (null === Me || void 0 === Me ? void 0 : Me.aborted) && (0, oe.k)([], qe)
      }))
    }

    function qP(ee) {
      return ee instanceof Fe.h ? ee.getLobbyName() : ee
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const yP = 1e4;

    function YP(ee, Pe, Ne, ye) {
      let Ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        te = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ye,
        le = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        se = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, ke.m)();
      const Qe = performance.now();
      return (0, Ge.d)(async function(ee, Pe, Ne, ye) {
        let Ye = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          te = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          le = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          se = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, Ve.B)(ee) && !(ee instanceof Fe.h) && ee.length > Ze.G) return console.error("Invalid lobby ID:", ee), Me.e.errorWithCode("This lobby link's name is too long. Ask for a new link.", qe.m.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Qe = (0, oe.c)(Ye);
        const xe = () => {
          (0, oe.f)(Qe) && (0, oe.c)(te)
        };
        le && MP(ee, Pe, Ne, ye, Qe);
        return await Ae.c.matchmakePlayer(Ne, ee, Pe, (0, Ue.c)(), se, (0, pe.i)()).then((qe => {
          if (!1 === qe.succeeded) return xe(), (0, re.i)(qe.failReason, qe.retryAfterMs);
          const {
            gameServerHost: Ye,
            lobbyName: te,
            gameNameWithVariation: se
          } = qe, Re = qP(ee);
          if (void 0 !== qe.knownPlayers || (0, Ve.B)(Re)) {
            var Le;
            (0, oe.k)(null !== (Le = qe.knownPlayers) && void 0 !== Le ? Le : [], Qe)
          } else {
            ((0, Ze.fb)(Re) !== (0, Ze.fb)(te) || !(0, Ze.t)(te) && (0, je.c)(se) !== (0, je.c)(Pe)) && !0 !== (null === ye || void 0 === ye ? void 0 : ye.aborted) && (0, oe.f)(Qe) ? (Qe = (0, oe.c)(), MP(te, se, Ne, ye, Qe)) : !le && !0 !== (null === ye || void 0 === ye ? void 0 : ye.aborted) && (0, oe.f)(Qe) && MP(ee, Pe, Ne, ye, Qe)
          }
          const me = tP(we.e.hostFor(Ye));
          return me.isError() ? (xe(), me.asError().forward()) : Me.e.value({
            endpoint: me.getValue(),
            gameNameWithVariation: se,
            lobbyName: te
          })
        })).catch((ee => (console.error("Bad response from the matchmaking server:", ee), xe(), (0, re.m)(ee))))
      }(ee, Pe, Ne, ye, te, Ye, le, se).then((ee => ({
        result: ee,
        at: performance.now(),
        askedAt: Qe
      }))))
    }

    function tP(ee) {
      const Pe = ne.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ee);
      return Pe.isError() ? Me.e.errorWithCode(Pe.asError().message, qe.m.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : Me.e.value(Pe.getValue())
    }
    window.leaveGame = () => {
      (0, pe.m)("/")
    };
    var lP = Ne(2676),
      sP = Ne(449),
      QP = Ne(41778),
      xP = Ne(2405),
      RP = Ne(2197),
      LP = Ne(2617);

    function mP() {
      return !1 !== lP.b.get("canCustomiseChar")
    }
    let hP = !1;
    var uP = Ne(7312),
      HP = Ne(1590),
      XP = Ne(948),
      dP = Ne(41782),
      VP = Ne(1719),
      FP = Ne(13003);
    let SP = !1;

    function ZP() {
      return {
        joinStarted: Ye.e,
        language: HP.h.get().getCurrentLanguageCode()
      }
    }

    function jP() {
      return new Promise((ee => {
        (0, uP.m)(ee)
      }))
    }

    function KP() {
      (0, Ye.e)() || (0, FP.loadWasmPlayAhead)().catch((ee => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ee)
      }))
    }

    function zP(ee) {
      SP || (0, dP.d)({
        step: "skip",
        reason: ee
      })
    }

    function WP() {
      (0, Ye.e)() ? zP("join_first"): (0, FP.importClientLoad)().then((async ee => {
        if ((0, Ye.e)()) return void zP("join_first");
        SP = !0, (0, VP.p)("prefetch");
        const Pe = ee.startLoadAheadOfJoin(ZP());
        (0, XP.d)((() => {
          (0, Ye.e)() || ee.probeWebgl2AheadOfJoin()
        })), await Pe, (0, XP.d)(KP)
      }), (ee => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ee), zP("chunk_failed")
      }))
    }
    var kP = Ne(2187),
      DP = Ne(1258),
      JP = Ne(1464);

    function vP() {
      JP.userContextManager.getCurrentUserContext().then((ee => {
        ee.markTrafficCodeWanted()
      }), (() => {}))
    }
    let pP = null;

    function AP(ee, Pe) {
      (pP ??= (0, Ie.m)(Ce.o).then((ee => !0 === ee), (() => !1)), pP).then((async Ne => {
        if (!Ne || !Pe()) return;
        const Me = await (0, FP.loadWasmPlay)();
        Pe() && Me.loadGameAheadOfCode(ee, Pe)
      })).catch((() => {}))
    }

    function nP() {
      return Promise.all([Ne.e(270), Ne.e(298)]).then((() => Ne(55007)))
    }

    function UP() {
      return Ne.e(270).then((() => Ne(55012)))
    }
    async function wP() {
      return await async function() {
        if ((0, uP.e)()) {
          if ((0, te.d)()) try {
            await (0, uP.l)("wasm loads ahead");
            const ee = await (0, FP.importClientLoad)();
            SP = !0, (0, VP.p)("prefetch"), await Promise.race([ee.startLoadAheadOfJoin(ZP()), jP()]), await (0, uP.l)("wasm previews");
            const {
              pagePreviews: Pe
            } = await Promise.all([Ne.e(219), Ne.e(110), Ne.e(125), Ne.e(296), Ne.e(315), Ne.e(200), Ne.e(295), Ne.e(132), Ne.e(294), Ne.e(116), Ne.e(61), Ne.e(199), Ne.e(354), Ne.e(353), Ne.e(87)]).then((() => Ne(55020)));
            Pe().prefetch((0, uP.e)() ? uP.l : void 0)
          } catch (ee) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ee)
          }
          await jP()
        }
      }(), (0, FP.loadWasmPreviews)()
    }
    hP || (hP = !0, document.addEventListener("keydown", (ee => {
      ! function(ee, Pe) {
        var Ne, Me, qe;
        if (!ye.d.get("isKeydownEnabled") || ee.repeat || (0, xP.e)(ee)) return;
        if ("Escape" !== ee.key && (0, xP.h)(ee.target)) return;
        const Ye = ee.code;
        "Escape" === ee.key ? (0, RP.g)(ee) : null !== (Ne = LP.D.OpenSettings) && void 0 !== Ne && Ne.includes(Ye) ? (0, RP.O)(ee) : null !== (Me = LP.D.OpenCharacterCustomization) && void 0 !== Me && Me.includes(Ye) ? (0, QP.c)() || (0, RP.Q)(ee, sP.k.CUSTOMISATION, Pe()) : null !== (qe = LP.D.ShowDebugOverlay) && void 0 !== qe && qe.includes(Ye) && ye.d.set({
          showDebugOverlay: !ye.d.get("showDebugOverlay")
        })
      }(ee, mP)
    }))), (0, te.d)() ? (0, VP.g)((() => {
      (0, se.e)(WP)
    })) : zP("save_data");
    const EP = ye.d.get("router");
    null === EP ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ee(Pe) {
        if ((0, DP.h)(Pe.state.location.pathname)) return vP(), void(0, FP.loadWasmPlay)().catch((() => {}));
        const Ne = Pe.subscribe((Me => {
          (0, DP.h)(Me.location.pathname) && (Ne(), vP(), (0, kP.f)().then((() => {
            ee(Pe)
          })))
        }))
      }(EP),
      function() {
        const {
          canUseShaderPacks: ee
        } = he.featureFlags.settings;
        var Pe, Me;
        (0, xe.j)(ee) && !(0, xe.i)(ee) && (Pe = ue.k.getItem(Xe), Me = Date.now(), "number" !== typeof Pe || Me < Pe || Me - Pe >= de) && (0, se.e)((() => {
          (async function() {
            if ("landingPage" !== ye.d.get("gameState")) return;
            const ee = await (0, He.f)();
            if (void 0 === (null === ee || void 0 === ee ? void 0 : ee.listing)) return;
            ue.k.setItem(Xe, Date.now());
            const {
              followListingUpdates: Pe
            } = await Promise.all([Ne.e(110), Ne.e(196), Ne.e(197), Ne.e(144)]).then((() => Ne(55014)));
            await Pe(ee, ee.listing) || ue.k.removeItem(Xe)
          })().catch((ee => {
            console.error("Failed to check the shader pack listing for an update", ee)
          }))
        }))
      }(), Re.shaderPackPage.prefetchHint() && (0, te.d)() && (0, se.e)((() => {
        (0, Ye.e)() || (0, Qe.e)() || (0, Le.shaderPackPresetTestUndecided)() || (0, me.shaderPackPresetV2Undecided)() || (0, Le.shaderPackPresetTestLeftHere)() || (0, le.b)() || ((0, xe.d)(!0), Re.shaderPackPage.loadAhead().finally((() => {
          (0, xe.d)(!1)
        })))
      }));
    const TP = function(ee) {
      const Pe = function(ee) {
        return async function(Pe, Ne, ye, Ye, te, le, se) {
          let {
            retrying: Qe,
            state: xe
          } = Pe;
          const Re = Qe ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Le, me = performance.now();
          le.addEventListener("abort", (() => {
            (0, oe.c)()
          }), {
            once: !0
          });
          const {
            serverWait: he
          } = xe, ue = function() {
            let ee = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return YP(Ne, ye, te, le, ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, Ve.B)(Ye)) {
            if (le.aborted) return NP();
            const ee = Ne instanceof Fe.h || Qe ? null : (0, ge.i)((0, ge.e)(Ne, ye));
            let Pe = await (null !== ee && void 0 !== ee ? ee : ue(!1, Qe)),
              Me = null === ee ? Pe : null;
            if (null !== ee && performance.now() - Pe.at > yP && !le.aborted) {
              const ee = await ue(!0);
              Me = ee, ee.result.isError() && !Pe.result.isError() || (Pe = ee)
            }
            const qe = await (0, re.q)(Pe, (ee => ue(!1, !1, !0, ee)), he);
            if (null === qe) return NP();
            qe !== Pe && (Me = qe), null !== Me && (null === Re || void 0 === Re || Re.markAnswer("own", Me)), Pe = qe;
            const Ye = Pe.result;
            if (me = Pe.at, le.aborted || Je.d.matchmakingEnded(Ye.isError() ? null : Pe.at), Ye.isError()) {
              const ee = Ye.asError();
              return console.log("Join room did not succeed, reason:", ee.message), ee.forward()
            }
            Le = Ye.getValue(), we.e.afterMatchmade(Le.endpoint)
          } else {
            Je.d.skipPlayWait(), MP(Ne, ye, te, le, (0, oe.c)());
            const ee = tP(Ye.replace("https://", "").replace("http://", ""));
            if (ee.isError()) return ee.asError().forward();
            Le = {
              endpoint: ee.getValue(),
              gameNameWithVariation: ye,
              lobbyName: Ne instanceof Fe.h ? Ne.getLobbyName() : Ne
            }
          }
          if (le.aborted) return NP();
          console.log(`Connecting to ${Le.gameNameWithVariation} in lobby ${Le.lobbyName} on game server ${Le.endpoint}`), Ke.l.Dx("matchmakeAndPlayStepCompleted", {
            step: qe.m.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, We.j)((0, Ve.B)(Ye) ? Re : null), xe.loadStartMarked || (De.b.markGameLoadStart((0, Ee.h)()), xe.loadStartMarked = !0), (0, pe.r)({
            websocketUrl: Le.endpoint,
            gameNameWithVariation: Le.gameNameWithVariation,
            lobbyName: Le.lobbyName
          }), Ke.l.Dx("loadingScreenState", "loadingPage:loadingGame");
          const He = async () => {
            const ee = await async function(ee, Pe, Ne) {
              const Me = await (0, re.q)(await ee(!1, !1), (Pe => ee(!0, Pe)), Ne);
              if (null === Me) return NP();
              const qe = Me.result;
              if (!qe.isError() && !Pe.aborted) {
                const {
                  endpoint: ee,
                  gameNameWithVariation: Pe,
                  lobbyName: Ne
                } = qe.getValue();
                (0, pe.r)({
                  websocketUrl: ee,
                  gameNameWithVariation: Pe,
                  lobbyName: Ne
                })
              }
              return qe
            }(((ee, Pe) => ue(!1, !0, ee, Pe)), le, he);
            return ee.isError() || (Le = ee.getValue(), me = performance.now()), ee
          }, Xe = !(0, Ve.B)(Ye), de = Pe => ee({
            place: Le,
            userContext: te,
            direct: Xe,
            matchedAt: me,
            rematch: He
          }, Pe), Ze = () => (0, Se.i)(new URL(Le.endpoint).hostname), je = Ze() ? performance.now() : null, ke = Xe ? {
            result: await de(le),
            blockedAt: null,
            failureChecked: !1
          } : await async function(ee, Pe, Ne) {
            const Me = new ze.b(Ne),
              qe = new AbortController;
            let ye = null,
              Ye = !1,
              te = null;
            const le = we.e.checkStalledJoin(ee, qe.signal, (() => Ye)).then((ee => {
              te = ee, "blocked" === ee && (ye = performance.now(), Me.controller.abort())
            }));
            try {
              const ee = await Pe(Me.signal);
              return Ye = ee.isError() && void 0 !== ee.asError().debugResult.gameServerUnreachable, qe.abort(), Ye && await le, {
                result: ee,
                blockedAt: ye,
                failureChecked: "reported" === te
              }
            } finally {
              qe.abort(), Me.unfollow()
            }
          }(Le.endpoint, de, le);
          let Ae = null !== je && void 0 !== je ? je : ke.blockedAt,
            ne = ke.result;
          const Ue = () => null === Ae ? null : performance.now() - Ae,
            Ge = ne.isError() && !0 === ne.asError().debugResult.rematch,
            Be = Ge && !Qe;
          let Ce = null;
          if (!ne.isError() || Xe || le.aborted || Ge || null !== ke.blockedAt || ke.failureChecked || (Ce = await we.e.afterJoinFailed(Le.endpoint, ne.asError().debugResult, Ue())), ne.isError() && !Xe && ("reroute" === Ce || !le.aborted && (Be || null !== ke.blockedAt))) {
            if (Ge || (Ae ??= performance.now(), Ke.l.Dx("gameServerRouteSwitched")), le.aborted) return PP(Ae), NP();
            console.log("Matchmaking again"), xe.matchmadeAgain = !0;
            const ee = await He();
            if (ee.isError()) return ee.asError().forward();
            if (le.aborted) return PP(Ae), NP();
            ne = await de(le), Ce = null, !ne.isError() || le.aborted || Ge && !Ze() || (Ce = await we.e.afterJoinFailed(Le.endpoint, ne.asError().debugResult, Ue()))
          }
          if (ne.isError() && "retry" === Ce && !le.aborted && we.e.takeAutoRetry()) {
            if (!await we.e.waitToRetry(le)) return NP();
            console.log("Joining through Cloudflare again"), xe.matchmadeAgain = !0;
            const ee = await He();
            if (le.aborted) return NP();
            if (ee.isError()) return we.e.afterAutoRetryFailed(null), ne.asError().forward();
            if (ne = await de(le), ne.isError() && !le.aborted) {
              const ee = ne.asError().debugResult;
              await we.e.afterJoinFailed(Le.endpoint, ee, null), we.e.afterAutoRetryFailed(ee)
            } else if (!ne.isError()) {
              var fe;
              we.e.afterAutoRetryJoined(null !== (fe = Ue()) && void 0 !== fe ? fe : 0)
            }
          }
          return ne.isError() ? (!0 === ne.asError().debugResult.fN && le.aborted && PP(Ae), ne.asError().forward()) : (we.e.afterJoined(Le.endpoint), Ke.l.Dx("joinedGame", {
            gameNameWithVariation: Le.gameNameWithVariation,
            lobbyName: Le.lobbyName
          }), (0, ve.fb)(), (0, Te.e)(), Me.e.value({
            gameNameWithVariation: Le.gameNameWithVariation,
            lobbyName: Le.lobbyName
          }))
        }
      }(ee);
      return function() {
        for (var ee = arguments.length, Ne = new Array(ee), Me = 0; Me < ee; Me++) Ne[Me] = arguments[Me];
        const [qe, , ye, , Ye, te] = Ne, le = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new re.e(Ye, (ee => {
            Ke.l.Dx("waitingForServer", ee)
          }))
        };
        return eP((ee => Pe({
          retrying: ee,
          state: le
        }, ...Ne)), {
          direct: !(0, Ve.B)(ye),
          quickPlay: (0, Ve.B)(qe),
          updateRejoin: te,
          review: (0, pe.i)(),
          matchmadeAgain: () => le.matchmadeAgain
        }, Ye)
      }
    }((async function(ee, Pe) {
      let {
        place: Ne,
        userContext: ye,
        direct: Ye,
        matchedAt: te,
        rematch: le
      } = ee;
      const se = Ye ? 1 / 0 : te;
      let Qe;
      try {
        Qe = await (0, FP.loadWasmPlay)()
      } catch (xe) {
        return console.error("The wasm client did not load:", xe), (0, pe.r)({
          websocketUrl: null
        }), Me.e.errorWithCode(String(xe), qe.m.CONNECT_TO_GAME_SERVER, {
          error: xe,
          severity: Pe.aborted ? "low" : "medium",
          fN: Pe.aborted
        })
      }
      return Qe.playWasmGame({
        userContext: ye,
        place: Ne,
        matchedAt: se,
        rematch: le
      }, Pe)
    }));

    function oP() {
      return (0, FP.loadWasmPlay)().catch((() => {})), TP(...arguments)
    }
  },
  9597: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe,
      e: () => Le
    });
    var Me = Ne(9608),
      qe = Ne(37),
      ye = Ne(846),
      Ye = Ne(1565),
      te = Ne(2527),
      le = Ne(9605),
      se = Ne(2459);
    const Qe = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      xe = "gameServerRoute";
    async function Re(ee) {
      if (!ee.ok) {
        const Pe = await ee.text().catch((() => ""));
        return 403 === ee.status && Pe === Me.d ? "ipv6Refused" : "other"
      }
      const Pe = await ee.json().catch((() => null));
      return "object" === typeof Pe && null !== Pe && Number.isFinite(Pe.version) ? "ours" : "other"
    }
    const Le = new class {
      constructor(ee) {
        this.deps = ee, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(ee) {
        return (0, Me.k)(ee) && this.holdsAlias() ? (0, Me.f)(ee) : ee
      }
      async afterJoinFailed(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const qe = new URL(ee).hostname;
        return (0, Me.i)(qe) ? await this.afterAliasJoinFailed(qe, Pe, Ne) : void 0 !== Pe.gameServerUnreachable && this.checksJoinsTo(qe) && this.settle(await this.check(qe)) ? "reroute" : null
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
      async waitToRetry(ee) {
        const Pe = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Pe, ee).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ee) {
        this.deps.enabled && this.deps.Tx("game_server_route", "cf_retry_joined", ee)
      }
      afterAutoRetryFailed(ee) {
        if (!this.deps.enabled) return;
        if (null === ee) return void this.deps.Tx("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Pe
        } = ee;
        void 0 === Pe ? this.deps.Tx("game_server_route", "cf_retry_failed:other", 0) : "refused" === Pe.at ? this.deps.Tx("game_server_route", "cf_retry_failed:refused", Pe.code) : this.deps.Tx("game_server_route", `cf_retry_failed:${Pe.at}`, Pe.code)
      }
      afterMatchmade(ee) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const Pe = (0, Me.i)(new URL(ee).hostname);
        this.deps.Tx("game_server_route", Pe ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ee, Pe, Ne) {
        const Me = new URL(ee).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(Me) || !await this.deps.seatLegs.whenSlow(Pe)) return null;
        const qe = this.deps.seatLegs.answered,
          ye = await this.check(Me);
        return Ne() ? this.settle(ye) ? "blocked" : "reported" : "blocked" !== ye.outcome || Pe.aborted || this.deps.seatLegs.answered !== qe ? null : (this.settle(ye), "blocked")
      }
      afterAliasJoinLeft(ee) {
        this.deps.enabled && this.deps.Tx("game_server_route", "cf_join_left", ee)
      }
      afterJoined(ee) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Pe = new URL(ee).hostname,
          Ne = (0, Me.i)(Pe);
        if (Ne) this.deps.Tx("game_server_route", "cf_join", 0);
        else if (!(0, Me.k)(Pe) || this.deps.random() >= .01) return;
        const qe = Ne ? (0, Me.g)(Pe) : Pe;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(qe, "direct", "direct_failed"), await this.reportRtt((0, Me.f)(qe), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ee, Pe, Ne) {
        var Me;
        let {
          gameServerUnreachable: qe,
          joinFailure: ye
        } = Pe;
        return void 0 === ye ? null : "refused" === ye.at ? (this.deps.Tx("game_server_route", "cf_join_refused", ye.code), null) : (this.deps.Tx("game_server_route", `cf_join_failed:${ye.at}`, ye.code), null !== Ne && this.deps.Tx("game_server_route", "cf_failed_since_route", Ne), this.aliasFailedAt = this.deps.now(), void 0 === qe ? null : "cloudflare" === (null === (Me = this.stored()) || void 0 === Me ? void 0 : Me.route) && "ours" === (await this.probeHost(ee)).answer ? "cloudflare" === this.heldRoute() && Qe.has(ye.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(ee) {
        return (0, Me.k)(ee) && "direct" !== this.heldRoute()
      }
      settle(ee) {
        let {
          outcome: Pe,
          cfMs: Ne
        } = ee;
        return this.deps.Tx("game_server_route", Pe, Ne), "blocked" === Pe && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ee) {
        const Pe = this.probeHost((0, Me.f)(ee));
        if ("none" !== (await this.probeHost(ee)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Ne,
          ms: qe
        } = await Pe;
        return "ours" !== Ne && "ipv6Refused" !== Ne ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ee)).answer ? {
          outcome: "direct_reachable",
          cfMs: qe
        } : {
          outcome: "ipv6Refused" === Ne ? "blocked_ipv6" : "blocked",
          cfMs: qe
        }
      }
      async reportRtt(ee, Pe, Ne) {
        const Me = "ours" === (await this.probeHost(ee)).answer ? await this.probeHost(ee) : null;
        "ours" === (null === Me || void 0 === Me ? void 0 : Me.answer) ? this.deps.Tx("game_server_rtt", Pe, Me.ms): this.deps.Tx("game_server_rtt", Ne, 0)
      }
      probeHost(ee) {
        return this.deps.probe(`https://${ee}/version`, 8e3)
      }
      stored() {
        return function(ee) {
          if ("object" !== typeof ee || null === ee) return null;
          const {
            route: Pe,
            until: Ne
          } = ee;
          return "cloudflare" !== Pe && "direct" !== Pe || "number" !== typeof Ne ? null : {
            route: Pe,
            until: Ne
          }
        }(this.deps.storage.getItem(xe))
      }
      heldRoute() {
        const ee = this.stored();
        return null !== ee && ee.until > this.deps.now() ? ee.route : null
      }
      store(ee) {
        this.deps.storage.setItem(xe, ee)
      }
    }({
      storage: qe.k,
      probe: async function(ee, Pe) {
        const Ne = performance.now(),
          Me = await (0, Ye.r)(ee, {
            cache: "no-store"
          }, Pe, (async ee => {
            const Pe = Math.round(performance.now() - Ne);
            return {
              answer: await Re(ee),
              ms: Pe
            }
          }));
        return null !== Me && void 0 !== Me ? Me : {
          answer: "none",
          ms: 0
        }
      },
      Tx: se.D,
      enabled: !(0, ye.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ee => new Promise((Pe => {
        setTimeout(Pe, ee)
      })),
      sleep: te.b,
      seatLegs: le.e
    })
  },
  41760: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      h: () => Qe,
      j: () => Le,
      n: () => xe
    });
    var Me = Ne(459),
      qe = Ne(1133),
      ye = Ne(1238),
      Ye = Ne(37);
    const te = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      le = "playSessionGameNameWithVariation",
      se = "wasMatchmakePlayer";

    function Qe() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
      (0, ye.g)(ee, te)
    }

    function xe() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).setItem(se, !0)
    }

    function Re() {
      let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n;
      return (0, ye.b)(ee, te)
    }

    function Le(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ye.n;
      const Ne = (0, ye.b)(Pe, te),
        Qe = function(ee) {
          const Pe = ee.getItem(le);
          return "string" !== typeof Pe ? null : Pe
        }(Pe),
        xe = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).getItem(se)
        }(Pe);
      let Re;
      return Re = null !== Ne && null !== Qe && (0, ye.d)(Pe, te) && function(ee, Pe, Ne) {
          const qe = (0, Me.Qb)(ee),
            ye = (0, Me.Qb)(Pe),
            Ye = (0, Me.Jb)(ee),
            te = (0, Me.Jb)(Pe);
          return !(qe !== ye || !Ne) || qe === ye && Ye === te
        }(Qe, ee, xe) ? Ne : (0, qe.d)(), (0, ye.k)(Pe, te, Re), Pe.setItem(le, ee),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ye.n).removeItem(se)
        }(Pe), Re
    }
  },
  41756: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => je,
      e: () => Ke
    });
    var Me = Ne(767),
      qe = Ne(141),
      ye = Ne(1035),
      Ye = Ne(760),
      te = Ne(3941),
      le = Ne(459),
      se = Ne(775),
      Qe = Ne(2488),
      xe = Ne(1673),
      Re = Ne(7013),
      Le = Ne(99),
      me = Ne(846),
      he = Ne(2398),
      ue = Ne(804),
      He = Ne(41760),
      Xe = Ne(37),
      de = Ne(1235),
      Ve = Ne(2217),
      Fe = Ne(1043),
      Se = Ne(41374),
      Ze = Ne(1818);

    function je() {
      var ee, Pe;
      return [...null !== (ee = navigator.languages) && void 0 !== ee ? ee : [null !== (Pe = navigator.language) && void 0 !== Pe ? Pe : "none"], "en-Gb"]
    }

    function Ke(ee, Pe, Ne, Ke, ze) {
      const We = (0, Me.h)(Pe) ? (0, Me.w)(Pe) : null,
        ke = ee.isLoggedIn() && void 0 !== (0, qe.e)(ye.q, me.siteUsed) ? (0, Fe.h)() : null,
        {
          review: De
        } = (0, Ze.e)(),
        Je = {
          cookies: (0, he.getAllCookiesForGameNameWithVariation)(Pe),
          isMobile: (0, Le.isMobile)(),
          isUsingCustomGameTexturePack: null !== We && ze(We),
          generalCookies: {
            joinDiscord: !!Xe.k.getItem("DiscordPressed"),
            newGo: Re.d,
            ...(0, Ve.f)(ee.getMetricsCookies()),
            trafficCode: Ke,
            compliance: Le.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Le.getBrowserName)(),
            version: (0, Le.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Le.getPlatformType)(),
            deviceType: (0, ue.d)()
          },
          isLoggedIn: ee.isLoggedIn(),
          lobbyName: Ne,
          languages: je(),
          version: Ye.b,
          siteUsed: me.siteUsed,
          subsiteUsed: me.subsiteUsed,
          playSessionId: (0, He.j)(Pe),
          visitSessionId: (0, de.getVisitSessionId)(),
          clientReason: Qe.r.reason,
          budgetBasis: (0, Se.h)(),
          utcOffsetMinutes: (0, te.i)(),
          ...null !== xe.l && {
            diagClaim: xe.l.claimId
          },
          ...null !== ke && {
            webGpuLoss: ke
          },
          ...null !== De && {
            review: De
          }
        };
      return null !== We && (0, le.yc)(We) ? (Je.lobbyName = (0, Me.f)(We, (0, Me.t)(Pe), Ne), {
        roomName: `classic_${se.g}`,
        joinOptions: Je
      }) : {
        roomName: Pe,
        joinOptions: Je
      }
    }
  },
  41782: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => qe
    });
    var Me = Ne(1670);

    function qe(ee) {
      const Pe = Math.round(performance.now());
      if ("finish" === ee.step) {
        const {
          tookMs: Ne,
          ...qe
        } = ee;
        (0, Me.logClientMeasurement)("wasm_load_ahead", {
          ms: Pe,
          took: Math.round(Ne)
        }, qe)
      } else(0, Me.logClientMeasurement)("wasm_load_ahead", {
        ms: Pe
      }, ee)
    }
  },
  9608: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => qe,
      g: () => ye,
      i: () => Ye,
      k: () => te
    });
    const Me = "cf-";

    function qe(ee) {
      return `${Me}${ee}`
    }

    function ye(ee) {
      return ee.slice(Me.length)
    }

    function Ye(ee) {
      return ee.startsWith(qe("game-server-"))
    }

    function te(ee) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ee)
    }
    const le = "ipv6_unsupported"
  },
  41772: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(124);

    function qe(ee) {
      var Pe, Ne;
      return null !== (Pe = null === (Ne = (0, Me.r)(ee)) || void 0 === Ne ? void 0 : Ne.defaultListedVariation) && void 0 !== Pe ? Pe : ee
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);