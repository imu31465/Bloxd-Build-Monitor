export const id = 15;
export const ids = [15];
export const modules = {
  38352: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => bJ,
      h: () => LJ,
      l: () => AJ,
      n: () => CJ
    });
    var eJ = cJ(1116),
      sJ = cJ.n(eJ),
      nJ = cJ(45),
      WJ = cJ(56),
      PJ = cJ(1447),
      xJ = cJ(1536),
      FJ = cJ(1440),
      iJ = cJ(1308),
      hJ = cJ(1201),
      SJ = cJ(38361),
      RJ = cJ(1317);

    function CJ(JJ) {
      const [ZJ, cJ] = (0, nJ.useState)((() => (0, SJ.j)(JJ)));
      return (0, nJ.useEffect)((() => (cJ((0, SJ.j)(JJ)), (0, SJ.I)((() => {
        cJ((0, SJ.j)(JJ))
      })))), [JJ]), ZJ
    }

    function tJ(JJ, ZJ) {
      "function" === typeof JJ ? JJ(ZJ) : JJ && (JJ.current = ZJ)
    }

    function gJ(JJ) {
      let {
        tutorial: ZJ,
        step: cJ,
        enabled: eJ = !0
      } = JJ;
      const sJ = CJ(ZJ);
      return eJ && sJ === cJ
    }

    function pJ(JJ, ZJ) {
      const cJ = (0, SJ.m)(JJ),
        eJ = cJ.indexOf(ZJ);
      return !cJ.slice(eJ + 1).some((ZJ => (0, SJ.v)(JJ, ZJ)))
    }

    function qJ(JJ, ZJ, cJ, eJ) {
      let {
        tutorial: sJ,
        step: nJ,
        waitForClick: WJ = !1,
        onPrevious: PJ
      } = JJ;
      const xJ = ZJ && (0, SJ.r)(sJ, nJ),
        FJ = ZJ && !pJ(sJ, nJ),
        hJ = WJ ? eJ : cJ;
      let RJ = null;
      xJ ? RJ = () => {
        null === PJ || void 0 === PJ || PJ(), (0, SJ.q)(sJ, nJ)
      } : FJ && (RJ = () => {
        (0, SJ.h)(sJ)
      }), (0, iJ.r)("popup", null !== hJ && void 0 !== hJ ? hJ : cJ, RJ, ZJ && null !== hJ, null, xJ ? void 0 : "controller:menusSkipTutorial")
    }

    function jJ(JJ) {
      let {
        tutorial: ZJ,
        step: cJ,
        text: eJ,
        waitForClick: sJ = !1,
        onPrevious: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, hJ.y)(), PJ = pJ(ZJ, cJ);
      return (0, RJ.jsxs)(RJ.Fragment, {
        children: [(0, RJ.jsx)("div", {
          className: "TutorialStepText",
          children: eJ
        }), (0, RJ.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, SJ.r)(ZJ, cJ) && (0, RJ.jsx)(xJ.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === nJ || void 0 === nJ || nJ(), (0, SJ.q)(ZJ, cJ)
            },
            children: WJ("tutorial:back")
          }), !sJ && (0, RJ.jsx)(xJ.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, SJ.d)(cJ)
            },
            padDefaultFocus: !0,
            children: WJ(PJ ? "tutorial:done" : "tutorial:next")
          }), !PJ && (0, RJ.jsx)(xJ.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, SJ.h)(ZJ)
            },
            children: WJ("tutorial:skip")
          })]
        })]
      })
    }
    const IJ = 6;

    function wJ(JJ) {
      let {
        rect: ZJ,
        margin: cJ
      } = JJ;
      const eJ = Math.max(0, ZJ.top - cJ),
        sJ = ZJ.bottom + cJ,
        nJ = Math.max(0, ZJ.left - cJ),
        WJ = ZJ.right + cJ;
      return (0, RJ.jsxs)(RJ.Fragment, {
        children: [(0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: eJ
          }
        }), (0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sJ,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: eJ,
            left: 0,
            width: nJ,
            height: sJ - eJ
          }
        }), (0, RJ.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: eJ,
            left: WJ,
            right: 0,
            height: sJ - eJ
          }
        })]
      })
    }

    function LJ(JJ) {
      let {
        target: ZJ,
        placement: cJ,
        boxRef: eJ,
        className: xJ,
        spotlight: iJ = !0,
        spotlightMargin: hJ = IJ,
        children: SJ
      } = JJ;
      const {
        getArrowProps: CJ,
        getTooltipProps: tJ,
        setTooltipRef: gJ,
        setTriggerRef: pJ,
        update: qJ
      } = (0, PJ.e)({
        placement: cJ,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hJ]
      });
      (0, nJ.useLayoutEffect)((() => {
        pJ(ZJ)
      }), [ZJ, pJ]);
      const jJ = function(JJ, ZJ) {
        const [cJ, eJ] = (0, nJ.useState)(null);
        return (0, nJ.useEffect)((() => {
          if (!ZJ || !JJ) return void eJ(null);
          let cJ = 0,
            sJ = null;
          const nJ = () => {
            const ZJ = JJ.getBoundingClientRect();
            sJ && ZJ.left === sJ.left && ZJ.top === sJ.top && ZJ.width === sJ.width && ZJ.height === sJ.height || (sJ = ZJ, eJ(ZJ)), cJ = requestAnimationFrame(nJ)
          };
          return nJ(), () => {
            cancelAnimationFrame(cJ)
          }
        }), [JJ, ZJ]), cJ
      }(ZJ, iJ);
      (0, nJ.useEffect)((() => {
        null === qJ || void 0 === qJ || qJ()
      }), [jJ, qJ]), (0, nJ.useEffect)((() => {
        if (iJ || !ZJ || !qJ) return;
        const JJ = new ResizeObserver((() => {
          qJ()
        }));
        return JJ.observe(ZJ), ZJ.parentElement && JJ.observe(ZJ.parentElement), () => {
          JJ.disconnect()
        }
      }), [ZJ, iJ, qJ]), (0, nJ.useEffect)((() => {
        iJ && (null === ZJ || void 0 === ZJ || ZJ.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ZJ, iJ]);
      const LJ = (0, nJ.useCallback)((JJ => {
        gJ(JJ), eJ && (eJ.current = JJ)
      }), [gJ, eJ]);
      return (0, WJ.createPortal)((0, RJ.jsxs)(RJ.Fragment, {
        children: [jJ && (0, RJ.jsx)(wJ, {
          rect: jJ,
          margin: hJ
        }), (0, RJ.jsxs)("div", {
          ref: LJ,
          ...tJ({
            className: sJ()("tooltip-container SmallTextLight TutorialStep", xJ)
          }),
          children: [SJ, (0, RJ.jsx)("div", {
            ...CJ({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, FJ.h)())
    }
    const AJ = (0, nJ.forwardRef)((function(JJ, ZJ) {
      let {
        placement: cJ = "right",
        children: eJ,
        ...sJ
      } = JJ;
      const WJ = gJ(sJ),
        PJ = (0, nJ.useRef)(null),
        xJ = (0, nJ.useRef)(null);
      qJ(sJ, WJ, PJ, xJ);
      const [FJ, iJ] = (0, nJ.useState)(null), hJ = eJ.ref, SJ = (0, nJ.useCallback)((JJ => {
        xJ.current = JJ, iJ(JJ), tJ(ZJ, JJ), tJ(hJ, JJ)
      }), [ZJ, hJ]);
      return (0, RJ.jsxs)(RJ.Fragment, {
        children: [(0, nJ.cloneElement)(eJ, {
          ref: SJ
        }), WJ && (0, RJ.jsx)(LJ, {
          target: FJ,
          placement: cJ,
          boxRef: PJ,
          children: (0, RJ.jsx)(jJ, {
            ...sJ
          })
        })]
      })
    }));

    function bJ(JJ) {
      const ZJ = gJ(JJ),
        cJ = (0, nJ.useRef)(null);
      return qJ(JJ, ZJ, cJ, null), ZJ ? (0, WJ.createPortal)((0, RJ.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, RJ.jsx)("div", {
          ref: cJ,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, RJ.jsx)(jJ, {
            ...JJ
          })
        })
      }), (0, FJ.h)()) : null
    }
  },
  40090: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => WJ
    });
    const eJ = 4,
      sJ = 12e3,
      nJ = 1e3;
    class WJ {
      constructor() {
        let {
          limit: JJ = eJ,
          windowMs: ZJ = sJ,
          spacingMs: cJ = nJ,
          now: WJ = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = JJ, this.windowMs = ZJ, this.spacingMs = cJ, this.now = WJ
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const JJ of this.priority) JJ.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const JJ = this.now();
        this.sent.push(JJ), this.lastSentAt = JJ, this.schedule(), this.notify()
      }
      addPriority(JJ) {
        return this.priority.add(JJ), () => {
          this.priority.delete(JJ)
        }
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const JJ of this.priority)
          if (JJ.waiting()) return !0;
        return !1
      }
      prune() {
        const JJ = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= JJ;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const JJ = this.now(),
          ZJ = this.lastSentAt + this.spacingMs,
          cJ = Math.min(ZJ > JJ ? ZJ : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        cJ !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, cJ - JJ)))
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40052: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      b: () => eJ
    });
    class eJ {
      constructor(JJ, ZJ, cJ) {
        this.ph = JJ, this.beforeOpen = ZJ, this.afterClose = cJ, this.open = !1, this.KC = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.KC && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(JJ) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(JJ)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.KC = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.KC || (this.snapshot = this.buildSnapshot(), this.ph(this.snapshot))
      }
    }
  },
  40942: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => ic
    });
    var eJ = cJ(45);
    var sJ = cJ(16),
      nJ = cJ(2064),
      WJ = cJ(18),
      PJ = cJ(3511),
      xJ = cJ(1116),
      FJ = cJ.n(xJ),
      iJ = cJ(1532),
      hJ = cJ(1201),
      SJ = cJ(5337),
      RJ = cJ(1418),
      CJ = cJ(1536),
      tJ = cJ(2072),
      gJ = cJ(1440),
      pJ = cJ(2046),
      qJ = cJ(2132),
      jJ = cJ(202);
    const IJ = cJ(40947),
      wJ = Object.fromEntries(IJ.keys().map((JJ => [JJ.replace(/^\.\/(.*)\.webp$/, "$1"), IJ(JJ)]))),
      LJ = new Set;

    function AJ(JJ, ZJ) {
      const cJ = ZJ ? JJ : `${JJ}-uncaught`,
        eJ = (0, jJ.b)(wJ, cJ);
      return void 0 !== eJ || LJ.has(cJ) || (LJ.add(cJ), console.warn(`Containment Breach has no mugshot ${cJ}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), eJ
    }
    var bJ = cJ(1317);
    const EJ = "containmentBreach",
      HJ = "Gold Coin";

    function aJ(JJ) {
      let {
        open: ZJ,
        onDismiss: cJ,
        title: eJ,
        className: sJ,
        decor: nJ,
        headerExtra: WJ,
        status: PJ,
        statusRefused: xJ = !1,
        children: iJ
      } = JJ;
      const hJ = `${sJ}Title`;
      return (0, bJ.jsx)(SJ.e, {
        show: ZJ,
        close: cJ,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, bJ.jsxs)("section", {
          className: FJ()("ContainmentBoardPanel", sJ),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": hJ,
          children: [nJ && (0, bJ.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: nJ
          }), (0, bJ.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, bJ.jsx)("h2", {
              id: hJ,
              className: "VisuallyHidden",
              children: eJ
            }), WJ, (0, bJ.jsx)(CJ.m, {
              onClick: cJ
            })]
          }), (0, bJ.jsx)("div", {
            className: "BoardBody",
            children: iJ
          }), void 0 !== PJ && (0, bJ.jsx)("footer", {
            className: FJ()("BoardStatus", {
              Refused: xJ
            }),
            children: PJ
          })]
        })
      })
    }

    function vJ(JJ) {
      let {
        itemName: ZJ
      } = JJ;
      return (0, bJ.jsx)(tJ.b, {
        itemName: ZJ,
        amount: 0
      })
    }

    function zJ(JJ) {
      let {
        anomalyId: ZJ,
        caught: cJ
      } = JJ;
      const sJ = (0, eJ.useRef)(null);
      return (0, RJ.b)(sJ, !cJ), (0, bJ.jsx)("span", {
        ref: sJ,
        className: FJ()("BoardMugshot", {
          Uncaught: !cJ
        }),
        children: (0, bJ.jsx)("img", {
          src: AJ(ZJ, cJ),
          alt: "",
          draggable: !1
        })
      })
    }

    function QJ(JJ) {
      let {
        itemName: ZJ,
        amount: cJ,
        xx: eJ,
        inTile: sJ = !1
      } = JJ;
      return (0, bJ.jsx)(gJ.e, {
        delayShow: 200,
        hoverOnly: sJ,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, bJ.jsx)(GJ, {
          itemName: ZJ,
          amount: cJ,
          xx: eJ
        }),
        children: (0, bJ.jsxs)("span", {
          className: FJ()("BoardChip", {
            Short: void 0 !== eJ && eJ < cJ
          }),
          children: [(0, bJ.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, bJ.jsx)(vJ, {
              itemName: ZJ
            })
          }), cJ.toLocaleString()]
        })
      })
    }
    const VJ = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function GJ(JJ) {
      var ZJ;
      let {
        itemName: cJ,
        amount: eJ,
        xx: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, hJ.y)(), WJ = (0, qJ.d)("itemInfo", (JJ => JJ[cJ])), {
        lore: PJ,
        droppedBy: xJ
      } = function(JJ) {
        if ("string" !== typeof JJ) return {
          lore: JJ,
          droppedBy: null
        };
        const ZJ = VJ.exec(JJ);
        return null === ZJ ? {
          lore: JJ,
          droppedBy: null
        } : {
          lore: "" === ZJ[1] ? void 0 : ZJ[1],
          droppedBy: ZJ[2]
        }
      }(null === WJ || void 0 === WJ ? void 0 : WJ.description);
      return (0, bJ.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, bJ.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, bJ.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, bJ.jsx)(vJ, {
              itemName: cJ
            })
          }), (0, bJ.jsx)(pJ.b, {
            text: null !== (ZJ = null === WJ || void 0 === WJ ? void 0 : WJ.displayName) && void 0 !== ZJ ? ZJ : cJ,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== PJ || null !== xJ) && (0, bJ.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== PJ && (0, bJ.jsx)(pJ.b, {
            text: PJ,
            className: "BoardChipTooltipDescription"
          }), null !== xJ && (0, bJ.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, bJ.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: nJ(`${EJ}:chipDroppedBy`)
            }), xJ]
          })]
        }), void 0 !== sJ && (0, bJ.jsxs)("div", {
          className: FJ()("BoardChipTooltipHeld", {
            Short: sJ < eJ
          }),
          children: [(0, bJ.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: nJ(`${EJ}:chipYouHave`)
          }), (0, bJ.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, bJ.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: sJ.toLocaleString()
            }), ` / ${eJ.toLocaleString()}`]
          }), (0, bJ.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, bJ.jsx)("span", {
              style: {
                width: (eJ > 0 ? 100 * Math.min(1, sJ / eJ) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function kJ(JJ) {
      let {
        icon: ZJ,
        name: cJ,
        selected: eJ,
        locked: sJ,
        className: nJ,
        buttonRef: WJ,
        onSelect: PJ,
        children: xJ
      } = JJ;
      return (0, bJ.jsxs)("button", {
        ref: WJ,
        type: "button",
        className: FJ()("BoardTile", nJ, {
          Selected: eJ,
          Locked: sJ
        }),
        onClick: PJ,
        children: [(0, bJ.jsx)("span", {
          className: "BoardTileIcon",
          children: ZJ
        }), (0, bJ.jsx)("span", {
          className: "BoardTileName",
          children: cJ
        }), xJ]
      })
    }

    function dJ(JJ) {
      let {
        icon: ZJ,
        name: cJ,
        children: eJ
      } = JJ;
      return (0, bJ.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, bJ.jsx)("span", {
          className: "BoardDetailIcon",
          children: ZJ
        }), (0, bJ.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, bJ.jsx)("h3", {
            children: cJ
          }), (0, bJ.jsx)("span", {
            className: "BoardDetailStatus",
            children: eJ
          })]
        })]
      })
    }

    function MJ(JJ) {
      let {
        coins: ZJ,
        children: cJ
      } = JJ;
      return (0, bJ.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, bJ.jsx)(QJ, {
          itemName: HJ,
          amount: ZJ
        }), cJ]
      })
    }
    var YJ = cJ(40052);
    const uJ = "containmentCodexView";
    class OJ extends YJ.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = JJ => {
          this.selectedId = JJ, this.emit()
        }
      }
      yh(JJ) {
        this.entries = JJ.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const KJ = {
        codexAnyDifficulty: `${EJ}:codexNeedsAny`,
        codexNormalOnly: `${EJ}:codexNeedsNormal`,
        codexHardOnly: `${EJ}:codexNeedsHard`
      },
      lJ = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      NJ = {
        codexContained: `${EJ}:codexContainedBadge`,
        codexEncountered: `${EJ}:codexEncounteredBadge`,
        codexUnidentified: `${EJ}:codexUnidentifiedBadge`
      },
      yJ = ["94%", "81%", "88%", "46%", "72%"];

    function DJ(JJ) {
      let {
        entry: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, hJ.y)();
      return (0, bJ.jsx)("span", {
        className: FJ()("BoardBadge", lJ[ZJ.codexEntryState]),
        children: cJ(NJ[ZJ.codexEntryState])
      })
    }

    function BJ(JJ) {
      const {
        t: ZJ
      } = (0, hJ.y)();
      return "codexUnidentified" === JJ.codexEntryState ? ZJ(`${EJ}:codexUnidentifiedName`) : JJ.codexEntryName
    }

    function rJ(JJ) {
      let {
        entry: ZJ
      } = JJ;
      return "codexUnidentified" === ZJ.codexEntryState ? (0, bJ.jsx)(vJ, {
        itemName: "Book"
      }) : (0, bJ.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, bJ.jsx)(zJ, {
          anomalyId: ZJ.codexEntryId,
          caught: "codexContained" === ZJ.codexEntryState
        }), (0, bJ.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function mJ(JJ) {
      let {
        entry: ZJ,
        selected: cJ,
        onSelect: eJ
      } = JJ;
      const sJ = "codexUnidentified" === ZJ.codexEntryState;
      return (0, bJ.jsxs)(kJ, {
        icon: (0, bJ.jsx)(rJ, {
          entry: ZJ
        }),
        name: BJ(ZJ),
        selected: cJ,
        locked: sJ,
        className: FJ()("CodexFolder", lJ[ZJ.codexEntryState]),
        onSelect: () => {
          eJ(ZJ.codexEntryId)
        },
        children: [!sJ && (0, bJ.jsx)(DJ, {
          entry: ZJ
        }), sJ && (0, bJ.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function fJ(JJ) {
      let {
        count: ZJ
      } = JJ;
      const cJ = [];
      for (let eJ = Math.min(ZJ, 25); eJ > 0; eJ -= 5) cJ.push(Math.min(eJ, 5));
      return (0, bJ.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: cJ.map(((JJ, ZJ) => (0, bJ.jsx)("span", {
          className: FJ()("CodexTallyGroup", {
            Gate: 5 === JJ
          }),
          children: Array.from({
            length: Math.min(JJ, 4)
          }, ((JJ, ZJ) => (0, bJ.jsx)("span", {
            className: "CodexTallyMark"
          }, ZJ)))
        }, ZJ)))
      })
    }

    function XJ(JJ) {
      let {
        contained: ZJ,
        total: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)();
      return (0, bJ.jsxs)("div", {
        className: "CodexProgress",
        children: [eJ(`${EJ}:codexProgress`, {
          contained: String(ZJ),
          total: String(cJ)
        }), (0, bJ.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, bJ.jsx)("span", {
            style: {
              width: ZJ / cJ * 100 + "%"
            }
          })
        })]
      })
    }

    function UJ(JJ) {
      let {
        entry: ZJ,
        fileNumber: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)(), sJ = "codexContained" === ZJ.codexEntryState;
      return (0, bJ.jsx)("section", {
        className: "BoardDetail",
        children: (0, bJ.jsxs)("article", {
          className: FJ()("CodexDossier", lJ[ZJ.codexEntryState]),
          children: [(0, bJ.jsx)("span", {
            className: "CodexFileNumber",
            children: eJ(`${EJ}:codexFileNumber`, {
              number: String(cJ).padStart(3, "0")
            })
          }), (0, bJ.jsx)(dJ, {
            icon: (0, bJ.jsx)(rJ, {
              entry: ZJ
            }),
            name: BJ(ZJ),
            children: (0, bJ.jsx)(DJ, {
              entry: ZJ
            })
          }), sJ && (0, bJ.jsxs)(bJ.Fragment, {
            children: [(0, bJ.jsx)("p", {
              className: "BoardDescription",
              children: ZJ.codexEntryLore
            }), (0, bJ.jsxs)("p", {
              className: "CodexTally",
              children: [eJ(`${EJ}:codexContainments`, {
                count: String(ZJ.codexEntryContainedCount)
              }), (0, bJ.jsx)(fJ, {
                count: ZJ.codexEntryContainedCount
              })]
            }), (0, bJ.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: eJ(`${EJ}:codexContainedBadge`)
            })]
          }), !sJ && (0, bJ.jsxs)(bJ.Fragment, {
            children: [(0, bJ.jsxs)("div", {
              className: "CodexRedaction",
              children: [yJ.map((JJ => (0, bJ.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: JJ
                }
              }, JJ))), (0, bJ.jsx)("p", {
                className: "CodexRedacted",
                children: eJ(`${EJ}:codexRedacted`)
              })]
            }), "" !== ZJ.codexEntryHint && (0, bJ.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, bJ.jsx)("h4", {
                children: eJ(`${EJ}:codexHintLabel`)
              }), (0, bJ.jsx)("p", {
                children: ZJ.codexEntryHint
              })]
            }), (0, bJ.jsx)("p", {
              className: "CodexClearance",
              children: eJ(KJ[ZJ.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function TJ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, iJ.h)(uJ, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, hJ.y)();
      if (0 === cJ.entries.length) return null;
      const sJ = cJ.entries.find((JJ => JJ.codexEntryId === cJ.selectedId)),
        nJ = cJ.entries.filter((JJ => "codexContained" === JJ.codexEntryState)).length,
        WJ = cJ.entries.map((JJ => JJ.codexEntryId)).sort().indexOf(sJ.codexEntryId) + 1;
      return (0, bJ.jsxs)(aJ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ(`${EJ}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, bJ.jsx)(XJ, {
          contained: nJ,
          total: cJ.entries.length
        }),
        children: [(0, bJ.jsx)("div", {
          className: "BoardTiles",
          children: cJ.entries.map((JJ => (0, bJ.jsx)(mJ, {
            entry: JJ,
            selected: JJ === sJ,
            onSelect: ZJ.select
          }, JJ.codexEntryId)))
        }), (0, bJ.jsx)(UJ, {
          entry: sJ,
          fileNumber: WJ
        })]
      })
    }
    var oJ = cJ(378);
    class JZ extends YJ.b {
      constructor(JJ, ZJ, cJ, eJ, sJ, nJ) {
        super(JJ, ZJ, cJ), this.pacer = eJ, this.command = sJ, this.predict = nJ, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = JJ => {
          this.selectedId = JJ, this.emit()
        }, this.act = (JJ, ZJ) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${JJ} ${ZJ}`, this.rollBack)) return;
          const cJ = this.predict(this.board, JJ, ZJ);
          null !== cJ && (this.board = cJ.board, this.notice = cJ.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = eJ.subscribe((() => {
          this.emit()
        }))
      }
      yh(JJ) {
        const ZJ = this.messageOpens(JJ);
        if (ZJ && this.open) return this.board === this.confirmed && (this.board = JJ), this.confirmed = JJ, void this.emit();
        if (this.board = JJ, this.confirmed = JJ, this.pacer.onReply(), ZJ) return this.notice = null, this.selectedId = this.openingSelection(JJ), void this.show();
        const cJ = this.messageNotice(JJ);
        null !== cJ && (this.notice = cJ), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function ZZ(JJ, ZJ) {
      return JJ.loadoutCoins >= ZJ.loadoutCostCoins && ZJ.loadoutCostParts.every((ZJ => function(JJ, ZJ) {
        return cZ(JJ, ZJ).loadoutHeldPartAmount
      }(JJ, ZJ.loadoutPartCurrency) >= ZJ.loadoutPartAmount))
    }

    function cZ(JJ, ZJ) {
      return JJ.loadoutHeldParts.find((JJ => JJ.loadoutHeldPartCurrency === ZJ))
    }

    function eZ(JJ, ZJ) {
      return JJ.loadoutSlots.find((JJ => JJ.loadoutSlotKind === ZJ))
    }

    function sZ(JJ) {
      return JJ.loadoutPerks.filter((JJ => JJ.loadoutPerkEquipped)).length >= JJ.loadoutMaxPerks
    }

    function nZ(JJ, ZJ, cJ) {
      for (const sJ of JJ.loadoutSlots) {
        const eJ = sJ.loadoutSlotOptions.find((JJ => JJ.loadoutOptionId === cJ));
        if (eJ) return "loadoutArmour" === sJ.loadoutSlotKind ? PZ(JJ, sJ, eJ, ZJ) : WZ(JJ, sJ, eJ, ZJ)
      }
      const eJ = JJ.loadoutPerks.find((JJ => JJ.loadoutPerkId === cJ));
      return eJ ? function(JJ, ZJ, cJ) {
        const eJ = ZJ.loadoutPerkOwned,
          sJ = ZJ.loadoutPerkEquipped,
          nJ = ZJ.loadoutPerkName,
          WJ = sZ(JJ);
        if ("loadoutUnlock" === cJ) {
          if (eJ || !ZZ(JJ, ZJ.loadoutPerkCost)) return null;
          const cJ = {
            ...ZJ,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !WJ
          };
          return {
            board: FZ(iZ(JJ, ZJ.loadoutPerkCost), cJ),
            notice: hZ(WJ ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", nJ)
          }
        }
        if ("loadoutUpgrade" === cJ || !eJ || "loadoutEquip" === cJ === sJ || !sJ && WJ) return null;
        return {
          board: FZ(JJ, {
            ...ZJ,
            loadoutPerkEquipped: !sJ
          }),
          notice: hZ(sJ ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", nJ)
        }
      }(JJ, eJ, ZJ) : null
    }

    function WZ(JJ, ZJ, cJ, eJ) {
      const sJ = cJ.loadoutOptionOwnedTier,
        nJ = cJ.loadoutOptionName;
      if ("loadoutEquip" === eJ) return 0 === sJ ? null : {
        board: xZ(JJ, ZJ, cJ.loadoutOptionId, null),
        notice: hZ("loadoutNoticeEquipped", nJ)
      };
      const WJ = "loadoutUnlock" === eJ;
      if (WJ && 0 !== sJ || "loadoutUpgrade" === eJ && (0 === sJ || sJ >= cJ.loadoutOptionTiers.length) || "loadoutUnequip" === eJ) return null;
      const PJ = cJ.loadoutOptionTiers[sJ].loadoutTierCost;
      if (!ZZ(JJ, PJ)) return null;
      const xJ = {
          ...cJ,
          loadoutOptionOwnedTier: sJ + 1
        },
        FJ = WJ ? cJ.loadoutOptionId : ZJ.loadoutSlotEquippedId;
      return {
        board: xZ(iZ(JJ, PJ), ZJ, FJ, xJ),
        notice: WJ ? hZ("loadoutNoticeUnlocked", nJ) : hZ("loadoutNoticeUpgraded", nJ, sJ + 1)
      }
    }

    function PZ(JJ, ZJ, cJ, eJ) {
      const sJ = cJ.loadoutOptionOwnedTier > 0,
        nJ = cJ.loadoutOptionName;
      if ("loadoutEquip" === eJ && sJ) return {
        board: xZ(JJ, ZJ, cJ.loadoutOptionId, null),
        notice: hZ("loadoutNoticeEquipped", nJ)
      };
      const WJ = cJ.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== eJ || sJ || !ZZ(JJ, WJ) ? null : {
        board: xZ(iZ(JJ, WJ), ZJ, cJ.loadoutOptionId, {
          ...cJ,
          loadoutOptionOwnedTier: 1
        }),
        notice: hZ("loadoutNoticeUnlocked", nJ)
      }
    }

    function xZ(JJ, ZJ, cJ, eJ) {
      const sJ = {
        ...ZJ,
        loadoutSlotEquippedId: cJ,
        loadoutSlotOptions: ZJ.loadoutSlotOptions.map((JJ => null !== eJ && JJ.loadoutOptionId === eJ.loadoutOptionId ? eJ : JJ))
      };
      return {
        ...JJ,
        loadoutSlots: JJ.loadoutSlots.map((JJ => JJ === ZJ ? sJ : JJ))
      }
    }

    function FZ(JJ, ZJ) {
      return {
        ...JJ,
        loadoutPerks: JJ.loadoutPerks.map((JJ => JJ.loadoutPerkId === ZJ.loadoutPerkId ? ZJ : JJ))
      }
    }

    function iZ(JJ, ZJ) {
      return {
        ...JJ,
        loadoutCoins: JJ.loadoutCoins - ZJ.loadoutCostCoins,
        loadoutHeldParts: JJ.loadoutHeldParts.map((JJ => {
          const cJ = ZJ.loadoutCostParts.find((ZJ => ZJ.loadoutPartCurrency === JJ.loadoutHeldPartCurrency));
          return cJ ? {
            ...JJ,
            loadoutHeldPartAmount: JJ.loadoutHeldPartAmount - cJ.loadoutPartAmount
          } : JJ
        }))
      }
    }

    function hZ(JJ, ZJ) {
      return {
        loadoutNoticeKey: JJ,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: ZJ,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const SZ = "containmentLoadoutView";
    class RZ extends JZ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, cJ, eJ, "loadout", nZ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = JJ => {
          this.slot = JJ, this.selectedId = CZ(this.board, JJ), this.emit()
        }
      }
      messageOpens(JJ) {
        return JJ.loadoutMessageOpens
      }
      messageNotice(JJ) {
        return JJ.loadoutNotice
      }
      openingSelection(JJ) {
        return CZ(JJ, this.slot)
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

    function CZ(JJ, ZJ) {
      if ("loadoutPerks" === ZJ) {
        var cJ;
        const ZJ = JJ.loadoutPerks;
        return (null !== (cJ = ZJ.find((JJ => JJ.loadoutPerkEquipped))) && void 0 !== cJ ? cJ : ZJ[0]).loadoutPerkId
      }
      return eZ(JJ, ZJ).loadoutSlotEquippedId
    }
    const tZ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var gZ = cJ(38352),
      pZ = cJ(1308);
    const qZ = {
        loadoutPrimary: `${EJ}:loadoutSlotPrimary`,
        loadoutSecondary: `${EJ}:loadoutSlotSecondary`,
        loadoutOffensive: `${EJ}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${EJ}:loadoutSlotSelfHelp`,
        loadoutArmour: `${EJ}:loadoutSlotArmour`,
        loadoutPerks: `${EJ}:loadoutSlotPerks`
      },
      jZ = {
        section: "right",
        GR: "bottom",
        act: "top"
      },
      IZ = (0, eJ.createContext)({
        step: null,
        targetRef: () => {}
      });

    function wZ() {
      const {
        step: JJ,
        targetRef: ZJ
      } = (0, eJ.useContext)(IZ);
      return (cJ, eJ) => (null === JJ || void 0 === JJ ? void 0 : JJ.kind) === cJ && JJ.id === eJ ? ZJ : void 0
    }

    function LZ(JJ, ZJ) {
      const cJ = ZJ.loadoutTargetId;
      if ("loadoutPerks" === ZJ.loadoutTargetSection) {
        const ZJ = JJ.loadoutPerks.find((JJ => JJ.loadoutPerkId === cJ));
        return {
          name: ZJ.loadoutPerkName,
          owned: ZJ.loadoutPerkOwned,
          equipped: ZJ.loadoutPerkEquipped
        }
      }
      const eJ = eZ(JJ, ZJ.loadoutTargetSection),
        sJ = eJ.loadoutSlotOptions.find((JJ => JJ.loadoutOptionId === cJ));
      return {
        name: sJ.loadoutOptionName,
        owned: sJ.loadoutOptionOwnedTier > 0,
        equipped: eJ.loadoutSlotEquippedId === cJ
      }
    }

    function AZ(JJ, ZJ, cJ, eJ) {
      const [sJ, nJ] = JJ(`${EJ}:${ZJ}`, {
        [cJ]: "\x01"
      }).split("\x01");
      return (0, bJ.jsxs)(bJ.Fragment, {
        children: [sJ, (0, bJ.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: eJ
        }), nJ]
      })
    }

    function bZ(JJ) {
      let {
        view: ZJ,
        onDismiss: cJ,
        children: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, hJ.y)(), WJ = ZJ.loadout, PJ = ZJ.open ? WJ.loadoutWalkthrough.map((JJ => ({
        target: JJ,
        info: LZ(WJ, JJ)
      }))).find((JJ => {
        let {
          info: ZJ
        } = JJ;
        return !ZJ.equipped
      })) : void 0;
      let xJ = null,
        FJ = null;
      if (void 0 !== PJ) {
        const {
          target: JJ,
          info: cJ
        } = PJ;
        ZJ.slot !== JJ.loadoutTargetSection ? (xJ = {
          kind: "section",
          id: JJ.loadoutTargetSection
        }, FJ = AZ(nJ, "loadoutWalkthroughSection", "section", nJ(qZ[JJ.loadoutTargetSection]))) : ZJ.selectedId !== JJ.loadoutTargetId ? (xJ = {
          kind: "GR",
          id: JJ.loadoutTargetId
        }, FJ = AZ(nJ, "loadoutWalkthroughPick", "name", cJ.name)) : (xJ = {
          kind: "act",
          id: JJ.loadoutTargetId
        }, FJ = AZ(nJ, cJ.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", cJ.name))
      }
      const iJ = null === xJ ? null : function(JJ) {
          return `${JJ.kind}:${JJ.id}`
        }(xJ),
        [SJ, RJ] = (0, eJ.useState)(null),
        CJ = (0, eJ.useCallback)((JJ => {
          RJ((ZJ => null !== JJ ? {
            key: iJ,
            node: JJ
          } : (null === ZJ || void 0 === ZJ ? void 0 : ZJ.key) === iJ ? null : ZJ))
        }), [iJ]),
        tJ = null !== iJ && (null === SJ || void 0 === SJ ? void 0 : SJ.key) === iJ ? SJ.node : null;
      return (0, bJ.jsxs)(IZ.Provider, {
        value: {
          step: xJ,
          targetRef: CJ
        },
        children: [sJ, null !== xJ && null !== tJ && (0, bJ.jsx)(EZ, {
          target: tJ,
          placement: jZ[xJ.kind],
          onDismiss: cJ,
          children: FJ
        }, iJ)]
      })
    }

    function EZ(JJ) {
      let {
        target: ZJ,
        placement: cJ,
        onDismiss: sJ,
        children: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, hJ.y)(), PJ = (0, eJ.useRef)(ZJ);
      return PJ.current = ZJ, (0, pZ.r)("popup", PJ, sJ), (0, bJ.jsxs)(gZ.h, {
        target: ZJ,
        placement: cJ,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, bJ.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, bJ.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: tZ,
            alt: "",
            draggable: !1
          }), (0, bJ.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: WJ(`${EJ}:operatorName`)
          }), (0, bJ.jsx)(CJ.m, {
            onClick: sJ,
            ariaLabel: WJ(`${EJ}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, bJ.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: nJ
        })]
      })
    }
    const HZ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function aZ(JJ) {
      let {
        cost: ZJ,
        loadout: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)();
      return ZJ.loadoutCostCoins <= 0 && 0 === ZJ.loadoutCostParts.length ? (0, bJ.jsx)("span", {
        className: "LoadoutCost",
        children: eJ(`${EJ}:loadoutFree`)
      }) : (0, bJ.jsxs)("span", {
        className: "LoadoutCost",
        children: [ZJ.loadoutCostCoins > 0 && (0, bJ.jsx)(QJ, {
          itemName: HJ,
          amount: ZJ.loadoutCostCoins,
          xx: cJ.loadoutCoins
        }), ZJ.loadoutCostParts.map((JJ => {
          const ZJ = cZ(cJ, JJ.loadoutPartCurrency);
          return (0, bJ.jsx)(QJ, {
            itemName: ZJ.loadoutHeldPartItem,
            amount: JJ.loadoutPartAmount,
            xx: ZJ.loadoutHeldPartAmount
          }, JJ.loadoutPartCurrency)
        }))]
      })
    }
    const vZ = {
      loadoutStatFireRate: `${EJ}:loadoutUnitPerMinute`,
      loadoutStatReload: `${EJ}:loadoutUnitSeconds`,
      loadoutStatResupply: `${EJ}:loadoutUnitSeconds`
    };

    function zZ(JJ) {
      return "loadoutStatPotency" === JJ.loadoutStatKind ? (0, oJ.S)(JJ.loadoutStatValue) : String(JJ.loadoutStatValue)
    }

    function QZ(JJ) {
      var ZJ;
      let {
        option: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)(), sJ = cJ.loadoutOptionTiers, nJ = null === (ZJ = sJ[0]) || void 0 === ZJ ? void 0 : ZJ.loadoutTierStats.map((JJ => JJ.loadoutStatKind));
      if (!nJ || 0 === nJ.length) return null;
      const WJ = cJ.loadoutOptionOwnedTier,
        PJ = (JJ, ZJ) => {
          var cJ;
          return null === (cJ = sJ[JJ]) || void 0 === cJ ? void 0 : cJ.loadoutTierStats.find((JJ => JJ.loadoutStatKind === ZJ))
        };
      return (0, bJ.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, bJ.jsx)("thead", {
          children: (0, bJ.jsxs)("tr", {
            children: [(0, bJ.jsx)("th", {}), sJ.map(((JJ, ZJ) => (0, bJ.jsx)("th", {
              className: FJ()({
                Current: ZJ + 1 === WJ,
                Next: ZJ === WJ
              }),
              children: eJ(`${EJ}:loadoutTier`, {
                tier: (0, oJ.S)(ZJ + 1)
              })
            }, ZJ)))]
          })
        }), (0, bJ.jsx)("tbody", {
          children: nJ.map((JJ => {
            const ZJ = vZ[JJ];
            return (0, bJ.jsxs)("tr", {
              children: [(0, bJ.jsxs)("th", {
                scope: "row",
                children: [eJ(`${EJ}:${JJ}`), ZJ && (0, bJ.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: eJ(ZJ)
                })]
              }), sJ.map(((ZJ, cJ) => {
                const eJ = PJ(cJ, JJ),
                  sJ = cJ > 0 ? PJ(cJ - 1, JJ) : void 0,
                  nJ = eJ && sJ ? eJ.loadoutStatValue - sJ.loadoutStatValue : 0,
                  xJ = HZ.has(JJ) ? nJ < 0 : nJ > 0,
                  iJ = cJ === WJ;
                return (0, bJ.jsxs)("td", {
                  className: FJ()({
                    Current: cJ + 1 === WJ,
                    Next: iJ,
                    Gain: xJ,
                    Owned: cJ < WJ
                  }),
                  children: [iJ && xJ && (0, bJ.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: nJ < 0 ? "\u25bc" : "\u25b2"
                  }), eJ ? zZ(eJ) : "-"]
                }, cJ)
              }))]
            }, JJ)
          }))
        })]
      })
    }

    function VZ(JJ) {
      let {
        view: ZJ,
        controller: cJ,
        slot: eJ,
        option: sJ
      } = JJ;
      const {
        t: nJ
      } = (0, hJ.y)(), WJ = ZJ.loadout, PJ = sJ.loadoutOptionOwnedTier, xJ = sJ.loadoutOptionTiers.length, FJ = eJ.loadoutSlotEquippedId === sJ.loadoutOptionId, iJ = PJ < xJ ? sJ.loadoutOptionTiers[PJ].loadoutTierCost : null, SJ = null !== iJ && ZZ(WJ, iJ), RJ = sJ.loadoutOptionId, tJ = wZ();
      return (0, bJ.jsxs)(bJ.Fragment, {
        children: [(0, bJ.jsx)(kZ, {
          icon: sJ.loadoutOptionIcon,
          name: sJ.loadoutOptionName,
          status: 0 === PJ ? nJ(`${EJ}:loadoutLocked`) : xJ > 1 ? nJ(`${EJ}:loadoutTier`, {
            tier: (0, oJ.S)(PJ)
          }) : null,
          locked: 0 === PJ,
          equipped: FJ
        }), (0, bJ.jsx)("p", {
          className: "BoardDescription",
          children: sJ.loadoutOptionDescription
        }), (0, bJ.jsx)(QZ, {
          option: sJ
        }), (0, bJ.jsxs)("div", {
          ref: tJ("act", RJ),
          className: "BoardActions",
          children: [null !== iJ && (0, bJ.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, bJ.jsx)(aZ, {
              cost: iJ,
              loadout: WJ
            }), (0, bJ.jsx)(CJ.o, {
              disabled: !SJ || ZJ.pending,
              onClick: () => {
                cJ.act(0 === PJ ? "loadoutUnlock" : "loadoutUpgrade", RJ)
              },
              children: 0 === PJ ? nJ(`${EJ}:loadoutUnlock`) : nJ(`${EJ}:loadoutUpgrade`, {
                tier: (0, oJ.S)(PJ + 1)
              })
            })]
          }), null === iJ && xJ > 1 && (0, bJ.jsx)("span", {
            className: "BoardHint",
            children: nJ(`${EJ}:loadoutMaxed`)
          }), PJ > 0 && !FJ && (0, bJ.jsx)(CJ.e, {
            disabled: ZJ.pending,
            onClick: () => {
              cJ.act("loadoutEquip", RJ)
            },
            children: nJ(`${EJ}:loadoutEquip`)
          })]
        })]
      })
    }

    function GZ(JJ) {
      let {
        view: ZJ,
        controller: cJ,
        perk: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, hJ.y)(), nJ = ZJ.loadout, WJ = sZ(nJ), PJ = eJ.loadoutPerkId, xJ = wZ();
      return (0, bJ.jsxs)(bJ.Fragment, {
        children: [(0, bJ.jsx)(kZ, {
          icon: eJ.loadoutPerkIcon,
          name: eJ.loadoutPerkName,
          status: eJ.loadoutPerkOwned ? null : sJ(`${EJ}:loadoutLocked`),
          locked: !eJ.loadoutPerkOwned,
          equipped: eJ.loadoutPerkEquipped
        }), (0, bJ.jsx)("p", {
          className: "BoardDescription",
          children: eJ.loadoutPerkDescription
        }), (0, bJ.jsxs)("div", {
          ref: xJ("act", PJ),
          className: "BoardActions",
          children: [!eJ.loadoutPerkOwned && (0, bJ.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, bJ.jsx)(aZ, {
              cost: eJ.loadoutPerkCost,
              loadout: nJ
            }), (0, bJ.jsx)(CJ.o, {
              disabled: !ZZ(nJ, eJ.loadoutPerkCost) || ZJ.pending,
              onClick: () => {
                cJ.act("loadoutUnlock", PJ)
              },
              children: sJ(`${EJ}:loadoutUnlock`)
            })]
          }), eJ.loadoutPerkOwned && !eJ.loadoutPerkEquipped && (0, bJ.jsx)(CJ.e, {
            disabled: WJ || ZJ.pending,
            onClick: () => {
              cJ.act("loadoutEquip", PJ)
            },
            children: sJ(`${EJ}:loadoutEquip`)
          }), eJ.loadoutPerkOwned && !eJ.loadoutPerkEquipped && WJ && (0, bJ.jsx)("span", {
            className: "BoardHint",
            children: sJ(`${EJ}:loadoutSocketsFullHint`)
          }), eJ.loadoutPerkEquipped && (0, bJ.jsx)(CJ.X, {
            disabled: ZJ.pending,
            onClick: () => {
              cJ.act("loadoutUnequip", PJ)
            },
            children: sJ(`${EJ}:loadoutUnequip`)
          })]
        })]
      })
    }

    function kZ(JJ) {
      let {
        icon: ZJ,
        name: cJ,
        status: eJ,
        locked: sJ,
        equipped: nJ
      } = JJ;
      const {
        t: WJ
      } = (0, hJ.y)();
      return (0, bJ.jsxs)(dJ, {
        icon: (0, bJ.jsx)(vJ, {
          itemName: ZJ
        }),
        name: cJ,
        children: [null !== eJ && (0, bJ.jsx)("span", {
          className: FJ()("LoadoutStatusText", {
            Locked: sJ
          }),
          children: eJ
        }), nJ && (0, bJ.jsx)("span", {
          className: "BoardBadge",
          children: WJ(`${EJ}:loadoutEquippedBadge`)
        })]
      })
    }

    function dZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const eJ = ZJ.loadout;
      if ("loadoutPerks" === ZJ.slot) {
        const JJ = eJ.loadoutPerks.find((JJ => JJ.loadoutPerkId === ZJ.selectedId));
        return (0, bJ.jsx)("section", {
          className: "BoardDetail",
          children: JJ && (0, bJ.jsx)(GZ, {
            view: ZJ,
            controller: cJ,
            perk: JJ
          })
        })
      }
      const sJ = eZ(eJ, ZJ.slot),
        nJ = sJ.loadoutSlotOptions.find((JJ => JJ.loadoutOptionId === ZJ.selectedId));
      return (0, bJ.jsx)("section", {
        className: "BoardDetail",
        children: nJ && (0, bJ.jsx)(VZ, {
          view: ZJ,
          controller: cJ,
          slot: sJ,
          option: nJ
        })
      })
    }

    function MZ(JJ) {
      let {
        owned: ZJ,
        total: cJ
      } = JJ;
      return cJ <= 1 ? null : (0, bJ.jsx)("span", {
        className: "LoadoutPips",
        children: Array.from({
          length: cJ
        }, ((JJ, cJ) => (0, bJ.jsx)("span", {
          className: FJ()("LoadoutPip", {
            Filled: cJ < ZJ
          })
        }, cJ)))
      })
    }

    function YZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)(), sJ = ZJ.loadout, nJ = wZ();
      return (0, bJ.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": eJ(`${EJ}:loadoutKit`),
        children: [sJ.loadoutSlots.map((JJ => {
          const sJ = JJ.loadoutSlotOptions.find((ZJ => ZJ.loadoutOptionId === JJ.loadoutSlotEquippedId));
          return (0, bJ.jsxs)("button", {
            ref: nJ("section", JJ.loadoutSlotKind),
            type: "button",
            className: FJ()("LoadoutKitSlot", {
              Selected: ZJ.slot === JJ.loadoutSlotKind
            }),
            onClick: () => {
              cJ.selectSlot(JJ.loadoutSlotKind)
            },
            children: [(0, bJ.jsx)("span", {
              className: "LoadoutKitIcon",
              children: sJ && (0, bJ.jsx)(vJ, {
                itemName: sJ.loadoutOptionIcon
              })
            }), (0, bJ.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, bJ.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, bJ.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: eJ(qZ[JJ.loadoutSlotKind])
                }), sJ && (0, bJ.jsx)(MZ, {
                  owned: sJ.loadoutOptionOwnedTier,
                  total: sJ.loadoutOptionTiers.length
                })]
              }), (0, bJ.jsx)("span", {
                className: "LoadoutKitName",
                children: null === sJ || void 0 === sJ ? void 0 : sJ.loadoutOptionName
              })]
            })]
          }, JJ.loadoutSlotKind)
        })), (0, bJ.jsx)(uZ, {
          view: ZJ,
          controller: cJ
        })]
      })
    }

    function uZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const {
        t: eJ
      } = (0, hJ.y)(), sJ = ZJ.loadout, nJ = sJ.loadoutPerks.filter((JJ => JJ.loadoutPerkEquipped)), WJ = wZ();
      return (0, bJ.jsxs)("button", {
        ref: WJ("section", "loadoutPerks"),
        type: "button",
        className: FJ()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === ZJ.slot
        }),
        onClick: () => {
          cJ.selectSlot("loadoutPerks")
        },
        children: [(0, bJ.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, bJ.jsx)("span", {
            className: "LoadoutKitLabel",
            children: eJ(qZ.loadoutPerks)
          }), (0, bJ.jsx)("span", {
            className: "LoadoutPerkCount",
            children: eJ(`${EJ}:loadoutPerkCount`, {
              equipped: String(nJ.length),
              max: String(sJ.loadoutMaxPerks)
            })
          })]
        }), (0, bJ.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: sJ.loadoutMaxPerks
          }, ((JJ, ZJ) => {
            const cJ = nJ[ZJ];
            return (0, bJ.jsxs)("span", {
              className: FJ()("LoadoutSocket", {
                Filled: cJ,
                Empty: !cJ
              }),
              children: [(0, bJ.jsx)("span", {
                className: "LoadoutSocketWell",
                children: cJ && (0, bJ.jsx)(vJ, {
                  itemName: cJ.loadoutPerkIcon
                })
              }), (0, bJ.jsx)("span", {
                className: "LoadoutSocketName",
                children: cJ ? cJ.loadoutPerkName : eJ(`${EJ}:loadoutPerkSocketEmpty`)
              })]
            }, ZJ)
          }))
        })]
      })
    }

    function OZ(JJ) {
      let {
        icon: ZJ,
        name: cJ,
        selected: eJ,
        equipped: sJ,
        locked: nJ,
        ownedTier: WJ,
        tiers: PJ,
        buttonRef: xJ,
        onSelect: FJ
      } = JJ;
      const {
        t: iJ
      } = (0, hJ.y)();
      return (0, bJ.jsxs)(kJ, {
        icon: (0, bJ.jsx)(vJ, {
          itemName: ZJ
        }),
        name: cJ,
        selected: eJ,
        locked: nJ,
        buttonRef: xJ,
        onSelect: FJ,
        children: [sJ && (0, bJ.jsx)("span", {
          className: "BoardBadge",
          children: iJ(`${EJ}:loadoutEquippedBadge`)
        }), nJ && (0, bJ.jsx)("span", {
          className: "BoardBadge Muted",
          children: iJ(`${EJ}:loadoutLocked`)
        }), !nJ && (0, bJ.jsx)(MZ, {
          owned: WJ,
          total: PJ
        })]
      })
    }

    function KZ(JJ) {
      let {
        view: ZJ,
        controller: cJ
      } = JJ;
      const eJ = ZJ.loadout,
        sJ = wZ();
      if ("loadoutPerks" === ZJ.slot) return (0, bJ.jsx)("div", {
        className: "BoardTiles",
        children: eJ.loadoutPerks.map((JJ => (0, bJ.jsx)(OZ, {
          icon: JJ.loadoutPerkIcon,
          name: JJ.loadoutPerkName,
          selected: ZJ.selectedId === JJ.loadoutPerkId,
          equipped: JJ.loadoutPerkEquipped,
          locked: !JJ.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: sJ("GR", JJ.loadoutPerkId),
          onSelect: () => {
            cJ.select(JJ.loadoutPerkId)
          }
        }, JJ.loadoutPerkId)))
      });
      const nJ = eZ(eJ, ZJ.slot);
      return (0, bJ.jsx)("div", {
        className: "BoardTiles",
        children: nJ.loadoutSlotOptions.map((JJ => (0, bJ.jsx)(OZ, {
          icon: JJ.loadoutOptionIcon,
          name: JJ.loadoutOptionName,
          selected: ZJ.selectedId === JJ.loadoutOptionId,
          equipped: nJ.loadoutSlotEquippedId === JJ.loadoutOptionId,
          locked: 0 === JJ.loadoutOptionOwnedTier,
          ownedTier: JJ.loadoutOptionOwnedTier,
          tiers: JJ.loadoutOptionTiers.length,
          buttonRef: sJ("GR", JJ.loadoutOptionId),
          onSelect: () => {
            cJ.select(JJ.loadoutOptionId)
          }
        }, JJ.loadoutOptionId)))
      })
    }

    function lZ(JJ) {
      let {
        loadout: ZJ
      } = JJ;
      return (0, bJ.jsx)(MJ, {
        coins: ZJ.loadoutCoins,
        children: ZJ.loadoutHeldParts.filter((JJ => JJ.loadoutHeldPartAmount > 0)).map((JJ => (0, bJ.jsx)(QJ, {
          itemName: JJ.loadoutHeldPartItem,
          amount: JJ.loadoutHeldPartAmount
        }, JJ.loadoutHeldPartCurrency)))
      })
    }

    function NZ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, iJ.h)(SZ, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, hJ.y)();
      if (null === cJ.loadout) return null;
      const sJ = cJ.notice;
      return (0, bJ.jsx)(bZ, {
        view: cJ,
        onDismiss: ZJ.dismiss,
        children: (0, bJ.jsxs)(aJ, {
          open: cJ.open,
          onDismiss: ZJ.dismiss,
          title: eJ(`${EJ}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, bJ.jsx)(lZ, {
            loadout: cJ.loadout
          }),
          statusRefused: null === sJ || void 0 === sJ ? void 0 : sJ.loadoutNoticeRefused,
          status: (0, bJ.jsxs)(bJ.Fragment, {
            children: [(0, bJ.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: eJ(`${EJ}:loadoutRadioBadge`)
            }), null !== sJ && eJ(`${EJ}:${sJ.loadoutNoticeKey}`, {
              name: sJ.loadoutNoticeName,
              tier: (0, oJ.S)(sJ.loadoutNoticeTier),
              max: String(cJ.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, bJ.jsx)(YZ, {
            view: cJ,
            controller: ZJ
          }), (0, bJ.jsx)(KZ, {
            view: cJ,
            controller: ZJ
          }), (0, bJ.jsx)(dZ, {
            view: cJ,
            controller: ZJ
          })]
        })
      })
    }

    function yZ(JJ, ZJ, cJ) {
      const eJ = JJ.locatorEntries.find((JJ => JJ.locatorEntryId === cJ));
      if (!eJ) return null;
      const sJ = eJ.locatorEntryName;
      if ("locatorDisarm" === ZJ) return eJ.locatorEntryArmed ? {
        board: DZ(JJ, null),
        notice: BZ("locatorNoticeDisarmed", sJ)
      } : null;
      if ("locatorArm" === ZJ) return eJ.locatorEntryOwned && !eJ.locatorEntryArmed ? {
        board: DZ(JJ, cJ),
        notice: BZ("locatorNoticeArmed", sJ)
      } : null;
      if (eJ.locatorEntryOwned || JJ.locatorCoins < eJ.locatorEntryPrice) return null;
      const nJ = DZ({
        ...JJ,
        locatorCoins: JJ.locatorCoins - eJ.locatorEntryPrice
      }, cJ);
      return {
        board: {
          ...nJ,
          locatorEntries: nJ.locatorEntries.map((JJ => JJ.locatorEntryId === cJ ? {
            ...JJ,
            locatorEntryOwned: !0
          } : JJ))
        },
        notice: BZ("locatorNoticeBought", sJ)
      }
    }

    function DZ(JJ, ZJ) {
      return {
        ...JJ,
        locatorEntries: JJ.locatorEntries.map((JJ => {
          const cJ = JJ.locatorEntryId === ZJ;
          return JJ.locatorEntryArmed === cJ ? JJ : {
            ...JJ,
            locatorEntryArmed: cJ
          }
        }))
      }
    }

    function BZ(JJ, ZJ) {
      return {
        locatorNoticeKey: JJ,
        locatorNoticeRefused: !1,
        locatorNoticeName: ZJ
      }
    }
    const rZ = "containmentLocatorView";
    class mZ extends JZ {
      constructor(JJ, ZJ, cJ, eJ) {
        super(JJ, ZJ, cJ, eJ, "locator", yZ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(JJ) {
        return JJ.locatorMessageOpens
      }
      messageNotice(JJ) {
        return JJ.locatorNotice
      }
      openingSelection(JJ) {
        var ZJ;
        const cJ = JJ.locatorEntries;
        return (null !== (ZJ = cJ.find((JJ => JJ.locatorEntryArmed))) && void 0 !== ZJ ? ZJ : cJ[0]).locatorEntryId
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
    const fZ = {
        locatorContained: `${EJ}:locatorFlavourContained`,
        locatorEncountered: `${EJ}:locatorFlavourEncountered`,
        locatorUnseen: `${EJ}:locatorFlavourUnseen`
      },
      XZ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${EJ}:locatorAttunedNormal`,
        codexHardOnly: `${EJ}:locatorAttunedHard`
      };

    function UZ() {
      return (0, bJ.jsx)(bJ.Fragment, {
        children: Array.from({
          length: 5
        }, ((JJ, ZJ) => (0, bJ.jsx)("span", {
          className: "LocatorFly",
          children: (0, bJ.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, ZJ)))
      })
    }

    function TZ(JJ) {
      let {
        entry: ZJ
      } = JJ;
      const {
        t: cJ
      } = (0, hJ.y)();
      return ZJ.locatorEntryArmed ? (0, bJ.jsx)("span", {
        className: "BoardBadge Armed",
        children: cJ(`${EJ}:locatorArmedBadge`)
      }) : ZJ.locatorEntryOwned ? (0, bJ.jsx)("span", {
        className: "BoardBadge",
        children: cJ(`${EJ}:locatorOwnedBadge`)
      }) : null
    }

    function oZ(JJ) {
      let {
        entry: ZJ,
        coins: cJ,
        inTile: eJ = !1
      } = JJ;
      return (0, bJ.jsx)(QJ, {
        itemName: HJ,
        amount: ZJ.locatorEntryPrice,
        xx: cJ,
        inTile: eJ
      })
    }

    function Jc(JJ) {
      let {
        view: ZJ,
        controller: cJ,
        entry: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, hJ.y)(), nJ = eJ.locatorEntryId, WJ = ZJ.locators.locatorEntries.find((JJ => JJ.locatorEntryArmed && JJ !== eJ));
      return (0, bJ.jsxs)("div", {
        className: "BoardActions",
        children: [eJ.locatorEntryArmed && (0, bJ.jsx)(CJ.X, {
          disabled: ZJ.pending,
          onClick: () => {
            cJ.act("locatorDisarm", nJ)
          },
          children: sJ(`${EJ}:locatorDisarm`)
        }), eJ.locatorEntryOwned && !eJ.locatorEntryArmed && (0, bJ.jsx)(CJ.e, {
          disabled: ZJ.pending,
          onClick: () => {
            cJ.act("locatorArm", nJ)
          },
          children: sJ(`${EJ}:locatorArm`)
        }), !eJ.locatorEntryOwned && (0, bJ.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, bJ.jsx)(oZ, {
            entry: eJ,
            coins: ZJ.locators.locatorCoins
          }), (0, bJ.jsx)(CJ.o, {
            disabled: ZJ.locators.locatorCoins < eJ.locatorEntryPrice || ZJ.pending,
            onClick: () => {
              cJ.act("locatorBuy", nJ)
            },
            children: sJ(`${EJ}:locatorBuy`)
          })]
        }), WJ && !eJ.locatorEntryArmed && (0, bJ.jsx)("span", {
          className: "BoardHint",
          children: sJ(`${EJ}:locatorReplacesHint`, {
            name: WJ.locatorEntryName
          })
        })]
      })
    }

    function Zc(JJ) {
      let {
        entry: ZJ
      } = JJ;
      return "locatorUnseen" === ZJ.locatorEntryStanding ? (0, bJ.jsx)(vJ, {
        itemName: "Compass"
      }) : (0, bJ.jsx)(zJ, {
        anomalyId: ZJ.locatorEntryId,
        caught: "locatorContained" === ZJ.locatorEntryStanding
      })
    }

    function cc(JJ) {
      let {
        view: ZJ,
        controller: cJ,
        entry: eJ
      } = JJ;
      const {
        t: sJ
      } = (0, hJ.y)(), nJ = XZ[eJ.locatorEntryDifficulty];
      return (0, bJ.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, bJ.jsxs)("div", {
          className: FJ()("LocatorLabel", {
            Armed: eJ.locatorEntryArmed
          }),
          children: [(0, bJ.jsx)(dJ, {
            icon: (0, bJ.jsx)(Zc, {
              entry: eJ
            }),
            name: sJ(`${EJ}:locatorName`, {
              name: eJ.locatorEntryName
            }),
            children: (0, bJ.jsx)(TZ, {
              entry: eJ
            })
          }), (0, bJ.jsx)("p", {
            className: "BoardDescription",
            children: sJ(eJ.locatorEntryArmed ? `${EJ}:locatorFlavourArmed` : fZ[eJ.locatorEntryStanding])
          }), null !== nJ && (0, bJ.jsx)("p", {
            className: "LocatorAttuned",
            children: sJ(nJ)
          }), (0, bJ.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: sJ(`${EJ}:locatorUsage`)
          })]
        }), (0, bJ.jsx)(Jc, {
          view: ZJ,
          controller: cJ,
          entry: eJ
        })]
      })
    }

    function ec(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, iJ.h)(rZ, ZJ.getSnapshot()),
        {
          t: eJ
        } = (0, hJ.y)(),
        sJ = cJ.locators;
      if (null === sJ) return null;
      const nJ = sJ.locatorEntries.find((JJ => JJ.locatorEntryId === cJ.selectedId)),
        WJ = cJ.notice;
      return (0, bJ.jsxs)(aJ, {
        open: cJ.open,
        onDismiss: ZJ.dismiss,
        title: eJ(`${EJ}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, bJ.jsx)(UZ, {}),
        headerExtra: (0, bJ.jsx)(MJ, {
          coins: sJ.locatorCoins
        }),
        statusRefused: null === WJ || void 0 === WJ ? void 0 : WJ.locatorNoticeRefused,
        status: (0, bJ.jsxs)(bJ.Fragment, {
          children: [(0, bJ.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: eJ(`${EJ}:locatorKeeperName`)
          }), null !== WJ && eJ(`${EJ}:${WJ.locatorNoticeKey}`, {
            name: WJ.locatorNoticeName
          })]
        }),
        children: [(0, bJ.jsx)("div", {
          className: "BoardTiles",
          children: sJ.locatorEntries.map((JJ => (0, bJ.jsxs)(kJ, {
            icon: (0, bJ.jsx)(Zc, {
              entry: JJ
            }),
            name: JJ.locatorEntryName,
            selected: JJ === nJ,
            locked: !1,
            className: FJ()("LocatorTag", {
              Armed: JJ.locatorEntryArmed
            }),
            onSelect: () => {
              ZJ.select(JJ.locatorEntryId)
            },
            children: [(0, bJ.jsx)(TZ, {
              entry: JJ
            }), !JJ.locatorEntryOwned && (0, bJ.jsx)(oZ, {
              entry: JJ,
              coins: sJ.locatorCoins,
              inTile: !0
            })]
          }, JJ.locatorEntryId)))
        }), (0, bJ.jsx)(cc, {
          view: cJ,
          controller: ZJ,
          entry: nJ
        })]
      })
    }

    function sc(JJ) {
      let {
        loadout: ZJ,
        codex: cJ,
        locator: eJ
      } = JJ;
      return (0, bJ.jsxs)(bJ.Fragment, {
        children: [(0, bJ.jsx)(NZ, {
          controller: ZJ
        }), (0, bJ.jsx)(TJ, {
          controller: cJ
        }), (0, bJ.jsx)(ec, {
          controller: eJ
        })]
      })
    }
    var nc = cJ(40090);
    class Wc {
      constructor(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = JJ, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new nc.b({
          spacingMs: 0,
          now: ZJ
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(JJ, ZJ) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, ZJ(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(JJ), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(JJ) {
        return this.listeners.add(JJ), () => {
          this.listeners.delete(JJ)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const JJ of this.listeners) JJ()
      }
    }
    var Pc = cJ(40081);
    const xc = new Map([
      ["npc_general", tZ],
      ["npc_tentacle_guy", Pc]
    ]);

    function Fc(JJ) {
      const ZJ = xc.get(JJ);
      if (void 0 === ZJ) return null;
      const cJ = document.createElement("img");
      return cJ.src = ZJ, cJ.alt = "", cJ.draggable = !1, cJ.style.imageRendering = "pixelated", cJ
    }
    const ic = function() {
      let JJ, ZJ = !1,
        cJ = null,
        xJ = null;
      const FJ = [],
        iJ = JJ => {
          for (const ZJ of FJ) ZJ !== JJ && ZJ.close();
          (0, PJ.C)()
        },
        hJ = JJ => {
          JJ && (0, PJ.r)()
        },
        SJ = new Wc((ZJ => {
          JJ.sendCommand(ZJ)
        })),
        RJ = new RZ((JJ => {
          WJ.j.ph(SZ, JJ, !0)
        }), iJ, hJ, SJ),
        CJ = new OJ((JJ => {
          WJ.j.ph(uJ, JJ, !0)
        }), iJ, hJ),
        tJ = new mZ((JJ => {
          WJ.j.ph(rZ, JJ, !0)
        }), iJ, hJ, SJ);
      FJ.push(RJ, CJ, tJ);
      return {
        onCreate: ZJ => {
          JJ = ZJ, cJ = (0, PJ.P)(null, {
            content: (0, eJ.createElement)(sc, {
              loadout: RJ,
              codex: CJ,
              locator: tJ
            }),
            onClose: () => {
              for (const JJ of FJ) JJ.close()
            }
          }), xJ = (0, nJ.e)(Fc)
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          "containmentLoadout" === JJ ? RJ.yh(ZJ) : "containmentLoadoutClose" === JJ ? RJ.isOpen() && (RJ.close(), (0, PJ.n)()) : "containmentCodex" === JJ ? CJ.yh(ZJ) : "containmentLocator" === JJ && tJ.yh(ZJ)
        },
        rh: () => {
          ZJ || sJ.d.get("loadingOverlayVisible") || (ZJ = !0, JJ.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var JJ, ZJ;
          null === (JJ = cJ) || void 0 === JJ || JJ(), cJ = null, null === (ZJ = xJ) || void 0 === ZJ || ZJ(), xJ = null;
          for (const cJ of FJ) cJ.dispose();
          SJ.dispose()
        }
      }
    }
  },
  38361: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      D: () => YJ,
      E: () => kJ,
      I: () => uJ,
      c: () => xJ,
      d: () => vJ,
      f: () => PJ,
      h: () => GJ,
      j: () => HJ,
      m: () => LJ,
      q: () => VJ,
      r: () => QJ,
      v: () => EJ,
      x: () => dJ,
      z: () => MJ
    });
    var eJ = cJ(31);
    const sJ = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      nJ = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      WJ = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      PJ = nJ.filter((JJ => "docsButton" !== JJ)),
      xJ = WJ.filter((JJ => "aiHelperButton" !== JJ)),
      FJ = "codeEditorTutorials",
      iJ = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hJ = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let SJ = null,
      RJ = null;
    const CJ = new Set,
      tJ = new Set;
    let gJ = null;
    const pJ = new Set,
      qJ = new Set;

    function jJ() {
      qJ.forEach((JJ => {
        JJ()
      }))
    }

    function IJ() {
      if (!SJ) {
        const JJ = eJ.k.getItem(FJ);
        SJ = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof JJ && null !== JJ ? JJ : {}
        }
      }
      return SJ
    }

    function wJ(JJ) {
      const ZJ = IJ();
      ZJ[JJ] || (SJ = {
        ...ZJ,
        [JJ]: !0
      }, eJ.k.setItem(FJ, SJ))
    }

    function LJ(JJ) {
      return "docsOverview" === JJ ? nJ : "aiHelperOverview" === JJ ? WJ : RJ ? sJ[RJ] : []
    }

    function AJ(JJ) {
      return ("worldCodeButton" !== JJ || !IJ().worldCodeIntroShown) && !pJ.has(JJ)
    }

    function bJ(JJ) {
      var ZJ;
      return (null === (ZJ = gJ) || void 0 === ZJ ? void 0 : ZJ.name) === JJ ? gJ.stepsDone : CJ
    }

    function EJ(JJ, ZJ) {
      if (! function(JJ) {
          return gJ ? gJ.name === JJ : "welcome" === JJ
        }(JJ) || !AJ(ZJ) || bJ(JJ).has(ZJ)) return !1;
      if (gJ) return !0;
      const cJ = iJ[ZJ];
      return cJ ? !IJ()[cJ] || tJ.has(ZJ) : !IJ()[hJ[JJ]]
    }

    function HJ(JJ) {
      var ZJ;
      return null !== (ZJ = LJ(JJ).find((ZJ => EJ(JJ, ZJ)))) && void 0 !== ZJ ? ZJ : null
    }

    function aJ(JJ) {
      var ZJ;
      wJ(hJ[JJ]), (null === (ZJ = gJ) || void 0 === ZJ ? void 0 : ZJ.name) === JJ && (gJ = null)
    }

    function vJ(JJ) {
      const ZJ = (gJ ? [gJ.name] : ["welcome", "docsOverview"]).find((ZJ => HJ(ZJ) === JJ));
      if (!ZJ) return;
      bJ(ZJ).add(JJ);
      const cJ = iJ[JJ];
      cJ && (wJ(cJ), gJ || tJ.add(JJ)), null === HJ(ZJ) && aJ(ZJ), jJ()
    }

    function zJ(JJ, ZJ) {
      const cJ = LJ(JJ),
        eJ = bJ(JJ);
      for (let sJ = cJ.indexOf(ZJ) - 1; sJ >= 0; sJ--)
        if (eJ.has(cJ[sJ]) && AJ(cJ[sJ])) return cJ[sJ];
      return null
    }

    function QJ(JJ, ZJ) {
      return null !== zJ(JJ, ZJ)
    }

    function VJ(JJ, ZJ) {
      const cJ = zJ(JJ, ZJ);
      cJ && (bJ(JJ).delete(cJ), jJ())
    }

    function GJ(JJ) {
      aJ(JJ), "welcome" === JJ && LJ("welcome").forEach((JJ => {
        const ZJ = iJ[JJ];
        ZJ && wJ(ZJ)
      })), jJ()
    }

    function kJ(JJ) {
      gJ = {
        name: JJ,
        stepsDone: new Set
      }, jJ()
    }

    function dJ() {
      (gJ || 0 !== CJ.size || 0 !== tJ.size) && (gJ = null, CJ.clear(), tJ.clear(), jJ())
    }

    function MJ(JJ, ZJ) {
      const cJ = ZJ ? JJ : RJ === JJ ? null : RJ;
      cJ !== RJ && (RJ = cJ, jJ())
    }

    function YJ(JJ, ZJ) {
      pJ.has(JJ) === ZJ && (ZJ ? pJ.delete(JJ) : pJ.add(JJ), jJ())
    }

    function uJ(JJ) {
      return qJ.add(JJ), () => {
        qJ.delete(JJ)
      }
    }
  },
  40947: (JJ, ZJ, cJ) => {
    var eJ = {
      "./breach-zero-uncaught.webp": 40951,
      "./breach-zero.webp": 40960,
      "./brood-father-uncaught.webp": 40966,
      "./brood-father.webp": 40970,
      "./carousel-uncaught.webp": 40974,
      "./carousel.webp": 40982,
      "./deadlock-uncaught.webp": 40991,
      "./deadlock.webp": 40997,
      "./doom-warlord-uncaught.webp": 41004,
      "./doom-warlord.webp": 41009,
      "./frost-revenant-uncaught.webp": 41014,
      "./frost-revenant.webp": 41023,
      "./hollow-choir-uncaught.webp": 41027,
      "./hollow-choir.webp": 41035,
      "./magma-warden-uncaught.webp": 41038,
      "./magma-warden.webp": 41045,
      "./patient-zero-uncaught.webp": 41053,
      "./patient-zero.webp": 41057,
      "./siege-engine-uncaught.webp": 41061,
      "./siege-engine.webp": 41067,
      "./warp-stalker-uncaught.webp": 41074,
      "./warp-stalker.webp": 41078
    };

    function sJ(JJ) {
      var ZJ = nJ(JJ);
      return cJ(ZJ)
    }

    function nJ(JJ) {
      if (!cJ.o(eJ, JJ)) {
        var ZJ = new Error("Cannot find module '" + JJ + "'");
        throw ZJ.code = "MODULE_NOT_FOUND", ZJ
      }
      return eJ[JJ]
    }
    sJ.keys = function() {
      return Object.keys(eJ)
    }, sJ.resolve = nJ, JJ.exports = sJ, sJ.id = 40947
  },
  40951: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  40960: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  40966: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  40970: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  40974: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  40982: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  40991: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  40997: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41004: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41009: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41014: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41023: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41027: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41035: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41038: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41045: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41053: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41057: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41061: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41067: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41074: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41078: (JJ, ZJ, cJ) => {
    JJ.exports = cJ.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  40081: JJ => {
    JJ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);