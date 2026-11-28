export const id = 15;
export const ids = [15];
export const modules = {
  38340: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Nt,
      i: () => Bt,
      l: () => Yt,
      o: () => Tt
    });
    var dt = bt(1116),
      qt = bt.n(dt),
      Kt = bt(44),
      Wt = bt(64),
      Dt = bt(1478),
      Qt = bt(1545),
      Ct = bt(1473),
      Jt = bt(1308),
      Vt = bt(1204),
      pt = bt(38344),
      It = bt(1317);

    function Tt(tt) {
      const [jt, bt] = (0, Kt.useState)((() => (0, pt.m)(tt)));
      return (0, Kt.useEffect)((() => (bt((0, pt.m)(tt)), (0, pt.I)((() => {
        bt((0, pt.m)(tt))
      })))), [tt]), jt
    }

    function nt(tt, jt) {
      "function" === typeof tt ? tt(jt) : tt && (tt.current = jt)
    }

    function ot(tt) {
      let {
        tutorial: jt,
        step: bt,
        enabled: dt = !0
      } = tt;
      const qt = Tt(jt);
      return dt && qt === bt
    }

    function rt(tt, jt) {
      const bt = (0, pt.n)(tt),
        dt = bt.indexOf(jt);
      return !bt.slice(dt + 1).some((jt => (0, pt.v)(tt, jt)))
    }

    function it(tt, jt, bt, dt) {
      let {
        tutorial: qt,
        step: Kt,
        waitForClick: Wt = !1,
        onPrevious: Dt
      } = tt;
      const Qt = jt && (0, pt.r)(qt, Kt),
        Ct = jt && !rt(qt, Kt),
        Vt = Wt ? dt : bt;
      let It = null;
      Qt ? It = () => {
        null === Dt || void 0 === Dt || Dt(), (0, pt.p)(qt, Kt)
      } : Ct && (It = () => {
        (0, pt.j)(qt)
      }), (0, Jt.m)("popup", null !== Vt && void 0 !== Vt ? Vt : bt, It, jt && null !== Vt, null, Qt ? void 0 : "controller:menusSkipTutorial")
    }

    function Rt(tt) {
      let {
        tutorial: jt,
        step: bt,
        text: dt,
        waitForClick: qt = !1,
        onPrevious: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Vt.J)(), Dt = rt(jt, bt);
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, It.jsx)("div", {
          className: "TutorialStepText",
          children: dt
        }), (0, It.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, pt.r)(jt, bt) && (0, It.jsx)(Qt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Kt || void 0 === Kt || Kt(), (0, pt.p)(jt, bt)
            },
            children: Wt("tutorial:back")
          }), !qt && (0, It.jsx)(Qt.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, pt.f)(bt)
            },
            padDefaultFocus: !0,
            children: Wt(Dt ? "tutorial:done" : "tutorial:next")
          }), !Dt && (0, It.jsx)(Qt.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, pt.j)(jt)
            },
            children: Wt("tutorial:skip")
          })]
        })]
      })
    }
    const zt = 6;

    function lt(tt) {
      let {
        rect: jt,
        margin: bt
      } = tt;
      const dt = Math.max(0, jt.top - bt),
        qt = jt.bottom + bt,
        Kt = Math.max(0, jt.left - bt),
        Wt = jt.right + bt;
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dt
          }
        }), (0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qt,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dt,
            left: 0,
            width: Kt,
            height: qt - dt
          }
        }), (0, It.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dt,
            left: Wt,
            right: 0,
            height: qt - dt
          }
        })]
      })
    }

    function Bt(tt) {
      let {
        target: jt,
        placement: bt,
        boxRef: dt,
        className: Qt,
        spotlight: Jt = !0,
        spotlightMargin: Vt = zt,
        children: pt
      } = tt;
      const {
        getArrowProps: Tt,
        getTooltipProps: nt,
        setTooltipRef: ot,
        setTriggerRef: rt,
        update: it
      } = (0, Dt.b)({
        placement: bt,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Vt]
      });
      (0, Kt.useLayoutEffect)((() => {
        rt(jt)
      }), [jt, rt]);
      const Rt = function(tt, jt) {
        const [bt, dt] = (0, Kt.useState)(null);
        return (0, Kt.useEffect)((() => {
          if (!jt || !tt) return void dt(null);
          let bt = 0,
            qt = null;
          const Kt = () => {
            const jt = tt.getBoundingClientRect();
            qt && jt.left === qt.left && jt.top === qt.top && jt.width === qt.width && jt.height === qt.height || (qt = jt, dt(jt)), bt = requestAnimationFrame(Kt)
          };
          return Kt(), () => {
            cancelAnimationFrame(bt)
          }
        }), [tt, jt]), bt
      }(jt, Jt);
      (0, Kt.useEffect)((() => {
        null === it || void 0 === it || it()
      }), [Rt, it]), (0, Kt.useEffect)((() => {
        if (Jt || !jt || !it) return;
        const tt = new ResizeObserver((() => {
          it()
        }));
        return tt.observe(jt), jt.parentElement && tt.observe(jt.parentElement), () => {
          tt.disconnect()
        }
      }), [jt, Jt, it]), (0, Kt.useEffect)((() => {
        Jt && (null === jt || void 0 === jt || jt.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jt, Jt]);
      const Bt = (0, Kt.useCallback)((tt => {
        ot(tt), dt && (dt.current = tt)
      }), [ot, dt]);
      return (0, Wt.createPortal)((0, It.jsxs)(It.Fragment, {
        children: [Rt && (0, It.jsx)(lt, {
          rect: Rt,
          margin: Vt
        }), (0, It.jsxs)("div", {
          ref: Bt,
          ...nt({
            className: qt()("tooltip-container SmallTextLight TutorialStep", Qt)
          }),
          children: [pt, (0, It.jsx)("div", {
            ...Tt({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Ct.j)())
    }
    const Yt = (0, Kt.forwardRef)((function(tt, jt) {
      let {
        placement: bt = "right",
        children: dt,
        ...qt
      } = tt;
      const Wt = ot(qt),
        Dt = (0, Kt.useRef)(null),
        Qt = (0, Kt.useRef)(null);
      it(qt, Wt, Dt, Qt);
      const [Ct, Jt] = (0, Kt.useState)(null), Vt = dt.ref, pt = (0, Kt.useCallback)((tt => {
        Qt.current = tt, Jt(tt), nt(jt, tt), nt(Vt, tt)
      }), [jt, Vt]);
      return (0, It.jsxs)(It.Fragment, {
        children: [(0, Kt.cloneElement)(dt, {
          ref: pt
        }), Wt && (0, It.jsx)(Bt, {
          target: Ct,
          placement: bt,
          boxRef: Dt,
          children: (0, It.jsx)(Rt, {
            ...qt
          })
        })]
      })
    }));

    function Nt(tt) {
      const jt = ot(tt),
        bt = (0, Kt.useRef)(null);
      return it(tt, jt, bt, null), jt ? (0, Wt.createPortal)((0, It.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, It.jsx)("div", {
          ref: bt,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, It.jsx)(Rt, {
            ...tt
          })
        })
      }), (0, Ct.j)()) : null
    }
  },
  40043: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt
    });
    const dt = 4,
      qt = 12e3,
      Kt = 1e3;
    class Wt {
      constructor() {
        let {
          limit: tt = dt,
          windowMs: jt = qt,
          spacingMs: bt = Kt,
          now: Wt = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = tt, this.windowMs = jt, this.spacingMs = bt, this.now = Wt
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const tt of this.priority) tt.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const tt = this.now();
        this.sent.push(tt), this.lastSentAt = tt, this.schedule(), this.notify()
      }
      addPriority(tt) {
        return this.priority.add(tt), () => {
          this.priority.delete(tt)
        }
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const tt of this.priority)
          if (tt.waiting()) return !0;
        return !1
      }
      prune() {
        const tt = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= tt;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const tt = this.now(),
          jt = this.lastSentAt + this.spacingMs,
          bt = Math.min(jt > tt ? jt : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        bt !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, bt - tt)))
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40009: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => dt
    });
    class dt {
      constructor(tt, jt, bt) {
        this.kC = tt, this.beforeOpen = jt, this.afterClose = bt, this.open = !1, this.iI = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.iI && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.iI = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.iI || (this.snapshot = this.buildSnapshot(), this.kC(this.snapshot))
      }
    }
  },
  40802: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Jb
    });
    var dt = bt(44);
    var qt = bt(16),
      Kt = bt(2049),
      Wt = bt(19),
      Dt = bt(3398),
      Qt = bt(1116),
      Ct = bt.n(Qt),
      Jt = bt(1539),
      Vt = bt(1204),
      pt = bt(5285),
      It = bt(1455),
      Tt = bt(1545),
      nt = bt(2051),
      ot = bt(1473),
      rt = bt(2037),
      it = bt(2098),
      Rt = bt(193);
    const zt = bt(40809),
      lt = Object.fromEntries(zt.keys().map((tt => [tt.replace(/^\.\/(.*)\.webp$/, "$1"), zt(tt)]))),
      Bt = new Set;

    function Yt(tt, jt) {
      const bt = jt ? tt : `${tt}-uncaught`,
        dt = (0, Rt.d)(lt, bt);
      return void 0 !== dt || Bt.has(bt) || (Bt.add(bt), console.warn(`Containment Breach has no mugshot ${bt}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), dt
    }
    var Nt = bt(1317);
    const vt = "containmentBreach",
      Ot = "Gold Coin";

    function St(tt) {
      let {
        open: jt,
        onDismiss: bt,
        title: dt,
        className: qt,
        decor: Kt,
        headerExtra: Wt,
        status: Dt,
        statusRefused: Qt = !1,
        children: Jt
      } = tt;
      const Vt = `${qt}Title`;
      return (0, Nt.jsx)(pt.b, {
        show: jt,
        close: bt,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Nt.jsxs)("section", {
          className: Ct()("ContainmentBoardPanel", qt),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Vt,
          children: [Kt && (0, Nt.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Kt
          }), (0, Nt.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Nt.jsx)("h2", {
              id: Vt,
              className: "VisuallyHidden",
              children: dt
            }), Wt, (0, Nt.jsx)(Tt.n, {
              onClick: bt
            })]
          }), (0, Nt.jsx)("div", {
            className: "BoardBody",
            children: Jt
          }), void 0 !== Dt && (0, Nt.jsx)("footer", {
            className: Ct()("BoardStatus", {
              Refused: Qt
            }),
            children: Dt
          })]
        })
      })
    }

    function Mt(tt) {
      let {
        itemName: jt
      } = tt;
      return (0, Nt.jsx)(nt.d, {
        itemName: jt,
        amount: 0
      })
    }

    function Ht(tt) {
      let {
        anomalyId: jt,
        caught: bt
      } = tt;
      const qt = (0, dt.useRef)(null);
      return (0, It.b)(qt, !bt), (0, Nt.jsx)("span", {
        ref: qt,
        className: Ct()("BoardMugshot", {
          Uncaught: !bt
        }),
        children: (0, Nt.jsx)("img", {
          src: Yt(jt, bt),
          alt: "",
          draggable: !1
        })
      })
    }

    function ct(tt) {
      let {
        itemName: jt,
        amount: bt,
        ED: dt,
        inTile: qt = !1
      } = tt;
      return (0, Nt.jsx)(ot.f, {
        delayShow: 200,
        hoverOnly: qt,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Nt.jsx)(mt, {
          itemName: jt,
          amount: bt,
          ED: dt
        }),
        children: (0, Nt.jsxs)("span", {
          className: Ct()("BoardChip", {
            Short: void 0 !== dt && dt < bt
          }),
          children: [(0, Nt.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Nt.jsx)(Mt, {
              itemName: jt
            })
          }), bt.toLocaleString()]
        })
      })
    }
    const st = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function mt(tt) {
      var jt;
      let {
        itemName: bt,
        amount: dt,
        ED: qt
      } = tt;
      const {
        t: Kt
      } = (0, Vt.J)(), Wt = (0, it.f)("itemInfo", (tt => tt[bt])), {
        lore: Dt,
        droppedBy: Qt
      } = function(tt) {
        if ("string" !== typeof tt) return {
          lore: tt,
          droppedBy: null
        };
        const jt = st.exec(tt);
        return null === jt ? {
          lore: tt,
          droppedBy: null
        } : {
          lore: "" === jt[1] ? void 0 : jt[1],
          droppedBy: jt[2]
        }
      }(null === Wt || void 0 === Wt ? void 0 : Wt.description);
      return (0, Nt.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Nt.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Nt.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Nt.jsx)(Mt, {
              itemName: bt
            })
          }), (0, Nt.jsx)(rt.b, {
            text: null !== (jt = null === Wt || void 0 === Wt ? void 0 : Wt.displayName) && void 0 !== jt ? jt : bt,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Dt || null !== Qt) && (0, Nt.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Dt && (0, Nt.jsx)(rt.b, {
            text: Dt,
            className: "BoardChipTooltipDescription"
          }), null !== Qt && (0, Nt.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Nt.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Kt(`${vt}:chipDroppedBy`)
            }), Qt]
          })]
        }), void 0 !== qt && (0, Nt.jsxs)("div", {
          className: Ct()("BoardChipTooltipHeld", {
            Short: qt < dt
          }),
          children: [(0, Nt.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Kt(`${vt}:chipYouHave`)
          }), (0, Nt.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Nt.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: qt.toLocaleString()
            }), ` / ${dt.toLocaleString()}`]
          }), (0, Nt.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Nt.jsx)("span", {
              style: {
                width: (dt > 0 ? 100 * Math.min(1, qt / dt) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function et(tt) {
      let {
        icon: jt,
        name: bt,
        selected: dt,
        locked: qt,
        className: Kt,
        buttonRef: Wt,
        onSelect: Dt,
        children: Qt
      } = tt;
      return (0, Nt.jsxs)("button", {
        ref: Wt,
        type: "button",
        className: Ct()("BoardTile", Kt, {
          Selected: dt,
          Locked: qt
        }),
        onClick: Dt,
        children: [(0, Nt.jsx)("span", {
          className: "BoardTileIcon",
          children: jt
        }), (0, Nt.jsx)("span", {
          className: "BoardTileName",
          children: bt
        }), Qt]
      })
    }

    function Ut(tt) {
      let {
        icon: jt,
        name: bt,
        children: dt
      } = tt;
      return (0, Nt.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Nt.jsx)("span", {
          className: "BoardDetailIcon",
          children: jt
        }), (0, Nt.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Nt.jsx)("h3", {
            children: bt
          }), (0, Nt.jsx)("span", {
            className: "BoardDetailStatus",
            children: dt
          })]
        })]
      })
    }

    function Gt(tt) {
      let {
        coins: jt,
        children: bt
      } = tt;
      return (0, Nt.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Nt.jsx)(ct, {
          itemName: Ot,
          amount: jt
        }), bt]
      })
    }
    var xt = bt(40009);
    const ht = "containmentCodexView";
    class Zt extends xt.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = tt => {
          this.selectedId = tt, this.emit()
        }
      }
      RJ(tt) {
        this.entries = tt.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Pt = {
        codexAnyDifficulty: `${vt}:codexNeedsAny`,
        codexNormalOnly: `${vt}:codexNeedsNormal`,
        codexHardOnly: `${vt}:codexNeedsHard`
      },
      ut = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      gt = {
        codexContained: `${vt}:codexContainedBadge`,
        codexEncountered: `${vt}:codexEncounteredBadge`,
        codexUnidentified: `${vt}:codexUnidentifiedBadge`
      },
      Xt = ["94%", "81%", "88%", "46%", "72%"];

    function Et(tt) {
      let {
        entry: jt
      } = tt;
      const {
        t: bt
      } = (0, Vt.J)();
      return (0, Nt.jsx)("span", {
        className: Ct()("BoardBadge", ut[jt.codexEntryState]),
        children: bt(gt[jt.codexEntryState])
      })
    }

    function Ft(tt) {
      const {
        t: jt
      } = (0, Vt.J)();
      return "codexUnidentified" === tt.codexEntryState ? jt(`${vt}:codexUnidentifiedName`) : tt.codexEntryName
    }

    function yt(tt) {
      let {
        entry: jt
      } = tt;
      return "codexUnidentified" === jt.codexEntryState ? (0, Nt.jsx)(Mt, {
        itemName: "Book"
      }) : (0, Nt.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Nt.jsx)(Ht, {
          anomalyId: jt.codexEntryId,
          caught: "codexContained" === jt.codexEntryState
        }), (0, Nt.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Lt(tt) {
      let {
        entry: jt,
        selected: bt,
        onSelect: dt
      } = tt;
      const qt = "codexUnidentified" === jt.codexEntryState;
      return (0, Nt.jsxs)(et, {
        icon: (0, Nt.jsx)(yt, {
          entry: jt
        }),
        name: Ft(jt),
        selected: bt,
        locked: qt,
        className: Ct()("CodexFolder", ut[jt.codexEntryState]),
        onSelect: () => {
          dt(jt.codexEntryId)
        },
        children: [!qt && (0, Nt.jsx)(Et, {
          entry: jt
        }), qt && (0, Nt.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function kt(tt) {
      let {
        count: jt
      } = tt;
      const bt = [];
      for (let dt = Math.min(jt, 25); dt > 0; dt -= 5) bt.push(Math.min(dt, 5));
      return (0, Nt.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: bt.map(((tt, jt) => (0, Nt.jsx)("span", {
          className: Ct()("CodexTallyGroup", {
            Gate: 5 === tt
          }),
          children: Array.from({
            length: Math.min(tt, 4)
          }, ((tt, jt) => (0, Nt.jsx)("span", {
            className: "CodexTallyMark"
          }, jt)))
        }, jt)))
      })
    }

    function ft(tt) {
      let {
        contained: jt,
        total: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)();
      return (0, Nt.jsxs)("div", {
        className: "CodexProgress",
        children: [dt(`${vt}:codexProgress`, {
          contained: String(jt),
          total: String(bt)
        }), (0, Nt.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Nt.jsx)("span", {
            style: {
              width: jt / bt * 100 + "%"
            }
          })
        })]
      })
    }

    function wt(tt) {
      let {
        entry: jt,
        fileNumber: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)(), qt = "codexContained" === jt.codexEntryState;
      return (0, Nt.jsx)("section", {
        className: "BoardDetail",
        children: (0, Nt.jsxs)("article", {
          className: Ct()("CodexDossier", ut[jt.codexEntryState]),
          children: [(0, Nt.jsx)("span", {
            className: "CodexFileNumber",
            children: dt(`${vt}:codexFileNumber`, {
              number: String(bt).padStart(3, "0")
            })
          }), (0, Nt.jsx)(Ut, {
            icon: (0, Nt.jsx)(yt, {
              entry: jt
            }),
            name: Ft(jt),
            children: (0, Nt.jsx)(Et, {
              entry: jt
            })
          }), qt && (0, Nt.jsxs)(Nt.Fragment, {
            children: [(0, Nt.jsx)("p", {
              className: "BoardDescription",
              children: jt.codexEntryLore
            }), (0, Nt.jsxs)("p", {
              className: "CodexTally",
              children: [dt(`${vt}:codexContainments`, {
                count: String(jt.codexEntryContainedCount)
              }), (0, Nt.jsx)(kt, {
                count: jt.codexEntryContainedCount
              })]
            }), (0, Nt.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: dt(`${vt}:codexContainedBadge`)
            })]
          }), !qt && (0, Nt.jsxs)(Nt.Fragment, {
            children: [(0, Nt.jsxs)("div", {
              className: "CodexRedaction",
              children: [Xt.map((tt => (0, Nt.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: tt
                }
              }, tt))), (0, Nt.jsx)("p", {
                className: "CodexRedacted",
                children: dt(`${vt}:codexRedacted`)
              })]
            }), "" !== jt.codexEntryHint && (0, Nt.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Nt.jsx)("h4", {
                children: dt(`${vt}:codexHintLabel`)
              }), (0, Nt.jsx)("p", {
                children: jt.codexEntryHint
              })]
            }), (0, Nt.jsx)("p", {
              className: "CodexClearance",
              children: dt(Pt[jt.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function At(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Jt.j)(ht, jt.getSnapshot()),
        {
          t: dt
        } = (0, Vt.J)();
      if (0 === bt.entries.length) return null;
      const qt = bt.entries.find((tt => tt.codexEntryId === bt.selectedId)),
        Kt = bt.entries.filter((tt => "codexContained" === tt.codexEntryState)).length,
        Wt = bt.entries.map((tt => tt.codexEntryId)).sort().indexOf(qt.codexEntryId) + 1;
      return (0, Nt.jsxs)(St, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt(`${vt}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Nt.jsx)(ft, {
          contained: Kt,
          total: bt.entries.length
        }),
        children: [(0, Nt.jsx)("div", {
          className: "BoardTiles",
          children: bt.entries.map((tt => (0, Nt.jsx)(Lt, {
            entry: tt,
            selected: tt === qt,
            onSelect: jt.select
          }, tt.codexEntryId)))
        }), (0, Nt.jsx)(wt, {
          entry: qt,
          fileNumber: Wt
        })]
      })
    }
    var tj = bt(348);
    class jj extends xt.e {
      constructor(tt, jt, bt, dt, qt, Kt) {
        super(tt, jt, bt), this.pacer = dt, this.command = qt, this.predict = Kt, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = tt => {
          this.selectedId = tt, this.emit()
        }, this.act = (tt, jt) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${tt} ${jt}`, this.rollBack)) return;
          const bt = this.predict(this.board, tt, jt);
          null !== bt && (this.board = bt.board, this.notice = bt.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = dt.subscribe((() => {
          this.emit()
        }))
      }
      RJ(tt) {
        const jt = this.messageOpens(tt);
        if (jt && this.open) return this.board === this.confirmed && (this.board = tt), this.confirmed = tt, void this.emit();
        if (this.board = tt, this.confirmed = tt, this.pacer.onReply(), jt) return this.notice = null, this.selectedId = this.openingSelection(tt), void this.show();
        const bt = this.messageNotice(tt);
        null !== bt && (this.notice = bt), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function bj(tt, jt) {
      return tt.loadoutCoins >= jt.loadoutCostCoins && jt.loadoutCostParts.every((jt => function(tt, jt) {
        return dj(tt, jt).loadoutHeldPartAmount
      }(tt, jt.loadoutPartCurrency) >= jt.loadoutPartAmount))
    }

    function dj(tt, jt) {
      return tt.loadoutHeldParts.find((tt => tt.loadoutHeldPartCurrency === jt))
    }

    function qj(tt, jt) {
      return tt.loadoutSlots.find((tt => tt.loadoutSlotKind === jt))
    }

    function Kj(tt) {
      return tt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)).length >= tt.loadoutMaxPerks
    }

    function Wj(tt, jt, bt) {
      for (const qt of tt.loadoutSlots) {
        const dt = qt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === bt));
        if (dt) return "loadoutArmour" === qt.loadoutSlotKind ? aj(tt, qt, dt, jt) : Dj(tt, qt, dt, jt)
      }
      const dt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === bt));
      return dt ? function(tt, jt, bt) {
        const dt = jt.loadoutPerkOwned,
          qt = jt.loadoutPerkEquipped,
          Kt = jt.loadoutPerkName,
          Wt = Kj(tt);
        if ("loadoutUnlock" === bt) {
          if (dt || !bj(tt, jt.loadoutPerkCost)) return null;
          const bt = {
            ...jt,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Wt
          };
          return {
            board: Cj(Jj(tt, jt.loadoutPerkCost), bt),
            notice: Vj(Wt ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Kt)
          }
        }
        if ("loadoutUpgrade" === bt || !dt || "loadoutEquip" === bt === qt || !qt && Wt) return null;
        return {
          board: Cj(tt, {
            ...jt,
            loadoutPerkEquipped: !qt
          }),
          notice: Vj(qt ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Kt)
        }
      }(tt, dt, jt) : null
    }

    function Dj(tt, jt, bt, dt) {
      const qt = bt.loadoutOptionOwnedTier,
        Kt = bt.loadoutOptionName;
      if ("loadoutEquip" === dt) return 0 === qt ? null : {
        board: Qj(tt, jt, bt.loadoutOptionId, null),
        notice: Vj("loadoutNoticeEquipped", Kt)
      };
      const Wt = "loadoutUnlock" === dt;
      if (Wt && 0 !== qt || "loadoutUpgrade" === dt && (0 === qt || qt >= bt.loadoutOptionTiers.length) || "loadoutUnequip" === dt) return null;
      const Dt = bt.loadoutOptionTiers[qt].loadoutTierCost;
      if (!bj(tt, Dt)) return null;
      const Qt = {
          ...bt,
          loadoutOptionOwnedTier: qt + 1
        },
        Ct = Wt ? bt.loadoutOptionId : jt.loadoutSlotEquippedId;
      return {
        board: Qj(Jj(tt, Dt), jt, Ct, Qt),
        notice: Wt ? Vj("loadoutNoticeUnlocked", Kt) : Vj("loadoutNoticeUpgraded", Kt, qt + 1)
      }
    }

    function aj(tt, jt, bt, dt) {
      const qt = bt.loadoutOptionOwnedTier > 0,
        Kt = bt.loadoutOptionName;
      if ("loadoutEquip" === dt && qt) return {
        board: Qj(tt, jt, bt.loadoutOptionId, null),
        notice: Vj("loadoutNoticeEquipped", Kt)
      };
      const Wt = bt.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== dt || qt || !bj(tt, Wt) ? null : {
        board: Qj(Jj(tt, Wt), jt, bt.loadoutOptionId, {
          ...bt,
          loadoutOptionOwnedTier: 1
        }),
        notice: Vj("loadoutNoticeUnlocked", Kt)
      }
    }

    function Qj(tt, jt, bt, dt) {
      const qt = {
        ...jt,
        loadoutSlotEquippedId: bt,
        loadoutSlotOptions: jt.loadoutSlotOptions.map((tt => null !== dt && tt.loadoutOptionId === dt.loadoutOptionId ? dt : tt))
      };
      return {
        ...tt,
        loadoutSlots: tt.loadoutSlots.map((tt => tt === jt ? qt : tt))
      }
    }

    function Cj(tt, jt) {
      return {
        ...tt,
        loadoutPerks: tt.loadoutPerks.map((tt => tt.loadoutPerkId === jt.loadoutPerkId ? jt : tt))
      }
    }

    function Jj(tt, jt) {
      return {
        ...tt,
        loadoutCoins: tt.loadoutCoins - jt.loadoutCostCoins,
        loadoutHeldParts: tt.loadoutHeldParts.map((tt => {
          const bt = jt.loadoutCostParts.find((jt => jt.loadoutPartCurrency === tt.loadoutHeldPartCurrency));
          return bt ? {
            ...tt,
            loadoutHeldPartAmount: tt.loadoutHeldPartAmount - bt.loadoutPartAmount
          } : tt
        }))
      }
    }

    function Vj(tt, jt) {
      return {
        loadoutNoticeKey: tt,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: jt,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const pj = "containmentLoadoutView";
    class Ij extends jj {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, bt, dt, "loadout", Wj), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = tt => {
          this.slot = tt, this.selectedId = Tj(this.board, tt), this.emit()
        }
      }
      messageOpens(tt) {
        return tt.loadoutMessageOpens
      }
      messageNotice(tt) {
        return tt.loadoutNotice
      }
      openingSelection(tt) {
        return Tj(tt, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }

    function Tj(tt, jt) {
      if ("loadoutPerks" === jt) {
        var bt;
        const jt = tt.loadoutPerks;
        return (null !== (bt = jt.find((tt => tt.loadoutPerkEquipped))) && void 0 !== bt ? bt : jt[0]).loadoutPerkId
      }
      return qj(tt, jt).loadoutSlotEquippedId
    }
    const nj = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var oj = bt(38340),
      rj = bt(1308);
    const ij = {
        loadoutPrimary: `${vt}:loadoutSlotPrimary`,
        loadoutSecondary: `${vt}:loadoutSlotSecondary`,
        loadoutOffensive: `${vt}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${vt}:loadoutSlotSelfHelp`,
        loadoutArmour: `${vt}:loadoutSlotArmour`,
        loadoutPerks: `${vt}:loadoutSlotPerks`
      },
      Rj = {
        section: "right",
        ap: "bottom",
        act: "top"
      },
      zj = (0, dt.createContext)({
        step: null,
        targetRef: () => {}
      });

    function lj() {
      const {
        step: tt,
        targetRef: jt
      } = (0, dt.useContext)(zj);
      return (bt, dt) => (null === tt || void 0 === tt ? void 0 : tt.kind) === bt && tt.id === dt ? jt : void 0
    }

    function Bj(tt, jt) {
      const bt = jt.loadoutTargetId;
      if ("loadoutPerks" === jt.loadoutTargetSection) {
        const jt = tt.loadoutPerks.find((tt => tt.loadoutPerkId === bt));
        return {
          name: jt.loadoutPerkName,
          owned: jt.loadoutPerkOwned,
          equipped: jt.loadoutPerkEquipped
        }
      }
      const dt = qj(tt, jt.loadoutTargetSection),
        qt = dt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === bt));
      return {
        name: qt.loadoutOptionName,
        owned: qt.loadoutOptionOwnedTier > 0,
        equipped: dt.loadoutSlotEquippedId === bt
      }
    }

    function Yj(tt, jt, bt, dt) {
      const [qt, Kt] = tt(`${vt}:${jt}`, {
        [bt]: "\x01"
      }).split("\x01");
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [qt, (0, Nt.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: dt
        }), Kt]
      })
    }

    function Nj(tt) {
      let {
        view: jt,
        onDismiss: bt,
        children: qt
      } = tt;
      const {
        t: Kt
      } = (0, Vt.J)(), Wt = jt.loadout, Dt = jt.open ? Wt.loadoutWalkthrough.map((tt => ({
        target: tt,
        info: Bj(Wt, tt)
      }))).find((tt => {
        let {
          info: jt
        } = tt;
        return !jt.equipped
      })) : void 0;
      let Qt = null,
        Ct = null;
      if (void 0 !== Dt) {
        const {
          target: tt,
          info: bt
        } = Dt;
        jt.slot !== tt.loadoutTargetSection ? (Qt = {
          kind: "section",
          id: tt.loadoutTargetSection
        }, Ct = Yj(Kt, "loadoutWalkthroughSection", "section", Kt(ij[tt.loadoutTargetSection]))) : jt.selectedId !== tt.loadoutTargetId ? (Qt = {
          kind: "ap",
          id: tt.loadoutTargetId
        }, Ct = Yj(Kt, "loadoutWalkthroughPick", "name", bt.name)) : (Qt = {
          kind: "act",
          id: tt.loadoutTargetId
        }, Ct = Yj(Kt, bt.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", bt.name))
      }
      const Jt = null === Qt ? null : function(tt) {
          return `${tt.kind}:${tt.id}`
        }(Qt),
        [pt, It] = (0, dt.useState)(null),
        Tt = (0, dt.useCallback)((tt => {
          It((jt => null !== tt ? {
            key: Jt,
            node: tt
          } : (null === jt || void 0 === jt ? void 0 : jt.key) === Jt ? null : jt))
        }), [Jt]),
        nt = null !== Jt && (null === pt || void 0 === pt ? void 0 : pt.key) === Jt ? pt.node : null;
      return (0, Nt.jsxs)(zj.Provider, {
        value: {
          step: Qt,
          targetRef: Tt
        },
        children: [qt, null !== Qt && null !== nt && (0, Nt.jsx)(vj, {
          target: nt,
          placement: Rj[Qt.kind],
          onDismiss: bt,
          children: Ct
        }, Jt)]
      })
    }

    function vj(tt) {
      let {
        target: jt,
        placement: bt,
        onDismiss: qt,
        children: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Vt.J)(), Dt = (0, dt.useRef)(jt);
      return Dt.current = jt, (0, rj.m)("popup", Dt, qt), (0, Nt.jsxs)(oj.i, {
        target: jt,
        placement: bt,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Nt.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Nt.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: nj,
            alt: "",
            draggable: !1
          }), (0, Nt.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Wt(`${vt}:operatorName`)
          }), (0, Nt.jsx)(Tt.n, {
            onClick: qt,
            ariaLabel: Wt(`${vt}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Nt.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Kt
        })]
      })
    }
    const Oj = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Sj(tt) {
      let {
        cost: jt,
        loadout: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)();
      return jt.loadoutCostCoins <= 0 && 0 === jt.loadoutCostParts.length ? (0, Nt.jsx)("span", {
        className: "LoadoutCost",
        children: dt(`${vt}:loadoutFree`)
      }) : (0, Nt.jsxs)("span", {
        className: "LoadoutCost",
        children: [jt.loadoutCostCoins > 0 && (0, Nt.jsx)(ct, {
          itemName: Ot,
          amount: jt.loadoutCostCoins,
          ED: bt.loadoutCoins
        }), jt.loadoutCostParts.map((tt => {
          const jt = dj(bt, tt.loadoutPartCurrency);
          return (0, Nt.jsx)(ct, {
            itemName: jt.loadoutHeldPartItem,
            amount: tt.loadoutPartAmount,
            ED: jt.loadoutHeldPartAmount
          }, tt.loadoutPartCurrency)
        }))]
      })
    }
    const Mj = {
      loadoutStatFireRate: `${vt}:loadoutUnitPerMinute`,
      loadoutStatReload: `${vt}:loadoutUnitSeconds`,
      loadoutStatResupply: `${vt}:loadoutUnitSeconds`
    };

    function Hj(tt) {
      return "loadoutStatPotency" === tt.loadoutStatKind ? (0, tj.S)(tt.loadoutStatValue) : String(tt.loadoutStatValue)
    }

    function cj(tt) {
      var jt;
      let {
        option: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)(), qt = bt.loadoutOptionTiers, Kt = null === (jt = qt[0]) || void 0 === jt ? void 0 : jt.loadoutTierStats.map((tt => tt.loadoutStatKind));
      if (!Kt || 0 === Kt.length) return null;
      const Wt = bt.loadoutOptionOwnedTier,
        Dt = (tt, jt) => {
          var bt;
          return null === (bt = qt[tt]) || void 0 === bt ? void 0 : bt.loadoutTierStats.find((tt => tt.loadoutStatKind === jt))
        };
      return (0, Nt.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Nt.jsx)("thead", {
          children: (0, Nt.jsxs)("tr", {
            children: [(0, Nt.jsx)("th", {}), qt.map(((tt, jt) => (0, Nt.jsx)("th", {
              className: Ct()({
                Current: jt + 1 === Wt,
                Next: jt === Wt
              }),
              children: dt(`${vt}:loadoutTier`, {
                tier: (0, tj.S)(jt + 1)
              })
            }, jt)))]
          })
        }), (0, Nt.jsx)("tbody", {
          children: Kt.map((tt => {
            const jt = Mj[tt];
            return (0, Nt.jsxs)("tr", {
              children: [(0, Nt.jsxs)("th", {
                scope: "row",
                children: [dt(`${vt}:${tt}`), jt && (0, Nt.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: dt(jt)
                })]
              }), qt.map(((jt, bt) => {
                const dt = Dt(bt, tt),
                  qt = bt > 0 ? Dt(bt - 1, tt) : void 0,
                  Kt = dt && qt ? dt.loadoutStatValue - qt.loadoutStatValue : 0,
                  Qt = Oj.has(tt) ? Kt < 0 : Kt > 0,
                  Jt = bt === Wt;
                return (0, Nt.jsxs)("td", {
                  className: Ct()({
                    Current: bt + 1 === Wt,
                    Next: Jt,
                    Gain: Qt,
                    Owned: bt < Wt
                  }),
                  children: [Jt && Qt && (0, Nt.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Kt < 0 ? "\u25bc" : "\u25b2"
                  }), dt ? Hj(dt) : "-"]
                }, bt)
              }))]
            }, tt)
          }))
        })]
      })
    }

    function sj(tt) {
      let {
        view: jt,
        controller: bt,
        slot: dt,
        option: qt
      } = tt;
      const {
        t: Kt
      } = (0, Vt.J)(), Wt = jt.loadout, Dt = qt.loadoutOptionOwnedTier, Qt = qt.loadoutOptionTiers.length, Ct = dt.loadoutSlotEquippedId === qt.loadoutOptionId, Jt = Dt < Qt ? qt.loadoutOptionTiers[Dt].loadoutTierCost : null, pt = null !== Jt && bj(Wt, Jt), It = qt.loadoutOptionId, nt = lj();
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [(0, Nt.jsx)(ej, {
          icon: qt.loadoutOptionIcon,
          name: qt.loadoutOptionName,
          status: 0 === Dt ? Kt(`${vt}:loadoutLocked`) : Qt > 1 ? Kt(`${vt}:loadoutTier`, {
            tier: (0, tj.S)(Dt)
          }) : null,
          locked: 0 === Dt,
          equipped: Ct
        }), (0, Nt.jsx)("p", {
          className: "BoardDescription",
          children: qt.loadoutOptionDescription
        }), (0, Nt.jsx)(cj, {
          option: qt
        }), (0, Nt.jsxs)("div", {
          ref: nt("act", It),
          className: "BoardActions",
          children: [null !== Jt && (0, Nt.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Nt.jsx)(Sj, {
              cost: Jt,
              loadout: Wt
            }), (0, Nt.jsx)(Tt.q, {
              disabled: !pt || jt.pending,
              onClick: () => {
                bt.act(0 === Dt ? "loadoutUnlock" : "loadoutUpgrade", It)
              },
              children: 0 === Dt ? Kt(`${vt}:loadoutUnlock`) : Kt(`${vt}:loadoutUpgrade`, {
                tier: (0, tj.S)(Dt + 1)
              })
            })]
          }), null === Jt && Qt > 1 && (0, Nt.jsx)("span", {
            className: "BoardHint",
            children: Kt(`${vt}:loadoutMaxed`)
          }), Dt > 0 && !Ct && (0, Nt.jsx)(Tt.f, {
            disabled: jt.pending,
            onClick: () => {
              bt.act("loadoutEquip", It)
            },
            children: Kt(`${vt}:loadoutEquip`)
          })]
        })]
      })
    }

    function mj(tt) {
      let {
        view: jt,
        controller: bt,
        perk: dt
      } = tt;
      const {
        t: qt
      } = (0, Vt.J)(), Kt = jt.loadout, Wt = Kj(Kt), Dt = dt.loadoutPerkId, Qt = lj();
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [(0, Nt.jsx)(ej, {
          icon: dt.loadoutPerkIcon,
          name: dt.loadoutPerkName,
          status: dt.loadoutPerkOwned ? null : qt(`${vt}:loadoutLocked`),
          locked: !dt.loadoutPerkOwned,
          equipped: dt.loadoutPerkEquipped
        }), (0, Nt.jsx)("p", {
          className: "BoardDescription",
          children: dt.loadoutPerkDescription
        }), (0, Nt.jsxs)("div", {
          ref: Qt("act", Dt),
          className: "BoardActions",
          children: [!dt.loadoutPerkOwned && (0, Nt.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Nt.jsx)(Sj, {
              cost: dt.loadoutPerkCost,
              loadout: Kt
            }), (0, Nt.jsx)(Tt.q, {
              disabled: !bj(Kt, dt.loadoutPerkCost) || jt.pending,
              onClick: () => {
                bt.act("loadoutUnlock", Dt)
              },
              children: qt(`${vt}:loadoutUnlock`)
            })]
          }), dt.loadoutPerkOwned && !dt.loadoutPerkEquipped && (0, Nt.jsx)(Tt.f, {
            disabled: Wt || jt.pending,
            onClick: () => {
              bt.act("loadoutEquip", Dt)
            },
            children: qt(`${vt}:loadoutEquip`)
          }), dt.loadoutPerkOwned && !dt.loadoutPerkEquipped && Wt && (0, Nt.jsx)("span", {
            className: "BoardHint",
            children: qt(`${vt}:loadoutSocketsFullHint`)
          }), dt.loadoutPerkEquipped && (0, Nt.jsx)(Tt.P, {
            disabled: jt.pending,
            onClick: () => {
              bt.act("loadoutUnequip", Dt)
            },
            children: qt(`${vt}:loadoutUnequip`)
          })]
        })]
      })
    }

    function ej(tt) {
      let {
        icon: jt,
        name: bt,
        status: dt,
        locked: qt,
        equipped: Kt
      } = tt;
      const {
        t: Wt
      } = (0, Vt.J)();
      return (0, Nt.jsxs)(Ut, {
        icon: (0, Nt.jsx)(Mt, {
          itemName: jt
        }),
        name: bt,
        children: [null !== dt && (0, Nt.jsx)("span", {
          className: Ct()("LoadoutStatusText", {
            Locked: qt
          }),
          children: dt
        }), Kt && (0, Nt.jsx)("span", {
          className: "BoardBadge",
          children: Wt(`${vt}:loadoutEquippedBadge`)
        })]
      })
    }

    function Uj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const dt = jt.loadout;
      if ("loadoutPerks" === jt.slot) {
        const tt = dt.loadoutPerks.find((tt => tt.loadoutPerkId === jt.selectedId));
        return (0, Nt.jsx)("section", {
          className: "BoardDetail",
          children: tt && (0, Nt.jsx)(mj, {
            view: jt,
            controller: bt,
            perk: tt
          })
        })
      }
      const qt = qj(dt, jt.slot),
        Kt = qt.loadoutSlotOptions.find((tt => tt.loadoutOptionId === jt.selectedId));
      return (0, Nt.jsx)("section", {
        className: "BoardDetail",
        children: Kt && (0, Nt.jsx)(sj, {
          view: jt,
          controller: bt,
          slot: qt,
          option: Kt
        })
      })
    }

    function Gj(tt) {
      let {
        owned: jt,
        total: bt
      } = tt;
      return bt <= 1 ? null : (0, Nt.jsx)("span", {
        className: "LoadoutPips",
        children: Array.from({
          length: bt
        }, ((tt, bt) => (0, Nt.jsx)("span", {
          className: Ct()("LoadoutPip", {
            Filled: bt < jt
          })
        }, bt)))
      })
    }

    function xj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)(), qt = jt.loadout, Kt = lj();
      return (0, Nt.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": dt(`${vt}:loadoutKit`),
        children: [qt.loadoutSlots.map((tt => {
          const qt = tt.loadoutSlotOptions.find((jt => jt.loadoutOptionId === tt.loadoutSlotEquippedId));
          return (0, Nt.jsxs)("button", {
            ref: Kt("section", tt.loadoutSlotKind),
            type: "button",
            className: Ct()("LoadoutKitSlot", {
              Selected: jt.slot === tt.loadoutSlotKind
            }),
            onClick: () => {
              bt.selectSlot(tt.loadoutSlotKind)
            },
            children: [(0, Nt.jsx)("span", {
              className: "LoadoutKitIcon",
              children: qt && (0, Nt.jsx)(Mt, {
                itemName: qt.loadoutOptionIcon
              })
            }), (0, Nt.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Nt.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Nt.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: dt(ij[tt.loadoutSlotKind])
                }), qt && (0, Nt.jsx)(Gj, {
                  owned: qt.loadoutOptionOwnedTier,
                  total: qt.loadoutOptionTiers.length
                })]
              }), (0, Nt.jsx)("span", {
                className: "LoadoutKitName",
                children: null === qt || void 0 === qt ? void 0 : qt.loadoutOptionName
              })]
            })]
          }, tt.loadoutSlotKind)
        })), (0, Nt.jsx)(hj, {
          view: jt,
          controller: bt
        })]
      })
    }

    function hj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const {
        t: dt
      } = (0, Vt.J)(), qt = jt.loadout, Kt = qt.loadoutPerks.filter((tt => tt.loadoutPerkEquipped)), Wt = lj();
      return (0, Nt.jsxs)("button", {
        ref: Wt("section", "loadoutPerks"),
        type: "button",
        className: Ct()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === jt.slot
        }),
        onClick: () => {
          bt.selectSlot("loadoutPerks")
        },
        children: [(0, Nt.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Nt.jsx)("span", {
            className: "LoadoutKitLabel",
            children: dt(ij.loadoutPerks)
          }), (0, Nt.jsx)("span", {
            className: "LoadoutPerkCount",
            children: dt(`${vt}:loadoutPerkCount`, {
              equipped: String(Kt.length),
              max: String(qt.loadoutMaxPerks)
            })
          })]
        }), (0, Nt.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: qt.loadoutMaxPerks
          }, ((tt, jt) => {
            const bt = Kt[jt];
            return (0, Nt.jsxs)("span", {
              className: Ct()("LoadoutSocket", {
                Filled: bt,
                Empty: !bt
              }),
              children: [(0, Nt.jsx)("span", {
                className: "LoadoutSocketWell",
                children: bt && (0, Nt.jsx)(Mt, {
                  itemName: bt.loadoutPerkIcon
                })
              }), (0, Nt.jsx)("span", {
                className: "LoadoutSocketName",
                children: bt ? bt.loadoutPerkName : dt(`${vt}:loadoutPerkSocketEmpty`)
              })]
            }, jt)
          }))
        })]
      })
    }

    function Zj(tt) {
      let {
        icon: jt,
        name: bt,
        selected: dt,
        equipped: qt,
        locked: Kt,
        ownedTier: Wt,
        tiers: Dt,
        buttonRef: Qt,
        onSelect: Ct
      } = tt;
      const {
        t: Jt
      } = (0, Vt.J)();
      return (0, Nt.jsxs)(et, {
        icon: (0, Nt.jsx)(Mt, {
          itemName: jt
        }),
        name: bt,
        selected: dt,
        locked: Kt,
        buttonRef: Qt,
        onSelect: Ct,
        children: [qt && (0, Nt.jsx)("span", {
          className: "BoardBadge",
          children: Jt(`${vt}:loadoutEquippedBadge`)
        }), Kt && (0, Nt.jsx)("span", {
          className: "BoardBadge Muted",
          children: Jt(`${vt}:loadoutLocked`)
        }), !Kt && (0, Nt.jsx)(Gj, {
          owned: Wt,
          total: Dt
        })]
      })
    }

    function Pj(tt) {
      let {
        view: jt,
        controller: bt
      } = tt;
      const dt = jt.loadout,
        qt = lj();
      if ("loadoutPerks" === jt.slot) return (0, Nt.jsx)("div", {
        className: "BoardTiles",
        children: dt.loadoutPerks.map((tt => (0, Nt.jsx)(Zj, {
          icon: tt.loadoutPerkIcon,
          name: tt.loadoutPerkName,
          selected: jt.selectedId === tt.loadoutPerkId,
          equipped: tt.loadoutPerkEquipped,
          locked: !tt.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: qt("ap", tt.loadoutPerkId),
          onSelect: () => {
            bt.select(tt.loadoutPerkId)
          }
        }, tt.loadoutPerkId)))
      });
      const Kt = qj(dt, jt.slot);
      return (0, Nt.jsx)("div", {
        className: "BoardTiles",
        children: Kt.loadoutSlotOptions.map((tt => (0, Nt.jsx)(Zj, {
          icon: tt.loadoutOptionIcon,
          name: tt.loadoutOptionName,
          selected: jt.selectedId === tt.loadoutOptionId,
          equipped: Kt.loadoutSlotEquippedId === tt.loadoutOptionId,
          locked: 0 === tt.loadoutOptionOwnedTier,
          ownedTier: tt.loadoutOptionOwnedTier,
          tiers: tt.loadoutOptionTiers.length,
          buttonRef: qt("ap", tt.loadoutOptionId),
          onSelect: () => {
            bt.select(tt.loadoutOptionId)
          }
        }, tt.loadoutOptionId)))
      })
    }

    function uj(tt) {
      let {
        loadout: jt
      } = tt;
      return (0, Nt.jsx)(Gt, {
        coins: jt.loadoutCoins,
        children: jt.loadoutHeldParts.filter((tt => tt.loadoutHeldPartAmount > 0)).map((tt => (0, Nt.jsx)(ct, {
          itemName: tt.loadoutHeldPartItem,
          amount: tt.loadoutHeldPartAmount
        }, tt.loadoutHeldPartCurrency)))
      })
    }

    function gj(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Jt.j)(pj, jt.getSnapshot()),
        {
          t: dt
        } = (0, Vt.J)();
      if (null === bt.loadout) return null;
      const qt = bt.notice;
      return (0, Nt.jsx)(Nj, {
        view: bt,
        onDismiss: jt.dismiss,
        children: (0, Nt.jsxs)(St, {
          open: bt.open,
          onDismiss: jt.dismiss,
          title: dt(`${vt}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Nt.jsx)(uj, {
            loadout: bt.loadout
          }),
          statusRefused: null === qt || void 0 === qt ? void 0 : qt.loadoutNoticeRefused,
          status: (0, Nt.jsxs)(Nt.Fragment, {
            children: [(0, Nt.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: dt(`${vt}:loadoutRadioBadge`)
            }), null !== qt && dt(`${vt}:${qt.loadoutNoticeKey}`, {
              name: qt.loadoutNoticeName,
              tier: (0, tj.S)(qt.loadoutNoticeTier),
              max: String(bt.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Nt.jsx)(xj, {
            view: bt,
            controller: jt
          }), (0, Nt.jsx)(Pj, {
            view: bt,
            controller: jt
          }), (0, Nt.jsx)(Uj, {
            view: bt,
            controller: jt
          })]
        })
      })
    }

    function Xj(tt, jt, bt) {
      const dt = tt.locatorEntries.find((tt => tt.locatorEntryId === bt));
      if (!dt) return null;
      const qt = dt.locatorEntryName;
      if ("locatorDisarm" === jt) return dt.locatorEntryArmed ? {
        board: Ej(tt, null),
        notice: Fj("locatorNoticeDisarmed", qt)
      } : null;
      if ("locatorArm" === jt) return dt.locatorEntryOwned && !dt.locatorEntryArmed ? {
        board: Ej(tt, bt),
        notice: Fj("locatorNoticeArmed", qt)
      } : null;
      if (dt.locatorEntryOwned || tt.locatorCoins < dt.locatorEntryPrice) return null;
      const Kt = Ej({
        ...tt,
        locatorCoins: tt.locatorCoins - dt.locatorEntryPrice
      }, bt);
      return {
        board: {
          ...Kt,
          locatorEntries: Kt.locatorEntries.map((tt => tt.locatorEntryId === bt ? {
            ...tt,
            locatorEntryOwned: !0
          } : tt))
        },
        notice: Fj("locatorNoticeBought", qt)
      }
    }

    function Ej(tt, jt) {
      return {
        ...tt,
        locatorEntries: tt.locatorEntries.map((tt => {
          const bt = tt.locatorEntryId === jt;
          return tt.locatorEntryArmed === bt ? tt : {
            ...tt,
            locatorEntryArmed: bt
          }
        }))
      }
    }

    function Fj(tt, jt) {
      return {
        locatorNoticeKey: tt,
        locatorNoticeRefused: !1,
        locatorNoticeName: jt
      }
    }
    const yj = "containmentLocatorView";
    class Lj extends jj {
      constructor(tt, jt, bt, dt) {
        super(tt, jt, bt, dt, "locator", Xj), this.snapshot = this.buildSnapshot()
      }
      messageOpens(tt) {
        return tt.locatorMessageOpens
      }
      messageNotice(tt) {
        return tt.locatorNotice
      }
      openingSelection(tt) {
        var jt;
        const bt = tt.locatorEntries;
        return (null !== (jt = bt.find((tt => tt.locatorEntryArmed))) && void 0 !== jt ? jt : bt[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }
    const kj = {
        locatorContained: `${vt}:locatorFlavourContained`,
        locatorEncountered: `${vt}:locatorFlavourEncountered`,
        locatorUnseen: `${vt}:locatorFlavourUnseen`
      },
      fj = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${vt}:locatorAttunedNormal`,
        codexHardOnly: `${vt}:locatorAttunedHard`
      };

    function wj() {
      return (0, Nt.jsx)(Nt.Fragment, {
        children: Array.from({
          length: 5
        }, ((tt, jt) => (0, Nt.jsx)("span", {
          className: "LocatorFly",
          children: (0, Nt.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, jt)))
      })
    }

    function Aj(tt) {
      let {
        entry: jt
      } = tt;
      const {
        t: bt
      } = (0, Vt.J)();
      return jt.locatorEntryArmed ? (0, Nt.jsx)("span", {
        className: "BoardBadge Armed",
        children: bt(`${vt}:locatorArmedBadge`)
      }) : jt.locatorEntryOwned ? (0, Nt.jsx)("span", {
        className: "BoardBadge",
        children: bt(`${vt}:locatorOwnedBadge`)
      }) : null
    }

    function tb(tt) {
      let {
        entry: jt,
        coins: bt,
        inTile: dt = !1
      } = tt;
      return (0, Nt.jsx)(ct, {
        itemName: Ot,
        amount: jt.locatorEntryPrice,
        ED: bt,
        inTile: dt
      })
    }

    function jb(tt) {
      let {
        view: jt,
        controller: bt,
        entry: dt
      } = tt;
      const {
        t: qt
      } = (0, Vt.J)(), Kt = dt.locatorEntryId, Wt = jt.locators.locatorEntries.find((tt => tt.locatorEntryArmed && tt !== dt));
      return (0, Nt.jsxs)("div", {
        className: "BoardActions",
        children: [dt.locatorEntryArmed && (0, Nt.jsx)(Tt.P, {
          disabled: jt.pending,
          onClick: () => {
            bt.act("locatorDisarm", Kt)
          },
          children: qt(`${vt}:locatorDisarm`)
        }), dt.locatorEntryOwned && !dt.locatorEntryArmed && (0, Nt.jsx)(Tt.f, {
          disabled: jt.pending,
          onClick: () => {
            bt.act("locatorArm", Kt)
          },
          children: qt(`${vt}:locatorArm`)
        }), !dt.locatorEntryOwned && (0, Nt.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Nt.jsx)(tb, {
            entry: dt,
            coins: jt.locators.locatorCoins
          }), (0, Nt.jsx)(Tt.q, {
            disabled: jt.locators.locatorCoins < dt.locatorEntryPrice || jt.pending,
            onClick: () => {
              bt.act("locatorBuy", Kt)
            },
            children: qt(`${vt}:locatorBuy`)
          })]
        }), Wt && !dt.locatorEntryArmed && (0, Nt.jsx)("span", {
          className: "BoardHint",
          children: qt(`${vt}:locatorReplacesHint`, {
            name: Wt.locatorEntryName
          })
        })]
      })
    }

    function bb(tt) {
      let {
        entry: jt
      } = tt;
      return "locatorUnseen" === jt.locatorEntryStanding ? (0, Nt.jsx)(Mt, {
        itemName: "Compass"
      }) : (0, Nt.jsx)(Ht, {
        anomalyId: jt.locatorEntryId,
        caught: "locatorContained" === jt.locatorEntryStanding
      })
    }

    function db(tt) {
      let {
        view: jt,
        controller: bt,
        entry: dt
      } = tt;
      const {
        t: qt
      } = (0, Vt.J)(), Kt = fj[dt.locatorEntryDifficulty];
      return (0, Nt.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Nt.jsxs)("div", {
          className: Ct()("LocatorLabel", {
            Armed: dt.locatorEntryArmed
          }),
          children: [(0, Nt.jsx)(Ut, {
            icon: (0, Nt.jsx)(bb, {
              entry: dt
            }),
            name: qt(`${vt}:locatorName`, {
              name: dt.locatorEntryName
            }),
            children: (0, Nt.jsx)(Aj, {
              entry: dt
            })
          }), (0, Nt.jsx)("p", {
            className: "BoardDescription",
            children: qt(dt.locatorEntryArmed ? `${vt}:locatorFlavourArmed` : kj[dt.locatorEntryStanding])
          }), null !== Kt && (0, Nt.jsx)("p", {
            className: "LocatorAttuned",
            children: qt(Kt)
          }), (0, Nt.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: qt(`${vt}:locatorUsage`)
          })]
        }), (0, Nt.jsx)(jb, {
          view: jt,
          controller: bt,
          entry: dt
        })]
      })
    }

    function qb(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Jt.j)(yj, jt.getSnapshot()),
        {
          t: dt
        } = (0, Vt.J)(),
        qt = bt.locators;
      if (null === qt) return null;
      const Kt = qt.locatorEntries.find((tt => tt.locatorEntryId === bt.selectedId)),
        Wt = bt.notice;
      return (0, Nt.jsxs)(St, {
        open: bt.open,
        onDismiss: jt.dismiss,
        title: dt(`${vt}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Nt.jsx)(wj, {}),
        headerExtra: (0, Nt.jsx)(Gt, {
          coins: qt.locatorCoins
        }),
        statusRefused: null === Wt || void 0 === Wt ? void 0 : Wt.locatorNoticeRefused,
        status: (0, Nt.jsxs)(Nt.Fragment, {
          children: [(0, Nt.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: dt(`${vt}:locatorKeeperName`)
          }), null !== Wt && dt(`${vt}:${Wt.locatorNoticeKey}`, {
            name: Wt.locatorNoticeName
          })]
        }),
        children: [(0, Nt.jsx)("div", {
          className: "BoardTiles",
          children: qt.locatorEntries.map((tt => (0, Nt.jsxs)(et, {
            icon: (0, Nt.jsx)(bb, {
              entry: tt
            }),
            name: tt.locatorEntryName,
            selected: tt === Kt,
            locked: !1,
            className: Ct()("LocatorTag", {
              Armed: tt.locatorEntryArmed
            }),
            onSelect: () => {
              jt.select(tt.locatorEntryId)
            },
            children: [(0, Nt.jsx)(Aj, {
              entry: tt
            }), !tt.locatorEntryOwned && (0, Nt.jsx)(tb, {
              entry: tt,
              coins: qt.locatorCoins,
              inTile: !0
            })]
          }, tt.locatorEntryId)))
        }), (0, Nt.jsx)(db, {
          view: bt,
          controller: jt,
          entry: Kt
        })]
      })
    }

    function Kb(tt) {
      let {
        loadout: jt,
        codex: bt,
        locator: dt
      } = tt;
      return (0, Nt.jsxs)(Nt.Fragment, {
        children: [(0, Nt.jsx)(gj, {
          controller: jt
        }), (0, Nt.jsx)(At, {
          controller: bt
        }), (0, Nt.jsx)(qb, {
          controller: dt
        })]
      })
    }
    var Wb = bt(40043);
    class Db {
      constructor(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = tt, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new Wb.d({
          spacingMs: 0,
          now: jt
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(tt, jt) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, jt(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(tt), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const tt of this.listeners) tt()
      }
    }
    var ab = bt(40030);
    const Qb = new Map([
      ["npc_general", nj],
      ["npc_tentacle_guy", ab]
    ]);

    function Cb(tt) {
      const jt = Qb.get(tt);
      if (void 0 === jt) return null;
      const bt = document.createElement("img");
      return bt.src = jt, bt.alt = "", bt.draggable = !1, bt.style.imageRendering = "pixelated", bt
    }
    const Jb = function() {
      let tt, jt = !1,
        bt = null,
        Qt = null;
      const Ct = [],
        Jt = tt => {
          for (const jt of Ct) jt !== tt && jt.close();
          (0, Dt.A)()
        },
        Vt = tt => {
          tt && (0, Dt.o)()
        },
        pt = new Db((jt => {
          tt.sendCommand(jt)
        })),
        It = new Ij((tt => {
          Wt.k.kC(pj, tt, !0)
        }), Jt, Vt, pt),
        Tt = new Zt((tt => {
          Wt.k.kC(ht, tt, !0)
        }), Jt, Vt),
        nt = new Lj((tt => {
          Wt.k.kC(yj, tt, !0)
        }), Jt, Vt, pt);
      Ct.push(It, Tt, nt);
      return {
        onCreate: jt => {
          tt = jt, bt = (0, Dt.K)(null, {
            content: (0, dt.createElement)(Kb, {
              loadout: It,
              codex: Tt,
              locator: nt
            }),
            onClose: () => {
              for (const tt of Ct) tt.close()
            }
          }), Qt = (0, Kt.g)(Cb)
        },
        onReceivedMessageFromServer: (tt, jt) => {
          "containmentLoadout" === tt ? It.RJ(jt) : "containmentLoadoutClose" === tt ? It.isOpen() && (It.close(), (0, Dt.l)()) : "containmentCodex" === tt ? Tt.RJ(jt) : "containmentLocator" === tt && nt.RJ(jt)
        },
        BJ: () => {
          jt || qt.e.get("loadingOverlayVisible") || (jt = !0, tt.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var tt, jt;
          null === (tt = bt) || void 0 === tt || tt(), bt = null, null === (jt = Qt) || void 0 === jt || jt(), Qt = null;
          for (const bt of Ct) bt.dispose();
          pt.dispose()
        }
      }
    }
  },
  38344: (tt, jt, bt) => {
    bt.d(jt, {
      B: () => Gt,
      E: () => xt,
      G: () => et,
      I: () => ht,
      d: () => Qt,
      f: () => Mt,
      g: () => Dt,
      j: () => mt,
      m: () => Ot,
      n: () => Bt,
      p: () => st,
      r: () => ct,
      v: () => vt,
      z: () => Ut
    });
    var dt = bt(27);
    const qt = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Kt = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Wt = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Dt = Kt.filter((tt => "docsButton" !== tt)),
      Qt = Wt.filter((tt => "aiHelperButton" !== tt)),
      Ct = "codeEditorTutorials",
      Jt = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Vt = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let pt = null,
      It = null;
    const Tt = new Set,
      nt = new Set;
    let ot = null;
    const rt = new Set,
      it = new Set;

    function Rt() {
      it.forEach((tt => {
        tt()
      }))
    }

    function zt() {
      if (!pt) {
        const tt = dt.f.getItem(Ct);
        pt = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof tt && null !== tt ? tt : {}
        }
      }
      return pt
    }

    function lt(tt) {
      const jt = zt();
      jt[tt] || (pt = {
        ...jt,
        [tt]: !0
      }, dt.f.setItem(Ct, pt))
    }

    function Bt(tt) {
      return "docsOverview" === tt ? Kt : "aiHelperOverview" === tt ? Wt : It ? qt[It] : []
    }

    function Yt(tt) {
      return ("worldCodeButton" !== tt || !zt().worldCodeIntroShown) && !rt.has(tt)
    }

    function Nt(tt) {
      var jt;
      return (null === (jt = ot) || void 0 === jt ? void 0 : jt.name) === tt ? ot.stepsDone : Tt
    }

    function vt(tt, jt) {
      if (! function(tt) {
          return ot ? ot.name === tt : "welcome" === tt
        }(tt) || !Yt(jt) || Nt(tt).has(jt)) return !1;
      if (ot) return !0;
      const bt = Jt[jt];
      return bt ? !zt()[bt] || nt.has(jt) : !zt()[Vt[tt]]
    }

    function Ot(tt) {
      var jt;
      return null !== (jt = Bt(tt).find((jt => vt(tt, jt)))) && void 0 !== jt ? jt : null
    }

    function St(tt) {
      var jt;
      lt(Vt[tt]), (null === (jt = ot) || void 0 === jt ? void 0 : jt.name) === tt && (ot = null)
    }

    function Mt(tt) {
      const jt = (ot ? [ot.name] : ["welcome", "docsOverview"]).find((jt => Ot(jt) === tt));
      if (!jt) return;
      Nt(jt).add(tt);
      const bt = Jt[tt];
      bt && (lt(bt), ot || nt.add(tt)), null === Ot(jt) && St(jt), Rt()
    }

    function Ht(tt, jt) {
      const bt = Bt(tt),
        dt = Nt(tt);
      for (let qt = bt.indexOf(jt) - 1; qt >= 0; qt--)
        if (dt.has(bt[qt]) && Yt(bt[qt])) return bt[qt];
      return null
    }

    function ct(tt, jt) {
      return null !== Ht(tt, jt)
    }

    function st(tt, jt) {
      const bt = Ht(tt, jt);
      bt && (Nt(tt).delete(bt), Rt())
    }

    function mt(tt) {
      St(tt), "welcome" === tt && Bt("welcome").forEach((tt => {
        const jt = Jt[tt];
        jt && lt(jt)
      })), Rt()
    }

    function et(tt) {
      ot = {
        name: tt,
        stepsDone: new Set
      }, Rt()
    }

    function Ut() {
      (ot || 0 !== Tt.size || 0 !== nt.size) && (ot = null, Tt.clear(), nt.clear(), Rt())
    }

    function Gt(tt, jt) {
      const bt = jt ? tt : It === tt ? null : It;
      bt !== It && (It = bt, Rt())
    }

    function xt(tt, jt) {
      rt.has(tt) === jt && (jt ? rt.delete(tt) : rt.add(tt), Rt())
    }

    function ht(tt) {
      return it.add(tt), () => {
        it.delete(tt)
      }
    }
  },
  40809: (tt, jt, bt) => {
    var dt = {
      "./breach-zero-uncaught.webp": 40818,
      "./breach-zero.webp": 40820,
      "./brood-father-uncaught.webp": 40824,
      "./brood-father.webp": 40832,
      "./carousel-uncaught.webp": 40841,
      "./carousel.webp": 40845,
      "./deadlock-uncaught.webp": 40851,
      "./deadlock.webp": 40857,
      "./doom-warlord-uncaught.webp": 40866,
      "./doom-warlord.webp": 40868,
      "./frost-revenant-uncaught.webp": 40872,
      "./frost-revenant.webp": 40879,
      "./hollow-choir-uncaught.webp": 40888,
      "./hollow-choir.webp": 40890,
      "./magma-warden-uncaught.webp": 40893,
      "./magma-warden.webp": 40898,
      "./patient-zero-uncaught.webp": 40901,
      "./patient-zero.webp": 40909,
      "./siege-engine-uncaught.webp": 40911,
      "./siege-engine.webp": 40920,
      "./warp-stalker-uncaught.webp": 40922,
      "./warp-stalker.webp": 40929
    };

    function qt(tt) {
      var jt = Kt(tt);
      return bt(jt)
    }

    function Kt(tt) {
      if (!bt.o(dt, tt)) {
        var jt = new Error("Cannot find module '" + tt + "'");
        throw jt.code = "MODULE_NOT_FOUND", jt
      }
      return dt[tt]
    }
    qt.keys = function() {
      return Object.keys(dt)
    }, qt.resolve = Kt, tt.exports = qt, qt.id = 40809
  },
  40818: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  40820: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  40824: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  40832: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  40841: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  40845: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  40851: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  40857: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  40866: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  40868: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  40872: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  40879: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  40888: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  40890: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  40893: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  40898: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  40901: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  40909: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  40911: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  40920: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  40922: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  40929: (tt, jt, bt) => {
    tt.exports = bt.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  40030: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);