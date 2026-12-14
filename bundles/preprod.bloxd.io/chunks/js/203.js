export const id = 203;
export const ids = [203];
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
  65295: (pp, op, gp) => {
    gp.d(op, {
      d: () => ap,
      f: () => Op,
      j: () => Dp,
      m: () => Bp,
      n: () => lp,
      o: () => bp,
      r: () => Ip
    });
    const Zp = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Tp = [0, 1, 2, 0, 2, 3],
      zp = [4, 5];

    function Op(pp, op, gp, Zp, Tp) {
      for (let Op = 0; Op < 6; Op++) zp.includes(Op) === Tp && jp(pp, op, gp, Zp, Op)
    }

    function Dp(pp, op, gp, Zp) {
      for (let Tp = 0; Tp < 6; Tp++) jp(pp, op, gp, Zp, Tp)
    }

    function ap(pp, op, gp, Zp, Tp) {
      for (let zp = 0; zp < 3; zp++) {
        const [Op, ap] = [(zp + 1) % 3, (zp + 2) % 3];
        for (const Bp of [-1, 1])
          for (const Ip of [-1, 1]) {
            const lp = [gp[0], gp[1], gp[2]];
            lp[Op] += Bp * Zp[Op] / 2, lp[ap] += Ip * Zp[ap] / 2;
            const bp = [Tp, Tp, Tp];
            bp[zp] = Zp[zp] + Tp, Dp(pp, op, lp, bp)
          }
      }
    }

    function Bp(pp, op, gp, zp, Op) {
      for (let Dp = 0; Dp < 6; Dp++)
        for (const ap of [0, 1]) {
          const [Bp, Ip, lp] = [ap + 2, ap + 1, (ap + 3) % 4], bp = pp.length / 3;
          for (const [op, Tp] of [
              [ap, Ip],
              [Bp, Ip],
              [Bp, lp],
              [ap, lp]
            ])
            for (let ap = 0; ap < 3; ap++) {
              const Bp = Zp[3 * (4 * Dp + op) + ap],
                Ip = Zp[3 * (4 * Dp + Tp) + ap];
              pp.push((Bp + (Ip - Bp) * Op) * zp / 2 + gp[ap])
            }
          for (const pp of Tp) op.push(bp + pp)
        }
    }

    function Ip(pp, op, gp) {
      const Zp = [op[0] - pp[0], op[1] - pp[1], op[2] - pp[2]],
        Tp = [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2],
        zp = [];
      for (let Op = 0; Op < 3; Op++) {
        const Dp = (Op + 1) % 3,
          ap = (Op + 2) % 3;
        for (const Bp of [pp[Dp], op[Dp]])
          for (const Ip of [pp[ap], op[ap]]) {
            const pp = [0, 0, 0],
              op = [gp, gp, gp];
            pp[Op] = Tp[Op], op[Op] = Zp[Op] + gp, pp[Dp] = Bp, pp[ap] = Ip, zp.push([pp, op])
          }
      }
      return zp
    }

    function lp(pp, op, gp) {
      const Zp = op[0][0],
        Tp = [],
        zp = [];
      for (const [Op, ap] of op) Dp(Tp, zp, [Op[0] - Zp[0], Op[1] - Zp[1], Op[2] - Zp[2]], ap);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function bp(pp, op, gp, Zp) {
      const Tp = [],
        zp = [];
      for (const [Op, ap, Bp, Ip, lp, bp] of op) Dp(Tp, zp, [Ip + .5, lp + .5, bp + .5], [Op, ap, Bp]);
      return pp.createGameMesh({
        positions: Tp,
        indices: zp
      }, gp, Zp)
    }

    function jp(pp, op, gp, zp, Op) {
      let [Dp, ap, Bp] = gp, [Ip, lp, bp] = zp;
      const jp = pp.length / 3;
      for (let Tp = 4 * Op; Tp < 4 * Op + 4; Tp++) pp.push(Zp[3 * Tp] * Ip / 2 + Dp, Zp[3 * Tp + 1] * lp / 2 + ap, Zp[3 * Tp + 2] * bp / 2 + Bp);
      for (const Zp of Tp) op.push(jp + Zp)
    }
  },
  65461: (pp, op, gp) => {
    gp.d(op, {
      e: () => Dp
    });
    var Zp = gp(65455);
    const Tp = 5,
      zp = [0, 0, 0],
      Op = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Dp(pp, op, gp, Dp, ap, Bp) {
      let [Ip, lp, bp] = Dp;
      const jp = (Ip + .5 - gp[0]) ** 2 + (lp - gp[1]) ** 2 + (bp + .5 - gp[2]) ** 2;
      let qp = null;
      jp <= Bp ** 2 && (zp[0] = Ip + .5, zp[1] = lp + ap, zp[2] = bp + .5, qp = op.projectWorldPosToViewport(zp));
      const Cp = null !== qp && qp.x > -Tp && qp.x < 100 + Tp && qp.y > -Tp && qp.y < 100 + Tp;
      return (0, Zp.d)(pp, !Cp), Cp ? (Op.x = qp.x, Op.y = qp.y, Op.distSq = jp, Op) : null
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
  },
  65455: (pp, op, gp) => {
    gp.d(op, {
      c: () => Op,
      d: () => zp
    });
    const Zp = new WeakMap;

    function Tp(pp) {
      let op = Zp.get(pp);
      return op || (op = {
        hidden: pp.hidden,
        x: NaN,
        y: NaN
      }, Zp.set(pp, op)), op
    }

    function zp(pp, op) {
      const gp = Tp(pp);
      gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
    }

    function Op(pp, op, gp) {
      const Zp = Tp(pp);
      Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);