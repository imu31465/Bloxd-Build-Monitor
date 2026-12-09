export const id = 17;
export const ids = [17];
export const modules = {
  41020: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => Dt,
      f: () => Yt,
      j: () => Bt,
      m: () => rt
    });
    var Lt = ht(1330),
      Rt = ht.n(Lt),
      At = ht(64),
      bt = ht(77),
      Ut = ht(1648),
      Gt = ht(1762),
      et = ht(1646),
      kt = ht(1490),
      mt = ht(1418),
      Tt = ht(41029),
      Ot = ht(1504);

    function rt(tt) {
      const [pt, ht] = (0, At.useState)((() => (0, Tt.l)(tt)));
      return (0, At.useEffect)((() => (ht((0, Tt.l)(tt)), (0, Tt.K)((() => {
        ht((0, Tt.l)(tt))
      })))), [tt]), pt
    }

    function ft(tt, pt) {
      "function" === typeof tt ? tt(pt) : tt && (tt.current = pt)
    }

    function Kt(tt) {
      let {
        tutorial: pt,
        step: ht,
        enabled: Lt = !0
      } = tt;
      const Rt = rt(pt);
      return Lt && Rt === ht
    }

    function it(tt, pt) {
      const ht = (0, Tt.m)(tt),
        Lt = ht.indexOf(pt);
      return !ht.slice(Lt + 1).some((pt => (0, Tt.v)(tt, pt)))
    }

    function qt(tt, pt, ht, Lt) {
      let {
        tutorial: Rt,
        step: At,
        waitForClick: bt = !1,
        onPrevious: Ut
      } = tt;
      const Gt = pt && (0, Tt.u)(Rt, At),
        et = pt && !it(Rt, At),
        mt = bt ? Lt : ht;
      let Ot = null;
      Gt ? Ot = () => {
        null === Ut || void 0 === Ut || Ut(), (0, Tt.q)(Rt, At)
      } : et && (Ot = () => {
        (0, Tt.k)(Rt)
      }), (0, kt.q)("popup", null !== mt && void 0 !== mt ? mt : ht, Ot, pt && null !== mt, null, Gt ? void 0 : "controller:menusSkipTutorial")
    }

    function ot(tt) {
      let {
        tutorial: pt,
        step: ht,
        text: Lt,
        waitForClick: Rt = !1,
        onPrevious: At
      } = tt;
      const {
        t: bt
      } = (0, mt.A)(), Ut = it(pt, ht);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("div", {
          className: "TutorialStepText",
          children: Lt
        }), (0, Ot.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Tt.u)(pt, ht) && (0, Ot.jsx)(Gt.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === At || void 0 === At || At(), (0, Tt.q)(pt, ht)
            },
            children: bt("tutorial:back")
          }), !Rt && (0, Ot.jsx)(Gt.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Tt.f)(ht)
            },
            padDefaultFocus: !0,
            children: bt(Ut ? "tutorial:done" : "tutorial:next")
          }), !Ut && (0, Ot.jsx)(Gt.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Tt.k)(pt)
            },
            children: bt("tutorial:skip")
          })]
        })]
      })
    }
    const It = 6;

    function Qt(tt) {
      let {
        rect: pt,
        margin: ht
      } = tt;
      const Lt = Math.max(0, pt.top - ht),
        Rt = pt.bottom + ht,
        At = Math.max(0, pt.left - ht),
        bt = pt.right + ht;
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Lt
          }
        }), (0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Rt,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Lt,
            left: 0,
            width: At,
            height: Rt - Lt
          }
        }), (0, Ot.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Lt,
            left: bt,
            right: 0,
            height: Rt - Lt
          }
        })]
      })
    }

    function Yt(tt) {
      let {
        target: pt,
        placement: ht,
        boxRef: Lt,
        className: Gt,
        spotlight: kt = !0,
        spotlightMargin: mt = It,
        children: Tt
      } = tt;
      const {
        getArrowProps: rt,
        getTooltipProps: ft,
        setTooltipRef: Kt,
        setTriggerRef: it,
        update: qt
      } = (0, Ut.c)({
        placement: ht,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, mt]
      });
      (0, At.useLayoutEffect)((() => {
        it(pt)
      }), [pt, it]);
      const ot = function(tt, pt) {
        const [ht, Lt] = (0, At.useState)(null);
        return (0, At.useEffect)((() => {
          if (!pt || !tt) return void Lt(null);
          let ht = 0,
            Rt = null;
          const At = () => {
            const pt = tt.getBoundingClientRect();
            Rt && pt.left === Rt.left && pt.top === Rt.top && pt.width === Rt.width && pt.height === Rt.height || (Rt = pt, Lt(pt)), ht = requestAnimationFrame(At)
          };
          return At(), () => {
            cancelAnimationFrame(ht)
          }
        }), [tt, pt]), ht
      }(pt, kt);
      (0, At.useEffect)((() => {
        null === qt || void 0 === qt || qt()
      }), [ot, qt]), (0, At.useEffect)((() => {
        if (kt || !pt || !qt) return;
        const tt = new ResizeObserver((() => {
          qt()
        }));
        return tt.observe(pt), pt.parentElement && tt.observe(pt.parentElement), () => {
          tt.disconnect()
        }
      }), [pt, kt, qt]), (0, At.useEffect)((() => {
        kt && (null === pt || void 0 === pt || pt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [pt, kt]);
      const Yt = (0, At.useCallback)((tt => {
        Kt(tt), Lt && (Lt.current = tt)
      }), [Kt, Lt]);
      return (0, bt.createPortal)((0, Ot.jsxs)(Ot.Fragment, {
        children: [ot && (0, Ot.jsx)(Qt, {
          rect: ot,
          margin: mt
        }), (0, Ot.jsxs)("div", {
          ref: Yt,
          ...ft({
            className: Rt()("tooltip-container SmallTextLight TutorialStep", Gt)
          }),
          children: [Tt, (0, Ot.jsx)("div", {
            ...rt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, et.f)())
    }
    const Bt = (0, At.forwardRef)((function(tt, pt) {
      let {
        placement: ht = "right",
        children: Lt,
        ...Rt
      } = tt;
      const bt = Kt(Rt),
        Ut = (0, At.useRef)(null),
        Gt = (0, At.useRef)(null);
      qt(Rt, bt, Ut, Gt);
      const [et, kt] = (0, At.useState)(null), mt = Lt.ref, Tt = (0, At.useCallback)((tt => {
        Gt.current = tt, kt(tt), ft(pt, tt), ft(mt, tt)
      }), [pt, mt]);
      return (0, Ot.jsxs)(Ot.Fragment, {
        children: [(0, At.cloneElement)(Lt, {
          ref: Tt
        }), bt && (0, Ot.jsx)(Yt, {
          target: et,
          placement: ht,
          boxRef: Ut,
          children: (0, Ot.jsx)(ot, {
            ...Rt
          })
        })]
      })
    }));

    function Dt(tt) {
      const pt = Kt(tt),
        ht = (0, At.useRef)(null);
      return qt(tt, pt, ht, null), pt ? (0, bt.createPortal)((0, Ot.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ot.jsx)("div", {
          ref: ht,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ot.jsx)(ot, {
            ...tt
          })
        })
      }), (0, et.f)()) : null
    }
  },
  42763: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Lt
    });
    class Lt {
      constructor(tt, pt, ht) {
        this.bm = tt, this.beforeOpen = pt, this.afterClose = ht, this.open = !1, this.Wr = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Wr && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(tt) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(tt)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Wr = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Wr || (this.snapshot = this.buildSnapshot(), this.bm(this.snapshot))
      }
    }
  },
  41029: (tt, pt, ht) => {
    ht.d(pt, {
      B: () => gt,
      F: () => Ft,
      H: () => ut,
      K: () => nt,
      b: () => Gt,
      f: () => lt,
      i: () => Ut,
      k: () => Wt,
      l: () => Ct,
      m: () => Yt,
      q: () => dt,
      u: () => st,
      v: () => Mt,
      z: () => Pt
    });
    var Lt = ht(39);
    const Rt = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      At = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      bt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ut = At.filter((tt => "docsButton" !== tt)),
      Gt = bt.filter((tt => "aiHelperButton" !== tt)),
      et = "codeEditorTutorials",
      kt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      mt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Tt = null,
      Ot = null;
    const rt = new Set,
      ft = new Set;
    let Kt = null;
    const it = new Set,
      qt = new Set;

    function ot() {
      qt.forEach((tt => {
        tt()
      }))
    }

    function It() {
      if (!Tt) {
        const tt = Lt.g.getItem(et);
        Tt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return Tt
    }

    function Qt(tt) {
      const pt = It();
      pt[tt] || (Tt = {
        ...pt,
        [tt]: !0
      }, Lt.g.setItem(et, Tt))
    }

    function Yt(tt) {
      return "docsOverview" === tt ? At : "aiHelperOverview" === tt ? bt : Ot ? Rt[Ot] : []
    }

    function Bt(tt) {
      return ("worldCodeButton" !== tt || !It().worldCodeIntroShown) && !it.has(tt)
    }

    function Dt(tt) {
      var pt;
      return (null === (pt = Kt) || void 0 === pt ? void 0 : pt.name) === tt ? Kt.stepsDone : rt
    }

    function Mt(tt, pt) {
      if (! function(tt) {
          return Kt ? Kt.name === tt : "welcome" === tt
        }(tt) || !Bt(pt) || Dt(tt).has(pt)) return !1;
      if (Kt) return !0;
      const ht = kt[pt];
      return ht ? !It()[ht] || ft.has(pt) : !It()[mt[tt]]
    }

    function Ct(tt) {
      var pt;
      return null !== (pt = Yt(tt).find((pt => Mt(tt, pt)))) && void 0 !== pt ? pt : null
    }

    function jt(tt) {
      var pt;
      Qt(mt[tt]), (null === (pt = Kt) || void 0 === pt ? void 0 : pt.name) === tt && (Kt = null)
    }

    function lt(tt) {
      const pt = (Kt ? [Kt.name] : ["welcome", "docsOverview"]).find((pt => Ct(pt) === tt));
      if (!pt) return;
      Dt(pt).add(tt);
      const ht = kt[tt];
      ht && (Qt(ht), Kt || ft.add(tt)), null === Ct(pt) && jt(pt), ot()
    }

    function Xt(tt, pt) {
      const ht = Yt(tt),
        Lt = Dt(tt);
      for (let Rt = ht.indexOf(pt) - 1; Rt >= 0; Rt--)
        if (Lt.has(ht[Rt]) && Bt(ht[Rt])) return ht[Rt];
      return null
    }

    function st(tt, pt) {
      return null !== Xt(tt, pt)
    }

    function dt(tt, pt) {
      const ht = Xt(tt, pt);
      ht && (Dt(tt).delete(ht), ot())
    }

    function Wt(tt) {
      jt(tt), "welcome" === tt && Yt("welcome").forEach((tt => {
        const pt = kt[tt];
        pt && Qt(pt)
      })), ot()
    }

    function ut(tt) {
      Kt = {
        name: tt,
        stepsDone: new Set
      }, ot()
    }

    function Pt() {
      (Kt || 0 !== rt.size || 0 !== ft.size) && (Kt = null, rt.clear(), ft.clear(), ot())
    }

    function gt(tt, pt) {
      const ht = pt ? tt : Ot === tt ? null : Ot;
      ht !== Ot && (Ot = ht, ot())
    }

    function Ft(tt, pt) {
      it.has(tt) === pt && (pt ? it.delete(tt) : it.add(tt), ot())
    }

    function nt(tt) {
      return qt.add(tt), () => {
        qt.delete(tt)
      }
    }
  },
  42803: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);