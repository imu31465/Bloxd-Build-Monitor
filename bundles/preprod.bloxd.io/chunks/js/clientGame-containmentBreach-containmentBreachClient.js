export const id = 17;
export const ids = [17];
export const modules = {
  66449: (kk, ek, Ck) => {
    var Xk = {
      "./breach-zero-uncaught.webp": 66458,
      "./breach-zero.webp": 66464,
      "./brood-father-uncaught.webp": 66472,
      "./brood-father.webp": 66480,
      "./carousel-uncaught.webp": 66489,
      "./carousel.webp": 66498,
      "./deadlock-uncaught.webp": 66507,
      "./deadlock.webp": 66510,
      "./doom-warlord-uncaught.webp": 66512,
      "./doom-warlord.webp": 66514,
      "./frost-revenant-uncaught.webp": 66517,
      "./frost-revenant.webp": 66523,
      "./hollow-choir-uncaught.webp": 66531,
      "./hollow-choir.webp": 66533,
      "./magma-warden-uncaught.webp": 66537,
      "./magma-warden.webp": 66545,
      "./patient-zero-uncaught.webp": 66550,
      "./patient-zero.webp": 66558,
      "./siege-engine-uncaught.webp": 66562,
      "./siege-engine.webp": 66565,
      "./warp-stalker-uncaught.webp": 66573,
      "./warp-stalker.webp": 66580
    };

    function Sk(kk) {
      var ek = Tk(kk);
      return Ck(ek)
    }

    function Tk(kk) {
      if (!Ck.o(Xk, kk)) {
        var ek = new Error("Cannot find module '" + kk + "'");
        throw ek.code = "MODULE_NOT_FOUND", ek
      }
      return Xk[kk]
    }
    Sk.keys = function() {
      return Object.keys(Xk)
    }, Sk.resolve = Tk, kk.exports = Sk, Sk.id = 66449
  },
  40147: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1402);

    function wk(kk) {
      let {
        owned: ek,
        total: Ck
      } = kk;
      return Ck <= 1 ? null : (0, Tk.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Ck
        }, ((kk, Ck) => (0, Tk.jsx)("span", {
          className: Sk()("TierPip", {
            Filled: Ck < ek
          })
        }, Ck)))
      })
    }
  },
  39864: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => pk,
      f: () => Rk,
      h: () => lk,
      j: () => Qk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(62),
      wk = Ck(83),
      ik = Ck(1893),
      Gk = Ck(2007),
      Vk = Ck(1884),
      Yk = Ck(1596),
      dk = Ck(1510),
      uk = Ck(39870),
      Kk = Ck(1402);

    function Qk(kk) {
      const [ek, Ck] = (0, Tk.useState)((() => (0, uk.k)(kk)));
      return (0, Tk.useEffect)((() => (Ck((0, uk.k)(kk)), (0, uk.G)((() => {
        Ck((0, uk.k)(kk))
      })))), [kk]), ek
    }

    function Jk(kk, ek) {
      "function" === typeof kk ? kk(ek) : kk && (kk.current = ek)
    }

    function Pk(kk) {
      let {
        tutorial: ek,
        step: Ck,
        enabled: Xk = !0
      } = kk;
      const Sk = Qk(ek);
      return Xk && Sk === Ck
    }

    function xk(kk, ek) {
      const Ck = (0, uk.l)(kk),
        Xk = Ck.indexOf(ek);
      return !Ck.slice(Xk + 1).some((ek => (0, uk.r)(kk, ek)))
    }

    function ck(kk, ek, Ck, Xk) {
      let {
        tutorial: Sk,
        step: Tk,
        waitForClick: wk = !1,
        onPrevious: ik
      } = kk;
      const Gk = ek && (0, uk.q)(Sk, Tk),
        Vk = ek && !xk(Sk, Tk),
        dk = wk ? Xk : Ck;
      let Kk = null;
      Gk ? Kk = () => {
        null === ik || void 0 === ik || ik(), (0, uk.p)(Sk, Tk)
      } : Vk && (Kk = () => {
        (0, uk.h)(Sk)
      }), (0, Yk.n)("popup", null !== dk && void 0 !== dk ? dk : Ck, Kk, ek && null !== dk, null, Gk ? void 0 : "controller:menusSkipTutorial")
    }

    function Ak(kk) {
      let {
        tutorial: ek,
        step: Ck,
        text: Xk,
        waitForClick: Sk = !1,
        onPrevious: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)(), ik = xk(ek, Ck);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialStepText",
          children: Xk
        }), (0, Kk.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, uk.q)(ek, Ck) && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Tk || void 0 === Tk || Tk(), (0, uk.p)(ek, Ck)
            },
            children: wk("tutorial:back")
          }), !Sk && (0, Kk.jsx)(Gk.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.f)(Ck)
            },
            padDefaultFocus: !0,
            children: wk(ik ? "tutorial:done" : "tutorial:next")
          }), !ik && (0, Kk.jsx)(Gk.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, uk.h)(ek)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const yk = 6;

    function Uk(kk) {
      let {
        rect: ek,
        margin: Ck
      } = kk;
      const Xk = Math.max(0, ek.top - Ck),
        Sk = ek.bottom + Ck,
        Tk = Math.max(0, ek.left - Ck),
        wk = ek.right + Ck;
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Sk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: 0,
            width: Tk,
            height: Sk - Xk
          }
        }), (0, Kk.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xk,
            left: wk,
            right: 0,
            height: Sk - Xk
          }
        })]
      })
    }

    function Rk(kk) {
      let {
        target: ek,
        placement: Ck,
        boxRef: Xk,
        className: Gk,
        spotlight: Yk = !0,
        spotlightMargin: dk = yk,
        children: uk
      } = kk;
      const {
        getArrowProps: Qk,
        getTooltipProps: Jk,
        setTooltipRef: Pk,
        setTriggerRef: xk,
        update: ck
      } = (0, ik.b)({
        placement: Ck,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, dk]
      });
      (0, Tk.useLayoutEffect)((() => {
        xk(ek)
      }), [ek, xk]);
      const Ak = function(kk, ek) {
        const [Ck, Xk] = (0, Tk.useState)(null);
        return (0, Tk.useEffect)((() => {
          if (!ek || !kk) return void Xk(null);
          let Ck = 0,
            Sk = null;
          const Tk = () => {
            const ek = kk.getBoundingClientRect();
            Sk && ek.left === Sk.left && ek.top === Sk.top && ek.width === Sk.width && ek.height === Sk.height || (Sk = ek, Xk(ek)), Ck = requestAnimationFrame(Tk)
          };
          return Tk(), () => {
            cancelAnimationFrame(Ck)
          }
        }), [kk, ek]), Ck
      }(ek, Yk);
      (0, Tk.useEffect)((() => {
        null === ck || void 0 === ck || ck()
      }), [Ak, ck]), (0, Tk.useEffect)((() => {
        if (Yk || !ek || !ck) return;
        const kk = new ResizeObserver((() => {
          ck()
        }));
        return kk.observe(ek), ek.parentElement && kk.observe(ek.parentElement), () => {
          kk.disconnect()
        }
      }), [ek, Yk, ck]), (0, Tk.useEffect)((() => {
        Yk && (null === ek || void 0 === ek || ek.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ek, Yk]);
      const Rk = (0, Tk.useCallback)((kk => {
        Pk(kk), Xk && (Xk.current = kk)
      }), [Pk, Xk]);
      return (0, wk.createPortal)((0, Kk.jsxs)(Kk.Fragment, {
        children: [Ak && (0, Kk.jsx)(Uk, {
          rect: Ak,
          margin: dk
        }), (0, Kk.jsxs)("div", {
          ref: Rk,
          ...Jk({
            className: Sk()("tooltip-container SmallTextLight TutorialStep", Gk)
          }),
          children: [uk, (0, Kk.jsx)("div", {
            ...Qk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Vk.n)())
    }
    const lk = (0, Tk.forwardRef)((function(kk, ek) {
      let {
        placement: Ck = "right",
        children: Xk,
        ...Sk
      } = kk;
      const wk = Pk(Sk),
        ik = (0, Tk.useRef)(null),
        Gk = (0, Tk.useRef)(null);
      ck(Sk, wk, ik, Gk);
      const [Vk, Yk] = (0, Tk.useState)(null), dk = Xk.ref, uk = (0, Tk.useCallback)((kk => {
        Gk.current = kk, Yk(kk), Jk(ek, kk), Jk(dk, kk)
      }), [ek, dk]);
      return (0, Kk.jsxs)(Kk.Fragment, {
        children: [(0, Tk.cloneElement)(Xk, {
          ref: uk
        }), wk && (0, Kk.jsx)(Rk, {
          target: Vk,
          placement: Ck,
          boxRef: ik,
          children: (0, Kk.jsx)(Ak, {
            ...Sk
          })
        })]
      })
    }));

    function pk(kk) {
      const ek = Pk(kk),
        Ck = (0, Tk.useRef)(null);
      return ck(kk, ek, Ck, null), ek ? (0, wk.createPortal)((0, Kk.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Kk.jsx)("div", {
          ref: Ck,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Kk.jsx)(Ak, {
            ...kk
          })
        })
      }), (0, Vk.n)()) : null
    }
  },
  66584: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Xk
    });
    class Xk {
      constructor(kk, ek, Ck) {
        this.Xd = kk, this.beforeOpen = ek, this.afterClose = Ck, this.open = !1, this.pK = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.pK && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(kk) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(kk)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.pK = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.pK || (this.snapshot = this.buildSnapshot(), this.Xd(this.snapshot))
      }
    }
  },
  66443: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => YC
    });
    var Xk = Ck(62);
    var Sk = Ck(21),
      Tk = Ck(2913),
      wk = Ck(26),
      ik = Ck(4791),
      Gk = Ck(1363),
      Vk = Ck.n(Gk),
      Yk = Ck(1994),
      dk = Ck(1510),
      uk = Ck(7714),
      Kk = Ck(2027),
      Qk = Ck(2007),
      Jk = Ck(2921),
      Pk = Ck(1884),
      xk = Ck(2721),
      ck = Ck(2816),
      Ak = Ck(145);
    const yk = Ck(66449),
      Uk = Object.fromEntries(yk.keys().map((kk => [kk.replace(/^\.\/(.*)\.webp$/, "$1"), yk(kk)]))),
      Rk = new Set;

    function lk(kk, ek) {
      const Ck = ek ? kk : `${kk}-uncaught`,
        Xk = (0, Ak.e)(Uk, Ck);
      return void 0 !== Xk || Rk.has(Ck) || (Rk.add(Ck), console.warn(`Containment Breach has no mugshot ${Ck}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Xk
    }
    var pk = Ck(1402);
    const nk = "containmentBreach",
      fk = "Gold Coin";

    function Zk(kk) {
      let {
        open: ek,
        onDismiss: Ck,
        title: Xk,
        className: Sk,
        decor: Tk,
        headerExtra: wk,
        status: ik,
        statusRefused: Gk = !1,
        children: Yk
      } = kk;
      const dk = `${Sk}Title`;
      return (0, pk.jsx)(uk.e, {
        show: ek,
        close: Ck,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, pk.jsxs)("section", {
          className: Vk()("ContainmentBoardPanel", Sk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": dk,
          children: [Tk && (0, pk.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Tk
          }), (0, pk.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, pk.jsx)("h2", {
              id: dk,
              className: "VisuallyHidden",
              children: Xk
            }), wk, (0, pk.jsx)(Qk.h, {
              onClick: Ck
            })]
          }), (0, pk.jsx)("div", {
            className: "BoardBody",
            children: Yk
          }), void 0 !== ik && (0, pk.jsx)("footer", {
            className: Vk()("BoardStatus", {
              Refused: Gk
            }),
            children: ik
          })]
        })
      })
    }

    function ak(kk) {
      let {
        itemName: ek
      } = kk;
      return (0, pk.jsx)(Jk.d, {
        itemName: ek,
        amount: 0
      })
    }

    function qk(kk) {
      let {
        anomalyId: ek,
        caught: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null);
      return (0, Kk.c)(Sk, !Ck), (0, pk.jsx)("span", {
        ref: Sk,
        className: Vk()("BoardMugshot", {
          Uncaught: !Ck
        }),
        children: (0, pk.jsx)("img", {
          src: lk(ek, Ck),
          alt: "",
          draggable: !1
        })
      })
    }

    function bk(kk) {
      let {
        itemName: ek,
        amount: Ck,
        held: Xk,
        inTile: Sk = !1
      } = kk;
      return (0, pk.jsx)(Pk.g, {
        delayShow: 200,
        hoverOnly: Sk,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, pk.jsx)(Mk, {
          itemName: ek,
          amount: Ck,
          held: Xk
        }),
        children: (0, pk.jsxs)("span", {
          className: Vk()("BoardChip", {
            Short: void 0 !== Xk && Xk < Ck
          }),
          children: [(0, pk.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, pk.jsx)(ak, {
              itemName: ek
            })
          }), Ck.toLocaleString()]
        })
      })
    }
    const rk = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function Mk(kk) {
      var ek;
      let {
        itemName: Ck,
        amount: Xk,
        held: Sk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), wk = (0, ck.h)("itemInfo", (kk => kk[Ck])), {
        lore: ik,
        droppedBy: Gk
      } = function(kk) {
        if ("string" !== typeof kk) return {
          lore: kk,
          droppedBy: null
        };
        const ek = rk.exec(kk);
        return null === ek ? {
          lore: kk,
          droppedBy: null
        } : {
          lore: "" === ek[1] ? void 0 : ek[1],
          droppedBy: ek[2]
        }
      }(null === wk || void 0 === wk ? void 0 : wk.description);
      return (0, pk.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, pk.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, pk.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, pk.jsx)(ak, {
              itemName: Ck
            })
          }), (0, pk.jsx)(xk.c, {
            text: null !== (ek = null === wk || void 0 === wk ? void 0 : wk.displayName) && void 0 !== ek ? ek : Ck,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== ik || null !== Gk) && (0, pk.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== ik && (0, pk.jsx)(xk.c, {
            text: ik,
            className: "BoardChipTooltipDescription"
          }), null !== Gk && (0, pk.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, pk.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Tk(`${nk}:chipDroppedBy`)
            }), Gk]
          })]
        }), void 0 !== Sk && (0, pk.jsxs)("div", {
          className: Vk()("BoardChipTooltipHeld", {
            Short: Sk < Xk
          }),
          children: [(0, pk.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Tk(`${nk}:chipYouHave`)
          }), (0, pk.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, pk.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Sk.toLocaleString()
            }), ` / ${Xk.toLocaleString()}`]
          }), (0, pk.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, pk.jsx)("span", {
              style: {
                width: (Xk > 0 ? 100 * Math.min(1, Sk / Xk) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function jk(kk) {
      let {
        icon: ek,
        name: Ck,
        selected: Xk,
        locked: Sk,
        className: Tk,
        buttonRef: wk,
        onSelect: ik,
        children: Gk
      } = kk;
      return (0, pk.jsxs)("button", {
        ref: wk,
        type: "button",
        className: Vk()("BoardTile", Tk, {
          Selected: Xk,
          Locked: Sk
        }),
        onClick: ik,
        children: [(0, pk.jsx)("span", {
          className: "BoardTileIcon",
          children: ek
        }), (0, pk.jsx)("span", {
          className: "BoardTileName",
          children: Ck
        }), Gk]
      })
    }

    function Lk(kk) {
      let {
        icon: ek,
        name: Ck,
        children: Xk
      } = kk;
      return (0, pk.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, pk.jsx)("span", {
          className: "BoardDetailIcon",
          children: ek
        }), (0, pk.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, pk.jsx)("h3", {
            children: Ck
          }), (0, pk.jsx)("span", {
            className: "BoardDetailStatus",
            children: Xk
          })]
        })]
      })
    }

    function zk(kk) {
      let {
        coins: ek,
        children: Ck
      } = kk;
      return (0, pk.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, pk.jsx)(bk, {
          itemName: fk,
          amount: ek
        }), Ck]
      })
    }
    var hk = Ck(66584);
    const Dk = "containmentCodexView";
    class Ek extends hk.d {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = kk => {
          this.selectedId = kk, this.emit()
        }
      }
      Rd(kk) {
        this.entries = kk.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const sk = {
        codexAnyDifficulty: `${nk}:codexNeedsAny`,
        codexNormalOnly: `${nk}:codexNeedsNormal`,
        codexHardOnly: `${nk}:codexNeedsHard`
      },
      Ik = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      tk = {
        codexContained: `${nk}:codexContainedBadge`,
        codexEncountered: `${nk}:codexEncounteredBadge`,
        codexUnidentified: `${nk}:codexUnidentifiedBadge`
      },
      Wk = ["94%", "81%", "88%", "46%", "72%"];

    function Hk(kk) {
      let {
        entry: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)();
      return (0, pk.jsx)("span", {
        className: Vk()("BoardBadge", Ik[ek.codexEntryState]),
        children: Ck(tk[ek.codexEntryState])
      })
    }

    function vk(kk) {
      const {
        t: ek
      } = (0, dk.D)();
      return "codexUnidentified" === kk.codexEntryState ? ek(`${nk}:codexUnidentifiedName`) : kk.codexEntryName
    }

    function mk(kk) {
      let {
        entry: ek
      } = kk;
      return "codexUnidentified" === ek.codexEntryState ? (0, pk.jsx)(ak, {
        itemName: "Book"
      }) : (0, pk.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, pk.jsx)(qk, {
          anomalyId: ek.codexEntryId,
          caught: "codexContained" === ek.codexEntryState
        }), (0, pk.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Ok(kk) {
      let {
        entry: ek,
        selected: Ck,
        onSelect: Xk
      } = kk;
      const Sk = "codexUnidentified" === ek.codexEntryState;
      return (0, pk.jsxs)(jk, {
        icon: (0, pk.jsx)(mk, {
          entry: ek
        }),
        name: vk(ek),
        selected: Ck,
        locked: Sk,
        className: Vk()("CodexFolder", Ik[ek.codexEntryState]),
        onSelect: () => {
          Xk(ek.codexEntryId)
        },
        children: [!Sk && (0, pk.jsx)(Hk, {
          entry: ek
        }), Sk && (0, pk.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gk(kk) {
      let {
        count: ek
      } = kk;
      const Ck = [];
      for (let Xk = Math.min(ek, 25); Xk > 0; Xk -= 5) Ck.push(Math.min(Xk, 5));
      return (0, pk.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Ck.map(((kk, ek) => (0, pk.jsx)("span", {
          className: Vk()("CodexTallyGroup", {
            Gate: 5 === kk
          }),
          children: Array.from({
            length: Math.min(kk, 4)
          }, ((kk, ek) => (0, pk.jsx)("span", {
            className: "CodexTallyMark"
          }, ek)))
        }, ek)))
      })
    }

    function Nk(kk) {
      let {
        contained: ek,
        total: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return (0, pk.jsxs)("div", {
        className: "CodexProgress",
        children: [Xk(`${nk}:codexProgress`, {
          contained: String(ek),
          total: String(Ck)
        }), (0, pk.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, pk.jsx)("span", {
            style: {
              width: ek / Ck * 100 + "%"
            }
          })
        })]
      })
    }

    function Bk(kk) {
      let {
        entry: ek,
        fileNumber: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Sk = "codexContained" === ek.codexEntryState;
      return (0, pk.jsx)("section", {
        className: "BoardDetail",
        children: (0, pk.jsxs)("article", {
          className: Vk()("CodexDossier", Ik[ek.codexEntryState]),
          children: [(0, pk.jsx)("span", {
            className: "CodexFileNumber",
            children: Xk(`${nk}:codexFileNumber`, {
              number: String(Ck).padStart(3, "0")
            })
          }), (0, pk.jsx)(Lk, {
            icon: (0, pk.jsx)(mk, {
              entry: ek
            }),
            name: vk(ek),
            children: (0, pk.jsx)(Hk, {
              entry: ek
            })
          }), Sk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("p", {
              className: "BoardDescription",
              children: ek.codexEntryLore
            }), (0, pk.jsxs)("p", {
              className: "CodexTally",
              children: [Xk(`${nk}:codexContainments`, {
                count: String(ek.codexEntryContainedCount)
              }), (0, pk.jsx)(gk, {
                count: ek.codexEntryContainedCount
              })]
            }), (0, pk.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Xk(`${nk}:codexContainedBadge`)
            })]
          }), !Sk && (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsxs)("div", {
              className: "CodexRedaction",
              children: [Wk.map((kk => (0, pk.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: kk
                }
              }, kk))), (0, pk.jsx)("p", {
                className: "CodexRedacted",
                children: Xk(`${nk}:codexRedacted`)
              })]
            }), "" !== ek.codexEntryHint && (0, pk.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, pk.jsx)("h4", {
                children: Xk(`${nk}:codexHintLabel`)
              }), (0, pk.jsx)("p", {
                children: ek.codexEntryHint
              })]
            }), (0, pk.jsx)("p", {
              className: "CodexClearance",
              children: Xk(sk[ek.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Fk(kk) {
      let {
        controller: ek
      } = kk;
      const Ck = (0, Yk.i)(Dk, ek.getSnapshot()),
        {
          t: Xk
        } = (0, dk.D)();
      if (0 === Ck.entries.length) return null;
      const Sk = Ck.entries.find((kk => kk.codexEntryId === Ck.selectedId)),
        Tk = Ck.entries.filter((kk => "codexContained" === kk.codexEntryState)).length,
        wk = Ck.entries.map((kk => kk.codexEntryId)).sort().indexOf(Sk.codexEntryId) + 1;
      return (0, pk.jsxs)(Zk, {
        open: Ck.open,
        onDismiss: ek.dismiss,
        title: Xk(`${nk}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, pk.jsx)(Nk, {
          contained: Tk,
          total: Ck.entries.length
        }),
        children: [(0, pk.jsx)("div", {
          className: "BoardTiles",
          children: Ck.entries.map((kk => (0, pk.jsx)(Ok, {
            entry: kk,
            selected: kk === Sk,
            onSelect: ek.select
          }, kk.codexEntryId)))
        }), (0, pk.jsx)(Bk, {
          entry: Sk,
          fileNumber: wk
        })]
      })
    }
    var ke = Ck(156),
      ee = Ck(40147);
    class Ce extends hk.d {
      constructor(kk, ek, Ck, Xk, Sk, Tk) {
        super(kk, ek, Ck), this.requests = Xk, this.toRequest = Sk, this.predict = Tk, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = kk => {
          this.selectedId = kk, this.emit()
        }, this.act = (kk, ek) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(kk, ek), this.rollBack)) return;
          const Ck = this.predict(this.board, kk, ek);
          null !== Ck && (this.board = Ck.board, this.notice = Ck.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Xk.subscribe((() => {
          this.emit()
        }))
      }
      Rd(kk) {
        const ek = this.messageOpens(kk);
        if (ek && this.open) return this.board === this.confirmed && (this.board = kk), this.confirmed = kk, void this.emit();
        this.board = kk, this.confirmed = kk;
        const Ck = this.requests.settle();
        if (ek) return this.notice = null, this.selectedId = this.openingSelection(kk), void this.show();
        const Xk = this.messageNotice(kk);
        (null !== Xk || Ck) && (this.notice = Xk), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function Xe(kk, ek) {
      return kk.loadoutCoins >= ek.loadoutCostCoins && ek.loadoutCostParts.every((ek => function(kk, ek) {
        return Se(kk, ek).loadoutHeldPartAmount
      }(kk, ek.loadoutPartCurrency) >= ek.loadoutPartAmount))
    }

    function Se(kk, ek) {
      return kk.loadoutHeldParts.find((kk => kk.loadoutHeldPartCurrency === ek))
    }

    function oe(kk, ek) {
      return kk.loadoutSlots.find((kk => kk.loadoutSlotKind === ek))
    }

    function Te(kk) {
      return kk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)).length >= kk.loadoutMaxPerks
    }

    function we(kk, ek, Ck) {
      for (const Sk of kk.loadoutSlots) {
        const Xk = Sk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === Ck));
        if (Xk) return "loadoutArmour" === Sk.loadoutSlotKind ? Ge(kk, Sk, Xk, ek) : ie(kk, Sk, Xk, ek)
      }
      const Xk = kk.loadoutPerks.find((kk => kk.loadoutPerkId === Ck));
      return Xk ? function(kk, ek, Ck) {
        const Xk = ek.loadoutPerkOwned,
          Sk = ek.loadoutPerkEquipped,
          Tk = ek.loadoutPerkName,
          wk = Te(kk);
        if ("loadoutUnlock" === Ck) {
          if (Xk || !Xe(kk, ek.loadoutPerkCost)) return null;
          const Ck = {
            ...ek,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !wk
          };
          return {
            board: Ye(de(kk, ek.loadoutPerkCost), Ck),
            notice: ue(wk ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Tk)
          }
        }
        if ("loadoutUpgrade" === Ck || !Xk || "loadoutEquip" === Ck === Sk || !Sk && wk) return null;
        return {
          board: Ye(kk, {
            ...ek,
            loadoutPerkEquipped: !Sk
          }),
          notice: ue(Sk ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Tk)
        }
      }(kk, Xk, ek) : null
    }

    function ie(kk, ek, Ck, Xk) {
      const Sk = Ck.loadoutOptionOwnedTier,
        Tk = Ck.loadoutOptionName;
      if ("loadoutEquip" === Xk) return 0 === Sk ? null : {
        board: Ve(kk, ek, Ck.loadoutOptionId, null),
        notice: ue("loadoutNoticeEquipped", Tk)
      };
      const wk = "loadoutUnlock" === Xk;
      if (wk && 0 !== Sk || "loadoutUpgrade" === Xk && (0 === Sk || Sk >= Ck.loadoutOptionTiers.length) || "loadoutUnequip" === Xk) return null;
      const ik = Ck.loadoutOptionTiers[Sk].loadoutTierCost;
      if (!Xe(kk, ik)) return null;
      const Gk = {
          ...Ck,
          loadoutOptionOwnedTier: Sk + 1
        },
        Vk = wk ? Ck.loadoutOptionId : ek.loadoutSlotEquippedId;
      return {
        board: Ve(de(kk, ik), ek, Vk, Gk),
        notice: wk ? ue("loadoutNoticeUnlocked", Tk) : ue("loadoutNoticeUpgraded", Tk, Sk + 1)
      }
    }

    function Ge(kk, ek, Ck, Xk) {
      const Sk = Ck.loadoutOptionOwnedTier > 0,
        Tk = Ck.loadoutOptionName;
      if ("loadoutEquip" === Xk && Sk) return {
        board: Ve(kk, ek, Ck.loadoutOptionId, null),
        notice: ue("loadoutNoticeEquipped", Tk)
      };
      const wk = Ck.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Xk || Sk || !Xe(kk, wk) ? null : {
        board: Ve(de(kk, wk), ek, Ck.loadoutOptionId, {
          ...Ck,
          loadoutOptionOwnedTier: 1
        }),
        notice: ue("loadoutNoticeUnlocked", Tk)
      }
    }

    function Ve(kk, ek, Ck, Xk) {
      const Sk = {
        ...ek,
        loadoutSlotEquippedId: Ck,
        loadoutSlotOptions: ek.loadoutSlotOptions.map((kk => null !== Xk && kk.loadoutOptionId === Xk.loadoutOptionId ? Xk : kk))
      };
      return {
        ...kk,
        loadoutSlots: kk.loadoutSlots.map((kk => kk === ek ? Sk : kk))
      }
    }

    function Ye(kk, ek) {
      return {
        ...kk,
        loadoutPerks: kk.loadoutPerks.map((kk => kk.loadoutPerkId === ek.loadoutPerkId ? ek : kk))
      }
    }

    function de(kk, ek) {
      return {
        ...kk,
        loadoutCoins: kk.loadoutCoins - ek.loadoutCostCoins,
        loadoutHeldParts: kk.loadoutHeldParts.map((kk => {
          const Ck = ek.loadoutCostParts.find((ek => ek.loadoutPartCurrency === kk.loadoutHeldPartCurrency));
          return Ck ? {
            ...kk,
            loadoutHeldPartAmount: kk.loadoutHeldPartAmount - Ck.loadoutPartAmount
          } : kk
        }))
      }
    }

    function ue(kk, ek) {
      return {
        loadoutNoticeKey: kk,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: ek,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const Ke = "containmentLoadoutView";
    class Qe extends Ce {
      constructor(kk, ek, Ck, Xk) {
        super(kk, ek, Ck, Xk, ((kk, ek) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: kk,
            loadoutOptionId: ek
          }
        })), we), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = kk => {
          this.slot = kk, this.selectedId = Je(this.board, kk), this.emit()
        }
      }
      messageOpens(kk) {
        return kk.loadoutMessageOpens
      }
      messageNotice(kk) {
        return kk.loadoutNotice
      }
      openingSelection(kk) {
        return Je(kk, this.slot)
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

    function Je(kk, ek) {
      if ("loadoutPerks" === ek) {
        var Ck;
        const ek = kk.loadoutPerks;
        return (null !== (Ck = ek.find((kk => kk.loadoutPerkEquipped))) && void 0 !== Ck ? Ck : ek[0]).loadoutPerkId
      }
      return oe(kk, ek).loadoutSlotEquippedId
    }
    const Pe = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var xe = Ck(39864),
      ce = Ck(1596);
    const Ae = {
        loadoutPrimary: `${nk}:loadoutSlotPrimary`,
        loadoutSecondary: `${nk}:loadoutSlotSecondary`,
        loadoutOffensive: `${nk}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${nk}:loadoutSlotSelfHelp`,
        loadoutArmour: `${nk}:loadoutSlotArmour`,
        loadoutPerks: `${nk}:loadoutSlotPerks`
      },
      ye = {
        section: "right",
        nK: "bottom",
        act: "top"
      },
      Ue = (0, Xk.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Re() {
      const {
        step: kk,
        targetRef: ek
      } = (0, Xk.useContext)(Ue);
      return (Ck, Xk) => (null === kk || void 0 === kk ? void 0 : kk.kind) === Ck && kk.id === Xk ? ek : void 0
    }

    function le(kk, ek) {
      const Ck = ek.loadoutTargetId;
      if ("loadoutPerks" === ek.loadoutTargetSection) {
        const ek = kk.loadoutPerks.find((kk => kk.loadoutPerkId === Ck));
        return {
          name: ek.loadoutPerkName,
          owned: ek.loadoutPerkOwned,
          equipped: ek.loadoutPerkEquipped
        }
      }
      const Xk = oe(kk, ek.loadoutTargetSection),
        Sk = Xk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === Ck));
      return {
        name: Sk.loadoutOptionName,
        owned: Sk.loadoutOptionOwnedTier > 0,
        equipped: Xk.loadoutSlotEquippedId === Ck
      }
    }

    function pe(kk, ek, Ck, Xk) {
      const [Sk, Tk] = kk(`${nk}:${ek}`, {
        [Ck]: "\x01"
      }).split("\x01");
      return (0, pk.jsxs)(pk.Fragment, {
        children: [Sk, (0, pk.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Xk
        }), Tk]
      })
    }

    function ne(kk) {
      let {
        view: ek,
        onDismiss: Ck,
        children: Sk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), wk = ek.loadout, ik = ek.open ? wk.loadoutWalkthrough.map((kk => ({
        target: kk,
        info: le(wk, kk)
      }))).find((kk => {
        let {
          info: ek
        } = kk;
        return !ek.equipped
      })) : void 0;
      let Gk = null,
        Vk = null;
      if (void 0 !== ik) {
        const {
          target: kk,
          info: Ck
        } = ik;
        ek.slot !== kk.loadoutTargetSection ? (Gk = {
          kind: "section",
          id: kk.loadoutTargetSection
        }, Vk = pe(Tk, "loadoutWalkthroughSection", "section", Tk(Ae[kk.loadoutTargetSection]))) : ek.selectedId !== kk.loadoutTargetId ? (Gk = {
          kind: "nK",
          id: kk.loadoutTargetId
        }, Vk = pe(Tk, "loadoutWalkthroughPick", "name", Ck.name)) : (Gk = {
          kind: "act",
          id: kk.loadoutTargetId
        }, Vk = pe(Tk, Ck.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Ck.name))
      }
      const Yk = null === Gk ? null : function(kk) {
          return `${kk.kind}:${kk.id}`
        }(Gk),
        [uk, Kk] = (0, Xk.useState)(null),
        Qk = (0, Xk.useCallback)((kk => {
          Kk((ek => null !== kk ? {
            key: Yk,
            node: kk
          } : (null === ek || void 0 === ek ? void 0 : ek.key) === Yk ? null : ek))
        }), [Yk]),
        Jk = null !== Yk && (null === uk || void 0 === uk ? void 0 : uk.key) === Yk ? uk.node : null;
      return (0, pk.jsxs)(Ue.Provider, {
        value: {
          step: Gk,
          targetRef: Qk
        },
        children: [Sk, null !== Gk && null !== Jk && (0, pk.jsx)(fe, {
          target: Jk,
          placement: ye[Gk.kind],
          onDismiss: Ck,
          children: Vk
        }, Yk)]
      })
    }

    function fe(kk) {
      let {
        target: ek,
        placement: Ck,
        onDismiss: Sk,
        children: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)(), ik = (0, Xk.useRef)(ek);
      return ik.current = ek, (0, ce.n)("popup", ik, Sk), (0, pk.jsxs)(xe.f, {
        target: ek,
        placement: Ck,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, pk.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, pk.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Pe,
            alt: "",
            draggable: !1
          }), (0, pk.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: wk(`${nk}:operatorName`)
          }), (0, pk.jsx)(Qk.h, {
            onClick: Sk,
            ariaLabel: wk(`${nk}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, pk.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Tk
        })]
      })
    }
    const Ze = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function ae(kk) {
      let {
        cost: ek,
        loadout: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)();
      return ek.loadoutCostCoins <= 0 && 0 === ek.loadoutCostParts.length ? (0, pk.jsx)("span", {
        className: "LoadoutCost",
        children: Xk(`${nk}:loadoutFree`)
      }) : (0, pk.jsxs)("span", {
        className: "LoadoutCost",
        children: [ek.loadoutCostCoins > 0 && (0, pk.jsx)(bk, {
          itemName: fk,
          amount: ek.loadoutCostCoins,
          held: Ck.loadoutCoins
        }), ek.loadoutCostParts.map((kk => {
          const ek = Se(Ck, kk.loadoutPartCurrency);
          return (0, pk.jsx)(bk, {
            itemName: ek.loadoutHeldPartItem,
            amount: kk.loadoutPartAmount,
            held: ek.loadoutHeldPartAmount
          }, kk.loadoutPartCurrency)
        }))]
      })
    }
    const qe = {
      loadoutStatFireRate: `${nk}:loadoutUnitPerMinute`,
      loadoutStatReload: `${nk}:loadoutUnitSeconds`,
      loadoutStatResupply: `${nk}:loadoutUnitSeconds`
    };

    function be(kk) {
      return "loadoutStatPotency" === kk.loadoutStatKind ? (0, ke.C)(kk.loadoutStatValue) : String(kk.loadoutStatValue)
    }

    function re(kk) {
      var ek;
      let {
        option: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Sk = Ck.loadoutOptionTiers, Tk = null === (ek = Sk[0]) || void 0 === ek ? void 0 : ek.loadoutTierStats.map((kk => kk.loadoutStatKind));
      if (!Tk || 0 === Tk.length) return null;
      const wk = Ck.loadoutOptionOwnedTier,
        ik = (kk, ek) => {
          var Ck;
          return null === (Ck = Sk[kk]) || void 0 === Ck ? void 0 : Ck.loadoutTierStats.find((kk => kk.loadoutStatKind === ek))
        };
      return (0, pk.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, pk.jsx)("thead", {
          children: (0, pk.jsxs)("tr", {
            children: [(0, pk.jsx)("th", {}), Sk.map(((kk, ek) => (0, pk.jsx)("th", {
              className: Vk()({
                Current: ek + 1 === wk,
                Next: ek === wk
              }),
              children: Xk(`${nk}:loadoutTier`, {
                tier: (0, ke.C)(ek + 1)
              })
            }, ek)))]
          })
        }), (0, pk.jsx)("tbody", {
          children: Tk.map((kk => {
            const ek = qe[kk];
            return (0, pk.jsxs)("tr", {
              children: [(0, pk.jsxs)("th", {
                scope: "row",
                children: [Xk(`${nk}:${kk}`), ek && (0, pk.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Xk(ek)
                })]
              }), Sk.map(((ek, Ck) => {
                const Xk = ik(Ck, kk),
                  Sk = Ck > 0 ? ik(Ck - 1, kk) : void 0,
                  Tk = Xk && Sk ? Xk.loadoutStatValue - Sk.loadoutStatValue : 0,
                  Gk = Ze.has(kk) ? Tk < 0 : Tk > 0,
                  Yk = Ck === wk;
                return (0, pk.jsxs)("td", {
                  className: Vk()({
                    Current: Ck + 1 === wk,
                    Next: Yk,
                    Gain: Gk,
                    Owned: Ck < wk
                  }),
                  children: [Yk && Gk && (0, pk.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Tk < 0 ? "\u25bc" : "\u25b2"
                  }), Xk ? be(Xk) : "-"]
                }, Ck)
              }))]
            }, kk)
          }))
        })]
      })
    }

    function Me(kk) {
      let {
        view: ek,
        controller: Ck,
        slot: Xk,
        option: Sk
      } = kk;
      const {
        t: Tk
      } = (0, dk.D)(), wk = ek.loadout, ik = Sk.loadoutOptionOwnedTier, Gk = Sk.loadoutOptionTiers.length, Vk = Xk.loadoutSlotEquippedId === Sk.loadoutOptionId, Yk = ik < Gk ? Sk.loadoutOptionTiers[ik].loadoutTierCost : null, uk = null !== Yk && Xe(wk, Yk), Kk = Sk.loadoutOptionId, Jk = Re();
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)(Le, {
          icon: Sk.loadoutOptionIcon,
          name: Sk.loadoutOptionName,
          status: 0 === ik ? Tk(`${nk}:loadoutLocked`) : Gk > 1 ? Tk(`${nk}:loadoutTier`, {
            tier: (0, ke.C)(ik)
          }) : null,
          locked: 0 === ik,
          equipped: Vk
        }), (0, pk.jsx)("p", {
          className: "BoardDescription",
          children: Sk.loadoutOptionDescription
        }), (0, pk.jsx)(re, {
          option: Sk
        }), (0, pk.jsxs)("div", {
          ref: Jk("act", Kk),
          className: "BoardActions",
          children: [null !== Yk && (0, pk.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, pk.jsx)(ae, {
              cost: Yk,
              loadout: wk
            }), (0, pk.jsx)(Qk.i, {
              disabled: !uk || ek.pending,
              onClick: () => {
                Ck.act(0 === ik ? "loadoutUnlock" : "loadoutUpgrade", Kk)
              },
              children: 0 === ik ? Tk(`${nk}:loadoutUnlock`) : Tk(`${nk}:loadoutUpgrade`, {
                tier: (0, ke.C)(ik + 1)
              })
            })]
          }), null === Yk && Gk > 1 && (0, pk.jsx)("span", {
            className: "BoardHint",
            children: Tk(`${nk}:loadoutMaxed`)
          }), ik > 0 && !Vk && (0, pk.jsx)(Qk.d, {
            disabled: ek.pending,
            onClick: () => {
              Ck.act("loadoutEquip", Kk)
            },
            children: Tk(`${nk}:loadoutEquip`)
          })]
        })]
      })
    }

    function je(kk) {
      let {
        view: ek,
        controller: Ck,
        perk: Xk
      } = kk;
      const {
        t: Sk
      } = (0, dk.D)(), Tk = ek.loadout, wk = Te(Tk), ik = Xk.loadoutPerkId, Gk = Re();
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)(Le, {
          icon: Xk.loadoutPerkIcon,
          name: Xk.loadoutPerkName,
          status: Xk.loadoutPerkOwned ? null : Sk(`${nk}:loadoutLocked`),
          locked: !Xk.loadoutPerkOwned,
          equipped: Xk.loadoutPerkEquipped
        }), (0, pk.jsx)("p", {
          className: "BoardDescription",
          children: Xk.loadoutPerkDescription
        }), (0, pk.jsxs)("div", {
          ref: Gk("act", ik),
          className: "BoardActions",
          children: [!Xk.loadoutPerkOwned && (0, pk.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, pk.jsx)(ae, {
              cost: Xk.loadoutPerkCost,
              loadout: Tk
            }), (0, pk.jsx)(Qk.i, {
              disabled: !Xe(Tk, Xk.loadoutPerkCost) || ek.pending,
              onClick: () => {
                Ck.act("loadoutUnlock", ik)
              },
              children: Sk(`${nk}:loadoutUnlock`)
            })]
          }), Xk.loadoutPerkOwned && !Xk.loadoutPerkEquipped && (0, pk.jsx)(Qk.d, {
            disabled: wk || ek.pending,
            onClick: () => {
              Ck.act("loadoutEquip", ik)
            },
            children: Sk(`${nk}:loadoutEquip`)
          }), Xk.loadoutPerkOwned && !Xk.loadoutPerkEquipped && wk && (0, pk.jsx)("span", {
            className: "BoardHint",
            children: Sk(`${nk}:loadoutSocketsFullHint`)
          }), Xk.loadoutPerkEquipped && (0, pk.jsx)(Qk._, {
            disabled: ek.pending,
            onClick: () => {
              Ck.act("loadoutUnequip", ik)
            },
            children: Sk(`${nk}:loadoutUnequip`)
          })]
        })]
      })
    }

    function Le(kk) {
      let {
        icon: ek,
        name: Ck,
        status: Xk,
        locked: Sk,
        equipped: Tk
      } = kk;
      const {
        t: wk
      } = (0, dk.D)();
      return (0, pk.jsxs)(Lk, {
        icon: (0, pk.jsx)(ak, {
          itemName: ek
        }),
        name: Ck,
        children: [null !== Xk && (0, pk.jsx)("span", {
          className: Vk()("LoadoutStatusText", {
            Locked: Sk
          }),
          children: Xk
        }), Tk && (0, pk.jsx)("span", {
          className: "BoardBadge",
          children: wk(`${nk}:loadoutEquippedBadge`)
        })]
      })
    }

    function ze(kk) {
      let {
        view: ek,
        controller: Ck
      } = kk;
      const Xk = ek.loadout;
      if ("loadoutPerks" === ek.slot) {
        const kk = Xk.loadoutPerks.find((kk => kk.loadoutPerkId === ek.selectedId));
        return (0, pk.jsx)("section", {
          className: "BoardDetail",
          children: kk && (0, pk.jsx)(je, {
            view: ek,
            controller: Ck,
            perk: kk
          })
        })
      }
      const Sk = oe(Xk, ek.slot),
        Tk = Sk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === ek.selectedId));
      return (0, pk.jsx)("section", {
        className: "BoardDetail",
        children: Tk && (0, pk.jsx)(Me, {
          view: ek,
          controller: Ck,
          slot: Sk,
          option: Tk
        })
      })
    }

    function he(kk) {
      let {
        view: ek,
        controller: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Sk = ek.loadout, Tk = Re();
      return (0, pk.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Xk(`${nk}:loadoutKit`),
        children: [Sk.loadoutSlots.map((kk => {
          const Sk = kk.loadoutSlotOptions.find((ek => ek.loadoutOptionId === kk.loadoutSlotEquippedId));
          return (0, pk.jsxs)("button", {
            ref: Tk("section", kk.loadoutSlotKind),
            type: "button",
            className: Vk()("LoadoutKitSlot", {
              Selected: ek.slot === kk.loadoutSlotKind
            }),
            onClick: () => {
              Ck.selectSlot(kk.loadoutSlotKind)
            },
            children: [(0, pk.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Sk && (0, pk.jsx)(ak, {
                itemName: Sk.loadoutOptionIcon
              })
            }), (0, pk.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, pk.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, pk.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Xk(Ae[kk.loadoutSlotKind])
                }), Sk && (0, pk.jsx)(ee.d, {
                  owned: Sk.loadoutOptionOwnedTier,
                  total: Sk.loadoutOptionTiers.length
                })]
              }), (0, pk.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Sk || void 0 === Sk ? void 0 : Sk.loadoutOptionName
              })]
            })]
          }, kk.loadoutSlotKind)
        })), (0, pk.jsx)(De, {
          view: ek,
          controller: Ck
        })]
      })
    }

    function De(kk) {
      let {
        view: ek,
        controller: Ck
      } = kk;
      const {
        t: Xk
      } = (0, dk.D)(), Sk = ek.loadout, Tk = Sk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)), wk = Re();
      return (0, pk.jsxs)("button", {
        ref: wk("section", "loadoutPerks"),
        type: "button",
        className: Vk()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === ek.slot
        }),
        onClick: () => {
          Ck.selectSlot("loadoutPerks")
        },
        children: [(0, pk.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, pk.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Xk(Ae.loadoutPerks)
          }), (0, pk.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Xk(`${nk}:loadoutPerkCount`, {
              equipped: String(Tk.length),
              max: String(Sk.loadoutMaxPerks)
            })
          })]
        }), (0, pk.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Sk.loadoutMaxPerks
          }, ((kk, ek) => {
            const Ck = Tk[ek];
            return (0, pk.jsxs)("span", {
              className: Vk()("LoadoutSocket", {
                Filled: Ck,
                Empty: !Ck
              }),
              children: [(0, pk.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Ck && (0, pk.jsx)(ak, {
                  itemName: Ck.loadoutPerkIcon
                })
              }), (0, pk.jsx)("span", {
                className: "LoadoutSocketName",
                children: Ck ? Ck.loadoutPerkName : Xk(`${nk}:loadoutPerkSocketEmpty`)
              })]
            }, ek)
          }))
        })]
      })
    }

    function Ee(kk) {
      let {
        icon: ek,
        name: Ck,
        selected: Xk,
        equipped: Sk,
        locked: Tk,
        ownedTier: wk,
        tiers: ik,
        buttonRef: Gk,
        onSelect: Vk
      } = kk;
      const {
        t: Yk
      } = (0, dk.D)();
      return (0, pk.jsxs)(jk, {
        icon: (0, pk.jsx)(ak, {
          itemName: ek
        }),
        name: Ck,
        selected: Xk,
        locked: Tk,
        buttonRef: Gk,
        onSelect: Vk,
        children: [Sk && (0, pk.jsx)("span", {
          className: "BoardBadge",
          children: Yk(`${nk}:loadoutEquippedBadge`)
        }), Tk && (0, pk.jsx)("span", {
          className: "BoardBadge Muted",
          children: Yk(`${nk}:loadoutLocked`)
        }), !Tk && (0, pk.jsx)(ee.d, {
          owned: wk,
          total: ik
        })]
      })
    }

    function se(kk) {
      let {
        view: ek,
        controller: Ck
      } = kk;
      const Xk = ek.loadout,
        Sk = Re();
      if ("loadoutPerks" === ek.slot) return (0, pk.jsx)("div", {
        className: "BoardTiles",
        children: Xk.loadoutPerks.map((kk => (0, pk.jsx)(Ee, {
          icon: kk.loadoutPerkIcon,
          name: kk.loadoutPerkName,
          selected: ek.selectedId === kk.loadoutPerkId,
          equipped: kk.loadoutPerkEquipped,
          locked: !kk.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Sk("nK", kk.loadoutPerkId),
          onSelect: () => {
            Ck.select(kk.loadoutPerkId)
          }
        }, kk.loadoutPerkId)))
      });
      const Tk = oe(Xk, ek.slot);
      return (0, pk.jsx)("div", {
        className: "BoardTiles",
        children: Tk.loadoutSlotOptions.map((kk => (0, pk.jsx)(Ee, {
          icon: kk.loadoutOptionIcon,
          name: kk.loadoutOptionName,
          selected: ek.selectedId === kk.loadoutOptionId,
          equipped: Tk.loadoutSlotEquippedId === kk.loadoutOptionId,
          locked: 0 === kk.loadoutOptionOwnedTier,
          ownedTier: kk.loadoutOptionOwnedTier,
          tiers: kk.loadoutOptionTiers.length,
          buttonRef: Sk("nK", kk.loadoutOptionId),
          onSelect: () => {
            Ck.select(kk.loadoutOptionId)
          }
        }, kk.loadoutOptionId)))
      })
    }

    function Ie(kk) {
      let {
        loadout: ek
      } = kk;
      return (0, pk.jsx)(zk, {
        coins: ek.loadoutCoins,
        children: ek.loadoutHeldParts.filter((kk => kk.loadoutHeldPartAmount > 0)).map((kk => (0, pk.jsx)(bk, {
          itemName: kk.loadoutHeldPartItem,
          amount: kk.loadoutHeldPartAmount
        }, kk.loadoutHeldPartCurrency)))
      })
    }

    function te(kk) {
      let {
        controller: ek
      } = kk;
      const Ck = (0, Yk.i)(Ke, ek.getSnapshot()),
        {
          t: Xk
        } = (0, dk.D)();
      if (null === Ck.loadout) return null;
      const Sk = Ck.notice;
      return (0, pk.jsx)(ne, {
        view: Ck,
        onDismiss: ek.dismiss,
        children: (0, pk.jsxs)(Zk, {
          open: Ck.open,
          onDismiss: ek.dismiss,
          title: Xk(`${nk}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, pk.jsx)(Ie, {
            loadout: Ck.loadout
          }),
          statusRefused: null === Sk || void 0 === Sk ? void 0 : Sk.loadoutNoticeRefused,
          status: (0, pk.jsxs)(pk.Fragment, {
            children: [(0, pk.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Xk(`${nk}:loadoutRadioBadge`)
            }), null !== Sk && Xk(`${nk}:${Sk.loadoutNoticeKey}`, {
              name: Sk.loadoutNoticeName,
              tier: (0, ke.C)(Sk.loadoutNoticeTier),
              max: String(Ck.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, pk.jsx)(he, {
            view: Ck,
            controller: ek
          }), (0, pk.jsx)(se, {
            view: Ck,
            controller: ek
          }), (0, pk.jsx)(ze, {
            view: Ck,
            controller: ek
          })]
        })
      })
    }

    function We(kk, ek, Ck) {
      const Xk = kk.locatorEntries.find((kk => kk.locatorEntryId === Ck));
      if (!Xk) return null;
      const Sk = Xk.locatorEntryName;
      if ("locatorDisarm" === ek) return Xk.locatorEntryArmed ? {
        board: He(kk, null),
        notice: ve("locatorNoticeDisarmed", Sk)
      } : null;
      if ("locatorArm" === ek) return Xk.locatorEntryOwned && !Xk.locatorEntryArmed ? {
        board: He(kk, Ck),
        notice: ve("locatorNoticeArmed", Sk)
      } : null;
      if (Xk.locatorEntryOwned || kk.locatorCoins < Xk.locatorEntryPrice) return null;
      const Tk = He({
        ...kk,
        locatorCoins: kk.locatorCoins - Xk.locatorEntryPrice
      }, Ck);
      return {
        board: {
          ...Tk,
          locatorEntries: Tk.locatorEntries.map((kk => kk.locatorEntryId === Ck ? {
            ...kk,
            locatorEntryOwned: !0
          } : kk))
        },
        notice: ve("locatorNoticeBought", Sk)
      }
    }

    function He(kk, ek) {
      return {
        ...kk,
        locatorEntries: kk.locatorEntries.map((kk => {
          const Ck = kk.locatorEntryId === ek;
          return kk.locatorEntryArmed === Ck ? kk : {
            ...kk,
            locatorEntryArmed: Ck
          }
        }))
      }
    }

    function ve(kk, ek) {
      return {
        locatorNoticeKey: kk,
        locatorNoticeRefused: !1,
        locatorNoticeName: ek
      }
    }
    const me = "containmentLocatorView";
    class Oe extends Ce {
      constructor(kk, ek, Ck, Xk) {
        super(kk, ek, Ck, Xk, ((kk, ek) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: kk,
            locatorAnomalyId: ek
          }
        })), We), this.snapshot = this.buildSnapshot()
      }
      messageOpens(kk) {
        return kk.locatorMessageOpens
      }
      messageNotice(kk) {
        return kk.locatorNotice
      }
      openingSelection(kk) {
        var ek;
        const Ck = kk.locatorEntries;
        return (null !== (ek = Ck.find((kk => kk.locatorEntryArmed))) && void 0 !== ek ? ek : Ck[0]).locatorEntryId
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
    const ge = {
        locatorContained: `${nk}:locatorFlavourContained`,
        locatorEncountered: `${nk}:locatorFlavourEncountered`,
        locatorUnseen: `${nk}:locatorFlavourUnseen`
      },
      Ne = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${nk}:locatorAttunedNormal`,
        codexHardOnly: `${nk}:locatorAttunedHard`
      };

    function Be() {
      return (0, pk.jsx)(pk.Fragment, {
        children: Array.from({
          length: 5
        }, ((kk, ek) => (0, pk.jsx)("span", {
          className: "LocatorFly",
          children: (0, pk.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, ek)))
      })
    }

    function Fe(kk) {
      let {
        entry: ek
      } = kk;
      const {
        t: Ck
      } = (0, dk.D)();
      return ek.locatorEntryArmed ? (0, pk.jsx)("span", {
        className: "BoardBadge Armed",
        children: Ck(`${nk}:locatorArmedBadge`)
      }) : ek.locatorEntryOwned ? (0, pk.jsx)("span", {
        className: "BoardBadge",
        children: Ck(`${nk}:locatorOwnedBadge`)
      }) : null
    }

    function kC(kk) {
      let {
        entry: ek,
        coins: Ck,
        inTile: Xk = !1
      } = kk;
      return (0, pk.jsx)(bk, {
        itemName: fk,
        amount: ek.locatorEntryPrice,
        held: Ck,
        inTile: Xk
      })
    }

    function eC(kk) {
      let {
        view: ek,
        controller: Ck,
        entry: Xk
      } = kk;
      const {
        t: Sk
      } = (0, dk.D)(), Tk = Xk.locatorEntryId, wk = ek.locators.locatorEntries.find((kk => kk.locatorEntryArmed && kk !== Xk));
      return (0, pk.jsxs)("div", {
        className: "BoardActions",
        children: [Xk.locatorEntryArmed && (0, pk.jsx)(Qk._, {
          disabled: ek.pending,
          onClick: () => {
            Ck.act("locatorDisarm", Tk)
          },
          children: Sk(`${nk}:locatorDisarm`)
        }), Xk.locatorEntryOwned && !Xk.locatorEntryArmed && (0, pk.jsx)(Qk.d, {
          disabled: ek.pending,
          onClick: () => {
            Ck.act("locatorArm", Tk)
          },
          children: Sk(`${nk}:locatorArm`)
        }), !Xk.locatorEntryOwned && (0, pk.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, pk.jsx)(kC, {
            entry: Xk,
            coins: ek.locators.locatorCoins
          }), (0, pk.jsx)(Qk.i, {
            disabled: ek.locators.locatorCoins < Xk.locatorEntryPrice || ek.pending,
            onClick: () => {
              Ck.act("locatorBuy", Tk)
            },
            children: Sk(`${nk}:locatorBuy`)
          })]
        }), wk && !Xk.locatorEntryArmed && (0, pk.jsx)("span", {
          className: "BoardHint",
          children: Sk(`${nk}:locatorReplacesHint`, {
            name: wk.locatorEntryName
          })
        })]
      })
    }

    function CC(kk) {
      let {
        entry: ek
      } = kk;
      return "locatorUnseen" === ek.locatorEntryStanding ? (0, pk.jsx)(ak, {
        itemName: "Compass"
      }) : (0, pk.jsx)(qk, {
        anomalyId: ek.locatorEntryId,
        caught: "locatorContained" === ek.locatorEntryStanding
      })
    }

    function XC(kk) {
      let {
        view: ek,
        controller: Ck,
        entry: Xk
      } = kk;
      const {
        t: Sk
      } = (0, dk.D)(), Tk = Ne[Xk.locatorEntryDifficulty];
      return (0, pk.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, pk.jsxs)("div", {
          className: Vk()("LocatorLabel", {
            Armed: Xk.locatorEntryArmed
          }),
          children: [(0, pk.jsx)(Lk, {
            icon: (0, pk.jsx)(CC, {
              entry: Xk
            }),
            name: Sk(`${nk}:locatorName`, {
              name: Xk.locatorEntryName
            }),
            children: (0, pk.jsx)(Fe, {
              entry: Xk
            })
          }), (0, pk.jsx)("p", {
            className: "BoardDescription",
            children: Sk(Xk.locatorEntryArmed ? `${nk}:locatorFlavourArmed` : ge[Xk.locatorEntryStanding])
          }), null !== Tk && (0, pk.jsx)("p", {
            className: "LocatorAttuned",
            children: Sk(Tk)
          }), (0, pk.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Sk(`${nk}:locatorUsage`)
          })]
        }), (0, pk.jsx)(eC, {
          view: ek,
          controller: Ck,
          entry: Xk
        })]
      })
    }

    function SC(kk) {
      let {
        controller: ek
      } = kk;
      const Ck = (0, Yk.i)(me, ek.getSnapshot()),
        {
          t: Xk
        } = (0, dk.D)(),
        Sk = Ck.locators;
      if (null === Sk) return null;
      const Tk = Sk.locatorEntries.find((kk => kk.locatorEntryId === Ck.selectedId)),
        wk = Ck.notice;
      return (0, pk.jsxs)(Zk, {
        open: Ck.open,
        onDismiss: ek.dismiss,
        title: Xk(`${nk}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, pk.jsx)(Be, {}),
        headerExtra: (0, pk.jsx)(zk, {
          coins: Sk.locatorCoins
        }),
        statusRefused: null === wk || void 0 === wk ? void 0 : wk.locatorNoticeRefused,
        status: (0, pk.jsxs)(pk.Fragment, {
          children: [(0, pk.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Xk(`${nk}:locatorKeeperName`)
          }), null !== wk && Xk(`${nk}:${wk.locatorNoticeKey}`, {
            name: wk.locatorNoticeName
          })]
        }),
        children: [(0, pk.jsx)("div", {
          className: "BoardTiles",
          children: Sk.locatorEntries.map((kk => (0, pk.jsxs)(jk, {
            icon: (0, pk.jsx)(CC, {
              entry: kk
            }),
            name: kk.locatorEntryName,
            selected: kk === Tk,
            locked: !1,
            className: Vk()("LocatorTag", {
              Armed: kk.locatorEntryArmed
            }),
            onSelect: () => {
              ek.select(kk.locatorEntryId)
            },
            children: [(0, pk.jsx)(Fe, {
              entry: kk
            }), !kk.locatorEntryOwned && (0, pk.jsx)(kC, {
              entry: kk,
              coins: Sk.locatorCoins,
              inTile: !0
            })]
          }, kk.locatorEntryId)))
        }), (0, pk.jsx)(XC, {
          view: Ck,
          controller: ek,
          entry: Tk
        })]
      })
    }

    function oC(kk) {
      let {
        loadout: ek,
        codex: Ck,
        locator: Xk
      } = kk;
      return (0, pk.jsxs)(pk.Fragment, {
        children: [(0, pk.jsx)(te, {
          controller: ek
        }), (0, pk.jsx)(Fk, {
          controller: Ck
        }), (0, pk.jsx)(SC, {
          controller: Xk
        })]
      })
    }
    var TC = Ck(46041);
    class wC {
      constructor(kk) {
        this.sendMessageToServer = kk, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(kk, ek) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, ek(), this.notify()
        }), TC.c), this.sendMessageToServer(kk), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const kk of this.listeners) kk()
      }
    }
    var iC = Ck(66590);
    const GC = new Map([
      ["npc_general", Pe],
      ["npc_tentacle_guy", iC]
    ]);

    function VC(kk) {
      const ek = GC.get(kk);
      if (void 0 === ek) return null;
      const Ck = document.createElement("img");
      return Ck.src = ek, Ck.alt = "", Ck.draggable = !1, Ck.style.imageRendering = "pixelated", Ck
    }
    const YC = function() {
      let kk, ek = !1,
        Ck = null,
        Gk = null;
      const Vk = [],
        Yk = kk => {
          for (const ek of Vk) ek !== kk && ek.close();
          (0, ik.A)()
        },
        dk = kk => {
          kk && (0, ik.p)()
        },
        uk = new wC((ek => {
          kk.sendMessageToServer(ek.messageType, ek.data)
        })),
        Kk = new Qe((kk => {
          wk.k.Xd(Ke, kk, !0)
        }), Yk, dk, uk),
        Qk = new Ek((kk => {
          wk.k.Xd(Dk, kk, !0)
        }), Yk, dk),
        Jk = new Oe((kk => {
          wk.k.Xd(me, kk, !0)
        }), Yk, dk, uk);
      Vk.push(Kk, Qk, Jk);
      return {
        onCreate: ek => {
          kk = ek, Ck = (0, ik.P)(null, {
            content: (0, Xk.createElement)(oC, {
              loadout: Kk,
              codex: Qk,
              locator: Jk
            }),
            onClose: () => {
              for (const kk of Vk) kk.close()
            }
          }), Gk = (0, Tk.h)(VC)
        },
        onReceivedMessageFromServer: (kk, ek) => {
          "containmentLoadout" === kk ? Kk.Rd(ek) : "containmentLoadoutClose" === kk ? Kk.isOpen() && (Kk.close(), (0, ik.m)()) : "containmentCodex" === kk ? Qk.Rd(ek) : "containmentLocator" === kk && Jk.Rd(ek)
        },
        pd: () => {
          ek || Sk.b.get("loadingOverlayVisible") || (ek = !0, kk.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var kk, ek;
          null === (kk = Ck) || void 0 === kk || kk(), Ck = null, null === (ek = Gk) || void 0 === ek || ek(), Gk = null;
          for (const Ck of Vk) Ck.dispose();
          uk.dispose()
        }
      }
    }
  },
  39870: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => hk,
      D: () => jk,
      G: () => Dk,
      b: () => Gk,
      f: () => ak,
      g: () => ik,
      h: () => Mk,
      k: () => fk,
      l: () => Rk,
      p: () => rk,
      q: () => bk,
      r: () => nk,
      u: () => Lk,
      y: () => zk
    });
    var Xk = Ck(34);
    const Sk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Tk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      ik = Tk.filter((kk => "docsButton" !== kk)),
      Gk = wk.filter((kk => "aiHelperButton" !== kk)),
      Vk = "codeEditorTutorials",
      Yk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      dk = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let uk = null,
      Kk = null;
    const Qk = new Set,
      Jk = new Set;
    let Pk = null;
    const xk = new Set,
      ck = new Set;

    function Ak() {
      ck.forEach((kk => {
        kk()
      }))
    }

    function yk() {
      if (!uk) {
        const kk = Xk.f.getItem(Vk);
        uk = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return uk
    }

    function Uk(kk) {
      const ek = yk();
      ek[kk] || (uk = {
        ...ek,
        [kk]: !0
      }, Xk.f.setItem(Vk, uk))
    }

    function Rk(kk) {
      return "docsOverview" === kk ? Tk : "aiHelperOverview" === kk ? wk : Kk ? Sk[Kk] : []
    }

    function lk(kk) {
      return ("worldCodeButton" !== kk || !yk().worldCodeIntroShown) && !xk.has(kk)
    }

    function pk(kk) {
      var ek;
      return (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk ? Pk.stepsDone : Qk
    }

    function nk(kk, ek) {
      if (! function(kk) {
          return Pk ? Pk.name === kk : "welcome" === kk
        }(kk) || !lk(ek) || pk(kk).has(ek)) return !1;
      if (Pk) return !0;
      const Ck = Yk[ek];
      return Ck ? !yk()[Ck] || Jk.has(ek) : !yk()[dk[kk]]
    }

    function fk(kk) {
      var ek;
      return null !== (ek = Rk(kk).find((ek => nk(kk, ek)))) && void 0 !== ek ? ek : null
    }

    function Zk(kk) {
      var ek;
      Uk(dk[kk]), (null === (ek = Pk) || void 0 === ek ? void 0 : ek.name) === kk && (Pk = null)
    }

    function ak(kk) {
      const ek = (Pk ? [Pk.name] : ["welcome", "docsOverview"]).find((ek => fk(ek) === kk));
      if (!ek) return;
      pk(ek).add(kk);
      const Ck = Yk[kk];
      Ck && (Uk(Ck), Pk || Jk.add(kk)), null === fk(ek) && Zk(ek), Ak()
    }

    function qk(kk, ek) {
      const Ck = Rk(kk),
        Xk = pk(kk);
      for (let Sk = Ck.indexOf(ek) - 1; Sk >= 0; Sk--)
        if (Xk.has(Ck[Sk]) && lk(Ck[Sk])) return Ck[Sk];
      return null
    }

    function bk(kk, ek) {
      return null !== qk(kk, ek)
    }

    function rk(kk, ek) {
      const Ck = qk(kk, ek);
      Ck && (pk(kk).delete(Ck), Ak())
    }

    function Mk(kk) {
      Zk(kk), "welcome" === kk && Rk("welcome").forEach((kk => {
        const ek = Yk[kk];
        ek && Uk(ek)
      })), Ak()
    }

    function jk(kk) {
      Pk = {
        name: kk,
        stepsDone: new Set
      }, Ak()
    }

    function Lk() {
      (Pk || 0 !== Qk.size || 0 !== Jk.size) && (Pk = null, Qk.clear(), Jk.clear(), Ak())
    }

    function zk(kk, ek) {
      const Ck = ek ? kk : Kk === kk ? null : Kk;
      Ck !== Kk && (Kk = Ck, Ak())
    }

    function hk(kk, ek) {
      xk.has(kk) === ek && (ek ? xk.delete(kk) : xk.add(kk), Ak())
    }

    function Dk(kk) {
      return ck.add(kk), () => {
        ck.delete(kk)
      }
    }
  },
  66458: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66464: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66472: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66480: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66489: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66498: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66507: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66510: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66512: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66514: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66517: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66523: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66531: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66533: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66537: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66545: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66550: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66558: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66562: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66565: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66573: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66580: (kk, ek, Ck) => {
    kk.exports = Ck.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66590: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);