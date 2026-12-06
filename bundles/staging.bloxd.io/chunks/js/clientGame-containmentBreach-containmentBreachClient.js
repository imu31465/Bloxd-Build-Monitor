export const id = 17;
export const ids = [17];
export const modules = {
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
  41675: (ss, Cs, ts) => {
    ts.d(Cs, {
      e: () => ks
    });
    class ks {
      constructor(ss, Cs, ts) {
        this.vx = ss, this.beforeOpen = Cs, this.afterClose = ts, this.open = !1, this.Nf = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Nf && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.Nf = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Nf || (this.snapshot = this.buildSnapshot(), this.vx(this.snapshot))
      }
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
  41708: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);