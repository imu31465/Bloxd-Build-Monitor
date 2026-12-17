export const id = 18;
export const ids = [18];
export const modules = {
  39433: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => pU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(1435);

    function pU(UU) {
      let {
        owned: jU,
        total: eU
      } = UU;
      return eU <= 1 ? null : (0, OU.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: eU
        }, ((UU, eU) => (0, OU.jsx)("span", {
          className: FU()("TierPip", {
            Filled: eU < jU
          })
        }, eU)))
      })
    }
  },
  39120: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => SU,
      g: () => RU,
      j: () => LU,
      k: () => JU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(91),
      KU = eU(1868),
      TU = eU(1979),
      wU = eU(1863),
      qU = eU(1637),
      uU = eU(1527),
      AU = eU(39122),
      lU = eU(1435);

    function JU(UU) {
      const [jU, eU] = (0, OU.useState)((() => (0, AU.m)(UU)));
      return (0, OU.useEffect)((() => (eU((0, AU.m)(UU)), (0, AU.I)((() => {
        eU((0, AU.m)(UU))
      })))), [UU]), jU
    }

    function WU(UU, jU) {
      "function" === typeof UU ? UU(jU) : UU && (UU.current = jU)
    }

    function aU(UU) {
      let {
        tutorial: jU,
        step: eU,
        enabled: nU = !0
      } = UU;
      const FU = JU(jU);
      return nU && FU === eU
    }

    function zU(UU, jU) {
      const eU = (0, AU.n)(UU),
        nU = eU.indexOf(jU);
      return !eU.slice(nU + 1).some((jU => (0, AU.v)(UU, jU)))
    }

    function fU(UU, jU, eU, nU) {
      let {
        tutorial: FU,
        step: OU,
        waitForClick: pU = !1,
        onPrevious: KU
      } = UU;
      const TU = jU && (0, AU.s)(FU, OU),
        wU = jU && !zU(FU, OU),
        uU = pU ? nU : eU;
      let lU = null;
      TU ? lU = () => {
        null === KU || void 0 === KU || KU(), (0, AU.q)(FU, OU)
      } : wU && (lU = () => {
        (0, AU.j)(FU)
      }), (0, qU.r)("popup", null !== uU && void 0 !== uU ? uU : eU, lU, jU && null !== uU, null, TU ? void 0 : "controller:menusSkipTutorial")
    }

    function tU(UU) {
      let {
        tutorial: jU,
        step: eU,
        text: nU,
        waitForClick: FU = !1,
        onPrevious: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)(), KU = zU(jU, eU);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialStepText",
          children: nU
        }), (0, lU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.s)(jU, eU) && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === OU || void 0 === OU || OU(), (0, AU.q)(jU, eU)
            },
            children: pU("tutorial:back")
          }), !FU && (0, lU.jsx)(TU.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.c)(eU)
            },
            padDefaultFocus: !0,
            children: pU(KU ? "tutorial:done" : "tutorial:next")
          }), !KU && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.j)(jU)
            },
            children: pU("tutorial:skip")
          })]
        })]
      })
    }
    const HU = 6;

    function DU(UU) {
      let {
        rect: jU,
        margin: eU
      } = UU;
      const nU = Math.max(0, jU.top - eU),
        FU = jU.bottom + eU,
        OU = Math.max(0, jU.left - eU),
        pU = jU.right + eU;
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: FU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: 0,
            width: OU,
            height: FU - nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: pU,
            right: 0,
            height: FU - nU
          }
        })]
      })
    }

    function RU(UU) {
      let {
        target: jU,
        placement: eU,
        boxRef: nU,
        className: TU,
        spotlight: qU = !0,
        spotlightMargin: uU = HU,
        children: AU
      } = UU;
      const {
        getArrowProps: JU,
        getTooltipProps: WU,
        setTooltipRef: aU,
        setTriggerRef: zU,
        update: fU
      } = (0, KU.b)({
        placement: eU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uU]
      });
      (0, OU.useLayoutEffect)((() => {
        zU(jU)
      }), [jU, zU]);
      const tU = function(UU, jU) {
        const [eU, nU] = (0, OU.useState)(null);
        return (0, OU.useEffect)((() => {
          if (!jU || !UU) return void nU(null);
          let eU = 0,
            FU = null;
          const OU = () => {
            const jU = UU.getBoundingClientRect();
            FU && jU.left === FU.left && jU.top === FU.top && jU.width === FU.width && jU.height === FU.height || (FU = jU, nU(jU)), eU = requestAnimationFrame(OU)
          };
          return OU(), () => {
            cancelAnimationFrame(eU)
          }
        }), [UU, jU]), eU
      }(jU, qU);
      (0, OU.useEffect)((() => {
        null === fU || void 0 === fU || fU()
      }), [tU, fU]), (0, OU.useEffect)((() => {
        if (qU || !jU || !fU) return;
        const UU = new ResizeObserver((() => {
          fU()
        }));
        return UU.observe(jU), jU.parentElement && UU.observe(jU.parentElement), () => {
          UU.disconnect()
        }
      }), [jU, qU, fU]), (0, OU.useEffect)((() => {
        qU && (null === jU || void 0 === jU || jU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jU, qU]);
      const RU = (0, OU.useCallback)((UU => {
        aU(UU), nU && (nU.current = UU)
      }), [aU, nU]);
      return (0, pU.createPortal)((0, lU.jsxs)(lU.Fragment, {
        children: [tU && (0, lU.jsx)(DU, {
          rect: tU,
          margin: uU
        }), (0, lU.jsxs)("div", {
          ref: RU,
          ...WU({
            className: FU()("tooltip-container SmallTextLight TutorialStep", TU)
          }),
          children: [AU, (0, lU.jsx)("div", {
            ...JU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, wU.j)())
    }
    const LU = (0, OU.forwardRef)((function(UU, jU) {
      let {
        placement: eU = "right",
        children: nU,
        ...FU
      } = UU;
      const pU = aU(FU),
        KU = (0, OU.useRef)(null),
        TU = (0, OU.useRef)(null);
      fU(FU, pU, KU, TU);
      const [wU, qU] = (0, OU.useState)(null), uU = nU.ref, AU = (0, OU.useCallback)((UU => {
        TU.current = UU, qU(UU), WU(jU, UU), WU(uU, UU)
      }), [jU, uU]);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, OU.cloneElement)(nU, {
          ref: AU
        }), pU && (0, lU.jsx)(RU, {
          target: wU,
          placement: eU,
          boxRef: KU,
          children: (0, lU.jsx)(tU, {
            ...FU
          })
        })]
      })
    }));

    function SU(UU) {
      const jU = aU(UU),
        eU = (0, OU.useRef)(null);
      return fU(UU, jU, eU, null), jU ? (0, pU.createPortal)((0, lU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, lU.jsx)("div", {
          ref: eU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, lU.jsx)(tU, {
            ...UU
          })
        })
      }), (0, wU.j)()) : null
    }
  },
  66781: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU
    });
    class nU {
      constructor(UU, jU, eU) {
        this.Au = UU, this.beforeOpen = jU, this.afterClose = eU, this.open = !1, this.ll = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.ll && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(UU) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(UU)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.ll = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.ll || (this.snapshot = this.buildSnapshot(), this.Au(this.snapshot))
      }
    }
  },
  66641: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => qe
    });
    var nU = eU(70);
    var FU = eU(15),
      OU = eU(2839),
      pU = eU(22),
      KU = eU(4375),
      TU = eU(1406),
      wU = eU.n(TU),
      qU = eU(1970),
      uU = eU(1527),
      AU = eU(7146),
      lU = eU(1988),
      JU = eU(1979),
      WU = eU(2841),
      aU = eU(1863),
      zU = eU(2648),
      fU = eU(2742),
      tU = eU(144);
    const HU = eU(66643),
      DU = Object.fromEntries(HU.keys().map((UU => [UU.replace(/^\.\/(.*)\.webp$/, "$1"), HU(UU)]))),
      RU = new Set;

    function LU(UU, jU) {
      const eU = jU ? UU : `${UU}-uncaught`,
        nU = (0, tU.c)(DU, eU);
      return void 0 !== nU || RU.has(eU) || (RU.add(eU), console.warn(`Containment Breach has no mugshot ${eU}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), nU
    }
    var SU = eU(1435);
    const cU = "containmentBreach",
      NU = "Gold Coin";

    function XU(UU) {
      let {
        open: jU,
        onDismiss: eU,
        title: nU,
        className: FU,
        decor: OU,
        headerExtra: pU,
        status: KU,
        statusRefused: TU = !1,
        children: qU
      } = UU;
      const uU = `${FU}Title`;
      return (0, SU.jsx)(AU.d, {
        show: jU,
        close: eU,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, SU.jsxs)("section", {
          className: wU()("ContainmentBoardPanel", FU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": uU,
          children: [OU && (0, SU.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: OU
          }), (0, SU.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, SU.jsx)("h2", {
              id: uU,
              className: "VisuallyHidden",
              children: nU
            }), pU, (0, SU.jsx)(JU.l, {
              onClick: eU
            })]
          }), (0, SU.jsx)("div", {
            className: "BoardBody",
            children: qU
          }), void 0 !== KU && (0, SU.jsx)("footer", {
            className: wU()("BoardStatus", {
              Refused: TU
            }),
            children: KU
          })]
        })
      })
    }

    function oU(UU) {
      let {
        itemName: jU
      } = UU;
      return (0, SU.jsx)(WU.c, {
        itemName: jU,
        amount: 0
      })
    }

    function EU(UU) {
      let {
        anomalyId: jU,
        caught: eU
      } = UU;
      const FU = (0, nU.useRef)(null);
      return (0, lU.d)(FU, !eU), (0, SU.jsx)("span", {
        ref: FU,
        className: wU()("BoardMugshot", {
          Uncaught: !eU
        }),
        children: (0, SU.jsx)("img", {
          src: LU(jU, eU),
          alt: "",
          draggable: !1
        })
      })
    }

    function BU(UU) {
      let {
        itemName: jU,
        amount: eU,
        held: nU,
        inTile: FU = !1
      } = UU;
      return (0, SU.jsx)(aU.f, {
        delayShow: 200,
        hoverOnly: FU,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, SU.jsx)(rU, {
          itemName: jU,
          amount: eU,
          held: nU
        }),
        children: (0, SU.jsxs)("span", {
          className: wU()("BoardChip", {
            Short: void 0 !== nU && nU < eU
          }),
          children: [(0, SU.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, SU.jsx)(oU, {
              itemName: jU
            })
          }), eU.toLocaleString()]
        })
      })
    }
    const ZU = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function rU(UU) {
      var jU;
      let {
        itemName: eU,
        amount: nU,
        held: FU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), pU = (0, fU.h)("itemInfo", (UU => UU[eU])), {
        lore: KU,
        droppedBy: TU
      } = function(UU) {
        if ("string" !== typeof UU) return {
          lore: UU,
          droppedBy: null
        };
        const jU = ZU.exec(UU);
        return null === jU ? {
          lore: UU,
          droppedBy: null
        } : {
          lore: "" === jU[1] ? void 0 : jU[1],
          droppedBy: jU[2]
        }
      }(null === pU || void 0 === pU ? void 0 : pU.description);
      return (0, SU.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, SU.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, SU.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, SU.jsx)(oU, {
              itemName: eU
            })
          }), (0, SU.jsx)(zU.c, {
            text: null !== (jU = null === pU || void 0 === pU ? void 0 : pU.displayName) && void 0 !== jU ? jU : eU,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== KU || null !== TU) && (0, SU.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== KU && (0, SU.jsx)(zU.c, {
            text: KU,
            className: "BoardChipTooltipDescription"
          }), null !== TU && (0, SU.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, SU.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: OU(`${cU}:chipDroppedBy`)
            }), TU]
          })]
        }), void 0 !== FU && (0, SU.jsxs)("div", {
          className: wU()("BoardChipTooltipHeld", {
            Short: FU < nU
          }),
          children: [(0, SU.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: OU(`${cU}:chipYouHave`)
          }), (0, SU.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, SU.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: FU.toLocaleString()
            }), ` / ${nU.toLocaleString()}`]
          }), (0, SU.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, SU.jsx)("span", {
              style: {
                width: (nU > 0 ? 100 * Math.min(1, FU / nU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function YU(UU) {
      let {
        icon: jU,
        name: eU,
        selected: nU,
        locked: FU,
        className: OU,
        buttonRef: pU,
        onSelect: KU,
        children: TU
      } = UU;
      return (0, SU.jsxs)("button", {
        ref: pU,
        type: "button",
        className: wU()("BoardTile", OU, {
          Selected: nU,
          Locked: FU
        }),
        onClick: KU,
        children: [(0, SU.jsx)("span", {
          className: "BoardTileIcon",
          children: jU
        }), (0, SU.jsx)("span", {
          className: "BoardTileName",
          children: eU
        }), TU]
      })
    }

    function IU(UU) {
      let {
        icon: jU,
        name: eU,
        children: nU
      } = UU;
      return (0, SU.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, SU.jsx)("span", {
          className: "BoardDetailIcon",
          children: jU
        }), (0, SU.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, SU.jsx)("h3", {
            children: eU
          }), (0, SU.jsx)("span", {
            className: "BoardDetailStatus",
            children: nU
          })]
        })]
      })
    }

    function GU(UU) {
      let {
        coins: jU,
        children: eU
      } = UU;
      return (0, SU.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, SU.jsx)(BU, {
          itemName: NU,
          amount: jU
        }), eU]
      })
    }
    var hU = eU(66781);
    const VU = "containmentCodexView";
    class yU extends hU.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
          this.selectedId = UU, this.emit()
        }
      }
      Gu(UU) {
        this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const iU = {
        codexAnyDifficulty: `${cU}:codexNeedsAny`,
        codexNormalOnly: `${cU}:codexNeedsNormal`,
        codexHardOnly: `${cU}:codexNeedsHard`
      },
      gU = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      QU = {
        codexContained: `${cU}:codexContainedBadge`,
        codexEncountered: `${cU}:codexEncounteredBadge`,
        codexUnidentified: `${cU}:codexUnidentifiedBadge`
      },
      CU = ["94%", "81%", "88%", "46%", "72%"];

    function mU(UU) {
      let {
        entry: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)();
      return (0, SU.jsx)("span", {
        className: wU()("BoardBadge", gU[jU.codexEntryState]),
        children: eU(QU[jU.codexEntryState])
      })
    }

    function kU(UU) {
      const {
        t: jU
      } = (0, uU.P)();
      return "codexUnidentified" === UU.codexEntryState ? jU(`${cU}:codexUnidentifiedName`) : UU.codexEntryName
    }

    function sU(UU) {
      let {
        entry: jU
      } = UU;
      return "codexUnidentified" === jU.codexEntryState ? (0, SU.jsx)(oU, {
        itemName: "Book"
      }) : (0, SU.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, SU.jsx)(EU, {
          anomalyId: jU.codexEntryId,
          caught: "codexContained" === jU.codexEntryState
        }), (0, SU.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function bU(UU) {
      let {
        entry: jU,
        selected: eU,
        onSelect: nU
      } = UU;
      const FU = "codexUnidentified" === jU.codexEntryState;
      return (0, SU.jsxs)(YU, {
        icon: (0, SU.jsx)(sU, {
          entry: jU
        }),
        name: kU(jU),
        selected: eU,
        locked: FU,
        className: wU()("CodexFolder", gU[jU.codexEntryState]),
        onSelect: () => {
          nU(jU.codexEntryId)
        },
        children: [!FU && (0, SU.jsx)(mU, {
          entry: jU
        }), FU && (0, SU.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function MU(UU) {
      let {
        count: jU
      } = UU;
      const eU = [];
      for (let nU = Math.min(jU, 25); nU > 0; nU -= 5) eU.push(Math.min(nU, 5));
      return (0, SU.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: eU.map(((UU, jU) => (0, SU.jsx)("span", {
          className: wU()("CodexTallyGroup", {
            Gate: 5 === UU
          }),
          children: Array.from({
            length: Math.min(UU, 4)
          }, ((UU, jU) => (0, SU.jsx)("span", {
            className: "CodexTallyMark"
          }, jU)))
        }, jU)))
      })
    }

    function xU(UU) {
      let {
        contained: jU,
        total: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return (0, SU.jsxs)("div", {
        className: "CodexProgress",
        children: [nU(`${cU}:codexProgress`, {
          contained: String(jU),
          total: String(eU)
        }), (0, SU.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, SU.jsx)("span", {
            style: {
              width: jU / eU * 100 + "%"
            }
          })
        })]
      })
    }

    function vU(UU) {
      let {
        entry: jU,
        fileNumber: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)(), FU = "codexContained" === jU.codexEntryState;
      return (0, SU.jsx)("section", {
        className: "BoardDetail",
        children: (0, SU.jsxs)("article", {
          className: wU()("CodexDossier", gU[jU.codexEntryState]),
          children: [(0, SU.jsx)("span", {
            className: "CodexFileNumber",
            children: nU(`${cU}:codexFileNumber`, {
              number: String(eU).padStart(3, "0")
            })
          }), (0, SU.jsx)(IU, {
            icon: (0, SU.jsx)(sU, {
              entry: jU
            }),
            name: kU(jU),
            children: (0, SU.jsx)(mU, {
              entry: jU
            })
          }), FU && (0, SU.jsxs)(SU.Fragment, {
            children: [(0, SU.jsx)("p", {
              className: "BoardDescription",
              children: jU.codexEntryLore
            }), (0, SU.jsxs)("p", {
              className: "CodexTally",
              children: [nU(`${cU}:codexContainments`, {
                count: String(jU.codexEntryContainedCount)
              }), (0, SU.jsx)(MU, {
                count: jU.codexEntryContainedCount
              })]
            }), (0, SU.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: nU(`${cU}:codexContainedBadge`)
            })]
          }), !FU && (0, SU.jsxs)(SU.Fragment, {
            children: [(0, SU.jsxs)("div", {
              className: "CodexRedaction",
              children: [CU.map((UU => (0, SU.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: UU
                }
              }, UU))), (0, SU.jsx)("p", {
                className: "CodexRedacted",
                children: nU(`${cU}:codexRedacted`)
              })]
            }), "" !== jU.codexEntryHint && (0, SU.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, SU.jsx)("h4", {
                children: nU(`${cU}:codexHintLabel`)
              }), (0, SU.jsx)("p", {
                children: jU.codexEntryHint
              })]
            }), (0, SU.jsx)("p", {
              className: "CodexClearance",
              children: nU(iU[jU.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function PU(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, qU.i)(VU, jU.getSnapshot()),
        {
          t: nU
        } = (0, uU.P)();
      if (0 === eU.entries.length) return null;
      const FU = eU.entries.find((UU => UU.codexEntryId === eU.selectedId)),
        OU = eU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
        pU = eU.entries.map((UU => UU.codexEntryId)).sort().indexOf(FU.codexEntryId) + 1;
      return (0, SU.jsxs)(XU, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU(`${cU}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, SU.jsx)(xU, {
          contained: OU,
          total: eU.entries.length
        }),
        children: [(0, SU.jsx)("div", {
          className: "BoardTiles",
          children: eU.entries.map((UU => (0, SU.jsx)(bU, {
            entry: UU,
            selected: UU === FU,
            onSelect: jU.select
          }, UU.codexEntryId)))
        }), (0, SU.jsx)(vU, {
          entry: FU,
          fileNumber: pU
        })]
      })
    }
    var dU = eU(474),
      Uj = eU(39433);
    class jj extends hU.c {
      constructor(UU, jU, eU, nU, FU, OU) {
        super(UU, jU, eU), this.requests = nU, this.toRequest = FU, this.predict = OU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
          this.selectedId = UU, this.emit()
        }, this.act = (UU, jU) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, jU), this.rollBack)) return;
          const eU = this.predict(this.board, UU, jU);
          null !== eU && (this.board = eU.board, this.notice = eU.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = nU.subscribe((() => {
          this.emit()
        }))
      }
      Gu(UU) {
        const jU = this.messageOpens(UU);
        if (jU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
        this.board = UU, this.confirmed = UU;
        const eU = this.requests.settle();
        if (jU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
        const nU = this.messageNotice(UU);
        (null !== nU || eU) && (this.notice = nU), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function ej(UU, jU) {
      return UU.loadoutCoins >= jU.loadoutCostCoins && jU.loadoutCostParts.every((jU => function(UU, jU) {
        return nj(UU, jU).loadoutHeldPartAmount
      }(UU, jU.loadoutPartCurrency) >= jU.loadoutPartAmount))
    }

    function nj(UU, jU) {
      return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === jU))
    }

    function Fj(UU, jU) {
      return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === jU))
    }

    function Oj(UU) {
      return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
    }

    function pj(UU, jU, eU) {
      for (const FU of UU.loadoutSlots) {
        const nU = FU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === eU));
        if (nU) return "loadoutArmour" === FU.loadoutSlotKind ? Tj(UU, FU, nU, jU) : Kj(UU, FU, nU, jU)
      }
      const nU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === eU));
      return nU ? function(UU, jU, eU) {
        const nU = jU.loadoutPerkOwned,
          FU = jU.loadoutPerkEquipped,
          OU = jU.loadoutPerkName,
          pU = Oj(UU);
        if ("loadoutUnlock" === eU) {
          if (nU || !ej(UU, jU.loadoutPerkCost)) return null;
          const eU = {
            ...jU,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !pU
          };
          return {
            board: qj(uj(UU, jU.loadoutPerkCost), eU),
            notice: Aj(pU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", OU)
          }
        }
        if ("loadoutUpgrade" === eU || !nU || "loadoutEquip" === eU === FU || !FU && pU) return null;
        return {
          board: qj(UU, {
            ...jU,
            loadoutPerkEquipped: !FU
          }),
          notice: Aj(FU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", OU)
        }
      }(UU, nU, jU) : null
    }

    function Kj(UU, jU, eU, nU) {
      const FU = eU.loadoutOptionOwnedTier,
        OU = eU.loadoutOptionName;
      if ("loadoutEquip" === nU) return 0 === FU ? null : {
        board: wj(UU, jU, eU.loadoutOptionId, null),
        notice: Aj("loadoutNoticeEquipped", OU)
      };
      const pU = "loadoutUnlock" === nU;
      if (pU && 0 !== FU || "loadoutUpgrade" === nU && (0 === FU || FU >= eU.loadoutOptionTiers.length) || "loadoutUnequip" === nU) return null;
      const KU = eU.loadoutOptionTiers[FU].loadoutTierCost;
      if (!ej(UU, KU)) return null;
      const TU = {
          ...eU,
          loadoutOptionOwnedTier: FU + 1
        },
        wU = pU ? eU.loadoutOptionId : jU.loadoutSlotEquippedId;
      return {
        board: wj(uj(UU, KU), jU, wU, TU),
        notice: pU ? Aj("loadoutNoticeUnlocked", OU) : Aj("loadoutNoticeUpgraded", OU, FU + 1)
      }
    }

    function Tj(UU, jU, eU, nU) {
      const FU = eU.loadoutOptionOwnedTier > 0,
        OU = eU.loadoutOptionName;
      if ("loadoutEquip" === nU && FU) return {
        board: wj(UU, jU, eU.loadoutOptionId, null),
        notice: Aj("loadoutNoticeEquipped", OU)
      };
      const pU = eU.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== nU || FU || !ej(UU, pU) ? null : {
        board: wj(uj(UU, pU), jU, eU.loadoutOptionId, {
          ...eU,
          loadoutOptionOwnedTier: 1
        }),
        notice: Aj("loadoutNoticeUnlocked", OU)
      }
    }

    function wj(UU, jU, eU, nU) {
      const FU = {
        ...jU,
        loadoutSlotEquippedId: eU,
        loadoutSlotOptions: jU.loadoutSlotOptions.map((UU => null !== nU && UU.loadoutOptionId === nU.loadoutOptionId ? nU : UU))
      };
      return {
        ...UU,
        loadoutSlots: UU.loadoutSlots.map((UU => UU === jU ? FU : UU))
      }
    }

    function qj(UU, jU) {
      return {
        ...UU,
        loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === jU.loadoutPerkId ? jU : UU))
      }
    }

    function uj(UU, jU) {
      return {
        ...UU,
        loadoutCoins: UU.loadoutCoins - jU.loadoutCostCoins,
        loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
          const eU = jU.loadoutCostParts.find((jU => jU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
          return eU ? {
            ...UU,
            loadoutHeldPartAmount: UU.loadoutHeldPartAmount - eU.loadoutPartAmount
          } : UU
        }))
      }
    }

    function Aj(UU, jU) {
      return {
        loadoutNoticeKey: UU,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: jU,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const lj = "containmentLoadoutView";
    class Jj extends jj {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, eU, nU, ((UU, jU) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: UU,
            loadoutOptionId: jU
          }
        })), pj), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
          this.slot = UU, this.selectedId = Wj(this.board, UU), this.emit()
        }
      }
      messageOpens(UU) {
        return UU.loadoutMessageOpens
      }
      messageNotice(UU) {
        return UU.loadoutNotice
      }
      openingSelection(UU) {
        return Wj(UU, this.slot)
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

    function Wj(UU, jU) {
      if ("loadoutPerks" === jU) {
        var eU;
        const jU = UU.loadoutPerks;
        return (null !== (eU = jU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== eU ? eU : jU[0]).loadoutPerkId
      }
      return Fj(UU, jU).loadoutSlotEquippedId
    }
    const aj = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var zj = eU(39120),
      fj = eU(1637);
    const tj = {
        loadoutPrimary: `${cU}:loadoutSlotPrimary`,
        loadoutSecondary: `${cU}:loadoutSlotSecondary`,
        loadoutOffensive: `${cU}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${cU}:loadoutSlotSelfHelp`,
        loadoutArmour: `${cU}:loadoutSlotArmour`,
        loadoutPerks: `${cU}:loadoutSlotPerks`
      },
      Hj = {
        section: "right",
        Jl: "bottom",
        act: "top"
      },
      Dj = (0, nU.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Rj() {
      const {
        step: UU,
        targetRef: jU
      } = (0, nU.useContext)(Dj);
      return (eU, nU) => (null === UU || void 0 === UU ? void 0 : UU.kind) === eU && UU.id === nU ? jU : void 0
    }

    function Lj(UU, jU) {
      const eU = jU.loadoutTargetId;
      if ("loadoutPerks" === jU.loadoutTargetSection) {
        const jU = UU.loadoutPerks.find((UU => UU.loadoutPerkId === eU));
        return {
          name: jU.loadoutPerkName,
          owned: jU.loadoutPerkOwned,
          equipped: jU.loadoutPerkEquipped
        }
      }
      const nU = Fj(UU, jU.loadoutTargetSection),
        FU = nU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === eU));
      return {
        name: FU.loadoutOptionName,
        owned: FU.loadoutOptionOwnedTier > 0,
        equipped: nU.loadoutSlotEquippedId === eU
      }
    }

    function Sj(UU, jU, eU, nU) {
      const [FU, OU] = UU(`${cU}:${jU}`, {
        [eU]: "\x01"
      }).split("\x01");
      return (0, SU.jsxs)(SU.Fragment, {
        children: [FU, (0, SU.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: nU
        }), OU]
      })
    }

    function cj(UU) {
      let {
        view: jU,
        onDismiss: eU,
        children: FU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), pU = jU.loadout, KU = jU.open ? pU.loadoutWalkthrough.map((UU => ({
        target: UU,
        info: Lj(pU, UU)
      }))).find((UU => {
        let {
          info: jU
        } = UU;
        return !jU.equipped
      })) : void 0;
      let TU = null,
        wU = null;
      if (void 0 !== KU) {
        const {
          target: UU,
          info: eU
        } = KU;
        jU.slot !== UU.loadoutTargetSection ? (TU = {
          kind: "section",
          id: UU.loadoutTargetSection
        }, wU = Sj(OU, "loadoutWalkthroughSection", "section", OU(tj[UU.loadoutTargetSection]))) : jU.selectedId !== UU.loadoutTargetId ? (TU = {
          kind: "Jl",
          id: UU.loadoutTargetId
        }, wU = Sj(OU, "loadoutWalkthroughPick", "name", eU.name)) : (TU = {
          kind: "act",
          id: UU.loadoutTargetId
        }, wU = Sj(OU, eU.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", eU.name))
      }
      const qU = null === TU ? null : function(UU) {
          return `${UU.kind}:${UU.id}`
        }(TU),
        [AU, lU] = (0, nU.useState)(null),
        JU = (0, nU.useCallback)((UU => {
          lU((jU => null !== UU ? {
            key: qU,
            node: UU
          } : (null === jU || void 0 === jU ? void 0 : jU.key) === qU ? null : jU))
        }), [qU]),
        WU = null !== qU && (null === AU || void 0 === AU ? void 0 : AU.key) === qU ? AU.node : null;
      return (0, SU.jsxs)(Dj.Provider, {
        value: {
          step: TU,
          targetRef: JU
        },
        children: [FU, null !== TU && null !== WU && (0, SU.jsx)(Nj, {
          target: WU,
          placement: Hj[TU.kind],
          onDismiss: eU,
          children: wU
        }, qU)]
      })
    }

    function Nj(UU) {
      let {
        target: jU,
        placement: eU,
        onDismiss: FU,
        children: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)(), KU = (0, nU.useRef)(jU);
      return KU.current = jU, (0, fj.r)("popup", KU, FU), (0, SU.jsxs)(zj.g, {
        target: jU,
        placement: eU,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, SU.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, SU.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: aj,
            alt: "",
            draggable: !1
          }), (0, SU.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: pU(`${cU}:operatorName`)
          }), (0, SU.jsx)(JU.l, {
            onClick: FU,
            ariaLabel: pU(`${cU}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, SU.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: OU
        })]
      })
    }
    const Xj = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function oj(UU) {
      let {
        cost: jU,
        loadout: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)();
      return jU.loadoutCostCoins <= 0 && 0 === jU.loadoutCostParts.length ? (0, SU.jsx)("span", {
        className: "LoadoutCost",
        children: nU(`${cU}:loadoutFree`)
      }) : (0, SU.jsxs)("span", {
        className: "LoadoutCost",
        children: [jU.loadoutCostCoins > 0 && (0, SU.jsx)(BU, {
          itemName: NU,
          amount: jU.loadoutCostCoins,
          held: eU.loadoutCoins
        }), jU.loadoutCostParts.map((UU => {
          const jU = nj(eU, UU.loadoutPartCurrency);
          return (0, SU.jsx)(BU, {
            itemName: jU.loadoutHeldPartItem,
            amount: UU.loadoutPartAmount,
            held: jU.loadoutHeldPartAmount
          }, UU.loadoutPartCurrency)
        }))]
      })
    }
    const Ej = {
      loadoutStatFireRate: `${cU}:loadoutUnitPerMinute`,
      loadoutStatReload: `${cU}:loadoutUnitSeconds`,
      loadoutStatResupply: `${cU}:loadoutUnitSeconds`
    };

    function Bj(UU) {
      return "loadoutStatPotency" === UU.loadoutStatKind ? (0, dU.N)(UU.loadoutStatValue) : String(UU.loadoutStatValue)
    }

    function Zj(UU) {
      var jU;
      let {
        option: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)(), FU = eU.loadoutOptionTiers, OU = null === (jU = FU[0]) || void 0 === jU ? void 0 : jU.loadoutTierStats.map((UU => UU.loadoutStatKind));
      if (!OU || 0 === OU.length) return null;
      const pU = eU.loadoutOptionOwnedTier,
        KU = (UU, jU) => {
          var eU;
          return null === (eU = FU[UU]) || void 0 === eU ? void 0 : eU.loadoutTierStats.find((UU => UU.loadoutStatKind === jU))
        };
      return (0, SU.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, SU.jsx)("thead", {
          children: (0, SU.jsxs)("tr", {
            children: [(0, SU.jsx)("th", {}), FU.map(((UU, jU) => (0, SU.jsx)("th", {
              className: wU()({
                Current: jU + 1 === pU,
                Next: jU === pU
              }),
              children: nU(`${cU}:loadoutTier`, {
                tier: (0, dU.N)(jU + 1)
              })
            }, jU)))]
          })
        }), (0, SU.jsx)("tbody", {
          children: OU.map((UU => {
            const jU = Ej[UU];
            return (0, SU.jsxs)("tr", {
              children: [(0, SU.jsxs)("th", {
                scope: "row",
                children: [nU(`${cU}:${UU}`), jU && (0, SU.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: nU(jU)
                })]
              }), FU.map(((jU, eU) => {
                const nU = KU(eU, UU),
                  FU = eU > 0 ? KU(eU - 1, UU) : void 0,
                  OU = nU && FU ? nU.loadoutStatValue - FU.loadoutStatValue : 0,
                  TU = Xj.has(UU) ? OU < 0 : OU > 0,
                  qU = eU === pU;
                return (0, SU.jsxs)("td", {
                  className: wU()({
                    Current: eU + 1 === pU,
                    Next: qU,
                    Gain: TU,
                    Owned: eU < pU
                  }),
                  children: [qU && TU && (0, SU.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: OU < 0 ? "\u25bc" : "\u25b2"
                  }), nU ? Bj(nU) : "-"]
                }, eU)
              }))]
            }, UU)
          }))
        })]
      })
    }

    function rj(UU) {
      let {
        view: jU,
        controller: eU,
        slot: nU,
        option: FU
      } = UU;
      const {
        t: OU
      } = (0, uU.P)(), pU = jU.loadout, KU = FU.loadoutOptionOwnedTier, TU = FU.loadoutOptionTiers.length, wU = nU.loadoutSlotEquippedId === FU.loadoutOptionId, qU = KU < TU ? FU.loadoutOptionTiers[KU].loadoutTierCost : null, AU = null !== qU && ej(pU, qU), lU = FU.loadoutOptionId, WU = Rj();
      return (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)(Ij, {
          icon: FU.loadoutOptionIcon,
          name: FU.loadoutOptionName,
          status: 0 === KU ? OU(`${cU}:loadoutLocked`) : TU > 1 ? OU(`${cU}:loadoutTier`, {
            tier: (0, dU.N)(KU)
          }) : null,
          locked: 0 === KU,
          equipped: wU
        }), (0, SU.jsx)("p", {
          className: "BoardDescription",
          children: FU.loadoutOptionDescription
        }), (0, SU.jsx)(Zj, {
          option: FU
        }), (0, SU.jsxs)("div", {
          ref: WU("act", lU),
          className: "BoardActions",
          children: [null !== qU && (0, SU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, SU.jsx)(oj, {
              cost: qU,
              loadout: pU
            }), (0, SU.jsx)(JU.o, {
              disabled: !AU || jU.pending,
              onClick: () => {
                eU.act(0 === KU ? "loadoutUnlock" : "loadoutUpgrade", lU)
              },
              children: 0 === KU ? OU(`${cU}:loadoutUnlock`) : OU(`${cU}:loadoutUpgrade`, {
                tier: (0, dU.N)(KU + 1)
              })
            })]
          }), null === qU && TU > 1 && (0, SU.jsx)("span", {
            className: "BoardHint",
            children: OU(`${cU}:loadoutMaxed`)
          }), KU > 0 && !wU && (0, SU.jsx)(JU.f, {
            disabled: jU.pending,
            onClick: () => {
              eU.act("loadoutEquip", lU)
            },
            children: OU(`${cU}:loadoutEquip`)
          })]
        })]
      })
    }

    function Yj(UU) {
      let {
        view: jU,
        controller: eU,
        perk: nU
      } = UU;
      const {
        t: FU
      } = (0, uU.P)(), OU = jU.loadout, pU = Oj(OU), KU = nU.loadoutPerkId, TU = Rj();
      return (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)(Ij, {
          icon: nU.loadoutPerkIcon,
          name: nU.loadoutPerkName,
          status: nU.loadoutPerkOwned ? null : FU(`${cU}:loadoutLocked`),
          locked: !nU.loadoutPerkOwned,
          equipped: nU.loadoutPerkEquipped
        }), (0, SU.jsx)("p", {
          className: "BoardDescription",
          children: nU.loadoutPerkDescription
        }), (0, SU.jsxs)("div", {
          ref: TU("act", KU),
          className: "BoardActions",
          children: [!nU.loadoutPerkOwned && (0, SU.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, SU.jsx)(oj, {
              cost: nU.loadoutPerkCost,
              loadout: OU
            }), (0, SU.jsx)(JU.o, {
              disabled: !ej(OU, nU.loadoutPerkCost) || jU.pending,
              onClick: () => {
                eU.act("loadoutUnlock", KU)
              },
              children: FU(`${cU}:loadoutUnlock`)
            })]
          }), nU.loadoutPerkOwned && !nU.loadoutPerkEquipped && (0, SU.jsx)(JU.f, {
            disabled: pU || jU.pending,
            onClick: () => {
              eU.act("loadoutEquip", KU)
            },
            children: FU(`${cU}:loadoutEquip`)
          }), nU.loadoutPerkOwned && !nU.loadoutPerkEquipped && pU && (0, SU.jsx)("span", {
            className: "BoardHint",
            children: FU(`${cU}:loadoutSocketsFullHint`)
          }), nU.loadoutPerkEquipped && (0, SU.jsx)(JU.Z, {
            disabled: jU.pending,
            onClick: () => {
              eU.act("loadoutUnequip", KU)
            },
            children: FU(`${cU}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Ij(UU) {
      let {
        icon: jU,
        name: eU,
        status: nU,
        locked: FU,
        equipped: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)();
      return (0, SU.jsxs)(IU, {
        icon: (0, SU.jsx)(oU, {
          itemName: jU
        }),
        name: eU,
        children: [null !== nU && (0, SU.jsx)("span", {
          className: wU()("LoadoutStatusText", {
            Locked: FU
          }),
          children: nU
        }), OU && (0, SU.jsx)("span", {
          className: "BoardBadge",
          children: pU(`${cU}:loadoutEquippedBadge`)
        })]
      })
    }

    function Gj(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const nU = jU.loadout;
      if ("loadoutPerks" === jU.slot) {
        const UU = nU.loadoutPerks.find((UU => UU.loadoutPerkId === jU.selectedId));
        return (0, SU.jsx)("section", {
          className: "BoardDetail",
          children: UU && (0, SU.jsx)(Yj, {
            view: jU,
            controller: eU,
            perk: UU
          })
        })
      }
      const FU = Fj(nU, jU.slot),
        OU = FU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === jU.selectedId));
      return (0, SU.jsx)("section", {
        className: "BoardDetail",
        children: OU && (0, SU.jsx)(rj, {
          view: jU,
          controller: eU,
          slot: FU,
          option: OU
        })
      })
    }

    function hj(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)(), FU = jU.loadout, OU = Rj();
      return (0, SU.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": nU(`${cU}:loadoutKit`),
        children: [FU.loadoutSlots.map((UU => {
          const FU = UU.loadoutSlotOptions.find((jU => jU.loadoutOptionId === UU.loadoutSlotEquippedId));
          return (0, SU.jsxs)("button", {
            ref: OU("section", UU.loadoutSlotKind),
            type: "button",
            className: wU()("LoadoutKitSlot", {
              Selected: jU.slot === UU.loadoutSlotKind
            }),
            onClick: () => {
              eU.selectSlot(UU.loadoutSlotKind)
            },
            children: [(0, SU.jsx)("span", {
              className: "LoadoutKitIcon",
              children: FU && (0, SU.jsx)(oU, {
                itemName: FU.loadoutOptionIcon
              })
            }), (0, SU.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, SU.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, SU.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: nU(tj[UU.loadoutSlotKind])
                }), FU && (0, SU.jsx)(Uj.b, {
                  owned: FU.loadoutOptionOwnedTier,
                  total: FU.loadoutOptionTiers.length
                })]
              }), (0, SU.jsx)("span", {
                className: "LoadoutKitName",
                children: null === FU || void 0 === FU ? void 0 : FU.loadoutOptionName
              })]
            })]
          }, UU.loadoutSlotKind)
        })), (0, SU.jsx)(Vj, {
          view: jU,
          controller: eU
        })]
      })
    }

    function Vj(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const {
        t: nU
      } = (0, uU.P)(), FU = jU.loadout, OU = FU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)), pU = Rj();
      return (0, SU.jsxs)("button", {
        ref: pU("section", "loadoutPerks"),
        type: "button",
        className: wU()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === jU.slot
        }),
        onClick: () => {
          eU.selectSlot("loadoutPerks")
        },
        children: [(0, SU.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, SU.jsx)("span", {
            className: "LoadoutKitLabel",
            children: nU(tj.loadoutPerks)
          }), (0, SU.jsx)("span", {
            className: "LoadoutPerkCount",
            children: nU(`${cU}:loadoutPerkCount`, {
              equipped: String(OU.length),
              max: String(FU.loadoutMaxPerks)
            })
          })]
        }), (0, SU.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: FU.loadoutMaxPerks
          }, ((UU, jU) => {
            const eU = OU[jU];
            return (0, SU.jsxs)("span", {
              className: wU()("LoadoutSocket", {
                Filled: eU,
                Empty: !eU
              }),
              children: [(0, SU.jsx)("span", {
                className: "LoadoutSocketWell",
                children: eU && (0, SU.jsx)(oU, {
                  itemName: eU.loadoutPerkIcon
                })
              }), (0, SU.jsx)("span", {
                className: "LoadoutSocketName",
                children: eU ? eU.loadoutPerkName : nU(`${cU}:loadoutPerkSocketEmpty`)
              })]
            }, jU)
          }))
        })]
      })
    }

    function yj(UU) {
      let {
        icon: jU,
        name: eU,
        selected: nU,
        equipped: FU,
        locked: OU,
        ownedTier: pU,
        tiers: KU,
        buttonRef: TU,
        onSelect: wU
      } = UU;
      const {
        t: qU
      } = (0, uU.P)();
      return (0, SU.jsxs)(YU, {
        icon: (0, SU.jsx)(oU, {
          itemName: jU
        }),
        name: eU,
        selected: nU,
        locked: OU,
        buttonRef: TU,
        onSelect: wU,
        children: [FU && (0, SU.jsx)("span", {
          className: "BoardBadge",
          children: qU(`${cU}:loadoutEquippedBadge`)
        }), OU && (0, SU.jsx)("span", {
          className: "BoardBadge Muted",
          children: qU(`${cU}:loadoutLocked`)
        }), !OU && (0, SU.jsx)(Uj.b, {
          owned: pU,
          total: KU
        })]
      })
    }

    function ij(UU) {
      let {
        view: jU,
        controller: eU
      } = UU;
      const nU = jU.loadout,
        FU = Rj();
      if ("loadoutPerks" === jU.slot) return (0, SU.jsx)("div", {
        className: "BoardTiles",
        children: nU.loadoutPerks.map((UU => (0, SU.jsx)(yj, {
          icon: UU.loadoutPerkIcon,
          name: UU.loadoutPerkName,
          selected: jU.selectedId === UU.loadoutPerkId,
          equipped: UU.loadoutPerkEquipped,
          locked: !UU.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: FU("Jl", UU.loadoutPerkId),
          onSelect: () => {
            eU.select(UU.loadoutPerkId)
          }
        }, UU.loadoutPerkId)))
      });
      const OU = Fj(nU, jU.slot);
      return (0, SU.jsx)("div", {
        className: "BoardTiles",
        children: OU.loadoutSlotOptions.map((UU => (0, SU.jsx)(yj, {
          icon: UU.loadoutOptionIcon,
          name: UU.loadoutOptionName,
          selected: jU.selectedId === UU.loadoutOptionId,
          equipped: OU.loadoutSlotEquippedId === UU.loadoutOptionId,
          locked: 0 === UU.loadoutOptionOwnedTier,
          ownedTier: UU.loadoutOptionOwnedTier,
          tiers: UU.loadoutOptionTiers.length,
          buttonRef: FU("Jl", UU.loadoutOptionId),
          onSelect: () => {
            eU.select(UU.loadoutOptionId)
          }
        }, UU.loadoutOptionId)))
      })
    }

    function gj(UU) {
      let {
        loadout: jU
      } = UU;
      return (0, SU.jsx)(GU, {
        coins: jU.loadoutCoins,
        children: jU.loadoutHeldParts.filter((UU => UU.loadoutHeldPartAmount > 0)).map((UU => (0, SU.jsx)(BU, {
          itemName: UU.loadoutHeldPartItem,
          amount: UU.loadoutHeldPartAmount
        }, UU.loadoutHeldPartCurrency)))
      })
    }

    function Qj(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, qU.i)(lj, jU.getSnapshot()),
        {
          t: nU
        } = (0, uU.P)();
      if (null === eU.loadout) return null;
      const FU = eU.notice;
      return (0, SU.jsx)(cj, {
        view: eU,
        onDismiss: jU.dismiss,
        children: (0, SU.jsxs)(XU, {
          open: eU.open,
          onDismiss: jU.dismiss,
          title: nU(`${cU}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, SU.jsx)(gj, {
            loadout: eU.loadout
          }),
          statusRefused: null === FU || void 0 === FU ? void 0 : FU.loadoutNoticeRefused,
          status: (0, SU.jsxs)(SU.Fragment, {
            children: [(0, SU.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: nU(`${cU}:loadoutRadioBadge`)
            }), null !== FU && nU(`${cU}:${FU.loadoutNoticeKey}`, {
              name: FU.loadoutNoticeName,
              tier: (0, dU.N)(FU.loadoutNoticeTier),
              max: String(eU.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, SU.jsx)(hj, {
            view: eU,
            controller: jU
          }), (0, SU.jsx)(ij, {
            view: eU,
            controller: jU
          }), (0, SU.jsx)(Gj, {
            view: eU,
            controller: jU
          })]
        })
      })
    }

    function Cj(UU, jU, eU) {
      const nU = UU.locatorEntries.find((UU => UU.locatorEntryId === eU));
      if (!nU) return null;
      const FU = nU.locatorEntryName;
      if ("locatorDisarm" === jU) return nU.locatorEntryArmed ? {
        board: mj(UU, null),
        notice: kj("locatorNoticeDisarmed", FU)
      } : null;
      if ("locatorArm" === jU) return nU.locatorEntryOwned && !nU.locatorEntryArmed ? {
        board: mj(UU, eU),
        notice: kj("locatorNoticeArmed", FU)
      } : null;
      if (nU.locatorEntryOwned || UU.locatorCoins < nU.locatorEntryPrice) return null;
      const OU = mj({
        ...UU,
        locatorCoins: UU.locatorCoins - nU.locatorEntryPrice
      }, eU);
      return {
        board: {
          ...OU,
          locatorEntries: OU.locatorEntries.map((UU => UU.locatorEntryId === eU ? {
            ...UU,
            locatorEntryOwned: !0
          } : UU))
        },
        notice: kj("locatorNoticeBought", FU)
      }
    }

    function mj(UU, jU) {
      return {
        ...UU,
        locatorEntries: UU.locatorEntries.map((UU => {
          const eU = UU.locatorEntryId === jU;
          return UU.locatorEntryArmed === eU ? UU : {
            ...UU,
            locatorEntryArmed: eU
          }
        }))
      }
    }

    function kj(UU, jU) {
      return {
        locatorNoticeKey: UU,
        locatorNoticeRefused: !1,
        locatorNoticeName: jU
      }
    }
    const sj = "containmentLocatorView";
    class bj extends jj {
      constructor(UU, jU, eU, nU) {
        super(UU, jU, eU, nU, ((UU, jU) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: UU,
            locatorAnomalyId: jU
          }
        })), Cj), this.snapshot = this.buildSnapshot()
      }
      messageOpens(UU) {
        return UU.locatorMessageOpens
      }
      messageNotice(UU) {
        return UU.locatorNotice
      }
      openingSelection(UU) {
        var jU;
        const eU = UU.locatorEntries;
        return (null !== (jU = eU.find((UU => UU.locatorEntryArmed))) && void 0 !== jU ? jU : eU[0]).locatorEntryId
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
    const Mj = {
        locatorContained: `${cU}:locatorFlavourContained`,
        locatorEncountered: `${cU}:locatorFlavourEncountered`,
        locatorUnseen: `${cU}:locatorFlavourUnseen`
      },
      xj = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${cU}:locatorAttunedNormal`,
        codexHardOnly: `${cU}:locatorAttunedHard`
      };

    function vj() {
      return (0, SU.jsx)(SU.Fragment, {
        children: Array.from({
          length: 5
        }, ((UU, jU) => (0, SU.jsx)("span", {
          className: "LocatorFly",
          children: (0, SU.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, jU)))
      })
    }

    function Pj(UU) {
      let {
        entry: jU
      } = UU;
      const {
        t: eU
      } = (0, uU.P)();
      return jU.locatorEntryArmed ? (0, SU.jsx)("span", {
        className: "BoardBadge Armed",
        children: eU(`${cU}:locatorArmedBadge`)
      }) : jU.locatorEntryOwned ? (0, SU.jsx)("span", {
        className: "BoardBadge",
        children: eU(`${cU}:locatorOwnedBadge`)
      }) : null
    }

    function dj(UU) {
      let {
        entry: jU,
        coins: eU,
        inTile: nU = !1
      } = UU;
      return (0, SU.jsx)(BU, {
        itemName: NU,
        amount: jU.locatorEntryPrice,
        held: eU,
        inTile: nU
      })
    }

    function Ue(UU) {
      let {
        view: jU,
        controller: eU,
        entry: nU
      } = UU;
      const {
        t: FU
      } = (0, uU.P)(), OU = nU.locatorEntryId, pU = jU.locators.locatorEntries.find((UU => UU.locatorEntryArmed && UU !== nU));
      return (0, SU.jsxs)("div", {
        className: "BoardActions",
        children: [nU.locatorEntryArmed && (0, SU.jsx)(JU.Z, {
          disabled: jU.pending,
          onClick: () => {
            eU.act("locatorDisarm", OU)
          },
          children: FU(`${cU}:locatorDisarm`)
        }), nU.locatorEntryOwned && !nU.locatorEntryArmed && (0, SU.jsx)(JU.f, {
          disabled: jU.pending,
          onClick: () => {
            eU.act("locatorArm", OU)
          },
          children: FU(`${cU}:locatorArm`)
        }), !nU.locatorEntryOwned && (0, SU.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, SU.jsx)(dj, {
            entry: nU,
            coins: jU.locators.locatorCoins
          }), (0, SU.jsx)(JU.o, {
            disabled: jU.locators.locatorCoins < nU.locatorEntryPrice || jU.pending,
            onClick: () => {
              eU.act("locatorBuy", OU)
            },
            children: FU(`${cU}:locatorBuy`)
          })]
        }), pU && !nU.locatorEntryArmed && (0, SU.jsx)("span", {
          className: "BoardHint",
          children: FU(`${cU}:locatorReplacesHint`, {
            name: pU.locatorEntryName
          })
        })]
      })
    }

    function je(UU) {
      let {
        entry: jU
      } = UU;
      return "locatorUnseen" === jU.locatorEntryStanding ? (0, SU.jsx)(oU, {
        itemName: "Compass"
      }) : (0, SU.jsx)(EU, {
        anomalyId: jU.locatorEntryId,
        caught: "locatorContained" === jU.locatorEntryStanding
      })
    }

    function ee(UU) {
      let {
        view: jU,
        controller: eU,
        entry: nU
      } = UU;
      const {
        t: FU
      } = (0, uU.P)(), OU = xj[nU.locatorEntryDifficulty];
      return (0, SU.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, SU.jsxs)("div", {
          className: wU()("LocatorLabel", {
            Armed: nU.locatorEntryArmed
          }),
          children: [(0, SU.jsx)(IU, {
            icon: (0, SU.jsx)(je, {
              entry: nU
            }),
            name: FU(`${cU}:locatorName`, {
              name: nU.locatorEntryName
            }),
            children: (0, SU.jsx)(Pj, {
              entry: nU
            })
          }), (0, SU.jsx)("p", {
            className: "BoardDescription",
            children: FU(nU.locatorEntryArmed ? `${cU}:locatorFlavourArmed` : Mj[nU.locatorEntryStanding])
          }), null !== OU && (0, SU.jsx)("p", {
            className: "LocatorAttuned",
            children: FU(OU)
          }), (0, SU.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: FU(`${cU}:locatorUsage`)
          })]
        }), (0, SU.jsx)(Ue, {
          view: jU,
          controller: eU,
          entry: nU
        })]
      })
    }

    function ne(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, qU.i)(sj, jU.getSnapshot()),
        {
          t: nU
        } = (0, uU.P)(),
        FU = eU.locators;
      if (null === FU) return null;
      const OU = FU.locatorEntries.find((UU => UU.locatorEntryId === eU.selectedId)),
        pU = eU.notice;
      return (0, SU.jsxs)(XU, {
        open: eU.open,
        onDismiss: jU.dismiss,
        title: nU(`${cU}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, SU.jsx)(vj, {}),
        headerExtra: (0, SU.jsx)(GU, {
          coins: FU.locatorCoins
        }),
        statusRefused: null === pU || void 0 === pU ? void 0 : pU.locatorNoticeRefused,
        status: (0, SU.jsxs)(SU.Fragment, {
          children: [(0, SU.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: nU(`${cU}:locatorKeeperName`)
          }), null !== pU && nU(`${cU}:${pU.locatorNoticeKey}`, {
            name: pU.locatorNoticeName
          })]
        }),
        children: [(0, SU.jsx)("div", {
          className: "BoardTiles",
          children: FU.locatorEntries.map((UU => (0, SU.jsxs)(YU, {
            icon: (0, SU.jsx)(je, {
              entry: UU
            }),
            name: UU.locatorEntryName,
            selected: UU === OU,
            locked: !1,
            className: wU()("LocatorTag", {
              Armed: UU.locatorEntryArmed
            }),
            onSelect: () => {
              jU.select(UU.locatorEntryId)
            },
            children: [(0, SU.jsx)(Pj, {
              entry: UU
            }), !UU.locatorEntryOwned && (0, SU.jsx)(dj, {
              entry: UU,
              coins: FU.locatorCoins,
              inTile: !0
            })]
          }, UU.locatorEntryId)))
        }), (0, SU.jsx)(ee, {
          view: eU,
          controller: jU,
          entry: OU
        })]
      })
    }

    function Fe(UU) {
      let {
        loadout: jU,
        codex: eU,
        locator: nU
      } = UU;
      return (0, SU.jsxs)(SU.Fragment, {
        children: [(0, SU.jsx)(Qj, {
          controller: jU
        }), (0, SU.jsx)(PU, {
          controller: eU
        }), (0, SU.jsx)(ne, {
          controller: nU
        })]
      })
    }
    var Oe = eU(46763);
    class pe {
      constructor(UU) {
        this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(UU, jU) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, jU(), this.notify()
        }), Oe.c), this.sendMessageToServer(UU), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }
    var Ke = eU(66783);
    const Te = new Map([
      ["npc_general", aj],
      ["npc_tentacle_guy", Ke]
    ]);

    function we(UU) {
      const jU = Te.get(UU);
      if (void 0 === jU) return null;
      const eU = document.createElement("img");
      return eU.src = jU, eU.alt = "", eU.draggable = !1, eU.style.imageRendering = "pixelated", eU
    }
    const qe = function() {
      let UU, jU = !1,
        eU = null,
        TU = null;
      const wU = [],
        qU = UU => {
          for (const jU of wU) jU !== UU && jU.close();
          (0, KU.A)()
        },
        uU = UU => {
          UU && (0, KU.n)()
        },
        AU = new pe((jU => {
          UU.sendMessageToServer(jU.messageType, jU.data)
        })),
        lU = new Jj((UU => {
          pU.m.Au(lj, UU, !0)
        }), qU, uU, AU),
        JU = new yU((UU => {
          pU.m.Au(VU, UU, !0)
        }), qU, uU),
        WU = new bj((UU => {
          pU.m.Au(sj, UU, !0)
        }), qU, uU, AU);
      wU.push(lU, JU, WU);
      return {
        onCreate: jU => {
          UU = jU, eU = (0, KU.K)(null, {
            content: (0, nU.createElement)(Fe, {
              loadout: lU,
              codex: JU,
              locator: WU
            }),
            onClose: () => {
              for (const UU of wU) UU.close()
            }
          }), TU = (0, OU.g)(we)
        },
        onReceivedMessageFromServer: (UU, jU) => {
          "containmentLoadout" === UU ? lU.Gu(jU) : "containmentLoadoutClose" === UU ? lU.isOpen() && (lU.close(), (0, KU.m)()) : "containmentCodex" === UU ? JU.Gu(jU) : "containmentLocator" === UU && WU.Gu(jU)
        },
        yu: () => {
          jU || FU.e.get("loadingOverlayVisible") || (jU = !0, UU.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var UU, jU;
          null === (UU = eU) || void 0 === UU || UU(), eU = null, null === (jU = TU) || void 0 === jU || jU(), TU = null;
          for (const eU of wU) eU.dispose();
          AU.dispose()
        }
      }
    }
  },
  39122: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => GU,
      G: () => hU,
      H: () => YU,
      I: () => VU,
      b: () => TU,
      c: () => oU,
      f: () => KU,
      j: () => rU,
      m: () => NU,
      n: () => RU,
      q: () => ZU,
      s: () => BU,
      v: () => cU,
      z: () => IU
    });
    var nU = eU(32);
    const FU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      OU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KU = OU.filter((UU => "docsButton" !== UU)),
      TU = pU.filter((UU => "aiHelperButton" !== UU)),
      wU = "codeEditorTutorials",
      qU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      lU = null;
    const JU = new Set,
      WU = new Set;
    let aU = null;
    const zU = new Set,
      fU = new Set;

    function tU() {
      fU.forEach((UU => {
        UU()
      }))
    }

    function HU() {
      if (!AU) {
        const UU = nU.g.getItem(wU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function DU(UU) {
      const jU = HU();
      jU[UU] || (AU = {
        ...jU,
        [UU]: !0
      }, nU.g.setItem(wU, AU))
    }

    function RU(UU) {
      return "docsOverview" === UU ? OU : "aiHelperOverview" === UU ? pU : lU ? FU[lU] : []
    }

    function LU(UU) {
      return ("worldCodeButton" !== UU || !HU().worldCodeIntroShown) && !zU.has(UU)
    }

    function SU(UU) {
      var jU;
      return (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU ? aU.stepsDone : JU
    }

    function cU(UU, jU) {
      if (! function(UU) {
          return aU ? aU.name === UU : "welcome" === UU
        }(UU) || !LU(jU) || SU(UU).has(jU)) return !1;
      if (aU) return !0;
      const eU = qU[jU];
      return eU ? !HU()[eU] || WU.has(jU) : !HU()[uU[UU]]
    }

    function NU(UU) {
      var jU;
      return null !== (jU = RU(UU).find((jU => cU(UU, jU)))) && void 0 !== jU ? jU : null
    }

    function XU(UU) {
      var jU;
      DU(uU[UU]), (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU && (aU = null)
    }

    function oU(UU) {
      const jU = (aU ? [aU.name] : ["welcome", "docsOverview"]).find((jU => NU(jU) === UU));
      if (!jU) return;
      SU(jU).add(UU);
      const eU = qU[UU];
      eU && (DU(eU), aU || WU.add(UU)), null === NU(jU) && XU(jU), tU()
    }

    function EU(UU, jU) {
      const eU = RU(UU),
        nU = SU(UU);
      for (let FU = eU.indexOf(jU) - 1; FU >= 0; FU--)
        if (nU.has(eU[FU]) && LU(eU[FU])) return eU[FU];
      return null
    }

    function BU(UU, jU) {
      return null !== EU(UU, jU)
    }

    function ZU(UU, jU) {
      const eU = EU(UU, jU);
      eU && (SU(UU).delete(eU), tU())
    }

    function rU(UU) {
      XU(UU), "welcome" === UU && RU("welcome").forEach((UU => {
        const jU = qU[UU];
        jU && DU(jU)
      })), tU()
    }

    function YU(UU) {
      aU = {
        name: UU,
        stepsDone: new Set
      }, tU()
    }

    function IU() {
      (aU || 0 !== JU.size || 0 !== WU.size) && (aU = null, JU.clear(), WU.clear(), tU())
    }

    function GU(UU, jU) {
      const eU = jU ? UU : lU === UU ? null : lU;
      eU !== lU && (lU = eU, tU())
    }

    function hU(UU, jU) {
      zU.has(UU) === jU && (jU ? zU.delete(UU) : zU.add(UU), tU())
    }

    function VU(UU) {
      return fU.add(UU), () => {
        fU.delete(UU)
      }
    }
  },
  66643: (UU, jU, eU) => {
    var nU = {
      "./breach-zero-uncaught.webp": 66647,
      "./breach-zero.webp": 66651,
      "./brood-father-uncaught.webp": 66660,
      "./brood-father.webp": 66667,
      "./carousel-uncaught.webp": 66676,
      "./carousel.webp": 66682,
      "./deadlock-uncaught.webp": 66686,
      "./deadlock.webp": 66691,
      "./doom-warlord-uncaught.webp": 66700,
      "./doom-warlord.webp": 66705,
      "./frost-revenant-uncaught.webp": 66709,
      "./frost-revenant.webp": 66711,
      "./hollow-choir-uncaught.webp": 66718,
      "./hollow-choir.webp": 66724,
      "./magma-warden-uncaught.webp": 66731,
      "./magma-warden.webp": 66734,
      "./patient-zero-uncaught.webp": 66742,
      "./patient-zero.webp": 66751,
      "./siege-engine-uncaught.webp": 66758,
      "./siege-engine.webp": 66764,
      "./warp-stalker-uncaught.webp": 66770,
      "./warp-stalker.webp": 66774
    };

    function FU(UU) {
      var jU = OU(UU);
      return eU(jU)
    }

    function OU(UU) {
      if (!eU.o(nU, UU)) {
        var jU = new Error("Cannot find module '" + UU + "'");
        throw jU.code = "MODULE_NOT_FOUND", jU
      }
      return nU[UU]
    }
    FU.keys = function() {
      return Object.keys(nU)
    }, FU.resolve = OU, UU.exports = FU, FU.id = 66643
  },
  66647: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66651: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66660: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66667: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66676: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66682: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66686: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66691: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66700: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66705: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66709: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66711: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66718: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66724: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66731: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66734: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66742: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66751: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66758: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66764: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66770: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66774: (UU, jU, eU) => {
    UU.exports = eU.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66783: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);