export const id = 28;
export const ids = [28];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  41020: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Dt,
      f: () => Yt,
      j: () => Bt,
      m: () => rt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(77),
      Ut = ht(1648),
      Gt = ht(1762),
      et = ht(1646),
      kt = ht(1490),
      mt = ht(1418),
      Tt = ht(41029),
      Ot = ht(1504);

    function rt(tt) {
      const [pt, ht] = (0, At.useState)((() => (0, Tt.l)(tt)));
      return (0, At.useEffect)((() => (ht((0, Tt.l)(tt)), (0, Tt.K)((() => {
        ht((0, Tt.l)(tt))
      })))), [tt]), pt
    }

    function ft(tt, pt) {
      "function" === typeof tt ? tt(pt) : tt && (tt.current = pt)
    }

    function Kt(tt) {
      let {
        tutorial: pt,
        step: ht,
        enabled: Lt = !0
      } = tt;
      const Rt = rt(pt);
      return Lt && Rt === ht
    }

    function it(tt, pt) {
      const ht = (0, Tt.m)(tt),
        Lt = ht.indexOf(pt);
      return !ht.slice(Lt + 1).some((pt => (0, Tt.v)(tt, pt)))
    }

    function qt(tt, pt, ht, Lt) {
      let {
        tutorial: Rt,
        step: At,
        waitForClick: bt = !1,
        onPrevious: Ut
      } = tt;
      const Gt = pt && (0, Tt.u)(Rt, At),
        et = pt && !it(Rt, At),
        mt = bt ? Lt : ht;
      let Ot = null;
      Gt ? Ot = () => {
        null === Ut || void 0 === Ut || Ut(), (0, Tt.q)(Rt, At)
      } : et && (Ot = () => {
        (0, Tt.k)(Rt)
      }), (0, kt.q)("popup", null !== mt && void 0 !== mt ? mt : ht, Ot, pt && null !== mt, null, Gt ? void 0 : "controller:menusSkipTutorial")
    }

    function ot(tt) {
      let {
        tutorial: pt,
        step: ht,
        text: Lt,
        waitForClick: Rt = !1,
        onPrevious: At
      } = tt;
      const {
        t: bt
      } = (0, mt.A)(), Ut = it(pt, ht);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("div", {
          className: "TutorialStepText",
          children: Lt
        }), (0, Ot.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Tt.u)(pt, ht) && (0, Ot.jsx)(Gt.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === At || void 0 === At || At(), (0, Tt.q)(pt, ht)
            },
            children: bt("tutorial:back")
          }), !Rt && (0, Ot.jsx)(Gt.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Tt.f)(ht)
            },
            padDefaultFocus: !0,
            children: bt(Ut ? "tutorial:done" : "tutorial:next")
          }), !Ut && (0, Ot.jsx)(Gt.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Tt.k)(pt)
            },
            children: bt("tutorial:skip")
          })]
        })]
      })
    }
    const It = 6;

    function Qt(tt) {
      let {
        rect: pt,
        margin: ht
      } = tt;
      const Lt = Math.max(0, pt.top - ht),
        Rt = pt.bottom + ht,
        At = Math.max(0, pt.left - ht),
        bt = pt.right + ht;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Lt
          }
        }), (0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Rt,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Lt,
            left: 0,
            width: At,
            height: Rt - Lt
          }
        }), (0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Lt,
            left: bt,
            right: 0,
            height: Rt - Lt
          }
        })]
      })
    }

    function Yt(tt) {
      let {
        target: pt,
        placement: ht,
        boxRef: Lt,
        className: Gt,
        spotlight: kt = !0,
        spotlightMargin: mt = It,
        children: Tt
      } = tt;
      const {
        getArrowProps: rt,
        getTooltipProps: ft,
        setTooltipRef: Kt,
        setTriggerRef: it,
        update: qt
      } = (0, Ut.c)({
        placement: ht,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, mt]
      });
      (0, At.useLayoutEffect)((() => {
        it(pt)
      }), [pt, it]);
      const ot = function(tt, pt) {
        const [ht, Lt] = (0, At.useState)(null);
        return (0, At.useEffect)((() => {
          if (!pt || !tt) return void Lt(null);
          let ht = 0,
            Rt = null;
          const At = () => {
            const pt = tt.getBoundingClientRect();
            Rt && pt.left === Rt.left && pt.top === Rt.top && pt.width === Rt.width && pt.height === Rt.height || (Rt = pt, Lt(pt)), ht = requestAnimationFrame(At)
          };
          return At(), () => {
            cancelAnimationFrame(ht)
          }
        }), [tt, pt]), ht
      }(pt, kt);
      (0, At.useEffect)((() => {
        null === qt || void 0 === qt || qt()
      }), [ot, qt]), (0, At.useEffect)((() => {
        if (kt || !pt || !qt) return;
        const tt = new ResizeObserver((() => {
          qt()
        }));
        return tt.observe(pt), pt.parentElement && tt.observe(pt.parentElement), () => {
          tt.disconnect()
        }
      }), [pt, kt, qt]), (0, At.useEffect)((() => {
        kt && (null === pt || void 0 === pt || pt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [pt, kt]);
      const Yt = (0, At.useCallback)((tt => {
        Kt(tt), Lt && (Lt.current = tt)
      }), [Kt, Lt]);
      return (0, bt.createPortal)((0, Ot.jsxs)(Ot.Fragment, {
        children: [ot && (0, Ot.jsx)(Qt, {
          rect: ot,
          margin: mt
        }), (0, Ot.jsxs)("div", {
          ref: Yt,
          ...ft({
            className: Rt()("tooltip-container SmallTextLight TutorialStep", Gt)
          }),
          children: [Tt, (0, Ot.jsx)("div", {
            ...rt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, et.f)())
    }
    const Bt = (0, At.forwardRef)((function(tt, pt) {
      let {
        placement: ht = "right",
        children: Lt,
        ...Rt
      } = tt;
      const bt = Kt(Rt),
        Ut = (0, At.useRef)(null),
        Gt = (0, At.useRef)(null);
      qt(Rt, bt, Ut, Gt);
      const [et, kt] = (0, At.useState)(null), mt = Lt.ref, Tt = (0, At.useCallback)((tt => {
        Gt.current = tt, kt(tt), ft(pt, tt), ft(mt, tt)
      }), [pt, mt]);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, At.cloneElement)(Lt, {
          ref: Tt
        }), bt && (0, Ot.jsx)(Yt, {
          target: et,
          placement: ht,
          boxRef: Ut,
          children: (0, Ot.jsx)(ot, {
            ...Rt
          })
        })]
      })
    }));

    function Dt(tt) {
      const pt = Kt(tt),
        ht = (0, At.useRef)(null);
      return qt(tt, pt, ht, null), pt ? (0, bt.createPortal)((0, Ot.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ot.jsx)("div", {
          ref: ht,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ot.jsx)(ot, {
            ...tt
          })
        })
      }), (0, et.f)()) : null
    }
  },
  37614: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => et,
      i: () => kt,
      k: () => mt,
      o: () => Tt,
      r: () => ot
    });
    var Lt = ht(64),
      Rt = ht(4547),
      At = ht(4079),
      bt = ht(26),
      Ut = ht(6046);
    const Gt = 8,
      et = "InGameHeaderContainer",
      kt = "TopRightElements",
      mt = "TopRightAlerts";

    function Tt(tt) {
      const [pt] = (0, Rt.c)(), [ht, At] = (0, Lt.useState)(!1);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const pt = document.querySelector(`.${et}`),
          ht = document.querySelector(`.${kt}`),
          Lt = () => {
            const Lt = tt.getBoundingClientRect(),
              Rt = pt ? pt.getBoundingClientRect().right : 0,
              bt = ht ? ht.getBoundingClientRect().left : window.innerWidth,
              Ut = Lt.left < Rt + Gt,
              et = Lt.right > bt - Gt;
            At(Ut || et)
          };
        Lt();
        const Rt = new ResizeObserver(Lt);
        return Rt.observe(tt), pt && Rt.observe(pt), ht && Rt.observe(ht), () => {
          Rt.disconnect()
        }
      }), [tt, pt]), ht
    }
    const Ot = `.InGameUi .${et}`,
      rt = [Ot, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ft = `.InGameUi .${kt}`,
      Kt = `${ft} .${Ut.c}`,
      it = 1e3,
      qt = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function ot(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Rt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ut, et] = (0, Lt.useState)(qt), kt = (0, Lt.useRef)(null);
      return (0, Lt.useLayoutEffect)((() => {
        if (!tt) return;
        const Lt = new ResizeObserver((() => {
          It()
        }));
        Lt.observe(tt), pt && pt !== tt && Lt.observe(pt);
        let Ut = [],
          Tt = null;

        function qt(tt, pt, ht) {
          et((Lt => Lt.top === tt && Lt.bottom === pt && Lt.belowToasts === ht ? Lt : {
            top: tt,
            bottom: pt,
            belowToasts: ht
          }))
        }

        function ot(tt) {
          var ht, Lt;
          const Rt = null !== (ht = null === pt || void 0 === pt || null === (Lt = pt.offsetParent) || void 0 === Lt ? void 0 : Lt.getBoundingClientRect().top) && void 0 !== ht ? ht : 0;
          return Math.ceil(tt + Gt / 2) - Math.round(Rt)
        }

        function It() {
          var pt;
          const At = tt.getBoundingClientRect(),
            bt = Math.ceil(At.bottom),
            et = function() {
              var tt, pt;
              const ht = rt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              Tt = Rt ? document.querySelector(Kt) : null;
              const At = null === (tt = Tt) || void 0 === tt ? void 0 : tt.closest(ft),
                bt = null === (pt = Tt) || void 0 === pt ? void 0 : pt.closest(`.${mt}`),
                Gt = Tt && At && bt ? [...ht, Tt, At, bt] : ht;
              for (const Rt of Gt) Ut.includes(Rt) || Lt.observe(Rt);
              for (const Rt of Ut) Gt.includes(Rt) || Lt.unobserve(Rt);
              return Ut = Gt, ht
            }(),
            kt = function(tt) {
              if (!Tt) return null;
              const pt = Tt.getBoundingClientRect();
              return pt.height <= 0 ? null : Array.from(Tt.querySelectorAll(".NotificationToast")).some((pt => {
                const ht = pt.getBoundingClientRect();
                return ht.width > 0 && tt.left < ht.right + Gt && tt.right > ht.left - Gt
              })) ? ot(pt.bottom) : null
            }(At),
            it = et.filter((tt => {
              const pt = tt.getBoundingClientRect();
              return pt.width > 0 && pt.height > 0 && At.left < pt.right + Gt && At.right > pt.left - Gt
            }));
          if (0 === it.length && !ht) return void qt(null, bt, kt);
          const It = et.find((tt => tt.matches(Ot)));
          qt(ot(Math.max(null !== (pt = null === It || void 0 === It ? void 0 : It.getBoundingClientRect().bottom) && void 0 !== pt ? pt : 0, ...it.map((tt => tt.getBoundingClientRect().bottom)))), bt, kt)
        }
        kt.current = It;
        const Qt = setInterval(It, it);
        It(), window.addEventListener("resize", It);
        const Yt = (0, bt.o)(At.f, It);
        return () => {
          kt.current = null, Lt.disconnect(), clearInterval(Qt), window.removeEventListener("resize", It), Yt()
        }
      }), [tt, pt, ht, Rt]), (0, Lt.useLayoutEffect)((() => {
        var tt;
        null === (tt = kt.current) || void 0 === tt || tt.call(kt)
      }), [Ut.top, Ut.belowToasts]), Ut
    }
  },
  42263: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Tt,
      d: () => Lt,
      e: () => kt,
      g: () => Rt,
      h: () => bt,
      i: () => Ut,
      j: () => Gt,
      n: () => et,
      p: () => At
    });
    const Lt = 1.001,
      Rt = .501,
      At = .025,
      bt = .75,
      Ut = .375,
      Gt = 1 - (1 - bt) / (1 - Ut);

    function et(tt) {
      return tt * (1 - Ut) / (1 - Ut * tt)
    }
    const kt = .08,
      mt = 4;

    function Tt() {
      const tt = Rt,
        pt = At,
        ht = tt - pt / 2,
        Lt = (2 * tt - 2 * pt) / (2 * mt - 1),
        bt = [];
      for (const Rt of [-ht, ht])
        for (const At of [-ht, ht])
          for (let ht = 0; ht < mt; ht++) {
            const Ut = -tt + pt + Lt * (2 * ht + .5);
            bt.push([Lt, pt, pt, Ut, Rt, At]), bt.push([pt, Lt, pt, Rt, Ut, At]), bt.push([pt, pt, Lt, Rt, At, Ut])
          }
      for (const Rt of [-ht, ht])
        for (const tt of [-ht, ht])
          for (const Lt of [-ht, ht]) bt.push([pt, pt, pt, Rt, tt, Lt]);
      return bt
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  42736: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Gt,
      f: () => bt,
      g: () => Ut,
      h: () => et,
      j: () => mt,
      m: () => Tt,
      o: () => kt
    });
    const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Rt = [0, 1, 2, 0, 2, 3],
      At = [4, 5];

    function bt(tt, pt, ht, Lt, Rt) {
      for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
    }

    function Ut(tt, pt, ht, Lt) {
      for (let Rt = 0; Rt < 6; Rt++) Ot(tt, pt, ht, Lt, Rt)
    }

    function Gt(tt, pt, ht, Lt, Rt) {
      for (let At = 0; At < 3; At++) {
        const [bt, Gt] = [(At + 1) % 3, (At + 2) % 3];
        for (const et of [-1, 1])
          for (const kt of [-1, 1]) {
            const mt = [ht[0], ht[1], ht[2]];
            mt[bt] += et * Lt[bt] / 2, mt[Gt] += kt * Lt[Gt] / 2;
            const Tt = [Rt, Rt, Rt];
            Tt[At] = Lt[At] + Rt, Ut(tt, pt, mt, Tt)
          }
      }
    }

    function et(tt, pt, ht, At, bt) {
      for (let Ut = 0; Ut < 6; Ut++)
        for (const Gt of [0, 1]) {
          const [et, kt, mt] = [Gt + 2, Gt + 1, (Gt + 3) % 4], Tt = tt.length / 3;
          for (const [pt, Rt] of [
              [Gt, kt],
              [et, kt],
              [et, mt],
              [Gt, mt]
            ])
            for (let Gt = 0; Gt < 3; Gt++) {
              const et = Lt[3 * (4 * Ut + pt) + Gt],
                kt = Lt[3 * (4 * Ut + Rt) + Gt];
              tt.push((et + (kt - et) * bt) * At / 2 + ht[Gt])
            }
          for (const tt of Rt) pt.push(Tt + tt)
        }
    }

    function kt(tt, pt, ht) {
      const Lt = [pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2]],
        Rt = [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2],
        At = [];
      for (let bt = 0; bt < 3; bt++) {
        const Ut = (bt + 1) % 3,
          Gt = (bt + 2) % 3;
        for (const et of [tt[Ut], pt[Ut]])
          for (const kt of [tt[Gt], pt[Gt]]) {
            const tt = [0, 0, 0],
              pt = [ht, ht, ht];
            tt[bt] = Rt[bt], pt[bt] = Lt[bt] + ht, tt[Ut] = et, tt[Gt] = kt, At.push([tt, pt])
          }
      }
      return At
    }

    function mt(tt, pt, ht) {
      const Lt = pt[0][0],
        Rt = [],
        At = [];
      for (const [bt, Gt] of pt) Ut(Rt, At, [bt[0] - Lt[0], bt[1] - Lt[1], bt[2] - Lt[2]], Gt);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Tt(tt, pt, ht, Lt) {
      const Rt = [],
        At = [];
      for (const [bt, Gt, et, kt, mt, Tt] of pt) Ut(Rt, At, [kt + .5, mt + .5, Tt + .5], [bt, Gt, et]);
      return tt.createGameMesh({
        positions: Rt,
        indices: At
      }, ht, Lt)
    }

    function Ot(tt, pt, ht, At, bt) {
      let [Ut, Gt, et] = ht, [kt, mt, Tt] = At;
      const Ot = tt.length / 3;
      for (let Rt = 4 * bt; Rt < 4 * bt + 4; Rt++) tt.push(Lt[3 * Rt] * kt / 2 + Ut, Lt[3 * Rt + 1] * mt / 2 + Gt, Lt[3 * Rt + 2] * Tt / 2 + et);
      for (const Lt of Rt) pt.push(Ot + Lt)
    }
  },
  44010: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Ut,
      f: () => Gt,
      i: () => bt,
      k: () => et,
      n: () => kt
    });
    var Lt = ht(44015),
      Rt = ht(42736);
    const At = .35,
      bt = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ut = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Gt = [.95, .2, .15];
    class et {
      constructor() {
        this.groups = []
      }
      add(tt, pt, ht, Rt, At) {
        let bt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Lt.c;
        for (const Lt of this.groups)
          if (Tt(Lt, Rt, At)) return Lt.cells.push(tt, pt, ht), void Lt.boxes.push(bt);
        this.groups.push({
          rgb: Rt,
          look: At,
          cells: [tt, pt, ht],
          boxes: [bt]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class kt {
      constructor(tt) {
        this.api = tt, this.shown = []
      }
      show(tt) {
        const pt = [];
        for (const ht of tt) {
          const tt = this.shown.findIndex((tt => {
            let {
              group: pt
            } = tt;
            return Tt(pt, ht.rgb, ht.look) && Ot(pt, ht)
          })); - 1 === tt ? pt.push(this.build(ht)) : (pt.push(this.shown[tt]), this.shown.splice(tt, 1))
        }
        this.dispose(), this.shown = pt
      }
      dispose() {
        for (const {
            meshes: tt
          }
          of this.shown)
          for (const pt of tt) this.api.disposeGameMesh(pt);
        this.shown = []
      }
      build(tt) {
        const {
          rgb: pt,
          look: ht,
          boxes: Lt
        } = tt, bt = [pt[0] + (1 - pt[0]) * At, pt[1] + (1 - pt[1]) * At, pt[2] + (1 - pt[2]) * At], Ut = [this.buildMesh(tt.cells, pt, ht.alpha, ((tt, pt, Rt, At) => {
          mt(tt, pt, Rt, Lt[At], ht.size, !1)
        })), this.buildMesh(tt.cells, bt, ht.alpha, ((tt, pt, Rt, At) => {
          mt(tt, pt, Rt, Lt[At], ht.size, !0)
        }))];
        return ht.crossed && Ut.push(this.buildMesh(tt.cells, pt, .9, ((tt, pt, Lt) => {
          (0, Rt.h)(tt, pt, Lt, ht.size + .01, .12)
        }))), {
          group: tt,
          meshes: Ut
        }
      }
      buildMesh(tt, pt, ht, Lt) {
        const Rt = [tt[0], tt[1], tt[2]],
          At = [],
          bt = [];
        for (let Ut = 0; Ut < tt.length; Ut += 3) Lt(At, bt, [tt[Ut] - Rt[0] + .5, tt[Ut + 1] - Rt[1] + .5, tt[Ut + 2] - Rt[2] + .5], Ut / 3);
        return this.api.createGameMesh({
          positions: At,
          indices: bt
        }, {
          rgb: [pt[0], pt[1], pt[2]],
          alpha: ht
        }, Rt)
      }
    }

    function mt(tt, pt, ht, Lt, At, bt) {
      for (let Ut = 0; Ut < Lt.length; Ut += 6) {
        const Gt = [0, 0, 0],
          et = [0, 0, 0];
        for (let tt = 0; tt < 3; tt++) Gt[tt] = ht[tt] + ((Lt[Ut + tt] + Lt[Ut + tt + 3]) / 2 - .5) * At, et[tt] = (Lt[Ut + tt + 3] - Lt[Ut + tt]) * At;
        (0, Rt.f)(tt, pt, Gt, et, bt)
      }
    }

    function Tt(tt, pt, ht) {
      return tt.rgb[0] === pt[0] && tt.rgb[1] === pt[1] && tt.rgb[2] === pt[2] && tt.look === ht
    }

    function Ot(tt, pt) {
      if (tt.cells.length !== pt.cells.length) return !1;
      for (let ht = 0; ht < tt.cells.length; ht++)
        if (tt.cells[ht] !== pt.cells[ht]) return !1;
      return tt.boxes.every(((tt, ht) => tt === pt.boxes[ht]))
    }
  },
  44020: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => KL
    });
    const Lt = [0, 90, 180, 270],
      Rt = "plotsBlueprintRequest";
    var At = ht(64),
      bt = ht(3981),
      Ut = ht(22),
      Gt = ht(1760),
      et = ht(2363),
      kt = ht(1418),
      mt = ht(1330),
      Tt = ht.n(mt),
      Ot = ht(1982),
      rt = ht(44025),
      ft = ht(40774),
      Kt = ht(1679),
      it = ht(2509),
      qt = ht(2357),
      ot = ht(5796),
      It = ht(2169);

    function Qt() {}
    const Yt = (0, At.createContext)({
      hint: null,
      journalRef: Qt,
      placementCardRef: Qt,
      buildRef: Qt
    });
    var Bt = ht(26);
    const Dt = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Mt = {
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
      Ct = ["small", "medium", "large"].flatMap((tt => Dt.flat().filter((pt => Mt[pt].tier === tt))));

    function jt(tt) {
      return Mt[tt]
    }
    const lt = new Map(Dt.flatMap((tt => tt.slice(1).map(((pt, ht) => [pt, tt[ht]])))));

    function Xt(tt) {
      var pt;
      return null !== (pt = lt.get(tt)) && void 0 !== pt ? pt : null
    }
    const st = {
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

    function dt(tt, pt) {
      const ht = new Set(tt),
        Lt = function(tt) {
          const pt = new Set(tt);
          return new Set(Ct.filter((tt => {
            const ht = Xt(tt);
            return null === ht || pt.has(ht)
          })))
        }(ht);
      return Ct.map((tt => {
        const Rt = tt === pt;
        if (ht.has(tt)) return {
          id: tt,
          active: Rt,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const At = st[tt],
          bt = void 0 === At || At.firstBuild && ht.size > 0 ? null : At.key;
        return Lt.has(tt) ? {
          id: tt,
          active: Rt,
          note: bt,
          state: "open",
          unlockedBy: null
        } : {
          id: tt,
          active: Rt,
          note: bt,
          state: "locked",
          unlockedBy: Xt(tt)
        }
      }))
    }
    const Wt = "plotsJournalChanged";
    class ut {
      constructor(tt, pt) {
        this.api = tt, this.placement = pt, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Km(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = tt => {
          this.placement.start(tt), (0, bt.i)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Rt, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      dm(tt) {
        let [, pt, ht] = tt;
        this.pages = dt(pt, ht), Bt.m.bm(Wt, this.pages, !0)
      }
      openFromServer(tt) {
        let [, pt] = tt;
        this.openRequested = pt, this.Pm()
      }
      Pm() {
        const tt = this.openRequested;
        null === tt || Ut.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Ot.q)() || (0, It.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = tt, (0, bt.x)()))
      }
      Km(tt) {
        this.reported.has(tt) || (this.reported.add(tt), this.api.sendMessageToServer(Rt, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: tt
        }))
      }
    }
    var Pt = ht(1504);
    const gt = "KeyJ";

    function Ft(tt) {
      let {
        journal: pt
      } = tt;
      const ht = (0, Gt.i)(Wt, pt.getPages()),
        {
          isTouchScreen: Lt
        } = (0, Ut.l)(["isTouchScreen"]),
        {
          t: Rt
        } = (0, kt.A)(),
        et = (0, At.useContext)(Yt),
        mt = null !== ht;
      return (0, At.useEffect)((() => mt ? (0, rt.c)(gt) : void 0), [mt]), (0, ot.e)((tt => mt && tt.code === gt && !tt.repeat && !(0, It.isTypingInInput)()), (tt => {
        (0, Ot.Q)(tt, !0, bt.x)
      })), null === ht ? null : (0, Pt.jsx)(ft.i, {
        placement: "topRight",
        children: (0, Pt.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Pt.jsxs)("button", {
            ref: et.journalRef,
            type: "button",
            className: Tt()("PlotsJournalButton SmallTextBold", {
              Touch: Lt
            }),
            onClick: bt.x,
            children: [(0, Pt.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Pt.jsx)(it.e, {
                itemName: "Book",
                amount: 0
              })
            }), Rt("plotsGame:journalButton"), !Lt && (0, Pt.jsx)(qt.e, {
              className: "PlotsJournalButtonKey",
              keyCode: gt
            }), "openJournal" === et.hint && (0, Pt.jsx)(Kt.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var nt = ht(11932);
    const vt = [0, 90, 180, 270],
      Zt = /^(meta\|rot\d)\|([lrud]+)$/,
      yt = "nesw",
      Nt = /^meta\|([nesw]*)\|?(Stacked)?$/,
      wt = function(tt) {
        const pt = new WeakMap;
        return (ht, Lt) => {
          let Rt = pt.get(ht);
          return void 0 === Rt && (Rt = tt(ht, Lt), pt.set(ht, Rt)), Rt
        }
      }((tt => new xt(tt)));
    class xt {
      constructor(tt) {
        this.blockMetadata = tt, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const pt = new Set(Object.keys(tt).map((pt => tt[pt].id)));
        pt.add(0), this.maxBlockId = Math.max(...pt)
      }
      static
      for (tt) {
        return wt(tt)
      }
      getBlockIdMapping(tt, pt) {
        const ht = this.getBlockIdMappingKey(tt, pt);
        let Lt = this.blockIdMappings.get(ht);
        return void 0 === Lt && vt.includes(tt) && (Lt = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, tt, pt), this.blockIdMappings.set(ht, Lt)), Lt
      }
      turnBlockId(tt, pt, ht) {
        return this.mapBlockId(this.blockMetadata[tt], pt, this.getRotationMapping(pt, ht), ht)
      }
      getBlockIdMappingKey(tt, pt) {
        return `r${tt}|m${Number(pt)}`
      }
      createBlockIdMapping(tt, pt, ht, Lt) {
        const Rt = new Uint16Array(pt + 1),
          At = this.getRotationMapping(ht, Lt);
        for (const bt in tt) {
          const pt = tt[bt];
          Rt[pt.id] = this.mapBlockId(pt, ht, At, Lt)
        }
        return Rt
      }
      getRotationMapping(tt, pt) {
        const ht = Math.round(tt / 90),
          Lt = new Uint8Array(4);
        for (let Rt = 0; Rt < 4; Rt++) Lt[Rt] = (4 + Rt - ht) % 4;
        if (pt) {
          let tt = Lt[0];
          Lt[0] = Lt[1], Lt[1] = tt, tt = Lt[2], Lt[2] = Lt[3], Lt[3] = tt
        }
        return Lt
      }
      mapBlockId(tt, pt, ht, Lt) {
        var Rt;
        const {
          blockMetadata: At
        } = this, bt = Math.round(pt / 90), {
          id: Ut,
          meta: Gt
        } = tt, {
          rot: et,
          rootName: kt,
          metaStr: mt
        } = Gt;
        let Tt;
        const [, Ot, rt] = null !== (Rt = Nt.exec(mt)) && void 0 !== Rt ? Rt : [];
        if (void 0 !== Ot) {
          var ft, Kt;
          Tt = null !== (ft = null === (Kt = At[`${kt}|meta|${[yt.split("").filter(((tt,pt)=>Ot.split("").some((tt=>{const ht=yt.indexOf(tt);return((Lt?3-ht:ht)+bt)%4===pt})))).join(""),rt].filter(Boolean).join("|")}`]) || void 0 === Kt ? void 0 : Kt.id) && void 0 !== ft ? ft : Ut
        } else if (null === et) Tt = Ut;
        else {
          var it, qt;
          const tt = ht[et - 1] + 1;
          let pt = mt.replace(`rot${et}`, `rot${tt}`);
          Lt && Gt.stairsCorner && (pt = pt.replace(/(Left|Right)$/, (tt => "Left" === tt ? "Right" : "Left"))), Lt && "Chest" === kt && (pt = pt.replace(/\|(left|right)$/, ((tt, pt) => "left" === pt ? "|right" : "|left")));
          const Rt = Zt.exec(pt);
          if (Lt && null !== Rt) {
            const tt = "lrud".split("").filter((tt => Rt[2].includes("l" === tt ? "r" : "r" === tt ? "l" : tt)));
            pt = `${Rt[1]}|${tt.join("")}`
          }
          const bt = `${kt}|${pt}`;
          if (Tt = null !== (it = null === (qt = At[bt]) || void 0 === qt ? void 0 : qt.id) && void 0 !== it ? it : null, null === Tt) {
            const tt = At[kt];
            Tt = tt.rootMetaDesc === bt ? tt.id : Ut
          }
        }
        return Tt
      }
    }

    function Ht(tt, pt, ht) {
      let {
        xRotationMappedOrigin: Lt,
        shouldSwapXZ: Rt
      } = ht;
      const At = Rt ? pt : tt;
      return null === Lt ? At : Lt - At
    }

    function Vt(tt, pt, ht) {
      let {
        zRotationMappedOrigin: Lt,
        shouldSwapXZ: Rt
      } = ht;
      const At = Rt ? tt : pt;
      return null === Lt ? At : Lt - At
    }
    const ct = {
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
      zt = new Map;

    function Et(tt, pt) {
      const ht = `${tt}|${pt}`;
      let Lt = zt.get(ht);
      if (void 0 === Lt) {
        const {
          size: Rt,
          palette: At,
          layers: bt
        } = ct[tt], Ut = 90 === pt || 270 === pt, [Gt, et] = Ut ? [Rt[2], Rt[0]] : [Rt[0], Rt[2]], kt = function(tt, pt, ht) {
          let Lt = null,
            Rt = null,
            At = !1;
          switch (tt) {
            case 0:
              break;
            case 90:
              Lt = pt - 1, At = !0;
              break;
            case 180:
              Lt = pt - 1, Rt = ht - 1;
              break;
            case 270:
              Rt = ht - 1, At = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${tt}`)
          }
          return {
            xRotationMappedOrigin: Lt,
            zRotationMappedOrigin: Rt,
            shouldSwapXZ: At
          }
        }(pt, Gt, et), mt = xt.for(nt.g), Tt = At.map((tt => (0, nt.d)(mt.turnBlockId((0, nt.h)(tt), pt, !1)))), Ot = [];
        bt.forEach(((tt, pt) => {
          tt.split(" ").forEach(((tt, ht) => {
            for (let Lt = 0; Lt < tt.length; Lt++)
              if ("." !== tt[Lt]) {
                const Rt = [Ht(Lt, ht, kt), pt, Vt(Lt, ht, kt)];
                Ot.push({
                  offset: Rt,
                  block: Tt[tt.charCodeAt(Lt) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Lt = {
          size: [Gt, Rt[1], et],
          cells: Ot
        }, zt.set(ht, Lt)
      }
      return Lt
    }
    const St = "plotsBuildProgressChanged",
      Jt = new Map;

    function tp(tt, pt, ht) {
      let Lt = 0,
        Rt = 0;
      return function(tt) {
        let pt = Jt.get(tt);
        if (void 0 === pt) {
          const Lt = [];
          for (const {
              offset: pt
            }
            of Et(tt, 0).cells) {
            var ht;
            Lt[pt[1]] = (null !== (ht = Lt[pt[1]]) && void 0 !== ht ? ht : 0) + 1
          }
          pt = Lt, Jt.set(tt, pt)
        }
        return pt
      }(tt).forEach(((tt, ht) => {
        Lt += tt, ht > pt && (Rt += tt)
      })), {
        id: tt,
        filled: Lt - Rt - ht,
        total: Lt
      }
    }
    class pp {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(tt) {
        this.shown = tt, this.topOpen = 0, null === tt && this.bm(null)
      }
      update(tt, pt, ht) {
        const Lt = this.shown;
        null !== Lt && (tt >= pt && (this.topOpen = ht), this.bm(tp(Lt.id, pt - Lt.y, tt >= pt ? ht : this.topOpen + ht)))
      }
      bm(tt) {
        const pt = this.progress;
        (null === tt || void 0 === tt ? void 0 : tt.id) === (null === pt || void 0 === pt ? void 0 : pt.id) && (null === tt || void 0 === tt ? void 0 : tt.filled) === (null === pt || void 0 === pt ? void 0 : pt.filled) && (null === tt || void 0 === tt ? void 0 : tt.total) === (null === pt || void 0 === pt ? void 0 : pt.total) || (this.progress = tt, Bt.m.bm(St, tt, !0))
      }
    }
    const hp = "plotsPlotChanged",
      Lp = "plotsGuideChanged",
      Rp = "plotsGuideDone";
    class Ap {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(tt) {
        this.plot = tt, Bt.m.bm(hp, tt, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(tt) {
        this.guide = tt, Bt.m.bm(Lp, tt, !0)
      }
      receiveGuideDone() {
        Bt.m.bm(Rp, void 0, !0)
      }
    }
    var bp = ht(1490),
      Up = ht(42796),
      Gp = ht(41020),
      ep = ht(1790);

    function kp(tt) {
      let {
        onSkip: pt,
        className: ht
      } = tt;
      const {
        t: Lt
      } = (0, kt.A)();
      return (0, Pt.jsx)("button", {
        type: "button",
        className: Tt()("PlotsGuideSkipButton", ht),
        ...(0, ep.g)(pt, "pointerup"),
        children: Lt("tutorial:skip")
      })
    }

    function mp(tt) {
      let {
        target: pt,
        placement: ht,
        spotlight: Lt = null,
        children: Rt
      } = tt;
      const {
        t: bt
      } = (0, kt.A)(), Ut = (0, At.useRef)(pt);
      return Ut.current = pt, (0, bp.q)("popup", Ut, null === Lt ? null : Lt.onSkip, null !== Lt, null, "controller:menusSkipTutorial"), (0, Pt.jsxs)(Gp.f, {
        target: pt,
        placement: ht,
        className: Tt()("PlotsGuideBubble", {
          Passive: null === Lt
        }),
        spotlight: null !== Lt,
        spotlightMargin: 30,
        children: [(0, Pt.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Pt.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Up,
            alt: "",
            draggable: !1
          }), (0, Pt.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: bt("plotsGame:maverickName")
          }), null !== Lt && (0, Pt.jsx)(kp, {
            onSkip: Lt.onSkip
          })]
        }), (0, Pt.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Rt
        })]
      })
    }

    function Tp(tt) {
      let {
        className: pt,
        icon: ht,
        title: Lt,
        children: Rt
      } = tt;
      return (0, Pt.jsxs)("div", {
        className: Tt()("PlotsCard", pt),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Pt.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Pt.jsx)(Kt.e, {
            name: ht
          })
        }), (0, Pt.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Pt.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Lt
          }), Rt]
        })]
      })
    }

    function Op(tt) {
      let {
        progress: pt,
        goal: ht
      } = tt;
      const Lt = Math.min(pt, ht);
      return (0, Pt.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Pt.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ht,
          "aria-valuenow": Lt,
          children: (0, Pt.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Lt/ht})`
            }
          })
        }), (0, Pt.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Lt, "/", ht]
        })]
      })
    }

    function rp(tt) {
      let {
        progress: pt,
        guide: ht
      } = tt;
      const {
        t: Lt
      } = (0, kt.A)(), {
        isTouchScreen: Rt
      } = (0, Ut.l)(["isTouchScreen"]), At = pt.filled < 5;
      return (0, Pt.jsxs)(Pt.Fragment, {
        children: [(At || pt.total - pt.filled <= 5) && (0, Pt.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Pt.jsx)("div", {
            ref: ht.bindHand,
            className: "PlotsGuideHand",
            children: (0, Pt.jsx)(Kt.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Pt.jsx)(ft.i, {
          placement: "bottom",
          children: (0, Pt.jsxs)(Tp, {
            icon: "hammer",
            title: Lt(jt(pt.id).displayName.translationKey),
            children: [At && (0, Pt.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Rt ? Lt("plotsGame:guideBuildTouch") : fp(Lt)
            }), (0, Pt.jsx)(Op, {
              progress: pt.filled,
              goal: pt.total
            })]
          })
        })]
      })
    }

    function fp(tt) {
      const pt = et.v["alt-fire"][0];
      return "Mouse3" === pt ? tt("plotsGame:guideBuildRightClick") : tt("plotsGame:guideBuildKeys", {
        key: (0, et.n)(pt)
      })
    }

    function Kp() {
      return (0, Pt.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Pt.jsx)(Kt.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var ip = ht(1516),
      qp = ht(4837),
      op = ht(42693),
      Ip = ht(42622),
      Qp = ht(42380),
      Yp = ht(41068),
      Bp = ht(11969),
      Dp = ht(11987),
      Mp = ht(432),
      Cp = ht(42006);
    const jp = new Map([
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
      lp = [...Yp.e.blockRemoveActionRoots, ...Qp.d, ...Bp.k, "Board", "Code Block", "Custom Lobby Block"],
      Xp = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let sp = null;

    function dp() {
      return sp ??= function() {
        const tt = Wp(),
          pt = Math.max(...tt.map((tt => nt.g[tt].id))) + 1,
          ht = new Int32Array(pt),
          Lt = new Int32Array(pt),
          Rt = new Uint8Array(pt).fill(1),
          At = new Uint8Array(pt),
          bt = new Uint8Array(pt),
          Ut = new Array(pt).fill("Air"),
          Gt = new Map,
          et = tt => {
            let pt = Gt.get(tt);
            return void 0 === pt && (pt = Gt.size + 1, Gt.set(tt, pt)), pt
          },
          kt = new Set(lp);
        for (const Tt of tt) {
          var mt;
          const {
            id: tt,
            meta: pt,
            altActionable: Gt,
            canBePlacedOver: Ot
          } = nt.g[Tt];
          ht[tt] = et(Pp(Tt));
          const rt = pt.stairsCorner;
          if (null === rt) Lt[tt] = ht[tt];
          else {
            const ht = rt.endsWith("Right");
            Lt[tt] = et(`${pt.rootName}|rot${ht?pt.rot%4+1:pt.rot}|${pt.halfblockPlacement}|${rt.replace("Right","Left")}`)
          }
          Rt[tt] = Ot ? 1 : 0, At[tt] = Gt || null !== pt.open || Tt in Cp.d || kt.has(pt.rootName) || void 0 !== (0, Qp.g)(pt.rootName) ? 1 : 0;
          const {
            rootName: ft
          } = pt;
          bt[tt] = null !== pt.open || Qp.d.includes(ft) || ft.includes("Bookshelf") || ft.includes("Mailbox") ? 1 : 0, Ut[tt] = null !== (mt = (0, Ip.e)(tt)) && void 0 !== mt ? mt : ft
        }
        return {
          kinds: ht,
          shapes: Lt,
          empty: Rt,
          inUse: At,
          ownAltActionMessage: bt,
          placingItems: Ut
        }
      }(), sp
    }

    function Wp() {
      return Object.keys(nt.g).filter((tt => nt.g[tt].name === tt))
    }

    function Pp(tt) {
      var pt;
      const ht = nt.g[tt],
        {
          rootName: Lt,
          rot: Rt
        } = ht.meta,
        [, ...At] = (null !== (pt = ht.rootMetaDesc) && void 0 !== pt ? pt : tt).split("|"),
        bt = At.filter((tt => !("meta" === tt || Xp.test(tt) || (0, Dp.G)(ht) && /^[nesw]+$/.test(tt) || "single" === tt && !0 === nt.g[Lt].connectedTexture || Bp.k.includes(Lt) && /^[lrud]+$/.test(tt) || Mp.H.includes(Lt) && /^(left|right)$/.test(tt))));
      return [Lt, ...bt].map((tt => "fenceGate" === ht.model && tt === `rot${Rt}` ? "rot" + ((Rt - 1) % 2 + 1) : tt)).join("|")
    }

    function gp(tt, pt) {
      const {
        kinds: ht,
        shapes: Lt
      } = dp();
      return ht[tt] === ht[pt] || Lt[tt] === Lt[pt]
    }

    function Fp(tt) {
      return 1 === dp().empty[tt]
    }

    function np(tt) {
      return dp().placingItems[tt]
    }

    function vp(tt) {
      return jp.get(nt.g[tt].meta.rootName)
    }
    var Zp = ht(44015),
      yp = ht(864);
    class Np {
      constructor(tt) {
        this.api = tt, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(tt) {
        const pt = yp.e.Bm;
        this.chunks = [];
        for (let ht = 0; ht < tt.length; ht += 3) {
          const Lt = Math.floor(tt[ht] / pt),
            Rt = Math.floor(tt[ht + 1] / pt),
            At = Math.floor(tt[ht + 2] / pt);
          this.watches(Lt, Rt, At) || this.chunks.push(Lt, Rt, At)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const tt = performance.now();
        if (tt - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = tt;
        let pt = !1;
        for (let ht = 0; ht < this.chunks.length; ht += 3) {
          const tt = this.api.getChunkVersion(this.chunks[ht], this.chunks[ht + 1], this.chunks[ht + 2]);
          this.versions[ht / 3] !== tt && (this.versions[ht / 3] = tt, pt = !0)
        }
        return pt
      }
      watches(tt, pt, ht) {
        for (let Lt = 0; Lt < this.chunks.length; Lt += 3)
          if (this.chunks[Lt] === tt && this.chunks[Lt + 1] === pt && this.chunks[Lt + 2] === ht) return !0;
        return !1
      }
    }
    var wp = ht(44010);

    function xp(tt, pt, ht, Lt, Rt) {
      if (!tt.isBlockInLoadedChunk(pt, Lt - 6, ht) || !tt.isBlockInLoadedChunk(pt, Lt + 6 + Rt, ht) || !tt.canModifyBlockAt(pt, Lt, ht)) return NaN;
      let At = Lt - 1;
      if (0 !== tt.getBlockId(pt, At, ht)) {
        for (; At < Lt + 6 && 0 !== tt.getBlockId(pt, At + 1, ht);) At++;
        return At
      }
      for (; At > Lt - 6;)
        if (At--, 0 !== tt.getBlockId(pt, At, ht)) return At;
      return NaN
    }

    function Hp(tt, pt, ht, Lt, Rt) {
      let At = 0;
      for (let bt = Lt + 1; bt <= Lt + Rt; bt++) 0 !== tt.getBlockId(pt, bt, ht) && At++;
      return At
    }

    function Vp(tt) {
      const pt = new Map;
      for (const bt of tt) {
        var ht;
        if (Number.isNaN(bt)) return null;
        pt.set(bt, (null !== (ht = pt.get(bt)) && void 0 !== ht ? ht : 0) + 1)
      }
      let Lt = NaN,
        Rt = 0;
      for (const [bt, Ut] of pt)(Ut > Rt || Ut === Rt && bt < Lt) && (Lt = bt, Rt = Ut);
      let At = 0;
      for (const bt of tt) At += Math.abs(bt - Lt);
      return At
    }

    function cp(tt, pt, ht, Lt) {
      const {
        eye: Rt,
        forward: At,
        tanHalfFovX: bt,
        tanHalfFovY: Ut
      } = tt, [Gt, et] = function(tt) {
        let [pt, ht, Lt] = tt;
        const Rt = Math.hypot(pt, Lt),
          [At, bt] = [Lt / Rt, -pt / Rt];
        return [
          [At, 0, bt],
          [ht * bt, Lt * At - pt * bt, -ht * At]
        ]
      }(At), [kt, mt] = [pt * bt, ht * Ut], Tt = At[0] + kt * Gt[0] + mt * et[0], Ot = At[1] + mt * et[1], rt = At[2] + kt * Gt[2] + mt * et[2], ft = (Lt - Rt[1]) / Ot;
      return ft > 0 && ft < 1 / 0 ? [Rt[0] + ft * Tt, Rt[2] + ft * rt] : null
    }
    const zp = "plotsBlueprintPlacementChanged",
      ap = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Ep {
      constructor(tt, pt) {
        this.api = tt, this.localPlayerId = pt, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = tt => {
          var pt, ht, Lt, At;
          const bt = null !== (pt = null === (ht = this.placing) || void 0 === ht ? void 0 : ht.rotation) && void 0 !== pt ? pt : 0,
            {
              size: Ut
            } = Et(tt, bt),
            Gt = this.api.EY(this.localPlayerId),
            [et, kt] = null !== (Lt = null !== (At = function(tt, pt, ht, Lt) {
              const [Rt, At, bt] = pt, [Ut, Gt, et] = [Math.floor(ht[0]), Math.floor(ht[1]), Math.floor(ht[2])], kt = 6 + Math.max(Rt, bt) / 2, [mt, Tt] = [Math.ceil(kt + Rt / 2), Math.ceil(kt + bt / 2)], [Ot, rt] = [Ut - mt, et - Tt], [ft, Kt] = [2 * mt + 1, 2 * Tt + 1], it = new Float64Array(ft * Kt), qt = new Uint16Array(ft * Kt);
              for (let Bt = 0; Bt < ft; Bt++)
                for (let pt = 0; pt < Kt; pt++) {
                  const ht = xp(tt, Ot + Bt, rt + pt, Gt, At);
                  it[Bt * Kt + pt] = ht, Number.isNaN(ht) || (qt[Bt * Kt + pt] = Hp(tt, Ot + Bt, rt + pt, ht, At))
                }
              const ot = Math.hypot(Lt[0], Lt[2]),
                It = [];
              let Qt = null,
                Yt = 1 / 0;
              for (let Bt = 0; Bt + Rt <= ft; Bt++)
                for (let tt = 0; tt + bt <= Kt; tt++) {
                  const [pt, At] = [Ot + Bt, rt + tt], [Gt, mt] = [pt + Rt / 2 - ht[0], At + bt / 2 - ht[2]], Tt = Math.hypot(Gt, mt);
                  if (Tt > kt || Ut >= pt - 2 && Ut < pt + Rt + 2 && et >= At - 2 && et < At + bt + 2) continue;
                  It.length = 0;
                  let ft = 0;
                  for (let ht = 0; ht < Rt; ht++)
                    for (let pt = 0; pt < bt; pt++) It.push(it[(Bt + ht) * Kt + tt + pt]), ft += qt[(Bt + ht) * Kt + tt + pt];
                  const Dt = Vp(It);
                  if (null === Dt) continue;
                  const Mt = Tt + 3 * (Dt + ft) + (1 - (0 === ot ? 1 : (Gt * Lt[0] + mt * Lt[2]) / (Tt * ot))) / 2 * 6;
                  Mt < Yt && (Yt = Mt, Qt = [pt, At])
                }
              return Qt
            }(this.api, Ut, Gt, this.camera.forward)) && void 0 !== At ? At : this.cornerOnTarget(Ut)) && void 0 !== Lt ? Lt : [Math.floor(Gt[0]) + 2, Math.floor(Gt[2])];
          this.placing = {
            id: tt,
            rotation: bt,
            corner: [et, this.playerLevel(), kt],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Rt, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: tt,
            rotation: pt,
            corner: ht
          } = this.placing, Rt = Lt[(Lt.indexOf(pt) + 1) % Lt.length], [At, , bt] = Et(tt, pt).size, [Ut, , Gt] = Et(tt, Rt).size;
          this.moveTo(ht[0] + Math.floor(At / 2) - Math.floor(Ut / 2), ht[2] + Math.floor(bt / 2) - Math.floor(Gt / 2), Rt)
        }, this.hoverAt = (tt, pt) => {
          this.placing.hover = [tt, pt], this.moveCentreTo(this.camera, tt, pt)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (tt, pt) => {
          const ht = this.placing,
            {
              eye: Lt,
              forward: Rt,
              tanHalfFovX: At,
              tanHalfFovY: bt
            } = this.camera,
            Ut = {
              eye: [Lt[0], Lt[1], Lt[2]],
              forward: [Rt[0], Rt[1], Rt[2]],
              tanHalfFovX: At,
              tanHalfFovY: bt
            },
            Gt = ht.corner[1],
            et = cp(Ut, tt, pt, Gt);
          ht.hover = null, ht.drag = et && {
            view: Ut,
            ground: et,
            corner: [ht.corner[0], ht.corner[2]],
            level: Gt
          }
        }, this.dragTo = (tt, pt) => {
          const ht = this.placing.drag,
            Lt = ht && cp(ht.view, tt, pt, ht.level);
          null !== ht && null !== Lt && this.moveTo(ht.corner[0] + Math.round(Lt[0] - ht.ground[0]), ht.corner[1] + Math.round(Lt[1] - ht.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const tt = this.view;
          tt.waiting || (tt.blocked ? this.bm({
            ...tt,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const tt = this.placing,
            {
              id: pt,
              rotation: ht,
              corner: Lt
            } = tt;
          this.api.sendMessageToServer(Rt, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: pt,
            plotsCornerX: Lt[0],
            plotsCornerY: Lt[1],
            plotsCornerZ: Lt[2],
            plotsRotation: ht
          }), tt.sent = {
            atMs: performance.now(),
            corner: [...Lt],
            rotation: ht,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Rt, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Np(tt), this.meshes = new wp.n(tt)
      }
      getView() {
        return this.view
      }
      Pm() {
        const tt = this.placing;
        null !== tt && (null !== tt.sent && !tt.sent.timedOut && performance.now() - tt.sent.atMs > op.b ? (tt.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(tt) || this.chunkWatch.changed() || this.view.settled !== Sp(tt, this.view.blocked)) && this.update())
      }
      afterRender(tt) {
        ! function(tt, pt) {
          for (let ht = 0; ht < 3; ht++) pt.eye[ht] = tt.cameraPosition[ht], pt.forward[ht] = tt.cameraDirection[ht];
          pt.tanHalfFovX = tt.tanHalfFovX, pt.tanHalfFovY = tt.tanHalfFovY
        }(tt, this.camera);
        const pt = this.placing;
        null !== pt && null !== pt.hover && this.moveCentreTo(this.camera, pt.hover[0], pt.hover[1])
      }
      dm(tt) {
        const pt = this.placing;
        if (null === pt || null === pt.sent || "active" !== tt[0]) return;
        const {
          sent: ht
        } = pt, [, Lt, Rt, At, bt, Ut, Gt] = tt;
        Rt && Lt === pt.id && Gt === ht.rotation && At === ht.corner[0] && bt === ht.corner[1] && Ut === ht.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(tt) {
        let [pt, , ht] = tt;
        const Lt = this.api.getTargetedBlock();
        if (null === Lt) return null;
        const [Rt, , At] = Lt.position;
        return [Rt - Math.floor(pt / 2), At - Math.floor(ht / 2)]
      }
      playerLevel() {
        var tt;
        const [pt, ht, Lt] = this.api.EY(this.localPlayerId);
        if (null !== (tt = this.api.getLocalPlayerMovement()) && void 0 !== tt && tt.onGround) return Math.ceil(ht - .01);
        const [Rt, At, bt] = [Math.floor(pt), Math.floor(ht), Math.floor(Lt)];
        for (let Ut = At; Ut >= At - 2; Ut--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Rt, Ut, bt))) return Ut + 1;
        return At
      }
      followPlayerLevel(tt) {
        if (Jp(tt)) return !1;
        const pt = this.playerLevel();
        return pt !== tt.corner[1] && (tt.corner[1] = pt, !0)
      }
      moveCentreTo(tt, pt, ht) {
        const Lt = this.placing,
          Rt = cp(tt, pt, ht, Lt.corner[1]);
        if (null !== Rt) {
          const [tt, , pt] = Et(Lt.id, Lt.rotation).size;
          this.moveTo(Math.round(Rt[0] - tt / 2), Math.round(Rt[1] - pt / 2))
        }
      }
      moveTo(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Lt = this.placing;
        if (Jp(Lt)) return;
        const [Rt, At, bt] = Lt.corner;
        if (this.centreOnPlot(Rt, bt) && !this.centreOnPlot(tt, pt, ht))
          if (this.centreOnPlot(tt, bt, ht)) pt = bt;
          else {
            if (!this.centreOnPlot(Rt, pt, ht)) return;
            tt = Rt
          } tt === Rt && pt === bt && ht === Lt.rotation || (Lt.rotation = ht, Lt.corner = [tt, At, pt], Lt.moved = !0, Lt.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(tt, pt) {
        let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Lt,
          corner: Rt
        } = this.placing, [At, , bt] = Et(Lt, ht).size;
        return this.api.canModifyBlockAt(tt + Math.floor(At / 2), Rt[1], pt + Math.floor(bt / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.bm(null)
      }
      update() {
        const {
          id: tt,
          rotation: pt,
          corner: ht,
          refusals: Lt
        } = this.placing, Rt = new wp.k, At = [];
        let bt = !1,
          Ut = 0;
        for (const {
            offset: mt,
            block: Tt
          }
          of Et(tt, pt).cells) {
          const [tt, pt, Lt] = [ht[0] + mt[0], ht[1] + mt[1], ht[2] + mt[2]];
          At.push(tt, pt, Lt);
          const Gt = !this.api.canModifyBlockAt(tt, pt, Lt),
            et = this.api.getBlockId(tt, pt, Lt),
            kt = !Fp(et) && !gp(this.api.blockNameToBlockId(Tt), et);
          bt ||= Gt, Ut += kt ? 1 : 0, Gt || kt ? Rt.add(tt, pt, Lt, wp.f, wp.c) : Rt.add(tt, pt, Lt, vp(Tt), ap, (0, Zp.e)(Tt))
        }
        this.chunkWatch.watch(At), this.meshes.show(Rt.toArray());
        const Gt = this.view,
          et = Jp(this.placing),
          kt = Sp(this.placing, bt);
        (null === Gt || void 0 === Gt ? void 0 : Gt.id) === tt && Gt.blocked === bt && Gt.toClear === Ut && Gt.waiting === et && Gt.refusals === Lt && Gt.settled === kt || this.bm({
          id: tt,
          blocked: bt,
          toClear: Ut,
          waiting: et,
          refusals: Lt,
          settled: kt
        })
      }
      bm(tt) {
        this.view = tt, Bt.m.bm(zp, tt, !0)
      }
    }

    function Sp(tt, pt) {
      let {
        moved: ht,
        stillSinceMs: Lt
      } = tt;
      return !pt && performance.now() - Lt >= (ht ? 1500 : 6e3)
    }

    function Jp(tt) {
      let {
        sent: pt
      } = tt;
      return null !== pt && !pt.timedOut
    }
    var th = ht(6450);
    class ph {
      constructor(tt) {
        this.placement = tt, this.press = null
      }
      down(tt) {
        if (null !== this.press) return !1;
        const {
          id: pt,
          mouse: ht,
          x: Lt,
          y: Rt,
          atMs: At
        } = tt;
        return this.press = {
          id: pt,
          mouse: ht,
          x: Lt,
          y: Rt,
          atMs: At,
          moved: !1
        }, ht || this.placement.beginDrag(tt.ndcX, tt.ndcY), !0
      }
      move(tt) {
        const pt = this.press;
        null !== pt && pt.id === tt.id && (pt.moved ||= Math.hypot(tt.x - pt.x, tt.y - pt.y) > 8), tt.mouse ? this.placement.hoverAt(tt.ndcX, tt.ndcY) : (null === pt || void 0 === pt ? void 0 : pt.id) === tt.id && this.placement.dragTo(tt.ndcX, tt.ndcY)
      }
      up(tt) {
        const pt = this.press;
        (null === pt || void 0 === pt ? void 0 : pt.id) === tt.id && (this.move(tt), this.end(), !pt.moved && (pt.mouse || tt.atMs - pt.atMs <= 250) && this.placement.tap())
      }
      cancel(tt) {
        var pt;
        (null === (pt = this.press) || void 0 === pt ? void 0 : pt.id) === tt && this.end()
      }
      leave(tt) {
        let {
          id: pt,
          mouse: ht
        } = tt;
        ht && this.placement.endHover(), this.cancel(pt)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const hh = "PlotsPlacementLayer";

    function Lh(tt) {
      let {
        placement: pt
      } = tt;
      return null === (0, Gt.i)(zp, pt.getView()) ? null : (0, Pt.jsx)(Rh, {
        placement: pt
      })
    }

    function Rh(tt) {
      let {
        placement: pt
      } = tt;
      (0, th.b)(!0, !0, hh);
      const ht = (0, At.useMemo)((() => new ph(pt)), [pt]);
      return (0, Pt.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: tt => {
          "mouse" === tt.pointerType && 0 !== tt.button || !ht.down(Ah(tt)) || tt.currentTarget.setPointerCapture(tt.pointerId)
        },
        onPointerMove: tt => {
          ht.move(Ah(tt))
        },
        onPointerUp: tt => {
          ht.up(Ah(tt))
        },
        onPointerCancel: tt => {
          ht.cancel(tt.pointerId)
        },
        onLostPointerCapture: tt => {
          ht.cancel(tt.pointerId)
        },
        onPointerLeave: tt => {
          ht.leave(Ah(tt))
        },
        "aria-hidden": !0
      })
    }

    function Ah(tt) {
      const {
        left: pt,
        top: ht,
        width: Lt,
        height: Rt
      } = tt.currentTarget.getBoundingClientRect();
      return {
        id: tt.pointerId,
        mouse: "mouse" === tt.pointerType,
        x: tt.clientX,
        y: tt.clientY,
        ndcX: (tt.clientX - pt) / Lt * 2 - 1,
        ndcY: 1 - (tt.clientY - ht) / Rt * 2,
        atMs: tt.timeStamp
      }
    }

    function bh() {
      return (0, ip.s)().some((tt => tt !== ip.e && tt !== hh))
    }
    const Uh = 2500;

    function Gh(tt) {
      let {
        hud: pt,
        guide: ht,
        tracker: Lt,
        placement: Rt,
        children: bt
      } = tt;
      const {
        t: mt
      } = (0, kt.A)(), {
        isTouchScreen: Tt
      } = (0, Ut.l)(["isTouchScreen"]), Ot = (0, Gt.i)(Lp, pt.getGuide()), rt = (0, Gt.i)(hp, pt.getPlot()), ft = (0, Gt.i)(St, Lt.get()), Kt = function(tt) {
        const {
          openInGameMenuName: pt,
          openEverythingMenuName: ht,
          loadingOverlayVisible: Lt
        } = (0, Ut.l)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Rt = (0, qp.c)(), [bt, et] = (0, At.useState)(bh);
        (0, At.useEffect)((() => {
          const tt = () => {
            et(bh())
          };
          tt();
          const pt = (0, ip.q)(tt),
            ht = (0, ip.m)(tt);
          return () => {
            pt(), ht()
          }
        }), []);
        const kt = (0, Gt.i)(zp, tt.getView()),
          mt = "clientGame" === pt;
        return {
          hudHidden: Rt || Lt,
          journalOpen: mt,
          covered: bt || null !== ht || null !== pt && !mt,
          placing: null === kt ? null : kt.settled ? "placeBuild" : "placeSpot"
        }
      }(Rt), it = function(tt, pt, ht) {
        return "none" === tt[0] || ht.hudHidden || ht.journalOpen || ht.covered ? null : null !== ht.placing ? ht.placing : null !== pt ? "build" : "choose" === tt[1] ? "openJournal" : null
      }(Ot, null === ft ? null : ft.id, Kt), qt = function() {
        const [tt, pt] = (0, At.useState)(null), [ht, Lt] = (0, At.useState)(!1);
        return (0, Gt.e)(Rp, (() => {
          pt(performance.now())
        })), (0, At.useEffect)((() => {
          if (null === tt) return;
          const pt = window.setTimeout((() => {
              Lt(!0)
            }), Uh),
            ht = window.setTimeout((() => {
              Lt(!1)
            }), 7500);
          return () => {
            window.clearTimeout(pt), window.clearTimeout(ht)
          }
        }), [tt]), ht
      }() && !Kt.hudHidden && !Kt.covered && !Kt.journalOpen && null === Kt.placing, [ot, It] = (0, At.useState)(!1);
      (0, At.useEffect)((() => {
        Kt.journalOpen && It(!0)
      }), [Kt.journalOpen]);
      const [Qt, Bt] = (0, At.useState)(null), [Dt, Mt] = (0, At.useState)(null), [Ct, jt] = (0, At.useState)(null), lt = (0, At.useMemo)((() => ({
        hint: it,
        journalRef: Bt,
        placementCardRef: Mt,
        buildRef: jt
      })), [it]), Xt = "plot" === rt[0] && "own" === rt[5], st = Tt && !ot && Xt ? {
        onSkip: ht.skip
      } : null;
      return (0, Pt.jsxs)(Yt.Provider, {
        value: lt,
        children: [bt, "openJournal" === it && null !== Qt && (0, Pt.jsx)(mp, {
          target: Qt,
          placement: "left",
          spotlight: st,
          children: Tt ? mt("plotsGame:guideOpenJournal") : mt("plotsGame:guideOpenJournalKeys", {
            key: (0, et.n)(gt)
          })
        }), "placeSpot" === it && null !== Dt && (0, Pt.jsxs)(Pt.Fragment, {
          children: [Tt && (0, Pt.jsx)(Kp, {}), (0, Pt.jsx)(mp, {
            target: Dt,
            placement: "top",
            children: mt(Tt ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === it && null !== Ct && null !== Dt && (0, Pt.jsx)(mp, {
          target: Tt ? Ct : Dt,
          placement: "top",
          children: mt(Tt ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === it && null !== ft && (0, Pt.jsx)(rp, {
          progress: ft,
          guide: ht
        }), qt && null !== Qt && (0, Pt.jsx)(mp, {
          target: Qt,
          placement: "left",
          children: mt("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var eh = ht(42711),
      kh = ht(42719);
    class mh {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.nextCell = ht, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = tt => {
          this.hand = tt
        }
      }
      afterRender(tt) {
        const pt = this.hand;
        if (null === pt) return;
        const ht = this.nextCell.get();
        if (null === ht) return void(0, eh.f)(pt, !0);
        const Lt = (0, kh.e)(pt, tt, this.api.getPositionView(this.localPlayerId), ht, 1, 40);
        null !== Lt && (0, eh.d)(pt, Math.round(100 * Lt.x) / 100, Math.round(100 * Lt.y) / 100)
      }
    }
    var Th = ht(1762),
      Oh = ht(6434),
      rh = ht(1188);
    const fh = {
        farm_hut: ht.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: ht.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: ht.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: ht.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: ht.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: ht.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: ht.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: ht.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: ht.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: ht.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: ht.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: ht.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Kh = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      ih = ["market_stand", "rusticHome_tent", "farm_hut"].map((tt => ({
        id: tt,
        blocks: Et(tt, 0).cells.length
      }))).sort(((tt, pt) => tt.blocks - pt.blocks)).map(((tt, pt) => ({
        ...tt,
        effortKey: Kh[pt]
      })));

    function qh(tt) {
      let {
        onBuild: pt
      } = tt;
      const {
        t: ht
      } = (0, kt.A)();
      return (0, Pt.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Pt.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Pt.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: ht("plotsGame:guidePickTitle")
          }), (0, Pt.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Pt.jsx)("img", {
              src: Up,
              alt: "",
              draggable: !1
            }), ht("plotsGame:guidePickNote")]
          }), (0, Pt.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: ih.map((tt => {
              let {
                id: Lt,
                blocks: Rt,
                effortKey: At
              } = tt;
              return (0, Pt.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Pt.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    pt(Lt)
                  },
                  children: (0, Pt.jsx)("img", {
                    src: fh[Lt],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Pt.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Pt.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Pt.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: ht(jt(Lt).displayName.translationKey)
                    }), (0, Pt.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: ht(At)
                    }), (0, Pt.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: ht("plotsGame:journalBlocks", {
                        blocks: String(Rt)
                      })
                    })]
                  }), (0, Pt.jsx)(Th.m, {
                    onClick: () => {
                      pt(Lt)
                    },
                    children: ht("plotsGame:placementBuild")
                  })]
                })]
              }, Lt)
            }))
          })]
        })
      })
    }

    function oh(tt) {
      let {
        direction: pt,
        disabled: ht,
        onTurn: Lt
      } = tt;
      const {
        t: Rt
      } = (0, kt.A)();
      return (0, Pt.jsx)("div", {
        className: Tt()("PlotsJournalArrow", pt),
        children: (0, Pt.jsx)(Th.e, {
          disabled: ht,
          ariaLabel: Rt("Forward" === pt ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Lt(pt)
          },
          children: (0, Pt.jsx)(Kt.e, {
            name: "angle-up"
          })
        })
      })
    }
    var Ih = ht(5152);
    const Qh = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Yh(tt) {
      let {
        page: pt,
        building: ht,
        onBuild: Lt,
        onPutAway: Rt
      } = tt;
      const {
        t: At
      } = (0, kt.A)(), {
        displayName: bt,
        tier: Ut
      } = jt(pt.id), Gt = Et(pt.id, 0).cells.length, et = "locked" === pt.state, mt = ht ? Th.e : Th.m;
      return (0, Pt.jsxs)("article", {
        className: Tt()("PlotsJournalPage", {
          Locked: et
        }),
        children: [(0, Pt.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: At(bt.translationKey)
        }), (0, Pt.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [At(Qh[Ut]), " \xb7 ", At("plotsGame:journalBlocks", {
            blocks: String(Gt)
          })]
        }), (0, Pt.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Ct.map((tt => (0, Pt.jsx)("img", {
            className: Tt()({
              Shown: tt === pt.id
            }),
            src: fh[tt],
            alt: "",
            draggable: !1
          }, tt))), "completed" === pt.state && (0, Pt.jsx)("span", {
            className: "PlotsJournalStamp",
            children: At("plotsGame:journalBuilt")
          }), et && (0, Pt.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Pt.jsx)(Kt.e, {
              name: "lock"
            })
          })]
        }), null !== pt.note && (0, Pt.jsx)("p", {
          className: "PlotsJournalNote",
          children: At(pt.note)
        }), (0, Pt.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === pt.state && (0, Pt.jsx)("p", {
            className: "PlotsJournalHint",
            children: At("plotsGame:journalLocked", {
              name: At(jt(pt.unlockedBy).displayName.translationKey)
            })
          }), pt.active && (0, Pt.jsxs)(Pt.Fragment, {
            children: [(0, Pt.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: At("plotsGame:journalBuilding")
            }), (0, Pt.jsx)(Th.h, {
              onClick: Rt,
              children: At("plotsGame:journalPutAway")
            })]
          }), !et && !pt.active && (0, Pt.jsx)(mt, {
            onClick: () => {
              Lt(pt.id)
            },
            children: At("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Bh(tt) {
      let {
        className: pt,
        page: ht,
        hidden: Lt,
        building: Rt,
        journal: bt
      } = tt;
      const Ut = (0, At.useRef)(null);
      return (0, Ih.b)(Ut, Lt), (0, Pt.jsxs)("div", {
        ref: Ut,
        className: Tt()("PlotsJournalSide", pt),
        children: [void 0 !== ht && (0, Pt.jsx)(Yh, {
          page: ht,
          building: Rt,
          onBuild: bt.build,
          onPutAway: bt.putAway
        }), void 0 === ht && (0, Pt.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Dh = ht(2345);

    function Mh(tt) {
      return Math.cos((0, Dh.f)(tt))
    }

    function Ch(tt) {
      return (0, Dh.u)(Math.acos(Mp.d.clamp(tt, -1, 1)))
    }

    function jh(tt, pt, ht, Lt, Rt) {
      const At = Math.abs(pt - tt),
        bt = (0, Dh.u)(Rt / (ht * Math.abs(Math.sin((0, Dh.f)(tt))))),
        Ut = 450 * Math.min(1, At / Lt),
        Gt = bt > 0 ? 3 * At / bt : 1 / 0;
      return Math.round(Math.max(120, Math.min(Ut, Gt)))
    }
    class lh {
      constructor() {
        this.samples = []
      }
      add(tt, pt) {
        for (this.samples.push({
            x: tt,
            at: pt
          }); pt - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const tt = this.samples[0],
          pt = this.samples[this.samples.length - 1];
        return pt.at > tt.at ? (pt.x - tt.x) / (pt.at - tt.at) : 0
      }
    }
    var Xh = ht(4554);

    function sh(tt) {
      return Ch(new DOMMatrixReadOnly(getComputedStyle(tt).transform).m11)
    }

    function dh(tt, pt) {
      tt.style.transform = `rotateY(${-pt}deg)`, tt.classList.add("Turning")
    }

    function Wh(tt, pt, ht) {
      const [Lt, Rt] = (0, At.useState)(ht), bt = (0, At.useRef)(null), Ut = (0, At.useRef)(null), Gt = (0, At.useRef)({
        Forward: null,
        Back: null
      }), et = pt ? 2 : 1, kt = pt ? 180 : 90, mt = Lt - Lt % et, Tt = mt > 0, Ot = mt + et < tt, rt = (0, At.useCallback)((() => {
        const tt = Ut.current;
        return null === tt ? mt : (Ut.current = null, tt.animation.cancel(), (pt = Gt.current[tt.direction]).style.transform = "", pt.classList.remove("Turning"), null === tt.next ? mt : (Rt(tt.next), tt.next));
        var pt
      }), [mt]), ft = (0, At.useCallback)(((tt, pt, ht, Lt) => {
        const Rt = Gt.current[tt],
          At = sh(Rt),
          bt = pt === ("Forward" === tt) ? kt : 0;
        dh(Rt, bt);
        const mt = Rt.animate([{
          transform: `rotateY(${-At}deg)`
        }, {
          transform: `rotateY(${-bt}deg)`
        }], {
          duration: (0, Xh.c)() ? 0 : jh(At, bt, Rt.offsetWidth, kt, bt > At ? -ht : ht),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Ut.current = {
          direction: tt,
          animation: mt,
          next: pt ? Lt + ("Forward" === tt ? et : -et) : null
        }, mt.onfinish = () => {
          var tt;
          (null === (tt = Ut.current) || void 0 === tt ? void 0 : tt.animation) === mt && rt()
        }
      }), [et, kt, rt]), Kt = (0, At.useCallback)((pt => {
        if (null !== bt.current) return;
        const ht = rt();
        ("Forward" === pt ? ht + et < tt : ht > 0) && ft(pt, !0, 0, ht)
      }), [rt, ft, et, tt]);
      (0, At.useEffect)((() => () => {
        var tt;
        null === (tt = Ut.current) || void 0 === tt || tt.animation.cancel()
      }), []), (0, At.useEffect)((() => {
        const tt = tt => {
          var pt;
          tt.pointerId !== (null === (pt = bt.current) || void 0 === pt ? void 0 : pt.pointerId) || bt.current.following || (bt.current = null)
        };
        return window.addEventListener("pointerup", tt), () => {
          window.removeEventListener("pointerup", tt)
        }
      }), []);
      const it = (tt, pt, ht) => {
          const Lt = function(tt, pt, ht, Lt) {
            return (tt < 0 ? ht : Lt) ? Mp.d.clampAbs(tt, pt) : Math.sign(tt) * pt * (1 - 1 / (.55 * Math.abs(tt) / pt + 1))
          }(tt.base + ht, et * tt.width, Ot, Tt);
          return "Forward" === pt ? Math.min(Lt, 0) : Math.max(Lt, 0)
        },
        qt = (tt, pt) => {
          const ht = bt.current;
          if (bt.current = null, null === ht.direction) return;
          ht.speed.add(tt, pt);
          const Lt = ht.speed.get(),
            Rt = it(ht, ht.direction, tt - ht.x);
          ft(ht.direction, null !== function(tt, pt, ht, Lt, Rt) {
            if (Math.abs(pt) >= .3 ? Math.sign(pt) !== Math.sign(tt) : Math.abs(tt) < .5 * ht) return null;
            const At = tt < 0 ? "Forward" : "Back";
            return ("Forward" === At ? Lt : Rt) ? At : null
          }(Rt, Lt, et * ht.width, Ot, Tt), Lt, mt)
        },
        ot = {
          onPointerDown: tt => {
            var pt;
            if (!tt.isPrimary || 0 !== tt.button || null !== Ut.current && null !== tt.target.closest("button")) return;
            const ht = new lh;
            ht.add(tt.clientX, tt.timeStamp);
            const Lt = Gt.current.Forward.offsetWidth,
              Rt = Ut.current;
            Ut.current = null;
            let At = 0;
            if (null !== Rt) {
              const pt = Gt.current[Rt.direction],
                ht = sh(pt);
              Rt.animation.cancel(), dh(pt, ht), At = function(tt, pt, ht, Lt) {
                return (tt < 0 ? ht : Lt) ? tt : Math.sign(tt) * pt * (1 / (1 - Math.min(Math.abs(tt) / pt, .99)) - 1) / .55
              }(function(tt, pt, ht, Lt) {
                return ht * (Mh(pt) - Mh("Forward" === tt ? 0 : Lt))
              }(Rt.direction, ht, Lt, kt), et * Lt, Ot, Tt), tt.currentTarget.setPointerCapture(tt.pointerId)
            }
            bt.current = {
              pointerId: tt.pointerId,
              x: tt.clientX,
              y: tt.clientY,
              base: At,
              width: Lt,
              following: null !== Rt,
              direction: null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.direction) && void 0 !== pt ? pt : null,
              speed: ht
            }
          },
          onPointerMove: tt => {
            const pt = bt.current;
            if (null === pt || tt.pointerId !== pt.pointerId) return;
            if (0 === tt.buttons) return void qt(tt.clientX, tt.timeStamp);
            const ht = tt.clientX - pt.x;
            !pt.following && function(tt, pt) {
              return Math.abs(tt) > 8 && Math.abs(tt) > Math.abs(pt)
            }(ht, tt.clientY - pt.y) && (pt.following = !0, pt.direction = ht < 0 ? "Forward" : "Back", tt.currentTarget.setPointerCapture(tt.pointerId)), null !== pt.direction && (pt.speed.add(tt.clientX, tt.timeStamp), dh(Gt.current[pt.direction], function(tt, pt, ht, Lt) {
              const Rt = ht * Mh("Forward" === tt ? 0 : Lt) + pt;
              return Mp.d.clamp(Ch(Rt / ht), 0, Lt)
            }(pt.direction, it(pt, pt.direction, ht), pt.width, kt)))
          },
          onPointerUp: tt => {
            var pt;
            tt.pointerId === (null === (pt = bt.current) || void 0 === pt ? void 0 : pt.pointerId) && qt(tt.clientX, tt.timeStamp)
          },
          onPointerCancel: tt => {
            const pt = bt.current;
            tt.pointerId === (null === pt || void 0 === pt ? void 0 : pt.pointerId) && (bt.current = null, null !== pt.direction && ft(pt.direction, !1, 0, mt))
          }
        };
      return {
        first: mt,
        step: et,
        canGoBack: Tt,
        canGoForward: Ot,
        turnPage: Kt,
        leaves: Gt,
        pagesHandlers: ot
      }
    }

    function uh(tt, pt) {
      return tt > pt && tt >= 600
    }

    function Ph(tt) {
      let {
        journal: pt,
        hud: ht,
        guide: Lt
      } = tt;
      const {
        t: Rt
      } = (0, kt.A)(), Ut = (0, Gt.i)(Wt, pt.getPages()), et = (0, Gt.i)(Lp, ht.getGuide()), mt = Ut.find((tt => tt.active)), Ot = (rt = et, ft = void 0 === mt ? null : mt.id, "active" === rt[0] && null === ft);
      var rt, ft;
      const Kt = (0, rh.m)(uh),
        {
          first: it,
          step: qt,
          canGoBack: Qt,
          canGoForward: Yt,
          turnPage: Bt,
          leaves: Dt,
          pagesHandlers: Mt
        } = Wh(Ut.length, Kt, (() => function(tt) {
          const pt = tt.findIndex((tt => tt.active));
          return -1 !== pt ? pt : Math.max(0, tt.findIndex((tt => "open" === tt.state)))
        }(Ut)));
      (0, At.useEffect)((() => {
        pt.onOpened()
      }), [pt]), (0, ot.e)((tt => !Ot && ("ArrowLeft" === tt.code || "ArrowRight" === tt.code) && !(0, It.isTypingInInput)()), (tt => {
        tt.stopPropagation(), Bt("ArrowLeft" === tt.code ? "Back" : "Forward")
      }));
      const Ct = void 0 !== mt,
        jt = (tt, ht, Lt) => (0, Pt.jsx)(Bh, {
          className: tt,
          page: ht >= 0 && ht < Ut.length ? Ut[ht] : void 0,
          hidden: Lt,
          building: Ct,
          journal: pt
        });
      return (0, Pt.jsx)(Oh.b, {
        close: bt.j,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Pt.jsxs)("section", {
          className: Tt()("PlotsJournal", {
            Spread: Kt
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Rt("plotsGame:journalTitle"),
          children: [(0, Pt.jsx)(Th.k, {
            className: "PlotsJournalClose",
            onClick: bt.j
          }), "active" === et[0] && (0, Pt.jsx)(kp, {
            className: "PlotsJournalGuideSkip",
            onSkip: Lt.skip
          }), Ot && (0, Pt.jsx)(qh, {
            onBuild: pt.build
          }), !Ot && (0, Pt.jsx)(oh, {
            direction: "Back",
            disabled: !Qt,
            onTurn: Bt
          }), (0, Pt.jsx)("div", {
            hidden: Ot,
            className: "PlotsJournalBookPages",
            ...Mt,
            children: (0, Pt.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Kt && jt("Left", it - 2, !0), jt("Right", it + 2 * qt - 1, !0), (0, Pt.jsxs)("div", {
                ref: tt => {
                  Dt.current.Back = tt
                },
                className: "PlotsJournalLeaf Back",
                children: [jt("Recto", it - 1, !0), Kt && jt("Verso", it, !1)]
              }), (0, Pt.jsxs)("div", {
                ref: tt => {
                  Dt.current.Forward = tt
                },
                className: "PlotsJournalLeaf Forward",
                children: [jt("Recto", it + qt - 1, !1), Kt && jt("Verso", it + qt, !0)]
              })]
            })
          }), !Ot && (0, Pt.jsx)(oh, {
            direction: "Forward",
            disabled: !Yt,
            onTurn: Bt
          })]
        })
      })
    }

    function gh(tt, pt, ht, Lt, Rt) {
      const At = Math.hypot(...pt.dir);
      if (!Number.isFinite(At) || 0 === At) return -1;
      const {
        from: bt,
        reach: Ut,
        solid: Gt
      } = pt, et = [pt.dir[0] / At, pt.dir[1] / At, pt.dir[2] / At], kt = null === Gt ? Ut : Math.min(Ut, function(tt, pt, ht) {
        const Lt = Fh(tt, pt, ht);
        if (Lt !== 1 / 0) return Lt;
        return (ht[0] + .5 - tt[0]) * pt[0] + (ht[1] + .5 - tt[1]) * pt[1] + (ht[2] + .5 - tt[2]) * pt[2]
      }(bt, et, Gt) + .75);
      let mt = -1,
        Tt = 1 / 0,
        Ot = 1 / 0;
      for (let rt = 0; rt < tt.length; rt += 4) {
        const pt = [tt[rt], tt[rt + 1], tt[rt + 2]],
          At = Rt(rt) ? Ut : kt;
        let Gt = -1,
          ft = Fh(bt, et, pt);
        if (ft > At) {
          const tt = [pt[0] + .5 - bt[0], pt[1] + .5 - bt[1], pt[2] + .5 - bt[2]];
          if (ft = tt[0] * et[0] + tt[1] * et[1] + tt[2] * et[2], ft <= 0 || ft > At) continue;
          if (Gt = Math.hypot(tt[0] - ft * et[0], tt[1] - ft * et[1], tt[2] - ft * et[2]), Gt > .7 || !Lt(rt)) continue
        }(Gt < Tt || Gt === Tt && ft < Ot) && ht(rt) && (mt = rt, Tt = Gt, Ot = ft)
      }
      return mt
    }

    function Fh(tt, pt, ht) {
      let Lt = 0,
        Rt = 1 / 0;
      for (let At = 0; At < 3; At++) {
        const bt = ht[At] - tt[At];
        if (0 === pt[At]) {
          if (bt > 0 || bt + 1 < 0) return 1 / 0;
          continue
        }
        const Ut = bt / pt[At],
          Gt = (bt + 1) / pt[At];
        Lt = Math.max(Lt, Math.min(Ut, Gt)), Rt = Math.min(Rt, Math.max(Ut, Gt))
      }
      return Lt <= Rt ? Lt : 1 / 0
    }
    var nh = ht(41038),
      vh = ht(42263),
      Zh = ht(42736);
    const yh = [1, 1, 1];
    class Nh {
      constructor(tt) {
        this.api = tt, this.meshes = null, this.shown = null
      }
      show(tt) {
        if (!(0, nh.c)(tt, this.shown))
          if (this.shown = null === tt ? null : [tt[0], tt[1], tt[2]], null !== this.meshes)
            for (const pt of this.meshes) this.api.setGameMesh(pt, null === tt ? {
              visible: !1
            } : {
              anchor: tt,
              visible: !0
            });
          else if (null !== tt) {
          const pt = [vh.d, vh.d, vh.d, 0, 0, 0];
          this.meshes = [this.build([pt], vh.e, tt), this.build((0, vh.c)(), vh.h, tt)]
        }
      }
      dispose() {
        for (const pt of null !== (tt = this.meshes) && void 0 !== tt ? tt : []) {
          var tt;
          this.api.disposeGameMesh(pt)
        }
        this.meshes = null, this.shown = null
      }
      build(tt, pt, ht) {
        return (0, Zh.m)(this.api, tt, {
          rgb: yh,
          alpha: pt,
          onTop: !0
        }, ht)
      }
    }

    function wh(tt, pt) {
      const ht = yp.e.Bi / 2;
      return tt[0] < pt[0] + ht && tt[0] + 1 > pt[0] - ht && tt[1] < pt[1] + yp.e.Di && tt[1] + 1 > pt[1] && tt[2] < pt[2] + ht && tt[2] + 1 > pt[2] - ht
    }

    function xh(tt, pt) {
      return tt.getClientOption(pt, "blockReach") + 1
    }
    class Hh {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.foreseen = ht, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(tt) {
        this.cells = tt
      }
      playerMoved() {
        return Vh(this.api.getPositionView(this.localPlayerId)).some(((tt, pt) => tt !== this.playerCells[pt]))
      }
      BO(tt) {
        const pt = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Vh(pt)), this.next = this.pickFrom(null === tt ? [pt[0], pt[1] + 1, pt[2]] : (0, nh.b)(tt), (() => !1)), this.next
      }
      pickFrom(tt, pt) {
        const ht = this.api.getPositionView(this.localPlayerId),
          Lt = [ht[0], ht[1] + yp.e.Di * yp.e.playerEyeToHeightRatio, ht[2]],
          Rt = xh(this.api, this.localPlayerId),
          {
            cells: At
          } = this,
          bt = tt => [At[tt], At[tt + 1], At[tt + 2]],
          Ut = function(tt, pt, ht, Lt, Rt, At) {
            let bt = -1,
              Ut = -1,
              Gt = 1 / 0;
            for (let et = 0; et < tt.length; et += pt) {
              const pt = (At(et) ? 2 : 0) + (Lt(et) ? 1 : 0);
              if (pt < Ut || Rt(et)) continue;
              const kt = (tt[et] + .5 - ht[0]) ** 2 + (tt[et + 1] + .5 - ht[1]) ** 2 + (tt[et + 2] + .5 - ht[2]) ** 2;
              (pt > Ut || kt < Gt) && (bt = et, Ut = pt, Gt = kt)
            }
            return bt
          }(At, 4, tt, (tt => 1 === At[tt + 3]), (tt => {
            const Lt = bt(tt);
            return wh(Lt, ht) || this.foreseen.has(Lt.join()) || pt(Lt)
          }), (tt => function(tt, pt, ht) {
            return (pt[0] + .5 - tt[0]) ** 2 + (pt[1] + .5 - tt[1]) ** 2 + (pt[2] + .5 - tt[2]) ** 2 <= ht ** 2
          }(Lt, bt(tt), Rt)));
        return -1 === Ut ? null : bt(Ut)
      }
    }

    function Vh(tt) {
      let [pt, ht, Lt] = tt;
      const Rt = yp.e.Bi / 2;
      return [Math.floor(pt), Math.floor(ht), Math.floor(Lt), Math.floor(pt - Rt), Math.floor(pt + Rt), Math.floor(ht + yp.e.Di), Math.floor(Lt - Rt), Math.floor(Lt + Rt)]
    }
    class ch {
      constructor(tt, pt, ht) {
        this.api = tt, this.localPlayerId = pt, this.pickNext = ht, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(tt) {
        const [pt, , ht] = tt.cameraDirection, Lt = Math.hypot(pt, ht);
        Lt > .001 && (this.heading = [pt / Lt, ht / Lt])
      }
      tapped(tt, pt, ht) {
        const Lt = xh(this.api, this.localPlayerId),
          {
            origin: Rt,
            direction: At
          } = this.api.getActionRay(),
          bt = [...Rt],
          Ut = [
            [bt, [bt[0] + At[0] * Lt, bt[1] + At[1] * Lt, bt[2] + At[2] * Lt]]
          ];
        null !== tt && Ut.push([bt, (0, nh.b)(tt)]), this.tap = {
          lines: Ut,
          next: pt,
          ms: ht
        }
      }
      filled(tt, pt) {
        this.tap = null, this.turnFrom(tt, pt), this.retry(pt)
      }
      arrived(tt, pt) {
        const {
          tap: ht
        } = this;
        if (null === ht || pt - ht.ms > 1500) return null;
        const Lt = (0, nh.b)(tt);
        return (0, nh.c)(ht.next, tt) || ht.lines.some((tt => {
          let [pt, ht] = tt;
          return function(tt, pt, ht) {
            const Lt = [ht[0] - pt[0], ht[1] - pt[1], ht[2] - pt[2]],
              Rt = [tt[0] - pt[0], tt[1] - pt[1], tt[2] - pt[2]],
              At = Lt[0] ** 2 + Lt[1] ** 2 + Lt[2] ** 2,
              bt = 0 === At ? 0 : Math.min(1, Math.max(0, (Rt[0] * Lt[0] + Rt[1] * Lt[1] + Rt[2] * Lt[2]) / At));
            return Math.hypot(Rt[0] - Lt[0] * bt, Rt[1] - Lt[1] * bt, Rt[2] - Lt[2] * bt)
          }(Lt, pt, ht) <= .9
        })) ? (this.tap = null, this.turnFrom(tt, pt), ht.ms) : null
      }
      turnFrom(tt, pt) {
        this.pending = {
          from: tt,
          ms: pt,
          turnMs: Math.max(50, Math.min(250, pt - this.lastFillMs))
        }, this.lastFillMs = pt
      }
      retry(tt) {
        const {
          pending: pt
        } = this;
        if (null === pt) return;
        if (tt - pt.ms > 1500) return void(this.pending = null);
        const ht = this.pickNext((0, nh.b)(pt.from), (tt => (0, nh.c)(tt, pt.from)));
        if (null === ht) return;
        this.pending = null;
        const {
          turning: Lt
        } = this;
        if (null !== Lt && tt < Lt.endMs && (0, nh.c)(Lt.to, ht)) return;
        const Rt = this.api.getActionRay().origin,
          At = [ht[0] + .5 - Rt[0], ht[1] + .5 - Rt[1], ht[2] + .5 - Rt[2]],
          bt = Math.hypot(At[0], At[2]);
        if (bt < .3) {
          const tt = Math.max(bt, .001);
          At[0] = this.heading[0] * tt, At[2] = this.heading[1] * tt
        }
        this.api.turnCamera(At, pt.turnMs), this.turning = {
          to: ht,
          endMs: tt + pt.turnMs
        }
      }
    }
    class zh {
      constructor(tt, pt, ht, Lt) {
        this.api = tt, this.localPlayerId = pt, this.juice = ht, this.tracker = Lt, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Np(tt), this.meshes = new wp.n(tt), this.outline = new Nh(tt), this.nextCell = new Hh(tt, pt, this.foreseen), this.turn = new ch(tt, pt, ((tt, pt) => this.nextCell.pickFrom(tt, pt)))
      }
      dm(tt) {
        const pt = "active" === tt[0] ? `${tt[1]}|${tt[3]}|${tt[4]}|${tt[5]}|${tt[6]}` : "";
        if ("active" !== tt[0]) "built" === tt[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , ht, Lt, Rt, At] = tt;
          pt !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = ht) : ht === this.layerY ? this.burstUnlisted(Lt) : ht > this.layerY && this.finishLayer(ht), this.layerY = ht, this.layerCells.has(ht) || this.layerCells.set(ht, Lt.filter(ah)), this.ghostCells = Lt, this.palette = Rt, this.occupiedCells = At
        }
        pt !== this.blueprint && (this.tracker.show("active" === tt[0] && tt[2] ? {
          id: tt[1],
          y: tt[4]
        } : null), this.blueprint = pt, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((tt => this.api.blockNameToBlockId(tt))), this.chunkWatch.watch([...this.ghostCells.filter(ah), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(tt) {
        this.burstUnlisted([]), tt > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = tt)
      }
      Pm() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const tt = performance.now();
        let pt = !1;
        for (const [Lt, Rt] of this.foreseen) {
          var ht;
          if (tt - Rt > 1e3) this.foreseen.delete(Lt), pt = !0, (null === (ht = this.lastFilled) || void 0 === ht ? void 0 : ht.join()) === Lt && (this.lastFilled = this.lastSeenFilled)
        }(pt || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(tt) {
        const pt = new Set;
        for (let Rt = 0; Rt < tt.length; Rt += 4) pt.add(`${tt[Rt]},${tt[Rt+1]},${tt[Rt+2]}`);
        const ht = [],
          {
            ghostCells: Lt
          } = this;
        for (let Rt = 0; Rt < Lt.length; Rt += 4) {
          const tt = `${Lt[Rt]},${Lt[Rt+1]},${Lt[Rt+2]}`;
          !pt.has(tt) && this.open.delete(tt) && ht.push(this.filledCell(Rt))
        }
        this.burst(ht)
      }
      refresh() {
        const {
          ghostCells: tt,
          palette: pt,
          occupiedCells: ht
        } = this, Lt = new wp.k, Rt = new Set, At = [], bt = [];
        let Ut = 0;
        for (let Gt = 0; Gt < tt.length; Gt += 4) {
          const [ht, et, kt, mt] = [tt[Gt], tt[Gt + 1], tt[Gt + 2], tt[Gt + 3]], Tt = this.api.getBlockId(ht, et, kt), Ot = `${ht},${et},${kt}`, rt = gp(this.blockIds[mt], Tt);
          !rt && Fp(Tt) ? Lt.add(ht, et, kt, vp(pt[mt]), wp.i, (0, Zp.e)(pt[mt])) : rt ? this.open.has(Ot) && At.push(this.filledCell(Gt)) : Lt.add(ht, et, kt, wp.f, wp.c), rt || Ut++, !rt && this.api.isBlockInLoadedChunk(ht, et, kt) && (Rt.add(Ot), bt.push(ht, et, kt, Fp(Tt) ? 0 : 1))
        }
        this.open = Rt, this.nextCell.setCells(bt), this.tracker.update(this.layerY, this.topLayerY, Ut);
        for (let Gt = 0; Gt < ht.length; Gt += 3) {
          const [tt, pt, Rt] = [ht[Gt], ht[Gt + 1], ht[Gt + 2]];
          Fp(this.api.getBlockId(tt, pt, Rt)) || Lt.add(tt, pt, Rt, wp.f, wp.c)
        }
        this.meshes.show(Lt.toArray()), this.burst(At), this.showNext(), this.turn.retry(performance.now())
      }
      burst(tt) {
        const pt = performance.now(),
          ht = [];
        for (const [Rt, At, bt] of tt) {
          const tt = [Rt, At, bt];
          this.lastSeenFilled = tt, this.foreseen.delete(tt.join()) || ht.push(tt)
        }
        const Lt = this.isHolding(pt);
        for (const Rt of ht) {
          if (this.lastFilled = Rt, Lt && this.pressFilled) {
            this.turn.filled(Rt, pt);
            continue
          }
          const tt = this.turn.arrived(Rt, pt);
          if (null !== tt) {
            this.pressFilled = Lt;
            for (const [pt, ht] of this.foreseen) ht <= tt && this.foreseen.delete(pt)
          }
        }
        this.juice.filled(tt)
      }
      showNext() {
        var tt;
        this.outline.show(null !== (tt = this.aimed) && void 0 !== tt ? tt : this.nextCell.BO(this.lastFilled))
      }
      afterRender(tt) {
        var pt;
        this.turn.look(tt);
        const ht = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === ht ? null : ht.position), this.outline.show(null !== (pt = this.aimed) && void 0 !== pt ? pt : this.nextCell.get())
      }
      isHolding(tt) {
        return null !== this.altMs && tt - this.altMs <= 500
      }
      attemptAltAction(tt) {
        const pt = performance.now();
        if (this.isHolding(pt) || (this.pressFilled = !1), this.altMs = pt, this.pressFilled) return "preventPlacement";
        const ht = this.findAimed(tt);
        if (null !== ht) return this.foreseen.set(ht.join(), pt), this.lastFilled = ht, this.aimed = null, this.showNext(), this.turn.filled(ht, pt), this.pressFilled = !0, "preventPlacement";
        {
          const ht = this.nextCell.get();
          null !== ht && this.turn.tapped(tt, ht, pt)
        }
      }
      holdPressOnEntity() {
        const tt = performance.now();
        this.pressFilled && this.isHolding(tt) && (this.altMs = tt)
      }
      findAimed(tt) {
        return function(tt, pt, ht, Lt, Rt, At, bt) {
          const Ut = tt.oAt(pt),
            Gt = null === Ut || null === tt.blockNameToBlockId(Ut.name, !0) ? null : Ut.name,
            et = tt.getPositionView(pt),
            {
              origin: kt,
              direction: mt
            } = tt.getActionRay(),
            Tt = gh(Lt, {
              from: kt,
              dir: mt,
              reach: xh(tt, pt),
              solid: ht
            }, (pt => {
              const ht = [Lt[pt], Lt[pt + 1], Lt[pt + 2]];
              return !gp(Rt[Lt[pt + 3]], tt.getBlockId(...ht)) && !bt.has(ht.join()) && tt.isBlockInLoadedChunk(...ht) && !wh(ht, et)
            }), (tt => null === Gt || Gt === np(Rt[Lt[tt + 3]])), (tt => null !== At && Lt[tt] === At[0] && Lt[tt + 1] === At[1] && Lt[tt + 2] === At[2]));
          return -1 === Tt ? null : [Lt[Tt], Lt[Tt + 1], Lt[Tt + 2]]
        }(this.api, this.localPlayerId, tt, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(tt) {
        const {
          ghostCells: pt
        } = this, [ht, Lt, Rt] = vp(this.palette[pt[tt + 3]]);
        return [pt[tt], pt[tt + 1], pt[tt + 2], ht, Lt, Rt]
      }
    }

    function ah(tt, pt) {
      return pt % 4 !== 3
    }
    class Eh {
      constructor(tt) {
        this.api = tt, this.sent = !1
      }
      Pm() {
        this.sent || Ut.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Sh = ht(3658),
      Jh = ht(42776);

    function tL(tt, pt, ht) {
      const Lt = [255 * tt, 255 * pt, 255 * ht],
        [Rt, At, bt] = Lt.map((tt => tt + .4 * (255 - tt)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Jh.c,
        maxLifeTime: .55 / Jh.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Jh.c * Jh.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Lt, 1],
          maxColor: [Rt, At, bt, 1]
        }, {
          timeFraction: 1,
          minColor: [...Lt, 0],
          maxColor: [Rt, At, bt, 0]
        }],
        blendMode: Sh.h.Standard
      }
    }
    const pL = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Jh.c,
      maxLifeTime: .9 / Jh.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Jh.c * Jh.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Sh.h.OneOne
    };
    class hL {
      constructor(tt, pt) {
        this.api = tt, this.localPlayerId = pt, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(tt) {
        if (this.api.particlesEnabled())
          for (const [pt, ht, Lt, Rt, At, bt] of tt.slice(0, 3)) {
            const tt = `${Rt},${At},${bt}`;
            let Ut = this.chips.get(tt);
            void 0 === Ut && (Ut = this.api.createParticles(tL(Rt, At, bt), {
              pos: [pt + .5, ht + .5, Lt + .5]
            }), this.chips.set(tt, Ut));
            for (let pt = 0; pt < 8; pt++) this.setPoint(pt, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Ut.emitPoints([pt + .5, ht + .5, Lt + .5], this.points, 8)
          }
      }
      layerDone(tt) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const pt = tt.length / 3;
        if (0 === pt || !this.api.particlesEnabled()) return;
        const ht = Math.min(pt, 48),
          [Lt, Rt, At] = [tt[0] + .5, tt[1] + 1, tt[2] + .5];
        let bt = 0;
        for (let Ut = 0; Ut < ht; Ut++) {
          const Gt = 3 * Math.floor(Ut * pt / ht);
          for (let pt = 0; pt < 2; pt++) this.setPoint(bt++, tt[Gt] + Math.random() - Lt, tt[Gt + 1] + 1 - Rt, tt[Gt + 2] + Math.random() - At, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(pL, {
          pos: [Lt, Rt, At]
        }), this.sparkles.emitPoints([Lt, Rt, At], this.points, bt)
      }
      dispose() {
        var tt;
        for (const pt of this.chips.values()) pt.stop();
        this.chips.clear(), null === (tt = this.sparkles) || void 0 === tt || tt.stop(), this.sparkles = null
      }
      setPoint(tt, pt, ht, Lt, Rt) {
        const At = 4 * tt;
        this.points[At] = pt, this.points[At + 1] = ht, this.points[At + 2] = Lt, this.points[At + 3] = Rt
      }
    }
    const LL = "SpecialAction1",
      RL = "KeyY",
      AL = "KeyX";

    function bL(tt) {
      let {
        placement: pt
      } = tt;
      const ht = (0, Gt.i)(zp, pt.getView()),
        {
          t: Lt
        } = (0, kt.A)(),
        {
          isTouchScreen: Rt
        } = (0, Ut.l)(["isTouchScreen"]),
        bt = (0, At.useContext)(Yt),
        mt = null !== ht,
        rt = mt && !ht.blocked && !ht.waiting;
      if ((0, ot.e)((tt => mt && !tt.repeat && !(0, It.isTypingInInput)() && !(0, Ot.q)() && !Rt), (tt => {
          const ht = function(tt, pt, ht) {
            if (tt === AL) return pt.stop;
            if (tt === RL) return ht ? pt.build : GL;
            return et.v[LL].includes(tt) ? pt.rotate : null
          }(tt.code, pt, rt);
          null !== ht && (tt.stopPropagation(), ht())
        })), !mt) return null;
      let Kt = Rt ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return ht.blocked ? Kt = "plotsGame:placementOffPlot" : ht.toClear > 0 ? Kt = "plotsGame:placementClear" : "placeSpot" !== bt.hint && "placeBuild" !== bt.hint || (Kt = null), (0, Pt.jsx)(ft.i, {
        placement: "bottom",
        children: (0, Pt.jsxs)("div", {
          ref: bt.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Pt.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Lt(jt(ht.id).displayName.translationKey)
          }), null !== Kt && (0, Pt.jsx)("div", {
            className: Tt()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: ht.refusals > 0
            }),
            children: Lt(Kt)
          }, ht.refusals), (0, Pt.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Pt.jsxs)(Th.e, {
              onClick: pt.rotate,
              children: [(0, Pt.jsx)(UL, {
                noaAction: LL
              }), Lt("plotsGame:placementRotate")]
            }), (0, Pt.jsxs)(Th.J, {
              onClick: pt.stop,
              children: [(0, Pt.jsx)(UL, {
                keyCode: AL
              }), Lt("general:cancel")]
            }), (0, Pt.jsx)("span", {
              ref: bt.buildRef,
              className: Tt()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === bt.hint && rt && Rt
              }),
              children: (0, Pt.jsxs)(Th.m, {
                disabled: !rt,
                onClick: pt.build,
                children: [(0, Pt.jsx)(UL, {
                  keyCode: RL
                }), Lt("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function UL(tt) {
      return (0, Pt.jsx)(qt.e, {
        className: "PlotsPlacementKey",
        ...tt
      })
    }

    function GL() {}
    var eL = ht(3896),
      kL = ht(37614),
      mL = ht(2444),
      TL = ht(1472);
    const OL = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function rL(tt) {
      let {
        hud: pt
      } = tt;
      const ht = (0, Gt.i)(hp, pt.getPlot()),
        [Lt, Rt] = (0, At.useState)(null),
        bt = (0, kL.o)(Lt);
      if ("none" === ht[0]) return null;
      const [, Ut, et, kt, mt, Ot] = ht;
      return (0, Pt.jsx)("div", {
        className: Tt()("PlotsPlotBannerContainer", {
          Below: bt
        }),
        children: (0, Pt.jsx)(fL, {
          plotX: Ut,
          plotZ: et,
          ownerName: kt,
          ownerId: mt,
          relation: Ot,
          plaqueRef: Rt
        }, `${Ut},${et}`)
      })
    }

    function fL(tt) {
      var pt, ht;
      let {
        plotX: Lt,
        plotZ: Rt,
        ownerName: At,
        ownerId: bt,
        relation: Ut,
        plaqueRef: Gt
      } = tt;
      const {
        t: et
      } = (0, kt.A)(), mt = (0, mL.i)("hiddenPlayerNames"), Ot = (0, mL.i)("players"), rt = null === bt ? null : null !== (pt = null === (ht = Ot.byId[bt]) || void 0 === ht ? void 0 : ht.cosmetics) && void 0 !== pt ? pt : null, ft = et("plotsGame:plotBannerCoords", {
        x: Lt,
        z: Rt
      }), it = "own" === Ut || null !== At;
      return (0, Pt.jsxs)("div", {
        ref: Gt,
        className: Tt()("PlotsPlotBanner", {
          Own: "own" === Ut,
          Shared: "shared" === Ut
        }),
        role: "status",
        children: [(0, Pt.jsxs)("span", {
          className: Tt()("PlotsPlotBannerSeal", {
            Face: null !== rt
          }),
          children: [null !== rt && (0, Pt.jsx)(eL.d, {
            cosmetics: rt
          }), null === rt && (0, Pt.jsx)(Kt.e, {
            name: OL[Ut]
          })]
        }), (0, Pt.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Pt.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Ut && et("plotsGame:plotBannerYours"), "own" !== Ut && null !== At && et("plotsGame:plotBannerOwner", {
              name: (0, TL.g)(At, mt)
            }), !it && ft]
          }), it && (0, Pt.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [ft, "shared" === Ut && (0, Pt.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: et("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const KL = function(tt, pt, ht, Lt) {
      let {
        localPlayerId: Rt
      } = Lt;
      const Ut = new Ap;
      let Gt = null,
        et = null,
        kt = null,
        mt = null,
        Tt = null,
        Ot = null;
      const rt = [];
      return {
        onCreate: tt => {
          Gt = new hL(tt, Rt);
          const pt = new pp;
          et = new zh(tt, Rt, Gt, pt), kt = new Ep(tt, Rt), mt = new ut(tt, kt), Tt = new mh(tt, Rt, et.nextCell), Ot = new Eh(tt), rt.push((0, bt.L)((0, At.createElement)(Gh, {
            hud: Ut,
            guide: Tt,
            tracker: pt,
            placement: kt
          }, (0, At.createElement)(rL, {
            hud: Ut
          }), (0, At.createElement)(Ft, {
            journal: mt
          }), (0, At.createElement)(Lh, {
            placement: kt
          }), (0, At.createElement)(bL, {
            placement: kt
          })), {
            content: (0, At.createElement)(Ph, {
              journal: mt,
              hud: Ut,
              guide: Tt
            })
          }))
        },
        Pm: () => {
          Ot.Pm(), et.Pm(), kt.Pm(), mt.Pm()
        },
        onPlayerAttemptAltAction: (tt, pt, ht, Lt, Rt, At) => {
          if (null !== At) return void et.holdPressOnEntity();
          const bt = void 0 === pt ? null : [pt, ht, Lt];
          return et.attemptAltAction(bt)
        },
        onPlayerClickUp: () => {
          et.endPress()
        },
        onAfterRender: (tt, pt) => {
          kt.afterRender(pt), et.afterRender(pt), Tt.afterRender(pt)
        },
        onClose: () => {
          for (const tt of rt) tt();
          Gt.dispose(), et.dispose(), kt.dispose(), Gt = null, et = null, kt = null, mt = null, Tt = null, Ot = null
        },
        onReceivedMessageFromServer: (tt, pt) => {
          if ("plotsPlot" === tt) Ut.receivePlot(pt);
          else if ("plotsBlueprint" === tt) {
            const tt = pt;
            et.dm(tt), kt.dm(tt)
          } else "plotsJournal" === tt ? mt.dm(pt) : "plotsJournalOpen" === tt ? mt.openFromServer(pt) : "plotsPreviewEnd" === tt ? kt.endFromServer() : "plotsGuide" === tt ? Ut.receiveGuide(pt) : "plotsGuideDone" === tt && Ut.receiveGuideDone()
        }
      }
    }
  },
  42719: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Ut
    });
    var Lt = ht(42711);
    const Rt = 5,
      At = [0, 0, 0],
      bt = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Ut(tt, pt, ht, Ut, Gt, et) {
      let [kt, mt, Tt] = Ut;
      const Ot = (kt + .5 - ht[0]) ** 2 + (mt - ht[1]) ** 2 + (Tt + .5 - ht[2]) ** 2;
      let rt = null;
      Ot <= et ** 2 && (At[0] = kt + .5, At[1] = mt + Gt, At[2] = Tt + .5, rt = pt.projectWorldPosToViewport(At));
      const ft = null !== rt && rt.x > -Rt && rt.x < 100 + Rt && rt.y > -Rt && rt.y < 100 + Rt;
      return (0, Lt.f)(tt, !ft), ft ? (bt.x = rt.x, bt.y = rt.y, bt.distSq = Ot, bt) : null
    }
  },
  42776: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => Lt,
      f: () => At
    });
    const Lt = 1 / .6,
      Rt = {
        kind: "smokePuff"
      };
    class At {
      constructor(tt, pt, ht) {
        this.style = tt, this.capacity = pt, this.half = ht, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, pt, ht) {
        var Lt;
        let Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (ht === this.lastFrame) return !1;
        if (this.lastFrame = ht, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const At = null !== (Lt = this.particles) && void 0 !== Lt ? Lt : this.make(tt, pt, ht);
        return At && (At.moveTo(pt, this.half), At.emit(Rt)), !0
      }
      make(tt, pt, ht) {
        if (ht - this.failedFrame < this.retryFrames && ht >= this.failedFrame) return null;
        const At = tt.createParticles(function(tt, pt) {
          var ht;
          const [
            [At, bt, Ut],
            [Gt, et, kt]
          ] = tt.colours, [mt, Tt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha;
          return {
            texture: null !== (ht = tt.texture) && void 0 !== ht ? ht : tt.soft ? Rt : "square_particle",
            capacity: pt,
            minLifeTime: tt.life[0] / Lt,
            maxLifeTime: tt.life[1] / Lt,
            minEmitPower: tt.power[0] * Lt,
            maxEmitPower: tt.power[1] * Lt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * Lt * Lt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [At, bt, Ut, mt],
              maxColor: [Gt, et, kt, Tt]
            }, {
              timeFraction: 1,
              minColor: [At, bt, Ut, 0],
              maxColor: [Gt, et, kt, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.capacity), {
          pos: pt,
          half: this.half
        });
        return At.isLive() ? (this.retryFrames = 0, this.particles = At, At) : (At.dispose(), this.failedFrame = ht, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44025: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      e: () => Ut,
      i: () => Gt
    });
    const Lt = new Map,
      Rt = [];

    function At() {
      for (const tt of Rt) tt()
    }

    function bt(tt) {
      var pt;
      return Lt.set(tt, (null !== (pt = Lt.get(tt)) && void 0 !== pt ? pt : 0) + 1), At(), () => {
        const pt = Lt.get(tt) - 1;
        0 === pt ? Lt.delete(tt) : Lt.set(tt, pt), At()
      }
    }

    function Ut() {
      return [...Lt.keys()]
    }

    function Gt(tt) {
      Rt.push(tt)
    }
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  41029: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => gt,
      F: () => Ft,
      H: () => ut,
      K: () => nt,
      b: () => Gt,
      f: () => lt,
      i: () => Ut,
      k: () => Wt,
      l: () => Ct,
      m: () => Yt,
      q: () => dt,
      u: () => st,
      v: () => Mt,
      z: () => Pt
    });
    var Lt = ht(39);
    const Rt = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      At = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      bt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ut = At.filter((tt => "docsButton" !== tt)),
      Gt = bt.filter((tt => "aiHelperButton" !== tt)),
      et = "codeEditorTutorials",
      kt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      mt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Tt = null,
      Ot = null;
    const rt = new Set,
      ft = new Set;
    let Kt = null;
    const it = new Set,
      qt = new Set;

    function ot() {
      qt.forEach((tt => {
        tt()
      }))
    }

    function It() {
      if (!Tt) {
        const tt = Lt.g.getItem(et);
        Tt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return Tt
    }

    function Qt(tt) {
      const pt = It();
      pt[tt] || (Tt = {
        ...pt,
        [tt]: !0
      }, Lt.g.setItem(et, Tt))
    }

    function Yt(tt) {
      return "docsOverview" === tt ? At : "aiHelperOverview" === tt ? bt : Ot ? Rt[Ot] : []
    }

    function Bt(tt) {
      return ("worldCodeButton" !== tt || !It().worldCodeIntroShown) && !it.has(tt)
    }

    function Dt(tt) {
      var pt;
      return (null === (pt = Kt) || void 0 === pt ? void 0 : pt.name) === tt ? Kt.stepsDone : rt
    }

    function Mt(tt, pt) {
      if (! function(tt) {
          return Kt ? Kt.name === tt : "welcome" === tt
        }(tt) || !Bt(pt) || Dt(tt).has(pt)) return !1;
      if (Kt) return !0;
      const ht = kt[pt];
      return ht ? !It()[ht] || ft.has(pt) : !It()[mt[tt]]
    }

    function Ct(tt) {
      var pt;
      return null !== (pt = Yt(tt).find((pt => Mt(tt, pt)))) && void 0 !== pt ? pt : null
    }

    function jt(tt) {
      var pt;
      Qt(mt[tt]), (null === (pt = Kt) || void 0 === pt ? void 0 : pt.name) === tt && (Kt = null)
    }

    function lt(tt) {
      const pt = (Kt ? [Kt.name] : ["welcome", "docsOverview"]).find((pt => Ct(pt) === tt));
      if (!pt) return;
      Dt(pt).add(tt);
      const ht = kt[tt];
      ht && (Qt(ht), Kt || ft.add(tt)), null === Ct(pt) && jt(pt), ot()
    }

    function Xt(tt, pt) {
      const ht = Yt(tt),
        Lt = Dt(tt);
      for (let Rt = ht.indexOf(pt) - 1; Rt >= 0; Rt--)
        if (Lt.has(ht[Rt]) && Bt(ht[Rt])) return ht[Rt];
      return null
    }

    function st(tt, pt) {
      return null !== Xt(tt, pt)
    }

    function dt(tt, pt) {
      const ht = Xt(tt, pt);
      ht && (Dt(tt).delete(ht), ot())
    }

    function Wt(tt) {
      jt(tt), "welcome" === tt && Yt("welcome").forEach((tt => {
        const pt = kt[tt];
        pt && Qt(pt)
      })), ot()
    }

    function ut(tt) {
      Kt = {
        name: tt,
        stepsDone: new Set
      }, ot()
    }

    function Pt() {
      (Kt || 0 !== rt.size || 0 !== ft.size) && (Kt = null, rt.clear(), ft.clear(), ot())
    }

    function gt(tt, pt) {
      const ht = pt ? tt : Ot === tt ? null : Ot;
      ht !== Ot && (Ot = ht, ot())
    }

    function Ft(tt, pt) {
      it.has(tt) === pt && (pt ? it.delete(tt) : it.add(tt), ot())
    }

    function nt(tt) {
      return qt.add(tt), () => {
        qt.delete(tt)
      }
    }
  },
  42711: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => bt,
      f: () => At
    });
    const Lt = new WeakMap;

    function Rt(tt) {
      let pt = Lt.get(tt);
      return pt || (pt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, Lt.set(tt, pt)), pt
    }

    function At(tt, pt) {
      const ht = Rt(tt);
      ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
    }

    function bt(tt, pt, ht) {
      const Lt = Rt(tt);
      Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
    }
  },
  42627: (tt, pt, ht) => {
    ht.d(pt, {
      C: () => Bt,
      E: () => Qt,
      G: () => It,
      K: () => Tt,
      L: () => ft,
      M: () => it,
      O: () => Rt,
      b: () => kt,
      c: () => Gt,
      g: () => ot,
      j: () => et,
      n: () => Ut,
      r: () => bt,
      v: () => At,
      y: () => Ot,
      z: () => Yt
    });
    var Lt = ht(12013);

    function Rt(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    const At = 2e3,
      bt = .005,
      Ut = .001,
      Gt = 2,
      et = "Fluid Tank",
      kt = "Coolant Mixer",
      mt = 144;

    function Tt(tt) {
      const pt = tt.split("|")[0];
      return (0, Lt.n)(pt) ? pt === Lt.d ? "cryo" : "water" : null
    }
    const Ot = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      rt = 63;

    function ft(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ht = pt ? function(tt, pt, ht) {
        const Lt = Ot.findIndex((Lt => {
          let [Rt, At, bt] = Lt;
          return Rt === tt && At === pt && bt === ht
        }));
        return Lt < 0 ? 0 : 1 << Lt
      }(pt[0], pt[1], pt[2]) : 0;
      return "maker" === tt ? {
        kind: tt,
        faces: ht
      } : "user" === tt ? {
        kind: tt,
        faces: rt & ~ht
      } : {
        kind: tt,
        faces: rt
      }
    }

    function Kt(tt) {
      return "pipe" === tt || "tank" === tt || "maker" === tt
    }

    function it(tt, pt, ht) {
      return 0 !== (tt.faces & 1 << ht) && 0 !== (pt.faces & 1 << (1 ^ ht)) && (Kt(tt.kind) || Kt(pt.kind))
    }
    const qt = (tt, pt, ht, Lt) => ({
        input: tt,
        inputAmount: Lt,
        output: pt,
        outputAmount: ht
      }),
      ot = {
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
          recipes: [qt("Uranium Grit", "Uranium Pellet", 1, 12), qt("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [qt("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: mt,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function It(tt, pt) {
      return 1e3 * (null !== pt && void 0 !== pt ? pt : 0) / tt.opMs
    }

    function Qt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ht = It(ot["Coolant Mixer"], mt) * pt;
      return tt <= 0 ? 0 : Math.ceil(tt / ht - 1e-9)
    }
    const Yt = "baf2Water",
      Bt = "baf2WaterRequest"
  },
  44015: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => bt,
      e: () => mt
    });
    var Lt = ht(11932),
      Rt = ht(11967),
      At = ht(11984);
    const bt = [0, 0, 0, 1, 1, 1],
      Ut = (0, Rt.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Gt = (0, Rt.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      et = (0, Rt.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      kt = [0, 1, 2, 3].map((tt => (0, Rt.b)((0, Rt.i)([
        [3, 2, 0, 5, 7, 3]
      ], tt))));

    function mt(tt) {
      const {
        jK: pt,
        model: ht,
        blockModel: Rt,
        meta: mt
      } = Lt.g[tt];
      return void 0 !== pt ? pt : "CentreCross" === ht ? Ut : null !== Rt && void 0 !== Rt && Rt.startsWith("torch") ? mt.halfblockPlacement === At.c.side ? kt[mt.rot - 1] : mt.halfblockPlacement === At.c.top ? et : Gt : bt
    }
  },
  42622: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Pt,
      e: () => gt
    });
    var Lt = ht(11932),
      Rt = ht(11969);
    const At = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var bt = ht(11987),
      Ut = ht(42432),
      Gt = ht(11984);
    const et = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function kt(tt) {
      let [pt, ht] = tt;
      return [-ht, pt]
    }

    function mt(tt, pt) {
      return tt[0] === pt[0] && tt[1] === pt[1]
    }

    function Tt(tt, pt) {
      return tt[0] * pt[0] + tt[1] * pt[1] === 0
    }
    const Ot = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var rt = ht(12010);

    function ft(tt, pt, ht, Lt, Rt) {
      return pt < rt.k || pt >= rt.k + rt.l || Math.floor(tt / rt.q) === Math.floor(Lt / rt.q) && Math.floor(ht / rt.q) === Math.floor(Rt / rt.q)
    }
    const Kt = "Splitter",
      it = "Sorting Gate",
      qt = new Set(rt.x),
      ot = new Set([...rt.x, "Belt Loader", "Fast Loader", it]),
      It = new Set(rt.o),
      Qt = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Yt(tt) {
      var pt, ht;
      return null !== (pt = null === (ht = Lt.g[tt]) || void 0 === ht ? void 0 : ht.meta.rootName) && void 0 !== pt ? pt : ""
    }

    function Bt(tt) {
      return Yt(tt) === rt.e && (0, rt.I)(Lt.g[tt].name)
    }
    var Dt = ht(11977),
      Mt = ht(11998);
    const Ct = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function jt(tt) {
      var pt, ht;
      const Rt = null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta;
      return (null === Rt || void 0 === Rt ? void 0 : Rt.rootName) !== Mt.o ? null : {
        rot: null !== (ht = Rt.rot) && void 0 !== ht ? ht : 1,
        half: (0, Mt.e)(Rt.rootName, Rt.metaStr)
      }
    }

    function lt(tt, pt, ht, Lt) {
      return jt(tt(pt, ht, Lt))
    }

    function Xt(tt, pt) {
      return null !== pt ? (0, Mt.d)(Mt.o, tt, pt) : 1 === tt ? Mt.o : `${Mt.o}|meta|rot${tt}`
    }

    function st(tt, pt, ht, Lt, Rt) {
      let {
        rot: At,
        half: bt
      } = Rt;
      const [Ut, Gt] = (0, Mt.l)(At, bt), et = lt(tt, pt + Ut, ht, Lt + Gt);
      return null !== et && et.rot === At && et.half === Mt.p[bt]
    }
    var dt = ht(12045);
    var Wt = ht(42624);
    const ut = [new class {
      constructor() {
        this.reshapeOffsets = Ot
      }
      handles(tt) {
        var pt;
        return "Stairs" === (null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.model)
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, pt, ht, Rt, At) {
        const bt = this.stairsOf(At),
          Ut = this.cornerAt(tt, pt, ht, Rt, bt),
          et = bt.half === Gt.c.top ? "top" : "bot";
        return (0, Lt.h)(`${Lt.g[At].meta.rootName}|meta|rot${bt.rot}|${et}${null===Ut?"":`|${Ut}`}`)
      }
      stairsOf(tt) {
        const {
          rot: pt,
          halfblockPlacement: ht
        } = Lt.g[tt].meta;
        return {
          rot: pt,
          half: ht
        }
      }
      stairsAt(tt, pt, ht, Lt) {
        const Rt = tt(pt, ht, Lt);
        return this.handles(Rt) ? this.stairsOf(Rt) : null
      }
      cornerAt(tt, pt, ht, Lt, Rt) {
        let {
          rot: At,
          half: bt
        } = Rt;
        const Ut = et[At],
          Gt = Rt => {
            let [Ut, Gt] = Rt;
            const et = this.stairsAt(tt, pt + Ut, ht, Lt + Gt);
            return null !== et && et.rot === At && et.half === bt
          },
          Ot = this.stairsAt(tt, pt + Ut[0], ht, Lt + Ut[1]);
        if (null !== Ot && Ot.half === bt) {
          const tt = et[Ot.rot];
          if (Tt(Ut, tt) && !Gt([-tt[0], -tt[1]])) return mt(tt, kt(Ut)) ? "outerLeft" : "outerRight"
        }
        const rt = this.stairsAt(tt, pt - Ut[0], ht, Lt - Ut[1]);
        if (null !== rt && rt.half === bt) {
          const tt = et[rt.rot];
          if (Tt(Ut, tt) && !Gt(tt)) return mt(tt, kt(Ut)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = At, this.rootIds = new Set(Rt.k.map((tt => (0, Lt.h)(tt))))
      }
      handles(tt) {
        var pt;
        const ht = null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta;
        return void 0 !== ht && this.rootIds.has(ht.rootId)
      }
      affects(tt) {
        return this.handles(tt)
      }
      placedBy(tt) {
        return Lt.g[tt].meta.rootName === Rt.s ? null : Rt.s
      }
      shape(tt, pt, ht, At, bt) {
        const {
          rootId: Ut,
          rootName: Gt,
          rot: et
        } = Lt.g[bt].meta;
        let kt = 0;
        return Rt.A[et].forEach(((Rt, bt) => {
          var Gt;
          let [mt, Tt, Ot] = Rt;
          const rt = null === (Gt = Lt.g[tt(pt + mt, ht + Tt, At + Ot)]) || void 0 === Gt ? void 0 : Gt.meta;
          (null === rt || void 0 === rt ? void 0 : rt.rootId) === Ut && rt.rot === et && (kt |= 1 << bt)
        })), (0, Lt.h)((0, Rt.i)(Gt, et, kt))
      }
    }, ...bt.d.map((tt => new Ut.c(tt))), new class {
      constructor() {
        this.reshapeOffsets = Qt
      }
      handles(tt) {
        const pt = Yt(tt);
        return qt.has(pt) || pt === rt.e
      }
      affects(tt) {
        const pt = Yt(tt);
        return ot.has(pt) || It.has(pt) || pt === Kt || pt === rt.e || void 0 !== rt.c[pt]
      }
      shape(tt, pt, ht, Rt, At, bt) {
        const {
          rootName: Ut,
          rot: Gt
        } = Lt.g[At].meta;
        return Ut === rt.e ? bt ? At : function(tt, pt, ht, Rt, At) {
          const [bt, Ut] = rt.d[At - 1];
          for (let Gt = 1; Gt <= rt.w; Gt++) {
            const [et, kt] = [pt - bt * Gt, Rt - Ut * Gt], mt = tt(et, ht, kt);
            if (Yt(mt) === rt.e && Lt.g[mt].meta.rot === At && ft(pt, ht, Rt, et, kt)) return (0, Lt.h)((0, rt.Q)(At, !Bt(mt)))
          }
          return (0, Lt.h)((0, rt.Q)(At, !1))
        }(tt, pt, ht, Rt, Gt) : (0, Lt.h)((0, rt.A)(Ut, Gt, function(tt, pt, ht, Rt, At) {
          const [bt, Ut] = rt.d[At - 1], Gt = (At, bt) => function(tt, pt, ht) {
            var Rt;
            const At = null === (Rt = Lt.g[tt]) || void 0 === Rt ? void 0 : Rt.meta;
            if (!At) return !1;
            const bt = At.rootName,
              Ut = ot.has(bt) || Bt(tt);
            if (!Ut && !It.has(bt) && bt !== Kt) return !1;
            const [Gt, et] = rt.d[At.rot - 1];
            if (Ut && Gt === -pt && et === -ht) return !0;
            if (It.has(bt)) return Gt === pt && et === ht;
            const kt = Lt.g[tt].name;
            return (bt === Kt ? (0, rt.N)(kt, Gt, et) : bt === it ? [(0, rt.B)(kt, Gt, et)] : []).some((tt => {
              let [Lt, Rt] = tt;
              return Lt === -pt && Rt === -ht
            }))
          }(tt(pt + At, ht, Rt + bt), At, bt), et = tt(pt - bt, ht, Rt - Ut), kt = Yt(et) === Kt && Lt.g[et].meta.rot === At, mt = 1 === rt.c[Yt(tt(pt, ht - 1, Rt))] || -1 === rt.c[Yt(tt(pt, ht + 1, Rt))];
          if (mt || kt || Gt(-bt, -Ut)) return null;
          const Tt = Gt(-Ut, bt),
            Ot = Gt(Ut, -bt);
          if (Tt === Ot) return null;
          return Tt ? "turnLeft" : "turnRight"
        }(tt, pt, ht, Rt, Gt)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ct, this.rootId = (0, Lt.h)(Mt.o)
      }
      handles(tt) {
        var pt;
        return (null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta.rootId) === this.rootId
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, pt, ht, Rt, At, bt, Ut) {
        const Gt = jt(At);
        return bt ? (0, Lt.h)(Xt(Gt.rot, this.reshapedHalf(tt, pt, ht, Rt, Gt))) : (0, Lt.h)(Xt(Gt.rot, Ut ? null : this.placedHalf(tt, pt, ht, Rt, Gt.rot)))
      }
      placedHalf(tt, pt, ht, Lt, Rt) {
        const [At, bt] = Dt.d[Rt];
        for (const [Ut, Gt] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const et = pt + Gt * At,
            kt = Lt + Gt * bt,
            mt = lt(tt, et, ht, kt);
          if (null !== mt && mt.rot === Rt && (null === mt.half || !st(tt, et, ht, kt, mt))) return Ut
        }
        return null
      }
      reshapedHalf(tt, pt, ht, Lt, Rt) {
        if (null !== Rt.half && st(tt, pt, ht, Lt, Rt)) return Rt.half;
        for (const At of ["right", "left"]) {
          const [bt, Ut] = (0, Mt.l)(Rt.rot, At), Gt = lt(tt, pt + bt, ht, Lt + Ut);
          if (null !== Gt && Gt.rot === Rt.rot && Gt.half === Mt.p[At]) return At
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(tt) {
        var pt;
        const ht = null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta.rootId;
        return void 0 !== ht && !0 === Lt.g[ht].connectedTexture
      }
      affects() {
        return !1
      }
      shape(tt, pt, ht, Rt, At, bt, Ut) {
        if (bt) return At;
        const {
          rootId: Gt,
          rootName: et
        } = Lt.g[At].meta;
        return Ut ? (0, Lt.h)((0, dt.h)(et)) : Gt
      }
    }, new Wt.d];

    function Pt(tt, pt, ht, Lt, Rt) {
      let At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bt = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Ut of ut)
        if (Ut.handles(Rt)) return Ut.shape(tt, pt, ht, Lt, Rt, At, bt);
      return Rt
    }

    function gt(tt) {
      for (const Lt of ut) {
        var pt, ht;
        if (Lt.handles(tt)) return null !== (pt = null === (ht = Lt.placedBy) || void 0 === ht ? void 0 : ht.call(Lt, tt)) && void 0 !== pt ? pt : null
      }
      return null
    }
  },
  42624: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Mt,
      f: () => It,
      h: () => ot
    });
    var Lt = ht(11932),
      Rt = ht(11959),
      At = ht(12013),
      bt = ht(42627),
      Ut = ht(12010);
    const Gt = (0, bt.L)("pipe"),
      et = (0, bt.L)("tank"),
      kt = (0, bt.L)("port"),
      mt = "Reactor Port";

    function Tt(tt, pt, ht) {
      const Lt = new Set([At.h, At.d, mt, ...pt, ...ht, ...tt ? [bt.j] : []]);
      return {
        makers: new Set(pt),
        roots: Lt
      }
    }
    const Ot = {
        water: Tt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bt.b]),
        cryo: Tt(!1, [bt.b], [])
      },
      rt = new Set([...Ot.water.roots, ...Ot.cryo.roots]),
      ft = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Kt = Rt.h.map((tt => ft[tt])),
      it = Kt.map((tt => {
        let [pt, ht, Lt] = tt;
        return bt.y.findIndex((tt => {
          let [Rt, At, bt] = tt;
          return Rt === pt && At === ht && bt === Lt
        }))
      }));

    function qt(tt) {
      let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const ht = Lt.g[tt],
        Rt = null === ht || void 0 === ht ? void 0 : ht.meta.rootName,
        Tt = Ot[pt];
      if (!Rt || !Tt.roots.has(Rt)) return null;
      if ((0, At.n)(Rt)) return (0, bt.K)(ht.name) === pt ? Gt : null;
      if (Rt === bt.j) return et;
      if (Rt === mt) return ht.name.endsWith("|Water") ? kt : null;
      const [rt, ft] = Ut.d[(ht.meta.rot || 1) - 1];
      return (0, bt.L)(Tt.makers.has(Rt) ? "maker" : "user", [-rt, 0, -ft])
    }

    function ot(tt, pt, ht, Rt) {
      let At = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ut
      } = Ot[At];
      return Kt.some(((et, kt) => {
        var mt, Tt;
        let [Ot, rt, ft] = et;
        const Kt = tt(pt + Ot, ht + rt, Rt + ft),
          ot = qt(Kt, At);
        return null !== ot && Ut.has(null !== (mt = null === (Tt = Lt.g[Kt]) || void 0 === Tt ? void 0 : Tt.meta.rootName) && void 0 !== mt ? mt : "") && !(0, bt.M)(Gt, ot, it[kt])
      }))
    }

    function It(tt) {
      const pt = Lt.g[tt];
      return pt ? (0, bt.K)(pt.name) : null
    }
    let Qt = null;

    function Yt(tt) {
      if (!Qt) {
        Qt = new Map;
        for (const tt of ["water", "cryo"])
          for (let pt = 0; pt < 64; pt++)
            for (const ht of [!1, !0]) Qt.set((0, At.o)(tt, pt, ht), {
              sO: tt,
              mask: pt,
              full: ht
            })
      }
      return Qt.get(tt)
    }
    const Bt = new Map(Array.from({
      length: At.l + 1
    }, ((tt, pt) => [(0, At.s)(pt), pt])));

    function Dt(tt, pt, ht, Rt, At, bt) {
      return Kt.some(((Ut, Gt) => {
        var et, kt, mt;
        let [Tt, Ot, rt] = Ut;
        if (0 === (bt >> Gt & 1)) return !1;
        const ft = null !== (et = null === (kt = Lt.g[tt(pt + Tt, ht + Ot, Rt + rt)]) || void 0 === kt ? void 0 : kt.name) && void 0 !== et ? et : "",
          Kt = Yt(ft);
        return Kt ? Kt.sO === At && Kt.full : (null !== (mt = function(tt) {
          var pt;
          return null !== (pt = Bt.get(tt)) && void 0 !== pt ? pt : null
        }(ft)) && void 0 !== mt ? mt : 0) > 0
      }))
    }
    class Mt {
      constructor() {
        this.reshapeOffsets = Kt
      }
      handles(tt) {
        return null !== It(tt)
      }
      affects(tt) {
        var pt, ht;
        return rt.has(null !== (pt = null === (ht = Lt.g[tt]) || void 0 === ht ? void 0 : ht.meta.rootName) && void 0 !== pt ? pt : "")
      }
      placedBy(tt) {
        var pt;
        return (null === (pt = Lt.g[tt]) || void 0 === pt ? void 0 : pt.meta.rootName) === At.d ? At.h : null
      }
      shape(tt, pt, ht, Rt, Ut, et) {
        var kt, mt, Tt;
        const Ot = null !== (kt = null === (mt = Lt.g[Ut]) || void 0 === mt ? void 0 : mt.name) && void 0 !== kt ? kt : "",
          rt = et || Ot !== At.h ? null !== (Tt = (0, bt.K)(Ot)) && void 0 !== Tt ? Tt : "water" : function(tt, pt, ht, Lt) {
            return Kt.some(((Rt, At) => {
              let [Ut, et, kt] = Rt;
              const mt = qt(tt(pt + Ut, ht + et, Lt + kt), "cryo");
              return null !== mt && "port" !== mt.kind && (0, bt.M)(Gt, mt, it[At])
            })) ? "cryo" : "water"
          }(tt, pt, ht, Rt),
          ft = function(tt, pt, ht, Lt) {
            let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              At = 0;
            return Kt.forEach(((Ut, et) => {
              let [kt, mt, Tt] = Ut;
              const Ot = qt(tt(pt + kt, ht + mt, Lt + Tt), Rt);
              Ot && (0, bt.M)(Gt, Ot, it[et]) && (At |= 1 << et)
            })), At
          }(tt, pt, ht, Rt, rt),
          ot = et ? function(tt) {
            var pt;
            return !0 === (null === (pt = Yt(tt)) || void 0 === pt ? void 0 : pt.full)
          }(Ot) : Dt(tt, pt, ht, Rt, rt, ft);
        return (0, Lt.h)((0, At.o)(rt, ft, ot))
      }
    }
  },
  41038: (tt, pt, ht) => {
    function Lt(tt, pt) {
      return null === tt || null === pt ? tt === pt : tt[0] === pt[0] && tt[1] === pt[1] && tt[2] === pt[2]
    }

    function Rt(tt) {
      return [tt[0] + .5, tt[1] + .5, tt[2] + .5]
    }
    ht.d(pt, {
      b: () => Rt,
      c: () => Lt
    })
  },
  42380: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt,
      g: () => At
    });
    const Lt = ["Chest", "Loot Chest", "Moonstone Chest"],
      Rt = [{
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

    function At(tt) {
      return Rt.find((pt => pt.exactMatch ? tt === pt.name : tt.includes(pt.name)))
    }
  },
  41070: (tt, pt, ht) => {
    function Lt(tt) {
      return tt.includes("Leaf Bed")
    }

    function Rt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !Lt(tt)
    }

    function At(tt) {
      return tt.includes(" Strongbed")
    }

    function bt(tt) {
      return Lt(tt) || Rt(tt) || At(tt)
    }
    ht.d(pt, {
      d: () => bt,
      h: () => Lt,
      i: () => At,
      j: () => Rt
    })
  },
  41068: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => et
    });
    var Lt = ht(41070),
      Rt = ht(11932);
    const At = [],
      bt = [],
      Ut = [],
      Gt = [];
    for (const kt of Object.keys(Rt.l))(0, Lt.h)(kt) ? At.push(kt) : (0, Lt.j)(kt) && bt.push(kt), (0, Lt.i)(kt) && Ut.push(kt), (kt.includes(" Bed Head") || kt.includes(" Strongbed Head")) && Gt.push(kt);
    const et = {
      leafBeds: At,
      woolBeds: bt,
      strongBeds: Ut,
      beds: [...At, ...bt, ...Ut],
      bedHeads: Gt,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42796: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);