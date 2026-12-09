export const id = 197;
export const ids = [197];
export const modules = {
  11338: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ae,
      f: () => ne
    });
    var le = je(856),
      Me = je(2033);
    class ae {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ee) || this.marks.set(ee, Qe)
      }
      markAnswer(ee, Qe) {
        this.mark("ahead" === ee ? "phase_ahead_answered" : "phase_own_answered", Qe.at);
        const je = "ahead" === ee ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Qe.askedAt || this.asks.has(je) || this.asks.set(je, {
          sentAtMs: Qe.askedAt,
          readAtMs: Qe.at
        })
      }
      arrivals() {
        return le.J.flatMap((ee => {
          const Qe = this.asks.get(ee),
            je = void 0 === Qe ? void 0 : (0, Me.h)(Qe.sentAtMs, Qe.readAtMs);
          return void 0 === je ? [] : [
            [ee, je]
          ]
        }))
      }
      marked() {
        return le.J.flatMap((ee => {
          var Qe;
          const je = null !== (Qe = this.marks.get(ee)) && void 0 !== Qe ? Qe : Re.marks.get(ee);
          return void 0 === je ? [] : [
            [ee, je]
          ]
        }))
      }
    }
    const Re = new ae;

    function ne(ee) {
      Re.mark(ee)
    }
  },
  11330: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      importClientLoad: () => Ke,
      loadWasmPlay: () => we,
      loadWasmPlayAhead: () => fe,
      loadWasmPreviews: () => Ne
    });
    var le = je(5312),
      Me = je(2870),
      ae = je(2724),
      Re = je(6330),
      ne = je(4625),
      Ye = je(6353),
      re = je(11338);
    let oe = null;

    function Ke() {
      return Promise.all([je.e(101), je.e(120), je.e(148), je.e(270), je.e(165), je.e(166), je.e(275), je.e(80)]).then((() => je(45118)))
    }

    function ie() {
      return Promise.all([je.e(97), je.e(101), je.e(120), je.e(148), je.e(270), je.e(165), je.e(166), je.e(245), je.e(194), je.e(308), je.e(119), je.e(275), je.e(259), je.e(344), je.e(85)]).then((() => je(45151)))
    }

    function Ae() {
      Promise.all([je.e(94), je.e(98), je.e(95), je.e(99), je.e(96), je.e(97), je.e(120), je.e(342), je.e(343), je.e(116), je.e(231), je.e(276), je.e(259), je.e(60)]).then((() => je(45277))).catch((() => {}))
    }

    function we() {
      return Re.c.cancelDownloadForJoin(), (0, ne.b)(), (0, Me.i)(), (0, Ye.g)(), (0, ae.k)(), Ae(), Ke().then((ee => {
        let {
          startJoinLoad: Qe
        } = ee;
        Qe()
      }), (() => {})), oe ??= ie().then((ee => ((0, re.f)("phase_chunk"), ee.startWasmPlay(), (0, re.f)("phase_start"), ee.followPageUiPack((ee => {
        le.d.showGamePack(ee)
      })), ee)), (ee => {
        throw oe = null, ee
      })), oe
    }

    function fe() {
      return Ae(), je.e(140).then((() => je(45324))).catch((() => {})), ie().then((() => {
        (0, re.f)("phase_chunk")
      }))
    }

    function Ne() {
      return ie().then((ee => {
        ee.startWasmPreviews(), ee.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);