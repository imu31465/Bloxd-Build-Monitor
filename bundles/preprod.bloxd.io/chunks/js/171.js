export const id = 171;
export const ids = [171];
export const modules = {
  11306: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => ik,
      f: () => Gk
    });
    var Xk = Ck(1825),
      Sk = Ck(116);
    const Tk = "AW-16469618203",
      wk = !(0, Sk.isMobileApp)() && !Xk.b;

    function ik() {
      wk && window.gtag("config", Tk)
    }

    function Gk() {
      wk && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${Tk}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  42937: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Tk,
      d: () => wk,
      g: () => ik
    });
    let Xk = !1;
    const Sk = [];

    function Tk() {
      return Xk
    }

    function wk(kk) {
      if (Xk === kk) return !1;
      Xk = kk;
      for (const ek of Sk) ek();
      return !0
    }

    function ik(kk) {
      Sk.push(kk)
    }
  },
  42919: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      f: () => Tk
    });
    var Xk = Ck(42922);
    let Sk = 0;

    function Tk(kk) {
      Sk++;
      const ek = (0, Xk.h)(),
        Ck = () => {
          ek(), Sk--
        };
      return kk.then(Ck, Ck), kk
    }

    function wk() {
      return Sk > 0
    }
  },
  42892: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk,
      e: () => Tk
    });
    const Xk = 2;

    function Sk(kk) {
      var ek;
      return !0 !== (null === kk || void 0 === kk ? void 0 : kk.saveData) && !/2g$/.test(null !== (ek = null === kk || void 0 === kk ? void 0 : kk.effectiveType) && void 0 !== ek ? ek : "")
    }

    function Tk() {
      return Sk(navigator.connection)
    }

    function wk(kk) {
      return function(kk, ek, Ck) {
        return void 0 !== kk && Sk(kk) && "cellular" !== kk.type && (Ck || void 0 !== ek && ek > 0 && ek <= Xk)
      }(navigator.connection, navigator.hardwareConcurrency, kk)
    }
  },
  42888: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      loadCharacterCustomisationUI: () => Ee,
      loadCharacterPreview: () => se,
      loadGameAheadOfCode: () => De,
      matchmakeAndPlay: () => He,
      matchmakeForAhead: () => we,
      setUpGame: () => Ie
    });
    var Xk = Ck(1552),
      Sk = Ck(417),
      Tk = Ck(21),
      wk = Ck(7929),
      ik = Ck(42892),
      Gk = Ck(990),
      Vk = Ck(2237),
      Yk = Ck(6455),
      dk = Ck(6450),
      uk = Ck(42894),
      Kk = Ck(6439),
      Qk = Ck(6468);
    var Jk = Ck(116),
      Pk = Ck(34),
      xk = Ck(11207);
    const ck = "shaderPackListingCheckedAt",
      Ak = 36e5;
    var yk = Ck(435),
      Uk = Ck(747),
      Rk = Ck(10393),
      lk = Ck(745),
      pk = Ck(42930),
      nk = Ck(26),
      fk = Ck(1541),
      Zk = Ck(2560),
      ak = Ck(2349),
      qk = Ck(2632),
      bk = Ck(6653),
      rk = Ck(1797),
      Mk = Ck(1808),
      jk = Ck(2058),
      Lk = Ck(1522),
      zk = Ck(42903),
      hk = Ck(10377),
      Dk = Ck(2458),
      Ek = Ck(11306),
      sk = Ck(7133),
      Ik = Ck(13914),
      tk = Ck(42919),
      Wk = Ck(13922),
      Hk = Ck(900),
      vk = Ck(1788),
      mk = Ck(13911),
      Ok = Ck(1753),
      gk = Ck(2529);
    const Nk = {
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
      Bk = new Set([...hk.d, "seat_timeout"]);

    function Fk(kk, ek) {
      if (!kk.isError() || ek.direct || ek.review) return null;
      const {
        code: Ck,
        debugResult: Xk
      } = kk.asError(), {
        ik: Tk,
        gameRefused: wk,
        rematch: ik,
        gameServerUnreachable: Gk,
        joinFailure: Vk,
        error: Yk
      } = Xk;
      return !0 === Tk || !0 === wk || !0 === ik ? null : Ck === Sk.k.REQUEST_TO_MATCHMAKING ? (0, gk.e)(Yk) && !ek.updateRejoin && !0 !== Xk.serverWaitEnded ? "matchmake" : null : Ck !== Sk.k.CONNECT_TO_GAME_SERVER || void 0 === Vk ? null : "refused" === Vk.at ? Vk.code === Hk.e.lobbyIsFull.code && ek.quickPlay ? "place_gone" : null : void 0 !== Gk && Bk.has(Vk.at) ? "timedOut" === Gk ? "timeout" : "network" : null
    }
    const ke = {
      readFlag: () => (0, Ok.r)(vk.k, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: hk.h,
      reportFailure: mk.d,
      reportOutcome: Zk.s,
      now: () => performance.now()
    };
    async function ee(kk, ek, Ck) {
      var Xk;
      let Sk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ke;
      const Tk = await kk(!1),
        wk = Fk(Tk, ek);
      if (null === wk || !0 === (null === (Xk = ek.matchmadeAgain) || void 0 === Xk ? void 0 : Xk.call(ek))) return Tk;
      Sk.reportFailure(Tk);
      const ik = Sk.now();
      if (!await async function(kk, ek, Ck, Xk) {
          const {
            route: Sk
          } = Ck;
          if (ek.aborted || Ck.pageHidden() || Sk.holdsAlias() || Sk.aliasFailurePending() || !Sk.hasAutoRetry()) return !1;
          let Tk = await Ck.readFlag();
          if (!1 === Tk || ek.aborted) return !1;
          if (!await Sk.waitToRetry(ek) || Ck.pageHidden()) return !1;
          if (null === Tk) {
            if (Tk = await Ck.readFlag(), ek.aborted) return !1;
            null === Tk && Ck.reportOutcome(Nk[kk].unreadable, Ck.now() - Xk)
          }
          return !0 === Tk && !Ck.pageHidden() && Sk.takeAutoRetry()
        }(wk, Ck, Sk, ik)) return Tk;
      console.log(`Joining again after a ${wk} failure`);
      const Gk = await kk(!0);
      return Ck.aborted ? Gk.isError() ? Tk : Gk : Gk.isError() && !(0, mk.b)(Gk.asError().debugResult) ? Gk : (Sk.reportOutcome(Gk.isError() ? Nk[wk].failed : Nk[wk].ok, Sk.now() - ik), Gk.isError() && function(kk, ek) {
        return null !== Fk(kk, {
          ...ek,
          updateRejoin: !1
        }) || !0 === kk.asError().debugResult.rematch
      }(Gk, ek) ? Tk : Gk)
    }

    function Ce(kk) {
      null !== kk && hk.h.afterAliasJoinLeft(performance.now() - kk)
    }

    function Xe() {
      return Xk.d.errorWithCode("Left the game while it loaded", Sk.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ik: !0
      })
    }

    function Se(kk, ek, Ck, Xk, Sk) {
      const Tk = oe(kk);
      !(0, yk.L)(Tk) && (0, sk.j)() && jk.c.getLobbyKnownPlayers(Ck, ek, Tk).then((kk => {
        !0 !== (null === Xk || void 0 === Xk ? void 0 : Xk.aborted) && (0, sk.n)(kk.knownPlayers, Sk)
      })).catch((kk => {
        console.warn("Couldn't read the lobby's friends and network players", kk), !0 !== (null === Xk || void 0 === Xk ? void 0 : Xk.aborted) && (0, sk.n)([], Sk)
      }))
    }

    function oe(kk) {
      return kk instanceof Uk.f ? kk.getLobbyName() : kk
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const Te = 1e4;

    function we(kk, ek, Ck, Tk) {
      let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        ik = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : wk,
        Gk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        Vk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, ak.n)();
      const Yk = performance.now();
      return (0, tk.f)(async function(kk, ek, Ck, Tk) {
        let wk = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          ik = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          Gk = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          Vk = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, yk.L)(kk) && !(kk instanceof Uk.f) && kk.length > lk.G) return console.error("Invalid lobby ID:", kk), Xk.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", Sk.k.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let Yk = (0, sk.c)(wk);
        const dk = () => {
          (0, sk.f)(Yk) && (0, sk.c)(ik)
        };
        Gk && Se(kk, ek, Ck, Tk, Yk);
        return await jk.c.matchmakePlayer(Ck, kk, ek, (0, zk.b)(), Vk, (0, Mk.i)()).then((Sk => {
          if (!1 === Sk.succeeded) return dk(), (0, Wk.e)(Sk.failReason, Sk.retryAfterMs);
          const {
            gameServerHost: wk,
            lobbyName: ik,
            gameNameWithVariation: Vk
          } = Sk, uk = oe(kk);
          if (void 0 !== Sk.knownPlayers || (0, yk.L)(uk)) {
            var Kk;
            (0, sk.n)(null !== (Kk = Sk.knownPlayers) && void 0 !== Kk ? Kk : [], Yk)
          } else {
            ((0, lk.db)(uk) !== (0, lk.db)(ik) || !(0, lk.w)(ik) && (0, pk.d)(Vk) !== (0, pk.d)(ek)) && !0 !== (null === Tk || void 0 === Tk ? void 0 : Tk.aborted) && (0, sk.f)(Yk) ? (Yk = (0, sk.c)(), Se(ik, Vk, Ck, Tk, Yk)) : !Gk && !0 !== (null === Tk || void 0 === Tk ? void 0 : Tk.aborted) && (0, sk.f)(Yk) && Se(kk, ek, Ck, Tk, Yk)
          }
          const Qk = ie(hk.h.hostFor(wk));
          return Qk.isError() ? (dk(), Qk.asError().forward()) : Xk.d.value({
            endpoint: Qk.getValue(),
            gameNameWithVariation: Vk,
            lobbyName: ik
          })
        })).catch((kk => (console.error("Bad response from the matchmaking server:", kk), dk(), (0, Wk.f)(kk))))
      }(kk, ek, Ck, Tk, ik, wk, Gk, Vk).then((kk => ({
        result: kk,
        at: performance.now(),
        askedAt: Yk
      }))))
    }

    function ie(kk) {
      const ek = Lk.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(kk);
      return ek.isError() ? Xk.d.errorWithCode(ek.asError().message, Sk.k.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : Xk.d.value(ek.getValue())
    }
    window.leaveGame = () => {
      (0, Mk.j)("/")
    };
    var Ge = Ck(2792),
      Ve = Ck(2372),
      Ye = Ck(5868);

    function de(kk) {
      const ek = document.activeElement;
      "click" === kk.type && 0 === kk.detail || (0, Ve.s)(kk) || "inGame" !== Tk.b.get("gameState") || ek instanceof HTMLElement && ek.matches("button, [role=button], [role=switch], [role=checkbox]") && !ek.matches("[aria-haspopup], [role=dialog] *, .GenericPopup *, .CodeEditorBg *") && setTimeout((() => {
        var kk;
        if (document.activeElement !== ek) return;
        const Ck = ek.closest(".GameBackgroundScreen");
        if (null === Ck) return void ek.blur();
        const Xk = null !== (kk = (0, Ye.i)(ek, "y", Ck)) && void 0 !== kk ? kk : Ck,
          Sk = Xk.hasAttribute("tabindex");
        Sk || (Xk.tabIndex = -1), Xk.style.outline = "none";
        const Tk = kk => {
          " " === kk.key && kk.target === Xk && kk.preventDefault()
        };
        Xk.addEventListener("keydown", Tk), Xk.focus({
          preventScroll: !0
        });
        document.addEventListener("mousedown", (() => {
          Sk || Xk.removeAttribute("tabindex"), Xk.style.outline = "", Xk.removeEventListener("keydown", Tk)
        }), {
          capture: !0,
          once: !0
        })
      }), 0)
    }
    var ue = Ck(447),
      Ke = Ck(42937),
      Qe = Ck(7623),
      Je = Ck(2251),
      Pe = Ck(2728);

    function xe() {
      return !1 !== Ge.c.get("canCustomiseChar")
    }
    let ce = !1;
    var Ae = Ck(7937),
      ye = Ck(1554),
      Ue = Ck(931),
      Re = Ck(42943),
      le = Ck(1703),
      pe = Ck(7182),
      ne = Ck(13898);
    let fe = !1;

    function Ze() {
      return {
        joinStarted: wk.b,
        language: ye.e.get().getCurrentLanguageCode()
      }
    }

    function ae() {
      return new Promise((kk => {
        (0, Ae.r)(kk)
      }))
    }

    function qe() {
      (0, wk.b)() || (0, ne.loadWasmPlayAhead)().catch((kk => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", kk)
      }))
    }

    function be(kk) {
      (0, pe.b)(), fe || (0, Re.c)({
        step: "skip",
        reason: kk
      })
    }

    function re() {
      (0, wk.b)() ? be("join_first"): (0, ne.importClientLoad)().then((async kk => {
        if ((0, wk.b)()) return void be("join_first");
        fe = !0, (0, le.h)("prefetch");
        const ek = kk.startLoadAheadOfJoin(Ze());
        (0, Ue.h)((() => {
          (0, wk.b)() || kk.probeWebgl2AheadOfJoin()
        })), await ek, (0, pe.b)(), (0, Ue.h)(qe)
      }), (kk => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", kk), be("chunk_failed")
      }))
    }
    var Me = Ck(1175),
      je = Ck(1279),
      Le = Ck(1420);

    function ze() {
      Le.userContextManager.getCurrentUserContext().then((kk => {
        kk.markTrafficCodeWanted()
      }), (() => {}))
    }
    let he = null;

    function De(kk, ek) {
      (he ??= (0, Ok.r)(vk.W).then((kk => !0 === kk), (() => !1)), he).then((async Ck => {
        if (!Ck || !ek()) return;
        const Xk = await (0, ne.loadWasmPlay)();
        ek() && Xk.loadGameAheadOfCode(kk, ek)
      })).catch((() => {}))
    }

    function Ee() {
      return Promise.all([Ck.e(274), Ck.e(279)]).then((() => Ck(55270)))
    }

    function se() {
      return Ck.e(274).then((() => Ck(55272)))
    }
    async function Ie() {
      return await async function() {
        if ((0, Ae.c)()) {
          if ((0, ik.e)()) try {
            await (0, Ae.o)("wasm loads ahead");
            const kk = await (0, ne.importClientLoad)();
            fe = !0, (0, le.h)("prefetch"), await Promise.race([kk.startLoadAheadOfJoin(Ze()), ae()]), await (0, Ae.o)("wasm previews");
            const {
              pagePreviews: ek
            } = await Promise.all([Ck.e(227), Ck.e(106), Ck.e(122), Ck.e(308), Ck.e(152), Ck.e(291), Ck.e(123), Ck.e(316), Ck.e(312), Ck.e(113), Ck.e(290), Ck.e(60), Ck.e(205), Ck.e(349), Ck.e(311), Ck.e(85)]).then((() => Ck(55315)));
            ek().prefetch((0, Ae.c)() ? Ae.o : void 0)
          } catch (kk) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", kk)
          }
          await ae()
        }
      }(), (0, ne.loadWasmPreviews)()
    }
    ce || (ce = !0, document.addEventListener("keydown", (kk => {
      ! function(kk, ek) {
        if (!Tk.b.get("isKeydownEnabled") || kk.repeat || (0, Qe.c)(kk)) return;
        if ("Escape" !== kk.key && (0, Qe.f)(kk.target)) return;
        const Ck = kk.code;
        "Escape" === kk.key ? (0, Je.k)(kk) : Pe.t.OpenSettingsPage.includes(Ck) ? (0, Je.P)(kk, ue.q.SETTINGS) : Pe.t.OpenSettings.includes(Ck) ? (0, Je.N)(kk) : Pe.t.OpenCharacterCustomization.includes(Ck) ? (0, Ke.b)() || (0, Je.P)(kk, ue.q.CUSTOMISATION, ek()) : Pe.t.ShowDebugOverlay.includes(Ck) && Tk.b.set({
          showDebugOverlay: !Tk.b.get("showDebugOverlay")
        })
      }(kk, xe)
    })), document.addEventListener("pointerup", de, !0), document.addEventListener("click", de, !0)), (0, ik.e)() ? (0, Vk.e)(re) : be("save_data");
    const te = Tk.b.get("router");
    null === te ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function kk(ek) {
        if ((0, je.h)(ek.state.location.pathname)) return ze(), void(0, ne.loadWasmPlay)().catch((() => {}));
        const Ck = ek.subscribe((Xk => {
          (0, je.h)(Xk.location.pathname) && (Ck(), ze(), (0, Me.g)().then((() => {
            kk(ek)
          })))
        }))
      }(te),
      function() {
        const {
          canUseShaderPacks: kk
        } = Jk.featureFlags.settings;
        var ek, Xk;
        (0, dk.l)(kk) && !(0, dk.i)(kk) && (ek = Pk.f.getItem(ck), Xk = Date.now(), "number" !== typeof ek || Xk < ek || Xk - ek >= Ak) && (0, Vk.e)((() => {
          (async function() {
            if ("landingPage" !== Tk.b.get("gameState")) return;
            const kk = await (0, xk.e)();
            if (void 0 === (null === kk || void 0 === kk ? void 0 : kk.listing)) return;
            Pk.f.setItem(ck, Date.now());
            const {
              followListingUpdates: ek
            } = await Promise.all([Ck.e(106), Ck.e(202), Ck.e(203), Ck.e(200)]).then((() => Ck(55311)));
            await ek(kk, kk.listing) || Pk.f.removeItem(ck)
          })().catch((kk => {
            console.error("Failed to check the shader pack listing for an update", kk)
          }))
        }))
      }(), uk.shaderPackPage.prefetchHint() && (0, ik.e)() && (0, Vk.e)((() => {
        (0, wk.b)() || (0, Yk.d)() || (0, Kk.shaderPackPresetTestUndecided)() || (0, Qk.shaderPackPresetV2Undecided)() || (0, Kk.shaderPackPresetTestLeftHere)() || (0, Gk.c)() || ((0, dk.d)(!0), uk.shaderPackPage.loadAhead().finally((() => {
          (0, dk.d)(!1)
        })))
      }));
    const We = function(kk) {
      const ek = function(kk) {
        return async function(ek, Ck, Tk, wk, ik, Gk, Vk) {
          let {
            retrying: Yk,
            state: dk
          } = ek;
          const uk = Yk ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let Kk, Qk = performance.now();
          Gk.addEventListener("abort", (() => {
            (0, sk.c)()
          }), {
            once: !0
          });
          const {
            serverWait: Jk
          } = dk, Pk = function() {
            let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return we(Ck, Tk, ik, Gk, kk, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kk, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, yk.L)(wk)) {
            if (Gk.aborted) return Xe();
            const kk = Ck instanceof Uk.f || Yk ? null : (0, Ik.o)((0, Ik.i)(Ck, Tk));
            let ek = await (null !== kk && void 0 !== kk ? kk : Pk(!1, Yk)),
              Xk = null === kk ? ek : null;
            if (null !== kk && performance.now() - ek.at > Te && !Gk.aborted) {
              const kk = await Pk(!0);
              Xk = kk, kk.result.isError() && !ek.result.isError() || (ek = kk)
            }
            const Sk = await (0, Wk.m)(ek, (kk => Pk(!1, !1, !0, kk)), Jk);
            if (null === Sk) return Xe();
            Sk !== ek && (Xk = Sk), null !== Xk && (null === uk || void 0 === uk || uk.markAnswer("own", Xk)), ek = Sk;
            const wk = ek.result;
            if (Qk = ek.at, Gk.aborted || bk.g.matchmakingEnded(wk.isError() ? null : ek.at), wk.isError()) {
              const kk = wk.asError();
              return console.log("Join room did not succeed, reason:", kk.message), kk.forward()
            }
            Kk = wk.getValue(), hk.h.afterMatchmade(Kk.endpoint)
          } else {
            bk.g.skipPlayWait(), Se(Ck, Tk, ik, Gk, (0, sk.c)());
            const kk = ie(wk.replace("https://", "").replace("http://", ""));
            if (kk.isError()) return kk.asError().forward();
            Kk = {
              endpoint: kk.getValue(),
              gameNameWithVariation: Tk,
              lobbyName: Ck instanceof Uk.f ? Ck.getLobbyName() : Ck
            }
          }
          if (Gk.aborted) return Xe();
          console.log(`Connecting to ${Kk.gameNameWithVariation} in lobby ${Kk.lobbyName} on game server ${Kk.endpoint}`), nk.k.Xd("matchmakeAndPlayStepCompleted", {
            step: Sk.k.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, Zk.j)((0, yk.L)(wk) ? uk : null), dk.loadStartMarked || (qk.d.markGameLoadStart((0, Dk.g)()), dk.loadStartMarked = !0), (0, Mk.p)({
            websocketUrl: Kk.endpoint,
            gameNameWithVariation: Kk.gameNameWithVariation,
            lobbyName: Kk.lobbyName
          }), nk.k.Xd("loadingScreenState", "loadingPage:loadingGame");
          const xk = async () => {
            const kk = await async function(kk, ek, Ck) {
              const Xk = await (0, Wk.m)(await kk(!1, !1), (ek => kk(!0, ek)), Ck);
              if (null === Xk) return Xe();
              const Sk = Xk.result;
              if (!Sk.isError() && !ek.aborted) {
                const {
                  endpoint: kk,
                  gameNameWithVariation: ek,
                  lobbyName: Ck
                } = Sk.getValue();
                (0, Mk.p)({
                  websocketUrl: kk,
                  gameNameWithVariation: ek,
                  lobbyName: Ck
                })
              }
              return Sk
            }(((kk, ek) => Pk(!1, !0, kk, ek)), Gk, Jk);
            return kk.isError() || (Kk = kk.getValue(), Qk = performance.now()), kk
          }, ck = !(0, yk.L)(wk), Ak = async ek => {
            const Ck = await kk({
              place: Kk,
              userContext: ik,
              direct: ck,
              matchedAt: Qk,
              rematch: xk
            }, ek);
            return Ck.isError() && !ek.aborted && hk.h.afterAttemptFailed(Kk.endpoint, Ck.asError().debugResult), Ck
          }, lk = () => (0, Rk.m)(new URL(Kk.endpoint).hostname), pk = lk() ? performance.now() : null, ak = ck ? {
            result: await Ak(Gk),
            blockedAt: null,
            failureChecked: !1
          } : await async function(kk, ek, Ck) {
            const Xk = new fk.d(Ck),
              Sk = new AbortController;
            let Tk = null,
              wk = !1,
              ik = null;
            const Gk = hk.h.checkStalledJoin(kk, Sk.signal, (() => wk)).then((kk => {
              ik = kk, "blocked" === kk && (Tk = performance.now(), Xk.controller.abort())
            }));
            try {
              const kk = await ek(Xk.signal);
              return wk = kk.isError() && void 0 !== kk.asError().debugResult.gameServerUnreachable, Sk.abort(), wk && await Gk, {
                result: kk,
                blockedAt: Tk,
                failureChecked: "reported" === ik
              }
            } finally {
              Sk.abort(), Xk.unfollow()
            }
          }(Kk.endpoint, Ak, Gk);
          let jk = null !== pk && void 0 !== pk ? pk : ak.blockedAt,
            Lk = ak.result;
          const zk = () => null === jk ? null : performance.now() - jk,
            tk = Lk.isError() && !0 === Lk.asError().debugResult.rematch,
            Hk = tk && !Yk;
          let vk = null;
          if (!Lk.isError() || ck || Gk.aborted || tk || null !== ak.blockedAt || ak.failureChecked || (vk = await hk.h.afterJoinFailed(Kk.endpoint, Lk.asError().debugResult, zk())), Lk.isError() && !ck && ("reroute" === vk || !Gk.aborted && (Hk || null !== ak.blockedAt))) {
            if (tk || (jk ??= performance.now(), nk.k.Xd("gameServerRouteSwitched")), Gk.aborted) return Ce(jk), Xe();
            console.log("Matchmaking again"), dk.matchmadeAgain = !0;
            const kk = await xk();
            if (kk.isError()) return kk.asError().forward();
            if (Gk.aborted) return Ce(jk), Xe();
            Lk = await Ak(Gk), vk = null, !Lk.isError() || Gk.aborted || tk && !lk() || (vk = await hk.h.afterJoinFailed(Kk.endpoint, Lk.asError().debugResult, zk()))
          }
          if (Lk.isError() && "retry" === vk && !Gk.aborted && hk.h.takeAutoRetry()) {
            if (!await hk.h.waitToRetry(Gk)) return Xe();
            console.log("Joining through Cloudflare again"), dk.matchmadeAgain = !0;
            const kk = await xk();
            if (Gk.aborted) return Xe();
            if (kk.isError()) return hk.h.afterAutoRetryFailed(null), Lk.asError().forward();
            if (Lk = await Ak(Gk), Lk.isError() && !Gk.aborted) {
              const kk = Lk.asError().debugResult;
              await hk.h.afterJoinFailed(Kk.endpoint, kk, null), hk.h.afterAutoRetryFailed(kk)
            } else if (!Lk.isError()) {
              var mk;
              hk.h.afterAutoRetryJoined(null !== (mk = zk()) && void 0 !== mk ? mk : 0)
            }
          }
          return Lk.isError() ? (!0 === Lk.asError().debugResult.ik && Gk.aborted && Ce(jk), Lk.asError().forward()) : (hk.h.afterJoined(Kk.endpoint), nk.k.Xd("joinedGame", {
            gameNameWithVariation: Kk.gameNameWithVariation,
            lobbyName: Kk.lobbyName
          }), (0, rk.bb)(), (0, Ek.f)(), Xk.d.value({
            gameNameWithVariation: Kk.gameNameWithVariation,
            lobbyName: Kk.lobbyName
          }))
        }
      }(kk);
      return function() {
        for (var kk = arguments.length, Ck = new Array(kk), Xk = 0; Xk < kk; Xk++) Ck[Xk] = arguments[Xk];
        const [Sk, , Tk, , wk, ik] = Ck, Gk = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new Wk.d(wk, (kk => {
            nk.k.Xd("waitingForServer", kk)
          }))
        };
        return ee((kk => ek({
          retrying: kk,
          state: Gk
        }, ...Ck)), {
          direct: !(0, yk.L)(Tk),
          quickPlay: (0, yk.L)(Sk),
          updateRejoin: ik,
          review: (0, Mk.i)(),
          matchmadeAgain: () => Gk.matchmadeAgain
        }, wk)
      }
    }((async function(kk, ek) {
      let {
        place: Ck,
        userContext: Tk,
        direct: wk,
        matchedAt: ik,
        rematch: Gk
      } = kk;
      const Vk = wk ? 1 / 0 : ik;
      let Yk;
      try {
        Yk = await (0, ne.loadWasmPlay)()
      } catch (dk) {
        return console.error("The wasm client did not load:", dk), (0, Mk.p)({
          websocketUrl: null
        }), Xk.d.errorWithCode(String(dk), Sk.k.CONNECT_TO_GAME_SERVER, {
          error: dk,
          severity: ek.aborted ? "low" : "medium",
          ik: ek.aborted
        })
      }
      return Yk.playWasmGame({
        userContext: Tk,
        place: Ck,
        matchedAt: Vk,
        rematch: Gk
      }, ek)
    }));

    function He() {
      return (0, ne.loadWasmPlay)().catch((() => {})), We(...arguments)
    }
  },
  10377: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Qk,
      h: () => yk,
      j: () => xk,
      l: () => ck,
      n: () => Pk
    });
    var Xk = Ck(10393),
      Sk = Ck(1788),
      Tk = Ck(34),
      wk = Ck(814),
      ik = Ck(1541),
      Gk = Ck(2453),
      Vk = Ck(10385),
      Yk = Ck(2560),
      dk = Ck(1777),
      uk = Ck(1753);
    const Kk = 216e5,
      Qk = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      Jk = "gameServerRoute";

    function Pk(kk, ek) {
      return kk.replace(/\/\/[^/:?]+/, `//${ek}`)
    }

    function xk(kk) {
      return new URL(kk).hostname
    }
    async function ck(kk, ek) {
      const Ck = performance.now(),
        Xk = await (0, ik.u)(kk, {
          cache: "no-store"
        }, ek, (async kk => {
          const ek = Math.round(performance.now() - Ck);
          return {
            answer: await Ak(kk),
            ms: ek
          }
        }));
      return null !== Xk && void 0 !== Xk ? Xk : {
        answer: "none",
        ms: 0
      }
    }
    async function Ak(kk) {
      if (!kk.ok) {
        const ek = await kk.text().catch((() => ""));
        return 403 === kk.status && ek === Xk.e ? "ipv6Refused" : "other"
      }
      const ek = await kk.json().catch((() => null));
      return "object" === typeof ek && null !== ek && Number.isFinite(ek.version) ? "ours" : "other"
    }
    const yk = new class {
      constructor(kk) {
        this.deps = kk, this.autoRetriesLeft = 1, this.aliasFailedAt = null, this.directRttTimed = !1
      }
      hostFor(kk) {
        return (0, Xk.q)(kk) && this.holdsAlias() ? (0, Xk.i)(kk) : kk
      }
      async afterJoinFailed(kk, ek) {
        let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const Sk = xk(kk);
        return (0, Xk.m)(Sk) ? await this.afterAliasJoinFailed(Sk, ek, Ck) : void 0 !== ek.gameServerUnreachable && this.checksJoinsTo(Sk) && this.settle(await this.check(Sk)) ? "reroute" : null
      }
      afterAttemptFailed(kk, ek) {
        let {
          joinFailure: Ck
        } = ek;
        this.deps.enabled && void 0 !== Ck && "refused" !== Ck.at && (0, Xk.q)(xk(kk)) && this.deps.report("game_server_route", `direct_join_failed:${Ck.at}`, Ck.code)
      }
      async afterEarlySilence(kk, ek) {
        const Ck = xk(kk),
          Sk = this.stored();
        if ((0, Xk.m)(Ck) && "cloudflare" === (null === Sk || void 0 === Sk ? void 0 : Sk.route) && Sk.until - this.deps.now() <= Kk && this.deps.storage.removeItem(Jk), !this.deps.enabled || !(0, Xk.q)(Ck)) return null;
        const Tk = (0, Xk.i)(Ck),
          wk = this.probeHost(Tk, 4e3);
        if (await this.deps.silenceSwitchOff()) return null;
        const {
          answer: ik
        } = await wk;
        return "ours" !== ik ? "none" === ik ? "unanswered" : null : (this.deps.report("game_server_route", "early_silence", ek), Pk(kk, Tk))
      }
      afterCarried(kk) {
        this.deps.report("game_server_route", "early_silence_carried", kk), "cloudflare" !== this.heldRoute() && this.store({
          route: "cloudflare",
          until: this.deps.now() + Kk
        })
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
        const ek = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(ek, kk).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(kk) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_retry_joined", kk)
      }
      afterAutoRetryFailed(kk) {
        if (!this.deps.enabled) return;
        if (null === kk) return void this.deps.report("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: ek
        } = kk;
        void 0 === ek ? this.deps.report("game_server_route", "cf_retry_failed:other", 0) : "refused" === ek.at ? this.deps.report("game_server_route", "cf_retry_failed:refused", ek.code) : this.deps.report("game_server_route", `cf_retry_failed:${ek.at}`, ek.code)
      }
      afterMatchmade(kk) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const ek = (0, Xk.m)(xk(kk));
        this.deps.report("game_server_route", ek ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(kk, ek, Ck) {
        const Xk = xk(kk);
        if (!this.deps.enabled || !this.checksJoinsTo(Xk) || !await this.deps.seatLegs.whenSlow(ek)) return null;
        const Sk = this.deps.seatLegs.answered,
          Tk = await this.check(Xk);
        return Ck() ? this.settle(Tk) ? "blocked" : "reported" : "blocked" !== Tk.outcome || ek.aborted || this.deps.seatLegs.answered !== Sk ? null : (this.settle(Tk), "blocked")
      }
      afterAliasJoinLeft(kk) {
        this.deps.enabled && this.deps.report("game_server_route", "cf_join_left", kk)
      }
      afterJoined(kk) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const ek = xk(kk),
          Ck = (0, Xk.m)(ek);
        if (!Ck && !(0, Xk.q)(ek)) return;
        Ck && this.deps.report("game_server_route", "cf_join", 0);
        const Sk = Ck || this.deps.random() < .01,
          Tk = this.deps.sampledPage && !this.directRttTimed;
        if (!Sk && !Tk) return;
        this.directRttTimed = !0;
        const wk = Ck ? (0, Xk.j)(ek) : ek;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(wk, "direct", "direct_failed"), Sk && await this.reportRtt((0, Xk.i)(wk), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(kk, ek, Ck) {
        var Xk;
        let {
          gameServerUnreachable: Sk,
          joinFailure: Tk
        } = ek;
        return void 0 === Tk ? null : "refused" === Tk.at ? (this.deps.report("game_server_route", "cf_join_refused", Tk.code), null) : (this.deps.report("game_server_route", `cf_join_failed:${Tk.at}`, Tk.code), null !== Ck && this.deps.report("game_server_route", "cf_failed_since_route", Ck), this.aliasFailedAt = this.deps.now(), void 0 === Sk ? null : "cloudflare" === (null === (Xk = this.stored()) || void 0 === Xk ? void 0 : Xk.route) && "ours" === (await this.probeHost(kk)).answer ? "cloudflare" === this.heldRoute() && Qk.has(Tk.at) ? "retry" : null : (this.deps.report("game_server_route", "cf_unreachable", 0), this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(kk) {
        return (0, Xk.q)(kk) && "direct" !== this.heldRoute()
      }
      settle(kk) {
        let {
          outcome: ek,
          cfMs: Ck
        } = kk;
        return this.deps.report("game_server_route", ek, Ck), "blocked" === ek && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(kk) {
        const ek = this.probeHost((0, Xk.i)(kk));
        if ("none" !== (await this.probeHost(kk)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: Ck,
          ms: Sk
        } = await ek;
        return "ours" !== Ck && "ipv6Refused" !== Ck ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(kk)).answer ? {
          outcome: "direct_reachable",
          cfMs: Sk
        } : {
          outcome: "ipv6Refused" === Ck ? "blocked_ipv6" : "blocked",
          cfMs: Sk
        }
      }
      async reportRtt(kk, ek, Ck) {
        const Xk = "ours" === (await this.probeHost(kk)).answer ? await this.probeHost(kk) : null;
        "ours" === (null === Xk || void 0 === Xk ? void 0 : Xk.answer) ? this.deps.report("game_server_rtt", ek, Xk.ms): this.deps.report("game_server_rtt", Ck, 0)
      }
      probeHost(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 8e3;
        return this.deps.probe(`https://${kk}/version`, ek)
      }
      stored() {
        return function(kk) {
          if ("object" !== typeof kk || null === kk) return null;
          const {
            route: ek,
            until: Ck
          } = kk;
          return "cloudflare" !== ek && "direct" !== ek || "number" !== typeof Ck ? null : {
            route: ek,
            until: Ck
          }
        }(this.deps.storage.getItem(Jk))
      }
      heldRoute() {
        const kk = this.stored();
        return null !== kk && kk.until > this.deps.now() ? kk.route : null
      }
      store(kk) {
        this.deps.storage.setItem(Jk, kk)
      }
    }({
      storage: Tk.f,
      silenceSwitchOff: () => (0, uk.e)(Sk.o, {
        maxAgeMs: 0,
        timeoutMs: 4e3
      }),
      probe: ck,
      report: Yk.M,
      sampledPage: dk.b,
      enabled: !(0, wk.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: kk => new Promise((ek => {
        setTimeout(ek, kk)
      })),
      sleep: Gk.c,
      seatLegs: Vk.h
    })
  },
  42911: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => uk,
      f: () => Yk,
      h: () => Kk,
      k: () => dk
    });
    var Xk = Ck(156),
      Sk = Ck(1148),
      Tk = Ck(1236),
      wk = Ck(34);
    const ik = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      Gk = "playSessionGameNameWithVariation",
      Vk = "wasMatchmakePlayer";

    function Yk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
      (0, Tk.f)(kk, ik)
    }

    function dk() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).setItem(Vk, !0)
    }

    function uk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g;
      return (0, Tk.c)(kk, ik)
    }

    function Kk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wk.g;
      const Ck = (0, Tk.c)(ek, ik),
        Yk = function(kk) {
          const ek = kk.getItem(Gk);
          return "string" !== typeof ek ? null : ek
        }(ek),
        dk = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).getItem(Vk)
        }(ek);
      let uk;
      return uk = null !== Ck && null !== Yk && (0, Tk.e)(ek, ik) && function(kk, ek, Ck) {
          const Sk = (0, Xk.Kb)(kk),
            Tk = (0, Xk.Kb)(ek),
            wk = (0, Xk.Db)(kk),
            ik = (0, Xk.Db)(ek);
          return !(Sk !== Tk || !Ck) || Sk === Tk && wk === ik
        }(Yk, kk, dk) ? Ck : (0, Sk.c)(), (0, Tk.i)(ek, ik, uk), ek.setItem(Gk, kk),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wk.g).removeItem(Vk)
        }(ek), uk
    }
  },
  42903: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Zk,
      f: () => ak
    });
    var Xk = Ck(149),
      Sk = Ck(145),
      Tk = Ck(1029),
      wk = Ck(6262),
      ik = Ck(438),
      Gk = Ck(4141),
      Vk = Ck(156),
      Yk = Ck(460),
      dk = Ck(2607),
      uk = Ck(1649),
      Kk = Ck(7693),
      Qk = Ck(116),
      Jk = Ck(814),
      Pk = Ck(2501),
      xk = Ck(769),
      ck = Ck(42911),
      Ak = Ck(34),
      yk = Ck(1227),
      Uk = Ck(2265),
      Rk = Ck(1037),
      lk = Ck(42488),
      pk = Ck(1808),
      nk = Ck(39980),
      fk = Ck(2356);

    function Zk() {
      var kk, ek;
      return [...null !== (kk = navigator.languages) && void 0 !== kk ? kk : [null !== (ek = navigator.language) && void 0 !== ek ? ek : "none"], "En-Gb"]
    }

    function ak(kk, ek, Ck, ak, qk) {
      const bk = (0, Xk.k)(ek) ? (0, Xk.u)(ek) : null,
        rk = kk.isLoggedIn() && void 0 !== (0, Sk.e)(Tk.l, Jk.siteUsed) ? (0, Rk.i)() : null,
        {
          review: Mk
        } = (0, pk.c)(),
        jk = {
          cookies: (0, Pk.getAllCookiesForGameNameWithVariation)(ek),
          isMobile: (0, Qk.isMobile)(),
          isUsingCustomGameTexturePack: null !== bk && qk(bk),
          generalCookies: {
            joinDiscord: !!Ak.f.getItem("DiscordPressed"),
            newGo: Kk.e,
            ...(0, Uk.e)(kk.getMetricsCookies()),
            trafficCode: ak,
            compliance: Qk.compliance,
            [wk.c]: String(!(0, nk.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, Qk.getBrowserName)(),
            version: (0, Qk.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, Qk.getPlatformType)(),
            deviceType: (0, xk.c)()
          },
          isLoggedIn: kk.isLoggedIn(),
          lobbyName: Ck,
          languages: Zk(),
          version: ik.b,
          siteUsed: Jk.siteUsed,
          subsiteUsed: Jk.subsiteUsed,
          playSessionId: (0, ck.h)(ek),
          visitSessionId: (0, yk.g)(),
          clientReason: dk.l.reason,
          budgetBasis: (0, lk.f)(),
          utcOffsetMinutes: (0, Gk.e)(),
          inputClass: (0, fk.d)(),
          ...null !== uk.n && {
            diagClaim: uk.n.claimId
          },
          ...null !== rk && {
            webGpuLoss: rk
          },
          ...null !== Mk && {
            review: Mk
          }
        };
      return null !== bk && (0, Vk.sc)(bk) ? (jk.lobbyName = (0, Xk.j)(bk, (0, Xk.r)(ek), Ck), {
        roomName: `classic_${Yk.f}`,
        joinOptions: jk
      }) : {
        roomName: ek,
        joinOptions: jk
      }
    }
  },
  42943: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Sk
    });
    var Xk = Ck(1644);

    function Sk(kk) {
      const ek = Math.round(performance.now());
      if ("finish" === kk.step) {
        const {
          tookMs: Ck,
          ...Sk
        } = kk;
        (0, Xk.logClientMeasurement)("wasm_load_ahead", {
          ms: ek,
          took: Math.round(Ck)
        }, Sk)
      } else(0, Xk.logClientMeasurement)("wasm_load_ahead", {
        ms: ek
      }, kk)
    }
  },
  10393: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Gk,
      i: () => Sk,
      j: () => Tk,
      m: () => wk,
      q: () => ik
    });
    const Xk = "cf-";

    function Sk(kk) {
      return `${Xk}${kk}`
    }

    function Tk(kk) {
      return kk.slice(Xk.length)
    }

    function wk(kk) {
      return kk.startsWith(Sk("game-server-"))
    }

    function ik(kk) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(kk)
    }
    const Gk = "ipv6_unsupported"
  },
  42930: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Sk
    });
    var Xk = Ck(135);

    function Sk(kk) {
      var ek, Ck;
      return null !== (ek = null === (Ck = (0, Xk.q)(kk)) || void 0 === Ck ? void 0 : Ck.defaultListedVariation) && void 0 !== ek ? ek : kk
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);