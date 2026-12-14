export const id = 18;
export const ids = [18];
export const modules = {
  64318: (TT, wT, NT) => {
    var dT = {
      "./breach-zero-uncaught.webp": 64322,
      "./breach-zero.webp": 64328,
      "./brood-father-uncaught.webp": 64332,
      "./brood-father.webp": 64335,
      "./carousel-uncaught.webp": 64338,
      "./carousel.webp": 64346,
      "./deadlock-uncaught.webp": 64352,
      "./deadlock.webp": 64354,
      "./doom-warlord-uncaught.webp": 64359,
      "./doom-warlord.webp": 64368,
      "./frost-revenant-uncaught.webp": 64374,
      "./frost-revenant.webp": 64381,
      "./hollow-choir-uncaught.webp": 64389,
      "./hollow-choir.webp": 64395,
      "./magma-warden-uncaught.webp": 64399,
      "./magma-warden.webp": 64406,
      "./patient-zero-uncaught.webp": 64409,
      "./patient-zero.webp": 64416,
      "./siege-engine-uncaught.webp": 64424,
      "./siege-engine.webp": 64429,
      "./warp-stalker-uncaught.webp": 64432,
      "./warp-stalker.webp": 64441
    };

    function yT(TT) {
      var wT = rT(TT);
      return NT(wT)
    }

    function rT(TT) {
      if (!NT.o(dT, TT)) {
        var wT = new Error("Cannot find module '" + TT + "'");
        throw wT.code = "MODULE_NOT_FOUND", wT
      }
      return dT[TT]
    }
    yT.keys = function() {
      return Object.keys(dT)
    }, yT.resolve = rT, TT.exports = yT, yT.id = 64318
  },
  37393: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(1513);

    function xT(TT) {
      let {
        owned: wT,
        total: NT
      } = TT;
      return NT <= 1 ? null : (0, rT.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: NT
        }, ((TT, NT) => (0, rT.jsx)("span", {
          className: yT()("TierPip", {
            Filled: NT < wT
          })
        }, NT)))
      })
    }
  },
  37178: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => XT,
      e: () => fT,
      f: () => kT,
      i: () => BT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(93),
      YT = NT(1741),
      GT = NT(1828),
      oT = NT(1734),
      VT = NT(1520),
      hT = NT(1414),
      mT = NT(37185),
      WT = NT(1513);

    function BT(TT) {
      const [wT, NT] = (0, rT.useState)((() => (0, mT.m)(TT)));
      return (0, rT.useEffect)((() => (NT((0, mT.m)(TT)), (0, mT.F)((() => {
        NT((0, mT.m)(TT))
      })))), [TT]), wT
    }

    function FT(TT, wT) {
      "function" === typeof TT ? TT(wT) : TT && (TT.current = wT)
    }

    function RT(TT) {
      let {
        tutorial: wT,
        step: NT,
        enabled: dT = !0
      } = TT;
      const yT = BT(wT);
      return dT && yT === NT
    }

    function ST(TT, wT) {
      const NT = (0, mT.o)(TT),
        dT = NT.indexOf(wT);
      return !NT.slice(dT + 1).some((wT => (0, mT.w)(TT, wT)))
    }

    function AT(TT, wT, NT, dT) {
      let {
        tutorial: yT,
        step: rT,
        waitForClick: xT = !1,
        onPrevious: YT
      } = TT;
      const GT = wT && (0, mT.s)(yT, rT),
        oT = wT && !ST(yT, rT),
        hT = xT ? dT : NT;
      let WT = null;
      GT ? WT = () => {
        null === YT || void 0 === YT || YT(), (0, mT.r)(yT, rT)
      } : oT && (WT = () => {
        (0, mT.k)(yT)
      }), (0, VT.m)("popup", null !== hT && void 0 !== hT ? hT : NT, WT, wT && null !== hT, null, GT ? void 0 : "controller:menusSkipTutorial")
    }

    function DT(TT) {
      let {
        tutorial: wT,
        step: NT,
        text: dT,
        waitForClick: yT = !1,
        onPrevious: rT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)(), YT = ST(wT, NT);
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, WT.jsx)("div", {
          className: "TutorialStepText",
          children: dT
        }), (0, WT.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, mT.s)(wT, NT) && (0, WT.jsx)(GT.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === rT || void 0 === rT || rT(), (0, mT.r)(wT, NT)
            },
            children: xT("tutorial:back")
          }), !yT && (0, WT.jsx)(GT.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, mT.f)(NT)
            },
            padDefaultFocus: !0,
            children: xT(YT ? "tutorial:done" : "tutorial:next")
          }), !YT && (0, WT.jsx)(GT.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, mT.k)(wT)
            },
            children: xT("tutorial:skip")
          })]
        })]
      })
    }
    const MT = 6;

    function uT(TT) {
      let {
        rect: wT,
        margin: NT
      } = TT;
      const dT = Math.max(0, wT.top - NT),
        yT = wT.bottom + NT,
        rT = Math.max(0, wT.left - NT),
        xT = wT.right + NT;
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dT
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: yT,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dT,
            left: 0,
            width: rT,
            height: yT - dT
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dT,
            left: xT,
            right: 0,
            height: yT - dT
          }
        })]
      })
    }

    function fT(TT) {
      let {
        target: wT,
        placement: NT,
        boxRef: dT,
        className: GT,
        spotlight: VT = !0,
        spotlightMargin: hT = MT,
        children: mT
      } = TT;
      const {
        getArrowProps: BT,
        getTooltipProps: FT,
        setTooltipRef: RT,
        setTriggerRef: ST,
        update: AT
      } = (0, YT.c)({
        placement: NT,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hT]
      });
      (0, rT.useLayoutEffect)((() => {
        ST(wT)
      }), [wT, ST]);
      const DT = function(TT, wT) {
        const [NT, dT] = (0, rT.useState)(null);
        return (0, rT.useEffect)((() => {
          if (!wT || !TT) return void dT(null);
          let NT = 0,
            yT = null;
          const rT = () => {
            const wT = TT.getBoundingClientRect();
            yT && wT.left === yT.left && wT.top === yT.top && wT.width === yT.width && wT.height === yT.height || (yT = wT, dT(wT)), NT = requestAnimationFrame(rT)
          };
          return rT(), () => {
            cancelAnimationFrame(NT)
          }
        }), [TT, wT]), NT
      }(wT, VT);
      (0, rT.useEffect)((() => {
        null === AT || void 0 === AT || AT()
      }), [DT, AT]), (0, rT.useEffect)((() => {
        if (VT || !wT || !AT) return;
        const TT = new ResizeObserver((() => {
          AT()
        }));
        return TT.observe(wT), wT.parentElement && TT.observe(wT.parentElement), () => {
          TT.disconnect()
        }
      }), [wT, VT, AT]), (0, rT.useEffect)((() => {
        VT && (null === wT || void 0 === wT || wT.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wT, VT]);
      const fT = (0, rT.useCallback)((TT => {
        RT(TT), dT && (dT.current = TT)
      }), [RT, dT]);
      return (0, xT.createPortal)((0, WT.jsxs)(WT.Fragment, {
        children: [DT && (0, WT.jsx)(uT, {
          rect: DT,
          margin: hT
        }), (0, WT.jsxs)("div", {
          ref: fT,
          ...FT({
            className: yT()("tooltip-container SmallTextLight TutorialStep", GT)
          }),
          children: [mT, (0, WT.jsx)("div", {
            ...BT({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, oT.i)())
    }
    const kT = (0, rT.forwardRef)((function(TT, wT) {
      let {
        placement: NT = "right",
        children: dT,
        ...yT
      } = TT;
      const xT = RT(yT),
        YT = (0, rT.useRef)(null),
        GT = (0, rT.useRef)(null);
      AT(yT, xT, YT, GT);
      const [oT, VT] = (0, rT.useState)(null), hT = dT.ref, mT = (0, rT.useCallback)((TT => {
        GT.current = TT, VT(TT), FT(wT, TT), FT(hT, TT)
      }), [wT, hT]);
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, rT.cloneElement)(dT, {
          ref: mT
        }), xT && (0, WT.jsx)(fT, {
          target: oT,
          placement: NT,
          boxRef: YT,
          children: (0, WT.jsx)(DT, {
            ...yT
          })
        })]
      })
    }));

    function XT(TT) {
      const wT = RT(TT),
        NT = (0, rT.useRef)(null);
      return AT(TT, wT, NT, null), wT ? (0, xT.createPortal)((0, WT.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, WT.jsx)("div", {
          ref: NT,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, WT.jsx)(DT, {
            ...TT
          })
        })
      }), (0, oT.i)()) : null
    }
  },
  64446: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => dT
    });
    class dT {
      constructor(TT, wT, NT) {
        this.Xh = TT, this.beforeOpen = wT, this.afterClose = NT, this.open = !1, this.kW = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.kW && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(TT) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(TT)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.kW = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.kW || (this.snapshot = this.buildSnapshot(), this.Xh(this.snapshot))
      }
    }
  },
  64314: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => hN
    });
    var dT = NT(78);
    var yT = NT(26),
      rT = NT(2622),
      xT = NT(32),
      YT = NT(4103),
      GT = NT(1318),
      oT = NT.n(GT),
      VT = NT(1826),
      hT = NT(1414),
      mT = NT(6490),
      WT = NT(1844),
      BT = NT(1828),
      FT = NT(2628),
      RT = NT(1734),
      ST = NT(2445),
      AT = NT(2541),
      DT = NT(147);
    const MT = NT(64318),
      uT = Object.fromEntries(MT.keys().map((TT => [TT.replace(/^\.\/(.*)\.webp$/, "$1"), MT(TT)]))),
      fT = new Set;

    function kT(TT, wT) {
      const NT = wT ? TT : `${TT}-uncaught`,
        dT = (0, DT.b)(uT, NT);
      return void 0 !== dT || fT.has(NT) || (fT.add(NT), console.warn(`Containment Breach has no mugshot ${NT}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), dT
    }
    var XT = NT(1513);
    const UT = "containmentBreach",
      lT = "Gold Coin";

    function bT(TT) {
      let {
        open: wT,
        onDismiss: NT,
        title: dT,
        className: yT,
        decor: rT,
        headerExtra: xT,
        status: YT,
        statusRefused: GT = !1,
        children: VT
      } = TT;
      const hT = `${yT}Title`;
      return (0, XT.jsx)(mT.e, {
        show: wT,
        close: NT,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, XT.jsxs)("section", {
          className: oT()("ContainmentBoardPanel", yT),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": hT,
          children: [rT && (0, XT.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: rT
          }), (0, XT.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, XT.jsx)("h2", {
              id: hT,
              className: "VisuallyHidden",
              children: dT
            }), xT, (0, XT.jsx)(BT.k, {
              onClick: NT
            })]
          }), (0, XT.jsx)("div", {
            className: "BoardBody",
            children: VT
          }), void 0 !== YT && (0, XT.jsx)("footer", {
            className: oT()("BoardStatus", {
              Refused: GT
            }),
            children: YT
          })]
        })
      })
    }

    function gT(TT) {
      let {
        itemName: wT
      } = TT;
      return (0, XT.jsx)(FT.b, {
        itemName: wT,
        amount: 0
      })
    }

    function eT(TT) {
      let {
        anomalyId: wT,
        caught: NT
      } = TT;
      const yT = (0, dT.useRef)(null);
      return (0, WT.e)(yT, !NT), (0, XT.jsx)("span", {
        ref: yT,
        className: oT()("BoardMugshot", {
          Uncaught: !NT
        }),
        children: (0, XT.jsx)("img", {
          src: kT(wT, NT),
          alt: "",
          draggable: !1
        })
      })
    }

    function LT(TT) {
      let {
        itemName: wT,
        amount: NT,
        held: dT,
        inTile: yT = !1
      } = TT;
      return (0, XT.jsx)(RT.e, {
        delayShow: 200,
        hoverOnly: yT,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, XT.jsx)(iT, {
          itemName: wT,
          amount: NT,
          held: dT
        }),
        children: (0, XT.jsxs)("span", {
          className: oT()("BoardChip", {
            Short: void 0 !== dT && dT < NT
          }),
          children: [(0, XT.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, XT.jsx)(gT, {
              itemName: wT
            })
          }), NT.toLocaleString()]
        })
      })
    }
    const ET = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function iT(TT) {
      var wT;
      let {
        itemName: NT,
        amount: dT,
        held: yT
      } = TT;
      const {
        t: rT
      } = (0, hT.G)(), xT = (0, AT.i)("itemInfo", (TT => TT[NT])), {
        lore: YT,
        droppedBy: GT
      } = function(TT) {
        if ("string" !== typeof TT) return {
          lore: TT,
          droppedBy: null
        };
        const wT = ET.exec(TT);
        return null === wT ? {
          lore: TT,
          droppedBy: null
        } : {
          lore: "" === wT[1] ? void 0 : wT[1],
          droppedBy: wT[2]
        }
      }(null === xT || void 0 === xT ? void 0 : xT.description);
      return (0, XT.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, XT.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, XT.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, XT.jsx)(gT, {
              itemName: NT
            })
          }), (0, XT.jsx)(ST.d, {
            text: null !== (wT = null === xT || void 0 === xT ? void 0 : xT.displayName) && void 0 !== wT ? wT : NT,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== YT || null !== GT) && (0, XT.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== YT && (0, XT.jsx)(ST.d, {
            text: YT,
            className: "BoardChipTooltipDescription"
          }), null !== GT && (0, XT.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, XT.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: rT(`${UT}:chipDroppedBy`)
            }), GT]
          })]
        }), void 0 !== yT && (0, XT.jsxs)("div", {
          className: oT()("BoardChipTooltipHeld", {
            Short: yT < dT
          }),
          children: [(0, XT.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: rT(`${UT}:chipYouHave`)
          }), (0, XT.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, XT.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: yT.toLocaleString()
            }), ` / ${dT.toLocaleString()}`]
          }), (0, XT.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, XT.jsx)("span", {
              style: {
                width: (dT > 0 ? 100 * Math.min(1, yT / dT) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function cT(TT) {
      let {
        icon: wT,
        name: NT,
        selected: dT,
        locked: yT,
        className: rT,
        buttonRef: xT,
        onSelect: YT,
        children: GT
      } = TT;
      return (0, XT.jsxs)("button", {
        ref: xT,
        type: "button",
        className: oT()("BoardTile", rT, {
          Selected: dT,
          Locked: yT
        }),
        onClick: YT,
        children: [(0, XT.jsx)("span", {
          className: "BoardTileIcon",
          children: wT
        }), (0, XT.jsx)("span", {
          className: "BoardTileName",
          children: NT
        }), GT]
      })
    }

    function KT(TT) {
      let {
        icon: wT,
        name: NT,
        children: dT
      } = TT;
      return (0, XT.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, XT.jsx)("span", {
          className: "BoardDetailIcon",
          children: wT
        }), (0, XT.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, XT.jsx)("h3", {
            children: NT
          }), (0, XT.jsx)("span", {
            className: "BoardDetailStatus",
            children: dT
          })]
        })]
      })
    }

    function jT(TT) {
      let {
        coins: wT,
        children: NT
      } = TT;
      return (0, XT.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, XT.jsx)(LT, {
          itemName: lT,
          amount: wT
        }), NT]
      })
    }
    var PT = NT(64446);
    const qT = "containmentCodexView";
    class zT extends PT.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = TT => {
          this.selectedId = TT, this.emit()
        }
      }
      Qh(TT) {
        this.entries = TT.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const sT = {
        codexAnyDifficulty: `${UT}:codexNeedsAny`,
        codexNormalOnly: `${UT}:codexNeedsNormal`,
        codexHardOnly: `${UT}:codexNeedsHard`
      },
      aT = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      pT = {
        codexContained: `${UT}:codexContainedBadge`,
        codexEncountered: `${UT}:codexEncounteredBadge`,
        codexUnidentified: `${UT}:codexUnidentifiedBadge`
      },
      nT = ["94%", "81%", "88%", "46%", "72%"];

    function vT(TT) {
      let {
        entry: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)();
      return (0, XT.jsx)("span", {
        className: oT()("BoardBadge", aT[wT.codexEntryState]),
        children: NT(pT[wT.codexEntryState])
      })
    }

    function JT(TT) {
      const {
        t: wT
      } = (0, hT.G)();
      return "codexUnidentified" === TT.codexEntryState ? wT(`${UT}:codexUnidentifiedName`) : TT.codexEntryName
    }

    function OT(TT) {
      let {
        entry: wT
      } = TT;
      return "codexUnidentified" === wT.codexEntryState ? (0, XT.jsx)(gT, {
        itemName: "Book"
      }) : (0, XT.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, XT.jsx)(eT, {
          anomalyId: wT.codexEntryId,
          caught: "codexContained" === wT.codexEntryState
        }), (0, XT.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function CT(TT) {
      let {
        entry: wT,
        selected: NT,
        onSelect: dT
      } = TT;
      const yT = "codexUnidentified" === wT.codexEntryState;
      return (0, XT.jsxs)(cT, {
        icon: (0, XT.jsx)(OT, {
          entry: wT
        }),
        name: JT(wT),
        selected: NT,
        locked: yT,
        className: oT()("CodexFolder", aT[wT.codexEntryState]),
        onSelect: () => {
          dT(wT.codexEntryId)
        },
        children: [!yT && (0, XT.jsx)(vT, {
          entry: wT
        }), yT && (0, XT.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ZT(TT) {
      let {
        count: wT
      } = TT;
      const NT = [];
      for (let dT = Math.min(wT, 25); dT > 0; dT -= 5) NT.push(Math.min(dT, 5));
      return (0, XT.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: NT.map(((TT, wT) => (0, XT.jsx)("span", {
          className: oT()("CodexTallyGroup", {
            Gate: 5 === TT
          }),
          children: Array.from({
            length: Math.min(TT, 4)
          }, ((TT, wT) => (0, XT.jsx)("span", {
            className: "CodexTallyMark"
          }, wT)))
        }, wT)))
      })
    }

    function IT(TT) {
      let {
        contained: wT,
        total: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return (0, XT.jsxs)("div", {
        className: "CodexProgress",
        children: [dT(`${UT}:codexProgress`, {
          contained: String(wT),
          total: String(NT)
        }), (0, XT.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, XT.jsx)("span", {
            style: {
              width: wT / NT * 100 + "%"
            }
          })
        })]
      })
    }

    function tT(TT) {
      let {
        entry: wT,
        fileNumber: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)(), yT = "codexContained" === wT.codexEntryState;
      return (0, XT.jsx)("section", {
        className: "BoardDetail",
        children: (0, XT.jsxs)("article", {
          className: oT()("CodexDossier", aT[wT.codexEntryState]),
          children: [(0, XT.jsx)("span", {
            className: "CodexFileNumber",
            children: dT(`${UT}:codexFileNumber`, {
              number: String(NT).padStart(3, "0")
            })
          }), (0, XT.jsx)(KT, {
            icon: (0, XT.jsx)(OT, {
              entry: wT
            }),
            name: JT(wT),
            children: (0, XT.jsx)(vT, {
              entry: wT
            })
          }), yT && (0, XT.jsxs)(XT.Fragment, {
            children: [(0, XT.jsx)("p", {
              className: "BoardDescription",
              children: wT.codexEntryLore
            }), (0, XT.jsxs)("p", {
              className: "CodexTally",
              children: [dT(`${UT}:codexContainments`, {
                count: String(wT.codexEntryContainedCount)
              }), (0, XT.jsx)(ZT, {
                count: wT.codexEntryContainedCount
              })]
            }), (0, XT.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: dT(`${UT}:codexContainedBadge`)
            })]
          }), !yT && (0, XT.jsxs)(XT.Fragment, {
            children: [(0, XT.jsxs)("div", {
              className: "CodexRedaction",
              children: [nT.map((TT => (0, XT.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: TT
                }
              }, TT))), (0, XT.jsx)("p", {
                className: "CodexRedacted",
                children: dT(`${UT}:codexRedacted`)
              })]
            }), "" !== wT.codexEntryHint && (0, XT.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, XT.jsx)("h4", {
                children: dT(`${UT}:codexHintLabel`)
              }), (0, XT.jsx)("p", {
                children: wT.codexEntryHint
              })]
            }), (0, XT.jsx)("p", {
              className: "CodexClearance",
              children: dT(sT[wT.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function QT(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, VT.j)(qT, wT.getSnapshot()),
        {
          t: dT
        } = (0, hT.G)();
      if (0 === NT.entries.length) return null;
      const yT = NT.entries.find((TT => TT.codexEntryId === NT.selectedId)),
        rT = NT.entries.filter((TT => "codexContained" === TT.codexEntryState)).length,
        xT = NT.entries.map((TT => TT.codexEntryId)).sort().indexOf(yT.codexEntryId) + 1;
      return (0, XT.jsxs)(bT, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT(`${UT}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, XT.jsx)(IT, {
          contained: rT,
          total: NT.entries.length
        }),
        children: [(0, XT.jsx)("div", {
          className: "BoardTiles",
          children: NT.entries.map((TT => (0, XT.jsx)(CT, {
            entry: TT,
            selected: TT === yT,
            onSelect: wT.select
          }, TT.codexEntryId)))
        }), (0, XT.jsx)(tT, {
          entry: yT,
          fileNumber: xT
        })]
      })
    }
    var HT = NT(433),
      Tw = NT(37393);
    class ww extends PT.b {
      constructor(TT, wT, NT, dT, yT, rT) {
        super(TT, wT, NT), this.requests = dT, this.toRequest = yT, this.predict = rT, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = TT => {
          this.selectedId = TT, this.emit()
        }, this.act = (TT, wT) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(TT, wT), this.rollBack)) return;
          const NT = this.predict(this.board, TT, wT);
          null !== NT && (this.board = NT.board, this.notice = NT.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = dT.subscribe((() => {
          this.emit()
        }))
      }
      Qh(TT) {
        const wT = this.messageOpens(TT);
        if (wT && this.open) return this.board === this.confirmed && (this.board = TT), this.confirmed = TT, void this.emit();
        this.board = TT, this.confirmed = TT;
        const NT = this.requests.settle();
        if (wT) return this.notice = null, this.selectedId = this.openingSelection(TT), void this.show();
        const dT = this.messageNotice(TT);
        (null !== dT || NT) && (this.notice = dT), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Nw(TT, wT) {
      return TT.loadoutCoins >= wT.loadoutCostCoins && wT.loadoutCostParts.every((wT => function(TT, wT) {
        return dw(TT, wT).loadoutHeldPartAmount
      }(TT, wT.loadoutPartCurrency) >= wT.loadoutPartAmount))
    }

    function dw(TT, wT) {
      return TT.loadoutHeldParts.find((TT => TT.loadoutHeldPartCurrency === wT))
    }

    function yw(TT, wT) {
      return TT.loadoutSlots.find((TT => TT.loadoutSlotKind === wT))
    }

    function rw(TT) {
      return TT.loadoutPerks.filter((TT => TT.loadoutPerkEquipped)).length >= TT.loadoutMaxPerks
    }

    function xw(TT, wT, NT) {
      for (const yT of TT.loadoutSlots) {
        const dT = yT.loadoutSlotOptions.find((TT => TT.loadoutOptionId === NT));
        if (dT) return "loadoutArmour" === yT.loadoutSlotKind ? Gw(TT, yT, dT, wT) : Yw(TT, yT, dT, wT)
      }
      const dT = TT.loadoutPerks.find((TT => TT.loadoutPerkId === NT));
      return dT ? function(TT, wT, NT) {
        const dT = wT.loadoutPerkOwned,
          yT = wT.loadoutPerkEquipped,
          rT = wT.loadoutPerkName,
          xT = rw(TT);
        if ("loadoutUnlock" === NT) {
          if (dT || !Nw(TT, wT.loadoutPerkCost)) return null;
          const NT = {
            ...wT,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !xT
          };
          return {
            board: Vw(hw(TT, wT.loadoutPerkCost), NT),
            notice: mw(xT ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", rT)
          }
        }
        if ("loadoutUpgrade" === NT || !dT || "loadoutEquip" === NT === yT || !yT && xT) return null;
        return {
          board: Vw(TT, {
            ...wT,
            loadoutPerkEquipped: !yT
          }),
          notice: mw(yT ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", rT)
        }
      }(TT, dT, wT) : null
    }

    function Yw(TT, wT, NT, dT) {
      const yT = NT.loadoutOptionOwnedTier,
        rT = NT.loadoutOptionName;
      if ("loadoutEquip" === dT) return 0 === yT ? null : {
        board: ow(TT, wT, NT.loadoutOptionId, null),
        notice: mw("loadoutNoticeEquipped", rT)
      };
      const xT = "loadoutUnlock" === dT;
      if (xT && 0 !== yT || "loadoutUpgrade" === dT && (0 === yT || yT >= NT.loadoutOptionTiers.length) || "loadoutUnequip" === dT) return null;
      const YT = NT.loadoutOptionTiers[yT].loadoutTierCost;
      if (!Nw(TT, YT)) return null;
      const GT = {
          ...NT,
          loadoutOptionOwnedTier: yT + 1
        },
        oT = xT ? NT.loadoutOptionId : wT.loadoutSlotEquippedId;
      return {
        board: ow(hw(TT, YT), wT, oT, GT),
        notice: xT ? mw("loadoutNoticeUnlocked", rT) : mw("loadoutNoticeUpgraded", rT, yT + 1)
      }
    }

    function Gw(TT, wT, NT, dT) {
      const yT = NT.loadoutOptionOwnedTier > 0,
        rT = NT.loadoutOptionName;
      if ("loadoutEquip" === dT && yT) return {
        board: ow(TT, wT, NT.loadoutOptionId, null),
        notice: mw("loadoutNoticeEquipped", rT)
      };
      const xT = NT.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== dT || yT || !Nw(TT, xT) ? null : {
        board: ow(hw(TT, xT), wT, NT.loadoutOptionId, {
          ...NT,
          loadoutOptionOwnedTier: 1
        }),
        notice: mw("loadoutNoticeUnlocked", rT)
      }
    }

    function ow(TT, wT, NT, dT) {
      const yT = {
        ...wT,
        loadoutSlotEquippedId: NT,
        loadoutSlotOptions: wT.loadoutSlotOptions.map((TT => null !== dT && TT.loadoutOptionId === dT.loadoutOptionId ? dT : TT))
      };
      return {
        ...TT,
        loadoutSlots: TT.loadoutSlots.map((TT => TT === wT ? yT : TT))
      }
    }

    function Vw(TT, wT) {
      return {
        ...TT,
        loadoutPerks: TT.loadoutPerks.map((TT => TT.loadoutPerkId === wT.loadoutPerkId ? wT : TT))
      }
    }

    function hw(TT, wT) {
      return {
        ...TT,
        loadoutCoins: TT.loadoutCoins - wT.loadoutCostCoins,
        loadoutHeldParts: TT.loadoutHeldParts.map((TT => {
          const NT = wT.loadoutCostParts.find((wT => wT.loadoutPartCurrency === TT.loadoutHeldPartCurrency));
          return NT ? {
            ...TT,
            loadoutHeldPartAmount: TT.loadoutHeldPartAmount - NT.loadoutPartAmount
          } : TT
        }))
      }
    }

    function mw(TT, wT) {
      return {
        loadoutNoticeKey: TT,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: wT,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Ww = "containmentLoadoutView";
    class Bw extends ww {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, NT, dT, ((TT, wT) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: TT,
            loadoutOptionId: wT
          }
        })), xw), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = TT => {
          this.slot = TT, this.selectedId = Fw(this.board, TT), this.emit()
        }
      }
      messageOpens(TT) {
        return TT.loadoutMessageOpens
      }
      messageNotice(TT) {
        return TT.loadoutNotice
      }
      openingSelection(TT) {
        return Fw(TT, this.slot)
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

    function Fw(TT, wT) {
      if ("loadoutPerks" === wT) {
        var NT;
        const wT = TT.loadoutPerks;
        return (null !== (NT = wT.find((TT => TT.loadoutPerkEquipped))) && void 0 !== NT ? NT : wT[0]).loadoutPerkId
      }
      return yw(TT, wT).loadoutSlotEquippedId
    }
    const Rw = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Sw = NT(37178),
      Aw = NT(1520);
    const Dw = {
        loadoutPrimary: `${UT}:loadoutSlotPrimary`,
        loadoutSecondary: `${UT}:loadoutSlotSecondary`,
        loadoutOffensive: `${UT}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${UT}:loadoutSlotSelfHelp`,
        loadoutArmour: `${UT}:loadoutSlotArmour`,
        loadoutPerks: `${UT}:loadoutSlotPerks`
      },
      Mw = {
        section: "right",
        XW: "bottom",
        act: "top"
      },
      uw = (0, dT.createContext)({
        step: null,
        targetRef: () => {}
      });

    function fw() {
      const {
        step: TT,
        targetRef: wT
      } = (0, dT.useContext)(uw);
      return (NT, dT) => (null === TT || void 0 === TT ? void 0 : TT.kind) === NT && TT.id === dT ? wT : void 0
    }

    function kw(TT, wT) {
      const NT = wT.loadoutTargetId;
      if ("loadoutPerks" === wT.loadoutTargetSection) {
        const wT = TT.loadoutPerks.find((TT => TT.loadoutPerkId === NT));
        return {
          name: wT.loadoutPerkName,
          owned: wT.loadoutPerkOwned,
          equipped: wT.loadoutPerkEquipped
        }
      }
      const dT = yw(TT, wT.loadoutTargetSection),
        yT = dT.loadoutSlotOptions.find((TT => TT.loadoutOptionId === NT));
      return {
        name: yT.loadoutOptionName,
        owned: yT.loadoutOptionOwnedTier > 0,
        equipped: dT.loadoutSlotEquippedId === NT
      }
    }

    function Xw(TT, wT, NT, dT) {
      const [yT, rT] = TT(`${UT}:${wT}`, {
        [NT]: "\x01"
      }).split("\x01");
      return (0, XT.jsxs)(XT.Fragment, {
        children: [yT, (0, XT.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: dT
        }), rT]
      })
    }

    function Uw(TT) {
      let {
        view: wT,
        onDismiss: NT,
        children: yT
      } = TT;
      const {
        t: rT
      } = (0, hT.G)(), xT = wT.loadout, YT = wT.open ? xT.loadoutWalkthrough.map((TT => ({
        target: TT,
        info: kw(xT, TT)
      }))).find((TT => {
        let {
          info: wT
        } = TT;
        return !wT.equipped
      })) : void 0;
      let GT = null,
        oT = null;
      if (void 0 !== YT) {
        const {
          target: TT,
          info: NT
        } = YT;
        wT.slot !== TT.loadoutTargetSection ? (GT = {
          kind: "section",
          id: TT.loadoutTargetSection
        }, oT = Xw(rT, "loadoutWalkthroughSection", "section", rT(Dw[TT.loadoutTargetSection]))) : wT.selectedId !== TT.loadoutTargetId ? (GT = {
          kind: "XW",
          id: TT.loadoutTargetId
        }, oT = Xw(rT, "loadoutWalkthroughPick", "name", NT.name)) : (GT = {
          kind: "act",
          id: TT.loadoutTargetId
        }, oT = Xw(rT, NT.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", NT.name))
      }
      const VT = null === GT ? null : function(TT) {
          return `${TT.kind}:${TT.id}`
        }(GT),
        [mT, WT] = (0, dT.useState)(null),
        BT = (0, dT.useCallback)((TT => {
          WT((wT => null !== TT ? {
            key: VT,
            node: TT
          } : (null === wT || void 0 === wT ? void 0 : wT.key) === VT ? null : wT))
        }), [VT]),
        FT = null !== VT && (null === mT || void 0 === mT ? void 0 : mT.key) === VT ? mT.node : null;
      return (0, XT.jsxs)(uw.Provider, {
        value: {
          step: GT,
          targetRef: BT
        },
        children: [yT, null !== GT && null !== FT && (0, XT.jsx)(lw, {
          target: FT,
          placement: Mw[GT.kind],
          onDismiss: NT,
          children: oT
        }, VT)]
      })
    }

    function lw(TT) {
      let {
        target: wT,
        placement: NT,
        onDismiss: yT,
        children: rT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)(), YT = (0, dT.useRef)(wT);
      return YT.current = wT, (0, Aw.m)("popup", YT, yT), (0, XT.jsxs)(Sw.e, {
        target: wT,
        placement: NT,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, XT.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, XT.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Rw,
            alt: "",
            draggable: !1
          }), (0, XT.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: xT(`${UT}:operatorName`)
          }), (0, XT.jsx)(BT.k, {
            onClick: yT,
            ariaLabel: xT(`${UT}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, XT.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: rT
        })]
      })
    }
    const bw = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function gw(TT) {
      let {
        cost: wT,
        loadout: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)();
      return wT.loadoutCostCoins <= 0 && 0 === wT.loadoutCostParts.length ? (0, XT.jsx)("span", {
        className: "LoadoutCost",
        children: dT(`${UT}:loadoutFree`)
      }) : (0, XT.jsxs)("span", {
        className: "LoadoutCost",
        children: [wT.loadoutCostCoins > 0 && (0, XT.jsx)(LT, {
          itemName: lT,
          amount: wT.loadoutCostCoins,
          held: NT.loadoutCoins
        }), wT.loadoutCostParts.map((TT => {
          const wT = dw(NT, TT.loadoutPartCurrency);
          return (0, XT.jsx)(LT, {
            itemName: wT.loadoutHeldPartItem,
            amount: TT.loadoutPartAmount,
            held: wT.loadoutHeldPartAmount
          }, TT.loadoutPartCurrency)
        }))]
      })
    }
    const ew = {
      loadoutStatFireRate: `${UT}:loadoutUnitPerMinute`,
      loadoutStatReload: `${UT}:loadoutUnitSeconds`,
      loadoutStatResupply: `${UT}:loadoutUnitSeconds`
    };

    function Lw(TT) {
      return "loadoutStatPotency" === TT.loadoutStatKind ? (0, HT.L)(TT.loadoutStatValue) : String(TT.loadoutStatValue)
    }

    function Ew(TT) {
      var wT;
      let {
        option: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)(), yT = NT.loadoutOptionTiers, rT = null === (wT = yT[0]) || void 0 === wT ? void 0 : wT.loadoutTierStats.map((TT => TT.loadoutStatKind));
      if (!rT || 0 === rT.length) return null;
      const xT = NT.loadoutOptionOwnedTier,
        YT = (TT, wT) => {
          var NT;
          return null === (NT = yT[TT]) || void 0 === NT ? void 0 : NT.loadoutTierStats.find((TT => TT.loadoutStatKind === wT))
        };
      return (0, XT.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, XT.jsx)("thead", {
          children: (0, XT.jsxs)("tr", {
            children: [(0, XT.jsx)("th", {}), yT.map(((TT, wT) => (0, XT.jsx)("th", {
              className: oT()({
                Current: wT + 1 === xT,
                Next: wT === xT
              }),
              children: dT(`${UT}:loadoutTier`, {
                tier: (0, HT.L)(wT + 1)
              })
            }, wT)))]
          })
        }), (0, XT.jsx)("tbody", {
          children: rT.map((TT => {
            const wT = ew[TT];
            return (0, XT.jsxs)("tr", {
              children: [(0, XT.jsxs)("th", {
                scope: "row",
                children: [dT(`${UT}:${TT}`), wT && (0, XT.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: dT(wT)
                })]
              }), yT.map(((wT, NT) => {
                const dT = YT(NT, TT),
                  yT = NT > 0 ? YT(NT - 1, TT) : void 0,
                  rT = dT && yT ? dT.loadoutStatValue - yT.loadoutStatValue : 0,
                  GT = bw.has(TT) ? rT < 0 : rT > 0,
                  VT = NT === xT;
                return (0, XT.jsxs)("td", {
                  className: oT()({
                    Current: NT + 1 === xT,
                    Next: VT,
                    Gain: GT,
                    Owned: NT < xT
                  }),
                  children: [VT && GT && (0, XT.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: rT < 0 ? "\u25bc" : "\u25b2"
                  }), dT ? Lw(dT) : "-"]
                }, NT)
              }))]
            }, TT)
          }))
        })]
      })
    }

    function iw(TT) {
      let {
        view: wT,
        controller: NT,
        slot: dT,
        option: yT
      } = TT;
      const {
        t: rT
      } = (0, hT.G)(), xT = wT.loadout, YT = yT.loadoutOptionOwnedTier, GT = yT.loadoutOptionTiers.length, oT = dT.loadoutSlotEquippedId === yT.loadoutOptionId, VT = YT < GT ? yT.loadoutOptionTiers[YT].loadoutTierCost : null, mT = null !== VT && Nw(xT, VT), WT = yT.loadoutOptionId, FT = fw();
      return (0, XT.jsxs)(XT.Fragment, {
        children: [(0, XT.jsx)(jw, {
          icon: yT.loadoutOptionIcon,
          name: yT.loadoutOptionName,
          status: 0 === YT ? rT(`${UT}:loadoutLocked`) : GT > 1 ? rT(`${UT}:loadoutTier`, {
            tier: (0, HT.L)(YT)
          }) : null,
          locked: 0 === YT,
          equipped: oT
        }), (0, XT.jsx)("p", {
          className: "BoardDescription",
          children: yT.loadoutOptionDescription
        }), (0, XT.jsx)(Ew, {
          option: yT
        }), (0, XT.jsxs)("div", {
          ref: FT("act", WT),
          className: "BoardActions",
          children: [null !== VT && (0, XT.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, XT.jsx)(gw, {
              cost: VT,
              loadout: xT
            }), (0, XT.jsx)(BT.m, {
              disabled: !mT || wT.pending,
              onClick: () => {
                NT.act(0 === YT ? "loadoutUnlock" : "loadoutUpgrade", WT)
              },
              children: 0 === YT ? rT(`${UT}:loadoutUnlock`) : rT(`${UT}:loadoutUpgrade`, {
                tier: (0, HT.L)(YT + 1)
              })
            })]
          }), null === VT && GT > 1 && (0, XT.jsx)("span", {
            className: "BoardHint",
            children: rT(`${UT}:loadoutMaxed`)
          }), YT > 0 && !oT && (0, XT.jsx)(BT.f, {
            disabled: wT.pending,
            onClick: () => {
              NT.act("loadoutEquip", WT)
            },
            children: rT(`${UT}:loadoutEquip`)
          })]
        })]
      })
    }

    function Kw(TT) {
      let {
        view: wT,
        controller: NT,
        perk: dT
      } = TT;
      const {
        t: yT
      } = (0, hT.G)(), rT = wT.loadout, xT = rw(rT), YT = dT.loadoutPerkId, GT = fw();
      return (0, XT.jsxs)(XT.Fragment, {
        children: [(0, XT.jsx)(jw, {
          icon: dT.loadoutPerkIcon,
          name: dT.loadoutPerkName,
          status: dT.loadoutPerkOwned ? null : yT(`${UT}:loadoutLocked`),
          locked: !dT.loadoutPerkOwned,
          equipped: dT.loadoutPerkEquipped
        }), (0, XT.jsx)("p", {
          className: "BoardDescription",
          children: dT.loadoutPerkDescription
        }), (0, XT.jsxs)("div", {
          ref: GT("act", YT),
          className: "BoardActions",
          children: [!dT.loadoutPerkOwned && (0, XT.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, XT.jsx)(gw, {
              cost: dT.loadoutPerkCost,
              loadout: rT
            }), (0, XT.jsx)(BT.m, {
              disabled: !Nw(rT, dT.loadoutPerkCost) || wT.pending,
              onClick: () => {
                NT.act("loadoutUnlock", YT)
              },
              children: yT(`${UT}:loadoutUnlock`)
            })]
          }), dT.loadoutPerkOwned && !dT.loadoutPerkEquipped && (0, XT.jsx)(BT.f, {
            disabled: xT || wT.pending,
            onClick: () => {
              NT.act("loadoutEquip", YT)
            },
            children: yT(`${UT}:loadoutEquip`)
          }), dT.loadoutPerkOwned && !dT.loadoutPerkEquipped && xT && (0, XT.jsx)("span", {
            className: "BoardHint",
            children: yT(`${UT}:loadoutSocketsFullHint`)
          }), dT.loadoutPerkEquipped && (0, XT.jsx)(BT.W, {
            disabled: wT.pending,
            onClick: () => {
              NT.act("loadoutUnequip", YT)
            },
            children: yT(`${UT}:loadoutUnequip`)
          })]
        })]
      })
    }

    function jw(TT) {
      let {
        icon: wT,
        name: NT,
        status: dT,
        locked: yT,
        equipped: rT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)();
      return (0, XT.jsxs)(KT, {
        icon: (0, XT.jsx)(gT, {
          itemName: wT
        }),
        name: NT,
        children: [null !== dT && (0, XT.jsx)("span", {
          className: oT()("LoadoutStatusText", {
            Locked: yT
          }),
          children: dT
        }), rT && (0, XT.jsx)("span", {
          className: "BoardBadge",
          children: xT(`${UT}:loadoutEquippedBadge`)
        })]
      })
    }

    function Pw(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const dT = wT.loadout;
      if ("loadoutPerks" === wT.slot) {
        const TT = dT.loadoutPerks.find((TT => TT.loadoutPerkId === wT.selectedId));
        return (0, XT.jsx)("section", {
          className: "BoardDetail",
          children: TT && (0, XT.jsx)(Kw, {
            view: wT,
            controller: NT,
            perk: TT
          })
        })
      }
      const yT = yw(dT, wT.slot),
        rT = yT.loadoutSlotOptions.find((TT => TT.loadoutOptionId === wT.selectedId));
      return (0, XT.jsx)("section", {
        className: "BoardDetail",
        children: rT && (0, XT.jsx)(iw, {
          view: wT,
          controller: NT,
          slot: yT,
          option: rT
        })
      })
    }

    function qw(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)(), yT = wT.loadout, rT = fw();
      return (0, XT.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": dT(`${UT}:loadoutKit`),
        children: [yT.loadoutSlots.map((TT => {
          const yT = TT.loadoutSlotOptions.find((wT => wT.loadoutOptionId === TT.loadoutSlotEquippedId));
          return (0, XT.jsxs)("button", {
            ref: rT("section", TT.loadoutSlotKind),
            type: "button",
            className: oT()("LoadoutKitSlot", {
              Selected: wT.slot === TT.loadoutSlotKind
            }),
            onClick: () => {
              NT.selectSlot(TT.loadoutSlotKind)
            },
            children: [(0, XT.jsx)("span", {
              className: "LoadoutKitIcon",
              children: yT && (0, XT.jsx)(gT, {
                itemName: yT.loadoutOptionIcon
              })
            }), (0, XT.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, XT.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, XT.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: dT(Dw[TT.loadoutSlotKind])
                }), yT && (0, XT.jsx)(Tw.b, {
                  owned: yT.loadoutOptionOwnedTier,
                  total: yT.loadoutOptionTiers.length
                })]
              }), (0, XT.jsx)("span", {
                className: "LoadoutKitName",
                children: null === yT || void 0 === yT ? void 0 : yT.loadoutOptionName
              })]
            })]
          }, TT.loadoutSlotKind)
        })), (0, XT.jsx)(zw, {
          view: wT,
          controller: NT
        })]
      })
    }

    function zw(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const {
        t: dT
      } = (0, hT.G)(), yT = wT.loadout, rT = yT.loadoutPerks.filter((TT => TT.loadoutPerkEquipped)), xT = fw();
      return (0, XT.jsxs)("button", {
        ref: xT("section", "loadoutPerks"),
        type: "button",
        className: oT()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === wT.slot
        }),
        onClick: () => {
          NT.selectSlot("loadoutPerks")
        },
        children: [(0, XT.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, XT.jsx)("span", {
            className: "LoadoutKitLabel",
            children: dT(Dw.loadoutPerks)
          }), (0, XT.jsx)("span", {
            className: "LoadoutPerkCount",
            children: dT(`${UT}:loadoutPerkCount`, {
              equipped: String(rT.length),
              max: String(yT.loadoutMaxPerks)
            })
          })]
        }), (0, XT.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: yT.loadoutMaxPerks
          }, ((TT, wT) => {
            const NT = rT[wT];
            return (0, XT.jsxs)("span", {
              className: oT()("LoadoutSocket", {
                Filled: NT,
                Empty: !NT
              }),
              children: [(0, XT.jsx)("span", {
                className: "LoadoutSocketWell",
                children: NT && (0, XT.jsx)(gT, {
                  itemName: NT.loadoutPerkIcon
                })
              }), (0, XT.jsx)("span", {
                className: "LoadoutSocketName",
                children: NT ? NT.loadoutPerkName : dT(`${UT}:loadoutPerkSocketEmpty`)
              })]
            }, wT)
          }))
        })]
      })
    }

    function sw(TT) {
      let {
        icon: wT,
        name: NT,
        selected: dT,
        equipped: yT,
        locked: rT,
        ownedTier: xT,
        tiers: YT,
        buttonRef: GT,
        onSelect: oT
      } = TT;
      const {
        t: VT
      } = (0, hT.G)();
      return (0, XT.jsxs)(cT, {
        icon: (0, XT.jsx)(gT, {
          itemName: wT
        }),
        name: NT,
        selected: dT,
        locked: rT,
        buttonRef: GT,
        onSelect: oT,
        children: [yT && (0, XT.jsx)("span", {
          className: "BoardBadge",
          children: VT(`${UT}:loadoutEquippedBadge`)
        }), rT && (0, XT.jsx)("span", {
          className: "BoardBadge Muted",
          children: VT(`${UT}:loadoutLocked`)
        }), !rT && (0, XT.jsx)(Tw.b, {
          owned: xT,
          total: YT
        })]
      })
    }

    function aw(TT) {
      let {
        view: wT,
        controller: NT
      } = TT;
      const dT = wT.loadout,
        yT = fw();
      if ("loadoutPerks" === wT.slot) return (0, XT.jsx)("div", {
        className: "BoardTiles",
        children: dT.loadoutPerks.map((TT => (0, XT.jsx)(sw, {
          icon: TT.loadoutPerkIcon,
          name: TT.loadoutPerkName,
          selected: wT.selectedId === TT.loadoutPerkId,
          equipped: TT.loadoutPerkEquipped,
          locked: !TT.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: yT("XW", TT.loadoutPerkId),
          onSelect: () => {
            NT.select(TT.loadoutPerkId)
          }
        }, TT.loadoutPerkId)))
      });
      const rT = yw(dT, wT.slot);
      return (0, XT.jsx)("div", {
        className: "BoardTiles",
        children: rT.loadoutSlotOptions.map((TT => (0, XT.jsx)(sw, {
          icon: TT.loadoutOptionIcon,
          name: TT.loadoutOptionName,
          selected: wT.selectedId === TT.loadoutOptionId,
          equipped: rT.loadoutSlotEquippedId === TT.loadoutOptionId,
          locked: 0 === TT.loadoutOptionOwnedTier,
          ownedTier: TT.loadoutOptionOwnedTier,
          tiers: TT.loadoutOptionTiers.length,
          buttonRef: yT("XW", TT.loadoutOptionId),
          onSelect: () => {
            NT.select(TT.loadoutOptionId)
          }
        }, TT.loadoutOptionId)))
      })
    }

    function pw(TT) {
      let {
        loadout: wT
      } = TT;
      return (0, XT.jsx)(jT, {
        coins: wT.loadoutCoins,
        children: wT.loadoutHeldParts.filter((TT => TT.loadoutHeldPartAmount > 0)).map((TT => (0, XT.jsx)(LT, {
          itemName: TT.loadoutHeldPartItem,
          amount: TT.loadoutHeldPartAmount
        }, TT.loadoutHeldPartCurrency)))
      })
    }

    function nw(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, VT.j)(Ww, wT.getSnapshot()),
        {
          t: dT
        } = (0, hT.G)();
      if (null === NT.loadout) return null;
      const yT = NT.notice;
      return (0, XT.jsx)(Uw, {
        view: NT,
        onDismiss: wT.dismiss,
        children: (0, XT.jsxs)(bT, {
          open: NT.open,
          onDismiss: wT.dismiss,
          title: dT(`${UT}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, XT.jsx)(pw, {
            loadout: NT.loadout
          }),
          statusRefused: null === yT || void 0 === yT ? void 0 : yT.loadoutNoticeRefused,
          status: (0, XT.jsxs)(XT.Fragment, {
            children: [(0, XT.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: dT(`${UT}:loadoutRadioBadge`)
            }), null !== yT && dT(`${UT}:${yT.loadoutNoticeKey}`, {
              name: yT.loadoutNoticeName,
              tier: (0, HT.L)(yT.loadoutNoticeTier),
              max: String(NT.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, XT.jsx)(qw, {
            view: NT,
            controller: wT
          }), (0, XT.jsx)(aw, {
            view: NT,
            controller: wT
          }), (0, XT.jsx)(Pw, {
            view: NT,
            controller: wT
          })]
        })
      })
    }

    function vw(TT, wT, NT) {
      const dT = TT.locatorEntries.find((TT => TT.locatorEntryId === NT));
      if (!dT) return null;
      const yT = dT.locatorEntryName;
      if ("locatorDisarm" === wT) return dT.locatorEntryArmed ? {
        board: Jw(TT, null),
        notice: Ow("locatorNoticeDisarmed", yT)
      } : null;
      if ("locatorArm" === wT) return dT.locatorEntryOwned && !dT.locatorEntryArmed ? {
        board: Jw(TT, NT),
        notice: Ow("locatorNoticeArmed", yT)
      } : null;
      if (dT.locatorEntryOwned || TT.locatorCoins < dT.locatorEntryPrice) return null;
      const rT = Jw({
        ...TT,
        locatorCoins: TT.locatorCoins - dT.locatorEntryPrice
      }, NT);
      return {
        board: {
          ...rT,
          locatorEntries: rT.locatorEntries.map((TT => TT.locatorEntryId === NT ? {
            ...TT,
            locatorEntryOwned: !0
          } : TT))
        },
        notice: Ow("locatorNoticeBought", yT)
      }
    }

    function Jw(TT, wT) {
      return {
        ...TT,
        locatorEntries: TT.locatorEntries.map((TT => {
          const NT = TT.locatorEntryId === wT;
          return TT.locatorEntryArmed === NT ? TT : {
            ...TT,
            locatorEntryArmed: NT
          }
        }))
      }
    }

    function Ow(TT, wT) {
      return {
        locatorNoticeKey: TT,
        locatorNoticeRefused: !1,
        locatorNoticeName: wT
      }
    }
    const Cw = "containmentLocatorView";
    class Zw extends ww {
      constructor(TT, wT, NT, dT) {
        super(TT, wT, NT, dT, ((TT, wT) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: TT,
            locatorAnomalyId: wT
          }
        })), vw), this.snapshot = this.buildSnapshot()
      }
      messageOpens(TT) {
        return TT.locatorMessageOpens
      }
      messageNotice(TT) {
        return TT.locatorNotice
      }
      openingSelection(TT) {
        var wT;
        const NT = TT.locatorEntries;
        return (null !== (wT = NT.find((TT => TT.locatorEntryArmed))) && void 0 !== wT ? wT : NT[0]).locatorEntryId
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
    const Iw = {
        locatorContained: `${UT}:locatorFlavourContained`,
        locatorEncountered: `${UT}:locatorFlavourEncountered`,
        locatorUnseen: `${UT}:locatorFlavourUnseen`
      },
      tw = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${UT}:locatorAttunedNormal`,
        codexHardOnly: `${UT}:locatorAttunedHard`
      };

    function Qw() {
      return (0, XT.jsx)(XT.Fragment, {
        children: Array.from({
          length: 5
        }, ((TT, wT) => (0, XT.jsx)("span", {
          className: "LocatorFly",
          children: (0, XT.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, wT)))
      })
    }

    function Hw(TT) {
      let {
        entry: wT
      } = TT;
      const {
        t: NT
      } = (0, hT.G)();
      return wT.locatorEntryArmed ? (0, XT.jsx)("span", {
        className: "BoardBadge Armed",
        children: NT(`${UT}:locatorArmedBadge`)
      }) : wT.locatorEntryOwned ? (0, XT.jsx)("span", {
        className: "BoardBadge",
        children: NT(`${UT}:locatorOwnedBadge`)
      }) : null
    }

    function TN(TT) {
      let {
        entry: wT,
        coins: NT,
        inTile: dT = !1
      } = TT;
      return (0, XT.jsx)(LT, {
        itemName: lT,
        amount: wT.locatorEntryPrice,
        held: NT,
        inTile: dT
      })
    }

    function wN(TT) {
      let {
        view: wT,
        controller: NT,
        entry: dT
      } = TT;
      const {
        t: yT
      } = (0, hT.G)(), rT = dT.locatorEntryId, xT = wT.locators.locatorEntries.find((TT => TT.locatorEntryArmed && TT !== dT));
      return (0, XT.jsxs)("div", {
        className: "BoardActions",
        children: [dT.locatorEntryArmed && (0, XT.jsx)(BT.W, {
          disabled: wT.pending,
          onClick: () => {
            NT.act("locatorDisarm", rT)
          },
          children: yT(`${UT}:locatorDisarm`)
        }), dT.locatorEntryOwned && !dT.locatorEntryArmed && (0, XT.jsx)(BT.f, {
          disabled: wT.pending,
          onClick: () => {
            NT.act("locatorArm", rT)
          },
          children: yT(`${UT}:locatorArm`)
        }), !dT.locatorEntryOwned && (0, XT.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, XT.jsx)(TN, {
            entry: dT,
            coins: wT.locators.locatorCoins
          }), (0, XT.jsx)(BT.m, {
            disabled: wT.locators.locatorCoins < dT.locatorEntryPrice || wT.pending,
            onClick: () => {
              NT.act("locatorBuy", rT)
            },
            children: yT(`${UT}:locatorBuy`)
          })]
        }), xT && !dT.locatorEntryArmed && (0, XT.jsx)("span", {
          className: "BoardHint",
          children: yT(`${UT}:locatorReplacesHint`, {
            name: xT.locatorEntryName
          })
        })]
      })
    }

    function NN(TT) {
      let {
        entry: wT
      } = TT;
      return "locatorUnseen" === wT.locatorEntryStanding ? (0, XT.jsx)(gT, {
        itemName: "Compass"
      }) : (0, XT.jsx)(eT, {
        anomalyId: wT.locatorEntryId,
        caught: "locatorContained" === wT.locatorEntryStanding
      })
    }

    function dN(TT) {
      let {
        view: wT,
        controller: NT,
        entry: dT
      } = TT;
      const {
        t: yT
      } = (0, hT.G)(), rT = tw[dT.locatorEntryDifficulty];
      return (0, XT.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, XT.jsxs)("div", {
          className: oT()("LocatorLabel", {
            Armed: dT.locatorEntryArmed
          }),
          children: [(0, XT.jsx)(KT, {
            icon: (0, XT.jsx)(NN, {
              entry: dT
            }),
            name: yT(`${UT}:locatorName`, {
              name: dT.locatorEntryName
            }),
            children: (0, XT.jsx)(Hw, {
              entry: dT
            })
          }), (0, XT.jsx)("p", {
            className: "BoardDescription",
            children: yT(dT.locatorEntryArmed ? `${UT}:locatorFlavourArmed` : Iw[dT.locatorEntryStanding])
          }), null !== rT && (0, XT.jsx)("p", {
            className: "LocatorAttuned",
            children: yT(rT)
          }), (0, XT.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: yT(`${UT}:locatorUsage`)
          })]
        }), (0, XT.jsx)(wN, {
          view: wT,
          controller: NT,
          entry: dT
        })]
      })
    }

    function yN(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, VT.j)(Cw, wT.getSnapshot()),
        {
          t: dT
        } = (0, hT.G)(),
        yT = NT.locators;
      if (null === yT) return null;
      const rT = yT.locatorEntries.find((TT => TT.locatorEntryId === NT.selectedId)),
        xT = NT.notice;
      return (0, XT.jsxs)(bT, {
        open: NT.open,
        onDismiss: wT.dismiss,
        title: dT(`${UT}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, XT.jsx)(Qw, {}),
        headerExtra: (0, XT.jsx)(jT, {
          coins: yT.locatorCoins
        }),
        statusRefused: null === xT || void 0 === xT ? void 0 : xT.locatorNoticeRefused,
        status: (0, XT.jsxs)(XT.Fragment, {
          children: [(0, XT.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: dT(`${UT}:locatorKeeperName`)
          }), null !== xT && dT(`${UT}:${xT.locatorNoticeKey}`, {
            name: xT.locatorNoticeName
          })]
        }),
        children: [(0, XT.jsx)("div", {
          className: "BoardTiles",
          children: yT.locatorEntries.map((TT => (0, XT.jsxs)(cT, {
            icon: (0, XT.jsx)(NN, {
              entry: TT
            }),
            name: TT.locatorEntryName,
            selected: TT === rT,
            locked: !1,
            className: oT()("LocatorTag", {
              Armed: TT.locatorEntryArmed
            }),
            onSelect: () => {
              wT.select(TT.locatorEntryId)
            },
            children: [(0, XT.jsx)(Hw, {
              entry: TT
            }), !TT.locatorEntryOwned && (0, XT.jsx)(TN, {
              entry: TT,
              coins: yT.locatorCoins,
              inTile: !0
            })]
          }, TT.locatorEntryId)))
        }), (0, XT.jsx)(dN, {
          view: NT,
          controller: wT,
          entry: rT
        })]
      })
    }

    function rN(TT) {
      let {
        loadout: wT,
        codex: NT,
        locator: dT
      } = TT;
      return (0, XT.jsxs)(XT.Fragment, {
        children: [(0, XT.jsx)(nw, {
          controller: wT
        }), (0, XT.jsx)(QT, {
          controller: NT
        }), (0, XT.jsx)(yN, {
          controller: dT
        })]
      })
    }
    var xN = NT(44061);
    class YN {
      constructor(TT) {
        this.sendMessageToServer = TT, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(TT, wT) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, wT(), this.notify()
        }), xN.e), this.sendMessageToServer(TT), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(TT) {
        return this.listeners.add(TT), () => {
          this.listeners.delete(TT)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const TT of this.listeners) TT()
      }
    }
    var GN = NT(64451);
    const oN = new Map([
      ["npc_general", Rw],
      ["npc_tentacle_guy", GN]
    ]);

    function VN(TT) {
      const wT = oN.get(TT);
      if (void 0 === wT) return null;
      const NT = document.createElement("img");
      return NT.src = wT, NT.alt = "", NT.draggable = !1, NT.style.imageRendering = "pixelated", NT
    }
    const hN = function() {
      let TT, wT = !1,
        NT = null,
        GT = null;
      const oT = [],
        VT = TT => {
          for (const wT of oT) wT !== TT && wT.close();
          (0, YT.F)()
        },
        hT = TT => {
          TT && (0, YT.n)()
        },
        mT = new YN((wT => {
          TT.sendMessageToServer(wT.messageType, wT.data)
        })),
        WT = new Bw((TT => {
          xT.h.Xh(Ww, TT, !0)
        }), VT, hT, mT),
        BT = new zT((TT => {
          xT.h.Xh(qT, TT, !0)
        }), VT, hT),
        FT = new Zw((TT => {
          xT.h.Xh(Cw, TT, !0)
        }), VT, hT, mT);
      oT.push(WT, BT, FT);
      return {
        onCreate: wT => {
          TT = wT, NT = (0, YT.W)(null, {
            content: (0, dT.createElement)(rN, {
              loadout: WT,
              codex: BT,
              locator: FT
            }),
            onClose: () => {
              for (const TT of oT) TT.close()
            }
          }), GT = (0, rT.d)(VN)
        },
        onReceivedMessageFromServer: (TT, wT) => {
          "containmentLoadout" === TT ? WT.Qh(wT) : "containmentLoadoutClose" === TT ? WT.isOpen() && (WT.close(), (0, YT.m)()) : "containmentCodex" === TT ? BT.Qh(wT) : "containmentLocator" === TT && FT.Qh(wT)
        },
        wm: () => {
          wT || yT.b.get("loadingOverlayVisible") || (wT = !0, TT.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var TT, wT;
          null === (TT = NT) || void 0 === TT || TT(), NT = null, null === (wT = GT) || void 0 === wT || wT(), GT = null;
          for (const NT of oT) NT.dispose();
          mT.dispose()
        }
      }
    }
  },
  37185: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => PT,
      E: () => cT,
      F: () => qT,
      d: () => GT,
      f: () => gT,
      j: () => YT,
      k: () => iT,
      m: () => lT,
      o: () => fT,
      r: () => ET,
      s: () => LT,
      w: () => UT,
      x: () => KT,
      z: () => jT
    });
    var dT = NT(46);
    const yT = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      rT = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xT = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      YT = rT.filter((TT => "docsButton" !== TT)),
      GT = xT.filter((TT => "aiHelperButton" !== TT)),
      oT = "codeEditorTutorials",
      VT = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hT = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let mT = null,
      WT = null;
    const BT = new Set,
      FT = new Set;
    let RT = null;
    const ST = new Set,
      AT = new Set;

    function DT() {
      AT.forEach((TT => {
        TT()
      }))
    }

    function MT() {
      if (!mT) {
        const TT = dT.i.getItem(oT);
        mT = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof TT && null !== TT ? TT : {}
        }
      }
      return mT
    }

    function uT(TT) {
      const wT = MT();
      wT[TT] || (mT = {
        ...wT,
        [TT]: !0
      }, dT.i.setItem(oT, mT))
    }

    function fT(TT) {
      return "docsOverview" === TT ? rT : "aiHelperOverview" === TT ? xT : WT ? yT[WT] : []
    }

    function kT(TT) {
      return ("worldCodeButton" !== TT || !MT().worldCodeIntroShown) && !ST.has(TT)
    }

    function XT(TT) {
      var wT;
      return (null === (wT = RT) || void 0 === wT ? void 0 : wT.name) === TT ? RT.stepsDone : BT
    }

    function UT(TT, wT) {
      if (! function(TT) {
          return RT ? RT.name === TT : "welcome" === TT
        }(TT) || !kT(wT) || XT(TT).has(wT)) return !1;
      if (RT) return !0;
      const NT = VT[wT];
      return NT ? !MT()[NT] || FT.has(wT) : !MT()[hT[TT]]
    }

    function lT(TT) {
      var wT;
      return null !== (wT = fT(TT).find((wT => UT(TT, wT)))) && void 0 !== wT ? wT : null
    }

    function bT(TT) {
      var wT;
      uT(hT[TT]), (null === (wT = RT) || void 0 === wT ? void 0 : wT.name) === TT && (RT = null)
    }

    function gT(TT) {
      const wT = (RT ? [RT.name] : ["welcome", "docsOverview"]).find((wT => lT(wT) === TT));
      if (!wT) return;
      XT(wT).add(TT);
      const NT = VT[TT];
      NT && (uT(NT), RT || FT.add(TT)), null === lT(wT) && bT(wT), DT()
    }

    function eT(TT, wT) {
      const NT = fT(TT),
        dT = XT(TT);
      for (let yT = NT.indexOf(wT) - 1; yT >= 0; yT--)
        if (dT.has(NT[yT]) && kT(NT[yT])) return NT[yT];
      return null
    }

    function LT(TT, wT) {
      return null !== eT(TT, wT)
    }

    function ET(TT, wT) {
      const NT = eT(TT, wT);
      NT && (XT(TT).delete(NT), DT())
    }

    function iT(TT) {
      bT(TT), "welcome" === TT && fT("welcome").forEach((TT => {
        const wT = VT[TT];
        wT && uT(wT)
      })), DT()
    }

    function cT(TT) {
      RT = {
        name: TT,
        stepsDone: new Set
      }, DT()
    }

    function KT() {
      (RT || 0 !== BT.size || 0 !== FT.size) && (RT = null, BT.clear(), FT.clear(), DT())
    }

    function jT(TT, wT) {
      const NT = wT ? TT : WT === TT ? null : WT;
      NT !== WT && (WT = NT, DT())
    }

    function PT(TT, wT) {
      ST.has(TT) === wT && (wT ? ST.delete(TT) : ST.add(TT), DT())
    }

    function qT(TT) {
      return AT.add(TT), () => {
        AT.delete(TT)
      }
    }
  },
  64322: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  64328: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  64332: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  64335: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  64338: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  64346: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  64352: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  64354: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  64359: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  64368: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  64374: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  64381: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  64389: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  64395: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  64399: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  64406: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  64409: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  64416: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  64424: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  64429: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  64432: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  64441: (TT, wT, NT) => {
    TT.exports = NT.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  64451: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);