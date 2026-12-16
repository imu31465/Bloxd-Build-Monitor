export const id = 18;
export const ids = [18];
export const modules = {
  66966: (II, JI, iI) => {
    var pI = {
      "./breach-zero-uncaught.webp": 66972,
      "./breach-zero.webp": 66974,
      "./brood-father-uncaught.webp": 66983,
      "./brood-father.webp": 66986,
      "./carousel-uncaught.webp": 66994,
      "./carousel.webp": 66998,
      "./deadlock-uncaught.webp": 67006,
      "./deadlock.webp": 67015,
      "./doom-warlord-uncaught.webp": 67024,
      "./doom-warlord.webp": 67029,
      "./frost-revenant-uncaught.webp": 67037,
      "./frost-revenant.webp": 67044,
      "./hollow-choir-uncaught.webp": 67049,
      "./hollow-choir.webp": 67055,
      "./magma-warden-uncaught.webp": 67057,
      "./magma-warden.webp": 67062,
      "./patient-zero-uncaught.webp": 67064,
      "./patient-zero.webp": 67067,
      "./siege-engine-uncaught.webp": 67076,
      "./siege-engine.webp": 67084,
      "./warp-stalker-uncaught.webp": 67092,
      "./warp-stalker.webp": 67099
    };

    function rI(II) {
      var JI = mI(II);
      return iI(JI)
    }

    function mI(II) {
      if (!iI.o(pI, II)) {
        var JI = new Error("Cannot find module '" + II + "'");
        throw JI.code = "MODULE_NOT_FOUND", JI
      }
      return pI[II]
    }
    rI.keys = function() {
      return Object.keys(pI)
    }, rI.resolve = mI, II.exports = rI, rI.id = 66966
  },
  39116: (II, JI, iI) => {
    iI.d(JI, {
      c: () => EI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(1453);

    function EI(II) {
      let {
        owned: JI,
        total: iI
      } = II;
      return iI <= 1 ? null : (0, mI.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: iI
        }, ((II, iI) => (0, mI.jsx)("span", {
          className: rI()("TierPip", {
            Filled: iI < JI
          })
        }, iI)))
      })
    }
  },
  38574: (II, JI, iI) => {
    iI.d(JI, {
      e: () => cI,
      i: () => KI,
      l: () => yI,
      o: () => PI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(1877),
      wI = iI(2008),
      MI = iI(1868),
      uI = iI(1653),
      xI = iI(1566),
      kI = iI(38581),
      eI = iI(1453);

    function PI(II) {
      const [JI, iI] = (0, mI.useState)((() => (0, kI.k)(II)));
      return (0, mI.useEffect)((() => (iI((0, kI.k)(II)), (0, kI.G)((() => {
        iI((0, kI.k)(II))
      })))), [II]), JI
    }

    function DI(II, JI) {
      "function" === typeof II ? II(JI) : II && (II.current = JI)
    }

    function LI(II) {
      let {
        tutorial: JI,
        step: iI,
        enabled: pI = !0
      } = II;
      const rI = PI(JI);
      return pI && rI === iI
    }

    function XI(II, JI) {
      const iI = (0, kI.n)(II),
        pI = iI.indexOf(JI);
      return !iI.slice(pI + 1).some((JI => (0, kI.t)(II, JI)))
    }

    function HI(II, JI, iI, pI) {
      let {
        tutorial: rI,
        step: mI,
        waitForClick: EI = !1,
        onPrevious: gI
      } = II;
      const wI = JI && (0, kI.q)(rI, mI),
        MI = JI && !XI(rI, mI),
        xI = EI ? pI : iI;
      let eI = null;
      wI ? eI = () => {
        null === gI || void 0 === gI || gI(), (0, kI.o)(rI, mI)
      } : MI && (eI = () => {
        (0, kI.j)(rI)
      }), (0, uI.m)("popup", null !== xI && void 0 !== xI ? xI : iI, eI, JI && null !== xI, null, wI ? void 0 : "controller:menusSkipTutorial")
    }

    function qI(II) {
      let {
        tutorial: JI,
        step: iI,
        text: pI,
        waitForClick: rI = !1,
        onPrevious: mI
      } = II;
      const {
        t: EI
      } = (0, xI.D)(), gI = XI(JI, iI);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialStepText",
          children: pI
        }), (0, eI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, kI.q)(JI, iI) && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === mI || void 0 === mI || mI(), (0, kI.o)(JI, iI)
            },
            children: EI("tutorial:back")
          }), !rI && (0, eI.jsx)(wI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.c)(iI)
            },
            padDefaultFocus: !0,
            children: EI(gI ? "tutorial:done" : "tutorial:next")
          }), !gI && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.j)(JI)
            },
            children: EI("tutorial:skip")
          })]
        })]
      })
    }
    const hI = 6;

    function ZI(II) {
      let {
        rect: JI,
        margin: iI
      } = II;
      const pI = Math.max(0, JI.top - iI),
        rI = JI.bottom + iI,
        mI = Math.max(0, JI.left - iI),
        EI = JI.right + iI;
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: 0,
            width: mI,
            height: rI - pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: EI,
            right: 0,
            height: rI - pI
          }
        })]
      })
    }

    function KI(II) {
      let {
        target: JI,
        placement: iI,
        boxRef: pI,
        className: wI,
        spotlight: uI = !0,
        spotlightMargin: xI = hI,
        children: kI
      } = II;
      const {
        getArrowProps: PI,
        getTooltipProps: DI,
        setTooltipRef: LI,
        setTriggerRef: XI,
        update: HI
      } = (0, gI.b)({
        placement: iI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xI]
      });
      (0, mI.useLayoutEffect)((() => {
        XI(JI)
      }), [JI, XI]);
      const qI = function(II, JI) {
        const [iI, pI] = (0, mI.useState)(null);
        return (0, mI.useEffect)((() => {
          if (!JI || !II) return void pI(null);
          let iI = 0,
            rI = null;
          const mI = () => {
            const JI = II.getBoundingClientRect();
            rI && JI.left === rI.left && JI.top === rI.top && JI.width === rI.width && JI.height === rI.height || (rI = JI, pI(JI)), iI = requestAnimationFrame(mI)
          };
          return mI(), () => {
            cancelAnimationFrame(iI)
          }
        }), [II, JI]), iI
      }(JI, uI);
      (0, mI.useEffect)((() => {
        null === HI || void 0 === HI || HI()
      }), [qI, HI]), (0, mI.useEffect)((() => {
        if (uI || !JI || !HI) return;
        const II = new ResizeObserver((() => {
          HI()
        }));
        return II.observe(JI), JI.parentElement && II.observe(JI.parentElement), () => {
          II.disconnect()
        }
      }), [JI, uI, HI]), (0, mI.useEffect)((() => {
        uI && (null === JI || void 0 === JI || JI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JI, uI]);
      const KI = (0, mI.useCallback)((II => {
        LI(II), pI && (pI.current = II)
      }), [LI, pI]);
      return (0, EI.createPortal)((0, eI.jsxs)(eI.Fragment, {
        children: [qI && (0, eI.jsx)(ZI, {
          rect: qI,
          margin: xI
        }), (0, eI.jsxs)("div", {
          ref: KI,
          ...DI({
            className: rI()("tooltip-container SmallTextLight TutorialStep", wI)
          }),
          children: [kI, (0, eI.jsx)("div", {
            ...PI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, MI.n)())
    }
    const yI = (0, mI.forwardRef)((function(II, JI) {
      let {
        placement: iI = "right",
        children: pI,
        ...rI
      } = II;
      const EI = LI(rI),
        gI = (0, mI.useRef)(null),
        wI = (0, mI.useRef)(null);
      HI(rI, EI, gI, wI);
      const [MI, uI] = (0, mI.useState)(null), xI = pI.ref, kI = (0, mI.useCallback)((II => {
        wI.current = II, uI(II), DI(JI, II), DI(xI, II)
      }), [JI, xI]);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, mI.cloneElement)(pI, {
          ref: kI
        }), EI && (0, eI.jsx)(KI, {
          target: MI,
          placement: iI,
          boxRef: gI,
          children: (0, eI.jsx)(qI, {
            ...rI
          })
        })]
      })
    }));

    function cI(II) {
      const JI = LI(II),
        iI = (0, mI.useRef)(null);
      return HI(II, JI, iI, null), JI ? (0, EI.createPortal)((0, eI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eI.jsx)("div", {
          ref: iI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eI.jsx)(qI, {
            ...II
          })
        })
      }), (0, MI.n)()) : null
    }
  },
  67108: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI
    });
    class pI {
      constructor(II, JI, iI) {
        this.Mx = II, this.beforeOpen = JI, this.afterClose = iI, this.open = !1, this.De = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.De && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(II) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(II)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.De = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.De || (this.snapshot = this.buildSnapshot(), this.Mx(this.snapshot))
      }
    }
  },
  66962: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => xi
    });
    var pI = iI(66);
    var rI = iI(12),
      mI = iI(2816),
      EI = iI(19),
      gI = iI(4411),
      wI = iI(1427),
      MI = iI.n(wI),
      uI = iI(2002),
      xI = iI(1566),
      kI = iI(7080),
      eI = iI(2028),
      PI = iI(2008),
      DI = iI(2821),
      LI = iI(1868),
      XI = iI(2640),
      HI = iI(2734),
      qI = iI(139);
    const hI = iI(66966),
      ZI = Object.fromEntries(hI.keys().map((II => [II.replace(/^\.\/(.*)\.webp$/, "$1"), hI(II)]))),
      KI = new Set;

    function yI(II, JI) {
      const iI = JI ? II : `${II}-uncaught`,
        pI = (0, qI.b)(ZI, iI);
      return void 0 !== pI || KI.has(iI) || (KI.add(iI), console.warn(`Containment Breach has no mugshot ${iI}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), pI
    }
    var cI = iI(1453);
    const nI = "containmentBreach",
      CI = "Gold Coin";

    function FI(II) {
      let {
        open: JI,
        onDismiss: iI,
        title: pI,
        className: rI,
        decor: mI,
        headerExtra: EI,
        status: gI,
        statusRefused: wI = !1,
        children: uI
      } = II;
      const xI = `${rI}Title`;
      return (0, cI.jsx)(kI.c, {
        show: JI,
        close: iI,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, cI.jsxs)("section", {
          className: MI()("ContainmentBoardPanel", rI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": xI,
          children: [mI && (0, cI.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: mI
          }), (0, cI.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, cI.jsx)("h2", {
              id: xI,
              className: "VisuallyHidden",
              children: pI
            }), EI, (0, cI.jsx)(PI.l, {
              onClick: iI
            })]
          }), (0, cI.jsx)("div", {
            className: "BoardBody",
            children: uI
          }), void 0 !== gI && (0, cI.jsx)("footer", {
            className: MI()("BoardStatus", {
              Refused: wI
            }),
            children: gI
          })]
        })
      })
    }

    function NI(II) {
      let {
        itemName: JI
      } = II;
      return (0, cI.jsx)(DI.e, {
        itemName: JI,
        amount: 0
      })
    }

    function AI(II) {
      let {
        anomalyId: JI,
        caught: iI
      } = II;
      const rI = (0, pI.useRef)(null);
      return (0, eI.d)(rI, !iI), (0, cI.jsx)("span", {
        ref: rI,
        className: MI()("BoardMugshot", {
          Uncaught: !iI
        }),
        children: (0, cI.jsx)("img", {
          src: yI(JI, iI),
          alt: "",
          draggable: !1
        })
      })
    }

    function VI(II) {
      let {
        itemName: JI,
        amount: iI,
        held: pI,
        inTile: rI = !1
      } = II;
      return (0, cI.jsx)(LI.g, {
        delayShow: 200,
        hoverOnly: rI,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, cI.jsx)(WI, {
          itemName: JI,
          amount: iI,
          held: pI
        }),
        children: (0, cI.jsxs)("span", {
          className: MI()("BoardChip", {
            Short: void 0 !== pI && pI < iI
          }),
          children: [(0, cI.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, cI.jsx)(NI, {
              itemName: JI
            })
          }), iI.toLocaleString()]
        })
      })
    }
    const bI = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function WI(II) {
      var JI;
      let {
        itemName: iI,
        amount: pI,
        held: rI
      } = II;
      const {
        t: mI
      } = (0, xI.D)(), EI = (0, HI.l)("itemInfo", (II => II[iI])), {
        lore: gI,
        droppedBy: wI
      } = function(II) {
        if ("string" !== typeof II) return {
          lore: II,
          droppedBy: null
        };
        const JI = bI.exec(II);
        return null === JI ? {
          lore: II,
          droppedBy: null
        } : {
          lore: "" === JI[1] ? void 0 : JI[1],
          droppedBy: JI[2]
        }
      }(null === EI || void 0 === EI ? void 0 : EI.description);
      return (0, cI.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, cI.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, cI.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, cI.jsx)(NI, {
              itemName: iI
            })
          }), (0, cI.jsx)(XI.c, {
            text: null !== (JI = null === EI || void 0 === EI ? void 0 : EI.displayName) && void 0 !== JI ? JI : iI,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== gI || null !== wI) && (0, cI.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== gI && (0, cI.jsx)(XI.c, {
            text: gI,
            className: "BoardChipTooltipDescription"
          }), null !== wI && (0, cI.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, cI.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: mI(`${nI}:chipDroppedBy`)
            }), wI]
          })]
        }), void 0 !== rI && (0, cI.jsxs)("div", {
          className: MI()("BoardChipTooltipHeld", {
            Short: rI < pI
          }),
          children: [(0, cI.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: mI(`${nI}:chipYouHave`)
          }), (0, cI.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, cI.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: rI.toLocaleString()
            }), ` / ${pI.toLocaleString()}`]
          }), (0, cI.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, cI.jsx)("span", {
              style: {
                width: (pI > 0 ? 100 * Math.min(1, rI / pI) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function GI(II) {
      let {
        icon: JI,
        name: iI,
        selected: pI,
        locked: rI,
        className: mI,
        buttonRef: EI,
        onSelect: gI,
        children: wI
      } = II;
      return (0, cI.jsxs)("button", {
        ref: EI,
        type: "button",
        className: MI()("BoardTile", mI, {
          Selected: pI,
          Locked: rI
        }),
        onClick: gI,
        children: [(0, cI.jsx)("span", {
          className: "BoardTileIcon",
          children: JI
        }), (0, cI.jsx)("span", {
          className: "BoardTileName",
          children: iI
        }), wI]
      })
    }

    function jI(II) {
      let {
        icon: JI,
        name: iI,
        children: pI
      } = II;
      return (0, cI.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, cI.jsx)("span", {
          className: "BoardDetailIcon",
          children: JI
        }), (0, cI.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, cI.jsx)("h3", {
            children: iI
          }), (0, cI.jsx)("span", {
            className: "BoardDetailStatus",
            children: pI
          })]
        })]
      })
    }

    function oI(II) {
      let {
        coins: JI,
        children: iI
      } = II;
      return (0, cI.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, cI.jsx)(VI, {
          itemName: CI,
          amount: JI
        }), iI]
      })
    }
    var fI = iI(67108);
    const sI = "containmentCodexView";
    class tI extends fI.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = II => {
          this.selectedId = II, this.emit()
        }
      }
      jx(II) {
        this.entries = II.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const SI = {
        codexAnyDifficulty: `${nI}:codexNeedsAny`,
        codexNormalOnly: `${nI}:codexNeedsNormal`,
        codexHardOnly: `${nI}:codexNeedsHard`
      },
      TI = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      dI = {
        codexContained: `${nI}:codexContainedBadge`,
        codexEncountered: `${nI}:codexEncounteredBadge`,
        codexUnidentified: `${nI}:codexUnidentifiedBadge`
      },
      aI = ["94%", "81%", "88%", "46%", "72%"];

    function OI(II) {
      let {
        entry: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)();
      return (0, cI.jsx)("span", {
        className: MI()("BoardBadge", TI[JI.codexEntryState]),
        children: iI(dI[JI.codexEntryState])
      })
    }

    function YI(II) {
      const {
        t: JI
      } = (0, xI.D)();
      return "codexUnidentified" === II.codexEntryState ? JI(`${nI}:codexUnidentifiedName`) : II.codexEntryName
    }

    function RI(II) {
      let {
        entry: JI
      } = II;
      return "codexUnidentified" === JI.codexEntryState ? (0, cI.jsx)(NI, {
        itemName: "Book"
      }) : (0, cI.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, cI.jsx)(AI, {
          anomalyId: JI.codexEntryId,
          caught: "codexContained" === JI.codexEntryState
        }), (0, cI.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function QI(II) {
      let {
        entry: JI,
        selected: iI,
        onSelect: pI
      } = II;
      const rI = "codexUnidentified" === JI.codexEntryState;
      return (0, cI.jsxs)(GI, {
        icon: (0, cI.jsx)(RI, {
          entry: JI
        }),
        name: YI(JI),
        selected: iI,
        locked: rI,
        className: MI()("CodexFolder", TI[JI.codexEntryState]),
        onSelect: () => {
          pI(JI.codexEntryId)
        },
        children: [!rI && (0, cI.jsx)(OI, {
          entry: JI
        }), rI && (0, cI.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function UI(II) {
      let {
        count: JI
      } = II;
      const iI = [];
      for (let pI = Math.min(JI, 25); pI > 0; pI -= 5) iI.push(Math.min(pI, 5));
      return (0, cI.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: iI.map(((II, JI) => (0, cI.jsx)("span", {
          className: MI()("CodexTallyGroup", {
            Gate: 5 === II
          }),
          children: Array.from({
            length: Math.min(II, 4)
          }, ((II, JI) => (0, cI.jsx)("span", {
            className: "CodexTallyMark"
          }, JI)))
        }, JI)))
      })
    }

    function lI(II) {
      let {
        contained: JI,
        total: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return (0, cI.jsxs)("div", {
        className: "CodexProgress",
        children: [pI(`${nI}:codexProgress`, {
          contained: String(JI),
          total: String(iI)
        }), (0, cI.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, cI.jsx)("span", {
            style: {
              width: JI / iI * 100 + "%"
            }
          })
        })]
      })
    }

    function vI(II) {
      let {
        entry: JI,
        fileNumber: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)(), rI = "codexContained" === JI.codexEntryState;
      return (0, cI.jsx)("section", {
        className: "BoardDetail",
        children: (0, cI.jsxs)("article", {
          className: MI()("CodexDossier", TI[JI.codexEntryState]),
          children: [(0, cI.jsx)("span", {
            className: "CodexFileNumber",
            children: pI(`${nI}:codexFileNumber`, {
              number: String(iI).padStart(3, "0")
            })
          }), (0, cI.jsx)(jI, {
            icon: (0, cI.jsx)(RI, {
              entry: JI
            }),
            name: YI(JI),
            children: (0, cI.jsx)(OI, {
              entry: JI
            })
          }), rI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("p", {
              className: "BoardDescription",
              children: JI.codexEntryLore
            }), (0, cI.jsxs)("p", {
              className: "CodexTally",
              children: [pI(`${nI}:codexContainments`, {
                count: String(JI.codexEntryContainedCount)
              }), (0, cI.jsx)(UI, {
                count: JI.codexEntryContainedCount
              })]
            }), (0, cI.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: pI(`${nI}:codexContainedBadge`)
            })]
          }), !rI && (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsxs)("div", {
              className: "CodexRedaction",
              children: [aI.map((II => (0, cI.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: II
                }
              }, II))), (0, cI.jsx)("p", {
                className: "CodexRedacted",
                children: pI(`${nI}:codexRedacted`)
              })]
            }), "" !== JI.codexEntryHint && (0, cI.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, cI.jsx)("h4", {
                children: pI(`${nI}:codexHintLabel`)
              }), (0, cI.jsx)("p", {
                children: JI.codexEntryHint
              })]
            }), (0, cI.jsx)("p", {
              className: "CodexClearance",
              children: pI(SI[JI.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function zI(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, uI.h)(sI, JI.getSnapshot()),
        {
          t: pI
        } = (0, xI.D)();
      if (0 === iI.entries.length) return null;
      const rI = iI.entries.find((II => II.codexEntryId === iI.selectedId)),
        mI = iI.entries.filter((II => "codexContained" === II.codexEntryState)).length,
        EI = iI.entries.map((II => II.codexEntryId)).sort().indexOf(rI.codexEntryId) + 1;
      return (0, cI.jsxs)(FI, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI(`${nI}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, cI.jsx)(lI, {
          contained: mI,
          total: iI.entries.length
        }),
        children: [(0, cI.jsx)("div", {
          className: "BoardTiles",
          children: iI.entries.map((II => (0, cI.jsx)(QI, {
            entry: II,
            selected: II === rI,
            onSelect: JI.select
          }, II.codexEntryId)))
        }), (0, cI.jsx)(vI, {
          entry: rI,
          fileNumber: EI
        })]
      })
    }
    var BI = iI(468),
      IJ = iI(39116);
    class JJ extends fI.b {
      constructor(II, JI, iI, pI, rI, mI) {
        super(II, JI, iI), this.requests = pI, this.toRequest = rI, this.predict = mI, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = II => {
          this.selectedId = II, this.emit()
        }, this.act = (II, JI) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(II, JI), this.rollBack)) return;
          const iI = this.predict(this.board, II, JI);
          null !== iI && (this.board = iI.board, this.notice = iI.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = pI.subscribe((() => {
          this.emit()
        }))
      }
      jx(II) {
        const JI = this.messageOpens(II);
        if (JI && this.open) return this.board === this.confirmed && (this.board = II), this.confirmed = II, void this.emit();
        this.board = II, this.confirmed = II;
        const iI = this.requests.settle();
        if (JI) return this.notice = null, this.selectedId = this.openingSelection(II), void this.show();
        const pI = this.messageNotice(II);
        (null !== pI || iI) && (this.notice = pI), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function iJ(II, JI) {
      return II.loadoutCoins >= JI.loadoutCostCoins && JI.loadoutCostParts.every((JI => function(II, JI) {
        return pJ(II, JI).loadoutHeldPartAmount
      }(II, JI.loadoutPartCurrency) >= JI.loadoutPartAmount))
    }

    function pJ(II, JI) {
      return II.loadoutHeldParts.find((II => II.loadoutHeldPartCurrency === JI))
    }

    function rJ(II, JI) {
      return II.loadoutSlots.find((II => II.loadoutSlotKind === JI))
    }

    function mJ(II) {
      return II.loadoutPerks.filter((II => II.loadoutPerkEquipped)).length >= II.loadoutMaxPerks
    }

    function EJ(II, JI, iI) {
      for (const rI of II.loadoutSlots) {
        const pI = rI.loadoutSlotOptions.find((II => II.loadoutOptionId === iI));
        if (pI) return "loadoutArmour" === rI.loadoutSlotKind ? wJ(II, rI, pI, JI) : gJ(II, rI, pI, JI)
      }
      const pI = II.loadoutPerks.find((II => II.loadoutPerkId === iI));
      return pI ? function(II, JI, iI) {
        const pI = JI.loadoutPerkOwned,
          rI = JI.loadoutPerkEquipped,
          mI = JI.loadoutPerkName,
          EI = mJ(II);
        if ("loadoutUnlock" === iI) {
          if (pI || !iJ(II, JI.loadoutPerkCost)) return null;
          const iI = {
            ...JI,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !EI
          };
          return {
            board: uJ(xJ(II, JI.loadoutPerkCost), iI),
            notice: kJ(EI ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", mI)
          }
        }
        if ("loadoutUpgrade" === iI || !pI || "loadoutEquip" === iI === rI || !rI && EI) return null;
        return {
          board: uJ(II, {
            ...JI,
            loadoutPerkEquipped: !rI
          }),
          notice: kJ(rI ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", mI)
        }
      }(II, pI, JI) : null
    }

    function gJ(II, JI, iI, pI) {
      const rI = iI.loadoutOptionOwnedTier,
        mI = iI.loadoutOptionName;
      if ("loadoutEquip" === pI) return 0 === rI ? null : {
        board: MJ(II, JI, iI.loadoutOptionId, null),
        notice: kJ("loadoutNoticeEquipped", mI)
      };
      const EI = "loadoutUnlock" === pI;
      if (EI && 0 !== rI || "loadoutUpgrade" === pI && (0 === rI || rI >= iI.loadoutOptionTiers.length) || "loadoutUnequip" === pI) return null;
      const gI = iI.loadoutOptionTiers[rI].loadoutTierCost;
      if (!iJ(II, gI)) return null;
      const wI = {
          ...iI,
          loadoutOptionOwnedTier: rI + 1
        },
        MI = EI ? iI.loadoutOptionId : JI.loadoutSlotEquippedId;
      return {
        board: MJ(xJ(II, gI), JI, MI, wI),
        notice: EI ? kJ("loadoutNoticeUnlocked", mI) : kJ("loadoutNoticeUpgraded", mI, rI + 1)
      }
    }

    function wJ(II, JI, iI, pI) {
      const rI = iI.loadoutOptionOwnedTier > 0,
        mI = iI.loadoutOptionName;
      if ("loadoutEquip" === pI && rI) return {
        board: MJ(II, JI, iI.loadoutOptionId, null),
        notice: kJ("loadoutNoticeEquipped", mI)
      };
      const EI = iI.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== pI || rI || !iJ(II, EI) ? null : {
        board: MJ(xJ(II, EI), JI, iI.loadoutOptionId, {
          ...iI,
          loadoutOptionOwnedTier: 1
        }),
        notice: kJ("loadoutNoticeUnlocked", mI)
      }
    }

    function MJ(II, JI, iI, pI) {
      const rI = {
        ...JI,
        loadoutSlotEquippedId: iI,
        loadoutSlotOptions: JI.loadoutSlotOptions.map((II => null !== pI && II.loadoutOptionId === pI.loadoutOptionId ? pI : II))
      };
      return {
        ...II,
        loadoutSlots: II.loadoutSlots.map((II => II === JI ? rI : II))
      }
    }

    function uJ(II, JI) {
      return {
        ...II,
        loadoutPerks: II.loadoutPerks.map((II => II.loadoutPerkId === JI.loadoutPerkId ? JI : II))
      }
    }

    function xJ(II, JI) {
      return {
        ...II,
        loadoutCoins: II.loadoutCoins - JI.loadoutCostCoins,
        loadoutHeldParts: II.loadoutHeldParts.map((II => {
          const iI = JI.loadoutCostParts.find((JI => JI.loadoutPartCurrency === II.loadoutHeldPartCurrency));
          return iI ? {
            ...II,
            loadoutHeldPartAmount: II.loadoutHeldPartAmount - iI.loadoutPartAmount
          } : II
        }))
      }
    }

    function kJ(II, JI) {
      return {
        loadoutNoticeKey: II,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: JI,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const eJ = "containmentLoadoutView";
    class PJ extends JJ {
      constructor(II, JI, iI, pI) {
        super(II, JI, iI, pI, ((II, JI) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: II,
            loadoutOptionId: JI
          }
        })), EJ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = II => {
          this.slot = II, this.selectedId = DJ(this.board, II), this.emit()
        }
      }
      messageOpens(II) {
        return II.loadoutMessageOpens
      }
      messageNotice(II) {
        return II.loadoutNotice
      }
      openingSelection(II) {
        return DJ(II, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }

    function DJ(II, JI) {
      if ("loadoutPerks" === JI) {
        var iI;
        const JI = II.loadoutPerks;
        return (null !== (iI = JI.find((II => II.loadoutPerkEquipped))) && void 0 !== iI ? iI : JI[0]).loadoutPerkId
      }
      return rJ(II, JI).loadoutSlotEquippedId
    }
    const LJ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var XJ = iI(38574),
      HJ = iI(1653);
    const qJ = {
        loadoutPrimary: `${nI}:loadoutSlotPrimary`,
        loadoutSecondary: `${nI}:loadoutSlotSecondary`,
        loadoutOffensive: `${nI}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${nI}:loadoutSlotSelfHelp`,
        loadoutArmour: `${nI}:loadoutSlotArmour`,
        loadoutPerks: `${nI}:loadoutSlotPerks`
      },
      hJ = {
        section: "right",
        Le: "bottom",
        act: "top"
      },
      ZJ = (0, pI.createContext)({
        step: null,
        targetRef: () => {}
      });

    function KJ() {
      const {
        step: II,
        targetRef: JI
      } = (0, pI.useContext)(ZJ);
      return (iI, pI) => (null === II || void 0 === II ? void 0 : II.kind) === iI && II.id === pI ? JI : void 0
    }

    function yJ(II, JI) {
      const iI = JI.loadoutTargetId;
      if ("loadoutPerks" === JI.loadoutTargetSection) {
        const JI = II.loadoutPerks.find((II => II.loadoutPerkId === iI));
        return {
          name: JI.loadoutPerkName,
          owned: JI.loadoutPerkOwned,
          equipped: JI.loadoutPerkEquipped
        }
      }
      const pI = rJ(II, JI.loadoutTargetSection),
        rI = pI.loadoutSlotOptions.find((II => II.loadoutOptionId === iI));
      return {
        name: rI.loadoutOptionName,
        owned: rI.loadoutOptionOwnedTier > 0,
        equipped: pI.loadoutSlotEquippedId === iI
      }
    }

    function cJ(II, JI, iI, pI) {
      const [rI, mI] = II(`${nI}:${JI}`, {
        [iI]: "\x01"
      }).split("\x01");
      return (0, cI.jsxs)(cI.Fragment, {
        children: [rI, (0, cI.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: pI
        }), mI]
      })
    }

    function nJ(II) {
      let {
        view: JI,
        onDismiss: iI,
        children: rI
      } = II;
      const {
        t: mI
      } = (0, xI.D)(), EI = JI.loadout, gI = JI.open ? EI.loadoutWalkthrough.map((II => ({
        target: II,
        info: yJ(EI, II)
      }))).find((II => {
        let {
          info: JI
        } = II;
        return !JI.equipped
      })) : void 0;
      let wI = null,
        MI = null;
      if (void 0 !== gI) {
        const {
          target: II,
          info: iI
        } = gI;
        JI.slot !== II.loadoutTargetSection ? (wI = {
          kind: "section",
          id: II.loadoutTargetSection
        }, MI = cJ(mI, "loadoutWalkthroughSection", "section", mI(qJ[II.loadoutTargetSection]))) : JI.selectedId !== II.loadoutTargetId ? (wI = {
          kind: "Le",
          id: II.loadoutTargetId
        }, MI = cJ(mI, "loadoutWalkthroughPick", "name", iI.name)) : (wI = {
          kind: "act",
          id: II.loadoutTargetId
        }, MI = cJ(mI, iI.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", iI.name))
      }
      const uI = null === wI ? null : function(II) {
          return `${II.kind}:${II.id}`
        }(wI),
        [kI, eI] = (0, pI.useState)(null),
        PI = (0, pI.useCallback)((II => {
          eI((JI => null !== II ? {
            key: uI,
            node: II
          } : (null === JI || void 0 === JI ? void 0 : JI.key) === uI ? null : JI))
        }), [uI]),
        DI = null !== uI && (null === kI || void 0 === kI ? void 0 : kI.key) === uI ? kI.node : null;
      return (0, cI.jsxs)(ZJ.Provider, {
        value: {
          step: wI,
          targetRef: PI
        },
        children: [rI, null !== wI && null !== DI && (0, cI.jsx)(CJ, {
          target: DI,
          placement: hJ[wI.kind],
          onDismiss: iI,
          children: MI
        }, uI)]
      })
    }

    function CJ(II) {
      let {
        target: JI,
        placement: iI,
        onDismiss: rI,
        children: mI
      } = II;
      const {
        t: EI
      } = (0, xI.D)(), gI = (0, pI.useRef)(JI);
      return gI.current = JI, (0, HJ.m)("popup", gI, rI), (0, cI.jsxs)(XJ.i, {
        target: JI,
        placement: iI,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, cI.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, cI.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: LJ,
            alt: "",
            draggable: !1
          }), (0, cI.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: EI(`${nI}:operatorName`)
          }), (0, cI.jsx)(PI.l, {
            onClick: rI,
            ariaLabel: EI(`${nI}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, cI.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: mI
        })]
      })
    }
    const FJ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function NJ(II) {
      let {
        cost: JI,
        loadout: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)();
      return JI.loadoutCostCoins <= 0 && 0 === JI.loadoutCostParts.length ? (0, cI.jsx)("span", {
        className: "LoadoutCost",
        children: pI(`${nI}:loadoutFree`)
      }) : (0, cI.jsxs)("span", {
        className: "LoadoutCost",
        children: [JI.loadoutCostCoins > 0 && (0, cI.jsx)(VI, {
          itemName: CI,
          amount: JI.loadoutCostCoins,
          held: iI.loadoutCoins
        }), JI.loadoutCostParts.map((II => {
          const JI = pJ(iI, II.loadoutPartCurrency);
          return (0, cI.jsx)(VI, {
            itemName: JI.loadoutHeldPartItem,
            amount: II.loadoutPartAmount,
            held: JI.loadoutHeldPartAmount
          }, II.loadoutPartCurrency)
        }))]
      })
    }
    const AJ = {
      loadoutStatFireRate: `${nI}:loadoutUnitPerMinute`,
      loadoutStatReload: `${nI}:loadoutUnitSeconds`,
      loadoutStatResupply: `${nI}:loadoutUnitSeconds`
    };

    function VJ(II) {
      return "loadoutStatPotency" === II.loadoutStatKind ? (0, BI.M)(II.loadoutStatValue) : String(II.loadoutStatValue)
    }

    function bJ(II) {
      var JI;
      let {
        option: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)(), rI = iI.loadoutOptionTiers, mI = null === (JI = rI[0]) || void 0 === JI ? void 0 : JI.loadoutTierStats.map((II => II.loadoutStatKind));
      if (!mI || 0 === mI.length) return null;
      const EI = iI.loadoutOptionOwnedTier,
        gI = (II, JI) => {
          var iI;
          return null === (iI = rI[II]) || void 0 === iI ? void 0 : iI.loadoutTierStats.find((II => II.loadoutStatKind === JI))
        };
      return (0, cI.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, cI.jsx)("thead", {
          children: (0, cI.jsxs)("tr", {
            children: [(0, cI.jsx)("th", {}), rI.map(((II, JI) => (0, cI.jsx)("th", {
              className: MI()({
                Current: JI + 1 === EI,
                Next: JI === EI
              }),
              children: pI(`${nI}:loadoutTier`, {
                tier: (0, BI.M)(JI + 1)
              })
            }, JI)))]
          })
        }), (0, cI.jsx)("tbody", {
          children: mI.map((II => {
            const JI = AJ[II];
            return (0, cI.jsxs)("tr", {
              children: [(0, cI.jsxs)("th", {
                scope: "row",
                children: [pI(`${nI}:${II}`), JI && (0, cI.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: pI(JI)
                })]
              }), rI.map(((JI, iI) => {
                const pI = gI(iI, II),
                  rI = iI > 0 ? gI(iI - 1, II) : void 0,
                  mI = pI && rI ? pI.loadoutStatValue - rI.loadoutStatValue : 0,
                  wI = FJ.has(II) ? mI < 0 : mI > 0,
                  uI = iI === EI;
                return (0, cI.jsxs)("td", {
                  className: MI()({
                    Current: iI + 1 === EI,
                    Next: uI,
                    Gain: wI,
                    Owned: iI < EI
                  }),
                  children: [uI && wI && (0, cI.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: mI < 0 ? "\u25bc" : "\u25b2"
                  }), pI ? VJ(pI) : "-"]
                }, iI)
              }))]
            }, II)
          }))
        })]
      })
    }

    function WJ(II) {
      let {
        view: JI,
        controller: iI,
        slot: pI,
        option: rI
      } = II;
      const {
        t: mI
      } = (0, xI.D)(), EI = JI.loadout, gI = rI.loadoutOptionOwnedTier, wI = rI.loadoutOptionTiers.length, MI = pI.loadoutSlotEquippedId === rI.loadoutOptionId, uI = gI < wI ? rI.loadoutOptionTiers[gI].loadoutTierCost : null, kI = null !== uI && iJ(EI, uI), eI = rI.loadoutOptionId, DI = KJ();
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(jJ, {
          icon: rI.loadoutOptionIcon,
          name: rI.loadoutOptionName,
          status: 0 === gI ? mI(`${nI}:loadoutLocked`) : wI > 1 ? mI(`${nI}:loadoutTier`, {
            tier: (0, BI.M)(gI)
          }) : null,
          locked: 0 === gI,
          equipped: MI
        }), (0, cI.jsx)("p", {
          className: "BoardDescription",
          children: rI.loadoutOptionDescription
        }), (0, cI.jsx)(bJ, {
          option: rI
        }), (0, cI.jsxs)("div", {
          ref: DI("act", eI),
          className: "BoardActions",
          children: [null !== uI && (0, cI.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, cI.jsx)(NJ, {
              cost: uI,
              loadout: EI
            }), (0, cI.jsx)(PI.p, {
              disabled: !kI || JI.pending,
              onClick: () => {
                iI.act(0 === gI ? "loadoutUnlock" : "loadoutUpgrade", eI)
              },
              children: 0 === gI ? mI(`${nI}:loadoutUnlock`) : mI(`${nI}:loadoutUpgrade`, {
                tier: (0, BI.M)(gI + 1)
              })
            })]
          }), null === uI && wI > 1 && (0, cI.jsx)("span", {
            className: "BoardHint",
            children: mI(`${nI}:loadoutMaxed`)
          }), gI > 0 && !MI && (0, cI.jsx)(PI.g, {
            disabled: JI.pending,
            onClick: () => {
              iI.act("loadoutEquip", eI)
            },
            children: mI(`${nI}:loadoutEquip`)
          })]
        })]
      })
    }

    function GJ(II) {
      let {
        view: JI,
        controller: iI,
        perk: pI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), mI = JI.loadout, EI = mJ(mI), gI = pI.loadoutPerkId, wI = KJ();
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(jJ, {
          icon: pI.loadoutPerkIcon,
          name: pI.loadoutPerkName,
          status: pI.loadoutPerkOwned ? null : rI(`${nI}:loadoutLocked`),
          locked: !pI.loadoutPerkOwned,
          equipped: pI.loadoutPerkEquipped
        }), (0, cI.jsx)("p", {
          className: "BoardDescription",
          children: pI.loadoutPerkDescription
        }), (0, cI.jsxs)("div", {
          ref: wI("act", gI),
          className: "BoardActions",
          children: [!pI.loadoutPerkOwned && (0, cI.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, cI.jsx)(NJ, {
              cost: pI.loadoutPerkCost,
              loadout: mI
            }), (0, cI.jsx)(PI.p, {
              disabled: !iJ(mI, pI.loadoutPerkCost) || JI.pending,
              onClick: () => {
                iI.act("loadoutUnlock", gI)
              },
              children: rI(`${nI}:loadoutUnlock`)
            })]
          }), pI.loadoutPerkOwned && !pI.loadoutPerkEquipped && (0, cI.jsx)(PI.g, {
            disabled: EI || JI.pending,
            onClick: () => {
              iI.act("loadoutEquip", gI)
            },
            children: rI(`${nI}:loadoutEquip`)
          }), pI.loadoutPerkOwned && !pI.loadoutPerkEquipped && EI && (0, cI.jsx)("span", {
            className: "BoardHint",
            children: rI(`${nI}:loadoutSocketsFullHint`)
          }), pI.loadoutPerkEquipped && (0, cI.jsx)(PI.V, {
            disabled: JI.pending,
            onClick: () => {
              iI.act("loadoutUnequip", gI)
            },
            children: rI(`${nI}:loadoutUnequip`)
          })]
        })]
      })
    }

    function jJ(II) {
      let {
        icon: JI,
        name: iI,
        status: pI,
        locked: rI,
        equipped: mI
      } = II;
      const {
        t: EI
      } = (0, xI.D)();
      return (0, cI.jsxs)(jI, {
        icon: (0, cI.jsx)(NI, {
          itemName: JI
        }),
        name: iI,
        children: [null !== pI && (0, cI.jsx)("span", {
          className: MI()("LoadoutStatusText", {
            Locked: rI
          }),
          children: pI
        }), mI && (0, cI.jsx)("span", {
          className: "BoardBadge",
          children: EI(`${nI}:loadoutEquippedBadge`)
        })]
      })
    }

    function oJ(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const pI = JI.loadout;
      if ("loadoutPerks" === JI.slot) {
        const II = pI.loadoutPerks.find((II => II.loadoutPerkId === JI.selectedId));
        return (0, cI.jsx)("section", {
          className: "BoardDetail",
          children: II && (0, cI.jsx)(GJ, {
            view: JI,
            controller: iI,
            perk: II
          })
        })
      }
      const rI = rJ(pI, JI.slot),
        mI = rI.loadoutSlotOptions.find((II => II.loadoutOptionId === JI.selectedId));
      return (0, cI.jsx)("section", {
        className: "BoardDetail",
        children: mI && (0, cI.jsx)(WJ, {
          view: JI,
          controller: iI,
          slot: rI,
          option: mI
        })
      })
    }

    function fJ(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)(), rI = JI.loadout, mI = KJ();
      return (0, cI.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": pI(`${nI}:loadoutKit`),
        children: [rI.loadoutSlots.map((II => {
          const rI = II.loadoutSlotOptions.find((JI => JI.loadoutOptionId === II.loadoutSlotEquippedId));
          return (0, cI.jsxs)("button", {
            ref: mI("section", II.loadoutSlotKind),
            type: "button",
            className: MI()("LoadoutKitSlot", {
              Selected: JI.slot === II.loadoutSlotKind
            }),
            onClick: () => {
              iI.selectSlot(II.loadoutSlotKind)
            },
            children: [(0, cI.jsx)("span", {
              className: "LoadoutKitIcon",
              children: rI && (0, cI.jsx)(NI, {
                itemName: rI.loadoutOptionIcon
              })
            }), (0, cI.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, cI.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, cI.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: pI(qJ[II.loadoutSlotKind])
                }), rI && (0, cI.jsx)(IJ.c, {
                  owned: rI.loadoutOptionOwnedTier,
                  total: rI.loadoutOptionTiers.length
                })]
              }), (0, cI.jsx)("span", {
                className: "LoadoutKitName",
                children: null === rI || void 0 === rI ? void 0 : rI.loadoutOptionName
              })]
            })]
          }, II.loadoutSlotKind)
        })), (0, cI.jsx)(sJ, {
          view: JI,
          controller: iI
        })]
      })
    }

    function sJ(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const {
        t: pI
      } = (0, xI.D)(), rI = JI.loadout, mI = rI.loadoutPerks.filter((II => II.loadoutPerkEquipped)), EI = KJ();
      return (0, cI.jsxs)("button", {
        ref: EI("section", "loadoutPerks"),
        type: "button",
        className: MI()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === JI.slot
        }),
        onClick: () => {
          iI.selectSlot("loadoutPerks")
        },
        children: [(0, cI.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, cI.jsx)("span", {
            className: "LoadoutKitLabel",
            children: pI(qJ.loadoutPerks)
          }), (0, cI.jsx)("span", {
            className: "LoadoutPerkCount",
            children: pI(`${nI}:loadoutPerkCount`, {
              equipped: String(mI.length),
              max: String(rI.loadoutMaxPerks)
            })
          })]
        }), (0, cI.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: rI.loadoutMaxPerks
          }, ((II, JI) => {
            const iI = mI[JI];
            return (0, cI.jsxs)("span", {
              className: MI()("LoadoutSocket", {
                Filled: iI,
                Empty: !iI
              }),
              children: [(0, cI.jsx)("span", {
                className: "LoadoutSocketWell",
                children: iI && (0, cI.jsx)(NI, {
                  itemName: iI.loadoutPerkIcon
                })
              }), (0, cI.jsx)("span", {
                className: "LoadoutSocketName",
                children: iI ? iI.loadoutPerkName : pI(`${nI}:loadoutPerkSocketEmpty`)
              })]
            }, JI)
          }))
        })]
      })
    }

    function tJ(II) {
      let {
        icon: JI,
        name: iI,
        selected: pI,
        equipped: rI,
        locked: mI,
        ownedTier: EI,
        tiers: gI,
        buttonRef: wI,
        onSelect: MI
      } = II;
      const {
        t: uI
      } = (0, xI.D)();
      return (0, cI.jsxs)(GI, {
        icon: (0, cI.jsx)(NI, {
          itemName: JI
        }),
        name: iI,
        selected: pI,
        locked: mI,
        buttonRef: wI,
        onSelect: MI,
        children: [rI && (0, cI.jsx)("span", {
          className: "BoardBadge",
          children: uI(`${nI}:loadoutEquippedBadge`)
        }), mI && (0, cI.jsx)("span", {
          className: "BoardBadge Muted",
          children: uI(`${nI}:loadoutLocked`)
        }), !mI && (0, cI.jsx)(IJ.c, {
          owned: EI,
          total: gI
        })]
      })
    }

    function SJ(II) {
      let {
        view: JI,
        controller: iI
      } = II;
      const pI = JI.loadout,
        rI = KJ();
      if ("loadoutPerks" === JI.slot) return (0, cI.jsx)("div", {
        className: "BoardTiles",
        children: pI.loadoutPerks.map((II => (0, cI.jsx)(tJ, {
          icon: II.loadoutPerkIcon,
          name: II.loadoutPerkName,
          selected: JI.selectedId === II.loadoutPerkId,
          equipped: II.loadoutPerkEquipped,
          locked: !II.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: rI("Le", II.loadoutPerkId),
          onSelect: () => {
            iI.select(II.loadoutPerkId)
          }
        }, II.loadoutPerkId)))
      });
      const mI = rJ(pI, JI.slot);
      return (0, cI.jsx)("div", {
        className: "BoardTiles",
        children: mI.loadoutSlotOptions.map((II => (0, cI.jsx)(tJ, {
          icon: II.loadoutOptionIcon,
          name: II.loadoutOptionName,
          selected: JI.selectedId === II.loadoutOptionId,
          equipped: mI.loadoutSlotEquippedId === II.loadoutOptionId,
          locked: 0 === II.loadoutOptionOwnedTier,
          ownedTier: II.loadoutOptionOwnedTier,
          tiers: II.loadoutOptionTiers.length,
          buttonRef: rI("Le", II.loadoutOptionId),
          onSelect: () => {
            iI.select(II.loadoutOptionId)
          }
        }, II.loadoutOptionId)))
      })
    }

    function TJ(II) {
      let {
        loadout: JI
      } = II;
      return (0, cI.jsx)(oI, {
        coins: JI.loadoutCoins,
        children: JI.loadoutHeldParts.filter((II => II.loadoutHeldPartAmount > 0)).map((II => (0, cI.jsx)(VI, {
          itemName: II.loadoutHeldPartItem,
          amount: II.loadoutHeldPartAmount
        }, II.loadoutHeldPartCurrency)))
      })
    }

    function dJ(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, uI.h)(eJ, JI.getSnapshot()),
        {
          t: pI
        } = (0, xI.D)();
      if (null === iI.loadout) return null;
      const rI = iI.notice;
      return (0, cI.jsx)(nJ, {
        view: iI,
        onDismiss: JI.dismiss,
        children: (0, cI.jsxs)(FI, {
          open: iI.open,
          onDismiss: JI.dismiss,
          title: pI(`${nI}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, cI.jsx)(TJ, {
            loadout: iI.loadout
          }),
          statusRefused: null === rI || void 0 === rI ? void 0 : rI.loadoutNoticeRefused,
          status: (0, cI.jsxs)(cI.Fragment, {
            children: [(0, cI.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: pI(`${nI}:loadoutRadioBadge`)
            }), null !== rI && pI(`${nI}:${rI.loadoutNoticeKey}`, {
              name: rI.loadoutNoticeName,
              tier: (0, BI.M)(rI.loadoutNoticeTier),
              max: String(iI.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, cI.jsx)(fJ, {
            view: iI,
            controller: JI
          }), (0, cI.jsx)(SJ, {
            view: iI,
            controller: JI
          }), (0, cI.jsx)(oJ, {
            view: iI,
            controller: JI
          })]
        })
      })
    }

    function aJ(II, JI, iI) {
      const pI = II.locatorEntries.find((II => II.locatorEntryId === iI));
      if (!pI) return null;
      const rI = pI.locatorEntryName;
      if ("locatorDisarm" === JI) return pI.locatorEntryArmed ? {
        board: OJ(II, null),
        notice: YJ("locatorNoticeDisarmed", rI)
      } : null;
      if ("locatorArm" === JI) return pI.locatorEntryOwned && !pI.locatorEntryArmed ? {
        board: OJ(II, iI),
        notice: YJ("locatorNoticeArmed", rI)
      } : null;
      if (pI.locatorEntryOwned || II.locatorCoins < pI.locatorEntryPrice) return null;
      const mI = OJ({
        ...II,
        locatorCoins: II.locatorCoins - pI.locatorEntryPrice
      }, iI);
      return {
        board: {
          ...mI,
          locatorEntries: mI.locatorEntries.map((II => II.locatorEntryId === iI ? {
            ...II,
            locatorEntryOwned: !0
          } : II))
        },
        notice: YJ("locatorNoticeBought", rI)
      }
    }

    function OJ(II, JI) {
      return {
        ...II,
        locatorEntries: II.locatorEntries.map((II => {
          const iI = II.locatorEntryId === JI;
          return II.locatorEntryArmed === iI ? II : {
            ...II,
            locatorEntryArmed: iI
          }
        }))
      }
    }

    function YJ(II, JI) {
      return {
        locatorNoticeKey: II,
        locatorNoticeRefused: !1,
        locatorNoticeName: JI
      }
    }
    const RJ = "containmentLocatorView";
    class QJ extends JJ {
      constructor(II, JI, iI, pI) {
        super(II, JI, iI, pI, ((II, JI) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: II,
            locatorAnomalyId: JI
          }
        })), aJ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(II) {
        return II.locatorMessageOpens
      }
      messageNotice(II) {
        return II.locatorNotice
      }
      openingSelection(II) {
        var JI;
        const iI = II.locatorEntries;
        return (null !== (JI = iI.find((II => II.locatorEntryArmed))) && void 0 !== JI ? JI : iI[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.requests.isPending(),
          notice: this.notice
        }
      }
    }
    const UJ = {
        locatorContained: `${nI}:locatorFlavourContained`,
        locatorEncountered: `${nI}:locatorFlavourEncountered`,
        locatorUnseen: `${nI}:locatorFlavourUnseen`
      },
      lJ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${nI}:locatorAttunedNormal`,
        codexHardOnly: `${nI}:locatorAttunedHard`
      };

    function vJ() {
      return (0, cI.jsx)(cI.Fragment, {
        children: Array.from({
          length: 5
        }, ((II, JI) => (0, cI.jsx)("span", {
          className: "LocatorFly",
          children: (0, cI.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, JI)))
      })
    }

    function zJ(II) {
      let {
        entry: JI
      } = II;
      const {
        t: iI
      } = (0, xI.D)();
      return JI.locatorEntryArmed ? (0, cI.jsx)("span", {
        className: "BoardBadge Armed",
        children: iI(`${nI}:locatorArmedBadge`)
      }) : JI.locatorEntryOwned ? (0, cI.jsx)("span", {
        className: "BoardBadge",
        children: iI(`${nI}:locatorOwnedBadge`)
      }) : null
    }

    function BJ(II) {
      let {
        entry: JI,
        coins: iI,
        inTile: pI = !1
      } = II;
      return (0, cI.jsx)(VI, {
        itemName: CI,
        amount: JI.locatorEntryPrice,
        held: iI,
        inTile: pI
      })
    }

    function Ii(II) {
      let {
        view: JI,
        controller: iI,
        entry: pI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), mI = pI.locatorEntryId, EI = JI.locators.locatorEntries.find((II => II.locatorEntryArmed && II !== pI));
      return (0, cI.jsxs)("div", {
        className: "BoardActions",
        children: [pI.locatorEntryArmed && (0, cI.jsx)(PI.V, {
          disabled: JI.pending,
          onClick: () => {
            iI.act("locatorDisarm", mI)
          },
          children: rI(`${nI}:locatorDisarm`)
        }), pI.locatorEntryOwned && !pI.locatorEntryArmed && (0, cI.jsx)(PI.g, {
          disabled: JI.pending,
          onClick: () => {
            iI.act("locatorArm", mI)
          },
          children: rI(`${nI}:locatorArm`)
        }), !pI.locatorEntryOwned && (0, cI.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, cI.jsx)(BJ, {
            entry: pI,
            coins: JI.locators.locatorCoins
          }), (0, cI.jsx)(PI.p, {
            disabled: JI.locators.locatorCoins < pI.locatorEntryPrice || JI.pending,
            onClick: () => {
              iI.act("locatorBuy", mI)
            },
            children: rI(`${nI}:locatorBuy`)
          })]
        }), EI && !pI.locatorEntryArmed && (0, cI.jsx)("span", {
          className: "BoardHint",
          children: rI(`${nI}:locatorReplacesHint`, {
            name: EI.locatorEntryName
          })
        })]
      })
    }

    function Ji(II) {
      let {
        entry: JI
      } = II;
      return "locatorUnseen" === JI.locatorEntryStanding ? (0, cI.jsx)(NI, {
        itemName: "Compass"
      }) : (0, cI.jsx)(AI, {
        anomalyId: JI.locatorEntryId,
        caught: "locatorContained" === JI.locatorEntryStanding
      })
    }

    function ii(II) {
      let {
        view: JI,
        controller: iI,
        entry: pI
      } = II;
      const {
        t: rI
      } = (0, xI.D)(), mI = lJ[pI.locatorEntryDifficulty];
      return (0, cI.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, cI.jsxs)("div", {
          className: MI()("LocatorLabel", {
            Armed: pI.locatorEntryArmed
          }),
          children: [(0, cI.jsx)(jI, {
            icon: (0, cI.jsx)(Ji, {
              entry: pI
            }),
            name: rI(`${nI}:locatorName`, {
              name: pI.locatorEntryName
            }),
            children: (0, cI.jsx)(zJ, {
              entry: pI
            })
          }), (0, cI.jsx)("p", {
            className: "BoardDescription",
            children: rI(pI.locatorEntryArmed ? `${nI}:locatorFlavourArmed` : UJ[pI.locatorEntryStanding])
          }), null !== mI && (0, cI.jsx)("p", {
            className: "LocatorAttuned",
            children: rI(mI)
          }), (0, cI.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: rI(`${nI}:locatorUsage`)
          })]
        }), (0, cI.jsx)(Ii, {
          view: JI,
          controller: iI,
          entry: pI
        })]
      })
    }

    function ri(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, uI.h)(RJ, JI.getSnapshot()),
        {
          t: pI
        } = (0, xI.D)(),
        rI = iI.locators;
      if (null === rI) return null;
      const mI = rI.locatorEntries.find((II => II.locatorEntryId === iI.selectedId)),
        EI = iI.notice;
      return (0, cI.jsxs)(FI, {
        open: iI.open,
        onDismiss: JI.dismiss,
        title: pI(`${nI}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, cI.jsx)(vJ, {}),
        headerExtra: (0, cI.jsx)(oI, {
          coins: rI.locatorCoins
        }),
        statusRefused: null === EI || void 0 === EI ? void 0 : EI.locatorNoticeRefused,
        status: (0, cI.jsxs)(cI.Fragment, {
          children: [(0, cI.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: pI(`${nI}:locatorKeeperName`)
          }), null !== EI && pI(`${nI}:${EI.locatorNoticeKey}`, {
            name: EI.locatorNoticeName
          })]
        }),
        children: [(0, cI.jsx)("div", {
          className: "BoardTiles",
          children: rI.locatorEntries.map((II => (0, cI.jsxs)(GI, {
            icon: (0, cI.jsx)(Ji, {
              entry: II
            }),
            name: II.locatorEntryName,
            selected: II === mI,
            locked: !1,
            className: MI()("LocatorTag", {
              Armed: II.locatorEntryArmed
            }),
            onSelect: () => {
              JI.select(II.locatorEntryId)
            },
            children: [(0, cI.jsx)(zJ, {
              entry: II
            }), !II.locatorEntryOwned && (0, cI.jsx)(BJ, {
              entry: II,
              coins: rI.locatorCoins,
              inTile: !0
            })]
          }, II.locatorEntryId)))
        }), (0, cI.jsx)(ii, {
          view: iI,
          controller: JI,
          entry: mI
        })]
      })
    }

    function mi(II) {
      let {
        loadout: JI,
        codex: iI,
        locator: pI
      } = II;
      return (0, cI.jsxs)(cI.Fragment, {
        children: [(0, cI.jsx)(dJ, {
          controller: JI
        }), (0, cI.jsx)(zI, {
          controller: iI
        }), (0, cI.jsx)(ri, {
          controller: pI
        })]
      })
    }
    var Ei = iI(47009);
    class gi {
      constructor(II) {
        this.sendMessageToServer = II, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(II, JI) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, JI(), this.notify()
        }), Ei.b), this.sendMessageToServer(II), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const II of this.listeners) II()
      }
    }
    var wi = iI(67110);
    const Mi = new Map([
      ["npc_general", LJ],
      ["npc_tentacle_guy", wi]
    ]);

    function ui(II) {
      const JI = Mi.get(II);
      if (void 0 === JI) return null;
      const iI = document.createElement("img");
      return iI.src = JI, iI.alt = "", iI.draggable = !1, iI.style.imageRendering = "pixelated", iI
    }
    const xi = function() {
      let II, JI = !1,
        iI = null,
        wI = null;
      const MI = [],
        uI = II => {
          for (const JI of MI) JI !== II && JI.close();
          (0, gI.G)()
        },
        xI = II => {
          II && (0, gI.p)()
        },
        kI = new gi((JI => {
          II.sendMessageToServer(JI.messageType, JI.data)
        })),
        eI = new PJ((II => {
          EI.p.Mx(eJ, II, !0)
        }), uI, xI, kI),
        PI = new tI((II => {
          EI.p.Mx(sI, II, !0)
        }), uI, xI),
        DI = new QJ((II => {
          EI.p.Mx(RJ, II, !0)
        }), uI, xI, kI);
      MI.push(eI, PI, DI);
      return {
        onCreate: JI => {
          II = JI, iI = (0, gI.S)(null, {
            content: (0, pI.createElement)(mi, {
              loadout: eI,
              codex: PI,
              locator: DI
            }),
            onClose: () => {
              for (const II of MI) II.close()
            }
          }), wI = (0, mI.g)(ui)
        },
        onReceivedMessageFromServer: (II, JI) => {
          "containmentLoadout" === II ? eI.jx(JI) : "containmentLoadoutClose" === II ? eI.isOpen() && (eI.close(), (0, gI.n)()) : "containmentCodex" === II ? PI.jx(JI) : "containmentLocator" === II && DI.jx(JI)
        },
        Tx: () => {
          JI || rI.d.get("loadingOverlayVisible") || (JI = !0, II.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var II, JI;
          null === (II = iI) || void 0 === II || II(), iI = null, null === (JI = wI) || void 0 === JI || JI(), wI = null;
          for (const iI of MI) iI.dispose();
          kI.dispose()
        }
      }
    }
  },
  38581: (II, JI, iI) => {
    iI.d(JI, {
      A: () => oI,
      E: () => fI,
      F: () => GI,
      G: () => sI,
      b: () => wI,
      c: () => NI,
      g: () => gI,
      j: () => WI,
      k: () => CI,
      n: () => KI,
      o: () => bI,
      q: () => VI,
      t: () => nI,
      x: () => jI
    });
    var pI = iI(32);
    const rI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gI = mI.filter((II => "docsButton" !== II)),
      wI = EI.filter((II => "aiHelperButton" !== II)),
      MI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let kI = null,
      eI = null;
    const PI = new Set,
      DI = new Set;
    let LI = null;
    const XI = new Set,
      HI = new Set;

    function qI() {
      HI.forEach((II => {
        II()
      }))
    }

    function hI() {
      if (!kI) {
        const II = pI.g.getItem(MI);
        kI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return kI
    }

    function ZI(II) {
      const JI = hI();
      JI[II] || (kI = {
        ...JI,
        [II]: !0
      }, pI.g.setItem(MI, kI))
    }

    function KI(II) {
      return "docsOverview" === II ? mI : "aiHelperOverview" === II ? EI : eI ? rI[eI] : []
    }

    function yI(II) {
      return ("worldCodeButton" !== II || !hI().worldCodeIntroShown) && !XI.has(II)
    }

    function cI(II) {
      var JI;
      return (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II ? LI.stepsDone : PI
    }

    function nI(II, JI) {
      if (! function(II) {
          return LI ? LI.name === II : "welcome" === II
        }(II) || !yI(JI) || cI(II).has(JI)) return !1;
      if (LI) return !0;
      const iI = uI[JI];
      return iI ? !hI()[iI] || DI.has(JI) : !hI()[xI[II]]
    }

    function CI(II) {
      var JI;
      return null !== (JI = KI(II).find((JI => nI(II, JI)))) && void 0 !== JI ? JI : null
    }

    function FI(II) {
      var JI;
      ZI(xI[II]), (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II && (LI = null)
    }

    function NI(II) {
      const JI = (LI ? [LI.name] : ["welcome", "docsOverview"]).find((JI => CI(JI) === II));
      if (!JI) return;
      cI(JI).add(II);
      const iI = uI[II];
      iI && (ZI(iI), LI || DI.add(II)), null === CI(JI) && FI(JI), qI()
    }

    function AI(II, JI) {
      const iI = KI(II),
        pI = cI(II);
      for (let rI = iI.indexOf(JI) - 1; rI >= 0; rI--)
        if (pI.has(iI[rI]) && yI(iI[rI])) return iI[rI];
      return null
    }

    function VI(II, JI) {
      return null !== AI(II, JI)
    }

    function bI(II, JI) {
      const iI = AI(II, JI);
      iI && (cI(II).delete(iI), qI())
    }

    function WI(II) {
      FI(II), "welcome" === II && KI("welcome").forEach((II => {
        const JI = uI[II];
        JI && ZI(JI)
      })), qI()
    }

    function GI(II) {
      LI = {
        name: II,
        stepsDone: new Set
      }, qI()
    }

    function jI() {
      (LI || 0 !== PI.size || 0 !== DI.size) && (LI = null, PI.clear(), DI.clear(), qI())
    }

    function oI(II, JI) {
      const iI = JI ? II : eI === II ? null : eI;
      iI !== eI && (eI = iI, qI())
    }

    function fI(II, JI) {
      XI.has(II) === JI && (JI ? XI.delete(II) : XI.add(II), qI())
    }

    function sI(II) {
      return HI.add(II), () => {
        HI.delete(II)
      }
    }
  },
  66972: (II, JI, iI) => {
    II.exports = iI.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66974: (II, JI, iI) => {
    II.exports = iI.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66983: (II, JI, iI) => {
    II.exports = iI.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66986: (II, JI, iI) => {
    II.exports = iI.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66994: (II, JI, iI) => {
    II.exports = iI.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66998: (II, JI, iI) => {
    II.exports = iI.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  67006: (II, JI, iI) => {
    II.exports = iI.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  67015: (II, JI, iI) => {
    II.exports = iI.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  67024: (II, JI, iI) => {
    II.exports = iI.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  67029: (II, JI, iI) => {
    II.exports = iI.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  67037: (II, JI, iI) => {
    II.exports = iI.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  67044: (II, JI, iI) => {
    II.exports = iI.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  67049: (II, JI, iI) => {
    II.exports = iI.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  67055: (II, JI, iI) => {
    II.exports = iI.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  67057: (II, JI, iI) => {
    II.exports = iI.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  67062: (II, JI, iI) => {
    II.exports = iI.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  67064: (II, JI, iI) => {
    II.exports = iI.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  67067: (II, JI, iI) => {
    II.exports = iI.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  67076: (II, JI, iI) => {
    II.exports = iI.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  67084: (II, JI, iI) => {
    II.exports = iI.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  67092: (II, JI, iI) => {
    II.exports = iI.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  67099: (II, JI, iI) => {
    II.exports = iI.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  67110: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);