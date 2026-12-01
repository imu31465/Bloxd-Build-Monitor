export const id = 16;
export const ids = [16];
export const modules = {
  39368: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => be,
      d: () => Ie,
      e: () => De,
      g: () => de
    });
    var Be = Pe(1251),
      fe = Pe.n(Be),
      Ee = Pe(59),
      Ne = Pe(80),
      Qe = Pe(1623),
      Fe = Pe(1702),
      ge = Pe(1617),
      Ue = Pe(1442),
      Ke = Pe(1355),
      ke = Pe(39374),
      ie = Pe(1456);

    function de(ee) {
      const [Me, Pe] = (0, Ee.useState)((() => (0, ke.o)(ee)));
      return (0, Ee.useEffect)((() => (Pe((0, ke.o)(ee)), (0, ke.O)((() => {
        Pe((0, ke.o)(ee))
      })))), [ee]), Me
    }

    function me(ee, Me) {
      "function" === typeof ee ? ee(Me) : ee && (ee.current = Me)
    }

    function Oe(ee) {
      let {
        tutorial: Me,
        step: Pe,
        enabled: Be = !0
      } = ee;
      const fe = de(Me);
      return Be && fe === Pe
    }

    function Re(ee, Me) {
      const Pe = (0, ke.r)(ee),
        Be = Pe.indexOf(Me);
      return !Pe.slice(Be + 1).some((Me => (0, ke.A)(ee, Me)))
    }

    function ue(ee, Me, Pe, Be) {
      let {
        tutorial: fe,
        step: Ee,
        waitForClick: Ne = !1,
        onPrevious: Qe
      } = ee;
      const Fe = Me && (0, ke.x)(fe, Ee),
        ge = Me && !Re(fe, Ee),
        Ke = Ne ? Be : Pe;
      let ie = null;
      Fe ? ie = () => {
        null === Qe || void 0 === Qe || Qe(), (0, ke.t)(fe, Ee)
      } : ge && (ie = () => {
        (0, ke.n)(fe)
      }), (0, Ue.y)("popup", null !== Ke && void 0 !== Ke ? Ke : Pe, ie, Me && null !== Ke, null, Fe ? void 0 : "controller:menusSkipTutorial")
    }

    function Ze(ee) {
      let {
        tutorial: Me,
        step: Pe,
        text: Be,
        waitForClick: fe = !1,
        onPrevious: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Ke.A)(), Qe = Re(Me, Pe);
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)("div", {
          className: "TutorialStepText",
          children: Be
        }), (0, ie.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ke.x)(Me, Pe) && (0, ie.jsx)(Fe.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ee || void 0 === Ee || Ee(), (0, ke.t)(Me, Pe)
            },
            children: Ne("tutorial:back")
          }), !fe && (0, ie.jsx)(Fe.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ke.h)(Pe)
            },
            padDefaultFocus: !0,
            children: Ne(Qe ? "tutorial:done" : "tutorial:next")
          }), !Qe && (0, ie.jsx)(Fe.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ke.n)(Me)
            },
            children: Ne("tutorial:skip")
          })]
        })]
      })
    }
    const Se = 6;

    function re(ee) {
      let {
        rect: Me,
        margin: Pe
      } = ee;
      const Be = Math.max(0, Me.top - Pe),
        fe = Me.bottom + Pe,
        Ee = Math.max(0, Me.left - Pe),
        Ne = Me.right + Pe;
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Be
          }
        }), (0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fe,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Be,
            left: 0,
            width: Ee,
            height: fe - Be
          }
        }), (0, ie.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Be,
            left: Ne,
            right: 0,
            height: fe - Be
          }
        })]
      })
    }

    function Ie(ee) {
      let {
        target: Me,
        placement: Pe,
        boxRef: Be,
        className: Fe,
        spotlight: Ue = !0,
        spotlightMargin: Ke = Se,
        children: ke
      } = ee;
      const {
        getArrowProps: de,
        getTooltipProps: me,
        setTooltipRef: Oe,
        setTriggerRef: Re,
        update: ue
      } = (0, Qe.b)({
        placement: Pe,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ke]
      });
      (0, Ee.useLayoutEffect)((() => {
        Re(Me)
      }), [Me, Re]);
      const Ze = function(ee, Me) {
        const [Pe, Be] = (0, Ee.useState)(null);
        return (0, Ee.useEffect)((() => {
          if (!Me || !ee) return void Be(null);
          let Pe = 0,
            fe = null;
          const Ee = () => {
            const Me = ee.getBoundingClientRect();
            fe && Me.left === fe.left && Me.top === fe.top && Me.width === fe.width && Me.height === fe.height || (fe = Me, Be(Me)), Pe = requestAnimationFrame(Ee)
          };
          return Ee(), () => {
            cancelAnimationFrame(Pe)
          }
        }), [ee, Me]), Pe
      }(Me, Ue);
      (0, Ee.useEffect)((() => {
        null === ue || void 0 === ue || ue()
      }), [Ze, ue]), (0, Ee.useEffect)((() => {
        if (Ue || !Me || !ue) return;
        const ee = new ResizeObserver((() => {
          ue()
        }));
        return ee.observe(Me), Me.parentElement && ee.observe(Me.parentElement), () => {
          ee.disconnect()
        }
      }), [Me, Ue, ue]), (0, Ee.useEffect)((() => {
        Ue && (null === Me || void 0 === Me || Me.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Me, Ue]);
      const Ie = (0, Ee.useCallback)((ee => {
        Oe(ee), Be && (Be.current = ee)
      }), [Oe, Be]);
      return (0, Ne.createPortal)((0, ie.jsxs)(ie.Fragment, {
        children: [Ze && (0, ie.jsx)(re, {
          rect: Ze,
          margin: Ke
        }), (0, ie.jsxs)("div", {
          ref: Ie,
          ...me({
            className: fe()("tooltip-container SmallTextLight TutorialStep", Fe)
          }),
          children: [ke, (0, ie.jsx)("div", {
            ...de({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, ge.j)())
    }
    const De = (0, Ee.forwardRef)((function(ee, Me) {
      let {
        placement: Pe = "right",
        children: Be,
        ...fe
      } = ee;
      const Ne = Oe(fe),
        Qe = (0, Ee.useRef)(null),
        Fe = (0, Ee.useRef)(null);
      ue(fe, Ne, Qe, Fe);
      const [ge, Ue] = (0, Ee.useState)(null), Ke = Be.ref, ke = (0, Ee.useCallback)((ee => {
        Fe.current = ee, Ue(ee), me(Me, ee), me(Ke, ee)
      }), [Me, Ke]);
      return (0, ie.jsxs)(ie.Fragment, {
        children: [(0, Ee.cloneElement)(Be, {
          ref: ke
        }), Ne && (0, ie.jsx)(Ie, {
          target: ge,
          placement: Pe,
          boxRef: Qe,
          children: (0, ie.jsx)(Ze, {
            ...fe
          })
        })]
      })
    }));

    function be(ee) {
      const Me = Oe(ee),
        Pe = (0, Ee.useRef)(null);
      return ue(ee, Me, Pe, null), Me ? (0, Ne.createPortal)((0, ie.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, ie.jsx)("div", {
          ref: Pe,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, ie.jsx)(Ze, {
            ...ee
          })
        })
      }), (0, ge.j)()) : null
    }
  },
  41147: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ne
    });
    const Be = 4,
      fe = 12e3,
      Ee = 1e3;
    class Ne {
      constructor() {
        let {
          limit: ee = Be,
          windowMs: Me = fe,
          spacingMs: Pe = Ee,
          now: Ne = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ee, this.windowMs = Me, this.spacingMs = Pe, this.now = Ne
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ee of this.priority) ee.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ee = this.now();
        this.sent.push(ee), this.lastSentAt = ee, this.schedule(), this.notify()
      }
      addPriority(ee) {
        return this.priority.add(ee), () => {
          this.priority.delete(ee)
        }
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ee of this.priority)
          if (ee.waiting()) return !0;
        return !1
      }
      prune() {
        const ee = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ee;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ee = this.now(),
          Me = this.lastSentAt + this.spacingMs,
          Pe = Math.min(Me > ee ? Me : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Pe !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Pe - ee)))
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  41104: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Be
    });
    class Be {
      constructor(ee, Me, Pe) {
        this.cU = ee, this.beforeOpen = Me, this.afterClose = Pe, this.open = !1, this.Jd = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Jd && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ee) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ee)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Jd = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Jd || (this.snapshot = this.buildSnapshot(), this.cU(this.snapshot))
      }
    }
  },
  39374: (ee, Me, Pe) => {
    Pe.d(Me, {
      A: () => ve,
      D: () => Ge,
      G: () => Ve,
      J: () => ye,
      M: () => le,
      O: () => Le,
      d: () => Fe,
      h: () => ae,
      j: () => Qe,
      n: () => Xe,
      o: () => ne,
      r: () => Ie,
      t: () => Je,
      x: () => we
    });
    var Be = Pe(36);
    const fe = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ee = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ne = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Qe = Ee.filter((ee => "docsButton" !== ee)),
      Fe = Ne.filter((ee => "aiHelperButton" !== ee)),
      ge = "codeEditorTutorials",
      Ue = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ke = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ke = null,
      ie = null;
    const de = new Set,
      me = new Set;
    let Oe = null;
    const Re = new Set,
      ue = new Set;

    function Ze() {
      ue.forEach((ee => {
        ee()
      }))
    }

    function Se() {
      if (!ke) {
        const ee = Be.k.getItem(ge);
        ke = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return ke
    }

    function re(ee) {
      const Me = Se();
      Me[ee] || (ke = {
        ...Me,
        [ee]: !0
      }, Be.k.setItem(ge, ke))
    }

    function Ie(ee) {
      return "docsOverview" === ee ? Ee : "aiHelperOverview" === ee ? Ne : ie ? fe[ie] : []
    }

    function De(ee) {
      return ("worldCodeButton" !== ee || !Se().worldCodeIntroShown) && !Re.has(ee)
    }

    function be(ee) {
      var Me;
      return (null === (Me = Oe) || void 0 === Me ? void 0 : Me.name) === ee ? Oe.stepsDone : de
    }

    function ve(ee, Me) {
      if (! function(ee) {
          return Oe ? Oe.name === ee : "welcome" === ee
        }(ee) || !De(Me) || be(ee).has(Me)) return !1;
      if (Oe) return !0;
      const Pe = Ue[Me];
      return Pe ? !Se()[Pe] || me.has(Me) : !Se()[Ke[ee]]
    }

    function ne(ee) {
      var Me;
      return null !== (Me = Ie(ee).find((Me => ve(ee, Me)))) && void 0 !== Me ? Me : null
    }

    function Ae(ee) {
      var Me;
      re(Ke[ee]), (null === (Me = Oe) || void 0 === Me ? void 0 : Me.name) === ee && (Oe = null)
    }

    function ae(ee) {
      const Me = (Oe ? [Oe.name] : ["welcome", "docsOverview"]).find((Me => ne(Me) === ee));
      if (!Me) return;
      be(Me).add(ee);
      const Pe = Ue[ee];
      Pe && (re(Pe), Oe || me.add(ee)), null === ne(Me) && Ae(Me), Ze()
    }

    function oe(ee, Me) {
      const Pe = Ie(ee),
        Be = be(ee);
      for (let fe = Pe.indexOf(Me) - 1; fe >= 0; fe--)
        if (Be.has(Pe[fe]) && De(Pe[fe])) return Pe[fe];
      return null
    }

    function we(ee, Me) {
      return null !== oe(ee, Me)
    }

    function Je(ee, Me) {
      const Pe = oe(ee, Me);
      Pe && (be(ee).delete(Pe), Ze())
    }

    function Xe(ee) {
      Ae(ee), "welcome" === ee && Ie("welcome").forEach((ee => {
        const Me = Ue[ee];
        Me && re(Me)
      })), Ze()
    }

    function le(ee) {
      Oe = {
        name: ee,
        stepsDone: new Set
      }, Ze()
    }

    function Ge() {
      (Oe || 0 !== de.size || 0 !== me.size) && (Oe = null, de.clear(), me.clear(), Ze())
    }

    function Ve(ee, Me) {
      const Pe = Me ? ee : ie === ee ? null : ie;
      Pe !== ie && (ie = Pe, Ze())
    }

    function ye(ee, Me) {
      Re.has(ee) === Me && (Me ? Re.delete(ee) : Re.add(ee), Ze())
    }

    function Le(ee) {
      return ue.add(ee), () => {
        ue.delete(ee)
      }
    }
  },
  41134: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);