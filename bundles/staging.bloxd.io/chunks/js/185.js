export const id = 185;
export const ids = [185];
export const modules = {
  10464: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      e: () => Kx,
      g: () => cx
    });
    var rx = Ox(195);
    class Kx {
      constructor() {
        this.marks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, Hx)
      }
      marked() {
        return rx.N.flatMap((xx => {
          var Hx;
          const Ox = null !== (Hx = this.marks.get(xx)) && void 0 !== Hx ? Hx : hx.marks.get(xx);
          return void 0 === Ox ? [] : [
            [xx, Ox]
          ]
        }))
      }
    }
    const hx = new Kx;

    function cx(xx) {
      hx.mark(xx)
    }
  },
  10457: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      importClientLoad: () => ox,
      loadWasmPlay: () => Ix,
      loadWasmPlayAhead: () => jx,
      loadWasmPreviews: () => Nx
    });
    var rx = Ox(4662),
      Kx = Ox(3279),
      hx = Ox(2559),
      cx = Ox(5753),
      Jx = Ox(5085),
      tx = Ox(5768),
      Sx = Ox(10464);
    let Dx = null;

    function ox() {
      return Promise.all([Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(254), Ox.e(72)]).then((() => Ox(43409)))
    }

    function ix() {
      return Promise.all([Ox.e(89), Ox.e(92), Ox.e(106), Ox.e(247), Ox.e(246), Ox.e(157), Ox.e(154), Ox.e(226), Ox.e(182), Ox.e(249), Ox.e(104), Ox.e(235), Ox.e(254), Ox.e(77)]).then((() => Ox(43446)))
    }

    function Xx() {
      Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(106), Ox.e(103), Ox.e(313), Ox.e(216), Ox.e(287), Ox.e(252), Ox.e(235), Ox.e(56)]).then((() => Ox(43602))).catch((() => {}))
    }

    function Ix() {
      return cx.c.cancelDownloadForJoin(), (0, Jx.b)(), (0, Kx.g)(), (0, tx.d)(), (0, hx.h)(), Xx(), ox().then((xx => {
        let {
          startJoinLoad: Hx
        } = xx;
        Hx()
      }), (() => {})), Dx ??= ix().then((xx => ((0, Sx.g)("phase_chunk"), xx.startWasmPlay(), (0, Sx.g)("phase_start"), xx.followPageUiPack((xx => {
        rx.c.showGamePack(xx)
      })), xx)), (xx => {
        throw Dx = null, xx
      })), Dx
    }

    function jx() {
      return Xx(), Ox.e(127).then((() => Ox(43636))).catch((() => {})), ix().then((() => {
        (0, Sx.g)("phase_chunk")
      }))
    }

    function Nx() {
      return ix().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);