export const id = 196;
export const ids = [196];
export const modules = {
  11171: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Hb,
      e: () => rb
    });
    var Yb = Qb(885),
      Vb = Qb(2070);
    class Hb {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(bb) || this.marks.set(bb, Lb)
      }
      markAnswer(bb, Lb) {
        this.mark("ahead" === bb ? "phase_ahead_answered" : "phase_own_answered", Lb.at);
        const Qb = "ahead" === bb ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Lb.askedAt || this.asks.has(Qb) || this.asks.set(Qb, {
          sentAtMs: Lb.askedAt,
          readAtMs: Lb.at
        })
      }
      arrivals() {
        return Yb.L.flatMap((bb => {
          const Lb = this.asks.get(bb),
            Qb = void 0 === Lb ? void 0 : (0, Vb.f)(Lb.sentAtMs, Lb.readAtMs);
          return void 0 === Qb ? [] : [
            [bb, Qb]
          ]
        }))
      }
      marked() {
        return Yb.L.flatMap((bb => {
          var Lb;
          const Qb = null !== (Lb = this.marks.get(bb)) && void 0 !== Lb ? Lb : Sb.marks.get(bb);
          return void 0 === Qb ? [] : [
            [bb, Qb]
          ]
        }))
      }
    }
    const Sb = new Hb;

    function rb(bb) {
      Sb.mark(bb)
    }
  },
  11168: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      importClientLoad: () => Fb,
      loadWasmPlay: () => Gb,
      loadWasmPlayAhead: () => Tb,
      loadWasmPreviews: () => kb
    });
    var Yb = Qb(5228),
      Vb = Qb(2856),
      Hb = Qb(2725),
      Sb = Qb(6271),
      rb = Qb(4551),
      fb = Qb(6297),
      mb = Qb(11171);
    let Ab = null;

    function Fb() {
      return Promise.all([Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(274), Qb.e(79)]).then((() => Qb(44847)))
    }

    function wb() {
      return Promise.all([Qb.e(96), Qb.e(100), Qb.e(119), Qb.e(147), Qb.e(269), Qb.e(164), Qb.e(165), Qb.e(244), Qb.e(193), Qb.e(307), Qb.e(118), Qb.e(274), Qb.e(258), Qb.e(342), Qb.e(84)]).then((() => Qb(44865)))
    }

    function Xb() {
      Promise.all([Qb.e(93), Qb.e(97), Qb.e(94), Qb.e(98), Qb.e(95), Qb.e(96), Qb.e(119), Qb.e(340), Qb.e(115), Qb.e(341), Qb.e(230), Qb.e(275), Qb.e(258), Qb.e(60)]).then((() => Qb(44977))).catch((() => {}))
    }

    function Gb() {
      return Sb.c.cancelDownloadForJoin(), (0, rb.b)(), (0, Vb.f)(), (0, fb.h)(), (0, Hb.j)(), Xb(), Fb().then((bb => {
        let {
          startJoinLoad: Lb
        } = bb;
        Lb()
      }), (() => {})), Ab ??= wb().then((bb => ((0, mb.e)("phase_chunk"), bb.startWasmPlay(), (0, mb.e)("phase_start"), bb.followPageUiPack((bb => {
        Yb.b.showGamePack(bb)
      })), bb)), (bb => {
        throw Ab = null, bb
      })), Ab
    }

    function Tb() {
      return Xb(), Qb.e(139).then((() => Qb(45021))).catch((() => {})), wb().then((() => {
        (0, mb.e)("phase_chunk")
      }))
    }

    function kb() {
      return wb().then((bb => {
        bb.startWasmPreviews(), bb.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);