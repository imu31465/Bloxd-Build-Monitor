export const id = 199;
export const ids = [199];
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
  40722: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Bx,
      f: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);

    function rx(xx) {
      return ox(xx, fx)
    }

    function vx(xx) {
      return ox(xx, cx)
    }

    function Bx(xx) {
      return `${Math.floor(xx/60)}:${String(xx%60).padStart(2,"0")}`
    }

    function ox(xx, Ex) {
      const [, Hx] = (0, Kx.useState)(null);
      return (0, Kx.useEffect)((() => {
        if (0 === xx) return;
        const Kx = window.setInterval((() => {
          const Kx = Ex(xx);
          Hx((Ex => (null === Ex || void 0 === Ex ? void 0 : Ex.endsAt) === xx && Ex.value === Kx ? Ex : {
            endsAt: xx,
            value: Kx
          }))
        }), 250);
        return () => {
          window.clearInterval(Kx)
        }
      }), [xx, Ex]), Ex(xx)
    }

    function fx(xx) {
      return (xx - performance.now()) / 1e3
    }

    function cx(xx) {
      return Math.max(0, Math.ceil(fx(xx)))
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
  64128: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => Kx,
      c: () => vx
    });
    const Kx = 1 / .6,
      rx = {
        kind: "smokePuff"
      };
    class vx {
      constructor(xx, Ex, Hx) {
        this.style = xx, this.capacity = Ex, this.half = Hx, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(xx, Ex, Hx) {
        var Kx;
        let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Hx === this.lastFrame) return !1;
        if (this.lastFrame = Hx, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const vx = null !== (Kx = this.particles) && void 0 !== Kx ? Kx : this.make(xx, Ex, Hx);
        return vx && (vx.moveTo(Ex, this.half), vx.emit(rx)), !0
      }
      make(xx, Ex, Hx) {
        if (Hx - this.failedFrame < this.retryFrames && Hx >= this.failedFrame) return null;
        const vx = xx.createParticles(function(xx, Ex) {
          var Hx;
          const [
            [vx, Bx, ox],
            [fx, cx, Tx]
          ] = xx.colours, [px, hx] = "number" === typeof xx.alpha ? [xx.alpha, xx.alpha] : xx.alpha;
          return {
            texture: null !== (Hx = xx.texture) && void 0 !== Hx ? Hx : xx.soft ? rx : "square_particle",
            capacity: Ex,
            minLifeTime: xx.life[0] / Kx,
            maxLifeTime: xx.life[1] / Kx,
            minEmitPower: xx.power[0] * Kx,
            maxEmitPower: xx.power[1] * Kx,
            minSize: xx.size[0],
            maxSize: xx.size[1],
            emitRate: 0,
            gravity: [0, xx.lift * Kx * Kx, 0],
            dir1: [-xx.spread, 1, -xx.spread],
            dir2: [xx.spread, 1, xx.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [vx, Bx, ox, px],
              maxColor: [fx, cx, Tx, hx]
            }, {
              timeFraction: 1,
              minColor: [vx, Bx, ox, 0],
              maxColor: [fx, cx, Tx, 0]
            }],
            blendMode: xx.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ex,
          half: this.half
        });
        return vx.isLive() ? (this.retryFrames = 0, this.particles = vx, vx) : (vx.dispose(), this.failedFrame = Hx, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var xx;
        null === (xx = this.particles) || void 0 === xx || xx.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  64599: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(113);
    class rx {
      constructor(xx, Ex) {
        this.api = xx, this.style = Ex, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Kx.isMobile)() ? Ex.touch : Ex.desktop;
        const {
          half: Hx,
          low: rx,
          high: vx
        } = Ex.box;
        this.boxHalfExtents = [Hx, (vx - rx) / 2, Hx]
      }
      onAfterRender(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const Hx = performance.now(),
          Kx = 0 === this.lastMs ? 0 : Math.min(Hx - this.lastMs, 250) / 1e3;
        this.lastMs = Hx;
        const {
          half: rx,
          low: vx,
          high: Bx
        } = this.style.box, ox = Math.hypot(xx[0] - this.last[0], xx[1] - this.last[1], xx[2] - this.last[2]) > rx;
        if (this.last[0] = xx[0], this.last[1] = xx[1], this.last[2] = xx[2], ox && this.dispose(), (ox || Hx >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = Hx + 250, this.roofed = this.hasRoof(xx)), !this.api.particlesEnabled()) return void this.dispose();
        const fx = this.tier.perS * Ex;
        if (this.roofed || fx <= 0) return void(this.budget = 0);
        const cx = this.at;
        let Tx;
        cx[0] = xx[0], cx[1] = xx[1] + (vx + Bx) / 2, cx[2] = xx[2], this.system ? (this.budget = Math.min(this.budget + fx * Kx, fx / 4), Tx = Math.floor(this.budget), this.budget -= Tx) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: cx,
          half: this.boxHalfExtents
        }), Tx = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Tx > 0 && (this.system.moveTo(cx, this.boxHalfExtents), this.system.emit(Tx))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var xx;
        null === (xx = this.system) || void 0 === xx || xx.dispose(), this.system = null
      }
      hasRoof(xx) {
        let [Ex, Hx, Kx] = xx;
        const rx = Math.floor(Ex),
          vx = Math.floor(Kx);
        let Bx = 0;
        for (let ox = Math.floor(Hx) + 1; ox <= Math.floor(Hx) + this.style.box.high; ox++)
          if (Bx = this.api.isSolidToPlayerBlockId(this.api.getBlockId(rx, ox, vx)) ? Bx + 1 : 0, Bx >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  64604: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => px,
      d: () => fx
    });
    var Kx = Hx(3722),
      rx = Hx(64128);

    function vx(xx, Ex, Hx, Kx) {
      let [rx, vx, Bx] = xx;
      return [{
        timeFraction: 0,
        minColor: [rx, vx, Bx, 0]
      }, {
        timeFraction: Hx,
        minColor: [rx, vx, Bx, Ex]
      }, {
        timeFraction: Kx,
        minColor: [rx, vx, Bx, Ex]
      }, {
        timeFraction: 1,
        minColor: [rx, vx, Bx, 0]
      }]
    }
    const Bx = [8, 12],
      ox = .3,
      fx = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: Bx[0] / rx.b,
          maxLifeTime: Bx[1] / rx.b,
          minEmitPower: 1.1 * rx.b * .8,
          maxEmitPower: 1.1 * rx.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ox, -1, ox],
          colorGradients: vx([245, 250, 255], .9, .12, .85),
          blendMode: Kx.f.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      cx = [.9, 1.2],
      Tx = [.04, .1],
      px = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: cx[0] / rx.b,
          maxLifeTime: cx[1] / rx.b,
          minEmitPower: 14 * rx.b * .9,
          maxEmitPower: 14 * rx.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Tx[0], -1, Tx[0]],
          dir2: [Tx[1], -1, Tx[1]],
          colorGradients: vx([190, 210, 235], .6, .08, .9),
          blendMode: Kx.f.Standard
        },
        prefill: !1,
        roofThickness: 1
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
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);