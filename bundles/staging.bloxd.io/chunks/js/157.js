export const id = 157;
export const ids = [157];
export const modules = {
  9559: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => BY
    });
    var lY = bY(105);
    const HY = "AW-16469618203",
      vY = !(0, lY.isMobileApp)();

    function qY() {
      vY && window.gtag("config", HY)
    }

    function BY() {
      vY && (window.gtag ? window.gtag("event", "conversion", {
        send_to: `${HY}/ipUBCJKWoJUZEJvcqa09`
      }) : console.error("window.gtag not defined"))
    }
  },
  41476: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => vY,
      h: () => qY,
      j: () => BY
    });
    let lY = !1;
    const HY = [];

    function vY() {
      return lY
    }

    function qY(YY) {
      if (lY === YY) return !1;
      lY = YY;
      for (const QY of HY) QY();
      return !0
    }

    function BY(YY) {
      HY.push(YY)
    }
  },
  41454: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => BY,
      f: () => qY,
      h: () => VY
    });
    var lY = bY(41461);
    let HY = 0;
    const vY = new Set;

    function qY(YY) {
      HY++;
      const QY = (0, lY.g)(),
        bY = () => {
          if (QY(), HY--, 0 === HY)
            for (const YY of [...vY]) YY()
        };
      return YY.then(bY, bY), YY
    }

    function BY() {
      return HY > 0
    }

    function VY(YY) {
      return new Promise((QY => {
        let bY = !1;
        const lY = () => {
            bY || (bY = !0, clearTimeout(qY), vY.delete(lY), setTimeout(QY, 0))
          },
          qY = setTimeout(lY, YY);
        0 !== HY ? vY.add(lY) : lY()
      }))
    }
  },
  41431: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY,
      e: () => vY
    });
    const lY = 2;

    function HY(YY) {
      var QY;
      return !0 !== (null === YY || void 0 === YY ? void 0 : YY.saveData) && !/2g$/.test(null !== (QY = null === YY || void 0 === YY ? void 0 : YY.effectiveType) && void 0 !== QY ? QY : "")
    }

    function vY() {
      return HY(navigator.connection)
    }

    function qY(YY) {
      return function(YY, QY, bY) {
        return void 0 !== YY && HY(YY) && "cellular" !== YY.type && (bY || void 0 !== QY && QY > 0 && QY <= lY)
      }(navigator.connection, navigator.hardwareConcurrency, YY)
    }
  },
  41427: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      loadCharacterCustomisationUI: () => uQ,
      loadCharacterPreview: () => OQ,
      loadGameAheadOfCode: () => iQ,
      matchmakeAndPlay: () => UQ,
      matchmakeForAhead: () => vQ,
      setUpGame: () => WQ
    });
    var lY = bY(1555),
      HY = bY(720),
      vY = bY(16),
      qY = bY(6946),
      BY = bY(41431),
      VY = bY(1021),
      yY = bY(6228),
      pY = bY(5508),
      ZY = bY(5529),
      fY = bY(5470),
      CY = bY(5542);
    var oY = bY(105),
      FY = bY(29),
      xY = bY(5536);
    const KY = "shaderPackListingCheckedAt",
      eY = 36e5;
    var DY = bY(739),
      GY = bY(432),
      AY = bY(9274),
      LY = bY(425),
      mY = bY(41468),
      PY = bY(18),
      rY = bY(1538),
      jY = bY(2371),
      cY = bY(2178),
      hY = bY(2411),
      wY = bY(5733),
      dY = bY(1760),
      gY = bY(1765),
      zY = bY(1956),
      iY = bY(1521),
      uY = bY(41439),
      OY = bY(9263),
      WY = bY(2280),
      tY = bY(9559),
      EY = bY(6152),
      UY = bY(12218),
      NY = bY(41454),
      IY = bY(12220),
      sY = bY(912),
      nY = bY(1011),
      MY = bY(12212),
      aY = bY(1730),
      XY = bY(2336);
    const TY = {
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
      RY = new Set([...OY.d, "seat_timeout"]);

    function SY(YY, QY) {
      if (!YY.isError() || QY.direct || QY.review) return null;
      const {
        code: bY,
        debugResult: lY
      } = YY.asError(), {
        iQ: vY,
        gameRefused: qY,
        rematch: BY,
        gameServerUnreachable: VY,
        joinFailure: yY,
        error: pY
      } = lY;
      return !0 === vY || !0 === qY || !0 === BY ? null : bY === HY.l.REQUEST_TO_MATCHMAKING ? (0, XY.c)(pY) && !QY.updateRejoin && !0 !== lY.serverWaitEnded ? "matchmake" : null : bY !== HY.l.CONNECT_TO_GAME_SERVER || void 0 === yY ? null : "refused" === yY.at ? yY.code === sY.e.lobbyIsFull.code && QY.quickPlay ? "place_gone" : null : void 0 !== VY && RY.has(yY.at) ? "timedOut" === VY ? "timeout" : "network" : null
    }
    const JY = {
      readFlag: () => (0, aY.i)(nY.b, {
        timeoutMs: 2e3,
        maxAgeMs: 3e4
      }),
      pageHidden: () => "hidden" === document.visibilityState,
      route: OY.g,
      reportFailure: MY.c,
      reportOutcome: jY.v,
      now: () => performance.now()
    };
    async function kY(YY, QY, bY) {
      var lY;
      let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : JY;
      const vY = await YY(!1),
        qY = SY(vY, QY);
      if (null === qY || !0 === (null === (lY = QY.matchmadeAgain) || void 0 === lY ? void 0 : lY.call(QY))) return vY;
      HY.reportFailure(vY);
      const BY = HY.now();
      if (!await async function(YY, QY, bY, lY) {
          const {
            route: HY
          } = bY;
          if (QY.aborted || bY.pageHidden() || HY.holdsAlias() || HY.aliasFailurePending() || !HY.hasAutoRetry()) return !1;
          let vY = await bY.readFlag();
          if (!1 === vY || QY.aborted) return !1;
          if (!await HY.waitToRetry(QY) || bY.pageHidden()) return !1;
          if (null === vY) {
            if (vY = await bY.readFlag(), QY.aborted) return !1;
            null === vY && bY.reportOutcome(TY[YY].unreadable, bY.now() - lY)
          }
          return !0 === vY && !bY.pageHidden() && HY.takeAutoRetry()
        }(qY, bY, HY, BY)) return vY;
      console.log(`Joining again after a ${qY} failure`);
      const VY = await YY(!0);
      return bY.aborted ? VY.isError() ? vY : VY : VY.isError() && !(0, MY.b)(VY.asError().debugResult) ? VY : (HY.reportOutcome(VY.isError() ? TY[qY].failed : TY[qY].ok, HY.now() - BY), VY.isError() && function(YY, QY) {
        return null !== SY(YY, {
          ...QY,
          updateRejoin: !1
        }) || !0 === YY.asError().debugResult.rematch
      }(VY, QY) ? vY : VY)
    }

    function YQ(YY) {
      null !== YY && OY.g.afterAliasJoinLeft(performance.now() - YY)
    }

    function QQ() {
      return lY.d.errorWithCode("Left the game while it loaded", HY.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        iQ: !0
      })
    }

    function bQ(YY, QY, bY, lY, HY) {
      const vY = lQ(YY);
      !(0, DY.E)(vY) && (0, EY.h)() && zY.c.getLobbyKnownPlayers(bY, QY, vY).then((YY => {
        !0 !== (null === lY || void 0 === lY ? void 0 : lY.aborted) && (0, EY.j)(YY.knownPlayers, HY)
      })).catch((YY => {
        console.warn("Couldn't read the lobby's friends and network players", YY), !0 !== (null === lY || void 0 === lY ? void 0 : lY.aborted) && (0, EY.j)([], HY)
      }))
    }

    function lQ(YY) {
      return YY instanceof GY.e ? YY.getLobbyName() : YY
    }
    setTimeout((() => {
      window.initialD ? Date.now = window.initialD : console.error("window.initialD not defined")
    }), 3e3);
    const HQ = 1e4;

    function vQ(YY, QY, bY, vY) {
      let qY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
        BY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : qY,
        VY = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
        yY = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
      (0, cY.g)();
      const pY = performance.now();
      return (0, NY.f)(async function(YY, QY, bY, vY) {
        let qY = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          BY = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
          VY = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
          yY = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
        if (!(0, DY.E)(YY) && !(YY instanceof GY.e) && YY.length > LY.H) return console.error("Invalid lobby ID:", YY), lY.d.errorWithCode("This lobby link's name is too long. Ask for a new link.", HY.l.REQUEST_TO_MATCHMAKING, {
          severity: "low"
        });
        let pY = (0, EY.c)(qY);
        const ZY = () => {
          (0, EY.g)(pY) && (0, EY.c)(BY)
        };
        VY && bQ(YY, QY, bY, vY, pY);
        return await zY.c.matchmakePlayer(bY, YY, QY, (0, uY.d)(), yY, (0, gY.l)()).then((HY => {
          if (!1 === HY.succeeded) return ZY(), (0, IY.c)(HY.failReason, HY.retryAfterMs);
          const {
            gameServerHost: qY,
            lobbyName: BY,
            gameNameWithVariation: yY
          } = HY, fY = lQ(YY);
          if (void 0 !== HY.knownPlayers || (0, DY.E)(fY)) {
            var CY;
            (0, EY.j)(null !== (CY = HY.knownPlayers) && void 0 !== CY ? CY : [], pY)
          } else {
            ((0, LY.jb)(fY) !== (0, LY.jb)(BY) || !(0, LY.x)(BY) && (0, mY.d)(yY) !== (0, mY.d)(QY)) && !0 !== (null === vY || void 0 === vY ? void 0 : vY.aborted) && (0, EY.g)(pY) ? (pY = (0, EY.c)(), bQ(BY, yY, bY, vY, pY)) : !VY && !0 !== (null === vY || void 0 === vY ? void 0 : vY.aborted) && (0, EY.g)(pY) && bQ(YY, QY, bY, vY, pY)
          }
          const oY = qQ(OY.g.hostFor(qY));
          return oY.isError() ? (ZY(), oY.asError().forward()) : lY.d.value({
            endpoint: oY.getValue(),
            gameNameWithVariation: yY,
            lobbyName: BY
          })
        })).catch((YY => (console.error("Bad response from the matchmaking server:", YY), ZY(), (0, IY.d)(YY))))
      }(YY, QY, bY, vY, BY, qY, VY, yY).then((YY => ({
        result: YY,
        at: performance.now(),
        askedAt: pY
      }))))
    }

    function qQ(YY) {
      const QY = iY.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(YY);
      return QY.isError() ? lY.d.errorWithCode(QY.asError().message, HY.l.CONNECT_TO_GAME_SERVER, {
        severity: "medium"
      }) : lY.d.value(QY.getValue())
    }
    window.leaveGame = () => {
      (0, gY.n)("/")
    };
    var BQ = bY(2569),
      VQ = bY(438),
      yQ = bY(41476),
      pQ = bY(2305),
      ZQ = bY(2092),
      fQ = bY(2520),
      CQ = bY(1400);

    function oQ() {
      return !1 !== BQ.c.get("canCustomiseChar")
    }
    let FQ = !1;
    var xQ = bY(6951),
      KQ = bY(1561),
      eQ = bY(945),
      DQ = bY(41481),
      GQ = bY(1684),
      AQ = bY(12199);
    let LQ = !1;

    function mQ() {
      return {
        joinStarted: qY.d,
        language: KQ.g.get().getCurrentLanguageCode()
      }
    }

    function PQ() {
      return new Promise((YY => {
        (0, xQ.q)(YY)
      }))
    }

    function rQ() {
      (0, qY.d)() || (0, AQ.loadWasmPlayAhead)().catch((YY => {
        console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", YY)
      }))
    }

    function jQ(YY) {
      LQ || (0, DQ.d)({
        step: "skip",
        reason: YY
      })
    }

    function cQ() {
      (0, qY.d)() ? jQ("join_first"): (0, AQ.importClientLoad)().then((async YY => {
        if ((0, qY.d)()) return void jQ("join_first");
        LQ = !0, (0, GQ.r)("prefetch");
        const QY = YY.startLoadAheadOfJoin(mQ());
        (0, eQ.d)((() => {
          (0, qY.d)() || YY.probeWebgl2AheadOfJoin()
        })), await QY, (0, eQ.d)(rQ)
      }), (YY => {
        console.warn("[bloxd-wasm-client] the loads ahead of a join did not start: the join loads the client itself", YY), jQ("chunk_failed")
      }))
    }
    var hQ = bY(6080),
      wQ = bY(1296),
      dQ = bY(1447);

    function gQ() {
      dQ.userContextManager.getCurrentUserContext().then((YY => {
        YY.markTrafficCodeWanted()
      }), (() => {}))
    }
    let zQ = null;

    function iQ(YY, QY) {
      (zQ ??= (0, aY.i)(nY.r).then((YY => !0 === YY), (() => !1)), zQ).then((async bY => {
        if (!bY || !QY()) return;
        const lY = await (0, AQ.loadWasmPlay)();
        QY() && lY.loadGameAheadOfCode(YY, QY)
      })).catch((() => {}))
    }

    function uQ() {
      return Promise.all([bY.e(277), bY.e(284)]).then((() => bY(54746)))
    }

    function OQ() {
      return bY.e(277).then((() => bY(54748)))
    }
    async function WQ() {
      return await async function() {
        if ((0, xQ.d)()) {
          if ((0, BY.e)()) try {
            await (0, xQ.o)("wasm loads ahead");
            const YY = await (0, AQ.importClientLoad)();
            LQ = !0, await Promise.race([YY.startLoadAheadOfJoin(mQ()), PQ()]), await (0, xQ.o)("wasm previews");
            const {
              pagePreviews: QY
            } = await Promise.all([bY.e(199), bY.e(104), bY.e(119), bY.e(273), bY.e(292), bY.e(179), bY.e(125), bY.e(270), bY.e(271), bY.e(107), bY.e(56), bY.e(178), bY.e(295), bY.e(82)]).then((() => bY(54759)));
            QY().prefetch((0, xQ.d)() ? xQ.o : void 0)
          } catch (YY) {
            console.warn("[bloxd-wasm-client] the previews' loads ahead of need did not start: the open loads them itself", YY)
          }
          await PQ()
        }
      }(), (0, AQ.loadWasmPreviews)()
    }
    FQ || (FQ = !0, document.addEventListener("keydown", (YY => {
      ! function(YY, QY) {
        var bY, lY, HY;
        if (!vY.d.get("isKeydownEnabled") || YY.repeat || (0, pQ.e)(YY)) return;
        if ("Escape" !== YY.key && (0, pQ.i)(YY.target)) return;
        const qY = YY.code;
        "Escape" === YY.key ? (0, ZQ.n)(YY) : null !== (bY = fQ.v.OpenSettings) && void 0 !== bY && bY.includes(qY) ? CQ.b ? (0, ZQ.N)(YY) : (0, ZQ.O)(YY, VQ.n.SETTINGS) : null !== (lY = fQ.v.OpenCharacterCustomization) && void 0 !== lY && lY.includes(qY) ? (0, yQ.e)() || (0, ZQ.O)(YY, VQ.n.CUSTOMISATION, QY()) : null !== (HY = fQ.v.ShowDebugOverlay) && void 0 !== HY && HY.includes(qY) && vY.d.set({
          showDebugOverlay: !vY.d.get("showDebugOverlay")
        })
      }(YY, oQ)
    }))), (0, BY.e)() ? (0, GQ.g)((() => {
      (0, yY.f)(cQ)
    })) : jQ("save_data");
    const tQ = vY.d.get("router");
    null === tQ ? console.warn("[bloxd-wasm-client] no router as the matchmaking chunk loads: the join's loads start with the join") : function YY(QY) {
        if ((0, wQ.g)(QY.state.location.pathname)) return gQ(), void(0, AQ.loadWasmPlay)().catch((() => {}));
        const bY = QY.subscribe((lY => {
          (0, wQ.g)(lY.location.pathname) && (bY(), gQ(), (0, hQ.f)().then((() => {
            YY(QY)
          })))
        }))
      }(tQ),
      function() {
        const {
          canUseShaderPacks: YY
        } = oY.featureFlags.settings;
        var QY, lY;
        (0, ZY.k)(YY) && !(0, ZY.j)(YY) && (QY = FY.k.getItem(KY), lY = Date.now(), "number" !== typeof QY || lY < QY || lY - QY >= eY) && (0, yY.f)((() => {
          (async function() {
            if ("landingPage" !== vY.d.get("gameState")) return;
            const YY = await (0, xY.g)();
            if (void 0 === (null === YY || void 0 === YY ? void 0 : YY.listing)) return;
            FY.k.setItem(KY, Date.now());
            const {
              followListingUpdates: QY
            } = await Promise.all([bY.e(104), bY.e(176), bY.e(175), bY.e(173)]).then((() => bY(54756)));
            await QY(YY, YY.listing) || FY.k.removeItem(KY)
          })().catch((YY => {
            console.error("Failed to check the shader pack listing for an update", YY)
          }))
        }))
      }(), fY.shaderPackPage.prefetchHint() && (0, BY.e)() && (0, yY.f)((() => {
        (0, qY.d)() || (0, pY.c)() || (0, CY.shaderPackPresetTestUndecided)() || (0, CY.shaderPackPresetTestLeftHere)() || (0, VY.c)() || ((0, ZY.e)(!0), fY.shaderPackPage.loadAhead().finally((() => {
          (0, ZY.e)(!1)
        })))
      }));
    const EQ = function(YY) {
      const QY = function(YY) {
        return async function(QY, bY, vY, qY, BY, VY, yY) {
          let {
            retrying: pY,
            state: ZY
          } = QY;
          const fY = pY ? null : arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null;
          let CY, oY = performance.now();
          VY.addEventListener("abort", (() => {
            (0, EY.c)()
          }), {
            once: !0
          });
          const {
            serverWait: FY
          } = ZY, xY = function() {
            let YY = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            return vQ(bY, vY, BY, VY, YY, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY, !(arguments.length > 2 && void 0 !== arguments[2] && arguments[2]), arguments.length > 3 && void 0 !== arguments[3] && arguments[3])
          };
          if ((0, DY.E)(qY)) {
            if (VY.aborted) return QQ();
            const YY = bY instanceof GY.e || pY ? null : (0, UY.l)((0, UY.d)(bY, vY));
            let QY = await (null !== YY && void 0 !== YY ? YY : xY(!1, pY)),
              lY = null === YY ? QY : null;
            if (null !== YY && performance.now() - QY.at > HQ && !VY.aborted) {
              const YY = await xY(!0);
              lY = YY, YY.result.isError() && !QY.result.isError() || (QY = YY)
            }
            const HY = await (0, IY.j)(QY, (YY => xY(!1, !1, !0, YY)), FY);
            if (null === HY) return QQ();
            HY !== QY && (lY = HY), null !== lY && (null === fY || void 0 === fY || fY.markAnswer("own", lY)), QY = HY;
            const qY = QY.result;
            if (oY = QY.at, VY.aborted || wY.g.matchmakingEnded(qY.isError() ? null : QY.at), qY.isError()) {
              const YY = qY.asError();
              return console.log("Join room did not succeed, reason:", YY.message), YY.forward()
            }
            CY = qY.getValue(), OY.g.afterMatchmade(CY.endpoint)
          } else {
            wY.g.skipPlayWait(), bQ(bY, vY, BY, VY, (0, EY.c)());
            const YY = qQ(qY.replace("https://", "").replace("http://", ""));
            if (YY.isError()) return YY.asError().forward();
            CY = {
              endpoint: YY.getValue(),
              gameNameWithVariation: vY,
              lobbyName: bY instanceof GY.e ? bY.getLobbyName() : bY
            }
          }
          if (VY.aborted) return QQ();
          console.log(`Connecting to ${CY.gameNameWithVariation} in lobby ${CY.lobbyName} on game server ${CY.endpoint}`), PY.n.Rp("matchmakeAndPlayStepCompleted", {
            step: HY.l.REQUEST_TO_MATCHMAKING,
            totalSubSteps: 1
          }), (0, jY.j)((0, DY.E)(qY) ? fY : null), ZY.loadStartMarked || (hY.b.markGameLoadStart((0, WY.f)()), ZY.loadStartMarked = !0), (0, gY.r)({
            websocketUrl: CY.endpoint,
            gameNameWithVariation: CY.gameNameWithVariation,
            lobbyName: CY.lobbyName
          }), PY.n.Rp("loadingScreenState", "loadingPage:loadingGame");
          const KY = async () => {
            const YY = await async function(YY, QY, bY) {
              const lY = await (0, IY.j)(await YY(!1, !1), (QY => YY(!0, QY)), bY);
              if (null === lY) return QQ();
              const HY = lY.result;
              if (!HY.isError() && !QY.aborted) {
                const {
                  endpoint: YY,
                  gameNameWithVariation: QY,
                  lobbyName: bY
                } = HY.getValue();
                (0, gY.r)({
                  websocketUrl: YY,
                  gameNameWithVariation: QY,
                  lobbyName: bY
                })
              }
              return HY
            }(((YY, QY) => xY(!1, !0, YY, QY)), VY, FY);
            return YY.isError() || (CY = YY.getValue(), oY = performance.now()), YY
          }, eY = !(0, DY.E)(qY), LY = QY => YY({
            place: CY,
            userContext: BY,
            direct: eY,
            matchedAt: oY,
            rematch: KY
          }, QY), mY = () => (0, AY.j)(new URL(CY.endpoint).hostname), cY = mY() ? performance.now() : null, zY = eY ? {
            result: await LY(VY),
            blockedAt: null,
            failureChecked: !1
          } : await async function(YY, QY, bY) {
            const lY = new rY.d(bY),
              HY = new AbortController;
            let vY = null,
              qY = !1,
              BY = null;
            const VY = OY.g.checkStalledJoin(YY, HY.signal, (() => qY)).then((YY => {
              BY = YY, "blocked" === YY && (vY = performance.now(), lY.controller.abort())
            }));
            try {
              const YY = await QY(lY.signal);
              return qY = YY.isError() && void 0 !== YY.asError().debugResult.gameServerUnreachable, HY.abort(), qY && await VY, {
                result: YY,
                blockedAt: vY,
                failureChecked: "reported" === BY
              }
            } finally {
              HY.abort(), lY.unfollow()
            }
          }(CY.endpoint, LY, VY);
          let iY = null !== cY && void 0 !== cY ? cY : zY.blockedAt,
            uY = zY.result;
          const NY = () => null === iY ? null : performance.now() - iY,
            sY = uY.isError() && !0 === uY.asError().debugResult.rematch,
            nY = sY && !pY;
          let MY = null;
          if (!uY.isError() || eY || VY.aborted || sY || null !== zY.blockedAt || zY.failureChecked || (MY = await OY.g.afterJoinFailed(CY.endpoint, uY.asError().debugResult, NY())), uY.isError() && !eY && ("reroute" === MY || !VY.aborted && (nY || null !== zY.blockedAt))) {
            if (sY || (iY ??= performance.now(), PY.n.Rp("gameServerRouteSwitched")), VY.aborted) return YQ(iY), QQ();
            console.log("Matchmaking again"), ZY.matchmadeAgain = !0;
            const YY = await KY();
            if (YY.isError()) return YY.asError().forward();
            if (VY.aborted) return YQ(iY), QQ();
            uY = await LY(VY), MY = null, !uY.isError() || VY.aborted || sY && !mY() || (MY = await OY.g.afterJoinFailed(CY.endpoint, uY.asError().debugResult, NY()))
          }
          if (uY.isError() && "retry" === MY && !VY.aborted && OY.g.takeAutoRetry()) {
            if (!await OY.g.waitToRetry(VY)) return QQ();
            console.log("Joining through Cloudflare again"), ZY.matchmadeAgain = !0;
            const YY = await KY();
            if (VY.aborted) return QQ();
            if (YY.isError()) return OY.g.afterAutoRetryFailed(null), uY.asError().forward();
            if (uY = await LY(VY), uY.isError() && !VY.aborted) {
              const YY = uY.asError().debugResult;
              await OY.g.afterJoinFailed(CY.endpoint, YY, null), OY.g.afterAutoRetryFailed(YY)
            } else if (!uY.isError()) {
              var aY;
              OY.g.afterAutoRetryJoined(null !== (aY = NY()) && void 0 !== aY ? aY : 0)
            }
          }
          return uY.isError() ? (!0 === uY.asError().debugResult.iQ && VY.aborted && YQ(iY), uY.asError().forward()) : (OY.g.afterJoined(CY.endpoint), PY.n.Rp("joinedGame", {
            gameNameWithVariation: CY.gameNameWithVariation,
            lobbyName: CY.lobbyName
          }), (0, dY.bb)(), (0, tY.f)(), lY.d.value({
            gameNameWithVariation: CY.gameNameWithVariation,
            lobbyName: CY.lobbyName
          }))
        }
      }(YY);
      return function() {
        for (var YY = arguments.length, bY = new Array(YY), lY = 0; lY < YY; lY++) bY[lY] = arguments[lY];
        const [HY, , vY, , qY, BY] = bY, VY = {
          loadStartMarked: !1,
          matchmadeAgain: !1,
          serverWait: new IY.b(qY, (YY => {
            PY.n.Rp("waitingForServer", YY)
          }))
        };
        return kY((YY => QY({
          retrying: YY,
          state: VY
        }, ...bY)), {
          direct: !(0, DY.E)(vY),
          quickPlay: (0, DY.E)(HY),
          updateRejoin: BY,
          review: (0, gY.l)(),
          matchmadeAgain: () => VY.matchmadeAgain
        }, qY)
      }
    }((async function(YY, QY) {
      let {
        place: bY,
        userContext: vY,
        direct: qY,
        matchedAt: BY,
        rematch: VY
      } = YY;
      const yY = qY ? 1 / 0 : BY;
      let pY;
      try {
        pY = await (0, AQ.loadWasmPlay)()
      } catch (ZY) {
        return console.error("The wasm client did not load:", ZY), (0, gY.r)({
          websocketUrl: null
        }), lY.d.errorWithCode(String(ZY), HY.l.CONNECT_TO_GAME_SERVER, {
          error: ZY,
          severity: QY.aborted ? "low" : "medium",
          iQ: QY.aborted
        })
      }
      return pY.playWasmGame({
        userContext: vY,
        place: bY,
        matchedAt: yY,
        rematch: VY
      }, QY)
    }));

    function UQ() {
      return (0, AQ.loadWasmPlay)().catch((() => {})), EQ(...arguments)
    }
  },
  9263: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => pY,
      g: () => CY
    });
    var lY = bY(9274),
      HY = bY(29),
      vY = bY(802),
      qY = bY(1538),
      BY = bY(2421),
      VY = bY(9267),
      yY = bY(2371);
    const pY = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
      ZY = "gameServerRoute";
    async function fY(YY) {
      if (!YY.ok) {
        const QY = await YY.text().catch((() => ""));
        return 403 === YY.status && QY === lY.c ? "ipv6Refused" : "other"
      }
      const QY = await YY.json().catch((() => null));
      return "object" === typeof QY && null !== QY && Number.isFinite(QY.version) ? "ours" : "other"
    }
    const CY = new class {
      constructor(YY) {
        this.deps = YY, this.autoRetriesLeft = 1, this.aliasFailedAt = null
      }
      hostFor(YY) {
        return (0, lY.m)(YY) && this.holdsAlias() ? (0, lY.f)(YY) : YY
      }
      async afterJoinFailed(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        if (!this.deps.enabled) return null;
        const HY = new URL(YY).hostname;
        return (0, lY.j)(HY) ? await this.afterAliasJoinFailed(HY, QY, bY) : void 0 !== QY.gameServerUnreachable && this.checksJoinsTo(HY) && this.settle(await this.check(HY)) ? "reroute" : null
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
      async waitToRetry(YY) {
        const QY = 1e3 + 2e3 * this.deps.random();
        return await this.deps.sleep(QY, YY).then((() => !0), (() => !1))
      }
      afterAutoRetryJoined(YY) {
        this.deps.enabled && this.deps.HZ("game_server_route", "cf_retry_joined", YY)
      }
      afterAutoRetryFailed(YY) {
        if (!this.deps.enabled) return;
        if (null === YY) return void this.deps.HZ("game_server_route", "cf_retry_failed:matchmake", 0);
        const {
          joinFailure: QY
        } = YY;
        void 0 === QY ? this.deps.HZ("game_server_route", "cf_retry_failed:other", 0) : "refused" === QY.at ? this.deps.HZ("game_server_route", "cf_retry_failed:refused", QY.code) : this.deps.HZ("game_server_route", `cf_retry_failed:${QY.at}`, QY.code)
      }
      afterMatchmade(YY) {
        if (!this.deps.enabled || null === this.aliasFailedAt) return;
        const QY = (0, lY.j)(new URL(YY).hostname);
        this.deps.HZ("game_server_route", QY ? "manual_retry_cf" : "manual_retry_direct", this.deps.now() - this.aliasFailedAt), this.aliasFailedAt = null
      }
      async checkStalledJoin(YY, QY, bY) {
        const lY = new URL(YY).hostname;
        if (!this.deps.enabled || !this.checksJoinsTo(lY) || !await this.deps.seatLegs.whenSlow(QY)) return null;
        const HY = this.deps.seatLegs.answered,
          vY = await this.check(lY);
        return bY() ? this.settle(vY) ? "blocked" : "reported" : "blocked" !== vY.outcome || QY.aborted || this.deps.seatLegs.answered !== HY ? null : (this.settle(vY), "blocked")
      }
      afterAliasJoinLeft(YY) {
        this.deps.enabled && this.deps.HZ("game_server_route", "cf_join_left", YY)
      }
      afterJoined(YY) {
        if (!this.deps.enabled) return;
        this.aliasFailedAt = null;
        const QY = new URL(YY).hostname,
          bY = (0, lY.j)(QY);
        if (bY) this.deps.HZ("game_server_route", "cf_join", 0);
        else if (!(0, lY.m)(QY) || this.deps.random() >= .01) return;
        const HY = bY ? (0, lY.i)(QY) : QY;
        this.deps.delay(2e4).then((async () => {
          await this.reportRtt(HY, "direct", "direct_failed"), await this.reportRtt((0, lY.f)(HY), "cf", "cf_failed")
        }))
      }
      async afterAliasJoinFailed(YY, QY, bY) {
        var lY;
        let {
          gameServerUnreachable: HY,
          joinFailure: vY
        } = QY;
        return void 0 === vY ? null : "refused" === vY.at ? (this.deps.HZ("game_server_route", "cf_join_refused", vY.code), null) : (this.deps.HZ("game_server_route", `cf_join_failed:${vY.at}`, vY.code), null !== bY && this.deps.HZ("game_server_route", "cf_failed_since_route", bY), this.aliasFailedAt = this.deps.now(), void 0 === HY ? null : "cloudflare" === (null === (lY = this.stored()) || void 0 === lY ? void 0 : lY.route) && "ours" === (await this.probeHost(YY)).answer ? "cloudflare" === this.heldRoute() && pY.has(vY.at) ? "retry" : null : (this.store({
          route: "direct",
          until: this.deps.now() + 36e5
        }), null))
      }
      checksJoinsTo(YY) {
        return (0, lY.m)(YY) && "direct" !== this.heldRoute()
      }
      settle(YY) {
        let {
          outcome: QY,
          cfMs: bY
        } = YY;
        return this.deps.HZ("game_server_route", QY, bY), "blocked" === QY && (this.store({
          route: "cloudflare",
          until: this.deps.now() + 1728e5
        }), !0)
      }
      async check(YY) {
        const QY = this.probeHost((0, lY.f)(YY));
        if ("none" !== (await this.probeHost(YY)).answer) return {
          outcome: "direct_reachable",
          cfMs: 0
        };
        const {
          answer: bY,
          ms: HY
        } = await QY;
        return "ours" !== bY && "ipv6Refused" !== bY ? {
          outcome: "cf_unreachable",
          cfMs: 0
        } : "none" !== (await this.probeHost(YY)).answer ? {
          outcome: "direct_reachable",
          cfMs: HY
        } : {
          outcome: "ipv6Refused" === bY ? "blocked_ipv6" : "blocked",
          cfMs: HY
        }
      }
      async reportRtt(YY, QY, bY) {
        const lY = "ours" === (await this.probeHost(YY)).answer ? await this.probeHost(YY) : null;
        "ours" === (null === lY || void 0 === lY ? void 0 : lY.answer) ? this.deps.HZ("game_server_rtt", QY, lY.ms): this.deps.HZ("game_server_rtt", bY, 0)
      }
      probeHost(YY) {
        return this.deps.probe(`https://${YY}/version`, 8e3)
      }
      stored() {
        return function(YY) {
          if ("object" !== typeof YY || null === YY) return null;
          const {
            route: QY,
            until: bY
          } = YY;
          return "cloudflare" !== QY && "direct" !== QY || "number" !== typeof bY ? null : {
            route: QY,
            until: bY
          }
        }(this.deps.storage.getItem(ZY))
      }
      heldRoute() {
        const YY = this.stored();
        return null !== YY && YY.until > this.deps.now() ? YY.route : null
      }
      store(YY) {
        this.deps.storage.setItem(ZY, YY)
      }
    }({
      storage: HY.k,
      probe: async function(YY, QY) {
        const bY = performance.now(),
          lY = await (0, qY.m)(YY, {
            cache: "no-store"
          }, QY, (async YY => {
            const QY = Math.round(performance.now() - bY);
            return {
              answer: await fY(YY),
              ms: QY
            }
          }));
        return null !== lY && void 0 !== lY ? lY : {
          answer: "none",
          ms: 0
        }
      },
      HZ: yY.I,
      enabled: !(0, vY.isDiscordClient)(),
      now: Date.now,
      random: Math.random,
      delay: YY => new Promise((QY => {
        setTimeout(QY, YY)
      })),
      sleep: BY.b,
      seatLegs: VY.e
    })
  },
  41448: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => fY,
      e: () => pY,
      i: () => CY,
      m: () => ZY
    });
    var lY = bY(446),
      HY = bY(1171),
      vY = bY(1271),
      qY = bY(29);
    const BY = {
        idStorageKey: "playSessionId",
        lastActivityStorageKey: "playSessionLastActivityMs",
        expiryMs: 3e5
      },
      VY = "playSessionGameNameWithVariation",
      yY = "wasMatchmakePlayer";

    function pY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
      (0, vY.i)(YY, BY)
    }

    function ZY() {
      (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).setItem(yY, !0)
    }

    function fY() {
      let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m;
      return (0, vY.d)(YY, BY)
    }

    function CY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qY.m;
      const bY = (0, vY.d)(QY, BY),
        pY = function(YY) {
          const QY = YY.getItem(VY);
          return "string" !== typeof QY ? null : QY
        }(QY),
        ZY = function() {
          return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).getItem(yY)
        }(QY);
      let fY;
      return fY = null !== bY && null !== pY && (0, vY.g)(QY, BY) && function(YY, QY, bY) {
          const HY = (0, lY.Wb)(YY),
            vY = (0, lY.Wb)(QY),
            qY = (0, lY.Pb)(YY),
            BY = (0, lY.Pb)(QY);
          return !(HY !== vY || !bY) || HY === vY && qY === BY
        }(pY, YY, ZY) ? bY : (0, HY.f)(), (0, vY.k)(QY, BY, fY), QY.setItem(VY, YY),
        function() {
          (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qY.m).removeItem(yY)
        }(QY), fY
    }
  },
  41439: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => PY,
      g: () => rY
    });
    var lY = bY(753),
      HY = bY(139),
      vY = bY(1048),
      qY = bY(745),
      BY = bY(3833),
      VY = bY(446),
      yY = bY(760),
      pY = bY(2393),
      ZY = bY(1649),
      fY = bY(6655),
      CY = bY(105),
      oY = bY(802),
      FY = bY(2297),
      xY = bY(781),
      KY = bY(41448),
      eY = bY(29),
      DY = bY(1263),
      GY = bY(2113),
      AY = bY(1052),
      LY = bY(41041),
      mY = bY(1765);

    function PY() {
      var YY, QY;
      return [...null !== (YY = navigator.languages) && void 0 !== YY ? YY : [null !== (QY = navigator.language) && void 0 !== QY ? QY : "none"], "En-GB"]
    }

    function rY(YY, QY, bY, rY, jY) {
      const cY = (0, lY.m)(QY) ? (0, lY.x)(QY) : null,
        hY = YY.isLoggedIn() && void 0 !== (0, HY.e)(vY.n, oY.siteUsed) ? (0, AY.f)() : null,
        {
          review: wY
        } = (0, mY.e)(),
        dY = {
          cookies: (0, FY.getAllCookiesForGameNameWithVariation)(QY),
          isMobile: (0, CY.isMobile)(),
          isUsingCustomGameTexturePack: null !== cY && jY(cY),
          generalCookies: {
            joinDiscord: !!eY.k.getItem("DiscordPressed"),
            newGo: fY.c,
            ...(0, GY.g)(YY.getMetricsCookies()),
            trafficCode: rY,
            compliance: CY.compliance
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, CY.getBrowserName)(),
            version: (0, CY.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, CY.getPlatformType)(),
            deviceType: (0, xY.c)()
          },
          isLoggedIn: YY.isLoggedIn(),
          lobbyName: bY,
          languages: PY(),
          version: qY.e,
          siteUsed: oY.siteUsed,
          subsiteUsed: oY.subsiteUsed,
          playSessionId: (0, KY.i)(QY),
          visitSessionId: (0, DY.getVisitSessionId)(),
          clientReason: pY.p.reason,
          budgetBasis: (0, LY.j)(),
          utcOffsetMinutes: (0, BY.j)(),
          ...null !== ZY.n && {
            diagClaim: ZY.n.claimId
          },
          ...null !== hY && {
            webGpuLoss: hY
          },
          ...null !== wY && {
            review: wY
          }
        };
      return null !== cY && (0, VY.Mc)(cY) ? (dY.lobbyName = (0, lY.i)(cY, (0, lY.w)(QY), bY), {
        roomName: `classic_${yY.h}`,
        joinOptions: dY
      }) : {
        roomName: QY,
        joinOptions: dY
      }
    }
  },
  41481: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(1644);

    function HY(YY) {
      const QY = Math.round(performance.now());
      if ("finish" === YY.step) {
        const {
          tookMs: bY,
          ...HY
        } = YY;
        (0, lY.logClientMeasurement)("wasm_load_ahead", {
          ms: QY,
          took: Math.round(bY)
        }, HY)
      } else(0, lY.logClientMeasurement)("wasm_load_ahead", {
        ms: QY
      }, YY)
    }
  },
  9274: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => VY,
      f: () => HY,
      i: () => vY,
      j: () => qY,
      m: () => BY
    });
    const lY = "cf-";

    function HY(YY) {
      return `${lY}${YY}`
    }

    function vY(YY) {
      return YY.slice(lY.length)
    }

    function qY(YY) {
      return YY.startsWith(HY("game-server-"))
    }

    function BY(YY) {
      return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(YY)
    }
    const VY = "ipv6_unsupported"
  },
  41468: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => HY
    });
    var lY = bY(131);

    function HY(YY) {
      var QY, bY;
      return null !== (QY = null === (bY = (0, lY.o)(YY)) || void 0 === bY ? void 0 : bY.defaultListedVariation) && void 0 !== QY ? QY : YY
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);