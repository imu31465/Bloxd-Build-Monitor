export const id = 22;
export const ids = [22];
export const modules = {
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
  40237: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Vb
    });
    const Yb = [{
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

    function Vb(bb, Lb, Qb) {
      const Vb = Math.abs(bb - Lb),
        Hb = Date.now() - Qb;
      for (const Sb of Yb)
        if (bb < Sb.maxDist) return Vb >= Sb.hardUpdateDist || Hb > Sb.timeBetweenSoftChecks && Vb >= Sb.softUpdateDist;
      return !1
    }
  },
  42140: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => fb,
      f: () => Sb,
      h: () => rb,
      j: () => mb,
      n: () => Fb,
      p: () => wb,
      r: () => Ab
    });
    const Yb = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Vb = [0, 1, 2, 0, 2, 3],
      Hb = [4, 5];

    function Sb(bb, Lb, Qb, Yb, Vb) {
      for (let Sb = 0; Sb < 6; Sb++) Hb.includes(Sb) === Vb && Xb(bb, Lb, Qb, Yb, Sb)
    }

    function rb(bb, Lb, Qb, Yb) {
      for (let Vb = 0; Vb < 6; Vb++) Xb(bb, Lb, Qb, Yb, Vb)
    }

    function fb(bb, Lb, Qb, Yb, Vb) {
      for (let Hb = 0; Hb < 3; Hb++) {
        const [Sb, fb] = [(Hb + 1) % 3, (Hb + 2) % 3];
        for (const mb of [-1, 1])
          for (const Ab of [-1, 1]) {
            const Fb = [Qb[0], Qb[1], Qb[2]];
            Fb[Sb] += mb * Yb[Sb] / 2, Fb[fb] += Ab * Yb[fb] / 2;
            const wb = [Vb, Vb, Vb];
            wb[Hb] = Yb[Hb] + Vb, rb(bb, Lb, Fb, wb)
          }
      }
    }

    function mb(bb, Lb, Qb, Hb, Sb) {
      for (let rb = 0; rb < 6; rb++)
        for (const fb of [0, 1]) {
          const [mb, Ab, Fb] = [fb + 2, fb + 1, (fb + 3) % 4], wb = bb.length / 3;
          for (const [Lb, Vb] of [
              [fb, Ab],
              [mb, Ab],
              [mb, Fb],
              [fb, Fb]
            ])
            for (let fb = 0; fb < 3; fb++) {
              const mb = Yb[3 * (4 * rb + Lb) + fb],
                Ab = Yb[3 * (4 * rb + Vb) + fb];
              bb.push((mb + (Ab - mb) * Sb) * Hb / 2 + Qb[fb])
            }
          for (const bb of Vb) Lb.push(wb + bb)
        }
    }

    function Ab(bb, Lb, Qb) {
      const Yb = [Lb[0] - bb[0], Lb[1] - bb[1], Lb[2] - bb[2]],
        Vb = [(bb[0] + Lb[0]) / 2, (bb[1] + Lb[1]) / 2, (bb[2] + Lb[2]) / 2],
        Hb = [];
      for (let Sb = 0; Sb < 3; Sb++) {
        const rb = (Sb + 1) % 3,
          fb = (Sb + 2) % 3;
        for (const mb of [bb[rb], Lb[rb]])
          for (const Ab of [bb[fb], Lb[fb]]) {
            const bb = [0, 0, 0],
              Lb = [Qb, Qb, Qb];
            bb[Sb] = Vb[Sb], Lb[Sb] = Yb[Sb] + Qb, bb[rb] = mb, bb[fb] = Ab, Hb.push([bb, Lb])
          }
      }
      return Hb
    }

    function Fb(bb, Lb, Qb) {
      const Yb = Lb[0][0],
        Vb = [],
        Hb = [];
      for (const [Sb, fb] of Lb) rb(Vb, Hb, [Sb[0] - Yb[0], Sb[1] - Yb[1], Sb[2] - Yb[2]], fb);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function wb(bb, Lb, Qb, Yb) {
      const Vb = [],
        Hb = [];
      for (const [Sb, fb, mb, Ab, Fb, wb] of Lb) rb(Vb, Hb, [Ab + .5, Fb + .5, wb + .5], [Sb, fb, mb]);
      return bb.createGameMesh({
        positions: Vb,
        indices: Hb
      }, Qb, Yb)
    }

    function Xb(bb, Lb, Qb, Hb, Sb) {
      let [rb, fb, mb] = Qb, [Ab, Fb, wb] = Hb;
      const Xb = bb.length / 3;
      for (let Vb = 4 * Sb; Vb < 4 * Sb + 4; Vb++) bb.push(Yb[3 * Vb] * Ab / 2 + rb, Yb[3 * Vb + 1] * Fb / 2 + fb, Yb[3 * Vb + 2] * wb / 2 + mb);
      for (const Yb of Vb) Lb.push(Xb + Yb)
    }
  },
  42091: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Sb,
      g: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(36829),
      Hb = Qb(5354);

    function Sb(bb) {
      const Lb = (0, Hb.c)(bb);
      return (0, Yb.ec)(bb, void 0 === Lb ? void 0 : (0, Vb.displayNameOf)(Lb))
    }

    function rb(bb, Lb) {
      return bb(Sb(Lb))
    }
  },
  42097: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      d: () => rb,
      f: () => Sb
    });
    var Yb = Qb(1243);
    const Vb = "(max-height: 420px), (max-width: 650px)";

    function Hb() {
      return (0, Yb.c)(Vb)
    }

    function Sb(bb) {
      return (0, Yb.h)(Vb, bb)
    }

    function rb() {
      return (0, Yb.g)(Vb)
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