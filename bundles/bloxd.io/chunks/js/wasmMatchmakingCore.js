export const id = 87;
export const ids = [87];
export const modules = {
  8954: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => dr
    });
    var mr = or(103);
    const xr = "AW-16469618203",
      Vr = !(0, mr.isMobileApp)();

    function Zr() {
      Vr && window.gtag("config", xr)
    }

    function dr() {
      Vr && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${xr}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  40270: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Vr,
      f: () => Zr,
      h: () => dr
    });
    let mr = !1;
    const xr = [];

    function Vr() {
      return mr
    }

    function Zr(rr) {
      if (mr === rr) return !1;
      mr = rr;
      for (const Wr of xr) Wr();
      return !0
    }

    function dr(rr) {
      xr.push(rr)
    }
  },
  40260: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr,
      j: () => dr
    });
    let mr = 0;
    const xr = new Set;

    function Vr(rr) {
      mr++;
      const Wr = () => {
        if (mr--, 0 === mr)
          for (const rr of [...xr]) rr()
      };
      return rr.then(Wr, Wr), rr
    }

    function Zr() {
      return mr > 0
    }

    function dr(rr) {
      return new Promise((Wr => {
        let or = !1;
        const Vr = () => {
            or || (or = !0, clearTimeout(Zr), xr.delete(Vr), setTimeout(Wr, 0))
          },
          Zr = setTimeout(Vr, rr);
        0 !== mr ? xr.add(Vr) : Vr()
      }))
    }
  },
  40241: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      f: () => Vr
    });
    const mr = 2;

    function xr(rr) {
      var Wr;
      return !0 !== (null === rr || void 0 === rr ? void 0 : rr.saveData) && !/2g$/.test(null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.effectiveType) && void 0 !== Wr ? Wr : "")
    }

    function Vr() {
      return xr(navigator.connection)
    }

    function Zr() {
      return rr = navigator.connection, Wr = navigator.hardwareConcurrency, void 0 !== rr && xr(rr) && "cellular" !== rr.type && void 0 !== Wr && Wr > 0 && Wr <= mr;
      var rr, Wr
    }
  },
  40234: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      loadCharacterCustomisationUI: () => fW,
      loadCharacterPreview: () => wW,
      loadGameAheadOfCode: () => AW,
      matchmakeAndPlay: () => cW,
      matchmakeForAhead: () => VW,
      setUpGame: () => OW
    });
    var mr = or(1374),
      xr = or(684),
      Vr = or(20),
      Zr = or(6469),
      dr = or(40241),
      Rr = or(949),
      gr = or(5878),
      Xr = or(5199),
      nr = or(5215),
      Sr = or(5189),
      Er = or(5227);
    var Br = or(103),
      Nr = or(37),
      Ur = or(5223);
    const zr = "shaderPackListingCheckedAt",
      Dr = 36e5;
    var pr = or(699),
      Kr = or(405),
      Lr = or(8705),
      lr = or(400),
      Qr = or(40266),
      Fr = or(25),
      ar = or(1354),
      Cr = or(2164),
      Ar = or(1981),
      fr = or(2202),
      wr = or(5404),
      Or = or(1574),
      kr = or(1587),
      hr = or(1793),
      cr = or(1343),
      br = or(40244),
      Gr = or(8690),
      tr = or(2067),
      er = or(8954),
      Ir = or(5815),
      vr = or(11561),
      Mr = or(40260),
      Jr = or(11565),
      qr = or(860),
      Hr = or(936),
      ur = or(11555),
      Tr = or(1533),
      Yr = or(2132);
    const sr = {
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
      yr = new Set([...Gr.b, "seat_timeout"]);

    function ir(rr, Wr) {
      if (!rr.isError() || Wr.direct || Wr.review) return null;
      const {
        code: or,
        debugResult: mr
      } = rr.asError(), {
        uW: Vr,
        gameRefused: Zr,
        rematch: dr,
        gameServerUnreachable: Rr,
        joinFailure: gr,
        error: Xr
      } = mr;
      return !0 === Vr || !0 === Zr || !0 === dr ? null : or === xr.m.REQUEST_TO_MATCHMAKING ? (0, Yr.d)(Xr) && !Wr.updateRejoin && !0 !== mr.serverWaitEnded ? "matchmake" : null : or !== xr.m.CONNECT_TO_GAME_SERVER || void 0 === gr ? null : "refused" === gr.at ? gr.code === qr.b.lobbyIsFull.code && Wr.quickPlay ? "place_gone" : null : void 0 !== Rr && yr.has(gr.at) ? "timedOut" === Rr ? "timeout" : "network" : null
    }
    const Pr = {
      readFlag: () => (0, Tr.i)(Hr.c, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Gr.f,
      reportFailure: ur.f,
      reportOutcome: Cr.w,
      now: () => performance.now()
    };
    async function jr(rr, Wr, or) {
      var mr;
      let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Pr;
      const Vr = await rr(!1),
        Zr = ir(Vr, Wr);
      if (null === Zr || !0 === (null === (mr = Wr.matchmadeAgain) || void 0 === mr ? void 0 : mr.call(Wr))) return Vr;
      xr.reportFailure(Vr);
      const dr = xr.now();
      if (!await async function(rr, Wr, or, mr) {
          const {
            route: xr
          } = or;
          if (Wr.aborted || or.pageHidden() || xr.holdsAlias() || xr.aliasFailurePending() || !xr.hasAutoRetry()) return !1;
          let Vr = await or.readFlag();
          if (!1 === Vr || Wr.aborted) return !1;
          if (!await xr.waitToRetry(Wr) || or.pageHidden()) return !1;
          if (null === Vr) {
            if (Vr = await or.readFlag(), Wr.aborted) return !1;
            null === Vr && or.reportOutcome(sr[rr].unreadable, or.now() - mr)
          }
          return !0 === Vr && !or.pageHidden() && xr.takeAutoRetry()
        }(Zr, or, xr, dr)) return Vr;
      console.log(`Joining again after a ${Zr} failure`);
      const Rr = await rr(!0);
      return or.aborted ? Rr.isError() ? Vr : Rr : Rr.isError() && !(0, ur.d)(Rr.asError().debugResult) ? Rr : (xr.reportOutcome(Rr.isError() ? sr[Zr].failed : sr[Zr].ok, xr.now() - dr), Rr.isError() && function(rr, Wr) {
        return null !== ir(rr, {
          ...Wr,
          updateRejoin: !1
        }) || !0 === rr.asError().debugResult.rematch
      }(Rr, Wr) ? Vr : Rr)
    }

    function rW(rr) {
      null !== rr && Gr.f.afterAliasJoinLeft(performance.now() - rr)
    }

    function WW() {
      return mr.b.errorWithCode("Left the game while it loaded", xr.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        uW: !0
      })
    }

    function oW(rr, Wr, or, mr, xr) {
      const Vr = mW(rr);
      !(0, pr.E)(Vr) && (0, Ir.f)() && hr.e.getLobbyKnownPlayers(or, Wr, Vr).then((rr => {
        !0 !== (null === mr || void 0 === mr ? void 0 : mr.aborted) && (0, Ir.h)(rr.knownPlayers, xr)
      })).catch((rr => {
        console.warn("Couldn't read the lobby's friends and network players", rr), !0 !== (null === mr || void 0 === mr ? void 0 : mr.aborted) && (0, Ir.h)([], xr)
      }))
    }

    function mW(rr) {
      return rr instanceof Kr.i ? rr.getLobbyName() : rr
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const xW = 1e4;

    function VW(rr, Wr, or, Vr) {
      let Zr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        dr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Zr,
        Rr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        gr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, Ar.h)();
      const Xr = performance.now();
      return (0, Mr.h)(async function(rr, Wr, or, Vr) {
        let Zr = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          dr = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Rr = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          gr = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, pr.E)(rr) && !(rr instanceof Kr.i) && rr.length > lr.A) return console.error("Invalid lobby ID:", rr), mr.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", xr.m.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Xr = (0, Ir.b)(Zr);
        const nr = () => {
          (0, Ir.d)(Xr) && (0, Ir.b)(dr)
        };
        Rr && oW(rr, Wr, or, Vr, Xr);
        return await hr.e.matchmakePlayer(or, rr, Wr, (0, br.d)(), gr, (0, kr.k)()).then((xr => {
          if (!1 === xr.succeeded) return nr(), (0, Jr.d)(xr.failReason, xr.retryAfterMs);
          const {
            gameServerHost: Zr,
            lobbyName: dr,
            gameNameWithVariation: gr
          } = xr, Sr = mW(rr);
          if (void 0 !== xr.knownPlayers || (0, pr.E)(Sr)) {
            var Er;
            (0, Ir.h)(null !== (Er = xr.knownPlayers) && void 0 !== Er ? Er : [], Xr)
          } else {
            ((0, lr.bb)(Sr) !== (0, lr.bb)(dr) || !(0, lr.s)(dr) && (0, Qr.c)(gr) !== (0, Qr.c)(Wr)) && !0 !== (null === Vr || void 0 === Vr ? void 0 : Vr.aborted) && (0, Ir.d)(Xr) ? (Xr = (0, Ir.b)(), oW(dr, gr, or, Vr, Xr)) : !Rr && !0 !== (null === Vr || void 0 === Vr ? void 0 : Vr.aborted) && (0, Ir.d)(Xr) && oW(rr, Wr, or, Vr, Xr)
          }
          const Br = ZW(Gr.f.hostFor(Zr));
          return Br.isError() ? (nr(), Br.asError().forward()) : mr.b.value({
            endpoint: Br.getValue(),
            gameNameWithVariation: gr,
            lobbyName: dr
          })
        })).catch((rr => (console.error("Bad response from the matchmaking server:", rr), nr(), (0, Jr.e)(rr))))
      }(rr, Wr, or, Vr, dr, Zr, Rr, gr).then((rr => ({
        result: rr,
        at: performance.now(),
        askedAt: Xr
      }))))
    }

    function ZW(rr) {
      const Wr = cr.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(rr);
      return Wr.isError() ? mr.b.errorWithCode(Wr.asError().message, xr.m.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : mr.b.value(Wr.getValue())
    }
    window.leaveGame = () => {
      (0, kr.n)("/")
    };
    var dW = or(2347),
      RW = or(412),
      gW = or(40270),
      XW = or(1920),
      nW = or(2298);

    function SW() {
      return !1 !== dW.c.get("canCustomiseChar")
    }
    let EW = !1;
    var BW = or(6475),
      NW = or(1383),
      UW = or(881),
      zW = or(40276),
      DW = or(11543);
    let pW = !1;

    function KW() {
      return {
        joinStarted: Zr.c,
        language: NW.h.get().getCurrentLanguageCode()
      }
    }

    function LW() {
      return new Promise((rr => {
        (0, BW.q)(rr)
      }))
    }

    function lW() {
      (0, Zr.c)() || (0, DW.loadWasmPlayAhead)().catch((rr => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", rr)
      }))
    }

    function QW(rr) {
      pW || (0, zW.c)({
        step: "skip",
        reason: rr
      })
    }
    var FW = or(5761),
      aW = or(1168);
    let CW = null;

    function AW(rr, Wr) {
      (CW ??= (0, Tr.i)(Hr.j).then((rr => !0 === rr), (() => !1)), CW).then((async or => {
        if (!or || !Wr()) return;
        const mr = await (0, DW.loadWasmPlay)();
        Wr() && mr.loadGameAheadOfCode(rr, Wr)
      })).catch((() => {}))
    }

    function fW() {
      return Promise.all([or.e(257), or.e(264)]).then((() => or(53187)))
    }

    function wW() {
      return or.e(257).then((() => or(53194)))
    }
    async function OW() {
      return await async function() {
        if ((0, BW.f)()) {
          if ((0, dr.f)()) try {
            await (0, BW.n)("wasm loads ahead");
            const rr = await (0, DW.importClientLoad)();
            pW = !0, await Promise.race([rr.startLoadAheadOfJoin(KW()), LW()]), await (0, BW.n)("wasm previews");
            const {
              pagePreviews: Wr
            } = await Promise.all([or.e(190), or.e(104), or.e(119), or.e(253), or.e(272), or.e(125), or.e(174), or.e(251), or.e(107), or.e(56), or.e(173), or.e(275), or.e(82)]).then((() => or(53199)));
            Wr().prefetch((0, BW.f)() ? BW.n : void 0)
          } catch (rr) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", rr)
          }
          await LW()
        }
      }(), (0, DW.loadWasmPreviews)()
    }
    EW || (EW = !0, document.addEventListener("keydown", (rr => {
      ! function(rr, Wr) {
        var or, mr, xr;
        if (!Vr.d.get("isKeydownEnabled") || rr.repeat) return;
        const Zr = rr.code;
        "Escape" === rr.key ? (0, XW.j)(rr) : null !== (or = nW.B.OpenSettings) && void 0 !== or && or.includes(Zr) ? (0, XW.K)(rr, RW.o.SETTINGS) : null !== (mr = nW.B.OpenCharacterCustomization) && void 0 !== mr && mr.includes(Zr) ? (0, gW.d)() || (0, XW.K)(rr, RW.o.CUSTOMISATION, Wr()) : null !== (xr = nW.B.ShowDebugOverlay) && void 0 !== xr && xr.includes(Zr) && Vr.d.set({
          showDebugOverlay: !Vr.d.get("showDebugOverlay")
        })
      }(rr, SW)
    }))), (0, dr.f)() ? (0, gr.e)((() => {
      (0, Zr.c)() ? QW("join_first"): (0, DW.importClientLoad)().then((async rr => {
        if ((0, Zr.c)()) return void QW("join_first");
        pW = !0;
        const Wr = rr.startLoadAheadOfJoin(KW());
        (0, UW.e)((() => {
          (0, Zr.c)() || rr.probeWebgl2AheadOfJoin()
        })), await Wr, (0, UW.e)(lW)
      }), (rr => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", rr), QW("chunk_failed")
      }))
    })) : QW("save_data");
    const kW = Vr.d.get("router");
    null === kW ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function rr(Wr) {
        if ((0, aW.d)(Wr.state.location.pathname)) return void(0, DW.loadWasmPlay)().catch((() => {}));
        const or = Wr.subscribe((mr => {
          (0, aW.d)(mr.location.pathname) && (or(), (0, FW.f)().then((() => {
            rr(Wr)
          })))
        }))
      }(kW),
      function() {
        const {
          canUseShaderPacks: rr
        } = Br.featureFlags.settings;
        var Wr, mr;
        (0, nr.j)(rr) && !(0, nr.h)(rr) && (Wr = Nr.g.getItem(zr), mr = Date.now(), "number" !== typeof Wr || mr < Wr || mr - Wr >= Dr) && (0, gr.e)((() => {
          (async function() {
            if ("landingPage" !== Vr.d.get("gameState")) return;
            const rr = await (0, Ur.f)();
            if (void 0 === (null === rr || void 0 === rr ? void 0 : rr.listing)) return;
            Nr.g.setItem(zr, Date.now());
            const {
              followListingUpdates: Wr
            } = await Promise.all([or.e(104), or.e(171), or.e(169), or.e(167)]).then((() => or(53197)));
            await Wr(rr, rr.listing) || Nr.g.removeItem(zr)
          })().catch((rr => {
            console.error("Failed to check the shader pack listing for an update", rr)
          }))
        }))
      }(), Sr.shaderPackPage.prefetchHint() && (0, dr.f)() && (0, gr.e)((() => {
        (0, Zr.c)() || (0, Xr.b)() || (0, Er.shaderPackPresetTestUndecided)() || (0, Er.shaderPackPresetTestLeftHere)() || (0, Rr.c)() || ((0, nr.d)(!0), Sr.shaderPackPage.loadAhead().finally((() => {
          (0, nr.d)(!1)
        })))
      }));
    const hW = function(rr) {
      const Wr = function(rr) {
        return async function(Wr, or, Vr, Zr, dr, Rr, gr) {
          let {
            retrying: Xr,
            state: nr
          } = Wr;
          const Sr = Xr ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Er, Br = performance.now();
          Rr.addEventListener("abort", (() => {
            (0, Ir.b)()
          }), {
            once: !0
          });
          const {
            serverWait: Nr
          } = nr, Ur = function() {
            let rr = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return VW(or, Vr, dr, Rr, rr, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, pr.E)(Zr)) {
            if (Rr.aborted) return WW();
            const rr = or instanceof Kr.i || Xr ? null : (0, vr.q)((0, vr.h)(or, Vr));
            let Wr = await (null !== rr && void 0 !== rr ? rr : Ur(!1, Xr)),
              mr = null === rr ? Wr : null;
            if (null !== rr && performance.now() - Wr.at > xW && !Rr.aborted) {
              const rr = await Ur(!0);
              mr = rr, rr.result.isError() && !Wr.result.isError() || (Wr = rr)
            }
            const xr = await (0, Jr.j)(Wr, (rr => Ur(!1, !1, !0, rr)), Nr);
            if (null === xr) return WW();
            xr !== Wr && (mr = xr), null !== mr && (null === Sr || void 0 === Sr || Sr.markAnswer("own", mr)), Wr = xr;
            const Zr = Wr.result;
            if (Br = Wr.at, Rr.aborted || wr.f.matchmakingEnded(Zr.isError() ? null : Wr.at), Zr.isError()) {
              const rr = Zr.asError();
              return console.log("Join room did not succeed, reason:", rr.message), rr.forward()
            }
            Er = Zr.getValue(), Gr.f.afterMatchmade(Er.endpoint)
          } else {
            wr.f.skipPlayWait(), oW(or, Vr, dr, Rr, (0, Ir.b)());
            const rr = ZW(Zr.replace("https://", "").replace("http://", ""));
            if (rr.isError()) return rr.asError().forward();
            Er = {
              endpoint: rr.getValue(),
              gameNameWithVariation: Vr,
              lobbyName: or instanceof Kr.i ? or.getLobbyName() : or
            }
          }
          if (Rr.aborted) return WW();
          console.log(`Connecting to ${Er.gameNameWithVariation} in lobby ${Er.lobbyName} on game server ${Er.endpoint}`), Fr.l.Un("matchmakeAndPlayStepCompleted", {
            step: xr.m.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, Cr.k)((0, pr.E)(Zr) ? Sr : null), nr.loadStartMarked || (fr.d.markGameLoadStart((0, tr.f)()), nr.loadStartMarked = !0), (0, kr.q)({
            websocketUrl: Er.endpoint,
            gameNameWithVariation: Er.gameNameWithVariation,
            lobbyName: Er.lobbyName
          }), Fr.l.Un("loadingScreenState", "loadingPage:loadingGame");
          const zr = async () => {
            const rr = await async function(rr, Wr, or) {
              const mr = await (0, Jr.j)(await rr(!1, !1), (Wr => rr(!0, Wr)), or);
              if (null === mr) return WW();
              const xr = mr.result;
              if (!xr.isError() && !Wr.aborted) {
                const {
                  endpoint: rr,
                  gameNameWithVariation: Wr,
                  lobbyName: or
                } = xr.getValue();
                (0, kr.q)({
                  websocketUrl: rr,
                  gameNameWithVariation: Wr,
                  lobbyName: or
                })
              }
              return xr
            }(((rr, Wr) => Ur(!1, !0, rr, Wr)), Rr, Nr);
            return rr.isError() || (Er = rr.getValue(), Br = performance.now()), rr
          }, Dr = !(0, pr.E)(Zr), lr = Wr => rr({
            place: Er,
            userContext: dr,
            direct: Dr,
            matchedAt: Br,
            rematch: zr
          }, Wr), Qr = () => (0, Lr.j)(new URL(Er.endpoint).hostname), Ar = Qr() ? performance.now() : null, hr = Dr ? {
            result: await lr(Rr),
            blockedAt: null,
            failureChecked: !1
          } : await async function(rr, Wr, or) {
            const mr = new ar.b(or),
              xr = new AbortController;
            let Vr = null,
              Zr = !1,
              dr = null;
            const Rr = Gr.f.checkStalledJoin(rr, xr.signal, (() => Zr)).then((rr => {
              dr = rr, "blocked" === rr && (Vr = performance.now(), mr.controller.abort())
            }));
            try {
              const rr = await Wr(mr.signal);
              return Zr = rr.isError() && void 0 !== rr.asError().debugResult.gameServerUnreachable, xr.abort(), Zr && await Rr, {
                result: rr,
                blockedAt: Vr,
                failureChecked: "reported" === dr
              }
            } finally {
              xr.abort(), mr.unfollow()
            }
          }(Er.endpoint, lr, Rr);
          let cr = null !== Ar && void 0 !== Ar ? Ar : hr.blockedAt,
            br = hr.result;
          const Mr = () => null === cr ? null : performance.now() - cr,
            qr = br.isError() && !0 === br.asError().debugResult.rematch,
            Hr = qr && !Xr;
          let ur = null;
          if (!br.isError() || Dr || Rr.aborted || qr || null !== hr.blockedAt || hr.failureChecked || (ur = await Gr.f.afterJoinFailed(Er.endpoint, br.asError().debugResult, Mr())), br.isError() && !Dr && ("reroute" === ur || !Rr.aborted && (Hr || null !== hr.blockedAt))) {
            if (qr || (cr ??= performance.now(), Fr.l.Un("gameServerRouteSwitched")), Rr.aborted) return rW(cr), WW();
            console.log("Matchmaking again"), nr.matchmadeAgain = !0;
            const rr = await zr();
            if (rr.isError()) return rr.asError().forward();
            if (Rr.aborted) return rW(cr), WW();
            br = await lr(Rr), ur = null, !br.isError() || Rr.aborted || qr && !Qr() || (ur = await Gr.f.afterJoinFailed(Er.endpoint, br.asError().debugResult, Mr()))
          }
          if (br.isError() && "retry" === ur && !Rr.aborted && Gr.f.takeAutoRetry()) {
            if (!await Gr.f.waitToRetry(Rr)) return WW();
            console.log("Joining through Cloudflare again"), nr.matchmadeAgain = !0;
            const rr = await zr();
            if (Rr.aborted) return WW();
            if (rr.isError()) return Gr.f.afterAutoRetryFailed(null), br.asError().forward();
            if (br = await lr(Rr), br.isError() && !Rr.aborted) {
              const rr = br.asError().debugResult;
              await Gr.f.afterJoinFailed(Er.endpoint, rr, null), Gr.f.afterAutoRetryFailed(rr)
            } else if (!br.isError()) {
              var Tr;
              Gr.f.afterAutoRetryJoined(null !== (Tr = Mr()) && void 0 !== Tr ? Tr : 0)
            }
          }
          return br.isError() ? (!0 === br.asError().debugResult.uW && Rr.aborted && rW(cr), br.asError().forward()) : (Gr.f.afterJoined(Er.endpoint), Fr.l.Un("joinedGame", {
            gameNameWithVariation: Er.gameNameWithVariation,
            lobbyName: Er.lobbyName
          }), (0, Or.R)(), (0, er.f)(), mr.b.value({
            gameNameWithVariation: Er.gameNameWithVariation,
            lobbyName: Er.lobbyName
          }))
        }
      }(rr);
      return function() {
        for (var rr = arguments.length, or = new Array(rr), mr = 0; mr < rr; mr++) or[mr] = arguments[mr];
        const [xr, , Vr, , Zr, dr] = or, Rr = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Jr.c(Zr, (rr => {
            Fr.l.Un("waitingForServer", rr)
          }))
        };
        return jr((rr => Wr({
          retrying: rr,
          state: Rr
        }, ...or)), {
          direct: !(0, pr.E)(Vr),
          quickPlay: (0, pr.E)(xr),
          updateRejoin: dr,
          review: (0, kr.k)(),
          matchmadeAgain: () => Rr.matchmadeAgain
        }, Zr)
      }
    }((async function(rr, Wr) {
      let {
        place: or,
        userContext: Vr,
        direct: Zr,
        matchedAt: dr,
        rematch: Rr
      } = rr;
      const gr = Zr ? 1 / 0 : dr;
      let Xr;
      try {
        Xr = await (0, DW.loadWasmPlay)()
      } catch (nr) {
        return console.error("The wasm client did not load:", nr), (0, kr.q)({
          websocketUrl: null
        }), mr.b.errorWithCode(String(nr), xr.m.CONNECT_TO_GAME_SERVER, {
          error: nr,
          severity: Wr.aborted ? "low" : "medium",
          uW: Wr.aborted
        })
      }
      return Xr.playWasmGame({
        userContext: Vr,
        place: or,
        matchedAt: gr,
        rematch: Rr
      }, Wr)
    }));

    function cW() {
      return (0, DW.loadWasmPlay)().catch((() => {})), hW(...arguments)
    }
  },
  8690: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => nr,
      f: () => Br
    });
    var mr = or(8705),
      xr = or(37),
      Vr = or(773),
      Zr = or(1354),
      dr = or(2208),
      Rr = or(8699),
      gr = or(2164);
    const Xr = Date.UTC(2026, 11, 8),
      nr = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Sr = "gameServerRoute";
    async function Er(rr) {
      if (!rr.ok) {
        const Wr = await rr.text().catch((() => ""));
        return 403 === rr.status && Wr === mr.d ? "ipv6Refused" : "other"
      }
      const Wr = await rr.json().catch((() => null));
      return "object" === typeof Wr && null !== Wr && Number.isFinite(Wr.version) ? "ours" : "other"
    }
    const Br = new class {
      constructor(rr) {
        this.deps = rr, this.autoRetriesLeft = 1, this.armReported = !1, this.pageArm = null, this.aliasFailedAt = null
      }
      hostFor(rr) {
        return (0, mr.k)(rr) && this.holdsAlias() ? (0, mr.f)(rr) : rr
      }
      async afterJoinFailed(rr, Wr) {
        let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const xr = new URL(rr).hostname;
        return (0, mr.j)(xr) ? await this.afterAliasJoinFailed(xr, Wr, or) : void 0 !== Wr.gameServerUnreachable && this.checksJoinsTo(xr) && this.settle(await this.check(xr)) ? "reroute" : null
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
      async waitToRetry(rr) {
        const Wr = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Wr, rr).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(rr) {
        this.deps.enabled && this.deps.Cn("game_server_route", "cf_retry_joined", rr)
      }
      afterAutoRetryFailed(rr) {
        if (!this.deps.enabled) return;
        if (null === rr) return void this.deps.Cn("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Wr
        } = rr;
        void 0 === Wr ? this.deps.Cn("game_server_route", "cf_retry_failed:other", 0) : "refused" === Wr.at ? this.deps.Cn("game_server_route", "cf_retry_failed:refused", Wr.code) : this.deps.Cn("game_server_route", `cf_retry_failed:${Wr.at}`, Wr.code)
      }
      afterMatchmade(rr) {
        var Wr;
        if (!this.deps.enabled) return;
        const or = null === (Wr = this.stored()) || void 0 === Wr ? void 0 : Wr.recoveryArm;
        if (void 0 !== or && null !== this.heldRoute() && this.reportArm(or), null === this.aliasFailedAt) return;
        const xr = (0, mr.j)(new URL(rr).hostname);
        this.deps.Cn("game_server_route", xr ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(rr, Wr, or) {
        const mr = new URL(rr).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(mr) || !await this.deps.seatLegs.whenSlow(Wr)) return null;
        const xr = this.deps.seatLegs.answered,
          Vr = await this.check(mr);
        return or() ? this.settle(Vr) ? "blocked" : "reported" : "blocked" !== Vr.outcome || Wr.aborted || this.deps.seatLegs.answered !== xr ? null : (this.settle(Vr), "blocked")
      }
      afterAliasJoinLeft(rr) {
        this.deps.enabled && (this.reportArm(), this.deps.Cn("game_server_route", "cf_join_left", rr))
      }
      afterJoined(rr) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Wr = new URL(rr).hostname,
          or = (0, mr.j)(Wr);
        if (or) this.reportArm(), this.deps.Cn("game_server_route", "cf_join", 0);
        else if (!(0, mr.k)(Wr) || this.deps.random() >= .01) return;
        const xr = or ? (0, mr.g)(Wr) : Wr;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(xr, "direct", "direct_failed"), await this.reportRtt((0, mr.f)(xr), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(rr, Wr, or) {
        let {
          gameServerUnreachable: mr,
          joinFailure: xr
        } = Wr;
        if (void 0 === xr) return null;
        if ("refused" === xr.at) return this.reportArm(), this.deps.Cn("game_server_route", "cf_join_refused", xr.code), null;
        const Vr = this.recoveryArm();
        if (this.reportArm(Vr), this.deps.Cn("game_server_route", `cf_join_failed:${xr.at}`, xr.code), null !== or && this.deps.Cn("game_server_route", "cf_failed_since_route", or), this.aliasFailedAt = this.deps.now(), void 0 === mr) return null;
        const Zr = this.stored();
        return "cloudflare" !== (null === Zr || void 0 === Zr ? void 0 : Zr.route) || "on" !== Vr && Zr.aliasFailedOnce || "ours" !== (await this.probeHost(rr)).answer ? (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null) : "holdout" === Vr ? (this.store({
          ...Zr,
          aliasFailedOnce: !0
        }), null) : "cloudflare" === this.heldRoute() && nr.has(xr.at) ? "retry" : null
      }
      recoveryArm() {
        if (this.deps.now() >= Xr) return "on";
        const rr = this.stored();
        return void 0 !== (null === rr || void 0 === rr ? void 0 : rr.recoveryArm) ? rr.recoveryArm : (this.pageArm ??= 100 * this.deps.random() < 20 ? "holdout" : "on", null !== rr && this.store(rr), this.pageArm)
      }
      reportArm(rr) {
        this.armReported || this.deps.now() >= Xr || (this.armReported = !0, this.deps.Cn("game_server_route", "holdout" === (null !== rr && void 0 !== rr ? rr : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
      }
      checksJoinsTo(rr) {
        return (0, mr.k)(rr) && "direct" !== this.heldRoute()
      }
      settle(rr) {
        let {
          outcome: Wr,
          cfMs: or
        } = rr;
        return this.deps.Cn("game_server_route", Wr, or), "blocked" === Wr && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(rr) {
        const Wr = this.probeHost((0, mr.f)(rr));
        if ("none" !== (await this.probeHost(rr)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: or,
          ms: xr
        } = await Wr;
        return "ours" !== or && "ipv6Refused" !== or ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(rr)).answer ? {
          outcome: "direct_reachable",
          cfMs: xr
        } : {
          outcome: "ipv6Refused" === or ? "blocked_ipv6" : "blocked",
          cfMs: xr
        }
      }
      async reportRtt(rr, Wr, or) {
        const mr = "ours" === (await this.probeHost(rr)).answer ? await this.probeHost(rr) : null;
        "ours" === (null === mr || void 0 === mr ? void 0 : mr.answer) ? this.deps.Cn("game_server_rtt", Wr, mr.ms): this.deps.Cn("game_server_rtt", or, 0)
      }
      probeHost(rr) {
        return this.deps.probe(`https://${rr}/version`, 8e3)
      }
      stored() {
        return function(rr) {
          if ("object" !== typeof rr || null === rr) return null;
          const {
            route: Wr,
            until: or,
            aliasFailedOnce: mr,
            recoveryArm: xr
          } = rr;
          return "cloudflare" !== Wr && "direct" !== Wr || "number" !== typeof or ? null : {
            route: Wr,
            until: or,
            ...!0 === mr ? {
              aliasFailedOnce: mr
            } : {},
            ..."on" === xr || "holdout" === xr ? {
              recoveryArm: xr
            } : {}
          }
        }(this.deps.storage.getItem(Sr))
      }
      heldRoute() {
        const rr = this.stored();
        return null !== rr && rr.until > this.deps.now() ? rr.route : null
      }
      store(rr) {
        var Wr, or, mr, xr;
        const Vr = null !== (Wr = null !== (or = null !== (mr = rr.recoveryArm) && void 0 !== mr ? mr : null === (xr = this.stored()) || void 0 === xr ? void 0 : xr.recoveryArm) && void 0 !== or ? or : this.pageArm) && void 0 !== Wr ? Wr : void 0;
        this.deps.storage.setItem(Sr, void 0 === Vr ? rr : {
          ...rr,
          recoveryArm: Vr
        })
      }
    }({
      storage: xr.g,
      probe: async function(rr, Wr) {
        const or = performance.now(),
          mr = await (0, Zr.m)(rr, {
            cache: "no-store"
          }, Wr, (async rr => {
            const Wr = Math.round(performance.now() - or);
            return {
              answer: await Er(rr),
              ms: Wr
            }
          }));
        return null !== mr && void 0 !== mr ? mr : {
          answer: "none",
          ms: 0
        }
      },
      Cn: gr.M,
      enabled: !(0, Vr.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: rr => new Promise((Wr => {
        setTimeout(Wr, rr)
      })),
      sleep: dr.e,
      seatLegs: Rr.h
    })
  },
  40251: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => Sr,
      h: () => Xr,
      j: () => Er,
      l: () => nr
    });
    var mr = or(423),
      xr = or(1076),
      Vr = or(1139),
      Zr = or(37);
    const dr = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Rr = "playSessionGameNameWithVariation",
      gr = "wasMatchmakePlayer";

    function Xr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
      (0, Vr.h)(rr, dr)
    }

    function nr() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).setItem(gr, !0)
    }

    function Sr() {
      let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j;
      return (0, Vr.b)(rr, dr)
    }

    function Er(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zr.j;
      const or = (0, Vr.b)(Wr, dr),
        Xr = function(rr) {
          const Wr = rr.getItem(Rr);
          return "string" !== typeof Wr ? null : Wr
        }(Wr),
        nr = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).getItem(gr)
        }(Wr);
      let Sr;
      return Sr = null !== or && null !== Xr && (0, Vr.e)(Wr, dr) && function(rr, Wr, or) {
          const xr = (0, mr.Zb)(rr),
            Vr = (0, mr.Zb)(Wr),
            Zr = (0, mr.Ub)(rr),
            dr = (0, mr.Ub)(Wr);
          return !(xr !== Vr || !or) || xr === Vr && Zr === dr
        }(Xr, rr, nr) ? or : (0, xr.h)(), (0, Vr.l)(Wr, dr, Sr), Wr.setItem(Rr, rr),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zr.j).removeItem(gr)
        }(Wr), Sr
    }
  },
  40244: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Qr,
      h: () => Fr
    });
    var mr = or(707),
      xr = or(128),
      Vr = or(971),
      Zr = or(705),
      dr = or(3656),
      Rr = or(423),
      gr = or(715),
      Xr = or(2181),
      nr = or(1459),
      Sr = or(6264),
      Er = or(103),
      Br = or(773),
      Nr = or(2083),
      Ur = or(742),
      zr = or(40251),
      Dr = or(37),
      pr = or(1135),
      Kr = or(978),
      Lr = or(39781),
      lr = or(1587);

    function Qr() {
      var rr, Wr;
      return [...null !== (rr = navigator.languages) && void 0 !== rr ? rr : [null !== (Wr = navigator.language) && void 0 !== Wr ? Wr : "none"], "en-Gb"]
    }

    function Fr(rr, Wr, or, Fr, ar) {
      const Cr = (0, mr.l)(Wr) ? (0, mr.n)(Wr) : null,
        Ar = rr.isLoggedIn() && void 0 !== (0, xr.d)(Vr.m, Br.siteUsed) ? (0, Kr.g)() : null,
        {
          review: fr
        } = (0, lr.c)(),
        wr = {
          cookies: (0, Nr.getAllCookiesForGameNameWithVariation)(Wr),
          isMobile: (0, Er.isMobile)(),
          isUsingCustomGameTexturePack: null !== Cr && ar(Cr),
          generalCookies: {
            joinDiscord: !!Dr.g.getItem("DiscordPressed"),
            newGo: Sr.d,
            ...rr.getMetricsCookies(),
            trafficCode: Fr,
            compliance: Er.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Er.getBrowserName)(),
            version: (0, Er.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Er.getPlatformType)(),
            deviceType: (0, Ur.e)()
          },
          isLoggedIn: rr.isLoggedIn(),
          lobbyName: or,
          languages: Qr(),
          version: Zr.b,
          siteUsed: Br.siteUsed,
          subsiteUsed: Br.subsiteUsed,
          playSessionId: (0, zr.j)(Wr),
          visitSessionId: (0, pr.getVisitSessionId)(),
          clientReason: Xr.o.reason,
          budgetBasis: (0, Lr.i)(),
          utcOffsetMinutes: (0, dr.j)(),
          ...null !== nr.l && {
            diagClaim: nr.l.claimId
          },
          ...null !== Ar && {
            webGpuLoss: Ar
          },
          ...null !== fr && {
            review: fr
          }
        };
      return null !== Cr && (0, Rr.Nc)(Cr) ? (wr.lobbyName = (0, mr.j)(Cr, (0, mr.m)(Wr), or), {
        roomName: `classic_${gr.e}`,
        joinOptions: wr
      }) : {
        roomName: Wr,
        joinOptions: wr
      }
    }
  },
  40276: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(1452);

    function xr(rr) {
      const Wr = Math.round(performance.now());
      if ("finish" === rr.step) {
        const {
          tookMs: or,
          ...xr
        } = rr;
        (0, mr.logClientMeasurement)("wasm_load_ahead", {
          ms: Wr,
          took: Math.round(or)
        }, xr)
      } else(0, mr.logClientMeasurement)("wasm_load_ahead", {
        ms: Wr
      }, rr)
    }
  },
  8705: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Rr,
      f: () => xr,
      g: () => Vr,
      j: () => Zr,
      k: () => dr
    });
    const mr = "cf-";

    function xr(rr) {
      return `${mr}${rr}`
    }

    function Vr(rr) {
      return rr.slice(mr.length)
    }

    function Zr(rr) {
      return rr.startsWith(xr("game-server-"))
    }

    function dr(rr) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(rr)
    }
    const Rr = "ipv6_unsupported"
  },
  40266: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => xr
    });
    var mr = or(125);

    function xr(rr) {
      var Wr, or;
      return null !== (Wr = null === (or = (0, mr.k)(rr)) || void 0 === or ? void 0 : or.defaultListedVariation) && void 0 !== Wr ? Wr : rr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);