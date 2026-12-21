export const id = 18;
export const ids = [18];
export const modules = {
  39131: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => wk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(1413);

    function wk(kk) {
      let {
        owned: Rk,
        total: jk
      } = kk;
      return jk <= 1 ? null : (0, Qk.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: jk
        }, ((kk, jk) => (0, Qk.jsx)("span", {
          className: Yk()("TierPip", {
            Filled: jk < Rk
          })
        }, jk)))
      })
    }
  },
  38855: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => nk,
      e: () => Sk,
      f: () => qk,
      j: () => Gk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(76),
      wk = jk(94),
      Tk = jk(1847),
      ck = jk(1970),
      yk = jk(1842),
      Uk = jk(1618),
      Ak = jk(1528),
      Ck = jk(38860),
      Ek = jk(1413);

    function Gk(kk) {
      const [Rk, jk] = (0, Qk.useState)((() => (0, Ck.m)(kk)));
      return (0, Qk.useEffect)((() => (jk((0, Ck.m)(kk)), (0, Ck.M)((() => {
        jk((0, Ck.m)(kk))
      })))), [kk]), Rk
    }

    function Lk(kk, Rk) {
      "function" === typeof kk ? kk(Rk) : kk && (kk.current = Rk)
    }

    function Dk(kk) {
      let {
        tutorial: Rk,
        step: jk,
        enabled: rk = !0
      } = kk;
      const Yk = Gk(Rk);
      return rk && Yk === jk
    }

    function bk(kk, Rk) {
      const jk = (0, Ck.n)(kk),
        rk = jk.indexOf(Rk);
      return !jk.slice(rk + 1).some((Rk => (0, Ck.y)(kk, Rk)))
    }

    function Bk(kk, Rk, jk, rk) {
      let {
        tutorial: Yk,
        step: Qk,
        waitForClick: wk = !1,
        onPrevious: Tk
      } = kk;
      const ck = Rk && (0, Ck.v)(Yk, Qk),
        yk = Rk && !bk(Yk, Qk),
        Ak = wk ? rk : jk;
      let Ek = null;
      ck ? Ek = () => {
        null === Tk || void 0 === Tk || Tk(), (0, Ck.r)(Yk, Qk)
      } : yk && (Ek = () => {
        (0, Ck.l)(Yk)
      }), (0, Uk.y)("popup", null !== Ak && void 0 !== Ak ? Ak : jk, Ek, Rk && null !== Ak, null, ck ? void 0 : "controller:menusSkipTutorial")
    }

    function Ik(kk) {
      let {
        tutorial: Rk,
        step: jk,
        text: rk,
        waitForClick: Yk = !1,
        onPrevious: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)(), Tk = bk(Rk, jk);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialStepText",
          children: rk
        }), (0, Ek.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Ck.v)(Rk, jk) && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Qk || void 0 === Qk || Qk(), (0, Ck.r)(Rk, jk)
            },
            children: wk("tutorial:back")
          }), !Yk && (0, Ek.jsx)(ck.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.f)(jk)
            },
            padDefaultFocus: !0,
            children: wk(Tk ? "tutorial:done" : "tutorial:next")
          }), !Tk && (0, Ek.jsx)(ck.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Ck.l)(Rk)
            },
            children: wk("tutorial:skip")
          })]
        })]
      })
    }
    const dk = 6;

    function lk(kk) {
      let {
        rect: Rk,
        margin: jk
      } = kk;
      const rk = Math.max(0, Rk.top - jk),
        Yk = Rk.bottom + jk,
        Qk = Math.max(0, Rk.left - jk),
        wk = Rk.right + jk;
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Yk,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: 0,
            width: Qk,
            height: Yk - rk
          }
        }), (0, Ek.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rk,
            left: wk,
            right: 0,
            height: Yk - rk
          }
        })]
      })
    }

    function Sk(kk) {
      let {
        target: Rk,
        placement: jk,
        boxRef: rk,
        className: ck,
        spotlight: Uk = !0,
        spotlightMargin: Ak = dk,
        children: Ck
      } = kk;
      const {
        getArrowProps: Gk,
        getTooltipProps: Lk,
        setTooltipRef: Dk,
        setTriggerRef: bk,
        update: Bk
      } = (0, Tk.d)({
        placement: jk,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Ak]
      });
      (0, Qk.useLayoutEffect)((() => {
        bk(Rk)
      }), [Rk, bk]);
      const Ik = function(kk, Rk) {
        const [jk, rk] = (0, Qk.useState)(null);
        return (0, Qk.useEffect)((() => {
          if (!Rk || !kk) return void rk(null);
          let jk = 0,
            Yk = null;
          const Qk = () => {
            const Rk = kk.getBoundingClientRect();
            Yk && Rk.left === Yk.left && Rk.top === Yk.top && Rk.width === Yk.width && Rk.height === Yk.height || (Yk = Rk, rk(Rk)), jk = requestAnimationFrame(Qk)
          };
          return Qk(), () => {
            cancelAnimationFrame(jk)
          }
        }), [kk, Rk]), jk
      }(Rk, Uk);
      (0, Qk.useEffect)((() => {
        null === Bk || void 0 === Bk || Bk()
      }), [Ik, Bk]), (0, Qk.useEffect)((() => {
        if (Uk || !Rk || !Bk) return;
        const kk = new ResizeObserver((() => {
          Bk()
        }));
        return kk.observe(Rk), Rk.parentElement && kk.observe(Rk.parentElement), () => {
          kk.disconnect()
        }
      }), [Rk, Uk, Bk]), (0, Qk.useEffect)((() => {
        Uk && (null === Rk || void 0 === Rk || Rk.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Rk, Uk]);
      const Sk = (0, Qk.useCallback)((kk => {
        Dk(kk), rk && (rk.current = kk)
      }), [Dk, rk]);
      return (0, wk.createPortal)((0, Ek.jsxs)(Ek.Fragment, {
        children: [Ik && (0, Ek.jsx)(lk, {
          rect: Ik,
          margin: Ak
        }), (0, Ek.jsxs)("div", {
          ref: Sk,
          ...Lk({
            className: Yk()("tooltip-container SmallTextLight TutorialStep", ck)
          }),
          children: [Ck, (0, Ek.jsx)("div", {
            ...Gk({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yk.i)())
    }
    const qk = (0, Qk.forwardRef)((function(kk, Rk) {
      let {
        placement: jk = "right",
        children: rk,
        ...Yk
      } = kk;
      const wk = Dk(Yk),
        Tk = (0, Qk.useRef)(null),
        ck = (0, Qk.useRef)(null);
      Bk(Yk, wk, Tk, ck);
      const [yk, Uk] = (0, Qk.useState)(null), Ak = rk.ref, Ck = (0, Qk.useCallback)((kk => {
        ck.current = kk, Uk(kk), Lk(Rk, kk), Lk(Ak, kk)
      }), [Rk, Ak]);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Qk.cloneElement)(rk, {
          ref: Ck
        }), wk && (0, Ek.jsx)(Sk, {
          target: yk,
          placement: jk,
          boxRef: Tk,
          children: (0, Ek.jsx)(Ik, {
            ...Yk
          })
        })]
      })
    }));

    function nk(kk) {
      const Rk = Dk(kk),
        jk = (0, Qk.useRef)(null);
      return Bk(kk, Rk, jk, null), Rk ? (0, wk.createPortal)((0, Ek.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Ek.jsx)("div", {
          ref: jk,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Ek.jsx)(Ik, {
            ...kk
          })
        })
      }), (0, yk.i)()) : null
    }
  },
  66511: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => rk
    });
    class rk {
      constructor(kk, Rk, jk) {
        this.EA = kk, this.beforeOpen = Rk, this.afterClose = jk, this.open = !1, this.dE = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.dE && (this.open = !0, this.beforeOpen(this), this.emit())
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
        this.open = !1, this.emit(), this.dE = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.dE || (this.snapshot = this.buildSnapshot(), this.EA(this.snapshot))
      }
    }
  },
  66387: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => Aj
    });
    var rk = jk(76);
    var Yk = jk(21),
      Qk = jk(2753),
      wk = jk(29),
      Tk = jk(4343),
      ck = jk(1383),
      yk = jk.n(ck),
      Uk = jk(1963),
      Ak = jk(1528),
      Ck = jk(6988),
      Ek = jk(1990),
      Gk = jk(1970),
      Lk = jk(2757),
      Dk = jk(1842),
      bk = jk(2571),
      Bk = jk(2663),
      Ik = jk(163);
    const dk = jk(66393),
      lk = Object.fromEntries(dk.keys().map((kk => [kk.replace(/^\.\/(.*)\.webp$/, "$1"), dk(kk)]))),
      Sk = new Set;

    function qk(kk, Rk) {
      const jk = Rk ? kk : `${kk}-uncaught`,
        rk = (0, Ik.b)(lk, jk);
      return void 0 !== rk || Sk.has(jk) || (Sk.add(jk), console.warn(`Containment Breach has no mugshot ${jk}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), rk
    }
    var nk = jk(1413);
    const Kk = "containmentBreach",
      ak = "Gold Coin";

    function pk(kk) {
      let {
        open: Rk,
        onDismiss: jk,
        title: rk,
        className: Yk,
        decor: Qk,
        headerExtra: wk,
        status: Tk,
        statusRefused: ck = !1,
        children: Uk
      } = kk;
      const Ak = `${Yk}Title`;
      return (0, nk.jsx)(Ck.e, {
        show: Rk,
        close: jk,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, nk.jsxs)("section", {
          className: yk()("ContainmentBoardPanel", Yk),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Ak,
          children: [Qk && (0, nk.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Qk
          }), (0, nk.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, nk.jsx)("h2", {
              id: Ak,
              className: "VisuallyHidden",
              children: rk
            }), wk, (0, nk.jsx)(Gk.f, {
              onClick: jk
            })]
          }), (0, nk.jsx)("div", {
            className: "BoardBody",
            children: Uk
          }), void 0 !== Tk && (0, nk.jsx)("footer", {
            className: yk()("BoardStatus", {
              Refused: ck
            }),
            children: Tk
          })]
        })
      })
    }

    function zk(kk) {
      let {
        itemName: Rk
      } = kk;
      return (0, nk.jsx)(Lk.c, {
        itemName: Rk,
        amount: 0
      })
    }

    function Fk(kk) {
      let {
        anomalyId: Rk,
        caught: jk
      } = kk;
      const Yk = (0, rk.useRef)(null);
      return (0, Ek.d)(Yk, !jk), (0, nk.jsx)("span", {
        ref: Yk,
        className: yk()("BoardMugshot", {
          Uncaught: !jk
        }),
        children: (0, nk.jsx)("img", {
          src: qk(Rk, jk),
          alt: "",
          draggable: !1
        })
      })
    }

    function Hk(kk) {
      let {
        itemName: Rk,
        amount: jk,
        held: rk,
        inTile: Yk = !1
      } = kk;
      return (0, nk.jsx)(Dk.c, {
        delayShow: 200,
        hoverOnly: Yk,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, nk.jsx)(tk, {
          itemName: Rk,
          amount: jk,
          held: rk
        }),
        children: (0, nk.jsxs)("span", {
          className: yk()("BoardChip", {
            Short: void 0 !== rk && rk < jk
          }),
          children: [(0, nk.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, nk.jsx)(zk, {
              itemName: Rk
            })
          }), jk.toLocaleString()]
        })
      })
    }
    const Zk = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function tk(kk) {
      var Rk;
      let {
        itemName: jk,
        amount: rk,
        held: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), wk = (0, Bk.h)("itemInfo", (kk => kk[jk])), {
        lore: Tk,
        droppedBy: ck
      } = function(kk) {
        if ("string" !== typeof kk) return {
          lore: kk,
          droppedBy: null
        };
        const Rk = Zk.exec(kk);
        return null === Rk ? {
          lore: kk,
          droppedBy: null
        } : {
          lore: "" === Rk[1] ? void 0 : Rk[1],
          droppedBy: Rk[2]
        }
      }(null === wk || void 0 === wk ? void 0 : wk.description);
      return (0, nk.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, nk.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, nk.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, nk.jsx)(zk, {
              itemName: jk
            })
          }), (0, nk.jsx)(bk.e, {
            text: null !== (Rk = null === wk || void 0 === wk ? void 0 : wk.displayName) && void 0 !== Rk ? Rk : jk,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Tk || null !== ck) && (0, nk.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Tk && (0, nk.jsx)(bk.e, {
            text: Tk,
            className: "BoardChipTooltipDescription"
          }), null !== ck && (0, nk.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, nk.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Qk(`${Kk}:chipDroppedBy`)
            }), ck]
          })]
        }), void 0 !== Yk && (0, nk.jsxs)("div", {
          className: yk()("BoardChipTooltipHeld", {
            Short: Yk < rk
          }),
          children: [(0, nk.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Qk(`${Kk}:chipYouHave`)
          }), (0, nk.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, nk.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: Yk.toLocaleString()
            }), ` / ${rk.toLocaleString()}`]
          }), (0, nk.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, nk.jsx)("span", {
              style: {
                width: (rk > 0 ? 100 * Math.min(1, Yk / rk) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Xk(kk) {
      let {
        icon: Rk,
        name: jk,
        selected: rk,
        locked: Yk,
        className: Qk,
        buttonRef: wk,
        onSelect: Tk,
        children: ck
      } = kk;
      return (0, nk.jsxs)("button", {
        ref: wk,
        type: "button",
        className: yk()("BoardTile", Qk, {
          Selected: rk,
          Locked: Yk
        }),
        onClick: Tk,
        children: [(0, nk.jsx)("span", {
          className: "BoardTileIcon",
          children: Rk
        }), (0, nk.jsx)("span", {
          className: "BoardTileName",
          children: jk
        }), ck]
      })
    }

    function xk(kk) {
      let {
        icon: Rk,
        name: jk,
        children: rk
      } = kk;
      return (0, nk.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, nk.jsx)("span", {
          className: "BoardDetailIcon",
          children: Rk
        }), (0, nk.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, nk.jsx)("h3", {
            children: jk
          }), (0, nk.jsx)("span", {
            className: "BoardDetailStatus",
            children: rk
          })]
        })]
      })
    }

    function Jk(kk) {
      let {
        coins: Rk,
        children: jk
      } = kk;
      return (0, nk.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, nk.jsx)(Hk, {
          itemName: ak,
          amount: Rk
        }), jk]
      })
    }
    var Nk = jk(66511);
    const vk = "containmentCodexView";
    class fk extends Nk.b {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = kk => {
          this.selectedId = kk, this.emit()
        }
      }
      xA(kk) {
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
    const ik = {
        codexAnyDifficulty: `${Kk}:codexNeedsAny`,
        codexNormalOnly: `${Kk}:codexNeedsNormal`,
        codexHardOnly: `${Kk}:codexNeedsHard`
      },
      Vk = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      sk = {
        codexContained: `${Kk}:codexContainedBadge`,
        codexEncountered: `${Kk}:codexEncounteredBadge`,
        codexUnidentified: `${Kk}:codexUnidentifiedBadge`
      },
      uk = ["94%", "81%", "88%", "46%", "72%"];

    function Pk(kk) {
      let {
        entry: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)();
      return (0, nk.jsx)("span", {
        className: yk()("BoardBadge", Vk[Rk.codexEntryState]),
        children: jk(sk[Rk.codexEntryState])
      })
    }

    function mk(kk) {
      const {
        t: Rk
      } = (0, Ak.D)();
      return "codexUnidentified" === kk.codexEntryState ? Rk(`${Kk}:codexUnidentifiedName`) : kk.codexEntryName
    }

    function hk(kk) {
      let {
        entry: Rk
      } = kk;
      return "codexUnidentified" === Rk.codexEntryState ? (0, nk.jsx)(zk, {
        itemName: "Book"
      }) : (0, nk.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, nk.jsx)(Fk, {
          anomalyId: Rk.codexEntryId,
          caught: "codexContained" === Rk.codexEntryState
        }), (0, nk.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gk(kk) {
      let {
        entry: Rk,
        selected: jk,
        onSelect: rk
      } = kk;
      const Yk = "codexUnidentified" === Rk.codexEntryState;
      return (0, nk.jsxs)(Xk, {
        icon: (0, nk.jsx)(hk, {
          entry: Rk
        }),
        name: mk(Rk),
        selected: jk,
        locked: Yk,
        className: yk()("CodexFolder", Vk[Rk.codexEntryState]),
        onSelect: () => {
          rk(Rk.codexEntryId)
        },
        children: [!Yk && (0, nk.jsx)(Pk, {
          entry: Rk
        }), Yk && (0, nk.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ek(kk) {
      let {
        count: Rk
      } = kk;
      const jk = [];
      for (let rk = Math.min(Rk, 25); rk > 0; rk -= 5) jk.push(Math.min(rk, 5));
      return (0, nk.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: jk.map(((kk, Rk) => (0, nk.jsx)("span", {
          className: yk()("CodexTallyGroup", {
            Gate: 5 === kk
          }),
          children: Array.from({
            length: Math.min(kk, 4)
          }, ((kk, Rk) => (0, nk.jsx)("span", {
            className: "CodexTallyMark"
          }, Rk)))
        }, Rk)))
      })
    }

    function Wk(kk) {
      let {
        contained: Rk,
        total: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return (0, nk.jsxs)("div", {
        className: "CodexProgress",
        children: [rk(`${Kk}:codexProgress`, {
          contained: String(Rk),
          total: String(jk)
        }), (0, nk.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, nk.jsx)("span", {
            style: {
              width: Rk / jk * 100 + "%"
            }
          })
        })]
      })
    }

    function Ok(kk) {
      let {
        entry: Rk,
        fileNumber: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)(), Yk = "codexContained" === Rk.codexEntryState;
      return (0, nk.jsx)("section", {
        className: "BoardDetail",
        children: (0, nk.jsxs)("article", {
          className: yk()("CodexDossier", Vk[Rk.codexEntryState]),
          children: [(0, nk.jsx)("span", {
            className: "CodexFileNumber",
            children: rk(`${Kk}:codexFileNumber`, {
              number: String(jk).padStart(3, "0")
            })
          }), (0, nk.jsx)(xk, {
            icon: (0, nk.jsx)(hk, {
              entry: Rk
            }),
            name: mk(Rk),
            children: (0, nk.jsx)(Pk, {
              entry: Rk
            })
          }), Yk && (0, nk.jsxs)(nk.Fragment, {
            children: [(0, nk.jsx)("p", {
              className: "BoardDescription",
              children: Rk.codexEntryLore
            }), (0, nk.jsxs)("p", {
              className: "CodexTally",
              children: [rk(`${Kk}:codexContainments`, {
                count: String(Rk.codexEntryContainedCount)
              }), (0, nk.jsx)(ek, {
                count: Rk.codexEntryContainedCount
              })]
            }), (0, nk.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: rk(`${Kk}:codexContainedBadge`)
            })]
          }), !Yk && (0, nk.jsxs)(nk.Fragment, {
            children: [(0, nk.jsxs)("div", {
              className: "CodexRedaction",
              children: [uk.map((kk => (0, nk.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: kk
                }
              }, kk))), (0, nk.jsx)("p", {
                className: "CodexRedacted",
                children: rk(`${Kk}:codexRedacted`)
              })]
            }), "" !== Rk.codexEntryHint && (0, nk.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, nk.jsx)("h4", {
                children: rk(`${Kk}:codexHintLabel`)
              }), (0, nk.jsx)("p", {
                children: Rk.codexEntryHint
              })]
            }), (0, nk.jsx)("p", {
              className: "CodexClearance",
              children: rk(ik[Rk.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function Mk(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Uk.h)(vk, Rk.getSnapshot()),
        {
          t: rk
        } = (0, Ak.D)();
      if (0 === jk.entries.length) return null;
      const Yk = jk.entries.find((kk => kk.codexEntryId === jk.selectedId)),
        Qk = jk.entries.filter((kk => "codexContained" === kk.codexEntryState)).length,
        wk = jk.entries.map((kk => kk.codexEntryId)).sort().indexOf(Yk.codexEntryId) + 1;
      return (0, nk.jsxs)(pk, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk(`${Kk}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, nk.jsx)(Wk, {
          contained: Qk,
          total: jk.entries.length
        }),
        children: [(0, nk.jsx)("div", {
          className: "BoardTiles",
          children: jk.entries.map((kk => (0, nk.jsx)(gk, {
            entry: kk,
            selected: kk === Yk,
            onSelect: Rk.select
          }, kk.codexEntryId)))
        }), (0, nk.jsx)(Ok, {
          entry: Yk,
          fileNumber: wk
        })]
      })
    }
    var kR = jk(472),
      RR = jk(39131);
    class jR extends Nk.b {
      constructor(kk, Rk, jk, rk, Yk, Qk) {
        super(kk, Rk, jk), this.requests = rk, this.toRequest = Yk, this.predict = Qk, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = kk => {
          this.selectedId = kk, this.emit()
        }, this.act = (kk, Rk) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(kk, Rk), this.rollBack)) return;
          const jk = this.predict(this.board, kk, Rk);
          null !== jk && (this.board = jk.board, this.notice = jk.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = rk.subscribe((() => {
          this.emit()
        }))
      }
      xA(kk) {
        const Rk = this.messageOpens(kk);
        if (Rk && this.open) return this.board === this.confirmed && (this.board = kk), this.confirmed = kk, void this.emit();
        this.board = kk, this.confirmed = kk;
        const jk = this.requests.settle();
        if (Rk) return this.notice = null, this.selectedId = this.openingSelection(kk), void this.show();
        const rk = this.messageNotice(kk);
        (null !== rk || jk) && (this.notice = rk), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function rR(kk, Rk) {
      return kk.loadoutCoins >= Rk.loadoutCostCoins && Rk.loadoutCostParts.every((Rk => function(kk, Rk) {
        return YR(kk, Rk).loadoutHeldPartAmount
      }(kk, Rk.loadoutPartCurrency) >= Rk.loadoutPartAmount))
    }

    function YR(kk, Rk) {
      return kk.loadoutHeldParts.find((kk => kk.loadoutHeldPartCurrency === Rk))
    }

    function QR(kk, Rk) {
      return kk.loadoutSlots.find((kk => kk.loadoutSlotKind === Rk))
    }

    function wR(kk) {
      return kk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)).length >= kk.loadoutMaxPerks
    }

    function TR(kk, Rk, jk) {
      for (const Yk of kk.loadoutSlots) {
        const rk = Yk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === jk));
        if (rk) return "loadoutArmour" === Yk.loadoutSlotKind ? yR(kk, Yk, rk, Rk) : cR(kk, Yk, rk, Rk)
      }
      const rk = kk.loadoutPerks.find((kk => kk.loadoutPerkId === jk));
      return rk ? function(kk, Rk, jk) {
        const rk = Rk.loadoutPerkOwned,
          Yk = Rk.loadoutPerkEquipped,
          Qk = Rk.loadoutPerkName,
          wk = wR(kk);
        if ("loadoutUnlock" === jk) {
          if (rk || !rR(kk, Rk.loadoutPerkCost)) return null;
          const jk = {
            ...Rk,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !wk
          };
          return {
            board: AR(CR(kk, Rk.loadoutPerkCost), jk),
            notice: ER(wk ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Qk)
          }
        }
        if ("loadoutUpgrade" === jk || !rk || "loadoutEquip" === jk === Yk || !Yk && wk) return null;
        return {
          board: AR(kk, {
            ...Rk,
            loadoutPerkEquipped: !Yk
          }),
          notice: ER(Yk ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Qk)
        }
      }(kk, rk, Rk) : null
    }

    function cR(kk, Rk, jk, rk) {
      const Yk = jk.loadoutOptionOwnedTier,
        Qk = jk.loadoutOptionName;
      if ("loadoutEquip" === rk) return 0 === Yk ? null : {
        board: UR(kk, Rk, jk.loadoutOptionId, null),
        notice: ER("loadoutNoticeEquipped", Qk)
      };
      const wk = "loadoutUnlock" === rk;
      if (wk && 0 !== Yk || "loadoutUpgrade" === rk && (0 === Yk || Yk >= jk.loadoutOptionTiers.length) || "loadoutUnequip" === rk) return null;
      const Tk = jk.loadoutOptionTiers[Yk].loadoutTierCost;
      if (!rR(kk, Tk)) return null;
      const ck = {
          ...jk,
          loadoutOptionOwnedTier: Yk + 1
        },
        yk = wk ? jk.loadoutOptionId : Rk.loadoutSlotEquippedId;
      return {
        board: UR(CR(kk, Tk), Rk, yk, ck),
        notice: wk ? ER("loadoutNoticeUnlocked", Qk) : ER("loadoutNoticeUpgraded", Qk, Yk + 1)
      }
    }

    function yR(kk, Rk, jk, rk) {
      const Yk = jk.loadoutOptionOwnedTier > 0,
        Qk = jk.loadoutOptionName;
      if ("loadoutEquip" === rk && Yk) return {
        board: UR(kk, Rk, jk.loadoutOptionId, null),
        notice: ER("loadoutNoticeEquipped", Qk)
      };
      const wk = jk.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== rk || Yk || !rR(kk, wk) ? null : {
        board: UR(CR(kk, wk), Rk, jk.loadoutOptionId, {
          ...jk,
          loadoutOptionOwnedTier: 1
        }),
        notice: ER("loadoutNoticeUnlocked", Qk)
      }
    }

    function UR(kk, Rk, jk, rk) {
      const Yk = {
        ...Rk,
        loadoutSlotEquippedId: jk,
        loadoutSlotOptions: Rk.loadoutSlotOptions.map((kk => null !== rk && kk.loadoutOptionId === rk.loadoutOptionId ? rk : kk))
      };
      return {
        ...kk,
        loadoutSlots: kk.loadoutSlots.map((kk => kk === Rk ? Yk : kk))
      }
    }

    function AR(kk, Rk) {
      return {
        ...kk,
        loadoutPerks: kk.loadoutPerks.map((kk => kk.loadoutPerkId === Rk.loadoutPerkId ? Rk : kk))
      }
    }

    function CR(kk, Rk) {
      return {
        ...kk,
        loadoutCoins: kk.loadoutCoins - Rk.loadoutCostCoins,
        loadoutHeldParts: kk.loadoutHeldParts.map((kk => {
          const jk = Rk.loadoutCostParts.find((Rk => Rk.loadoutPartCurrency === kk.loadoutHeldPartCurrency));
          return jk ? {
            ...kk,
            loadoutHeldPartAmount: kk.loadoutHeldPartAmount - jk.loadoutPartAmount
          } : kk
        }))
      }
    }

    function ER(kk, Rk) {
      return {
        loadoutNoticeKey: kk,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Rk,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const GR = "containmentLoadoutView";
    class LR extends jR {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, jk, rk, ((kk, Rk) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: kk,
            loadoutOptionId: Rk
          }
        })), TR), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = kk => {
          this.slot = kk, this.selectedId = DR(this.board, kk), this.emit()
        }
      }
      messageOpens(kk) {
        return kk.loadoutMessageOpens
      }
      messageNotice(kk) {
        return kk.loadoutNotice
      }
      openingSelection(kk) {
        return DR(kk, this.slot)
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

    function DR(kk, Rk) {
      if ("loadoutPerks" === Rk) {
        var jk;
        const Rk = kk.loadoutPerks;
        return (null !== (jk = Rk.find((kk => kk.loadoutPerkEquipped))) && void 0 !== jk ? jk : Rk[0]).loadoutPerkId
      }
      return QR(kk, Rk).loadoutSlotEquippedId
    }
    const bR = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var BR = jk(38855),
      IR = jk(1618);
    const dR = {
        loadoutPrimary: `${Kk}:loadoutSlotPrimary`,
        loadoutSecondary: `${Kk}:loadoutSlotSecondary`,
        loadoutOffensive: `${Kk}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Kk}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Kk}:loadoutSlotArmour`,
        loadoutPerks: `${Kk}:loadoutSlotPerks`
      },
      lR = {
        section: "right",
        lE: "bottom",
        act: "top"
      },
      SR = (0, rk.createContext)({
        step: null,
        targetRef: () => {}
      });

    function qR() {
      const {
        step: kk,
        targetRef: Rk
      } = (0, rk.useContext)(SR);
      return (jk, rk) => (null === kk || void 0 === kk ? void 0 : kk.kind) === jk && kk.id === rk ? Rk : void 0
    }

    function nR(kk, Rk) {
      const jk = Rk.loadoutTargetId;
      if ("loadoutPerks" === Rk.loadoutTargetSection) {
        const Rk = kk.loadoutPerks.find((kk => kk.loadoutPerkId === jk));
        return {
          name: Rk.loadoutPerkName,
          owned: Rk.loadoutPerkOwned,
          equipped: Rk.loadoutPerkEquipped
        }
      }
      const rk = QR(kk, Rk.loadoutTargetSection),
        Yk = rk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === jk));
      return {
        name: Yk.loadoutOptionName,
        owned: Yk.loadoutOptionOwnedTier > 0,
        equipped: rk.loadoutSlotEquippedId === jk
      }
    }

    function KR(kk, Rk, jk, rk) {
      const [Yk, Qk] = kk(`${Kk}:${Rk}`, {
        [jk]: "\x01"
      }).split("\x01");
      return (0, nk.jsxs)(nk.Fragment, {
        children: [Yk, (0, nk.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: rk
        }), Qk]
      })
    }

    function aR(kk) {
      let {
        view: Rk,
        onDismiss: jk,
        children: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), wk = Rk.loadout, Tk = Rk.open ? wk.loadoutWalkthrough.map((kk => ({
        target: kk,
        info: nR(wk, kk)
      }))).find((kk => {
        let {
          info: Rk
        } = kk;
        return !Rk.equipped
      })) : void 0;
      let ck = null,
        yk = null;
      if (void 0 !== Tk) {
        const {
          target: kk,
          info: jk
        } = Tk;
        Rk.slot !== kk.loadoutTargetSection ? (ck = {
          kind: "section",
          id: kk.loadoutTargetSection
        }, yk = KR(Qk, "loadoutWalkthroughSection", "section", Qk(dR[kk.loadoutTargetSection]))) : Rk.selectedId !== kk.loadoutTargetId ? (ck = {
          kind: "lE",
          id: kk.loadoutTargetId
        }, yk = KR(Qk, "loadoutWalkthroughPick", "name", jk.name)) : (ck = {
          kind: "act",
          id: kk.loadoutTargetId
        }, yk = KR(Qk, jk.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", jk.name))
      }
      const Uk = null === ck ? null : function(kk) {
          return `${kk.kind}:${kk.id}`
        }(ck),
        [Ck, Ek] = (0, rk.useState)(null),
        Gk = (0, rk.useCallback)((kk => {
          Ek((Rk => null !== kk ? {
            key: Uk,
            node: kk
          } : (null === Rk || void 0 === Rk ? void 0 : Rk.key) === Uk ? null : Rk))
        }), [Uk]),
        Lk = null !== Uk && (null === Ck || void 0 === Ck ? void 0 : Ck.key) === Uk ? Ck.node : null;
      return (0, nk.jsxs)(SR.Provider, {
        value: {
          step: ck,
          targetRef: Gk
        },
        children: [Yk, null !== ck && null !== Lk && (0, nk.jsx)(pR, {
          target: Lk,
          placement: lR[ck.kind],
          onDismiss: jk,
          children: yk
        }, Uk)]
      })
    }

    function pR(kk) {
      let {
        target: Rk,
        placement: jk,
        onDismiss: Yk,
        children: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)(), Tk = (0, rk.useRef)(Rk);
      return Tk.current = Rk, (0, IR.y)("popup", Tk, Yk), (0, nk.jsxs)(BR.e, {
        target: Rk,
        placement: jk,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, nk.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, nk.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: bR,
            alt: "",
            draggable: !1
          }), (0, nk.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: wk(`${Kk}:operatorName`)
          }), (0, nk.jsx)(Gk.f, {
            onClick: Yk,
            ariaLabel: wk(`${Kk}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, nk.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Qk
        })]
      })
    }
    const zR = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function FR(kk) {
      let {
        cost: Rk,
        loadout: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)();
      return Rk.loadoutCostCoins <= 0 && 0 === Rk.loadoutCostParts.length ? (0, nk.jsx)("span", {
        className: "LoadoutCost",
        children: rk(`${Kk}:loadoutFree`)
      }) : (0, nk.jsxs)("span", {
        className: "LoadoutCost",
        children: [Rk.loadoutCostCoins > 0 && (0, nk.jsx)(Hk, {
          itemName: ak,
          amount: Rk.loadoutCostCoins,
          held: jk.loadoutCoins
        }), Rk.loadoutCostParts.map((kk => {
          const Rk = YR(jk, kk.loadoutPartCurrency);
          return (0, nk.jsx)(Hk, {
            itemName: Rk.loadoutHeldPartItem,
            amount: kk.loadoutPartAmount,
            held: Rk.loadoutHeldPartAmount
          }, kk.loadoutPartCurrency)
        }))]
      })
    }
    const HR = {
      loadoutStatFireRate: `${Kk}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Kk}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Kk}:loadoutUnitSeconds`
    };

    function ZR(kk) {
      return "loadoutStatPotency" === kk.loadoutStatKind ? (0, kR.K)(kk.loadoutStatValue) : String(kk.loadoutStatValue)
    }

    function oR(kk) {
      var Rk;
      let {
        option: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)(), Yk = jk.loadoutOptionTiers, Qk = null === (Rk = Yk[0]) || void 0 === Rk ? void 0 : Rk.loadoutTierStats.map((kk => kk.loadoutStatKind));
      if (!Qk || 0 === Qk.length) return null;
      const wk = jk.loadoutOptionOwnedTier,
        Tk = (kk, Rk) => {
          var jk;
          return null === (jk = Yk[kk]) || void 0 === jk ? void 0 : jk.loadoutTierStats.find((kk => kk.loadoutStatKind === Rk))
        };
      return (0, nk.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, nk.jsx)("thead", {
          children: (0, nk.jsxs)("tr", {
            children: [(0, nk.jsx)("th", {}), Yk.map(((kk, Rk) => (0, nk.jsx)("th", {
              className: yk()({
                Current: Rk + 1 === wk,
                Next: Rk === wk
              }),
              children: rk(`${Kk}:loadoutTier`, {
                tier: (0, kR.K)(Rk + 1)
              })
            }, Rk)))]
          })
        }), (0, nk.jsx)("tbody", {
          children: Qk.map((kk => {
            const Rk = HR[kk];
            return (0, nk.jsxs)("tr", {
              children: [(0, nk.jsxs)("th", {
                scope: "row",
                children: [rk(`${Kk}:${kk}`), Rk && (0, nk.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: rk(Rk)
                })]
              }), Yk.map(((Rk, jk) => {
                const rk = Tk(jk, kk),
                  Yk = jk > 0 ? Tk(jk - 1, kk) : void 0,
                  Qk = rk && Yk ? rk.loadoutStatValue - Yk.loadoutStatValue : 0,
                  ck = zR.has(kk) ? Qk < 0 : Qk > 0,
                  Uk = jk === wk;
                return (0, nk.jsxs)("td", {
                  className: yk()({
                    Current: jk + 1 === wk,
                    Next: Uk,
                    Gain: ck,
                    Owned: jk < wk
                  }),
                  children: [Uk && ck && (0, nk.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Qk < 0 ? "\u25bc" : "\u25b2"
                  }), rk ? ZR(rk) : "-"]
                }, jk)
              }))]
            }, kk)
          }))
        })]
      })
    }

    function tR(kk) {
      let {
        view: Rk,
        controller: jk,
        slot: rk,
        option: Yk
      } = kk;
      const {
        t: Qk
      } = (0, Ak.D)(), wk = Rk.loadout, Tk = Yk.loadoutOptionOwnedTier, ck = Yk.loadoutOptionTiers.length, yk = rk.loadoutSlotEquippedId === Yk.loadoutOptionId, Uk = Tk < ck ? Yk.loadoutOptionTiers[Tk].loadoutTierCost : null, Ck = null !== Uk && rR(wk, Uk), Ek = Yk.loadoutOptionId, Lk = qR();
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)(xR, {
          icon: Yk.loadoutOptionIcon,
          name: Yk.loadoutOptionName,
          status: 0 === Tk ? Qk(`${Kk}:loadoutLocked`) : ck > 1 ? Qk(`${Kk}:loadoutTier`, {
            tier: (0, kR.K)(Tk)
          }) : null,
          locked: 0 === Tk,
          equipped: yk
        }), (0, nk.jsx)("p", {
          className: "BoardDescription",
          children: Yk.loadoutOptionDescription
        }), (0, nk.jsx)(oR, {
          option: Yk
        }), (0, nk.jsxs)("div", {
          ref: Lk("act", Ek),
          className: "BoardActions",
          children: [null !== Uk && (0, nk.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, nk.jsx)(FR, {
              cost: Uk,
              loadout: wk
            }), (0, nk.jsx)(Gk.j, {
              disabled: !Ck || Rk.pending,
              onClick: () => {
                jk.act(0 === Tk ? "loadoutUnlock" : "loadoutUpgrade", Ek)
              },
              children: 0 === Tk ? Qk(`${Kk}:loadoutUnlock`) : Qk(`${Kk}:loadoutUpgrade`, {
                tier: (0, kR.K)(Tk + 1)
              })
            })]
          }), null === Uk && ck > 1 && (0, nk.jsx)("span", {
            className: "BoardHint",
            children: Qk(`${Kk}:loadoutMaxed`)
          }), Tk > 0 && !yk && (0, nk.jsx)(Gk.d, {
            disabled: Rk.pending,
            onClick: () => {
              jk.act("loadoutEquip", Ek)
            },
            children: Qk(`${Kk}:loadoutEquip`)
          })]
        })]
      })
    }

    function XR(kk) {
      let {
        view: Rk,
        controller: jk,
        perk: rk
      } = kk;
      const {
        t: Yk
      } = (0, Ak.D)(), Qk = Rk.loadout, wk = wR(Qk), Tk = rk.loadoutPerkId, ck = qR();
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)(xR, {
          icon: rk.loadoutPerkIcon,
          name: rk.loadoutPerkName,
          status: rk.loadoutPerkOwned ? null : Yk(`${Kk}:loadoutLocked`),
          locked: !rk.loadoutPerkOwned,
          equipped: rk.loadoutPerkEquipped
        }), (0, nk.jsx)("p", {
          className: "BoardDescription",
          children: rk.loadoutPerkDescription
        }), (0, nk.jsxs)("div", {
          ref: ck("act", Tk),
          className: "BoardActions",
          children: [!rk.loadoutPerkOwned && (0, nk.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, nk.jsx)(FR, {
              cost: rk.loadoutPerkCost,
              loadout: Qk
            }), (0, nk.jsx)(Gk.j, {
              disabled: !rR(Qk, rk.loadoutPerkCost) || Rk.pending,
              onClick: () => {
                jk.act("loadoutUnlock", Tk)
              },
              children: Yk(`${Kk}:loadoutUnlock`)
            })]
          }), rk.loadoutPerkOwned && !rk.loadoutPerkEquipped && (0, nk.jsx)(Gk.d, {
            disabled: wk || Rk.pending,
            onClick: () => {
              jk.act("loadoutEquip", Tk)
            },
            children: Yk(`${Kk}:loadoutEquip`)
          }), rk.loadoutPerkOwned && !rk.loadoutPerkEquipped && wk && (0, nk.jsx)("span", {
            className: "BoardHint",
            children: Yk(`${Kk}:loadoutSocketsFullHint`)
          }), rk.loadoutPerkEquipped && (0, nk.jsx)(Gk._, {
            disabled: Rk.pending,
            onClick: () => {
              jk.act("loadoutUnequip", Tk)
            },
            children: Yk(`${Kk}:loadoutUnequip`)
          })]
        })]
      })
    }

    function xR(kk) {
      let {
        icon: Rk,
        name: jk,
        status: rk,
        locked: Yk,
        equipped: Qk
      } = kk;
      const {
        t: wk
      } = (0, Ak.D)();
      return (0, nk.jsxs)(xk, {
        icon: (0, nk.jsx)(zk, {
          itemName: Rk
        }),
        name: jk,
        children: [null !== rk && (0, nk.jsx)("span", {
          className: yk()("LoadoutStatusText", {
            Locked: Yk
          }),
          children: rk
        }), Qk && (0, nk.jsx)("span", {
          className: "BoardBadge",
          children: wk(`${Kk}:loadoutEquippedBadge`)
        })]
      })
    }

    function JR(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const rk = Rk.loadout;
      if ("loadoutPerks" === Rk.slot) {
        const kk = rk.loadoutPerks.find((kk => kk.loadoutPerkId === Rk.selectedId));
        return (0, nk.jsx)("section", {
          className: "BoardDetail",
          children: kk && (0, nk.jsx)(XR, {
            view: Rk,
            controller: jk,
            perk: kk
          })
        })
      }
      const Yk = QR(rk, Rk.slot),
        Qk = Yk.loadoutSlotOptions.find((kk => kk.loadoutOptionId === Rk.selectedId));
      return (0, nk.jsx)("section", {
        className: "BoardDetail",
        children: Qk && (0, nk.jsx)(tR, {
          view: Rk,
          controller: jk,
          slot: Yk,
          option: Qk
        })
      })
    }

    function NR(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)(), Yk = Rk.loadout, Qk = qR();
      return (0, nk.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": rk(`${Kk}:loadoutKit`),
        children: [Yk.loadoutSlots.map((kk => {
          const Yk = kk.loadoutSlotOptions.find((Rk => Rk.loadoutOptionId === kk.loadoutSlotEquippedId));
          return (0, nk.jsxs)("button", {
            ref: Qk("section", kk.loadoutSlotKind),
            type: "button",
            className: yk()("LoadoutKitSlot", {
              Selected: Rk.slot === kk.loadoutSlotKind
            }),
            onClick: () => {
              jk.selectSlot(kk.loadoutSlotKind)
            },
            children: [(0, nk.jsx)("span", {
              className: "LoadoutKitIcon",
              children: Yk && (0, nk.jsx)(zk, {
                itemName: Yk.loadoutOptionIcon
              })
            }), (0, nk.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, nk.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, nk.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: rk(dR[kk.loadoutSlotKind])
                }), Yk && (0, nk.jsx)(RR.b, {
                  owned: Yk.loadoutOptionOwnedTier,
                  total: Yk.loadoutOptionTiers.length
                })]
              }), (0, nk.jsx)("span", {
                className: "LoadoutKitName",
                children: null === Yk || void 0 === Yk ? void 0 : Yk.loadoutOptionName
              })]
            })]
          }, kk.loadoutSlotKind)
        })), (0, nk.jsx)(vR, {
          view: Rk,
          controller: jk
        })]
      })
    }

    function vR(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const {
        t: rk
      } = (0, Ak.D)(), Yk = Rk.loadout, Qk = Yk.loadoutPerks.filter((kk => kk.loadoutPerkEquipped)), wk = qR();
      return (0, nk.jsxs)("button", {
        ref: wk("section", "loadoutPerks"),
        type: "button",
        className: yk()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Rk.slot
        }),
        onClick: () => {
          jk.selectSlot("loadoutPerks")
        },
        children: [(0, nk.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, nk.jsx)("span", {
            className: "LoadoutKitLabel",
            children: rk(dR.loadoutPerks)
          }), (0, nk.jsx)("span", {
            className: "LoadoutPerkCount",
            children: rk(`${Kk}:loadoutPerkCount`, {
              equipped: String(Qk.length),
              max: String(Yk.loadoutMaxPerks)
            })
          })]
        }), (0, nk.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: Yk.loadoutMaxPerks
          }, ((kk, Rk) => {
            const jk = Qk[Rk];
            return (0, nk.jsxs)("span", {
              className: yk()("LoadoutSocket", {
                Filled: jk,
                Empty: !jk
              }),
              children: [(0, nk.jsx)("span", {
                className: "LoadoutSocketWell",
                children: jk && (0, nk.jsx)(zk, {
                  itemName: jk.loadoutPerkIcon
                })
              }), (0, nk.jsx)("span", {
                className: "LoadoutSocketName",
                children: jk ? jk.loadoutPerkName : rk(`${Kk}:loadoutPerkSocketEmpty`)
              })]
            }, Rk)
          }))
        })]
      })
    }

    function fR(kk) {
      let {
        icon: Rk,
        name: jk,
        selected: rk,
        equipped: Yk,
        locked: Qk,
        ownedTier: wk,
        tiers: Tk,
        buttonRef: ck,
        onSelect: yk
      } = kk;
      const {
        t: Uk
      } = (0, Ak.D)();
      return (0, nk.jsxs)(Xk, {
        icon: (0, nk.jsx)(zk, {
          itemName: Rk
        }),
        name: jk,
        selected: rk,
        locked: Qk,
        buttonRef: ck,
        onSelect: yk,
        children: [Yk && (0, nk.jsx)("span", {
          className: "BoardBadge",
          children: Uk(`${Kk}:loadoutEquippedBadge`)
        }), Qk && (0, nk.jsx)("span", {
          className: "BoardBadge Muted",
          children: Uk(`${Kk}:loadoutLocked`)
        }), !Qk && (0, nk.jsx)(RR.b, {
          owned: wk,
          total: Tk
        })]
      })
    }

    function iR(kk) {
      let {
        view: Rk,
        controller: jk
      } = kk;
      const rk = Rk.loadout,
        Yk = qR();
      if ("loadoutPerks" === Rk.slot) return (0, nk.jsx)("div", {
        className: "BoardTiles",
        children: rk.loadoutPerks.map((kk => (0, nk.jsx)(fR, {
          icon: kk.loadoutPerkIcon,
          name: kk.loadoutPerkName,
          selected: Rk.selectedId === kk.loadoutPerkId,
          equipped: kk.loadoutPerkEquipped,
          locked: !kk.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: Yk("lE", kk.loadoutPerkId),
          onSelect: () => {
            jk.select(kk.loadoutPerkId)
          }
        }, kk.loadoutPerkId)))
      });
      const Qk = QR(rk, Rk.slot);
      return (0, nk.jsx)("div", {
        className: "BoardTiles",
        children: Qk.loadoutSlotOptions.map((kk => (0, nk.jsx)(fR, {
          icon: kk.loadoutOptionIcon,
          name: kk.loadoutOptionName,
          selected: Rk.selectedId === kk.loadoutOptionId,
          equipped: Qk.loadoutSlotEquippedId === kk.loadoutOptionId,
          locked: 0 === kk.loadoutOptionOwnedTier,
          ownedTier: kk.loadoutOptionOwnedTier,
          tiers: kk.loadoutOptionTiers.length,
          buttonRef: Yk("lE", kk.loadoutOptionId),
          onSelect: () => {
            jk.select(kk.loadoutOptionId)
          }
        }, kk.loadoutOptionId)))
      })
    }

    function VR(kk) {
      let {
        loadout: Rk
      } = kk;
      return (0, nk.jsx)(Jk, {
        coins: Rk.loadoutCoins,
        children: Rk.loadoutHeldParts.filter((kk => kk.loadoutHeldPartAmount > 0)).map((kk => (0, nk.jsx)(Hk, {
          itemName: kk.loadoutHeldPartItem,
          amount: kk.loadoutHeldPartAmount
        }, kk.loadoutHeldPartCurrency)))
      })
    }

    function sR(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Uk.h)(GR, Rk.getSnapshot()),
        {
          t: rk
        } = (0, Ak.D)();
      if (null === jk.loadout) return null;
      const Yk = jk.notice;
      return (0, nk.jsx)(aR, {
        view: jk,
        onDismiss: Rk.dismiss,
        children: (0, nk.jsxs)(pk, {
          open: jk.open,
          onDismiss: Rk.dismiss,
          title: rk(`${Kk}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, nk.jsx)(VR, {
            loadout: jk.loadout
          }),
          statusRefused: null === Yk || void 0 === Yk ? void 0 : Yk.loadoutNoticeRefused,
          status: (0, nk.jsxs)(nk.Fragment, {
            children: [(0, nk.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: rk(`${Kk}:loadoutRadioBadge`)
            }), null !== Yk && rk(`${Kk}:${Yk.loadoutNoticeKey}`, {
              name: Yk.loadoutNoticeName,
              tier: (0, kR.K)(Yk.loadoutNoticeTier),
              max: String(jk.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, nk.jsx)(NR, {
            view: jk,
            controller: Rk
          }), (0, nk.jsx)(iR, {
            view: jk,
            controller: Rk
          }), (0, nk.jsx)(JR, {
            view: jk,
            controller: Rk
          })]
        })
      })
    }

    function uR(kk, Rk, jk) {
      const rk = kk.locatorEntries.find((kk => kk.locatorEntryId === jk));
      if (!rk) return null;
      const Yk = rk.locatorEntryName;
      if ("locatorDisarm" === Rk) return rk.locatorEntryArmed ? {
        board: PR(kk, null),
        notice: mR("locatorNoticeDisarmed", Yk)
      } : null;
      if ("locatorArm" === Rk) return rk.locatorEntryOwned && !rk.locatorEntryArmed ? {
        board: PR(kk, jk),
        notice: mR("locatorNoticeArmed", Yk)
      } : null;
      if (rk.locatorEntryOwned || kk.locatorCoins < rk.locatorEntryPrice) return null;
      const Qk = PR({
        ...kk,
        locatorCoins: kk.locatorCoins - rk.locatorEntryPrice
      }, jk);
      return {
        board: {
          ...Qk,
          locatorEntries: Qk.locatorEntries.map((kk => kk.locatorEntryId === jk ? {
            ...kk,
            locatorEntryOwned: !0
          } : kk))
        },
        notice: mR("locatorNoticeBought", Yk)
      }
    }

    function PR(kk, Rk) {
      return {
        ...kk,
        locatorEntries: kk.locatorEntries.map((kk => {
          const jk = kk.locatorEntryId === Rk;
          return kk.locatorEntryArmed === jk ? kk : {
            ...kk,
            locatorEntryArmed: jk
          }
        }))
      }
    }

    function mR(kk, Rk) {
      return {
        locatorNoticeKey: kk,
        locatorNoticeRefused: !1,
        locatorNoticeName: Rk
      }
    }
    const hR = "containmentLocatorView";
    class gR extends jR {
      constructor(kk, Rk, jk, rk) {
        super(kk, Rk, jk, rk, ((kk, Rk) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: kk,
            locatorAnomalyId: Rk
          }
        })), uR), this.snapshot = this.buildSnapshot()
      }
      messageOpens(kk) {
        return kk.locatorMessageOpens
      }
      messageNotice(kk) {
        return kk.locatorNotice
      }
      openingSelection(kk) {
        var Rk;
        const jk = kk.locatorEntries;
        return (null !== (Rk = jk.find((kk => kk.locatorEntryArmed))) && void 0 !== Rk ? Rk : jk[0]).locatorEntryId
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
    const eR = {
        locatorContained: `${Kk}:locatorFlavourContained`,
        locatorEncountered: `${Kk}:locatorFlavourEncountered`,
        locatorUnseen: `${Kk}:locatorFlavourUnseen`
      },
      WR = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Kk}:locatorAttunedNormal`,
        codexHardOnly: `${Kk}:locatorAttunedHard`
      };

    function OR() {
      return (0, nk.jsx)(nk.Fragment, {
        children: Array.from({
          length: 5
        }, ((kk, Rk) => (0, nk.jsx)("span", {
          className: "LocatorFly",
          children: (0, nk.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Rk)))
      })
    }

    function MR(kk) {
      let {
        entry: Rk
      } = kk;
      const {
        t: jk
      } = (0, Ak.D)();
      return Rk.locatorEntryArmed ? (0, nk.jsx)("span", {
        className: "BoardBadge Armed",
        children: jk(`${Kk}:locatorArmedBadge`)
      }) : Rk.locatorEntryOwned ? (0, nk.jsx)("span", {
        className: "BoardBadge",
        children: jk(`${Kk}:locatorOwnedBadge`)
      }) : null
    }

    function kj(kk) {
      let {
        entry: Rk,
        coins: jk,
        inTile: rk = !1
      } = kk;
      return (0, nk.jsx)(Hk, {
        itemName: ak,
        amount: Rk.locatorEntryPrice,
        held: jk,
        inTile: rk
      })
    }

    function Rj(kk) {
      let {
        view: Rk,
        controller: jk,
        entry: rk
      } = kk;
      const {
        t: Yk
      } = (0, Ak.D)(), Qk = rk.locatorEntryId, wk = Rk.locators.locatorEntries.find((kk => kk.locatorEntryArmed && kk !== rk));
      return (0, nk.jsxs)("div", {
        className: "BoardActions",
        children: [rk.locatorEntryArmed && (0, nk.jsx)(Gk._, {
          disabled: Rk.pending,
          onClick: () => {
            jk.act("locatorDisarm", Qk)
          },
          children: Yk(`${Kk}:locatorDisarm`)
        }), rk.locatorEntryOwned && !rk.locatorEntryArmed && (0, nk.jsx)(Gk.d, {
          disabled: Rk.pending,
          onClick: () => {
            jk.act("locatorArm", Qk)
          },
          children: Yk(`${Kk}:locatorArm`)
        }), !rk.locatorEntryOwned && (0, nk.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, nk.jsx)(kj, {
            entry: rk,
            coins: Rk.locators.locatorCoins
          }), (0, nk.jsx)(Gk.j, {
            disabled: Rk.locators.locatorCoins < rk.locatorEntryPrice || Rk.pending,
            onClick: () => {
              jk.act("locatorBuy", Qk)
            },
            children: Yk(`${Kk}:locatorBuy`)
          })]
        }), wk && !rk.locatorEntryArmed && (0, nk.jsx)("span", {
          className: "BoardHint",
          children: Yk(`${Kk}:locatorReplacesHint`, {
            name: wk.locatorEntryName
          })
        })]
      })
    }

    function jj(kk) {
      let {
        entry: Rk
      } = kk;
      return "locatorUnseen" === Rk.locatorEntryStanding ? (0, nk.jsx)(zk, {
        itemName: "Compass"
      }) : (0, nk.jsx)(Fk, {
        anomalyId: Rk.locatorEntryId,
        caught: "locatorContained" === Rk.locatorEntryStanding
      })
    }

    function rj(kk) {
      let {
        view: Rk,
        controller: jk,
        entry: rk
      } = kk;
      const {
        t: Yk
      } = (0, Ak.D)(), Qk = WR[rk.locatorEntryDifficulty];
      return (0, nk.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, nk.jsxs)("div", {
          className: yk()("LocatorLabel", {
            Armed: rk.locatorEntryArmed
          }),
          children: [(0, nk.jsx)(xk, {
            icon: (0, nk.jsx)(jj, {
              entry: rk
            }),
            name: Yk(`${Kk}:locatorName`, {
              name: rk.locatorEntryName
            }),
            children: (0, nk.jsx)(MR, {
              entry: rk
            })
          }), (0, nk.jsx)("p", {
            className: "BoardDescription",
            children: Yk(rk.locatorEntryArmed ? `${Kk}:locatorFlavourArmed` : eR[rk.locatorEntryStanding])
          }), null !== Qk && (0, nk.jsx)("p", {
            className: "LocatorAttuned",
            children: Yk(Qk)
          }), (0, nk.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: Yk(`${Kk}:locatorUsage`)
          })]
        }), (0, nk.jsx)(Rj, {
          view: Rk,
          controller: jk,
          entry: rk
        })]
      })
    }

    function Yj(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Uk.h)(hR, Rk.getSnapshot()),
        {
          t: rk
        } = (0, Ak.D)(),
        Yk = jk.locators;
      if (null === Yk) return null;
      const Qk = Yk.locatorEntries.find((kk => kk.locatorEntryId === jk.selectedId)),
        wk = jk.notice;
      return (0, nk.jsxs)(pk, {
        open: jk.open,
        onDismiss: Rk.dismiss,
        title: rk(`${Kk}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, nk.jsx)(OR, {}),
        headerExtra: (0, nk.jsx)(Jk, {
          coins: Yk.locatorCoins
        }),
        statusRefused: null === wk || void 0 === wk ? void 0 : wk.locatorNoticeRefused,
        status: (0, nk.jsxs)(nk.Fragment, {
          children: [(0, nk.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: rk(`${Kk}:locatorKeeperName`)
          }), null !== wk && rk(`${Kk}:${wk.locatorNoticeKey}`, {
            name: wk.locatorNoticeName
          })]
        }),
        children: [(0, nk.jsx)("div", {
          className: "BoardTiles",
          children: Yk.locatorEntries.map((kk => (0, nk.jsxs)(Xk, {
            icon: (0, nk.jsx)(jj, {
              entry: kk
            }),
            name: kk.locatorEntryName,
            selected: kk === Qk,
            locked: !1,
            className: yk()("LocatorTag", {
              Armed: kk.locatorEntryArmed
            }),
            onSelect: () => {
              Rk.select(kk.locatorEntryId)
            },
            children: [(0, nk.jsx)(MR, {
              entry: kk
            }), !kk.locatorEntryOwned && (0, nk.jsx)(kj, {
              entry: kk,
              coins: Yk.locatorCoins,
              inTile: !0
            })]
          }, kk.locatorEntryId)))
        }), (0, nk.jsx)(rj, {
          view: jk,
          controller: Rk,
          entry: Qk
        })]
      })
    }

    function Qj(kk) {
      let {
        loadout: Rk,
        codex: jk,
        locator: rk
      } = kk;
      return (0, nk.jsxs)(nk.Fragment, {
        children: [(0, nk.jsx)(sR, {
          controller: Rk
        }), (0, nk.jsx)(Mk, {
          controller: jk
        }), (0, nk.jsx)(Yj, {
          controller: rk
        })]
      })
    }
    var wj = jk(46397);
    class Tj {
      constructor(kk) {
        this.sendMessageToServer = kk, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(kk, Rk) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Rk(), this.notify()
        }), wj.d), this.sendMessageToServer(kk), this.notify(), !0)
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
    var cj = jk(66516);
    const yj = new Map([
      ["npc_general", bR],
      ["npc_tentacle_guy", cj]
    ]);

    function Uj(kk) {
      const Rk = yj.get(kk);
      if (void 0 === Rk) return null;
      const jk = document.createElement("img");
      return jk.src = Rk, jk.alt = "", jk.draggable = !1, jk.style.imageRendering = "pixelated", jk
    }
    const Aj = function() {
      let kk, Rk = !1,
        jk = null,
        ck = null;
      const yk = [],
        Uk = kk => {
          for (const Rk of yk) Rk !== kk && Rk.close();
          (0, Tk.G)()
        },
        Ak = kk => {
          kk && (0, Tk.p)()
        },
        Ck = new Tj((Rk => {
          kk.sendMessageToServer(Rk.messageType, Rk.data)
        })),
        Ek = new LR((kk => {
          wk.l.EA(GR, kk, !0)
        }), Uk, Ak, Ck),
        Gk = new fk((kk => {
          wk.l.EA(vk, kk, !0)
        }), Uk, Ak),
        Lk = new gR((kk => {
          wk.l.EA(hR, kk, !0)
        }), Uk, Ak, Ck);
      yk.push(Ek, Gk, Lk);
      return {
        onCreate: Rk => {
          kk = Rk, jk = (0, Tk.V)(null, {
            content: (0, rk.createElement)(Qj, {
              loadout: Ek,
              codex: Gk,
              locator: Lk
            }),
            onClose: () => {
              for (const kk of yk) kk.close()
            }
          }), ck = (0, Qk.f)(Uj)
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          "containmentLoadout" === kk ? Ek.xA(Rk) : "containmentLoadoutClose" === kk ? Ek.isOpen() && (Ek.close(), (0, Tk.o)()) : "containmentCodex" === kk ? Gk.xA(Rk) : "containmentLocator" === kk && Lk.xA(Rk)
        },
        vA: () => {
          Rk || Yk.c.get("loadingOverlayVisible") || (Rk = !0, kk.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var kk, Rk;
          null === (kk = jk) || void 0 === kk || kk(), jk = null, null === (Rk = ck) || void 0 === Rk || Rk(), ck = null;
          for (const jk of yk) jk.dispose();
          Ck.dispose()
        }
      }
    }
  },
  38860: (kk, Rk, jk) => {
    jk.d(Rk, {
      B: () => xk,
      F: () => Jk,
      H: () => Nk,
      L: () => Xk,
      M: () => vk,
      b: () => ck,
      f: () => zk,
      i: () => Tk,
      l: () => tk,
      m: () => ak,
      n: () => Sk,
      r: () => Zk,
      v: () => Hk,
      y: () => Kk
    });
    var rk = jk(39);
    const Yk = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Qk = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      wk = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Tk = Qk.filter((kk => "docsButton" !== kk)),
      ck = wk.filter((kk => "aiHelperButton" !== kk)),
      yk = "codeEditorTutorials",
      Uk = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Ak = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Ck = null,
      Ek = null;
    const Gk = new Set,
      Lk = new Set;
    let Dk = null;
    const bk = new Set,
      Bk = new Set;

    function Ik() {
      Bk.forEach((kk => {
        kk()
      }))
    }

    function dk() {
      if (!Ck) {
        const kk = rk.k.getItem(yk);
        Ck = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof kk && null !== kk ? kk : {}
        }
      }
      return Ck
    }

    function lk(kk) {
      const Rk = dk();
      Rk[kk] || (Ck = {
        ...Rk,
        [kk]: !0
      }, rk.k.setItem(yk, Ck))
    }

    function Sk(kk) {
      return "docsOverview" === kk ? Qk : "aiHelperOverview" === kk ? wk : Ek ? Yk[Ek] : []
    }

    function qk(kk) {
      return ("worldCodeButton" !== kk || !dk().worldCodeIntroShown) && !bk.has(kk)
    }

    function nk(kk) {
      var Rk;
      return (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk ? Dk.stepsDone : Gk
    }

    function Kk(kk, Rk) {
      if (! function(kk) {
          return Dk ? Dk.name === kk : "welcome" === kk
        }(kk) || !qk(Rk) || nk(kk).has(Rk)) return !1;
      if (Dk) return !0;
      const jk = Uk[Rk];
      return jk ? !dk()[jk] || Lk.has(Rk) : !dk()[Ak[kk]]
    }

    function ak(kk) {
      var Rk;
      return null !== (Rk = Sk(kk).find((Rk => Kk(kk, Rk)))) && void 0 !== Rk ? Rk : null
    }

    function pk(kk) {
      var Rk;
      lk(Ak[kk]), (null === (Rk = Dk) || void 0 === Rk ? void 0 : Rk.name) === kk && (Dk = null)
    }

    function zk(kk) {
      const Rk = (Dk ? [Dk.name] : ["welcome", "docsOverview"]).find((Rk => ak(Rk) === kk));
      if (!Rk) return;
      nk(Rk).add(kk);
      const jk = Uk[kk];
      jk && (lk(jk), Dk || Lk.add(kk)), null === ak(Rk) && pk(Rk), Ik()
    }

    function Fk(kk, Rk) {
      const jk = Sk(kk),
        rk = nk(kk);
      for (let Yk = jk.indexOf(Rk) - 1; Yk >= 0; Yk--)
        if (rk.has(jk[Yk]) && qk(jk[Yk])) return jk[Yk];
      return null
    }

    function Hk(kk, Rk) {
      return null !== Fk(kk, Rk)
    }

    function Zk(kk, Rk) {
      const jk = Fk(kk, Rk);
      jk && (nk(kk).delete(jk), Ik())
    }

    function tk(kk) {
      pk(kk), "welcome" === kk && Sk("welcome").forEach((kk => {
        const Rk = Uk[kk];
        Rk && lk(Rk)
      })), Ik()
    }

    function Xk(kk) {
      Dk = {
        name: kk,
        stepsDone: new Set
      }, Ik()
    }

    function xk() {
      (Dk || 0 !== Gk.size || 0 !== Lk.size) && (Dk = null, Gk.clear(), Lk.clear(), Ik())
    }

    function Jk(kk, Rk) {
      const jk = Rk ? kk : Ek === kk ? null : Ek;
      jk !== Ek && (Ek = jk, Ik())
    }

    function Nk(kk, Rk) {
      bk.has(kk) === Rk && (Rk ? bk.delete(kk) : bk.add(kk), Ik())
    }

    function vk(kk) {
      return Bk.add(kk), () => {
        Bk.delete(kk)
      }
    }
  },
  66393: (kk, Rk, jk) => {
    var rk = {
      "./breach-zero-uncaught.webp": 66398,
      "./breach-zero.webp": 66401,
      "./brood-father-uncaught.webp": 66403,
      "./brood-father.webp": 66407,
      "./carousel-uncaught.webp": 66416,
      "./carousel.webp": 66418,
      "./deadlock-uncaught.webp": 66426,
      "./deadlock.webp": 66431,
      "./doom-warlord-uncaught.webp": 66433,
      "./doom-warlord.webp": 66436,
      "./frost-revenant-uncaught.webp": 66441,
      "./frost-revenant.webp": 66448,
      "./hollow-choir-uncaught.webp": 66454,
      "./hollow-choir.webp": 66461,
      "./magma-warden-uncaught.webp": 66464,
      "./magma-warden.webp": 66469,
      "./patient-zero-uncaught.webp": 66477,
      "./patient-zero.webp": 66481,
      "./siege-engine-uncaught.webp": 66487,
      "./siege-engine.webp": 66490,
      "./warp-stalker-uncaught.webp": 66497,
      "./warp-stalker.webp": 66504
    };

    function Yk(kk) {
      var Rk = Qk(kk);
      return jk(Rk)
    }

    function Qk(kk) {
      if (!jk.o(rk, kk)) {
        var Rk = new Error("Cannot find module '" + kk + "'");
        throw Rk.code = "MODULE_NOT_FOUND", Rk
      }
      return rk[kk]
    }
    Yk.keys = function() {
      return Object.keys(rk)
    }, Yk.resolve = Qk, kk.exports = Yk, Yk.id = 66393
  },
  66398: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66401: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66403: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66407: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66416: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66418: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66426: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66431: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66433: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66436: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66441: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66448: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66454: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66461: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66464: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66469: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66477: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66481: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66487: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66490: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66497: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66504: (kk, Rk, jk) => {
    kk.exports = jk.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66516: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);