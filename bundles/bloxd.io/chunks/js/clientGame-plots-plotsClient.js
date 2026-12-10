export const id = 28;
export const ids = [28];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  40883: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => ys,
      e: () => rs,
      h: () => Ds,
      j: () => qs
    });
    var us = Gs(1294),
      ns = Gs.n(us),
      cs = Gs(67),
      Es = Gs(81),
      Ks = Gs(1631),
      bs = Gs(1733),
      os = Gs(1629),
      Zs = Gs(1469),
      Us = Gs(1389),
      Ps = Gs(40890),
      xs = Gs(1481);

    function qs(ss) {
      const [ws, Gs] = (0, cs.useState)((() => (0, Ps.n)(ss)));
      return (0, cs.useEffect)((() => (Gs((0, Ps.n)(ss)), (0, Ps.I)((() => {
        Gs((0, Ps.n)(ss))
      })))), [ss]), ws
    }

    function ks(ss, ws) {
      "function" === typeof ss ? ss(ws) : ss && (ss.current = ws)
    }

    function Qs(ss) {
      let {
        tutorial: ws,
        step: Gs,
        enabled: us = !0
      } = ss;
      const ns = qs(ws);
      return us && ns === Gs
    }

    function Ms(ss, ws) {
      const Gs = (0, Ps.q)(ss),
        us = Gs.indexOf(ws);
      return !Gs.slice(us + 1).some((ws => (0, Ps.v)(ss, ws)))
    }

    function ls(ss, ws, Gs, us) {
      let {
        tutorial: ns,
        step: cs,
        waitForClick: Es = !1,
        onPrevious: Ks
      } = ss;
      const bs = ws && (0, Ps.t)(ns, cs),
        os = ws && !Ms(ns, cs),
        Us = Es ? us : Gs;
      let xs = null;
      bs ? xs = () => {
        null === Ks || void 0 === Ks || Ks(), (0, Ps.r)(ns, cs)
      } : os && (xs = () => {
        (0, Ps.m)(ns)
      }), (0, Zs.m)("popup", null !== Us && void 0 !== Us ? Us : Gs, xs, ws && null !== Us, null, bs ? void 0 : "controller:menusSkipTutorial")
    }

    function Cs(ss) {
      let {
        tutorial: ws,
        step: Gs,
        text: us,
        waitForClick: ns = !1,
        onPrevious: cs
      } = ss;
      const {
        t: Es
      } = (0, Us.B)(), Ks = Ms(ws, Gs);
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(0, xs.jsx)("div", {
          className: "TutorialStepText",
          children: us
        }), (0, xs.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ps.t)(ws, Gs) && (0, xs.jsx)(bs.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === cs || void 0 === cs || cs(), (0, Ps.r)(ws, Gs)
            },
            children: Es("tutorial:back")
          }), !ns && (0, xs.jsx)(bs.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ps.f)(Gs)
            },
            padDefaultFocus: !0,
            children: Es(Ks ? "tutorial:done" : "tutorial:next")
          }), !Ks && (0, xs.jsx)(bs.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ps.m)(ws)
            },
            children: Es("tutorial:skip")
          })]
        })]
      })
    }
    const ms = 6;

    function gs(ss) {
      let {
        rect: ws,
        margin: Gs
      } = ss;
      const us = Math.max(0, ws.top - Gs),
        ns = ws.bottom + Gs,
        cs = Math.max(0, ws.left - Gs),
        Es = ws.right + Gs;
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(0, xs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: us
          }
        }), (0, xs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ns,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, xs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: us,
            left: 0,
            width: cs,
            height: ns - us
          }
        }), (0, xs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: us,
            left: Es,
            right: 0,
            height: ns - us
          }
        })]
      })
    }

    function rs(ss) {
      let {
        target: ws,
        placement: Gs,
        boxRef: us,
        className: bs,
        spotlight: Zs = !0,
        spotlightMargin: Us = ms,
        children: Ps
      } = ss;
      const {
        getArrowProps: qs,
        getTooltipProps: ks,
        setTooltipRef: Qs,
        setTriggerRef: Ms,
        update: ls
      } = (0, Ks.c)({
        placement: Gs,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Us]
      });
      (0, cs.useLayoutEffect)((() => {
        Ms(ws)
      }), [ws, Ms]);
      const Cs = function(ss, ws) {
        const [Gs, us] = (0, cs.useState)(null);
        return (0, cs.useEffect)((() => {
          if (!ws || !ss) return void us(null);
          let Gs = 0,
            ns = null;
          const cs = () => {
            const ws = ss.getBoundingClientRect();
            ns && ws.left === ns.left && ws.top === ns.top && ws.width === ns.width && ws.height === ns.height || (ns = ws, us(ws)), Gs = requestAnimationFrame(cs)
          };
          return cs(), () => {
            cancelAnimationFrame(Gs)
          }
        }), [ss, ws]), Gs
      }(ws, Zs);
      (0, cs.useEffect)((() => {
        null === ls || void 0 === ls || ls()
      }), [Cs, ls]), (0, cs.useEffect)((() => {
        if (Zs || !ws || !ls) return;
        const ss = new ResizeObserver((() => {
          ls()
        }));
        return ss.observe(ws), ws.parentElement && ss.observe(ws.parentElement), () => {
          ss.disconnect()
        }
      }), [ws, Zs, ls]), (0, cs.useEffect)((() => {
        Zs && (null === ws || void 0 === ws || ws.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ws, Zs]);
      const rs = (0, cs.useCallback)((ss => {
        Qs(ss), us && (us.current = ss)
      }), [Qs, us]);
      return (0, Es.createPortal)((0, xs.jsxs)(xs.Fragment, {
        children: [Cs && (0, xs.jsx)(gs, {
          rect: Cs,
          margin: Us
        }), (0, xs.jsxs)("div", {
          ref: rs,
          ...ks({
            className: ns()("tooltip-container SmallTextLight TutorialStep", bs)
          }),
          children: [Ps, (0, xs.jsx)("div", {
            ...qs({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, os.k)())
    }
    const Ds = (0, cs.forwardRef)((function(ss, ws) {
      let {
        placement: Gs = "right",
        children: us,
        ...ns
      } = ss;
      const Es = Qs(ns),
        Ks = (0, cs.useRef)(null),
        bs = (0, cs.useRef)(null);
      ls(ns, Es, Ks, bs);
      const [os, Zs] = (0, cs.useState)(null), Us = us.ref, Ps = (0, cs.useCallback)((ss => {
        bs.current = ss, Zs(ss), ks(ws, ss), ks(Us, ss)
      }), [ws, Us]);
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(0, cs.cloneElement)(us, {
          ref: Ps
        }), Es && (0, xs.jsx)(rs, {
          target: os,
          placement: Gs,
          boxRef: Ks,
          children: (0, xs.jsx)(Cs, {
            ...ns
          })
        })]
      })
    }));

    function ys(ss) {
      const ws = Qs(ss),
        Gs = (0, cs.useRef)(null);
      return ls(ss, ws, Gs, null), ws ? (0, Es.createPortal)((0, xs.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, xs.jsx)("div", {
          ref: Gs,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, xs.jsx)(Cs, {
            ...ss
          })
        })
      }), (0, os.k)()) : null
    }
  },
  37527: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => bs,
      g: () => os,
      i: () => Zs,
      l: () => Us,
      p: () => Ps,
      q: () => Cs
    });
    var us = Gs(67),
      ns = Gs(4504),
      cs = Gs(4020),
      Es = Gs(25),
      Ks = Gs(5979);
    const bs = 8,
      os = "InGameHeaderContainer",
      Zs = "TopRightElements",
      Us = "TopRightAlerts";

    function Ps(ss) {
      const [ws] = (0, ns.e)(), [Gs, cs] = (0, us.useState)(!1);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const ws = document.querySelector(`.${os}`),
          Gs = document.querySelector(`.${Zs}`),
          us = () => {
            const us = ss.getBoundingClientRect(),
              ns = ws ? ws.getBoundingClientRect().right : 0,
              Es = Gs ? Gs.getBoundingClientRect().left : window.innerWidth,
              Ks = us.left < ns + bs,
              os = us.right > Es - bs;
            cs(Ks || os)
          };
        us();
        const ns = new ResizeObserver(us);
        return ns.observe(ss), ws && ns.observe(ws), Gs && ns.observe(Gs), () => {
          ns.disconnect()
        }
      }), [ss, ws]), Gs
    }
    const xs = `.InGameUi .${os}`,
      qs = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ks = `.InGameUi .${Zs}`,
      Qs = `${ks} .${Ks.b}`,
      Ms = 1e3,
      ls = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function Cs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ns = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ks, os] = (0, us.useState)(ls), Zs = (0, us.useRef)(null);
      return (0, us.useLayoutEffect)((() => {
        if (!ss) return;
        const us = new ResizeObserver((() => {
          ms()
        }));
        us.observe(ss), ws && ws !== ss && us.observe(ws);
        let Ks = [],
          Ps = null;

        function ls(ss, ws, Gs) {
          os((us => us.top === ss && us.bottom === ws && us.belowToasts === Gs ? us : {
            top: ss,
            bottom: ws,
            belowToasts: Gs
          }))
        }

        function Cs(ss) {
          var Gs, us;
          const ns = null !== (Gs = null === ws || void 0 === ws || null === (us = ws.offsetParent) || void 0 === us ? void 0 : us.getBoundingClientRect().top) && void 0 !== Gs ? Gs : 0;
          return Math.ceil(ss + bs / 2) - Math.round(ns)
        }

        function ms() {
          var ws;
          const cs = ss.getBoundingClientRect(),
            Es = Math.ceil(cs.bottom),
            os = function() {
              var ss, ws;
              const Gs = qs.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              Ps = ns ? document.querySelector(Qs) : null;
              const cs = null === (ss = Ps) || void 0 === ss ? void 0 : ss.closest(ks),
                Es = null === (ws = Ps) || void 0 === ws ? void 0 : ws.closest(`.${Us}`),
                bs = Ps && cs && Es ? [...Gs, Ps, cs, Es] : Gs;
              for (const ns of bs) Ks.includes(ns) || us.observe(ns);
              for (const ns of Ks) bs.includes(ns) || us.unobserve(ns);
              return Ks = bs, Gs
            }(),
            Zs = function(ss) {
              if (!Ps) return null;
              const ws = Ps.getBoundingClientRect();
              return ws.height <= 0 ? null : Array.from(Ps.querySelectorAll(".NotificationToast")).some((ws => {
                const Gs = ws.getBoundingClientRect();
                return Gs.width > 0 && ss.left < Gs.right + bs && ss.right > Gs.left - bs
              })) ? Cs(ws.bottom) : null
            }(cs),
            Ms = os.filter((ss => {
              const ws = ss.getBoundingClientRect();
              return ws.width > 0 && ws.height > 0 && cs.left < ws.right + bs && cs.right > ws.left - bs
            }));
          if (0 === Ms.length && !Gs) return void ls(null, Es, Zs);
          const ms = os.find((ss => ss.matches(xs)));
          ls(Cs(Math.max(null !== (ws = null === ms || void 0 === ms ? void 0 : ms.getBoundingClientRect().bottom) && void 0 !== ws ? ws : 0, ...Ms.map((ss => ss.getBoundingClientRect().bottom)))), Es, Zs)
        }
        Zs.current = ms;
        const gs = setInterval(ms, Ms);
        ms(), window.addEventListener("resize", ms);
        const rs = (0, Es.n)(cs.f, ms);
        return () => {
          Zs.current = null, us.disconnect(), clearInterval(gs), window.removeEventListener("resize", ms), rs()
        }
      }), [ss, ws, Gs, ns]), (0, us.useLayoutEffect)((() => {
        var ss;
        null === (ss = Zs.current) || void 0 === ss || ss.call(Zs)
      }), [Ks.top, Ks.belowToasts]), Ks
    }
  },
  42035: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ps,
      d: () => us,
      e: () => Zs,
      g: () => ns,
      i: () => Es,
      m: () => Ks,
      p: () => bs,
      r: () => os,
      t: () => cs
    });
    const us = 1.001,
      ns = .501,
      cs = .025,
      Es = .75,
      Ks = .375,
      bs = 1 - (1 - Es) / (1 - Ks);

    function os(ss) {
      return ss * (1 - Ks) / (1 - Ks * ss)
    }
    const Zs = .08,
      Us = 4;

    function Ps() {
      const ss = ns,
        ws = cs,
        Gs = ss - ws / 2,
        us = (2 * ss - 2 * ws) / (2 * Us - 1),
        Es = [];
      for (const ns of [-Gs, Gs])
        for (const cs of [-Gs, Gs])
          for (let Gs = 0; Gs < Us; Gs++) {
            const Ks = -ss + ws + us * (2 * Gs + .5);
            Es.push([us, ws, ws, Ks, ns, cs]), Es.push([ws, us, ws, ns, Ks, cs]), Es.push([ws, ws, us, ns, cs, Ks])
          }
      for (const ns of [-Gs, Gs])
        for (const ss of [-Gs, Gs])
          for (const us of [-Gs, Gs]) Es.push([ws, ws, ws, ns, ss, us]);
      return Es
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  42505: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => bs,
      c: () => Es,
      g: () => Ks,
      k: () => os,
      n: () => Us,
      o: () => Ps,
      r: () => Zs
    });
    const us = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ns = [0, 1, 2, 0, 2, 3],
      cs = [4, 5];

    function Es(ss, ws, Gs, us, ns) {
      for (let Es = 0; Es < 6; Es++) cs.includes(Es) === ns && xs(ss, ws, Gs, us, Es)
    }

    function Ks(ss, ws, Gs, us) {
      for (let ns = 0; ns < 6; ns++) xs(ss, ws, Gs, us, ns)
    }

    function bs(ss, ws, Gs, us, ns) {
      for (let cs = 0; cs < 3; cs++) {
        const [Es, bs] = [(cs + 1) % 3, (cs + 2) % 3];
        for (const os of [-1, 1])
          for (const Zs of [-1, 1]) {
            const Us = [Gs[0], Gs[1], Gs[2]];
            Us[Es] += os * us[Es] / 2, Us[bs] += Zs * us[bs] / 2;
            const Ps = [ns, ns, ns];
            Ps[cs] = us[cs] + ns, Ks(ss, ws, Us, Ps)
          }
      }
    }

    function os(ss, ws, Gs, cs, Es) {
      for (let Ks = 0; Ks < 6; Ks++)
        for (const bs of [0, 1]) {
          const [os, Zs, Us] = [bs + 2, bs + 1, (bs + 3) % 4], Ps = ss.length / 3;
          for (const [ws, ns] of [
              [bs, Zs],
              [os, Zs],
              [os, Us],
              [bs, Us]
            ])
            for (let bs = 0; bs < 3; bs++) {
              const os = us[3 * (4 * Ks + ws) + bs],
                Zs = us[3 * (4 * Ks + ns) + bs];
              ss.push((os + (Zs - os) * Es) * cs / 2 + Gs[bs])
            }
          for (const ss of ns) ws.push(Ps + ss)
        }
    }

    function Zs(ss, ws, Gs) {
      const us = [ws[0] - ss[0], ws[1] - ss[1], ws[2] - ss[2]],
        ns = [(ss[0] + ws[0]) / 2, (ss[1] + ws[1]) / 2, (ss[2] + ws[2]) / 2],
        cs = [];
      for (let Es = 0; Es < 3; Es++) {
        const Ks = (Es + 1) % 3,
          bs = (Es + 2) % 3;
        for (const os of [ss[Ks], ws[Ks]])
          for (const Zs of [ss[bs], ws[bs]]) {
            const ss = [0, 0, 0],
              ws = [Gs, Gs, Gs];
            ss[Es] = ns[Es], ws[Es] = us[Es] + Gs, ss[Ks] = os, ss[bs] = Zs, cs.push([ss, ws])
          }
      }
      return cs
    }

    function Us(ss, ws, Gs) {
      const us = ws[0][0],
        ns = [],
        cs = [];
      for (const [Es, bs] of ws) Ks(ns, cs, [Es[0] - us[0], Es[1] - us[1], Es[2] - us[2]], bs);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function Ps(ss, ws, Gs, us) {
      const ns = [],
        cs = [];
      for (const [Es, bs, os, Zs, Us, Ps] of ws) Ks(ns, cs, [Zs + .5, Us + .5, Ps + .5], [Es, bs, os]);
      return ss.createGameMesh({
        positions: ns,
        indices: cs
      }, Gs, us)
    }

    function xs(ss, ws, Gs, cs, Es) {
      let [Ks, bs, os] = Gs, [Zs, Us, Ps] = cs;
      const xs = ss.length / 3;
      for (let ns = 4 * Es; ns < 4 * Es + 4; ns++) ss.push(us[3 * ns] * Zs / 2 + Ks, us[3 * ns + 1] * Us / 2 + bs, us[3 * ns + 2] * Ps / 2 + os);
      for (const us of ns) ws.push(xs + us)
    }
  },
  43706: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ks,
      f: () => bs,
      g: () => Es,
      j: () => os,
      m: () => Zs
    });
    var us = Gs(43709),
      ns = Gs(42505);
    const cs = .35,
      Es = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Ks = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      bs = [.95, .2, .15];
    class os {
      constructor() {
        this.groups = []
      }
      add(ss, ws, Gs, ns, cs) {
        let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : us.d;
        for (const us of this.groups)
          if (Ps(us, ns, cs)) return us.cells.push(ss, ws, Gs), void us.boxes.push(Es);
        this.groups.push({
          rgb: ns,
          look: cs,
          cells: [ss, ws, Gs],
          boxes: [Es]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Zs {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const ws = [];
        for (const Gs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: ws
            } = ss;
            return Ps(ws, Gs.rgb, Gs.look) && xs(ws, Gs)
          })); - 1 === ss ? ws.push(this.build(Gs)) : (ws.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = ws
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const ws of ss) this.api.disposeGameMesh(ws);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: ws,
          look: Gs,
          boxes: us
        } = ss, Es = [ws[0] + (1 - ws[0]) * cs, ws[1] + (1 - ws[1]) * cs, ws[2] + (1 - ws[2]) * cs], Ks = [this.buildMesh(ss.cells, ws, Gs.alpha, ((ss, ws, ns, cs) => {
          Us(ss, ws, ns, us[cs], Gs.size, !1)
        })), this.buildMesh(ss.cells, Es, Gs.alpha, ((ss, ws, ns, cs) => {
          Us(ss, ws, ns, us[cs], Gs.size, !0)
        }))];
        return Gs.crossed && Ks.push(this.buildMesh(ss.cells, ws, .9, ((ss, ws, us) => {
          (0, ns.k)(ss, ws, us, Gs.size + .01, .12)
        }))), {
          group: ss,
          meshes: Ks
        }
      }
      buildMesh(ss, ws, Gs, us) {
        const ns = [ss[0], ss[1], ss[2]],
          cs = [],
          Es = [];
        for (let Ks = 0; Ks < ss.length; Ks += 3) us(cs, Es, [ss[Ks] - ns[0] + .5, ss[Ks + 1] - ns[1] + .5, ss[Ks + 2] - ns[2] + .5], Ks / 3);
        return this.api.createGameMesh({
          positions: cs,
          indices: Es
        }, {
          rgb: [ws[0], ws[1], ws[2]],
          alpha: Gs
        }, ns)
      }
    }

    function Us(ss, ws, Gs, us, cs, Es) {
      for (let Ks = 0; Ks < us.length; Ks += 6) {
        const bs = [0, 0, 0],
          os = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) bs[ss] = Gs[ss] + ((us[Ks + ss] + us[Ks + ss + 3]) / 2 - .5) * cs, os[ss] = (us[Ks + ss + 3] - us[Ks + ss]) * cs;
        (0, ns.c)(ss, ws, bs, os, Es)
      }
    }

    function Ps(ss, ws, Gs) {
      return ss.rgb[0] === ws[0] && ss.rgb[1] === ws[1] && ss.rgb[2] === ws[2] && ss.look === Gs
    }

    function xs(ss, ws) {
      if (ss.cells.length !== ws.cells.length) return !1;
      for (let Gs = 0; Gs < ss.cells.length; Gs++)
        if (ss.cells[Gs] !== ws.cells[Gs]) return !1;
      return ss.boxes.every(((ss, Gs) => ss === ws.boxes[Gs]))
    }
  },
  43716: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => ku
    });
    const us = [0, 90, 180, 270],
      ns = "plotsBlueprintRequest";
    var cs = Gs(67),
      Es = Gs(3925),
      Ks = Gs(22),
      bs = Gs(1730),
      os = Gs(2287),
      Zs = Gs(1389),
      Us = Gs(1294),
      Ps = Gs.n(Us),
      xs = Gs(1935),
      qs = Gs(43721),
      ks = Gs(40631),
      Qs = Gs(1656),
      Ms = Gs(2437),
      ls = Gs(2280),
      Cs = Gs(5738),
      ms = Gs(2090);

    function gs() {}
    const rs = (0, cs.createContext)({
      hint: null,
      journalRef: gs,
      placementCardRef: gs,
      buildRef: gs
    });
    var Ds = Gs(25);
    const ys = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      Fs = {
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
      zs = ["small", "medium", "large"].flatMap((ss => ys.flat().filter((ws => Fs[ws].tier === ss))));

    function Os(ss) {
      return Fs[ss]
    }
    const Is = new Map(ys.flatMap((ss => ss.slice(1).map(((ws, Gs) => [ws, ss[Gs]])))));

    function es(ss) {
      var ws;
      return null !== (ws = Is.get(ss)) && void 0 !== ws ? ws : null
    }
    const Bs = {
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

    function Hs(ss, ws) {
      const Gs = new Set(ss),
        us = function(ss) {
          const ws = new Set(ss);
          return new Set(zs.filter((ss => {
            const Gs = es(ss);
            return null === Gs || ws.has(Gs)
          })))
        }(Gs);
      return zs.map((ss => {
        const ns = ss === ws;
        if (Gs.has(ss)) return {
          id: ss,
          active: ns,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const cs = Bs[ss],
          Es = void 0 === cs || cs.firstBuild && Gs.size > 0 ? null : cs.key;
        return us.has(ss) ? {
          id: ss,
          active: ns,
          note: Es,
          state: "open",
          unlockedBy: null
        } : {
          id: ss,
          active: ns,
          note: Es,
          state: "locked",
          unlockedBy: es(ss)
        }
      }))
    }
    const Ts = "plotsJournalChanged";
    class hs {
      constructor(ss, ws) {
        this.api = ss, this.placement = ws, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Qo(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ss => {
          this.placement.start(ss), (0, Es.p)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(ns, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Wo(ss) {
        let [, ws, Gs] = ss;
        this.pages = Hs(ws, Gs), Ds.j.bo(Ts, this.pages, !0)
      }
      openFromServer(ss) {
        let [, ws] = ss;
        this.openRequested = ws, this.vo()
      }
      vo() {
        const ss = this.openRequested;
        null === ss || Ks.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, xs.j)() || (0, ms.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ss, (0, Es.I)()))
      }
      Qo(ss) {
        this.reported.has(ss) || (this.reported.add(ss), this.api.sendMessageToServer(ns, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ss
        }))
      }
    }
    var Ss = Gs(1481);
    const ts = "KeyJ";

    function Rs(ss) {
      let {
        journal: ws
      } = ss;
      const Gs = (0, bs.k)(Ts, ws.getPages()),
        {
          isTouchScreen: us
        } = (0, Ks.t)(["isTouchScreen"]),
        {
          t: ns
        } = (0, Zs.B)(),
        os = (0, cs.useContext)(rs),
        Us = null !== Gs;
      return (0, cs.useEffect)((() => Us ? (0, qs.d)(ts) : void 0), [Us]), (0, Cs.c)((ss => Us && ss.code === ts && !ss.repeat && !(0, ms.isTypingInInput)()), (ss => {
        (0, xs.P)(ss, !0, Es.I)
      })), null === Gs ? null : (0, Ss.jsx)(ks.h, {
        placement: "topRight",
        children: (0, Ss.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ss.jsxs)("button", {
            ref: os.journalRef,
            type: "button",
            className: Ps()("PlotsJournalButton SmallTextBold", {
              Touch: us
            }),
            onClick: Es.I,
            children: [(0, Ss.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ss.jsx)(Ms.e, {
                itemName: "Book",
                amount: 0
              })
            }), ns("plotsGame:journalButton"), !us && (0, Ss.jsx)(ls.c, {
              className: "PlotsJournalButtonKey",
              keyCode: ts
            }), "openJournal" === os.hint && (0, Ss.jsx)(Qs.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Ws = Gs(11861);
    const Vs = [0, 90, 180, 270],
      Ls = /^(meta\|rot\d)\|([lrud]+)$/,
      ps = "nesw",
      vs = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Ys = function(ss) {
        const ws = new WeakMap;
        return (Gs, us) => {
          let ns = ws.get(Gs);
          return void 0 === ns && (ns = ss(Gs, us), ws.set(Gs, ns)), ns
        }
      }((ss => new as(ss)));
    class as {
      constructor(ss) {
        this.blockMetadata = ss, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const ws = new Set(Object.keys(ss).map((ws => ss[ws].id)));
        ws.add(0), this.maxBlockId = Math.max(...ws)
      }
      static
      for (ss) {
        return Ys(ss)
      }
      getBlockIdMapping(ss, ws) {
        const Gs = this.getBlockIdMappingKey(ss, ws);
        let us = this.blockIdMappings.get(Gs);
        return void 0 === us && Vs.includes(ss) && (us = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ss, ws), this.blockIdMappings.set(Gs, us)), us
      }
      turnBlockId(ss, ws, Gs) {
        return this.mapBlockId(this.blockMetadata[ss], ws, this.getRotationMapping(ws, Gs), Gs)
      }
      getBlockIdMappingKey(ss, ws) {
        return `r${ss}|m${Number(ws)}`
      }
      createBlockIdMapping(ss, ws, Gs, us) {
        const ns = new Uint16Array(ws + 1),
          cs = this.getRotationMapping(Gs, us);
        for (const Es in ss) {
          const ws = ss[Es];
          ns[ws.id] = this.mapBlockId(ws, Gs, cs, us)
        }
        return ns
      }
      getRotationMapping(ss, ws) {
        const Gs = Math.round(ss / 90),
          us = new Uint8Array(4);
        for (let ns = 0; ns < 4; ns++) us[ns] = (4 + ns - Gs) % 4;
        if (ws) {
          let ss = us[0];
          us[0] = us[1], us[1] = ss, ss = us[2], us[2] = us[3], us[3] = ss
        }
        return us
      }
      mapBlockId(ss, ws, Gs, us) {
        var ns;
        const {
          blockMetadata: cs
        } = this, Es = Math.round(ws / 90), {
          id: Ks,
          meta: bs
        } = ss, {
          rot: os,
          rootName: Zs,
          metaStr: Us
        } = bs;
        let Ps;
        const [, xs, qs] = null !== (ns = vs.exec(Us)) && void 0 !== ns ? ns : [];
        if (void 0 !== xs) {
          var ks, Qs;
          Ps = null !== (ks = null === (Qs = cs[`${Zs}|meta|${[ps.split("").filter(((ss,ws)=>xs.split("").some((ss=>{const Gs=ps.indexOf(ss);return((us?3-Gs:Gs)+Es)%4===ws})))).join(""),qs].filter(Boolean).join("|")}`]) || void 0 === Qs ? void 0 : Qs.id) && void 0 !== ks ? ks : Ks
        } else if (null === os) Ps = Ks;
        else {
          var Ms, ls;
          const ss = Gs[os - 1] + 1;
          let ws = Us.replace(`rot${os}`, `rot${ss}`);
          us && bs.stairsCorner && (ws = ws.replace(/(Left|Right)$/, (ss => "Left" === ss ? "Right" : "Left"))), us && "Chest" === Zs && (ws = ws.replace(/\|(left|right)$/, ((ss, ws) => "left" === ws ? "|right" : "|left")));
          const ns = Ls.exec(ws);
          if (us && null !== ns) {
            const ss = "lrud".split("").filter((ss => ns[2].includes("l" === ss ? "r" : "r" === ss ? "l" : ss)));
            ws = `${ns[1]}|${ss.join("")}`
          }
          const Es = `${Zs}|${ws}`;
          if (Ps = null !== (Ms = null === (ls = cs[Es]) || void 0 === ls ? void 0 : ls.id) && void 0 !== Ms ? Ms : null, null === Ps) {
            const ss = cs[Zs];
            Ps = ss.rootMetaDesc === Es ? ss.id : Ks
          }
        }
        return Ps
      }
    }

    function fs(ss, ws, Gs) {
      let {
        xRotationMappedOrigin: us,
        shouldSwapXZ: ns
      } = Gs;
      const cs = ns ? ws : ss;
      return null === us ? cs : us - cs
    }

    function Ns(ss, ws, Gs) {
      let {
        zRotationMappedOrigin: us,
        shouldSwapXZ: ns
      } = Gs;
      const cs = ns ? ss : ws;
      return null === us ? cs : us - cs
    }
    const Xs = {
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
      As = new Map;

    function ds(ss, ws) {
      const Gs = `${ss}|${ws}`;
      let us = As.get(Gs);
      if (void 0 === us) {
        const {
          size: ns,
          palette: cs,
          layers: Es
        } = Xs[ss], Ks = 90 === ws || 270 === ws, [bs, os] = Ks ? [ns[2], ns[0]] : [ns[0], ns[2]], Zs = function(ss, ws, Gs) {
          let us = null,
            ns = null,
            cs = !1;
          switch (ss) {
            case 0:
              break;
            case 90:
              us = ws - 1, cs = !0;
              break;
            case 180:
              us = ws - 1, ns = Gs - 1;
              break;
            case 270:
              ns = Gs - 1, cs = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ss}`)
          }
          return {
            xRotationMappedOrigin: us,
            zRotationMappedOrigin: ns,
            shouldSwapXZ: cs
          }
        }(ws, bs, os), Us = as.for(Ws.i), Ps = cs.map((ss => (0, Ws.e)(Us.turnBlockId((0, Ws.j)(ss), ws, !1)))), xs = [];
        Es.forEach(((ss, ws) => {
          ss.split(" ").forEach(((ss, Gs) => {
            for (let us = 0; us < ss.length; us++)
              if ("." !== ss[us]) {
                const ns = [fs(us, Gs, Zs), ws, Ns(us, Gs, Zs)];
                xs.push({
                  offset: ns,
                  block: Ps[ss.charCodeAt(us) - "a".charCodeAt(0)]
                })
              }
          }))
        })), us = {
          size: [bs, ns[1], os],
          cells: xs
        }, As.set(Gs, us)
      }
      return us
    }
    const is = "plotsBuildProgressChanged",
      sw = new Map;

    function ww(ss, ws, Gs) {
      let us = 0,
        ns = 0;
      return function(ss) {
        let ws = sw.get(ss);
        if (void 0 === ws) {
          const us = [];
          for (const {
              offset: ws
            }
            of ds(ss, 0).cells) {
            var Gs;
            us[ws[1]] = (null !== (Gs = us[ws[1]]) && void 0 !== Gs ? Gs : 0) + 1
          }
          ws = us, sw.set(ss, ws)
        }
        return ws
      }(ss).forEach(((ss, Gs) => {
        us += ss, Gs > ws && (ns += ss)
      })), {
        id: ss,
        filled: us - ns - Gs,
        total: us
      }
    }
    class Gw {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ss) {
        this.shown = ss, this.topOpen = 0, null === ss && this.bo(null)
      }
      update(ss, ws, Gs) {
        const us = this.shown;
        null !== us && (ss >= ws && (this.topOpen = Gs), this.bo(ww(us.id, ws - us.y, ss >= ws ? Gs : this.topOpen + Gs)))
      }
      bo(ss) {
        const ws = this.progress;
        (null === ss || void 0 === ss ? void 0 : ss.id) === (null === ws || void 0 === ws ? void 0 : ws.id) && (null === ss || void 0 === ss ? void 0 : ss.filled) === (null === ws || void 0 === ws ? void 0 : ws.filled) && (null === ss || void 0 === ss ? void 0 : ss.total) === (null === ws || void 0 === ws ? void 0 : ws.total) || (this.progress = ss, Ds.j.bo(is, ss, !0))
      }
    }
    const uw = "plotsPlotChanged",
      nw = "plotsGuideChanged",
      Ew = "plotsGuideDone";
    class Jw {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ss) {
        this.plot = ss, Ds.j.bo(uw, ss, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ss) {
        this.guide = ss, Ds.j.bo(nw, ss, !0)
      }
      receiveGuideDone() {
        Ds.j.bo(Ew, void 0, !0)
      }
    }
    var Kw = Gs(1469),
      jw = Gs(42558),
      bw = Gs(40883),
      ow = Gs(1773);

    function Zw(ss) {
      let {
        onSkip: ws,
        className: Gs
      } = ss;
      const {
        t: us
      } = (0, Zs.B)();
      return (0, Ss.jsx)("button", {
        type: "button",
        className: Ps()("PlotsGuideSkipButton", Gs),
        ...(0, ow.f)(ws, "pointerup"),
        children: us("tutorial:skip")
      })
    }

    function Uw(ss) {
      let {
        target: ws,
        placement: Gs,
        spotlight: us = null,
        children: ns
      } = ss;
      const {
        t: Es
      } = (0, Zs.B)(), Ks = (0, cs.useRef)(ws);
      return Ks.current = ws, (0, Kw.m)("popup", Ks, null === us ? null : us.onSkip, null !== us, null, "controller:menusSkipTutorial"), (0, Ss.jsxs)(bw.e, {
        target: ws,
        placement: Gs,
        className: Ps()("PlotsGuideBubble", {
          Passive: null === us
        }),
        spotlight: null !== us,
        spotlightMargin: 30,
        children: [(0, Ss.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ss.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: jw,
            alt: "",
            draggable: !1
          }), (0, Ss.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Es("plotsGame:maverickName")
          }), null !== us && (0, Ss.jsx)(Zw, {
            onSkip: us.onSkip
          })]
        }), (0, Ss.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: ns
        })]
      })
    }

    function Pw(ss) {
      let {
        className: ws,
        icon: Gs,
        title: us,
        children: ns
      } = ss;
      return (0, Ss.jsxs)("div", {
        className: Ps()("PlotsCard", ws),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Ss.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ss.jsx)(Qs.e, {
            name: Gs
          })
        }), (0, Ss.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ss.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: us
          }), ns]
        })]
      })
    }

    function xw(ss) {
      let {
        progress: ws,
        goal: Gs
      } = ss;
      const us = Math.min(ws, Gs);
      return (0, Ss.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ss.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Gs,
          "aria-valuenow": us,
          children: (0, Ss.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${us/Gs})`
            }
          })
        }), (0, Ss.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [us, "/", Gs]
        })]
      })
    }

    function qw(ss) {
      let {
        progress: ws,
        guide: Gs
      } = ss;
      const {
        t: us
      } = (0, Zs.B)(), {
        isTouchScreen: ns
      } = (0, Ks.t)(["isTouchScreen"]), cs = ws.filled < 5;
      return (0, Ss.jsxs)(Ss.Fragment, {
        children: [(cs || ws.total - ws.filled <= 5) && (0, Ss.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ss.jsx)("div", {
            ref: Gs.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ss.jsx)(Qs.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ss.jsx)(ks.h, {
          placement: "bottom",
          children: (0, Ss.jsxs)(Pw, {
            icon: "hammer",
            title: us(Os(ws.id).displayName.translationKey),
            children: [cs && (0, Ss.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: ns ? us("plotsGame:guideBuildTouch") : kw(us)
            }), (0, Ss.jsx)(xw, {
              progress: ws.filled,
              goal: ws.total
            })]
          })
        })]
      })
    }

    function kw(ss) {
      const ws = os.q["alt-fire"][0];
      return "Mouse3" === ws ? ss("plotsGame:guideBuildRightClick") : ss("plotsGame:guideBuildKeys", {
        key: (0, os.k)(ws)
      })
    }

    function Qw() {
      return (0, Ss.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ss.jsx)(Qs.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Mw = Gs(1490),
      lw = Gs(4772),
      Cw = Gs(42455),
      mw = Gs(42385),
      gw = Gs(42156),
      rw = Gs(40929),
      Dw = Gs(11897),
      yw = Gs(11914),
      Fw = Gs(418),
      zw = Gs(41802);
    const Ow = new Map([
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
      Iw = [...rw.c.blockRemoveActionRoots, ...gw.b, ...Dw.h, "Board", "Code Block", "Custom Lobby Block"],
      ew = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Bw = null;

    function Hw() {
      return Bw ??= function() {
        const ss = Tw(),
          ws = Math.max(...ss.map((ss => Ws.i[ss].id))) + 1,
          Gs = new Int32Array(ws),
          us = new Int32Array(ws),
          ns = new Uint8Array(ws).fill(1),
          cs = new Uint8Array(ws),
          Es = new Uint8Array(ws),
          Ks = new Array(ws).fill("Air"),
          bs = new Map,
          os = ss => {
            let ws = bs.get(ss);
            return void 0 === ws && (ws = bs.size + 1, bs.set(ss, ws)), ws
          },
          Zs = new Set(Iw);
        for (const Ps of ss) {
          var Us;
          const {
            id: ss,
            meta: ws,
            altActionable: bs,
            canBePlacedOver: xs
          } = Ws.i[Ps];
          Gs[ss] = os(hw(Ps));
          const qs = ws.stairsCorner;
          if (null === qs) us[ss] = Gs[ss];
          else {
            const Gs = qs.endsWith("Right");
            us[ss] = os(`${ws.rootName}|rot${Gs?ws.rot%4+1:ws.rot}|${ws.halfblockPlacement}|${qs.replace("Right","Left")}`)
          }
          ns[ss] = xs ? 1 : 0, cs[ss] = bs || null !== ws.open || Ps in zw.d || Zs.has(ws.rootName) || void 0 !== (0, gw.d)(ws.rootName) ? 1 : 0;
          const {
            rootName: ks
          } = ws;
          Es[ss] = null !== ws.open || gw.b.includes(ks) || ks.includes("Bookshelf") || ks.includes("Mailbox") ? 1 : 0, Ks[ss] = null !== (Us = (0, mw.e)(ss)) && void 0 !== Us ? Us : ks
        }
        return {
          kinds: Gs,
          shapes: us,
          empty: ns,
          inUse: cs,
          ownAltActionMessage: Es,
          placingItems: Ks
        }
      }(), Bw
    }

    function Tw() {
      return Object.keys(Ws.i).filter((ss => Ws.i[ss].name === ss))
    }

    function hw(ss) {
      var ws;
      const Gs = Ws.i[ss],
        {
          rootName: us,
          rot: ns
        } = Gs.meta,
        [, ...cs] = (null !== (ws = Gs.rootMetaDesc) && void 0 !== ws ? ws : ss).split("|"),
        Es = cs.filter((ss => !("meta" === ss || ew.test(ss) || (0, yw.B)(Gs) && /^[nesw]+$/.test(ss) || "single" === ss && !0 === Ws.i[us].connectedTexture || Dw.h.includes(us) && /^[lrud]+$/.test(ss) || Fw.H.includes(us) && /^(left|right)$/.test(ss))));
      return [us, ...Es].map((ss => "fenceGate" === Gs.model && ss === `rot${ns}` ? "rot" + ((ns - 1) % 2 + 1) : ss)).join("|")
    }

    function Sw(ss, ws) {
      const {
        kinds: Gs,
        shapes: us
      } = Hw();
      return Gs[ss] === Gs[ws] || us[ss] === us[ws]
    }

    function tw(ss) {
      return 1 === Hw().empty[ss]
    }

    function Rw(ss) {
      return Hw().placingItems[ss]
    }

    function Ww(ss) {
      return Ow.get(Ws.i[ss].meta.rootName)
    }
    var Vw = Gs(43709),
      Lw = Gs(838);
    class pw {
      constructor(ss) {
        this.api = ss, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ss) {
        const ws = Lw.i.zo;
        this.chunks = [];
        for (let Gs = 0; Gs < ss.length; Gs += 3) {
          const us = Math.floor(ss[Gs] / ws),
            ns = Math.floor(ss[Gs + 1] / ws),
            cs = Math.floor(ss[Gs + 2] / ws);
          this.watches(us, ns, cs) || this.chunks.push(us, ns, cs)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ss = performance.now();
        if (ss - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ss;
        let ws = !1;
        for (let Gs = 0; Gs < this.chunks.length; Gs += 3) {
          const ss = this.api.getChunkVersion(this.chunks[Gs], this.chunks[Gs + 1], this.chunks[Gs + 2]);
          this.versions[Gs / 3] !== ss && (this.versions[Gs / 3] = ss, ws = !0)
        }
        return ws
      }
      watches(ss, ws, Gs) {
        for (let us = 0; us < this.chunks.length; us += 3)
          if (this.chunks[us] === ss && this.chunks[us + 1] === ws && this.chunks[us + 2] === Gs) return !0;
        return !1
      }
    }
    var vw = Gs(43706);

    function Yw(ss, ws, Gs, us, ns) {
      if (!ss.isBlockInLoadedChunk(ws, us - 6, Gs) || !ss.isBlockInLoadedChunk(ws, us + 6 + ns, Gs) || !ss.canModifyBlockAt(ws, us, Gs)) return NaN;
      let cs = us - 1;
      if (0 !== ss.getBlockId(ws, cs, Gs)) {
        for (; cs < us + 6 && 0 !== ss.getBlockId(ws, cs + 1, Gs);) cs++;
        return cs
      }
      for (; cs > us - 6;)
        if (cs--, 0 !== ss.getBlockId(ws, cs, Gs)) return cs;
      return NaN
    }

    function aw(ss, ws, Gs, us, ns) {
      let cs = 0;
      for (let Es = us + 1; Es <= us + ns; Es++) 0 !== ss.getBlockId(ws, Es, Gs) && cs++;
      return cs
    }

    function fw(ss) {
      const ws = new Map;
      for (const Es of ss) {
        var Gs;
        if (Number.isNaN(Es)) return null;
        ws.set(Es, (null !== (Gs = ws.get(Es)) && void 0 !== Gs ? Gs : 0) + 1)
      }
      let us = NaN,
        ns = 0;
      for (const [Es, Ks] of ws)(Ks > ns || Ks === ns && Es < us) && (us = Es, ns = Ks);
      let cs = 0;
      for (const Es of ss) cs += Math.abs(Es - us);
      return cs
    }

    function Nw(ss, ws, Gs, us) {
      const {
        eye: ns,
        forward: cs,
        tanHalfFovX: Es,
        tanHalfFovY: Ks
      } = ss, [bs, os] = function(ss) {
        let [ws, Gs, us] = ss;
        const ns = Math.hypot(ws, us),
          [cs, Es] = [us / ns, -ws / ns];
        return [
          [cs, 0, Es],
          [Gs * Es, us * cs - ws * Es, -Gs * cs]
        ]
      }(cs), [Zs, Us] = [ws * Es, Gs * Ks], Ps = cs[0] + Zs * bs[0] + Us * os[0], xs = cs[1] + Us * os[1], qs = cs[2] + Zs * bs[2] + Us * os[2], ks = (us - ns[1]) / xs;
      return ks > 0 && ks < 1 / 0 ? [ns[0] + ks * Ps, ns[2] + ks * qs] : null
    }
    const Xw = "plotsBlueprintPlacementChanged",
      Aw = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class dw {
      constructor(ss, ws) {
        this.api = ss, this.localPlayerId = ws, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ss => {
          var ws, Gs, us, cs;
          const Es = null !== (ws = null === (Gs = this.placing) || void 0 === Gs ? void 0 : Gs.rotation) && void 0 !== ws ? ws : 0,
            {
              size: Ks
            } = ds(ss, Es),
            bs = this.api.zC(this.localPlayerId),
            [os, Zs] = null !== (us = null !== (cs = function(ss, ws, Gs, us) {
              const [ns, cs, Es] = ws, [Ks, bs, os] = [Math.floor(Gs[0]), Math.floor(Gs[1]), Math.floor(Gs[2])], Zs = 6 + Math.max(ns, Es) / 2, [Us, Ps] = [Math.ceil(Zs + ns / 2), Math.ceil(Zs + Es / 2)], [xs, qs] = [Ks - Us, os - Ps], [ks, Qs] = [2 * Us + 1, 2 * Ps + 1], Ms = new Float64Array(ks * Qs), ls = new Uint16Array(ks * Qs);
              for (let Ds = 0; Ds < ks; Ds++)
                for (let ws = 0; ws < Qs; ws++) {
                  const Gs = Yw(ss, xs + Ds, qs + ws, bs, cs);
                  Ms[Ds * Qs + ws] = Gs, Number.isNaN(Gs) || (ls[Ds * Qs + ws] = aw(ss, xs + Ds, qs + ws, Gs, cs))
                }
              const Cs = Math.hypot(us[0], us[2]),
                ms = [];
              let gs = null,
                rs = 1 / 0;
              for (let Ds = 0; Ds + ns <= ks; Ds++)
                for (let ss = 0; ss + Es <= Qs; ss++) {
                  const [ws, cs] = [xs + Ds, qs + ss], [bs, Us] = [ws + ns / 2 - Gs[0], cs + Es / 2 - Gs[2]], Ps = Math.hypot(bs, Us);
                  if (Ps > Zs || Ks >= ws - 2 && Ks < ws + ns + 2 && os >= cs - 2 && os < cs + Es + 2) continue;
                  ms.length = 0;
                  let ks = 0;
                  for (let Gs = 0; Gs < ns; Gs++)
                    for (let ws = 0; ws < Es; ws++) ms.push(Ms[(Ds + Gs) * Qs + ss + ws]), ks += ls[(Ds + Gs) * Qs + ss + ws];
                  const ys = fw(ms);
                  if (null === ys) continue;
                  const Fs = Ps + 3 * (ys + ks) + (1 - (0 === Cs ? 1 : (bs * us[0] + Us * us[2]) / (Ps * Cs))) / 2 * 6;
                  Fs < rs && (rs = Fs, gs = [ws, cs])
                }
              return gs
            }(this.api, Ks, bs, this.camera.forward)) && void 0 !== cs ? cs : this.cornerOnTarget(Ks)) && void 0 !== us ? us : [Math.floor(bs[0]) + 2, Math.floor(bs[2])];
          this.placing = {
            id: ss,
            rotation: Es,
            corner: [os, this.playerLevel(), Zs],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(ns, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ss,
            rotation: ws,
            corner: Gs
          } = this.placing, ns = us[(us.indexOf(ws) + 1) % us.length], [cs, , Es] = ds(ss, ws).size, [Ks, , bs] = ds(ss, ns).size;
          this.moveTo(Gs[0] + Math.floor(cs / 2) - Math.floor(Ks / 2), Gs[2] + Math.floor(Es / 2) - Math.floor(bs / 2), ns)
        }, this.hoverAt = (ss, ws) => {
          this.placing.hover = [ss, ws], this.moveCentreTo(this.camera, ss, ws)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ss, ws) => {
          const Gs = this.placing,
            {
              eye: us,
              forward: ns,
              tanHalfFovX: cs,
              tanHalfFovY: Es
            } = this.camera,
            Ks = {
              eye: [us[0], us[1], us[2]],
              forward: [ns[0], ns[1], ns[2]],
              tanHalfFovX: cs,
              tanHalfFovY: Es
            },
            bs = Gs.corner[1],
            os = Nw(Ks, ss, ws, bs);
          Gs.hover = null, Gs.drag = os && {
            view: Ks,
            ground: os,
            corner: [Gs.corner[0], Gs.corner[2]],
            level: bs
          }
        }, this.dragTo = (ss, ws) => {
          const Gs = this.placing.drag,
            us = Gs && Nw(Gs.view, ss, ws, Gs.level);
          null !== Gs && null !== us && this.moveTo(Gs.corner[0] + Math.round(us[0] - Gs.ground[0]), Gs.corner[1] + Math.round(us[1] - Gs.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ss = this.view;
          ss.waiting || (ss.blocked ? this.bo({
            ...ss,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ss = this.placing,
            {
              id: ws,
              rotation: Gs,
              corner: us
            } = ss;
          this.api.sendMessageToServer(ns, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: ws,
            plotsCornerX: us[0],
            plotsCornerY: us[1],
            plotsCornerZ: us[2],
            plotsRotation: Gs
          }), ss.sent = {
            atMs: performance.now(),
            corner: [...us],
            rotation: Gs,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(ns, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new pw(ss), this.meshes = new vw.m(ss)
      }
      getView() {
        return this.view
      }
      vo() {
        const ss = this.placing;
        null !== ss && (null !== ss.sent && !ss.sent.timedOut && performance.now() - ss.sent.atMs > Cw.b ? (ss.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ss) || this.chunkWatch.changed() || this.view.settled !== iw(ss, this.view.blocked)) && this.update())
      }
      afterRender(ss) {
        ! function(ss, ws) {
          for (let Gs = 0; Gs < 3; Gs++) ws.eye[Gs] = ss.cameraPosition[Gs], ws.forward[Gs] = ss.cameraDirection[Gs];
          ws.tanHalfFovX = ss.tanHalfFovX, ws.tanHalfFovY = ss.tanHalfFovY
        }(ss, this.camera);
        const ws = this.placing;
        null !== ws && null !== ws.hover && this.moveCentreTo(this.camera, ws.hover[0], ws.hover[1])
      }
      Wo(ss) {
        const ws = this.placing;
        if (null === ws || null === ws.sent || "active" !== ss[0]) return;
        const {
          sent: Gs
        } = ws, [, us, ns, cs, Es, Ks, bs] = ss;
        ns && us === ws.id && bs === Gs.rotation && cs === Gs.corner[0] && Es === Gs.corner[1] && Ks === Gs.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ss) {
        let [ws, , Gs] = ss;
        const us = this.api.getTargetedBlock();
        if (null === us) return null;
        const [ns, , cs] = us.position;
        return [ns - Math.floor(ws / 2), cs - Math.floor(Gs / 2)]
      }
      playerLevel() {
        var ss;
        const [ws, Gs, us] = this.api.zC(this.localPlayerId);
        if (null !== (ss = this.api.getLocalPlayerMovement()) && void 0 !== ss && ss.onGround) return Math.ceil(Gs - .01);
        const [ns, cs, Es] = [Math.floor(ws), Math.floor(Gs), Math.floor(us)];
        for (let Ks = cs; Ks >= cs - 2; Ks--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(ns, Ks, Es))) return Ks + 1;
        return cs
      }
      followPlayerLevel(ss) {
        if (sG(ss)) return !1;
        const ws = this.playerLevel();
        return ws !== ss.corner[1] && (ss.corner[1] = ws, !0)
      }
      moveCentreTo(ss, ws, Gs) {
        const us = this.placing,
          ns = Nw(ss, ws, Gs, us.corner[1]);
        if (null !== ns) {
          const [ss, , ws] = ds(us.id, us.rotation).size;
          this.moveTo(Math.round(ns[0] - ss / 2), Math.round(ns[1] - ws / 2))
        }
      }
      moveTo(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const us = this.placing;
        if (sG(us)) return;
        const [ns, cs, Es] = us.corner;
        if (this.centreOnPlot(ns, Es) && !this.centreOnPlot(ss, ws, Gs))
          if (this.centreOnPlot(ss, Es, Gs)) ws = Es;
          else {
            if (!this.centreOnPlot(ns, ws, Gs)) return;
            ss = ns
          } ss === ns && ws === Es && Gs === us.rotation || (us.rotation = Gs, us.corner = [ss, cs, ws], us.moved = !0, us.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: us,
          corner: ns
        } = this.placing, [cs, , Es] = ds(us, Gs).size;
        return this.api.canModifyBlockAt(ss + Math.floor(cs / 2), ns[1], ws + Math.floor(Es / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.bo(null)
      }
      update() {
        const {
          id: ss,
          rotation: ws,
          corner: Gs,
          refusals: us
        } = this.placing, ns = new vw.j, cs = [];
        let Es = !1,
          Ks = 0;
        for (const {
            offset: Us,
            block: Ps
          }
          of ds(ss, ws).cells) {
          const [ss, ws, us] = [Gs[0] + Us[0], Gs[1] + Us[1], Gs[2] + Us[2]];
          cs.push(ss, ws, us);
          const bs = !this.api.canModifyBlockAt(ss, ws, us),
            os = this.api.getBlockId(ss, ws, us),
            Zs = !tw(os) && !Sw(this.api.blockNameToBlockId(Ps), os);
          Es ||= bs, Ks += Zs ? 1 : 0, bs || Zs ? ns.add(ss, ws, us, vw.f, vw.b) : ns.add(ss, ws, us, Ww(Ps), Aw, (0, Vw.e)(Ps))
        }
        this.chunkWatch.watch(cs), this.meshes.show(ns.toArray());
        const bs = this.view,
          os = sG(this.placing),
          Zs = iw(this.placing, Es);
        (null === bs || void 0 === bs ? void 0 : bs.id) === ss && bs.blocked === Es && bs.toClear === Ks && bs.waiting === os && bs.refusals === us && bs.settled === Zs || this.bo({
          id: ss,
          blocked: Es,
          toClear: Ks,
          waiting: os,
          refusals: us,
          settled: Zs
        })
      }
      bo(ss) {
        this.view = ss, Ds.j.bo(Xw, ss, !0)
      }
    }

    function iw(ss, ws) {
      let {
        moved: Gs,
        stillSinceMs: us
      } = ss;
      return !ws && performance.now() - us >= (Gs ? 1500 : 6e3)
    }

    function sG(ss) {
      let {
        sent: ws
      } = ss;
      return null !== ws && !ws.timedOut
    }
    var wG = Gs(6342);
    class GG {
      constructor(ss) {
        this.placement = ss, this.press = null
      }
      down(ss) {
        if (null !== this.press) return !1;
        const {
          id: ws,
          mouse: Gs,
          x: us,
          y: ns,
          atMs: cs
        } = ss;
        return this.press = {
          id: ws,
          mouse: Gs,
          x: us,
          y: ns,
          atMs: cs,
          moved: !1
        }, Gs || this.placement.beginDrag(ss.ndcX, ss.ndcY), !0
      }
      move(ss) {
        const ws = this.press;
        null !== ws && ws.id === ss.id && (ws.moved ||= Math.hypot(ss.x - ws.x, ss.y - ws.y) > 8), ss.mouse ? this.placement.hoverAt(ss.ndcX, ss.ndcY) : (null === ws || void 0 === ws ? void 0 : ws.id) === ss.id && this.placement.dragTo(ss.ndcX, ss.ndcY)
      }
      up(ss) {
        const ws = this.press;
        (null === ws || void 0 === ws ? void 0 : ws.id) === ss.id && (this.move(ss), this.end(), !ws.moved && (ws.mouse || ss.atMs - ws.atMs <= 250) && this.placement.tap())
      }
      cancel(ss) {
        var ws;
        (null === (ws = this.press) || void 0 === ws ? void 0 : ws.id) === ss && this.end()
      }
      leave(ss) {
        let {
          id: ws,
          mouse: Gs
        } = ss;
        Gs && this.placement.endHover(), this.cancel(ws)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const uG = "PlotsPlacementLayer";

    function nG(ss) {
      let {
        placement: ws
      } = ss;
      return null === (0, bs.k)(Xw, ws.getView()) ? null : (0, Ss.jsx)(cG, {
        placement: ws
      })
    }

    function cG(ss) {
      let {
        placement: ws
      } = ss;
      (0, wG.d)(!0, !0, uG);
      const Gs = (0, cs.useMemo)((() => new GG(ws)), [ws]);
      return (0, Ss.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ss => {
          "mouse" === ss.pointerType && 0 !== ss.button || !Gs.down(EG(ss)) || ss.currentTarget.setPointerCapture(ss.pointerId)
        },
        onPointerMove: ss => {
          Gs.move(EG(ss))
        },
        onPointerUp: ss => {
          Gs.up(EG(ss))
        },
        onPointerCancel: ss => {
          Gs.cancel(ss.pointerId)
        },
        onLostPointerCapture: ss => {
          Gs.cancel(ss.pointerId)
        },
        onPointerLeave: ss => {
          Gs.leave(EG(ss))
        },
        "aria-hidden": !0
      })
    }

    function EG(ss) {
      const {
        left: ws,
        top: Gs,
        width: us,
        height: ns
      } = ss.currentTarget.getBoundingClientRect();
      return {
        id: ss.pointerId,
        mouse: "mouse" === ss.pointerType,
        x: ss.clientX,
        y: ss.clientY,
        ndcX: (ss.clientX - ws) / us * 2 - 1,
        ndcY: 1 - (ss.clientY - Gs) / ns * 2,
        atMs: ss.timeStamp
      }
    }

    function JG() {
      return (0, Mw.p)().some((ss => ss !== Mw.e && ss !== uG))
    }
    const KG = 2500;

    function jG(ss) {
      let {
        hud: ws,
        guide: Gs,
        tracker: us,
        placement: ns,
        children: Es
      } = ss;
      const {
        t: Us
      } = (0, Zs.B)(), {
        isTouchScreen: Ps
      } = (0, Ks.t)(["isTouchScreen"]), xs = (0, bs.k)(nw, ws.getGuide()), qs = (0, bs.k)(uw, ws.getPlot()), ks = (0, bs.k)(is, us.get()), Qs = function(ss) {
        const {
          openInGameMenuName: ws,
          openEverythingMenuName: Gs,
          loadingOverlayVisible: us
        } = (0, Ks.t)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), ns = (0, lw.e)(), [Es, os] = (0, cs.useState)(JG);
        (0, cs.useEffect)((() => {
          const ss = () => {
            os(JG())
          };
          ss();
          const ws = (0, Mw.n)(ss),
            Gs = (0, Mw.l)(ss);
          return () => {
            ws(), Gs()
          }
        }), []);
        const Zs = (0, bs.k)(Xw, ss.getView()),
          Us = "clientGame" === ws;
        return {
          hudHidden: ns || us,
          journalOpen: Us,
          covered: Es || null !== Gs || null !== ws && !Us,
          placing: null === Zs ? null : Zs.settled ? "placeBuild" : "placeSpot"
        }
      }(ns), Ms = function(ss, ws, Gs) {
        return "none" === ss[0] || Gs.hudHidden || Gs.journalOpen || Gs.covered ? null : null !== Gs.placing ? Gs.placing : null !== ws ? "build" : "choose" === ss[1] ? "openJournal" : null
      }(xs, null === ks ? null : ks.id, Qs), ls = function() {
        const [ss, ws] = (0, cs.useState)(null), [Gs, us] = (0, cs.useState)(!1);
        return (0, bs.i)(Ew, (() => {
          ws(performance.now())
        })), (0, cs.useEffect)((() => {
          if (null === ss) return;
          const ws = window.setTimeout((() => {
              us(!0)
            }), KG),
            Gs = window.setTimeout((() => {
              us(!1)
            }), 7500);
          return () => {
            window.clearTimeout(ws), window.clearTimeout(Gs)
          }
        }), [ss]), Gs
      }() && !Qs.hudHidden && !Qs.covered && !Qs.journalOpen && null === Qs.placing, [Cs, ms] = (0, cs.useState)(!1);
      (0, cs.useEffect)((() => {
        Qs.journalOpen && ms(!0)
      }), [Qs.journalOpen]);
      const [gs, Ds] = (0, cs.useState)(null), [ys, Fs] = (0, cs.useState)(null), [zs, Os] = (0, cs.useState)(null), Is = (0, cs.useMemo)((() => ({
        hint: Ms,
        journalRef: Ds,
        placementCardRef: Fs,
        buildRef: Os
      })), [Ms]), es = "plot" === qs[0] && "own" === qs[5], Bs = Ps && !Cs && es ? {
        onSkip: Gs.skip
      } : null;
      return (0, Ss.jsxs)(rs.Provider, {
        value: Is,
        children: [Es, "openJournal" === Ms && null !== gs && (0, Ss.jsx)(Uw, {
          target: gs,
          placement: "left",
          spotlight: Bs,
          children: Ps ? Us("plotsGame:guideOpenJournal") : Us("plotsGame:guideOpenJournalKeys", {
            key: (0, os.k)(ts)
          })
        }), "placeSpot" === Ms && null !== ys && (0, Ss.jsxs)(Ss.Fragment, {
          children: [Ps && (0, Ss.jsx)(Qw, {}), (0, Ss.jsx)(Uw, {
            target: ys,
            placement: "top",
            children: Us(Ps ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Ms && null !== zs && null !== ys && (0, Ss.jsx)(Uw, {
          target: Ps ? zs : ys,
          placement: "top",
          children: Us(Ps ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Ms && null !== ks && (0, Ss.jsx)(qw, {
          progress: ks,
          guide: Gs
        }), ls && null !== gs && (0, Ss.jsx)(Uw, {
          target: gs,
          placement: "left",
          children: Us("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var bG = Gs(42474),
      oG = Gs(42482);
    class ZG {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.nextCell = Gs, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ss => {
          this.hand = ss
        }
      }
      afterRender(ss) {
        const ws = this.hand;
        if (null === ws) return;
        const Gs = this.nextCell.get();
        if (null === Gs) return void(0, bG.e)(ws, !0);
        const us = (0, oG.c)(ws, ss, this.api.getPositionView(this.localPlayerId), Gs, 1, 40);
        null !== us && (0, bG.c)(ws, Math.round(100 * us.x) / 100, Math.round(100 * us.y) / 100)
      }
    }
    var UG = Gs(1733),
      PG = Gs(6336),
      xG = Gs(1164);
    const qG = {
        farm_hut: Gs.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: Gs.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: Gs.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: Gs.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: Gs.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: Gs.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: Gs.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: Gs.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: Gs.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: Gs.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: Gs.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: Gs.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      kG = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      QG = ["market_stand", "rusticHome_tent", "farm_hut"].map((ss => ({
        id: ss,
        blocks: ds(ss, 0).cells.length
      }))).sort(((ss, ws) => ss.blocks - ws.blocks)).map(((ss, ws) => ({
        ...ss,
        effortKey: kG[ws]
      })));

    function MG(ss) {
      let {
        onBuild: ws
      } = ss;
      const {
        t: Gs
      } = (0, Zs.B)();
      return (0, Ss.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ss.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ss.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: Gs("plotsGame:guidePickTitle")
          }), (0, Ss.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ss.jsx)("img", {
              src: jw,
              alt: "",
              draggable: !1
            }), Gs("plotsGame:guidePickNote")]
          }), (0, Ss.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: QG.map((ss => {
              let {
                id: us,
                blocks: ns,
                effortKey: cs
              } = ss;
              return (0, Ss.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ss.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    ws(us)
                  },
                  children: (0, Ss.jsx)("img", {
                    src: qG[us],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ss.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ss.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ss.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: Gs(Os(us).displayName.translationKey)
                    }), (0, Ss.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: Gs(cs)
                    }), (0, Ss.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: Gs("plotsGame:journalBlocks", {
                        blocks: String(ns)
                      })
                    })]
                  }), (0, Ss.jsx)(UG.q, {
                    onClick: () => {
                      ws(us)
                    },
                    children: Gs("plotsGame:placementBuild")
                  })]
                })]
              }, us)
            }))
          })]
        })
      })
    }

    function lG(ss) {
      let {
        direction: ws,
        disabled: Gs,
        onTurn: us
      } = ss;
      const {
        t: ns
      } = (0, Zs.B)();
      return (0, Ss.jsx)("div", {
        className: Ps()("PlotsJournalArrow", ws),
        children: (0, Ss.jsx)(UG.h, {
          disabled: Gs,
          ariaLabel: ns("Forward" === ws ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            us(ws)
          },
          children: (0, Ss.jsx)(Qs.e, {
            name: "angle-up"
          })
        })
      })
    }
    var CG = Gs(5111);
    const mG = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function gG(ss) {
      let {
        page: ws,
        building: Gs,
        onBuild: us,
        onPutAway: ns
      } = ss;
      const {
        t: cs
      } = (0, Zs.B)(), {
        displayName: Es,
        tier: Ks
      } = Os(ws.id), bs = ds(ws.id, 0).cells.length, os = "locked" === ws.state, Us = Gs ? UG.h : UG.q;
      return (0, Ss.jsxs)("article", {
        className: Ps()("PlotsJournalPage", {
          Locked: os
        }),
        children: [(0, Ss.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: cs(Es.translationKey)
        }), (0, Ss.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [cs(mG[Ks]), " \xb7 ", cs("plotsGame:journalBlocks", {
            blocks: String(bs)
          })]
        }), (0, Ss.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [zs.map((ss => (0, Ss.jsx)("img", {
            className: Ps()({
              Shown: ss === ws.id
            }),
            src: qG[ss],
            alt: "",
            draggable: !1
          }, ss))), "completed" === ws.state && (0, Ss.jsx)("span", {
            className: "PlotsJournalStamp",
            children: cs("plotsGame:journalBuilt")
          }), os && (0, Ss.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ss.jsx)(Qs.e, {
              name: "lock"
            })
          })]
        }), null !== ws.note && (0, Ss.jsx)("p", {
          className: "PlotsJournalNote",
          children: cs(ws.note)
        }), (0, Ss.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === ws.state && (0, Ss.jsx)("p", {
            className: "PlotsJournalHint",
            children: cs("plotsGame:journalLocked", {
              name: cs(Os(ws.unlockedBy).displayName.translationKey)
            })
          }), ws.active && (0, Ss.jsxs)(Ss.Fragment, {
            children: [(0, Ss.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: cs("plotsGame:journalBuilding")
            }), (0, Ss.jsx)(UG.k, {
              onClick: ns,
              children: cs("plotsGame:journalPutAway")
            })]
          }), !os && !ws.active && (0, Ss.jsx)(Us, {
            onClick: () => {
              us(ws.id)
            },
            children: cs("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function rG(ss) {
      let {
        className: ws,
        page: Gs,
        hidden: us,
        building: ns,
        journal: Es
      } = ss;
      const Ks = (0, cs.useRef)(null);
      return (0, CG.c)(Ks, us), (0, Ss.jsxs)("div", {
        ref: Ks,
        className: Ps()("PlotsJournalSide", ws),
        children: [void 0 !== Gs && (0, Ss.jsx)(gG, {
          page: Gs,
          building: ns,
          onBuild: Es.build,
          onPutAway: Es.putAway
        }), void 0 === Gs && (0, Ss.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var DG = Gs(2269);

    function yG(ss) {
      return Math.cos((0, DG.l)(ss))
    }

    function FG(ss) {
      return (0, DG.E)(Math.acos(Fw.b.clamp(ss, -1, 1)))
    }

    function zG(ss, ws, Gs, us, ns) {
      const cs = Math.abs(ws - ss),
        Es = (0, DG.E)(ns / (Gs * Math.abs(Math.sin((0, DG.l)(ss))))),
        Ks = 450 * Math.min(1, cs / us),
        bs = Es > 0 ? 3 * cs / Es : 1 / 0;
      return Math.round(Math.max(120, Math.min(Ks, bs)))
    }
    class OG {
      constructor() {
        this.samples = []
      }
      add(ss, ws) {
        for (this.samples.push({
            x: ss,
            at: ws
          }); ws - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ss = this.samples[0],
          ws = this.samples[this.samples.length - 1];
        return ws.at > ss.at ? (ws.x - ss.x) / (ws.at - ss.at) : 0
      }
    }
    var IG = Gs(4507);

    function eG(ss) {
      return FG(new DOMMatrixReadOnly(getComputedStyle(ss).transform).m11)
    }

    function BG(ss, ws) {
      ss.style.transform = `rotateY(${-ws}deg)`, ss.classList.add("Turning")
    }

    function HG(ss, ws, Gs) {
      const [us, ns] = (0, cs.useState)(Gs), Es = (0, cs.useRef)(null), Ks = (0, cs.useRef)(null), bs = (0, cs.useRef)({
        Forward: null,
        Back: null
      }), os = ws ? 2 : 1, Zs = ws ? 180 : 90, Us = us - us % os, Ps = Us > 0, xs = Us + os < ss, qs = (0, cs.useCallback)((() => {
        const ss = Ks.current;
        return null === ss ? Us : (Ks.current = null, ss.animation.cancel(), (ws = bs.current[ss.direction]).style.transform = "", ws.classList.remove("Turning"), null === ss.next ? Us : (ns(ss.next), ss.next));
        var ws
      }), [Us]), ks = (0, cs.useCallback)(((ss, ws, Gs, us) => {
        const ns = bs.current[ss],
          cs = eG(ns),
          Es = ws === ("Forward" === ss) ? Zs : 0;
        BG(ns, Es);
        const Us = ns.animate([{
          transform: `rotateY(${-cs}deg)`
        }, {
          transform: `rotateY(${-Es}deg)`
        }], {
          duration: (0, IG.b)() ? 0 : zG(cs, Es, ns.offsetWidth, Zs, Es > cs ? -Gs : Gs),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Ks.current = {
          direction: ss,
          animation: Us,
          next: ws ? us + ("Forward" === ss ? os : -os) : null
        }, Us.onfinish = () => {
          var ss;
          (null === (ss = Ks.current) || void 0 === ss ? void 0 : ss.animation) === Us && qs()
        }
      }), [os, Zs, qs]), Qs = (0, cs.useCallback)((ws => {
        if (null !== Es.current) return;
        const Gs = qs();
        ("Forward" === ws ? Gs + os < ss : Gs > 0) && ks(ws, !0, 0, Gs)
      }), [qs, ks, os, ss]);
      (0, cs.useEffect)((() => () => {
        var ss;
        null === (ss = Ks.current) || void 0 === ss || ss.animation.cancel()
      }), []), (0, cs.useEffect)((() => {
        const ss = ss => {
          var ws;
          ss.pointerId !== (null === (ws = Es.current) || void 0 === ws ? void 0 : ws.pointerId) || Es.current.following || (Es.current = null)
        };
        return window.addEventListener("pointerup", ss), () => {
          window.removeEventListener("pointerup", ss)
        }
      }), []);
      const Ms = (ss, ws, Gs) => {
          const us = function(ss, ws, Gs, us) {
            return (ss < 0 ? Gs : us) ? Fw.b.clampAbs(ss, ws) : Math.sign(ss) * ws * (1 - 1 / (.55 * Math.abs(ss) / ws + 1))
          }(ss.base + Gs, os * ss.width, xs, Ps);
          return "Forward" === ws ? Math.min(us, 0) : Math.max(us, 0)
        },
        ls = (ss, ws) => {
          const Gs = Es.current;
          if (Es.current = null, null === Gs.direction) return;
          Gs.speed.add(ss, ws);
          const us = Gs.speed.get(),
            ns = Ms(Gs, Gs.direction, ss - Gs.x);
          ks(Gs.direction, null !== function(ss, ws, Gs, us, ns) {
            if (Math.abs(ws) >= .3 ? Math.sign(ws) !== Math.sign(ss) : Math.abs(ss) < .5 * Gs) return null;
            const cs = ss < 0 ? "Forward" : "Back";
            return ("Forward" === cs ? us : ns) ? cs : null
          }(ns, us, os * Gs.width, xs, Ps), us, Us)
        },
        Cs = {
          onPointerDown: ss => {
            var ws;
            if (!ss.isPrimary || 0 !== ss.button || null !== Ks.current && null !== ss.target.closest("button")) return;
            const Gs = new OG;
            Gs.add(ss.clientX, ss.timeStamp);
            const us = bs.current.Forward.offsetWidth,
              ns = Ks.current;
            Ks.current = null;
            let cs = 0;
            if (null !== ns) {
              const ws = bs.current[ns.direction],
                Gs = eG(ws);
              ns.animation.cancel(), BG(ws, Gs), cs = function(ss, ws, Gs, us) {
                return (ss < 0 ? Gs : us) ? ss : Math.sign(ss) * ws * (1 / (1 - Math.min(Math.abs(ss) / ws, .99)) - 1) / .55
              }(function(ss, ws, Gs, us) {
                return Gs * (yG(ws) - yG("Forward" === ss ? 0 : us))
              }(ns.direction, Gs, us, Zs), os * us, xs, Ps), ss.currentTarget.setPointerCapture(ss.pointerId)
            }
            Es.current = {
              pointerId: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              base: cs,
              width: us,
              following: null !== ns,
              direction: null !== (ws = null === ns || void 0 === ns ? void 0 : ns.direction) && void 0 !== ws ? ws : null,
              speed: Gs
            }
          },
          onPointerMove: ss => {
            const ws = Es.current;
            if (null === ws || ss.pointerId !== ws.pointerId) return;
            if (0 === ss.buttons) return void ls(ss.clientX, ss.timeStamp);
            const Gs = ss.clientX - ws.x;
            !ws.following && function(ss, ws) {
              return Math.abs(ss) > 8 && Math.abs(ss) > Math.abs(ws)
            }(Gs, ss.clientY - ws.y) && (ws.following = !0, ws.direction = Gs < 0 ? "Forward" : "Back", ss.currentTarget.setPointerCapture(ss.pointerId)), null !== ws.direction && (ws.speed.add(ss.clientX, ss.timeStamp), BG(bs.current[ws.direction], function(ss, ws, Gs, us) {
              const ns = Gs * yG("Forward" === ss ? 0 : us) + ws;
              return Fw.b.clamp(FG(ns / Gs), 0, us)
            }(ws.direction, Ms(ws, ws.direction, Gs), ws.width, Zs)))
          },
          onPointerUp: ss => {
            var ws;
            ss.pointerId === (null === (ws = Es.current) || void 0 === ws ? void 0 : ws.pointerId) && ls(ss.clientX, ss.timeStamp)
          },
          onPointerCancel: ss => {
            const ws = Es.current;
            ss.pointerId === (null === ws || void 0 === ws ? void 0 : ws.pointerId) && (Es.current = null, null !== ws.direction && ks(ws.direction, !1, 0, Us))
          }
        };
      return {
        first: Us,
        step: os,
        canGoBack: Ps,
        canGoForward: xs,
        turnPage: Qs,
        leaves: bs,
        pagesHandlers: Cs
      }
    }

    function TG(ss, ws) {
      return ss > ws && ss >= 600
    }

    function hG(ss) {
      let {
        journal: ws,
        hud: Gs,
        guide: us
      } = ss;
      const {
        t: ns
      } = (0, Zs.B)(), Ks = (0, bs.k)(Ts, ws.getPages()), os = (0, bs.k)(nw, Gs.getGuide()), Us = Ks.find((ss => ss.active)), xs = (qs = os, ks = void 0 === Us ? null : Us.id, "active" === qs[0] && null === ks);
      var qs, ks;
      const Qs = (0, xG.p)(TG),
        {
          first: Ms,
          step: ls,
          canGoBack: gs,
          canGoForward: rs,
          turnPage: Ds,
          leaves: ys,
          pagesHandlers: Fs
        } = HG(Ks.length, Qs, (() => function(ss) {
          const ws = ss.findIndex((ss => ss.active));
          return -1 !== ws ? ws : Math.max(0, ss.findIndex((ss => "open" === ss.state)))
        }(Ks)));
      (0, cs.useEffect)((() => {
        ws.onOpened()
      }), [ws]), (0, Cs.c)((ss => !xs && ("ArrowLeft" === ss.code || "ArrowRight" === ss.code) && !(0, ms.isTypingInInput)()), (ss => {
        ss.stopPropagation(), Ds("ArrowLeft" === ss.code ? "Back" : "Forward")
      }));
      const zs = void 0 !== Us,
        Os = (ss, Gs, us) => (0, Ss.jsx)(rG, {
          className: ss,
          page: Gs >= 0 && Gs < Ks.length ? Ks[Gs] : void 0,
          hidden: us,
          building: zs,
          journal: ws
        });
      return (0, Ss.jsx)(PG.b, {
        close: Es.s,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Ss.jsxs)("section", {
          className: Ps()("PlotsJournal", {
            Spread: Qs
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": ns("plotsGame:journalTitle"),
          children: [(0, Ss.jsx)(UG.n, {
            className: "PlotsJournalClose",
            onClick: Es.s
          }), "active" === os[0] && (0, Ss.jsx)(Zw, {
            className: "PlotsJournalGuideSkip",
            onSkip: us.skip
          }), xs && (0, Ss.jsx)(MG, {
            onBuild: ws.build
          }), !xs && (0, Ss.jsx)(lG, {
            direction: "Back",
            disabled: !gs,
            onTurn: Ds
          }), (0, Ss.jsx)("div", {
            hidden: xs,
            className: "PlotsJournalBookPages",
            ...Fs,
            children: (0, Ss.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Qs && Os("Left", Ms - 2, !0), Os("Right", Ms + 2 * ls - 1, !0), (0, Ss.jsxs)("div", {
                ref: ss => {
                  ys.current.Back = ss
                },
                className: "PlotsJournalLeaf Back",
                children: [Os("Recto", Ms - 1, !0), Qs && Os("Verso", Ms, !1)]
              }), (0, Ss.jsxs)("div", {
                ref: ss => {
                  ys.current.Forward = ss
                },
                className: "PlotsJournalLeaf Forward",
                children: [Os("Recto", Ms + ls - 1, !1), Qs && Os("Verso", Ms + ls, !0)]
              })]
            })
          }), !xs && (0, Ss.jsx)(lG, {
            direction: "Forward",
            disabled: !rs,
            onTurn: Ds
          })]
        })
      })
    }

    function SG(ss, ws, Gs, us, ns) {
      const cs = Math.hypot(...ws.dir);
      if (!Number.isFinite(cs) || 0 === cs) return -1;
      const {
        from: Es,
        reach: Ks,
        solid: bs
      } = ws, os = [ws.dir[0] / cs, ws.dir[1] / cs, ws.dir[2] / cs], Zs = null === bs ? Ks : Math.min(Ks, function(ss, ws, Gs) {
        const us = tG(ss, ws, Gs);
        if (us !== 1 / 0) return us;
        return (Gs[0] + .5 - ss[0]) * ws[0] + (Gs[1] + .5 - ss[1]) * ws[1] + (Gs[2] + .5 - ss[2]) * ws[2]
      }(Es, os, bs) + .75);
      let Us = -1,
        Ps = 1 / 0,
        xs = 1 / 0;
      for (let qs = 0; qs < ss.length; qs += 4) {
        const ws = [ss[qs], ss[qs + 1], ss[qs + 2]],
          cs = ns(qs) ? Ks : Zs;
        let bs = -1,
          ks = tG(Es, os, ws);
        if (ks > cs) {
          const ss = [ws[0] + .5 - Es[0], ws[1] + .5 - Es[1], ws[2] + .5 - Es[2]];
          if (ks = ss[0] * os[0] + ss[1] * os[1] + ss[2] * os[2], ks <= 0 || ks > cs) continue;
          if (bs = Math.hypot(ss[0] - ks * os[0], ss[1] - ks * os[1], ss[2] - ks * os[2]), bs > .7 || !us(qs)) continue
        }(bs < Ps || bs === Ps && ks < xs) && Gs(qs) && (Us = qs, Ps = bs, xs = ks)
      }
      return Us
    }

    function tG(ss, ws, Gs) {
      let us = 0,
        ns = 1 / 0;
      for (let cs = 0; cs < 3; cs++) {
        const Es = Gs[cs] - ss[cs];
        if (0 === ws[cs]) {
          if (Es > 0 || Es + 1 < 0) return 1 / 0;
          continue
        }
        const Ks = Es / ws[cs],
          bs = (Es + 1) / ws[cs];
        us = Math.max(us, Math.min(Ks, bs)), ns = Math.min(ns, Math.max(Ks, bs))
      }
      return us <= ns ? us : 1 / 0
    }
    var RG = Gs(40896),
      WG = Gs(42035),
      VG = Gs(42505);
    const LG = [1, 1, 1];
    class pG {
      constructor(ss) {
        this.api = ss, this.meshes = null, this.shown = null
      }
      show(ss) {
        if (!(0, RG.g)(ss, this.shown))
          if (this.shown = null === ss ? null : [ss[0], ss[1], ss[2]], null !== this.meshes)
            for (const ws of this.meshes) this.api.setGameMesh(ws, null === ss ? {
              visible: !1
            } : {
              anchor: ss,
              visible: !0
            });
          else if (null !== ss) {
          const ws = [WG.d, WG.d, WG.d, 0, 0, 0];
          this.meshes = [this.build([ws], WG.e, ss), this.build((0, WG.c)(), WG.i, ss)]
        }
      }
      dispose() {
        for (const ws of null !== (ss = this.meshes) && void 0 !== ss ? ss : []) {
          var ss;
          this.api.disposeGameMesh(ws)
        }
        this.meshes = null, this.shown = null
      }
      build(ss, ws, Gs) {
        return (0, VG.o)(this.api, ss, {
          rgb: LG,
          alpha: ws,
          onTop: !0
        }, Gs)
      }
    }

    function vG(ss, ws) {
      const Gs = Lw.i.Ik / 2;
      return ss[0] < ws[0] + Gs && ss[0] + 1 > ws[0] - Gs && ss[1] < ws[1] + Lw.i.ek && ss[1] + 1 > ws[1] && ss[2] < ws[2] + Gs && ss[2] + 1 > ws[2] - Gs
    }

    function YG(ss, ws) {
      return ss.getClientOption(ws, "blockReach") + 1
    }
    class aG {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.foreseen = Gs, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ss) {
        this.cells = ss
      }
      playerMoved() {
        return fG(this.api.getPositionView(this.localPlayerId)).some(((ss, ws) => ss !== this.playerCells[ws]))
      }
      IU(ss) {
        const ws = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...fG(ws)), this.next = this.pickFrom(null === ss ? [ws[0], ws[1] + 1, ws[2]] : (0, RG.e)(ss), (() => !1)), this.next
      }
      pickFrom(ss, ws) {
        const Gs = this.api.getPositionView(this.localPlayerId),
          us = [Gs[0], Gs[1] + Lw.i.ek * Lw.i.playerEyeToHeightRatio, Gs[2]],
          ns = YG(this.api, this.localPlayerId),
          {
            cells: cs
          } = this,
          Es = ss => [cs[ss], cs[ss + 1], cs[ss + 2]],
          Ks = function(ss, ws, Gs, us, ns, cs) {
            let Es = -1,
              Ks = -1,
              bs = 1 / 0;
            for (let os = 0; os < ss.length; os += ws) {
              const ws = (cs(os) ? 2 : 0) + (us(os) ? 1 : 0);
              if (ws < Ks || ns(os)) continue;
              const Zs = (ss[os] + .5 - Gs[0]) ** 2 + (ss[os + 1] + .5 - Gs[1]) ** 2 + (ss[os + 2] + .5 - Gs[2]) ** 2;
              (ws > Ks || Zs < bs) && (Es = os, Ks = ws, bs = Zs)
            }
            return Es
          }(cs, 4, ss, (ss => 1 === cs[ss + 3]), (ss => {
            const us = Es(ss);
            return vG(us, Gs) || this.foreseen.has(us.join()) || ws(us)
          }), (ss => function(ss, ws, Gs) {
            return (ws[0] + .5 - ss[0]) ** 2 + (ws[1] + .5 - ss[1]) ** 2 + (ws[2] + .5 - ss[2]) ** 2 <= Gs ** 2
          }(us, Es(ss), ns)));
        return -1 === Ks ? null : Es(Ks)
      }
    }

    function fG(ss) {
      let [ws, Gs, us] = ss;
      const ns = Lw.i.Ik / 2;
      return [Math.floor(ws), Math.floor(Gs), Math.floor(us), Math.floor(ws - ns), Math.floor(ws + ns), Math.floor(Gs + Lw.i.ek), Math.floor(us - ns), Math.floor(us + ns)]
    }
    class NG {
      constructor(ss, ws, Gs) {
        this.api = ss, this.localPlayerId = ws, this.pickNext = Gs, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ss) {
        const [ws, , Gs] = ss.cameraDirection, us = Math.hypot(ws, Gs);
        us > .001 && (this.heading = [ws / us, Gs / us])
      }
      tapped(ss, ws, Gs) {
        const us = YG(this.api, this.localPlayerId),
          {
            origin: ns,
            direction: cs
          } = this.api.getActionRay(),
          Es = [...ns],
          Ks = [
            [Es, [Es[0] + cs[0] * us, Es[1] + cs[1] * us, Es[2] + cs[2] * us]]
          ];
        null !== ss && Ks.push([Es, (0, RG.e)(ss)]), this.tap = {
          lines: Ks,
          next: ws,
          ms: Gs
        }
      }
      filled(ss, ws) {
        this.tap = null, this.turnFrom(ss, ws), this.retry(ws)
      }
      arrived(ss, ws) {
        const {
          tap: Gs
        } = this;
        if (null === Gs || ws - Gs.ms > 1500) return null;
        const us = (0, RG.e)(ss);
        return (0, RG.g)(Gs.next, ss) || Gs.lines.some((ss => {
          let [ws, Gs] = ss;
          return function(ss, ws, Gs) {
            const us = [Gs[0] - ws[0], Gs[1] - ws[1], Gs[2] - ws[2]],
              ns = [ss[0] - ws[0], ss[1] - ws[1], ss[2] - ws[2]],
              cs = us[0] ** 2 + us[1] ** 2 + us[2] ** 2,
              Es = 0 === cs ? 0 : Math.min(1, Math.max(0, (ns[0] * us[0] + ns[1] * us[1] + ns[2] * us[2]) / cs));
            return Math.hypot(ns[0] - us[0] * Es, ns[1] - us[1] * Es, ns[2] - us[2] * Es)
          }(us, ws, Gs) <= .9
        })) ? (this.tap = null, this.turnFrom(ss, ws), Gs.ms) : null
      }
      turnFrom(ss, ws) {
        this.pending = {
          from: ss,
          ms: ws,
          turnMs: Math.max(50, Math.min(250, ws - this.lastFillMs))
        }, this.lastFillMs = ws
      }
      retry(ss) {
        const {
          pending: ws
        } = this;
        if (null === ws) return;
        if (ss - ws.ms > 1500) return void(this.pending = null);
        const Gs = this.pickNext((0, RG.e)(ws.from), (ss => (0, RG.g)(ss, ws.from)));
        if (null === Gs) return;
        this.pending = null;
        const {
          turning: us
        } = this;
        if (null !== us && ss < us.endMs && (0, RG.g)(us.to, Gs)) return;
        const ns = this.api.getActionRay().origin,
          cs = [Gs[0] + .5 - ns[0], Gs[1] + .5 - ns[1], Gs[2] + .5 - ns[2]],
          Es = Math.hypot(cs[0], cs[2]);
        if (Es < .3) {
          const ss = Math.max(Es, .001);
          cs[0] = this.heading[0] * ss, cs[2] = this.heading[1] * ss
        }
        this.api.turnCamera(cs, ws.turnMs), this.turning = {
          to: Gs,
          endMs: ss + ws.turnMs
        }
      }
    }
    class XG {
      constructor(ss, ws, Gs, us) {
        this.api = ss, this.localPlayerId = ws, this.juice = Gs, this.tracker = us, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new pw(ss), this.meshes = new vw.m(ss), this.outline = new pG(ss), this.nextCell = new aG(ss, ws, this.foreseen), this.turn = new NG(ss, ws, ((ss, ws) => this.nextCell.pickFrom(ss, ws)))
      }
      Wo(ss) {
        const ws = "active" === ss[0] ? `${ss[1]}|${ss[3]}|${ss[4]}|${ss[5]}|${ss[6]}` : "";
        if ("active" !== ss[0]) "built" === ss[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , Gs, us, ns, cs] = ss;
          ws !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = Gs) : Gs === this.layerY ? this.burstUnlisted(us) : Gs > this.layerY && this.finishLayer(Gs), this.layerY = Gs, this.layerCells.has(Gs) || this.layerCells.set(Gs, us.filter(AG)), this.ghostCells = us, this.palette = ns, this.occupiedCells = cs
        }
        ws !== this.blueprint && (this.tracker.show("active" === ss[0] && ss[2] ? {
          id: ss[1],
          y: ss[4]
        } : null), this.blueprint = ws, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ss => this.api.blockNameToBlockId(ss))), this.chunkWatch.watch([...this.ghostCells.filter(AG), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ss) {
        this.burstUnlisted([]), ss > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ss)
      }
      vo() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ss = performance.now();
        let ws = !1;
        for (const [us, ns] of this.foreseen) {
          var Gs;
          if (ss - ns > 1e3) this.foreseen.delete(us), ws = !0, (null === (Gs = this.lastFilled) || void 0 === Gs ? void 0 : Gs.join()) === us && (this.lastFilled = this.lastSeenFilled)
        }(ws || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ss) {
        const ws = new Set;
        for (let ns = 0; ns < ss.length; ns += 4) ws.add(`${ss[ns]},${ss[ns+1]},${ss[ns+2]}`);
        const Gs = [],
          {
            ghostCells: us
          } = this;
        for (let ns = 0; ns < us.length; ns += 4) {
          const ss = `${us[ns]},${us[ns+1]},${us[ns+2]}`;
          !ws.has(ss) && this.open.delete(ss) && Gs.push(this.filledCell(ns))
        }
        this.burst(Gs)
      }
      refresh() {
        const {
          ghostCells: ss,
          palette: ws,
          occupiedCells: Gs
        } = this, us = new vw.j, ns = new Set, cs = [], Es = [];
        let Ks = 0;
        for (let bs = 0; bs < ss.length; bs += 4) {
          const [Gs, os, Zs, Us] = [ss[bs], ss[bs + 1], ss[bs + 2], ss[bs + 3]], Ps = this.api.getBlockId(Gs, os, Zs), xs = `${Gs},${os},${Zs}`, qs = Sw(this.blockIds[Us], Ps);
          !qs && tw(Ps) ? us.add(Gs, os, Zs, Ww(ws[Us]), vw.g, (0, Vw.e)(ws[Us])) : qs ? this.open.has(xs) && cs.push(this.filledCell(bs)) : us.add(Gs, os, Zs, vw.f, vw.b), qs || Ks++, !qs && this.api.isBlockInLoadedChunk(Gs, os, Zs) && (ns.add(xs), Es.push(Gs, os, Zs, tw(Ps) ? 0 : 1))
        }
        this.open = ns, this.nextCell.setCells(Es), this.tracker.update(this.layerY, this.topLayerY, Ks);
        for (let bs = 0; bs < Gs.length; bs += 3) {
          const [ss, ws, ns] = [Gs[bs], Gs[bs + 1], Gs[bs + 2]];
          tw(this.api.getBlockId(ss, ws, ns)) || us.add(ss, ws, ns, vw.f, vw.b)
        }
        this.meshes.show(us.toArray()), this.burst(cs), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ss) {
        const ws = performance.now(),
          Gs = [];
        for (const [ns, cs, Es] of ss) {
          const ss = [ns, cs, Es];
          this.lastSeenFilled = ss, this.foreseen.delete(ss.join()) || Gs.push(ss)
        }
        const us = this.isHolding(ws);
        for (const ns of Gs) {
          if (this.lastFilled = ns, us && this.pressFilled) {
            this.turn.filled(ns, ws);
            continue
          }
          const ss = this.turn.arrived(ns, ws);
          if (null !== ss) {
            this.pressFilled = us;
            for (const [ws, Gs] of this.foreseen) Gs <= ss && this.foreseen.delete(ws)
          }
        }
        this.juice.filled(ss)
      }
      showNext() {
        var ss;
        this.outline.show(null !== (ss = this.aimed) && void 0 !== ss ? ss : this.nextCell.IU(this.lastFilled))
      }
      afterRender(ss) {
        var ws;
        this.turn.look(ss);
        const Gs = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === Gs ? null : Gs.position), this.outline.show(null !== (ws = this.aimed) && void 0 !== ws ? ws : this.nextCell.get())
      }
      isHolding(ss) {
        return null !== this.altMs && ss - this.altMs <= 500
      }
      attemptAltAction(ss) {
        const ws = performance.now();
        if (this.isHolding(ws) || (this.pressFilled = !1), this.altMs = ws, this.pressFilled) return "preventPlacement";
        const Gs = this.findAimed(ss);
        if (null !== Gs) return this.foreseen.set(Gs.join(), ws), this.lastFilled = Gs, this.aimed = null, this.showNext(), this.turn.filled(Gs, ws), this.pressFilled = !0, "preventPlacement";
        {
          const Gs = this.nextCell.get();
          null !== Gs && this.turn.tapped(ss, Gs, ws)
        }
      }
      holdPressOnEntity() {
        const ss = performance.now();
        this.pressFilled && this.isHolding(ss) && (this.altMs = ss)
      }
      findAimed(ss) {
        return function(ss, ws, Gs, us, ns, cs, Es) {
          const Ks = ss.Lcs(ws),
            bs = null === Ks || null === ss.blockNameToBlockId(Ks.name, !0) ? null : Ks.name,
            os = ss.getPositionView(ws),
            {
              origin: Zs,
              direction: Us
            } = ss.getActionRay(),
            Ps = SG(us, {
              from: Zs,
              dir: Us,
              reach: YG(ss, ws),
              solid: Gs
            }, (ws => {
              const Gs = [us[ws], us[ws + 1], us[ws + 2]];
              return !Sw(ns[us[ws + 3]], ss.getBlockId(...Gs)) && !Es.has(Gs.join()) && ss.isBlockInLoadedChunk(...Gs) && !vG(Gs, os)
            }), (ss => null === bs || bs === Rw(ns[us[ss + 3]])), (ss => null !== cs && us[ss] === cs[0] && us[ss + 1] === cs[1] && us[ss + 2] === cs[2]));
          return -1 === Ps ? null : [us[Ps], us[Ps + 1], us[Ps + 2]]
        }(this.api, this.localPlayerId, ss, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ss) {
        const {
          ghostCells: ws
        } = this, [Gs, us, ns] = Ww(this.palette[ws[ss + 3]]);
        return [ws[ss], ws[ss + 1], ws[ss + 2], Gs, us, ns]
      }
    }

    function AG(ss, ws) {
      return ws % 4 !== 3
    }
    class dG {
      constructor(ss) {
        this.api = ss, this.sent = !1
      }
      vo() {
        this.sent || Ks.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var iG = Gs(3603),
      su = Gs(42532);

    function wu(ss, ws, Gs) {
      const us = [255 * ss, 255 * ws, 255 * Gs],
        [ns, cs, Es] = us.map((ss => ss + .4 * (255 - ss)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / su.e,
        maxLifeTime: .55 / su.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * su.e * su.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...us, 1],
          maxColor: [ns, cs, Es, 1]
        }, {
          timeFraction: 1,
          minColor: [...us, 0],
          maxColor: [ns, cs, Es, 0]
        }],
        blendMode: iG.e.Standard
      }
    }
    const Gu = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / su.e,
      maxLifeTime: .9 / su.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * su.e * su.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: iG.e.OneOne
    };
    class uu {
      constructor(ss, ws) {
        this.api = ss, this.localPlayerId = ws, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ss) {
        if (this.api.particlesEnabled())
          for (const [ws, Gs, us, ns, cs, Es] of ss.slice(0, 3)) {
            const ss = `${ns},${cs},${Es}`;
            let Ks = this.chips.get(ss);
            void 0 === Ks && (Ks = this.api.createParticles(wu(ns, cs, Es), {
              pos: [ws + .5, Gs + .5, us + .5]
            }), this.chips.set(ss, Ks));
            for (let ws = 0; ws < 8; ws++) this.setPoint(ws, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Ks.emitPoints([ws + .5, Gs + .5, us + .5], this.points, 8)
          }
      }
      layerDone(ss) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const ws = ss.length / 3;
        if (0 === ws || !this.api.particlesEnabled()) return;
        const Gs = Math.min(ws, 48),
          [us, ns, cs] = [ss[0] + .5, ss[1] + 1, ss[2] + .5];
        let Es = 0;
        for (let Ks = 0; Ks < Gs; Ks++) {
          const bs = 3 * Math.floor(Ks * ws / Gs);
          for (let ws = 0; ws < 2; ws++) this.setPoint(Es++, ss[bs] + Math.random() - us, ss[bs + 1] + 1 - ns, ss[bs + 2] + Math.random() - cs, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Gu, {
          pos: [us, ns, cs]
        }), this.sparkles.emitPoints([us, ns, cs], this.points, Es)
      }
      dispose() {
        var ss;
        for (const ws of this.chips.values()) ws.stop();
        this.chips.clear(), null === (ss = this.sparkles) || void 0 === ss || ss.stop(), this.sparkles = null
      }
      setPoint(ss, ws, Gs, us, ns) {
        const cs = 4 * ss;
        this.points[cs] = ws, this.points[cs + 1] = Gs, this.points[cs + 2] = us, this.points[cs + 3] = ns
      }
    }
    const nu = "SpecialAction1",
      cu = "KeyY",
      Eu = "KeyX";

    function Ju(ss) {
      let {
        placement: ws
      } = ss;
      const Gs = (0, bs.k)(Xw, ws.getView()),
        {
          t: us
        } = (0, Zs.B)(),
        {
          isTouchScreen: ns
        } = (0, Ks.t)(["isTouchScreen"]),
        Es = (0, cs.useContext)(rs),
        Us = null !== Gs,
        qs = Us && !Gs.blocked && !Gs.waiting;
      if ((0, Cs.c)((ss => Us && !ss.repeat && !(0, ms.isTypingInInput)() && !(0, xs.j)() && !ns), (ss => {
          const Gs = function(ss, ws, Gs) {
            if (ss === Eu) return ws.stop;
            if (ss === cu) return Gs ? ws.build : ju;
            return os.q[nu].includes(ss) ? ws.rotate : null
          }(ss.code, ws, qs);
          null !== Gs && (ss.stopPropagation(), Gs())
        })), !Us) return null;
      let Qs = ns ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return Gs.blocked ? Qs = "plotsGame:placementOffPlot" : Gs.toClear > 0 ? Qs = "plotsGame:placementClear" : "placeSpot" !== Es.hint && "placeBuild" !== Es.hint || (Qs = null), (0, Ss.jsx)(ks.h, {
        placement: "bottom",
        children: (0, Ss.jsxs)("div", {
          ref: Es.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ss.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: us(Os(Gs.id).displayName.translationKey)
          }), null !== Qs && (0, Ss.jsx)("div", {
            className: Ps()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: Gs.refusals > 0
            }),
            children: us(Qs)
          }, Gs.refusals), (0, Ss.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ss.jsxs)(UG.h, {
              onClick: ws.rotate,
              children: [(0, Ss.jsx)(Ku, {
                noaAction: nu
              }), us("plotsGame:placementRotate")]
            }), (0, Ss.jsxs)(UG.X, {
              onClick: ws.stop,
              children: [(0, Ss.jsx)(Ku, {
                keyCode: Eu
              }), us("general:cancel")]
            }), (0, Ss.jsx)("span", {
              ref: Es.buildRef,
              className: Ps()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Es.hint && qs && ns
              }),
              children: (0, Ss.jsxs)(UG.q, {
                disabled: !qs,
                onClick: ws.build,
                children: [(0, Ss.jsx)(Ku, {
                  keyCode: cu
                }), us("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Ku(ss) {
      return (0, Ss.jsx)(ls.c, {
        className: "PlotsPlacementKey",
        ...ss
      })
    }

    function ju() {}
    var bu = Gs(3841),
      ou = Gs(37527),
      Zu = Gs(2365),
      Uu = Gs(1449);
    const Pu = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function xu(ss) {
      let {
        hud: ws
      } = ss;
      const Gs = (0, bs.k)(uw, ws.getPlot()),
        [us, ns] = (0, cs.useState)(null),
        Es = (0, ou.p)(us);
      if ("none" === Gs[0]) return null;
      const [, Ks, os, Zs, Us, xs] = Gs;
      return (0, Ss.jsx)("div", {
        className: Ps()("PlotsPlotBannerContainer", {
          Below: Es
        }),
        children: (0, Ss.jsx)(qu, {
          plotX: Ks,
          plotZ: os,
          ownerName: Zs,
          ownerId: Us,
          relation: xs,
          plaqueRef: ns
        }, `${Ks},${os}`)
      })
    }

    function qu(ss) {
      var ws, Gs;
      let {
        plotX: us,
        plotZ: ns,
        ownerName: cs,
        ownerId: Es,
        relation: Ks,
        plaqueRef: bs
      } = ss;
      const {
        t: os
      } = (0, Zs.B)(), Us = (0, Zu.f)("hiddenPlayerNames"), xs = (0, Zu.f)("players"), qs = null === Es ? null : null !== (ws = null === (Gs = xs.byId[Es]) || void 0 === Gs ? void 0 : Gs.cosmetics) && void 0 !== ws ? ws : null, ks = os("plotsGame:plotBannerCoords", {
        x: us,
        z: ns
      }), Ms = "own" === Ks || null !== cs;
      return (0, Ss.jsxs)("div", {
        ref: bs,
        className: Ps()("PlotsPlotBanner", {
          Own: "own" === Ks,
          Shared: "shared" === Ks
        }),
        role: "status",
        children: [(0, Ss.jsxs)("span", {
          className: Ps()("PlotsPlotBannerSeal", {
            Face: null !== qs
          }),
          children: [null !== qs && (0, Ss.jsx)(bu.e, {
            cosmetics: qs
          }), null === qs && (0, Ss.jsx)(Qs.e, {
            name: Pu[Ks]
          })]
        }), (0, Ss.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ss.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Ks && os("plotsGame:plotBannerYours"), "own" !== Ks && null !== cs && os("plotsGame:plotBannerOwner", {
              name: (0, Uu.g)(cs, Us)
            }), !Ms && ks]
          }), Ms && (0, Ss.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [ks, "shared" === Ks && (0, Ss.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: os("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const ku = function(ss, ws, Gs, us) {
      let {
        localPlayerId: ns
      } = us;
      const Ks = new Jw;
      let bs = null,
        os = null,
        Zs = null,
        Us = null,
        Ps = null,
        xs = null;
      const qs = [];
      return {
        onCreate: ss => {
          bs = new uu(ss, ns);
          const ws = new Gw;
          os = new XG(ss, ns, bs, ws), Zs = new dw(ss, ns), Us = new hs(ss, Zs), Ps = new ZG(ss, ns, os.nextCell), xs = new dG(ss), qs.push((0, Es.Z)((0, cs.createElement)(jG, {
            hud: Ks,
            guide: Ps,
            tracker: ws,
            placement: Zs
          }, (0, cs.createElement)(xu, {
            hud: Ks
          }), (0, cs.createElement)(Rs, {
            journal: Us
          }), (0, cs.createElement)(nG, {
            placement: Zs
          }), (0, cs.createElement)(Ju, {
            placement: Zs
          })), {
            content: (0, cs.createElement)(hG, {
              journal: Us,
              hud: Ks,
              guide: Ps
            })
          }))
        },
        vo: () => {
          xs.vo(), os.vo(), Zs.vo(), Us.vo()
        },
        onPlayerAttemptAltAction: (ss, ws, Gs, us, ns, cs) => {
          if (null !== cs) return void os.holdPressOnEntity();
          const Es = void 0 === ws ? null : [ws, Gs, us];
          return os.attemptAltAction(Es)
        },
        onPlayerClickUp: () => {
          os.endPress()
        },
        onAfterRender: (ss, ws) => {
          Zs.afterRender(ws), os.afterRender(ws), Ps.afterRender(ws)
        },
        onClose: () => {
          for (const ss of qs) ss();
          bs.dispose(), os.dispose(), Zs.dispose(), bs = null, os = null, Zs = null, Us = null, Ps = null, xs = null
        },
        onReceivedMessageFromServer: (ss, ws) => {
          if ("plotsPlot" === ss) Ks.receivePlot(ws);
          else if ("plotsBlueprint" === ss) {
            const ss = ws;
            os.Wo(ss), Zs.Wo(ss)
          } else "plotsJournal" === ss ? Us.Wo(ws) : "plotsJournalOpen" === ss ? Us.openFromServer(ws) : "plotsPreviewEnd" === ss ? Zs.endFromServer() : "plotsGuide" === ss ? Ks.receiveGuide(ws) : "plotsGuideDone" === ss && Ks.receiveGuideDone()
        }
      }
    }
  },
  42482: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Ks
    });
    var us = Gs(42474);
    const ns = 5,
      cs = [0, 0, 0],
      Es = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Ks(ss, ws, Gs, Ks, bs, os) {
      let [Zs, Us, Ps] = Ks;
      const xs = (Zs + .5 - Gs[0]) ** 2 + (Us - Gs[1]) ** 2 + (Ps + .5 - Gs[2]) ** 2;
      let qs = null;
      xs <= os ** 2 && (cs[0] = Zs + .5, cs[1] = Us + bs, cs[2] = Ps + .5, qs = ws.projectWorldPosToViewport(cs));
      const ks = null !== qs && qs.x > -ns && qs.x < 100 + ns && qs.y > -ns && qs.y < 100 + ns;
      return (0, us.e)(ss, !ks), ks ? (Es.x = qs.x, Es.y = qs.y, Es.distSq = xs, Es) : null
    }
  },
  42532: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us,
      i: () => cs
    });
    const us = 1 / .6,
      ns = {
        kind: "smokePuff"
      };
    class cs {
      constructor(ss, ws, Gs) {
        this.style = ss, this.capacity = ws, this.half = Gs, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ss, ws, Gs) {
        var us;
        let ns = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Gs === this.lastFrame) return !1;
        if (this.lastFrame = Gs, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const cs = null !== (us = this.particles) && void 0 !== us ? us : this.make(ss, ws, Gs);
        return cs && (cs.moveTo(ws, this.half), cs.emit(ns)), !0
      }
      make(ss, ws, Gs) {
        if (Gs - this.failedFrame < this.retryFrames && Gs >= this.failedFrame) return null;
        const cs = ss.createParticles(function(ss, ws) {
          var Gs;
          const [
            [cs, Es, Ks],
            [bs, os, Zs]
          ] = ss.colours, [Us, Ps] = "number" === typeof ss.alpha ? [ss.alpha, ss.alpha] : ss.alpha;
          return {
            texture: null !== (Gs = ss.texture) && void 0 !== Gs ? Gs : ss.soft ? ns : "square_particle",
            capacity: ws,
            minLifeTime: ss.life[0] / us,
            maxLifeTime: ss.life[1] / us,
            minEmitPower: ss.power[0] * us,
            maxEmitPower: ss.power[1] * us,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * us * us, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [cs, Es, Ks, Us],
              maxColor: [bs, os, Zs, Ps]
            }, {
              timeFraction: 1,
              minColor: [cs, Es, Ks, 0],
              maxColor: [bs, os, Zs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ws,
          half: this.half
        });
        return cs.isLive() ? (this.retryFrames = 0, this.particles = cs, cs) : (cs.dispose(), this.failedFrame = Gs, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43721: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      g: () => Ks,
      k: () => bs
    });
    const us = new Map,
      ns = [];

    function cs() {
      for (const ss of ns) ss()
    }

    function Es(ss) {
      var ws;
      return us.set(ss, (null !== (ws = us.get(ss)) && void 0 !== ws ? ws : 0) + 1), cs(), () => {
        const ws = us.get(ss) - 1;
        0 === ws ? us.delete(ss) : us.set(ss, ws), cs()
      }
    }

    function Ks() {
      return [...us.keys()]
    }

    function bs(ss) {
      ns.push(ss)
    }
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  40890: (ss, ws, Gs) => {
    Gs.d(ws, {
      D: () => Rs,
      F: () => hs,
      I: () => Ws,
      b: () => bs,
      f: () => Is,
      j: () => Ks,
      m: () => Ts,
      n: () => zs,
      q: () => rs,
      r: () => Hs,
      t: () => Bs,
      v: () => Fs,
      w: () => Ss,
      z: () => ts
    });
    var us = Gs(41);
    const ns = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      cs = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Es = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ks = cs.filter((ss => "docsButton" !== ss)),
      bs = Es.filter((ss => "aiHelperButton" !== ss)),
      os = "codeEditorTutorials",
      Zs = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Us = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ps = null,
      xs = null;
    const qs = new Set,
      ks = new Set;
    let Qs = null;
    const Ms = new Set,
      ls = new Set;

    function Cs() {
      ls.forEach((ss => {
        ss()
      }))
    }

    function ms() {
      if (!Ps) {
        const ss = us.f.getItem(os);
        Ps = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ss && null !== ss ? ss : {}
        }
      }
      return Ps
    }

    function gs(ss) {
      const ws = ms();
      ws[ss] || (Ps = {
        ...ws,
        [ss]: !0
      }, us.f.setItem(os, Ps))
    }

    function rs(ss) {
      return "docsOverview" === ss ? cs : "aiHelperOverview" === ss ? Es : xs ? ns[xs] : []
    }

    function Ds(ss) {
      return ("worldCodeButton" !== ss || !ms().worldCodeIntroShown) && !Ms.has(ss)
    }

    function ys(ss) {
      var ws;
      return (null === (ws = Qs) || void 0 === ws ? void 0 : ws.name) === ss ? Qs.stepsDone : qs
    }

    function Fs(ss, ws) {
      if (! function(ss) {
          return Qs ? Qs.name === ss : "welcome" === ss
        }(ss) || !Ds(ws) || ys(ss).has(ws)) return !1;
      if (Qs) return !0;
      const Gs = Zs[ws];
      return Gs ? !ms()[Gs] || ks.has(ws) : !ms()[Us[ss]]
    }

    function zs(ss) {
      var ws;
      return null !== (ws = rs(ss).find((ws => Fs(ss, ws)))) && void 0 !== ws ? ws : null
    }

    function Os(ss) {
      var ws;
      gs(Us[ss]), (null === (ws = Qs) || void 0 === ws ? void 0 : ws.name) === ss && (Qs = null)
    }

    function Is(ss) {
      const ws = (Qs ? [Qs.name] : ["welcome", "docsOverview"]).find((ws => zs(ws) === ss));
      if (!ws) return;
      ys(ws).add(ss);
      const Gs = Zs[ss];
      Gs && (gs(Gs), Qs || ks.add(ss)), null === zs(ws) && Os(ws), Cs()
    }

    function es(ss, ws) {
      const Gs = rs(ss),
        us = ys(ss);
      for (let ns = Gs.indexOf(ws) - 1; ns >= 0; ns--)
        if (us.has(Gs[ns]) && Ds(Gs[ns])) return Gs[ns];
      return null
    }

    function Bs(ss, ws) {
      return null !== es(ss, ws)
    }

    function Hs(ss, ws) {
      const Gs = es(ss, ws);
      Gs && (ys(ss).delete(Gs), Cs())
    }

    function Ts(ss) {
      Os(ss), "welcome" === ss && rs("welcome").forEach((ss => {
        const ws = Zs[ss];
        ws && gs(ws)
      })), Cs()
    }

    function hs(ss) {
      Qs = {
        name: ss,
        stepsDone: new Set
      }, Cs()
    }

    function Ss() {
      (Qs || 0 !== qs.size || 0 !== ks.size) && (Qs = null, qs.clear(), ks.clear(), Cs())
    }

    function ts(ss, ws) {
      const Gs = ws ? ss : xs === ss ? null : xs;
      Gs !== xs && (xs = Gs, Cs())
    }

    function Rs(ss, ws) {
      Ms.has(ss) === ws && (ws ? Ms.delete(ss) : Ms.add(ss), Cs())
    }

    function Ws(ss) {
      return ls.add(ss), () => {
        ls.delete(ss)
      }
    }
  },
  42474: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Es,
      e: () => cs
    });
    const us = new WeakMap;

    function ns(ss) {
      let ws = us.get(ss);
      return ws || (ws = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, us.set(ss, ws)), ws
    }

    function cs(ss, ws) {
      const Gs = ns(ss);
      Gs.hidden !== ws && (Gs.hidden = ws, ss.hidden = ws)
    }

    function Es(ss, ws, Gs) {
      const us = ns(ss);
      us.x === ws && us.y === Gs || (us.x = ws, us.y = Gs, ss.style.translate = `${ws}vw ${Gs}vh`)
    }
  },
  42391: (ss, ws, Gs) => {
    Gs.d(ws, {
      B: () => ms,
      F: () => Ps,
      H: () => ks,
      L: () => Ms,
      P: () => ns,
      b: () => Zs,
      f: () => bs,
      g: () => Cs,
      j: () => os,
      m: () => Ks,
      n: () => Es,
      p: () => cs,
      r: () => xs,
      u: () => rs,
      y: () => Ds,
      z: () => gs
    });
    var us = Gs(11953);

    function ns(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const cs = 2e3,
      Es = .005,
      Ks = .001,
      bs = 2,
      os = "Fluid Tank",
      Zs = "Coolant Mixer",
      Us = 144;

    function Ps(ss) {
      const ws = ss.split("|")[0];
      return (0, us.o)(ws) ? ws === us.c ? "cryo" : "water" : null
    }
    const xs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      qs = 63;

    function ks(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const Gs = ws ? function(ss, ws, Gs) {
        const us = xs.findIndex((us => {
          let [ns, cs, Es] = us;
          return ns === ss && cs === ws && Es === Gs
        }));
        return us < 0 ? 0 : 1 << us
      }(ws[0], ws[1], ws[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: Gs
      } : "user" === ss ? {
        kind: ss,
        faces: qs & ~Gs
      } : {
        kind: ss,
        faces: qs
      }
    }

    function Qs(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function Ms(ss, ws, Gs) {
      return 0 !== (ss.faces & 1 << Gs) && 0 !== (ws.faces & 1 << (1 ^ Gs)) && (Qs(ss.kind) || Qs(ws.kind))
    }
    const ls = (ss, ws, Gs, us) => ({
        input: ss,
        inputAmount: us,
        output: ws,
        outputAmount: Gs
      }),
      Cs = {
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
          recipes: [ls("Uranium Grit", "Uranium Pellet", 1, 12), ls("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ls("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Us,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function ms(ss, ws) {
      return 1e3 * (null !== ws && void 0 !== ws ? ws : 0) / ss.opMs
    }

    function gs(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const Gs = ms(Cs["Coolant Mixer"], Us) * ws;
      return ss <= 0 ? 0 : Math.ceil(ss / Gs - 1e-9)
    }
    const rs = "baf2Water",
      Ds = "baf2WaterRequest"
  },
  43709: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Es,
      e: () => Us
    });
    var us = Gs(11861),
      ns = Gs(11889),
      cs = Gs(11912);
    const Es = [0, 0, 0, 1, 1, 1],
      Ks = (0, ns.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      bs = (0, ns.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      os = (0, ns.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Zs = [0, 1, 2, 3].map((ss => (0, ns.b)((0, ns.j)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Us(ss) {
      const {
        tq: ws,
        model: Gs,
        blockModel: ns,
        meta: Us
      } = us.i[ss];
      return void 0 !== ws ? ws : "CentreCross" === Gs ? Ks : null !== ns && void 0 !== ns && ns.startsWith("torch") ? Us.halfblockPlacement === cs.c.side ? Zs[Us.rot - 1] : Us.halfblockPlacement === cs.c.top ? os : bs : Es
    }
  },
  42385: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => Ss,
      e: () => ts
    });
    var us = Gs(11861),
      ns = Gs(11897);
    const cs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Es = Gs(11914),
      Ks = Gs(42193),
      bs = Gs(11912);
    const os = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Zs(ss) {
      let [ws, Gs] = ss;
      return [-Gs, ws]
    }

    function Us(ss, ws) {
      return ss[0] === ws[0] && ss[1] === ws[1]
    }

    function Ps(ss, ws) {
      return ss[0] * ws[0] + ss[1] * ws[1] === 0
    }
    const xs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var qs = Gs(11944);

    function ks(ss, ws, Gs, us, ns) {
      return ws < qs.s || ws >= qs.s + qs.v || Math.floor(ss / qs.C) === Math.floor(us / qs.C) && Math.floor(Gs / qs.C) === Math.floor(ns / qs.C)
    }
    const Qs = "Splitter",
      Ms = "Sorting Gate",
      ls = new Set(qs.O),
      Cs = new Set([...qs.O, "Belt Loader", "Fast Loader", Ms]),
      ms = new Set(qs.y),
      gs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function rs(ss) {
      var ws, Gs;
      return null !== (ws = null === (Gs = us.i[ss]) || void 0 === Gs ? void 0 : Gs.meta.rootName) && void 0 !== ws ? ws : ""
    }

    function Ds(ss) {
      return rs(ss) === qs.l && (0, qs.Z)(us.i[ss].name)
    }
    var ys = Gs(11903),
      Fs = Gs(11927);
    const zs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Os(ss) {
      var ws, Gs;
      const ns = null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.meta;
      return (null === ns || void 0 === ns ? void 0 : ns.rootName) !== Fs.o ? null : {
        rot: null !== (Gs = ns.rot) && void 0 !== Gs ? Gs : 1,
        half: (0, Fs.d)(ns.rootName, ns.metaStr)
      }
    }

    function Is(ss, ws, Gs, us) {
      return Os(ss(ws, Gs, us))
    }

    function es(ss, ws) {
      return null !== ws ? (0, Fs.b)(Fs.o, ss, ws) : 1 === ss ? Fs.o : `${Fs.o}|meta|rot${ss}`
    }

    function Bs(ss, ws, Gs, us, ns) {
      let {
        rot: cs,
        half: Es
      } = ns;
      const [Ks, bs] = (0, Fs.k)(cs, Es), os = Is(ss, ws + Ks, Gs, us + bs);
      return null !== os && os.rot === cs && os.half === Fs.p[Es]
    }
    var Hs = Gs(11988);
    var Ts = Gs(42388);
    const hs = [new class {
      constructor() {
        this.reshapeOffsets = xs
      }
      handles(ss) {
        var ws;
        return "Stairs" === (null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.model)
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, ws, Gs, ns, cs) {
        const Es = this.stairsOf(cs),
          Ks = this.cornerAt(ss, ws, Gs, ns, Es),
          os = Es.half === bs.c.top ? "top" : "bot";
        return (0, us.j)(`${us.i[cs].meta.rootName}|meta|rot${Es.rot}|${os}${null===Ks?"":`|${Ks}`}`)
      }
      stairsOf(ss) {
        const {
          rot: ws,
          halfblockPlacement: Gs
        } = us.i[ss].meta;
        return {
          rot: ws,
          half: Gs
        }
      }
      stairsAt(ss, ws, Gs, us) {
        const ns = ss(ws, Gs, us);
        return this.handles(ns) ? this.stairsOf(ns) : null
      }
      cornerAt(ss, ws, Gs, us, ns) {
        let {
          rot: cs,
          half: Es
        } = ns;
        const Ks = os[cs],
          bs = ns => {
            let [Ks, bs] = ns;
            const os = this.stairsAt(ss, ws + Ks, Gs, us + bs);
            return null !== os && os.rot === cs && os.half === Es
          },
          xs = this.stairsAt(ss, ws + Ks[0], Gs, us + Ks[1]);
        if (null !== xs && xs.half === Es) {
          const ss = os[xs.rot];
          if (Ps(Ks, ss) && !bs([-ss[0], -ss[1]])) return Us(ss, Zs(Ks)) ? "outerLeft" : "outerRight"
        }
        const qs = this.stairsAt(ss, ws - Ks[0], Gs, us - Ks[1]);
        if (null !== qs && qs.half === Es) {
          const ss = os[qs.rot];
          if (Ps(Ks, ss) && !bs(ss)) return Us(ss, Zs(Ks)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = cs, this.rootIds = new Set(ns.h.map((ss => (0, us.j)(ss))))
      }
      handles(ss) {
        var ws;
        const Gs = null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.meta;
        return void 0 !== Gs && this.rootIds.has(Gs.rootId)
      }
      affects(ss) {
        return this.handles(ss)
      }
      placedBy(ss) {
        return us.i[ss].meta.rootName === ns.m ? null : ns.m
      }
      shape(ss, ws, Gs, cs, Es) {
        const {
          rootId: Ks,
          rootName: bs,
          rot: os
        } = us.i[Es].meta;
        let Zs = 0;
        return ns.t[os].forEach(((ns, Es) => {
          var bs;
          let [Us, Ps, xs] = ns;
          const qs = null === (bs = us.i[ss(ws + Us, Gs + Ps, cs + xs)]) || void 0 === bs ? void 0 : bs.meta;
          (null === qs || void 0 === qs ? void 0 : qs.rootId) === Ks && qs.rot === os && (Zs |= 1 << Es)
        })), (0, us.j)((0, ns.d)(bs, os, Zs))
      }
    }, ...Es.d.map((ss => new Ks.c(ss))), new class {
      constructor() {
        this.reshapeOffsets = gs
      }
      handles(ss) {
        const ws = rs(ss);
        return ls.has(ws) || ws === qs.l
      }
      affects(ss) {
        const ws = rs(ss);
        return Cs.has(ws) || ms.has(ws) || ws === Qs || ws === qs.l || void 0 !== qs.d[ws]
      }
      shape(ss, ws, Gs, ns, cs, Es) {
        const {
          rootName: Ks,
          rot: bs
        } = us.i[cs].meta;
        return Ks === qs.l ? Es ? cs : function(ss, ws, Gs, ns, cs) {
          const [Es, Ks] = qs.h[cs - 1];
          for (let bs = 1; bs <= qs.K; bs++) {
            const [os, Zs] = [ws - Es * bs, ns - Ks * bs], Us = ss(os, Gs, Zs);
            if (rs(Us) === qs.l && us.i[Us].meta.rot === cs && ks(ws, Gs, ns, os, Zs)) return (0, us.j)((0, qs.hb)(cs, !Ds(Us)))
          }
          return (0, us.j)((0, qs.hb)(cs, !1))
        }(ss, ws, Gs, ns, bs) : (0, us.j)((0, qs.R)(Ks, bs, function(ss, ws, Gs, ns, cs) {
          const [Es, Ks] = qs.h[cs - 1], bs = (cs, Es) => function(ss, ws, Gs) {
            var ns;
            const cs = null === (ns = us.i[ss]) || void 0 === ns ? void 0 : ns.meta;
            if (!cs) return !1;
            const Es = cs.rootName,
              Ks = Cs.has(Es) || Ds(ss);
            if (!Ks && !ms.has(Es) && Es !== Qs) return !1;
            const [bs, os] = qs.h[cs.rot - 1];
            if (Ks && bs === -ws && os === -Gs) return !0;
            if (ms.has(Es)) return bs === ws && os === Gs;
            const Zs = us.i[ss].name;
            return (Es === Qs ? (0, qs.db)(Zs, bs, os) : Es === Ms ? [(0, qs.U)(Zs, bs, os)] : []).some((ss => {
              let [us, ns] = ss;
              return us === -ws && ns === -Gs
            }))
          }(ss(ws + cs, Gs, ns + Es), cs, Es), os = ss(ws - Es, Gs, ns - Ks), Zs = rs(os) === Qs && us.i[os].meta.rot === cs, Us = 1 === qs.d[rs(ss(ws, Gs - 1, ns))] || -1 === qs.d[rs(ss(ws, Gs + 1, ns))];
          if (Us || Zs || bs(-Es, -Ks)) return null;
          const Ps = bs(-Ks, Es),
            xs = bs(Ks, -Es);
          if (Ps === xs) return null;
          return Ps ? "turnLeft" : "turnRight"
        }(ss, ws, Gs, ns, bs)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = zs, this.rootId = (0, us.j)(Fs.o)
      }
      handles(ss) {
        var ws;
        return (null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.meta.rootId) === this.rootId
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, ws, Gs, ns, cs, Es, Ks) {
        const bs = Os(cs);
        return Es ? (0, us.j)(es(bs.rot, this.reshapedHalf(ss, ws, Gs, ns, bs))) : (0, us.j)(es(bs.rot, Ks ? null : this.placedHalf(ss, ws, Gs, ns, bs.rot)))
      }
      placedHalf(ss, ws, Gs, us, ns) {
        const [cs, Es] = ys.c[ns];
        for (const [Ks, bs] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const os = ws + bs * cs,
            Zs = us + bs * Es,
            Us = Is(ss, os, Gs, Zs);
          if (null !== Us && Us.rot === ns && (null === Us.half || !Bs(ss, os, Gs, Zs, Us))) return Ks
        }
        return null
      }
      reshapedHalf(ss, ws, Gs, us, ns) {
        if (null !== ns.half && Bs(ss, ws, Gs, us, ns)) return ns.half;
        for (const cs of ["right", "left"]) {
          const [Es, Ks] = (0, Fs.k)(ns.rot, cs), bs = Is(ss, ws + Es, Gs, us + Ks);
          if (null !== bs && bs.rot === ns.rot && bs.half === Fs.p[cs]) return cs
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = []
      }
      handles(ss) {
        var ws;
        const Gs = null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.meta.rootId;
        return void 0 !== Gs && !0 === us.i[Gs].connectedTexture
      }
      affects() {
        return !1
      }
      shape(ss, ws, Gs, ns, cs, Es, Ks) {
        if (Es) return cs;
        const {
          rootId: bs,
          rootName: os
        } = us.i[cs].meta;
        return Ks ? (0, us.j)((0, Hs.h)(os)) : bs
      }
    }, new Ts.c];

    function Ss(ss, ws, Gs, us, ns) {
      let cs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Es = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Ks of hs)
        if (Ks.handles(ns)) return Ks.shape(ss, ws, Gs, us, ns, cs, Es);
      return ns
    }

    function ts(ss) {
      for (const us of hs) {
        var ws, Gs;
        if (us.handles(ss)) return null !== (ws = null === (Gs = us.placedBy) || void 0 === Gs ? void 0 : Gs.call(us, ss)) && void 0 !== ws ? ws : null
      }
      return null
    }
  },
  42388: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => Fs,
      f: () => ms,
      i: () => Cs
    });
    var us = Gs(11861),
      ns = Gs(11881),
      cs = Gs(11953),
      Es = Gs(42391),
      Ks = Gs(11944);
    const bs = (0, Es.H)("pipe"),
      os = (0, Es.H)("tank"),
      Zs = (0, Es.H)("port"),
      Us = "Reactor Port";

    function Ps(ss, ws, Gs) {
      const us = new Set([cs.g, cs.c, Us, ...ws, ...Gs, ...ss ? [Es.j] : []]);
      return {
        makers: new Set(ws),
        roots: us
      }
    }
    const xs = {
        water: Ps(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Es.b]),
        cryo: Ps(!1, [Es.b], [])
      },
      qs = new Set([...xs.water.roots, ...xs.cryo.roots]),
      ks = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Qs = ns.c.map((ss => ks[ss])),
      Ms = Qs.map((ss => {
        let [ws, Gs, us] = ss;
        return Es.r.findIndex((ss => {
          let [ns, cs, Es] = ss;
          return ns === ws && cs === Gs && Es === us
        }))
      }));

    function ls(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const Gs = us.i[ss],
        ns = null === Gs || void 0 === Gs ? void 0 : Gs.meta.rootName,
        Ps = xs[ws];
      if (!ns || !Ps.roots.has(ns)) return null;
      if ((0, cs.o)(ns)) return (0, Es.F)(Gs.name) === ws ? bs : null;
      if (ns === Es.j) return os;
      if (ns === Us) return Gs.name.endsWith("|Water") ? Zs : null;
      const [qs, ks] = Ks.h[(Gs.meta.rot || 1) - 1];
      return (0, Es.H)(Ps.makers.has(ns) ? "maker" : "user", [-qs, 0, -ks])
    }

    function Cs(ss, ws, Gs, ns) {
      let cs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Ks
      } = xs[cs];
      return Qs.some(((os, Zs) => {
        var Us, Ps;
        let [xs, qs, ks] = os;
        const Qs = ss(ws + xs, Gs + qs, ns + ks),
          Cs = ls(Qs, cs);
        return null !== Cs && Ks.has(null !== (Us = null === (Ps = us.i[Qs]) || void 0 === Ps ? void 0 : Ps.meta.rootName) && void 0 !== Us ? Us : "") && !(0, Es.L)(bs, Cs, Ms[Zs])
      }))
    }

    function ms(ss) {
      const ws = us.i[ss];
      return ws ? (0, Es.F)(ws.name) : null
    }
    let gs = null;

    function rs(ss) {
      if (!gs) {
        gs = new Map;
        for (const ss of ["water", "cryo"])
          for (let ws = 0; ws < 64; ws++)
            for (const Gs of [!1, !0]) gs.set((0, cs.q)(ss, ws, Gs), {
              tU: ss,
              mask: ws,
              full: Gs
            })
      }
      return gs.get(ss)
    }
    const Ds = new Map(Array.from({
      length: cs.k + 1
    }, ((ss, ws) => [(0, cs.t)(ws), ws])));

    function ys(ss, ws, Gs, ns, cs, Es) {
      return Qs.some(((Ks, bs) => {
        var os, Zs, Us;
        let [Ps, xs, qs] = Ks;
        if (0 === (Es >> bs & 1)) return !1;
        const ks = null !== (os = null === (Zs = us.i[ss(ws + Ps, Gs + xs, ns + qs)]) || void 0 === Zs ? void 0 : Zs.name) && void 0 !== os ? os : "",
          Qs = rs(ks);
        return Qs ? Qs.tU === cs && Qs.full : (null !== (Us = function(ss) {
          var ws;
          return null !== (ws = Ds.get(ss)) && void 0 !== ws ? ws : null
        }(ks)) && void 0 !== Us ? Us : 0) > 0
      }))
    }
    class Fs {
      constructor() {
        this.reshapeOffsets = Qs
      }
      handles(ss) {
        return null !== ms(ss)
      }
      affects(ss) {
        var ws, Gs;
        return qs.has(null !== (ws = null === (Gs = us.i[ss]) || void 0 === Gs ? void 0 : Gs.meta.rootName) && void 0 !== ws ? ws : "")
      }
      placedBy(ss) {
        var ws;
        return (null === (ws = us.i[ss]) || void 0 === ws ? void 0 : ws.meta.rootName) === cs.c ? cs.g : null
      }
      shape(ss, ws, Gs, ns, Ks, os) {
        var Zs, Us, Ps;
        const xs = null !== (Zs = null === (Us = us.i[Ks]) || void 0 === Us ? void 0 : Us.name) && void 0 !== Zs ? Zs : "",
          qs = os || xs !== cs.g ? null !== (Ps = (0, Es.F)(xs)) && void 0 !== Ps ? Ps : "water" : function(ss, ws, Gs, us) {
            return Qs.some(((ns, cs) => {
              let [Ks, os, Zs] = ns;
              const Us = ls(ss(ws + Ks, Gs + os, us + Zs), "cryo");
              return null !== Us && "port" !== Us.kind && (0, Es.L)(bs, Us, Ms[cs])
            })) ? "cryo" : "water"
          }(ss, ws, Gs, ns),
          ks = function(ss, ws, Gs, us) {
            let ns = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              cs = 0;
            return Qs.forEach(((Ks, os) => {
              let [Zs, Us, Ps] = Ks;
              const xs = ls(ss(ws + Zs, Gs + Us, us + Ps), ns);
              xs && (0, Es.L)(bs, xs, Ms[os]) && (cs |= 1 << os)
            })), cs
          }(ss, ws, Gs, ns, qs),
          Cs = os ? function(ss) {
            var ws;
            return !0 === (null === (ws = rs(ss)) || void 0 === ws ? void 0 : ws.full)
          }(xs) : ys(ss, ws, Gs, ns, qs, ks);
        return (0, us.j)((0, cs.q)(qs, ks, Cs))
      }
    }
  },
  40896: (ss, ws, Gs) => {
    function us(ss, ws) {
      return null === ss || null === ws ? ss === ws : ss[0] === ws[0] && ss[1] === ws[1] && ss[2] === ws[2]
    }

    function ns(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    Gs.d(ws, {
      e: () => ns,
      g: () => us
    })
  },
  42156: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => us,
      d: () => cs
    });
    const us = ["Chest", "Loot Chest", "Moonstone Chest"],
      ns = [{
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

    function cs(ss) {
      return ns.find((ws => ws.exactMatch ? ss === ws.name : ss.includes(ws.name)))
    }
  },
  40936: (ss, ws, Gs) => {
    function us(ss) {
      return ss.includes("Leaf Bed")
    }

    function ns(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !us(ss)
    }

    function cs(ss) {
      return ss.includes(" Strongbed")
    }

    function Es(ss) {
      return us(ss) || ns(ss) || cs(ss)
    }
    Gs.d(ws, {
      e: () => Es,
      i: () => us,
      j: () => cs,
      k: () => ns
    })
  },
  40929: (ss, ws, Gs) => {
    Gs.d(ws, {
      c: () => os
    });
    var us = Gs(40936),
      ns = Gs(11861);
    const cs = [],
      Es = [],
      Ks = [],
      bs = [];
    for (const Zs of Object.keys(ns.n))(0, us.i)(Zs) ? cs.push(Zs) : (0, us.k)(Zs) && Es.push(Zs), (0, us.j)(Zs) && Ks.push(Zs), (Zs.includes(" Bed Head") || Zs.includes(" Strongbed Head")) && bs.push(Zs);
    const os = {
      leafBeds: cs,
      woolBeds: Es,
      strongBeds: Ks,
      beds: [...cs, ...Es, ...Ks],
      bedHeads: bs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  42558: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);