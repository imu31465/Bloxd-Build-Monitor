export const id = 156;
export const ids = [156];
export const modules = {
  9160: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      f: () => ox
    });
    var Kx = Hx(113);
    const rx = "AW-16469618203",
      vx = !(0, Kx.isMobileApp)();

    function Bx() {
      vx && window.gtag("config", rx)
    }

    function ox() {
      vx && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  40465: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx,
      f: () => Bx,
      g: () => ox
    });
    let Kx = !1;
    const rx = [];

    function vx() {
      return Kx
    }

    function Bx(xx) {
      if (Kx === xx) return !1;
      Kx = xx;
      for (const Ex of rx) Ex();
      return !0
    }

    function ox(xx) {
      rx.push(xx)
    }
  },
  40446: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox,
      e: () => Bx,
      i: () => fx
    });
    var Kx = Hx(40455);
    let rx = 0;
    const vx = new Set;

    function Bx(xx) {
      rx++;
      const Ex = (0, Kx.f)(),
        Hx = () => {
          if (Ex(), rx--, 0 === rx)
            for (const xx of [...vx]) xx()
        };
      return xx.then(Hx, Hx), xx
    }

    function ox() {
      return rx > 0
    }

    function fx(xx) {
      return new Promise((Ex => {
        let Hx = !1;
        const Kx = () => {
            Hx || (Hx = !0, clearTimeout(Bx), vx.delete(Kx), setTimeout(Ex, 0))
          },
          Bx = setTimeout(Kx, xx);
        0 !== rx ? vx.add(Kx) : Kx()
      }))
    }
  },
  40434: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      c: () => vx
    });
    const Kx = 2;

    function rx(xx) {
      var Ex;
      return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== Ex ? Ex : "")
    }

    function vx() {
      return rx(navigator.connection)
    }

    function Bx() {
      return xx = navigator.connection, Ex = navigator.hardwareConcurrency, void 0 !== xx && rx(xx) && "cellular" !== xx.type && void 0 !== Ex && Ex > 0 && Ex <= Kx;
      var xx, Ex
    }
  },
  40429: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      loadCharacterCustomisationUI: () => FE,
      loadCharacterPreview: () => XE,
      loadGameAheadOfCode: () => DE,
      matchmakeAndPlay: () => IE,
      matchmakeForAhead: () => vE,
      setUpGame: () => qE
    });
    var Kx = Hx(1432),
      rx = Hx(727),
      vx = Hx(25),
      Bx = Hx(6646),
      ox = Hx(40434),
      fx = Hx(971),
      cx = Hx(6023),
      Tx = Hx(5307),
      px = Hx(5322),
      hx = Hx(5269),
      Px = Hx(5337);
    var Zx = Hx(113),
      jx = Hx(42),
      Yx = Hx(5330);
    const Sx = "shaderPackListingCheckedAt",
      dx = 36e5;
    var Gx = Hx(735),
      ux = Hx(450),
      ax = Hx(8873),
      Rx = Hx(444),
      tx = Hx(40457),
      Ax = Hx(30),
      bx = Hx(1415),
      Qx = Hx(2252),
      nx = Hx(2071),
      wx = Hx(2291),
      Dx = Hx(5529),
      Fx = Hx(1632),
      Xx = Hx(1646),
      qx = Hx(1834),
      gx = Hx(1404),
      Vx = Hx(40438),
      Ix = Hx(8866),
      lx = Hx(2162),
      yx = Hx(9160),
      Ux = Hx(5961),
      kx = Hx(11728),
      Mx = Hx(40446),
      Jx = Hx(11733),
      ex = Hx(873),
      mx = Hx(960),
      Lx = Hx(11724),
      Ox = Hx(1595),
      Wx = Hx(2218);
    const ix = {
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
      zx = new Set([...Ix.b, "seat_timeout"]);

    function Nx(xx, Ex) {
      if (!xx.isError() || Ex.direct || Ex.review) return null;
      const {
        code: Hx,
        debugResult: Kx
      } = xx.asError(), {
        SK: vx,
        gameRefused: Bx,
        rematch: ox,
        gameServerUnreachable: fx,
        joinFailure: cx,
        error: Tx
      } = Kx;
      return !0 === vx || !0 === Bx || !0 === ox ? null : Hx === rx.q.REQUEST_TO_MATCHMAKING ? (0, Wx.c)(Tx) && !Ex.updateRejoin && !0 !== Kx.serverWaitEnded ? "matchmake" : null : Hx !== rx.q.CONNECT_TO_GAME_SERVER || void 0 === cx ? null : "refused" === cx.at ? cx.code === ex.e.lobbyIsFull.code && Ex.quickPlay ? "place_gone" : null : void 0 !== fx && zx.has(cx.at) ? "timedOut" === fx ? "timeout" : "network" : null
    }
    const Cx = {
      readFlag: () => (0, Ox.j)(mx.b, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Ix.f,
      reportFailure: Lx.i,
      reportOutcome: Qx.s,
      now: () => performance.now()
    };
    async function sx(xx, Ex, Hx) {
      var Kx;
      let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Cx;
      const vx = await xx(!1),
        Bx = Nx(vx, Ex);
      if (null === Bx || !0 === (null === (Kx = Ex.matchmadeAgain) || void 0 === Kx ? void 0 : Kx.call(Ex))) return vx;
      rx.reportFailure(vx);
      const ox = rx.now();
      if (!await async function(xx, Ex, Hx, Kx) {
          const {
            route: rx
          } = Hx;
          if (Ex.aborted || Hx.pageHidden() || rx.holdsAlias() || rx.aliasFailurePending() || !rx.hasAutoRetry()) return !1;
          let vx = await Hx.readFlag();
          if (!1 === vx || Ex.aborted) return !1;
          if (!await rx.waitToRetry(Ex) || Hx.pageHidden()) return !1;
          if (null === vx) {
            if (vx = await Hx.readFlag(), Ex.aborted) return !1;
            null === vx && Hx.reportOutcome(ix[xx].unreadable, Hx.now() - Kx)
          }
          return !0 === vx && !Hx.pageHidden() && rx.takeAutoRetry()
        }(Bx, Hx, rx, ox)) return vx;
      console.log(`Joining again after a ${Bx} failure`);
      const fx = await xx(!0);
      return Hx.aborted ? fx.isError() ? vx : fx : fx.isError() && !(0, Lx.e)(fx.asError().debugResult) ? fx : (rx.reportOutcome(fx.isError() ? ix[Bx].failed : ix[Bx].ok, rx.now() - ox), fx.isError() && function(xx, Ex) {
        return null !== Nx(xx, {
          ...Ex,
          updateRejoin: !1
        }) || !0 === xx.asError().debugResult.rematch
      }(fx, Ex) ? vx : fx)
    }

    function xE(xx) {
      null !== xx && Ix.f.afterAliasJoinLeft(performance.now() - xx)
    }

    function EE() {
      return Kx.b.errorWithCode("Left the game while it loaded", rx.q.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        SK: !0
      })
    }

    function HE(xx, Ex, Hx, Kx, rx) {
      const vx = KE(xx);
      !(0, Gx.F)(vx) && (0, Ux.h)() && qx.d.getLobbyKnownPlayers(Hx, Ex, vx).then((xx => {
        !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.aborted) && (0, Ux.l)(xx.knownPlayers, rx)
      })).catch((xx => {
        console.warn("Couldn't read the lobby's friends and network players", xx), !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.aborted) && (0, Ux.l)([], rx)
      }))
    }

    function KE(xx) {
      return xx instanceof ux.h ? xx.getLobbyName() : xx
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const rE = 1e4;

    function vE(xx, Ex, Hx, vx) {
      let Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ox = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Bx,
        fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        cx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, nx.k)();
      const Tx = performance.now();
      return (0, Mx.e)(async function(xx, Ex, Hx, vx) {
        let Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          cx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, Gx.F)(xx) && !(xx instanceof ux.h) && xx.length > Rx.J) return console.error("Invalid lobby ID:", xx), Kx.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", rx.q.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Tx = (0, Ux.d)(Bx);
        const px = () => {
          (0, Ux.f)(Tx) && (0, Ux.d)(ox)
        };
        fx && HE(xx, Ex, Hx, vx, Tx);
        return await qx.d.matchmakePlayer(Hx, xx, Ex, (0, Vx.b)(), cx, (0, Xx.h)()).then((rx => {
          if (!1 === rx.succeeded) return px(), (0, Jx.f)(rx.failReason, rx.retryAfterMs);
          const {
            gameServerHost: Bx,
            lobbyName: ox,
            gameNameWithVariation: cx
          } = rx, hx = KE(xx);
          if (void 0 !== rx.knownPlayers || (0, Gx.F)(hx)) {
            var Px;
            (0, Ux.l)(null !== (Px = rx.knownPlayers) && void 0 !== Px ? Px : [], Tx)
          } else {
            ((0, Rx.ib)(hx) !== (0, Rx.ib)(ox) || !(0, Rx.x)(ox) && (0, tx.d)(cx) !== (0, tx.d)(Ex)) && !0 !== (null === vx || void 0 === vx ? void 0 : vx.aborted) && (0, Ux.f)(Tx) ? (Tx = (0, Ux.d)(), HE(ox, cx, Hx, vx, Tx)) : !fx && !0 !== (null === vx || void 0 === vx ? void 0 : vx.aborted) && (0, Ux.f)(Tx) && HE(xx, Ex, Hx, vx, Tx)
          }
          const Zx = BE(Ix.f.hostFor(Bx));
          return Zx.isError() ? (px(), Zx.asError().forward()) : Kx.b.value({
            endpoint: Zx.getValue(),
            gameNameWithVariation: cx,
            lobbyName: ox
          })
        })).catch((xx => (console.error("Bad response from the matchmaking server:", xx), px(), (0, Jx.g)(xx))))
      }(xx, Ex, Hx, vx, ox, Bx, fx, cx).then((xx => ({
        result: xx,
        at: performance.now(),
        askedAt: Tx
      }))))
    }

    function BE(xx) {
      const Ex = gx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xx);
      return Ex.isError() ? Kx.b.errorWithCode(Ex.asError().message, rx.q.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : Kx.b.value(Ex.getValue())
    }
    window.leaveGame = () => {
      (0, Xx.k)("/")
    };
    var oE = Hx(2460),
      fE = Hx(452),
      cE = Hx(40465),
      TE = Hx(1987),
      pE = Hx(2407);

    function hE() {
      return !1 !== oE.d.get("canCustomiseChar")
    }
    let PE = !1;
    var ZE = Hx(6649),
      jE = Hx(1435),
      YE = Hx(891),
      SE = Hx(40474),
      dE = Hx(11714);
    let GE = !1;

    function uE() {
      return {
        joinStarted: Bx.d,
        language: jE.c.get().getCurrentLanguageCode()
      }
    }

    function aE() {
      return new Promise((xx => {
        (0, ZE.o)(xx)
      }))
    }

    function RE() {
      (0, Bx.d)() || (0, dE.loadWasmPlayAhead)().catch((xx => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", xx)
      }))
    }

    function tE(xx) {
      GE || (0, SE.e)({
        step: "skip",
        reason: xx
      })
    }
    var AE = Hx(5896),
      bE = Hx(1215),
      QE = Hx(1331);

    function nE() {
      QE.userContextManager.getCurrentUserContext().then((xx => {
        xx.markTrafficCodeWanted()
      }), (() => {}))
    }
    let wE = null;

    function DE(xx, Ex) {
      (wE ??= (0, Ox.j)(mx.n).then((xx => !0 === xx), (() => !1)), wE).then((async Hx => {
        if (!Hx || !Ex()) return;
        const Kx = await (0, dE.loadWasmPlay)();
        Ex() && Kx.loadGameAheadOfCode(xx, Ex)
      })).catch((() => {}))
    }

    function FE() {
      return Promise.all([Hx.e(264), Hx.e(271)]).then((() => Hx(53365)))
    }

    function XE() {
      return Hx.e(264).then((() => Hx(53371)))
    }
    async function qE() {
      return await async function() {
        if ((0, ZE.f)()) {
          if ((0, ox.c)()) try {
            await (0, ZE.n)("wasm loads ahead");
            const xx = await (0, dE.importClientLoad)();
            GE = !0, await Promise.race([xx.startLoadAheadOfJoin(uE()), aE()]), await (0, ZE.n)("wasm previews");
            const {
              pagePreviews: Ex
            } = await Promise.all([Hx.e(196), Hx.e(104), Hx.e(119), Hx.e(260), Hx.e(279), Hx.e(125), Hx.e(178), Hx.e(258), Hx.e(107), Hx.e(56), Hx.e(177), Hx.e(282), Hx.e(82)]).then((() => Hx(53384)));
            Ex().prefetch((0, ZE.f)() ? ZE.n : void 0)
          } catch (xx) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", xx)
          }
          await aE()
        }
      }(), (0, dE.loadWasmPreviews)()
    }
    PE || (PE = !0, document.addEventListener("keydown", (xx => {
      ! function(xx, Ex) {
        var Hx, Kx, rx;
        if (!vx.d.get("isKeydownEnabled") || xx.repeat) return;
        const Bx = xx.code;
        "Escape" === xx.key ? (0, TE.m)(xx) : null !== (Hx = pE.v.OpenSettings) && void 0 !== Hx && Hx.includes(Bx) ? (0, TE.M)(xx, fE.l.SETTINGS) : null !== (Kx = pE.v.OpenCharacterCustomization) && void 0 !== Kx && Kx.includes(Bx) ? (0, cE.c)() || (0, TE.M)(xx, fE.l.CUSTOMISATION, Ex()) : null !== (rx = pE.v.ShowDebugOverlay) && void 0 !== rx && rx.includes(Bx) && vx.d.set({
          showDebugOverlay: !vx.d.get("showDebugOverlay")
        })
      }(xx, hE)
    }))), (0, ox.c)() ? (0, cx.f)((() => {
      (0, Bx.d)() ? tE("join_first"): (0, dE.importClientLoad)().then((async xx => {
        if ((0, Bx.d)()) return void tE("join_first");
        GE = !0;
        const Ex = xx.startLoadAheadOfJoin(uE());
        (0, YE.e)((() => {
          (0, Bx.d)() || xx.probeWebgl2AheadOfJoin()
        })), await Ex, (0, YE.e)(RE)
      }), (xx => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", xx), tE("chunk_failed")
      }))
    })) : tE("save_data");
    const gE = vx.d.get("router");
    null === gE ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function xx(Ex) {
        if ((0, bE.h)(Ex.state.location.pathname)) return nE(), void(0, dE.loadWasmPlay)().catch((() => {}));
        const Hx = Ex.subscribe((Kx => {
          (0, bE.h)(Kx.location.pathname) && (Hx(), nE(), (0, AE.d)().then((() => {
            xx(Ex)
          })))
        }))
      }(gE),
      function() {
        const {
          canUseShaderPacks: xx
        } = Zx.featureFlags.settings;
        var Ex, Kx;
        (0, px.j)(xx) && !(0, px.i)(xx) && (Ex = jx.j.getItem(Sx), Kx = Date.now(), "number" !== typeof Ex || Kx < Ex || Kx - Ex >= dx) && (0, cx.f)((() => {
          (async function() {
            if ("landingPage" !== vx.d.get("gameState")) return;
            const xx = await (0, Yx.g)();
            if (void 0 === (null === xx || void 0 === xx ? void 0 : xx.listing)) return;
            jx.j.setItem(Sx, Date.now());
            const {
              followListingUpdates: Ex
            } = await Promise.all([Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(172)]).then((() => Hx(53375)));
            await Ex(xx, xx.listing) || jx.j.removeItem(Sx)
          })().catch((xx => {
            console.error("Failed to check the shader pack listing for an update", xx)
          }))
        }))
      }(), hx.shaderPackPage.prefetchHint() && (0, ox.c)() && (0, cx.f)((() => {
        (0, Bx.d)() || (0, Tx.e)() || (0, Px.shaderPackPresetTestUndecided)() || (0, Px.shaderPackPresetTestLeftHere)() || (0, fx.d)() || ((0, px.e)(!0), hx.shaderPackPage.loadAhead().finally((() => {
          (0, px.e)(!1)
        })))
      }));
    const VE = function(xx) {
      const Ex = function(xx) {
        return async function(Ex, Hx, vx, Bx, ox, fx, cx) {
          let {
            retrying: Tx,
            state: px
          } = Ex;
          const hx = Tx ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Px, Zx = performance.now();
          fx.addEventListener("abort", (() => {
            (0, Ux.d)()
          }), {
            once: !0
          });
          const {
            serverWait: jx
          } = px, Yx = function() {
            let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return vE(Hx, vx, ox, fx, xx, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, Gx.F)(Bx)) {
            if (fx.aborted) return EE();
            const xx = Hx instanceof ux.h || Tx ? null : (0, kx.r)((0, kx.h)(Hx, vx));
            let Ex = await (null !== xx && void 0 !== xx ? xx : Yx(!1, Tx)),
              Kx = null === xx ? Ex : null;
            if (null !== xx && performance.now() - Ex.at > rE && !fx.aborted) {
              const xx = await Yx(!0);
              Kx = xx, xx.result.isError() && !Ex.result.isError() || (Ex = xx)
            }
            const rx = await (0, Jx.m)(Ex, (xx => Yx(!1, !1, !0, xx)), jx);
            if (null === rx) return EE();
            rx !== Ex && (Kx = rx), null !== Kx && (null === hx || void 0 === hx || hx.markAnswer("own", Kx)), Ex = rx;
            const Bx = Ex.result;
            if (Zx = Ex.at, fx.aborted || Dx.h.matchmakingEnded(Bx.isError() ? null : Ex.at), Bx.isError()) {
              const xx = Bx.asError();
              return console.log("Join room did not succeed, reason:", xx.message), xx.forward()
            }
            Px = Bx.getValue(), Ix.f.afterMatchmade(Px.endpoint)
          } else {
            Dx.h.skipPlayWait(), HE(Hx, vx, ox, fx, (0, Ux.d)());
            const xx = BE(Bx.replace("https://", "").replace("http://", ""));
            if (xx.isError()) return xx.asError().forward();
            Px = {
              endpoint: xx.getValue(),
              gameNameWithVariation: vx,
              lobbyName: Hx instanceof ux.h ? Hx.getLobbyName() : Hx
            }
          }
          if (fx.aborted) return EE();
          console.log(`Connecting to ${Px.gameNameWithVariation} in lobby ${Px.lobbyName} on game server ${Px.endpoint}`), Ax.l.ap("matchmakeAndPlayStepCompleted", {
            step: rx.q.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, Qx.j)((0, Gx.F)(Bx) ? hx : null), px.loadStartMarked || (wx.e.markGameLoadStart((0, lx.f)()), px.loadStartMarked = !0), (0, Xx.p)({
            websocketUrl: Px.endpoint,
            gameNameWithVariation: Px.gameNameWithVariation,
            lobbyName: Px.lobbyName
          }), Ax.l.ap("loadingScreenState", "loadingPage:loadingGame");
          const Sx = async () => {
            const xx = await async function(xx, Ex, Hx) {
              const Kx = await (0, Jx.m)(await xx(!1, !1), (Ex => xx(!0, Ex)), Hx);
              if (null === Kx) return EE();
              const rx = Kx.result;
              if (!rx.isError() && !Ex.aborted) {
                const {
                  endpoint: xx,
                  gameNameWithVariation: Ex,
                  lobbyName: Hx
                } = rx.getValue();
                (0, Xx.p)({
                  websocketUrl: xx,
                  gameNameWithVariation: Ex,
                  lobbyName: Hx
                })
              }
              return rx
            }(((xx, Ex) => Yx(!1, !0, xx, Ex)), fx, jx);
            return xx.isError() || (Px = xx.getValue(), Zx = performance.now()), xx
          }, dx = !(0, Gx.F)(Bx), Rx = Ex => xx({
            place: Px,
            userContext: ox,
            direct: dx,
            matchedAt: Zx,
            rematch: Sx
          }, Ex), tx = () => (0, ax.k)(new URL(Px.endpoint).hostname), nx = tx() ? performance.now() : null, qx = dx ? {
            result: await Rx(fx),
            blockedAt: null,
            failureChecked: !1
          } : await async function(xx, Ex, Hx) {
            const Kx = new bx.e(Hx),
              rx = new AbortController;
            let vx = null,
              Bx = !1,
              ox = null;
            const fx = Ix.f.checkStalledJoin(xx, rx.signal, (() => Bx)).then((xx => {
              ox = xx, "blocked" === xx && (vx = performance.now(), Kx.controller.abort())
            }));
            try {
              const xx = await Ex(Kx.signal);
              return Bx = xx.isError() && void 0 !== xx.asError().debugResult.gameServerUnreachable, rx.abort(), Bx && await fx, {
                result: xx,
                blockedAt: vx,
                failureChecked: "reported" === ox
              }
            } finally {
              rx.abort(), Kx.unfollow()
            }
          }(Px.endpoint, Rx, fx);
          let gx = null !== nx && void 0 !== nx ? nx : qx.blockedAt,
            Vx = qx.result;
          const Mx = () => null === gx ? null : performance.now() - gx,
            ex = Vx.isError() && !0 === Vx.asError().debugResult.rematch,
            mx = ex && !Tx;
          let Lx = null;
          if (!Vx.isError() || dx || fx.aborted || ex || null !== qx.blockedAt || qx.failureChecked || (Lx = await Ix.f.afterJoinFailed(Px.endpoint, Vx.asError().debugResult, Mx())), Vx.isError() && !dx && ("reroute" === Lx || !fx.aborted && (mx || null !== qx.blockedAt))) {
            if (ex || (gx ??= performance.now(), Ax.l.ap("gameServerRouteSwitched")), fx.aborted) return xE(gx), EE();
            console.log("Matchmaking again"), px.matchmadeAgain = !0;
            const xx = await Sx();
            if (xx.isError()) return xx.asError().forward();
            if (fx.aborted) return xE(gx), EE();
            Vx = await Rx(fx), Lx = null, !Vx.isError() || fx.aborted || ex && !tx() || (Lx = await Ix.f.afterJoinFailed(Px.endpoint, Vx.asError().debugResult, Mx()))
          }
          if (Vx.isError() && "retry" === Lx && !fx.aborted && Ix.f.takeAutoRetry()) {
            if (!await Ix.f.waitToRetry(fx)) return EE();
            console.log("Joining through Cloudflare again"), px.matchmadeAgain = !0;
            const xx = await Sx();
            if (fx.aborted) return EE();
            if (xx.isError()) return Ix.f.afterAutoRetryFailed(null), Vx.asError().forward();
            if (Vx = await Rx(fx), Vx.isError() && !fx.aborted) {
              const xx = Vx.asError().debugResult;
              await Ix.f.afterJoinFailed(Px.endpoint, xx, null), Ix.f.afterAutoRetryFailed(xx)
            } else if (!Vx.isError()) {
              var Ox;
              Ix.f.afterAutoRetryJoined(null !== (Ox = Mx()) && void 0 !== Ox ? Ox : 0)
            }
          }
          return Vx.isError() ? (!0 === Vx.asError().debugResult.SK && fx.aborted && xE(gx), Vx.asError().forward()) : (Ix.f.afterJoined(Px.endpoint), Ax.l.ap("joinedGame", {
            gameNameWithVariation: Px.gameNameWithVariation,
            lobbyName: Px.lobbyName
          }), (0, Fx.V)(), (0, yx.f)(), Kx.b.value({
            gameNameWithVariation: Px.gameNameWithVariation,
            lobbyName: Px.lobbyName
          }))
        }
      }(xx);
      return function() {
        for (var xx = arguments.length, Hx = new Array(xx), Kx = 0; Kx < xx; Kx++) Hx[Kx] = arguments[Kx];
        const [rx, , vx, , Bx, ox] = Hx, fx = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Jx.e(Bx, (xx => {
            Ax.l.ap("waitingForServer", xx)
          }))
        };
        return sx((xx => Ex({
          retrying: xx,
          state: fx
        }, ...Hx)), {
          direct: !(0, Gx.F)(vx),
          quickPlay: (0, Gx.F)(rx),
          updateRejoin: ox,
          review: (0, Xx.h)(),
          matchmadeAgain: () => fx.matchmadeAgain
        }, Bx)
      }
    }((async function(xx, Ex) {
      let {
        place: Hx,
        userContext: vx,
        direct: Bx,
        matchedAt: ox,
        rematch: fx
      } = xx;
      const cx = Bx ? 1 / 0 : ox;
      let Tx;
      try {
        Tx = await (0, dE.loadWasmPlay)()
      } catch (px) {
        return console.error("The wasm client did not load:", px), (0, Xx.p)({
          websocketUrl: null
        }), Kx.b.errorWithCode(String(px), rx.q.CONNECT_TO_GAME_SERVER, {
          error: px,
          severity: Ex.aborted ? "low" : "medium",
          SK: Ex.aborted
        })
      }
      return Tx.playWasmGame({
        userContext: vx,
        place: Hx,
        matchedAt: cx,
        rematch: fx
      }, Ex)
    }));

    function IE() {
      return (0, dE.loadWasmPlay)().catch((() => {})), VE(...arguments)
    }
  },
  8866: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => px,
      f: () => Zx
    });
    var Kx = Hx(8873),
      rx = Hx(42),
      vx = Hx(799),
      Bx = Hx(1415),
      ox = Hx(2308),
      fx = Hx(8868),
      cx = Hx(2252);
    const Tx = Date.UTC(2026, 11, 8),
      px = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      hx = "gameServerRoute";
    async function Px(xx) {
      if (!xx.ok) {
        const Ex = await xx.text().catch((() => ""));
        return 403 === xx.status && Ex === Kx.e ? "ipv6Refused" : "other"
      }
      const Ex = await xx.json().catch((() => null));
      return "object" === typeof Ex && null !== Ex && Number.isFinite(Ex.version) ? "ours" : "other"
    }
    const Zx = new class {
      constructor(xx) {
        this.deps = xx, this.autoRetriesLeft = 1, this.armReported = !1, this.pageArm = null, this.aliasFailedAt = null
      }
      hostFor(xx) {
        return (0, Kx.n)(xx) && this.holdsAlias() ? (0, Kx.h)(xx) : xx
      }
      async afterJoinFailed(xx, Ex) {
        let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const rx = new URL(xx).hostname;
        return (0, Kx.k)(rx) ? await this.afterAliasJoinFailed(rx, Ex, Hx) : void 0 !== Ex.gameServerUnreachable && this.checksJoinsTo(rx) && this.settle(await this.check(rx)) ? "reroute" : null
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
      async waitToRetry(xx) {
        const Ex = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(Ex, xx).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(xx) {
        this.deps.enabled && this.deps.Dp("game_server_route", "cf_retry_joined", xx)
      }
      afterAutoRetryFailed(xx) {
        if (!this.deps.enabled) return;
        if (null === xx) return void this.deps.Dp("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: Ex
        } = xx;
        void 0 === Ex ? this.deps.Dp("game_server_route", "cf_retry_failed:other", 0) : "refused" === Ex.at ? this.deps.Dp("game_server_route", "cf_retry_failed:refused", Ex.code) : this.deps.Dp("game_server_route", `cf_retry_failed:${Ex.at}`, Ex.code)
      }
      afterMatchmade(xx) {
        var Ex;
        if (!this.deps.enabled) return;
        const Hx = null === (Ex = this.stored()) || void 0 === Ex ? void 0 : Ex.recoveryArm;
        if (void 0 !== Hx && null !== this.heldRoute() && this.reportArm(Hx), null === this.aliasFailedAt) return;
        const rx = (0, Kx.k)(new URL(xx).hostname);
        this.deps.Dp("game_server_route", rx ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(xx, Ex, Hx) {
        const Kx = new URL(xx).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(Kx) || !await this.deps.seatLegs.whenSlow(Ex)) return null;
        const rx = this.deps.seatLegs.answered,
          vx = await this.check(Kx);
        return Hx() ? this.settle(vx) ? "blocked" : "reported" : "blocked" !== vx.outcome || Ex.aborted || this.deps.seatLegs.answered !== rx ? null : (this.settle(vx), "blocked")
      }
      afterAliasJoinLeft(xx) {
        this.deps.enabled && (this.reportArm(), this.deps.Dp("game_server_route", "cf_join_left", xx))
      }
      afterJoined(xx) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const Ex = new URL(xx).hostname,
          Hx = (0, Kx.k)(Ex);
        if (Hx) this.reportArm(), this.deps.Dp("game_server_route", "cf_join", 0);
        else if (!(0, Kx.n)(Ex) || this.deps.random() >= .01) return;
        const rx = Hx ? (0, Kx.j)(Ex) : Ex;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(rx, "direct", "direct_failed"), await this.reportRtt((0, Kx.h)(rx), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(xx, Ex, Hx) {
        let {
          gameServerUnreachable: Kx,
          joinFailure: rx
        } = Ex;
        if (void 0 === rx) return null;
        if ("refused" === rx.at) return this.reportArm(), this.deps.Dp("game_server_route", "cf_join_refused", rx.code), null;
        const vx = this.recoveryArm();
        if (this.reportArm(vx), this.deps.Dp("game_server_route", `cf_join_failed:${rx.at}`, rx.code), null !== Hx && this.deps.Dp("game_server_route", "cf_failed_since_route", Hx), this.aliasFailedAt = this.deps.now(), void 0 === Kx) return null;
        const Bx = this.stored();
        return "cloudflare" !== (null === Bx || void 0 === Bx ? void 0 : Bx.route) || "on" !== vx && Bx.aliasFailedOnce || "ours" !== (await this.probeHost(xx)).answer ? (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null) : "holdout" === vx ? (this.store({
          ...Bx,
          aliasFailedOnce: !0
        }), null) : "cloudflare" === this.heldRoute() && px.has(rx.at) ? "retry" : null
      }
      recoveryArm() {
        if (this.deps.now() >= Tx) return "on";
        const xx = this.stored();
        return void 0 !== (null === xx || void 0 === xx ? void 0 : xx.recoveryArm) ? xx.recoveryArm : (this.pageArm ??= 100 * this.deps.random() < 20 ? "holdout" : "on", null !== xx && this.store(xx), this.pageArm)
      }
      reportArm(xx) {
        this.armReported || this.deps.now() >= Tx || (this.armReported = !0, this.deps.Dp("game_server_route", "holdout" === (null !== xx && void 0 !== xx ? xx : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
      }
      checksJoinsTo(xx) {
        return (0, Kx.n)(xx) && "direct" !== this.heldRoute()
      }
      settle(xx) {
        let {
          outcome: Ex,
          cfMs: Hx
        } = xx;
        return this.deps.Dp("game_server_route", Ex, Hx), "blocked" === Ex && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(xx) {
        const Ex = this.probeHost((0, Kx.h)(xx));
        if ("none" !== (await this.probeHost(xx)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Hx,
          ms: rx
        } = await Ex;
        return "ours" !== Hx && "ipv6Refused" !== Hx ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(xx)).answer ? {
          outcome: "direct_reachable",
          cfMs: rx
        } : {
          outcome: "ipv6Refused" === Hx ? "blocked_ipv6" : "blocked",
          cfMs: rx
        }
      }
      async reportRtt(xx, Ex, Hx) {
        const Kx = "ours" === (await this.probeHost(xx)).answer ? await this.probeHost(xx) : null;
        "ours" === (null === Kx || void 0 === Kx ? void 0 : Kx.answer) ? this.deps.Dp("game_server_rtt", Ex, Kx.ms): this.deps.Dp("game_server_rtt", Hx, 0)
      }
      probeHost(xx) {
        return this.deps.probe(`https://${xx}/version`, 8e3)
      }
      stored() {
        return function(xx) {
          if ("object" !== typeof xx || null === xx) return null;
          const {
            route: Ex,
            until: Hx,
            aliasFailedOnce: Kx,
            recoveryArm: rx
          } = xx;
          return "cloudflare" !== Ex && "direct" !== Ex || "number" !== typeof Hx ? null : {
            route: Ex,
            until: Hx,
            ...!0 === Kx ? {
              aliasFailedOnce: Kx
            } : {},
            ..."on" === rx || "holdout" === rx ? {
              recoveryArm: rx
            } : {}
          }
        }(this.deps.storage.getItem(hx))
      }
      heldRoute() {
        const xx = this.stored();
        return null !== xx && xx.until > this.deps.now() ? xx.route : null
      }
      store(xx) {
        var Ex, Hx, Kx, rx;
        const vx = null !== (Ex = null !== (Hx = null !== (Kx = xx.recoveryArm) && void 0 !== Kx ? Kx : null === (rx = this.stored()) || void 0 === rx ? void 0 : rx.recoveryArm) && void 0 !== Hx ? Hx : this.pageArm) && void 0 !== Ex ? Ex : void 0;
        this.deps.storage.setItem(hx, void 0 === vx ? xx : {
          ...xx,
          recoveryArm: vx
        })
      }
    }({
      storage: rx.j,
      probe: async function(xx, Ex) {
        const Hx = performance.now(),
          Kx = await (0, Bx.q)(xx, {
            cache: "no-store"
          }, Ex, (async xx => {
            const Ex = Math.round(performance.now() - Hx);
            return {
              answer: await Px(xx),
              ms: Ex
            }
          }));
        return null !== Kx && void 0 !== Kx ? Kx : {
          answer: "none",
          ms: 0
        }
      },
      Dp: cx.z,
      enabled: !(0, vx.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: xx => new Promise((Ex => {
        setTimeout(Ex, xx)
      })),
      sleep: ox.e,
      seatLegs: fx.f
    })
  },
  40441: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => hx,
      g: () => Tx,
      j: () => Px,
      n: () => px
    });
    var Kx = Hx(468),
      rx = Hx(1105),
      vx = Hx(1176),
      Bx = Hx(42);
    const ox = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      fx = "playSessionGameNameWithVariation",
      cx = "wasMatchmakePlayer";

    function Tx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
      (0, vx.h)(xx, ox)
    }

    function px() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
    }

    function hx() {
      let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
      return (0, vx.e)(xx, ox)
    }

    function Px(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
      const Hx = (0, vx.e)(Ex, ox),
        Tx = function(xx) {
          const Ex = xx.getItem(fx);
          return "string" !== typeof Ex ? null : Ex
        }(Ex),
        px = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
        }(Ex);
      let hx;
      return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
          const rx = (0, Kx.Vb)(xx),
            vx = (0, Kx.Vb)(Ex),
            Bx = (0, Kx.Qb)(xx),
            ox = (0, Kx.Qb)(Ex);
          return !(rx !== vx || !Hx) || rx === vx && Bx === ox
        }(Tx, xx, px) ? Hx : (0, rx.g)(), (0, vx.l)(Ex, ox, hx), Ex.setItem(fx, xx),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).removeItem(cx)
        }(Ex), hx
    }
  },
  40438: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Ax,
      d: () => bx
    });
    var Kx = Hx(742),
      rx = Hx(142),
      vx = Hx(992),
      Bx = Hx(738),
      ox = Hx(3698),
      fx = Hx(468),
      cx = Hx(746),
      Tx = Hx(2275),
      px = Hx(1530),
      hx = Hx(6396),
      Px = Hx(113),
      Zx = Hx(799),
      jx = Hx(2185),
      Yx = Hx(771),
      Sx = Hx(40441),
      dx = Hx(42),
      Gx = Hx(1171),
      ux = Hx(2007),
      ax = Hx(1e3),
      Rx = Hx(39996),
      tx = Hx(1646);

    function Ax() {
      var xx, Ex;
      return [...null !== (xx = navigator.languages) && void 0 !== xx ? xx : [null !== (Ex = navigator.language) && void 0 !== Ex ? Ex : "none"], "en-gb"]
    }

    function bx(xx, Ex, Hx, bx, Qx) {
      const nx = (0, Kx.l)(Ex) ? (0, Kx.p)(Ex) : null,
        wx = xx.isLoggedIn() && void 0 !== (0, rx.b)(vx.m, Zx.siteUsed) ? (0, ax.i)() : null,
        {
          review: Dx
        } = (0, tx.c)(),
        Fx = {
          cookies: (0, jx.getAllCookiesForGameNameWithVariation)(Ex),
          isMobile: (0, Px.isMobile)(),
          isUsingCustomGameTexturePack: null !== nx && Qx(nx),
          generalCookies: {
            joinDiscord: !!dx.j.getItem("DiscordPressed"),
            newGo: hx.c,
            ...(0, ux.d)(xx.getMetricsCookies()),
            trafficCode: bx,
            compliance: Px.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Px.getBrowserName)(),
            version: (0, Px.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Px.getPlatformType)(),
            deviceType: (0, Yx.e)()
          },
          isLoggedIn: xx.isLoggedIn(),
          lobbyName: Hx,
          languages: Ax(),
          version: Bx.d,
          siteUsed: Zx.siteUsed,
          subsiteUsed: Zx.subsiteUsed,
          playSessionId: (0, Sx.j)(Ex),
          visitSessionId: (0, Gx.getVisitSessionId)(),
          clientReason: Tx.v.reason,
          budgetBasis: (0, Rx.j)(),
          utcOffsetMinutes: (0, ox.k)(),
          ...null !== px.p && {
            diagClaim: px.p.claimId
          },
          ...null !== wx && {
            webGpuLoss: wx
          },
          ...null !== Dx && {
            review: Dx
          }
        };
      return null !== nx && (0, fx.Tc)(nx) ? (Fx.lobbyName = (0, Kx.h)(nx, (0, Kx.m)(Ex), Hx), {
        roomName: `classic_${cx.f}`,
        joinOptions: Fx
      }) : {
        roomName: Ex,
        joinOptions: Fx
      }
    }
  },
  40474: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(1524);

    function rx(xx) {
      const Ex = Math.round(performance.now());
      if ("finish" === xx.step) {
        const {
          tookMs: Hx,
          ...rx
        } = xx;
        (0, Kx.logClientMeasurement)("wasm_load_ahead", {
          ms: Ex,
          took: Math.round(Hx)
        }, rx)
      } else(0, Kx.logClientMeasurement)("wasm_load_ahead", {
        ms: Ex
      }, xx)
    }
  },
  8873: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => fx,
      h: () => rx,
      j: () => vx,
      k: () => Bx,
      n: () => ox
    });
    const Kx = "cf-";

    function rx(xx) {
      return `${Kx}${xx}`
    }

    function vx(xx) {
      return xx.slice(Kx.length)
    }

    function Bx(xx) {
      return xx.startsWith(rx("game-server-"))
    }

    function ox(xx) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(xx)
    }
    const fx = "ipv6_unsupported"
  },
  40457: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx
    });
    var Kx = Hx(139);

    function rx(xx) {
      var Ex, Hx;
      return null !== (Ex = null === (Hx = (0, Kx.r)(xx)) || void 0 === Hx ? void 0 : Hx.defaultListedVariation) && void 0 !== Ex ? Ex : xx
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);