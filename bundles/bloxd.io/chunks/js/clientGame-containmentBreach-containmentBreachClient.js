export const id = 15;
export const ids = [15];
export const modules = {
  41384: (ss, Qs, fs) => {
    var Ts = {
      "./breach-zero-uncaught.webp": 41386,
      "./breach-zero.webp": 41390,
      "./brood-father-uncaught.webp": 41393,
      "./brood-father.webp": 41395,
      "./carousel-uncaught.webp": 41402,
      "./carousel.webp": 41405,
      "./deadlock-uncaught.webp": 41408,
      "./deadlock.webp": 41411,
      "./doom-warlord-uncaught.webp": 41414,
      "./doom-warlord.webp": 41419,
      "./frost-revenant-uncaught.webp": 41422,
      "./frost-revenant.webp": 41429,
      "./hollow-choir-uncaught.webp": 41433,
      "./hollow-choir.webp": 41436,
      "./magma-warden-uncaught.webp": 41438,
      "./magma-warden.webp": 41445,
      "./patient-zero-uncaught.webp": 41450,
      "./patient-zero.webp": 41457,
      "./siege-engine-uncaught.webp": 41459,
      "./siege-engine.webp": 41463,
      "./warp-stalker-uncaught.webp": 41467,
      "./warp-stalker.webp": 41471
    };

    function ws(ss) {
      var Qs = Ds(ss);
      return fs(Qs)
    }

    function Ds(ss) {
      if (!fs.o(Ts, ss)) {
        var Qs = new Error("Cannot find module '" + ss + "'");
        throw Qs.code = "MODULE_NOT_FOUND", Qs
      }
      return Ts[ss]
    }
    ws.keys = function() {
      return Object.keys(Ts)
    }, ws.resolve = Ds, ss.exports = ws, ws.id = 41384
  },
  38856: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ks,
      d: () => Gs,
      e: () => Cs,
      h: () => Os
    });
    var Ts = fs(1165),
      ws = fs.n(Ts),
      Ds = fs(53),
      Ks = fs(73),
      ls = fs(1533),
      Fs = fs(1602),
      vs = fs(1531),
      Us = fs(1345),
      Hs = fs(1260),
      as = fs(38862),
      Bs = fs(1357);

    function Os(ss) {
      const [Qs, fs] = (0, Ds.useState)((() => (0, as.o)(ss)));
      return (0, Ds.useEffect)((() => (fs((0, as.o)(ss)), (0, as.J)((() => {
        fs((0, as.o)(ss))
      })))), [ss]), Qs
    }

    function As(ss, Qs) {
      "function" === typeof ss ? ss(Qs) : ss && (ss.current = Qs)
    }

    function Ms(ss) {
      let {
        tutorial: Qs,
        step: fs,
        enabled: Ts = !0
      } = ss;
      const ws = Os(Qs);
      return Ts && ws === fs
    }

    function ys(ss, Qs) {
      const fs = (0, as.q)(ss),
        Ts = fs.indexOf(Qs);
      return !fs.slice(Ts + 1).some((Qs => (0, as.z)(ss, Qs)))
    }

    function es(ss, Qs, fs, Ts) {
      let {
        tutorial: ws,
        step: Ds,
        waitForClick: Ks = !1,
        onPrevious: ls
      } = ss;
      const Fs = Qs && (0, as.v)(ws, Ds),
        vs = Qs && !ys(ws, Ds),
        Hs = Ks ? Ts : fs;
      let Bs = null;
      Fs ? Bs = () => {
        null === ls || void 0 === ls || ls(), (0, as.u)(ws, Ds)
      } : vs && (Bs = () => {
        (0, as.m)(ws)
      }), (0, Us.q)("popup", null !== Hs && void 0 !== Hs ? Hs : fs, Bs, Qs && null !== Hs, null, Fs ? void 0 : "controller:menusSkipTutorial")
    }

    function ns(ss) {
      let {
        tutorial: Qs,
        step: fs,
        text: Ts,
        waitForClick: ws = !1,
        onPrevious: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Hs.D)(), ls = ys(Qs, fs);
      return (0, Bs.jsxs)(Bs.Fragment, {
        children: [(0, Bs.jsx)("div", {
          className: "TutorialStepText",
          children: Ts
        }), (0, Bs.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, as.v)(Qs, fs) && (0, Bs.jsx)(Fs.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Ds || void 0 === Ds || Ds(), (0, as.u)(Qs, fs)
            },
            children: Ks("tutorial:back")
          }), !ws && (0, Bs.jsx)(Fs.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, as.g)(fs)
            },
            padDefaultFocus: !0,
            children: Ks(ls ? "tutorial:done" : "tutorial:next")
          }), !ls && (0, Bs.jsx)(Fs.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, as.m)(Qs)
            },
            children: Ks("tutorial:skip")
          })]
        })]
      })
    }
    const Ns = 6;

    function cs(ss) {
      let {
        rect: Qs,
        margin: fs
      } = ss;
      const Ts = Math.max(0, Qs.top - fs),
        ws = Qs.bottom + fs,
        Ds = Math.max(0, Qs.left - fs),
        Ks = Qs.right + fs;
      return (0, Bs.jsxs)(Bs.Fragment, {
        children: [(0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Ts
          }
        }), (0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ws,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ts,
            left: 0,
            width: Ds,
            height: ws - Ts
          }
        }), (0, Bs.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Ts,
            left: Ks,
            right: 0,
            height: ws - Ts
          }
        })]
      })
    }

    function Gs(ss) {
      let {
        target: Qs,
        placement: fs,
        boxRef: Ts,
        className: Fs,
        spotlight: Us = !0,
        spotlightMargin: Hs = Ns,
        children: as
      } = ss;
      const {
        getArrowProps: Os,
        getTooltipProps: As,
        setTooltipRef: Ms,
        setTriggerRef: ys,
        update: es
      } = (0, ls.b)({
        placement: fs,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Hs]
      });
      (0, Ds.useLayoutEffect)((() => {
        ys(Qs)
      }), [Qs, ys]);
      const ns = function(ss, Qs) {
        const [fs, Ts] = (0, Ds.useState)(null);
        return (0, Ds.useEffect)((() => {
          if (!Qs || !ss) return void Ts(null);
          let fs = 0,
            ws = null;
          const Ds = () => {
            const Qs = ss.getBoundingClientRect();
            ws && Qs.left === ws.left && Qs.top === ws.top && Qs.width === ws.width && Qs.height === ws.height || (ws = Qs, Ts(Qs)), fs = requestAnimationFrame(Ds)
          };
          return Ds(), () => {
            cancelAnimationFrame(fs)
          }
        }), [ss, Qs]), fs
      }(Qs, Us);
      (0, Ds.useEffect)((() => {
        null === es || void 0 === es || es()
      }), [ns, es]), (0, Ds.useEffect)((() => {
        if (Us || !Qs || !es) return;
        const ss = new ResizeObserver((() => {
          es()
        }));
        return ss.observe(Qs), Qs.parentElement && ss.observe(Qs.parentElement), () => {
          ss.disconnect()
        }
      }), [Qs, Us, es]), (0, Ds.useEffect)((() => {
        Us && (null === Qs || void 0 === Qs || Qs.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Qs, Us]);
      const Gs = (0, Ds.useCallback)((ss => {
        Ms(ss), Ts && (Ts.current = ss)
      }), [Ms, Ts]);
      return (0, Ks.createPortal)((0, Bs.jsxs)(Bs.Fragment, {
        children: [ns && (0, Bs.jsx)(cs, {
          rect: ns,
          margin: Hs
        }), (0, Bs.jsxs)("div", {
          ref: Gs,
          ...As({
            className: ws()("tooltip-container SmallTextLight TutorialStep", Fs)
          }),
          children: [as, (0, Bs.jsx)("div", {
            ...Os({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, vs.i)())
    }
    const Cs = (0, Ds.forwardRef)((function(ss, Qs) {
      let {
        placement: fs = "right",
        children: Ts,
        ...ws
      } = ss;
      const Ks = Ms(ws),
        ls = (0, Ds.useRef)(null),
        Fs = (0, Ds.useRef)(null);
      es(ws, Ks, ls, Fs);
      const [vs, Us] = (0, Ds.useState)(null), Hs = Ts.ref, as = (0, Ds.useCallback)((ss => {
        Fs.current = ss, Us(ss), As(Qs, ss), As(Hs, ss)
      }), [Qs, Hs]);
      return (0, Bs.jsxs)(Bs.Fragment, {
        children: [(0, Ds.cloneElement)(Ts, {
          ref: as
        }), Ks && (0, Bs.jsx)(Gs, {
          target: vs,
          placement: fs,
          boxRef: ls,
          children: (0, Bs.jsx)(ns, {
            ...ws
          })
        })]
      })
    }));

    function ks(ss) {
      const Qs = Ms(ss),
        fs = (0, Ds.useRef)(null);
      return es(ss, Qs, fs, null), Qs ? (0, Ks.createPortal)((0, Bs.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Bs.jsx)("div", {
          ref: fs,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Bs.jsx)(ns, {
            ...ss
          })
        })
      }), (0, vs.i)()) : null
    }
  },
  40593: (ss, Qs, fs) => {
    fs.d(Qs, {
      b: () => Ks
    });
    const Ts = 4,
      ws = 12e3,
      Ds = 1e3;
    class Ks {
      constructor() {
        let {
          limit: ss = Ts,
          windowMs: Qs = ws,
          spacingMs: fs = Ds,
          now: Ks = Date.now
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.sent = [], this.lastSentAt = -1 / 0, this.timer = null, this.listeners = new Set, this.priority = new Set, this.limit = void 0, this.windowMs = void 0, this.spacingMs = void 0, this.now = void 0, this.limit = ss, this.windowMs = Qs, this.spacingMs = fs, this.now = Ks
      }
      isPacing() {
        return !this.canSendPriority() || this.isPriorityWaiting()
      }
      canSendPriority() {
        return this.prune(), this.sent.length < this.limit && this.now() - this.lastSentAt >= this.spacingMs
      }
      tryStart() {
        for (const ss of this.priority) ss.flush();
        return !this.isPacing() && (this.start(), !0)
      }
      start() {
        this.prune();
        const ss = this.now();
        this.sent.push(ss), this.lastSentAt = ss, this.schedule(), this.notify()
      }
      addPriority(ss) {
        return this.priority.add(ss), () => {
          this.priority.delete(ss)
        }
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.clearTimer(), this.sent = [], this.listeners.clear(), this.priority.clear()
      }
      isPriorityWaiting() {
        for (const ss of this.priority)
          if (ss.waiting()) return !0;
        return !1
      }
      prune() {
        const ss = this.now() - this.windowMs;
        for (; this.sent.length > 0 && this.sent[0] <= ss;) this.sent.shift()
      }
      schedule() {
        this.clearTimer();
        const ss = this.now(),
          Qs = this.lastSentAt + this.spacingMs,
          fs = Math.min(Qs > ss ? Qs : 1 / 0, this.sent.length > 0 ? this.sent[0] + this.windowMs : 1 / 0);
        fs !== 1 / 0 && (this.timer = setTimeout((() => {
          this.timer = null, this.prune(), this.schedule(), this.notify()
        }), Math.max(0, fs - ss)))
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
  },
  40560: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ts
    });
    class Ts {
      constructor(ss, Qs, fs) {
        this.oU = ss, this.beforeOpen = Qs, this.afterClose = fs, this.open = !1, this.nO = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.nO && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ss) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ss)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.nO = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.nO || (this.snapshot = this.buildSnapshot(), this.oU(this.snapshot))
      }
    }
  },
  41382: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => af
    });
    var Ts = fs(53);
    var ws = fs(20),
      Ds = fs(2130),
      Ks = fs(28),
      ls = fs(3551),
      Fs = fs(1165),
      vs = fs.n(Fs),
      Us = fs(1600),
      Hs = fs(1260),
      as = fs(5582),
      Bs = fs(1519),
      Os = fs(1602),
      As = fs(2137),
      Ms = fs(1531),
      ys = fs(2118),
      es = fs(2192),
      ns = fs(202);
    const Ns = fs(41384),
      cs = Object.fromEntries(Ns.keys().map((ss => [ss.replace(/^\.\/(.*)\.webp$/, "$1"), Ns(ss)]))),
      Gs = new Set;

    function Cs(ss, Qs) {
      const fs = Qs ? ss : `${ss}-uncaught`,
        Ts = (0, ns.b)(cs, fs);
      return void 0 !== Ts || Gs.has(fs) || (Gs.add(fs), console.warn(`Containment Breach has no mugshot ${fs}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Ts
    }
    var ks = fs(1357);
    const hs = "containmentBreach",
      Zs = "Gold Coin";

    function Ls(ss) {
      let {
        open: Qs,
        onDismiss: fs,
        title: Ts,
        className: ws,
        decor: Ds,
        headerExtra: Ks,
        status: ls,
        statusRefused: Fs = !1,
        children: Us
      } = ss;
      const Hs = `${ws}Title`;
      return (0, ks.jsx)(as.d, {
        show: Qs,
        close: fs,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, ks.jsxs)("section", {
          className: vs()("ContainmentBoardPanel", ws),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Hs,
          children: [Ds && (0, ks.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Ds
          }), (0, ks.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, ks.jsx)("h2", {
              id: Hs,
              className: "VisuallyHidden",
              children: Ts
            }), Ks, (0, ks.jsx)(Os.l, {
              onClick: fs
            })]
          }), (0, ks.jsx)("div", {
            className: "BoardBody",
            children: Us
          }), void 0 !== ls && (0, ks.jsx)("footer", {
            className: vs()("BoardStatus", {
              Refused: Fs
            }),
            children: ls
          })]
        })
      })
    }

    function ds(ss) {
      let {
        itemName: Qs
      } = ss;
      return (0, ks.jsx)(As.e, {
        itemName: Qs,
        amount: 0
      })
    }

    function ts(ss) {
      let {
        anomalyId: Qs,
        caught: fs
      } = ss;
      const ws = (0, Ts.useRef)(null);
      return (0, Bs.e)(ws, !fs), (0, ks.jsx)("span", {
        ref: ws,
        className: vs()("BoardMugshot", {
          Uncaught: !fs
        }),
        children: (0, ks.jsx)("img", {
          src: Cs(Qs, fs),
          alt: "",
          draggable: !1
        })
      })
    }

    function rs(ss) {
      let {
        itemName: Qs,
        amount: fs,
        Vl: Ts,
        inTile: ws = !1
      } = ss;
      return (0, ks.jsx)(Ms.h, {
        delayShow: 200,
        hoverOnly: ws,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, ks.jsx)(Is, {
          itemName: Qs,
          amount: fs,
          Vl: Ts
        }),
        children: (0, ks.jsxs)("span", {
          className: vs()("BoardChip", {
            Short: void 0 !== Ts && Ts < fs
          }),
          children: [(0, ks.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, ks.jsx)(ds, {
              itemName: Qs
            })
          }), fs.toLocaleString()]
        })
      })
    }
    const us = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Is(ss) {
      var Qs;
      let {
        itemName: fs,
        amount: Ts,
        Vl: ws
      } = ss;
      const {
        t: Ds
      } = (0, Hs.D)(), Ks = (0, es.e)("itemInfo", (ss => ss[fs])), {
        lore: ls,
        droppedBy: Fs
      } = function(ss) {
        if ("string" !== typeof ss) return {
          lore: ss,
          droppedBy: null
        };
        const Qs = us.exec(ss);
        return null === Qs ? {
          lore: ss,
          droppedBy: null
        } : {
          lore: "" === Qs[1] ? void 0 : Qs[1],
          droppedBy: Qs[2]
        }
      }(null === Ks || void 0 === Ks ? void 0 : Ks.description);
      return (0, ks.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, ks.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, ks.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, ks.jsx)(ds, {
              itemName: fs
            })
          }), (0, ks.jsx)(ys.e, {
            text: null !== (Qs = null === Ks || void 0 === Ks ? void 0 : Ks.displayName) && void 0 !== Qs ? Qs : fs,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== ls || null !== Fs) && (0, ks.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== ls && (0, ks.jsx)(ys.e, {
            text: ls,
            className: "BoardChipTooltipDescription"
          }), null !== Fs && (0, ks.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, ks.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Ds(`${hs}:chipDroppedBy`)
            }), Fs]
          })]
        }), void 0 !== ws && (0, ks.jsxs)("div", {
          className: vs()("BoardChipTooltipHeld", {
            Short: ws < Ts
          }),
          children: [(0, ks.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Ds(`${hs}:chipYouHave`)
          }), (0, ks.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, ks.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: ws.toLocaleString()
            }), ` / ${Ts.toLocaleString()}`]
          }), (0, ks.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, ks.jsx)("span", {
              style: {
                width: (Ts > 0 ? 100 * Math.min(1, ws / Ts) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function ps(ss) {
      let {
        icon: Qs,
        name: fs,
        selected: Ts,
        locked: ws,
        className: Ds,
        buttonRef: Ks,
        onSelect: ls,
        children: Fs
      } = ss;
      return (0, ks.jsxs)("button", {
        ref: Ks,
        type: "button",
        className: vs()("BoardTile", Ds, {
          Selected: Ts,
          Locked: ws
        }),
        onClick: ls,
        children: [(0, ks.jsx)("span", {
          className: "BoardTileIcon",
          children: Qs
        }), (0, ks.jsx)("span", {
          className: "BoardTileName",
          children: fs
        }), Fs]
      })
    }

    function xs(ss) {
      let {
        icon: Qs,
        name: fs,
        children: Ts
      } = ss;
      return (0, ks.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, ks.jsx)("span", {
          className: "BoardDetailIcon",
          children: Qs
        }), (0, ks.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, ks.jsx)("h3", {
            children: fs
          }), (0, ks.jsx)("span", {
            className: "BoardDetailStatus",
            children: Ts
          })]
        })]
      })
    }

    function qs(ss) {
      let {
        coins: Qs,
        children: fs
      } = ss;
      return (0, ks.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, ks.jsx)(rs, {
          itemName: Zs,
          amount: Qs
        }), fs]
      })
    }
    var ms = fs(40560);
    const is = "containmentCodexView";
    class Vs extends ms.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ss => {
          this.selectedId = ss, this.emit()
        }
      }
      GH(ss) {
        this.entries = ss.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Es = {
        codexAnyDifficulty: `${hs}:codexNeedsAny`,
        codexNormalOnly: `${hs}:codexNeedsNormal`,
        codexHardOnly: `${hs}:codexNeedsHard`
      },
      zs = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Ys = {
        codexContained: `${hs}:codexContainedBadge`,
        codexEncountered: `${hs}:codexEncounteredBadge`,
        codexUnidentified: `${hs}:codexUnidentifiedBadge`
      },
      gs = ["94%", "81%", "88%", "46%", "72%"];

    function bs(ss) {
      let {
        entry: Qs
      } = ss;
      const {
        t: fs
      } = (0, Hs.D)();
      return (0, ks.jsx)("span", {
        className: vs()("BoardBadge", zs[Qs.codexEntryState]),
        children: fs(Ys[Qs.codexEntryState])
      })
    }

    function Ws(ss) {
      const {
        t: Qs
      } = (0, Hs.D)();
      return "codexUnidentified" === ss.codexEntryState ? Qs(`${hs}:codexUnidentifiedName`) : ss.codexEntryName
    }

    function Xs(ss) {
      let {
        entry: Qs
      } = ss;
      return "codexUnidentified" === Qs.codexEntryState ? (0, ks.jsx)(ds, {
        itemName: "Book"
      }) : (0, ks.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, ks.jsx)(ts, {
          anomalyId: Qs.codexEntryId,
          caught: "codexContained" === Qs.codexEntryState
        }), (0, ks.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Rs(ss) {
      let {
        entry: Qs,
        selected: fs,
        onSelect: Ts
      } = ss;
      const ws = "codexUnidentified" === Qs.codexEntryState;
      return (0, ks.jsxs)(ps, {
        icon: (0, ks.jsx)(Xs, {
          entry: Qs
        }),
        name: Ws(Qs),
        selected: fs,
        locked: ws,
        className: vs()("CodexFolder", zs[Qs.codexEntryState]),
        onSelect: () => {
          Ts(Qs.codexEntryId)
        },
        children: [!ws && (0, ks.jsx)(bs, {
          entry: Qs
        }), ws && (0, ks.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Ps(ss) {
      let {
        count: Qs
      } = ss;
      const fs = [];
      for (let Ts = Math.min(Qs, 25); Ts > 0; Ts -= 5) fs.push(Math.min(Ts, 5));
      return (0, ks.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: fs.map(((ss, Qs) => (0, ks.jsx)("span", {
          className: vs()("CodexTallyGroup", {
            Gate: 5 === ss
          }),
          children: Array.from({
            length: Math.min(ss, 4)
          }, ((ss, Qs) => (0, ks.jsx)("span", {
            className: "CodexTallyMark"
          }, Qs)))
        }, Qs)))
      })
    }

    function os(ss) {
      let {
        contained: Qs,
        total: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)();
      return (0, ks.jsxs)("div", {
        className: "CodexProgress",
        children: [Ts(`${hs}:codexProgress`, {
          contained: String(Qs),
          total: String(fs)
        }), (0, ks.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, ks.jsx)("span", {
            style: {
              width: Qs / fs * 100 + "%"
            }
          })
        })]
      })
    }

    function Ss(ss) {
      let {
        entry: Qs,
        fileNumber: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)(), ws = "codexContained" === Qs.codexEntryState;
      return (0, ks.jsx)("section", {
        className: "BoardDetail",
        children: (0, ks.jsxs)("article", {
          className: vs()("CodexDossier", zs[Qs.codexEntryState]),
          children: [(0, ks.jsx)("span", {
            className: "CodexFileNumber",
            children: Ts(`${hs}:codexFileNumber`, {
              number: String(fs).padStart(3, "0")
            })
          }), (0, ks.jsx)(xs, {
            icon: (0, ks.jsx)(Xs, {
              entry: Qs
            }),
            name: Ws(Qs),
            children: (0, ks.jsx)(bs, {
              entry: Qs
            })
          }), ws && (0, ks.jsxs)(ks.Fragment, {
            children: [(0, ks.jsx)("p", {
              className: "BoardDescription",
              children: Qs.codexEntryLore
            }), (0, ks.jsxs)("p", {
              className: "CodexTally",
              children: [Ts(`${hs}:codexContainments`, {
                count: String(Qs.codexEntryContainedCount)
              }), (0, ks.jsx)(Ps, {
                count: Qs.codexEntryContainedCount
              })]
            }), (0, ks.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Ts(`${hs}:codexContainedBadge`)
            })]
          }), !ws && (0, ks.jsxs)(ks.Fragment, {
            children: [(0, ks.jsxs)("div", {
              className: "CodexRedaction",
              children: [gs.map((ss => (0, ks.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ss
                }
              }, ss))), (0, ks.jsx)("p", {
                className: "CodexRedacted",
                children: Ts(`${hs}:codexRedacted`)
              })]
            }), "" !== Qs.codexEntryHint && (0, ks.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, ks.jsx)("h4", {
                children: Ts(`${hs}:codexHintLabel`)
              }), (0, ks.jsx)("p", {
                children: Qs.codexEntryHint
              })]
            }), (0, ks.jsx)("p", {
              className: "CodexClearance",
              children: Ts(Es[Qs.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function sQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Us.i)(is, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, Hs.D)();
      if (0 === fs.entries.length) return null;
      const ws = fs.entries.find((ss => ss.codexEntryId === fs.selectedId)),
        Ds = fs.entries.filter((ss => "codexContained" === ss.codexEntryState)).length,
        Ks = fs.entries.map((ss => ss.codexEntryId)).sort().indexOf(ws.codexEntryId) + 1;
      return (0, ks.jsxs)(Ls, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts(`${hs}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, ks.jsx)(os, {
          contained: Ds,
          total: fs.entries.length
        }),
        children: [(0, ks.jsx)("div", {
          className: "BoardTiles",
          children: fs.entries.map((ss => (0, ks.jsx)(Rs, {
            entry: ss,
            selected: ss === ws,
            onSelect: Qs.select
          }, ss.codexEntryId)))
        }), (0, ks.jsx)(Ss, {
          entry: ws,
          fileNumber: Ks
        })]
      })
    }
    var QQ = fs(351);
    class fQ extends ms.d {
      constructor(ss, Qs, fs, Ts, ws, Ds) {
        super(ss, Qs, fs), this.pacer = Ts, this.command = ws, this.predict = Ds, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribePacer = void 0, this.select = ss => {
          this.selectedId = ss, this.emit()
        }, this.act = (ss, Qs) => {
          if (!this.open || null === this.board || !this.pacer.send(`${this.command} ${ss} ${Qs}`, this.rollBack)) return;
          const fs = this.predict(this.board, ss, Qs);
          null !== fs && (this.board = fs.board, this.notice = fs.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribePacer = Ts.subscribe((() => {
          this.emit()
        }))
      }
      GH(ss) {
        const Qs = this.messageOpens(ss);
        if (Qs && this.open) return this.board === this.confirmed && (this.board = ss), this.confirmed = ss, void this.emit();
        if (this.board = ss, this.confirmed = ss, this.pacer.onReply(), Qs) return this.notice = null, this.selectedId = this.openingSelection(ss), void this.show();
        const fs = this.messageNotice(ss);
        null !== fs && (this.notice = fs), this.emit()
      }
      dispose() {
        this.unsubscribePacer(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function TQ(ss, Qs) {
      return ss.loadoutCoins >= Qs.loadoutCostCoins && Qs.loadoutCostParts.every((Qs => function(ss, Qs) {
        return wQ(ss, Qs).loadoutHeldPartAmount
      }(ss, Qs.loadoutPartCurrency) >= Qs.loadoutPartAmount))
    }

    function wQ(ss, Qs) {
      return ss.loadoutHeldParts.find((ss => ss.loadoutHeldPartCurrency === Qs))
    }

    function DQ(ss, Qs) {
      return ss.loadoutSlots.find((ss => ss.loadoutSlotKind === Qs))
    }

    function KQ(ss) {
      return ss.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)).length >= ss.loadoutMaxPerks
    }

    function lQ(ss, Qs, fs) {
      for (const ws of ss.loadoutSlots) {
        const Ts = ws.loadoutSlotOptions.find((ss => ss.loadoutOptionId === fs));
        if (Ts) return "loadoutArmour" === ws.loadoutSlotKind ? vQ(ss, ws, Ts, Qs) : FQ(ss, ws, Ts, Qs)
      }
      const Ts = ss.loadoutPerks.find((ss => ss.loadoutPerkId === fs));
      return Ts ? function(ss, Qs, fs) {
        const Ts = Qs.loadoutPerkOwned,
          ws = Qs.loadoutPerkEquipped,
          Ds = Qs.loadoutPerkName,
          Ks = KQ(ss);
        if ("loadoutUnlock" === fs) {
          if (Ts || !TQ(ss, Qs.loadoutPerkCost)) return null;
          const fs = {
            ...Qs,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Ks
          };
          return {
            board: HQ(aQ(ss, Qs.loadoutPerkCost), fs),
            notice: BQ(Ks ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Ds)
          }
        }
        if ("loadoutUpgrade" === fs || !Ts || "loadoutEquip" === fs === ws || !ws && Ks) return null;
        return {
          board: HQ(ss, {
            ...Qs,
            loadoutPerkEquipped: !ws
          }),
          notice: BQ(ws ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Ds)
        }
      }(ss, Ts, Qs) : null
    }

    function FQ(ss, Qs, fs, Ts) {
      const ws = fs.loadoutOptionOwnedTier,
        Ds = fs.loadoutOptionName;
      if ("loadoutEquip" === Ts) return 0 === ws ? null : {
        board: UQ(ss, Qs, fs.loadoutOptionId, null),
        notice: BQ("loadoutNoticeEquipped", Ds)
      };
      const Ks = "loadoutUnlock" === Ts;
      if (Ks && 0 !== ws || "loadoutUpgrade" === Ts && (0 === ws || ws >= fs.loadoutOptionTiers.length) || "loadoutUnequip" === Ts) return null;
      const ls = fs.loadoutOptionTiers[ws].loadoutTierCost;
      if (!TQ(ss, ls)) return null;
      const Fs = {
          ...fs,
          loadoutOptionOwnedTier: ws + 1
        },
        vs = Ks ? fs.loadoutOptionId : Qs.loadoutSlotEquippedId;
      return {
        board: UQ(aQ(ss, ls), Qs, vs, Fs),
        notice: Ks ? BQ("loadoutNoticeUnlocked", Ds) : BQ("loadoutNoticeUpgraded", Ds, ws + 1)
      }
    }

    function vQ(ss, Qs, fs, Ts) {
      const ws = fs.loadoutOptionOwnedTier > 0,
        Ds = fs.loadoutOptionName;
      if ("loadoutEquip" === Ts && ws) return {
        board: UQ(ss, Qs, fs.loadoutOptionId, null),
        notice: BQ("loadoutNoticeEquipped", Ds)
      };
      const Ks = fs.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Ts || ws || !TQ(ss, Ks) ? null : {
        board: UQ(aQ(ss, Ks), Qs, fs.loadoutOptionId, {
          ...fs,
          loadoutOptionOwnedTier: 1
        }),
        notice: BQ("loadoutNoticeUnlocked", Ds)
      }
    }

    function UQ(ss, Qs, fs, Ts) {
      const ws = {
        ...Qs,
        loadoutSlotEquippedId: fs,
        loadoutSlotOptions: Qs.loadoutSlotOptions.map((ss => null !== Ts && ss.loadoutOptionId === Ts.loadoutOptionId ? Ts : ss))
      };
      return {
        ...ss,
        loadoutSlots: ss.loadoutSlots.map((ss => ss === Qs ? ws : ss))
      }
    }

    function HQ(ss, Qs) {
      return {
        ...ss,
        loadoutPerks: ss.loadoutPerks.map((ss => ss.loadoutPerkId === Qs.loadoutPerkId ? Qs : ss))
      }
    }

    function aQ(ss, Qs) {
      return {
        ...ss,
        loadoutCoins: ss.loadoutCoins - Qs.loadoutCostCoins,
        loadoutHeldParts: ss.loadoutHeldParts.map((ss => {
          const fs = Qs.loadoutCostParts.find((Qs => Qs.loadoutPartCurrency === ss.loadoutHeldPartCurrency));
          return fs ? {
            ...ss,
            loadoutHeldPartAmount: ss.loadoutHeldPartAmount - fs.loadoutPartAmount
          } : ss
        }))
      }
    }

    function BQ(ss, Qs) {
      return {
        loadoutNoticeKey: ss,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Qs,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const OQ = "containmentLoadoutView";
    class AQ extends fQ {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, fs, Ts, "loadout", lQ), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ss => {
          this.slot = ss, this.selectedId = MQ(this.board, ss), this.emit()
        }
      }
      messageOpens(ss) {
        return ss.loadoutMessageOpens
      }
      messageNotice(ss) {
        return ss.loadoutNotice
      }
      openingSelection(ss) {
        return MQ(ss, this.slot)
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

    function MQ(ss, Qs) {
      if ("loadoutPerks" === Qs) {
        var fs;
        const Qs = ss.loadoutPerks;
        return (null !== (fs = Qs.find((ss => ss.loadoutPerkEquipped))) && void 0 !== fs ? fs : Qs[0]).loadoutPerkId
      }
      return DQ(ss, Qs).loadoutSlotEquippedId
    }
    const yQ = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var eQ = fs(38856),
      nQ = fs(1345);
    const NQ = {
        loadoutPrimary: `${hs}:loadoutSlotPrimary`,
        loadoutSecondary: `${hs}:loadoutSlotSecondary`,
        loadoutOffensive: `${hs}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${hs}:loadoutSlotSelfHelp`,
        loadoutArmour: `${hs}:loadoutSlotArmour`,
        loadoutPerks: `${hs}:loadoutSlotPerks`
      },
      cQ = {
        section: "right",
        aB: "bottom",
        act: "top"
      },
      GQ = (0, Ts.createContext)({
        step: null,
        targetRef: () => {}
      });

    function jQ() {
      const {
        step: ss,
        targetRef: Qs
      } = (0, Ts.useContext)(GQ);
      return (fs, Ts) => (null === ss || void 0 === ss ? void 0 : ss.kind) === fs && ss.id === Ts ? Qs : void 0
    }

    function CQ(ss, Qs) {
      const fs = Qs.loadoutTargetId;
      if ("loadoutPerks" === Qs.loadoutTargetSection) {
        const Qs = ss.loadoutPerks.find((ss => ss.loadoutPerkId === fs));
        return {
          name: Qs.loadoutPerkName,
          owned: Qs.loadoutPerkOwned,
          equipped: Qs.loadoutPerkEquipped
        }
      }
      const Ts = DQ(ss, Qs.loadoutTargetSection),
        ws = Ts.loadoutSlotOptions.find((ss => ss.loadoutOptionId === fs));
      return {
        name: ws.loadoutOptionName,
        owned: ws.loadoutOptionOwnedTier > 0,
        equipped: Ts.loadoutSlotEquippedId === fs
      }
    }

    function kQ(ss, Qs, fs, Ts) {
      const [ws, Ds] = ss(`${hs}:${Qs}`, {
        [fs]: "\x01"
      }).split("\x01");
      return (0, ks.jsxs)(ks.Fragment, {
        children: [ws, (0, ks.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Ts
        }), Ds]
      })
    }

    function hQ(ss) {
      let {
        view: Qs,
        onDismiss: fs,
        children: ws
      } = ss;
      const {
        t: Ds
      } = (0, Hs.D)(), Ks = Qs.loadout, ls = Qs.open ? Ks.loadoutWalkthrough.map((ss => ({
        target: ss,
        info: CQ(Ks, ss)
      }))).find((ss => {
        let {
          info: Qs
        } = ss;
        return !Qs.equipped
      })) : void 0;
      let Fs = null,
        vs = null;
      if (void 0 !== ls) {
        const {
          target: ss,
          info: fs
        } = ls;
        Qs.slot !== ss.loadoutTargetSection ? (Fs = {
          kind: "section",
          id: ss.loadoutTargetSection
        }, vs = kQ(Ds, "loadoutWalkthroughSection", "section", Ds(NQ[ss.loadoutTargetSection]))) : Qs.selectedId !== ss.loadoutTargetId ? (Fs = {
          kind: "aB",
          id: ss.loadoutTargetId
        }, vs = kQ(Ds, "loadoutWalkthroughPick", "name", fs.name)) : (Fs = {
          kind: "act",
          id: ss.loadoutTargetId
        }, vs = kQ(Ds, fs.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", fs.name))
      }
      const Us = null === Fs ? null : function(ss) {
          return `${ss.kind}:${ss.id}`
        }(Fs),
        [as, Bs] = (0, Ts.useState)(null),
        Os = (0, Ts.useCallback)((ss => {
          Bs((Qs => null !== ss ? {
            key: Us,
            node: ss
          } : (null === Qs || void 0 === Qs ? void 0 : Qs.key) === Us ? null : Qs))
        }), [Us]),
        As = null !== Us && (null === as || void 0 === as ? void 0 : as.key) === Us ? as.node : null;
      return (0, ks.jsxs)(GQ.Provider, {
        value: {
          step: Fs,
          targetRef: Os
        },
        children: [ws, null !== Fs && null !== As && (0, ks.jsx)(ZQ, {
          target: As,
          placement: cQ[Fs.kind],
          onDismiss: fs,
          children: vs
        }, Us)]
      })
    }

    function ZQ(ss) {
      let {
        target: Qs,
        placement: fs,
        onDismiss: ws,
        children: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Hs.D)(), ls = (0, Ts.useRef)(Qs);
      return ls.current = Qs, (0, nQ.q)("popup", ls, ws), (0, ks.jsxs)(eQ.d, {
        target: Qs,
        placement: fs,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, ks.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, ks.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: yQ,
            alt: "",
            draggable: !1
          }), (0, ks.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Ks(`${hs}:operatorName`)
          }), (0, ks.jsx)(Os.l, {
            onClick: ws,
            ariaLabel: Ks(`${hs}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, ks.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Ds
        })]
      })
    }
    const LQ = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function dQ(ss) {
      let {
        cost: Qs,
        loadout: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)();
      return Qs.loadoutCostCoins <= 0 && 0 === Qs.loadoutCostParts.length ? (0, ks.jsx)("span", {
        className: "LoadoutCost",
        children: Ts(`${hs}:loadoutFree`)
      }) : (0, ks.jsxs)("span", {
        className: "LoadoutCost",
        children: [Qs.loadoutCostCoins > 0 && (0, ks.jsx)(rs, {
          itemName: Zs,
          amount: Qs.loadoutCostCoins,
          Vl: fs.loadoutCoins
        }), Qs.loadoutCostParts.map((ss => {
          const Qs = wQ(fs, ss.loadoutPartCurrency);
          return (0, ks.jsx)(rs, {
            itemName: Qs.loadoutHeldPartItem,
            amount: ss.loadoutPartAmount,
            Vl: Qs.loadoutHeldPartAmount
          }, ss.loadoutPartCurrency)
        }))]
      })
    }
    const tQ = {
      loadoutStatFireRate: `${hs}:loadoutUnitPerMinute`,
      loadoutStatReload: `${hs}:loadoutUnitSeconds`,
      loadoutStatResupply: `${hs}:loadoutUnitSeconds`
    };

    function JQ(ss) {
      return "loadoutStatPotency" === ss.loadoutStatKind ? (0, QQ.U)(ss.loadoutStatValue) : String(ss.loadoutStatValue)
    }

    function rQ(ss) {
      var Qs;
      let {
        option: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)(), ws = fs.loadoutOptionTiers, Ds = null === (Qs = ws[0]) || void 0 === Qs ? void 0 : Qs.loadoutTierStats.map((ss => ss.loadoutStatKind));
      if (!Ds || 0 === Ds.length) return null;
      const Ks = fs.loadoutOptionOwnedTier,
        ls = (ss, Qs) => {
          var fs;
          return null === (fs = ws[ss]) || void 0 === fs ? void 0 : fs.loadoutTierStats.find((ss => ss.loadoutStatKind === Qs))
        };
      return (0, ks.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, ks.jsx)("thead", {
          children: (0, ks.jsxs)("tr", {
            children: [(0, ks.jsx)("th", {}), ws.map(((ss, Qs) => (0, ks.jsx)("th", {
              className: vs()({
                Current: Qs + 1 === Ks,
                Next: Qs === Ks
              }),
              children: Ts(`${hs}:loadoutTier`, {
                tier: (0, QQ.U)(Qs + 1)
              })
            }, Qs)))]
          })
        }), (0, ks.jsx)("tbody", {
          children: Ds.map((ss => {
            const Qs = tQ[ss];
            return (0, ks.jsxs)("tr", {
              children: [(0, ks.jsxs)("th", {
                scope: "row",
                children: [Ts(`${hs}:${ss}`), Qs && (0, ks.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Ts(Qs)
                })]
              }), ws.map(((Qs, fs) => {
                const Ts = ls(fs, ss),
                  ws = fs > 0 ? ls(fs - 1, ss) : void 0,
                  Ds = Ts && ws ? Ts.loadoutStatValue - ws.loadoutStatValue : 0,
                  Fs = LQ.has(ss) ? Ds < 0 : Ds > 0,
                  Us = fs === Ks;
                return (0, ks.jsxs)("td", {
                  className: vs()({
                    Current: fs + 1 === Ks,
                    Next: Us,
                    Gain: Fs,
                    Owned: fs < Ks
                  }),
                  children: [Us && Fs && (0, ks.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Ds < 0 ? "\u25bc" : "\u25b2"
                  }), Ts ? JQ(Ts) : "-"]
                }, fs)
              }))]
            }, ss)
          }))
        })]
      })
    }

    function uQ(ss) {
      let {
        view: Qs,
        controller: fs,
        slot: Ts,
        option: ws
      } = ss;
      const {
        t: Ds
      } = (0, Hs.D)(), Ks = Qs.loadout, ls = ws.loadoutOptionOwnedTier, Fs = ws.loadoutOptionTiers.length, vs = Ts.loadoutSlotEquippedId === ws.loadoutOptionId, Us = ls < Fs ? ws.loadoutOptionTiers[ls].loadoutTierCost : null, as = null !== Us && TQ(Ks, Us), Bs = ws.loadoutOptionId, As = jQ();
      return (0, ks.jsxs)(ks.Fragment, {
        children: [(0, ks.jsx)(pQ, {
          icon: ws.loadoutOptionIcon,
          name: ws.loadoutOptionName,
          status: 0 === ls ? Ds(`${hs}:loadoutLocked`) : Fs > 1 ? Ds(`${hs}:loadoutTier`, {
            tier: (0, QQ.U)(ls)
          }) : null,
          locked: 0 === ls,
          equipped: vs
        }), (0, ks.jsx)("p", {
          className: "BoardDescription",
          children: ws.loadoutOptionDescription
        }), (0, ks.jsx)(rQ, {
          option: ws
        }), (0, ks.jsxs)("div", {
          ref: As("act", Bs),
          className: "BoardActions",
          children: [null !== Us && (0, ks.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ks.jsx)(dQ, {
              cost: Us,
              loadout: Ks
            }), (0, ks.jsx)(Os.o, {
              disabled: !as || Qs.pending,
              onClick: () => {
                fs.act(0 === ls ? "loadoutUnlock" : "loadoutUpgrade", Bs)
              },
              children: 0 === ls ? Ds(`${hs}:loadoutUnlock`) : Ds(`${hs}:loadoutUpgrade`, {
                tier: (0, QQ.U)(ls + 1)
              })
            })]
          }), null === Us && Fs > 1 && (0, ks.jsx)("span", {
            className: "BoardHint",
            children: Ds(`${hs}:loadoutMaxed`)
          }), ls > 0 && !vs && (0, ks.jsx)(Os.h, {
            disabled: Qs.pending,
            onClick: () => {
              fs.act("loadoutEquip", Bs)
            },
            children: Ds(`${hs}:loadoutEquip`)
          })]
        })]
      })
    }

    function IQ(ss) {
      let {
        view: Qs,
        controller: fs,
        perk: Ts
      } = ss;
      const {
        t: ws
      } = (0, Hs.D)(), Ds = Qs.loadout, Ks = KQ(Ds), ls = Ts.loadoutPerkId, Fs = jQ();
      return (0, ks.jsxs)(ks.Fragment, {
        children: [(0, ks.jsx)(pQ, {
          icon: Ts.loadoutPerkIcon,
          name: Ts.loadoutPerkName,
          status: Ts.loadoutPerkOwned ? null : ws(`${hs}:loadoutLocked`),
          locked: !Ts.loadoutPerkOwned,
          equipped: Ts.loadoutPerkEquipped
        }), (0, ks.jsx)("p", {
          className: "BoardDescription",
          children: Ts.loadoutPerkDescription
        }), (0, ks.jsxs)("div", {
          ref: Fs("act", ls),
          className: "BoardActions",
          children: [!Ts.loadoutPerkOwned && (0, ks.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, ks.jsx)(dQ, {
              cost: Ts.loadoutPerkCost,
              loadout: Ds
            }), (0, ks.jsx)(Os.o, {
              disabled: !TQ(Ds, Ts.loadoutPerkCost) || Qs.pending,
              onClick: () => {
                fs.act("loadoutUnlock", ls)
              },
              children: ws(`${hs}:loadoutUnlock`)
            })]
          }), Ts.loadoutPerkOwned && !Ts.loadoutPerkEquipped && (0, ks.jsx)(Os.h, {
            disabled: Ks || Qs.pending,
            onClick: () => {
              fs.act("loadoutEquip", ls)
            },
            children: ws(`${hs}:loadoutEquip`)
          }), Ts.loadoutPerkOwned && !Ts.loadoutPerkEquipped && Ks && (0, ks.jsx)("span", {
            className: "BoardHint",
            children: ws(`${hs}:loadoutSocketsFullHint`)
          }), Ts.loadoutPerkEquipped && (0, ks.jsx)(Os.P, {
            disabled: Qs.pending,
            onClick: () => {
              fs.act("loadoutUnequip", ls)
            },
            children: ws(`${hs}:loadoutUnequip`)
          })]
        })]
      })
    }

    function pQ(ss) {
      let {
        icon: Qs,
        name: fs,
        status: Ts,
        locked: ws,
        equipped: Ds
      } = ss;
      const {
        t: Ks
      } = (0, Hs.D)();
      return (0, ks.jsxs)(xs, {
        icon: (0, ks.jsx)(ds, {
          itemName: Qs
        }),
        name: fs,
        children: [null !== Ts && (0, ks.jsx)("span", {
          className: vs()("LoadoutStatusText", {
            Locked: ws
          }),
          children: Ts
        }), Ds && (0, ks.jsx)("span", {
          className: "BoardBadge",
          children: Ks(`${hs}:loadoutEquippedBadge`)
        })]
      })
    }

    function xQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const Ts = Qs.loadout;
      if ("loadoutPerks" === Qs.slot) {
        const ss = Ts.loadoutPerks.find((ss => ss.loadoutPerkId === Qs.selectedId));
        return (0, ks.jsx)("section", {
          className: "BoardDetail",
          children: ss && (0, ks.jsx)(IQ, {
            view: Qs,
            controller: fs,
            perk: ss
          })
        })
      }
      const ws = DQ(Ts, Qs.slot),
        Ds = ws.loadoutSlotOptions.find((ss => ss.loadoutOptionId === Qs.selectedId));
      return (0, ks.jsx)("section", {
        className: "BoardDetail",
        children: Ds && (0, ks.jsx)(uQ, {
          view: Qs,
          controller: fs,
          slot: ws,
          option: Ds
        })
      })
    }

    function qQ(ss) {
      let {
        owned: Qs,
        total: fs
      } = ss;
      return fs <= 1 ? null : (0, ks.jsx)("span", {
        className: "LoadoutPips",
        children: Array.from({
          length: fs
        }, ((ss, fs) => (0, ks.jsx)("span", {
          className: vs()("LoadoutPip", {
            Filled: fs < Qs
          })
        }, fs)))
      })
    }

    function mQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)(), ws = Qs.loadout, Ds = jQ();
      return (0, ks.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Ts(`${hs}:loadoutKit`),
        children: [ws.loadoutSlots.map((ss => {
          const ws = ss.loadoutSlotOptions.find((Qs => Qs.loadoutOptionId === ss.loadoutSlotEquippedId));
          return (0, ks.jsxs)("button", {
            ref: Ds("section", ss.loadoutSlotKind),
            type: "button",
            className: vs()("LoadoutKitSlot", {
              Selected: Qs.slot === ss.loadoutSlotKind
            }),
            onClick: () => {
              fs.selectSlot(ss.loadoutSlotKind)
            },
            children: [(0, ks.jsx)("span", {
              className: "LoadoutKitIcon",
              children: ws && (0, ks.jsx)(ds, {
                itemName: ws.loadoutOptionIcon
              })
            }), (0, ks.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, ks.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, ks.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Ts(NQ[ss.loadoutSlotKind])
                }), ws && (0, ks.jsx)(qQ, {
                  owned: ws.loadoutOptionOwnedTier,
                  total: ws.loadoutOptionTiers.length
                })]
              }), (0, ks.jsx)("span", {
                className: "LoadoutKitName",
                children: null === ws || void 0 === ws ? void 0 : ws.loadoutOptionName
              })]
            })]
          }, ss.loadoutSlotKind)
        })), (0, ks.jsx)(iQ, {
          view: Qs,
          controller: fs
        })]
      })
    }

    function iQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const {
        t: Ts
      } = (0, Hs.D)(), ws = Qs.loadout, Ds = ws.loadoutPerks.filter((ss => ss.loadoutPerkEquipped)), Ks = jQ();
      return (0, ks.jsxs)("button", {
        ref: Ks("section", "loadoutPerks"),
        type: "button",
        className: vs()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Qs.slot
        }),
        onClick: () => {
          fs.selectSlot("loadoutPerks")
        },
        children: [(0, ks.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, ks.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Ts(NQ.loadoutPerks)
          }), (0, ks.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Ts(`${hs}:loadoutPerkCount`, {
              equipped: String(Ds.length),
              max: String(ws.loadoutMaxPerks)
            })
          })]
        }), (0, ks.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: ws.loadoutMaxPerks
          }, ((ss, Qs) => {
            const fs = Ds[Qs];
            return (0, ks.jsxs)("span", {
              className: vs()("LoadoutSocket", {
                Filled: fs,
                Empty: !fs
              }),
              children: [(0, ks.jsx)("span", {
                className: "LoadoutSocketWell",
                children: fs && (0, ks.jsx)(ds, {
                  itemName: fs.loadoutPerkIcon
                })
              }), (0, ks.jsx)("span", {
                className: "LoadoutSocketName",
                children: fs ? fs.loadoutPerkName : Ts(`${hs}:loadoutPerkSocketEmpty`)
              })]
            }, Qs)
          }))
        })]
      })
    }

    function VQ(ss) {
      let {
        icon: Qs,
        name: fs,
        selected: Ts,
        equipped: ws,
        locked: Ds,
        ownedTier: Ks,
        tiers: ls,
        buttonRef: Fs,
        onSelect: vs
      } = ss;
      const {
        t: Us
      } = (0, Hs.D)();
      return (0, ks.jsxs)(ps, {
        icon: (0, ks.jsx)(ds, {
          itemName: Qs
        }),
        name: fs,
        selected: Ts,
        locked: Ds,
        buttonRef: Fs,
        onSelect: vs,
        children: [ws && (0, ks.jsx)("span", {
          className: "BoardBadge",
          children: Us(`${hs}:loadoutEquippedBadge`)
        }), Ds && (0, ks.jsx)("span", {
          className: "BoardBadge Muted",
          children: Us(`${hs}:loadoutLocked`)
        }), !Ds && (0, ks.jsx)(qQ, {
          owned: Ks,
          total: ls
        })]
      })
    }

    function EQ(ss) {
      let {
        view: Qs,
        controller: fs
      } = ss;
      const Ts = Qs.loadout,
        ws = jQ();
      if ("loadoutPerks" === Qs.slot) return (0, ks.jsx)("div", {
        className: "BoardTiles",
        children: Ts.loadoutPerks.map((ss => (0, ks.jsx)(VQ, {
          icon: ss.loadoutPerkIcon,
          name: ss.loadoutPerkName,
          selected: Qs.selectedId === ss.loadoutPerkId,
          equipped: ss.loadoutPerkEquipped,
          locked: !ss.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: ws("aB", ss.loadoutPerkId),
          onSelect: () => {
            fs.select(ss.loadoutPerkId)
          }
        }, ss.loadoutPerkId)))
      });
      const Ds = DQ(Ts, Qs.slot);
      return (0, ks.jsx)("div", {
        className: "BoardTiles",
        children: Ds.loadoutSlotOptions.map((ss => (0, ks.jsx)(VQ, {
          icon: ss.loadoutOptionIcon,
          name: ss.loadoutOptionName,
          selected: Qs.selectedId === ss.loadoutOptionId,
          equipped: Ds.loadoutSlotEquippedId === ss.loadoutOptionId,
          locked: 0 === ss.loadoutOptionOwnedTier,
          ownedTier: ss.loadoutOptionOwnedTier,
          tiers: ss.loadoutOptionTiers.length,
          buttonRef: ws("aB", ss.loadoutOptionId),
          onSelect: () => {
            fs.select(ss.loadoutOptionId)
          }
        }, ss.loadoutOptionId)))
      })
    }

    function zQ(ss) {
      let {
        loadout: Qs
      } = ss;
      return (0, ks.jsx)(qs, {
        coins: Qs.loadoutCoins,
        children: Qs.loadoutHeldParts.filter((ss => ss.loadoutHeldPartAmount > 0)).map((ss => (0, ks.jsx)(rs, {
          itemName: ss.loadoutHeldPartItem,
          amount: ss.loadoutHeldPartAmount
        }, ss.loadoutHeldPartCurrency)))
      })
    }

    function YQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Us.i)(OQ, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, Hs.D)();
      if (null === fs.loadout) return null;
      const ws = fs.notice;
      return (0, ks.jsx)(hQ, {
        view: fs,
        onDismiss: Qs.dismiss,
        children: (0, ks.jsxs)(Ls, {
          open: fs.open,
          onDismiss: Qs.dismiss,
          title: Ts(`${hs}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, ks.jsx)(zQ, {
            loadout: fs.loadout
          }),
          statusRefused: null === ws || void 0 === ws ? void 0 : ws.loadoutNoticeRefused,
          status: (0, ks.jsxs)(ks.Fragment, {
            children: [(0, ks.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Ts(`${hs}:loadoutRadioBadge`)
            }), null !== ws && Ts(`${hs}:${ws.loadoutNoticeKey}`, {
              name: ws.loadoutNoticeName,
              tier: (0, QQ.U)(ws.loadoutNoticeTier),
              max: String(fs.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, ks.jsx)(mQ, {
            view: fs,
            controller: Qs
          }), (0, ks.jsx)(EQ, {
            view: fs,
            controller: Qs
          }), (0, ks.jsx)(xQ, {
            view: fs,
            controller: Qs
          })]
        })
      })
    }

    function gQ(ss, Qs, fs) {
      const Ts = ss.locatorEntries.find((ss => ss.locatorEntryId === fs));
      if (!Ts) return null;
      const ws = Ts.locatorEntryName;
      if ("locatorDisarm" === Qs) return Ts.locatorEntryArmed ? {
        board: bQ(ss, null),
        notice: WQ("locatorNoticeDisarmed", ws)
      } : null;
      if ("locatorArm" === Qs) return Ts.locatorEntryOwned && !Ts.locatorEntryArmed ? {
        board: bQ(ss, fs),
        notice: WQ("locatorNoticeArmed", ws)
      } : null;
      if (Ts.locatorEntryOwned || ss.locatorCoins < Ts.locatorEntryPrice) return null;
      const Ds = bQ({
        ...ss,
        locatorCoins: ss.locatorCoins - Ts.locatorEntryPrice
      }, fs);
      return {
        board: {
          ...Ds,
          locatorEntries: Ds.locatorEntries.map((ss => ss.locatorEntryId === fs ? {
            ...ss,
            locatorEntryOwned: !0
          } : ss))
        },
        notice: WQ("locatorNoticeBought", ws)
      }
    }

    function bQ(ss, Qs) {
      return {
        ...ss,
        locatorEntries: ss.locatorEntries.map((ss => {
          const fs = ss.locatorEntryId === Qs;
          return ss.locatorEntryArmed === fs ? ss : {
            ...ss,
            locatorEntryArmed: fs
          }
        }))
      }
    }

    function WQ(ss, Qs) {
      return {
        locatorNoticeKey: ss,
        locatorNoticeRefused: !1,
        locatorNoticeName: Qs
      }
    }
    const XQ = "containmentLocatorView";
    class RQ extends fQ {
      constructor(ss, Qs, fs, Ts) {
        super(ss, Qs, fs, Ts, "locator", gQ), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ss) {
        return ss.locatorMessageOpens
      }
      messageNotice(ss) {
        return ss.locatorNotice
      }
      openingSelection(ss) {
        var Qs;
        const fs = ss.locatorEntries;
        return (null !== (Qs = fs.find((ss => ss.locatorEntryArmed))) && void 0 !== Qs ? Qs : fs[0]).locatorEntryId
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
    const PQ = {
        locatorContained: `${hs}:locatorFlavourContained`,
        locatorEncountered: `${hs}:locatorFlavourEncountered`,
        locatorUnseen: `${hs}:locatorFlavourUnseen`
      },
      oQ = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${hs}:locatorAttunedNormal`,
        codexHardOnly: `${hs}:locatorAttunedHard`
      };

    function SQ() {
      return (0, ks.jsx)(ks.Fragment, {
        children: Array.from({
          length: 5
        }, ((ss, Qs) => (0, ks.jsx)("span", {
          className: "LocatorFly",
          children: (0, ks.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Qs)))
      })
    }

    function sf(ss) {
      let {
        entry: Qs
      } = ss;
      const {
        t: fs
      } = (0, Hs.D)();
      return Qs.locatorEntryArmed ? (0, ks.jsx)("span", {
        className: "BoardBadge Armed",
        children: fs(`${hs}:locatorArmedBadge`)
      }) : Qs.locatorEntryOwned ? (0, ks.jsx)("span", {
        className: "BoardBadge",
        children: fs(`${hs}:locatorOwnedBadge`)
      }) : null
    }

    function Qf(ss) {
      let {
        entry: Qs,
        coins: fs,
        inTile: Ts = !1
      } = ss;
      return (0, ks.jsx)(rs, {
        itemName: Zs,
        amount: Qs.locatorEntryPrice,
        Vl: fs,
        inTile: Ts
      })
    }

    function ff(ss) {
      let {
        view: Qs,
        controller: fs,
        entry: Ts
      } = ss;
      const {
        t: ws
      } = (0, Hs.D)(), Ds = Ts.locatorEntryId, Ks = Qs.locators.locatorEntries.find((ss => ss.locatorEntryArmed && ss !== Ts));
      return (0, ks.jsxs)("div", {
        className: "BoardActions",
        children: [Ts.locatorEntryArmed && (0, ks.jsx)(Os.P, {
          disabled: Qs.pending,
          onClick: () => {
            fs.act("locatorDisarm", Ds)
          },
          children: ws(`${hs}:locatorDisarm`)
        }), Ts.locatorEntryOwned && !Ts.locatorEntryArmed && (0, ks.jsx)(Os.h, {
          disabled: Qs.pending,
          onClick: () => {
            fs.act("locatorArm", Ds)
          },
          children: ws(`${hs}:locatorArm`)
        }), !Ts.locatorEntryOwned && (0, ks.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, ks.jsx)(Qf, {
            entry: Ts,
            coins: Qs.locators.locatorCoins
          }), (0, ks.jsx)(Os.o, {
            disabled: Qs.locators.locatorCoins < Ts.locatorEntryPrice || Qs.pending,
            onClick: () => {
              fs.act("locatorBuy", Ds)
            },
            children: ws(`${hs}:locatorBuy`)
          })]
        }), Ks && !Ts.locatorEntryArmed && (0, ks.jsx)("span", {
          className: "BoardHint",
          children: ws(`${hs}:locatorReplacesHint`, {
            name: Ks.locatorEntryName
          })
        })]
      })
    }

    function Tf(ss) {
      let {
        entry: Qs
      } = ss;
      return "locatorUnseen" === Qs.locatorEntryStanding ? (0, ks.jsx)(ds, {
        itemName: "Compass"
      }) : (0, ks.jsx)(ts, {
        anomalyId: Qs.locatorEntryId,
        caught: "locatorContained" === Qs.locatorEntryStanding
      })
    }

    function wf(ss) {
      let {
        view: Qs,
        controller: fs,
        entry: Ts
      } = ss;
      const {
        t: ws
      } = (0, Hs.D)(), Ds = oQ[Ts.locatorEntryDifficulty];
      return (0, ks.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, ks.jsxs)("div", {
          className: vs()("LocatorLabel", {
            Armed: Ts.locatorEntryArmed
          }),
          children: [(0, ks.jsx)(xs, {
            icon: (0, ks.jsx)(Tf, {
              entry: Ts
            }),
            name: ws(`${hs}:locatorName`, {
              name: Ts.locatorEntryName
            }),
            children: (0, ks.jsx)(sf, {
              entry: Ts
            })
          }), (0, ks.jsx)("p", {
            className: "BoardDescription",
            children: ws(Ts.locatorEntryArmed ? `${hs}:locatorFlavourArmed` : PQ[Ts.locatorEntryStanding])
          }), null !== Ds && (0, ks.jsx)("p", {
            className: "LocatorAttuned",
            children: ws(Ds)
          }), (0, ks.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: ws(`${hs}:locatorUsage`)
          })]
        }), (0, ks.jsx)(ff, {
          view: Qs,
          controller: fs,
          entry: Ts
        })]
      })
    }

    function Df(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Us.i)(XQ, Qs.getSnapshot()),
        {
          t: Ts
        } = (0, Hs.D)(),
        ws = fs.locators;
      if (null === ws) return null;
      const Ds = ws.locatorEntries.find((ss => ss.locatorEntryId === fs.selectedId)),
        Ks = fs.notice;
      return (0, ks.jsxs)(Ls, {
        open: fs.open,
        onDismiss: Qs.dismiss,
        title: Ts(`${hs}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, ks.jsx)(SQ, {}),
        headerExtra: (0, ks.jsx)(qs, {
          coins: ws.locatorCoins
        }),
        statusRefused: null === Ks || void 0 === Ks ? void 0 : Ks.locatorNoticeRefused,
        status: (0, ks.jsxs)(ks.Fragment, {
          children: [(0, ks.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Ts(`${hs}:locatorKeeperName`)
          }), null !== Ks && Ts(`${hs}:${Ks.locatorNoticeKey}`, {
            name: Ks.locatorNoticeName
          })]
        }),
        children: [(0, ks.jsx)("div", {
          className: "BoardTiles",
          children: ws.locatorEntries.map((ss => (0, ks.jsxs)(ps, {
            icon: (0, ks.jsx)(Tf, {
              entry: ss
            }),
            name: ss.locatorEntryName,
            selected: ss === Ds,
            locked: !1,
            className: vs()("LocatorTag", {
              Armed: ss.locatorEntryArmed
            }),
            onSelect: () => {
              Qs.select(ss.locatorEntryId)
            },
            children: [(0, ks.jsx)(sf, {
              entry: ss
            }), !ss.locatorEntryOwned && (0, ks.jsx)(Qf, {
              entry: ss,
              coins: ws.locatorCoins,
              inTile: !0
            })]
          }, ss.locatorEntryId)))
        }), (0, ks.jsx)(wf, {
          view: fs,
          controller: Qs,
          entry: Ds
        })]
      })
    }

    function Kf(ss) {
      let {
        loadout: Qs,
        codex: fs,
        locator: Ts
      } = ss;
      return (0, ks.jsxs)(ks.Fragment, {
        children: [(0, ks.jsx)(YQ, {
          controller: Qs
        }), (0, ks.jsx)(sQ, {
          controller: fs
        }), (0, ks.jsx)(Df, {
          controller: Ts
        })]
      })
    }
    var lf = fs(40593);
    class Ff {
      constructor(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.sendCommand = ss, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new lf.b({
          spacingMs: 0,
          now: Qs
        }), this.budget.subscribe((() => {
          this.notify()
        }))
      }
      isPending() {
        return this.awaitingReply || this.budget.isPacing()
      }
      send(ss, Qs) {
        return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
          this.replyTimer = null, this.awaitingReply = !1, Qs(), this.notify()
        }), 8e3), this.budget.start(), this.sendCommand(ss), !0)
      }
      onReply() {
        this.awaitingReply = !1, this.clearReplyTimer()
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
      dispose() {
        this.clearReplyTimer(), this.budget.dispose(), this.listeners.clear()
      }
      clearReplyTimer() {
        null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null)
      }
      notify() {
        for (const ss of this.listeners) ss()
      }
    }
    var vf = fs(40587);
    const Uf = new Map([
      ["npc_general", yQ],
      ["npc_tentacle_guy", vf]
    ]);

    function Hf(ss) {
      const Qs = Uf.get(ss);
      if (void 0 === Qs) return null;
      const fs = document.createElement("img");
      return fs.src = Qs, fs.alt = "", fs.draggable = !1, fs.style.imageRendering = "pixelated", fs
    }
    const af = function() {
      let ss, Qs = !1,
        fs = null,
        Fs = null;
      const vs = [],
        Us = ss => {
          for (const Qs of vs) Qs !== ss && Qs.close();
          (0, ls.y)()
        },
        Hs = ss => {
          ss && (0, ls.o)()
        },
        as = new Ff((Qs => {
          ss.sendCommand(Qs)
        })),
        Bs = new AQ((ss => {
          Ks.k.oU(OQ, ss, !0)
        }), Us, Hs, as),
        Os = new Vs((ss => {
          Ks.k.oU(is, ss, !0)
        }), Us, Hs),
        As = new RQ((ss => {
          Ks.k.oU(XQ, ss, !0)
        }), Us, Hs, as);
      vs.push(Bs, Os, As);
      return {
        onCreate: Qs => {
          ss = Qs, fs = (0, ls.L)(null, {
            content: (0, Ts.createElement)(Kf, {
              loadout: Bs,
              codex: Os,
              locator: As
            }),
            onClose: () => {
              for (const ss of vs) ss.close()
            }
          }), Fs = (0, Ds.c)(Hf)
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          "containmentLoadout" === ss ? Bs.GH(Qs) : "containmentLoadoutClose" === ss ? Bs.isOpen() && (Bs.close(), (0, ls.k)()) : "containmentCodex" === ss ? Os.GH(Qs) : "containmentLocator" === ss && As.GH(Qs)
        },
        kH: () => {
          Qs || ws.d.get("loadingOverlayVisible") || (Qs = !0, ss.sendCommand("containmentEntered"))
        },
        onClose: () => {
          var ss, Qs;
          null === (ss = fs) || void 0 === ss || ss(), fs = null, null === (Qs = Fs) || void 0 === Qs || Qs(), Fs = null;
          for (const fs of vs) fs.dispose();
          as.dispose()
        }
      }
    }
  },
  38862: (ss, Qs, fs) => {
    fs.d(Qs, {
      A: () => xs,
      B: () => qs,
      D: () => ms,
      H: () => ps,
      J: () => is,
      e: () => Fs,
      g: () => ds,
      j: () => ls,
      m: () => Is,
      o: () => Zs,
      q: () => Gs,
      u: () => us,
      v: () => rs,
      z: () => hs
    });
    var Ts = fs(34);
    const ws = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Ds = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ks = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ls = Ds.filter((ss => "docsButton" !== ss)),
      Fs = Ks.filter((ss => "aiHelperButton" !== ss)),
      vs = "codeEditorTutorials",
      Us = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Hs = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let as = null,
      Bs = null;
    const Os = new Set,
      As = new Set;
    let Ms = null;
    const ys = new Set,
      es = new Set;

    function ns() {
      es.forEach((ss => {
        ss()
      }))
    }

    function Ns() {
      if (!as) {
        const ss = Ts.k.getItem(vs);
        as = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ss && null !== ss ? ss : {}
        }
      }
      return as
    }

    function cs(ss) {
      const Qs = Ns();
      Qs[ss] || (as = {
        ...Qs,
        [ss]: !0
      }, Ts.k.setItem(vs, as))
    }

    function Gs(ss) {
      return "docsOverview" === ss ? Ds : "aiHelperOverview" === ss ? Ks : Bs ? ws[Bs] : []
    }

    function Cs(ss) {
      return ("worldCodeButton" !== ss || !Ns().worldCodeIntroShown) && !ys.has(ss)
    }

    function ks(ss) {
      var Qs;
      return (null === (Qs = Ms) || void 0 === Qs ? void 0 : Qs.name) === ss ? Ms.stepsDone : Os
    }

    function hs(ss, Qs) {
      if (! function(ss) {
          return Ms ? Ms.name === ss : "welcome" === ss
        }(ss) || !Cs(Qs) || ks(ss).has(Qs)) return !1;
      if (Ms) return !0;
      const fs = Us[Qs];
      return fs ? !Ns()[fs] || As.has(Qs) : !Ns()[Hs[ss]]
    }

    function Zs(ss) {
      var Qs;
      return null !== (Qs = Gs(ss).find((Qs => hs(ss, Qs)))) && void 0 !== Qs ? Qs : null
    }

    function Ls(ss) {
      var Qs;
      cs(Hs[ss]), (null === (Qs = Ms) || void 0 === Qs ? void 0 : Qs.name) === ss && (Ms = null)
    }

    function ds(ss) {
      const Qs = (Ms ? [Ms.name] : ["welcome", "docsOverview"]).find((Qs => Zs(Qs) === ss));
      if (!Qs) return;
      ks(Qs).add(ss);
      const fs = Us[ss];
      fs && (cs(fs), Ms || As.add(ss)), null === Zs(Qs) && Ls(Qs), ns()
    }

    function ts(ss, Qs) {
      const fs = Gs(ss),
        Ts = ks(ss);
      for (let ws = fs.indexOf(Qs) - 1; ws >= 0; ws--)
        if (Ts.has(fs[ws]) && Cs(fs[ws])) return fs[ws];
      return null
    }

    function rs(ss, Qs) {
      return null !== ts(ss, Qs)
    }

    function us(ss, Qs) {
      const fs = ts(ss, Qs);
      fs && (ks(ss).delete(fs), ns())
    }

    function Is(ss) {
      Ls(ss), "welcome" === ss && Gs("welcome").forEach((ss => {
        const Qs = Us[ss];
        Qs && cs(Qs)
      })), ns()
    }

    function ps(ss) {
      Ms = {
        name: ss,
        stepsDone: new Set
      }, ns()
    }

    function xs() {
      (Ms || 0 !== Os.size || 0 !== As.size) && (Ms = null, Os.clear(), As.clear(), ns())
    }

    function qs(ss, Qs) {
      const fs = Qs ? ss : Bs === ss ? null : Bs;
      fs !== Bs && (Bs = fs, ns())
    }

    function ms(ss, Qs) {
      ys.has(ss) === Qs && (Qs ? ys.delete(ss) : ys.add(ss), ns())
    }

    function is(ss) {
      return es.add(ss), () => {
        es.delete(ss)
      }
    }
  },
  41386: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  41390: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  41393: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  41395: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  41402: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  41405: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  41408: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  41411: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  41414: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  41419: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  41422: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  41429: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  41433: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  41436: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  41438: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  41445: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  41450: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  41457: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  41459: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  41463: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  41467: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  41471: (ss, Qs, fs) => {
    ss.exports = fs.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  40587: ss => {
    ss.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);