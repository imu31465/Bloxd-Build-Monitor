export const id = 15;
export const ids = [15];
export const modules = {
  38341: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => WX,
      h: () => SX,
      j: () => zX,
      k: () => GX
    });
    var fX = CX(1189),
      aX = CX.n(fX),
      nX = CX(58),
      AX = CX(82),
      oX = CX(1521),
      iX = CX(1590),
      LX = CX(1517),
      cX = CX(1356),
      dX = CX(1275),
      hX = CX(38349),
      PX = CX(1373);

    function GX(XX) {
      const [RX, CX] = (0, nX.useState)((() => (0, hX.p)(XX)));
      return (0, nX.useEffect)((() => (CX((0, hX.p)(XX)), (0, hX.L)((() => {
        CX((0, hX.p)(XX))
      })))), [XX]), RX
    }

    function NX(XX, RX) {
      "function" === typeof XX ? XX(RX) : XX && (XX.current = RX)
    }

    function eX(XX) {
      let {
        tutorial: RX,
        step: CX,
        enabled: fX = !0
      } = XX;
      const aX = GX(RX);
      return fX && aX === CX
    }

    function bX(XX, RX) {
      const CX = (0, hX.r)(XX),
        fX = CX.indexOf(RX);
      return !CX.slice(fX + 1).some((RX => (0, hX.y)(XX, RX)))
    }

    function QX(XX, RX, CX, fX) {
      let {
        tutorial: aX,
        step: nX,
        waitForClick: AX = !1,
        onPrevious: oX
      } = XX;
      const iX = RX && (0, hX.u)(aX, nX),
        LX = RX && !bX(aX, nX),
        dX = AX ? fX : CX;
      let PX = null;
      iX ? PX = () => {
        null === oX || void 0 === oX || oX(), (0, hX.t)(aX, nX)
      } : LX && (PX = () => {
        (0, hX.n)(aX)
      }), (0, cX.q)("popup", null !== dX && void 0 !== dX ? dX : CX, PX, RX && null !== dX, null, iX ? void 0 : "controller:menusSkipTutorial")
    }

    function TX(XX) {
      let {
        tutorial: RX,
        step: CX,
        text: fX,
        waitForClick: aX = !1,
        onPrevious: nX
      } = XX;
      const {
        t: AX
      } = (0, dX.E)(), oX = bX(RX, CX);
      return (0, PX.jsxs)(PX.Fragment, {
        children: [(0, PX.jsx)("div", {
          className: "TutorialStepText",
          children: fX
        }), (0, PX.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hX.u)(RX, CX) && (0, PX.jsx)(iX.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === nX || void 0 === nX || nX(), (0, hX.t)(RX, CX)
            },
            children: AX("tutorial:back")
          }), !aX && (0, PX.jsx)(iX.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hX.g)(CX)
            },
            padDefaultFocus: !0,
            children: AX(oX ? "tutorial:done" : "tutorial:next")
          }), !oX && (0, PX.jsx)(iX.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hX.n)(RX)
            },
            children: AX("tutorial:skip")
          })]
        })]
      })
    }
    const uX = 6;

    function jX(XX) {
      let {
        rect: RX,
        margin: CX
      } = XX;
      const fX = Math.max(0, RX.top - CX),
        aX = RX.bottom + CX,
        nX = Math.max(0, RX.left - CX),
        AX = RX.right + CX;
      return (0, PX.jsxs)(PX.Fragment, {
        children: [(0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: fX
          }
        }), (0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aX,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fX,
            left: 0,
            width: nX,
            height: aX - fX
          }
        }), (0, PX.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: fX,
            left: AX,
            right: 0,
            height: aX - fX
          }
        })]
      })
    }

    function SX(XX) {
      let {
        target: RX,
        placement: CX,
        boxRef: fX,
        className: iX,
        spotlight: cX = !0,
        spotlightMargin: dX = uX,
        children: hX
      } = XX;
      const {
        getArrowProps: GX,
        getTooltipProps: NX,
        setTooltipRef: eX,
        setTriggerRef: bX,
        update: QX
      } = (0, oX.e)({
        placement: CX,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, dX]
      });
      (0, nX.useLayoutEffect)((() => {
        bX(RX)
      }), [RX, bX]);
      const TX = function(XX, RX) {
        const [CX, fX] = (0, nX.useState)(null);
        return (0, nX.useEffect)((() => {
          if (!RX || !XX) return void fX(null);
          let CX = 0,
            aX = null;
          const nX = () => {
            const RX = XX.getBoundingClientRect();
            aX && RX.left === aX.left && RX.top === aX.top && RX.width === aX.width && RX.height === aX.height || (aX = RX, fX(RX)), CX = requestAnimationFrame(nX)
          };
          return nX(), () => {
            cancelAnimationFrame(CX)
          }
        }), [XX, RX]), CX
      }(RX, cX);
      (0, nX.useEffect)((() => {
        null === QX || void 0 === QX || QX()
      }), [TX, QX]), (0, nX.useEffect)((() => {
        if (cX || !RX || !QX) return;
        const XX = new ResizeObserver((() => {
          QX()
        }));
        return XX.observe(RX), RX.parentElement && XX.observe(RX.parentElement), () => {
          XX.disconnect()
        }
      }), [RX, cX, QX]), (0, nX.useEffect)((() => {
        cX && (null === RX || void 0 === RX || RX.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [RX, cX]);
      const SX = (0, nX.useCallback)((XX => {
        eX(XX), fX && (fX.current = XX)
      }), [eX, fX]);
      return (0, AX.createPortal)((0, PX.jsxs)(PX.Fragment, {
        children: [TX && (0, PX.jsx)(jX, {
          rect: TX,
          margin: dX
        }), (0, PX.jsxs)("div", {
          ref: SX,
          ...NX({
            className: aX()("tooltip-container SmallTextLight TutorialStep", iX)
          }),
          children: [hX, (0, PX.jsx)("div", {
            ...GX({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, LX.i)())
    }
    const zX = (0, nX.forwardRef)((function(XX, RX) {
      let {
        placement: CX = "right",
        children: fX,
        ...aX
      } = XX;
      const AX = eX(aX),
        oX = (0, nX.useRef)(null),
        iX = (0, nX.useRef)(null);
      QX(aX, AX, oX, iX);
      const [LX, cX] = (0, nX.useState)(null), dX = fX.ref, hX = (0, nX.useCallback)((XX => {
        iX.current = XX, cX(XX), NX(RX, XX), NX(dX, XX)
      }), [RX, dX]);
      return (0, PX.jsxs)(PX.Fragment, {
        children: [(0, nX.cloneElement)(fX, {
          ref: hX
        }), AX && (0, PX.jsx)(SX, {
          target: LX,
          placement: CX,
          boxRef: oX,
          children: (0, PX.jsx)(TX, {
            ...aX
          })
        })]
      })
    }));

    function WX(XX) {
      const RX = eX(XX),
        CX = (0, nX.useRef)(null);
      return QX(XX, RX, CX, null), RX ? (0, AX.createPortal)((0, PX.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, PX.jsx)("div", {
          ref: CX,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, PX.jsx)(TX, {
            ...XX
          })
        })
      }), (0, LX.i)()) : null
    }
  },
  40117: (XX, RX, CX) => {
    CX.d(RX, {
      e: () => AX
    });
    const fX = 4,
      aX = 12e3,
      nX = 1e3;
    class AX {
      constructor() {
        let {
          limit: XX = fX,
          windowMs: RX = aX,
          spacingMs: CX = nX,
          now: AX = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = XX, this.windowMs = RX, this.spacingMs = CX, this.now = AX
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const XX of this.priority) XX.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const XX = this.now();
        this.sent.push(XX), this.lastSentAt = XX, this.schedule(), this.notify()
      }
      addPriority(XX) {
        return this.priority.add(XX), () => {
          this.priority.delete(XX)
        }
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const XX of this.priority)
          if (XX.waiting()) return !0;
        return !1
      }
      prune() {
        const XX = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= XX;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const XX = this.now(),
          RX = this.lastSentAt + this.spacingMs,
          CX = Math.min(RX > XX ? RX : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        CX !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, CX - XX)))
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40073: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => fX
    });
    class fX {
      constructor(XX, RX, CX) {
        this.ed = XX, this.beforeOpen = RX, this.afterClose = CX, this.open = !1, this.vG = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.vG && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(XX) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(XX)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.vG = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.vG || (this.snapshot = this.buildSnapshot(), this.ed(this.snapshot))
      }
    }
  },
  40952: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => cC
    });
    var fX = CX(58);
    var aX = CX(23),
      nX = CX(2122),
      AX = CX(27),
      oX = CX(3483),
      iX = CX(1189),
      LX = CX.n(iX),
      cX = CX(1585),
      dX = CX(1275),
      hX = CX(5233),
      PX = CX(1501),
      GX = CX(1590),
      NX = CX(2124),
      eX = CX(1517),
      bX = CX(2113),
      QX = CX(2188),
      TX = CX(219);
    const uX = CX(40960),
      jX = Object.fromEntries(uX.keys().map((XX => [XX.replace(/^\.\/(.*)\.webp$/, "$1"), uX(XX)]))),
      SX = new Set;

    function zX(XX, RX) {
      const CX = RX ? XX : `${XX}-uncaught`,
        fX = (0, TX.d)(jX, CX);
      return void 0 !== fX || SX.has(CX) || (SX.add(CX), console.warn(`Containment Breach has no mugshot ${CX}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), fX
    }
    var WX = CX(1373);
    const ZX = "containmentBreach",
      JX = "Gold Coin";

    function pX(XX) {
      let {
        open: RX,
        onDismiss: CX,
        title: fX,
        className: aX,
        decor: nX,
        headerExtra: AX,
        status: oX,
        statusRefused: iX = !1,
        children: cX
      } = XX;
      const dX = `${aX}Title`;
      return (0, WX.jsx)(hX.b, {
        show: RX,
        close: CX,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, WX.jsxs)("section", {
          className: LX()("ContainmentBoardPanel", aX),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": dX,
          children: [nX && (0, WX.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: nX
          }), (0, WX.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, WX.jsx)("h2", {
              id: dX,
              className: "VisuallyHidden",
              children: fX
            }), AX, (0, WX.jsx)(GX.j, {
              onClick: CX
            })]
          }), (0, WX.jsx)("div", {
            className: "BoardBody",
            children: cX
          }), void 0 !== oX && (0, WX.jsx)("footer", {
            className: LX()("BoardStatus", {
              Refused: iX
            }),
            children: oX
          })]
        })
      })
    }

    function BX(XX) {
      let {
        itemName: RX
      } = XX;
      return (0, WX.jsx)(NX.b, {
        itemName: RX,
        amount: 0
      })
    }

    function VX(XX) {
      let {
        anomalyId: RX,
        caught: CX
      } = XX;
      const aX = (0, fX.useRef)(null);
      return (0, PX.b)(aX, !CX), (0, WX.jsx)("span", {
        ref: aX,
        className: LX()("BoardMugshot", {
          Uncaught: !CX
        }),
        children: (0, WX.jsx)("img", {
          src: zX(RX, CX),
          alt: "",
          draggable: !1
        })
      })
    }

    function MX(XX) {
      let {
        itemName: RX,
        amount: CX,
        ii: fX,
        inTile: aX = !1
      } = XX;
      return (0, WX.jsx)(eX.e, {
        delayShow: 200,
        hoverOnly: aX,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, WX.jsx)(FX, {
          itemName: RX,
          amount: CX,
          ii: fX
        }),
        children: (0, WX.jsxs)("span", {
          className: LX()("BoardChip", {
            Short: void 0 !== fX && fX < CX
          }),
          children: [(0, WX.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, WX.jsx)(BX, {
              itemName: RX
            })
          }), CX.toLocaleString()]
        })
      })
    }
    const UX = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function FX(XX) {
      var RX;
      let {
        itemName: CX,
        amount: fX,
        ii: aX
      } = XX;
      const {
        t: nX
      } = (0, dX.E)(), AX = (0, QX.g)("itemInfo", (XX => XX[CX])), {
        lore: oX,
        droppedBy: iX
      } = function(XX) {
        if ("string" !== typeof XX) return {
          lore: XX,
          droppedBy: null
        };
        const RX = UX.exec(XX);
        return null === RX ? {
          lore: XX,
          droppedBy: null
        } : {
          lore: "" === RX[1] ? void 0 : RX[1],
          droppedBy: RX[2]
        }
      }(null === AX || void 0 === AX ? void 0 : AX.description);
      return (0, WX.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, WX.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, WX.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, WX.jsx)(BX, {
              itemName: CX
            })
          }), (0, WX.jsx)(bX.e, {
            text: null !== (RX = null === AX || void 0 === AX ? void 0 : AX.displayName) && void 0 !== RX ? RX : CX,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== oX || null !== iX) && (0, WX.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== oX && (0, WX.jsx)(bX.e, {
            text: oX,
            className: "BoardChipTooltipDescription"
          }), null !== iX && (0, WX.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, WX.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: nX(`${ZX}:chipDroppedBy`)
            }), iX]
          })]
        }), void 0 !== aX && (0, WX.jsxs)("div", {
          className: LX()("BoardChipTooltipHeld", {
            Short: aX < fX
          }),
          children: [(0, WX.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: nX(`${ZX}:chipYouHave`)
          }), (0, WX.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, WX.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: aX.toLocaleString()
            }), ` / ${fX.toLocaleString()}`]
          }), (0, WX.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, WX.jsx)("span", {
              style: {
                width: (fX > 0 ? 100 * Math.min(1, aX / fX) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function xX(XX) {
      let {
        icon: RX,
        name: CX,
        selected: fX,
        locked: aX,
        className: nX,
        buttonRef: AX,
        onSelect: oX,
        children: iX
      } = XX;
      return (0, WX.jsxs)("button", {
        ref: AX,
        type: "button",
        className: LX()("BoardTile", nX, {
          Selected: fX,
          Locked: aX
        }),
        onClick: oX,
        children: [(0, WX.jsx)("span", {
          className: "BoardTileIcon",
          children: RX
        }), (0, WX.jsx)("span", {
          className: "BoardTileName",
          children: CX
        }), iX]
      })
    }

    function yX(XX) {
      let {
        icon: RX,
        name: CX,
        children: fX
      } = XX;
      return (0, WX.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, WX.jsx)("span", {
          className: "BoardDetailIcon",
          children: RX
        }), (0, WX.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, WX.jsx)("h3", {
            children: CX
          }), (0, WX.jsx)("span", {
            className: "BoardDetailStatus",
            children: fX
          })]
        })]
      })
    }

    function kX(XX) {
      let {
        coins: RX,
        children: CX
      } = XX;
      return (0, WX.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, WX.jsx)(MX, {
          itemName: JX,
          amount: RX
        }), CX]
      })
    }
    var mX = CX(40073);
    const vX = "containmentCodexView";
    class KX extends mX.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = XX => {
          this.selectedId = XX, this.emit()
        }
      }
      ld(XX) {
        this.entries = XX.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const qX = {
        codexAnyDifficulty: `${ZX}:codexNeedsAny`,
        codexNormalOnly: `${ZX}:codexNeedsNormal`,
        codexHardOnly: `${ZX}:codexNeedsHard`
      },
      lX = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      YX = {
        codexContained: `${ZX}:codexContainedBadge`,
        codexEncountered: `${ZX}:codexEncounteredBadge`,
        codexUnidentified: `${ZX}:codexUnidentifiedBadge`
      },
      DX = ["94%", "81%", "88%", "46%", "72%"];

    function IX(XX) {
      let {
        entry: RX
      } = XX;
      const {
        t: CX
      } = (0, dX.E)();
      return (0, WX.jsx)("span", {
        className: LX()("BoardBadge", lX[RX.codexEntryState]),
        children: CX(YX[RX.codexEntryState])
      })
    }

    function wX(XX) {
      const {
        t: RX
      } = (0, dX.E)();
      return "codexUnidentified" === XX.codexEntryState ? RX(`${ZX}:codexUnidentifiedName`) : XX.codexEntryName
    }

    function HX(XX) {
      let {
        entry: RX
      } = XX;
      return "codexUnidentified" === RX.codexEntryState ? (0, WX.jsx)(BX, {
        itemName: "Book"
      }) : (0, WX.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, WX.jsx)(VX, {
          anomalyId: RX.codexEntryId,
          caught: "codexContained" === RX.codexEntryState
        }), (0, WX.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function sX(XX) {
      let {
        entry: RX,
        selected: CX,
        onSelect: fX
      } = XX;
      const aX = "codexUnidentified" === RX.codexEntryState;
      return (0, WX.jsxs)(xX, {
        icon: (0, WX.jsx)(HX, {
          entry: RX
        }),
        name: wX(RX),
        selected: CX,
        locked: aX,
        className: LX()("CodexFolder", lX[RX.codexEntryState]),
        onSelect: () => {
          fX(RX.codexEntryId)
        },
        children: [!aX && (0, WX.jsx)(IX, {
          entry: RX
        }), aX && (0, WX.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function OX(XX) {
      let {
        count: RX
      } = XX;
      const CX = [];
      for (let fX = Math.min(RX, 25); fX > 0; fX -= 5) CX.push(Math.min(fX, 5));
      return (0, WX.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: CX.map(((XX, RX) => (0, WX.jsx)("span", {
          className: LX()("CodexTallyGroup", {
            Gate: 5 === XX
          }),
          children: Array.from({
            length: Math.min(XX, 4)
          }, ((XX, RX) => (0, WX.jsx)("span", {
            className: "CodexTallyMark"
          }, RX)))
        }, RX)))
      })
    }

    function gX(XX) {
      let {
        contained: RX,
        total: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)();
      return (0, WX.jsxs)("div", {
        className: "CodexProgress",
        children: [fX(`${ZX}:codexProgress`, {
          contained: String(RX),
          total: String(CX)
        }), (0, WX.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, WX.jsx)("span", {
            style: {
              width: RX / CX * 100 + "%"
            }
          })
        })]
      })
    }

    function EX(XX) {
      let {
        entry: RX,
        fileNumber: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)(), aX = "codexContained" === RX.codexEntryState;
      return (0, WX.jsx)("section", {
        className: "BoardDetail",
        children: (0, WX.jsxs)("article", {
          className: LX()("CodexDossier", lX[RX.codexEntryState]),
          children: [(0, WX.jsx)("span", {
            className: "CodexFileNumber",
            children: fX(`${ZX}:codexFileNumber`, {
              number: String(CX).padStart(3, "0")
            })
          }), (0, WX.jsx)(yX, {
            icon: (0, WX.jsx)(HX, {
              entry: RX
            }),
            name: wX(RX),
            children: (0, WX.jsx)(IX, {
              entry: RX
            })
          }), aX && (0, WX.jsxs)(WX.Fragment, {
            children: [(0, WX.jsx)("p", {
              className: "BoardDescription",
              children: RX.codexEntryLore
            }), (0, WX.jsxs)("p", {
              className: "CodexTally",
              children: [fX(`${ZX}:codexContainments`, {
                count: String(RX.codexEntryContainedCount)
              }), (0, WX.jsx)(OX, {
                count: RX.codexEntryContainedCount
              })]
            }), (0, WX.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: fX(`${ZX}:codexContainedBadge`)
            })]
          }), !aX && (0, WX.jsxs)(WX.Fragment, {
            children: [(0, WX.jsxs)("div", {
              className: "CodexRedaction",
              children: [DX.map((XX => (0, WX.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: XX
                }
              }, XX))), (0, WX.jsx)("p", {
                className: "CodexRedacted",
                children: fX(`${ZX}:codexRedacted`)
              })]
            }), "" !== RX.codexEntryHint && (0, WX.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, WX.jsx)("h4", {
                children: fX(`${ZX}:codexHintLabel`)
              }), (0, WX.jsx)("p", {
                children: RX.codexEntryHint
              })]
            }), (0, WX.jsx)("p", {
              className: "CodexClearance",
              children: fX(qX[RX.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function tX(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, cX.d)(vX, RX.getSnapshot()),
        {
          t: fX
        } = (0, dX.E)();
      if (0 === CX.entries.length) return null;
      const aX = CX.entries.find((XX => XX.codexEntryId === CX.selectedId)),
        nX = CX.entries.filter((XX => "codexContained" === XX.codexEntryState)).length,
        AX = CX.entries.map((XX => XX.codexEntryId)).sort().indexOf(aX.codexEntryId) + 1;
      return (0, WX.jsxs)(pX, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX(`${ZX}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, WX.jsx)(gX, {
          contained: nX,
          total: CX.entries.length
        }),
        children: [(0, WX.jsx)("div", {
          className: "BoardTiles",
          children: CX.entries.map((XX => (0, WX.jsx)(sX, {
            entry: XX,
            selected: XX === aX,
            onSelect: RX.select
          }, XX.codexEntryId)))
        }), (0, WX.jsx)(EX, {
          entry: aX,
          fileNumber: AX
        })]
      })
    }
    var rX = CX(395);
    class XR extends mX.d {
      constructor(XX, RX, CX, fX, aX, nX) {
        super(XX, RX, CX), this.pacer = fX, this.command = aX, this.predict = nX, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = XX => {
          this.selectedId = XX, this.emit()
        }, this.act = (XX, RX) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${XX} ${RX}`, this.rollBack)) return;
          const CX = this.predict(this.board, XX, RX);
          null !== CX && (this.board = CX.board, this.notice = CX.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = fX.subscribe((() => {
          this.emit()
        }))
      }
      ld(XX) {
        const RX = this.messageOpens(XX);
        if (RX && this.open) return this.board === this.confirmed && (this.board = XX), this.confirmed = XX, void this.emit();
        if (this.board = XX, this.confirmed = XX, this.pacer.onReply(), RX) return this.notice = null, this.selectedId = this.openingSelection(XX), void this.show();
        const CX = this.messageNotice(XX);
        null !== CX && (this.notice = CX), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function RR(XX, RX) {
      return XX.loadoutCoins >= RX.loadoutCostCoins && RX.loadoutCostParts.every((RX => function(XX, RX) {
        return CR(XX, RX).loadoutHeldPartAmount
      }(XX, RX.loadoutPartCurrency) >= RX.loadoutPartAmount))
    }

    function CR(XX, RX) {
      return XX.loadoutHeldParts.find((XX => XX.loadoutHeldPartCurrency === RX))
    }

    function fR(XX, RX) {
      return XX.loadoutSlots.find((XX => XX.loadoutSlotKind === RX))
    }

    function aR(XX) {
      return XX.loadoutPerks.filter((XX => XX.loadoutPerkEquipped)).length >= XX.loadoutMaxPerks
    }

    function nR(XX, RX, CX) {
      for (const aX of XX.loadoutSlots) {
        const fX = aX.loadoutSlotOptions.find((XX => XX.loadoutOptionId === CX));
        if (fX) return "loadoutArmour" === aX.loadoutSlotKind ? oR(XX, aX, fX, RX) : AR(XX, aX, fX, RX)
      }
      const fX = XX.loadoutPerks.find((XX => XX.loadoutPerkId === CX));
      return fX ? function(XX, RX, CX) {
        const fX = RX.loadoutPerkOwned,
          aX = RX.loadoutPerkEquipped,
          nX = RX.loadoutPerkName,
          AX = aR(XX);
        if ("loadoutUnlock" === CX) {
          if (fX || !RR(XX, RX.loadoutPerkCost)) return null;
          const CX = {
            ...RX,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !AX
          };
          return {
            board: LR(cR(XX, RX.loadoutPerkCost), CX),
            notice: dR(AX ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", nX)
          }
        }
        if ("loadoutUpgrade" === CX || !fX || "loadoutEquip" === CX === aX || !aX && AX) return null;
        return {
          board: LR(XX, {
            ...RX,
            loadoutPerkEquipped: !aX
          }),
          notice: dR(aX ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", nX)
        }
      }(XX, fX, RX) : null
    }

    function AR(XX, RX, CX, fX) {
      const aX = CX.loadoutOptionOwnedTier,
        nX = CX.loadoutOptionName;
      if ("loadoutEquip" === fX) return 0 === aX ? null : {
        board: iR(XX, RX, CX.loadoutOptionId, null),
        notice: dR("loadoutNoticeEquipped", nX)
      };
      const AX = "loadoutUnlock" === fX;
      if (AX && 0 !== aX || "loadoutUpgrade" === fX && (0 === aX || aX >= CX.loadoutOptionTiers.length) || "loadoutUnequip" === fX) return null;
      const oX = CX.loadoutOptionTiers[aX].loadoutTierCost;
      if (!RR(XX, oX)) return null;
      const iX = {
          ...CX,
          loadoutOptionOwnedTier: aX + 1
        },
        LX = AX ? CX.loadoutOptionId : RX.loadoutSlotEquippedId;
      return {
        board: iR(cR(XX, oX), RX, LX, iX),
        notice: AX ? dR("loadoutNoticeUnlocked", nX) : dR("loadoutNoticeUpgraded", nX, aX + 1)
      }
    }

    function oR(XX, RX, CX, fX) {
      const aX = CX.loadoutOptionOwnedTier > 0,
        nX = CX.loadoutOptionName;
      if ("loadoutEquip" === fX && aX) return {
        board: iR(XX, RX, CX.loadoutOptionId, null),
        notice: dR("loadoutNoticeEquipped", nX)
      };
      const AX = CX.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== fX || aX || !RR(XX, AX) ? null : {
        board: iR(cR(XX, AX), RX, CX.loadoutOptionId, {
          ...CX,
          loadoutOptionOwnedTier: 1
        }),
        notice: dR("loadoutNoticeUnlocked", nX)
      }
    }

    function iR(XX, RX, CX, fX) {
      const aX = {
        ...RX,
        loadoutSlotEquippedId: CX,
        loadoutSlotOptions: RX.loadoutSlotOptions.map((XX => null !== fX && XX.loadoutOptionId === fX.loadoutOptionId ? fX : XX))
      };
      return {
        ...XX,
        loadoutSlots: XX.loadoutSlots.map((XX => XX === RX ? aX : XX))
      }
    }

    function LR(XX, RX) {
      return {
        ...XX,
        loadoutPerks: XX.loadoutPerks.map((XX => XX.loadoutPerkId === RX.loadoutPerkId ? RX : XX))
      }
    }

    function cR(XX, RX) {
      return {
        ...XX,
        loadoutCoins: XX.loadoutCoins - RX.loadoutCostCoins,
        loadoutHeldParts: XX.loadoutHeldParts.map((XX => {
          const CX = RX.loadoutCostParts.find((RX => RX.loadoutPartCurrency === XX.loadoutHeldPartCurrency));
          return CX ? {
            ...XX,
            loadoutHeldPartAmount: XX.loadoutHeldPartAmount - CX.loadoutPartAmount
          } : XX
        }))
      }
    }

    function dR(XX, RX) {
      return {
        loadoutNoticeKey: XX,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: RX,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const hR = "containmentLoadoutView";
    class PR extends XR {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, CX, fX, "loadout", nR), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = XX => {
          this.slot = XX, this.selectedId = GR(this.board, XX), this.emit()
        }
      }
      messageOpens(XX) {
        return XX.loadoutMessageOpens
      }
      messageNotice(XX) {
        return XX.loadoutNotice
      }
      openingSelection(XX) {
        return GR(XX, this.slot)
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

    function GR(XX, RX) {
      if ("loadoutPerks" === RX) {
        var CX;
        const RX = XX.loadoutPerks;
        return (null !== (CX = RX.find((XX => XX.loadoutPerkEquipped))) && void 0 !== CX ? CX : RX[0]).loadoutPerkId
      }
      return fR(XX, RX).loadoutSlotEquippedId
    }
    const NR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var eR = CX(38341),
      bR = CX(1356);
    const QR = {
        loadoutPrimary: `${ZX}:loadoutSlotPrimary`,
        loadoutSecondary: `${ZX}:loadoutSlotSecondary`,
        loadoutOffensive: `${ZX}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ZX}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ZX}:loadoutSlotArmour`,
        loadoutPerks: `${ZX}:loadoutSlotPerks`
      },
      TR = {
        section: "right",
        UP: "bottom",
        act: "top"
      },
      uR = (0, fX.createContext)({
        step: null,
        targetRef: () => {}
      });

    function jR() {
      const {
        step: XX,
        targetRef: RX
      } = (0, fX.useContext)(uR);
      return (CX, fX) => (null === XX || void 0 === XX ? void 0 : XX.kind) === CX && XX.id === fX ? RX : void 0
    }

    function SR(XX, RX) {
      const CX = RX.loadoutTargetId;
      if ("loadoutPerks" === RX.loadoutTargetSection) {
        const RX = XX.loadoutPerks.find((XX => XX.loadoutPerkId === CX));
        return {
          name: RX.loadoutPerkName,
          owned: RX.loadoutPerkOwned,
          equipped: RX.loadoutPerkEquipped
        }
      }
      const fX = fR(XX, RX.loadoutTargetSection),
        aX = fX.loadoutSlotOptions.find((XX => XX.loadoutOptionId === CX));
      return {
        name: aX.loadoutOptionName,
        owned: aX.loadoutOptionOwnedTier > 0,
        equipped: fX.loadoutSlotEquippedId === CX
      }
    }

    function zR(XX, RX, CX, fX) {
      const [aX, nX] = XX(`${ZX}:${RX}`, {
        [CX]: "\x01"
      }).split("\x01");
      return (0, WX.jsxs)(WX.Fragment, {
        children: [aX, (0, WX.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: fX
        }), nX]
      })
    }

    function WR(XX) {
      let {
        view: RX,
        onDismiss: CX,
        children: aX
      } = XX;
      const {
        t: nX
      } = (0, dX.E)(), AX = RX.loadout, oX = RX.open ? AX.loadoutWalkthrough.map((XX => ({
        target: XX,
        info: SR(AX, XX)
      }))).find((XX => {
        let {
          info: RX
        } = XX;
        return !RX.equipped
      })) : void 0;
      let iX = null,
        LX = null;
      if (void 0 !== oX) {
        const {
          target: XX,
          info: CX
        } = oX;
        RX.slot !== XX.loadoutTargetSection ? (iX = {
          kind: "section",
          id: XX.loadoutTargetSection
        }, LX = zR(nX, "loadoutWalkthroughSection", "section", nX(QR[XX.loadoutTargetSection]))) : RX.selectedId !== XX.loadoutTargetId ? (iX = {
          kind: "UP",
          id: XX.loadoutTargetId
        }, LX = zR(nX, "loadoutWalkthroughPick", "name", CX.name)) : (iX = {
          kind: "act",
          id: XX.loadoutTargetId
        }, LX = zR(nX, CX.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", CX.name))
      }
      const cX = null === iX ? null : function(XX) {
          return `${XX.kind}:${XX.id}`
        }(iX),
        [hX, PX] = (0, fX.useState)(null),
        GX = (0, fX.useCallback)((XX => {
          PX((RX => null !== XX ? {
            key: cX,
            node: XX
          } : (null === RX || void 0 === RX ? void 0 : RX.key) === cX ? null : RX))
        }), [cX]),
        NX = null !== cX && (null === hX || void 0 === hX ? void 0 : hX.key) === cX ? hX.node : null;
      return (0, WX.jsxs)(uR.Provider, {
        value: {
          step: iX,
          targetRef: GX
        },
        children: [aX, null !== iX && null !== NX && (0, WX.jsx)(ZR, {
          target: NX,
          placement: TR[iX.kind],
          onDismiss: CX,
          children: LX
        }, cX)]
      })
    }

    function ZR(XX) {
      let {
        target: RX,
        placement: CX,
        onDismiss: aX,
        children: nX
      } = XX;
      const {
        t: AX
      } = (0, dX.E)(), oX = (0, fX.useRef)(RX);
      return oX.current = RX, (0, bR.q)("popup", oX, aX), (0, WX.jsxs)(eR.h, {
        target: RX,
        placement: CX,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, WX.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, WX.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: NR,
            alt: "",
            draggable: !1
          }), (0, WX.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: AX(`${ZX}:operatorName`)
          }), (0, WX.jsx)(GX.j, {
            onClick: aX,
            ariaLabel: AX(`${ZX}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, WX.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: nX
        })]
      })
    }
    const JR = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function pR(XX) {
      let {
        cost: RX,
        loadout: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)();
      return RX.loadoutCostCoins <= 0 && 0 === RX.loadoutCostParts.length ? (0, WX.jsx)("span", {
        className: "LoadoutCost",
        children: fX(`${ZX}:loadoutFree`)
      }) : (0, WX.jsxs)("span", {
        className: "LoadoutCost",
        children: [RX.loadoutCostCoins > 0 && (0, WX.jsx)(MX, {
          itemName: JX,
          amount: RX.loadoutCostCoins,
          ii: CX.loadoutCoins
        }), RX.loadoutCostParts.map((XX => {
          const RX = CR(CX, XX.loadoutPartCurrency);
          return (0, WX.jsx)(MX, {
            itemName: RX.loadoutHeldPartItem,
            amount: XX.loadoutPartAmount,
            ii: RX.loadoutHeldPartAmount
          }, XX.loadoutPartCurrency)
        }))]
      })
    }
    const BR = {
      loadoutStatFireRate: `${ZX}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ZX}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ZX}:loadoutUnitSeconds`
    };

    function VR(XX) {
      return "loadoutStatPotency" === XX.loadoutStatKind ? (0, rX.bb)(XX.loadoutStatValue) : String(XX.loadoutStatValue)
    }

    function MR(XX) {
      var RX;
      let {
        option: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)(), aX = CX.loadoutOptionTiers, nX = null === (RX = aX[0]) || void 0 === RX ? void 0 : RX.loadoutTierStats.map((XX => XX.loadoutStatKind));
      if (!nX || 0 === nX.length) return null;
      const AX = CX.loadoutOptionOwnedTier,
        oX = (XX, RX) => {
          var CX;
          return null === (CX = aX[XX]) || void 0 === CX ? void 0 : CX.loadoutTierStats.find((XX => XX.loadoutStatKind === RX))
        };
      return (0, WX.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, WX.jsx)("thead", {
          children: (0, WX.jsxs)("tr", {
            children: [(0, WX.jsx)("th", {}), aX.map(((XX, RX) => (0, WX.jsx)("th", {
              className: LX()({
                Current: RX + 1 === AX,
                Next: RX === AX
              }),
              children: fX(`${ZX}:loadoutTier`, {
                tier: (0, rX.bb)(RX + 1)
              })
            }, RX)))]
          })
        }), (0, WX.jsx)("tbody", {
          children: nX.map((XX => {
            const RX = BR[XX];
            return (0, WX.jsxs)("tr", {
              children: [(0, WX.jsxs)("th", {
                scope: "row",
                children: [fX(`${ZX}:${XX}`), RX && (0, WX.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: fX(RX)
                })]
              }), aX.map(((RX, CX) => {
                const fX = oX(CX, XX),
                  aX = CX > 0 ? oX(CX - 1, XX) : void 0,
                  nX = fX && aX ? fX.loadoutStatValue - aX.loadoutStatValue : 0,
                  iX = JR.has(XX) ? nX < 0 : nX > 0,
                  cX = CX === AX;
                return (0, WX.jsxs)("td", {
                  className: LX()({
                    Current: CX + 1 === AX,
                    Next: cX,
                    Gain: iX,
                    Owned: CX < AX
                  }),
                  children: [cX && iX && (0, WX.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: nX < 0 ? "\u25bc" : "\u25b2"
                  }), fX ? VR(fX) : "-"]
                }, CX)
              }))]
            }, XX)
          }))
        })]
      })
    }

    function UR(XX) {
      let {
        view: RX,
        controller: CX,
        slot: fX,
        option: aX
      } = XX;
      const {
        t: nX
      } = (0, dX.E)(), AX = RX.loadout, oX = aX.loadoutOptionOwnedTier, iX = aX.loadoutOptionTiers.length, LX = fX.loadoutSlotEquippedId === aX.loadoutOptionId, cX = oX < iX ? aX.loadoutOptionTiers[oX].loadoutTierCost : null, hX = null !== cX && RR(AX, cX), PX = aX.loadoutOptionId, NX = jR();
      return (0, WX.jsxs)(WX.Fragment, {
        children: [(0, WX.jsx)(xR, {
          icon: aX.loadoutOptionIcon,
          name: aX.loadoutOptionName,
          status: 0 === oX ? nX(`${ZX}:loadoutLocked`) : iX > 1 ? nX(`${ZX}:loadoutTier`, {
            tier: (0, rX.bb)(oX)
          }) : null,
          locked: 0 === oX,
          equipped: LX
        }), (0, WX.jsx)("p", {
          className: "BoardDescription",
          children: aX.loadoutOptionDescription
        }), (0, WX.jsx)(MR, {
          option: aX
        }), (0, WX.jsxs)("div", {
          ref: NX("act", PX),
          className: "BoardActions",
          children: [null !== cX && (0, WX.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, WX.jsx)(pR, {
              cost: cX,
              loadout: AX
            }), (0, WX.jsx)(GX.n, {
              disabled: !hX || RX.pending,
              onClick: () => {
                CX.act(0 === oX ? "loadoutUnlock" : "loadoutUpgrade", PX)
              },
              children: 0 === oX ? nX(`${ZX}:loadoutUnlock`) : nX(`${ZX}:loadoutUpgrade`, {
                tier: (0, rX.bb)(oX + 1)
              })
            })]
          }), null === cX && iX > 1 && (0, WX.jsx)("span", {
            className: "BoardHint",
            children: nX(`${ZX}:loadoutMaxed`)
          }), oX > 0 && !LX && (0, WX.jsx)(GX.d, {
            disabled: RX.pending,
            onClick: () => {
              CX.act("loadoutEquip", PX)
            },
            children: nX(`${ZX}:loadoutEquip`)
          })]
        })]
      })
    }

    function FR(XX) {
      let {
        view: RX,
        controller: CX,
        perk: fX
      } = XX;
      const {
        t: aX
      } = (0, dX.E)(), nX = RX.loadout, AX = aR(nX), oX = fX.loadoutPerkId, iX = jR();
      return (0, WX.jsxs)(WX.Fragment, {
        children: [(0, WX.jsx)(xR, {
          icon: fX.loadoutPerkIcon,
          name: fX.loadoutPerkName,
          status: fX.loadoutPerkOwned ? null : aX(`${ZX}:loadoutLocked`),
          locked: !fX.loadoutPerkOwned,
          equipped: fX.loadoutPerkEquipped
        }), (0, WX.jsx)("p", {
          className: "BoardDescription",
          children: fX.loadoutPerkDescription
        }), (0, WX.jsxs)("div", {
          ref: iX("act", oX),
          className: "BoardActions",
          children: [!fX.loadoutPerkOwned && (0, WX.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, WX.jsx)(pR, {
              cost: fX.loadoutPerkCost,
              loadout: nX
            }), (0, WX.jsx)(GX.n, {
              disabled: !RR(nX, fX.loadoutPerkCost) || RX.pending,
              onClick: () => {
                CX.act("loadoutUnlock", oX)
              },
              children: aX(`${ZX}:loadoutUnlock`)
            })]
          }), fX.loadoutPerkOwned && !fX.loadoutPerkEquipped && (0, WX.jsx)(GX.d, {
            disabled: AX || RX.pending,
            onClick: () => {
              CX.act("loadoutEquip", oX)
            },
            children: aX(`${ZX}:loadoutEquip`)
          }), fX.loadoutPerkOwned && !fX.loadoutPerkEquipped && AX && (0, WX.jsx)("span", {
            className: "BoardHint",
            children: aX(`${ZX}:loadoutSocketsFullHint`)
          }), fX.loadoutPerkEquipped && (0, WX.jsx)(GX.R, {
            disabled: RX.pending,
            onClick: () => {
              CX.act("loadoutUnequip", oX)
            },
            children: aX(`${ZX}:loadoutUnequip`)
          })]
        })]
      })
    }

    function xR(XX) {
      let {
        icon: RX,
        name: CX,
        status: fX,
        locked: aX,
        equipped: nX
      } = XX;
      const {
        t: AX
      } = (0, dX.E)();
      return (0, WX.jsxs)(yX, {
        icon: (0, WX.jsx)(BX, {
          itemName: RX
        }),
        name: CX,
        children: [null !== fX && (0, WX.jsx)("span", {
          className: LX()("LoadoutStatusText", {
            Locked: aX
          }),
          children: fX
        }), nX && (0, WX.jsx)("span", {
          className: "BoardBadge",
          children: AX(`${ZX}:loadoutEquippedBadge`)
        })]
      })
    }

    function yR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const fX = RX.loadout;
      if ("loadoutPerks" === RX.slot) {
        const XX = fX.loadoutPerks.find((XX => XX.loadoutPerkId === RX.selectedId));
        return (0, WX.jsx)("section", {
          className: "BoardDetail",
          children: XX && (0, WX.jsx)(FR, {
            view: RX,
            controller: CX,
            perk: XX
          })
        })
      }
      const aX = fR(fX, RX.slot),
        nX = aX.loadoutSlotOptions.find((XX => XX.loadoutOptionId === RX.selectedId));
      return (0, WX.jsx)("section", {
        className: "BoardDetail",
        children: nX && (0, WX.jsx)(UR, {
          view: RX,
          controller: CX,
          slot: aX,
          option: nX
        })
      })
    }

    function kR(XX) {
      let {
        owned: RX,
        total: CX
      } = XX;
      return CX <= 1 ? null : (0, WX.jsx)("span", {
        className: "LoadoutPips",
        children: Array.from({
          length: CX
        }, ((XX, CX) => (0, WX.jsx)("span", {
          className: LX()("LoadoutPip", {
            Filled: CX < RX
          })
        }, CX)))
      })
    }

    function mR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)(), aX = RX.loadout, nX = jR();
      return (0, WX.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": fX(`${ZX}:loadoutKit`),
        children: [aX.loadoutSlots.map((XX => {
          const aX = XX.loadoutSlotOptions.find((RX => RX.loadoutOptionId === XX.loadoutSlotEquippedId));
          return (0, WX.jsxs)("button", {
            ref: nX("section", XX.loadoutSlotKind),
            type: "button",
            className: LX()("LoadoutKitSlot", {
              Selected: RX.slot === XX.loadoutSlotKind
            }),
            onClick: () => {
              CX.selectSlot(XX.loadoutSlotKind)
            },
            children: [(0, WX.jsx)("span", {
              className: "LoadoutKitIcon",
              children: aX && (0, WX.jsx)(BX, {
                itemName: aX.loadoutOptionIcon
              })
            }), (0, WX.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, WX.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, WX.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: fX(QR[XX.loadoutSlotKind])
                }), aX && (0, WX.jsx)(kR, {
                  owned: aX.loadoutOptionOwnedTier,
                  total: aX.loadoutOptionTiers.length
                })]
              }), (0, WX.jsx)("span", {
                className: "LoadoutKitName",
                children: null === aX || void 0 === aX ? void 0 : aX.loadoutOptionName
              })]
            })]
          }, XX.loadoutSlotKind)
        })), (0, WX.jsx)(vR, {
          view: RX,
          controller: CX
        })]
      })
    }

    function vR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const {
        t: fX
      } = (0, dX.E)(), aX = RX.loadout, nX = aX.loadoutPerks.filter((XX => XX.loadoutPerkEquipped)), AX = jR();
      return (0, WX.jsxs)("button", {
        ref: AX("section", "loadoutPerks"),
        type: "button",
        className: LX()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === RX.slot
        }),
        onClick: () => {
          CX.selectSlot("loadoutPerks")
        },
        children: [(0, WX.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, WX.jsx)("span", {
            className: "LoadoutKitLabel",
            children: fX(QR.loadoutPerks)
          }), (0, WX.jsx)("span", {
            className: "LoadoutPerkCount",
            children: fX(`${ZX}:loadoutPerkCount`, {
              equipped: String(nX.length),
              max: String(aX.loadoutMaxPerks)
            })
          })]
        }), (0, WX.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: aX.loadoutMaxPerks
          }, ((XX, RX) => {
            const CX = nX[RX];
            return (0, WX.jsxs)("span", {
              className: LX()("LoadoutSocket", {
                Filled: CX,
                Empty: !CX
              }),
              children: [(0, WX.jsx)("span", {
                className: "LoadoutSocketWell",
                children: CX && (0, WX.jsx)(BX, {
                  itemName: CX.loadoutPerkIcon
                })
              }), (0, WX.jsx)("span", {
                className: "LoadoutSocketName",
                children: CX ? CX.loadoutPerkName : fX(`${ZX}:loadoutPerkSocketEmpty`)
              })]
            }, RX)
          }))
        })]
      })
    }

    function KR(XX) {
      let {
        icon: RX,
        name: CX,
        selected: fX,
        equipped: aX,
        locked: nX,
        ownedTier: AX,
        tiers: oX,
        buttonRef: iX,
        onSelect: LX
      } = XX;
      const {
        t: cX
      } = (0, dX.E)();
      return (0, WX.jsxs)(xX, {
        icon: (0, WX.jsx)(BX, {
          itemName: RX
        }),
        name: CX,
        selected: fX,
        locked: nX,
        buttonRef: iX,
        onSelect: LX,
        children: [aX && (0, WX.jsx)("span", {
          className: "BoardBadge",
          children: cX(`${ZX}:loadoutEquippedBadge`)
        }), nX && (0, WX.jsx)("span", {
          className: "BoardBadge Muted",
          children: cX(`${ZX}:loadoutLocked`)
        }), !nX && (0, WX.jsx)(kR, {
          owned: AX,
          total: oX
        })]
      })
    }

    function qR(XX) {
      let {
        view: RX,
        controller: CX
      } = XX;
      const fX = RX.loadout,
        aX = jR();
      if ("loadoutPerks" === RX.slot) return (0, WX.jsx)("div", {
        className: "BoardTiles",
        children: fX.loadoutPerks.map((XX => (0, WX.jsx)(KR, {
          icon: XX.loadoutPerkIcon,
          name: XX.loadoutPerkName,
          selected: RX.selectedId === XX.loadoutPerkId,
          equipped: XX.loadoutPerkEquipped,
          locked: !XX.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: aX("UP", XX.loadoutPerkId),
          onSelect: () => {
            CX.select(XX.loadoutPerkId)
          }
        }, XX.loadoutPerkId)))
      });
      const nX = fR(fX, RX.slot);
      return (0, WX.jsx)("div", {
        className: "BoardTiles",
        children: nX.loadoutSlotOptions.map((XX => (0, WX.jsx)(KR, {
          icon: XX.loadoutOptionIcon,
          name: XX.loadoutOptionName,
          selected: RX.selectedId === XX.loadoutOptionId,
          equipped: nX.loadoutSlotEquippedId === XX.loadoutOptionId,
          locked: 0 === XX.loadoutOptionOwnedTier,
          ownedTier: XX.loadoutOptionOwnedTier,
          tiers: XX.loadoutOptionTiers.length,
          buttonRef: aX("UP", XX.loadoutOptionId),
          onSelect: () => {
            CX.select(XX.loadoutOptionId)
          }
        }, XX.loadoutOptionId)))
      })
    }

    function lR(XX) {
      let {
        loadout: RX
      } = XX;
      return (0, WX.jsx)(kX, {
        coins: RX.loadoutCoins,
        children: RX.loadoutHeldParts.filter((XX => XX.loadoutHeldPartAmount > 0)).map((XX => (0, WX.jsx)(MX, {
          itemName: XX.loadoutHeldPartItem,
          amount: XX.loadoutHeldPartAmount
        }, XX.loadoutHeldPartCurrency)))
      })
    }

    function YR(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, cX.d)(hR, RX.getSnapshot()),
        {
          t: fX
        } = (0, dX.E)();
      if (null === CX.loadout) return null;
      const aX = CX.notice;
      return (0, WX.jsx)(WR, {
        view: CX,
        onDismiss: RX.dismiss,
        children: (0, WX.jsxs)(pX, {
          open: CX.open,
          onDismiss: RX.dismiss,
          title: fX(`${ZX}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, WX.jsx)(lR, {
            loadout: CX.loadout
          }),
          statusRefused: null === aX || void 0 === aX ? void 0 : aX.loadoutNoticeRefused,
          status: (0, WX.jsxs)(WX.Fragment, {
            children: [(0, WX.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: fX(`${ZX}:loadoutRadioBadge`)
            }), null !== aX && fX(`${ZX}:${aX.loadoutNoticeKey}`, {
              name: aX.loadoutNoticeName,
              tier: (0, rX.bb)(aX.loadoutNoticeTier),
              max: String(CX.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, WX.jsx)(mR, {
            view: CX,
            controller: RX
          }), (0, WX.jsx)(qR, {
            view: CX,
            controller: RX
          }), (0, WX.jsx)(yR, {
            view: CX,
            controller: RX
          })]
        })
      })
    }

    function DR(XX, RX, CX) {
      const fX = XX.locatorEntries.find((XX => XX.locatorEntryId === CX));
      if (!fX) return null;
      const aX = fX.locatorEntryName;
      if ("locatorDisarm" === RX) return fX.locatorEntryArmed ? {
        board: IR(XX, null),
        notice: wR("locatorNoticeDisarmed", aX)
      } : null;
      if ("locatorArm" === RX) return fX.locatorEntryOwned && !fX.locatorEntryArmed ? {
        board: IR(XX, CX),
        notice: wR("locatorNoticeArmed", aX)
      } : null;
      if (fX.locatorEntryOwned || XX.locatorCoins < fX.locatorEntryPrice) return null;
      const nX = IR({
        ...XX,
        locatorCoins: XX.locatorCoins - fX.locatorEntryPrice
      }, CX);
      return {
        board: {
          ...nX,
          locatorEntries: nX.locatorEntries.map((XX => XX.locatorEntryId === CX ? {
            ...XX,
            locatorEntryOwned: !0
          } : XX))
        },
        notice: wR("locatorNoticeBought", aX)
      }
    }

    function IR(XX, RX) {
      return {
        ...XX,
        locatorEntries: XX.locatorEntries.map((XX => {
          const CX = XX.locatorEntryId === RX;
          return XX.locatorEntryArmed === CX ? XX : {
            ...XX,
            locatorEntryArmed: CX
          }
        }))
      }
    }

    function wR(XX, RX) {
      return {
        locatorNoticeKey: XX,
        locatorNoticeRefused: !1,
        locatorNoticeName: RX
      }
    }
    const HR = "containmentLocatorView";
    class sR extends XR {
      constructor(XX, RX, CX, fX) {
        super(XX, RX, CX, fX, "locator", DR), this.snapshot = this.buildSnapshot()
      }
      messageOpens(XX) {
        return XX.locatorMessageOpens
      }
      messageNotice(XX) {
        return XX.locatorNotice
      }
      openingSelection(XX) {
        var RX;
        const CX = XX.locatorEntries;
        return (null !== (RX = CX.find((XX => XX.locatorEntryArmed))) && void 0 !== RX ? RX : CX[0]).locatorEntryId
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
    const OR = {
        locatorContained: `${ZX}:locatorFlavourContained`,
        locatorEncountered: `${ZX}:locatorFlavourEncountered`,
        locatorUnseen: `${ZX}:locatorFlavourUnseen`
      },
      gR = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ZX}:locatorAttunedNormal`,
        codexHardOnly: `${ZX}:locatorAttunedHard`
      };

    function ER() {
      return (0, WX.jsx)(WX.Fragment, {
        children: Array.from({
          length: 5
        }, ((XX, RX) => (0, WX.jsx)("span", {
          className: "LocatorFly",
          children: (0, WX.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, RX)))
      })
    }

    function tR(XX) {
      let {
        entry: RX
      } = XX;
      const {
        t: CX
      } = (0, dX.E)();
      return RX.locatorEntryArmed ? (0, WX.jsx)("span", {
        className: "BoardBadge Armed",
        children: CX(`${ZX}:locatorArmedBadge`)
      }) : RX.locatorEntryOwned ? (0, WX.jsx)("span", {
        className: "BoardBadge",
        children: CX(`${ZX}:locatorOwnedBadge`)
      }) : null
    }

    function rR(XX) {
      let {
        entry: RX,
        coins: CX,
        inTile: fX = !1
      } = XX;
      return (0, WX.jsx)(MX, {
        itemName: JX,
        amount: RX.locatorEntryPrice,
        ii: CX,
        inTile: fX
      })
    }

    function XC(XX) {
      let {
        view: RX,
        controller: CX,
        entry: fX
      } = XX;
      const {
        t: aX
      } = (0, dX.E)(), nX = fX.locatorEntryId, AX = RX.locators.locatorEntries.find((XX => XX.locatorEntryArmed && XX !== fX));
      return (0, WX.jsxs)("div", {
        className: "BoardActions",
        children: [fX.locatorEntryArmed && (0, WX.jsx)(GX.R, {
          disabled: RX.pending,
          onClick: () => {
            CX.act("locatorDisarm", nX)
          },
          children: aX(`${ZX}:locatorDisarm`)
        }), fX.locatorEntryOwned && !fX.locatorEntryArmed && (0, WX.jsx)(GX.d, {
          disabled: RX.pending,
          onClick: () => {
            CX.act("locatorArm", nX)
          },
          children: aX(`${ZX}:locatorArm`)
        }), !fX.locatorEntryOwned && (0, WX.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, WX.jsx)(rR, {
            entry: fX,
            coins: RX.locators.locatorCoins
          }), (0, WX.jsx)(GX.n, {
            disabled: RX.locators.locatorCoins < fX.locatorEntryPrice || RX.pending,
            onClick: () => {
              CX.act("locatorBuy", nX)
            },
            children: aX(`${ZX}:locatorBuy`)
          })]
        }), AX && !fX.locatorEntryArmed && (0, WX.jsx)("span", {
          className: "BoardHint",
          children: aX(`${ZX}:locatorReplacesHint`, {
            name: AX.locatorEntryName
          })
        })]
      })
    }

    function RC(XX) {
      let {
        entry: RX
      } = XX;
      return "locatorUnseen" === RX.locatorEntryStanding ? (0, WX.jsx)(BX, {
        itemName: "Compass"
      }) : (0, WX.jsx)(VX, {
        anomalyId: RX.locatorEntryId,
        caught: "locatorContained" === RX.locatorEntryStanding
      })
    }

    function CC(XX) {
      let {
        view: RX,
        controller: CX,
        entry: fX
      } = XX;
      const {
        t: aX
      } = (0, dX.E)(), nX = gR[fX.locatorEntryDifficulty];
      return (0, WX.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, WX.jsxs)("div", {
          className: LX()("LocatorLabel", {
            Armed: fX.locatorEntryArmed
          }),
          children: [(0, WX.jsx)(yX, {
            icon: (0, WX.jsx)(RC, {
              entry: fX
            }),
            name: aX(`${ZX}:locatorName`, {
              name: fX.locatorEntryName
            }),
            children: (0, WX.jsx)(tR, {
              entry: fX
            })
          }), (0, WX.jsx)("p", {
            className: "BoardDescription",
            children: aX(fX.locatorEntryArmed ? `${ZX}:locatorFlavourArmed` : OR[fX.locatorEntryStanding])
          }), null !== nX && (0, WX.jsx)("p", {
            className: "LocatorAttuned",
            children: aX(nX)
          }), (0, WX.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: aX(`${ZX}:locatorUsage`)
          })]
        }), (0, WX.jsx)(XC, {
          view: RX,
          controller: CX,
          entry: fX
        })]
      })
    }

    function fC(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, cX.d)(HR, RX.getSnapshot()),
        {
          t: fX
        } = (0, dX.E)(),
        aX = CX.locators;
      if (null === aX) return null;
      const nX = aX.locatorEntries.find((XX => XX.locatorEntryId === CX.selectedId)),
        AX = CX.notice;
      return (0, WX.jsxs)(pX, {
        open: CX.open,
        onDismiss: RX.dismiss,
        title: fX(`${ZX}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, WX.jsx)(ER, {}),
        headerExtra: (0, WX.jsx)(kX, {
          coins: aX.locatorCoins
        }),
        statusRefused: null === AX || void 0 === AX ? void 0 : AX.locatorNoticeRefused,
        status: (0, WX.jsxs)(WX.Fragment, {
          children: [(0, WX.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: fX(`${ZX}:locatorKeeperName`)
          }), null !== AX && fX(`${ZX}:${AX.locatorNoticeKey}`, {
            name: AX.locatorNoticeName
          })]
        }),
        children: [(0, WX.jsx)("div", {
          className: "BoardTiles",
          children: aX.locatorEntries.map((XX => (0, WX.jsxs)(xX, {
            icon: (0, WX.jsx)(RC, {
              entry: XX
            }),
            name: XX.locatorEntryName,
            selected: XX === nX,
            locked: !1,
            className: LX()("LocatorTag", {
              Armed: XX.locatorEntryArmed
            }),
            onSelect: () => {
              RX.select(XX.locatorEntryId)
            },
            children: [(0, WX.jsx)(tR, {
              entry: XX
            }), !XX.locatorEntryOwned && (0, WX.jsx)(rR, {
              entry: XX,
              coins: aX.locatorCoins,
              inTile: !0
            })]
          }, XX.locatorEntryId)))
        }), (0, WX.jsx)(CC, {
          view: CX,
          controller: RX,
          entry: nX
        })]
      })
    }

    function aC(XX) {
      let {
        loadout: RX,
        codex: CX,
        locator: fX
      } = XX;
      return (0, WX.jsxs)(WX.Fragment, {
        children: [(0, WX.jsx)(YR, {
          controller: RX
        }), (0, WX.jsx)(tX, {
          controller: CX
        }), (0, WX.jsx)(fC, {
          controller: fX
        })]
      })
    }
    var nC = CX(40117);
    class AC {
      constructor(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = XX, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new nC.e({
          spacingMs: 0,
          now: RX
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(XX, RX) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, RX(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(XX), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(XX) {
        return this.listeners.add(XX), () => {
          this.listeners.delete(XX)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const XX of this.listeners) XX()
      }
    }
    var oC = CX(40102);
    const iC = new Map([
      ["npc_general", NR],
      ["npc_tentacle_guy", oC]
    ]);

    function LC(XX) {
      const RX = iC.get(XX);
      if (void 0 === RX) return null;
      const CX = document.createElement("img");
      return CX.src = RX, CX.alt = "", CX.draggable = !1, CX.style.imageRendering = "pixelated", CX
    }
    const cC = function() {
      let XX, RX = !1,
        CX = null,
        iX = null;
      const LX = [],
        cX = XX => {
          for (const RX of LX) RX !== XX && RX.close();
          (0, oX.x)()
        },
        dX = XX => {
          XX && (0, oX.i)()
        },
        hX = new AC((RX => {
          XX.sendCommand(RX)
        })),
        PX = new PR((XX => {
          AX.j.ed(hR, XX, !0)
        }), cX, dX, hX),
        GX = new KX((XX => {
          AX.j.ed(vX, XX, !0)
        }), cX, dX),
        NX = new sR((XX => {
          AX.j.ed(HR, XX, !0)
        }), cX, dX, hX);
      LX.push(PX, GX, NX);
      return {
        onCreate: RX => {
          XX = RX, CX = (0, oX.J)(null, {
            content: (0, fX.createElement)(aC, {
              loadout: PX,
              codex: GX,
              locator: NX
            }),
            onClose: () => {
              for (const XX of LX) XX.close()
            }
          }), iX = (0, nX.d)(LC)
        },
        onReceivedMessageFromServer: (XX, RX) => {
          "containmentLoadout" === XX ? PX.ld(RX) : "containmentLoadoutClose" === XX ? PX.isOpen() && (PX.close(), (0, oX.h)()) : "containmentCodex" === XX ? GX.ld(RX) : "containmentLocator" === XX && NX.ld(RX)
        },
        Id: () => {
          RX || aX.d.get("loadingOverlayVisible") || (RX = !0, XX.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var XX, RX;
          null === (XX = CX) || void 0 === XX || XX(), CX = null, null === (RX = iX) || void 0 === RX || RX(), iX = null;
          for (const CX of LX) CX.dispose();
          hX.dispose()
        }
      }
    }
  },
  38349: (XX, RX, CX) => {
    CX.d(RX, {
      D: () => kX,
      H: () => mX,
      K: () => xX,
      L: () => vX,
      c: () => iX,
      g: () => BX,
      k: () => oX,
      n: () => FX,
      p: () => JX,
      r: () => SX,
      t: () => UX,
      u: () => MX,
      y: () => ZX,
      z: () => yX
    });
    var fX = CX(34);
    const aX = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      nX = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      AX = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      oX = nX.filter((XX => "docsButton" !== XX)),
      iX = AX.filter((XX => "aiHelperButton" !== XX)),
      LX = "codeEditorTutorials",
      cX = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      dX = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hX = null,
      PX = null;
    const GX = new Set,
      NX = new Set;
    let eX = null;
    const bX = new Set,
      QX = new Set;

    function TX() {
      QX.forEach((XX => {
        XX()
      }))
    }

    function uX() {
      if (!hX) {
        const XX = fX.k.getItem(LX);
        hX = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof XX && null !== XX ? XX : {}
        }
      }
      return hX
    }

    function jX(XX) {
      const RX = uX();
      RX[XX] || (hX = {
        ...RX,
        [XX]: !0
      }, fX.k.setItem(LX, hX))
    }

    function SX(XX) {
      return "docsOverview" === XX ? nX : "aiHelperOverview" === XX ? AX : PX ? aX[PX] : []
    }

    function zX(XX) {
      return ("worldCodeButton" !== XX || !uX().worldCodeIntroShown) && !bX.has(XX)
    }

    function WX(XX) {
      var RX;
      return (null === (RX = eX) || void 0 === RX ? void 0 : RX.name) === XX ? eX.stepsDone : GX
    }

    function ZX(XX, RX) {
      if (! function(XX) {
          return eX ? eX.name === XX : "welcome" === XX
        }(XX) || !zX(RX) || WX(XX).has(RX)) return !1;
      if (eX) return !0;
      const CX = cX[RX];
      return CX ? !uX()[CX] || NX.has(RX) : !uX()[dX[XX]]
    }

    function JX(XX) {
      var RX;
      return null !== (RX = SX(XX).find((RX => ZX(XX, RX)))) && void 0 !== RX ? RX : null
    }

    function pX(XX) {
      var RX;
      jX(dX[XX]), (null === (RX = eX) || void 0 === RX ? void 0 : RX.name) === XX && (eX = null)
    }

    function BX(XX) {
      const RX = (eX ? [eX.name] : ["welcome", "docsOverview"]).find((RX => JX(RX) === XX));
      if (!RX) return;
      WX(RX).add(XX);
      const CX = cX[XX];
      CX && (jX(CX), eX || NX.add(XX)), null === JX(RX) && pX(RX), TX()
    }

    function VX(XX, RX) {
      const CX = SX(XX),
        fX = WX(XX);
      for (let aX = CX.indexOf(RX) - 1; aX >= 0; aX--)
        if (fX.has(CX[aX]) && zX(CX[aX])) return CX[aX];
      return null
    }

    function MX(XX, RX) {
      return null !== VX(XX, RX)
    }

    function UX(XX, RX) {
      const CX = VX(XX, RX);
      CX && (WX(XX).delete(CX), TX())
    }

    function FX(XX) {
      pX(XX), "welcome" === XX && SX("welcome").forEach((XX => {
        const RX = cX[XX];
        RX && jX(RX)
      })), TX()
    }

    function xX(XX) {
      eX = {
        name: XX,
        stepsDone: new Set
      }, TX()
    }

    function yX() {
      (eX || 0 !== GX.size || 0 !== NX.size) && (eX = null, GX.clear(), NX.clear(), TX())
    }

    function kX(XX, RX) {
      const CX = RX ? XX : PX === XX ? null : PX;
      CX !== PX && (PX = CX, TX())
    }

    function mX(XX, RX) {
      bX.has(XX) === RX && (RX ? bX.delete(XX) : bX.add(XX), TX())
    }

    function vX(XX) {
      return QX.add(XX), () => {
        QX.delete(XX)
      }
    }
  },
  40960: (XX, RX, CX) => {
    var fX = {
      "./breach-zero-uncaught.webp": 40968,
      "./breach-zero.webp": 40972,
      "./brood-father-uncaught.webp": 40978,
      "./brood-father.webp": 40986,
      "./carousel-uncaught.webp": 40991,
      "./carousel.webp": 40996,
      "./deadlock-uncaught.webp": 41004,
      "./deadlock.webp": 41009,
      "./doom-warlord-uncaught.webp": 41015,
      "./doom-warlord.webp": 41023,
      "./frost-revenant-uncaught.webp": 41030,
      "./frost-revenant.webp": 41036,
      "./hollow-choir-uncaught.webp": 41041,
      "./hollow-choir.webp": 41048,
      "./magma-warden-uncaught.webp": 41052,
      "./magma-warden.webp": 41058,
      "./patient-zero-uncaught.webp": 41060,
      "./patient-zero.webp": 41062,
      "./siege-engine-uncaught.webp": 41070,
      "./siege-engine.webp": 41079,
      "./warp-stalker-uncaught.webp": 41081,
      "./warp-stalker.webp": 41083
    };

    function aX(XX) {
      var RX = nX(XX);
      return CX(RX)
    }

    function nX(XX) {
      if (!CX.o(fX, XX)) {
        var RX = new Error("Cannot find module '" + XX + "'");
        throw RX.code = "MODULE_NOT_FOUND", RX
      }
      return fX[XX]
    }
    aX.keys = function() {
      return Object.keys(fX)
    }, aX.resolve = nX, XX.exports = aX, aX.id = 40960
  },
  40968: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  40972: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  40978: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  40986: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  40991: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  40996: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  41004: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  41009: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41015: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41023: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41030: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41036: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41041: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41048: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41052: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41058: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41060: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41062: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41070: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41079: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41081: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41083: (XX, RX, CX) => {
    XX.exports = CX.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  40102: XX => {
    XX.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);