export const id = 18;
export const ids = [18];
export const modules = {
  65512: (pp, op, gp) => {
    var Zp = {
      "./breach-zero-uncaught.webp": 65521,
      "./breach-zero.webp": 65524,
      "./brood-father-uncaught.webp": 65532,
      "./brood-father.webp": 65534,
      "./carousel-uncaught.webp": 65538,
      "./carousel.webp": 65540,
      "./deadlock-uncaught.webp": 65546,
      "./deadlock.webp": 65555,
      "./doom-warlord-uncaught.webp": 65564,
      "./doom-warlord.webp": 65566,
      "./frost-revenant-uncaught.webp": 65569,
      "./frost-revenant.webp": 65577,
      "./hollow-choir-uncaught.webp": 65579,
      "./hollow-choir.webp": 65587,
      "./magma-warden-uncaught.webp": 65592,
      "./magma-warden.webp": 65599,
      "./patient-zero-uncaught.webp": 65601,
      "./patient-zero.webp": 65610,
      "./siege-engine-uncaught.webp": 65613,
      "./siege-engine.webp": 65615,
      "./warp-stalker-uncaught.webp": 65617,
      "./warp-stalker.webp": 65626
    };

    function Tp(pp) {
      var op = zp(pp);
      return gp(op)
    }

    function zp(pp) {
      if (!gp.o(Zp, pp)) {
        var op = new Error("Cannot find module '" + pp + "'");
        throw op.code = "MODULE_NOT_FOUND", op
      }
      return Zp[pp]
    }
    Tp.keys = function() {
      return Object.keys(Zp)
    }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 65512
  },
  38277: (pp, op, gp) => {
    gp.d(op, {
      d: () => Op
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(1620);

    function Op(pp) {
      let {
        owned: op,
        total: gp
      } = pp;
      return gp <= 1 ? null : (0, zp.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: gp
        }, ((pp, gp) => (0, zp.jsx)("span", {
          className: Tp()("TierPip", {
            Filled: gp < op
          })
        }, gp)))
      })
    }
  },
  37784: (pp, op, gp) => {
    gp.d(op, {
      c: () => Fp,
      e: () => Sp,
      h: () => Rp,
      i: () => qp
    });
    var Zp = gp(1396),
      Tp = gp.n(Zp),
      zp = gp(64),
      Op = gp(79),
      Dp = gp(1854),
      ap = gp(1954),
      Bp = gp(1847),
      Ip = gp(1631),
      lp = gp(1521),
      bp = gp(37793),
      jp = gp(1620);

    function qp(pp) {
      const [op, gp] = (0, zp.useState)((() => (0, bp.p)(pp)));
      return (0, zp.useEffect)((() => (gp((0, bp.p)(pp)), (0, bp.G)((() => {
        gp((0, bp.p)(pp))
      })))), [pp]), op
    }

    function Cp(pp, op) {
      "function" === typeof pp ? pp(op) : pp && (pp.current = op)
    }

    function ip(pp) {
      let {
        tutorial: op,
        step: gp,
        enabled: Zp = !0
      } = pp;
      const Tp = qp(op);
      return Zp && Tp === gp
    }

    function Up(pp, op) {
      const gp = (0, bp.q)(pp),
        Zp = gp.indexOf(op);
      return !gp.slice(Zp + 1).some((op => (0, bp.u)(pp, op)))
    }

    function rp(pp, op, gp, Zp) {
      let {
        tutorial: Tp,
        step: zp,
        waitForClick: Op = !1,
        onPrevious: Dp
      } = pp;
      const ap = op && (0, bp.t)(Tp, zp),
        Bp = op && !Up(Tp, zp),
        lp = Op ? Zp : gp;
      let jp = null;
      ap ? jp = () => {
        null === Dp || void 0 === Dp || Dp(), (0, bp.s)(Tp, zp)
      } : Bp && (jp = () => {
        (0, bp.l)(Tp)
      }), (0, Ip.p)("popup", null !== lp && void 0 !== lp ? lp : gp, jp, op && null !== lp, null, ap ? void 0 : "controller:menusSkipTutorial")
    }

    function dp(pp) {
      let {
        tutorial: op,
        step: gp,
        text: Zp,
        waitForClick: Tp = !1,
        onPrevious: zp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), Dp = Up(op, gp);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialStepText",
          children: Zp
        }), (0, jp.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bp.t)(op, gp) && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zp || void 0 === zp || zp(), (0, bp.s)(op, gp)
            },
            children: Op("tutorial:back")
          }), !Tp && (0, jp.jsx)(ap.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.e)(gp)
            },
            padDefaultFocus: !0,
            children: Op(Dp ? "tutorial:done" : "tutorial:next")
          }), !Dp && (0, jp.jsx)(ap.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bp.l)(op)
            },
            children: Op("tutorial:skip")
          })]
        })]
      })
    }
    const Vp = 6;

    function vp(pp) {
      let {
        rect: op,
        margin: gp
      } = pp;
      const Zp = Math.max(0, op.top - gp),
        Tp = op.bottom + gp,
        zp = Math.max(0, op.left - gp),
        Op = op.right + gp;
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Tp,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: 0,
            width: zp,
            height: Tp - Zp
          }
        }), (0, jp.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Zp,
            left: Op,
            right: 0,
            height: Tp - Zp
          }
        })]
      })
    }

    function Sp(pp) {
      let {
        target: op,
        placement: gp,
        boxRef: Zp,
        className: ap,
        spotlight: Ip = !0,
        spotlightMargin: lp = Vp,
        children: bp
      } = pp;
      const {
        getArrowProps: qp,
        getTooltipProps: Cp,
        setTooltipRef: ip,
        setTriggerRef: Up,
        update: rp
      } = (0, Dp.d)({
        placement: gp,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, lp]
      });
      (0, zp.useLayoutEffect)((() => {
        Up(op)
      }), [op, Up]);
      const dp = function(pp, op) {
        const [gp, Zp] = (0, zp.useState)(null);
        return (0, zp.useEffect)((() => {
          if (!op || !pp) return void Zp(null);
          let gp = 0,
            Tp = null;
          const zp = () => {
            const op = pp.getBoundingClientRect();
            Tp && op.left === Tp.left && op.top === Tp.top && op.width === Tp.width && op.height === Tp.height || (Tp = op, Zp(op)), gp = requestAnimationFrame(zp)
          };
          return zp(), () => {
            cancelAnimationFrame(gp)
          }
        }), [pp, op]), gp
      }(op, Ip);
      (0, zp.useEffect)((() => {
        null === rp || void 0 === rp || rp()
      }), [dp, rp]), (0, zp.useEffect)((() => {
        if (Ip || !op || !rp) return;
        const pp = new ResizeObserver((() => {
          rp()
        }));
        return pp.observe(op), op.parentElement && pp.observe(op.parentElement), () => {
          pp.disconnect()
        }
      }), [op, Ip, rp]), (0, zp.useEffect)((() => {
        Ip && (null === op || void 0 === op || op.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [op, Ip]);
      const Sp = (0, zp.useCallback)((pp => {
        ip(pp), Zp && (Zp.current = pp)
      }), [ip, Zp]);
      return (0, Op.createPortal)((0, jp.jsxs)(jp.Fragment, {
        children: [dp && (0, jp.jsx)(vp, {
          rect: dp,
          margin: lp
        }), (0, jp.jsxs)("div", {
          ref: Sp,
          ...Cp({
            className: Tp()("tooltip-container SmallTextLight TutorialStep", ap)
          }),
          children: [bp, (0, jp.jsx)("div", {
            ...qp({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Bp.i)())
    }
    const Rp = (0, zp.forwardRef)((function(pp, op) {
      let {
        placement: gp = "right",
        children: Zp,
        ...Tp
      } = pp;
      const Op = ip(Tp),
        Dp = (0, zp.useRef)(null),
        ap = (0, zp.useRef)(null);
      rp(Tp, Op, Dp, ap);
      const [Bp, Ip] = (0, zp.useState)(null), lp = Zp.ref, bp = (0, zp.useCallback)((pp => {
        ap.current = pp, Ip(pp), Cp(op, pp), Cp(lp, pp)
      }), [op, lp]);
      return (0, jp.jsxs)(jp.Fragment, {
        children: [(0, zp.cloneElement)(Zp, {
          ref: bp
        }), Op && (0, jp.jsx)(Sp, {
          target: Bp,
          placement: gp,
          boxRef: Dp,
          children: (0, jp.jsx)(dp, {
            ...Tp
          })
        })]
      })
    }));

    function Fp(pp) {
      const op = ip(pp),
        gp = (0, zp.useRef)(null);
      return rp(pp, op, gp, null), op ? (0, Op.createPortal)((0, jp.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, jp.jsx)("div", {
          ref: gp,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, jp.jsx)(dp, {
            ...pp
          })
        })
      }), (0, Bp.i)()) : null
    }
  },
  65632: (pp, op, gp) => {
    gp.d(op, {
      b: () => Zp
    });
    class Zp {
      constructor(pp, op, gp) {
        this.Zl = pp, this.beforeOpen = op, this.afterClose = gp, this.open = !1, this.Eb = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Eb && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(pp) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(pp)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Eb = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Eb || (this.snapshot = this.buildSnapshot(), this.Zl(this.snapshot))
      }
    }
  },
  65508: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => jg
    });
    var Zp = gp(64);
    var Tp = gp(18),
      zp = gp(2751),
      Op = gp(20),
      Dp = gp(4273),
      ap = gp(1396),
      Bp = gp.n(ap),
      Ip = gp(1946),
      lp = gp(1521),
      bp = gp(6654),
      jp = gp(1966),
      qp = gp(1954),
      Cp = gp(2759),
      ip = gp(1847),
      Up = gp(2552),
      rp = gp(2670),
      dp = gp(133);
    const Vp = gp(65512),
      vp = Object.fromEntries(Vp.keys().map((pp => [pp.replace(/^\.\/(.*)\.webp$/, "$1"), Vp(pp)]))),
      Sp = new Set;

    function Rp(pp, op) {
      const gp = op ? pp : `${pp}-uncaught`,
        Zp = (0, dp.b)(vp, gp);
      return void 0 !== Zp || Sp.has(gp) || (Sp.add(gp), console.warn(`Containment Breach has no mugshot ${gp}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Zp
    }
    var Fp = gp(1620);
    const Ap = "containmentBreach",
      yp = "Gold Coin";

    function sp(pp) {
      let {
        open: op,
        onDismiss: gp,
        title: Zp,
        className: Tp,
        decor: zp,
        headerExtra: Op,
        status: Dp,
        statusRefused: ap = !1,
        children: Ip
      } = pp;
      const lp = `${Tp}Title`;
      return (0, Fp.jsx)(bp.c, {
        show: op,
        close: gp,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Fp.jsxs)("section", {
          className: Bp()("ContainmentBoardPanel", Tp),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": lp,
          children: [zp && (0, Fp.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: zp
          }), (0, Fp.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Fp.jsx)("h2", {
              id: lp,
              className: "VisuallyHidden",
              children: Zp
            }), Op, (0, Fp.jsx)(qp.i, {
              onClick: gp
            })]
          }), (0, Fp.jsx)("div", {
            className: "BoardBody",
            children: Ip
          }), void 0 !== Dp && (0, Fp.jsx)("footer", {
            className: Bp()("BoardStatus", {
              Refused: ap
            }),
            children: Dp
          })]
        })
      })
    }

    function Jp(pp) {
      let {
        itemName: op
      } = pp;
      return (0, Fp.jsx)(Cp.b, {
        itemName: op,
        amount: 0
      })
    }

    function Lp(pp) {
      let {
        anomalyId: op,
        caught: gp
      } = pp;
      const Tp = (0, Zp.useRef)(null);
      return (0, jp.e)(Tp, !gp), (0, Fp.jsx)("span", {
        ref: Tp,
        className: Bp()("BoardMugshot", {
          Uncaught: !gp
        }),
        children: (0, Fp.jsx)("img", {
          src: Rp(op, gp),
          alt: "",
          draggable: !1
        })
      })
    }

    function kp(pp) {
      let {
        itemName: op,
        amount: gp,
        held: Zp,
        inTile: Tp = !1
      } = pp;
      return (0, Fp.jsx)(ip.d, {
        delayShow: 200,
        hoverOnly: Tp,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Fp.jsx)(np, {
          itemName: op,
          amount: gp,
          held: Zp
        }),
        children: (0, Fp.jsxs)("span", {
          className: Bp()("BoardChip", {
            Short: void 0 !== Zp && Zp < gp
          }),
          children: [(0, Fp.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Fp.jsx)(Jp, {
              itemName: op
            })
          }), gp.toLocaleString()]
        })
      })
    }
    const Mp = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function np(pp) {
      var op;
      let {
        itemName: gp,
        amount: Zp,
        held: Tp
      } = pp;
      const {
        t: zp
      } = (0, lp.D)(), Op = (0, rp.h)("itemInfo", (pp => pp[gp])), {
        lore: Dp,
        droppedBy: ap
      } = function(pp) {
        if ("string" !== typeof pp) return {
          lore: pp,
          droppedBy: null
        };
        const op = Mp.exec(pp);
        return null === op ? {
          lore: pp,
          droppedBy: null
        } : {
          lore: "" === op[1] ? void 0 : op[1],
          droppedBy: op[2]
        }
      }(null === Op || void 0 === Op ? void 0 : Op.description);
      return (0, Fp.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Fp.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Fp.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Fp.jsx)(Jp, {
              itemName: gp
            })
          }), (0, Fp.jsx)(Up.d, {
            text: null !== (op = null === Op || void 0 === Op ? void 0 : Op.displayName) && void 0 !== op ? op : gp,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Dp || null !== ap) && (0, Fp.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Dp && (0, Fp.jsx)(Up.d, {
            text: Dp,
            className: "BoardChipTooltipDescription"
          }), null !== ap && (0, Fp.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Fp.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: zp(`${Ap}:chipDroppedBy`)
            }), ap]
          })]
        }), void 0 !== Tp && (0, Fp.jsxs)("div", {
          className: Bp()("BoardChipTooltipHeld", {
            Short: Tp < Zp
          }),
          children: [(0, Fp.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: zp(`${Ap}:chipYouHave`)
          }), (0, Fp.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Fp.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Tp.toLocaleString()
            }), ` / ${Zp.toLocaleString()}`]
          }), (0, Fp.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Fp.jsx)("span", {
              style: {
                width: (Zp > 0 ? 100 * Math.min(1, Tp / Zp) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Xp(pp) {
      let {
        icon: op,
        name: gp,
        selected: Zp,
        locked: Tp,
        className: zp,
        buttonRef: Op,
        onSelect: Dp,
        children: ap
      } = pp;
      return (0, Fp.jsxs)("button", {
        ref: Op,
        type: "button",
        className: Bp()("BoardTile", zp, {
          Selected: Zp,
          Locked: Tp
        }),
        onClick: Dp,
        children: [(0, Fp.jsx)("span", {
          className: "BoardTileIcon",
          children: op
        }), (0, Fp.jsx)("span", {
          className: "BoardTileName",
          children: gp
        }), ap]
      })
    }

    function mp(pp) {
      let {
        icon: op,
        name: gp,
        children: Zp
      } = pp;
      return (0, Fp.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Fp.jsx)("span", {
          className: "BoardDetailIcon",
          children: op
        }), (0, Fp.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Fp.jsx)("h3", {
            children: gp
          }), (0, Fp.jsx)("span", {
            className: "BoardDetailStatus",
            children: Zp
          })]
        })]
      })
    }

    function Wp(pp) {
      let {
        coins: op,
        children: gp
      } = pp;
      return (0, Fp.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Fp.jsx)(kp, {
          itemName: yp,
          amount: op
        }), gp]
      })
    }
    var cp = gp(65632);
    const Gp = "containmentCodexView";
    class wp extends cp.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = pp => {
          this.selectedId = pp, this.emit()
        }
      }
      yl(pp) {
        this.entries = pp.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Pp = {
        codexAnyDifficulty: `${Ap}:codexNeedsAny`,
        codexNormalOnly: `${Ap}:codexNeedsNormal`,
        codexHardOnly: `${Ap}:codexNeedsHard`
      },
      Hp = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Yp = {
        codexContained: `${Ap}:codexContainedBadge`,
        codexEncountered: `${Ap}:codexEncounteredBadge`,
        codexUnidentified: `${Ap}:codexUnidentifiedBadge`
      },
      xp = ["94%", "81%", "88%", "46%", "72%"];

    function Qp(pp) {
      let {
        entry: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)();
      return (0, Fp.jsx)("span", {
        className: Bp()("BoardBadge", Hp[op.codexEntryState]),
        children: gp(Yp[op.codexEntryState])
      })
    }

    function Ep(pp) {
      const {
        t: op
      } = (0, lp.D)();
      return "codexUnidentified" === pp.codexEntryState ? op(`${Ap}:codexUnidentifiedName`) : pp.codexEntryName
    }

    function hp(pp) {
      let {
        entry: op
      } = pp;
      return "codexUnidentified" === op.codexEntryState ? (0, Fp.jsx)(Jp, {
        itemName: "Book"
      }) : (0, Fp.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Fp.jsx)(Lp, {
          anomalyId: op.codexEntryId,
          caught: "codexContained" === op.codexEntryState
        }), (0, Fp.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function tp(pp) {
      let {
        entry: op,
        selected: gp,
        onSelect: Zp
      } = pp;
      const Tp = "codexUnidentified" === op.codexEntryState;
      return (0, Fp.jsxs)(Xp, {
        icon: (0, Fp.jsx)(hp, {
          entry: op
        }),
        name: Ep(op),
        selected: gp,
        locked: Tp,
        className: Bp()("CodexFolder", Hp[op.codexEntryState]),
        onSelect: () => {
          Zp(op.codexEntryId)
        },
        children: [!Tp && (0, Fp.jsx)(Qp, {
          entry: op
        }), Tp && (0, Fp.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ep(pp) {
      let {
        count: op
      } = pp;
      const gp = [];
      for (let Zp = Math.min(op, 25); Zp > 0; Zp -= 5) gp.push(Math.min(Zp, 5));
      return (0, Fp.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: gp.map(((pp, op) => (0, Fp.jsx)("span", {
          className: Bp()("CodexTallyGroup", {
            Gate: 5 === pp
          }),
          children: Array.from({
            length: Math.min(pp, 4)
          }, ((pp, op) => (0, Fp.jsx)("span", {
            className: "CodexTallyMark"
          }, op)))
        }, op)))
      })
    }

    function fp(pp) {
      let {
        contained: op,
        total: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return (0, Fp.jsxs)("div", {
        className: "CodexProgress",
        children: [Zp(`${Ap}:codexProgress`, {
          contained: String(op),
          total: String(gp)
        }), (0, Fp.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Fp.jsx)("span", {
            style: {
              width: op / gp * 100 + "%"
            }
          })
        })]
      })
    }

    function Kp(pp) {
      let {
        entry: op,
        fileNumber: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)(), Tp = "codexContained" === op.codexEntryState;
      return (0, Fp.jsx)("section", {
        className: "BoardDetail",
        children: (0, Fp.jsxs)("article", {
          className: Bp()("CodexDossier", Hp[op.codexEntryState]),
          children: [(0, Fp.jsx)("span", {
            className: "CodexFileNumber",
            children: Zp(`${Ap}:codexFileNumber`, {
              number: String(gp).padStart(3, "0")
            })
          }), (0, Fp.jsx)(mp, {
            icon: (0, Fp.jsx)(hp, {
              entry: op
            }),
            name: Ep(op),
            children: (0, Fp.jsx)(Qp, {
              entry: op
            })
          }), Tp && (0, Fp.jsxs)(Fp.Fragment, {
            children: [(0, Fp.jsx)("p", {
              className: "BoardDescription",
              children: op.codexEntryLore
            }), (0, Fp.jsxs)("p", {
              className: "CodexTally",
              children: [Zp(`${Ap}:codexContainments`, {
                count: String(op.codexEntryContainedCount)
              }), (0, Fp.jsx)(ep, {
                count: op.codexEntryContainedCount
              })]
            }), (0, Fp.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Zp(`${Ap}:codexContainedBadge`)
            })]
          }), !Tp && (0, Fp.jsxs)(Fp.Fragment, {
            children: [(0, Fp.jsxs)("div", {
              className: "CodexRedaction",
              children: [xp.map((pp => (0, Fp.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: pp
                }
              }, pp))), (0, Fp.jsx)("p", {
                className: "CodexRedacted",
                children: Zp(`${Ap}:codexRedacted`)
              })]
            }), "" !== op.codexEntryHint && (0, Fp.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Fp.jsx)("h4", {
                children: Zp(`${Ap}:codexHintLabel`)
              }), (0, Fp.jsx)("p", {
                children: op.codexEntryHint
              })]
            }), (0, Fp.jsx)("p", {
              className: "CodexClearance",
              children: Zp(Pp[op.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Np(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, Ip.h)(Gp, op.getSnapshot()),
        {
          t: Zp
        } = (0, lp.D)();
      if (0 === gp.entries.length) return null;
      const Tp = gp.entries.find((pp => pp.codexEntryId === gp.selectedId)),
        zp = gp.entries.filter((pp => "codexContained" === pp.codexEntryState)).length,
        Op = gp.entries.map((pp => pp.codexEntryId)).sort().indexOf(Tp.codexEntryId) + 1;
      return (0, Fp.jsxs)(sp, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp(`${Ap}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Fp.jsx)(fp, {
          contained: zp,
          total: gp.entries.length
        }),
        children: [(0, Fp.jsx)("div", {
          className: "BoardTiles",
          children: gp.entries.map((pp => (0, Fp.jsx)(tp, {
            entry: pp,
            selected: pp === Tp,
            onSelect: op.select
          }, pp.codexEntryId)))
        }), (0, Fp.jsx)(Kp, {
          entry: Tp,
          fileNumber: Op
        })]
      })
    }
    var po = gp(441),
      oo = gp(38277);
    class go extends cp.b {
      constructor(pp, op, gp, Zp, Tp, zp) {
        super(pp, op, gp), this.requests = Zp, this.toRequest = Tp, this.predict = zp, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = pp => {
          this.selectedId = pp, this.emit()
        }, this.act = (pp, op) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(pp, op), this.rollBack)) return;
          const gp = this.predict(this.board, pp, op);
          null !== gp && (this.board = gp.board, this.notice = gp.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Zp.subscribe((() => {
          this.emit()
        }))
      }
      yl(pp) {
        const op = this.messageOpens(pp);
        if (op && this.open) return this.board === this.confirmed && (this.board = pp), this.confirmed = pp, void this.emit();
        this.board = pp, this.confirmed = pp;
        const gp = this.requests.settle();
        if (op) return this.notice = null, this.selectedId = this.openingSelection(pp), void this.show();
        const Zp = this.messageNotice(pp);
        (null !== Zp || gp) && (this.notice = Zp), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Zo(pp, op) {
      return pp.loadoutCoins >= op.loadoutCostCoins && op.loadoutCostParts.every((op => function(pp, op) {
        return To(pp, op).loadoutHeldPartAmount
      }(pp, op.loadoutPartCurrency) >= op.loadoutPartAmount))
    }

    function To(pp, op) {
      return pp.loadoutHeldParts.find((pp => pp.loadoutHeldPartCurrency === op))
    }

    function zo(pp, op) {
      return pp.loadoutSlots.find((pp => pp.loadoutSlotKind === op))
    }

    function Oo(pp) {
      return pp.loadoutPerks.filter((pp => pp.loadoutPerkEquipped)).length >= pp.loadoutMaxPerks
    }

    function Do(pp, op, gp) {
      for (const Tp of pp.loadoutSlots) {
        const Zp = Tp.loadoutSlotOptions.find((pp => pp.loadoutOptionId === gp));
        if (Zp) return "loadoutArmour" === Tp.loadoutSlotKind ? Bo(pp, Tp, Zp, op) : ao(pp, Tp, Zp, op)
      }
      const Zp = pp.loadoutPerks.find((pp => pp.loadoutPerkId === gp));
      return Zp ? function(pp, op, gp) {
        const Zp = op.loadoutPerkOwned,
          Tp = op.loadoutPerkEquipped,
          zp = op.loadoutPerkName,
          Op = Oo(pp);
        if ("loadoutUnlock" === gp) {
          if (Zp || !Zo(pp, op.loadoutPerkCost)) return null;
          const gp = {
            ...op,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Op
          };
          return {
            board: bo(jo(pp, op.loadoutPerkCost), gp),
            notice: qo(Op ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", zp)
          }
        }
        if ("loadoutUpgrade" === gp || !Zp || "loadoutEquip" === gp === Tp || !Tp && Op) return null;
        return {
          board: bo(pp, {
            ...op,
            loadoutPerkEquipped: !Tp
          }),
          notice: qo(Tp ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", zp)
        }
      }(pp, Zp, op) : null
    }

    function ao(pp, op, gp, Zp) {
      const Tp = gp.loadoutOptionOwnedTier,
        zp = gp.loadoutOptionName;
      if ("loadoutEquip" === Zp) return 0 === Tp ? null : {
        board: Io(pp, op, gp.loadoutOptionId, null),
        notice: qo("loadoutNoticeEquipped", zp)
      };
      const Op = "loadoutUnlock" === Zp;
      if (Op && 0 !== Tp || "loadoutUpgrade" === Zp && (0 === Tp || Tp >= gp.loadoutOptionTiers.length) || "loadoutUnequip" === Zp) return null;
      const Dp = gp.loadoutOptionTiers[Tp].loadoutTierCost;
      if (!Zo(pp, Dp)) return null;
      const ap = {
          ...gp,
          loadoutOptionOwnedTier: Tp + 1
        },
        Bp = Op ? gp.loadoutOptionId : op.loadoutSlotEquippedId;
      return {
        board: Io(jo(pp, Dp), op, Bp, ap),
        notice: Op ? qo("loadoutNoticeUnlocked", zp) : qo("loadoutNoticeUpgraded", zp, Tp + 1)
      }
    }

    function Bo(pp, op, gp, Zp) {
      const Tp = gp.loadoutOptionOwnedTier > 0,
        zp = gp.loadoutOptionName;
      if ("loadoutEquip" === Zp && Tp) return {
        board: Io(pp, op, gp.loadoutOptionId, null),
        notice: qo("loadoutNoticeEquipped", zp)
      };
      const Op = gp.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Zp || Tp || !Zo(pp, Op) ? null : {
        board: Io(jo(pp, Op), op, gp.loadoutOptionId, {
          ...gp,
          loadoutOptionOwnedTier: 1
        }),
        notice: qo("loadoutNoticeUnlocked", zp)
      }
    }

    function Io(pp, op, gp, Zp) {
      const Tp = {
        ...op,
        loadoutSlotEquippedId: gp,
        loadoutSlotOptions: op.loadoutSlotOptions.map((pp => null !== Zp && pp.loadoutOptionId === Zp.loadoutOptionId ? Zp : pp))
      };
      return {
        ...pp,
        loadoutSlots: pp.loadoutSlots.map((pp => pp === op ? Tp : pp))
      }
    }

    function bo(pp, op) {
      return {
        ...pp,
        loadoutPerks: pp.loadoutPerks.map((pp => pp.loadoutPerkId === op.loadoutPerkId ? op : pp))
      }
    }

    function jo(pp, op) {
      return {
        ...pp,
        loadoutCoins: pp.loadoutCoins - op.loadoutCostCoins,
        loadoutHeldParts: pp.loadoutHeldParts.map((pp => {
          const gp = op.loadoutCostParts.find((op => op.loadoutPartCurrency === pp.loadoutHeldPartCurrency));
          return gp ? {
            ...pp,
            loadoutHeldPartAmount: pp.loadoutHeldPartAmount - gp.loadoutPartAmount
          } : pp
        }))
      }
    }

    function qo(pp, op) {
      return {
        loadoutNoticeKey: pp,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: op,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Co = "containmentLoadoutView";
    class io extends go {
      constructor(pp, op, gp, Zp) {
        super(pp, op, gp, Zp, ((pp, op) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: pp,
            loadoutOptionId: op
          }
        })), Do), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = pp => {
          this.slot = pp, this.selectedId = Uo(this.board, pp), this.emit()
        }
      }
      messageOpens(pp) {
        return pp.loadoutMessageOpens
      }
      messageNotice(pp) {
        return pp.loadoutNotice
      }
      openingSelection(pp) {
        return Uo(pp, this.slot)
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

    function Uo(pp, op) {
      if ("loadoutPerks" === op) {
        var gp;
        const op = pp.loadoutPerks;
        return (null !== (gp = op.find((pp => pp.loadoutPerkEquipped))) && void 0 !== gp ? gp : op[0]).loadoutPerkId
      }
      return zo(pp, op).loadoutSlotEquippedId
    }
    const ro = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Vo = gp(37784),
      vo = gp(1631);
    const So = {
        loadoutPrimary: `${Ap}:loadoutSlotPrimary`,
        loadoutSecondary: `${Ap}:loadoutSlotSecondary`,
        loadoutOffensive: `${Ap}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Ap}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Ap}:loadoutSlotArmour`,
        loadoutPerks: `${Ap}:loadoutSlotPerks`
      },
      Ro = {
        section: "right",
        hb: "bottom",
        act: "top"
      },
      Fo = (0, Zp.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Ao() {
      const {
        step: pp,
        targetRef: op
      } = (0, Zp.useContext)(Fo);
      return (gp, Zp) => (null === pp || void 0 === pp ? void 0 : pp.kind) === gp && pp.id === Zp ? op : void 0
    }

    function yo(pp, op) {
      const gp = op.loadoutTargetId;
      if ("loadoutPerks" === op.loadoutTargetSection) {
        const op = pp.loadoutPerks.find((pp => pp.loadoutPerkId === gp));
        return {
          name: op.loadoutPerkName,
          owned: op.loadoutPerkOwned,
          equipped: op.loadoutPerkEquipped
        }
      }
      const Zp = zo(pp, op.loadoutTargetSection),
        Tp = Zp.loadoutSlotOptions.find((pp => pp.loadoutOptionId === gp));
      return {
        name: Tp.loadoutOptionName,
        owned: Tp.loadoutOptionOwnedTier > 0,
        equipped: Zp.loadoutSlotEquippedId === gp
      }
    }

    function so(pp, op, gp, Zp) {
      const [Tp, zp] = pp(`${Ap}:${op}`, {
        [gp]: "\x01"
      }).split("\x01");
      return (0, Fp.jsxs)(Fp.Fragment, {
        children: [Tp, (0, Fp.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Zp
        }), zp]
      })
    }

    function Jo(pp) {
      let {
        view: op,
        onDismiss: gp,
        children: Tp
      } = pp;
      const {
        t: zp
      } = (0, lp.D)(), Op = op.loadout, Dp = op.open ? Op.loadoutWalkthrough.map((pp => ({
        target: pp,
        info: yo(Op, pp)
      }))).find((pp => {
        let {
          info: op
        } = pp;
        return !op.equipped
      })) : void 0;
      let ap = null,
        Bp = null;
      if (void 0 !== Dp) {
        const {
          target: pp,
          info: gp
        } = Dp;
        op.slot !== pp.loadoutTargetSection ? (ap = {
          kind: "section",
          id: pp.loadoutTargetSection
        }, Bp = so(zp, "loadoutWalkthroughSection", "section", zp(So[pp.loadoutTargetSection]))) : op.selectedId !== pp.loadoutTargetId ? (ap = {
          kind: "hb",
          id: pp.loadoutTargetId
        }, Bp = so(zp, "loadoutWalkthroughPick", "name", gp.name)) : (ap = {
          kind: "act",
          id: pp.loadoutTargetId
        }, Bp = so(zp, gp.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", gp.name))
      }
      const Ip = null === ap ? null : function(pp) {
          return `${pp.kind}:${pp.id}`
        }(ap),
        [bp, jp] = (0, Zp.useState)(null),
        qp = (0, Zp.useCallback)((pp => {
          jp((op => null !== pp ? {
            key: Ip,
            node: pp
          } : (null === op || void 0 === op ? void 0 : op.key) === Ip ? null : op))
        }), [Ip]),
        Cp = null !== Ip && (null === bp || void 0 === bp ? void 0 : bp.key) === Ip ? bp.node : null;
      return (0, Fp.jsxs)(Fo.Provider, {
        value: {
          step: ap,
          targetRef: qp
        },
        children: [Tp, null !== ap && null !== Cp && (0, Fp.jsx)(Lo, {
          target: Cp,
          placement: Ro[ap.kind],
          onDismiss: gp,
          children: Bp
        }, Ip)]
      })
    }

    function Lo(pp) {
      let {
        target: op,
        placement: gp,
        onDismiss: Tp,
        children: zp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)(), Dp = (0, Zp.useRef)(op);
      return Dp.current = op, (0, vo.p)("popup", Dp, Tp), (0, Fp.jsxs)(Vo.e, {
        target: op,
        placement: gp,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Fp.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Fp.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: ro,
            alt: "",
            draggable: !1
          }), (0, Fp.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Op(`${Ap}:operatorName`)
          }), (0, Fp.jsx)(qp.i, {
            onClick: Tp,
            ariaLabel: Op(`${Ap}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Fp.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: zp
        })]
      })
    }
    const ko = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function Mo(pp) {
      let {
        cost: op,
        loadout: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)();
      return op.loadoutCostCoins <= 0 && 0 === op.loadoutCostParts.length ? (0, Fp.jsx)("span", {
        className: "LoadoutCost",
        children: Zp(`${Ap}:loadoutFree`)
      }) : (0, Fp.jsxs)("span", {
        className: "LoadoutCost",
        children: [op.loadoutCostCoins > 0 && (0, Fp.jsx)(kp, {
          itemName: yp,
          amount: op.loadoutCostCoins,
          held: gp.loadoutCoins
        }), op.loadoutCostParts.map((pp => {
          const op = To(gp, pp.loadoutPartCurrency);
          return (0, Fp.jsx)(kp, {
            itemName: op.loadoutHeldPartItem,
            amount: pp.loadoutPartAmount,
            held: op.loadoutHeldPartAmount
          }, pp.loadoutPartCurrency)
        }))]
      })
    }
    const no = {
      loadoutStatFireRate: `${Ap}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Ap}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Ap}:loadoutUnitSeconds`
    };

    function Xo(pp) {
      return "loadoutStatPotency" === pp.loadoutStatKind ? (0, po.O)(pp.loadoutStatValue) : String(pp.loadoutStatValue)
    }

    function mo(pp) {
      var op;
      let {
        option: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)(), Tp = gp.loadoutOptionTiers, zp = null === (op = Tp[0]) || void 0 === op ? void 0 : op.loadoutTierStats.map((pp => pp.loadoutStatKind));
      if (!zp || 0 === zp.length) return null;
      const Op = gp.loadoutOptionOwnedTier,
        Dp = (pp, op) => {
          var gp;
          return null === (gp = Tp[pp]) || void 0 === gp ? void 0 : gp.loadoutTierStats.find((pp => pp.loadoutStatKind === op))
        };
      return (0, Fp.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Fp.jsx)("thead", {
          children: (0, Fp.jsxs)("tr", {
            children: [(0, Fp.jsx)("th", {}), Tp.map(((pp, op) => (0, Fp.jsx)("th", {
              className: Bp()({
                Current: op + 1 === Op,
                Next: op === Op
              }),
              children: Zp(`${Ap}:loadoutTier`, {
                tier: (0, po.O)(op + 1)
              })
            }, op)))]
          })
        }), (0, Fp.jsx)("tbody", {
          children: zp.map((pp => {
            const op = no[pp];
            return (0, Fp.jsxs)("tr", {
              children: [(0, Fp.jsxs)("th", {
                scope: "row",
                children: [Zp(`${Ap}:${pp}`), op && (0, Fp.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Zp(op)
                })]
              }), Tp.map(((op, gp) => {
                const Zp = Dp(gp, pp),
                  Tp = gp > 0 ? Dp(gp - 1, pp) : void 0,
                  zp = Zp && Tp ? Zp.loadoutStatValue - Tp.loadoutStatValue : 0,
                  ap = ko.has(pp) ? zp < 0 : zp > 0,
                  Ip = gp === Op;
                return (0, Fp.jsxs)("td", {
                  className: Bp()({
                    Current: gp + 1 === Op,
                    Next: Ip,
                    Gain: ap,
                    Owned: gp < Op
                  }),
                  children: [Ip && ap && (0, Fp.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: zp < 0 ? "\u25bc" : "\u25b2"
                  }), Zp ? Xo(Zp) : "-"]
                }, gp)
              }))]
            }, pp)
          }))
        })]
      })
    }

    function Wo(pp) {
      let {
        view: op,
        controller: gp,
        slot: Zp,
        option: Tp
      } = pp;
      const {
        t: zp
      } = (0, lp.D)(), Op = op.loadout, Dp = Tp.loadoutOptionOwnedTier, ap = Tp.loadoutOptionTiers.length, Bp = Zp.loadoutSlotEquippedId === Tp.loadoutOptionId, Ip = Dp < ap ? Tp.loadoutOptionTiers[Dp].loadoutTierCost : null, bp = null !== Ip && Zo(Op, Ip), jp = Tp.loadoutOptionId, Cp = Ao();
      return (0, Fp.jsxs)(Fp.Fragment, {
        children: [(0, Fp.jsx)(Go, {
          icon: Tp.loadoutOptionIcon,
          name: Tp.loadoutOptionName,
          status: 0 === Dp ? zp(`${Ap}:loadoutLocked`) : ap > 1 ? zp(`${Ap}:loadoutTier`, {
            tier: (0, po.O)(Dp)
          }) : null,
          locked: 0 === Dp,
          equipped: Bp
        }), (0, Fp.jsx)("p", {
          className: "BoardDescription",
          children: Tp.loadoutOptionDescription
        }), (0, Fp.jsx)(mo, {
          option: Tp
        }), (0, Fp.jsxs)("div", {
          ref: Cp("act", jp),
          className: "BoardActions",
          children: [null !== Ip && (0, Fp.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Fp.jsx)(Mo, {
              cost: Ip,
              loadout: Op
            }), (0, Fp.jsx)(qp.m, {
              disabled: !bp || op.pending,
              onClick: () => {
                gp.act(0 === Dp ? "loadoutUnlock" : "loadoutUpgrade", jp)
              },
              children: 0 === Dp ? zp(`${Ap}:loadoutUnlock`) : zp(`${Ap}:loadoutUpgrade`, {
                tier: (0, po.O)(Dp + 1)
              })
            })]
          }), null === Ip && ap > 1 && (0, Fp.jsx)("span", {
            className: "BoardHint",
            children: zp(`${Ap}:loadoutMaxed`)
          }), Dp > 0 && !Bp && (0, Fp.jsx)(qp.d, {
            disabled: op.pending,
            onClick: () => {
              gp.act("loadoutEquip", jp)
            },
            children: zp(`${Ap}:loadoutEquip`)
          })]
        })]
      })
    }

    function co(pp) {
      let {
        view: op,
        controller: gp,
        perk: Zp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), zp = op.loadout, Op = Oo(zp), Dp = Zp.loadoutPerkId, ap = Ao();
      return (0, Fp.jsxs)(Fp.Fragment, {
        children: [(0, Fp.jsx)(Go, {
          icon: Zp.loadoutPerkIcon,
          name: Zp.loadoutPerkName,
          status: Zp.loadoutPerkOwned ? null : Tp(`${Ap}:loadoutLocked`),
          locked: !Zp.loadoutPerkOwned,
          equipped: Zp.loadoutPerkEquipped
        }), (0, Fp.jsx)("p", {
          className: "BoardDescription",
          children: Zp.loadoutPerkDescription
        }), (0, Fp.jsxs)("div", {
          ref: ap("act", Dp),
          className: "BoardActions",
          children: [!Zp.loadoutPerkOwned && (0, Fp.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Fp.jsx)(Mo, {
              cost: Zp.loadoutPerkCost,
              loadout: zp
            }), (0, Fp.jsx)(qp.m, {
              disabled: !Zo(zp, Zp.loadoutPerkCost) || op.pending,
              onClick: () => {
                gp.act("loadoutUnlock", Dp)
              },
              children: Tp(`${Ap}:loadoutUnlock`)
            })]
          }), Zp.loadoutPerkOwned && !Zp.loadoutPerkEquipped && (0, Fp.jsx)(qp.d, {
            disabled: Op || op.pending,
            onClick: () => {
              gp.act("loadoutEquip", Dp)
            },
            children: Tp(`${Ap}:loadoutEquip`)
          }), Zp.loadoutPerkOwned && !Zp.loadoutPerkEquipped && Op && (0, Fp.jsx)("span", {
            className: "BoardHint",
            children: Tp(`${Ap}:loadoutSocketsFullHint`)
          }), Zp.loadoutPerkEquipped && (0, Fp.jsx)(qp.Y, {
            disabled: op.pending,
            onClick: () => {
              gp.act("loadoutUnequip", Dp)
            },
            children: Tp(`${Ap}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Go(pp) {
      let {
        icon: op,
        name: gp,
        status: Zp,
        locked: Tp,
        equipped: zp
      } = pp;
      const {
        t: Op
      } = (0, lp.D)();
      return (0, Fp.jsxs)(mp, {
        icon: (0, Fp.jsx)(Jp, {
          itemName: op
        }),
        name: gp,
        children: [null !== Zp && (0, Fp.jsx)("span", {
          className: Bp()("LoadoutStatusText", {
            Locked: Tp
          }),
          children: Zp
        }), zp && (0, Fp.jsx)("span", {
          className: "BoardBadge",
          children: Op(`${Ap}:loadoutEquippedBadge`)
        })]
      })
    }

    function wo(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const Zp = op.loadout;
      if ("loadoutPerks" === op.slot) {
        const pp = Zp.loadoutPerks.find((pp => pp.loadoutPerkId === op.selectedId));
        return (0, Fp.jsx)("section", {
          className: "BoardDetail",
          children: pp && (0, Fp.jsx)(co, {
            view: op,
            controller: gp,
            perk: pp
          })
        })
      }
      const Tp = zo(Zp, op.slot),
        zp = Tp.loadoutSlotOptions.find((pp => pp.loadoutOptionId === op.selectedId));
      return (0, Fp.jsx)("section", {
        className: "BoardDetail",
        children: zp && (0, Fp.jsx)(Wo, {
          view: op,
          controller: gp,
          slot: Tp,
          option: zp
        })
      })
    }

    function Po(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)(), Tp = op.loadout, zp = Ao();
      return (0, Fp.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Zp(`${Ap}:loadoutKit`),
        children: [Tp.loadoutSlots.map((pp => {
          const Tp = pp.loadoutSlotOptions.find((op => op.loadoutOptionId === pp.loadoutSlotEquippedId));
          return (0, Fp.jsxs)("button", {
            ref: zp("section", pp.loadoutSlotKind),
            type: "button",
            className: Bp()("LoadoutKitSlot", {
              Selected: op.slot === pp.loadoutSlotKind
            }),
            onClick: () => {
              gp.selectSlot(pp.loadoutSlotKind)
            },
            children: [(0, Fp.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Tp && (0, Fp.jsx)(Jp, {
                itemName: Tp.loadoutOptionIcon
              })
            }), (0, Fp.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Fp.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Fp.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Zp(So[pp.loadoutSlotKind])
                }), Tp && (0, Fp.jsx)(oo.d, {
                  owned: Tp.loadoutOptionOwnedTier,
                  total: Tp.loadoutOptionTiers.length
                })]
              }), (0, Fp.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Tp || void 0 === Tp ? void 0 : Tp.loadoutOptionName
              })]
            })]
          }, pp.loadoutSlotKind)
        })), (0, Fp.jsx)(Ho, {
          view: op,
          controller: gp
        })]
      })
    }

    function Ho(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const {
        t: Zp
      } = (0, lp.D)(), Tp = op.loadout, zp = Tp.loadoutPerks.filter((pp => pp.loadoutPerkEquipped)), Op = Ao();
      return (0, Fp.jsxs)("button", {
        ref: Op("section", "loadoutPerks"),
        type: "button",
        className: Bp()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === op.slot
        }),
        onClick: () => {
          gp.selectSlot("loadoutPerks")
        },
        children: [(0, Fp.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Fp.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Zp(So.loadoutPerks)
          }), (0, Fp.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Zp(`${Ap}:loadoutPerkCount`, {
              equipped: String(zp.length),
              max: String(Tp.loadoutMaxPerks)
            })
          })]
        }), (0, Fp.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Tp.loadoutMaxPerks
          }, ((pp, op) => {
            const gp = zp[op];
            return (0, Fp.jsxs)("span", {
              className: Bp()("LoadoutSocket", {
                Filled: gp,
                Empty: !gp
              }),
              children: [(0, Fp.jsx)("span", {
                className: "LoadoutSocketWell",
                children: gp && (0, Fp.jsx)(Jp, {
                  itemName: gp.loadoutPerkIcon
                })
              }), (0, Fp.jsx)("span", {
                className: "LoadoutSocketName",
                children: gp ? gp.loadoutPerkName : Zp(`${Ap}:loadoutPerkSocketEmpty`)
              })]
            }, op)
          }))
        })]
      })
    }

    function uo(pp) {
      let {
        icon: op,
        name: gp,
        selected: Zp,
        equipped: Tp,
        locked: zp,
        ownedTier: Op,
        tiers: Dp,
        buttonRef: ap,
        onSelect: Bp
      } = pp;
      const {
        t: Ip
      } = (0, lp.D)();
      return (0, Fp.jsxs)(Xp, {
        icon: (0, Fp.jsx)(Jp, {
          itemName: op
        }),
        name: gp,
        selected: Zp,
        locked: zp,
        buttonRef: ap,
        onSelect: Bp,
        children: [Tp && (0, Fp.jsx)("span", {
          className: "BoardBadge",
          children: Ip(`${Ap}:loadoutEquippedBadge`)
        }), zp && (0, Fp.jsx)("span", {
          className: "BoardBadge Muted",
          children: Ip(`${Ap}:loadoutLocked`)
        }), !zp && (0, Fp.jsx)(oo.d, {
          owned: Op,
          total: Dp
        })]
      })
    }

    function Yo(pp) {
      let {
        view: op,
        controller: gp
      } = pp;
      const Zp = op.loadout,
        Tp = Ao();
      if ("loadoutPerks" === op.slot) return (0, Fp.jsx)("div", {
        className: "BoardTiles",
        children: Zp.loadoutPerks.map((pp => (0, Fp.jsx)(uo, {
          icon: pp.loadoutPerkIcon,
          name: pp.loadoutPerkName,
          selected: op.selectedId === pp.loadoutPerkId,
          equipped: pp.loadoutPerkEquipped,
          locked: !pp.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Tp("hb", pp.loadoutPerkId),
          onSelect: () => {
            gp.select(pp.loadoutPerkId)
          }
        }, pp.loadoutPerkId)))
      });
      const zp = zo(Zp, op.slot);
      return (0, Fp.jsx)("div", {
        className: "BoardTiles",
        children: zp.loadoutSlotOptions.map((pp => (0, Fp.jsx)(uo, {
          icon: pp.loadoutOptionIcon,
          name: pp.loadoutOptionName,
          selected: op.selectedId === pp.loadoutOptionId,
          equipped: zp.loadoutSlotEquippedId === pp.loadoutOptionId,
          locked: 0 === pp.loadoutOptionOwnedTier,
          ownedTier: pp.loadoutOptionOwnedTier,
          tiers: pp.loadoutOptionTiers.length,
          buttonRef: Tp("hb", pp.loadoutOptionId),
          onSelect: () => {
            gp.select(pp.loadoutOptionId)
          }
        }, pp.loadoutOptionId)))
      })
    }

    function xo(pp) {
      let {
        loadout: op
      } = pp;
      return (0, Fp.jsx)(Wp, {
        coins: op.loadoutCoins,
        children: op.loadoutHeldParts.filter((pp => pp.loadoutHeldPartAmount > 0)).map((pp => (0, Fp.jsx)(kp, {
          itemName: pp.loadoutHeldPartItem,
          amount: pp.loadoutHeldPartAmount
        }, pp.loadoutHeldPartCurrency)))
      })
    }

    function Qo(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, Ip.h)(Co, op.getSnapshot()),
        {
          t: Zp
        } = (0, lp.D)();
      if (null === gp.loadout) return null;
      const Tp = gp.notice;
      return (0, Fp.jsx)(Jo, {
        view: gp,
        onDismiss: op.dismiss,
        children: (0, Fp.jsxs)(sp, {
          open: gp.open,
          onDismiss: op.dismiss,
          title: Zp(`${Ap}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Fp.jsx)(xo, {
            loadout: gp.loadout
          }),
          statusRefused: null === Tp || void 0 === Tp ? void 0 : Tp.loadoutNoticeRefused,
          status: (0, Fp.jsxs)(Fp.Fragment, {
            children: [(0, Fp.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Zp(`${Ap}:loadoutRadioBadge`)
            }), null !== Tp && Zp(`${Ap}:${Tp.loadoutNoticeKey}`, {
              name: Tp.loadoutNoticeName,
              tier: (0, po.O)(Tp.loadoutNoticeTier),
              max: String(gp.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Fp.jsx)(Po, {
            view: gp,
            controller: op
          }), (0, Fp.jsx)(Yo, {
            view: gp,
            controller: op
          }), (0, Fp.jsx)(wo, {
            view: gp,
            controller: op
          })]
        })
      })
    }

    function Eo(pp, op, gp) {
      const Zp = pp.locatorEntries.find((pp => pp.locatorEntryId === gp));
      if (!Zp) return null;
      const Tp = Zp.locatorEntryName;
      if ("locatorDisarm" === op) return Zp.locatorEntryArmed ? {
        board: ho(pp, null),
        notice: to("locatorNoticeDisarmed", Tp)
      } : null;
      if ("locatorArm" === op) return Zp.locatorEntryOwned && !Zp.locatorEntryArmed ? {
        board: ho(pp, gp),
        notice: to("locatorNoticeArmed", Tp)
      } : null;
      if (Zp.locatorEntryOwned || pp.locatorCoins < Zp.locatorEntryPrice) return null;
      const zp = ho({
        ...pp,
        locatorCoins: pp.locatorCoins - Zp.locatorEntryPrice
      }, gp);
      return {
        board: {
          ...zp,
          locatorEntries: zp.locatorEntries.map((pp => pp.locatorEntryId === gp ? {
            ...pp,
            locatorEntryOwned: !0
          } : pp))
        },
        notice: to("locatorNoticeBought", Tp)
      }
    }

    function ho(pp, op) {
      return {
        ...pp,
        locatorEntries: pp.locatorEntries.map((pp => {
          const gp = pp.locatorEntryId === op;
          return pp.locatorEntryArmed === gp ? pp : {
            ...pp,
            locatorEntryArmed: gp
          }
        }))
      }
    }

    function to(pp, op) {
      return {
        locatorNoticeKey: pp,
        locatorNoticeRefused: !1,
        locatorNoticeName: op
      }
    }
    const eo = "containmentLocatorView";
    class fo extends go {
      constructor(pp, op, gp, Zp) {
        super(pp, op, gp, Zp, ((pp, op) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: pp,
            locatorAnomalyId: op
          }
        })), Eo), this.snapshot = this.buildSnapshot()
      }
      messageOpens(pp) {
        return pp.locatorMessageOpens
      }
      messageNotice(pp) {
        return pp.locatorNotice
      }
      openingSelection(pp) {
        var op;
        const gp = pp.locatorEntries;
        return (null !== (op = gp.find((pp => pp.locatorEntryArmed))) && void 0 !== op ? op : gp[0]).locatorEntryId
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
    const Ko = {
        locatorContained: `${Ap}:locatorFlavourContained`,
        locatorEncountered: `${Ap}:locatorFlavourEncountered`,
        locatorUnseen: `${Ap}:locatorFlavourUnseen`
      },
      No = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Ap}:locatorAttunedNormal`,
        codexHardOnly: `${Ap}:locatorAttunedHard`
      };

    function pg() {
      return (0, Fp.jsx)(Fp.Fragment, {
        children: Array.from({
          length: 5
        }, ((pp, op) => (0, Fp.jsx)("span", {
          className: "LocatorFly",
          children: (0, Fp.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, op)))
      })
    }

    function og(pp) {
      let {
        entry: op
      } = pp;
      const {
        t: gp
      } = (0, lp.D)();
      return op.locatorEntryArmed ? (0, Fp.jsx)("span", {
        className: "BoardBadge Armed",
        children: gp(`${Ap}:locatorArmedBadge`)
      }) : op.locatorEntryOwned ? (0, Fp.jsx)("span", {
        className: "BoardBadge",
        children: gp(`${Ap}:locatorOwnedBadge`)
      }) : null
    }

    function gg(pp) {
      let {
        entry: op,
        coins: gp,
        inTile: Zp = !1
      } = pp;
      return (0, Fp.jsx)(kp, {
        itemName: yp,
        amount: op.locatorEntryPrice,
        held: gp,
        inTile: Zp
      })
    }

    function Zg(pp) {
      let {
        view: op,
        controller: gp,
        entry: Zp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), zp = Zp.locatorEntryId, Op = op.locators.locatorEntries.find((pp => pp.locatorEntryArmed && pp !== Zp));
      return (0, Fp.jsxs)("div", {
        className: "BoardActions",
        children: [Zp.locatorEntryArmed && (0, Fp.jsx)(qp.Y, {
          disabled: op.pending,
          onClick: () => {
            gp.act("locatorDisarm", zp)
          },
          children: Tp(`${Ap}:locatorDisarm`)
        }), Zp.locatorEntryOwned && !Zp.locatorEntryArmed && (0, Fp.jsx)(qp.d, {
          disabled: op.pending,
          onClick: () => {
            gp.act("locatorArm", zp)
          },
          children: Tp(`${Ap}:locatorArm`)
        }), !Zp.locatorEntryOwned && (0, Fp.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Fp.jsx)(gg, {
            entry: Zp,
            coins: op.locators.locatorCoins
          }), (0, Fp.jsx)(qp.m, {
            disabled: op.locators.locatorCoins < Zp.locatorEntryPrice || op.pending,
            onClick: () => {
              gp.act("locatorBuy", zp)
            },
            children: Tp(`${Ap}:locatorBuy`)
          })]
        }), Op && !Zp.locatorEntryArmed && (0, Fp.jsx)("span", {
          className: "BoardHint",
          children: Tp(`${Ap}:locatorReplacesHint`, {
            name: Op.locatorEntryName
          })
        })]
      })
    }

    function Tg(pp) {
      let {
        entry: op
      } = pp;
      return "locatorUnseen" === op.locatorEntryStanding ? (0, Fp.jsx)(Jp, {
        itemName: "Compass"
      }) : (0, Fp.jsx)(Lp, {
        anomalyId: op.locatorEntryId,
        caught: "locatorContained" === op.locatorEntryStanding
      })
    }

    function zg(pp) {
      let {
        view: op,
        controller: gp,
        entry: Zp
      } = pp;
      const {
        t: Tp
      } = (0, lp.D)(), zp = No[Zp.locatorEntryDifficulty];
      return (0, Fp.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Fp.jsxs)("div", {
          className: Bp()("LocatorLabel", {
            Armed: Zp.locatorEntryArmed
          }),
          children: [(0, Fp.jsx)(mp, {
            icon: (0, Fp.jsx)(Tg, {
              entry: Zp
            }),
            name: Tp(`${Ap}:locatorName`, {
              name: Zp.locatorEntryName
            }),
            children: (0, Fp.jsx)(og, {
              entry: Zp
            })
          }), (0, Fp.jsx)("p", {
            className: "BoardDescription",
            children: Tp(Zp.locatorEntryArmed ? `${Ap}:locatorFlavourArmed` : Ko[Zp.locatorEntryStanding])
          }), null !== zp && (0, Fp.jsx)("p", {
            className: "LocatorAttuned",
            children: Tp(zp)
          }), (0, Fp.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Tp(`${Ap}:locatorUsage`)
          })]
        }), (0, Fp.jsx)(Zg, {
          view: op,
          controller: gp,
          entry: Zp
        })]
      })
    }

    function Og(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, Ip.h)(eo, op.getSnapshot()),
        {
          t: Zp
        } = (0, lp.D)(),
        Tp = gp.locators;
      if (null === Tp) return null;
      const zp = Tp.locatorEntries.find((pp => pp.locatorEntryId === gp.selectedId)),
        Op = gp.notice;
      return (0, Fp.jsxs)(sp, {
        open: gp.open,
        onDismiss: op.dismiss,
        title: Zp(`${Ap}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Fp.jsx)(pg, {}),
        headerExtra: (0, Fp.jsx)(Wp, {
          coins: Tp.locatorCoins
        }),
        statusRefused: null === Op || void 0 === Op ? void 0 : Op.locatorNoticeRefused,
        status: (0, Fp.jsxs)(Fp.Fragment, {
          children: [(0, Fp.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Zp(`${Ap}:locatorKeeperName`)
          }), null !== Op && Zp(`${Ap}:${Op.locatorNoticeKey}`, {
            name: Op.locatorNoticeName
          })]
        }),
        children: [(0, Fp.jsx)("div", {
          className: "BoardTiles",
          children: Tp.locatorEntries.map((pp => (0, Fp.jsxs)(Xp, {
            icon: (0, Fp.jsx)(Tg, {
              entry: pp
            }),
            name: pp.locatorEntryName,
            selected: pp === zp,
            locked: !1,
            className: Bp()("LocatorTag", {
              Armed: pp.locatorEntryArmed
            }),
            onSelect: () => {
              op.select(pp.locatorEntryId)
            },
            children: [(0, Fp.jsx)(og, {
              entry: pp
            }), !pp.locatorEntryOwned && (0, Fp.jsx)(gg, {
              entry: pp,
              coins: Tp.locatorCoins,
              inTile: !0
            })]
          }, pp.locatorEntryId)))
        }), (0, Fp.jsx)(zg, {
          view: gp,
          controller: op,
          entry: zp
        })]
      })
    }

    function Dg(pp) {
      let {
        loadout: op,
        codex: gp,
        locator: Zp
      } = pp;
      return (0, Fp.jsxs)(Fp.Fragment, {
        children: [(0, Fp.jsx)(Qo, {
          controller: op
        }), (0, Fp.jsx)(Np, {
          controller: gp
        }), (0, Fp.jsx)(Og, {
          controller: Zp
        })]
      })
    }
    var ag = gp(45343);
    class Bg {
      constructor(pp) {
        this.sendMessageToServer = pp, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(pp, op) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, op(), this.notify()
        }), ag.b), this.sendMessageToServer(pp), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(pp) {
        return this.listeners.add(pp), () => {
          this.listeners.delete(pp)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const pp of this.listeners) pp()
      }
    }
    var Ig = gp(65636);
    const lg = new Map([
      ["npc_general", ro],
      ["npc_tentacle_guy", Ig]
    ]);

    function bg(pp) {
      const op = lg.get(pp);
      if (void 0 === op) return null;
      const gp = document.createElement("img");
      return gp.src = op, gp.alt = "", gp.draggable = !1, gp.style.imageRendering = "pixelated", gp
    }
    const jg = function() {
      let pp, op = !1,
        gp = null,
        ap = null;
      const Bp = [],
        Ip = pp => {
          for (const op of Bp) op !== pp && op.close();
          (0, Dp.E)()
        },
        lp = pp => {
          pp && (0, Dp.p)()
        },
        bp = new Bg((op => {
          pp.sendMessageToServer(op.messageType, op.data)
        })),
        jp = new io((pp => {
          Op.e.Zl(Co, pp, !0)
        }), Ip, lp, bp),
        qp = new wp((pp => {
          Op.e.Zl(Gp, pp, !0)
        }), Ip, lp),
        Cp = new fo((pp => {
          Op.e.Zl(eo, pp, !0)
        }), Ip, lp, bp);
      Bp.push(jp, qp, Cp);
      return {
        onCreate: op => {
          pp = op, gp = (0, Dp.Q)(null, {
            content: (0, Zp.createElement)(Dg, {
              loadout: jp,
              codex: qp,
              locator: Cp
            }),
            onClose: () => {
              for (const pp of Bp) pp.close()
            }
          }), ap = (0, zp.h)(bg)
        },
        onReceivedMessageFromServer: (pp, op) => {
          "containmentLoadout" === pp ? jp.yl(op) : "containmentLoadoutClose" === pp ? jp.isOpen() && (jp.close(), (0, Dp.l)()) : "containmentCodex" === pp ? qp.yl(op) : "containmentLocator" === pp && Cp.yl(op)
        },
        Ll: () => {
          op || Tp.b.get("loadingOverlayVisible") || (op = !0, pp.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var pp, op;
          null === (pp = gp) || void 0 === pp || pp(), gp = null, null === (op = ap) || void 0 === op || op(), ap = null;
          for (const gp of Bp) gp.dispose();
          bp.dispose()
        }
      }
    }
  },
  37793: (pp, op, gp) => {
    gp.d(op, {
      C: () => cp,
      F: () => Xp,
      G: () => Gp,
      c: () => ap,
      e: () => Jp,
      i: () => Dp,
      l: () => np,
      p: () => yp,
      q: () => Sp,
      s: () => Mp,
      t: () => kp,
      u: () => Ap,
      x: () => mp,
      z: () => Wp
    });
    var Zp = gp(33);
    const Tp = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zp = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Op = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Dp = zp.filter((pp => "docsButton" !== pp)),
      ap = Op.filter((pp => "aiHelperButton" !== pp)),
      Bp = "codeEditorTutorials",
      Ip = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      lp = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bp = null,
      jp = null;
    const qp = new Set,
      Cp = new Set;
    let ip = null;
    const Up = new Set,
      rp = new Set;

    function dp() {
      rp.forEach((pp => {
        pp()
      }))
    }

    function Vp() {
      if (!bp) {
        const pp = Zp.j.getItem(Bp);
        bp = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof pp && null !== pp ? pp : {}
        }
      }
      return bp
    }

    function vp(pp) {
      const op = Vp();
      op[pp] || (bp = {
        ...op,
        [pp]: !0
      }, Zp.j.setItem(Bp, bp))
    }

    function Sp(pp) {
      return "docsOverview" === pp ? zp : "aiHelperOverview" === pp ? Op : jp ? Tp[jp] : []
    }

    function Rp(pp) {
      return ("worldCodeButton" !== pp || !Vp().worldCodeIntroShown) && !Up.has(pp)
    }

    function Fp(pp) {
      var op;
      return (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp ? ip.stepsDone : qp
    }

    function Ap(pp, op) {
      if (! function(pp) {
          return ip ? ip.name === pp : "welcome" === pp
        }(pp) || !Rp(op) || Fp(pp).has(op)) return !1;
      if (ip) return !0;
      const gp = Ip[op];
      return gp ? !Vp()[gp] || Cp.has(op) : !Vp()[lp[pp]]
    }

    function yp(pp) {
      var op;
      return null !== (op = Sp(pp).find((op => Ap(pp, op)))) && void 0 !== op ? op : null
    }

    function sp(pp) {
      var op;
      vp(lp[pp]), (null === (op = ip) || void 0 === op ? void 0 : op.name) === pp && (ip = null)
    }

    function Jp(pp) {
      const op = (ip ? [ip.name] : ["welcome", "docsOverview"]).find((op => yp(op) === pp));
      if (!op) return;
      Fp(op).add(pp);
      const gp = Ip[pp];
      gp && (vp(gp), ip || Cp.add(pp)), null === yp(op) && sp(op), dp()
    }

    function Lp(pp, op) {
      const gp = Sp(pp),
        Zp = Fp(pp);
      for (let Tp = gp.indexOf(op) - 1; Tp >= 0; Tp--)
        if (Zp.has(gp[Tp]) && Rp(gp[Tp])) return gp[Tp];
      return null
    }

    function kp(pp, op) {
      return null !== Lp(pp, op)
    }

    function Mp(pp, op) {
      const gp = Lp(pp, op);
      gp && (Fp(pp).delete(gp), dp())
    }

    function np(pp) {
      sp(pp), "welcome" === pp && Sp("welcome").forEach((pp => {
        const op = Ip[pp];
        op && vp(op)
      })), dp()
    }

    function Xp(pp) {
      ip = {
        name: pp,
        stepsDone: new Set
      }, dp()
    }

    function mp() {
      (ip || 0 !== qp.size || 0 !== Cp.size) && (ip = null, qp.clear(), Cp.clear(), dp())
    }

    function Wp(pp, op) {
      const gp = op ? pp : jp === pp ? null : jp;
      gp !== jp && (jp = gp, dp())
    }

    function cp(pp, op) {
      Up.has(pp) === op && (op ? Up.delete(pp) : Up.add(pp), dp())
    }

    function Gp(pp) {
      return rp.add(pp), () => {
        rp.delete(pp)
      }
    }
  },
  65521: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  65524: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  65532: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  65534: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  65538: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  65540: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  65546: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  65555: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  65564: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  65566: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  65569: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  65577: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  65579: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  65587: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  65592: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  65599: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  65601: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  65610: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  65613: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  65615: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  65617: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  65626: (pp, op, gp) => {
    pp.exports = gp.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  65636: pp => {
    pp.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);