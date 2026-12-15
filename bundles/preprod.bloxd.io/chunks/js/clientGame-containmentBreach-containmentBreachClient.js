export const id = 18;
export const ids = [18];
export const modules = {
  66504: (DD, JD, FD) => {
    var kD = {
      "./breach-zero-uncaught.webp": 66513,
      "./breach-zero.webp": 66515,
      "./brood-father-uncaught.webp": 66520,
      "./brood-father.webp": 66525,
      "./carousel-uncaught.webp": 66534,
      "./carousel.webp": 66542,
      "./deadlock-uncaught.webp": 66550,
      "./deadlock.webp": 66557,
      "./doom-warlord-uncaught.webp": 66563,
      "./doom-warlord.webp": 66566,
      "./frost-revenant-uncaught.webp": 66572,
      "./frost-revenant.webp": 66575,
      "./hollow-choir-uncaught.webp": 66579,
      "./hollow-choir.webp": 66584,
      "./magma-warden-uncaught.webp": 66590,
      "./magma-warden.webp": 66597,
      "./patient-zero-uncaught.webp": 66602,
      "./patient-zero.webp": 66611,
      "./siege-engine-uncaught.webp": 66615,
      "./siege-engine.webp": 66620,
      "./warp-stalker-uncaught.webp": 66625,
      "./warp-stalker.webp": 66631
    };

    function sD(DD) {
      var JD = UD(DD);
      return FD(JD)
    }

    function UD(DD) {
      if (!FD.o(kD, DD)) {
        var JD = new Error("Cannot find module '" + DD + "'");
        throw JD.code = "MODULE_NOT_FOUND", JD
      }
      return kD[DD]
    }
    sD.keys = function() {
      return Object.keys(kD)
    }, sD.resolve = UD, DD.exports = sD, sD.id = 66504
  },
  38776: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(1349);

    function xD(DD) {
      let {
        owned: JD,
        total: FD
      } = DD;
      return FD <= 1 ? null : (0, UD.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: FD
        }, ((DD, FD) => (0, UD.jsx)("span", {
          className: sD()("TierPip", {
            Filled: FD < JD
          })
        }, FD)))
      })
    }
  },
  38212: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ID,
      d: () => nD,
      f: () => qD,
      j: () => yD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(1763),
      uD = FD(1862),
      pD = FD(1761),
      zD = FD(1536),
      jD = FD(1447),
      tD = FD(38221),
      eD = FD(1349);

    function yD(DD) {
      const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
      return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
        FD((0, tD.o)(DD))
      })))), [DD]), JD
    }

    function hD(DD, JD) {
      "function" === typeof DD ? DD(JD) : DD && (DD.current = JD)
    }

    function rD(DD) {
      let {
        tutorial: JD,
        step: FD,
        enabled: kD = !0
      } = DD;
      const sD = yD(JD);
      return kD && sD === FD
    }

    function GD(DD, JD) {
      const FD = (0, tD.r)(DD),
        kD = FD.indexOf(JD);
      return !FD.slice(kD + 1).some((JD => (0, tD.A)(DD, JD)))
    }

    function BD(DD, JD, FD, kD) {
      let {
        tutorial: sD,
        step: UD,
        waitForClick: xD = !1,
        onPrevious: dD
      } = DD;
      const uD = JD && (0, tD.w)(sD, UD),
        pD = JD && !GD(sD, UD),
        jD = xD ? kD : FD;
      let eD = null;
      uD ? eD = () => {
        null === dD || void 0 === dD || dD(), (0, tD.u)(sD, UD)
      } : pD && (eD = () => {
        (0, tD.l)(sD)
      }), (0, zD.o)("popup", null !== jD && void 0 !== jD ? jD : FD, eD, JD && null !== jD, null, uD ? void 0 : "controller:menusSkipTutorial")
    }

    function LD(DD) {
      let {
        tutorial: JD,
        step: FD,
        text: kD,
        waitForClick: sD = !1,
        onPrevious: UD
      } = DD;
      const {
        t: xD
      } = (0, jD.I)(), dD = GD(JD, FD);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialStepText",
          children: kD
        }), (0, eD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, tD.w)(JD, FD) && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UD || void 0 === UD || UD(), (0, tD.u)(JD, FD)
            },
            children: xD("tutorial:back")
          }), !sD && (0, eD.jsx)(uD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.e)(FD)
            },
            padDefaultFocus: !0,
            children: xD(dD ? "tutorial:done" : "tutorial:next")
          }), !dD && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.l)(JD)
            },
            children: xD("tutorial:skip")
          })]
        })]
      })
    }
    const SD = 6;

    function fD(DD) {
      let {
        rect: JD,
        margin: FD
      } = DD;
      const kD = Math.max(0, JD.top - FD),
        sD = JD.bottom + FD,
        UD = Math.max(0, JD.left - FD),
        xD = JD.right + FD;
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: 0,
            width: UD,
            height: sD - kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: xD,
            right: 0,
            height: sD - kD
          }
        })]
      })
    }

    function nD(DD) {
      let {
        target: JD,
        placement: FD,
        boxRef: kD,
        className: uD,
        spotlight: zD = !0,
        spotlightMargin: jD = SD,
        children: tD
      } = DD;
      const {
        getArrowProps: yD,
        getTooltipProps: hD,
        setTooltipRef: rD,
        setTriggerRef: GD,
        update: BD
      } = (0, dD.d)({
        placement: FD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jD]
      });
      (0, UD.useLayoutEffect)((() => {
        GD(JD)
      }), [JD, GD]);
      const LD = function(DD, JD) {
        const [FD, kD] = (0, UD.useState)(null);
        return (0, UD.useEffect)((() => {
          if (!JD || !DD) return void kD(null);
          let FD = 0,
            sD = null;
          const UD = () => {
            const JD = DD.getBoundingClientRect();
            sD && JD.left === sD.left && JD.top === sD.top && JD.width === sD.width && JD.height === sD.height || (sD = JD, kD(JD)), FD = requestAnimationFrame(UD)
          };
          return UD(), () => {
            cancelAnimationFrame(FD)
          }
        }), [DD, JD]), FD
      }(JD, zD);
      (0, UD.useEffect)((() => {
        null === BD || void 0 === BD || BD()
      }), [LD, BD]), (0, UD.useEffect)((() => {
        if (zD || !JD || !BD) return;
        const DD = new ResizeObserver((() => {
          BD()
        }));
        return DD.observe(JD), JD.parentElement && DD.observe(JD.parentElement), () => {
          DD.disconnect()
        }
      }), [JD, zD, BD]), (0, UD.useEffect)((() => {
        zD && (null === JD || void 0 === JD || JD.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JD, zD]);
      const nD = (0, UD.useCallback)((DD => {
        rD(DD), kD && (kD.current = DD)
      }), [rD, kD]);
      return (0, xD.createPortal)((0, eD.jsxs)(eD.Fragment, {
        children: [LD && (0, eD.jsx)(fD, {
          rect: LD,
          margin: jD
        }), (0, eD.jsxs)("div", {
          ref: nD,
          ...hD({
            className: sD()("tooltip-container SmallTextLight TutorialStep", uD)
          }),
          children: [tD, (0, eD.jsx)("div", {
            ...yD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, pD.k)())
    }
    const qD = (0, UD.forwardRef)((function(DD, JD) {
      let {
        placement: FD = "right",
        children: kD,
        ...sD
      } = DD;
      const xD = rD(sD),
        dD = (0, UD.useRef)(null),
        uD = (0, UD.useRef)(null);
      BD(sD, xD, dD, uD);
      const [pD, zD] = (0, UD.useState)(null), jD = kD.ref, tD = (0, UD.useCallback)((DD => {
        uD.current = DD, zD(DD), hD(JD, DD), hD(jD, DD)
      }), [JD, jD]);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, UD.cloneElement)(kD, {
          ref: tD
        }), xD && (0, eD.jsx)(nD, {
          target: pD,
          placement: FD,
          boxRef: dD,
          children: (0, eD.jsx)(LD, {
            ...sD
          })
        })]
      })
    }));

    function ID(DD) {
      const JD = rD(DD),
        FD = (0, UD.useRef)(null);
      return BD(DD, JD, FD, null), JD ? (0, xD.createPortal)((0, eD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eD.jsx)("div", {
          ref: FD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eD.jsx)(LD, {
            ...DD
          })
        })
      }), (0, pD.k)()) : null
    }
  },
  66636: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => kD
    });
    class kD {
      constructor(DD, JD, FD) {
        this.zj = DD, this.beforeOpen = JD, this.afterClose = FD, this.open = !1, this.ue = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.ue && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(DD) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(DD)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.ue = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.ue || (this.snapshot = this.buildSnapshot(), this.zj(this.snapshot))
      }
    }
  },
  66497: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => zF
    });
    var kD = FD(66);
    var sD = FD(18),
      UD = FD(2817),
      xD = FD(22),
      dD = FD(4181),
      uD = FD(1319),
      pD = FD.n(uD),
      zD = FD(1855),
      jD = FD(1447),
      tD = FD(6738),
      eD = FD(1884),
      yD = FD(1862),
      hD = FD(2822),
      rD = FD(1761),
      GD = FD(2677),
      BD = FD(2772),
      LD = FD(132);
    const SD = FD(66504),
      fD = Object.fromEntries(SD.keys().map((DD => [DD.replace(/^\.\/(.*)\.webp$/, "$1"), SD(DD)]))),
      nD = new Set;

    function qD(DD, JD) {
      const FD = JD ? DD : `${DD}-uncaught`,
        kD = (0, LD.b)(fD, FD);
      return void 0 !== kD || nD.has(FD) || (nD.add(FD), console.warn(`Containment Breach has no mugshot ${FD}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), kD
    }
    var ID = FD(1349);
    const cD = "containmentBreach",
      CD = "Gold Coin";

    function ZD(DD) {
      let {
        open: JD,
        onDismiss: FD,
        title: kD,
        className: sD,
        decor: UD,
        headerExtra: xD,
        status: dD,
        statusRefused: uD = !1,
        children: zD
      } = DD;
      const jD = `${sD}Title`;
      return (0, ID.jsx)(tD.d, {
        show: JD,
        close: FD,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, ID.jsxs)("section", {
          className: pD()("ContainmentBoardPanel", sD),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": jD,
          children: [UD && (0, ID.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: UD
          }), (0, ID.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, ID.jsx)("h2", {
              id: jD,
              className: "VisuallyHidden",
              children: kD
            }), xD, (0, ID.jsx)(yD.m, {
              onClick: FD
            })]
          }), (0, ID.jsx)("div", {
            className: "BoardBody",
            children: zD
          }), void 0 !== dD && (0, ID.jsx)("footer", {
            className: pD()("BoardStatus", {
              Refused: uD
            }),
            children: dD
          })]
        })
      })
    }

    function VD(DD) {
      let {
        itemName: JD
      } = DD;
      return (0, ID.jsx)(hD.c, {
        itemName: JD,
        amount: 0
      })
    }

    function bD(DD) {
      let {
        anomalyId: JD,
        caught: FD
      } = DD;
      const sD = (0, kD.useRef)(null);
      return (0, eD.b)(sD, !FD), (0, ID.jsx)("span", {
        ref: sD,
        className: pD()("BoardMugshot", {
          Uncaught: !FD
        }),
        children: (0, ID.jsx)("img", {
          src: qD(JD, FD),
          alt: "",
          draggable: !1
        })
      })
    }

    function TD(DD) {
      let {
        itemName: JD,
        amount: FD,
        held: kD,
        inTile: sD = !1
      } = DD;
      return (0, ID.jsx)(rD.f, {
        delayShow: 200,
        hoverOnly: sD,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, ID.jsx)(mD, {
          itemName: JD,
          amount: FD,
          held: kD
        }),
        children: (0, ID.jsxs)("span", {
          className: pD()("BoardChip", {
            Short: void 0 !== kD && kD < FD
          }),
          children: [(0, ID.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, ID.jsx)(VD, {
              itemName: JD
            })
          }), FD.toLocaleString()]
        })
      })
    }
    const iD = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function mD(DD) {
      var JD;
      let {
        itemName: FD,
        amount: kD,
        held: sD
      } = DD;
      const {
        t: UD
      } = (0, jD.I)(), xD = (0, BD.h)("itemInfo", (DD => DD[FD])), {
        lore: dD,
        droppedBy: uD
      } = function(DD) {
        if ("string" !== typeof DD) return {
          lore: DD,
          droppedBy: null
        };
        const JD = iD.exec(DD);
        return null === JD ? {
          lore: DD,
          droppedBy: null
        } : {
          lore: "" === JD[1] ? void 0 : JD[1],
          droppedBy: JD[2]
        }
      }(null === xD || void 0 === xD ? void 0 : xD.description);
      return (0, ID.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, ID.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, ID.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, ID.jsx)(VD, {
              itemName: FD
            })
          }), (0, ID.jsx)(GD.d, {
            text: null !== (JD = null === xD || void 0 === xD ? void 0 : xD.displayName) && void 0 !== JD ? JD : FD,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== dD || null !== uD) && (0, ID.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== dD && (0, ID.jsx)(GD.d, {
            text: dD,
            className: "BoardChipTooltipDescription"
          }), null !== uD && (0, ID.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, ID.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: UD(`${cD}:chipDroppedBy`)
            }), uD]
          })]
        }), void 0 !== sD && (0, ID.jsxs)("div", {
          className: pD()("BoardChipTooltipHeld", {
            Short: sD < kD
          }),
          children: [(0, ID.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: UD(`${cD}:chipYouHave`)
          }), (0, ID.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, ID.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: sD.toLocaleString()
            }), ` / ${kD.toLocaleString()}`]
          }), (0, ID.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, ID.jsx)("span", {
              style: {
                width: (kD > 0 ? 100 * Math.min(1, sD / kD) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function KD(DD) {
      let {
        icon: JD,
        name: FD,
        selected: kD,
        locked: sD,
        className: UD,
        buttonRef: xD,
        onSelect: dD,
        children: uD
      } = DD;
      return (0, ID.jsxs)("button", {
        ref: xD,
        type: "button",
        className: pD()("BoardTile", UD, {
          Selected: kD,
          Locked: sD
        }),
        onClick: dD,
        children: [(0, ID.jsx)("span", {
          className: "BoardTileIcon",
          children: JD
        }), (0, ID.jsx)("span", {
          className: "BoardTileName",
          children: FD
        }), uD]
      })
    }

    function ED(DD) {
      let {
        icon: JD,
        name: FD,
        children: kD
      } = DD;
      return (0, ID.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, ID.jsx)("span", {
          className: "BoardDetailIcon",
          children: JD
        }), (0, ID.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, ID.jsx)("h3", {
            children: FD
          }), (0, ID.jsx)("span", {
            className: "BoardDetailStatus",
            children: kD
          })]
        })]
      })
    }

    function YD(DD) {
      let {
        coins: JD,
        children: FD
      } = DD;
      return (0, ID.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, ID.jsx)(TD, {
          itemName: CD,
          amount: JD
        }), FD]
      })
    }
    var MD = FD(66636);
    const ND = "containmentCodexView";
    class aD extends MD.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = DD => {
          this.selectedId = DD, this.emit()
        }
      }
      mj(DD) {
        this.entries = DD.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const RD = {
        codexAnyDifficulty: `${cD}:codexNeedsAny`,
        codexNormalOnly: `${cD}:codexNeedsNormal`,
        codexHardOnly: `${cD}:codexNeedsHard`
      },
      HD = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      oD = {
        codexContained: `${cD}:codexContainedBadge`,
        codexEncountered: `${cD}:codexEncounteredBadge`,
        codexUnidentified: `${cD}:codexUnidentifiedBadge`
      },
      gD = ["94%", "81%", "88%", "46%", "72%"];

    function vD(DD) {
      let {
        entry: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)();
      return (0, ID.jsx)("span", {
        className: pD()("BoardBadge", HD[JD.codexEntryState]),
        children: FD(oD[JD.codexEntryState])
      })
    }

    function PD(DD) {
      const {
        t: JD
      } = (0, jD.I)();
      return "codexUnidentified" === DD.codexEntryState ? JD(`${cD}:codexUnidentifiedName`) : DD.codexEntryName
    }

    function lD(DD) {
      let {
        entry: JD
      } = DD;
      return "codexUnidentified" === JD.codexEntryState ? (0, ID.jsx)(VD, {
        itemName: "Book"
      }) : (0, ID.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, ID.jsx)(bD, {
          anomalyId: JD.codexEntryId,
          caught: "codexContained" === JD.codexEntryState
        }), (0, ID.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function OD(DD) {
      let {
        entry: JD,
        selected: FD,
        onSelect: kD
      } = DD;
      const sD = "codexUnidentified" === JD.codexEntryState;
      return (0, ID.jsxs)(KD, {
        icon: (0, ID.jsx)(lD, {
          entry: JD
        }),
        name: PD(JD),
        selected: FD,
        locked: sD,
        className: pD()("CodexFolder", HD[JD.codexEntryState]),
        onSelect: () => {
          kD(JD.codexEntryId)
        },
        children: [!sD && (0, ID.jsx)(vD, {
          entry: JD
        }), sD && (0, ID.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function QD(DD) {
      let {
        count: JD
      } = DD;
      const FD = [];
      for (let kD = Math.min(JD, 25); kD > 0; kD -= 5) FD.push(Math.min(kD, 5));
      return (0, ID.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: FD.map(((DD, JD) => (0, ID.jsx)("span", {
          className: pD()("CodexTallyGroup", {
            Gate: 5 === DD
          }),
          children: Array.from({
            length: Math.min(DD, 4)
          }, ((DD, JD) => (0, ID.jsx)("span", {
            className: "CodexTallyMark"
          }, JD)))
        }, JD)))
      })
    }

    function XD(DD) {
      let {
        contained: JD,
        total: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return (0, ID.jsxs)("div", {
        className: "CodexProgress",
        children: [kD(`${cD}:codexProgress`, {
          contained: String(JD),
          total: String(FD)
        }), (0, ID.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, ID.jsx)("span", {
            style: {
              width: JD / FD * 100 + "%"
            }
          })
        })]
      })
    }

    function wD(DD) {
      let {
        entry: JD,
        fileNumber: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)(), sD = "codexContained" === JD.codexEntryState;
      return (0, ID.jsx)("section", {
        className: "BoardDetail",
        children: (0, ID.jsxs)("article", {
          className: pD()("CodexDossier", HD[JD.codexEntryState]),
          children: [(0, ID.jsx)("span", {
            className: "CodexFileNumber",
            children: kD(`${cD}:codexFileNumber`, {
              number: String(FD).padStart(3, "0")
            })
          }), (0, ID.jsx)(ED, {
            icon: (0, ID.jsx)(lD, {
              entry: JD
            }),
            name: PD(JD),
            children: (0, ID.jsx)(vD, {
              entry: JD
            })
          }), sD && (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)("p", {
              className: "BoardDescription",
              children: JD.codexEntryLore
            }), (0, ID.jsxs)("p", {
              className: "CodexTally",
              children: [kD(`${cD}:codexContainments`, {
                count: String(JD.codexEntryContainedCount)
              }), (0, ID.jsx)(QD, {
                count: JD.codexEntryContainedCount
              })]
            }), (0, ID.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: kD(`${cD}:codexContainedBadge`)
            })]
          }), !sD && (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsxs)("div", {
              className: "CodexRedaction",
              children: [gD.map((DD => (0, ID.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: DD
                }
              }, DD))), (0, ID.jsx)("p", {
                className: "CodexRedacted",
                children: kD(`${cD}:codexRedacted`)
              })]
            }), "" !== JD.codexEntryHint && (0, ID.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, ID.jsx)("h4", {
                children: kD(`${cD}:codexHintLabel`)
              }), (0, ID.jsx)("p", {
                children: JD.codexEntryHint
              })]
            }), (0, ID.jsx)("p", {
              className: "CodexClearance",
              children: kD(RD[JD.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function WD(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, zD.i)(ND, JD.getSnapshot()),
        {
          t: kD
        } = (0, jD.I)();
      if (0 === FD.entries.length) return null;
      const sD = FD.entries.find((DD => DD.codexEntryId === FD.selectedId)),
        UD = FD.entries.filter((DD => "codexContained" === DD.codexEntryState)).length,
        xD = FD.entries.map((DD => DD.codexEntryId)).sort().indexOf(sD.codexEntryId) + 1;
      return (0, ID.jsxs)(ZD, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD(`${cD}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, ID.jsx)(XD, {
          contained: UD,
          total: FD.entries.length
        }),
        children: [(0, ID.jsx)("div", {
          className: "BoardTiles",
          children: FD.entries.map((DD => (0, ID.jsx)(OD, {
            entry: DD,
            selected: DD === sD,
            onSelect: JD.select
          }, DD.codexEntryId)))
        }), (0, ID.jsx)(wD, {
          entry: sD,
          fileNumber: xD
        })]
      })
    }
    var AD = FD(424),
      DJ = FD(38776);
    class JJ extends MD.b {
      constructor(DD, JD, FD, kD, sD, UD) {
        super(DD, JD, FD), this.requests = kD, this.toRequest = sD, this.predict = UD, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = DD => {
          this.selectedId = DD, this.emit()
        }, this.act = (DD, JD) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(DD, JD), this.rollBack)) return;
          const FD = this.predict(this.board, DD, JD);
          null !== FD && (this.board = FD.board, this.notice = FD.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = kD.subscribe((() => {
          this.emit()
        }))
      }
      mj(DD) {
        const JD = this.messageOpens(DD);
        if (JD && this.open) return this.board === this.confirmed && (this.board = DD), this.confirmed = DD, void this.emit();
        this.board = DD, this.confirmed = DD;
        const FD = this.requests.settle();
        if (JD) return this.notice = null, this.selectedId = this.openingSelection(DD), void this.show();
        const kD = this.messageNotice(DD);
        (null !== kD || FD) && (this.notice = kD), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function FJ(DD, JD) {
      return DD.loadoutCoins >= JD.loadoutCostCoins && JD.loadoutCostParts.every((JD => function(DD, JD) {
        return kJ(DD, JD).loadoutHeldPartAmount
      }(DD, JD.loadoutPartCurrency) >= JD.loadoutPartAmount))
    }

    function kJ(DD, JD) {
      return DD.loadoutHeldParts.find((DD => DD.loadoutHeldPartCurrency === JD))
    }

    function sJ(DD, JD) {
      return DD.loadoutSlots.find((DD => DD.loadoutSlotKind === JD))
    }

    function UJ(DD) {
      return DD.loadoutPerks.filter((DD => DD.loadoutPerkEquipped)).length >= DD.loadoutMaxPerks
    }

    function xJ(DD, JD, FD) {
      for (const sD of DD.loadoutSlots) {
        const kD = sD.loadoutSlotOptions.find((DD => DD.loadoutOptionId === FD));
        if (kD) return "loadoutArmour" === sD.loadoutSlotKind ? uJ(DD, sD, kD, JD) : dJ(DD, sD, kD, JD)
      }
      const kD = DD.loadoutPerks.find((DD => DD.loadoutPerkId === FD));
      return kD ? function(DD, JD, FD) {
        const kD = JD.loadoutPerkOwned,
          sD = JD.loadoutPerkEquipped,
          UD = JD.loadoutPerkName,
          xD = UJ(DD);
        if ("loadoutUnlock" === FD) {
          if (kD || !FJ(DD, JD.loadoutPerkCost)) return null;
          const FD = {
            ...JD,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !xD
          };
          return {
            board: zJ(jJ(DD, JD.loadoutPerkCost), FD),
            notice: tJ(xD ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", UD)
          }
        }
        if ("loadoutUpgrade" === FD || !kD || "loadoutEquip" === FD === sD || !sD && xD) return null;
        return {
          board: zJ(DD, {
            ...JD,
            loadoutPerkEquipped: !sD
          }),
          notice: tJ(sD ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", UD)
        }
      }(DD, kD, JD) : null
    }

    function dJ(DD, JD, FD, kD) {
      const sD = FD.loadoutOptionOwnedTier,
        UD = FD.loadoutOptionName;
      if ("loadoutEquip" === kD) return 0 === sD ? null : {
        board: pJ(DD, JD, FD.loadoutOptionId, null),
        notice: tJ("loadoutNoticeEquipped", UD)
      };
      const xD = "loadoutUnlock" === kD;
      if (xD && 0 !== sD || "loadoutUpgrade" === kD && (0 === sD || sD >= FD.loadoutOptionTiers.length) || "loadoutUnequip" === kD) return null;
      const dD = FD.loadoutOptionTiers[sD].loadoutTierCost;
      if (!FJ(DD, dD)) return null;
      const uD = {
          ...FD,
          loadoutOptionOwnedTier: sD + 1
        },
        pD = xD ? FD.loadoutOptionId : JD.loadoutSlotEquippedId;
      return {
        board: pJ(jJ(DD, dD), JD, pD, uD),
        notice: xD ? tJ("loadoutNoticeUnlocked", UD) : tJ("loadoutNoticeUpgraded", UD, sD + 1)
      }
    }

    function uJ(DD, JD, FD, kD) {
      const sD = FD.loadoutOptionOwnedTier > 0,
        UD = FD.loadoutOptionName;
      if ("loadoutEquip" === kD && sD) return {
        board: pJ(DD, JD, FD.loadoutOptionId, null),
        notice: tJ("loadoutNoticeEquipped", UD)
      };
      const xD = FD.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== kD || sD || !FJ(DD, xD) ? null : {
        board: pJ(jJ(DD, xD), JD, FD.loadoutOptionId, {
          ...FD,
          loadoutOptionOwnedTier: 1
        }),
        notice: tJ("loadoutNoticeUnlocked", UD)
      }
    }

    function pJ(DD, JD, FD, kD) {
      const sD = {
        ...JD,
        loadoutSlotEquippedId: FD,
        loadoutSlotOptions: JD.loadoutSlotOptions.map((DD => null !== kD && DD.loadoutOptionId === kD.loadoutOptionId ? kD : DD))
      };
      return {
        ...DD,
        loadoutSlots: DD.loadoutSlots.map((DD => DD === JD ? sD : DD))
      }
    }

    function zJ(DD, JD) {
      return {
        ...DD,
        loadoutPerks: DD.loadoutPerks.map((DD => DD.loadoutPerkId === JD.loadoutPerkId ? JD : DD))
      }
    }

    function jJ(DD, JD) {
      return {
        ...DD,
        loadoutCoins: DD.loadoutCoins - JD.loadoutCostCoins,
        loadoutHeldParts: DD.loadoutHeldParts.map((DD => {
          const FD = JD.loadoutCostParts.find((JD => JD.loadoutPartCurrency === DD.loadoutHeldPartCurrency));
          return FD ? {
            ...DD,
            loadoutHeldPartAmount: DD.loadoutHeldPartAmount - FD.loadoutPartAmount
          } : DD
        }))
      }
    }

    function tJ(DD, JD) {
      return {
        loadoutNoticeKey: DD,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: JD,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const eJ = "containmentLoadoutView";
    class yJ extends JJ {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, FD, kD, ((DD, JD) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: DD,
            loadoutOptionId: JD
          }
        })), xJ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = DD => {
          this.slot = DD, this.selectedId = hJ(this.board, DD), this.emit()
        }
      }
      messageOpens(DD) {
        return DD.loadoutMessageOpens
      }
      messageNotice(DD) {
        return DD.loadoutNotice
      }
      openingSelection(DD) {
        return hJ(DD, this.slot)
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

    function hJ(DD, JD) {
      if ("loadoutPerks" === JD) {
        var FD;
        const JD = DD.loadoutPerks;
        return (null !== (FD = JD.find((DD => DD.loadoutPerkEquipped))) && void 0 !== FD ? FD : JD[0]).loadoutPerkId
      }
      return sJ(DD, JD).loadoutSlotEquippedId
    }
    const rJ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var GJ = FD(38212),
      BJ = FD(1536);
    const LJ = {
        loadoutPrimary: `${cD}:loadoutSlotPrimary`,
        loadoutSecondary: `${cD}:loadoutSlotSecondary`,
        loadoutOffensive: `${cD}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${cD}:loadoutSlotSelfHelp`,
        loadoutArmour: `${cD}:loadoutSlotArmour`,
        loadoutPerks: `${cD}:loadoutSlotPerks`
      },
      SJ = {
        section: "right",
        pe: "bottom",
        act: "top"
      },
      fJ = (0, kD.createContext)({
        step: null,
        targetRef: () => {}
      });

    function nJ() {
      const {
        step: DD,
        targetRef: JD
      } = (0, kD.useContext)(fJ);
      return (FD, kD) => (null === DD || void 0 === DD ? void 0 : DD.kind) === FD && DD.id === kD ? JD : void 0
    }

    function qJ(DD, JD) {
      const FD = JD.loadoutTargetId;
      if ("loadoutPerks" === JD.loadoutTargetSection) {
        const JD = DD.loadoutPerks.find((DD => DD.loadoutPerkId === FD));
        return {
          name: JD.loadoutPerkName,
          owned: JD.loadoutPerkOwned,
          equipped: JD.loadoutPerkEquipped
        }
      }
      const kD = sJ(DD, JD.loadoutTargetSection),
        sD = kD.loadoutSlotOptions.find((DD => DD.loadoutOptionId === FD));
      return {
        name: sD.loadoutOptionName,
        owned: sD.loadoutOptionOwnedTier > 0,
        equipped: kD.loadoutSlotEquippedId === FD
      }
    }

    function IJ(DD, JD, FD, kD) {
      const [sD, UD] = DD(`${cD}:${JD}`, {
        [FD]: "\x01"
      }).split("\x01");
      return (0, ID.jsxs)(ID.Fragment, {
        children: [sD, (0, ID.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: kD
        }), UD]
      })
    }

    function cJ(DD) {
      let {
        view: JD,
        onDismiss: FD,
        children: sD
      } = DD;
      const {
        t: UD
      } = (0, jD.I)(), xD = JD.loadout, dD = JD.open ? xD.loadoutWalkthrough.map((DD => ({
        target: DD,
        info: qJ(xD, DD)
      }))).find((DD => {
        let {
          info: JD
        } = DD;
        return !JD.equipped
      })) : void 0;
      let uD = null,
        pD = null;
      if (void 0 !== dD) {
        const {
          target: DD,
          info: FD
        } = dD;
        JD.slot !== DD.loadoutTargetSection ? (uD = {
          kind: "section",
          id: DD.loadoutTargetSection
        }, pD = IJ(UD, "loadoutWalkthroughSection", "section", UD(LJ[DD.loadoutTargetSection]))) : JD.selectedId !== DD.loadoutTargetId ? (uD = {
          kind: "pe",
          id: DD.loadoutTargetId
        }, pD = IJ(UD, "loadoutWalkthroughPick", "name", FD.name)) : (uD = {
          kind: "act",
          id: DD.loadoutTargetId
        }, pD = IJ(UD, FD.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", FD.name))
      }
      const zD = null === uD ? null : function(DD) {
          return `${DD.kind}:${DD.id}`
        }(uD),
        [tD, eD] = (0, kD.useState)(null),
        yD = (0, kD.useCallback)((DD => {
          eD((JD => null !== DD ? {
            key: zD,
            node: DD
          } : (null === JD || void 0 === JD ? void 0 : JD.key) === zD ? null : JD))
        }), [zD]),
        hD = null !== zD && (null === tD || void 0 === tD ? void 0 : tD.key) === zD ? tD.node : null;
      return (0, ID.jsxs)(fJ.Provider, {
        value: {
          step: uD,
          targetRef: yD
        },
        children: [sD, null !== uD && null !== hD && (0, ID.jsx)(CJ, {
          target: hD,
          placement: SJ[uD.kind],
          onDismiss: FD,
          children: pD
        }, zD)]
      })
    }

    function CJ(DD) {
      let {
        target: JD,
        placement: FD,
        onDismiss: sD,
        children: UD
      } = DD;
      const {
        t: xD
      } = (0, jD.I)(), dD = (0, kD.useRef)(JD);
      return dD.current = JD, (0, BJ.o)("popup", dD, sD), (0, ID.jsxs)(GJ.d, {
        target: JD,
        placement: FD,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, ID.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, ID.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: rJ,
            alt: "",
            draggable: !1
          }), (0, ID.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: xD(`${cD}:operatorName`)
          }), (0, ID.jsx)(yD.m, {
            onClick: sD,
            ariaLabel: xD(`${cD}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, ID.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: UD
        })]
      })
    }
    const ZJ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function VJ(DD) {
      let {
        cost: JD,
        loadout: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)();
      return JD.loadoutCostCoins <= 0 && 0 === JD.loadoutCostParts.length ? (0, ID.jsx)("span", {
        className: "LoadoutCost",
        children: kD(`${cD}:loadoutFree`)
      }) : (0, ID.jsxs)("span", {
        className: "LoadoutCost",
        children: [JD.loadoutCostCoins > 0 && (0, ID.jsx)(TD, {
          itemName: CD,
          amount: JD.loadoutCostCoins,
          held: FD.loadoutCoins
        }), JD.loadoutCostParts.map((DD => {
          const JD = kJ(FD, DD.loadoutPartCurrency);
          return (0, ID.jsx)(TD, {
            itemName: JD.loadoutHeldPartItem,
            amount: DD.loadoutPartAmount,
            held: JD.loadoutHeldPartAmount
          }, DD.loadoutPartCurrency)
        }))]
      })
    }
    const bJ = {
      loadoutStatFireRate: `${cD}:loadoutUnitPerMinute`,
      loadoutStatReload: `${cD}:loadoutUnitSeconds`,
      loadoutStatResupply: `${cD}:loadoutUnitSeconds`
    };

    function TJ(DD) {
      return "loadoutStatPotency" === DD.loadoutStatKind ? (0, AD.O)(DD.loadoutStatValue) : String(DD.loadoutStatValue)
    }

    function iJ(DD) {
      var JD;
      let {
        option: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)(), sD = FD.loadoutOptionTiers, UD = null === (JD = sD[0]) || void 0 === JD ? void 0 : JD.loadoutTierStats.map((DD => DD.loadoutStatKind));
      if (!UD || 0 === UD.length) return null;
      const xD = FD.loadoutOptionOwnedTier,
        dD = (DD, JD) => {
          var FD;
          return null === (FD = sD[DD]) || void 0 === FD ? void 0 : FD.loadoutTierStats.find((DD => DD.loadoutStatKind === JD))
        };
      return (0, ID.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, ID.jsx)("thead", {
          children: (0, ID.jsxs)("tr", {
            children: [(0, ID.jsx)("th", {}), sD.map(((DD, JD) => (0, ID.jsx)("th", {
              className: pD()({
                Current: JD + 1 === xD,
                Next: JD === xD
              }),
              children: kD(`${cD}:loadoutTier`, {
                tier: (0, AD.O)(JD + 1)
              })
            }, JD)))]
          })
        }), (0, ID.jsx)("tbody", {
          children: UD.map((DD => {
            const JD = bJ[DD];
            return (0, ID.jsxs)("tr", {
              children: [(0, ID.jsxs)("th", {
                scope: "row",
                children: [kD(`${cD}:${DD}`), JD && (0, ID.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: kD(JD)
                })]
              }), sD.map(((JD, FD) => {
                const kD = dD(FD, DD),
                  sD = FD > 0 ? dD(FD - 1, DD) : void 0,
                  UD = kD && sD ? kD.loadoutStatValue - sD.loadoutStatValue : 0,
                  uD = ZJ.has(DD) ? UD < 0 : UD > 0,
                  zD = FD === xD;
                return (0, ID.jsxs)("td", {
                  className: pD()({
                    Current: FD + 1 === xD,
                    Next: zD,
                    Gain: uD,
                    Owned: FD < xD
                  }),
                  children: [zD && uD && (0, ID.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: UD < 0 ? "\u25bc" : "\u25b2"
                  }), kD ? TJ(kD) : "-"]
                }, FD)
              }))]
            }, DD)
          }))
        })]
      })
    }

    function mJ(DD) {
      let {
        view: JD,
        controller: FD,
        slot: kD,
        option: sD
      } = DD;
      const {
        t: UD
      } = (0, jD.I)(), xD = JD.loadout, dD = sD.loadoutOptionOwnedTier, uD = sD.loadoutOptionTiers.length, pD = kD.loadoutSlotEquippedId === sD.loadoutOptionId, zD = dD < uD ? sD.loadoutOptionTiers[dD].loadoutTierCost : null, tD = null !== zD && FJ(xD, zD), eD = sD.loadoutOptionId, hD = nJ();
      return (0, ID.jsxs)(ID.Fragment, {
        children: [(0, ID.jsx)(EJ, {
          icon: sD.loadoutOptionIcon,
          name: sD.loadoutOptionName,
          status: 0 === dD ? UD(`${cD}:loadoutLocked`) : uD > 1 ? UD(`${cD}:loadoutTier`, {
            tier: (0, AD.O)(dD)
          }) : null,
          locked: 0 === dD,
          equipped: pD
        }), (0, ID.jsx)("p", {
          className: "BoardDescription",
          children: sD.loadoutOptionDescription
        }), (0, ID.jsx)(iJ, {
          option: sD
        }), (0, ID.jsxs)("div", {
          ref: hD("act", eD),
          className: "BoardActions",
          children: [null !== zD && (0, ID.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ID.jsx)(VJ, {
              cost: zD,
              loadout: xD
            }), (0, ID.jsx)(yD.q, {
              disabled: !tD || JD.pending,
              onClick: () => {
                FD.act(0 === dD ? "loadoutUnlock" : "loadoutUpgrade", eD)
              },
              children: 0 === dD ? UD(`${cD}:loadoutUnlock`) : UD(`${cD}:loadoutUpgrade`, {
                tier: (0, AD.O)(dD + 1)
              })
            })]
          }), null === zD && uD > 1 && (0, ID.jsx)("span", {
            className: "BoardHint",
            children: UD(`${cD}:loadoutMaxed`)
          }), dD > 0 && !pD && (0, ID.jsx)(yD.h, {
            disabled: JD.pending,
            onClick: () => {
              FD.act("loadoutEquip", eD)
            },
            children: UD(`${cD}:loadoutEquip`)
          })]
        })]
      })
    }

    function KJ(DD) {
      let {
        view: JD,
        controller: FD,
        perk: kD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), UD = JD.loadout, xD = UJ(UD), dD = kD.loadoutPerkId, uD = nJ();
      return (0, ID.jsxs)(ID.Fragment, {
        children: [(0, ID.jsx)(EJ, {
          icon: kD.loadoutPerkIcon,
          name: kD.loadoutPerkName,
          status: kD.loadoutPerkOwned ? null : sD(`${cD}:loadoutLocked`),
          locked: !kD.loadoutPerkOwned,
          equipped: kD.loadoutPerkEquipped
        }), (0, ID.jsx)("p", {
          className: "BoardDescription",
          children: kD.loadoutPerkDescription
        }), (0, ID.jsxs)("div", {
          ref: uD("act", dD),
          className: "BoardActions",
          children: [!kD.loadoutPerkOwned && (0, ID.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ID.jsx)(VJ, {
              cost: kD.loadoutPerkCost,
              loadout: UD
            }), (0, ID.jsx)(yD.q, {
              disabled: !FJ(UD, kD.loadoutPerkCost) || JD.pending,
              onClick: () => {
                FD.act("loadoutUnlock", dD)
              },
              children: sD(`${cD}:loadoutUnlock`)
            })]
          }), kD.loadoutPerkOwned && !kD.loadoutPerkEquipped && (0, ID.jsx)(yD.h, {
            disabled: xD || JD.pending,
            onClick: () => {
              FD.act("loadoutEquip", dD)
            },
            children: sD(`${cD}:loadoutEquip`)
          }), kD.loadoutPerkOwned && !kD.loadoutPerkEquipped && xD && (0, ID.jsx)("span", {
            className: "BoardHint",
            children: sD(`${cD}:loadoutSocketsFullHint`)
          }), kD.loadoutPerkEquipped && (0, ID.jsx)(yD.X, {
            disabled: JD.pending,
            onClick: () => {
              FD.act("loadoutUnequip", dD)
            },
            children: sD(`${cD}:loadoutUnequip`)
          })]
        })]
      })
    }

    function EJ(DD) {
      let {
        icon: JD,
        name: FD,
        status: kD,
        locked: sD,
        equipped: UD
      } = DD;
      const {
        t: xD
      } = (0, jD.I)();
      return (0, ID.jsxs)(ED, {
        icon: (0, ID.jsx)(VD, {
          itemName: JD
        }),
        name: FD,
        children: [null !== kD && (0, ID.jsx)("span", {
          className: pD()("LoadoutStatusText", {
            Locked: sD
          }),
          children: kD
        }), UD && (0, ID.jsx)("span", {
          className: "BoardBadge",
          children: xD(`${cD}:loadoutEquippedBadge`)
        })]
      })
    }

    function YJ(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const kD = JD.loadout;
      if ("loadoutPerks" === JD.slot) {
        const DD = kD.loadoutPerks.find((DD => DD.loadoutPerkId === JD.selectedId));
        return (0, ID.jsx)("section", {
          className: "BoardDetail",
          children: DD && (0, ID.jsx)(KJ, {
            view: JD,
            controller: FD,
            perk: DD
          })
        })
      }
      const sD = sJ(kD, JD.slot),
        UD = sD.loadoutSlotOptions.find((DD => DD.loadoutOptionId === JD.selectedId));
      return (0, ID.jsx)("section", {
        className: "BoardDetail",
        children: UD && (0, ID.jsx)(mJ, {
          view: JD,
          controller: FD,
          slot: sD,
          option: UD
        })
      })
    }

    function MJ(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)(), sD = JD.loadout, UD = nJ();
      return (0, ID.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": kD(`${cD}:loadoutKit`),
        children: [sD.loadoutSlots.map((DD => {
          const sD = DD.loadoutSlotOptions.find((JD => JD.loadoutOptionId === DD.loadoutSlotEquippedId));
          return (0, ID.jsxs)("button", {
            ref: UD("section", DD.loadoutSlotKind),
            type: "button",
            className: pD()("LoadoutKitSlot", {
              Selected: JD.slot === DD.loadoutSlotKind
            }),
            onClick: () => {
              FD.selectSlot(DD.loadoutSlotKind)
            },
            children: [(0, ID.jsx)("span", {
              className: "LoadoutKitIcon",
              children: sD && (0, ID.jsx)(VD, {
                itemName: sD.loadoutOptionIcon
              })
            }), (0, ID.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, ID.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, ID.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: kD(LJ[DD.loadoutSlotKind])
                }), sD && (0, ID.jsx)(DJ.e, {
                  owned: sD.loadoutOptionOwnedTier,
                  total: sD.loadoutOptionTiers.length
                })]
              }), (0, ID.jsx)("span", {
                className: "LoadoutKitName",
                children: null === sD || void 0 === sD ? void 0 : sD.loadoutOptionName
              })]
            })]
          }, DD.loadoutSlotKind)
        })), (0, ID.jsx)(NJ, {
          view: JD,
          controller: FD
        })]
      })
    }

    function NJ(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const {
        t: kD
      } = (0, jD.I)(), sD = JD.loadout, UD = sD.loadoutPerks.filter((DD => DD.loadoutPerkEquipped)), xD = nJ();
      return (0, ID.jsxs)("button", {
        ref: xD("section", "loadoutPerks"),
        type: "button",
        className: pD()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === JD.slot
        }),
        onClick: () => {
          FD.selectSlot("loadoutPerks")
        },
        children: [(0, ID.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, ID.jsx)("span", {
            className: "LoadoutKitLabel",
            children: kD(LJ.loadoutPerks)
          }), (0, ID.jsx)("span", {
            className: "LoadoutPerkCount",
            children: kD(`${cD}:loadoutPerkCount`, {
              equipped: String(UD.length),
              max: String(sD.loadoutMaxPerks)
            })
          })]
        }), (0, ID.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: sD.loadoutMaxPerks
          }, ((DD, JD) => {
            const FD = UD[JD];
            return (0, ID.jsxs)("span", {
              className: pD()("LoadoutSocket", {
                Filled: FD,
                Empty: !FD
              }),
              children: [(0, ID.jsx)("span", {
                className: "LoadoutSocketWell",
                children: FD && (0, ID.jsx)(VD, {
                  itemName: FD.loadoutPerkIcon
                })
              }), (0, ID.jsx)("span", {
                className: "LoadoutSocketName",
                children: FD ? FD.loadoutPerkName : kD(`${cD}:loadoutPerkSocketEmpty`)
              })]
            }, JD)
          }))
        })]
      })
    }

    function aJ(DD) {
      let {
        icon: JD,
        name: FD,
        selected: kD,
        equipped: sD,
        locked: UD,
        ownedTier: xD,
        tiers: dD,
        buttonRef: uD,
        onSelect: pD
      } = DD;
      const {
        t: zD
      } = (0, jD.I)();
      return (0, ID.jsxs)(KD, {
        icon: (0, ID.jsx)(VD, {
          itemName: JD
        }),
        name: FD,
        selected: kD,
        locked: UD,
        buttonRef: uD,
        onSelect: pD,
        children: [sD && (0, ID.jsx)("span", {
          className: "BoardBadge",
          children: zD(`${cD}:loadoutEquippedBadge`)
        }), UD && (0, ID.jsx)("span", {
          className: "BoardBadge Muted",
          children: zD(`${cD}:loadoutLocked`)
        }), !UD && (0, ID.jsx)(DJ.e, {
          owned: xD,
          total: dD
        })]
      })
    }

    function RJ(DD) {
      let {
        view: JD,
        controller: FD
      } = DD;
      const kD = JD.loadout,
        sD = nJ();
      if ("loadoutPerks" === JD.slot) return (0, ID.jsx)("div", {
        className: "BoardTiles",
        children: kD.loadoutPerks.map((DD => (0, ID.jsx)(aJ, {
          icon: DD.loadoutPerkIcon,
          name: DD.loadoutPerkName,
          selected: JD.selectedId === DD.loadoutPerkId,
          equipped: DD.loadoutPerkEquipped,
          locked: !DD.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: sD("pe", DD.loadoutPerkId),
          onSelect: () => {
            FD.select(DD.loadoutPerkId)
          }
        }, DD.loadoutPerkId)))
      });
      const UD = sJ(kD, JD.slot);
      return (0, ID.jsx)("div", {
        className: "BoardTiles",
        children: UD.loadoutSlotOptions.map((DD => (0, ID.jsx)(aJ, {
          icon: DD.loadoutOptionIcon,
          name: DD.loadoutOptionName,
          selected: JD.selectedId === DD.loadoutOptionId,
          equipped: UD.loadoutSlotEquippedId === DD.loadoutOptionId,
          locked: 0 === DD.loadoutOptionOwnedTier,
          ownedTier: DD.loadoutOptionOwnedTier,
          tiers: DD.loadoutOptionTiers.length,
          buttonRef: sD("pe", DD.loadoutOptionId),
          onSelect: () => {
            FD.select(DD.loadoutOptionId)
          }
        }, DD.loadoutOptionId)))
      })
    }

    function HJ(DD) {
      let {
        loadout: JD
      } = DD;
      return (0, ID.jsx)(YD, {
        coins: JD.loadoutCoins,
        children: JD.loadoutHeldParts.filter((DD => DD.loadoutHeldPartAmount > 0)).map((DD => (0, ID.jsx)(TD, {
          itemName: DD.loadoutHeldPartItem,
          amount: DD.loadoutHeldPartAmount
        }, DD.loadoutHeldPartCurrency)))
      })
    }

    function oJ(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, zD.i)(eJ, JD.getSnapshot()),
        {
          t: kD
        } = (0, jD.I)();
      if (null === FD.loadout) return null;
      const sD = FD.notice;
      return (0, ID.jsx)(cJ, {
        view: FD,
        onDismiss: JD.dismiss,
        children: (0, ID.jsxs)(ZD, {
          open: FD.open,
          onDismiss: JD.dismiss,
          title: kD(`${cD}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, ID.jsx)(HJ, {
            loadout: FD.loadout
          }),
          statusRefused: null === sD || void 0 === sD ? void 0 : sD.loadoutNoticeRefused,
          status: (0, ID.jsxs)(ID.Fragment, {
            children: [(0, ID.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: kD(`${cD}:loadoutRadioBadge`)
            }), null !== sD && kD(`${cD}:${sD.loadoutNoticeKey}`, {
              name: sD.loadoutNoticeName,
              tier: (0, AD.O)(sD.loadoutNoticeTier),
              max: String(FD.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, ID.jsx)(MJ, {
            view: FD,
            controller: JD
          }), (0, ID.jsx)(RJ, {
            view: FD,
            controller: JD
          }), (0, ID.jsx)(YJ, {
            view: FD,
            controller: JD
          })]
        })
      })
    }

    function gJ(DD, JD, FD) {
      const kD = DD.locatorEntries.find((DD => DD.locatorEntryId === FD));
      if (!kD) return null;
      const sD = kD.locatorEntryName;
      if ("locatorDisarm" === JD) return kD.locatorEntryArmed ? {
        board: vJ(DD, null),
        notice: PJ("locatorNoticeDisarmed", sD)
      } : null;
      if ("locatorArm" === JD) return kD.locatorEntryOwned && !kD.locatorEntryArmed ? {
        board: vJ(DD, FD),
        notice: PJ("locatorNoticeArmed", sD)
      } : null;
      if (kD.locatorEntryOwned || DD.locatorCoins < kD.locatorEntryPrice) return null;
      const UD = vJ({
        ...DD,
        locatorCoins: DD.locatorCoins - kD.locatorEntryPrice
      }, FD);
      return {
        board: {
          ...UD,
          locatorEntries: UD.locatorEntries.map((DD => DD.locatorEntryId === FD ? {
            ...DD,
            locatorEntryOwned: !0
          } : DD))
        },
        notice: PJ("locatorNoticeBought", sD)
      }
    }

    function vJ(DD, JD) {
      return {
        ...DD,
        locatorEntries: DD.locatorEntries.map((DD => {
          const FD = DD.locatorEntryId === JD;
          return DD.locatorEntryArmed === FD ? DD : {
            ...DD,
            locatorEntryArmed: FD
          }
        }))
      }
    }

    function PJ(DD, JD) {
      return {
        locatorNoticeKey: DD,
        locatorNoticeRefused: !1,
        locatorNoticeName: JD
      }
    }
    const lJ = "containmentLocatorView";
    class OJ extends JJ {
      constructor(DD, JD, FD, kD) {
        super(DD, JD, FD, kD, ((DD, JD) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: DD,
            locatorAnomalyId: JD
          }
        })), gJ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(DD) {
        return DD.locatorMessageOpens
      }
      messageNotice(DD) {
        return DD.locatorNotice
      }
      openingSelection(DD) {
        var JD;
        const FD = DD.locatorEntries;
        return (null !== (JD = FD.find((DD => DD.locatorEntryArmed))) && void 0 !== JD ? JD : FD[0]).locatorEntryId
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
    const QJ = {
        locatorContained: `${cD}:locatorFlavourContained`,
        locatorEncountered: `${cD}:locatorFlavourEncountered`,
        locatorUnseen: `${cD}:locatorFlavourUnseen`
      },
      XJ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${cD}:locatorAttunedNormal`,
        codexHardOnly: `${cD}:locatorAttunedHard`
      };

    function wJ() {
      return (0, ID.jsx)(ID.Fragment, {
        children: Array.from({
          length: 5
        }, ((DD, JD) => (0, ID.jsx)("span", {
          className: "LocatorFly",
          children: (0, ID.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, JD)))
      })
    }

    function WJ(DD) {
      let {
        entry: JD
      } = DD;
      const {
        t: FD
      } = (0, jD.I)();
      return JD.locatorEntryArmed ? (0, ID.jsx)("span", {
        className: "BoardBadge Armed",
        children: FD(`${cD}:locatorArmedBadge`)
      }) : JD.locatorEntryOwned ? (0, ID.jsx)("span", {
        className: "BoardBadge",
        children: FD(`${cD}:locatorOwnedBadge`)
      }) : null
    }

    function AJ(DD) {
      let {
        entry: JD,
        coins: FD,
        inTile: kD = !1
      } = DD;
      return (0, ID.jsx)(TD, {
        itemName: CD,
        amount: JD.locatorEntryPrice,
        held: FD,
        inTile: kD
      })
    }

    function DF(DD) {
      let {
        view: JD,
        controller: FD,
        entry: kD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), UD = kD.locatorEntryId, xD = JD.locators.locatorEntries.find((DD => DD.locatorEntryArmed && DD !== kD));
      return (0, ID.jsxs)("div", {
        className: "BoardActions",
        children: [kD.locatorEntryArmed && (0, ID.jsx)(yD.X, {
          disabled: JD.pending,
          onClick: () => {
            FD.act("locatorDisarm", UD)
          },
          children: sD(`${cD}:locatorDisarm`)
        }), kD.locatorEntryOwned && !kD.locatorEntryArmed && (0, ID.jsx)(yD.h, {
          disabled: JD.pending,
          onClick: () => {
            FD.act("locatorArm", UD)
          },
          children: sD(`${cD}:locatorArm`)
        }), !kD.locatorEntryOwned && (0, ID.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, ID.jsx)(AJ, {
            entry: kD,
            coins: JD.locators.locatorCoins
          }), (0, ID.jsx)(yD.q, {
            disabled: JD.locators.locatorCoins < kD.locatorEntryPrice || JD.pending,
            onClick: () => {
              FD.act("locatorBuy", UD)
            },
            children: sD(`${cD}:locatorBuy`)
          })]
        }), xD && !kD.locatorEntryArmed && (0, ID.jsx)("span", {
          className: "BoardHint",
          children: sD(`${cD}:locatorReplacesHint`, {
            name: xD.locatorEntryName
          })
        })]
      })
    }

    function JF(DD) {
      let {
        entry: JD
      } = DD;
      return "locatorUnseen" === JD.locatorEntryStanding ? (0, ID.jsx)(VD, {
        itemName: "Compass"
      }) : (0, ID.jsx)(bD, {
        anomalyId: JD.locatorEntryId,
        caught: "locatorContained" === JD.locatorEntryStanding
      })
    }

    function FF(DD) {
      let {
        view: JD,
        controller: FD,
        entry: kD
      } = DD;
      const {
        t: sD
      } = (0, jD.I)(), UD = XJ[kD.locatorEntryDifficulty];
      return (0, ID.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, ID.jsxs)("div", {
          className: pD()("LocatorLabel", {
            Armed: kD.locatorEntryArmed
          }),
          children: [(0, ID.jsx)(ED, {
            icon: (0, ID.jsx)(JF, {
              entry: kD
            }),
            name: sD(`${cD}:locatorName`, {
              name: kD.locatorEntryName
            }),
            children: (0, ID.jsx)(WJ, {
              entry: kD
            })
          }), (0, ID.jsx)("p", {
            className: "BoardDescription",
            children: sD(kD.locatorEntryArmed ? `${cD}:locatorFlavourArmed` : QJ[kD.locatorEntryStanding])
          }), null !== UD && (0, ID.jsx)("p", {
            className: "LocatorAttuned",
            children: sD(UD)
          }), (0, ID.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: sD(`${cD}:locatorUsage`)
          })]
        }), (0, ID.jsx)(DF, {
          view: JD,
          controller: FD,
          entry: kD
        })]
      })
    }

    function kF(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, zD.i)(lJ, JD.getSnapshot()),
        {
          t: kD
        } = (0, jD.I)(),
        sD = FD.locators;
      if (null === sD) return null;
      const UD = sD.locatorEntries.find((DD => DD.locatorEntryId === FD.selectedId)),
        xD = FD.notice;
      return (0, ID.jsxs)(ZD, {
        open: FD.open,
        onDismiss: JD.dismiss,
        title: kD(`${cD}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, ID.jsx)(wJ, {}),
        headerExtra: (0, ID.jsx)(YD, {
          coins: sD.locatorCoins
        }),
        statusRefused: null === xD || void 0 === xD ? void 0 : xD.locatorNoticeRefused,
        status: (0, ID.jsxs)(ID.Fragment, {
          children: [(0, ID.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: kD(`${cD}:locatorKeeperName`)
          }), null !== xD && kD(`${cD}:${xD.locatorNoticeKey}`, {
            name: xD.locatorNoticeName
          })]
        }),
        children: [(0, ID.jsx)("div", {
          className: "BoardTiles",
          children: sD.locatorEntries.map((DD => (0, ID.jsxs)(KD, {
            icon: (0, ID.jsx)(JF, {
              entry: DD
            }),
            name: DD.locatorEntryName,
            selected: DD === UD,
            locked: !1,
            className: pD()("LocatorTag", {
              Armed: DD.locatorEntryArmed
            }),
            onSelect: () => {
              JD.select(DD.locatorEntryId)
            },
            children: [(0, ID.jsx)(WJ, {
              entry: DD
            }), !DD.locatorEntryOwned && (0, ID.jsx)(AJ, {
              entry: DD,
              coins: sD.locatorCoins,
              inTile: !0
            })]
          }, DD.locatorEntryId)))
        }), (0, ID.jsx)(FF, {
          view: FD,
          controller: JD,
          entry: UD
        })]
      })
    }

    function sF(DD) {
      let {
        loadout: JD,
        codex: FD,
        locator: kD
      } = DD;
      return (0, ID.jsxs)(ID.Fragment, {
        children: [(0, ID.jsx)(oJ, {
          controller: JD
        }), (0, ID.jsx)(WD, {
          controller: FD
        }), (0, ID.jsx)(kF, {
          controller: kD
        })]
      })
    }
    var UF = FD(46533);
    class xF {
      constructor(DD) {
        this.sendMessageToServer = DD, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(DD, JD) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, JD(), this.notify()
        }), UF.d), this.sendMessageToServer(DD), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }
    var dF = FD(66641);
    const uF = new Map([
      ["npc_general", rJ],
      ["npc_tentacle_guy", dF]
    ]);

    function pF(DD) {
      const JD = uF.get(DD);
      if (void 0 === JD) return null;
      const FD = document.createElement("img");
      return FD.src = JD, FD.alt = "", FD.draggable = !1, FD.style.imageRendering = "pixelated", FD
    }
    const zF = function() {
      let DD, JD = !1,
        FD = null,
        uD = null;
      const pD = [],
        zD = DD => {
          for (const JD of pD) JD !== DD && JD.close();
          (0, dD.B)()
        },
        jD = DD => {
          DD && (0, dD.m)()
        },
        tD = new xF((JD => {
          DD.sendMessageToServer(JD.messageType, JD.data)
        })),
        eD = new yJ((DD => {
          xD.h.zj(eJ, DD, !0)
        }), zD, jD, tD),
        yD = new aD((DD => {
          xD.h.zj(ND, DD, !0)
        }), zD, jD),
        hD = new OJ((DD => {
          xD.h.zj(lJ, DD, !0)
        }), zD, jD, tD);
      pD.push(eD, yD, hD);
      return {
        onCreate: JD => {
          DD = JD, FD = (0, dD.M)(null, {
            content: (0, kD.createElement)(sF, {
              loadout: eD,
              codex: yD,
              locator: hD
            }),
            onClose: () => {
              for (const DD of pD) DD.close()
            }
          }), uD = (0, UD.i)(pF)
        },
        onReceivedMessageFromServer: (DD, JD) => {
          "containmentLoadout" === DD ? eD.mj(JD) : "containmentLoadoutClose" === DD ? eD.isOpen() && (eD.close(), (0, dD.k)()) : "containmentCodex" === DD ? yD.mj(JD) : "containmentLocator" === DD && hD.mj(JD)
        },
        Yj: () => {
          JD || sD.e.get("loadingOverlayVisible") || (JD = !0, DD.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var DD, JD;
          null === (DD = FD) || void 0 === DD || DD(), FD = null, null === (JD = uD) || void 0 === JD || JD(), uD = null;
          for (const FD of pD) FD.dispose();
          tD.dispose()
        }
      }
    }
  },
  38221: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => cD,
      C: () => ED,
      G: () => YD,
      I: () => MD,
      L: () => KD,
      M: () => ND,
      d: () => uD,
      e: () => VD,
      i: () => dD,
      l: () => mD,
      o: () => CD,
      r: () => nD,
      u: () => iD,
      w: () => TD
    });
    var kD = FD(27);
    const sD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dD = UD.filter((DD => "docsButton" !== DD)),
      uD = xD.filter((DD => "aiHelperButton" !== DD)),
      pD = "codeEditorTutorials",
      zD = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let tD = null,
      eD = null;
    const yD = new Set,
      hD = new Set;
    let rD = null;
    const GD = new Set,
      BD = new Set;

    function LD() {
      BD.forEach((DD => {
        DD()
      }))
    }

    function SD() {
      if (!tD) {
        const DD = kD.h.getItem(pD);
        tD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return tD
    }

    function fD(DD) {
      const JD = SD();
      JD[DD] || (tD = {
        ...JD,
        [DD]: !0
      }, kD.h.setItem(pD, tD))
    }

    function nD(DD) {
      return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
    }

    function qD(DD) {
      return ("worldCodeButton" !== DD || !SD().worldCodeIntroShown) && !GD.has(DD)
    }

    function ID(DD) {
      var JD;
      return (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD ? rD.stepsDone : yD
    }

    function cD(DD, JD) {
      if (! function(DD) {
          return rD ? rD.name === DD : "welcome" === DD
        }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
      if (rD) return !0;
      const FD = zD[JD];
      return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
    }

    function CD(DD) {
      var JD;
      return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
    }

    function ZD(DD) {
      var JD;
      fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
    }

    function VD(DD) {
      const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
      if (!JD) return;
      ID(JD).add(DD);
      const FD = zD[DD];
      FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
    }

    function bD(DD, JD) {
      const FD = nD(DD),
        kD = ID(DD);
      for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
        if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
      return null
    }

    function TD(DD, JD) {
      return null !== bD(DD, JD)
    }

    function iD(DD, JD) {
      const FD = bD(DD, JD);
      FD && (ID(DD).delete(FD), LD())
    }

    function mD(DD) {
      ZD(DD), "welcome" === DD && nD("welcome").forEach((DD => {
        const JD = zD[DD];
        JD && fD(JD)
      })), LD()
    }

    function KD(DD) {
      rD = {
        name: DD,
        stepsDone: new Set
      }, LD()
    }

    function ED() {
      (rD || 0 !== yD.size || 0 !== hD.size) && (rD = null, yD.clear(), hD.clear(), LD())
    }

    function YD(DD, JD) {
      const FD = JD ? DD : eD === DD ? null : eD;
      FD !== eD && (eD = FD, LD())
    }

    function MD(DD, JD) {
      GD.has(DD) === JD && (JD ? GD.delete(DD) : GD.add(DD), LD())
    }

    function ND(DD) {
      return BD.add(DD), () => {
        BD.delete(DD)
      }
    }
  },
  66513: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66515: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66520: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66525: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66534: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66542: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66550: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66557: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66563: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66566: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66572: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66575: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66579: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66584: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66590: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66597: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66602: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66611: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66615: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66620: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66625: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66631: (DD, JD, FD) => {
    DD.exports = FD.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66641: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);