export const id = 17;
export const ids = [17];
export const modules = {
  40411: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Pb,
      e: () => xb,
      f: () => zb,
      g: () => Gb
    });
    var Yb = Qb(1385),
      Vb = Qb.n(Yb),
      Hb = Qb(73),
      Sb = Qb(90),
      rb = Qb(1713),
      fb = Qb(1811),
      mb = Qb(1710),
      Ab = Qb(1551),
      Fb = Qb(1477),
      wb = Qb(40417),
      Xb = Qb(1569);

    function Gb(bb) {
      const [Lb, Qb] = (0, Hb.useState)((() => (0, wb.o)(bb)));
      return (0, Hb.useEffect)((() => (Qb((0, wb.o)(bb)), (0, wb.R)((() => {
        Qb((0, wb.o)(bb))
      })))), [bb]), Lb
    }

    function Tb(bb, Lb) {
      "function" === typeof bb ? bb(Lb) : bb && (bb.current = Lb)
    }

    function kb(bb) {
      let {
        tutorial: Lb,
        step: Qb,
        enabled: Yb = !0
      } = bb;
      const Vb = Gb(Lb);
      return Yb && Vb === Qb
    }

    function ib(bb, Lb) {
      const Qb = (0, wb.q)(bb),
        Yb = Qb.indexOf(Lb);
      return !Qb.slice(Yb + 1).some((Lb => (0, wb.z)(bb, Lb)))
    }

    function ab(bb, Lb, Qb, Yb) {
      let {
        tutorial: Vb,
        step: Hb,
        waitForClick: Sb = !1,
        onPrevious: rb
      } = bb;
      const fb = Lb && (0, wb.w)(Vb, Hb),
        mb = Lb && !ib(Vb, Hb),
        Fb = Sb ? Yb : Qb;
      let Xb = null;
      fb ? Xb = () => {
        null === rb || void 0 === rb || rb(), (0, wb.u)(Vb, Hb)
      } : mb && (Xb = () => {
        (0, wb.n)(Vb)
      }), (0, Ab.o)("popup", null !== Fb && void 0 !== Fb ? Fb : Qb, Xb, Lb && null !== Fb, null, fb ? void 0 : "controller:menusSkipTutorial")
    }

    function lb(bb) {
      let {
        tutorial: Lb,
        step: Qb,
        text: Yb,
        waitForClick: Vb = !1,
        onPrevious: Hb
      } = bb;
      const {
        t: Sb
      } = (0, Fb.F)(), rb = ib(Lb, Qb);
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Xb.jsx)("div", {
          className: "TutorialStepText",
          children: Yb
        }), (0, Xb.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, wb.w)(Lb, Qb) && (0, Xb.jsx)(fb.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Hb || void 0 === Hb || Hb(), (0, wb.u)(Lb, Qb)
            },
            children: Sb("tutorial:back")
          }), !Vb && (0, Xb.jsx)(fb.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, wb.h)(Qb)
            },
            padDefaultFocus: !0,
            children: Sb(rb ? "tutorial:done" : "tutorial:next")
          }), !rb && (0, Xb.jsx)(fb.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, wb.n)(Lb)
            },
            children: Sb("tutorial:skip")
          })]
        })]
      })
    }
    const Nb = 6;

    function sb(bb) {
      let {
        rect: Lb,
        margin: Qb
      } = bb;
      const Yb = Math.max(0, Lb.top - Qb),
        Vb = Lb.bottom + Qb,
        Hb = Math.max(0, Lb.left - Qb),
        Sb = Lb.right + Qb;
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Yb
          }
        }), (0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Vb,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yb,
            left: 0,
            width: Hb,
            height: Vb - Yb
          }
        }), (0, Xb.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yb,
            left: Sb,
            right: 0,
            height: Vb - Yb
          }
        })]
      })
    }

    function xb(bb) {
      let {
        target: Lb,
        placement: Qb,
        boxRef: Yb,
        className: fb,
        spotlight: Ab = !0,
        spotlightMargin: Fb = Nb,
        children: wb
      } = bb;
      const {
        getArrowProps: Gb,
        getTooltipProps: Tb,
        setTooltipRef: kb,
        setTriggerRef: ib,
        update: ab
      } = (0, rb.c)({
        placement: Qb,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Fb]
      });
      (0, Hb.useLayoutEffect)((() => {
        ib(Lb)
      }), [Lb, ib]);
      const lb = function(bb, Lb) {
        const [Qb, Yb] = (0, Hb.useState)(null);
        return (0, Hb.useEffect)((() => {
          if (!Lb || !bb) return void Yb(null);
          let Qb = 0,
            Vb = null;
          const Hb = () => {
            const Lb = bb.getBoundingClientRect();
            Vb && Lb.left === Vb.left && Lb.top === Vb.top && Lb.width === Vb.width && Lb.height === Vb.height || (Vb = Lb, Yb(Lb)), Qb = requestAnimationFrame(Hb)
          };
          return Hb(), () => {
            cancelAnimationFrame(Qb)
          }
        }), [bb, Lb]), Qb
      }(Lb, Ab);
      (0, Hb.useEffect)((() => {
        null === ab || void 0 === ab || ab()
      }), [lb, ab]), (0, Hb.useEffect)((() => {
        if (Ab || !Lb || !ab) return;
        const bb = new ResizeObserver((() => {
          ab()
        }));
        return bb.observe(Lb), Lb.parentElement && bb.observe(Lb.parentElement), () => {
          bb.disconnect()
        }
      }), [Lb, Ab, ab]), (0, Hb.useEffect)((() => {
        Ab && (null === Lb || void 0 === Lb || Lb.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Lb, Ab]);
      const xb = (0, Hb.useCallback)((bb => {
        kb(bb), Yb && (Yb.current = bb)
      }), [kb, Yb]);
      return (0, Sb.createPortal)((0, Xb.jsxs)(Xb.Fragment, {
        children: [lb && (0, Xb.jsx)(sb, {
          rect: lb,
          margin: Fb
        }), (0, Xb.jsxs)("div", {
          ref: xb,
          ...Tb({
            className: Vb()("tooltip-container SmallTextLight TutorialStep", fb)
          }),
          children: [wb, (0, Xb.jsx)("div", {
            ...Gb({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, mb.h)())
    }
    const zb = (0, Hb.forwardRef)((function(bb, Lb) {
      let {
        placement: Qb = "right",
        children: Yb,
        ...Vb
      } = bb;
      const Sb = kb(Vb),
        rb = (0, Hb.useRef)(null),
        fb = (0, Hb.useRef)(null);
      ab(Vb, Sb, rb, fb);
      const [mb, Ab] = (0, Hb.useState)(null), Fb = Yb.ref, wb = (0, Hb.useCallback)((bb => {
        fb.current = bb, Ab(bb), Tb(Lb, bb), Tb(Fb, bb)
      }), [Lb, Fb]);
      return (0, Xb.jsxs)(Xb.Fragment, {
        children: [(0, Hb.cloneElement)(Yb, {
          ref: wb
        }), Sb && (0, Xb.jsx)(xb, {
          target: mb,
          placement: Qb,
          boxRef: rb,
          children: (0, Xb.jsx)(lb, {
            ...Vb
          })
        })]
      })
    }));

    function Pb(bb) {
      const Lb = kb(bb),
        Qb = (0, Hb.useRef)(null);
      return ab(bb, Lb, Qb, null), Lb ? (0, Sb.createPortal)((0, Xb.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Xb.jsx)("div", {
          ref: Qb,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Xb.jsx)(lb, {
            ...bb
          })
        })
      }), (0, mb.h)()) : null
    }
  },
  42166: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Yb
    });
    class Yb {
      constructor(bb, Lb, Qb) {
        this.YF = bb, this.beforeOpen = Lb, this.afterClose = Qb, this.open = !1, this.lG = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.lG && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(bb) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(bb)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.lG = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.lG || (this.snapshot = this.buildSnapshot(), this.YF(this.snapshot))
      }
    }
  },
  40417: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      C: () => Eb,
      G: () => Ob,
      K: () => Bb,
      N: () => Ib,
      R: () => hb,
      e: () => fb,
      h: () => Kb,
      l: () => rb,
      n: () => jb,
      o: () => Jb,
      q: () => xb,
      u: () => ob,
      w: () => Mb,
      z: () => gb
    });
    var Yb = Qb(40);
    const Vb = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Hb = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Sb = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      rb = Hb.filter((bb => "docsButton" !== bb)),
      fb = Sb.filter((bb => "aiHelperButton" !== bb)),
      mb = "codeEditorTutorials",
      Ab = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Fb = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let wb = null,
      Xb = null;
    const Gb = new Set,
      Tb = new Set;
    let kb = null;
    const ib = new Set,
      ab = new Set;

    function lb() {
      ab.forEach((bb => {
        bb()
      }))
    }

    function Nb() {
      if (!wb) {
        const bb = Yb.j.getItem(mb);
        wb = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof bb && null !== bb ? bb : {}
        }
      }
      return wb
    }

    function sb(bb) {
      const Lb = Nb();
      Lb[bb] || (wb = {
        ...Lb,
        [bb]: !0
      }, Yb.j.setItem(mb, wb))
    }

    function xb(bb) {
      return "docsOverview" === bb ? Hb : "aiHelperOverview" === bb ? Sb : Xb ? Vb[Xb] : []
    }

    function zb(bb) {
      return ("worldCodeButton" !== bb || !Nb().worldCodeIntroShown) && !ib.has(bb)
    }

    function Pb(bb) {
      var Lb;
      return (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb ? kb.stepsDone : Gb
    }

    function gb(bb, Lb) {
      if (! function(bb) {
          return kb ? kb.name === bb : "welcome" === bb
        }(bb) || !zb(Lb) || Pb(bb).has(Lb)) return !1;
      if (kb) return !0;
      const Qb = Ab[Lb];
      return Qb ? !Nb()[Qb] || Tb.has(Lb) : !Nb()[Fb[bb]]
    }

    function Jb(bb) {
      var Lb;
      return null !== (Lb = xb(bb).find((Lb => gb(bb, Lb)))) && void 0 !== Lb ? Lb : null
    }

    function eb(bb) {
      var Lb;
      sb(Fb[bb]), (null === (Lb = kb) || void 0 === Lb ? void 0 : Lb.name) === bb && (kb = null)
    }

    function Kb(bb) {
      const Lb = (kb ? [kb.name] : ["welcome", "docsOverview"]).find((Lb => Jb(Lb) === bb));
      if (!Lb) return;
      Pb(Lb).add(bb);
      const Qb = Ab[bb];
      Qb && (sb(Qb), kb || Tb.add(bb)), null === Jb(Lb) && eb(Lb), lb()
    }

    function pb(bb, Lb) {
      const Qb = xb(bb),
        Yb = Pb(bb);
      for (let Vb = Qb.indexOf(Lb) - 1; Vb >= 0; Vb--)
        if (Yb.has(Qb[Vb]) && zb(Qb[Vb])) return Qb[Vb];
      return null
    }

    function Mb(bb, Lb) {
      return null !== pb(bb, Lb)
    }

    function ob(bb, Lb) {
      const Qb = pb(bb, Lb);
      Qb && (Pb(bb).delete(Qb), lb())
    }

    function jb(bb) {
      eb(bb), "welcome" === bb && xb("welcome").forEach((bb => {
        const Lb = Ab[bb];
        Lb && sb(Lb)
      })), lb()
    }

    function Ib(bb) {
      kb = {
        name: bb,
        stepsDone: new Set
      }, lb()
    }

    function Eb() {
      (kb || 0 !== Gb.size || 0 !== Tb.size) && (kb = null, Gb.clear(), Tb.clear(), lb())
    }

    function Ob(bb, Lb) {
      const Qb = Lb ? bb : Xb === bb ? null : Xb;
      Qb !== Xb && (Xb = Qb, lb())
    }

    function Bb(bb, Lb) {
      ib.has(bb) === Lb && (Lb ? ib.delete(bb) : ib.add(bb), lb())
    }

    function hb(bb) {
      return ab.add(bb), () => {
        ab.delete(bb)
      }
    }
  },
  42201: bb => {
    bb.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);