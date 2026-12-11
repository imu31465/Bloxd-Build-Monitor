export const id = 200;
export const ids = [200];
export const modules = {
  40687: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      g: () => dx,
      h: () => Px,
      i: () => ux,
      l: () => hx,
      n: () => Gx,
      p: () => Sx
    });
    var Kx = Hx(37471),
      rx = Hx(4058),
      vx = Hx(4066),
      Bx = Hx(11376),
      ox = Hx(1766),
      fx = Hx(40256),
      cx = Hx(76),
      Tx = Hx(89),
      px = Hx(1482);

    function hx() {
      var xx;
      return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
        children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function Px(xx) {
      var Ex;
      let {
        show: Hx
      } = xx;
      (0, ox.j)(rx.i, (0, rx.C)());
      const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
      return (0, cx.useEffect)((() => {
        var xx;
        Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
      }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
        showing: Hx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Zx = new Map;

    function jx(xx) {
      let Ex = Zx.get(xx);
      return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
    }

    function Yx(xx) {
      let {
        placement: Ex = "bottom"
      } = xx;
      const Hx = (0, cx.useRef)(null);
      return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
        ref: Hx,
        id: `clientGameHud-${Ex}`,
        style: {
          display: "contents"
        }
      })
    }

    function Sx(xx) {
      return (0, fx.i)(jx(xx))
    }

    function dx(xx) {
      let {
        children: Ex,
        placement: Hx = "bottom"
      } = xx;
      const Kx = Sx(Hx);
      return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
    }
    const Gx = new fx.e;

    function ux() {
      const xx = (0, fx.i)(Gx);
      return (0, px.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, px.jsx)(Yx, {
          placement: "topCentre"
        })
      })
    }
  },
  37471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(6418),
      rx = Hx(6404);

    function vx(xx) {
      let {
        children: Ex,
        showing: Hx,
        globallyUniqueKey: vx,
        alwaysMountChildren: Bx = !1,
        doGameplayStartStopOnShow: ox = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
    }
  },
  37679: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => bx,
      c: () => dx,
      f: () => Sx,
      g: () => jx,
      h: () => Yx,
      j: () => fx,
      m: () => cx,
      o: () => Tx,
      q: () => px,
      t: () => Gx,
      u: () => ux,
      v: () => ax,
      z: () => hx
    });
    var Kx = Hx(76),
      rx = Hx(4629),
      vx = Hx(4149),
      Bx = Hx(30),
      ox = Hx(6116);
    const fx = 8,
      cx = "InGameHeaderContainer",
      Tx = "TopRightElements",
      px = "TopRightAlerts";

    function hx(xx) {
      const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Ex = document.querySelector(`.${cx}`),
          Hx = document.querySelector(`.${Tx}`),
          Kx = () => {
            const Kx = xx.getBoundingClientRect(),
              rx = Ex ? Ex.getBoundingClientRect().right : 0,
              Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
              ox = Kx.left < rx + fx,
              cx = Kx.right > Bx - fx;
            vx(ox || cx)
          };
        Kx();
        const rx = new ResizeObserver(Kx);
        return rx.observe(xx), Ex && rx.observe(Ex), Hx && rx.observe(Hx), () => {
          rx.disconnect()
        }
      }), [xx, Ex]), Hx
    }
    const Px = `.InGameUi .${cx}`,
      Zx = [Px, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      jx = `.InGameUi .${Tx}`,
      Yx = `${jx} .${ox.d}`,
      Sx = "cornerPushed",
      dx = 1e3;

    function Gx(xx, Ex, Hx) {
      for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
      for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
      return Hx
    }

    function ux(xx, Ex) {
      return Rx(xx).some((xx => tx(xx, Ex)))
    }

    function ax(xx, Ex) {
      return Rx(xx).some((xx => {
        var Hx;
        return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
      }))
    }

    function Rx(xx) {
      return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
    }

    function tx(xx, Ex) {
      const Hx = xx.getBoundingClientRect(),
        Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
      return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
    }
    const Ax = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function bx(xx) {
      let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
        Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
      return (0, Kx.useLayoutEffect)((() => {
        if (!xx) return;
        const Kx = new ResizeObserver((() => {
          Rx()
        }));
        Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
        let ox = [],
          hx = null;

        function Sx(xx, Ex, Hx) {
          cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
            top: xx,
            bottom: Ex,
            belowToasts: Hx
          }))
        }

        function ax(xx) {
          var Hx, Kx;
          const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
          return Math.ceil(xx + fx / 2) - Math.round(rx)
        }

        function Rx() {
          var Ex;
          const vx = xx.getBoundingClientRect(),
            Bx = Math.ceil(vx.bottom),
            cx = function() {
              var xx, Ex;
              const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
              hx = rx ? document.querySelector(Yx) : null;
              const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
                Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
              return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
            }(),
            Tx = function(xx) {
              if (!hx) return null;
              const Ex = hx.getBoundingClientRect();
              return Ex.height <= 0 ? null : ux(hx, xx) ? ax(Ex.bottom) : null
            }(vx),
            dx = cx.filter((xx => {
              const Ex = xx.getBoundingClientRect();
              return Ex.width > 0 && Ex.height > 0 && vx.left < Ex.right + fx && vx.right > Ex.left - fx
            }));
          if (0 === dx.length && !Hx) return void Sx(null, Bx, Tx);
          const Rx = cx.find((xx => xx.matches(Px)));
          Sx(ax(Math.max(null !== (Ex = null === Rx || void 0 === Rx ? void 0 : Rx.getBoundingClientRect().bottom) && void 0 !== Ex ? Ex : 0, ...dx.map((xx => xx.getBoundingClientRect().bottom)))), Bx, Tx)
        }
        Tx.current = Rx;
        const tx = setInterval(Rx, dx);
        Rx(), window.addEventListener("resize", Rx);
        const Ax = (0, Bx.p)(vx.h, Rx);
        return () => {
          Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
        }
      }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
        var xx;
        null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
      }), [ox.top, ox.belowToasts]), ox
    }
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  64141: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => fx,
      f: () => Bx,
      i: () => ox,
      l: () => cx,
      m: () => px,
      n: () => hx,
      o: () => Tx
    });
    const Kx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      rx = [0, 1, 2, 0, 2, 3],
      vx = [4, 5];

    function Bx(xx, Ex, Hx, Kx, rx) {
      for (let Bx = 0; Bx < 6; Bx++) vx.includes(Bx) === rx && Px(xx, Ex, Hx, Kx, Bx)
    }

    function ox(xx, Ex, Hx, Kx) {
      for (let rx = 0; rx < 6; rx++) Px(xx, Ex, Hx, Kx, rx)
    }

    function fx(xx, Ex, Hx, Kx, rx) {
      for (let vx = 0; vx < 3; vx++) {
        const [Bx, fx] = [(vx + 1) % 3, (vx + 2) % 3];
        for (const cx of [-1, 1])
          for (const Tx of [-1, 1]) {
            const px = [Hx[0], Hx[1], Hx[2]];
            px[Bx] += cx * Kx[Bx] / 2, px[fx] += Tx * Kx[fx] / 2;
            const hx = [rx, rx, rx];
            hx[vx] = Kx[vx] + rx, ox(xx, Ex, px, hx)
          }
      }
    }

    function cx(xx, Ex, Hx, vx, Bx) {
      for (let ox = 0; ox < 6; ox++)
        for (const fx of [0, 1]) {
          const [cx, Tx, px] = [fx + 2, fx + 1, (fx + 3) % 4], hx = xx.length / 3;
          for (const [Ex, rx] of [
              [fx, Tx],
              [cx, Tx],
              [cx, px],
              [fx, px]
            ])
            for (let fx = 0; fx < 3; fx++) {
              const cx = Kx[3 * (4 * ox + Ex) + fx],
                Tx = Kx[3 * (4 * ox + rx) + fx];
              xx.push((cx + (Tx - cx) * Bx) * vx / 2 + Hx[fx])
            }
          for (const xx of rx) Ex.push(hx + xx)
        }
    }

    function Tx(xx, Ex, Hx) {
      const Kx = [Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2]],
        rx = [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2],
        vx = [];
      for (let Bx = 0; Bx < 3; Bx++) {
        const ox = (Bx + 1) % 3,
          fx = (Bx + 2) % 3;
        for (const cx of [xx[ox], Ex[ox]])
          for (const Tx of [xx[fx], Ex[fx]]) {
            const xx = [0, 0, 0],
              Ex = [Hx, Hx, Hx];
            xx[Bx] = rx[Bx], Ex[Bx] = Kx[Bx] + Hx, xx[ox] = cx, xx[fx] = Tx, vx.push([xx, Ex])
          }
      }
      return vx
    }

    function px(xx, Ex, Hx) {
      const Kx = Ex[0][0],
        rx = [],
        vx = [];
      for (const [Bx, fx] of Ex) ox(rx, vx, [Bx[0] - Kx[0], Bx[1] - Kx[1], Bx[2] - Kx[2]], fx);
      return xx.createGameMesh({
        positions: rx,
        indices: vx
      }, Hx, Kx)
    }

    function hx(xx, Ex, Hx, Kx) {
      const rx = [],
        vx = [];
      for (const [Bx, fx, cx, Tx, px, hx] of Ex) ox(rx, vx, [Tx + .5, px + .5, hx + .5], [Bx, fx, cx]);
      return xx.createGameMesh({
        positions: rx,
        indices: vx
      }, Hx, Kx)
    }

    function Px(xx, Ex, Hx, vx, Bx) {
      let [ox, fx, cx] = Hx, [Tx, px, hx] = vx;
      const Px = xx.length / 3;
      for (let rx = 4 * Bx; rx < 4 * Bx + 4; rx++) xx.push(Kx[3 * rx] * Tx / 2 + ox, Kx[3 * rx + 1] * px / 2 + fx, Kx[3 * rx + 2] * hx / 2 + cx);
      for (const Kx of rx) Ex.push(Px + Kx)
    }
  },
  64291: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => ox
    });
    var Kx = Hx(64284);
    const rx = 5,
      vx = [0, 0, 0],
      Bx = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function ox(xx, Ex, Hx, ox, fx, cx) {
      let [Tx, px, hx] = ox;
      const Px = (Tx + .5 - Hx[0]) ** 2 + (px - Hx[1]) ** 2 + (hx + .5 - Hx[2]) ** 2;
      let Zx = null;
      Px <= cx ** 2 && (vx[0] = Tx + .5, vx[1] = px + fx, vx[2] = hx + .5, Zx = Ex.projectWorldPosToViewport(vx));
      const jx = null !== Zx && Zx.x > -rx && Zx.x < 100 + rx && Zx.y > -rx && Zx.y < 100 + rx;
      return (0, Kx.d)(xx, !jx), jx ? (Bx.x = Zx.x, Bx.y = Zx.y, Bx.distSq = Px, Bx) : null
    }
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  },
  64284: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Bx,
      d: () => vx
    });
    const Kx = new WeakMap;

    function rx(xx) {
      let Ex = Kx.get(xx);
      return Ex || (Ex = {
        hidden: xx.hidden,
        x: NaN,
        y: NaN
      }, Kx.set(xx, Ex)), Ex
    }

    function vx(xx, Ex) {
      const Hx = rx(xx);
      Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
    }

    function Bx(xx, Ex, Hx) {
      const Kx = rx(xx);
      Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);