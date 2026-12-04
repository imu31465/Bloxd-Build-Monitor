export const id = 17;
export const ids = [17];
export const modules = {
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
  41824: (ss, ds, xs) => {
    xs.d(ds, {
      c: () => fs
    });
    class fs {
      constructor(ss, ds, xs) {
        this.EE = ss, this.beforeOpen = ds, this.afterClose = xs, this.open = !1, this.UK = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.UK && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.UK = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.UK || (this.snapshot = this.buildSnapshot(), this.EE(this.snapshot))
      }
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
  41854: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);