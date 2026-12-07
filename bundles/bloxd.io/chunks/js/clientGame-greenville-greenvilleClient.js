export const id = 22;
export const ids = [22];
export const modules = {
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  37116: (xx, px, gx) => {
    gx.d(px, {
      c: () => fx,
      f: () => zx,
      i: () => kx,
      m: () => sx,
      p: () => ax,
      q: () => dx
    });
    var Zx = gx(74),
      Px = gx(4462),
      Ux = gx(3995),
      bx = gx(32),
      Fx = gx(5741);
    const fx = 8,
      zx = "InGameHeaderContainer",
      kx = "TopRightElements",
      sx = "TopRightAlerts";

    function ax(xx) {
      const [px] = (0, Px.c)(), [gx, Ux] = (0, Zx.useState)(!1);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const px = document.querySelector(`.${zx}`),
          gx = document.querySelector(`.${kx}`),
          Zx = () => {
            const Zx = xx.getBoundingClientRect(),
              Px = px ? px.getBoundingClientRect().right : 0,
              bx = gx ? gx.getBoundingClientRect().left : window.innerWidth,
              Fx = Zx.left < Px + fx,
              zx = Zx.right > bx - fx;
            Ux(Fx || zx)
          };
        Zx();
        const Px = new ResizeObserver(Zx);
        return Px.observe(xx), px && Px.observe(px), gx && Px.observe(gx), () => {
          Px.disconnect()
        }
      }), [xx, px]), gx
    }
    const wx = `.InGameUi .${zx}`,
      Nx = [wx, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lx = `.InGameUi .${kx}`,
      Ix = `${lx} .${Fx.d}`,
      cx = 1e3,
      vx = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function dx(xx) {
      let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        gx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Px = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Fx, zx] = (0, Zx.useState)(vx), kx = (0, Zx.useRef)(null);
      return (0, Zx.useLayoutEffect)((() => {
        if (!xx) return;
        const Zx = new ResizeObserver((() => {
          Yx()
        }));
        Zx.observe(xx), px && px !== xx && Zx.observe(px);
        let Fx = [],
          ax = null;

        function vx(xx, px, gx) {
          zx((Zx => Zx.top === xx && Zx.bottom === px && Zx.belowToasts === gx ? Zx : {
            top: xx,
            bottom: px,
            belowToasts: gx
          }))
        }

        function dx(xx) {
          var gx, Zx;
          const Px = null !== (gx = null === px || void 0 === px || null === (Zx = px.offsetParent) || void 0 === Zx ? void 0 : Zx.getBoundingClientRect().top) && void 0 !== gx ? gx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(Px)
        }

        function Yx() {
          var px;
          const Ux = xx.getBoundingClientRect(),
            bx = Math.ceil(Ux.bottom),
            zx = function() {
              var xx, px;
              const gx = Nx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              ax = Px ? document.querySelector(Ix) : null;
              const Ux = null === (xx = ax) || void 0 === xx ? void 0 : xx.closest(lx),
                bx = null === (px = ax) || void 0 === px ? void 0 : px.closest(`.${sx}`),
                fx = ax && Ux && bx ? [...gx, ax, Ux, bx] : gx;
              for (const Px of fx) Fx.includes(Px) || Zx.observe(Px);
              for (const Px of Fx) fx.includes(Px) || Zx.unobserve(Px);
              return Fx = fx, gx
            }(),
            kx = function(xx) {
              if (!ax) return null;
              const px = ax.getBoundingClientRect();
              return px.height <= 0 ? null : Array.from(ax.querySelectorAll(".NotificationToast")).some((px => {
                const gx = px.getBoundingClientRect();
                return gx.width > 0 && xx.left < gx.right + fx && xx.right > gx.left - fx
              })) ? dx(px.bottom) : null
            }(Ux),
            cx = zx.filter((xx => {
              const px = xx.getBoundingClientRect();
              return px.width > 0 && px.height > 0 && Ux.left < px.right + fx && Ux.right > px.left - fx
            }));
          if (0 === cx.length && !gx) return void vx(null, bx, kx);
          const Yx = zx.find((xx => xx.matches(wx)));
          vx(dx(Math.max(null !== (px = null === Yx || void 0 === Yx ? void 0 : Yx.getBoundingClientRect().bottom) && void 0 !== px ? px : 0, ...cx.map((xx => xx.getBoundingClientRect().bottom)))), bx, kx)
        }
        kx.current = Yx;
        const qx = setInterval(Yx, cx);
        Yx(), window.addEventListener("resize", Yx);
        const hx = (0, bx.n)(Ux.h, Yx);
        return () => {
          kx.current = null, Zx.disconnect(), clearInterval(qx), window.removeEventListener("resize", Yx), hx()
        }
      }), [xx, px, gx, Px]), (0, Zx.useLayoutEffect)((() => {
        var xx;
        null === (xx = kx.current) || void 0 === xx || xx.call(kx)
      }), [Fx.top, Fx.belowToasts]), Fx
    }
  },
  40219: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      d: () => Px,
      e: () => Ux
    });
    var Zx = gx(74);

    function Px(xx) {
      return Fx(xx, fx)
    }

    function Ux(xx) {
      return Fx(xx, zx)
    }

    function bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function Fx(xx, px) {
      const [, gx] = (0, Zx.useState)(null);
      return (0, Zx.useEffect)((() => {
        if (0 === xx) return;
        const Zx = window.setInterval((() => {
          const Zx = px(xx);
          gx((px => (null === px || void 0 === px ? void 0 : px.endsAt) === xx && px.value === Zx ? px : {
            endsAt: xx,
            value: Zx
          }))
        }), 250);
        return () => {
          window.clearInterval(Zx)
        }
      }), [xx, px]), px(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function zx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
    }
  },
  40249: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px
    });
    const Zx = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Px(xx, px, gx) {
      const Px = Math.abs(xx - px),
        Ux = Date.now() - gx;
      for (const bx of Zx)
        if (xx < bx.maxDist) return Px >= bx.hardUpdateDist || Ux > bx.timeBetweenSoftChecks && Px >= bx.softUpdateDist;
      return !1
    }
  },
  42174: (xx, px, gx) => {
    gx.d(px, {
      d: () => fx,
      f: () => bx,
      i: () => Fx,
      k: () => zx,
      o: () => sx,
      r: () => ax,
      v: () => kx
    });
    const Zx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Px = [0, 1, 2, 0, 2, 3],
      Ux = [4, 5];

    function bx(xx, px, gx, Zx, Px) {
      for (let bx = 0; bx < 6; bx++) Ux.includes(bx) === Px && wx(xx, px, gx, Zx, bx)
    }

    function Fx(xx, px, gx, Zx) {
      for (let Px = 0; Px < 6; Px++) wx(xx, px, gx, Zx, Px)
    }

    function fx(xx, px, gx, Zx, Px) {
      for (let Ux = 0; Ux < 3; Ux++) {
        const [bx, fx] = [(Ux + 1) % 3, (Ux + 2) % 3];
        for (const zx of [-1, 1])
          for (const kx of [-1, 1]) {
            const sx = [gx[0], gx[1], gx[2]];
            sx[bx] += zx * Zx[bx] / 2, sx[fx] += kx * Zx[fx] / 2;
            const ax = [Px, Px, Px];
            ax[Ux] = Zx[Ux] + Px, Fx(xx, px, sx, ax)
          }
      }
    }

    function zx(xx, px, gx, Ux, bx) {
      for (let Fx = 0; Fx < 6; Fx++)
        for (const fx of [0, 1]) {
          const [zx, kx, sx] = [fx + 2, fx + 1, (fx + 3) % 4], ax = xx.length / 3;
          for (const [px, Px] of [
              [fx, kx],
              [zx, kx],
              [zx, sx],
              [fx, sx]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const zx = Zx[3 * (4 * Fx + px) + fx],
                kx = Zx[3 * (4 * Fx + Px) + fx];
              xx.push((zx + (kx - zx) * bx) * Ux / 2 + gx[fx])
            }
          for (const xx of Px) px.push(ax + xx)
        }
    }

    function kx(xx, px, gx) {
      const Zx = [px[0] - xx[0], px[1] - xx[1], px[2] - xx[2]],
        Px = [(xx[0] + px[0]) / 2, (xx[1] + px[1]) / 2, (xx[2] + px[2]) / 2],
        Ux = [];
      for (let bx = 0; bx < 3; bx++) {
        const Fx = (bx + 1) % 3,
          fx = (bx + 2) % 3;
        for (const zx of [xx[Fx], px[Fx]])
          for (const kx of [xx[fx], px[fx]]) {
            const xx = [0, 0, 0],
              px = [gx, gx, gx];
            xx[bx] = Px[bx], px[bx] = Zx[bx] + gx, xx[Fx] = zx, xx[fx] = kx, Ux.push([xx, px])
          }
      }
      return Ux
    }

    function sx(xx, px, gx) {
      const Zx = px[0][0],
        Px = [],
        Ux = [];
      for (const [bx, fx] of px) Fx(Px, Ux, [bx[0] - Zx[0], bx[1] - Zx[1], bx[2] - Zx[2]], fx);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function ax(xx, px, gx, Zx) {
      const Px = [],
        Ux = [];
      for (const [bx, fx, zx, kx, sx, ax] of px) Fx(Px, Ux, [kx + .5, sx + .5, ax + .5], [bx, fx, zx]);
      return xx.createGameMesh({
        positions: Px,
        indices: Ux
      }, gx, Zx)
    }

    function wx(xx, px, gx, Ux, bx) {
      let [Fx, fx, zx] = gx, [kx, sx, ax] = Ux;
      const wx = xx.length / 3;
      for (let Px = 4 * bx; Px < 4 * bx + 4; Px++) xx.push(Zx[3 * Px] * kx / 2 + Fx, Zx[3 * Px + 1] * sx / 2 + fx, Zx[3 * Px + 2] * ax / 2 + zx);
      for (const Zx of Px) px.push(wx + Zx)
    }
  },
  42138: (xx, px, gx) => {
    gx.d(px, {
      e: () => bx,
      f: () => Fx
    });
    var Zx = gx(488),
      Px = gx(36951),
      Ux = gx(5328);

    function bx(xx) {
      const px = (0, Ux.d)(xx);
      return (0, Zx.cc)(xx, void 0 === px ? void 0 : (0, Px.displayNameOf)(px))
    }

    function Fx(xx, px) {
      return xx(bx(px))
    }
  },
  42143: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      c: () => Fx,
      e: () => bx
    });
    var Zx = gx(1247);
    const Px = "(max-height: 420px), (max-width: 650px)";

    function Ux() {
      return (0, Zx.b)(Px)
    }

    function bx(xx) {
      return (0, Zx.e)(Px, xx)
    }

    function Fx() {
      return (0, Zx.d)(Px)
    }
  },
  42150: (xx, px, gx) => {
    gx.d(px, {
      c: () => bx,
      g: () => Ux
    });
    const Zx = new WeakMap;

    function Px(xx) {
      let px = Zx.get(xx);
      return px || (px = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Zx.set(xx, px)), px
    }

    function Ux(xx, px) {
      const gx = Px(xx);
      gx.hidden !== px && (gx.hidden = px, xx.hidden = px)
    }

    function bx(xx, px, gx) {
      const Zx = Px(xx);
      Zx.x === px && Zx.y === gx || (Zx.x = px, Zx.y = gx, xx.style.translate = `${px}vw ${gx}vh`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);