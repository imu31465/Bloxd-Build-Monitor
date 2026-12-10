export const id = 87;
export const ids = [87];
export const modules = {
  8870: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf,
      c: () => Ef
    });
    var bf = If(99);
    const ef = "AW-16469618203",
      Lf = !(0, bf.isMobileApp)();

    function nf() {
      Lf && window.gtag("config", ef)
    }

    function Ef() {
      Lf && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${ef}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  40284: (ff, tf, If) => {
    If.d(tf, {
      b: () => Lf,
      f: () => nf,
      i: () => Ef
    });
    let bf = !1;
    const ef = [];

    function Lf() {
      return bf
    }

    function nf(ff) {
      if (bf === ff) return !1;
      bf = ff;
      for (const tf of ef) tf();
      return !0
    }

    function Ef(ff) {
      ef.push(ff)
    }
  },
  40272: (ff, tf, If) => {
    If.d(tf, {
      c: () => nf,
      f: () => Lf,
      h: () => Ef
    });
    let bf = 0;
    const ef = new Set;

    function Lf(ff) {
      bf++;
      const tf = () => {
        if (bf--, 0 === bf)
          for (const ff of [...ef]) ff()
      };
      return ff.then(tf, tf), ff
    }

    function nf() {
      return bf > 0
    }

    function Ef(ff) {
      return new Promise((tf => {
        let If = !1;
        const Lf = () => {
            If || (If = !0, clearTimeout(nf), ef.delete(Lf), setTimeout(tf, 0))
          },
          nf = setTimeout(Lf, ff);
        0 !== bf ? ef.add(Lf) : Lf()
      }))
    }
  },
  40257: (ff, tf, If) => {
    If.d(tf, {
      e: () => nf,
      h: () => Lf
    });
    const bf = 2;

    function ef(ff) {
      var tf;
      return !0 !== (null === ff || void 0 === ff ? void 0 : ff.saveData) && !/2g$/.test(null !== (tf = null === ff || void 0 === ff ? void 0 : ff.effectiveType) && void 0 !== tf ? tf : "")
    }

    function Lf() {
      return ef(navigator.connection)
    }

    function nf() {
      return ff = navigator.connection, tf = navigator.hardwareConcurrency, void 0 !== ff && ef(ff) && "cellular" !== ff.type && void 0 !== tf && tf > 0 && tf <= bf;
      var ff, tf
    }
  },
  40250: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      loadCharacterCustomisationUI: () => St,
      loadCharacterPreview: () => Vt,
      loadGameAheadOfCode: () => At,
      matchmakeAndPlay: () => yt,
      matchmakeForAhead: () => Et,
      setUpGame: () => jt
    });
    var bf = If(1425),
      ef = If(723),
      Lf = If(22),
      nf = If(6487),
      Ef = If(40257),
      af = If(987),
      df = If(5874),
      sf = If(5175),
      Df = If(5190),
      zf = If(5163),
      uf = If(5201);
    var Xf = If(99),
      of = If(36),
      Cf = If(5194);
    const wf = "shaderPackListingCheckedAt",
      Uf = 36e5;
    var Jf = If(730),
      rf = If(433),
      Tf = If(8605),
      Of = If(429),
      kf = If(40278),
      Kf = If(28),
      lf = If(1404),
      Bf = If(2227),
      Qf = If(2036),
      Yf = If(2284),
      Af = If(5368),
      Sf = If(1622),
      Vf = If(1628),
      jf = If(1827),
      Rf = If(1387),
      Pf = If(40263),
      yf = If(8595),
      mf = If(2121),
      hf = If(8870),
      vf = If(5808),
      Nf = If(11526),
      Gf = If(40272),
      Zf = If(11533),
      xf = If(876),
      Mf = If(977),
      Wf = If(11520),
      qf = If(1578),
      gf = If(2193);
    const pf = {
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
      Ff = new Set([...yf.d, "seat_timeout"]);

    function Hf(ff, tf) {
      if (!ff.isError() || tf.direct || tf.review) return null;
      const {
        code: If,
        debugResult: bf
      } = ff.asError(), {
        Ht: Lf,
        gameRefused: nf,
        rematch: Ef,
        gameServerUnreachable: af,
        joinFailure: df,
        error: sf
      } = bf;
      return !0 === Lf || !0 === nf || !0 === Ef ? null : If === ef.o.REQUEST_TO_MATCHMAKING ? (0, gf.d)(sf) && !tf.updateRejoin && !0 !== bf.serverWaitEnded ? "matchmake" : null : If !== ef.o.CONNECT_TO_GAME_SERVER || void 0 === df ? null : "refused" === df.at ? df.code === xf.c.lobbyIsFull.code && tf.quickPlay ? "place_gone" : null : void 0 !== af && Ff.has(df.at) ? "timedOut" === af ? "timeout" : "network" : null
    }
    const ft = {
      readFlag: () => (0, qf.j)(Mf.b, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: yf.f,
      reportFailure: Wf.h,
      reportOutcome: Bf.t,
      now: () => performance.now()
    };
    async function tt(ff, tf, If) {
      var bf;
      let ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ft;
      const Lf = await ff(!1),
        nf = Hf(Lf, tf);
      if (null === nf || !0 === (null === (bf = tf.matchmadeAgain) || void 0 === bf ? void 0 : bf.call(tf))) return Lf;
      ef.reportFailure(Lf);
      const Ef = ef.now();
      if (!await async function(ff, tf, If, bf) {
          const {
            route: ef
          } = If;
          if (tf.aborted || If.pageHidden() || ef.holdsAlias() || ef.aliasFailurePending() || !ef.hasAutoRetry()) return !1;
          let Lf = await If.readFlag();
          if (!1 === Lf || tf.aborted) return !1;
          if (!await ef.waitToRetry(tf) || If.pageHidden()) return !1;
          if (null === Lf) {
            if (Lf = await If.readFlag(), tf.aborted) return !1;
            null === Lf && If.reportOutcome(pf[ff].unreadable, If.now() - bf)
          }
          return !0 === Lf && !If.pageHidden() && ef.takeAutoRetry()
        }(nf, If, ef, Ef)) return Lf;
      console.log(`Joining again after a ${nf} failure`);
      const af = await ff(!0);
      return If.aborted ? af.isError() ? Lf : af : af.isError() && !(0, Wf.d)(af.asError().debugResult) ? af : (ef.reportOutcome(af.isError() ? pf[nf].failed : pf[nf].ok, ef.now() - Ef), af.isError() && function(ff, tf) {
        return null !== Hf(ff, {
          ...tf,
          updateRejoin: !1
        }) || !0 === ff.asError().debugResult.rematch
      }(af, tf) ? Lf : af)
    }

    function It(ff) {
      null !== ff && yf.f.afterAliasJoinLeft(performance.now() - ff)
    }

    function bt() {
      return bf.b.errorWithCode("Left the game while it loaded", ef.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        Ht: !0
      })
    }

    function et(ff, tf, If, bf, ef) {
      const Lf = Lt(ff);
      !(0, Jf.D)(Lf) && (0, vf.k)() && jf.d.getLobbyKnownPlayers(If, tf, Lf).then((ff => {
        !0 !== (null === bf || void 0 === bf ? void 0 : bf.aborted) && (0, vf.n)(ff.knownPlayers, ef)
      })).catch((ff => {
        console.warn("Couldn't read the lobby's friends and network players", ff), !0 !== (null === bf || void 0 === bf ? void 0 : bf.aborted) && (0, vf.n)([], ef)
      }))
    }

    function Lt(ff) {
      return ff instanceof rf.e ? ff.getLobbyName() : ff
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const nt = 1e4;

    function Et(ff, tf, If, Lf) {
      let nf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        Ef = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : nf,
        af = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        df = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, Qf.n)();
      const sf = performance.now();
      return (0, Gf.f)(async function(ff, tf, If, Lf) {
        let nf = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          Ef = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          af = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          df = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, Jf.D)(ff) && !(ff instanceof rf.e) && ff.length > Of.B) return console.error("Invalid lobby ID:", ff), bf.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", ef.o.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let sf = (0, vf.d)(nf);
        const Df = () => {
          (0, vf.g)(sf) && (0, vf.d)(Ef)
        };
        af && et(ff, tf, If, Lf, sf);
        return await jf.d.matchmakePlayer(If, ff, tf, (0, Pf.b)(), df, (0, Vf.k)()).then((ef => {
          if (!1 === ef.succeeded) return Df(), (0, Zf.g)(ef.failReason, ef.retryAfterMs);
          const {
            gameServerHost: nf,
            lobbyName: Ef,
            gameNameWithVariation: df
          } = ef, zf = Lt(ff);
          if (void 0 !== ef.knownPlayers || (0, Jf.D)(zf)) {
            var uf;
            (0, vf.n)(null !== (uf = ef.knownPlayers) && void 0 !== uf ? uf : [], sf)
          } else {
            ((0, Of.ab)(zf) !== (0, Of.ab)(Ef) || !(0, Of.t)(Ef) && (0, kf.e)(df) !== (0, kf.e)(tf)) && !0 !== (null === Lf || void 0 === Lf ? void 0 : Lf.aborted) && (0, vf.g)(sf) ? (sf = (0, vf.d)(), et(Ef, df, If, Lf, sf)) : !af && !0 !== (null === Lf || void 0 === Lf ? void 0 : Lf.aborted) && (0, vf.g)(sf) && et(ff, tf, If, Lf, sf)
          }
          const Xf = dt(yf.f.hostFor(nf));
          return Xf.isError() ? (Df(), Xf.asError().forward()) : bf.b.value({
            endpoint: Xf.getValue(),
            gameNameWithVariation: df,
            lobbyName: Ef
          })
        })).catch((ff => (console.error("Bad response from the matchmaking server:", ff), Df(), (0, Zf.h)(ff))))
      }(ff, tf, If, Lf, Ef, nf, af, df).then((ff => ({
        result: ff,
        at: performance.now(),
        askedAt: sf
      }))))
    }

    function dt(ff) {
      const tf = Rf.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ff);
      return tf.isError() ? bf.b.errorWithCode(tf.asError().message, ef.o.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : bf.b.value(tf.getValue())
    }
    window.leaveGame = () => {
      (0, Vf.m)("/")
    };
    var ct = If(2439),
      st = If(440),
      Dt = If(40284),
      zt = If(1975),
      ut = If(2387);

    function Xt() {
      return !1 !== ct.d.get("canCustomiseChar")
    }
    let ot = !1;
    var Ct = If(6490),
      wt = If(1431),
      Ut = If(912),
      Jt = If(40290),
      rt = If(11508);
    let Tt = !1;

    function Ot() {
      return {
        joinStarted: nf.b,
        language: wt.f.get().getCurrentLanguageCode()
      }
    }

    function kt() {
      return new Promise((ff => {
        (0, Ct.t)(ff)
      }))
    }

    function Kt() {
      (0, nf.b)() || (0, rt.loadWasmPlayAhead)().catch((ff => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", ff)
      }))
    }

    function lt(ff) {
      Tt || (0, Jt.c)({
        step: "skip",
        reason: ff
      })
    }
    var Bt = If(5750),
      Qt = If(1226);
    let Yt = null;

    function At(ff, tf) {
      (Yt ??= (0, qf.j)(Mf.l).then((ff => !0 === ff), (() => !1)), Yt).then((async If => {
        if (!If || !tf()) return;
        const bf = await (0, rt.loadWasmPlay)();
        tf() && bf.loadGameAheadOfCode(ff, tf)
      })).catch((() => {}))
    }

    function St() {
      return Promise.all([If.e(257), If.e(264)]).then((() => If(53206)))
    }

    function Vt() {
      return If.e(257).then((() => If(53212)))
    }
    async function jt() {
      return await async function() {
        if ((0, Ct.f)()) {
          if ((0, Ef.h)()) try {
            await (0, Ct.p)("wasm loads ahead");
            const ff = await (0, rt.importClientLoad)();
            Tt = !0, await Promise.race([ff.startLoadAheadOfJoin(Ot()), kt()]), await (0, Ct.p)("wasm previews");
            const {
              pagePreviews: tf
            } = await Promise.all([If.e(190), If.e(104), If.e(119), If.e(253), If.e(272), If.e(125), If.e(174), If.e(251), If.e(107), If.e(56), If.e(173), If.e(275), If.e(82)]).then((() => If(53216)));
            tf().prefetch((0, Ct.f)() ? Ct.p : void 0)
          } catch (ff) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", ff)
          }
          await kt()
        }
      }(), (0, rt.loadWasmPreviews)()
    }
    ot || (ot = !0, document.addEventListener("keydown", (ff => {
      ! function(ff, tf) {
        var If, bf, ef;
        if (!Lf.c.get("isKeydownEnabled") || ff.repeat) return;
        const nf = ff.code;
        "Escape" === ff.key ? (0, zt.h)(ff) : null !== (If = ut.v.OpenSettings) && void 0 !== If && If.includes(nf) ? (0, zt.L)(ff, st.r.SETTINGS) : null !== (bf = ut.v.OpenCharacterCustomization) && void 0 !== bf && bf.includes(nf) ? (0, Dt.b)() || (0, zt.L)(ff, st.r.CUSTOMISATION, tf()) : null !== (ef = ut.v.ShowDebugOverlay) && void 0 !== ef && ef.includes(nf) && Lf.c.set({
          showDebugOverlay: !Lf.c.get("showDebugOverlay")
        })
      }(ff, Xt)
    }))), (0, Ef.h)() ? (0, df.c)((() => {
      (0, nf.b)() ? lt("join_first"): (0, rt.importClientLoad)().then((async ff => {
        if ((0, nf.b)()) return void lt("join_first");
        Tt = !0;
        const tf = ff.startLoadAheadOfJoin(Ot());
        (0, Ut.e)((() => {
          (0, nf.b)() || ff.probeWebgl2AheadOfJoin()
        })), await tf, (0, Ut.e)(Kt)
      }), (ff => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", ff), lt("chunk_failed")
      }))
    })) : lt("save_data");
    const Rt = Lf.c.get("router");
    null === Rt ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function ff(tf) {
        if ((0, Qt.d)(tf.state.location.pathname)) return void(0, rt.loadWasmPlay)().catch((() => {}));
        const If = tf.subscribe((bf => {
          (0, Qt.d)(bf.location.pathname) && (If(), (0, Bt.f)().then((() => {
            ff(tf)
          })))
        }))
      }(Rt),
      function() {
        const {
          canUseShaderPacks: ff
        } = Xf.featureFlags.settings;
        var tf, bf;
        (0, Df.n)(ff) && !(0, Df.j)(ff) && (tf = of.l.getItem(wf), bf = Date.now(), "number" !== typeof tf || bf < tf || bf - tf >= Uf) && (0, df.c)((() => {
          (async function() {
            if ("landingPage" !== Lf.c.get("gameState")) return;
            const ff = await (0, Cf.e)();
            if (void 0 === (null === ff || void 0 === ff ? void 0 : ff.listing)) return;
            of.l.setItem(wf, Date.now());
            const {
              followListingUpdates: tf
            } = await Promise.all([If.e(104), If.e(171), If.e(169), If.e(167)]).then((() => If(53214)));
            await tf(ff, ff.listing) || of.l.removeItem(wf)
          })().catch((ff => {
            console.error("Failed to check the shader pack listing for an update", ff)
          }))
        }))
      }(), zf.shaderPackPage.prefetchHint() && (0, Ef.h)() && (0, df.c)((() => {
        (0, nf.b)() || (0, sf.c)() || (0, uf.shaderPackPresetTestUndecided)() || (0, uf.shaderPackPresetTestLeftHere)() || (0, af.d)() || ((0, Df.e)(!0), zf.shaderPackPage.loadAhead().finally((() => {
          (0, Df.e)(!1)
        })))
      }));
    const Pt = function(ff) {
      const tf = function(ff) {
        return async function(tf, If, Lf, nf, Ef, af, df) {
          let {
            retrying: sf,
            state: Df
          } = tf;
          const zf = sf ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let uf, Xf = performance.now();
          af.addEventListener("abort", (() => {
            (0, vf.d)()
          }), {
            once: !0
          });
          const {
            serverWait: of
          } = Df, Cf = function() {
            let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return Et(If, Lf, Ef, af, ff, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, Jf.D)(nf)) {
            if (af.aborted) return bt();
            const ff = If instanceof rf.e || sf ? null : (0, Nf.j)((0, Nf.c)(If, Lf));
            let tf = await (null !== ff && void 0 !== ff ? ff : Cf(!1, sf)),
              bf = null === ff ? tf : null;
            if (null !== ff && performance.now() - tf.at > nt && !af.aborted) {
              const ff = await Cf(!0);
              bf = ff, ff.result.isError() && !tf.result.isError() || (tf = ff)
            }
            const ef = await (0, Zf.n)(tf, (ff => Cf(!1, !1, !0, ff)), of);
            if (null === ef) return bt();
            ef !== tf && (bf = ef), null !== bf && (null === zf || void 0 === zf || zf.markAnswer("own", bf)), tf = ef;
            const nf = tf.result;
            if (Xf = tf.at, af.aborted || Af.e.matchmakingEnded(nf.isError() ? null : tf.at), nf.isError()) {
              const ff = nf.asError();
              return console.log("Join room did not succeed, reason:", ff.message), ff.forward()
            }
            uf = nf.getValue(), yf.f.afterMatchmade(uf.endpoint)
          } else {
            Af.e.skipPlayWait(), et(If, Lf, Ef, af, (0, vf.d)());
            const ff = dt(nf.replace("https://", "").replace("http://", ""));
            if (ff.isError()) return ff.asError().forward();
            uf = {
              endpoint: ff.getValue(),
              gameNameWithVariation: Lf,
              lobbyName: If instanceof rf.e ? If.getLobbyName() : If
            }
          }
          if (af.aborted) return bt();
          console.log(`Connecting to ${uf.gameNameWithVariation} in lobby ${uf.lobbyName} on game server ${uf.endpoint}`), Kf.f.Os("matchmakeAndPlayStepCompleted", {
            step: ef.o.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, Bf.g)((0, Jf.D)(nf) ? zf : null), Df.loadStartMarked || (Yf.e.markGameLoadStart((0, mf.i)()), Df.loadStartMarked = !0), (0, Vf.t)({
            websocketUrl: uf.endpoint,
            gameNameWithVariation: uf.gameNameWithVariation,
            lobbyName: uf.lobbyName
          }), Kf.f.Os("loadingScreenState", "loadingPage:loadingGame");
          const wf = async () => {
            const ff = await async function(ff, tf, If) {
              const bf = await (0, Zf.n)(await ff(!1, !1), (tf => ff(!0, tf)), If);
              if (null === bf) return bt();
              const ef = bf.result;
              if (!ef.isError() && !tf.aborted) {
                const {
                  endpoint: ff,
                  gameNameWithVariation: tf,
                  lobbyName: If
                } = ef.getValue();
                (0, Vf.t)({
                  websocketUrl: ff,
                  gameNameWithVariation: tf,
                  lobbyName: If
                })
              }
              return ef
            }(((ff, tf) => Cf(!1, !0, ff, tf)), af, of);
            return ff.isError() || (uf = ff.getValue(), Xf = performance.now()), ff
          }, Uf = !(0, Jf.D)(nf), Of = tf => ff({
            place: uf,
            userContext: Ef,
            direct: Uf,
            matchedAt: Xf,
            rematch: wf
          }, tf), kf = () => (0, Tf.k)(new URL(uf.endpoint).hostname), Qf = kf() ? performance.now() : null, jf = Uf ? {
            result: await Of(af),
            blockedAt: null,
            failureChecked: !1
          } : await async function(ff, tf, If) {
            const bf = new lf.b(If),
              ef = new AbortController;
            let Lf = null,
              nf = !1,
              Ef = null;
            const af = yf.f.checkStalledJoin(ff, ef.signal, (() => nf)).then((ff => {
              Ef = ff, "blocked" === ff && (Lf = performance.now(), bf.controller.abort())
            }));
            try {
              const ff = await tf(bf.signal);
              return nf = ff.isError() && void 0 !== ff.asError().debugResult.gameServerUnreachable, ef.abort(), nf && await af, {
                result: ff,
                blockedAt: Lf,
                failureChecked: "reported" === Ef
              }
            } finally {
              ef.abort(), bf.unfollow()
            }
          }(uf.endpoint, Of, af);
          let Rf = null !== Qf && void 0 !== Qf ? Qf : jf.blockedAt,
            Pf = jf.result;
          const Gf = () => null === Rf ? null : performance.now() - Rf,
            xf = Pf.isError() && !0 === Pf.asError().debugResult.rematch,
            Mf = xf && !sf;
          let Wf = null;
          if (!Pf.isError() || Uf || af.aborted || xf || null !== jf.blockedAt || jf.failureChecked || (Wf = await yf.f.afterJoinFailed(uf.endpoint, Pf.asError().debugResult, Gf())), Pf.isError() && !Uf && ("reroute" === Wf || !af.aborted && (Mf || null !== jf.blockedAt))) {
            if (xf || (Rf ??= performance.now(), Kf.f.Os("gameServerRouteSwitched")), af.aborted) return It(Rf), bt();
            console.log("Matchmaking again"), Df.matchmadeAgain = !0;
            const ff = await wf();
            if (ff.isError()) return ff.asError().forward();
            if (af.aborted) return It(Rf), bt();
            Pf = await Of(af), Wf = null, !Pf.isError() || af.aborted || xf && !kf() || (Wf = await yf.f.afterJoinFailed(uf.endpoint, Pf.asError().debugResult, Gf()))
          }
          if (Pf.isError() && "retry" === Wf && !af.aborted && yf.f.takeAutoRetry()) {
            if (!await yf.f.waitToRetry(af)) return bt();
            console.log("Joining through Cloudflare again"), Df.matchmadeAgain = !0;
            const ff = await wf();
            if (af.aborted) return bt();
            if (ff.isError()) return yf.f.afterAutoRetryFailed(null), Pf.asError().forward();
            if (Pf = await Of(af), Pf.isError() && !af.aborted) {
              const ff = Pf.asError().debugResult;
              await yf.f.afterJoinFailed(uf.endpoint, ff, null), yf.f.afterAutoRetryFailed(ff)
            } else if (!Pf.isError()) {
              var qf;
              yf.f.afterAutoRetryJoined(null !== (qf = Gf()) && void 0 !== qf ? qf : 0)
            }
          }
          return Pf.isError() ? (!0 === Pf.asError().debugResult.Ht && af.aborted && It(Rf), Pf.asError().forward()) : (yf.f.afterJoined(uf.endpoint), Kf.f.Os("joinedGame", {
            gameNameWithVariation: uf.gameNameWithVariation,
            lobbyName: uf.lobbyName
          }), (0, Sf.T)(), (0, hf.c)(), bf.b.value({
            gameNameWithVariation: uf.gameNameWithVariation,
            lobbyName: uf.lobbyName
          }))
        }
      }(ff);
      return function() {
        for (var ff = arguments.length, If = new Array(ff), bf = 0; bf < ff; bf++) If[bf] = arguments[bf];
        const [ef, , Lf, , nf, Ef] = If, af = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Zf.d(nf, (ff => {
            Kf.f.Os("waitingForServer", ff)
          }))
        };
        return tt((ff => tf({
          retrying: ff,
          state: af
        }, ...If)), {
          direct: !(0, Jf.D)(Lf),
          quickPlay: (0, Jf.D)(ef),
          updateRejoin: Ef,
          review: (0, Vf.k)(),
          matchmadeAgain: () => af.matchmadeAgain
        }, nf)
      }
    }((async function(ff, tf) {
      let {
        place: If,
        userContext: Lf,
        direct: nf,
        matchedAt: Ef,
        rematch: af
      } = ff;
      const df = nf ? 1 / 0 : Ef;
      let sf;
      try {
        sf = await (0, rt.loadWasmPlay)()
      } catch (Df) {
        return console.error("The wasm client did not load:", Df), (0, Vf.t)({
          websocketUrl: null
        }), bf.b.errorWithCode(String(Df), ef.o.CONNECT_TO_GAME_SERVER, {
          error: Df,
          severity: tf.aborted ? "low" : "medium",
          Ht: tf.aborted
        })
      }
      return sf.playWasmGame({
        userContext: Lf,
        place: If,
        matchedAt: df,
        rematch: af
      }, tf)
    }));

    function yt() {
      return (0, rt.loadWasmPlay)().catch((() => {})), Pt(...arguments)
    }
  },
  8595: (ff, tf, If) => {
    If.d(tf, {
      d: () => Df,
      f: () => Xf
    });
    var bf = If(8605),
      ef = If(36),
      Lf = If(799),
      nf = If(1404),
      Ef = If(2298),
      af = If(8601),
      df = If(2227);
    const sf = Date.UTC(2026, 11, 8),
      Df = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      zf = "gameServerRoute";
    async function uf(ff) {
      if (!ff.ok) {
        const tf = await ff.text().catch((() => ""));
        return 403 === ff.status && tf === bf.c ? "ipv6Refused" : "other"
      }
      const tf = await ff.json().catch((() => null));
      return "object" === typeof tf && null !== tf && Number.isFinite(tf.version) ? "ours" : "other"
    }
    const Xf = new class {
      constructor(ff) {
        this.deps = ff, this.autoRetriesLeft = 1, this.armReported = !1, this.pageArm = null, this.aliasFailedAt = null
      }
      hostFor(ff) {
        return (0, bf.m)(ff) && this.holdsAlias() ? (0, bf.f)(ff) : ff
      }
      async afterJoinFailed(ff, tf) {
        let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const ef = new URL(ff).hostname;
        return (0, bf.k)(ef) ? await this.afterAliasJoinFailed(ef, tf, If) : void 0 !== tf.gameServerUnreachable && this.checksJoinsTo(ef) && this.settle(await this.check(ef)) ? "reroute" : null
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
      async waitToRetry(ff) {
        const tf = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(tf, ff).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(ff) {
        this.deps.enabled && this.deps.Vs("game_server_route", "cf_retry_joined", ff)
      }
      afterAutoRetryFailed(ff) {
        if (!this.deps.enabled) return;
        if (null === ff) return void this.deps.Vs("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: tf
        } = ff;
        void 0 === tf ? this.deps.Vs("game_server_route", "cf_retry_failed:other", 0) : "refused" === tf.at ? this.deps.Vs("game_server_route", "cf_retry_failed:refused", tf.code) : this.deps.Vs("game_server_route", `cf_retry_failed:${tf.at}`, tf.code)
      }
      afterMatchmade(ff) {
        var tf;
        if (!this.deps.enabled) return;
        const If = null === (tf = this.stored()) || void 0 === tf ? void 0 : tf.recoveryArm;
        if (void 0 !== If && null !== this.heldRoute() && this.reportArm(If), null === this.aliasFailedAt) return;
        const ef = (0, bf.k)(new URL(ff).hostname);
        this.deps.Vs("game_server_route", ef ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(ff, tf, If) {
        const bf = new URL(ff).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(bf) || !await this.deps.seatLegs.whenSlow(tf)) return null;
        const ef = this.deps.seatLegs.answered,
          Lf = await this.check(bf);
        return If() ? this.settle(Lf) ? "blocked" : "reported" : "blocked" !== Lf.outcome || tf.aborted || this.deps.seatLegs.answered !== ef ? null : (this.settle(Lf), "blocked")
      }
      afterAliasJoinLeft(ff) {
        this.deps.enabled && (this.reportArm(), this.deps.Vs("game_server_route", "cf_join_left", ff))
      }
      afterJoined(ff) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const tf = new URL(ff).hostname,
          If = (0, bf.k)(tf);
        if (If) this.reportArm(), this.deps.Vs("game_server_route", "cf_join", 0);
        else if (!(0, bf.m)(tf) || this.deps.random() >= .01) return;
        const ef = If ? (0, bf.j)(tf) : tf;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(ef, "direct", "direct_failed"), await this.reportRtt((0, bf.f)(ef), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(ff, tf, If) {
        let {
          gameServerUnreachable: bf,
          joinFailure: ef
        } = tf;
        if (void 0 === ef) return null;
        if ("refused" === ef.at) return this.reportArm(), this.deps.Vs("game_server_route", "cf_join_refused", ef.code), null;
        const Lf = this.recoveryArm();
        if (this.reportArm(Lf), this.deps.Vs("game_server_route", `cf_join_failed:${ef.at}`, ef.code), null !== If && this.deps.Vs("game_server_route", "cf_failed_since_route", If), this.aliasFailedAt = this.deps.now(), void 0 === bf) return null;
        const nf = this.stored();
        return "cloudflare" !== (null === nf || void 0 === nf ? void 0 : nf.route) || "on" !== Lf && nf.aliasFailedOnce || "ours" !== (await this.probeHost(ff)).answer ? (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null) : "holdout" === Lf ? (this.store({
          ...nf,
          aliasFailedOnce: !0
        }), null) : "cloudflare" === this.heldRoute() && Df.has(ef.at) ? "retry" : null
      }
      recoveryArm() {
        if (this.deps.now() >= sf) return "on";
        const ff = this.stored();
        return void 0 !== (null === ff || void 0 === ff ? void 0 : ff.recoveryArm) ? ff.recoveryArm : (this.pageArm ??= 100 * this.deps.random() < 20 ? "holdout" : "on", null !== ff && this.store(ff), this.pageArm)
      }
      reportArm(ff) {
        this.armReported || this.deps.now() >= sf || (this.armReported = !0, this.deps.Vs("game_server_route", "holdout" === (null !== ff && void 0 !== ff ? ff : this.recoveryArm()) ? "alias_recovery_holdout" : "alias_recovery_on", 0))
      }
      checksJoinsTo(ff) {
        return (0, bf.m)(ff) && "direct" !== this.heldRoute()
      }
      settle(ff) {
        let {
          outcome: tf,
          cfMs: If
        } = ff;
        return this.deps.Vs("game_server_route", tf, If), "blocked" === tf && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(ff) {
        const tf = this.probeHost((0, bf.f)(ff));
        if ("none" !== (await this.probeHost(ff)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: If,
          ms: ef
        } = await tf;
        return "ours" !== If && "ipv6Refused" !== If ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(ff)).answer ? {
          outcome: "direct_reachable",
          cfMs: ef
        } : {
          outcome: "ipv6Refused" === If ? "blocked_ipv6" : "blocked",
          cfMs: ef
        }
      }
      async reportRtt(ff, tf, If) {
        const bf = "ours" === (await this.probeHost(ff)).answer ? await this.probeHost(ff) : null;
        "ours" === (null === bf || void 0 === bf ? void 0 : bf.answer) ? this.deps.Vs("game_server_rtt", tf, bf.ms): this.deps.Vs("game_server_rtt", If, 0)
      }
      probeHost(ff) {
        return this.deps.probe(`https://${ff}/version`, 8e3)
      }
      stored() {
        return function(ff) {
          if ("object" !== typeof ff || null === ff) return null;
          const {
            route: tf,
            until: If,
            aliasFailedOnce: bf,
            recoveryArm: ef
          } = ff;
          return "cloudflare" !== tf && "direct" !== tf || "number" !== typeof If ? null : {
            route: tf,
            until: If,
            ...!0 === bf ? {
              aliasFailedOnce: bf
            } : {},
            ..."on" === ef || "holdout" === ef ? {
              recoveryArm: ef
            } : {}
          }
        }(this.deps.storage.getItem(zf))
      }
      heldRoute() {
        const ff = this.stored();
        return null !== ff && ff.until > this.deps.now() ? ff.route : null
      }
      store(ff) {
        var tf, If, bf, ef;
        const Lf = null !== (tf = null !== (If = null !== (bf = ff.recoveryArm) && void 0 !== bf ? bf : null === (ef = this.stored()) || void 0 === ef ? void 0 : ef.recoveryArm) && void 0 !== If ? If : this.pageArm) && void 0 !== tf ? tf : void 0;
        this.deps.storage.setItem(zf, void 0 === Lf ? ff : {
          ...ff,
          recoveryArm: Lf
        })
      }
    }({
      storage: ef.l,
      probe: async function(ff, tf) {
        const If = performance.now(),
          bf = await (0, nf.n)(ff, {
            cache: "no-store"
          }, tf, (async ff => {
            const tf = Math.round(performance.now() - If);
            return {
              answer: await uf(ff),
              ms: tf
            }
          }));
        return null !== bf && void 0 !== bf ? bf : {
          answer: "none",
          ms: 0
        }
      },
      Vs: df.E,
      enabled: !(0, Lf.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: ff => new Promise((tf => {
        setTimeout(tf, ff)
      })),
      sleep: Ef.c,
      seatLegs: af.e
    })
  },
  40265: (ff, tf, If) => {
    If.d(tf, {
      b: () => zf,
      c: () => sf,
      d: () => uf,
      h: () => Df
    });
    var bf = If(452),
      ef = If(1119),
      Lf = If(1200),
      nf = If(36);
    const Ef = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      af = "playSessionGameNameWithVariation",
      df = "wasMatchmakePlayer";

    function sf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
      (0, Lf.g)(ff, Ef)
    }

    function Df() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).setItem(df, !0)
    }

    function zf() {
      let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m;
      return (0, Lf.e)(ff, Ef)
    }

    function uf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nf.m;
      const If = (0, Lf.e)(tf, Ef),
        sf = function(ff) {
          const tf = ff.getItem(af);
          return "string" !== typeof tf ? null : tf
        }(tf),
        Df = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).getItem(df)
        }(tf);
      let zf;
      return zf = null !== If && null !== sf && (0, Lf.f)(tf, Ef) && function(ff, tf, If) {
          const ef = (0, bf.Tb)(ff),
            Lf = (0, bf.Tb)(tf),
            nf = (0, bf.Pb)(ff),
            Ef = (0, bf.Pb)(tf);
          return !(ef !== Lf || !If) || ef === Lf && nf === Ef
        }(sf, ff, Df) ? If : (0, ef.h)(), (0, Lf.k)(tf, Ef, zf), tf.setItem(af, ff),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nf.m).removeItem(df)
        }(tf), zf
    }
  },
  40263: (ff, tf, If) => {
    If.d(tf, {
      b: () => kf,
      f: () => Kf
    });
    var bf = If(743),
      ef = If(125),
      Lf = If(1012),
      nf = If(736),
      Ef = If(3636),
      af = If(452),
      df = If(750),
      sf = If(2256),
      Df = If(1503),
      zf = If(6259),
      uf = If(99),
      Xf = If(799),
      of = If(2142),
      Cf = If(766),
      wf = If(40265),
      Uf = If(36),
      Jf = If(1198),
      rf = If(1014),
      Tf = If(39803),
      Of = If(1628);

    function kf() {
      var ff, tf;
      return [...null !== (ff = navigator.languages) && void 0 !== ff ? ff : [null !== (tf = navigator.language) && void 0 !== tf ? tf : "none"], "en-Gb"]
    }

    function Kf(ff, tf, If, Kf, lf) {
      const Bf = (0, bf.l)(tf) ? (0, bf.s)(tf) : null,
        Qf = ff.isLoggedIn() && void 0 !== (0, ef.c)(Lf.m, Xf.siteUsed) ? (0, rf.c)() : null,
        {
          review: Yf
        } = (0, Of.c)(),
        Af = {
          cookies: (0, of.getAllCookiesForGameNameWithVariation)(tf),
          isMobile: (0, uf.isMobile)(),
          isUsingCustomGameTexturePack: null !== Bf && lf(Bf),
          generalCookies: {
            joinDiscord: !!Uf.l.getItem("DiscordPressed"),
            newGo: zf.e,
            ...ff.getMetricsCookies(),
            trafficCode: Kf,
            compliance: uf.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, uf.getBrowserName)(),
            version: (0, uf.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, uf.getPlatformType)(),
            deviceType: (0, Cf.e)()
          },
          isLoggedIn: ff.isLoggedIn(),
          lobbyName: If,
          languages: kf(),
          version: nf.e,
          siteUsed: Xf.siteUsed,
          subsiteUsed: Xf.subsiteUsed,
          playSessionId: (0, wf.d)(tf),
          visitSessionId: (0, Jf.getVisitSessionId)(),
          clientReason: sf.n.reason,
          budgetBasis: (0, Tf.h)(),
          utcOffsetMinutes: (0, Ef.h)(),
          ...null !== Df.n && {
            diagClaim: Df.n.claimId
          },
          ...null !== Qf && {
            webGpuLoss: Qf
          },
          ...null !== Yf && {
            review: Yf
          }
        };
      return null !== Bf && (0, af.Jc)(Bf) ? (Af.lobbyName = (0, bf.i)(Bf, (0, bf.p)(tf), If), {
        roomName: `classic_${df.d}`,
        joinOptions: Af
      }) : {
        roomName: tf,
        joinOptions: Af
      }
    }
  },
  40290: (ff, tf, If) => {
    If.d(tf, {
      c: () => ef
    });
    var bf = If(1494);

    function ef(ff) {
      const tf = Math.round(performance.now());
      if ("finish" === ff.step) {
        const {
          tookMs: If,
          ...ef
        } = ff;
        (0, bf.logClientMeasurement)("wasm_load_ahead", {
          ms: tf,
          took: Math.round(If)
        }, ef)
      } else(0, bf.logClientMeasurement)("wasm_load_ahead", {
        ms: tf
      }, ff)
    }
  },
  8605: (ff, tf, If) => {
    If.d(tf, {
      c: () => af,
      f: () => ef,
      j: () => Lf,
      k: () => nf,
      m: () => Ef
    });
    const bf = "cf-";

    function ef(ff) {
      return `${bf}${ff}`
    }

    function Lf(ff) {
      return ff.slice(bf.length)
    }

    function nf(ff) {
      return ff.startsWith(ef("game-server-"))
    }

    function Ef(ff) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(ff)
    }
    const af = "ipv6_unsupported"
  },
  40278: (ff, tf, If) => {
    If.d(tf, {
      e: () => ef
    });
    var bf = If(120);

    function ef(ff) {
      var tf, If;
      return null !== (tf = null === (If = (0, bf.p)(ff)) || void 0 === If ? void 0 : If.defaultListedVariation) && void 0 !== tf ? tf : ff
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);