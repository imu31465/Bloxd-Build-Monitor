export const id = 15;
export const ids = [15];
export const modules = {
  39229: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => Yx,
      h: () => zx,
      i: () => Wx,
      m: () => Ix
    });
    var rx = Ox(1271),
      Kx = Ox.n(rx),
      hx = Ox(64),
      cx = Ox(83),
      Jx = Ox(1678),
      tx = Ox(1778),
      Sx = Ox(1672),
      Dx = Ox(1468),
      ox = Ox(1360),
      ix = Ox(39234),
      Xx = Ox(1484);

    function Ix(xx) {
      const [Hx, Ox] = (0, hx.useState)((() => (0, ix.k)(xx)));
      return (0, hx.useEffect)((() => (Ox((0, ix.k)(xx)), (0, ix.F)((() => {
        Ox((0, ix.k)(xx))
      })))), [xx]), Hx
    }

    function jx(xx, Hx) {
      "function" === typeof xx ? xx(Hx) : xx && (xx.current = Hx)
    }

    function Nx(xx) {
      let {
        tutorial: Hx,
        step: Ox,
        enabled: rx = !0
      } = xx;
      const Kx = Ix(Hx);
      return rx && Kx === Ox
    }

    function Ax(xx, Hx) {
      const Ox = (0, ix.m)(xx),
        rx = Ox.indexOf(Hx);
      return !Ox.slice(rx + 1).some((Hx => (0, ix.v)(xx, Hx)))
    }

    function fx(xx, Hx, Ox, rx) {
      let {
        tutorial: Kx,
        step: hx,
        waitForClick: cx = !1,
        onPrevious: Jx
      } = xx;
      const tx = Hx && (0, ix.r)(Kx, hx),
        Sx = Hx && !Ax(Kx, hx),
        ox = cx ? rx : Ox;
      let Xx = null;
      tx ? Xx = () => {
        null === Jx || void 0 === Jx || Jx(), (0, ix.p)(Kx, hx)
      } : Sx && (Xx = () => {
        (0, ix.h)(Kx)
      }), (0, Dx.m)("popup", null !== ox && void 0 !== ox ? ox : Ox, Xx, Hx && null !== ox, null, tx ? void 0 : "controller:menusSkipTutorial")
    }

    function Tx(xx) {
      let {
        tutorial: Hx,
        step: Ox,
        text: rx,
        waitForClick: Kx = !1,
        onPrevious: hx
      } = xx;
      const {
        t: cx
      } = (0, ox.D)(), Jx = Ax(Hx, Ox);
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)("div", {
          className: "TutorialStepText",
          children: rx
        }), (0, Xx.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, ix.r)(Hx, Ox) && (0, Xx.jsx)(tx.h, {
            className: "TutorialStepButton",
            onClick: () => {
              null === hx || void 0 === hx || hx(), (0, ix.p)(Hx, Ox)
            },
            children: cx("tutorial:back")
          }), !Kx && (0, Xx.jsx)(tx.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ix.f)(Ox)
            },
            padDefaultFocus: !0,
            children: cx(Jx ? "tutorial:done" : "tutorial:next")
          }), !Jx && (0, Xx.jsx)(tx.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, ix.h)(Hx)
            },
            children: cx("tutorial:skip")
          })]
        })]
      })
    }
    const ax = 6;

    function Px(xx) {
      let {
        rect: Hx,
        margin: Ox
      } = xx;
      const rx = Math.max(0, Hx.top - Ox),
        Kx = Hx.bottom + Ox,
        hx = Math.max(0, Hx.left - Ox),
        cx = Hx.right + Ox;
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: rx
          }
        }), (0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Kx,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: 0,
            width: hx,
            height: Kx - rx
          }
        }), (0, Xx.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rx,
            left: cx,
            right: 0,
            height: Kx - rx
          }
        })]
      })
    }

    function zx(xx) {
      let {
        target: Hx,
        placement: Ox,
        boxRef: rx,
        className: tx,
        spotlight: Dx = !0,
        spotlightMargin: ox = ax,
        children: ix
      } = xx;
      const {
        getArrowProps: Ix,
        getTooltipProps: jx,
        setTooltipRef: Nx,
        setTriggerRef: Ax,
        update: fx
      } = (0, Jx.c)({
        placement: Ox,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ox]
      });
      (0, hx.useLayoutEffect)((() => {
        Ax(Hx)
      }), [Hx, Ax]);
      const Tx = function(xx, Hx) {
        const [Ox, rx] = (0, hx.useState)(null);
        return (0, hx.useEffect)((() => {
          if (!Hx || !xx) return void rx(null);
          let Ox = 0,
            Kx = null;
          const hx = () => {
            const Hx = xx.getBoundingClientRect();
            Kx && Hx.left === Kx.left && Hx.top === Kx.top && Hx.width === Kx.width && Hx.height === Kx.height || (Kx = Hx, rx(Hx)), Ox = requestAnimationFrame(hx)
          };
          return hx(), () => {
            cancelAnimationFrame(Ox)
          }
        }), [xx, Hx]), Ox
      }(Hx, Dx);
      (0, hx.useEffect)((() => {
        null === fx || void 0 === fx || fx()
      }), [Tx, fx]), (0, hx.useEffect)((() => {
        if (Dx || !Hx || !fx) return;
        const xx = new ResizeObserver((() => {
          fx()
        }));
        return xx.observe(Hx), Hx.parentElement && xx.observe(Hx.parentElement), () => {
          xx.disconnect()
        }
      }), [Hx, Dx, fx]), (0, hx.useEffect)((() => {
        Dx && (null === Hx || void 0 === Hx || Hx.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Hx, Dx]);
      const zx = (0, hx.useCallback)((xx => {
        Nx(xx), rx && (rx.current = xx)
      }), [Nx, rx]);
      return (0, cx.createPortal)((0, Xx.jsxs)(Xx.Fragment, {
        children: [Tx && (0, Xx.jsx)(Px, {
          rect: Tx,
          margin: ox
        }), (0, Xx.jsxs)("div", {
          ref: zx,
          ...jx({
            className: Kx()("tooltip-container SmallTextLight TutorialStep", tx)
          }),
          children: [ix, (0, Xx.jsx)("div", {
            ...Ix({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Sx.h)())
    }
    const Wx = (0, hx.forwardRef)((function(xx, Hx) {
      let {
        placement: Ox = "right",
        children: rx,
        ...Kx
      } = xx;
      const cx = Nx(Kx),
        Jx = (0, hx.useRef)(null),
        tx = (0, hx.useRef)(null);
      fx(Kx, cx, Jx, tx);
      const [Sx, Dx] = (0, hx.useState)(null), ox = rx.ref, ix = (0, hx.useCallback)((xx => {
        tx.current = xx, Dx(xx), jx(Hx, xx), jx(ox, xx)
      }), [Hx, ox]);
      return (0, Xx.jsxs)(Xx.Fragment, {
        children: [(0, hx.cloneElement)(rx, {
          ref: ix
        }), cx && (0, Xx.jsx)(zx, {
          target: Sx,
          placement: Ox,
          boxRef: Jx,
          children: (0, Xx.jsx)(Tx, {
            ...Kx
          })
        })]
      })
    }));

    function Yx(xx) {
      const Hx = Nx(xx),
        Ox = (0, hx.useRef)(null);
      return fx(xx, Hx, Ox, null), Hx ? (0, cx.createPortal)((0, Xx.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Xx.jsx)("div", {
          ref: Ox,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Xx.jsx)(Tx, {
            ...xx
          })
        })
      }), (0, Sx.h)()) : null
    }
  },
  40924: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => cx
    });
    const rx = 4,
      Kx = 12e3,
      hx = 1e3;
    class cx {
      constructor() {
        let {
          limit: xx = rx,
          windowMs: Hx = Kx,
          spacingMs: Ox = hx,
          now: cx = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = xx, this.windowMs = Hx, this.spacingMs = Ox, this.now = cx
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const xx of this.priority) xx.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const xx = this.now();
        this.sent.push(xx), this.lastSentAt = xx, this.schedule(), this.notify()
      }
      addPriority(xx) {
        return this.priority.add(xx), () => {
          this.priority.delete(xx)
        }
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const xx of this.priority)
          if (xx.waiting()) return !0;
        return !1
      }
      prune() {
        const xx = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= xx;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const xx = this.now(),
          Hx = this.lastSentAt + this.spacingMs,
          Ox = Math.min(Hx > xx ? Hx : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        Ox !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, Ox - xx)))
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40898: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => rx
    });
    class rx {
      constructor(xx, Hx, Ox) {
        this.ao = xx, this.beforeOpen = Hx, this.afterClose = Ox, this.open = !1, this.wI = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.wI && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.wI = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.wI || (this.snapshot = this.buildSnapshot(), this.ao(this.snapshot))
      }
    }
  },
  41685: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => DO
    });
    var rx = Ox(64);
    var Kx = Ox(17),
      hx = Ox(2300),
      cx = Ox(21),
      Jx = Ox(3663),
      tx = Ox(1271),
      Sx = Ox.n(tx),
      Dx = Ox(1770),
      ox = Ox(1360),
      ix = Ox(5633),
      Xx = Ox(1656),
      Ix = Ox(1778),
      jx = Ox(2302),
      Nx = Ox(1672),
      Ax = Ox(2290),
      fx = Ox(2355),
      Tx = Ox(224);
    const ax = Ox(41687),
      Px = Object.fromEntries(ax.keys().map((xx => [xx.replace(/^\.\/(.*)\.webp$/, "$1"), ax(xx)]))),
      zx = new Set;

    function Wx(xx, Hx) {
      const Ox = Hx ? xx : `${xx}-uncaught`,
        rx = (0, Tx.b)(Px, Ox);
      return void 0 !== rx || zx.has(Ox) || (zx.add(Ox), console.warn(`Containment Breach has no mugshot ${Ox}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), rx
    }
    var Yx = Ox(1484);
    const Fx = "containmentBreach",
      ux = "Gold Coin";

    function dx(xx) {
      let {
        open: Hx,
        onDismiss: Ox,
        title: rx,
        className: Kx,
        decor: hx,
        headerExtra: cx,
        status: Jx,
        statusRefused: tx = !1,
        children: Dx
      } = xx;
      const ox = `${Kx}Title`;
      return (0, Yx.jsx)(ix.e, {
        show: Hx,
        close: Ox,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Yx.jsxs)("section", {
          className: Sx()("ContainmentBoardPanel", Kx),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ox,
          children: [hx && (0, Yx.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: hx
          }), (0, Yx.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Yx.jsx)("h2", {
              id: ox,
              className: "VisuallyHidden",
              children: rx
            }), cx, (0, Yx.jsx)(Ix.j, {
              onClick: Ox
            })]
          }), (0, Yx.jsx)("div", {
            className: "BoardBody",
            children: Dx
          }), void 0 !== Jx && (0, Yx.jsx)("footer", {
            className: Sx()("BoardStatus", {
              Refused: tx
            }),
            children: Jx
          })]
        })
      })
    }

    function Gx(xx) {
      let {
        itemName: Hx
      } = xx;
      return (0, Yx.jsx)(jx.b, {
        itemName: Hx,
        amount: 0
      })
    }

    function bx(xx) {
      let {
        anomalyId: Hx,
        caught: Ox
      } = xx;
      const Kx = (0, rx.useRef)(null);
      return (0, Xx.e)(Kx, !Ox), (0, Yx.jsx)("span", {
        ref: Kx,
        className: Sx()("BoardMugshot", {
          Uncaught: !Ox
        }),
        children: (0, Yx.jsx)("img", {
          src: Wx(Hx, Ox),
          alt: "",
          draggable: !1
        })
      })
    }

    function Mx(xx) {
      let {
        itemName: Hx,
        amount: Ox,
        UJ: rx,
        inTile: Kx = !1
      } = xx;
      return (0, Yx.jsx)(Nx.e, {
        delayShow: 200,
        hoverOnly: Kx,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Yx.jsx)(mx, {
          itemName: Hx,
          amount: Ox,
          UJ: rx
        }),
        children: (0, Yx.jsxs)("span", {
          className: Sx()("BoardChip", {
            Short: void 0 !== rx && rx < Ox
          }),
          children: [(0, Yx.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Yx.jsx)(Gx, {
              itemName: Hx
            })
          }), Ox.toLocaleString()]
        })
      })
    }
    const Qx = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function mx(xx) {
      var Hx;
      let {
        itemName: Ox,
        amount: rx,
        UJ: Kx
      } = xx;
      const {
        t: hx
      } = (0, ox.D)(), cx = (0, fx.g)("itemInfo", (xx => xx[Ox])), {
        lore: Jx,
        droppedBy: tx
      } = function(xx) {
        if ("string" !== typeof xx) return {
          lore: xx,
          droppedBy: null
        };
        const Hx = Qx.exec(xx);
        return null === Hx ? {
          lore: xx,
          droppedBy: null
        } : {
          lore: "" === Hx[1] ? void 0 : Hx[1],
          droppedBy: Hx[2]
        }
      }(null === cx || void 0 === cx ? void 0 : cx.description);
      return (0, Yx.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Yx.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Yx.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Yx.jsx)(Gx, {
              itemName: Ox
            })
          }), (0, Yx.jsx)(Ax.e, {
            text: null !== (Hx = null === cx || void 0 === cx ? void 0 : cx.displayName) && void 0 !== Hx ? Hx : Ox,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Jx || null !== tx) && (0, Yx.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Jx && (0, Yx.jsx)(Ax.e, {
            text: Jx,
            className: "BoardChipTooltipDescription"
          }), null !== tx && (0, Yx.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Yx.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: hx(`${Fx}:chipDroppedBy`)
            }), tx]
          })]
        }), void 0 !== Kx && (0, Yx.jsxs)("div", {
          className: Sx()("BoardChipTooltipHeld", {
            Short: Kx < rx
          }),
          children: [(0, Yx.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: hx(`${Fx}:chipYouHave`)
          }), (0, Yx.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Yx.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Kx.toLocaleString()
            }), ` / ${rx.toLocaleString()}`]
          }), (0, Yx.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Yx.jsx)("span", {
              style: {
                width: (rx > 0 ? 100 * Math.min(1, Kx / rx) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function sx(xx) {
      let {
        icon: Hx,
        name: Ox,
        selected: rx,
        locked: Kx,
        className: hx,
        buttonRef: cx,
        onSelect: Jx,
        children: tx
      } = xx;
      return (0, Yx.jsxs)("button", {
        ref: cx,
        type: "button",
        className: Sx()("BoardTile", hx, {
          Selected: rx,
          Locked: Kx
        }),
        onClick: Jx,
        children: [(0, Yx.jsx)("span", {
          className: "BoardTileIcon",
          children: Hx
        }), (0, Yx.jsx)("span", {
          className: "BoardTileName",
          children: Ox
        }), tx]
      })
    }

    function nx(xx) {
      let {
        icon: Hx,
        name: Ox,
        children: rx
      } = xx;
      return (0, Yx.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Yx.jsx)("span", {
          className: "BoardDetailIcon",
          children: Hx
        }), (0, Yx.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Yx.jsx)("h3", {
            children: Ox
          }), (0, Yx.jsx)("span", {
            className: "BoardDetailStatus",
            children: rx
          })]
        })]
      })
    }

    function lx(xx) {
      let {
        coins: Hx,
        children: Ox
      } = xx;
      return (0, Yx.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Yx.jsx)(Mx, {
          itemName: ux,
          amount: Hx
        }), Ox]
      })
    }
    var ex = Ox(40898);
    const px = "containmentCodexView";
    class Ex extends ex.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = xx => {
          this.selectedId = xx, this.emit()
        }
      }
      ko(xx) {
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
    const Rx = {
        codexAnyDifficulty: `${Fx}:codexNeedsAny`,
        codexNormalOnly: `${Fx}:codexNeedsNormal`,
        codexHardOnly: `${Fx}:codexNeedsHard`
      },
      Ux = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      qx = {
        codexContained: `${Fx}:codexContainedBadge`,
        codexEncountered: `${Fx}:codexEncounteredBadge`,
        codexUnidentified: `${Fx}:codexUnidentifiedBadge`
      },
      Lx = ["94%", "81%", "88%", "46%", "72%"];

    function Vx(xx) {
      let {
        entry: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ox.D)();
      return (0, Yx.jsx)("span", {
        className: Sx()("BoardBadge", Ux[Hx.codexEntryState]),
        children: Ox(qx[Hx.codexEntryState])
      })
    }

    function wx(xx) {
      const {
        t: Hx
      } = (0, ox.D)();
      return "codexUnidentified" === xx.codexEntryState ? Hx(`${Fx}:codexUnidentifiedName`) : xx.codexEntryName
    }

    function Bx(xx) {
      let {
        entry: Hx
      } = xx;
      return "codexUnidentified" === Hx.codexEntryState ? (0, Yx.jsx)(Gx, {
        itemName: "Book"
      }) : (0, Yx.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Yx.jsx)(bx, {
          anomalyId: Hx.codexEntryId,
          caught: "codexContained" === Hx.codexEntryState
        }), (0, Yx.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Zx(xx) {
      let {
        entry: Hx,
        selected: Ox,
        onSelect: rx
      } = xx;
      const Kx = "codexUnidentified" === Hx.codexEntryState;
      return (0, Yx.jsxs)(sx, {
        icon: (0, Yx.jsx)(Bx, {
          entry: Hx
        }),
        name: wx(Hx),
        selected: Ox,
        locked: Kx,
        className: Sx()("CodexFolder", Ux[Hx.codexEntryState]),
        onSelect: () => {
          rx(Hx.codexEntryId)
        },
        children: [!Kx && (0, Yx.jsx)(Vx, {
          entry: Hx
        }), Kx && (0, Yx.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gx(xx) {
      let {
        count: Hx
      } = xx;
      const Ox = [];
      for (let rx = Math.min(Hx, 25); rx > 0; rx -= 5) Ox.push(Math.min(rx, 5));
      return (0, Yx.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Ox.map(((xx, Hx) => (0, Yx.jsx)("span", {
          className: Sx()("CodexTallyGroup", {
            Gate: 5 === xx
          }),
          children: Array.from({
            length: Math.min(xx, 4)
          }, ((xx, Hx) => (0, Yx.jsx)("span", {
            className: "CodexTallyMark"
          }, Hx)))
        }, Hx)))
      })
    }

    function Cx(xx) {
      let {
        contained: Hx,
        total: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)();
      return (0, Yx.jsxs)("div", {
        className: "CodexProgress",
        children: [rx(`${Fx}:codexProgress`, {
          contained: String(Hx),
          total: String(Ox)
        }), (0, Yx.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Yx.jsx)("span", {
            style: {
              width: Hx / Ox * 100 + "%"
            }
          })
        })]
      })
    }

    function kx(xx) {
      let {
        entry: Hx,
        fileNumber: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)(), Kx = "codexContained" === Hx.codexEntryState;
      return (0, Yx.jsx)("section", {
        className: "BoardDetail",
        children: (0, Yx.jsxs)("article", {
          className: Sx()("CodexDossier", Ux[Hx.codexEntryState]),
          children: [(0, Yx.jsx)("span", {
            className: "CodexFileNumber",
            children: rx(`${Fx}:codexFileNumber`, {
              number: String(Ox).padStart(3, "0")
            })
          }), (0, Yx.jsx)(nx, {
            icon: (0, Yx.jsx)(Bx, {
              entry: Hx
            }),
            name: wx(Hx),
            children: (0, Yx.jsx)(Vx, {
              entry: Hx
            })
          }), Kx && (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsx)("p", {
              className: "BoardDescription",
              children: Hx.codexEntryLore
            }), (0, Yx.jsxs)("p", {
              className: "CodexTally",
              children: [rx(`${Fx}:codexContainments`, {
                count: String(Hx.codexEntryContainedCount)
              }), (0, Yx.jsx)(gx, {
                count: Hx.codexEntryContainedCount
              })]
            }), (0, Yx.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: rx(`${Fx}:codexContainedBadge`)
            })]
          }), !Kx && (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsxs)("div", {
              className: "CodexRedaction",
              children: [Lx.map((xx => (0, Yx.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: xx
                }
              }, xx))), (0, Yx.jsx)("p", {
                className: "CodexRedacted",
                children: rx(`${Fx}:codexRedacted`)
              })]
            }), "" !== Hx.codexEntryHint && (0, Yx.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Yx.jsx)("h4", {
                children: rx(`${Fx}:codexHintLabel`)
              }), (0, Yx.jsx)("p", {
                children: Hx.codexEntryHint
              })]
            }), (0, Yx.jsx)("p", {
              className: "CodexClearance",
              children: rx(Rx[Hx.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function yx(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, Dx.i)(px, Hx.getSnapshot()),
        {
          t: rx
        } = (0, ox.D)();
      if (0 === Ox.entries.length) return null;
      const Kx = Ox.entries.find((xx => xx.codexEntryId === Ox.selectedId)),
        hx = Ox.entries.filter((xx => "codexContained" === xx.codexEntryState)).length,
        cx = Ox.entries.map((xx => xx.codexEntryId)).sort().indexOf(Kx.codexEntryId) + 1;
      return (0, Yx.jsxs)(dx, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx(`${Fx}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Yx.jsx)(Cx, {
          contained: hx,
          total: Ox.entries.length
        }),
        children: [(0, Yx.jsx)("div", {
          className: "BoardTiles",
          children: Ox.entries.map((xx => (0, Yx.jsx)(Zx, {
            entry: xx,
            selected: xx === Kx,
            onSelect: Hx.select
          }, xx.codexEntryId)))
        }), (0, Yx.jsx)(kx, {
          entry: Kx,
          fileNumber: cx
        })]
      })
    }
    var vx = Ox(409);
    class xH extends ex.d {
      constructor(xx, Hx, Ox, rx, Kx, hx) {
        super(xx, Hx, Ox), this.pacer = rx, this.command = Kx, this.predict = hx, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = xx => {
          this.selectedId = xx, this.emit()
        }, this.act = (xx, Hx) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${xx} ${Hx}`, this.rollBack)) return;
          const Ox = this.predict(this.board, xx, Hx);
          null !== Ox && (this.board = Ox.board, this.notice = Ox.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = rx.subscribe((() => {
          this.emit()
        }))
      }
      ko(xx) {
        const Hx = this.messageOpens(xx);
        if (Hx && this.open) return this.board === this.confirmed && (this.board = xx), this.confirmed = xx, void this.emit();
        if (this.board = xx, this.confirmed = xx, this.pacer.onReply(), Hx) return this.notice = null, this.selectedId = this.openingSelection(xx), void this.show();
        const Ox = this.messageNotice(xx);
        null !== Ox && (this.notice = Ox), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function HH(xx, Hx) {
      return xx.loadoutCoins >= Hx.loadoutCostCoins && Hx.loadoutCostParts.every((Hx => function(xx, Hx) {
        return OH(xx, Hx).loadoutHeldPartAmount
      }(xx, Hx.loadoutPartCurrency) >= Hx.loadoutPartAmount))
    }

    function OH(xx, Hx) {
      return xx.loadoutHeldParts.find((xx => xx.loadoutHeldPartCurrency === Hx))
    }

    function rH(xx, Hx) {
      return xx.loadoutSlots.find((xx => xx.loadoutSlotKind === Hx))
    }

    function KH(xx) {
      return xx.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)).length >= xx.loadoutMaxPerks
    }

    function hH(xx, Hx, Ox) {
      for (const Kx of xx.loadoutSlots) {
        const rx = Kx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === Ox));
        if (rx) return "loadoutArmour" === Kx.loadoutSlotKind ? JH(xx, Kx, rx, Hx) : cH(xx, Kx, rx, Hx)
      }
      const rx = xx.loadoutPerks.find((xx => xx.loadoutPerkId === Ox));
      return rx ? function(xx, Hx, Ox) {
        const rx = Hx.loadoutPerkOwned,
          Kx = Hx.loadoutPerkEquipped,
          hx = Hx.loadoutPerkName,
          cx = KH(xx);
        if ("loadoutUnlock" === Ox) {
          if (rx || !HH(xx, Hx.loadoutPerkCost)) return null;
          const Ox = {
            ...Hx,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !cx
          };
          return {
            board: SH(DH(xx, Hx.loadoutPerkCost), Ox),
            notice: oH(cx ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", hx)
          }
        }
        if ("loadoutUpgrade" === Ox || !rx || "loadoutEquip" === Ox === Kx || !Kx && cx) return null;
        return {
          board: SH(xx, {
            ...Hx,
            loadoutPerkEquipped: !Kx
          }),
          notice: oH(Kx ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", hx)
        }
      }(xx, rx, Hx) : null
    }

    function cH(xx, Hx, Ox, rx) {
      const Kx = Ox.loadoutOptionOwnedTier,
        hx = Ox.loadoutOptionName;
      if ("loadoutEquip" === rx) return 0 === Kx ? null : {
        board: tH(xx, Hx, Ox.loadoutOptionId, null),
        notice: oH("loadoutNoticeEquipped", hx)
      };
      const cx = "loadoutUnlock" === rx;
      if (cx && 0 !== Kx || "loadoutUpgrade" === rx && (0 === Kx || Kx >= Ox.loadoutOptionTiers.length) || "loadoutUnequip" === rx) return null;
      const Jx = Ox.loadoutOptionTiers[Kx].loadoutTierCost;
      if (!HH(xx, Jx)) return null;
      const tx = {
          ...Ox,
          loadoutOptionOwnedTier: Kx + 1
        },
        Sx = cx ? Ox.loadoutOptionId : Hx.loadoutSlotEquippedId;
      return {
        board: tH(DH(xx, Jx), Hx, Sx, tx),
        notice: cx ? oH("loadoutNoticeUnlocked", hx) : oH("loadoutNoticeUpgraded", hx, Kx + 1)
      }
    }

    function JH(xx, Hx, Ox, rx) {
      const Kx = Ox.loadoutOptionOwnedTier > 0,
        hx = Ox.loadoutOptionName;
      if ("loadoutEquip" === rx && Kx) return {
        board: tH(xx, Hx, Ox.loadoutOptionId, null),
        notice: oH("loadoutNoticeEquipped", hx)
      };
      const cx = Ox.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== rx || Kx || !HH(xx, cx) ? null : {
        board: tH(DH(xx, cx), Hx, Ox.loadoutOptionId, {
          ...Ox,
          loadoutOptionOwnedTier: 1
        }),
        notice: oH("loadoutNoticeUnlocked", hx)
      }
    }

    function tH(xx, Hx, Ox, rx) {
      const Kx = {
        ...Hx,
        loadoutSlotEquippedId: Ox,
        loadoutSlotOptions: Hx.loadoutSlotOptions.map((xx => null !== rx && xx.loadoutOptionId === rx.loadoutOptionId ? rx : xx))
      };
      return {
        ...xx,
        loadoutSlots: xx.loadoutSlots.map((xx => xx === Hx ? Kx : xx))
      }
    }

    function SH(xx, Hx) {
      return {
        ...xx,
        loadoutPerks: xx.loadoutPerks.map((xx => xx.loadoutPerkId === Hx.loadoutPerkId ? Hx : xx))
      }
    }

    function DH(xx, Hx) {
      return {
        ...xx,
        loadoutCoins: xx.loadoutCoins - Hx.loadoutCostCoins,
        loadoutHeldParts: xx.loadoutHeldParts.map((xx => {
          const Ox = Hx.loadoutCostParts.find((Hx => Hx.loadoutPartCurrency === xx.loadoutHeldPartCurrency));
          return Ox ? {
            ...xx,
            loadoutHeldPartAmount: xx.loadoutHeldPartAmount - Ox.loadoutPartAmount
          } : xx
        }))
      }
    }

    function oH(xx, Hx) {
      return {
        loadoutNoticeKey: xx,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Hx,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const iH = "containmentLoadoutView";
    class XH extends xH {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, Ox, rx, "loadout", hH), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = xx => {
          this.slot = xx, this.selectedId = IH(this.board, xx), this.emit()
        }
      }
      messageOpens(xx) {
        return xx.loadoutMessageOpens
      }
      messageNotice(xx) {
        return xx.loadoutNotice
      }
      openingSelection(xx) {
        return IH(xx, this.slot)
      }
      buildSnapshot() {
        return {
          open: this.open,
          loadout: this.board,
          slot: this.slot,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }

    function IH(xx, Hx) {
      if ("loadoutPerks" === Hx) {
        var Ox;
        const Hx = xx.loadoutPerks;
        return (null !== (Ox = Hx.find((xx => xx.loadoutPerkEquipped))) && void 0 !== Ox ? Ox : Hx[0]).loadoutPerkId
      }
      return rH(xx, Hx).loadoutSlotEquippedId
    }
    const jH = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var NH = Ox(39229),
      AH = Ox(1468);
    const fH = {
        loadoutPrimary: `${Fx}:loadoutSlotPrimary`,
        loadoutSecondary: `${Fx}:loadoutSlotSecondary`,
        loadoutOffensive: `${Fx}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Fx}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Fx}:loadoutSlotArmour`,
        loadoutPerks: `${Fx}:loadoutSlotPerks`
      },
      TH = {
        section: "right",
        EX: "bottom",
        act: "top"
      },
      aH = (0, rx.createContext)({
        step: null,
        targetRef: () => {}
      });

    function PH() {
      const {
        step: xx,
        targetRef: Hx
      } = (0, rx.useContext)(aH);
      return (Ox, rx) => (null === xx || void 0 === xx ? void 0 : xx.kind) === Ox && xx.id === rx ? Hx : void 0
    }

    function zH(xx, Hx) {
      const Ox = Hx.loadoutTargetId;
      if ("loadoutPerks" === Hx.loadoutTargetSection) {
        const Hx = xx.loadoutPerks.find((xx => xx.loadoutPerkId === Ox));
        return {
          name: Hx.loadoutPerkName,
          owned: Hx.loadoutPerkOwned,
          equipped: Hx.loadoutPerkEquipped
        }
      }
      const rx = rH(xx, Hx.loadoutTargetSection),
        Kx = rx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === Ox));
      return {
        name: Kx.loadoutOptionName,
        owned: Kx.loadoutOptionOwnedTier > 0,
        equipped: rx.loadoutSlotEquippedId === Ox
      }
    }

    function WH(xx, Hx, Ox, rx) {
      const [Kx, hx] = xx(`${Fx}:${Hx}`, {
        [Ox]: "\x01"
      }).split("\x01");
      return (0, Yx.jsxs)(Yx.Fragment, {
        children: [Kx, (0, Yx.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: rx
        }), hx]
      })
    }

    function YH(xx) {
      let {
        view: Hx,
        onDismiss: Ox,
        children: Kx
      } = xx;
      const {
        t: hx
      } = (0, ox.D)(), cx = Hx.loadout, Jx = Hx.open ? cx.loadoutWalkthrough.map((xx => ({
        target: xx,
        info: zH(cx, xx)
      }))).find((xx => {
        let {
          info: Hx
        } = xx;
        return !Hx.equipped
      })) : void 0;
      let tx = null,
        Sx = null;
      if (void 0 !== Jx) {
        const {
          target: xx,
          info: Ox
        } = Jx;
        Hx.slot !== xx.loadoutTargetSection ? (tx = {
          kind: "section",
          id: xx.loadoutTargetSection
        }, Sx = WH(hx, "loadoutWalkthroughSection", "section", hx(fH[xx.loadoutTargetSection]))) : Hx.selectedId !== xx.loadoutTargetId ? (tx = {
          kind: "EX",
          id: xx.loadoutTargetId
        }, Sx = WH(hx, "loadoutWalkthroughPick", "name", Ox.name)) : (tx = {
          kind: "act",
          id: xx.loadoutTargetId
        }, Sx = WH(hx, Ox.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Ox.name))
      }
      const Dx = null === tx ? null : function(xx) {
          return `${xx.kind}:${xx.id}`
        }(tx),
        [ix, Xx] = (0, rx.useState)(null),
        Ix = (0, rx.useCallback)((xx => {
          Xx((Hx => null !== xx ? {
            key: Dx,
            node: xx
          } : (null === Hx || void 0 === Hx ? void 0 : Hx.key) === Dx ? null : Hx))
        }), [Dx]),
        jx = null !== Dx && (null === ix || void 0 === ix ? void 0 : ix.key) === Dx ? ix.node : null;
      return (0, Yx.jsxs)(aH.Provider, {
        value: {
          step: tx,
          targetRef: Ix
        },
        children: [Kx, null !== tx && null !== jx && (0, Yx.jsx)(FH, {
          target: jx,
          placement: TH[tx.kind],
          onDismiss: Ox,
          children: Sx
        }, Dx)]
      })
    }

    function FH(xx) {
      let {
        target: Hx,
        placement: Ox,
        onDismiss: Kx,
        children: hx
      } = xx;
      const {
        t: cx
      } = (0, ox.D)(), Jx = (0, rx.useRef)(Hx);
      return Jx.current = Hx, (0, AH.m)("popup", Jx, Kx), (0, Yx.jsxs)(NH.h, {
        target: Hx,
        placement: Ox,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Yx.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Yx.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: jH,
            alt: "",
            draggable: !1
          }), (0, Yx.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: cx(`${Fx}:operatorName`)
          }), (0, Yx.jsx)(Ix.j, {
            onClick: Kx,
            ariaLabel: cx(`${Fx}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Yx.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: hx
        })]
      })
    }
    const uH = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function dH(xx) {
      let {
        cost: Hx,
        loadout: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)();
      return Hx.loadoutCostCoins <= 0 && 0 === Hx.loadoutCostParts.length ? (0, Yx.jsx)("span", {
        className: "LoadoutCost",
        children: rx(`${Fx}:loadoutFree`)
      }) : (0, Yx.jsxs)("span", {
        className: "LoadoutCost",
        children: [Hx.loadoutCostCoins > 0 && (0, Yx.jsx)(Mx, {
          itemName: ux,
          amount: Hx.loadoutCostCoins,
          UJ: Ox.loadoutCoins
        }), Hx.loadoutCostParts.map((xx => {
          const Hx = OH(Ox, xx.loadoutPartCurrency);
          return (0, Yx.jsx)(Mx, {
            itemName: Hx.loadoutHeldPartItem,
            amount: xx.loadoutPartAmount,
            UJ: Hx.loadoutHeldPartAmount
          }, xx.loadoutPartCurrency)
        }))]
      })
    }
    const GH = {
      loadoutStatFireRate: `${Fx}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Fx}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Fx}:loadoutUnitSeconds`
    };

    function bH(xx) {
      return "loadoutStatPotency" === xx.loadoutStatKind ? (0, vx.Q)(xx.loadoutStatValue) : String(xx.loadoutStatValue)
    }

    function MH(xx) {
      var Hx;
      let {
        option: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)(), Kx = Ox.loadoutOptionTiers, hx = null === (Hx = Kx[0]) || void 0 === Hx ? void 0 : Hx.loadoutTierStats.map((xx => xx.loadoutStatKind));
      if (!hx || 0 === hx.length) return null;
      const cx = Ox.loadoutOptionOwnedTier,
        Jx = (xx, Hx) => {
          var Ox;
          return null === (Ox = Kx[xx]) || void 0 === Ox ? void 0 : Ox.loadoutTierStats.find((xx => xx.loadoutStatKind === Hx))
        };
      return (0, Yx.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Yx.jsx)("thead", {
          children: (0, Yx.jsxs)("tr", {
            children: [(0, Yx.jsx)("th", {}), Kx.map(((xx, Hx) => (0, Yx.jsx)("th", {
              className: Sx()({
                Current: Hx + 1 === cx,
                Next: Hx === cx
              }),
              children: rx(`${Fx}:loadoutTier`, {
                tier: (0, vx.Q)(Hx + 1)
              })
            }, Hx)))]
          })
        }), (0, Yx.jsx)("tbody", {
          children: hx.map((xx => {
            const Hx = GH[xx];
            return (0, Yx.jsxs)("tr", {
              children: [(0, Yx.jsxs)("th", {
                scope: "row",
                children: [rx(`${Fx}:${xx}`), Hx && (0, Yx.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: rx(Hx)
                })]
              }), Kx.map(((Hx, Ox) => {
                const rx = Jx(Ox, xx),
                  Kx = Ox > 0 ? Jx(Ox - 1, xx) : void 0,
                  hx = rx && Kx ? rx.loadoutStatValue - Kx.loadoutStatValue : 0,
                  tx = uH.has(xx) ? hx < 0 : hx > 0,
                  Dx = Ox === cx;
                return (0, Yx.jsxs)("td", {
                  className: Sx()({
                    Current: Ox + 1 === cx,
                    Next: Dx,
                    Gain: tx,
                    Owned: Ox < cx
                  }),
                  children: [Dx && tx && (0, Yx.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: hx < 0 ? "\u25bc" : "\u25b2"
                  }), rx ? bH(rx) : "-"]
                }, Ox)
              }))]
            }, xx)
          }))
        })]
      })
    }

    function QH(xx) {
      let {
        view: Hx,
        controller: Ox,
        slot: rx,
        option: Kx
      } = xx;
      const {
        t: hx
      } = (0, ox.D)(), cx = Hx.loadout, Jx = Kx.loadoutOptionOwnedTier, tx = Kx.loadoutOptionTiers.length, Sx = rx.loadoutSlotEquippedId === Kx.loadoutOptionId, Dx = Jx < tx ? Kx.loadoutOptionTiers[Jx].loadoutTierCost : null, ix = null !== Dx && HH(cx, Dx), Xx = Kx.loadoutOptionId, jx = PH();
      return (0, Yx.jsxs)(Yx.Fragment, {
        children: [(0, Yx.jsx)(sH, {
          icon: Kx.loadoutOptionIcon,
          name: Kx.loadoutOptionName,
          status: 0 === Jx ? hx(`${Fx}:loadoutLocked`) : tx > 1 ? hx(`${Fx}:loadoutTier`, {
            tier: (0, vx.Q)(Jx)
          }) : null,
          locked: 0 === Jx,
          equipped: Sx
        }), (0, Yx.jsx)("p", {
          className: "BoardDescription",
          children: Kx.loadoutOptionDescription
        }), (0, Yx.jsx)(MH, {
          option: Kx
        }), (0, Yx.jsxs)("div", {
          ref: jx("act", Xx),
          className: "BoardActions",
          children: [null !== Dx && (0, Yx.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Yx.jsx)(dH, {
              cost: Dx,
              loadout: cx
            }), (0, Yx.jsx)(Ix.l, {
              disabled: !ix || Hx.pending,
              onClick: () => {
                Ox.act(0 === Jx ? "loadoutUnlock" : "loadoutUpgrade", Xx)
              },
              children: 0 === Jx ? hx(`${Fx}:loadoutUnlock`) : hx(`${Fx}:loadoutUpgrade`, {
                tier: (0, vx.Q)(Jx + 1)
              })
            })]
          }), null === Dx && tx > 1 && (0, Yx.jsx)("span", {
            className: "BoardHint",
            children: hx(`${Fx}:loadoutMaxed`)
          }), Jx > 0 && !Sx && (0, Yx.jsx)(Ix.g, {
            disabled: Hx.pending,
            onClick: () => {
              Ox.act("loadoutEquip", Xx)
            },
            children: hx(`${Fx}:loadoutEquip`)
          })]
        })]
      })
    }

    function mH(xx) {
      let {
        view: Hx,
        controller: Ox,
        perk: rx
      } = xx;
      const {
        t: Kx
      } = (0, ox.D)(), hx = Hx.loadout, cx = KH(hx), Jx = rx.loadoutPerkId, tx = PH();
      return (0, Yx.jsxs)(Yx.Fragment, {
        children: [(0, Yx.jsx)(sH, {
          icon: rx.loadoutPerkIcon,
          name: rx.loadoutPerkName,
          status: rx.loadoutPerkOwned ? null : Kx(`${Fx}:loadoutLocked`),
          locked: !rx.loadoutPerkOwned,
          equipped: rx.loadoutPerkEquipped
        }), (0, Yx.jsx)("p", {
          className: "BoardDescription",
          children: rx.loadoutPerkDescription
        }), (0, Yx.jsxs)("div", {
          ref: tx("act", Jx),
          className: "BoardActions",
          children: [!rx.loadoutPerkOwned && (0, Yx.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Yx.jsx)(dH, {
              cost: rx.loadoutPerkCost,
              loadout: hx
            }), (0, Yx.jsx)(Ix.l, {
              disabled: !HH(hx, rx.loadoutPerkCost) || Hx.pending,
              onClick: () => {
                Ox.act("loadoutUnlock", Jx)
              },
              children: Kx(`${Fx}:loadoutUnlock`)
            })]
          }), rx.loadoutPerkOwned && !rx.loadoutPerkEquipped && (0, Yx.jsx)(Ix.g, {
            disabled: cx || Hx.pending,
            onClick: () => {
              Ox.act("loadoutEquip", Jx)
            },
            children: Kx(`${Fx}:loadoutEquip`)
          }), rx.loadoutPerkOwned && !rx.loadoutPerkEquipped && cx && (0, Yx.jsx)("span", {
            className: "BoardHint",
            children: Kx(`${Fx}:loadoutSocketsFullHint`)
          }), rx.loadoutPerkEquipped && (0, Yx.jsx)(Ix.R, {
            disabled: Hx.pending,
            onClick: () => {
              Ox.act("loadoutUnequip", Jx)
            },
            children: Kx(`${Fx}:loadoutUnequip`)
          })]
        })]
      })
    }

    function sH(xx) {
      let {
        icon: Hx,
        name: Ox,
        status: rx,
        locked: Kx,
        equipped: hx
      } = xx;
      const {
        t: cx
      } = (0, ox.D)();
      return (0, Yx.jsxs)(nx, {
        icon: (0, Yx.jsx)(Gx, {
          itemName: Hx
        }),
        name: Ox,
        children: [null !== rx && (0, Yx.jsx)("span", {
          className: Sx()("LoadoutStatusText", {
            Locked: Kx
          }),
          children: rx
        }), hx && (0, Yx.jsx)("span", {
          className: "BoardBadge",
          children: cx(`${Fx}:loadoutEquippedBadge`)
        })]
      })
    }

    function nH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const rx = Hx.loadout;
      if ("loadoutPerks" === Hx.slot) {
        const xx = rx.loadoutPerks.find((xx => xx.loadoutPerkId === Hx.selectedId));
        return (0, Yx.jsx)("section", {
          className: "BoardDetail",
          children: xx && (0, Yx.jsx)(mH, {
            view: Hx,
            controller: Ox,
            perk: xx
          })
        })
      }
      const Kx = rH(rx, Hx.slot),
        hx = Kx.loadoutSlotOptions.find((xx => xx.loadoutOptionId === Hx.selectedId));
      return (0, Yx.jsx)("section", {
        className: "BoardDetail",
        children: hx && (0, Yx.jsx)(QH, {
          view: Hx,
          controller: Ox,
          slot: Kx,
          option: hx
        })
      })
    }

    function lH(xx) {
      let {
        owned: Hx,
        total: Ox
      } = xx;
      return Ox <= 1 ? null : (0, Yx.jsx)("span", {
        className: "LoadoutPips",
        children: Array.from({
          length: Ox
        }, ((xx, Ox) => (0, Yx.jsx)("span", {
          className: Sx()("LoadoutPip", {
            Filled: Ox < Hx
          })
        }, Ox)))
      })
    }

    function eH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)(), Kx = Hx.loadout, hx = PH();
      return (0, Yx.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": rx(`${Fx}:loadoutKit`),
        children: [Kx.loadoutSlots.map((xx => {
          const Kx = xx.loadoutSlotOptions.find((Hx => Hx.loadoutOptionId === xx.loadoutSlotEquippedId));
          return (0, Yx.jsxs)("button", {
            ref: hx("section", xx.loadoutSlotKind),
            type: "button",
            className: Sx()("LoadoutKitSlot", {
              Selected: Hx.slot === xx.loadoutSlotKind
            }),
            onClick: () => {
              Ox.selectSlot(xx.loadoutSlotKind)
            },
            children: [(0, Yx.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Kx && (0, Yx.jsx)(Gx, {
                itemName: Kx.loadoutOptionIcon
              })
            }), (0, Yx.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Yx.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Yx.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: rx(fH[xx.loadoutSlotKind])
                }), Kx && (0, Yx.jsx)(lH, {
                  owned: Kx.loadoutOptionOwnedTier,
                  total: Kx.loadoutOptionTiers.length
                })]
              }), (0, Yx.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Kx || void 0 === Kx ? void 0 : Kx.loadoutOptionName
              })]
            })]
          }, xx.loadoutSlotKind)
        })), (0, Yx.jsx)(pH, {
          view: Hx,
          controller: Ox
        })]
      })
    }

    function pH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const {
        t: rx
      } = (0, ox.D)(), Kx = Hx.loadout, hx = Kx.loadoutPerks.filter((xx => xx.loadoutPerkEquipped)), cx = PH();
      return (0, Yx.jsxs)("button", {
        ref: cx("section", "loadoutPerks"),
        type: "button",
        className: Sx()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Hx.slot
        }),
        onClick: () => {
          Ox.selectSlot("loadoutPerks")
        },
        children: [(0, Yx.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Yx.jsx)("span", {
            className: "LoadoutKitLabel",
            children: rx(fH.loadoutPerks)
          }), (0, Yx.jsx)("span", {
            className: "LoadoutPerkCount",
            children: rx(`${Fx}:loadoutPerkCount`, {
              equipped: String(hx.length),
              max: String(Kx.loadoutMaxPerks)
            })
          })]
        }), (0, Yx.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Kx.loadoutMaxPerks
          }, ((xx, Hx) => {
            const Ox = hx[Hx];
            return (0, Yx.jsxs)("span", {
              className: Sx()("LoadoutSocket", {
                Filled: Ox,
                Empty: !Ox
              }),
              children: [(0, Yx.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Ox && (0, Yx.jsx)(Gx, {
                  itemName: Ox.loadoutPerkIcon
                })
              }), (0, Yx.jsx)("span", {
                className: "LoadoutSocketName",
                children: Ox ? Ox.loadoutPerkName : rx(`${Fx}:loadoutPerkSocketEmpty`)
              })]
            }, Hx)
          }))
        })]
      })
    }

    function EH(xx) {
      let {
        icon: Hx,
        name: Ox,
        selected: rx,
        equipped: Kx,
        locked: hx,
        ownedTier: cx,
        tiers: Jx,
        buttonRef: tx,
        onSelect: Sx
      } = xx;
      const {
        t: Dx
      } = (0, ox.D)();
      return (0, Yx.jsxs)(sx, {
        icon: (0, Yx.jsx)(Gx, {
          itemName: Hx
        }),
        name: Ox,
        selected: rx,
        locked: hx,
        buttonRef: tx,
        onSelect: Sx,
        children: [Kx && (0, Yx.jsx)("span", {
          className: "BoardBadge",
          children: Dx(`${Fx}:loadoutEquippedBadge`)
        }), hx && (0, Yx.jsx)("span", {
          className: "BoardBadge Muted",
          children: Dx(`${Fx}:loadoutLocked`)
        }), !hx && (0, Yx.jsx)(lH, {
          owned: cx,
          total: Jx
        })]
      })
    }

    function RH(xx) {
      let {
        view: Hx,
        controller: Ox
      } = xx;
      const rx = Hx.loadout,
        Kx = PH();
      if ("loadoutPerks" === Hx.slot) return (0, Yx.jsx)("div", {
        className: "BoardTiles",
        children: rx.loadoutPerks.map((xx => (0, Yx.jsx)(EH, {
          icon: xx.loadoutPerkIcon,
          name: xx.loadoutPerkName,
          selected: Hx.selectedId === xx.loadoutPerkId,
          equipped: xx.loadoutPerkEquipped,
          locked: !xx.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Kx("EX", xx.loadoutPerkId),
          onSelect: () => {
            Ox.select(xx.loadoutPerkId)
          }
        }, xx.loadoutPerkId)))
      });
      const hx = rH(rx, Hx.slot);
      return (0, Yx.jsx)("div", {
        className: "BoardTiles",
        children: hx.loadoutSlotOptions.map((xx => (0, Yx.jsx)(EH, {
          icon: xx.loadoutOptionIcon,
          name: xx.loadoutOptionName,
          selected: Hx.selectedId === xx.loadoutOptionId,
          equipped: hx.loadoutSlotEquippedId === xx.loadoutOptionId,
          locked: 0 === xx.loadoutOptionOwnedTier,
          ownedTier: xx.loadoutOptionOwnedTier,
          tiers: xx.loadoutOptionTiers.length,
          buttonRef: Kx("EX", xx.loadoutOptionId),
          onSelect: () => {
            Ox.select(xx.loadoutOptionId)
          }
        }, xx.loadoutOptionId)))
      })
    }

    function UH(xx) {
      let {
        loadout: Hx
      } = xx;
      return (0, Yx.jsx)(lx, {
        coins: Hx.loadoutCoins,
        children: Hx.loadoutHeldParts.filter((xx => xx.loadoutHeldPartAmount > 0)).map((xx => (0, Yx.jsx)(Mx, {
          itemName: xx.loadoutHeldPartItem,
          amount: xx.loadoutHeldPartAmount
        }, xx.loadoutHeldPartCurrency)))
      })
    }

    function qH(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, Dx.i)(iH, Hx.getSnapshot()),
        {
          t: rx
        } = (0, ox.D)();
      if (null === Ox.loadout) return null;
      const Kx = Ox.notice;
      return (0, Yx.jsx)(YH, {
        view: Ox,
        onDismiss: Hx.dismiss,
        children: (0, Yx.jsxs)(dx, {
          open: Ox.open,
          onDismiss: Hx.dismiss,
          title: rx(`${Fx}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Yx.jsx)(UH, {
            loadout: Ox.loadout
          }),
          statusRefused: null === Kx || void 0 === Kx ? void 0 : Kx.loadoutNoticeRefused,
          status: (0, Yx.jsxs)(Yx.Fragment, {
            children: [(0, Yx.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: rx(`${Fx}:loadoutRadioBadge`)
            }), null !== Kx && rx(`${Fx}:${Kx.loadoutNoticeKey}`, {
              name: Kx.loadoutNoticeName,
              tier: (0, vx.Q)(Kx.loadoutNoticeTier),
              max: String(Ox.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Yx.jsx)(eH, {
            view: Ox,
            controller: Hx
          }), (0, Yx.jsx)(RH, {
            view: Ox,
            controller: Hx
          }), (0, Yx.jsx)(nH, {
            view: Ox,
            controller: Hx
          })]
        })
      })
    }

    function LH(xx, Hx, Ox) {
      const rx = xx.locatorEntries.find((xx => xx.locatorEntryId === Ox));
      if (!rx) return null;
      const Kx = rx.locatorEntryName;
      if ("locatorDisarm" === Hx) return rx.locatorEntryArmed ? {
        board: VH(xx, null),
        notice: wH("locatorNoticeDisarmed", Kx)
      } : null;
      if ("locatorArm" === Hx) return rx.locatorEntryOwned && !rx.locatorEntryArmed ? {
        board: VH(xx, Ox),
        notice: wH("locatorNoticeArmed", Kx)
      } : null;
      if (rx.locatorEntryOwned || xx.locatorCoins < rx.locatorEntryPrice) return null;
      const hx = VH({
        ...xx,
        locatorCoins: xx.locatorCoins - rx.locatorEntryPrice
      }, Ox);
      return {
        board: {
          ...hx,
          locatorEntries: hx.locatorEntries.map((xx => xx.locatorEntryId === Ox ? {
            ...xx,
            locatorEntryOwned: !0
          } : xx))
        },
        notice: wH("locatorNoticeBought", Kx)
      }
    }

    function VH(xx, Hx) {
      return {
        ...xx,
        locatorEntries: xx.locatorEntries.map((xx => {
          const Ox = xx.locatorEntryId === Hx;
          return xx.locatorEntryArmed === Ox ? xx : {
            ...xx,
            locatorEntryArmed: Ox
          }
        }))
      }
    }

    function wH(xx, Hx) {
      return {
        locatorNoticeKey: xx,
        locatorNoticeRefused: !1,
        locatorNoticeName: Hx
      }
    }
    const BH = "containmentLocatorView";
    class ZH extends xH {
      constructor(xx, Hx, Ox, rx) {
        super(xx, Hx, Ox, rx, "locator", LH), this.snapshot = this.buildSnapshot()
      }
      messageOpens(xx) {
        return xx.locatorMessageOpens
      }
      messageNotice(xx) {
        return xx.locatorNotice
      }
      openingSelection(xx) {
        var Hx;
        const Ox = xx.locatorEntries;
        return (null !== (Hx = Ox.find((xx => xx.locatorEntryArmed))) && void 0 !== Hx ? Hx : Ox[0]).locatorEntryId
      }
      buildSnapshot() {
        return {
          open: this.open,
          locators: this.board,
          selectedId: this.selectedId,
          pending: this.pacer.isPending(),
          notice: this.notice
        }
      }
    }
    const gH = {
        locatorContained: `${Fx}:locatorFlavourContained`,
        locatorEncountered: `${Fx}:locatorFlavourEncountered`,
        locatorUnseen: `${Fx}:locatorFlavourUnseen`
      },
      CH = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Fx}:locatorAttunedNormal`,
        codexHardOnly: `${Fx}:locatorAttunedHard`
      };

    function kH() {
      return (0, Yx.jsx)(Yx.Fragment, {
        children: Array.from({
          length: 5
        }, ((xx, Hx) => (0, Yx.jsx)("span", {
          className: "LocatorFly",
          children: (0, Yx.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Hx)))
      })
    }

    function yH(xx) {
      let {
        entry: Hx
      } = xx;
      const {
        t: Ox
      } = (0, ox.D)();
      return Hx.locatorEntryArmed ? (0, Yx.jsx)("span", {
        className: "BoardBadge Armed",
        children: Ox(`${Fx}:locatorArmedBadge`)
      }) : Hx.locatorEntryOwned ? (0, Yx.jsx)("span", {
        className: "BoardBadge",
        children: Ox(`${Fx}:locatorOwnedBadge`)
      }) : null
    }

    function vH(xx) {
      let {
        entry: Hx,
        coins: Ox,
        inTile: rx = !1
      } = xx;
      return (0, Yx.jsx)(Mx, {
        itemName: ux,
        amount: Hx.locatorEntryPrice,
        UJ: Ox,
        inTile: rx
      })
    }

    function xO(xx) {
      let {
        view: Hx,
        controller: Ox,
        entry: rx
      } = xx;
      const {
        t: Kx
      } = (0, ox.D)(), hx = rx.locatorEntryId, cx = Hx.locators.locatorEntries.find((xx => xx.locatorEntryArmed && xx !== rx));
      return (0, Yx.jsxs)("div", {
        className: "BoardActions",
        children: [rx.locatorEntryArmed && (0, Yx.jsx)(Ix.R, {
          disabled: Hx.pending,
          onClick: () => {
            Ox.act("locatorDisarm", hx)
          },
          children: Kx(`${Fx}:locatorDisarm`)
        }), rx.locatorEntryOwned && !rx.locatorEntryArmed && (0, Yx.jsx)(Ix.g, {
          disabled: Hx.pending,
          onClick: () => {
            Ox.act("locatorArm", hx)
          },
          children: Kx(`${Fx}:locatorArm`)
        }), !rx.locatorEntryOwned && (0, Yx.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Yx.jsx)(vH, {
            entry: rx,
            coins: Hx.locators.locatorCoins
          }), (0, Yx.jsx)(Ix.l, {
            disabled: Hx.locators.locatorCoins < rx.locatorEntryPrice || Hx.pending,
            onClick: () => {
              Ox.act("locatorBuy", hx)
            },
            children: Kx(`${Fx}:locatorBuy`)
          })]
        }), cx && !rx.locatorEntryArmed && (0, Yx.jsx)("span", {
          className: "BoardHint",
          children: Kx(`${Fx}:locatorReplacesHint`, {
            name: cx.locatorEntryName
          })
        })]
      })
    }

    function HO(xx) {
      let {
        entry: Hx
      } = xx;
      return "locatorUnseen" === Hx.locatorEntryStanding ? (0, Yx.jsx)(Gx, {
        itemName: "Compass"
      }) : (0, Yx.jsx)(bx, {
        anomalyId: Hx.locatorEntryId,
        caught: "locatorContained" === Hx.locatorEntryStanding
      })
    }

    function OO(xx) {
      let {
        view: Hx,
        controller: Ox,
        entry: rx
      } = xx;
      const {
        t: Kx
      } = (0, ox.D)(), hx = CH[rx.locatorEntryDifficulty];
      return (0, Yx.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Yx.jsxs)("div", {
          className: Sx()("LocatorLabel", {
            Armed: rx.locatorEntryArmed
          }),
          children: [(0, Yx.jsx)(nx, {
            icon: (0, Yx.jsx)(HO, {
              entry: rx
            }),
            name: Kx(`${Fx}:locatorName`, {
              name: rx.locatorEntryName
            }),
            children: (0, Yx.jsx)(yH, {
              entry: rx
            })
          }), (0, Yx.jsx)("p", {
            className: "BoardDescription",
            children: Kx(rx.locatorEntryArmed ? `${Fx}:locatorFlavourArmed` : gH[rx.locatorEntryStanding])
          }), null !== hx && (0, Yx.jsx)("p", {
            className: "LocatorAttuned",
            children: Kx(hx)
          }), (0, Yx.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Kx(`${Fx}:locatorUsage`)
          })]
        }), (0, Yx.jsx)(xO, {
          view: Hx,
          controller: Ox,
          entry: rx
        })]
      })
    }

    function rO(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, Dx.i)(BH, Hx.getSnapshot()),
        {
          t: rx
        } = (0, ox.D)(),
        Kx = Ox.locators;
      if (null === Kx) return null;
      const hx = Kx.locatorEntries.find((xx => xx.locatorEntryId === Ox.selectedId)),
        cx = Ox.notice;
      return (0, Yx.jsxs)(dx, {
        open: Ox.open,
        onDismiss: Hx.dismiss,
        title: rx(`${Fx}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Yx.jsx)(kH, {}),
        headerExtra: (0, Yx.jsx)(lx, {
          coins: Kx.locatorCoins
        }),
        statusRefused: null === cx || void 0 === cx ? void 0 : cx.locatorNoticeRefused,
        status: (0, Yx.jsxs)(Yx.Fragment, {
          children: [(0, Yx.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: rx(`${Fx}:locatorKeeperName`)
          }), null !== cx && rx(`${Fx}:${cx.locatorNoticeKey}`, {
            name: cx.locatorNoticeName
          })]
        }),
        children: [(0, Yx.jsx)("div", {
          className: "BoardTiles",
          children: Kx.locatorEntries.map((xx => (0, Yx.jsxs)(sx, {
            icon: (0, Yx.jsx)(HO, {
              entry: xx
            }),
            name: xx.locatorEntryName,
            selected: xx === hx,
            locked: !1,
            className: Sx()("LocatorTag", {
              Armed: xx.locatorEntryArmed
            }),
            onSelect: () => {
              Hx.select(xx.locatorEntryId)
            },
            children: [(0, Yx.jsx)(yH, {
              entry: xx
            }), !xx.locatorEntryOwned && (0, Yx.jsx)(vH, {
              entry: xx,
              coins: Kx.locatorCoins,
              inTile: !0
            })]
          }, xx.locatorEntryId)))
        }), (0, Yx.jsx)(OO, {
          view: Ox,
          controller: Hx,
          entry: hx
        })]
      })
    }

    function KO(xx) {
      let {
        loadout: Hx,
        codex: Ox,
        locator: rx
      } = xx;
      return (0, Yx.jsxs)(Yx.Fragment, {
        children: [(0, Yx.jsx)(qH, {
          controller: Hx
        }), (0, Yx.jsx)(yx, {
          controller: Ox
        }), (0, Yx.jsx)(rO, {
          controller: rx
        })]
      })
    }
    var hO = Ox(40924);
    class cO {
      constructor(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = xx, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new hO.d({
          spacingMs: 0,
          now: Hx
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(xx, Hx) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, Hx(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(xx), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const xx of this.listeners) xx()
      }
    }
    var JO = Ox(40917);
    const tO = new Map([
      ["npc_general", jH],
      ["npc_tentacle_guy", JO]
    ]);

    function SO(xx) {
      const Hx = tO.get(xx);
      if (void 0 === Hx) return null;
      const Ox = document.createElement("img");
      return Ox.src = Hx, Ox.alt = "", Ox.draggable = !1, Ox.style.imageRendering = "pixelated", Ox
    }
    const DO = function() {
      let xx, Hx = !1,
        Ox = null,
        tx = null;
      const Sx = [],
        Dx = xx => {
          for (const Hx of Sx) Hx !== xx && Hx.close();
          (0, Jx.z)()
        },
        ox = xx => {
          xx && (0, Jx.m)()
        },
        ix = new cO((Hx => {
          xx.sendCommand(Hx)
        })),
        Xx = new XH((xx => {
          cx.j.ao(iH, xx, !0)
        }), Dx, ox, ix),
        Ix = new Ex((xx => {
          cx.j.ao(px, xx, !0)
        }), Dx, ox),
        jx = new ZH((xx => {
          cx.j.ao(BH, xx, !0)
        }), Dx, ox, ix);
      Sx.push(Xx, Ix, jx);
      return {
        onCreate: Hx => {
          xx = Hx, Ox = (0, Jx.L)(null, {
            content: (0, rx.createElement)(KO, {
              loadout: Xx,
              codex: Ix,
              locator: jx
            }),
            onClose: () => {
              for (const xx of Sx) xx.close()
            }
          }), tx = (0, hx.g)(SO)
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          "containmentLoadout" === xx ? Xx.ko(Hx) : "containmentLoadoutClose" === xx ? Xx.isOpen() && (Xx.close(), (0, Jx.k)()) : "containmentCodex" === xx ? Ix.ko(Hx) : "containmentLocator" === xx && jx.ko(Hx)
        },
        xi: () => {
          Hx || Kx.b.get("loadingOverlayVisible") || (Hx = !0, xx.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var xx, Hx;
          null === (xx = Ox) || void 0 === xx || xx(), Ox = null, null === (Hx = tx) || void 0 === Hx || Hx(), tx = null;
          for (const Ox of Sx) Ox.dispose();
          ix.dispose()
        }
      }
    }
  },
  39234: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      C: () => ex,
      D: () => sx,
      F: () => px,
      e: () => tx,
      f: () => Gx,
      g: () => Jx,
      h: () => mx,
      k: () => ux,
      m: () => zx,
      p: () => Qx,
      r: () => Mx,
      v: () => Fx,
      y: () => nx,
      z: () => lx
    });
    var rx = Ox(29);
    const Kx = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      hx = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      cx = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Jx = hx.filter((xx => "docsButton" !== xx)),
      tx = cx.filter((xx => "aiHelperButton" !== xx)),
      Sx = "codeEditorTutorials",
      Dx = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ox = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let ix = null,
      Xx = null;
    const Ix = new Set,
      jx = new Set;
    let Nx = null;
    const Ax = new Set,
      fx = new Set;

    function Tx() {
      fx.forEach((xx => {
        xx()
      }))
    }

    function ax() {
      if (!ix) {
        const xx = rx.g.getItem(Sx);
        ix = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof xx && null !== xx ? xx : {}
        }
      }
      return ix
    }

    function Px(xx) {
      const Hx = ax();
      Hx[xx] || (ix = {
        ...Hx,
        [xx]: !0
      }, rx.g.setItem(Sx, ix))
    }

    function zx(xx) {
      return "docsOverview" === xx ? hx : "aiHelperOverview" === xx ? cx : Xx ? Kx[Xx] : []
    }

    function Wx(xx) {
      return ("worldCodeButton" !== xx || !ax().worldCodeIntroShown) && !Ax.has(xx)
    }

    function Yx(xx) {
      var Hx;
      return (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.name) === xx ? Nx.stepsDone : Ix
    }

    function Fx(xx, Hx) {
      if (! function(xx) {
          return Nx ? Nx.name === xx : "welcome" === xx
        }(xx) || !Wx(Hx) || Yx(xx).has(Hx)) return !1;
      if (Nx) return !0;
      const Ox = Dx[Hx];
      return Ox ? !ax()[Ox] || jx.has(Hx) : !ax()[ox[xx]]
    }

    function ux(xx) {
      var Hx;
      return null !== (Hx = zx(xx).find((Hx => Fx(xx, Hx)))) && void 0 !== Hx ? Hx : null
    }

    function dx(xx) {
      var Hx;
      Px(ox[xx]), (null === (Hx = Nx) || void 0 === Hx ? void 0 : Hx.name) === xx && (Nx = null)
    }

    function Gx(xx) {
      const Hx = (Nx ? [Nx.name] : ["welcome", "docsOverview"]).find((Hx => ux(Hx) === xx));
      if (!Hx) return;
      Yx(Hx).add(xx);
      const Ox = Dx[xx];
      Ox && (Px(Ox), Nx || jx.add(xx)), null === ux(Hx) && dx(Hx), Tx()
    }

    function bx(xx, Hx) {
      const Ox = zx(xx),
        rx = Yx(xx);
      for (let Kx = Ox.indexOf(Hx) - 1; Kx >= 0; Kx--)
        if (rx.has(Ox[Kx]) && Wx(Ox[Kx])) return Ox[Kx];
      return null
    }

    function Mx(xx, Hx) {
      return null !== bx(xx, Hx)
    }

    function Qx(xx, Hx) {
      const Ox = bx(xx, Hx);
      Ox && (Yx(xx).delete(Ox), Tx())
    }

    function mx(xx) {
      dx(xx), "welcome" === xx && zx("welcome").forEach((xx => {
        const Hx = Dx[xx];
        Hx && Px(Hx)
      })), Tx()
    }

    function sx(xx) {
      Nx = {
        name: xx,
        stepsDone: new Set
      }, Tx()
    }

    function nx() {
      (Nx || 0 !== Ix.size || 0 !== jx.size) && (Nx = null, Ix.clear(), jx.clear(), Tx())
    }

    function lx(xx, Hx) {
      const Ox = Hx ? xx : Xx === xx ? null : Xx;
      Ox !== Xx && (Xx = Ox, Tx())
    }

    function ex(xx, Hx) {
      Ax.has(xx) === Hx && (Hx ? Ax.delete(xx) : Ax.add(xx), Tx())
    }

    function px(xx) {
      return fx.add(xx), () => {
        fx.delete(xx)
      }
    }
  },
  41687: (xx, Hx, Ox) => {
    var rx = {
      "./breach-zero-uncaught.webp": 41689,
      "./breach-zero.webp": 41692,
      "./brood-father-uncaught.webp": 41695,
      "./brood-father.webp": 41702,
      "./carousel-uncaught.webp": 41710,
      "./carousel.webp": 41713,
      "./deadlock-uncaught.webp": 41719,
      "./deadlock.webp": 41722,
      "./doom-warlord-uncaught.webp": 41726,
      "./doom-warlord.webp": 41731,
      "./frost-revenant-uncaught.webp": 41734,
      "./frost-revenant.webp": 41738,
      "./hollow-choir-uncaught.webp": 41746,
      "./hollow-choir.webp": 41751,
      "./magma-warden-uncaught.webp": 41758,
      "./magma-warden.webp": 41763,
      "./patient-zero-uncaught.webp": 41770,
      "./patient-zero.webp": 41775,
      "./siege-engine-uncaught.webp": 41783,
      "./siege-engine.webp": 41791,
      "./warp-stalker-uncaught.webp": 41797,
      "./warp-stalker.webp": 41801
    };

    function Kx(xx) {
      var Hx = hx(xx);
      return Ox(Hx)
    }

    function hx(xx) {
      if (!Ox.o(rx, xx)) {
        var Hx = new Error("Cannot find module '" + xx + "'");
        throw Hx.code = "MODULE_NOT_FOUND", Hx
      }
      return rx[xx]
    }
    Kx.keys = function() {
      return Object.keys(rx)
    }, Kx.resolve = hx, xx.exports = Kx, Kx.id = 41687
  },
  41689: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  41692: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  41695: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  41702: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  41710: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  41713: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  41719: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  41722: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41726: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41731: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41734: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41738: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41746: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41751: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41758: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41763: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41770: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41775: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41783: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41791: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41797: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41801: (xx, Hx, Ox) => {
    xx.exports = Ox.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  40917: xx => {
    xx.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);