export const id = 28;
export const ids = [28];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  39972: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => vs,
      e: () => us,
      i: () => ns,
      m: () => fs
    });
    var ks = ts(1325),
      os = ts.n(ks),
      Es = ts(49),
      Ps = ts(66),
      Os = ts(1653),
      zs = ts(1766),
      hs = ts(1649),
      ps = ts(1489),
      xs = ts(1428),
      Ds = ts(39979),
      qs = ts(1516);

    function fs(ss) {
      const [Cs, ts] = (0, Es.useState)((() => (0, Ds.q)(ss)));
      return (0, Es.useEffect)((() => (ts((0, Ds.q)(ss)), (0, Ds.Q)((() => {
        ts((0, Ds.q)(ss))
      })))), [ss]), Cs
    }

    function Hs(ss, Cs) {
      "function" === typeof ss ? ss(Cs) : ss && (ss.current = Cs)
    }

    function Ts(ss) {
      let {
        tutorial: Cs,
        step: ts,
        enabled: ks = !0
      } = ss;
      const os = fs(Cs);
      return ks && os === ts
    }

    function Ms(ss, Cs) {
      const ts = (0, Ds.s)(ss),
        ks = ts.indexOf(Cs);
      return !ts.slice(ks + 1).some((Cs => (0, Ds.A)(ss, Cs)))
    }

    function ws(ss, Cs, ts, ks) {
      let {
        tutorial: os,
        step: Es,
        waitForClick: Ps = !1,
        onPrevious: Os
      } = ss;
      const zs = Cs && (0, Ds.y)(os, Es),
        hs = Cs && !Ms(os, Es),
        xs = Ps ? ks : ts;
      let qs = null;
      zs ? qs = () => {
        null === Os || void 0 === Os || Os(), (0, Ds.u)(os, Es)
      } : hs && (qs = () => {
        (0, Ds.n)(os)
      }), (0, ps.n)("popup", null !== xs && void 0 !== xs ? xs : ts, qs, Cs && null !== xs, null, zs ? void 0 : "controller:menusSkipTutorial")
    }

    function Xs(ss) {
      let {
        tutorial: Cs,
        step: ts,
        text: ks,
        waitForClick: os = !1,
        onPrevious: Es
      } = ss;
      const {
        t: Ps
      } = (0, xs.F)(), Os = Ms(Cs, ts);
      return (0, qs.jsxs)(qs.Fragment, {
        children: [(0, qs.jsx)("div", {
          className: "TutorialStepText",
          children: ks
        }), (0, qs.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ds.y)(Cs, ts) && (0, qs.jsx)(zs.d, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Es || void 0 === Es || Es(), (0, Ds.u)(Cs, ts)
            },
            children: Ps("tutorial:back")
          }), !os && (0, qs.jsx)(zs.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ds.h)(ts)
            },
            padDefaultFocus: !0,
            children: Ps(Os ? "tutorial:done" : "tutorial:next")
          }), !Os && (0, qs.jsx)(zs.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ds.n)(Cs)
            },
            children: Ps("tutorial:skip")
          })]
        })]
      })
    }
    const As = 6;

    function Ss(ss) {
      let {
        rect: Cs,
        margin: ts
      } = ss;
      const ks = Math.max(0, Cs.top - ts),
        os = Cs.bottom + ts,
        Es = Math.max(0, Cs.left - ts),
        Ps = Cs.right + ts;
      return (0, qs.jsxs)(qs.Fragment, {
        children: [(0, qs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: ks
          }
        }), (0, qs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: os,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, qs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ks,
            left: 0,
            width: Es,
            height: os - ks
          }
        }), (0, qs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ks,
            left: Ps,
            right: 0,
            height: os - ks
          }
        })]
      })
    }

    function us(ss) {
      let {
        target: Cs,
        placement: ts,
        boxRef: ks,
        className: zs,
        spotlight: ps = !0,
        spotlightMargin: xs = As,
        children: Ds
      } = ss;
      const {
        getArrowProps: fs,
        getTooltipProps: Hs,
        setTooltipRef: Ts,
        setTriggerRef: Ms,
        update: ws
      } = (0, Os.e)({
        placement: ts,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xs]
      });
      (0, Es.useLayoutEffect)((() => {
        Ms(Cs)
      }), [Cs, Ms]);
      const Xs = function(ss, Cs) {
        const [ts, ks] = (0, Es.useState)(null);
        return (0, Es.useEffect)((() => {
          if (!Cs || !ss) return void ks(null);
          let ts = 0,
            os = null;
          const Es = () => {
            const Cs = ss.getBoundingClientRect();
            os && Cs.left === os.left && Cs.top === os.top && Cs.width === os.width && Cs.height === os.height || (os = Cs, ks(Cs)), ts = requestAnimationFrame(Es)
          };
          return Es(), () => {
            cancelAnimationFrame(ts)
          }
        }), [ss, Cs]), ts
      }(Cs, ps);
      (0, Es.useEffect)((() => {
        null === ws || void 0 === ws || ws()
      }), [Xs, ws]), (0, Es.useEffect)((() => {
        if (ps || !Cs || !ws) return;
        const ss = new ResizeObserver((() => {
          ws()
        }));
        return ss.observe(Cs), Cs.parentElement && ss.observe(Cs.parentElement), () => {
          ss.disconnect()
        }
      }), [Cs, ps, ws]), (0, Es.useEffect)((() => {
        ps && (null === Cs || void 0 === Cs || Cs.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Cs, ps]);
      const us = (0, Es.useCallback)((ss => {
        Ts(ss), ks && (ks.current = ss)
      }), [Ts, ks]);
      return (0, Ps.createPortal)((0, qs.jsxs)(qs.Fragment, {
        children: [Xs && (0, qs.jsx)(Ss, {
          rect: Xs,
          margin: xs
        }), (0, qs.jsxs)("div", {
          ref: us,
          ...Hs({
            className: os()("tooltip-container SmallTextLight TutorialStep", zs)
          }),
          children: [Ds, (0, qs.jsx)("div", {
            ...fs({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, hs.o)())
    }
    const ns = (0, Es.forwardRef)((function(ss, Cs) {
      let {
        placement: ts = "right",
        children: ks,
        ...os
      } = ss;
      const Ps = Ts(os),
        Os = (0, Es.useRef)(null),
        zs = (0, Es.useRef)(null);
      ws(os, Ps, Os, zs);
      const [hs, ps] = (0, Es.useState)(null), xs = ks.ref, Ds = (0, Es.useCallback)((ss => {
        zs.current = ss, ps(ss), Hs(Cs, ss), Hs(xs, ss)
      }), [Cs, xs]);
      return (0, qs.jsxs)(qs.Fragment, {
        children: [(0, Es.cloneElement)(ks, {
          ref: Ds
        }), Ps && (0, qs.jsx)(us, {
          target: hs,
          placement: ts,
          boxRef: Os,
          children: (0, qs.jsx)(Xs, {
            ...os
          })
        })]
      })
    }));

    function vs(ss) {
      const Cs = Ts(ss),
        ts = (0, Es.useRef)(null);
      return ws(ss, Cs, ts, null), Cs ? (0, Ps.createPortal)((0, qs.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, qs.jsx)("div", {
          ref: ts,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, qs.jsx)(Xs, {
            ...ss
          })
        })
      }), (0, hs.o)()) : null
    }
  },
  36715: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      e: () => zs,
      f: () => hs,
      j: () => ps,
      l: () => Hs
    });
    var ks = ts(49),
      os = ts(5037),
      Es = ts(3959),
      Ps = ts(14);
    const Os = 8,
      zs = "InGameHeaderContainer",
      hs = "TopRightElements";

    function ps(ss) {
      const [Cs] = (0, os.b)(), [ts, Es] = (0, ks.useState)(!1);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const Cs = document.querySelector(`.${zs}`),
          ts = document.querySelector(`.${hs}`),
          ks = () => {
            const ks = ss.getBoundingClientRect(),
              os = Cs ? Cs.getBoundingClientRect().right : 0,
              Ps = ts ? ts.getBoundingClientRect().left : window.innerWidth,
              zs = ks.left < os + Os,
              hs = ks.right > Ps - Os;
            Es(zs || hs)
          };
        ks();
        const os = new ResizeObserver(ks);
        return os.observe(ss), Cs && os.observe(Cs), ts && os.observe(ts), () => {
          os.disconnect()
        }
      }), [ss, Cs]), ts
    }
    const xs = `.InGameUi .${zs}`,
      Ds = [xs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      qs = 1e3,
      fs = {
        top: null,
        bottom: null
      };

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [os, zs] = (0, ks.useState)(fs), hs = (0, ks.useRef)(null);
      return (0, ks.useLayoutEffect)((() => {
        if (!ss) return;
        const ks = new ResizeObserver((() => {
          fs()
        }));
        ks.observe(ss), Cs && Cs !== ss && ks.observe(Cs);
        let os = [];

        function ps(ss, Cs) {
          zs((ts => ts.top === ss && ts.bottom === Cs ? ts : {
            top: ss,
            bottom: Cs
          }))
        }

        function fs() {
          var Es, Ps, zs;
          const hs = ss.getBoundingClientRect(),
            qs = Math.ceil(hs.bottom),
            fs = function() {
              const ss = Ds.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Cs of ss) os.includes(Cs) || ks.observe(Cs);
              for (const Cs of os) ss.includes(Cs) || ks.unobserve(Cs);
              return os = ss, ss
            }(),
            Hs = fs.filter((ss => {
              const Cs = ss.getBoundingClientRect();
              return Cs.width > 0 && Cs.height > 0 && hs.left < Cs.right + Os && hs.right > Cs.left - Os
            }));
          if (0 === Hs.length && !ts) return void ps(null, qs);
          const Ts = fs.find((ss => ss.matches(xs))),
            Ms = Math.max(null !== (Es = null === Ts || void 0 === Ts ? void 0 : Ts.getBoundingClientRect().bottom) && void 0 !== Es ? Es : 0, ...Hs.map((ss => ss.getBoundingClientRect().bottom))),
            ws = null !== (Ps = null === Cs || void 0 === Cs || null === (zs = Cs.offsetParent) || void 0 === zs ? void 0 : zs.getBoundingClientRect().top) && void 0 !== Ps ? Ps : 0;
          ps(Math.ceil(Ms + Os / 2) - Math.round(ws), qs)
        }
        hs.current = fs;
        const Hs = setInterval(fs, qs);
        fs(), window.addEventListener("resize", fs);
        const Ts = (0, Ps.l)(Es.g, fs);
        return () => {
          hs.current = null, ks.disconnect(), clearInterval(Hs), window.removeEventListener("resize", fs), Ts()
        }
      }), [ss, Cs, ts]), (0, ks.useLayoutEffect)((() => {
        var ss;
        null === (ss = hs.current) || void 0 === ss || ss.call(hs)
      }), [os.top]), os
    }
  },
  11134: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os
    });
    var ks = ts(49);

    function os(ss, Cs) {
      (0, ks.useEffect)((() => {
        var ts;
        null === (ts = ss.current) || void 0 === ts || ts.toggleAttribute("inert", Cs)
      }), [ss, Cs])
    }
  },
  41140: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ds,
      d: () => ks,
      h: () => ps,
      j: () => os,
      n: () => Ps,
      p: () => Os,
      r: () => zs,
      s: () => hs,
      v: () => Es
    });
    const ks = 1.001,
      os = .501,
      Es = .025,
      Ps = .75,
      Os = .375,
      zs = 1 - (1 - Ps) / (1 - Os);

    function hs(ss) {
      return ss * (1 - Os) / (1 - Os * ss)
    }
    const ps = .08,
      xs = 4;

    function Ds() {
      const ss = os,
        Cs = Es,
        ts = ss - Cs / 2,
        ks = (2 * ss - 2 * Cs) / (2 * xs - 1),
        Ps = [];
      for (const os of [-ts, ts])
        for (const Es of [-ts, ts])
          for (let ts = 0; ts < xs; ts++) {
            const Os = -ss + Cs + ks * (2 * ts + .5);
            Ps.push([ks, Cs, Cs, Os, os, Es]), Ps.push([Cs, ks, Cs, os, Os, Es]), Ps.push([Cs, Cs, ks, os, Es, Os])
          }
      for (const os of [-ts, ts])
        for (const ss of [-ts, ts])
          for (const ks of [-ts, ts]) Ps.push([Cs, Cs, Cs, os, ss, ks]);
      return Ps
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  41655: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => zs,
      d: () => Ps,
      h: () => Os,
      k: () => hs,
      m: () => xs,
      q: () => Ds,
      r: () => ps
    });
    const ks = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      os = [0, 1, 2, 0, 2, 3],
      Es = [4, 5];

    function Ps(ss, Cs, ts, ks, os) {
      for (let Ps = 0; Ps < 6; Ps++) Es.includes(Ps) === os && qs(ss, Cs, ts, ks, Ps)
    }

    function Os(ss, Cs, ts, ks) {
      for (let os = 0; os < 6; os++) qs(ss, Cs, ts, ks, os)
    }

    function zs(ss, Cs, ts, ks, os) {
      for (let Es = 0; Es < 3; Es++) {
        const [Ps, zs] = [(Es + 1) % 3, (Es + 2) % 3];
        for (const hs of [-1, 1])
          for (const ps of [-1, 1]) {
            const xs = [ts[0], ts[1], ts[2]];
            xs[Ps] += hs * ks[Ps] / 2, xs[zs] += ps * ks[zs] / 2;
            const Ds = [os, os, os];
            Ds[Es] = ks[Es] + os, Os(ss, Cs, xs, Ds)
          }
      }
    }

    function hs(ss, Cs, ts, Es, Ps) {
      for (let Os = 0; Os < 6; Os++)
        for (const zs of [0, 1]) {
          const [hs, ps, xs] = [zs + 2, zs + 1, (zs + 3) % 4], Ds = ss.length / 3;
          for (const [Cs, os] of [
              [zs, ps],
              [hs, ps],
              [hs, xs],
              [zs, xs]
            ])
            for (let zs = 0; zs < 3; zs++) {
              const hs = ks[3 * (4 * Os + Cs) + zs],
                ps = ks[3 * (4 * Os + os) + zs];
              ss.push((hs + (ps - hs) * Ps) * Es / 2 + ts[zs])
            }
          for (const ss of os) Cs.push(Ds + ss)
        }
    }

    function ps(ss, Cs, ts) {
      const ks = [Cs[0] - ss[0], Cs[1] - ss[1], Cs[2] - ss[2]],
        os = [(ss[0] + Cs[0]) / 2, (ss[1] + Cs[1]) / 2, (ss[2] + Cs[2]) / 2],
        Es = [];
      for (let Ps = 0; Ps < 3; Ps++) {
        const Os = (Ps + 1) % 3,
          zs = (Ps + 2) % 3;
        for (const hs of [ss[Os], Cs[Os]])
          for (const ps of [ss[zs], Cs[zs]]) {
            const ss = [0, 0, 0],
              Cs = [ts, ts, ts];
            ss[Ps] = os[Ps], Cs[Ps] = ks[Ps] + ts, ss[Os] = hs, ss[zs] = ps, Es.push([ss, Cs])
          }
      }
      return Es
    }

    function xs(ss, Cs, ts) {
      const ks = Cs[0][0],
        os = [],
        Es = [];
      for (const [Ps, zs] of Cs) Os(os, Es, [Ps[0] - ks[0], Ps[1] - ks[1], Ps[2] - ks[2]], zs);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function Ds(ss, Cs, ts, ks) {
      const os = [],
        Es = [];
      for (const [Ps, zs, hs, ps, xs, Ds] of Cs) Os(os, Es, [ps + .5, xs + .5, Ds + .5], [Ps, zs, hs]);
      return ss.createGameMesh({
        positions: os,
        indices: Es
      }, ts, ks)
    }

    function qs(ss, Cs, ts, Es, Ps) {
      let [Os, zs, hs] = ts, [ps, xs, Ds] = Es;
      const qs = ss.length / 3;
      for (let os = 4 * Ps; os < 4 * Ps + 4; os++) ss.push(ks[3 * os] * ps / 2 + Os, ks[3 * os + 1] * xs / 2 + zs, ks[3 * os + 2] * Ds / 2 + hs);
      for (const ks of os) Cs.push(qs + ks)
    }
  },
  42813: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os,
      f: () => zs,
      j: () => Ps,
      l: () => hs,
      n: () => ps
    });
    var ks = ts(42819),
      os = ts(41655);
    const Es = .35,
      Ps = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Os = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      zs = [.95, .2, .15];
    class hs {
      constructor() {
        this.groups = []
      }
      add(ss, Cs, ts, os, Es) {
        let Ps = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ks.e;
        for (const ks of this.groups)
          if (Ds(ks, os, Es)) return ks.cells.push(ss, Cs, ts), void ks.boxes.push(Ps);
        this.groups.push({
          rgb: os,
          look: Es,
          cells: [ss, Cs, ts],
          boxes: [Ps]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class ps {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const Cs = [];
        for (const ts of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: Cs
            } = ss;
            return Ds(Cs, ts.rgb, ts.look) && qs(Cs, ts)
          })); - 1 === ss ? Cs.push(this.build(ts)) : (Cs.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = Cs
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const Cs of ss) this.api.disposeGameMesh(Cs);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: Cs,
          look: ts,
          boxes: ks
        } = ss, Ps = [Cs[0] + (1 - Cs[0]) * Es, Cs[1] + (1 - Cs[1]) * Es, Cs[2] + (1 - Cs[2]) * Es], Os = [this.buildMesh(ss.cells, Cs, ts.alpha, ((ss, Cs, os, Es) => {
          xs(ss, Cs, os, ks[Es], ts.size, !1)
        })), this.buildMesh(ss.cells, Ps, ts.alpha, ((ss, Cs, os, Es) => {
          xs(ss, Cs, os, ks[Es], ts.size, !0)
        }))];
        return ts.crossed && Os.push(this.buildMesh(ss.cells, Cs, .9, ((ss, Cs, ks) => {
          (0, os.k)(ss, Cs, ks, ts.size + .01, .12)
        }))), {
          group: ss,
          meshes: Os
        }
      }
      buildMesh(ss, Cs, ts, ks) {
        const os = [ss[0], ss[1], ss[2]],
          Es = [],
          Ps = [];
        for (let Os = 0; Os < ss.length; Os += 3) ks(Es, Ps, [ss[Os] - os[0] + .5, ss[Os + 1] - os[1] + .5, ss[Os + 2] - os[2] + .5], Os / 3);
        return this.api.createGameMesh({
          positions: Es,
          indices: Ps
        }, {
          rgb: [Cs[0], Cs[1], Cs[2]],
          alpha: ts
        }, os)
      }
    }

    function xs(ss, Cs, ts, ks, Es, Ps) {
      for (let Os = 0; Os < ks.length; Os += 6) {
        const zs = [0, 0, 0],
          hs = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) zs[ss] = ts[ss] + ((ks[Os + ss] + ks[Os + ss + 3]) / 2 - .5) * Es, hs[ss] = (ks[Os + ss + 3] - ks[Os + ss]) * Es;
        (0, os.d)(ss, Cs, zs, hs, Ps)
      }
    }

    function Ds(ss, Cs, ts) {
      return ss.rgb[0] === Cs[0] && ss.rgb[1] === Cs[1] && ss.rgb[2] === Cs[2] && ss.look === ts
    }

    function qs(ss, Cs) {
      if (ss.cells.length !== Cs.cells.length) return !1;
      for (let ts = 0; ts < ss.cells.length; ts++)
        if (ss.cells[ts] !== Cs.cells[ts]) return !1;
      return ss.boxes.every(((ss, ts) => ss === Cs.boxes[ts]))
    }
  },
  42828: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => wk
    });
    const ks = [0, 90, 180, 270],
      os = "plotsBlueprintRequest";
    var Es = ts(49),
      Ps = ts(3865),
      Os = ts(12),
      zs = ts(1762),
      hs = ts(2312),
      ps = ts(1428),
      xs = ts(1325),
      Ds = ts.n(xs),
      qs = ts(1974),
      fs = ts(42832),
      Hs = ts(39694),
      Ts = ts(1679),
      Ms = ts(2477),
      ws = ts(2301),
      Xs = ts(5336),
      As = ts(2083);

    function Ss() {}
    const us = (0, Es.createContext)({
      hint: null,
      journalRef: Ss,
      placementCardRef: Ss,
      buildRef: Ss
    });
    var ns = ts(14);
    const vs = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ls = {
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
      Vs = ["small", "medium", "large"].flatMap((ss => vs.flat().filter((Cs => ls[Cs].tier === ss))));

    function Gs(ss) {
      return ls[ss]
    }
    const as = new Map(vs.flatMap((ss => ss.slice(1).map(((Cs, ts) => [Cs, ss[ts]])))));

    function Fs(ss) {
      var Cs;
      return null !== (Cs = as.get(ss)) && void 0 !== Cs ? Cs : null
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

    function bs(ss, Cs) {
      const ts = new Set(ss),
        ks = function(ss) {
          const Cs = new Set(ss);
          return new Set(Vs.filter((ss => {
            const ts = Fs(ss);
            return null === ts || Cs.has(ts)
          })))
        }(ts);
      return Vs.map((ss => {
        const os = ss === Cs;
        if (ts.has(ss)) return {
          id: ss,
          active: os,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Es = Bs[ss],
          Ps = void 0 === Es || Es.firstBuild && ts.size > 0 ? null : Es.key;
        return ks.has(ss) ? {
          id: ss,
          active: os,
          note: Ps,
          state: "open",
          unlockedBy: null
        } : {
          id: ss,
          active: os,
          note: Ps,
          state: "locked",
          unlockedBy: Fs(ss)
        }
      }))
    }
    const cs = "plotsJournalChanged";
    class Ks {
      constructor(ss, Cs) {
        this.api = ss, this.placement = Cs, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Rx(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ss => {
          this.placement.start(ss), (0, Ps.o)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(os, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      sD(ss) {
        let [, Cs, ts] = ss;
        this.pages = bs(Cs, ts), ns.j.vx(cs, this.pages, !0)
      }
      openFromServer(ss) {
        let [, Cs] = ss;
        this.openRequested = Cs, this.kD()
      }
      kD() {
        const ss = this.openRequested;
        null === ss || Os.c.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, qs.p)() || (0, As.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ss, (0, Ps.F)()))
      }
      Rx(ss) {
        this.reported.has(ss) || (this.reported.add(ss), this.api.sendMessageToServer(os, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: ss
        }))
      }
    }
    var Rs = ts(1516);
    const Ls = "KeyJ";

    function gs(ss) {
      let {
        journal: Cs
      } = ss;
      const ts = (0, zs.g)(cs, Cs.getPages()),
        {
          isTouchScreen: ks
        } = (0, Os.j)(["isTouchScreen"]),
        {
          t: os
        } = (0, ps.F)(),
        hs = (0, Es.useContext)(us),
        xs = null !== ts;
      return (0, Es.useEffect)((() => xs ? (0, fs.e)(Ls) : void 0), [xs]), (0, Xs.c)((ss => xs && ss.code === Ls && !ss.repeat && !(0, As.isTypingInInput)()), (ss => {
        (0, qs.T)(ss, !0, Ps.F)
      })), null === ts ? null : (0, Rs.jsx)(Hs.d, {
        placement: "topRight",
        children: (0, Rs.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, Rs.jsxs)("button", {
            ref: hs.journalRef,
            type: "button",
            className: Ds()("PlotsJournalButton SmallTextBold", {
              Touch: ks
            }),
            onClick: Ps.F,
            children: [(0, Rs.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, Rs.jsx)(Ms.c, {
                itemName: "Book",
                amount: 0
              })
            }), os("plotsGame:journalButton"), !ks && (0, Rs.jsx)(ws.e, {
              className: "PlotsJournalButtonKey",
              keyCode: Ls
            }), "openJournal" === hs.hint && (0, Rs.jsx)(Ts.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var Us = ts(11557);
    const ys = [0, 90, 180, 270],
      Ws = /^(meta\|rot\d)\|([lrud]+)$/,
      is = "nesw",
      rs = /^meta\|([nesw]*)\|?(Stacked)?$/,
      Zs = function(ss) {
        const Cs = new WeakMap;
        return (ts, ks) => {
          let os = Cs.get(ts);
          return void 0 === os && (os = ss(ts, ks), Cs.set(ts, os)), os
        }
      }((ss => new Qs(ss)));
    class Qs {
      constructor(ss) {
        this.blockMetadata = ss, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Cs = new Set(Object.keys(ss).map((Cs => ss[Cs].id)));
        Cs.add(0), this.maxBlockId = Math.max(...Cs)
      }
      static
      for (ss) {
        return Zs(ss)
      }
      getBlockIdMapping(ss, Cs) {
        const ts = this.getBlockIdMappingKey(ss, Cs);
        let ks = this.blockIdMappings.get(ts);
        return void 0 === ks && ys.includes(ss) && (ks = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ss, Cs), this.blockIdMappings.set(ts, ks)), ks
      }
      turnBlockId(ss, Cs, ts) {
        return this.mapBlockId(this.blockMetadata[ss], Cs, this.getRotationMapping(Cs, ts), ts)
      }
      getBlockIdMappingKey(ss, Cs) {
        return `r${ss}|m${Number(Cs)}`
      }
      createBlockIdMapping(ss, Cs, ts, ks) {
        const os = new Uint16Array(Cs + 1),
          Es = this.getRotationMapping(ts, ks);
        for (const Ps in ss) {
          const Cs = ss[Ps];
          os[Cs.id] = this.mapBlockId(Cs, ts, Es, ks)
        }
        return os
      }
      getRotationMapping(ss, Cs) {
        const ts = Math.round(ss / 90),
          ks = new Uint8Array(4);
        for (let os = 0; os < 4; os++) ks[os] = (4 + os - ts) % 4;
        if (Cs) {
          let ss = ks[0];
          ks[0] = ks[1], ks[1] = ss, ss = ks[2], ks[2] = ks[3], ks[3] = ss
        }
        return ks
      }
      mapBlockId(ss, Cs, ts, ks) {
        var os;
        const {
          blockMetadata: Es
        } = this, Ps = Math.round(Cs / 90), {
          id: Os,
          meta: zs
        } = ss, {
          rot: hs,
          rootName: ps,
          metaStr: xs
        } = zs;
        let Ds;
        const [, qs, fs] = null !== (os = rs.exec(xs)) && void 0 !== os ? os : [];
        if (void 0 !== qs) {
          var Hs, Ts;
          Ds = null !== (Hs = null === (Ts = Es[`${ps}|meta|${[is.split("").filter(((ss,Cs)=>qs.split("").some((ss=>{const ts=is.indexOf(ss);return((ks?3-ts:ts)+Ps)%4===Cs})))).join(""),fs].filter(Boolean).join("|")}`]) || void 0 === Ts ? void 0 : Ts.id) && void 0 !== Hs ? Hs : Os
        } else if (null === hs) Ds = Os;
        else {
          var Ms, ws;
          const ss = ts[hs - 1] + 1;
          let Cs = xs.replace(`rot${hs}`, `rot${ss}`);
          ks && zs.stairsCorner && (Cs = Cs.replace(/(Left|Right)$/, (ss => "Left" === ss ? "Right" : "Left"))), ks && "Chest" === ps && (Cs = Cs.replace(/\|(left|right)$/, ((ss, Cs) => "left" === Cs ? "|right" : "|left")));
          const os = Ws.exec(Cs);
          if (ks && null !== os) {
            const ss = "lrud".split("").filter((ss => os[2].includes("l" === ss ? "r" : "r" === ss ? "l" : ss)));
            Cs = `${os[1]}|${ss.join("")}`
          }
          const Ps = `${ps}|${Cs}`;
          if (Ds = null !== (Ms = null === (ws = Es[Ps]) || void 0 === ws ? void 0 : ws.id) && void 0 !== Ms ? Ms : null, null === Ds) {
            const ss = Es[ps];
            Ds = ss.rootMetaDesc === Ps ? ss.id : Os
          }
        }
        return Ds
      }
    }

    function Is(ss, Cs, ts) {
      let {
        xRotationMappedOrigin: ks,
        shouldSwapXZ: os
      } = ts;
      const Es = os ? Cs : ss;
      return null === ks ? Es : ks - Es
    }

    function Ys(ss, Cs, ts) {
      let {
        zRotationMappedOrigin: ks,
        shouldSwapXZ: os
      } = ts;
      const Es = os ? ss : Cs;
      return null === ks ? Es : ks - Es
    }
    const ds = {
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
      es = new Map;

    function Ns(ss, Cs) {
      const ts = `${ss}|${Cs}`;
      let ks = es.get(ts);
      if (void 0 === ks) {
        const {
          size: os,
          palette: Es,
          layers: Ps
        } = ds[ss], Os = 90 === Cs || 270 === Cs, [zs, hs] = Os ? [os[2], os[0]] : [os[0], os[2]], ps = function(ss, Cs, ts) {
          let ks = null,
            os = null,
            Es = !1;
          switch (ss) {
            case 0:
              break;
            case 90:
              ks = Cs - 1, Es = !0;
              break;
            case 180:
              ks = Cs - 1, os = ts - 1;
              break;
            case 270:
              os = ts - 1, Es = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ss}`)
          }
          return {
            xRotationMappedOrigin: ks,
            zRotationMappedOrigin: os,
            shouldSwapXZ: Es
          }
        }(Cs, zs, hs), xs = Qs.for(Us.g), Ds = Es.map((ss => (0, Us.e)(xs.turnBlockId((0, Us.k)(ss), Cs, !1)))), qs = [];
        Ps.forEach(((ss, Cs) => {
          ss.split(" ").forEach(((ss, ts) => {
            for (let ks = 0; ks < ss.length; ks++)
              if ("." !== ss[ks]) {
                const os = [Is(ks, ts, ps), Cs, Ys(ks, ts, ps)];
                qs.push({
                  offset: os,
                  block: Ds[ss.charCodeAt(ks) - "a".charCodeAt(0)]
                })
              }
          }))
        })), ks = {
          size: [zs, os[1], hs],
          cells: qs
        }, es.set(ts, ks)
      }
      return ks
    }
    const ms = "plotsBuildProgressChanged",
      sC = new Map;

    function CC(ss, Cs, ts) {
      let ks = 0,
        os = 0;
      return function(ss) {
        let Cs = sC.get(ss);
        if (void 0 === Cs) {
          const ks = [];
          for (const {
              offset: Cs
            }
            of Ns(ss, 0).cells) {
            var ts;
            ks[Cs[1]] = (null !== (ts = ks[Cs[1]]) && void 0 !== ts ? ts : 0) + 1
          }
          Cs = ks, sC.set(ss, Cs)
        }
        return Cs
      }(ss).forEach(((ss, ts) => {
        ks += ss, ts > Cs && (os += ss)
      })), {
        id: ss,
        filled: ks - os - ts,
        total: ks
      }
    }
    class tC {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ss) {
        this.shown = ss, this.topOpen = 0, null === ss && this.vx(null)
      }
      update(ss, Cs, ts) {
        const ks = this.shown;
        null !== ks && (ss >= Cs && (this.topOpen = ts), this.vx(CC(ks.id, Cs - ks.y, ss >= Cs ? ts : this.topOpen + ts)))
      }
      vx(ss) {
        const Cs = this.progress;
        (null === ss || void 0 === ss ? void 0 : ss.id) === (null === Cs || void 0 === Cs ? void 0 : Cs.id) && (null === ss || void 0 === ss ? void 0 : ss.filled) === (null === Cs || void 0 === Cs ? void 0 : Cs.filled) && (null === ss || void 0 === ss ? void 0 : ss.total) === (null === Cs || void 0 === Cs ? void 0 : Cs.total) || (this.progress = ss, ns.j.vx(ms, ss, !0))
      }
    }
    const kC = "plotsPlotChanged",
      oC = "plotsGuideChanged",
      EC = "plotsGuideDone";
    class PC {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ss) {
        this.plot = ss, ns.j.vx(kC, ss, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ss) {
        this.guide = ss, ns.j.vx(oC, ss, !0)
      }
      receiveGuideDone() {
        ns.j.vx(EC, void 0, !0)
      }
    }
    var OC = ts(1489),
      zC = ts(41703),
      hC = ts(39972),
      pC = ts(1801);

    function xC(ss) {
      let {
        onSkip: Cs,
        className: ts
      } = ss;
      const {
        t: ks
      } = (0, ps.F)();
      return (0, Rs.jsx)("button", {
        type: "button",
        className: Ds()("PlotsGuideSkipButton", ts),
        ...(0, pC.i)(Cs, "pointerup"),
        children: ks("tutorial:skip")
      })
    }

    function DC(ss) {
      let {
        target: Cs,
        placement: ts,
        spotlight: ks = null,
        children: os
      } = ss;
      const {
        t: Ps
      } = (0, ps.F)(), Os = (0, Es.useRef)(Cs);
      return Os.current = Cs, (0, OC.n)("popup", Os, null === ks ? null : ks.onSkip, null !== ks, null, "controller:menusSkipTutorial"), (0, Rs.jsxs)(hC.e, {
        target: Cs,
        placement: ts,
        className: Ds()("PlotsGuideBubble", {
          Passive: null === ks
        }),
        spotlight: null !== ks,
        spotlightMargin: 30,
        children: [(0, Rs.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, Rs.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: zC,
            alt: "",
            draggable: !1
          }), (0, Rs.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Ps("plotsGame:maverickName")
          }), null !== ks && (0, Rs.jsx)(xC, {
            onSkip: ks.onSkip
          })]
        }), (0, Rs.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: os
        })]
      })
    }

    function qC(ss) {
      let {
        className: Cs,
        icon: ts,
        title: ks,
        children: os
      } = ss;
      return (0, Rs.jsxs)("div", {
        className: Ds()("PlotsCard", Cs),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, Rs.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, Rs.jsx)(Ts.c, {
            name: ts
          })
        }), (0, Rs.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, Rs.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: ks
          }), os]
        })]
      })
    }

    function fC(ss) {
      let {
        progress: Cs,
        goal: ts
      } = ss;
      const ks = Math.min(Cs, ts);
      return (0, Rs.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, Rs.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": ts,
          "aria-valuenow": ks,
          children: (0, Rs.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${ks/ts})`
            }
          })
        }), (0, Rs.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [ks, "/", ts]
        })]
      })
    }

    function HC(ss) {
      let {
        progress: Cs,
        guide: ts
      } = ss;
      const {
        t: ks
      } = (0, ps.F)(), {
        isTouchScreen: os
      } = (0, Os.j)(["isTouchScreen"]), Es = Cs.filled < 5;
      return (0, Rs.jsxs)(Rs.Fragment, {
        children: [(Es || Cs.total - Cs.filled <= 5) && (0, Rs.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, Rs.jsx)("div", {
            ref: ts.bindHand,
            className: "PlotsGuideHand",
            children: (0, Rs.jsx)(Ts.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, Rs.jsx)(Hs.d, {
          placement: "bottom",
          children: (0, Rs.jsxs)(qC, {
            icon: "hammer",
            title: ks(Gs(Cs.id).displayName.translationKey),
            children: [Es && (0, Rs.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: os ? ks("plotsGame:guideBuildTouch") : TC(ks)
            }), (0, Rs.jsx)(fC, {
              progress: Cs.filled,
              goal: Cs.total
            })]
          })
        })]
      })
    }

    function TC(ss) {
      const Cs = hs.p["alt-fire"][0];
      return "Mouse3" === Cs ? ss("plotsGame:guideBuildRightClick") : ss("plotsGame:guideBuildKeys", {
        key: (0, hs.l)(Cs)
      })
    }

    function MC() {
      return (0, Rs.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, Rs.jsx)(Ts.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var wC = ts(1528),
      XC = ts(4159),
      AC = ts(41608),
      SC = ts(41521),
      uC = ts(41273),
      nC = ts(40020),
      vC = ts(11583),
      lC = ts(11605),
      VC = ts(404),
      GC = ts(40887);
    const aC = new Map([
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
      FC = [...nC.d.blockRemoveActionRoots, ...uC.d, ...vC.g, "Board", "Code Block", "Custom Lobby Block"],
      BC = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let bC = null;

    function cC() {
      return bC ??= function() {
        const ss = KC(),
          Cs = Math.max(...ss.map((ss => Us.g[ss].id))) + 1,
          ts = new Int32Array(Cs),
          ks = new Int32Array(Cs),
          os = new Uint8Array(Cs).fill(1),
          Es = new Uint8Array(Cs),
          Ps = new Uint8Array(Cs),
          Os = new Array(Cs).fill("Air"),
          zs = new Map,
          hs = ss => {
            let Cs = zs.get(ss);
            return void 0 === Cs && (Cs = zs.size + 1, zs.set(ss, Cs)), Cs
          },
          ps = new Set(FC);
        for (const Ds of ss) {
          var xs;
          const {
            id: ss,
            meta: Cs,
            altActionable: zs,
            canBePlacedOver: qs
          } = Us.g[Ds];
          ts[ss] = hs(RC(Ds));
          const fs = Cs.stairsCorner;
          if (null === fs) ks[ss] = ts[ss];
          else {
            const ts = fs.endsWith("Right");
            ks[ss] = hs(`${Cs.rootName}|rot${ts?Cs.rot%4+1:Cs.rot}|${Cs.halfblockPlacement}|${fs.replace("Right","Left")}`)
          }
          os[ss] = qs ? 1 : 0, Es[ss] = zs || null !== Cs.open || Ds in GC.c || ps.has(Cs.rootName) || void 0 !== (0, uC.h)(Cs.rootName) ? 1 : 0;
          const {
            rootName: Hs
          } = Cs;
          Ps[ss] = null !== Cs.open || uC.d.includes(Hs) || Hs.includes("Bookshelf") || Hs.includes("Mailbox") ? 1 : 0, Os[ss] = null !== (xs = (0, SC.d)(ss)) && void 0 !== xs ? xs : Hs
        }
        return {
          kinds: ts,
          shapes: ks,
          empty: os,
          inUse: Es,
          ownAltActionMessage: Ps,
          placingItems: Os
        }
      }(), bC
    }

    function KC() {
      return Object.keys(Us.g).filter((ss => Us.g[ss].name === ss))
    }

    function RC(ss) {
      var Cs;
      const ts = Us.g[ss],
        {
          rootName: ks,
          rot: os
        } = ts.meta,
        [, ...Es] = (null !== (Cs = ts.rootMetaDesc) && void 0 !== Cs ? Cs : ss).split("|"),
        Ps = Es.filter((ss => !("meta" === ss || BC.test(ss) || (0, lC.C)(ts) && /^[nesw]+$/.test(ss) || vC.g.includes(ks) && /^[lrud]+$/.test(ss) || VC.E.includes(ks) && /^(left|right)$/.test(ss))));
      return [ks, ...Ps].map((ss => "fenceGate" === ts.model && ss === `rot${os}` ? "rot" + ((os - 1) % 2 + 1) : ss)).join("|")
    }

    function LC(ss, Cs) {
      const {
        kinds: ts,
        shapes: ks
      } = cC();
      return ts[ss] === ts[Cs] || ks[ss] === ks[Cs]
    }

    function gC(ss) {
      return 1 === cC().empty[ss]
    }

    function UC(ss) {
      return cC().placingItems[ss]
    }

    function yC(ss) {
      return aC.get(Us.g[ss].meta.rootName)
    }
    var WC = ts(42819),
      iC = ts(831);
    class rC {
      constructor(ss) {
        this.api = ss, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ss) {
        const Cs = iC.f.Zx;
        this.chunks = [];
        for (let ts = 0; ts < ss.length; ts += 3) {
          const ks = Math.floor(ss[ts] / Cs),
            os = Math.floor(ss[ts + 1] / Cs),
            Es = Math.floor(ss[ts + 2] / Cs);
          this.watches(ks, os, Es) || this.chunks.push(ks, os, Es)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ss = performance.now();
        if (ss - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ss;
        let Cs = !1;
        for (let ts = 0; ts < this.chunks.length; ts += 3) {
          const ss = this.api.getChunkVersion(this.chunks[ts], this.chunks[ts + 1], this.chunks[ts + 2]);
          this.versions[ts / 3] !== ss && (this.versions[ts / 3] = ss, Cs = !0)
        }
        return Cs
      }
      watches(ss, Cs, ts) {
        for (let ks = 0; ks < this.chunks.length; ks += 3)
          if (this.chunks[ks] === ss && this.chunks[ks + 1] === Cs && this.chunks[ks + 2] === ts) return !0;
        return !1
      }
    }
    var ZC = ts(42813);

    function QC(ss, Cs, ts, ks, os) {
      if (!ss.isBlockInLoadedChunk(Cs, ks - 6, ts) || !ss.isBlockInLoadedChunk(Cs, ks + 6 + os, ts) || !ss.canModifyBlockAt(Cs, ks, ts)) return NaN;
      let Es = ks - 1;
      if (0 !== ss.getBlockId(Cs, Es, ts)) {
        for (; Es < ks + 6 && 0 !== ss.getBlockId(Cs, Es + 1, ts);) Es++;
        return Es
      }
      for (; Es > ks - 6;)
        if (Es--, 0 !== ss.getBlockId(Cs, Es, ts)) return Es;
      return NaN
    }

    function JC(ss, Cs, ts, ks, os) {
      let Es = 0;
      for (let Ps = ks + 1; Ps <= ks + os; Ps++) 0 !== ss.getBlockId(Cs, Ps, ts) && Es++;
      return Es
    }

    function IC(ss) {
      const Cs = new Map;
      for (const Ps of ss) {
        var ts;
        if (Number.isNaN(Ps)) return null;
        Cs.set(Ps, (null !== (ts = Cs.get(Ps)) && void 0 !== ts ? ts : 0) + 1)
      }
      let ks = NaN,
        os = 0;
      for (const [Ps, Os] of Cs)(Os > os || Os === os && Ps < ks) && (ks = Ps, os = Os);
      let Es = 0;
      for (const Ps of ss) Es += Math.abs(Ps - ks);
      return Es
    }

    function YC(ss, Cs, ts, ks) {
      const {
        eye: os,
        forward: Es,
        tanHalfFovX: Ps,
        tanHalfFovY: Os
      } = ss, [zs, hs] = function(ss) {
        let [Cs, ts, ks] = ss;
        const os = Math.hypot(Cs, ks),
          [Es, Ps] = [ks / os, -Cs / os];
        return [
          [Es, 0, Ps],
          [ts * Ps, ks * Es - Cs * Ps, -ts * Es]
        ]
      }(Es), [ps, xs] = [Cs * Ps, ts * Os], Ds = Es[0] + ps * zs[0] + xs * hs[0], qs = Es[1] + xs * hs[1], fs = Es[2] + ps * zs[2] + xs * hs[2], Hs = (ks - os[1]) / qs;
      return Hs > 0 && Hs < 1 / 0 ? [os[0] + Hs * Ds, os[2] + Hs * fs] : null
    }
    const dC = "plotsBlueprintPlacementChanged",
      eC = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class NC {
      constructor(ss, Cs) {
        this.api = ss, this.localPlayerId = Cs, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ss => {
          var Cs, ts, ks, Es;
          const Ps = null !== (Cs = null === (ts = this.placing) || void 0 === ts ? void 0 : ts.rotation) && void 0 !== Cs ? Cs : 0,
            {
              size: Os
            } = Ns(ss, Ps),
            zs = this.api.cV(this.localPlayerId),
            [hs, ps] = null !== (ks = null !== (Es = function(ss, Cs, ts, ks) {
              const [os, Es, Ps] = Cs, [Os, zs, hs] = [Math.floor(ts[0]), Math.floor(ts[1]), Math.floor(ts[2])], ps = 6 + Math.max(os, Ps) / 2, [xs, Ds] = [Math.ceil(ps + os / 2), Math.ceil(ps + Ps / 2)], [qs, fs] = [Os - xs, hs - Ds], [Hs, Ts] = [2 * xs + 1, 2 * Ds + 1], Ms = new Float64Array(Hs * Ts), ws = new Uint16Array(Hs * Ts);
              for (let ns = 0; ns < Hs; ns++)
                for (let Cs = 0; Cs < Ts; Cs++) {
                  const ts = QC(ss, qs + ns, fs + Cs, zs, Es);
                  Ms[ns * Ts + Cs] = ts, Number.isNaN(ts) || (ws[ns * Ts + Cs] = JC(ss, qs + ns, fs + Cs, ts, Es))
                }
              const Xs = Math.hypot(ks[0], ks[2]),
                As = [];
              let Ss = null,
                us = 1 / 0;
              for (let ns = 0; ns + os <= Hs; ns++)
                for (let ss = 0; ss + Ps <= Ts; ss++) {
                  const [Cs, Es] = [qs + ns, fs + ss], [zs, xs] = [Cs + os / 2 - ts[0], Es + Ps / 2 - ts[2]], Ds = Math.hypot(zs, xs);
                  if (Ds > ps || Os >= Cs - 2 && Os < Cs + os + 2 && hs >= Es - 2 && hs < Es + Ps + 2) continue;
                  As.length = 0;
                  let Hs = 0;
                  for (let ts = 0; ts < os; ts++)
                    for (let Cs = 0; Cs < Ps; Cs++) As.push(Ms[(ns + ts) * Ts + ss + Cs]), Hs += ws[(ns + ts) * Ts + ss + Cs];
                  const vs = IC(As);
                  if (null === vs) continue;
                  const ls = Ds + 3 * (vs + Hs) + (1 - (0 === Xs ? 1 : (zs * ks[0] + xs * ks[2]) / (Ds * Xs))) / 2 * 6;
                  ls < us && (us = ls, Ss = [Cs, Es])
                }
              return Ss
            }(this.api, Os, zs, this.camera.forward)) && void 0 !== Es ? Es : this.cornerOnTarget(Os)) && void 0 !== ks ? ks : [Math.floor(zs[0]) + 2, Math.floor(zs[2])];
          this.placing = {
            id: ss,
            rotation: Ps,
            corner: [hs, this.playerLevel(), ps],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(os, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: ss,
            rotation: Cs,
            corner: ts
          } = this.placing, os = ks[(ks.indexOf(Cs) + 1) % ks.length], [Es, , Ps] = Ns(ss, Cs).size, [Os, , zs] = Ns(ss, os).size;
          this.moveTo(ts[0] + Math.floor(Es / 2) - Math.floor(Os / 2), ts[2] + Math.floor(Ps / 2) - Math.floor(zs / 2), os)
        }, this.hoverAt = (ss, Cs) => {
          this.placing.hover = [ss, Cs], this.moveCentreTo(this.camera, ss, Cs)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ss, Cs) => {
          const ts = this.placing,
            {
              eye: ks,
              forward: os,
              tanHalfFovX: Es,
              tanHalfFovY: Ps
            } = this.camera,
            Os = {
              eye: [ks[0], ks[1], ks[2]],
              forward: [os[0], os[1], os[2]],
              tanHalfFovX: Es,
              tanHalfFovY: Ps
            },
            zs = ts.corner[1],
            hs = YC(Os, ss, Cs, zs);
          ts.hover = null, ts.drag = hs && {
            view: Os,
            ground: hs,
            corner: [ts.corner[0], ts.corner[2]],
            level: zs
          }
        }, this.dragTo = (ss, Cs) => {
          const ts = this.placing.drag,
            ks = ts && YC(ts.view, ss, Cs, ts.level);
          null !== ts && null !== ks && this.moveTo(ts.corner[0] + Math.round(ks[0] - ts.ground[0]), ts.corner[1] + Math.round(ks[1] - ts.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ss = this.view;
          ss.waiting || (ss.blocked ? this.vx({
            ...ss,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ss = this.placing,
            {
              id: Cs,
              rotation: ts,
              corner: ks
            } = ss;
          this.api.sendMessageToServer(os, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: Cs,
            plotsCornerX: ks[0],
            plotsCornerY: ks[1],
            plotsCornerZ: ks[2],
            plotsRotation: ts
          }), ss.sent = {
            atMs: performance.now(),
            corner: [...ks],
            rotation: ts,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(os, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new rC(ss), this.meshes = new ZC.n(ss)
      }
      getView() {
        return this.view
      }
      kD() {
        const ss = this.placing;
        null !== ss && (null !== ss.sent && !ss.sent.timedOut && performance.now() - ss.sent.atMs > AC.d ? (ss.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ss) || this.chunkWatch.changed() || this.view.settled !== mC(ss, this.view.blocked)) && this.update())
      }
      afterRender(ss) {
        ! function(ss, Cs) {
          for (let ts = 0; ts < 3; ts++) Cs.eye[ts] = ss.cameraPosition[ts], Cs.forward[ts] = ss.cameraDirection[ts];
          Cs.tanHalfFovX = ss.tanHalfFovX, Cs.tanHalfFovY = ss.tanHalfFovY
        }(ss, this.camera);
        const Cs = this.placing;
        null !== Cs && null !== Cs.hover && this.moveCentreTo(this.camera, Cs.hover[0], Cs.hover[1])
      }
      sD(ss) {
        const Cs = this.placing;
        if (null === Cs || null === Cs.sent || "active" !== ss[0]) return;
        const {
          sent: ts
        } = Cs, [, ks, os, Es, Ps, Os, zs] = ss;
        os && ks === Cs.id && zs === ts.rotation && Es === ts.corner[0] && Ps === ts.corner[1] && Os === ts.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ss) {
        let [Cs, , ts] = ss;
        const ks = this.api.getTargetedBlock();
        if (null === ks) return null;
        const [os, , Es] = ks.position;
        return [os - Math.floor(Cs / 2), Es - Math.floor(ts / 2)]
      }
      playerLevel() {
        var ss;
        const [Cs, ts, ks] = this.api.cV(this.localPlayerId);
        if (null !== (ss = this.api.getLocalPlayerMovement()) && void 0 !== ss && ss.onGround) return Math.ceil(ts - .01);
        const [os, Es, Ps] = [Math.floor(Cs), Math.floor(ts), Math.floor(ks)];
        for (let Os = Es; Os >= Es - 2; Os--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(os, Os, Ps))) return Os + 1;
        return Es
      }
      followPlayerLevel(ss) {
        if (jC(ss)) return !1;
        const Cs = this.playerLevel();
        return Cs !== ss.corner[1] && (ss.corner[1] = Cs, !0)
      }
      moveCentreTo(ss, Cs, ts) {
        const ks = this.placing,
          os = YC(ss, Cs, ts, ks.corner[1]);
        if (null !== os) {
          const [ss, , Cs] = Ns(ks.id, ks.rotation).size;
          this.moveTo(Math.round(os[0] - ss / 2), Math.round(os[1] - Cs / 2))
        }
      }
      moveTo(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const ks = this.placing;
        if (jC(ks)) return;
        const [os, Es, Ps] = ks.corner;
        if (this.centreOnPlot(os, Ps) && !this.centreOnPlot(ss, Cs, ts))
          if (this.centreOnPlot(ss, Ps, ts)) Cs = Ps;
          else {
            if (!this.centreOnPlot(os, Cs, ts)) return;
            ss = os
          } ss === os && Cs === Ps && ts === ks.rotation || (ks.rotation = ts, ks.corner = [ss, Es, Cs], ks.moved = !0, ks.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: ks,
          corner: os
        } = this.placing, [Es, , Ps] = Ns(ks, ts).size;
        return this.api.canModifyBlockAt(ss + Math.floor(Es / 2), os[1], Cs + Math.floor(Ps / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.vx(null)
      }
      update() {
        const {
          id: ss,
          rotation: Cs,
          corner: ts,
          refusals: ks
        } = this.placing, os = new ZC.l, Es = [];
        let Ps = !1,
          Os = 0;
        for (const {
            offset: xs,
            block: Ds
          }
          of Ns(ss, Cs).cells) {
          const [ss, Cs, ks] = [ts[0] + xs[0], ts[1] + xs[1], ts[2] + xs[2]];
          Es.push(ss, Cs, ks);
          const zs = !this.api.canModifyBlockAt(ss, Cs, ks),
            hs = this.api.getBlockId(ss, Cs, ks),
            ps = !gC(hs) && !LC(this.api.blockNameToBlockId(Ds), hs);
          Ps ||= zs, Os += ps ? 1 : 0, zs || ps ? os.add(ss, Cs, ks, ZC.f, ZC.d) : os.add(ss, Cs, ks, yC(Ds), eC, (0, WC.f)(Ds))
        }
        this.chunkWatch.watch(Es), this.meshes.show(os.toArray());
        const zs = this.view,
          hs = jC(this.placing),
          ps = mC(this.placing, Ps);
        (null === zs || void 0 === zs ? void 0 : zs.id) === ss && zs.blocked === Ps && zs.toClear === Os && zs.waiting === hs && zs.refusals === ks && zs.settled === ps || this.vx({
          id: ss,
          blocked: Ps,
          toClear: Os,
          waiting: hs,
          refusals: ks,
          settled: ps
        })
      }
      vx(ss) {
        this.view = ss, ns.j.vx(dC, ss, !0)
      }
    }

    function mC(ss, Cs) {
      let {
        moved: ts,
        stillSinceMs: ks
      } = ss;
      return !Cs && performance.now() - ks >= (ts ? 1500 : 6e3)
    }

    function jC(ss) {
      let {
        sent: Cs
      } = ss;
      return null !== Cs && !Cs.timedOut
    }
    var st = ts(5982);
    class Ct {
      constructor(ss) {
        this.placement = ss, this.press = null
      }
      down(ss) {
        if (null !== this.press) return !1;
        const {
          id: Cs,
          mouse: ts,
          x: ks,
          y: os,
          atMs: Es
        } = ss;
        return this.press = {
          id: Cs,
          mouse: ts,
          x: ks,
          y: os,
          atMs: Es,
          moved: !1
        }, ts || this.placement.beginDrag(ss.ndcX, ss.ndcY), !0
      }
      move(ss) {
        const Cs = this.press;
        null !== Cs && Cs.id === ss.id && (Cs.moved ||= Math.hypot(ss.x - Cs.x, ss.y - Cs.y) > 8), ss.mouse ? this.placement.hoverAt(ss.ndcX, ss.ndcY) : (null === Cs || void 0 === Cs ? void 0 : Cs.id) === ss.id && this.placement.dragTo(ss.ndcX, ss.ndcY)
      }
      up(ss) {
        const Cs = this.press;
        (null === Cs || void 0 === Cs ? void 0 : Cs.id) === ss.id && (this.move(ss), this.end(), !Cs.moved && (Cs.mouse || ss.atMs - Cs.atMs <= 250) && this.placement.tap())
      }
      cancel(ss) {
        var Cs;
        (null === (Cs = this.press) || void 0 === Cs ? void 0 : Cs.id) === ss && this.end()
      }
      leave(ss) {
        let {
          id: Cs,
          mouse: ts
        } = ss;
        ts && this.placement.endHover(), this.cancel(Cs)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const tt = "PlotsPlacementLayer";

    function kt(ss) {
      let {
        placement: Cs
      } = ss;
      return null === (0, zs.g)(dC, Cs.getView()) ? null : (0, Rs.jsx)(ot, {
        placement: Cs
      })
    }

    function ot(ss) {
      let {
        placement: Cs
      } = ss;
      (0, st.e)(!0, !0, tt);
      const ts = (0, Es.useMemo)((() => new Ct(Cs)), [Cs]);
      return (0, Rs.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ss => {
          "mouse" === ss.pointerType && 0 !== ss.button || !ts.down(Et(ss)) || ss.currentTarget.setPointerCapture(ss.pointerId)
        },
        onPointerMove: ss => {
          ts.move(Et(ss))
        },
        onPointerUp: ss => {
          ts.up(Et(ss))
        },
        onPointerCancel: ss => {
          ts.cancel(ss.pointerId)
        },
        onLostPointerCapture: ss => {
          ts.cancel(ss.pointerId)
        },
        onPointerLeave: ss => {
          ts.leave(Et(ss))
        },
        "aria-hidden": !0
      })
    }

    function Et(ss) {
      const {
        left: Cs,
        top: ts,
        width: ks,
        height: os
      } = ss.currentTarget.getBoundingClientRect();
      return {
        id: ss.pointerId,
        mouse: "mouse" === ss.pointerType,
        x: ss.clientX,
        y: ss.clientY,
        ndcX: (ss.clientX - Cs) / ks * 2 - 1,
        ndcY: 1 - (ss.clientY - ts) / os * 2,
        atMs: ss.timeStamp
      }
    }

    function Pt() {
      return (0, wC.l)().some((ss => ss !== wC.b && ss !== tt))
    }
    const Ot = 2500;

    function zt(ss) {
      let {
        hud: Cs,
        guide: ts,
        tracker: ks,
        placement: os,
        children: Ps
      } = ss;
      const {
        t: xs
      } = (0, ps.F)(), {
        isTouchScreen: Ds
      } = (0, Os.j)(["isTouchScreen"]), qs = (0, zs.g)(oC, Cs.getGuide()), fs = (0, zs.g)(kC, Cs.getPlot()), Hs = (0, zs.g)(ms, ks.get()), Ts = function(ss) {
        const {
          openInGameMenuName: Cs,
          openEverythingMenuName: ts,
          loadingOverlayVisible: ks
        } = (0, Os.j)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), os = (0, XC.b)(), [Ps, hs] = (0, Es.useState)(Pt);
        (0, Es.useEffect)((() => {
          const ss = () => {
            hs(Pt())
          };
          ss();
          const Cs = (0, wC.k)(ss),
            ts = (0, wC.g)(ss);
          return () => {
            Cs(), ts()
          }
        }), []);
        const ps = (0, zs.g)(dC, ss.getView()),
          xs = "clientGame" === Cs;
        return {
          hudHidden: os || ks,
          journalOpen: xs,
          covered: Ps || null !== ts || null !== Cs && !xs,
          placing: null === ps ? null : ps.settled ? "placeBuild" : "placeSpot"
        }
      }(os), Ms = function(ss, Cs, ts) {
        return "none" === ss[0] || ts.hudHidden || ts.journalOpen || ts.covered ? null : null !== ts.placing ? ts.placing : null !== Cs ? "build" : "choose" === ss[1] ? "openJournal" : null
      }(qs, null === Hs ? null : Hs.id, Ts), ws = function() {
        const [ss, Cs] = (0, Es.useState)(null), [ts, ks] = (0, Es.useState)(!1);
        return (0, zs.e)(EC, (() => {
          Cs(performance.now())
        })), (0, Es.useEffect)((() => {
          if (null === ss) return;
          const Cs = window.setTimeout((() => {
              ks(!0)
            }), Ot),
            ts = window.setTimeout((() => {
              ks(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Cs), window.clearTimeout(ts)
          }
        }), [ss]), ts
      }() && !Ts.hudHidden && !Ts.covered && !Ts.journalOpen && null === Ts.placing, [Xs, As] = (0, Es.useState)(!1);
      (0, Es.useEffect)((() => {
        Ts.journalOpen && As(!0)
      }), [Ts.journalOpen]);
      const [Ss, ns] = (0, Es.useState)(null), [vs, ls] = (0, Es.useState)(null), [Vs, Gs] = (0, Es.useState)(null), as = (0, Es.useMemo)((() => ({
        hint: Ms,
        journalRef: ns,
        placementCardRef: ls,
        buildRef: Gs
      })), [Ms]), Fs = "plot" === fs[0] && "own" === fs[5], Bs = Ds && !Xs && Fs ? {
        onSkip: ts.skip
      } : null;
      return (0, Rs.jsxs)(us.Provider, {
        value: as,
        children: [Ps, "openJournal" === Ms && null !== Ss && (0, Rs.jsx)(DC, {
          target: Ss,
          placement: "left",
          spotlight: Bs,
          children: Ds ? xs("plotsGame:guideOpenJournal") : xs("plotsGame:guideOpenJournalKeys", {
            key: (0, hs.l)(Ls)
          })
        }), "placeSpot" === Ms && null !== vs && (0, Rs.jsxs)(Rs.Fragment, {
          children: [Ds && (0, Rs.jsx)(MC, {}), (0, Rs.jsx)(DC, {
            target: vs,
            placement: "top",
            children: xs(Ds ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === Ms && null !== Vs && null !== vs && (0, Rs.jsx)(DC, {
          target: Ds ? Vs : vs,
          placement: "top",
          children: xs(Ds ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === Ms && null !== Hs && (0, Rs.jsx)(HC, {
          progress: Hs,
          guide: ts
        }), ws && null !== Ss && (0, Rs.jsx)(DC, {
          target: Ss,
          placement: "left",
          children: xs("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var ht = ts(41629),
      pt = ts(41635);
    class xt {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.nextCell = ts, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = ss => {
          this.hand = ss
        }
      }
      afterRender(ss) {
        const Cs = this.hand;
        if (null === Cs) return;
        const ts = this.nextCell.get();
        if (null === ts) return void(0, ht.f)(Cs, !0);
        const ks = (0, pt.c)(Cs, ss, this.api.getPositionView(this.localPlayerId), ts, 1, 40);
        null !== ks && (0, ht.d)(Cs, Math.round(100 * ks.x) / 100, Math.round(100 * ks.y) / 100)
      }
    }
    var Dt = ts(1766),
      qt = ts(5972),
      ft = ts(1182);
    const Ht = {
        farm_hut: ts.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: ts.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: ts.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: ts.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: ts.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: ts.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: ts.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: ts.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: ts.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: ts.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: ts.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: ts.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Tt = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Mt = ["market_stand", "rusticHome_tent", "farm_hut"].map((ss => ({
        id: ss,
        blocks: Ns(ss, 0).cells.length
      }))).sort(((ss, Cs) => ss.blocks - Cs.blocks)).map(((ss, Cs) => ({
        ...ss,
        effortKey: Tt[Cs]
      })));

    function wt(ss) {
      let {
        onBuild: Cs
      } = ss;
      const {
        t: ts
      } = (0, ps.F)();
      return (0, Rs.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, Rs.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, Rs.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: ts("plotsGame:guidePickTitle")
          }), (0, Rs.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, Rs.jsx)("img", {
              src: zC,
              alt: "",
              draggable: !1
            }), ts("plotsGame:guidePickNote")]
          }), (0, Rs.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Mt.map((ss => {
              let {
                id: ks,
                blocks: os,
                effortKey: Es
              } = ss;
              return (0, Rs.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, Rs.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Cs(ks)
                  },
                  children: (0, Rs.jsx)("img", {
                    src: Ht[ks],
                    alt: "",
                    draggable: !1
                  })
                }), (0, Rs.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, Rs.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, Rs.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: ts(Gs(ks).displayName.translationKey)
                    }), (0, Rs.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: ts(Es)
                    }), (0, Rs.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: ts("plotsGame:journalBlocks", {
                        blocks: String(os)
                      })
                    })]
                  }), (0, Rs.jsx)(Dt.h, {
                    onClick: () => {
                      Cs(ks)
                    },
                    children: ts("plotsGame:placementBuild")
                  })]
                })]
              }, ks)
            }))
          })]
        })
      })
    }

    function Xt(ss) {
      let {
        direction: Cs,
        disabled: ts,
        onTurn: ks
      } = ss;
      const {
        t: os
      } = (0, ps.F)();
      return (0, Rs.jsx)("div", {
        className: Ds()("PlotsJournalArrow", Cs),
        children: (0, Rs.jsx)(Dt.c, {
          disabled: ts,
          ariaLabel: os("Forward" === Cs ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            ks(Cs)
          },
          children: (0, Rs.jsx)(Ts.c, {
            name: "angle-up"
          })
        })
      })
    }
    var At = ts(11134);
    const St = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function ut(ss) {
      let {
        page: Cs,
        building: ts,
        onBuild: ks,
        onPutAway: os
      } = ss;
      const {
        t: Es
      } = (0, ps.F)(), {
        displayName: Ps,
        tier: Os
      } = Gs(Cs.id), zs = Ns(Cs.id, 0).cells.length, hs = "locked" === Cs.state, xs = ts ? Dt.c : Dt.h;
      return (0, Rs.jsxs)("article", {
        className: Ds()("PlotsJournalPage", {
          Locked: hs
        }),
        children: [(0, Rs.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Es(Ps.translationKey)
        }), (0, Rs.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Es(St[Os]), " \xb7 ", Es("plotsGame:journalBlocks", {
            blocks: String(zs)
          })]
        }), (0, Rs.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Vs.map((ss => (0, Rs.jsx)("img", {
            className: Ds()({
              Shown: ss === Cs.id
            }),
            src: Ht[ss],
            alt: "",
            draggable: !1
          }, ss))), "completed" === Cs.state && (0, Rs.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Es("plotsGame:journalBuilt")
          }), hs && (0, Rs.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, Rs.jsx)(Ts.c, {
              name: "lock"
            })
          })]
        }), null !== Cs.note && (0, Rs.jsx)("p", {
          className: "PlotsJournalNote",
          children: Es(Cs.note)
        }), (0, Rs.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Cs.state && (0, Rs.jsx)("p", {
            className: "PlotsJournalHint",
            children: Es("plotsGame:journalLocked", {
              name: Es(Gs(Cs.unlockedBy).displayName.translationKey)
            })
          }), Cs.active && (0, Rs.jsxs)(Rs.Fragment, {
            children: [(0, Rs.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Es("plotsGame:journalBuilding")
            }), (0, Rs.jsx)(Dt.d, {
              onClick: os,
              children: Es("plotsGame:journalPutAway")
            })]
          }), !hs && !Cs.active && (0, Rs.jsx)(xs, {
            onClick: () => {
              ks(Cs.id)
            },
            children: Es("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function nt(ss) {
      let {
        className: Cs,
        page: ts,
        hidden: ks,
        building: os,
        journal: Ps
      } = ss;
      const Os = (0, Es.useRef)(null);
      return (0, At.c)(Os, ks), (0, Rs.jsxs)("div", {
        ref: Os,
        className: Ds()("PlotsJournalSide", Cs),
        children: [void 0 !== ts && (0, Rs.jsx)(ut, {
          page: ts,
          building: os,
          onBuild: Ps.build,
          onPutAway: Ps.putAway
        }), void 0 === ts && (0, Rs.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var vt = ts(2291);

    function lt(ss) {
      return Math.cos((0, vt.k)(ss))
    }

    function Vt(ss) {
      return (0, vt.C)(Math.acos(VC.d.clamp(ss, -1, 1)))
    }

    function Gt(ss, Cs, ts, ks, os) {
      const Es = Math.abs(Cs - ss),
        Ps = (0, vt.C)(os / (ts * Math.abs(Math.sin((0, vt.k)(ss))))),
        Os = 450 * Math.min(1, Es / ks),
        zs = Ps > 0 ? 3 * Es / Ps : 1 / 0;
      return Math.round(Math.max(120, Math.min(Os, zs)))
    }
    class Ft {
      constructor() {
        this.samples = []
      }
      add(ss, Cs) {
        for (this.samples.push({
            x: ss,
            at: Cs
          }); Cs - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ss = this.samples[0],
          Cs = this.samples[this.samples.length - 1];
        return Cs.at > ss.at ? (Cs.x - ss.x) / (Cs.at - ss.at) : 0
      }
    }
    var Bt = ts(5040);

    function bt(ss) {
      return Vt(new DOMMatrixReadOnly(getComputedStyle(ss).transform).m11)
    }

    function ct(ss, Cs) {
      ss.style.transform = `rotateY(${-Cs}deg)`, ss.classList.add("Turning")
    }

    function Kt(ss, Cs, ts) {
      const [ks, os] = (0, Es.useState)(ts), Ps = (0, Es.useRef)(null), Os = (0, Es.useRef)(null), zs = (0, Es.useRef)({
        Forward: null,
        Back: null
      }), hs = Cs ? 2 : 1, ps = Cs ? 180 : 90, xs = ks - ks % hs, Ds = xs > 0, qs = xs + hs < ss, fs = (0, Es.useCallback)((() => {
        const ss = Os.current;
        return null === ss ? xs : (Os.current = null, ss.animation.cancel(), (Cs = zs.current[ss.direction]).style.transform = "", Cs.classList.remove("Turning"), null === ss.next ? xs : (os(ss.next), ss.next));
        var Cs
      }), [xs]), Hs = (0, Es.useCallback)(((ss, Cs, ts, ks) => {
        const os = zs.current[ss],
          Es = bt(os),
          Ps = Cs === ("Forward" === ss) ? ps : 0;
        ct(os, Ps);
        const xs = os.animate([{
          transform: `rotateY(${-Es}deg)`
        }, {
          transform: `rotateY(${-Ps}deg)`
        }], {
          duration: (0, Bt.b)() ? 0 : Gt(Es, Ps, os.offsetWidth, ps, Ps > Es ? -ts : ts),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        Os.current = {
          direction: ss,
          animation: xs,
          next: Cs ? ks + ("Forward" === ss ? hs : -hs) : null
        }, xs.onfinish = () => {
          var ss;
          (null === (ss = Os.current) || void 0 === ss ? void 0 : ss.animation) === xs && fs()
        }
      }), [hs, ps, fs]), Ts = (0, Es.useCallback)((Cs => {
        if (null !== Ps.current) return;
        const ts = fs();
        ("Forward" === Cs ? ts + hs < ss : ts > 0) && Hs(Cs, !0, 0, ts)
      }), [fs, Hs, hs, ss]);
      (0, Es.useEffect)((() => () => {
        var ss;
        null === (ss = Os.current) || void 0 === ss || ss.animation.cancel()
      }), []), (0, Es.useEffect)((() => {
        const ss = ss => {
          var Cs;
          ss.pointerId !== (null === (Cs = Ps.current) || void 0 === Cs ? void 0 : Cs.pointerId) || Ps.current.following || (Ps.current = null)
        };
        return window.addEventListener("pointerup", ss), () => {
          window.removeEventListener("pointerup", ss)
        }
      }), []);
      const Ms = (ss, Cs, ts) => {
          const ks = function(ss, Cs, ts, ks) {
            return (ss < 0 ? ts : ks) ? VC.d.clampAbs(ss, Cs) : Math.sign(ss) * Cs * (1 - 1 / (.55 * Math.abs(ss) / Cs + 1))
          }(ss.base + ts, hs * ss.width, qs, Ds);
          return "Forward" === Cs ? Math.min(ks, 0) : Math.max(ks, 0)
        },
        ws = (ss, Cs) => {
          const ts = Ps.current;
          if (Ps.current = null, null === ts.direction) return;
          ts.speed.add(ss, Cs);
          const ks = ts.speed.get(),
            os = Ms(ts, ts.direction, ss - ts.x);
          Hs(ts.direction, null !== function(ss, Cs, ts, ks, os) {
            if (Math.abs(Cs) >= .3 ? Math.sign(Cs) !== Math.sign(ss) : Math.abs(ss) < .5 * ts) return null;
            const Es = ss < 0 ? "Forward" : "Back";
            return ("Forward" === Es ? ks : os) ? Es : null
          }(os, ks, hs * ts.width, qs, Ds), ks, xs)
        },
        Xs = {
          onPointerDown: ss => {
            var Cs;
            if (!ss.isPrimary || 0 !== ss.button || null !== Os.current && null !== ss.target.closest("button")) return;
            const ts = new Ft;
            ts.add(ss.clientX, ss.timeStamp);
            const ks = zs.current.Forward.offsetWidth,
              os = Os.current;
            Os.current = null;
            let Es = 0;
            if (null !== os) {
              const Cs = zs.current[os.direction],
                ts = bt(Cs);
              os.animation.cancel(), ct(Cs, ts), Es = function(ss, Cs, ts, ks) {
                return (ss < 0 ? ts : ks) ? ss : Math.sign(ss) * Cs * (1 / (1 - Math.min(Math.abs(ss) / Cs, .99)) - 1) / .55
              }(function(ss, Cs, ts, ks) {
                return ts * (lt(Cs) - lt("Forward" === ss ? 0 : ks))
              }(os.direction, ts, ks, ps), hs * ks, qs, Ds), ss.currentTarget.setPointerCapture(ss.pointerId)
            }
            Ps.current = {
              pointerId: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              base: Es,
              width: ks,
              following: null !== os,
              direction: null !== (Cs = null === os || void 0 === os ? void 0 : os.direction) && void 0 !== Cs ? Cs : null,
              speed: ts
            }
          },
          onPointerMove: ss => {
            const Cs = Ps.current;
            if (null === Cs || ss.pointerId !== Cs.pointerId) return;
            if (0 === ss.buttons) return void ws(ss.clientX, ss.timeStamp);
            const ts = ss.clientX - Cs.x;
            !Cs.following && function(ss, Cs) {
              return Math.abs(ss) > 8 && Math.abs(ss) > Math.abs(Cs)
            }(ts, ss.clientY - Cs.y) && (Cs.following = !0, Cs.direction = ts < 0 ? "Forward" : "Back", ss.currentTarget.setPointerCapture(ss.pointerId)), null !== Cs.direction && (Cs.speed.add(ss.clientX, ss.timeStamp), ct(zs.current[Cs.direction], function(ss, Cs, ts, ks) {
              const os = ts * lt("Forward" === ss ? 0 : ks) + Cs;
              return VC.d.clamp(Vt(os / ts), 0, ks)
            }(Cs.direction, Ms(Cs, Cs.direction, ts), Cs.width, ps)))
          },
          onPointerUp: ss => {
            var Cs;
            ss.pointerId === (null === (Cs = Ps.current) || void 0 === Cs ? void 0 : Cs.pointerId) && ws(ss.clientX, ss.timeStamp)
          },
          onPointerCancel: ss => {
            const Cs = Ps.current;
            ss.pointerId === (null === Cs || void 0 === Cs ? void 0 : Cs.pointerId) && (Ps.current = null, null !== Cs.direction && Hs(Cs.direction, !1, 0, xs))
          }
        };
      return {
        first: xs,
        step: hs,
        canGoBack: Ds,
        canGoForward: qs,
        turnPage: Ts,
        leaves: zs,
        pagesHandlers: Xs
      }
    }

    function Rt(ss, Cs) {
      return ss > Cs && ss >= 600
    }

    function Lt(ss) {
      let {
        journal: Cs,
        hud: ts,
        guide: ks
      } = ss;
      const {
        t: os
      } = (0, ps.F)(), Os = (0, zs.g)(cs, Cs.getPages()), hs = (0, zs.g)(oC, ts.getGuide()), xs = Os.find((ss => ss.active)), qs = (fs = hs, Hs = void 0 === xs ? null : xs.id, "active" === fs[0] && null === Hs);
      var fs, Hs;
      const Ts = (0, ft.r)(Rt),
        {
          first: Ms,
          step: ws,
          canGoBack: Ss,
          canGoForward: us,
          turnPage: ns,
          leaves: vs,
          pagesHandlers: ls
        } = Kt(Os.length, Ts, (() => function(ss) {
          const Cs = ss.findIndex((ss => ss.active));
          return -1 !== Cs ? Cs : Math.max(0, ss.findIndex((ss => "open" === ss.state)))
        }(Os)));
      (0, Es.useEffect)((() => {
        Cs.onOpened()
      }), [Cs]), (0, Xs.c)((ss => !qs && ("ArrowLeft" === ss.code || "ArrowRight" === ss.code) && !(0, As.isTypingInInput)()), (ss => {
        ss.stopPropagation(), ns("ArrowLeft" === ss.code ? "Back" : "Forward")
      }));
      const Vs = void 0 !== xs,
        Gs = (ss, ts, ks) => (0, Rs.jsx)(nt, {
          className: ss,
          page: ts >= 0 && ts < Os.length ? Os[ts] : void 0,
          hidden: ks,
          building: Vs,
          journal: Cs
        });
      return (0, Rs.jsx)(qt.c, {
        close: Ps.r,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, Rs.jsxs)("section", {
          className: Ds()("PlotsJournal", {
            Spread: Ts
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": os("plotsGame:journalTitle"),
          children: [(0, Rs.jsx)(Dt.e, {
            className: "PlotsJournalClose",
            onClick: Ps.r
          }), "active" === hs[0] && (0, Rs.jsx)(xC, {
            className: "PlotsJournalGuideSkip",
            onSkip: ks.skip
          }), qs && (0, Rs.jsx)(wt, {
            onBuild: Cs.build
          }), !qs && (0, Rs.jsx)(Xt, {
            direction: "Back",
            disabled: !Ss,
            onTurn: ns
          }), (0, Rs.jsx)("div", {
            hidden: qs,
            className: "PlotsJournalBookPages",
            ...ls,
            children: (0, Rs.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Ts && Gs("Left", Ms - 2, !0), Gs("Right", Ms + 2 * ws - 1, !0), (0, Rs.jsxs)("div", {
                ref: ss => {
                  vs.current.Back = ss
                },
                className: "PlotsJournalLeaf Back",
                children: [Gs("Recto", Ms - 1, !0), Ts && Gs("Verso", Ms, !1)]
              }), (0, Rs.jsxs)("div", {
                ref: ss => {
                  vs.current.Forward = ss
                },
                className: "PlotsJournalLeaf Forward",
                children: [Gs("Recto", Ms + ws - 1, !1), Ts && Gs("Verso", Ms + ws, !0)]
              })]
            })
          }), !qs && (0, Rs.jsx)(Xt, {
            direction: "Forward",
            disabled: !us,
            onTurn: ns
          })]
        })
      })
    }

    function gt(ss, Cs, ts, ks, os) {
      const Es = Math.hypot(...Cs.dir);
      if (!Number.isFinite(Es) || 0 === Es) return -1;
      const {
        from: Ps,
        reach: Os,
        solid: zs
      } = Cs, hs = [Cs.dir[0] / Es, Cs.dir[1] / Es, Cs.dir[2] / Es], ps = null === zs ? Os : Math.min(Os, function(ss, Cs, ts) {
        const ks = Ut(ss, Cs, ts);
        if (ks !== 1 / 0) return ks;
        return (ts[0] + .5 - ss[0]) * Cs[0] + (ts[1] + .5 - ss[1]) * Cs[1] + (ts[2] + .5 - ss[2]) * Cs[2]
      }(Ps, hs, zs) + .75);
      let xs = -1,
        Ds = 1 / 0,
        qs = 1 / 0;
      for (let fs = 0; fs < ss.length; fs += 4) {
        const Cs = [ss[fs], ss[fs + 1], ss[fs + 2]],
          Es = os(fs) ? Os : ps;
        let zs = -1,
          Hs = Ut(Ps, hs, Cs);
        if (Hs > Es) {
          const ss = [Cs[0] + .5 - Ps[0], Cs[1] + .5 - Ps[1], Cs[2] + .5 - Ps[2]];
          if (Hs = ss[0] * hs[0] + ss[1] * hs[1] + ss[2] * hs[2], Hs <= 0 || Hs > Es) continue;
          if (zs = Math.hypot(ss[0] - Hs * hs[0], ss[1] - Hs * hs[1], ss[2] - Hs * hs[2]), zs > .7 || !ks(fs)) continue
        }(zs < Ds || zs === Ds && Hs < qs) && ts(fs) && (xs = fs, Ds = zs, qs = Hs)
      }
      return xs
    }

    function Ut(ss, Cs, ts) {
      let ks = 0,
        os = 1 / 0;
      for (let Es = 0; Es < 3; Es++) {
        const Ps = ts[Es] - ss[Es];
        if (0 === Cs[Es]) {
          if (Ps > 0 || Ps + 1 < 0) return 1 / 0;
          continue
        }
        const Os = Ps / Cs[Es],
          zs = (Ps + 1) / Cs[Es];
        ks = Math.max(ks, Math.min(Os, zs)), os = Math.min(os, Math.max(Os, zs))
      }
      return ks <= os ? ks : 1 / 0
    }
    var yt = ts(39982),
      Wt = ts(41140),
      it = ts(41655);
    const rt = [1, 1, 1];
    class Zt {
      constructor(ss) {
        this.api = ss, this.meshes = null, this.shown = null
      }
      show(ss) {
        if (!(0, yt.f)(ss, this.shown))
          if (this.shown = null === ss ? null : [ss[0], ss[1], ss[2]], null !== this.meshes)
            for (const Cs of this.meshes) this.api.setGameMesh(Cs, null === ss ? {
              visible: !1
            } : {
              anchor: ss,
              visible: !0
            });
          else if (null !== ss) {
          const Cs = [Wt.d, Wt.d, Wt.d, 0, 0, 0];
          this.meshes = [this.build([Cs], Wt.h, ss), this.build((0, Wt.c)(), Wt.n, ss)]
        }
      }
      dispose() {
        for (const Cs of null !== (ss = this.meshes) && void 0 !== ss ? ss : []) {
          var ss;
          this.api.disposeGameMesh(Cs)
        }
        this.meshes = null, this.shown = null
      }
      build(ss, Cs, ts) {
        return (0, it.q)(this.api, ss, {
          rgb: rt,
          alpha: Cs,
          onTop: !0
        }, ts)
      }
    }

    function Qt(ss, Cs) {
      const ts = iC.f.gM / 2;
      return ss[0] < Cs[0] + ts && ss[0] + 1 > Cs[0] - ts && ss[1] < Cs[1] + iC.f.yM && ss[1] + 1 > Cs[1] && ss[2] < Cs[2] + ts && ss[2] + 1 > Cs[2] - ts
    }

    function Jt(ss, Cs) {
      return ss.getClientOption(Cs, "blockReach") + 1
    }
    class It {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.foreseen = ts, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ss) {
        this.cells = ss
      }
      playerMoved() {
        return Yt(this.api.getPositionView(this.localPlayerId)).some(((ss, Cs) => ss !== this.playerCells[Cs]))
      }
      Uq(ss) {
        const Cs = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Yt(Cs)), this.next = this.pickFrom(null === ss ? [Cs[0], Cs[1] + 1, Cs[2]] : (0, yt.e)(ss), (() => !1)), this.next
      }
      pickFrom(ss, Cs) {
        const ts = this.api.getPositionView(this.localPlayerId),
          ks = [ts[0], ts[1] + iC.f.yM * iC.f.playerEyeToHeightRatio, ts[2]],
          os = Jt(this.api, this.localPlayerId),
          {
            cells: Es
          } = this,
          Ps = ss => [Es[ss], Es[ss + 1], Es[ss + 2]],
          Os = function(ss, Cs, ts, ks, os, Es) {
            let Ps = -1,
              Os = -1,
              zs = 1 / 0;
            for (let hs = 0; hs < ss.length; hs += Cs) {
              const Cs = (Es(hs) ? 2 : 0) + (ks(hs) ? 1 : 0);
              if (Cs < Os || os(hs)) continue;
              const ps = (ss[hs] + .5 - ts[0]) ** 2 + (ss[hs + 1] + .5 - ts[1]) ** 2 + (ss[hs + 2] + .5 - ts[2]) ** 2;
              (Cs > Os || ps < zs) && (Ps = hs, Os = Cs, zs = ps)
            }
            return Ps
          }(Es, 4, ss, (ss => 1 === Es[ss + 3]), (ss => {
            const ks = Ps(ss);
            return Qt(ks, ts) || this.foreseen.has(ks.join()) || Cs(ks)
          }), (ss => function(ss, Cs, ts) {
            return (Cs[0] + .5 - ss[0]) ** 2 + (Cs[1] + .5 - ss[1]) ** 2 + (Cs[2] + .5 - ss[2]) ** 2 <= ts ** 2
          }(ks, Ps(ss), os)));
        return -1 === Os ? null : Ps(Os)
      }
    }

    function Yt(ss) {
      let [Cs, ts, ks] = ss;
      const os = iC.f.gM / 2;
      return [Math.floor(Cs), Math.floor(ts), Math.floor(ks), Math.floor(Cs - os), Math.floor(Cs + os), Math.floor(ts + iC.f.yM), Math.floor(ks - os), Math.floor(ks + os)]
    }
    class dt {
      constructor(ss, Cs, ts) {
        this.api = ss, this.localPlayerId = Cs, this.pickNext = ts, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ss) {
        const [Cs, , ts] = ss.cameraDirection, ks = Math.hypot(Cs, ts);
        ks > .001 && (this.heading = [Cs / ks, ts / ks])
      }
      tapped(ss, Cs, ts) {
        const ks = Jt(this.api, this.localPlayerId),
          {
            origin: os,
            direction: Es
          } = this.api.getActionRay(),
          Ps = [...os],
          Os = [
            [Ps, [Ps[0] + Es[0] * ks, Ps[1] + Es[1] * ks, Ps[2] + Es[2] * ks]]
          ];
        null !== ss && Os.push([Ps, (0, yt.e)(ss)]), this.tap = {
          lines: Os,
          next: Cs,
          ms: ts
        }
      }
      filled(ss, Cs) {
        this.tap = null, this.turnFrom(ss, Cs), this.retry(Cs)
      }
      arrived(ss, Cs) {
        const {
          tap: ts
        } = this;
        if (null === ts || Cs - ts.ms > 1500) return null;
        const ks = (0, yt.e)(ss);
        return (0, yt.f)(ts.next, ss) || ts.lines.some((ss => {
          let [Cs, ts] = ss;
          return function(ss, Cs, ts) {
            const ks = [ts[0] - Cs[0], ts[1] - Cs[1], ts[2] - Cs[2]],
              os = [ss[0] - Cs[0], ss[1] - Cs[1], ss[2] - Cs[2]],
              Es = ks[0] ** 2 + ks[1] ** 2 + ks[2] ** 2,
              Ps = 0 === Es ? 0 : Math.min(1, Math.max(0, (os[0] * ks[0] + os[1] * ks[1] + os[2] * ks[2]) / Es));
            return Math.hypot(os[0] - ks[0] * Ps, os[1] - ks[1] * Ps, os[2] - ks[2] * Ps)
          }(ks, Cs, ts) <= .9
        })) ? (this.tap = null, this.turnFrom(ss, Cs), ts.ms) : null
      }
      turnFrom(ss, Cs) {
        this.pending = {
          from: ss,
          ms: Cs,
          turnMs: Math.max(50, Math.min(250, Cs - this.lastFillMs))
        }, this.lastFillMs = Cs
      }
      retry(ss) {
        const {
          pending: Cs
        } = this;
        if (null === Cs) return;
        if (ss - Cs.ms > 1500) return void(this.pending = null);
        const ts = this.pickNext((0, yt.e)(Cs.from), (ss => (0, yt.f)(ss, Cs.from)));
        if (null === ts) return;
        this.pending = null;
        const {
          turning: ks
        } = this;
        if (null !== ks && ss < ks.endMs && (0, yt.f)(ks.to, ts)) return;
        const os = this.api.getActionRay().origin,
          Es = [ts[0] + .5 - os[0], ts[1] + .5 - os[1], ts[2] + .5 - os[2]],
          Ps = Math.hypot(Es[0], Es[2]);
        if (Ps < .3) {
          const ss = Math.max(Ps, .001);
          Es[0] = this.heading[0] * ss, Es[2] = this.heading[1] * ss
        }
        this.api.turnCamera(Es, Cs.turnMs), this.turning = {
          to: ts,
          endMs: ss + Cs.turnMs
        }
      }
    }
    class et {
      constructor(ss, Cs, ts, ks) {
        this.api = ss, this.localPlayerId = Cs, this.juice = ts, this.tracker = ks, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new rC(ss), this.meshes = new ZC.n(ss), this.outline = new Zt(ss), this.nextCell = new It(ss, Cs, this.foreseen), this.turn = new dt(ss, Cs, ((ss, Cs) => this.nextCell.pickFrom(ss, Cs)))
      }
      sD(ss) {
        const Cs = "active" === ss[0] ? `${ss[1]}|${ss[3]}|${ss[4]}|${ss[5]}|${ss[6]}` : "";
        if ("active" !== ss[0]) "built" === ss[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , ts, ks, os, Es] = ss;
          Cs !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = ts) : ts === this.layerY ? this.burstUnlisted(ks) : ts > this.layerY && this.finishLayer(ts), this.layerY = ts, this.layerCells.has(ts) || this.layerCells.set(ts, ks.filter(Nt)), this.ghostCells = ks, this.palette = os, this.occupiedCells = Es
        }
        Cs !== this.blueprint && (this.tracker.show("active" === ss[0] && ss[2] ? {
          id: ss[1],
          y: ss[4]
        } : null), this.blueprint = Cs, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ss => this.api.blockNameToBlockId(ss))), this.chunkWatch.watch([...this.ghostCells.filter(Nt), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ss) {
        this.burstUnlisted([]), ss > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ss)
      }
      kD() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ss = performance.now();
        let Cs = !1;
        for (const [ks, os] of this.foreseen) {
          var ts;
          if (ss - os > 1e3) this.foreseen.delete(ks), Cs = !0, (null === (ts = this.lastFilled) || void 0 === ts ? void 0 : ts.join()) === ks && (this.lastFilled = this.lastSeenFilled)
        }(Cs || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ss) {
        const Cs = new Set;
        for (let os = 0; os < ss.length; os += 4) Cs.add(`${ss[os]},${ss[os+1]},${ss[os+2]}`);
        const ts = [],
          {
            ghostCells: ks
          } = this;
        for (let os = 0; os < ks.length; os += 4) {
          const ss = `${ks[os]},${ks[os+1]},${ks[os+2]}`;
          !Cs.has(ss) && this.open.delete(ss) && ts.push(this.filledCell(os))
        }
        this.burst(ts)
      }
      refresh() {
        const {
          ghostCells: ss,
          palette: Cs,
          occupiedCells: ts
        } = this, ks = new ZC.l, os = new Set, Es = [], Ps = [];
        let Os = 0;
        for (let zs = 0; zs < ss.length; zs += 4) {
          const [ts, hs, ps, xs] = [ss[zs], ss[zs + 1], ss[zs + 2], ss[zs + 3]], Ds = this.api.getBlockId(ts, hs, ps), qs = `${ts},${hs},${ps}`, fs = LC(this.blockIds[xs], Ds);
          !fs && gC(Ds) ? ks.add(ts, hs, ps, yC(Cs[xs]), ZC.j, (0, WC.f)(Cs[xs])) : fs ? this.open.has(qs) && Es.push(this.filledCell(zs)) : ks.add(ts, hs, ps, ZC.f, ZC.d), fs || Os++, !fs && this.api.isBlockInLoadedChunk(ts, hs, ps) && (os.add(qs), Ps.push(ts, hs, ps, gC(Ds) ? 0 : 1))
        }
        this.open = os, this.nextCell.setCells(Ps), this.tracker.update(this.layerY, this.topLayerY, Os);
        for (let zs = 0; zs < ts.length; zs += 3) {
          const [ss, Cs, os] = [ts[zs], ts[zs + 1], ts[zs + 2]];
          gC(this.api.getBlockId(ss, Cs, os)) || ks.add(ss, Cs, os, ZC.f, ZC.d)
        }
        this.meshes.show(ks.toArray()), this.burst(Es), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ss) {
        const Cs = performance.now(),
          ts = [];
        for (const [os, Es, Ps] of ss) {
          const ss = [os, Es, Ps];
          this.lastSeenFilled = ss, this.foreseen.delete(ss.join()) || ts.push(ss)
        }
        const ks = this.isHolding(Cs);
        for (const os of ts) {
          if (this.lastFilled = os, ks && this.pressFilled) {
            this.turn.filled(os, Cs);
            continue
          }
          const ss = this.turn.arrived(os, Cs);
          if (null !== ss) {
            this.pressFilled = ks;
            for (const [Cs, ts] of this.foreseen) ts <= ss && this.foreseen.delete(Cs)
          }
        }
        this.juice.filled(ss)
      }
      showNext() {
        var ss;
        this.outline.show(null !== (ss = this.aimed) && void 0 !== ss ? ss : this.nextCell.Uq(this.lastFilled))
      }
      afterRender(ss) {
        var Cs;
        this.turn.look(ss);
        const ts = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === ts ? null : ts.position), this.outline.show(null !== (Cs = this.aimed) && void 0 !== Cs ? Cs : this.nextCell.get())
      }
      isHolding(ss) {
        return null !== this.altMs && ss - this.altMs <= 500
      }
      attemptAltAction(ss) {
        const Cs = performance.now();
        if (this.isHolding(Cs) || (this.pressFilled = !1), this.altMs = Cs, this.pressFilled) return "preventPlacement";
        const ts = this.findAimed(ss);
        if (null !== ts) return this.foreseen.set(ts.join(), Cs), this.lastFilled = ts, this.aimed = null, this.showNext(), this.turn.filled(ts, Cs), this.pressFilled = !0, "preventPlacement";
        {
          const ts = this.nextCell.get();
          null !== ts && this.turn.tapped(ss, ts, Cs)
        }
      }
      holdPressOnEntity() {
        const ss = performance.now();
        this.pressFilled && this.isHolding(ss) && (this.altMs = ss)
      }
      findAimed(ss) {
        return function(ss, Cs, ts, ks, os, Es, Ps) {
          const Os = ss.LEs(Cs),
            zs = null === Os || null === ss.blockNameToBlockId(Os.name, !0) ? null : Os.name,
            hs = ss.getPositionView(Cs),
            {
              origin: ps,
              direction: xs
            } = ss.getActionRay(),
            Ds = gt(ks, {
              from: ps,
              dir: xs,
              reach: Jt(ss, Cs),
              solid: ts
            }, (Cs => {
              const ts = [ks[Cs], ks[Cs + 1], ks[Cs + 2]];
              return !LC(os[ks[Cs + 3]], ss.getBlockId(...ts)) && !Ps.has(ts.join()) && ss.isBlockInLoadedChunk(...ts) && !Qt(ts, hs)
            }), (ss => null === zs || zs === UC(os[ks[ss + 3]])), (ss => null !== Es && ks[ss] === Es[0] && ks[ss + 1] === Es[1] && ks[ss + 2] === Es[2]));
          return -1 === Ds ? null : [ks[Ds], ks[Ds + 1], ks[Ds + 2]]
        }(this.api, this.localPlayerId, ss, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ss) {
        const {
          ghostCells: Cs
        } = this, [ts, ks, os] = yC(this.palette[Cs[ss + 3]]);
        return [Cs[ss], Cs[ss + 1], Cs[ss + 2], ts, ks, os]
      }
    }

    function Nt(ss, Cs) {
      return Cs % 4 !== 3
    }
    class mt {
      constructor(ss) {
        this.api = ss, this.sent = !1
      }
      kD() {
        this.sent || Os.c.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var jt = ts(3402),
      sk = ts(42327);

    function Ck(ss, Cs, ts) {
      const ks = [255 * ss, 255 * Cs, 255 * ts],
        [os, Es, Ps] = ks.map((ss => ss + .4 * (255 - ss)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / sk.e,
        maxLifeTime: .55 / sk.e,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * sk.e * sk.e, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...ks, 1],
          maxColor: [os, Es, Ps, 1]
        }, {
          timeFraction: 1,
          minColor: [...ks, 0],
          maxColor: [os, Es, Ps, 0]
        }],
        blendMode: jt.g.Standard
      }
    }
    const tk = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / sk.e,
      maxLifeTime: .9 / sk.e,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * sk.e * sk.e, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: jt.g.OneOne
    };
    class kk {
      constructor(ss, Cs) {
        this.api = ss, this.localPlayerId = Cs, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ss) {
        if (this.api.particlesEnabled())
          for (const [Cs, ts, ks, os, Es, Ps] of ss.slice(0, 3)) {
            const ss = `${os},${Es},${Ps}`;
            let Os = this.chips.get(ss);
            void 0 === Os && (Os = this.api.createParticles(Ck(os, Es, Ps), {
              pos: [Cs + .5, ts + .5, ks + .5]
            }), this.chips.set(ss, Os));
            for (let Cs = 0; Cs < 8; Cs++) this.setPoint(Cs, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            Os.emitPoints([Cs + .5, ts + .5, ks + .5], this.points, 8)
          }
      }
      layerDone(ss) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Cs = ss.length / 3;
        if (0 === Cs || !this.api.particlesEnabled()) return;
        const ts = Math.min(Cs, 48),
          [ks, os, Es] = [ss[0] + .5, ss[1] + 1, ss[2] + .5];
        let Ps = 0;
        for (let Os = 0; Os < ts; Os++) {
          const zs = 3 * Math.floor(Os * Cs / ts);
          for (let Cs = 0; Cs < 2; Cs++) this.setPoint(Ps++, ss[zs] + Math.random() - ks, ss[zs + 1] + 1 - os, ss[zs + 2] + Math.random() - Es, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(tk, {
          pos: [ks, os, Es]
        }), this.sparkles.emitPoints([ks, os, Es], this.points, Ps)
      }
      dispose() {
        var ss;
        for (const Cs of this.chips.values()) Cs.stop();
        this.chips.clear(), null === (ss = this.sparkles) || void 0 === ss || ss.stop(), this.sparkles = null
      }
      setPoint(ss, Cs, ts, ks, os) {
        const Es = 4 * ss;
        this.points[Es] = Cs, this.points[Es + 1] = ts, this.points[Es + 2] = ks, this.points[Es + 3] = os
      }
    }
    const Ek = "SpecialAction1",
      Pk = "KeyY",
      Ok = "KeyX";

    function zk(ss) {
      let {
        placement: Cs
      } = ss;
      const ts = (0, zs.g)(dC, Cs.getView()),
        {
          t: ks
        } = (0, ps.F)(),
        {
          isTouchScreen: os
        } = (0, Os.j)(["isTouchScreen"]),
        Ps = (0, Es.useContext)(us),
        xs = null !== ts,
        fs = xs && !ts.blocked && !ts.waiting;
      if ((0, Xs.c)((ss => xs && !ss.repeat && !(0, As.isTypingInInput)() && !(0, qs.p)() && !os), (ss => {
          const ts = function(ss, Cs, ts) {
            if (ss === Ok) return Cs.stop;
            if (ss === Pk) return ts ? Cs.build : pk;
            return hs.p[Ek].includes(ss) ? Cs.rotate : null
          }(ss.code, Cs, fs);
          null !== ts && (ss.stopPropagation(), ts())
        })), !xs) return null;
      let Ts = os ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return ts.blocked ? Ts = "plotsGame:placementOffPlot" : ts.toClear > 0 ? Ts = "plotsGame:placementClear" : "placeSpot" !== Ps.hint && "placeBuild" !== Ps.hint || (Ts = null), (0, Rs.jsx)(Hs.d, {
        placement: "bottom",
        children: (0, Rs.jsxs)("div", {
          ref: Ps.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, Rs.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: ks(Gs(ts.id).displayName.translationKey)
          }), null !== Ts && (0, Rs.jsx)("div", {
            className: Ds()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: ts.refusals > 0
            }),
            children: ks(Ts)
          }, ts.refusals), (0, Rs.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, Rs.jsxs)(Dt.c, {
              onClick: Cs.rotate,
              children: [(0, Rs.jsx)(hk, {
                noaAction: Ek
              }), ks("plotsGame:placementRotate")]
            }), (0, Rs.jsxs)(Dt.H, {
              onClick: Cs.stop,
              children: [(0, Rs.jsx)(hk, {
                keyCode: Ok
              }), ks("general:cancel")]
            }), (0, Rs.jsx)("span", {
              ref: Ps.buildRef,
              className: Ds()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Ps.hint && fs && os
              }),
              children: (0, Rs.jsxs)(Dt.h, {
                disabled: !fs,
                onClick: Cs.build,
                children: [(0, Rs.jsx)(hk, {
                  keyCode: Pk
                }), ks("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function hk(ss) {
      return (0, Rs.jsx)(ws.e, {
        className: "PlotsPlacementKey",
        ...ss
      })
    }

    function pk() {}
    var xk = ts(3733),
      Dk = ts(36715),
      qk = ts(2418),
      fk = ts(1469);
    const Hk = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Tk(ss) {
      let {
        hud: Cs
      } = ss;
      const ts = (0, zs.g)(kC, Cs.getPlot()),
        [ks, os] = (0, Es.useState)(null),
        Ps = (0, Dk.j)(ks);
      if ("none" === ts[0]) return null;
      const [, Os, hs, ps, xs, qs] = ts;
      return (0, Rs.jsx)("div", {
        className: Ds()("PlotsPlotBannerContainer", {
          Below: Ps
        }),
        children: (0, Rs.jsx)(Mk, {
          plotX: Os,
          plotZ: hs,
          ownerName: ps,
          ownerId: xs,
          relation: qs,
          plaqueRef: os
        }, `${Os},${hs}`)
      })
    }

    function Mk(ss) {
      var Cs, ts;
      let {
        plotX: ks,
        plotZ: os,
        ownerName: Es,
        ownerId: Ps,
        relation: Os,
        plaqueRef: zs
      } = ss;
      const {
        t: hs
      } = (0, ps.F)(), xs = (0, qk.g)("hiddenPlayerNames"), qs = (0, qk.g)("players"), fs = null === Ps ? null : null !== (Cs = null === (ts = qs.byId[Ps]) || void 0 === ts ? void 0 : ts.cosmetics) && void 0 !== Cs ? Cs : null, Hs = hs("plotsGame:plotBannerCoords", {
        x: ks,
        z: os
      }), Ms = "own" === Os || null !== Es;
      return (0, Rs.jsxs)("div", {
        ref: zs,
        className: Ds()("PlotsPlotBanner", {
          Own: "own" === Os,
          Shared: "shared" === Os
        }),
        role: "status",
        children: [(0, Rs.jsxs)("span", {
          className: Ds()("PlotsPlotBannerSeal", {
            Face: null !== fs
          }),
          children: [null !== fs && (0, Rs.jsx)(xk.b, {
            cosmetics: fs
          }), null === fs && (0, Rs.jsx)(Ts.c, {
            name: Hk[Os]
          })]
        }), (0, Rs.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, Rs.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === Os && hs("plotsGame:plotBannerYours"), "own" !== Os && null !== Es && hs("plotsGame:plotBannerOwner", {
              name: (0, fk.e)(Es, xs)
            }), !Ms && Hs]
          }), Ms && (0, Rs.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [Hs, "shared" === Os && (0, Rs.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: hs("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const wk = function(ss, Cs, ts, ks) {
      let {
        localPlayerId: os
      } = ks;
      const Os = new PC;
      let zs = null,
        hs = null,
        ps = null,
        xs = null,
        Ds = null,
        qs = null;
      const fs = [];
      return {
        onCreate: ss => {
          zs = new kk(ss, os);
          const Cs = new tC;
          hs = new et(ss, os, zs, Cs), ps = new NC(ss, os), xs = new Ks(ss, ps), Ds = new xt(ss, os, hs.nextCell), qs = new mt(ss), fs.push((0, Ps.S)((0, Es.createElement)(zt, {
            hud: Os,
            guide: Ds,
            tracker: Cs,
            placement: ps
          }, (0, Es.createElement)(Tk, {
            hud: Os
          }), (0, Es.createElement)(gs, {
            journal: xs
          }), (0, Es.createElement)(kt, {
            placement: ps
          }), (0, Es.createElement)(zk, {
            placement: ps
          })), {
            content: (0, Es.createElement)(Lt, {
              journal: xs,
              hud: Os,
              guide: Ds
            })
          }))
        },
        kD: () => {
          qs.kD(), hs.kD(), ps.kD(), xs.kD()
        },
        onPlayerAttemptAltAction: (ss, Cs, ts, ks, os, Es) => {
          if (null !== Es) return void hs.holdPressOnEntity();
          const Ps = void 0 === Cs ? null : [Cs, ts, ks];
          return hs.attemptAltAction(Ps)
        },
        onPlayerClickUp: () => {
          hs.endPress()
        },
        onAfterRender: (ss, Cs) => {
          ps.afterRender(Cs), hs.afterRender(Cs), Ds.afterRender(Cs)
        },
        onClose: () => {
          for (const ss of fs) ss();
          zs.dispose(), hs.dispose(), ps.dispose(), zs = null, hs = null, ps = null, xs = null, Ds = null, qs = null
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          if ("plotsPlot" === ss) Os.receivePlot(Cs);
          else if ("plotsBlueprint" === ss) {
            const ss = Cs;
            hs.sD(ss), ps.sD(ss)
          } else "plotsJournal" === ss ? xs.sD(Cs) : "plotsJournalOpen" === ss ? xs.openFromServer(Cs) : "plotsPreviewEnd" === ss ? ps.endFromServer() : "plotsGuide" === ss ? Os.receiveGuide(Cs) : "plotsGuideDone" === ss && Os.receiveGuideDone()
        }
      }
    }
  },
  41635: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Os
    });
    var ks = ts(41629);
    const os = 5,
      Es = [0, 0, 0],
      Ps = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function Os(ss, Cs, ts, Os, zs, hs) {
      let [ps, xs, Ds] = Os;
      const qs = (ps + .5 - ts[0]) ** 2 + (xs - ts[1]) ** 2 + (Ds + .5 - ts[2]) ** 2;
      let fs = null;
      qs <= hs ** 2 && (Es[0] = ps + .5, Es[1] = xs + zs, Es[2] = Ds + .5, fs = Cs.projectWorldPosToViewport(Es));
      const Hs = null !== fs && fs.x > -os && fs.x < 100 + os && fs.y > -os && fs.y < 100 + os;
      return (0, ks.f)(ss, !Hs), Hs ? (Ps.x = fs.x, Ps.y = fs.y, Ps.distSq = qs, Ps) : null
    }
  },
  42327: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks,
      h: () => Es
    });
    const ks = 1 / .6,
      os = {
        kind: "smokePuff"
      };
    class Es {
      constructor(ss, Cs, ts) {
        this.style = ss, this.capacity = Cs, this.half = ts, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Cs, ts) {
        let Es = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return ts !== this.lastFrame && (this.lastFrame = ts, this.particles || (this.particles = ss.createParticles(function(ss, Cs) {
          const [
            [ts, Es, Ps],
            [Os, zs, hs]
          ] = ss.colours;
          return {
            texture: ss.soft ? os : "square_particle",
            capacity: Cs,
            minLifeTime: ss.life[0] / ks,
            maxLifeTime: ss.life[1] / ks,
            minEmitPower: ss.power[0] * ks,
            maxEmitPower: ss.power[1] * ks,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * ks * ks, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [ts, Es, Ps, ss.alpha],
              maxColor: [Os, zs, hs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [ts, Es, Ps, 0],
              maxColor: [Os, zs, hs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.capacity), {
          pos: Cs,
          half: this.half
        })), this.particles.moveTo(Cs, this.half), this.particles.emit(Es), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  42832: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      h: () => Os,
      j: () => zs
    });
    const ks = new Map,
      os = [];

    function Es() {
      for (const ss of os) ss()
    }

    function Ps(ss) {
      var Cs;
      return ks.set(ss, (null !== (Cs = ks.get(ss)) && void 0 !== Cs ? Cs : 0) + 1), Es(), () => {
        const Cs = ks.get(ss) - 1;
        0 === Cs ? ks.delete(ss) : ks.set(ss, Cs), Es()
      }
    }

    function Os() {
      return [...ks.keys()]
    }

    function zs(ss) {
      os.push(ss)
    }
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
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

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  39979: (ss, Cs, ts) => {
    ts.d(Cs, {
      A: () => ls,
      C: () => Rs,
      F: () => Ls,
      J: () => gs,
      M: () => Ks,
      Q: () => Us,
      e: () => zs,
      h: () => as,
      j: () => Os,
      n: () => cs,
      q: () => Vs,
      s: () => us,
      u: () => bs,
      y: () => Bs
    });
    var ks = ts(21);
    const os = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Es = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ps = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Os = Es.filter((ss => "docsButton" !== ss)),
      zs = Ps.filter((ss => "aiHelperButton" !== ss)),
      hs = "codeEditorTutorials",
      ps = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xs = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ds = null,
      qs = null;
    const fs = new Set,
      Hs = new Set;
    let Ts = null;
    const Ms = new Set,
      ws = new Set;

    function Xs() {
      ws.forEach((ss => {
        ss()
      }))
    }

    function As() {
      if (!Ds) {
        const ss = ks.i.getItem(hs);
        Ds = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ss && null !== ss ? ss : {}
        }
      }
      return Ds
    }

    function Ss(ss) {
      const Cs = As();
      Cs[ss] || (Ds = {
        ...Cs,
        [ss]: !0
      }, ks.i.setItem(hs, Ds))
    }

    function us(ss) {
      return "docsOverview" === ss ? Es : "aiHelperOverview" === ss ? Ps : qs ? os[qs] : []
    }

    function ns(ss) {
      return ("worldCodeButton" !== ss || !As().worldCodeIntroShown) && !Ms.has(ss)
    }

    function vs(ss) {
      var Cs;
      return (null === (Cs = Ts) || void 0 === Cs ? void 0 : Cs.name) === ss ? Ts.stepsDone : fs
    }

    function ls(ss, Cs) {
      if (! function(ss) {
          return Ts ? Ts.name === ss : "welcome" === ss
        }(ss) || !ns(Cs) || vs(ss).has(Cs)) return !1;
      if (Ts) return !0;
      const ts = ps[Cs];
      return ts ? !As()[ts] || Hs.has(Cs) : !As()[xs[ss]]
    }

    function Vs(ss) {
      var Cs;
      return null !== (Cs = us(ss).find((Cs => ls(ss, Cs)))) && void 0 !== Cs ? Cs : null
    }

    function Gs(ss) {
      var Cs;
      Ss(xs[ss]), (null === (Cs = Ts) || void 0 === Cs ? void 0 : Cs.name) === ss && (Ts = null)
    }

    function as(ss) {
      const Cs = (Ts ? [Ts.name] : ["welcome", "docsOverview"]).find((Cs => Vs(Cs) === ss));
      if (!Cs) return;
      vs(Cs).add(ss);
      const ts = ps[ss];
      ts && (Ss(ts), Ts || Hs.add(ss)), null === Vs(Cs) && Gs(Cs), Xs()
    }

    function Fs(ss, Cs) {
      const ts = us(ss),
        ks = vs(ss);
      for (let os = ts.indexOf(Cs) - 1; os >= 0; os--)
        if (ks.has(ts[os]) && ns(ts[os])) return ts[os];
      return null
    }

    function Bs(ss, Cs) {
      return null !== Fs(ss, Cs)
    }

    function bs(ss, Cs) {
      const ts = Fs(ss, Cs);
      ts && (vs(ss).delete(ts), Xs())
    }

    function cs(ss) {
      Gs(ss), "welcome" === ss && us("welcome").forEach((ss => {
        const Cs = ps[ss];
        Cs && Ss(Cs)
      })), Xs()
    }

    function Ks(ss) {
      Ts = {
        name: ss,
        stepsDone: new Set
      }, Xs()
    }

    function Rs() {
      (Ts || 0 !== fs.size || 0 !== Hs.size) && (Ts = null, fs.clear(), Hs.clear(), Xs())
    }

    function Ls(ss, Cs) {
      const ts = Cs ? ss : qs === ss ? null : qs;
      ts !== qs && (qs = ts, Xs())
    }

    function gs(ss, Cs) {
      Ms.has(ss) === Cs && (Cs ? Ms.delete(ss) : Ms.add(ss), Xs())
    }

    function Us(ss) {
      return ws.add(ss), () => {
        ws.delete(ss)
      }
    }
  },
  41629: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Ps,
      f: () => Es
    });
    const ks = new WeakMap;

    function os(ss) {
      let Cs = ks.get(ss);
      return Cs || (Cs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, ks.set(ss, Cs)), Cs
    }

    function Es(ss, Cs) {
      const ts = os(ss);
      ts.hidden !== Cs && (ts.hidden = Cs, ss.hidden = Cs)
    }

    function Ps(ss, Cs, ts) {
      const ks = os(ss);
      ks.x === Cs && ks.y === ts || (ks.x = Cs, ks.y = ts, ss.style.translate = `${Cs}vw ${ts}vh`)
    }
  },
  41533: (ss, Cs, ts) => {
    ts.d(Cs, {
      B: () => As,
      F: () => Ds,
      I: () => Hs,
      K: () => Ms,
      O: () => os,
      c: () => ps,
      g: () => zs,
      h: () => Xs,
      i: () => hs,
      l: () => Os,
      m: () => Ps,
      o: () => Es,
      r: () => qs,
      s: () => us,
      v: () => ns,
      x: () => Ss
    });
    var ks = ts(11640);

    function os(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Es = 2e3,
      Ps = .005,
      Os = .001,
      zs = 2,
      hs = "Fluid Tank",
      ps = "Coolant Mixer",
      xs = 144;

    function Ds(ss) {
      const Cs = ss.split("|")[0];
      return (0, ks.i)(Cs) ? Cs === ks.e ? "cryo" : "water" : null
    }
    const qs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      fs = 63;

    function Hs(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const ts = Cs ? function(ss, Cs, ts) {
        const ks = qs.findIndex((ks => {
          let [os, Es, Ps] = ks;
          return os === ss && Es === Cs && Ps === ts
        }));
        return ks < 0 ? 0 : 1 << ks
      }(Cs[0], Cs[1], Cs[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: ts
      } : "user" === ss ? {
        kind: ss,
        faces: fs & ~ts
      } : {
        kind: ss,
        faces: fs
      }
    }

    function Ts(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function Ms(ss, Cs, ts) {
      return 0 !== (ss.faces & 1 << ts) && 0 !== (Cs.faces & 1 << (1 ^ ts)) && (Ts(ss.kind) || Ts(Cs.kind))
    }
    const ws = (ss, Cs, ts, ks) => ({
        input: ss,
        inputAmount: ks,
        output: Cs,
        outputAmount: ts
      }),
      Xs = {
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
          recipes: [ws("Uranium Grit", "Uranium Pellet", 1, 12), ws("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [ws("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: xs,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function As(ss, Cs) {
      return 1e3 * (null !== Cs && void 0 !== Cs ? Cs : 0) / ss.opMs
    }

    function Ss(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const ts = As(Xs["Coolant Mixer"], xs) * Cs;
      return ss <= 0 ? 0 : Math.ceil(ss / ts - 1e-9)
    }
    const us = "baf2Water",
      ns = "baf2WaterRequest"
  },
  42819: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => Ps,
      f: () => xs
    });
    var ks = ts(11557),
      os = ts(11580),
      Es = ts(11597);
    const Ps = [0, 0, 0, 1, 1, 1],
      Os = (0, os.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      zs = (0, os.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      hs = (0, os.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      ps = [0, 1, 2, 3].map((ss => (0, os.d)((0, os.o)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function xs(ss) {
      const {
        gT: Cs,
        model: ts,
        blockModel: os,
        meta: xs
      } = ks.g[ss];
      return void 0 !== Cs ? Cs : "CentreCross" === ts ? Os : null !== os && void 0 !== os && os.startsWith("torch") ? xs.halfblockPlacement === Es.d.side ? ps[xs.rot - 1] : xs.halfblockPlacement === Es.d.top ? hs : zs : Ps
    }
  },
  41521: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => Ks,
      d: () => Rs
    });
    var ks = ts(11557),
      os = ts(11583);
    const Es = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Ps = ts(11605),
      Os = ts(41314),
      zs = ts(11597);
    const hs = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function ps(ss) {
      let [Cs, ts] = ss;
      return [-ts, Cs]
    }

    function xs(ss, Cs) {
      return ss[0] === Cs[0] && ss[1] === Cs[1]
    }

    function Ds(ss, Cs) {
      return ss[0] * Cs[0] + ss[1] * Cs[1] === 0
    }
    const qs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var fs = ts(11631);

    function Hs(ss, Cs, ts, ks, os) {
      return Cs < fs.q || Cs >= fs.q + fs.s || Math.floor(ss / fs.v) === Math.floor(ks / fs.v) && Math.floor(ts / fs.v) === Math.floor(os / fs.v)
    }
    const Ts = "Splitter",
      Ms = "Sorting Gate",
      ws = new Set(fs.L),
      Xs = new Set([...fs.L, "Belt Loader", "Fast Loader", Ms]),
      As = new Set(fs.t),
      Ss = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function us(ss) {
      var Cs, ts;
      return null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.meta.rootName) && void 0 !== Cs ? Cs : ""
    }

    function ns(ss) {
      return us(ss) === fs.j && (0, fs.T)(ks.g[ss].name)
    }
    var vs = ts(11591),
      ls = ts(11618);
    const Vs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Gs(ss) {
      var Cs, ts;
      const os = null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.meta;
      return (null === os || void 0 === os ? void 0 : os.rootName) !== ls.n ? null : {
        rot: null !== (ts = os.rot) && void 0 !== ts ? ts : 1,
        half: (0, ls.e)(os.rootName, os.metaStr)
      }
    }

    function as(ss, Cs, ts, ks) {
      return Gs(ss(Cs, ts, ks))
    }

    function Fs(ss, Cs) {
      return null !== Cs ? (0, ls.c)(ls.n, ss, Cs) : 1 === ss ? ls.n : `${ls.n}|meta|rot${ss}`
    }

    function Bs(ss, Cs, ts, ks, os) {
      let {
        rot: Es,
        half: Ps
      } = os;
      const [Os, zs] = (0, ls.m)(Es, Ps), hs = as(ss, Cs + Os, ts, ks + zs);
      return null !== hs && hs.rot === Es && hs.half === ls.o[Ps]
    }
    var bs = ts(41526);
    const cs = [new class {
      constructor() {
        this.reshapeOffsets = qs
      }
      handles(ss) {
        var Cs;
        return "Stairs" === (null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.model)
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, Cs, ts, os, Es) {
        const Ps = this.stairsOf(Es),
          Os = this.cornerAt(ss, Cs, ts, os, Ps),
          hs = Ps.half === zs.d.top ? "top" : "bot";
        return (0, ks.k)(`${ks.g[Es].meta.rootName}|meta|rot${Ps.rot}|${hs}${null===Os?"":`|${Os}`}`)
      }
      stairsOf(ss) {
        const {
          rot: Cs,
          halfblockPlacement: ts
        } = ks.g[ss].meta;
        return {
          rot: Cs,
          half: ts
        }
      }
      stairsAt(ss, Cs, ts, ks) {
        const os = ss(Cs, ts, ks);
        return this.handles(os) ? this.stairsOf(os) : null
      }
      cornerAt(ss, Cs, ts, ks, os) {
        let {
          rot: Es,
          half: Ps
        } = os;
        const Os = hs[Es],
          zs = os => {
            let [Os, zs] = os;
            const hs = this.stairsAt(ss, Cs + Os, ts, ks + zs);
            return null !== hs && hs.rot === Es && hs.half === Ps
          },
          qs = this.stairsAt(ss, Cs + Os[0], ts, ks + Os[1]);
        if (null !== qs && qs.half === Ps) {
          const ss = hs[qs.rot];
          if (Ds(Os, ss) && !zs([-ss[0], -ss[1]])) return xs(ss, ps(Os)) ? "outerLeft" : "outerRight"
        }
        const fs = this.stairsAt(ss, Cs - Os[0], ts, ks - Os[1]);
        if (null !== fs && fs.half === Ps) {
          const ss = hs[fs.rot];
          if (Ds(Os, ss) && !zs(ss)) return xs(ss, ps(Os)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Es, this.rootIds = new Set(os.g.map((ss => (0, ks.k)(ss))))
      }
      handles(ss) {
        var Cs;
        const ts = null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.meta;
        return void 0 !== ts && this.rootIds.has(ts.rootId)
      }
      affects(ss) {
        return this.handles(ss)
      }
      placedBy(ss) {
        return ks.g[ss].meta.rootName === os.l ? null : os.l
      }
      shape(ss, Cs, ts, Es, Ps) {
        const {
          rootId: Os,
          rootName: zs,
          rot: hs
        } = ks.g[Ps].meta;
        let ps = 0;
        return os.s[hs].forEach(((os, Ps) => {
          var zs;
          let [xs, Ds, qs] = os;
          const fs = null === (zs = ks.g[ss(Cs + xs, ts + Ds, Es + qs)]) || void 0 === zs ? void 0 : zs.meta;
          (null === fs || void 0 === fs ? void 0 : fs.rootId) === Os && fs.rot === hs && (ps |= 1 << Ps)
        })), (0, ks.k)((0, os.d)(zs, hs, ps))
      }
    }, ...Ps.d.map((ss => new Os.d(ss))), new class {
      constructor() {
        this.reshapeOffsets = Ss
      }
      handles(ss) {
        const Cs = us(ss);
        return ws.has(Cs) || Cs === fs.j
      }
      affects(ss) {
        const Cs = us(ss);
        return Xs.has(Cs) || As.has(Cs) || Cs === Ts || Cs === fs.j || void 0 !== fs.b[Cs]
      }
      shape(ss, Cs, ts, os, Es, Ps) {
        const {
          rootName: Os,
          rot: zs
        } = ks.g[Es].meta;
        return Os === fs.j ? Ps ? Es : function(ss, Cs, ts, os, Es) {
          const [Ps, Os] = fs.f[Es - 1];
          for (let zs = 1; zs <= fs.I; zs++) {
            const [hs, ps] = [Cs - Ps * zs, os - Os * zs], xs = ss(hs, ts, ps);
            if (us(xs) === fs.j && ks.g[xs].meta.rot === Es && Hs(Cs, ts, os, hs, ps)) return (0, ks.k)((0, fs.Z)(Es, !ns(xs)))
          }
          return (0, ks.k)((0, fs.Z)(Es, !1))
        }(ss, Cs, ts, os, zs) : (0, ks.k)((0, fs.N)(Os, zs, function(ss, Cs, ts, os, Es) {
          const [Ps, Os] = fs.f[Es - 1], zs = (Es, Ps) => function(ss, Cs, ts) {
            var os;
            const Es = null === (os = ks.g[ss]) || void 0 === os ? void 0 : os.meta;
            if (!Es) return !1;
            const Ps = Es.rootName,
              Os = Xs.has(Ps) || ns(ss);
            if (!Os && !As.has(Ps) && Ps !== Ts) return !1;
            const [zs, hs] = fs.f[Es.rot - 1];
            if (Os && zs === -Cs && hs === -ts) return !0;
            if (As.has(Ps)) return zs === Cs && hs === ts;
            const ps = ks.g[ss].name;
            return (Ps === Ts ? (0, fs.W)(ps, zs, hs) : Ps === Ms ? [(0, fs.Q)(ps, zs, hs)] : []).some((ss => {
              let [ks, os] = ss;
              return ks === -Cs && os === -ts
            }))
          }(ss(Cs + Es, ts, os + Ps), Es, Ps), hs = ss(Cs - Ps, ts, os - Os), ps = us(hs) === Ts && ks.g[hs].meta.rot === Es, xs = 1 === fs.b[us(ss(Cs, ts - 1, os))] || -1 === fs.b[us(ss(Cs, ts + 1, os))];
          if (xs || ps || zs(-Ps, -Os)) return null;
          const Ds = zs(-Os, Ps),
            qs = zs(Os, -Ps);
          if (Ds === qs) return null;
          return Ds ? "turnLeft" : "turnRight"
        }(ss, Cs, ts, os, zs)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Vs, this.rootId = (0, ks.k)(ls.n)
      }
      handles(ss) {
        var Cs;
        return (null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.meta.rootId) === this.rootId
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, Cs, ts, os, Es, Ps, Os) {
        const zs = Gs(Es);
        return Ps ? (0, ks.k)(Fs(zs.rot, this.reshapedHalf(ss, Cs, ts, os, zs))) : (0, ks.k)(Fs(zs.rot, Os ? null : this.placedHalf(ss, Cs, ts, os, zs.rot)))
      }
      placedHalf(ss, Cs, ts, ks, os) {
        const [Es, Ps] = vs.b[os];
        for (const [Os, zs] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const hs = Cs + zs * Es,
            ps = ks + zs * Ps,
            xs = as(ss, hs, ts, ps);
          if (null !== xs && xs.rot === os && (null === xs.half || !Bs(ss, hs, ts, ps, xs))) return Os
        }
        return null
      }
      reshapedHalf(ss, Cs, ts, ks, os) {
        if (null !== os.half && Bs(ss, Cs, ts, ks, os)) return os.half;
        for (const Es of ["right", "left"]) {
          const [Ps, Os] = (0, ls.m)(os.rot, Es), zs = as(ss, Cs + Ps, ts, ks + Os);
          if (null !== zs && zs.rot === os.rot && zs.half === ls.o[Es]) return Es
        }
        return null
      }
    }, new bs.c];

    function Ks(ss, Cs, ts, ks, os) {
      let Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
        Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
      for (const Os of cs)
        if (Os.handles(os)) return Os.shape(ss, Cs, ts, ks, os, Es, Ps);
      return os
    }

    function Rs(ss) {
      for (const ks of cs) {
        var Cs, ts;
        if (ks.handles(ss)) return null !== (Cs = null === (ts = ks.placedBy) || void 0 === ts ? void 0 : ts.call(ks, ss)) && void 0 !== Cs ? Cs : null
      }
      return null
    }
  },
  41526: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => ls,
      f: () => As,
      h: () => Xs
    });
    var ks = ts(11557),
      os = ts(11573),
      Es = ts(11640),
      Ps = ts(41533),
      Os = ts(11631);
    const zs = (0, Ps.I)("pipe"),
      hs = (0, Ps.I)("tank"),
      ps = (0, Ps.I)("port"),
      xs = "Reactor Port";

    function Ds(ss, Cs, ts) {
      const ks = new Set([Es.f, Es.e, xs, ...Cs, ...ts, ...ss ? [Ps.i] : []]);
      return {
        makers: new Set(Cs),
        roots: ks
      }
    }
    const qs = {
        water: Ds(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ps.c]),
        cryo: Ds(!1, [Ps.c], [])
      },
      fs = new Set([...qs.water.roots, ...qs.cryo.roots]),
      Hs = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ts = os.f.map((ss => Hs[ss])),
      Ms = Ts.map((ss => {
        let [Cs, ts, ks] = ss;
        return Ps.r.findIndex((ss => {
          let [os, Es, Ps] = ss;
          return os === Cs && Es === ts && Ps === ks
        }))
      }));

    function ws(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const ts = ks.g[ss],
        os = null === ts || void 0 === ts ? void 0 : ts.meta.rootName,
        Ds = qs[Cs];
      if (!os || !Ds.roots.has(os)) return null;
      if ((0, Es.i)(os)) return (0, Ps.F)(ts.name) === Cs ? zs : null;
      if (os === Ps.i) return hs;
      if (os === xs) return ts.name.endsWith("|Water") ? ps : null;
      const [fs, Hs] = Os.f[(ts.meta.rot || 1) - 1];
      return (0, Ps.I)(Ds.makers.has(os) ? "maker" : "user", [-fs, 0, -Hs])
    }

    function Xs(ss, Cs, ts, os) {
      let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: Os
      } = qs[Es];
      return Ts.some(((hs, ps) => {
        var xs, Ds;
        let [qs, fs, Hs] = hs;
        const Ts = ss(Cs + qs, ts + fs, os + Hs),
          Xs = ws(Ts, Es);
        return null !== Xs && Os.has(null !== (xs = null === (Ds = ks.g[Ts]) || void 0 === Ds ? void 0 : Ds.meta.rootName) && void 0 !== xs ? xs : "") && !(0, Ps.K)(zs, Xs, Ms[ps])
      }))
    }

    function As(ss) {
      const Cs = ks.g[ss];
      return Cs ? (0, Ps.F)(Cs.name) : null
    }
    let Ss = null;

    function us(ss) {
      if (!Ss) {
        Ss = new Map;
        for (const ss of ["water", "cryo"])
          for (let Cs = 0; Cs < 64; Cs++)
            for (const ts of [!1, !0]) Ss.set((0, Es.k)(ss, Cs, ts), {
              Jq: ss,
              mask: Cs,
              full: ts
            })
      }
      return Ss.get(ss)
    }
    const ns = new Map(Array.from({
      length: Es.h + 1
    }, ((ss, Cs) => [(0, Es.n)(Cs), Cs])));

    function vs(ss, Cs, ts, os, Es, Ps) {
      return Ts.some(((Os, zs) => {
        var hs, ps, xs;
        let [Ds, qs, fs] = Os;
        if (0 === (Ps >> zs & 1)) return !1;
        const Hs = null !== (hs = null === (ps = ks.g[ss(Cs + Ds, ts + qs, os + fs)]) || void 0 === ps ? void 0 : ps.name) && void 0 !== hs ? hs : "",
          Ts = us(Hs);
        return Ts ? Ts.Jq === Es && Ts.full : (null !== (xs = function(ss) {
          var Cs;
          return null !== (Cs = ns.get(ss)) && void 0 !== Cs ? Cs : null
        }(Hs)) && void 0 !== xs ? xs : 0) > 0
      }))
    }
    class ls {
      constructor() {
        this.reshapeOffsets = Ts
      }
      handles(ss) {
        return null !== As(ss)
      }
      affects(ss) {
        var Cs, ts;
        return fs.has(null !== (Cs = null === (ts = ks.g[ss]) || void 0 === ts ? void 0 : ts.meta.rootName) && void 0 !== Cs ? Cs : "")
      }
      placedBy(ss) {
        var Cs;
        return (null === (Cs = ks.g[ss]) || void 0 === Cs ? void 0 : Cs.meta.rootName) === Es.e ? Es.f : null
      }
      shape(ss, Cs, ts, os, Os, hs) {
        var ps, xs, Ds;
        const qs = null !== (ps = null === (xs = ks.g[Os]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ps ? ps : "",
          fs = hs || qs !== Es.f ? null !== (Ds = (0, Ps.F)(qs)) && void 0 !== Ds ? Ds : "water" : function(ss, Cs, ts, ks) {
            return Ts.some(((os, Es) => {
              let [Os, hs, ps] = os;
              const xs = ws(ss(Cs + Os, ts + hs, ks + ps), "cryo");
              return null !== xs && "port" !== xs.kind && (0, Ps.K)(zs, xs, Ms[Es])
            })) ? "cryo" : "water"
          }(ss, Cs, ts, os),
          Hs = function(ss, Cs, ts, ks) {
            let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Es = 0;
            return Ts.forEach(((Os, hs) => {
              let [ps, xs, Ds] = Os;
              const qs = ws(ss(Cs + ps, ts + xs, ks + Ds), os);
              qs && (0, Ps.K)(zs, qs, Ms[hs]) && (Es |= 1 << hs)
            })), Es
          }(ss, Cs, ts, os, fs),
          Xs = hs ? function(ss) {
            var Cs;
            return !0 === (null === (Cs = us(ss)) || void 0 === Cs ? void 0 : Cs.full)
          }(qs) : vs(ss, Cs, ts, os, fs, Hs);
        return (0, ks.k)((0, Es.k)(fs, Hs, Xs))
      }
    }
  },
  39982: (ss, Cs, ts) => {
    function ks(ss, Cs) {
      return null === ss || null === Cs ? ss === Cs : ss[0] === Cs[0] && ss[1] === Cs[1] && ss[2] === Cs[2]
    }

    function os(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    ts.d(Cs, {
      e: () => os,
      f: () => ks
    })
  },
  41273: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => ks,
      h: () => Es
    });
    const ks = ["Chest", "Loot Chest", "Moonstone Chest"],
      os = [{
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

    function Es(ss) {
      return os.find((Cs => Cs.exactMatch ? ss === Cs.name : ss.includes(Cs.name)))
    }
  },
  40022: (ss, Cs, ts) => {
    function ks(ss) {
      return ss.includes("Leaf Bed")
    }

    function os(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !ks(ss)
    }

    function Es(ss) {
      return ss.includes(" Strongbed")
    }

    function Ps(ss) {
      return ks(ss) || os(ss) || Es(ss)
    }
    ts.d(Cs, {
      e: () => Ps,
      i: () => ks,
      k: () => Es,
      n: () => os
    })
  },
  40020: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => hs
    });
    var ks = ts(40022),
      os = ts(11557);
    const Es = [],
      Ps = [],
      Os = [],
      zs = [];
    for (const ps of Object.keys(os.l))(0, ks.i)(ps) ? Es.push(ps) : (0, ks.n)(ps) && Ps.push(ps), (0, ks.k)(ps) && Os.push(ps), (ps.includes(" Bed Head") || ps.includes(" Strongbed Head")) && zs.push(ps);
    const hs = {
      leafBeds: Es,
      woolBeds: Ps,
      strongBeds: Os,
      beds: [...Es, ...Ps, ...Os],
      bedHeads: zs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  41703: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);