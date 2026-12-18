export const id = 230;
export const ids = [229, 230];
export const modules = {
  13010: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => te
    });
    var Me = Ne(916),
      qe = Ne(2293);
    class ye {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Pe)
      }
      markAnswer(ee, Pe) {
        this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Pe.at);
        const Ne = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Pe.askedAt || this.asks.has(Ne) || this.asks.set(Ne, {
          sentAtMs: Pe.askedAt,
          readAtMs: Pe.at
        })
      }
      arrivals() {
        return Me.$.flatMap((ee => {
          const Pe = this.asks.get(ee),
            Ne = void 0 === Pe ? void 0 : (0, qe.h)(Pe.sentAtMs, Pe.readAtMs);
          return void 0 === Ne ? [] : [
            [ee, Ne]
          ]
        }))
      }
      marked() {
        return Me.$.flatMap((ee => {
          var Pe;
          const Ne = null !== (Pe = this.marks.get(ee)) && void 0 !== Pe ? Pe : Ye.marks.get(ee);
          return void 0 === Ne ? [] : [
            [ee, Ne]
          ]
        }))
      }
    }
    const Ye = new ye;

    function te(ee) {
      Ye.mark(ee)
    }
  },
  13020: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => se,
      e: () => ye,
      g: () => te,
      h: () => Ye,
      i: () => le
    });
    let Me = null,
      qe = 0;

    function ye(ee, Pe) {
      return `${Pe}\n${null!==ee&&void 0!==ee?ee:""}`
    }

    function Ye(ee) {
      null === ee && qe++, Me = ee
    }

    function te() {
      return qe
    }

    function le(ee) {
      const Pe = Me;
      return Me = null, null !== Pe && Pe.key === ee ? Pe.settled : null
    }

    function se(ee, Pe, Ne, Me) {
      let qe = !1;
      const ye = () => {
        null !== Pe && !qe && Me() && (qe = !0, Pe())
      };
      null !== Pe && setTimeout(ye, 0), ee.then((ee => {
        ye(), Ne(ee)
      }))
    }
  },
  13003: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      importClientLoad: () => Le,
      loadWasmPlay: () => de,
      loadWasmPlayAhead: () => Ve,
      loadWasmPreviews: () => Fe
    });
    var Me = Ne(6197),
      qe = Ne(3258),
      ye = Ne(3053),
      Ye = Ne(7269),
      te = Ne(5186),
      le = Ne(7310),
      se = Ne(13010),
      Qe = Ne(6005),
      xe = Ne(29);
    let Re = null;

    function Le() {
      return Promise.all([Ne.e(110), Ne.e(125), Ne.e(315), Ne.e(200), Ne.e(172), Ne.e(295), Ne.e(322), Ne.e(199), Ne.e(321), Ne.e(86)]).then((() => Ne(43759)))
    }

    function me() {
      return Promise.all([Ne.e(106), Ne.e(110), Ne.e(125), Ne.e(315), Ne.e(200), Ne.e(172), Ne.e(295), Ne.e(322), Ne.e(294), Ne.e(199), Ne.e(109), Ne.e(337), Ne.e(318), Ne.e(354), Ne.e(353), Ne.e(325), Ne.e(321), Ne.e(129), Ne.e(355), Ne.e(93)]).then((() => Ne(43827)))
    }

    function he() {
      Promise.all([Ne.e(104), Ne.e(105), Ne.e(107), Ne.e(106), Ne.e(108), Ne.e(103), Ne.e(125), Ne.e(351), Ne.e(352), Ne.e(115), Ne.e(337), Ne.e(323), Ne.e(314), Ne.e(129), Ne.e(66)]).then((() => Ne(44045))).catch((() => {}))
    }
    let ue = null,
      He = !1;

    function Xe() {
      Ne.e(357).then((() => Ne(44098))).then((ee => {
        ee.loadIconPack()
      }), (ee => {
        console.warn("[bloxd-wasm-client] the packed icon files did not load", ee)
      }))
    }

    function de() {
      return Ye.e.cancelDownloadForJoin(), (0, te.d)(), (0, qe.f)(), (0, le.g)(), (0, ye.j)(), ue = null, (0, Qe.m)() && (0, ye.s)(Xe), (0, Qe.l)() && (He || (He = !0, xe.l.subscribe("gameJoined", (() => {
        ue = null
      })), xe.l.subscribe("gamePlayable", (() => {
        ue = performance.now()
      }))), Ne.e(55).then((() => Ne(44106))).then((ee => {
        let {
          startJsHeapCutReport: Pe
        } = ee;
        Pe(ue)
      })).catch((ee => {
        console.warn("[bloxd-wasm-client] ios_jsheap_cut_v1's MiB did not start", ee)
      }))), he(), Le().then((ee => {
        let {
          startJoinLoad: Pe
        } = ee;
        Pe()
      }), (() => {})), Re ??= me().then((ee => ((0, se.d)("phase_chunk"), ee.startWasmPlay(), (0, se.d)("phase_start"), ee.followPageUiPack((ee => {
        Me.d.showGamePack(ee)
      })), ee)), (ee => {
        throw Re = null, ee
      })), Re
    }

    function Ve() {
      return he(), Ne.e(164).then((() => Ne(44108))).catch((() => {})), me().then((() => {
        (0, se.d)("phase_chunk")
      }))
    }

    function Fe() {
      return me().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  },
  13012: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => se,
      i: () => Qe
    });
    var Me = Ne(742),
      qe = Ne(2429),
      ye = Ne(6287),
      Ye = Ne(6738),
      te = Ne(2393);
    const le = new WeakSet;

    function se(ee) {
      return !0 !== ee.fN && !(0, te.d)(ee.error)
    }

    function Qe(ee) {
      const Pe = ee.asError(),
        {
          debugResult: Ne
        } = Pe;
      if (le.has(Ne) || !se(Ne)) return;
      le.add(Ne), console.log("Failed to join lobby:", Pe.message);
      const te = "timedOut" === Ne.gameServerUnreachable;
      (0, qe.reportClientError)("matchmake_failed", Pe.message, te ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Me.m[Pe.code]);
      const {
        error: Qe
      } = Ne;
      if (Qe instanceof ye.i && "default" !== Qe.packSource) {
        const ee = (0, Ye.d)("js", "game" === Qe.packSource ? "game" : "page", (0, Ye.g)(Qe));
        (0, qe.reportClientError)("texture_pack", Qe, ee)
      }
    }
  },
  13025: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Re,
      i: () => le,
      m: () => se,
      n: () => xe,
      q: () => Le
    });
    var Me = Ne(742),
      qe = Ne(1583),
      ye = Ne(2427);
    const Ye = 5e3;

    function te(ee) {
      return ee.code !== Me.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.fN ? null : void 0 !== ee.debugResult.error ? (0, ye.h)(ee.debugResult.error) ? "unreachable" : null : ee.message === Me.o || ee.message === Me.k ? "noServer" : null
    }

    function le(ee, Pe) {
      return qe.e.errorWithCode(ee, Me.m.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== Pe && Number.isFinite(Pe) ? {
          retryAfterMs: Pe
        } : {}
      })
    }

    function se(ee) {
      return qe.e.errorWithCode(String(ee), Me.m.REQUEST_TO_MATCHMAKING, {
        error: ee,
        severity: "medium"
      })
    }
    const Qe = new WeakSet;

    function xe(ee) {
      Qe.add(ee)
    }
    class Re {
      constructor(ee, Pe) {
        this.joinSignal = ee, this.onWaiting = Pe, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Qe.has(ee) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Ne = function(ee, Pe) {
            let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const Me = Math.min(Math.max(ee * 2 ** Pe, 2e3), 15e3);
            return Math.round(Me * (.75 + .5 * Ne()))
          }(ee, null === Pe ? this.restartWaits : this.transientWaits),
          Me = performance.now();
        let qe;
        return null === Pe ? (this.deadline ??= Me + 18e4, qe = this.deadline) : (this.transientDeadline ??= Pe + 6e4, qe = this.transientDeadline), Me + Ne > qe ? "over" : (null === Pe ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ee, Pe) {
            if (Pe.aborted) return Promise.resolve(!1);
            return new Promise((Ne => {
              const Me = () => {
                  clearTimeout(qe), Ne(!1)
                },
                qe = setTimeout((() => {
                  Pe.removeEventListener("abort", Me), Ne(!0)
                }), ee);
              Pe.addEventListener("abort", Me, {
                once: !0
              })
            }))
          }(Ne, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Le(ee, Pe, Ne) {
      let Me = ee,
        ye = !1;
      for (;;) {
        var le;
        if (!Me.result.isError()) return Ne.placed(), Me;
        const ee = Me.result.asError(),
          {
            retryAfterMs: se,
            ...Qe
          } = ee.debugResult,
          xe = void 0 === se ? te(ee) : null;
        if (void 0 === se && null === xe) return Me;
        const Re = await Ne.waitToAskAgain(null !== se && void 0 !== se ? se : Ye, null === xe ? null : null !== (le = Me.askedAt) && void 0 !== le ? le : Me.at);
        if ("left" === Re) return null;
        if ("over" === Re) {
          if (null !== xe && !ye) return Me;
          return {
            result: qe.e.errorWithCode(ee.message, ee.code, {
              ...Qe,
              serverWaitEnded: !0
            }),
            at: Me.at,
            askedAt: Me.askedAt
          }
        }
        ye ||= null !== xe, Me = await Pe("unreachable" === xe)
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);