export const id = 18;
export const ids = [18];
export const modules = {
  64125: (rr, Wr, or) => {
    var mr = {
      "./breach-zero-uncaught.webp": 64129,
      "./breach-zero.webp": 64132,
      "./brood-father-uncaught.webp": 64136,
      "./brood-father.webp": 64142,
      "./carousel-uncaught.webp": 64147,
      "./carousel.webp": 64156,
      "./deadlock-uncaught.webp": 64158,
      "./deadlock.webp": 64166,
      "./doom-warlord-uncaught.webp": 64172,
      "./doom-warlord.webp": 64179,
      "./frost-revenant-uncaught.webp": 64185,
      "./frost-revenant.webp": 64193,
      "./hollow-choir-uncaught.webp": 64201,
      "./hollow-choir.webp": 64204,
      "./magma-warden-uncaught.webp": 64213,
      "./magma-warden.webp": 64222,
      "./patient-zero-uncaught.webp": 64231,
      "./patient-zero.webp": 64236,
      "./siege-engine-uncaught.webp": 64245,
      "./siege-engine.webp": 64248,
      "./warp-stalker-uncaught.webp": 64250,
      "./warp-stalker.webp": 64257
    };

    function xr(rr) {
      var Wr = Vr(rr);
      return or(Wr)
    }

    function Vr(rr) {
      if (!or.o(mr, rr)) {
        var Wr = new Error("Cannot find module '" + rr + "'");
        throw Wr.code = "MODULE_NOT_FOUND", Wr
      }
      return mr[rr]
    }
    xr.keys = function() {
      return Object.keys(mr)
    }, xr.resolve = Vr, rr.exports = xr, xr.id = 64125
  },
  37444: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Zr
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(1425);

    function Zr(rr) {
      let {
        owned: Wr,
        total: or
      } = rr;
      return or <= 1 ? null : (0, Vr.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: or
        }, ((rr, or) => (0, Vr.jsx)("span", {
          className: xr()("TierPip", {
            Filled: or < Wr
          })
        }, or)))
      })
    }
  },
  40720: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Fr,
      d: () => lr,
      g: () => Qr,
      j: () => Br
    });
    var mr = or(1247),
      xr = or.n(mr),
      Vr = or(68),
      Zr = or(79),
      dr = or(1625),
      Rr = or(1733),
      gr = or(1618),
      Xr = or(1407),
      nr = or(1329),
      Sr = or(40722),
      Er = or(1425);

    function Br(rr) {
      const [Wr, or] = (0, Vr.useState)((() => (0, Sr.s)(rr)));
      return (0, Vr.useEffect)((() => (or((0, Sr.s)(rr)), (0, Sr.I)((() => {
        or((0, Sr.s)(rr))
      })))), [rr]), Wr
    }

    function Nr(rr, Wr) {
      "function" === typeof rr ? rr(Wr) : rr && (rr.current = Wr)
    }

    function Ur(rr) {
      let {
        tutorial: Wr,
        step: or,
        enabled: mr = !0
      } = rr;
      const xr = Br(Wr);
      return mr && xr === or
    }

    function zr(rr, Wr) {
      const or = (0, Sr.u)(rr),
        mr = or.indexOf(Wr);
      return !or.slice(mr + 1).some((Wr => (0, Sr.y)(rr, Wr)))
    }

    function Dr(rr, Wr, or, mr) {
      let {
        tutorial: xr,
        step: Vr,
        waitForClick: Zr = !1,
        onPrevious: dr
      } = rr;
      const Rr = Wr && (0, Sr.x)(xr, Vr),
        gr = Wr && !zr(xr, Vr),
        nr = Zr ? mr : or;
      let Er = null;
      Rr ? Er = () => {
        null === dr || void 0 === dr || dr(), (0, Sr.w)(xr, Vr)
      } : gr && (Er = () => {
        (0, Sr.o)(xr)
      }), (0, Xr.s)("popup", null !== nr && void 0 !== nr ? nr : or, Er, Wr && null !== nr, null, Rr ? void 0 : "controller:menusSkipTutorial")
    }

    function pr(rr) {
      let {
        tutorial: Wr,
        step: or,
        text: mr,
        waitForClick: xr = !1,
        onPrevious: Vr
      } = rr;
      const {
        t: Zr
      } = (0, nr.v)(), dr = zr(Wr, or);
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Er.jsx)("div", {
          className: "TutorialStepText",
          children: mr
        }), (0, Er.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Sr.x)(Wr, or) && (0, Er.jsx)(Rr.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Vr || void 0 === Vr || Vr(), (0, Sr.w)(Wr, or)
            },
            children: Zr("tutorial:back")
          }), !xr && (0, Er.jsx)(Rr.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Sr.g)(or)
            },
            padDefaultFocus: !0,
            children: Zr(dr ? "tutorial:done" : "tutorial:next")
          }), !dr && (0, Er.jsx)(Rr.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Sr.o)(Wr)
            },
            children: Zr("tutorial:skip")
          })]
        })]
      })
    }
    const Kr = 6;

    function Lr(rr) {
      let {
        rect: Wr,
        margin: or
      } = rr;
      const mr = Math.max(0, Wr.top - or),
        xr = Wr.bottom + or,
        Vr = Math.max(0, Wr.left - or),
        Zr = Wr.right + or;
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: mr
          }
        }), (0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xr,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mr,
            left: 0,
            width: Vr,
            height: xr - mr
          }
        }), (0, Er.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mr,
            left: Zr,
            right: 0,
            height: xr - mr
          }
        })]
      })
    }

    function lr(rr) {
      let {
        target: Wr,
        placement: or,
        boxRef: mr,
        className: Rr,
        spotlight: Xr = !0,
        spotlightMargin: nr = Kr,
        children: Sr
      } = rr;
      const {
        getArrowProps: Br,
        getTooltipProps: Nr,
        setTooltipRef: Ur,
        setTriggerRef: zr,
        update: Dr
      } = (0, dr.e)({
        placement: or,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, nr]
      });
      (0, Vr.useLayoutEffect)((() => {
        zr(Wr)
      }), [Wr, zr]);
      const pr = function(rr, Wr) {
        const [or, mr] = (0, Vr.useState)(null);
        return (0, Vr.useEffect)((() => {
          if (!Wr || !rr) return void mr(null);
          let or = 0,
            xr = null;
          const Vr = () => {
            const Wr = rr.getBoundingClientRect();
            xr && Wr.left === xr.left && Wr.top === xr.top && Wr.width === xr.width && Wr.height === xr.height || (xr = Wr, mr(Wr)), or = requestAnimationFrame(Vr)
          };
          return Vr(), () => {
            cancelAnimationFrame(or)
          }
        }), [rr, Wr]), or
      }(Wr, Xr);
      (0, Vr.useEffect)((() => {
        null === Dr || void 0 === Dr || Dr()
      }), [pr, Dr]), (0, Vr.useEffect)((() => {
        if (Xr || !Wr || !Dr) return;
        const rr = new ResizeObserver((() => {
          Dr()
        }));
        return rr.observe(Wr), Wr.parentElement && rr.observe(Wr.parentElement), () => {
          rr.disconnect()
        }
      }), [Wr, Xr, Dr]), (0, Vr.useEffect)((() => {
        Xr && (null === Wr || void 0 === Wr || Wr.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Wr, Xr]);
      const lr = (0, Vr.useCallback)((rr => {
        Ur(rr), mr && (mr.current = rr)
      }), [Ur, mr]);
      return (0, Zr.createPortal)((0, Er.jsxs)(Er.Fragment, {
        children: [pr && (0, Er.jsx)(Lr, {
          rect: pr,
          margin: nr
        }), (0, Er.jsxs)("div", {
          ref: lr,
          ...Nr({
            className: xr()("tooltip-container SmallTextLight TutorialStep", Rr)
          }),
          children: [Sr, (0, Er.jsx)("div", {
            ...Br({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, gr.k)())
    }
    const Qr = (0, Vr.forwardRef)((function(rr, Wr) {
      let {
        placement: or = "right",
        children: mr,
        ...xr
      } = rr;
      const Zr = Ur(xr),
        dr = (0, Vr.useRef)(null),
        Rr = (0, Vr.useRef)(null);
      Dr(xr, Zr, dr, Rr);
      const [gr, Xr] = (0, Vr.useState)(null), nr = mr.ref, Sr = (0, Vr.useCallback)((rr => {
        Rr.current = rr, Xr(rr), Nr(Wr, rr), Nr(nr, rr)
      }), [Wr, nr]);
      return (0, Er.jsxs)(Er.Fragment, {
        children: [(0, Vr.cloneElement)(mr, {
          ref: Sr
        }), Zr && (0, Er.jsx)(lr, {
          target: gr,
          placement: or,
          boxRef: dr,
          children: (0, Er.jsx)(pr, {
            ...xr
          })
        })]
      })
    }));

    function Fr(rr) {
      const Wr = Ur(rr),
        or = (0, Vr.useRef)(null);
      return Dr(rr, Wr, or, null), Wr ? (0, Zr.createPortal)((0, Er.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Er.jsx)("div", {
          ref: or,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Er.jsx)(pr, {
            ...rr
          })
        })
      }), (0, gr.k)()) : null
    }
  },
  64264: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => mr
    });
    class mr {
      constructor(rr, Wr, or) {
        this.Un = rr, this.beforeOpen = Wr, this.afterClose = or, this.open = !1, this.wE = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.wE && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(rr) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(rr)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.wE = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.wE || (this.snapshot = this.buildSnapshot(), this.Un(this.snapshot))
      }
    }
  },
  64120: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => no
    });
    var mr = or(68);
    var xr = or(20),
      Vr = or(2436),
      Zr = or(25),
      dr = or(3976),
      Rr = or(1247),
      gr = or.n(Rr),
      Xr = or(1725),
      nr = or(1329),
      Sr = or(6268),
      Er = or(1749),
      Br = or(1733),
      Nr = or(2439),
      Ur = or(1618),
      zr = or(2286),
      Dr = or(2376),
      pr = or(128);
    const Kr = or(64125),
      Lr = Object.fromEntries(Kr.keys().map((rr => [rr.replace(/^\.\/(.*)\.webp$/, "$1"), Kr(rr)]))),
      lr = new Set;

    function Qr(rr, Wr) {
      const or = Wr ? rr : `${rr}-uncaught`,
        mr = (0, pr.d)(Lr, or);
      return void 0 !== mr || lr.has(or) || (lr.add(or), console.warn(`Containment Breach has no mugshot ${or}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), mr
    }
    var Fr = or(1425);
    const ar = "containmentBreach",
      Cr = "Gold Coin";

    function Ar(rr) {
      let {
        open: Wr,
        onDismiss: or,
        title: mr,
        className: xr,
        decor: Vr,
        headerExtra: Zr,
        status: dr,
        statusRefused: Rr = !1,
        children: Xr
      } = rr;
      const nr = `${xr}Title`;
      return (0, Fr.jsx)(Sr.c, {
        show: Wr,
        close: or,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Fr.jsxs)("section", {
          className: gr()("ContainmentBoardPanel", xr),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": nr,
          children: [Vr && (0, Fr.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Vr
          }), (0, Fr.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Fr.jsx)("h2", {
              id: nr,
              className: "VisuallyHidden",
              children: mr
            }), Zr, (0, Fr.jsx)(Br.k, {
              onClick: or
            })]
          }), (0, Fr.jsx)("div", {
            className: "BoardBody",
            children: Xr
          }), void 0 !== dr && (0, Fr.jsx)("footer", {
            className: gr()("BoardStatus", {
              Refused: Rr
            }),
            children: dr
          })]
        })
      })
    }

    function fr(rr) {
      let {
        itemName: Wr
      } = rr;
      return (0, Fr.jsx)(Nr.b, {
        itemName: Wr,
        amount: 0
      })
    }

    function wr(rr) {
      let {
        anomalyId: Wr,
        caught: or
      } = rr;
      const xr = (0, mr.useRef)(null);
      return (0, Er.e)(xr, !or), (0, Fr.jsx)("span", {
        ref: xr,
        className: gr()("BoardMugshot", {
          Uncaught: !or
        }),
        children: (0, Fr.jsx)("img", {
          src: Qr(Wr, or),
          alt: "",
          draggable: !1
        })
      })
    }

    function Or(rr) {
      let {
        itemName: Wr,
        amount: or,
        held: mr,
        inTile: xr = !1
      } = rr;
      return (0, Fr.jsx)(Ur.e, {
        delayShow: 200,
        hoverOnly: xr,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Fr.jsx)(hr, {
          itemName: Wr,
          amount: or,
          held: mr
        }),
        children: (0, Fr.jsxs)("span", {
          className: gr()("BoardChip", {
            Short: void 0 !== mr && mr < or
          }),
          children: [(0, Fr.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Fr.jsx)(fr, {
              itemName: Wr
            })
          }), or.toLocaleString()]
        })
      })
    }
    const kr = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function hr(rr) {
      var Wr;
      let {
        itemName: or,
        amount: mr,
        held: xr
      } = rr;
      const {
        t: Vr
      } = (0, nr.v)(), Zr = (0, Dr.h)("itemInfo", (rr => rr[or])), {
        lore: dr,
        droppedBy: Rr
      } = function(rr) {
        if ("string" !== typeof rr) return {
          lore: rr,
          droppedBy: null
        };
        const Wr = kr.exec(rr);
        return null === Wr ? {
          lore: rr,
          droppedBy: null
        } : {
          lore: "" === Wr[1] ? void 0 : Wr[1],
          droppedBy: Wr[2]
        }
      }(null === Zr || void 0 === Zr ? void 0 : Zr.description);
      return (0, Fr.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Fr.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Fr.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Fr.jsx)(fr, {
              itemName: or
            })
          }), (0, Fr.jsx)(zr.d, {
            text: null !== (Wr = null === Zr || void 0 === Zr ? void 0 : Zr.displayName) && void 0 !== Wr ? Wr : or,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== dr || null !== Rr) && (0, Fr.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== dr && (0, Fr.jsx)(zr.d, {
            text: dr,
            className: "BoardChipTooltipDescription"
          }), null !== Rr && (0, Fr.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Fr.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Vr(`${ar}:chipDroppedBy`)
            }), Rr]
          })]
        }), void 0 !== xr && (0, Fr.jsxs)("div", {
          className: gr()("BoardChipTooltipHeld", {
            Short: xr < mr
          }),
          children: [(0, Fr.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Vr(`${ar}:chipYouHave`)
          }), (0, Fr.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Fr.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: xr.toLocaleString()
            }), ` / ${mr.toLocaleString()}`]
          }), (0, Fr.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Fr.jsx)("span", {
              style: {
                width: (mr > 0 ? 100 * Math.min(1, xr / mr) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function cr(rr) {
      let {
        icon: Wr,
        name: or,
        selected: mr,
        locked: xr,
        className: Vr,
        buttonRef: Zr,
        onSelect: dr,
        children: Rr
      } = rr;
      return (0, Fr.jsxs)("button", {
        ref: Zr,
        type: "button",
        className: gr()("BoardTile", Vr, {
          Selected: mr,
          Locked: xr
        }),
        onClick: dr,
        children: [(0, Fr.jsx)("span", {
          className: "BoardTileIcon",
          children: Wr
        }), (0, Fr.jsx)("span", {
          className: "BoardTileName",
          children: or
        }), Rr]
      })
    }

    function br(rr) {
      let {
        icon: Wr,
        name: or,
        children: mr
      } = rr;
      return (0, Fr.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Fr.jsx)("span", {
          className: "BoardDetailIcon",
          children: Wr
        }), (0, Fr.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Fr.jsx)("h3", {
            children: or
          }), (0, Fr.jsx)("span", {
            className: "BoardDetailStatus",
            children: mr
          })]
        })]
      })
    }

    function Gr(rr) {
      let {
        coins: Wr,
        children: or
      } = rr;
      return (0, Fr.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Fr.jsx)(Or, {
          itemName: Cr,
          amount: Wr
        }), or]
      })
    }
    var tr = or(64264);
    const er = "containmentCodexView";
    class Ir extends tr.e {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = rr => {
          this.selectedId = rr, this.emit()
        }
      }
      Tn(rr) {
        this.entries = rr.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const vr = {
        codexAnyDifficulty: `${ar}:codexNeedsAny`,
        codexNormalOnly: `${ar}:codexNeedsNormal`,
        codexHardOnly: `${ar}:codexNeedsHard`
      },
      Mr = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Jr = {
        codexContained: `${ar}:codexContainedBadge`,
        codexEncountered: `${ar}:codexEncounteredBadge`,
        codexUnidentified: `${ar}:codexUnidentifiedBadge`
      },
      qr = ["94%", "81%", "88%", "46%", "72%"];

    function Hr(rr) {
      let {
        entry: Wr
      } = rr;
      const {
        t: or
      } = (0, nr.v)();
      return (0, Fr.jsx)("span", {
        className: gr()("BoardBadge", Mr[Wr.codexEntryState]),
        children: or(Jr[Wr.codexEntryState])
      })
    }

    function ur(rr) {
      const {
        t: Wr
      } = (0, nr.v)();
      return "codexUnidentified" === rr.codexEntryState ? Wr(`${ar}:codexUnidentifiedName`) : rr.codexEntryName
    }

    function Tr(rr) {
      let {
        entry: Wr
      } = rr;
      return "codexUnidentified" === Wr.codexEntryState ? (0, Fr.jsx)(fr, {
        itemName: "Book"
      }) : (0, Fr.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Fr.jsx)(wr, {
          anomalyId: Wr.codexEntryId,
          caught: "codexContained" === Wr.codexEntryState
        }), (0, Fr.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Yr(rr) {
      let {
        entry: Wr,
        selected: or,
        onSelect: mr
      } = rr;
      const xr = "codexUnidentified" === Wr.codexEntryState;
      return (0, Fr.jsxs)(cr, {
        icon: (0, Fr.jsx)(Tr, {
          entry: Wr
        }),
        name: ur(Wr),
        selected: or,
        locked: xr,
        className: gr()("CodexFolder", Mr[Wr.codexEntryState]),
        onSelect: () => {
          mr(Wr.codexEntryId)
        },
        children: [!xr && (0, Fr.jsx)(Hr, {
          entry: Wr
        }), xr && (0, Fr.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function sr(rr) {
      let {
        count: Wr
      } = rr;
      const or = [];
      for (let mr = Math.min(Wr, 25); mr > 0; mr -= 5) or.push(Math.min(mr, 5));
      return (0, Fr.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: or.map(((rr, Wr) => (0, Fr.jsx)("span", {
          className: gr()("CodexTallyGroup", {
            Gate: 5 === rr
          }),
          children: Array.from({
            length: Math.min(rr, 4)
          }, ((rr, Wr) => (0, Fr.jsx)("span", {
            className: "CodexTallyMark"
          }, Wr)))
        }, Wr)))
      })
    }

    function yr(rr) {
      let {
        contained: Wr,
        total: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return (0, Fr.jsxs)("div", {
        className: "CodexProgress",
        children: [mr(`${ar}:codexProgress`, {
          contained: String(Wr),
          total: String(or)
        }), (0, Fr.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Fr.jsx)("span", {
            style: {
              width: Wr / or * 100 + "%"
            }
          })
        })]
      })
    }

    function ir(rr) {
      let {
        entry: Wr,
        fileNumber: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)(), xr = "codexContained" === Wr.codexEntryState;
      return (0, Fr.jsx)("section", {
        className: "BoardDetail",
        children: (0, Fr.jsxs)("article", {
          className: gr()("CodexDossier", Mr[Wr.codexEntryState]),
          children: [(0, Fr.jsx)("span", {
            className: "CodexFileNumber",
            children: mr(`${ar}:codexFileNumber`, {
              number: String(or).padStart(3, "0")
            })
          }), (0, Fr.jsx)(br, {
            icon: (0, Fr.jsx)(Tr, {
              entry: Wr
            }),
            name: ur(Wr),
            children: (0, Fr.jsx)(Hr, {
              entry: Wr
            })
          }), xr && (0, Fr.jsxs)(Fr.Fragment, {
            children: [(0, Fr.jsx)("p", {
              className: "BoardDescription",
              children: Wr.codexEntryLore
            }), (0, Fr.jsxs)("p", {
              className: "CodexTally",
              children: [mr(`${ar}:codexContainments`, {
                count: String(Wr.codexEntryContainedCount)
              }), (0, Fr.jsx)(sr, {
                count: Wr.codexEntryContainedCount
              })]
            }), (0, Fr.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: mr(`${ar}:codexContainedBadge`)
            })]
          }), !xr && (0, Fr.jsxs)(Fr.Fragment, {
            children: [(0, Fr.jsxs)("div", {
              className: "CodexRedaction",
              children: [qr.map((rr => (0, Fr.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: rr
                }
              }, rr))), (0, Fr.jsx)("p", {
                className: "CodexRedacted",
                children: mr(`${ar}:codexRedacted`)
              })]
            }), "" !== Wr.codexEntryHint && (0, Fr.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Fr.jsx)("h4", {
                children: mr(`${ar}:codexHintLabel`)
              }), (0, Fr.jsx)("p", {
                children: Wr.codexEntryHint
              })]
            }), (0, Fr.jsx)("p", {
              className: "CodexClearance",
              children: mr(vr[Wr.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Pr(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Xr.i)(er, Wr.getSnapshot()),
        {
          t: mr
        } = (0, nr.v)();
      if (0 === or.entries.length) return null;
      const xr = or.entries.find((rr => rr.codexEntryId === or.selectedId)),
        Vr = or.entries.filter((rr => "codexContained" === rr.codexEntryState)).length,
        Zr = or.entries.map((rr => rr.codexEntryId)).sort().indexOf(xr.codexEntryId) + 1;
      return (0, Fr.jsxs)(Ar, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr(`${ar}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Fr.jsx)(yr, {
          contained: Vr,
          total: or.entries.length
        }),
        children: [(0, Fr.jsx)("div", {
          className: "BoardTiles",
          children: or.entries.map((rr => (0, Fr.jsx)(Yr, {
            entry: rr,
            selected: rr === xr,
            onSelect: Wr.select
          }, rr.codexEntryId)))
        }), (0, Fr.jsx)(ir, {
          entry: xr,
          fileNumber: Zr
        })]
      })
    }
    var jr = or(423),
      rW = or(37444);
    class WW extends tr.e {
      constructor(rr, Wr, or, mr, xr, Vr) {
        super(rr, Wr, or), this.requests = mr, this.toRequest = xr, this.predict = Vr, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = rr => {
          this.selectedId = rr, this.emit()
        }, this.act = (rr, Wr) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(rr, Wr), this.rollBack)) return;
          const or = this.predict(this.board, rr, Wr);
          null !== or && (this.board = or.board, this.notice = or.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = mr.subscribe((() => {
          this.emit()
        }))
      }
      Tn(rr) {
        const Wr = this.messageOpens(rr);
        if (Wr && this.open) return this.board === this.confirmed && (this.board = rr), this.confirmed = rr, void this.emit();
        this.board = rr, this.confirmed = rr;
        const or = this.requests.settle();
        if (Wr) return this.notice = null, this.selectedId = this.openingSelection(rr), void this.show();
        const mr = this.messageNotice(rr);
        (null !== mr || or) && (this.notice = mr), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function oW(rr, Wr) {
      return rr.loadoutCoins >= Wr.loadoutCostCoins && Wr.loadoutCostParts.every((Wr => function(rr, Wr) {
        return mW(rr, Wr).loadoutHeldPartAmount
      }(rr, Wr.loadoutPartCurrency) >= Wr.loadoutPartAmount))
    }

    function mW(rr, Wr) {
      return rr.loadoutHeldParts.find((rr => rr.loadoutHeldPartCurrency === Wr))
    }

    function xW(rr, Wr) {
      return rr.loadoutSlots.find((rr => rr.loadoutSlotKind === Wr))
    }

    function VW(rr) {
      return rr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)).length >= rr.loadoutMaxPerks
    }

    function ZW(rr, Wr, or) {
      for (const xr of rr.loadoutSlots) {
        const mr = xr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === or));
        if (mr) return "loadoutArmour" === xr.loadoutSlotKind ? RW(rr, xr, mr, Wr) : dW(rr, xr, mr, Wr)
      }
      const mr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === or));
      return mr ? function(rr, Wr, or) {
        const mr = Wr.loadoutPerkOwned,
          xr = Wr.loadoutPerkEquipped,
          Vr = Wr.loadoutPerkName,
          Zr = VW(rr);
        if ("loadoutUnlock" === or) {
          if (mr || !oW(rr, Wr.loadoutPerkCost)) return null;
          const or = {
            ...Wr,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Zr
          };
          return {
            board: XW(nW(rr, Wr.loadoutPerkCost), or),
            notice: SW(Zr ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Vr)
          }
        }
        if ("loadoutUpgrade" === or || !mr || "loadoutEquip" === or === xr || !xr && Zr) return null;
        return {
          board: XW(rr, {
            ...Wr,
            loadoutPerkEquipped: !xr
          }),
          notice: SW(xr ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Vr)
        }
      }(rr, mr, Wr) : null
    }

    function dW(rr, Wr, or, mr) {
      const xr = or.loadoutOptionOwnedTier,
        Vr = or.loadoutOptionName;
      if ("loadoutEquip" === mr) return 0 === xr ? null : {
        board: gW(rr, Wr, or.loadoutOptionId, null),
        notice: SW("loadoutNoticeEquipped", Vr)
      };
      const Zr = "loadoutUnlock" === mr;
      if (Zr && 0 !== xr || "loadoutUpgrade" === mr && (0 === xr || xr >= or.loadoutOptionTiers.length) || "loadoutUnequip" === mr) return null;
      const dr = or.loadoutOptionTiers[xr].loadoutTierCost;
      if (!oW(rr, dr)) return null;
      const Rr = {
          ...or,
          loadoutOptionOwnedTier: xr + 1
        },
        gr = Zr ? or.loadoutOptionId : Wr.loadoutSlotEquippedId;
      return {
        board: gW(nW(rr, dr), Wr, gr, Rr),
        notice: Zr ? SW("loadoutNoticeUnlocked", Vr) : SW("loadoutNoticeUpgraded", Vr, xr + 1)
      }
    }

    function RW(rr, Wr, or, mr) {
      const xr = or.loadoutOptionOwnedTier > 0,
        Vr = or.loadoutOptionName;
      if ("loadoutEquip" === mr && xr) return {
        board: gW(rr, Wr, or.loadoutOptionId, null),
        notice: SW("loadoutNoticeEquipped", Vr)
      };
      const Zr = or.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== mr || xr || !oW(rr, Zr) ? null : {
        board: gW(nW(rr, Zr), Wr, or.loadoutOptionId, {
          ...or,
          loadoutOptionOwnedTier: 1
        }),
        notice: SW("loadoutNoticeUnlocked", Vr)
      }
    }

    function gW(rr, Wr, or, mr) {
      const xr = {
        ...Wr,
        loadoutSlotEquippedId: or,
        loadoutSlotOptions: Wr.loadoutSlotOptions.map((rr => null !== mr && rr.loadoutOptionId === mr.loadoutOptionId ? mr : rr))
      };
      return {
        ...rr,
        loadoutSlots: rr.loadoutSlots.map((rr => rr === Wr ? xr : rr))
      }
    }

    function XW(rr, Wr) {
      return {
        ...rr,
        loadoutPerks: rr.loadoutPerks.map((rr => rr.loadoutPerkId === Wr.loadoutPerkId ? Wr : rr))
      }
    }

    function nW(rr, Wr) {
      return {
        ...rr,
        loadoutCoins: rr.loadoutCoins - Wr.loadoutCostCoins,
        loadoutHeldParts: rr.loadoutHeldParts.map((rr => {
          const or = Wr.loadoutCostParts.find((Wr => Wr.loadoutPartCurrency === rr.loadoutHeldPartCurrency));
          return or ? {
            ...rr,
            loadoutHeldPartAmount: rr.loadoutHeldPartAmount - or.loadoutPartAmount
          } : rr
        }))
      }
    }

    function SW(rr, Wr) {
      return {
        loadoutNoticeKey: rr,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Wr,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const EW = "containmentLoadoutView";
    class BW extends WW {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, or, mr, ((rr, Wr) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: rr,
            loadoutOptionId: Wr
          }
        })), ZW), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = rr => {
          this.slot = rr, this.selectedId = NW(this.board, rr), this.emit()
        }
      }
      messageOpens(rr) {
        return rr.loadoutMessageOpens
      }
      messageNotice(rr) {
        return rr.loadoutNotice
      }
      openingSelection(rr) {
        return NW(rr, this.slot)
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

    function NW(rr, Wr) {
      if ("loadoutPerks" === Wr) {
        var or;
        const Wr = rr.loadoutPerks;
        return (null !== (or = Wr.find((rr => rr.loadoutPerkEquipped))) && void 0 !== or ? or : Wr[0]).loadoutPerkId
      }
      return xW(rr, Wr).loadoutSlotEquippedId
    }
    const UW = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var zW = or(40720),
      DW = or(1407);
    const pW = {
        loadoutPrimary: `${ar}:loadoutSlotPrimary`,
        loadoutSecondary: `${ar}:loadoutSlotSecondary`,
        loadoutOffensive: `${ar}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${ar}:loadoutSlotSelfHelp`,
        loadoutArmour: `${ar}:loadoutSlotArmour`,
        loadoutPerks: `${ar}:loadoutSlotPerks`
      },
      KW = {
        section: "right",
        OE: "bottom",
        act: "top"
      },
      LW = (0, mr.createContext)({
        step: null,
        targetRef: () => {}
      });

    function lW() {
      const {
        step: rr,
        targetRef: Wr
      } = (0, mr.useContext)(LW);
      return (or, mr) => (null === rr || void 0 === rr ? void 0 : rr.kind) === or && rr.id === mr ? Wr : void 0
    }

    function QW(rr, Wr) {
      const or = Wr.loadoutTargetId;
      if ("loadoutPerks" === Wr.loadoutTargetSection) {
        const Wr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === or));
        return {
          name: Wr.loadoutPerkName,
          owned: Wr.loadoutPerkOwned,
          equipped: Wr.loadoutPerkEquipped
        }
      }
      const mr = xW(rr, Wr.loadoutTargetSection),
        xr = mr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === or));
      return {
        name: xr.loadoutOptionName,
        owned: xr.loadoutOptionOwnedTier > 0,
        equipped: mr.loadoutSlotEquippedId === or
      }
    }

    function FW(rr, Wr, or, mr) {
      const [xr, Vr] = rr(`${ar}:${Wr}`, {
        [or]: "\x01"
      }).split("\x01");
      return (0, Fr.jsxs)(Fr.Fragment, {
        children: [xr, (0, Fr.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: mr
        }), Vr]
      })
    }

    function aW(rr) {
      let {
        view: Wr,
        onDismiss: or,
        children: xr
      } = rr;
      const {
        t: Vr
      } = (0, nr.v)(), Zr = Wr.loadout, dr = Wr.open ? Zr.loadoutWalkthrough.map((rr => ({
        target: rr,
        info: QW(Zr, rr)
      }))).find((rr => {
        let {
          info: Wr
        } = rr;
        return !Wr.equipped
      })) : void 0;
      let Rr = null,
        gr = null;
      if (void 0 !== dr) {
        const {
          target: rr,
          info: or
        } = dr;
        Wr.slot !== rr.loadoutTargetSection ? (Rr = {
          kind: "section",
          id: rr.loadoutTargetSection
        }, gr = FW(Vr, "loadoutWalkthroughSection", "section", Vr(pW[rr.loadoutTargetSection]))) : Wr.selectedId !== rr.loadoutTargetId ? (Rr = {
          kind: "OE",
          id: rr.loadoutTargetId
        }, gr = FW(Vr, "loadoutWalkthroughPick", "name", or.name)) : (Rr = {
          kind: "act",
          id: rr.loadoutTargetId
        }, gr = FW(Vr, or.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", or.name))
      }
      const Xr = null === Rr ? null : function(rr) {
          return `${rr.kind}:${rr.id}`
        }(Rr),
        [Sr, Er] = (0, mr.useState)(null),
        Br = (0, mr.useCallback)((rr => {
          Er((Wr => null !== rr ? {
            key: Xr,
            node: rr
          } : (null === Wr || void 0 === Wr ? void 0 : Wr.key) === Xr ? null : Wr))
        }), [Xr]),
        Nr = null !== Xr && (null === Sr || void 0 === Sr ? void 0 : Sr.key) === Xr ? Sr.node : null;
      return (0, Fr.jsxs)(LW.Provider, {
        value: {
          step: Rr,
          targetRef: Br
        },
        children: [xr, null !== Rr && null !== Nr && (0, Fr.jsx)(CW, {
          target: Nr,
          placement: KW[Rr.kind],
          onDismiss: or,
          children: gr
        }, Xr)]
      })
    }

    function CW(rr) {
      let {
        target: Wr,
        placement: or,
        onDismiss: xr,
        children: Vr
      } = rr;
      const {
        t: Zr
      } = (0, nr.v)(), dr = (0, mr.useRef)(Wr);
      return dr.current = Wr, (0, DW.s)("popup", dr, xr), (0, Fr.jsxs)(zW.d, {
        target: Wr,
        placement: or,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Fr.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Fr.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: UW,
            alt: "",
            draggable: !1
          }), (0, Fr.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Zr(`${ar}:operatorName`)
          }), (0, Fr.jsx)(Br.k, {
            onClick: xr,
            ariaLabel: Zr(`${ar}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Fr.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Vr
        })]
      })
    }
    const AW = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function fW(rr) {
      let {
        cost: Wr,
        loadout: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)();
      return Wr.loadoutCostCoins <= 0 && 0 === Wr.loadoutCostParts.length ? (0, Fr.jsx)("span", {
        className: "LoadoutCost",
        children: mr(`${ar}:loadoutFree`)
      }) : (0, Fr.jsxs)("span", {
        className: "LoadoutCost",
        children: [Wr.loadoutCostCoins > 0 && (0, Fr.jsx)(Or, {
          itemName: Cr,
          amount: Wr.loadoutCostCoins,
          held: or.loadoutCoins
        }), Wr.loadoutCostParts.map((rr => {
          const Wr = mW(or, rr.loadoutPartCurrency);
          return (0, Fr.jsx)(Or, {
            itemName: Wr.loadoutHeldPartItem,
            amount: rr.loadoutPartAmount,
            held: Wr.loadoutHeldPartAmount
          }, rr.loadoutPartCurrency)
        }))]
      })
    }
    const wW = {
      loadoutStatFireRate: `${ar}:loadoutUnitPerMinute`,
      loadoutStatReload: `${ar}:loadoutUnitSeconds`,
      loadoutStatResupply: `${ar}:loadoutUnitSeconds`
    };

    function OW(rr) {
      return "loadoutStatPotency" === rr.loadoutStatKind ? (0, jr.S)(rr.loadoutStatValue) : String(rr.loadoutStatValue)
    }

    function kW(rr) {
      var Wr;
      let {
        option: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)(), xr = or.loadoutOptionTiers, Vr = null === (Wr = xr[0]) || void 0 === Wr ? void 0 : Wr.loadoutTierStats.map((rr => rr.loadoutStatKind));
      if (!Vr || 0 === Vr.length) return null;
      const Zr = or.loadoutOptionOwnedTier,
        dr = (rr, Wr) => {
          var or;
          return null === (or = xr[rr]) || void 0 === or ? void 0 : or.loadoutTierStats.find((rr => rr.loadoutStatKind === Wr))
        };
      return (0, Fr.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Fr.jsx)("thead", {
          children: (0, Fr.jsxs)("tr", {
            children: [(0, Fr.jsx)("th", {}), xr.map(((rr, Wr) => (0, Fr.jsx)("th", {
              className: gr()({
                Current: Wr + 1 === Zr,
                Next: Wr === Zr
              }),
              children: mr(`${ar}:loadoutTier`, {
                tier: (0, jr.S)(Wr + 1)
              })
            }, Wr)))]
          })
        }), (0, Fr.jsx)("tbody", {
          children: Vr.map((rr => {
            const Wr = wW[rr];
            return (0, Fr.jsxs)("tr", {
              children: [(0, Fr.jsxs)("th", {
                scope: "row",
                children: [mr(`${ar}:${rr}`), Wr && (0, Fr.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: mr(Wr)
                })]
              }), xr.map(((Wr, or) => {
                const mr = dr(or, rr),
                  xr = or > 0 ? dr(or - 1, rr) : void 0,
                  Vr = mr && xr ? mr.loadoutStatValue - xr.loadoutStatValue : 0,
                  Rr = AW.has(rr) ? Vr < 0 : Vr > 0,
                  Xr = or === Zr;
                return (0, Fr.jsxs)("td", {
                  className: gr()({
                    Current: or + 1 === Zr,
                    Next: Xr,
                    Gain: Rr,
                    Owned: or < Zr
                  }),
                  children: [Xr && Rr && (0, Fr.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Vr < 0 ? "\u25bc" : "\u25b2"
                  }), mr ? OW(mr) : "-"]
                }, or)
              }))]
            }, rr)
          }))
        })]
      })
    }

    function hW(rr) {
      let {
        view: Wr,
        controller: or,
        slot: mr,
        option: xr
      } = rr;
      const {
        t: Vr
      } = (0, nr.v)(), Zr = Wr.loadout, dr = xr.loadoutOptionOwnedTier, Rr = xr.loadoutOptionTiers.length, gr = mr.loadoutSlotEquippedId === xr.loadoutOptionId, Xr = dr < Rr ? xr.loadoutOptionTiers[dr].loadoutTierCost : null, Sr = null !== Xr && oW(Zr, Xr), Er = xr.loadoutOptionId, Nr = lW();
      return (0, Fr.jsxs)(Fr.Fragment, {
        children: [(0, Fr.jsx)(bW, {
          icon: xr.loadoutOptionIcon,
          name: xr.loadoutOptionName,
          status: 0 === dr ? Vr(`${ar}:loadoutLocked`) : Rr > 1 ? Vr(`${ar}:loadoutTier`, {
            tier: (0, jr.S)(dr)
          }) : null,
          locked: 0 === dr,
          equipped: gr
        }), (0, Fr.jsx)("p", {
          className: "BoardDescription",
          children: xr.loadoutOptionDescription
        }), (0, Fr.jsx)(kW, {
          option: xr
        }), (0, Fr.jsxs)("div", {
          ref: Nr("act", Er),
          className: "BoardActions",
          children: [null !== Xr && (0, Fr.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Fr.jsx)(fW, {
              cost: Xr,
              loadout: Zr
            }), (0, Fr.jsx)(Br.n, {
              disabled: !Sr || Wr.pending,
              onClick: () => {
                or.act(0 === dr ? "loadoutUnlock" : "loadoutUpgrade", Er)
              },
              children: 0 === dr ? Vr(`${ar}:loadoutUnlock`) : Vr(`${ar}:loadoutUpgrade`, {
                tier: (0, jr.S)(dr + 1)
              })
            })]
          }), null === Xr && Rr > 1 && (0, Fr.jsx)("span", {
            className: "BoardHint",
            children: Vr(`${ar}:loadoutMaxed`)
          }), dr > 0 && !gr && (0, Fr.jsx)(Br.e, {
            disabled: Wr.pending,
            onClick: () => {
              or.act("loadoutEquip", Er)
            },
            children: Vr(`${ar}:loadoutEquip`)
          })]
        })]
      })
    }

    function cW(rr) {
      let {
        view: Wr,
        controller: or,
        perk: mr
      } = rr;
      const {
        t: xr
      } = (0, nr.v)(), Vr = Wr.loadout, Zr = VW(Vr), dr = mr.loadoutPerkId, Rr = lW();
      return (0, Fr.jsxs)(Fr.Fragment, {
        children: [(0, Fr.jsx)(bW, {
          icon: mr.loadoutPerkIcon,
          name: mr.loadoutPerkName,
          status: mr.loadoutPerkOwned ? null : xr(`${ar}:loadoutLocked`),
          locked: !mr.loadoutPerkOwned,
          equipped: mr.loadoutPerkEquipped
        }), (0, Fr.jsx)("p", {
          className: "BoardDescription",
          children: mr.loadoutPerkDescription
        }), (0, Fr.jsxs)("div", {
          ref: Rr("act", dr),
          className: "BoardActions",
          children: [!mr.loadoutPerkOwned && (0, Fr.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Fr.jsx)(fW, {
              cost: mr.loadoutPerkCost,
              loadout: Vr
            }), (0, Fr.jsx)(Br.n, {
              disabled: !oW(Vr, mr.loadoutPerkCost) || Wr.pending,
              onClick: () => {
                or.act("loadoutUnlock", dr)
              },
              children: xr(`${ar}:loadoutUnlock`)
            })]
          }), mr.loadoutPerkOwned && !mr.loadoutPerkEquipped && (0, Fr.jsx)(Br.e, {
            disabled: Zr || Wr.pending,
            onClick: () => {
              or.act("loadoutEquip", dr)
            },
            children: xr(`${ar}:loadoutEquip`)
          }), mr.loadoutPerkOwned && !mr.loadoutPerkEquipped && Zr && (0, Fr.jsx)("span", {
            className: "BoardHint",
            children: xr(`${ar}:loadoutSocketsFullHint`)
          }), mr.loadoutPerkEquipped && (0, Fr.jsx)(Br.cb, {
            disabled: Wr.pending,
            onClick: () => {
              or.act("loadoutUnequip", dr)
            },
            children: xr(`${ar}:loadoutUnequip`)
          })]
        })]
      })
    }

    function bW(rr) {
      let {
        icon: Wr,
        name: or,
        status: mr,
        locked: xr,
        equipped: Vr
      } = rr;
      const {
        t: Zr
      } = (0, nr.v)();
      return (0, Fr.jsxs)(br, {
        icon: (0, Fr.jsx)(fr, {
          itemName: Wr
        }),
        name: or,
        children: [null !== mr && (0, Fr.jsx)("span", {
          className: gr()("LoadoutStatusText", {
            Locked: xr
          }),
          children: mr
        }), Vr && (0, Fr.jsx)("span", {
          className: "BoardBadge",
          children: Zr(`${ar}:loadoutEquippedBadge`)
        })]
      })
    }

    function GW(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const mr = Wr.loadout;
      if ("loadoutPerks" === Wr.slot) {
        const rr = mr.loadoutPerks.find((rr => rr.loadoutPerkId === Wr.selectedId));
        return (0, Fr.jsx)("section", {
          className: "BoardDetail",
          children: rr && (0, Fr.jsx)(cW, {
            view: Wr,
            controller: or,
            perk: rr
          })
        })
      }
      const xr = xW(mr, Wr.slot),
        Vr = xr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === Wr.selectedId));
      return (0, Fr.jsx)("section", {
        className: "BoardDetail",
        children: Vr && (0, Fr.jsx)(hW, {
          view: Wr,
          controller: or,
          slot: xr,
          option: Vr
        })
      })
    }

    function tW(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)(), xr = Wr.loadout, Vr = lW();
      return (0, Fr.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": mr(`${ar}:loadoutKit`),
        children: [xr.loadoutSlots.map((rr => {
          const xr = rr.loadoutSlotOptions.find((Wr => Wr.loadoutOptionId === rr.loadoutSlotEquippedId));
          return (0, Fr.jsxs)("button", {
            ref: Vr("section", rr.loadoutSlotKind),
            type: "button",
            className: gr()("LoadoutKitSlot", {
              Selected: Wr.slot === rr.loadoutSlotKind
            }),
            onClick: () => {
              or.selectSlot(rr.loadoutSlotKind)
            },
            children: [(0, Fr.jsx)("span", {
              className: "LoadoutKitIcon",
              children: xr && (0, Fr.jsx)(fr, {
                itemName: xr.loadoutOptionIcon
              })
            }), (0, Fr.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Fr.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Fr.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: mr(pW[rr.loadoutSlotKind])
                }), xr && (0, Fr.jsx)(rW.b, {
                  owned: xr.loadoutOptionOwnedTier,
                  total: xr.loadoutOptionTiers.length
                })]
              }), (0, Fr.jsx)("span", {
                className: "LoadoutKitName",
                children: null === xr || void 0 === xr ? void 0 : xr.loadoutOptionName
              })]
            })]
          }, rr.loadoutSlotKind)
        })), (0, Fr.jsx)(eW, {
          view: Wr,
          controller: or
        })]
      })
    }

    function eW(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const {
        t: mr
      } = (0, nr.v)(), xr = Wr.loadout, Vr = xr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)), Zr = lW();
      return (0, Fr.jsxs)("button", {
        ref: Zr("section", "loadoutPerks"),
        type: "button",
        className: gr()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Wr.slot
        }),
        onClick: () => {
          or.selectSlot("loadoutPerks")
        },
        children: [(0, Fr.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Fr.jsx)("span", {
            className: "LoadoutKitLabel",
            children: mr(pW.loadoutPerks)
          }), (0, Fr.jsx)("span", {
            className: "LoadoutPerkCount",
            children: mr(`${ar}:loadoutPerkCount`, {
              equipped: String(Vr.length),
              max: String(xr.loadoutMaxPerks)
            })
          })]
        }), (0, Fr.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: xr.loadoutMaxPerks
          }, ((rr, Wr) => {
            const or = Vr[Wr];
            return (0, Fr.jsxs)("span", {
              className: gr()("LoadoutSocket", {
                Filled: or,
                Empty: !or
              }),
              children: [(0, Fr.jsx)("span", {
                className: "LoadoutSocketWell",
                children: or && (0, Fr.jsx)(fr, {
                  itemName: or.loadoutPerkIcon
                })
              }), (0, Fr.jsx)("span", {
                className: "LoadoutSocketName",
                children: or ? or.loadoutPerkName : mr(`${ar}:loadoutPerkSocketEmpty`)
              })]
            }, Wr)
          }))
        })]
      })
    }

    function IW(rr) {
      let {
        icon: Wr,
        name: or,
        selected: mr,
        equipped: xr,
        locked: Vr,
        ownedTier: Zr,
        tiers: dr,
        buttonRef: Rr,
        onSelect: gr
      } = rr;
      const {
        t: Xr
      } = (0, nr.v)();
      return (0, Fr.jsxs)(cr, {
        icon: (0, Fr.jsx)(fr, {
          itemName: Wr
        }),
        name: or,
        selected: mr,
        locked: Vr,
        buttonRef: Rr,
        onSelect: gr,
        children: [xr && (0, Fr.jsx)("span", {
          className: "BoardBadge",
          children: Xr(`${ar}:loadoutEquippedBadge`)
        }), Vr && (0, Fr.jsx)("span", {
          className: "BoardBadge Muted",
          children: Xr(`${ar}:loadoutLocked`)
        }), !Vr && (0, Fr.jsx)(rW.b, {
          owned: Zr,
          total: dr
        })]
      })
    }

    function vW(rr) {
      let {
        view: Wr,
        controller: or
      } = rr;
      const mr = Wr.loadout,
        xr = lW();
      if ("loadoutPerks" === Wr.slot) return (0, Fr.jsx)("div", {
        className: "BoardTiles",
        children: mr.loadoutPerks.map((rr => (0, Fr.jsx)(IW, {
          icon: rr.loadoutPerkIcon,
          name: rr.loadoutPerkName,
          selected: Wr.selectedId === rr.loadoutPerkId,
          equipped: rr.loadoutPerkEquipped,
          locked: !rr.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: xr("OE", rr.loadoutPerkId),
          onSelect: () => {
            or.select(rr.loadoutPerkId)
          }
        }, rr.loadoutPerkId)))
      });
      const Vr = xW(mr, Wr.slot);
      return (0, Fr.jsx)("div", {
        className: "BoardTiles",
        children: Vr.loadoutSlotOptions.map((rr => (0, Fr.jsx)(IW, {
          icon: rr.loadoutOptionIcon,
          name: rr.loadoutOptionName,
          selected: Wr.selectedId === rr.loadoutOptionId,
          equipped: Vr.loadoutSlotEquippedId === rr.loadoutOptionId,
          locked: 0 === rr.loadoutOptionOwnedTier,
          ownedTier: rr.loadoutOptionOwnedTier,
          tiers: rr.loadoutOptionTiers.length,
          buttonRef: xr("OE", rr.loadoutOptionId),
          onSelect: () => {
            or.select(rr.loadoutOptionId)
          }
        }, rr.loadoutOptionId)))
      })
    }

    function MW(rr) {
      let {
        loadout: Wr
      } = rr;
      return (0, Fr.jsx)(Gr, {
        coins: Wr.loadoutCoins,
        children: Wr.loadoutHeldParts.filter((rr => rr.loadoutHeldPartAmount > 0)).map((rr => (0, Fr.jsx)(Or, {
          itemName: rr.loadoutHeldPartItem,
          amount: rr.loadoutHeldPartAmount
        }, rr.loadoutHeldPartCurrency)))
      })
    }

    function JW(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Xr.i)(EW, Wr.getSnapshot()),
        {
          t: mr
        } = (0, nr.v)();
      if (null === or.loadout) return null;
      const xr = or.notice;
      return (0, Fr.jsx)(aW, {
        view: or,
        onDismiss: Wr.dismiss,
        children: (0, Fr.jsxs)(Ar, {
          open: or.open,
          onDismiss: Wr.dismiss,
          title: mr(`${ar}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Fr.jsx)(MW, {
            loadout: or.loadout
          }),
          statusRefused: null === xr || void 0 === xr ? void 0 : xr.loadoutNoticeRefused,
          status: (0, Fr.jsxs)(Fr.Fragment, {
            children: [(0, Fr.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: mr(`${ar}:loadoutRadioBadge`)
            }), null !== xr && mr(`${ar}:${xr.loadoutNoticeKey}`, {
              name: xr.loadoutNoticeName,
              tier: (0, jr.S)(xr.loadoutNoticeTier),
              max: String(or.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Fr.jsx)(tW, {
            view: or,
            controller: Wr
          }), (0, Fr.jsx)(vW, {
            view: or,
            controller: Wr
          }), (0, Fr.jsx)(GW, {
            view: or,
            controller: Wr
          })]
        })
      })
    }

    function qW(rr, Wr, or) {
      const mr = rr.locatorEntries.find((rr => rr.locatorEntryId === or));
      if (!mr) return null;
      const xr = mr.locatorEntryName;
      if ("locatorDisarm" === Wr) return mr.locatorEntryArmed ? {
        board: HW(rr, null),
        notice: uW("locatorNoticeDisarmed", xr)
      } : null;
      if ("locatorArm" === Wr) return mr.locatorEntryOwned && !mr.locatorEntryArmed ? {
        board: HW(rr, or),
        notice: uW("locatorNoticeArmed", xr)
      } : null;
      if (mr.locatorEntryOwned || rr.locatorCoins < mr.locatorEntryPrice) return null;
      const Vr = HW({
        ...rr,
        locatorCoins: rr.locatorCoins - mr.locatorEntryPrice
      }, or);
      return {
        board: {
          ...Vr,
          locatorEntries: Vr.locatorEntries.map((rr => rr.locatorEntryId === or ? {
            ...rr,
            locatorEntryOwned: !0
          } : rr))
        },
        notice: uW("locatorNoticeBought", xr)
      }
    }

    function HW(rr, Wr) {
      return {
        ...rr,
        locatorEntries: rr.locatorEntries.map((rr => {
          const or = rr.locatorEntryId === Wr;
          return rr.locatorEntryArmed === or ? rr : {
            ...rr,
            locatorEntryArmed: or
          }
        }))
      }
    }

    function uW(rr, Wr) {
      return {
        locatorNoticeKey: rr,
        locatorNoticeRefused: !1,
        locatorNoticeName: Wr
      }
    }
    const TW = "containmentLocatorView";
    class YW extends WW {
      constructor(rr, Wr, or, mr) {
        super(rr, Wr, or, mr, ((rr, Wr) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: rr,
            locatorAnomalyId: Wr
          }
        })), qW), this.snapshot = this.buildSnapshot()
      }
      messageOpens(rr) {
        return rr.locatorMessageOpens
      }
      messageNotice(rr) {
        return rr.locatorNotice
      }
      openingSelection(rr) {
        var Wr;
        const or = rr.locatorEntries;
        return (null !== (Wr = or.find((rr => rr.locatorEntryArmed))) && void 0 !== Wr ? Wr : or[0]).locatorEntryId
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
    const sW = {
        locatorContained: `${ar}:locatorFlavourContained`,
        locatorEncountered: `${ar}:locatorFlavourEncountered`,
        locatorUnseen: `${ar}:locatorFlavourUnseen`
      },
      yW = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${ar}:locatorAttunedNormal`,
        codexHardOnly: `${ar}:locatorAttunedHard`
      };

    function iW() {
      return (0, Fr.jsx)(Fr.Fragment, {
        children: Array.from({
          length: 5
        }, ((rr, Wr) => (0, Fr.jsx)("span", {
          className: "LocatorFly",
          children: (0, Fr.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Wr)))
      })
    }

    function PW(rr) {
      let {
        entry: Wr
      } = rr;
      const {
        t: or
      } = (0, nr.v)();
      return Wr.locatorEntryArmed ? (0, Fr.jsx)("span", {
        className: "BoardBadge Armed",
        children: or(`${ar}:locatorArmedBadge`)
      }) : Wr.locatorEntryOwned ? (0, Fr.jsx)("span", {
        className: "BoardBadge",
        children: or(`${ar}:locatorOwnedBadge`)
      }) : null
    }

    function jW(rr) {
      let {
        entry: Wr,
        coins: or,
        inTile: mr = !1
      } = rr;
      return (0, Fr.jsx)(Or, {
        itemName: Cr,
        amount: Wr.locatorEntryPrice,
        held: or,
        inTile: mr
      })
    }

    function ro(rr) {
      let {
        view: Wr,
        controller: or,
        entry: mr
      } = rr;
      const {
        t: xr
      } = (0, nr.v)(), Vr = mr.locatorEntryId, Zr = Wr.locators.locatorEntries.find((rr => rr.locatorEntryArmed && rr !== mr));
      return (0, Fr.jsxs)("div", {
        className: "BoardActions",
        children: [mr.locatorEntryArmed && (0, Fr.jsx)(Br.cb, {
          disabled: Wr.pending,
          onClick: () => {
            or.act("locatorDisarm", Vr)
          },
          children: xr(`${ar}:locatorDisarm`)
        }), mr.locatorEntryOwned && !mr.locatorEntryArmed && (0, Fr.jsx)(Br.e, {
          disabled: Wr.pending,
          onClick: () => {
            or.act("locatorArm", Vr)
          },
          children: xr(`${ar}:locatorArm`)
        }), !mr.locatorEntryOwned && (0, Fr.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Fr.jsx)(jW, {
            entry: mr,
            coins: Wr.locators.locatorCoins
          }), (0, Fr.jsx)(Br.n, {
            disabled: Wr.locators.locatorCoins < mr.locatorEntryPrice || Wr.pending,
            onClick: () => {
              or.act("locatorBuy", Vr)
            },
            children: xr(`${ar}:locatorBuy`)
          })]
        }), Zr && !mr.locatorEntryArmed && (0, Fr.jsx)("span", {
          className: "BoardHint",
          children: xr(`${ar}:locatorReplacesHint`, {
            name: Zr.locatorEntryName
          })
        })]
      })
    }

    function Wo(rr) {
      let {
        entry: Wr
      } = rr;
      return "locatorUnseen" === Wr.locatorEntryStanding ? (0, Fr.jsx)(fr, {
        itemName: "Compass"
      }) : (0, Fr.jsx)(wr, {
        anomalyId: Wr.locatorEntryId,
        caught: "locatorContained" === Wr.locatorEntryStanding
      })
    }

    function oo(rr) {
      let {
        view: Wr,
        controller: or,
        entry: mr
      } = rr;
      const {
        t: xr
      } = (0, nr.v)(), Vr = yW[mr.locatorEntryDifficulty];
      return (0, Fr.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Fr.jsxs)("div", {
          className: gr()("LocatorLabel", {
            Armed: mr.locatorEntryArmed
          }),
          children: [(0, Fr.jsx)(br, {
            icon: (0, Fr.jsx)(Wo, {
              entry: mr
            }),
            name: xr(`${ar}:locatorName`, {
              name: mr.locatorEntryName
            }),
            children: (0, Fr.jsx)(PW, {
              entry: mr
            })
          }), (0, Fr.jsx)("p", {
            className: "BoardDescription",
            children: xr(mr.locatorEntryArmed ? `${ar}:locatorFlavourArmed` : sW[mr.locatorEntryStanding])
          }), null !== Vr && (0, Fr.jsx)("p", {
            className: "LocatorAttuned",
            children: xr(Vr)
          }), (0, Fr.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: xr(`${ar}:locatorUsage`)
          })]
        }), (0, Fr.jsx)(ro, {
          view: Wr,
          controller: or,
          entry: mr
        })]
      })
    }

    function mo(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, Xr.i)(TW, Wr.getSnapshot()),
        {
          t: mr
        } = (0, nr.v)(),
        xr = or.locators;
      if (null === xr) return null;
      const Vr = xr.locatorEntries.find((rr => rr.locatorEntryId === or.selectedId)),
        Zr = or.notice;
      return (0, Fr.jsxs)(Ar, {
        open: or.open,
        onDismiss: Wr.dismiss,
        title: mr(`${ar}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Fr.jsx)(iW, {}),
        headerExtra: (0, Fr.jsx)(Gr, {
          coins: xr.locatorCoins
        }),
        statusRefused: null === Zr || void 0 === Zr ? void 0 : Zr.locatorNoticeRefused,
        status: (0, Fr.jsxs)(Fr.Fragment, {
          children: [(0, Fr.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: mr(`${ar}:locatorKeeperName`)
          }), null !== Zr && mr(`${ar}:${Zr.locatorNoticeKey}`, {
            name: Zr.locatorNoticeName
          })]
        }),
        children: [(0, Fr.jsx)("div", {
          className: "BoardTiles",
          children: xr.locatorEntries.map((rr => (0, Fr.jsxs)(cr, {
            icon: (0, Fr.jsx)(Wo, {
              entry: rr
            }),
            name: rr.locatorEntryName,
            selected: rr === Vr,
            locked: !1,
            className: gr()("LocatorTag", {
              Armed: rr.locatorEntryArmed
            }),
            onSelect: () => {
              Wr.select(rr.locatorEntryId)
            },
            children: [(0, Fr.jsx)(PW, {
              entry: rr
            }), !rr.locatorEntryOwned && (0, Fr.jsx)(jW, {
              entry: rr,
              coins: xr.locatorCoins,
              inTile: !0
            })]
          }, rr.locatorEntryId)))
        }), (0, Fr.jsx)(oo, {
          view: or,
          controller: Wr,
          entry: Vr
        })]
      })
    }

    function xo(rr) {
      let {
        loadout: Wr,
        codex: or,
        locator: mr
      } = rr;
      return (0, Fr.jsxs)(Fr.Fragment, {
        children: [(0, Fr.jsx)(JW, {
          controller: Wr
        }), (0, Fr.jsx)(Pr, {
          controller: or
        }), (0, Fr.jsx)(mo, {
          controller: mr
        })]
      })
    }
    var Vo = or(44183);
    class Zo {
      constructor(rr) {
        this.sendMessageToServer = rr, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(rr, Wr) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Wr(), this.notify()
        }), Vo.b), this.sendMessageToServer(rr), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const rr of this.listeners) rr()
      }
    }
    var Ro = or(64268);
    const go = new Map([
      ["npc_general", UW],
      ["npc_tentacle_guy", Ro]
    ]);

    function Xo(rr) {
      const Wr = go.get(rr);
      if (void 0 === Wr) return null;
      const or = document.createElement("img");
      return or.src = Wr, or.alt = "", or.draggable = !1, or.style.imageRendering = "pixelated", or
    }
    const no = function() {
      let rr, Wr = !1,
        or = null,
        Rr = null;
      const gr = [],
        Xr = rr => {
          for (const Wr of gr) Wr !== rr && Wr.close();
          (0, dr.C)()
        },
        nr = rr => {
          rr && (0, dr.o)()
        },
        Sr = new Zo((Wr => {
          rr.sendMessageToServer(Wr.messageType, Wr.data)
        })),
        Er = new BW((rr => {
          Zr.l.Un(EW, rr, !0)
        }), Xr, nr, Sr),
        Br = new Ir((rr => {
          Zr.l.Un(er, rr, !0)
        }), Xr, nr),
        Nr = new YW((rr => {
          Zr.l.Un(TW, rr, !0)
        }), Xr, nr, Sr);
      gr.push(Er, Br, Nr);
      return {
        onCreate: Wr => {
          rr = Wr, or = (0, dr.P)(null, {
            content: (0, mr.createElement)(xo, {
              loadout: Er,
              codex: Br,
              locator: Nr
            }),
            onClose: () => {
              for (const rr of gr) rr.close()
            }
          }), Rr = (0, Vr.d)(Xo)
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          "containmentLoadout" === rr ? Er.Tn(Wr) : "containmentLoadoutClose" === rr ? Er.isOpen() && (Er.close(), (0, dr.l)()) : "containmentCodex" === rr ? Br.Tn(Wr) : "containmentLocator" === rr && Nr.Tn(Wr)
        },
        yn: () => {
          Wr || xr.d.get("loadingOverlayVisible") || (Wr = !0, rr.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var rr, Wr;
          null === (rr = or) || void 0 === rr || rr(), or = null, null === (Wr = Rr) || void 0 === Wr || Wr(), Rr = null;
          for (const or of gr) or.dispose();
          Sr.dispose()
        }
      }
    }
  },
  40722: (rr, Wr, or) => {
    or.d(Wr, {
      C: () => br,
      E: () => Gr,
      F: () => tr,
      H: () => cr,
      I: () => er,
      e: () => Rr,
      g: () => fr,
      k: () => dr,
      o: () => hr,
      s: () => Cr,
      u: () => lr,
      w: () => kr,
      x: () => Or,
      y: () => ar
    });
    var mr = or(37);
    const xr = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Vr = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Zr = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dr = Vr.filter((rr => "docsButton" !== rr)),
      Rr = Zr.filter((rr => "aiHelperButton" !== rr)),
      gr = "codeEditorTutorials",
      Xr = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      nr = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Sr = null,
      Er = null;
    const Br = new Set,
      Nr = new Set;
    let Ur = null;
    const zr = new Set,
      Dr = new Set;

    function pr() {
      Dr.forEach((rr => {
        rr()
      }))
    }

    function Kr() {
      if (!Sr) {
        const rr = mr.g.getItem(gr);
        Sr = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof rr && null !== rr ? rr : {}
        }
      }
      return Sr
    }

    function Lr(rr) {
      const Wr = Kr();
      Wr[rr] || (Sr = {
        ...Wr,
        [rr]: !0
      }, mr.g.setItem(gr, Sr))
    }

    function lr(rr) {
      return "docsOverview" === rr ? Vr : "aiHelperOverview" === rr ? Zr : Er ? xr[Er] : []
    }

    function Qr(rr) {
      return ("worldCodeButton" !== rr || !Kr().worldCodeIntroShown) && !zr.has(rr)
    }

    function Fr(rr) {
      var Wr;
      return (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr ? Ur.stepsDone : Br
    }

    function ar(rr, Wr) {
      if (! function(rr) {
          return Ur ? Ur.name === rr : "welcome" === rr
        }(rr) || !Qr(Wr) || Fr(rr).has(Wr)) return !1;
      if (Ur) return !0;
      const or = Xr[Wr];
      return or ? !Kr()[or] || Nr.has(Wr) : !Kr()[nr[rr]]
    }

    function Cr(rr) {
      var Wr;
      return null !== (Wr = lr(rr).find((Wr => ar(rr, Wr)))) && void 0 !== Wr ? Wr : null
    }

    function Ar(rr) {
      var Wr;
      Lr(nr[rr]), (null === (Wr = Ur) || void 0 === Wr ? void 0 : Wr.name) === rr && (Ur = null)
    }

    function fr(rr) {
      const Wr = (Ur ? [Ur.name] : ["welcome", "docsOverview"]).find((Wr => Cr(Wr) === rr));
      if (!Wr) return;
      Fr(Wr).add(rr);
      const or = Xr[rr];
      or && (Lr(or), Ur || Nr.add(rr)), null === Cr(Wr) && Ar(Wr), pr()
    }

    function wr(rr, Wr) {
      const or = lr(rr),
        mr = Fr(rr);
      for (let xr = or.indexOf(Wr) - 1; xr >= 0; xr--)
        if (mr.has(or[xr]) && Qr(or[xr])) return or[xr];
      return null
    }

    function Or(rr, Wr) {
      return null !== wr(rr, Wr)
    }

    function kr(rr, Wr) {
      const or = wr(rr, Wr);
      or && (Fr(rr).delete(or), pr())
    }

    function hr(rr) {
      Ar(rr), "welcome" === rr && lr("welcome").forEach((rr => {
        const Wr = Xr[rr];
        Wr && Lr(Wr)
      })), pr()
    }

    function cr(rr) {
      Ur = {
        name: rr,
        stepsDone: new Set
      }, pr()
    }

    function br() {
      (Ur || 0 !== Br.size || 0 !== Nr.size) && (Ur = null, Br.clear(), Nr.clear(), pr())
    }

    function Gr(rr, Wr) {
      const or = Wr ? rr : Er === rr ? null : Er;
      or !== Er && (Er = or, pr())
    }

    function tr(rr, Wr) {
      zr.has(rr) === Wr && (Wr ? zr.delete(rr) : zr.add(rr), pr())
    }

    function er(rr) {
      return Dr.add(rr), () => {
        Dr.delete(rr)
      }
    }
  },
  64129: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  64132: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  64136: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  64142: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  64147: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  64156: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  64158: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  64166: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  64172: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  64179: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  64185: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  64193: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  64201: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  64204: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  64213: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  64222: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  64231: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  64236: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  64245: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  64248: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  64250: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  64257: (rr, Wr, or) => {
    rr.exports = or.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  64268: rr => {
    rr.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);