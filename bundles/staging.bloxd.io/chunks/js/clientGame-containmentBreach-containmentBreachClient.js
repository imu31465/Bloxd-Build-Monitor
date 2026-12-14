export const id = 18;
export const ids = [18];
export const modules = {
  38433: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => qY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(1418);

    function qY(YY) {
      let {
        owned: QY,
        total: bY
      } = YY;
      return bY <= 1 ? null : (0, vY.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: bY
        }, ((YY, bY) => (0, vY.jsx)("span", {
          className: HY()("TierPip", {
            Filled: bY < QY
          })
        }, bY)))
      })
    }
  },
  37987: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => PY,
      g: () => LY,
      k: () => mY,
      m: () => oY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(1794),
      VY = bY(1900),
      yY = bY(1792),
      pY = bY(1598),
      ZY = bY(1517),
      fY = bY(37989),
      CY = bY(1418);

    function oY(YY) {
      const [QY, bY] = (0, vY.useState)((() => (0, fY.o)(YY)));
      return (0, vY.useEffect)((() => (bY((0, fY.o)(YY)), (0, fY.L)((() => {
        bY((0, fY.o)(YY))
      })))), [YY]), QY
    }

    function FY(YY, QY) {
      "function" === typeof YY ? YY(QY) : YY && (YY.current = QY)
    }

    function xY(YY) {
      let {
        tutorial: QY,
        step: bY,
        enabled: lY = !0
      } = YY;
      const HY = oY(QY);
      return lY && HY === bY
    }

    function KY(YY, QY) {
      const bY = (0, fY.s)(YY),
        lY = bY.indexOf(QY);
      return !bY.slice(lY + 1).some((QY => (0, fY.y)(YY, QY)))
    }

    function eY(YY, QY, bY, lY) {
      let {
        tutorial: HY,
        step: vY,
        waitForClick: qY = !1,
        onPrevious: BY
      } = YY;
      const VY = QY && (0, fY.x)(HY, vY),
        yY = QY && !KY(HY, vY),
        ZY = qY ? lY : bY;
      let CY = null;
      VY ? CY = () => {
        null === BY || void 0 === BY || BY(), (0, fY.v)(HY, vY)
      } : yY && (CY = () => {
        (0, fY.k)(HY)
      }), (0, pY.s)("popup", null !== ZY && void 0 !== ZY ? ZY : bY, CY, QY && null !== ZY, null, VY ? void 0 : "controller:menusSkipTutorial")
    }

    function DY(YY) {
      let {
        tutorial: QY,
        step: bY,
        text: lY,
        waitForClick: HY = !1,
        onPrevious: vY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), BY = KY(QY, bY);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialStepText",
          children: lY
        }), (0, CY.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, fY.x)(QY, bY) && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vY || void 0 === vY || vY(), (0, fY.v)(QY, bY)
            },
            children: qY("tutorial:back")
          }), !HY && (0, CY.jsx)(VY.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.h)(bY)
            },
            padDefaultFocus: !0,
            children: qY(BY ? "tutorial:done" : "tutorial:next")
          }), !BY && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.k)(QY)
            },
            children: qY("tutorial:skip")
          })]
        })]
      })
    }
    const GY = 6;

    function AY(YY) {
      let {
        rect: QY,
        margin: bY
      } = YY;
      const lY = Math.max(0, QY.top - bY),
        HY = QY.bottom + bY,
        vY = Math.max(0, QY.left - bY),
        qY = QY.right + bY;
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HY,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: 0,
            width: vY,
            height: HY - lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: qY,
            right: 0,
            height: HY - lY
          }
        })]
      })
    }

    function LY(YY) {
      let {
        target: QY,
        placement: bY,
        boxRef: lY,
        className: VY,
        spotlight: pY = !0,
        spotlightMargin: ZY = GY,
        children: fY
      } = YY;
      const {
        getArrowProps: oY,
        getTooltipProps: FY,
        setTooltipRef: xY,
        setTriggerRef: KY,
        update: eY
      } = (0, BY.e)({
        placement: bY,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ZY]
      });
      (0, vY.useLayoutEffect)((() => {
        KY(QY)
      }), [QY, KY]);
      const DY = function(YY, QY) {
        const [bY, lY] = (0, vY.useState)(null);
        return (0, vY.useEffect)((() => {
          if (!QY || !YY) return void lY(null);
          let bY = 0,
            HY = null;
          const vY = () => {
            const QY = YY.getBoundingClientRect();
            HY && QY.left === HY.left && QY.top === HY.top && QY.width === HY.width && QY.height === HY.height || (HY = QY, lY(QY)), bY = requestAnimationFrame(vY)
          };
          return vY(), () => {
            cancelAnimationFrame(bY)
          }
        }), [YY, QY]), bY
      }(QY, pY);
      (0, vY.useEffect)((() => {
        null === eY || void 0 === eY || eY()
      }), [DY, eY]), (0, vY.useEffect)((() => {
        if (pY || !QY || !eY) return;
        const YY = new ResizeObserver((() => {
          eY()
        }));
        return YY.observe(QY), QY.parentElement && YY.observe(QY.parentElement), () => {
          YY.disconnect()
        }
      }), [QY, pY, eY]), (0, vY.useEffect)((() => {
        pY && (null === QY || void 0 === QY || QY.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [QY, pY]);
      const LY = (0, vY.useCallback)((YY => {
        xY(YY), lY && (lY.current = YY)
      }), [xY, lY]);
      return (0, qY.createPortal)((0, CY.jsxs)(CY.Fragment, {
        children: [DY && (0, CY.jsx)(AY, {
          rect: DY,
          margin: ZY
        }), (0, CY.jsxs)("div", {
          ref: LY,
          ...FY({
            className: HY()("tooltip-container SmallTextLight TutorialStep", VY)
          }),
          children: [fY, (0, CY.jsx)("div", {
            ...oY({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yY.j)())
    }
    const mY = (0, vY.forwardRef)((function(YY, QY) {
      let {
        placement: bY = "right",
        children: lY,
        ...HY
      } = YY;
      const qY = xY(HY),
        BY = (0, vY.useRef)(null),
        VY = (0, vY.useRef)(null);
      eY(HY, qY, BY, VY);
      const [yY, pY] = (0, vY.useState)(null), ZY = lY.ref, fY = (0, vY.useCallback)((YY => {
        VY.current = YY, pY(YY), FY(QY, YY), FY(ZY, YY)
      }), [QY, ZY]);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, vY.cloneElement)(lY, {
          ref: fY
        }), qY && (0, CY.jsx)(LY, {
          target: yY,
          placement: bY,
          boxRef: BY,
          children: (0, CY.jsx)(DY, {
            ...HY
          })
        })]
      })
    }));

    function PY(YY) {
      const QY = xY(YY),
        bY = (0, vY.useRef)(null);
      return eY(YY, QY, bY, null), QY ? (0, qY.createPortal)((0, CY.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CY.jsx)("div", {
          ref: bY,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CY.jsx)(DY, {
            ...YY
          })
        })
      }), (0, yY.j)()) : null
    }
  },
  65939: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => lY
    });
    class lY {
      constructor(YY, QY, bY) {
        this.Rp = YY, this.beforeOpen = QY, this.afterClose = bY, this.open = !1, this.Sf = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Sf && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(YY) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(YY)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Sf = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Sf || (this.snapshot = this.buildSnapshot(), this.Rp(this.snapshot))
      }
    }
  },
  65799: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => pb
    });
    var lY = bY(64);
    var HY = bY(16),
      vY = bY(2670),
      qY = bY(18),
      BY = bY(4196),
      VY = bY(1391),
      yY = bY.n(VY),
      pY = bY(1897),
      ZY = bY(1517),
      fY = bY(6682),
      CY = bY(1921),
      oY = bY(1900),
      FY = bY(2676),
      xY = bY(1792),
      KY = bY(2503),
      eY = bY(2596),
      DY = bY(139);
    const GY = bY(65805),
      AY = Object.fromEntries(GY.keys().map((YY => [YY.replace(/^\.\/(.*)\.webp$/, "$1"), GY(YY)]))),
      LY = new Set;

    function mY(YY, QY) {
      const bY = QY ? YY : `${YY}-uncaught`,
        lY = (0, DY.e)(AY, bY);
      return void 0 !== lY || LY.has(bY) || (LY.add(bY), console.warn(`Containment Breach has no mugshot ${bY}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), lY
    }
    var PY = bY(1418);
    const rY = "containmentBreach",
      jY = "Gold Coin";

    function cY(YY) {
      let {
        open: QY,
        onDismiss: bY,
        title: lY,
        className: HY,
        decor: vY,
        headerExtra: qY,
        status: BY,
        statusRefused: VY = !1,
        children: pY
      } = YY;
      const ZY = `${HY}Title`;
      return (0, PY.jsx)(fY.c, {
        show: QY,
        close: bY,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, PY.jsxs)("section", {
          className: yY()("ContainmentBoardPanel", HY),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ZY,
          children: [vY && (0, PY.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: vY
          }), (0, PY.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, PY.jsx)("h2", {
              id: ZY,
              className: "VisuallyHidden",
              children: lY
            }), qY, (0, PY.jsx)(oY.j, {
              onClick: bY
            })]
          }), (0, PY.jsx)("div", {
            className: "BoardBody",
            children: pY
          }), void 0 !== BY && (0, PY.jsx)("footer", {
            className: yY()("BoardStatus", {
              Refused: VY
            }),
            children: BY
          })]
        })
      })
    }

    function hY(YY) {
      let {
        itemName: QY
      } = YY;
      return (0, PY.jsx)(FY.d, {
        itemName: QY,
        amount: 0
      })
    }

    function wY(YY) {
      let {
        anomalyId: QY,
        caught: bY
      } = YY;
      const HY = (0, lY.useRef)(null);
      return (0, CY.d)(HY, !bY), (0, PY.jsx)("span", {
        ref: HY,
        className: yY()("BoardMugshot", {
          Uncaught: !bY
        }),
        children: (0, PY.jsx)("img", {
          src: mY(QY, bY),
          alt: "",
          draggable: !1
        })
      })
    }

    function dY(YY) {
      let {
        itemName: QY,
        amount: bY,
        held: lY,
        inTile: HY = !1
      } = YY;
      return (0, PY.jsx)(xY.g, {
        delayShow: 200,
        hoverOnly: HY,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, PY.jsx)(zY, {
          itemName: QY,
          amount: bY,
          held: lY
        }),
        children: (0, PY.jsxs)("span", {
          className: yY()("BoardChip", {
            Short: void 0 !== lY && lY < bY
          }),
          children: [(0, PY.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, PY.jsx)(hY, {
              itemName: QY
            })
          }), bY.toLocaleString()]
        })
      })
    }
    const gY = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function zY(YY) {
      var QY;
      let {
        itemName: bY,
        amount: lY,
        held: HY
      } = YY;
      const {
        t: vY
      } = (0, ZY.B)(), qY = (0, eY.h)("itemInfo", (YY => YY[bY])), {
        lore: BY,
        droppedBy: VY
      } = function(YY) {
        if ("string" !== typeof YY) return {
          lore: YY,
          droppedBy: null
        };
        const QY = gY.exec(YY);
        return null === QY ? {
          lore: YY,
          droppedBy: null
        } : {
          lore: "" === QY[1] ? void 0 : QY[1],
          droppedBy: QY[2]
        }
      }(null === qY || void 0 === qY ? void 0 : qY.description);
      return (0, PY.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, PY.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, PY.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, PY.jsx)(hY, {
              itemName: bY
            })
          }), (0, PY.jsx)(KY.b, {
            text: null !== (QY = null === qY || void 0 === qY ? void 0 : qY.displayName) && void 0 !== QY ? QY : bY,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== BY || null !== VY) && (0, PY.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== BY && (0, PY.jsx)(KY.b, {
            text: BY,
            className: "BoardChipTooltipDescription"
          }), null !== VY && (0, PY.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, PY.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: vY(`${rY}:chipDroppedBy`)
            }), VY]
          })]
        }), void 0 !== HY && (0, PY.jsxs)("div", {
          className: yY()("BoardChipTooltipHeld", {
            Short: HY < lY
          }),
          children: [(0, PY.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: vY(`${rY}:chipYouHave`)
          }), (0, PY.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, PY.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: HY.toLocaleString()
            }), ` / ${lY.toLocaleString()}`]
          }), (0, PY.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, PY.jsx)("span", {
              style: {
                width: (lY > 0 ? 100 * Math.min(1, HY / lY) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function iY(YY) {
      let {
        icon: QY,
        name: bY,
        selected: lY,
        locked: HY,
        className: vY,
        buttonRef: qY,
        onSelect: BY,
        children: VY
      } = YY;
      return (0, PY.jsxs)("button", {
        ref: qY,
        type: "button",
        className: yY()("BoardTile", vY, {
          Selected: lY,
          Locked: HY
        }),
        onClick: BY,
        children: [(0, PY.jsx)("span", {
          className: "BoardTileIcon",
          children: QY
        }), (0, PY.jsx)("span", {
          className: "BoardTileName",
          children: bY
        }), VY]
      })
    }

    function uY(YY) {
      let {
        icon: QY,
        name: bY,
        children: lY
      } = YY;
      return (0, PY.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, PY.jsx)("span", {
          className: "BoardDetailIcon",
          children: QY
        }), (0, PY.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, PY.jsx)("h3", {
            children: bY
          }), (0, PY.jsx)("span", {
            className: "BoardDetailStatus",
            children: lY
          })]
        })]
      })
    }

    function OY(YY) {
      let {
        coins: QY,
        children: bY
      } = YY;
      return (0, PY.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, PY.jsx)(dY, {
          itemName: jY,
          amount: QY
        }), bY]
      })
    }
    var WY = bY(65939);
    const tY = "containmentCodexView";
    class EY extends WY.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = YY => {
          this.selectedId = YY, this.emit()
        }
      }
      eZ(YY) {
        this.entries = YY.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const UY = {
        codexAnyDifficulty: `${rY}:codexNeedsAny`,
        codexNormalOnly: `${rY}:codexNeedsNormal`,
        codexHardOnly: `${rY}:codexNeedsHard`
      },
      NY = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      IY = {
        codexContained: `${rY}:codexContainedBadge`,
        codexEncountered: `${rY}:codexEncounteredBadge`,
        codexUnidentified: `${rY}:codexUnidentifiedBadge`
      },
      sY = ["94%", "81%", "88%", "46%", "72%"];

    function nY(YY) {
      let {
        entry: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)();
      return (0, PY.jsx)("span", {
        className: yY()("BoardBadge", NY[QY.codexEntryState]),
        children: bY(IY[QY.codexEntryState])
      })
    }

    function MY(YY) {
      const {
        t: QY
      } = (0, ZY.B)();
      return "codexUnidentified" === YY.codexEntryState ? QY(`${rY}:codexUnidentifiedName`) : YY.codexEntryName
    }

    function aY(YY) {
      let {
        entry: QY
      } = YY;
      return "codexUnidentified" === QY.codexEntryState ? (0, PY.jsx)(hY, {
        itemName: "Book"
      }) : (0, PY.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, PY.jsx)(wY, {
          anomalyId: QY.codexEntryId,
          caught: "codexContained" === QY.codexEntryState
        }), (0, PY.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function XY(YY) {
      let {
        entry: QY,
        selected: bY,
        onSelect: lY
      } = YY;
      const HY = "codexUnidentified" === QY.codexEntryState;
      return (0, PY.jsxs)(iY, {
        icon: (0, PY.jsx)(aY, {
          entry: QY
        }),
        name: MY(QY),
        selected: bY,
        locked: HY,
        className: yY()("CodexFolder", NY[QY.codexEntryState]),
        onSelect: () => {
          lY(QY.codexEntryId)
        },
        children: [!HY && (0, PY.jsx)(nY, {
          entry: QY
        }), HY && (0, PY.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function TY(YY) {
      let {
        count: QY
      } = YY;
      const bY = [];
      for (let lY = Math.min(QY, 25); lY > 0; lY -= 5) bY.push(Math.min(lY, 5));
      return (0, PY.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: bY.map(((YY, QY) => (0, PY.jsx)("span", {
          className: yY()("CodexTallyGroup", {
            Gate: 5 === YY
          }),
          children: Array.from({
            length: Math.min(YY, 4)
          }, ((YY, QY) => (0, PY.jsx)("span", {
            className: "CodexTallyMark"
          }, QY)))
        }, QY)))
      })
    }

    function RY(YY) {
      let {
        contained: QY,
        total: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return (0, PY.jsxs)("div", {
        className: "CodexProgress",
        children: [lY(`${rY}:codexProgress`, {
          contained: String(QY),
          total: String(bY)
        }), (0, PY.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, PY.jsx)("span", {
            style: {
              width: QY / bY * 100 + "%"
            }
          })
        })]
      })
    }

    function SY(YY) {
      let {
        entry: QY,
        fileNumber: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)(), HY = "codexContained" === QY.codexEntryState;
      return (0, PY.jsx)("section", {
        className: "BoardDetail",
        children: (0, PY.jsxs)("article", {
          className: yY()("CodexDossier", NY[QY.codexEntryState]),
          children: [(0, PY.jsx)("span", {
            className: "CodexFileNumber",
            children: lY(`${rY}:codexFileNumber`, {
              number: String(bY).padStart(3, "0")
            })
          }), (0, PY.jsx)(uY, {
            icon: (0, PY.jsx)(aY, {
              entry: QY
            }),
            name: MY(QY),
            children: (0, PY.jsx)(nY, {
              entry: QY
            })
          }), HY && (0, PY.jsxs)(PY.Fragment, {
            children: [(0, PY.jsx)("p", {
              className: "BoardDescription",
              children: QY.codexEntryLore
            }), (0, PY.jsxs)("p", {
              className: "CodexTally",
              children: [lY(`${rY}:codexContainments`, {
                count: String(QY.codexEntryContainedCount)
              }), (0, PY.jsx)(TY, {
                count: QY.codexEntryContainedCount
              })]
            }), (0, PY.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: lY(`${rY}:codexContainedBadge`)
            })]
          }), !HY && (0, PY.jsxs)(PY.Fragment, {
            children: [(0, PY.jsxs)("div", {
              className: "CodexRedaction",
              children: [sY.map((YY => (0, PY.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: YY
                }
              }, YY))), (0, PY.jsx)("p", {
                className: "CodexRedacted",
                children: lY(`${rY}:codexRedacted`)
              })]
            }), "" !== QY.codexEntryHint && (0, PY.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, PY.jsx)("h4", {
                children: lY(`${rY}:codexHintLabel`)
              }), (0, PY.jsx)("p", {
                children: QY.codexEntryHint
              })]
            }), (0, PY.jsx)("p", {
              className: "CodexClearance",
              children: lY(UY[QY.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function JY(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, pY.f)(tY, QY.getSnapshot()),
        {
          t: lY
        } = (0, ZY.B)();
      if (0 === bY.entries.length) return null;
      const HY = bY.entries.find((YY => YY.codexEntryId === bY.selectedId)),
        vY = bY.entries.filter((YY => "codexContained" === YY.codexEntryState)).length,
        qY = bY.entries.map((YY => YY.codexEntryId)).sort().indexOf(HY.codexEntryId) + 1;
      return (0, PY.jsxs)(cY, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY(`${rY}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, PY.jsx)(RY, {
          contained: vY,
          total: bY.entries.length
        }),
        children: [(0, PY.jsx)("div", {
          className: "BoardTiles",
          children: bY.entries.map((YY => (0, PY.jsx)(XY, {
            entry: YY,
            selected: YY === HY,
            onSelect: QY.select
          }, YY.codexEntryId)))
        }), (0, PY.jsx)(SY, {
          entry: HY,
          fileNumber: qY
        })]
      })
    }
    var kY = bY(446),
      YQ = bY(38433);
    class QQ extends WY.d {
      constructor(YY, QY, bY, lY, HY, vY) {
        super(YY, QY, bY), this.requests = lY, this.toRequest = HY, this.predict = vY, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = YY => {
          this.selectedId = YY, this.emit()
        }, this.act = (YY, QY) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(YY, QY), this.rollBack)) return;
          const bY = this.predict(this.board, YY, QY);
          null !== bY && (this.board = bY.board, this.notice = bY.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = lY.subscribe((() => {
          this.emit()
        }))
      }
      eZ(YY) {
        const QY = this.messageOpens(YY);
        if (QY && this.open) return this.board === this.confirmed && (this.board = YY), this.confirmed = YY, void this.emit();
        this.board = YY, this.confirmed = YY;
        const bY = this.requests.settle();
        if (QY) return this.notice = null, this.selectedId = this.openingSelection(YY), void this.show();
        const lY = this.messageNotice(YY);
        (null !== lY || bY) && (this.notice = lY), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function bQ(YY, QY) {
      return YY.loadoutCoins >= QY.loadoutCostCoins && QY.loadoutCostParts.every((QY => function(YY, QY) {
        return lQ(YY, QY).loadoutHeldPartAmount
      }(YY, QY.loadoutPartCurrency) >= QY.loadoutPartAmount))
    }

    function lQ(YY, QY) {
      return YY.loadoutHeldParts.find((YY => YY.loadoutHeldPartCurrency === QY))
    }

    function HQ(YY, QY) {
      return YY.loadoutSlots.find((YY => YY.loadoutSlotKind === QY))
    }

    function vQ(YY) {
      return YY.loadoutPerks.filter((YY => YY.loadoutPerkEquipped)).length >= YY.loadoutMaxPerks
    }

    function qQ(YY, QY, bY) {
      for (const HY of YY.loadoutSlots) {
        const lY = HY.loadoutSlotOptions.find((YY => YY.loadoutOptionId === bY));
        if (lY) return "loadoutArmour" === HY.loadoutSlotKind ? VQ(YY, HY, lY, QY) : BQ(YY, HY, lY, QY)
      }
      const lY = YY.loadoutPerks.find((YY => YY.loadoutPerkId === bY));
      return lY ? function(YY, QY, bY) {
        const lY = QY.loadoutPerkOwned,
          HY = QY.loadoutPerkEquipped,
          vY = QY.loadoutPerkName,
          qY = vQ(YY);
        if ("loadoutUnlock" === bY) {
          if (lY || !bQ(YY, QY.loadoutPerkCost)) return null;
          const bY = {
            ...QY,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !qY
          };
          return {
            board: pQ(ZQ(YY, QY.loadoutPerkCost), bY),
            notice: fQ(qY ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", vY)
          }
        }
        if ("loadoutUpgrade" === bY || !lY || "loadoutEquip" === bY === HY || !HY && qY) return null;
        return {
          board: pQ(YY, {
            ...QY,
            loadoutPerkEquipped: !HY
          }),
          notice: fQ(HY ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", vY)
        }
      }(YY, lY, QY) : null
    }

    function BQ(YY, QY, bY, lY) {
      const HY = bY.loadoutOptionOwnedTier,
        vY = bY.loadoutOptionName;
      if ("loadoutEquip" === lY) return 0 === HY ? null : {
        board: yQ(YY, QY, bY.loadoutOptionId, null),
        notice: fQ("loadoutNoticeEquipped", vY)
      };
      const qY = "loadoutUnlock" === lY;
      if (qY && 0 !== HY || "loadoutUpgrade" === lY && (0 === HY || HY >= bY.loadoutOptionTiers.length) || "loadoutUnequip" === lY) return null;
      const BY = bY.loadoutOptionTiers[HY].loadoutTierCost;
      if (!bQ(YY, BY)) return null;
      const VY = {
          ...bY,
          loadoutOptionOwnedTier: HY + 1
        },
        yY = qY ? bY.loadoutOptionId : QY.loadoutSlotEquippedId;
      return {
        board: yQ(ZQ(YY, BY), QY, yY, VY),
        notice: qY ? fQ("loadoutNoticeUnlocked", vY) : fQ("loadoutNoticeUpgraded", vY, HY + 1)
      }
    }

    function VQ(YY, QY, bY, lY) {
      const HY = bY.loadoutOptionOwnedTier > 0,
        vY = bY.loadoutOptionName;
      if ("loadoutEquip" === lY && HY) return {
        board: yQ(YY, QY, bY.loadoutOptionId, null),
        notice: fQ("loadoutNoticeEquipped", vY)
      };
      const qY = bY.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== lY || HY || !bQ(YY, qY) ? null : {
        board: yQ(ZQ(YY, qY), QY, bY.loadoutOptionId, {
          ...bY,
          loadoutOptionOwnedTier: 1
        }),
        notice: fQ("loadoutNoticeUnlocked", vY)
      }
    }

    function yQ(YY, QY, bY, lY) {
      const HY = {
        ...QY,
        loadoutSlotEquippedId: bY,
        loadoutSlotOptions: QY.loadoutSlotOptions.map((YY => null !== lY && YY.loadoutOptionId === lY.loadoutOptionId ? lY : YY))
      };
      return {
        ...YY,
        loadoutSlots: YY.loadoutSlots.map((YY => YY === QY ? HY : YY))
      }
    }

    function pQ(YY, QY) {
      return {
        ...YY,
        loadoutPerks: YY.loadoutPerks.map((YY => YY.loadoutPerkId === QY.loadoutPerkId ? QY : YY))
      }
    }

    function ZQ(YY, QY) {
      return {
        ...YY,
        loadoutCoins: YY.loadoutCoins - QY.loadoutCostCoins,
        loadoutHeldParts: YY.loadoutHeldParts.map((YY => {
          const bY = QY.loadoutCostParts.find((QY => QY.loadoutPartCurrency === YY.loadoutHeldPartCurrency));
          return bY ? {
            ...YY,
            loadoutHeldPartAmount: YY.loadoutHeldPartAmount - bY.loadoutPartAmount
          } : YY
        }))
      }
    }

    function fQ(YY, QY) {
      return {
        loadoutNoticeKey: YY,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: QY,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const CQ = "containmentLoadoutView";
    class oQ extends QQ {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, bY, lY, ((YY, QY) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: YY,
            loadoutOptionId: QY
          }
        })), qQ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = YY => {
          this.slot = YY, this.selectedId = FQ(this.board, YY), this.emit()
        }
      }
      messageOpens(YY) {
        return YY.loadoutMessageOpens
      }
      messageNotice(YY) {
        return YY.loadoutNotice
      }
      openingSelection(YY) {
        return FQ(YY, this.slot)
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

    function FQ(YY, QY) {
      if ("loadoutPerks" === QY) {
        var bY;
        const QY = YY.loadoutPerks;
        return (null !== (bY = QY.find((YY => YY.loadoutPerkEquipped))) && void 0 !== bY ? bY : QY[0]).loadoutPerkId
      }
      return HQ(YY, QY).loadoutSlotEquippedId
    }
    const xQ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var KQ = bY(37987),
      eQ = bY(1598);
    const DQ = {
        loadoutPrimary: `${rY}:loadoutSlotPrimary`,
        loadoutSecondary: `${rY}:loadoutSlotSecondary`,
        loadoutOffensive: `${rY}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${rY}:loadoutSlotSelfHelp`,
        loadoutArmour: `${rY}:loadoutSlotArmour`,
        loadoutPerks: `${rY}:loadoutSlotPerks`
      },
      GQ = {
        section: "right",
        Jf: "bottom",
        act: "top"
      },
      AQ = (0, lY.createContext)({
        step: null,
        targetRef: () => {}
      });

    function LQ() {
      const {
        step: YY,
        targetRef: QY
      } = (0, lY.useContext)(AQ);
      return (bY, lY) => (null === YY || void 0 === YY ? void 0 : YY.kind) === bY && YY.id === lY ? QY : void 0
    }

    function mQ(YY, QY) {
      const bY = QY.loadoutTargetId;
      if ("loadoutPerks" === QY.loadoutTargetSection) {
        const QY = YY.loadoutPerks.find((YY => YY.loadoutPerkId === bY));
        return {
          name: QY.loadoutPerkName,
          owned: QY.loadoutPerkOwned,
          equipped: QY.loadoutPerkEquipped
        }
      }
      const lY = HQ(YY, QY.loadoutTargetSection),
        HY = lY.loadoutSlotOptions.find((YY => YY.loadoutOptionId === bY));
      return {
        name: HY.loadoutOptionName,
        owned: HY.loadoutOptionOwnedTier > 0,
        equipped: lY.loadoutSlotEquippedId === bY
      }
    }

    function PQ(YY, QY, bY, lY) {
      const [HY, vY] = YY(`${rY}:${QY}`, {
        [bY]: "\x01"
      }).split("\x01");
      return (0, PY.jsxs)(PY.Fragment, {
        children: [HY, (0, PY.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: lY
        }), vY]
      })
    }

    function rQ(YY) {
      let {
        view: QY,
        onDismiss: bY,
        children: HY
      } = YY;
      const {
        t: vY
      } = (0, ZY.B)(), qY = QY.loadout, BY = QY.open ? qY.loadoutWalkthrough.map((YY => ({
        target: YY,
        info: mQ(qY, YY)
      }))).find((YY => {
        let {
          info: QY
        } = YY;
        return !QY.equipped
      })) : void 0;
      let VY = null,
        yY = null;
      if (void 0 !== BY) {
        const {
          target: YY,
          info: bY
        } = BY;
        QY.slot !== YY.loadoutTargetSection ? (VY = {
          kind: "section",
          id: YY.loadoutTargetSection
        }, yY = PQ(vY, "loadoutWalkthroughSection", "section", vY(DQ[YY.loadoutTargetSection]))) : QY.selectedId !== YY.loadoutTargetId ? (VY = {
          kind: "Jf",
          id: YY.loadoutTargetId
        }, yY = PQ(vY, "loadoutWalkthroughPick", "name", bY.name)) : (VY = {
          kind: "act",
          id: YY.loadoutTargetId
        }, yY = PQ(vY, bY.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", bY.name))
      }
      const pY = null === VY ? null : function(YY) {
          return `${YY.kind}:${YY.id}`
        }(VY),
        [fY, CY] = (0, lY.useState)(null),
        oY = (0, lY.useCallback)((YY => {
          CY((QY => null !== YY ? {
            key: pY,
            node: YY
          } : (null === QY || void 0 === QY ? void 0 : QY.key) === pY ? null : QY))
        }), [pY]),
        FY = null !== pY && (null === fY || void 0 === fY ? void 0 : fY.key) === pY ? fY.node : null;
      return (0, PY.jsxs)(AQ.Provider, {
        value: {
          step: VY,
          targetRef: oY
        },
        children: [HY, null !== VY && null !== FY && (0, PY.jsx)(jQ, {
          target: FY,
          placement: GQ[VY.kind],
          onDismiss: bY,
          children: yY
        }, pY)]
      })
    }

    function jQ(YY) {
      let {
        target: QY,
        placement: bY,
        onDismiss: HY,
        children: vY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), BY = (0, lY.useRef)(QY);
      return BY.current = QY, (0, eQ.s)("popup", BY, HY), (0, PY.jsxs)(KQ.g, {
        target: QY,
        placement: bY,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, PY.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, PY.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: xQ,
            alt: "",
            draggable: !1
          }), (0, PY.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: qY(`${rY}:operatorName`)
          }), (0, PY.jsx)(oY.j, {
            onClick: HY,
            ariaLabel: qY(`${rY}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, PY.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: vY
        })]
      })
    }
    const cQ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function hQ(YY) {
      let {
        cost: QY,
        loadout: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)();
      return QY.loadoutCostCoins <= 0 && 0 === QY.loadoutCostParts.length ? (0, PY.jsx)("span", {
        className: "LoadoutCost",
        children: lY(`${rY}:loadoutFree`)
      }) : (0, PY.jsxs)("span", {
        className: "LoadoutCost",
        children: [QY.loadoutCostCoins > 0 && (0, PY.jsx)(dY, {
          itemName: jY,
          amount: QY.loadoutCostCoins,
          held: bY.loadoutCoins
        }), QY.loadoutCostParts.map((YY => {
          const QY = lQ(bY, YY.loadoutPartCurrency);
          return (0, PY.jsx)(dY, {
            itemName: QY.loadoutHeldPartItem,
            amount: YY.loadoutPartAmount,
            held: QY.loadoutHeldPartAmount
          }, YY.loadoutPartCurrency)
        }))]
      })
    }
    const wQ = {
      loadoutStatFireRate: `${rY}:loadoutUnitPerMinute`,
      loadoutStatReload: `${rY}:loadoutUnitSeconds`,
      loadoutStatResupply: `${rY}:loadoutUnitSeconds`
    };

    function dQ(YY) {
      return "loadoutStatPotency" === YY.loadoutStatKind ? (0, kY.M)(YY.loadoutStatValue) : String(YY.loadoutStatValue)
    }

    function gQ(YY) {
      var QY;
      let {
        option: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)(), HY = bY.loadoutOptionTiers, vY = null === (QY = HY[0]) || void 0 === QY ? void 0 : QY.loadoutTierStats.map((YY => YY.loadoutStatKind));
      if (!vY || 0 === vY.length) return null;
      const qY = bY.loadoutOptionOwnedTier,
        BY = (YY, QY) => {
          var bY;
          return null === (bY = HY[YY]) || void 0 === bY ? void 0 : bY.loadoutTierStats.find((YY => YY.loadoutStatKind === QY))
        };
      return (0, PY.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, PY.jsx)("thead", {
          children: (0, PY.jsxs)("tr", {
            children: [(0, PY.jsx)("th", {}), HY.map(((YY, QY) => (0, PY.jsx)("th", {
              className: yY()({
                Current: QY + 1 === qY,
                Next: QY === qY
              }),
              children: lY(`${rY}:loadoutTier`, {
                tier: (0, kY.M)(QY + 1)
              })
            }, QY)))]
          })
        }), (0, PY.jsx)("tbody", {
          children: vY.map((YY => {
            const QY = wQ[YY];
            return (0, PY.jsxs)("tr", {
              children: [(0, PY.jsxs)("th", {
                scope: "row",
                children: [lY(`${rY}:${YY}`), QY && (0, PY.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: lY(QY)
                })]
              }), HY.map(((QY, bY) => {
                const lY = BY(bY, YY),
                  HY = bY > 0 ? BY(bY - 1, YY) : void 0,
                  vY = lY && HY ? lY.loadoutStatValue - HY.loadoutStatValue : 0,
                  VY = cQ.has(YY) ? vY < 0 : vY > 0,
                  pY = bY === qY;
                return (0, PY.jsxs)("td", {
                  className: yY()({
                    Current: bY + 1 === qY,
                    Next: pY,
                    Gain: VY,
                    Owned: bY < qY
                  }),
                  children: [pY && VY && (0, PY.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: vY < 0 ? "\u25bc" : "\u25b2"
                  }), lY ? dQ(lY) : "-"]
                }, bY)
              }))]
            }, YY)
          }))
        })]
      })
    }

    function zQ(YY) {
      let {
        view: QY,
        controller: bY,
        slot: lY,
        option: HY
      } = YY;
      const {
        t: vY
      } = (0, ZY.B)(), qY = QY.loadout, BY = HY.loadoutOptionOwnedTier, VY = HY.loadoutOptionTiers.length, yY = lY.loadoutSlotEquippedId === HY.loadoutOptionId, pY = BY < VY ? HY.loadoutOptionTiers[BY].loadoutTierCost : null, fY = null !== pY && bQ(qY, pY), CY = HY.loadoutOptionId, FY = LQ();
      return (0, PY.jsxs)(PY.Fragment, {
        children: [(0, PY.jsx)(uQ, {
          icon: HY.loadoutOptionIcon,
          name: HY.loadoutOptionName,
          status: 0 === BY ? vY(`${rY}:loadoutLocked`) : VY > 1 ? vY(`${rY}:loadoutTier`, {
            tier: (0, kY.M)(BY)
          }) : null,
          locked: 0 === BY,
          equipped: yY
        }), (0, PY.jsx)("p", {
          className: "BoardDescription",
          children: HY.loadoutOptionDescription
        }), (0, PY.jsx)(gQ, {
          option: HY
        }), (0, PY.jsxs)("div", {
          ref: FY("act", CY),
          className: "BoardActions",
          children: [null !== pY && (0, PY.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, PY.jsx)(hQ, {
              cost: pY,
              loadout: qY
            }), (0, PY.jsx)(oY.n, {
              disabled: !fY || QY.pending,
              onClick: () => {
                bY.act(0 === BY ? "loadoutUnlock" : "loadoutUpgrade", CY)
              },
              children: 0 === BY ? vY(`${rY}:loadoutUnlock`) : vY(`${rY}:loadoutUpgrade`, {
                tier: (0, kY.M)(BY + 1)
              })
            })]
          }), null === pY && VY > 1 && (0, PY.jsx)("span", {
            className: "BoardHint",
            children: vY(`${rY}:loadoutMaxed`)
          }), BY > 0 && !yY && (0, PY.jsx)(oY.e, {
            disabled: QY.pending,
            onClick: () => {
              bY.act("loadoutEquip", CY)
            },
            children: vY(`${rY}:loadoutEquip`)
          })]
        })]
      })
    }

    function iQ(YY) {
      let {
        view: QY,
        controller: bY,
        perk: lY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), vY = QY.loadout, qY = vQ(vY), BY = lY.loadoutPerkId, VY = LQ();
      return (0, PY.jsxs)(PY.Fragment, {
        children: [(0, PY.jsx)(uQ, {
          icon: lY.loadoutPerkIcon,
          name: lY.loadoutPerkName,
          status: lY.loadoutPerkOwned ? null : HY(`${rY}:loadoutLocked`),
          locked: !lY.loadoutPerkOwned,
          equipped: lY.loadoutPerkEquipped
        }), (0, PY.jsx)("p", {
          className: "BoardDescription",
          children: lY.loadoutPerkDescription
        }), (0, PY.jsxs)("div", {
          ref: VY("act", BY),
          className: "BoardActions",
          children: [!lY.loadoutPerkOwned && (0, PY.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, PY.jsx)(hQ, {
              cost: lY.loadoutPerkCost,
              loadout: vY
            }), (0, PY.jsx)(oY.n, {
              disabled: !bQ(vY, lY.loadoutPerkCost) || QY.pending,
              onClick: () => {
                bY.act("loadoutUnlock", BY)
              },
              children: HY(`${rY}:loadoutUnlock`)
            })]
          }), lY.loadoutPerkOwned && !lY.loadoutPerkEquipped && (0, PY.jsx)(oY.e, {
            disabled: qY || QY.pending,
            onClick: () => {
              bY.act("loadoutEquip", BY)
            },
            children: HY(`${rY}:loadoutEquip`)
          }), lY.loadoutPerkOwned && !lY.loadoutPerkEquipped && qY && (0, PY.jsx)("span", {
            className: "BoardHint",
            children: HY(`${rY}:loadoutSocketsFullHint`)
          }), lY.loadoutPerkEquipped && (0, PY.jsx)(oY.Y, {
            disabled: QY.pending,
            onClick: () => {
              bY.act("loadoutUnequip", BY)
            },
            children: HY(`${rY}:loadoutUnequip`)
          })]
        })]
      })
    }

    function uQ(YY) {
      let {
        icon: QY,
        name: bY,
        status: lY,
        locked: HY,
        equipped: vY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)();
      return (0, PY.jsxs)(uY, {
        icon: (0, PY.jsx)(hY, {
          itemName: QY
        }),
        name: bY,
        children: [null !== lY && (0, PY.jsx)("span", {
          className: yY()("LoadoutStatusText", {
            Locked: HY
          }),
          children: lY
        }), vY && (0, PY.jsx)("span", {
          className: "BoardBadge",
          children: qY(`${rY}:loadoutEquippedBadge`)
        })]
      })
    }

    function OQ(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const lY = QY.loadout;
      if ("loadoutPerks" === QY.slot) {
        const YY = lY.loadoutPerks.find((YY => YY.loadoutPerkId === QY.selectedId));
        return (0, PY.jsx)("section", {
          className: "BoardDetail",
          children: YY && (0, PY.jsx)(iQ, {
            view: QY,
            controller: bY,
            perk: YY
          })
        })
      }
      const HY = HQ(lY, QY.slot),
        vY = HY.loadoutSlotOptions.find((YY => YY.loadoutOptionId === QY.selectedId));
      return (0, PY.jsx)("section", {
        className: "BoardDetail",
        children: vY && (0, PY.jsx)(zQ, {
          view: QY,
          controller: bY,
          slot: HY,
          option: vY
        })
      })
    }

    function WQ(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)(), HY = QY.loadout, vY = LQ();
      return (0, PY.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": lY(`${rY}:loadoutKit`),
        children: [HY.loadoutSlots.map((YY => {
          const HY = YY.loadoutSlotOptions.find((QY => QY.loadoutOptionId === YY.loadoutSlotEquippedId));
          return (0, PY.jsxs)("button", {
            ref: vY("section", YY.loadoutSlotKind),
            type: "button",
            className: yY()("LoadoutKitSlot", {
              Selected: QY.slot === YY.loadoutSlotKind
            }),
            onClick: () => {
              bY.selectSlot(YY.loadoutSlotKind)
            },
            children: [(0, PY.jsx)("span", {
              className: "LoadoutKitIcon",
              children: HY && (0, PY.jsx)(hY, {
                itemName: HY.loadoutOptionIcon
              })
            }), (0, PY.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, PY.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, PY.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: lY(DQ[YY.loadoutSlotKind])
                }), HY && (0, PY.jsx)(YQ.b, {
                  owned: HY.loadoutOptionOwnedTier,
                  total: HY.loadoutOptionTiers.length
                })]
              }), (0, PY.jsx)("span", {
                className: "LoadoutKitName",
                children: null === HY || void 0 === HY ? void 0 : HY.loadoutOptionName
              })]
            })]
          }, YY.loadoutSlotKind)
        })), (0, PY.jsx)(tQ, {
          view: QY,
          controller: bY
        })]
      })
    }

    function tQ(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const {
        t: lY
      } = (0, ZY.B)(), HY = QY.loadout, vY = HY.loadoutPerks.filter((YY => YY.loadoutPerkEquipped)), qY = LQ();
      return (0, PY.jsxs)("button", {
        ref: qY("section", "loadoutPerks"),
        type: "button",
        className: yY()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === QY.slot
        }),
        onClick: () => {
          bY.selectSlot("loadoutPerks")
        },
        children: [(0, PY.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, PY.jsx)("span", {
            className: "LoadoutKitLabel",
            children: lY(DQ.loadoutPerks)
          }), (0, PY.jsx)("span", {
            className: "LoadoutPerkCount",
            children: lY(`${rY}:loadoutPerkCount`, {
              equipped: String(vY.length),
              max: String(HY.loadoutMaxPerks)
            })
          })]
        }), (0, PY.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: HY.loadoutMaxPerks
          }, ((YY, QY) => {
            const bY = vY[QY];
            return (0, PY.jsxs)("span", {
              className: yY()("LoadoutSocket", {
                Filled: bY,
                Empty: !bY
              }),
              children: [(0, PY.jsx)("span", {
                className: "LoadoutSocketWell",
                children: bY && (0, PY.jsx)(hY, {
                  itemName: bY.loadoutPerkIcon
                })
              }), (0, PY.jsx)("span", {
                className: "LoadoutSocketName",
                children: bY ? bY.loadoutPerkName : lY(`${rY}:loadoutPerkSocketEmpty`)
              })]
            }, QY)
          }))
        })]
      })
    }

    function EQ(YY) {
      let {
        icon: QY,
        name: bY,
        selected: lY,
        equipped: HY,
        locked: vY,
        ownedTier: qY,
        tiers: BY,
        buttonRef: VY,
        onSelect: yY
      } = YY;
      const {
        t: pY
      } = (0, ZY.B)();
      return (0, PY.jsxs)(iY, {
        icon: (0, PY.jsx)(hY, {
          itemName: QY
        }),
        name: bY,
        selected: lY,
        locked: vY,
        buttonRef: VY,
        onSelect: yY,
        children: [HY && (0, PY.jsx)("span", {
          className: "BoardBadge",
          children: pY(`${rY}:loadoutEquippedBadge`)
        }), vY && (0, PY.jsx)("span", {
          className: "BoardBadge Muted",
          children: pY(`${rY}:loadoutLocked`)
        }), !vY && (0, PY.jsx)(YQ.b, {
          owned: qY,
          total: BY
        })]
      })
    }

    function UQ(YY) {
      let {
        view: QY,
        controller: bY
      } = YY;
      const lY = QY.loadout,
        HY = LQ();
      if ("loadoutPerks" === QY.slot) return (0, PY.jsx)("div", {
        className: "BoardTiles",
        children: lY.loadoutPerks.map((YY => (0, PY.jsx)(EQ, {
          icon: YY.loadoutPerkIcon,
          name: YY.loadoutPerkName,
          selected: QY.selectedId === YY.loadoutPerkId,
          equipped: YY.loadoutPerkEquipped,
          locked: !YY.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: HY("Jf", YY.loadoutPerkId),
          onSelect: () => {
            bY.select(YY.loadoutPerkId)
          }
        }, YY.loadoutPerkId)))
      });
      const vY = HQ(lY, QY.slot);
      return (0, PY.jsx)("div", {
        className: "BoardTiles",
        children: vY.loadoutSlotOptions.map((YY => (0, PY.jsx)(EQ, {
          icon: YY.loadoutOptionIcon,
          name: YY.loadoutOptionName,
          selected: QY.selectedId === YY.loadoutOptionId,
          equipped: vY.loadoutSlotEquippedId === YY.loadoutOptionId,
          locked: 0 === YY.loadoutOptionOwnedTier,
          ownedTier: YY.loadoutOptionOwnedTier,
          tiers: YY.loadoutOptionTiers.length,
          buttonRef: HY("Jf", YY.loadoutOptionId),
          onSelect: () => {
            bY.select(YY.loadoutOptionId)
          }
        }, YY.loadoutOptionId)))
      })
    }

    function NQ(YY) {
      let {
        loadout: QY
      } = YY;
      return (0, PY.jsx)(OY, {
        coins: QY.loadoutCoins,
        children: QY.loadoutHeldParts.filter((YY => YY.loadoutHeldPartAmount > 0)).map((YY => (0, PY.jsx)(dY, {
          itemName: YY.loadoutHeldPartItem,
          amount: YY.loadoutHeldPartAmount
        }, YY.loadoutHeldPartCurrency)))
      })
    }

    function IQ(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, pY.f)(CQ, QY.getSnapshot()),
        {
          t: lY
        } = (0, ZY.B)();
      if (null === bY.loadout) return null;
      const HY = bY.notice;
      return (0, PY.jsx)(rQ, {
        view: bY,
        onDismiss: QY.dismiss,
        children: (0, PY.jsxs)(cY, {
          open: bY.open,
          onDismiss: QY.dismiss,
          title: lY(`${rY}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, PY.jsx)(NQ, {
            loadout: bY.loadout
          }),
          statusRefused: null === HY || void 0 === HY ? void 0 : HY.loadoutNoticeRefused,
          status: (0, PY.jsxs)(PY.Fragment, {
            children: [(0, PY.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: lY(`${rY}:loadoutRadioBadge`)
            }), null !== HY && lY(`${rY}:${HY.loadoutNoticeKey}`, {
              name: HY.loadoutNoticeName,
              tier: (0, kY.M)(HY.loadoutNoticeTier),
              max: String(bY.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, PY.jsx)(WQ, {
            view: bY,
            controller: QY
          }), (0, PY.jsx)(UQ, {
            view: bY,
            controller: QY
          }), (0, PY.jsx)(OQ, {
            view: bY,
            controller: QY
          })]
        })
      })
    }

    function sQ(YY, QY, bY) {
      const lY = YY.locatorEntries.find((YY => YY.locatorEntryId === bY));
      if (!lY) return null;
      const HY = lY.locatorEntryName;
      if ("locatorDisarm" === QY) return lY.locatorEntryArmed ? {
        board: nQ(YY, null),
        notice: MQ("locatorNoticeDisarmed", HY)
      } : null;
      if ("locatorArm" === QY) return lY.locatorEntryOwned && !lY.locatorEntryArmed ? {
        board: nQ(YY, bY),
        notice: MQ("locatorNoticeArmed", HY)
      } : null;
      if (lY.locatorEntryOwned || YY.locatorCoins < lY.locatorEntryPrice) return null;
      const vY = nQ({
        ...YY,
        locatorCoins: YY.locatorCoins - lY.locatorEntryPrice
      }, bY);
      return {
        board: {
          ...vY,
          locatorEntries: vY.locatorEntries.map((YY => YY.locatorEntryId === bY ? {
            ...YY,
            locatorEntryOwned: !0
          } : YY))
        },
        notice: MQ("locatorNoticeBought", HY)
      }
    }

    function nQ(YY, QY) {
      return {
        ...YY,
        locatorEntries: YY.locatorEntries.map((YY => {
          const bY = YY.locatorEntryId === QY;
          return YY.locatorEntryArmed === bY ? YY : {
            ...YY,
            locatorEntryArmed: bY
          }
        }))
      }
    }

    function MQ(YY, QY) {
      return {
        locatorNoticeKey: YY,
        locatorNoticeRefused: !1,
        locatorNoticeName: QY
      }
    }
    const aQ = "containmentLocatorView";
    class XQ extends QQ {
      constructor(YY, QY, bY, lY) {
        super(YY, QY, bY, lY, ((YY, QY) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: YY,
            locatorAnomalyId: QY
          }
        })), sQ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(YY) {
        return YY.locatorMessageOpens
      }
      messageNotice(YY) {
        return YY.locatorNotice
      }
      openingSelection(YY) {
        var QY;
        const bY = YY.locatorEntries;
        return (null !== (QY = bY.find((YY => YY.locatorEntryArmed))) && void 0 !== QY ? QY : bY[0]).locatorEntryId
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
    const TQ = {
        locatorContained: `${rY}:locatorFlavourContained`,
        locatorEncountered: `${rY}:locatorFlavourEncountered`,
        locatorUnseen: `${rY}:locatorFlavourUnseen`
      },
      RQ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${rY}:locatorAttunedNormal`,
        codexHardOnly: `${rY}:locatorAttunedHard`
      };

    function SQ() {
      return (0, PY.jsx)(PY.Fragment, {
        children: Array.from({
          length: 5
        }, ((YY, QY) => (0, PY.jsx)("span", {
          className: "LocatorFly",
          children: (0, PY.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, QY)))
      })
    }

    function JQ(YY) {
      let {
        entry: QY
      } = YY;
      const {
        t: bY
      } = (0, ZY.B)();
      return QY.locatorEntryArmed ? (0, PY.jsx)("span", {
        className: "BoardBadge Armed",
        children: bY(`${rY}:locatorArmedBadge`)
      }) : QY.locatorEntryOwned ? (0, PY.jsx)("span", {
        className: "BoardBadge",
        children: bY(`${rY}:locatorOwnedBadge`)
      }) : null
    }

    function kQ(YY) {
      let {
        entry: QY,
        coins: bY,
        inTile: lY = !1
      } = YY;
      return (0, PY.jsx)(dY, {
        itemName: jY,
        amount: QY.locatorEntryPrice,
        held: bY,
        inTile: lY
      })
    }

    function Yb(YY) {
      let {
        view: QY,
        controller: bY,
        entry: lY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), vY = lY.locatorEntryId, qY = QY.locators.locatorEntries.find((YY => YY.locatorEntryArmed && YY !== lY));
      return (0, PY.jsxs)("div", {
        className: "BoardActions",
        children: [lY.locatorEntryArmed && (0, PY.jsx)(oY.Y, {
          disabled: QY.pending,
          onClick: () => {
            bY.act("locatorDisarm", vY)
          },
          children: HY(`${rY}:locatorDisarm`)
        }), lY.locatorEntryOwned && !lY.locatorEntryArmed && (0, PY.jsx)(oY.e, {
          disabled: QY.pending,
          onClick: () => {
            bY.act("locatorArm", vY)
          },
          children: HY(`${rY}:locatorArm`)
        }), !lY.locatorEntryOwned && (0, PY.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, PY.jsx)(kQ, {
            entry: lY,
            coins: QY.locators.locatorCoins
          }), (0, PY.jsx)(oY.n, {
            disabled: QY.locators.locatorCoins < lY.locatorEntryPrice || QY.pending,
            onClick: () => {
              bY.act("locatorBuy", vY)
            },
            children: HY(`${rY}:locatorBuy`)
          })]
        }), qY && !lY.locatorEntryArmed && (0, PY.jsx)("span", {
          className: "BoardHint",
          children: HY(`${rY}:locatorReplacesHint`, {
            name: qY.locatorEntryName
          })
        })]
      })
    }

    function Qb(YY) {
      let {
        entry: QY
      } = YY;
      return "locatorUnseen" === QY.locatorEntryStanding ? (0, PY.jsx)(hY, {
        itemName: "Compass"
      }) : (0, PY.jsx)(wY, {
        anomalyId: QY.locatorEntryId,
        caught: "locatorContained" === QY.locatorEntryStanding
      })
    }

    function bb(YY) {
      let {
        view: QY,
        controller: bY,
        entry: lY
      } = YY;
      const {
        t: HY
      } = (0, ZY.B)(), vY = RQ[lY.locatorEntryDifficulty];
      return (0, PY.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, PY.jsxs)("div", {
          className: yY()("LocatorLabel", {
            Armed: lY.locatorEntryArmed
          }),
          children: [(0, PY.jsx)(uY, {
            icon: (0, PY.jsx)(Qb, {
              entry: lY
            }),
            name: HY(`${rY}:locatorName`, {
              name: lY.locatorEntryName
            }),
            children: (0, PY.jsx)(JQ, {
              entry: lY
            })
          }), (0, PY.jsx)("p", {
            className: "BoardDescription",
            children: HY(lY.locatorEntryArmed ? `${rY}:locatorFlavourArmed` : TQ[lY.locatorEntryStanding])
          }), null !== vY && (0, PY.jsx)("p", {
            className: "LocatorAttuned",
            children: HY(vY)
          }), (0, PY.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: HY(`${rY}:locatorUsage`)
          })]
        }), (0, PY.jsx)(Yb, {
          view: QY,
          controller: bY,
          entry: lY
        })]
      })
    }

    function lb(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, pY.f)(aQ, QY.getSnapshot()),
        {
          t: lY
        } = (0, ZY.B)(),
        HY = bY.locators;
      if (null === HY) return null;
      const vY = HY.locatorEntries.find((YY => YY.locatorEntryId === bY.selectedId)),
        qY = bY.notice;
      return (0, PY.jsxs)(cY, {
        open: bY.open,
        onDismiss: QY.dismiss,
        title: lY(`${rY}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, PY.jsx)(SQ, {}),
        headerExtra: (0, PY.jsx)(OY, {
          coins: HY.locatorCoins
        }),
        statusRefused: null === qY || void 0 === qY ? void 0 : qY.locatorNoticeRefused,
        status: (0, PY.jsxs)(PY.Fragment, {
          children: [(0, PY.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: lY(`${rY}:locatorKeeperName`)
          }), null !== qY && lY(`${rY}:${qY.locatorNoticeKey}`, {
            name: qY.locatorNoticeName
          })]
        }),
        children: [(0, PY.jsx)("div", {
          className: "BoardTiles",
          children: HY.locatorEntries.map((YY => (0, PY.jsxs)(iY, {
            icon: (0, PY.jsx)(Qb, {
              entry: YY
            }),
            name: YY.locatorEntryName,
            selected: YY === vY,
            locked: !1,
            className: yY()("LocatorTag", {
              Armed: YY.locatorEntryArmed
            }),
            onSelect: () => {
              QY.select(YY.locatorEntryId)
            },
            children: [(0, PY.jsx)(JQ, {
              entry: YY
            }), !YY.locatorEntryOwned && (0, PY.jsx)(kQ, {
              entry: YY,
              coins: HY.locatorCoins,
              inTile: !0
            })]
          }, YY.locatorEntryId)))
        }), (0, PY.jsx)(bb, {
          view: bY,
          controller: QY,
          entry: vY
        })]
      })
    }

    function Hb(YY) {
      let {
        loadout: QY,
        codex: bY,
        locator: lY
      } = YY;
      return (0, PY.jsxs)(PY.Fragment, {
        children: [(0, PY.jsx)(IQ, {
          controller: QY
        }), (0, PY.jsx)(JY, {
          controller: bY
        }), (0, PY.jsx)(lb, {
          controller: lY
        })]
      })
    }
    var vb = bY(45544);
    class qb {
      constructor(YY) {
        this.sendMessageToServer = YY, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(YY, QY) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, QY(), this.notify()
        }), vb.c), this.sendMessageToServer(YY), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(YY) {
        return this.listeners.add(YY), () => {
          this.listeners.delete(YY)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const YY of this.listeners) YY()
      }
    }
    var Bb = bY(65946);
    const Vb = new Map([
      ["npc_general", xQ],
      ["npc_tentacle_guy", Bb]
    ]);

    function yb(YY) {
      const QY = Vb.get(YY);
      if (void 0 === QY) return null;
      const bY = document.createElement("img");
      return bY.src = QY, bY.alt = "", bY.draggable = !1, bY.style.imageRendering = "pixelated", bY
    }
    const pb = function() {
      let YY, QY = !1,
        bY = null,
        VY = null;
      const yY = [],
        pY = YY => {
          for (const QY of yY) QY !== YY && QY.close();
          (0, BY.J)()
        },
        ZY = YY => {
          YY && (0, BY.t)()
        },
        fY = new qb((QY => {
          YY.sendMessageToServer(QY.messageType, QY.data)
        })),
        CY = new oQ((YY => {
          qY.n.Rp(CQ, YY, !0)
        }), pY, ZY, fY),
        oY = new EY((YY => {
          qY.n.Rp(tY, YY, !0)
        }), pY, ZY),
        FY = new XQ((YY => {
          qY.n.Rp(aQ, YY, !0)
        }), pY, ZY, fY);
      yY.push(CY, oY, FY);
      return {
        onCreate: QY => {
          YY = QY, bY = (0, BY.X)(null, {
            content: (0, lY.createElement)(Hb, {
              loadout: CY,
              codex: oY,
              locator: FY
            }),
            onClose: () => {
              for (const YY of yY) YY.close()
            }
          }), VY = (0, vY.d)(yb)
        },
        onReceivedMessageFromServer: (YY, QY) => {
          "containmentLoadout" === YY ? CY.eZ(QY) : "containmentLoadoutClose" === YY ? CY.isOpen() && (CY.close(), (0, BY.r)()) : "containmentCodex" === YY ? oY.eZ(QY) : "containmentLocator" === YY && FY.eZ(QY)
        },
        AZ: () => {
          QY || HY.d.get("loadingOverlayVisible") || (QY = !0, YY.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var YY, QY;
          null === (YY = bY) || void 0 === YY || YY(), bY = null, null === (QY = VY) || void 0 === QY || QY(), VY = null;
          for (const bY of yY) bY.dispose();
          fY.dispose()
        }
      }
    }
  },
  37989: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => OY,
      F: () => WY,
      H: () => iY,
      L: () => tY,
      e: () => VY,
      h: () => hY,
      j: () => BY,
      k: () => zY,
      o: () => jY,
      s: () => LY,
      v: () => gY,
      x: () => dY,
      y: () => rY,
      z: () => uY
    });
    var lY = bY(29);
    const HY = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vY = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      qY = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      BY = vY.filter((YY => "docsButton" !== YY)),
      VY = qY.filter((YY => "aiHelperButton" !== YY)),
      yY = "codeEditorTutorials",
      pY = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ZY = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let fY = null,
      CY = null;
    const oY = new Set,
      FY = new Set;
    let xY = null;
    const KY = new Set,
      eY = new Set;

    function DY() {
      eY.forEach((YY => {
        YY()
      }))
    }

    function GY() {
      if (!fY) {
        const YY = lY.k.getItem(yY);
        fY = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof YY && null !== YY ? YY : {}
        }
      }
      return fY
    }

    function AY(YY) {
      const QY = GY();
      QY[YY] || (fY = {
        ...QY,
        [YY]: !0
      }, lY.k.setItem(yY, fY))
    }

    function LY(YY) {
      return "docsOverview" === YY ? vY : "aiHelperOverview" === YY ? qY : CY ? HY[CY] : []
    }

    function mY(YY) {
      return ("worldCodeButton" !== YY || !GY().worldCodeIntroShown) && !KY.has(YY)
    }

    function PY(YY) {
      var QY;
      return (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY ? xY.stepsDone : oY
    }

    function rY(YY, QY) {
      if (! function(YY) {
          return xY ? xY.name === YY : "welcome" === YY
        }(YY) || !mY(QY) || PY(YY).has(QY)) return !1;
      if (xY) return !0;
      const bY = pY[QY];
      return bY ? !GY()[bY] || FY.has(QY) : !GY()[ZY[YY]]
    }

    function jY(YY) {
      var QY;
      return null !== (QY = LY(YY).find((QY => rY(YY, QY)))) && void 0 !== QY ? QY : null
    }

    function cY(YY) {
      var QY;
      AY(ZY[YY]), (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY && (xY = null)
    }

    function hY(YY) {
      const QY = (xY ? [xY.name] : ["welcome", "docsOverview"]).find((QY => jY(QY) === YY));
      if (!QY) return;
      PY(QY).add(YY);
      const bY = pY[YY];
      bY && (AY(bY), xY || FY.add(YY)), null === jY(QY) && cY(QY), DY()
    }

    function wY(YY, QY) {
      const bY = LY(YY),
        lY = PY(YY);
      for (let HY = bY.indexOf(QY) - 1; HY >= 0; HY--)
        if (lY.has(bY[HY]) && mY(bY[HY])) return bY[HY];
      return null
    }

    function dY(YY, QY) {
      return null !== wY(YY, QY)
    }

    function gY(YY, QY) {
      const bY = wY(YY, QY);
      bY && (PY(YY).delete(bY), DY())
    }

    function zY(YY) {
      cY(YY), "welcome" === YY && LY("welcome").forEach((YY => {
        const QY = pY[YY];
        QY && AY(QY)
      })), DY()
    }

    function iY(YY) {
      xY = {
        name: YY,
        stepsDone: new Set
      }, DY()
    }

    function uY() {
      (xY || 0 !== oY.size || 0 !== FY.size) && (xY = null, oY.clear(), FY.clear(), DY())
    }

    function OY(YY, QY) {
      const bY = QY ? YY : CY === YY ? null : CY;
      bY !== CY && (CY = bY, DY())
    }

    function WY(YY, QY) {
      KY.has(YY) === QY && (QY ? KY.delete(YY) : KY.add(YY), DY())
    }

    function tY(YY) {
      return eY.add(YY), () => {
        eY.delete(YY)
      }
    }
  },
  65805: (YY, QY, bY) => {
    var lY = {
      "./breach-zero-uncaught.webp": 65814,
      "./breach-zero.webp": 65822,
      "./brood-father-uncaught.webp": 65825,
      "./brood-father.webp": 65831,
      "./carousel-uncaught.webp": 65837,
      "./carousel.webp": 65841,
      "./deadlock-uncaught.webp": 65843,
      "./deadlock.webp": 65851,
      "./doom-warlord-uncaught.webp": 65853,
      "./doom-warlord.webp": 65862,
      "./frost-revenant-uncaught.webp": 65864,
      "./frost-revenant.webp": 65871,
      "./hollow-choir-uncaught.webp": 65874,
      "./hollow-choir.webp": 65880,
      "./magma-warden-uncaught.webp": 65886,
      "./magma-warden.webp": 65890,
      "./patient-zero-uncaught.webp": 65896,
      "./patient-zero.webp": 65903,
      "./siege-engine-uncaught.webp": 65910,
      "./siege-engine.webp": 65919,
      "./warp-stalker-uncaught.webp": 65927,
      "./warp-stalker.webp": 65930
    };

    function HY(YY) {
      var QY = vY(YY);
      return bY(QY)
    }

    function vY(YY) {
      if (!bY.o(lY, YY)) {
        var QY = new Error("Cannot find module '" + YY + "'");
        throw QY.code = "MODULE_NOT_FOUND", QY
      }
      return lY[YY]
    }
    HY.keys = function() {
      return Object.keys(lY)
    }, HY.resolve = vY, YY.exports = HY, HY.id = 65805
  },
  65814: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65822: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65825: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65831: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65837: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65841: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65843: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65851: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65853: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65862: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65864: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65871: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65874: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65880: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65886: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65890: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65896: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65903: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65910: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65919: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65927: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65930: (YY, QY, bY) => {
    YY.exports = bY.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65946: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);