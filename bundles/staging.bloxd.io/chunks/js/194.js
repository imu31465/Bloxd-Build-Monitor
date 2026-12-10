export const id = 194;
export const ids = [194];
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
  63902: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Rr,
      d: () => Zr,
      e: () => dr,
      f: () => gr,
      h: () => nr,
      j: () => Sr,
      m: () => Xr
    });
    const mr = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      xr = [0, 1, 2, 0, 2, 3],
      Vr = [4, 5];

    function Zr(rr, Wr, or, mr, xr) {
      for (let Zr = 0; Zr < 6; Zr++) Vr.includes(Zr) === xr && Er(rr, Wr, or, mr, Zr)
    }

    function dr(rr, Wr, or, mr) {
      for (let xr = 0; xr < 6; xr++) Er(rr, Wr, or, mr, xr)
    }

    function Rr(rr, Wr, or, mr, xr) {
      for (let Vr = 0; Vr < 3; Vr++) {
        const [Zr, Rr] = [(Vr + 1) % 3, (Vr + 2) % 3];
        for (const gr of [-1, 1])
          for (const Xr of [-1, 1]) {
            const nr = [or[0], or[1], or[2]];
            nr[Zr] += gr * mr[Zr] / 2, nr[Rr] += Xr * mr[Rr] / 2;
            const Sr = [xr, xr, xr];
            Sr[Vr] = mr[Vr] + xr, dr(rr, Wr, nr, Sr)
          }
      }
    }

    function gr(rr, Wr, or, Vr, Zr) {
      for (let dr = 0; dr < 6; dr++)
        for (const Rr of [0, 1]) {
          const [gr, Xr, nr] = [Rr + 2, Rr + 1, (Rr + 3) % 4], Sr = rr.length / 3;
          for (const [Wr, xr] of [
              [Rr, Xr],
              [gr, Xr],
              [gr, nr],
              [Rr, nr]
            ])
            for (let Rr = 0; Rr < 3; Rr++) {
              const gr = mr[3 * (4 * dr + Wr) + Rr],
                Xr = mr[3 * (4 * dr + xr) + Rr];
              rr.push((gr + (Xr - gr) * Zr) * Vr / 2 + or[Rr])
            }
          for (const rr of xr) Wr.push(Sr + rr)
        }
    }

    function Xr(rr, Wr, or) {
      const mr = [Wr[0] - rr[0], Wr[1] - rr[1], Wr[2] - rr[2]],
        xr = [(rr[0] + Wr[0]) / 2, (rr[1] + Wr[1]) / 2, (rr[2] + Wr[2]) / 2],
        Vr = [];
      for (let Zr = 0; Zr < 3; Zr++) {
        const dr = (Zr + 1) % 3,
          Rr = (Zr + 2) % 3;
        for (const gr of [rr[dr], Wr[dr]])
          for (const Xr of [rr[Rr], Wr[Rr]]) {
            const rr = [0, 0, 0],
              Wr = [or, or, or];
            rr[Zr] = xr[Zr], Wr[Zr] = mr[Zr] + or, rr[dr] = gr, rr[Rr] = Xr, Vr.push([rr, Wr])
          }
      }
      return Vr
    }

    function nr(rr, Wr, or) {
      const mr = Wr[0][0],
        xr = [],
        Vr = [];
      for (const [Zr, Rr] of Wr) dr(xr, Vr, [Zr[0] - mr[0], Zr[1] - mr[1], Zr[2] - mr[2]], Rr);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Sr(rr, Wr, or, mr) {
      const xr = [],
        Vr = [];
      for (const [Zr, Rr, gr, Xr, nr, Sr] of Wr) dr(xr, Vr, [Xr + .5, nr + .5, Sr + .5], [Zr, Rr, gr]);
      return rr.createGameMesh({
        positions: xr,
        indices: Vr
      }, or, mr)
    }

    function Er(rr, Wr, or, Vr, Zr) {
      let [dr, Rr, gr] = or, [Xr, nr, Sr] = Vr;
      const Er = rr.length / 3;
      for (let xr = 4 * Zr; xr < 4 * Zr + 4; xr++) rr.push(mr[3 * xr] * Xr / 2 + dr, mr[3 * xr + 1] * nr / 2 + Rr, mr[3 * xr + 2] * Sr / 2 + gr);
      for (const mr of xr) Wr.push(Er + mr)
    }
  },
  64069: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(64064);
    const xr = 5,
      Vr = [0, 0, 0],
      Zr = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function dr(rr, Wr, or, dr, Rr, gr) {
      let [Xr, nr, Sr] = dr;
      const Er = (Xr + .5 - or[0]) ** 2 + (nr - or[1]) ** 2 + (Sr + .5 - or[2]) ** 2;
      let Br = null;
      Er <= gr ** 2 && (Vr[0] = Xr + .5, Vr[1] = nr + Rr, Vr[2] = Sr + .5, Br = Wr.projectWorldPosToViewport(Vr));
      const Nr = null !== Br && Br.x > -xr && Br.x < 100 + xr && Br.y > -xr && Br.y < 100 + xr;
      return (0, mr.h)(rr, !Nr), Nr ? (Zr.x = Br.x, Zr.y = Br.y, Zr.distSq = Er, Zr) : null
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
  },
  64064: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => Zr,
      h: () => Vr
    });
    const mr = new WeakMap;

    function xr(rr) {
      let Wr = mr.get(rr);
      return Wr || (Wr = {
        hidden: rr.hidden,
        x: NaN,
        y: NaN
      }, mr.set(rr, Wr)), Wr
    }

    function Vr(rr, Wr) {
      const or = xr(rr);
      or.hidden !== Wr && (or.hidden = Wr, rr.hidden = Wr)
    }

    function Zr(rr, Wr, or) {
      const mr = xr(rr);
      mr.x === Wr && mr.y === or || (mr.x = Wr, mr.y = or, rr.style.translate = `${Wr}vw ${or}vh`)
    }
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);