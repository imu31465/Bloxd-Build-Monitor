export const id = 193;
export const ids = [193];
export const modules = {
  40486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      d: () => Dr,
      h: () => Er,
      j: () => Kr,
      k: () => Sr,
      n: () => pr,
      r: () => zr
    });
    var mr = or(37380),
      xr = or(3976),
      Vr = or(3978),
      Zr = or(11231),
      dr = or(1725),
      Rr = or(40055),
      gr = or(68),
      Xr = or(79),
      nr = or(1425);

    function Sr() {
      var rr;
      return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
        children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function Er(rr) {
      var Wr;
      let {
        show: or
      } = rr;
      (0, dr.i)(xr.h, (0, xr.y)());
      const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
      return (0, gr.useEffect)((() => {
        var rr;
        or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
      }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
        showing: or,
        globallyUniqueKey: "clientGameMenu",
        children: null === Rr || void 0 === Rr ? void 0 : Rr.content
      })
    }
    const Br = new Map;

    function Nr(rr) {
      let Wr = Br.get(rr);
      return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
    }

    function Ur(rr) {
      let {
        placement: Wr = "bottom"
      } = rr;
      const or = (0, gr.useRef)(null);
      return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
        ref: or,
        id: `clientGameHud-${Wr}`,
        style: {
          display: "contents"
        }
      })
    }

    function zr(rr) {
      return (0, Rr.h)(Nr(rr))
    }

    function Dr(rr) {
      let {
        children: Wr,
        placement: or = "bottom"
      } = rr;
      const mr = zr(or);
      return mr ? (0, Xr.createPortal)(Wr, mr) : null
    }
    const pr = new Rr.d;

    function Kr() {
      const rr = (0, Rr.h)(pr);
      return (0, nr.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === rr ? void 0 : {
          "--top-hud-floor": `${rr}px`
        },
        children: (0, nr.jsx)(Ur, {
          placement: "topCentre"
        })
      })
    }
  },
  37380: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(6273),
      xr = or(6278);

    function Vr(rr) {
      let {
        children: Wr,
        showing: or,
        globallyUniqueKey: Vr,
        alwaysMountChildren: Zr = !1,
        doGameplayStartStopOnShow: dr = !0,
        keepsMovement: Rr = !1
      } = rr;
      return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
    }
  },
  37595: (rr, Wr, or) => {
    or.d(Wr, {
      A: () => Lr,
      E: () => Sr,
      G: () => ar,
      e: () => Dr,
      h: () => zr,
      k: () => Nr,
      o: () => Ur,
      p: () => Rr,
      q: () => gr,
      r: () => Xr,
      u: () => nr,
      x: () => pr,
      z: () => Kr
    });
    var mr = or(68),
      xr = or(4571),
      Vr = or(4074),
      Zr = or(25),
      dr = or(5974);
    const Rr = 8,
      gr = "InGameHeaderContainer",
      Xr = "TopRightElements",
      nr = "TopRightAlerts";

    function Sr(rr) {
      const [Wr] = (0, xr.e)(), [or, Vr] = (0, mr.useState)(!1);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const Wr = document.querySelector(`.${gr}`),
          or = document.querySelector(`.${Xr}`),
          mr = () => {
            const mr = rr.getBoundingClientRect(),
              xr = Wr ? Wr.getBoundingClientRect().right : 0,
              Zr = or ? or.getBoundingClientRect().left : window.innerWidth,
              dr = mr.left < xr + Rr,
              gr = mr.right > Zr - Rr;
            Vr(dr || gr)
          };
        mr();
        const xr = new ResizeObserver(mr);
        return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
          xr.disconnect()
        }
      }), [rr, Wr]), or
    }
    const Er = `.InGameUi .${gr}`,
      Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Nr = `.InGameUi .${Xr}`,
      Ur = `${Nr} .${dr.c}`,
      zr = "cornerPushed",
      Dr = 1e3;

    function pr(rr, Wr, or) {
      for (const mr of or) Wr.includes(mr) || rr.observe(mr);
      for (const mr of Wr) or.includes(mr) || rr.unobserve(mr);
      return or
    }

    function Kr(rr, Wr) {
      return lr(rr).some((rr => Qr(rr, Wr)))
    }

    function Lr(rr, Wr) {
      return lr(rr).some((rr => {
        var or;
        return rr.getBoundingClientRect().bottom > Wr.top && 0 !== (null === (or = rr.closest(`.${dr.h}-exit`)) || void 0 === or ? void 0 : or.getBoundingClientRect().height) && Qr(rr, Wr)
      }))
    }

    function lr(rr) {
      return Array.from(rr.querySelectorAll(`:scope > .${dr.h} .NotificationToast`))
    }

    function Qr(rr, Wr) {
      const or = rr.getBoundingClientRect(),
        mr = new DOMMatrixReadOnly(getComputedStyle(rr).transform).m41;
      return or.width > 0 && Wr.left < or.right - mr + Rr && Wr.right > or.left - mr - Rr
    }
    const Fr = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ar(rr) {
      let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rr,
        or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dr, gr] = (0, mr.useState)(Fr), Xr = (0, mr.useRef)(null);
      return (0, mr.useLayoutEffect)((() => {
        if (!rr) return;
        const mr = new ResizeObserver((() => {
          lr()
        }));
        mr.observe(rr), Wr && Wr !== rr && mr.observe(Wr);
        let dr = [],
          Sr = null;

        function zr(rr, Wr, or) {
          gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
            top: rr,
            bottom: Wr,
            belowToasts: or
          }))
        }

        function Lr(rr) {
          var or, mr;
          const xr = null !== (or = null === Wr || void 0 === Wr || null === (mr = Wr.offsetParent) || void 0 === mr ? void 0 : mr.getBoundingClientRect().top) && void 0 !== or ? or : 0;
          return Math.ceil(rr + Rr / 2) - Math.round(xr)
        }

        function lr() {
          var Wr;
          const Vr = rr.getBoundingClientRect(),
            Zr = Math.ceil(Vr.bottom),
            gr = function() {
              var rr, Wr;
              const or = Br.map((rr => document.querySelector(rr))).filter((rr => null !== rr));
              Sr = xr ? document.querySelector(Ur) : null;
              const Vr = null === (rr = Sr) || void 0 === rr ? void 0 : rr.closest(Nr),
                Zr = null === (Wr = Sr) || void 0 === Wr ? void 0 : Wr.closest(`.${nr}`);
              return dr = pr(mr, dr, Sr && Vr && Zr ? [...or, Sr, Vr, Zr] : or), or
            }(),
            Xr = function(rr) {
              if (!Sr) return null;
              const Wr = Sr.getBoundingClientRect();
              return Wr.height <= 0 ? null : Kr(Sr, rr) ? Lr(Wr.bottom) : null
            }(Vr),
            Dr = gr.filter((rr => {
              const Wr = rr.getBoundingClientRect();
              return Wr.width > 0 && Wr.height > 0 && Vr.left < Wr.right + Rr && Vr.right > Wr.left - Rr
            }));
          if (0 === Dr.length && !or) return void zr(null, Zr, Xr);
          const lr = gr.find((rr => rr.matches(Er)));
          zr(Lr(Math.max(null !== (Wr = null === lr || void 0 === lr ? void 0 : lr.getBoundingClientRect().bottom) && void 0 !== Wr ? Wr : 0, ...Dr.map((rr => rr.getBoundingClientRect().bottom)))), Zr, Xr)
        }
        Xr.current = lr;
        const Qr = setInterval(lr, Dr);
        lr(), window.addEventListener("resize", lr);
        const Fr = (0, Zr.m)(Vr.c, lr);
        return () => {
          Xr.current = null, mr.disconnect(), clearInterval(Qr), window.removeEventListener("resize", lr), Fr()
        }
      }), [rr, Wr, or, xr]), (0, mr.useLayoutEffect)((() => {
        var rr;
        null === (rr = Xr.current) || void 0 === rr || rr.call(Xr)
      }), [dr.top, dr.belowToasts]), dr
    }
  },
  40518: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      g: () => xr,
      i: () => Vr
    });
    var mr = or(68);

    function xr(rr) {
      return dr(rr, Rr)
    }

    function Vr(rr) {
      return dr(rr, gr)
    }

    function Zr(rr) {
      return `${Math.floor(rr/60)}:${String(rr%60).padStart(2,"0")}`
    }

    function dr(rr, Wr) {
      const [, or] = (0, mr.useState)(null);
      return (0, mr.useEffect)((() => {
        if (0 === rr) return;
        const mr = window.setInterval((() => {
          const mr = Wr(rr);
          or((Wr => (null === Wr || void 0 === Wr ? void 0 : Wr.endsAt) === rr && Wr.value === mr ? Wr : {
            endsAt: rr,
            value: mr
          }))
        }), 250);
        return () => {
          window.clearInterval(mr)
        }
      }), [rr, Wr]), Wr(rr)
    }

    function Rr(rr) {
      return (rr - performance.now()) / 1e3
    }

    function gr(rr) {
      return Math.max(0, Math.ceil(Rr(rr)))
    }
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  63884: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => mr,
      f: () => Vr
    });
    const mr = 1 / .6,
      xr = {
        kind: "smokePuff"
      };
    class Vr {
      constructor(rr, Wr, or) {
        this.style = rr, this.capacity = Wr, this.half = or, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(rr, Wr, or) {
        var mr;
        let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (or === this.lastFrame) return !1;
        if (this.lastFrame = or, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Vr = null !== (mr = this.particles) && void 0 !== mr ? mr : this.make(rr, Wr, or);
        return Vr && (Vr.moveTo(Wr, this.half), Vr.emit(xr)), !0
      }
      make(rr, Wr, or) {
        if (or - this.failedFrame < this.retryFrames && or >= this.failedFrame) return null;
        const Vr = rr.createParticles(function(rr, Wr) {
          var or;
          const [
            [Vr, Zr, dr],
            [Rr, gr, Xr]
          ] = rr.colours, [nr, Sr] = "number" === typeof rr.alpha ? [rr.alpha, rr.alpha] : rr.alpha;
          return {
            texture: null !== (or = rr.texture) && void 0 !== or ? or : rr.soft ? xr : "square_particle",
            capacity: Wr,
            minLifeTime: rr.life[0] / mr,
            maxLifeTime: rr.life[1] / mr,
            minEmitPower: rr.power[0] * mr,
            maxEmitPower: rr.power[1] * mr,
            minSize: rr.size[0],
            maxSize: rr.size[1],
            emitRate: 0,
            gravity: [0, rr.lift * mr * mr, 0],
            dir1: [-rr.spread, 1, -rr.spread],
            dir2: [rr.spread, 1, rr.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Vr, Zr, dr, nr],
              maxColor: [Rr, gr, Xr, Sr]
            }, {
              timeFraction: 1,
              minColor: [Vr, Zr, dr, 0],
              maxColor: [Rr, gr, Xr, 0]
            }],
            blendMode: rr.blendMode
          }
        }(this.style, this.capacity), {
          pos: Wr,
          half: this.half
        });
        return Vr.isLive() ? (this.retryFrames = 0, this.particles = Vr, Vr) : (Vr.dispose(), this.failedFrame = or, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var rr;
        null === (rr = this.particles) || void 0 === rr || rr.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  64402: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => xr
    });
    var mr = or(103);
    class xr {
      constructor(rr, Wr) {
        this.api = rr, this.style = Wr, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, mr.isMobile)() ? Wr.touch : Wr.desktop;
        const {
          half: or,
          low: xr,
          high: Vr
        } = Wr.box;
        this.boxHalfExtents = [or, (Vr - xr) / 2, or]
      }
      onAfterRender(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const or = performance.now(),
          mr = 0 === this.lastMs ? 0 : Math.min(or - this.lastMs, 250) / 1e3;
        this.lastMs = or;
        const {
          half: xr,
          low: Vr,
          high: Zr
        } = this.style.box, dr = Math.hypot(rr[0] - this.last[0], rr[1] - this.last[1], rr[2] - this.last[2]) > xr;
        if (this.last[0] = rr[0], this.last[1] = rr[1], this.last[2] = rr[2], dr && this.dispose(), (dr || or >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = or + 250, this.roofed = this.hasRoof(rr)), !this.api.particlesEnabled()) return void this.dispose();
        const Rr = this.tier.perS * Wr;
        if (this.roofed || Rr <= 0) return void(this.budget = 0);
        const gr = this.at;
        let Xr;
        gr[0] = rr[0], gr[1] = rr[1] + (Vr + Zr) / 2, gr[2] = rr[2], this.system ? (this.budget = Math.min(this.budget + Rr * mr, Rr / 4), Xr = Math.floor(this.budget), this.budget -= Xr) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: gr,
          half: this.boxHalfExtents
        }), Xr = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Xr > 0 && (this.system.moveTo(gr, this.boxHalfExtents), this.system.emit(Xr))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var rr;
        null === (rr = this.system) || void 0 === rr || rr.dispose(), this.system = null
      }
      hasRoof(rr) {
        let [Wr, or, mr] = rr;
        const xr = Math.floor(Wr),
          Vr = Math.floor(mr);
        let Zr = 0;
        for (let dr = Math.floor(or) + 1; dr <= Math.floor(or) + this.style.box.high; dr++)
          if (Zr = this.api.isSolidToPlayerBlockId(this.api.getBlockId(xr, dr, Vr)) ? Zr + 1 : 0, Zr >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  64410: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => nr,
      d: () => Rr
    });
    var mr = or(3673),
      xr = or(63884);

    function Vr(rr, Wr, or, mr) {
      let [xr, Vr, Zr] = rr;
      return [{
        timeFraction: 0,
        minColor: [xr, Vr, Zr, 0]
      }, {
        timeFraction: or,
        minColor: [xr, Vr, Zr, Wr]
      }, {
        timeFraction: mr,
        minColor: [xr, Vr, Zr, Wr]
      }, {
        timeFraction: 1,
        minColor: [xr, Vr, Zr, 0]
      }]
    }
    const Zr = [8, 12],
      dr = .3,
      Rr = {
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
          minLifeTime: Zr[0] / xr.b,
          maxLifeTime: Zr[1] / xr.b,
          minEmitPower: 1.1 * xr.b * .8,
          maxEmitPower: 1.1 * xr.b * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [dr, -1, dr],
          colorGradients: Vr([245, 250, 255], .9, .12, .85),
          blendMode: mr.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      gr = [.9, 1.2],
      Xr = [.04, .1],
      nr = {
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
          minLifeTime: gr[0] / xr.b,
          maxLifeTime: gr[1] / xr.b,
          minEmitPower: 14 * xr.b * .9,
          maxEmitPower: 14 * xr.b * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Xr[0], -1, Xr[0]],
          dir2: [Xr[1], -1, Xr[1]],
          colorGradients: Vr([190, 210, 235], .6, .08, .9),
          blendMode: mr.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);