export const id = 28;
export const ids = [28];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  40066: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ss,
      d: () => es,
      h: () => Rs,
      k: () => Ls
    });
    var fs = xs(1311),
      Bs = xs.n(fs),
      Gs = xs(66),
      Ys = xs(88),
      Xs = xs(1651),
      rs = xs(1774),
      Es = xs(1646),
      qs = xs(1501),
      Ns = xs(1418),
      Ks = xs(40070),
      ws = xs(1518);

    function Ls(ss) {
      const [ds, xs] = (0, Gs.useState)((() => (0, Ks.g)(ss)));
      return (0, Gs.useEffect)((() => (xs((0, Ks.g)(ss)), (0, Ks.D)((() => {
        xs((0, Ks.g)(ss))
      })))), [ss]), ds
    }

    function Vs(ss, ds) {
      "function" === typeof ss ? ss(ds) : ss && (ss.current = ds)
    }

    function Fs(ss) {
      let {
        tutorial: ds,
        step: xs,
        enabled: fs = !0
      } = ss;
      const Bs = Ls(ds);
      return fs && Bs === xs
    }

    function is(ss, ds) {
      const xs = (0, Ks.i)(ss),
        fs = xs.indexOf(ds);
      return !xs.slice(fs + 1).some((ds => (0, Ks.s)(ss, ds)))
    }

    function Os(ss, ds, xs, fs) {
      let {
        tutorial: Bs,
        step: Gs,
        waitForClick: Ys = !1,
        onPrevious: Xs
      } = ss;
      const rs = ds && (0, Ks.p)(Bs, Gs),
        Es = ds && !is(Bs, Gs),
        Ns = Ys ? fs : xs;
      let ws = null;
      rs ? ws = () => {
        null === Xs || void 0 === Xs || Xs(), (0, Ks.l)(Bs, Gs)
      } : Es && (ws = () => {
        (0, Ks.f)(Bs)
      }), (0, qs.s)("popup", null !== Ns && void 0 !== Ns ? Ns : xs, ws, ds && null !== Ns, null, rs ? void 0 : "controller:menusSkipTutorial")
    }

    function ps(ss) {
      let {
        tutorial: ds,
        step: xs,
        text: fs,
        waitForClick: Bs = !1,
        onPrevious: Gs
      } = ss;
      const {
        t: Ys
      } = (0, Ns.I)(), Xs = is(ds, xs);
      return (0, ws.jsxs)(ws.Fragment, {
        children: [(0, ws.jsx)("div", {
          className: "TutorialStepText",
          children: fs
        }), (0, ws.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ks.p)(ds, xs) && (0, ws.jsx)(rs.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Gs || void 0 === Gs || Gs(), (0, Ks.l)(ds, xs)
            },
            children: Ys("tutorial:back")
          }), !Bs && (0, ws.jsx)(rs.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ks.c)(xs)
            },
            padDefaultFocus: !0,
            children: Ys(Xs ? "tutorial:done" : "tutorial:next")
          }), !Xs && (0, ws.jsx)(rs.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ks.f)(ds)
            },
            children: Ys("tutorial:skip")
          })]
        })]
      })
    }
    const us = 6;

    function gs(ss) {
      let {
        rect: ds,
        margin: xs
      } = ss;
      const fs = Math.max(0, ds.top - xs),
        Bs = ds.bottom + xs,
        Gs = Math.max(0, ds.left - xs),
        Ys = ds.right + xs;
      return (0, ws.jsxs)(ws.Fragment, {
        children: [(0, ws.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: fs
          }
        }), (0, ws.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Bs,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, ws.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fs,
            left: 0,
            width: Gs,
            height: Bs - fs
          }
        }), (0, ws.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fs,
            left: Ys,
            right: 0,
            height: Bs - fs
          }
        })]
      })
    }

    function es(ss) {
      let {
        target: ds,
        placement: xs,
        boxRef: fs,
        className: rs,
        spotlight: qs = !0,
        spotlightMargin: Ns = us,
        children: Ks
      } = ss;
      const {
        getArrowProps: Ls,
        getTooltipProps: Vs,
        setTooltipRef: Fs,
        setTriggerRef: is,
        update: Os
      } = (0, Xs.b)({
        placement: xs,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ns]
      });
      (0, Gs.useLayoutEffect)((() => {
        is(ds)
      }), [ds, is]);
      const ps = function(ss, ds) {
        const [xs, fs] = (0, Gs.useState)(null);
        return (0, Gs.useEffect)((() => {
          if (!ds || !ss) return void fs(null);
          let xs = 0,
            Bs = null;
          const Gs = () => {
            const ds = ss.getBoundingClientRect();
            Bs && ds.left === Bs.left && ds.top === Bs.top && ds.width === Bs.width && ds.height === Bs.height || (Bs = ds, fs(ds)), xs = requestAnimationFrame(Gs)
          };
          return Gs(), () => {
            cancelAnimationFrame(xs)
          }
        }), [ss, ds]), xs
      }(ds, qs);
      (0, Gs.useEffect)((() => {
        null === Os || void 0 === Os || Os()
      }), [ps, Os]), (0, Gs.useEffect)((() => {
        if (qs || !ds || !Os) return;
        const ss = new ResizeObserver((() => {
          Os()
        }));
        return ss.observe(ds), ds.parentElement && ss.observe(ds.parentElement), () => {
          ss.disconnect()
        }
      }), [ds, qs, Os]), (0, Gs.useEffect)((() => {
        qs && (null === ds || void 0 === ds || ds.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ds, qs]);
      const es = (0, Gs.useCallback)((ss => {
        Fs(ss), fs && (fs.current = ss)
      }), [Fs, fs]);
      return (0, Ys.createPortal)((0, ws.jsxs)(ws.Fragment, {
        children: [ps && (0, ws.jsx)(gs, {
          rect: ps,
          margin: Ns
        }), (0, ws.jsxs)("div", {
          ref: es,
          ...Vs({
            className: Bs()("tooltip-container SmallTextLight TutorialStep", rs)
          }),
          children: [Ks, (0, ws.jsx)("div", {
            ...Ls({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Es.g)())
    }
    const Rs = (0, Gs.forwardRef)((function(ss, ds) {
      let {
        placement: xs = "right",
        children: fs,
        ...Bs
      } = ss;
      const Ys = Fs(Bs),
        Xs = (0, Gs.useRef)(null),
        rs = (0, Gs.useRef)(null);
      Os(Bs, Ys, Xs, rs);
      const [Es, qs] = (0, Gs.useState)(null), Ns = fs.ref, Ks = (0, Gs.useCallback)((ss => {
        rs.current = ss, qs(ss), Vs(ds, ss), Vs(Ns, ss)
      }), [ds, Ns]);
      return (0, ws.jsxs)(ws.Fragment, {
        children: [(0, Gs.cloneElement)(fs, {
          ref: Ks
        }), Ys && (0, ws.jsx)(es, {
          target: Es,
          placement: xs,
          boxRef: Xs,
          children: (0, ws.jsx)(ps, {
            ...Bs
          })
        })]
      })
    }));

    function Ss(ss) {
      const ds = Fs(ss),
        xs = (0, Gs.useRef)(null);
      return Os(ss, ds, xs, null), ds ? (0, Ys.createPortal)((0, ws.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, ws.jsx)("div", {
          ref: xs,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, ws.jsx)(ps, {
            ...ss
          })
        })
      }), (0, Es.g)()) : null
    }
  },
  36875: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs,
      g: () => rs,
      k: () => Es,
      o: () => qs,
      s: () => Ls
    });
    var fs = xs(66),
      Bs = xs(4986),
      Gs = xs(3953),
      Ys = xs(19);
    const Xs = 8,
      rs = "InGameHeaderContainer",
      Es = "TopRightElements";

    function qs(ss) {
      const [ds] = (0, Bs.b)(), [xs, Gs] = (0, fs.useState)(!1);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const ds = document.querySelector(`.${rs}`),
          xs = document.querySelector(`.${Es}`),
          fs = () => {
            const fs = ss.getBoundingClientRect(),
              Bs = ds ? ds.getBoundingClientRect().right : 0,
              Ys = xs ? xs.getBoundingClientRect().left : window.innerWidth,
              rs = fs.left < Bs + Xs,
              Es = fs.right > Ys - Xs;
            Gs(rs || Es)
          };
        fs();
        const Bs = new ResizeObserver(fs);
        return Bs.observe(ss), ds && Bs.observe(ds), xs && Bs.observe(xs), () => {
          Bs.disconnect()
        }
      }), [ss, ds]), xs
    }
    const Ns = `.InGameUi .${rs}`,
      Ks = [Ns, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      ws = 1e3;

    function Ls(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        xs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [Bs, rs] = (0, fs.useState)(null);
      return (0, fs.useLayoutEffect)((() => {
        if (!ss) return;
        const fs = new ResizeObserver((() => {
          Es()
        }));
        fs.observe(ss), ds && ds !== ss && fs.observe(ds);
        let Bs = [];

        function Es() {
          var Gs, Ys, Es;
          const qs = ss.getBoundingClientRect(),
            ws = function() {
              const ss = Ks.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const ds of ss) Bs.includes(ds) || fs.observe(ds);
              for (const ds of Bs) ss.includes(ds) || fs.unobserve(ds);
              return Bs = ss, ss
            }(),
            Ls = ws.filter((ss => {
              const ds = ss.getBoundingClientRect();
              return ds.width > 0 && ds.height > 0 && qs.left < ds.right + Xs && qs.right > ds.left - Xs
            }));
          if (0 === Ls.length && !xs) return void rs(null);
          const Vs = ws.find((ss => ss.matches(Ns))),
            Fs = Math.max(null !== (Gs = null === Vs || void 0 === Vs ? void 0 : Vs.getBoundingClientRect().bottom) && void 0 !== Gs ? Gs : 0, ...Ls.map((ss => ss.getBoundingClientRect().bottom))),
            is = null !== (Ys = null === ds || void 0 === ds || null === (Es = ds.offsetParent) || void 0 === Es ? void 0 : Es.getBoundingClientRect().top) && void 0 !== Ys ? Ys : 0;
          rs(Math.ceil(Fs + Xs / 2) - Math.round(is))
        }
        const qs = setInterval(Es, ws);
        Es(), window.addEventListener("resize", Es);
        const Ls = (0, Ys.m)(Gs.e, Es);
        return () => {
          fs.disconnect(), clearInterval(qs), window.removeEventListener("resize", Es), Ls()
        }
      }), [ss, ds, xs]), Bs
    }
  },
  10969: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Bs
    });
    var fs = xs(66);

    function Bs(ss, ds) {
      (0, fs.useEffect)((() => {
        var xs;
        null === (xs = ss.current) || void 0 === xs || xs.toggleAttribute("inert", ds)
      }), [ss, ds])
    }
  },
  41298: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ks,
      g: () => fs,
      i: () => qs,
      m: () => Bs,
      n: () => Ys,
      o: () => Xs,
      q: () => rs,
      r: () => Es,
      u: () => Gs
    });
    const fs = 1.001,
      Bs = .501,
      Gs = .025,
      Ys = .75,
      Xs = .375,
      rs = 1 - (1 - Ys) / (1 - Xs);

    function Es(ss) {
      return ss * (1 - Xs) / (1 - Xs * ss)
    }
    const qs = .08,
      Ns = 4;

    function Ks() {
      const ss = Bs,
        ds = Gs,
        xs = ss - ds / 2,
        fs = (2 * ss - 2 * ds) / (2 * Ns - 1),
        Ys = [];
      for (const Bs of [-xs, xs])
        for (const Gs of [-xs, xs])
          for (let xs = 0; xs < Ns; xs++) {
            const Xs = -ss + ds + fs * (2 * xs + .5);
            Ys.push([fs, ds, ds, Xs, Bs, Gs]), Ys.push([ds, fs, ds, Bs, Xs, Gs]), Ys.push([ds, ds, fs, Bs, Gs, Xs])
          }
      for (const Bs of [-xs, xs])
        for (const ss of [-xs, xs])
          for (const fs of [-xs, xs]) Ys.push([ds, ds, ds, Bs, ss, fs]);
      return Ys
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  41798: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => rs,
      e: () => Ys,
      h: () => Xs,
      l: () => Es,
      n: () => Ns,
      o: () => Ks,
      q: () => qs
    });
    const fs = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Bs = [0, 1, 2, 0, 2, 3],
      Gs = [4, 5];

    function Ys(ss, ds, xs, fs, Bs) {
      for (let Ys = 0; Ys < 6; Ys++) Gs.includes(Ys) === Bs && ws(ss, ds, xs, fs, Ys)
    }

    function Xs(ss, ds, xs, fs) {
      for (let Bs = 0; Bs < 6; Bs++) ws(ss, ds, xs, fs, Bs)
    }

    function rs(ss, ds, xs, fs, Bs) {
      for (let Gs = 0; Gs < 3; Gs++) {
        const [Ys, rs] = [(Gs + 1) % 3, (Gs + 2) % 3];
        for (const Es of [-1, 1])
          for (const qs of [-1, 1]) {
            const Ns = [xs[0], xs[1], xs[2]];
            Ns[Ys] += Es * fs[Ys] / 2, Ns[rs] += qs * fs[rs] / 2;
            const Ks = [Bs, Bs, Bs];
            Ks[Gs] = fs[Gs] + Bs, Xs(ss, ds, Ns, Ks)
          }
      }
    }

    function Es(ss, ds, xs, Gs, Ys) {
      for (let Xs = 0; Xs < 6; Xs++)
        for (const rs of [0, 1]) {
          const [Es, qs, Ns] = [rs + 2, rs + 1, (rs + 3) % 4], Ks = ss.length / 3;
          for (const [ds, Bs] of [
              [rs, qs],
              [Es, qs],
              [Es, Ns],
              [rs, Ns]
            ])
            for (let rs = 0; rs < 3; rs++) {
              const Es = fs[3 * (4 * Xs + ds) + rs],
                qs = fs[3 * (4 * Xs + Bs) + rs];
              ss.push((Es + (qs - Es) * Ys) * Gs / 2 + xs[rs])
            }
          for (const ss of Bs) ds.push(Ks + ss)
        }
    }

    function qs(ss, ds, xs) {
      const fs = [ds[0] - ss[0], ds[1] - ss[1], ds[2] - ss[2]],
        Bs = [(ss[0] + ds[0]) / 2, (ss[1] + ds[1]) / 2, (ss[2] + ds[2]) / 2],
        Gs = [];
      for (let Ys = 0; Ys < 3; Ys++) {
        const Xs = (Ys + 1) % 3,
          rs = (Ys + 2) % 3;
        for (const Es of [ss[Xs], ds[Xs]])
          for (const qs of [ss[rs], ds[rs]]) {
            const ss = [0, 0, 0],
              ds = [xs, xs, xs];
            ss[Ys] = Bs[Ys], ds[Ys] = fs[Ys] + xs, ss[Xs] = Es, ss[rs] = qs, Gs.push([ss, ds])
          }
      }
      return Gs
    }

    function Ns(ss, ds, xs) {
      const fs = ds[0][0],
        Bs = [],
        Gs = [];
      for (const [Ys, rs] of ds) Xs(Bs, Gs, [Ys[0] - fs[0], Ys[1] - fs[1], Ys[2] - fs[2]], rs);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function Ks(ss, ds, xs, fs) {
      const Bs = [],
        Gs = [];
      for (const [Ys, rs, Es, qs, Ns, Ks] of ds) Xs(Bs, Gs, [qs + .5, Ns + .5, Ks + .5], [Ys, rs, Es]);
      return ss.createGameMesh({
        positions: Bs,
        indices: Gs
      }, xs, fs)
    }

    function ws(ss, ds, xs, Gs, Ys) {
      let [Xs, rs, Es] = xs, [qs, Ns, Ks] = Gs;
      const ws = ss.length / 3;
      for (let Bs = 4 * Ys; Bs < 4 * Ys + 4; Bs++) ss.push(fs[3 * Bs] * qs / 2 + Xs, fs[3 * Bs + 1] * Ns / 2 + rs, fs[3 * Bs + 2] * Ks / 2 + Es);
      for (const fs of Bs) ds.push(ws + fs)
    }
  },
  42961: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Xs,
      d: () => rs,
      g: () => Ys,
      k: () => Es,
      l: () => qs
    });
    var fs = xs(42968),
      Bs = xs(41798);
    const Gs = .35,
      Ys = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Xs = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      rs = [.95, .2, .15];
    class Es {
      constructor() {
        this.groups = []
      }
      add(ss, ds, xs, Bs, Gs) {
        let Ys = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : fs.d;
        for (const fs of this.groups)
          if (Ks(fs, Bs, Gs)) return fs.cells.push(ss, ds, xs), void fs.boxes.push(Ys);
        this.groups.push({
          rgb: Bs,
          look: Gs,
          cells: [ss, ds, xs],
          boxes: [Ys]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class qs {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const ds = [];
        for (const xs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: ds
            } = ss;
            return Ks(ds, xs.rgb, xs.look) && ws(ds, xs)
          })); - 1 === ss ? ds.push(this.build(xs)) : (ds.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = ds
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const ds of ss) this.api.disposeGameMesh(ds);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: ds,
          look: xs,
          boxes: fs
        } = ss, Ys = [ds[0] + (1 - ds[0]) * Gs, ds[1] + (1 - ds[1]) * Gs, ds[2] + (1 - ds[2]) * Gs], Xs = [this.buildMesh(ss.cells, ds, xs.alpha, ((ss, ds, Bs, Gs) => {
          Ns(ss, ds, Bs, fs[Gs], xs.size, !1)
        })), this.buildMesh(ss.cells, Ys, xs.alpha, ((ss, ds, Bs, Gs) => {
          Ns(ss, ds, Bs, fs[Gs], xs.size, !0)
        }))];
        return xs.crossed && Xs.push(this.buildMesh(ss.cells, ds, .9, ((ss, ds, fs) => {
          (0, Bs.l)(ss, ds, fs, xs.size + .01, .12)
        }))), {
          group: ss,
          meshes: Xs
        }
      }
      buildMesh(ss, ds, xs, fs) {
        const Bs = [ss[0], ss[1], ss[2]],
          Gs = [],
          Ys = [];
        for (let Xs = 0; Xs < ss.length; Xs += 3) fs(Gs, Ys, [ss[Xs] - Bs[0] + .5, ss[Xs + 1] - Bs[1] + .5, ss[Xs + 2] - Bs[2] + .5], Xs / 3);
        return this.api.createGameMesh({
          positions: Gs,
          indices: Ys
        }, {
          rgb: [ds[0], ds[1], ds[2]],
          alpha: xs
        }, Bs)
      }
    }

    function Ns(ss, ds, xs, fs, Gs, Ys) {
      for (let Xs = 0; Xs < fs.length; Xs += 6) {
        const rs = [0, 0, 0],
          Es = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) rs[ss] = xs[ss] + ((fs[Xs + ss] + fs[Xs + ss + 3]) / 2 - .5) * Gs, Es[ss] = (fs[Xs + ss + 3] - fs[Xs + ss]) * Gs;
        (0, Bs.e)(ss, ds, rs, Es, Ys)
      }
    }

    function Ks(ss, ds, xs) {
      return ss.rgb[0] === ds[0] && ss.rgb[1] === ds[1] && ss.rgb[2] === ds[2] && ss.look === xs
    }

    function ws(ss, ds) {
      if (ss.cells.length !== ds.cells.length) return !1;
      for (let xs = 0; xs < ss.cells.length; xs++)
        if (ss.cells[xs] !== ds.cells[xs]) return !1;
      return ss.boxes.every(((ss, xs) => ss === ds.boxes[xs]))
    }
  },
  42975: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => Fx
    });
    const fs = [0, 90, 180, 270],
      Bs = "plotsBlueprintRequest";
    var Gs = xs(66),
      Ys = xs(3872),
      Xs = xs(16),
      rs = xs(1765),
      Es = xs(2330),
      qs = xs(1418),
      Ns = xs(1311),
      Ks = xs.n(Ns),
      ws = xs(1956),
      Ls = xs(42977),
      Vs = xs(39810),
      Fs = xs(1676),
      is = xs(2492),
      Os = xs(2314),
      ps = xs(5291),
      us = xs(2102);

    function gs() {}
    const es = (0, Gs.createContext)({
      hint: null,
      journalRef: gs,
      placementCardRef: gs,
      buildRef: gs
    });
    var Rs = xs(19);
    const Ss = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      bs = {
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
      Ws = ["small", "medium", "large"].flatMap((ss => Ss.flat().filter((ds => bs[ds].tier === ss))));

    function cs(ss) {
      return bs[ss]
    }
    const Hs = new Map(Ss.flatMap((ss => ss.slice(1).map(((ds, xs) => [ds, ss[xs]])))));

    function vs(ss) {
      var ds;
      return null !== (ds = Hs.get(ss)) && void 0 !== ds ? ds : null
    }
    const Us = {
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

    function Ts(ss, ds) {
      const xs = new Set(ss),
        fs = function(ss) {
          const ds = new Set(ss);
          return new Set(Ws.filter((ss => {
            const xs = vs(ss);
            return null === xs || ds.has(xs)
          })))
        }(xs);
      return Ws.map((ss => {
        const Bs = ss === ds;
        if (xs.has(ss)) return {
          id: ss,
          active: Bs,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Gs = Us[ss],
          Ys = void 0 === Gs || Gs.firstBuild && xs.size > 0 ? null : Gs.key;
        return fs.has(ss) ? {
          id: ss,
          active: Bs,
          note: Ys,
          state: "open",
          unlockedBy: null
        } : {
          id: ss,
          active: Bs,
          note: Ys,
          state: "locked",
          unlockedBy: vs(ss)
        }
      }))
    }
    const ys = "plotsJournalChanged";
    class Zs {
      constructor(ss, ds) {
        this.api = ss, this.placement = ds, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.iE(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ss => {
          this.placement.start(ss), (0, Ys.p)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(Bs, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      ZE(ss) {
        let [, ds, xs] = ss;
        this.pages = Ts(ds, xs), Rs.k.EE(ys, this.pages, !0)
      }
      openFromServer(ss) {
        let [, ds] = ss;
        this.openRequested = ds, this.zE()
      }
      zE() {
        const ss = this.openRequested;
        null === ss || Xs.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, ws.s)() || (0, us.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ss, (0, Ys.D)()))
      }
      iE(ss) {
        this.reported.has(ss) || (this.reported.add(ss), this.api.sendMessageToServer(Bs, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ss
        }))
      }
    }
    var Cs = xs(1518);
    const As = "KeyJ";

    function zs(ss) {
      let {
        journal: ds
      } = ss;
      const xs = (0, rs.f)(ys, ds.getPages()),
        {
          isTouchScreen: fs
        } = (0, Xs.o)(["isTouchScreen"]),
        {
          t: Bs
        } = (0, qs.I)(),
        Es = (0, Gs.useContext)(es),
        Ns = null !== xs;
      return (0, Gs.useEffect)((() => Ns ? (0, Ls.b)(As) : void 0), [Ns]), (0, ps.d)((ss => Ns && ss.code === As && !ss.repeat && !(0, us.isTypingInInput)()), (ss => {
        (0, ws.Z)(ss, !0, Ys.D)
      })), null === xs ? null : (0, Cs.jsx)(Vs.h, {
        placement: "topRight",
        children: (0, Cs.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Cs.jsxs)("button", {
            ref: Es.journalRef,
            type: "button",
            className: Ks()("PlotsJournalButton SmallTextBold", {
              Touch: fs
            }),
            onClick: Ys.D,
            children: [(0, Cs.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Cs.jsx)(is.d, {
                itemName: "Book",
                amount: 0
              })
            }), Bs("plotsGame:journalButton"), !fs && (0, Cs.jsx)(Os.d, {
              className: "PlotsJournalButtonKey",
              keyCode: As
            }), "openJournal" === Es.hint && (0, Cs.jsx)(Fs.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var as = xs(11351);
    const ls = [0, 90, 180, 270],
      os = /^(meta\|rot\d)\|([lrud]+)$/,
      ms = "nesw",
      Is = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Qs = function(ss) {
        const ds = new WeakMap;
        return (xs, fs) => {
          let Bs = ds.get(xs);
          return void 0 === Bs && (Bs = ss(xs, fs), ds.set(xs, Bs)), Bs
        }
      }((ss => new ks(ss)));
    class ks {
      constructor(ss) {
        this.blockMetadata = ss, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const ds = new Set(Object.keys(ss).map((ds => ss[ds].id)));
        ds.add(0), this.maxBlockId = Math.max(...ds)
      }
      static
      for (ss) {
        return Qs(ss)
      }
      getBlockIdMapping(ss, ds) {
        const xs = this.getBlockIdMappingKey(ss, ds);
        let fs = this.blockIdMappings.get(xs);
        return void 0 === fs && ls.includes(ss) && (fs = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ss, ds), this.blockIdMappings.set(xs, fs)), fs
      }
      turnBlockId(ss, ds, xs) {
        return this.mapBlockId(this.blockMetadata[ss], ds, this.getRotationMapping(ds, xs), xs)
      }
      getBlockIdMappingKey(ss, ds) {
        return `r${ss}|m${Number(ds)}`
      }
      createBlockIdMapping(ss, ds, xs, fs) {
        const Bs = new Uint16Array(ds + 1),
          Gs = this.getRotationMapping(xs, fs);
        for (const Ys in ss) {
          const ds = ss[Ys];
          Bs[ds.id] = this.mapBlockId(ds, xs, Gs, fs)
        }
        return Bs
      }
      getRotationMapping(ss, ds) {
        const xs = Math.round(ss / 90),
          fs = new Uint8Array(4);
        for (let Bs = 0; Bs < 4; Bs++) fs[Bs] = (4 + Bs - xs) % 4;
        if (ds) {
          let ss = fs[0];
          fs[0] = fs[1], fs[1] = ss, ss = fs[2], fs[2] = fs[3], fs[3] = ss
        }
        return fs
      }
      mapBlockId(ss, ds, xs, fs) {
        var Bs;
        const {
          blockMetadata: Gs
        } = this, Ys = Math.round(ds / 90), {
          id: Xs,
          meta: rs
        } = ss, {
          rot: Es,
          rootName: qs,
          metaStr: Ns
        } = rs;
        let Ks;
        const [, ws, Ls] = null !== (Bs = Is.exec(Ns)) && void 0 !== Bs ? Bs : [];
        if (void 0 !== ws) {
          var Vs, Fs;
          Ks = null !== (Vs = null === (Fs = Gs[`${qs}|meta|${[ms.split("").filter(((ss,ds)=>ws.split("").some((ss=>{const xs=ms.indexOf(ss);return((fs?3-xs:xs)+Ys)%4===ds})))).join(""),Ls].filter(Boolean).join("|")}`]) || void 0 === Fs ? void 0 : Fs.id) && void 0 !== Vs ? Vs : Xs
        } else if (null === Es) Ks = Xs;
        else {
          var is, Os;
          const ss = xs[Es - 1] + 1;
          let ds = Ns.replace(`rot${Es}`, `rot${ss}`);
          fs && rs.stairsCorner && (ds = ds.replace(/(Left|Right)$/, (ss => "Left" === ss ? "Right" : "Left"))), fs && "Chest" === qs && (ds = ds.replace(/\|(left|right)$/, ((ss, ds) => "left" === ds ? "|right" : "|left")));
          const Bs = os.exec(ds);
          if (fs && null !== Bs) {
            const ss = "lrud".split("").filter((ss => Bs[2].includes("l" === ss ? "r" : "r" === ss ? "l" : ss)));
            ds = `${Bs[1]}|${ss.join("")}`
          }
          const Ys = `${qs}|${ds}`;
          if (Ks = null !== (is = null === (Os = Gs[Ys]) || void 0 === Os ? void 0 : Os.id) && void 0 !== is ? is : null, null === Ks) {
            const ss = Gs[qs];
            Ks = ss.rootMetaDesc === Ys ? ss.id : Xs
          }
        }
        return Ks
      }
    }

    function Ps(ss, ds, xs) {
      let {
        xRotationMappedOrigin: fs,
        shouldSwapXZ: Bs
      } = xs;
      const Gs = Bs ? ds : ss;
      return null === fs ? Gs : fs - Gs
    }

    function ns(ss, ds, xs) {
      let {
        zRotationMappedOrigin: fs,
        shouldSwapXZ: Bs
      } = xs;
      const Gs = Bs ? ss : ds;
      return null === fs ? Gs : fs - Gs
    }
    const Ms = {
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
      ts = new Map;

    function hs(ss, ds) {
      const xs = `${ss}|${ds}`;
      let fs = ts.get(xs);
      if (void 0 === fs) {
        const {
          size: Bs,
          palette: Gs,
          layers: Ys
        } = Ms[ss], Xs = 90 === ds || 270 === ds, [rs, Es] = Xs ? [Bs[2], Bs[0]] : [Bs[0], Bs[2]], qs = function(ss, ds, xs) {
          let fs = null,
            Bs = null,
            Gs = !1;
          switch (ss) {
            case 0:
              break;
            case 90:
              fs = ds - 1, Gs = !0;
              break;
            case 180:
              fs = ds - 1, Bs = xs - 1;
              break;
            case 270:
              Bs = xs - 1, Gs = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ss}`)
          }
          return {
            xRotationMappedOrigin: fs,
            zRotationMappedOrigin: Bs,
            shouldSwapXZ: Gs
          }
        }(ds, rs, Es), Ns = ks.for(as.f), Ks = Gs.map((ss => (0, as.d)(Ns.turnBlockId((0, as.j)(ss), ds, !1)))), ws = [];
        Ys.forEach(((ss, ds) => {
          ss.split(" ").forEach(((ss, xs) => {
            for (let fs = 0; fs < ss.length; fs++)
              if ("." !== ss[fs]) {
                const Bs = [Ps(fs, xs, qs), ds, ns(fs, xs, qs)];
                ws.push({
                  offset: Bs,
                  block: Ks[ss.charCodeAt(fs) - "a".charCodeAt(0)]
                })
              }
          }))
        })), fs = {
          size: [rs, Bs[1], Es],
          cells: ws
        }, ts.set(xs, fs)
      }
      return fs
    }
    const Ds = "plotsBuildProgressChanged",
      sj = new Map;

    function jj(ss, ds, xs) {
      let fs = 0,
        Bs = 0;
      return function(ss) {
        let ds = sj.get(ss);
        if (void 0 === ds) {
          const fs = [];
          for (const {
              offset: ds
            }
            of hs(ss, 0).cells) {
            var xs;
            fs[ds[1]] = (null !== (xs = fs[ds[1]]) && void 0 !== xs ? xs : 0) + 1
          }
          ds = fs, sj.set(ss, ds)
        }
        return ds
      }(ss).forEach(((ss, xs) => {
        fs += ss, xs > ds && (Bs += ss)
      })), {
        id: ss,
        filled: fs - Bs - xs,
        total: fs
      }
    }
    class dj {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ss) {
        this.shown = ss, this.topOpen = 0, null === ss && this.EE(null)
      }
      update(ss, ds, xs) {
        const fs = this.shown;
        null !== fs && (ss >= ds && (this.topOpen = xs), this.EE(jj(fs.id, ds - fs.y, ss >= ds ? xs : this.topOpen + xs)))
      }
      EE(ss) {
        const ds = this.progress;
        (null === ss || void 0 === ss ? void 0 : ss.id) === (null === ds || void 0 === ds ? void 0 : ds.id) && (null === ss || void 0 === ss ? void 0 : ss.filled) === (null === ds || void 0 === ds ? void 0 : ds.filled) && (null === ss || void 0 === ss ? void 0 : ss.total) === (null === ds || void 0 === ds ? void 0 : ds.total) || (this.progress = ss, Rs.k.EE(Ds, ss, !0))
      }
    }
    const xj = "plotsPlotChanged",
      fj = "plotsGuideChanged",
      Jj = "plotsGuideDone";
    class Bj {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ss) {
        this.plot = ss, Rs.k.EE(xj, ss, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ss) {
        this.guide = ss, Rs.k.EE(fj, ss, !0)
      }
      receiveGuideDone() {
        Rs.k.EE(Jj, void 0, !0)
      }
    }
    var Gj = xs(1501),
      Yj = xs(41845),
      Xj = xs(40066),
      rj = xs(1805);

    function Ej(ss) {
      let {
        onSkip: ds,
        className: xs
      } = ss;
      const {
        t: fs
      } = (0, qs.I)();
      return (0, Cs.jsx)("button", {
        type: "button",
        className: Ks()("PlotsGuideSkipButton", xs),
        ...(0, rj.f)(ds, "pointerup"),
        children: fs("tutorial:skip")
      })
    }

    function qj(ss) {
      let {
        target: ds,
        placement: xs,
        spotlight: fs = null,
        children: Bs
      } = ss;
      const {
        t: Ys
      } = (0, qs.I)(), Xs = (0, Gs.useRef)(ds);
      return Xs.current = ds, (0, Gj.s)("popup", Xs, null === fs ? null : fs.onSkip, null !== fs, null, "controller:menusSkipTutorial"), (0, Cs.jsxs)(Xj.d, {
        target: ds,
        placement: xs,
        className: Ks()("PlotsGuideBubble", {
          Passive: null === fs
        }),
        spotlight: null !== fs,
        spotlightMargin: 30,
        children: [(0, Cs.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Cs.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: Yj,
            alt: "",
            draggable: !1
          }), (0, Cs.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Ys("plotsGame:maverickName")
          }), null !== fs && (0, Cs.jsx)(Ej, {
            onSkip: fs.onSkip
          })]
        }), (0, Cs.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: Bs
        })]
      })
    }

    function Nj(ss) {
      let {
        className: ds,
        icon: xs,
        title: fs,
        children: Bs
      } = ss;
      return (0, Cs.jsxs)("div", {
        className: Ks()("PlotsCard", ds),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Cs.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Cs.jsx)(Fs.e, {
            name: xs
          })
        }), (0, Cs.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Cs.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: fs
          }), Bs]
        })]
      })
    }

    function Kj(ss) {
      let {
        progress: ds,
        goal: xs
      } = ss;
      const fs = Math.min(ds, xs);
      return (0, Cs.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Cs.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": xs,
          "aria-valuenow": fs,
          children: (0, Cs.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${fs/xs})`
            }
          })
        }), (0, Cs.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [fs, "/", xs]
        })]
      })
    }

    function wj(ss) {
      let {
        progress: ds,
        guide: xs
      } = ss;
      const {
        t: fs
      } = (0, qs.I)(), {
        isTouchScreen: Bs
      } = (0, Xs.o)(["isTouchScreen"]), Gs = ds.filled < 5;
      return (0, Cs.jsxs)(Cs.Fragment, {
        children: [(Gs || ds.total - ds.filled <= 5) && (0, Cs.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Cs.jsx)("div", {
            ref: xs.bindHand,
            className: "PlotsGuideHand",
            children: (0, Cs.jsx)(Fs.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Cs.jsx)(Vs.h, {
          placement: "bottom",
          children: (0, Cs.jsxs)(Nj, {
            icon: "hammer",
            title: fs(cs(ds.id).displayName.translationKey),
            children: [Gs && (0, Cs.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: Bs ? fs("plotsGame:guideBuildTouch") : Lj(fs)
            }), (0, Cs.jsx)(Kj, {
              progress: ds.filled,
              goal: ds.total
            })]
          })
        })]
      })
    }

    function Lj(ss) {
      const ds = Es.v["alt-fire"][0];
      return "Mouse3" === ds ? ss("plotsGame:guideBuildRightClick") : ss("plotsGame:guideBuildKeys", {
        key: (0, Es.q)(ds)
      })
    }

    function Vj() {
      return (0, Cs.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Cs.jsx)(Fs.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Fj = xs(1530),
      ij = xs(4126),
      Oj = xs(41751),
      pj = xs(41667),
      uj = xs(41426),
      gj = xs(40106),
      ej = xs(11383),
      Rj = xs(11396),
      Sj = xs(456),
      bj = xs(41050);
    const Wj = new Map([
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
      cj = [...gj.b.blockRemoveActionRoots, ...uj.d, ...ej.j, "Board", "Code Block", "Custom Lobby Block"],
      Hj = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let vj = null;

    function Uj() {
      return vj ??= function() {
        const ss = Tj(),
          ds = Math.max(...ss.map((ss => as.f[ss].id))) + 1,
          xs = new Int32Array(ds),
          fs = new Int32Array(ds),
          Bs = new Uint8Array(ds).fill(1),
          Gs = new Uint8Array(ds),
          Ys = new Uint8Array(ds),
          Xs = new Array(ds).fill("Air"),
          rs = new Map,
          Es = ss => {
            let ds = rs.get(ss);
            return void 0 === ds && (ds = rs.size + 1, rs.set(ss, ds)), ds
          },
          qs = new Set(cj);
        for (const Ks of ss) {
          var Ns;
          const {
            id: ss,
            meta: ds,
            altActionable: rs,
            canBePlacedOver: ws
          } = as.f[Ks];
          xs[ss] = Es(yj(Ks));
          const Ls = ds.stairsCorner;
          if (null === Ls) fs[ss] = xs[ss];
          else {
            const xs = Ls.endsWith("Right");
            fs[ss] = Es(`${ds.rootName}|rot${xs?ds.rot%4+1:ds.rot}|${ds.halfblockPlacement}|${Ls.replace("Right","Left")}`)
          }
          Bs[ss] = ws ? 1 : 0, Gs[ss] = rs || null !== ds.open || Ks in bj.b || qs.has(ds.rootName) || void 0 !== (0, uj.g)(ds.rootName) ? 1 : 0;
          const {
            rootName: Vs
          } = ds;
          Ys[ss] = null !== ds.open || uj.d.includes(Vs) || Vs.includes("Bookshelf") || Vs.includes("Mailbox") ? 1 : 0, Xs[ss] = null !== (Ns = (0, pj.f)(ss)) && void 0 !== Ns ? Ns : Vs
        }
        return {
          kinds: xs,
          shapes: fs,
          empty: Bs,
          inUse: Gs,
          ownAltActionMessage: Ys,
          placingItems: Xs
        }
      }(), vj
    }

    function Tj() {
      return Object.keys(as.f).filter((ss => as.f[ss].name === ss))
    }

    function yj(ss) {
      var ds;
      const xs = as.f[ss],
        {
          rootName: fs,
          rot: Bs
        } = xs.meta,
        [, ...Gs] = (null !== (ds = xs.rootMetaDesc) && void 0 !== ds ? ds : ss).split("|"),
        Ys = Gs.filter((ss => !("meta" === ss || Hj.test(ss) || (0, Rj.B)(xs) && /^[nesw]+$/.test(ss) || ej.j.includes(fs) && /^[lrud]+$/.test(ss) || Sj.K.includes(fs) && /^(left|right)$/.test(ss))));
      return [fs, ...Ys].map((ss => "fenceGate" === xs.model && ss === `rot${Bs}` ? "rot" + ((Bs - 1) % 2 + 1) : ss)).join("|")
    }

    function Zj(ss, ds) {
      const {
        kinds: xs,
        shapes: fs
      } = Uj();
      return xs[ss] === xs[ds] || fs[ss] === fs[ds]
    }

    function Cj(ss) {
      return 1 === Uj().empty[ss]
    }

    function Aj(ss) {
      return Uj().placingItems[ss]
    }

    function zj(ss) {
      return Wj.get(as.f[ss].meta.rootName)
    }
    var aj = xs(42968),
      lj = xs(856);
    class oj {
      constructor(ss) {
        this.api = ss, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ss) {
        const ds = lj.e.SE;
        this.chunks = [];
        for (let xs = 0; xs < ss.length; xs += 3) {
          const fs = Math.floor(ss[xs] / ds),
            Bs = Math.floor(ss[xs + 1] / ds),
            Gs = Math.floor(ss[xs + 2] / ds);
          this.watches(fs, Bs, Gs) || this.chunks.push(fs, Bs, Gs)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ss = performance.now();
        if (ss - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ss;
        let ds = !1;
        for (let xs = 0; xs < this.chunks.length; xs += 3) {
          const ss = this.api.getChunkVersion(this.chunks[xs], this.chunks[xs + 1], this.chunks[xs + 2]);
          this.versions[xs / 3] !== ss && (this.versions[xs / 3] = ss, ds = !0)
        }
        return ds
      }
      watches(ss, ds, xs) {
        for (let fs = 0; fs < this.chunks.length; fs += 3)
          if (this.chunks[fs] === ss && this.chunks[fs + 1] === ds && this.chunks[fs + 2] === xs) return !0;
        return !1
      }
    }
    var mj = xs(42961);

    function Ij(ss, ds, xs, fs, Bs) {
      if (!ss.isBlockInLoadedChunk(ds, fs - 6, xs) || !ss.isBlockInLoadedChunk(ds, fs + 6 + Bs, xs) || !ss.canModifyBlockAt(ds, fs, xs)) return NaN;
      let Gs = fs - 1;
      if (0 !== ss.getBlockId(ds, Gs, xs)) {
        for (; Gs < fs + 6 && 0 !== ss.getBlockId(ds, Gs + 1, xs);) Gs++;
        return Gs
      }
      for (; Gs > fs - 6;)
        if (Gs--, 0 !== ss.getBlockId(ds, Gs, xs)) return Gs;
      return NaN
    }

    function Qj(ss, ds, xs, fs, Bs) {
      let Gs = 0;
      for (let Ys = fs + 1; Ys <= fs + Bs; Ys++) 0 !== ss.getBlockId(ds, Ys, xs) && Gs++;
      return Gs
    }

    function kj(ss) {
      const ds = new Map;
      for (const Ys of ss) {
        var xs;
        if (Number.isNaN(Ys)) return null;
        ds.set(Ys, (null !== (xs = ds.get(Ys)) && void 0 !== xs ? xs : 0) + 1)
      }
      let fs = NaN,
        Bs = 0;
      for (const [Ys, Xs] of ds)(Xs > Bs || Xs === Bs && Ys < fs) && (fs = Ys, Bs = Xs);
      let Gs = 0;
      for (const Ys of ss) Gs += Math.abs(Ys - fs);
      return Gs
    }

    function Pj(ss, ds, xs, fs) {
      const {
        eye: Bs,
        forward: Gs,
        tanHalfFovX: Ys,
        tanHalfFovY: Xs
      } = ss, [rs, Es] = function(ss) {
        let [ds, xs, fs] = ss;
        const Bs = Math.hypot(ds, fs),
          [Gs, Ys] = [fs / Bs, -ds / Bs];
        return [
          [Gs, 0, Ys],
          [xs * Ys, fs * Gs - ds * Ys, -xs * Gs]
        ]
      }(Gs), [qs, Ns] = [ds * Ys, xs * Xs], Ks = Gs[0] + qs * rs[0] + Ns * Es[0], ws = Gs[1] + Ns * Es[1], Ls = Gs[2] + qs * rs[2] + Ns * Es[2], Vs = (fs - Bs[1]) / ws;
      return Vs > 0 && Vs < 1 / 0 ? [Bs[0] + Vs * Ks, Bs[2] + Vs * Ls] : null
    }
    const nj = "plotsBlueprintPlacementChanged",
      Mj = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class tj {
      constructor(ss, ds) {
        this.api = ss, this.localPlayerId = ds, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ss => {
          var ds, xs, fs, Gs;
          const Ys = null !== (ds = null === (xs = this.placing) || void 0 === xs ? void 0 : xs.rotation) && void 0 !== ds ? ds : 0,
            {
              size: Xs
            } = hs(ss, Ys),
            rs = this.api.JR(this.localPlayerId),
            [Es, qs] = null !== (fs = null !== (Gs = function(ss, ds, xs, fs) {
              const [Bs, Gs, Ys] = ds, [Xs, rs, Es] = [Math.floor(xs[0]), Math.floor(xs[1]), Math.floor(xs[2])], qs = 6 + Math.max(Bs, Ys) / 2, [Ns, Ks] = [Math.ceil(qs + Bs / 2), Math.ceil(qs + Ys / 2)], [ws, Ls] = [Xs - Ns, Es - Ks], [Vs, Fs] = [2 * Ns + 1, 2 * Ks + 1], is = new Float64Array(Vs * Fs), Os = new Uint16Array(Vs * Fs);
              for (let Rs = 0; Rs < Vs; Rs++)
                for (let ds = 0; ds < Fs; ds++) {
                  const xs = Ij(ss, ws + Rs, Ls + ds, rs, Gs);
                  is[Rs * Fs + ds] = xs, Number.isNaN(xs) || (Os[Rs * Fs + ds] = Qj(ss, ws + Rs, Ls + ds, xs, Gs))
                }
              const ps = Math.hypot(fs[0], fs[2]),
                us = [];
              let gs = null,
                es = 1 / 0;
              for (let Rs = 0; Rs + Bs <= Vs; Rs++)
                for (let ss = 0; ss + Ys <= Fs; ss++) {
                  const [ds, Gs] = [ws + Rs, Ls + ss], [rs, Ns] = [ds + Bs / 2 - xs[0], Gs + Ys / 2 - xs[2]], Ks = Math.hypot(rs, Ns);
                  if (Ks > qs || Xs >= ds - 2 && Xs < ds + Bs + 2 && Es >= Gs - 2 && Es < Gs + Ys + 2) continue;
                  us.length = 0;
                  let Vs = 0;
                  for (let xs = 0; xs < Bs; xs++)
                    for (let ds = 0; ds < Ys; ds++) us.push(is[(Rs + xs) * Fs + ss + ds]), Vs += Os[(Rs + xs) * Fs + ss + ds];
                  const Ss = kj(us);
                  if (null === Ss) continue;
                  const bs = Ks + 3 * (Ss + Vs) + (1 - (0 === ps ? 1 : (rs * fs[0] + Ns * fs[2]) / (Ks * ps))) / 2 * 6;
                  bs < es && (es = bs, gs = [ds, Gs])
                }
              return gs
            }(this.api, Xs, rs, this.camera.forward)) && void 0 !== Gs ? Gs : this.cornerOnTarget(Xs)) && void 0 !== fs ? fs : [Math.floor(rs[0]) + 2, Math.floor(rs[2])];
          this.placing = {
            id: ss,
            rotation: Ys,
            corner: [Es, this.playerLevel(), qs],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(Bs, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ss,
            rotation: ds,
            corner: xs
          } = this.placing, Bs = fs[(fs.indexOf(ds) + 1) % fs.length], [Gs, , Ys] = hs(ss, ds).size, [Xs, , rs] = hs(ss, Bs).size;
          this.moveTo(xs[0] + Math.floor(Gs / 2) - Math.floor(Xs / 2), xs[2] + Math.floor(Ys / 2) - Math.floor(rs / 2), Bs)
        }, this.hoverAt = (ss, ds) => {
          this.placing.hover = [ss, ds], this.moveCentreTo(this.camera, ss, ds)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ss, ds) => {
          const xs = this.placing,
            {
              eye: fs,
              forward: Bs,
              tanHalfFovX: Gs,
              tanHalfFovY: Ys
            } = this.camera,
            Xs = {
              eye: [fs[0], fs[1], fs[2]],
              forward: [Bs[0], Bs[1], Bs[2]],
              tanHalfFovX: Gs,
              tanHalfFovY: Ys
            },
            rs = xs.corner[1],
            Es = Pj(Xs, ss, ds, rs);
          xs.hover = null, xs.drag = Es && {
            view: Xs,
            ground: Es,
            corner: [xs.corner[0], xs.corner[2]],
            level: rs
          }
        }, this.dragTo = (ss, ds) => {
          const xs = this.placing.drag,
            fs = xs && Pj(xs.view, ss, ds, xs.level);
          null !== xs && null !== fs && this.moveTo(xs.corner[0] + Math.round(fs[0] - xs.ground[0]), xs.corner[1] + Math.round(fs[1] - xs.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ss = this.view;
          ss.waiting || (ss.blocked ? this.EE({
            ...ss,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ss = this.placing,
            {
              id: ds,
              rotation: xs,
              corner: fs
            } = ss;
          this.api.sendMessageToServer(Bs, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: ds,
            plotsCornerX: fs[0],
            plotsCornerY: fs[1],
            plotsCornerZ: fs[2],
            plotsRotation: xs
          }), ss.sent = {
            atMs: performance.now(),
            corner: [...fs],
            rotation: xs,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(Bs, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new oj(ss), this.meshes = new mj.l(ss)
      }
      getView() {
        return this.view
      }
      zE() {
        const ss = this.placing;
        null !== ss && (null !== ss.sent && !ss.sent.timedOut && performance.now() - ss.sent.atMs > Oj.b ? (ss.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ss) || this.chunkWatch.changed() || this.view.settled !== hj(ss, this.view.blocked)) && this.update())
      }
      afterRender(ss) {
        ! function(ss, ds) {
          for (let xs = 0; xs < 3; xs++) ds.eye[xs] = ss.cameraPosition[xs], ds.forward[xs] = ss.cameraDirection[xs];
          ds.tanHalfFovX = ss.tanHalfFovX, ds.tanHalfFovY = ss.tanHalfFovY
        }(ss, this.camera);
        const ds = this.placing;
        null !== ds && null !== ds.hover && this.moveCentreTo(this.camera, ds.hover[0], ds.hover[1])
      }
      ZE(ss) {
        const ds = this.placing;
        if (null === ds || null === ds.sent || "active" !== ss[0]) return;
        const {
          sent: xs
        } = ds, [, fs, Bs, Gs, Ys, Xs, rs] = ss;
        Bs && fs === ds.id && rs === xs.rotation && Gs === xs.corner[0] && Ys === xs.corner[1] && Xs === xs.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ss) {
        let [ds, , xs] = ss;
        const fs = this.api.getTargetedBlock();
        if (null === fs) return null;
        const [Bs, , Gs] = fs.position;
        return [Bs - Math.floor(ds / 2), Gs - Math.floor(xs / 2)]
      }
      playerLevel() {
        var ss;
        const [ds, xs, fs] = this.api.JR(this.localPlayerId);
        if (null !== (ss = this.api.getLocalPlayerMovement()) && void 0 !== ss && ss.onGround) return Math.ceil(xs - .01);
        const [Bs, Gs, Ys] = [Math.floor(ds), Math.floor(xs), Math.floor(fs)];
        for (let Xs = Gs; Xs >= Gs - 2; Xs--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(Bs, Xs, Ys))) return Xs + 1;
        return Gs
      }
      followPlayerLevel(ss) {
        if (Dj(ss)) return !1;
        const ds = this.playerLevel();
        return ds !== ss.corner[1] && (ss.corner[1] = ds, !0)
      }
      moveCentreTo(ss, ds, xs) {
        const fs = this.placing,
          Bs = Pj(ss, ds, xs, fs.corner[1]);
        if (null !== Bs) {
          const [ss, , ds] = hs(fs.id, fs.rotation).size;
          this.moveTo(Math.round(Bs[0] - ss / 2), Math.round(Bs[1] - ds / 2))
        }
      }
      moveTo(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const fs = this.placing;
        if (Dj(fs)) return;
        const [Bs, Gs, Ys] = fs.corner;
        if (this.centreOnPlot(Bs, Ys) && !this.centreOnPlot(ss, ds, xs))
          if (this.centreOnPlot(ss, Ys, xs)) ds = Ys;
          else {
            if (!this.centreOnPlot(Bs, ds, xs)) return;
            ss = Bs
          } ss === Bs && ds === Ys && xs === fs.rotation || (fs.rotation = xs, fs.corner = [ss, Gs, ds], fs.moved = !0, fs.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ss, ds) {
        let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: fs,
          corner: Bs
        } = this.placing, [Gs, , Ys] = hs(fs, xs).size;
        return this.api.canModifyBlockAt(ss + Math.floor(Gs / 2), Bs[1], ds + Math.floor(Ys / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.EE(null)
      }
      update() {
        const {
          id: ss,
          rotation: ds,
          corner: xs,
          refusals: fs
        } = this.placing, Bs = new mj.k, Gs = [];
        let Ys = !1,
          Xs = 0;
        for (const {
            offset: Ns,
            block: Ks
          }
          of hs(ss, ds).cells) {
          const [ss, ds, fs] = [xs[0] + Ns[0], xs[1] + Ns[1], xs[2] + Ns[2]];
          Gs.push(ss, ds, fs);
          const rs = !this.api.canModifyBlockAt(ss, ds, fs),
            Es = this.api.getBlockId(ss, ds, fs),
            qs = !Cj(Es) && !Zj(this.api.blockNameToBlockId(Ks), Es);
          Ys ||= rs, Xs += qs ? 1 : 0, rs || qs ? Bs.add(ss, ds, fs, mj.d, mj.b) : Bs.add(ss, ds, fs, zj(Ks), Mj, (0, aj.e)(Ks))
        }
        this.chunkWatch.watch(Gs), this.meshes.show(Bs.toArray());
        const rs = this.view,
          Es = Dj(this.placing),
          qs = hj(this.placing, Ys);
        (null === rs || void 0 === rs ? void 0 : rs.id) === ss && rs.blocked === Ys && rs.toClear === Xs && rs.waiting === Es && rs.refusals === fs && rs.settled === qs || this.EE({
          id: ss,
          blocked: Ys,
          toClear: Xs,
          waiting: Es,
          refusals: fs,
          settled: qs
        })
      }
      EE(ss) {
        this.view = ss, Rs.k.EE(nj, ss, !0)
      }
    }

    function hj(ss, ds) {
      let {
        moved: xs,
        stillSinceMs: fs
      } = ss;
      return !ds && performance.now() - fs >= (xs ? 1500 : 6e3)
    }

    function Dj(ss) {
      let {
        sent: ds
      } = ss;
      return null !== ds && !ds.timedOut
    }
    var sd = xs(5948);
    class jd {
      constructor(ss) {
        this.placement = ss, this.press = null
      }
      down(ss) {
        if (null !== this.press) return !1;
        const {
          id: ds,
          mouse: xs,
          x: fs,
          y: Bs,
          atMs: Gs
        } = ss;
        return this.press = {
          id: ds,
          mouse: xs,
          x: fs,
          y: Bs,
          atMs: Gs,
          moved: !1
        }, xs || this.placement.beginDrag(ss.ndcX, ss.ndcY), !0
      }
      move(ss) {
        const ds = this.press;
        null !== ds && ds.id === ss.id && (ds.moved ||= Math.hypot(ss.x - ds.x, ss.y - ds.y) > 8), ss.mouse ? this.placement.hoverAt(ss.ndcX, ss.ndcY) : (null === ds || void 0 === ds ? void 0 : ds.id) === ss.id && this.placement.dragTo(ss.ndcX, ss.ndcY)
      }
      up(ss) {
        const ds = this.press;
        (null === ds || void 0 === ds ? void 0 : ds.id) === ss.id && (this.move(ss), this.end(), !ds.moved && (ds.mouse || ss.atMs - ds.atMs <= 250) && this.placement.tap())
      }
      cancel(ss) {
        var ds;
        (null === (ds = this.press) || void 0 === ds ? void 0 : ds.id) === ss && this.end()
      }
      leave(ss) {
        let {
          id: ds,
          mouse: xs
        } = ss;
        xs && this.placement.endHover(), this.cancel(ds)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const dd = "PlotsPlacementLayer";

    function xd(ss) {
      let {
        placement: ds
      } = ss;
      return null === (0, rs.f)(nj, ds.getView()) ? null : (0, Cs.jsx)(fd, {
        placement: ds
      })
    }

    function fd(ss) {
      let {
        placement: ds
      } = ss;
      (0, sd.c)(!0, !0, dd);
      const xs = (0, Gs.useMemo)((() => new jd(ds)), [ds]);
      return (0, Cs.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ss => {
          "mouse" === ss.pointerType && 0 !== ss.button || !xs.down(Jd(ss)) || ss.currentTarget.setPointerCapture(ss.pointerId)
        },
        onPointerMove: ss => {
          xs.move(Jd(ss))
        },
        onPointerUp: ss => {
          xs.up(Jd(ss))
        },
        onPointerCancel: ss => {
          xs.cancel(ss.pointerId)
        },
        onLostPointerCapture: ss => {
          xs.cancel(ss.pointerId)
        },
        onPointerLeave: ss => {
          xs.leave(Jd(ss))
        },
        "aria-hidden": !0
      })
    }

    function Jd(ss) {
      const {
        left: ds,
        top: xs,
        width: fs,
        height: Bs
      } = ss.currentTarget.getBoundingClientRect();
      return {
        id: ss.pointerId,
        mouse: "mouse" === ss.pointerType,
        x: ss.clientX,
        y: ss.clientY,
        ndcX: (ss.clientX - ds) / fs * 2 - 1,
        ndcY: 1 - (ss.clientY - xs) / Bs * 2,
        atMs: ss.timeStamp
      }
    }

    function Bd() {
      return (0, Fj.p)().some((ss => ss !== Fj.b && ss !== dd))
    }
    const Gd = 2500;

    function Yd(ss) {
      let {
        hud: ds,
        guide: xs,
        tracker: fs,
        placement: Bs,
        children: Ys
      } = ss;
      const {
        t: Ns
      } = (0, qs.I)(), {
        isTouchScreen: Ks
      } = (0, Xs.o)(["isTouchScreen"]), ws = (0, rs.f)(fj, ds.getGuide()), Ls = (0, rs.f)(xj, ds.getPlot()), Vs = (0, rs.f)(Ds, fs.get()), Fs = function(ss) {
        const {
          openInGameMenuName: ds,
          openEverythingMenuName: xs,
          loadingOverlayVisible: fs
        } = (0, Xs.o)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), Bs = (0, ij.b)(), [Ys, Es] = (0, Gs.useState)(Bd);
        (0, Gs.useEffect)((() => {
          const ss = () => {
            Es(Bd())
          };
          ss();
          const ds = (0, Fj.l)(ss),
            xs = (0, Fj.k)(ss);
          return () => {
            ds(), xs()
          }
        }), []);
        const qs = (0, rs.f)(nj, ss.getView()),
          Ns = "clientGame" === ds;
        return {
          hudHidden: Bs || fs,
          journalOpen: Ns,
          covered: Ys || null !== xs || null !== ds && !Ns,
          placing: null === qs ? null : qs.settled ? "placeBuild" : "placeSpot"
        }
      }(Bs), is = function(ss, ds, xs) {
        return "none" === ss[0] || xs.hudHidden || xs.journalOpen || xs.covered ? null : null !== xs.placing ? xs.placing : null !== ds ? "build" : "choose" === ss[1] ? "openJournal" : null
      }(ws, null === Vs ? null : Vs.id, Fs), Os = function() {
        const [ss, ds] = (0, Gs.useState)(null), [xs, fs] = (0, Gs.useState)(!1);
        return (0, rs.e)(Jj, (() => {
          ds(performance.now())
        })), (0, Gs.useEffect)((() => {
          if (null === ss) return;
          const ds = window.setTimeout((() => {
              fs(!0)
            }), Gd),
            xs = window.setTimeout((() => {
              fs(!1)
            }), 7500);
          return () => {
            window.clearTimeout(ds), window.clearTimeout(xs)
          }
        }), [ss]), xs
      }() && !Fs.hudHidden && !Fs.covered && !Fs.journalOpen && null === Fs.placing, [ps, us] = (0, Gs.useState)(!1);
      (0, Gs.useEffect)((() => {
        Fs.journalOpen && us(!0)
      }), [Fs.journalOpen]);
      const [gs, Rs] = (0, Gs.useState)(null), [Ss, bs] = (0, Gs.useState)(null), [Ws, cs] = (0, Gs.useState)(null), Hs = (0, Gs.useMemo)((() => ({
        hint: is,
        journalRef: Rs,
        placementCardRef: bs,
        buildRef: cs
      })), [is]), vs = "plot" === Ls[0] && "own" === Ls[5], Us = Ks && !ps && vs ? {
        onSkip: xs.skip
      } : null;
      return (0, Cs.jsxs)(es.Provider, {
        value: Hs,
        children: [Ys, "openJournal" === is && null !== gs && (0, Cs.jsx)(qj, {
          target: gs,
          placement: "left",
          spotlight: Us,
          children: Ks ? Ns("plotsGame:guideOpenJournal") : Ns("plotsGame:guideOpenJournalKeys", {
            key: (0, Es.q)(As)
          })
        }), "placeSpot" === is && null !== Ss && (0, Cs.jsxs)(Cs.Fragment, {
          children: [Ks && (0, Cs.jsx)(Vj, {}), (0, Cs.jsx)(qj, {
            target: Ss,
            placement: "top",
            children: Ns(Ks ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === is && null !== Ws && null !== Ss && (0, Cs.jsx)(qj, {
          target: Ks ? Ws : Ss,
          placement: "top",
          children: Ns(Ks ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === is && null !== Vs && (0, Cs.jsx)(wj, {
          progress: Vs,
          guide: xs
        }), Os && null !== gs && (0, Cs.jsx)(qj, {
          target: gs,
          placement: "left",
          children: Ns("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Xd = xs(41767),
      rd = xs(41776);
    class Ed {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.nextCell = xs, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ss => {
          this.hand = ss
        }
      }
      afterRender(ss) {
        const ds = this.hand;
        if (null === ds) return;
        const xs = this.nextCell.get();
        if (null === xs) return void(0, Xd.g)(ds, !0);
        const fs = (0, rd.c)(ds, ss, this.api.getPositionView(this.localPlayerId), xs, 1, 40);
        null !== fs && (0, Xd.c)(ds, Math.round(100 * fs.x) / 100, Math.round(100 * fs.y) / 100)
      }
    }
    var qd = xs(1774),
      Nd = xs(5944),
      Kd = xs(1192);
    const wd = {
        farm_hut: xs.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: xs.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: xs.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: xs.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: xs.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: xs.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: xs.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: xs.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: xs.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: xs.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: xs.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: xs.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Ld = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Vd = ["market_stand", "rusticHome_tent", "farm_hut"].map((ss => ({
        id: ss,
        blocks: hs(ss, 0).cells.length
      }))).sort(((ss, ds) => ss.blocks - ds.blocks)).map(((ss, ds) => ({
        ...ss,
        effortKey: Ld[ds]
      })));

    function Fd(ss) {
      let {
        onBuild: ds
      } = ss;
      const {
        t: xs
      } = (0, qs.I)();
      return (0, Cs.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Cs.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Cs.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: xs("plotsGame:guidePickTitle")
          }), (0, Cs.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Cs.jsx)("img", {
              src: Yj,
              alt: "",
              draggable: !1
            }), xs("plotsGame:guidePickNote")]
          }), (0, Cs.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Vd.map((ss => {
              let {
                id: fs,
                blocks: Bs,
                effortKey: Gs
              } = ss;
              return (0, Cs.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Cs.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    ds(fs)
                  },
                  children: (0, Cs.jsx)("img", {
                    src: wd[fs],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Cs.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Cs.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Cs.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: xs(cs(fs).displayName.translationKey)
                    }), (0, Cs.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: xs(Gs)
                    }), (0, Cs.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: xs("plotsGame:journalBlocks", {
                        blocks: String(Bs)
                      })
                    })]
                  }), (0, Cs.jsx)(qd.l, {
                    onClick: () => {
                      ds(fs)
                    },
                    children: xs("plotsGame:placementBuild")
                  })]
                })]
              }, fs)
            }))
          })]
        })
      })
    }

    function Od(ss) {
      let {
        direction: ds,
        disabled: xs,
        onTurn: fs
      } = ss;
      const {
        t: Bs
      } = (0, qs.I)();
      return (0, Cs.jsx)("div", {
        className: Ks()("PlotsJournalArrow", ds),
        children: (0, Cs.jsx)(qd.e, {
          disabled: xs,
          ariaLabel: Bs("Forward" === ds ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            fs(ds)
          },
          children: (0, Cs.jsx)(Fs.e, {
            name: "angle-up"
          })
        })
      })
    }
    var pd = xs(10969);
    const ud = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function gd(ss) {
      let {
        page: ds,
        building: xs,
        onBuild: fs,
        onPutAway: Bs
      } = ss;
      const {
        t: Gs
      } = (0, qs.I)(), {
        displayName: Ys,
        tier: Xs
      } = cs(ds.id), rs = hs(ds.id, 0).cells.length, Es = "locked" === ds.state, Ns = xs ? qd.e : qd.l;
      return (0, Cs.jsxs)("article", {
        className: Ks()("PlotsJournalPage", {
          Locked: Es
        }),
        children: [(0, Cs.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Gs(Ys.translationKey)
        }), (0, Cs.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Gs(ud[Xs]), " \xb7 ", Gs("plotsGame:journalBlocks", {
            blocks: String(rs)
          })]
        }), (0, Cs.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Ws.map((ss => (0, Cs.jsx)("img", {
            className: Ks()({
              Shown: ss === ds.id
            }),
            src: wd[ss],
            alt: "",
            draggable: !1
          }, ss))), "completed" === ds.state && (0, Cs.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Gs("plotsGame:journalBuilt")
          }), Es && (0, Cs.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Cs.jsx)(Fs.e, {
              name: "lock"
            })
          })]
        }), null !== ds.note && (0, Cs.jsx)("p", {
          className: "PlotsJournalNote",
          children: Gs(ds.note)
        }), (0, Cs.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === ds.state && (0, Cs.jsx)("p", {
            className: "PlotsJournalHint",
            children: Gs("plotsGame:journalLocked", {
              name: Gs(cs(ds.unlockedBy).displayName.translationKey)
            })
          }), ds.active && (0, Cs.jsxs)(Cs.Fragment, {
            children: [(0, Cs.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Gs("plotsGame:journalBuilding")
            }), (0, Cs.jsx)(qd.g, {
              onClick: Bs,
              children: Gs("plotsGame:journalPutAway")
            })]
          }), !Es && !ds.active && (0, Cs.jsx)(Ns, {
            onClick: () => {
              fs(ds.id)
            },
            children: Gs("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ed(ss) {
      let {
        className: ds,
        page: xs,
        hidden: fs,
        building: Bs,
        journal: Ys
      } = ss;
      const Xs = (0, Gs.useRef)(null);
      return (0, pd.d)(Xs, fs), (0, Cs.jsxs)("div", {
        ref: Xs,
        className: Ks()("PlotsJournalSide", ds),
        children: [void 0 !== xs && (0, Cs.jsx)(gd, {
          page: xs,
          building: Bs,
          onBuild: Ys.build,
          onPutAway: Ys.putAway
        }), void 0 === xs && (0, Cs.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Rd = xs(2304);

    function Sd(ss) {
      return Math.cos((0, Rd.o)(ss))
    }

    function bd(ss) {
      return (0, Rd.I)(Math.acos(Sj.e.clamp(ss, -1, 1)))
    }

    function Wd(ss, ds, xs, fs, Bs) {
      const Gs = Math.abs(ds - ss),
        Ys = (0, Rd.I)(Bs / (xs * Math.abs(Math.sin((0, Rd.o)(ss))))),
        Xs = 450 * Math.min(1, Gs / fs),
        rs = Ys > 0 ? 3 * Gs / Ys : 1 / 0;
      return Math.round(Math.max(120, Math.min(Xs, rs)))
    }
    class cd {
      constructor() {
        this.samples = []
      }
      add(ss, ds) {
        for (this.samples.push({
            x: ss,
            at: ds
          }); ds - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ss = this.samples[0],
          ds = this.samples[this.samples.length - 1];
        return ds.at > ss.at ? (ds.x - ss.x) / (ds.at - ss.at) : 0
      }
    }
    var Hd = xs(4989);

    function vd(ss) {
      return bd(new DOMMatrixReadOnly(getComputedStyle(ss).transform).m11)
    }

    function Ud(ss, ds) {
      ss.style.transform = `rotateY(${-ds}deg)`, ss.classList.add("Turning")
    }

    function Td(ss, ds, xs) {
      const [fs, Bs] = (0, Gs.useState)(xs), Ys = (0, Gs.useRef)(null), Xs = (0, Gs.useRef)(null), rs = (0, Gs.useRef)({
        Forward: null,
        Back: null
      }), Es = ds ? 2 : 1, qs = ds ? 180 : 90, Ns = fs - fs % Es, Ks = Ns > 0, ws = Ns + Es < ss, Ls = (0, Gs.useCallback)((() => {
        const ss = Xs.current;
        return null === ss ? Ns : (Xs.current = null, ss.animation.cancel(), (ds = rs.current[ss.direction]).style.transform = "", ds.classList.remove("Turning"), null === ss.next ? Ns : (Bs(ss.next), ss.next));
        var ds
      }), [Ns]), Vs = (0, Gs.useCallback)(((ss, ds, xs, fs) => {
        const Bs = rs.current[ss],
          Gs = vd(Bs),
          Ys = ds === ("Forward" === ss) ? qs : 0;
        Ud(Bs, Ys);
        const Ns = Bs.animate([{
          transform: `rotateY(${-Gs}deg)`
        }, {
          transform: `rotateY(${-Ys}deg)`
        }], {
          duration: (0, Hd.c)() ? 0 : Wd(Gs, Ys, Bs.offsetWidth, qs, Ys > Gs ? -xs : xs),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Xs.current = {
          direction: ss,
          animation: Ns,
          next: ds ? fs + ("Forward" === ss ? Es : -Es) : null
        }, Ns.onfinish = () => {
          var ss;
          (null === (ss = Xs.current) || void 0 === ss ? void 0 : ss.animation) === Ns && Ls()
        }
      }), [Es, qs, Ls]), Fs = (0, Gs.useCallback)((ds => {
        if (null !== Ys.current) return;
        const xs = Ls();
        ("Forward" === ds ? xs + Es < ss : xs > 0) && Vs(ds, !0, 0, xs)
      }), [Ls, Vs, Es, ss]);
      (0, Gs.useEffect)((() => () => {
        var ss;
        null === (ss = Xs.current) || void 0 === ss || ss.animation.cancel()
      }), []), (0, Gs.useEffect)((() => {
        const ss = ss => {
          var ds;
          ss.pointerId !== (null === (ds = Ys.current) || void 0 === ds ? void 0 : ds.pointerId) || Ys.current.following || (Ys.current = null)
        };
        return window.addEventListener("pointerup", ss), () => {
          window.removeEventListener("pointerup", ss)
        }
      }), []);
      const is = (ss, ds, xs) => {
          const fs = function(ss, ds, xs, fs) {
            return (ss < 0 ? xs : fs) ? Sj.e.clampAbs(ss, ds) : Math.sign(ss) * ds * (1 - 1 / (.55 * Math.abs(ss) / ds + 1))
          }(ss.base + xs, Es * ss.width, ws, Ks);
          return "Forward" === ds ? Math.min(fs, 0) : Math.max(fs, 0)
        },
        Os = (ss, ds) => {
          const xs = Ys.current;
          if (Ys.current = null, null === xs.direction) return;
          xs.speed.add(ss, ds);
          const fs = xs.speed.get(),
            Bs = is(xs, xs.direction, ss - xs.x);
          Vs(xs.direction, null !== function(ss, ds, xs, fs, Bs) {
            if (Math.abs(ds) >= .3 ? Math.sign(ds) !== Math.sign(ss) : Math.abs(ss) < .5 * xs) return null;
            const Gs = ss < 0 ? "Forward" : "Back";
            return ("Forward" === Gs ? fs : Bs) ? Gs : null
          }(Bs, fs, Es * xs.width, ws, Ks), fs, Ns)
        },
        ps = {
          onPointerDown: ss => {
            var ds;
            if (!ss.isPrimary || 0 !== ss.button || null !== Xs.current && null !== ss.target.closest("button")) return;
            const xs = new cd;
            xs.add(ss.clientX, ss.timeStamp);
            const fs = rs.current.Forward.offsetWidth,
              Bs = Xs.current;
            Xs.current = null;
            let Gs = 0;
            if (null !== Bs) {
              const ds = rs.current[Bs.direction],
                xs = vd(ds);
              Bs.animation.cancel(), Ud(ds, xs), Gs = function(ss, ds, xs, fs) {
                return (ss < 0 ? xs : fs) ? ss : Math.sign(ss) * ds * (1 / (1 - Math.min(Math.abs(ss) / ds, .99)) - 1) / .55
              }(function(ss, ds, xs, fs) {
                return xs * (Sd(ds) - Sd("Forward" === ss ? 0 : fs))
              }(Bs.direction, xs, fs, qs), Es * fs, ws, Ks), ss.currentTarget.setPointerCapture(ss.pointerId)
            }
            Ys.current = {
              pointerId: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              base: Gs,
              width: fs,
              following: null !== Bs,
              direction: null !== (ds = null === Bs || void 0 === Bs ? void 0 : Bs.direction) && void 0 !== ds ? ds : null,
              speed: xs
            }
          },
          onPointerMove: ss => {
            const ds = Ys.current;
            if (null === ds || ss.pointerId !== ds.pointerId) return;
            if (0 === ss.buttons) return void Os(ss.clientX, ss.timeStamp);
            const xs = ss.clientX - ds.x;
            !ds.following && function(ss, ds) {
              return Math.abs(ss) > 8 && Math.abs(ss) > Math.abs(ds)
            }(xs, ss.clientY - ds.y) && (ds.following = !0, ds.direction = xs < 0 ? "Forward" : "Back", ss.currentTarget.setPointerCapture(ss.pointerId)), null !== ds.direction && (ds.speed.add(ss.clientX, ss.timeStamp), Ud(rs.current[ds.direction], function(ss, ds, xs, fs) {
              const Bs = xs * Sd("Forward" === ss ? 0 : fs) + ds;
              return Sj.e.clamp(bd(Bs / xs), 0, fs)
            }(ds.direction, is(ds, ds.direction, xs), ds.width, qs)))
          },
          onPointerUp: ss => {
            var ds;
            ss.pointerId === (null === (ds = Ys.current) || void 0 === ds ? void 0 : ds.pointerId) && Os(ss.clientX, ss.timeStamp)
          },
          onPointerCancel: ss => {
            const ds = Ys.current;
            ss.pointerId === (null === ds || void 0 === ds ? void 0 : ds.pointerId) && (Ys.current = null, null !== ds.direction && Vs(ds.direction, !1, 0, Ns))
          }
        };
      return {
        first: Ns,
        step: Es,
        canGoBack: Ks,
        canGoForward: ws,
        turnPage: Fs,
        leaves: rs,
        pagesHandlers: ps
      }
    }

    function yd(ss, ds) {
      return ss > ds && ss >= 600
    }

    function Zd(ss) {
      let {
        journal: ds,
        hud: xs,
        guide: fs
      } = ss;
      const {
        t: Bs
      } = (0, qs.I)(), Xs = (0, rs.f)(ys, ds.getPages()), Es = (0, rs.f)(fj, xs.getGuide()), Ns = Xs.find((ss => ss.active)), ws = (Ls = Es, Vs = void 0 === Ns ? null : Ns.id, "active" === Ls[0] && null === Vs);
      var Ls, Vs;
      const Fs = (0, Kd.m)(yd),
        {
          first: is,
          step: Os,
          canGoBack: gs,
          canGoForward: es,
          turnPage: Rs,
          leaves: Ss,
          pagesHandlers: bs
        } = Td(Xs.length, Fs, (() => function(ss) {
          const ds = ss.findIndex((ss => ss.active));
          return -1 !== ds ? ds : Math.max(0, ss.findIndex((ss => "open" === ss.state)))
        }(Xs)));
      (0, Gs.useEffect)((() => {
        ds.onOpened()
      }), [ds]), (0, ps.d)((ss => !ws && ("ArrowLeft" === ss.code || "ArrowRight" === ss.code) && !(0, us.isTypingInInput)()), (ss => {
        ss.stopPropagation(), Rs("ArrowLeft" === ss.code ? "Back" : "Forward")
      }));
      const Ws = void 0 !== Ns,
        cs = (ss, xs, fs) => (0, Cs.jsx)(ed, {
          className: ss,
          page: xs >= 0 && xs < Xs.length ? Xs[xs] : void 0,
          hidden: fs,
          building: Ws,
          journal: ds
        });
      return (0, Cs.jsx)(Nd.e, {
        close: Ys.q,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Cs.jsxs)("section", {
          className: Ks()("PlotsJournal", {
            Spread: Fs
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": Bs("plotsGame:journalTitle"),
          children: [(0, Cs.jsx)(qd.i, {
            className: "PlotsJournalClose",
            onClick: Ys.q
          }), "active" === Es[0] && (0, Cs.jsx)(Ej, {
            className: "PlotsJournalGuideSkip",
            onSkip: fs.skip
          }), ws && (0, Cs.jsx)(Fd, {
            onBuild: ds.build
          }), !ws && (0, Cs.jsx)(Od, {
            direction: "Back",
            disabled: !gs,
            onTurn: Rs
          }), (0, Cs.jsx)("div", {
            hidden: ws,
            className: "PlotsJournalBookPages",
            ...bs,
            children: (0, Cs.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Fs && cs("Left", is - 2, !0), cs("Right", is + 2 * Os - 1, !0), (0, Cs.jsxs)("div", {
                ref: ss => {
                  Ss.current.Back = ss
                },
                className: "PlotsJournalLeaf Back",
                children: [cs("Recto", is - 1, !0), Fs && cs("Verso", is, !1)]
              }), (0, Cs.jsxs)("div", {
                ref: ss => {
                  Ss.current.Forward = ss
                },
                className: "PlotsJournalLeaf Forward",
                children: [cs("Recto", is + Os - 1, !1), Fs && cs("Verso", is + Os, !0)]
              })]
            })
          }), !ws && (0, Cs.jsx)(Od, {
            direction: "Forward",
            disabled: !es,
            onTurn: Rs
          })]
        })
      })
    }

    function Cd(ss, ds, xs, fs, Bs) {
      const Gs = Math.hypot(...ds.dir);
      if (!Number.isFinite(Gs) || 0 === Gs) return -1;
      const {
        from: Ys,
        reach: Xs,
        solid: rs
      } = ds, Es = [ds.dir[0] / Gs, ds.dir[1] / Gs, ds.dir[2] / Gs], qs = null === rs ? Xs : Math.min(Xs, function(ss, ds, xs) {
        const fs = Ad(ss, ds, xs);
        if (fs !== 1 / 0) return fs;
        return (xs[0] + .5 - ss[0]) * ds[0] + (xs[1] + .5 - ss[1]) * ds[1] + (xs[2] + .5 - ss[2]) * ds[2]
      }(Ys, Es, rs) + .75);
      let Ns = -1,
        Ks = 1 / 0,
        ws = 1 / 0;
      for (let Ls = 0; Ls < ss.length; Ls += 4) {
        const ds = [ss[Ls], ss[Ls + 1], ss[Ls + 2]],
          Gs = Bs(Ls) ? Xs : qs;
        let rs = -1,
          Vs = Ad(Ys, Es, ds);
        if (Vs > Gs) {
          const ss = [ds[0] + .5 - Ys[0], ds[1] + .5 - Ys[1], ds[2] + .5 - Ys[2]];
          if (Vs = ss[0] * Es[0] + ss[1] * Es[1] + ss[2] * Es[2], Vs <= 0 || Vs > Gs) continue;
          if (rs = Math.hypot(ss[0] - Vs * Es[0], ss[1] - Vs * Es[1], ss[2] - Vs * Es[2]), rs > .7 || !fs(Ls)) continue
        }(rs < Ks || rs === Ks && Vs < ws) && xs(Ls) && (Ns = Ls, Ks = rs, ws = Vs)
      }
      return Ns
    }

    function Ad(ss, ds, xs) {
      let fs = 0,
        Bs = 1 / 0;
      for (let Gs = 0; Gs < 3; Gs++) {
        const Ys = xs[Gs] - ss[Gs];
        if (0 === ds[Gs]) {
          if (Ys > 0 || Ys + 1 < 0) return 1 / 0;
          continue
        }
        const Xs = Ys / ds[Gs],
          rs = (Ys + 1) / ds[Gs];
        fs = Math.max(fs, Math.min(Xs, rs)), Bs = Math.min(Bs, Math.max(Xs, rs))
      }
      return fs <= Bs ? fs : 1 / 0
    }
    var zd = xs(40077),
      ld = xs(41298),
      od = xs(41798);
    const md = [1, 1, 1];
    class Id {
      constructor(ss) {
        this.api = ss, this.meshes = null, this.shown = null
      }
      show(ss) {
        if (!(0, zd.h)(ss, this.shown))
          if (this.shown = null === ss ? null : [ss[0], ss[1], ss[2]], null !== this.meshes)
            for (const ds of this.meshes) this.api.setGameMesh(ds, null === ss ? {
              visible: !1
            } : {
              anchor: ss,
              visible: !0
            });
          else if (null !== ss) {
          const ds = [ld.g, ld.g, ld.g, 0, 0, 0];
          this.meshes = [this.build([ds], ld.i, ss), this.build((0, ld.c)(), ld.n, ss)]
        }
      }
      dispose() {
        for (const ds of null !== (ss = this.meshes) && void 0 !== ss ? ss : []) {
          var ss;
          this.api.disposeGameMesh(ds)
        }
        this.meshes = null, this.shown = null
      }
      build(ss, ds, xs) {
        return (0, od.o)(this.api, ss, {
          rgb: md,
          alpha: ds,
          onTop: !0
        }, xs)
      }
    }

    function Qd(ss, ds) {
      const xs = lj.e.uV / 2;
      return ss[0] < ds[0] + xs && ss[0] + 1 > ds[0] - xs && ss[1] < ds[1] + lj.e.gV && ss[1] + 1 > ds[1] && ss[2] < ds[2] + xs && ss[2] + 1 > ds[2] - xs
    }

    function kd(ss, ds) {
      return ss.getClientOption(ds, "blockReach") + 1
    }
    class Pd {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.foreseen = xs, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ss) {
        this.cells = ss
      }
      playerMoved() {
        return nd(this.api.getPositionView(this.localPlayerId)).some(((ss, ds) => ss !== this.playerCells[ds]))
      }
      RN(ss) {
        const ds = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...nd(ds)), this.next = this.pickFrom(null === ss ? [ds[0], ds[1] + 1, ds[2]] : (0, zd.e)(ss), (() => !1)), this.next
      }
      pickFrom(ss, ds) {
        const xs = this.api.getPositionView(this.localPlayerId),
          fs = [xs[0], xs[1] + lj.e.gV * lj.e.playerEyeToHeightRatio, xs[2]],
          Bs = kd(this.api, this.localPlayerId),
          {
            cells: Gs
          } = this,
          Ys = ss => [Gs[ss], Gs[ss + 1], Gs[ss + 2]],
          Xs = function(ss, ds, xs, fs, Bs, Gs) {
            let Ys = -1,
              Xs = -1,
              rs = 1 / 0;
            for (let Es = 0; Es < ss.length; Es += ds) {
              const ds = (Gs(Es) ? 2 : 0) + (fs(Es) ? 1 : 0);
              if (ds < Xs || Bs(Es)) continue;
              const qs = (ss[Es] + .5 - xs[0]) ** 2 + (ss[Es + 1] + .5 - xs[1]) ** 2 + (ss[Es + 2] + .5 - xs[2]) ** 2;
              (ds > Xs || qs < rs) && (Ys = Es, Xs = ds, rs = qs)
            }
            return Ys
          }(Gs, 4, ss, (ss => 1 === Gs[ss + 3]), (ss => {
            const fs = Ys(ss);
            return Qd(fs, xs) || this.foreseen.has(fs.join()) || ds(fs)
          }), (ss => function(ss, ds, xs) {
            return (ds[0] + .5 - ss[0]) ** 2 + (ds[1] + .5 - ss[1]) ** 2 + (ds[2] + .5 - ss[2]) ** 2 <= xs ** 2
          }(fs, Ys(ss), Bs)));
        return -1 === Xs ? null : Ys(Xs)
      }
    }

    function nd(ss) {
      let [ds, xs, fs] = ss;
      const Bs = lj.e.uV / 2;
      return [Math.floor(ds), Math.floor(xs), Math.floor(fs), Math.floor(ds - Bs), Math.floor(ds + Bs), Math.floor(xs + lj.e.gV), Math.floor(fs - Bs), Math.floor(fs + Bs)]
    }
    class Md {
      constructor(ss, ds, xs) {
        this.api = ss, this.localPlayerId = ds, this.pickNext = xs, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ss) {
        const [ds, , xs] = ss.cameraDirection, fs = Math.hypot(ds, xs);
        fs > .001 && (this.heading = [ds / fs, xs / fs])
      }
      tapped(ss, ds, xs) {
        const fs = kd(this.api, this.localPlayerId),
          {
            origin: Bs,
            direction: Gs
          } = this.api.getActionRay(),
          Ys = [...Bs],
          Xs = [
            [Ys, [Ys[0] + Gs[0] * fs, Ys[1] + Gs[1] * fs, Ys[2] + Gs[2] * fs]]
          ];
        null !== ss && Xs.push([Ys, (0, zd.e)(ss)]), this.tap = {
          lines: Xs,
          next: ds,
          ms: xs
        }
      }
      filled(ss, ds) {
        this.tap = null, this.turnFrom(ss, ds), this.retry(ds)
      }
      arrived(ss, ds) {
        const {
          tap: xs
        } = this;
        if (null === xs || ds - xs.ms > 1500) return null;
        const fs = (0, zd.e)(ss);
        return (0, zd.h)(xs.next, ss) || xs.lines.some((ss => {
          let [ds, xs] = ss;
          return function(ss, ds, xs) {
            const fs = [xs[0] - ds[0], xs[1] - ds[1], xs[2] - ds[2]],
              Bs = [ss[0] - ds[0], ss[1] - ds[1], ss[2] - ds[2]],
              Gs = fs[0] ** 2 + fs[1] ** 2 + fs[2] ** 2,
              Ys = 0 === Gs ? 0 : Math.min(1, Math.max(0, (Bs[0] * fs[0] + Bs[1] * fs[1] + Bs[2] * fs[2]) / Gs));
            return Math.hypot(Bs[0] - fs[0] * Ys, Bs[1] - fs[1] * Ys, Bs[2] - fs[2] * Ys)
          }(fs, ds, xs) <= .9
        })) ? (this.tap = null, this.turnFrom(ss, ds), xs.ms) : null
      }
      turnFrom(ss, ds) {
        this.pending = {
          from: ss,
          ms: ds,
          turnMs: Math.max(50, Math.min(250, ds - this.lastFillMs))
        }, this.lastFillMs = ds
      }
      retry(ss) {
        const {
          pending: ds
        } = this;
        if (null === ds) return;
        if (ss - ds.ms > 1500) return void(this.pending = null);
        const xs = this.pickNext((0, zd.e)(ds.from), (ss => (0, zd.h)(ss, ds.from)));
        if (null === xs) return;
        this.pending = null;
        const {
          turning: fs
        } = this;
        if (null !== fs && ss < fs.endMs && (0, zd.h)(fs.to, xs)) return;
        const Bs = this.api.getActionRay().origin,
          Gs = [xs[0] + .5 - Bs[0], xs[1] + .5 - Bs[1], xs[2] + .5 - Bs[2]],
          Ys = Math.hypot(Gs[0], Gs[2]);
        if (Ys < .3) {
          const ss = Math.max(Ys, .001);
          Gs[0] = this.heading[0] * ss, Gs[2] = this.heading[1] * ss
        }
        this.api.turnCamera(Gs, ds.turnMs), this.turning = {
          to: xs,
          endMs: ss + ds.turnMs
        }
      }
    }
    class td {
      constructor(ss, ds, xs, fs) {
        this.api = ss, this.localPlayerId = ds, this.juice = xs, this.tracker = fs, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new oj(ss), this.meshes = new mj.l(ss), this.outline = new Id(ss), this.nextCell = new Pd(ss, ds, this.foreseen), this.turn = new Md(ss, ds, ((ss, ds) => this.nextCell.pickFrom(ss, ds)))
      }
      ZE(ss) {
        const ds = "active" === ss[0] ? `${ss[1]}|${ss[3]}|${ss[4]}|${ss[5]}|${ss[6]}` : "";
        if ("active" !== ss[0]) "built" === ss[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , xs, fs, Bs, Gs] = ss;
          ds !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = xs) : xs === this.layerY ? this.burstUnlisted(fs) : xs > this.layerY && this.finishLayer(xs), this.layerY = xs, this.layerCells.has(xs) || this.layerCells.set(xs, fs.filter(hd)), this.ghostCells = fs, this.palette = Bs, this.occupiedCells = Gs
        }
        ds !== this.blueprint && (this.tracker.show("active" === ss[0] && ss[2] ? {
          id: ss[1],
          y: ss[4]
        } : null), this.blueprint = ds, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ss => this.api.blockNameToBlockId(ss))), this.chunkWatch.watch([...this.ghostCells.filter(hd), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ss) {
        this.burstUnlisted([]), ss > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ss)
      }
      zE() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ss = performance.now();
        let ds = !1;
        for (const [fs, Bs] of this.foreseen) {
          var xs;
          if (ss - Bs > 1e3) this.foreseen.delete(fs), ds = !0, (null === (xs = this.lastFilled) || void 0 === xs ? void 0 : xs.join()) === fs && (this.lastFilled = this.lastSeenFilled)
        }(ds || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ss) {
        const ds = new Set;
        for (let Bs = 0; Bs < ss.length; Bs += 4) ds.add(`${ss[Bs]},${ss[Bs+1]},${ss[Bs+2]}`);
        const xs = [],
          {
            ghostCells: fs
          } = this;
        for (let Bs = 0; Bs < fs.length; Bs += 4) {
          const ss = `${fs[Bs]},${fs[Bs+1]},${fs[Bs+2]}`;
          !ds.has(ss) && this.open.delete(ss) && xs.push(this.filledCell(Bs))
        }
        this.burst(xs)
      }
      refresh() {
        const {
          ghostCells: ss,
          palette: ds,
          occupiedCells: xs
        } = this, fs = new mj.k, Bs = new Set, Gs = [], Ys = [];
        let Xs = 0;
        for (let rs = 0; rs < ss.length; rs += 4) {
          const [xs, Es, qs, Ns] = [ss[rs], ss[rs + 1], ss[rs + 2], ss[rs + 3]], Ks = this.api.getBlockId(xs, Es, qs), ws = `${xs},${Es},${qs}`, Ls = Zj(this.blockIds[Ns], Ks);
          !Ls && Cj(Ks) ? fs.add(xs, Es, qs, zj(ds[Ns]), mj.g, (0, aj.e)(ds[Ns])) : Ls ? this.open.has(ws) && Gs.push(this.filledCell(rs)) : fs.add(xs, Es, qs, mj.d, mj.b), Ls || Xs++, !Ls && this.api.isBlockInLoadedChunk(xs, Es, qs) && (Bs.add(ws), Ys.push(xs, Es, qs, Cj(Ks) ? 0 : 1))
        }
        this.open = Bs, this.nextCell.setCells(Ys), this.tracker.update(this.layerY, this.topLayerY, Xs);
        for (let rs = 0; rs < xs.length; rs += 3) {
          const [ss, ds, Bs] = [xs[rs], xs[rs + 1], xs[rs + 2]];
          Cj(this.api.getBlockId(ss, ds, Bs)) || fs.add(ss, ds, Bs, mj.d, mj.b)
        }
        this.meshes.show(fs.toArray()), this.burst(Gs), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ss) {
        const ds = performance.now(),
          xs = [];
        for (const [Bs, Gs, Ys] of ss) {
          const ss = [Bs, Gs, Ys];
          this.lastSeenFilled = ss, this.foreseen.delete(ss.join()) || xs.push(ss)
        }
        const fs = this.isHolding(ds);
        for (const Bs of xs) {
          if (this.lastFilled = Bs, fs && this.pressFilled) {
            this.turn.filled(Bs, ds);
            continue
          }
          const ss = this.turn.arrived(Bs, ds);
          if (null !== ss) {
            this.pressFilled = fs;
            for (const [ds, xs] of this.foreseen) xs <= ss && this.foreseen.delete(ds)
          }
        }
        this.juice.filled(ss)
      }
      showNext() {
        var ss;
        this.outline.show(null !== (ss = this.aimed) && void 0 !== ss ? ss : this.nextCell.RN(this.lastFilled))
      }
      afterRender(ss) {
        var ds;
        this.turn.look(ss);
        const xs = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === xs ? null : xs.position), this.outline.show(null !== (ds = this.aimed) && void 0 !== ds ? ds : this.nextCell.get())
      }
      isHolding(ss) {
        return null !== this.altMs && ss - this.altMs <= 500
      }
      attemptAltAction(ss) {
        const ds = performance.now();
        if (this.isHolding(ds) || (this.pressFilled = !1), this.altMs = ds, this.pressFilled) return "preventPlacement";
        const xs = this.findAimed(ss);
        if (null !== xs) return this.foreseen.set(xs.join(), ds), this.lastFilled = xs, this.aimed = null, this.showNext(), this.turn.filled(xs, ds), this.pressFilled = !0, "preventPlacement";
        {
          const xs = this.nextCell.get();
          null !== xs && this.turn.tapped(ss, xs, ds)
        }
      }
      holdPressOnEntity() {
        const ss = performance.now();
        this.pressFilled && this.isHolding(ss) && (this.altMs = ss)
      }
      findAimed(ss) {
        return function(ss, ds, xs, fs, Bs, Gs, Ys) {
          const Xs = ss.dBs(ds),
            rs = null === Xs || null === ss.blockNameToBlockId(Xs.name, !0) ? null : Xs.name,
            Es = ss.getPositionView(ds),
            {
              origin: qs,
              direction: Ns
            } = ss.getActionRay(),
            Ks = Cd(fs, {
              from: qs,
              dir: Ns,
              reach: kd(ss, ds),
              solid: xs
            }, (ds => {
              const xs = [fs[ds], fs[ds + 1], fs[ds + 2]];
              return !Zj(Bs[fs[ds + 3]], ss.getBlockId(...xs)) && !Ys.has(xs.join()) && ss.isBlockInLoadedChunk(...xs) && !Qd(xs, Es)
            }), (ss => null === rs || rs === Aj(Bs[fs[ss + 3]])), (ss => null !== Gs && fs[ss] === Gs[0] && fs[ss + 1] === Gs[1] && fs[ss + 2] === Gs[2]));
          return -1 === Ks ? null : [fs[Ks], fs[Ks + 1], fs[Ks + 2]]
        }(this.api, this.localPlayerId, ss, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ss) {
        const {
          ghostCells: ds
        } = this, [xs, fs, Bs] = zj(this.palette[ds[ss + 3]]);
        return [ds[ss], ds[ss + 1], ds[ss + 2], xs, fs, Bs]
      }
    }

    function hd(ss, ds) {
      return ds % 4 !== 3
    }
    class Dd {
      constructor(ss) {
        this.api = ss, this.sent = !1
      }
      zE() {
        this.sent || Xs.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var sx = xs(3409),
      jx = xs(42476);

    function dx(ss, ds, xs) {
      const fs = [255 * ss, 255 * ds, 255 * xs],
        [Bs, Gs, Ys] = fs.map((ss => ss + .4 * (255 - ss)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / jx.b,
        maxLifeTime: .55 / jx.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * jx.b * jx.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...fs, 1],
          maxColor: [Bs, Gs, Ys, 1]
        }, {
          timeFraction: 1,
          minColor: [...fs, 0],
          maxColor: [Bs, Gs, Ys, 0]
        }],
        blendMode: sx.f.Standard
      }
    }
    const xx = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / jx.b,
      maxLifeTime: .9 / jx.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * jx.b * jx.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: sx.f.OneOne
    };
    class fx {
      constructor(ss, ds) {
        this.api = ss, this.localPlayerId = ds, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ss) {
        if (this.api.particlesEnabled())
          for (const [ds, xs, fs, Bs, Gs, Ys] of ss.slice(0, 3)) {
            const ss = `${Bs},${Gs},${Ys}`;
            let Xs = this.chips.get(ss);
            void 0 === Xs && (Xs = this.api.createParticles(dx(Bs, Gs, Ys), {
              pos: [ds + .5, xs + .5, fs + .5]
            }), this.chips.set(ss, Xs));
            for (let ds = 0; ds < 8; ds++) this.setPoint(ds, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Xs.emitPoints([ds + .5, xs + .5, fs + .5], this.points, 8)
          }
      }
      layerDone(ss) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const ds = ss.length / 3;
        if (0 === ds || !this.api.particlesEnabled()) return;
        const xs = Math.min(ds, 48),
          [fs, Bs, Gs] = [ss[0] + .5, ss[1] + 1, ss[2] + .5];
        let Ys = 0;
        for (let Xs = 0; Xs < xs; Xs++) {
          const rs = 3 * Math.floor(Xs * ds / xs);
          for (let ds = 0; ds < 2; ds++) this.setPoint(Ys++, ss[rs] + Math.random() - fs, ss[rs + 1] + 1 - Bs, ss[rs + 2] + Math.random() - Gs, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(xx, {
          pos: [fs, Bs, Gs]
        }), this.sparkles.emitPoints([fs, Bs, Gs], this.points, Ys)
      }
      dispose() {
        var ss;
        for (const ds of this.chips.values()) ds.stop();
        this.chips.clear(), null === (ss = this.sparkles) || void 0 === ss || ss.stop(), this.sparkles = null
      }
      setPoint(ss, ds, xs, fs, Bs) {
        const Gs = 4 * ss;
        this.points[Gs] = ds, this.points[Gs + 1] = xs, this.points[Gs + 2] = fs, this.points[Gs + 3] = Bs
      }
    }
    const Jx = "SpecialAction1",
      Bx = "KeyY",
      Gx = "KeyX";

    function Yx(ss) {
      let {
        placement: ds
      } = ss;
      const xs = (0, rs.f)(nj, ds.getView()),
        {
          t: fs
        } = (0, qs.I)(),
        {
          isTouchScreen: Bs
        } = (0, Xs.o)(["isTouchScreen"]),
        Ys = (0, Gs.useContext)(es),
        Ns = null !== xs,
        Ls = Ns && !xs.blocked && !xs.waiting;
      if ((0, ps.d)((ss => Ns && !ss.repeat && !(0, us.isTypingInInput)() && !(0, ws.s)() && !Bs), (ss => {
          const xs = function(ss, ds, xs) {
            if (ss === Gx) return ds.stop;
            if (ss === Bx) return xs ? ds.build : rx;
            return Es.v[Jx].includes(ss) ? ds.rotate : null
          }(ss.code, ds, Ls);
          null !== xs && (ss.stopPropagation(), xs())
        })), !Ns) return null;
      let Fs = Bs ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return xs.blocked ? Fs = "plotsGame:placementOffPlot" : xs.toClear > 0 ? Fs = "plotsGame:placementClear" : "placeSpot" !== Ys.hint && "placeBuild" !== Ys.hint || (Fs = null), (0, Cs.jsx)(Vs.h, {
        placement: "bottom",
        children: (0, Cs.jsxs)("div", {
          ref: Ys.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Cs.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: fs(cs(xs.id).displayName.translationKey)
          }), null !== Fs && (0, Cs.jsx)("div", {
            className: Ks()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: xs.refusals > 0
            }),
            children: fs(Fs)
          }, xs.refusals), (0, Cs.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Cs.jsxs)(qd.e, {
              onClick: ds.rotate,
              children: [(0, Cs.jsx)(Xx, {
                noaAction: Jx
              }), fs("plotsGame:placementRotate")]
            }), (0, Cs.jsxs)(qd.Q, {
              onClick: ds.stop,
              children: [(0, Cs.jsx)(Xx, {
                keyCode: Gx
              }), fs("general:cancel")]
            }), (0, Cs.jsx)("span", {
              ref: Ys.buildRef,
              className: Ks()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Ys.hint && Ls && Bs
              }),
              children: (0, Cs.jsxs)(qd.l, {
                disabled: !Ls,
                onClick: ds.build,
                children: [(0, Cs.jsx)(Xx, {
                  keyCode: Bx
                }), fs("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Xx(ss) {
      return (0, Cs.jsx)(Os.d, {
        className: "PlotsPlacementKey",
        ...ss
      })
    }

    function rx() {}
    var Ex = xs(3745),
      qx = xs(36875),
      Nx = xs(2421),
      Kx = xs(1492);
    const wx = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Lx(ss) {
      let {
        hud: ds
      } = ss;
      const xs = (0, rs.f)(xj, ds.getPlot()),
        [fs, Bs] = (0, Gs.useState)(null),
        Ys = (0, qx.o)(fs);
      if ("none" === xs[0]) return null;
      const [, Xs, Es, qs, Ns, ws] = xs;
      return (0, Cs.jsx)("div", {
        className: Ks()("PlotsPlotBannerContainer", {
          Below: Ys
        }),
        children: (0, Cs.jsx)(Vx, {
          plotX: Xs,
          plotZ: Es,
          ownerName: qs,
          ownerId: Ns,
          relation: ws,
          plaqueRef: Bs
        }, `${Xs},${Es}`)
      })
    }

    function Vx(ss) {
      var ds, xs;
      let {
        plotX: fs,
        plotZ: Bs,
        ownerName: Gs,
        ownerId: Ys,
        relation: Xs,
        plaqueRef: rs
      } = ss;
      const {
        t: Es
      } = (0, qs.I)(), Ns = (0, Nx.j)("hiddenPlayerNames"), ws = (0, Nx.j)("players"), Ls = null === Ys ? null : null !== (ds = null === (xs = ws.byId[Ys]) || void 0 === xs ? void 0 : xs.cosmetics) && void 0 !== ds ? ds : null, Vs = Es("plotsGame:plotBannerCoords", {
        x: fs,
        z: Bs
      }), is = "own" === Xs || null !== Gs;
      return (0, Cs.jsxs)("div", {
        ref: rs,
        className: Ks()("PlotsPlotBanner", {
          Own: "own" === Xs,
          Shared: "shared" === Xs
        }),
        role: "status",
        children: [(0, Cs.jsxs)("span", {
          className: Ks()("PlotsPlotBannerSeal", {
            Face: null !== Ls
          }),
          children: [null !== Ls && (0, Cs.jsx)(Ex.e, {
            cosmetics: Ls
          }), null === Ls && (0, Cs.jsx)(Fs.e, {
            name: wx[Xs]
          })]
        }), (0, Cs.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Cs.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Xs && Es("plotsGame:plotBannerYours"), "own" !== Xs && null !== Gs && Es("plotsGame:plotBannerOwner", {
              name: (0, Kx.e)(Gs, Ns)
            }), !is && Vs]
          }), is && (0, Cs.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Vs, "shared" === Xs && (0, Cs.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: Es("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Fx = function(ss, ds, xs, fs) {
      let {
        localPlayerId: Bs
      } = fs;
      const Xs = new Bj;
      let rs = null,
        Es = null,
        qs = null,
        Ns = null,
        Ks = null,
        ws = null;
      const Ls = [];
      return {
        onCreate: ss => {
          rs = new fx(ss, Bs);
          const ds = new dj;
          Es = new td(ss, Bs, rs, ds), qs = new tj(ss, Bs), Ns = new Zs(ss, qs), Ks = new Ed(ss, Bs, Es.nextCell), ws = new Dd(ss), Ls.push((0, Ys.P)((0, Gs.createElement)(Yd, {
            hud: Xs,
            guide: Ks,
            tracker: ds,
            placement: qs
          }, (0, Gs.createElement)(Lx, {
            hud: Xs
          }), (0, Gs.createElement)(zs, {
            journal: Ns
          }), (0, Gs.createElement)(xd, {
            placement: qs
          }), (0, Gs.createElement)(Yx, {
            placement: qs
          })), {
            content: (0, Gs.createElement)(Zd, {
              journal: Ns,
              hud: Xs,
              guide: Ks
            })
          }))
        },
        zE: () => {
          ws.zE(), Es.zE(), qs.zE(), Ns.zE()
        },
        onPlayerAttemptAltAction: (ss, ds, xs, fs, Bs, Gs) => {
          if (null !== Gs) return void Es.holdPressOnEntity();
          const Ys = void 0 === ds ? null : [ds, xs, fs];
          return Es.attemptAltAction(Ys)
        },
        onPlayerClickUp: () => {
          Es.endPress()
        },
        onAfterRender: (ss, ds) => {
          qs.afterRender(ds), Es.afterRender(ds), Ks.afterRender(ds)
        },
        onClose: () => {
          for (const ss of Ls) ss();
          rs.dispose(), Es.dispose(), qs.dispose(), rs = null, Es = null, qs = null, Ns = null, Ks = null, ws = null
        },
        onReceivedMessageFromServer: (ss, ds) => {
          if ("plotsPlot" === ss) Xs.receivePlot(ds);
          else if ("plotsBlueprint" === ss) {
            const ss = ds;
            Es.ZE(ss), qs.ZE(ss)
          } else "plotsJournal" === ss ? Ns.ZE(ds) : "plotsJournalOpen" === ss ? Ns.openFromServer(ds) : "plotsPreviewEnd" === ss ? qs.endFromServer() : "plotsGuide" === ss ? Xs.receiveGuide(ds) : "plotsGuideDone" === ss && Xs.receiveGuideDone()
        }
      }
    }
  },
  41776: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Xs
    });
    var fs = xs(41767);
    const Bs = 5,
      Gs = [0, 0, 0],
      Ys = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Xs(ss, ds, xs, Xs, rs, Es) {
      let [qs, Ns, Ks] = Xs;
      const ws = (qs + .5 - xs[0]) ** 2 + (Ns - xs[1]) ** 2 + (Ks + .5 - xs[2]) ** 2;
      let Ls = null;
      ws <= Es ** 2 && (Gs[0] = qs + .5, Gs[1] = Ns + rs, Gs[2] = Ks + .5, Ls = ds.projectWorldPosToViewport(Gs));
      const Vs = null !== Ls && Ls.x > -Bs && Ls.x < 100 + Bs && Ls.y > -Bs && Ls.y < 100 + Bs;
      return (0, fs.g)(ss, !Vs), Vs ? (Ys.x = Ls.x, Ys.y = Ls.y, Ys.distSq = ws, Ys) : null
    }
  },
  42476: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => fs,
      e: () => Gs
    });
    const fs = 1 / .6,
      Bs = {
        kind: "smokePuff"
      };
    class Gs {
      constructor(ss, ds, xs) {
        this.style = ss, this.capacity = ds, this.half = xs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, ds, xs) {
        let Gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return xs !== this.lastFrame && (this.lastFrame = xs, this.particles || (this.particles = ss.createParticles(function(ss, ds) {
          const [
            [xs, Gs, Ys],
            [Xs, rs, Es]
          ] = ss.colours;
          return {
            texture: ss.soft ? Bs : "square_particle",
            capacity: ds,
            minLifeTime: ss.life[0] / fs,
            maxLifeTime: ss.life[1] / fs,
            minEmitPower: ss.power[0] * fs,
            maxEmitPower: ss.power[1] * fs,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * fs * fs, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [xs, Gs, Ys, ss.alpha],
              maxColor: [Xs, rs, Es, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [xs, Gs, Ys, 0],
              maxColor: [Xs, rs, Es, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: ds,
          half: this.half
        })), this.particles.moveTo(ds, this.half), this.particles.emit(Gs), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42977: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Ys,
      f: () => Xs,
      j: () => rs
    });
    const fs = new Map,
      Bs = [];

    function Gs() {
      for (const ss of Bs) ss()
    }

    function Ys(ss) {
      var ds;
      return fs.set(ss, (null !== (ds = fs.get(ss)) && void 0 !== ds ? ds : 0) + 1), Gs(), () => {
        const ds = fs.get(ss) - 1;
        0 === ds ? fs.delete(ss) : fs.set(ss, ds), Gs()
      }
    }

    function Xs() {
      return [...fs.keys()]
    }

    function rs(ss) {
      Bs.push(ss)
    }
  },
  40070: (ss, ds, xs) => {
    xs.d(ds, {
      B: () => zs,
      C: () => Zs,
      D: () => as,
      b: () => rs,
      c: () => Hs,
      d: () => Xs,
      f: () => ys,
      g: () => Ws,
      i: () => es,
      l: () => Ts,
      p: () => Us,
      s: () => bs,
      u: () => Cs,
      x: () => As
    });
    var fs = xs(31);
    const Bs = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Gs = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ys = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Xs = Gs.filter((ss => "docsButton" !== ss)),
      rs = Ys.filter((ss => "aiHelperButton" !== ss)),
      Es = "codeEditorTutorials",
      qs = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ns = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ks = null,
      ws = null;
    const Ls = new Set,
      Vs = new Set;
    let Fs = null;
    const is = new Set,
      Os = new Set;

    function ps() {
      Os.forEach((ss => {
        ss()
      }))
    }

    function us() {
      if (!Ks) {
        const ss = fs.i.getItem(Es);
        Ks = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ss && null !== ss ? ss : {}
        }
      }
      return Ks
    }

    function gs(ss) {
      const ds = us();
      ds[ss] || (Ks = {
        ...ds,
        [ss]: !0
      }, fs.i.setItem(Es, Ks))
    }

    function es(ss) {
      return "docsOverview" === ss ? Gs : "aiHelperOverview" === ss ? Ys : ws ? Bs[ws] : []
    }

    function Rs(ss) {
      return ("worldCodeButton" !== ss || !us().worldCodeIntroShown) && !is.has(ss)
    }

    function Ss(ss) {
      var ds;
      return (null === (ds = Fs) || void 0 === ds ? void 0 : ds.name) === ss ? Fs.stepsDone : Ls
    }

    function bs(ss, ds) {
      if (! function(ss) {
          return Fs ? Fs.name === ss : "welcome" === ss
        }(ss) || !Rs(ds) || Ss(ss).has(ds)) return !1;
      if (Fs) return !0;
      const xs = qs[ds];
      return xs ? !us()[xs] || Vs.has(ds) : !us()[Ns[ss]]
    }

    function Ws(ss) {
      var ds;
      return null !== (ds = es(ss).find((ds => bs(ss, ds)))) && void 0 !== ds ? ds : null
    }

    function cs(ss) {
      var ds;
      gs(Ns[ss]), (null === (ds = Fs) || void 0 === ds ? void 0 : ds.name) === ss && (Fs = null)
    }

    function Hs(ss) {
      const ds = (Fs ? [Fs.name] : ["welcome", "docsOverview"]).find((ds => Ws(ds) === ss));
      if (!ds) return;
      Ss(ds).add(ss);
      const xs = qs[ss];
      xs && (gs(xs), Fs || Vs.add(ss)), null === Ws(ds) && cs(ds), ps()
    }

    function vs(ss, ds) {
      const xs = es(ss),
        fs = Ss(ss);
      for (let Bs = xs.indexOf(ds) - 1; Bs >= 0; Bs--)
        if (fs.has(xs[Bs]) && Rs(xs[Bs])) return xs[Bs];
      return null
    }

    function Us(ss, ds) {
      return null !== vs(ss, ds)
    }

    function Ts(ss, ds) {
      const xs = vs(ss, ds);
      xs && (Ss(ss).delete(xs), ps())
    }

    function ys(ss) {
      cs(ss), "welcome" === ss && es("welcome").forEach((ss => {
        const ds = qs[ss];
        ds && gs(ds)
      })), ps()
    }

    function Zs(ss) {
      Fs = {
        name: ss,
        stepsDone: new Set
      }, ps()
    }

    function Cs() {
      (Fs || 0 !== Ls.size || 0 !== Vs.size) && (Fs = null, Ls.clear(), Vs.clear(), ps())
    }

    function As(ss, ds) {
      const xs = ds ? ss : ws === ss ? null : ws;
      xs !== ws && (ws = xs, ps())
    }

    function zs(ss, ds) {
      is.has(ss) === ds && (ds ? is.delete(ss) : is.add(ss), ps())
    }

    function as(ss) {
      return Os.add(ss), () => {
        Os.delete(ss)
      }
    }
  },
  41767: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => Ys,
      g: () => Gs
    });
    const fs = new WeakMap;

    function Bs(ss) {
      let ds = fs.get(ss);
      return ds || (ds = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, fs.set(ss, ds)), ds
    }

    function Gs(ss, ds) {
      const xs = Bs(ss);
      xs.hidden !== ds && (xs.hidden = ds, ss.hidden = ds)
    }

    function Ys(ss, ds, xs) {
      const fs = Bs(ss);
      fs.x === ds && fs.y === xs || (fs.x = ds, fs.y = xs, ss.style.translate = `${ds}vw ${xs}vh`)
    }
  },
  41677: (ss, ds, xs) => {
    xs.d(ds, {
      C: () => es,
      E: () => Rs,
      F: () => gs,
      J: () => us,
      N: () => Ks,
      R: () => Vs,
      T: () => is,
      V: () => Bs,
      e: () => qs,
      g: () => rs,
      k: () => ps,
      l: () => Es,
      n: () => Xs,
      r: () => Ys,
      u: () => Gs,
      y: () => ws
    });
    var fs = xs(11425);

    function Bs(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Gs = 2e3,
      Ys = .005,
      Xs = .001,
      rs = 2,
      Es = "Fluid Tank",
      qs = "Coolant Mixer",
      Ns = 144;

    function Ks(ss) {
      const ds = ss.split("|")[0];
      return (0, fs.n)(ds) ? ds === fs.c ? "cryo" : "water" : null
    }
    const ws = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Ls = 63;

    function Vs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const xs = ds ? function(ss, ds, xs) {
        const fs = ws.findIndex((fs => {
          let [Bs, Gs, Ys] = fs;
          return Bs === ss && Gs === ds && Ys === xs
        }));
        return fs < 0 ? 0 : 1 << fs
      }(ds[0], ds[1], ds[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: xs
      } : "user" === ss ? {
        kind: ss,
        faces: Ls & ~xs
      } : {
        kind: ss,
        faces: Ls
      }
    }

    function Fs(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function is(ss, ds, xs) {
      return 0 !== (ss.faces & 1 << xs) && 0 !== (ds.faces & 1 << (1 ^ xs)) && (Fs(ss.kind) || Fs(ds.kind))
    }
    const Os = (ss, ds, xs, fs) => ({
        input: ss,
        inputAmount: fs,
        output: ds,
        outputAmount: xs
      }),
      ps = {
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
          recipes: [Os("Uranium Grit", "Uranium Pellet", 1, 12), Os("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [Os("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Ns,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function us(ss, ds) {
      return 1e3 * (null !== ds && void 0 !== ds ? ds : 0) / ss.opMs
    }

    function gs(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const xs = us(ps["Coolant Mixer"], Ns) * ds;
      return ss <= 0 ? 0 : Math.ceil(ss / xs - 1e-9)
    }
    const es = "baf2Water",
      Rs = "baf2WaterRequest"
  },
  42968: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Ys,
      e: () => Ns
    });
    var fs = xs(11351),
      Bs = xs(11378),
      Gs = xs(11392);
    const Ys = [0, 0, 0, 1, 1, 1],
      Xs = (0, Bs.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      rs = (0, Bs.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      Es = (0, Bs.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      qs = [0, 1, 2, 3].map((ss => (0, Bs.b)((0, Bs.k)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Ns(ss) {
      const {
        uL: ds,
        model: xs,
        blockModel: Bs,
        meta: Ns
      } = fs.f[ss];
      return void 0 !== ds ? ds : "CentreCross" === xs ? Xs : null !== Bs && void 0 !== Bs && Bs.startsWith("torch") ? Ns.halfblockPlacement === Gs.d.side ? qs[Ns.rot - 1] : Ns.halfblockPlacement === Gs.d.top ? Es : rs : Ys
    }
  },
  41667: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Zs,
      f: () => Cs
    });
    var fs = xs(11351),
      Bs = xs(11383);
    const Gs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Ys = xs(11396),
      Xs = xs(41469),
      rs = xs(11392);
    const Es = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function qs(ss) {
      let [ds, xs] = ss;
      return [-xs, ds]
    }

    function Ns(ss, ds) {
      return ss[0] === ds[0] && ss[1] === ds[1]
    }

    function Ks(ss, ds) {
      return ss[0] * ds[0] + ss[1] * ds[1] === 0
    }
    const ws = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Ls = xs(11423);

    function Vs(ss, ds, xs, fs, Bs) {
      return ds < Ls.o || ds >= Ls.o + Ls.s || Math.floor(ss / Ls.w) === Math.floor(fs / Ls.w) && Math.floor(xs / Ls.w) === Math.floor(Bs / Ls.w)
    }
    const Fs = "Splitter",
      is = "Sorting Gate",
      Os = new Set(Ls.G),
      ps = new Set([...Ls.G, "Belt Loader", "Fast Loader", is]),
      us = new Set(Ls.t),
      gs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function es(ss) {
      var ds, xs;
      return null !== (ds = null === (xs = fs.f[ss]) || void 0 === xs ? void 0 : xs.meta.rootName) && void 0 !== ds ? ds : ""
    }

    function Rs(ss) {
      return es(ss) === Ls.h && (0, Ls.P)(fs.f[ss].name)
    }
    var Ss = xs(11390),
      bs = xs(11405);
    const Ws = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function cs(ss) {
      var ds, xs;
      const Bs = null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta;
      return (null === Bs || void 0 === Bs ? void 0 : Bs.rootName) !== bs.p ? null : {
        rot: null !== (xs = Bs.rot) && void 0 !== xs ? xs : 1,
        half: (0, bs.g)(Bs.rootName, Bs.metaStr)
      }
    }

    function Hs(ss, ds, xs, fs) {
      return cs(ss(ds, xs, fs))
    }

    function vs(ss, ds) {
      return null !== ds ? (0, bs.e)(bs.p, ss, ds) : 1 === ss ? bs.p : `${bs.p}|meta|rot${ss}`
    }

    function Us(ss, ds, xs, fs, Bs) {
      let {
        rot: Gs,
        half: Ys
      } = Bs;
      const [Xs, rs] = (0, bs.n)(Gs, Ys), Es = Hs(ss, ds + Xs, xs, fs + rs);
      return null !== Es && Es.rot === Gs && Es.half === bs.s[Ys]
    }
    var Ts = xs(41669);
    const ys = [new class {
      constructor() {
        this.reshapeOffsets = ws
      }
      handles(ss) {
        var ds;
        return "Stairs" === (null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.model)
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, ds, xs, Bs, Gs) {
        const Ys = this.stairsOf(Gs),
          Xs = this.cornerAt(ss, ds, xs, Bs, Ys),
          Es = Ys.half === rs.d.top ? "top" : "bot";
        return (0, fs.j)(`${fs.f[Gs].meta.rootName}|meta|rot${Ys.rot}|${Es}${null===Xs?"":`|${Xs}`}`)
      }
      stairsOf(ss) {
        const {
          rot: ds,
          halfblockPlacement: xs
        } = fs.f[ss].meta;
        return {
          rot: ds,
          half: xs
        }
      }
      stairsAt(ss, ds, xs, fs) {
        const Bs = ss(ds, xs, fs);
        return this.handles(Bs) ? this.stairsOf(Bs) : null
      }
      cornerAt(ss, ds, xs, fs, Bs) {
        let {
          rot: Gs,
          half: Ys
        } = Bs;
        const Xs = Es[Gs],
          rs = Bs => {
            let [Xs, rs] = Bs;
            const Es = this.stairsAt(ss, ds + Xs, xs, fs + rs);
            return null !== Es && Es.rot === Gs && Es.half === Ys
          },
          ws = this.stairsAt(ss, ds + Xs[0], xs, fs + Xs[1]);
        if (null !== ws && ws.half === Ys) {
          const ss = Es[ws.rot];
          if (Ks(Xs, ss) && !rs([-ss[0], -ss[1]])) return Ns(ss, qs(Xs)) ? "outerLeft" : "outerRight"
        }
        const Ls = this.stairsAt(ss, ds - Xs[0], xs, fs - Xs[1]);
        if (null !== Ls && Ls.half === Ys) {
          const ss = Es[Ls.rot];
          if (Ks(Xs, ss) && !rs(ss)) return Ns(ss, qs(Xs)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Gs, this.rootIds = new Set(Bs.j.map((ss => (0, fs.j)(ss))))
      }
      handles(ss) {
        var ds;
        const xs = null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta;
        return void 0 !== xs && this.rootIds.has(xs.rootId)
      }
      affects(ss) {
        return this.handles(ss)
      }
      placedBy(ss) {
        return fs.f[ss].meta.rootName === Bs.q ? null : Bs.q
      }
      shape(ss, ds, xs, Gs, Ys) {
        const {
          rootId: Xs,
          rootName: rs,
          rot: Es
        } = fs.f[Ys].meta;
        let qs = 0;
        return Bs.A[Es].forEach(((Bs, Ys) => {
          var rs;
          let [Ns, Ks, ws] = Bs;
          const Ls = null === (rs = fs.f[ss(ds + Ns, xs + Ks, Gs + ws)]) || void 0 === rs ? void 0 : rs.meta;
          (null === Ls || void 0 === Ls ? void 0 : Ls.rootId) === Xs && Ls.rot === Es && (qs |= 1 << Ys)
        })), (0, fs.j)((0, Bs.g)(rs, Es, qs))
      }
    }, ...Ys.e.map((ss => new Xs.d(ss))), new class {
      constructor() {
        this.reshapeOffsets = gs
      }
      handles(ss) {
        const ds = es(ss);
        return Os.has(ds) || ds === Ls.h
      }
      affects(ss) {
        const ds = es(ss);
        return ps.has(ds) || us.has(ds) || ds === Fs || ds === Ls.h || void 0 !== Ls.c[ds]
      }
      shape(ss, ds, xs, Bs, Gs, Ys) {
        const {
          rootName: Xs,
          rot: rs
        } = fs.f[Gs].meta;
        return Xs === Ls.h ? Ys ? Gs : function(ss, ds, xs, Bs, Gs) {
          const [Ys, Xs] = Ls.e[Gs - 1];
          for (let rs = 1; rs <= Ls.F; rs++) {
            const [Es, qs] = [ds - Ys * rs, Bs - Xs * rs], Ns = ss(Es, xs, qs);
            if (es(Ns) === Ls.h && fs.f[Ns].meta.rot === Gs && Vs(ds, xs, Bs, Es, qs)) return (0, fs.j)((0, Ls.U)(Gs, !Rs(Ns)))
          }
          return (0, fs.j)((0, Ls.U)(Gs, !1))
        }(ss, ds, xs, Bs, rs) : (0, fs.j)((0, Ls.I)(Xs, rs, function(ss, ds, xs, Bs, Gs) {
          const [Ys, Xs] = Ls.e[Gs - 1], rs = (Gs, Ys) => function(ss, ds, xs) {
            var Bs;
            const Gs = null === (Bs = fs.f[ss]) || void 0 === Bs ? void 0 : Bs.meta;
            if (!Gs) return !1;
            const Ys = Gs.rootName,
              Xs = ps.has(Ys) || Rs(ss);
            if (!Xs && !us.has(Ys) && Ys !== Fs) return !1;
            const [rs, Es] = Ls.e[Gs.rot - 1];
            if (Xs && rs === -ds && Es === -xs) return !0;
            if (us.has(Ys)) return rs === ds && Es === xs;
            const qs = fs.f[ss].name;
            return (Ys === Fs ? (0, Ls.T)(qs, rs, Es) : Ys === is ? [(0, Ls.L)(qs, rs, Es)] : []).some((ss => {
              let [fs, Bs] = ss;
              return fs === -ds && Bs === -xs
            }))
          }(ss(ds + Gs, xs, Bs + Ys), Gs, Ys), Es = ss(ds - Ys, xs, Bs - Xs), qs = es(Es) === Fs && fs.f[Es].meta.rot === Gs, Ns = 1 === Ls.c[es(ss(ds, xs - 1, Bs))] || -1 === Ls.c[es(ss(ds, xs + 1, Bs))];
          if (Ns || qs || rs(-Ys, -Xs)) return null;
          const Ks = rs(-Xs, Ys),
            ws = rs(Xs, -Ys);
          if (Ks === ws) return null;
          return Ks ? "turnLeft" : "turnRight"
        }(ss, ds, xs, Bs, rs)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ws, this.rootId = (0, fs.j)(bs.p)
      }
      handles(ss) {
        var ds;
        return (null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta.rootId) === this.rootId
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, ds, xs, Bs, Gs, Ys, Xs) {
        const rs = cs(Gs);
        return Ys ? (0, fs.j)(vs(rs.rot, this.reshapedHalf(ss, ds, xs, Bs, rs))) : (0, fs.j)(vs(rs.rot, Xs ? null : this.placedHalf(ss, ds, xs, Bs, rs.rot)))
      }
      placedHalf(ss, ds, xs, fs, Bs) {
        const [Gs, Ys] = Ss.d[Bs];
        for (const [Xs, rs] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const Es = ds + rs * Gs,
            qs = fs + rs * Ys,
            Ns = Hs(ss, Es, xs, qs);
          if (null !== Ns && Ns.rot === Bs && (null === Ns.half || !Us(ss, Es, xs, qs, Ns))) return Xs
        }
        return null
      }
      reshapedHalf(ss, ds, xs, fs, Bs) {
        if (null !== Bs.half && Us(ss, ds, xs, fs, Bs)) return Bs.half;
        for (const Gs of ["right", "left"]) {
          const [Ys, Xs] = (0, bs.n)(Bs.rot, Gs), rs = Hs(ss, ds + Ys, xs, fs + Xs);
          if (null !== rs && rs.rot === Bs.rot && rs.half === bs.s[Gs]) return Gs
        }
        return null
      }
    }, new Ts.c];

    function Zs(ss, ds, xs, fs, Bs) {
      let Gs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ys = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Xs of ys)
        if (Xs.handles(Bs)) return Xs.shape(ss, ds, xs, fs, Bs, Gs, Ys);
      return Bs
    }

    function Cs(ss) {
      for (const fs of ys) {
        var ds, xs;
        if (fs.handles(ss)) return null !== (ds = null === (xs = fs.placedBy) || void 0 === xs ? void 0 : xs.call(fs, ss)) && void 0 !== ds ? ds : null
      }
      return null
    }
  },
  41669: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => bs,
      g: () => us,
      h: () => ps
    });
    var fs = xs(11351),
      Bs = xs(11372),
      Gs = xs(11425),
      Ys = xs(41677),
      Xs = xs(11423);
    const rs = (0, Ys.R)("pipe"),
      Es = (0, Ys.R)("tank"),
      qs = (0, Ys.R)("port"),
      Ns = "Reactor Port";

    function Ks(ss, ds, xs) {
      const fs = new Set([Gs.f, Gs.c, Ns, ...ds, ...xs, ...ss ? [Ys.l] : []]);
      return {
        makers: new Set(ds),
        roots: fs
      }
    }
    const ws = {
        water: Ks(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ys.e]),
        cryo: Ks(!1, [Ys.e], [])
      },
      Ls = new Set([...ws.water.roots, ...ws.cryo.roots]),
      Vs = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Fs = Bs.f.map((ss => Vs[ss])),
      is = Fs.map((ss => {
        let [ds, xs, fs] = ss;
        return Ys.y.findIndex((ss => {
          let [Bs, Gs, Ys] = ss;
          return Bs === ds && Gs === xs && Ys === fs
        }))
      }));

    function Os(ss) {
      let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const xs = fs.f[ss],
        Bs = null === xs || void 0 === xs ? void 0 : xs.meta.rootName,
        Ks = ws[ds];
      if (!Bs || !Ks.roots.has(Bs)) return null;
      if ((0, Gs.n)(Bs)) return (0, Ys.N)(xs.name) === ds ? rs : null;
      if (Bs === Ys.l) return Es;
      if (Bs === Ns) return xs.name.endsWith("|Water") ? qs : null;
      const [Ls, Vs] = Xs.e[(xs.meta.rot || 1) - 1];
      return (0, Ys.R)(Ks.makers.has(Bs) ? "maker" : "user", [-Ls, 0, -Vs])
    }

    function ps(ss, ds, xs, Bs) {
      let Gs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Xs
      } = ws[Gs];
      return Fs.some(((Es, qs) => {
        var Ns, Ks;
        let [ws, Ls, Vs] = Es;
        const Fs = ss(ds + ws, xs + Ls, Bs + Vs),
          ps = Os(Fs, Gs);
        return null !== ps && Xs.has(null !== (Ns = null === (Ks = fs.f[Fs]) || void 0 === Ks ? void 0 : Ks.meta.rootName) && void 0 !== Ns ? Ns : "") && !(0, Ys.T)(rs, ps, is[qs])
      }))
    }

    function us(ss) {
      const ds = fs.f[ss];
      return ds ? (0, Ys.N)(ds.name) : null
    }
    let gs = null;

    function es(ss) {
      if (!gs) {
        gs = new Map;
        for (const ss of ["water", "cryo"])
          for (let ds = 0; ds < 64; ds++)
            for (const xs of [!1, !0]) gs.set((0, Gs.o)(ss, ds, xs), {
              UN: ss,
              mask: ds,
              full: xs
            })
      }
      return gs.get(ss)
    }
    const Rs = new Map(Array.from({
      length: Gs.j + 1
    }, ((ss, ds) => [(0, Gs.r)(ds), ds])));

    function Ss(ss, ds, xs, Bs, Gs, Ys) {
      return Fs.some(((Xs, rs) => {
        var Es, qs, Ns;
        let [Ks, ws, Ls] = Xs;
        if (0 === (Ys >> rs & 1)) return !1;
        const Vs = null !== (Es = null === (qs = fs.f[ss(ds + Ks, xs + ws, Bs + Ls)]) || void 0 === qs ? void 0 : qs.name) && void 0 !== Es ? Es : "",
          Fs = es(Vs);
        return Fs ? Fs.UN === Gs && Fs.full : (null !== (Ns = function(ss) {
          var ds;
          return null !== (ds = Rs.get(ss)) && void 0 !== ds ? ds : null
        }(Vs)) && void 0 !== Ns ? Ns : 0) > 0
      }))
    }
    class bs {
      constructor() {
        this.reshapeOffsets = Fs
      }
      handles(ss) {
        return null !== us(ss)
      }
      affects(ss) {
        var ds, xs;
        return Ls.has(null !== (ds = null === (xs = fs.f[ss]) || void 0 === xs ? void 0 : xs.meta.rootName) && void 0 !== ds ? ds : "")
      }
      placedBy(ss) {
        var ds;
        return (null === (ds = fs.f[ss]) || void 0 === ds ? void 0 : ds.meta.rootName) === Gs.c ? Gs.f : null
      }
      shape(ss, ds, xs, Bs, Xs, Es) {
        var qs, Ns, Ks;
        const ws = null !== (qs = null === (Ns = fs.f[Xs]) || void 0 === Ns ? void 0 : Ns.name) && void 0 !== qs ? qs : "",
          Ls = Es || ws !== Gs.f ? null !== (Ks = (0, Ys.N)(ws)) && void 0 !== Ks ? Ks : "water" : function(ss, ds, xs, fs) {
            return Fs.some(((Bs, Gs) => {
              let [Xs, Es, qs] = Bs;
              const Ns = Os(ss(ds + Xs, xs + Es, fs + qs), "cryo");
              return null !== Ns && "port" !== Ns.kind && (0, Ys.T)(rs, Ns, is[Gs])
            })) ? "cryo" : "water"
          }(ss, ds, xs, Bs),
          Vs = function(ss, ds, xs, fs) {
            let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Gs = 0;
            return Fs.forEach(((Xs, Es) => {
              let [qs, Ns, Ks] = Xs;
              const ws = Os(ss(ds + qs, xs + Ns, fs + Ks), Bs);
              ws && (0, Ys.T)(rs, ws, is[Es]) && (Gs |= 1 << Es)
            })), Gs
          }(ss, ds, xs, Bs, Ls),
          ps = Es ? function(ss) {
            var ds;
            return !0 === (null === (ds = es(ss)) || void 0 === ds ? void 0 : ds.full)
          }(ws) : Ss(ss, ds, xs, Bs, Ls, Vs);
        return (0, fs.j)((0, Gs.o)(Ls, Vs, ps))
      }
    }
  },
  40077: (ss, ds, xs) => {
    function fs(ss, ds) {
      return null === ss || null === ds ? ss === ds : ss[0] === ds[0] && ss[1] === ds[1] && ss[2] === ds[2]
    }

    function Bs(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    xs.d(ds, {
      e: () => Bs,
      h: () => fs
    })
  },
  41426: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => fs,
      g: () => Gs
    });
    const fs = ["Chest", "Loot Chest", "Moonstone Chest"],
      Bs = [{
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

    function Gs(ss) {
      return Bs.find((ds => ds.exactMatch ? ss === ds.name : ss.includes(ds.name)))
    }
  },
  40110: (ss, ds, xs) => {
    function fs(ss) {
      return ss.includes("Leaf Bed")
    }

    function Bs(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !fs(ss)
    }

    function Gs(ss) {
      return ss.includes(" Strongbed")
    }

    function Ys(ss) {
      return fs(ss) || Bs(ss) || Gs(ss)
    }
    xs.d(ds, {
      c: () => Ys,
      e: () => fs,
      h: () => Gs,
      k: () => Bs
    })
  },
  40106: (ss, ds, xs) => {
    xs.d(ds, {
      b: () => Es
    });
    var fs = xs(40110),
      Bs = xs(11351);
    const Gs = [],
      Ys = [],
      Xs = [],
      rs = [];
    for (const qs of Object.keys(Bs.k))(0, fs.e)(qs) ? Gs.push(qs) : (0, fs.k)(qs) && Ys.push(qs), (0, fs.h)(qs) && Xs.push(qs), (qs.includes(" Bed Head") || qs.includes(" Strongbed Head")) && rs.push(qs);
    const Es = {
      leafBeds: Gs,
      woolBeds: Ys,
      strongBeds: Xs,
      beds: [...Gs, ...Ys, ...Xs],
      bedHeads: rs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41845: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);