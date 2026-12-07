export const id = 196;
export const ids = [196];
export const modules = {
  11355: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      h: () => Fx
    });
    var Zx = gx(897),
      Px = gx(2042);
    class Ux {
      constructor() {
        this.marks = new Map, this.asks = new Map, this.fromTap = !1
      }
      mark(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        this.marks.has(xx) || this.marks.set(xx, px)
      }
      markAnswer(xx, px) {
        this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", px.at);
        const gx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
        void 0 === px.askedAt || this.asks.has(gx) || this.asks.set(gx, {
          sentAtMs: px.askedAt,
          readAtMs: px.at
        })
      }
      arrivals() {
        return Zx.L.flatMap((xx => {
          const px = this.asks.get(xx),
            gx = void 0 === px ? void 0 : (0, Px.g)(px.sentAtMs, px.readAtMs);
          return void 0 === gx ? [] : [
            [xx, gx]
          ]
        }))
      }
      marked() {
        return Zx.L.flatMap((xx => {
          var px;
          const gx = null !== (px = this.marks.get(xx)) && void 0 !== px ? px : bx.marks.get(xx);
          return void 0 === gx ? [] : [
            [xx, gx]
          ]
        }))
      }
    }
    const bx = new Ux;

    function Fx(xx) {
      bx.mark(xx)
    }
  },
  11348: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      importClientLoad: () => sx,
      loadWasmPlay: () => Nx,
      loadWasmPlayAhead: () => lx,
      loadWasmPreviews: () => Ix
    });
    var Zx = gx(5206),
      Px = gx(2884),
      Ux = gx(2738),
      bx = gx(6264),
      Fx = gx(4595),
      fx = gx(6288),
      zx = gx(11355);
    let kx = null;

    function sx() {
      return Promise.all([gx.e(100), gx.e(119), gx.e(147), gx.e(269), gx.e(164), gx.e(165), gx.e(274), gx.e(79)]).then((() => gx(44742)))
    }

    function ax() {
      return Promise.all([gx.e(96), gx.e(100), gx.e(119), gx.e(147), gx.e(269), gx.e(164), gx.e(165), gx.e(244), gx.e(193), gx.e(307), gx.e(118), gx.e(274), gx.e(258), gx.e(342), gx.e(84)]).then((() => gx(44776)))
    }

    function wx() {
      Promise.all([gx.e(93), gx.e(97), gx.e(94), gx.e(98), gx.e(95), gx.e(96), gx.e(119), gx.e(340), gx.e(115), gx.e(341), gx.e(230), gx.e(275), gx.e(258), gx.e(60)]).then((() => gx(44931))).catch((() => {}))
    }

    function Nx() {
      return bx.c.cancelDownloadForJoin(), (0, Fx.e)(), (0, Px.f)(), (0, fx.e)(), (0, Ux.i)(), wx(), sx().then((xx => {
        let {
          startJoinLoad: px
        } = xx;
        px()
      }), (() => {})), kx ??= ax().then((xx => ((0, zx.h)("phase_chunk"), xx.startWasmPlay(), (0, zx.h)("phase_start"), xx.followPageUiPack((xx => {
        Zx.c.showGamePack(xx)
      })), xx)), (xx => {
        throw kx = null, xx
      })), kx
    }

    function lx() {
      return wx(), gx.e(139).then((() => gx(44979))).catch((() => {})), ax().then((() => {
        (0, zx.h)("phase_chunk")
      }))
    }

    function Ix() {
      return ax().then((xx => {
        xx.startWasmPreviews(), xx.prefetchWasmPreviews()
      }))
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);