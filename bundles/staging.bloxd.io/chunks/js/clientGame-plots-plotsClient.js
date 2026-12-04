export const id = 28;
export const ids = [28];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  39869: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Es,
      f: () => Qs,
      g: () => Ws,
      j: () => Bs
    });
    var Ps = qs(1345),
      as = qs.n(Ps),
      Ys = qs(60),
      bs = qs(74),
      gs = qs(1687),
      vs = qs(1785),
      Fs = qs(1679),
      zs = qs(1534),
      Xs = qs(1467),
      ds = qs(39876),
      os = qs(1552);

    function Bs(ss) {
      const [Ms, qs] = (0, Ys.useState)((() => (0, ds.o)(ss)));
      return (0, Ys.useEffect)((() => (qs((0, ds.o)(ss)), (0, ds.L)((() => {
        qs((0, ds.o)(ss))
      })))), [ss]), Ms
    }

    function Os(ss, Ms) {
      "function" === typeof ss ? ss(Ms) : ss && (ss.current = Ms)
    }

    function is(ss) {
      let {
        tutorial: Ms,
        step: qs,
        enabled: Ps = !0
      } = ss;
      const as = Bs(Ms);
      return Ps && as === qs
    }

    function Ds(ss, Ms) {
      const qs = (0, ds.s)(ss),
        Ps = qs.indexOf(Ms);
      return !qs.slice(Ps + 1).some((Ms => (0, ds.y)(ss, Ms)))
    }

    function ts(ss, Ms, qs, Ps) {
      let {
        tutorial: as,
        step: Ys,
        waitForClick: bs = !1,
        onPrevious: gs
      } = ss;
      const vs = Ms && (0, ds.v)(as, Ys),
        Fs = Ms && !Ds(as, Ys),
        Xs = bs ? Ps : qs;
      let os = null;
      vs ? os = () => {
        null === gs || void 0 === gs || gs(), (0, ds.u)(as, Ys)
      } : Fs && (os = () => {
        (0, ds.l)(as)
      }), (0, zs.r)("popup", null !== Xs && void 0 !== Xs ? Xs : qs, os, Ms && null !== Xs, null, vs ? void 0 : "controller:menusSkipTutorial")
    }

    function Gs(ss) {
      let {
        tutorial: Ms,
        step: qs,
        text: Ps,
        waitForClick: as = !1,
        onPrevious: Ys
      } = ss;
      const {
        t: bs
      } = (0, Xs.H)(), gs = Ds(Ms, qs);
      return (0, os.jsxs)(os.Fragment, {
        children: [(0, os.jsx)("div", {
          className: "TutorialStepText",
          children: Ps
        }), (0, os.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ds.v)(Ms, qs) && (0, os.jsx)(vs.d, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ys || void 0 === Ys || Ys(), (0, ds.u)(Ms, qs)
            },
            children: bs("tutorial:back")
          }), !as && (0, os.jsx)(vs.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ds.d)(qs)
            },
            padDefaultFocus: !0,
            children: bs(gs ? "tutorial:done" : "tutorial:next")
          }), !gs && (0, os.jsx)(vs.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ds.l)(Ms)
            },
            children: bs("tutorial:skip")
          })]
        })]
      })
    }
    const Zs = 6;

    function Us(ss) {
      let {
        rect: Ms,
        margin: qs
      } = ss;
      const Ps = Math.max(0, Ms.top - qs),
        as = Ms.bottom + qs,
        Ys = Math.max(0, Ms.left - qs),
        bs = Ms.right + qs;
      return (0, os.jsxs)(os.Fragment, {
        children: [(0, os.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Ps
          }
        }), (0, os.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: as,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, os.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ps,
            left: 0,
            width: Ys,
            height: as - Ps
          }
        }), (0, os.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ps,
            left: bs,
            right: 0,
            height: as - Ps
          }
        })]
      })
    }

    function Qs(ss) {
      let {
        target: Ms,
        placement: qs,
        boxRef: Ps,
        className: vs,
        spotlight: zs = !0,
        spotlightMargin: Xs = Zs,
        children: ds
      } = ss;
      const {
        getArrowProps: Bs,
        getTooltipProps: Os,
        setTooltipRef: is,
        setTriggerRef: Ds,
        update: ts
      } = (0, gs.d)({
        placement: qs,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Xs]
      });
      (0, Ys.useLayoutEffect)((() => {
        Ds(Ms)
      }), [Ms, Ds]);
      const Gs = function(ss, Ms) {
        const [qs, Ps] = (0, Ys.useState)(null);
        return (0, Ys.useEffect)((() => {
          if (!Ms || !ss) return void Ps(null);
          let qs = 0,
            as = null;
          const Ys = () => {
            const Ms = ss.getBoundingClientRect();
            as && Ms.left === as.left && Ms.top === as.top && Ms.width === as.width && Ms.height === as.height || (as = Ms, Ps(Ms)), qs = requestAnimationFrame(Ys)
          };
          return Ys(), () => {
            cancelAnimationFrame(qs)
          }
        }), [ss, Ms]), qs
      }(Ms, zs);
      (0, Ys.useEffect)((() => {
        null === ts || void 0 === ts || ts()
      }), [Gs, ts]), (0, Ys.useEffect)((() => {
        if (zs || !Ms || !ts) return;
        const ss = new ResizeObserver((() => {
          ts()
        }));
        return ss.observe(Ms), Ms.parentElement && ss.observe(Ms.parentElement), () => {
          ss.disconnect()
        }
      }), [Ms, zs, ts]), (0, Ys.useEffect)((() => {
        zs && (null === Ms || void 0 === Ms || Ms.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Ms, zs]);
      const Qs = (0, Ys.useCallback)((ss => {
        is(ss), Ps && (Ps.current = ss)
      }), [is, Ps]);
      return (0, bs.createPortal)((0, os.jsxs)(os.Fragment, {
        children: [Gs && (0, os.jsx)(Us, {
          rect: Gs,
          margin: Xs
        }), (0, os.jsxs)("div", {
          ref: Qs,
          ...Os({
            className: as()("tooltip-container SmallTextLight TutorialStep", vs)
          }),
          children: [ds, (0, os.jsx)("div", {
            ...Bs({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Fs.i)())
    }
    const Ws = (0, Ys.forwardRef)((function(ss, Ms) {
      let {
        placement: qs = "right",
        children: Ps,
        ...as
      } = ss;
      const bs = is(as),
        gs = (0, Ys.useRef)(null),
        vs = (0, Ys.useRef)(null);
      ts(as, bs, gs, vs);
      const [Fs, zs] = (0, Ys.useState)(null), Xs = Ps.ref, ds = (0, Ys.useCallback)((ss => {
        vs.current = ss, zs(ss), Os(Ms, ss), Os(Xs, ss)
      }), [Ms, Xs]);
      return (0, os.jsxs)(os.Fragment, {
        children: [(0, Ys.cloneElement)(Ps, {
          ref: ds
        }), bs && (0, os.jsx)(Qs, {
          target: Fs,
          placement: qs,
          boxRef: gs,
          children: (0, os.jsx)(Gs, {
            ...as
          })
        })]
      })
    }));

    function Es(ss) {
      const Ms = is(ss),
        qs = (0, Ys.useRef)(null);
      return ts(ss, Ms, qs, null), Ms ? (0, bs.createPortal)((0, os.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, os.jsx)("div", {
          ref: qs,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, os.jsx)(Gs, {
            ...ss
          })
        })
      }), (0, Fs.i)()) : null
    }
  },
  36604: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => gs,
      e: () => vs,
      g: () => Fs,
      k: () => zs,
      o: () => Os
    });
    var Ps = qs(60),
      as = qs(4921),
      Ys = qs(3933),
      bs = qs(28);
    const gs = 8,
      vs = "InGameHeaderContainer",
      Fs = "TopRightElements";

    function zs(ss) {
      const [Ms] = (0, as.d)(), [qs, Ys] = (0, Ps.useState)(!1);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ms = document.querySelector(`.${vs}`),
          qs = document.querySelector(`.${Fs}`),
          Ps = () => {
            const Ps = ss.getBoundingClientRect(),
              as = Ms ? Ms.getBoundingClientRect().right : 0,
              bs = qs ? qs.getBoundingClientRect().left : window.innerWidth,
              vs = Ps.left < as + gs,
              Fs = Ps.right > bs - gs;
            Ys(vs || Fs)
          };
        Ps();
        const as = new ResizeObserver(Ps);
        return as.observe(ss), Ms && as.observe(Ms), qs && as.observe(qs), () => {
          as.disconnect()
        }
      }), [ss, Ms]), qs
    }
    const Xs = `.InGameUi .${vs}`,
      ds = [Xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      os = 1e3,
      Bs = {
        top: null,
        bottom: null
      };

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        qs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [as, vs] = (0, Ps.useState)(Bs), Fs = (0, Ps.useRef)(null);
      return (0, Ps.useLayoutEffect)((() => {
        if (!ss) return;
        const Ps = new ResizeObserver((() => {
          Bs()
        }));
        Ps.observe(ss), Ms && Ms !== ss && Ps.observe(Ms);
        let as = [];

        function zs(ss, Ms) {
          vs((qs => qs.top === ss && qs.bottom === Ms ? qs : {
            top: ss,
            bottom: Ms
          }))
        }

        function Bs() {
          var Ys, bs, vs;
          const Fs = ss.getBoundingClientRect(),
            os = Math.ceil(Fs.bottom),
            Bs = function() {
              const ss = ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Ms of ss) as.includes(Ms) || Ps.observe(Ms);
              for (const Ms of as) ss.includes(Ms) || Ps.unobserve(Ms);
              return as = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Ms = ss.getBoundingClientRect();
              return Ms.width > 0 && Ms.height > 0 && Fs.left < Ms.right + gs && Fs.right > Ms.left - gs
            }));
          if (0 === Os.length && !qs) return void zs(null, os);
          const is = Bs.find((ss => ss.matches(Xs))),
            Ds = Math.max(null !== (Ys = null === is || void 0 === is ? void 0 : is.getBoundingClientRect().bottom) && void 0 !== Ys ? Ys : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ts = null !== (bs = null === Ms || void 0 === Ms || null === (vs = Ms.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== bs ? bs : 0;
          zs(Math.ceil(Ds + gs / 2) - Math.round(ts), os)
        }
        Fs.current = Bs;
        const Os = setInterval(Bs, os);
        Bs(), window.addEventListener("resize", Bs);
        const is = (0, bs.o)(Ys.c, Bs);
        return () => {
          Fs.current = null, Ps.disconnect(), clearInterval(Os), window.removeEventListener("resize", Bs), is()
        }
      }), [ss, Ms, qs]), (0, Ps.useLayoutEffect)((() => {
        var ss;
        null === (ss = Fs.current) || void 0 === ss || ss.call(Fs)
      }), [as.top]), as
    }
  },
  10885: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => as
    });
    var Ps = qs(60);

    function as(ss, Ms) {
      (0, Ps.useEffect)((() => {
        var qs;
        null === (qs = ss.current) || void 0 === qs || qs.toggleAttribute("inert", Ms)
      }), [ss, Ms])
    }
  },
  41097: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => ds,
      d: () => Ps,
      f: () => zs,
      h: () => as,
      k: () => bs,
      o: () => gs,
      q: () => vs,
      r: () => Fs,
      t: () => Ys
    });
    const Ps = 1.001,
      as = .501,
      Ys = .025,
      bs = .75,
      gs = .375,
      vs = 1 - (1 - bs) / (1 - gs);

    function Fs(ss) {
      return ss * (1 - gs) / (1 - gs * ss)
    }
    const zs = .08,
      Xs = 4;

    function ds() {
      const ss = as,
        Ms = Ys,
        qs = ss - Ms / 2,
        Ps = (2 * ss - 2 * Ms) / (2 * Xs - 1),
        bs = [];
      for (const as of [-qs, qs])
        for (const Ys of [-qs, qs])
          for (let qs = 0; qs < Xs; qs++) {
            const gs = -ss + Ms + Ps * (2 * qs + .5);
            bs.push([Ps, Ms, Ms, gs, as, Ys]), bs.push([Ms, Ps, Ms, as, gs, Ys]), bs.push([Ms, Ms, Ps, as, Ys, gs])
          }
      for (const as of [-qs, qs])
        for (const ss of [-qs, qs])
          for (const Ps of [-qs, qs]) bs.push([Ms, Ms, Ms, as, ss, Ps]);
      return bs
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  41571: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => vs,
      f: () => bs,
      i: () => gs,
      k: () => Fs,
      l: () => Xs,
      o: () => ds,
      q: () => zs
    });
    const Ps = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      as = [0, 1, 2, 0, 2, 3],
      Ys = [4, 5];

    function bs(ss, Ms, qs, Ps, as) {
      for (let bs = 0; bs < 6; bs++) Ys.includes(bs) === as && os(ss, Ms, qs, Ps, bs)
    }

    function gs(ss, Ms, qs, Ps) {
      for (let as = 0; as < 6; as++) os(ss, Ms, qs, Ps, as)
    }

    function vs(ss, Ms, qs, Ps, as) {
      for (let Ys = 0; Ys < 3; Ys++) {
        const [bs, vs] = [(Ys + 1) % 3, (Ys + 2) % 3];
        for (const Fs of [-1, 1])
          for (const zs of [-1, 1]) {
            const Xs = [qs[0], qs[1], qs[2]];
            Xs[bs] += Fs * Ps[bs] / 2, Xs[vs] += zs * Ps[vs] / 2;
            const ds = [as, as, as];
            ds[Ys] = Ps[Ys] + as, gs(ss, Ms, Xs, ds)
          }
      }
    }

    function Fs(ss, Ms, qs, Ys, bs) {
      for (let gs = 0; gs < 6; gs++)
        for (const vs of [0, 1]) {
          const [Fs, zs, Xs] = [vs + 2, vs + 1, (vs + 3) % 4], ds = ss.length / 3;
          for (const [Ms, as] of [
              [vs, zs],
              [Fs, zs],
              [Fs, Xs],
              [vs, Xs]
            ])
            for (let vs = 0; vs < 3; vs++) {
              const Fs = Ps[3 * (4 * gs + Ms) + vs],
                zs = Ps[3 * (4 * gs + as) + vs];
              ss.push((Fs + (zs - Fs) * bs) * Ys / 2 + qs[vs])
            }
          for (const ss of as) Ms.push(ds + ss)
        }
    }

    function zs(ss, Ms, qs) {
      const Ps = [Ms[0] - ss[0], Ms[1] - ss[1], Ms[2] - ss[2]],
        as = [(ss[0] + Ms[0]) / 2, (ss[1] + Ms[1]) / 2, (ss[2] + Ms[2]) / 2],
        Ys = [];
      for (let bs = 0; bs < 3; bs++) {
        const gs = (bs + 1) % 3,
          vs = (bs + 2) % 3;
        for (const Fs of [ss[gs], Ms[gs]])
          for (const zs of [ss[vs], Ms[vs]]) {
            const ss = [0, 0, 0],
              Ms = [qs, qs, qs];
            ss[bs] = as[bs], Ms[bs] = Ps[bs] + qs, ss[gs] = Fs, ss[vs] = zs, Ys.push([ss, Ms])
          }
      }
      return Ys
    }

    function Xs(ss, Ms, qs) {
      const Ps = Ms[0][0],
        as = [],
        Ys = [];
      for (const [bs, vs] of Ms) gs(as, Ys, [bs[0] - Ps[0], bs[1] - Ps[1], bs[2] - Ps[2]], vs);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function ds(ss, Ms, qs, Ps) {
      const as = [],
        Ys = [];
      for (const [bs, vs, Fs, zs, Xs, ds] of Ms) gs(as, Ys, [zs + .5, Xs + .5, ds + .5], [bs, vs, Fs]);
      return ss.createGameMesh({
        positions: as,
        indices: Ys
      }, qs, Ps)
    }

    function os(ss, Ms, qs, Ys, bs) {
      let [gs, vs, Fs] = qs, [zs, Xs, ds] = Ys;
      const os = ss.length / 3;
      for (let as = 4 * bs; as < 4 * bs + 4; as++) ss.push(Ps[3 * as] * zs / 2 + gs, Ps[3 * as + 1] * Xs / 2 + vs, Ps[3 * as + 2] * ds / 2 + Fs);
      for (const Ps of as) Ms.push(os + Ps)
    }
  },
  42744: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs,
      f: () => vs,
      i: () => bs,
      m: () => Fs,
      p: () => zs
    });
    var Ps = qs(42751),
      as = qs(41571);
    const Ys = .35,
      bs = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gs = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      vs = [.95, .2, .15];
    class Fs {
      constructor() {
        this.groups = []
      }
      add(ss, Ms, qs, as, Ys) {
        let bs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ps.c;
        for (const Ps of this.groups)
          if (ds(Ps, as, Ys)) return Ps.cells.push(ss, Ms, qs), void Ps.boxes.push(bs);
        this.groups.push({
          rgb: as,
          look: Ys,
          cells: [ss, Ms, qs],
          boxes: [bs]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class zs {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const Ms = [];
        for (const qs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: Ms
            } = ss;
            return ds(Ms, qs.rgb, qs.look) && os(Ms, qs)
          })); - 1 === ss ? Ms.push(this.build(qs)) : (Ms.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = Ms
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const Ms of ss) this.api.disposeGameMesh(Ms);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: Ms,
          look: qs,
          boxes: Ps
        } = ss, bs = [Ms[0] + (1 - Ms[0]) * Ys, Ms[1] + (1 - Ms[1]) * Ys, Ms[2] + (1 - Ms[2]) * Ys], gs = [this.buildMesh(ss.cells, Ms, qs.alpha, ((ss, Ms, as, Ys) => {
          Xs(ss, Ms, as, Ps[Ys], qs.size, !1)
        })), this.buildMesh(ss.cells, bs, qs.alpha, ((ss, Ms, as, Ys) => {
          Xs(ss, Ms, as, Ps[Ys], qs.size, !0)
        }))];
        return qs.crossed && gs.push(this.buildMesh(ss.cells, Ms, .9, ((ss, Ms, Ps) => {
          (0, as.k)(ss, Ms, Ps, qs.size + .01, .12)
        }))), {
          group: ss,
          meshes: gs
        }
      }
      buildMesh(ss, Ms, qs, Ps) {
        const as = [ss[0], ss[1], ss[2]],
          Ys = [],
          bs = [];
        for (let gs = 0; gs < ss.length; gs += 3) Ps(Ys, bs, [ss[gs] - as[0] + .5, ss[gs + 1] - as[1] + .5, ss[gs + 2] - as[2] + .5], gs / 3);
        return this.api.createGameMesh({
          positions: Ys,
          indices: bs
        }, {
          rgb: [Ms[0], Ms[1], Ms[2]],
          alpha: qs
        }, as)
      }
    }

    function Xs(ss, Ms, qs, Ps, Ys, bs) {
      for (let gs = 0; gs < Ps.length; gs += 6) {
        const vs = [0, 0, 0],
          Fs = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) vs[ss] = qs[ss] + ((Ps[gs + ss] + Ps[gs + ss + 3]) / 2 - .5) * Ys, Fs[ss] = (Ps[gs + ss + 3] - Ps[gs + ss]) * Ys;
        (0, as.f)(ss, Ms, vs, Fs, bs)
      }
    }

    function ds(ss, Ms, qs) {
      return ss.rgb[0] === Ms[0] && ss.rgb[1] === Ms[1] && ss.rgb[2] === Ms[2] && ss.look === qs
    }

    function os(ss, Ms) {
      if (ss.cells.length !== Ms.cells.length) return !1;
      for (let qs = 0; qs < ss.cells.length; qs++)
        if (ss.cells[qs] !== Ms.cells[qs]) return !1;
      return ss.boxes.every(((ss, qs) => ss === Ms.boxes[qs]))
    }
  },
  42755: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => JP
    });
    const Ps = [0, 90, 180, 270],
      as = "plotsBlueprintRequest";
    var Ys = qs(60),
      bs = qs(3841),
      gs = qs(25),
      vs = qs(1777),
      Fs = qs(2348),
      zs = qs(1467),
      Xs = qs(1345),
      ds = qs.n(Xs),
      os = qs(1985),
      Bs = qs(42757),
      Os = qs(39585),
      is = qs(1713),
      Ds = qs(2500),
      ts = qs(2336),
      Gs = qs(5234),
      Zs = qs(2114);

    function Us() {}
    const Qs = (0, Ys.createContext)({
      hint: null,
      journalRef: Us,
      placementCardRef: Us,
      buildRef: Us
    });
    var Ws = qs(28);
    const Es = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      cs = {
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
      Ss = ["small", "medium", "large"].flatMap((ss => Es.flat().filter((Ms => cs[Ms].tier === ss))));

    function ps(ss) {
      return cs[ss]
    }
    const Hs = new Map(Es.flatMap((ss => ss.slice(1).map(((Ms, qs) => [Ms, ss[qs]])))));

    function Ks(ss) {
      var Ms;
      return null !== (Ms = Hs.get(ss)) && void 0 !== Ms ? Ms : null
    }
    const ns = {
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

    function Is(ss, Ms) {
      const qs = new Set(ss),
        Ps = function(ss) {
          const Ms = new Set(ss);
          return new Set(Ss.filter((ss => {
            const qs = Ks(ss);
            return null === qs || Ms.has(qs)
          })))
        }(qs);
      return Ss.map((ss => {
        const as = ss === Ms;
        if (qs.has(ss)) return {
          id: ss,
          active: as,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Ys = ns[ss],
          bs = void 0 === Ys || Ys.firstBuild && qs.size > 0 ? null : Ys.key;
        return Ps.has(ss) ? {
          id: ss,
          active: as,
          note: bs,
          state: "open",
          unlockedBy: null
        } : {
          id: ss,
          active: as,
          note: bs,
          state: "locked",
          unlockedBy: Ks(ss)
        }
      }))
    }
    const ks = "plotsJournalChanged";
    class xs {
      constructor(ss, Ms) {
        this.api = ss, this.placement = Ms, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.mz(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ss => {
          this.placement.start(ss), (0, bs.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(as, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      BX(ss) {
        let [, Ms, qs] = ss;
        this.pages = Is(Ms, qs), Ws.l.ez(ks, this.pages, !0)
      }
      openFromServer(ss) {
        let [, Ms] = ss;
        this.openRequested = Ms, this.iX()
      }
      iX() {
        const ss = this.openRequested;
        null === ss || gs.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, os.p)() || (0, Zs.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ss, (0, bs.A)()))
      }
      mz(ss) {
        this.reported.has(ss) || (this.reported.add(ss), this.api.sendMessageToServer(as, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ss
        }))
      }
    }
    var Ls = qs(1552);
    const Ts = "KeyJ";

    function ls(ss) {
      let {
        journal: Ms
      } = ss;
      const qs = (0, vs.i)(ks, Ms.getPages()),
        {
          isTouchScreen: Ps
        } = (0, gs.p)(["isTouchScreen"]),
        {
          t: as
        } = (0, zs.H)(),
        Fs = (0, Ys.useContext)(Qs),
        Xs = null !== qs;
      return (0, Ys.useEffect)((() => Xs ? (0, Bs.e)(Ts) : void 0), [Xs]), (0, Gs.e)((ss => Xs && ss.code === Ts && !ss.repeat && !(0, Zs.isTypingInInput)()), (ss => {
        (0, os._)(ss, !0, bs.A)
      })), null === qs ? null : (0, Ls.jsx)(Os.g, {
        placement: "topRight",
        children: (0, Ls.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Ls.jsxs)("button", {
            ref: Fs.journalRef,
            type: "button",
            className: ds()("PlotsJournalButton SmallTextBold", {
              Touch: Ps
            }),
            onClick: bs.A,
            children: [(0, Ls.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Ls.jsx)(Ds.b, {
                itemName: "Book",
                amount: 0
              })
            }), as("plotsGame:journalButton"), !Ps && (0, Ls.jsx)(ts.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Ts
            }), "openJournal" === Fs.hint && (0, Ls.jsx)(is.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var As = qs(11282);
    const fs = [0, 90, 180, 270],
      Rs = /^(meta\|rot\d)\|([lrud]+)$/,
      ys = "nesw",
      Cs = /^meta\|([nesw]*)\|?(Stacked)?$/,
      es = function(ss) {
        const Ms = new WeakMap;
        return (qs, Ps) => {
          let as = Ms.get(qs);
          return void 0 === as && (as = ss(qs, Ps), Ms.set(qs, as)), as
        }
      }((ss => new hs(ss)));
    class hs {
      constructor(ss) {
        this.blockMetadata = ss, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Ms = new Set(Object.keys(ss).map((Ms => ss[Ms].id)));
        Ms.add(0), this.maxBlockId = Math.max(...Ms)
      }
      static
      for (ss) {
        return es(ss)
      }
      getBlockIdMapping(ss, Ms) {
        const qs = this.getBlockIdMappingKey(ss, Ms);
        let Ps = this.blockIdMappings.get(qs);
        return void 0 === Ps && fs.includes(ss) && (Ps = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ss, Ms), this.blockIdMappings.set(qs, Ps)), Ps
      }
      turnBlockId(ss, Ms, qs) {
        return this.mapBlockId(this.blockMetadata[ss], Ms, this.getRotationMapping(Ms, qs), qs)
      }
      getBlockIdMappingKey(ss, Ms) {
        return `r${ss}|m${Number(Ms)}`
      }
      createBlockIdMapping(ss, Ms, qs, Ps) {
        const as = new Uint16Array(Ms + 1),
          Ys = this.getRotationMapping(qs, Ps);
        for (const bs in ss) {
          const Ms = ss[bs];
          as[Ms.id] = this.mapBlockId(Ms, qs, Ys, Ps)
        }
        return as
      }
      getRotationMapping(ss, Ms) {
        const qs = Math.round(ss / 90),
          Ps = new Uint8Array(4);
        for (let as = 0; as < 4; as++) Ps[as] = (4 + as - qs) % 4;
        if (Ms) {
          let ss = Ps[0];
          Ps[0] = Ps[1], Ps[1] = ss, ss = Ps[2], Ps[2] = Ps[3], Ps[3] = ss
        }
        return Ps
      }
      mapBlockId(ss, Ms, qs, Ps) {
        var as;
        const {
          blockMetadata: Ys
        } = this, bs = Math.round(Ms / 90), {
          id: gs,
          meta: vs
        } = ss, {
          rot: Fs,
          rootName: zs,
          metaStr: Xs
        } = vs;
        let ds;
        const [, os, Bs] = null !== (as = Cs.exec(Xs)) && void 0 !== as ? as : [];
        if (void 0 !== os) {
          var Os, is;
          ds = null !== (Os = null === (is = Ys[`${zs}|meta|${[ys.split("").filter(((ss,Ms)=>os.split("").some((ss=>{const qs=ys.indexOf(ss);return((Ps?3-qs:qs)+bs)%4===Ms})))).join(""),Bs].filter(Boolean).join("|")}`]) || void 0 === is ? void 0 : is.id) && void 0 !== Os ? Os : gs
        } else if (null === Fs) ds = gs;
        else {
          var Ds, ts;
          const ss = qs[Fs - 1] + 1;
          let Ms = Xs.replace(`rot${Fs}`, `rot${ss}`);
          Ps && vs.stairsCorner && (Ms = Ms.replace(/(Left|Right)$/, (ss => "Left" === ss ? "Right" : "Left"))), Ps && "Chest" === zs && (Ms = Ms.replace(/\|(left|right)$/, ((ss, Ms) => "left" === Ms ? "|right" : "|left")));
          const as = Rs.exec(Ms);
          if (Ps && null !== as) {
            const ss = "lrud".split("").filter((ss => as[2].includes("l" === ss ? "r" : "r" === ss ? "l" : ss)));
            Ms = `${as[1]}|${ss.join("")}`
          }
          const bs = `${zs}|${Ms}`;
          if (ds = null !== (Ds = null === (ts = Ys[bs]) || void 0 === ts ? void 0 : ts.id) && void 0 !== Ds ? Ds : null, null === ds) {
            const ss = Ys[zs];
            ds = ss.rootMetaDesc === bs ? ss.id : gs
          }
        }
        return ds
      }
    }

    function Ns(ss, Ms, qs) {
      let {
        xRotationMappedOrigin: Ps,
        shouldSwapXZ: as
      } = qs;
      const Ys = as ? Ms : ss;
      return null === Ps ? Ys : Ps - Ys
    }

    function us(ss, Ms, qs) {
      let {
        zRotationMappedOrigin: Ps,
        shouldSwapXZ: as
      } = qs;
      const Ys = as ? ss : Ms;
      return null === Ps ? Ys : Ps - Ys
    }
    const Vs = {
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
      ws = new Map;

    function rs(ss, Ms) {
      const qs = `${ss}|${Ms}`;
      let Ps = ws.get(qs);
      if (void 0 === Ps) {
        const {
          size: as,
          palette: Ys,
          layers: bs
        } = Vs[ss], gs = 90 === Ms || 270 === Ms, [vs, Fs] = gs ? [as[2], as[0]] : [as[0], as[2]], zs = function(ss, Ms, qs) {
          let Ps = null,
            as = null,
            Ys = !1;
          switch (ss) {
            case 0:
              break;
            case 90:
              Ps = Ms - 1, Ys = !0;
              break;
            case 180:
              Ps = Ms - 1, as = qs - 1;
              break;
            case 270:
              as = qs - 1, Ys = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ss}`)
          }
          return {
            xRotationMappedOrigin: Ps,
            zRotationMappedOrigin: as,
            shouldSwapXZ: Ys
          }
        }(Ms, vs, Fs), Xs = hs.for(As.i), ds = Ys.map((ss => (0, As.g)(Xs.turnBlockId((0, As.m)(ss), Ms, !1)))), os = [];
        bs.forEach(((ss, Ms) => {
          ss.split(" ").forEach(((ss, qs) => {
            for (let Ps = 0; Ps < ss.length; Ps++)
              if ("." !== ss[Ps]) {
                const as = [Ns(Ps, qs, zs), Ms, us(Ps, qs, zs)];
                os.push({
                  offset: as,
                  block: ds[ss.charCodeAt(Ps) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Ps = {
          size: [vs, as[1], Fs],
          cells: os
        }, ws.set(qs, Ps)
      }
      return Ps
    }
    const ms = "plotsBuildProgressChanged",
      sM = new Map;

    function MM(ss, Ms, qs) {
      let Ps = 0,
        as = 0;
      return function(ss) {
        let Ms = sM.get(ss);
        if (void 0 === Ms) {
          const Ps = [];
          for (const {
              offset: Ms
            }
            of rs(ss, 0).cells) {
            var qs;
            Ps[Ms[1]] = (null !== (qs = Ps[Ms[1]]) && void 0 !== qs ? qs : 0) + 1
          }
          Ms = Ps, sM.set(ss, Ms)
        }
        return Ms
      }(ss).forEach(((ss, qs) => {
        Ps += ss, qs > Ms && (as += ss)
      })), {
        id: ss,
        filled: Ps - as - qs,
        total: Ps
      }
    }
    class qM {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ss) {
        this.shown = ss, this.topOpen = 0, null === ss && this.ez(null)
      }
      update(ss, Ms, qs) {
        const Ps = this.shown;
        null !== Ps && (ss >= Ms && (this.topOpen = qs), this.ez(MM(Ps.id, Ms - Ps.y, ss >= Ms ? qs : this.topOpen + qs)))
      }
      ez(ss) {
        const Ms = this.progress;
        (null === ss || void 0 === ss ? void 0 : ss.id) === (null === Ms || void 0 === Ms ? void 0 : Ms.id) && (null === ss || void 0 === ss ? void 0 : ss.filled) === (null === Ms || void 0 === Ms ? void 0 : Ms.filled) && (null === ss || void 0 === ss ? void 0 : ss.total) === (null === Ms || void 0 === Ms ? void 0 : Ms.total) || (this.progress = ss, Ws.l.ez(ms, ss, !0))
      }
    }
    const PM = "plotsPlotChanged",
      aM = "plotsGuideChanged",
      YM = "plotsGuideDone";
    class bM {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ss) {
        this.plot = ss, Ws.l.ez(PM, ss, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ss) {
        this.guide = ss, Ws.l.ez(aM, ss, !0)
      }
      receiveGuideDone() {
        Ws.l.ez(YM, void 0, !0)
      }
    }
    var gM = qs(1534),
      vM = qs(41610),
      FM = qs(39869),
      zM = qs(1812);

    function XM(ss) {
      let {
        onSkip: Ms,
        className: qs
      } = ss;
      const {
        t: Ps
      } = (0, zs.H)();
      return (0, Ls.jsx)("button", {
        type: "button",
        className: ds()("PlotsGuideSkipButton", qs),
        ...(0, zM.h)(Ms, "pointerup"),
        children: Ps("tutorial:skip")
      })
    }

    function dM(ss) {
      let {
        target: Ms,
        placement: qs,
        spotlight: Ps = null,
        children: as
      } = ss;
      const {
        t: bs
      } = (0, zs.H)(), gs = (0, Ys.useRef)(Ms);
      return gs.current = Ms, (0, gM.r)("popup", gs, null === Ps ? null : Ps.onSkip, null !== Ps, null, "controller:menusSkipTutorial"), (0, Ls.jsxs)(FM.f, {
        target: Ms,
        placement: qs,
        className: ds()("PlotsGuideBubble", {
          Passive: null === Ps
        }),
        spotlight: null !== Ps,
        spotlightMargin: 30,
        children: [(0, Ls.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Ls.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: vM,
            alt: "",
            draggable: !1
          }), (0, Ls.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: bs("plotsGame:maverickName")
          }), null !== Ps && (0, Ls.jsx)(XM, {
            onSkip: Ps.onSkip
          })]
        }), (0, Ls.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: as
        })]
      })
    }

    function oM(ss) {
      let {
        className: Ms,
        icon: qs,
        title: Ps,
        children: as
      } = ss;
      return (0, Ls.jsxs)("div", {
        className: ds()("PlotsCard", Ms),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Ls.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Ls.jsx)(is.c, {
            name: qs
          })
        }), (0, Ls.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Ls.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Ps
          }), as]
        })]
      })
    }

    function BM(ss) {
      let {
        progress: Ms,
        goal: qs
      } = ss;
      const Ps = Math.min(Ms, qs);
      return (0, Ls.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Ls.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": qs,
          "aria-valuenow": Ps,
          children: (0, Ls.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Ps/qs})`
            }
          })
        }), (0, Ls.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Ps, "/", qs]
        })]
      })
    }

    function OM(ss) {
      let {
        progress: Ms,
        guide: qs
      } = ss;
      const {
        t: Ps
      } = (0, zs.H)(), {
        isTouchScreen: as
      } = (0, gs.p)(["isTouchScreen"]), Ys = Ms.filled < 5;
      return (0, Ls.jsxs)(Ls.Fragment, {
        children: [(Ys || Ms.total - Ms.filled <= 5) && (0, Ls.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Ls.jsx)("div", {
            ref: qs.bindHand,
            className: "PlotsGuideHand",
            children: (0, Ls.jsx)(is.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Ls.jsx)(Os.g, {
          placement: "bottom",
          children: (0, Ls.jsxs)(oM, {
            icon: "hammer",
            title: Ps(ps(Ms.id).displayName.translationKey),
            children: [Ys && (0, Ls.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: as ? Ps("plotsGame:guideBuildTouch") : JM(Ps)
            }), (0, Ls.jsx)(BM, {
              progress: Ms.filled,
              goal: Ms.total
            })]
          })
        })]
      })
    }

    function JM(ss) {
      const Ms = Fs.z["alt-fire"][0];
      return "Mouse3" === Ms ? ss("plotsGame:guideBuildRightClick") : ss("plotsGame:guideBuildKeys", {
        key: (0, Fs.q)(Ms)
      })
    }

    function iM() {
      return (0, Ls.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Ls.jsx)(is.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var DM = qs(1567),
      tM = qs(4107),
      GM = qs(41539),
      ZM = qs(41471),
      UM = qs(41220),
      QM = qs(39914),
      WM = qs(11318),
      EM = qs(11333),
      cM = qs(450),
      SM = qs(40851);
    const pM = new Map([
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
      HM = [...QM.e.blockRemoveActionRoots, ...UM.b, ...WM.j, "Board", "Code Block", "Custom Lobby Block"],
      KM = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let nM = null;

    function IM() {
      return nM ??= function() {
        const ss = kM(),
          Ms = Math.max(...ss.map((ss => As.i[ss].id))) + 1,
          qs = new Int32Array(Ms),
          Ps = new Int32Array(Ms),
          as = new Uint8Array(Ms).fill(1),
          Ys = new Uint8Array(Ms),
          bs = new Uint8Array(Ms),
          gs = new Array(Ms).fill("Air"),
          vs = new Map,
          Fs = ss => {
            let Ms = vs.get(ss);
            return void 0 === Ms && (Ms = vs.size + 1, vs.set(ss, Ms)), Ms
          },
          zs = new Set(HM);
        for (const ds of ss) {
          var Xs;
          const {
            id: ss,
            meta: Ms,
            altActionable: vs,
            canBePlacedOver: os
          } = As.i[ds];
          qs[ss] = Fs(xM(ds));
          const Bs = Ms.stairsCorner;
          if (null === Bs) Ps[ss] = qs[ss];
          else {
            const qs = Bs.endsWith("Right");
            Ps[ss] = Fs(`${Ms.rootName}|rot${qs?Ms.rot%4+1:Ms.rot}|${Ms.halfblockPlacement}|${Bs.replace("Right","Left")}`)
          }
          as[ss] = os ? 1 : 0, Ys[ss] = vs || null !== Ms.open || ds in SM.c || zs.has(Ms.rootName) || void 0 !== (0, UM.f)(Ms.rootName) ? 1 : 0;
          const {
            rootName: Os
          } = Ms;
          bs[ss] = null !== Ms.open || UM.b.includes(Os) || Os.includes("Bookshelf") || Os.includes("Mailbox") ? 1 : 0, gs[ss] = null !== (Xs = (0, ZM.c)(ss)) && void 0 !== Xs ? Xs : Os
        }
        return {
          kinds: qs,
          shapes: Ps,
          empty: as,
          inUse: Ys,
          ownAltActionMessage: bs,
          placingItems: gs
        }
      }(), nM
    }

    function kM() {
      return Object.keys(As.i).filter((ss => As.i[ss].name === ss))
    }

    function xM(ss) {
      var Ms;
      const qs = As.i[ss],
        {
          rootName: Ps,
          rot: as
        } = qs.meta,
        [, ...Ys] = (null !== (Ms = qs.rootMetaDesc) && void 0 !== Ms ? Ms : ss).split("|"),
        bs = Ys.filter((ss => !("meta" === ss || KM.test(ss) || (0, EM.w)(qs) && /^[nesw]+$/.test(ss) || WM.j.includes(Ps) && /^[lrud]+$/.test(ss) || cM.D.includes(Ps) && /^(left|right)$/.test(ss))));
      return [Ps, ...bs].map((ss => "fenceGate" === qs.model && ss === `rot${as}` ? "rot" + ((as - 1) % 2 + 1) : ss)).join("|")
    }

    function LM(ss, Ms) {
      const {
        kinds: qs,
        shapes: Ps
      } = IM();
      return qs[ss] === qs[Ms] || Ps[ss] === Ps[Ms]
    }

    function TM(ss) {
      return 1 === IM().empty[ss]
    }

    function lM(ss) {
      return IM().placingItems[ss]
    }

    function AM(ss) {
      return pM.get(As.i[ss].meta.rootName)
    }
    var fM = qs(42751),
      RM = qs(902);
    class yM {
      constructor(ss) {
        this.api = ss, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ss) {
        const Ms = RM.f.bX;
        this.chunks = [];
        for (let qs = 0; qs < ss.length; qs += 3) {
          const Ps = Math.floor(ss[qs] / Ms),
            as = Math.floor(ss[qs + 1] / Ms),
            Ys = Math.floor(ss[qs + 2] / Ms);
          this.watches(Ps, as, Ys) || this.chunks.push(Ps, as, Ys)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ss = performance.now();
        if (ss - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ss;
        let Ms = !1;
        for (let qs = 0; qs < this.chunks.length; qs += 3) {
          const ss = this.api.getChunkVersion(this.chunks[qs], this.chunks[qs + 1], this.chunks[qs + 2]);
          this.versions[qs / 3] !== ss && (this.versions[qs / 3] = ss, Ms = !0)
        }
        return Ms
      }
      watches(ss, Ms, qs) {
        for (let Ps = 0; Ps < this.chunks.length; Ps += 3)
          if (this.chunks[Ps] === ss && this.chunks[Ps + 1] === Ms && this.chunks[Ps + 2] === qs) return !0;
        return !1
      }
    }
    var CM = qs(42744);

    function eM(ss, Ms, qs, Ps, as) {
      if (!ss.isBlockInLoadedChunk(Ms, Ps - 6, qs) || !ss.isBlockInLoadedChunk(Ms, Ps + 6 + as, qs) || !ss.canModifyBlockAt(Ms, Ps, qs)) return NaN;
      let Ys = Ps - 1;
      if (0 !== ss.getBlockId(Ms, Ys, qs)) {
        for (; Ys < Ps + 6 && 0 !== ss.getBlockId(Ms, Ys + 1, qs);) Ys++;
        return Ys
      }
      for (; Ys > Ps - 6;)
        if (Ys--, 0 !== ss.getBlockId(Ms, Ys, qs)) return Ys;
      return NaN
    }

    function hM(ss, Ms, qs, Ps, as) {
      let Ys = 0;
      for (let bs = Ps + 1; bs <= Ps + as; bs++) 0 !== ss.getBlockId(Ms, bs, qs) && Ys++;
      return Ys
    }

    function NM(ss) {
      const Ms = new Map;
      for (const bs of ss) {
        var qs;
        if (Number.isNaN(bs)) return null;
        Ms.set(bs, (null !== (qs = Ms.get(bs)) && void 0 !== qs ? qs : 0) + 1)
      }
      let Ps = NaN,
        as = 0;
      for (const [bs, gs] of Ms)(gs > as || gs === as && bs < Ps) && (Ps = bs, as = gs);
      let Ys = 0;
      for (const bs of ss) Ys += Math.abs(bs - Ps);
      return Ys
    }

    function uM(ss, Ms, qs, Ps) {
      const {
        eye: as,
        forward: Ys,
        tanHalfFovX: bs,
        tanHalfFovY: gs
      } = ss, [vs, Fs] = function(ss) {
        let [Ms, qs, Ps] = ss;
        const as = Math.hypot(Ms, Ps),
          [Ys, bs] = [Ps / as, -Ms / as];
        return [
          [Ys, 0, bs],
          [qs * bs, Ps * Ys - Ms * bs, -qs * Ys]
        ]
      }(Ys), [zs, Xs] = [Ms * bs, qs * gs], ds = Ys[0] + zs * vs[0] + Xs * Fs[0], os = Ys[1] + Xs * Fs[1], Bs = Ys[2] + zs * vs[2] + Xs * Fs[2], Os = (Ps - as[1]) / os;
      return Os > 0 && Os < 1 / 0 ? [as[0] + Os * ds, as[2] + Os * Bs] : null
    }
    const VM = "plotsBlueprintPlacementChanged",
      wM = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class rM {
      constructor(ss, Ms) {
        this.api = ss, this.localPlayerId = Ms, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ss => {
          var Ms, qs, Ps, Ys;
          const bs = null !== (Ms = null === (qs = this.placing) || void 0 === qs ? void 0 : qs.rotation) && void 0 !== Ms ? Ms : 0,
            {
              size: gs
            } = rs(ss, bs),
            vs = this.api.wG(this.localPlayerId),
            [Fs, zs] = null !== (Ps = null !== (Ys = function(ss, Ms, qs, Ps) {
              const [as, Ys, bs] = Ms, [gs, vs, Fs] = [Math.floor(qs[0]), Math.floor(qs[1]), Math.floor(qs[2])], zs = 6 + Math.max(as, bs) / 2, [Xs, ds] = [Math.ceil(zs + as / 2), Math.ceil(zs + bs / 2)], [os, Bs] = [gs - Xs, Fs - ds], [Os, is] = [2 * Xs + 1, 2 * ds + 1], Ds = new Float64Array(Os * is), ts = new Uint16Array(Os * is);
              for (let Ws = 0; Ws < Os; Ws++)
                for (let Ms = 0; Ms < is; Ms++) {
                  const qs = eM(ss, os + Ws, Bs + Ms, vs, Ys);
                  Ds[Ws * is + Ms] = qs, Number.isNaN(qs) || (ts[Ws * is + Ms] = hM(ss, os + Ws, Bs + Ms, qs, Ys))
                }
              const Gs = Math.hypot(Ps[0], Ps[2]),
                Zs = [];
              let Us = null,
                Qs = 1 / 0;
              for (let Ws = 0; Ws + as <= Os; Ws++)
                for (let ss = 0; ss + bs <= is; ss++) {
                  const [Ms, Ys] = [os + Ws, Bs + ss], [vs, Xs] = [Ms + as / 2 - qs[0], Ys + bs / 2 - qs[2]], ds = Math.hypot(vs, Xs);
                  if (ds > zs || gs >= Ms - 2 && gs < Ms + as + 2 && Fs >= Ys - 2 && Fs < Ys + bs + 2) continue;
                  Zs.length = 0;
                  let Os = 0;
                  for (let qs = 0; qs < as; qs++)
                    for (let Ms = 0; Ms < bs; Ms++) Zs.push(Ds[(Ws + qs) * is + ss + Ms]), Os += ts[(Ws + qs) * is + ss + Ms];
                  const Es = NM(Zs);
                  if (null === Es) continue;
                  const cs = ds + 3 * (Es + Os) + (1 - (0 === Gs ? 1 : (vs * Ps[0] + Xs * Ps[2]) / (ds * Gs))) / 2 * 6;
                  cs < Qs && (Qs = cs, Us = [Ms, Ys])
                }
              return Us
            }(this.api, gs, vs, this.camera.forward)) && void 0 !== Ys ? Ys : this.cornerOnTarget(gs)) && void 0 !== Ps ? Ps : [Math.floor(vs[0]) + 2, Math.floor(vs[2])];
          this.placing = {
            id: ss,
            rotation: bs,
            corner: [Fs, this.playerLevel(), zs],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(as, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ss,
            rotation: Ms,
            corner: qs
          } = this.placing, as = Ps[(Ps.indexOf(Ms) + 1) % Ps.length], [Ys, , bs] = rs(ss, Ms).size, [gs, , vs] = rs(ss, as).size;
          this.moveTo(qs[0] + Math.floor(Ys / 2) - Math.floor(gs / 2), qs[2] + Math.floor(bs / 2) - Math.floor(vs / 2), as)
        }, this.hoverAt = (ss, Ms) => {
          this.placing.hover = [ss, Ms], this.moveCentreTo(this.camera, ss, Ms)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ss, Ms) => {
          const qs = this.placing,
            {
              eye: Ps,
              forward: as,
              tanHalfFovX: Ys,
              tanHalfFovY: bs
            } = this.camera,
            gs = {
              eye: [Ps[0], Ps[1], Ps[2]],
              forward: [as[0], as[1], as[2]],
              tanHalfFovX: Ys,
              tanHalfFovY: bs
            },
            vs = qs.corner[1],
            Fs = uM(gs, ss, Ms, vs);
          qs.hover = null, qs.drag = Fs && {
            view: gs,
            ground: Fs,
            corner: [qs.corner[0], qs.corner[2]],
            level: vs
          }
        }, this.dragTo = (ss, Ms) => {
          const qs = this.placing.drag,
            Ps = qs && uM(qs.view, ss, Ms, qs.level);
          null !== qs && null !== Ps && this.moveTo(qs.corner[0] + Math.round(Ps[0] - qs.ground[0]), qs.corner[1] + Math.round(Ps[1] - qs.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ss = this.view;
          ss.waiting || (ss.blocked ? this.ez({
            ...ss,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ss = this.placing,
            {
              id: Ms,
              rotation: qs,
              corner: Ps
            } = ss;
          this.api.sendMessageToServer(as, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Ms,
            plotsCornerX: Ps[0],
            plotsCornerY: Ps[1],
            plotsCornerZ: Ps[2],
            plotsRotation: qs
          }), ss.sent = {
            atMs: performance.now(),
            corner: [...Ps],
            rotation: qs,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(as, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new yM(ss), this.meshes = new CM.p(ss)
      }
      getView() {
        return this.view
      }
      iX() {
        const ss = this.placing;
        null !== ss && (null !== ss.sent && !ss.sent.timedOut && performance.now() - ss.sent.atMs > GM.b ? (ss.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ss) || this.chunkWatch.changed() || this.view.settled !== jM(ss, this.view.blocked)) && this.update())
      }
      afterRender(ss) {
        ! function(ss, Ms) {
          for (let qs = 0; qs < 3; qs++) Ms.eye[qs] = ss.cameraPosition[qs], Ms.forward[qs] = ss.cameraDirection[qs];
          Ms.tanHalfFovX = ss.tanHalfFovX, Ms.tanHalfFovY = ss.tanHalfFovY
        }(ss, this.camera);
        const Ms = this.placing;
        null !== Ms && null !== Ms.hover && this.moveCentreTo(this.camera, Ms.hover[0], Ms.hover[1])
      }
      BX(ss) {
        const Ms = this.placing;
        if (null === Ms || null === Ms.sent || "active" !== ss[0]) return;
        const {
          sent: qs
        } = Ms, [, Ps, as, Ys, bs, gs, vs] = ss;
        as && Ps === Ms.id && vs === qs.rotation && Ys === qs.corner[0] && bs === qs.corner[1] && gs === qs.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ss) {
        let [Ms, , qs] = ss;
        const Ps = this.api.getTargetedBlock();
        if (null === Ps) return null;
        const [as, , Ys] = Ps.position;
        return [as - Math.floor(Ms / 2), Ys - Math.floor(qs / 2)]
      }
      playerLevel() {
        var ss;
        const [Ms, qs, Ps] = this.api.wG(this.localPlayerId);
        if (null !== (ss = this.api.getLocalPlayerMovement()) && void 0 !== ss && ss.onGround) return Math.ceil(qs - .01);
        const [as, Ys, bs] = [Math.floor(Ms), Math.floor(qs), Math.floor(Ps)];
        for (let gs = Ys; gs >= Ys - 2; gs--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(as, gs, bs))) return gs + 1;
        return Ys
      }
      followPlayerLevel(ss) {
        if (mM(ss)) return !1;
        const Ms = this.playerLevel();
        return Ms !== ss.corner[1] && (ss.corner[1] = Ms, !0)
      }
      moveCentreTo(ss, Ms, qs) {
        const Ps = this.placing,
          as = uM(ss, Ms, qs, Ps.corner[1]);
        if (null !== as) {
          const [ss, , Ms] = rs(Ps.id, Ps.rotation).size;
          this.moveTo(Math.round(as[0] - ss / 2), Math.round(as[1] - Ms / 2))
        }
      }
      moveTo(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Ps = this.placing;
        if (mM(Ps)) return;
        const [as, Ys, bs] = Ps.corner;
        if (this.centreOnPlot(as, bs) && !this.centreOnPlot(ss, Ms, qs))
          if (this.centreOnPlot(ss, bs, qs)) Ms = bs;
          else {
            if (!this.centreOnPlot(as, Ms, qs)) return;
            ss = as
          } ss === as && Ms === bs && qs === Ps.rotation || (Ps.rotation = qs, Ps.corner = [ss, Ys, Ms], Ps.moved = !0, Ps.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ss, Ms) {
        let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Ps,
          corner: as
        } = this.placing, [Ys, , bs] = rs(Ps, qs).size;
        return this.api.canModifyBlockAt(ss + Math.floor(Ys / 2), as[1], Ms + Math.floor(bs / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.ez(null)
      }
      update() {
        const {
          id: ss,
          rotation: Ms,
          corner: qs,
          refusals: Ps
        } = this.placing, as = new CM.m, Ys = [];
        let bs = !1,
          gs = 0;
        for (const {
            offset: Xs,
            block: ds
          }
          of rs(ss, Ms).cells) {
          const [ss, Ms, Ps] = [qs[0] + Xs[0], qs[1] + Xs[1], qs[2] + Xs[2]];
          Ys.push(ss, Ms, Ps);
          const vs = !this.api.canModifyBlockAt(ss, Ms, Ps),
            Fs = this.api.getBlockId(ss, Ms, Ps),
            zs = !TM(Fs) && !LM(this.api.blockNameToBlockId(ds), Fs);
          bs ||= vs, gs += zs ? 1 : 0, vs || zs ? as.add(ss, Ms, Ps, CM.f, CM.d) : as.add(ss, Ms, Ps, AM(ds), wM, (0, fM.d)(ds))
        }
        this.chunkWatch.watch(Ys), this.meshes.show(as.toArray());
        const vs = this.view,
          Fs = mM(this.placing),
          zs = jM(this.placing, bs);
        (null === vs || void 0 === vs ? void 0 : vs.id) === ss && vs.blocked === bs && vs.toClear === gs && vs.waiting === Fs && vs.refusals === Ps && vs.settled === zs || this.ez({
          id: ss,
          blocked: bs,
          toClear: gs,
          waiting: Fs,
          refusals: Ps,
          settled: zs
        })
      }
      ez(ss) {
        this.view = ss, Ws.l.ez(VM, ss, !0)
      }
    }

    function jM(ss, Ms) {
      let {
        moved: qs,
        stillSinceMs: Ps
      } = ss;
      return !Ms && performance.now() - Ps >= (qs ? 1500 : 6e3)
    }

    function mM(ss) {
      let {
        sent: Ms
      } = ss;
      return null !== Ms && !Ms.timedOut
    }
    var sq = qs(5881);
    class Mq {
      constructor(ss) {
        this.placement = ss, this.press = null
      }
      down(ss) {
        if (null !== this.press) return !1;
        const {
          id: Ms,
          mouse: qs,
          x: Ps,
          y: as,
          atMs: Ys
        } = ss;
        return this.press = {
          id: Ms,
          mouse: qs,
          x: Ps,
          y: as,
          atMs: Ys,
          moved: !1
        }, qs || this.placement.beginDrag(ss.ndcX, ss.ndcY), !0
      }
      move(ss) {
        const Ms = this.press;
        null !== Ms && Ms.id === ss.id && (Ms.moved ||= Math.hypot(ss.x - Ms.x, ss.y - Ms.y) > 8), ss.mouse ? this.placement.hoverAt(ss.ndcX, ss.ndcY) : (null === Ms || void 0 === Ms ? void 0 : Ms.id) === ss.id && this.placement.dragTo(ss.ndcX, ss.ndcY)
      }
      up(ss) {
        const Ms = this.press;
        (null === Ms || void 0 === Ms ? void 0 : Ms.id) === ss.id && (this.move(ss), this.end(), !Ms.moved && (Ms.mouse || ss.atMs - Ms.atMs <= 250) && this.placement.tap())
      }
      cancel(ss) {
        var Ms;
        (null === (Ms = this.press) || void 0 === Ms ? void 0 : Ms.id) === ss && this.end()
      }
      leave(ss) {
        let {
          id: Ms,
          mouse: qs
        } = ss;
        qs && this.placement.endHover(), this.cancel(Ms)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const qq = "PlotsPlacementLayer";

    function Pq(ss) {
      let {
        placement: Ms
      } = ss;
      return null === (0, vs.i)(VM, Ms.getView()) ? null : (0, Ls.jsx)(aq, {
        placement: Ms
      })
    }

    function aq(ss) {
      let {
        placement: Ms
      } = ss;
      (0, sq.c)(!0, !0, qq);
      const qs = (0, Ys.useMemo)((() => new Mq(Ms)), [Ms]);
      return (0, Ls.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ss => {
          "mouse" === ss.pointerType && 0 !== ss.button || !qs.down(Yq(ss)) || ss.currentTarget.setPointerCapture(ss.pointerId)
        },
        onPointerMove: ss => {
          qs.move(Yq(ss))
        },
        onPointerUp: ss => {
          qs.up(Yq(ss))
        },
        onPointerCancel: ss => {
          qs.cancel(ss.pointerId)
        },
        onLostPointerCapture: ss => {
          qs.cancel(ss.pointerId)
        },
        onPointerLeave: ss => {
          qs.leave(Yq(ss))
        },
        "aria-hidden": !0
      })
    }

    function Yq(ss) {
      const {
        left: Ms,
        top: qs,
        width: Ps,
        height: as
      } = ss.currentTarget.getBoundingClientRect();
      return {
        id: ss.pointerId,
        mouse: "mouse" === ss.pointerType,
        x: ss.clientX,
        y: ss.clientY,
        ndcX: (ss.clientX - Ms) / Ps * 2 - 1,
        ndcY: 1 - (ss.clientY - qs) / as * 2,
        atMs: ss.timeStamp
      }
    }

    function bq() {
      return (0, DM.q)().some((ss => ss !== DM.d && ss !== qq))
    }
    const gq = 2500;

    function vq(ss) {
      let {
        hud: Ms,
        guide: qs,
        tracker: Ps,
        placement: as,
        children: bs
      } = ss;
      const {
        t: Xs
      } = (0, zs.H)(), {
        isTouchScreen: ds
      } = (0, gs.p)(["isTouchScreen"]), os = (0, vs.i)(aM, Ms.getGuide()), Bs = (0, vs.i)(PM, Ms.getPlot()), Os = (0, vs.i)(ms, Ps.get()), is = function(ss) {
        const {
          openInGameMenuName: Ms,
          openEverythingMenuName: qs,
          loadingOverlayVisible: Ps
        } = (0, gs.p)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), as = (0, tM.c)(), [bs, Fs] = (0, Ys.useState)(bq);
        (0, Ys.useEffect)((() => {
          const ss = () => {
            Fs(bq())
          };
          ss();
          const Ms = (0, DM.n)(ss),
            qs = (0, DM.l)(ss);
          return () => {
            Ms(), qs()
          }
        }), []);
        const zs = (0, vs.i)(VM, ss.getView()),
          Xs = "clientGame" === Ms;
        return {
          hudHidden: as || Ps,
          journalOpen: Xs,
          covered: bs || null !== qs || null !== Ms && !Xs,
          placing: null === zs ? null : zs.settled ? "placeBuild" : "placeSpot"
        }
      }(as), Ds = function(ss, Ms, qs) {
        return "none" === ss[0] || qs.hudHidden || qs.journalOpen || qs.covered ? null : null !== qs.placing ? qs.placing : null !== Ms ? "build" : "choose" === ss[1] ? "openJournal" : null
      }(os, null === Os ? null : Os.id, is), ts = function() {
        const [ss, Ms] = (0, Ys.useState)(null), [qs, Ps] = (0, Ys.useState)(!1);
        return (0, vs.f)(YM, (() => {
          Ms(performance.now())
        })), (0, Ys.useEffect)((() => {
          if (null === ss) return;
          const Ms = window.setTimeout((() => {
              Ps(!0)
            }), gq),
            qs = window.setTimeout((() => {
              Ps(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Ms), window.clearTimeout(qs)
          }
        }), [ss]), qs
      }() && !is.hudHidden && !is.covered && !is.journalOpen && null === is.placing, [Gs, Zs] = (0, Ys.useState)(!1);
      (0, Ys.useEffect)((() => {
        is.journalOpen && Zs(!0)
      }), [is.journalOpen]);
      const [Us, Ws] = (0, Ys.useState)(null), [Es, cs] = (0, Ys.useState)(null), [Ss, ps] = (0, Ys.useState)(null), Hs = (0, Ys.useMemo)((() => ({
        hint: Ds,
        journalRef: Ws,
        placementCardRef: cs,
        buildRef: ps
      })), [Ds]), Ks = "plot" === Bs[0] && "own" === Bs[5], ns = ds && !Gs && Ks ? {
        onSkip: qs.skip
      } : null;
      return (0, Ls.jsxs)(Qs.Provider, {
        value: Hs,
        children: [bs, "openJournal" === Ds && null !== Us && (0, Ls.jsx)(dM, {
          target: Us,
          placement: "left",
          spotlight: ns,
          children: ds ? Xs("plotsGame:guideOpenJournal") : Xs("plotsGame:guideOpenJournalKeys", {
            key: (0, Fs.q)(Ts)
          })
        }), "placeSpot" === Ds && null !== Es && (0, Ls.jsxs)(Ls.Fragment, {
          children: [ds && (0, Ls.jsx)(iM, {}), (0, Ls.jsx)(dM, {
            target: Es,
            placement: "top",
            children: Xs(ds ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Ds && null !== Ss && null !== Es && (0, Ls.jsx)(dM, {
          target: ds ? Ss : Es,
          placement: "top",
          children: Xs(ds ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Ds && null !== Os && (0, Ls.jsx)(OM, {
          progress: Os,
          guide: qs
        }), ts && null !== Us && (0, Ls.jsx)(dM, {
          target: Us,
          placement: "left",
          children: Xs("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Fq = qs(41551),
      zq = qs(41553);
    class Xq {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.nextCell = qs, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ss => {
          this.hand = ss
        }
      }
      afterRender(ss) {
        const Ms = this.hand;
        if (null === Ms) return;
        const qs = this.nextCell.get();
        if (null === qs) return void(0, Fq.g)(Ms, !0);
        const Ps = (0, zq.d)(Ms, ss, this.api.getPositionView(this.localPlayerId), qs, 1, 40);
        null !== Ps && (0, Fq.e)(Ms, Math.round(100 * Ps.x) / 100, Math.round(100 * Ps.y) / 100)
      }
    }
    var dq = qs(1785),
      oq = qs(5876),
      Bq = qs(1208);
    const Oq = {
        farm_hut: qs.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: qs.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: qs.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: qs.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: qs.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: qs.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: qs.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: qs.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: qs.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: qs.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: qs.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: qs.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Jq = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      iq = ["market_stand", "rusticHome_tent", "farm_hut"].map((ss => ({
        id: ss,
        blocks: rs(ss, 0).cells.length
      }))).sort(((ss, Ms) => ss.blocks - Ms.blocks)).map(((ss, Ms) => ({
        ...ss,
        effortKey: Jq[Ms]
      })));

    function Dq(ss) {
      let {
        onBuild: Ms
      } = ss;
      const {
        t: qs
      } = (0, zs.H)();
      return (0, Ls.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Ls.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Ls.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: qs("plotsGame:guidePickTitle")
          }), (0, Ls.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Ls.jsx)("img", {
              src: vM,
              alt: "",
              draggable: !1
            }), qs("plotsGame:guidePickNote")]
          }), (0, Ls.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: iq.map((ss => {
              let {
                id: Ps,
                blocks: as,
                effortKey: Ys
              } = ss;
              return (0, Ls.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Ls.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Ms(Ps)
                  },
                  children: (0, Ls.jsx)("img", {
                    src: Oq[Ps],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Ls.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Ls.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Ls.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: qs(ps(Ps).displayName.translationKey)
                    }), (0, Ls.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: qs(Ys)
                    }), (0, Ls.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: qs("plotsGame:journalBlocks", {
                        blocks: String(as)
                      })
                    })]
                  }), (0, Ls.jsx)(dq.j, {
                    onClick: () => {
                      Ms(Ps)
                    },
                    children: qs("plotsGame:placementBuild")
                  })]
                })]
              }, Ps)
            }))
          })]
        })
      })
    }

    function tq(ss) {
      let {
        direction: Ms,
        disabled: qs,
        onTurn: Ps
      } = ss;
      const {
        t: as
      } = (0, zs.H)();
      return (0, Ls.jsx)("div", {
        className: ds()("PlotsJournalArrow", Ms),
        children: (0, Ls.jsx)(dq.c, {
          disabled: qs,
          ariaLabel: as("Forward" === Ms ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Ps(Ms)
          },
          children: (0, Ls.jsx)(is.c, {
            name: "angle-up"
          })
        })
      })
    }
    var Gq = qs(10885);
    const Zq = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Uq(ss) {
      let {
        page: Ms,
        building: qs,
        onBuild: Ps,
        onPutAway: as
      } = ss;
      const {
        t: Ys
      } = (0, zs.H)(), {
        displayName: bs,
        tier: gs
      } = ps(Ms.id), vs = rs(Ms.id, 0).cells.length, Fs = "locked" === Ms.state, Xs = qs ? dq.c : dq.j;
      return (0, Ls.jsxs)("article", {
        className: ds()("PlotsJournalPage", {
          Locked: Fs
        }),
        children: [(0, Ls.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Ys(bs.translationKey)
        }), (0, Ls.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Ys(Zq[gs]), " \xb7 ", Ys("plotsGame:journalBlocks", {
            blocks: String(vs)
          })]
        }), (0, Ls.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Ss.map((ss => (0, Ls.jsx)("img", {
            className: ds()({
              Shown: ss === Ms.id
            }),
            src: Oq[ss],
            alt: "",
            draggable: !1
          }, ss))), "completed" === Ms.state && (0, Ls.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Ys("plotsGame:journalBuilt")
          }), Fs && (0, Ls.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Ls.jsx)(is.c, {
              name: "lock"
            })
          })]
        }), null !== Ms.note && (0, Ls.jsx)("p", {
          className: "PlotsJournalNote",
          children: Ys(Ms.note)
        }), (0, Ls.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Ms.state && (0, Ls.jsx)("p", {
            className: "PlotsJournalHint",
            children: Ys("plotsGame:journalLocked", {
              name: Ys(ps(Ms.unlockedBy).displayName.translationKey)
            })
          }), Ms.active && (0, Ls.jsxs)(Ls.Fragment, {
            children: [(0, Ls.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Ys("plotsGame:journalBuilding")
            }), (0, Ls.jsx)(dq.d, {
              onClick: as,
              children: Ys("plotsGame:journalPutAway")
            })]
          }), !Fs && !Ms.active && (0, Ls.jsx)(Xs, {
            onClick: () => {
              Ps(Ms.id)
            },
            children: Ys("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Qq(ss) {
      let {
        className: Ms,
        page: qs,
        hidden: Ps,
        building: as,
        journal: bs
      } = ss;
      const gs = (0, Ys.useRef)(null);
      return (0, Gq.e)(gs, Ps), (0, Ls.jsxs)("div", {
        ref: gs,
        className: ds()("PlotsJournalSide", Ms),
        children: [void 0 !== qs && (0, Ls.jsx)(Uq, {
          page: qs,
          building: as,
          onBuild: bs.build,
          onPutAway: bs.putAway
        }), void 0 === qs && (0, Ls.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Wq = qs(2326);

    function Eq(ss) {
      return Math.cos((0, Wq.j)(ss))
    }

    function cq(ss) {
      return (0, Wq.C)(Math.acos(cM.e.clamp(ss, -1, 1)))
    }

    function Sq(ss, Ms, qs, Ps, as) {
      const Ys = Math.abs(Ms - ss),
        bs = (0, Wq.C)(as / (qs * Math.abs(Math.sin((0, Wq.j)(ss))))),
        gs = 450 * Math.min(1, Ys / Ps),
        vs = bs > 0 ? 3 * Ys / bs : 1 / 0;
      return Math.round(Math.max(120, Math.min(gs, vs)))
    }
    class pq {
      constructor() {
        this.samples = []
      }
      add(ss, Ms) {
        for (this.samples.push({
            x: ss,
            at: Ms
          }); Ms - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ss = this.samples[0],
          Ms = this.samples[this.samples.length - 1];
        return Ms.at > ss.at ? (Ms.x - ss.x) / (Ms.at - ss.at) : 0
      }
    }
    var Hq = qs(4925);

    function Kq(ss) {
      return cq(new DOMMatrixReadOnly(getComputedStyle(ss).transform).m11)
    }

    function nq(ss, Ms) {
      ss.style.transform = `rotateY(${-Ms}deg)`, ss.classList.add("Turning")
    }

    function Iq(ss, Ms, qs) {
      const [Ps, as] = (0, Ys.useState)(qs), bs = (0, Ys.useRef)(null), gs = (0, Ys.useRef)(null), vs = (0, Ys.useRef)({
        Forward: null,
        Back: null
      }), Fs = Ms ? 2 : 1, zs = Ms ? 180 : 90, Xs = Ps - Ps % Fs, ds = Xs > 0, os = Xs + Fs < ss, Bs = (0, Ys.useCallback)((() => {
        const ss = gs.current;
        return null === ss ? Xs : (gs.current = null, ss.animation.cancel(), (Ms = vs.current[ss.direction]).style.transform = "", Ms.classList.remove("Turning"), null === ss.next ? Xs : (as(ss.next), ss.next));
        var Ms
      }), [Xs]), Os = (0, Ys.useCallback)(((ss, Ms, qs, Ps) => {
        const as = vs.current[ss],
          Ys = Kq(as),
          bs = Ms === ("Forward" === ss) ? zs : 0;
        nq(as, bs);
        const Xs = as.animate([{
          transform: `rotateY(${-Ys}deg)`
        }, {
          transform: `rotateY(${-bs}deg)`
        }], {
          duration: (0, Hq.d)() ? 0 : Sq(Ys, bs, as.offsetWidth, zs, bs > Ys ? -qs : qs),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        gs.current = {
          direction: ss,
          animation: Xs,
          next: Ms ? Ps + ("Forward" === ss ? Fs : -Fs) : null
        }, Xs.onfinish = () => {
          var ss;
          (null === (ss = gs.current) || void 0 === ss ? void 0 : ss.animation) === Xs && Bs()
        }
      }), [Fs, zs, Bs]), is = (0, Ys.useCallback)((Ms => {
        if (null !== bs.current) return;
        const qs = Bs();
        ("Forward" === Ms ? qs + Fs < ss : qs > 0) && Os(Ms, !0, 0, qs)
      }), [Bs, Os, Fs, ss]);
      (0, Ys.useEffect)((() => () => {
        var ss;
        null === (ss = gs.current) || void 0 === ss || ss.animation.cancel()
      }), []), (0, Ys.useEffect)((() => {
        const ss = ss => {
          var Ms;
          ss.pointerId !== (null === (Ms = bs.current) || void 0 === Ms ? void 0 : Ms.pointerId) || bs.current.following || (bs.current = null)
        };
        return window.addEventListener("pointerup", ss), () => {
          window.removeEventListener("pointerup", ss)
        }
      }), []);
      const Ds = (ss, Ms, qs) => {
          const Ps = function(ss, Ms, qs, Ps) {
            return (ss < 0 ? qs : Ps) ? cM.e.clampAbs(ss, Ms) : Math.sign(ss) * Ms * (1 - 1 / (.55 * Math.abs(ss) / Ms + 1))
          }(ss.base + qs, Fs * ss.width, os, ds);
          return "Forward" === Ms ? Math.min(Ps, 0) : Math.max(Ps, 0)
        },
        ts = (ss, Ms) => {
          const qs = bs.current;
          if (bs.current = null, null === qs.direction) return;
          qs.speed.add(ss, Ms);
          const Ps = qs.speed.get(),
            as = Ds(qs, qs.direction, ss - qs.x);
          Os(qs.direction, null !== function(ss, Ms, qs, Ps, as) {
            if (Math.abs(Ms) >= .3 ? Math.sign(Ms) !== Math.sign(ss) : Math.abs(ss) < .5 * qs) return null;
            const Ys = ss < 0 ? "Forward" : "Back";
            return ("Forward" === Ys ? Ps : as) ? Ys : null
          }(as, Ps, Fs * qs.width, os, ds), Ps, Xs)
        },
        Gs = {
          onPointerDown: ss => {
            var Ms;
            if (!ss.isPrimary || 0 !== ss.button || null !== gs.current && null !== ss.target.closest("button")) return;
            const qs = new pq;
            qs.add(ss.clientX, ss.timeStamp);
            const Ps = vs.current.Forward.offsetWidth,
              as = gs.current;
            gs.current = null;
            let Ys = 0;
            if (null !== as) {
              const Ms = vs.current[as.direction],
                qs = Kq(Ms);
              as.animation.cancel(), nq(Ms, qs), Ys = function(ss, Ms, qs, Ps) {
                return (ss < 0 ? qs : Ps) ? ss : Math.sign(ss) * Ms * (1 / (1 - Math.min(Math.abs(ss) / Ms, .99)) - 1) / .55
              }(function(ss, Ms, qs, Ps) {
                return qs * (Eq(Ms) - Eq("Forward" === ss ? 0 : Ps))
              }(as.direction, qs, Ps, zs), Fs * Ps, os, ds), ss.currentTarget.setPointerCapture(ss.pointerId)
            }
            bs.current = {
              pointerId: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              base: Ys,
              width: Ps,
              following: null !== as,
              direction: null !== (Ms = null === as || void 0 === as ? void 0 : as.direction) && void 0 !== Ms ? Ms : null,
              speed: qs
            }
          },
          onPointerMove: ss => {
            const Ms = bs.current;
            if (null === Ms || ss.pointerId !== Ms.pointerId) return;
            if (0 === ss.buttons) return void ts(ss.clientX, ss.timeStamp);
            const qs = ss.clientX - Ms.x;
            !Ms.following && function(ss, Ms) {
              return Math.abs(ss) > 8 && Math.abs(ss) > Math.abs(Ms)
            }(qs, ss.clientY - Ms.y) && (Ms.following = !0, Ms.direction = qs < 0 ? "Forward" : "Back", ss.currentTarget.setPointerCapture(ss.pointerId)), null !== Ms.direction && (Ms.speed.add(ss.clientX, ss.timeStamp), nq(vs.current[Ms.direction], function(ss, Ms, qs, Ps) {
              const as = qs * Eq("Forward" === ss ? 0 : Ps) + Ms;
              return cM.e.clamp(cq(as / qs), 0, Ps)
            }(Ms.direction, Ds(Ms, Ms.direction, qs), Ms.width, zs)))
          },
          onPointerUp: ss => {
            var Ms;
            ss.pointerId === (null === (Ms = bs.current) || void 0 === Ms ? void 0 : Ms.pointerId) && ts(ss.clientX, ss.timeStamp)
          },
          onPointerCancel: ss => {
            const Ms = bs.current;
            ss.pointerId === (null === Ms || void 0 === Ms ? void 0 : Ms.pointerId) && (bs.current = null, null !== Ms.direction && Os(Ms.direction, !1, 0, Xs))
          }
        };
      return {
        first: Xs,
        step: Fs,
        canGoBack: ds,
        canGoForward: os,
        turnPage: is,
        leaves: vs,
        pagesHandlers: Gs
      }
    }

    function kq(ss, Ms) {
      return ss > Ms && ss >= 600
    }

    function xq(ss) {
      let {
        journal: Ms,
        hud: qs,
        guide: Ps
      } = ss;
      const {
        t: as
      } = (0, zs.H)(), gs = (0, vs.i)(ks, Ms.getPages()), Fs = (0, vs.i)(aM, qs.getGuide()), Xs = gs.find((ss => ss.active)), os = (Bs = Fs, Os = void 0 === Xs ? null : Xs.id, "active" === Bs[0] && null === Os);
      var Bs, Os;
      const is = (0, Bq.p)(kq),
        {
          first: Ds,
          step: ts,
          canGoBack: Us,
          canGoForward: Qs,
          turnPage: Ws,
          leaves: Es,
          pagesHandlers: cs
        } = Iq(gs.length, is, (() => function(ss) {
          const Ms = ss.findIndex((ss => ss.active));
          return -1 !== Ms ? Ms : Math.max(0, ss.findIndex((ss => "open" === ss.state)))
        }(gs)));
      (0, Ys.useEffect)((() => {
        Ms.onOpened()
      }), [Ms]), (0, Gs.e)((ss => !os && ("ArrowLeft" === ss.code || "ArrowRight" === ss.code) && !(0, Zs.isTypingInInput)()), (ss => {
        ss.stopPropagation(), Ws("ArrowLeft" === ss.code ? "Back" : "Forward")
      }));
      const Ss = void 0 !== Xs,
        ps = (ss, qs, Ps) => (0, Ls.jsx)(Qq, {
          className: ss,
          page: qs >= 0 && qs < gs.length ? gs[qs] : void 0,
          hidden: Ps,
          building: Ss,
          journal: Ms
        });
      return (0, Ls.jsx)(oq.b, {
        close: bs.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Ls.jsxs)("section", {
          className: ds()("PlotsJournal", {
            Spread: is
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": as("plotsGame:journalTitle"),
          children: [(0, Ls.jsx)(dq.f, {
            className: "PlotsJournalClose",
            onClick: bs.o
          }), "active" === Fs[0] && (0, Ls.jsx)(XM, {
            className: "PlotsJournalGuideSkip",
            onSkip: Ps.skip
          }), os && (0, Ls.jsx)(Dq, {
            onBuild: Ms.build
          }), !os && (0, Ls.jsx)(tq, {
            direction: "Back",
            disabled: !Us,
            onTurn: Ws
          }), (0, Ls.jsx)("div", {
            hidden: os,
            className: "PlotsJournalBookPages",
            ...cs,
            children: (0, Ls.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [is && ps("Left", Ds - 2, !0), ps("Right", Ds + 2 * ts - 1, !0), (0, Ls.jsxs)("div", {
                ref: ss => {
                  Es.current.Back = ss
                },
                className: "PlotsJournalLeaf Back",
                children: [ps("Recto", Ds - 1, !0), is && ps("Verso", Ds, !1)]
              }), (0, Ls.jsxs)("div", {
                ref: ss => {
                  Es.current.Forward = ss
                },
                className: "PlotsJournalLeaf Forward",
                children: [ps("Recto", Ds + ts - 1, !1), is && ps("Verso", Ds + ts, !0)]
              })]
            })
          }), !os && (0, Ls.jsx)(tq, {
            direction: "Forward",
            disabled: !Qs,
            onTurn: Ws
          })]
        })
      })
    }

    function Lq(ss, Ms, qs, Ps, as) {
      const Ys = Math.hypot(...Ms.dir);
      if (!Number.isFinite(Ys) || 0 === Ys) return -1;
      const {
        from: bs,
        reach: gs,
        solid: vs
      } = Ms, Fs = [Ms.dir[0] / Ys, Ms.dir[1] / Ys, Ms.dir[2] / Ys], zs = null === vs ? gs : Math.min(gs, function(ss, Ms, qs) {
        const Ps = Tq(ss, Ms, qs);
        if (Ps !== 1 / 0) return Ps;
        return (qs[0] + .5 - ss[0]) * Ms[0] + (qs[1] + .5 - ss[1]) * Ms[1] + (qs[2] + .5 - ss[2]) * Ms[2]
      }(bs, Fs, vs) + .75);
      let Xs = -1,
        ds = 1 / 0,
        os = 1 / 0;
      for (let Bs = 0; Bs < ss.length; Bs += 4) {
        const Ms = [ss[Bs], ss[Bs + 1], ss[Bs + 2]],
          Ys = as(Bs) ? gs : zs;
        let vs = -1,
          Os = Tq(bs, Fs, Ms);
        if (Os > Ys) {
          const ss = [Ms[0] + .5 - bs[0], Ms[1] + .5 - bs[1], Ms[2] + .5 - bs[2]];
          if (Os = ss[0] * Fs[0] + ss[1] * Fs[1] + ss[2] * Fs[2], Os <= 0 || Os > Ys) continue;
          if (vs = Math.hypot(ss[0] - Os * Fs[0], ss[1] - Os * Fs[1], ss[2] - Os * Fs[2]), vs > .7 || !Ps(Bs)) continue
        }(vs < ds || vs === ds && Os < os) && qs(Bs) && (Xs = Bs, ds = vs, os = Os)
      }
      return Xs
    }

    function Tq(ss, Ms, qs) {
      let Ps = 0,
        as = 1 / 0;
      for (let Ys = 0; Ys < 3; Ys++) {
        const bs = qs[Ys] - ss[Ys];
        if (0 === Ms[Ys]) {
          if (bs > 0 || bs + 1 < 0) return 1 / 0;
          continue
        }
        const gs = bs / Ms[Ys],
          vs = (bs + 1) / Ms[Ys];
        Ps = Math.max(Ps, Math.min(gs, vs)), as = Math.min(as, Math.max(gs, vs))
      }
      return Ps <= as ? Ps : 1 / 0
    }
    var lq = qs(39882),
      Aq = qs(41097),
      fq = qs(41571);
    const Rq = [1, 1, 1];
    class yq {
      constructor(ss) {
        this.api = ss, this.meshes = null, this.shown = null
      }
      show(ss) {
        if (!(0, lq.c)(ss, this.shown))
          if (this.shown = null === ss ? null : [ss[0], ss[1], ss[2]], null !== this.meshes)
            for (const Ms of this.meshes) this.api.setGameMesh(Ms, null === ss ? {
              visible: !1
            } : {
              anchor: ss,
              visible: !0
            });
          else if (null !== ss) {
          const Ms = [Aq.d, Aq.d, Aq.d, 0, 0, 0];
          this.meshes = [this.build([Ms], Aq.f, ss), this.build((0, Aq.b)(), Aq.k, ss)]
        }
      }
      dispose() {
        for (const Ms of null !== (ss = this.meshes) && void 0 !== ss ? ss : []) {
          var ss;
          this.api.disposeGameMesh(Ms)
        }
        this.meshes = null, this.shown = null
      }
      build(ss, Ms, qs) {
        return (0, fq.o)(this.api, ss, {
          rgb: Rq,
          alpha: Ms,
          onTop: !0
        }, qs)
      }
    }

    function Cq(ss, Ms) {
      const qs = RM.f.oi / 2;
      return ss[0] < Ms[0] + qs && ss[0] + 1 > Ms[0] - qs && ss[1] < Ms[1] + RM.f.Bi && ss[1] + 1 > Ms[1] && ss[2] < Ms[2] + qs && ss[2] + 1 > Ms[2] - qs
    }

    function eq(ss, Ms) {
      return ss.getClientOption(Ms, "blockReach") + 1
    }
    class hq {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.foreseen = qs, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ss) {
        this.cells = ss
      }
      playerMoved() {
        return Nq(this.api.getPositionView(this.localPlayerId)).some(((ss, Ms) => ss !== this.playerCells[Ms]))
      }
      Jo(ss) {
        const Ms = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Nq(Ms)), this.next = this.pickFrom(null === ss ? [Ms[0], Ms[1] + 1, Ms[2]] : (0, lq.b)(ss), (() => !1)), this.next
      }
      pickFrom(ss, Ms) {
        const qs = this.api.getPositionView(this.localPlayerId),
          Ps = [qs[0], qs[1] + RM.f.Bi * RM.f.playerEyeToHeightRatio, qs[2]],
          as = eq(this.api, this.localPlayerId),
          {
            cells: Ys
          } = this,
          bs = ss => [Ys[ss], Ys[ss + 1], Ys[ss + 2]],
          gs = function(ss, Ms, qs, Ps, as, Ys) {
            let bs = -1,
              gs = -1,
              vs = 1 / 0;
            for (let Fs = 0; Fs < ss.length; Fs += Ms) {
              const Ms = (Ys(Fs) ? 2 : 0) + (Ps(Fs) ? 1 : 0);
              if (Ms < gs || as(Fs)) continue;
              const zs = (ss[Fs] + .5 - qs[0]) ** 2 + (ss[Fs + 1] + .5 - qs[1]) ** 2 + (ss[Fs + 2] + .5 - qs[2]) ** 2;
              (Ms > gs || zs < vs) && (bs = Fs, gs = Ms, vs = zs)
            }
            return bs
          }(Ys, 4, ss, (ss => 1 === Ys[ss + 3]), (ss => {
            const Ps = bs(ss);
            return Cq(Ps, qs) || this.foreseen.has(Ps.join()) || Ms(Ps)
          }), (ss => function(ss, Ms, qs) {
            return (Ms[0] + .5 - ss[0]) ** 2 + (Ms[1] + .5 - ss[1]) ** 2 + (Ms[2] + .5 - ss[2]) ** 2 <= qs ** 2
          }(Ps, bs(ss), as)));
        return -1 === gs ? null : bs(gs)
      }
    }

    function Nq(ss) {
      let [Ms, qs, Ps] = ss;
      const as = RM.f.oi / 2;
      return [Math.floor(Ms), Math.floor(qs), Math.floor(Ps), Math.floor(Ms - as), Math.floor(Ms + as), Math.floor(qs + RM.f.Bi), Math.floor(Ps - as), Math.floor(Ps + as)]
    }
    class uq {
      constructor(ss, Ms, qs) {
        this.api = ss, this.localPlayerId = Ms, this.pickNext = qs, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ss) {
        const [Ms, , qs] = ss.cameraDirection, Ps = Math.hypot(Ms, qs);
        Ps > .001 && (this.heading = [Ms / Ps, qs / Ps])
      }
      tapped(ss, Ms, qs) {
        const Ps = eq(this.api, this.localPlayerId),
          {
            origin: as,
            direction: Ys
          } = this.api.getActionRay(),
          bs = [...as],
          gs = [
            [bs, [bs[0] + Ys[0] * Ps, bs[1] + Ys[1] * Ps, bs[2] + Ys[2] * Ps]]
          ];
        null !== ss && gs.push([bs, (0, lq.b)(ss)]), this.tap = {
          lines: gs,
          next: Ms,
          ms: qs
        }
      }
      filled(ss, Ms) {
        this.tap = null, this.turnFrom(ss, Ms), this.retry(Ms)
      }
      arrived(ss, Ms) {
        const {
          tap: qs
        } = this;
        if (null === qs || Ms - qs.ms > 1500) return null;
        const Ps = (0, lq.b)(ss);
        return (0, lq.c)(qs.next, ss) || qs.lines.some((ss => {
          let [Ms, qs] = ss;
          return function(ss, Ms, qs) {
            const Ps = [qs[0] - Ms[0], qs[1] - Ms[1], qs[2] - Ms[2]],
              as = [ss[0] - Ms[0], ss[1] - Ms[1], ss[2] - Ms[2]],
              Ys = Ps[0] ** 2 + Ps[1] ** 2 + Ps[2] ** 2,
              bs = 0 === Ys ? 0 : Math.min(1, Math.max(0, (as[0] * Ps[0] + as[1] * Ps[1] + as[2] * Ps[2]) / Ys));
            return Math.hypot(as[0] - Ps[0] * bs, as[1] - Ps[1] * bs, as[2] - Ps[2] * bs)
          }(Ps, Ms, qs) <= .9
        })) ? (this.tap = null, this.turnFrom(ss, Ms), qs.ms) : null
      }
      turnFrom(ss, Ms) {
        this.pending = {
          from: ss,
          ms: Ms,
          turnMs: Math.max(50, Math.min(250, Ms - this.lastFillMs))
        }, this.lastFillMs = Ms
      }
      retry(ss) {
        const {
          pending: Ms
        } = this;
        if (null === Ms) return;
        if (ss - Ms.ms > 1500) return void(this.pending = null);
        const qs = this.pickNext((0, lq.b)(Ms.from), (ss => (0, lq.c)(ss, Ms.from)));
        if (null === qs) return;
        this.pending = null;
        const {
          turning: Ps
        } = this;
        if (null !== Ps && ss < Ps.endMs && (0, lq.c)(Ps.to, qs)) return;
        const as = this.api.getActionRay().origin,
          Ys = [qs[0] + .5 - as[0], qs[1] + .5 - as[1], qs[2] + .5 - as[2]],
          bs = Math.hypot(Ys[0], Ys[2]);
        if (bs < .3) {
          const ss = Math.max(bs, .001);
          Ys[0] = this.heading[0] * ss, Ys[2] = this.heading[1] * ss
        }
        this.api.turnCamera(Ys, Ms.turnMs), this.turning = {
          to: qs,
          endMs: ss + Ms.turnMs
        }
      }
    }
    class Vq {
      constructor(ss, Ms, qs, Ps) {
        this.api = ss, this.localPlayerId = Ms, this.juice = qs, this.tracker = Ps, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new yM(ss), this.meshes = new CM.p(ss), this.outline = new yq(ss), this.nextCell = new hq(ss, Ms, this.foreseen), this.turn = new uq(ss, Ms, ((ss, Ms) => this.nextCell.pickFrom(ss, Ms)))
      }
      BX(ss) {
        const Ms = "active" === ss[0] ? `${ss[1]}|${ss[3]}|${ss[4]}|${ss[5]}|${ss[6]}` : "";
        if ("active" !== ss[0]) "built" === ss[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , qs, Ps, as, Ys] = ss;
          Ms !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = qs) : qs === this.layerY ? this.burstUnlisted(Ps) : qs > this.layerY && this.finishLayer(qs), this.layerY = qs, this.layerCells.has(qs) || this.layerCells.set(qs, Ps.filter(wq)), this.ghostCells = Ps, this.palette = as, this.occupiedCells = Ys
        }
        Ms !== this.blueprint && (this.tracker.show("active" === ss[0] && ss[2] ? {
          id: ss[1],
          y: ss[4]
        } : null), this.blueprint = Ms, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ss => this.api.blockNameToBlockId(ss))), this.chunkWatch.watch([...this.ghostCells.filter(wq), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ss) {
        this.burstUnlisted([]), ss > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ss)
      }
      iX() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ss = performance.now();
        let Ms = !1;
        for (const [Ps, as] of this.foreseen) {
          var qs;
          if (ss - as > 1e3) this.foreseen.delete(Ps), Ms = !0, (null === (qs = this.lastFilled) || void 0 === qs ? void 0 : qs.join()) === Ps && (this.lastFilled = this.lastSeenFilled)
        }(Ms || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ss) {
        const Ms = new Set;
        for (let as = 0; as < ss.length; as += 4) Ms.add(`${ss[as]},${ss[as+1]},${ss[as+2]}`);
        const qs = [],
          {
            ghostCells: Ps
          } = this;
        for (let as = 0; as < Ps.length; as += 4) {
          const ss = `${Ps[as]},${Ps[as+1]},${Ps[as+2]}`;
          !Ms.has(ss) && this.open.delete(ss) && qs.push(this.filledCell(as))
        }
        this.burst(qs)
      }
      refresh() {
        const {
          ghostCells: ss,
          palette: Ms,
          occupiedCells: qs
        } = this, Ps = new CM.m, as = new Set, Ys = [], bs = [];
        let gs = 0;
        for (let vs = 0; vs < ss.length; vs += 4) {
          const [qs, Fs, zs, Xs] = [ss[vs], ss[vs + 1], ss[vs + 2], ss[vs + 3]], ds = this.api.getBlockId(qs, Fs, zs), os = `${qs},${Fs},${zs}`, Bs = LM(this.blockIds[Xs], ds);
          !Bs && TM(ds) ? Ps.add(qs, Fs, zs, AM(Ms[Xs]), CM.i, (0, fM.d)(Ms[Xs])) : Bs ? this.open.has(os) && Ys.push(this.filledCell(vs)) : Ps.add(qs, Fs, zs, CM.f, CM.d), Bs || gs++, !Bs && this.api.isBlockInLoadedChunk(qs, Fs, zs) && (as.add(os), bs.push(qs, Fs, zs, TM(ds) ? 0 : 1))
        }
        this.open = as, this.nextCell.setCells(bs), this.tracker.update(this.layerY, this.topLayerY, gs);
        for (let vs = 0; vs < qs.length; vs += 3) {
          const [ss, Ms, as] = [qs[vs], qs[vs + 1], qs[vs + 2]];
          TM(this.api.getBlockId(ss, Ms, as)) || Ps.add(ss, Ms, as, CM.f, CM.d)
        }
        this.meshes.show(Ps.toArray()), this.burst(Ys), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ss) {
        const Ms = performance.now(),
          qs = [];
        for (const [as, Ys, bs] of ss) {
          const ss = [as, Ys, bs];
          this.lastSeenFilled = ss, this.foreseen.delete(ss.join()) || qs.push(ss)
        }
        const Ps = this.isHolding(Ms);
        for (const as of qs) {
          if (this.lastFilled = as, Ps && this.pressFilled) {
            this.turn.filled(as, Ms);
            continue
          }
          const ss = this.turn.arrived(as, Ms);
          if (null !== ss) {
            this.pressFilled = Ps;
            for (const [Ms, qs] of this.foreseen) qs <= ss && this.foreseen.delete(Ms)
          }
        }
        this.juice.filled(ss)
      }
      showNext() {
        var ss;
        this.outline.show(null !== (ss = this.aimed) && void 0 !== ss ? ss : this.nextCell.Jo(this.lastFilled))
      }
      afterRender(ss) {
        var Ms;
        this.turn.look(ss);
        const qs = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === qs ? null : qs.position), this.outline.show(null !== (Ms = this.aimed) && void 0 !== Ms ? Ms : this.nextCell.get())
      }
      isHolding(ss) {
        return null !== this.altMs && ss - this.altMs <= 500
      }
      attemptAltAction(ss) {
        const Ms = performance.now();
        if (this.isHolding(Ms) || (this.pressFilled = !1), this.altMs = Ms, this.pressFilled) return "preventPlacement";
        const qs = this.findAimed(ss);
        if (null !== qs) return this.foreseen.set(qs.join(), Ms), this.lastFilled = qs, this.aimed = null, this.showNext(), this.turn.filled(qs, Ms), this.pressFilled = !0, "preventPlacement";
        {
          const qs = this.nextCell.get();
          null !== qs && this.turn.tapped(ss, qs, Ms)
        }
      }
      holdPressOnEntity() {
        const ss = performance.now();
        this.pressFilled && this.isHolding(ss) && (this.altMs = ss)
      }
      findAimed(ss) {
        return function(ss, Ms, qs, Ps, as, Ys, bs) {
          const gs = ss.DYs(Ms),
            vs = null === gs || null === ss.blockNameToBlockId(gs.name, !0) ? null : gs.name,
            Fs = ss.getPositionView(Ms),
            {
              origin: zs,
              direction: Xs
            } = ss.getActionRay(),
            ds = Lq(Ps, {
              from: zs,
              dir: Xs,
              reach: eq(ss, Ms),
              solid: qs
            }, (Ms => {
              const qs = [Ps[Ms], Ps[Ms + 1], Ps[Ms + 2]];
              return !LM(as[Ps[Ms + 3]], ss.getBlockId(...qs)) && !bs.has(qs.join()) && ss.isBlockInLoadedChunk(...qs) && !Cq(qs, Fs)
            }), (ss => null === vs || vs === lM(as[Ps[ss + 3]])), (ss => null !== Ys && Ps[ss] === Ys[0] && Ps[ss + 1] === Ys[1] && Ps[ss + 2] === Ys[2]));
          return -1 === ds ? null : [Ps[ds], Ps[ds + 1], Ps[ds + 2]]
        }(this.api, this.localPlayerId, ss, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ss) {
        const {
          ghostCells: Ms
        } = this, [qs, Ps, as] = AM(this.palette[Ms[ss + 3]]);
        return [Ms[ss], Ms[ss + 1], Ms[ss + 2], qs, Ps, as]
      }
    }

    function wq(ss, Ms) {
      return Ms % 4 !== 3
    }
    class rq {
      constructor(ss) {
        this.api = ss, this.sent = !1
      }
      iX() {
        this.sent || gs.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var jq = qs(3373),
      mq = qs(42266);

    function sP(ss, Ms, qs) {
      const Ps = [255 * ss, 255 * Ms, 255 * qs],
        [as, Ys, bs] = Ps.map((ss => ss + .4 * (255 - ss)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / mq.b,
        maxLifeTime: .55 / mq.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * mq.b * mq.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Ps, 1],
          maxColor: [as, Ys, bs, 1]
        }, {
          timeFraction: 1,
          minColor: [...Ps, 0],
          maxColor: [as, Ys, bs, 0]
        }],
        blendMode: jq.c.Standard
      }
    }
    const MP = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / mq.b,
      maxLifeTime: .9 / mq.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * mq.b * mq.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: jq.c.OneOne
    };
    class qP {
      constructor(ss, Ms) {
        this.api = ss, this.localPlayerId = Ms, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ss) {
        if (this.api.particlesEnabled())
          for (const [Ms, qs, Ps, as, Ys, bs] of ss.slice(0, 3)) {
            const ss = `${as},${Ys},${bs}`;
            let gs = this.chips.get(ss);
            void 0 === gs && (gs = this.api.createParticles(sP(as, Ys, bs), {
              pos: [Ms + .5, qs + .5, Ps + .5]
            }), this.chips.set(ss, gs));
            for (let Ms = 0; Ms < 8; Ms++) this.setPoint(Ms, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            gs.emitPoints([Ms + .5, qs + .5, Ps + .5], this.points, 8)
          }
      }
      layerDone(ss) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Ms = ss.length / 3;
        if (0 === Ms || !this.api.particlesEnabled()) return;
        const qs = Math.min(Ms, 48),
          [Ps, as, Ys] = [ss[0] + .5, ss[1] + 1, ss[2] + .5];
        let bs = 0;
        for (let gs = 0; gs < qs; gs++) {
          const vs = 3 * Math.floor(gs * Ms / qs);
          for (let Ms = 0; Ms < 2; Ms++) this.setPoint(bs++, ss[vs] + Math.random() - Ps, ss[vs + 1] + 1 - as, ss[vs + 2] + Math.random() - Ys, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(MP, {
          pos: [Ps, as, Ys]
        }), this.sparkles.emitPoints([Ps, as, Ys], this.points, bs)
      }
      dispose() {
        var ss;
        for (const Ms of this.chips.values()) Ms.stop();
        this.chips.clear(), null === (ss = this.sparkles) || void 0 === ss || ss.stop(), this.sparkles = null
      }
      setPoint(ss, Ms, qs, Ps, as) {
        const Ys = 4 * ss;
        this.points[Ys] = Ms, this.points[Ys + 1] = qs, this.points[Ys + 2] = Ps, this.points[Ys + 3] = as
      }
    }
    const PP = "SpecialAction1",
      aP = "KeyY",
      YP = "KeyX";

    function bP(ss) {
      let {
        placement: Ms
      } = ss;
      const qs = (0, vs.i)(VM, Ms.getView()),
        {
          t: Ps
        } = (0, zs.H)(),
        {
          isTouchScreen: as
        } = (0, gs.p)(["isTouchScreen"]),
        bs = (0, Ys.useContext)(Qs),
        Xs = null !== qs,
        Bs = Xs && !qs.blocked && !qs.waiting;
      if ((0, Gs.e)((ss => Xs && !ss.repeat && !(0, Zs.isTypingInInput)() && !(0, os.p)() && !as), (ss => {
          const qs = function(ss, Ms, qs) {
            if (ss === YP) return Ms.stop;
            if (ss === aP) return qs ? Ms.build : vP;
            return Fs.z[PP].includes(ss) ? Ms.rotate : null
          }(ss.code, Ms, Bs);
          null !== qs && (ss.stopPropagation(), qs())
        })), !Xs) return null;
      let is = as ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return qs.blocked ? is = "plotsGame:placementOffPlot" : qs.toClear > 0 ? is = "plotsGame:placementClear" : "placeSpot" !== bs.hint && "placeBuild" !== bs.hint || (is = null), (0, Ls.jsx)(Os.g, {
        placement: "bottom",
        children: (0, Ls.jsxs)("div", {
          ref: bs.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Ls.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Ps(ps(qs.id).displayName.translationKey)
          }), null !== is && (0, Ls.jsx)("div", {
            className: ds()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: qs.refusals > 0
            }),
            children: Ps(is)
          }, qs.refusals), (0, Ls.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Ls.jsxs)(dq.c, {
              onClick: Ms.rotate,
              children: [(0, Ls.jsx)(gP, {
                noaAction: PP
              }), Ps("plotsGame:placementRotate")]
            }), (0, Ls.jsxs)(dq.J, {
              onClick: Ms.stop,
              children: [(0, Ls.jsx)(gP, {
                keyCode: YP
              }), Ps("general:cancel")]
            }), (0, Ls.jsx)("span", {
              ref: bs.buildRef,
              className: ds()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === bs.hint && Bs && as
              }),
              children: (0, Ls.jsxs)(dq.j, {
                disabled: !Bs,
                onClick: Ms.build,
                children: [(0, Ls.jsx)(gP, {
                  keyCode: aP
                }), Ps("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function gP(ss) {
      return (0, Ls.jsx)(ts.e, {
        className: "PlotsPlacementKey",
        ...ss
      })
    }

    function vP() {}
    var FP = qs(3729),
      zP = qs(36604),
      XP = qs(2431),
      dP = qs(1519);
    const oP = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function BP(ss) {
      let {
        hud: Ms
      } = ss;
      const qs = (0, vs.i)(PM, Ms.getPlot()),
        [Ps, as] = (0, Ys.useState)(null),
        bs = (0, zP.k)(Ps);
      if ("none" === qs[0]) return null;
      const [, gs, Fs, zs, Xs, os] = qs;
      return (0, Ls.jsx)("div", {
        className: ds()("PlotsPlotBannerContainer", {
          Below: bs
        }),
        children: (0, Ls.jsx)(OP, {
          plotX: gs,
          plotZ: Fs,
          ownerName: zs,
          ownerId: Xs,
          relation: os,
          plaqueRef: as
        }, `${gs},${Fs}`)
      })
    }

    function OP(ss) {
      var Ms, qs;
      let {
        plotX: Ps,
        plotZ: as,
        ownerName: Ys,
        ownerId: bs,
        relation: gs,
        plaqueRef: vs
      } = ss;
      const {
        t: Fs
      } = (0, zs.H)(), Xs = (0, XP.h)("hiddenPlayerNames"), os = (0, XP.h)("players"), Bs = null === bs ? null : null !== (Ms = null === (qs = os.byId[bs]) || void 0 === qs ? void 0 : qs.cosmetics) && void 0 !== Ms ? Ms : null, Os = Fs("plotsGame:plotBannerCoords", {
        x: Ps,
        z: as
      }), Ds = "own" === gs || null !== Ys;
      return (0, Ls.jsxs)("div", {
        ref: vs,
        className: ds()("PlotsPlotBanner", {
          Own: "own" === gs,
          Shared: "shared" === gs
        }),
        role: "status",
        children: [(0, Ls.jsxs)("span", {
          className: ds()("PlotsPlotBannerSeal", {
            Face: null !== Bs
          }),
          children: [null !== Bs && (0, Ls.jsx)(FP.c, {
            cosmetics: Bs
          }), null === Bs && (0, Ls.jsx)(is.c, {
            name: oP[gs]
          })]
        }), (0, Ls.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Ls.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === gs && Fs("plotsGame:plotBannerYours"), "own" !== gs && null !== Ys && Fs("plotsGame:plotBannerOwner", {
              name: (0, dP.d)(Ys, Xs)
            }), !Ds && Os]
          }), Ds && (0, Ls.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Os, "shared" === gs && (0, Ls.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Fs("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const JP = function(ss, Ms, qs, Ps) {
      let {
        localPlayerId: as
      } = Ps;
      const gs = new bM;
      let vs = null,
        Fs = null,
        zs = null,
        Xs = null,
        ds = null,
        os = null;
      const Bs = [];
      return {
        onCreate: ss => {
          vs = new qP(ss, as);
          const Ms = new qM;
          Fs = new Vq(ss, as, vs, Ms), zs = new rM(ss, as), Xs = new xs(ss, zs), ds = new Xq(ss, as, Fs.nextCell), os = new rq(ss), Bs.push((0, bs.L)((0, Ys.createElement)(vq, {
            hud: gs,
            guide: ds,
            tracker: Ms,
            placement: zs
          }, (0, Ys.createElement)(BP, {
            hud: gs
          }), (0, Ys.createElement)(ls, {
            journal: Xs
          }), (0, Ys.createElement)(Pq, {
            placement: zs
          }), (0, Ys.createElement)(bP, {
            placement: zs
          })), {
            content: (0, Ys.createElement)(xq, {
              journal: Xs,
              hud: gs,
              guide: ds
            })
          }))
        },
        iX: () => {
          os.iX(), Fs.iX(), zs.iX(), Xs.iX()
        },
        onPlayerAttemptAltAction: (ss, Ms, qs, Ps, as, Ys) => {
          if (null !== Ys) return void Fs.holdPressOnEntity();
          const bs = void 0 === Ms ? null : [Ms, qs, Ps];
          return Fs.attemptAltAction(bs)
        },
        onPlayerClickUp: () => {
          Fs.endPress()
        },
        onAfterRender: (ss, Ms) => {
          zs.afterRender(Ms), Fs.afterRender(Ms), ds.afterRender(Ms)
        },
        onClose: () => {
          for (const ss of Bs) ss();
          vs.dispose(), Fs.dispose(), zs.dispose(), vs = null, Fs = null, zs = null, Xs = null, ds = null, os = null
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          if ("plotsPlot" === ss) gs.receivePlot(Ms);
          else if ("plotsBlueprint" === ss) {
            const ss = Ms;
            Fs.BX(ss), zs.BX(ss)
          } else "plotsJournal" === ss ? Xs.BX(Ms) : "plotsJournalOpen" === ss ? Xs.openFromServer(Ms) : "plotsPreviewEnd" === ss ? zs.endFromServer() : "plotsGuide" === ss ? gs.receiveGuide(Ms) : "plotsGuideDone" === ss && gs.receiveGuideDone()
        }
      }
    }
  },
  41553: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs
    });
    var Ps = qs(41551);
    const as = 5,
      Ys = [0, 0, 0],
      bs = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function gs(ss, Ms, qs, gs, vs, Fs) {
      let [zs, Xs, ds] = gs;
      const os = (zs + .5 - qs[0]) ** 2 + (Xs - qs[1]) ** 2 + (ds + .5 - qs[2]) ** 2;
      let Bs = null;
      os <= Fs ** 2 && (Ys[0] = zs + .5, Ys[1] = Xs + vs, Ys[2] = ds + .5, Bs = Ms.projectWorldPosToViewport(Ys));
      const Os = null !== Bs && Bs.x > -as && Bs.x < 100 + as && Bs.y > -as && Bs.y < 100 + as;
      return (0, Ps.g)(ss, !Os), Os ? (bs.x = Bs.x, bs.y = Bs.y, bs.distSq = os, bs) : null
    }
  },
  42266: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      c: () => Ys
    });
    const Ps = 1 / .6,
      as = {
        kind: "smokePuff"
      };
    class Ys {
      constructor(ss, Ms, qs) {
        this.style = ss, this.capacity = Ms, this.half = qs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Ms, qs) {
        let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return qs !== this.lastFrame && (this.lastFrame = qs, this.particles || (this.particles = ss.createParticles(function(ss, Ms) {
          const [
            [qs, Ys, bs],
            [gs, vs, Fs]
          ] = ss.colours;
          return {
            texture: ss.soft ? as : "square_particle",
            capacity: Ms,
            minLifeTime: ss.life[0] / Ps,
            maxLifeTime: ss.life[1] / Ps,
            minEmitPower: ss.power[0] * Ps,
            maxEmitPower: ss.power[1] * Ps,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ps * Ps, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [qs, Ys, bs, ss.alpha],
              maxColor: [gs, vs, Fs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [qs, Ys, bs, 0],
              maxColor: [gs, vs, Fs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Ms,
          half: this.half
        })), this.particles.moveTo(Ms, this.half), this.particles.emit(Ys), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42757: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => gs,
      j: () => vs
    });
    const Ps = new Map,
      as = [];

    function Ys() {
      for (const ss of as) ss()
    }

    function bs(ss) {
      var Ms;
      return Ps.set(ss, (null !== (Ms = Ps.get(ss)) && void 0 !== Ms ? Ms : 0) + 1), Ys(), () => {
        const Ms = Ps.get(ss) - 1;
        0 === Ms ? Ps.delete(ss) : Ps.set(ss, Ms), Ys()
      }
    }

    function gs() {
      return [...Ps.keys()]
    }

    function vs(ss) {
      as.push(ss)
    }
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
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

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  39876: (ss, Ms, qs) => {
    qs.d(Ms, {
      B: () => Ts,
      F: () => ls,
      J: () => xs,
      L: () => As,
      b: () => vs,
      d: () => Hs,
      h: () => gs,
      l: () => ks,
      o: () => Ss,
      s: () => Qs,
      u: () => Is,
      v: () => ns,
      y: () => cs,
      z: () => Ls
    });
    var Ps = qs(36);
    const as = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ys = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      bs = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gs = Ys.filter((ss => "docsButton" !== ss)),
      vs = bs.filter((ss => "aiHelperButton" !== ss)),
      Fs = "codeEditorTutorials",
      zs = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Xs = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ds = null,
      os = null;
    const Bs = new Set,
      Os = new Set;
    let is = null;
    const Ds = new Set,
      ts = new Set;

    function Gs() {
      ts.forEach((ss => {
        ss()
      }))
    }

    function Zs() {
      if (!ds) {
        const ss = Ps.h.getItem(Fs);
        ds = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ss && null !== ss ? ss : {}
        }
      }
      return ds
    }

    function Us(ss) {
      const Ms = Zs();
      Ms[ss] || (ds = {
        ...Ms,
        [ss]: !0
      }, Ps.h.setItem(Fs, ds))
    }

    function Qs(ss) {
      return "docsOverview" === ss ? Ys : "aiHelperOverview" === ss ? bs : os ? as[os] : []
    }

    function Ws(ss) {
      return ("worldCodeButton" !== ss || !Zs().worldCodeIntroShown) && !Ds.has(ss)
    }

    function Es(ss) {
      var Ms;
      return (null === (Ms = is) || void 0 === Ms ? void 0 : Ms.name) === ss ? is.stepsDone : Bs
    }

    function cs(ss, Ms) {
      if (! function(ss) {
          return is ? is.name === ss : "welcome" === ss
        }(ss) || !Ws(Ms) || Es(ss).has(Ms)) return !1;
      if (is) return !0;
      const qs = zs[Ms];
      return qs ? !Zs()[qs] || Os.has(Ms) : !Zs()[Xs[ss]]
    }

    function Ss(ss) {
      var Ms;
      return null !== (Ms = Qs(ss).find((Ms => cs(ss, Ms)))) && void 0 !== Ms ? Ms : null
    }

    function ps(ss) {
      var Ms;
      Us(Xs[ss]), (null === (Ms = is) || void 0 === Ms ? void 0 : Ms.name) === ss && (is = null)
    }

    function Hs(ss) {
      const Ms = (is ? [is.name] : ["welcome", "docsOverview"]).find((Ms => Ss(Ms) === ss));
      if (!Ms) return;
      Es(Ms).add(ss);
      const qs = zs[ss];
      qs && (Us(qs), is || Os.add(ss)), null === Ss(Ms) && ps(Ms), Gs()
    }

    function Ks(ss, Ms) {
      const qs = Qs(ss),
        Ps = Es(ss);
      for (let as = qs.indexOf(Ms) - 1; as >= 0; as--)
        if (Ps.has(qs[as]) && Ws(qs[as])) return qs[as];
      return null
    }

    function ns(ss, Ms) {
      return null !== Ks(ss, Ms)
    }

    function Is(ss, Ms) {
      const qs = Ks(ss, Ms);
      qs && (Es(ss).delete(qs), Gs())
    }

    function ks(ss) {
      ps(ss), "welcome" === ss && Qs("welcome").forEach((ss => {
        const Ms = zs[ss];
        Ms && Us(Ms)
      })), Gs()
    }

    function xs(ss) {
      is = {
        name: ss,
        stepsDone: new Set
      }, Gs()
    }

    function Ls() {
      (is || 0 !== Bs.size || 0 !== Os.size) && (is = null, Bs.clear(), Os.clear(), Gs())
    }

    function Ts(ss, Ms) {
      const qs = Ms ? ss : os === ss ? null : os;
      qs !== os && (os = qs, Gs())
    }

    function ls(ss, Ms) {
      Ds.has(ss) === Ms && (Ms ? Ds.delete(ss) : Ds.add(ss), Gs())
    }

    function As(ss) {
      return ts.add(ss), () => {
        ts.delete(ss)
      }
    }
  },
  41551: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => bs,
      g: () => Ys
    });
    const Ps = new WeakMap;

    function as(ss) {
      let Ms = Ps.get(ss);
      return Ms || (Ms = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ps.set(ss, Ms)), Ms
    }

    function Ys(ss, Ms) {
      const qs = as(ss);
      qs.hidden !== Ms && (qs.hidden = Ms, ss.hidden = Ms)
    }

    function bs(ss, Ms, qs) {
      const Ps = as(ss);
      Ps.x === Ms && Ps.y === qs || (Ps.x = Ms, Ps.y = qs, ss.style.translate = `${Ms}vw ${qs}vh`)
    }
  },
  41480: (ss, Ms, qs) => {
    qs.d(Ms, {
      D: () => os,
      F: () => Qs,
      I: () => Ws,
      L: () => Us,
      O: () => Zs,
      S: () => ds,
      T: () => Os,
      U: () => Ds,
      V: () => as,
      d: () => zs,
      h: () => vs,
      l: () => Gs,
      p: () => Fs,
      r: () => gs,
      v: () => bs,
      z: () => Ys
    });
    var Ps = qs(11363);

    function as(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Ys = 2e3,
      bs = .005,
      gs = .001,
      vs = 2,
      Fs = "Fluid Tank",
      zs = "Coolant Mixer",
      Xs = 144;

    function ds(ss) {
      const Ms = ss.split("|")[0];
      return (0, Ps.k)(Ms) ? Ms === Ps.b ? "cryo" : "water" : null
    }
    const os = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Bs = 63;

    function Os(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const qs = Ms ? function(ss, Ms, qs) {
        const Ps = os.findIndex((Ps => {
          let [as, Ys, bs] = Ps;
          return as === ss && Ys === Ms && bs === qs
        }));
        return Ps < 0 ? 0 : 1 << Ps
      }(Ms[0], Ms[1], Ms[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: qs
      } : "user" === ss ? {
        kind: ss,
        faces: Bs & ~qs
      } : {
        kind: ss,
        faces: Bs
      }
    }

    function is(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function Ds(ss, Ms, qs) {
      return 0 !== (ss.faces & 1 << qs) && 0 !== (Ms.faces & 1 << (1 ^ qs)) && (is(ss.kind) || is(Ms.kind))
    }
    const ts = (ss, Ms, qs, Ps) => ({
        input: ss,
        inputAmount: Ps,
        output: Ms,
        outputAmount: qs
      }),
      Gs = {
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
          recipes: [ts("Uranium Grit", "Uranium Pellet", 1, 12), ts("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ts("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Xs,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Zs(ss, Ms) {
      return 1e3 * (null !== Ms && void 0 !== Ms ? Ms : 0) / ss.opMs
    }

    function Us(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const qs = Zs(Gs["Coolant Mixer"], Xs) * Ms;
      return ss <= 0 ? 0 : Math.ceil(ss / qs - 1e-9)
    }
    const Qs = "baf2Water",
      Ws = "baf2WaterRequest"
  },
  42751: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => bs,
      d: () => Xs
    });
    var Ps = qs(11282),
      as = qs(11313),
      Ys = qs(11331);
    const bs = [0, 0, 0, 1, 1, 1],
      gs = (0, as.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      vs = (0, as.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Fs = (0, as.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      zs = [0, 1, 2, 3].map((ss => (0, as.b)((0, as.o)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Xs(ss) {
      const {
        ZJ: Ms,
        model: qs,
        blockModel: as,
        meta: Xs
      } = Ps.i[ss];
      return void 0 !== Ms ? Ms : "CentreCross" === qs ? gs : null !== as && void 0 !== as && as.startsWith("torch") ? Xs.halfblockPlacement === Ys.c.side ? zs[Xs.rot - 1] : Xs.halfblockPlacement === Ys.c.top ? Fs : vs : bs
    }
  },
  41471: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => xs,
      c: () => Ls
    });
    var Ps = qs(11282),
      as = qs(11318);
    const Ys = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var bs = qs(11333),
      gs = qs(41275),
      vs = qs(11331);
    const Fs = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function zs(ss) {
      let [Ms, qs] = ss;
      return [-qs, Ms]
    }

    function Xs(ss, Ms) {
      return ss[0] === Ms[0] && ss[1] === Ms[1]
    }

    function ds(ss, Ms) {
      return ss[0] * Ms[0] + ss[1] * Ms[1] === 0
    }
    const os = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Bs = qs(11354);

    function Os(ss, Ms, qs, Ps, as) {
      return Ms < Bs.q || Ms >= Bs.q + Bs.u || Math.floor(ss / Bs.z) === Math.floor(Ps / Bs.z) && Math.floor(qs / Bs.z) === Math.floor(as / Bs.z)
    }
    const is = "Splitter",
      Ds = "Sorting Gate",
      ts = new Set(Bs.G),
      Gs = new Set([...Bs.G, "Belt Loader", "Fast Loader", Ds]),
      Zs = new Set(Bs.v),
      Us = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Qs(ss) {
      var Ms, qs;
      return null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.meta.rootName) && void 0 !== Ms ? Ms : ""
    }

    function Ws(ss) {
      return Qs(ss) === Bs.i && (0, Bs.R)(Ps.i[ss].name)
    }
    var Es = qs(11324),
      cs = qs(11346);
    const Ss = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function ps(ss) {
      var Ms, qs;
      const as = null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta;
      return (null === as || void 0 === as ? void 0 : as.rootName) !== cs.q ? null : {
        rot: null !== (qs = as.rot) && void 0 !== qs ? qs : 1,
        half: (0, cs.h)(as.rootName, as.metaStr)
      }
    }

    function Hs(ss, Ms, qs, Ps) {
      return ps(ss(Ms, qs, Ps))
    }

    function Ks(ss, Ms) {
      return null !== Ms ? (0, cs.e)(cs.q, ss, Ms) : 1 === ss ? cs.q : `${cs.q}|meta|rot${ss}`
    }

    function ns(ss, Ms, qs, Ps, as) {
      let {
        rot: Ys,
        half: bs
      } = as;
      const [gs, vs] = (0, cs.o)(Ys, bs), Fs = Hs(ss, Ms + gs, qs, Ps + vs);
      return null !== Fs && Fs.rot === Ys && Fs.half === cs.u[bs]
    }
    var Is = qs(41477);
    const ks = [new class {
      constructor() {
        this.reshapeOffsets = os
      }
      handles(ss) {
        var Ms;
        return "Stairs" === (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.model)
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, Ms, qs, as, Ys) {
        const bs = this.stairsOf(Ys),
          gs = this.cornerAt(ss, Ms, qs, as, bs),
          Fs = bs.half === vs.c.top ? "top" : "bot";
        return (0, Ps.m)(`${Ps.i[Ys].meta.rootName}|meta|rot${bs.rot}|${Fs}${null===gs?"":`|${gs}`}`)
      }
      stairsOf(ss) {
        const {
          rot: Ms,
          halfblockPlacement: qs
        } = Ps.i[ss].meta;
        return {
          rot: Ms,
          half: qs
        }
      }
      stairsAt(ss, Ms, qs, Ps) {
        const as = ss(Ms, qs, Ps);
        return this.handles(as) ? this.stairsOf(as) : null
      }
      cornerAt(ss, Ms, qs, Ps, as) {
        let {
          rot: Ys,
          half: bs
        } = as;
        const gs = Fs[Ys],
          vs = as => {
            let [gs, vs] = as;
            const Fs = this.stairsAt(ss, Ms + gs, qs, Ps + vs);
            return null !== Fs && Fs.rot === Ys && Fs.half === bs
          },
          os = this.stairsAt(ss, Ms + gs[0], qs, Ps + gs[1]);
        if (null !== os && os.half === bs) {
          const ss = Fs[os.rot];
          if (ds(gs, ss) && !vs([-ss[0], -ss[1]])) return Xs(ss, zs(gs)) ? "outerLeft" : "outerRight"
        }
        const Bs = this.stairsAt(ss, Ms - gs[0], qs, Ps - gs[1]);
        if (null !== Bs && Bs.half === bs) {
          const ss = Fs[Bs.rot];
          if (ds(gs, ss) && !vs(ss)) return Xs(ss, zs(gs)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ys, this.rootIds = new Set(as.j.map((ss => (0, Ps.m)(ss))))
      }
      handles(ss) {
        var Ms;
        const qs = null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta;
        return void 0 !== qs && this.rootIds.has(qs.rootId)
      }
      affects(ss) {
        return this.handles(ss)
      }
      placedBy(ss) {
        return Ps.i[ss].meta.rootName === as.o ? null : as.o
      }
      shape(ss, Ms, qs, Ys, bs) {
        const {
          rootId: gs,
          rootName: vs,
          rot: Fs
        } = Ps.i[bs].meta;
        let zs = 0;
        return as.s[Fs].forEach(((as, bs) => {
          var vs;
          let [Xs, ds, os] = as;
          const Bs = null === (vs = Ps.i[ss(Ms + Xs, qs + ds, Ys + os)]) || void 0 === vs ? void 0 : vs.meta;
          (null === Bs || void 0 === Bs ? void 0 : Bs.rootId) === gs && Bs.rot === Fs && (zs |= 1 << bs)
        })), (0, Ps.m)((0, as.i)(vs, Fs, zs))
      }
    }, ...bs.d.map((ss => new gs.d(ss))), new class {
      constructor() {
        this.reshapeOffsets = Us
      }
      handles(ss) {
        const Ms = Qs(ss);
        return ts.has(Ms) || Ms === Bs.i
      }
      affects(ss) {
        const Ms = Qs(ss);
        return Gs.has(Ms) || Zs.has(Ms) || Ms === is || Ms === Bs.i || void 0 !== Bs.d[Ms]
      }
      shape(ss, Ms, qs, as, Ys, bs) {
        const {
          rootName: gs,
          rot: vs
        } = Ps.i[Ys].meta;
        return gs === Bs.i ? bs ? Ys : function(ss, Ms, qs, as, Ys) {
          const [bs, gs] = Bs.g[Ys - 1];
          for (let vs = 1; vs <= Bs.E; vs++) {
            const [Fs, zs] = [Ms - bs * vs, as - gs * vs], Xs = ss(Fs, qs, zs);
            if (Qs(Xs) === Bs.i && Ps.i[Xs].meta.rot === Ys && Os(Ms, qs, as, Fs, zs)) return (0, Ps.m)((0, Bs.X)(Ys, !Ws(Xs)))
          }
          return (0, Ps.m)((0, Bs.X)(Ys, !1))
        }(ss, Ms, qs, as, vs) : (0, Ps.m)((0, Bs.I)(gs, vs, function(ss, Ms, qs, as, Ys) {
          const [bs, gs] = Bs.g[Ys - 1], vs = (Ys, bs) => function(ss, Ms, qs) {
            var as;
            const Ys = null === (as = Ps.i[ss]) || void 0 === as ? void 0 : as.meta;
            if (!Ys) return !1;
            const bs = Ys.rootName,
              gs = Gs.has(bs) || Ws(ss);
            if (!gs && !Zs.has(bs) && bs !== is) return !1;
            const [vs, Fs] = Bs.g[Ys.rot - 1];
            if (gs && vs === -Ms && Fs === -qs) return !0;
            if (Zs.has(bs)) return vs === Ms && Fs === qs;
            const zs = Ps.i[ss].name;
            return (bs === is ? (0, Bs.V)(zs, vs, Fs) : bs === Ds ? [(0, Bs.K)(zs, vs, Fs)] : []).some((ss => {
              let [Ps, as] = ss;
              return Ps === -Ms && as === -qs
            }))
          }(ss(Ms + Ys, qs, as + bs), Ys, bs), Fs = ss(Ms - bs, qs, as - gs), zs = Qs(Fs) === is && Ps.i[Fs].meta.rot === Ys, Xs = 1 === Bs.d[Qs(ss(Ms, qs - 1, as))] || -1 === Bs.d[Qs(ss(Ms, qs + 1, as))];
          if (Xs || zs || vs(-bs, -gs)) return null;
          const ds = vs(-gs, bs),
            os = vs(gs, -bs);
          if (ds === os) return null;
          return ds ? "turnLeft" : "turnRight"
        }(ss, Ms, qs, as, vs)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ss, this.rootId = (0, Ps.m)(cs.q)
      }
      handles(ss) {
        var Ms;
        return (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta.rootId) === this.rootId
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, Ms, qs, as, Ys, bs, gs) {
        const vs = ps(Ys);
        return bs ? (0, Ps.m)(Ks(vs.rot, this.reshapedHalf(ss, Ms, qs, as, vs))) : (0, Ps.m)(Ks(vs.rot, gs ? null : this.placedHalf(ss, Ms, qs, as, vs.rot)))
      }
      placedHalf(ss, Ms, qs, Ps, as) {
        const [Ys, bs] = Es.b[as];
        for (const [gs, vs] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Fs = Ms + vs * Ys,
            zs = Ps + vs * bs,
            Xs = Hs(ss, Fs, qs, zs);
          if (null !== Xs && Xs.rot === as && (null === Xs.half || !ns(ss, Fs, qs, zs, Xs))) return gs
        }
        return null
      }
      reshapedHalf(ss, Ms, qs, Ps, as) {
        if (null !== as.half && ns(ss, Ms, qs, Ps, as)) return as.half;
        for (const Ys of ["right", "left"]) {
          const [bs, gs] = (0, cs.o)(as.rot, Ys), vs = Hs(ss, Ms + bs, qs, Ps + gs);
          if (null !== vs && vs.rot === as.rot && vs.half === cs.u[Ys]) return Ys
        }
        return null
      }
    }, new Is.c];

    function xs(ss, Ms, qs, Ps, as) {
      let Ys = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        bs = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const gs of ks)
        if (gs.handles(as)) return gs.shape(ss, Ms, qs, Ps, as, Ys, bs);
      return as
    }

    function Ls(ss) {
      for (const Ps of ks) {
        var Ms, qs;
        if (Ps.handles(ss)) return null !== (Ms = null === (qs = Ps.placedBy) || void 0 === qs ? void 0 : qs.call(Ps, ss)) && void 0 !== Ms ? Ms : null
      }
      return null
    }
  },
  41477: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => cs,
      g: () => Zs,
      k: () => Gs
    });
    var Ps = qs(11282),
      as = qs(11308),
      Ys = qs(11363),
      bs = qs(41480),
      gs = qs(11354);
    const vs = (0, bs.T)("pipe"),
      Fs = (0, bs.T)("tank"),
      zs = (0, bs.T)("port"),
      Xs = "Reactor Port";

    function ds(ss, Ms, qs) {
      const Ps = new Set([Ys.e, Ys.b, Xs, ...Ms, ...qs, ...ss ? [bs.p] : []]);
      return {
        makers: new Set(Ms),
        roots: Ps
      }
    }
    const os = {
        water: ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", bs.d]),
        cryo: ds(!1, [bs.d], [])
      },
      Bs = new Set([...os.water.roots, ...os.cryo.roots]),
      Os = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      is = as.g.map((ss => Os[ss])),
      Ds = is.map((ss => {
        let [Ms, qs, Ps] = ss;
        return bs.D.findIndex((ss => {
          let [as, Ys, bs] = ss;
          return as === Ms && Ys === qs && bs === Ps
        }))
      }));

    function ts(ss) {
      let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const qs = Ps.i[ss],
        as = null === qs || void 0 === qs ? void 0 : qs.meta.rootName,
        ds = os[Ms];
      if (!as || !ds.roots.has(as)) return null;
      if ((0, Ys.k)(as)) return (0, bs.S)(qs.name) === Ms ? vs : null;
      if (as === bs.p) return Fs;
      if (as === Xs) return qs.name.endsWith("|Water") ? zs : null;
      const [Bs, Os] = gs.g[(qs.meta.rot || 1) - 1];
      return (0, bs.T)(ds.makers.has(as) ? "maker" : "user", [-Bs, 0, -Os])
    }

    function Gs(ss, Ms, qs, as) {
      let Ys = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: gs
      } = os[Ys];
      return is.some(((Fs, zs) => {
        var Xs, ds;
        let [os, Bs, Os] = Fs;
        const is = ss(Ms + os, qs + Bs, as + Os),
          Gs = ts(is, Ys);
        return null !== Gs && gs.has(null !== (Xs = null === (ds = Ps.i[is]) || void 0 === ds ? void 0 : ds.meta.rootName) && void 0 !== Xs ? Xs : "") && !(0, bs.U)(vs, Gs, Ds[zs])
      }))
    }

    function Zs(ss) {
      const Ms = Ps.i[ss];
      return Ms ? (0, bs.S)(Ms.name) : null
    }
    let Us = null;

    function Qs(ss) {
      if (!Us) {
        Us = new Map;
        for (const ss of ["water", "cryo"])
          for (let Ms = 0; Ms < 64; Ms++)
            for (const qs of [!1, !0]) Us.set((0, Ys.n)(ss, Ms, qs), {
              Eo: ss,
              mask: Ms,
              full: qs
            })
      }
      return Us.get(ss)
    }
    const Ws = new Map(Array.from({
      length: Ys.h + 1
    }, ((ss, Ms) => [(0, Ys.p)(Ms), Ms])));

    function Es(ss, Ms, qs, as, Ys, bs) {
      return is.some(((gs, vs) => {
        var Fs, zs, Xs;
        let [ds, os, Bs] = gs;
        if (0 === (bs >> vs & 1)) return !1;
        const Os = null !== (Fs = null === (zs = Ps.i[ss(Ms + ds, qs + os, as + Bs)]) || void 0 === zs ? void 0 : zs.name) && void 0 !== Fs ? Fs : "",
          is = Qs(Os);
        return is ? is.Eo === Ys && is.full : (null !== (Xs = function(ss) {
          var Ms;
          return null !== (Ms = Ws.get(ss)) && void 0 !== Ms ? Ms : null
        }(Os)) && void 0 !== Xs ? Xs : 0) > 0
      }))
    }
    class cs {
      constructor() {
        this.reshapeOffsets = is
      }
      handles(ss) {
        return null !== Zs(ss)
      }
      affects(ss) {
        var Ms, qs;
        return Bs.has(null !== (Ms = null === (qs = Ps.i[ss]) || void 0 === qs ? void 0 : qs.meta.rootName) && void 0 !== Ms ? Ms : "")
      }
      placedBy(ss) {
        var Ms;
        return (null === (Ms = Ps.i[ss]) || void 0 === Ms ? void 0 : Ms.meta.rootName) === Ys.b ? Ys.e : null
      }
      shape(ss, Ms, qs, as, gs, Fs) {
        var zs, Xs, ds;
        const os = null !== (zs = null === (Xs = Ps.i[gs]) || void 0 === Xs ? void 0 : Xs.name) && void 0 !== zs ? zs : "",
          Bs = Fs || os !== Ys.e ? null !== (ds = (0, bs.S)(os)) && void 0 !== ds ? ds : "water" : function(ss, Ms, qs, Ps) {
            return is.some(((as, Ys) => {
              let [gs, Fs, zs] = as;
              const Xs = ts(ss(Ms + gs, qs + Fs, Ps + zs), "cryo");
              return null !== Xs && "port" !== Xs.kind && (0, bs.U)(vs, Xs, Ds[Ys])
            })) ? "cryo" : "water"
          }(ss, Ms, qs, as),
          Os = function(ss, Ms, qs, Ps) {
            let as = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ys = 0;
            return is.forEach(((gs, Fs) => {
              let [zs, Xs, ds] = gs;
              const os = ts(ss(Ms + zs, qs + Xs, Ps + ds), as);
              os && (0, bs.U)(vs, os, Ds[Fs]) && (Ys |= 1 << Fs)
            })), Ys
          }(ss, Ms, qs, as, Bs),
          Gs = Fs ? function(ss) {
            var Ms;
            return !0 === (null === (Ms = Qs(ss)) || void 0 === Ms ? void 0 : Ms.full)
          }(os) : Es(ss, Ms, qs, as, Bs, Os);
        return (0, Ps.m)((0, Ys.n)(Bs, Os, Gs))
      }
    }
  },
  39882: (ss, Ms, qs) => {
    function Ps(ss, Ms) {
      return null === ss || null === Ms ? ss === Ms : ss[0] === Ms[0] && ss[1] === Ms[1] && ss[2] === Ms[2]
    }

    function as(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    qs.d(Ms, {
      b: () => as,
      c: () => Ps
    })
  },
  41220: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps,
      f: () => Ys
    });
    const Ps = ["Chest", "Loot Chest", "Moonstone Chest"],
      as = [{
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

    function Ys(ss) {
      return as.find((Ms => Ms.exactMatch ? ss === Ms.name : ss.includes(Ms.name)))
    }
  },
  39919: (ss, Ms, qs) => {
    function Ps(ss) {
      return ss.includes("Leaf Bed")
    }

    function as(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ps(ss)
    }

    function Ys(ss) {
      return ss.includes(" Strongbed")
    }

    function bs(ss) {
      return Ps(ss) || as(ss) || Ys(ss)
    }
    qs.d(Ms, {
      c: () => bs,
      e: () => Ps,
      g: () => Ys,
      k: () => as
    })
  },
  39914: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Fs
    });
    var Ps = qs(39919),
      as = qs(11282);
    const Ys = [],
      bs = [],
      gs = [],
      vs = [];
    for (const zs of Object.keys(as.q))(0, Ps.e)(zs) ? Ys.push(zs) : (0, Ps.k)(zs) && bs.push(zs), (0, Ps.g)(zs) && gs.push(zs), (zs.includes(" Bed Head") || zs.includes(" Strongbed Head")) && vs.push(zs);
    const Fs = {
      leafBeds: Ys,
      woolBeds: bs,
      strongBeds: gs,
      beds: [...Ys, ...bs, ...gs],
      bedHeads: vs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41610: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);