export const id = 15;
export const ids = [15];
export const modules = {
  41451: (CC, DC, lC) => {
    var oC = {
      "./breach-zero-uncaught.webp": 41457,
      "./breach-zero.webp": 41464,
      "./brood-father-uncaught.webp": 41469,
      "./brood-father.webp": 41476,
      "./carousel-uncaught.webp": 41479,
      "./carousel.webp": 41488,
      "./deadlock-uncaught.webp": 41494,
      "./deadlock.webp": 41497,
      "./doom-warlord-uncaught.webp": 41506,
      "./doom-warlord.webp": 41514,
      "./frost-revenant-uncaught.webp": 41517,
      "./frost-revenant.webp": 41525,
      "./hollow-choir-uncaught.webp": 41534,
      "./hollow-choir.webp": 41540,
      "./magma-warden-uncaught.webp": 41546,
      "./magma-warden.webp": 41551,
      "./patient-zero-uncaught.webp": 41558,
      "./patient-zero.webp": 41565,
      "./siege-engine-uncaught.webp": 41574,
      "./siege-engine.webp": 41576,
      "./warp-stalker-uncaught.webp": 41582,
      "./warp-stalker.webp": 41586
    };

    function aC(CC) {
      var DC = PC(CC);
      return lC(DC)
    }

    function PC(CC) {
      if (!lC.o(oC, CC)) {
        var DC = new Error("Cannot find module '" + CC + "'");
        throw DC.code = "MODULE_NOT_FOUND", DC
      }
      return oC[CC]
    }
    aC.keys = function() {
      return Object.keys(oC)
    }, aC.resolve = PC, CC.exports = aC, aC.id = 41451
  },
  38939: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => uC,
      e: () => nC,
      i: () => wC,
      k: () => QC
    });
    var oC = lC(1214),
      aC = lC.n(oC),
      PC = lC(81),
      AC = lC(100),
      KC = lC(1627),
      LC = lC(1700),
      vC = lC(1621),
      bC = lC(1413),
      cC = lC(1312),
      hC = lC(38943),
      kC = lC(1431);

    function QC(CC) {
      const [DC, lC] = (0, PC.useState)((() => (0, hC.j)(CC)));
      return (0, PC.useEffect)((() => (lC((0, hC.j)(CC)), (0, hC.J)((() => {
        lC((0, hC.j)(CC))
      })))), [CC]), DC
    }

    function rC(CC, DC) {
      "function" === typeof CC ? CC(DC) : CC && (CC.current = DC)
    }

    function yC(CC) {
      let {
        tutorial: DC,
        step: lC,
        enabled: oC = !0
      } = CC;
      const aC = QC(DC);
      return oC && aC === lC
    }

    function iC(CC, DC) {
      const lC = (0, hC.m)(CC),
        oC = lC.indexOf(DC);
      return !lC.slice(oC + 1).some((DC => (0, hC.u)(CC, DC)))
    }

    function XC(CC, DC, lC, oC) {
      let {
        tutorial: aC,
        step: PC,
        waitForClick: AC = !1,
        onPrevious: KC
      } = CC;
      const LC = DC && (0, hC.r)(aC, PC),
        vC = DC && !iC(aC, PC),
        cC = AC ? oC : lC;
      let kC = null;
      LC ? kC = () => {
        null === KC || void 0 === KC || KC(), (0, hC.n)(aC, PC)
      } : vC && (kC = () => {
        (0, hC.h)(aC)
      }), (0, bC.r)("popup", null !== cC && void 0 !== cC ? cC : lC, kC, DC && null !== cC, null, LC ? void 0 : "controller:menusSkipTutorial")
    }

    function RC(CC) {
      let {
        tutorial: DC,
        step: lC,
        text: oC,
        waitForClick: aC = !1,
        onPrevious: PC
      } = CC;
      const {
        t: AC
      } = (0, cC.E)(), KC = iC(DC, lC);
      return (0, kC.jsxs)(kC.Fragment, {
        children: [(0, kC.jsx)("div", {
          className: "TutorialStepText",
          children: oC
        }), (0, kC.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hC.r)(DC, lC) && (0, kC.jsx)(LC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === PC || void 0 === PC || PC(), (0, hC.n)(DC, lC)
            },
            children: AC("tutorial:back")
          }), !aC && (0, kC.jsx)(LC.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hC.d)(lC)
            },
            padDefaultFocus: !0,
            children: AC(KC ? "tutorial:done" : "tutorial:next")
          }), !KC && (0, kC.jsx)(LC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hC.h)(DC)
            },
            children: AC("tutorial:skip")
          })]
        })]
      })
    }
    const EC = 6;

    function xC(CC) {
      let {
        rect: DC,
        margin: lC
      } = CC;
      const oC = Math.max(0, DC.top - lC),
        aC = DC.bottom + lC,
        PC = Math.max(0, DC.left - lC),
        AC = DC.right + lC;
      return (0, kC.jsxs)(kC.Fragment, {
        children: [(0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: oC
          }
        }), (0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: aC,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: oC,
            left: 0,
            width: PC,
            height: aC - oC
          }
        }), (0, kC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: oC,
            left: AC,
            right: 0,
            height: aC - oC
          }
        })]
      })
    }

    function nC(CC) {
      let {
        target: DC,
        placement: lC,
        boxRef: oC,
        className: LC,
        spotlight: bC = !0,
        spotlightMargin: cC = EC,
        children: hC
      } = CC;
      const {
        getArrowProps: QC,
        getTooltipProps: rC,
        setTooltipRef: yC,
        setTriggerRef: iC,
        update: XC
      } = (0, KC.b)({
        placement: lC,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, cC]
      });
      (0, PC.useLayoutEffect)((() => {
        iC(DC)
      }), [DC, iC]);
      const RC = function(CC, DC) {
        const [lC, oC] = (0, PC.useState)(null);
        return (0, PC.useEffect)((() => {
          if (!DC || !CC) return void oC(null);
          let lC = 0,
            aC = null;
          const PC = () => {
            const DC = CC.getBoundingClientRect();
            aC && DC.left === aC.left && DC.top === aC.top && DC.width === aC.width && DC.height === aC.height || (aC = DC, oC(DC)), lC = requestAnimationFrame(PC)
          };
          return PC(), () => {
            cancelAnimationFrame(lC)
          }
        }), [CC, DC]), lC
      }(DC, bC);
      (0, PC.useEffect)((() => {
        null === XC || void 0 === XC || XC()
      }), [RC, XC]), (0, PC.useEffect)((() => {
        if (bC || !DC || !XC) return;
        const CC = new ResizeObserver((() => {
          XC()
        }));
        return CC.observe(DC), DC.parentElement && CC.observe(DC.parentElement), () => {
          CC.disconnect()
        }
      }), [DC, bC, XC]), (0, PC.useEffect)((() => {
        bC && (null === DC || void 0 === DC || DC.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [DC, bC]);
      const nC = (0, PC.useCallback)((CC => {
        yC(CC), oC && (oC.current = CC)
      }), [yC, oC]);
      return (0, AC.createPortal)((0, kC.jsxs)(kC.Fragment, {
        children: [RC && (0, kC.jsx)(xC, {
          rect: RC,
          margin: cC
        }), (0, kC.jsxs)("div", {
          ref: nC,
          ...rC({
            className: aC()("tooltip-container SmallTextLight TutorialStep", LC)
          }),
          children: [hC, (0, kC.jsx)("div", {
            ...QC({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, vC.g)())
    }
    const wC = (0, PC.forwardRef)((function(CC, DC) {
      let {
        placement: lC = "right",
        children: oC,
        ...aC
      } = CC;
      const AC = yC(aC),
        KC = (0, PC.useRef)(null),
        LC = (0, PC.useRef)(null);
      XC(aC, AC, KC, LC);
      const [vC, bC] = (0, PC.useState)(null), cC = oC.ref, hC = (0, PC.useCallback)((CC => {
        LC.current = CC, bC(CC), rC(DC, CC), rC(cC, CC)
      }), [DC, cC]);
      return (0, kC.jsxs)(kC.Fragment, {
        children: [(0, PC.cloneElement)(oC, {
          ref: hC
        }), AC && (0, kC.jsx)(nC, {
          target: vC,
          placement: lC,
          boxRef: KC,
          children: (0, kC.jsx)(RC, {
            ...aC
          })
        })]
      })
    }));

    function uC(CC) {
      const DC = yC(CC),
        lC = (0, PC.useRef)(null);
      return XC(CC, DC, lC, null), DC ? (0, AC.createPortal)((0, kC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, kC.jsx)("div", {
          ref: lC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, kC.jsx)(RC, {
            ...CC
          })
        })
      }), (0, vC.g)()) : null
    }
  },
  40654: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => AC
    });
    const oC = 4,
      aC = 12e3,
      PC = 1e3;
    class AC {
      constructor() {
        let {
          limit: CC = oC,
          windowMs: DC = aC,
          spacingMs: lC = PC,
          now: AC = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = CC, this.windowMs = DC, this.spacingMs = lC, this.now = AC
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const CC of this.priority) CC.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const CC = this.now();
        this.sent.push(CC), this.lastSentAt = CC, this.schedule(), this.notify()
      }
      addPriority(CC) {
        return this.priority.add(CC), () => {
          this.priority.delete(CC)
        }
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const CC of this.priority)
          if (CC.waiting()) return !0;
        return !1
      }
      prune() {
        const CC = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= CC;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const CC = this.now(),
          DC = this.lastSentAt + this.spacingMs,
          lC = Math.min(DC > CC ? DC : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        lC !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, lC - CC)))
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40617: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => oC
    });
    class oC {
      constructor(CC, DC, lC) {
        this.zb = CC, this.beforeOpen = DC, this.afterClose = lC, this.open = !1, this.uQ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.uQ && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(CC) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(CC)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.uQ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.uQ || (this.snapshot = this.buildSnapshot(), this.zb(this.snapshot))
      }
    }
  },
  41443: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => bl
    });
    var oC = lC(81);
    var aC = lC(22),
      PC = lC(2201),
      AC = lC(29),
      KC = lC(3597),
      LC = lC(1214),
      vC = lC.n(LC),
      bC = lC(1692),
      cC = lC(1312),
      hC = lC(5584),
      kC = lC(1602),
      QC = lC(1700),
      rC = lC(2203),
      yC = lC(1621),
      iC = lC(2186),
      XC = lC(2256),
      RC = lC(235);
    const EC = lC(41451),
      xC = Object.fromEntries(EC.keys().map((CC => [CC.replace(/^\.\/(.*)\.webp$/, "$1"), EC(CC)]))),
      nC = new Set;

    function wC(CC, DC) {
      const lC = DC ? CC : `${CC}-uncaught`,
        oC = (0, RC.d)(xC, lC);
      return void 0 !== oC || nC.has(lC) || (nC.add(lC), console.warn(`Containment Breach has no mugshot ${lC}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), oC
    }
    var uC = lC(1431);
    const jC = "containmentBreach",
      SC = "Gold Coin";

    function BC(CC) {
      let {
        open: DC,
        onDismiss: lC,
        title: oC,
        className: aC,
        decor: PC,
        headerExtra: AC,
        status: KC,
        statusRefused: LC = !1,
        children: bC
      } = CC;
      const cC = `${aC}Title`;
      return (0, uC.jsx)(hC.e, {
        show: DC,
        close: lC,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, uC.jsxs)("section", {
          className: vC()("ContainmentBoardPanel", aC),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": cC,
          children: [PC && (0, uC.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: PC
          }), (0, uC.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, uC.jsx)("h2", {
              id: cC,
              className: "VisuallyHidden",
              children: oC
            }), AC, (0, uC.jsx)(QC.i, {
              onClick: lC
            })]
          }), (0, uC.jsx)("div", {
            className: "BoardBody",
            children: bC
          }), void 0 !== KC && (0, uC.jsx)("footer", {
            className: vC()("BoardStatus", {
              Refused: LC
            }),
            children: KC
          })]
        })
      })
    }

    function sC(CC) {
      let {
        itemName: DC
      } = CC;
      return (0, uC.jsx)(rC.c, {
        itemName: DC,
        amount: 0
      })
    }

    function ZC(CC) {
      let {
        anomalyId: DC,
        caught: lC
      } = CC;
      const aC = (0, oC.useRef)(null);
      return (0, kC.c)(aC, !lC), (0, uC.jsx)("span", {
        ref: aC,
        className: vC()("BoardMugshot", {
          Uncaught: !lC
        }),
        children: (0, uC.jsx)("img", {
          src: wC(DC, lC),
          alt: "",
          draggable: !1
        })
      })
    }

    function UC(CC) {
      let {
        itemName: DC,
        amount: lC,
        eK: oC,
        inTile: aC = !1
      } = CC;
      return (0, uC.jsx)(yC.f, {
        delayShow: 200,
        hoverOnly: aC,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, uC.jsx)(dC, {
          itemName: DC,
          amount: lC,
          eK: oC
        }),
        children: (0, uC.jsxs)("span", {
          className: vC()("BoardChip", {
            Short: void 0 !== oC && oC < lC
          }),
          children: [(0, uC.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, uC.jsx)(sC, {
              itemName: DC
            })
          }), lC.toLocaleString()]
        })
      })
    }
    const TC = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function dC(CC) {
      var DC;
      let {
        itemName: lC,
        amount: oC,
        eK: aC
      } = CC;
      const {
        t: PC
      } = (0, cC.E)(), AC = (0, XC.e)("itemInfo", (CC => CC[lC])), {
        lore: KC,
        droppedBy: LC
      } = function(CC) {
        if ("string" !== typeof CC) return {
          lore: CC,
          droppedBy: null
        };
        const DC = TC.exec(CC);
        return null === DC ? {
          lore: CC,
          droppedBy: null
        } : {
          lore: "" === DC[1] ? void 0 : DC[1],
          droppedBy: DC[2]
        }
      }(null === AC || void 0 === AC ? void 0 : AC.description);
      return (0, uC.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, uC.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, uC.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, uC.jsx)(sC, {
              itemName: lC
            })
          }), (0, uC.jsx)(iC.b, {
            text: null !== (DC = null === AC || void 0 === AC ? void 0 : AC.displayName) && void 0 !== DC ? DC : lC,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== KC || null !== LC) && (0, uC.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== KC && (0, uC.jsx)(iC.b, {
            text: KC,
            className: "BoardChipTooltipDescription"
          }), null !== LC && (0, uC.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, uC.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: PC(`${jC}:chipDroppedBy`)
            }), LC]
          })]
        }), void 0 !== aC && (0, uC.jsxs)("div", {
          className: vC()("BoardChipTooltipHeld", {
            Short: aC < oC
          }),
          children: [(0, uC.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: PC(`${jC}:chipYouHave`)
          }), (0, uC.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, uC.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: aC.toLocaleString()
            }), ` / ${oC.toLocaleString()}`]
          }), (0, uC.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, uC.jsx)("span", {
              style: {
                width: (oC > 0 ? 100 * Math.min(1, aC / oC) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function MC(CC) {
      let {
        icon: DC,
        name: lC,
        selected: oC,
        locked: aC,
        className: PC,
        buttonRef: AC,
        onSelect: KC,
        children: LC
      } = CC;
      return (0, uC.jsxs)("button", {
        ref: AC,
        type: "button",
        className: vC()("BoardTile", PC, {
          Selected: oC,
          Locked: aC
        }),
        onClick: KC,
        children: [(0, uC.jsx)("span", {
          className: "BoardTileIcon",
          children: DC
        }), (0, uC.jsx)("span", {
          className: "BoardTileName",
          children: lC
        }), LC]
      })
    }

    function IC(CC) {
      let {
        icon: DC,
        name: lC,
        children: oC
      } = CC;
      return (0, uC.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, uC.jsx)("span", {
          className: "BoardDetailIcon",
          children: DC
        }), (0, uC.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, uC.jsx)("h3", {
            children: lC
          }), (0, uC.jsx)("span", {
            className: "BoardDetailStatus",
            children: oC
          })]
        })]
      })
    }

    function eC(CC) {
      let {
        coins: DC,
        children: lC
      } = CC;
      return (0, uC.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, uC.jsx)(UC, {
          itemName: SC,
          amount: DC
        }), lC]
      })
    }
    var qC = lC(40617);
    const tC = "containmentCodexView";
    class FC extends qC.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = CC => {
          this.selectedId = CC, this.emit()
        }
      }
      nc(CC) {
        this.entries = CC.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const JC = {
        codexAnyDifficulty: `${jC}:codexNeedsAny`,
        codexNormalOnly: `${jC}:codexNeedsNormal`,
        codexHardOnly: `${jC}:codexNeedsHard`
      },
      OC = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      VC = {
        codexContained: `${jC}:codexContainedBadge`,
        codexEncountered: `${jC}:codexEncounteredBadge`,
        codexUnidentified: `${jC}:codexUnidentifiedBadge`
      },
      HC = ["94%", "81%", "88%", "46%", "72%"];

    function WC(CC) {
      let {
        entry: DC
      } = CC;
      const {
        t: lC
      } = (0, cC.E)();
      return (0, uC.jsx)("span", {
        className: vC()("BoardBadge", OC[DC.codexEntryState]),
        children: lC(VC[DC.codexEntryState])
      })
    }

    function mC(CC) {
      const {
        t: DC
      } = (0, cC.E)();
      return "codexUnidentified" === CC.codexEntryState ? DC(`${jC}:codexUnidentifiedName`) : CC.codexEntryName
    }

    function fC(CC) {
      let {
        entry: DC
      } = CC;
      return "codexUnidentified" === DC.codexEntryState ? (0, uC.jsx)(sC, {
        itemName: "Book"
      }) : (0, uC.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, uC.jsx)(ZC, {
          anomalyId: DC.codexEntryId,
          caught: "codexContained" === DC.codexEntryState
        }), (0, uC.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function GC(CC) {
      let {
        entry: DC,
        selected: lC,
        onSelect: oC
      } = CC;
      const aC = "codexUnidentified" === DC.codexEntryState;
      return (0, uC.jsxs)(MC, {
        icon: (0, uC.jsx)(fC, {
          entry: DC
        }),
        name: mC(DC),
        selected: lC,
        locked: aC,
        className: vC()("CodexFolder", OC[DC.codexEntryState]),
        onSelect: () => {
          oC(DC.codexEntryId)
        },
        children: [!aC && (0, uC.jsx)(WC, {
          entry: DC
        }), aC && (0, uC.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gC(CC) {
      let {
        count: DC
      } = CC;
      const lC = [];
      for (let oC = Math.min(DC, 25); oC > 0; oC -= 5) lC.push(Math.min(oC, 5));
      return (0, uC.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: lC.map(((CC, DC) => (0, uC.jsx)("span", {
          className: vC()("CodexTallyGroup", {
            Gate: 5 === CC
          }),
          children: Array.from({
            length: Math.min(CC, 4)
          }, ((CC, DC) => (0, uC.jsx)("span", {
            className: "CodexTallyMark"
          }, DC)))
        }, DC)))
      })
    }

    function zC(CC) {
      let {
        contained: DC,
        total: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)();
      return (0, uC.jsxs)("div", {
        className: "CodexProgress",
        children: [oC(`${jC}:codexProgress`, {
          contained: String(DC),
          total: String(lC)
        }), (0, uC.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, uC.jsx)("span", {
            style: {
              width: DC / lC * 100 + "%"
            }
          })
        })]
      })
    }

    function YC(CC) {
      let {
        entry: DC,
        fileNumber: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)(), aC = "codexContained" === DC.codexEntryState;
      return (0, uC.jsx)("section", {
        className: "BoardDetail",
        children: (0, uC.jsxs)("article", {
          className: vC()("CodexDossier", OC[DC.codexEntryState]),
          children: [(0, uC.jsx)("span", {
            className: "CodexFileNumber",
            children: oC(`${jC}:codexFileNumber`, {
              number: String(lC).padStart(3, "0")
            })
          }), (0, uC.jsx)(IC, {
            icon: (0, uC.jsx)(fC, {
              entry: DC
            }),
            name: mC(DC),
            children: (0, uC.jsx)(WC, {
              entry: DC
            })
          }), aC && (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsx)("p", {
              className: "BoardDescription",
              children: DC.codexEntryLore
            }), (0, uC.jsxs)("p", {
              className: "CodexTally",
              children: [oC(`${jC}:codexContainments`, {
                count: String(DC.codexEntryContainedCount)
              }), (0, uC.jsx)(gC, {
                count: DC.codexEntryContainedCount
              })]
            }), (0, uC.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: oC(`${jC}:codexContainedBadge`)
            })]
          }), !aC && (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsxs)("div", {
              className: "CodexRedaction",
              children: [HC.map((CC => (0, uC.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: CC
                }
              }, CC))), (0, uC.jsx)("p", {
                className: "CodexRedacted",
                children: oC(`${jC}:codexRedacted`)
              })]
            }), "" !== DC.codexEntryHint && (0, uC.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, uC.jsx)("h4", {
                children: oC(`${jC}:codexHintLabel`)
              }), (0, uC.jsx)("p", {
                children: DC.codexEntryHint
              })]
            }), (0, uC.jsx)("p", {
              className: "CodexClearance",
              children: oC(JC[DC.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function NC(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, bC.k)(tC, DC.getSnapshot()),
        {
          t: oC
        } = (0, cC.E)();
      if (0 === lC.entries.length) return null;
      const aC = lC.entries.find((CC => CC.codexEntryId === lC.selectedId)),
        PC = lC.entries.filter((CC => "codexContained" === CC.codexEntryState)).length,
        AC = lC.entries.map((CC => CC.codexEntryId)).sort().indexOf(aC.codexEntryId) + 1;
      return (0, uC.jsxs)(BC, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC(`${jC}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, uC.jsx)(zC, {
          contained: PC,
          total: lC.entries.length
        }),
        children: [(0, uC.jsx)("div", {
          className: "BoardTiles",
          children: lC.entries.map((CC => (0, uC.jsx)(GC, {
            entry: CC,
            selected: CC === aC,
            onSelect: DC.select
          }, CC.codexEntryId)))
        }), (0, uC.jsx)(YC, {
          entry: aC,
          fileNumber: AC
        })]
      })
    }
    var pC = lC(382);
    class CD extends qC.c {
      constructor(CC, DC, lC, oC, aC, PC) {
        super(CC, DC, lC), this.pacer = oC, this.command = aC, this.predict = PC, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = CC => {
          this.selectedId = CC, this.emit()
        }, this.act = (CC, DC) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${CC} ${DC}`, this.rollBack)) return;
          const lC = this.predict(this.board, CC, DC);
          null !== lC && (this.board = lC.board, this.notice = lC.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = oC.subscribe((() => {
          this.emit()
        }))
      }
      nc(CC) {
        const DC = this.messageOpens(CC);
        if (DC && this.open) return this.board === this.confirmed && (this.board = CC), this.confirmed = CC, void this.emit();
        if (this.board = CC, this.confirmed = CC, this.pacer.onReply(), DC) return this.notice = null, this.selectedId = this.openingSelection(CC), void this.show();
        const lC = this.messageNotice(CC);
        null !== lC && (this.notice = lC), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function DD(CC, DC) {
      return CC.loadoutCoins >= DC.loadoutCostCoins && DC.loadoutCostParts.every((DC => function(CC, DC) {
        return lD(CC, DC).loadoutHeldPartAmount
      }(CC, DC.loadoutPartCurrency) >= DC.loadoutPartAmount))
    }

    function lD(CC, DC) {
      return CC.loadoutHeldParts.find((CC => CC.loadoutHeldPartCurrency === DC))
    }

    function oD(CC, DC) {
      return CC.loadoutSlots.find((CC => CC.loadoutSlotKind === DC))
    }

    function aD(CC) {
      return CC.loadoutPerks.filter((CC => CC.loadoutPerkEquipped)).length >= CC.loadoutMaxPerks
    }

    function PD(CC, DC, lC) {
      for (const aC of CC.loadoutSlots) {
        const oC = aC.loadoutSlotOptions.find((CC => CC.loadoutOptionId === lC));
        if (oC) return "loadoutArmour" === aC.loadoutSlotKind ? KD(CC, aC, oC, DC) : AD(CC, aC, oC, DC)
      }
      const oC = CC.loadoutPerks.find((CC => CC.loadoutPerkId === lC));
      return oC ? function(CC, DC, lC) {
        const oC = DC.loadoutPerkOwned,
          aC = DC.loadoutPerkEquipped,
          PC = DC.loadoutPerkName,
          AC = aD(CC);
        if ("loadoutUnlock" === lC) {
          if (oC || !DD(CC, DC.loadoutPerkCost)) return null;
          const lC = {
            ...DC,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !AC
          };
          return {
            board: vD(bD(CC, DC.loadoutPerkCost), lC),
            notice: cD(AC ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", PC)
          }
        }
        if ("loadoutUpgrade" === lC || !oC || "loadoutEquip" === lC === aC || !aC && AC) return null;
        return {
          board: vD(CC, {
            ...DC,
            loadoutPerkEquipped: !aC
          }),
          notice: cD(aC ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", PC)
        }
      }(CC, oC, DC) : null
    }

    function AD(CC, DC, lC, oC) {
      const aC = lC.loadoutOptionOwnedTier,
        PC = lC.loadoutOptionName;
      if ("loadoutEquip" === oC) return 0 === aC ? null : {
        board: LD(CC, DC, lC.loadoutOptionId, null),
        notice: cD("loadoutNoticeEquipped", PC)
      };
      const AC = "loadoutUnlock" === oC;
      if (AC && 0 !== aC || "loadoutUpgrade" === oC && (0 === aC || aC >= lC.loadoutOptionTiers.length) || "loadoutUnequip" === oC) return null;
      const KC = lC.loadoutOptionTiers[aC].loadoutTierCost;
      if (!DD(CC, KC)) return null;
      const LC = {
          ...lC,
          loadoutOptionOwnedTier: aC + 1
        },
        vC = AC ? lC.loadoutOptionId : DC.loadoutSlotEquippedId;
      return {
        board: LD(bD(CC, KC), DC, vC, LC),
        notice: AC ? cD("loadoutNoticeUnlocked", PC) : cD("loadoutNoticeUpgraded", PC, aC + 1)
      }
    }

    function KD(CC, DC, lC, oC) {
      const aC = lC.loadoutOptionOwnedTier > 0,
        PC = lC.loadoutOptionName;
      if ("loadoutEquip" === oC && aC) return {
        board: LD(CC, DC, lC.loadoutOptionId, null),
        notice: cD("loadoutNoticeEquipped", PC)
      };
      const AC = lC.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== oC || aC || !DD(CC, AC) ? null : {
        board: LD(bD(CC, AC), DC, lC.loadoutOptionId, {
          ...lC,
          loadoutOptionOwnedTier: 1
        }),
        notice: cD("loadoutNoticeUnlocked", PC)
      }
    }

    function LD(CC, DC, lC, oC) {
      const aC = {
        ...DC,
        loadoutSlotEquippedId: lC,
        loadoutSlotOptions: DC.loadoutSlotOptions.map((CC => null !== oC && CC.loadoutOptionId === oC.loadoutOptionId ? oC : CC))
      };
      return {
        ...CC,
        loadoutSlots: CC.loadoutSlots.map((CC => CC === DC ? aC : CC))
      }
    }

    function vD(CC, DC) {
      return {
        ...CC,
        loadoutPerks: CC.loadoutPerks.map((CC => CC.loadoutPerkId === DC.loadoutPerkId ? DC : CC))
      }
    }

    function bD(CC, DC) {
      return {
        ...CC,
        loadoutCoins: CC.loadoutCoins - DC.loadoutCostCoins,
        loadoutHeldParts: CC.loadoutHeldParts.map((CC => {
          const lC = DC.loadoutCostParts.find((DC => DC.loadoutPartCurrency === CC.loadoutHeldPartCurrency));
          return lC ? {
            ...CC,
            loadoutHeldPartAmount: CC.loadoutHeldPartAmount - lC.loadoutPartAmount
          } : CC
        }))
      }
    }

    function cD(CC, DC) {
      return {
        loadoutNoticeKey: CC,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: DC,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const hD = "containmentLoadoutView";
    class kD extends CD {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, lC, oC, "loadout", PD), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = CC => {
          this.slot = CC, this.selectedId = QD(this.board, CC), this.emit()
        }
      }
      messageOpens(CC) {
        return CC.loadoutMessageOpens
      }
      messageNotice(CC) {
        return CC.loadoutNotice
      }
      openingSelection(CC) {
        return QD(CC, this.slot)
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

    function QD(CC, DC) {
      if ("loadoutPerks" === DC) {
        var lC;
        const DC = CC.loadoutPerks;
        return (null !== (lC = DC.find((CC => CC.loadoutPerkEquipped))) && void 0 !== lC ? lC : DC[0]).loadoutPerkId
      }
      return oD(CC, DC).loadoutSlotEquippedId
    }
    const rD = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var yD = lC(38939),
      iD = lC(1413);
    const XD = {
        loadoutPrimary: `${jC}:loadoutSlotPrimary`,
        loadoutSecondary: `${jC}:loadoutSlotSecondary`,
        loadoutOffensive: `${jC}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${jC}:loadoutSlotSelfHelp`,
        loadoutArmour: `${jC}:loadoutSlotArmour`,
        loadoutPerks: `${jC}:loadoutSlotPerks`
      },
      RD = {
        section: "right",
        yk: "bottom",
        act: "top"
      },
      ED = (0, oC.createContext)({
        step: null,
        targetRef: () => {}
      });

    function xD() {
      const {
        step: CC,
        targetRef: DC
      } = (0, oC.useContext)(ED);
      return (lC, oC) => (null === CC || void 0 === CC ? void 0 : CC.kind) === lC && CC.id === oC ? DC : void 0
    }

    function nD(CC, DC) {
      const lC = DC.loadoutTargetId;
      if ("loadoutPerks" === DC.loadoutTargetSection) {
        const DC = CC.loadoutPerks.find((CC => CC.loadoutPerkId === lC));
        return {
          name: DC.loadoutPerkName,
          owned: DC.loadoutPerkOwned,
          equipped: DC.loadoutPerkEquipped
        }
      }
      const oC = oD(CC, DC.loadoutTargetSection),
        aC = oC.loadoutSlotOptions.find((CC => CC.loadoutOptionId === lC));
      return {
        name: aC.loadoutOptionName,
        owned: aC.loadoutOptionOwnedTier > 0,
        equipped: oC.loadoutSlotEquippedId === lC
      }
    }

    function wD(CC, DC, lC, oC) {
      const [aC, PC] = CC(`${jC}:${DC}`, {
        [lC]: "\x01"
      }).split("\x01");
      return (0, uC.jsxs)(uC.Fragment, {
        children: [aC, (0, uC.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: oC
        }), PC]
      })
    }

    function uD(CC) {
      let {
        view: DC,
        onDismiss: lC,
        children: aC
      } = CC;
      const {
        t: PC
      } = (0, cC.E)(), AC = DC.loadout, KC = DC.open ? AC.loadoutWalkthrough.map((CC => ({
        target: CC,
        info: nD(AC, CC)
      }))).find((CC => {
        let {
          info: DC
        } = CC;
        return !DC.equipped
      })) : void 0;
      let LC = null,
        vC = null;
      if (void 0 !== KC) {
        const {
          target: CC,
          info: lC
        } = KC;
        DC.slot !== CC.loadoutTargetSection ? (LC = {
          kind: "section",
          id: CC.loadoutTargetSection
        }, vC = wD(PC, "loadoutWalkthroughSection", "section", PC(XD[CC.loadoutTargetSection]))) : DC.selectedId !== CC.loadoutTargetId ? (LC = {
          kind: "yk",
          id: CC.loadoutTargetId
        }, vC = wD(PC, "loadoutWalkthroughPick", "name", lC.name)) : (LC = {
          kind: "act",
          id: CC.loadoutTargetId
        }, vC = wD(PC, lC.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", lC.name))
      }
      const bC = null === LC ? null : function(CC) {
          return `${CC.kind}:${CC.id}`
        }(LC),
        [hC, kC] = (0, oC.useState)(null),
        QC = (0, oC.useCallback)((CC => {
          kC((DC => null !== CC ? {
            key: bC,
            node: CC
          } : (null === DC || void 0 === DC ? void 0 : DC.key) === bC ? null : DC))
        }), [bC]),
        rC = null !== bC && (null === hC || void 0 === hC ? void 0 : hC.key) === bC ? hC.node : null;
      return (0, uC.jsxs)(ED.Provider, {
        value: {
          step: LC,
          targetRef: QC
        },
        children: [aC, null !== LC && null !== rC && (0, uC.jsx)(jD, {
          target: rC,
          placement: RD[LC.kind],
          onDismiss: lC,
          children: vC
        }, bC)]
      })
    }

    function jD(CC) {
      let {
        target: DC,
        placement: lC,
        onDismiss: aC,
        children: PC
      } = CC;
      const {
        t: AC
      } = (0, cC.E)(), KC = (0, oC.useRef)(DC);
      return KC.current = DC, (0, iD.r)("popup", KC, aC), (0, uC.jsxs)(yD.e, {
        target: DC,
        placement: lC,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, uC.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, uC.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: rD,
            alt: "",
            draggable: !1
          }), (0, uC.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: AC(`${jC}:operatorName`)
          }), (0, uC.jsx)(QC.i, {
            onClick: aC,
            ariaLabel: AC(`${jC}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, uC.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: PC
        })]
      })
    }
    const SD = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function BD(CC) {
      let {
        cost: DC,
        loadout: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)();
      return DC.loadoutCostCoins <= 0 && 0 === DC.loadoutCostParts.length ? (0, uC.jsx)("span", {
        className: "LoadoutCost",
        children: oC(`${jC}:loadoutFree`)
      }) : (0, uC.jsxs)("span", {
        className: "LoadoutCost",
        children: [DC.loadoutCostCoins > 0 && (0, uC.jsx)(UC, {
          itemName: SC,
          amount: DC.loadoutCostCoins,
          eK: lC.loadoutCoins
        }), DC.loadoutCostParts.map((CC => {
          const DC = lD(lC, CC.loadoutPartCurrency);
          return (0, uC.jsx)(UC, {
            itemName: DC.loadoutHeldPartItem,
            amount: CC.loadoutPartAmount,
            eK: DC.loadoutHeldPartAmount
          }, CC.loadoutPartCurrency)
        }))]
      })
    }
    const sD = {
      loadoutStatFireRate: `${jC}:loadoutUnitPerMinute`,
      loadoutStatReload: `${jC}:loadoutUnitSeconds`,
      loadoutStatResupply: `${jC}:loadoutUnitSeconds`
    };

    function ZD(CC) {
      return "loadoutStatPotency" === CC.loadoutStatKind ? (0, pC.P)(CC.loadoutStatValue) : String(CC.loadoutStatValue)
    }

    function UD(CC) {
      var DC;
      let {
        option: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)(), aC = lC.loadoutOptionTiers, PC = null === (DC = aC[0]) || void 0 === DC ? void 0 : DC.loadoutTierStats.map((CC => CC.loadoutStatKind));
      if (!PC || 0 === PC.length) return null;
      const AC = lC.loadoutOptionOwnedTier,
        KC = (CC, DC) => {
          var lC;
          return null === (lC = aC[CC]) || void 0 === lC ? void 0 : lC.loadoutTierStats.find((CC => CC.loadoutStatKind === DC))
        };
      return (0, uC.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, uC.jsx)("thead", {
          children: (0, uC.jsxs)("tr", {
            children: [(0, uC.jsx)("th", {}), aC.map(((CC, DC) => (0, uC.jsx)("th", {
              className: vC()({
                Current: DC + 1 === AC,
                Next: DC === AC
              }),
              children: oC(`${jC}:loadoutTier`, {
                tier: (0, pC.P)(DC + 1)
              })
            }, DC)))]
          })
        }), (0, uC.jsx)("tbody", {
          children: PC.map((CC => {
            const DC = sD[CC];
            return (0, uC.jsxs)("tr", {
              children: [(0, uC.jsxs)("th", {
                scope: "row",
                children: [oC(`${jC}:${CC}`), DC && (0, uC.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: oC(DC)
                })]
              }), aC.map(((DC, lC) => {
                const oC = KC(lC, CC),
                  aC = lC > 0 ? KC(lC - 1, CC) : void 0,
                  PC = oC && aC ? oC.loadoutStatValue - aC.loadoutStatValue : 0,
                  LC = SD.has(CC) ? PC < 0 : PC > 0,
                  bC = lC === AC;
                return (0, uC.jsxs)("td", {
                  className: vC()({
                    Current: lC + 1 === AC,
                    Next: bC,
                    Gain: LC,
                    Owned: lC < AC
                  }),
                  children: [bC && LC && (0, uC.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: PC < 0 ? "\u25bc" : "\u25b2"
                  }), oC ? ZD(oC) : "-"]
                }, lC)
              }))]
            }, CC)
          }))
        })]
      })
    }

    function TD(CC) {
      let {
        view: DC,
        controller: lC,
        slot: oC,
        option: aC
      } = CC;
      const {
        t: PC
      } = (0, cC.E)(), AC = DC.loadout, KC = aC.loadoutOptionOwnedTier, LC = aC.loadoutOptionTiers.length, vC = oC.loadoutSlotEquippedId === aC.loadoutOptionId, bC = KC < LC ? aC.loadoutOptionTiers[KC].loadoutTierCost : null, hC = null !== bC && DD(AC, bC), kC = aC.loadoutOptionId, rC = xD();
      return (0, uC.jsxs)(uC.Fragment, {
        children: [(0, uC.jsx)(MD, {
          icon: aC.loadoutOptionIcon,
          name: aC.loadoutOptionName,
          status: 0 === KC ? PC(`${jC}:loadoutLocked`) : LC > 1 ? PC(`${jC}:loadoutTier`, {
            tier: (0, pC.P)(KC)
          }) : null,
          locked: 0 === KC,
          equipped: vC
        }), (0, uC.jsx)("p", {
          className: "BoardDescription",
          children: aC.loadoutOptionDescription
        }), (0, uC.jsx)(UD, {
          option: aC
        }), (0, uC.jsxs)("div", {
          ref: rC("act", kC),
          className: "BoardActions",
          children: [null !== bC && (0, uC.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, uC.jsx)(BD, {
              cost: bC,
              loadout: AC
            }), (0, uC.jsx)(QC.k, {
              disabled: !hC || DC.pending,
              onClick: () => {
                lC.act(0 === KC ? "loadoutUnlock" : "loadoutUpgrade", kC)
              },
              children: 0 === KC ? PC(`${jC}:loadoutUnlock`) : PC(`${jC}:loadoutUpgrade`, {
                tier: (0, pC.P)(KC + 1)
              })
            })]
          }), null === bC && LC > 1 && (0, uC.jsx)("span", {
            className: "BoardHint",
            children: PC(`${jC}:loadoutMaxed`)
          }), KC > 0 && !vC && (0, uC.jsx)(QC.f, {
            disabled: DC.pending,
            onClick: () => {
              lC.act("loadoutEquip", kC)
            },
            children: PC(`${jC}:loadoutEquip`)
          })]
        })]
      })
    }

    function dD(CC) {
      let {
        view: DC,
        controller: lC,
        perk: oC
      } = CC;
      const {
        t: aC
      } = (0, cC.E)(), PC = DC.loadout, AC = aD(PC), KC = oC.loadoutPerkId, LC = xD();
      return (0, uC.jsxs)(uC.Fragment, {
        children: [(0, uC.jsx)(MD, {
          icon: oC.loadoutPerkIcon,
          name: oC.loadoutPerkName,
          status: oC.loadoutPerkOwned ? null : aC(`${jC}:loadoutLocked`),
          locked: !oC.loadoutPerkOwned,
          equipped: oC.loadoutPerkEquipped
        }), (0, uC.jsx)("p", {
          className: "BoardDescription",
          children: oC.loadoutPerkDescription
        }), (0, uC.jsxs)("div", {
          ref: LC("act", KC),
          className: "BoardActions",
          children: [!oC.loadoutPerkOwned && (0, uC.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, uC.jsx)(BD, {
              cost: oC.loadoutPerkCost,
              loadout: PC
            }), (0, uC.jsx)(QC.k, {
              disabled: !DD(PC, oC.loadoutPerkCost) || DC.pending,
              onClick: () => {
                lC.act("loadoutUnlock", KC)
              },
              children: aC(`${jC}:loadoutUnlock`)
            })]
          }), oC.loadoutPerkOwned && !oC.loadoutPerkEquipped && (0, uC.jsx)(QC.f, {
            disabled: AC || DC.pending,
            onClick: () => {
              lC.act("loadoutEquip", KC)
            },
            children: aC(`${jC}:loadoutEquip`)
          }), oC.loadoutPerkOwned && !oC.loadoutPerkEquipped && AC && (0, uC.jsx)("span", {
            className: "BoardHint",
            children: aC(`${jC}:loadoutSocketsFullHint`)
          }), oC.loadoutPerkEquipped && (0, uC.jsx)(QC.P, {
            disabled: DC.pending,
            onClick: () => {
              lC.act("loadoutUnequip", KC)
            },
            children: aC(`${jC}:loadoutUnequip`)
          })]
        })]
      })
    }

    function MD(CC) {
      let {
        icon: DC,
        name: lC,
        status: oC,
        locked: aC,
        equipped: PC
      } = CC;
      const {
        t: AC
      } = (0, cC.E)();
      return (0, uC.jsxs)(IC, {
        icon: (0, uC.jsx)(sC, {
          itemName: DC
        }),
        name: lC,
        children: [null !== oC && (0, uC.jsx)("span", {
          className: vC()("LoadoutStatusText", {
            Locked: aC
          }),
          children: oC
        }), PC && (0, uC.jsx)("span", {
          className: "BoardBadge",
          children: AC(`${jC}:loadoutEquippedBadge`)
        })]
      })
    }

    function ID(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const oC = DC.loadout;
      if ("loadoutPerks" === DC.slot) {
        const CC = oC.loadoutPerks.find((CC => CC.loadoutPerkId === DC.selectedId));
        return (0, uC.jsx)("section", {
          className: "BoardDetail",
          children: CC && (0, uC.jsx)(dD, {
            view: DC,
            controller: lC,
            perk: CC
          })
        })
      }
      const aC = oD(oC, DC.slot),
        PC = aC.loadoutSlotOptions.find((CC => CC.loadoutOptionId === DC.selectedId));
      return (0, uC.jsx)("section", {
        className: "BoardDetail",
        children: PC && (0, uC.jsx)(TD, {
          view: DC,
          controller: lC,
          slot: aC,
          option: PC
        })
      })
    }

    function eD(CC) {
      let {
        owned: DC,
        total: lC
      } = CC;
      return lC <= 1 ? null : (0, uC.jsx)("span", {
        className: "LoadoutPips",
        children: Array.from({
          length: lC
        }, ((CC, lC) => (0, uC.jsx)("span", {
          className: vC()("LoadoutPip", {
            Filled: lC < DC
          })
        }, lC)))
      })
    }

    function qD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)(), aC = DC.loadout, PC = xD();
      return (0, uC.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": oC(`${jC}:loadoutKit`),
        children: [aC.loadoutSlots.map((CC => {
          const aC = CC.loadoutSlotOptions.find((DC => DC.loadoutOptionId === CC.loadoutSlotEquippedId));
          return (0, uC.jsxs)("button", {
            ref: PC("section", CC.loadoutSlotKind),
            type: "button",
            className: vC()("LoadoutKitSlot", {
              Selected: DC.slot === CC.loadoutSlotKind
            }),
            onClick: () => {
              lC.selectSlot(CC.loadoutSlotKind)
            },
            children: [(0, uC.jsx)("span", {
              className: "LoadoutKitIcon",
              children: aC && (0, uC.jsx)(sC, {
                itemName: aC.loadoutOptionIcon
              })
            }), (0, uC.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, uC.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, uC.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: oC(XD[CC.loadoutSlotKind])
                }), aC && (0, uC.jsx)(eD, {
                  owned: aC.loadoutOptionOwnedTier,
                  total: aC.loadoutOptionTiers.length
                })]
              }), (0, uC.jsx)("span", {
                className: "LoadoutKitName",
                children: null === aC || void 0 === aC ? void 0 : aC.loadoutOptionName
              })]
            })]
          }, CC.loadoutSlotKind)
        })), (0, uC.jsx)(tD, {
          view: DC,
          controller: lC
        })]
      })
    }

    function tD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const {
        t: oC
      } = (0, cC.E)(), aC = DC.loadout, PC = aC.loadoutPerks.filter((CC => CC.loadoutPerkEquipped)), AC = xD();
      return (0, uC.jsxs)("button", {
        ref: AC("section", "loadoutPerks"),
        type: "button",
        className: vC()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === DC.slot
        }),
        onClick: () => {
          lC.selectSlot("loadoutPerks")
        },
        children: [(0, uC.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, uC.jsx)("span", {
            className: "LoadoutKitLabel",
            children: oC(XD.loadoutPerks)
          }), (0, uC.jsx)("span", {
            className: "LoadoutPerkCount",
            children: oC(`${jC}:loadoutPerkCount`, {
              equipped: String(PC.length),
              max: String(aC.loadoutMaxPerks)
            })
          })]
        }), (0, uC.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: aC.loadoutMaxPerks
          }, ((CC, DC) => {
            const lC = PC[DC];
            return (0, uC.jsxs)("span", {
              className: vC()("LoadoutSocket", {
                Filled: lC,
                Empty: !lC
              }),
              children: [(0, uC.jsx)("span", {
                className: "LoadoutSocketWell",
                children: lC && (0, uC.jsx)(sC, {
                  itemName: lC.loadoutPerkIcon
                })
              }), (0, uC.jsx)("span", {
                className: "LoadoutSocketName",
                children: lC ? lC.loadoutPerkName : oC(`${jC}:loadoutPerkSocketEmpty`)
              })]
            }, DC)
          }))
        })]
      })
    }

    function FD(CC) {
      let {
        icon: DC,
        name: lC,
        selected: oC,
        equipped: aC,
        locked: PC,
        ownedTier: AC,
        tiers: KC,
        buttonRef: LC,
        onSelect: vC
      } = CC;
      const {
        t: bC
      } = (0, cC.E)();
      return (0, uC.jsxs)(MC, {
        icon: (0, uC.jsx)(sC, {
          itemName: DC
        }),
        name: lC,
        selected: oC,
        locked: PC,
        buttonRef: LC,
        onSelect: vC,
        children: [aC && (0, uC.jsx)("span", {
          className: "BoardBadge",
          children: bC(`${jC}:loadoutEquippedBadge`)
        }), PC && (0, uC.jsx)("span", {
          className: "BoardBadge Muted",
          children: bC(`${jC}:loadoutLocked`)
        }), !PC && (0, uC.jsx)(eD, {
          owned: AC,
          total: KC
        })]
      })
    }

    function JD(CC) {
      let {
        view: DC,
        controller: lC
      } = CC;
      const oC = DC.loadout,
        aC = xD();
      if ("loadoutPerks" === DC.slot) return (0, uC.jsx)("div", {
        className: "BoardTiles",
        children: oC.loadoutPerks.map((CC => (0, uC.jsx)(FD, {
          icon: CC.loadoutPerkIcon,
          name: CC.loadoutPerkName,
          selected: DC.selectedId === CC.loadoutPerkId,
          equipped: CC.loadoutPerkEquipped,
          locked: !CC.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: aC("yk", CC.loadoutPerkId),
          onSelect: () => {
            lC.select(CC.loadoutPerkId)
          }
        }, CC.loadoutPerkId)))
      });
      const PC = oD(oC, DC.slot);
      return (0, uC.jsx)("div", {
        className: "BoardTiles",
        children: PC.loadoutSlotOptions.map((CC => (0, uC.jsx)(FD, {
          icon: CC.loadoutOptionIcon,
          name: CC.loadoutOptionName,
          selected: DC.selectedId === CC.loadoutOptionId,
          equipped: PC.loadoutSlotEquippedId === CC.loadoutOptionId,
          locked: 0 === CC.loadoutOptionOwnedTier,
          ownedTier: CC.loadoutOptionOwnedTier,
          tiers: CC.loadoutOptionTiers.length,
          buttonRef: aC("yk", CC.loadoutOptionId),
          onSelect: () => {
            lC.select(CC.loadoutOptionId)
          }
        }, CC.loadoutOptionId)))
      })
    }

    function OD(CC) {
      let {
        loadout: DC
      } = CC;
      return (0, uC.jsx)(eC, {
        coins: DC.loadoutCoins,
        children: DC.loadoutHeldParts.filter((CC => CC.loadoutHeldPartAmount > 0)).map((CC => (0, uC.jsx)(UC, {
          itemName: CC.loadoutHeldPartItem,
          amount: CC.loadoutHeldPartAmount
        }, CC.loadoutHeldPartCurrency)))
      })
    }

    function VD(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, bC.k)(hD, DC.getSnapshot()),
        {
          t: oC
        } = (0, cC.E)();
      if (null === lC.loadout) return null;
      const aC = lC.notice;
      return (0, uC.jsx)(uD, {
        view: lC,
        onDismiss: DC.dismiss,
        children: (0, uC.jsxs)(BC, {
          open: lC.open,
          onDismiss: DC.dismiss,
          title: oC(`${jC}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, uC.jsx)(OD, {
            loadout: lC.loadout
          }),
          statusRefused: null === aC || void 0 === aC ? void 0 : aC.loadoutNoticeRefused,
          status: (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: oC(`${jC}:loadoutRadioBadge`)
            }), null !== aC && oC(`${jC}:${aC.loadoutNoticeKey}`, {
              name: aC.loadoutNoticeName,
              tier: (0, pC.P)(aC.loadoutNoticeTier),
              max: String(lC.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, uC.jsx)(qD, {
            view: lC,
            controller: DC
          }), (0, uC.jsx)(JD, {
            view: lC,
            controller: DC
          }), (0, uC.jsx)(ID, {
            view: lC,
            controller: DC
          })]
        })
      })
    }

    function HD(CC, DC, lC) {
      const oC = CC.locatorEntries.find((CC => CC.locatorEntryId === lC));
      if (!oC) return null;
      const aC = oC.locatorEntryName;
      if ("locatorDisarm" === DC) return oC.locatorEntryArmed ? {
        board: WD(CC, null),
        notice: mD("locatorNoticeDisarmed", aC)
      } : null;
      if ("locatorArm" === DC) return oC.locatorEntryOwned && !oC.locatorEntryArmed ? {
        board: WD(CC, lC),
        notice: mD("locatorNoticeArmed", aC)
      } : null;
      if (oC.locatorEntryOwned || CC.locatorCoins < oC.locatorEntryPrice) return null;
      const PC = WD({
        ...CC,
        locatorCoins: CC.locatorCoins - oC.locatorEntryPrice
      }, lC);
      return {
        board: {
          ...PC,
          locatorEntries: PC.locatorEntries.map((CC => CC.locatorEntryId === lC ? {
            ...CC,
            locatorEntryOwned: !0
          } : CC))
        },
        notice: mD("locatorNoticeBought", aC)
      }
    }

    function WD(CC, DC) {
      return {
        ...CC,
        locatorEntries: CC.locatorEntries.map((CC => {
          const lC = CC.locatorEntryId === DC;
          return CC.locatorEntryArmed === lC ? CC : {
            ...CC,
            locatorEntryArmed: lC
          }
        }))
      }
    }

    function mD(CC, DC) {
      return {
        locatorNoticeKey: CC,
        locatorNoticeRefused: !1,
        locatorNoticeName: DC
      }
    }
    const fD = "containmentLocatorView";
    class GD extends CD {
      constructor(CC, DC, lC, oC) {
        super(CC, DC, lC, oC, "locator", HD), this.snapshot = this.buildSnapshot()
      }
      messageOpens(CC) {
        return CC.locatorMessageOpens
      }
      messageNotice(CC) {
        return CC.locatorNotice
      }
      openingSelection(CC) {
        var DC;
        const lC = CC.locatorEntries;
        return (null !== (DC = lC.find((CC => CC.locatorEntryArmed))) && void 0 !== DC ? DC : lC[0]).locatorEntryId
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
    const gD = {
        locatorContained: `${jC}:locatorFlavourContained`,
        locatorEncountered: `${jC}:locatorFlavourEncountered`,
        locatorUnseen: `${jC}:locatorFlavourUnseen`
      },
      zD = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${jC}:locatorAttunedNormal`,
        codexHardOnly: `${jC}:locatorAttunedHard`
      };

    function YD() {
      return (0, uC.jsx)(uC.Fragment, {
        children: Array.from({
          length: 5
        }, ((CC, DC) => (0, uC.jsx)("span", {
          className: "LocatorFly",
          children: (0, uC.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, DC)))
      })
    }

    function ND(CC) {
      let {
        entry: DC
      } = CC;
      const {
        t: lC
      } = (0, cC.E)();
      return DC.locatorEntryArmed ? (0, uC.jsx)("span", {
        className: "BoardBadge Armed",
        children: lC(`${jC}:locatorArmedBadge`)
      }) : DC.locatorEntryOwned ? (0, uC.jsx)("span", {
        className: "BoardBadge",
        children: lC(`${jC}:locatorOwnedBadge`)
      }) : null
    }

    function pD(CC) {
      let {
        entry: DC,
        coins: lC,
        inTile: oC = !1
      } = CC;
      return (0, uC.jsx)(UC, {
        itemName: SC,
        amount: DC.locatorEntryPrice,
        eK: lC,
        inTile: oC
      })
    }

    function Cl(CC) {
      let {
        view: DC,
        controller: lC,
        entry: oC
      } = CC;
      const {
        t: aC
      } = (0, cC.E)(), PC = oC.locatorEntryId, AC = DC.locators.locatorEntries.find((CC => CC.locatorEntryArmed && CC !== oC));
      return (0, uC.jsxs)("div", {
        className: "BoardActions",
        children: [oC.locatorEntryArmed && (0, uC.jsx)(QC.P, {
          disabled: DC.pending,
          onClick: () => {
            lC.act("locatorDisarm", PC)
          },
          children: aC(`${jC}:locatorDisarm`)
        }), oC.locatorEntryOwned && !oC.locatorEntryArmed && (0, uC.jsx)(QC.f, {
          disabled: DC.pending,
          onClick: () => {
            lC.act("locatorArm", PC)
          },
          children: aC(`${jC}:locatorArm`)
        }), !oC.locatorEntryOwned && (0, uC.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, uC.jsx)(pD, {
            entry: oC,
            coins: DC.locators.locatorCoins
          }), (0, uC.jsx)(QC.k, {
            disabled: DC.locators.locatorCoins < oC.locatorEntryPrice || DC.pending,
            onClick: () => {
              lC.act("locatorBuy", PC)
            },
            children: aC(`${jC}:locatorBuy`)
          })]
        }), AC && !oC.locatorEntryArmed && (0, uC.jsx)("span", {
          className: "BoardHint",
          children: aC(`${jC}:locatorReplacesHint`, {
            name: AC.locatorEntryName
          })
        })]
      })
    }

    function Dl(CC) {
      let {
        entry: DC
      } = CC;
      return "locatorUnseen" === DC.locatorEntryStanding ? (0, uC.jsx)(sC, {
        itemName: "Compass"
      }) : (0, uC.jsx)(ZC, {
        anomalyId: DC.locatorEntryId,
        caught: "locatorContained" === DC.locatorEntryStanding
      })
    }

    function ll(CC) {
      let {
        view: DC,
        controller: lC,
        entry: oC
      } = CC;
      const {
        t: aC
      } = (0, cC.E)(), PC = zD[oC.locatorEntryDifficulty];
      return (0, uC.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, uC.jsxs)("div", {
          className: vC()("LocatorLabel", {
            Armed: oC.locatorEntryArmed
          }),
          children: [(0, uC.jsx)(IC, {
            icon: (0, uC.jsx)(Dl, {
              entry: oC
            }),
            name: aC(`${jC}:locatorName`, {
              name: oC.locatorEntryName
            }),
            children: (0, uC.jsx)(ND, {
              entry: oC
            })
          }), (0, uC.jsx)("p", {
            className: "BoardDescription",
            children: aC(oC.locatorEntryArmed ? `${jC}:locatorFlavourArmed` : gD[oC.locatorEntryStanding])
          }), null !== PC && (0, uC.jsx)("p", {
            className: "LocatorAttuned",
            children: aC(PC)
          }), (0, uC.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: aC(`${jC}:locatorUsage`)
          })]
        }), (0, uC.jsx)(Cl, {
          view: DC,
          controller: lC,
          entry: oC
        })]
      })
    }

    function ol(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, bC.k)(fD, DC.getSnapshot()),
        {
          t: oC
        } = (0, cC.E)(),
        aC = lC.locators;
      if (null === aC) return null;
      const PC = aC.locatorEntries.find((CC => CC.locatorEntryId === lC.selectedId)),
        AC = lC.notice;
      return (0, uC.jsxs)(BC, {
        open: lC.open,
        onDismiss: DC.dismiss,
        title: oC(`${jC}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, uC.jsx)(YD, {}),
        headerExtra: (0, uC.jsx)(eC, {
          coins: aC.locatorCoins
        }),
        statusRefused: null === AC || void 0 === AC ? void 0 : AC.locatorNoticeRefused,
        status: (0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: oC(`${jC}:locatorKeeperName`)
          }), null !== AC && oC(`${jC}:${AC.locatorNoticeKey}`, {
            name: AC.locatorNoticeName
          })]
        }),
        children: [(0, uC.jsx)("div", {
          className: "BoardTiles",
          children: aC.locatorEntries.map((CC => (0, uC.jsxs)(MC, {
            icon: (0, uC.jsx)(Dl, {
              entry: CC
            }),
            name: CC.locatorEntryName,
            selected: CC === PC,
            locked: !1,
            className: vC()("LocatorTag", {
              Armed: CC.locatorEntryArmed
            }),
            onSelect: () => {
              DC.select(CC.locatorEntryId)
            },
            children: [(0, uC.jsx)(ND, {
              entry: CC
            }), !CC.locatorEntryOwned && (0, uC.jsx)(pD, {
              entry: CC,
              coins: aC.locatorCoins,
              inTile: !0
            })]
          }, CC.locatorEntryId)))
        }), (0, uC.jsx)(ll, {
          view: lC,
          controller: DC,
          entry: PC
        })]
      })
    }

    function al(CC) {
      let {
        loadout: DC,
        codex: lC,
        locator: oC
      } = CC;
      return (0, uC.jsxs)(uC.Fragment, {
        children: [(0, uC.jsx)(VD, {
          controller: DC
        }), (0, uC.jsx)(NC, {
          controller: lC
        }), (0, uC.jsx)(ol, {
          controller: oC
        })]
      })
    }
    var Pl = lC(40654);
    class Al {
      constructor(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = CC, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new Pl.b({
          spacingMs: 0,
          now: DC
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(CC, DC) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, DC(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(CC), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    }
    var Kl = lC(40645);
    const Ll = new Map([
      ["npc_general", rD],
      ["npc_tentacle_guy", Kl]
    ]);

    function vl(CC) {
      const DC = Ll.get(CC);
      if (void 0 === DC) return null;
      const lC = document.createElement("img");
      return lC.src = DC, lC.alt = "", lC.draggable = !1, lC.style.imageRendering = "pixelated", lC
    }
    const bl = function() {
      let CC, DC = !1,
        lC = null,
        LC = null;
      const vC = [],
        bC = CC => {
          for (const DC of vC) DC !== CC && DC.close();
          (0, KC.x)()
        },
        cC = CC => {
          CC && (0, KC.l)()
        },
        hC = new Al((DC => {
          CC.sendCommand(DC)
        })),
        kC = new kD((CC => {
          AC.h.zb(hD, CC, !0)
        }), bC, cC, hC),
        QC = new FC((CC => {
          AC.h.zb(tC, CC, !0)
        }), bC, cC),
        rC = new GD((CC => {
          AC.h.zb(fD, CC, !0)
        }), bC, cC, hC);
      vC.push(kC, QC, rC);
      return {
        onCreate: DC => {
          CC = DC, lC = (0, KC.I)(null, {
            content: (0, oC.createElement)(al, {
              loadout: kC,
              codex: QC,
              locator: rC
            }),
            onClose: () => {
              for (const CC of vC) CC.close()
            }
          }), LC = (0, PC.f)(vl)
        },
        onReceivedMessageFromServer: (CC, DC) => {
          "containmentLoadout" === CC ? kC.nc(DC) : "containmentLoadoutClose" === CC ? kC.isOpen() && (kC.close(), (0, KC.k)()) : "containmentCodex" === CC ? QC.nc(DC) : "containmentLocator" === CC && rC.nc(DC)
        },
        jc: () => {
          DC || aC.e.get("loadingOverlayVisible") || (DC = !0, CC.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var CC, DC;
          null === (CC = lC) || void 0 === CC || CC(), lC = null, null === (DC = LC) || void 0 === DC || DC(), LC = null;
          for (const lC of vC) lC.dispose();
          hC.dispose()
        }
      }
    }
  },
  38943: (CC, DC, lC) => {
    lC.d(DC, {
      A: () => eC,
      E: () => qC,
      G: () => MC,
      J: () => tC,
      b: () => LC,
      d: () => sC,
      f: () => KC,
      h: () => dC,
      j: () => SC,
      m: () => nC,
      n: () => TC,
      r: () => UC,
      u: () => jC,
      y: () => IC
    });
    var oC = lC(46);
    const aC = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      PC = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      AC = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KC = PC.filter((CC => "docsButton" !== CC)),
      LC = AC.filter((CC => "aiHelperButton" !== CC)),
      vC = "codeEditorTutorials",
      bC = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      cC = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hC = null,
      kC = null;
    const QC = new Set,
      rC = new Set;
    let yC = null;
    const iC = new Set,
      XC = new Set;

    function RC() {
      XC.forEach((CC => {
        CC()
      }))
    }

    function EC() {
      if (!hC) {
        const CC = oC.i.getItem(vC);
        hC = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof CC && null !== CC ? CC : {}
        }
      }
      return hC
    }

    function xC(CC) {
      const DC = EC();
      DC[CC] || (hC = {
        ...DC,
        [CC]: !0
      }, oC.i.setItem(vC, hC))
    }

    function nC(CC) {
      return "docsOverview" === CC ? PC : "aiHelperOverview" === CC ? AC : kC ? aC[kC] : []
    }

    function wC(CC) {
      return ("worldCodeButton" !== CC || !EC().worldCodeIntroShown) && !iC.has(CC)
    }

    function uC(CC) {
      var DC;
      return (null === (DC = yC) || void 0 === DC ? void 0 : DC.name) === CC ? yC.stepsDone : QC
    }

    function jC(CC, DC) {
      if (! function(CC) {
          return yC ? yC.name === CC : "welcome" === CC
        }(CC) || !wC(DC) || uC(CC).has(DC)) return !1;
      if (yC) return !0;
      const lC = bC[DC];
      return lC ? !EC()[lC] || rC.has(DC) : !EC()[cC[CC]]
    }

    function SC(CC) {
      var DC;
      return null !== (DC = nC(CC).find((DC => jC(CC, DC)))) && void 0 !== DC ? DC : null
    }

    function BC(CC) {
      var DC;
      xC(cC[CC]), (null === (DC = yC) || void 0 === DC ? void 0 : DC.name) === CC && (yC = null)
    }

    function sC(CC) {
      const DC = (yC ? [yC.name] : ["welcome", "docsOverview"]).find((DC => SC(DC) === CC));
      if (!DC) return;
      uC(DC).add(CC);
      const lC = bC[CC];
      lC && (xC(lC), yC || rC.add(CC)), null === SC(DC) && BC(DC), RC()
    }

    function ZC(CC, DC) {
      const lC = nC(CC),
        oC = uC(CC);
      for (let aC = lC.indexOf(DC) - 1; aC >= 0; aC--)
        if (oC.has(lC[aC]) && wC(lC[aC])) return lC[aC];
      return null
    }

    function UC(CC, DC) {
      return null !== ZC(CC, DC)
    }

    function TC(CC, DC) {
      const lC = ZC(CC, DC);
      lC && (uC(CC).delete(lC), RC())
    }

    function dC(CC) {
      BC(CC), "welcome" === CC && nC("welcome").forEach((CC => {
        const DC = bC[CC];
        DC && xC(DC)
      })), RC()
    }

    function MC(CC) {
      yC = {
        name: CC,
        stepsDone: new Set
      }, RC()
    }

    function IC() {
      (yC || 0 !== QC.size || 0 !== rC.size) && (yC = null, QC.clear(), rC.clear(), RC())
    }

    function eC(CC, DC) {
      const lC = DC ? CC : kC === CC ? null : kC;
      lC !== kC && (kC = lC, RC())
    }

    function qC(CC, DC) {
      iC.has(CC) === DC && (DC ? iC.delete(CC) : iC.add(CC), RC())
    }

    function tC(CC) {
      return XC.add(CC), () => {
        XC.delete(CC)
      }
    }
  },
  41457: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  41464: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  41469: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  41476: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  41479: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  41488: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  41494: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  41497: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41506: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41514: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41517: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41525: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41534: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41540: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41546: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41551: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41558: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41565: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41574: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41576: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41582: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41586: (CC, DC, lC) => {
    CC.exports = lC.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  40645: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);