export const id = 171;
export const ids = [171];
export const modules = {
  10243: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      f: () => Tk
    });
    var rk = jk(117);
    const Yk = "AW-16469618203",
      Qk = !(0, rk.isMobileApp)();

    function wk() {
      Qk && window.gtag("config", Yk)
    }

    function Tk() {
      Qk && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Yk}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42003: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Qk,
      d: () => wk,
      g: () => Tk
    });
    let rk = !1;
    const Yk = [];

    function Qk() {
      return rk
    }

    function wk(kk) {
      if (rk === kk) return !1;
      rk = kk;
      for (const Rk of Yk) Rk();
      return !0
    }

    function Tk(kk) {
      Yk.push(kk)
    }
  },
  41979: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Tk,
      e: () => wk,
      f: () => ck
    });
    var rk = jk(41987);
    let Yk = 0;
    const Qk = new Set;

    function wk(kk) {
      Yk++;
      const Rk = (0, rk.f)(),
        jk = () => {
          if (Rk(), Yk--, 0 === Yk)
            for (const kk of [...Qk]) kk()
        };
      return kk.then(jk, jk), kk
    }

    function Tk() {
      return Yk > 0
    }

    function ck(kk) {
      return new Promise((Rk => {
        let jk = !1;
        const rk = () => {
            jk || (jk = !0, clearTimeout(wk), Qk.delete(rk), setTimeout(Rk, 0))
          },
          wk = setTimeout(rk, kk);
        0 !== Yk ? Qk.add(rk) : rk()
      }))
    }
  },
  38665: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Qk
    });
    const rk = 2;

    function Yk(kk) {
      var Rk;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (Rk = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== Rk ? Rk : "")
    }

    function Qk() {
      return Yk(navigator.connection)
    }

    function wk(kk) {
      return function(kk, Rk, jk) {
        return void 0 !== kk && Yk(kk) && "cellular" !== kk.type && (jk || void 0 !== Rk && Rk > 0 && Rk <= rk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  41966: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      loadCharacterCustomisationUI: () => xR,
      loadCharacterPreview: () => JR,
      loadGameAheadOfCode: () => XR,
      matchmakeAndPlay: () => iR,
      matchmakeForAhead: () => TR,
      setUpGame: () => NR
    });
    var rk = jk(1576),
      Yk = jk(761),
      Qk = jk(21),
      wk = jk(7286),
      Tk = jk(38665),
      ck = jk(1026),
      yk = jk(2186),
      Uk = jk(5746),
      Ak = jk(5769),
      Ck = jk(5713),
      Ek = jk(5784),
      Gk = jk(5802);
    var Lk = jk(117),
      Dk = jk(39),
      bk = jk(5775);
    const Bk = "shaderPackListingCheckedAt",
      Ik = 36e5;
    var dk = jk(776),
      lk = jk(454),
      Sk = jk(9565),
      qk = jk(446),
      nk = jk(41995),
      Kk = jk(29),
      ak = jk(1556),
      pk = jk(2445),
      zk = jk(2271),
      Fk = jk(2493),
      Hk = jk(6056),
      Zk = jk(1787),
      tk = jk(1802),
      Xk = jk(2015),
      xk = jk(1543),
      Jk = jk(41971),
      Nk = jk(9554),
      vk = jk(2357),
      fk = jk(10243),
      ik = jk(6515),
      Vk = jk(12935),
      sk = jk(41979),
      uk = jk(12940),
      Pk = jk(933),
      mk = jk(1018),
      hk = jk(12932),
      gk = jk(1760),
      ek = jk(2412);
    const Wk = {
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
      Ok = new Set([...Nk.d, "seat_timeout"]);

    function Mk(kk, Rk) {
      if (!kk.isError() || Rk.direct || Rk.review) return null;
      const {
        code: jk,
        debugResult: rk
      } = kk.asError(), {
        ij: Qk,
        gameRefused: wk,
        rematch: Tk,
        gameServerUnreachable: ck,
        joinFailure: yk,
        error: Uk
      } = rk;
      return !0 === Qk || !0 === wk || !0 === Tk ? null : jk === Yk.k.REQUEST_TO_MATCHMAKING ? (0, ek.f)(Uk) && !Rk.updateRejoin && !0 !== rk.serverWaitEnded ? "matchmake" : null : jk !== Yk.k.CONNECT_TO_GAME_SERVER || void 0 === yk ? null : "refused" === yk.at ? yk.code === Pk.c.lobbyIsFull.code && Rk.quickPlay ? "place_gone" : null : void 0 !== ck && Ok.has(yk.at) ? "timedOut" === ck ? "timeout" : "network" : null
    }
    const kR = {
      readFlag: () => (0, gk.m)(mk.d, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Nk.g,
      reportFailure: hk.g,
      reportOutcome: pk.u,
      now: () => performance.now()
    };
    async function RR(kk, Rk, jk) {
      var rk;
      let Yk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kR;
      const Qk = await kk(!1),
        wk = Mk(Qk, Rk);
      if (null === wk || !0 === (null === (rk = Rk.matchmadeAgain) || void 0 === rk ? void 0 : rk.call(Rk))) return Qk;
      Yk.reportFailure(Qk);
      const Tk = Yk.now();
      if (!await async function(kk, Rk, jk, rk) {
          const {
            route: Yk
          } = jk;
          if (Rk.aborted || jk.pageHidden() || Yk.holdsAlias() || Yk.aliasFailurePending() || !Yk.hasAutoRetry()) return !1;
          let Qk = await jk.readFlag();
          if (!1 === Qk || Rk.aborted) return !1;
          if (!await Yk.waitToRetry(Rk) || jk.pageHidden()) return !1;
          if (null === Qk) {
            if (Qk = await jk.readFlag(), Rk.aborted) return !1;
            null === Qk && jk.reportOutcome(Wk[kk].unreadable, jk.now() - rk)
          }
          return !0 === Qk && !jk.pageHidden() && Yk.takeAutoRetry()
        }(wk, jk, Yk, Tk)) return Qk;
      console.log(`Joining again after a ${wk} failure`);
      const ck = await kk(!0);
      return jk.aborted ? ck.isError() ? Qk : ck : ck.isError() && !(0, hk.e)(ck.asError().debugResult) ? ck : (Yk.reportOutcome(ck.isError() ? Wk[wk].failed : Wk[wk].ok, Yk.now() - Tk), ck.isError() && function(kk, Rk) {
        return null !== Mk(kk, {
          ...Rk,
          updateRejoin: !1
        }) || !0 === kk.asError().debugResult.rematch
      }(ck, Rk) ? Qk : ck)
    }

    function jR(kk) {
      null !== kk && Nk.g.afterAliasJoinLeft(performance.now() - kk)
    }

    function rR() {
      return rk.b.errorWithCode("Left the game while it loaded", Yk.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ij: !0
      })
    }

    function YR(kk, Rk, jk, rk, Yk) {
      const Qk = QR(kk);
      !(0, dk.B)(Qk) && (0, ik.h)() && Xk.d.getLobbyKnownPlayers(jk, Rk, Qk).then((kk => {
        !0 !== (null === rk || void 0 === rk ? void 0 : rk.aborted) && (0, ik.k)(kk.knownPlayers, Yk)
      })).catch((kk => {
        console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === rk || void 0 === rk ? void 0 : rk.aborted) && (0, ik.k)([], Yk)
      }))
    }

    function QR(kk) {
      return kk instanceof lk.f ? kk.getLobbyName() : kk
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const wR = 1e4;

    function TR(kk, Rk, jk, Qk) {
      let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Tk = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : wk,
        ck = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        yk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, zk.e)();
      const Uk = performance.now();
      return (0, sk.e)(async function(kk, Rk, jk, Qk) {
        let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Tk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ck = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          yk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, dk.B)(kk) && !(kk instanceof lk.f) && kk.length > qk.K) return console.error("Invalid lobby ID:", kk), rk.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Yk.k.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Uk = (0, ik.c)(wk);
        const Ak = () => {
          (0, ik.f)(Uk) && (0, ik.c)(Tk)
        };
        ck && YR(kk, Rk, jk, Qk, Uk);
        return await Xk.d.matchmakePlayer(jk, kk, Rk, (0, Jk.b)(), yk, (0, tk.n)()).then((Yk => {
          if (!1 === Yk.succeeded) return Ak(), (0, uk.d)(Yk.failReason, Yk.retryAfterMs);
          const {
            gameServerHost: wk,
            lobbyName: Tk,
            gameNameWithVariation: yk
          } = Yk, Ck = QR(kk);
          if (void 0 !== Yk.knownPlayers || (0, dk.B)(Ck)) {
            var Ek;
            (0, ik.k)(null !== (Ek = Yk.knownPlayers) && void 0 !== Ek ? Ek : [], Uk)
          } else {
            ((0, qk.tb)(Ck) !== (0, qk.tb)(Tk) || !(0, qk.y)(Tk) && (0, nk.c)(yk) !== (0, nk.c)(Rk)) && !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, ik.f)(Uk) ? (Uk = (0, ik.c)(), YR(Tk, yk, jk, Qk, Uk)) : !ck && !0 !== (null === Qk || void 0 === Qk ? void 0 : Qk.aborted) && (0, ik.f)(Uk) && YR(kk, Rk, jk, Qk, Uk)
          }
          const Gk = cR(Nk.g.hostFor(wk));
          return Gk.isError() ? (Ak(), Gk.asError().forward()) : rk.b.value({
            endpoint: Gk.getValue(),
            gameNameWithVariation: yk,
            lobbyName: Tk
          })
        })).catch((kk => (console.error("Bad response from the matchmaking server:", kk), Ak(), (0, uk.e)(kk))))
      }(kk, Rk, jk, Qk, Tk, wk, ck, yk).then((kk => ({
        result: kk,
        at: performance.now(),
        askedAt: Uk
      }))))
    }

    function cR(kk) {
      const Rk = xk.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(kk);
      return Rk.isError() ? rk.b.errorWithCode(Rk.asError().message, Yk.k.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : rk.b.value(Rk.getValue())
    }
    window.leaveGame = () => {
      (0, tk.p)("/")
    };
    var yR = jk(2633),
      UR = jk(460),
      AR = jk(42003),
      CR = jk(2378),
      ER = jk(2194),
      GR = jk(2584);

    function LR() {
      return !1 !== yR.c.get("canCustomiseChar")
    }
    let DR = !1;
    var bR = jk(7294),
      BR = jk(1583),
      IR = jk(961),
      dR = jk(42009),
      lR = jk(1711),
      SR = jk(12925);
    let qR = !1;

    function nR() {
      return {
        joinStarted: wk.c,
        language: BR.i.get().getCurrentLanguageCode()
      }
    }

    function KR() {
      return new Promise((kk => {
        (0, bR.u)(kk)
      }))
    }

    function aR() {
      (0, wk.c)() || (0, SR.loadWasmPlayAhead)().catch((kk => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", kk)
      }))
    }

    function pR(kk) {
      qR || (0, dR.d)({
        step: "skip",
        reason: kk
      })
    }

    function zR() {
      (0, wk.c)() ? pR("join_first"): (0, SR.importClientLoad)().then((async kk => {
        if ((0, wk.c)()) return void pR("join_first");
        qR = !0, (0, lR.o)("prefetch");
        const Rk = kk.startLoadAheadOfJoin(nR());
        (0, IR.d)((() => {
          (0, wk.c)() || kk.probeWebgl2AheadOfJoin()
        })), await Rk, (0, IR.d)(aR)
      }), (kk => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", kk), pR("chunk_failed")
      }))
    }
    var FR = jk(2177),
      HR = jk(1269),
      ZR = jk(1463);

    function oR() {
      ZR.userContextManager.getCurrentUserContext().then((kk => {
        kk.markTrafficCodeWanted()
      }), (() => {}))
    }
    let tR = null;

    function XR(kk, Rk) {
      (tR ??= (0, gk.m)(mk.u).then((kk => !0 === kk), (() => !1)), tR).then((async jk => {
        if (!jk || !Rk()) return;
        const rk = await (0, SR.loadWasmPlay)();
        Rk() && rk.loadGameAheadOfCode(kk, Rk)
      })).catch((() => {}))
    }

    function xR() {
      return Promise.all([jk.e(270), jk.e(298)]).then((() => jk(55234)))
    }

    function JR() {
      return jk.e(270).then((() => jk(55243)))
    }
    async function NR() {
      return await async function() {
        if ((0, bR.e)()) {
          if ((0, Tk.g)()) try {
            await (0, bR.q)("wasm loads ahead");
            const kk = await (0, SR.importClientLoad)();
            qR = !0, (0, lR.o)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(nR()), KR()]), await (0, bR.q)("wasm previews");
            const {
              pagePreviews: Rk
            } = await Promise.all([jk.e(219), jk.e(110), jk.e(125), jk.e(296), jk.e(315), jk.e(200), jk.e(295), jk.e(132), jk.e(294), jk.e(116), jk.e(61), jk.e(199), jk.e(354), jk.e(353), jk.e(87)]).then((() => jk(55253)));
            Rk().prefetch((0, bR.e)() ? bR.q : void 0)
          } catch (kk) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", kk)
          }
          await KR()
        }
      }(), (0, SR.loadWasmPreviews)()
    }
    DR || (DR = !0, document.addEventListener("keydown", (kk => {
      ! function(kk, Rk) {
        var jk, rk, Yk;
        if (!Qk.c.get("isKeydownEnabled") || kk.repeat || (0, CR.b)(kk)) return;
        if ("Escape" !== kk.key && (0, CR.f)(kk.target)) return;
        const wk = kk.code;
        "Escape" === kk.key ? (0, ER.l)(kk) : null !== (jk = GR.x.OpenSettings) && void 0 !== jk && jk.includes(wk) ? (0, ER.W)(kk) : null !== (rk = GR.x.OpenCharacterCustomization) && void 0 !== rk && rk.includes(wk) ? (0, AR.b)() || (0, ER._)(kk, UR.r.CUSTOMISATION, Rk()) : null !== (Yk = GR.x.ShowDebugOverlay) && void 0 !== Yk && Yk.includes(wk) && Qk.c.set({
          showDebugOverlay: !Qk.c.get("showDebugOverlay")
        })
      }(kk, LR)
    }))), (0, Tk.g)() ? (0, lR.g)((() => {
      (0, yk.f)(zR)
    })) : pR("save_data");
    const vR = Qk.c.get("router");
    null === vR ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function kk(Rk) {
        if ((0, HR.c)(Rk.state.location.pathname)) return oR(), void(0, SR.loadWasmPlay)().catch((() => {}));
        const jk = Rk.subscribe((rk => {
          (0, HR.c)(rk.location.pathname) && (jk(), oR(), (0, FR.i)().then((() => {
            kk(Rk)
          })))
        }))
      }(vR),
      function() {
        const {
          canUseShaderPacks: kk
        } = Lk.featureFlags.settings;
        var Rk, rk;
        (0, Ak.k)(kk) && !(0, Ak.h)(kk) && (Rk = Dk.k.getItem(Bk), rk = Date.now(), "number" !== typeof Rk || rk < Rk || rk - Rk >= Ik) && (0, yk.f)((() => {
          (async function() {
            if ("landingPage" !== Qk.c.get("gameState")) return;
            const kk = await (0, bk.h)();
            if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.listing)) return;
            Dk.k.setItem(Bk, Date.now());
            const {
              followListingUpdates: Rk
            } = await Promise.all([jk.e(110), jk.e(196), jk.e(197), jk.e(144)]).then((() => jk(55246)));
            await Rk(kk, kk.listing) || Dk.k.removeItem(Bk)
          })().catch((kk => {
            console.error("Failed to check the shader pack listing for an update", kk)
          }))
        }))
      }(), Ck.shaderPackPage.prefetchHint() && (0, Tk.g)() && (0, yk.f)((() => {
        (0, wk.c)() || (0, Uk.c)() || (0, Ek.shaderPackPresetTestUndecided)() || (0, Gk.shaderPackPresetV2Undecided)() || (0, Ek.shaderPackPresetTestLeftHere)() || (0, ck.d)() || ((0, Ak.c)(!0), Ck.shaderPackPage.loadAhead().finally((() => {
          (0, Ak.c)(!1)
        })))
      }));
    const fR = function(kk) {
      const Rk = function(kk) {
        return async function(Rk, jk, Qk, wk, Tk, ck, yk) {
          let {
            retrying: Uk,
            state: Ak
          } = Rk;
          const Ck = Uk ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Ek, Gk = performance.now();
          ck.addEventListener("abort", (() => {
            (0, ik.c)()
          }), {
            once: !0
          });
          const {
            serverWait: Lk
          } = Ak, Dk = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return TR(jk, Qk, Tk, ck, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, dk.B)(wk)) {
            if (ck.aborted) return rR();
            const kk = jk instanceof lk.f || Uk ? null : (0, Vk.s)((0, Vk.i)(jk, Qk));
            let Rk = await (null !== kk && void 0 !== kk ? kk : Dk(!1, Uk)),
              rk = null === kk ? Rk : null;
            if (null !== kk && performance.now() - Rk.at > wR && !ck.aborted) {
              const kk = await Dk(!0);
              rk = kk, kk.result.isError() && !Rk.result.isError() || (Rk = kk)
            }
            const Yk = await (0, uk.l)(Rk, (kk => Dk(!1, !1, !0, kk)), Lk);
            if (null === Yk) return rR();
            Yk !== Rk && (rk = Yk), null !== rk && (null === Ck || void 0 === Ck || Ck.markAnswer("own", rk)), Rk = Yk;
            const wk = Rk.result;
            if (Gk = Rk.at, ck.aborted || Hk.f.matchmakingEnded(wk.isError() ? null : Rk.at), wk.isError()) {
              const kk = wk.asError();
              return console.log("Join room did not succeed, reason:", kk.message), kk.forward()
            }
            Ek = wk.getValue(), Nk.g.afterMatchmade(Ek.endpoint)
          } else {
            Hk.f.skipPlayWait(), YR(jk, Qk, Tk, ck, (0, ik.c)());
            const kk = cR(wk.replace("https://", "").replace("http://", ""));
            if (kk.isError()) return kk.asError().forward();
            Ek = {
              endpoint: kk.getValue(),
              gameNameWithVariation: Qk,
              lobbyName: jk instanceof lk.f ? jk.getLobbyName() : jk
            }
          }
          if (ck.aborted) return rR();
          console.log(`Connecting to ${Ek.gameNameWithVariation} in lobby ${Ek.lobbyName} on game server ${Ek.endpoint}`), Kk.l.EA("matchmakeAndPlayStepCompleted", {
            step: Yk.k.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, pk.i)((0, dk.B)(wk) ? Ck : null), Ak.loadStartMarked || (Fk.e.markGameLoadStart((0, vk.i)()), Ak.loadStartMarked = !0), (0, tk.s)({
            websocketUrl: Ek.endpoint,
            gameNameWithVariation: Ek.gameNameWithVariation,
            lobbyName: Ek.lobbyName
          }), Kk.l.EA("loadingScreenState", "loadingPage:loadingGame");
          const bk = async () => {
            const kk = await async function(kk, Rk, jk) {
              const rk = await (0, uk.l)(await kk(!1, !1), (Rk => kk(!0, Rk)), jk);
              if (null === rk) return rR();
              const Yk = rk.result;
              if (!Yk.isError() && !Rk.aborted) {
                const {
                  endpoint: kk,
                  gameNameWithVariation: Rk,
                  lobbyName: jk
                } = Yk.getValue();
                (0, tk.s)({
                  websocketUrl: kk,
                  gameNameWithVariation: Rk,
                  lobbyName: jk
                })
              }
              return Yk
            }(((kk, Rk) => Dk(!1, !0, kk, Rk)), ck, Lk);
            return kk.isError() || (Ek = kk.getValue(), Gk = performance.now()), kk
          }, Bk = !(0, dk.B)(wk), Ik = Rk => kk({
            place: Ek,
            userContext: Tk,
            direct: Bk,
            matchedAt: Gk,
            rematch: bk
          }, Rk), qk = () => (0, Sk.n)(new URL(Ek.endpoint).hostname), nk = qk() ? performance.now() : null, zk = Bk ? {
            result: await Ik(ck),
            blockedAt: null,
            failureChecked: !1
          } : await async function(kk, Rk, jk) {
            const rk = new ak.e(jk),
              Yk = new AbortController;
            let Qk = null,
              wk = !1,
              Tk = null;
            const ck = Nk.g.checkStalledJoin(kk, Yk.signal, (() => wk)).then((kk => {
              Tk = kk, "blocked" === kk && (Qk = performance.now(), rk.controller.abort())
            }));
            try {
              const kk = await Rk(rk.signal);
              return wk = kk.isError() && void 0 !== kk.asError().debugResult.gameServerUnreachable, Yk.abort(), wk && await ck, {
                result: kk,
                blockedAt: Qk,
                failureChecked: "reported" === Tk
              }
            } finally {
              Yk.abort(), rk.unfollow()
            }
          }(Ek.endpoint, Ik, ck);
          let Xk = null !== nk && void 0 !== nk ? nk : zk.blockedAt,
            xk = zk.result;
          const Jk = () => null === Xk ? null : performance.now() - Xk,
            sk = xk.isError() && !0 === xk.asError().debugResult.rematch,
            Pk = sk && !Uk;
          let mk = null;
          if (!xk.isError() || Bk || ck.aborted || sk || null !== zk.blockedAt || zk.failureChecked || (mk = await Nk.g.afterJoinFailed(Ek.endpoint, xk.asError().debugResult, Jk())), xk.isError() && !Bk && ("reroute" === mk || !ck.aborted && (Pk || null !== zk.blockedAt))) {
            if (sk || (Xk ??= performance.now(), Kk.l.EA("gameServerRouteSwitched")), ck.aborted) return jR(Xk), rR();
            console.log("Matchmaking again"), Ak.matchmadeAgain = !0;
            const kk = await bk();
            if (kk.isError()) return kk.asError().forward();
            if (ck.aborted) return jR(Xk), rR();
            xk = await Ik(ck), mk = null, !xk.isError() || ck.aborted || sk && !qk() || (mk = await Nk.g.afterJoinFailed(Ek.endpoint, xk.asError().debugResult, Jk()))
          }
          if (xk.isError() && "retry" === mk && !ck.aborted && Nk.g.takeAutoRetry()) {
            if (!await Nk.g.waitToRetry(ck)) return rR();
            console.log("Joining through Cloudflare again"), Ak.matchmadeAgain = !0;
            const kk = await bk();
            if (ck.aborted) return rR();
            if (kk.isError()) return Nk.g.afterAutoRetryFailed(null), xk.asError().forward();
            if (xk = await Ik(ck), xk.isError() && !ck.aborted) {
              const kk = xk.asError().debugResult;
              await Nk.g.afterJoinFailed(Ek.endpoint, kk, null), Nk.g.afterAutoRetryFailed(kk)
            } else if (!xk.isError()) {
              var hk;
              Nk.g.afterAutoRetryJoined(null !== (hk = Jk()) && void 0 !== hk ? hk : 0)
            }
          }
          return xk.isError() ? (!0 === xk.asError().debugResult.ij && ck.aborted && jR(Xk), xk.asError().forward()) : (Nk.g.afterJoined(Ek.endpoint), Kk.l.EA("joinedGame", {
            gameNameWithVariation: Ek.gameNameWithVariation,
            lobbyName: Ek.lobbyName
          }), (0, Zk.db)(), (0, fk.f)(), rk.b.value({
            gameNameWithVariation: Ek.gameNameWithVariation,
            lobbyName: Ek.lobbyName
          }))
        }
      }(kk);
      return function() {
        for (var kk = arguments.length, jk = new Array(kk), rk = 0; rk < kk; rk++) jk[rk] = arguments[rk];
        const [Yk, , Qk, , wk, Tk] = jk, ck = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new uk.c(wk, (kk => {
            Kk.l.EA("waitingForServer", kk)
          }))
        };
        return RR((kk => Rk({
          retrying: kk,
          state: ck
        }, ...jk)), {
          direct: !(0, dk.B)(Qk),
          quickPlay: (0, dk.B)(Yk),
          updateRejoin: Tk,
          review: (0, tk.n)(),
          matchmadeAgain: () => ck.matchmadeAgain
        }, wk)
      }
    }((async function(kk, Rk) {
      let {
        place: jk,
        userContext: Qk,
        direct: wk,
        matchedAt: Tk,
        rematch: ck
      } = kk;
      const yk = wk ? 1 / 0 : Tk;
      let Uk;
      try {
        Uk = await (0, SR.loadWasmPlay)()
      } catch (Ak) {
        return console.error("The wasm client did not load:", Ak), (0, tk.s)({
          websocketUrl: null
        }), rk.b.errorWithCode(String(Ak), Yk.k.CONNECT_TO_GAME_SERVER, {
          error: Ak,
          severity: Rk.aborted ? "low" : "medium",
          ij: Rk.aborted
        })
      }
      return Uk.playWasmGame({
        userContext: Qk,
        place: jk,
        matchedAt: yk,
        rematch: ck
      }, Rk)
    }));

    function iR() {
      return (0, SR.loadWasmPlay)().catch((() => {})), fR(...arguments)
    }
  },
  9554: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Uk,
      g: () => Ek
    });
    var rk = jk(9565),
      Yk = jk(39),
      Qk = jk(835),
      wk = jk(1556),
      Tk = jk(2503),
      ck = jk(9562),
      yk = jk(2445);
    const Uk = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Ak = "gameServerRoute";
    async function Ck(kk) {
      if (!kk.ok) {
        const Rk = await kk.text().catch((() => ""));
        return 403 === kk.status && Rk === rk.d ? "ipv6Refused" : "other"
      }
      const Rk = await kk.json().catch((() => null));
      return "object" === typeof Rk && null !== Rk && Number.isFinite(Rk.version) ? "ours" : "other"
    }
    const Ek = new class {
      constructor(kk) {
        this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(kk) {
        return (0, rk.r)(kk) && this.holdsAlias() ? (0, rk.g)(kk) : kk
      }
      async afterJoinFailed(kk, Rk) {
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Yk = new URL(kk).hostname;
        return (0, rk.n)(Yk) ? await this.afterAliasJoinFailed(Yk, Rk, jk) : void 0 !== Rk.gameServerUnreachable && this.checksJoinsTo(Yk) && this.settle(await this.check(Yk)) ? "reroute" : null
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
      async waitToRetry(kk) {
        const Rk = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Rk, kk).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(kk) {
        this.deps.enabled && this.deps.lA("game_server_route", "cf_retry_joined", kk)
      }
      afterAutoRetryFailed(kk) {
        if (!this.deps.enabled) return;
        if (null === kk) return void this.deps.lA("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Rk
        } = kk;
        void 0 === Rk ? this.deps.lA("game_server_route", "cf_retry_failed:other", 0) : "refused" === Rk.at ? this.deps.lA("game_server_route", "cf_retry_failed:refused", Rk.code) : this.deps.lA("game_server_route", `cf_retry_failed:${Rk.at}`, Rk.code)
      }
      afterMatchmade(kk) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const Rk = (0, rk.n)(new URL(kk).hostname);
        this.deps.lA("game_server_route", Rk ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(kk, Rk, jk) {
        const rk = new URL(kk).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(rk) || !await this.deps.seatLegs.whenSlow(Rk)) return null;
        const Yk = this.deps.seatLegs.answered,
          Qk = await this.check(rk);
        return jk() ? this.settle(Qk) ? "blocked" : "reported" : "blocked" !== Qk.outcome || Rk.aborted || this.deps.seatLegs.answered !== Yk ? null : (this.settle(Qk), "blocked")
      }
      afterAliasJoinLeft(kk) {
        this.deps.enabled && this.deps.lA("game_server_route", "cf_join_left", kk)
      }
      afterJoined(kk) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Rk = new URL(kk).hostname,
          jk = (0, rk.n)(Rk);
        if (jk) this.deps.lA("game_server_route", "cf_join", 0);
        else if (!(0, rk.r)(Rk) || this.deps.random() >= .01) return;
        const Yk = jk ? (0, rk.j)(Rk) : Rk;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Yk, "direct", "direct_failed"), await this.reportRtt((0, rk.g)(Yk), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(kk, Rk, jk) {
        var rk;
        let {
          gameServerUnreachable: Yk,
          joinFailure: Qk
        } = Rk;
        return void 0 === Qk ? null : "refused" === Qk.at ? (this.deps.lA("game_server_route", "cf_join_refused", Qk.code), null) : (this.deps.lA("game_server_route", `cf_join_failed:${Qk.at}`, Qk.code), null !== jk && this.deps.lA("game_server_route", "cf_failed_since_route", jk), this.aliasFailedAt = this.deps.now(), void 0 === Yk ? null : "cloudflare" === (null === (rk = this.stored()) || void 0 === rk ? void 0 : rk.route) && "ours" === (await this.probeHost(kk)).answer ? "cloudflare" === this.heldRoute() && Uk.has(Qk.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(kk) {
        return (0, rk.r)(kk) && "direct" !== this.heldRoute()
      }
      settle(kk) {
        let {
          outcome: Rk,
          cfMs: jk
        } = kk;
        return this.deps.lA("game_server_route", Rk, jk), "blocked" === Rk && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(kk) {
        const Rk = this.probeHost((0, rk.g)(kk));
        if ("none" !== (await this.probeHost(kk)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: jk,
          ms: Yk
        } = await Rk;
        return "ours" !== jk && "ipv6Refused" !== jk ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(kk)).answer ? {
          outcome: "direct_reachable",
          cfMs: Yk
        } : {
          outcome: "ipv6Refused" === jk ? "blocked_ipv6" : "blocked",
          cfMs: Yk
        }
      }
      async reportRtt(kk, Rk, jk) {
        const rk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
        "ours" === (null === rk || void 0 === rk ? void 0 : rk.answer) ? this.deps.lA("game_server_rtt", Rk, rk.ms): this.deps.lA("game_server_rtt", jk, 0)
      }
      probeHost(kk) {
        return this.deps.probe(`https://${kk}/version`, 8e3)
      }
      stored() {
        return function(kk) {
          if ("object" !== typeof kk || null === kk) return null;
          const {
            route: Rk,
            until: jk
          } = kk;
          return "cloudflare" !== Rk && "direct" !== Rk || "number" !== typeof jk ? null : {
            route: Rk,
            until: jk
          }
        }(this.deps.storage.getItem(Ak))
      }
      heldRoute() {
        const kk = this.stored();
        return null !== kk && kk.until > this.deps.now() ? kk.route : null
      }
      store(kk) {
        this.deps.storage.setItem(Ak, kk)
      }
    }({
      storage: Yk.k,
      probe: async function(kk, Rk) {
        const jk = performance.now(),
          rk = await (0, wk.p)(kk, {
            cache: "no-store"
          }, Rk, (async kk => {
            const Rk = Math.round(performance.now() - jk);
            return {
              answer: await Ck(kk),
              ms: Rk
            }
          }));
        return null !== rk && void 0 !== rk ? rk : {
          answer: "none",
          ms: 0
        }
      },
      lA: yk.I,
      enabled: !(0, Qk.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: kk => new Promise((Rk => {
        setTimeout(Rk, kk)
      })),
      sleep: Tk.e,
      seatLegs: ck.g
    })
  },
  41976: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Ck,
      h: () => Uk,
      i: () => Ek,
      k: () => Ak
    });
    var rk = jk(472),
      Yk = jk(1158),
      Qk = jk(1247),
      wk = jk(39);
    const Tk = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ck = "playSessionGameNameWithVariation",
      yk = "wasMatchmakePlayer";

    function Uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
      (0, Qk.f)(kk, Tk)
    }

    function Ak() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).setItem(yk, !0)
    }

    function Ck() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m;
      return (0, Qk.b)(kk, Tk)
    }

    function Ek(kk) {
      let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.m;
      const jk = (0, Qk.b)(Rk, Tk),
        Uk = function(kk) {
          const Rk = kk.getItem(ck);
          return "string" !== typeof Rk ? null : Rk
        }(Rk),
        Ak = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).getItem(yk)
        }(Rk);
      let Ck;
      return Ck = null !== jk && null !== Uk && (0, Qk.c)(Rk, Tk) && function(kk, Rk, jk) {
          const Yk = (0, rk.Tb)(kk),
            Qk = (0, rk.Tb)(Rk),
            wk = (0, rk.Qb)(kk),
            Tk = (0, rk.Qb)(Rk);
          return !(Yk !== Qk || !jk) || Yk === Qk && wk === Tk
        }(Uk, kk, Ak) ? jk : (0, Yk.f)(), (0, Qk.h)(Rk, Tk, Ck), Rk.setItem(ck, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.m).removeItem(yk)
        }(Rk), Ck
    }
  },
  41971: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk,
      f: () => Kk
    });
    var rk = jk(782),
      Yk = jk(163),
      Qk = jk(1047),
      wk = jk(778),
      Tk = jk(3969),
      ck = jk(472),
      yk = jk(784),
      Uk = jk(2471),
      Ak = jk(1675),
      Ck = jk(6970),
      Ek = jk(117),
      Gk = jk(835),
      Lk = jk(2375),
      Dk = jk(796),
      bk = jk(41976),
      Bk = jk(39),
      Ik = jk(1245),
      dk = jk(2214),
      lk = jk(1052),
      Sk = jk(41620),
      qk = jk(1802);

    function nk() {
      var kk, Rk;
      return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (Rk = navigator.language) && void 0 !== Rk ? Rk : "none"], "en-Gb"]
    }

    function Kk(kk, Rk, jk, Kk, ak) {
      const pk = (0, rk.j)(Rk) ? (0, rk.t)(Rk) : null,
        zk = kk.isLoggedIn() && void 0 !== (0, Yk.b)(Qk.o, Gk.siteUsed) ? (0, lk.h)() : null,
        {
          review: Fk
        } = (0, qk.e)(),
        Hk = {
          cookies: (0, Lk.getAllCookiesForGameNameWithVariation)(Rk),
          isMobile: (0, Ek.isMobile)(),
          isUsingCustomGameTexturePack: null !== pk && ak(pk),
          generalCookies: {
            joinDiscord: !!Bk.k.getItem("DiscordPressed"),
            newGo: Ck.d,
            ...(0, dk.d)(kk.getMetricsCookies()),
            trafficCode: Kk,
            compliance: Ek.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Ek.getBrowserName)(),
            version: (0, Ek.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Ek.getPlatformType)(),
            deviceType: (0, Dk.b)()
          },
          isLoggedIn: kk.isLoggedIn(),
          lobbyName: jk,
          languages: nk(),
          version: wk.d,
          siteUsed: Gk.siteUsed,
          subsiteUsed: Gk.subsiteUsed,
          playSessionId: (0, bk.i)(Rk),
          visitSessionId: (0, Ik.getVisitSessionId)(),
          clientReason: Uk.r.reason,
          budgetBasis: (0, Sk.j)(),
          utcOffsetMinutes: (0, Tk.f)(),
          ...null !== Ak.o && {
            diagClaim: Ak.o.claimId
          },
          ...null !== zk && {
            webGpuLoss: zk
          },
          ...null !== Fk && {
            review: Fk
          }
        };
      return null !== pk && (0, ck.Pc)(pk) ? (Hk.lobbyName = (0, rk.h)(pk, (0, rk.q)(Rk), jk), {
        roomName: `classic_${yk.g}`,
        joinOptions: Hk
      }) : {
        roomName: Rk,
        joinOptions: Hk
      }
    }
  },
  42009: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(1671);

    function Yk(kk) {
      const Rk = Math.round(performance.now());
      if ("finish" === kk.step) {
        const {
          tookMs: jk,
          ...Yk
        } = kk;
        (0, rk.logClientMeasurement)("wasm_load_ahead", {
          ms: Rk,
          took: Math.round(jk)
        }, Yk)
      } else(0, rk.logClientMeasurement)("wasm_load_ahead", {
        ms: Rk
      }, kk)
    }
  },
  9565: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck,
      g: () => Yk,
      j: () => Qk,
      n: () => wk,
      r: () => Tk
    });
    const rk = "cf-";

    function Yk(kk) {
      return `${rk}${kk}`
    }

    function Qk(kk) {
      return kk.slice(rk.length)
    }

    function wk(kk) {
      return kk.startsWith(Yk("game-server-"))
    }

    function Tk(kk) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(kk)
    }
    const ck = "ipv6_unsupported"
  },
  41995: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Yk
    });
    var rk = jk(147);

    function Yk(kk) {
      var Rk, jk;
      return null !== (Rk = null === (jk = (0, rk.m)(kk)) || void 0 === jk ? void 0 : jk.defaultListedVariation) && void 0 !== Rk ? Rk : kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);