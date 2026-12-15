export const id = 18;
export const ids = [18];
export const modules = {
  65378: (OO, yO, EO) => {
    var kO = {
      "./breach-zero-uncaught.webp": 65383,
      "./breach-zero.webp": 65392,
      "./brood-father-uncaught.webp": 65400,
      "./brood-father.webp": 65404,
      "./carousel-uncaught.webp": 65413,
      "./carousel.webp": 65422,
      "./deadlock-uncaught.webp": 65431,
      "./deadlock.webp": 65437,
      "./doom-warlord-uncaught.webp": 65443,
      "./doom-warlord.webp": 65445,
      "./frost-revenant-uncaught.webp": 65447,
      "./frost-revenant.webp": 65449,
      "./hollow-choir-uncaught.webp": 65456,
      "./hollow-choir.webp": 65463,
      "./magma-warden-uncaught.webp": 65466,
      "./magma-warden.webp": 65469,
      "./patient-zero-uncaught.webp": 65475,
      "./patient-zero.webp": 65479,
      "./siege-engine-uncaught.webp": 65486,
      "./siege-engine.webp": 65494,
      "./warp-stalker-uncaught.webp": 65501,
      "./warp-stalker.webp": 65504
    };

    function LO(OO) {
      var yO = zO(OO);
      return EO(yO)
    }

    function zO(OO) {
      if (!EO.o(kO, OO)) {
        var yO = new Error("Cannot find module '" + OO + "'");
        throw yO.code = "MODULE_NOT_FOUND", yO
      }
      return kO[OO]
    }
    LO.keys = function() {
      return Object.keys(kO)
    }, LO.resolve = zO, OO.exports = LO, LO.id = 65378
  },
  38130: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => nO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(1265);

    function nO(OO) {
      let {
        owned: yO,
        total: EO
      } = OO;
      return EO <= 1 ? null : (0, zO.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: EO
        }, ((OO, EO) => (0, zO.jsx)("span", {
          className: LO()("TierPip", {
            Filled: EO < yO
          })
        }, EO)))
      })
    }
  },
  37671: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => GO,
      e: () => FO,
      g: () => fO,
      j: () => gO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(74),
      dO = EO(1646),
      BO = EO(1768),
      HO = EO(1643),
      QO = EO(1443),
      hO = EO(1358),
      VO = EO(37674),
      tO = EO(1265);

    function gO(OO) {
      const [yO, EO] = (0, zO.useState)((() => (0, VO.t)(OO)));
      return (0, zO.useEffect)((() => (EO((0, VO.t)(OO)), (0, VO.S)((() => {
        EO((0, VO.t)(OO))
      })))), [OO]), yO
    }

    function wO(OO, yO) {
      "function" === typeof OO ? OO(yO) : OO && (OO.current = yO)
    }

    function bO(OO) {
      let {
        tutorial: yO,
        step: EO,
        enabled: kO = !0
      } = OO;
      const LO = gO(yO);
      return kO && LO === EO
    }

    function DO(OO, yO) {
      const EO = (0, VO.u)(OO),
        kO = EO.indexOf(yO);
      return !EO.slice(kO + 1).some((yO => (0, VO.D)(OO, yO)))
    }

    function UO(OO, yO, EO, kO) {
      let {
        tutorial: LO,
        step: zO,
        waitForClick: nO = !1,
        onPrevious: dO
      } = OO;
      const BO = yO && (0, VO.A)(LO, zO),
        HO = yO && !DO(LO, zO),
        hO = nO ? kO : EO;
      let tO = null;
      BO ? tO = () => {
        null === dO || void 0 === dO || dO(), (0, VO.x)(LO, zO)
      } : HO && (tO = () => {
        (0, VO.p)(LO)
      }), (0, QO.s)("popup", null !== hO && void 0 !== hO ? hO : EO, tO, yO && null !== hO, null, BO ? void 0 : "controller:menusSkipTutorial")
    }

    function RO(OO) {
      let {
        tutorial: yO,
        step: EO,
        text: kO,
        waitForClick: LO = !1,
        onPrevious: zO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), dO = DO(yO, EO);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialStepText",
          children: kO
        }), (0, tO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, VO.A)(yO, EO) && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zO || void 0 === zO || zO(), (0, VO.x)(yO, EO)
            },
            children: nO("tutorial:back")
          }), !LO && (0, tO.jsx)(BO.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.i)(EO)
            },
            padDefaultFocus: !0,
            children: nO(dO ? "tutorial:done" : "tutorial:next")
          }), !dO && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.p)(yO)
            },
            children: nO("tutorial:skip")
          })]
        })]
      })
    }
    const KO = 6;

    function cO(OO) {
      let {
        rect: yO,
        margin: EO
      } = OO;
      const kO = Math.max(0, yO.top - EO),
        LO = yO.bottom + EO,
        zO = Math.max(0, yO.left - EO),
        nO = yO.right + EO;
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: LO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: 0,
            width: zO,
            height: LO - kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: nO,
            right: 0,
            height: LO - kO
          }
        })]
      })
    }

    function FO(OO) {
      let {
        target: yO,
        placement: EO,
        boxRef: kO,
        className: BO,
        spotlight: QO = !0,
        spotlightMargin: hO = KO,
        children: VO
      } = OO;
      const {
        getArrowProps: gO,
        getTooltipProps: wO,
        setTooltipRef: bO,
        setTriggerRef: DO,
        update: UO
      } = (0, dO.e)({
        placement: EO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hO]
      });
      (0, zO.useLayoutEffect)((() => {
        DO(yO)
      }), [yO, DO]);
      const RO = function(OO, yO) {
        const [EO, kO] = (0, zO.useState)(null);
        return (0, zO.useEffect)((() => {
          if (!yO || !OO) return void kO(null);
          let EO = 0,
            LO = null;
          const zO = () => {
            const yO = OO.getBoundingClientRect();
            LO && yO.left === LO.left && yO.top === LO.top && yO.width === LO.width && yO.height === LO.height || (LO = yO, kO(yO)), EO = requestAnimationFrame(zO)
          };
          return zO(), () => {
            cancelAnimationFrame(EO)
          }
        }), [OO, yO]), EO
      }(yO, QO);
      (0, zO.useEffect)((() => {
        null === UO || void 0 === UO || UO()
      }), [RO, UO]), (0, zO.useEffect)((() => {
        if (QO || !yO || !UO) return;
        const OO = new ResizeObserver((() => {
          UO()
        }));
        return OO.observe(yO), yO.parentElement && OO.observe(yO.parentElement), () => {
          OO.disconnect()
        }
      }), [yO, QO, UO]), (0, zO.useEffect)((() => {
        QO && (null === yO || void 0 === yO || yO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [yO, QO]);
      const FO = (0, zO.useCallback)((OO => {
        bO(OO), kO && (kO.current = OO)
      }), [bO, kO]);
      return (0, nO.createPortal)((0, tO.jsxs)(tO.Fragment, {
        children: [RO && (0, tO.jsx)(cO, {
          rect: RO,
          margin: hO
        }), (0, tO.jsxs)("div", {
          ref: FO,
          ...wO({
            className: LO()("tooltip-container SmallTextLight TutorialStep", BO)
          }),
          children: [VO, (0, tO.jsx)("div", {
            ...gO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HO.o)())
    }
    const fO = (0, zO.forwardRef)((function(OO, yO) {
      let {
        placement: EO = "right",
        children: kO,
        ...LO
      } = OO;
      const nO = bO(LO),
        dO = (0, zO.useRef)(null),
        BO = (0, zO.useRef)(null);
      UO(LO, nO, dO, BO);
      const [HO, QO] = (0, zO.useState)(null), hO = kO.ref, VO = (0, zO.useCallback)((OO => {
        BO.current = OO, QO(OO), wO(yO, OO), wO(hO, OO)
      }), [yO, hO]);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, zO.cloneElement)(kO, {
          ref: VO
        }), nO && (0, tO.jsx)(FO, {
          target: HO,
          placement: EO,
          boxRef: dO,
          children: (0, tO.jsx)(RO, {
            ...LO
          })
        })]
      })
    }));

    function GO(OO) {
      const yO = bO(OO),
        EO = (0, zO.useRef)(null);
      return UO(OO, yO, EO, null), yO ? (0, nO.createPortal)((0, tO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, tO.jsx)("div", {
          ref: EO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, tO.jsx)(RO, {
            ...OO
          })
        })
      }), (0, HO.o)()) : null
    }
  },
  65506: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => kO
    });
    class kO {
      constructor(OO, yO, EO) {
        this.Bh = OO, this.beforeOpen = yO, this.afterClose = EO, this.open = !1, this.zt = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.zt && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.zt = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.zt || (this.snapshot = this.buildSnapshot(), this.Bh(this.snapshot))
      }
    }
  },
  65373: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => QE
    });
    var kO = EO(58);
    var LO = EO(21),
      zO = EO(2568),
      nO = EO(24),
      dO = EO(4114),
      BO = EO(1230),
      HO = EO.n(BO),
      QO = EO(1759),
      hO = EO(1358),
      VO = EO(6501),
      tO = EO(1777),
      gO = EO(1768),
      wO = EO(2574),
      bO = EO(1643),
      DO = EO(2391),
      UO = EO(2498),
      RO = EO(118);
    const KO = EO(65378),
      cO = Object.fromEntries(KO.keys().map((OO => [OO.replace(/^\.\/(.*)\.webp$/, "$1"), KO(OO)]))),
      FO = new Set;

    function fO(OO, yO) {
      const EO = yO ? OO : `${OO}-uncaught`,
        kO = (0, RO.e)(cO, EO);
      return void 0 !== kO || FO.has(EO) || (FO.add(EO), console.warn(`Containment Breach has no mugshot ${EO}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), kO
    }
    var GO = EO(1265);
    const ZO = "containmentBreach",
      vO = "Gold Coin";

    function JO(OO) {
      let {
        open: yO,
        onDismiss: EO,
        title: kO,
        className: LO,
        decor: zO,
        headerExtra: nO,
        status: dO,
        statusRefused: BO = !1,
        children: QO
      } = OO;
      const hO = `${LO}Title`;
      return (0, GO.jsx)(VO.e, {
        show: yO,
        close: EO,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, GO.jsxs)("section", {
          className: HO()("ContainmentBoardPanel", LO),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": hO,
          children: [zO && (0, GO.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: zO
          }), (0, GO.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, GO.jsx)("h2", {
              id: hO,
              className: "VisuallyHidden",
              children: kO
            }), nO, (0, GO.jsx)(gO.h, {
              onClick: EO
            })]
          }), (0, GO.jsx)("div", {
            className: "BoardBody",
            children: QO
          }), void 0 !== dO && (0, GO.jsx)("footer", {
            className: HO()("BoardStatus", {
              Refused: BO
            }),
            children: dO
          })]
        })
      })
    }

    function pO(OO) {
      let {
        itemName: yO
      } = OO;
      return (0, GO.jsx)(wO.c, {
        itemName: yO,
        amount: 0
      })
    }

    function mO(OO) {
      let {
        anomalyId: yO,
        caught: EO
      } = OO;
      const LO = (0, kO.useRef)(null);
      return (0, tO.b)(LO, !EO), (0, GO.jsx)("span", {
        ref: LO,
        className: HO()("BoardMugshot", {
          Uncaught: !EO
        }),
        children: (0, GO.jsx)("img", {
          src: fO(yO, EO),
          alt: "",
          draggable: !1
        })
      })
    }

    function jO(OO) {
      let {
        itemName: yO,
        amount: EO,
        held: kO,
        inTile: LO = !1
      } = OO;
      return (0, GO.jsx)(bO.g, {
        delayShow: 200,
        hoverOnly: LO,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, GO.jsx)(oO, {
          itemName: yO,
          amount: EO,
          held: kO
        }),
        children: (0, GO.jsxs)("span", {
          className: HO()("BoardChip", {
            Short: void 0 !== kO && kO < EO
          }),
          children: [(0, GO.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, GO.jsx)(pO, {
              itemName: yO
            })
          }), EO.toLocaleString()]
        })
      })
    }
    const sO = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function oO(OO) {
      var yO;
      let {
        itemName: EO,
        amount: kO,
        held: LO
      } = OO;
      const {
        t: zO
      } = (0, hO.B)(), nO = (0, UO.h)("itemInfo", (OO => OO[EO])), {
        lore: dO,
        droppedBy: BO
      } = function(OO) {
        if ("string" !== typeof OO) return {
          lore: OO,
          droppedBy: null
        };
        const yO = sO.exec(OO);
        return null === yO ? {
          lore: OO,
          droppedBy: null
        } : {
          lore: "" === yO[1] ? void 0 : yO[1],
          droppedBy: yO[2]
        }
      }(null === nO || void 0 === nO ? void 0 : nO.description);
      return (0, GO.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, GO.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, GO.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, GO.jsx)(pO, {
              itemName: EO
            })
          }), (0, GO.jsx)(DO.b, {
            text: null !== (yO = null === nO || void 0 === nO ? void 0 : nO.displayName) && void 0 !== yO ? yO : EO,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== dO || null !== BO) && (0, GO.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== dO && (0, GO.jsx)(DO.b, {
            text: dO,
            className: "BoardChipTooltipDescription"
          }), null !== BO && (0, GO.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, GO.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: zO(`${ZO}:chipDroppedBy`)
            }), BO]
          })]
        }), void 0 !== LO && (0, GO.jsxs)("div", {
          className: HO()("BoardChipTooltipHeld", {
            Short: LO < kO
          }),
          children: [(0, GO.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: zO(`${ZO}:chipYouHave`)
          }), (0, GO.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, GO.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: LO.toLocaleString()
            }), ` / ${kO.toLocaleString()}`]
          }), (0, GO.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, GO.jsx)("span", {
              style: {
                width: (kO > 0 ? 100 * Math.min(1, LO / kO) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function iO(OO) {
      let {
        icon: yO,
        name: EO,
        selected: kO,
        locked: LO,
        className: zO,
        buttonRef: nO,
        onSelect: dO,
        children: BO
      } = OO;
      return (0, GO.jsxs)("button", {
        ref: nO,
        type: "button",
        className: HO()("BoardTile", zO, {
          Selected: kO,
          Locked: LO
        }),
        onClick: dO,
        children: [(0, GO.jsx)("span", {
          className: "BoardTileIcon",
          children: yO
        }), (0, GO.jsx)("span", {
          className: "BoardTileName",
          children: EO
        }), BO]
      })
    }

    function lO(OO) {
      let {
        icon: yO,
        name: EO,
        children: kO
      } = OO;
      return (0, GO.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, GO.jsx)("span", {
          className: "BoardDetailIcon",
          children: yO
        }), (0, GO.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, GO.jsx)("h3", {
            children: EO
          }), (0, GO.jsx)("span", {
            className: "BoardDetailStatus",
            children: kO
          })]
        })]
      })
    }

    function TO(OO) {
      let {
        coins: yO,
        children: EO
      } = OO;
      return (0, GO.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, GO.jsx)(jO, {
          itemName: vO,
          amount: yO
        }), EO]
      })
    }
    var uO = EO(65506);
    const qO = "containmentCodexView";
    class xO extends uO.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = OO => {
          this.selectedId = OO, this.emit()
        }
      }
      Th(OO) {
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
    const NO = {
        codexAnyDifficulty: `${ZO}:codexNeedsAny`,
        codexNormalOnly: `${ZO}:codexNeedsNormal`,
        codexHardOnly: `${ZO}:codexNeedsHard`
      },
      IO = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      YO = {
        codexContained: `${ZO}:codexContainedBadge`,
        codexEncountered: `${ZO}:codexEncounteredBadge`,
        codexUnidentified: `${ZO}:codexUnidentifiedBadge`
      },
      XO = ["94%", "81%", "88%", "46%", "72%"];

    function aO(OO) {
      let {
        entry: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)();
      return (0, GO.jsx)("span", {
        className: HO()("BoardBadge", IO[yO.codexEntryState]),
        children: EO(YO[yO.codexEntryState])
      })
    }

    function CO(OO) {
      const {
        t: yO
      } = (0, hO.B)();
      return "codexUnidentified" === OO.codexEntryState ? yO(`${ZO}:codexUnidentifiedName`) : OO.codexEntryName
    }

    function PO(OO) {
      let {
        entry: yO
      } = OO;
      return "codexUnidentified" === yO.codexEntryState ? (0, GO.jsx)(pO, {
        itemName: "Book"
      }) : (0, GO.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, GO.jsx)(mO, {
          anomalyId: yO.codexEntryId,
          caught: "codexContained" === yO.codexEntryState
        }), (0, GO.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function rO(OO) {
      let {
        entry: yO,
        selected: EO,
        onSelect: kO
      } = OO;
      const LO = "codexUnidentified" === yO.codexEntryState;
      return (0, GO.jsxs)(iO, {
        icon: (0, GO.jsx)(PO, {
          entry: yO
        }),
        name: CO(yO),
        selected: EO,
        locked: LO,
        className: HO()("CodexFolder", IO[yO.codexEntryState]),
        onSelect: () => {
          kO(yO.codexEntryId)
        },
        children: [!LO && (0, GO.jsx)(aO, {
          entry: yO
        }), LO && (0, GO.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function WO(OO) {
      let {
        count: yO
      } = OO;
      const EO = [];
      for (let kO = Math.min(yO, 25); kO > 0; kO -= 5) EO.push(Math.min(kO, 5));
      return (0, GO.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: EO.map(((OO, yO) => (0, GO.jsx)("span", {
          className: HO()("CodexTallyGroup", {
            Gate: 5 === OO
          }),
          children: Array.from({
            length: Math.min(OO, 4)
          }, ((OO, yO) => (0, GO.jsx)("span", {
            className: "CodexTallyMark"
          }, yO)))
        }, yO)))
      })
    }

    function AO(OO) {
      let {
        contained: yO,
        total: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return (0, GO.jsxs)("div", {
        className: "CodexProgress",
        children: [kO(`${ZO}:codexProgress`, {
          contained: String(yO),
          total: String(EO)
        }), (0, GO.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, GO.jsx)("span", {
            style: {
              width: yO / EO * 100 + "%"
            }
          })
        })]
      })
    }

    function eO(OO) {
      let {
        entry: yO,
        fileNumber: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)(), LO = "codexContained" === yO.codexEntryState;
      return (0, GO.jsx)("section", {
        className: "BoardDetail",
        children: (0, GO.jsxs)("article", {
          className: HO()("CodexDossier", IO[yO.codexEntryState]),
          children: [(0, GO.jsx)("span", {
            className: "CodexFileNumber",
            children: kO(`${ZO}:codexFileNumber`, {
              number: String(EO).padStart(3, "0")
            })
          }), (0, GO.jsx)(lO, {
            icon: (0, GO.jsx)(PO, {
              entry: yO
            }),
            name: CO(yO),
            children: (0, GO.jsx)(aO, {
              entry: yO
            })
          }), LO && (0, GO.jsxs)(GO.Fragment, {
            children: [(0, GO.jsx)("p", {
              className: "BoardDescription",
              children: yO.codexEntryLore
            }), (0, GO.jsxs)("p", {
              className: "CodexTally",
              children: [kO(`${ZO}:codexContainments`, {
                count: String(yO.codexEntryContainedCount)
              }), (0, GO.jsx)(WO, {
                count: yO.codexEntryContainedCount
              })]
            }), (0, GO.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: kO(`${ZO}:codexContainedBadge`)
            })]
          }), !LO && (0, GO.jsxs)(GO.Fragment, {
            children: [(0, GO.jsxs)("div", {
              className: "CodexRedaction",
              children: [XO.map((OO => (0, GO.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: OO
                }
              }, OO))), (0, GO.jsx)("p", {
                className: "CodexRedacted",
                children: kO(`${ZO}:codexRedacted`)
              })]
            }), "" !== yO.codexEntryHint && (0, GO.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, GO.jsx)("h4", {
                children: kO(`${ZO}:codexHintLabel`)
              }), (0, GO.jsx)("p", {
                children: yO.codexEntryHint
              })]
            }), (0, GO.jsx)("p", {
              className: "CodexClearance",
              children: kO(NO[yO.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function SO(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, QO.k)(qO, yO.getSnapshot()),
        {
          t: kO
        } = (0, hO.B)();
      if (0 === EO.entries.length) return null;
      const LO = EO.entries.find((OO => OO.codexEntryId === EO.selectedId)),
        zO = EO.entries.filter((OO => "codexContained" === OO.codexEntryState)).length,
        nO = EO.entries.map((OO => OO.codexEntryId)).sort().indexOf(LO.codexEntryId) + 1;
      return (0, GO.jsxs)(JO, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO(`${ZO}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, GO.jsx)(AO, {
          contained: zO,
          total: EO.entries.length
        }),
        children: [(0, GO.jsx)("div", {
          className: "BoardTiles",
          children: EO.entries.map((OO => (0, GO.jsx)(rO, {
            entry: OO,
            selected: OO === LO,
            onSelect: yO.select
          }, OO.codexEntryId)))
        }), (0, GO.jsx)(eO, {
          entry: LO,
          fileNumber: nO
        })]
      })
    }
    var MO = EO(404),
      Oy = EO(38130);
    class yy extends uO.e {
      constructor(OO, yO, EO, kO, LO, zO) {
        super(OO, yO, EO), this.requests = kO, this.toRequest = LO, this.predict = zO, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = OO => {
          this.selectedId = OO, this.emit()
        }, this.act = (OO, yO) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(OO, yO), this.rollBack)) return;
          const EO = this.predict(this.board, OO, yO);
          null !== EO && (this.board = EO.board, this.notice = EO.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = kO.subscribe((() => {
          this.emit()
        }))
      }
      Th(OO) {
        const yO = this.messageOpens(OO);
        if (yO && this.open) return this.board === this.confirmed && (this.board = OO), this.confirmed = OO, void this.emit();
        this.board = OO, this.confirmed = OO;
        const EO = this.requests.settle();
        if (yO) return this.notice = null, this.selectedId = this.openingSelection(OO), void this.show();
        const kO = this.messageNotice(OO);
        (null !== kO || EO) && (this.notice = kO), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Ey(OO, yO) {
      return OO.loadoutCoins >= yO.loadoutCostCoins && yO.loadoutCostParts.every((yO => function(OO, yO) {
        return ky(OO, yO).loadoutHeldPartAmount
      }(OO, yO.loadoutPartCurrency) >= yO.loadoutPartAmount))
    }

    function ky(OO, yO) {
      return OO.loadoutHeldParts.find((OO => OO.loadoutHeldPartCurrency === yO))
    }

    function Ly(OO, yO) {
      return OO.loadoutSlots.find((OO => OO.loadoutSlotKind === yO))
    }

    function zy(OO) {
      return OO.loadoutPerks.filter((OO => OO.loadoutPerkEquipped)).length >= OO.loadoutMaxPerks
    }

    function ny(OO, yO, EO) {
      for (const LO of OO.loadoutSlots) {
        const kO = LO.loadoutSlotOptions.find((OO => OO.loadoutOptionId === EO));
        if (kO) return "loadoutArmour" === LO.loadoutSlotKind ? By(OO, LO, kO, yO) : dy(OO, LO, kO, yO)
      }
      const kO = OO.loadoutPerks.find((OO => OO.loadoutPerkId === EO));
      return kO ? function(OO, yO, EO) {
        const kO = yO.loadoutPerkOwned,
          LO = yO.loadoutPerkEquipped,
          zO = yO.loadoutPerkName,
          nO = zy(OO);
        if ("loadoutUnlock" === EO) {
          if (kO || !Ey(OO, yO.loadoutPerkCost)) return null;
          const EO = {
            ...yO,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !nO
          };
          return {
            board: Qy(hy(OO, yO.loadoutPerkCost), EO),
            notice: Vy(nO ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", zO)
          }
        }
        if ("loadoutUpgrade" === EO || !kO || "loadoutEquip" === EO === LO || !LO && nO) return null;
        return {
          board: Qy(OO, {
            ...yO,
            loadoutPerkEquipped: !LO
          }),
          notice: Vy(LO ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", zO)
        }
      }(OO, kO, yO) : null
    }

    function dy(OO, yO, EO, kO) {
      const LO = EO.loadoutOptionOwnedTier,
        zO = EO.loadoutOptionName;
      if ("loadoutEquip" === kO) return 0 === LO ? null : {
        board: Hy(OO, yO, EO.loadoutOptionId, null),
        notice: Vy("loadoutNoticeEquipped", zO)
      };
      const nO = "loadoutUnlock" === kO;
      if (nO && 0 !== LO || "loadoutUpgrade" === kO && (0 === LO || LO >= EO.loadoutOptionTiers.length) || "loadoutUnequip" === kO) return null;
      const dO = EO.loadoutOptionTiers[LO].loadoutTierCost;
      if (!Ey(OO, dO)) return null;
      const BO = {
          ...EO,
          loadoutOptionOwnedTier: LO + 1
        },
        HO = nO ? EO.loadoutOptionId : yO.loadoutSlotEquippedId;
      return {
        board: Hy(hy(OO, dO), yO, HO, BO),
        notice: nO ? Vy("loadoutNoticeUnlocked", zO) : Vy("loadoutNoticeUpgraded", zO, LO + 1)
      }
    }

    function By(OO, yO, EO, kO) {
      const LO = EO.loadoutOptionOwnedTier > 0,
        zO = EO.loadoutOptionName;
      if ("loadoutEquip" === kO && LO) return {
        board: Hy(OO, yO, EO.loadoutOptionId, null),
        notice: Vy("loadoutNoticeEquipped", zO)
      };
      const nO = EO.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== kO || LO || !Ey(OO, nO) ? null : {
        board: Hy(hy(OO, nO), yO, EO.loadoutOptionId, {
          ...EO,
          loadoutOptionOwnedTier: 1
        }),
        notice: Vy("loadoutNoticeUnlocked", zO)
      }
    }

    function Hy(OO, yO, EO, kO) {
      const LO = {
        ...yO,
        loadoutSlotEquippedId: EO,
        loadoutSlotOptions: yO.loadoutSlotOptions.map((OO => null !== kO && OO.loadoutOptionId === kO.loadoutOptionId ? kO : OO))
      };
      return {
        ...OO,
        loadoutSlots: OO.loadoutSlots.map((OO => OO === yO ? LO : OO))
      }
    }

    function Qy(OO, yO) {
      return {
        ...OO,
        loadoutPerks: OO.loadoutPerks.map((OO => OO.loadoutPerkId === yO.loadoutPerkId ? yO : OO))
      }
    }

    function hy(OO, yO) {
      return {
        ...OO,
        loadoutCoins: OO.loadoutCoins - yO.loadoutCostCoins,
        loadoutHeldParts: OO.loadoutHeldParts.map((OO => {
          const EO = yO.loadoutCostParts.find((yO => yO.loadoutPartCurrency === OO.loadoutHeldPartCurrency));
          return EO ? {
            ...OO,
            loadoutHeldPartAmount: OO.loadoutHeldPartAmount - EO.loadoutPartAmount
          } : OO
        }))
      }
    }

    function Vy(OO, yO) {
      return {
        loadoutNoticeKey: OO,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: yO,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const ty = "containmentLoadoutView";
    class gy extends yy {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, EO, kO, ((OO, yO) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: OO,
            loadoutOptionId: yO
          }
        })), ny), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = OO => {
          this.slot = OO, this.selectedId = wy(this.board, OO), this.emit()
        }
      }
      messageOpens(OO) {
        return OO.loadoutMessageOpens
      }
      messageNotice(OO) {
        return OO.loadoutNotice
      }
      openingSelection(OO) {
        return wy(OO, this.slot)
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

    function wy(OO, yO) {
      if ("loadoutPerks" === yO) {
        var EO;
        const yO = OO.loadoutPerks;
        return (null !== (EO = yO.find((OO => OO.loadoutPerkEquipped))) && void 0 !== EO ? EO : yO[0]).loadoutPerkId
      }
      return Ly(OO, yO).loadoutSlotEquippedId
    }
    const by = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Dy = EO(37671),
      Uy = EO(1443);
    const Ry = {
        loadoutPrimary: `${ZO}:loadoutSlotPrimary`,
        loadoutSecondary: `${ZO}:loadoutSlotSecondary`,
        loadoutOffensive: `${ZO}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ZO}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ZO}:loadoutSlotArmour`,
        loadoutPerks: `${ZO}:loadoutSlotPerks`
      },
      Ky = {
        section: "right",
        nt: "bottom",
        act: "top"
      },
      cy = (0, kO.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Fy() {
      const {
        step: OO,
        targetRef: yO
      } = (0, kO.useContext)(cy);
      return (EO, kO) => (null === OO || void 0 === OO ? void 0 : OO.kind) === EO && OO.id === kO ? yO : void 0
    }

    function fy(OO, yO) {
      const EO = yO.loadoutTargetId;
      if ("loadoutPerks" === yO.loadoutTargetSection) {
        const yO = OO.loadoutPerks.find((OO => OO.loadoutPerkId === EO));
        return {
          name: yO.loadoutPerkName,
          owned: yO.loadoutPerkOwned,
          equipped: yO.loadoutPerkEquipped
        }
      }
      const kO = Ly(OO, yO.loadoutTargetSection),
        LO = kO.loadoutSlotOptions.find((OO => OO.loadoutOptionId === EO));
      return {
        name: LO.loadoutOptionName,
        owned: LO.loadoutOptionOwnedTier > 0,
        equipped: kO.loadoutSlotEquippedId === EO
      }
    }

    function Gy(OO, yO, EO, kO) {
      const [LO, zO] = OO(`${ZO}:${yO}`, {
        [EO]: "\x01"
      }).split("\x01");
      return (0, GO.jsxs)(GO.Fragment, {
        children: [LO, (0, GO.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: kO
        }), zO]
      })
    }

    function Zy(OO) {
      let {
        view: yO,
        onDismiss: EO,
        children: LO
      } = OO;
      const {
        t: zO
      } = (0, hO.B)(), nO = yO.loadout, dO = yO.open ? nO.loadoutWalkthrough.map((OO => ({
        target: OO,
        info: fy(nO, OO)
      }))).find((OO => {
        let {
          info: yO
        } = OO;
        return !yO.equipped
      })) : void 0;
      let BO = null,
        HO = null;
      if (void 0 !== dO) {
        const {
          target: OO,
          info: EO
        } = dO;
        yO.slot !== OO.loadoutTargetSection ? (BO = {
          kind: "section",
          id: OO.loadoutTargetSection
        }, HO = Gy(zO, "loadoutWalkthroughSection", "section", zO(Ry[OO.loadoutTargetSection]))) : yO.selectedId !== OO.loadoutTargetId ? (BO = {
          kind: "nt",
          id: OO.loadoutTargetId
        }, HO = Gy(zO, "loadoutWalkthroughPick", "name", EO.name)) : (BO = {
          kind: "act",
          id: OO.loadoutTargetId
        }, HO = Gy(zO, EO.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", EO.name))
      }
      const QO = null === BO ? null : function(OO) {
          return `${OO.kind}:${OO.id}`
        }(BO),
        [VO, tO] = (0, kO.useState)(null),
        gO = (0, kO.useCallback)((OO => {
          tO((yO => null !== OO ? {
            key: QO,
            node: OO
          } : (null === yO || void 0 === yO ? void 0 : yO.key) === QO ? null : yO))
        }), [QO]),
        wO = null !== QO && (null === VO || void 0 === VO ? void 0 : VO.key) === QO ? VO.node : null;
      return (0, GO.jsxs)(cy.Provider, {
        value: {
          step: BO,
          targetRef: gO
        },
        children: [LO, null !== BO && null !== wO && (0, GO.jsx)(vy, {
          target: wO,
          placement: Ky[BO.kind],
          onDismiss: EO,
          children: HO
        }, QO)]
      })
    }

    function vy(OO) {
      let {
        target: yO,
        placement: EO,
        onDismiss: LO,
        children: zO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), dO = (0, kO.useRef)(yO);
      return dO.current = yO, (0, Uy.s)("popup", dO, LO), (0, GO.jsxs)(Dy.e, {
        target: yO,
        placement: EO,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, GO.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, GO.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: by,
            alt: "",
            draggable: !1
          }), (0, GO.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: nO(`${ZO}:operatorName`)
          }), (0, GO.jsx)(gO.h, {
            onClick: LO,
            ariaLabel: nO(`${ZO}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, GO.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: zO
        })]
      })
    }
    const Jy = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function py(OO) {
      let {
        cost: yO,
        loadout: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)();
      return yO.loadoutCostCoins <= 0 && 0 === yO.loadoutCostParts.length ? (0, GO.jsx)("span", {
        className: "LoadoutCost",
        children: kO(`${ZO}:loadoutFree`)
      }) : (0, GO.jsxs)("span", {
        className: "LoadoutCost",
        children: [yO.loadoutCostCoins > 0 && (0, GO.jsx)(jO, {
          itemName: vO,
          amount: yO.loadoutCostCoins,
          held: EO.loadoutCoins
        }), yO.loadoutCostParts.map((OO => {
          const yO = ky(EO, OO.loadoutPartCurrency);
          return (0, GO.jsx)(jO, {
            itemName: yO.loadoutHeldPartItem,
            amount: OO.loadoutPartAmount,
            held: yO.loadoutHeldPartAmount
          }, OO.loadoutPartCurrency)
        }))]
      })
    }
    const my = {
      loadoutStatFireRate: `${ZO}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ZO}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ZO}:loadoutUnitSeconds`
    };

    function jy(OO) {
      return "loadoutStatPotency" === OO.loadoutStatKind ? (0, MO.F)(OO.loadoutStatValue) : String(OO.loadoutStatValue)
    }

    function sy(OO) {
      var yO;
      let {
        option: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)(), LO = EO.loadoutOptionTiers, zO = null === (yO = LO[0]) || void 0 === yO ? void 0 : yO.loadoutTierStats.map((OO => OO.loadoutStatKind));
      if (!zO || 0 === zO.length) return null;
      const nO = EO.loadoutOptionOwnedTier,
        dO = (OO, yO) => {
          var EO;
          return null === (EO = LO[OO]) || void 0 === EO ? void 0 : EO.loadoutTierStats.find((OO => OO.loadoutStatKind === yO))
        };
      return (0, GO.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, GO.jsx)("thead", {
          children: (0, GO.jsxs)("tr", {
            children: [(0, GO.jsx)("th", {}), LO.map(((OO, yO) => (0, GO.jsx)("th", {
              className: HO()({
                Current: yO + 1 === nO,
                Next: yO === nO
              }),
              children: kO(`${ZO}:loadoutTier`, {
                tier: (0, MO.F)(yO + 1)
              })
            }, yO)))]
          })
        }), (0, GO.jsx)("tbody", {
          children: zO.map((OO => {
            const yO = my[OO];
            return (0, GO.jsxs)("tr", {
              children: [(0, GO.jsxs)("th", {
                scope: "row",
                children: [kO(`${ZO}:${OO}`), yO && (0, GO.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: kO(yO)
                })]
              }), LO.map(((yO, EO) => {
                const kO = dO(EO, OO),
                  LO = EO > 0 ? dO(EO - 1, OO) : void 0,
                  zO = kO && LO ? kO.loadoutStatValue - LO.loadoutStatValue : 0,
                  BO = Jy.has(OO) ? zO < 0 : zO > 0,
                  QO = EO === nO;
                return (0, GO.jsxs)("td", {
                  className: HO()({
                    Current: EO + 1 === nO,
                    Next: QO,
                    Gain: BO,
                    Owned: EO < nO
                  }),
                  children: [QO && BO && (0, GO.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: zO < 0 ? "\u25bc" : "\u25b2"
                  }), kO ? jy(kO) : "-"]
                }, EO)
              }))]
            }, OO)
          }))
        })]
      })
    }

    function oy(OO) {
      let {
        view: yO,
        controller: EO,
        slot: kO,
        option: LO
      } = OO;
      const {
        t: zO
      } = (0, hO.B)(), nO = yO.loadout, dO = LO.loadoutOptionOwnedTier, BO = LO.loadoutOptionTiers.length, HO = kO.loadoutSlotEquippedId === LO.loadoutOptionId, QO = dO < BO ? LO.loadoutOptionTiers[dO].loadoutTierCost : null, VO = null !== QO && Ey(nO, QO), tO = LO.loadoutOptionId, wO = Fy();
      return (0, GO.jsxs)(GO.Fragment, {
        children: [(0, GO.jsx)(ly, {
          icon: LO.loadoutOptionIcon,
          name: LO.loadoutOptionName,
          status: 0 === dO ? zO(`${ZO}:loadoutLocked`) : BO > 1 ? zO(`${ZO}:loadoutTier`, {
            tier: (0, MO.F)(dO)
          }) : null,
          locked: 0 === dO,
          equipped: HO
        }), (0, GO.jsx)("p", {
          className: "BoardDescription",
          children: LO.loadoutOptionDescription
        }), (0, GO.jsx)(sy, {
          option: LO
        }), (0, GO.jsxs)("div", {
          ref: wO("act", tO),
          className: "BoardActions",
          children: [null !== QO && (0, GO.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, GO.jsx)(py, {
              cost: QO,
              loadout: nO
            }), (0, GO.jsx)(gO.j, {
              disabled: !VO || yO.pending,
              onClick: () => {
                EO.act(0 === dO ? "loadoutUnlock" : "loadoutUpgrade", tO)
              },
              children: 0 === dO ? zO(`${ZO}:loadoutUnlock`) : zO(`${ZO}:loadoutUpgrade`, {
                tier: (0, MO.F)(dO + 1)
              })
            })]
          }), null === QO && BO > 1 && (0, GO.jsx)("span", {
            className: "BoardHint",
            children: zO(`${ZO}:loadoutMaxed`)
          }), dO > 0 && !HO && (0, GO.jsx)(gO.d, {
            disabled: yO.pending,
            onClick: () => {
              EO.act("loadoutEquip", tO)
            },
            children: zO(`${ZO}:loadoutEquip`)
          })]
        })]
      })
    }

    function iy(OO) {
      let {
        view: yO,
        controller: EO,
        perk: kO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), zO = yO.loadout, nO = zy(zO), dO = kO.loadoutPerkId, BO = Fy();
      return (0, GO.jsxs)(GO.Fragment, {
        children: [(0, GO.jsx)(ly, {
          icon: kO.loadoutPerkIcon,
          name: kO.loadoutPerkName,
          status: kO.loadoutPerkOwned ? null : LO(`${ZO}:loadoutLocked`),
          locked: !kO.loadoutPerkOwned,
          equipped: kO.loadoutPerkEquipped
        }), (0, GO.jsx)("p", {
          className: "BoardDescription",
          children: kO.loadoutPerkDescription
        }), (0, GO.jsxs)("div", {
          ref: BO("act", dO),
          className: "BoardActions",
          children: [!kO.loadoutPerkOwned && (0, GO.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, GO.jsx)(py, {
              cost: kO.loadoutPerkCost,
              loadout: zO
            }), (0, GO.jsx)(gO.j, {
              disabled: !Ey(zO, kO.loadoutPerkCost) || yO.pending,
              onClick: () => {
                EO.act("loadoutUnlock", dO)
              },
              children: LO(`${ZO}:loadoutUnlock`)
            })]
          }), kO.loadoutPerkOwned && !kO.loadoutPerkEquipped && (0, GO.jsx)(gO.d, {
            disabled: nO || yO.pending,
            onClick: () => {
              EO.act("loadoutEquip", dO)
            },
            children: LO(`${ZO}:loadoutEquip`)
          }), kO.loadoutPerkOwned && !kO.loadoutPerkEquipped && nO && (0, GO.jsx)("span", {
            className: "BoardHint",
            children: LO(`${ZO}:loadoutSocketsFullHint`)
          }), kO.loadoutPerkEquipped && (0, GO.jsx)(gO.X, {
            disabled: yO.pending,
            onClick: () => {
              EO.act("loadoutUnequip", dO)
            },
            children: LO(`${ZO}:loadoutUnequip`)
          })]
        })]
      })
    }

    function ly(OO) {
      let {
        icon: yO,
        name: EO,
        status: kO,
        locked: LO,
        equipped: zO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)();
      return (0, GO.jsxs)(lO, {
        icon: (0, GO.jsx)(pO, {
          itemName: yO
        }),
        name: EO,
        children: [null !== kO && (0, GO.jsx)("span", {
          className: HO()("LoadoutStatusText", {
            Locked: LO
          }),
          children: kO
        }), zO && (0, GO.jsx)("span", {
          className: "BoardBadge",
          children: nO(`${ZO}:loadoutEquippedBadge`)
        })]
      })
    }

    function Ty(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const kO = yO.loadout;
      if ("loadoutPerks" === yO.slot) {
        const OO = kO.loadoutPerks.find((OO => OO.loadoutPerkId === yO.selectedId));
        return (0, GO.jsx)("section", {
          className: "BoardDetail",
          children: OO && (0, GO.jsx)(iy, {
            view: yO,
            controller: EO,
            perk: OO
          })
        })
      }
      const LO = Ly(kO, yO.slot),
        zO = LO.loadoutSlotOptions.find((OO => OO.loadoutOptionId === yO.selectedId));
      return (0, GO.jsx)("section", {
        className: "BoardDetail",
        children: zO && (0, GO.jsx)(oy, {
          view: yO,
          controller: EO,
          slot: LO,
          option: zO
        })
      })
    }

    function uy(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)(), LO = yO.loadout, zO = Fy();
      return (0, GO.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": kO(`${ZO}:loadoutKit`),
        children: [LO.loadoutSlots.map((OO => {
          const LO = OO.loadoutSlotOptions.find((yO => yO.loadoutOptionId === OO.loadoutSlotEquippedId));
          return (0, GO.jsxs)("button", {
            ref: zO("section", OO.loadoutSlotKind),
            type: "button",
            className: HO()("LoadoutKitSlot", {
              Selected: yO.slot === OO.loadoutSlotKind
            }),
            onClick: () => {
              EO.selectSlot(OO.loadoutSlotKind)
            },
            children: [(0, GO.jsx)("span", {
              className: "LoadoutKitIcon",
              children: LO && (0, GO.jsx)(pO, {
                itemName: LO.loadoutOptionIcon
              })
            }), (0, GO.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, GO.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, GO.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: kO(Ry[OO.loadoutSlotKind])
                }), LO && (0, GO.jsx)(Oy.d, {
                  owned: LO.loadoutOptionOwnedTier,
                  total: LO.loadoutOptionTiers.length
                })]
              }), (0, GO.jsx)("span", {
                className: "LoadoutKitName",
                children: null === LO || void 0 === LO ? void 0 : LO.loadoutOptionName
              })]
            })]
          }, OO.loadoutSlotKind)
        })), (0, GO.jsx)(qy, {
          view: yO,
          controller: EO
        })]
      })
    }

    function qy(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const {
        t: kO
      } = (0, hO.B)(), LO = yO.loadout, zO = LO.loadoutPerks.filter((OO => OO.loadoutPerkEquipped)), nO = Fy();
      return (0, GO.jsxs)("button", {
        ref: nO("section", "loadoutPerks"),
        type: "button",
        className: HO()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === yO.slot
        }),
        onClick: () => {
          EO.selectSlot("loadoutPerks")
        },
        children: [(0, GO.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, GO.jsx)("span", {
            className: "LoadoutKitLabel",
            children: kO(Ry.loadoutPerks)
          }), (0, GO.jsx)("span", {
            className: "LoadoutPerkCount",
            children: kO(`${ZO}:loadoutPerkCount`, {
              equipped: String(zO.length),
              max: String(LO.loadoutMaxPerks)
            })
          })]
        }), (0, GO.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: LO.loadoutMaxPerks
          }, ((OO, yO) => {
            const EO = zO[yO];
            return (0, GO.jsxs)("span", {
              className: HO()("LoadoutSocket", {
                Filled: EO,
                Empty: !EO
              }),
              children: [(0, GO.jsx)("span", {
                className: "LoadoutSocketWell",
                children: EO && (0, GO.jsx)(pO, {
                  itemName: EO.loadoutPerkIcon
                })
              }), (0, GO.jsx)("span", {
                className: "LoadoutSocketName",
                children: EO ? EO.loadoutPerkName : kO(`${ZO}:loadoutPerkSocketEmpty`)
              })]
            }, yO)
          }))
        })]
      })
    }

    function xy(OO) {
      let {
        icon: yO,
        name: EO,
        selected: kO,
        equipped: LO,
        locked: zO,
        ownedTier: nO,
        tiers: dO,
        buttonRef: BO,
        onSelect: HO
      } = OO;
      const {
        t: QO
      } = (0, hO.B)();
      return (0, GO.jsxs)(iO, {
        icon: (0, GO.jsx)(pO, {
          itemName: yO
        }),
        name: EO,
        selected: kO,
        locked: zO,
        buttonRef: BO,
        onSelect: HO,
        children: [LO && (0, GO.jsx)("span", {
          className: "BoardBadge",
          children: QO(`${ZO}:loadoutEquippedBadge`)
        }), zO && (0, GO.jsx)("span", {
          className: "BoardBadge Muted",
          children: QO(`${ZO}:loadoutLocked`)
        }), !zO && (0, GO.jsx)(Oy.d, {
          owned: nO,
          total: dO
        })]
      })
    }

    function Ny(OO) {
      let {
        view: yO,
        controller: EO
      } = OO;
      const kO = yO.loadout,
        LO = Fy();
      if ("loadoutPerks" === yO.slot) return (0, GO.jsx)("div", {
        className: "BoardTiles",
        children: kO.loadoutPerks.map((OO => (0, GO.jsx)(xy, {
          icon: OO.loadoutPerkIcon,
          name: OO.loadoutPerkName,
          selected: yO.selectedId === OO.loadoutPerkId,
          equipped: OO.loadoutPerkEquipped,
          locked: !OO.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: LO("nt", OO.loadoutPerkId),
          onSelect: () => {
            EO.select(OO.loadoutPerkId)
          }
        }, OO.loadoutPerkId)))
      });
      const zO = Ly(kO, yO.slot);
      return (0, GO.jsx)("div", {
        className: "BoardTiles",
        children: zO.loadoutSlotOptions.map((OO => (0, GO.jsx)(xy, {
          icon: OO.loadoutOptionIcon,
          name: OO.loadoutOptionName,
          selected: yO.selectedId === OO.loadoutOptionId,
          equipped: zO.loadoutSlotEquippedId === OO.loadoutOptionId,
          locked: 0 === OO.loadoutOptionOwnedTier,
          ownedTier: OO.loadoutOptionOwnedTier,
          tiers: OO.loadoutOptionTiers.length,
          buttonRef: LO("nt", OO.loadoutOptionId),
          onSelect: () => {
            EO.select(OO.loadoutOptionId)
          }
        }, OO.loadoutOptionId)))
      })
    }

    function Iy(OO) {
      let {
        loadout: yO
      } = OO;
      return (0, GO.jsx)(TO, {
        coins: yO.loadoutCoins,
        children: yO.loadoutHeldParts.filter((OO => OO.loadoutHeldPartAmount > 0)).map((OO => (0, GO.jsx)(jO, {
          itemName: OO.loadoutHeldPartItem,
          amount: OO.loadoutHeldPartAmount
        }, OO.loadoutHeldPartCurrency)))
      })
    }

    function Yy(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, QO.k)(ty, yO.getSnapshot()),
        {
          t: kO
        } = (0, hO.B)();
      if (null === EO.loadout) return null;
      const LO = EO.notice;
      return (0, GO.jsx)(Zy, {
        view: EO,
        onDismiss: yO.dismiss,
        children: (0, GO.jsxs)(JO, {
          open: EO.open,
          onDismiss: yO.dismiss,
          title: kO(`${ZO}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, GO.jsx)(Iy, {
            loadout: EO.loadout
          }),
          statusRefused: null === LO || void 0 === LO ? void 0 : LO.loadoutNoticeRefused,
          status: (0, GO.jsxs)(GO.Fragment, {
            children: [(0, GO.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: kO(`${ZO}:loadoutRadioBadge`)
            }), null !== LO && kO(`${ZO}:${LO.loadoutNoticeKey}`, {
              name: LO.loadoutNoticeName,
              tier: (0, MO.F)(LO.loadoutNoticeTier),
              max: String(EO.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, GO.jsx)(uy, {
            view: EO,
            controller: yO
          }), (0, GO.jsx)(Ny, {
            view: EO,
            controller: yO
          }), (0, GO.jsx)(Ty, {
            view: EO,
            controller: yO
          })]
        })
      })
    }

    function Xy(OO, yO, EO) {
      const kO = OO.locatorEntries.find((OO => OO.locatorEntryId === EO));
      if (!kO) return null;
      const LO = kO.locatorEntryName;
      if ("locatorDisarm" === yO) return kO.locatorEntryArmed ? {
        board: ay(OO, null),
        notice: Cy("locatorNoticeDisarmed", LO)
      } : null;
      if ("locatorArm" === yO) return kO.locatorEntryOwned && !kO.locatorEntryArmed ? {
        board: ay(OO, EO),
        notice: Cy("locatorNoticeArmed", LO)
      } : null;
      if (kO.locatorEntryOwned || OO.locatorCoins < kO.locatorEntryPrice) return null;
      const zO = ay({
        ...OO,
        locatorCoins: OO.locatorCoins - kO.locatorEntryPrice
      }, EO);
      return {
        board: {
          ...zO,
          locatorEntries: zO.locatorEntries.map((OO => OO.locatorEntryId === EO ? {
            ...OO,
            locatorEntryOwned: !0
          } : OO))
        },
        notice: Cy("locatorNoticeBought", LO)
      }
    }

    function ay(OO, yO) {
      return {
        ...OO,
        locatorEntries: OO.locatorEntries.map((OO => {
          const EO = OO.locatorEntryId === yO;
          return OO.locatorEntryArmed === EO ? OO : {
            ...OO,
            locatorEntryArmed: EO
          }
        }))
      }
    }

    function Cy(OO, yO) {
      return {
        locatorNoticeKey: OO,
        locatorNoticeRefused: !1,
        locatorNoticeName: yO
      }
    }
    const Py = "containmentLocatorView";
    class ry extends yy {
      constructor(OO, yO, EO, kO) {
        super(OO, yO, EO, kO, ((OO, yO) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: OO,
            locatorAnomalyId: yO
          }
        })), Xy), this.snapshot = this.buildSnapshot()
      }
      messageOpens(OO) {
        return OO.locatorMessageOpens
      }
      messageNotice(OO) {
        return OO.locatorNotice
      }
      openingSelection(OO) {
        var yO;
        const EO = OO.locatorEntries;
        return (null !== (yO = EO.find((OO => OO.locatorEntryArmed))) && void 0 !== yO ? yO : EO[0]).locatorEntryId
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
    const Wy = {
        locatorContained: `${ZO}:locatorFlavourContained`,
        locatorEncountered: `${ZO}:locatorFlavourEncountered`,
        locatorUnseen: `${ZO}:locatorFlavourUnseen`
      },
      Ay = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ZO}:locatorAttunedNormal`,
        codexHardOnly: `${ZO}:locatorAttunedHard`
      };

    function ey() {
      return (0, GO.jsx)(GO.Fragment, {
        children: Array.from({
          length: 5
        }, ((OO, yO) => (0, GO.jsx)("span", {
          className: "LocatorFly",
          children: (0, GO.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, yO)))
      })
    }

    function Sy(OO) {
      let {
        entry: yO
      } = OO;
      const {
        t: EO
      } = (0, hO.B)();
      return yO.locatorEntryArmed ? (0, GO.jsx)("span", {
        className: "BoardBadge Armed",
        children: EO(`${ZO}:locatorArmedBadge`)
      }) : yO.locatorEntryOwned ? (0, GO.jsx)("span", {
        className: "BoardBadge",
        children: EO(`${ZO}:locatorOwnedBadge`)
      }) : null
    }

    function My(OO) {
      let {
        entry: yO,
        coins: EO,
        inTile: kO = !1
      } = OO;
      return (0, GO.jsx)(jO, {
        itemName: vO,
        amount: yO.locatorEntryPrice,
        held: EO,
        inTile: kO
      })
    }

    function OE(OO) {
      let {
        view: yO,
        controller: EO,
        entry: kO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), zO = kO.locatorEntryId, nO = yO.locators.locatorEntries.find((OO => OO.locatorEntryArmed && OO !== kO));
      return (0, GO.jsxs)("div", {
        className: "BoardActions",
        children: [kO.locatorEntryArmed && (0, GO.jsx)(gO.X, {
          disabled: yO.pending,
          onClick: () => {
            EO.act("locatorDisarm", zO)
          },
          children: LO(`${ZO}:locatorDisarm`)
        }), kO.locatorEntryOwned && !kO.locatorEntryArmed && (0, GO.jsx)(gO.d, {
          disabled: yO.pending,
          onClick: () => {
            EO.act("locatorArm", zO)
          },
          children: LO(`${ZO}:locatorArm`)
        }), !kO.locatorEntryOwned && (0, GO.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, GO.jsx)(My, {
            entry: kO,
            coins: yO.locators.locatorCoins
          }), (0, GO.jsx)(gO.j, {
            disabled: yO.locators.locatorCoins < kO.locatorEntryPrice || yO.pending,
            onClick: () => {
              EO.act("locatorBuy", zO)
            },
            children: LO(`${ZO}:locatorBuy`)
          })]
        }), nO && !kO.locatorEntryArmed && (0, GO.jsx)("span", {
          className: "BoardHint",
          children: LO(`${ZO}:locatorReplacesHint`, {
            name: nO.locatorEntryName
          })
        })]
      })
    }

    function yE(OO) {
      let {
        entry: yO
      } = OO;
      return "locatorUnseen" === yO.locatorEntryStanding ? (0, GO.jsx)(pO, {
        itemName: "Compass"
      }) : (0, GO.jsx)(mO, {
        anomalyId: yO.locatorEntryId,
        caught: "locatorContained" === yO.locatorEntryStanding
      })
    }

    function EE(OO) {
      let {
        view: yO,
        controller: EO,
        entry: kO
      } = OO;
      const {
        t: LO
      } = (0, hO.B)(), zO = Ay[kO.locatorEntryDifficulty];
      return (0, GO.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, GO.jsxs)("div", {
          className: HO()("LocatorLabel", {
            Armed: kO.locatorEntryArmed
          }),
          children: [(0, GO.jsx)(lO, {
            icon: (0, GO.jsx)(yE, {
              entry: kO
            }),
            name: LO(`${ZO}:locatorName`, {
              name: kO.locatorEntryName
            }),
            children: (0, GO.jsx)(Sy, {
              entry: kO
            })
          }), (0, GO.jsx)("p", {
            className: "BoardDescription",
            children: LO(kO.locatorEntryArmed ? `${ZO}:locatorFlavourArmed` : Wy[kO.locatorEntryStanding])
          }), null !== zO && (0, GO.jsx)("p", {
            className: "LocatorAttuned",
            children: LO(zO)
          }), (0, GO.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: LO(`${ZO}:locatorUsage`)
          })]
        }), (0, GO.jsx)(OE, {
          view: yO,
          controller: EO,
          entry: kO
        })]
      })
    }

    function kE(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, QO.k)(Py, yO.getSnapshot()),
        {
          t: kO
        } = (0, hO.B)(),
        LO = EO.locators;
      if (null === LO) return null;
      const zO = LO.locatorEntries.find((OO => OO.locatorEntryId === EO.selectedId)),
        nO = EO.notice;
      return (0, GO.jsxs)(JO, {
        open: EO.open,
        onDismiss: yO.dismiss,
        title: kO(`${ZO}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, GO.jsx)(ey, {}),
        headerExtra: (0, GO.jsx)(TO, {
          coins: LO.locatorCoins
        }),
        statusRefused: null === nO || void 0 === nO ? void 0 : nO.locatorNoticeRefused,
        status: (0, GO.jsxs)(GO.Fragment, {
          children: [(0, GO.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: kO(`${ZO}:locatorKeeperName`)
          }), null !== nO && kO(`${ZO}:${nO.locatorNoticeKey}`, {
            name: nO.locatorNoticeName
          })]
        }),
        children: [(0, GO.jsx)("div", {
          className: "BoardTiles",
          children: LO.locatorEntries.map((OO => (0, GO.jsxs)(iO, {
            icon: (0, GO.jsx)(yE, {
              entry: OO
            }),
            name: OO.locatorEntryName,
            selected: OO === zO,
            locked: !1,
            className: HO()("LocatorTag", {
              Armed: OO.locatorEntryArmed
            }),
            onSelect: () => {
              yO.select(OO.locatorEntryId)
            },
            children: [(0, GO.jsx)(Sy, {
              entry: OO
            }), !OO.locatorEntryOwned && (0, GO.jsx)(My, {
              entry: OO,
              coins: LO.locatorCoins,
              inTile: !0
            })]
          }, OO.locatorEntryId)))
        }), (0, GO.jsx)(EE, {
          view: EO,
          controller: yO,
          entry: zO
        })]
      })
    }

    function LE(OO) {
      let {
        loadout: yO,
        codex: EO,
        locator: kO
      } = OO;
      return (0, GO.jsxs)(GO.Fragment, {
        children: [(0, GO.jsx)(Yy, {
          controller: yO
        }), (0, GO.jsx)(SO, {
          controller: EO
        }), (0, GO.jsx)(kE, {
          controller: kO
        })]
      })
    }
    var zE = EO(45172);
    class nE {
      constructor(OO) {
        this.sendMessageToServer = OO, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(OO, yO) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, yO(), this.notify()
        }), zE.e), this.sendMessageToServer(OO), this.notify(), !0)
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
    var dE = EO(65513);
    const BE = new Map([
      ["npc_general", by],
      ["npc_tentacle_guy", dE]
    ]);

    function HE(OO) {
      const yO = BE.get(OO);
      if (void 0 === yO) return null;
      const EO = document.createElement("img");
      return EO.src = yO, EO.alt = "", EO.draggable = !1, EO.style.imageRendering = "pixelated", EO
    }
    const QE = function() {
      let OO, yO = !1,
        EO = null,
        BO = null;
      const HO = [],
        QO = OO => {
          for (const yO of HO) yO !== OO && yO.close();
          (0, dO.D)()
        },
        hO = OO => {
          OO && (0, dO.l)()
        },
        VO = new nE((yO => {
          OO.sendMessageToServer(yO.messageType, yO.data)
        })),
        tO = new gy((OO => {
          nO.l.Bh(ty, OO, !0)
        }), QO, hO, VO),
        gO = new xO((OO => {
          nO.l.Bh(qO, OO, !0)
        }), QO, hO),
        wO = new ry((OO => {
          nO.l.Bh(Py, OO, !0)
        }), QO, hO, VO);
      HO.push(tO, gO, wO);
      return {
        onCreate: yO => {
          OO = yO, EO = (0, dO.S)(null, {
            content: (0, kO.createElement)(LE, {
              loadout: tO,
              codex: gO,
              locator: wO
            }),
            onClose: () => {
              for (const OO of HO) OO.close()
            }
          }), BO = (0, zO.d)(HE)
        },
        onReceivedMessageFromServer: (OO, yO) => {
          "containmentLoadout" === OO ? tO.Th(yO) : "containmentLoadoutClose" === OO ? tO.isOpen() && (tO.close(), (0, dO.k)()) : "containmentCodex" === OO ? gO.Th(yO) : "containmentLocator" === OO && wO.Th(yO)
        },
        xh: () => {
          yO || LO.e.get("loadingOverlayVisible") || (yO = !0, OO.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var OO, yO;
          null === (OO = EO) || void 0 === OO || OO(), EO = null, null === (yO = BO) || void 0 === yO || yO(), BO = null;
          for (const EO of HO) EO.dispose();
          VO.dispose()
        }
      }
    }
  },
  37674: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => jO,
      D: () => ZO,
      H: () => lO,
      K: () => TO,
      N: () => uO,
      P: () => iO,
      S: () => qO,
      e: () => BO,
      i: () => pO,
      l: () => dO,
      p: () => oO,
      t: () => vO,
      u: () => FO,
      x: () => sO
    });
    var kO = EO(32);
    const LO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dO = zO.filter((OO => "docsButton" !== OO)),
      BO = nO.filter((OO => "aiHelperButton" !== OO)),
      HO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let VO = null,
      tO = null;
    const gO = new Set,
      wO = new Set;
    let bO = null;
    const DO = new Set,
      UO = new Set;

    function RO() {
      UO.forEach((OO => {
        OO()
      }))
    }

    function KO() {
      if (!VO) {
        const OO = kO.i.getItem(HO);
        VO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return VO
    }

    function cO(OO) {
      const yO = KO();
      yO[OO] || (VO = {
        ...yO,
        [OO]: !0
      }, kO.i.setItem(HO, VO))
    }

    function FO(OO) {
      return "docsOverview" === OO ? zO : "aiHelperOverview" === OO ? nO : tO ? LO[tO] : []
    }

    function fO(OO) {
      return ("worldCodeButton" !== OO || !KO().worldCodeIntroShown) && !DO.has(OO)
    }

    function GO(OO) {
      var yO;
      return (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO ? bO.stepsDone : gO
    }

    function ZO(OO, yO) {
      if (! function(OO) {
          return bO ? bO.name === OO : "welcome" === OO
        }(OO) || !fO(yO) || GO(OO).has(yO)) return !1;
      if (bO) return !0;
      const EO = QO[yO];
      return EO ? !KO()[EO] || wO.has(yO) : !KO()[hO[OO]]
    }

    function vO(OO) {
      var yO;
      return null !== (yO = FO(OO).find((yO => ZO(OO, yO)))) && void 0 !== yO ? yO : null
    }

    function JO(OO) {
      var yO;
      cO(hO[OO]), (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO && (bO = null)
    }

    function pO(OO) {
      const yO = (bO ? [bO.name] : ["welcome", "docsOverview"]).find((yO => vO(yO) === OO));
      if (!yO) return;
      GO(yO).add(OO);
      const EO = QO[OO];
      EO && (cO(EO), bO || wO.add(OO)), null === vO(yO) && JO(yO), RO()
    }

    function mO(OO, yO) {
      const EO = FO(OO),
        kO = GO(OO);
      for (let LO = EO.indexOf(yO) - 1; LO >= 0; LO--)
        if (kO.has(EO[LO]) && fO(EO[LO])) return EO[LO];
      return null
    }

    function jO(OO, yO) {
      return null !== mO(OO, yO)
    }

    function sO(OO, yO) {
      const EO = mO(OO, yO);
      EO && (GO(OO).delete(EO), RO())
    }

    function oO(OO) {
      JO(OO), "welcome" === OO && FO("welcome").forEach((OO => {
        const yO = QO[OO];
        yO && cO(yO)
      })), RO()
    }

    function iO(OO) {
      bO = {
        name: OO,
        stepsDone: new Set
      }, RO()
    }

    function lO() {
      (bO || 0 !== gO.size || 0 !== wO.size) && (bO = null, gO.clear(), wO.clear(), RO())
    }

    function TO(OO, yO) {
      const EO = yO ? OO : tO === OO ? null : tO;
      EO !== tO && (tO = EO, RO())
    }

    function uO(OO, yO) {
      DO.has(OO) === yO && (yO ? DO.delete(OO) : DO.add(OO), RO())
    }

    function qO(OO) {
      return UO.add(OO), () => {
        UO.delete(OO)
      }
    }
  },
  65383: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65392: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65400: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65404: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65413: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65422: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65431: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65437: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65443: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65445: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65447: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65449: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65456: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65463: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65466: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65469: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65475: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65479: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65486: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65494: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65501: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65504: (OO, yO, EO) => {
    OO.exports = EO.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65513: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);