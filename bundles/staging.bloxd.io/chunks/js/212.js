export const id = 212;
export const ids = [211, 212];
export const modules = {
  12207: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY,
      f: () => BY
    });
    var lY = bY(898),
      HY = bY(2178);
    class vY {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(YY) || this.marks.set(YY, QY)
      }
      markAnswer(YY, QY) {
        this.mark("ahead" === YY ? "phase_ahead_answered" : "phase_own_answered", QY.at);
        const bY = "ahead" === YY ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === QY.askedAt || this.asks.has(bY) || this.asks.set(bY, {
          sentAtMs: QY.askedAt,
          readAtMs: QY.at
        })
      }
      arrivals() {
        return lY.O.flatMap((YY => {
          const QY = this.asks.get(YY),
            bY = void 0 === QY ? void 0 : (0, HY.d)(QY.sentAtMs, QY.readAtMs);
          return void 0 === bY ? [] : [
            [YY, bY]
          ]
        }))
      }
      marked() {
        return lY.O.flatMap((YY => {
          var QY;
          const bY = null !== (QY = this.marks.get(YY)) && void 0 !== QY ? QY : qY.marks.get(YY);
          return void 0 === bY ? [] : [
            [YY, bY]
          ]
        }))
      }
    }
    const qY = new vY;

    function BY(YY) {
      qY.mark(YY)
    }
  },
  12218: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => yY,
      d: () => vY,
      g: () => BY,
      k: () => qY,
      l: () => VY
    });
    let lY = null,
      HY = 0;

    function vY(YY, QY) {
      return `${QY}\n${null!==YY&&void 0!==YY?YY:""}`
    }

    function qY(YY) {
      null === YY && HY++, lY = YY
    }

    function BY() {
      return HY
    }

    function VY(YY) {
      const QY = lY;
      return lY = null, null !== QY && QY.key === YY ? QY.settled : null
    }

    function yY(YY, QY, bY, lY) {
      let HY = !1;
      const vY = () => {
        null !== QY && !HY && lY() && (HY = !0, QY())
      };
      null !== QY && setTimeout(vY, 0), YY.then((YY => {
        vY(), bY(YY)
      }))
    }
  },
  12199: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      importClientLoad: () => ZY,
      loadWasmPlay: () => oY,
      loadWasmPlayAhead: () => FY,
      loadWasmPreviews: () => xY
    });
    var lY = bY(5796),
      HY = bY(3088),
      vY = bY(2879),
      qY = bY(6903),
      BY = bY(4969),
      VY = bY(6946),
      yY = bY(12207);
    let pY = null;

    function ZY() {
      return Promise.all([bY.e(104), bY.e(119), bY.e(292), bY.e(158), bY.e(179), bY.e(299), bY.e(271), bY.e(178), bY.e(297), bY.e(81)]).then((() => bY(43214)))
    }

    function fY() {
      return Promise.all([bY.e(100), bY.e(104), bY.e(119), bY.e(292), bY.e(158), bY.e(179), bY.e(270), bY.e(299), bY.e(271), bY.e(178), bY.e(103), bY.e(295), bY.e(304), bY.e(297), bY.e(123), bY.e(331), bY.e(88)]).then((() => bY(43266)))
    }

    function CY() {
      Promise.all([bY.e(97), bY.e(98), bY.e(101), bY.e(100), bY.e(102), bY.e(99), bY.e(119), bY.e(329), bY.e(330), bY.e(118), bY.e(311), bY.e(300), bY.e(123), bY.e(61)]).then((() => bY(43468))).catch((() => {}))
    }

    function oY() {
      return qY.b.cancelDownloadForJoin(), (0, BY.d)(), (0, HY.f)(), (0, VY.f)(), (0, vY.j)(), CY(), ZY().then((YY => {
        let {
          startJoinLoad: QY
        } = YY;
        QY()
      }), (() => {})), pY ??= fY().then((YY => ((0, yY.f)("phase_chunk"), YY.startWasmPlay(), (0, yY.f)("phase_start"), YY.followPageUiPack((YY => {
        lY.e.showGamePack(YY)
      })), YY)), (YY => {
        throw pY = null, YY
      })), pY
    }

    function FY() {
      return CY(), bY.e(151).then((() => bY(43523))).catch((() => {})), fY().then((() => {
        (0, yY.f)("phase_chunk")
      }))
    }

    function xY() {
      return fY().then((YY => {
        YY.startWasmPreviews(), YY.prefetchWasmPreviews()
      }))
    }
  },
  12212: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => yY,
      c: () => pY
    });
    var lY = bY(720),
      HY = bY(2345),
      vY = bY(5887),
      qY = bY(6375),
      BY = bY(2289);
    const VY = new WeakSet;

    function yY(YY) {
      return !0 !== YY.iQ && !(0, BY.b)(YY.error)
    }

    function pY(YY) {
      const QY = YY.asError(),
        {
          debugResult: bY
        } = QY;
      if (VY.has(bY) || !yY(bY)) return;
      VY.add(bY), console.log("Failed to join lobby:", QY.message);
      const BY = "timedOut" === bY.gameServerUnreachable;
      (0, HY.reportClientError)("matchmake_failed", QY.message, BY ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : lY.l[QY.code]);
      const {
        error: pY
      } = bY;
      if (pY instanceof vY.m && "default" !== pY.packSource) {
        const YY = (0, qY.d)("js", "game" === pY.packSource ? "game" : "page", (0, qY.e)(pY));
        (0, HY.reportClientError)("texture_pack", pY, YY)
      }
    }
  },
  12220: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => fY,
      c: () => VY,
      d: () => yY,
      f: () => ZY,
      j: () => CY
    });
    var lY = bY(720),
      HY = bY(1555),
      vY = bY(2336);
    const qY = 5e3;

    function BY(YY) {
      return YY.code !== lY.l.REQUEST_TO_MATCHMAKING || !0 === YY.debugResult.iQ ? null : void 0 !== YY.debugResult.error ? (0, vY.c)(YY.debugResult.error) ? "unreachable" : null : YY.message === lY.m || YY.message === lY.i ? "noServer" : null
    }

    function VY(YY, QY) {
      return HY.d.errorWithCode(YY, lY.l.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== QY && Number.isFinite(QY) ? {
          retryAfterMs: QY
        } : {}
      })
    }

    function yY(YY) {
      return HY.d.errorWithCode(String(YY), lY.l.REQUEST_TO_MATCHMAKING, {
        error: YY,
        severity: "medium"
      })
    }
    const pY = new WeakSet;

    function ZY(YY) {
      pY.add(YY)
    }
    class fY {
      constructor(YY, QY) {
        this.joinSignal = YY, this.onWaiting = QY, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, pY.has(YY) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const bY = function(YY, QY) {
            let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const lY = Math.min(Math.max(YY * 2 ** QY, 2e3), 15e3);
            return Math.round(lY * (.75 + .5 * bY()))
          }(YY, null === QY ? this.restartWaits : this.transientWaits),
          lY = performance.now();
        let HY;
        return null === QY ? (this.deadline ??= lY + 18e4, HY = this.deadline) : (this.transientDeadline ??= QY + 6e4, HY = this.transientDeadline), lY + bY > HY ? "over" : (null === QY ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(YY, QY) {
            if (QY.aborted) return Promise.resolve(!1);
            return new Promise((bY => {
              const lY = () => {
                  clearTimeout(HY), bY(!1)
                },
                HY = setTimeout((() => {
                  QY.removeEventListener("abort", lY), bY(!0)
                }), YY);
              QY.addEventListener("abort", lY, {
                once: !0
              })
            }))
          }(bY, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function CY(YY, QY, bY) {
      let lY = YY,
        vY = !1;
      for (;;) {
        var VY;
        if (!lY.result.isError()) return bY.placed(), lY;
        const YY = lY.result.asError(),
          {
            retryAfterMs: yY,
            ...pY
          } = YY.debugResult,
          ZY = void 0 === yY ? BY(YY) : null;
        if (void 0 === yY && null === ZY) return lY;
        const fY = await bY.waitToAskAgain(null !== yY && void 0 !== yY ? yY : qY, null === ZY ? null : null !== (VY = lY.askedAt) && void 0 !== VY ? VY : lY.at);
        if ("left" === fY) return null;
        if ("over" === fY) {
          if (null !== ZY && !vY) return lY;
          return {
            result: HY.d.errorWithCode(YY.message, YY.code, {
              ...pY,
              serverWaitEnded: !0
            }),
            at: lY.at,
            askedAt: lY.askedAt
          }
        }
        vY ||= null !== ZY, lY = await QY("unreachable" === ZY)
      }
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);