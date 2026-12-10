export const id = 17;
export const ids = [17];
export const modules = {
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
  42522: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => us
    });
    class us {
      constructor(ss, ws, Gs) {
        this.bo = ss, this.beforeOpen = ws, this.afterClose = Gs, this.open = !1, this.SP = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.SP && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.SP = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.SP || (this.snapshot = this.buildSnapshot(), this.bo(this.snapshot))
      }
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
  42564: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);