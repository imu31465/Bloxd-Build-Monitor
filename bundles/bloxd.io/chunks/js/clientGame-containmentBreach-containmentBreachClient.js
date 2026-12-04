export const id = 17;
export const ids = [17];
export const modules = {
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
  41592: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ps
    });
    class Ps {
      constructor(ss, Ms, qs) {
        this.ez = ss, this.beforeOpen = Ms, this.afterClose = qs, this.open = !1, this.kB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.kB && (this.open = !0, this.beforeOpen(this), this.emit())
        }, this.close = () => {
          this.closePanel(!1)
        }, this.dismiss = () => {
          this.closePanel(!0)
        }
      }
      isOpen() {
        return this.open
      }
      showOrRefresh() {
        this.open ? this.emit() : this.show()
      }
      closePanel(ss) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ss)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.kB = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.kB || (this.snapshot = this.buildSnapshot(), this.ez(this.snapshot))
      }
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
  41617: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);