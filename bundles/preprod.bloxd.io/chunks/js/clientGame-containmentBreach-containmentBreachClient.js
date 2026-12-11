export const id = 18;
export const ids = [18];
export const modules = {
  64338: (xx, Ex, Hx) => {
    var Kx = {
      "./breach-zero-uncaught.webp": 64347,
      "./breach-zero.webp": 64349,
      "./brood-father-uncaught.webp": 64358,
      "./brood-father.webp": 64364,
      "./carousel-uncaught.webp": 64370,
      "./carousel.webp": 64378,
      "./deadlock-uncaught.webp": 64381,
      "./deadlock.webp": 64388,
      "./doom-warlord-uncaught.webp": 64393,
      "./doom-warlord.webp": 64396,
      "./frost-revenant-uncaught.webp": 64402,
      "./frost-revenant.webp": 64409,
      "./hollow-choir-uncaught.webp": 64418,
      "./hollow-choir.webp": 64421,
      "./magma-warden-uncaught.webp": 64423,
      "./magma-warden.webp": 64427,
      "./patient-zero-uncaught.webp": 64432,
      "./patient-zero.webp": 64440,
      "./siege-engine-uncaught.webp": 64449,
      "./siege-engine.webp": 64457,
      "./warp-stalker-uncaught.webp": 64461,
      "./warp-stalker.webp": 64464
    };

    function rx(xx) {
      var Ex = vx(xx);
      return Hx(Ex)
    }

    function vx(xx) {
      if (!Hx.o(Kx, xx)) {
        var Ex = new Error("Cannot find module '" + xx + "'");
        throw Ex.code = "MODULE_NOT_FOUND", Ex
      }
      return Kx[xx]
    }
    rx.keys = function() {
      return Object.keys(Kx)
    }, rx.resolve = vx, xx.exports = rx, rx.id = 64338
  },
  37526: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Bx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(1482);

    function Bx(xx) {
      let {
        owned: Ex,
        total: Hx
      } = xx;
      return Hx <= 1 ? null : (0, vx.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Hx
        }, ((xx, Hx) => (0, vx.jsx)("span", {
          className: rx()("TierPip", {
            Filled: Hx < Ex
          })
        }, Hx)))
      })
    }
  },
  37310: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Ax,
      f: () => Rx,
      j: () => tx,
      l: () => Zx
    });
    var Kx = Hx(1311),
      rx = Hx.n(Kx),
      vx = Hx(76),
      Bx = Hx(89),
      ox = Hx(1676),
      fx = Hx(1772),
      cx = Hx(1670),
      Tx = Hx(1497),
      px = Hx(1391),
      hx = Hx(37319),
      Px = Hx(1482);

    function Zx(xx) {
      const [Ex, Hx] = (0, vx.useState)((() => (0, hx.l)(xx)));
      return (0, vx.useEffect)((() => (Hx((0, hx.l)(xx)), (0, hx.D)((() => {
        Hx((0, hx.l)(xx))
      })))), [xx]), Ex
    }

    function jx(xx, Ex) {
      "function" === typeof xx ? xx(Ex) : xx && (xx.current = Ex)
    }

    function Yx(xx) {
      let {
        tutorial: Ex,
        step: Hx,
        enabled: Kx = !0
      } = xx;
      const rx = Zx(Ex);
      return Kx && rx === Hx
    }

    function Sx(xx, Ex) {
      const Hx = (0, hx.o)(xx),
        Kx = Hx.indexOf(Ex);
      return !Hx.slice(Kx + 1).some((Ex => (0, hx.r)(xx, Ex)))
    }

    function dx(xx, Ex, Hx, Kx) {
      let {
        tutorial: rx,
        step: vx,
        waitForClick: Bx = !1,
        onPrevious: ox
      } = xx;
      const fx = Ex && (0, hx.q)(rx, vx),
        cx = Ex && !Sx(rx, vx),
        px = Bx ? Kx : Hx;
      let Px = null;
      fx ? Px = () => {
        null === ox || void 0 === ox || ox(), (0, hx.p)(rx, vx)
      } : cx && (Px = () => {
        (0, hx.j)(rx)
      }), (0, Tx.t)("popup", null !== px && void 0 !== px ? px : Hx, Px, Ex && null !== px, null, fx ? void 0 : "controller:menusSkipTutorial")
    }

    function Gx(xx) {
      let {
        tutorial: Ex,
        step: Hx,
        text: Kx,
        waitForClick: rx = !1,
        onPrevious: vx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)(), ox = Sx(Ex, Hx);
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)("div", {
          className: "TutorialStepText",
          children: Kx
        }), (0, Px.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, hx.q)(Ex, Hx) && (0, Px.jsx)(fx.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vx || void 0 === vx || vx(), (0, hx.p)(Ex, Hx)
            },
            children: Bx("tutorial:back")
          }), !rx && (0, Px.jsx)(fx.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hx.e)(Hx)
            },
            padDefaultFocus: !0,
            children: Bx(ox ? "tutorial:done" : "tutorial:next")
          }), !ox && (0, Px.jsx)(fx.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, hx.j)(Ex)
            },
            children: Bx("tutorial:skip")
          })]
        })]
      })
    }
    const ux = 6;

    function ax(xx) {
      let {
        rect: Ex,
        margin: Hx
      } = xx;
      const Kx = Math.max(0, Ex.top - Hx),
        rx = Ex.bottom + Hx,
        vx = Math.max(0, Ex.left - Hx),
        Bx = Ex.right + Hx;
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Kx
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: 0,
            width: vx,
            height: rx - Kx
          }
        }), (0, Px.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: Bx,
            right: 0,
            height: rx - Kx
          }
        })]
      })
    }

    function Rx(xx) {
      let {
        target: Ex,
        placement: Hx,
        boxRef: Kx,
        className: fx,
        spotlight: Tx = !0,
        spotlightMargin: px = ux,
        children: hx
      } = xx;
      const {
        getArrowProps: Zx,
        getTooltipProps: jx,
        setTooltipRef: Yx,
        setTriggerRef: Sx,
        update: dx
      } = (0, ox.c)({
        placement: Hx,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, px]
      });
      (0, vx.useLayoutEffect)((() => {
        Sx(Ex)
      }), [Ex, Sx]);
      const Gx = function(xx, Ex) {
        const [Hx, Kx] = (0, vx.useState)(null);
        return (0, vx.useEffect)((() => {
          if (!Ex || !xx) return void Kx(null);
          let Hx = 0,
            rx = null;
          const vx = () => {
            const Ex = xx.getBoundingClientRect();
            rx && Ex.left === rx.left && Ex.top === rx.top && Ex.width === rx.width && Ex.height === rx.height || (rx = Ex, Kx(Ex)), Hx = requestAnimationFrame(vx)
          };
          return vx(), () => {
            cancelAnimationFrame(Hx)
          }
        }), [xx, Ex]), Hx
      }(Ex, Tx);
      (0, vx.useEffect)((() => {
        null === dx || void 0 === dx || dx()
      }), [Gx, dx]), (0, vx.useEffect)((() => {
        if (Tx || !Ex || !dx) return;
        const xx = new ResizeObserver((() => {
          dx()
        }));
        return xx.observe(Ex), Ex.parentElement && xx.observe(Ex.parentElement), () => {
          xx.disconnect()
        }
      }), [Ex, Tx, dx]), (0, vx.useEffect)((() => {
        Tx && (null === Ex || void 0 === Ex || Ex.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Ex, Tx]);
      const Rx = (0, vx.useCallback)((xx => {
        Yx(xx), Kx && (Kx.current = xx)
      }), [Yx, Kx]);
      return (0, Bx.createPortal)((0, Px.jsxs)(Px.Fragment, {
        children: [Gx && (0, Px.jsx)(ax, {
          rect: Gx,
          margin: px
        }), (0, Px.jsxs)("div", {
          ref: Rx,
          ...jx({
            className: rx()("tooltip-container SmallTextLight TutorialStep", fx)
          }),
          children: [hx, (0, Px.jsx)("div", {
            ...Zx({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, cx.l)())
    }
    const tx = (0, vx.forwardRef)((function(xx, Ex) {
      let {
        placement: Hx = "right",
        children: Kx,
        ...rx
      } = xx;
      const Bx = Yx(rx),
        ox = (0, vx.useRef)(null),
        fx = (0, vx.useRef)(null);
      dx(rx, Bx, ox, fx);
      const [cx, Tx] = (0, vx.useState)(null), px = Kx.ref, hx = (0, vx.useCallback)((xx => {
        fx.current = xx, Tx(xx), jx(Ex, xx), jx(px, xx)
      }), [Ex, px]);
      return (0, Px.jsxs)(Px.Fragment, {
        children: [(0, vx.cloneElement)(Kx, {
          ref: hx
        }), Bx && (0, Px.jsx)(Rx, {
          target: cx,
          placement: Hx,
          boxRef: ox,
          children: (0, Px.jsx)(Gx, {
            ...rx
          })
        })]
      })
    }));

    function Ax(xx) {
      const Ex = Yx(xx),
        Hx = (0, vx.useRef)(null);
      return dx(xx, Ex, Hx, null), Ex ? (0, Bx.createPortal)((0, Px.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Px.jsx)("div", {
          ref: Hx,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Px.jsx)(Gx, {
            ...xx
          })
        })
      }), (0, cx.l)()) : null
    }
  },
  64467: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => Kx
    });
    class Kx {
      constructor(xx, Ex, Hx) {
        this.ap = xx, this.beforeOpen = Ex, this.afterClose = Hx, this.open = !1, this.hP = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.hP && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(xx) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(xx)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.hP = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.hP || (this.snapshot = this.buildSnapshot(), this.ap(this.snapshot))
      }
    }
  },
  64329: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => TH
    });
    var Kx = Hx(76);
    var rx = Hx(25),
      vx = Hx(2548),
      Bx = Hx(30),
      ox = Hx(4058),
      fx = Hx(1311),
      cx = Hx.n(fx),
      Tx = Hx(1766),
      px = Hx(1391),
      hx = Hx(6412),
      Px = Hx(1790),
      Zx = Hx(1772),
      jx = Hx(2557),
      Yx = Hx(1670),
      Sx = Hx(2395),
      dx = Hx(2487),
      Gx = Hx(142);
    const ux = Hx(64338),
      ax = Object.fromEntries(ux.keys().map((xx => [xx.replace(/^\.\/(.*)\.webp$/, "$1"), ux(xx)]))),
      Rx = new Set;

    function tx(xx, Ex) {
      const Hx = Ex ? xx : `${xx}-uncaught`,
        Kx = (0, Gx.b)(ax, Hx);
      return void 0 !== Kx || Rx.has(Hx) || (Rx.add(Hx), console.warn(`Containment Breach has no mugshot ${Hx}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Kx
    }
    var Ax = Hx(1482);
    const bx = "containmentBreach",
      Qx = "Gold Coin";

    function nx(xx) {
      let {
        open: Ex,
        onDismiss: Hx,
        title: Kx,
        className: rx,
        decor: vx,
        headerExtra: Bx,
        status: ox,
        statusRefused: fx = !1,
        children: Tx
      } = xx;
      const px = `${rx}Title`;
      return (0, Ax.jsx)(hx.b, {
        show: Ex,
        close: Hx,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Ax.jsxs)("section", {
          className: cx()("ContainmentBoardPanel", rx),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": px,
          children: [vx && (0, Ax.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: vx
          }), (0, Ax.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Ax.jsx)("h2", {
              id: px,
              className: "VisuallyHidden",
              children: Kx
            }), Bx, (0, Ax.jsx)(Zx.k, {
              onClick: Hx
            })]
          }), (0, Ax.jsx)("div", {
            className: "BoardBody",
            children: Tx
          }), void 0 !== ox && (0, Ax.jsx)("footer", {
            className: cx()("BoardStatus", {
              Refused: fx
            }),
            children: ox
          })]
        })
      })
    }

    function wx(xx) {
      let {
        itemName: Ex
      } = xx;
      return (0, Ax.jsx)(jx.e, {
        itemName: Ex,
        amount: 0
      })
    }

    function Dx(xx) {
      let {
        anomalyId: Ex,
        caught: Hx
      } = xx;
      const rx = (0, Kx.useRef)(null);
      return (0, Px.b)(rx, !Hx), (0, Ax.jsx)("span", {
        ref: rx,
        className: cx()("BoardMugshot", {
          Uncaught: !Hx
        }),
        children: (0, Ax.jsx)("img", {
          src: tx(Ex, Hx),
          alt: "",
          draggable: !1
        })
      })
    }

    function Fx(xx) {
      let {
        itemName: Ex,
        amount: Hx,
        held: Kx,
        inTile: rx = !1
      } = xx;
      return (0, Ax.jsx)(Yx.g, {
        delayShow: 200,
        hoverOnly: rx,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Ax.jsx)(qx, {
          itemName: Ex,
          amount: Hx,
          held: Kx
        }),
        children: (0, Ax.jsxs)("span", {
          className: cx()("BoardChip", {
            Short: void 0 !== Kx && Kx < Hx
          }),
          children: [(0, Ax.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Ax.jsx)(wx, {
              itemName: Ex
            })
          }), Hx.toLocaleString()]
        })
      })
    }
    const Xx = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function qx(xx) {
      var Ex;
      let {
        itemName: Hx,
        amount: Kx,
        held: rx
      } = xx;
      const {
        t: vx
      } = (0, px.J)(), Bx = (0, dx.l)("itemInfo", (xx => xx[Hx])), {
        lore: ox,
        droppedBy: fx
      } = function(xx) {
        if ("string" !== typeof xx) return {
          lore: xx,
          droppedBy: null
        };
        const Ex = Xx.exec(xx);
        return null === Ex ? {
          lore: xx,
          droppedBy: null
        } : {
          lore: "" === Ex[1] ? void 0 : Ex[1],
          droppedBy: Ex[2]
        }
      }(null === Bx || void 0 === Bx ? void 0 : Bx.description);
      return (0, Ax.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Ax.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Ax.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Ax.jsx)(wx, {
              itemName: Hx
            })
          }), (0, Ax.jsx)(Sx.c, {
            text: null !== (Ex = null === Bx || void 0 === Bx ? void 0 : Bx.displayName) && void 0 !== Ex ? Ex : Hx,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== ox || null !== fx) && (0, Ax.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== ox && (0, Ax.jsx)(Sx.c, {
            text: ox,
            className: "BoardChipTooltipDescription"
          }), null !== fx && (0, Ax.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Ax.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: vx(`${bx}:chipDroppedBy`)
            }), fx]
          })]
        }), void 0 !== rx && (0, Ax.jsxs)("div", {
          className: cx()("BoardChipTooltipHeld", {
            Short: rx < Kx
          }),
          children: [(0, Ax.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: vx(`${bx}:chipYouHave`)
          }), (0, Ax.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Ax.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: rx.toLocaleString()
            }), ` / ${Kx.toLocaleString()}`]
          }), (0, Ax.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Ax.jsx)("span", {
              style: {
                width: (Kx > 0 ? 100 * Math.min(1, rx / Kx) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function gx(xx) {
      let {
        icon: Ex,
        name: Hx,
        selected: Kx,
        locked: rx,
        className: vx,
        buttonRef: Bx,
        onSelect: ox,
        children: fx
      } = xx;
      return (0, Ax.jsxs)("button", {
        ref: Bx,
        type: "button",
        className: cx()("BoardTile", vx, {
          Selected: Kx,
          Locked: rx
        }),
        onClick: ox,
        children: [(0, Ax.jsx)("span", {
          className: "BoardTileIcon",
          children: Ex
        }), (0, Ax.jsx)("span", {
          className: "BoardTileName",
          children: Hx
        }), fx]
      })
    }

    function Vx(xx) {
      let {
        icon: Ex,
        name: Hx,
        children: Kx
      } = xx;
      return (0, Ax.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Ax.jsx)("span", {
          className: "BoardDetailIcon",
          children: Ex
        }), (0, Ax.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Ax.jsx)("h3", {
            children: Hx
          }), (0, Ax.jsx)("span", {
            className: "BoardDetailStatus",
            children: Kx
          })]
        })]
      })
    }

    function Ix(xx) {
      let {
        coins: Ex,
        children: Hx
      } = xx;
      return (0, Ax.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Ax.jsx)(Fx, {
          itemName: Qx,
          amount: Ex
        }), Hx]
      })
    }
    var lx = Hx(64467);
    const yx = "containmentCodexView";
    class Ux extends lx.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = xx => {
          this.selectedId = xx, this.emit()
        }
      }
      Lp(xx) {
        this.entries = xx.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const kx = {
        codexAnyDifficulty: `${bx}:codexNeedsAny`,
        codexNormalOnly: `${bx}:codexNeedsNormal`,
        codexHardOnly: `${bx}:codexNeedsHard`
      },
      Mx = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Jx = {
        codexContained: `${bx}:codexContainedBadge`,
        codexEncountered: `${bx}:codexEncounteredBadge`,
        codexUnidentified: `${bx}:codexUnidentifiedBadge`
      },
      ex = ["94%", "81%", "88%", "46%", "72%"];

    function mx(xx) {
      let {
        entry: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)();
      return (0, Ax.jsx)("span", {
        className: cx()("BoardBadge", Mx[Ex.codexEntryState]),
        children: Hx(Jx[Ex.codexEntryState])
      })
    }

    function Lx(xx) {
      const {
        t: Ex
      } = (0, px.J)();
      return "codexUnidentified" === xx.codexEntryState ? Ex(`${bx}:codexUnidentifiedName`) : xx.codexEntryName
    }

    function Ox(xx) {
      let {
        entry: Ex
      } = xx;
      return "codexUnidentified" === Ex.codexEntryState ? (0, Ax.jsx)(wx, {
        itemName: "Book"
      }) : (0, Ax.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Ax.jsx)(Dx, {
          anomalyId: Ex.codexEntryId,
          caught: "codexContained" === Ex.codexEntryState
        }), (0, Ax.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Wx(xx) {
      let {
        entry: Ex,
        selected: Hx,
        onSelect: Kx
      } = xx;
      const rx = "codexUnidentified" === Ex.codexEntryState;
      return (0, Ax.jsxs)(gx, {
        icon: (0, Ax.jsx)(Ox, {
          entry: Ex
        }),
        name: Lx(Ex),
        selected: Hx,
        locked: rx,
        className: cx()("CodexFolder", Mx[Ex.codexEntryState]),
        onSelect: () => {
          Kx(Ex.codexEntryId)
        },
        children: [!rx && (0, Ax.jsx)(mx, {
          entry: Ex
        }), rx && (0, Ax.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ix(xx) {
      let {
        count: Ex
      } = xx;
      const Hx = [];
      for (let Kx = Math.min(Ex, 25); Kx > 0; Kx -= 5) Hx.push(Math.min(Kx, 5));
      return (0, Ax.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Hx.map(((xx, Ex) => (0, Ax.jsx)("span", {
          className: cx()("CodexTallyGroup", {
            Gate: 5 === xx
          }),
          children: Array.from({
            length: Math.min(xx, 4)
          }, ((xx, Ex) => (0, Ax.jsx)("span", {
            className: "CodexTallyMark"
          }, Ex)))
        }, Ex)))
      })
    }

    function zx(xx) {
      let {
        contained: Ex,
        total: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return (0, Ax.jsxs)("div", {
        className: "CodexProgress",
        children: [Kx(`${bx}:codexProgress`, {
          contained: String(Ex),
          total: String(Hx)
        }), (0, Ax.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Ax.jsx)("span", {
            style: {
              width: Ex / Hx * 100 + "%"
            }
          })
        })]
      })
    }

    function Nx(xx) {
      let {
        entry: Ex,
        fileNumber: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)(), rx = "codexContained" === Ex.codexEntryState;
      return (0, Ax.jsx)("section", {
        className: "BoardDetail",
        children: (0, Ax.jsxs)("article", {
          className: cx()("CodexDossier", Mx[Ex.codexEntryState]),
          children: [(0, Ax.jsx)("span", {
            className: "CodexFileNumber",
            children: Kx(`${bx}:codexFileNumber`, {
              number: String(Hx).padStart(3, "0")
            })
          }), (0, Ax.jsx)(Vx, {
            icon: (0, Ax.jsx)(Ox, {
              entry: Ex
            }),
            name: Lx(Ex),
            children: (0, Ax.jsx)(mx, {
              entry: Ex
            })
          }), rx && (0, Ax.jsxs)(Ax.Fragment, {
            children: [(0, Ax.jsx)("p", {
              className: "BoardDescription",
              children: Ex.codexEntryLore
            }), (0, Ax.jsxs)("p", {
              className: "CodexTally",
              children: [Kx(`${bx}:codexContainments`, {
                count: String(Ex.codexEntryContainedCount)
              }), (0, Ax.jsx)(ix, {
                count: Ex.codexEntryContainedCount
              })]
            }), (0, Ax.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Kx(`${bx}:codexContainedBadge`)
            })]
          }), !rx && (0, Ax.jsxs)(Ax.Fragment, {
            children: [(0, Ax.jsxs)("div", {
              className: "CodexRedaction",
              children: [ex.map((xx => (0, Ax.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: xx
                }
              }, xx))), (0, Ax.jsx)("p", {
                className: "CodexRedacted",
                children: Kx(`${bx}:codexRedacted`)
              })]
            }), "" !== Ex.codexEntryHint && (0, Ax.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Ax.jsx)("h4", {
                children: Kx(`${bx}:codexHintLabel`)
              }), (0, Ax.jsx)("p", {
                children: Ex.codexEntryHint
              })]
            }), (0, Ax.jsx)("p", {
              className: "CodexClearance",
              children: Kx(kx[Ex.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Cx(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, Tx.j)(yx, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, px.J)();
      if (0 === Hx.entries.length) return null;
      const rx = Hx.entries.find((xx => xx.codexEntryId === Hx.selectedId)),
        vx = Hx.entries.filter((xx => "codexContained" === xx.codexEntryState)).length,
        Bx = Hx.entries.map((xx => xx.codexEntryId)).sort().indexOf(rx.codexEntryId) + 1;
      return (0, Ax.jsxs)(nx, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx(`${bx}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Ax.jsx)(zx, {
          contained: vx,
          total: Hx.entries.length
        }),
        children: [(0, Ax.jsx)("div", {
          className: "BoardTiles",
          children: Hx.entries.map((xx => (0, Ax.jsx)(Wx, {
            entry: xx,
            selected: xx === rx,
            onSelect: Ex.select
          }, xx.codexEntryId)))
        }), (0, Ax.jsx)(Nx, {
          entry: rx,
          fileNumber: Bx
        })]
      })
    }
    var sx = Hx(468),
      xE = Hx(37526);
    class EE extends lx.c {
      constructor(xx, Ex, Hx, Kx, rx, vx) {
        super(xx, Ex, Hx), this.requests = Kx, this.toRequest = rx, this.predict = vx, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = xx => {
          this.selectedId = xx, this.emit()
        }, this.act = (xx, Ex) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(xx, Ex), this.rollBack)) return;
          const Hx = this.predict(this.board, xx, Ex);
          null !== Hx && (this.board = Hx.board, this.notice = Hx.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Kx.subscribe((() => {
          this.emit()
        }))
      }
      Lp(xx) {
        const Ex = this.messageOpens(xx);
        if (Ex && this.open) return this.board === this.confirmed && (this.board = xx), this.confirmed = xx, void this.emit();
        this.board = xx, this.confirmed = xx;
        const Hx = this.requests.settle();
        if (Ex) return this.notice = null, this.selectedId = this.openingSelection(xx), void this.show();
        const Kx = this.messageNotice(xx);
        (null !== Kx || Hx) && (this.notice = Kx), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function HE(xx, Ex) {
      return xx.loadoutCoins >= Ex.loadoutCostCoins && Ex.loadoutCostParts.every((Ex => function(xx, Ex) {
        return KE(xx, Ex).loadoutHeldPartAmount
      }(xx, Ex.loadoutPartCurrency) >= Ex.loadoutPartAmount))
    }

    function KE(xx, Ex) {
      return xx.loadoutHeldParts.find((xx => xx.loadoutHeldPartCurrency === Ex))
    }

    function rE(xx, Ex) {
      return xx.loadoutSlots.find((xx => xx.loadoutSlotKind === Ex))
    }

    function vE(xx) {
      return xx.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)).length >= xx.loadoutMaxPerks
    }

    function BE(xx, Ex, Hx) {
      for (const rx of xx.loadoutSlots) {
        const Kx = rx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === Hx));
        if (Kx) return "loadoutArmour" === rx.loadoutSlotKind ? fE(xx, rx, Kx, Ex) : oE(xx, rx, Kx, Ex)
      }
      const Kx = xx.loadoutPerks.find((xx => xx.loadoutPerkId === Hx));
      return Kx ? function(xx, Ex, Hx) {
        const Kx = Ex.loadoutPerkOwned,
          rx = Ex.loadoutPerkEquipped,
          vx = Ex.loadoutPerkName,
          Bx = vE(xx);
        if ("loadoutUnlock" === Hx) {
          if (Kx || !HE(xx, Ex.loadoutPerkCost)) return null;
          const Hx = {
            ...Ex,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Bx
          };
          return {
            board: TE(pE(xx, Ex.loadoutPerkCost), Hx),
            notice: hE(Bx ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", vx)
          }
        }
        if ("loadoutUpgrade" === Hx || !Kx || "loadoutEquip" === Hx === rx || !rx && Bx) return null;
        return {
          board: TE(xx, {
            ...Ex,
            loadoutPerkEquipped: !rx
          }),
          notice: hE(rx ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", vx)
        }
      }(xx, Kx, Ex) : null
    }

    function oE(xx, Ex, Hx, Kx) {
      const rx = Hx.loadoutOptionOwnedTier,
        vx = Hx.loadoutOptionName;
      if ("loadoutEquip" === Kx) return 0 === rx ? null : {
        board: cE(xx, Ex, Hx.loadoutOptionId, null),
        notice: hE("loadoutNoticeEquipped", vx)
      };
      const Bx = "loadoutUnlock" === Kx;
      if (Bx && 0 !== rx || "loadoutUpgrade" === Kx && (0 === rx || rx >= Hx.loadoutOptionTiers.length) || "loadoutUnequip" === Kx) return null;
      const ox = Hx.loadoutOptionTiers[rx].loadoutTierCost;
      if (!HE(xx, ox)) return null;
      const fx = {
          ...Hx,
          loadoutOptionOwnedTier: rx + 1
        },
        cx = Bx ? Hx.loadoutOptionId : Ex.loadoutSlotEquippedId;
      return {
        board: cE(pE(xx, ox), Ex, cx, fx),
        notice: Bx ? hE("loadoutNoticeUnlocked", vx) : hE("loadoutNoticeUpgraded", vx, rx + 1)
      }
    }

    function fE(xx, Ex, Hx, Kx) {
      const rx = Hx.loadoutOptionOwnedTier > 0,
        vx = Hx.loadoutOptionName;
      if ("loadoutEquip" === Kx && rx) return {
        board: cE(xx, Ex, Hx.loadoutOptionId, null),
        notice: hE("loadoutNoticeEquipped", vx)
      };
      const Bx = Hx.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Kx || rx || !HE(xx, Bx) ? null : {
        board: cE(pE(xx, Bx), Ex, Hx.loadoutOptionId, {
          ...Hx,
          loadoutOptionOwnedTier: 1
        }),
        notice: hE("loadoutNoticeUnlocked", vx)
      }
    }

    function cE(xx, Ex, Hx, Kx) {
      const rx = {
        ...Ex,
        loadoutSlotEquippedId: Hx,
        loadoutSlotOptions: Ex.loadoutSlotOptions.map((xx => null !== Kx && xx.loadoutOptionId === Kx.loadoutOptionId ? Kx : xx))
      };
      return {
        ...xx,
        loadoutSlots: xx.loadoutSlots.map((xx => xx === Ex ? rx : xx))
      }
    }

    function TE(xx, Ex) {
      return {
        ...xx,
        loadoutPerks: xx.loadoutPerks.map((xx => xx.loadoutPerkId === Ex.loadoutPerkId ? Ex : xx))
      }
    }

    function pE(xx, Ex) {
      return {
        ...xx,
        loadoutCoins: xx.loadoutCoins - Ex.loadoutCostCoins,
        loadoutHeldParts: xx.loadoutHeldParts.map((xx => {
          const Hx = Ex.loadoutCostParts.find((Ex => Ex.loadoutPartCurrency === xx.loadoutHeldPartCurrency));
          return Hx ? {
            ...xx,
            loadoutHeldPartAmount: xx.loadoutHeldPartAmount - Hx.loadoutPartAmount
          } : xx
        }))
      }
    }

    function hE(xx, Ex) {
      return {
        loadoutNoticeKey: xx,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Ex,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const PE = "containmentLoadoutView";
    class ZE extends EE {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, Hx, Kx, ((xx, Ex) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: xx,
            loadoutOptionId: Ex
          }
        })), BE), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = xx => {
          this.slot = xx, this.selectedId = jE(this.board, xx), this.emit()
        }
      }
      messageOpens(xx) {
        return xx.loadoutMessageOpens
      }
      messageNotice(xx) {
        return xx.loadoutNotice
      }
      openingSelection(xx) {
        return jE(xx, this.slot)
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

    function jE(xx, Ex) {
      if ("loadoutPerks" === Ex) {
        var Hx;
        const Ex = xx.loadoutPerks;
        return (null !== (Hx = Ex.find((xx => xx.loadoutPerkEquipped))) && void 0 !== Hx ? Hx : Ex[0]).loadoutPerkId
      }
      return rE(xx, Ex).loadoutSlotEquippedId
    }
    const YE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var SE = Hx(37310),
      dE = Hx(1497);
    const GE = {
        loadoutPrimary: `${bx}:loadoutSlotPrimary`,
        loadoutSecondary: `${bx}:loadoutSlotSecondary`,
        loadoutOffensive: `${bx}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${bx}:loadoutSlotSelfHelp`,
        loadoutArmour: `${bx}:loadoutSlotArmour`,
        loadoutPerks: `${bx}:loadoutSlotPerks`
      },
      uE = {
        section: "right",
        PP: "bottom",
        act: "top"
      },
      aE = (0, Kx.createContext)({
        step: null,
        targetRef: () => {}
      });

    function RE() {
      const {
        step: xx,
        targetRef: Ex
      } = (0, Kx.useContext)(aE);
      return (Hx, Kx) => (null === xx || void 0 === xx ? void 0 : xx.kind) === Hx && xx.id === Kx ? Ex : void 0
    }

    function tE(xx, Ex) {
      const Hx = Ex.loadoutTargetId;
      if ("loadoutPerks" === Ex.loadoutTargetSection) {
        const Ex = xx.loadoutPerks.find((xx => xx.loadoutPerkId === Hx));
        return {
          name: Ex.loadoutPerkName,
          owned: Ex.loadoutPerkOwned,
          equipped: Ex.loadoutPerkEquipped
        }
      }
      const Kx = rE(xx, Ex.loadoutTargetSection),
        rx = Kx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === Hx));
      return {
        name: rx.loadoutOptionName,
        owned: rx.loadoutOptionOwnedTier > 0,
        equipped: Kx.loadoutSlotEquippedId === Hx
      }
    }

    function AE(xx, Ex, Hx, Kx) {
      const [rx, vx] = xx(`${bx}:${Ex}`, {
        [Hx]: "\x01"
      }).split("\x01");
      return (0, Ax.jsxs)(Ax.Fragment, {
        children: [rx, (0, Ax.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Kx
        }), vx]
      })
    }

    function bE(xx) {
      let {
        view: Ex,
        onDismiss: Hx,
        children: rx
      } = xx;
      const {
        t: vx
      } = (0, px.J)(), Bx = Ex.loadout, ox = Ex.open ? Bx.loadoutWalkthrough.map((xx => ({
        target: xx,
        info: tE(Bx, xx)
      }))).find((xx => {
        let {
          info: Ex
        } = xx;
        return !Ex.equipped
      })) : void 0;
      let fx = null,
        cx = null;
      if (void 0 !== ox) {
        const {
          target: xx,
          info: Hx
        } = ox;
        Ex.slot !== xx.loadoutTargetSection ? (fx = {
          kind: "section",
          id: xx.loadoutTargetSection
        }, cx = AE(vx, "loadoutWalkthroughSection", "section", vx(GE[xx.loadoutTargetSection]))) : Ex.selectedId !== xx.loadoutTargetId ? (fx = {
          kind: "PP",
          id: xx.loadoutTargetId
        }, cx = AE(vx, "loadoutWalkthroughPick", "name", Hx.name)) : (fx = {
          kind: "act",
          id: xx.loadoutTargetId
        }, cx = AE(vx, Hx.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Hx.name))
      }
      const Tx = null === fx ? null : function(xx) {
          return `${xx.kind}:${xx.id}`
        }(fx),
        [hx, Px] = (0, Kx.useState)(null),
        Zx = (0, Kx.useCallback)((xx => {
          Px((Ex => null !== xx ? {
            key: Tx,
            node: xx
          } : (null === Ex || void 0 === Ex ? void 0 : Ex.key) === Tx ? null : Ex))
        }), [Tx]),
        jx = null !== Tx && (null === hx || void 0 === hx ? void 0 : hx.key) === Tx ? hx.node : null;
      return (0, Ax.jsxs)(aE.Provider, {
        value: {
          step: fx,
          targetRef: Zx
        },
        children: [rx, null !== fx && null !== jx && (0, Ax.jsx)(QE, {
          target: jx,
          placement: uE[fx.kind],
          onDismiss: Hx,
          children: cx
        }, Tx)]
      })
    }

    function QE(xx) {
      let {
        target: Ex,
        placement: Hx,
        onDismiss: rx,
        children: vx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)(), ox = (0, Kx.useRef)(Ex);
      return ox.current = Ex, (0, dE.t)("popup", ox, rx), (0, Ax.jsxs)(SE.f, {
        target: Ex,
        placement: Hx,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Ax.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Ax.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: YE,
            alt: "",
            draggable: !1
          }), (0, Ax.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Bx(`${bx}:operatorName`)
          }), (0, Ax.jsx)(Zx.k, {
            onClick: rx,
            ariaLabel: Bx(`${bx}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Ax.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: vx
        })]
      })
    }
    const nE = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function wE(xx) {
      let {
        cost: Ex,
        loadout: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)();
      return Ex.loadoutCostCoins <= 0 && 0 === Ex.loadoutCostParts.length ? (0, Ax.jsx)("span", {
        className: "LoadoutCost",
        children: Kx(`${bx}:loadoutFree`)
      }) : (0, Ax.jsxs)("span", {
        className: "LoadoutCost",
        children: [Ex.loadoutCostCoins > 0 && (0, Ax.jsx)(Fx, {
          itemName: Qx,
          amount: Ex.loadoutCostCoins,
          held: Hx.loadoutCoins
        }), Ex.loadoutCostParts.map((xx => {
          const Ex = KE(Hx, xx.loadoutPartCurrency);
          return (0, Ax.jsx)(Fx, {
            itemName: Ex.loadoutHeldPartItem,
            amount: xx.loadoutPartAmount,
            held: Ex.loadoutHeldPartAmount
          }, xx.loadoutPartCurrency)
        }))]
      })
    }
    const DE = {
      loadoutStatFireRate: `${bx}:loadoutUnitPerMinute`,
      loadoutStatReload: `${bx}:loadoutUnitSeconds`,
      loadoutStatResupply: `${bx}:loadoutUnitSeconds`
    };

    function FE(xx) {
      return "loadoutStatPotency" === xx.loadoutStatKind ? (0, sx.K)(xx.loadoutStatValue) : String(xx.loadoutStatValue)
    }

    function XE(xx) {
      var Ex;
      let {
        option: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)(), rx = Hx.loadoutOptionTiers, vx = null === (Ex = rx[0]) || void 0 === Ex ? void 0 : Ex.loadoutTierStats.map((xx => xx.loadoutStatKind));
      if (!vx || 0 === vx.length) return null;
      const Bx = Hx.loadoutOptionOwnedTier,
        ox = (xx, Ex) => {
          var Hx;
          return null === (Hx = rx[xx]) || void 0 === Hx ? void 0 : Hx.loadoutTierStats.find((xx => xx.loadoutStatKind === Ex))
        };
      return (0, Ax.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Ax.jsx)("thead", {
          children: (0, Ax.jsxs)("tr", {
            children: [(0, Ax.jsx)("th", {}), rx.map(((xx, Ex) => (0, Ax.jsx)("th", {
              className: cx()({
                Current: Ex + 1 === Bx,
                Next: Ex === Bx
              }),
              children: Kx(`${bx}:loadoutTier`, {
                tier: (0, sx.K)(Ex + 1)
              })
            }, Ex)))]
          })
        }), (0, Ax.jsx)("tbody", {
          children: vx.map((xx => {
            const Ex = DE[xx];
            return (0, Ax.jsxs)("tr", {
              children: [(0, Ax.jsxs)("th", {
                scope: "row",
                children: [Kx(`${bx}:${xx}`), Ex && (0, Ax.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Kx(Ex)
                })]
              }), rx.map(((Ex, Hx) => {
                const Kx = ox(Hx, xx),
                  rx = Hx > 0 ? ox(Hx - 1, xx) : void 0,
                  vx = Kx && rx ? Kx.loadoutStatValue - rx.loadoutStatValue : 0,
                  fx = nE.has(xx) ? vx < 0 : vx > 0,
                  Tx = Hx === Bx;
                return (0, Ax.jsxs)("td", {
                  className: cx()({
                    Current: Hx + 1 === Bx,
                    Next: Tx,
                    Gain: fx,
                    Owned: Hx < Bx
                  }),
                  children: [Tx && fx && (0, Ax.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: vx < 0 ? "\u25bc" : "\u25b2"
                  }), Kx ? FE(Kx) : "-"]
                }, Hx)
              }))]
            }, xx)
          }))
        })]
      })
    }

    function qE(xx) {
      let {
        view: Ex,
        controller: Hx,
        slot: Kx,
        option: rx
      } = xx;
      const {
        t: vx
      } = (0, px.J)(), Bx = Ex.loadout, ox = rx.loadoutOptionOwnedTier, fx = rx.loadoutOptionTiers.length, cx = Kx.loadoutSlotEquippedId === rx.loadoutOptionId, Tx = ox < fx ? rx.loadoutOptionTiers[ox].loadoutTierCost : null, hx = null !== Tx && HE(Bx, Tx), Px = rx.loadoutOptionId, jx = RE();
      return (0, Ax.jsxs)(Ax.Fragment, {
        children: [(0, Ax.jsx)(VE, {
          icon: rx.loadoutOptionIcon,
          name: rx.loadoutOptionName,
          status: 0 === ox ? vx(`${bx}:loadoutLocked`) : fx > 1 ? vx(`${bx}:loadoutTier`, {
            tier: (0, sx.K)(ox)
          }) : null,
          locked: 0 === ox,
          equipped: cx
        }), (0, Ax.jsx)("p", {
          className: "BoardDescription",
          children: rx.loadoutOptionDescription
        }), (0, Ax.jsx)(XE, {
          option: rx
        }), (0, Ax.jsxs)("div", {
          ref: jx("act", Px),
          className: "BoardActions",
          children: [null !== Tx && (0, Ax.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ax.jsx)(wE, {
              cost: Tx,
              loadout: Bx
            }), (0, Ax.jsx)(Zx.m, {
              disabled: !hx || Ex.pending,
              onClick: () => {
                Hx.act(0 === ox ? "loadoutUnlock" : "loadoutUpgrade", Px)
              },
              children: 0 === ox ? vx(`${bx}:loadoutUnlock`) : vx(`${bx}:loadoutUpgrade`, {
                tier: (0, sx.K)(ox + 1)
              })
            })]
          }), null === Tx && fx > 1 && (0, Ax.jsx)("span", {
            className: "BoardHint",
            children: vx(`${bx}:loadoutMaxed`)
          }), ox > 0 && !cx && (0, Ax.jsx)(Zx.f, {
            disabled: Ex.pending,
            onClick: () => {
              Hx.act("loadoutEquip", Px)
            },
            children: vx(`${bx}:loadoutEquip`)
          })]
        })]
      })
    }

    function gE(xx) {
      let {
        view: Ex,
        controller: Hx,
        perk: Kx
      } = xx;
      const {
        t: rx
      } = (0, px.J)(), vx = Ex.loadout, Bx = vE(vx), ox = Kx.loadoutPerkId, fx = RE();
      return (0, Ax.jsxs)(Ax.Fragment, {
        children: [(0, Ax.jsx)(VE, {
          icon: Kx.loadoutPerkIcon,
          name: Kx.loadoutPerkName,
          status: Kx.loadoutPerkOwned ? null : rx(`${bx}:loadoutLocked`),
          locked: !Kx.loadoutPerkOwned,
          equipped: Kx.loadoutPerkEquipped
        }), (0, Ax.jsx)("p", {
          className: "BoardDescription",
          children: Kx.loadoutPerkDescription
        }), (0, Ax.jsxs)("div", {
          ref: fx("act", ox),
          className: "BoardActions",
          children: [!Kx.loadoutPerkOwned && (0, Ax.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Ax.jsx)(wE, {
              cost: Kx.loadoutPerkCost,
              loadout: vx
            }), (0, Ax.jsx)(Zx.m, {
              disabled: !HE(vx, Kx.loadoutPerkCost) || Ex.pending,
              onClick: () => {
                Hx.act("loadoutUnlock", ox)
              },
              children: rx(`${bx}:loadoutUnlock`)
            })]
          }), Kx.loadoutPerkOwned && !Kx.loadoutPerkEquipped && (0, Ax.jsx)(Zx.f, {
            disabled: Bx || Ex.pending,
            onClick: () => {
              Hx.act("loadoutEquip", ox)
            },
            children: rx(`${bx}:loadoutEquip`)
          }), Kx.loadoutPerkOwned && !Kx.loadoutPerkEquipped && Bx && (0, Ax.jsx)("span", {
            className: "BoardHint",
            children: rx(`${bx}:loadoutSocketsFullHint`)
          }), Kx.loadoutPerkEquipped && (0, Ax.jsx)(Zx.ab, {
            disabled: Ex.pending,
            onClick: () => {
              Hx.act("loadoutUnequip", ox)
            },
            children: rx(`${bx}:loadoutUnequip`)
          })]
        })]
      })
    }

    function VE(xx) {
      let {
        icon: Ex,
        name: Hx,
        status: Kx,
        locked: rx,
        equipped: vx
      } = xx;
      const {
        t: Bx
      } = (0, px.J)();
      return (0, Ax.jsxs)(Vx, {
        icon: (0, Ax.jsx)(wx, {
          itemName: Ex
        }),
        name: Hx,
        children: [null !== Kx && (0, Ax.jsx)("span", {
          className: cx()("LoadoutStatusText", {
            Locked: rx
          }),
          children: Kx
        }), vx && (0, Ax.jsx)("span", {
          className: "BoardBadge",
          children: Bx(`${bx}:loadoutEquippedBadge`)
        })]
      })
    }

    function IE(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const Kx = Ex.loadout;
      if ("loadoutPerks" === Ex.slot) {
        const xx = Kx.loadoutPerks.find((xx => xx.loadoutPerkId === Ex.selectedId));
        return (0, Ax.jsx)("section", {
          className: "BoardDetail",
          children: xx && (0, Ax.jsx)(gE, {
            view: Ex,
            controller: Hx,
            perk: xx
          })
        })
      }
      const rx = rE(Kx, Ex.slot),
        vx = rx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === Ex.selectedId));
      return (0, Ax.jsx)("section", {
        className: "BoardDetail",
        children: vx && (0, Ax.jsx)(qE, {
          view: Ex,
          controller: Hx,
          slot: rx,
          option: vx
        })
      })
    }

    function lE(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)(), rx = Ex.loadout, vx = RE();
      return (0, Ax.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Kx(`${bx}:loadoutKit`),
        children: [rx.loadoutSlots.map((xx => {
          const rx = xx.loadoutSlotOptions.find((Ex => Ex.loadoutOptionId === xx.loadoutSlotEquippedId));
          return (0, Ax.jsxs)("button", {
            ref: vx("section", xx.loadoutSlotKind),
            type: "button",
            className: cx()("LoadoutKitSlot", {
              Selected: Ex.slot === xx.loadoutSlotKind
            }),
            onClick: () => {
              Hx.selectSlot(xx.loadoutSlotKind)
            },
            children: [(0, Ax.jsx)("span", {
              className: "LoadoutKitIcon",
              children: rx && (0, Ax.jsx)(wx, {
                itemName: rx.loadoutOptionIcon
              })
            }), (0, Ax.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Ax.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Ax.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Kx(GE[xx.loadoutSlotKind])
                }), rx && (0, Ax.jsx)(xE.c, {
                  owned: rx.loadoutOptionOwnedTier,
                  total: rx.loadoutOptionTiers.length
                })]
              }), (0, Ax.jsx)("span", {
                className: "LoadoutKitName",
                children: null === rx || void 0 === rx ? void 0 : rx.loadoutOptionName
              })]
            })]
          }, xx.loadoutSlotKind)
        })), (0, Ax.jsx)(yE, {
          view: Ex,
          controller: Hx
        })]
      })
    }

    function yE(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const {
        t: Kx
      } = (0, px.J)(), rx = Ex.loadout, vx = rx.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)), Bx = RE();
      return (0, Ax.jsxs)("button", {
        ref: Bx("section", "loadoutPerks"),
        type: "button",
        className: cx()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Ex.slot
        }),
        onClick: () => {
          Hx.selectSlot("loadoutPerks")
        },
        children: [(0, Ax.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Ax.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Kx(GE.loadoutPerks)
          }), (0, Ax.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Kx(`${bx}:loadoutPerkCount`, {
              equipped: String(vx.length),
              max: String(rx.loadoutMaxPerks)
            })
          })]
        }), (0, Ax.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: rx.loadoutMaxPerks
          }, ((xx, Ex) => {
            const Hx = vx[Ex];
            return (0, Ax.jsxs)("span", {
              className: cx()("LoadoutSocket", {
                Filled: Hx,
                Empty: !Hx
              }),
              children: [(0, Ax.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Hx && (0, Ax.jsx)(wx, {
                  itemName: Hx.loadoutPerkIcon
                })
              }), (0, Ax.jsx)("span", {
                className: "LoadoutSocketName",
                children: Hx ? Hx.loadoutPerkName : Kx(`${bx}:loadoutPerkSocketEmpty`)
              })]
            }, Ex)
          }))
        })]
      })
    }

    function UE(xx) {
      let {
        icon: Ex,
        name: Hx,
        selected: Kx,
        equipped: rx,
        locked: vx,
        ownedTier: Bx,
        tiers: ox,
        buttonRef: fx,
        onSelect: cx
      } = xx;
      const {
        t: Tx
      } = (0, px.J)();
      return (0, Ax.jsxs)(gx, {
        icon: (0, Ax.jsx)(wx, {
          itemName: Ex
        }),
        name: Hx,
        selected: Kx,
        locked: vx,
        buttonRef: fx,
        onSelect: cx,
        children: [rx && (0, Ax.jsx)("span", {
          className: "BoardBadge",
          children: Tx(`${bx}:loadoutEquippedBadge`)
        }), vx && (0, Ax.jsx)("span", {
          className: "BoardBadge Muted",
          children: Tx(`${bx}:loadoutLocked`)
        }), !vx && (0, Ax.jsx)(xE.c, {
          owned: Bx,
          total: ox
        })]
      })
    }

    function kE(xx) {
      let {
        view: Ex,
        controller: Hx
      } = xx;
      const Kx = Ex.loadout,
        rx = RE();
      if ("loadoutPerks" === Ex.slot) return (0, Ax.jsx)("div", {
        className: "BoardTiles",
        children: Kx.loadoutPerks.map((xx => (0, Ax.jsx)(UE, {
          icon: xx.loadoutPerkIcon,
          name: xx.loadoutPerkName,
          selected: Ex.selectedId === xx.loadoutPerkId,
          equipped: xx.loadoutPerkEquipped,
          locked: !xx.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: rx("PP", xx.loadoutPerkId),
          onSelect: () => {
            Hx.select(xx.loadoutPerkId)
          }
        }, xx.loadoutPerkId)))
      });
      const vx = rE(Kx, Ex.slot);
      return (0, Ax.jsx)("div", {
        className: "BoardTiles",
        children: vx.loadoutSlotOptions.map((xx => (0, Ax.jsx)(UE, {
          icon: xx.loadoutOptionIcon,
          name: xx.loadoutOptionName,
          selected: Ex.selectedId === xx.loadoutOptionId,
          equipped: vx.loadoutSlotEquippedId === xx.loadoutOptionId,
          locked: 0 === xx.loadoutOptionOwnedTier,
          ownedTier: xx.loadoutOptionOwnedTier,
          tiers: xx.loadoutOptionTiers.length,
          buttonRef: rx("PP", xx.loadoutOptionId),
          onSelect: () => {
            Hx.select(xx.loadoutOptionId)
          }
        }, xx.loadoutOptionId)))
      })
    }

    function ME(xx) {
      let {
        loadout: Ex
      } = xx;
      return (0, Ax.jsx)(Ix, {
        coins: Ex.loadoutCoins,
        children: Ex.loadoutHeldParts.filter((xx => xx.loadoutHeldPartAmount > 0)).map((xx => (0, Ax.jsx)(Fx, {
          itemName: xx.loadoutHeldPartItem,
          amount: xx.loadoutHeldPartAmount
        }, xx.loadoutHeldPartCurrency)))
      })
    }

    function JE(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, Tx.j)(PE, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, px.J)();
      if (null === Hx.loadout) return null;
      const rx = Hx.notice;
      return (0, Ax.jsx)(bE, {
        view: Hx,
        onDismiss: Ex.dismiss,
        children: (0, Ax.jsxs)(nx, {
          open: Hx.open,
          onDismiss: Ex.dismiss,
          title: Kx(`${bx}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Ax.jsx)(ME, {
            loadout: Hx.loadout
          }),
          statusRefused: null === rx || void 0 === rx ? void 0 : rx.loadoutNoticeRefused,
          status: (0, Ax.jsxs)(Ax.Fragment, {
            children: [(0, Ax.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Kx(`${bx}:loadoutRadioBadge`)
            }), null !== rx && Kx(`${bx}:${rx.loadoutNoticeKey}`, {
              name: rx.loadoutNoticeName,
              tier: (0, sx.K)(rx.loadoutNoticeTier),
              max: String(Hx.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Ax.jsx)(lE, {
            view: Hx,
            controller: Ex
          }), (0, Ax.jsx)(kE, {
            view: Hx,
            controller: Ex
          }), (0, Ax.jsx)(IE, {
            view: Hx,
            controller: Ex
          })]
        })
      })
    }

    function eE(xx, Ex, Hx) {
      const Kx = xx.locatorEntries.find((xx => xx.locatorEntryId === Hx));
      if (!Kx) return null;
      const rx = Kx.locatorEntryName;
      if ("locatorDisarm" === Ex) return Kx.locatorEntryArmed ? {
        board: mE(xx, null),
        notice: LE("locatorNoticeDisarmed", rx)
      } : null;
      if ("locatorArm" === Ex) return Kx.locatorEntryOwned && !Kx.locatorEntryArmed ? {
        board: mE(xx, Hx),
        notice: LE("locatorNoticeArmed", rx)
      } : null;
      if (Kx.locatorEntryOwned || xx.locatorCoins < Kx.locatorEntryPrice) return null;
      const vx = mE({
        ...xx,
        locatorCoins: xx.locatorCoins - Kx.locatorEntryPrice
      }, Hx);
      return {
        board: {
          ...vx,
          locatorEntries: vx.locatorEntries.map((xx => xx.locatorEntryId === Hx ? {
            ...xx,
            locatorEntryOwned: !0
          } : xx))
        },
        notice: LE("locatorNoticeBought", rx)
      }
    }

    function mE(xx, Ex) {
      return {
        ...xx,
        locatorEntries: xx.locatorEntries.map((xx => {
          const Hx = xx.locatorEntryId === Ex;
          return xx.locatorEntryArmed === Hx ? xx : {
            ...xx,
            locatorEntryArmed: Hx
          }
        }))
      }
    }

    function LE(xx, Ex) {
      return {
        locatorNoticeKey: xx,
        locatorNoticeRefused: !1,
        locatorNoticeName: Ex
      }
    }
    const OE = "containmentLocatorView";
    class WE extends EE {
      constructor(xx, Ex, Hx, Kx) {
        super(xx, Ex, Hx, Kx, ((xx, Ex) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: xx,
            locatorAnomalyId: Ex
          }
        })), eE), this.snapshot = this.buildSnapshot()
      }
      messageOpens(xx) {
        return xx.locatorMessageOpens
      }
      messageNotice(xx) {
        return xx.locatorNotice
      }
      openingSelection(xx) {
        var Ex;
        const Hx = xx.locatorEntries;
        return (null !== (Ex = Hx.find((xx => xx.locatorEntryArmed))) && void 0 !== Ex ? Ex : Hx[0]).locatorEntryId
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
    const iE = {
        locatorContained: `${bx}:locatorFlavourContained`,
        locatorEncountered: `${bx}:locatorFlavourEncountered`,
        locatorUnseen: `${bx}:locatorFlavourUnseen`
      },
      zE = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${bx}:locatorAttunedNormal`,
        codexHardOnly: `${bx}:locatorAttunedHard`
      };

    function NE() {
      return (0, Ax.jsx)(Ax.Fragment, {
        children: Array.from({
          length: 5
        }, ((xx, Ex) => (0, Ax.jsx)("span", {
          className: "LocatorFly",
          children: (0, Ax.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Ex)))
      })
    }

    function CE(xx) {
      let {
        entry: Ex
      } = xx;
      const {
        t: Hx
      } = (0, px.J)();
      return Ex.locatorEntryArmed ? (0, Ax.jsx)("span", {
        className: "BoardBadge Armed",
        children: Hx(`${bx}:locatorArmedBadge`)
      }) : Ex.locatorEntryOwned ? (0, Ax.jsx)("span", {
        className: "BoardBadge",
        children: Hx(`${bx}:locatorOwnedBadge`)
      }) : null
    }

    function sE(xx) {
      let {
        entry: Ex,
        coins: Hx,
        inTile: Kx = !1
      } = xx;
      return (0, Ax.jsx)(Fx, {
        itemName: Qx,
        amount: Ex.locatorEntryPrice,
        held: Hx,
        inTile: Kx
      })
    }

    function xH(xx) {
      let {
        view: Ex,
        controller: Hx,
        entry: Kx
      } = xx;
      const {
        t: rx
      } = (0, px.J)(), vx = Kx.locatorEntryId, Bx = Ex.locators.locatorEntries.find((xx => xx.locatorEntryArmed && xx !== Kx));
      return (0, Ax.jsxs)("div", {
        className: "BoardActions",
        children: [Kx.locatorEntryArmed && (0, Ax.jsx)(Zx.ab, {
          disabled: Ex.pending,
          onClick: () => {
            Hx.act("locatorDisarm", vx)
          },
          children: rx(`${bx}:locatorDisarm`)
        }), Kx.locatorEntryOwned && !Kx.locatorEntryArmed && (0, Ax.jsx)(Zx.f, {
          disabled: Ex.pending,
          onClick: () => {
            Hx.act("locatorArm", vx)
          },
          children: rx(`${bx}:locatorArm`)
        }), !Kx.locatorEntryOwned && (0, Ax.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Ax.jsx)(sE, {
            entry: Kx,
            coins: Ex.locators.locatorCoins
          }), (0, Ax.jsx)(Zx.m, {
            disabled: Ex.locators.locatorCoins < Kx.locatorEntryPrice || Ex.pending,
            onClick: () => {
              Hx.act("locatorBuy", vx)
            },
            children: rx(`${bx}:locatorBuy`)
          })]
        }), Bx && !Kx.locatorEntryArmed && (0, Ax.jsx)("span", {
          className: "BoardHint",
          children: rx(`${bx}:locatorReplacesHint`, {
            name: Bx.locatorEntryName
          })
        })]
      })
    }

    function EH(xx) {
      let {
        entry: Ex
      } = xx;
      return "locatorUnseen" === Ex.locatorEntryStanding ? (0, Ax.jsx)(wx, {
        itemName: "Compass"
      }) : (0, Ax.jsx)(Dx, {
        anomalyId: Ex.locatorEntryId,
        caught: "locatorContained" === Ex.locatorEntryStanding
      })
    }

    function HH(xx) {
      let {
        view: Ex,
        controller: Hx,
        entry: Kx
      } = xx;
      const {
        t: rx
      } = (0, px.J)(), vx = zE[Kx.locatorEntryDifficulty];
      return (0, Ax.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Ax.jsxs)("div", {
          className: cx()("LocatorLabel", {
            Armed: Kx.locatorEntryArmed
          }),
          children: [(0, Ax.jsx)(Vx, {
            icon: (0, Ax.jsx)(EH, {
              entry: Kx
            }),
            name: rx(`${bx}:locatorName`, {
              name: Kx.locatorEntryName
            }),
            children: (0, Ax.jsx)(CE, {
              entry: Kx
            })
          }), (0, Ax.jsx)("p", {
            className: "BoardDescription",
            children: rx(Kx.locatorEntryArmed ? `${bx}:locatorFlavourArmed` : iE[Kx.locatorEntryStanding])
          }), null !== vx && (0, Ax.jsx)("p", {
            className: "LocatorAttuned",
            children: rx(vx)
          }), (0, Ax.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: rx(`${bx}:locatorUsage`)
          })]
        }), (0, Ax.jsx)(xH, {
          view: Ex,
          controller: Hx,
          entry: Kx
        })]
      })
    }

    function KH(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, Tx.j)(OE, Ex.getSnapshot()),
        {
          t: Kx
        } = (0, px.J)(),
        rx = Hx.locators;
      if (null === rx) return null;
      const vx = rx.locatorEntries.find((xx => xx.locatorEntryId === Hx.selectedId)),
        Bx = Hx.notice;
      return (0, Ax.jsxs)(nx, {
        open: Hx.open,
        onDismiss: Ex.dismiss,
        title: Kx(`${bx}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Ax.jsx)(NE, {}),
        headerExtra: (0, Ax.jsx)(Ix, {
          coins: rx.locatorCoins
        }),
        statusRefused: null === Bx || void 0 === Bx ? void 0 : Bx.locatorNoticeRefused,
        status: (0, Ax.jsxs)(Ax.Fragment, {
          children: [(0, Ax.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Kx(`${bx}:locatorKeeperName`)
          }), null !== Bx && Kx(`${bx}:${Bx.locatorNoticeKey}`, {
            name: Bx.locatorNoticeName
          })]
        }),
        children: [(0, Ax.jsx)("div", {
          className: "BoardTiles",
          children: rx.locatorEntries.map((xx => (0, Ax.jsxs)(gx, {
            icon: (0, Ax.jsx)(EH, {
              entry: xx
            }),
            name: xx.locatorEntryName,
            selected: xx === vx,
            locked: !1,
            className: cx()("LocatorTag", {
              Armed: xx.locatorEntryArmed
            }),
            onSelect: () => {
              Ex.select(xx.locatorEntryId)
            },
            children: [(0, Ax.jsx)(CE, {
              entry: xx
            }), !xx.locatorEntryOwned && (0, Ax.jsx)(sE, {
              entry: xx,
              coins: rx.locatorCoins,
              inTile: !0
            })]
          }, xx.locatorEntryId)))
        }), (0, Ax.jsx)(HH, {
          view: Hx,
          controller: Ex,
          entry: vx
        })]
      })
    }

    function rH(xx) {
      let {
        loadout: Ex,
        codex: Hx,
        locator: Kx
      } = xx;
      return (0, Ax.jsxs)(Ax.Fragment, {
        children: [(0, Ax.jsx)(JE, {
          controller: Ex
        }), (0, Ax.jsx)(Cx, {
          controller: Hx
        }), (0, Ax.jsx)(KH, {
          controller: Kx
        })]
      })
    }
    var vH = Hx(44395);
    class BH {
      constructor(xx) {
        this.sendMessageToServer = xx, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(xx, Ex) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Ex(), this.notify()
        }), vH.c), this.sendMessageToServer(xx), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }
    var oH = Hx(64472);
    const fH = new Map([
      ["npc_general", YE],
      ["npc_tentacle_guy", oH]
    ]);

    function cH(xx) {
      const Ex = fH.get(xx);
      if (void 0 === Ex) return null;
      const Hx = document.createElement("img");
      return Hx.src = Ex, Hx.alt = "", Hx.draggable = !1, Hx.style.imageRendering = "pixelated", Hx
    }
    const TH = function() {
      let xx, Ex = !1,
        Hx = null,
        fx = null;
      const cx = [],
        Tx = xx => {
          for (const Ex of cx) Ex !== xx && Ex.close();
          (0, ox.D)()
        },
        px = xx => {
          xx && (0, ox.r)()
        },
        hx = new BH((Ex => {
          xx.sendMessageToServer(Ex.messageType, Ex.data)
        })),
        Px = new ZE((xx => {
          Bx.l.ap(PE, xx, !0)
        }), Tx, px, hx),
        Zx = new Ux((xx => {
          Bx.l.ap(yx, xx, !0)
        }), Tx, px),
        jx = new WE((xx => {
          Bx.l.ap(OE, xx, !0)
        }), Tx, px, hx);
      cx.push(Px, Zx, jx);
      return {
        onCreate: Ex => {
          xx = Ex, Hx = (0, ox.O)(null, {
            content: (0, Kx.createElement)(rH, {
              loadout: Px,
              codex: Zx,
              locator: jx
            }),
            onClose: () => {
              for (const xx of cx) xx.close()
            }
          }), fx = (0, vx.g)(cH)
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          "containmentLoadout" === xx ? Px.Lp(Ex) : "containmentLoadoutClose" === xx ? Px.isOpen() && (Px.close(), (0, ox.n)()) : "containmentCodex" === xx ? Zx.Lp(Ex) : "containmentLocator" === xx && jx.Lp(Ex)
        },
        zp: () => {
          Ex || rx.d.get("loadingOverlayVisible") || (Ex = !0, xx.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var xx, Ex;
          null === (xx = Hx) || void 0 === xx || xx(), Hx = null, null === (Ex = fx) || void 0 === Ex || Ex(), fx = null;
          for (const Hx of cx) Hx.dispose();
          hx.dispose()
        }
      }
    }
  },
  37319: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      B: () => gx,
      D: () => yx,
      d: () => fx,
      e: () => wx,
      f: () => ox,
      j: () => qx,
      l: () => Qx,
      o: () => Rx,
      p: () => Xx,
      q: () => Fx,
      r: () => bx,
      v: () => Vx,
      x: () => Ix,
      y: () => lx
    });
    var Kx = Hx(42);
    const rx = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vx = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Bx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ox = vx.filter((xx => "docsButton" !== xx)),
      fx = Bx.filter((xx => "aiHelperButton" !== xx)),
      cx = "codeEditorTutorials",
      Tx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      px = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let hx = null,
      Px = null;
    const Zx = new Set,
      jx = new Set;
    let Yx = null;
    const Sx = new Set,
      dx = new Set;

    function Gx() {
      dx.forEach((xx => {
        xx()
      }))
    }

    function ux() {
      if (!hx) {
        const xx = Kx.j.getItem(cx);
        hx = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return hx
    }

    function ax(xx) {
      const Ex = ux();
      Ex[xx] || (hx = {
        ...Ex,
        [xx]: !0
      }, Kx.j.setItem(cx, hx))
    }

    function Rx(xx) {
      return "docsOverview" === xx ? vx : "aiHelperOverview" === xx ? Bx : Px ? rx[Px] : []
    }

    function tx(xx) {
      return ("worldCodeButton" !== xx || !ux().worldCodeIntroShown) && !Sx.has(xx)
    }

    function Ax(xx) {
      var Ex;
      return (null === (Ex = Yx) || void 0 === Ex ? void 0 : Ex.name) === xx ? Yx.stepsDone : Zx
    }

    function bx(xx, Ex) {
      if (! function(xx) {
          return Yx ? Yx.name === xx : "welcome" === xx
        }(xx) || !tx(Ex) || Ax(xx).has(Ex)) return !1;
      if (Yx) return !0;
      const Hx = Tx[Ex];
      return Hx ? !ux()[Hx] || jx.has(Ex) : !ux()[px[xx]]
    }

    function Qx(xx) {
      var Ex;
      return null !== (Ex = Rx(xx).find((Ex => bx(xx, Ex)))) && void 0 !== Ex ? Ex : null
    }

    function nx(xx) {
      var Ex;
      ax(px[xx]), (null === (Ex = Yx) || void 0 === Ex ? void 0 : Ex.name) === xx && (Yx = null)
    }

    function wx(xx) {
      const Ex = (Yx ? [Yx.name] : ["welcome", "docsOverview"]).find((Ex => Qx(Ex) === xx));
      if (!Ex) return;
      Ax(Ex).add(xx);
      const Hx = Tx[xx];
      Hx && (ax(Hx), Yx || jx.add(xx)), null === Qx(Ex) && nx(Ex), Gx()
    }

    function Dx(xx, Ex) {
      const Hx = Rx(xx),
        Kx = Ax(xx);
      for (let rx = Hx.indexOf(Ex) - 1; rx >= 0; rx--)
        if (Kx.has(Hx[rx]) && tx(Hx[rx])) return Hx[rx];
      return null
    }

    function Fx(xx, Ex) {
      return null !== Dx(xx, Ex)
    }

    function Xx(xx, Ex) {
      const Hx = Dx(xx, Ex);
      Hx && (Ax(xx).delete(Hx), Gx())
    }

    function qx(xx) {
      nx(xx), "welcome" === xx && Rx("welcome").forEach((xx => {
        const Ex = Tx[xx];
        Ex && ax(Ex)
      })), Gx()
    }

    function gx(xx) {
      Yx = {
        name: xx,
        stepsDone: new Set
      }, Gx()
    }

    function Vx() {
      (Yx || 0 !== Zx.size || 0 !== jx.size) && (Yx = null, Zx.clear(), jx.clear(), Gx())
    }

    function Ix(xx, Ex) {
      const Hx = Ex ? xx : Px === xx ? null : Px;
      Hx !== Px && (Px = Hx, Gx())
    }

    function lx(xx, Ex) {
      Sx.has(xx) === Ex && (Ex ? Sx.delete(xx) : Sx.add(xx), Gx())
    }

    function yx(xx) {
      return dx.add(xx), () => {
        dx.delete(xx)
      }
    }
  },
  64347: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  64349: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  64358: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  64364: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  64370: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  64378: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  64381: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  64388: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  64393: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  64396: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  64402: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  64409: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  64418: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  64421: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  64423: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  64427: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  64432: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  64440: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  64449: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  64457: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  64461: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  64464: (xx, Ex, Hx) => {
    xx.exports = Hx.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  64472: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);