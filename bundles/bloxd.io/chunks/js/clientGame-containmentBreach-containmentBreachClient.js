export const id = 18;
export const ids = [18];
export const modules = {
  37438: (ff, tf, If) => {
    If.d(tf, {
      b: () => nf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(1474);

    function nf(ff) {
      let {
        owned: tf,
        total: If
      } = ff;
      return If <= 1 ? null : (0, Lf.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: If
        }, ((ff, If) => (0, Lf.jsx)("span", {
          className: ef()("TierPip", {
            Filled: If < tf
          })
        }, If)))
      })
    }
  },
  40724: (ff, tf, If) => {
    If.d(tf, {
      c: () => Kf,
      d: () => Of,
      f: () => kf,
      h: () => Xf
    });
    var bf = If(1293),
      ef = If.n(bf),
      Lf = If(77),
      nf = If(88),
      Ef = If(1659),
      af = If(1768),
      df = If(1651),
      sf = If(1460),
      Df = If(1379),
      zf = If(40728),
      uf = If(1474);

    function Xf(ff) {
      const [tf, If] = (0, Lf.useState)((() => (0, zf.m)(ff)));
      return (0, Lf.useEffect)((() => (If((0, zf.m)(ff)), (0, zf.G)((() => {
        If((0, zf.m)(ff))
      })))), [ff]), tf
    }

    function of(ff, tf) {
      "function" === typeof ff ? ff(tf) : ff && (ff.current = tf)
    }

    function Cf(ff) {
      let {
        tutorial: tf,
        step: If,
        enabled: bf = !0
      } = ff;
      const ef = Xf(tf);
      return bf && ef === If
    }

    function wf(ff, tf) {
      const If = (0, zf.o)(ff),
        bf = If.indexOf(tf);
      return !If.slice(bf + 1).some((tf => (0, zf.w)(ff, tf)))
    }

    function Uf(ff, tf, If, bf) {
      let {
        tutorial: ef,
        step: Lf,
        waitForClick: nf = !1,
        onPrevious: Ef
      } = ff;
      const af = tf && (0, zf.v)(ef, Lf),
        df = tf && !wf(ef, Lf),
        Df = nf ? bf : If;
      let uf = null;
      af ? uf = () => {
        null === Ef || void 0 === Ef || Ef(), (0, zf.r)(ef, Lf)
      } : df && (uf = () => {
        (0, zf.i)(ef)
      }), (0, sf.r)("popup", null !== Df && void 0 !== Df ? Df : If, uf, tf && null !== Df, null, af ? void 0 : "controller:menusSkipTutorial")
    }

    function Jf(ff) {
      let {
        tutorial: tf,
        step: If,
        text: bf,
        waitForClick: ef = !1,
        onPrevious: Lf
      } = ff;
      const {
        t: nf
      } = (0, Df.B)(), Ef = wf(tf, If);
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, uf.jsx)("div", {
          className: "TutorialStepText",
          children: bf
        }), (0, uf.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, zf.v)(tf, If) && (0, uf.jsx)(af.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Lf || void 0 === Lf || Lf(), (0, zf.r)(tf, If)
            },
            children: nf("tutorial:back")
          }), !ef && (0, uf.jsx)(af.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, zf.g)(If)
            },
            padDefaultFocus: !0,
            children: nf(Ef ? "tutorial:done" : "tutorial:next")
          }), !Ef && (0, uf.jsx)(af.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, zf.i)(tf)
            },
            children: nf("tutorial:skip")
          })]
        })]
      })
    }
    const rf = 6;

    function Tf(ff) {
      let {
        rect: tf,
        margin: If
      } = ff;
      const bf = Math.max(0, tf.top - If),
        ef = tf.bottom + If,
        Lf = Math.max(0, tf.left - If),
        nf = tf.right + If;
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: bf
          }
        }), (0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: ef,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: bf,
            left: 0,
            width: Lf,
            height: ef - bf
          }
        }), (0, uf.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: bf,
            left: nf,
            right: 0,
            height: ef - bf
          }
        })]
      })
    }

    function Of(ff) {
      let {
        target: tf,
        placement: If,
        boxRef: bf,
        className: af,
        spotlight: sf = !0,
        spotlightMargin: Df = rf,
        children: zf
      } = ff;
      const {
        getArrowProps: Xf,
        getTooltipProps: of,
        setTooltipRef: Cf,
        setTriggerRef: wf,
        update: Uf
      } = (0, Ef.d)({
        placement: If,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, Df]
      });
      (0, Lf.useLayoutEffect)((() => {
        wf(tf)
      }), [tf, wf]);
      const Jf = function(ff, tf) {
        const [If, bf] = (0, Lf.useState)(null);
        return (0, Lf.useEffect)((() => {
          if (!tf || !ff) return void bf(null);
          let If = 0,
            ef = null;
          const Lf = () => {
            const tf = ff.getBoundingClientRect();
            ef && tf.left === ef.left && tf.top === ef.top && tf.width === ef.width && tf.height === ef.height || (ef = tf, bf(tf)), If = requestAnimationFrame(Lf)
          };
          return Lf(), () => {
            cancelAnimationFrame(If)
          }
        }), [ff, tf]), If
      }(tf, sf);
      (0, Lf.useEffect)((() => {
        null === Uf || void 0 === Uf || Uf()
      }), [Jf, Uf]), (0, Lf.useEffect)((() => {
        if (sf || !tf || !Uf) return;
        const ff = new ResizeObserver((() => {
          Uf()
        }));
        return ff.observe(tf), tf.parentElement && ff.observe(tf.parentElement), () => {
          ff.disconnect()
        }
      }), [tf, sf, Uf]), (0, Lf.useEffect)((() => {
        sf && (null === tf || void 0 === tf || tf.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [tf, sf]);
      const Of = (0, Lf.useCallback)((ff => {
        Cf(ff), bf && (bf.current = ff)
      }), [Cf, bf]);
      return (0, nf.createPortal)((0, uf.jsxs)(uf.Fragment, {
        children: [Jf && (0, uf.jsx)(Tf, {
          rect: Jf,
          margin: Df
        }), (0, uf.jsxs)("div", {
          ref: Of,
          ...of({
            className: ef()("tooltip-container SmallTextLight TutorialStep", af)
          }),
          children: [zf, (0, uf.jsx)("div", {
            ...Xf({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, df.g)())
    }
    const kf = (0, Lf.forwardRef)((function(ff, tf) {
      let {
        placement: If = "right",
        children: bf,
        ...ef
      } = ff;
      const nf = Cf(ef),
        Ef = (0, Lf.useRef)(null),
        af = (0, Lf.useRef)(null);
      Uf(ef, nf, Ef, af);
      const [df, sf] = (0, Lf.useState)(null), Df = bf.ref, zf = (0, Lf.useCallback)((ff => {
        af.current = ff, sf(ff), of(tf, ff), of(Df, ff)
      }), [tf, Df]);
      return (0, uf.jsxs)(uf.Fragment, {
        children: [(0, Lf.cloneElement)(bf, {
          ref: zf
        }), nf && (0, uf.jsx)(Of, {
          target: df,
          placement: If,
          boxRef: Ef,
          children: (0, uf.jsx)(Jf, {
            ...ef
          })
        })]
      })
    }));

    function Kf(ff) {
      const tf = Cf(ff),
        If = (0, Lf.useRef)(null);
      return Uf(ff, tf, If, null), tf ? (0, nf.createPortal)((0, uf.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, uf.jsx)("div", {
          ref: If,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, uf.jsx)(Jf, {
            ...ff
          })
        })
      }), (0, df.g)()) : null
    }
  },
  64479: (ff, tf, If) => {
    If.d(tf, {
      c: () => bf
    });
    class bf {
      constructor(ff, tf, If) {
        this.Os = ff, this.beforeOpen = tf, this.afterClose = If, this.open = !1, this.Cz = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.Cz && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ff) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ff)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.Cz = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.Cz || (this.snapshot = this.buildSnapshot(), this.Os(this.snapshot))
      }
    }
  },
  64344: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => zI
    });
    var bf = If(77);
    var ef = If(22),
      Lf = If(2528),
      nf = If(28),
      Ef = If(3982),
      af = If(1293),
      df = If.n(af),
      sf = If(1761),
      Df = If(1379),
      zf = If(6271),
      uf = If(1782),
      Xf = If(1768),
      of = If(2535),
      Cf = If(1651),
      wf = If(2373),
      Uf = If(2455),
      Jf = If(125);
    const rf = If(64346),
      Tf = Object.fromEntries(rf.keys().map((ff => [ff.replace(/^\.\/(.*)\.webp$/, "$1"), rf(ff)]))),
      Of = new Set;

    function kf(ff, tf) {
      const If = tf ? ff : `${ff}-uncaught`,
        bf = (0, Jf.c)(Tf, If);
      return void 0 !== bf || Of.has(If) || (Of.add(If), console.warn(`Containment Breach has no mugshot ${If}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), bf
    }
    var Kf = If(1474);
    const lf = "containmentBreach",
      Bf = "Gold Coin";

    function Qf(ff) {
      let {
        open: tf,
        onDismiss: If,
        title: bf,
        className: ef,
        decor: Lf,
        headerExtra: nf,
        status: Ef,
        statusRefused: af = !1,
        children: sf
      } = ff;
      const Df = `${ef}Title`;
      return (0, Kf.jsx)(zf.e, {
        show: tf,
        close: If,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, Kf.jsxs)("section", {
          className: df()("ContainmentBoardPanel", ef),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": Df,
          children: [Lf && (0, Kf.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: Lf
          }), (0, Kf.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, Kf.jsx)("h2", {
              id: Df,
              className: "VisuallyHidden",
              children: bf
            }), nf, (0, Kf.jsx)(Xf.o, {
              onClick: If
            })]
          }), (0, Kf.jsx)("div", {
            className: "BoardBody",
            children: sf
          }), void 0 !== Ef && (0, Kf.jsx)("footer", {
            className: df()("BoardStatus", {
              Refused: af
            }),
            children: Ef
          })]
        })
      })
    }

    function Yf(ff) {
      let {
        itemName: tf
      } = ff;
      return (0, Kf.jsx)(of.c, {
        itemName: tf,
        amount: 0
      })
    }

    function Af(ff) {
      let {
        anomalyId: tf,
        caught: If
      } = ff;
      const ef = (0, bf.useRef)(null);
      return (0, uf.b)(ef, !If), (0, Kf.jsx)("span", {
        ref: ef,
        className: df()("BoardMugshot", {
          Uncaught: !If
        }),
        children: (0, Kf.jsx)("img", {
          src: kf(tf, If),
          alt: "",
          draggable: !1
        })
      })
    }

    function Sf(ff) {
      let {
        itemName: tf,
        amount: If,
        held: bf,
        inTile: ef = !1
      } = ff;
      return (0, Kf.jsx)(Cf.c, {
        delayShow: 200,
        hoverOnly: ef,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, Kf.jsx)(jf, {
          itemName: tf,
          amount: If,
          held: bf
        }),
        children: (0, Kf.jsxs)("span", {
          className: df()("BoardChip", {
            Short: void 0 !== bf && bf < If
          }),
          children: [(0, Kf.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, Kf.jsx)(Yf, {
              itemName: tf
            })
          }), If.toLocaleString()]
        })
      })
    }
    const Vf = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function jf(ff) {
      var tf;
      let {
        itemName: If,
        amount: bf,
        held: ef
      } = ff;
      const {
        t: Lf
      } = (0, Df.B)(), nf = (0, Uf.g)("itemInfo", (ff => ff[If])), {
        lore: Ef,
        droppedBy: af
      } = function(ff) {
        if ("string" !== typeof ff) return {
          lore: ff,
          droppedBy: null
        };
        const tf = Vf.exec(ff);
        return null === tf ? {
          lore: ff,
          droppedBy: null
        } : {
          lore: "" === tf[1] ? void 0 : tf[1],
          droppedBy: tf[2]
        }
      }(null === nf || void 0 === nf ? void 0 : nf.description);
      return (0, Kf.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, Kf.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, Kf.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, Kf.jsx)(Yf, {
              itemName: If
            })
          }), (0, Kf.jsx)(wf.d, {
            text: null !== (tf = null === nf || void 0 === nf ? void 0 : nf.displayName) && void 0 !== tf ? tf : If,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== Ef || null !== af) && (0, Kf.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== Ef && (0, Kf.jsx)(wf.d, {
            text: Ef,
            className: "BoardChipTooltipDescription"
          }), null !== af && (0, Kf.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, Kf.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: Lf(`${lf}:chipDroppedBy`)
            }), af]
          })]
        }), void 0 !== ef && (0, Kf.jsxs)("div", {
          className: df()("BoardChipTooltipHeld", {
            Short: ef < bf
          }),
          children: [(0, Kf.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: Lf(`${lf}:chipYouHave`)
          }), (0, Kf.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, Kf.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: ef.toLocaleString()
            }), ` / ${bf.toLocaleString()}`]
          }), (0, Kf.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, Kf.jsx)("span", {
              style: {
                width: (bf > 0 ? 100 * Math.min(1, ef / bf) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Rf(ff) {
      let {
        icon: tf,
        name: If,
        selected: bf,
        locked: ef,
        className: Lf,
        buttonRef: nf,
        onSelect: Ef,
        children: af
      } = ff;
      return (0, Kf.jsxs)("button", {
        ref: nf,
        type: "button",
        className: df()("BoardTile", Lf, {
          Selected: bf,
          Locked: ef
        }),
        onClick: Ef,
        children: [(0, Kf.jsx)("span", {
          className: "BoardTileIcon",
          children: tf
        }), (0, Kf.jsx)("span", {
          className: "BoardTileName",
          children: If
        }), af]
      })
    }

    function Pf(ff) {
      let {
        icon: tf,
        name: If,
        children: bf
      } = ff;
      return (0, Kf.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, Kf.jsx)("span", {
          className: "BoardDetailIcon",
          children: tf
        }), (0, Kf.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, Kf.jsx)("h3", {
            children: If
          }), (0, Kf.jsx)("span", {
            className: "BoardDetailStatus",
            children: bf
          })]
        })]
      })
    }

    function yf(ff) {
      let {
        coins: tf,
        children: If
      } = ff;
      return (0, Kf.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, Kf.jsx)(Sf, {
          itemName: Bf,
          amount: tf
        }), If]
      })
    }
    var mf = If(64479);
    const hf = "containmentCodexView";
    class vf extends mf.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ff => {
          this.selectedId = ff, this.emit()
        }
      }
      Fs(ff) {
        this.entries = ff.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const Nf = {
        codexAnyDifficulty: `${lf}:codexNeedsAny`,
        codexNormalOnly: `${lf}:codexNeedsNormal`,
        codexHardOnly: `${lf}:codexNeedsHard`
      },
      Gf = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Zf = {
        codexContained: `${lf}:codexContainedBadge`,
        codexEncountered: `${lf}:codexEncounteredBadge`,
        codexUnidentified: `${lf}:codexUnidentifiedBadge`
      },
      xf = ["94%", "81%", "88%", "46%", "72%"];

    function Mf(ff) {
      let {
        entry: tf
      } = ff;
      const {
        t: If
      } = (0, Df.B)();
      return (0, Kf.jsx)("span", {
        className: df()("BoardBadge", Gf[tf.codexEntryState]),
        children: If(Zf[tf.codexEntryState])
      })
    }

    function Wf(ff) {
      const {
        t: tf
      } = (0, Df.B)();
      return "codexUnidentified" === ff.codexEntryState ? tf(`${lf}:codexUnidentifiedName`) : ff.codexEntryName
    }

    function qf(ff) {
      let {
        entry: tf
      } = ff;
      return "codexUnidentified" === tf.codexEntryState ? (0, Kf.jsx)(Yf, {
        itemName: "Book"
      }) : (0, Kf.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, Kf.jsx)(Af, {
          anomalyId: tf.codexEntryId,
          caught: "codexContained" === tf.codexEntryState
        }), (0, Kf.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function gf(ff) {
      let {
        entry: tf,
        selected: If,
        onSelect: bf
      } = ff;
      const ef = "codexUnidentified" === tf.codexEntryState;
      return (0, Kf.jsxs)(Rf, {
        icon: (0, Kf.jsx)(qf, {
          entry: tf
        }),
        name: Wf(tf),
        selected: If,
        locked: ef,
        className: df()("CodexFolder", Gf[tf.codexEntryState]),
        onSelect: () => {
          bf(tf.codexEntryId)
        },
        children: [!ef && (0, Kf.jsx)(Mf, {
          entry: tf
        }), ef && (0, Kf.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function pf(ff) {
      let {
        count: tf
      } = ff;
      const If = [];
      for (let bf = Math.min(tf, 25); bf > 0; bf -= 5) If.push(Math.min(bf, 5));
      return (0, Kf.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: If.map(((ff, tf) => (0, Kf.jsx)("span", {
          className: df()("CodexTallyGroup", {
            Gate: 5 === ff
          }),
          children: Array.from({
            length: Math.min(ff, 4)
          }, ((ff, tf) => (0, Kf.jsx)("span", {
            className: "CodexTallyMark"
          }, tf)))
        }, tf)))
      })
    }

    function Ff(ff) {
      let {
        contained: tf,
        total: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return (0, Kf.jsxs)("div", {
        className: "CodexProgress",
        children: [bf(`${lf}:codexProgress`, {
          contained: String(tf),
          total: String(If)
        }), (0, Kf.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, Kf.jsx)("span", {
            style: {
              width: tf / If * 100 + "%"
            }
          })
        })]
      })
    }

    function Hf(ff) {
      let {
        entry: tf,
        fileNumber: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)(), ef = "codexContained" === tf.codexEntryState;
      return (0, Kf.jsx)("section", {
        className: "BoardDetail",
        children: (0, Kf.jsxs)("article", {
          className: df()("CodexDossier", Gf[tf.codexEntryState]),
          children: [(0, Kf.jsx)("span", {
            className: "CodexFileNumber",
            children: bf(`${lf}:codexFileNumber`, {
              number: String(If).padStart(3, "0")
            })
          }), (0, Kf.jsx)(Pf, {
            icon: (0, Kf.jsx)(qf, {
              entry: tf
            }),
            name: Wf(tf),
            children: (0, Kf.jsx)(Mf, {
              entry: tf
            })
          }), ef && (0, Kf.jsxs)(Kf.Fragment, {
            children: [(0, Kf.jsx)("p", {
              className: "BoardDescription",
              children: tf.codexEntryLore
            }), (0, Kf.jsxs)("p", {
              className: "CodexTally",
              children: [bf(`${lf}:codexContainments`, {
                count: String(tf.codexEntryContainedCount)
              }), (0, Kf.jsx)(pf, {
                count: tf.codexEntryContainedCount
              })]
            }), (0, Kf.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: bf(`${lf}:codexContainedBadge`)
            })]
          }), !ef && (0, Kf.jsxs)(Kf.Fragment, {
            children: [(0, Kf.jsxs)("div", {
              className: "CodexRedaction",
              children: [xf.map((ff => (0, Kf.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ff
                }
              }, ff))), (0, Kf.jsx)("p", {
                className: "CodexRedacted",
                children: bf(`${lf}:codexRedacted`)
              })]
            }), "" !== tf.codexEntryHint && (0, Kf.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, Kf.jsx)("h4", {
                children: bf(`${lf}:codexHintLabel`)
              }), (0, Kf.jsx)("p", {
                children: tf.codexEntryHint
              })]
            }), (0, Kf.jsx)("p", {
              className: "CodexClearance",
              children: bf(Nf[tf.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function ft(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, sf.f)(hf, tf.getSnapshot()),
        {
          t: bf
        } = (0, Df.B)();
      if (0 === If.entries.length) return null;
      const ef = If.entries.find((ff => ff.codexEntryId === If.selectedId)),
        Lf = If.entries.filter((ff => "codexContained" === ff.codexEntryState)).length,
        nf = If.entries.map((ff => ff.codexEntryId)).sort().indexOf(ef.codexEntryId) + 1;
      return (0, Kf.jsxs)(Qf, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf(`${lf}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, Kf.jsx)(Ff, {
          contained: Lf,
          total: If.entries.length
        }),
        children: [(0, Kf.jsx)("div", {
          className: "BoardTiles",
          children: If.entries.map((ff => (0, Kf.jsx)(gf, {
            entry: ff,
            selected: ff === ef,
            onSelect: tf.select
          }, ff.codexEntryId)))
        }), (0, Kf.jsx)(Hf, {
          entry: ef,
          fileNumber: nf
        })]
      })
    }
    var tt = If(452),
      It = If(37438);
    class bt extends mf.c {
      constructor(ff, tf, If, bf, ef, Lf) {
        super(ff, tf, If), this.requests = bf, this.toRequest = ef, this.predict = Lf, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ff => {
          this.selectedId = ff, this.emit()
        }, this.act = (ff, tf) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ff, tf), this.rollBack)) return;
          const If = this.predict(this.board, ff, tf);
          null !== If && (this.board = If.board, this.notice = If.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = bf.subscribe((() => {
          this.emit()
        }))
      }
      Fs(ff) {
        const tf = this.messageOpens(ff);
        if (tf && this.open) return this.board === this.confirmed && (this.board = ff), this.confirmed = ff, void this.emit();
        this.board = ff, this.confirmed = ff;
        const If = this.requests.settle();
        if (tf) return this.notice = null, this.selectedId = this.openingSelection(ff), void this.show();
        const bf = this.messageNotice(ff);
        (null !== bf || If) && (this.notice = bf), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function et(ff, tf) {
      return ff.loadoutCoins >= tf.loadoutCostCoins && tf.loadoutCostParts.every((tf => function(ff, tf) {
        return Lt(ff, tf).loadoutHeldPartAmount
      }(ff, tf.loadoutPartCurrency) >= tf.loadoutPartAmount))
    }

    function Lt(ff, tf) {
      return ff.loadoutHeldParts.find((ff => ff.loadoutHeldPartCurrency === tf))
    }

    function nt(ff, tf) {
      return ff.loadoutSlots.find((ff => ff.loadoutSlotKind === tf))
    }

    function Et(ff) {
      return ff.loadoutPerks.filter((ff => ff.loadoutPerkEquipped)).length >= ff.loadoutMaxPerks
    }

    function dt(ff, tf, If) {
      for (const ef of ff.loadoutSlots) {
        const bf = ef.loadoutSlotOptions.find((ff => ff.loadoutOptionId === If));
        if (bf) return "loadoutArmour" === ef.loadoutSlotKind ? st(ff, ef, bf, tf) : ct(ff, ef, bf, tf)
      }
      const bf = ff.loadoutPerks.find((ff => ff.loadoutPerkId === If));
      return bf ? function(ff, tf, If) {
        const bf = tf.loadoutPerkOwned,
          ef = tf.loadoutPerkEquipped,
          Lf = tf.loadoutPerkName,
          nf = Et(ff);
        if ("loadoutUnlock" === If) {
          if (bf || !et(ff, tf.loadoutPerkCost)) return null;
          const If = {
            ...tf,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !nf
          };
          return {
            board: zt(ut(ff, tf.loadoutPerkCost), If),
            notice: Xt(nf ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", Lf)
          }
        }
        if ("loadoutUpgrade" === If || !bf || "loadoutEquip" === If === ef || !ef && nf) return null;
        return {
          board: zt(ff, {
            ...tf,
            loadoutPerkEquipped: !ef
          }),
          notice: Xt(ef ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", Lf)
        }
      }(ff, bf, tf) : null
    }

    function ct(ff, tf, If, bf) {
      const ef = If.loadoutOptionOwnedTier,
        Lf = If.loadoutOptionName;
      if ("loadoutEquip" === bf) return 0 === ef ? null : {
        board: Dt(ff, tf, If.loadoutOptionId, null),
        notice: Xt("loadoutNoticeEquipped", Lf)
      };
      const nf = "loadoutUnlock" === bf;
      if (nf && 0 !== ef || "loadoutUpgrade" === bf && (0 === ef || ef >= If.loadoutOptionTiers.length) || "loadoutUnequip" === bf) return null;
      const Ef = If.loadoutOptionTiers[ef].loadoutTierCost;
      if (!et(ff, Ef)) return null;
      const af = {
          ...If,
          loadoutOptionOwnedTier: ef + 1
        },
        df = nf ? If.loadoutOptionId : tf.loadoutSlotEquippedId;
      return {
        board: Dt(ut(ff, Ef), tf, df, af),
        notice: nf ? Xt("loadoutNoticeUnlocked", Lf) : Xt("loadoutNoticeUpgraded", Lf, ef + 1)
      }
    }

    function st(ff, tf, If, bf) {
      const ef = If.loadoutOptionOwnedTier > 0,
        Lf = If.loadoutOptionName;
      if ("loadoutEquip" === bf && ef) return {
        board: Dt(ff, tf, If.loadoutOptionId, null),
        notice: Xt("loadoutNoticeEquipped", Lf)
      };
      const nf = If.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== bf || ef || !et(ff, nf) ? null : {
        board: Dt(ut(ff, nf), tf, If.loadoutOptionId, {
          ...If,
          loadoutOptionOwnedTier: 1
        }),
        notice: Xt("loadoutNoticeUnlocked", Lf)
      }
    }

    function Dt(ff, tf, If, bf) {
      const ef = {
        ...tf,
        loadoutSlotEquippedId: If,
        loadoutSlotOptions: tf.loadoutSlotOptions.map((ff => null !== bf && ff.loadoutOptionId === bf.loadoutOptionId ? bf : ff))
      };
      return {
        ...ff,
        loadoutSlots: ff.loadoutSlots.map((ff => ff === tf ? ef : ff))
      }
    }

    function zt(ff, tf) {
      return {
        ...ff,
        loadoutPerks: ff.loadoutPerks.map((ff => ff.loadoutPerkId === tf.loadoutPerkId ? tf : ff))
      }
    }

    function ut(ff, tf) {
      return {
        ...ff,
        loadoutCoins: ff.loadoutCoins - tf.loadoutCostCoins,
        loadoutHeldParts: ff.loadoutHeldParts.map((ff => {
          const If = tf.loadoutCostParts.find((tf => tf.loadoutPartCurrency === ff.loadoutHeldPartCurrency));
          return If ? {
            ...ff,
            loadoutHeldPartAmount: ff.loadoutHeldPartAmount - If.loadoutPartAmount
          } : ff
        }))
      }
    }

    function Xt(ff, tf) {
      return {
        loadoutNoticeKey: ff,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: tf,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const ot = "containmentLoadoutView";
    class Ct extends bt {
      constructor(ff, tf, If, bf) {
        super(ff, tf, If, bf, ((ff, tf) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ff,
            loadoutOptionId: tf
          }
        })), dt), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ff => {
          this.slot = ff, this.selectedId = wt(this.board, ff), this.emit()
        }
      }
      messageOpens(ff) {
        return ff.loadoutMessageOpens
      }
      messageNotice(ff) {
        return ff.loadoutNotice
      }
      openingSelection(ff) {
        return wt(ff, this.slot)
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

    function wt(ff, tf) {
      if ("loadoutPerks" === tf) {
        var If;
        const tf = ff.loadoutPerks;
        return (null !== (If = tf.find((ff => ff.loadoutPerkEquipped))) && void 0 !== If ? If : tf[0]).loadoutPerkId
      }
      return nt(ff, tf).loadoutSlotEquippedId
    }
    const Ut = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var Jt = If(40724),
      rt = If(1460);
    const Tt = {
        loadoutPrimary: `${lf}:loadoutSlotPrimary`,
        loadoutSecondary: `${lf}:loadoutSlotSecondary`,
        loadoutOffensive: `${lf}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${lf}:loadoutSlotSelfHelp`,
        loadoutArmour: `${lf}:loadoutSlotArmour`,
        loadoutPerks: `${lf}:loadoutSlotPerks`
      },
      Ot = {
        section: "right",
        wz: "bottom",
        act: "top"
      },
      kt = (0, bf.createContext)({
        step: null,
        targetRef: () => {}
      });

    function Kt() {
      const {
        step: ff,
        targetRef: tf
      } = (0, bf.useContext)(kt);
      return (If, bf) => (null === ff || void 0 === ff ? void 0 : ff.kind) === If && ff.id === bf ? tf : void 0
    }

    function lt(ff, tf) {
      const If = tf.loadoutTargetId;
      if ("loadoutPerks" === tf.loadoutTargetSection) {
        const tf = ff.loadoutPerks.find((ff => ff.loadoutPerkId === If));
        return {
          name: tf.loadoutPerkName,
          owned: tf.loadoutPerkOwned,
          equipped: tf.loadoutPerkEquipped
        }
      }
      const bf = nt(ff, tf.loadoutTargetSection),
        ef = bf.loadoutSlotOptions.find((ff => ff.loadoutOptionId === If));
      return {
        name: ef.loadoutOptionName,
        owned: ef.loadoutOptionOwnedTier > 0,
        equipped: bf.loadoutSlotEquippedId === If
      }
    }

    function Bt(ff, tf, If, bf) {
      const [ef, Lf] = ff(`${lf}:${tf}`, {
        [If]: "\x01"
      }).split("\x01");
      return (0, Kf.jsxs)(Kf.Fragment, {
        children: [ef, (0, Kf.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: bf
        }), Lf]
      })
    }

    function Qt(ff) {
      let {
        view: tf,
        onDismiss: If,
        children: ef
      } = ff;
      const {
        t: Lf
      } = (0, Df.B)(), nf = tf.loadout, Ef = tf.open ? nf.loadoutWalkthrough.map((ff => ({
        target: ff,
        info: lt(nf, ff)
      }))).find((ff => {
        let {
          info: tf
        } = ff;
        return !tf.equipped
      })) : void 0;
      let af = null,
        df = null;
      if (void 0 !== Ef) {
        const {
          target: ff,
          info: If
        } = Ef;
        tf.slot !== ff.loadoutTargetSection ? (af = {
          kind: "section",
          id: ff.loadoutTargetSection
        }, df = Bt(Lf, "loadoutWalkthroughSection", "section", Lf(Tt[ff.loadoutTargetSection]))) : tf.selectedId !== ff.loadoutTargetId ? (af = {
          kind: "wz",
          id: ff.loadoutTargetId
        }, df = Bt(Lf, "loadoutWalkthroughPick", "name", If.name)) : (af = {
          kind: "act",
          id: ff.loadoutTargetId
        }, df = Bt(Lf, If.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", If.name))
      }
      const sf = null === af ? null : function(ff) {
          return `${ff.kind}:${ff.id}`
        }(af),
        [zf, uf] = (0, bf.useState)(null),
        Xf = (0, bf.useCallback)((ff => {
          uf((tf => null !== ff ? {
            key: sf,
            node: ff
          } : (null === tf || void 0 === tf ? void 0 : tf.key) === sf ? null : tf))
        }), [sf]),
        of = null !== sf && (null === zf || void 0 === zf ? void 0 : zf.key) === sf ? zf.node : null;
      return (0, Kf.jsxs)(kt.Provider, {
        value: {
          step: af,
          targetRef: Xf
        },
        children: [ef, null !== af && null !== of && (0, Kf.jsx)(Yt, {
          target: of,
          placement: Ot[af.kind],
          onDismiss: If,
          children: df
        }, sf)]
      })
    }

    function Yt(ff) {
      let {
        target: tf,
        placement: If,
        onDismiss: ef,
        children: Lf
      } = ff;
      const {
        t: nf
      } = (0, Df.B)(), Ef = (0, bf.useRef)(tf);
      return Ef.current = tf, (0, rt.r)("popup", Ef, ef), (0, Kf.jsxs)(Jt.d, {
        target: tf,
        placement: If,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, Kf.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, Kf.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: Ut,
            alt: "",
            draggable: !1
          }), (0, Kf.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: nf(`${lf}:operatorName`)
          }), (0, Kf.jsx)(Xf.o, {
            onClick: ef,
            ariaLabel: nf(`${lf}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, Kf.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: Lf
        })]
      })
    }
    const At = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function St(ff) {
      let {
        cost: tf,
        loadout: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)();
      return tf.loadoutCostCoins <= 0 && 0 === tf.loadoutCostParts.length ? (0, Kf.jsx)("span", {
        className: "LoadoutCost",
        children: bf(`${lf}:loadoutFree`)
      }) : (0, Kf.jsxs)("span", {
        className: "LoadoutCost",
        children: [tf.loadoutCostCoins > 0 && (0, Kf.jsx)(Sf, {
          itemName: Bf,
          amount: tf.loadoutCostCoins,
          held: If.loadoutCoins
        }), tf.loadoutCostParts.map((ff => {
          const tf = Lt(If, ff.loadoutPartCurrency);
          return (0, Kf.jsx)(Sf, {
            itemName: tf.loadoutHeldPartItem,
            amount: ff.loadoutPartAmount,
            held: tf.loadoutHeldPartAmount
          }, ff.loadoutPartCurrency)
        }))]
      })
    }
    const Vt = {
      loadoutStatFireRate: `${lf}:loadoutUnitPerMinute`,
      loadoutStatReload: `${lf}:loadoutUnitSeconds`,
      loadoutStatResupply: `${lf}:loadoutUnitSeconds`
    };

    function jt(ff) {
      return "loadoutStatPotency" === ff.loadoutStatKind ? (0, tt.L)(ff.loadoutStatValue) : String(ff.loadoutStatValue)
    }

    function Rt(ff) {
      var tf;
      let {
        option: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)(), ef = If.loadoutOptionTiers, Lf = null === (tf = ef[0]) || void 0 === tf ? void 0 : tf.loadoutTierStats.map((ff => ff.loadoutStatKind));
      if (!Lf || 0 === Lf.length) return null;
      const nf = If.loadoutOptionOwnedTier,
        Ef = (ff, tf) => {
          var If;
          return null === (If = ef[ff]) || void 0 === If ? void 0 : If.loadoutTierStats.find((ff => ff.loadoutStatKind === tf))
        };
      return (0, Kf.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, Kf.jsx)("thead", {
          children: (0, Kf.jsxs)("tr", {
            children: [(0, Kf.jsx)("th", {}), ef.map(((ff, tf) => (0, Kf.jsx)("th", {
              className: df()({
                Current: tf + 1 === nf,
                Next: tf === nf
              }),
              children: bf(`${lf}:loadoutTier`, {
                tier: (0, tt.L)(tf + 1)
              })
            }, tf)))]
          })
        }), (0, Kf.jsx)("tbody", {
          children: Lf.map((ff => {
            const tf = Vt[ff];
            return (0, Kf.jsxs)("tr", {
              children: [(0, Kf.jsxs)("th", {
                scope: "row",
                children: [bf(`${lf}:${ff}`), tf && (0, Kf.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: bf(tf)
                })]
              }), ef.map(((tf, If) => {
                const bf = Ef(If, ff),
                  ef = If > 0 ? Ef(If - 1, ff) : void 0,
                  Lf = bf && ef ? bf.loadoutStatValue - ef.loadoutStatValue : 0,
                  af = At.has(ff) ? Lf < 0 : Lf > 0,
                  sf = If === nf;
                return (0, Kf.jsxs)("td", {
                  className: df()({
                    Current: If + 1 === nf,
                    Next: sf,
                    Gain: af,
                    Owned: If < nf
                  }),
                  children: [sf && af && (0, Kf.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: Lf < 0 ? "\u25bc" : "\u25b2"
                  }), bf ? jt(bf) : "-"]
                }, If)
              }))]
            }, ff)
          }))
        })]
      })
    }

    function Pt(ff) {
      let {
        view: tf,
        controller: If,
        slot: bf,
        option: ef
      } = ff;
      const {
        t: Lf
      } = (0, Df.B)(), nf = tf.loadout, Ef = ef.loadoutOptionOwnedTier, af = ef.loadoutOptionTiers.length, df = bf.loadoutSlotEquippedId === ef.loadoutOptionId, sf = Ef < af ? ef.loadoutOptionTiers[Ef].loadoutTierCost : null, zf = null !== sf && et(nf, sf), uf = ef.loadoutOptionId, of = Kt();
      return (0, Kf.jsxs)(Kf.Fragment, {
        children: [(0, Kf.jsx)(mt, {
          icon: ef.loadoutOptionIcon,
          name: ef.loadoutOptionName,
          status: 0 === Ef ? Lf(`${lf}:loadoutLocked`) : af > 1 ? Lf(`${lf}:loadoutTier`, {
            tier: (0, tt.L)(Ef)
          }) : null,
          locked: 0 === Ef,
          equipped: df
        }), (0, Kf.jsx)("p", {
          className: "BoardDescription",
          children: ef.loadoutOptionDescription
        }), (0, Kf.jsx)(Rt, {
          option: ef
        }), (0, Kf.jsxs)("div", {
          ref: of("act", uf),
          className: "BoardActions",
          children: [null !== sf && (0, Kf.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Kf.jsx)(St, {
              cost: sf,
              loadout: nf
            }), (0, Kf.jsx)(Xf.q, {
              disabled: !zf || tf.pending,
              onClick: () => {
                If.act(0 === Ef ? "loadoutUnlock" : "loadoutUpgrade", uf)
              },
              children: 0 === Ef ? Lf(`${lf}:loadoutUnlock`) : Lf(`${lf}:loadoutUpgrade`, {
                tier: (0, tt.L)(Ef + 1)
              })
            })]
          }), null === sf && af > 1 && (0, Kf.jsx)("span", {
            className: "BoardHint",
            children: Lf(`${lf}:loadoutMaxed`)
          }), Ef > 0 && !df && (0, Kf.jsx)(Xf.i, {
            disabled: tf.pending,
            onClick: () => {
              If.act("loadoutEquip", uf)
            },
            children: Lf(`${lf}:loadoutEquip`)
          })]
        })]
      })
    }

    function yt(ff) {
      let {
        view: tf,
        controller: If,
        perk: bf
      } = ff;
      const {
        t: ef
      } = (0, Df.B)(), Lf = tf.loadout, nf = Et(Lf), Ef = bf.loadoutPerkId, af = Kt();
      return (0, Kf.jsxs)(Kf.Fragment, {
        children: [(0, Kf.jsx)(mt, {
          icon: bf.loadoutPerkIcon,
          name: bf.loadoutPerkName,
          status: bf.loadoutPerkOwned ? null : ef(`${lf}:loadoutLocked`),
          locked: !bf.loadoutPerkOwned,
          equipped: bf.loadoutPerkEquipped
        }), (0, Kf.jsx)("p", {
          className: "BoardDescription",
          children: bf.loadoutPerkDescription
        }), (0, Kf.jsxs)("div", {
          ref: af("act", Ef),
          className: "BoardActions",
          children: [!bf.loadoutPerkOwned && (0, Kf.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, Kf.jsx)(St, {
              cost: bf.loadoutPerkCost,
              loadout: Lf
            }), (0, Kf.jsx)(Xf.q, {
              disabled: !et(Lf, bf.loadoutPerkCost) || tf.pending,
              onClick: () => {
                If.act("loadoutUnlock", Ef)
              },
              children: ef(`${lf}:loadoutUnlock`)
            })]
          }), bf.loadoutPerkOwned && !bf.loadoutPerkEquipped && (0, Kf.jsx)(Xf.i, {
            disabled: nf || tf.pending,
            onClick: () => {
              If.act("loadoutEquip", Ef)
            },
            children: ef(`${lf}:loadoutEquip`)
          }), bf.loadoutPerkOwned && !bf.loadoutPerkEquipped && nf && (0, Kf.jsx)("span", {
            className: "BoardHint",
            children: ef(`${lf}:loadoutSocketsFullHint`)
          }), bf.loadoutPerkEquipped && (0, Kf.jsx)(Xf.db, {
            disabled: tf.pending,
            onClick: () => {
              If.act("loadoutUnequip", Ef)
            },
            children: ef(`${lf}:loadoutUnequip`)
          })]
        })]
      })
    }

    function mt(ff) {
      let {
        icon: tf,
        name: If,
        status: bf,
        locked: ef,
        equipped: Lf
      } = ff;
      const {
        t: nf
      } = (0, Df.B)();
      return (0, Kf.jsxs)(Pf, {
        icon: (0, Kf.jsx)(Yf, {
          itemName: tf
        }),
        name: If,
        children: [null !== bf && (0, Kf.jsx)("span", {
          className: df()("LoadoutStatusText", {
            Locked: ef
          }),
          children: bf
        }), Lf && (0, Kf.jsx)("span", {
          className: "BoardBadge",
          children: nf(`${lf}:loadoutEquippedBadge`)
        })]
      })
    }

    function ht(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const bf = tf.loadout;
      if ("loadoutPerks" === tf.slot) {
        const ff = bf.loadoutPerks.find((ff => ff.loadoutPerkId === tf.selectedId));
        return (0, Kf.jsx)("section", {
          className: "BoardDetail",
          children: ff && (0, Kf.jsx)(yt, {
            view: tf,
            controller: If,
            perk: ff
          })
        })
      }
      const ef = nt(bf, tf.slot),
        Lf = ef.loadoutSlotOptions.find((ff => ff.loadoutOptionId === tf.selectedId));
      return (0, Kf.jsx)("section", {
        className: "BoardDetail",
        children: Lf && (0, Kf.jsx)(Pt, {
          view: tf,
          controller: If,
          slot: ef,
          option: Lf
        })
      })
    }

    function vt(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)(), ef = tf.loadout, Lf = Kt();
      return (0, Kf.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": bf(`${lf}:loadoutKit`),
        children: [ef.loadoutSlots.map((ff => {
          const ef = ff.loadoutSlotOptions.find((tf => tf.loadoutOptionId === ff.loadoutSlotEquippedId));
          return (0, Kf.jsxs)("button", {
            ref: Lf("section", ff.loadoutSlotKind),
            type: "button",
            className: df()("LoadoutKitSlot", {
              Selected: tf.slot === ff.loadoutSlotKind
            }),
            onClick: () => {
              If.selectSlot(ff.loadoutSlotKind)
            },
            children: [(0, Kf.jsx)("span", {
              className: "LoadoutKitIcon",
              children: ef && (0, Kf.jsx)(Yf, {
                itemName: ef.loadoutOptionIcon
              })
            }), (0, Kf.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, Kf.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, Kf.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: bf(Tt[ff.loadoutSlotKind])
                }), ef && (0, Kf.jsx)(It.b, {
                  owned: ef.loadoutOptionOwnedTier,
                  total: ef.loadoutOptionTiers.length
                })]
              }), (0, Kf.jsx)("span", {
                className: "LoadoutKitName",
                children: null === ef || void 0 === ef ? void 0 : ef.loadoutOptionName
              })]
            })]
          }, ff.loadoutSlotKind)
        })), (0, Kf.jsx)(Nt, {
          view: tf,
          controller: If
        })]
      })
    }

    function Nt(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const {
        t: bf
      } = (0, Df.B)(), ef = tf.loadout, Lf = ef.loadoutPerks.filter((ff => ff.loadoutPerkEquipped)), nf = Kt();
      return (0, Kf.jsxs)("button", {
        ref: nf("section", "loadoutPerks"),
        type: "button",
        className: df()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === tf.slot
        }),
        onClick: () => {
          If.selectSlot("loadoutPerks")
        },
        children: [(0, Kf.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, Kf.jsx)("span", {
            className: "LoadoutKitLabel",
            children: bf(Tt.loadoutPerks)
          }), (0, Kf.jsx)("span", {
            className: "LoadoutPerkCount",
            children: bf(`${lf}:loadoutPerkCount`, {
              equipped: String(Lf.length),
              max: String(ef.loadoutMaxPerks)
            })
          })]
        }), (0, Kf.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: ef.loadoutMaxPerks
          }, ((ff, tf) => {
            const If = Lf[tf];
            return (0, Kf.jsxs)("span", {
              className: df()("LoadoutSocket", {
                Filled: If,
                Empty: !If
              }),
              children: [(0, Kf.jsx)("span", {
                className: "LoadoutSocketWell",
                children: If && (0, Kf.jsx)(Yf, {
                  itemName: If.loadoutPerkIcon
                })
              }), (0, Kf.jsx)("span", {
                className: "LoadoutSocketName",
                children: If ? If.loadoutPerkName : bf(`${lf}:loadoutPerkSocketEmpty`)
              })]
            }, tf)
          }))
        })]
      })
    }

    function Gt(ff) {
      let {
        icon: tf,
        name: If,
        selected: bf,
        equipped: ef,
        locked: Lf,
        ownedTier: nf,
        tiers: Ef,
        buttonRef: af,
        onSelect: df
      } = ff;
      const {
        t: sf
      } = (0, Df.B)();
      return (0, Kf.jsxs)(Rf, {
        icon: (0, Kf.jsx)(Yf, {
          itemName: tf
        }),
        name: If,
        selected: bf,
        locked: Lf,
        buttonRef: af,
        onSelect: df,
        children: [ef && (0, Kf.jsx)("span", {
          className: "BoardBadge",
          children: sf(`${lf}:loadoutEquippedBadge`)
        }), Lf && (0, Kf.jsx)("span", {
          className: "BoardBadge Muted",
          children: sf(`${lf}:loadoutLocked`)
        }), !Lf && (0, Kf.jsx)(It.b, {
          owned: nf,
          total: Ef
        })]
      })
    }

    function Zt(ff) {
      let {
        view: tf,
        controller: If
      } = ff;
      const bf = tf.loadout,
        ef = Kt();
      if ("loadoutPerks" === tf.slot) return (0, Kf.jsx)("div", {
        className: "BoardTiles",
        children: bf.loadoutPerks.map((ff => (0, Kf.jsx)(Gt, {
          icon: ff.loadoutPerkIcon,
          name: ff.loadoutPerkName,
          selected: tf.selectedId === ff.loadoutPerkId,
          equipped: ff.loadoutPerkEquipped,
          locked: !ff.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: ef("wz", ff.loadoutPerkId),
          onSelect: () => {
            If.select(ff.loadoutPerkId)
          }
        }, ff.loadoutPerkId)))
      });
      const Lf = nt(bf, tf.slot);
      return (0, Kf.jsx)("div", {
        className: "BoardTiles",
        children: Lf.loadoutSlotOptions.map((ff => (0, Kf.jsx)(Gt, {
          icon: ff.loadoutOptionIcon,
          name: ff.loadoutOptionName,
          selected: tf.selectedId === ff.loadoutOptionId,
          equipped: Lf.loadoutSlotEquippedId === ff.loadoutOptionId,
          locked: 0 === ff.loadoutOptionOwnedTier,
          ownedTier: ff.loadoutOptionOwnedTier,
          tiers: ff.loadoutOptionTiers.length,
          buttonRef: ef("wz", ff.loadoutOptionId),
          onSelect: () => {
            If.select(ff.loadoutOptionId)
          }
        }, ff.loadoutOptionId)))
      })
    }

    function xt(ff) {
      let {
        loadout: tf
      } = ff;
      return (0, Kf.jsx)(yf, {
        coins: tf.loadoutCoins,
        children: tf.loadoutHeldParts.filter((ff => ff.loadoutHeldPartAmount > 0)).map((ff => (0, Kf.jsx)(Sf, {
          itemName: ff.loadoutHeldPartItem,
          amount: ff.loadoutHeldPartAmount
        }, ff.loadoutHeldPartCurrency)))
      })
    }

    function it(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, sf.f)(ot, tf.getSnapshot()),
        {
          t: bf
        } = (0, Df.B)();
      if (null === If.loadout) return null;
      const ef = If.notice;
      return (0, Kf.jsx)(Qt, {
        view: If,
        onDismiss: tf.dismiss,
        children: (0, Kf.jsxs)(Qf, {
          open: If.open,
          onDismiss: tf.dismiss,
          title: bf(`${lf}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, Kf.jsx)(xt, {
            loadout: If.loadout
          }),
          statusRefused: null === ef || void 0 === ef ? void 0 : ef.loadoutNoticeRefused,
          status: (0, Kf.jsxs)(Kf.Fragment, {
            children: [(0, Kf.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: bf(`${lf}:loadoutRadioBadge`)
            }), null !== ef && bf(`${lf}:${ef.loadoutNoticeKey}`, {
              name: ef.loadoutNoticeName,
              tier: (0, tt.L)(ef.loadoutNoticeTier),
              max: String(If.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, Kf.jsx)(vt, {
            view: If,
            controller: tf
          }), (0, Kf.jsx)(Zt, {
            view: If,
            controller: tf
          }), (0, Kf.jsx)(ht, {
            view: If,
            controller: tf
          })]
        })
      })
    }

    function Mt(ff, tf, If) {
      const bf = ff.locatorEntries.find((ff => ff.locatorEntryId === If));
      if (!bf) return null;
      const ef = bf.locatorEntryName;
      if ("locatorDisarm" === tf) return bf.locatorEntryArmed ? {
        board: Wt(ff, null),
        notice: qt("locatorNoticeDisarmed", ef)
      } : null;
      if ("locatorArm" === tf) return bf.locatorEntryOwned && !bf.locatorEntryArmed ? {
        board: Wt(ff, If),
        notice: qt("locatorNoticeArmed", ef)
      } : null;
      if (bf.locatorEntryOwned || ff.locatorCoins < bf.locatorEntryPrice) return null;
      const Lf = Wt({
        ...ff,
        locatorCoins: ff.locatorCoins - bf.locatorEntryPrice
      }, If);
      return {
        board: {
          ...Lf,
          locatorEntries: Lf.locatorEntries.map((ff => ff.locatorEntryId === If ? {
            ...ff,
            locatorEntryOwned: !0
          } : ff))
        },
        notice: qt("locatorNoticeBought", ef)
      }
    }

    function Wt(ff, tf) {
      return {
        ...ff,
        locatorEntries: ff.locatorEntries.map((ff => {
          const If = ff.locatorEntryId === tf;
          return ff.locatorEntryArmed === If ? ff : {
            ...ff,
            locatorEntryArmed: If
          }
        }))
      }
    }

    function qt(ff, tf) {
      return {
        locatorNoticeKey: ff,
        locatorNoticeRefused: !1,
        locatorNoticeName: tf
      }
    }
    const gt = "containmentLocatorView";
    class pt extends bt {
      constructor(ff, tf, If, bf) {
        super(ff, tf, If, bf, ((ff, tf) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ff,
            locatorAnomalyId: tf
          }
        })), Mt), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ff) {
        return ff.locatorMessageOpens
      }
      messageNotice(ff) {
        return ff.locatorNotice
      }
      openingSelection(ff) {
        var tf;
        const If = ff.locatorEntries;
        return (null !== (tf = If.find((ff => ff.locatorEntryArmed))) && void 0 !== tf ? tf : If[0]).locatorEntryId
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
    const Ft = {
        locatorContained: `${lf}:locatorFlavourContained`,
        locatorEncountered: `${lf}:locatorFlavourEncountered`,
        locatorUnseen: `${lf}:locatorFlavourUnseen`
      },
      Ht = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${lf}:locatorAttunedNormal`,
        codexHardOnly: `${lf}:locatorAttunedHard`
      };

    function fI() {
      return (0, Kf.jsx)(Kf.Fragment, {
        children: Array.from({
          length: 5
        }, ((ff, tf) => (0, Kf.jsx)("span", {
          className: "LocatorFly",
          children: (0, Kf.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, tf)))
      })
    }

    function tI(ff) {
      let {
        entry: tf
      } = ff;
      const {
        t: If
      } = (0, Df.B)();
      return tf.locatorEntryArmed ? (0, Kf.jsx)("span", {
        className: "BoardBadge Armed",
        children: If(`${lf}:locatorArmedBadge`)
      }) : tf.locatorEntryOwned ? (0, Kf.jsx)("span", {
        className: "BoardBadge",
        children: If(`${lf}:locatorOwnedBadge`)
      }) : null
    }

    function II(ff) {
      let {
        entry: tf,
        coins: If,
        inTile: bf = !1
      } = ff;
      return (0, Kf.jsx)(Sf, {
        itemName: Bf,
        amount: tf.locatorEntryPrice,
        held: If,
        inTile: bf
      })
    }

    function bI(ff) {
      let {
        view: tf,
        controller: If,
        entry: bf
      } = ff;
      const {
        t: ef
      } = (0, Df.B)(), Lf = bf.locatorEntryId, nf = tf.locators.locatorEntries.find((ff => ff.locatorEntryArmed && ff !== bf));
      return (0, Kf.jsxs)("div", {
        className: "BoardActions",
        children: [bf.locatorEntryArmed && (0, Kf.jsx)(Xf.db, {
          disabled: tf.pending,
          onClick: () => {
            If.act("locatorDisarm", Lf)
          },
          children: ef(`${lf}:locatorDisarm`)
        }), bf.locatorEntryOwned && !bf.locatorEntryArmed && (0, Kf.jsx)(Xf.i, {
          disabled: tf.pending,
          onClick: () => {
            If.act("locatorArm", Lf)
          },
          children: ef(`${lf}:locatorArm`)
        }), !bf.locatorEntryOwned && (0, Kf.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, Kf.jsx)(II, {
            entry: bf,
            coins: tf.locators.locatorCoins
          }), (0, Kf.jsx)(Xf.q, {
            disabled: tf.locators.locatorCoins < bf.locatorEntryPrice || tf.pending,
            onClick: () => {
              If.act("locatorBuy", Lf)
            },
            children: ef(`${lf}:locatorBuy`)
          })]
        }), nf && !bf.locatorEntryArmed && (0, Kf.jsx)("span", {
          className: "BoardHint",
          children: ef(`${lf}:locatorReplacesHint`, {
            name: nf.locatorEntryName
          })
        })]
      })
    }

    function eI(ff) {
      let {
        entry: tf
      } = ff;
      return "locatorUnseen" === tf.locatorEntryStanding ? (0, Kf.jsx)(Yf, {
        itemName: "Compass"
      }) : (0, Kf.jsx)(Af, {
        anomalyId: tf.locatorEntryId,
        caught: "locatorContained" === tf.locatorEntryStanding
      })
    }

    function LI(ff) {
      let {
        view: tf,
        controller: If,
        entry: bf
      } = ff;
      const {
        t: ef
      } = (0, Df.B)(), Lf = Ht[bf.locatorEntryDifficulty];
      return (0, Kf.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, Kf.jsxs)("div", {
          className: df()("LocatorLabel", {
            Armed: bf.locatorEntryArmed
          }),
          children: [(0, Kf.jsx)(Pf, {
            icon: (0, Kf.jsx)(eI, {
              entry: bf
            }),
            name: ef(`${lf}:locatorName`, {
              name: bf.locatorEntryName
            }),
            children: (0, Kf.jsx)(tI, {
              entry: bf
            })
          }), (0, Kf.jsx)("p", {
            className: "BoardDescription",
            children: ef(bf.locatorEntryArmed ? `${lf}:locatorFlavourArmed` : Ft[bf.locatorEntryStanding])
          }), null !== Lf && (0, Kf.jsx)("p", {
            className: "LocatorAttuned",
            children: ef(Lf)
          }), (0, Kf.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: ef(`${lf}:locatorUsage`)
          })]
        }), (0, Kf.jsx)(bI, {
          view: tf,
          controller: If,
          entry: bf
        })]
      })
    }

    function nI(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, sf.f)(gt, tf.getSnapshot()),
        {
          t: bf
        } = (0, Df.B)(),
        ef = If.locators;
      if (null === ef) return null;
      const Lf = ef.locatorEntries.find((ff => ff.locatorEntryId === If.selectedId)),
        nf = If.notice;
      return (0, Kf.jsxs)(Qf, {
        open: If.open,
        onDismiss: tf.dismiss,
        title: bf(`${lf}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, Kf.jsx)(fI, {}),
        headerExtra: (0, Kf.jsx)(yf, {
          coins: ef.locatorCoins
        }),
        statusRefused: null === nf || void 0 === nf ? void 0 : nf.locatorNoticeRefused,
        status: (0, Kf.jsxs)(Kf.Fragment, {
          children: [(0, Kf.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: bf(`${lf}:locatorKeeperName`)
          }), null !== nf && bf(`${lf}:${nf.locatorNoticeKey}`, {
            name: nf.locatorNoticeName
          })]
        }),
        children: [(0, Kf.jsx)("div", {
          className: "BoardTiles",
          children: ef.locatorEntries.map((ff => (0, Kf.jsxs)(Rf, {
            icon: (0, Kf.jsx)(eI, {
              entry: ff
            }),
            name: ff.locatorEntryName,
            selected: ff === Lf,
            locked: !1,
            className: df()("LocatorTag", {
              Armed: ff.locatorEntryArmed
            }),
            onSelect: () => {
              tf.select(ff.locatorEntryId)
            },
            children: [(0, Kf.jsx)(tI, {
              entry: ff
            }), !ff.locatorEntryOwned && (0, Kf.jsx)(II, {
              entry: ff,
              coins: ef.locatorCoins,
              inTile: !0
            })]
          }, ff.locatorEntryId)))
        }), (0, Kf.jsx)(LI, {
          view: If,
          controller: tf,
          entry: Lf
        })]
      })
    }

    function EI(ff) {
      let {
        loadout: tf,
        codex: If,
        locator: bf
      } = ff;
      return (0, Kf.jsxs)(Kf.Fragment, {
        children: [(0, Kf.jsx)(it, {
          controller: tf
        }), (0, Kf.jsx)(ft, {
          controller: If
        }), (0, Kf.jsx)(nI, {
          controller: bf
        })]
      })
    }
    var aI = If(44205);
    class dI {
      constructor(ff) {
        this.sendMessageToServer = ff, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ff, tf) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, tf(), this.notify()
        }), aI.e), this.sendMessageToServer(ff), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ff of this.listeners) ff()
      }
    }
    var cI = If(64485);
    const sI = new Map([
      ["npc_general", Ut],
      ["npc_tentacle_guy", cI]
    ]);

    function DI(ff) {
      const tf = sI.get(ff);
      if (void 0 === tf) return null;
      const If = document.createElement("img");
      return If.src = tf, If.alt = "", If.draggable = !1, If.style.imageRendering = "pixelated", If
    }
    const zI = function() {
      let ff, tf = !1,
        If = null,
        af = null;
      const df = [],
        sf = ff => {
          for (const tf of df) tf !== ff && tf.close();
          (0, Ef.F)()
        },
        Df = ff => {
          ff && (0, Ef.r)()
        },
        zf = new dI((tf => {
          ff.sendMessageToServer(tf.messageType, tf.data)
        })),
        uf = new Ct((ff => {
          nf.f.Os(ot, ff, !0)
        }), sf, Df, zf),
        Xf = new vf((ff => {
          nf.f.Os(hf, ff, !0)
        }), sf, Df),
        of = new pt((ff => {
          nf.f.Os(gt, ff, !0)
        }), sf, Df, zf);
      df.push(uf, Xf, of);
      return {
        onCreate: tf => {
          ff = tf, If = (0, Ef.R)(null, {
            content: (0, bf.createElement)(EI, {
              loadout: uf,
              codex: Xf,
              locator: of
            }),
            onClose: () => {
              for (const ff of df) ff.close()
            }
          }), af = (0, Lf.e)(DI)
        },
        onReceivedMessageFromServer: (ff, tf) => {
          "containmentLoadout" === ff ? uf.Fs(tf) : "containmentLoadoutClose" === ff ? uf.isOpen() && (uf.close(), (0, Ef.o)()) : "containmentCodex" === ff ? Xf.Fs(tf) : "containmentLocator" === ff && of.Fs(tf)
        },
        tD: () => {
          tf || ef.c.get("loadingOverlayVisible") || (tf = !0, ff.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ff, tf;
          null === (ff = If) || void 0 === ff || ff(), If = null, null === (tf = af) || void 0 === tf || tf(), af = null;
          for (const If of df) If.dispose();
          zf.dispose()
        }
      }
    }
  },
  40728: (ff, tf, If) => {
    If.d(tf, {
      B: () => mf,
      F: () => Rf,
      G: () => hf,
      d: () => af,
      g: () => Yf,
      h: () => Ef,
      i: () => jf,
      m: () => Bf,
      o: () => Of,
      r: () => Vf,
      v: () => Sf,
      w: () => lf,
      x: () => Pf,
      y: () => yf
    });
    var bf = If(36);
    const ef = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Lf = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nf = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Ef = Lf.filter((ff => "docsButton" !== ff)),
      af = nf.filter((ff => "aiHelperButton" !== ff)),
      df = "codeEditorTutorials",
      sf = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      Df = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let zf = null,
      uf = null;
    const Xf = new Set,
      of = new Set;
    let Cf = null;
    const wf = new Set,
      Uf = new Set;

    function Jf() {
      Uf.forEach((ff => {
        ff()
      }))
    }

    function rf() {
      if (!zf) {
        const ff = bf.l.getItem(df);
        zf = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ff && null !== ff ? ff : {}
        }
      }
      return zf
    }

    function Tf(ff) {
      const tf = rf();
      tf[ff] || (zf = {
        ...tf,
        [ff]: !0
      }, bf.l.setItem(df, zf))
    }

    function Of(ff) {
      return "docsOverview" === ff ? Lf : "aiHelperOverview" === ff ? nf : uf ? ef[uf] : []
    }

    function kf(ff) {
      return ("worldCodeButton" !== ff || !rf().worldCodeIntroShown) && !wf.has(ff)
    }

    function Kf(ff) {
      var tf;
      return (null === (tf = Cf) || void 0 === tf ? void 0 : tf.name) === ff ? Cf.stepsDone : Xf
    }

    function lf(ff, tf) {
      if (! function(ff) {
          return Cf ? Cf.name === ff : "welcome" === ff
        }(ff) || !kf(tf) || Kf(ff).has(tf)) return !1;
      if (Cf) return !0;
      const If = sf[tf];
      return If ? !rf()[If] || of.has(tf) : !rf()[Df[ff]]
    }

    function Bf(ff) {
      var tf;
      return null !== (tf = Of(ff).find((tf => lf(ff, tf)))) && void 0 !== tf ? tf : null
    }

    function Qf(ff) {
      var tf;
      Tf(Df[ff]), (null === (tf = Cf) || void 0 === tf ? void 0 : tf.name) === ff && (Cf = null)
    }

    function Yf(ff) {
      const tf = (Cf ? [Cf.name] : ["welcome", "docsOverview"]).find((tf => Bf(tf) === ff));
      if (!tf) return;
      Kf(tf).add(ff);
      const If = sf[ff];
      If && (Tf(If), Cf || of.add(ff)), null === Bf(tf) && Qf(tf), Jf()
    }

    function Af(ff, tf) {
      const If = Of(ff),
        bf = Kf(ff);
      for (let ef = If.indexOf(tf) - 1; ef >= 0; ef--)
        if (bf.has(If[ef]) && kf(If[ef])) return If[ef];
      return null
    }

    function Sf(ff, tf) {
      return null !== Af(ff, tf)
    }

    function Vf(ff, tf) {
      const If = Af(ff, tf);
      If && (Kf(ff).delete(If), Jf())
    }

    function jf(ff) {
      Qf(ff), "welcome" === ff && Of("welcome").forEach((ff => {
        const tf = sf[ff];
        tf && Tf(tf)
      })), Jf()
    }

    function Rf(ff) {
      Cf = {
        name: ff,
        stepsDone: new Set
      }, Jf()
    }

    function Pf() {
      (Cf || 0 !== Xf.size || 0 !== of.size) && (Cf = null, Xf.clear(), of.clear(), Jf())
    }

    function yf(ff, tf) {
      const If = tf ? ff : uf === ff ? null : uf;
      If !== uf && (uf = If, Jf())
    }

    function mf(ff, tf) {
      wf.has(ff) === tf && (tf ? wf.delete(ff) : wf.add(ff), Jf())
    }

    function hf(ff) {
      return Uf.add(ff), () => {
        Uf.delete(ff)
      }
    }
  },
  64346: (ff, tf, If) => {
    var bf = {
      "./breach-zero-uncaught.webp": 64352,
      "./breach-zero.webp": 64358,
      "./brood-father-uncaught.webp": 64364,
      "./brood-father.webp": 64369,
      "./carousel-uncaught.webp": 64371,
      "./carousel.webp": 64377,
      "./deadlock-uncaught.webp": 64383,
      "./deadlock.webp": 64385,
      "./doom-warlord-uncaught.webp": 64392,
      "./doom-warlord.webp": 64400,
      "./frost-revenant-uncaught.webp": 64407,
      "./frost-revenant.webp": 64416,
      "./hollow-choir-uncaught.webp": 64422,
      "./hollow-choir.webp": 64424,
      "./magma-warden-uncaught.webp": 64427,
      "./magma-warden.webp": 64432,
      "./patient-zero-uncaught.webp": 64441,
      "./patient-zero.webp": 64449,
      "./siege-engine-uncaught.webp": 64458,
      "./siege-engine.webp": 64465,
      "./warp-stalker-uncaught.webp": 64469,
      "./warp-stalker.webp": 64477
    };

    function ef(ff) {
      var tf = Lf(ff);
      return If(tf)
    }

    function Lf(ff) {
      if (!If.o(bf, ff)) {
        var tf = new Error("Cannot find module '" + ff + "'");
        throw tf.code = "MODULE_NOT_FOUND", tf
      }
      return bf[ff]
    }
    ef.keys = function() {
      return Object.keys(bf)
    }, ef.resolve = Lf, ff.exports = ef, ef.id = 64346
  },
  64352: (ff, tf, If) => {
    ff.exports = If.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  64358: (ff, tf, If) => {
    ff.exports = If.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  64364: (ff, tf, If) => {
    ff.exports = If.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  64369: (ff, tf, If) => {
    ff.exports = If.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  64371: (ff, tf, If) => {
    ff.exports = If.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  64377: (ff, tf, If) => {
    ff.exports = If.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  64383: (ff, tf, If) => {
    ff.exports = If.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  64385: (ff, tf, If) => {
    ff.exports = If.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  64392: (ff, tf, If) => {
    ff.exports = If.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  64400: (ff, tf, If) => {
    ff.exports = If.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  64407: (ff, tf, If) => {
    ff.exports = If.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  64416: (ff, tf, If) => {
    ff.exports = If.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  64422: (ff, tf, If) => {
    ff.exports = If.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  64424: (ff, tf, If) => {
    ff.exports = If.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  64427: (ff, tf, If) => {
    ff.exports = If.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  64432: (ff, tf, If) => {
    ff.exports = If.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  64441: (ff, tf, If) => {
    ff.exports = If.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  64449: (ff, tf, If) => {
    ff.exports = If.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  64458: (ff, tf, If) => {
    ff.exports = If.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  64465: (ff, tf, If) => {
    ff.exports = If.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  64469: (ff, tf, If) => {
    ff.exports = If.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  64477: (ff, tf, If) => {
    ff.exports = If.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  64485: ff => {
    ff.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);