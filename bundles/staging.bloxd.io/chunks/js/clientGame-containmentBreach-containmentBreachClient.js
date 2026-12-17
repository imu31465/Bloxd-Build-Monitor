export const id = 18;
export const ids = [18];
export const modules = {
  66675: (OO, DO, MO) => {
    var TO = {
      "./breach-zero-uncaught.webp": 66677,
      "./breach-zero.webp": 66683,
      "./brood-father-uncaught.webp": 66691,
      "./brood-father.webp": 66693,
      "./carousel-uncaught.webp": 66701,
      "./carousel.webp": 66706,
      "./deadlock-uncaught.webp": 66714,
      "./deadlock.webp": 66716,
      "./doom-warlord-uncaught.webp": 66719,
      "./doom-warlord.webp": 66727,
      "./frost-revenant-uncaught.webp": 66734,
      "./frost-revenant.webp": 66742,
      "./hollow-choir-uncaught.webp": 66749,
      "./hollow-choir.webp": 66757,
      "./magma-warden-uncaught.webp": 66760,
      "./magma-warden.webp": 66769,
      "./patient-zero-uncaught.webp": 66772,
      "./patient-zero.webp": 66780,
      "./siege-engine-uncaught.webp": 66782,
      "./siege-engine.webp": 66784,
      "./warp-stalker-uncaught.webp": 66788,
      "./warp-stalker.webp": 66792
    };

    function SO(OO) {
      var DO = HO(OO);
      return MO(DO)
    }

    function HO(OO) {
      if (!MO.o(TO, OO)) {
        var DO = new Error("Cannot find module '" + OO + "'");
        throw DO.code = "MODULE_NOT_FOUND", DO
      }
      return TO[OO]
    }
    SO.keys = function() {
      return Object.keys(TO)
    }, SO.resolve = HO, OO.exports = SO, SO.id = 66675
  },
  39003: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => IO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(1386);

    function IO(OO) {
      let {
        owned: DO,
        total: MO
      } = OO;
      return MO <= 1 ? null : (0, HO.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: MO
        }, ((OO, MO) => (0, HO.jsx)("span", {
          className: SO()("TierPip", {
            Filled: MO < DO
          })
        }, MO)))
      })
    }
  },
  38687: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO,
      f: () => KO,
      i: () => UO,
      j: () => EO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(80),
      uO = MO(1821),
      kO = MO(1940),
      aO = MO(1812),
      QO = MO(1579),
      LO = MO(1489),
      gO = MO(38696),
      zO = MO(1386);

    function EO(OO) {
      const [DO, MO] = (0, HO.useState)((() => (0, gO.l)(OO)));
      return (0, HO.useEffect)((() => (MO((0, gO.l)(OO)), (0, gO.P)((() => {
        MO((0, gO.l)(OO))
      })))), [OO]), DO
    }

    function PO(OO, DO) {
      "function" === typeof OO ? OO(DO) : OO && (OO.current = DO)
    }

    function xO(OO) {
      let {
        tutorial: DO,
        step: MO,
        enabled: TO = !0
      } = OO;
      const SO = EO(DO);
      return TO && SO === MO
    }

    function XO(OO, DO) {
      const MO = (0, gO.p)(OO),
        TO = MO.indexOf(DO);
      return !MO.slice(TO + 1).some((DO => (0, gO.w)(OO, DO)))
    }

    function pO(OO, DO, MO, TO) {
      let {
        tutorial: SO,
        step: HO,
        waitForClick: IO = !1,
        onPrevious: uO
      } = OO;
      const kO = DO && (0, gO.u)(SO, HO),
        aO = DO && !XO(SO, HO),
        LO = IO ? TO : MO;
      let zO = null;
      kO ? zO = () => {
        null === uO || void 0 === uO || uO(), (0, gO.t)(SO, HO)
      } : aO && (zO = () => {
        (0, gO.h)(SO)
      }), (0, QO.r)("popup", null !== LO && void 0 !== LO ? LO : MO, zO, DO && null !== LO, null, kO ? void 0 : "controller:menusSkipTutorial")
    }

    function wO(OO) {
      let {
        tutorial: DO,
        step: MO,
        text: TO,
        waitForClick: SO = !1,
        onPrevious: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)(), uO = XO(DO, MO);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialStepText",
          children: TO
        }), (0, zO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, gO.u)(DO, MO) && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === HO || void 0 === HO || HO(), (0, gO.t)(DO, MO)
            },
            children: IO("tutorial:back")
          }), !SO && (0, zO.jsx)(kO.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.e)(MO)
            },
            padDefaultFocus: !0,
            children: IO(uO ? "tutorial:done" : "tutorial:next")
          }), !uO && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.h)(DO)
            },
            children: IO("tutorial:skip")
          })]
        })]
      })
    }
    const CO = 6;

    function ZO(OO) {
      let {
        rect: DO,
        margin: MO
      } = OO;
      const TO = Math.max(0, DO.top - MO),
        SO = DO.bottom + MO,
        HO = Math.max(0, DO.left - MO),
        IO = DO.right + MO;
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: SO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: 0,
            width: HO,
            height: SO - TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: IO,
            right: 0,
            height: SO - TO
          }
        })]
      })
    }

    function KO(OO) {
      let {
        target: DO,
        placement: MO,
        boxRef: TO,
        className: kO,
        spotlight: QO = !0,
        spotlightMargin: LO = CO,
        children: gO
      } = OO;
      const {
        getArrowProps: EO,
        getTooltipProps: PO,
        setTooltipRef: xO,
        setTriggerRef: XO,
        update: pO
      } = (0, uO.d)({
        placement: MO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, LO]
      });
      (0, HO.useLayoutEffect)((() => {
        XO(DO)
      }), [DO, XO]);
      const wO = function(OO, DO) {
        const [MO, TO] = (0, HO.useState)(null);
        return (0, HO.useEffect)((() => {
          if (!DO || !OO) return void TO(null);
          let MO = 0,
            SO = null;
          const HO = () => {
            const DO = OO.getBoundingClientRect();
            SO && DO.left === SO.left && DO.top === SO.top && DO.width === SO.width && DO.height === SO.height || (SO = DO, TO(DO)), MO = requestAnimationFrame(HO)
          };
          return HO(), () => {
            cancelAnimationFrame(MO)
          }
        }), [OO, DO]), MO
      }(DO, QO);
      (0, HO.useEffect)((() => {
        null === pO || void 0 === pO || pO()
      }), [wO, pO]), (0, HO.useEffect)((() => {
        if (QO || !DO || !pO) return;
        const OO = new ResizeObserver((() => {
          pO()
        }));
        return OO.observe(DO), DO.parentElement && OO.observe(DO.parentElement), () => {
          OO.disconnect()
        }
      }), [DO, QO, pO]), (0, HO.useEffect)((() => {
        QO && (null === DO || void 0 === DO || DO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [DO, QO]);
      const KO = (0, HO.useCallback)((OO => {
        xO(OO), TO && (TO.current = OO)
      }), [xO, TO]);
      return (0, IO.createPortal)((0, zO.jsxs)(zO.Fragment, {
        children: [wO && (0, zO.jsx)(ZO, {
          rect: wO,
          margin: LO
        }), (0, zO.jsxs)("div", {
          ref: KO,
          ...PO({
            className: SO()("tooltip-container SmallTextLight TutorialStep", kO)
          }),
          children: [gO, (0, zO.jsx)("div", {
            ...EO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, aO.g)())
    }
    const UO = (0, HO.forwardRef)((function(OO, DO) {
      let {
        placement: MO = "right",
        children: TO,
        ...SO
      } = OO;
      const IO = xO(SO),
        uO = (0, HO.useRef)(null),
        kO = (0, HO.useRef)(null);
      pO(SO, IO, uO, kO);
      const [aO, QO] = (0, HO.useState)(null), LO = TO.ref, gO = (0, HO.useCallback)((OO => {
        kO.current = OO, QO(OO), PO(DO, OO), PO(LO, OO)
      }), [DO, LO]);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, HO.cloneElement)(TO, {
          ref: gO
        }), IO && (0, zO.jsx)(KO, {
          target: aO,
          placement: MO,
          boxRef: uO,
          children: (0, zO.jsx)(wO, {
            ...SO
          })
        })]
      })
    }));

    function sO(OO) {
      const DO = xO(OO),
        MO = (0, HO.useRef)(null);
      return pO(OO, DO, MO, null), DO ? (0, IO.createPortal)((0, zO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, zO.jsx)("div", {
          ref: MO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, zO.jsx)(wO, {
            ...OO
          })
        })
      }), (0, aO.g)()) : null
    }
  },
  66796: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => TO
    });
    class TO {
      constructor(OO, DO, MO) {
        this.kL = OO, this.beforeOpen = DO, this.afterClose = MO, this.open = !1, this.Vg = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Vg && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(OO) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(OO)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Vg = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Vg || (this.snapshot = this.buildSnapshot(), this.kL(this.snapshot))
      }
    }
  },
  66670: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => QM
    });
    var TO = MO(63);
    var SO = MO(13),
      HO = MO(2738),
      IO = MO(18),
      uO = MO(4260),
      kO = MO(1348),
      aO = MO.n(kO),
      QO = MO(1926),
      LO = MO(1489),
      gO = MO(6974),
      zO = MO(1955),
      EO = MO(1940),
      PO = MO(2743),
      xO = MO(1812),
      XO = MO(2558),
      pO = MO(2654),
      wO = MO(115);
    const CO = MO(66675),
      ZO = Object.fromEntries(CO.keys().map((OO => [OO.replace(/^\.\/(.*)\.webp$/, "$1"), CO(OO)]))),
      KO = new Set;

    function UO(OO, DO) {
      const MO = DO ? OO : `${OO}-uncaught`,
        TO = (0, wO.e)(ZO, MO);
      return void 0 !== TO || KO.has(MO) || (KO.add(MO), console.warn(`Containment Breach has no mugshot ${MO}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), TO
    }
    var sO = MO(1386);
    const AO = "containmentBreach",
      RO = "Gold Coin";

    function jO(OO) {
      let {
        open: DO,
        onDismiss: MO,
        title: TO,
        className: SO,
        decor: HO,
        headerExtra: IO,
        status: uO,
        statusRefused: kO = !1,
        children: QO
      } = OO;
      const LO = `${SO}Title`;
      return (0, sO.jsx)(gO.b, {
        show: DO,
        close: MO,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, sO.jsxs)("section", {
          className: aO()("ContainmentBoardPanel", SO),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": LO,
          children: [HO && (0, sO.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: HO
          }), (0, sO.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, sO.jsx)("h2", {
              id: LO,
              className: "VisuallyHidden",
              children: TO
            }), IO, (0, sO.jsx)(EO.k, {
              onClick: MO
            })]
          }), (0, sO.jsx)("div", {
            className: "BoardBody",
            children: QO
          }), void 0 !== uO && (0, sO.jsx)("footer", {
            className: aO()("BoardStatus", {
              Refused: kO
            }),
            children: uO
          })]
        })
      })
    }

    function eO(OO) {
      let {
        itemName: DO
      } = OO;
      return (0, sO.jsx)(PO.e, {
        itemName: DO,
        amount: 0
      })
    }

    function yO(OO) {
      let {
        anomalyId: DO,
        caught: MO
      } = OO;
      const SO = (0, TO.useRef)(null);
      return (0, zO.b)(SO, !MO), (0, sO.jsx)("span", {
        ref: SO,
        className: aO()("BoardMugshot", {
          Uncaught: !MO
        }),
        children: (0, sO.jsx)("img", {
          src: UO(DO, MO),
          alt: "",
          draggable: !1
        })
      })
    }

    function iO(OO) {
      let {
        itemName: DO,
        amount: MO,
        held: TO,
        inTile: SO = !1
      } = OO;
      return (0, sO.jsx)(xO.d, {
        delayShow: 200,
        hoverOnly: SO,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, sO.jsx)(WO, {
          itemName: DO,
          amount: MO,
          held: TO
        }),
        children: (0, sO.jsxs)("span", {
          className: aO()("BoardChip", {
            Short: void 0 !== TO && TO < MO
          }),
          children: [(0, sO.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, sO.jsx)(eO, {
              itemName: DO
            })
          }), MO.toLocaleString()]
        })
      })
    }
    const YO = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function WO(OO) {
      var DO;
      let {
        itemName: MO,
        amount: TO,
        held: SO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), IO = (0, pO.e)("itemInfo", (OO => OO[MO])), {
        lore: uO,
        droppedBy: kO
      } = function(OO) {
        if ("string" !== typeof OO) return {
          lore: OO,
          droppedBy: null
        };
        const DO = YO.exec(OO);
        return null === DO ? {
          lore: OO,
          droppedBy: null
        } : {
          lore: "" === DO[1] ? void 0 : DO[1],
          droppedBy: DO[2]
        }
      }(null === IO || void 0 === IO ? void 0 : IO.description);
      return (0, sO.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, sO.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, sO.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, sO.jsx)(eO, {
              itemName: MO
            })
          }), (0, sO.jsx)(XO.d, {
            text: null !== (DO = null === IO || void 0 === IO ? void 0 : IO.displayName) && void 0 !== DO ? DO : MO,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== uO || null !== kO) && (0, sO.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== uO && (0, sO.jsx)(XO.d, {
            text: uO,
            className: "BoardChipTooltipDescription"
          }), null !== kO && (0, sO.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, sO.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: HO(`${AO}:chipDroppedBy`)
            }), kO]
          })]
        }), void 0 !== SO && (0, sO.jsxs)("div", {
          className: aO()("BoardChipTooltipHeld", {
            Short: SO < TO
          }),
          children: [(0, sO.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: HO(`${AO}:chipYouHave`)
          }), (0, sO.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, sO.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: SO.toLocaleString()
            }), ` / ${TO.toLocaleString()}`]
          }), (0, sO.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, sO.jsx)("span", {
              style: {
                width: (TO > 0 ? 100 * Math.min(1, SO / TO) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function fO(OO) {
      let {
        icon: DO,
        name: MO,
        selected: TO,
        locked: SO,
        className: HO,
        buttonRef: IO,
        onSelect: uO,
        children: kO
      } = OO;
      return (0, sO.jsxs)("button", {
        ref: IO,
        type: "button",
        className: aO()("BoardTile", HO, {
          Selected: TO,
          Locked: SO
        }),
        onClick: uO,
        children: [(0, sO.jsx)("span", {
          className: "BoardTileIcon",
          children: DO
        }), (0, sO.jsx)("span", {
          className: "BoardTileName",
          children: MO
        }), kO]
      })
    }

    function NO(OO) {
      let {
        icon: DO,
        name: MO,
        children: TO
      } = OO;
      return (0, sO.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, sO.jsx)("span", {
          className: "BoardDetailIcon",
          children: DO
        }), (0, sO.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, sO.jsx)("h3", {
            children: MO
          }), (0, sO.jsx)("span", {
            className: "BoardDetailStatus",
            children: TO
          })]
        })]
      })
    }

    function lO(OO) {
      let {
        coins: DO,
        children: MO
      } = OO;
      return (0, sO.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, sO.jsx)(iO, {
          itemName: RO,
          amount: DO
        }), MO]
      })
    }
    var dO = MO(66796);
    const qO = "containmentCodexView";
    class hO extends dO.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = OO => {
          this.selectedId = OO, this.emit()
        }
      }
      iL(OO) {
        this.entries = OO.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const rO = {
        codexAnyDifficulty: `${AO}:codexNeedsAny`,
        codexNormalOnly: `${AO}:codexNeedsNormal`,
        codexHardOnly: `${AO}:codexNeedsHard`
      },
      cO = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      JO = {
        codexContained: `${AO}:codexContainedBadge`,
        codexEncountered: `${AO}:codexEncounteredBadge`,
        codexUnidentified: `${AO}:codexUnidentifiedBadge`
      },
      BO = ["94%", "81%", "88%", "46%", "72%"];

    function mO(OO) {
      let {
        entry: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)();
      return (0, sO.jsx)("span", {
        className: aO()("BoardBadge", cO[DO.codexEntryState]),
        children: MO(JO[DO.codexEntryState])
      })
    }

    function FO(OO) {
      const {
        t: DO
      } = (0, LO.E)();
      return "codexUnidentified" === OO.codexEntryState ? DO(`${AO}:codexUnidentifiedName`) : OO.codexEntryName
    }

    function tO(OO) {
      let {
        entry: DO
      } = OO;
      return "codexUnidentified" === DO.codexEntryState ? (0, sO.jsx)(eO, {
        itemName: "Book"
      }) : (0, sO.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, sO.jsx)(yO, {
          anomalyId: DO.codexEntryId,
          caught: "codexContained" === DO.codexEntryState
        }), (0, sO.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function oO(OO) {
      let {
        entry: DO,
        selected: MO,
        onSelect: TO
      } = OO;
      const SO = "codexUnidentified" === DO.codexEntryState;
      return (0, sO.jsxs)(fO, {
        icon: (0, sO.jsx)(tO, {
          entry: DO
        }),
        name: FO(DO),
        selected: MO,
        locked: SO,
        className: aO()("CodexFolder", cO[DO.codexEntryState]),
        onSelect: () => {
          TO(DO.codexEntryId)
        },
        children: [!SO && (0, sO.jsx)(mO, {
          entry: DO
        }), SO && (0, sO.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function vO(OO) {
      let {
        count: DO
      } = OO;
      const MO = [];
      for (let TO = Math.min(DO, 25); TO > 0; TO -= 5) MO.push(Math.min(TO, 5));
      return (0, sO.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: MO.map(((OO, DO) => (0, sO.jsx)("span", {
          className: aO()("CodexTallyGroup", {
            Gate: 5 === OO
          }),
          children: Array.from({
            length: Math.min(OO, 4)
          }, ((OO, DO) => (0, sO.jsx)("span", {
            className: "CodexTallyMark"
          }, DO)))
        }, DO)))
      })
    }

    function VO(OO) {
      let {
        contained: DO,
        total: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return (0, sO.jsxs)("div", {
        className: "CodexProgress",
        children: [TO(`${AO}:codexProgress`, {
          contained: String(DO),
          total: String(MO)
        }), (0, sO.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, sO.jsx)("span", {
            style: {
              width: DO / MO * 100 + "%"
            }
          })
        })]
      })
    }

    function bO(OO) {
      let {
        entry: DO,
        fileNumber: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)(), SO = "codexContained" === DO.codexEntryState;
      return (0, sO.jsx)("section", {
        className: "BoardDetail",
        children: (0, sO.jsxs)("article", {
          className: aO()("CodexDossier", cO[DO.codexEntryState]),
          children: [(0, sO.jsx)("span", {
            className: "CodexFileNumber",
            children: TO(`${AO}:codexFileNumber`, {
              number: String(MO).padStart(3, "0")
            })
          }), (0, sO.jsx)(NO, {
            icon: (0, sO.jsx)(tO, {
              entry: DO
            }),
            name: FO(DO),
            children: (0, sO.jsx)(mO, {
              entry: DO
            })
          }), SO && (0, sO.jsxs)(sO.Fragment, {
            children: [(0, sO.jsx)("p", {
              className: "BoardDescription",
              children: DO.codexEntryLore
            }), (0, sO.jsxs)("p", {
              className: "CodexTally",
              children: [TO(`${AO}:codexContainments`, {
                count: String(DO.codexEntryContainedCount)
              }), (0, sO.jsx)(vO, {
                count: DO.codexEntryContainedCount
              })]
            }), (0, sO.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: TO(`${AO}:codexContainedBadge`)
            })]
          }), !SO && (0, sO.jsxs)(sO.Fragment, {
            children: [(0, sO.jsxs)("div", {
              className: "CodexRedaction",
              children: [BO.map((OO => (0, sO.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: OO
                }
              }, OO))), (0, sO.jsx)("p", {
                className: "CodexRedacted",
                children: TO(`${AO}:codexRedacted`)
              })]
            }), "" !== DO.codexEntryHint && (0, sO.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, sO.jsx)("h4", {
                children: TO(`${AO}:codexHintLabel`)
              }), (0, sO.jsx)("p", {
                children: DO.codexEntryHint
              })]
            }), (0, sO.jsx)("p", {
              className: "CodexClearance",
              children: TO(rO[DO.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function GO(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, QO.g)(qO, DO.getSnapshot()),
        {
          t: TO
        } = (0, LO.E)();
      if (0 === MO.entries.length) return null;
      const SO = MO.entries.find((OO => OO.codexEntryId === MO.selectedId)),
        HO = MO.entries.filter((OO => "codexContained" === OO.codexEntryState)).length,
        IO = MO.entries.map((OO => OO.codexEntryId)).sort().indexOf(SO.codexEntryId) + 1;
      return (0, sO.jsxs)(jO, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO(`${AO}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, sO.jsx)(VO, {
          contained: HO,
          total: MO.entries.length
        }),
        children: [(0, sO.jsx)("div", {
          className: "BoardTiles",
          children: MO.entries.map((OO => (0, sO.jsx)(oO, {
            entry: OO,
            selected: OO === SO,
            onSelect: DO.select
          }, OO.codexEntryId)))
        }), (0, sO.jsx)(bO, {
          entry: SO,
          fileNumber: IO
        })]
      })
    }
    var nO = MO(390),
      OD = MO(39003);
    class DD extends dO.e {
      constructor(OO, DO, MO, TO, SO, HO) {
        super(OO, DO, MO), this.requests = TO, this.toRequest = SO, this.predict = HO, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = OO => {
          this.selectedId = OO, this.emit()
        }, this.act = (OO, DO) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(OO, DO), this.rollBack)) return;
          const MO = this.predict(this.board, OO, DO);
          null !== MO && (this.board = MO.board, this.notice = MO.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = TO.subscribe((() => {
          this.emit()
        }))
      }
      iL(OO) {
        const DO = this.messageOpens(OO);
        if (DO && this.open) return this.board === this.confirmed && (this.board = OO), this.confirmed = OO, void this.emit();
        this.board = OO, this.confirmed = OO;
        const MO = this.requests.settle();
        if (DO) return this.notice = null, this.selectedId = this.openingSelection(OO), void this.show();
        const TO = this.messageNotice(OO);
        (null !== TO || MO) && (this.notice = TO), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function MD(OO, DO) {
      return OO.loadoutCoins >= DO.loadoutCostCoins && DO.loadoutCostParts.every((DO => function(OO, DO) {
        return TD(OO, DO).loadoutHeldPartAmount
      }(OO, DO.loadoutPartCurrency) >= DO.loadoutPartAmount))
    }

    function TD(OO, DO) {
      return OO.loadoutHeldParts.find((OO => OO.loadoutHeldPartCurrency === DO))
    }

    function SD(OO, DO) {
      return OO.loadoutSlots.find((OO => OO.loadoutSlotKind === DO))
    }

    function HD(OO) {
      return OO.loadoutPerks.filter((OO => OO.loadoutPerkEquipped)).length >= OO.loadoutMaxPerks
    }

    function ID(OO, DO, MO) {
      for (const SO of OO.loadoutSlots) {
        const TO = SO.loadoutSlotOptions.find((OO => OO.loadoutOptionId === MO));
        if (TO) return "loadoutArmour" === SO.loadoutSlotKind ? kD(OO, SO, TO, DO) : uD(OO, SO, TO, DO)
      }
      const TO = OO.loadoutPerks.find((OO => OO.loadoutPerkId === MO));
      return TO ? function(OO, DO, MO) {
        const TO = DO.loadoutPerkOwned,
          SO = DO.loadoutPerkEquipped,
          HO = DO.loadoutPerkName,
          IO = HD(OO);
        if ("loadoutUnlock" === MO) {
          if (TO || !MD(OO, DO.loadoutPerkCost)) return null;
          const MO = {
            ...DO,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !IO
          };
          return {
            board: QD(LD(OO, DO.loadoutPerkCost), MO),
            notice: gD(IO ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", HO)
          }
        }
        if ("loadoutUpgrade" === MO || !TO || "loadoutEquip" === MO === SO || !SO && IO) return null;
        return {
          board: QD(OO, {
            ...DO,
            loadoutPerkEquipped: !SO
          }),
          notice: gD(SO ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", HO)
        }
      }(OO, TO, DO) : null
    }

    function uD(OO, DO, MO, TO) {
      const SO = MO.loadoutOptionOwnedTier,
        HO = MO.loadoutOptionName;
      if ("loadoutEquip" === TO) return 0 === SO ? null : {
        board: aD(OO, DO, MO.loadoutOptionId, null),
        notice: gD("loadoutNoticeEquipped", HO)
      };
      const IO = "loadoutUnlock" === TO;
      if (IO && 0 !== SO || "loadoutUpgrade" === TO && (0 === SO || SO >= MO.loadoutOptionTiers.length) || "loadoutUnequip" === TO) return null;
      const uO = MO.loadoutOptionTiers[SO].loadoutTierCost;
      if (!MD(OO, uO)) return null;
      const kO = {
          ...MO,
          loadoutOptionOwnedTier: SO + 1
        },
        aO = IO ? MO.loadoutOptionId : DO.loadoutSlotEquippedId;
      return {
        board: aD(LD(OO, uO), DO, aO, kO),
        notice: IO ? gD("loadoutNoticeUnlocked", HO) : gD("loadoutNoticeUpgraded", HO, SO + 1)
      }
    }

    function kD(OO, DO, MO, TO) {
      const SO = MO.loadoutOptionOwnedTier > 0,
        HO = MO.loadoutOptionName;
      if ("loadoutEquip" === TO && SO) return {
        board: aD(OO, DO, MO.loadoutOptionId, null),
        notice: gD("loadoutNoticeEquipped", HO)
      };
      const IO = MO.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== TO || SO || !MD(OO, IO) ? null : {
        board: aD(LD(OO, IO), DO, MO.loadoutOptionId, {
          ...MO,
          loadoutOptionOwnedTier: 1
        }),
        notice: gD("loadoutNoticeUnlocked", HO)
      }
    }

    function aD(OO, DO, MO, TO) {
      const SO = {
        ...DO,
        loadoutSlotEquippedId: MO,
        loadoutSlotOptions: DO.loadoutSlotOptions.map((OO => null !== TO && OO.loadoutOptionId === TO.loadoutOptionId ? TO : OO))
      };
      return {
        ...OO,
        loadoutSlots: OO.loadoutSlots.map((OO => OO === DO ? SO : OO))
      }
    }

    function QD(OO, DO) {
      return {
        ...OO,
        loadoutPerks: OO.loadoutPerks.map((OO => OO.loadoutPerkId === DO.loadoutPerkId ? DO : OO))
      }
    }

    function LD(OO, DO) {
      return {
        ...OO,
        loadoutCoins: OO.loadoutCoins - DO.loadoutCostCoins,
        loadoutHeldParts: OO.loadoutHeldParts.map((OO => {
          const MO = DO.loadoutCostParts.find((DO => DO.loadoutPartCurrency === OO.loadoutHeldPartCurrency));
          return MO ? {
            ...OO,
            loadoutHeldPartAmount: OO.loadoutHeldPartAmount - MO.loadoutPartAmount
          } : OO
        }))
      }
    }

    function gD(OO, DO) {
      return {
        loadoutNoticeKey: OO,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: DO,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const zD = "containmentLoadoutView";
    class ED extends DD {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, MO, TO, ((OO, DO) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: OO,
            loadoutOptionId: DO
          }
        })), ID), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = OO => {
          this.slot = OO, this.selectedId = PD(this.board, OO), this.emit()
        }
      }
      messageOpens(OO) {
        return OO.loadoutMessageOpens
      }
      messageNotice(OO) {
        return OO.loadoutNotice
      }
      openingSelection(OO) {
        return PD(OO, this.slot)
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

    function PD(OO, DO) {
      if ("loadoutPerks" === DO) {
        var MO;
        const DO = OO.loadoutPerks;
        return (null !== (MO = DO.find((OO => OO.loadoutPerkEquipped))) && void 0 !== MO ? MO : DO[0]).loadoutPerkId
      }
      return SD(OO, DO).loadoutSlotEquippedId
    }
    const xD = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var XD = MO(38687),
      pD = MO(1579);
    const wD = {
        loadoutPrimary: `${AO}:loadoutSlotPrimary`,
        loadoutSecondary: `${AO}:loadoutSlotSecondary`,
        loadoutOffensive: `${AO}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${AO}:loadoutSlotSelfHelp`,
        loadoutArmour: `${AO}:loadoutSlotArmour`,
        loadoutPerks: `${AO}:loadoutSlotPerks`
      },
      CD = {
        section: "right",
        bg: "bottom",
        act: "top"
      },
      ZD = (0, TO.createContext)({
        step: null,
        targetRef: () => {}
      });

    function KD() {
      const {
        step: OO,
        targetRef: DO
      } = (0, TO.useContext)(ZD);
      return (MO, TO) => (null === OO || void 0 === OO ? void 0 : OO.kind) === MO && OO.id === TO ? DO : void 0
    }

    function UD(OO, DO) {
      const MO = DO.loadoutTargetId;
      if ("loadoutPerks" === DO.loadoutTargetSection) {
        const DO = OO.loadoutPerks.find((OO => OO.loadoutPerkId === MO));
        return {
          name: DO.loadoutPerkName,
          owned: DO.loadoutPerkOwned,
          equipped: DO.loadoutPerkEquipped
        }
      }
      const TO = SD(OO, DO.loadoutTargetSection),
        SO = TO.loadoutSlotOptions.find((OO => OO.loadoutOptionId === MO));
      return {
        name: SO.loadoutOptionName,
        owned: SO.loadoutOptionOwnedTier > 0,
        equipped: TO.loadoutSlotEquippedId === MO
      }
    }

    function sD(OO, DO, MO, TO) {
      const [SO, HO] = OO(`${AO}:${DO}`, {
        [MO]: "\x01"
      }).split("\x01");
      return (0, sO.jsxs)(sO.Fragment, {
        children: [SO, (0, sO.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: TO
        }), HO]
      })
    }

    function AD(OO) {
      let {
        view: DO,
        onDismiss: MO,
        children: SO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), IO = DO.loadout, uO = DO.open ? IO.loadoutWalkthrough.map((OO => ({
        target: OO,
        info: UD(IO, OO)
      }))).find((OO => {
        let {
          info: DO
        } = OO;
        return !DO.equipped
      })) : void 0;
      let kO = null,
        aO = null;
      if (void 0 !== uO) {
        const {
          target: OO,
          info: MO
        } = uO;
        DO.slot !== OO.loadoutTargetSection ? (kO = {
          kind: "section",
          id: OO.loadoutTargetSection
        }, aO = sD(HO, "loadoutWalkthroughSection", "section", HO(wD[OO.loadoutTargetSection]))) : DO.selectedId !== OO.loadoutTargetId ? (kO = {
          kind: "bg",
          id: OO.loadoutTargetId
        }, aO = sD(HO, "loadoutWalkthroughPick", "name", MO.name)) : (kO = {
          kind: "act",
          id: OO.loadoutTargetId
        }, aO = sD(HO, MO.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", MO.name))
      }
      const QO = null === kO ? null : function(OO) {
          return `${OO.kind}:${OO.id}`
        }(kO),
        [gO, zO] = (0, TO.useState)(null),
        EO = (0, TO.useCallback)((OO => {
          zO((DO => null !== OO ? {
            key: QO,
            node: OO
          } : (null === DO || void 0 === DO ? void 0 : DO.key) === QO ? null : DO))
        }), [QO]),
        PO = null !== QO && (null === gO || void 0 === gO ? void 0 : gO.key) === QO ? gO.node : null;
      return (0, sO.jsxs)(ZD.Provider, {
        value: {
          step: kO,
          targetRef: EO
        },
        children: [SO, null !== kO && null !== PO && (0, sO.jsx)(RD, {
          target: PO,
          placement: CD[kO.kind],
          onDismiss: MO,
          children: aO
        }, QO)]
      })
    }

    function RD(OO) {
      let {
        target: DO,
        placement: MO,
        onDismiss: SO,
        children: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)(), uO = (0, TO.useRef)(DO);
      return uO.current = DO, (0, pD.r)("popup", uO, SO), (0, sO.jsxs)(XD.f, {
        target: DO,
        placement: MO,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, sO.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, sO.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: xD,
            alt: "",
            draggable: !1
          }), (0, sO.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: IO(`${AO}:operatorName`)
          }), (0, sO.jsx)(EO.k, {
            onClick: SO,
            ariaLabel: IO(`${AO}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, sO.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: HO
        })]
      })
    }
    const jD = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function eD(OO) {
      let {
        cost: DO,
        loadout: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)();
      return DO.loadoutCostCoins <= 0 && 0 === DO.loadoutCostParts.length ? (0, sO.jsx)("span", {
        className: "LoadoutCost",
        children: TO(`${AO}:loadoutFree`)
      }) : (0, sO.jsxs)("span", {
        className: "LoadoutCost",
        children: [DO.loadoutCostCoins > 0 && (0, sO.jsx)(iO, {
          itemName: RO,
          amount: DO.loadoutCostCoins,
          held: MO.loadoutCoins
        }), DO.loadoutCostParts.map((OO => {
          const DO = TD(MO, OO.loadoutPartCurrency);
          return (0, sO.jsx)(iO, {
            itemName: DO.loadoutHeldPartItem,
            amount: OO.loadoutPartAmount,
            held: DO.loadoutHeldPartAmount
          }, OO.loadoutPartCurrency)
        }))]
      })
    }
    const yD = {
      loadoutStatFireRate: `${AO}:loadoutUnitPerMinute`,
      loadoutStatReload: `${AO}:loadoutUnitSeconds`,
      loadoutStatResupply: `${AO}:loadoutUnitSeconds`
    };

    function iD(OO) {
      return "loadoutStatPotency" === OO.loadoutStatKind ? (0, nO.R)(OO.loadoutStatValue) : String(OO.loadoutStatValue)
    }

    function YD(OO) {
      var DO;
      let {
        option: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)(), SO = MO.loadoutOptionTiers, HO = null === (DO = SO[0]) || void 0 === DO ? void 0 : DO.loadoutTierStats.map((OO => OO.loadoutStatKind));
      if (!HO || 0 === HO.length) return null;
      const IO = MO.loadoutOptionOwnedTier,
        uO = (OO, DO) => {
          var MO;
          return null === (MO = SO[OO]) || void 0 === MO ? void 0 : MO.loadoutTierStats.find((OO => OO.loadoutStatKind === DO))
        };
      return (0, sO.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, sO.jsx)("thead", {
          children: (0, sO.jsxs)("tr", {
            children: [(0, sO.jsx)("th", {}), SO.map(((OO, DO) => (0, sO.jsx)("th", {
              className: aO()({
                Current: DO + 1 === IO,
                Next: DO === IO
              }),
              children: TO(`${AO}:loadoutTier`, {
                tier: (0, nO.R)(DO + 1)
              })
            }, DO)))]
          })
        }), (0, sO.jsx)("tbody", {
          children: HO.map((OO => {
            const DO = yD[OO];
            return (0, sO.jsxs)("tr", {
              children: [(0, sO.jsxs)("th", {
                scope: "row",
                children: [TO(`${AO}:${OO}`), DO && (0, sO.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: TO(DO)
                })]
              }), SO.map(((DO, MO) => {
                const TO = uO(MO, OO),
                  SO = MO > 0 ? uO(MO - 1, OO) : void 0,
                  HO = TO && SO ? TO.loadoutStatValue - SO.loadoutStatValue : 0,
                  kO = jD.has(OO) ? HO < 0 : HO > 0,
                  QO = MO === IO;
                return (0, sO.jsxs)("td", {
                  className: aO()({
                    Current: MO + 1 === IO,
                    Next: QO,
                    Gain: kO,
                    Owned: MO < IO
                  }),
                  children: [QO && kO && (0, sO.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: HO < 0 ? "\u25bc" : "\u25b2"
                  }), TO ? iD(TO) : "-"]
                }, MO)
              }))]
            }, OO)
          }))
        })]
      })
    }

    function WD(OO) {
      let {
        view: DO,
        controller: MO,
        slot: TO,
        option: SO
      } = OO;
      const {
        t: HO
      } = (0, LO.E)(), IO = DO.loadout, uO = SO.loadoutOptionOwnedTier, kO = SO.loadoutOptionTiers.length, aO = TO.loadoutSlotEquippedId === SO.loadoutOptionId, QO = uO < kO ? SO.loadoutOptionTiers[uO].loadoutTierCost : null, gO = null !== QO && MD(IO, QO), zO = SO.loadoutOptionId, PO = KD();
      return (0, sO.jsxs)(sO.Fragment, {
        children: [(0, sO.jsx)(ND, {
          icon: SO.loadoutOptionIcon,
          name: SO.loadoutOptionName,
          status: 0 === uO ? HO(`${AO}:loadoutLocked`) : kO > 1 ? HO(`${AO}:loadoutTier`, {
            tier: (0, nO.R)(uO)
          }) : null,
          locked: 0 === uO,
          equipped: aO
        }), (0, sO.jsx)("p", {
          className: "BoardDescription",
          children: SO.loadoutOptionDescription
        }), (0, sO.jsx)(YD, {
          option: SO
        }), (0, sO.jsxs)("div", {
          ref: PO("act", zO),
          className: "BoardActions",
          children: [null !== QO && (0, sO.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, sO.jsx)(eD, {
              cost: QO,
              loadout: IO
            }), (0, sO.jsx)(EO.m, {
              disabled: !gO || DO.pending,
              onClick: () => {
                MO.act(0 === uO ? "loadoutUnlock" : "loadoutUpgrade", zO)
              },
              children: 0 === uO ? HO(`${AO}:loadoutUnlock`) : HO(`${AO}:loadoutUpgrade`, {
                tier: (0, nO.R)(uO + 1)
              })
            })]
          }), null === QO && kO > 1 && (0, sO.jsx)("span", {
            className: "BoardHint",
            children: HO(`${AO}:loadoutMaxed`)
          }), uO > 0 && !aO && (0, sO.jsx)(EO.f, {
            disabled: DO.pending,
            onClick: () => {
              MO.act("loadoutEquip", zO)
            },
            children: HO(`${AO}:loadoutEquip`)
          })]
        })]
      })
    }

    function fD(OO) {
      let {
        view: DO,
        controller: MO,
        perk: TO
      } = OO;
      const {
        t: SO
      } = (0, LO.E)(), HO = DO.loadout, IO = HD(HO), uO = TO.loadoutPerkId, kO = KD();
      return (0, sO.jsxs)(sO.Fragment, {
        children: [(0, sO.jsx)(ND, {
          icon: TO.loadoutPerkIcon,
          name: TO.loadoutPerkName,
          status: TO.loadoutPerkOwned ? null : SO(`${AO}:loadoutLocked`),
          locked: !TO.loadoutPerkOwned,
          equipped: TO.loadoutPerkEquipped
        }), (0, sO.jsx)("p", {
          className: "BoardDescription",
          children: TO.loadoutPerkDescription
        }), (0, sO.jsxs)("div", {
          ref: kO("act", uO),
          className: "BoardActions",
          children: [!TO.loadoutPerkOwned && (0, sO.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, sO.jsx)(eD, {
              cost: TO.loadoutPerkCost,
              loadout: HO
            }), (0, sO.jsx)(EO.m, {
              disabled: !MD(HO, TO.loadoutPerkCost) || DO.pending,
              onClick: () => {
                MO.act("loadoutUnlock", uO)
              },
              children: SO(`${AO}:loadoutUnlock`)
            })]
          }), TO.loadoutPerkOwned && !TO.loadoutPerkEquipped && (0, sO.jsx)(EO.f, {
            disabled: IO || DO.pending,
            onClick: () => {
              MO.act("loadoutEquip", uO)
            },
            children: SO(`${AO}:loadoutEquip`)
          }), TO.loadoutPerkOwned && !TO.loadoutPerkEquipped && IO && (0, sO.jsx)("span", {
            className: "BoardHint",
            children: SO(`${AO}:loadoutSocketsFullHint`)
          }), TO.loadoutPerkEquipped && (0, sO.jsx)(EO.X, {
            disabled: DO.pending,
            onClick: () => {
              MO.act("loadoutUnequip", uO)
            },
            children: SO(`${AO}:loadoutUnequip`)
          })]
        })]
      })
    }

    function ND(OO) {
      let {
        icon: DO,
        name: MO,
        status: TO,
        locked: SO,
        equipped: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)();
      return (0, sO.jsxs)(NO, {
        icon: (0, sO.jsx)(eO, {
          itemName: DO
        }),
        name: MO,
        children: [null !== TO && (0, sO.jsx)("span", {
          className: aO()("LoadoutStatusText", {
            Locked: SO
          }),
          children: TO
        }), HO && (0, sO.jsx)("span", {
          className: "BoardBadge",
          children: IO(`${AO}:loadoutEquippedBadge`)
        })]
      })
    }

    function lD(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const TO = DO.loadout;
      if ("loadoutPerks" === DO.slot) {
        const OO = TO.loadoutPerks.find((OO => OO.loadoutPerkId === DO.selectedId));
        return (0, sO.jsx)("section", {
          className: "BoardDetail",
          children: OO && (0, sO.jsx)(fD, {
            view: DO,
            controller: MO,
            perk: OO
          })
        })
      }
      const SO = SD(TO, DO.slot),
        HO = SO.loadoutSlotOptions.find((OO => OO.loadoutOptionId === DO.selectedId));
      return (0, sO.jsx)("section", {
        className: "BoardDetail",
        children: HO && (0, sO.jsx)(WD, {
          view: DO,
          controller: MO,
          slot: SO,
          option: HO
        })
      })
    }

    function dD(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)(), SO = DO.loadout, HO = KD();
      return (0, sO.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": TO(`${AO}:loadoutKit`),
        children: [SO.loadoutSlots.map((OO => {
          const SO = OO.loadoutSlotOptions.find((DO => DO.loadoutOptionId === OO.loadoutSlotEquippedId));
          return (0, sO.jsxs)("button", {
            ref: HO("section", OO.loadoutSlotKind),
            type: "button",
            className: aO()("LoadoutKitSlot", {
              Selected: DO.slot === OO.loadoutSlotKind
            }),
            onClick: () => {
              MO.selectSlot(OO.loadoutSlotKind)
            },
            children: [(0, sO.jsx)("span", {
              className: "LoadoutKitIcon",
              children: SO && (0, sO.jsx)(eO, {
                itemName: SO.loadoutOptionIcon
              })
            }), (0, sO.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, sO.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, sO.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: TO(wD[OO.loadoutSlotKind])
                }), SO && (0, sO.jsx)(OD.e, {
                  owned: SO.loadoutOptionOwnedTier,
                  total: SO.loadoutOptionTiers.length
                })]
              }), (0, sO.jsx)("span", {
                className: "LoadoutKitName",
                children: null === SO || void 0 === SO ? void 0 : SO.loadoutOptionName
              })]
            })]
          }, OO.loadoutSlotKind)
        })), (0, sO.jsx)(qD, {
          view: DO,
          controller: MO
        })]
      })
    }

    function qD(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const {
        t: TO
      } = (0, LO.E)(), SO = DO.loadout, HO = SO.loadoutPerks.filter((OO => OO.loadoutPerkEquipped)), IO = KD();
      return (0, sO.jsxs)("button", {
        ref: IO("section", "loadoutPerks"),
        type: "button",
        className: aO()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === DO.slot
        }),
        onClick: () => {
          MO.selectSlot("loadoutPerks")
        },
        children: [(0, sO.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, sO.jsx)("span", {
            className: "LoadoutKitLabel",
            children: TO(wD.loadoutPerks)
          }), (0, sO.jsx)("span", {
            className: "LoadoutPerkCount",
            children: TO(`${AO}:loadoutPerkCount`, {
              equipped: String(HO.length),
              max: String(SO.loadoutMaxPerks)
            })
          })]
        }), (0, sO.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: SO.loadoutMaxPerks
          }, ((OO, DO) => {
            const MO = HO[DO];
            return (0, sO.jsxs)("span", {
              className: aO()("LoadoutSocket", {
                Filled: MO,
                Empty: !MO
              }),
              children: [(0, sO.jsx)("span", {
                className: "LoadoutSocketWell",
                children: MO && (0, sO.jsx)(eO, {
                  itemName: MO.loadoutPerkIcon
                })
              }), (0, sO.jsx)("span", {
                className: "LoadoutSocketName",
                children: MO ? MO.loadoutPerkName : TO(`${AO}:loadoutPerkSocketEmpty`)
              })]
            }, DO)
          }))
        })]
      })
    }

    function hD(OO) {
      let {
        icon: DO,
        name: MO,
        selected: TO,
        equipped: SO,
        locked: HO,
        ownedTier: IO,
        tiers: uO,
        buttonRef: kO,
        onSelect: aO
      } = OO;
      const {
        t: QO
      } = (0, LO.E)();
      return (0, sO.jsxs)(fO, {
        icon: (0, sO.jsx)(eO, {
          itemName: DO
        }),
        name: MO,
        selected: TO,
        locked: HO,
        buttonRef: kO,
        onSelect: aO,
        children: [SO && (0, sO.jsx)("span", {
          className: "BoardBadge",
          children: QO(`${AO}:loadoutEquippedBadge`)
        }), HO && (0, sO.jsx)("span", {
          className: "BoardBadge Muted",
          children: QO(`${AO}:loadoutLocked`)
        }), !HO && (0, sO.jsx)(OD.e, {
          owned: IO,
          total: uO
        })]
      })
    }

    function rD(OO) {
      let {
        view: DO,
        controller: MO
      } = OO;
      const TO = DO.loadout,
        SO = KD();
      if ("loadoutPerks" === DO.slot) return (0, sO.jsx)("div", {
        className: "BoardTiles",
        children: TO.loadoutPerks.map((OO => (0, sO.jsx)(hD, {
          icon: OO.loadoutPerkIcon,
          name: OO.loadoutPerkName,
          selected: DO.selectedId === OO.loadoutPerkId,
          equipped: OO.loadoutPerkEquipped,
          locked: !OO.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: SO("bg", OO.loadoutPerkId),
          onSelect: () => {
            MO.select(OO.loadoutPerkId)
          }
        }, OO.loadoutPerkId)))
      });
      const HO = SD(TO, DO.slot);
      return (0, sO.jsx)("div", {
        className: "BoardTiles",
        children: HO.loadoutSlotOptions.map((OO => (0, sO.jsx)(hD, {
          icon: OO.loadoutOptionIcon,
          name: OO.loadoutOptionName,
          selected: DO.selectedId === OO.loadoutOptionId,
          equipped: HO.loadoutSlotEquippedId === OO.loadoutOptionId,
          locked: 0 === OO.loadoutOptionOwnedTier,
          ownedTier: OO.loadoutOptionOwnedTier,
          tiers: OO.loadoutOptionTiers.length,
          buttonRef: SO("bg", OO.loadoutOptionId),
          onSelect: () => {
            MO.select(OO.loadoutOptionId)
          }
        }, OO.loadoutOptionId)))
      })
    }

    function cD(OO) {
      let {
        loadout: DO
      } = OO;
      return (0, sO.jsx)(lO, {
        coins: DO.loadoutCoins,
        children: DO.loadoutHeldParts.filter((OO => OO.loadoutHeldPartAmount > 0)).map((OO => (0, sO.jsx)(iO, {
          itemName: OO.loadoutHeldPartItem,
          amount: OO.loadoutHeldPartAmount
        }, OO.loadoutHeldPartCurrency)))
      })
    }

    function JD(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, QO.g)(zD, DO.getSnapshot()),
        {
          t: TO
        } = (0, LO.E)();
      if (null === MO.loadout) return null;
      const SO = MO.notice;
      return (0, sO.jsx)(AD, {
        view: MO,
        onDismiss: DO.dismiss,
        children: (0, sO.jsxs)(jO, {
          open: MO.open,
          onDismiss: DO.dismiss,
          title: TO(`${AO}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, sO.jsx)(cD, {
            loadout: MO.loadout
          }),
          statusRefused: null === SO || void 0 === SO ? void 0 : SO.loadoutNoticeRefused,
          status: (0, sO.jsxs)(sO.Fragment, {
            children: [(0, sO.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: TO(`${AO}:loadoutRadioBadge`)
            }), null !== SO && TO(`${AO}:${SO.loadoutNoticeKey}`, {
              name: SO.loadoutNoticeName,
              tier: (0, nO.R)(SO.loadoutNoticeTier),
              max: String(MO.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, sO.jsx)(dD, {
            view: MO,
            controller: DO
          }), (0, sO.jsx)(rD, {
            view: MO,
            controller: DO
          }), (0, sO.jsx)(lD, {
            view: MO,
            controller: DO
          })]
        })
      })
    }

    function BD(OO, DO, MO) {
      const TO = OO.locatorEntries.find((OO => OO.locatorEntryId === MO));
      if (!TO) return null;
      const SO = TO.locatorEntryName;
      if ("locatorDisarm" === DO) return TO.locatorEntryArmed ? {
        board: mD(OO, null),
        notice: FD("locatorNoticeDisarmed", SO)
      } : null;
      if ("locatorArm" === DO) return TO.locatorEntryOwned && !TO.locatorEntryArmed ? {
        board: mD(OO, MO),
        notice: FD("locatorNoticeArmed", SO)
      } : null;
      if (TO.locatorEntryOwned || OO.locatorCoins < TO.locatorEntryPrice) return null;
      const HO = mD({
        ...OO,
        locatorCoins: OO.locatorCoins - TO.locatorEntryPrice
      }, MO);
      return {
        board: {
          ...HO,
          locatorEntries: HO.locatorEntries.map((OO => OO.locatorEntryId === MO ? {
            ...OO,
            locatorEntryOwned: !0
          } : OO))
        },
        notice: FD("locatorNoticeBought", SO)
      }
    }

    function mD(OO, DO) {
      return {
        ...OO,
        locatorEntries: OO.locatorEntries.map((OO => {
          const MO = OO.locatorEntryId === DO;
          return OO.locatorEntryArmed === MO ? OO : {
            ...OO,
            locatorEntryArmed: MO
          }
        }))
      }
    }

    function FD(OO, DO) {
      return {
        locatorNoticeKey: OO,
        locatorNoticeRefused: !1,
        locatorNoticeName: DO
      }
    }
    const tD = "containmentLocatorView";
    class oD extends DD {
      constructor(OO, DO, MO, TO) {
        super(OO, DO, MO, TO, ((OO, DO) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: OO,
            locatorAnomalyId: DO
          }
        })), BD), this.snapshot = this.buildSnapshot()
      }
      messageOpens(OO) {
        return OO.locatorMessageOpens
      }
      messageNotice(OO) {
        return OO.locatorNotice
      }
      openingSelection(OO) {
        var DO;
        const MO = OO.locatorEntries;
        return (null !== (DO = MO.find((OO => OO.locatorEntryArmed))) && void 0 !== DO ? DO : MO[0]).locatorEntryId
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
    const vD = {
        locatorContained: `${AO}:locatorFlavourContained`,
        locatorEncountered: `${AO}:locatorFlavourEncountered`,
        locatorUnseen: `${AO}:locatorFlavourUnseen`
      },
      VD = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${AO}:locatorAttunedNormal`,
        codexHardOnly: `${AO}:locatorAttunedHard`
      };

    function bD() {
      return (0, sO.jsx)(sO.Fragment, {
        children: Array.from({
          length: 5
        }, ((OO, DO) => (0, sO.jsx)("span", {
          className: "LocatorFly",
          children: (0, sO.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, DO)))
      })
    }

    function GD(OO) {
      let {
        entry: DO
      } = OO;
      const {
        t: MO
      } = (0, LO.E)();
      return DO.locatorEntryArmed ? (0, sO.jsx)("span", {
        className: "BoardBadge Armed",
        children: MO(`${AO}:locatorArmedBadge`)
      }) : DO.locatorEntryOwned ? (0, sO.jsx)("span", {
        className: "BoardBadge",
        children: MO(`${AO}:locatorOwnedBadge`)
      }) : null
    }

    function nD(OO) {
      let {
        entry: DO,
        coins: MO,
        inTile: TO = !1
      } = OO;
      return (0, sO.jsx)(iO, {
        itemName: RO,
        amount: DO.locatorEntryPrice,
        held: MO,
        inTile: TO
      })
    }

    function OM(OO) {
      let {
        view: DO,
        controller: MO,
        entry: TO
      } = OO;
      const {
        t: SO
      } = (0, LO.E)(), HO = TO.locatorEntryId, IO = DO.locators.locatorEntries.find((OO => OO.locatorEntryArmed && OO !== TO));
      return (0, sO.jsxs)("div", {
        className: "BoardActions",
        children: [TO.locatorEntryArmed && (0, sO.jsx)(EO.X, {
          disabled: DO.pending,
          onClick: () => {
            MO.act("locatorDisarm", HO)
          },
          children: SO(`${AO}:locatorDisarm`)
        }), TO.locatorEntryOwned && !TO.locatorEntryArmed && (0, sO.jsx)(EO.f, {
          disabled: DO.pending,
          onClick: () => {
            MO.act("locatorArm", HO)
          },
          children: SO(`${AO}:locatorArm`)
        }), !TO.locatorEntryOwned && (0, sO.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, sO.jsx)(nD, {
            entry: TO,
            coins: DO.locators.locatorCoins
          }), (0, sO.jsx)(EO.m, {
            disabled: DO.locators.locatorCoins < TO.locatorEntryPrice || DO.pending,
            onClick: () => {
              MO.act("locatorBuy", HO)
            },
            children: SO(`${AO}:locatorBuy`)
          })]
        }), IO && !TO.locatorEntryArmed && (0, sO.jsx)("span", {
          className: "BoardHint",
          children: SO(`${AO}:locatorReplacesHint`, {
            name: IO.locatorEntryName
          })
        })]
      })
    }

    function DM(OO) {
      let {
        entry: DO
      } = OO;
      return "locatorUnseen" === DO.locatorEntryStanding ? (0, sO.jsx)(eO, {
        itemName: "Compass"
      }) : (0, sO.jsx)(yO, {
        anomalyId: DO.locatorEntryId,
        caught: "locatorContained" === DO.locatorEntryStanding
      })
    }

    function MM(OO) {
      let {
        view: DO,
        controller: MO,
        entry: TO
      } = OO;
      const {
        t: SO
      } = (0, LO.E)(), HO = VD[TO.locatorEntryDifficulty];
      return (0, sO.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, sO.jsxs)("div", {
          className: aO()("LocatorLabel", {
            Armed: TO.locatorEntryArmed
          }),
          children: [(0, sO.jsx)(NO, {
            icon: (0, sO.jsx)(DM, {
              entry: TO
            }),
            name: SO(`${AO}:locatorName`, {
              name: TO.locatorEntryName
            }),
            children: (0, sO.jsx)(GD, {
              entry: TO
            })
          }), (0, sO.jsx)("p", {
            className: "BoardDescription",
            children: SO(TO.locatorEntryArmed ? `${AO}:locatorFlavourArmed` : vD[TO.locatorEntryStanding])
          }), null !== HO && (0, sO.jsx)("p", {
            className: "LocatorAttuned",
            children: SO(HO)
          }), (0, sO.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: SO(`${AO}:locatorUsage`)
          })]
        }), (0, sO.jsx)(OM, {
          view: DO,
          controller: MO,
          entry: TO
        })]
      })
    }

    function TM(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, QO.g)(tD, DO.getSnapshot()),
        {
          t: TO
        } = (0, LO.E)(),
        SO = MO.locators;
      if (null === SO) return null;
      const HO = SO.locatorEntries.find((OO => OO.locatorEntryId === MO.selectedId)),
        IO = MO.notice;
      return (0, sO.jsxs)(jO, {
        open: MO.open,
        onDismiss: DO.dismiss,
        title: TO(`${AO}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, sO.jsx)(bD, {}),
        headerExtra: (0, sO.jsx)(lO, {
          coins: SO.locatorCoins
        }),
        statusRefused: null === IO || void 0 === IO ? void 0 : IO.locatorNoticeRefused,
        status: (0, sO.jsxs)(sO.Fragment, {
          children: [(0, sO.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: TO(`${AO}:locatorKeeperName`)
          }), null !== IO && TO(`${AO}:${IO.locatorNoticeKey}`, {
            name: IO.locatorNoticeName
          })]
        }),
        children: [(0, sO.jsx)("div", {
          className: "BoardTiles",
          children: SO.locatorEntries.map((OO => (0, sO.jsxs)(fO, {
            icon: (0, sO.jsx)(DM, {
              entry: OO
            }),
            name: OO.locatorEntryName,
            selected: OO === HO,
            locked: !1,
            className: aO()("LocatorTag", {
              Armed: OO.locatorEntryArmed
            }),
            onSelect: () => {
              DO.select(OO.locatorEntryId)
            },
            children: [(0, sO.jsx)(GD, {
              entry: OO
            }), !OO.locatorEntryOwned && (0, sO.jsx)(nD, {
              entry: OO,
              coins: SO.locatorCoins,
              inTile: !0
            })]
          }, OO.locatorEntryId)))
        }), (0, sO.jsx)(MM, {
          view: MO,
          controller: DO,
          entry: HO
        })]
      })
    }

    function SM(OO) {
      let {
        loadout: DO,
        codex: MO,
        locator: TO
      } = OO;
      return (0, sO.jsxs)(sO.Fragment, {
        children: [(0, sO.jsx)(JD, {
          controller: DO
        }), (0, sO.jsx)(GO, {
          controller: MO
        }), (0, sO.jsx)(TM, {
          controller: TO
        })]
      })
    }
    var HM = MO(46444);
    class IM {
      constructor(OO) {
        this.sendMessageToServer = OO, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(OO, DO) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, DO(), this.notify()
        }), HM.d), this.sendMessageToServer(OO), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(OO) {
        return this.listeners.add(OO), () => {
          this.listeners.delete(OO)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const OO of this.listeners) OO()
      }
    }
    var uM = MO(66798);
    const kM = new Map([
      ["npc_general", xD],
      ["npc_tentacle_guy", uM]
    ]);

    function aM(OO) {
      const DO = kM.get(OO);
      if (void 0 === DO) return null;
      const MO = document.createElement("img");
      return MO.src = DO, MO.alt = "", MO.draggable = !1, MO.style.imageRendering = "pixelated", MO
    }
    const QM = function() {
      let OO, DO = !1,
        MO = null,
        kO = null;
      const aO = [],
        QO = OO => {
          for (const DO of aO) DO !== OO && DO.close();
          (0, uO.D)()
        },
        LO = OO => {
          OO && (0, uO.o)()
        },
        gO = new IM((DO => {
          OO.sendMessageToServer(DO.messageType, DO.data)
        })),
        zO = new ED((OO => {
          IO.k.kL(zD, OO, !0)
        }), QO, LO, gO),
        EO = new hO((OO => {
          IO.k.kL(qO, OO, !0)
        }), QO, LO),
        PO = new oD((OO => {
          IO.k.kL(tD, OO, !0)
        }), QO, LO, gO);
      aO.push(zO, EO, PO);
      return {
        onCreate: DO => {
          OO = DO, MO = (0, uO.P)(null, {
            content: (0, TO.createElement)(SM, {
              loadout: zO,
              codex: EO,
              locator: PO
            }),
            onClose: () => {
              for (const OO of aO) OO.close()
            }
          }), kO = (0, HO.e)(aM)
        },
        onReceivedMessageFromServer: (OO, DO) => {
          "containmentLoadout" === OO ? zO.iL(DO) : "containmentLoadoutClose" === OO ? zO.isOpen() && (zO.close(), (0, uO.l)()) : "containmentCodex" === OO ? EO.iL(DO) : "containmentLocator" === OO && PO.iL(DO)
        },
        fL: () => {
          DO || SO.e.get("loadingOverlayVisible") || (DO = !0, OO.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var OO, DO;
          null === (OO = MO) || void 0 === OO || OO(), MO = null, null === (DO = kO) || void 0 === DO || DO(), kO = null;
          for (const MO of aO) MO.dispose();
          gO.dispose()
        }
      }
    }
  },
  38696: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => lO,
      H: () => dO,
      L: () => fO,
      P: () => qO,
      c: () => kO,
      e: () => eO,
      g: () => uO,
      h: () => WO,
      l: () => RO,
      p: () => KO,
      t: () => YO,
      u: () => iO,
      w: () => AO,
      z: () => NO
    });
    var TO = MO(27);
    const SO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      HO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      IO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      uO = HO.filter((OO => "docsButton" !== OO)),
      kO = IO.filter((OO => "aiHelperButton" !== OO)),
      aO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      LO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let gO = null,
      zO = null;
    const EO = new Set,
      PO = new Set;
    let xO = null;
    const XO = new Set,
      pO = new Set;

    function wO() {
      pO.forEach((OO => {
        OO()
      }))
    }

    function CO() {
      if (!gO) {
        const OO = TO.g.getItem(aO);
        gO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return gO
    }

    function ZO(OO) {
      const DO = CO();
      DO[OO] || (gO = {
        ...DO,
        [OO]: !0
      }, TO.g.setItem(aO, gO))
    }

    function KO(OO) {
      return "docsOverview" === OO ? HO : "aiHelperOverview" === OO ? IO : zO ? SO[zO] : []
    }

    function UO(OO) {
      return ("worldCodeButton" !== OO || !CO().worldCodeIntroShown) && !XO.has(OO)
    }

    function sO(OO) {
      var DO;
      return (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO ? xO.stepsDone : EO
    }

    function AO(OO, DO) {
      if (! function(OO) {
          return xO ? xO.name === OO : "welcome" === OO
        }(OO) || !UO(DO) || sO(OO).has(DO)) return !1;
      if (xO) return !0;
      const MO = QO[DO];
      return MO ? !CO()[MO] || PO.has(DO) : !CO()[LO[OO]]
    }

    function RO(OO) {
      var DO;
      return null !== (DO = KO(OO).find((DO => AO(OO, DO)))) && void 0 !== DO ? DO : null
    }

    function jO(OO) {
      var DO;
      ZO(LO[OO]), (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO && (xO = null)
    }

    function eO(OO) {
      const DO = (xO ? [xO.name] : ["welcome", "docsOverview"]).find((DO => RO(DO) === OO));
      if (!DO) return;
      sO(DO).add(OO);
      const MO = QO[OO];
      MO && (ZO(MO), xO || PO.add(OO)), null === RO(DO) && jO(DO), wO()
    }

    function yO(OO, DO) {
      const MO = KO(OO),
        TO = sO(OO);
      for (let SO = MO.indexOf(DO) - 1; SO >= 0; SO--)
        if (TO.has(MO[SO]) && UO(MO[SO])) return MO[SO];
      return null
    }

    function iO(OO, DO) {
      return null !== yO(OO, DO)
    }

    function YO(OO, DO) {
      const MO = yO(OO, DO);
      MO && (sO(OO).delete(MO), wO())
    }

    function WO(OO) {
      jO(OO), "welcome" === OO && KO("welcome").forEach((OO => {
        const DO = QO[OO];
        DO && ZO(DO)
      })), wO()
    }

    function fO(OO) {
      xO = {
        name: OO,
        stepsDone: new Set
      }, wO()
    }

    function NO() {
      (xO || 0 !== EO.size || 0 !== PO.size) && (xO = null, EO.clear(), PO.clear(), wO())
    }

    function lO(OO, DO) {
      const MO = DO ? OO : zO === OO ? null : zO;
      MO !== zO && (zO = MO, wO())
    }

    function dO(OO, DO) {
      XO.has(OO) === DO && (DO ? XO.delete(OO) : XO.add(OO), wO())
    }

    function qO(OO) {
      return pO.add(OO), () => {
        pO.delete(OO)
      }
    }
  },
  66677: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66683: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66691: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66693: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66701: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66706: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66714: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66716: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66719: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66727: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66734: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66742: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66749: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66757: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66760: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66769: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66772: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66780: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66782: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66784: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66788: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66792: (OO, DO, MO) => {
    OO.exports = MO.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66798: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);