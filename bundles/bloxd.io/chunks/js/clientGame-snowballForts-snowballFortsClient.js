export const id = 34;
export const ids = [34];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  37009: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => fb,
      h: () => mb,
      i: () => Ab,
      k: () => Fb,
      l: () => wb,
      m: () => lb
    });
    var Yb = Qb(73),
      Vb = Qb(4409),
      Hb = Qb(3961),
      Sb = Qb(30),
      rb = Qb(5724);
    const fb = 8,
      mb = "InGameHeaderContainer",
      Ab = "TopRightElements",
      Fb = "TopRightAlerts";

    function wb(bb) {
      const [Lb] = (0, Vb.e)(), [Qb, Hb] = (0, Yb.useState)(!1);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Lb = document.querySelector(`.${mb}`),
          Qb = document.querySelector(`.${Ab}`),
          Yb = () => {
            const Yb = bb.getBoundingClientRect(),
              Vb = Lb ? Lb.getBoundingClientRect().right : 0,
              Sb = Qb ? Qb.getBoundingClientRect().left : window.innerWidth,
              rb = Yb.left < Vb + fb,
              mb = Yb.right > Sb - fb;
            Hb(rb || mb)
          };
        Yb();
        const Vb = new ResizeObserver(Yb);
        return Vb.observe(bb), Lb && Vb.observe(Lb), Qb && Vb.observe(Qb), () => {
          Vb.disconnect()
        }
      }), [bb, Lb]), Qb
    }
    const Xb = `.InGameUi .${mb}`,
      Gb = [Xb, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Tb = `.InGameUi .${Ab}`,
      kb = `${Tb} .${rb.e}`,
      ib = 1e3,
      ab = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function lb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : bb,
        Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Vb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [rb, mb] = (0, Yb.useState)(ab), Ab = (0, Yb.useRef)(null);
      return (0, Yb.useLayoutEffect)((() => {
        if (!bb) return;
        const Yb = new ResizeObserver((() => {
          Nb()
        }));
        Yb.observe(bb), Lb && Lb !== bb && Yb.observe(Lb);
        let rb = [],
          wb = null;

        function ab(bb, Lb, Qb) {
          mb((Yb => Yb.top === bb && Yb.bottom === Lb && Yb.belowToasts === Qb ? Yb : {
            top: bb,
            bottom: Lb,
            belowToasts: Qb
          }))
        }

        function lb(bb) {
          var Qb, Yb;
          const Vb = null !== (Qb = null === Lb || void 0 === Lb || null === (Yb = Lb.offsetParent) || void 0 === Yb ? void 0 : Yb.getBoundingClientRect().top) && void 0 !== Qb ? Qb : 0;
          return Math.ceil(bb + fb / 2) - Math.round(Vb)
        }

        function Nb() {
          var Lb;
          const Hb = bb.getBoundingClientRect(),
            Sb = Math.ceil(Hb.bottom),
            mb = function() {
              var bb, Lb;
              const Qb = Gb.map((bb => document.querySelector(bb))).filter((bb => null !== bb));
              wb = Vb ? document.querySelector(kb) : null;
              const Hb = null === (bb = wb) || void 0 === bb ? void 0 : bb.closest(Tb),
                Sb = null === (Lb = wb) || void 0 === Lb ? void 0 : Lb.closest(`.${Fb}`),
                fb = wb && Hb && Sb ? [...Qb, wb, Hb, Sb] : Qb;
              for (const Vb of fb) rb.includes(Vb) || Yb.observe(Vb);
              for (const Vb of rb) fb.includes(Vb) || Yb.unobserve(Vb);
              return rb = fb, Qb
            }(),
            Ab = function(bb) {
              if (!wb) return null;
              const Lb = wb.getBoundingClientRect();
              return Lb.height <= 0 ? null : Array.from(wb.querySelectorAll(".NotificationToast")).some((Lb => {
                const Qb = Lb.getBoundingClientRect();
                return Qb.width > 0 && bb.left < Qb.right + fb && bb.right > Qb.left - fb
              })) ? lb(Lb.bottom) : null
            }(Hb),
            ib = mb.filter((bb => {
              const Lb = bb.getBoundingClientRect();
              return Lb.width > 0 && Lb.height > 0 && Hb.left < Lb.right + fb && Hb.right > Lb.left - fb
            }));
          if (0 === ib.length && !Qb) return void ab(null, Sb, Ab);
          const Nb = mb.find((bb => bb.matches(Xb)));
          ab(lb(Math.max(null !== (Lb = null === Nb || void 0 === Nb ? void 0 : Nb.getBoundingClientRect().bottom) && void 0 !== Lb ? Lb : 0, ...ib.map((bb => bb.getBoundingClientRect().bottom)))), Sb, Ab)
        }
        Ab.current = Nb;
        const sb = setInterval(Nb, ib);
        Nb(), window.addEventListener("resize", Nb);
        const xb = (0, Sb.j)(Hb.f, Nb);
        return () => {
          Ab.current = null, Yb.disconnect(), clearInterval(sb), window.removeEventListener("resize", Nb), xb()
        }
      }), [bb, Lb, Qb, Vb]), (0, Yb.useLayoutEffect)((() => {
        var bb;
        null === (bb = Ab.current) || void 0 === bb || bb.call(Ab)
      }), [rb.top, rb.belowToasts]), rb
    }
  },
  40198: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Sb,
      g: () => Vb,
      h: () => Hb
    });
    var Yb = Qb(73);

    function Vb(bb) {
      return rb(bb, fb)
    }

    function Hb(bb) {
      return rb(bb, mb)
    }

    function Sb(bb) {
      return `${Math.floor(bb/60)}:${String(bb%60).padStart(2,"0")}`
    }

    function rb(bb, Lb) {
      const [, Qb] = (0, Yb.useState)(null);
      return (0, Yb.useEffect)((() => {
        if (0 === bb) return;
        const Yb = window.setInterval((() => {
          const Yb = Lb(bb);
          Qb((Lb => (null === Lb || void 0 === Lb ? void 0 : Lb.endsAt) === bb && Lb.value === Yb ? Lb : {
            endsAt: bb,
            value: Yb
          }))
        }), 250);
        return () => {
          window.clearInterval(Yb)
        }
      }), [bb, Lb]), Lb(bb)
    }

    function fb(bb) {
      return (bb - performance.now()) / 1e3
    }

    function mb(bb) {
      return Math.max(0, Math.ceil(fb(bb)))
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  42185: (bb, Lb, Qb) => {
    function Yb(bb, Lb, Qb) {
      var Yb;
      const {
        width: Vb,
        height: Hb
      } = Qb, Sb = null !== (Yb = bb.text) && void 0 !== Yb ? Yb : bb, rb = (Sb.x / 100 - .5) * Vb, fb = (Sb.y / 100 - .5) * Hb, mb = Vb / 2 - Lb.x;
      if (null !== bb.text && Math.abs(rb) <= mb && fb >= Lb.top - Hb / 2 && fb <= Hb / 2 - Lb.bottom) return {
        x: Sb.x,
        y: Sb.y
      };
      const Ab = Math.min(0 === rb ? 1 / 0 : mb / Math.abs(rb), fb > 0 ? (Hb / 2 - Lb.bottom) / fb : fb < 0 ? (Lb.top - Hb / 2) / fb : 1 / 0);
      return !Number.isFinite(Ab) || Ab < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + rb * Ab / Vb * 100,
        y: 50 + fb * Ab / Hb * 100
      }
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  42103: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      h: () => Hb
    });
    const Yb = new WeakMap;

    function Vb(bb) {
      let Lb = Yb.get(bb);
      return Lb || (Lb = {
        hidden: bb.hidden,
        x: NaN,
        y: NaN
      }, Yb.set(bb, Lb)), Lb
    }

    function Hb(bb, Lb) {
      const Qb = Vb(bb);
      Qb.hidden !== Lb && (Qb.hidden = Lb, bb.hidden = Lb)
    }

    function Sb(bb, Lb, Qb) {
      const Yb = Vb(bb);
      Yb.x === Lb && Yb.y === Qb || (Yb.x = Lb, Yb.y = Qb, bb.style.translate = `${Lb}vw ${Qb}vh`)
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);