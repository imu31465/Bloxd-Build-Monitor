export const id = 202;
export const ids = [202];
export const modules = {
  41491: (pp, op, gp) => {
    gp.d(op, {
      c: () => ip,
      f: () => rp,
      h: () => jp,
      k: () => Vp,
      m: () => bp,
      n: () => dp,
      q: () => Up
    });
    var Zp = gp(38201),
      Tp = gp(4273),
      zp = gp(4281),
      Op = gp(11654),
      Dp = gp(1946),
      ap = gp(41109),
      Bp = gp(64),
      Ip = gp(79),
      lp = gp(1620);

    function bp() {
      var pp;
      return (0, Dp.h)(Tp.c, (0, Tp.C)()), (0, lp.jsx)(lp.Fragment, {
        children: null === (pp = (0, Tp.C)()) || void 0 === pp ? void 0 : pp.content
      })
    }

    function jp(pp) {
      var op;
      let {
        show: gp
      } = pp;
      (0, Dp.h)(Tp.c, (0, Tp.C)());
      const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
      return (0, Bp.useEffect)((() => {
        var pp;
        gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
      }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
        showing: gp,
        globallyUniqueKey: "clientGameMenu",
        children: null === ap || void 0 === ap ? void 0 : ap.content
      })
    }
    const qp = new Map;

    function Cp(pp) {
      let op = qp.get(pp);
      return op || (op = new ap.d, qp.set(pp, op)), op
    }

    function ip(pp) {
      let {
        placement: op = "bottom"
      } = pp;
      const gp = (0, Bp.useRef)(null);
      return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
        ref: gp,
        id: `clientGameHud-${op}`,
        style: {
          display: "contents"
        }
      })
    }

    function Up(pp) {
      return (0, ap.e)(Cp(pp))
    }

    function rp(pp) {
      let {
        children: op,
        placement: gp = "bottom"
      } = pp;
      const Zp = Up(gp);
      return Zp ? (0, Ip.createPortal)(op, Zp) : null
    }
    const dp = new ap.d;

    function Vp() {
      const pp = (0, ap.e)(dp);
      return (0, lp.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === pp ? void 0 : {
          "--top-hud-floor": `${pp}px`
        },
        children: (0, lp.jsx)(ip, {
          placement: "topCentre"
        })
      })
    }
  },
  38201: (pp, op, gp) => {
    gp.d(op, {
      e: () => zp
    });
    var Zp = gp(6657),
      Tp = gp(6651);

    function zp(pp) {
      let {
        children: op,
        showing: gp,
        globallyUniqueKey: zp,
        alwaysMountChildren: Op = !1,
        doGameplayStartStopOnShow: Dp = !0,
        keepsMovement: ap = !1
      } = pp;
      return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
    }
  },
  38592: (pp, op, gp) => {
    gp.d(op, {
      D: () => vp,
      G: () => bp,
      I: () => Ap,
      d: () => rp,
      e: () => Up,
      i: () => Cp,
      j: () => ip,
      n: () => ap,
      o: () => Bp,
      q: () => Ip,
      u: () => lp,
      y: () => dp,
      z: () => Vp
    });
    var Zp = gp(64),
      Tp = gp(4870),
      zp = gp(4344),
      Op = gp(20),
      Dp = gp(6386);
    const ap = 8,
      Bp = "InGameHeaderContainer",
      Ip = "TopRightElements",
      lp = "TopRightAlerts";

    function bp(pp) {
      const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const op = document.querySelector(`.${Bp}`),
          gp = document.querySelector(`.${Ip}`),
          Zp = () => {
            const Zp = pp.getBoundingClientRect(),
              Tp = op ? op.getBoundingClientRect().right : 0,
              Op = gp ? gp.getBoundingClientRect().left : window.innerWidth,
              Dp = Zp.left < Tp + ap,
              Bp = Zp.right > Op - ap;
            zp(Dp || Bp)
          };
        Zp();
        const Tp = new ResizeObserver(Zp);
        return Tp.observe(pp), op && Tp.observe(op), gp && Tp.observe(gp), () => {
          Tp.disconnect()
        }
      }), [pp, op]), gp
    }
    const jp = `.InGameUi .${Bp}`,
      qp = [jp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Cp = `.InGameUi .${Ip}`,
      ip = `${Cp} .${Dp.b}`,
      Up = "cornerPushed",
      rp = 1e3;

    function dp(pp, op, gp) {
      for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
      for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
      return gp
    }

    function Vp(pp, op) {
      return Sp(pp).some((pp => Rp(pp, op)))
    }

    function vp(pp, op) {
      return Sp(pp).some((pp => {
        var gp;
        return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
      }))
    }

    function Sp(pp) {
      return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
    }

    function Rp(pp, op) {
      const gp = pp.getBoundingClientRect(),
        Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
      return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
    }
    const Fp = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ap(pp) {
      let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
        gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
      return (0, Zp.useLayoutEffect)((() => {
        if (!pp) return;
        const Zp = new ResizeObserver((() => {
          Sp()
        }));
        Zp.observe(pp), op && op !== pp && Zp.observe(op);
        let Dp = [],
          bp = null;

        function Up(pp, op, gp) {
          Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
            top: pp,
            bottom: op,
            belowToasts: gp
          }))
        }

        function vp(pp) {
          var gp, Zp;
          const Tp = null !== (gp = null === op || void 0 === op || null === (Zp = op.offsetParent) || void 0 === Zp ? void 0 : Zp.getBoundingClientRect().top) && void 0 !== gp ? gp : 0;
          return Math.ceil(pp + ap / 2) - Math.round(Tp)
        }

        function Sp() {
          var op;
          const zp = pp.getBoundingClientRect(),
            Op = Math.ceil(zp.bottom),
            Bp = function() {
              var pp, op;
              const gp = qp.map((pp => document.querySelector(pp))).filter((pp => null !== pp));
              bp = Tp ? document.querySelector(ip) : null;
              const zp = null === (pp = bp) || void 0 === pp ? void 0 : pp.closest(Cp),
                Op = null === (op = bp) || void 0 === op ? void 0 : op.closest(`.${lp}`);
              return Dp = dp(Zp, Dp, bp && zp && Op ? [...gp, bp, zp, Op] : gp), gp
            }(),
            Ip = function(pp) {
              if (!bp) return null;
              const op = bp.getBoundingClientRect();
              return op.height <= 0 ? null : Vp(bp, pp) ? vp(op.bottom) : null
            }(zp),
            rp = Bp.filter((pp => {
              const op = pp.getBoundingClientRect();
              return op.width > 0 && op.height > 0 && zp.left < op.right + ap && zp.right > op.left - ap
            }));
          if (0 === rp.length && !gp) return void Up(null, Op, Ip);
          const Sp = Bp.find((pp => pp.matches(jp)));
          Up(vp(Math.max(null !== (op = null === Sp || void 0 === Sp ? void 0 : Sp.getBoundingClientRect().bottom) && void 0 !== op ? op : 0, ...rp.map((pp => pp.getBoundingClientRect().bottom)))), Op, Ip)
        }
        Ip.current = Sp;
        const Rp = setInterval(Sp, rp);
        Sp(), window.addEventListener("resize", Sp);
        const Fp = (0, Op.f)(zp.f, Sp);
        return () => {
          Ip.current = null, Zp.disconnect(), clearInterval(Rp), window.removeEventListener("resize", Sp), Fp()
        }
      }), [pp, op, gp, Tp]), (0, Zp.useLayoutEffect)((() => {
        var pp;
        null === (pp = Ip.current) || void 0 === pp || pp.call(Ip)
      }), [Dp.top, Dp.belowToasts]), Dp
    }
  },
  41516: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op,
      e: () => Tp,
      i: () => zp
    });
    var Zp = gp(64);

    function Tp(pp) {
      return Dp(pp, ap)
    }

    function zp(pp) {
      return Dp(pp, Bp)
    }

    function Op(pp) {
      return `${Math.floor(pp/60)}:${String(pp%60).padStart(2,"0")}`
    }

    function Dp(pp, op) {
      const [, gp] = (0, Zp.useState)(null);
      return (0, Zp.useEffect)((() => {
        if (0 === pp) return;
        const Zp = window.setInterval((() => {
          const Zp = op(pp);
          gp((op => (null === op || void 0 === op ? void 0 : op.endsAt) === pp && op.value === Zp ? op : {
            endsAt: pp,
            value: Zp
          }))
        }), 250);
        return () => {
          window.clearInterval(Zp)
        }
      }), [pp, op]), op(pp)
    }

    function ap(pp) {
      return (pp - performance.now()) / 1e3
    }

    function Bp(pp) {
      return Math.max(0, Math.ceil(ap(pp)))
    }
  },
  11654: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp,
      d: () => Tp
    });
    let Zp = null;
    const Tp = function(pp) {
        const op = {
          cycle: pp,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zp = op, () => {
          Zp === op && (Zp = null)
        }
      },
      zp = () => {
        var pp;
        return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
      }
  },
  65280: (pp, op, gp) => {
    gp.d(op, {
      d: () => Zp,
      h: () => zp
    });
    const Zp = 1 / .6,
      Tp = {
        kind: "smokePuff"
      };
    class zp {
      constructor(pp, op, gp) {
        this.style = pp, this.capacity = op, this.half = gp, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(pp, op, gp) {
        var Zp;
        let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (gp === this.lastFrame) return !1;
        if (this.lastFrame = gp, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const zp = null !== (Zp = this.particles) && void 0 !== Zp ? Zp : this.make(pp, op, gp);
        return zp && (zp.moveTo(op, this.half), zp.emit(Tp)), !0
      }
      make(pp, op, gp) {
        if (gp - this.failedFrame < this.retryFrames && gp >= this.failedFrame) return null;
        const zp = pp.createParticles(function(pp, op) {
          var gp;
          const [
            [zp, Op, Dp],
            [ap, Bp, Ip]
          ] = pp.colours, [lp, bp] = "number" === typeof pp.alpha ? [pp.alpha, pp.alpha] : pp.alpha, jp = {
            minColor: [zp, Op, Dp, lp],
            maxColor: [ap, Bp, Ip, bp]
          }, qp = [{
            timeFraction: 0,
            ...jp
          }];
          return pp.hold && qp.push({
            timeFraction: pp.hold,
            ...jp
          }), qp.push({
            timeFraction: 1,
            minColor: [zp, Op, Dp, 0],
            maxColor: [ap, Bp, Ip, 0]
          }), {
            texture: null !== (gp = pp.texture) && void 0 !== gp ? gp : pp.soft ? Tp : "square_particle",
            capacity: op,
            minLifeTime: pp.life[0] / Zp,
            maxLifeTime: pp.life[1] / Zp,
            minEmitPower: pp.power[0] * Zp,
            maxEmitPower: pp.power[1] * Zp,
            minSize: pp.size[0],
            maxSize: pp.size[1],
            emitRate: 0,
            gravity: [0, pp.lift * Zp * Zp, 0],
            dir1: [-pp.spread, 1, -pp.spread],
            dir2: [pp.spread, 1, pp.spread],
            colorGradients: qp,
            blendMode: pp.blendMode
          }
        }(this.style, this.capacity), {
          pos: op,
          half: this.half
        });
        return zp.isLive() ? (this.retryFrames = 0, this.particles = zp, zp) : (zp.dispose(), this.failedFrame = gp, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var pp;
        null === (pp = this.particles) || void 0 === pp || pp.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  65764: (pp, op, gp) => {
    gp.d(op, {
      b: () => Tp
    });
    var Zp = gp(106);
    class Tp {
      constructor(pp, op) {
        this.api = pp, this.style = op, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, Zp.isMobile)() ? op.touch : op.desktop;
        const {
          half: gp,
          low: Tp,
          high: zp
        } = op.box;
        this.boxHalfExtents = [gp, (zp - Tp) / 2, gp]
      }
      onAfterRender(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const gp = performance.now(),
          Zp = 0 === this.lastMs ? 0 : Math.min(gp - this.lastMs, 250) / 1e3;
        this.lastMs = gp;
        const {
          half: Tp,
          low: zp,
          high: Op
        } = this.style.box, Dp = Math.hypot(pp[0] - this.last[0], pp[1] - this.last[1], pp[2] - this.last[2]) > Tp;
        if (this.last[0] = pp[0], this.last[1] = pp[1], this.last[2] = pp[2], Dp && this.dispose(), (Dp || gp >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = gp + 250, this.roofed = this.hasRoof(pp)), !this.api.particlesEnabled()) return void this.dispose();
        const ap = this.tier.perS * op;
        if (this.roofed || ap <= 0) return void(this.budget = 0);
        const Bp = this.at;
        let Ip;
        Bp[0] = pp[0], Bp[1] = pp[1] + (zp + Op) / 2, Bp[2] = pp[2], this.system ? (this.budget = Math.min(this.budget + ap * Zp, ap / 4), Ip = Math.floor(this.budget), this.budget -= Ip) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: Bp,
          half: this.boxHalfExtents
        }), Ip = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), Ip > 0 && (this.system.moveTo(Bp, this.boxHalfExtents), this.system.emit(Ip))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var pp;
        null === (pp = this.system) || void 0 === pp || pp.dispose(), this.system = null
      }
      hasRoof(pp) {
        let [op, gp, Zp] = pp;
        const Tp = Math.floor(op),
          zp = Math.floor(Zp);
        let Op = 0;
        for (let Dp = Math.floor(gp) + 1; Dp <= Math.floor(gp) + this.style.box.high; Dp++)
          if (Op = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Tp, Dp, zp)) ? Op + 1 : 0, Op >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  65772: (pp, op, gp) => {
    gp.d(op, {
      c: () => lp,
      d: () => ap
    });
    var Zp = gp(3944),
      Tp = gp(65280);

    function zp(pp, op, gp, Zp) {
      let [Tp, zp, Op] = pp;
      return [{
        timeFraction: 0,
        minColor: [Tp, zp, Op, 0]
      }, {
        timeFraction: gp,
        minColor: [Tp, zp, Op, op]
      }, {
        timeFraction: Zp,
        minColor: [Tp, zp, Op, op]
      }, {
        timeFraction: 1,
        minColor: [Tp, zp, Op, 0]
      }]
    }
    const Op = [8, 12],
      Dp = .3,
      ap = {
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
          minLifeTime: Op[0] / Tp.d,
          maxLifeTime: Op[1] / Tp.d,
          minEmitPower: 1.1 * Tp.d * .8,
          maxEmitPower: 1.1 * Tp.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [Dp, -1, Dp],
          colorGradients: zp([245, 250, 255], .9, .12, .85),
          blendMode: Zp.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      Bp = [.9, 1.2],
      Ip = [.04, .1],
      lp = {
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
          minLifeTime: Bp[0] / Tp.d,
          maxLifeTime: Bp[1] / Tp.d,
          minEmitPower: 14 * Tp.d * .9,
          maxEmitPower: 14 * Tp.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [Ip[0], -1, Ip[0]],
          dir2: [Ip[1], -1, Ip[1]],
          colorGradients: zp([190, 210, 235], .6, .08, .9),
          blendMode: Zp.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  41109: (pp, op, gp) => {
    gp.d(op, {
      d: () => Tp,
      e: () => zp
    });
    var Zp = gp(64);
    class Tp {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(pp) {
        if (pp !== this.value) {
          this.value = pp;
          for (const pp of this.listeners) pp()
        }
      }
      claim(pp) {
        return this.set(pp), () => {
          this.value === pp && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
    }

    function zp(pp) {
      const [op, gp] = (0, Zp.useState)((() => pp.get()));
      return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
        gp(pp.get())
      })))), [pp]), op
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);