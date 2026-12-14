export const id = 156;
export const ids = [156];
export const modules = {
  9160: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => xT,
      i: () => YT
    });
    var dT = NT(120);
    const yT = "AW-16469618203",
      rT = !(0, dT.isMobileApp)();

    function xT() {
      rT && window.gtag("config", yT)
    }

    function YT() {
      rT && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${yT}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  40239: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => rT,
      e: () => xT,
      h: () => YT
    });
    let dT = !1;
    const yT = [];

    function rT() {
      return dT
    }

    function xT(TT) {
      if (dT === TT) return !1;
      dT = TT;
      for (const wT of yT) wT();
      return !0
    }

    function YT(TT) {
      yT.push(TT)
    }
  },
  40224: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => YT,
      f: () => xT,
      j: () => GT
    });
    var dT = NT(40228);
    let yT = 0;
    const rT = new Set;

    function xT(TT) {
      yT++;
      const wT = (0, dT.f)(),
        NT = () => {
          if (wT(), yT--, 0 === yT)
            for (const TT of [...rT]) TT()
        };
      return TT.then(NT, NT), TT
    }

    function YT() {
      return yT > 0
    }

    function GT(TT) {
      return new Promise((wT => {
        let NT = !1;
        const dT = () => {
            NT || (NT = !0, clearTimeout(xT), rT.delete(dT), setTimeout(wT, 0))
          },
          xT = setTimeout(dT, TT);
        0 !== yT ? rT.add(dT) : dT()
      }))
    }
  },
  40204: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => xT,
      e: () => rT
    });
    const dT = 2;

    function yT(TT) {
      var wT;
      return !0 !== (null === TT || void 0 === TT ? void 0 : TT.saveData) && !/2g$/.test(null !== (wT = null === TT || void 0 === TT ? void 0 : TT.effectiveType) && void 0 !== wT ? wT : "")
    }

    function rT() {
      return yT(navigator.connection)
    }

    function xT(TT) {
      return function(TT, wT, NT) {
        return void 0 !== TT && yT(TT) && "cellular" !== TT.type && (NT || void 0 !== wT && wT > 0 && wT <= dT)
      }(navigator.connection, navigator.hardwareConcurrency, TT)
    }
  },
  40199: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      loadCharacterCustomisationUI: () => Kw,
      loadCharacterPreview: () => jw,
      loadGameAheadOfCode: () => iw,
      matchmakeAndPlay: () => sw,
      matchmakeForAhead: () => rw,
      setUpGame: () => Pw
    });
    var dT = NT(1466),
      yT = NT(714),
      rT = NT(26),
      xT = NT(6742),
      YT = NT(40204),
      GT = NT(991),
      oT = NT(6079),
      VT = NT(5397),
      hT = NT(5411),
      mT = NT(5364),
      WT = NT(5427);
    var BT = NT(120),
      FT = NT(46),
      RT = NT(5418);
    const ST = "shaderPackListingCheckedAt",
      AT = 36e5;
    var DT = NT(727),
      MT = NT(421),
      uT = NT(8857),
      fT = NT(414),
      kT = NT(40231),
      XT = NT(32),
      UT = NT(1444),
      lT = NT(2309),
      bT = NT(2104),
      gT = NT(2363),
      eT = NT(5621),
      LT = NT(1693),
      ET = NT(1706),
      iT = NT(1876),
      cT = NT(1424),
      KT = NT(40212),
      jT = NT(8849),
      PT = NT(2211),
      qT = NT(9160),
      zT = NT(6013),
      sT = NT(11723),
      aT = NT(40224),
      pT = NT(11731),
      nT = NT(884),
      vT = NT(978),
      JT = NT(11721),
      OT = NT(1661),
      CT = NT(2272);
    const ZT = {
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
      IT = new Set([...jT.e, "seat_timeout"]);

    function tT(TT, wT) {
      if (!TT.isError() || wT.direct || wT.review) return null;
      const {
        code: NT,
        debugResult: dT
      } = TT.asError(), {
        Vd: rT,
        gameRefused: xT,
        rematch: YT,
        gameServerUnreachable: GT,
        joinFailure: oT,
        error: VT
      } = dT;
      return !0 === rT || !0 === xT || !0 === YT ? null : NT === yT.r.REQUEST_TO_MATCHMAKING ? (0, CT.i)(VT) && !wT.updateRejoin && !0 !== dT.serverWaitEnded ? "matchmake" : null : NT !== yT.r.CONNECT_TO_GAME_SERVER || void 0 === oT ? null : "refused" === oT.at ? oT.code === nT.c.lobbyIsFull.code && wT.quickPlay ? "place_gone" : null : void 0 !== GT && IT.has(oT.at) ? "timedOut" === GT ? "timeout" : "network" : null
    }
    const QT = {
      readFlag: () => (0, OT.p)(vT.c, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: jT.g,
      reportFailure: JT.f,
      reportOutcome: lT.s,
      now: () => performance.now()
    };
    async function HT(TT, wT, NT) {
      var dT;
      let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : QT;
      const rT = await TT(!1),
        xT = tT(rT, wT);
      if (null === xT || !0 === (null === (dT = wT.matchmadeAgain) || void 0 === dT ? void 0 : dT.call(wT))) return rT;
      yT.reportFailure(rT);
      const YT = yT.now();
      if (!await async function(TT, wT, NT, dT) {
          const {
            route: yT
          } = NT;
          if (wT.aborted || NT.pageHidden() || yT.holdsAlias() || yT.aliasFailurePending() || !yT.hasAutoRetry()) return !1;
          let rT = await NT.readFlag();
          if (!1 === rT || wT.aborted) return !1;
          if (!await yT.waitToRetry(wT) || NT.pageHidden()) return !1;
          if (null === rT) {
            if (rT = await NT.readFlag(), wT.aborted) return !1;
            null === rT && NT.reportOutcome(ZT[TT].unreadable, NT.now() - dT)
          }
          return !0 === rT && !NT.pageHidden() && yT.takeAutoRetry()
        }(xT, NT, yT, YT)) return rT;
      console.log(`Joining again after a ${xT} failure`);
      const GT = await TT(!0);
      return NT.aborted ? GT.isError() ? rT : GT : GT.isError() && !(0, JT.d)(GT.asError().debugResult) ? GT : (yT.reportOutcome(GT.isError() ? ZT[xT].failed : ZT[xT].ok, yT.now() - YT), GT.isError() && function(TT, wT) {
        return null !== tT(TT, {
          ...wT,
          updateRejoin: !1
        }) || !0 === TT.asError().debugResult.rematch
      }(GT, wT) ? rT : GT)
    }

    function Tw(TT) {
      null !== TT && jT.g.afterAliasJoinLeft(performance.now() - TT)
    }

    function ww() {
      return dT.c.errorWithCode("Left the game while it loaded", yT.r.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Vd: !0
      })
    }

    function Nw(TT, wT, NT, dT, yT) {
      const rT = dw(TT);
      !(0, DT.s)(rT) && (0, zT.j)() && iT.e.getLobbyKnownPlayers(NT, wT, rT).then((TT => {
        !0 !== (null === dT || void 0 === dT ? void 0 : dT.aborted) && (0, zT.l)(TT.knownPlayers, yT)
      })).catch((TT => {
        console.warn("Couldn't read the lobby's friends and network players", TT), !0 !== (null === dT || void 0 === dT ? void 0 : dT.aborted) && (0, zT.l)([], yT)
      }))
    }

    function dw(TT) {
      return TT instanceof MT.g ? TT.getLobbyName() : TT
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const yw = 1e4;

    function rw(TT, wT, NT, rT) {
      let xT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        YT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : xT,
        GT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        oT = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, bT.k)();
      const VT = performance.now();
      return (0, aT.f)(async function(TT, wT, NT, rT) {
        let xT = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          YT = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          GT = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          oT = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, DT.s)(TT) && !(TT instanceof MT.g) && TT.length > fT.D) return console.error("Invalid lobby ID:", TT), dT.c.errorWithCode("This lobby link's name is too long. Ask for a new link.", yT.r.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let VT = (0, zT.d)(xT);
        const hT = () => {
          (0, zT.f)(VT) && (0, zT.d)(YT)
        };
        GT && Nw(TT, wT, NT, rT, VT);
        return await iT.e.matchmakePlayer(NT, TT, wT, (0, KT.e)(), oT, (0, ET.n)()).then((yT => {
          if (!1 === yT.succeeded) return hT(), (0, pT.h)(yT.failReason, yT.retryAfterMs);
          const {
            gameServerHost: xT,
            lobbyName: YT,
            gameNameWithVariation: oT
          } = yT, mT = dw(TT);
          if (void 0 !== yT.knownPlayers || (0, DT.s)(mT)) {
            var WT;
            (0, zT.l)(null !== (WT = yT.knownPlayers) && void 0 !== WT ? WT : [], VT)
          } else {
            ((0, fT.gb)(mT) !== (0, fT.gb)(YT) || !(0, fT.v)(YT) && (0, kT.e)(oT) !== (0, kT.e)(wT)) && !0 !== (null === rT || void 0 === rT ? void 0 : rT.aborted) && (0, zT.f)(VT) ? (VT = (0, zT.d)(), Nw(YT, oT, NT, rT, VT)) : !GT && !0 !== (null === rT || void 0 === rT ? void 0 : rT.aborted) && (0, zT.f)(VT) && Nw(TT, wT, NT, rT, VT)
          }
          const BT = xw(jT.g.hostFor(xT));
          return BT.isError() ? (hT(), BT.asError().forward()) : dT.c.value({
            endpoint: BT.getValue(),
            gameNameWithVariation: oT,
            lobbyName: YT
          })
        })).catch((TT => (console.error("Bad response from the matchmaking server:", TT), hT(), (0, pT.l)(TT))))
      }(TT, wT, NT, rT, YT, xT, GT, oT).then((TT => ({
        result: TT,
        at: performance.now(),
        askedAt: VT
      }))))
    }

    function xw(TT) {
      const wT = cT.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(TT);
      return wT.isError() ? dT.c.errorWithCode(wT.asError().message, yT.r.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : dT.c.value(wT.getValue())
    }
    window.leaveGame = () => {
      (0, ET.p)("/")
    };
    var Yw = NT(2517),
      Gw = NT(425),
      ow = NT(40239),
      Vw = NT(2237),
      hw = NT(2026),
      mw = NT(2466);

    function Ww() {
      return !1 !== Yw.b.get("canCustomiseChar")
    }
    let Bw = !1;
    var Fw = NT(6744),
      Rw = NT(1475),
      Sw = NT(904),
      Aw = NT(40244),
      Dw = NT(1603),
      Mw = NT(11716);
    let uw = !1;

    function fw() {
      return {
        joinStarted: xT.e,
        language: Rw.f.get().getCurrentLanguageCode()
      }
    }

    function kw() {
      return new Promise((TT => {
        (0, Fw.q)(TT)
      }))
    }

    function Xw() {
      (0, xT.e)() || (0, Mw.loadWasmPlayAhead)().catch((TT => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", TT)
      }))
    }

    function Uw(TT) {
      uw || (0, Aw.b)({
        step: "skip",
        reason: TT
      })
    }

    function lw() {
      (0, xT.e)() ? Uw("join_first"): (0, Mw.importClientLoad)().then((async TT => {
        if ((0, xT.e)()) return void Uw("join_first");
        uw = !0, (0, Dw.o)("prefetch");
        const wT = TT.startLoadAheadOfJoin(fw());
        (0, Sw.e)((() => {
          (0, xT.e)() || TT.probeWebgl2AheadOfJoin()
        })), await wT, (0, Sw.e)(Xw)
      }), (TT => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", TT), Uw("chunk_failed")
      }))
    }
    var bw = NT(5962),
      gw = NT(1251),
      ew = NT(1345);

    function Lw() {
      ew.userContextManager.getCurrentUserContext().then((TT => {
        TT.markTrafficCodeWanted()
      }), (() => {}))
    }
    let Ew = null;

    function iw(TT, wT) {
      (Ew ??= (0, OT.p)(vT.r).then((TT => !0 === TT), (() => !1)), Ew).then((async NT => {
        if (!NT || !wT()) return;
        const dT = await (0, Mw.loadWasmPlay)();
        wT() && dT.loadGameAheadOfCode(TT, wT)
      })).catch((() => {}))
    }

    function Kw() {
      return Promise.all([NT.e(270), NT.e(277)]).then((() => NT(53312)))
    }

    function jw() {
      return NT.e(270).then((() => NT(53316)))
    }
    async function Pw() {
      return await async function() {
        if ((0, Fw.d)()) {
          if ((0, YT.e)()) try {
            await (0, Fw.p)("wasm loads ahead");
            const TT = await (0, Mw.importClientLoad)();
            uw = !0, await Promise.race([TT.startLoadAheadOfJoin(fw()), kw()]), await (0, Fw.p)("wasm previews");
            const {
              pagePreviews: wT
            } = await Promise.all([NT.e(196), NT.e(104), NT.e(119), NT.e(266), NT.e(285), NT.e(178), NT.e(125), NT.e(264), NT.e(263), NT.e(107), NT.e(56), NT.e(177), NT.e(288), NT.e(82)]).then((() => NT(53329)));
            wT().prefetch((0, Fw.d)() ? Fw.p : void 0)
          } catch (TT) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", TT)
          }
          await kw()
        }
      }(), (0, Mw.loadWasmPreviews)()
    }
    Bw || (Bw = !0, document.addEventListener("keydown", (TT => {
      ! function(TT, wT) {
        var NT, dT, yT;
        if (!rT.b.get("isKeydownEnabled") || TT.repeat || (0, Vw.c)(TT)) return;
        if ("Escape" !== TT.key && (0, Vw.d)(TT.target)) return;
        const xT = TT.code;
        "Escape" === TT.key ? (0, hw.m)(TT) : null !== (NT = mw.z.OpenSettings) && void 0 !== NT && NT.includes(xT) ? (0, hw.R)(TT, Gw.i.SETTINGS) : null !== (dT = mw.z.OpenCharacterCustomization) && void 0 !== dT && dT.includes(xT) ? (0, ow.b)() || (0, hw.R)(TT, Gw.i.CUSTOMISATION, wT()) : null !== (yT = mw.z.ShowDebugOverlay) && void 0 !== yT && yT.includes(xT) && rT.b.set({
          showDebugOverlay: !rT.b.get("showDebugOverlay")
        })
      }(TT, Ww)
    }))), (0, YT.e)() ? (0, Dw.d)((() => {
      (0, oT.e)(lw)
    })) : Uw("save_data");
    const qw = rT.b.get("router");
    null === qw ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function TT(wT) {
        if ((0, gw.d)(wT.state.location.pathname)) return Lw(), void(0, Mw.loadWasmPlay)().catch((() => {}));
        const NT = wT.subscribe((dT => {
          (0, gw.d)(dT.location.pathname) && (NT(), Lw(), (0, bw.h)().then((() => {
            TT(wT)
          })))
        }))
      }(qw),
      function() {
        const {
          canUseShaderPacks: TT
        } = BT.featureFlags.settings;
        var wT, dT;
        (0, hT.k)(TT) && !(0, hT.j)(TT) && (wT = FT.i.getItem(ST), dT = Date.now(), "number" !== typeof wT || dT < wT || dT - wT >= AT) && (0, oT.e)((() => {
          (async function() {
            if ("landingPage" !== rT.b.get("gameState")) return;
            const TT = await (0, RT.g)();
            if (void 0 === (null === TT || void 0 === TT ? void 0 : TT.listing)) return;
            FT.i.setItem(ST, Date.now());
            const {
              followListingUpdates: wT
            } = await Promise.all([NT.e(104), NT.e(174), NT.e(175), NT.e(172)]).then((() => NT(53321)));
            await wT(TT, TT.listing) || FT.i.removeItem(ST)
          })().catch((TT => {
            console.error("Failed to check the shader pack listing for an update", TT)
          }))
        }))
      }(), mT.shaderPackPage.prefetchHint() && (0, YT.e)() && (0, oT.e)((() => {
        (0, xT.e)() || (0, VT.d)() || (0, WT.shaderPackPresetTestUndecided)() || (0, WT.shaderPackPresetTestLeftHere)() || (0, GT.b)() || ((0, hT.e)(!0), mT.shaderPackPage.loadAhead().finally((() => {
          (0, hT.e)(!1)
        })))
      }));
    const zw = function(TT) {
      const wT = function(TT) {
        return async function(wT, NT, rT, xT, YT, GT, oT) {
          let {
            retrying: VT,
            state: hT
          } = wT;
          const mT = VT ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let WT, BT = performance.now();
          GT.addEventListener("abort", (() => {
            (0, zT.d)()
          }), {
            once: !0
          });
          const {
            serverWait: FT
          } = hT, RT = function() {
            let TT = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return rw(NT, rT, YT, GT, TT, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, DT.s)(xT)) {
            if (GT.aborted) return ww();
            const TT = NT instanceof MT.g || VT ? null : (0, sT.m)((0, sT.e)(NT, rT));
            let wT = await (null !== TT && void 0 !== TT ? TT : RT(!1, VT)),
              dT = null === TT ? wT : null;
            if (null !== TT && performance.now() - wT.at > yw && !GT.aborted) {
              const TT = await RT(!0);
              dT = TT, TT.result.isError() && !wT.result.isError() || (wT = TT)
            }
            const yT = await (0, pT.q)(wT, (TT => RT(!1, !1, !0, TT)), FT);
            if (null === yT) return ww();
            yT !== wT && (dT = yT), null !== dT && (null === mT || void 0 === mT || mT.markAnswer("own", dT)), wT = yT;
            const xT = wT.result;
            if (BT = wT.at, GT.aborted || eT.i.matchmakingEnded(xT.isError() ? null : wT.at), xT.isError()) {
              const TT = xT.asError();
              return console.log("Join room did not succeed, reason:", TT.message), TT.forward()
            }
            WT = xT.getValue(), jT.g.afterMatchmade(WT.endpoint)
          } else {
            eT.i.skipPlayWait(), Nw(NT, rT, YT, GT, (0, zT.d)());
            const TT = xw(xT.replace("https://", "").replace("http://", ""));
            if (TT.isError()) return TT.asError().forward();
            WT = {
              endpoint: TT.getValue(),
              gameNameWithVariation: rT,
              lobbyName: NT instanceof MT.g ? NT.getLobbyName() : NT
            }
          }
          if (GT.aborted) return ww();
          console.log(`Connecting to ${WT.gameNameWithVariation} in lobby ${WT.lobbyName} on game server ${WT.endpoint}`), XT.h.Xh("matchmakeAndPlayStepCompleted", {
            step: yT.r.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, lT.i)((0, DT.s)(xT) ? mT : null), hT.loadStartMarked || (gT.c.markGameLoadStart((0, PT.f)()), hT.loadStartMarked = !0), (0, ET.t)({
            websocketUrl: WT.endpoint,
            gameNameWithVariation: WT.gameNameWithVariation,
            lobbyName: WT.lobbyName
          }), XT.h.Xh("loadingScreenState", "loadingPage:loadingGame");
          const ST = async () => {
            const TT = await async function(TT, wT, NT) {
              const dT = await (0, pT.q)(await TT(!1, !1), (wT => TT(!0, wT)), NT);
              if (null === dT) return ww();
              const yT = dT.result;
              if (!yT.isError() && !wT.aborted) {
                const {
                  endpoint: TT,
                  gameNameWithVariation: wT,
                  lobbyName: NT
                } = yT.getValue();
                (0, ET.t)({
                  websocketUrl: TT,
                  gameNameWithVariation: wT,
                  lobbyName: NT
                })
              }
              return yT
            }(((TT, wT) => RT(!1, !0, TT, wT)), GT, FT);
            return TT.isError() || (WT = TT.getValue(), BT = performance.now()), TT
          }, AT = !(0, DT.s)(xT), fT = wT => TT({
            place: WT,
            userContext: YT,
            direct: AT,
            matchedAt: BT,
            rematch: ST
          }, wT), kT = () => (0, uT.h)(new URL(WT.endpoint).hostname), bT = kT() ? performance.now() : null, iT = AT ? {
            result: await fT(GT),
            blockedAt: null,
            failureChecked: !1
          } : await async function(TT, wT, NT) {
            const dT = new UT.b(NT),
              yT = new AbortController;
            let rT = null,
              xT = !1,
              YT = null;
            const GT = jT.g.checkStalledJoin(TT, yT.signal, (() => xT)).then((TT => {
              YT = TT, "blocked" === TT && (rT = performance.now(), dT.controller.abort())
            }));
            try {
              const TT = await wT(dT.signal);
              return xT = TT.isError() && void 0 !== TT.asError().debugResult.gameServerUnreachable, yT.abort(), xT && await GT, {
                result: TT,
                blockedAt: rT,
                failureChecked: "reported" === YT
              }
            } finally {
              yT.abort(), dT.unfollow()
            }
          }(WT.endpoint, fT, GT);
          let cT = null !== bT && void 0 !== bT ? bT : iT.blockedAt,
            KT = iT.result;
          const aT = () => null === cT ? null : performance.now() - cT,
            nT = KT.isError() && !0 === KT.asError().debugResult.rematch,
            vT = nT && !VT;
          let JT = null;
          if (!KT.isError() || AT || GT.aborted || nT || null !== iT.blockedAt || iT.failureChecked || (JT = await jT.g.afterJoinFailed(WT.endpoint, KT.asError().debugResult, aT())), KT.isError() && !AT && ("reroute" === JT || !GT.aborted && (vT || null !== iT.blockedAt))) {
            if (nT || (cT ??= performance.now(), XT.h.Xh("gameServerRouteSwitched")), GT.aborted) return Tw(cT), ww();
            console.log("Matchmaking again"), hT.matchmadeAgain = !0;
            const TT = await ST();
            if (TT.isError()) return TT.asError().forward();
            if (GT.aborted) return Tw(cT), ww();
            KT = await fT(GT), JT = null, !KT.isError() || GT.aborted || nT && !kT() || (JT = await jT.g.afterJoinFailed(WT.endpoint, KT.asError().debugResult, aT()))
          }
          if (KT.isError() && "retry" === JT && !GT.aborted && jT.g.takeAutoRetry()) {
            if (!await jT.g.waitToRetry(GT)) return ww();
            console.log("Joining through Cloudflare again"), hT.matchmadeAgain = !0;
            const TT = await ST();
            if (GT.aborted) return ww();
            if (TT.isError()) return jT.g.afterAutoRetryFailed(null), KT.asError().forward();
            if (KT = await fT(GT), KT.isError() && !GT.aborted) {
              const TT = KT.asError().debugResult;
              await jT.g.afterJoinFailed(WT.endpoint, TT, null), jT.g.afterAutoRetryFailed(TT)
            } else if (!KT.isError()) {
              var OT;
              jT.g.afterAutoRetryJoined(null !== (OT = aT()) && void 0 !== OT ? OT : 0)
            }
          }
          return KT.isError() ? (!0 === KT.asError().debugResult.Vd && GT.aborted && Tw(cT), KT.asError().forward()) : (jT.g.afterJoined(WT.endpoint), XT.h.Xh("joinedGame", {
            gameNameWithVariation: WT.gameNameWithVariation,
            lobbyName: WT.lobbyName
          }), (0, LT.Z)(), (0, qT.i)(), dT.c.value({
            gameNameWithVariation: WT.gameNameWithVariation,
            lobbyName: WT.lobbyName
          }))
        }
      }(TT);
      return function() {
        for (var TT = arguments.length, NT = new Array(TT), dT = 0; dT < TT; dT++) NT[dT] = arguments[dT];
        const [yT, , rT, , xT, YT] = NT, GT = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new pT.d(xT, (TT => {
            XT.h.Xh("waitingForServer", TT)
          }))
        };
        return HT((TT => wT({
          retrying: TT,
          state: GT
        }, ...NT)), {
          direct: !(0, DT.s)(rT),
          quickPlay: (0, DT.s)(yT),
          updateRejoin: YT,
          review: (0, ET.n)(),
          matchmadeAgain: () => GT.matchmadeAgain
        }, xT)
      }
    }((async function(TT, wT) {
      let {
        place: NT,
        userContext: rT,
        direct: xT,
        matchedAt: YT,
        rematch: GT
      } = TT;
      const oT = xT ? 1 / 0 : YT;
      let VT;
      try {
        VT = await (0, Mw.loadWasmPlay)()
      } catch (hT) {
        return console.error("The wasm client did not load:", hT), (0, ET.t)({
          websocketUrl: null
        }), dT.c.errorWithCode(String(hT), yT.r.CONNECT_TO_GAME_SERVER, {
          error: hT,
          severity: wT.aborted ? "low" : "medium",
          Vd: wT.aborted
        })
      }
      return VT.playWasmGame({
        userContext: rT,
        place: NT,
        matchedAt: oT,
        rematch: GT
      }, wT)
    }));

    function sw() {
      return (0, Mw.loadWasmPlay)().catch((() => {})), zw(...arguments)
    }
  },
  8849: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => VT,
      g: () => WT
    });
    var dT = NT(8857),
      yT = NT(46),
      rT = NT(792),
      xT = NT(1444),
      YT = NT(2378),
      GT = NT(8851),
      oT = NT(2309);
    const VT = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      hT = "gameServerRoute";
    async function mT(TT) {
      if (!TT.ok) {
        const wT = await TT.text().catch((() => ""));
        return 403 === TT.status && wT === dT.e ? "ipv6Refused" : "other"
      }
      const wT = await TT.json().catch((() => null));
      return "object" === typeof wT && null !== wT && Number.isFinite(wT.version) ? "ours" : "other"
    }
    const WT = new class {
      constructor(TT) {
        this.deps = TT, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(TT) {
        return (0, dT.j)(TT) && this.holdsAlias() ? (0, dT.f)(TT) : TT
      }
      async afterJoinFailed(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const yT = new URL(TT).hostname;
        return (0, dT.h)(yT) ? await this.afterAliasJoinFailed(yT, wT, NT) : void 0 !== wT.gameServerUnreachable && this.checksJoinsTo(yT) && this.settle(await this.check(yT)) ? "reroute" : null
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
      async waitToRetry(TT) {
        const wT = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(wT, TT).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(TT) {
        this.deps.enabled && this.deps.Kh("game_server_route", "cf_retry_joined", TT)
      }
      afterAutoRetryFailed(TT) {
        if (!this.deps.enabled) return;
        if (null === TT) return void this.deps.Kh("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: wT
        } = TT;
        void 0 === wT ? this.deps.Kh("game_server_route", "cf_retry_failed:other", 0) : "refused" === wT.at ? this.deps.Kh("game_server_route", "cf_retry_failed:refused", wT.code) : this.deps.Kh("game_server_route", `cf_retry_failed:${wT.at}`, wT.code)
      }
      afterMatchmade(TT) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const wT = (0, dT.h)(new URL(TT).hostname);
        this.deps.Kh("game_server_route", wT ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(TT, wT, NT) {
        const dT = new URL(TT).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(dT) || !await this.deps.seatLegs.whenSlow(wT)) return null;
        const yT = this.deps.seatLegs.answered,
          rT = await this.check(dT);
        return NT() ? this.settle(rT) ? "blocked" : "reported" : "blocked" !== rT.outcome || wT.aborted || this.deps.seatLegs.answered !== yT ? null : (this.settle(rT), "blocked")
      }
      afterAliasJoinLeft(TT) {
        this.deps.enabled && this.deps.Kh("game_server_route", "cf_join_left", TT)
      }
      afterJoined(TT) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const wT = new URL(TT).hostname,
          NT = (0, dT.h)(wT);
        if (NT) this.deps.Kh("game_server_route", "cf_join", 0);
        else if (!(0, dT.j)(wT) || this.deps.random() >= .01) return;
        const yT = NT ? (0, dT.g)(wT) : wT;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(yT, "direct", "direct_failed"), await this.reportRtt((0, dT.f)(yT), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(TT, wT, NT) {
        var dT;
        let {
          gameServerUnreachable: yT,
          joinFailure: rT
        } = wT;
        return void 0 === rT ? null : "refused" === rT.at ? (this.deps.Kh("game_server_route", "cf_join_refused", rT.code), null) : (this.deps.Kh("game_server_route", `cf_join_failed:${rT.at}`, rT.code), null !== NT && this.deps.Kh("game_server_route", "cf_failed_since_route", NT), this.aliasFailedAt = this.deps.now(), void 0 === yT ? null : "cloudflare" === (null === (dT = this.stored()) || void 0 === dT ? void 0 : dT.route) && "ours" === (await this.probeHost(TT)).answer ? "cloudflare" === this.heldRoute() && VT.has(rT.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(TT) {
        return (0, dT.j)(TT) && "direct" !== this.heldRoute()
      }
      settle(TT) {
        let {
          outcome: wT,
          cfMs: NT
        } = TT;
        return this.deps.Kh("game_server_route", wT, NT), "blocked" === wT && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(TT) {
        const wT = this.probeHost((0, dT.f)(TT));
        if ("none" !== (await this.probeHost(TT)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: NT,
          ms: yT
        } = await wT;
        return "ours" !== NT && "ipv6Refused" !== NT ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(TT)).answer ? {
          outcome: "direct_reachable",
          cfMs: yT
        } : {
          outcome: "ipv6Refused" === NT ? "blocked_ipv6" : "blocked",
          cfMs: yT
        }
      }
      async reportRtt(TT, wT, NT) {
        const dT = "ours" === (await this.probeHost(TT)).answer ? await this.probeHost(TT) : null;
        "ours" === (null === dT || void 0 === dT ? void 0 : dT.answer) ? this.deps.Kh("game_server_rtt", wT, dT.ms): this.deps.Kh("game_server_rtt", NT, 0)
      }
      probeHost(TT) {
        return this.deps.probe(`https://${TT}/version`, 8e3)
      }
      stored() {
        return function(TT) {
          if ("object" !== typeof TT || null === TT) return null;
          const {
            route: wT,
            until: NT
          } = TT;
          return "cloudflare" !== wT && "direct" !== wT || "number" !== typeof NT ? null : {
            route: wT,
            until: NT
          }
        }(this.deps.storage.getItem(hT))
      }
      heldRoute() {
        const TT = this.stored();
        return null !== TT && TT.until > this.deps.now() ? TT.route : null
      }
      store(TT) {
        this.deps.storage.setItem(hT, TT)
      }
    }({
      storage: yT.i,
      probe: async function(TT, wT) {
        const NT = performance.now(),
          dT = await (0, xT.l)(TT, {
            cache: "no-store"
          }, wT, (async TT => {
            const wT = Math.round(performance.now() - NT);
            return {
              answer: await mT(TT),
              ms: wT
            }
          }));
        return null !== dT && void 0 !== dT ? dT : {
          answer: "none",
          ms: 0
        }
      },
      Kh: oT.G,
      enabled: !(0, rT.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: TT => new Promise((wT => {
        setTimeout(wT, TT)
      })),
      sleep: YT.e,
      seatLegs: GT.h
    })
  },
  40218: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => mT,
      g: () => VT,
      k: () => WT,
      l: () => hT
    });
    var dT = NT(433),
      yT = NT(1111),
      rT = NT(1211),
      xT = NT(46);
    const YT = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      GT = "playSessionGameNameWithVariation",
      oT = "wasMatchmakePlayer";

    function VT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
      (0, rT.j)(TT, YT)
    }

    function hT() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).setItem(oT, !0)
    }

    function mT() {
      let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k;
      return (0, rT.d)(TT, YT)
    }

    function WT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xT.k;
      const NT = (0, rT.d)(wT, YT),
        VT = function(TT) {
          const wT = TT.getItem(GT);
          return "string" !== typeof wT ? null : wT
        }(wT),
        hT = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).getItem(oT)
        }(wT);
      let mT;
      return mT = null !== NT && null !== VT && (0, rT.f)(wT, YT) && function(TT, wT, NT) {
          const yT = (0, dT._b)(TT),
            rT = (0, dT._b)(wT),
            xT = (0, dT.Ub)(TT),
            YT = (0, dT.Ub)(wT);
          return !(yT !== rT || !NT) || yT === rT && xT === YT
        }(VT, TT, hT) ? NT : (0, yT.e)(), (0, rT.k)(wT, YT, mT), wT.setItem(GT, TT),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xT.k).removeItem(oT)
        }(wT), mT
    }
  },
  40212: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => XT,
      g: () => UT
    });
    var dT = NT(741),
      yT = NT(147),
      rT = NT(1005),
      xT = NT(732),
      YT = NT(3762),
      GT = NT(433),
      oT = NT(750),
      VT = NT(2341),
      hT = NT(1566),
      mT = NT(6478),
      WT = NT(120),
      BT = NT(792),
      FT = NT(2230),
      RT = NT(768),
      ST = NT(40218),
      AT = NT(46),
      DT = NT(1205),
      MT = NT(2042),
      uT = NT(1011),
      fT = NT(39792),
      kT = NT(1706);

    function XT() {
      var TT, wT;
      return [...null !== (TT = navigator.languages) && void 0 !== TT ? TT : [null !== (wT = navigator.language) && void 0 !== wT ? wT : "none"], "en-gb"]
    }

    function UT(TT, wT, NT, UT, lT) {
      const bT = (0, dT.l)(wT) ? (0, dT.s)(wT) : null,
        gT = TT.isLoggedIn() && void 0 !== (0, yT.b)(rT.m, BT.siteUsed) ? (0, uT.c)() : null,
        {
          review: eT
        } = (0, kT.e)(),
        LT = {
          cookies: (0, FT.getAllCookiesForGameNameWithVariation)(wT),
          isMobile: (0, WT.isMobile)(),
          isUsingCustomGameTexturePack: null !== bT && lT(bT),
          generalCookies: {
            joinDiscord: !!AT.i.getItem("DiscordPressed"),
            newGo: mT.e,
            ...(0, MT.i)(TT.getMetricsCookies()),
            trafficCode: UT,
            compliance: WT.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, WT.getBrowserName)(),
            version: (0, WT.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, WT.getPlatformType)(),
            deviceType: (0, RT.d)()
          },
          isLoggedIn: TT.isLoggedIn(),
          lobbyName: NT,
          languages: XT(),
          version: xT.c,
          siteUsed: BT.siteUsed,
          subsiteUsed: BT.subsiteUsed,
          playSessionId: (0, ST.k)(wT),
          visitSessionId: (0, DT.getVisitSessionId)(),
          clientReason: VT.r.reason,
          budgetBasis: (0, fT.l)(),
          utcOffsetMinutes: (0, YT.d)(),
          ...null !== hT.l && {
            diagClaim: hT.l.claimId
          },
          ...null !== gT && {
            webGpuLoss: gT
          },
          ...null !== eT && {
            review: eT
          }
        };
      return null !== bT && (0, GT.Fc)(bT) ? (LT.lobbyName = (0, dT.j)(bT, (0, dT.r)(wT), NT), {
        roomName: `classic_${oT.f}`,
        joinOptions: LT
      }) : {
        roomName: wT,
        joinOptions: LT
      }
    }
  },
  40244: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => yT
    });
    var dT = NT(1561);

    function yT(TT) {
      const wT = Math.round(performance.now());
      if ("finish" === TT.step) {
        const {
          tookMs: NT,
          ...yT
        } = TT;
        (0, dT.logClientMeasurement)("wasm_load_ahead", {
          ms: wT,
          took: Math.round(NT)
        }, yT)
      } else(0, dT.logClientMeasurement)("wasm_load_ahead", {
        ms: wT
      }, TT)
    }
  },
  8857: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => GT,
      f: () => yT,
      g: () => rT,
      h: () => xT,
      j: () => YT
    });
    const dT = "cf-";

    function yT(TT) {
      return `${dT}${TT}`
    }

    function rT(TT) {
      return TT.slice(dT.length)
    }

    function xT(TT) {
      return TT.startsWith(yT("game-server-"))
    }

    function YT(TT) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(TT)
    }
    const GT = "ipv6_unsupported"
  },
  40231: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => yT
    });
    var dT = NT(143);

    function yT(TT) {
      var wT, NT;
      return null !== (wT = null === (NT = (0, dT.k)(TT)) || void 0 === NT ? void 0 : NT.defaultListedVariation) && void 0 !== wT ? wT : TT
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);