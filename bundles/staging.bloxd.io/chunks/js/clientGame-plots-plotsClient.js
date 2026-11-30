export const id = 26;
export const ids = [26];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  38856: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ks,
      d: () => Gs,
      e: () => Cs,
      h: () => Os
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(73),
      ls = fs(1533),
      Fs = fs(1602),
      vs = fs(1531),
      Us = fs(1345),
      Hs = fs(1260),
      as = fs(38862),
      Bs = fs(1357);

    function Os(ss) {
      const [Qs, fs] = (0, Ds.useState)((() => (0, as.o)(ss)));
      return (0, Ds.useEffect)((() => (fs((0, as.o)(ss)), (0, as.J)((() => {
        fs((0, as.o)(ss))
      })))), [ss]), Qs
    }

    function As(ss, Qs) {
      "function" === typeof ss ? ss(Qs) : ss && (ss.current = Qs)
    }

    function Ms(ss) {
      let {
        tutorial: Qs,
        step: fs,
        enabled: Ts = !0
      } = ss;
      const ws = Os(Qs);
      return Ts && ws === fs
    }

    function ys(ss, Qs) {
      const fs = (0, as.q)(ss),
        Ts = fs.indexOf(Qs);
      return !fs.slice(Ts + 1).some((Qs => (0, as.z)(ss, Qs)))
    }

    function es(ss, Qs, fs, Ts) {
      let {
        tutorial: ws,
        step: Ds,
        waitForClick: Ks = !1,
        onPrevious: ls
      } = ss;
      const Fs = Qs && (0, as.v)(ws, Ds),
        vs = Qs && !ys(ws, Ds),
        Hs = Ks ? Ts : fs;
      let Bs = null;
      Fs ? Bs = () => {
        null === ls || void 0 === ls || ls(), (0, as.u)(ws, Ds)
      } : vs && (Bs = () => {
        (0, as.m)(ws)
      }), (0, Us.q)("popup", null !== Hs && void 0 !== Hs ? Hs : fs, Bs, Qs && null !== Hs, null, Fs ? void 0 : "controller:menusSkipTutorial")
    }

    function ns(ss) {
      let {
        tutorial: Qs,
        step: fs,
        text: Ts,
        waitForClick: ws = !1,
        onPrevious: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Hs.D)(), ls = ys(Qs, fs);
      return (0, Bs.jsxs)(Bs.Fragment, {
        children: [(0, Bs.jsx)("div", {
          className: "TutorialStepText",
          children: Ts
        }), (0, Bs.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, as.v)(Qs, fs) && (0, Bs.jsx)(Fs.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ds || void 0 === Ds || Ds(), (0, as.u)(Qs, fs)
            },
            children: Ks("tutorial:back")
          }), !ws && (0, Bs.jsx)(Fs.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, as.g)(fs)
            },
            padDefaultFocus: !0,
            children: Ks(ls ? "tutorial:done" : "tutorial:next")
          }), !ls && (0, Bs.jsx)(Fs.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, as.m)(Qs)
            },
            children: Ks("tutorial:skip")
          })]
        })]
      })
    }
    const Ns = 6;

    function cs(ss) {
      let {
        rect: Qs,
        margin: fs
      } = ss;
      const Ts = Math.max(0, Qs.top - fs),
        ws = Qs.bottom + fs,
        Ds = Math.max(0, Qs.left - fs),
        Ks = Qs.right + fs;
      return (0, Bs.jsxs)(Bs.Fragment, {
        children: [(0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Ts
          }
        }), (0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ws,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ts,
            left: 0,
            width: Ds,
            height: ws - Ts
          }
        }), (0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ts,
            left: Ks,
            right: 0,
            height: ws - Ts
          }
        })]
      })
    }

    function Gs(ss) {
      let {
        target: Qs,
        placement: fs,
        boxRef: Ts,
        className: Fs,
        spotlight: Us = !0,
        spotlightMargin: Hs = Ns,
        children: as
      } = ss;
      const {
        getArrowProps: Os,
        getTooltipProps: As,
        setTooltipRef: Ms,
        setTriggerRef: ys,
        update: es
      } = (0, ls.b)({
        placement: fs,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Hs]
      });
      (0, Ds.useLayoutEffect)((() => {
        ys(Qs)
      }), [Qs, ys]);
      const ns = function(ss, Qs) {
        const [fs, Ts] = (0, Ds.useState)(null);
        return (0, Ds.useEffect)((() => {
          if (!Qs || !ss) return void Ts(null);
          let fs = 0,
            ws = null;
          const Ds = () => {
            const Qs = ss.getBoundingClientRect();
            ws && Qs.left === ws.left && Qs.top === ws.top && Qs.width === ws.width && Qs.height === ws.height || (ws = Qs, Ts(Qs)), fs = requestAnimationFrame(Ds)
          };
          return Ds(), () => {
            cancelAnimationFrame(fs)
          }
        }), [ss, Qs]), fs
      }(Qs, Us);
      (0, Ds.useEffect)((() => {
        null === es || void 0 === es || es()
      }), [ns, es]), (0, Ds.useEffect)((() => {
        if (Us || !Qs || !es) return;
        const ss = new ResizeObserver((() => {
          es()
        }));
        return ss.observe(Qs), Qs.parentElement && ss.observe(Qs.parentElement), () => {
          ss.disconnect()
        }
      }), [Qs, Us, es]), (0, Ds.useEffect)((() => {
        Us && (null === Qs || void 0 === Qs || Qs.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Qs, Us]);
      const Gs = (0, Ds.useCallback)((ss => {
        Ms(ss), Ts && (Ts.current = ss)
      }), [Ms, Ts]);
      return (0, Ks.createPortal)((0, Bs.jsxs)(Bs.Fragment, {
        children: [ns && (0, Bs.jsx)(cs, {
          rect: ns,
          margin: Hs
        }), (0, Bs.jsxs)("div", {
          ref: Gs,
          ...As({
            className: ws()("tooltip-container SmallTextLight TutorialStep", Fs)
          }),
          children: [as, (0, Bs.jsx)("div", {
            ...Os({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, vs.i)())
    }
    const Cs = (0, Ds.forwardRef)((function(ss, Qs) {
      let {
        placement: fs = "right",
        children: Ts,
        ...ws
      } = ss;
      const Ks = Ms(ws),
        ls = (0, Ds.useRef)(null),
        Fs = (0, Ds.useRef)(null);
      es(ws, Ks, ls, Fs);
      const [vs, Us] = (0, Ds.useState)(null), Hs = Ts.ref, as = (0, Ds.useCallback)((ss => {
        Fs.current = ss, Us(ss), As(Qs, ss), As(Hs, ss)
      }), [Qs, Hs]);
      return (0, Bs.jsxs)(Bs.Fragment, {
        children: [(0, Ds.cloneElement)(Ts, {
          ref: as
        }), Ks && (0, Bs.jsx)(Gs, {
          target: vs,
          placement: fs,
          boxRef: ls,
          children: (0, Bs.jsx)(ns, {
            ...ws
          })
        })]
      })
    }));

    function ks(ss) {
      const Qs = Ms(ss),
        fs = (0, Ds.useRef)(null);
      return es(ss, Qs, fs, null), Qs ? (0, Ks.createPortal)((0, Bs.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Bs.jsx)("div", {
          ref: fs,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Bs.jsx)(ns, {
            ...ss
          })
        })
      }), (0, vs.i)()) : null
    }
  },
  35856: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls,
      e: () => Fs,
      i: () => vs,
      m: () => Us,
      n: () => Os
    });
    var Ts = fs(53),
      ws = fs(4531),
      Ds = fs(3648),
      Ks = fs(28);
    const ls = 8,
      Fs = "InGameHeaderContainer",
      vs = "TopRightElements";

    function Us(ss) {
      const [Qs] = (0, ws.c)(), [fs, Ds] = (0, Ts.useState)(!1);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Qs = document.querySelector(`.${Fs}`),
          fs = document.querySelector(`.${vs}`),
          Ts = () => {
            const Ts = ss.getBoundingClientRect(),
              ws = Qs ? Qs.getBoundingClientRect().right : 0,
              Ks = fs ? fs.getBoundingClientRect().left : window.innerWidth,
              Fs = Ts.left < ws + ls,
              vs = Ts.right > Ks - ls;
            Ds(Fs || vs)
          };
        Ts();
        const ws = new ResizeObserver(Ts);
        return ws.observe(ss), Qs && ws.observe(Qs), fs && ws.observe(fs), () => {
          ws.disconnect()
        }
      }), [ss, Qs]), fs
    }
    const Hs = `.InGameUi .${Fs}`,
      as = [Hs, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      Bs = 1e3;

    function Os(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ss,
        fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [ws, Fs] = (0, Ts.useState)(null);
      return (0, Ts.useLayoutEffect)((() => {
        if (!ss) return;
        const Ts = new ResizeObserver((() => {
          vs()
        }));
        Ts.observe(ss), Qs && Qs !== ss && Ts.observe(Qs);
        let ws = [];

        function vs() {
          var Ds, Ks, vs;
          const Us = ss.getBoundingClientRect(),
            Bs = function() {
              const ss = as.map((ss => document.querySelector(ss))).filter((ss => null !== ss));
              for (const Qs of ss) ws.includes(Qs) || Ts.observe(Qs);
              for (const Qs of ws) ss.includes(Qs) || Ts.unobserve(Qs);
              return ws = ss, ss
            }(),
            Os = Bs.filter((ss => {
              const Qs = ss.getBoundingClientRect();
              return Qs.width > 0 && Qs.height > 0 && Us.left < Qs.right + ls && Us.right > Qs.left - ls
            }));
          if (0 === Os.length && !fs) return void Fs(null);
          const As = Bs.find((ss => ss.matches(Hs))),
            Ms = Math.max(null !== (Ds = null === As || void 0 === As ? void 0 : As.getBoundingClientRect().bottom) && void 0 !== Ds ? Ds : 0, ...Os.map((ss => ss.getBoundingClientRect().bottom))),
            ys = null !== (Ks = null === Qs || void 0 === Qs || null === (vs = Qs.offsetParent) || void 0 === vs ? void 0 : vs.getBoundingClientRect().top) && void 0 !== Ks ? Ks : 0;
          Fs(Math.ceil(Ms + ls / 2) - Math.round(ys))
        }
        const Us = setInterval(vs, Bs);
        vs(), window.addEventListener("resize", vs);
        const Os = (0, Ks.m)(Ds.f, vs);
        return () => {
          Ts.disconnect(), clearInterval(Us), window.removeEventListener("resize", vs), Os()
        }
      }), [ss, Qs, fs]), ws
    }
  },
  40072: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => vs,
      g: () => Ts,
      j: () => ls,
      m: () => ws,
      o: () => Ks,
      q: () => Ds
    });
    const Ts = 1.001,
      ws = .501,
      Ds = .025,
      Ks = .75,
      ls = .08,
      Fs = 4;

    function vs() {
      const ss = ws,
        Qs = Ds,
        fs = ss - Qs / 2,
        Ts = (2 * ss - 2 * Qs) / (2 * Fs - 1),
        Ks = [];
      for (const ws of [-fs, fs])
        for (const Ds of [-fs, fs])
          for (let fs = 0; fs < Fs; fs++) {
            const ls = -ss + Qs + Ts * (2 * fs + .5);
            Ks.push([Ts, Qs, Qs, ls, ws, Ds]), Ks.push([Qs, Ts, Qs, ws, ls, Ds]), Ks.push([Qs, Qs, Ts, ws, Ds, ls])
          }
      for (const ws of [-fs, fs])
        for (const ss of [-fs, fs])
          for (const Ts of [-fs, fs]) Ks.push([Qs, Qs, Qs, ws, ss, Ts]);
      return Ks
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  40537: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ks,
      d: () => ls,
      h: () => Fs
    });
    const Ts = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      ws = [0, 1, 2, 0, 2, 3],
      Ds = [4, 5];

    function Ks(ss, Qs, fs, Ts, ws) {
      for (let Ks = 0; Ks < 6; Ks++) Ds.includes(Ks) === ws && vs(ss, Qs, fs, Ts, Ks)
    }

    function ls(ss, Qs, fs, Ts) {
      for (let ws = 0; ws < 6; ws++) vs(ss, Qs, fs, Ts, ws)
    }

    function Fs(ss, Qs, fs, Ds, Ks) {
      for (let ls = 0; ls < 6; ls++)
        for (const Fs of [0, 1]) {
          const [vs, Us, Hs] = [Fs + 2, Fs + 1, (Fs + 3) % 4], as = ss.length / 3;
          for (const [Qs, ws] of [
              [Fs, Us],
              [vs, Us],
              [vs, Hs],
              [Fs, Hs]
            ])
            for (let Fs = 0; Fs < 3; Fs++) {
              const vs = Ts[3 * (4 * ls + Qs) + Fs],
                Us = Ts[3 * (4 * ls + ws) + Fs];
              ss.push((vs + (Us - vs) * Ks) * Ds / 2 + fs[Fs])
            }
          for (const ss of ws) Qs.push(as + ss)
        }
    }

    function vs(ss, Qs, fs, Ds, Ks) {
      let [ls, Fs, vs] = fs, [Us, Hs, as] = Ds;
      const Bs = ss.length / 3;
      for (let ws = 4 * Ks; ws < 4 * Ks + 4; ws++) ss.push(Ts[3 * ws] * Us / 2 + ls, Ts[3 * ws + 1] * Hs / 2 + Fs, Ts[3 * ws + 2] * as / 2 + vs);
      for (const Ts of ws) Qs.push(Bs + Ts)
    }
  },
  41588: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls,
      e: () => Fs,
      h: () => Ks,
      k: () => vs,
      l: () => Us
    });
    var Ts = fs(41593),
      ws = fs(40537);
    const Ds = .35,
      Ks = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ls = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Fs = [.95, .2, .15];
    class vs {
      constructor() {
        this.groups = []
      }
      add(ss, Qs, fs, ws, Ds) {
        let Ks = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Ts.e;
        for (const Ts of this.groups)
          if (as(Ts, ws, Ds)) return Ts.cells.push(ss, Qs, fs), void Ts.boxes.push(Ks);
        this.groups.push({
          rgb: ws,
          look: Ds,
          cells: [ss, Qs, fs],
          boxes: [Ks]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Us {
      constructor(ss) {
        this.api = ss, this.shown = []
      }
      show(ss) {
        const Qs = [];
        for (const fs of ss) {
          const ss = this.shown.findIndex((ss => {
            let {
              group: Qs
            } = ss;
            return as(Qs, fs.rgb, fs.look) && Bs(Qs, fs)
          })); - 1 === ss ? Qs.push(this.build(fs)) : (Qs.push(this.shown[ss]), this.shown.splice(ss, 1))
        }
        this.dispose(), this.shown = Qs
      }
      dispose() {
        for (const {
            meshes: ss
          }
          of this.shown)
          for (const Qs of ss) this.api.disposeGameMesh(Qs);
        this.shown = []
      }
      build(ss) {
        const {
          rgb: Qs,
          look: fs,
          boxes: Ts
        } = ss, Ks = [Qs[0] + (1 - Qs[0]) * Ds, Qs[1] + (1 - Qs[1]) * Ds, Qs[2] + (1 - Qs[2]) * Ds], ls = [this.buildMesh(ss.cells, Qs, fs.alpha, ((ss, Qs, ws, Ds) => {
          Hs(ss, Qs, ws, Ts[Ds], fs.size, !1)
        })), this.buildMesh(ss.cells, Ks, fs.alpha, ((ss, Qs, ws, Ds) => {
          Hs(ss, Qs, ws, Ts[Ds], fs.size, !0)
        }))];
        return fs.crossed && ls.push(this.buildMesh(ss.cells, Qs, .9, ((ss, Qs, Ts) => {
          (0, ws.h)(ss, Qs, Ts, fs.size + .01, .12)
        }))), {
          group: ss,
          meshes: ls
        }
      }
      buildMesh(ss, Qs, fs, Ts) {
        const ws = [ss[0], ss[1], ss[2]],
          Ds = [],
          Ks = [];
        for (let ls = 0; ls < ss.length; ls += 3) Ts(Ds, Ks, [ss[ls] - ws[0] + .5, ss[ls + 1] - ws[1] + .5, ss[ls + 2] - ws[2] + .5], ls / 3);
        return this.api.createGameMesh({
          positions: Ds,
          indices: Ks
        }, {
          rgb: [Qs[0], Qs[1], Qs[2]],
          alpha: fs
        }, ws)
      }
    }

    function Hs(ss, Qs, fs, Ts, Ds, Ks) {
      for (let ls = 0; ls < Ts.length; ls += 6) {
        const Fs = [0, 0, 0],
          vs = [0, 0, 0];
        for (let ss = 0; ss < 3; ss++) Fs[ss] = fs[ss] + ((Ts[ls + ss] + Ts[ls + ss + 3]) / 2 - .5) * Ds, vs[ss] = (Ts[ls + ss + 3] - Ts[ls + ss]) * Ds;
        (0, ws.c)(ss, Qs, Fs, vs, Ks)
      }
    }

    function as(ss, Qs, fs) {
      return ss.rgb[0] === Qs[0] && ss.rgb[1] === Qs[1] && ss.rgb[2] === Qs[2] && ss.look === fs
    }

    function Bs(ss, Qs) {
      if (ss.cells.length !== Qs.cells.length) return !1;
      for (let fs = 0; fs < ss.cells.length; fs++)
        if (ss.cells[fs] !== Qs.cells[fs]) return !1;
      return ss.boxes.every(((ss, fs) => ss === Qs.boxes[fs]))
    }
  },
  41599: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => AT
    });
    const Ts = [0, 90, 180, 270],
      ws = "plotsblueprint";
    var Ds = fs(53),
      Ks = fs(3551),
      ls = fs(20),
      Fs = fs(1600),
      vs = fs(2207),
      Us = fs(1260),
      Hs = fs(1165),
      as = fs.n(Hs),
      Bs = fs(1794),
      Os = fs(41603),
      As = fs(38680),
      Ms = fs(1500),
      ys = fs(2137),
      es = fs(2201),
      ns = fs(4900),
      Ns = fs(1921);

    function cs() {}
    const Gs = (0, Ds.createContext)({
      hint: null,
      journalRef: cs,
      placementCardRef: cs,
      buildRef: cs
    });
    var Cs = fs(28);
    const ks = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      hs = {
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
      Zs = ["small", "medium", "large"].flatMap((ss => ks.flat().filter((Qs => hs[Qs].tier === ss))));

    function Ls(ss) {
      return hs[ss]
    }
    const ds = new Map(ks.flatMap((ss => ss.slice(1).map(((Qs, fs) => [Qs, ss[fs]])))));

    function ts(ss) {
      var Qs;
      return null !== (Qs = ds.get(ss)) && void 0 !== Qs ? Qs : null
    }
    const rs = {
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

    function us(ss, Qs) {
      const fs = new Set(ss),
        Ts = function(ss) {
          const Qs = new Set(ss);
          return new Set(Zs.filter((ss => {
            const fs = ts(ss);
            return null === fs || Qs.has(fs)
          })))
        }(fs);
      return Zs.map((ss => {
        const ws = ss === Qs;
        if (fs.has(ss)) return {
          id: ss,
          active: ws,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const Ds = rs[ss],
          Ks = void 0 === Ds || Ds.firstBuild && fs.size > 0 ? null : Ds.key;
        return Ts.has(ss) ? {
          id: ss,
          active: ws,
          note: Ks,
          state: "open",
          unlockedBy: null
        } : {
          id: ss,
          active: ws,
          note: Ks,
          state: "locked",
          unlockedBy: ts(ss)
        }
      }))
    }
    const Is = "plotsJournalChanged";
    class ps {
      constructor(ss, Qs) {
        this.api = ss, this.placement = Qs, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.KH(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = ss => {
          this.placement.start(ss), (0, Ks.k)()
        }, this.putAway = () => {
          this.api.sendCommand(`${ws} cancel`)
        }
      }
      getPages() {
        return this.pages
      }
      GH(ss) {
        let [, Qs, fs] = ss;
        this.pages = us(Qs, fs), Cs.k.oU(Is, this.pages, !0)
      }
      openFromServer(ss) {
        let [, Qs] = ss;
        this.openRequested = Qs, this.kH()
      }
      kH() {
        const ss = this.openRequested;
        null === ss || ls.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, Bs.j)() || (0, Ns.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = ss, (0, Ks.y)()))
      }
      KH(ss) {
        this.reported.has(ss) || (this.reported.add(ss), this.api.sendCommand(`${ws} report ${ss}`))
      }
    }
    var xs = fs(1357);
    const qs = "KeyJ";

    function ms(ss) {
      let {
        journal: Qs
      } = ss;
      const fs = (0, Fs.i)(Is, Qs.getPages()),
        {
          isTouchScreen: Ts
        } = (0, ls.o)(["isTouchScreen"]),
        {
          t: ws
        } = (0, Us.D)(),
        vs = (0, Ds.useContext)(Gs),
        Hs = null !== fs;
      return (0, Ds.useEffect)((() => Hs ? (0, Os.e)(qs) : void 0), [Hs]), (0, ns.e)((ss => Hs && ss.code === qs && !ss.repeat && !(0, Ns.isTypingInInput)()), (ss => {
        (0, Bs.I)(ss, !0, Ks.y)
      })), null === fs ? null : (0, xs.jsx)(As.f, {
        placement: "topRight",
        children: (0, xs.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, xs.jsxs)("button", {
            ref: vs.journalRef,
            type: "button",
            className: as()("PlotsJournalButton SmallTextBold", {
              Touch: Ts
            }),
            onClick: Ks.y,
            children: [(0, xs.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, xs.jsx)(ys.e, {
                itemName: "Book",
                amount: 0
              })
            }), ws("plotsGame:journalButton"), !Ts && (0, xs.jsx)(es.e, {
              className: "PlotsJournalButtonKey",
              keyCode: qs
            }), "openJournal" === vs.hint && (0, xs.jsx)(Ms.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var is = fs(10664);
    const Vs = [0, 90, 180, 270],
      Es = /^(meta\|rot\d)\|([lrud]+)$/,
      zs = "nesw",
      Ys = /^meta\|([nesw]*)\|?(Stacked)?$/,
      gs = function(ss) {
        const Qs = new WeakMap;
        return (fs, Ts) => {
          let ws = Qs.get(fs);
          return void 0 === ws && (ws = ss(fs, Ts), Qs.set(fs, ws)), ws
        }
      }((ss => new bs(ss)));
    class bs {
      constructor(ss) {
        this.blockMetadata = ss, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const Qs = new Set(Object.keys(ss).map((Qs => ss[Qs].id)));
        Qs.add(0), this.maxBlockId = Math.max(...Qs)
      }
      static
      for (ss) {
        return gs(ss)
      }
      getBlockIdMapping(ss, Qs) {
        const fs = this.getBlockIdMappingKey(ss, Qs);
        let Ts = this.blockIdMappings.get(fs);
        return void 0 === Ts && Vs.includes(ss) && (Ts = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, ss, Qs), this.blockIdMappings.set(fs, Ts)), Ts
      }
      turnBlockId(ss, Qs, fs) {
        return this.mapBlockId(this.blockMetadata[ss], Qs, this.getRotationMapping(Qs, fs), fs)
      }
      getBlockIdMappingKey(ss, Qs) {
        return `r${ss}|m${Number(Qs)}`
      }
      createBlockIdMapping(ss, Qs, fs, Ts) {
        const ws = new Uint16Array(Qs + 1),
          Ds = this.getRotationMapping(fs, Ts);
        for (const Ks in ss) {
          const Qs = ss[Ks];
          ws[Qs.id] = this.mapBlockId(Qs, fs, Ds, Ts)
        }
        return ws
      }
      getRotationMapping(ss, Qs) {
        const fs = Math.round(ss / 90),
          Ts = new Uint8Array(4);
        for (let ws = 0; ws < 4; ws++) Ts[ws] = (4 + ws - fs) % 4;
        if (Qs) {
          let ss = Ts[0];
          Ts[0] = Ts[1], Ts[1] = ss, ss = Ts[2], Ts[2] = Ts[3], Ts[3] = ss
        }
        return Ts
      }
      mapBlockId(ss, Qs, fs, Ts) {
        var ws;
        const {
          blockMetadata: Ds
        } = this, Ks = Math.round(Qs / 90), {
          id: ls,
          meta: Fs
        } = ss, {
          rot: vs,
          rootName: Us,
          metaStr: Hs
        } = Fs;
        let as;
        const [, Bs, Os] = null !== (ws = Ys.exec(Hs)) && void 0 !== ws ? ws : [];
        if (void 0 !== Bs) {
          var As, Ms;
          as = null !== (As = null === (Ms = Ds[`${Us}|meta|${[zs.split("").filter(((ss,Qs)=>Bs.split("").some((ss=>{const fs=zs.indexOf(ss);return((Ts?3-fs:fs)+Ks)%4===Qs})))).join(""),Os].filter(Boolean).join("|")}`]) || void 0 === Ms ? void 0 : Ms.id) && void 0 !== As ? As : ls
        } else if (null === vs) as = ls;
        else {
          var ys, es;
          const ss = fs[vs - 1] + 1;
          let Qs = Hs.replace(`rot${vs}`, `rot${ss}`);
          Ts && Fs.stairsCorner && (Qs = Qs.replace(/(Left|Right)$/, (ss => "Left" === ss ? "Right" : "Left"))), Ts && "Chest" === Us && (Qs = Qs.replace(/\|(left|right)$/, ((ss, Qs) => "left" === Qs ? "|right" : "|left")));
          const ws = Es.exec(Qs);
          if (Ts && null !== ws) {
            const ss = "lrud".split("").filter((ss => ws[2].includes("l" === ss ? "r" : "r" === ss ? "l" : ss)));
            Qs = `${ws[1]}|${ss.join("")}`
          }
          const Ks = `${Us}|${Qs}`;
          if (as = null !== (ys = null === (es = Ds[Ks]) || void 0 === es ? void 0 : es.id) && void 0 !== ys ? ys : null, null === as) {
            const ss = Ds[Us];
            as = ss.rootMetaDesc === Ks ? ss.id : ls
          }
        }
        return as
      }
    }

    function Ws(ss, Qs, fs) {
      let {
        xRotationMappedOrigin: Ts,
        shouldSwapXZ: ws
      } = fs;
      const Ds = ws ? Qs : ss;
      return null === Ts ? Ds : Ts - Ds
    }

    function Xs(ss, Qs, fs) {
      let {
        zRotationMappedOrigin: Ts,
        shouldSwapXZ: ws
      } = fs;
      const Ds = ws ? ss : Qs;
      return null === Ts ? Ds : Ts - Ds
    }
    const Rs = {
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
      Ps = new Map;

    function os(ss, Qs) {
      const fs = `${ss}|${Qs}`;
      let Ts = Ps.get(fs);
      if (void 0 === Ts) {
        const {
          size: ws,
          palette: Ds,
          layers: Ks
        } = Rs[ss], ls = 90 === Qs || 270 === Qs, [Fs, vs] = ls ? [ws[2], ws[0]] : [ws[0], ws[2]], Us = function(ss, Qs, fs) {
          let Ts = null,
            ws = null,
            Ds = !1;
          switch (ss) {
            case 0:
              break;
            case 90:
              Ts = Qs - 1, Ds = !0;
              break;
            case 180:
              Ts = Qs - 1, ws = fs - 1;
              break;
            case 270:
              ws = fs - 1, Ds = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${ss}`)
          }
          return {
            xRotationMappedOrigin: Ts,
            zRotationMappedOrigin: ws,
            shouldSwapXZ: Ds
          }
        }(Qs, Fs, vs), Hs = bs.for(is.i), as = Ds.map((ss => (0, is.g)(Hs.turnBlockId((0, is.l)(ss), Qs, !1)))), Bs = [];
        Ks.forEach(((ss, Qs) => {
          ss.split(" ").forEach(((ss, fs) => {
            for (let Ts = 0; Ts < ss.length; Ts++)
              if ("." !== ss[Ts]) {
                const ws = [Ws(Ts, fs, Us), Qs, Xs(Ts, fs, Us)];
                Bs.push({
                  offset: ws,
                  block: as[ss.charCodeAt(Ts) - "a".charCodeAt(0)]
                })
              }
          }))
        })), Ts = {
          size: [Fs, ws[1], vs],
          cells: Bs
        }, Ps.set(fs, Ts)
      }
      return Ts
    }
    const Ss = "plotsBuildProgressChanged",
      sQ = new Map;

    function QQ(ss, Qs, fs) {
      let Ts = 0,
        ws = 0;
      return function(ss) {
        let Qs = sQ.get(ss);
        if (void 0 === Qs) {
          const Ts = [];
          for (const {
              offset: Qs
            }
            of os(ss, 0).cells) {
            var fs;
            Ts[Qs[1]] = (null !== (fs = Ts[Qs[1]]) && void 0 !== fs ? fs : 0) + 1
          }
          Qs = Ts, sQ.set(ss, Qs)
        }
        return Qs
      }(ss).forEach(((ss, fs) => {
        Ts += ss, fs > Qs && (ws += ss)
      })), {
        id: ss,
        filled: Ts - ws - fs,
        total: Ts
      }
    }
    class fQ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(ss) {
        this.shown = ss, this.topOpen = 0, null === ss && this.oU(null)
      }
      update(ss, Qs, fs) {
        const Ts = this.shown;
        null !== Ts && (ss >= Qs && (this.topOpen = fs), this.oU(QQ(Ts.id, Qs - Ts.y, ss >= Qs ? fs : this.topOpen + fs)))
      }
      oU(ss) {
        const Qs = this.progress;
        (null === ss || void 0 === ss ? void 0 : ss.id) === (null === Qs || void 0 === Qs ? void 0 : Qs.id) && (null === ss || void 0 === ss ? void 0 : ss.filled) === (null === Qs || void 0 === Qs ? void 0 : Qs.filled) && (null === ss || void 0 === ss ? void 0 : ss.total) === (null === Qs || void 0 === Qs ? void 0 : Qs.total) || (this.progress = ss, Cs.k.oU(Ss, ss, !0))
      }
    }
    const TQ = "plotsPlotChanged",
      wQ = "plotsGuideChanged",
      DQ = "plotsGuideDone";
    class KQ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(ss) {
        this.plot = ss, Cs.k.oU(TQ, ss, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(ss) {
        this.guide = ss, Cs.k.oU(wQ, ss, !0)
      }
      receiveGuideDone() {
        Cs.k.oU(DQ, void 0, !0)
      }
    }
    var lQ = fs(1345),
      FQ = fs(40579),
      vQ = fs(38856),
      UQ = fs(1628);

    function HQ(ss) {
      let {
        onSkip: Qs,
        className: fs
      } = ss;
      const {
        t: Ts
      } = (0, Us.D)();
      return (0, xs.jsx)("button", {
        type: "button",
        className: as()("PlotsGuideSkipButton", fs),
        ...(0, UQ.f)(Qs, "pointerup"),
        children: Ts("tutorial:skip")
      })
    }

    function aQ(ss) {
      let {
        target: Qs,
        placement: fs,
        spotlight: Ts = null,
        children: ws
      } = ss;
      const {
        t: Ks
      } = (0, Us.D)(), ls = (0, Ds.useRef)(Qs);
      return ls.current = Qs, (0, lQ.q)("popup", ls, null === Ts ? null : Ts.onSkip, null !== Ts, null, "controller:menusSkipTutorial"), (0, xs.jsxs)(vQ.d, {
        target: Qs,
        placement: fs,
        className: as()("PlotsGuideBubble", {
          Passive: null === Ts
        }),
        spotlight: null !== Ts,
        spotlightMargin: 30,
        children: [(0, xs.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, xs.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: FQ,
            alt: "",
            draggable: !1
          }), (0, xs.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: Ks("plotsGame:maverickName")
          }), null !== Ts && (0, xs.jsx)(HQ, {
            onSkip: Ts.onSkip
          })]
        }), (0, xs.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: ws
        })]
      })
    }

    function BQ(ss) {
      let {
        className: Qs,
        icon: fs,
        title: Ts,
        children: ws
      } = ss;
      return (0, xs.jsxs)("div", {
        className: as()("PlotsCard", Qs),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, xs.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, xs.jsx)(Ms.e, {
            name: fs
          })
        }), (0, xs.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, xs.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: Ts
          }), ws]
        })]
      })
    }

    function OQ(ss) {
      let {
        progress: Qs,
        goal: fs
      } = ss;
      const Ts = Math.min(Qs, fs);
      return (0, xs.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, xs.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": fs,
          "aria-valuenow": Ts,
          children: (0, xs.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${Ts/fs})`
            }
          })
        }), (0, xs.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [Ts, "/", fs]
        })]
      })
    }

    function AQ(ss) {
      let {
        progress: Qs,
        guide: fs
      } = ss;
      const {
        t: Ts
      } = (0, Us.D)(), {
        isTouchScreen: ws
      } = (0, ls.o)(["isTouchScreen"]), Ds = Qs.filled < 5;
      return (0, xs.jsxs)(xs.Fragment, {
        children: [(Ds || Qs.total - Qs.filled <= 5) && (0, xs.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, xs.jsx)("div", {
            ref: fs.bindHand,
            className: "PlotsGuideHand",
            children: (0, xs.jsx)(Ms.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, xs.jsx)(As.f, {
          placement: "bottom",
          children: (0, xs.jsxs)(BQ, {
            icon: "hammer",
            title: Ts(Ls(Qs.id).displayName.translationKey),
            children: [Ds && (0, xs.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: ws ? Ts("plotsGame:guideBuildTouch") : MQ(Ts)
            }), (0, xs.jsx)(OQ, {
              progress: Qs.filled,
              goal: Qs.total
            })]
          })
        })]
      })
    }

    function MQ(ss) {
      const Qs = vs.s["alt-fire"][0];
      return "Mouse3" === Qs ? ss("plotsGame:guideBuildRightClick") : ss("plotsGame:guideBuildKeys", {
        key: (0, vs.l)(Qs)
      })
    }

    function yQ() {
      return (0, xs.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, xs.jsx)(Ms.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var eQ = fs(1369),
      nQ = fs(3811),
      NQ = fs(40422),
      cQ = fs(40197),
      GQ = fs(38902),
      jQ = fs(10707),
      CQ = fs(10717),
      kQ = fs(351),
      hQ = fs(39818);
    const ZQ = new Map([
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
      LQ = [...GQ.b.blockRemoveActionRoots, ...cQ.c, ...jQ.i, "Board", "Code Block", "Custom Lobby Block"],
      dQ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let tQ = null;

    function JQ() {
      return tQ ??= function() {
        const ss = rQ(),
          Qs = Math.max(...ss.map((ss => is.i[ss].id))) + 1,
          fs = new Int32Array(Qs),
          Ts = new Int32Array(Qs),
          ws = new Uint8Array(Qs).fill(1),
          Ds = new Uint8Array(Qs),
          Ks = new Uint8Array(Qs),
          ls = new Array(Qs).fill("Air"),
          Fs = new Map,
          vs = ss => {
            let Qs = Fs.get(ss);
            return void 0 === Qs && (Qs = Fs.size + 1, Fs.set(ss, Qs)), Qs
          },
          Us = new Set(LQ);
        for (const as of ss) {
          var Hs;
          const {
            id: ss,
            meta: Qs,
            altActionable: Fs,
            canBePlacedOver: Bs
          } = is.i[as];
          fs[ss] = vs(uQ(as));
          const Os = Qs.stairsCorner;
          if (null === Os) Ts[ss] = fs[ss];
          else {
            const fs = Os.endsWith("Right");
            Ts[ss] = vs(`${Qs.rootName}|rot${fs?Qs.rot%4+1:Qs.rot}|${Qs.halfblockPlacement}|${Os.replace("Right","Left")}`)
          }
          ws[ss] = Bs ? 1 : 0, Ds[ss] = Fs || null !== Qs.open || as in hQ.b || Us.has(Qs.rootName) || void 0 !== (0, cQ.e)(Qs.rootName) ? 1 : 0;
          const {
            rootName: As
          } = Qs;
          Ks[ss] = null !== Qs.open || cQ.c.includes(As) || As.includes("Bookshelf") || As.includes("Mailbox") ? 1 : 0, ls[ss] = null !== (Hs = (0, NQ.e)(ss)) && void 0 !== Hs ? Hs : As
        }
        return {
          kinds: fs,
          shapes: Ts,
          empty: ws,
          inUse: Ds,
          ownAltActionMessage: Ks,
          placingItems: ls
        }
      }(), tQ
    }

    function rQ() {
      return Object.keys(is.i).filter((ss => is.i[ss].name === ss))
    }

    function uQ(ss) {
      var Qs;
      const fs = is.i[ss],
        {
          rootName: Ts,
          rot: ws
        } = fs.meta,
        [, ...Ds] = (null !== (Qs = fs.rootMetaDesc) && void 0 !== Qs ? Qs : ss).split("|"),
        Ks = Ds.filter((ss => !("meta" === ss || dQ.test(ss) || (0, CQ.B)(fs) && /^[nesw]+$/.test(ss) || jQ.i.includes(Ts) && /^[lrud]+$/.test(ss) || kQ.I.includes(Ts) && /^(left|right)$/.test(ss))));
      return [Ts, ...Ks].map((ss => "fenceGate" === fs.model && ss === `rot${ws}` ? "rot" + ((ws - 1) % 2 + 1) : ss)).join("|")
    }

    function IQ(ss, Qs) {
      const {
        kinds: fs,
        shapes: Ts
      } = JQ();
      return fs[ss] === fs[Qs] || Ts[ss] === Ts[Qs]
    }

    function pQ(ss) {
      return 1 === JQ().empty[ss]
    }

    function xQ(ss) {
      return JQ().placingItems[ss]
    }

    function qQ(ss) {
      return ZQ.get(is.i[ss].meta.rootName)
    }
    var mQ = fs(41593),
      iQ = fs(192);
    class VQ {
      constructor(ss) {
        this.api = ss, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(ss) {
        const Qs = iQ.i.BH;
        this.chunks = [];
        for (let fs = 0; fs < ss.length; fs += 3) {
          const Ts = Math.floor(ss[fs] / Qs),
            ws = Math.floor(ss[fs + 1] / Qs),
            Ds = Math.floor(ss[fs + 2] / Qs);
          this.watches(Ts, ws, Ds) || this.chunks.push(Ts, ws, Ds)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const ss = performance.now();
        if (ss - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = ss;
        let Qs = !1;
        for (let fs = 0; fs < this.chunks.length; fs += 3) {
          const ss = this.api.getChunkVersion(this.chunks[fs], this.chunks[fs + 1], this.chunks[fs + 2]);
          this.versions[fs / 3] !== ss && (this.versions[fs / 3] = ss, Qs = !0)
        }
        return Qs
      }
      watches(ss, Qs, fs) {
        for (let Ts = 0; Ts < this.chunks.length; Ts += 3)
          if (this.chunks[Ts] === ss && this.chunks[Ts + 1] === Qs && this.chunks[Ts + 2] === fs) return !0;
        return !1
      }
    }
    var EQ = fs(41588);

    function zQ(ss, Qs, fs, Ts, ws) {
      if (!ss.isBlockInLoadedChunk(Qs, Ts - 6, fs) || !ss.isBlockInLoadedChunk(Qs, Ts + 6 + ws, fs) || !ss.canModifyBlockAt(Qs, Ts, fs)) return NaN;
      let Ds = Ts - 1;
      if (0 !== ss.getBlockId(Qs, Ds, fs)) {
        for (; Ds < Ts + 6 && 0 !== ss.getBlockId(Qs, Ds + 1, fs);) Ds++;
        return Ds
      }
      for (; Ds > Ts - 6;)
        if (Ds--, 0 !== ss.getBlockId(Qs, Ds, fs)) return Ds;
      return NaN
    }

    function YQ(ss, Qs, fs, Ts, ws) {
      let Ds = 0;
      for (let Ks = Ts + 1; Ks <= Ts + ws; Ks++) 0 !== ss.getBlockId(Qs, Ks, fs) && Ds++;
      return Ds
    }

    function gQ(ss) {
      const Qs = new Map;
      for (const Ks of ss) {
        var fs;
        if (Number.isNaN(Ks)) return null;
        Qs.set(Ks, (null !== (fs = Qs.get(Ks)) && void 0 !== fs ? fs : 0) + 1)
      }
      let Ts = NaN,
        ws = 0;
      for (const [Ks, ls] of Qs)(ls > ws || ls === ws && Ks < Ts) && (Ts = Ks, ws = ls);
      let Ds = 0;
      for (const Ks of ss) Ds += Math.abs(Ks - Ts);
      return Ds
    }

    function bQ(ss, Qs, fs, Ts) {
      const {
        eye: ws,
        forward: Ds,
        tanHalfFovX: Ks,
        tanHalfFovY: ls
      } = ss, [Fs, vs] = function(ss) {
        let [Qs, fs, Ts] = ss;
        const ws = Math.hypot(Qs, Ts),
          [Ds, Ks] = [Ts / ws, -Qs / ws];
        return [
          [Ds, 0, Ks],
          [fs * Ks, Ts * Ds - Qs * Ks, -fs * Ds]
        ]
      }(Ds), [Us, Hs] = [Qs * Ks, fs * ls], as = Ds[0] + Us * Fs[0] + Hs * vs[0], Bs = Ds[1] + Hs * vs[1], Os = Ds[2] + Us * Fs[2] + Hs * vs[2], As = (Ts - ws[1]) / Bs;
      return As > 0 && As < 1 / 0 ? [ws[0] + As * as, ws[2] + As * Os] : null
    }
    const WQ = "plotsBlueprintPlacementChanged",
      XQ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class RQ {
      constructor(ss, Qs) {
        this.api = ss, this.localPlayerId = Qs, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = ss => {
          var Qs, fs, Ts, Ds;
          const Ks = null !== (Qs = null === (fs = this.placing) || void 0 === fs ? void 0 : fs.rotation) && void 0 !== Qs ? Qs : 0,
            {
              size: ls
            } = os(ss, Ks),
            Fs = this.api.oN(this.localPlayerId),
            [vs, Us] = null !== (Ts = null !== (Ds = function(ss, Qs, fs, Ts) {
              const [ws, Ds, Ks] = Qs, [ls, Fs, vs] = [Math.floor(fs[0]), Math.floor(fs[1]), Math.floor(fs[2])], Us = 6 + Math.max(ws, Ks) / 2, [Hs, as] = [Math.ceil(Us + ws / 2), Math.ceil(Us + Ks / 2)], [Bs, Os] = [ls - Hs, vs - as], [As, Ms] = [2 * Hs + 1, 2 * as + 1], ys = new Float64Array(As * Ms), es = new Uint16Array(As * Ms);
              for (let Cs = 0; Cs < As; Cs++)
                for (let Qs = 0; Qs < Ms; Qs++) {
                  const fs = zQ(ss, Bs + Cs, Os + Qs, Fs, Ds);
                  ys[Cs * Ms + Qs] = fs, Number.isNaN(fs) || (es[Cs * Ms + Qs] = YQ(ss, Bs + Cs, Os + Qs, fs, Ds))
                }
              const ns = Math.hypot(Ts[0], Ts[2]),
                Ns = [];
              let cs = null,
                Gs = 1 / 0;
              for (let Cs = 0; Cs + ws <= As; Cs++)
                for (let ss = 0; ss + Ks <= Ms; ss++) {
                  const [Qs, Ds] = [Bs + Cs, Os + ss], [Fs, Hs] = [Qs + ws / 2 - fs[0], Ds + Ks / 2 - fs[2]], as = Math.hypot(Fs, Hs);
                  if (as > Us || ls >= Qs - 2 && ls < Qs + ws + 2 && vs >= Ds - 2 && vs < Ds + Ks + 2) continue;
                  Ns.length = 0;
                  let As = 0;
                  for (let fs = 0; fs < ws; fs++)
                    for (let Qs = 0; Qs < Ks; Qs++) Ns.push(ys[(Cs + fs) * Ms + ss + Qs]), As += es[(Cs + fs) * Ms + ss + Qs];
                  const ks = gQ(Ns);
                  if (null === ks) continue;
                  const hs = as + 3 * (ks + As) + (1 - (0 === ns ? 1 : (Fs * Ts[0] + Hs * Ts[2]) / (as * ns))) / 2 * 6;
                  hs < Gs && (Gs = hs, cs = [Qs, Ds])
                }
              return cs
            }(this.api, ls, Fs, this.camera.forward)) && void 0 !== Ds ? Ds : this.cornerOnTarget(ls)) && void 0 !== Ts ? Ts : [Math.floor(Fs[0]) + 2, Math.floor(Fs[2])];
          this.placing = {
            id: ss,
            rotation: Ks,
            corner: [vs, this.playerLevel(), Us],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendCommand(`${ws} preview`)
        }, this.rotate = () => {
          const {
            id: ss,
            rotation: Qs,
            corner: fs
          } = this.placing, ws = Ts[(Ts.indexOf(Qs) + 1) % Ts.length], [Ds, , Ks] = os(ss, Qs).size, [ls, , Fs] = os(ss, ws).size;
          this.moveTo(fs[0] + Math.floor(Ds / 2) - Math.floor(ls / 2), fs[2] + Math.floor(Ks / 2) - Math.floor(Fs / 2), ws)
        }, this.hoverAt = (ss, Qs) => {
          this.placing.hover = [ss, Qs], this.moveCentreTo(this.camera, ss, Qs)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (ss, Qs) => {
          const fs = this.placing,
            {
              eye: Ts,
              forward: ws,
              tanHalfFovX: Ds,
              tanHalfFovY: Ks
            } = this.camera,
            ls = {
              eye: [Ts[0], Ts[1], Ts[2]],
              forward: [ws[0], ws[1], ws[2]],
              tanHalfFovX: Ds,
              tanHalfFovY: Ks
            },
            Fs = fs.corner[1],
            vs = bQ(ls, ss, Qs, Fs);
          fs.hover = null, fs.drag = vs && {
            view: ls,
            ground: vs,
            corner: [fs.corner[0], fs.corner[2]],
            level: Fs
          }
        }, this.dragTo = (ss, Qs) => {
          const fs = this.placing.drag,
            Ts = fs && bQ(fs.view, ss, Qs, fs.level);
          null !== fs && null !== Ts && this.moveTo(fs.corner[0] + Math.round(Ts[0] - fs.ground[0]), fs.corner[1] + Math.round(Ts[1] - fs.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const ss = this.view;
          ss.waiting || (ss.blocked ? this.oU({
            ...ss,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const ss = this.placing,
            {
              id: Qs,
              rotation: fs,
              corner: Ts
            } = ss;
          this.api.sendCommand(`${ws} place ${Qs} ${Ts.join(" ")} ${fs}`), ss.sent = {
            atMs: performance.now(),
            corner: [...Ts],
            rotation: fs,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendCommand(`${ws} preview off`))
        }, this.chunkWatch = new VQ(ss), this.meshes = new EQ.l(ss)
      }
      getView() {
        return this.view
      }
      kH() {
        const ss = this.placing;
        null !== ss && (null !== ss.sent && !ss.sent.timedOut && performance.now() - ss.sent.atMs > 3e3 ? (ss.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(ss) || this.chunkWatch.changed() || this.view.settled !== PQ(ss, this.view.blocked)) && this.update())
      }
      afterRender(ss) {
        ! function(ss, Qs) {
          for (let fs = 0; fs < 3; fs++) Qs.eye[fs] = ss.cameraPosition[fs], Qs.forward[fs] = ss.cameraDirection[fs];
          Qs.tanHalfFovX = ss.tanHalfFovX, Qs.tanHalfFovY = ss.tanHalfFovY
        }(ss, this.camera);
        const Qs = this.placing;
        null !== Qs && null !== Qs.hover && this.moveCentreTo(this.camera, Qs.hover[0], Qs.hover[1])
      }
      GH(ss) {
        const Qs = this.placing;
        if (null === Qs || null === Qs.sent || "active" !== ss[0]) return;
        const {
          sent: fs
        } = Qs, [, Ts, ws, Ds, Ks, ls, Fs] = ss;
        ws && Ts === Qs.id && Fs === fs.rotation && Ds === fs.corner[0] && Ks === fs.corner[1] && ls === fs.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(ss) {
        let [Qs, , fs] = ss;
        const Ts = this.api.getTargetedBlock();
        if (null === Ts) return null;
        const [ws, , Ds] = Ts.position;
        return [ws - Math.floor(Qs / 2), Ds - Math.floor(fs / 2)]
      }
      playerLevel() {
        var ss;
        const [Qs, fs, Ts] = this.api.oN(this.localPlayerId);
        if (null !== (ss = this.api.getLocalPlayerMovement()) && void 0 !== ss && ss.onGround) return Math.ceil(fs - .01);
        const [ws, Ds, Ks] = [Math.floor(Qs), Math.floor(fs), Math.floor(Ts)];
        for (let ls = Ds; ls >= Ds - 2; ls--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(ws, ls, Ks))) return ls + 1;
        return Ds
      }
      followPlayerLevel(ss) {
        if (oQ(ss)) return !1;
        const Qs = this.playerLevel();
        return Qs !== ss.corner[1] && (ss.corner[1] = Qs, !0)
      }
      moveCentreTo(ss, Qs, fs) {
        const Ts = this.placing,
          ws = bQ(ss, Qs, fs, Ts.corner[1]);
        if (null !== ws) {
          const [ss, , Qs] = os(Ts.id, Ts.rotation).size;
          this.moveTo(Math.round(ws[0] - ss / 2), Math.round(ws[1] - Qs / 2))
        }
      }
      moveTo(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const Ts = this.placing;
        if (oQ(Ts)) return;
        const [ws, Ds, Ks] = Ts.corner;
        if (this.centreOnPlot(ws, Ks) && !this.centreOnPlot(ss, Qs, fs))
          if (this.centreOnPlot(ss, Ks, fs)) Qs = Ks;
          else {
            if (!this.centreOnPlot(ws, Qs, fs)) return;
            ss = ws
          } ss === ws && Qs === Ks && fs === Ts.rotation || (Ts.rotation = fs, Ts.corner = [ss, Ds, Qs], Ts.moved = !0, Ts.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: Ts,
          corner: ws
        } = this.placing, [Ds, , Ks] = os(Ts, fs).size;
        return this.api.canModifyBlockAt(ss + Math.floor(Ds / 2), ws[1], Qs + Math.floor(Ks / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.oU(null)
      }
      update() {
        const {
          id: ss,
          rotation: Qs,
          corner: fs,
          refusals: Ts
        } = this.placing, ws = new EQ.k, Ds = [];
        let Ks = !1,
          ls = 0;
        for (const {
            offset: Hs,
            block: as
          }
          of os(ss, Qs).cells) {
          const [ss, Qs, Ts] = [fs[0] + Hs[0], fs[1] + Hs[1], fs[2] + Hs[2]];
          Ds.push(ss, Qs, Ts);
          const Fs = !this.api.canModifyBlockAt(ss, Qs, Ts),
            vs = this.api.getBlockId(ss, Qs, Ts),
            Us = !pQ(vs) && !IQ(this.api.blockNameToBlockId(as), vs);
          Ks ||= Fs, ls += Us ? 1 : 0, Fs || Us ? ws.add(ss, Qs, Ts, EQ.e, EQ.c) : ws.add(ss, Qs, Ts, qQ(as), XQ, (0, mQ.g)(as))
        }
        this.chunkWatch.watch(Ds), this.meshes.show(ws.toArray());
        const Fs = this.view,
          vs = oQ(this.placing),
          Us = PQ(this.placing, Ks);
        (null === Fs || void 0 === Fs ? void 0 : Fs.id) === ss && Fs.blocked === Ks && Fs.toClear === ls && Fs.waiting === vs && Fs.refusals === Ts && Fs.settled === Us || this.oU({
          id: ss,
          blocked: Ks,
          toClear: ls,
          waiting: vs,
          refusals: Ts,
          settled: Us
        })
      }
      oU(ss) {
        this.view = ss, Cs.k.oU(WQ, ss, !0)
      }
    }

    function PQ(ss, Qs) {
      let {
        moved: fs,
        stillSinceMs: Ts
      } = ss;
      return !Qs && performance.now() - Ts >= (fs ? 1500 : 6e3)
    }

    function oQ(ss) {
      let {
        sent: Qs
      } = ss;
      return null !== Qs && !Qs.timedOut
    }
    var SQ = fs(5591);
    class sf {
      constructor(ss) {
        this.placement = ss, this.press = null
      }
      down(ss) {
        if (null !== this.press) return !1;
        const {
          id: Qs,
          mouse: fs,
          x: Ts,
          y: ws,
          atMs: Ds
        } = ss;
        return this.press = {
          id: Qs,
          mouse: fs,
          x: Ts,
          y: ws,
          atMs: Ds,
          moved: !1
        }, fs || this.placement.beginDrag(ss.ndcX, ss.ndcY), !0
      }
      move(ss) {
        const Qs = this.press;
        null !== Qs && Qs.id === ss.id && (Qs.moved ||= Math.hypot(ss.x - Qs.x, ss.y - Qs.y) > 8), ss.mouse ? this.placement.hoverAt(ss.ndcX, ss.ndcY) : (null === Qs || void 0 === Qs ? void 0 : Qs.id) === ss.id && this.placement.dragTo(ss.ndcX, ss.ndcY)
      }
      up(ss) {
        const Qs = this.press;
        (null === Qs || void 0 === Qs ? void 0 : Qs.id) === ss.id && (this.move(ss), this.end(), !Qs.moved && (Qs.mouse || ss.atMs - Qs.atMs <= 250) && this.placement.tap())
      }
      cancel(ss) {
        var Qs;
        (null === (Qs = this.press) || void 0 === Qs ? void 0 : Qs.id) === ss && this.end()
      }
      leave(ss) {
        let {
          id: Qs,
          mouse: fs
        } = ss;
        fs && this.placement.endHover(), this.cancel(Qs)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const Qf = "PlotsPlacementLayer";

    function ff(ss) {
      let {
        placement: Qs
      } = ss;
      return null === (0, Fs.i)(WQ, Qs.getView()) ? null : (0, xs.jsx)(Tf, {
        placement: Qs
      })
    }

    function Tf(ss) {
      let {
        placement: Qs
      } = ss;
      (0, SQ.b)(!0, !0, Qf);
      const fs = (0, Ds.useMemo)((() => new sf(Qs)), [Qs]);
      return (0, xs.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: ss => {
          "mouse" === ss.pointerType && 0 !== ss.button || !fs.down(wf(ss)) || ss.currentTarget.setPointerCapture(ss.pointerId)
        },
        onPointerMove: ss => {
          fs.move(wf(ss))
        },
        onPointerUp: ss => {
          fs.up(wf(ss))
        },
        onPointerCancel: ss => {
          fs.cancel(ss.pointerId)
        },
        onLostPointerCapture: ss => {
          fs.cancel(ss.pointerId)
        },
        onPointerLeave: ss => {
          fs.leave(wf(ss))
        },
        "aria-hidden": !0
      })
    }

    function wf(ss) {
      const {
        left: Qs,
        top: fs,
        width: Ts,
        height: ws
      } = ss.currentTarget.getBoundingClientRect();
      return {
        id: ss.pointerId,
        mouse: "mouse" === ss.pointerType,
        x: ss.clientX,
        y: ss.clientY,
        ndcX: (ss.clientX - Qs) / Ts * 2 - 1,
        ndcY: 1 - (ss.clientY - fs) / ws * 2,
        atMs: ss.timeStamp
      }
    }

    function Df() {
      return (0, eQ.l)().some((ss => ss !== eQ.b && ss !== Qf))
    }
    const Kf = 2500;

    function lf(ss) {
      let {
        hud: Qs,
        guide: fs,
        tracker: Ts,
        placement: ws,
        children: Ks
      } = ss;
      const {
        t: Hs
      } = (0, Us.D)(), {
        isTouchScreen: as
      } = (0, ls.o)(["isTouchScreen"]), Bs = (0, Fs.i)(wQ, Qs.getGuide()), Os = (0, Fs.i)(TQ, Qs.getPlot()), As = (0, Fs.i)(Ss, Ts.get()), Ms = function(ss) {
        const {
          openInGameMenuName: Qs,
          openEverythingMenuName: fs,
          loadingOverlayVisible: Ts
        } = (0, ls.o)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), ws = (0, nQ.e)(), [Ks, vs] = (0, Ds.useState)(Df);
        (0, Ds.useEffect)((() => {
          const ss = () => {
            vs(Df())
          };
          ss();
          const Qs = (0, eQ.j)(ss),
            fs = (0, eQ.i)(ss);
          return () => {
            Qs(), fs()
          }
        }), []);
        const Us = (0, Fs.i)(WQ, ss.getView()),
          Hs = "clientGame" === Qs;
        return {
          hudHidden: ws || Ts,
          journalOpen: Hs,
          covered: Ks || null !== fs || null !== Qs && !Hs,
          placing: null === Us ? null : Us.settled ? "placeBuild" : "placeSpot"
        }
      }(ws), ys = function(ss, Qs, fs) {
        return "none" === ss[0] || fs.hudHidden || fs.journalOpen || fs.covered ? null : null !== fs.placing ? fs.placing : null !== Qs ? "build" : "choose" === ss[1] ? "openJournal" : null
      }(Bs, null === As ? null : As.id, Ms), es = function() {
        const [ss, Qs] = (0, Ds.useState)(null), [fs, Ts] = (0, Ds.useState)(!1);
        return (0, Fs.f)(DQ, (() => {
          Qs(performance.now())
        })), (0, Ds.useEffect)((() => {
          if (null === ss) return;
          const Qs = window.setTimeout((() => {
              Ts(!0)
            }), Kf),
            fs = window.setTimeout((() => {
              Ts(!1)
            }), 7500);
          return () => {
            window.clearTimeout(Qs), window.clearTimeout(fs)
          }
        }), [ss]), fs
      }() && !Ms.hudHidden && !Ms.covered && !Ms.journalOpen && null === Ms.placing, [ns, Ns] = (0, Ds.useState)(!1);
      (0, Ds.useEffect)((() => {
        Ms.journalOpen && Ns(!0)
      }), [Ms.journalOpen]);
      const [cs, Cs] = (0, Ds.useState)(null), [ks, hs] = (0, Ds.useState)(null), [Zs, Ls] = (0, Ds.useState)(null), ds = (0, Ds.useMemo)((() => ({
        hint: ys,
        journalRef: Cs,
        placementCardRef: hs,
        buildRef: Ls
      })), [ys]), ts = "plot" === Os[0] && "own" === Os[5], rs = as && !ns && ts ? {
        onSkip: fs.skip
      } : null;
      return (0, xs.jsxs)(Gs.Provider, {
        value: ds,
        children: [Ks, "openJournal" === ys && null !== cs && (0, xs.jsx)(aQ, {
          target: cs,
          placement: "left",
          spotlight: rs,
          children: as ? Hs("plotsGame:guideOpenJournal") : Hs("plotsGame:guideOpenJournalKeys", {
            key: (0, vs.l)(qs)
          })
        }), "placeSpot" === ys && null !== ks && (0, xs.jsxs)(xs.Fragment, {
          children: [as && (0, xs.jsx)(yQ, {}), (0, xs.jsx)(aQ, {
            target: ks,
            placement: "top",
            children: Hs(as ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === ys && null !== Zs && null !== ks && (0, xs.jsx)(aQ, {
          target: as ? Zs : ks,
          placement: "top",
          children: Hs(as ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === ys && null !== As && (0, xs.jsx)(AQ, {
          progress: As,
          guide: fs
        }), es && null !== cs && (0, xs.jsx)(aQ, {
          target: cs,
          placement: "left",
          children: Hs("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var Ff = fs(40512),
      vf = fs(40515);
    class Uf {
      constructor(ss, Qs, fs) {
        this.api = ss, this.localPlayerId = Qs, this.nextCell = fs, this.hand = null, this.skip = () => {
          this.api.sendCommand("plotsguide skip")
        }, this.bindHand = ss => {
          this.hand = ss
        }
      }
      afterRender(ss) {
        const Qs = this.hand;
        if (null === Qs) return;
        const fs = this.nextCell.get();
        if (null === fs) return void(0, Ff.f)(Qs, !0);
        const Ts = (0, vf.d)(Qs, ss, this.api.getPositionView(this.localPlayerId), fs, 1, 40);
        null !== Ts && (0, Ff.b)(Qs, Math.round(100 * Ts.x) / 100, Math.round(100 * Ts.y) / 100)
      }
    }
    var Hf = fs(1602),
      af = fs(5582),
      Bf = fs(801);
    const Of = {
        farm_hut: fs.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: fs.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: fs.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: fs.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: fs.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: fs.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: fs.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: fs.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: fs.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: fs.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: fs.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: fs.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Af = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Mf = ["market_stand", "rusticHome_tent", "farm_hut"].map((ss => ({
        id: ss,
        blocks: os(ss, 0).cells.length
      }))).sort(((ss, Qs) => ss.blocks - Qs.blocks)).map(((ss, Qs) => ({
        ...ss,
        effortKey: Af[Qs]
      })));

    function yf(ss) {
      let {
        onBuild: Qs
      } = ss;
      const {
        t: fs
      } = (0, Us.D)();
      return (0, xs.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, xs.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, xs.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: fs("plotsGame:guidePickTitle")
          }), (0, xs.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, xs.jsx)("img", {
              src: FQ,
              alt: "",
              draggable: !1
            }), fs("plotsGame:guidePickNote")]
          }), (0, xs.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Mf.map((ss => {
              let {
                id: Ts,
                blocks: ws,
                effortKey: Ds
              } = ss;
              return (0, xs.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, xs.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    Qs(Ts)
                  },
                  children: (0, xs.jsx)("img", {
                    src: Of[Ts],
                    alt: "",
                    draggable: !1
                  })
                }), (0, xs.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, xs.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, xs.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: fs(Ls(Ts).displayName.translationKey)
                    }), (0, xs.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: fs(Ds)
                    }), (0, xs.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: fs("plotsGame:journalBlocks", {
                        blocks: String(ws)
                      })
                    })]
                  }), (0, xs.jsx)(Hf.o, {
                    onClick: () => {
                      Qs(Ts)
                    },
                    children: fs("plotsGame:placementBuild")
                  })]
                })]
              }, Ts)
            }))
          })]
        })
      })
    }

    function ef(ss) {
      let {
        direction: Qs,
        disabled: fs,
        onTurn: Ts
      } = ss;
      const {
        t: ws
      } = (0, Us.D)();
      return (0, xs.jsx)("div", {
        className: as()("PlotsJournalArrow", Qs),
        children: (0, xs.jsx)(Hf.h, {
          disabled: fs,
          ariaLabel: ws("Forward" === Qs ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            Ts(Qs)
          },
          children: (0, xs.jsx)(Ms.e, {
            name: "angle-up"
          })
        })
      })
    }
    const nf = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Nf(ss) {
      let {
        page: Qs,
        building: fs,
        onBuild: Ts,
        onPutAway: ws
      } = ss;
      const {
        t: Ds
      } = (0, Us.D)(), {
        displayName: Ks,
        tier: ls
      } = Ls(Qs.id), Fs = os(Qs.id, 0).cells.length, vs = "locked" === Qs.state, Hs = fs ? Hf.h : Hf.o;
      return (0, xs.jsxs)("article", {
        className: as()("PlotsJournalPage", {
          Locked: vs
        }),
        children: [(0, xs.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: Ds(Ks.translationKey)
        }), (0, xs.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [Ds(nf[ls]), " \xb7 ", Ds("plotsGame:journalBlocks", {
            blocks: String(Fs)
          })]
        }), (0, xs.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [Zs.map((ss => (0, xs.jsx)("img", {
            className: as()({
              Shown: ss === Qs.id
            }),
            src: Of[ss],
            alt: "",
            draggable: !1
          }, ss))), "completed" === Qs.state && (0, xs.jsx)("span", {
            className: "PlotsJournalStamp",
            children: Ds("plotsGame:journalBuilt")
          }), vs && (0, xs.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, xs.jsx)(Ms.e, {
              name: "lock"
            })
          })]
        }), null !== Qs.note && (0, xs.jsx)("p", {
          className: "PlotsJournalNote",
          children: Ds(Qs.note)
        }), (0, xs.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === Qs.state && (0, xs.jsx)("p", {
            className: "PlotsJournalHint",
            children: Ds("plotsGame:journalLocked", {
              name: Ds(Ls(Qs.unlockedBy).displayName.translationKey)
            })
          }), Qs.active && (0, xs.jsxs)(xs.Fragment, {
            children: [(0, xs.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: Ds("plotsGame:journalBuilding")
            }), (0, xs.jsx)(Hf.k, {
              onClick: ws,
              children: Ds("plotsGame:journalPutAway")
            })]
          }), !vs && !Qs.active && (0, xs.jsx)(Hs, {
            onClick: () => {
              Ts(Qs.id)
            },
            children: Ds("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Gf(ss) {
      let {
        className: Qs,
        page: fs,
        hidden: Ts,
        building: ws,
        journal: Ds
      } = ss;
      return (0, xs.jsxs)("div", {
        ref: ss => {
          null !== ss && (ss.inert = Ts)
        },
        className: as()("PlotsJournalSide", Qs),
        children: [void 0 !== fs && (0, xs.jsx)(Nf, {
          page: fs,
          building: ws,
          onBuild: Ds.build,
          onPutAway: Ds.putAway
        }), void 0 === fs && (0, xs.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var jf = fs(2110);

    function Cf(ss) {
      return Math.cos((0, jf.f)(ss))
    }

    function kf(ss) {
      return (0, jf.s)(Math.acos(kQ.b.clamp(ss, -1, 1)))
    }

    function hf(ss, Qs, fs, Ts, ws) {
      const Ds = Math.abs(Qs - ss),
        Ks = (0, jf.s)(ws / (fs * Math.abs(Math.sin((0, jf.f)(ss))))),
        ls = 450 * Math.min(1, Ds / Ts),
        Fs = Ks > 0 ? 3 * Ds / Ks : 1 / 0;
      return Math.round(Math.max(120, Math.min(ls, Fs)))
    }
    class Zf {
      constructor() {
        this.samples = []
      }
      add(ss, Qs) {
        for (this.samples.push({
            x: ss,
            at: Qs
          }); Qs - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const ss = this.samples[0],
          Qs = this.samples[this.samples.length - 1];
        return Qs.at > ss.at ? (Qs.x - ss.x) / (Qs.at - ss.at) : 0
      }
    }

    function Lf(ss) {
      return kf(new DOMMatrixReadOnly(getComputedStyle(ss).transform).m11)
    }

    function df(ss, Qs) {
      ss.style.transform = `rotateY(${-Qs}deg)`, ss.classList.add("Turning")
    }

    function tf(ss, Qs, fs) {
      const [Ts, ws] = (0, Ds.useState)(fs), Ks = (0, Ds.useRef)(null), ls = (0, Ds.useRef)(null), Fs = (0, Ds.useRef)({
        Forward: null,
        Back: null
      }), vs = Qs ? 2 : 1, Us = Qs ? 180 : 90, Hs = Ts - Ts % vs, as = Hs > 0, Bs = Hs + vs < ss, Os = (0, Ds.useCallback)((() => {
        const ss = ls.current;
        return null === ss ? Hs : (ls.current = null, ss.animation.cancel(), (Qs = Fs.current[ss.direction]).style.transform = "", Qs.classList.remove("Turning"), null === ss.next ? Hs : (ws(ss.next), ss.next));
        var Qs
      }), [Hs]), As = (0, Ds.useCallback)(((ss, Qs, fs, Ts) => {
        const ws = Fs.current[ss],
          Ds = Lf(ws),
          Ks = Qs === ("Forward" === ss) ? Us : 0;
        df(ws, Ks);
        const Hs = ws.animate([{
          transform: `rotateY(${-Ds}deg)`
        }, {
          transform: `rotateY(${-Ks}deg)`
        }], {
          duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : hf(Ds, Ks, ws.offsetWidth, Us, Ks > Ds ? -fs : fs),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        ls.current = {
          direction: ss,
          animation: Hs,
          next: Qs ? Ts + ("Forward" === ss ? vs : -vs) : null
        }, Hs.onfinish = () => {
          var ss;
          (null === (ss = ls.current) || void 0 === ss ? void 0 : ss.animation) === Hs && Os()
        }
      }), [vs, Us, Os]), Ms = (0, Ds.useCallback)((Qs => {
        if (null !== Ks.current) return;
        const fs = Os();
        ("Forward" === Qs ? fs + vs < ss : fs > 0) && As(Qs, !0, 0, fs)
      }), [Os, As, vs, ss]);
      (0, Ds.useEffect)((() => () => {
        var ss;
        null === (ss = ls.current) || void 0 === ss || ss.animation.cancel()
      }), []), (0, Ds.useEffect)((() => {
        const ss = ss => {
          var Qs;
          ss.pointerId !== (null === (Qs = Ks.current) || void 0 === Qs ? void 0 : Qs.pointerId) || Ks.current.following || (Ks.current = null)
        };
        return window.addEventListener("pointerup", ss), () => {
          window.removeEventListener("pointerup", ss)
        }
      }), []);
      const ys = (ss, Qs, fs) => {
          const Ts = function(ss, Qs, fs, Ts) {
            return (ss < 0 ? fs : Ts) ? kQ.b.clampAbs(ss, Qs) : Math.sign(ss) * Qs * (1 - 1 / (.55 * Math.abs(ss) / Qs + 1))
          }(ss.base + fs, vs * ss.width, Bs, as);
          return "Forward" === Qs ? Math.min(Ts, 0) : Math.max(Ts, 0)
        },
        es = (ss, Qs) => {
          const fs = Ks.current;
          if (Ks.current = null, null === fs.direction) return;
          fs.speed.add(ss, Qs);
          const Ts = fs.speed.get(),
            ws = ys(fs, fs.direction, ss - fs.x);
          As(fs.direction, null !== function(ss, Qs, fs, Ts, ws) {
            if (Math.abs(Qs) >= .3 ? Math.sign(Qs) !== Math.sign(ss) : Math.abs(ss) < .5 * fs) return null;
            const Ds = ss < 0 ? "Forward" : "Back";
            return ("Forward" === Ds ? Ts : ws) ? Ds : null
          }(ws, Ts, vs * fs.width, Bs, as), Ts, Hs)
        },
        ns = {
          onPointerDown: ss => {
            var Qs;
            if (!ss.isPrimary || 0 !== ss.button || null !== ls.current && null !== ss.target.closest("button")) return;
            const fs = new Zf;
            fs.add(ss.clientX, ss.timeStamp);
            const Ts = Fs.current.Forward.offsetWidth,
              ws = ls.current;
            ls.current = null;
            let Ds = 0;
            if (null !== ws) {
              const Qs = Fs.current[ws.direction],
                fs = Lf(Qs);
              ws.animation.cancel(), df(Qs, fs), Ds = function(ss, Qs, fs, Ts) {
                return (ss < 0 ? fs : Ts) ? ss : Math.sign(ss) * Qs * (1 / (1 - Math.min(Math.abs(ss) / Qs, .99)) - 1) / .55
              }(function(ss, Qs, fs, Ts) {
                return fs * (Cf(Qs) - Cf("Forward" === ss ? 0 : Ts))
              }(ws.direction, fs, Ts, Us), vs * Ts, Bs, as), ss.currentTarget.setPointerCapture(ss.pointerId)
            }
            Ks.current = {
              pointerId: ss.pointerId,
              x: ss.clientX,
              y: ss.clientY,
              base: Ds,
              width: Ts,
              following: null !== ws,
              direction: null !== (Qs = null === ws || void 0 === ws ? void 0 : ws.direction) && void 0 !== Qs ? Qs : null,
              speed: fs
            }
          },
          onPointerMove: ss => {
            const Qs = Ks.current;
            if (null === Qs || ss.pointerId !== Qs.pointerId) return;
            if (0 === ss.buttons) return void es(ss.clientX, ss.timeStamp);
            const fs = ss.clientX - Qs.x;
            !Qs.following && function(ss, Qs) {
              return Math.abs(ss) > 8 && Math.abs(ss) > Math.abs(Qs)
            }(fs, ss.clientY - Qs.y) && (Qs.following = !0, Qs.direction = fs < 0 ? "Forward" : "Back", ss.currentTarget.setPointerCapture(ss.pointerId)), null !== Qs.direction && (Qs.speed.add(ss.clientX, ss.timeStamp), df(Fs.current[Qs.direction], function(ss, Qs, fs, Ts) {
              const ws = fs * Cf("Forward" === ss ? 0 : Ts) + Qs;
              return kQ.b.clamp(kf(ws / fs), 0, Ts)
            }(Qs.direction, ys(Qs, Qs.direction, fs), Qs.width, Us)))
          },
          onPointerUp: ss => {
            var Qs;
            ss.pointerId === (null === (Qs = Ks.current) || void 0 === Qs ? void 0 : Qs.pointerId) && es(ss.clientX, ss.timeStamp)
          },
          onPointerCancel: ss => {
            const Qs = Ks.current;
            ss.pointerId === (null === Qs || void 0 === Qs ? void 0 : Qs.pointerId) && (Ks.current = null, null !== Qs.direction && As(Qs.direction, !1, 0, Hs))
          }
        };
      return {
        first: Hs,
        step: vs,
        canGoBack: as,
        canGoForward: Bs,
        turnPage: Ms,
        leaves: Fs,
        pagesHandlers: ns
      }
    }

    function Jf(ss, Qs) {
      return ss > Qs && ss >= 600
    }

    function rf(ss) {
      let {
        journal: Qs,
        hud: fs,
        guide: Ts
      } = ss;
      const {
        t: ws
      } = (0, Us.D)(), ls = (0, Fs.i)(Is, Qs.getPages()), vs = (0, Fs.i)(wQ, fs.getGuide()), Hs = ls.find((ss => ss.active)), Bs = (Os = vs, As = void 0 === Hs ? null : Hs.id, "active" === Os[0] && null === As);
      var Os, As;
      const Ms = (0, Bf.l)(Jf),
        {
          first: ys,
          step: es,
          canGoBack: cs,
          canGoForward: Gs,
          turnPage: Cs,
          leaves: ks,
          pagesHandlers: hs
        } = tf(ls.length, Ms, (() => function(ss) {
          const Qs = ss.findIndex((ss => ss.active));
          return -1 !== Qs ? Qs : Math.max(0, ss.findIndex((ss => "open" === ss.state)))
        }(ls)));
      (0, Ds.useEffect)((() => {
        Qs.onOpened()
      }), [Qs]), (0, ns.e)((ss => !Bs && ("ArrowLeft" === ss.code || "ArrowRight" === ss.code) && !(0, Ns.isTypingInInput)()), (ss => {
        ss.stopPropagation(), Cs("ArrowLeft" === ss.code ? "Back" : "Forward")
      }));
      const Zs = void 0 !== Hs,
        Ls = (ss, fs, Ts) => (0, xs.jsx)(Gf, {
          className: ss,
          page: fs >= 0 && fs < ls.length ? ls[fs] : void 0,
          hidden: Ts,
          building: Zs,
          journal: Qs
        });
      return (0, xs.jsx)(af.d, {
        close: Ks.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        children: (0, xs.jsxs)("section", {
          className: as()("PlotsJournal", {
            Spread: Ms
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": ws("plotsGame:journalTitle"),
          children: [(0, xs.jsx)(Hf.l, {
            className: "PlotsJournalClose",
            onClick: Ks.o
          }), "active" === vs[0] && (0, xs.jsx)(HQ, {
            className: "PlotsJournalGuideSkip",
            onSkip: Ts.skip
          }), Bs && (0, xs.jsx)(yf, {
            onBuild: Qs.build
          }), !Bs && (0, xs.jsx)(ef, {
            direction: "Back",
            disabled: !cs,
            onTurn: Cs
          }), (0, xs.jsx)("div", {
            hidden: Bs,
            className: "PlotsJournalBookPages",
            ...hs,
            children: (0, xs.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [Ms && Ls("Left", ys - 2, !0), Ls("Right", ys + 2 * es - 1, !0), (0, xs.jsxs)("div", {
                ref: ss => {
                  ks.current.Back = ss
                },
                className: "PlotsJournalLeaf Back",
                children: [Ls("Recto", ys - 1, !0), Ms && Ls("Verso", ys, !1)]
              }), (0, xs.jsxs)("div", {
                ref: ss => {
                  ks.current.Forward = ss
                },
                className: "PlotsJournalLeaf Forward",
                children: [Ls("Recto", ys + es - 1, !1), Ms && Ls("Verso", ys + es, !0)]
              })]
            })
          }), !Bs && (0, xs.jsx)(ef, {
            direction: "Forward",
            disabled: !Gs,
            onTurn: Cs
          })]
        })
      })
    }

    function uf(ss, Qs, fs, Ts, ws) {
      const Ds = Math.hypot(...Qs.dir);
      if (!Number.isFinite(Ds) || 0 === Ds) return -1;
      const {
        from: Ks,
        reach: ls,
        solid: Fs
      } = Qs, vs = [Qs.dir[0] / Ds, Qs.dir[1] / Ds, Qs.dir[2] / Ds], Us = null === Fs ? ls : Math.min(ls, function(ss, Qs, fs) {
        const Ts = If(ss, Qs, fs);
        if (Ts !== 1 / 0) return Ts;
        return (fs[0] + .5 - ss[0]) * Qs[0] + (fs[1] + .5 - ss[1]) * Qs[1] + (fs[2] + .5 - ss[2]) * Qs[2]
      }(Ks, vs, Fs) + .75);
      let Hs = -1,
        as = 1 / 0,
        Bs = 1 / 0;
      for (let Os = 0; Os < ss.length; Os += 4) {
        const Qs = [ss[Os], ss[Os + 1], ss[Os + 2]],
          Ds = ws(Os) ? ls : Us;
        let Fs = -1,
          As = If(Ks, vs, Qs);
        if (As > Ds) {
          const ss = [Qs[0] + .5 - Ks[0], Qs[1] + .5 - Ks[1], Qs[2] + .5 - Ks[2]];
          if (As = ss[0] * vs[0] + ss[1] * vs[1] + ss[2] * vs[2], As <= 0 || As > Ds) continue;
          if (Fs = Math.hypot(ss[0] - As * vs[0], ss[1] - As * vs[1], ss[2] - As * vs[2]), Fs > .7 || !Ts(Os)) continue
        }(Fs < as || Fs === as && As < Bs) && fs(Os) && (Hs = Os, as = Fs, Bs = As)
      }
      return Hs
    }

    function If(ss, Qs, fs) {
      let Ts = 0,
        ws = 1 / 0;
      for (let Ds = 0; Ds < 3; Ds++) {
        const Ks = fs[Ds] - ss[Ds];
        if (0 === Qs[Ds]) {
          if (Ks > 0 || Ks + 1 < 0) return 1 / 0;
          continue
        }
        const ls = Ks / Qs[Ds],
          Fs = (Ks + 1) / Qs[Ds];
        Ts = Math.max(Ts, Math.min(ls, Fs)), ws = Math.min(ws, Math.max(ls, Fs))
      }
      return Ts <= ws ? Ts : 1 / 0
    }
    var pf = fs(38874),
      xf = fs(40072),
      qf = fs(40537);
    const mf = [1, 1, 1];
    class Vf {
      constructor(ss) {
        this.api = ss, this.meshes = null, this.shown = null
      }
      show(ss) {
        if (!(0, pf.i)(ss, this.shown))
          if (this.shown = null === ss ? null : [ss[0], ss[1], ss[2]], null !== this.meshes)
            for (const Qs of this.meshes) this.api.setGameMesh(Qs, null === ss ? {
              visible: !1
            } : {
              anchor: ss,
              visible: !0
            });
          else if (null !== ss) {
          const Qs = [xf.g, xf.g, xf.g, 0, 0, 0];
          this.meshes = [this.build([Qs], xf.j, ss), this.build((0, xf.d)(), xf.o, ss)]
        }
      }
      dispose() {
        for (const Qs of null !== (ss = this.meshes) && void 0 !== ss ? ss : []) {
          var ss;
          this.api.disposeGameMesh(Qs)
        }
        this.meshes = null, this.shown = null
      }
      build(ss, Qs, fs) {
        const Ts = [],
          ws = [];
        for (const [Ds, Ks, ls, Fs, vs, Us] of ss)(0, qf.d)(Ts, ws, [Fs + .5, vs + .5, Us + .5], [Ds, Ks, ls]);
        return this.api.createGameMesh({
          positions: Ts,
          indices: ws
        }, {
          rgb: mf,
          alpha: Qs,
          onTop: !0
        }, fs)
      }
    }

    function Ef(ss, Qs) {
      const fs = iQ.i.wy / 2;
      return ss[0] < Qs[0] + fs && ss[0] + 1 > Qs[0] - fs && ss[1] < Qs[1] + iQ.i.Dy && ss[1] + 1 > Qs[1] && ss[2] < Qs[2] + fs && ss[2] + 1 > Qs[2] - fs
    }

    function zf(ss, Qs) {
      return ss.getClientOption(Qs, "blockReach") + 1
    }
    class Yf {
      constructor(ss, Qs, fs) {
        this.api = ss, this.localPlayerId = Qs, this.foreseen = fs, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(ss) {
        this.cells = ss
      }
      playerMoved() {
        return gf(this.api.getPositionView(this.localPlayerId)).some(((ss, Qs) => ss !== this.playerCells[Qs]))
      }
      aB(ss) {
        const Qs = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...gf(Qs)), this.next = this.pickFrom(null === ss ? [Qs[0], Qs[1] + 1, Qs[2]] : (0, pf.e)(ss), (() => !1)), this.next
      }
      pickFrom(ss, Qs) {
        const fs = this.api.getPositionView(this.localPlayerId),
          Ts = [fs[0], fs[1] + iQ.i.Dy * iQ.i.playerEyeToHeightRatio, fs[2]],
          ws = zf(this.api, this.localPlayerId),
          {
            cells: Ds
          } = this,
          Ks = ss => [Ds[ss], Ds[ss + 1], Ds[ss + 2]],
          ls = function(ss, Qs, fs, Ts, ws, Ds) {
            let Ks = -1,
              ls = -1,
              Fs = 1 / 0;
            for (let vs = 0; vs < ss.length; vs += Qs) {
              const Qs = (Ds(vs) ? 2 : 0) + (Ts(vs) ? 1 : 0);
              if (Qs < ls || ws(vs)) continue;
              const Us = (ss[vs] + .5 - fs[0]) ** 2 + (ss[vs + 1] + .5 - fs[1]) ** 2 + (ss[vs + 2] + .5 - fs[2]) ** 2;
              (Qs > ls || Us < Fs) && (Ks = vs, ls = Qs, Fs = Us)
            }
            return Ks
          }(Ds, 4, ss, (ss => 1 === Ds[ss + 3]), (ss => {
            const Ts = Ks(ss);
            return Ef(Ts, fs) || this.foreseen.has(Ts.join()) || Qs(Ts)
          }), (ss => function(ss, Qs, fs) {
            return (Qs[0] + .5 - ss[0]) ** 2 + (Qs[1] + .5 - ss[1]) ** 2 + (Qs[2] + .5 - ss[2]) ** 2 <= fs ** 2
          }(Ts, Ks(ss), ws)));
        return -1 === ls ? null : Ks(ls)
      }
    }

    function gf(ss) {
      let [Qs, fs, Ts] = ss;
      const ws = iQ.i.wy / 2;
      return [Math.floor(Qs), Math.floor(fs), Math.floor(Ts), Math.floor(Qs - ws), Math.floor(Qs + ws), Math.floor(fs + iQ.i.Dy), Math.floor(Ts - ws), Math.floor(Ts + ws)]
    }
    class bf {
      constructor(ss, Qs, fs) {
        this.api = ss, this.localPlayerId = Qs, this.pickNext = fs, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(ss) {
        const [Qs, , fs] = ss.cameraDirection, Ts = Math.hypot(Qs, fs);
        Ts > .001 && (this.heading = [Qs / Ts, fs / Ts])
      }
      tapped(ss, Qs, fs) {
        const Ts = zf(this.api, this.localPlayerId),
          {
            origin: ws,
            direction: Ds
          } = this.api.getActionRay(),
          Ks = [...ws],
          ls = [
            [Ks, [Ks[0] + Ds[0] * Ts, Ks[1] + Ds[1] * Ts, Ks[2] + Ds[2] * Ts]]
          ];
        null !== ss && ls.push([Ks, (0, pf.e)(ss)]), this.tap = {
          lines: ls,
          next: Qs,
          ms: fs
        }
      }
      filled(ss, Qs) {
        this.tap = null, this.turnFrom(ss, Qs), this.retry(Qs)
      }
      arrived(ss, Qs) {
        const {
          tap: fs
        } = this;
        if (null === fs || Qs - fs.ms > 1500) return null;
        const Ts = (0, pf.e)(ss);
        return (0, pf.i)(fs.next, ss) || fs.lines.some((ss => {
          let [Qs, fs] = ss;
          return function(ss, Qs, fs) {
            const Ts = [fs[0] - Qs[0], fs[1] - Qs[1], fs[2] - Qs[2]],
              ws = [ss[0] - Qs[0], ss[1] - Qs[1], ss[2] - Qs[2]],
              Ds = Ts[0] ** 2 + Ts[1] ** 2 + Ts[2] ** 2,
              Ks = 0 === Ds ? 0 : Math.min(1, Math.max(0, (ws[0] * Ts[0] + ws[1] * Ts[1] + ws[2] * Ts[2]) / Ds));
            return Math.hypot(ws[0] - Ts[0] * Ks, ws[1] - Ts[1] * Ks, ws[2] - Ts[2] * Ks)
          }(Ts, Qs, fs) <= .9
        })) ? (this.tap = null, this.turnFrom(ss, Qs), fs.ms) : null
      }
      turnFrom(ss, Qs) {
        this.pending = {
          from: ss,
          ms: Qs,
          turnMs: Math.max(50, Math.min(250, Qs - this.lastFillMs))
        }, this.lastFillMs = Qs
      }
      retry(ss) {
        const {
          pending: Qs
        } = this;
        if (null === Qs) return;
        if (ss - Qs.ms > 1500) return void(this.pending = null);
        const fs = this.pickNext((0, pf.e)(Qs.from), (ss => (0, pf.i)(ss, Qs.from)));
        if (null === fs) return;
        this.pending = null;
        const {
          turning: Ts
        } = this;
        if (null !== Ts && ss < Ts.endMs && (0, pf.i)(Ts.to, fs)) return;
        const ws = this.api.getActionRay().origin,
          Ds = [fs[0] + .5 - ws[0], fs[1] + .5 - ws[1], fs[2] + .5 - ws[2]],
          Ks = Math.hypot(Ds[0], Ds[2]);
        if (Ks < .3) {
          const ss = Math.max(Ks, .001);
          Ds[0] = this.heading[0] * ss, Ds[2] = this.heading[1] * ss
        }
        this.api.turnCamera(Ds, Qs.turnMs), this.turning = {
          to: fs,
          endMs: ss + Qs.turnMs
        }
      }
    }
    class Wf {
      constructor(ss, Qs, fs, Ts) {
        this.api = ss, this.localPlayerId = Qs, this.juice = fs, this.tracker = Ts, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new VQ(ss), this.meshes = new EQ.l(ss), this.outline = new Vf(ss), this.nextCell = new Yf(ss, Qs, this.foreseen), this.turn = new bf(ss, Qs, ((ss, Qs) => this.nextCell.pickFrom(ss, Qs)))
      }
      GH(ss) {
        const Qs = "active" === ss[0] ? `${ss[1]}|${ss[3]}|${ss[4]}|${ss[5]}|${ss[6]}` : "";
        if ("active" !== ss[0]) "built" === ss[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , fs, Ts, ws, Ds] = ss;
          Qs !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = fs) : fs === this.layerY ? this.burstUnlisted(Ts) : fs > this.layerY && this.finishLayer(fs), this.layerY = fs, this.layerCells.has(fs) || this.layerCells.set(fs, Ts.filter(Xf)), this.ghostCells = Ts, this.palette = ws, this.occupiedCells = Ds
        }
        Qs !== this.blueprint && (this.tracker.show("active" === ss[0] && ss[2] ? {
          id: ss[1],
          y: ss[4]
        } : null), this.blueprint = Qs, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((ss => this.api.blockNameToBlockId(ss))), this.chunkWatch.watch([...this.ghostCells.filter(Xf), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(ss) {
        this.burstUnlisted([]), ss > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = ss)
      }
      kH() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const ss = performance.now();
        let Qs = !1;
        for (const [Ts, ws] of this.foreseen) {
          var fs;
          if (ss - ws > 1e3) this.foreseen.delete(Ts), Qs = !0, (null === (fs = this.lastFilled) || void 0 === fs ? void 0 : fs.join()) === Ts && (this.lastFilled = this.lastSeenFilled)
        }(Qs || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(ss) {
        const Qs = new Set;
        for (let ws = 0; ws < ss.length; ws += 4) Qs.add(`${ss[ws]},${ss[ws+1]},${ss[ws+2]}`);
        const fs = [],
          {
            ghostCells: Ts
          } = this;
        for (let ws = 0; ws < Ts.length; ws += 4) {
          const ss = `${Ts[ws]},${Ts[ws+1]},${Ts[ws+2]}`;
          !Qs.has(ss) && this.open.delete(ss) && fs.push(this.filledCell(ws))
        }
        this.burst(fs)
      }
      refresh() {
        const {
          ghostCells: ss,
          palette: Qs,
          occupiedCells: fs
        } = this, Ts = new EQ.k, ws = new Set, Ds = [], Ks = [];
        let ls = 0;
        for (let Fs = 0; Fs < ss.length; Fs += 4) {
          const [fs, vs, Us, Hs] = [ss[Fs], ss[Fs + 1], ss[Fs + 2], ss[Fs + 3]], as = this.api.getBlockId(fs, vs, Us), Bs = `${fs},${vs},${Us}`, Os = IQ(this.blockIds[Hs], as);
          !Os && pQ(as) ? Ts.add(fs, vs, Us, qQ(Qs[Hs]), EQ.h, (0, mQ.g)(Qs[Hs])) : Os ? this.open.has(Bs) && Ds.push(this.filledCell(Fs)) : Ts.add(fs, vs, Us, EQ.e, EQ.c), Os || ls++, !Os && this.api.isBlockInLoadedChunk(fs, vs, Us) && (ws.add(Bs), Ks.push(fs, vs, Us, pQ(as) ? 0 : 1))
        }
        this.open = ws, this.nextCell.setCells(Ks), this.tracker.update(this.layerY, this.topLayerY, ls);
        for (let Fs = 0; Fs < fs.length; Fs += 3) {
          const [ss, Qs, ws] = [fs[Fs], fs[Fs + 1], fs[Fs + 2]];
          pQ(this.api.getBlockId(ss, Qs, ws)) || Ts.add(ss, Qs, ws, EQ.e, EQ.c)
        }
        this.meshes.show(Ts.toArray()), this.burst(Ds), this.showNext(), this.turn.retry(performance.now())
      }
      burst(ss) {
        const Qs = performance.now(),
          fs = [];
        for (const [ws, Ds, Ks] of ss) {
          const ss = [ws, Ds, Ks];
          this.lastSeenFilled = ss, this.foreseen.delete(ss.join()) || fs.push(ss)
        }
        const Ts = this.isHolding(Qs);
        for (const ws of fs) {
          if (this.lastFilled = ws, Ts && this.pressFilled) {
            this.turn.filled(ws, Qs);
            continue
          }
          const ss = this.turn.arrived(ws, Qs);
          if (null !== ss) {
            this.pressFilled = Ts;
            for (const [Qs, fs] of this.foreseen) fs <= ss && this.foreseen.delete(Qs)
          }
        }
        this.juice.filled(ss)
      }
      showNext() {
        var ss;
        this.outline.show(null !== (ss = this.aimed) && void 0 !== ss ? ss : this.nextCell.aB(this.lastFilled))
      }
      afterRender(ss) {
        var Qs;
        this.turn.look(ss);
        const fs = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === fs ? null : fs.position), this.outline.show(null !== (Qs = this.aimed) && void 0 !== Qs ? Qs : this.nextCell.get())
      }
      isHolding(ss) {
        return null !== this.altMs && ss - this.altMs <= 500
      }
      attemptAltAction(ss) {
        const Qs = performance.now();
        if (this.isHolding(Qs) || (this.pressFilled = !1), this.altMs = Qs, this.pressFilled) return "preventPlacement";
        const fs = this.findAimed(ss);
        if (null !== fs) return this.foreseen.set(fs.join(), Qs), this.lastFilled = fs, this.aimed = null, this.showNext(), this.turn.filled(fs, Qs), this.pressFilled = !0, "preventPlacement";
        {
          const fs = this.nextCell.get();
          null !== fs && this.turn.tapped(ss, fs, Qs)
        }
      }
      holdPressOnEntity() {
        const ss = performance.now();
        this.pressFilled && this.isHolding(ss) && (this.altMs = ss)
      }
      findAimed(ss) {
        return function(ss, Qs, fs, Ts, ws, Ds, Ks) {
          const ls = ss.WTs(Qs),
            Fs = null === ls || null === ss.blockNameToBlockId(ls.name, !0) ? null : ls.name,
            vs = ss.getPositionView(Qs),
            {
              origin: Us,
              direction: Hs
            } = ss.getActionRay(),
            as = uf(Ts, {
              from: Us,
              dir: Hs,
              reach: zf(ss, Qs),
              solid: fs
            }, (Qs => {
              const fs = [Ts[Qs], Ts[Qs + 1], Ts[Qs + 2]];
              return !IQ(ws[Ts[Qs + 3]], ss.getBlockId(...fs)) && !Ks.has(fs.join()) && ss.isBlockInLoadedChunk(...fs) && !Ef(fs, vs)
            }), (ss => null === Fs || Fs === xQ(ws[Ts[ss + 3]])), (ss => null !== Ds && Ts[ss] === Ds[0] && Ts[ss + 1] === Ds[1] && Ts[ss + 2] === Ds[2]));
          return -1 === as ? null : [Ts[as], Ts[as + 1], Ts[as + 2]]
        }(this.api, this.localPlayerId, ss, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(ss) {
        const {
          ghostCells: Qs
        } = this, [fs, Ts, ws] = qQ(this.palette[Qs[ss + 3]]);
        return [Qs[ss], Qs[ss + 1], Qs[ss + 2], fs, Ts, ws]
      }
    }

    function Xf(ss, Qs) {
      return Qs % 4 !== 3
    }
    class Rf {
      constructor(ss) {
        this.api = ss, this.sent = !1
      }
      kH() {
        this.sent || ls.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendCommand("plotsentered"))
      }
    }
    var Pf = fs(3052),
      of = fs(41224);

    function Sf(ss, Qs, fs) {
      const Ts = [255 * ss, 255 * Qs, 255 * fs],
        [ws, Ds, Ks] = Ts.map((ss => ss + .4 * (255 - ss)));
      return {
        texture: "square_particle",
        gH: 48,
        minLifeTime: .3 / of.c,
        maxLifeTime: .55 / of.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * of.c * of.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...Ts, 1],
          maxColor: [ws, Ds, Ks, 1]
        }, {
          timeFraction: 1,
          minColor: [...Ts, 0],
          maxColor: [ws, Ds, Ks, 0]
        }],
        blendMode: Pf.g.Standard
      }
    }
    const sT = {
      texture: "glint",
      mipmaps: !1,
      gH: 96,
      minLifeTime: .5 / of.c,
      maxLifeTime: .9 / of.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * of.c * of.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Pf.g.OneOne
    };
    class QT {
      constructor(ss, Qs) {
        this.api = ss, this.localPlayerId = Qs, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(ss) {
        if (this.api.particlesEnabled())
          for (const [Qs, fs, Ts, ws, Ds, Ks] of ss.slice(0, 3)) {
            const ss = `${ws},${Ds},${Ks}`;
            let ls = this.chips.get(ss);
            void 0 === ls && (ls = this.api.createParticles(Sf(ws, Ds, Ks), {
              pos: [Qs + .5, fs + .5, Ts + .5]
            }), this.chips.set(ss, ls));
            for (let Qs = 0; Qs < 8; Qs++) this.setPoint(Qs, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            ls.emitPoints([Qs + .5, fs + .5, Ts + .5], this.points, 8)
          }
      }
      layerDone(ss) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const Qs = ss.length / 3;
        if (0 === Qs || !this.api.particlesEnabled()) return;
        const fs = Math.min(Qs, 48),
          [Ts, ws, Ds] = [ss[0] + .5, ss[1] + 1, ss[2] + .5];
        let Ks = 0;
        for (let ls = 0; ls < fs; ls++) {
          const Fs = 3 * Math.floor(ls * Qs / fs);
          for (let Qs = 0; Qs < 2; Qs++) this.setPoint(Ks++, ss[Fs] + Math.random() - Ts, ss[Fs + 1] + 1 - ws, ss[Fs + 2] + Math.random() - Ds, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(sT, {
          pos: [Ts, ws, Ds]
        }), this.sparkles.emitPoints([Ts, ws, Ds], this.points, Ks)
      }
      dispose() {
        var ss;
        for (const Qs of this.chips.values()) Qs.stop();
        this.chips.clear(), null === (ss = this.sparkles) || void 0 === ss || ss.stop(), this.sparkles = null
      }
      setPoint(ss, Qs, fs, Ts, ws) {
        const Ds = 4 * ss;
        this.points[Ds] = Qs, this.points[Ds + 1] = fs, this.points[Ds + 2] = Ts, this.points[Ds + 3] = ws
      }
    }
    const fT = "SpecialAction1",
      TT = "KeyY",
      wT = "KeyX";

    function DT(ss) {
      let {
        placement: Qs
      } = ss;
      const fs = (0, Fs.i)(WQ, Qs.getView()),
        {
          t: Ts
        } = (0, Us.D)(),
        {
          isTouchScreen: ws
        } = (0, ls.o)(["isTouchScreen"]),
        Ks = (0, Ds.useContext)(Gs),
        Hs = null !== fs,
        Os = Hs && !fs.blocked && !fs.waiting;
      if ((0, ns.e)((ss => Hs && !ss.repeat && !(0, Ns.isTypingInInput)() && !(0, Bs.j)() && !ws), (ss => {
          const fs = function(ss, Qs, fs) {
            if (ss === wT) return Qs.stop;
            if (ss === TT) return fs ? Qs.build : lT;
            return vs.s[fT].includes(ss) ? Qs.rotate : null
          }(ss.code, Qs, Os);
          null !== fs && (ss.stopPropagation(), fs())
        })), !Hs) return null;
      let Ms = ws ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return fs.blocked ? Ms = "plotsGame:placementOffPlot" : fs.toClear > 0 ? Ms = "plotsGame:placementClear" : "placeSpot" !== Ks.hint && "placeBuild" !== Ks.hint || (Ms = null), (0, xs.jsx)(As.f, {
        placement: "bottom",
        children: (0, xs.jsxs)("div", {
          ref: Ks.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, xs.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: Ts(Ls(fs.id).displayName.translationKey)
          }), null !== Ms && (0, xs.jsx)("div", {
            className: as()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: fs.refusals > 0
            }),
            children: Ts(Ms)
          }, fs.refusals), (0, xs.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, xs.jsxs)(Hf.h, {
              onClick: Qs.rotate,
              children: [(0, xs.jsx)(KT, {
                noaAction: fT
              }), Ts("plotsGame:placementRotate")]
            }), (0, xs.jsxs)(Hf.J, {
              onClick: Qs.stop,
              children: [(0, xs.jsx)(KT, {
                keyCode: wT
              }), Ts("general:cancel")]
            }), (0, xs.jsx)("span", {
              ref: Ks.buildRef,
              className: as()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === Ks.hint && Os && ws
              }),
              children: (0, xs.jsxs)(Hf.o, {
                disabled: !Os,
                onClick: Qs.build,
                children: [(0, xs.jsx)(KT, {
                  keyCode: TT
                }), Ts("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function KT(ss) {
      return (0, xs.jsx)(es.e, {
        className: "PlotsPlacementKey",
        ...ss
      })
    }

    function lT() {}
    var FT = fs(3405),
      vT = fs(35856),
      UT = fs(2192),
      HT = fs(1335);
    const aT = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function BT(ss) {
      let {
        hud: Qs
      } = ss;
      const fs = (0, Fs.i)(TQ, Qs.getPlot()),
        [Ts, ws] = (0, Ds.useState)(null),
        Ks = (0, vT.m)(Ts);
      if ("none" === fs[0]) return null;
      const [, ls, vs, Us, Hs, Bs] = fs;
      return (0, xs.jsx)("div", {
        className: as()("PlotsPlotBannerContainer", {
          Below: Ks
        }),
        children: (0, xs.jsx)(OT, {
          plotX: ls,
          plotZ: vs,
          ownerName: Us,
          ownerId: Hs,
          relation: Bs,
          plaqueRef: ws
        }, `${ls},${vs}`)
      })
    }

    function OT(ss) {
      var Qs, fs;
      let {
        plotX: Ts,
        plotZ: ws,
        ownerName: Ds,
        ownerId: Ks,
        relation: ls,
        plaqueRef: Fs
      } = ss;
      const {
        t: vs
      } = (0, Us.D)(), Hs = (0, UT.f)("hiddenPlayerNames"), Bs = (0, UT.f)("players"), Os = null === Ks ? null : null !== (Qs = null === (fs = Bs.byId[Ks]) || void 0 === fs ? void 0 : fs.cosmetics) && void 0 !== Qs ? Qs : null, As = vs("plotsGame:plotBannerCoords", {
        x: Ts,
        z: ws
      }), ys = "own" === ls || null !== Ds;
      return (0, xs.jsxs)("div", {
        ref: Fs,
        className: as()("PlotsPlotBanner", {
          Own: "own" === ls,
          Shared: "shared" === ls
        }),
        role: "status",
        children: [(0, xs.jsxs)("span", {
          className: as()("PlotsPlotBannerSeal", {
            Face: null !== Os
          }),
          children: [null !== Os && (0, xs.jsx)(FT.c, {
            cosmetics: Os
          }), null === Os && (0, xs.jsx)(Ms.e, {
            name: aT[ls]
          })]
        }), (0, xs.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, xs.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === ls && vs("plotsGame:plotBannerYours"), "own" !== ls && null !== Ds && vs("plotsGame:plotBannerOwner", {
              name: (0, HT.g)(Ds, Hs)
            }), !ys && As]
          }), ys && (0, xs.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [As, "shared" === ls && (0, xs.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: vs("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const AT = function(ss, Qs, fs, Ts) {
      let {
        localPlayerId: ws
      } = Ts;
      const ls = new KQ;
      let Fs = null,
        vs = null,
        Us = null,
        Hs = null,
        as = null,
        Bs = null;
      const Os = [];
      return {
        onCreate: ss => {
          Fs = new QT(ss, ws);
          const Qs = new fQ;
          vs = new Wf(ss, ws, Fs, Qs), Us = new RQ(ss, ws), Hs = new ps(ss, Us), as = new Uf(ss, ws, vs.nextCell), Bs = new Rf(ss), Os.push((0, Ks.L)((0, Ds.createElement)(lf, {
            hud: ls,
            guide: as,
            tracker: Qs,
            placement: Us
          }, (0, Ds.createElement)(BT, {
            hud: ls
          }), (0, Ds.createElement)(ms, {
            journal: Hs
          }), (0, Ds.createElement)(ff, {
            placement: Us
          }), (0, Ds.createElement)(DT, {
            placement: Us
          })), {
            content: (0, Ds.createElement)(rf, {
              journal: Hs,
              hud: ls,
              guide: as
            })
          }))
        },
        kH: () => {
          Bs.kH(), vs.kH(), Us.kH(), Hs.kH()
        },
        onPlayerAttemptAltAction: (ss, Qs, fs, Ts, ws, Ds) => {
          if (null !== Ds) return void vs.holdPressOnEntity();
          const Ks = void 0 === Qs ? null : [Qs, fs, Ts];
          return vs.attemptAltAction(Ks)
        },
        onPlayerClickUp: () => {
          vs.endPress()
        },
        onAfterRender: (ss, Qs) => {
          Us.afterRender(Qs), vs.afterRender(Qs), as.afterRender(Qs)
        },
        onClose: () => {
          for (const ss of Os) ss();
          Fs.dispose(), vs.dispose(), Us.dispose(), Fs = null, vs = null, Us = null, Hs = null, as = null, Bs = null
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          if ("plotsPlot" === ss) ls.receivePlot(Qs);
          else if ("plotsBlueprint" === ss) {
            const ss = Qs;
            vs.GH(ss), Us.GH(ss)
          } else "plotsJournal" === ss ? Hs.GH(Qs) : "plotsJournalOpen" === ss ? Hs.openFromServer(Qs) : "plotsPreviewEnd" === ss ? Us.endFromServer() : "plotsGuide" === ss ? ls.receiveGuide(Qs) : "plotsGuideDone" === ss && ls.receiveGuideDone()
        }
      }
    }
  },
  40515: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => ls
    });
    var Ts = fs(40512);
    const ws = 5,
      Ds = [0, 0, 0],
      Ks = {
        x: 0,
        y: 0,
        distSq: 0
      };

    function ls(ss, Qs, fs, ls, Fs, vs) {
      let [Us, Hs, as] = ls;
      const Bs = (Us + .5 - fs[0]) ** 2 + (Hs - fs[1]) ** 2 + (as + .5 - fs[2]) ** 2;
      let Os = null;
      Bs <= vs ** 2 && (Ds[0] = Us + .5, Ds[1] = Hs + Fs, Ds[2] = as + .5, Os = Qs.projectWorldPosToViewport(Ds));
      const As = null !== Os && Os.x > -ws && Os.x < 100 + ws && Os.y > -ws && Os.y < 100 + ws;
      return (0, Ts.f)(ss, !As), As ? (Ks.x = Os.x, Ks.y = Os.y, Ks.distSq = Bs, Ks) : null
    }
  },
  41224: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts,
      g: () => Ds
    });
    const Ts = 1 / .6,
      ws = {
        kind: "smokePuff"
      };
    class Ds {
      constructor(ss, Qs, fs) {
        this.style = ss, this.gH = Qs, this.half = fs, this.particles = null, this.lastFrame = -1
      }
      emit(ss, Qs, fs) {
        let Ds = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return fs !== this.lastFrame && (this.lastFrame = fs, this.particles || (this.particles = ss.createParticles(function(ss, Qs) {
          const [
            [fs, Ds, Ks],
            [ls, Fs, vs]
          ] = ss.colours;
          return {
            texture: ss.soft ? ws : "square_particle",
            gH: Qs,
            minLifeTime: ss.life[0] / Ts,
            maxLifeTime: ss.life[1] / Ts,
            minEmitPower: ss.power[0] * Ts,
            maxEmitPower: ss.power[1] * Ts,
            minSize: ss.size[0],
            maxSize: ss.size[1],
            emitRate: 0,
            gravity: [0, ss.lift * Ts * Ts, 0],
            dir1: [-ss.spread, 1, -ss.spread],
            dir2: [ss.spread, 1, ss.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [fs, Ds, Ks, ss.alpha],
              maxColor: [ls, Fs, vs, ss.alpha]
            }, {
              timeFraction: 1,
              minColor: [fs, Ds, Ks, 0],
              maxColor: [ls, Fs, vs, 0]
            }],
            blendMode: ss.blendMode
          }
        }(this.style, this.gH), {
          pos: Qs,
          half: this.half
        })), this.particles.moveTo(Qs, this.half), this.particles.emit(Ds), !0)
      }
      dispose() {
        var ss;
        null === (ss = this.particles) || void 0 === ss || ss.stop(), this.particles = null
      }
    }
  },
  41603: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      i: () => ls,
      k: () => Fs
    });
    const Ts = new Map,
      ws = [];

    function Ds() {
      for (const ss of ws) ss()
    }

    function Ks(ss) {
      var Qs;
      return Ts.set(ss, (null !== (Qs = Ts.get(ss)) && void 0 !== Qs ? Qs : 0) + 1), Ds(), () => {
        const Qs = Ts.get(ss) - 1;
        0 === Qs ? Ts.delete(ss) : Ts.set(ss, Qs), Ds()
      }
    }

    function ls() {
      return [...Ts.keys()]
    }

    function Fs(ss) {
      ws.push(ss)
    }
  },
  38862: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => xs,
      B: () => qs,
      D: () => ms,
      H: () => ps,
      J: () => is,
      e: () => Fs,
      g: () => ds,
      j: () => ls,
      m: () => Is,
      o: () => Zs,
      q: () => Gs,
      u: () => us,
      v: () => rs,
      z: () => hs
    });
    var Ts = fs(34);
    const ws = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ds = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ks = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ls = Ds.filter((ss => "docsButton" !== ss)),
      Fs = Ks.filter((ss => "aiHelperButton" !== ss)),
      vs = "codeEditorTutorials",
      Us = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Hs = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let as = null,
      Bs = null;
    const Os = new Set,
      As = new Set;
    let Ms = null;
    const ys = new Set,
      es = new Set;

    function ns() {
      es.forEach((ss => {
        ss()
      }))
    }

    function Ns() {
      if (!as) {
        const ss = Ts.k.getItem(vs);
        as = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ss && null !== ss ? ss : {}
        }
      }
      return as
    }

    function cs(ss) {
      const Qs = Ns();
      Qs[ss] || (as = {
        ...Qs,
        [ss]: !0
      }, Ts.k.setItem(vs, as))
    }

    function Gs(ss) {
      return "docsOverview" === ss ? Ds : "aiHelperOverview" === ss ? Ks : Bs ? ws[Bs] : []
    }

    function Cs(ss) {
      return ("worldCodeButton" !== ss || !Ns().worldCodeIntroShown) && !ys.has(ss)
    }

    function ks(ss) {
      var Qs;
      return (null === (Qs = Ms) || void 0 === Qs ? void 0 : Qs.name) === ss ? Ms.stepsDone : Os
    }

    function hs(ss, Qs) {
      if (! function(ss) {
          return Ms ? Ms.name === ss : "welcome" === ss
        }(ss) || !Cs(Qs) || ks(ss).has(Qs)) return !1;
      if (Ms) return !0;
      const fs = Us[Qs];
      return fs ? !Ns()[fs] || As.has(Qs) : !Ns()[Hs[ss]]
    }

    function Zs(ss) {
      var Qs;
      return null !== (Qs = Gs(ss).find((Qs => hs(ss, Qs)))) && void 0 !== Qs ? Qs : null
    }

    function Ls(ss) {
      var Qs;
      cs(Hs[ss]), (null === (Qs = Ms) || void 0 === Qs ? void 0 : Qs.name) === ss && (Ms = null)
    }

    function ds(ss) {
      const Qs = (Ms ? [Ms.name] : ["welcome", "docsOverview"]).find((Qs => Zs(Qs) === ss));
      if (!Qs) return;
      ks(Qs).add(ss);
      const fs = Us[ss];
      fs && (cs(fs), Ms || As.add(ss)), null === Zs(Qs) && Ls(Qs), ns()
    }

    function ts(ss, Qs) {
      const fs = Gs(ss),
        Ts = ks(ss);
      for (let ws = fs.indexOf(Qs) - 1; ws >= 0; ws--)
        if (Ts.has(fs[ws]) && Cs(fs[ws])) return fs[ws];
      return null
    }

    function rs(ss, Qs) {
      return null !== ts(ss, Qs)
    }

    function us(ss, Qs) {
      const fs = ts(ss, Qs);
      fs && (ks(ss).delete(fs), ns())
    }

    function Is(ss) {
      Ls(ss), "welcome" === ss && Gs("welcome").forEach((ss => {
        const Qs = Us[ss];
        Qs && cs(Qs)
      })), ns()
    }

    function ps(ss) {
      Ms = {
        name: ss,
        stepsDone: new Set
      }, ns()
    }

    function xs() {
      (Ms || 0 !== Os.size || 0 !== As.size) && (Ms = null, Os.clear(), As.clear(), ns())
    }

    function qs(ss, Qs) {
      const fs = Qs ? ss : Bs === ss ? null : Bs;
      fs !== Bs && (Bs = fs, ns())
    }

    function ms(ss, Qs) {
      ys.has(ss) === Qs && (Qs ? ys.delete(ss) : ys.add(ss), ns())
    }

    function is(ss) {
      return es.add(ss), () => {
        es.delete(ss)
      }
    }
  },
  40512: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks,
      f: () => Ds
    });
    const Ts = new WeakMap;

    function ws(ss) {
      let Qs = Ts.get(ss);
      return Qs || (Qs = {
        hidden: ss.hidden,
        x: NaN,
        y: NaN
      }, Ts.set(ss, Qs)), Qs
    }

    function Ds(ss, Qs) {
      const fs = ws(ss);
      fs.hidden !== Qs && (fs.hidden = Qs, ss.hidden = Qs)
    }

    function Ks(ss, Qs, fs) {
      const Ts = ws(ss);
      Ts.x === Qs && Ts.y === fs || (Ts.x = Qs, Ts.y = fs, ss.style.translate = `${Qs}vw ${fs}vh`)
    }
  },
  40435: (ss, Qs, fs) => {
    fs.d(Qs, {
      B: () => Ns,
      C: () => as,
      G: () => As,
      H: () => ys,
      I: () => ws,
      b: () => Us,
      c: () => Fs,
      f: () => ns,
      j: () => vs,
      l: () => ls,
      n: () => Ks,
      p: () => Ds,
      r: () => Cs,
      t: () => Bs,
      v: () => Gs,
      w: () => ks,
      z: () => cs
    });
    var Ts = fs(10749);

    function ws(ss) {
      return Math.floor(ss).toLocaleString("en-US")
    }
    const Ds = 2e3,
      Ks = .005,
      ls = .001,
      Fs = 2,
      vs = "Fluid Tank",
      Us = "Coolant Mixer",
      Hs = 144;

    function as(ss) {
      const Qs = ss.split("|")[0];
      return (0, Ts.k)(Qs) ? Qs === Ts.c ? "cryo" : "water" : null
    }
    const Bs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 1, 0],
        [0, -1, 0],
        [0, 0, 1],
        [0, 0, -1]
      ],
      Os = 63;

    function As(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      const fs = Qs ? function(ss, Qs, fs) {
        const Ts = Bs.findIndex((Ts => {
          let [ws, Ds, Ks] = Ts;
          return ws === ss && Ds === Qs && Ks === fs
        }));
        return Ts < 0 ? 0 : 1 << Ts
      }(Qs[0], Qs[1], Qs[2]) : 0;
      return "maker" === ss ? {
        kind: ss,
        faces: fs
      } : "user" === ss ? {
        kind: ss,
        faces: Os & ~fs
      } : {
        kind: ss,
        faces: Os
      }
    }

    function Ms(ss) {
      return "pipe" === ss || "tank" === ss || "maker" === ss
    }

    function ys(ss, Qs, fs) {
      return 0 !== (ss.faces & 1 << fs) && 0 !== (Qs.faces & 1 << (1 ^ fs)) && (Ms(ss.kind) || Ms(Qs.kind))
    }
    const es = (ss, Qs, fs, Ts) => ({
        input: ss,
        inputAmount: Ts,
        output: Qs,
        outputAmount: fs
      }),
      ns = {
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
          recipes: [es("Uranium Grit", "Uranium Pellet", 1, 12), es("Spent Pellet", "Plutonium Pellet", 1, 4)],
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
          recipes: [es("Biomass", "", 0, 1)],
          powerPerOp: 720,
          waterPerOp: 144,
          cryoMade: Hs,
          couplable: !0,
          couplerSlot: 1
        }
      };

    function Ns(ss, Qs) {
      return 1e3 * (null !== Qs && void 0 !== Qs ? Qs : 0) / ss.opMs
    }

    function cs(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
      const fs = Ns(ns["Coolant Mixer"], Hs) * Qs;
      return ss <= 0 ? 0 : Math.ceil(ss / fs - 1e-9)
    }
    const Gs = "baf2Water",
      Cs = "baf2waterclose",
      ks = "baf2wateropen"
  },
  41593: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => Ks,
      g: () => Hs
    });
    var Ts = fs(10664),
      ws = fs(10698),
      Ds = fs(10712);
    const Ks = [0, 0, 0, 1, 1, 1],
      ls = (0, ws.d)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Fs = (0, ws.d)([
        [3, 0, 3, 5, 5, 5]
      ]),
      vs = (0, ws.d)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Us = [0, 1, 2, 3].map((ss => (0, ws.d)((0, ws.o)([
        [3, 2, 0, 5, 7, 3]
      ], ss))));

    function Hs(ss) {
      const {
        KM: Qs,
        model: fs,
        blockModel: ws,
        meta: Hs
      } = Ts.i[ss];
      return void 0 !== Qs ? Qs : "CentreCross" === fs ? ls : null !== ws && void 0 !== ws && ws.startsWith("torch") ? Hs.halfblockPlacement === Ds.d.side ? Us[Hs.rot - 1] : Hs.halfblockPlacement === Ds.d.top ? vs : Fs : Ks
    }
  },
  40422: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Is,
      e: () => ps
    });
    var Ts = fs(10664),
      ws = fs(10707);
    const Ds = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
      [0, 1, 0],
      [0, -1, 0]
    ];
    var Ks = fs(10717),
      ls = fs(40239),
      Fs = fs(10712);
    const vs = {
      1: [0, -1],
      2: [-1, 0],
      3: [0, 1],
      4: [1, 0]
    };

    function Us(ss) {
      let [Qs, fs] = ss;
      return [-fs, Qs]
    }

    function Hs(ss, Qs) {
      return ss[0] === Qs[0] && ss[1] === Qs[1]
    }

    function as(ss, Qs) {
      return ss[0] * Qs[0] + ss[1] * Qs[1] === 0
    }
    const Bs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];
    var Os = fs(10745);

    function As(ss, Qs, fs, Ts, ws) {
      return Qs < Os.u || Qs >= Os.u + Os.v || Math.floor(ss / Os.z) === Math.floor(Ts / Os.z) && Math.floor(fs / Os.z) === Math.floor(ws / Os.z)
    }
    const Ms = "Splitter",
      ys = "Sorting Gate",
      es = new Set(Os.O),
      ns = new Set([...Os.O, "Belt Loader", "Fast Loader", ys]),
      Ns = new Set(Os.y),
      cs = [
        [1, 0, 0],
        [-1, 0, 0],
        [0, 0, 1],
        [0, 0, -1],
        [0, 1, 0],
        [0, -1, 0]
      ];

    function Gs(ss) {
      var Qs, fs;
      return null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.meta.rootName) && void 0 !== Qs ? Qs : ""
    }

    function Cs(ss) {
      return Gs(ss) === Os.l && (0, Os.Z)(Ts.i[ss].name)
    }
    var ks = fs(10710),
      hs = fs(10722);
    const Zs = [
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function Ls(ss) {
      var Qs, fs;
      const ws = null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.meta;
      return (null === ws || void 0 === ws ? void 0 : ws.rootName) !== hs.l ? null : {
        rot: null !== (fs = ws.rot) && void 0 !== fs ? fs : 1,
        half: (0, hs.c)(ws.rootName, ws.metaStr)
      }
    }

    function ds(ss, Qs, fs, Ts) {
      return Ls(ss(Qs, fs, Ts))
    }

    function ts(ss, Qs, fs, Ts, ws) {
      let {
        rot: Ds,
        half: Ks
      } = ws;
      const [ls, Fs] = (0, hs.i)(Ds, Ks), vs = ds(ss, Qs + ls, fs, Ts + Fs);
      return null !== vs && vs.rot === Ds && vs.half === hs.n[Ks]
    }
    var rs = fs(40427);
    const us = [new class {
      constructor() {
        this.reshapeOffsets = Bs
      }
      handles(ss) {
        var Qs;
        return "Stairs" === (null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.model)
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, Qs, fs, ws, Ds) {
        const Ks = this.stairsOf(Ds),
          ls = this.cornerAt(ss, Qs, fs, ws, Ks),
          vs = Ks.half === Fs.d.top ? "top" : "bot";
        return (0, Ts.l)(`${Ts.i[Ds].meta.rootName}|meta|rot${Ks.rot}|${vs}${null===ls?"":`|${ls}`}`)
      }
      stairsOf(ss) {
        const {
          rot: Qs,
          halfblockPlacement: fs
        } = Ts.i[ss].meta;
        return {
          rot: Qs,
          half: fs
        }
      }
      stairsAt(ss, Qs, fs, Ts) {
        const ws = ss(Qs, fs, Ts);
        return this.handles(ws) ? this.stairsOf(ws) : null
      }
      cornerAt(ss, Qs, fs, Ts, ws) {
        let {
          rot: Ds,
          half: Ks
        } = ws;
        const ls = vs[Ds],
          Fs = ws => {
            let [ls, Fs] = ws;
            const vs = this.stairsAt(ss, Qs + ls, fs, Ts + Fs);
            return null !== vs && vs.rot === Ds && vs.half === Ks
          },
          Bs = this.stairsAt(ss, Qs + ls[0], fs, Ts + ls[1]);
        if (null !== Bs && Bs.half === Ks) {
          const ss = vs[Bs.rot];
          if (as(ls, ss) && !Fs([-ss[0], -ss[1]])) return Hs(ss, Us(ls)) ? "outerLeft" : "outerRight"
        }
        const Os = this.stairsAt(ss, Qs - ls[0], fs, Ts - ls[1]);
        if (null !== Os && Os.half === Ks) {
          const ss = vs[Os.rot];
          if (as(ls, ss) && !Fs(ss)) return Hs(ss, Us(ls)) ? "innerLeft" : "innerRight"
        }
        return null
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Ds, this.rootIds = new Set(ws.i.map((ss => (0, Ts.l)(ss))))
      }
      handles(ss) {
        var Qs;
        const fs = null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.meta;
        return void 0 !== fs && this.rootIds.has(fs.rootId)
      }
      affects(ss) {
        return this.handles(ss)
      }
      placedBy(ss) {
        return Ts.i[ss].meta.rootName === ws.p ? null : ws.p
      }
      shape(ss, Qs, fs, Ds, Ks) {
        const {
          rootId: ls,
          rootName: Fs,
          rot: vs
        } = Ts.i[Ks].meta;
        let Us = 0;
        return ws.x[vs].forEach(((ws, Ks) => {
          var Fs;
          let [Hs, as, Bs] = ws;
          const Os = null === (Fs = Ts.i[ss(Qs + Hs, fs + as, Ds + Bs)]) || void 0 === Fs ? void 0 : Fs.meta;
          (null === Os || void 0 === Os ? void 0 : Os.rootId) === ls && Os.rot === vs && (Us |= 1 << Ks)
        })), (0, Ts.l)((0, ws.g)(Fs, vs, Us))
      }
    }, ...Ks.b.map((ss => new ls.d(ss))), new class {
      constructor() {
        this.reshapeOffsets = cs
      }
      handles(ss) {
        const Qs = Gs(ss);
        return es.has(Qs) || Qs === Os.l
      }
      affects(ss) {
        const Qs = Gs(ss);
        return ns.has(Qs) || Ns.has(Qs) || Qs === Ms || Qs === Os.l || void 0 !== Os.e[Qs]
      }
      shape(ss, Qs, fs, ws, Ds, Ks) {
        const {
          rootName: ls,
          rot: Fs
        } = Ts.i[Ds].meta;
        return ls === Os.l ? Ks ? Ds : function(ss, Qs, fs, ws, Ds) {
          const [Ks, ls] = Os.i[Ds - 1];
          for (let Fs = 1; Fs <= Os.K; Fs++) {
            const [vs, Us] = [Qs - Ks * Fs, ws - ls * Fs], Hs = ss(vs, fs, Us);
            if (Gs(Hs) === Os.l && Ts.i[Hs].meta.rot === Ds && As(Qs, fs, ws, vs, Us)) return (0, Ts.l)((0, Os.bb)(Ds, !Cs(Hs)))
          }
          return (0, Ts.l)((0, Os.bb)(Ds, !1))
        }(ss, Qs, fs, ws, Fs) : (0, Ts.l)((0, Os.P)(ls, Fs, function(ss, Qs, fs, ws, Ds) {
          const [Ks, ls] = Os.i[Ds - 1], Fs = (Ds, Ks) => function(ss, Qs, fs) {
            var ws;
            const Ds = null === (ws = Ts.i[ss]) || void 0 === ws ? void 0 : ws.meta;
            if (!Ds) return !1;
            const Ks = Ds.rootName,
              ls = ns.has(Ks) || Cs(ss);
            if (!ls && !Ns.has(Ks) && Ks !== Ms) return !1;
            const [Fs, vs] = Os.i[Ds.rot - 1];
            if (ls && Fs === -Qs && vs === -fs) return !0;
            if (Ns.has(Ks)) return Fs === Qs && vs === fs;
            const Us = Ts.i[ss].name;
            return (Ks === Ms ? (0, Os.ab)(Us, Fs, vs) : Ks === ys ? [(0, Os.S)(Us, Fs, vs)] : []).some((ss => {
              let [Ts, ws] = ss;
              return Ts === -Qs && ws === -fs
            }))
          }(ss(Qs + Ds, fs, ws + Ks), Ds, Ks), vs = ss(Qs - Ks, fs, ws - ls), Us = Gs(vs) === Ms && Ts.i[vs].meta.rot === Ds, Hs = 1 === Os.e[Gs(ss(Qs, fs - 1, ws))] || -1 === Os.e[Gs(ss(Qs, fs + 1, ws))];
          if (Hs || Us || Fs(-Ks, -ls)) return null;
          const as = Fs(-ls, Ks),
            Bs = Fs(ls, -Ks);
          if (as === Bs) return null;
          return as ? "turnLeft" : "turnRight"
        }(ss, Qs, fs, ws, Fs)))
      }
    }, new class {
      constructor() {
        this.reshapeOffsets = Zs, this.rootId = (0, Ts.l)(hs.l)
      }
      handles(ss) {
        var Qs;
        return (null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.meta.rootId) === this.rootId
      }
      affects(ss) {
        return this.handles(ss)
      }
      shape(ss, Qs, fs, ws, Ds, Ks) {
        const ls = Ls(Ds);
        return (0, Ts.l)((Fs = ls.rot, null !== (vs = Ks ? this.reshapedHalf(ss, Qs, fs, ws, ls) : this.placedHalf(ss, Qs, fs, ws, ls.rot)) ? (0, hs.b)(hs.l, Fs, vs) : 1 === Fs ? hs.l : `${hs.l}|meta|rot${Fs}`));
        var Fs, vs
      }
      placedHalf(ss, Qs, fs, Ts, ws) {
        const [Ds, Ks] = ks.c[ws];
        for (const [ls, Fs] of [
            ["right", 1],
            ["left", -1]
          ]) {
          const vs = Qs + Fs * Ds,
            Us = Ts + Fs * Ks,
            Hs = ds(ss, vs, fs, Us);
          if (null !== Hs && Hs.rot === ws && (null === Hs.half || !ts(ss, vs, fs, Us, Hs))) return ls
        }
        return null
      }
      reshapedHalf(ss, Qs, fs, Ts, ws) {
        if (null !== ws.half && ts(ss, Qs, fs, Ts, ws)) return ws.half;
        for (const Ds of ["right", "left"]) {
          const [Ks, ls] = (0, hs.i)(ws.rot, Ds), Fs = ds(ss, Qs + Ks, fs, Ts + ls);
          if (null !== Fs && Fs.rot === ws.rot && Fs.half === hs.n[Ds]) return Ds
        }
        return null
      }
    }, new rs.e];

    function Is(ss, Qs, fs, Ts, ws) {
      let Ds = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
      for (const Ks of us)
        if (Ks.handles(ws)) return Ks.shape(ss, Qs, fs, Ts, ws, Ds);
      return ws
    }

    function ps(ss) {
      for (const Ts of us) {
        var Qs, fs;
        if (Ts.handles(ss)) return null !== (Qs = null === (fs = Ts.placedBy) || void 0 === fs ? void 0 : fs.call(Ts, ss)) && void 0 !== Qs ? Qs : null
      }
      return null
    }
  },
  40427: (ss, Qs, fs) => {
    fs.d(Qs, {
      e: () => hs,
      i: () => Ns,
      l: () => ns
    });
    var Ts = fs(10664),
      ws = fs(10692),
      Ds = fs(10749),
      Ks = fs(40435),
      ls = fs(10745);
    const Fs = (0, Ks.G)("pipe"),
      vs = (0, Ks.G)("tank"),
      Us = (0, Ks.G)("port"),
      Hs = "Reactor Port";

    function as(ss, Qs, fs) {
      const Ts = new Set([Ds.e, Ds.c, Hs, ...Qs, ...fs, ...ss ? [Ks.j] : []]);
      return {
        makers: new Set(Qs),
        roots: Ts
      }
    }
    const Bs = {
        water: as(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Ks.b]),
        cryo: as(!1, [Ks.b], [])
      },
      Os = new Set([...Bs.water.roots, ...Bs.cryo.roots]),
      As = {
        nx: [-1, 0, 0],
        ny: [0, -1, 0],
        nz: [0, 0, -1],
        px: [1, 0, 0],
        py: [0, 1, 0],
        pz: [0, 0, 1]
      },
      Ms = ws.i.map((ss => As[ss])),
      ys = Ms.map((ss => {
        let [Qs, fs, Ts] = ss;
        return Ks.t.findIndex((ss => {
          let [ws, Ds, Ks] = ss;
          return ws === Qs && Ds === fs && Ks === Ts
        }))
      }));

    function es(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
      const fs = Ts.i[ss],
        ws = null === fs || void 0 === fs ? void 0 : fs.meta.rootName,
        as = Bs[Qs];
      if (!ws || !as.roots.has(ws)) return null;
      if ((0, Ds.k)(ws)) return (0, Ks.C)(fs.name) === Qs ? Fs : null;
      if (ws === Ks.j) return vs;
      if (ws === Hs) return fs.name.endsWith("|Water") ? Us : null;
      const [Os, As] = ls.i[(fs.meta.rot || 1) - 1];
      return (0, Ks.G)(as.makers.has(ws) ? "maker" : "user", [-Os, 0, -As])
    }

    function ns(ss, Qs, fs, ws) {
      let Ds = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
      const {
        makers: ls
      } = Bs[Ds];
      return Ms.some(((vs, Us) => {
        var Hs, as;
        let [Bs, Os, As] = vs;
        const Ms = ss(Qs + Bs, fs + Os, ws + As),
          ns = es(Ms, Ds);
        return null !== ns && ls.has(null !== (Hs = null === (as = Ts.i[Ms]) || void 0 === as ? void 0 : as.meta.rootName) && void 0 !== Hs ? Hs : "") && !(0, Ks.H)(Fs, ns, ys[Us])
      }))
    }

    function Ns(ss) {
      const Qs = Ts.i[ss];
      return Qs ? (0, Ks.C)(Qs.name) : null
    }
    let cs = null;

    function Gs(ss) {
      if (!cs) {
        cs = new Map;
        for (const ss of ["water", "cryo"])
          for (let Qs = 0; Qs < 64; Qs++)
            for (const fs of [!1, !0]) cs.set((0, Ds.l)(ss, Qs, fs), {
              CB: ss,
              mask: Qs,
              full: fs
            })
      }
      return cs.get(ss)
    }
    const Cs = new Map(Array.from({
      length: Ds.g + 1
    }, ((ss, Qs) => [(0, Ds.n)(Qs), Qs])));

    function ks(ss, Qs, fs, ws, Ds, Ks) {
      return Ms.some(((ls, Fs) => {
        var vs, Us, Hs;
        let [as, Bs, Os] = ls;
        if (0 === (Ks >> Fs & 1)) return !1;
        const As = null !== (vs = null === (Us = Ts.i[ss(Qs + as, fs + Bs, ws + Os)]) || void 0 === Us ? void 0 : Us.name) && void 0 !== vs ? vs : "",
          Ms = Gs(As);
        return Ms ? Ms.CB === Ds && Ms.full : (null !== (Hs = function(ss) {
          var Qs;
          return null !== (Qs = Cs.get(ss)) && void 0 !== Qs ? Qs : null
        }(As)) && void 0 !== Hs ? Hs : 0) > 0
      }))
    }
    class hs {
      constructor() {
        this.reshapeOffsets = Ms
      }
      handles(ss) {
        return null !== Ns(ss)
      }
      affects(ss) {
        var Qs, fs;
        return Os.has(null !== (Qs = null === (fs = Ts.i[ss]) || void 0 === fs ? void 0 : fs.meta.rootName) && void 0 !== Qs ? Qs : "")
      }
      placedBy(ss) {
        var Qs;
        return (null === (Qs = Ts.i[ss]) || void 0 === Qs ? void 0 : Qs.meta.rootName) === Ds.c ? Ds.e : null
      }
      shape(ss, Qs, fs, ws, ls, vs) {
        var Us, Hs, as;
        const Bs = null !== (Us = null === (Hs = Ts.i[ls]) || void 0 === Hs ? void 0 : Hs.name) && void 0 !== Us ? Us : "",
          Os = vs || Bs !== Ds.e ? null !== (as = (0, Ks.C)(Bs)) && void 0 !== as ? as : "water" : function(ss, Qs, fs, Ts) {
            return Ms.some(((ws, Ds) => {
              let [ls, vs, Us] = ws;
              const Hs = es(ss(Qs + ls, fs + vs, Ts + Us), "cryo");
              return null !== Hs && "port" !== Hs.kind && (0, Ks.H)(Fs, Hs, ys[Ds])
            })) ? "cryo" : "water"
          }(ss, Qs, fs, ws),
          As = function(ss, Qs, fs, Ts) {
            let ws = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
              Ds = 0;
            return Ms.forEach(((ls, vs) => {
              let [Us, Hs, as] = ls;
              const Bs = es(ss(Qs + Us, fs + Hs, Ts + as), ws);
              Bs && (0, Ks.H)(Fs, Bs, ys[vs]) && (Ds |= 1 << vs)
            })), Ds
          }(ss, Qs, fs, ws, Os),
          ns = vs ? function(ss) {
            var Qs;
            return !0 === (null === (Qs = Gs(ss)) || void 0 === Qs ? void 0 : Qs.full)
          }(Bs) : ks(ss, Qs, fs, ws, Os, As);
        return (0, Ts.l)((0, Ds.l)(Os, As, ns))
      }
    }
  },
  38874: (ss, Qs, fs) => {
    function Ts(ss, Qs) {
      return null === ss || null === Qs ? ss === Qs : ss[0] === Qs[0] && ss[1] === Qs[1] && ss[2] === Qs[2]
    }

    function ws(ss) {
      return [ss[0] + .5, ss[1] + .5, ss[2] + .5]
    }
    fs.d(Qs, {
      e: () => ws,
      i: () => Ts
    })
  },
  40197: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ts,
      e: () => Ds
    });
    const Ts = ["Chest", "Loot Chest", "Moonstone Chest"],
      ws = [{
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

    function Ds(ss) {
      return ws.find((Qs => Qs.exactMatch ? ss === Qs.name : ss.includes(Qs.name)))
    }
  },
  38911: (ss, Qs, fs) => {
    function Ts(ss) {
      return ss.includes("Leaf Bed")
    }

    function ws(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ts(ss)
    }

    function Ds(ss) {
      return ss.includes(" Strongbed")
    }

    function Ks(ss) {
      return Ts(ss) || ws(ss) || Ds(ss)
    }
    fs.d(Qs, {
      e: () => Ks,
      h: () => Ts,
      l: () => Ds,
      m: () => ws
    })
  },
  38902: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => vs
    });
    var Ts = fs(38911),
      ws = fs(10664);
    const Ds = [],
      Ks = [],
      ls = [],
      Fs = [];
    for (const Us of Object.keys(ws.o))(0, Ts.h)(Us) ? Ds.push(Us) : (0, Ts.m)(Us) && Ks.push(Us), (0, Ts.l)(Us) && ls.push(Us), (Us.includes(" Bed Head") || Us.includes(" Strongbed Head")) && Fs.push(Us);
    const vs = {
      leafBeds: Ds,
      woolBeds: Ks,
      strongBeds: ls,
      beds: [...Ds, ...Ks, ...ls],
      bedHeads: Fs,
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  40579: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);