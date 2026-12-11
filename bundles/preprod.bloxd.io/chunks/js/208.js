export const id = 208;
export const ids = [208];
export const modules = {
  11719: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => vx,
      f: () => ox
    });
    var Kx = Hx(864),
      rx = Hx(2071);
    class vx {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, Ex)
      }
      markAnswer(xx, Ex) {
        this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", Ex.at);
        const Hx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === Ex.askedAt || this.asks.has(Hx) || this.asks.set(Hx, {
          sentAtMs: Ex.askedAt,
          readAtMs: Ex.at
        })
      }
      arrivals() {
        return Kx.K.flatMap((xx => {
          const Ex = this.asks.get(xx),
            Hx = void 0 === Ex ? void 0 : (0, rx.f)(Ex.sentAtMs, Ex.readAtMs);
          return void 0 === Hx ? [] : [
            [xx, Hx]
          ]
        }))
      }
      marked() {
        return Kx.K.flatMap((xx => {
          var Ex;
          const Hx = null !== (Ex = this.marks.get(xx)) && void 0 !== Ex ? Ex : Bx.marks.get(xx);
          return void 0 === Hx ? [] : [
            [xx, Hx]
          ]
        }))
      }
    }
    const Bx = new vx;

    function ox(xx) {
      Bx.mark(xx)
    }
  },
  11714: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      importClientLoad: () => px,
      loadWasmPlay: () => Zx,
      loadWasmPlayAhead: () => jx,
      loadWasmPreviews: () => Yx
    });
    var Kx = Hx(5607),
      rx = Hx(3005),
      vx = Hx(2786),
      Bx = Hx(6606),
      ox = Hx(4761),
      fx = Hx(6646),
      cx = Hx(11719);
    let Tx = null;

    function px() {
      return Promise.all([Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(177), Hx.e(81)]).then((() => Hx(42151)))
    }

    function hx() {
      return Promise.all([Hx.e(100), Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(258), Hx.e(177), Hx.e(103), Hx.e(282), Hx.e(289), Hx.e(123), Hx.e(315), Hx.e(88)]).then((() => Hx(42209)))
    }

    function Px() {
      Promise.all([Hx.e(97), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(119), Hx.e(313), Hx.e(314), Hx.e(118), Hx.e(296), Hx.e(285), Hx.e(123), Hx.e(61)]).then((() => Hx(42405))).catch((() => {}))
    }

    function Zx() {
      return Bx.d.cancelDownloadForJoin(), (0, ox.d)(), (0, rx.g)(), (0, fx.e)(), (0, vx.i)(), Px(), px().then((xx => {
        let {
          startJoinLoad: Ex
        } = xx;
        Ex()
      }), (() => {})), Tx ??= hx().then((xx => ((0, cx.f)("phase_chunk"), xx.startWasmPlay(), (0, cx.f)("phase_start"), xx.followPageUiPack((xx => {
        Kx.d.showGamePack(xx)
      })), xx)), (xx => {
        throw Tx = null, xx
      })), Tx
    }

    function jx() {
      return Px(), Hx.e(150).then((() => Hx(42455))).catch((() => {})), hx().then((() => {
        (0, cx.f)("phase_chunk")
      }))
    }

    function Yx() {
      return hx().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);