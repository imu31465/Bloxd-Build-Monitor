export const id = 26;
export const ids = [26];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  38340: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Nt,
      i: () => Bt,
      l: () => Yt,
      o: () => Tt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(64),
      Dt = bt(1478),
      Qt = bt(1545),
      Ct = bt(1473),
      Jt = bt(1308),
      Vt = bt(1204),
      pt = bt(38344),
      It = bt(1317);

    function Tt(tt) {
      const [jt, bt] = (0, Kt.useState)((() => (0, pt.m)(tt)));
      return (0, Kt.useEffect)((() => (bt((0, pt.m)(tt)), (0, pt.I)((() => {
        bt((0, pt.m)(tt))
      })))), [tt]), jt
    }

    function nt(tt, jt) {
      "function" === typeof tt ? tt(jt) : tt && (tt.current = jt)
    }

    function ot(tt) {
      let {
        tutorial: jt,
        step: bt,
        enabled: dt = !0
      } = tt;
      const qt = Tt(jt);
      return dt && qt === bt
    }

    function rt(tt, jt) {
      const bt = (0, pt.n)(tt),
        dt = bt.indexOf(jt);
      return !bt.slice(dt + 1).some((jt => (0, pt.v)(tt, jt)))
    }

    function it(tt, jt, bt, dt) {
      let {
        tutorial: qt,
        step: Kt,
        waitForClick: Wt = !1,
        onPrevious: Dt
      } = tt;
      const Qt = jt && (0, pt.r)(qt, Kt),
        Ct = jt && !rt(qt, Kt),
        Vt = Wt ? dt : bt;
      let It = null;
      Qt ? It = () => {
        null === Dt || void 0 === Dt || Dt(), (0, pt.p)(qt, Kt)
      } : Ct && (It = () => {
        (0, pt.j)(qt)
      }), (0, Jt.m)("popup", null !== Vt && void 0 !== Vt ? Vt : bt, It, jt && null !== Vt, null, Qt ? void 0 : "controller:menusSkipTutorial")
    }

    function Rt(tt) {
      let {
        tutorial: jt,
        step: bt,
        text: dt,
        waitForClick: qt = !1,
        onPrevious: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Vt.J)(), Dt = rt(jt, bt);
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, It.jsx)("div", {
          className: "TutorialStepText",
          children: dt
        }), (0, It.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, pt.r)(jt, bt) && (0, It.jsx)(Qt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Kt || void 0 === Kt || Kt(), (0, pt.p)(jt, bt)
            },
            children: Wt("tutorial:back")
          }), !qt && (0, It.jsx)(Qt.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, pt.f)(bt)
            },
            padDefaultFocus: !0,
            children: Wt(Dt ? "tutorial:done" : "tutorial:next")
          }), !Dt && (0, It.jsx)(Qt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, pt.j)(jt)
            },
            children: Wt("tutorial:skip")
          })]
        })]
      })
    }
    const zt = 6;

    function lt(tt) {
      let {
        rect: jt,
        margin: bt
      } = tt;
      const dt = Math.max(0, jt.top - bt),
        qt = jt.bottom + bt,
        Kt = Math.max(0, jt.left - bt),
        Wt = jt.right + bt;
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dt
          }
        }), (0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qt,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dt,
            left: 0,
            width: Kt,
            height: qt - dt
          }
        }), (0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dt,
            left: Wt,
            right: 0,
            height: qt - dt
          }
        })]
      })
    }

    function Bt(tt) {
      let {
        target: jt,
        placement: bt,
        boxRef: dt,
        className: Qt,
        spotlight: Jt = !0,
        spotlightMargin: Vt = zt,
        children: pt
      } = tt;
      const {
        getArrowProps: Tt,
        getTooltipProps: nt,
        setTooltipRef: ot,
        setTriggerRef: rt,
        update: it
      } = (0, Dt.b)({
        placement: bt,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Vt]
      });
      (0, Kt.useLayoutEffect)((() => {
        rt(jt)
      }), [jt, rt]);
      const Rt = function(tt, jt) {
        const [bt, dt] = (0, Kt.useState)(null);
        return (0, Kt.useEffect)((() => {
          if (!jt || !tt) return void dt(null);
          let bt = 0,
            qt = null;
          const Kt = () => {
            const jt = tt.getBoundingClientRect();
            qt && jt.left === qt.left && jt.top === qt.top && jt.width === qt.width && jt.height === qt.height || (qt = jt, dt(jt)), bt = requestAnimationFrame(Kt)
          };
          return Kt(), () => {
            cancelAnimationFrame(bt)
          }
        }), [tt, jt]), bt
      }(jt, Jt);
      (0, Kt.useEffect)((() => {
        null === it || void 0 === it || it()
      }), [Rt, it]), (0, Kt.useEffect)((() => {
        if (Jt || !jt || !it) return;
        const tt = new ResizeObserver((() => {
          it()
        }));
        return tt.observe(jt), jt.parentElement && tt.observe(jt.parentElement), () => {
          tt.disconnect()
        }
      }), [jt, Jt, it]), (0, Kt.useEffect)((() => {
        Jt && (null === jt || void 0 === jt || jt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jt, Jt]);
      const Bt = (0, Kt.useCallback)((tt => {
        ot(tt), dt && (dt.current = tt)
      }), [ot, dt]);
      return (0, Wt.createPortal)((0, It.jsxs)(It.Fragment, {
        children: [Rt && (0, It.jsx)(lt, {
          rect: Rt,
          margin: Vt
        }), (0, It.jsxs)("div", {
          ref: Bt,
          ...nt({
            className: qt()("tooltip-container SmallTextLight TutorialStep", Qt)
          }),
          children: [pt, (0, It.jsx)("div", {
            ...Tt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Ct.j)())
    }
    const Yt = (0, Kt.forwardRef)((function(tt, jt) {
      let {
        placement: bt = "right",
        children: dt,
        ...qt
      } = tt;
      const Wt = ot(qt),
        Dt = (0, Kt.useRef)(null),
        Qt = (0, Kt.useRef)(null);
      it(qt, Wt, Dt, Qt);
      const [Ct, Jt] = (0, Kt.useState)(null), Vt = dt.ref, pt = (0, Kt.useCallback)((tt => {
        Qt.current = tt, Jt(tt), nt(jt, tt), nt(Vt, tt)
      }), [jt, Vt]);
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, Kt.cloneElement)(dt, {
          ref: pt
        }), Wt && (0, It.jsx)(Bt, {
          target: Ct,
          placement: bt,
          boxRef: Dt,
          children: (0, It.jsx)(Rt, {
            ...qt
          })
        })]
      })
    }));

    function Nt(tt) {
      const jt = ot(tt),
        bt = (0, Kt.useRef)(null);
      return it(tt, jt, bt, null), jt ? (0, Wt.createPortal)((0, It.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, It.jsx)("div", {
          ref: bt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, It.jsx)(Rt, {
            ...tt
          })
        })
      }), (0, Ct.j)()) : null
    }
  },
  38187: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      h: () => Ct,
      i: () => Jt,
      m: () => Tt
    });
    var dt = bt(44),
      qt = bt(4334),
      Kt = bt(3518),
      Wt = bt(19);
    const Dt = 8,
      Qt = "InGameHeaderContainer",
      Ct = "TopRightElements";

    function Jt(tt) {
      const [jt] = (0, qt.c)(), [bt, Kt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const jt = document.querySelector(`.${Qt}`),
          bt = document.querySelector(`.${Ct}`),
          dt = () => {
            const dt = tt.getBoundingClientRect(),
              qt = jt ? jt.getBoundingClientRect().right : 0,
              Wt = bt ? bt.getBoundingClientRect().left : window.innerWidth,
              Qt = dt.left < qt + Dt,
              Ct = dt.right > Wt - Dt;
            Kt(Qt || Ct)
          };
        dt();
        const qt = new ResizeObserver(dt);
        return qt.observe(tt), jt && qt.observe(jt), bt && qt.observe(bt), () => {
          qt.disconnect()
        }
      }), [tt, jt]), bt
    }
    const Vt = `.InGameUi .${Qt}`,
      pt = [Vt, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      It = 1e3;

    function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [qt, Qt] = (0, dt.useState)(null);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const dt = new ResizeObserver((() => {
          Ct()
        }));
        dt.observe(tt), jt && jt !== tt && dt.observe(jt);
        let qt = [];

        function Ct() {
          var Kt, Wt, Ct;
          const Jt = tt.getBoundingClientRect(),
            It = function() {
              const tt = pt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              for (const jt of tt) qt.includes(jt) || dt.observe(jt);
              for (const jt of qt) tt.includes(jt) || dt.unobserve(jt);
              return qt = tt, tt
            }(),
            Tt = It.filter((tt => {
              const jt = tt.getBoundingClientRect();
              return jt.width > 0 && jt.height > 0 && Jt.left < jt.right + Dt && Jt.right > jt.left - Dt
            }));
          if (0 === Tt.length && !bt) return void Qt(null);
          const nt = It.find((tt => tt.matches(Vt))),
            ot = Math.max(null !== (Kt = null === nt || void 0 === nt ? void 0 : nt.getBoundingClientRect().bottom) && void 0 !== Kt ? Kt : 0, ...Tt.map((tt => tt.getBoundingClientRect().bottom))),
            rt = null !== (Wt = null === jt || void 0 === jt || null === (Ct = jt.offsetParent) || void 0 === Ct ? void 0 : Ct.getBoundingClientRect().top) && void 0 !== Wt ? Wt : 0;
          Qt(Math.ceil(ot + Dt / 2) - Math.round(rt))
        }
        const Jt = setInterval(Ct, It);
        Ct(), window.addEventListener("resize", Ct);
        const Tt = (0, Wt.o)(Kt.g, Ct);
        return () => {
          dt.disconnect(), clearInterval(Jt), window.removeEventListener("resize", Ct), Tt()
        }
      }), [tt, jt, bt]), qt
    }
  },
  39574: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Ct,
      f: () => dt,
      h: () => Dt,
      i: () => qt,
      j: () => Wt,
      l: () => Kt
    });
    const dt = 1.001,
      qt = .501,
      Kt = .025,
      Wt = .75,
      Dt = .08,
      Qt = 4;

    function Ct() {
      const tt = qt,
        jt = Kt,
        bt = tt - jt / 2,
        dt = (2 * tt - 2 * jt) / (2 * Qt - 1),
        Wt = [];
      for (const qt of [-bt, bt])
        for (const Kt of [-bt, bt])
          for (let bt = 0; bt < Qt; bt++) {
            const Dt = -tt + jt + dt * (2 * bt + .5);
            Wt.push([dt, jt, jt, Dt, qt, Kt]), Wt.push([jt, dt, jt, qt, Dt, Kt]), Wt.push([jt, jt, dt, qt, Kt, Dt])
          }
      for (const qt of [-bt, bt])
        for (const tt of [-bt, bt])
          for (const dt of [-bt, bt]) Wt.push([jt, jt, jt, qt, tt, dt]);
      return Wt
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  39990: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => Dt,
      f: () => Qt
    });
    const dt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qt = [0, 1, 2, 0, 2, 3],
      Kt = [4, 5];

    function Wt(tt, jt, bt, dt, qt) {
      for (let Wt = 0; Wt < 6; Wt++) Kt.includes(Wt) === qt && Ct(tt, jt, bt, dt, Wt)
    }

    function Dt(tt, jt, bt, dt) {
      for (let qt = 0; qt < 6; qt++) Ct(tt, jt, bt, dt, qt)
    }

    function Qt(tt, jt, bt, Kt, Wt) {
      for (let Dt = 0; Dt < 6; Dt++)
        for (const Qt of [0, 1]) {
          const [Ct, Jt, Vt] = [Qt + 2, Qt + 1, (Qt + 3) % 4], pt = tt.length / 3;
          for (const [jt, qt] of [
              [Qt, Jt],
              [Ct, Jt],
              [Ct, Vt],
              [Qt, Vt]
            ])
            for (let Qt = 0; Qt < 3; Qt++) {
              const Ct = dt[3 * (4 * Dt + jt) + Qt],
                Jt = dt[3 * (4 * Dt + qt) + Qt];
              tt.push((Ct + (Jt - Ct) * Wt) * Kt / 2 + bt[Qt])
            }
          for (const tt of qt) jt.push(pt + tt)
        }
    }

    function Ct(tt, jt, bt, Kt, Wt) {
      let [Dt, Qt, Ct] = bt, [Jt, Vt, pt] = Kt;
      const It = tt.length / 3;
      for (let qt = 4 * Wt; qt < 4 * Wt + 4; qt++) tt.push(dt[3 * qt] * Jt / 2 + Dt, dt[3 * qt + 1] * Vt / 2 + Qt, dt[3 * qt + 2] * pt / 2 + Ct);
      for (const dt of qt) jt.push(It + dt)
    }
  },
  41035: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      k: () => Wt,
      n: () => Ct,
      p: () => Jt
    });
    var dt = bt(41043),
      qt = bt(39990);
    const Kt = .35,
      Wt = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Dt = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Qt = [.95, .2, .15];
    class Ct {
      constructor() {
        this.groups = []
      }
      add(tt, jt, bt, qt, Kt) {
        let Wt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dt.c;
        for (const dt of this.groups)
          if (pt(dt, qt, Kt)) return dt.cells.push(tt, jt, bt), void dt.boxes.push(Wt);
        this.groups.push({
          rgb: qt,
          look: Kt,
          cells: [tt, jt, bt],
          boxes: [Wt]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Jt {
      constructor(tt) {
        this.api = tt, this.shown = []
      }
      show(tt) {
        const jt = [];
        for (const bt of tt) {
          const tt = this.shown.findIndex((tt => {
            let {
              group: jt
            } = tt;
            return pt(jt, bt.rgb, bt.look) && It(jt, bt)
          })); - 1 === tt ? jt.push(this.build(bt)) : (jt.push(this.shown[tt]), this.shown.splice(tt, 1))
        }
        this.dispose(), this.shown = jt
      }
      dispose() {
        for (const {
            meshes: tt
          }
          of this.shown)
          for (const jt of tt) this.api.disposeGameMesh(jt);
        this.shown = []
      }
      build(tt) {
        const {
          rgb: jt,
          look: bt,
          boxes: dt
        } = tt, Wt = [jt[0] + (1 - jt[0]) * Kt, jt[1] + (1 - jt[1]) * Kt, jt[2] + (1 - jt[2]) * Kt], Dt = [this.buildMesh(tt.cells, jt, bt.alpha, ((tt, jt, qt, Kt) => {
          Vt(tt, jt, qt, dt[Kt], bt.size, !1)
        })), this.buildMesh(tt.cells, Wt, bt.alpha, ((tt, jt, qt, Kt) => {
          Vt(tt, jt, qt, dt[Kt], bt.size, !0)
        }))];
        return bt.crossed && Dt.push(this.buildMesh(tt.cells, jt, .9, ((tt, jt, dt) => {
          (0, qt.f)(tt, jt, dt, bt.size + .01, .12)
        }))), {
          group: tt,
          meshes: Dt
        }
      }
      buildMesh(tt, jt, bt, dt) {
        const qt = [tt[0], tt[1], tt[2]],
          Kt = [],
          Wt = [];
        for (let Dt = 0; Dt < tt.length; Dt += 3) dt(Kt, Wt, [tt[Dt] - qt[0] + .5, tt[Dt + 1] - qt[1] + .5, tt[Dt + 2] - qt[2] + .5], Dt / 3);
        return this.api.createGameMesh({
          positions: Kt,
          indices: Wt
        }, {
          rgb: [jt[0], jt[1], jt[2]],
          alpha: bt
        }, qt)
      }
    }

    function Vt(tt, jt, bt, dt, Kt, Wt) {
      for (let Dt = 0; Dt < dt.length; Dt += 6) {
        const Qt = [0, 0, 0],
          Ct = [0, 0, 0];
        for (let tt = 0; tt < 3; tt++) Qt[tt] = bt[tt] + ((dt[Dt + tt] + dt[Dt + tt + 3]) / 2 - .5) * Kt, Ct[tt] = (dt[Dt + tt + 3] - dt[Dt + tt]) * Kt;
        (0, qt.d)(tt, jt, Qt, Ct, Wt)
      }
    }

    function pt(tt, jt, bt) {
      return tt.rgb[0] === jt[0] && tt.rgb[1] === jt[1] && tt.rgb[2] === jt[2] && tt.look === bt
    }

    function It(tt, jt) {
      if (tt.cells.length !== jt.cells.length) return !1;
      for (let bt = 0; bt < tt.cells.length; bt++)
        if (tt.cells[bt] !== jt.cells[bt]) return !1;
      return tt.boxes.every(((tt, bt) => tt === jt.boxes[bt]))
    }
  },
  41048: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => pd
    });
    const dt = [0, 90, 180, 270],
      qt = "plotsblueprint";
    var Kt = bt(44),
      Wt = bt(3398),
      Dt = bt(16),
      Qt = bt(1539),
      Ct = bt(2116),
      Jt = bt(1204),
      Vt = bt(1116),
      pt = bt.n(Vt),
      It = bt(1745),
      Tt = bt(41051),
      nt = bt(38134),
      ot = bt(1434),
      rt = bt(2051),
      it = bt(2110),
      Rt = bt(4661),
      zt = bt(1880);

    function lt() {}
    const Bt = (0, Kt.createContext)({
      hint: null,
      journalRef: lt,
      placementCardRef: lt,
      buildRef: lt
    });
    var Yt = bt(19);
    const Nt = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      vt = {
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
      Ot = ["small", "medium", "large"].flatMap((tt => Nt.flat().filter((jt => vt[jt].tier === tt))));

    function St(tt) {
      return vt[tt]
    }
    const Mt = new Map(Nt.flatMap((tt => tt.slice(1).map(((jt, bt) => [jt, tt[bt]])))));

    function Ht(tt) {
      var jt;
      return null !== (jt = Mt.get(tt)) && void 0 !== jt ? jt : null
    }
    const ct = {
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

    function st(tt, jt) {
      const bt = new Set(tt),
        dt = function(tt) {
          const jt = new Set(tt);
          return new Set(Ot.filter((tt => {
            const bt = Ht(tt);
            return null === bt || jt.has(bt)
          })))
        }(bt);
      return Ot.map((tt => {
        const qt = tt === jt;
        if (bt.has(tt)) return {
          id: tt,
          active: qt,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Kt = ct[tt],
          Wt = void 0 === Kt || Kt.firstBuild && bt.size > 0 ? null : Kt.key;
        return dt.has(tt) ? {
          id: tt,
          active: qt,
          note: Wt,
          state: "open",
          unlockedBy: null
        } : {
          id: tt,
          active: qt,
          note: Wt,
          state: "locked",
          unlockedBy: Ht(tt)
        }
      }))
    }
    const mt = "plotsJournalChanged";
    class et {
      constructor(tt, jt) {
        this.api = tt, this.placement = jt, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.KJ(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = tt => {
          this.placement.start(tt), (0, Wt.l)()
        }, this.putAway = () => {
          this.api.sendCommand(`${qt} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      RJ(tt) {
        let [, jt, bt] = tt;
        this.pages = st(jt, bt), Yt.k.kC(mt, this.pages, !0)
      }
      openFromServer(tt) {
        let [, jt] = tt;
        this.openRequested = jt, this.BJ()
      }
      BJ() {
        const tt = this.openRequested;
        null === tt || Dt.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, It.u)() || (0, zt.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = tt, (0, Wt.A)()))
      }
      KJ(tt) {
        this.reported.has(tt) || (this.reported.add(tt), this.api.sendCommand(`${qt} report ${tt}`))
      }
    }
    var Ut = bt(1317);
    const Gt = "KeyJ";

    function xt(tt) {
      let {
        journal: jt
      } = tt;
      const bt = (0, Qt.j)(mt, jt.getPages()),
        {
          isTouchScreen: dt
        } = (0, Dt.m)(["isTouchScreen"]),
        {
          t: qt
        } = (0, Jt.J)(),
        Ct = (0, Kt.useContext)(Bt),
        Vt = null !== bt;
      return (0, Kt.useEffect)((() => Vt ? (0, Tt.b)(Gt) : void 0), [Vt]), (0, Rt.c)((tt => Vt && tt.code === Gt && !tt.repeat && !(0, zt.isTypingInInput)()), (tt => {
        (0, It.F)(tt, !0, Wt.A)
      })), null === bt ? null : (0, Ut.jsx)(nt.f, {
        placement: "topRight",
        children: (0, Ut.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ut.jsxs)("button", {
            ref: Ct.journalRef,
            type: "button",
            className: pt()("PlotsJournalButton SmallTextBold", {
              Touch: dt
            }),
            onClick: Wt.A,
            children: [(0, Ut.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ut.jsx)(rt.d, {
                itemName: "Book",
                amount: 0
              })
            }), qt("plotsGame:journalButton"), !dt && (0, Ut.jsx)(it.c, {
              className: "PlotsJournalButtonKey",
              keyCode: Gt
            }), "openJournal" === Ct.hint && (0, Ut.jsx)(ot.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var ht = bt(5751);
    const Zt = [0, 90, 180, 270],
      Pt = /^(meta\|rot\d)\|([lrud]+)$/,
      ut = "nesw",
      gt = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Xt = function(tt) {
        const jt = new WeakMap;
        return (bt, dt) => {
          let qt = jt.get(bt);
          return void 0 === qt && (qt = tt(bt, dt), jt.set(bt, qt)), qt
        }
      }((tt => new Et(tt)));
    class Et {
      constructor(tt) {
        this.blockMetadata = tt, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const jt = new Set(Object.keys(tt).map((jt => tt[jt].id)));
        jt.add(0), this.maxBlockId = Math.max(...jt)
      }
      static
      for (tt) {
        return Xt(tt)
      }
      getBlockIdMapping(tt, jt) {
        const bt = this.getBlockIdMappingKey(tt, jt);
        let dt = this.blockIdMappings.get(bt);
        return void 0 === dt && Zt.includes(tt) && (dt = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, tt, jt), this.blockIdMappings.set(bt, dt)), dt
      }
      turnBlockId(tt, jt, bt) {
        return this.mapBlockId(this.blockMetadata[tt], jt, this.getRotationMapping(jt, bt), bt)
      }
      getBlockIdMappingKey(tt, jt) {
        return `r${tt}|m${Number(jt)}`
      }
      createBlockIdMapping(tt, jt, bt, dt) {
        const qt = new Uint16Array(jt + 1),
          Kt = this.getRotationMapping(bt, dt);
        for (const Wt in tt) {
          const jt = tt[Wt];
          qt[jt.id] = this.mapBlockId(jt, bt, Kt, dt)
        }
        return qt
      }
      getRotationMapping(tt, jt) {
        const bt = Math.round(tt / 90),
          dt = new Uint8Array(4);
        for (let qt = 0; qt < 4; qt++) dt[qt] = (4 + qt - bt) % 4;
        if (jt) {
          let tt = dt[0];
          dt[0] = dt[1], dt[1] = tt, tt = dt[2], dt[2] = dt[3], dt[3] = tt
        }
        return dt
      }
      mapBlockId(tt, jt, bt, dt) {
        var qt;
        const {
          blockMetadata: Kt
        } = this, Wt = Math.round(jt / 90), {
          id: Dt,
          meta: Qt
        } = tt, {
          rot: Ct,
          rootName: Jt,
          metaStr: Vt
        } = Qt;
        let pt;
        const [, It, Tt] = null !== (qt = gt.exec(Vt)) && void 0 !== qt ? qt : [];
        if (void 0 !== It) {
          var nt, ot;
          pt = null !== (nt = null === (ot = Kt[`${Jt}|meta|${[ut.split("").filter(((tt,jt)=>It.split("").some((tt=>{const bt=ut.indexOf(tt);return((dt?3-bt:bt)+Wt)%4===jt})))).join(""),Tt].filter(Boolean).join("|")}`]) || void 0 === ot ? void 0 : ot.id) && void 0 !== nt ? nt : Dt
        } else if (null === Ct) pt = Dt;
        else {
          var rt, it;
          const tt = bt[Ct - 1] + 1;
          let jt = Vt.replace(`rot${Ct}`, `rot${tt}`);
          dt && Qt.stairsCorner && (jt = jt.replace(/(Left|Right)$/, (tt => "Left" === tt ? "Right" : "Left"))), dt && "Chest" === Jt && (jt = jt.replace(/\|(left|right)$/, ((tt, jt) => "left" === jt ? "|right" : "|left")));
          const qt = Pt.exec(jt);
          if (dt && null !== qt) {
            const tt = "lrud".split("").filter((tt => qt[2].includes("l" === tt ? "r" : "r" === tt ? "l" : tt)));
            jt = `${qt[1]}|${tt.join("")}`
          }
          const Wt = `${Jt}|${jt}`;
          if (pt = null !== (rt = null === (it = Kt[Wt]) || void 0 === it ? void 0 : it.id) && void 0 !== rt ? rt : null, null === pt) {
            const tt = Kt[Jt];
            pt = tt.rootMetaDesc === Wt ? tt.id : Dt
          }
        }
        return pt
      }
    }

    function Ft(tt, jt, bt) {
      let {
        xRotationMappedOrigin: dt,
        shouldSwapXZ: qt
      } = bt;
      const Kt = qt ? jt : tt;
      return null === dt ? Kt : dt - Kt
    }

    function yt(tt, jt, bt) {
      let {
        zRotationMappedOrigin: dt,
        shouldSwapXZ: qt
      } = bt;
      const Kt = qt ? tt : jt;
      return null === dt ? Kt : dt - Kt
    }
    const Lt = {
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
      kt = new Map;

    function ft(tt, jt) {
      const bt = `${tt}|${jt}`;
      let dt = kt.get(bt);
      if (void 0 === dt) {
        const {
          size: qt,
          palette: Kt,
          layers: Wt
        } = Lt[tt], Dt = 90 === jt || 270 === jt, [Qt, Ct] = Dt ? [qt[2], qt[0]] : [qt[0], qt[2]], Jt = function(tt, jt, bt) {
          let dt = null,
            qt = null,
            Kt = !1;
          switch (tt) {
            case 0:
              break;
            case 90:
              dt = jt - 1, Kt = !0;
              break;
            case 180:
              dt = jt - 1, qt = bt - 1;
              break;
            case 270:
              qt = bt - 1, Kt = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${tt}`)
          }
          return {
            xRotationMappedOrigin: dt,
            zRotationMappedOrigin: qt,
            shouldSwapXZ: Kt
          }
        }(jt, Qt, Ct), Vt = Et.for(ht.h), pt = Kt.map((tt => (0, ht.e)(Vt.turnBlockId((0, ht.j)(tt), jt, !1)))), It = [];
        Wt.forEach(((tt, jt) => {
          tt.split(" ").forEach(((tt, bt) => {
            for (let dt = 0; dt < tt.length; dt++)
              if ("." !== tt[dt]) {
                const qt = [Ft(dt, bt, Jt), jt, yt(dt, bt, Jt)];
                It.push({
                  offset: qt,
                  block: pt[tt.charCodeAt(dt) - "a".charCodeAt(0)]
                })
              }
          }))
        })), dt = {
          size: [Qt, qt[1], Ct],
          cells: It
        }, kt.set(bt, dt)
      }
      return dt
    }
    const wt = "plotsBuildProgressChanged",
      At = new Map;

    function tj(tt, jt, bt) {
      let dt = 0,
        qt = 0;
      return function(tt) {
        let jt = At.get(tt);
        if (void 0 === jt) {
          const dt = [];
          for (const {
              offset: jt
            }
            of ft(tt, 0).cells) {
            var bt;
            dt[jt[1]] = (null !== (bt = dt[jt[1]]) && void 0 !== bt ? bt : 0) + 1
          }
          jt = dt, At.set(tt, jt)
        }
        return jt
      }(tt).forEach(((tt, bt) => {
        dt += tt, bt > jt && (qt += tt)
      })), {
        id: tt,
        filled: dt - qt - bt,
        total: dt
      }
    }
    class jj {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(tt) {
        this.shown = tt, this.topOpen = 0, null === tt && this.kC(null)
      }
      update(tt, jt, bt) {
        const dt = this.shown;
        null !== dt && (tt >= jt && (this.topOpen = bt), this.kC(tj(dt.id, jt - dt.y, tt >= jt ? bt : this.topOpen + bt)))
      }
      kC(tt) {
        const jt = this.progress;
        (null === tt || void 0 === tt ? void 0 : tt.id) === (null === jt || void 0 === jt ? void 0 : jt.id) && (null === tt || void 0 === tt ? void 0 : tt.filled) === (null === jt || void 0 === jt ? void 0 : jt.filled) && (null === tt || void 0 === tt ? void 0 : tt.total) === (null === jt || void 0 === jt ? void 0 : jt.total) || (this.progress = tt, Yt.k.kC(wt, tt, !0))
      }
    }
    const bj = "plotsPlotChanged",
      dj = "plotsGuideChanged",
      qj = "plotsGuideDone";
    class Kj {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(tt) {
        this.plot = tt, Yt.k.kC(bj, tt, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(tt) {
        this.guide = tt, Yt.k.kC(dj, tt, !0)
      }
      receiveGuideDone() {
        Yt.k.kC(qj, void 0, !0)
      }
    }
    var Wj = bt(1308),
      Dj = bt(40024),
      aj = bt(38340),
      Qj = bt(1563);

    function Cj(tt) {
      let {
        onSkip: jt,
        className: bt
      } = tt;
      const {
        t: dt
      } = (0, Jt.J)();
      return (0, Ut.jsx)("button", {
        type: "button",
        className: pt()("PlotsGuideSkipButton", bt),
        ...(0, Qj.e)(jt, "pointerup"),
        children: dt("tutorial:skip")
      })
    }

    function Jj(tt) {
      let {
        target: jt,
        placement: bt,
        spotlight: dt = null,
        children: qt
      } = tt;
      const {
        t: Wt
      } = (0, Jt.J)(), Dt = (0, Kt.useRef)(jt);
      return Dt.current = jt, (0, Wj.m)("popup", Dt, null === dt ? null : dt.onSkip, null !== dt, null, "controller:menusSkipTutorial"), (0, Ut.jsxs)(aj.i, {
        target: jt,
        placement: bt,
        className: pt()("PlotsGuideBubble", {
          Passive: null === dt
        }),
        spotlight: null !== dt,
        spotlightMargin: 30,
        children: [(0, Ut.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ut.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Dj,
            alt: "",
            draggable: !1
          }), (0, Ut.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Wt("plotsGame:maverickName")
          }), null !== dt && (0, Ut.jsx)(Cj, {
            onSkip: dt.onSkip
          })]
        }), (0, Ut.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: qt
        })]
      })
    }

    function Vj(tt) {
      let {
        className: jt,
        icon: bt,
        title: dt,
        children: qt
      } = tt;
      return (0, Ut.jsxs)("div", {
        className: pt()("PlotsCard", jt),
        role: "status",
        children: [(0, Ut.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ut.jsx)(ot.d, {
            name: bt
          })
        }), (0, Ut.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ut.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: dt
          }), qt]
        })]
      })
    }

    function pj(tt) {
      let {
        progress: jt,
        goal: bt
      } = tt;
      const dt = Math.min(jt, bt);
      return (0, Ut.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ut.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": bt,
          "aria-valuenow": dt,
          children: (0, Ut.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${dt/bt})`
            }
          })
        }), (0, Ut.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [dt, "/", bt]
        })]
      })
    }

    function Ij(tt) {
      let {
        progress: jt,
        guide: bt
      } = tt;
      const {
        t: dt
      } = (0, Jt.J)(), {
        isTouchScreen: qt
      } = (0, Dt.m)(["isTouchScreen"]), Kt = jt.filled < 5;
      return (0, Ut.jsxs)(Ut.Fragment, {
        children: [(Kt || jt.total - jt.filled <= 5) && (0, Ut.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ut.jsx)("div", {
            ref: bt.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ut.jsx)(ot.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ut.jsx)(nt.f, {
          placement: "bottom",
          children: (0, Ut.jsxs)(Vj, {
            icon: "hammer",
            title: dt(St(jt.id).displayName.translationKey),
            children: [Kt && (0, Ut.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: qt ? dt("plotsGame:guideBuildTouch") : Tj(dt)
            }), (0, Ut.jsx)(pj, {
              progress: jt.filled,
              goal: jt.total
            })]
          })
        })]
      })
    }

    function Tj(tt) {
      const jt = Ct.y["alt-fire"][0];
      return "Mouse3" === jt ? tt("plotsGame:guideBuildRightClick") : tt("plotsGame:guideBuildKeys", {
        key: (0, Ct.p)(jt)
      })
    }

    function nj() {
      return (0, Ut.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ut.jsx)(ot.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var oj = bt(1328),
      rj = bt(3666),
      ij = bt(39873),
      Rj = bt(39692),
      zj = bt(38391),
      lj = bt(5781),
      Bj = bt(5800),
      Yj = bt(348),
      Nj = bt(39297);
    const vj = new Map([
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
      Oj = [...zj.b.blockRemoveActionRoots, ...Rj.c, ...lj.k, "Board", "Code Block", "Custom Lobby Block"],
      Sj = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Mj = null;

    function Hj() {
      return Mj ??= function() {
        const tt = cj(),
          jt = Math.max(...tt.map((tt => ht.h[tt].id))) + 1,
          bt = new Int32Array(jt),
          dt = new Int32Array(jt),
          qt = new Uint8Array(jt).fill(1),
          Kt = new Uint8Array(jt),
          Wt = new Uint8Array(jt),
          Dt = new Array(jt).fill("Air"),
          Qt = new Map,
          Ct = tt => {
            let jt = Qt.get(tt);
            return void 0 === jt && (jt = Qt.size + 1, Qt.set(tt, jt)), jt
          },
          Jt = new Set(Oj);
        for (const pt of tt) {
          var Vt;
          const {
            id: tt,
            meta: jt,
            altActionable: Qt,
            canBePlacedOver: It
          } = ht.h[pt];
          bt[tt] = Ct(sj(pt));
          const Tt = jt.stairsCorner;
          if (null === Tt) dt[tt] = bt[tt];
          else {
            const bt = Tt.endsWith("Right");
            dt[tt] = Ct(`${jt.rootName}|rot${bt?jt.rot%4+1:jt.rot}|${jt.halfblockPlacement}|${Tt.replace("Right","Left")}`)
          }
          qt[tt] = It ? 1 : 0, Kt[tt] = Qt || null !== jt.open || pt in Nj.c || Jt.has(jt.rootName) || void 0 !== (0, Rj.f)(jt.rootName) ? 1 : 0;
          const {
            rootName: nt
          } = jt;
          Wt[tt] = null !== jt.open || Rj.c.includes(nt) || nt.includes("Bookshelf") || nt.includes("Mailbox") ? 1 : 0, Dt[tt] = null !== (Vt = (0, ij.h)(tt)) && void 0 !== Vt ? Vt : nt
        }
        return {
          kinds: bt,
          shapes: dt,
          empty: qt,
          inUse: Kt,
          ownAltActionMessage: Wt,
          placingItems: Dt
        }
      }(), Mj
    }

    function cj() {
      return Object.keys(ht.h).filter((tt => ht.h[tt].name === tt))
    }

    function sj(tt) {
      var jt;
      const bt = ht.h[tt],
        {
          rootName: dt,
          rot: qt
        } = bt.meta,
        [, ...Kt] = (null !== (jt = bt.rootMetaDesc) && void 0 !== jt ? jt : tt).split("|"),
        Wt = Kt.filter((tt => !("meta" === tt || Sj.test(tt) || (0, Bj.D)(bt) && /^[nesw]+$/.test(tt) || lj.k.includes(dt) && /^[lrud]+$/.test(tt) || Yj.K.includes(dt) && /^(left|right)$/.test(tt))));
      return [dt, ...Wt].map((tt => "fenceGate" === bt.model && tt === `rot${qt}` ? "rot" + ((qt - 1) % 2 + 1) : tt)).join("|")
    }

    function mj(tt, jt) {
      const {
        kinds: bt,
        shapes: dt
      } = Hj();
      return bt[tt] === bt[jt] || dt[tt] === dt[jt]
    }

    function ej(tt) {
      return 1 === Hj().empty[tt]
    }

    function Uj(tt) {
      return Hj().placingItems[tt]
    }

    function Gj(tt) {
      return vj.get(ht.h[tt].meta.rootName)
    }
    var xj = bt(41043),
      hj = bt(182);
    class Zj {
      constructor(tt) {
        this.api = tt, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(tt) {
        const jt = hj.e.VJ;
        this.chunks = [];
        for (let bt = 0; bt < tt.length; bt += 3) {
          const dt = Math.floor(tt[bt] / jt),
            qt = Math.floor(tt[bt + 1] / jt),
            Kt = Math.floor(tt[bt + 2] / jt);
          this.watches(dt, qt, Kt) || this.chunks.push(dt, qt, Kt)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const tt = performance.now();
        if (tt - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = tt;
        let jt = !1;
        for (let bt = 0; bt < this.chunks.length; bt += 3) {
          const tt = this.api.getChunkVersion(this.chunks[bt], this.chunks[bt + 1], this.chunks[bt + 2]);
          this.versions[bt / 3] !== tt && (this.versions[bt / 3] = tt, jt = !0)
        }
        return jt
      }
      watches(tt, jt, bt) {
        for (let dt = 0; dt < this.chunks.length; dt += 3)
          if (this.chunks[dt] === tt && this.chunks[dt + 1] === jt && this.chunks[dt + 2] === bt) return !0;
        return !1
      }
    }
    var Pj = bt(41035);

    function uj(tt, jt, bt, dt, qt) {
      if (!tt.isBlockInLoadedChunk(jt, dt - 6, bt) || !tt.isBlockInLoadedChunk(jt, dt + 6 + qt, bt) || !tt.canModifyBlockAt(jt, dt, bt)) return NaN;
      let Kt = dt - 1;
      if (0 !== tt.getBlockId(jt, Kt, bt)) {
        for (; Kt < dt + 6 && 0 !== tt.getBlockId(jt, Kt + 1, bt);) Kt++;
        return Kt
      }
      for (; Kt > dt - 6;)
        if (Kt--, 0 !== tt.getBlockId(jt, Kt, bt)) return Kt;
      return NaN
    }

    function gj(tt, jt, bt, dt, qt) {
      let Kt = 0;
      for (let Wt = dt + 1; Wt <= dt + qt; Wt++) 0 !== tt.getBlockId(jt, Wt, bt) && Kt++;
      return Kt
    }

    function Xj(tt) {
      const jt = new Map;
      for (const Wt of tt) {
        var bt;
        if (Number.isNaN(Wt)) return null;
        jt.set(Wt, (null !== (bt = jt.get(Wt)) && void 0 !== bt ? bt : 0) + 1)
      }
      let dt = NaN,
        qt = 0;
      for (const [Wt, Dt] of jt)(Dt > qt || Dt === qt && Wt < dt) && (dt = Wt, qt = Dt);
      let Kt = 0;
      for (const Wt of tt) Kt += Math.abs(Wt - dt);
      return Kt
    }

    function Ej(tt, jt, bt, dt) {
      const {
        eye: qt,
        forward: Kt,
        tanHalfFovX: Wt,
        tanHalfFovY: Dt
      } = tt, [Qt, Ct] = function(tt) {
        let [jt, bt, dt] = tt;
        const qt = Math.hypot(jt, dt),
          [Kt, Wt] = [dt / qt, -jt / qt];
        return [
          [Kt, 0, Wt],
          [bt * Wt, dt * Kt - jt * Wt, -bt * Kt]
        ]
      }(Kt), [Jt, Vt] = [jt * Wt, bt * Dt], pt = Kt[0] + Jt * Qt[0] + Vt * Ct[0], It = Kt[1] + Vt * Ct[1], Tt = Kt[2] + Jt * Qt[2] + Vt * Ct[2], nt = (dt - qt[1]) / It;
      return nt > 0 && nt < 1 / 0 ? [qt[0] + nt * pt, qt[2] + nt * Tt] : null
    }
    const Fj = "plotsBlueprintPlacementChanged",
      yj = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Lj {
      constructor(tt, jt) {
        this.api = tt, this.localPlayerId = jt, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = tt => {
          var jt, bt, dt, Kt;
          const Wt = null !== (jt = null === (bt = this.placing) || void 0 === bt ? void 0 : bt.rotation) && void 0 !== jt ? jt : 0,
            {
              size: Dt
            } = ft(tt, Wt),
            Qt = this.api.zB(this.localPlayerId),
            [Ct, Jt] = null !== (dt = null !== (Kt = function(tt, jt, bt, dt) {
              const [qt, Kt, Wt] = jt, [Dt, Qt, Ct] = [Math.floor(bt[0]), Math.floor(bt[1]), Math.floor(bt[2])], Jt = 6 + Math.max(qt, Wt) / 2, [Vt, pt] = [Math.ceil(Jt + qt / 2), Math.ceil(Jt + Wt / 2)], [It, Tt] = [Dt - Vt, Ct - pt], [nt, ot] = [2 * Vt + 1, 2 * pt + 1], rt = new Float64Array(nt * ot), it = new Uint16Array(nt * ot);
              for (let Yt = 0; Yt < nt; Yt++)
                for (let jt = 0; jt < ot; jt++) {
                  const bt = uj(tt, It + Yt, Tt + jt, Qt, Kt);
                  rt[Yt * ot + jt] = bt, Number.isNaN(bt) || (it[Yt * ot + jt] = gj(tt, It + Yt, Tt + jt, bt, Kt))
                }
              const Rt = Math.hypot(dt[0], dt[2]),
                zt = [];
              let lt = null,
                Bt = 1 / 0;
              for (let Yt = 0; Yt + qt <= nt; Yt++)
                for (let tt = 0; tt + Wt <= ot; tt++) {
                  const [jt, Kt] = [It + Yt, Tt + tt], [Qt, Vt] = [jt + qt / 2 - bt[0], Kt + Wt / 2 - bt[2]], pt = Math.hypot(Qt, Vt);
                  if (pt > Jt || Dt >= jt - 2 && Dt < jt + qt + 2 && Ct >= Kt - 2 && Ct < Kt + Wt + 2) continue;
                  zt.length = 0;
                  let nt = 0;
                  for (let bt = 0; bt < qt; bt++)
                    for (let jt = 0; jt < Wt; jt++) zt.push(rt[(Yt + bt) * ot + tt + jt]), nt += it[(Yt + bt) * ot + tt + jt];
                  const Nt = Xj(zt);
                  if (null === Nt) continue;
                  const vt = pt + 3 * (Nt + nt) + (1 - (0 === Rt ? 1 : (Qt * dt[0] + Vt * dt[2]) / (pt * Rt))) / 2 * 6;
                  vt < Bt && (Bt = vt, lt = [jt, Kt])
                }
              return lt
            }(this.api, Dt, Qt, this.camera.forward)) && void 0 !== Kt ? Kt : this.cornerOnTarget(Dt)) && void 0 !== dt ? dt : [Math.floor(Qt[0]) + 2, Math.floor(Qt[2])];
          this.placing = {
            id: tt,
            rotation: Wt,
            corner: [Ct, this.playerLevel(), Jt],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${qt} preview`)
        }, this.rotate = () => {
          const {
            id: tt,
            rotation: jt,
            corner: bt
          } = this.placing, qt = dt[(dt.indexOf(jt) + 1) % dt.length], [Kt, , Wt] = ft(tt, jt).size, [Dt, , Qt] = ft(tt, qt).size;
          this.moveTo(bt[0] + Math.floor(Kt / 2) - Math.floor(Dt / 2), bt[2] + Math.floor(Wt / 2) - Math.floor(Qt / 2), qt)
        }, this.hoverAt = (tt, jt) => {
          this.placing.hover = [tt, jt], this.moveCentreTo(this.camera, tt, jt)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (tt, jt) => {
          const bt = this.placing,
            {
              eye: dt,
              forward: qt,
              tanHalfFovX: Kt,
              tanHalfFovY: Wt
            } = this.camera,
            Dt = {
              eye: [dt[0], dt[1], dt[2]],
              forward: [qt[0], qt[1], qt[2]],
              tanHalfFovX: Kt,
              tanHalfFovY: Wt
            },
            Qt = bt.corner[1],
            Ct = Ej(Dt, tt, jt, Qt);
          bt.hover = null, bt.drag = Ct && {
            view: Dt,
            ground: Ct,
            corner: [bt.corner[0], bt.corner[2]],
            level: Qt
          }
        }, this.dragTo = (tt, jt) => {
          const bt = this.placing.drag,
            dt = bt && Ej(bt.view, tt, jt, bt.level);
          null !== bt && null !== dt && this.moveTo(bt.corner[0] + Math.round(dt[0] - bt.ground[0]), bt.corner[1] + Math.round(dt[1] - bt.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const tt = this.view;
          tt.waiting || (tt.blocked ? this.kC({
            ...tt,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const tt = this.placing,
            {
              id: jt,
              rotation: bt,
              corner: dt
            } = tt;
          this.api.sendCommand(`${qt} place ${jt} ${dt.join(" ")} ${bt}`), tt.sent = {
            atMs: performance.now(),
            corner: [...dt],
            rotation: bt,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${qt} preview off`))
        }, this.chunkWatch = new Zj(tt), this.meshes = new Pj.p(tt)
      }
      getView() {
        return this.view
      }
      BJ() {
        const tt = this.placing;
        null !== tt && (null !== tt.sent && !tt.sent.timedOut && performance.now() - tt.sent.atMs > 3e3 ? (tt.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(tt) || this.chunkWatch.changed() || this.view.settled !== kj(tt, this.view.blocked)) && this.update())
      }
      afterRender(tt) {
        ! function(tt, jt) {
          for (let bt = 0; bt < 3; bt++) jt.eye[bt] = tt.cameraPosition[bt], jt.forward[bt] = tt.cameraDirection[bt];
          jt.tanHalfFovX = tt.tanHalfFovX, jt.tanHalfFovY = tt.tanHalfFovY
        }(tt, this.camera);
        const jt = this.placing;
        null !== jt && null !== jt.hover && this.moveCentreTo(this.camera, jt.hover[0], jt.hover[1])
      }
      RJ(tt) {
        const jt = this.placing;
        if (null === jt || null === jt.sent || "active" !== tt[0]) return;
        const {
          sent: bt
        } = jt, [, dt, qt, Kt, Wt, Dt, Qt] = tt;
        qt && dt === jt.id && Qt === bt.rotation && Kt === bt.corner[0] && Wt === bt.corner[1] && Dt === bt.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(tt) {
        let [jt, , bt] = tt;
        const dt = this.api.getTargetedBlock();
        if (null === dt) return null;
        const [qt, , Kt] = dt.position;
        return [qt - Math.floor(jt / 2), Kt - Math.floor(bt / 2)]
      }
      playerLevel() {
        var tt;
        const [jt, bt, dt] = this.api.zB(this.localPlayerId);
        if (null !== (tt = this.api.getLocalPlayerMovement()) && void 0 !== tt && tt.onGround) return Math.ceil(bt - .01);
        const [qt, Kt, Wt] = [Math.floor(jt), Math.floor(bt), Math.floor(dt)];
        for (let Dt = Kt; Dt >= Kt - 2; Dt--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(qt, Dt, Wt))) return Dt + 1;
        return Kt
      }
      followPlayerLevel(tt) {
        if (fj(tt)) return !1;
        const jt = this.playerLevel();
        return jt !== tt.corner[1] && (tt.corner[1] = jt, !0)
      }
      moveCentreTo(tt, jt, bt) {
        const dt = this.placing,
          qt = Ej(tt, jt, bt, dt.corner[1]);
        if (null !== qt) {
          const [tt, , jt] = ft(dt.id, dt.rotation).size;
          this.moveTo(Math.round(qt[0] - tt / 2), Math.round(qt[1] - jt / 2))
        }
      }
      moveTo(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const dt = this.placing;
        if (fj(dt)) return;
        const [qt, Kt, Wt] = dt.corner;
        if (this.centreOnPlot(qt, Wt) && !this.centreOnPlot(tt, jt, bt))
          if (this.centreOnPlot(tt, Wt, bt)) jt = Wt;
          else {
            if (!this.centreOnPlot(qt, jt, bt)) return;
            tt = qt
          } tt === qt && jt === Wt && bt === dt.rotation || (dt.rotation = bt, dt.corner = [tt, Kt, jt], dt.moved = !0, dt.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: dt,
          corner: qt
        } = this.placing, [Kt, , Wt] = ft(dt, bt).size;
        return this.api.canModifyBlockAt(tt + Math.floor(Kt / 2), qt[1], jt + Math.floor(Wt / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.kC(null)
      }
      update() {
        const {
          id: tt,
          rotation: jt,
          corner: bt,
          refusals: dt
        } = this.placing, qt = new Pj.n, Kt = [];
        let Wt = !1,
          Dt = 0;
        for (const {
            offset: Vt,
            block: pt
          }
          of ft(tt, jt).cells) {
          const [tt, jt, dt] = [bt[0] + Vt[0], bt[1] + Vt[1], bt[2] + Vt[2]];
          Kt.push(tt, jt, dt);
          const Qt = !this.api.canModifyBlockAt(tt, jt, dt),
            Ct = this.api.getBlockId(tt, jt, dt),
            Jt = !ej(Ct) && !mj(this.api.blockNameToBlockId(pt), Ct);
          Wt ||= Qt, Dt += Jt ? 1 : 0, Qt || Jt ? qt.add(tt, jt, dt, Pj.g, Pj.c) : qt.add(tt, jt, dt, Gj(pt), yj, (0, xj.e)(pt))
        }
        this.chunkWatch.watch(Kt), this.meshes.show(qt.toArray());
        const Qt = this.view,
          Ct = fj(this.placing),
          Jt = kj(this.placing, Wt);
        (null === Qt || void 0 === Qt ? void 0 : Qt.id) === tt && Qt.blocked === Wt && Qt.toClear === Dt && Qt.waiting === Ct && Qt.refusals === dt && Qt.settled === Jt || this.kC({
          id: tt,
          blocked: Wt,
          toClear: Dt,
          waiting: Ct,
          refusals: dt,
          settled: Jt
        })
      }
      kC(tt) {
        this.view = tt, Yt.k.kC(Fj, tt, !0)
      }
    }

    function kj(tt, jt) {
      let {
        moved: bt,
        stillSinceMs: dt
      } = tt;
      return !jt && performance.now() - dt >= (bt ? 1500 : 6e3)
    }

    function fj(tt) {
      let {
        sent: jt
      } = tt;
      return null !== jt && !jt.timedOut
    }
    var wj = bt(5289);
    class Aj {
      constructor(tt) {
        this.placement = tt, this.press = null
      }
      down(tt) {
        if (null !== this.press) return !1;
        const {
          id: jt,
          mouse: bt,
          x: dt,
          y: qt,
          atMs: Kt
        } = tt;
        return this.press = {
          id: jt,
          mouse: bt,
          x: dt,
          y: qt,
          atMs: Kt,
          moved: !1
        }, bt || this.placement.beginDrag(tt.ndcX, tt.ndcY), !0
      }
      move(tt) {
        const jt = this.press;
        null !== jt && jt.id === tt.id && (jt.moved ||= Math.hypot(tt.x - jt.x, tt.y - jt.y) > 8), tt.mouse ? this.placement.hoverAt(tt.ndcX, tt.ndcY) : (null === jt || void 0 === jt ? void 0 : jt.id) === tt.id && this.placement.dragTo(tt.ndcX, tt.ndcY)
      }
      up(tt) {
        const jt = this.press;
        (null === jt || void 0 === jt ? void 0 : jt.id) === tt.id && (this.move(tt), this.end(), !jt.moved && (jt.mouse || tt.atMs - jt.atMs <= 250) && this.placement.tap())
      }
      cancel(tt) {
        var jt;
        (null === (jt = this.press) || void 0 === jt ? void 0 : jt.id) === tt && this.end()
      }
      leave(tt) {
        let {
          id: jt,
          mouse: bt
        } = tt;
        bt && this.placement.endHover(), this.cancel(jt)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const tb = "PlotsPlacementLayer";

    function jb(tt) {
      let {
        placement: jt
      } = tt;
      return null === (0, Qt.j)(Fj, jt.getView()) ? null : (0, Ut.jsx)(bb, {
        placement: jt
      })
    }

    function bb(tt) {
      let {
        placement: jt
      } = tt;
      (0, wj.c)(!0, !0, tb);
      const bt = (0, Kt.useMemo)((() => new Aj(jt)), [jt]);
      return (0, Ut.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: tt => {
          "mouse" === tt.pointerType && 0 !== tt.button || !bt.down(db(tt)) || tt.currentTarget.setPointerCapture(tt.pointerId)
        },
        onPointerMove: tt => {
          bt.move(db(tt))
        },
        onPointerUp: tt => {
          bt.up(db(tt))
        },
        onPointerCancel: tt => {
          bt.cancel(tt.pointerId)
        },
        onLostPointerCapture: tt => {
          bt.cancel(tt.pointerId)
        },
        onPointerLeave: tt => {
          bt.leave(db(tt))
        },
        "aria-hidden": !0
      })
    }

    function db(tt) {
      const {
        left: jt,
        top: bt,
        width: dt,
        height: qt
      } = tt.currentTarget.getBoundingClientRect();
      return {
        id: tt.pointerId,
        mouse: "mouse" === tt.pointerType,
        x: tt.clientX,
        y: tt.clientY,
        ndcX: (tt.clientX - jt) / dt * 2 - 1,
        ndcY: 1 - (tt.clientY - bt) / qt * 2,
        atMs: tt.timeStamp
      }
    }

    function qb() {
      return (0, oj.r)().some((tt => tt !== oj.e && tt !== tb))
    }
    const Kb = 2500;

    function Wb(tt) {
      let {
        hud: jt,
        guide: bt,
        tracker: dt,
        placement: qt,
        children: Wt
      } = tt;
      const {
        t: Vt
      } = (0, Jt.J)(), {
        isTouchScreen: pt
      } = (0, Dt.m)(["isTouchScreen"]), It = (0, Qt.j)(dj, jt.getGuide()), Tt = (0, Qt.j)(bj, jt.getPlot()), nt = (0, Qt.j)(wt, dt.get()), ot = function(tt) {
        const {
          openInGameMenuName: jt,
          openEverythingMenuName: bt,
          loadingOverlayVisible: dt
        } = (0, Dt.m)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), qt = (0, rj.e)(), [Wt, Ct] = (0, Kt.useState)(qb);
        (0, Kt.useEffect)((() => {
          const tt = () => {
            Ct(qb())
          };
          tt();
          const jt = (0, oj.o)(tt),
            bt = (0, oj.n)(tt);
          return () => {
            jt(), bt()
          }
        }), []);
        const Jt = (0, Qt.j)(Fj, tt.getView()),
          Vt = "clientGame" === jt;
        return {
          hudHidden: qt || dt,
          journalOpen: Vt,
          covered: Wt || null !== bt || null !== jt && !Vt,
          placing: null === Jt ? null : Jt.settled ? "placeBuild" : "placeSpot"
        }
      }(qt), rt = function(tt, jt, bt) {
        return "none" === tt[0] || bt.hudHidden || bt.journalOpen || bt.covered ? null : null !== bt.placing ? bt.placing : null !== jt ? "build" : "choose" === tt[1] ? "openJournal" : null
      }(It, null === nt ? null : nt.id, ot), it = function() {
        const [tt, jt] = (0, Kt.useState)(null), [bt, dt] = (0, Kt.useState)(!1);
        return (0, Qt.g)(qj, (() => {
          jt(performance.now())
        })), (0, Kt.useEffect)((() => {
          if (null === tt) return;
          const jt = window.setTimeout((() => {
              dt(!0)
            }), Kb),
            bt = window.setTimeout((() => {
              dt(!1)
            }), 7500);
          return () => {
            window.clearTimeout(jt), window.clearTimeout(bt)
          }
        }), [tt]), bt
      }() && !ot.hudHidden && !ot.covered && !ot.journalOpen && null === ot.placing, [Rt, zt] = (0, Kt.useState)(!1);
      (0, Kt.useEffect)((() => {
        ot.journalOpen && zt(!0)
      }), [ot.journalOpen]);
      const [lt, Yt] = (0, Kt.useState)(null), [Nt, vt] = (0, Kt.useState)(null), [Ot, St] = (0, Kt.useState)(null), Mt = (0, Kt.useMemo)((() => ({
        hint: rt,
        journalRef: Yt,
        placementCardRef: vt,
        buildRef: St
      })), [rt]), Ht = "plot" === Tt[0] && "own" === Tt[5], ct = pt && !Rt && Ht ? {
        onSkip: bt.skip
      } : null;
      return (0, Ut.jsxs)(Bt.Provider, {
        value: Mt,
        children: [Wt, "openJournal" === rt && null !== lt && (0, Ut.jsx)(Jj, {
          target: lt,
          placement: "left",
          spotlight: ct,
          children: pt ? Vt("plotsGame:guideOpenJournal") : Vt("plotsGame:guideOpenJournalKeys", {
            key: (0, Ct.p)(Gt)
          })
        }), "placeSpot" === rt && null !== Nt && (0, Ut.jsxs)(Ut.Fragment, {
          children: [pt && (0, Ut.jsx)(nj, {}), (0, Ut.jsx)(Jj, {
            target: Nt,
            placement: "top",
            children: Vt(pt ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === rt && null !== Ot && null !== Nt && (0, Ut.jsx)(Jj, {
          target: pt ? Ot : Nt,
          placement: "top",
          children: Vt(pt ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === rt && null !== nt && (0, Ut.jsx)(Ij, {
          progress: nt,
          guide: bt
        }), it && null !== lt && (0, Ut.jsx)(Jj, {
          target: lt,
          placement: "left",
          children: Vt("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Db = bt(39960),
      ab = bt(39965);
    class Qb {
      constructor(tt, jt, bt) {
        this.api = tt, this.localPlayerId = jt, this.nextCell = bt, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = tt => {
          this.hand = tt
        }
      }
      afterRender(tt) {
        const jt = this.hand;
        if (null === jt) return;
        const bt = this.nextCell.get();
        if (null === bt) return void(0, Db.f)(jt, !0);
        const dt = (0, ab.b)(jt, tt, this.api.getPositionView(this.localPlayerId), bt, 1, 40);
        null !== dt && (0, Db.d)(jt, Math.round(100 * dt.x) / 100, Math.round(100 * dt.y) / 100)
      }
    }
    var Cb = bt(1545),
      Jb = bt(5285),
      Vb = bt(1130);
    const pb = {
        farm_hut: bt.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: bt.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: bt.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: bt.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: bt.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: bt.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: bt.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: bt.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: bt.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: bt.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: bt.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: bt.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Ib = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Tb = ["market_stand", "rusticHome_tent", "farm_hut"].map((tt => ({
        id: tt,
        blocks: ft(tt, 0).cells.length
      }))).sort(((tt, jt) => tt.blocks - jt.blocks)).map(((tt, jt) => ({
        ...tt,
        effortKey: Ib[jt]
      })));

    function nb(tt) {
      let {
        onBuild: jt
      } = tt;
      const {
        t: bt
      } = (0, Jt.J)();
      return (0, Ut.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ut.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ut.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: bt("plotsGame:guidePickTitle")
          }), (0, Ut.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ut.jsx)("img", {
              src: Dj,
              alt: "",
              draggable: !1
            }), bt("plotsGame:guidePickNote")]
          }), (0, Ut.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Tb.map((tt => {
              let {
                id: dt,
                blocks: qt,
                effortKey: Kt
              } = tt;
              return (0, Ut.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ut.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    jt(dt)
                  },
                  children: (0, Ut.jsx)("img", {
                    src: pb[dt],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ut.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ut.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ut.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: bt(St(dt).displayName.translationKey)
                    }), (0, Ut.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: bt(Kt)
                    }), (0, Ut.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: bt("plotsGame:journalBlocks", {
                        blocks: String(qt)
                      })
                    })]
                  }), (0, Ut.jsx)(Cb.q, {
                    onClick: () => {
                      jt(dt)
                    },
                    children: bt("plotsGame:placementBuild")
                  })]
                })]
              }, dt)
            }))
          })]
        })
      })
    }

    function ob(tt) {
      let {
        direction: jt,
        disabled: bt,
        onTurn: dt
      } = tt;
      const {
        t: qt
      } = (0, Jt.J)();
      return (0, Ut.jsx)("div", {
        className: pt()("PlotsJournalArrow", jt),
        children: (0, Ut.jsx)(Cb.f, {
          disabled: bt,
          ariaLabel: qt("Forward" === jt ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            dt(jt)
          },
          children: (0, Ut.jsx)(ot.d, {
            name: "angle-up"
          })
        })
      })
    }
    const rb = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function ib(tt) {
      let {
        page: jt,
        building: bt,
        onBuild: dt,
        onPutAway: qt
      } = tt;
      const {
        t: Kt
      } = (0, Jt.J)(), {
        displayName: Wt,
        tier: Dt
      } = St(jt.id), Qt = ft(jt.id, 0).cells.length, Ct = "locked" === jt.state, Vt = bt ? Cb.f : Cb.q;
      return (0, Ut.jsxs)("article", {
        className: pt()("PlotsJournalPage", {
          Locked: Ct
        }),
        children: [(0, Ut.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Kt(Wt.translationKey)
        }), (0, Ut.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Kt(rb[Dt]), " \xb7 ", Kt("plotsGame:journalBlocks", {
            blocks: String(Qt)
          })]
        }), (0, Ut.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Ot.map((tt => (0, Ut.jsx)("img", {
            className: pt()({
              Shown: tt === jt.id
            }),
            src: pb[tt],
            alt: "",
            draggable: !1
          }, tt))), "completed" === jt.state && (0, Ut.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Kt("plotsGame:journalBuilt")
          }), Ct && (0, Ut.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ut.jsx)(ot.d, {
              name: "lock"
            })
          })]
        }), null !== jt.note && (0, Ut.jsx)("p", {
          className: "PlotsJournalNote",
          children: Kt(jt.note)
        }), (0, Ut.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === jt.state && (0, Ut.jsx)("p", {
            className: "PlotsJournalHint",
            children: Kt("plotsGame:journalLocked", {
              name: Kt(St(jt.unlockedBy).displayName.translationKey)
            })
          }), jt.active && (0, Ut.jsxs)(Ut.Fragment, {
            children: [(0, Ut.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Kt("plotsGame:journalBuilding")
            }), (0, Ut.jsx)(Cb.j, {
              onClick: qt,
              children: Kt("plotsGame:journalPutAway")
            })]
          }), !Ct && !jt.active && (0, Ut.jsx)(Vt, {
            onClick: () => {
              dt(jt.id)
            },
            children: Kt("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Rb(tt) {
      let {
        className: jt,
        page: bt,
        hidden: dt,
        building: qt,
        journal: Kt
      } = tt;
      return (0, Ut.jsxs)("div", {
        ref: tt => {
          null !== tt && (tt.inert = dt)
        },
        className: pt()("PlotsJournalSide", jt),
        children: [void 0 !== bt && (0, Ut.jsx)(ib, {
          page: bt,
          building: qt,
          onBuild: Kt.build,
          onPutAway: Kt.putAway
        }), void 0 === bt && (0, Ut.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var zb = bt(2031);

    function lb(tt) {
      return Math.cos((0, zb.k)(tt))
    }

    function Bb(tt) {
      return (0, zb.y)(Math.acos(Yj.e.clamp(tt, -1, 1)))
    }

    function Yb(tt, jt, bt, dt, qt) {
      const Kt = Math.abs(jt - tt),
        Wt = (0, zb.y)(qt / (bt * Math.abs(Math.sin((0, zb.k)(tt))))),
        Dt = 450 * Math.min(1, Kt / dt),
        Qt = Wt > 0 ? 3 * Kt / Wt : 1 / 0;
      return Math.round(Math.max(120, Math.min(Dt, Qt)))
    }
    class Nb {
      constructor() {
        this.samples = []
      }
      add(tt, jt) {
        for (this.samples.push({
            x: tt,
            at: jt
          }); jt - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const tt = this.samples[0],
          jt = this.samples[this.samples.length - 1];
        return jt.at > tt.at ? (jt.x - tt.x) / (jt.at - tt.at) : 0
      }
    }

    function vb(tt) {
      return Bb(new DOMMatrixReadOnly(getComputedStyle(tt).transform).m11)
    }

    function Ob(tt, jt) {
      tt.style.transform = `rotateY(${-jt}deg)`, tt.classList.add("Turning")
    }

    function Sb(tt, jt, bt) {
      const [dt, qt] = (0, Kt.useState)(bt), Wt = (0, Kt.useRef)(null), Dt = (0, Kt.useRef)(null), Qt = (0, Kt.useRef)({
        Forward: null,
        Back: null
      }), Ct = jt ? 2 : 1, Jt = jt ? 180 : 90, Vt = dt - dt % Ct, pt = Vt > 0, It = Vt + Ct < tt, Tt = (0, Kt.useCallback)((() => {
        const tt = Dt.current;
        return null === tt ? Vt : (Dt.current = null, tt.animation.cancel(), (jt = Qt.current[tt.direction]).style.transform = "", jt.classList.remove("Turning"), null === tt.next ? Vt : (qt(tt.next), tt.next));
        var jt
      }), [Vt]), nt = (0, Kt.useCallback)(((tt, jt, bt, dt) => {
        const qt = Qt.current[tt],
          Kt = vb(qt),
          Wt = jt === ("Forward" === tt) ? Jt : 0;
        Ob(qt, Wt);
        const Vt = qt.animate([{
          transform: `rotateY(${-Kt}deg)`
        }, {
          transform: `rotateY(${-Wt}deg)`
        }], {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : Yb(Kt, Wt, qt.offsetWidth, Jt, Wt > Kt ? -bt : bt),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Dt.current = {
          direction: tt,
          animation: Vt,
          next: jt ? dt + ("Forward" === tt ? Ct : -Ct) : null
        }, Vt.onfinish = () => {
          var tt;
          (null === (tt = Dt.current) || void 0 === tt ? void 0 : tt.animation) === Vt && Tt()
        }
      }), [Ct, Jt, Tt]), ot = (0, Kt.useCallback)((jt => {
        if (null !== Wt.current) return;
        const bt = Tt();
        ("Forward" === jt ? bt + Ct < tt : bt > 0) && nt(jt, !0, 0, bt)
      }), [Tt, nt, Ct, tt]);
      (0, Kt.useEffect)((() => () => {
        var tt;
        null === (tt = Dt.current) || void 0 === tt || tt.animation.cancel()
      }), []), (0, Kt.useEffect)((() => {
        const tt = tt => {
          var jt;
          tt.pointerId !== (null === (jt = Wt.current) || void 0 === jt ? void 0 : jt.pointerId) || Wt.current.following || (Wt.current = null)
        };
        return window.addEventListener("pointerup", tt), () => {
          window.removeEventListener("pointerup", tt)
        }
      }), []);
      const rt = (tt, jt, bt) => {
          const dt = function(tt, jt, bt, dt) {
            return (tt < 0 ? bt : dt) ? Yj.e.clampAbs(tt, jt) : Math.sign(tt) * jt * (1 - 1 / (.55 * Math.abs(tt) / jt + 1))
          }(tt.base + bt, Ct * tt.width, It, pt);
          return "Forward" === jt ? Math.min(dt, 0) : Math.max(dt, 0)
        },
        it = (tt, jt) => {
          const bt = Wt.current;
          if (Wt.current = null, null === bt.direction) return;
          bt.speed.add(tt, jt);
          const dt = bt.speed.get(),
            qt = rt(bt, bt.direction, tt - bt.x);
          nt(bt.direction, null !== function(tt, jt, bt, dt, qt) {
            if (Math.abs(jt) >= .3 ? Math.sign(jt) !== Math.sign(tt) : Math.abs(tt) < .5 * bt) return null;
            const Kt = tt < 0 ? "Forward" : "Back";
            return ("Forward" === Kt ? dt : qt) ? Kt : null
          }(qt, dt, Ct * bt.width, It, pt), dt, Vt)
        },
        Rt = {
          onPointerDown: tt => {
            var jt;
            if (!tt.isPrimary || 0 !== tt.button || null !== Dt.current && null !== tt.target.closest("button")) return;
            const bt = new Nb;
            bt.add(tt.clientX, tt.timeStamp);
            const dt = Qt.current.Forward.offsetWidth,
              qt = Dt.current;
            Dt.current = null;
            let Kt = 0;
            if (null !== qt) {
              const jt = Qt.current[qt.direction],
                bt = vb(jt);
              qt.animation.cancel(), Ob(jt, bt), Kt = function(tt, jt, bt, dt) {
                return (tt < 0 ? bt : dt) ? tt : Math.sign(tt) * jt * (1 / (1 - Math.min(Math.abs(tt) / jt, .99)) - 1) / .55
              }(function(tt, jt, bt, dt) {
                return bt * (lb(jt) - lb("Forward" === tt ? 0 : dt))
              }(qt.direction, bt, dt, Jt), Ct * dt, It, pt), tt.currentTarget.setPointerCapture(tt.pointerId)
            }
            Wt.current = {
              pointerId: tt.pointerId,
              x: tt.clientX,
              y: tt.clientY,
              base: Kt,
              width: dt,
              following: null !== qt,
              direction: null !== (jt = null === qt || void 0 === qt ? void 0 : qt.direction) && void 0 !== jt ? jt : null,
              speed: bt
            }
          },
          onPointerMove: tt => {
            const jt = Wt.current;
            if (null === jt || tt.pointerId !== jt.pointerId) return;
            if (0 === tt.buttons) return void it(tt.clientX, tt.timeStamp);
            const bt = tt.clientX - jt.x;
            !jt.following && function(tt, jt) {
              return Math.abs(tt) > 8 && Math.abs(tt) > Math.abs(jt)
            }(bt, tt.clientY - jt.y) && (jt.following = !0, jt.direction = bt < 0 ? "Forward" : "Back", tt.currentTarget.setPointerCapture(tt.pointerId)), null !== jt.direction && (jt.speed.add(tt.clientX, tt.timeStamp), Ob(Qt.current[jt.direction], function(tt, jt, bt, dt) {
              const qt = bt * lb("Forward" === tt ? 0 : dt) + jt;
              return Yj.e.clamp(Bb(qt / bt), 0, dt)
            }(jt.direction, rt(jt, jt.direction, bt), jt.width, Jt)))
          },
          onPointerUp: tt => {
            var jt;
            tt.pointerId === (null === (jt = Wt.current) || void 0 === jt ? void 0 : jt.pointerId) && it(tt.clientX, tt.timeStamp)
          },
          onPointerCancel: tt => {
            const jt = Wt.current;
            tt.pointerId === (null === jt || void 0 === jt ? void 0 : jt.pointerId) && (Wt.current = null, null !== jt.direction && nt(jt.direction, !1, 0, Vt))
          }
        };
      return {
        first: Vt,
        step: Ct,
        canGoBack: pt,
        canGoForward: It,
        turnPage: ot,
        leaves: Qt,
        pagesHandlers: Rt
      }
    }

    function Mb(tt, jt) {
      return tt > jt && tt >= 600
    }

    function Hb(tt) {
      let {
        journal: jt,
        hud: bt,
        guide: dt
      } = tt;
      const {
        t: qt
      } = (0, Jt.J)(), Dt = (0, Qt.j)(mt, jt.getPages()), Ct = (0, Qt.j)(dj, bt.getGuide()), Vt = Dt.find((tt => tt.active)), It = (Tt = Ct, nt = void 0 === Vt ? null : Vt.id, "active" === Tt[0] && null === nt);
      var Tt, nt;
      const ot = (0, Vb.l)(Mb),
        {
          first: rt,
          step: it,
          canGoBack: lt,
          canGoForward: Bt,
          turnPage: Yt,
          leaves: Nt,
          pagesHandlers: vt
        } = Sb(Dt.length, ot, (() => function(tt) {
          const jt = tt.findIndex((tt => tt.active));
          return -1 !== jt ? jt : Math.max(0, tt.findIndex((tt => "open" === tt.state)))
        }(Dt)));
      (0, Kt.useEffect)((() => {
        jt.onOpened()
      }), [jt]), (0, Rt.c)((tt => !It && ("ArrowLeft" === tt.code || "ArrowRight" === tt.code) && !(0, zt.isTypingInInput)()), (tt => {
        tt.stopPropagation(), Yt("ArrowLeft" === tt.code ? "Back" : "Forward")
      }));
      const Ot = void 0 !== Vt,
        St = (tt, bt, dt) => (0, Ut.jsx)(Rb, {
          className: tt,
          page: bt >= 0 && bt < Dt.length ? Dt[bt] : void 0,
          hidden: dt,
          building: Ot,
          journal: jt
        });
      return (0, Ut.jsx)(Jb.b, {
        close: Wt.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, Ut.jsxs)("section", {
          className: pt()("PlotsJournal", {
            Spread: ot
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": qt("plotsGame:journalTitle"),
          children: [(0, Ut.jsx)(Cb.n, {
            className: "PlotsJournalClose",
            onClick: Wt.o
          }), "active" === Ct[0] && (0, Ut.jsx)(Cj, {
            className: "PlotsJournalGuideSkip",
            onSkip: dt.skip
          }), It && (0, Ut.jsx)(nb, {
            onBuild: jt.build
          }), !It && (0, Ut.jsx)(ob, {
            direction: "Back",
            disabled: !lt,
            onTurn: Yt
          }), (0, Ut.jsx)("div", {
            hidden: It,
            className: "PlotsJournalBookPages",
            ...vt,
            children: (0, Ut.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [ot && St("Left", rt - 2, !0), St("Right", rt + 2 * it - 1, !0), (0, Ut.jsxs)("div", {
                ref: tt => {
                  Nt.current.Back = tt
                },
                className: "PlotsJournalLeaf Back",
                children: [St("Recto", rt - 1, !0), ot && St("Verso", rt, !1)]
              }), (0, Ut.jsxs)("div", {
                ref: tt => {
                  Nt.current.Forward = tt
                },
                className: "PlotsJournalLeaf Forward",
                children: [St("Recto", rt + it - 1, !1), ot && St("Verso", rt + it, !0)]
              })]
            })
          }), !It && (0, Ut.jsx)(ob, {
            direction: "Forward",
            disabled: !Bt,
            onTurn: Yt
          })]
        })
      })
    }

    function cb(tt, jt, bt, dt, qt) {
      const Kt = Math.hypot(...jt.dir);
      if (!Number.isFinite(Kt) || 0 === Kt) return -1;
      const {
        from: Wt,
        reach: Dt,
        solid: Qt
      } = jt, Ct = [jt.dir[0] / Kt, jt.dir[1] / Kt, jt.dir[2] / Kt], Jt = null === Qt ? Dt : Math.min(Dt, function(tt, jt, bt) {
        const dt = sb(tt, jt, bt);
        if (dt !== 1 / 0) return dt;
        return (bt[0] + .5 - tt[0]) * jt[0] + (bt[1] + .5 - tt[1]) * jt[1] + (bt[2] + .5 - tt[2]) * jt[2]
      }(Wt, Ct, Qt) + .75);
      let Vt = -1,
        pt = 1 / 0,
        It = 1 / 0;
      for (let Tt = 0; Tt < tt.length; Tt += 4) {
        const jt = [tt[Tt], tt[Tt + 1], tt[Tt + 2]],
          Kt = qt(Tt) ? Dt : Jt;
        let Qt = -1,
          nt = sb(Wt, Ct, jt);
        if (nt > Kt) {
          const tt = [jt[0] + .5 - Wt[0], jt[1] + .5 - Wt[1], jt[2] + .5 - Wt[2]];
          if (nt = tt[0] * Ct[0] + tt[1] * Ct[1] + tt[2] * Ct[2], nt <= 0 || nt > Kt) continue;
          if (Qt = Math.hypot(tt[0] - nt * Ct[0], tt[1] - nt * Ct[1], tt[2] - nt * Ct[2]), Qt > .7 || !dt(Tt)) continue
        }(Qt < pt || Qt === pt && nt < It) && bt(Tt) && (Vt = Tt, pt = Qt, It = nt)
      }
      return Vt
    }

    function sb(tt, jt, bt) {
      let dt = 0,
        qt = 1 / 0;
      for (let Kt = 0; Kt < 3; Kt++) {
        const Wt = bt[Kt] - tt[Kt];
        if (0 === jt[Kt]) {
          if (Wt > 0 || Wt + 1 < 0) return 1 / 0;
          continue
        }
        const Dt = Wt / jt[Kt],
          Qt = (Wt + 1) / jt[Kt];
        dt = Math.max(dt, Math.min(Dt, Qt)), qt = Math.min(qt, Math.max(Dt, Qt))
      }
      return dt <= qt ? dt : 1 / 0
    }
    var mb = bt(38360),
      eb = bt(39574),
      Ub = bt(39990);
    const Gb = [1, 1, 1];
    class xb {
      constructor(tt) {
        this.api = tt, this.meshes = null, this.shown = null
      }
      show(tt) {
        if (!(0, mb.h)(tt, this.shown))
          if (this.shown = null === tt ? null : [tt[0], tt[1], tt[2]], null !== this.meshes)
            for (const jt of this.meshes) this.api.setGameMesh(jt, null === tt ? {
              visible: !1
            } : {
              anchor: tt,
              visible: !0
            });
          else if (null !== tt) {
          const jt = [eb.f, eb.f, eb.f, 0, 0, 0];
          this.meshes = [this.build([jt], eb.h, tt), this.build((0, eb.c)(), eb.j, tt)]
        }
      }
      dispose() {
        for (const jt of null !== (tt = this.meshes) && void 0 !== tt ? tt : []) {
          var tt;
          this.api.disposeGameMesh(jt)
        }
        this.meshes = null, this.shown = null
      }
      build(tt, jt, bt) {
        const dt = [],
          qt = [];
        for (const [Kt, Wt, Dt, Qt, Ct, Jt] of tt)(0, Ub.e)(dt, qt, [Qt + .5, Ct + .5, Jt + .5], [Kt, Wt, Dt]);
        return this.api.createGameMesh({
          positions: dt,
          indices: qt
        }, {
          rgb: Gb,
          alpha: jt,
          onTop: !0
        }, bt)
      }
    }

    function hb(tt, jt) {
      const bt = hj.e.Do / 2;
      return tt[0] < jt[0] + bt && tt[0] + 1 > jt[0] - bt && tt[1] < jt[1] + hj.e.ao && tt[1] + 1 > jt[1] && tt[2] < jt[2] + bt && tt[2] + 1 > jt[2] - bt
    }

    function Zb(tt, jt) {
      return tt.getClientOption(jt, "blockReach") + 1
    }
    class Pb {
      constructor(tt, jt, bt) {
        this.api = tt, this.localPlayerId = jt, this.foreseen = bt, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(tt) {
        this.cells = tt
      }
      playerMoved() {
        return ub(this.api.getPositionView(this.localPlayerId)).some(((tt, jt) => tt !== this.playerCells[jt]))
      }
      ap(tt) {
        const jt = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...ub(jt)), this.next = this.pickFrom(null === tt ? [jt[0], jt[1] + 1, jt[2]] : (0, mb.e)(tt), (() => !1)), this.next
      }
      pickFrom(tt, jt) {
        const bt = this.api.getPositionView(this.localPlayerId),
          dt = [bt[0], bt[1] + hj.e.ao * hj.e.playerEyeToHeightRatio, bt[2]],
          qt = Zb(this.api, this.localPlayerId),
          {
            cells: Kt
          } = this,
          Wt = tt => [Kt[tt], Kt[tt + 1], Kt[tt + 2]],
          Dt = function(tt, jt, bt, dt, qt, Kt) {
            let Wt = -1,
              Dt = -1,
              Qt = 1 / 0;
            for (let Ct = 0; Ct < tt.length; Ct += jt) {
              const jt = (Kt(Ct) ? 2 : 0) + (dt(Ct) ? 1 : 0);
              if (jt < Dt || qt(Ct)) continue;
              const Jt = (tt[Ct] + .5 - bt[0]) ** 2 + (tt[Ct + 1] + .5 - bt[1]) ** 2 + (tt[Ct + 2] + .5 - bt[2]) ** 2;
              (jt > Dt || Jt < Qt) && (Wt = Ct, Dt = jt, Qt = Jt)
            }
            return Wt
          }(Kt, 4, tt, (tt => 1 === Kt[tt + 3]), (tt => {
            const dt = Wt(tt);
            return hb(dt, bt) || this.foreseen.has(dt.join()) || jt(dt)
          }), (tt => function(tt, jt, bt) {
            return (jt[0] + .5 - tt[0]) ** 2 + (jt[1] + .5 - tt[1]) ** 2 + (jt[2] + .5 - tt[2]) ** 2 <= bt ** 2
          }(dt, Wt(tt), qt)));
        return -1 === Dt ? null : Wt(Dt)
      }
    }

    function ub(tt) {
      let [jt, bt, dt] = tt;
      const qt = hj.e.Do / 2;
      return [Math.floor(jt), Math.floor(bt), Math.floor(dt), Math.floor(jt - qt), Math.floor(jt + qt), Math.floor(bt + hj.e.ao), Math.floor(dt - qt), Math.floor(dt + qt)]
    }
    class gb {
      constructor(tt, jt, bt) {
        this.api = tt, this.localPlayerId = jt, this.pickNext = bt, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(tt) {
        const [jt, , bt] = tt.cameraDirection, dt = Math.hypot(jt, bt);
        dt > .001 && (this.heading = [jt / dt, bt / dt])
      }
      tapped(tt, jt, bt) {
        const dt = Zb(this.api, this.localPlayerId),
          {
            origin: qt,
            direction: Kt
          } = this.api.getActionRay(),
          Wt = [...qt],
          Dt = [
            [Wt, [Wt[0] + Kt[0] * dt, Wt[1] + Kt[1] * dt, Wt[2] + Kt[2] * dt]]
          ];
        null !== tt && Dt.push([Wt, (0, mb.e)(tt)]), this.tap = {
          lines: Dt,
          next: jt,
          ms: bt
        }
      }
      filled(tt, jt) {
        this.tap = null, this.turnFrom(tt, jt), this.retry(jt)
      }
      arrived(tt, jt) {
        const {
          tap: bt
        } = this;
        if (null === bt || jt - bt.ms > 1500) return null;
        const dt = (0, mb.e)(tt);
        return (0, mb.h)(bt.next, tt) || bt.lines.some((tt => {
          let [jt, bt] = tt;
          return function(tt, jt, bt) {
            const dt = [bt[0] - jt[0], bt[1] - jt[1], bt[2] - jt[2]],
              qt = [tt[0] - jt[0], tt[1] - jt[1], tt[2] - jt[2]],
              Kt = dt[0] ** 2 + dt[1] ** 2 + dt[2] ** 2,
              Wt = 0 === Kt ? 0 : Math.min(1, Math.max(0, (qt[0] * dt[0] + qt[1] * dt[1] + qt[2] * dt[2]) / Kt));
            return Math.hypot(qt[0] - dt[0] * Wt, qt[1] - dt[1] * Wt, qt[2] - dt[2] * Wt)
          }(dt, jt, bt) <= .9
        })) ? (this.tap = null, this.turnFrom(tt, jt), bt.ms) : null
      }
      turnFrom(tt, jt) {
        this.pending = {
          from: tt,
          ms: jt,
          turnMs: Math.max(50, Math.min(250, jt - this.lastFillMs))
        }, this.lastFillMs = jt
      }
      retry(tt) {
        const {
          pending: jt
        } = this;
        if (null === jt) return;
        if (tt - jt.ms > 1500) return void(this.pending = null);
        const bt = this.pickNext((0, mb.e)(jt.from), (tt => (0, mb.h)(tt, jt.from)));
        if (null === bt) return;
        this.pending = null;
        const {
          turning: dt
        } = this;
        if (null !== dt && tt < dt.endMs && (0, mb.h)(dt.to, bt)) return;
        const qt = this.api.getActionRay().origin,
          Kt = [bt[0] + .5 - qt[0], bt[1] + .5 - qt[1], bt[2] + .5 - qt[2]],
          Wt = Math.hypot(Kt[0], Kt[2]);
        if (Wt < .3) {
          const tt = Math.max(Wt, .001);
          Kt[0] = this.heading[0] * tt, Kt[2] = this.heading[1] * tt
        }
        this.api.turnCamera(Kt, jt.turnMs), this.turning = {
          to: bt,
          endMs: tt + jt.turnMs
        }
      }
    }
    class Xb {
      constructor(tt, jt, bt, dt) {
        this.api = tt, this.localPlayerId = jt, this.juice = bt, this.tracker = dt, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Zj(tt), this.meshes = new Pj.p(tt), this.outline = new xb(tt), this.nextCell = new Pb(tt, jt, this.foreseen), this.turn = new gb(tt, jt, ((tt, jt) => this.nextCell.pickFrom(tt, jt)))
      }
      RJ(tt) {
        const jt = "active" === tt[0] ? `${tt[1]}|${tt[3]}|${tt[4]}|${tt[5]}|${tt[6]}` : "";
        if ("active" !== tt[0]) "built" === tt[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , bt, dt, qt, Kt] = tt;
          jt !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = bt) : bt === this.layerY ? this.burstUnlisted(dt) : bt > this.layerY && this.finishLayer(bt), this.layerY = bt, this.layerCells.has(bt) || this.layerCells.set(bt, dt.filter(Eb)), this.ghostCells = dt, this.palette = qt, this.occupiedCells = Kt
        }
        jt !== this.blueprint && (this.tracker.show("active" === tt[0] && tt[2] ? {
          id: tt[1],
          y: tt[4]
        } : null), this.blueprint = jt, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((tt => this.api.blockNameToBlockId(tt))), this.chunkWatch.watch([...this.ghostCells.filter(Eb), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(tt) {
        this.burstUnlisted([]), tt > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = tt)
      }
      BJ() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const tt = performance.now();
        let jt = !1;
        for (const [dt, qt] of this.foreseen) {
          var bt;
          if (tt - qt > 1e3) this.foreseen.delete(dt), jt = !0, (null === (bt = this.lastFilled) || void 0 === bt ? void 0 : bt.join()) === dt && (this.lastFilled = this.lastSeenFilled)
        }(jt || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(tt) {
        const jt = new Set;
        for (let qt = 0; qt < tt.length; qt += 4) jt.add(`${tt[qt]},${tt[qt+1]},${tt[qt+2]}`);
        const bt = [],
          {
            ghostCells: dt
          } = this;
        for (let qt = 0; qt < dt.length; qt += 4) {
          const tt = `${dt[qt]},${dt[qt+1]},${dt[qt+2]}`;
          !jt.has(tt) && this.open.delete(tt) && bt.push(this.filledCell(qt))
        }
        this.burst(bt)
      }
      refresh() {
        const {
          ghostCells: tt,
          palette: jt,
          occupiedCells: bt
        } = this, dt = new Pj.n, qt = new Set, Kt = [], Wt = [];
        let Dt = 0;
        for (let Qt = 0; Qt < tt.length; Qt += 4) {
          const [bt, Ct, Jt, Vt] = [tt[Qt], tt[Qt + 1], tt[Qt + 2], tt[Qt + 3]], pt = this.api.getBlockId(bt, Ct, Jt), It = `${bt},${Ct},${Jt}`, Tt = mj(this.blockIds[Vt], pt);
          !Tt && ej(pt) ? dt.add(bt, Ct, Jt, Gj(jt[Vt]), Pj.k, (0, xj.e)(jt[Vt])) : Tt ? this.open.has(It) && Kt.push(this.filledCell(Qt)) : dt.add(bt, Ct, Jt, Pj.g, Pj.c), Tt || Dt++, !Tt && this.api.isBlockInLoadedChunk(bt, Ct, Jt) && (qt.add(It), Wt.push(bt, Ct, Jt, ej(pt) ? 0 : 1))
        }
        this.open = qt, this.nextCell.setCells(Wt), this.tracker.update(this.layerY, this.topLayerY, Dt);
        for (let Qt = 0; Qt < bt.length; Qt += 3) {
          const [tt, jt, qt] = [bt[Qt], bt[Qt + 1], bt[Qt + 2]];
          ej(this.api.getBlockId(tt, jt, qt)) || dt.add(tt, jt, qt, Pj.g, Pj.c)
        }
        this.meshes.show(dt.toArray()), this.burst(Kt), this.showNext(), this.turn.retry(performance.now())
      }
      burst(tt) {
        const jt = performance.now(),
          bt = [];
        for (const [qt, Kt, Wt] of tt) {
          const tt = [qt, Kt, Wt];
          this.lastSeenFilled = tt, this.foreseen.delete(tt.join()) || bt.push(tt)
        }
        const dt = this.isHolding(jt);
        for (const qt of bt) {
          if (this.lastFilled = qt, dt && this.pressFilled) {
            this.turn.filled(qt, jt);
            continue
          }
          const tt = this.turn.arrived(qt, jt);
          if (null !== tt) {
            this.pressFilled = dt;
            for (const [jt, bt] of this.foreseen) bt <= tt && this.foreseen.delete(jt)
          }
        }
        this.juice.filled(tt)
      }
      showNext() {
        var tt;
        this.outline.show(null !== (tt = this.aimed) && void 0 !== tt ? tt : this.nextCell.ap(this.lastFilled))
      }
      afterRender(tt) {
        var jt;
        this.turn.look(tt);
        const bt = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === bt ? null : bt.position), this.outline.show(null !== (jt = this.aimed) && void 0 !== jt ? jt : this.nextCell.get())
      }
      isHolding(tt) {
        return null !== this.altMs && tt - this.altMs <= 500
      }
      attemptAltAction(tt) {
        const jt = performance.now();
        if (this.isHolding(jt) || (this.pressFilled = !1), this.altMs = jt, this.pressFilled) return "preventPlacement";
        const bt = this.findAimed(tt);
        if (null !== bt) return this.foreseen.set(bt.join(), jt), this.lastFilled = bt, this.aimed = null, this.showNext(), this.turn.filled(bt, jt), this.pressFilled = !0, "preventPlacement";
        {
          const bt = this.nextCell.get();
          null !== bt && this.turn.tapped(tt, bt, jt)
        }
      }
      holdPressOnEntity() {
        const tt = performance.now();
        this.pressFilled && this.isHolding(tt) && (this.altMs = tt)
      }
      findAimed(tt) {
        return function(tt, jt, bt, dt, qt, Kt, Wt) {
          const Dt = tt.Ndt(jt),
            Qt = null === Dt || null === tt.blockNameToBlockId(Dt.name, !0) ? null : Dt.name,
            Ct = tt.getPositionView(jt),
            {
              origin: Jt,
              direction: Vt
            } = tt.getActionRay(),
            pt = cb(dt, {
              from: Jt,
              dir: Vt,
              reach: Zb(tt, jt),
              solid: bt
            }, (jt => {
              const bt = [dt[jt], dt[jt + 1], dt[jt + 2]];
              return !mj(qt[dt[jt + 3]], tt.getBlockId(...bt)) && !Wt.has(bt.join()) && tt.isBlockInLoadedChunk(...bt) && !hb(bt, Ct)
            }), (tt => null === Qt || Qt === Uj(qt[dt[tt + 3]])), (tt => null !== Kt && dt[tt] === Kt[0] && dt[tt + 1] === Kt[1] && dt[tt + 2] === Kt[2]));
          return -1 === pt ? null : [dt[pt], dt[pt + 1], dt[pt + 2]]
        }(this.api, this.localPlayerId, tt, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(tt) {
        const {
          ghostCells: jt
        } = this, [bt, dt, qt] = Gj(this.palette[jt[tt + 3]]);
        return [jt[tt], jt[tt + 1], jt[tt + 2], bt, dt, qt]
      }
    }

    function Eb(tt, jt) {
      return jt % 4 !== 3
    }
    class Fb {
      constructor(tt) {
        this.api = tt, this.sent = !1
      }
      BJ() {
        this.sent || Dt.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var yb = bt(2957),
      Lb = bt(40637);

    function kb(tt, jt, bt) {
      const dt = [255 * tt, 255 * jt, 255 * bt],
        [qt, Kt, Wt] = dt.map((tt => tt + .4 * (255 - tt)));
      return {
        texture: "square_particle",
        EJ: 48,
        minLifeTime: .3 / Lb.c,
        maxLifeTime: .55 / Lb.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Lb.c * Lb.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...dt, 1],
          maxColor: [qt, Kt, Wt, 1]
        }, {
          timeFraction: 1,
          minColor: [...dt, 0],
          maxColor: [qt, Kt, Wt, 0]
        }],
        blendMode: yb.f.Standard
      }
    }
    const fb = {
      texture: "glint",
      mipmaps: !1,
      EJ: 96,
      minLifeTime: .5 / Lb.c,
      maxLifeTime: .9 / Lb.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Lb.c * Lb.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: yb.f.OneOne
    };
    class wb {
      constructor(tt, jt) {
        this.api = tt, this.localPlayerId = jt, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(tt) {
        if (this.api.particlesEnabled())
          for (const [jt, bt, dt, qt, Kt, Wt] of tt.slice(0, 3)) {
            const tt = `${qt},${Kt},${Wt}`;
            let Dt = this.chips.get(tt);
            void 0 === Dt && (Dt = this.api.createParticles(kb(qt, Kt, Wt), {
              pos: [jt + .5, bt + .5, dt + .5]
            }), this.chips.set(tt, Dt));
            for (let jt = 0; jt < 8; jt++) this.setPoint(jt, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Dt.emitPoints([jt + .5, bt + .5, dt + .5], this.points, 8)
          }
      }
      layerDone(tt) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const jt = tt.length / 3;
        if (0 === jt || !this.api.particlesEnabled()) return;
        const bt = Math.min(jt, 48),
          [dt, qt, Kt] = [tt[0] + .5, tt[1] + 1, tt[2] + .5];
        let Wt = 0;
        for (let Dt = 0; Dt < bt; Dt++) {
          const Qt = 3 * Math.floor(Dt * jt / bt);
          for (let jt = 0; jt < 2; jt++) this.setPoint(Wt++, tt[Qt] + Math.random() - dt, tt[Qt + 1] + 1 - qt, tt[Qt + 2] + Math.random() - Kt, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(fb, {
          pos: [dt, qt, Kt]
        }), this.sparkles.emitPoints([dt, qt, Kt], this.points, Wt)
      }
      dispose() {
        var tt;
        for (const jt of this.chips.values()) jt.stop();
        this.chips.clear(), null === (tt = this.sparkles) || void 0 === tt || tt.stop(), this.sparkles = null
      }
      setPoint(tt, jt, bt, dt, qt) {
        const Kt = 4 * tt;
        this.points[Kt] = jt, this.points[Kt + 1] = bt, this.points[Kt + 2] = dt, this.points[Kt + 3] = qt
      }
    }
    const Ab = "SpecialAction1",
      td = "KeyY",
      jd = "KeyX";

    function bd(tt) {
      let {
        placement: jt
      } = tt;
      const bt = (0, Qt.j)(Fj, jt.getView()),
        {
          t: dt
        } = (0, Jt.J)(),
        {
          isTouchScreen: qt
        } = (0, Dt.m)(["isTouchScreen"]),
        Wt = (0, Kt.useContext)(Bt),
        Vt = null !== bt,
        Tt = Vt && !bt.blocked && !bt.waiting;
      if ((0, Rt.c)((tt => Vt && !tt.repeat && !(0, zt.isTypingInInput)() && !(0, It.u)() && !qt), (tt => {
          const bt = function(tt, jt, bt) {
            if (tt === jd) return jt.stop;
            if (tt === td) return bt ? jt.build : qd;
            return Ct.y[Ab].includes(tt) ? jt.rotate : null
          }(tt.code, jt, Tt);
          null !== bt && (tt.stopPropagation(), bt())
        })), !Vt) return null;
      let ot = qt ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return bt.blocked ? ot = "plotsGame:placementOffPlot" : bt.toClear > 0 ? ot = "plotsGame:placementClear" : "placeSpot" !== Wt.hint && "placeBuild" !== Wt.hint || (ot = null), (0, Ut.jsx)(nt.f, {
        placement: "bottom",
        children: (0, Ut.jsxs)("div", {
          ref: Wt.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ut.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: dt(St(bt.id).displayName.translationKey)
          }), null !== ot && (0, Ut.jsx)("div", {
            className: pt()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: bt.refusals > 0
            }),
            children: dt(ot)
          }, bt.refusals), (0, Ut.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ut.jsxs)(Cb.f, {
              onClick: jt.rotate,
              children: [(0, Ut.jsx)(dd, {
                noaAction: Ab
              }), dt("plotsGame:placementRotate")]
            }), (0, Ut.jsxs)(Cb.H, {
              onClick: jt.stop,
              children: [(0, Ut.jsx)(dd, {
                keyCode: jd
              }), dt("general:cancel")]
            }), (0, Ut.jsx)("span", {
              ref: Wt.buildRef,
              className: pt()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Wt.hint && Tt && qt
              }),
              children: (0, Ut.jsxs)(Cb.q, {
                disabled: !Tt,
                onClick: jt.build,
                children: [(0, Ut.jsx)(dd, {
                  keyCode: td
                }), dt("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function dd(tt) {
      return (0, Ut.jsx)(it.c, {
        className: "PlotsPlacementKey",
        ...tt
      })
    }

    function qd() {}
    var Kd = bt(3256),
      Wd = bt(38187),
      Dd = bt(2098),
      Qd = bt(1290);
    const Cd = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Jd(tt) {
      let {
        hud: jt
      } = tt;
      const bt = (0, Qt.j)(bj, jt.getPlot()),
        [dt, qt] = (0, Kt.useState)(null),
        Wt = (0, Wd.i)(dt);
      if ("none" === bt[0]) return null;
      const [, Dt, Ct, Jt, Vt, It] = bt;
      return (0, Ut.jsx)("div", {
        className: pt()("PlotsPlotBannerContainer", {
          Below: Wt
        }),
        children: (0, Ut.jsx)(Vd, {
          plotX: Dt,
          plotZ: Ct,
          ownerName: Jt,
          ownerId: Vt,
          relation: It,
          plaqueRef: qt
        }, `${Dt},${Ct}`)
      })
    }

    function Vd(tt) {
      var jt, bt;
      let {
        plotX: dt,
        plotZ: qt,
        ownerName: Kt,
        ownerId: Wt,
        relation: Dt,
        plaqueRef: Qt
      } = tt;
      const {
        t: Ct
      } = (0, Jt.J)(), Vt = (0, Dd.g)("hiddenPlayerNames"), It = (0, Dd.g)("players"), Tt = null === Wt ? null : null !== (jt = null === (bt = It.byId[Wt]) || void 0 === bt ? void 0 : bt.cosmetics) && void 0 !== jt ? jt : null, nt = Ct("plotsGame:plotBannerCoords", {
        x: dt,
        z: qt
      }), rt = "own" === Dt || null !== Kt;
      return (0, Ut.jsxs)("div", {
        ref: Qt,
        className: pt()("PlotsPlotBanner", {
          Own: "own" === Dt,
          Shared: "shared" === Dt
        }),
        role: "status",
        children: [(0, Ut.jsxs)("span", {
          className: pt()("PlotsPlotBannerSeal", {
            Face: null !== Tt
          }),
          children: [null !== Tt && (0, Ut.jsx)(Kd.c, {
            cosmetics: Tt
          }), null === Tt && (0, Ut.jsx)(ot.d, {
            name: Cd[Dt]
          })]
        }), (0, Ut.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ut.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Dt && Ct("plotsGame:plotBannerYours"), "own" !== Dt && null !== Kt && Ct("plotsGame:plotBannerOwner", {
              name: (0, Qd.g)(Kt, Vt)
            }), !rt && nt]
          }), rt && (0, Ut.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [nt, "shared" === Dt && (0, Ut.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Ct("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const pd = function(tt, jt, bt, dt) {
      let {
        localPlayerId: qt
      } = dt;
      const Dt = new Kj;
      let Qt = null,
        Ct = null,
        Jt = null,
        Vt = null,
        pt = null,
        It = null;
      const Tt = [];
      return {
        onCreate: tt => {
          Qt = new wb(tt, qt);
          const jt = new jj;
          Ct = new Xb(tt, qt, Qt, jt), Jt = new Lj(tt, qt), Vt = new et(tt, Jt), pt = new Qb(tt, qt, Ct.nextCell), It = new Fb(tt), Tt.push((0, Wt.K)((0, Kt.createElement)(Wb, {
            hud: Dt,
            guide: pt,
            tracker: jt,
            placement: Jt
          }, (0, Kt.createElement)(Jd, {
            hud: Dt
          }), (0, Kt.createElement)(xt, {
            journal: Vt
          }), (0, Kt.createElement)(jb, {
            placement: Jt
          }), (0, Kt.createElement)(bd, {
            placement: Jt
          })), {
            content: (0, Kt.createElement)(Hb, {
              journal: Vt,
              hud: Dt,
              guide: pt
            })
          }))
        },
        BJ: () => {
          It.BJ(), Ct.BJ(), Jt.BJ(), Vt.BJ()
        },
        onPlayerAttemptAltAction: (tt, jt, bt, dt, qt, Kt) => {
          if (null !== Kt) return void Ct.holdPressOnEntity();
          const Wt = void 0 === jt ? null : [jt, bt, dt];
          return Ct.attemptAltAction(Wt)
        },
        onPlayerClickUp: () => {
          Ct.endPress()
        },
        onAfterRender: (tt, jt) => {
          Jt.afterRender(jt), Ct.afterRender(jt), pt.afterRender(jt)
        },
        onClose: () => {
          for (const tt of Tt) tt();
          Qt.dispose(), Ct.dispose(), Jt.dispose(), Qt = null, Ct = null, Jt = null, Vt = null, pt = null, It = null
        },
        onReceivedMessageFromServer: (tt, jt) => {
          if ("plotsPlot" === tt) Dt.receivePlot(jt);
          else if ("plotsBlueprint" === tt) {
            const tt = jt;
            Ct.RJ(tt), Jt.RJ(tt)
          } else "plotsJournal" === tt ? Vt.RJ(jt) : "plotsJournalOpen" === tt ? Vt.openFromServer(jt) : "plotsPreviewEnd" === tt ? Jt.endFromServer() : "plotsGuide" === tt ? Dt.receiveGuide(jt) : "plotsGuideDone" === tt && Dt.receiveGuideDone()
        }
      }
    }
  },
  39965: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Dt
    });
    var dt = bt(39960);
    const qt = 5,
      Kt = [0, 0, 0],
      Wt = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Dt(tt, jt, bt, Dt, Qt, Ct) {
      let [Jt, Vt, pt] = Dt;
      const It = (Jt + .5 - bt[0]) ** 2 + (Vt - bt[1]) ** 2 + (pt + .5 - bt[2]) ** 2;
      let Tt = null;
      It <= Ct ** 2 && (Kt[0] = Jt + .5, Kt[1] = Vt + Qt, Kt[2] = pt + .5, Tt = jt.projectWorldPosToViewport(Kt));
      const nt = null !== Tt && Tt.x > -qt && Tt.x < 100 + qt && Tt.y > -qt && Tt.y < 100 + qt;
      return (0, dt.f)(tt, !nt), nt ? (Wt.x = Tt.x, Wt.y = Tt.y, Wt.distSq = It, Wt) : null
    }
  },
  40637: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      d: () => Kt
    });
    const dt = 1 / .6,
      qt = {
        kind: "smokePuff"
      };
    class Kt {
      constructor(tt, jt, bt) {
        this.style = tt, this.EJ = jt, this.half = bt, this.particles = null, this.lastFrame = -1
      }
      emit(tt, jt, bt) {
        let Kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return bt !== this.lastFrame && (this.lastFrame = bt, this.particles || (this.particles = tt.createParticles(function(tt, jt) {
          const [
            [bt, Kt, Wt],
            [Dt, Qt, Ct]
          ] = tt.colours;
          return {
            texture: tt.soft ? qt : "square_particle",
            EJ: jt,
            minLifeTime: tt.life[0] / dt,
            maxLifeTime: tt.life[1] / dt,
            minEmitPower: tt.power[0] * dt,
            maxEmitPower: tt.power[1] * dt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * dt * dt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [bt, Kt, Wt, tt.alpha],
              maxColor: [Dt, Qt, Ct, tt.alpha]
            }, {
              timeFraction: 1,
              minColor: [bt, Kt, Wt, 0],
              maxColor: [Dt, Qt, Ct, 0]
            }],
            blendMode: tt.blendMode
          }
        }(this.style, this.EJ), {
          pos: jt,
          half: this.half
        })), this.particles.moveTo(jt, this.half), this.particles.emit(Kt), !0)
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null
      }
    }
  },
  41051: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Wt,
      e: () => Dt,
      g: () => Qt
    });
    const dt = new Map,
      qt = [];

    function Kt() {
      for (const tt of qt) tt()
    }

    function Wt(tt) {
      var jt;
      return dt.set(tt, (null !== (jt = dt.get(tt)) && void 0 !== jt ? jt : 0) + 1), Kt(), () => {
        const jt = dt.get(tt) - 1;
        0 === jt ? dt.delete(tt) : dt.set(tt, jt), Kt()
      }
    }

    function Dt() {
      return [...dt.keys()]
    }

    function Qt(tt) {
      qt.push(tt)
    }
  },
  38344: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => Gt,
      E: () => xt,
      G: () => et,
      I: () => ht,
      d: () => Qt,
      f: () => Mt,
      g: () => Dt,
      j: () => mt,
      m: () => Ot,
      n: () => Bt,
      p: () => st,
      r: () => ct,
      v: () => vt,
      z: () => Ut
    });
    var dt = bt(27);
    const qt = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Kt = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Wt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Dt = Kt.filter((tt => "docsButton" !== tt)),
      Qt = Wt.filter((tt => "aiHelperButton" !== tt)),
      Ct = "codeEditorTutorials",
      Jt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Vt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let pt = null,
      It = null;
    const Tt = new Set,
      nt = new Set;
    let ot = null;
    const rt = new Set,
      it = new Set;

    function Rt() {
      it.forEach((tt => {
        tt()
      }))
    }

    function zt() {
      if (!pt) {
        const tt = dt.f.getItem(Ct);
        pt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return pt
    }

    function lt(tt) {
      const jt = zt();
      jt[tt] || (pt = {
        ...jt,
        [tt]: !0
      }, dt.f.setItem(Ct, pt))
    }

    function Bt(tt) {
      return "docsOverview" === tt ? Kt : "aiHelperOverview" === tt ? Wt : It ? qt[It] : []
    }

    function Yt(tt) {
      return ("worldCodeButton" !== tt || !zt().worldCodeIntroShown) && !rt.has(tt)
    }

    function Nt(tt) {
      var jt;
      return (null === (jt = ot) || void 0 === jt ? void 0 : jt.name) === tt ? ot.stepsDone : Tt
    }

    function vt(tt, jt) {
      if (! function(tt) {
          return ot ? ot.name === tt : "welcome" === tt
        }(tt) || !Yt(jt) || Nt(tt).has(jt)) return !1;
      if (ot) return !0;
      const bt = Jt[jt];
      return bt ? !zt()[bt] || nt.has(jt) : !zt()[Vt[tt]]
    }

    function Ot(tt) {
      var jt;
      return null !== (jt = Bt(tt).find((jt => vt(tt, jt)))) && void 0 !== jt ? jt : null
    }

    function St(tt) {
      var jt;
      lt(Vt[tt]), (null === (jt = ot) || void 0 === jt ? void 0 : jt.name) === tt && (ot = null)
    }

    function Mt(tt) {
      const jt = (ot ? [ot.name] : ["welcome", "docsOverview"]).find((jt => Ot(jt) === tt));
      if (!jt) return;
      Nt(jt).add(tt);
      const bt = Jt[tt];
      bt && (lt(bt), ot || nt.add(tt)), null === Ot(jt) && St(jt), Rt()
    }

    function Ht(tt, jt) {
      const bt = Bt(tt),
        dt = Nt(tt);
      for (let qt = bt.indexOf(jt) - 1; qt >= 0; qt--)
        if (dt.has(bt[qt]) && Yt(bt[qt])) return bt[qt];
      return null
    }

    function ct(tt, jt) {
      return null !== Ht(tt, jt)
    }

    function st(tt, jt) {
      const bt = Ht(tt, jt);
      bt && (Nt(tt).delete(bt), Rt())
    }

    function mt(tt) {
      St(tt), "welcome" === tt && Bt("welcome").forEach((tt => {
        const jt = Jt[tt];
        jt && lt(jt)
      })), Rt()
    }

    function et(tt) {
      ot = {
        name: tt,
        stepsDone: new Set
      }, Rt()
    }

    function Ut() {
      (ot || 0 !== Tt.size || 0 !== nt.size) && (ot = null, Tt.clear(), nt.clear(), Rt())
    }

    function Gt(tt, jt) {
      const bt = jt ? tt : It === tt ? null : It;
      bt !== It && (It = bt, Rt())
    }

    function xt(tt, jt) {
      rt.has(tt) === jt && (jt ? rt.delete(tt) : rt.add(tt), Rt())
    }

    function ht(tt) {
      return it.add(tt), () => {
        it.delete(tt)
      }
    }
  },
  39960: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt) {
      let jt = dt.get(tt);
      return jt || (jt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, dt.set(tt, jt)), jt
    }

    function Kt(tt, jt) {
      const bt = qt(tt);
      bt.hidden !== jt && (bt.hidden = jt, tt.hidden = jt)
    }

    function Wt(tt, jt, bt) {
      const dt = qt(tt);
      dt.x === jt && dt.y === bt || (dt.x = jt, dt.y = bt, tt.style.translate = `${jt}vw ${bt}vh`)
    }
  },
  39880: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => Bt,
      E: () => Nt,
      H: () => lt,
      J: () => zt,
      K: () => pt,
      L: () => nt,
      M: () => rt,
      P: () => qt,
      d: () => Jt,
      g: () => Qt,
      k: () => Rt,
      n: () => Ct,
      p: () => Dt,
      r: () => Wt,
      t: () => Kt,
      x: () => Yt,
      z: () => It
    });
    var dt = bt(5835);

    function qt(tt) {
      return Math.floor(tt).toLocaleString("en-US")
    }
    const Kt = 2e3,
      Wt = .005,
      Dt = .001,
      Qt = 2,
      Ct = "Fluid Tank",
      Jt = "Coolant Mixer",
      Vt = 144;

    function pt(tt) {
      const jt = tt.split("|")[0];
      return (0, dt.i)(jt) ? jt === dt.c ? "cryo" : "water" : null
    }
    const It = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Tt = 63;

    function nt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const bt = jt ? function(tt, jt, bt) {
        const dt = It.findIndex((dt => {
          let [qt, Kt, Wt] = dt;
          return qt === tt && Kt === jt && Wt === bt
        }));
        return dt < 0 ? 0 : 1 << dt
      }(jt[0], jt[1], jt[2]) : 0;
      return "maker" === tt ? {
        kind: tt,
        faces: bt
      } : "user" === tt ? {
        kind: tt,
        faces: Tt & ~bt
      } : {
        kind: tt,
        faces: Tt
      }
    }

    function ot(tt) {
      return "pipe" === tt || "tank" === tt || "maker" === tt
    }

    function rt(tt, jt, bt) {
      return 0 !== (tt.faces & 1 << bt) && 0 !== (jt.faces & 1 << (1 ^ bt)) && (ot(tt.kind) || ot(jt.kind))
    }
    const it = (tt, jt, bt, dt) => ({
        input: tt,
        inputAmount: dt,
        output: jt,
        outputAmount: bt
      }),
      Rt = {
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
          recipes: [it("Uranium Grit", "Uranium Pellet", 1, 12), it("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [it("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Vt,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function zt(tt, jt) {
      return 1e3 * (null !== jt && void 0 !== jt ? jt : 0) / tt.opMs
    }

    function lt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const bt = zt(Rt["Coolant Mixer"], Vt) * jt;
      return tt <= 0 ? 0 : Math.ceil(tt / bt - 1e-9)
    }
    const Bt = "baf2Water",
      Yt = "baf2waterclose",
      Nt = "baf2wateropen"
  },
  41043: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Wt,
      e: () => Vt
    });
    var dt = bt(5751),
      qt = bt(5773),
      Kt = bt(5798);
    const Wt = [0, 0, 0, 1, 1, 1],
      Dt = (0, qt.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Qt = (0, qt.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Ct = (0, qt.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Jt = [0, 1, 2, 3].map((tt => (0, qt.e)((0, qt.o)([
        [3, 2, 0, 5, 7, 3]
      ], tt))));

    function Vt(tt) {
      const {
        Qn: jt,
        model: bt,
        blockModel: qt,
        meta: Vt
      } = dt.h[tt];
      return void 0 !== jt ? jt : "CentreCross" === bt ? Dt : null !== qt && void 0 !== qt && qt.startsWith("torch") ? Vt.halfblockPlacement === Kt.b.side ? Jt[Vt.rot - 1] : Vt.halfblockPlacement === Kt.b.top ? Ct : Qt : Wt
    }
  },
  39873: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => mt,
      h: () => et
    });
    var dt = bt(5751),
      qt = bt(5781);
    const Kt = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Wt = bt(5800),
      Dt = bt(39725),
      Qt = bt(5798);
    const Ct = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Jt(tt) {
      let [jt, bt] = tt;
      return [-bt, jt]
    }

    function Vt(tt, jt) {
      return tt[0] === jt[0] && tt[1] === jt[1]
    }

    function pt(tt, jt) {
      return tt[0] * jt[0] + tt[1] * jt[1] === 0
    }
    const It = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Tt = bt(5830);

    function nt(tt, jt, bt, dt, qt) {
      return jt < Tt.p || jt >= Tt.p + Tt.q || Math.floor(tt / Tt.x) === Math.floor(dt / Tt.x) && Math.floor(bt / Tt.x) === Math.floor(qt / Tt.x)
    }
    const ot = "Splitter",
      rt = "Sorting Gate",
      it = new Set(Tt.O),
      Rt = new Set([...Tt.O, "Belt Loader", "Fast Loader", rt]),
      zt = new Set(Tt.t),
      lt = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Bt(tt) {
      var jt, bt;
      return null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : ""
    }

    function Yt(tt) {
      return Bt(tt) === Tt.i && (0, Tt._)(dt.h[tt].name)
    }
    var Nt = bt(5789),
      vt = bt(5809);
    const Ot = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function St(tt) {
      var jt, bt;
      const qt = null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta;
      return (null === qt || void 0 === qt ? void 0 : qt.rootName) !== vt.k ? null : {
        rot: null !== (bt = qt.rot) && void 0 !== bt ? bt : 1,
        half: (0, vt.c)(qt.rootName, qt.metaStr)
      }
    }

    function Mt(tt, jt, bt, dt) {
      return St(tt(jt, bt, dt))
    }

    function Ht(tt, jt, bt, dt, qt) {
      let {
        rot: Kt,
        half: Wt
      } = qt;
      const [Dt, Qt] = (0, vt.i)(Kt, Wt), Ct = Mt(tt, jt + Dt, bt, dt + Qt);
      return null !== Ct && Ct.rot === Kt && Ct.half === vt.m[Wt]
    }
    var ct = bt(39875);
    const st = [new class {
      constructor() {
        this.reshapeOffsets = It
      }
      handles(tt) {
        var jt;
        return "Stairs" === (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.model)
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, jt, bt, qt, Kt) {
        const Wt = this.stairsOf(Kt),
          Dt = this.cornerAt(tt, jt, bt, qt, Wt),
          Ct = Wt.half === Qt.b.top ? "top" : "bot";
        return (0, dt.j)(`${dt.h[Kt].meta.rootName}|meta|rot${Wt.rot}|${Ct}${null===Dt?"":`|${Dt}`}`)
      }
      stairsOf(tt) {
        const {
          rot: jt,
          halfblockPlacement: bt
        } = dt.h[tt].meta;
        return {
          rot: jt,
          half: bt
        }
      }
      stairsAt(tt, jt, bt, dt) {
        const qt = tt(jt, bt, dt);
        return this.handles(qt) ? this.stairsOf(qt) : null
      }
      cornerAt(tt, jt, bt, dt, qt) {
        let {
          rot: Kt,
          half: Wt
        } = qt;
        const Dt = Ct[Kt],
          Qt = qt => {
            let [Dt, Qt] = qt;
            const Ct = this.stairsAt(tt, jt + Dt, bt, dt + Qt);
            return null !== Ct && Ct.rot === Kt && Ct.half === Wt
          },
          It = this.stairsAt(tt, jt + Dt[0], bt, dt + Dt[1]);
        if (null !== It && It.half === Wt) {
          const tt = Ct[It.rot];
          if (pt(Dt, tt) && !Qt([-tt[0], -tt[1]])) return Vt(tt, Jt(Dt)) ? "outerLeft" : "outerRight"
        }
        const Tt = this.stairsAt(tt, jt - Dt[0], bt, dt - Dt[1]);
        if (null !== Tt && Tt.half === Wt) {
          const tt = Ct[Tt.rot];
          if (pt(Dt, tt) && !Qt(tt)) return Vt(tt, Jt(Dt)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Kt, this.rootIds = new Set(qt.k.map((tt => (0, dt.j)(tt))))
      }
      handles(tt) {
        var jt;
        const bt = null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta;
        return void 0 !== bt && this.rootIds.has(bt.rootId)
      }
      affects(tt) {
        return this.handles(tt)
      }
      placedBy(tt) {
        return dt.h[tt].meta.rootName === qt.t ? null : qt.t
      }
      shape(tt, jt, bt, Kt, Wt) {
        const {
          rootId: Dt,
          rootName: Qt,
          rot: Ct
        } = dt.h[Wt].meta;
        let Jt = 0;
        return qt.z[Ct].forEach(((qt, Wt) => {
          var Qt;
          let [Vt, pt, It] = qt;
          const Tt = null === (Qt = dt.h[tt(jt + Vt, bt + pt, Kt + It)]) || void 0 === Qt ? void 0 : Qt.meta;
          (null === Tt || void 0 === Tt ? void 0 : Tt.rootId) === Dt && Tt.rot === Ct && (Jt |= 1 << Wt)
        })), (0, dt.j)((0, qt.h)(Qt, Ct, Jt))
      }
    }, ...Wt.c.map((tt => new Dt.c(tt))), new class {
      constructor() {
        this.reshapeOffsets = lt
      }
      handles(tt) {
        const jt = Bt(tt);
        return it.has(jt) || jt === Tt.i
      }
      affects(tt) {
        const jt = Bt(tt);
        return Rt.has(jt) || zt.has(jt) || jt === ot || jt === Tt.i || void 0 !== Tt.d[jt]
      }
      shape(tt, jt, bt, qt, Kt, Wt) {
        const {
          rootName: Dt,
          rot: Qt
        } = dt.h[Kt].meta;
        return Dt === Tt.i ? Wt ? Kt : function(tt, jt, bt, qt, Kt) {
          const [Wt, Dt] = Tt.f[Kt - 1];
          for (let Qt = 1; Qt <= Tt.K; Qt++) {
            const [Ct, Jt] = [jt - Wt * Qt, qt - Dt * Qt], Vt = tt(Ct, bt, Jt);
            if (Bt(Vt) === Tt.i && dt.h[Vt].meta.rot === Kt && nt(jt, bt, qt, Ct, Jt)) return (0, dt.j)((0, Tt.hb)(Kt, !Yt(Vt)))
          }
          return (0, dt.j)((0, Tt.hb)(Kt, !1))
        }(tt, jt, bt, qt, Qt) : (0, dt.j)((0, Tt.R)(Dt, Qt, function(tt, jt, bt, qt, Kt) {
          const [Wt, Dt] = Tt.f[Kt - 1], Qt = (Kt, Wt) => function(tt, jt, bt) {
            var qt;
            const Kt = null === (qt = dt.h[tt]) || void 0 === qt ? void 0 : qt.meta;
            if (!Kt) return !1;
            const Wt = Kt.rootName,
              Dt = Rt.has(Wt) || Yt(tt);
            if (!Dt && !zt.has(Wt) && Wt !== ot) return !1;
            const [Qt, Ct] = Tt.f[Kt.rot - 1];
            if (Dt && Qt === -jt && Ct === -bt) return !0;
            if (zt.has(Wt)) return Qt === jt && Ct === bt;
            const Jt = dt.h[tt].name;
            return (Wt === ot ? (0, Tt.eb)(Jt, Qt, Ct) : Wt === rt ? [(0, Tt.T)(Jt, Qt, Ct)] : []).some((tt => {
              let [dt, qt] = tt;
              return dt === -jt && qt === -bt
            }))
          }(tt(jt + Kt, bt, qt + Wt), Kt, Wt), Ct = tt(jt - Wt, bt, qt - Dt), Jt = Bt(Ct) === ot && dt.h[Ct].meta.rot === Kt, Vt = 1 === Tt.d[Bt(tt(jt, bt - 1, qt))] || -1 === Tt.d[Bt(tt(jt, bt + 1, qt))];
          if (Vt || Jt || Qt(-Wt, -Dt)) return null;
          const pt = Qt(-Dt, Wt),
            It = Qt(Dt, -Wt);
          if (pt === It) return null;
          return pt ? "turnLeft" : "turnRight"
        }(tt, jt, bt, qt, Qt)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ot, this.rootId = (0, dt.j)(vt.k)
      }
      handles(tt) {
        var jt;
        return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootId) === this.rootId
      }
      affects(tt) {
        return this.handles(tt)
      }
      shape(tt, jt, bt, qt, Kt, Wt) {
        const Dt = St(Kt);
        return (0, dt.j)((Qt = Dt.rot, null !== (Ct = Wt ? this.reshapedHalf(tt, jt, bt, qt, Dt) : this.placedHalf(tt, jt, bt, qt, Dt.rot)) ? (0, vt.b)(vt.k, Qt, Ct) : 1 === Qt ? vt.k : `${vt.k}|meta|rot${Qt}`));
        var Qt, Ct
      }
      placedHalf(tt, jt, bt, dt, qt) {
        const [Kt, Wt] = Nt.b[qt];
        for (const [Dt, Qt] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Ct = jt + Qt * Kt,
            Jt = dt + Qt * Wt,
            Vt = Mt(tt, Ct, bt, Jt);
          if (null !== Vt && Vt.rot === qt && (null === Vt.half || !Ht(tt, Ct, bt, Jt, Vt))) return Dt
        }
        return null
      }
      reshapedHalf(tt, jt, bt, dt, qt) {
        if (null !== qt.half && Ht(tt, jt, bt, dt, qt)) return qt.half;
        for (const Kt of ["right", "left"]) {
          const [Wt, Dt] = (0, vt.i)(qt.rot, Kt), Qt = Mt(tt, jt + Wt, bt, dt + Dt);
          if (null !== Qt && Qt.rot === qt.rot && Qt.half === vt.m[Kt]) return Kt
        }
        return null
      }
    }, new ct.e];

    function mt(tt, jt, bt, dt, qt) {
      let Kt = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const Wt of st)
        if (Wt.handles(qt)) return Wt.shape(tt, jt, bt, dt, qt, Kt);
      return qt
    }

    function et(tt) {
      for (const dt of st) {
        var jt, bt;
        if (dt.handles(tt)) return null !== (jt = null === (bt = dt.placedBy) || void 0 === bt ? void 0 : bt.call(dt, tt)) && void 0 !== jt ? jt : null
      }
      return null
    }
  },
  39875: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => vt,
      i: () => zt,
      l: () => Rt
    });
    var dt = bt(5751),
      qt = bt(5770),
      Kt = bt(5835),
      Wt = bt(39880),
      Dt = bt(5830);
    const Qt = (0, Wt.L)("pipe"),
      Ct = (0, Wt.L)("tank"),
      Jt = (0, Wt.L)("port"),
      Vt = "Reactor Port";

    function pt(tt, jt, bt) {
      const dt = new Set([Kt.d, Kt.c, Vt, ...jt, ...bt, ...tt ? [Wt.n] : []]);
      return {
        makers: new Set(jt),
        roots: dt
      }
    }
    const It = {
        water: pt(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Wt.d]),
        cryo: pt(!1, [Wt.d], [])
      },
      Tt = new Set([...It.water.roots, ...It.cryo.roots]),
      nt = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      ot = qt.d.map((tt => nt[tt])),
      rt = ot.map((tt => {
        let [jt, bt, dt] = tt;
        return Wt.z.findIndex((tt => {
          let [qt, Kt, Wt] = tt;
          return qt === jt && Kt === bt && Wt === dt
        }))
      }));

    function it(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const bt = dt.h[tt],
        qt = null === bt || void 0 === bt ? void 0 : bt.meta.rootName,
        pt = It[jt];
      if (!qt || !pt.roots.has(qt)) return null;
      if ((0, Kt.i)(qt)) return (0, Wt.K)(bt.name) === jt ? Qt : null;
      if (qt === Wt.n) return Ct;
      if (qt === Vt) return bt.name.endsWith("|Water") ? Jt : null;
      const [Tt, nt] = Dt.f[(bt.meta.rot || 1) - 1];
      return (0, Wt.L)(pt.makers.has(qt) ? "maker" : "user", [-Tt, 0, -nt])
    }

    function Rt(tt, jt, bt, qt) {
      let Kt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Dt
      } = It[Kt];
      return ot.some(((Ct, Jt) => {
        var Vt, pt;
        let [It, Tt, nt] = Ct;
        const ot = tt(jt + It, bt + Tt, qt + nt),
          Rt = it(ot, Kt);
        return null !== Rt && Dt.has(null !== (Vt = null === (pt = dt.h[ot]) || void 0 === pt ? void 0 : pt.meta.rootName) && void 0 !== Vt ? Vt : "") && !(0, Wt.M)(Qt, Rt, rt[Jt])
      }))
    }

    function zt(tt) {
      const jt = dt.h[tt];
      return jt ? (0, Wt.K)(jt.name) : null
    }
    let lt = null;

    function Bt(tt) {
      if (!lt) {
        lt = new Map;
        for (const tt of ["water", "cryo"])
          for (let jt = 0; jt < 64; jt++)
            for (const bt of [!1, !0]) lt.set((0, Kt.l)(tt, jt, bt), {
              zp: tt,
              mask: jt,
              full: bt
            })
      }
      return lt.get(tt)
    }
    const Yt = new Map(Array.from({
      length: Kt.h + 1
    }, ((tt, jt) => [(0, Kt.o)(jt), jt])));

    function Nt(tt, jt, bt, qt, Kt, Wt) {
      return ot.some(((Dt, Qt) => {
        var Ct, Jt, Vt;
        let [pt, It, Tt] = Dt;
        if (0 === (Wt >> Qt & 1)) return !1;
        const nt = null !== (Ct = null === (Jt = dt.h[tt(jt + pt, bt + It, qt + Tt)]) || void 0 === Jt ? void 0 : Jt.name) && void 0 !== Ct ? Ct : "",
          ot = Bt(nt);
        return ot ? ot.zp === Kt && ot.full : (null !== (Vt = function(tt) {
          var jt;
          return null !== (jt = Yt.get(tt)) && void 0 !== jt ? jt : null
        }(nt)) && void 0 !== Vt ? Vt : 0) > 0
      }))
    }
    class vt {
      constructor() {
        this.reshapeOffsets = ot
      }
      handles(tt) {
        return null !== zt(tt)
      }
      affects(tt) {
        var jt, bt;
        return Tt.has(null !== (jt = null === (bt = dt.h[tt]) || void 0 === bt ? void 0 : bt.meta.rootName) && void 0 !== jt ? jt : "")
      }
      placedBy(tt) {
        var jt;
        return (null === (jt = dt.h[tt]) || void 0 === jt ? void 0 : jt.meta.rootName) === Kt.c ? Kt.d : null
      }
      shape(tt, jt, bt, qt, Dt, Ct) {
        var Jt, Vt, pt;
        const It = null !== (Jt = null === (Vt = dt.h[Dt]) || void 0 === Vt ? void 0 : Vt.name) && void 0 !== Jt ? Jt : "",
          Tt = Ct || It !== Kt.d ? null !== (pt = (0, Wt.K)(It)) && void 0 !== pt ? pt : "water" : function(tt, jt, bt, dt) {
            return ot.some(((qt, Kt) => {
              let [Dt, Ct, Jt] = qt;
              const Vt = it(tt(jt + Dt, bt + Ct, dt + Jt), "cryo");
              return null !== Vt && "port" !== Vt.kind && (0, Wt.M)(Qt, Vt, rt[Kt])
            })) ? "cryo" : "water"
          }(tt, jt, bt, qt),
          nt = function(tt, jt, bt, dt) {
            let qt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Kt = 0;
            return ot.forEach(((Dt, Ct) => {
              let [Jt, Vt, pt] = Dt;
              const It = it(tt(jt + Jt, bt + Vt, dt + pt), qt);
              It && (0, Wt.M)(Qt, It, rt[Ct]) && (Kt |= 1 << Ct)
            })), Kt
          }(tt, jt, bt, qt, Tt),
          Rt = Ct ? function(tt) {
            var jt;
            return !0 === (null === (jt = Bt(tt)) || void 0 === jt ? void 0 : jt.full)
          }(It) : Nt(tt, jt, bt, qt, Tt, nt);
        return (0, dt.j)((0, Kt.l)(Tt, nt, Rt))
      }
    }
  },
  38360: (tt, jt, bt) => {
    function dt(tt, jt) {
      return null === tt || null === jt ? tt === jt : tt[0] === jt[0] && tt[1] === jt[1] && tt[2] === jt[2]
    }

    function qt(tt) {
      return [tt[0] + .5, tt[1] + .5, tt[2] + .5]
    }
    bt.d(jt, {
      e: () => qt,
      h: () => dt
    })
  },
  39692: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => dt,
      f: () => Kt
    });
    const dt = ["Chest", "Loot Chest", "Moonstone Chest"],
      qt = [{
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

    function Kt(tt) {
      return qt.find((jt => jt.exactMatch ? tt === jt.name : tt.includes(jt.name)))
    }
  },
  38399: (tt, jt, bt) => {
    function dt(tt) {
      return tt.includes("Leaf Bed")
    }

    function qt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !dt(tt)
    }

    function Kt(tt) {
      return tt.includes(" Strongbed")
    }

    function Wt(tt) {
      return dt(tt) || qt(tt) || Kt(tt)
    }
    bt.d(jt, {
      e: () => Wt,
      h: () => dt,
      k: () => Kt,
      o: () => qt
    })
  },
  38391: (tt, jt, bt) => {
    bt.d(jt, {
      b: () => Ct
    });
    var dt = bt(38399),
      qt = bt(5751);
    const Kt = [],
      Wt = [],
      Dt = [],
      Qt = [];
    for (const Jt of Object.keys(qt.l))(0, dt.h)(Jt) ? Kt.push(Jt) : (0, dt.o)(Jt) && Wt.push(Jt), (0, dt.k)(Jt) && Dt.push(Jt), (Jt.includes(" Bed Head") || Jt.includes(" Strongbed Head")) && Qt.push(Jt);
    const Ct = {
      leafBeds: Kt,
      woolBeds: Wt,
      strongBeds: Dt,
      beds: [...Kt, ...Wt, ...Dt],
      bedHeads: Qt,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40024: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);