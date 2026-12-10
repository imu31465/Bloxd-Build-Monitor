export const id = 198;
export const ids = [198];
export const modules = {
  11543: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => cs,
      g: () => Ks
    });
    var us = Gs(824),
      ns = Gs(1998);
    class cs {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(ss) || this.marks.set(ss, ws)
      }
      markAnswer(ss, ws) {
        this.mark("ahead" === ss ? "phase_ahead_answered" : "phase_own_answered", ws.at);
        const Gs = "ahead" === ss ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === ws.askedAt || this.asks.has(Gs) || this.asks.set(Gs, {
          sentAtMs: ws.askedAt,
          readAtMs: ws.at
        })
      }
      arrivals() {
        return us.M.flatMap((ss => {
          const ws = this.asks.get(ss),
            Gs = void 0 === ws ? void 0 : (0, ns.e)(ws.sentAtMs, ws.readAtMs);
          return void 0 === Gs ? [] : [
            [ss, Gs]
          ]
        }))
      }
      marked() {
        return us.M.flatMap((ss => {
          var ws;
          const Gs = null !== (ws = this.marks.get(ss)) && void 0 !== ws ? ws : Es.marks.get(ss);
          return void 0 === Gs ? [] : [
            [ss, Gs]
          ]
        }))
      }
    }
    const Es = new cs;

    function Ks(ss) {
      Es.mark(ss)
    }
  },
  11538: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      importClientLoad: () => Us,
      loadWasmPlay: () => qs,
      loadWasmPlayAhead: () => ks,
      loadWasmPreviews: () => Qs
    });
    var us = Gs(5490),
      ns = Gs(2872),
      cs = Gs(2657),
      Es = Gs(6517),
      Ks = Gs(4630),
      bs = Gs(6544),
      os = Gs(11543);
    let Zs = null;

    function Us() {
      return Promise.all([Gs.e(101), Gs.e(120), Gs.e(148), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(281), Gs.e(80)]).then((() => Gs(45155)))
    }

    function Ps() {
      return Promise.all([Gs.e(97), Gs.e(101), Gs.e(120), Gs.e(148), Gs.e(275), Gs.e(164), Gs.e(165), Gs.e(250), Gs.e(194), Gs.e(313), Gs.e(119), Gs.e(281), Gs.e(264), Gs.e(348), Gs.e(85)]).then((() => Gs(45177)))
    }

    function xs() {
      Promise.all([Gs.e(94), Gs.e(98), Gs.e(95), Gs.e(99), Gs.e(96), Gs.e(97), Gs.e(120), Gs.e(346), Gs.e(347), Gs.e(116), Gs.e(232), Gs.e(282), Gs.e(264), Gs.e(60)]).then((() => Gs(45292))).catch((() => {}))
    }

    function qs() {
      return Es.b.cancelDownloadForJoin(), (0, Ks.d)(), (0, ns.f)(), (0, bs.c)(), (0, cs.h)(), xs(), Us().then((ss => {
        let {
          startJoinLoad: ws
        } = ss;
        ws()
      }), (() => {})), Zs ??= Ps().then((ss => ((0, os.g)("phase_chunk"), ss.startWasmPlay(), (0, os.g)("phase_start"), ss.followPageUiPack((ss => {
        us.c.showGamePack(ss)
      })), ss)), (ss => {
        throw Zs = null, ss
      })), Zs
    }

    function ks() {
      return xs(), Gs.e(140).then((() => Gs(45333))).catch((() => {})), Ps().then((() => {
        (0, os.g)("phase_chunk")
      }))
    }

    function Qs() {
      return Ps().then((ss => {
        ss.startWasmPreviews(), ss.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);