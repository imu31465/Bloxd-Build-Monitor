export const id = 18;
export const ids = [18];
export const modules = {
  38744: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => jw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(1428);

    function jw(ww) {
      let {
        owned: Pw,
        total: Uw
      } = ww;
      return Uw <= 1 ? null : (0, uw.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Uw
        }, ((ww, Uw) => (0, uw.jsx)("span", {
          className: Dw()("TierPip", {
            Filled: Uw < Pw
          })
        }, Uw)))
      })
    }
  },
  38232: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => dw,
      h: () => Aw,
      j: () => lw,
      k: () => hw
    });
    var Fw = Uw(1390),
      Dw = Uw.n(Fw),
      uw = Uw(76),
      jw = Uw(97),
      pw = Uw(1831),
      ow = Uw(1943),
      Lw = Uw(1825),
      Kw = Uw(1612),
      tw = Uw(1527),
      ew = Uw(38238),
      Qw = Uw(1428);

    function hw(ww) {
      const [Pw, Uw] = (0, uw.useState)((() => (0, ew.m)(ww)));
      return (0, uw.useEffect)((() => (Uw((0, ew.m)(ww)), (0, ew.L)((() => {
        Uw((0, ew.m)(ww))
      })))), [ww]), Pw
    }

    function Ew(ww, Pw) {
      "function" === typeof ww ? ww(Pw) : ww && (ww.current = Pw)
    }

    function Zw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        enabled: Fw = !0
      } = ww;
      const Dw = hw(Pw);
      return Fw && Dw === Uw
    }

    function gw(ww, Pw) {
      const Uw = (0, ew.p)(ww),
        Fw = Uw.indexOf(Pw);
      return !Uw.slice(Fw + 1).some((Pw => (0, ew.x)(ww, Pw)))
    }

    function Ww(ww, Pw, Uw, Fw) {
      let {
        tutorial: Dw,
        step: uw,
        waitForClick: jw = !1,
        onPrevious: pw
      } = ww;
      const ow = Pw && (0, ew.u)(Dw, uw),
        Lw = Pw && !gw(Dw, uw),
        tw = jw ? Fw : Uw;
      let Qw = null;
      ow ? Qw = () => {
        null === pw || void 0 === pw || pw(), (0, ew.r)(Dw, uw)
      } : Lw && (Qw = () => {
        (0, ew.k)(Dw)
      }), (0, Kw.r)("popup", null !== tw && void 0 !== tw ? tw : Uw, Qw, Pw && null !== tw, null, ow ? void 0 : "controller:menusSkipTutorial")
    }

    function nw(ww) {
      let {
        tutorial: Pw,
        step: Uw,
        text: Fw,
        waitForClick: Dw = !1,
        onPrevious: uw
      } = ww;
      const {
        t: jw
      } = (0, tw.F)(), pw = gw(Pw, Uw);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialStepText",
          children: Fw
        }), (0, Qw.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ew.u)(Pw, Uw) && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === uw || void 0 === uw || uw(), (0, ew.r)(Pw, Uw)
            },
            children: jw("tutorial:back")
          }), !Dw && (0, Qw.jsx)(ow.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.f)(Uw)
            },
            padDefaultFocus: !0,
            children: jw(pw ? "tutorial:done" : "tutorial:next")
          }), !pw && (0, Qw.jsx)(ow.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ew.k)(Pw)
            },
            children: jw("tutorial:skip")
          })]
        })]
      })
    }
    const sw = 6;

    function aw(ww) {
      let {
        rect: Pw,
        margin: Uw
      } = ww;
      const Fw = Math.max(0, Pw.top - Uw),
        Dw = Pw.bottom + Uw,
        uw = Math.max(0, Pw.left - Uw),
        jw = Pw.right + Uw;
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Dw,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: 0,
            width: uw,
            height: Dw - Fw
          }
        }), (0, Qw.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Fw,
            left: jw,
            right: 0,
            height: Dw - Fw
          }
        })]
      })
    }

    function Aw(ww) {
      let {
        target: Pw,
        placement: Uw,
        boxRef: Fw,
        className: ow,
        spotlight: Kw = !0,
        spotlightMargin: tw = sw,
        children: ew
      } = ww;
      const {
        getArrowProps: hw,
        getTooltipProps: Ew,
        setTooltipRef: Zw,
        setTriggerRef: gw,
        update: Ww
      } = (0, pw.d)({
        placement: Uw,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, tw]
      });
      (0, uw.useLayoutEffect)((() => {
        gw(Pw)
      }), [Pw, gw]);
      const nw = function(ww, Pw) {
        const [Uw, Fw] = (0, uw.useState)(null);
        return (0, uw.useEffect)((() => {
          if (!Pw || !ww) return void Fw(null);
          let Uw = 0,
            Dw = null;
          const uw = () => {
            const Pw = ww.getBoundingClientRect();
            Dw && Pw.left === Dw.left && Pw.top === Dw.top && Pw.width === Dw.width && Pw.height === Dw.height || (Dw = Pw, Fw(Pw)), Uw = requestAnimationFrame(uw)
          };
          return uw(), () => {
            cancelAnimationFrame(Uw)
          }
        }), [ww, Pw]), Uw
      }(Pw, Kw);
      (0, uw.useEffect)((() => {
        null === Ww || void 0 === Ww || Ww()
      }), [nw, Ww]), (0, uw.useEffect)((() => {
        if (Kw || !Pw || !Ww) return;
        const ww = new ResizeObserver((() => {
          Ww()
        }));
        return ww.observe(Pw), Pw.parentElement && ww.observe(Pw.parentElement), () => {
          ww.disconnect()
        }
      }), [Pw, Kw, Ww]), (0, uw.useEffect)((() => {
        Kw && (null === Pw || void 0 === Pw || Pw.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pw, Kw]);
      const Aw = (0, uw.useCallback)((ww => {
        Zw(ww), Fw && (Fw.current = ww)
      }), [Zw, Fw]);
      return (0, jw.createPortal)((0, Qw.jsxs)(Qw.Fragment, {
        children: [nw && (0, Qw.jsx)(aw, {
          rect: nw,
          margin: tw
        }), (0, Qw.jsxs)("div", {
          ref: Aw,
          ...Ew({
            className: Dw()("tooltip-container SmallTextLight TutorialStep", ow)
          }),
          children: [ew, (0, Qw.jsx)("div", {
            ...hw({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lw.l)())
    }
    const lw = (0, uw.forwardRef)((function(ww, Pw) {
      let {
        placement: Uw = "right",
        children: Fw,
        ...Dw
      } = ww;
      const jw = Zw(Dw),
        pw = (0, uw.useRef)(null),
        ow = (0, uw.useRef)(null);
      Ww(Dw, jw, pw, ow);
      const [Lw, Kw] = (0, uw.useState)(null), tw = Fw.ref, ew = (0, uw.useCallback)((ww => {
        ow.current = ww, Kw(ww), Ew(Pw, ww), Ew(tw, ww)
      }), [Pw, tw]);
      return (0, Qw.jsxs)(Qw.Fragment, {
        children: [(0, uw.cloneElement)(Fw, {
          ref: ew
        }), jw && (0, Qw.jsx)(Aw, {
          target: Lw,
          placement: Uw,
          boxRef: pw,
          children: (0, Qw.jsx)(nw, {
            ...Dw
          })
        })]
      })
    }));

    function dw(ww) {
      const Pw = Zw(ww),
        Uw = (0, uw.useRef)(null);
      return Ww(ww, Pw, Uw, null), Pw ? (0, jw.createPortal)((0, Qw.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Qw.jsx)("div", {
          ref: Uw,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Qw.jsx)(nw, {
            ...ww
          })
        })
      }), (0, Lw.l)()) : null
    }
  },
  66595: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      e: () => Fw
    });
    class Fw {
      constructor(ww, Pw, Uw) {
        this.Kt = ww, this.beforeOpen = Pw, this.afterClose = Uw, this.open = !1, this.oQ = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.oQ && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ww) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ww)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.oQ = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.oQ || (this.snapshot = this.buildSnapshot(), this.Kt(this.snapshot))
      }
    }
  },
  66461: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => tU
    });
    var Fw = Uw(76);
    var Dw = Uw(18),
      uw = Uw(2776),
      jw = Uw(25),
      pw = Uw(4349),
      ow = Uw(1390),
      Lw = Uw.n(ow),
      Kw = Uw(1938),
      tw = Uw(1527),
      ew = Uw(6985),
      Qw = Uw(1955),
      hw = Uw(1943),
      Ew = Uw(2780),
      Zw = Uw(1825),
      gw = Uw(2581),
      Ww = Uw(2683),
      nw = Uw(166);
    const sw = Uw(66465),
      aw = Object.fromEntries(sw.keys().map((ww => [ww.replace(/^\.\/(.*)\.webp$/, "$1"), sw(ww)]))),
      Aw = new Set;

    function lw(ww, Pw) {
      const Uw = Pw ? ww : `${ww}-uncaught`,
        Fw = (0, nw.e)(aw, Uw);
      return void 0 !== Fw || Aw.has(Uw) || (Aw.add(Uw), console.warn(`Containment Breach has no mugshot ${Uw}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Fw
    }
    var dw = Uw(1428);
    const Hw = "containmentBreach",
      qw = "Gold Coin";

    function Mw(ww) {
      let {
        open: Pw,
        onDismiss: Uw,
        title: Fw,
        className: Dw,
        decor: uw,
        headerExtra: jw,
        status: pw,
        statusRefused: ow = !1,
        children: Kw
      } = ww;
      const tw = `${Dw}Title`;
      return (0, dw.jsx)(ew.e, {
        show: Pw,
        close: Uw,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, dw.jsxs)("section", {
          className: Lw()("ContainmentBoardPanel", Dw),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": tw,
          children: [uw && (0, dw.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: uw
          }), (0, dw.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, dw.jsx)("h2", {
              id: tw,
              className: "VisuallyHidden",
              children: Fw
            }), jw, (0, dw.jsx)(hw.l, {
              onClick: Uw
            })]
          }), (0, dw.jsx)("div", {
            className: "BoardBody",
            children: Kw
          }), void 0 !== pw && (0, dw.jsx)("footer", {
            className: Lw()("BoardStatus", {
              Refused: ow
            }),
            children: pw
          })]
        })
      })
    }

    function mw(ww) {
      let {
        itemName: Pw
      } = ww;
      return (0, dw.jsx)(Ew.e, {
        itemName: Pw,
        amount: 0
      })
    }

    function fw(ww) {
      let {
        anomalyId: Pw,
        caught: Uw
      } = ww;
      const Dw = (0, Fw.useRef)(null);
      return (0, Qw.c)(Dw, !Uw), (0, dw.jsx)("span", {
        ref: Dw,
        className: Lw()("BoardMugshot", {
          Uncaught: !Uw
        }),
        children: (0, dw.jsx)("img", {
          src: lw(Pw, Uw),
          alt: "",
          draggable: !1
        })
      })
    }

    function Bw(ww) {
      let {
        itemName: Pw,
        amount: Uw,
        held: Fw,
        inTile: Dw = !1
      } = ww;
      return (0, dw.jsx)(Zw.f, {
        delayShow: 200,
        hoverOnly: Dw,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, dw.jsx)(Yw, {
          itemName: Pw,
          amount: Uw,
          held: Fw
        }),
        children: (0, dw.jsxs)("span", {
          className: Lw()("BoardChip", {
            Short: void 0 !== Fw && Fw < Uw
          }),
          children: [(0, dw.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, dw.jsx)(mw, {
              itemName: Pw
            })
          }), Uw.toLocaleString()]
        })
      })
    }
    const zw = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Yw(ww) {
      var Pw;
      let {
        itemName: Uw,
        amount: Fw,
        held: Dw
      } = ww;
      const {
        t: uw
      } = (0, tw.F)(), jw = (0, Ww.h)("itemInfo", (ww => ww[Uw])), {
        lore: pw,
        droppedBy: ow
      } = function(ww) {
        if ("string" !== typeof ww) return {
          lore: ww,
          droppedBy: null
        };
        const Pw = zw.exec(ww);
        return null === Pw ? {
          lore: ww,
          droppedBy: null
        } : {
          lore: "" === Pw[1] ? void 0 : Pw[1],
          droppedBy: Pw[2]
        }
      }(null === jw || void 0 === jw ? void 0 : jw.description);
      return (0, dw.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, dw.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, dw.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, dw.jsx)(mw, {
              itemName: Uw
            })
          }), (0, dw.jsx)(gw.d, {
            text: null !== (Pw = null === jw || void 0 === jw ? void 0 : jw.displayName) && void 0 !== Pw ? Pw : Uw,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== pw || null !== ow) && (0, dw.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== pw && (0, dw.jsx)(gw.d, {
            text: pw,
            className: "BoardChipTooltipDescription"
          }), null !== ow && (0, dw.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, dw.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: uw(`${Hw}:chipDroppedBy`)
            }), ow]
          })]
        }), void 0 !== Dw && (0, dw.jsxs)("div", {
          className: Lw()("BoardChipTooltipHeld", {
            Short: Dw < Fw
          }),
          children: [(0, dw.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: uw(`${Hw}:chipYouHave`)
          }), (0, dw.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, dw.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Dw.toLocaleString()
            }), ` / ${Fw.toLocaleString()}`]
          }), (0, dw.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, dw.jsx)("span", {
              style: {
                width: (Fw > 0 ? 100 * Math.min(1, Dw / Fw) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Sw(ww) {
      let {
        icon: Pw,
        name: Uw,
        selected: Fw,
        locked: Dw,
        className: uw,
        buttonRef: jw,
        onSelect: pw,
        children: ow
      } = ww;
      return (0, dw.jsxs)("button", {
        ref: jw,
        type: "button",
        className: Lw()("BoardTile", uw, {
          Selected: Fw,
          Locked: Dw
        }),
        onClick: pw,
        children: [(0, dw.jsx)("span", {
          className: "BoardTileIcon",
          children: Pw
        }), (0, dw.jsx)("span", {
          className: "BoardTileName",
          children: Uw
        }), ow]
      })
    }

    function iw(ww) {
      let {
        icon: Pw,
        name: Uw,
        children: Fw
      } = ww;
      return (0, dw.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, dw.jsx)("span", {
          className: "BoardDetailIcon",
          children: Pw
        }), (0, dw.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, dw.jsx)("h3", {
            children: Uw
          }), (0, dw.jsx)("span", {
            className: "BoardDetailStatus",
            children: Fw
          })]
        })]
      })
    }

    function kw(ww) {
      let {
        coins: Pw,
        children: Uw
      } = ww;
      return (0, dw.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, dw.jsx)(Bw, {
          itemName: qw,
          amount: Pw
        }), Uw]
      })
    }
    var xw = Uw(66595);
    const Gw = "containmentCodexView";
    class vw extends xw.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ww => {
          this.selectedId = ww, this.emit()
        }
      }
      Gt(ww) {
        this.entries = ww.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Cw = {
        codexAnyDifficulty: `${Hw}:codexNeedsAny`,
        codexNormalOnly: `${Hw}:codexNeedsNormal`,
        codexHardOnly: `${Hw}:codexNeedsHard`
      },
      yw = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Rw = {
        codexContained: `${Hw}:codexContainedBadge`,
        codexEncountered: `${Hw}:codexEncounteredBadge`,
        codexUnidentified: `${Hw}:codexUnidentifiedBadge`
      },
      Ow = ["94%", "81%", "88%", "46%", "72%"];

    function Tw(ww) {
      let {
        entry: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)();
      return (0, dw.jsx)("span", {
        className: Lw()("BoardBadge", yw[Pw.codexEntryState]),
        children: Uw(Rw[Pw.codexEntryState])
      })
    }

    function Jw(ww) {
      const {
        t: Pw
      } = (0, tw.F)();
      return "codexUnidentified" === ww.codexEntryState ? Pw(`${Hw}:codexUnidentifiedName`) : ww.codexEntryName
    }

    function Vw(ww) {
      let {
        entry: Pw
      } = ww;
      return "codexUnidentified" === Pw.codexEntryState ? (0, dw.jsx)(mw, {
        itemName: "Book"
      }) : (0, dw.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, dw.jsx)(fw, {
          anomalyId: Pw.codexEntryId,
          caught: "codexContained" === Pw.codexEntryState
        }), (0, dw.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function rw(ww) {
      let {
        entry: Pw,
        selected: Uw,
        onSelect: Fw
      } = ww;
      const Dw = "codexUnidentified" === Pw.codexEntryState;
      return (0, dw.jsxs)(Sw, {
        icon: (0, dw.jsx)(Vw, {
          entry: Pw
        }),
        name: Jw(Pw),
        selected: Uw,
        locked: Dw,
        className: Lw()("CodexFolder", yw[Pw.codexEntryState]),
        onSelect: () => {
          Fw(Pw.codexEntryId)
        },
        children: [!Dw && (0, dw.jsx)(Tw, {
          entry: Pw
        }), Dw && (0, dw.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Iw(ww) {
      let {
        count: Pw
      } = ww;
      const Uw = [];
      for (let Fw = Math.min(Pw, 25); Fw > 0; Fw -= 5) Uw.push(Math.min(Fw, 5));
      return (0, dw.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Uw.map(((ww, Pw) => (0, dw.jsx)("span", {
          className: Lw()("CodexTallyGroup", {
            Gate: 5 === ww
          }),
          children: Array.from({
            length: Math.min(ww, 4)
          }, ((ww, Pw) => (0, dw.jsx)("span", {
            className: "CodexTallyMark"
          }, Pw)))
        }, Pw)))
      })
    }

    function Xw(ww) {
      let {
        contained: Pw,
        total: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return (0, dw.jsxs)("div", {
        className: "CodexProgress",
        children: [Fw(`${Hw}:codexProgress`, {
          contained: String(Pw),
          total: String(Uw)
        }), (0, dw.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, dw.jsx)("span", {
            style: {
              width: Pw / Uw * 100 + "%"
            }
          })
        })]
      })
    }

    function Nw(ww) {
      let {
        entry: Pw,
        fileNumber: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)(), Dw = "codexContained" === Pw.codexEntryState;
      return (0, dw.jsx)("section", {
        className: "BoardDetail",
        children: (0, dw.jsxs)("article", {
          className: Lw()("CodexDossier", yw[Pw.codexEntryState]),
          children: [(0, dw.jsx)("span", {
            className: "CodexFileNumber",
            children: Fw(`${Hw}:codexFileNumber`, {
              number: String(Uw).padStart(3, "0")
            })
          }), (0, dw.jsx)(iw, {
            icon: (0, dw.jsx)(Vw, {
              entry: Pw
            }),
            name: Jw(Pw),
            children: (0, dw.jsx)(Tw, {
              entry: Pw
            })
          }), Dw && (0, dw.jsxs)(dw.Fragment, {
            children: [(0, dw.jsx)("p", {
              className: "BoardDescription",
              children: Pw.codexEntryLore
            }), (0, dw.jsxs)("p", {
              className: "CodexTally",
              children: [Fw(`${Hw}:codexContainments`, {
                count: String(Pw.codexEntryContainedCount)
              }), (0, dw.jsx)(Iw, {
                count: Pw.codexEntryContainedCount
              })]
            }), (0, dw.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Fw(`${Hw}:codexContainedBadge`)
            })]
          }), !Dw && (0, dw.jsxs)(dw.Fragment, {
            children: [(0, dw.jsxs)("div", {
              className: "CodexRedaction",
              children: [Ow.map((ww => (0, dw.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ww
                }
              }, ww))), (0, dw.jsx)("p", {
                className: "CodexRedacted",
                children: Fw(`${Hw}:codexRedacted`)
              })]
            }), "" !== Pw.codexEntryHint && (0, dw.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, dw.jsx)("h4", {
                children: Fw(`${Hw}:codexHintLabel`)
              }), (0, dw.jsx)("p", {
                children: Pw.codexEntryHint
              })]
            }), (0, dw.jsx)("p", {
              className: "CodexClearance",
              children: Fw(Cw[Pw.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function bw(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Kw.m)(Gw, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tw.F)();
      if (0 === Uw.entries.length) return null;
      const Dw = Uw.entries.find((ww => ww.codexEntryId === Uw.selectedId)),
        uw = Uw.entries.filter((ww => "codexContained" === ww.codexEntryState)).length,
        jw = Uw.entries.map((ww => ww.codexEntryId)).sort().indexOf(Dw.codexEntryId) + 1;
      return (0, dw.jsxs)(Mw, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw(`${Hw}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, dw.jsx)(Xw, {
          contained: uw,
          total: Uw.entries.length
        }),
        children: [(0, dw.jsx)("div", {
          className: "BoardTiles",
          children: Uw.entries.map((ww => (0, dw.jsx)(rw, {
            entry: ww,
            selected: ww === Dw,
            onSelect: Pw.select
          }, ww.codexEntryId)))
        }), (0, dw.jsx)(Nw, {
          entry: Dw,
          fileNumber: jw
        })]
      })
    }
    var wP = Uw(472),
      PP = Uw(38744);
    class UP extends xw.e {
      constructor(ww, Pw, Uw, Fw, Dw, uw) {
        super(ww, Pw, Uw), this.requests = Fw, this.toRequest = Dw, this.predict = uw, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ww => {
          this.selectedId = ww, this.emit()
        }, this.act = (ww, Pw) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ww, Pw), this.rollBack)) return;
          const Uw = this.predict(this.board, ww, Pw);
          null !== Uw && (this.board = Uw.board, this.notice = Uw.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Fw.subscribe((() => {
          this.emit()
        }))
      }
      Gt(ww) {
        const Pw = this.messageOpens(ww);
        if (Pw && this.open) return this.board === this.confirmed && (this.board = ww), this.confirmed = ww, void this.emit();
        this.board = ww, this.confirmed = ww;
        const Uw = this.requests.settle();
        if (Pw) return this.notice = null, this.selectedId = this.openingSelection(ww), void this.show();
        const Fw = this.messageNotice(ww);
        (null !== Fw || Uw) && (this.notice = Fw), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function FP(ww, Pw) {
      return ww.loadoutCoins >= Pw.loadoutCostCoins && Pw.loadoutCostParts.every((Pw => function(ww, Pw) {
        return DP(ww, Pw).loadoutHeldPartAmount
      }(ww, Pw.loadoutPartCurrency) >= Pw.loadoutPartAmount))
    }

    function DP(ww, Pw) {
      return ww.loadoutHeldParts.find((ww => ww.loadoutHeldPartCurrency === Pw))
    }

    function uP(ww, Pw) {
      return ww.loadoutSlots.find((ww => ww.loadoutSlotKind === Pw))
    }

    function jP(ww) {
      return ww.loadoutPerks.filter((ww => ww.loadoutPerkEquipped)).length >= ww.loadoutMaxPerks
    }

    function pP(ww, Pw, Uw) {
      for (const Dw of ww.loadoutSlots) {
        const Fw = Dw.loadoutSlotOptions.find((ww => ww.loadoutOptionId === Uw));
        if (Fw) return "loadoutArmour" === Dw.loadoutSlotKind ? LP(ww, Dw, Fw, Pw) : oP(ww, Dw, Fw, Pw)
      }
      const Fw = ww.loadoutPerks.find((ww => ww.loadoutPerkId === Uw));
      return Fw ? function(ww, Pw, Uw) {
        const Fw = Pw.loadoutPerkOwned,
          Dw = Pw.loadoutPerkEquipped,
          uw = Pw.loadoutPerkName,
          jw = jP(ww);
        if ("loadoutUnlock" === Uw) {
          if (Fw || !FP(ww, Pw.loadoutPerkCost)) return null;
          const Uw = {
            ...Pw,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !jw
          };
          return {
            board: tP(eP(ww, Pw.loadoutPerkCost), Uw),
            notice: QP(jw ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", uw)
          }
        }
        if ("loadoutUpgrade" === Uw || !Fw || "loadoutEquip" === Uw === Dw || !Dw && jw) return null;
        return {
          board: tP(ww, {
            ...Pw,
            loadoutPerkEquipped: !Dw
          }),
          notice: QP(Dw ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", uw)
        }
      }(ww, Fw, Pw) : null
    }

    function oP(ww, Pw, Uw, Fw) {
      const Dw = Uw.loadoutOptionOwnedTier,
        uw = Uw.loadoutOptionName;
      if ("loadoutEquip" === Fw) return 0 === Dw ? null : {
        board: KP(ww, Pw, Uw.loadoutOptionId, null),
        notice: QP("loadoutNoticeEquipped", uw)
      };
      const jw = "loadoutUnlock" === Fw;
      if (jw && 0 !== Dw || "loadoutUpgrade" === Fw && (0 === Dw || Dw >= Uw.loadoutOptionTiers.length) || "loadoutUnequip" === Fw) return null;
      const pw = Uw.loadoutOptionTiers[Dw].loadoutTierCost;
      if (!FP(ww, pw)) return null;
      const ow = {
          ...Uw,
          loadoutOptionOwnedTier: Dw + 1
        },
        Lw = jw ? Uw.loadoutOptionId : Pw.loadoutSlotEquippedId;
      return {
        board: KP(eP(ww, pw), Pw, Lw, ow),
        notice: jw ? QP("loadoutNoticeUnlocked", uw) : QP("loadoutNoticeUpgraded", uw, Dw + 1)
      }
    }

    function LP(ww, Pw, Uw, Fw) {
      const Dw = Uw.loadoutOptionOwnedTier > 0,
        uw = Uw.loadoutOptionName;
      if ("loadoutEquip" === Fw && Dw) return {
        board: KP(ww, Pw, Uw.loadoutOptionId, null),
        notice: QP("loadoutNoticeEquipped", uw)
      };
      const jw = Uw.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Fw || Dw || !FP(ww, jw) ? null : {
        board: KP(eP(ww, jw), Pw, Uw.loadoutOptionId, {
          ...Uw,
          loadoutOptionOwnedTier: 1
        }),
        notice: QP("loadoutNoticeUnlocked", uw)
      }
    }

    function KP(ww, Pw, Uw, Fw) {
      const Dw = {
        ...Pw,
        loadoutSlotEquippedId: Uw,
        loadoutSlotOptions: Pw.loadoutSlotOptions.map((ww => null !== Fw && ww.loadoutOptionId === Fw.loadoutOptionId ? Fw : ww))
      };
      return {
        ...ww,
        loadoutSlots: ww.loadoutSlots.map((ww => ww === Pw ? Dw : ww))
      }
    }

    function tP(ww, Pw) {
      return {
        ...ww,
        loadoutPerks: ww.loadoutPerks.map((ww => ww.loadoutPerkId === Pw.loadoutPerkId ? Pw : ww))
      }
    }

    function eP(ww, Pw) {
      return {
        ...ww,
        loadoutCoins: ww.loadoutCoins - Pw.loadoutCostCoins,
        loadoutHeldParts: ww.loadoutHeldParts.map((ww => {
          const Uw = Pw.loadoutCostParts.find((Pw => Pw.loadoutPartCurrency === ww.loadoutHeldPartCurrency));
          return Uw ? {
            ...ww,
            loadoutHeldPartAmount: ww.loadoutHeldPartAmount - Uw.loadoutPartAmount
          } : ww
        }))
      }
    }

    function QP(ww, Pw) {
      return {
        loadoutNoticeKey: ww,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Pw,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const hP = "containmentLoadoutView";
    class EP extends UP {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, Uw, Fw, ((ww, Pw) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ww,
            loadoutOptionId: Pw
          }
        })), pP), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ww => {
          this.slot = ww, this.selectedId = ZP(this.board, ww), this.emit()
        }
      }
      messageOpens(ww) {
        return ww.loadoutMessageOpens
      }
      messageNotice(ww) {
        return ww.loadoutNotice
      }
      openingSelection(ww) {
        return ZP(ww, this.slot)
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

    function ZP(ww, Pw) {
      if ("loadoutPerks" === Pw) {
        var Uw;
        const Pw = ww.loadoutPerks;
        return (null !== (Uw = Pw.find((ww => ww.loadoutPerkEquipped))) && void 0 !== Uw ? Uw : Pw[0]).loadoutPerkId
      }
      return uP(ww, Pw).loadoutSlotEquippedId
    }
    const gP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var WP = Uw(38232),
      nP = Uw(1612);
    const sP = {
        loadoutPrimary: `${Hw}:loadoutSlotPrimary`,
        loadoutSecondary: `${Hw}:loadoutSlotSecondary`,
        loadoutOffensive: `${Hw}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Hw}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Hw}:loadoutSlotArmour`,
        loadoutPerks: `${Hw}:loadoutSlotPerks`
      },
      aP = {
        section: "right",
        LQ: "bottom",
        act: "top"
      },
      AP = (0, Fw.createContext)({
        step: null,
        targetRef: () => {}
      });

    function lP() {
      const {
        step: ww,
        targetRef: Pw
      } = (0, Fw.useContext)(AP);
      return (Uw, Fw) => (null === ww || void 0 === ww ? void 0 : ww.kind) === Uw && ww.id === Fw ? Pw : void 0
    }

    function dP(ww, Pw) {
      const Uw = Pw.loadoutTargetId;
      if ("loadoutPerks" === Pw.loadoutTargetSection) {
        const Pw = ww.loadoutPerks.find((ww => ww.loadoutPerkId === Uw));
        return {
          name: Pw.loadoutPerkName,
          owned: Pw.loadoutPerkOwned,
          equipped: Pw.loadoutPerkEquipped
        }
      }
      const Fw = uP(ww, Pw.loadoutTargetSection),
        Dw = Fw.loadoutSlotOptions.find((ww => ww.loadoutOptionId === Uw));
      return {
        name: Dw.loadoutOptionName,
        owned: Dw.loadoutOptionOwnedTier > 0,
        equipped: Fw.loadoutSlotEquippedId === Uw
      }
    }

    function HP(ww, Pw, Uw, Fw) {
      const [Dw, uw] = ww(`${Hw}:${Pw}`, {
        [Uw]: "\x01"
      }).split("\x01");
      return (0, dw.jsxs)(dw.Fragment, {
        children: [Dw, (0, dw.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Fw
        }), uw]
      })
    }

    function qP(ww) {
      let {
        view: Pw,
        onDismiss: Uw,
        children: Dw
      } = ww;
      const {
        t: uw
      } = (0, tw.F)(), jw = Pw.loadout, pw = Pw.open ? jw.loadoutWalkthrough.map((ww => ({
        target: ww,
        info: dP(jw, ww)
      }))).find((ww => {
        let {
          info: Pw
        } = ww;
        return !Pw.equipped
      })) : void 0;
      let ow = null,
        Lw = null;
      if (void 0 !== pw) {
        const {
          target: ww,
          info: Uw
        } = pw;
        Pw.slot !== ww.loadoutTargetSection ? (ow = {
          kind: "section",
          id: ww.loadoutTargetSection
        }, Lw = HP(uw, "loadoutWalkthroughSection", "section", uw(sP[ww.loadoutTargetSection]))) : Pw.selectedId !== ww.loadoutTargetId ? (ow = {
          kind: "LQ",
          id: ww.loadoutTargetId
        }, Lw = HP(uw, "loadoutWalkthroughPick", "name", Uw.name)) : (ow = {
          kind: "act",
          id: ww.loadoutTargetId
        }, Lw = HP(uw, Uw.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Uw.name))
      }
      const Kw = null === ow ? null : function(ww) {
          return `${ww.kind}:${ww.id}`
        }(ow),
        [ew, Qw] = (0, Fw.useState)(null),
        hw = (0, Fw.useCallback)((ww => {
          Qw((Pw => null !== ww ? {
            key: Kw,
            node: ww
          } : (null === Pw || void 0 === Pw ? void 0 : Pw.key) === Kw ? null : Pw))
        }), [Kw]),
        Ew = null !== Kw && (null === ew || void 0 === ew ? void 0 : ew.key) === Kw ? ew.node : null;
      return (0, dw.jsxs)(AP.Provider, {
        value: {
          step: ow,
          targetRef: hw
        },
        children: [Dw, null !== ow && null !== Ew && (0, dw.jsx)(MP, {
          target: Ew,
          placement: aP[ow.kind],
          onDismiss: Uw,
          children: Lw
        }, Kw)]
      })
    }

    function MP(ww) {
      let {
        target: Pw,
        placement: Uw,
        onDismiss: Dw,
        children: uw
      } = ww;
      const {
        t: jw
      } = (0, tw.F)(), pw = (0, Fw.useRef)(Pw);
      return pw.current = Pw, (0, nP.r)("popup", pw, Dw), (0, dw.jsxs)(WP.h, {
        target: Pw,
        placement: Uw,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, dw.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, dw.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: gP,
            alt: "",
            draggable: !1
          }), (0, dw.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: jw(`${Hw}:operatorName`)
          }), (0, dw.jsx)(hw.l, {
            onClick: Dw,
            ariaLabel: jw(`${Hw}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, dw.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: uw
        })]
      })
    }
    const mP = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function fP(ww) {
      let {
        cost: Pw,
        loadout: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)();
      return Pw.loadoutCostCoins <= 0 && 0 === Pw.loadoutCostParts.length ? (0, dw.jsx)("span", {
        className: "LoadoutCost",
        children: Fw(`${Hw}:loadoutFree`)
      }) : (0, dw.jsxs)("span", {
        className: "LoadoutCost",
        children: [Pw.loadoutCostCoins > 0 && (0, dw.jsx)(Bw, {
          itemName: qw,
          amount: Pw.loadoutCostCoins,
          held: Uw.loadoutCoins
        }), Pw.loadoutCostParts.map((ww => {
          const Pw = DP(Uw, ww.loadoutPartCurrency);
          return (0, dw.jsx)(Bw, {
            itemName: Pw.loadoutHeldPartItem,
            amount: ww.loadoutPartAmount,
            held: Pw.loadoutHeldPartAmount
          }, ww.loadoutPartCurrency)
        }))]
      })
    }
    const BP = {
      loadoutStatFireRate: `${Hw}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Hw}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Hw}:loadoutUnitSeconds`
    };

    function zP(ww) {
      return "loadoutStatPotency" === ww.loadoutStatKind ? (0, wP.I)(ww.loadoutStatValue) : String(ww.loadoutStatValue)
    }

    function YP(ww) {
      var Pw;
      let {
        option: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)(), Dw = Uw.loadoutOptionTiers, uw = null === (Pw = Dw[0]) || void 0 === Pw ? void 0 : Pw.loadoutTierStats.map((ww => ww.loadoutStatKind));
      if (!uw || 0 === uw.length) return null;
      const jw = Uw.loadoutOptionOwnedTier,
        pw = (ww, Pw) => {
          var Uw;
          return null === (Uw = Dw[ww]) || void 0 === Uw ? void 0 : Uw.loadoutTierStats.find((ww => ww.loadoutStatKind === Pw))
        };
      return (0, dw.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, dw.jsx)("thead", {
          children: (0, dw.jsxs)("tr", {
            children: [(0, dw.jsx)("th", {}), Dw.map(((ww, Pw) => (0, dw.jsx)("th", {
              className: Lw()({
                Current: Pw + 1 === jw,
                Next: Pw === jw
              }),
              children: Fw(`${Hw}:loadoutTier`, {
                tier: (0, wP.I)(Pw + 1)
              })
            }, Pw)))]
          })
        }), (0, dw.jsx)("tbody", {
          children: uw.map((ww => {
            const Pw = BP[ww];
            return (0, dw.jsxs)("tr", {
              children: [(0, dw.jsxs)("th", {
                scope: "row",
                children: [Fw(`${Hw}:${ww}`), Pw && (0, dw.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Fw(Pw)
                })]
              }), Dw.map(((Pw, Uw) => {
                const Fw = pw(Uw, ww),
                  Dw = Uw > 0 ? pw(Uw - 1, ww) : void 0,
                  uw = Fw && Dw ? Fw.loadoutStatValue - Dw.loadoutStatValue : 0,
                  ow = mP.has(ww) ? uw < 0 : uw > 0,
                  Kw = Uw === jw;
                return (0, dw.jsxs)("td", {
                  className: Lw()({
                    Current: Uw + 1 === jw,
                    Next: Kw,
                    Gain: ow,
                    Owned: Uw < jw
                  }),
                  children: [Kw && ow && (0, dw.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: uw < 0 ? "\u25bc" : "\u25b2"
                  }), Fw ? zP(Fw) : "-"]
                }, Uw)
              }))]
            }, ww)
          }))
        })]
      })
    }

    function SP(ww) {
      let {
        view: Pw,
        controller: Uw,
        slot: Fw,
        option: Dw
      } = ww;
      const {
        t: uw
      } = (0, tw.F)(), jw = Pw.loadout, pw = Dw.loadoutOptionOwnedTier, ow = Dw.loadoutOptionTiers.length, Lw = Fw.loadoutSlotEquippedId === Dw.loadoutOptionId, Kw = pw < ow ? Dw.loadoutOptionTiers[pw].loadoutTierCost : null, ew = null !== Kw && FP(jw, Kw), Qw = Dw.loadoutOptionId, Ew = lP();
      return (0, dw.jsxs)(dw.Fragment, {
        children: [(0, dw.jsx)(kP, {
          icon: Dw.loadoutOptionIcon,
          name: Dw.loadoutOptionName,
          status: 0 === pw ? uw(`${Hw}:loadoutLocked`) : ow > 1 ? uw(`${Hw}:loadoutTier`, {
            tier: (0, wP.I)(pw)
          }) : null,
          locked: 0 === pw,
          equipped: Lw
        }), (0, dw.jsx)("p", {
          className: "BoardDescription",
          children: Dw.loadoutOptionDescription
        }), (0, dw.jsx)(YP, {
          option: Dw
        }), (0, dw.jsxs)("div", {
          ref: Ew("act", Qw),
          className: "BoardActions",
          children: [null !== Kw && (0, dw.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, dw.jsx)(fP, {
              cost: Kw,
              loadout: jw
            }), (0, dw.jsx)(hw.n, {
              disabled: !ew || Pw.pending,
              onClick: () => {
                Uw.act(0 === pw ? "loadoutUnlock" : "loadoutUpgrade", Qw)
              },
              children: 0 === pw ? uw(`${Hw}:loadoutUnlock`) : uw(`${Hw}:loadoutUpgrade`, {
                tier: (0, wP.I)(pw + 1)
              })
            })]
          }), null === Kw && ow > 1 && (0, dw.jsx)("span", {
            className: "BoardHint",
            children: uw(`${Hw}:loadoutMaxed`)
          }), pw > 0 && !Lw && (0, dw.jsx)(hw.g, {
            disabled: Pw.pending,
            onClick: () => {
              Uw.act("loadoutEquip", Qw)
            },
            children: uw(`${Hw}:loadoutEquip`)
          })]
        })]
      })
    }

    function iP(ww) {
      let {
        view: Pw,
        controller: Uw,
        perk: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), uw = Pw.loadout, jw = jP(uw), pw = Fw.loadoutPerkId, ow = lP();
      return (0, dw.jsxs)(dw.Fragment, {
        children: [(0, dw.jsx)(kP, {
          icon: Fw.loadoutPerkIcon,
          name: Fw.loadoutPerkName,
          status: Fw.loadoutPerkOwned ? null : Dw(`${Hw}:loadoutLocked`),
          locked: !Fw.loadoutPerkOwned,
          equipped: Fw.loadoutPerkEquipped
        }), (0, dw.jsx)("p", {
          className: "BoardDescription",
          children: Fw.loadoutPerkDescription
        }), (0, dw.jsxs)("div", {
          ref: ow("act", pw),
          className: "BoardActions",
          children: [!Fw.loadoutPerkOwned && (0, dw.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, dw.jsx)(fP, {
              cost: Fw.loadoutPerkCost,
              loadout: uw
            }), (0, dw.jsx)(hw.n, {
              disabled: !FP(uw, Fw.loadoutPerkCost) || Pw.pending,
              onClick: () => {
                Uw.act("loadoutUnlock", pw)
              },
              children: Dw(`${Hw}:loadoutUnlock`)
            })]
          }), Fw.loadoutPerkOwned && !Fw.loadoutPerkEquipped && (0, dw.jsx)(hw.g, {
            disabled: jw || Pw.pending,
            onClick: () => {
              Uw.act("loadoutEquip", pw)
            },
            children: Dw(`${Hw}:loadoutEquip`)
          }), Fw.loadoutPerkOwned && !Fw.loadoutPerkEquipped && jw && (0, dw.jsx)("span", {
            className: "BoardHint",
            children: Dw(`${Hw}:loadoutSocketsFullHint`)
          }), Fw.loadoutPerkEquipped && (0, dw.jsx)(hw.W, {
            disabled: Pw.pending,
            onClick: () => {
              Uw.act("loadoutUnequip", pw)
            },
            children: Dw(`${Hw}:loadoutUnequip`)
          })]
        })]
      })
    }

    function kP(ww) {
      let {
        icon: Pw,
        name: Uw,
        status: Fw,
        locked: Dw,
        equipped: uw
      } = ww;
      const {
        t: jw
      } = (0, tw.F)();
      return (0, dw.jsxs)(iw, {
        icon: (0, dw.jsx)(mw, {
          itemName: Pw
        }),
        name: Uw,
        children: [null !== Fw && (0, dw.jsx)("span", {
          className: Lw()("LoadoutStatusText", {
            Locked: Dw
          }),
          children: Fw
        }), uw && (0, dw.jsx)("span", {
          className: "BoardBadge",
          children: jw(`${Hw}:loadoutEquippedBadge`)
        })]
      })
    }

    function xP(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const Fw = Pw.loadout;
      if ("loadoutPerks" === Pw.slot) {
        const ww = Fw.loadoutPerks.find((ww => ww.loadoutPerkId === Pw.selectedId));
        return (0, dw.jsx)("section", {
          className: "BoardDetail",
          children: ww && (0, dw.jsx)(iP, {
            view: Pw,
            controller: Uw,
            perk: ww
          })
        })
      }
      const Dw = uP(Fw, Pw.slot),
        uw = Dw.loadoutSlotOptions.find((ww => ww.loadoutOptionId === Pw.selectedId));
      return (0, dw.jsx)("section", {
        className: "BoardDetail",
        children: uw && (0, dw.jsx)(SP, {
          view: Pw,
          controller: Uw,
          slot: Dw,
          option: uw
        })
      })
    }

    function GP(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)(), Dw = Pw.loadout, uw = lP();
      return (0, dw.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Fw(`${Hw}:loadoutKit`),
        children: [Dw.loadoutSlots.map((ww => {
          const Dw = ww.loadoutSlotOptions.find((Pw => Pw.loadoutOptionId === ww.loadoutSlotEquippedId));
          return (0, dw.jsxs)("button", {
            ref: uw("section", ww.loadoutSlotKind),
            type: "button",
            className: Lw()("LoadoutKitSlot", {
              Selected: Pw.slot === ww.loadoutSlotKind
            }),
            onClick: () => {
              Uw.selectSlot(ww.loadoutSlotKind)
            },
            children: [(0, dw.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Dw && (0, dw.jsx)(mw, {
                itemName: Dw.loadoutOptionIcon
              })
            }), (0, dw.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, dw.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, dw.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Fw(sP[ww.loadoutSlotKind])
                }), Dw && (0, dw.jsx)(PP.e, {
                  owned: Dw.loadoutOptionOwnedTier,
                  total: Dw.loadoutOptionTiers.length
                })]
              }), (0, dw.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Dw || void 0 === Dw ? void 0 : Dw.loadoutOptionName
              })]
            })]
          }, ww.loadoutSlotKind)
        })), (0, dw.jsx)(vP, {
          view: Pw,
          controller: Uw
        })]
      })
    }

    function vP(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const {
        t: Fw
      } = (0, tw.F)(), Dw = Pw.loadout, uw = Dw.loadoutPerks.filter((ww => ww.loadoutPerkEquipped)), jw = lP();
      return (0, dw.jsxs)("button", {
        ref: jw("section", "loadoutPerks"),
        type: "button",
        className: Lw()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Pw.slot
        }),
        onClick: () => {
          Uw.selectSlot("loadoutPerks")
        },
        children: [(0, dw.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, dw.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Fw(sP.loadoutPerks)
          }), (0, dw.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Fw(`${Hw}:loadoutPerkCount`, {
              equipped: String(uw.length),
              max: String(Dw.loadoutMaxPerks)
            })
          })]
        }), (0, dw.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Dw.loadoutMaxPerks
          }, ((ww, Pw) => {
            const Uw = uw[Pw];
            return (0, dw.jsxs)("span", {
              className: Lw()("LoadoutSocket", {
                Filled: Uw,
                Empty: !Uw
              }),
              children: [(0, dw.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Uw && (0, dw.jsx)(mw, {
                  itemName: Uw.loadoutPerkIcon
                })
              }), (0, dw.jsx)("span", {
                className: "LoadoutSocketName",
                children: Uw ? Uw.loadoutPerkName : Fw(`${Hw}:loadoutPerkSocketEmpty`)
              })]
            }, Pw)
          }))
        })]
      })
    }

    function CP(ww) {
      let {
        icon: Pw,
        name: Uw,
        selected: Fw,
        equipped: Dw,
        locked: uw,
        ownedTier: jw,
        tiers: pw,
        buttonRef: ow,
        onSelect: Lw
      } = ww;
      const {
        t: Kw
      } = (0, tw.F)();
      return (0, dw.jsxs)(Sw, {
        icon: (0, dw.jsx)(mw, {
          itemName: Pw
        }),
        name: Uw,
        selected: Fw,
        locked: uw,
        buttonRef: ow,
        onSelect: Lw,
        children: [Dw && (0, dw.jsx)("span", {
          className: "BoardBadge",
          children: Kw(`${Hw}:loadoutEquippedBadge`)
        }), uw && (0, dw.jsx)("span", {
          className: "BoardBadge Muted",
          children: Kw(`${Hw}:loadoutLocked`)
        }), !uw && (0, dw.jsx)(PP.e, {
          owned: jw,
          total: pw
        })]
      })
    }

    function yP(ww) {
      let {
        view: Pw,
        controller: Uw
      } = ww;
      const Fw = Pw.loadout,
        Dw = lP();
      if ("loadoutPerks" === Pw.slot) return (0, dw.jsx)("div", {
        className: "BoardTiles",
        children: Fw.loadoutPerks.map((ww => (0, dw.jsx)(CP, {
          icon: ww.loadoutPerkIcon,
          name: ww.loadoutPerkName,
          selected: Pw.selectedId === ww.loadoutPerkId,
          equipped: ww.loadoutPerkEquipped,
          locked: !ww.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Dw("LQ", ww.loadoutPerkId),
          onSelect: () => {
            Uw.select(ww.loadoutPerkId)
          }
        }, ww.loadoutPerkId)))
      });
      const uw = uP(Fw, Pw.slot);
      return (0, dw.jsx)("div", {
        className: "BoardTiles",
        children: uw.loadoutSlotOptions.map((ww => (0, dw.jsx)(CP, {
          icon: ww.loadoutOptionIcon,
          name: ww.loadoutOptionName,
          selected: Pw.selectedId === ww.loadoutOptionId,
          equipped: uw.loadoutSlotEquippedId === ww.loadoutOptionId,
          locked: 0 === ww.loadoutOptionOwnedTier,
          ownedTier: ww.loadoutOptionOwnedTier,
          tiers: ww.loadoutOptionTiers.length,
          buttonRef: Dw("LQ", ww.loadoutOptionId),
          onSelect: () => {
            Uw.select(ww.loadoutOptionId)
          }
        }, ww.loadoutOptionId)))
      })
    }

    function RP(ww) {
      let {
        loadout: Pw
      } = ww;
      return (0, dw.jsx)(kw, {
        coins: Pw.loadoutCoins,
        children: Pw.loadoutHeldParts.filter((ww => ww.loadoutHeldPartAmount > 0)).map((ww => (0, dw.jsx)(Bw, {
          itemName: ww.loadoutHeldPartItem,
          amount: ww.loadoutHeldPartAmount
        }, ww.loadoutHeldPartCurrency)))
      })
    }

    function OP(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Kw.m)(hP, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tw.F)();
      if (null === Uw.loadout) return null;
      const Dw = Uw.notice;
      return (0, dw.jsx)(qP, {
        view: Uw,
        onDismiss: Pw.dismiss,
        children: (0, dw.jsxs)(Mw, {
          open: Uw.open,
          onDismiss: Pw.dismiss,
          title: Fw(`${Hw}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, dw.jsx)(RP, {
            loadout: Uw.loadout
          }),
          statusRefused: null === Dw || void 0 === Dw ? void 0 : Dw.loadoutNoticeRefused,
          status: (0, dw.jsxs)(dw.Fragment, {
            children: [(0, dw.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Fw(`${Hw}:loadoutRadioBadge`)
            }), null !== Dw && Fw(`${Hw}:${Dw.loadoutNoticeKey}`, {
              name: Dw.loadoutNoticeName,
              tier: (0, wP.I)(Dw.loadoutNoticeTier),
              max: String(Uw.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, dw.jsx)(GP, {
            view: Uw,
            controller: Pw
          }), (0, dw.jsx)(yP, {
            view: Uw,
            controller: Pw
          }), (0, dw.jsx)(xP, {
            view: Uw,
            controller: Pw
          })]
        })
      })
    }

    function cP(ww, Pw, Uw) {
      const Fw = ww.locatorEntries.find((ww => ww.locatorEntryId === Uw));
      if (!Fw) return null;
      const Dw = Fw.locatorEntryName;
      if ("locatorDisarm" === Pw) return Fw.locatorEntryArmed ? {
        board: TP(ww, null),
        notice: JP("locatorNoticeDisarmed", Dw)
      } : null;
      if ("locatorArm" === Pw) return Fw.locatorEntryOwned && !Fw.locatorEntryArmed ? {
        board: TP(ww, Uw),
        notice: JP("locatorNoticeArmed", Dw)
      } : null;
      if (Fw.locatorEntryOwned || ww.locatorCoins < Fw.locatorEntryPrice) return null;
      const uw = TP({
        ...ww,
        locatorCoins: ww.locatorCoins - Fw.locatorEntryPrice
      }, Uw);
      return {
        board: {
          ...uw,
          locatorEntries: uw.locatorEntries.map((ww => ww.locatorEntryId === Uw ? {
            ...ww,
            locatorEntryOwned: !0
          } : ww))
        },
        notice: JP("locatorNoticeBought", Dw)
      }
    }

    function TP(ww, Pw) {
      return {
        ...ww,
        locatorEntries: ww.locatorEntries.map((ww => {
          const Uw = ww.locatorEntryId === Pw;
          return ww.locatorEntryArmed === Uw ? ww : {
            ...ww,
            locatorEntryArmed: Uw
          }
        }))
      }
    }

    function JP(ww, Pw) {
      return {
        locatorNoticeKey: ww,
        locatorNoticeRefused: !1,
        locatorNoticeName: Pw
      }
    }
    const VP = "containmentLocatorView";
    class rP extends UP {
      constructor(ww, Pw, Uw, Fw) {
        super(ww, Pw, Uw, Fw, ((ww, Pw) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ww,
            locatorAnomalyId: Pw
          }
        })), cP), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ww) {
        return ww.locatorMessageOpens
      }
      messageNotice(ww) {
        return ww.locatorNotice
      }
      openingSelection(ww) {
        var Pw;
        const Uw = ww.locatorEntries;
        return (null !== (Pw = Uw.find((ww => ww.locatorEntryArmed))) && void 0 !== Pw ? Pw : Uw[0]).locatorEntryId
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
    const IP = {
        locatorContained: `${Hw}:locatorFlavourContained`,
        locatorEncountered: `${Hw}:locatorFlavourEncountered`,
        locatorUnseen: `${Hw}:locatorFlavourUnseen`
      },
      XP = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Hw}:locatorAttunedNormal`,
        codexHardOnly: `${Hw}:locatorAttunedHard`
      };

    function NP() {
      return (0, dw.jsx)(dw.Fragment, {
        children: Array.from({
          length: 5
        }, ((ww, Pw) => (0, dw.jsx)("span", {
          className: "LocatorFly",
          children: (0, dw.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Pw)))
      })
    }

    function bP(ww) {
      let {
        entry: Pw
      } = ww;
      const {
        t: Uw
      } = (0, tw.F)();
      return Pw.locatorEntryArmed ? (0, dw.jsx)("span", {
        className: "BoardBadge Armed",
        children: Uw(`${Hw}:locatorArmedBadge`)
      }) : Pw.locatorEntryOwned ? (0, dw.jsx)("span", {
        className: "BoardBadge",
        children: Uw(`${Hw}:locatorOwnedBadge`)
      }) : null
    }

    function wU(ww) {
      let {
        entry: Pw,
        coins: Uw,
        inTile: Fw = !1
      } = ww;
      return (0, dw.jsx)(Bw, {
        itemName: qw,
        amount: Pw.locatorEntryPrice,
        held: Uw,
        inTile: Fw
      })
    }

    function PU(ww) {
      let {
        view: Pw,
        controller: Uw,
        entry: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), uw = Fw.locatorEntryId, jw = Pw.locators.locatorEntries.find((ww => ww.locatorEntryArmed && ww !== Fw));
      return (0, dw.jsxs)("div", {
        className: "BoardActions",
        children: [Fw.locatorEntryArmed && (0, dw.jsx)(hw.W, {
          disabled: Pw.pending,
          onClick: () => {
            Uw.act("locatorDisarm", uw)
          },
          children: Dw(`${Hw}:locatorDisarm`)
        }), Fw.locatorEntryOwned && !Fw.locatorEntryArmed && (0, dw.jsx)(hw.g, {
          disabled: Pw.pending,
          onClick: () => {
            Uw.act("locatorArm", uw)
          },
          children: Dw(`${Hw}:locatorArm`)
        }), !Fw.locatorEntryOwned && (0, dw.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, dw.jsx)(wU, {
            entry: Fw,
            coins: Pw.locators.locatorCoins
          }), (0, dw.jsx)(hw.n, {
            disabled: Pw.locators.locatorCoins < Fw.locatorEntryPrice || Pw.pending,
            onClick: () => {
              Uw.act("locatorBuy", uw)
            },
            children: Dw(`${Hw}:locatorBuy`)
          })]
        }), jw && !Fw.locatorEntryArmed && (0, dw.jsx)("span", {
          className: "BoardHint",
          children: Dw(`${Hw}:locatorReplacesHint`, {
            name: jw.locatorEntryName
          })
        })]
      })
    }

    function UU(ww) {
      let {
        entry: Pw
      } = ww;
      return "locatorUnseen" === Pw.locatorEntryStanding ? (0, dw.jsx)(mw, {
        itemName: "Compass"
      }) : (0, dw.jsx)(fw, {
        anomalyId: Pw.locatorEntryId,
        caught: "locatorContained" === Pw.locatorEntryStanding
      })
    }

    function FU(ww) {
      let {
        view: Pw,
        controller: Uw,
        entry: Fw
      } = ww;
      const {
        t: Dw
      } = (0, tw.F)(), uw = XP[Fw.locatorEntryDifficulty];
      return (0, dw.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, dw.jsxs)("div", {
          className: Lw()("LocatorLabel", {
            Armed: Fw.locatorEntryArmed
          }),
          children: [(0, dw.jsx)(iw, {
            icon: (0, dw.jsx)(UU, {
              entry: Fw
            }),
            name: Dw(`${Hw}:locatorName`, {
              name: Fw.locatorEntryName
            }),
            children: (0, dw.jsx)(bP, {
              entry: Fw
            })
          }), (0, dw.jsx)("p", {
            className: "BoardDescription",
            children: Dw(Fw.locatorEntryArmed ? `${Hw}:locatorFlavourArmed` : IP[Fw.locatorEntryStanding])
          }), null !== uw && (0, dw.jsx)("p", {
            className: "LocatorAttuned",
            children: Dw(uw)
          }), (0, dw.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Dw(`${Hw}:locatorUsage`)
          })]
        }), (0, dw.jsx)(PU, {
          view: Pw,
          controller: Uw,
          entry: Fw
        })]
      })
    }

    function DU(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Kw.m)(VP, Pw.getSnapshot()),
        {
          t: Fw
        } = (0, tw.F)(),
        Dw = Uw.locators;
      if (null === Dw) return null;
      const uw = Dw.locatorEntries.find((ww => ww.locatorEntryId === Uw.selectedId)),
        jw = Uw.notice;
      return (0, dw.jsxs)(Mw, {
        open: Uw.open,
        onDismiss: Pw.dismiss,
        title: Fw(`${Hw}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, dw.jsx)(NP, {}),
        headerExtra: (0, dw.jsx)(kw, {
          coins: Dw.locatorCoins
        }),
        statusRefused: null === jw || void 0 === jw ? void 0 : jw.locatorNoticeRefused,
        status: (0, dw.jsxs)(dw.Fragment, {
          children: [(0, dw.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Fw(`${Hw}:locatorKeeperName`)
          }), null !== jw && Fw(`${Hw}:${jw.locatorNoticeKey}`, {
            name: jw.locatorNoticeName
          })]
        }),
        children: [(0, dw.jsx)("div", {
          className: "BoardTiles",
          children: Dw.locatorEntries.map((ww => (0, dw.jsxs)(Sw, {
            icon: (0, dw.jsx)(UU, {
              entry: ww
            }),
            name: ww.locatorEntryName,
            selected: ww === uw,
            locked: !1,
            className: Lw()("LocatorTag", {
              Armed: ww.locatorEntryArmed
            }),
            onSelect: () => {
              Pw.select(ww.locatorEntryId)
            },
            children: [(0, dw.jsx)(bP, {
              entry: ww
            }), !ww.locatorEntryOwned && (0, dw.jsx)(wU, {
              entry: ww,
              coins: Dw.locatorCoins,
              inTile: !0
            })]
          }, ww.locatorEntryId)))
        }), (0, dw.jsx)(FU, {
          view: Uw,
          controller: Pw,
          entry: uw
        })]
      })
    }

    function uU(ww) {
      let {
        loadout: Pw,
        codex: Uw,
        locator: Fw
      } = ww;
      return (0, dw.jsxs)(dw.Fragment, {
        children: [(0, dw.jsx)(OP, {
          controller: Pw
        }), (0, dw.jsx)(bw, {
          controller: Uw
        }), (0, dw.jsx)(DU, {
          controller: Fw
        })]
      })
    }
    var jU = Uw(46428);
    class pU {
      constructor(ww) {
        this.sendMessageToServer = ww, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ww, Pw) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Pw(), this.notify()
        }), jU.b), this.sendMessageToServer(ww), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ww of this.listeners) ww()
      }
    }
    var oU = Uw(66598);
    const LU = new Map([
      ["npc_general", gP],
      ["npc_tentacle_guy", oU]
    ]);

    function KU(ww) {
      const Pw = LU.get(ww);
      if (void 0 === Pw) return null;
      const Uw = document.createElement("img");
      return Uw.src = Pw, Uw.alt = "", Uw.draggable = !1, Uw.style.imageRendering = "pixelated", Uw
    }
    const tU = function() {
      let ww, Pw = !1,
        Uw = null,
        ow = null;
      const Lw = [],
        Kw = ww => {
          for (const Pw of Lw) Pw !== ww && Pw.close();
          (0, pw.K)()
        },
        tw = ww => {
          ww && (0, pw.s)()
        },
        ew = new pU((Pw => {
          ww.sendMessageToServer(Pw.messageType, Pw.data)
        })),
        Qw = new EP((ww => {
          jw.l.Kt(hP, ww, !0)
        }), Kw, tw, ew),
        hw = new vw((ww => {
          jw.l.Kt(Gw, ww, !0)
        }), Kw, tw),
        Ew = new rP((ww => {
          jw.l.Kt(VP, ww, !0)
        }), Kw, tw, ew);
      Lw.push(Qw, hw, Ew);
      return {
        onCreate: Pw => {
          ww = Pw, Uw = (0, pw.W)(null, {
            content: (0, Fw.createElement)(uU, {
              loadout: Qw,
              codex: hw,
              locator: Ew
            }),
            onClose: () => {
              for (const ww of Lw) ww.close()
            }
          }), ow = (0, uw.e)(KU)
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          "containmentLoadout" === ww ? Qw.Gt(Pw) : "containmentLoadoutClose" === ww ? Qw.isOpen() && (Qw.close(), (0, pw.o)()) : "containmentCodex" === ww ? hw.Gt(Pw) : "containmentLocator" === ww && Ew.Gt(Pw)
        },
        yt: () => {
          Pw || Dw.d.get("loadingOverlayVisible") || (Pw = !0, ww.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ww, Pw;
          null === (ww = Uw) || void 0 === ww || ww(), Uw = null, null === (Pw = ow) || void 0 === Pw || Pw(), ow = null;
          for (const Uw of Lw) Uw.dispose();
          ew.dispose()
        }
      }
    }
  },
  38238: (ww, Pw, Uw) => {
    Uw.d(Pw, {
      B: () => iw,
      F: () => kw,
      H: () => xw,
      I: () => Sw,
      L: () => Gw,
      b: () => ow,
      f: () => mw,
      i: () => pw,
      k: () => Yw,
      m: () => qw,
      p: () => Aw,
      r: () => zw,
      u: () => Bw,
      x: () => Hw
    });
    var Fw = Uw(36);
    const Dw = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      uw = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      jw = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      pw = uw.filter((ww => "docsButton" !== ww)),
      ow = jw.filter((ww => "aiHelperButton" !== ww)),
      Lw = "codeEditorTutorials",
      Kw = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      tw = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ew = null,
      Qw = null;
    const hw = new Set,
      Ew = new Set;
    let Zw = null;
    const gw = new Set,
      Ww = new Set;

    function nw() {
      Ww.forEach((ww => {
        ww()
      }))
    }

    function sw() {
      if (!ew) {
        const ww = Fw.h.getItem(Lw);
        ew = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ww && null !== ww ? ww : {}
        }
      }
      return ew
    }

    function aw(ww) {
      const Pw = sw();
      Pw[ww] || (ew = {
        ...Pw,
        [ww]: !0
      }, Fw.h.setItem(Lw, ew))
    }

    function Aw(ww) {
      return "docsOverview" === ww ? uw : "aiHelperOverview" === ww ? jw : Qw ? Dw[Qw] : []
    }

    function lw(ww) {
      return ("worldCodeButton" !== ww || !sw().worldCodeIntroShown) && !gw.has(ww)
    }

    function dw(ww) {
      var Pw;
      return (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww ? Zw.stepsDone : hw
    }

    function Hw(ww, Pw) {
      if (! function(ww) {
          return Zw ? Zw.name === ww : "welcome" === ww
        }(ww) || !lw(Pw) || dw(ww).has(Pw)) return !1;
      if (Zw) return !0;
      const Uw = Kw[Pw];
      return Uw ? !sw()[Uw] || Ew.has(Pw) : !sw()[tw[ww]]
    }

    function qw(ww) {
      var Pw;
      return null !== (Pw = Aw(ww).find((Pw => Hw(ww, Pw)))) && void 0 !== Pw ? Pw : null
    }

    function Mw(ww) {
      var Pw;
      aw(tw[ww]), (null === (Pw = Zw) || void 0 === Pw ? void 0 : Pw.name) === ww && (Zw = null)
    }

    function mw(ww) {
      const Pw = (Zw ? [Zw.name] : ["welcome", "docsOverview"]).find((Pw => qw(Pw) === ww));
      if (!Pw) return;
      dw(Pw).add(ww);
      const Uw = Kw[ww];
      Uw && (aw(Uw), Zw || Ew.add(ww)), null === qw(Pw) && Mw(Pw), nw()
    }

    function fw(ww, Pw) {
      const Uw = Aw(ww),
        Fw = dw(ww);
      for (let Dw = Uw.indexOf(Pw) - 1; Dw >= 0; Dw--)
        if (Fw.has(Uw[Dw]) && lw(Uw[Dw])) return Uw[Dw];
      return null
    }

    function Bw(ww, Pw) {
      return null !== fw(ww, Pw)
    }

    function zw(ww, Pw) {
      const Uw = fw(ww, Pw);
      Uw && (dw(ww).delete(Uw), nw())
    }

    function Yw(ww) {
      Mw(ww), "welcome" === ww && Aw("welcome").forEach((ww => {
        const Pw = Kw[ww];
        Pw && aw(Pw)
      })), nw()
    }

    function Sw(ww) {
      Zw = {
        name: ww,
        stepsDone: new Set
      }, nw()
    }

    function iw() {
      (Zw || 0 !== hw.size || 0 !== Ew.size) && (Zw = null, hw.clear(), Ew.clear(), nw())
    }

    function kw(ww, Pw) {
      const Uw = Pw ? ww : Qw === ww ? null : Qw;
      Uw !== Qw && (Qw = Uw, nw())
    }

    function xw(ww, Pw) {
      gw.has(ww) === Pw && (Pw ? gw.delete(ww) : gw.add(ww), nw())
    }

    function Gw(ww) {
      return Ww.add(ww), () => {
        Ww.delete(ww)
      }
    }
  },
  66465: (ww, Pw, Uw) => {
    var Fw = {
      "./breach-zero-uncaught.webp": 66471,
      "./breach-zero.webp": 66475,
      "./brood-father-uncaught.webp": 66478,
      "./brood-father.webp": 66481,
      "./carousel-uncaught.webp": 66489,
      "./carousel.webp": 66491,
      "./deadlock-uncaught.webp": 66498,
      "./deadlock.webp": 66502,
      "./doom-warlord-uncaught.webp": 66508,
      "./doom-warlord.webp": 66516,
      "./frost-revenant-uncaught.webp": 66525,
      "./frost-revenant.webp": 66528,
      "./hollow-choir-uncaught.webp": 66530,
      "./hollow-choir.webp": 66539,
      "./magma-warden-uncaught.webp": 66546,
      "./magma-warden.webp": 66550,
      "./patient-zero-uncaught.webp": 66554,
      "./patient-zero.webp": 66560,
      "./siege-engine-uncaught.webp": 66566,
      "./siege-engine.webp": 66572,
      "./warp-stalker-uncaught.webp": 66579,
      "./warp-stalker.webp": 66587
    };

    function Dw(ww) {
      var Pw = uw(ww);
      return Uw(Pw)
    }

    function uw(ww) {
      if (!Uw.o(Fw, ww)) {
        var Pw = new Error("Cannot find module '" + ww + "'");
        throw Pw.code = "MODULE_NOT_FOUND", Pw
      }
      return Fw[ww]
    }
    Dw.keys = function() {
      return Object.keys(Fw)
    }, Dw.resolve = uw, ww.exports = Dw, Dw.id = 66465
  },
  66471: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66475: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66478: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66481: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66489: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66491: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66498: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66502: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66508: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66516: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66525: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66528: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66530: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66539: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66546: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66550: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66554: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66560: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66566: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66572: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66579: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66587: (ww, Pw, Uw) => {
    ww.exports = Uw.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66598: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);