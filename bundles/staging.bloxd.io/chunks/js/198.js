export const id = 198;
export const ids = [198];
export const modules = {
  11632: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => At,
      f: () => Ut
    });
    var Lt = ht(856),
      Rt = ht(2054);
    class At {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(tt) || this.marks.set(tt, pt)
      }
      markAnswer(tt, pt) {
        this.mark("ahead" === tt ? "phase_ahead_answered" : "phase_own_answered", pt.at);
        const ht = "ahead" === tt ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === pt.askedAt || this.asks.has(ht) || this.asks.set(ht, {
          sentAtMs: pt.askedAt,
          readAtMs: pt.at
        })
      }
      arrivals() {
        return Lt.L.flatMap((tt => {
          const pt = this.asks.get(tt),
            ht = void 0 === pt ? void 0 : (0, Rt.d)(pt.sentAtMs, pt.readAtMs);
          return void 0 === ht ? [] : [
            [tt, ht]
          ]
        }))
      }
      marked() {
        return Lt.L.flatMap((tt => {
          var pt;
          const ht = null !== (pt = this.marks.get(tt)) && void 0 !== pt ? pt : bt.marks.get(tt);
          return void 0 === ht ? [] : [
            [tt, ht]
          ]
        }))
      }
    }
    const bt = new At;

    function Ut(tt) {
      bt.mark(tt)
    }
  },
  11629: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      importClientLoad: () => mt,
      loadWasmPlay: () => rt,
      loadWasmPlayAhead: () => ft,
      loadWasmPreviews: () => Kt
    });
    var Lt = ht(5543),
      Rt = ht(2908),
      At = ht(2695),
      bt = ht(6639),
      Ut = ht(4685),
      Gt = ht(6668),
      et = ht(11632);
    let kt = null;

    function mt() {
      return Promise.all([ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(281), ht.e(80)]).then((() => ht(45492)))
    }

    function Tt() {
      return Promise.all([ht.e(97), ht.e(101), ht.e(120), ht.e(148), ht.e(275), ht.e(164), ht.e(165), ht.e(250), ht.e(194), ht.e(313), ht.e(119), ht.e(281), ht.e(264), ht.e(348), ht.e(85)]).then((() => ht(45527)))
    }

    function Ot() {
      Promise.all([ht.e(94), ht.e(98), ht.e(95), ht.e(99), ht.e(96), ht.e(97), ht.e(120), ht.e(346), ht.e(347), ht.e(116), ht.e(232), ht.e(282), ht.e(264), ht.e(60)]).then((() => ht(45658))).catch((() => {}))
    }

    function rt() {
      return bt.b.cancelDownloadForJoin(), (0, Ut.b)(), (0, Rt.g)(), (0, Gt.h)(), (0, At.j)(), Ot(), mt().then((tt => {
        let {
          startJoinLoad: pt
        } = tt;
        pt()
      }), (() => {})), kt ??= Tt().then((tt => ((0, et.f)("phase_chunk"), tt.startWasmPlay(), (0, et.f)("phase_start"), tt.followPageUiPack((tt => {
        Lt.b.showGamePack(tt)
      })), tt)), (tt => {
        throw kt = null, tt
      })), kt
    }

    function ft() {
      return Ot(), ht.e(140).then((() => ht(45709))).catch((() => {})), Tt().then((() => {
        (0, et.f)("phase_chunk")
      }))
    }

    function Kt() {
      return Tt().then((tt => {
        tt.startWasmPreviews(), tt.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);