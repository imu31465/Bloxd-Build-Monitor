export const id = 291;
export const ids = [291];
export const modules = {
  40387: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      PartyStripFigures: () => ux
    });
    var Kx = Hx(76),
      rx = Hx(6599),
      vx = Hx(37555),
      Bx = Hx(40395),
      ox = Hx(40418),
      fx = Hx(6587),
      cx = Hx(39773),
      Tx = Hx(39781),
      px = Hx(6597);

    function hx(xx) {
      return (0, cx.d)(xx)
    }
    class Px {
      constructor(xx, Ex, Hx) {
        this.container = xx, this.onDone = Hx, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.zp = () => {
          this.frame++;
          let xx = !1,
            Ex = 0;
          if (this.keys.forEach(((Hx, Kx) => {
              var rx;
              if (void 0 !== px.e.current().still(Hx)) return;
              Ex++;
              const vx = function(xx, Ex, Hx) {
                const Kx = xx.getBoundingClientRect(),
                  rx = Kx.left + Ex * Kx.width / Hx,
                  vx = Kx.left + (Ex + 1) * Kx.width / Hx,
                  Bx = (rx + vx) / 2;
                let ox = null;
                for (const jx of xx.querySelectorAll("canvas")) {
                  const xx = jx.getBoundingClientRect();
                  "hidden" === jx.style.visibility || 0 === xx.width || Bx < xx.left || Bx >= xx.right || (null === ox || Math.abs(xx.left + xx.width / 2 - Bx) < Math.abs(ox.rect.left + ox.rect.width / 2 - Bx)) && (ox = {
                    canvas: jx,
                    rect: xx
                  })
                }
                if (null === ox) return null;
                const {
                  canvas: fx,
                  rect: cx
                } = ox, Tx = fx.width / cx.width, px = Math.max(cx.top, Kx.top), hx = Math.min(cx.bottom, Kx.bottom), Px = Math.round((Math.max(cx.left, rx) - cx.left) * Tx), Zx = Math.round((px - cx.top) * Tx);
                return {
                  canvas: fx,
                  x: Px,
                  y: Zx,
                  width: Math.round((Math.min(cx.right, vx) - cx.left) * Tx) - Px,
                  height: Math.round((hx - cx.top) * Tx) - Zx
                }
              }(this.container, Kx, this.keys.length);
              if (null === vx) return void this.shownSince.delete(Kx);
              const Bx = null !== (rx = this.shownSince.get(Kx)) && void 0 !== rx ? rx : this.frame;
              if (this.shownSince.set(Kx, Bx), xx || this.frame - Bx < 20) return;
              xx = !0;
              const ox = (0, Tx.e)(vx);
              null !== ox ? (px.e.keep(Hx, ox), Ex--) : this.shownSince.set(Kx, this.frame)
            })), 0 === Ex) return this.stop(), void this.onDone();
          this.cancelFrame = hx(this.zp)
        }, this.keys = (0, px.c)(Ex), this.endAfter(6e4), this.cancelFrame = hx(this.zp)
      }
      drawn() {
        this.drawnSeen || this.stopped || (this.drawnSeen = !0, this.endAfter(1e4))
      }
      stop() {
        this.stopped = !0, this.timeoutIds.forEach(clearTimeout), this.cancelFrame()
      }
      endAfter(xx) {
        this.timeoutIds.push(setTimeout((() => {
          this.stop(), this.onDone()
        }), xx))
      }
    }
    var Zx = Hx(4293),
      jx = Hx(3066),
      Yx = Hx(468),
      Sx = Hx(4596);

    function dx(xx, Ex) {
      const [Hx, rx] = (0, Kx.useState)(new Map), vx = (0, Kx.useRef)(xx);
      vx.current = xx;
      const Bx = JSON.stringify(xx.map((xx => xx.name)));
      return (0, Kx.useEffect)((() => {
        const xx = vx.current.map((xx => xx.name)).filter((xx => "" !== xx));
        if (!Ex || 0 === xx.length) return;
        const Hx = new Set,
          Kx = (xx, Ex) => {
            const Kx = setTimeout((() => {
              Hx.delete(Kx), Ex()
            }), xx);
            Hx.add(Kx)
          },
          Bx = xx => {
            Kx(2e4 + 2e4 * Math.random(), (() => {
              const Ex = vx.current.find((Ex => Ex.name === xx));
              if (void 0 === Ex) return;
              if (document.hidden) return void Bx(xx);
              const Hx = (0, Yx.lc)(function(xx) {
                const Ex = (0, Zx.i)(xx.cosmetics.emote);
                return Ex.length > 0 ? Ex : jx.g
              }(Ex));
              rx((Ex => new Map(Ex).set(xx, Hx))), Kx((0, Sx.c)(Hx) + 250, (() => {
                rx((Ex => {
                  const Hx = new Map(Ex);
                  return Hx.delete(xx), Hx
                })), Bx(xx)
              }))
            }))
          };
        for (const Ex of xx) Bx(Ex);
        return () => {
          for (const xx of Hx) clearTimeout(xx);
          rx(new Map)
        }
      }), [Ex, Bx]), (0, Kx.useMemo)((() => {
        if (0 !== Hx.size) return xx.map((xx => {
          var Ex;
          return null !== (Ex = Hx.get(xx.name)) && void 0 !== Ex ? Ex : null
        }))
      }), [xx, Hx])
    }
    var Gx = Hx(1482);
    const ux = (0, Kx.memo)((function(xx) {
      let {
        people: Ex,
        onShown: Hx,
        onStills: cx
      } = xx;
      const Tx = (0, Kx.useRef)(null),
        px = (0, Kx.useRef)(Hx);
      px.current = Hx;
      const hx = (0, Kx.useRef)(!1),
        Zx = (0, Kx.useRef)(null),
        jx = Ex.map((xx => Object.entries((0, rx.l)(xx.cosmetics)))),
        Yx = JSON.stringify(jx),
        Sx = (0, Kx.useMemo)((() => {
          const xx = jx.map(((xx, Ex) => ({
            cosmetics: xx,
            size: 0 === Ex ? fx.f : fx.h,
            dD: null,
            animation: Bx.g,
            lift: fx.c
          })));
          return {
            figures: xx,
            shown: xx.map((() => !0)),
            onDrawn: () => {
              var xx, Ex;
              hx.current = !0, null === (xx = Zx.current) || void 0 === xx || xx.drawn(), null === (Ex = px.current) || void 0 === Ex || Ex.call(px, !0)
            }
          }
        }), [Yx]),
        ux = void 0 !== cx,
        ax = dx(Ex, !ux),
        Rx = (0, Kx.useMemo)((() => void 0 === ax ? Sx : {
          ...Sx,
          emotes: ax
        }), [Sx, ax]);
      return (0, ox.c)(Tx, vx.g, Rx), (0, Kx.useEffect)((() => {
        var xx;
        hx.current = !1, null === (xx = px.current) || void 0 === xx || xx.call(px, !1)
      }), [Sx]), (0, Kx.useEffect)((() => {
        if (!ux) return;
        const xx = new Px(Tx.current, Ex, cx);
        return hx.current && xx.drawn(), Zx.current = xx, () => {
          xx.stop(), Zx.current = null
        }
      }), [ux, Yx]), (0, Gx.jsx)("div", {
        className: "PartyStripFigures",
        ref: Tx
      })
    }))
  },
  40418: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    var Kx = Hx(76),
      rx = Hx(5231);

    function vx(xx, Ex, Hx) {
      const vx = (0, Kx.useRef)(null),
        {
          width: Bx,
          height: ox
        } = (0, rx.d)(xx);
      (0, Kx.useEffect)((() => {
        const Hx = Ex(xx.current);
        return vx.current = Hx, () => {
          Hx.close(), vx.current = null
        }
      }), [xx, Ex]), (0, Kx.useEffect)((() => {
        Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
      }), [Bx, ox]), (0, Kx.useEffect)((() => {
        vx.current.show(Hx)
      }), [Hx])
    }
  },
  40395: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => hx,
      c: () => px,
      g: () => fx
    });
    var Kx = Hx(40402),
      rx = Hx(40397);

    function vx(xx, Ex) {
      let [Hx, Kx, rx] = xx;
      return [0, .5, 1].map((xx => ({
        timeFraction: xx,
        rotation: {
          kr: "catmull-rom-spline",
          point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
        }
      })))
    }

    function Bx(xx, Ex, Hx) {
      return {
        Vr: 3200,
        loop: !0,
        lr: {
          Root: {
            timeline: [0, .5, 1].map((xx => ({
              timeFraction: xx,
              position: {
                kr: "catmull-rom-spline",
                point: [0, .5 === xx ? .18 : 0, 0]
              }
            })))
          },
          HeadMesh: {
            timeline: [0, .25, .75, 1].map((xx => ({
              timeFraction: xx,
              rotation: {
                kr: "catmull-rom-spline",
                point: [0, .25 === xx ? .12 : .75 === xx ? -.12 : 0, 0]
              }
            })))
          },
          ArmLeftMesh: {
            timeline: vx(xx, Hx)
          },
          ArmRightMesh: {
            timeline: vx(Ex, -Hx)
          }
        }
      }
    }
    const ox = Bx([0, 0, 0], [0, 0, 0], .07),
      fx = (0, rx.d)((0, Kx.f)(ox), "mobIdle"),
      cx = Bx([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
      Tx = Bx([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
      px = (0, rx.d)((0, Kx.f)(cx), "gunReady"),
      hx = (0, rx.d)((0, Kx.f)(Tx), "gunAimed")
  },
  40397: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => rx,
      f: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx, Ex) {
      return Kx.set(xx, Ex), xx
    }

    function vx(xx) {
      var Ex;
      return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);