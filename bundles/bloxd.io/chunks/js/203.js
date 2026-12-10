export const id = 203;
export const ids = [202, 203];
export const modules = {
  11514: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      f: () => Ef
    });
    var bf = If(861),
      ef = If(2036);
    class Lf {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ff) || this.marks.set(ff, tf)
      }
      markAnswer(ff, tf) {
        this.mark("ahead" === ff ? "phase_ahead_answered" : "phase_own_answered", tf.at);
        const If = "ahead" === ff ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === tf.askedAt || this.asks.has(If) || this.asks.set(If, {
          sentAtMs: tf.askedAt,
          readAtMs: tf.at
        })
      }
      arrivals() {
        return bf.P.flatMap((ff => {
          const tf = this.asks.get(ff),
            If = void 0 === tf ? void 0 : (0, ef.f)(tf.sentAtMs, tf.readAtMs);
          return void 0 === If ? [] : [
            [ff, If]
          ]
        }))
      }
      marked() {
        return bf.P.flatMap((ff => {
          var tf;
          const If = null !== (tf = this.marks.get(ff)) && void 0 !== tf ? tf : nf.marks.get(ff);
          return void 0 === If ? [] : [
            [ff, If]
          ]
        }))
      }
    }
    const nf = new Lf;

    function Ef(ff) {
      nf.mark(ff)
    }
  },
  11526: (ff, tf, If) => {
    If.d(tf, {
      b: () => df,
      c: () => Lf,
      f: () => Ef,
      g: () => nf,
      j: () => af
    });
    let bf = null,
      ef = 0;

    function Lf(ff, tf) {
      return `${tf}\n${null!==ff&&void 0!==ff?ff:""}`
    }

    function nf(ff) {
      null === ff && ef++, bf = ff
    }

    function Ef() {
      return ef
    }

    function af(ff) {
      const tf = bf;
      return bf = null, null !== tf && tf.key === ff ? tf.settled : null
    }

    function df(ff, tf, If, bf) {
      let ef = !1;
      const Lf = () => {
        null !== tf && !ef && bf() && (ef = !0, tf())
      };
      null !== tf && setTimeout(Lf, 0), ff.then((ff => {
        Lf(), If(ff)
      }))
    }
  },
  11508: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      importClientLoad: () => Df,
      loadWasmPlay: () => Xf,
      loadWasmPlayAhead: () => of,
      loadWasmPreviews: () => Cf
    });
    var bf = If(5463),
      ef = If(2970),
      Lf = If(2746),
      nf = If(6448),
      Ef = If(4680),
      af = If(6487),
      df = If(11514);
    let sf = null;

    function Df() {
      return Promise.all([If.e(104), If.e(119), If.e(272), If.e(155), If.e(174), If.e(173), If.e(81)]).then((() => If(41979)))
    }

    function zf() {
      return Promise.all([If.e(100), If.e(104), If.e(119), If.e(272), If.e(155), If.e(174), If.e(251), If.e(173), If.e(103), If.e(275), If.e(282), If.e(123), If.e(310), If.e(88)]).then((() => If(42024)))
    }

    function uf() {
      Promise.all([If.e(97), If.e(101), If.e(98), If.e(100), If.e(102), If.e(99), If.e(119), If.e(308), If.e(309), If.e(118), If.e(290), If.e(278), If.e(123), If.e(61)]).then((() => If(42211))).catch((() => {}))
    }

    function Xf() {
      return nf.d.cancelDownloadForJoin(), (0, Ef.c)(), (0, ef.c)(), (0, af.f)(), (0, Lf.i)(), uf(), Df().then((ff => {
        let {
          startJoinLoad: tf
        } = ff;
        tf()
      }), (() => {})), sf ??= zf().then((ff => ((0, df.f)("phase_chunk"), ff.startWasmPlay(), (0, df.f)("phase_start"), ff.followPageUiPack((ff => {
        bf.d.showGamePack(ff)
      })), ff)), (ff => {
        throw sf = null, ff
      })), sf
    }

    function of() {
      return uf(), If.e(149).then((() => If(42268))).catch((() => {})), zf().then((() => {
        (0, df.f)("phase_chunk")
      }))
    }

    function Cf() {
      return zf().then((ff => {
        ff.startWasmPreviews(), ff.prefetchWasmPreviews()
      }))
    }
  },
  11520: (ff, tf, If) => {
    If.d(tf, {
      d: () => df,
      h: () => sf
    });
    var bf = If(723),
      ef = If(2200),
      Lf = If(5534),
      nf = If(6007),
      Ef = If(2134);
    const af = new WeakSet;

    function df(ff) {
      return !0 !== ff.Ht && !(0, Ef.b)(ff.error)
    }

    function sf(ff) {
      const tf = ff.asError(),
        {
          debugResult: If
        } = tf;
      if (af.has(If) || !df(If)) return;
      af.add(If), console.log("Failed to join lobby:", tf.message);
      const Ef = "timedOut" === If.gameServerUnreachable;
      (0, ef.reportClientError)("matchmake_failed", tf.message, Ef ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : bf.o[tf.code]);
      const {
        error: sf
      } = If;
      if (sf instanceof Lf.j && "default" !== sf.packSource) {
        const ff = (0, nf.h)("js", "game" === sf.packSource ? "game" : "page", (0, nf.i)(sf));
        (0, ef.reportClientError)("texture_pack", sf, ff)
      }
    }
  },
  11533: (ff, tf, If) => {
    If.d(tf, {
      d: () => zf,
      g: () => af,
      h: () => df,
      j: () => Df,
      n: () => uf
    });
    var bf = If(723),
      ef = If(1425),
      Lf = If(2193);
    const nf = 5e3;

    function Ef(ff) {
      return ff.code !== bf.o.REQUEST_TO_MATCHMAKING || !0 === ff.debugResult.Ht ? null : void 0 !== ff.debugResult.error ? (0, Lf.d)(ff.debugResult.error) ? "unreachable" : null : ff.message === bf.r || ff.message === bf.n ? "noServer" : null
    }

    function af(ff, tf) {
      return ef.b.errorWithCode(ff, bf.o.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== tf && Number.isFinite(tf) ? {
          retryAfterMs: tf
        } : {}
      })
    }

    function df(ff) {
      return ef.b.errorWithCode(String(ff), bf.o.REQUEST_TO_MATCHMAKING, {
        error: ff,
        severity: "medium"
      })
    }
    const sf = new WeakSet;

    function Df(ff) {
      sf.add(ff)
    }
    class zf {
      constructor(ff, tf) {
        this.joinSignal = ff, this.onWaiting = tf, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, sf.has(ff) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const If = function(ff, tf) {
            let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const bf = Math.min(Math.max(ff * 2 ** tf, 2e3), 15e3);
            return Math.round(bf * (.75 + .5 * If()))
          }(ff, null === tf ? this.restartWaits : this.transientWaits),
          bf = performance.now();
        let ef;
        return null === tf ? (this.deadline ??= bf + 18e4, ef = this.deadline) : (this.transientDeadline ??= tf + 6e4, ef = this.transientDeadline), bf + If > ef ? "over" : (null === tf ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ff, tf) {
            if (tf.aborted) return Promise.resolve(!1);
            return new Promise((If => {
              const bf = () => {
                  clearTimeout(ef), If(!1)
                },
                ef = setTimeout((() => {
                  tf.removeEventListener("abort", bf), If(!0)
                }), ff);
              tf.addEventListener("abort", bf, {
                once: !0
              })
            }))
          }(If, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function uf(ff, tf, If) {
      let bf = ff,
        Lf = !1;
      for (;;) {
        var af;
        if (!bf.result.isError()) return If.placed(), bf;
        const ff = bf.result.asError(),
          {
            retryAfterMs: df,
            ...sf
          } = ff.debugResult,
          Df = void 0 === df ? Ef(ff) : null;
        if (void 0 === df && null === Df) return bf;
        const zf = await If.waitToAskAgain(null !== df && void 0 !== df ? df : nf, null === Df ? null : null !== (af = bf.askedAt) && void 0 !== af ? af : bf.at);
        if ("left" === zf) return null;
        if ("over" === zf) {
          if (null !== Df && !Lf) return bf;
          return {
            result: ef.b.errorWithCode(ff.message, ff.code, {
              ...sf,
              serverWaitEnded: !0
            }),
            at: bf.at,
            askedAt: bf.askedAt
          }
        }
        Lf ||= null !== Df, bf = await tf("unreachable" === Df)
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);