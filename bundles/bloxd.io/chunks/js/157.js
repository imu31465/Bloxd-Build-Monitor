export const id = 157;
export const ids = [157];
export const modules = {
  9408: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      f: () => Dp
    });
    var Zp = gp(106);
    const Tp = "AW-16469618203",
      zp = !(0, Zp.isMobileApp)();

    function Op() {
      zp && window.gtag("config", Tp)
    }

    function Dp() {
      zp && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Tp}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41261: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp,
      h: () => Op,
      l: () => Dp
    });
    let Zp = !1;
    const Tp = [];

    function zp() {
      return Zp
    }

    function Op(pp) {
      if (Zp === pp) return !1;
      Zp = pp;
      for (const op of Tp) op();
      return !0
    }

    function Dp(pp) {
      Tp.push(pp)
    }
  },
  41244: (pp, op, gp) => {
    gp.d(op, {
      d: () => Dp,
      h: () => Op,
      i: () => ap
    });
    var Zp = gp(41246);
    let Tp = 0;
    const zp = new Set;

    function Op(pp) {
      Tp++;
      const op = (0, Zp.f)(),
        gp = () => {
          if (op(), Tp--, 0 === Tp)
            for (const pp of [...zp]) pp()
        };
      return pp.then(gp, gp), pp
    }

    function Dp() {
      return Tp > 0
    }

    function ap(pp) {
      return new Promise((op => {
        let gp = !1;
        const Zp = () => {
            gp || (gp = !0, clearTimeout(Op), zp.delete(Zp), setTimeout(op, 0))
          },
          Op = setTimeout(Zp, pp);
        0 !== Tp ? zp.add(Zp) : Zp()
      }))
    }
  },
  41227: (pp, op, gp) => {
    gp.d(op, {
      e: () => Op,
      i: () => zp
    });
    const Zp = 2;

    function Tp(pp) {
      var op;
      return !0 !== (null === pp || void 0 === pp ? void 0 : pp.saveData) && !/2g$/.test(null !== (op = null === pp || void 0 === pp ? void 0 : pp.effectiveType) && void 0 !== op ? op : "")
    }

    function zp() {
      return Tp(navigator.connection)
    }

    function Op(pp) {
      return function(pp, op, gp) {
        return void 0 !== pp && Tp(pp) && "cellular" !== pp.type && (gp || void 0 !== op && op > 0 && op <= Zp)
      }(navigator.connection, navigator.hardwareConcurrency, pp)
    }
  },
  41224: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      loadCharacterCustomisationUI: () => co,
      loadCharacterPreview: () => Go,
      loadGameAheadOfCode: () => Wo,
      matchmakeAndPlay: () => uo,
      matchmakeForAhead: () => Oo,
      setUpGame: () => wo
    });
    var Zp = gp(1571),
      Tp = gp(762),
      zp = gp(18),
      Op = gp(6898),
      Dp = gp(41227),
      ap = gp(1050),
      Bp = gp(6298),
      Ip = gp(5604),
      lp = gp(5614),
      bp = gp(5574),
      jp = gp(5626);
    var qp = gp(106),
      Cp = gp(33),
      ip = gp(5617);
    const Up = "shaderPackListingCheckedAt",
      rp = 36e5;
    var dp = gp(776),
      Vp = gp(430),
      vp = gp(9096),
      Sp = gp(421),
      Rp = gp(41252),
      Fp = gp(20),
      Ap = gp(1549),
      yp = gp(2425),
      sp = gp(2233),
      Jp = gp(2470),
      Lp = gp(5843),
      kp = gp(1803),
      Mp = gp(1817),
      np = gp(2011),
      Xp = gp(1531),
      mp = gp(41232),
      Wp = gp(9088),
      cp = gp(2318),
      Gp = gp(9408),
      wp = gp(6240),
      Pp = gp(12016),
      Hp = gp(41244),
      Yp = gp(12023),
      xp = gp(937),
      Qp = gp(1036),
      Ep = gp(12007),
      hp = gp(1780),
      tp = gp(2389);
    const ep = {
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
      fp = new Set([...Wp.c, "seat_timeout"]);

    function Kp(pp, op) {
      if (!pp.isError() || op.direct || op.review) return null;
      const {
        code: gp,
        debugResult: Zp
      } = pp.asError(), {
        Qo: zp,
        gameRefused: Op,
        rematch: Dp,
        gameServerUnreachable: ap,
        joinFailure: Bp,
        error: Ip
      } = Zp;
      return !0 === zp || !0 === Op || !0 === Dp ? null : gp === Tp.o.REQUEST_TO_MATCHMAKING ? (0, tp.f)(Ip) && !op.updateRejoin && !0 !== Zp.serverWaitEnded ? "matchmake" : null : gp !== Tp.o.CONNECT_TO_GAME_SERVER || void 0 === Bp ? null : "refused" === Bp.at ? Bp.code === xp.d.lobbyIsFull.code && op.quickPlay ? "place_gone" : null : void 0 !== ap && fp.has(Bp.at) ? "timedOut" === ap ? "timeout" : "network" : null
    }
    const Np = {
      readFlag: () => (0, hp.i)(Qp.b, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: Wp.f,
      reportFailure: Ep.f,
      reportOutcome: yp.t,
      now: () => performance.now()
    };
    async function po(pp, op, gp) {
      var Zp;
      let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Np;
      const zp = await pp(!1),
        Op = Kp(zp, op);
      if (null === Op || !0 === (null === (Zp = op.matchmadeAgain) || void 0 === Zp ? void 0 : Zp.call(op))) return zp;
      Tp.reportFailure(zp);
      const Dp = Tp.now();
      if (!await async function(pp, op, gp, Zp) {
          const {
            route: Tp
          } = gp;
          if (op.aborted || gp.pageHidden() || Tp.holdsAlias() || Tp.aliasFailurePending() || !Tp.hasAutoRetry()) return !1;
          let zp = await gp.readFlag();
          if (!1 === zp || op.aborted) return !1;
          if (!await Tp.waitToRetry(op) || gp.pageHidden()) return !1;
          if (null === zp) {
            if (zp = await gp.readFlag(), op.aborted) return !1;
            null === zp && gp.reportOutcome(ep[pp].unreadable, gp.now() - Zp)
          }
          return !0 === zp && !gp.pageHidden() && Tp.takeAutoRetry()
        }(Op, gp, Tp, Dp)) return zp;
      console.log(`Joining again after a ${Op} failure`);
      const ap = await pp(!0);
      return gp.aborted ? ap.isError() ? zp : ap : ap.isError() && !(0, Ep.c)(ap.asError().debugResult) ? ap : (Tp.reportOutcome(ap.isError() ? ep[Op].failed : ep[Op].ok, Tp.now() - Dp), ap.isError() && function(pp, op) {
        return null !== Kp(pp, {
          ...op,
          updateRejoin: !1
        }) || !0 === pp.asError().debugResult.rematch
      }(ap, op) ? zp : ap)
    }

    function oo(pp) {
      null !== pp && Wp.f.afterAliasJoinLeft(performance.now() - pp)
    }

    function go() {
      return Zp.b.errorWithCode("Left the game while it loaded", Tp.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Qo: !0
      })
    }

    function Zo(pp, op, gp, Zp, Tp) {
      const zp = To(pp);
      !(0, dp.G)(zp) && (0, wp.g)() && np.d.getLobbyKnownPlayers(gp, op, zp).then((pp => {
        !0 !== (null === Zp || void 0 === Zp ? void 0 : Zp.aborted) && (0, wp.j)(pp.knownPlayers, Tp)
      })).catch((pp => {
        console.warn("Couldn't read the lobby's friends and network players", pp), !0 !== (null === Zp || void 0 === Zp ? void 0 : Zp.aborted) && (0, wp.j)([], Tp)
      }))
    }

    function To(pp) {
      return pp instanceof Vp.h ? pp.getLobbyName() : pp
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const zo = 1e4;

    function Oo(pp, op, gp, zp) {
      let Op = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Dp = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Op,
        ap = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Bp = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, sp.k)();
      const Ip = performance.now();
      return (0, Hp.h)(async function(pp, op, gp, zp) {
        let Op = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Dp = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          ap = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Bp = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, dp.G)(pp) && !(pp instanceof Vp.h) && pp.length > Sp.E) return console.error("Invalid lobby ID:", pp), Zp.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", Tp.o.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Ip = (0, wp.d)(Op);
        const lp = () => {
          (0, wp.f)(Ip) && (0, wp.d)(Dp)
        };
        ap && Zo(pp, op, gp, zp, Ip);
        return await np.d.matchmakePlayer(gp, pp, op, (0, mp.b)(), Bp, (0, Mp.j)()).then((Tp => {
          if (!1 === Tp.succeeded) return lp(), (0, Yp.e)(Tp.failReason, Tp.retryAfterMs);
          const {
            gameServerHost: Op,
            lobbyName: Dp,
            gameNameWithVariation: Bp
          } = Tp, bp = To(pp);
          if (void 0 !== Tp.knownPlayers || (0, dp.G)(bp)) {
            var jp;
            (0, wp.j)(null !== (jp = Tp.knownPlayers) && void 0 !== jp ? jp : [], Ip)
          } else {
            ((0, Sp.db)(bp) !== (0, Sp.db)(Dp) || !(0, Sp.u)(Dp) && (0, Rp.e)(Bp) !== (0, Rp.e)(op)) && !0 !== (null === zp || void 0 === zp ? void 0 : zp.aborted) && (0, wp.f)(Ip) ? (Ip = (0, wp.d)(), Zo(Dp, Bp, gp, zp, Ip)) : !ap && !0 !== (null === zp || void 0 === zp ? void 0 : zp.aborted) && (0, wp.f)(Ip) && Zo(pp, op, gp, zp, Ip)
          }
          const qp = Do(Wp.f.hostFor(Op));
          return qp.isError() ? (lp(), qp.asError().forward()) : Zp.b.value({
            endpoint: qp.getValue(),
            gameNameWithVariation: Bp,
            lobbyName: Dp
          })
        })).catch((pp => (console.error("Bad response from the matchmaking server:", pp), lp(), (0, Yp.f)(pp))))
      }(pp, op, gp, zp, Dp, Op, ap, Bp).then((pp => ({
        result: pp,
        at: performance.now(),
        askedAt: Ip
      }))))
    }

    function Do(pp) {
      const op = Xp.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(pp);
      return op.isError() ? Zp.b.errorWithCode(op.asError().message, Tp.o.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : Zp.b.value(op.getValue())
    }
    window.leaveGame = () => {
      (0, Mp.m)("/")
    };
    var ao = gp(2637),
      Bo = gp(432),
      Io = gp(41261),
      bo = gp(2353),
      jo = gp(2147),
      qo = gp(2573);

    function Co() {
      return !1 !== ao.d.get("canCustomiseChar")
    }
    let io = !1;
    var Uo = gp(6900),
      ro = gp(1574),
      Vo = gp(961),
      vo = gp(41265),
      So = gp(1730),
      Ro = gp(11992);
    let Fo = !1;

    function Ao() {
      return {
        joinStarted: Op.d,
        language: ro.f.get().getCurrentLanguageCode()
      }
    }

    function yo() {
      return new Promise((pp => {
        (0, Uo.r)(pp)
      }))
    }

    function so() {
      (0, Op.d)() || (0, Ro.loadWasmPlayAhead)().catch((pp => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", pp)
      }))
    }

    function Jo(pp) {
      Fo || (0, vo.c)({
        step: "skip",
        reason: pp
      })
    }

    function Lo() {
      (0, Op.d)() ? Jo("join_first"): (0, Ro.importClientLoad)().then((async pp => {
        if ((0, Op.d)()) return void Jo("join_first");
        Fo = !0, (0, So.r)("prefetch");
        const op = pp.startLoadAheadOfJoin(Ao());
        (0, Vo.d)((() => {
          (0, Op.d)() || pp.probeWebgl2AheadOfJoin()
        })), await op, (0, Vo.d)(so)
      }), (pp => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", pp), Jo("chunk_failed")
      }))
    }
    var ko = gp(6194),
      Mo = gp(1314),
      no = gp(1446);

    function Xo() {
      no.userContextManager.getCurrentUserContext().then((pp => {
        pp.markTrafficCodeWanted()
      }), (() => {}))
    }
    let mo = null;

    function Wo(pp, op) {
      (mo ??= (0, hp.i)(Qp.q).then((pp => !0 === pp), (() => !1)), mo).then((async gp => {
        if (!gp || !op()) return;
        const Zp = await (0, Ro.loadWasmPlay)();
        op() && Zp.loadGameAheadOfCode(pp, op)
      })).catch((() => {}))
    }

    function co() {
      return Promise.all([gp.e(277), gp.e(284)]).then((() => gp(54565)))
    }

    function Go() {
      return gp.e(277).then((() => gp(54572)))
    }
    async function wo() {
      return await async function() {
        if ((0, Uo.f)()) {
          if ((0, Dp.i)()) try {
            await (0, Uo.n)("wasm loads ahead");
            const pp = await (0, Ro.importClientLoad)();
            Fo = !0, await Promise.race([pp.startLoadAheadOfJoin(Ao()), yo()]), await (0, Uo.n)("wasm previews");
            const {
              pagePreviews: op
            } = await Promise.all([gp.e(199), gp.e(104), gp.e(119), gp.e(273), gp.e(292), gp.e(179), gp.e(125), gp.e(270), gp.e(271), gp.e(107), gp.e(56), gp.e(178), gp.e(295), gp.e(82)]).then((() => gp(54578)));
            op().prefetch((0, Uo.f)() ? Uo.n : void 0)
          } catch (pp) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", pp)
          }
          await yo()
        }
      }(), (0, Ro.loadWasmPreviews)()
    }
    io || (io = !0, document.addEventListener("keydown", (pp => {
      ! function(pp, op) {
        var gp, Zp, Tp;
        if (!zp.b.get("isKeydownEnabled") || pp.repeat || (0, bo.b)(pp)) return;
        if ("Escape" !== pp.key && (0, bo.d)(pp.target)) return;
        const Op = pp.code;
        "Escape" === pp.key ? (0, jo.k)(pp) : null !== (gp = qo.x.OpenSettings) && void 0 !== gp && gp.includes(Op) ? (0, jo.Q)(pp, Bo.t.SETTINGS) : null !== (Zp = qo.x.OpenCharacterCustomization) && void 0 !== Zp && Zp.includes(Op) ? (0, Io.e)() || (0, jo.Q)(pp, Bo.t.CUSTOMISATION, op()) : null !== (Tp = qo.x.ShowDebugOverlay) && void 0 !== Tp && Tp.includes(Op) && zp.b.set({
          showDebugOverlay: !zp.b.get("showDebugOverlay")
        })
      }(pp, Co)
    }))), (0, Dp.i)() ? (0, So.f)((() => {
      (0, Bp.g)(Lo)
    })) : Jo("save_data");
    const Po = zp.b.get("router");
    null === Po ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function pp(op) {
        if ((0, Mo.f)(op.state.location.pathname)) return Xo(), void(0, Ro.loadWasmPlay)().catch((() => {}));
        const gp = op.subscribe((Zp => {
          (0, Mo.f)(Zp.location.pathname) && (gp(), Xo(), (0, ko.f)().then((() => {
            pp(op)
          })))
        }))
      }(Po),
      function() {
        const {
          canUseShaderPacks: pp
        } = qp.featureFlags.settings;
        var op, Zp;
        (0, lp.j)(pp) && !(0, lp.h)(pp) && (op = Cp.j.getItem(Up), Zp = Date.now(), "number" !== typeof op || Zp < op || Zp - op >= rp) && (0, Bp.g)((() => {
          (async function() {
            if ("landingPage" !== zp.b.get("gameState")) return;
            const pp = await (0, ip.c)();
            if (void 0 === (null === pp || void 0 === pp ? void 0 : pp.listing)) return;
            Cp.j.setItem(Up, Date.now());
            const {
              followListingUpdates: op
            } = await Promise.all([gp.e(104), gp.e(176), gp.e(175), gp.e(173)]).then((() => gp(54575)));
            await op(pp, pp.listing) || Cp.j.removeItem(Up)
          })().catch((pp => {
            console.error("Failed to check the shader pack listing for an update", pp)
          }))
        }))
      }(), bp.shaderPackPage.prefetchHint() && (0, Dp.i)() && (0, Bp.g)((() => {
        (0, Op.d)() || (0, Ip.e)() || (0, jp.shaderPackPresetTestUndecided)() || (0, jp.shaderPackPresetTestLeftHere)() || (0, ap.e)() || ((0, lp.b)(!0), bp.shaderPackPage.loadAhead().finally((() => {
          (0, lp.b)(!1)
        })))
      }));
    const Ho = function(pp) {
      const op = function(pp) {
        return async function(op, gp, zp, Op, Dp, ap, Bp) {
          let {
            retrying: Ip,
            state: lp
          } = op;
          const bp = Ip ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let jp, qp = performance.now();
          ap.addEventListener("abort", (() => {
            (0, wp.d)()
          }), {
            once: !0
          });
          const {
            serverWait: Cp
          } = lp, ip = function() {
            let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Oo(gp, zp, Dp, ap, pp, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, dp.G)(Op)) {
            if (ap.aborted) return go();
            const pp = gp instanceof Vp.h || Ip ? null : (0, Pp.j)((0, Pp.f)(gp, zp));
            let op = await (null !== pp && void 0 !== pp ? pp : ip(!1, Ip)),
              Zp = null === pp ? op : null;
            if (null !== pp && performance.now() - op.at > zo && !ap.aborted) {
              const pp = await ip(!0);
              Zp = pp, pp.result.isError() && !op.result.isError() || (op = pp)
            }
            const Tp = await (0, Yp.k)(op, (pp => ip(!1, !1, !0, pp)), Cp);
            if (null === Tp) return go();
            Tp !== op && (Zp = Tp), null !== Zp && (null === bp || void 0 === bp || bp.markAnswer("own", Zp)), op = Tp;
            const Op = op.result;
            if (qp = op.at, ap.aborted || Lp.g.matchmakingEnded(Op.isError() ? null : op.at), Op.isError()) {
              const pp = Op.asError();
              return console.log("Join room did not succeed, reason:", pp.message), pp.forward()
            }
            jp = Op.getValue(), Wp.f.afterMatchmade(jp.endpoint)
          } else {
            Lp.g.skipPlayWait(), Zo(gp, zp, Dp, ap, (0, wp.d)());
            const pp = Do(Op.replace("https://", "").replace("http://", ""));
            if (pp.isError()) return pp.asError().forward();
            jp = {
              endpoint: pp.getValue(),
              gameNameWithVariation: zp,
              lobbyName: gp instanceof Vp.h ? gp.getLobbyName() : gp
            }
          }
          if (ap.aborted) return go();
          console.log(`Connecting to ${jp.gameNameWithVariation} in lobby ${jp.lobbyName} on game server ${jp.endpoint}`), Fp.e.Zl("matchmakeAndPlayStepCompleted", {
            step: Tp.o.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, yp.m)((0, dp.G)(Op) ? bp : null), lp.loadStartMarked || (Jp.d.markGameLoadStart((0, cp.f)()), lp.loadStartMarked = !0), (0, Mp.o)({
            websocketUrl: jp.endpoint,
            gameNameWithVariation: jp.gameNameWithVariation,
            lobbyName: jp.lobbyName
          }), Fp.e.Zl("loadingScreenState", "loadingPage:loadingGame");
          const Up = async () => {
            const pp = await async function(pp, op, gp) {
              const Zp = await (0, Yp.k)(await pp(!1, !1), (op => pp(!0, op)), gp);
              if (null === Zp) return go();
              const Tp = Zp.result;
              if (!Tp.isError() && !op.aborted) {
                const {
                  endpoint: pp,
                  gameNameWithVariation: op,
                  lobbyName: gp
                } = Tp.getValue();
                (0, Mp.o)({
                  websocketUrl: pp,
                  gameNameWithVariation: op,
                  lobbyName: gp
                })
              }
              return Tp
            }(((pp, op) => ip(!1, !0, pp, op)), ap, Cp);
            return pp.isError() || (jp = pp.getValue(), qp = performance.now()), pp
          }, rp = !(0, dp.G)(Op), Sp = op => pp({
            place: jp,
            userContext: Dp,
            direct: rp,
            matchedAt: qp,
            rematch: Up
          }, op), Rp = () => (0, vp.j)(new URL(jp.endpoint).hostname), sp = Rp() ? performance.now() : null, np = rp ? {
            result: await Sp(ap),
            blockedAt: null,
            failureChecked: !1
          } : await async function(pp, op, gp) {
            const Zp = new Ap.b(gp),
              Tp = new AbortController;
            let zp = null,
              Op = !1,
              Dp = null;
            const ap = Wp.f.checkStalledJoin(pp, Tp.signal, (() => Op)).then((pp => {
              Dp = pp, "blocked" === pp && (zp = performance.now(), Zp.controller.abort())
            }));
            try {
              const pp = await op(Zp.signal);
              return Op = pp.isError() && void 0 !== pp.asError().debugResult.gameServerUnreachable, Tp.abort(), Op && await ap, {
                result: pp,
                blockedAt: zp,
                failureChecked: "reported" === Dp
              }
            } finally {
              Tp.abort(), Zp.unfollow()
            }
          }(jp.endpoint, Sp, ap);
          let Xp = null !== sp && void 0 !== sp ? sp : np.blockedAt,
            mp = np.result;
          const Hp = () => null === Xp ? null : performance.now() - Xp,
            xp = mp.isError() && !0 === mp.asError().debugResult.rematch,
            Qp = xp && !Ip;
          let Ep = null;
          if (!mp.isError() || rp || ap.aborted || xp || null !== np.blockedAt || np.failureChecked || (Ep = await Wp.f.afterJoinFailed(jp.endpoint, mp.asError().debugResult, Hp())), mp.isError() && !rp && ("reroute" === Ep || !ap.aborted && (Qp || null !== np.blockedAt))) {
            if (xp || (Xp ??= performance.now(), Fp.e.Zl("gameServerRouteSwitched")), ap.aborted) return oo(Xp), go();
            console.log("Matchmaking again"), lp.matchmadeAgain = !0;
            const pp = await Up();
            if (pp.isError()) return pp.asError().forward();
            if (ap.aborted) return oo(Xp), go();
            mp = await Sp(ap), Ep = null, !mp.isError() || ap.aborted || xp && !Rp() || (Ep = await Wp.f.afterJoinFailed(jp.endpoint, mp.asError().debugResult, Hp()))
          }
          if (mp.isError() && "retry" === Ep && !ap.aborted && Wp.f.takeAutoRetry()) {
            if (!await Wp.f.waitToRetry(ap)) return go();
            console.log("Joining through Cloudflare again"), lp.matchmadeAgain = !0;
            const pp = await Up();
            if (ap.aborted) return go();
            if (pp.isError()) return Wp.f.afterAutoRetryFailed(null), mp.asError().forward();
            if (mp = await Sp(ap), mp.isError() && !ap.aborted) {
              const pp = mp.asError().debugResult;
              await Wp.f.afterJoinFailed(jp.endpoint, pp, null), Wp.f.afterAutoRetryFailed(pp)
            } else if (!mp.isError()) {
              var hp;
              Wp.f.afterAutoRetryJoined(null !== (hp = Hp()) && void 0 !== hp ? hp : 0)
            }
          }
          return mp.isError() ? (!0 === mp.asError().debugResult.Qo && ap.aborted && oo(Xp), mp.asError().forward()) : (Wp.f.afterJoined(jp.endpoint), Fp.e.Zl("joinedGame", {
            gameNameWithVariation: jp.gameNameWithVariation,
            lobbyName: jp.lobbyName
          }), (0, kp.Z)(), (0, Gp.f)(), Zp.b.value({
            gameNameWithVariation: jp.gameNameWithVariation,
            lobbyName: jp.lobbyName
          }))
        }
      }(pp);
      return function() {
        for (var pp = arguments.length, gp = new Array(pp), Zp = 0; Zp < pp; Zp++) gp[Zp] = arguments[Zp];
        const [Tp, , zp, , Op, Dp] = gp, ap = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Yp.d(Op, (pp => {
            Fp.e.Zl("waitingForServer", pp)
          }))
        };
        return po((pp => op({
          retrying: pp,
          state: ap
        }, ...gp)), {
          direct: !(0, dp.G)(zp),
          quickPlay: (0, dp.G)(Tp),
          updateRejoin: Dp,
          review: (0, Mp.j)(),
          matchmadeAgain: () => ap.matchmadeAgain
        }, Op)
      }
    }((async function(pp, op) {
      let {
        place: gp,
        userContext: zp,
        direct: Op,
        matchedAt: Dp,
        rematch: ap
      } = pp;
      const Bp = Op ? 1 / 0 : Dp;
      let Ip;
      try {
        Ip = await (0, Ro.loadWasmPlay)()
      } catch (lp) {
        return console.error("The wasm client did not load:", lp), (0, Mp.o)({
          websocketUrl: null
        }), Zp.b.errorWithCode(String(lp), Tp.o.CONNECT_TO_GAME_SERVER, {
          error: lp,
          severity: op.aborted ? "low" : "medium",
          Qo: op.aborted
        })
      }
      return Ip.playWasmGame({
        userContext: zp,
        place: gp,
        matchedAt: Bp,
        rematch: ap
      }, op)
    }));

    function uo() {
      return (0, Ro.loadWasmPlay)().catch((() => {})), Ho(...arguments)
    }
  },
  9088: (pp, op, gp) => {
    gp.d(op, {
      c: () => Ip,
      f: () => jp
    });
    var Zp = gp(9096),
      Tp = gp(33),
      zp = gp(848),
      Op = gp(1549),
      Dp = gp(2478),
      ap = gp(9091),
      Bp = gp(2425);
    const Ip = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      lp = "gameServerRoute";
    async function bp(pp) {
      if (!pp.ok) {
        const op = await pp.text().catch((() => ""));
        return 403 === pp.status && op === Zp.c ? "ipv6Refused" : "other"
      }
      const op = await pp.json().catch((() => null));
      return "object" === typeof op && null !== op && Number.isFinite(op.version) ? "ours" : "other"
    }
    const jp = new class {
      constructor(pp) {
        this.deps = pp, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(pp) {
        return (0, Zp.m)(pp) && this.holdsAlias() ? (0, Zp.e)(pp) : pp
      }
      async afterJoinFailed(pp, op) {
        let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Tp = new URL(pp).hostname;
        return (0, Zp.j)(Tp) ? await this.afterAliasJoinFailed(Tp, op, gp) : void 0 !== op.gameServerUnreachable && this.checksJoinsTo(Tp) && this.settle(await this.check(Tp)) ? "reroute" : null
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
      async waitToRetry(pp) {
        const op = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(op, pp).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(pp) {
        this.deps.enabled && this.deps.bl("game_server_route", "cf_retry_joined", pp)
      }
      afterAutoRetryFailed(pp) {
        if (!this.deps.enabled) return;
        if (null === pp) return void this.deps.bl("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: op
        } = pp;
        void 0 === op ? this.deps.bl("game_server_route", "cf_retry_failed:other", 0) : "refused" === op.at ? this.deps.bl("game_server_route", "cf_retry_failed:refused", op.code) : this.deps.bl("game_server_route", `cf_retry_failed:${op.at}`, op.code)
      }
      afterMatchmade(pp) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const op = (0, Zp.j)(new URL(pp).hostname);
        this.deps.bl("game_server_route", op ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(pp, op, gp) {
        const Zp = new URL(pp).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(Zp) || !await this.deps.seatLegs.whenSlow(op)) return null;
        const Tp = this.deps.seatLegs.answered,
          zp = await this.check(Zp);
        return gp() ? this.settle(zp) ? "blocked" : "reported" : "blocked" !== zp.outcome || op.aborted || this.deps.seatLegs.answered !== Tp ? null : (this.settle(zp), "blocked")
      }
      afterAliasJoinLeft(pp) {
        this.deps.enabled && this.deps.bl("game_server_route", "cf_join_left", pp)
      }
      afterJoined(pp) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const op = new URL(pp).hostname,
          gp = (0, Zp.j)(op);
        if (gp) this.deps.bl("game_server_route", "cf_join", 0);
        else if (!(0, Zp.m)(op) || this.deps.random() >= .01) return;
        const Tp = gp ? (0, Zp.f)(op) : op;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(Tp, "direct", "direct_failed"), await this.reportRtt((0, Zp.e)(Tp), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(pp, op, gp) {
        var Zp;
        let {
          gameServerUnreachable: Tp,
          joinFailure: zp
        } = op;
        return void 0 === zp ? null : "refused" === zp.at ? (this.deps.bl("game_server_route", "cf_join_refused", zp.code), null) : (this.deps.bl("game_server_route", `cf_join_failed:${zp.at}`, zp.code), null !== gp && this.deps.bl("game_server_route", "cf_failed_since_route", gp), this.aliasFailedAt = this.deps.now(), void 0 === Tp ? null : "cloudflare" === (null === (Zp = this.stored()) || void 0 === Zp ? void 0 : Zp.route) && "ours" === (await this.probeHost(pp)).answer ? "cloudflare" === this.heldRoute() && Ip.has(zp.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(pp) {
        return (0, Zp.m)(pp) && "direct" !== this.heldRoute()
      }
      settle(pp) {
        let {
          outcome: op,
          cfMs: gp
        } = pp;
        return this.deps.bl("game_server_route", op, gp), "blocked" === op && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(pp) {
        const op = this.probeHost((0, Zp.e)(pp));
        if ("none" !== (await this.probeHost(pp)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: gp,
          ms: Tp
        } = await op;
        return "ours" !== gp && "ipv6Refused" !== gp ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(pp)).answer ? {
          outcome: "direct_reachable",
          cfMs: Tp
        } : {
          outcome: "ipv6Refused" === gp ? "blocked_ipv6" : "blocked",
          cfMs: Tp
        }
      }
      async reportRtt(pp, op, gp) {
        const Zp = "ours" === (await this.probeHost(pp)).answer ? await this.probeHost(pp) : null;
        "ours" === (null === Zp || void 0 === Zp ? void 0 : Zp.answer) ? this.deps.bl("game_server_rtt", op, Zp.ms): this.deps.bl("game_server_rtt", gp, 0)
      }
      probeHost(pp) {
        return this.deps.probe(`https://${pp}/version`, 8e3)
      }
      stored() {
        return function(pp) {
          if ("object" !== typeof pp || null === pp) return null;
          const {
            route: op,
            until: gp
          } = pp;
          return "cloudflare" !== op && "direct" !== op || "number" !== typeof gp ? null : {
            route: op,
            until: gp
          }
        }(this.deps.storage.getItem(lp))
      }
      heldRoute() {
        const pp = this.stored();
        return null !== pp && pp.until > this.deps.now() ? pp.route : null
      }
      store(pp) {
        this.deps.storage.setItem(lp, pp)
      }
    }({
      storage: Tp.j,
      probe: async function(pp, op) {
        const gp = performance.now(),
          Zp = await (0, Op.p)(pp, {
            cache: "no-store"
          }, op, (async pp => {
            const op = Math.round(performance.now() - gp);
            return {
              answer: await bp(pp),
              ms: op
            }
          }));
        return null !== Zp && void 0 !== Zp ? Zp : {
          answer: "none",
          ms: 0
        }
      },
      bl: Bp.F,
      enabled: !(0, zp.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: pp => new Promise((op => {
        setTimeout(op, pp)
      })),
      sleep: Dp.d,
      seatLegs: ap.h
    })
  },
  41241: (pp, op, gp) => {
    gp.d(op, {
      b: () => bp,
      e: () => Ip,
      f: () => jp,
      h: () => lp
    });
    var Zp = gp(441),
      Tp = gp(1184),
      zp = gp(1274),
      Op = gp(33);
    const Dp = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      ap = "playSessionGameNameWithVariation",
      Bp = "wasMatchmakePlayer";

    function Ip() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
      (0, zp.h)(pp, Dp)
    }

    function lp() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).setItem(Bp, !0)
    }

    function bp() {
      let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n;
      return (0, zp.b)(pp, Dp)
    }

    function jp(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Op.n;
      const gp = (0, zp.b)(op, Dp),
        Ip = function(pp) {
          const op = pp.getItem(ap);
          return "string" !== typeof op ? null : op
        }(op),
        lp = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).getItem(Bp)
        }(op);
      let bp;
      return bp = null !== gp && null !== Ip && (0, zp.e)(op, Dp) && function(pp, op, gp) {
          const Tp = (0, Zp.Ob)(pp),
            zp = (0, Zp.Ob)(op),
            Op = (0, Zp.Lb)(pp),
            Dp = (0, Zp.Lb)(op);
          return !(Tp !== zp || !gp) || Tp === zp && Op === Dp
        }(Ip, pp, lp) ? gp : (0, Tp.g)(), (0, zp.l)(op, Dp, bp), op.setItem(ap, pp),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Op.n).removeItem(Bp)
        }(op), bp
    }
  },
  41232: (pp, op, gp) => {
    gp.d(op, {
      b: () => Fp,
      f: () => Ap
    });
    var Zp = gp(792),
      Tp = gp(133),
      zp = gp(1077),
      Op = gp(784),
      Dp = gp(3917),
      ap = gp(441),
      Bp = gp(798),
      Ip = gp(2453),
      lp = gp(1689),
      bp = gp(6639),
      jp = gp(106),
      qp = gp(848),
      Cp = gp(2348),
      ip = gp(828),
      Up = gp(41241),
      rp = gp(33),
      dp = gp(1265),
      Vp = gp(2160),
      vp = gp(1086),
      Sp = gp(40831),
      Rp = gp(1817);

    function Fp() {
      var pp, op;
      return [...null !== (pp = navigator.languages) && void 0 !== pp ? pp : [null !== (op = navigator.language) && void 0 !== op ? op : "none"], "En-GB"]
    }

    function Ap(pp, op, gp, Ap, yp) {
      const sp = (0, Zp.l)(op) ? (0, Zp.t)(op) : null,
        Jp = pp.isLoggedIn() && void 0 !== (0, Tp.b)(zp.n, qp.siteUsed) ? (0, vp.h)() : null,
        {
          review: Lp
        } = (0, Rp.b)(),
        kp = {
          cookies: (0, Cp.getAllCookiesForGameNameWithVariation)(op),
          isMobile: (0, jp.isMobile)(),
          isUsingCustomGameTexturePack: null !== sp && yp(sp),
          generalCookies: {
            joinDiscord: !!rp.j.getItem("DiscordPressed"),
            newGo: bp.d,
            ...(0, Vp.f)(pp.getMetricsCookies()),
            trafficCode: Ap,
            compliance: jp.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, jp.getBrowserName)(),
            version: (0, jp.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, jp.getPlatformType)(),
            deviceType: (0, ip.e)()
          },
          isLoggedIn: pp.isLoggedIn(),
          lobbyName: gp,
          languages: Fp(),
          version: Op.e,
          siteUsed: qp.siteUsed,
          subsiteUsed: qp.subsiteUsed,
          playSessionId: (0, Up.f)(op),
          visitSessionId: (0, dp.getVisitSessionId)(),
          clientReason: Ip.l.reason,
          budgetBasis: (0, Sp.j)(),
          utcOffsetMinutes: (0, Dp.h)(),
          ...null !== lp.m && {
            diagClaim: lp.m.claimId
          },
          ...null !== Jp && {
            webGpuLoss: Jp
          },
          ...null !== Lp && {
            review: Lp
          }
        };
      return null !== sp && (0, ap.Kc)(sp) ? (kp.lobbyName = (0, Zp.h)(sp, (0, Zp.s)(op), gp), {
        roomName: `classic_${Bp.c}`,
        joinOptions: kp
      }) : {
        roomName: op,
        joinOptions: kp
      }
    }
  },
  41265: (pp, op, gp) => {
    gp.d(op, {
      c: () => Tp
    });
    var Zp = gp(1682);

    function Tp(pp) {
      const op = Math.round(performance.now());
      if ("finish" === pp.step) {
        const {
          tookMs: gp,
          ...Tp
        } = pp;
        (0, Zp.logClientMeasurement)("wasm_load_ahead", {
          ms: op,
          took: Math.round(gp)
        }, Tp)
      } else(0, Zp.logClientMeasurement)("wasm_load_ahead", {
        ms: op
      }, pp)
    }
  },
  9096: (pp, op, gp) => {
    gp.d(op, {
      c: () => ap,
      e: () => Tp,
      f: () => zp,
      j: () => Op,
      m: () => Dp
    });
    const Zp = "cf-";

    function Tp(pp) {
      return `${Zp}${pp}`
    }

    function zp(pp) {
      return pp.slice(Zp.length)
    }

    function Op(pp) {
      return pp.startsWith(Tp("game-server-"))
    }

    function Dp(pp) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(pp)
    }
    const ap = "ipv6_unsupported"
  },
  41252: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(129);

    function Tp(pp) {
      var op, gp;
      return null !== (op = null === (gp = (0, Zp.o)(pp)) || void 0 === gp ? void 0 : gp.defaultListedVariation) && void 0 !== op ? op : pp
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);