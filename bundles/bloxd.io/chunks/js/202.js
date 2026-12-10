export const id = 202;
export const ids = [202];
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
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);