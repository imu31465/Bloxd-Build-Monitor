export const id = 28;
export const ids = [28];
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
  40411: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Pb,
      e: () => xb,
      f: () => zb,
      g: () => Gb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(90),
      rb = Qb(1713),
      fb = Qb(1811),
      mb = Qb(1710),
      Ab = Qb(1551),
      Fb = Qb(1477),
      wb = Qb(40417),
      Xb = Qb(1569);

    function Gb(bb) {
      const [Lb, Qb] = (0, Hb.useState)((() => (0, wb.o)(bb)));
      return (0, Hb.useEffect)((() => (Qb((0, wb.o)(bb)), (0, wb.R)((() => {
        Qb((0, wb.o)(bb))
      })))), [bb]), Lb
    }

    function Tb(bb, Lb) {
      "function" === typeof bb ? bb(Lb) : bb && (bb.current = Lb)
    }

    function kb(bb) {
      let {
        tutorial: Lb,
        step: Qb,
        enabled: Yb = !0
      } = bb;
      const Vb = Gb(Lb);
      return Yb && Vb === Qb
    }

    function ib(bb, Lb) {
      const Qb = (0, wb.q)(bb),
        Yb = Qb.indexOf(Lb);
      return !Qb.slice(Yb + 1).some((Lb => (0, wb.z)(bb, Lb)))
    }

    function ab(bb, Lb, Qb, Yb) {
      let {
        tutorial: Vb,
        step: Hb,
        waitForClick: Sb = !1,
        onPrevious: rb
      } = bb;
      const fb = Lb && (0, wb.w)(Vb, Hb),
        mb = Lb && !ib(Vb, Hb),
        Fb = Sb ? Yb : Qb;
      let Xb = null;
      fb ? Xb = () => {
        null === rb || void 0 === rb || rb(), (0, wb.u)(Vb, Hb)
      } : mb && (Xb = () => {
        (0, wb.n)(Vb)
      }), (0, Ab.o)("popup", null !== Fb && void 0 !== Fb ? Fb : Qb, Xb, Lb && null !== Fb, null, fb ? void 0 : "controller:menusSkipTutorial")
    }

    function lb(bb) {
      let {
        tutorial: Lb,
        step: Qb,
        text: Yb,
        waitForClick: Vb = !1,
        onPrevious: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Fb.F)(), rb = ib(Lb, Qb);
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Xb.jsx)("div", {
          className: "TutorialStepText",
          children: Yb
        }), (0, Xb.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, wb.w)(Lb, Qb) && (0, Xb.jsx)(fb.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Hb || void 0 === Hb || Hb(), (0, wb.u)(Lb, Qb)
            },
            children: Sb("tutorial:back")
          }), !Vb && (0, Xb.jsx)(fb.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, wb.h)(Qb)
            },
            padDefaultFocus: !0,
            children: Sb(rb ? "tutorial:done" : "tutorial:next")
          }), !rb && (0, Xb.jsx)(fb.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, wb.n)(Lb)
            },
            children: Sb("tutorial:skip")
          })]
        })]
      })
    }
    const Nb = 6;

    function sb(bb) {
      let {
        rect: Lb,
        margin: Qb
      } = bb;
      const Yb = Math.max(0, Lb.top - Qb),
        Vb = Lb.bottom + Qb,
        Hb = Math.max(0, Lb.left - Qb),
        Sb = Lb.right + Qb;
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Yb
          }
        }), (0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Vb,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yb,
            left: 0,
            width: Hb,
            height: Vb - Yb
          }
        }), (0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yb,
            left: Sb,
            right: 0,
            height: Vb - Yb
          }
        })]
      })
    }

    function xb(bb) {
      let {
        target: Lb,
        placement: Qb,
        boxRef: Yb,
        className: fb,
        spotlight: Ab = !0,
        spotlightMargin: Fb = Nb,
        children: wb
      } = bb;
      const {
        getArrowProps: Gb,
        getTooltipProps: Tb,
        setTooltipRef: kb,
        setTriggerRef: ib,
        update: ab
      } = (0, rb.c)({
        placement: Qb,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Fb]
      });
      (0, Hb.useLayoutEffect)((() => {
        ib(Lb)
      }), [Lb, ib]);
      const lb = function(bb, Lb) {
        const [Qb, Yb] = (0, Hb.useState)(null);
        return (0, Hb.useEffect)((() => {
          if (!Lb || !bb) return void Yb(null);
          let Qb = 0,
            Vb = null;
          const Hb = () => {
            const Lb = bb.getBoundingClientRect();
            Vb && Lb.left === Vb.left && Lb.top === Vb.top && Lb.width === Vb.width && Lb.height === Vb.height || (Vb = Lb, Yb(Lb)), Qb = requestAnimationFrame(Hb)
          };
          return Hb(), () => {
            cancelAnimationFrame(Qb)
          }
        }), [bb, Lb]), Qb
      }(Lb, Ab);
      (0, Hb.useEffect)((() => {
        null === ab || void 0 === ab || ab()
      }), [lb, ab]), (0, Hb.useEffect)((() => {
        if (Ab || !Lb || !ab) return;
        const bb = new ResizeObserver((() => {
          ab()
        }));
        return bb.observe(Lb), Lb.parentElement && bb.observe(Lb.parentElement), () => {
          bb.disconnect()
        }
      }), [Lb, Ab, ab]), (0, Hb.useEffect)((() => {
        Ab && (null === Lb || void 0 === Lb || Lb.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Lb, Ab]);
      const xb = (0, Hb.useCallback)((bb => {
        kb(bb), Yb && (Yb.current = bb)
      }), [kb, Yb]);
      return (0, Sb.createPortal)((0, Xb.jsxs)(Xb.Fragment, {
        children: [lb && (0, Xb.jsx)(sb, {
          rect: lb,
          margin: Fb
        }), (0, Xb.jsxs)("div", {
          ref: xb,
          ...Tb({
            className: Vb()("tooltip-container SmallTextLight TutorialStep", fb)
          }),
          children: [wb, (0, Xb.jsx)("div", {
            ...Gb({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, mb.h)())
    }
    const zb = (0, Hb.forwardRef)((function(bb, Lb) {
      let {
        placement: Qb = "right",
        children: Yb,
        ...Vb
      } = bb;
      const Sb = kb(Vb),
        rb = (0, Hb.useRef)(null),
        fb = (0, Hb.useRef)(null);
      ab(Vb, Sb, rb, fb);
      const [mb, Ab] = (0, Hb.useState)(null), Fb = Yb.ref, wb = (0, Hb.useCallback)((bb => {
        fb.current = bb, Ab(bb), Tb(Lb, bb), Tb(Fb, bb)
      }), [Lb, Fb]);
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Hb.cloneElement)(Yb, {
          ref: wb
        }), Sb && (0, Xb.jsx)(xb, {
          target: mb,
          placement: Qb,
          boxRef: rb,
          children: (0, Xb.jsx)(lb, {
            ...Vb
          })
        })]
      })
    }));

    function Pb(bb) {
      const Lb = kb(bb),
        Qb = (0, Hb.useRef)(null);
      return ab(bb, Lb, Qb, null), Lb ? (0, Sb.createPortal)((0, Xb.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Xb.jsx)("div", {
          ref: Qb,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Xb.jsx)(lb, {
            ...bb
          })
        })
      }), (0, mb.h)()) : null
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
  11132: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Vb
    });
    var Yb = Qb(73);

    function Vb(bb, Lb) {
      (0, Yb.useEffect)((() => {
        var Qb;
        null === (Qb = bb.current) || void 0 === Qb || Qb.toggleAttribute("inert", Lb)
      }), [bb, Lb])
    }
  },
  41641: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => wb,
      i: () => Yb,
      j: () => Ab,
      m: () => Vb,
      n: () => Sb,
      o: () => rb,
      r: () => fb,
      s: () => mb,
      v: () => Hb
    });
    const Yb = 1.001,
      Vb = .501,
      Hb = .025,
      Sb = .75,
      rb = .375,
      fb = 1 - (1 - Sb) / (1 - rb);

    function mb(bb) {
      return bb * (1 - rb) / (1 - rb * bb)
    }
    const Ab = .08,
      Fb = 4;

    function wb() {
      const bb = Vb,
        Lb = Hb,
        Qb = bb - Lb / 2,
        Yb = (2 * bb - 2 * Lb) / (2 * Fb - 1),
        Sb = [];
      for (const Vb of [-Qb, Qb])
        for (const Hb of [-Qb, Qb])
          for (let Qb = 0; Qb < Fb; Qb++) {
            const rb = -bb + Lb + Yb * (2 * Qb + .5);
            Sb.push([Yb, Lb, Lb, rb, Vb, Hb]), Sb.push([Lb, Yb, Lb, Vb, rb, Hb]), Sb.push([Lb, Lb, Yb, Vb, Hb, rb])
          }
      for (const Vb of [-Qb, Qb])
        for (const bb of [-Qb, Qb])
          for (const Yb of [-Qb, Qb]) Sb.push([Lb, Lb, Lb, Vb, bb, Yb]);
      return Sb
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
  43341: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => rb,
      h: () => fb,
      j: () => Sb,
      m: () => mb,
      o: () => Ab
    });
    var Yb = Qb(43349),
      Vb = Qb(42140);
    const Hb = .35,
      Sb = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      rb = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      fb = [.95, .2, .15];
    class mb {
      constructor() {
        this.groups = []
      }
      add(bb, Lb, Qb, Vb, Hb) {
        let Sb = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Yb.e;
        for (const Yb of this.groups)
          if (wb(Yb, Vb, Hb)) return Yb.cells.push(bb, Lb, Qb), void Yb.boxes.push(Sb);
        this.groups.push({
          rgb: Vb,
          look: Hb,
          cells: [bb, Lb, Qb],
          boxes: [Sb]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Ab {
      constructor(bb) {
        this.api = bb, this.shown = []
      }
      show(bb) {
        const Lb = [];
        for (const Qb of bb) {
          const bb = this.shown.findIndex((bb => {
            let {
              group: Lb
            } = bb;
            return wb(Lb, Qb.rgb, Qb.look) && Xb(Lb, Qb)
          })); - 1 === bb ? Lb.push(this.build(Qb)) : (Lb.push(this.shown[bb]), this.shown.splice(bb, 1))
        }
        this.dispose(), this.shown = Lb
      }
      dispose() {
        for (const {
            meshes: bb
          }
          of this.shown)
          for (const Lb of bb) this.api.disposeGameMesh(Lb);
        this.shown = []
      }
      build(bb) {
        const {
          rgb: Lb,
          look: Qb,
          boxes: Yb
        } = bb, Sb = [Lb[0] + (1 - Lb[0]) * Hb, Lb[1] + (1 - Lb[1]) * Hb, Lb[2] + (1 - Lb[2]) * Hb], rb = [this.buildMesh(bb.cells, Lb, Qb.alpha, ((bb, Lb, Vb, Hb) => {
          Fb(bb, Lb, Vb, Yb[Hb], Qb.size, !1)
        })), this.buildMesh(bb.cells, Sb, Qb.alpha, ((bb, Lb, Vb, Hb) => {
          Fb(bb, Lb, Vb, Yb[Hb], Qb.size, !0)
        }))];
        return Qb.crossed && rb.push(this.buildMesh(bb.cells, Lb, .9, ((bb, Lb, Yb) => {
          (0, Vb.j)(bb, Lb, Yb, Qb.size + .01, .12)
        }))), {
          group: bb,
          meshes: rb
        }
      }
      buildMesh(bb, Lb, Qb, Yb) {
        const Vb = [bb[0], bb[1], bb[2]],
          Hb = [],
          Sb = [];
        for (let rb = 0; rb < bb.length; rb += 3) Yb(Hb, Sb, [bb[rb] - Vb[0] + .5, bb[rb + 1] - Vb[1] + .5, bb[rb + 2] - Vb[2] + .5], rb / 3);
        return this.api.createGameMesh({
          positions: Hb,
          indices: Sb
        }, {
          rgb: [Lb[0], Lb[1], Lb[2]],
          alpha: Qb
        }, Vb)
      }
    }

    function Fb(bb, Lb, Qb, Yb, Hb, Sb) {
      for (let rb = 0; rb < Yb.length; rb += 6) {
        const fb = [0, 0, 0],
          mb = [0, 0, 0];
        for (let bb = 0; bb < 3; bb++) fb[bb] = Qb[bb] + ((Yb[rb + bb] + Yb[rb + bb + 3]) / 2 - .5) * Hb, mb[bb] = (Yb[rb + bb + 3] - Yb[rb + bb]) * Hb;
        (0, Vb.f)(bb, Lb, fb, mb, Sb)
      }
    }

    function wb(bb, Lb, Qb) {
      return bb.rgb[0] === Lb[0] && bb.rgb[1] === Lb[1] && bb.rgb[2] === Lb[2] && bb.look === Qb
    }

    function Xb(bb, Lb) {
      if (bb.cells.length !== Lb.cells.length) return !1;
      for (let Qb = 0; Qb < bb.cells.length; Qb++)
        if (bb.cells[Qb] !== Lb.cells[Qb]) return !1;
      return bb.boxes.every(((bb, Qb) => bb === Lb.boxes[Qb]))
    }
  },
  43352: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => GY
    });
    const Yb = [0, 90, 180, 270],
      Vb = "plotsBlueprintRequest";
    var Hb = Qb(73),
      Sb = Qb(3852),
      rb = Qb(23),
      fb = Qb(1804),
      mb = Qb(2383),
      Ab = Qb(1477),
      Fb = Qb(1385),
      wb = Qb.n(Fb),
      Xb = Qb(2025),
      Gb = Qb(43360),
      Tb = Qb(40172),
      kb = Qb(1729),
      ib = Qb(2556),
      ab = Qb(2370),
      lb = Qb(5476),
      Nb = Qb(2169);

    function sb() {}
    const xb = (0, Hb.createContext)({
      hint: null,
      journalRef: sb,
      placementCardRef: sb,
      buildRef: sb
    });
    var zb = Qb(30);
    const Pb = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      gb = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      Jb = ["small", "medium", "large"].flatMap((bb => Pb.flat().filter((Lb => gb[Lb].tier === bb))));

    function eb(bb) {
      return gb[bb]
    }
    const Kb = new Map(Pb.flatMap((bb => bb.slice(1).map(((Lb, Qb) => [Lb, bb[Qb]])))));

    function pb(bb) {
      var Lb;
      return null !== (Lb = Kb.get(bb)) && void 0 !== Lb ? Lb : null
    }
    const Mb = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function ob(bb, Lb) {
      const Qb = new Set(bb),
        Yb = function(bb) {
          const Lb = new Set(bb);
          return new Set(Jb.filter((bb => {
            const Qb = pb(bb);
            return null === Qb || Lb.has(Qb)
          })))
        }(Qb);
      return Jb.map((bb => {
        const Vb = bb === Lb;
        if (Qb.has(bb)) return {
          id: bb,
          active: Vb,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Hb = Mb[bb],
          Sb = void 0 === Hb || Hb.firstBuild && Qb.size > 0 ? null : Hb.key;
        return Yb.has(bb) ? {
          id: bb,
          active: Vb,
          note: Sb,
          state: "open",
          unlockedBy: null
        } : {
          id: bb,
          active: Vb,
          note: Sb,
          state: "locked",
          unlockedBy: pb(bb)
        }
      }))
    }
    const jb = "plotsJournalChanged";
    class Ib {
      constructor(bb, Lb) {
        this.api = bb, this.placement = Lb, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.FF(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = bb => {
          this.placement.start(bb), (0, Sb.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Vb, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      JF(bb) {
        let [, Lb, Qb] = bb;
        this.pages = ob(Lb, Qb), zb.i.YF(jb, this.pages, !0)
      }
      openFromServer(bb) {
        let [, Lb] = bb;
        this.openRequested = Lb, this.pF()
      }
      pF() {
        const bb = this.openRequested;
        null === bb || rb.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Xb.o)() || (0, Nb.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = bb, (0, Sb.B)()))
      }
      FF(bb) {
        this.reported.has(bb) || (this.reported.add(bb), this.api.sendMessageToServer(Vb, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: bb
        }))
      }
    }
    var Eb = Qb(1569);
    const Ob = "KeyJ";

    function Bb(bb) {
      let {
        journal: Lb
      } = bb;
      const Qb = (0, fb.h)(jb, Lb.getPages()),
        {
          isTouchScreen: Yb
        } = (0, rb.m)(["isTouchScreen"]),
        {
          t: Vb
        } = (0, Ab.F)(),
        mb = (0, Hb.useContext)(xb),
        Fb = null !== Qb;
      return (0, Hb.useEffect)((() => Fb ? (0, Gb.b)(Ob) : void 0), [Fb]), (0, lb.d)((bb => Fb && bb.code === Ob && !bb.repeat && !(0, Nb.isTypingInInput)()), (bb => {
        (0, Xb.L)(bb, !0, Sb.B)
      })), null === Qb ? null : (0, Eb.jsx)(Tb.e, {
        placement: "topRight",
        children: (0, Eb.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Eb.jsxs)("button", {
            ref: mb.journalRef,
            type: "button",
            className: wb()("PlotsJournalButton SmallTextBold", {
              Touch: Yb
            }),
            onClick: Sb.B,
            children: [(0, Eb.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Eb.jsx)(ib.c, {
                itemName: "Book",
                amount: 0
              })
            }), Vb("plotsGame:journalButton"), !Yb && (0, Eb.jsx)(ab.b, {
              className: "PlotsJournalButtonKey",
              keyCode: Ob
            }), "openJournal" === mb.hint && (0, Eb.jsx)(kb.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var hb = Qb(11506);
    const tb = [0, 90, 180, 270],
      Cb = /^(meta\|rot\d)\|([lrud]+)$/,
      qb = "nesw",
      ub = /^meta\|([nesw]*)\|?(Stacked)?$/,
      cb = function(bb) {
        const Lb = new WeakMap;
        return (Qb, Yb) => {
          let Vb = Lb.get(Qb);
          return void 0 === Vb && (Vb = bb(Qb, Yb), Lb.set(Qb, Vb)), Vb
        }
      }((bb => new yb(bb)));
    class yb {
      constructor(bb) {
        this.blockMetadata = bb, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Lb = new Set(Object.keys(bb).map((Lb => bb[Lb].id)));
        Lb.add(0), this.maxBlockId = Math.max(...Lb)
      }
      static
      for (bb) {
        return cb(bb)
      }
      getBlockIdMapping(bb, Lb) {
        const Qb = this.getBlockIdMappingKey(bb, Lb);
        let Yb = this.blockIdMappings.get(Qb);
        return void 0 === Yb && tb.includes(bb) && (Yb = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, bb, Lb), this.blockIdMappings.set(Qb, Yb)), Yb
      }
      turnBlockId(bb, Lb, Qb) {
        return this.mapBlockId(this.blockMetadata[bb], Lb, this.getRotationMapping(Lb, Qb), Qb)
      }
      getBlockIdMappingKey(bb, Lb) {
        return `r${bb}|m${Number(Lb)}`
      }
      createBlockIdMapping(bb, Lb, Qb, Yb) {
        const Vb = new Uint16Array(Lb + 1),
          Hb = this.getRotationMapping(Qb, Yb);
        for (const Sb in bb) {
          const Lb = bb[Sb];
          Vb[Lb.id] = this.mapBlockId(Lb, Qb, Hb, Yb)
        }
        return Vb
      }
      getRotationMapping(bb, Lb) {
        const Qb = Math.round(bb / 90),
          Yb = new Uint8Array(4);
        for (let Vb = 0; Vb < 4; Vb++) Yb[Vb] = (4 + Vb - Qb) % 4;
        if (Lb) {
          let bb = Yb[0];
          Yb[0] = Yb[1], Yb[1] = bb, bb = Yb[2], Yb[2] = Yb[3], Yb[3] = bb
        }
        return Yb
      }
      mapBlockId(bb, Lb, Qb, Yb) {
        var Vb;
        const {
          blockMetadata: Hb
        } = this, Sb = Math.round(Lb / 90), {
          id: rb,
          meta: fb
        } = bb, {
          rot: mb,
          rootName: Ab,
          metaStr: Fb
        } = fb;
        let wb;
        const [, Xb, Gb] = null !== (Vb = ub.exec(Fb)) && void 0 !== Vb ? Vb : [];
        if (void 0 !== Xb) {
          var Tb, kb;
          wb = null !== (Tb = null === (kb = Hb[`${Ab}|meta|${[qb.split("").filter(((bb,Lb)=>Xb.split("").some((bb=>{const Qb=qb.indexOf(bb);return((Yb?3-Qb:Qb)+Sb)%4===Lb})))).join(""),Gb].filter(Boolean).join("|")}`]) || void 0 === kb ? void 0 : kb.id) && void 0 !== Tb ? Tb : rb
        } else if (null === mb) wb = rb;
        else {
          var ib, ab;
          const bb = Qb[mb - 1] + 1;
          let Lb = Fb.replace(`rot${mb}`, `rot${bb}`);
          Yb && fb.stairsCorner && (Lb = Lb.replace(/(Left|Right)$/, (bb => "Left" === bb ? "Right" : "Left"))), Yb && "Chest" === Ab && (Lb = Lb.replace(/\|(left|right)$/, ((bb, Lb) => "left" === Lb ? "|right" : "|left")));
          const Vb = Cb.exec(Lb);
          if (Yb && null !== Vb) {
            const bb = "lrud".split("").filter((bb => Vb[2].includes("l" === bb ? "r" : "r" === bb ? "l" : bb)));
            Lb = `${Vb[1]}|${bb.join("")}`
          }
          const Sb = `${Ab}|${Lb}`;
          if (wb = null !== (ib = null === (ab = Hb[Sb]) || void 0 === ab ? void 0 : ab.id) && void 0 !== ib ? ib : null, null === wb) {
            const bb = Hb[Ab];
            wb = bb.rootMetaDesc === Sb ? bb.id : rb
          }
        }
        return wb
      }
    }

    function Wb(bb, Lb, Qb) {
      let {
        xRotationMappedOrigin: Yb,
        shouldSwapXZ: Vb
      } = Qb;
      const Hb = Vb ? Lb : bb;
      return null === Yb ? Hb : Yb - Hb
    }

    function Db(bb, Lb, Qb) {
      let {
        zRotationMappedOrigin: Yb,
        shouldSwapXZ: Vb
      } = Qb;
      const Hb = Vb ? bb : Lb;
      return null === Yb ? Hb : Yb - Hb
    }
    const Ub = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      Zb = new Map;

    function nb(bb, Lb) {
      const Qb = `${bb}|${Lb}`;
      let Yb = Zb.get(Qb);
      if (void 0 === Yb) {
        const {
          size: Vb,
          palette: Hb,
          layers: Sb
        } = Ub[bb], rb = 90 === Lb || 270 === Lb, [fb, mb] = rb ? [Vb[2], Vb[0]] : [Vb[0], Vb[2]], Ab = function(bb, Lb, Qb) {
          let Yb = null,
            Vb = null,
            Hb = !1;
          switch (bb) {
            case 0:
              break;
            case 90:
              Yb = Lb - 1, Hb = !0;
              break;
            case 180:
              Yb = Lb - 1, Vb = Qb - 1;
              break;
            case 270:
              Vb = Qb - 1, Hb = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${bb}`)
          }
          return {
            xRotationMappedOrigin: Yb,
            zRotationMappedOrigin: Vb,
            shouldSwapXZ: Hb
          }
        }(Lb, fb, mb), Fb = yb.for(hb.f), wb = Hb.map((bb => (0, hb.c)(Fb.turnBlockId((0, hb.j)(bb), Lb, !1)))), Xb = [];
        Sb.forEach(((bb, Lb) => {
          bb.split(" ").forEach(((bb, Qb) => {
            for (let Yb = 0; Yb < bb.length; Yb++)
              if ("." !== bb[Yb]) {
                const Vb = [Wb(Yb, Qb, Ab), Lb, Db(Yb, Qb, Ab)];
                Xb.push({
                  offset: Vb,
                  block: wb[bb.charCodeAt(Yb) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Yb = {
          size: [fb, Vb[1], mb],
          cells: Xb
        }, Zb.set(Qb, Yb)
      }
      return Yb
    }
    const vb = "plotsBuildProgressChanged",
      Rb = new Map;

    function db(bb, Lb, Qb) {
      let Yb = 0,
        Vb = 0;
      return function(bb) {
        let Lb = Rb.get(bb);
        if (void 0 === Lb) {
          const Yb = [];
          for (const {
              offset: Lb
            }
            of nb(bb, 0).cells) {
            var Qb;
            Yb[Lb[1]] = (null !== (Qb = Yb[Lb[1]]) && void 0 !== Qb ? Qb : 0) + 1
          }
          Lb = Yb, Rb.set(bb, Lb)
        }
        return Lb
      }(bb).forEach(((bb, Qb) => {
        Yb += bb, Qb > Lb && (Vb += bb)
      })), {
        id: bb,
        filled: Yb - Vb - Qb,
        total: Yb
      }
    }
    class bL {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(bb) {
        this.shown = bb, this.topOpen = 0, null === bb && this.YF(null)
      }
      update(bb, Lb, Qb) {
        const Yb = this.shown;
        null !== Yb && (bb >= Lb && (this.topOpen = Qb), this.YF(db(Yb.id, Lb - Yb.y, bb >= Lb ? Qb : this.topOpen + Qb)))
      }
      YF(bb) {
        const Lb = this.progress;
        (null === bb || void 0 === bb ? void 0 : bb.id) === (null === Lb || void 0 === Lb ? void 0 : Lb.id) && (null === bb || void 0 === bb ? void 0 : bb.filled) === (null === Lb || void 0 === Lb ? void 0 : Lb.filled) && (null === bb || void 0 === bb ? void 0 : bb.total) === (null === Lb || void 0 === Lb ? void 0 : Lb.total) || (this.progress = bb, zb.i.YF(vb, bb, !0))
      }
    }
    const LL = "plotsPlotChanged",
      QL = "plotsGuideChanged",
      YL = "plotsGuideDone";
    class VL {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(bb) {
        this.plot = bb, zb.i.YF(LL, bb, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(bb) {
        this.guide = bb, zb.i.YF(QL, bb, !0)
      }
      receiveGuideDone() {
        zb.i.YF(YL, void 0, !0)
      }
    }
    var HL = Qb(1551),
      SL = Qb(42197),
      rL = Qb(40411),
      fL = Qb(1845);

    function mL(bb) {
      let {
        onSkip: Lb,
        className: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Ab.F)();
      return (0, Eb.jsx)("button", {
        type: "button",
        className: wb()("PlotsGuideSkipButton", Qb),
        ...(0, fL.f)(Lb, "pointerup"),
        children: Yb("tutorial:skip")
      })
    }

    function AL(bb) {
      let {
        target: Lb,
        placement: Qb,
        spotlight: Yb = null,
        children: Vb
      } = bb;
      const {
        t: Sb
      } = (0, Ab.F)(), rb = (0, Hb.useRef)(Lb);
      return rb.current = Lb, (0, HL.o)("popup", rb, null === Yb ? null : Yb.onSkip, null !== Yb, null, "controller:menusSkipTutorial"), (0, Eb.jsxs)(rL.e, {
        target: Lb,
        placement: Qb,
        className: wb()("PlotsGuideBubble", {
          Passive: null === Yb
        }),
        spotlight: null !== Yb,
        spotlightMargin: 30,
        children: [(0, Eb.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Eb.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: SL,
            alt: "",
            draggable: !1
          }), (0, Eb.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Sb("plotsGame:maverickName")
          }), null !== Yb && (0, Eb.jsx)(mL, {
            onSkip: Yb.onSkip
          })]
        }), (0, Eb.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Vb
        })]
      })
    }

    function FL(bb) {
      let {
        className: Lb,
        icon: Qb,
        title: Yb,
        children: Vb
      } = bb;
      return (0, Eb.jsxs)("div", {
        className: wb()("PlotsCard", Lb),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Eb.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Eb.jsx)(kb.b, {
            name: Qb
          })
        }), (0, Eb.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Eb.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Yb
          }), Vb]
        })]
      })
    }

    function wL(bb) {
      let {
        progress: Lb,
        goal: Qb
      } = bb;
      const Yb = Math.min(Lb, Qb);
      return (0, Eb.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Eb.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Qb,
          "aria-valuenow": Yb,
          children: (0, Eb.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Yb/Qb})`
            }
          })
        }), (0, Eb.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Yb, "/", Qb]
        })]
      })
    }

    function XL(bb) {
      let {
        progress: Lb,
        guide: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Ab.F)(), {
        isTouchScreen: Vb
      } = (0, rb.m)(["isTouchScreen"]), Hb = Lb.filled < 5;
      return (0, Eb.jsxs)(Eb.Fragment, {
        children: [(Hb || Lb.total - Lb.filled <= 5) && (0, Eb.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Eb.jsx)("div", {
            ref: Qb.bindHand,
            className: "PlotsGuideHand",
            children: (0, Eb.jsx)(kb.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Eb.jsx)(Tb.e, {
          placement: "bottom",
          children: (0, Eb.jsxs)(FL, {
            icon: "hammer",
            title: Yb(eb(Lb.id).displayName.translationKey),
            children: [Hb && (0, Eb.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Vb ? Yb("plotsGame:guideBuildTouch") : GL(Yb)
            }), (0, Eb.jsx)(wL, {
              progress: Lb.filled,
              goal: Lb.total
            })]
          })
        })]
      })
    }

    function GL(bb) {
      const Lb = mb.p["alt-fire"][0];
      return "Mouse3" === Lb ? bb("plotsGame:guideBuildRightClick") : bb("plotsGame:guideBuildKeys", {
        key: (0, mb.j)(Lb)
      })
    }

    function TL() {
      return (0, Eb.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Eb.jsx)(kb.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var kL = Qb(1577),
      iL = Qb(4639),
      aL = Qb(42085),
      lL = Qb(41991),
      NL = Qb(41768),
      sL = Qb(40458),
      xL = Qb(11526),
      zL = Qb(11542),
      PL = Qb(445),
      gL = Qb(41402);
    const JL = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      eL = [...sL.c.blockRemoveActionRoots, ...NL.c, ...xL.j, "Board", "Code Block", "Custom Lobby Block"],
      KL = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let pL = null;

    function ML() {
      return pL ??= function() {
        const bb = oL(),
          Lb = Math.max(...bb.map((bb => hb.f[bb].id))) + 1,
          Qb = new Int32Array(Lb),
          Yb = new Int32Array(Lb),
          Vb = new Uint8Array(Lb).fill(1),
          Hb = new Uint8Array(Lb),
          Sb = new Uint8Array(Lb),
          rb = new Array(Lb).fill("Air"),
          fb = new Map,
          mb = bb => {
            let Lb = fb.get(bb);
            return void 0 === Lb && (Lb = fb.size + 1, fb.set(bb, Lb)), Lb
          },
          Ab = new Set(eL);
        for (const wb of bb) {
          var Fb;
          const {
            id: bb,
            meta: Lb,
            altActionable: fb,
            canBePlacedOver: Xb
          } = hb.f[wb];
          Qb[bb] = mb(jL(wb));
          const Gb = Lb.stairsCorner;
          if (null === Gb) Yb[bb] = Qb[bb];
          else {
            const Qb = Gb.endsWith("Right");
            Yb[bb] = mb(`${Lb.rootName}|rot${Qb?Lb.rot%4+1:Lb.rot}|${Lb.halfblockPlacement}|${Gb.replace("Right","Left")}`)
          }
          Vb[bb] = Xb ? 1 : 0, Hb[bb] = fb || null !== Lb.open || wb in gL.e || Ab.has(Lb.rootName) || void 0 !== (0, NL.g)(Lb.rootName) ? 1 : 0;
          const {
            rootName: Tb
          } = Lb;
          Sb[bb] = null !== Lb.open || NL.c.includes(Tb) || Tb.includes("Bookshelf") || Tb.includes("Mailbox") ? 1 : 0, rb[bb] = null !== (Fb = (0, lL.g)(bb)) && void 0 !== Fb ? Fb : Tb
        }
        return {
          kinds: Qb,
          shapes: Yb,
          empty: Vb,
          inUse: Hb,
          ownAltActionMessage: Sb,
          placingItems: rb
        }
      }(), pL
    }

    function oL() {
      return Object.keys(hb.f).filter((bb => hb.f[bb].name === bb))
    }

    function jL(bb) {
      var Lb;
      const Qb = hb.f[bb],
        {
          rootName: Yb,
          rot: Vb
        } = Qb.meta,
        [, ...Hb] = (null !== (Lb = Qb.rootMetaDesc) && void 0 !== Lb ? Lb : bb).split("|"),
        Sb = Hb.filter((bb => !("meta" === bb || KL.test(bb) || (0, zL.y)(Qb) && /^[nesw]+$/.test(bb) || "single" === bb && !0 === hb.f[Yb].connectedTexture || xL.j.includes(Yb) && /^[lrud]+$/.test(bb) || PL.D.includes(Yb) && /^(left|right)$/.test(bb))));
      return [Yb, ...Sb].map((bb => "fenceGate" === Qb.model && bb === `rot${Vb}` ? "rot" + ((Vb - 1) % 2 + 1) : bb)).join("|")
    }

    function IL(bb, Lb) {
      const {
        kinds: Qb,
        shapes: Yb
      } = ML();
      return Qb[bb] === Qb[Lb] || Yb[bb] === Yb[Lb]
    }

    function EL(bb) {
      return 1 === ML().empty[bb]
    }

    function OL(bb) {
      return ML().placingItems[bb]
    }

    function BL(bb) {
      return JL.get(hb.f[bb].meta.rootName)
    }
    var hL = Qb(43349),
      tL = Qb(901);
    class CL {
      constructor(bb) {
        this.api = bb, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(bb) {
        const Lb = tL.f.aF;
        this.chunks = [];
        for (let Qb = 0; Qb < bb.length; Qb += 3) {
          const Yb = Math.floor(bb[Qb] / Lb),
            Vb = Math.floor(bb[Qb + 1] / Lb),
            Hb = Math.floor(bb[Qb + 2] / Lb);
          this.watches(Yb, Vb, Hb) || this.chunks.push(Yb, Vb, Hb)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const bb = performance.now();
        if (bb - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = bb;
        let Lb = !1;
        for (let Qb = 0; Qb < this.chunks.length; Qb += 3) {
          const bb = this.api.getChunkVersion(this.chunks[Qb], this.chunks[Qb + 1], this.chunks[Qb + 2]);
          this.versions[Qb / 3] !== bb && (this.versions[Qb / 3] = bb, Lb = !0)
        }
        return Lb
      }
      watches(bb, Lb, Qb) {
        for (let Yb = 0; Yb < this.chunks.length; Yb += 3)
          if (this.chunks[Yb] === bb && this.chunks[Yb + 1] === Lb && this.chunks[Yb + 2] === Qb) return !0;
        return !1
      }
    }
    var qL = Qb(43341);

    function uL(bb, Lb, Qb, Yb, Vb) {
      if (!bb.isBlockInLoadedChunk(Lb, Yb - 6, Qb) || !bb.isBlockInLoadedChunk(Lb, Yb + 6 + Vb, Qb) || !bb.canModifyBlockAt(Lb, Yb, Qb)) return NaN;
      let Hb = Yb - 1;
      if (0 !== bb.getBlockId(Lb, Hb, Qb)) {
        for (; Hb < Yb + 6 && 0 !== bb.getBlockId(Lb, Hb + 1, Qb);) Hb++;
        return Hb
      }
      for (; Hb > Yb - 6;)
        if (Hb--, 0 !== bb.getBlockId(Lb, Hb, Qb)) return Hb;
      return NaN
    }

    function cL(bb, Lb, Qb, Yb, Vb) {
      let Hb = 0;
      for (let Sb = Yb + 1; Sb <= Yb + Vb; Sb++) 0 !== bb.getBlockId(Lb, Sb, Qb) && Hb++;
      return Hb
    }

    function yL(bb) {
      const Lb = new Map;
      for (const Sb of bb) {
        var Qb;
        if (Number.isNaN(Sb)) return null;
        Lb.set(Sb, (null !== (Qb = Lb.get(Sb)) && void 0 !== Qb ? Qb : 0) + 1)
      }
      let Yb = NaN,
        Vb = 0;
      for (const [Sb, rb] of Lb)(rb > Vb || rb === Vb && Sb < Yb) && (Yb = Sb, Vb = rb);
      let Hb = 0;
      for (const Sb of bb) Hb += Math.abs(Sb - Yb);
      return Hb
    }

    function WL(bb, Lb, Qb, Yb) {
      const {
        eye: Vb,
        forward: Hb,
        tanHalfFovX: Sb,
        tanHalfFovY: rb
      } = bb, [fb, mb] = function(bb) {
        let [Lb, Qb, Yb] = bb;
        const Vb = Math.hypot(Lb, Yb),
          [Hb, Sb] = [Yb / Vb, -Lb / Vb];
        return [
          [Hb, 0, Sb],
          [Qb * Sb, Yb * Hb - Lb * Sb, -Qb * Hb]
        ]
      }(Hb), [Ab, Fb] = [Lb * Sb, Qb * rb], wb = Hb[0] + Ab * fb[0] + Fb * mb[0], Xb = Hb[1] + Fb * mb[1], Gb = Hb[2] + Ab * fb[2] + Fb * mb[2], Tb = (Yb - Vb[1]) / Xb;
      return Tb > 0 && Tb < 1 / 0 ? [Vb[0] + Tb * wb, Vb[2] + Tb * Gb] : null
    }
    const DL = "plotsBlueprintPlacementChanged",
      UL = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class ZL {
      constructor(bb, Lb) {
        this.api = bb, this.localPlayerId = Lb, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = bb => {
          var Lb, Qb, Yb, Hb;
          const Sb = null !== (Lb = null === (Qb = this.placing) || void 0 === Qb ? void 0 : Qb.rotation) && void 0 !== Lb ? Lb : 0,
            {
              size: rb
            } = nb(bb, Sb),
            fb = this.api.KJ(this.localPlayerId),
            [mb, Ab] = null !== (Yb = null !== (Hb = function(bb, Lb, Qb, Yb) {
              const [Vb, Hb, Sb] = Lb, [rb, fb, mb] = [Math.floor(Qb[0]), Math.floor(Qb[1]), Math.floor(Qb[2])], Ab = 6 + Math.max(Vb, Sb) / 2, [Fb, wb] = [Math.ceil(Ab + Vb / 2), Math.ceil(Ab + Sb / 2)], [Xb, Gb] = [rb - Fb, mb - wb], [Tb, kb] = [2 * Fb + 1, 2 * wb + 1], ib = new Float64Array(Tb * kb), ab = new Uint16Array(Tb * kb);
              for (let zb = 0; zb < Tb; zb++)
                for (let Lb = 0; Lb < kb; Lb++) {
                  const Qb = uL(bb, Xb + zb, Gb + Lb, fb, Hb);
                  ib[zb * kb + Lb] = Qb, Number.isNaN(Qb) || (ab[zb * kb + Lb] = cL(bb, Xb + zb, Gb + Lb, Qb, Hb))
                }
              const lb = Math.hypot(Yb[0], Yb[2]),
                Nb = [];
              let sb = null,
                xb = 1 / 0;
              for (let zb = 0; zb + Vb <= Tb; zb++)
                for (let bb = 0; bb + Sb <= kb; bb++) {
                  const [Lb, Hb] = [Xb + zb, Gb + bb], [fb, Fb] = [Lb + Vb / 2 - Qb[0], Hb + Sb / 2 - Qb[2]], wb = Math.hypot(fb, Fb);
                  if (wb > Ab || rb >= Lb - 2 && rb < Lb + Vb + 2 && mb >= Hb - 2 && mb < Hb + Sb + 2) continue;
                  Nb.length = 0;
                  let Tb = 0;
                  for (let Qb = 0; Qb < Vb; Qb++)
                    for (let Lb = 0; Lb < Sb; Lb++) Nb.push(ib[(zb + Qb) * kb + bb + Lb]), Tb += ab[(zb + Qb) * kb + bb + Lb];
                  const Pb = yL(Nb);
                  if (null === Pb) continue;
                  const gb = wb + 3 * (Pb + Tb) + (1 - (0 === lb ? 1 : (fb * Yb[0] + Fb * Yb[2]) / (wb * lb))) / 2 * 6;
                  gb < xb && (xb = gb, sb = [Lb, Hb])
                }
              return sb
            }(this.api, rb, fb, this.camera.forward)) && void 0 !== Hb ? Hb : this.cornerOnTarget(rb)) && void 0 !== Yb ? Yb : [Math.floor(fb[0]) + 2, Math.floor(fb[2])];
          this.placing = {
            id: bb,
            rotation: Sb,
            corner: [mb, this.playerLevel(), Ab],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Vb, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: bb,
            rotation: Lb,
            corner: Qb
          } = this.placing, Vb = Yb[(Yb.indexOf(Lb) + 1) % Yb.length], [Hb, , Sb] = nb(bb, Lb).size, [rb, , fb] = nb(bb, Vb).size;
          this.moveTo(Qb[0] + Math.floor(Hb / 2) - Math.floor(rb / 2), Qb[2] + Math.floor(Sb / 2) - Math.floor(fb / 2), Vb)
        }, this.hoverAt = (bb, Lb) => {
          this.placing.hover = [bb, Lb], this.moveCentreTo(this.camera, bb, Lb)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (bb, Lb) => {
          const Qb = this.placing,
            {
              eye: Yb,
              forward: Vb,
              tanHalfFovX: Hb,
              tanHalfFovY: Sb
            } = this.camera,
            rb = {
              eye: [Yb[0], Yb[1], Yb[2]],
              forward: [Vb[0], Vb[1], Vb[2]],
              tanHalfFovX: Hb,
              tanHalfFovY: Sb
            },
            fb = Qb.corner[1],
            mb = WL(rb, bb, Lb, fb);
          Qb.hover = null, Qb.drag = mb && {
            view: rb,
            ground: mb,
            corner: [Qb.corner[0], Qb.corner[2]],
            level: fb
          }
        }, this.dragTo = (bb, Lb) => {
          const Qb = this.placing.drag,
            Yb = Qb && WL(Qb.view, bb, Lb, Qb.level);
          null !== Qb && null !== Yb && this.moveTo(Qb.corner[0] + Math.round(Yb[0] - Qb.ground[0]), Qb.corner[1] + Math.round(Yb[1] - Qb.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const bb = this.view;
          bb.waiting || (bb.blocked ? this.YF({
            ...bb,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const bb = this.placing,
            {
              id: Lb,
              rotation: Qb,
              corner: Yb
            } = bb;
          this.api.sendMessageToServer(Vb, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Lb,
            plotsCornerX: Yb[0],
            plotsCornerY: Yb[1],
            plotsCornerZ: Yb[2],
            plotsRotation: Qb
          }), bb.sent = {
            atMs: performance.now(),
            corner: [...Yb],
            rotation: Qb,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Vb, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new CL(bb), this.meshes = new qL.o(bb)
      }
      getView() {
        return this.view
      }
      pF() {
        const bb = this.placing;
        null !== bb && (null !== bb.sent && !bb.sent.timedOut && performance.now() - bb.sent.atMs > aL.d ? (bb.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(bb) || this.chunkWatch.changed() || this.view.settled !== nL(bb, this.view.blocked)) && this.update())
      }
      afterRender(bb) {
        ! function(bb, Lb) {
          for (let Qb = 0; Qb < 3; Qb++) Lb.eye[Qb] = bb.cameraPosition[Qb], Lb.forward[Qb] = bb.cameraDirection[Qb];
          Lb.tanHalfFovX = bb.tanHalfFovX, Lb.tanHalfFovY = bb.tanHalfFovY
        }(bb, this.camera);
        const Lb = this.placing;
        null !== Lb && null !== Lb.hover && this.moveCentreTo(this.camera, Lb.hover[0], Lb.hover[1])
      }
      JF(bb) {
        const Lb = this.placing;
        if (null === Lb || null === Lb.sent || "active" !== bb[0]) return;
        const {
          sent: Qb
        } = Lb, [, Yb, Vb, Hb, Sb, rb, fb] = bb;
        Vb && Yb === Lb.id && fb === Qb.rotation && Hb === Qb.corner[0] && Sb === Qb.corner[1] && rb === Qb.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(bb) {
        let [Lb, , Qb] = bb;
        const Yb = this.api.getTargetedBlock();
        if (null === Yb) return null;
        const [Vb, , Hb] = Yb.position;
        return [Vb - Math.floor(Lb / 2), Hb - Math.floor(Qb / 2)]
      }
      playerLevel() {
        var bb;
        const [Lb, Qb, Yb] = this.api.KJ(this.localPlayerId);
        if (null !== (bb = this.api.getLocalPlayerMovement()) && void 0 !== bb && bb.onGround) return Math.ceil(Qb - .01);
        const [Vb, Hb, Sb] = [Math.floor(Lb), Math.floor(Qb), Math.floor(Yb)];
        for (let rb = Hb; rb >= Hb - 2; rb--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Vb, rb, Sb))) return rb + 1;
        return Hb
      }
      followPlayerLevel(bb) {
        if (vL(bb)) return !1;
        const Lb = this.playerLevel();
        return Lb !== bb.corner[1] && (bb.corner[1] = Lb, !0)
      }
      moveCentreTo(bb, Lb, Qb) {
        const Yb = this.placing,
          Vb = WL(bb, Lb, Qb, Yb.corner[1]);
        if (null !== Vb) {
          const [bb, , Lb] = nb(Yb.id, Yb.rotation).size;
          this.moveTo(Math.round(Vb[0] - bb / 2), Math.round(Vb[1] - Lb / 2))
        }
      }
      moveTo(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Yb = this.placing;
        if (vL(Yb)) return;
        const [Vb, Hb, Sb] = Yb.corner;
        if (this.centreOnPlot(Vb, Sb) && !this.centreOnPlot(bb, Lb, Qb))
          if (this.centreOnPlot(bb, Sb, Qb)) Lb = Sb;
          else {
            if (!this.centreOnPlot(Vb, Lb, Qb)) return;
            bb = Vb
          } bb === Vb && Lb === Sb && Qb === Yb.rotation || (Yb.rotation = Qb, Yb.corner = [bb, Hb, Lb], Yb.moved = !0, Yb.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(bb, Lb) {
        let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Yb,
          corner: Vb
        } = this.placing, [Hb, , Sb] = nb(Yb, Qb).size;
        return this.api.canModifyBlockAt(bb + Math.floor(Hb / 2), Vb[1], Lb + Math.floor(Sb / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.YF(null)
      }
      update() {
        const {
          id: bb,
          rotation: Lb,
          corner: Qb,
          refusals: Yb
        } = this.placing, Vb = new qL.m, Hb = [];
        let Sb = !1,
          rb = 0;
        for (const {
            offset: Fb,
            block: wb
          }
          of nb(bb, Lb).cells) {
          const [bb, Lb, Yb] = [Qb[0] + Fb[0], Qb[1] + Fb[1], Qb[2] + Fb[2]];
          Hb.push(bb, Lb, Yb);
          const fb = !this.api.canModifyBlockAt(bb, Lb, Yb),
            mb = this.api.getBlockId(bb, Lb, Yb),
            Ab = !EL(mb) && !IL(this.api.blockNameToBlockId(wb), mb);
          Sb ||= fb, rb += Ab ? 1 : 0, fb || Ab ? Vb.add(bb, Lb, Yb, qL.h, qL.d) : Vb.add(bb, Lb, Yb, BL(wb), UL, (0, hL.i)(wb))
        }
        this.chunkWatch.watch(Hb), this.meshes.show(Vb.toArray());
        const fb = this.view,
          mb = vL(this.placing),
          Ab = nL(this.placing, Sb);
        (null === fb || void 0 === fb ? void 0 : fb.id) === bb && fb.blocked === Sb && fb.toClear === rb && fb.waiting === mb && fb.refusals === Yb && fb.settled === Ab || this.YF({
          id: bb,
          blocked: Sb,
          toClear: rb,
          waiting: mb,
          refusals: Yb,
          settled: Ab
        })
      }
      YF(bb) {
        this.view = bb, zb.i.YF(DL, bb, !0)
      }
    }

    function nL(bb, Lb) {
      let {
        moved: Qb,
        stillSinceMs: Yb
      } = bb;
      return !Lb && performance.now() - Yb >= (Qb ? 1500 : 6e3)
    }

    function vL(bb) {
      let {
        sent: Lb
      } = bb;
      return null !== Lb && !Lb.timedOut
    }
    var RL = Qb(6116);
    class dL {
      constructor(bb) {
        this.placement = bb, this.press = null
      }
      down(bb) {
        if (null !== this.press) return !1;
        const {
          id: Lb,
          mouse: Qb,
          x: Yb,
          y: Vb,
          atMs: Hb
        } = bb;
        return this.press = {
          id: Lb,
          mouse: Qb,
          x: Yb,
          y: Vb,
          atMs: Hb,
          moved: !1
        }, Qb || this.placement.beginDrag(bb.ndcX, bb.ndcY), !0
      }
      move(bb) {
        const Lb = this.press;
        null !== Lb && Lb.id === bb.id && (Lb.moved ||= Math.hypot(bb.x - Lb.x, bb.y - Lb.y) > 8), bb.mouse ? this.placement.hoverAt(bb.ndcX, bb.ndcY) : (null === Lb || void 0 === Lb ? void 0 : Lb.id) === bb.id && this.placement.dragTo(bb.ndcX, bb.ndcY)
      }
      up(bb) {
        const Lb = this.press;
        (null === Lb || void 0 === Lb ? void 0 : Lb.id) === bb.id && (this.move(bb), this.end(), !Lb.moved && (Lb.mouse || bb.atMs - Lb.atMs <= 250) && this.placement.tap())
      }
      cancel(bb) {
        var Lb;
        (null === (Lb = this.press) || void 0 === Lb ? void 0 : Lb.id) === bb && this.end()
      }
      leave(bb) {
        let {
          id: Lb,
          mouse: Qb
        } = bb;
        Qb && this.placement.endHover(), this.cancel(Lb)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const bQ = "PlotsPlacementLayer";

    function LQ(bb) {
      let {
        placement: Lb
      } = bb;
      return null === (0, fb.h)(DL, Lb.getView()) ? null : (0, Eb.jsx)(QQ, {
        placement: Lb
      })
    }

    function QQ(bb) {
      let {
        placement: Lb
      } = bb;
      (0, RL.c)(!0, !0, bQ);
      const Qb = (0, Hb.useMemo)((() => new dL(Lb)), [Lb]);
      return (0, Eb.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: bb => {
          "mouse" === bb.pointerType && 0 !== bb.button || !Qb.down(YQ(bb)) || bb.currentTarget.setPointerCapture(bb.pointerId)
        },
        onPointerMove: bb => {
          Qb.move(YQ(bb))
        },
        onPointerUp: bb => {
          Qb.up(YQ(bb))
        },
        onPointerCancel: bb => {
          Qb.cancel(bb.pointerId)
        },
        onLostPointerCapture: bb => {
          Qb.cancel(bb.pointerId)
        },
        onPointerLeave: bb => {
          Qb.leave(YQ(bb))
        },
        "aria-hidden": !0
      })
    }

    function YQ(bb) {
      const {
        left: Lb,
        top: Qb,
        width: Yb,
        height: Vb
      } = bb.currentTarget.getBoundingClientRect();
      return {
        id: bb.pointerId,
        mouse: "mouse" === bb.pointerType,
        x: bb.clientX,
        y: bb.clientY,
        ndcX: (bb.clientX - Lb) / Yb * 2 - 1,
        ndcY: 1 - (bb.clientY - Qb) / Vb * 2,
        atMs: bb.timeStamp
      }
    }

    function VQ() {
      return (0, kL.v)().some((bb => bb !== kL.e && bb !== bQ))
    }
    const HQ = 2500;

    function SQ(bb) {
      let {
        hud: Lb,
        guide: Qb,
        tracker: Yb,
        placement: Vb,
        children: Sb
      } = bb;
      const {
        t: Fb
      } = (0, Ab.F)(), {
        isTouchScreen: wb
      } = (0, rb.m)(["isTouchScreen"]), Xb = (0, fb.h)(QL, Lb.getGuide()), Gb = (0, fb.h)(LL, Lb.getPlot()), Tb = (0, fb.h)(vb, Yb.get()), kb = function(bb) {
        const {
          openInGameMenuName: Lb,
          openEverythingMenuName: Qb,
          loadingOverlayVisible: Yb
        } = (0, rb.m)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Vb = (0, iL.e)(), [Sb, mb] = (0, Hb.useState)(VQ);
        (0, Hb.useEffect)((() => {
          const bb = () => {
            mb(VQ())
          };
          bb();
          const Lb = (0, kL.r)(bb),
            Qb = (0, kL.n)(bb);
          return () => {
            Lb(), Qb()
          }
        }), []);
        const Ab = (0, fb.h)(DL, bb.getView()),
          Fb = "clientGame" === Lb;
        return {
          hudHidden: Vb || Yb,
          journalOpen: Fb,
          covered: Sb || null !== Qb || null !== Lb && !Fb,
          placing: null === Ab ? null : Ab.settled ? "placeBuild" : "placeSpot"
        }
      }(Vb), ib = function(bb, Lb, Qb) {
        return "none" === bb[0] || Qb.hudHidden || Qb.journalOpen || Qb.covered ? null : null !== Qb.placing ? Qb.placing : null !== Lb ? "build" : "choose" === bb[1] ? "openJournal" : null
      }(Xb, null === Tb ? null : Tb.id, kb), ab = function() {
        const [bb, Lb] = (0, Hb.useState)(null), [Qb, Yb] = (0, Hb.useState)(!1);
        return (0, fb.d)(YL, (() => {
          Lb(performance.now())
        })), (0, Hb.useEffect)((() => {
          if (null === bb) return;
          const Lb = window.setTimeout((() => {
              Yb(!0)
            }), HQ),
            Qb = window.setTimeout((() => {
              Yb(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Lb), window.clearTimeout(Qb)
          }
        }), [bb]), Qb
      }() && !kb.hudHidden && !kb.covered && !kb.journalOpen && null === kb.placing, [lb, Nb] = (0, Hb.useState)(!1);
      (0, Hb.useEffect)((() => {
        kb.journalOpen && Nb(!0)
      }), [kb.journalOpen]);
      const [sb, zb] = (0, Hb.useState)(null), [Pb, gb] = (0, Hb.useState)(null), [Jb, eb] = (0, Hb.useState)(null), Kb = (0, Hb.useMemo)((() => ({
        hint: ib,
        journalRef: zb,
        placementCardRef: gb,
        buildRef: eb
      })), [ib]), pb = "plot" === Gb[0] && "own" === Gb[5], Mb = wb && !lb && pb ? {
        onSkip: Qb.skip
      } : null;
      return (0, Eb.jsxs)(xb.Provider, {
        value: Kb,
        children: [Sb, "openJournal" === ib && null !== sb && (0, Eb.jsx)(AL, {
          target: sb,
          placement: "left",
          spotlight: Mb,
          children: wb ? Fb("plotsGame:guideOpenJournal") : Fb("plotsGame:guideOpenJournalKeys", {
            key: (0, mb.j)(Ob)
          })
        }), "placeSpot" === ib && null !== Pb && (0, Eb.jsxs)(Eb.Fragment, {
          children: [wb && (0, Eb.jsx)(TL, {}), (0, Eb.jsx)(AL, {
            target: Pb,
            placement: "top",
            children: Fb(wb ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === ib && null !== Jb && null !== Pb && (0, Eb.jsx)(AL, {
          target: wb ? Jb : Pb,
          placement: "top",
          children: Fb(wb ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === ib && null !== Tb && (0, Eb.jsx)(XL, {
          progress: Tb,
          guide: Qb
        }), ab && null !== sb && (0, Eb.jsx)(AL, {
          target: sb,
          placement: "left",
          children: Fb("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var rQ = Qb(42103),
      fQ = Qb(42105);
    class mQ {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.nextCell = Qb, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = bb => {
          this.hand = bb
        }
      }
      afterRender(bb) {
        const Lb = this.hand;
        if (null === Lb) return;
        const Qb = this.nextCell.get();
        if (null === Qb) return void(0, rQ.h)(Lb, !0);
        const Yb = (0, fQ.b)(Lb, bb, this.api.getPositionView(this.localPlayerId), Qb, 1, 40);
        null !== Yb && (0, rQ.d)(Lb, Math.round(100 * Yb.x) / 100, Math.round(100 * Yb.y) / 100)
      }
    }
    var AQ = Qb(1811),
      FQ = Qb(6106),
      wQ = Qb(1241);
    const XQ = {
        farm_hut: Qb.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Qb.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Qb.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Qb.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Qb.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Qb.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Qb.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Qb.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Qb.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Qb.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Qb.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Qb.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      GQ = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      TQ = ["market_stand", "rusticHome_tent", "farm_hut"].map((bb => ({
        id: bb,
        blocks: nb(bb, 0).cells.length
      }))).sort(((bb, Lb) => bb.blocks - Lb.blocks)).map(((bb, Lb) => ({
        ...bb,
        effortKey: GQ[Lb]
      })));

    function kQ(bb) {
      let {
        onBuild: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Ab.F)();
      return (0, Eb.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Eb.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Eb.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Qb("plotsGame:guidePickTitle")
          }), (0, Eb.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Eb.jsx)("img", {
              src: SL,
              alt: "",
              draggable: !1
            }), Qb("plotsGame:guidePickNote")]
          }), (0, Eb.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: TQ.map((bb => {
              let {
                id: Yb,
                blocks: Vb,
                effortKey: Hb
              } = bb;
              return (0, Eb.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Eb.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Lb(Yb)
                  },
                  children: (0, Eb.jsx)("img", {
                    src: XQ[Yb],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Eb.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Eb.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Eb.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Qb(eb(Yb).displayName.translationKey)
                    }), (0, Eb.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Qb(Hb)
                    }), (0, Eb.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Qb("plotsGame:journalBlocks", {
                        blocks: String(Vb)
                      })
                    })]
                  }), (0, Eb.jsx)(AQ.m, {
                    onClick: () => {
                      Lb(Yb)
                    },
                    children: Qb("plotsGame:placementBuild")
                  })]
                })]
              }, Yb)
            }))
          })]
        })
      })
    }

    function iQ(bb) {
      let {
        direction: Lb,
        disabled: Qb,
        onTurn: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Ab.F)();
      return (0, Eb.jsx)("div", {
        className: wb()("PlotsJournalArrow", Lb),
        children: (0, Eb.jsx)(AQ.e, {
          disabled: Qb,
          ariaLabel: Vb("Forward" === Lb ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Yb(Lb)
          },
          children: (0, Eb.jsx)(kb.b, {
            name: "angle-up"
          })
        })
      })
    }
    var aQ = Qb(11132);
    const lQ = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function NQ(bb) {
      let {
        page: Lb,
        building: Qb,
        onBuild: Yb,
        onPutAway: Vb
      } = bb;
      const {
        t: Hb
      } = (0, Ab.F)(), {
        displayName: Sb,
        tier: rb
      } = eb(Lb.id), fb = nb(Lb.id, 0).cells.length, mb = "locked" === Lb.state, Fb = Qb ? AQ.e : AQ.m;
      return (0, Eb.jsxs)("article", {
        className: wb()("PlotsJournalPage", {
          Locked: mb
        }),
        children: [(0, Eb.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Hb(Sb.translationKey)
        }), (0, Eb.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Hb(lQ[rb]), " \xb7 ", Hb("plotsGame:journalBlocks", {
            blocks: String(fb)
          })]
        }), (0, Eb.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Jb.map((bb => (0, Eb.jsx)("img", {
            className: wb()({
              Shown: bb === Lb.id
            }),
            src: XQ[bb],
            alt: "",
            draggable: !1
          }, bb))), "completed" === Lb.state && (0, Eb.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Hb("plotsGame:journalBuilt")
          }), mb && (0, Eb.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Eb.jsx)(kb.b, {
              name: "lock"
            })
          })]
        }), null !== Lb.note && (0, Eb.jsx)("p", {
          className: "PlotsJournalNote",
          children: Hb(Lb.note)
        }), (0, Eb.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Lb.state && (0, Eb.jsx)("p", {
            className: "PlotsJournalHint",
            children: Hb("plotsGame:journalLocked", {
              name: Hb(eb(Lb.unlockedBy).displayName.translationKey)
            })
          }), Lb.active && (0, Eb.jsxs)(Eb.Fragment, {
            children: [(0, Eb.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Hb("plotsGame:journalBuilding")
            }), (0, Eb.jsx)(AQ.f, {
              onClick: Vb,
              children: Hb("plotsGame:journalPutAway")
            })]
          }), !mb && !Lb.active && (0, Eb.jsx)(Fb, {
            onClick: () => {
              Yb(Lb.id)
            },
            children: Hb("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function sQ(bb) {
      let {
        className: Lb,
        page: Qb,
        hidden: Yb,
        building: Vb,
        journal: Sb
      } = bb;
      const rb = (0, Hb.useRef)(null);
      return (0, aQ.e)(rb, Yb), (0, Eb.jsxs)("div", {
        ref: rb,
        className: wb()("PlotsJournalSide", Lb),
        children: [void 0 !== Qb && (0, Eb.jsx)(NQ, {
          page: Qb,
          building: Vb,
          onBuild: Sb.build,
          onPutAway: Sb.putAway
        }), void 0 === Qb && (0, Eb.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var xQ = Qb(2364);

    function zQ(bb) {
      return Math.cos((0, xQ.i)(bb))
    }

    function PQ(bb) {
      return (0, xQ.H)(Math.acos(PL.b.clamp(bb, -1, 1)))
    }

    function gQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = Math.abs(Lb - bb),
        Sb = (0, xQ.H)(Vb / (Qb * Math.abs(Math.sin((0, xQ.i)(bb))))),
        rb = 450 * Math.min(1, Hb / Yb),
        fb = Sb > 0 ? 3 * Hb / Sb : 1 / 0;
      return Math.round(Math.max(120, Math.min(rb, fb)))
    }
    class JQ {
      constructor() {
        this.samples = []
      }
      add(bb, Lb) {
        for (this.samples.push({
            x: bb,
            at: Lb
          }); Lb - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const bb = this.samples[0],
          Lb = this.samples[this.samples.length - 1];
        return Lb.at > bb.at ? (Lb.x - bb.x) / (Lb.at - bb.at) : 0
      }
    }
    var eQ = Qb(4423);

    function KQ(bb) {
      return PQ(new DOMMatrixReadOnly(getComputedStyle(bb).transform).m11)
    }

    function pQ(bb, Lb) {
      bb.style.transform = `rotateY(${-Lb}deg)`, bb.classList.add("Turning")
    }

    function MQ(bb, Lb, Qb) {
      const [Yb, Vb] = (0, Hb.useState)(Qb), Sb = (0, Hb.useRef)(null), rb = (0, Hb.useRef)(null), fb = (0, Hb.useRef)({
        Forward: null,
        Back: null
      }), mb = Lb ? 2 : 1, Ab = Lb ? 180 : 90, Fb = Yb - Yb % mb, wb = Fb > 0, Xb = Fb + mb < bb, Gb = (0, Hb.useCallback)((() => {
        const bb = rb.current;
        return null === bb ? Fb : (rb.current = null, bb.animation.cancel(), (Lb = fb.current[bb.direction]).style.transform = "", Lb.classList.remove("Turning"), null === bb.next ? Fb : (Vb(bb.next), bb.next));
        var Lb
      }), [Fb]), Tb = (0, Hb.useCallback)(((bb, Lb, Qb, Yb) => {
        const Vb = fb.current[bb],
          Hb = KQ(Vb),
          Sb = Lb === ("Forward" === bb) ? Ab : 0;
        pQ(Vb, Sb);
        const Fb = Vb.animate([{
          transform: `rotateY(${-Hb}deg)`
        }, {
          transform: `rotateY(${-Sb}deg)`
        }], {
          duration: (0, eQ.d)() ? 0 : gQ(Hb, Sb, Vb.offsetWidth, Ab, Sb > Hb ? -Qb : Qb),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        rb.current = {
          direction: bb,
          animation: Fb,
          next: Lb ? Yb + ("Forward" === bb ? mb : -mb) : null
        }, Fb.onfinish = () => {
          var bb;
          (null === (bb = rb.current) || void 0 === bb ? void 0 : bb.animation) === Fb && Gb()
        }
      }), [mb, Ab, Gb]), kb = (0, Hb.useCallback)((Lb => {
        if (null !== Sb.current) return;
        const Qb = Gb();
        ("Forward" === Lb ? Qb + mb < bb : Qb > 0) && Tb(Lb, !0, 0, Qb)
      }), [Gb, Tb, mb, bb]);
      (0, Hb.useEffect)((() => () => {
        var bb;
        null === (bb = rb.current) || void 0 === bb || bb.animation.cancel()
      }), []), (0, Hb.useEffect)((() => {
        const bb = bb => {
          var Lb;
          bb.pointerId !== (null === (Lb = Sb.current) || void 0 === Lb ? void 0 : Lb.pointerId) || Sb.current.following || (Sb.current = null)
        };
        return window.addEventListener("pointerup", bb), () => {
          window.removeEventListener("pointerup", bb)
        }
      }), []);
      const ib = (bb, Lb, Qb) => {
          const Yb = function(bb, Lb, Qb, Yb) {
            return (bb < 0 ? Qb : Yb) ? PL.b.clampAbs(bb, Lb) : Math.sign(bb) * Lb * (1 - 1 / (.55 * Math.abs(bb) / Lb + 1))
          }(bb.base + Qb, mb * bb.width, Xb, wb);
          return "Forward" === Lb ? Math.min(Yb, 0) : Math.max(Yb, 0)
        },
        ab = (bb, Lb) => {
          const Qb = Sb.current;
          if (Sb.current = null, null === Qb.direction) return;
          Qb.speed.add(bb, Lb);
          const Yb = Qb.speed.get(),
            Vb = ib(Qb, Qb.direction, bb - Qb.x);
          Tb(Qb.direction, null !== function(bb, Lb, Qb, Yb, Vb) {
            if (Math.abs(Lb) >= .3 ? Math.sign(Lb) !== Math.sign(bb) : Math.abs(bb) < .5 * Qb) return null;
            const Hb = bb < 0 ? "Forward" : "Back";
            return ("Forward" === Hb ? Yb : Vb) ? Hb : null
          }(Vb, Yb, mb * Qb.width, Xb, wb), Yb, Fb)
        },
        lb = {
          onPointerDown: bb => {
            var Lb;
            if (!bb.isPrimary || 0 !== bb.button || null !== rb.current && null !== bb.target.closest("button")) return;
            const Qb = new JQ;
            Qb.add(bb.clientX, bb.timeStamp);
            const Yb = fb.current.Forward.offsetWidth,
              Vb = rb.current;
            rb.current = null;
            let Hb = 0;
            if (null !== Vb) {
              const Lb = fb.current[Vb.direction],
                Qb = KQ(Lb);
              Vb.animation.cancel(), pQ(Lb, Qb), Hb = function(bb, Lb, Qb, Yb) {
                return (bb < 0 ? Qb : Yb) ? bb : Math.sign(bb) * Lb * (1 / (1 - Math.min(Math.abs(bb) / Lb, .99)) - 1) / .55
              }(function(bb, Lb, Qb, Yb) {
                return Qb * (zQ(Lb) - zQ("Forward" === bb ? 0 : Yb))
              }(Vb.direction, Qb, Yb, Ab), mb * Yb, Xb, wb), bb.currentTarget.setPointerCapture(bb.pointerId)
            }
            Sb.current = {
              pointerId: bb.pointerId,
              x: bb.clientX,
              y: bb.clientY,
              base: Hb,
              width: Yb,
              following: null !== Vb,
              direction: null !== (Lb = null === Vb || void 0 === Vb ? void 0 : Vb.direction) && void 0 !== Lb ? Lb : null,
              speed: Qb
            }
          },
          onPointerMove: bb => {
            const Lb = Sb.current;
            if (null === Lb || bb.pointerId !== Lb.pointerId) return;
            if (0 === bb.buttons) return void ab(bb.clientX, bb.timeStamp);
            const Qb = bb.clientX - Lb.x;
            !Lb.following && function(bb, Lb) {
              return Math.abs(bb) > 8 && Math.abs(bb) > Math.abs(Lb)
            }(Qb, bb.clientY - Lb.y) && (Lb.following = !0, Lb.direction = Qb < 0 ? "Forward" : "Back", bb.currentTarget.setPointerCapture(bb.pointerId)), null !== Lb.direction && (Lb.speed.add(bb.clientX, bb.timeStamp), pQ(fb.current[Lb.direction], function(bb, Lb, Qb, Yb) {
              const Vb = Qb * zQ("Forward" === bb ? 0 : Yb) + Lb;
              return PL.b.clamp(PQ(Vb / Qb), 0, Yb)
            }(Lb.direction, ib(Lb, Lb.direction, Qb), Lb.width, Ab)))
          },
          onPointerUp: bb => {
            var Lb;
            bb.pointerId === (null === (Lb = Sb.current) || void 0 === Lb ? void 0 : Lb.pointerId) && ab(bb.clientX, bb.timeStamp)
          },
          onPointerCancel: bb => {
            const Lb = Sb.current;
            bb.pointerId === (null === Lb || void 0 === Lb ? void 0 : Lb.pointerId) && (Sb.current = null, null !== Lb.direction && Tb(Lb.direction, !1, 0, Fb))
          }
        };
      return {
        first: Fb,
        step: mb,
        canGoBack: wb,
        canGoForward: Xb,
        turnPage: kb,
        leaves: fb,
        pagesHandlers: lb
      }
    }

    function oQ(bb, Lb) {
      return bb > Lb && bb >= 600
    }

    function jQ(bb) {
      let {
        journal: Lb,
        hud: Qb,
        guide: Yb
      } = bb;
      const {
        t: Vb
      } = (0, Ab.F)(), rb = (0, fb.h)(jb, Lb.getPages()), mb = (0, fb.h)(QL, Qb.getGuide()), Fb = rb.find((bb => bb.active)), Xb = (Gb = mb, Tb = void 0 === Fb ? null : Fb.id, "active" === Gb[0] && null === Tb);
      var Gb, Tb;
      const kb = (0, wQ.r)(oQ),
        {
          first: ib,
          step: ab,
          canGoBack: sb,
          canGoForward: xb,
          turnPage: zb,
          leaves: Pb,
          pagesHandlers: gb
        } = MQ(rb.length, kb, (() => function(bb) {
          const Lb = bb.findIndex((bb => bb.active));
          return -1 !== Lb ? Lb : Math.max(0, bb.findIndex((bb => "open" === bb.state)))
        }(rb)));
      (0, Hb.useEffect)((() => {
        Lb.onOpened()
      }), [Lb]), (0, lb.d)((bb => !Xb && ("ArrowLeft" === bb.code || "ArrowRight" === bb.code) && !(0, Nb.isTypingInInput)()), (bb => {
        bb.stopPropagation(), zb("ArrowLeft" === bb.code ? "Back" : "Forward")
      }));
      const Jb = void 0 !== Fb,
        eb = (bb, Qb, Yb) => (0, Eb.jsx)(sQ, {
          className: bb,
          page: Qb >= 0 && Qb < rb.length ? rb[Qb] : void 0,
          hidden: Yb,
          building: Jb,
          journal: Lb
        });
      return (0, Eb.jsx)(FQ.d, {
        close: Sb.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Eb.jsxs)("section", {
          className: wb()("PlotsJournal", {
            Spread: kb
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Vb("plotsGame:journalTitle"),
          children: [(0, Eb.jsx)(AQ.j, {
            className: "PlotsJournalClose",
            onClick: Sb.o
          }), "active" === mb[0] && (0, Eb.jsx)(mL, {
            className: "PlotsJournalGuideSkip",
            onSkip: Yb.skip
          }), Xb && (0, Eb.jsx)(kQ, {
            onBuild: Lb.build
          }), !Xb && (0, Eb.jsx)(iQ, {
            direction: "Back",
            disabled: !sb,
            onTurn: zb
          }), (0, Eb.jsx)("div", {
            hidden: Xb,
            className: "PlotsJournalBookPages",
            ...gb,
            children: (0, Eb.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [kb && eb("Left", ib - 2, !0), eb("Right", ib + 2 * ab - 1, !0), (0, Eb.jsxs)("div", {
                ref: bb => {
                  Pb.current.Back = bb
                },
                className: "PlotsJournalLeaf Back",
                children: [eb("Recto", ib - 1, !0), kb && eb("Verso", ib, !1)]
              }), (0, Eb.jsxs)("div", {
                ref: bb => {
                  Pb.current.Forward = bb
                },
                className: "PlotsJournalLeaf Forward",
                children: [eb("Recto", ib + ab - 1, !1), kb && eb("Verso", ib + ab, !0)]
              })]
            })
          }), !Xb && (0, Eb.jsx)(iQ, {
            direction: "Forward",
            disabled: !xb,
            onTurn: zb
          })]
        })
      })
    }

    function IQ(bb, Lb, Qb, Yb, Vb) {
      const Hb = Math.hypot(...Lb.dir);
      if (!Number.isFinite(Hb) || 0 === Hb) return -1;
      const {
        from: Sb,
        reach: rb,
        solid: fb
      } = Lb, mb = [Lb.dir[0] / Hb, Lb.dir[1] / Hb, Lb.dir[2] / Hb], Ab = null === fb ? rb : Math.min(rb, function(bb, Lb, Qb) {
        const Yb = EQ(bb, Lb, Qb);
        if (Yb !== 1 / 0) return Yb;
        return (Qb[0] + .5 - bb[0]) * Lb[0] + (Qb[1] + .5 - bb[1]) * Lb[1] + (Qb[2] + .5 - bb[2]) * Lb[2]
      }(Sb, mb, fb) + .75);
      let Fb = -1,
        wb = 1 / 0,
        Xb = 1 / 0;
      for (let Gb = 0; Gb < bb.length; Gb += 4) {
        const Lb = [bb[Gb], bb[Gb + 1], bb[Gb + 2]],
          Hb = Vb(Gb) ? rb : Ab;
        let fb = -1,
          Tb = EQ(Sb, mb, Lb);
        if (Tb > Hb) {
          const bb = [Lb[0] + .5 - Sb[0], Lb[1] + .5 - Sb[1], Lb[2] + .5 - Sb[2]];
          if (Tb = bb[0] * mb[0] + bb[1] * mb[1] + bb[2] * mb[2], Tb <= 0 || Tb > Hb) continue;
          if (fb = Math.hypot(bb[0] - Tb * mb[0], bb[1] - Tb * mb[1], bb[2] - Tb * mb[2]), fb > .7 || !Yb(Gb)) continue
        }(fb < wb || fb === wb && Tb < Xb) && Qb(Gb) && (Fb = Gb, wb = fb, Xb = Tb)
      }
      return Fb
    }

    function EQ(bb, Lb, Qb) {
      let Yb = 0,
        Vb = 1 / 0;
      for (let Hb = 0; Hb < 3; Hb++) {
        const Sb = Qb[Hb] - bb[Hb];
        if (0 === Lb[Hb]) {
          if (Sb > 0 || Sb + 1 < 0) return 1 / 0;
          continue
        }
        const rb = Sb / Lb[Hb],
          fb = (Sb + 1) / Lb[Hb];
        Yb = Math.max(Yb, Math.min(rb, fb)), Vb = Math.min(Vb, Math.max(rb, fb))
      }
      return Yb <= Vb ? Yb : 1 / 0
    }
    var OQ = Qb(40424),
      BQ = Qb(41641),
      hQ = Qb(42140);
    const tQ = [1, 1, 1];
    class CQ {
      constructor(bb) {
        this.api = bb, this.meshes = null, this.shown = null
      }
      show(bb) {
        if (!(0, OQ.g)(bb, this.shown))
          if (this.shown = null === bb ? null : [bb[0], bb[1], bb[2]], null !== this.meshes)
            for (const Lb of this.meshes) this.api.setGameMesh(Lb, null === bb ? {
              visible: !1
            } : {
              anchor: bb,
              visible: !0
            });
          else if (null !== bb) {
          const Lb = [BQ.i, BQ.i, BQ.i, 0, 0, 0];
          this.meshes = [this.build([Lb], BQ.j, bb), this.build((0, BQ.e)(), BQ.n, bb)]
        }
      }
      dispose() {
        for (const Lb of null !== (bb = this.meshes) && void 0 !== bb ? bb : []) {
          var bb;
          this.api.disposeGameMesh(Lb)
        }
        this.meshes = null, this.shown = null
      }
      build(bb, Lb, Qb) {
        return (0, hQ.p)(this.api, bb, {
          rgb: tQ,
          alpha: Lb,
          onTop: !0
        }, Qb)
      }
    }

    function qQ(bb, Lb) {
      const Qb = tL.f.wi / 2;
      return bb[0] < Lb[0] + Qb && bb[0] + 1 > Lb[0] - Qb && bb[1] < Lb[1] + tL.f.Xi && bb[1] + 1 > Lb[1] && bb[2] < Lb[2] + Qb && bb[2] + 1 > Lb[2] - Qb
    }

    function uQ(bb, Lb) {
      return bb.getClientOption(Lb, "blockReach") + 1
    }
    class cQ {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.foreseen = Qb, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(bb) {
        this.cells = bb
      }
      playerMoved() {
        return yQ(this.api.getPositionView(this.localPlayerId)).some(((bb, Lb) => bb !== this.playerCells[Lb]))
      }
      wX(bb) {
        const Lb = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...yQ(Lb)), this.next = this.pickFrom(null === bb ? [Lb[0], Lb[1] + 1, Lb[2]] : (0, OQ.c)(bb), (() => !1)), this.next
      }
      pickFrom(bb, Lb) {
        const Qb = this.api.getPositionView(this.localPlayerId),
          Yb = [Qb[0], Qb[1] + tL.f.Xi * tL.f.playerEyeToHeightRatio, Qb[2]],
          Vb = uQ(this.api, this.localPlayerId),
          {
            cells: Hb
          } = this,
          Sb = bb => [Hb[bb], Hb[bb + 1], Hb[bb + 2]],
          rb = function(bb, Lb, Qb, Yb, Vb, Hb) {
            let Sb = -1,
              rb = -1,
              fb = 1 / 0;
            for (let mb = 0; mb < bb.length; mb += Lb) {
              const Lb = (Hb(mb) ? 2 : 0) + (Yb(mb) ? 1 : 0);
              if (Lb < rb || Vb(mb)) continue;
              const Ab = (bb[mb] + .5 - Qb[0]) ** 2 + (bb[mb + 1] + .5 - Qb[1]) ** 2 + (bb[mb + 2] + .5 - Qb[2]) ** 2;
              (Lb > rb || Ab < fb) && (Sb = mb, rb = Lb, fb = Ab)
            }
            return Sb
          }(Hb, 4, bb, (bb => 1 === Hb[bb + 3]), (bb => {
            const Yb = Sb(bb);
            return qQ(Yb, Qb) || this.foreseen.has(Yb.join()) || Lb(Yb)
          }), (bb => function(bb, Lb, Qb) {
            return (Lb[0] + .5 - bb[0]) ** 2 + (Lb[1] + .5 - bb[1]) ** 2 + (Lb[2] + .5 - bb[2]) ** 2 <= Qb ** 2
          }(Yb, Sb(bb), Vb)));
        return -1 === rb ? null : Sb(rb)
      }
    }

    function yQ(bb) {
      let [Lb, Qb, Yb] = bb;
      const Vb = tL.f.wi / 2;
      return [Math.floor(Lb), Math.floor(Qb), Math.floor(Yb), Math.floor(Lb - Vb), Math.floor(Lb + Vb), Math.floor(Qb + tL.f.Xi), Math.floor(Yb - Vb), Math.floor(Yb + Vb)]
    }
    class WQ {
      constructor(bb, Lb, Qb) {
        this.api = bb, this.localPlayerId = Lb, this.pickNext = Qb, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(bb) {
        const [Lb, , Qb] = bb.cameraDirection, Yb = Math.hypot(Lb, Qb);
        Yb > .001 && (this.heading = [Lb / Yb, Qb / Yb])
      }
      tapped(bb, Lb, Qb) {
        const Yb = uQ(this.api, this.localPlayerId),
          {
            origin: Vb,
            direction: Hb
          } = this.api.getActionRay(),
          Sb = [...Vb],
          rb = [
            [Sb, [Sb[0] + Hb[0] * Yb, Sb[1] + Hb[1] * Yb, Sb[2] + Hb[2] * Yb]]
          ];
        null !== bb && rb.push([Sb, (0, OQ.c)(bb)]), this.tap = {
          lines: rb,
          next: Lb,
          ms: Qb
        }
      }
      filled(bb, Lb) {
        this.tap = null, this.turnFrom(bb, Lb), this.retry(Lb)
      }
      arrived(bb, Lb) {
        const {
          tap: Qb
        } = this;
        if (null === Qb || Lb - Qb.ms > 1500) return null;
        const Yb = (0, OQ.c)(bb);
        return (0, OQ.g)(Qb.next, bb) || Qb.lines.some((bb => {
          let [Lb, Qb] = bb;
          return function(bb, Lb, Qb) {
            const Yb = [Qb[0] - Lb[0], Qb[1] - Lb[1], Qb[2] - Lb[2]],
              Vb = [bb[0] - Lb[0], bb[1] - Lb[1], bb[2] - Lb[2]],
              Hb = Yb[0] ** 2 + Yb[1] ** 2 + Yb[2] ** 2,
              Sb = 0 === Hb ? 0 : Math.min(1, Math.max(0, (Vb[0] * Yb[0] + Vb[1] * Yb[1] + Vb[2] * Yb[2]) / Hb));
            return Math.hypot(Vb[0] - Yb[0] * Sb, Vb[1] - Yb[1] * Sb, Vb[2] - Yb[2] * Sb)
          }(Yb, Lb, Qb) <= .9
        })) ? (this.tap = null, this.turnFrom(bb, Lb), Qb.ms) : null
      }
      turnFrom(bb, Lb) {
        this.pending = {
          from: bb,
          ms: Lb,
          turnMs: Math.max(50, Math.min(250, Lb - this.lastFillMs))
        }, this.lastFillMs = Lb
      }
      retry(bb) {
        const {
          pending: Lb
        } = this;
        if (null === Lb) return;
        if (bb - Lb.ms > 1500) return void(this.pending = null);
        const Qb = this.pickNext((0, OQ.c)(Lb.from), (bb => (0, OQ.g)(bb, Lb.from)));
        if (null === Qb) return;
        this.pending = null;
        const {
          turning: Yb
        } = this;
        if (null !== Yb && bb < Yb.endMs && (0, OQ.g)(Yb.to, Qb)) return;
        const Vb = this.api.getActionRay().origin,
          Hb = [Qb[0] + .5 - Vb[0], Qb[1] + .5 - Vb[1], Qb[2] + .5 - Vb[2]],
          Sb = Math.hypot(Hb[0], Hb[2]);
        if (Sb < .3) {
          const bb = Math.max(Sb, .001);
          Hb[0] = this.heading[0] * bb, Hb[2] = this.heading[1] * bb
        }
        this.api.turnCamera(Hb, Lb.turnMs), this.turning = {
          to: Qb,
          endMs: bb + Lb.turnMs
        }
      }
    }
    class DQ {
      constructor(bb, Lb, Qb, Yb) {
        this.api = bb, this.localPlayerId = Lb, this.juice = Qb, this.tracker = Yb, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new CL(bb), this.meshes = new qL.o(bb), this.outline = new CQ(bb), this.nextCell = new cQ(bb, Lb, this.foreseen), this.turn = new WQ(bb, Lb, ((bb, Lb) => this.nextCell.pickFrom(bb, Lb)))
      }
      JF(bb) {
        const Lb = "active" === bb[0] ? `${bb[1]}|${bb[3]}|${bb[4]}|${bb[5]}|${bb[6]}` : "";
        if ("active" !== bb[0]) "built" === bb[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Qb, Yb, Vb, Hb] = bb;
          Lb !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Qb) : Qb === this.layerY ? this.burstUnlisted(Yb) : Qb > this.layerY && this.finishLayer(Qb), this.layerY = Qb, this.layerCells.has(Qb) || this.layerCells.set(Qb, Yb.filter(UQ)), this.ghostCells = Yb, this.palette = Vb, this.occupiedCells = Hb
        }
        Lb !== this.blueprint && (this.tracker.show("active" === bb[0] && bb[2] ? {
          id: bb[1],
          y: bb[4]
        } : null), this.blueprint = Lb, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((bb => this.api.blockNameToBlockId(bb))), this.chunkWatch.watch([...this.ghostCells.filter(UQ), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(bb) {
        this.burstUnlisted([]), bb > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = bb)
      }
      pF() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const bb = performance.now();
        let Lb = !1;
        for (const [Yb, Vb] of this.foreseen) {
          var Qb;
          if (bb - Vb > 1e3) this.foreseen.delete(Yb), Lb = !0, (null === (Qb = this.lastFilled) || void 0 === Qb ? void 0 : Qb.join()) === Yb && (this.lastFilled = this.lastSeenFilled)
        }(Lb || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(bb) {
        const Lb = new Set;
        for (let Vb = 0; Vb < bb.length; Vb += 4) Lb.add(`${bb[Vb]},${bb[Vb+1]},${bb[Vb+2]}`);
        const Qb = [],
          {
            ghostCells: Yb
          } = this;
        for (let Vb = 0; Vb < Yb.length; Vb += 4) {
          const bb = `${Yb[Vb]},${Yb[Vb+1]},${Yb[Vb+2]}`;
          !Lb.has(bb) && this.open.delete(bb) && Qb.push(this.filledCell(Vb))
        }
        this.burst(Qb)
      }
      refresh() {
        const {
          ghostCells: bb,
          palette: Lb,
          occupiedCells: Qb
        } = this, Yb = new qL.m, Vb = new Set, Hb = [], Sb = [];
        let rb = 0;
        for (let fb = 0; fb < bb.length; fb += 4) {
          const [Qb, mb, Ab, Fb] = [bb[fb], bb[fb + 1], bb[fb + 2], bb[fb + 3]], wb = this.api.getBlockId(Qb, mb, Ab), Xb = `${Qb},${mb},${Ab}`, Gb = IL(this.blockIds[Fb], wb);
          !Gb && EL(wb) ? Yb.add(Qb, mb, Ab, BL(Lb[Fb]), qL.j, (0, hL.i)(Lb[Fb])) : Gb ? this.open.has(Xb) && Hb.push(this.filledCell(fb)) : Yb.add(Qb, mb, Ab, qL.h, qL.d), Gb || rb++, !Gb && this.api.isBlockInLoadedChunk(Qb, mb, Ab) && (Vb.add(Xb), Sb.push(Qb, mb, Ab, EL(wb) ? 0 : 1))
        }
        this.open = Vb, this.nextCell.setCells(Sb), this.tracker.update(this.layerY, this.topLayerY, rb);
        for (let fb = 0; fb < Qb.length; fb += 3) {
          const [bb, Lb, Vb] = [Qb[fb], Qb[fb + 1], Qb[fb + 2]];
          EL(this.api.getBlockId(bb, Lb, Vb)) || Yb.add(bb, Lb, Vb, qL.h, qL.d)
        }
        this.meshes.show(Yb.toArray()), this.burst(Hb), this.showNext(), this.turn.retry(performance.now())
      }
      burst(bb) {
        const Lb = performance.now(),
          Qb = [];
        for (const [Vb, Hb, Sb] of bb) {
          const bb = [Vb, Hb, Sb];
          this.lastSeenFilled = bb, this.foreseen.delete(bb.join()) || Qb.push(bb)
        }
        const Yb = this.isHolding(Lb);
        for (const Vb of Qb) {
          if (this.lastFilled = Vb, Yb && this.pressFilled) {
            this.turn.filled(Vb, Lb);
            continue
          }
          const bb = this.turn.arrived(Vb, Lb);
          if (null !== bb) {
            this.pressFilled = Yb;
            for (const [Lb, Qb] of this.foreseen) Qb <= bb && this.foreseen.delete(Lb)
          }
        }
        this.juice.filled(bb)
      }
      showNext() {
        var bb;
        this.outline.show(null !== (bb = this.aimed) && void 0 !== bb ? bb : this.nextCell.wX(this.lastFilled))
      }
      afterRender(bb) {
        var Lb;
        this.turn.look(bb);
        const Qb = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Qb ? null : Qb.position), this.outline.show(null !== (Lb = this.aimed) && void 0 !== Lb ? Lb : this.nextCell.get())
      }
      isHolding(bb) {
        return null !== this.altMs && bb - this.altMs <= 500
      }
      attemptAltAction(bb) {
        const Lb = performance.now();
        if (this.isHolding(Lb) || (this.pressFilled = !1), this.altMs = Lb, this.pressFilled) return "preventPlacement";
        const Qb = this.findAimed(bb);
        if (null !== Qb) return this.foreseen.set(Qb.join(), Lb), this.lastFilled = Qb, this.aimed = null, this.showNext(), this.turn.filled(Qb, Lb), this.pressFilled = !0, "preventPlacement";
        {
          const Qb = this.nextCell.get();
          null !== Qb && this.turn.tapped(bb, Qb, Lb)
        }
      }
      holdPressOnEntity() {
        const bb = performance.now();
        this.pressFilled && this.isHolding(bb) && (this.altMs = bb)
      }
      findAimed(bb) {
        return function(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
          const rb = bb.UHb(Lb),
            fb = null === rb || null === bb.blockNameToBlockId(rb.name, !0) ? null : rb.name,
            mb = bb.getPositionView(Lb),
            {
              origin: Ab,
              direction: Fb
            } = bb.getActionRay(),
            wb = IQ(Yb, {
              from: Ab,
              dir: Fb,
              reach: uQ(bb, Lb),
              solid: Qb
            }, (Lb => {
              const Qb = [Yb[Lb], Yb[Lb + 1], Yb[Lb + 2]];
              return !IL(Vb[Yb[Lb + 3]], bb.getBlockId(...Qb)) && !Sb.has(Qb.join()) && bb.isBlockInLoadedChunk(...Qb) && !qQ(Qb, mb)
            }), (bb => null === fb || fb === OL(Vb[Yb[bb + 3]])), (bb => null !== Hb && Yb[bb] === Hb[0] && Yb[bb + 1] === Hb[1] && Yb[bb + 2] === Hb[2]));
          return -1 === wb ? null : [Yb[wb], Yb[wb + 1], Yb[wb + 2]]
        }(this.api, this.localPlayerId, bb, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(bb) {
        const {
          ghostCells: Lb
        } = this, [Qb, Yb, Vb] = BL(this.palette[Lb[bb + 3]]);
        return [Lb[bb], Lb[bb + 1], Lb[bb + 2], Qb, Yb, Vb]
      }
    }

    function UQ(bb, Lb) {
      return Lb % 4 !== 3
    }
    class ZQ {
      constructor(bb) {
        this.api = bb, this.sent = !1
      }
      pF() {
        this.sent || rb.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var nQ = Qb(3524),
      vQ = Qb(42176);

    function RQ(bb, Lb, Qb) {
      const Yb = [255 * bb, 255 * Lb, 255 * Qb],
        [Vb, Hb, Sb] = Yb.map((bb => bb + .4 * (255 - bb)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / vQ.d,
        maxLifeTime: .55 / vQ.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * vQ.d * vQ.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Yb, 1],
          maxColor: [Vb, Hb, Sb, 1]
        }, {
          timeFraction: 1,
          minColor: [...Yb, 0],
          maxColor: [Vb, Hb, Sb, 0]
        }],
        blendMode: nQ.g.Standard
      }
    }
    const dQ = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / vQ.d,
      maxLifeTime: .9 / vQ.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * vQ.d * vQ.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: nQ.g.OneOne
    };
    class bY {
      constructor(bb, Lb) {
        this.api = bb, this.localPlayerId = Lb, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(bb) {
        if (this.api.particlesEnabled())
          for (const [Lb, Qb, Yb, Vb, Hb, Sb] of bb.slice(0, 3)) {
            const bb = `${Vb},${Hb},${Sb}`;
            let rb = this.chips.get(bb);
            void 0 === rb && (rb = this.api.createParticles(RQ(Vb, Hb, Sb), {
              pos: [Lb + .5, Qb + .5, Yb + .5]
            }), this.chips.set(bb, rb));
            for (let Lb = 0; Lb < 8; Lb++) this.setPoint(Lb, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            rb.emitPoints([Lb + .5, Qb + .5, Yb + .5], this.points, 8)
          }
      }
      layerDone(bb) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Lb = bb.length / 3;
        if (0 === Lb || !this.api.particlesEnabled()) return;
        const Qb = Math.min(Lb, 48),
          [Yb, Vb, Hb] = [bb[0] + .5, bb[1] + 1, bb[2] + .5];
        let Sb = 0;
        for (let rb = 0; rb < Qb; rb++) {
          const fb = 3 * Math.floor(rb * Lb / Qb);
          for (let Lb = 0; Lb < 2; Lb++) this.setPoint(Sb++, bb[fb] + Math.random() - Yb, bb[fb + 1] + 1 - Vb, bb[fb + 2] + Math.random() - Hb, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(dQ, {
          pos: [Yb, Vb, Hb]
        }), this.sparkles.emitPoints([Yb, Vb, Hb], this.points, Sb)
      }
      dispose() {
        var bb;
        for (const Lb of this.chips.values()) Lb.stop();
        this.chips.clear(), null === (bb = this.sparkles) || void 0 === bb || bb.stop(), this.sparkles = null
      }
      setPoint(bb, Lb, Qb, Yb, Vb) {
        const Hb = 4 * bb;
        this.points[Hb] = Lb, this.points[Hb + 1] = Qb, this.points[Hb + 2] = Yb, this.points[Hb + 3] = Vb
      }
    }
    const LY = "SpecialAction1",
      QY = "KeyY",
      YY = "KeyX";

    function VY(bb) {
      let {
        placement: Lb
      } = bb;
      const Qb = (0, fb.h)(DL, Lb.getView()),
        {
          t: Yb
        } = (0, Ab.F)(),
        {
          isTouchScreen: Vb
        } = (0, rb.m)(["isTouchScreen"]),
        Sb = (0, Hb.useContext)(xb),
        Fb = null !== Qb,
        Gb = Fb && !Qb.blocked && !Qb.waiting;
      if ((0, lb.d)((bb => Fb && !bb.repeat && !(0, Nb.isTypingInInput)() && !(0, Xb.o)() && !Vb), (bb => {
          const Qb = function(bb, Lb, Qb) {
            if (bb === YY) return Lb.stop;
            if (bb === QY) return Qb ? Lb.build : SY;
            return mb.p[LY].includes(bb) ? Lb.rotate : null
          }(bb.code, Lb, Gb);
          null !== Qb && (bb.stopPropagation(), Qb())
        })), !Fb) return null;
      let kb = Vb ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Qb.blocked ? kb = "plotsGame:placementOffPlot" : Qb.toClear > 0 ? kb = "plotsGame:placementClear" : "placeSpot" !== Sb.hint && "placeBuild" !== Sb.hint || (kb = null), (0, Eb.jsx)(Tb.e, {
        placement: "bottom",
        children: (0, Eb.jsxs)("div", {
          ref: Sb.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Eb.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Yb(eb(Qb.id).displayName.translationKey)
          }), null !== kb && (0, Eb.jsx)("div", {
            className: wb()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Qb.refusals > 0
            }),
            children: Yb(kb)
          }, Qb.refusals), (0, Eb.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Eb.jsxs)(AQ.e, {
              onClick: Lb.rotate,
              children: [(0, Eb.jsx)(HY, {
                noaAction: LY
              }), Yb("plotsGame:placementRotate")]
            }), (0, Eb.jsxs)(AQ.S, {
              onClick: Lb.stop,
              children: [(0, Eb.jsx)(HY, {
                keyCode: YY
              }), Yb("general:cancel")]
            }), (0, Eb.jsx)("span", {
              ref: Sb.buildRef,
              className: wb()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Sb.hint && Gb && Vb
              }),
              children: (0, Eb.jsxs)(AQ.m, {
                disabled: !Gb,
                onClick: Lb.build,
                children: [(0, Eb.jsx)(HY, {
                  keyCode: QY
                }), Yb("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function HY(bb) {
      return (0, Eb.jsx)(ab.b, {
        className: "PlotsPlacementKey",
        ...bb
      })
    }

    function SY() {}
    var rY = Qb(3772),
      fY = Qb(37009),
      mY = Qb(2476),
      AY = Qb(1529);
    const FY = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function wY(bb) {
      let {
        hud: Lb
      } = bb;
      const Qb = (0, fb.h)(LL, Lb.getPlot()),
        [Yb, Vb] = (0, Hb.useState)(null),
        Sb = (0, fY.l)(Yb);
      if ("none" === Qb[0]) return null;
      const [, rb, mb, Ab, Fb, Xb] = Qb;
      return (0, Eb.jsx)("div", {
        className: wb()("PlotsPlotBannerContainer", {
          Below: Sb
        }),
        children: (0, Eb.jsx)(XY, {
          plotX: rb,
          plotZ: mb,
          ownerName: Ab,
          ownerId: Fb,
          relation: Xb,
          plaqueRef: Vb
        }, `${rb},${mb}`)
      })
    }

    function XY(bb) {
      var Lb, Qb;
      let {
        plotX: Yb,
        plotZ: Vb,
        ownerName: Hb,
        ownerId: Sb,
        relation: rb,
        plaqueRef: fb
      } = bb;
      const {
        t: mb
      } = (0, Ab.F)(), Fb = (0, mY.g)("hiddenPlayerNames"), Xb = (0, mY.g)("players"), Gb = null === Sb ? null : null !== (Lb = null === (Qb = Xb.byId[Sb]) || void 0 === Qb ? void 0 : Qb.cosmetics) && void 0 !== Lb ? Lb : null, Tb = mb("plotsGame:plotBannerCoords", {
        x: Yb,
        z: Vb
      }), ib = "own" === rb || null !== Hb;
      return (0, Eb.jsxs)("div", {
        ref: fb,
        className: wb()("PlotsPlotBanner", {
          Own: "own" === rb,
          Shared: "shared" === rb
        }),
        role: "status",
        children: [(0, Eb.jsxs)("span", {
          className: wb()("PlotsPlotBannerSeal", {
            Face: null !== Gb
          }),
          children: [null !== Gb && (0, Eb.jsx)(rY.c, {
            cosmetics: Gb
          }), null === Gb && (0, Eb.jsx)(kb.b, {
            name: FY[rb]
          })]
        }), (0, Eb.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Eb.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === rb && mb("plotsGame:plotBannerYours"), "own" !== rb && null !== Hb && mb("plotsGame:plotBannerOwner", {
              name: (0, AY.g)(Hb, Fb)
            }), !ib && Tb]
          }), ib && (0, Eb.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Tb, "shared" === rb && (0, Eb.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: mb("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const GY = function(bb, Lb, Qb, Yb) {
      let {
        localPlayerId: Vb
      } = Yb;
      const rb = new VL;
      let fb = null,
        mb = null,
        Ab = null,
        Fb = null,
        wb = null,
        Xb = null;
      const Gb = [];
      return {
        onCreate: bb => {
          fb = new bY(bb, Vb);
          const Lb = new bL;
          mb = new DQ(bb, Vb, fb, Lb), Ab = new ZL(bb, Vb), Fb = new Ib(bb, Ab), wb = new mQ(bb, Vb, mb.nextCell), Xb = new ZQ(bb), Gb.push((0, Sb.J)((0, Hb.createElement)(SQ, {
            hud: rb,
            guide: wb,
            tracker: Lb,
            placement: Ab
          }, (0, Hb.createElement)(wY, {
            hud: rb
          }), (0, Hb.createElement)(Bb, {
            journal: Fb
          }), (0, Hb.createElement)(LQ, {
            placement: Ab
          }), (0, Hb.createElement)(VY, {
            placement: Ab
          })), {
            content: (0, Hb.createElement)(jQ, {
              journal: Fb,
              hud: rb,
              guide: wb
            })
          }))
        },
        pF: () => {
          Xb.pF(), mb.pF(), Ab.pF(), Fb.pF()
        },
        onPlayerAttemptAltAction: (bb, Lb, Qb, Yb, Vb, Hb) => {
          if (null !== Hb) return void mb.holdPressOnEntity();
          const Sb = void 0 === Lb ? null : [Lb, Qb, Yb];
          return mb.attemptAltAction(Sb)
        },
        onPlayerClickUp: () => {
          mb.endPress()
        },
        onAfterRender: (bb, Lb) => {
          Ab.afterRender(Lb), mb.afterRender(Lb), wb.afterRender(Lb)
        },
        onClose: () => {
          for (const bb of Gb) bb();
          fb.dispose(), mb.dispose(), Ab.dispose(), fb = null, mb = null, Ab = null, Fb = null, wb = null, Xb = null
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          if ("plotsPlot" === bb) rb.receivePlot(Lb);
          else if ("plotsBlueprint" === bb) {
            const bb = Lb;
            mb.JF(bb), Ab.JF(bb)
          } else "plotsJournal" === bb ? Fb.JF(Lb) : "plotsJournalOpen" === bb ? Fb.openFromServer(Lb) : "plotsPreviewEnd" === bb ? Ab.endFromServer() : "plotsGuide" === bb ? rb.receiveGuide(Lb) : "plotsGuideDone" === bb && rb.receiveGuideDone()
        }
      }
    }
  },
  42105: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => rb
    });
    var Yb = Qb(42103);
    const Vb = 5,
      Hb = [0, 0, 0],
      Sb = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function rb(bb, Lb, Qb, rb, fb, mb) {
      let [Ab, Fb, wb] = rb;
      const Xb = (Ab + .5 - Qb[0]) ** 2 + (Fb - Qb[1]) ** 2 + (wb + .5 - Qb[2]) ** 2;
      let Gb = null;
      Xb <= mb ** 2 && (Hb[0] = Ab + .5, Hb[1] = Fb + fb, Hb[2] = wb + .5, Gb = Lb.projectWorldPosToViewport(Hb));
      const Tb = null !== Gb && Gb.x > -Vb && Gb.x < 100 + Vb && Gb.y > -Vb && Gb.y < 100 + Vb;
      return (0, Yb.h)(bb, !Tb), Tb ? (Sb.x = Gb.x, Sb.y = Gb.y, Sb.distSq = Xb, Sb) : null
    }
  },
  42176: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Yb,
      e: () => Hb
    });
    const Yb = 1 / .6,
      Vb = {
        kind: "smokePuff"
      };
    class Hb {
      constructor(bb, Lb, Qb) {
        this.style = bb, this.capacity = Lb, this.half = Qb, this.particles = null, this.lastFrame = -1, this.hidden = !1
      }
      emit(bb, Lb, Qb) {
        let Hb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return Qb !== this.lastFrame && (this.lastFrame = Qb, this.hidden || (this.particles || (this.particles = bb.createParticles(function(bb, Lb) {
          var Qb;
          const [
            [Hb, Sb, rb],
            [fb, mb, Ab]
          ] = bb.colours, [Fb, wb] = "number" === typeof bb.alpha ? [bb.alpha, bb.alpha] : bb.alpha;
          return {
            texture: null !== (Qb = bb.texture) && void 0 !== Qb ? Qb : bb.soft ? Vb : "square_particle",
            capacity: Lb,
            minLifeTime: bb.life[0] / Yb,
            maxLifeTime: bb.life[1] / Yb,
            minEmitPower: bb.power[0] * Yb,
            maxEmitPower: bb.power[1] * Yb,
            minSize: bb.size[0],
            maxSize: bb.size[1],
            emitRate: 0,
            gravity: [0, bb.lift * Yb * Yb, 0],
            dir1: [-bb.spread, 1, -bb.spread],
            dir2: [bb.spread, 1, bb.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [Hb, Sb, rb, Fb],
              maxColor: [fb, mb, Ab, wb]
            }, {
              timeFraction: 1,
              minColor: [Hb, Sb, rb, 0],
              maxColor: [fb, mb, Ab, 0]
            }],
            blendMode: bb.blendMode
          }
        }(this.style, this.capacity), {
          pos: Lb,
          half: this.half
        })), this.particles.moveTo(Lb, this.half), this.particles.emit(Hb)), !0)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var bb;
        null === (bb = this.particles) || void 0 === bb || bb.stop(), this.particles = null
      }
    }
  },
  43360: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Sb,
      c: () => rb,
      f: () => fb
    });
    const Yb = new Map,
      Vb = [];

    function Hb() {
      for (const bb of Vb) bb()
    }

    function Sb(bb) {
      var Lb;
      return Yb.set(bb, (null !== (Lb = Yb.get(bb)) && void 0 !== Lb ? Lb : 0) + 1), Hb(), () => {
        const Lb = Yb.get(bb) - 1;
        0 === Lb ? Yb.delete(bb) : Yb.set(bb, Lb), Hb()
      }
    }

    function rb() {
      return [...Yb.keys()]
    }

    function fb(bb) {
      Vb.push(bb)
    }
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
  40417: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Eb,
      G: () => Ob,
      K: () => Bb,
      N: () => Ib,
      R: () => hb,
      e: () => fb,
      h: () => Kb,
      l: () => rb,
      n: () => jb,
      o: () => Jb,
      q: () => xb,
      u: () => ob,
      w: () => Mb,
      z: () => gb
    });
    var Yb = Qb(40);
    const Vb = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Hb = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Sb = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      rb = Hb.filter((bb => "docsButton" !== bb)),
      fb = Sb.filter((bb => "aiHelperButton" !== bb)),
      mb = "codeEditorTutorials",
      Ab = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Fb = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let wb = null,
      Xb = null;
    const Gb = new Set,
      Tb = new Set;
    let kb = null;
    const ib = new Set,
      ab = new Set;

    function lb() {
      ab.forEach((bb => {
        bb()
      }))
    }

    function Nb() {
      if (!wb) {
        const bb = Yb.j.getItem(mb);
        wb = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof bb && null !== bb ? bb : {}
        }
      }
      return wb
    }

    function sb(bb) {
      const Lb = Nb();
      Lb[bb] || (wb = {
        ...Lb,
        [bb]: !0
      }, Yb.j.setItem(mb, wb))
    }

    function xb(bb) {
      return "docsOverview" === bb ? Hb : "aiHelperOverview" === bb ? Sb : Xb ? Vb[Xb] : []
    }

    function zb(bb) {
      return ("worldCodeButton" !== bb || !Nb().worldCodeIntroShown) && !ib.has(bb)
    }

    function Pb(bb) {
      var Lb;
      return (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb ? kb.stepsDone : Gb
    }

    function gb(bb, Lb) {
      if (! function(bb) {
          return kb ? kb.name === bb : "welcome" === bb
        }(bb) || !zb(Lb) || Pb(bb).has(Lb)) return !1;
      if (kb) return !0;
      const Qb = Ab[Lb];
      return Qb ? !Nb()[Qb] || Tb.has(Lb) : !Nb()[Fb[bb]]
    }

    function Jb(bb) {
      var Lb;
      return null !== (Lb = xb(bb).find((Lb => gb(bb, Lb)))) && void 0 !== Lb ? Lb : null
    }

    function eb(bb) {
      var Lb;
      sb(Fb[bb]), (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb && (kb = null)
    }

    function Kb(bb) {
      const Lb = (kb ? [kb.name] : ["welcome", "docsOverview"]).find((Lb => Jb(Lb) === bb));
      if (!Lb) return;
      Pb(Lb).add(bb);
      const Qb = Ab[bb];
      Qb && (sb(Qb), kb || Tb.add(bb)), null === Jb(Lb) && eb(Lb), lb()
    }

    function pb(bb, Lb) {
      const Qb = xb(bb),
        Yb = Pb(bb);
      for (let Vb = Qb.indexOf(Lb) - 1; Vb >= 0; Vb--)
        if (Yb.has(Qb[Vb]) && zb(Qb[Vb])) return Qb[Vb];
      return null
    }

    function Mb(bb, Lb) {
      return null !== pb(bb, Lb)
    }

    function ob(bb, Lb) {
      const Qb = pb(bb, Lb);
      Qb && (Pb(bb).delete(Qb), lb())
    }

    function jb(bb) {
      eb(bb), "welcome" === bb && xb("welcome").forEach((bb => {
        const Lb = Ab[bb];
        Lb && sb(Lb)
      })), lb()
    }

    function Ib(bb) {
      kb = {
        name: bb,
        stepsDone: new Set
      }, lb()
    }

    function Eb() {
      (kb || 0 !== Gb.size || 0 !== Tb.size) && (kb = null, Gb.clear(), Tb.clear(), lb())
    }

    function Ob(bb, Lb) {
      const Qb = Lb ? bb : Xb === bb ? null : Xb;
      Qb !== Xb && (Xb = Qb, lb())
    }

    function Bb(bb, Lb) {
      ib.has(bb) === Lb && (Lb ? ib.delete(bb) : ib.add(bb), lb())
    }

    function hb(bb) {
      return ab.add(bb), () => {
        ab.delete(bb)
      }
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
  },
  42004: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      B: () => xb,
      C: () => zb,
      F: () => sb,
      H: () => Nb,
      L: () => wb,
      M: () => Tb,
      O: () => ib,
      Q: () => Vb,
      c: () => Ab,
      g: () => fb,
      h: () => lb,
      l: () => mb,
      p: () => rb,
      s: () => Sb,
      t: () => Hb,
      x: () => Xb
    });
    var Yb = Qb(11571);

    function Vb(bb) {
      return Math.floor(bb).toLocaleString("en-US")
    }
    const Hb = 2e3,
      Sb = .005,
      rb = .001,
      fb = 2,
      mb = "Fluid Tank",
      Ab = "Coolant Mixer",
      Fb = 144;

    function wb(bb) {
      const Lb = bb.split("|")[0];
      return (0, Yb.k)(Lb) ? Lb === Yb.e ? "cryo" : "water" : null
    }
    const Xb = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Gb = 63;

    function Tb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Qb = Lb ? function(bb, Lb, Qb) {
        const Yb = Xb.findIndex((Yb => {
          let [Vb, Hb, Sb] = Yb;
          return Vb === bb && Hb === Lb && Sb === Qb
        }));
        return Yb < 0 ? 0 : 1 << Yb
      }(Lb[0], Lb[1], Lb[2]) : 0;
      return "maker" === bb ? {
        kind: bb,
        faces: Qb
      } : "user" === bb ? {
        kind: bb,
        faces: Gb & ~Qb
      } : {
        kind: bb,
        faces: Gb
      }
    }

    function kb(bb) {
      return "pipe" === bb || "tank" === bb || "maker" === bb
    }

    function ib(bb, Lb, Qb) {
      return 0 !== (bb.faces & 1 << Qb) && 0 !== (Lb.faces & 1 << (1 ^ Qb)) && (kb(bb.kind) || kb(Lb.kind))
    }
    const ab = (bb, Lb, Qb, Yb) => ({
        input: bb,
        inputAmount: Yb,
        output: Lb,
        outputAmount: Qb
      }),
      lb = {
        Condenser: {
          kind: "Condenser",
          opMs: 2e3,
          inputSlot: null,
          fuelSlot: null,
          outputSlots: [],
          recipes: [],
          powerPerOp: 60,
          fluidMade: 12,
          couplable: !0,
          couplerSlot: 0
        },
        Centrifuge: {
          kind: "Centrifuge",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [ab("Uranium Grit", "Uranium Pellet", 1, 12), ab("Spent Pellet", "Plutonium Pellet", 1, 4)],
          powerPerOp: 600,
          waterPerOp: 24
        },
        Synthesizer: {
          kind: "Synthesizer",
          opMs: 6e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [1, 2, 3],
          recipes: [],
          powerPerOp: 120,
          waterPerOp: 12,
          synth: !0
        },
        "Coolant Mixer": {
          kind: "Coolant Mixer",
          opMs: 12e3,
          inputSlot: 0,
          fuelSlot: null,
          outputSlots: [],
          recipes: [ab("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Fb,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Nb(bb, Lb) {
      return 1e3 * (null !== Lb && void 0 !== Lb ? Lb : 0) / bb.opMs
    }

    function sb(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Qb = Nb(lb["Coolant Mixer"], Fb) * Lb;
      return bb <= 0 ? 0 : Math.ceil(bb / Qb - 1e-9)
    }
    const xb = "baf2Water",
      zb = "baf2WaterRequest"
  },
  43349: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Sb,
      i: () => Fb
    });
    var Yb = Qb(11506),
      Vb = Qb(11523),
      Hb = Qb(11533);
    const Sb = [0, 0, 0, 1, 1, 1],
      rb = (0, Vb.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      fb = (0, Vb.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      mb = (0, Vb.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Ab = [0, 1, 2, 3].map((bb => (0, Vb.e)((0, Vb.n)([
        [3, 2, 0, 5, 7, 3]
      ], bb))));

    function Fb(bb) {
      const {
        Ak: Lb,
        model: Qb,
        blockModel: Vb,
        meta: Fb
      } = Yb.f[bb];
      return void 0 !== Lb ? Lb : "CentreCross" === Qb ? rb : null !== Vb && void 0 !== Vb && Vb.startsWith("torch") ? Fb.halfblockPlacement === Hb.c.side ? Ab[Fb.rot - 1] : Fb.halfblockPlacement === Hb.c.top ? mb : fb : Sb
    }
  },
  41991: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Eb,
      g: () => Ob
    });
    var Yb = Qb(11506),
      Vb = Qb(11526);
    const Hb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Sb = Qb(11542),
      rb = Qb(41814),
      fb = Qb(11533);
    const mb = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Ab(bb) {
      let [Lb, Qb] = bb;
      return [-Qb, Lb]
    }

    function Fb(bb, Lb) {
      return bb[0] === Lb[0] && bb[1] === Lb[1]
    }

    function wb(bb, Lb) {
      return bb[0] * Lb[0] + bb[1] * Lb[1] === 0
    }
    const Xb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Gb = Qb(11568);

    function Tb(bb, Lb, Qb, Yb, Vb) {
      return Lb < Gb.n || Lb >= Gb.n + Gb.p || Math.floor(bb / Gb.w) === Math.floor(Yb / Gb.w) && Math.floor(Qb / Gb.w) === Math.floor(Vb / Gb.w)
    }
    const kb = "Splitter",
      ib = "Sorting Gate",
      ab = new Set(Gb.I),
      lb = new Set([...Gb.I, "Belt Loader", "Fast Loader", ib]),
      Nb = new Set(Gb.s),
      sb = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function xb(bb) {
      var Lb, Qb;
      return null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.meta.rootName) && void 0 !== Lb ? Lb : ""
    }

    function zb(bb) {
      return xb(bb) === Gb.i && (0, Gb.S)(Yb.f[bb].name)
    }
    var Pb = Qb(11531),
      gb = Qb(11555);
    const Jb = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function eb(bb) {
      var Lb, Qb;
      const Vb = null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta;
      return (null === Vb || void 0 === Vb ? void 0 : Vb.rootName) !== gb.k ? null : {
        rot: null !== (Qb = Vb.rot) && void 0 !== Qb ? Qb : 1,
        half: (0, gb.d)(Vb.rootName, Vb.metaStr)
      }
    }

    function Kb(bb, Lb, Qb, Yb) {
      return eb(bb(Lb, Qb, Yb))
    }

    function pb(bb, Lb) {
      return null !== Lb ? (0, gb.c)(gb.k, bb, Lb) : 1 === bb ? gb.k : `${gb.k}|meta|rot${bb}`
    }

    function Mb(bb, Lb, Qb, Yb, Vb) {
      let {
        rot: Hb,
        half: Sb
      } = Vb;
      const [rb, fb] = (0, gb.i)(Hb, Sb), mb = Kb(bb, Lb + rb, Qb, Yb + fb);
      return null !== mb && mb.rot === Hb && mb.half === gb.n[Sb]
    }
    var ob = Qb(11599);
    var jb = Qb(41995);
    const Ib = [new class {
      constructor() {
        this.reshapeOffsets = Xb
      }
      handles(bb) {
        var Lb;
        return "Stairs" === (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.model)
      }
      affects(bb) {
        return this.handles(bb)
      }
      shape(bb, Lb, Qb, Vb, Hb) {
        const Sb = this.stairsOf(Hb),
          rb = this.cornerAt(bb, Lb, Qb, Vb, Sb),
          mb = Sb.half === fb.c.top ? "top" : "bot";
        return (0, Yb.j)(`${Yb.f[Hb].meta.rootName}|meta|rot${Sb.rot}|${mb}${null===rb?"":`|${rb}`}`)
      }
      stairsOf(bb) {
        const {
          rot: Lb,
          halfblockPlacement: Qb
        } = Yb.f[bb].meta;
        return {
          rot: Lb,
          half: Qb
        }
      }
      stairsAt(bb, Lb, Qb, Yb) {
        const Vb = bb(Lb, Qb, Yb);
        return this.handles(Vb) ? this.stairsOf(Vb) : null
      }
      cornerAt(bb, Lb, Qb, Yb, Vb) {
        let {
          rot: Hb,
          half: Sb
        } = Vb;
        const rb = mb[Hb],
          fb = Vb => {
            let [rb, fb] = Vb;
            const mb = this.stairsAt(bb, Lb + rb, Qb, Yb + fb);
            return null !== mb && mb.rot === Hb && mb.half === Sb
          },
          Xb = this.stairsAt(bb, Lb + rb[0], Qb, Yb + rb[1]);
        if (null !== Xb && Xb.half === Sb) {
          const bb = mb[Xb.rot];
          if (wb(rb, bb) && !fb([-bb[0], -bb[1]])) return Fb(bb, Ab(rb)) ? "outerLeft" : "outerRight"
        }
        const Gb = this.stairsAt(bb, Lb - rb[0], Qb, Yb - rb[1]);
        if (null !== Gb && Gb.half === Sb) {
          const bb = mb[Gb.rot];
          if (wb(rb, bb) && !fb(bb)) return Fb(bb, Ab(rb)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Hb, this.rootIds = new Set(Vb.j.map((bb => (0, Yb.j)(bb))))
      }
      handles(bb) {
        var Lb;
        const Qb = null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta;
        return void 0 !== Qb && this.rootIds.has(Qb.rootId)
      }
      affects(bb) {
        return this.handles(bb)
      }
      placedBy(bb) {
        return Yb.f[bb].meta.rootName === Vb.q ? null : Vb.q
      }
      shape(bb, Lb, Qb, Hb, Sb) {
        const {
          rootId: rb,
          rootName: fb,
          rot: mb
        } = Yb.f[Sb].meta;
        let Ab = 0;
        return Vb.w[mb].forEach(((Vb, Sb) => {
          var fb;
          let [Fb, wb, Xb] = Vb;
          const Gb = null === (fb = Yb.f[bb(Lb + Fb, Qb + wb, Hb + Xb)]) || void 0 === fb ? void 0 : fb.meta;
          (null === Gb || void 0 === Gb ? void 0 : Gb.rootId) === rb && Gb.rot === mb && (Ab |= 1 << Sb)
        })), (0, Yb.j)((0, Vb.f)(fb, mb, Ab))
      }
    }, ...Sb.b.map((bb => new rb.c(bb))), new class {
      constructor() {
        this.reshapeOffsets = sb
      }
      handles(bb) {
        const Lb = xb(bb);
        return ab.has(Lb) || Lb === Gb.i
      }
      affects(bb) {
        const Lb = xb(bb);
        return lb.has(Lb) || Nb.has(Lb) || Lb === kb || Lb === Gb.i || void 0 !== Gb.c[Lb]
      }
      shape(bb, Lb, Qb, Vb, Hb, Sb) {
        const {
          rootName: rb,
          rot: fb
        } = Yb.f[Hb].meta;
        return rb === Gb.i ? Sb ? Hb : function(bb, Lb, Qb, Vb, Hb) {
          const [Sb, rb] = Gb.f[Hb - 1];
          for (let fb = 1; fb <= Gb.E; fb++) {
            const [mb, Ab] = [Lb - Sb * fb, Vb - rb * fb], Fb = bb(mb, Qb, Ab);
            if (xb(Fb) === Gb.i && Yb.f[Fb].meta.rot === Hb && Tb(Lb, Qb, Vb, mb, Ab)) return (0, Yb.j)((0, Gb.Y)(Hb, !zb(Fb)))
          }
          return (0, Yb.j)((0, Gb.Y)(Hb, !1))
        }(bb, Lb, Qb, Vb, fb) : (0, Yb.j)((0, Gb.M)(rb, fb, function(bb, Lb, Qb, Vb, Hb) {
          const [Sb, rb] = Gb.f[Hb - 1], fb = (Hb, Sb) => function(bb, Lb, Qb) {
            var Vb;
            const Hb = null === (Vb = Yb.f[bb]) || void 0 === Vb ? void 0 : Vb.meta;
            if (!Hb) return !1;
            const Sb = Hb.rootName,
              rb = lb.has(Sb) || zb(bb);
            if (!rb && !Nb.has(Sb) && Sb !== kb) return !1;
            const [fb, mb] = Gb.f[Hb.rot - 1];
            if (rb && fb === -Lb && mb === -Qb) return !0;
            if (Nb.has(Sb)) return fb === Lb && mb === Qb;
            const Ab = Yb.f[bb].name;
            return (Sb === kb ? (0, Gb.X)(Ab, fb, mb) : Sb === ib ? [(0, Gb.N)(Ab, fb, mb)] : []).some((bb => {
              let [Yb, Vb] = bb;
              return Yb === -Lb && Vb === -Qb
            }))
          }(bb(Lb + Hb, Qb, Vb + Sb), Hb, Sb), mb = bb(Lb - Sb, Qb, Vb - rb), Ab = xb(mb) === kb && Yb.f[mb].meta.rot === Hb, Fb = 1 === Gb.c[xb(bb(Lb, Qb - 1, Vb))] || -1 === Gb.c[xb(bb(Lb, Qb + 1, Vb))];
          if (Fb || Ab || fb(-Sb, -rb)) return null;
          const wb = fb(-rb, Sb),
            Xb = fb(rb, -Sb);
          if (wb === Xb) return null;
          return wb ? "turnLeft" : "turnRight"
        }(bb, Lb, Qb, Vb, fb)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Jb, this.rootId = (0, Yb.j)(gb.k)
      }
      handles(bb) {
        var Lb;
        return (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootId) === this.rootId
      }
      affects(bb) {
        return this.handles(bb)
      }
      shape(bb, Lb, Qb, Vb, Hb, Sb, rb) {
        const fb = eb(Hb);
        return Sb ? (0, Yb.j)(pb(fb.rot, this.reshapedHalf(bb, Lb, Qb, Vb, fb))) : (0, Yb.j)(pb(fb.rot, rb ? null : this.placedHalf(bb, Lb, Qb, Vb, fb.rot)))
      }
      placedHalf(bb, Lb, Qb, Yb, Vb) {
        const [Hb, Sb] = Pb.d[Vb];
        for (const [rb, fb] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const mb = Lb + fb * Hb,
            Ab = Yb + fb * Sb,
            Fb = Kb(bb, mb, Qb, Ab);
          if (null !== Fb && Fb.rot === Vb && (null === Fb.half || !Mb(bb, mb, Qb, Ab, Fb))) return rb
        }
        return null
      }
      reshapedHalf(bb, Lb, Qb, Yb, Vb) {
        if (null !== Vb.half && Mb(bb, Lb, Qb, Yb, Vb)) return Vb.half;
        for (const Hb of ["right", "left"]) {
          const [Sb, rb] = (0, gb.i)(Vb.rot, Hb), fb = Kb(bb, Lb + Sb, Qb, Yb + rb);
          if (null !== fb && fb.rot === Vb.rot && fb.half === gb.n[Hb]) return Hb
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(bb) {
        var Lb;
        const Qb = null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootId;
        return void 0 !== Qb && !0 === Yb.f[Qb].connectedTexture
      }
      affects() {
        return !1
      }
      shape(bb, Lb, Qb, Vb, Hb, Sb, rb) {
        if (Sb) return Hb;
        const {
          rootId: fb,
          rootName: mb
        } = Yb.f[Hb].meta;
        return rb ? (0, Yb.j)((0, ob.h)(mb)) : fb
      }
    }, new jb.e];

    function Eb(bb, Lb, Qb, Yb, Vb) {
      let Hb = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Sb = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const rb of Ib)
        if (rb.handles(Vb)) return rb.shape(bb, Lb, Qb, Yb, Vb, Hb, Sb);
      return Vb
    }

    function Ob(bb) {
      for (const Yb of Ib) {
        var Lb, Qb;
        if (Yb.handles(bb)) return null !== (Lb = null === (Qb = Yb.placedBy) || void 0 === Qb ? void 0 : Qb.call(Yb, bb)) && void 0 !== Lb ? Lb : null
      }
      return null
    }
  },
  41995: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => gb,
      h: () => Nb,
      k: () => lb
    });
    var Yb = Qb(11506),
      Vb = Qb(11521),
      Hb = Qb(11571),
      Sb = Qb(42004),
      rb = Qb(11568);
    const fb = (0, Sb.M)("pipe"),
      mb = (0, Sb.M)("tank"),
      Ab = (0, Sb.M)("port"),
      Fb = "Reactor Port";

    function wb(bb, Lb, Qb) {
      const Yb = new Set([Hb.h, Hb.e, Fb, ...Lb, ...Qb, ...bb ? [Sb.l] : []]);
      return {
        makers: new Set(Lb),
        roots: Yb
      }
    }
    const Xb = {
        water: wb(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Sb.c]),
        cryo: wb(!1, [Sb.c], [])
      },
      Gb = new Set([...Xb.water.roots, ...Xb.cryo.roots]),
      Tb = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      kb = Vb.f.map((bb => Tb[bb])),
      ib = kb.map((bb => {
        let [Lb, Qb, Yb] = bb;
        return Sb.x.findIndex((bb => {
          let [Vb, Hb, Sb] = bb;
          return Vb === Lb && Hb === Qb && Sb === Yb
        }))
      }));

    function ab(bb) {
      let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Qb = Yb.f[bb],
        Vb = null === Qb || void 0 === Qb ? void 0 : Qb.meta.rootName,
        wb = Xb[Lb];
      if (!Vb || !wb.roots.has(Vb)) return null;
      if ((0, Hb.k)(Vb)) return (0, Sb.L)(Qb.name) === Lb ? fb : null;
      if (Vb === Sb.l) return mb;
      if (Vb === Fb) return Qb.name.endsWith("|Water") ? Ab : null;
      const [Gb, Tb] = rb.f[(Qb.meta.rot || 1) - 1];
      return (0, Sb.M)(wb.makers.has(Vb) ? "maker" : "user", [-Gb, 0, -Tb])
    }

    function lb(bb, Lb, Qb, Vb) {
      let Hb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: rb
      } = Xb[Hb];
      return kb.some(((mb, Ab) => {
        var Fb, wb;
        let [Xb, Gb, Tb] = mb;
        const kb = bb(Lb + Xb, Qb + Gb, Vb + Tb),
          lb = ab(kb, Hb);
        return null !== lb && rb.has(null !== (Fb = null === (wb = Yb.f[kb]) || void 0 === wb ? void 0 : wb.meta.rootName) && void 0 !== Fb ? Fb : "") && !(0, Sb.O)(fb, lb, ib[Ab])
      }))
    }

    function Nb(bb) {
      const Lb = Yb.f[bb];
      return Lb ? (0, Sb.L)(Lb.name) : null
    }
    let sb = null;

    function xb(bb) {
      if (!sb) {
        sb = new Map;
        for (const bb of ["water", "cryo"])
          for (let Lb = 0; Lb < 64; Lb++)
            for (const Qb of [!1, !0]) sb.set((0, Hb.n)(bb, Lb, Qb), {
              lX: bb,
              mask: Lb,
              full: Qb
            })
      }
      return sb.get(bb)
    }
    const zb = new Map(Array.from({
      length: Hb.i + 1
    }, ((bb, Lb) => [(0, Hb.p)(Lb), Lb])));

    function Pb(bb, Lb, Qb, Vb, Hb, Sb) {
      return kb.some(((rb, fb) => {
        var mb, Ab, Fb;
        let [wb, Xb, Gb] = rb;
        if (0 === (Sb >> fb & 1)) return !1;
        const Tb = null !== (mb = null === (Ab = Yb.f[bb(Lb + wb, Qb + Xb, Vb + Gb)]) || void 0 === Ab ? void 0 : Ab.name) && void 0 !== mb ? mb : "",
          kb = xb(Tb);
        return kb ? kb.lX === Hb && kb.full : (null !== (Fb = function(bb) {
          var Lb;
          return null !== (Lb = zb.get(bb)) && void 0 !== Lb ? Lb : null
        }(Tb)) && void 0 !== Fb ? Fb : 0) > 0
      }))
    }
    class gb {
      constructor() {
        this.reshapeOffsets = kb
      }
      handles(bb) {
        return null !== Nb(bb)
      }
      affects(bb) {
        var Lb, Qb;
        return Gb.has(null !== (Lb = null === (Qb = Yb.f[bb]) || void 0 === Qb ? void 0 : Qb.meta.rootName) && void 0 !== Lb ? Lb : "")
      }
      placedBy(bb) {
        var Lb;
        return (null === (Lb = Yb.f[bb]) || void 0 === Lb ? void 0 : Lb.meta.rootName) === Hb.e ? Hb.h : null
      }
      shape(bb, Lb, Qb, Vb, rb, mb) {
        var Ab, Fb, wb;
        const Xb = null !== (Ab = null === (Fb = Yb.f[rb]) || void 0 === Fb ? void 0 : Fb.name) && void 0 !== Ab ? Ab : "",
          Gb = mb || Xb !== Hb.h ? null !== (wb = (0, Sb.L)(Xb)) && void 0 !== wb ? wb : "water" : function(bb, Lb, Qb, Yb) {
            return kb.some(((Vb, Hb) => {
              let [rb, mb, Ab] = Vb;
              const Fb = ab(bb(Lb + rb, Qb + mb, Yb + Ab), "cryo");
              return null !== Fb && "port" !== Fb.kind && (0, Sb.O)(fb, Fb, ib[Hb])
            })) ? "cryo" : "water"
          }(bb, Lb, Qb, Vb),
          Tb = function(bb, Lb, Qb, Yb) {
            let Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Hb = 0;
            return kb.forEach(((rb, mb) => {
              let [Ab, Fb, wb] = rb;
              const Xb = ab(bb(Lb + Ab, Qb + Fb, Yb + wb), Vb);
              Xb && (0, Sb.O)(fb, Xb, ib[mb]) && (Hb |= 1 << mb)
            })), Hb
          }(bb, Lb, Qb, Vb, Gb),
          lb = mb ? function(bb) {
            var Lb;
            return !0 === (null === (Lb = xb(bb)) || void 0 === Lb ? void 0 : Lb.full)
          }(Xb) : Pb(bb, Lb, Qb, Vb, Gb, Tb);
        return (0, Yb.j)((0, Hb.n)(Gb, Tb, lb))
      }
    }
  },
  40424: (bb, Lb, Qb) => {
    function Yb(bb, Lb) {
      return null === bb || null === Lb ? bb === Lb : bb[0] === Lb[0] && bb[1] === Lb[1] && bb[2] === Lb[2]
    }

    function Vb(bb) {
      return [bb[0] + .5, bb[1] + .5, bb[2] + .5]
    }
    Qb.d(Lb, {
      c: () => Vb,
      g: () => Yb
    })
  },
  41768: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb,
      g: () => Hb
    });
    const Yb = ["Chest", "Loot Chest", "Moonstone Chest"],
      Vb = [{
        name: "Workbench",
        exactMatch: !0
      }, {
        name: "Furnace",
        exactMatch: !0
      }, {
        name: "Artisan Bench",
        exactMatch: !0
      }, {
        name: "Potion Table",
        exactMatch: !0
      }, {
        name: "Salvaging Table",
        exactMatch: !0
      }, {
        name: "Enchanting Table",
        exactMatch: !1
      }];

    function Hb(bb) {
      return Vb.find((Lb => Lb.exactMatch ? bb === Lb.name : bb.includes(Lb.name)))
    }
  },
  40465: (bb, Lb, Qb) => {
    function Yb(bb) {
      return bb.includes("Leaf Bed")
    }

    function Vb(bb) {
      return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
    }

    function Hb(bb) {
      return bb.includes(" Strongbed")
    }

    function Sb(bb) {
      return Yb(bb) || Vb(bb) || Hb(bb)
    }
    Qb.d(Lb, {
      c: () => Sb,
      e: () => Yb,
      i: () => Hb,
      l: () => Vb
    })
  },
  40458: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => mb
    });
    var Yb = Qb(40465),
      Vb = Qb(11506);
    const Hb = [],
      Sb = [],
      rb = [],
      fb = [];
    for (const Ab of Object.keys(Vb.l))(0, Yb.e)(Ab) ? Hb.push(Ab) : (0, Yb.l)(Ab) && Sb.push(Ab), (0, Yb.i)(Ab) && rb.push(Ab), (Ab.includes(" Bed Head") || Ab.includes(" Strongbed Head")) && fb.push(Ab);
    const mb = {
      leafBeds: Hb,
      woolBeds: Sb,
      strongBeds: rb,
      beds: [...Hb, ...Sb, ...rb],
      bedHeads: fb,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42197: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);