export const id = 16;
export const ids = [16];
export const modules = {
  39067: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => lr,
      h: () => gr,
      l: () => cr,
      o: () => Br
    });
    var pr = tr(1218),
      sr = tr.n(pr),
      Kr = tr(72),
      Cr = tr(88),
      br = tr(1601),
      kr = tr(1678),
      Sr = tr(1595),
      Rr = tr(1415),
      Nr = tr(1317),
      yr = tr(39072),
      qr = tr(1423);

    function Br(rr) {
      const [Lr, tr] = (0, Kr.useState)((() => (0, yr.p)(rr)));
      return (0, Kr.useEffect)((() => (tr((0, yr.p)(rr)), (0, yr.J)((() => {
        tr((0, yr.p)(rr))
      })))), [rr]), Lr
    }

    function ar(rr, Lr) {
      "function" === typeof rr ? rr(Lr) : rr && (rr.current = Lr)
    }

    function er(rr) {
      let {
        tutorial: Lr,
        step: tr,
        enabled: pr = !0
      } = rr;
      const sr = Br(Lr);
      return pr && sr === tr
    }

    function Zr(rr, Lr) {
      const tr = (0, yr.q)(rr),
        pr = tr.indexOf(Lr);
      return !tr.slice(pr + 1).some((Lr => (0, yr.z)(rr, Lr)))
    }

    function vr(rr, Lr, tr, pr) {
      let {
        tutorial: sr,
        step: Kr,
        waitForClick: Cr = !1,
        onPrevious: br
      } = rr;
      const kr = Lr && (0, yr.v)(sr, Kr),
        Sr = Lr && !Zr(sr, Kr),
        Nr = Cr ? pr : tr;
      let qr = null;
      kr ? qr = () => {
        null === br || void 0 === br || br(), (0, yr.s)(sr, Kr)
      } : Sr && (qr = () => {
        (0, yr.n)(sr)
      }), (0, Rr.u)("popup", null !== Nr && void 0 !== Nr ? Nr : tr, qr, Lr && null !== Nr, null, kr ? void 0 : "controller:menusSkipTutorial")
    }

    function wr(rr) {
      let {
        tutorial: Lr,
        step: tr,
        text: pr,
        waitForClick: sr = !1,
        onPrevious: Kr
      } = rr;
      const {
        t: Cr
      } = (0, Nr.z)(), br = Zr(Lr, tr);
      return (0, qr.jsxs)(qr.Fragment, {
        children: [(0, qr.jsx)("div", {
          className: "TutorialStepText",
          children: pr
        }), (0, qr.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, yr.v)(Lr, tr) && (0, qr.jsx)(kr.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Kr || void 0 === Kr || Kr(), (0, yr.s)(Lr, tr)
            },
            children: Cr("tutorial:back")
          }), !sr && (0, qr.jsx)(kr.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yr.f)(tr)
            },
            padDefaultFocus: !0,
            children: Cr(br ? "tutorial:done" : "tutorial:next")
          }), !br && (0, qr.jsx)(kr.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yr.n)(Lr)
            },
            children: Cr("tutorial:skip")
          })]
        })]
      })
    }
    const xr = 6;

    function jr(rr) {
      let {
        rect: Lr,
        margin: tr
      } = rr;
      const pr = Math.max(0, Lr.top - tr),
        sr = Lr.bottom + tr,
        Kr = Math.max(0, Lr.left - tr),
        Cr = Lr.right + tr;
      return (0, qr.jsxs)(qr.Fragment, {
        children: [(0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pr
          }
        }), (0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sr,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pr,
            left: 0,
            width: Kr,
            height: sr - pr
          }
        }), (0, qr.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pr,
            left: Cr,
            right: 0,
            height: sr - pr
          }
        })]
      })
    }

    function gr(rr) {
      let {
        target: Lr,
        placement: tr,
        boxRef: pr,
        className: kr,
        spotlight: Rr = !0,
        spotlightMargin: Nr = xr,
        children: yr
      } = rr;
      const {
        getArrowProps: Br,
        getTooltipProps: ar,
        setTooltipRef: er,
        setTriggerRef: Zr,
        update: vr
      } = (0, br.e)({
        placement: tr,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Nr]
      });
      (0, Kr.useLayoutEffect)((() => {
        Zr(Lr)
      }), [Lr, Zr]);
      const wr = function(rr, Lr) {
        const [tr, pr] = (0, Kr.useState)(null);
        return (0, Kr.useEffect)((() => {
          if (!Lr || !rr) return void pr(null);
          let tr = 0,
            sr = null;
          const Kr = () => {
            const Lr = rr.getBoundingClientRect();
            sr && Lr.left === sr.left && Lr.top === sr.top && Lr.width === sr.width && Lr.height === sr.height || (sr = Lr, pr(Lr)), tr = requestAnimationFrame(Kr)
          };
          return Kr(), () => {
            cancelAnimationFrame(tr)
          }
        }), [rr, Lr]), tr
      }(Lr, Rr);
      (0, Kr.useEffect)((() => {
        null === vr || void 0 === vr || vr()
      }), [wr, vr]), (0, Kr.useEffect)((() => {
        if (Rr || !Lr || !vr) return;
        const rr = new ResizeObserver((() => {
          vr()
        }));
        return rr.observe(Lr), Lr.parentElement && rr.observe(Lr.parentElement), () => {
          rr.disconnect()
        }
      }), [Lr, Rr, vr]), (0, Kr.useEffect)((() => {
        Rr && (null === Lr || void 0 === Lr || Lr.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Lr, Rr]);
      const gr = (0, Kr.useCallback)((rr => {
        er(rr), pr && (pr.current = rr)
      }), [er, pr]);
      return (0, Cr.createPortal)((0, qr.jsxs)(qr.Fragment, {
        children: [wr && (0, qr.jsx)(jr, {
          rect: wr,
          margin: Nr
        }), (0, qr.jsxs)("div", {
          ref: gr,
          ...ar({
            className: sr()("tooltip-container SmallTextLight TutorialStep", kr)
          }),
          children: [yr, (0, qr.jsx)("div", {
            ...Br({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sr.q)())
    }
    const cr = (0, Kr.forwardRef)((function(rr, Lr) {
      let {
        placement: tr = "right",
        children: pr,
        ...sr
      } = rr;
      const Cr = er(sr),
        br = (0, Kr.useRef)(null),
        kr = (0, Kr.useRef)(null);
      vr(sr, Cr, br, kr);
      const [Sr, Rr] = (0, Kr.useState)(null), Nr = pr.ref, yr = (0, Kr.useCallback)((rr => {
        kr.current = rr, Rr(rr), ar(Lr, rr), ar(Nr, rr)
      }), [Lr, Nr]);
      return (0, qr.jsxs)(qr.Fragment, {
        children: [(0, Kr.cloneElement)(pr, {
          ref: yr
        }), Cr && (0, qr.jsx)(gr, {
          target: Sr,
          placement: tr,
          boxRef: br,
          children: (0, qr.jsx)(wr, {
            ...sr
          })
        })]
      })
    }));

    function lr(rr) {
      const Lr = er(rr),
        tr = (0, Kr.useRef)(null);
      return vr(rr, Lr, tr, null), Lr ? (0, Cr.createPortal)((0, qr.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, qr.jsx)("div", {
          ref: tr,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, qr.jsx)(wr, {
            ...rr
          })
        })
      }), (0, Sr.q)()) : null
    }
  },
  40872: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Cr
    });
    const pr = 4,
      sr = 12e3,
      Kr = 1e3;
    class Cr {
      constructor() {
        let {
          limit: rr = pr,
          windowMs: Lr = sr,
          spacingMs: tr = Kr,
          now: Cr = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = rr, this.windowMs = Lr, this.spacingMs = tr, this.now = Cr
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const rr of this.priority) rr.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const rr = this.now();
        this.sent.push(rr), this.lastSentAt = rr, this.schedule(), this.notify()
      }
      addPriority(rr) {
        return this.priority.add(rr), () => {
          this.priority.delete(rr)
        }
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const rr of this.priority)
          if (rr.waiting()) return !0;
        return !1
      }
      prune() {
        const rr = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= rr;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const rr = this.now(),
          Lr = this.lastSentAt + this.spacingMs,
          tr = Math.min(Lr > rr ? Lr : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        tr !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, tr - rr)))
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40816: (rr, Lr, tr) => {
    tr.d(Lr, {
      e: () => pr
    });
    class pr {
      constructor(rr, Lr, tr) {
        this.qN = rr, this.beforeOpen = Lr, this.afterClose = tr, this.open = !1, this.oB = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.oB && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(rr) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(rr)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.oB = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.oB || (this.snapshot = this.buildSnapshot(), this.qN(this.snapshot))
      }
    }
  },
  39072: (rr, Lr, tr) => {
    tr.d(Lr, {
      C: () => Tr,
      E: () => Jr,
      F: () => Wr,
      H: () => Dr,
      J: () => Pr,
      d: () => kr,
      f: () => Er,
      j: () => br,
      n: () => nr,
      p: () => ur,
      q: () => gr,
      s: () => ir,
      v: () => Fr,
      z: () => fr
    });
    var pr = tr(50);
    const sr = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Kr = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Cr = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      br = Kr.filter((rr => "docsButton" !== rr)),
      kr = Cr.filter((rr => "aiHelperButton" !== rr)),
      Sr = "codeEditorTutorials",
      Rr = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Nr = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let yr = null,
      qr = null;
    const Br = new Set,
      ar = new Set;
    let er = null;
    const Zr = new Set,
      vr = new Set;

    function wr() {
      vr.forEach((rr => {
        rr()
      }))
    }

    function xr() {
      if (!yr) {
        const rr = pr.h.getItem(Sr);
        yr = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof rr && null !== rr ? rr : {}
        }
      }
      return yr
    }

    function jr(rr) {
      const Lr = xr();
      Lr[rr] || (yr = {
        ...Lr,
        [rr]: !0
      }, pr.h.setItem(Sr, yr))
    }

    function gr(rr) {
      return "docsOverview" === rr ? Kr : "aiHelperOverview" === rr ? Cr : qr ? sr[qr] : []
    }

    function cr(rr) {
      return ("worldCodeButton" !== rr || !xr().worldCodeIntroShown) && !Zr.has(rr)
    }

    function lr(rr) {
      var Lr;
      return (null === (Lr = er) || void 0 === Lr ? void 0 : Lr.name) === rr ? er.stepsDone : Br
    }

    function fr(rr, Lr) {
      if (! function(rr) {
          return er ? er.name === rr : "welcome" === rr
        }(rr) || !cr(Lr) || lr(rr).has(Lr)) return !1;
      if (er) return !0;
      const tr = Rr[Lr];
      return tr ? !xr()[tr] || ar.has(Lr) : !xr()[Nr[rr]]
    }

    function ur(rr) {
      var Lr;
      return null !== (Lr = gr(rr).find((Lr => fr(rr, Lr)))) && void 0 !== Lr ? Lr : null
    }

    function Hr(rr) {
      var Lr;
      jr(Nr[rr]), (null === (Lr = er) || void 0 === Lr ? void 0 : Lr.name) === rr && (er = null)
    }

    function Er(rr) {
      const Lr = (er ? [er.name] : ["welcome", "docsOverview"]).find((Lr => ur(Lr) === rr));
      if (!Lr) return;
      lr(Lr).add(rr);
      const tr = Rr[rr];
      tr && (jr(tr), er || ar.add(rr)), null === ur(Lr) && Hr(Lr), wr()
    }

    function Yr(rr, Lr) {
      const tr = gr(rr),
        pr = lr(rr);
      for (let sr = tr.indexOf(Lr) - 1; sr >= 0; sr--)
        if (pr.has(tr[sr]) && cr(tr[sr])) return tr[sr];
      return null
    }

    function Fr(rr, Lr) {
      return null !== Yr(rr, Lr)
    }

    function ir(rr, Lr) {
      const tr = Yr(rr, Lr);
      tr && (lr(rr).delete(tr), wr())
    }

    function nr(rr) {
      Hr(rr), "welcome" === rr && gr("welcome").forEach((rr => {
        const Lr = Rr[rr];
        Lr && jr(Lr)
      })), wr()
    }

    function Dr(rr) {
      er = {
        name: rr,
        stepsDone: new Set
      }, wr()
    }

    function Tr() {
      (er || 0 !== Br.size || 0 !== ar.size) && (er = null, Br.clear(), ar.clear(), wr())
    }

    function Jr(rr, Lr) {
      const tr = Lr ? rr : qr === rr ? null : qr;
      tr !== qr && (qr = tr, wr())
    }

    function Wr(rr, Lr) {
      Zr.has(rr) === Lr && (Lr ? Zr.delete(rr) : Zr.add(rr), wr())
    }

    function Pr(rr) {
      return vr.add(rr), () => {
        vr.delete(rr)
      }
    }
  },
  40858: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);