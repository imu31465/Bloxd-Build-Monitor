export const id = 18;
export const ids = [18];
export const modules = {
  66095: (ee, Pe, Ne) => {
    var Me = {
      "./breach-zero-uncaught.webp": 66102,
      "./breach-zero.webp": 66106,
      "./brood-father-uncaught.webp": 66113,
      "./brood-father.webp": 66115,
      "./carousel-uncaught.webp": 66120,
      "./carousel.webp": 66122,
      "./deadlock-uncaught.webp": 66127,
      "./deadlock.webp": 66133,
      "./doom-warlord-uncaught.webp": 66138,
      "./doom-warlord.webp": 66147,
      "./frost-revenant-uncaught.webp": 66154,
      "./frost-revenant.webp": 66158,
      "./hollow-choir-uncaught.webp": 66165,
      "./hollow-choir.webp": 66167,
      "./magma-warden-uncaught.webp": 66173,
      "./magma-warden.webp": 66180,
      "./patient-zero-uncaught.webp": 66182,
      "./patient-zero.webp": 66188,
      "./siege-engine-uncaught.webp": 66192,
      "./siege-engine.webp": 66200,
      "./warp-stalker-uncaught.webp": 66203,
      "./warp-stalker.webp": 66208
    };

    function qe(ee) {
      var Pe = ye(ee);
      return Ne(Pe)
    }

    function ye(ee) {
      if (!Ne.o(Me, ee)) {
        var Pe = new Error("Cannot find module '" + ee + "'");
        throw Pe.code = "MODULE_NOT_FOUND", Pe
      }
      return Me[ee]
    }
    qe.keys = function() {
      return Object.keys(Me)
    }, qe.resolve = ye, ee.exports = qe, qe.id = 66095
  },
  38944: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Ye
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(1411);

    function Ye(ee) {
      let {
        owned: Pe,
        total: Ne
      } = ee;
      return Ne <= 1 ? null : (0, ye.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Ne
        }, ((ee, Ne) => (0, ye.jsx)("span", {
          className: qe()("TierPip", {
            Filled: Ne < Pe
          })
        }, Ne)))
      })
    }
  },
  38633: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => je,
      d: () => Se,
      e: () => Ze,
      i: () => me
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(64),
      Ye = Ne(80),
      te = Ne(1856),
      le = Ne(1974),
      se = Ne(1847),
      Qe = Ne(1639),
      xe = Ne(1535),
      Re = Ne(38635),
      Le = Ne(1411);

    function me(ee) {
      const [Pe, Ne] = (0, ye.useState)((() => (0, Re.k)(ee)));
      return (0, ye.useEffect)((() => (Ne((0, Re.k)(ee)), (0, Re.I)((() => {
        Ne((0, Re.k)(ee))
      })))), [ee]), Pe
    }

    function he(ee, Pe) {
      "function" === typeof ee ? ee(Pe) : ee && (ee.current = Pe)
    }

    function ue(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        enabled: Me = !0
      } = ee;
      const qe = me(Pe);
      return Me && qe === Ne
    }

    function He(ee, Pe) {
      const Ne = (0, Re.n)(ee),
        Me = Ne.indexOf(Pe);
      return !Ne.slice(Me + 1).some((Pe => (0, Re.x)(ee, Pe)))
    }

    function Xe(ee, Pe, Ne, Me) {
      let {
        tutorial: qe,
        step: ye,
        waitForClick: Ye = !1,
        onPrevious: te
      } = ee;
      const le = Pe && (0, Re.v)(qe, ye),
        se = Pe && !He(qe, ye),
        xe = Ye ? Me : Ne;
      let Le = null;
      le ? Le = () => {
        null === te || void 0 === te || te(), (0, Re.r)(qe, ye)
      } : se && (Le = () => {
        (0, Re.j)(qe)
      }), (0, Qe.m)("popup", null !== xe && void 0 !== xe ? xe : Ne, Le, Pe && null !== xe, null, le ? void 0 : "controller:menusSkipTutorial")
    }

    function de(ee) {
      let {
        tutorial: Pe,
        step: Ne,
        text: Me,
        waitForClick: qe = !1,
        onPrevious: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)(), te = He(Pe, Ne);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialStepText",
          children: Me
        }), (0, Le.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, Re.v)(Pe, Ne) && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === ye || void 0 === ye || ye(), (0, Re.r)(Pe, Ne)
            },
            children: Ye("tutorial:back")
          }), !qe && (0, Le.jsx)(le.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.e)(Ne)
            },
            padDefaultFocus: !0,
            children: Ye(te ? "tutorial:done" : "tutorial:next")
          }), !te && (0, Le.jsx)(le.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, Re.j)(Pe)
            },
            children: Ye("tutorial:skip")
          })]
        })]
      })
    }
    const Ve = 6;

    function Fe(ee) {
      let {
        rect: Pe,
        margin: Ne
      } = ee;
      const Me = Math.max(0, Pe.top - Ne),
        qe = Pe.bottom + Ne,
        ye = Math.max(0, Pe.left - Ne),
        Ye = Pe.right + Ne;
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: qe,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: 0,
            width: ye,
            height: qe - Me
          }
        }), (0, Le.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Me,
            left: Ye,
            right: 0,
            height: qe - Me
          }
        })]
      })
    }

    function Se(ee) {
      let {
        target: Pe,
        placement: Ne,
        boxRef: Me,
        className: le,
        spotlight: Qe = !0,
        spotlightMargin: xe = Ve,
        children: Re
      } = ee;
      const {
        getArrowProps: me,
        getTooltipProps: he,
        setTooltipRef: ue,
        setTriggerRef: He,
        update: Xe
      } = (0, te.d)({
        placement: Ne,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xe]
      });
      (0, ye.useLayoutEffect)((() => {
        He(Pe)
      }), [Pe, He]);
      const de = function(ee, Pe) {
        const [Ne, Me] = (0, ye.useState)(null);
        return (0, ye.useEffect)((() => {
          if (!Pe || !ee) return void Me(null);
          let Ne = 0,
            qe = null;
          const ye = () => {
            const Pe = ee.getBoundingClientRect();
            qe && Pe.left === qe.left && Pe.top === qe.top && Pe.width === qe.width && Pe.height === qe.height || (qe = Pe, Me(Pe)), Ne = requestAnimationFrame(ye)
          };
          return ye(), () => {
            cancelAnimationFrame(Ne)
          }
        }), [ee, Pe]), Ne
      }(Pe, Qe);
      (0, ye.useEffect)((() => {
        null === Xe || void 0 === Xe || Xe()
      }), [de, Xe]), (0, ye.useEffect)((() => {
        if (Qe || !Pe || !Xe) return;
        const ee = new ResizeObserver((() => {
          Xe()
        }));
        return ee.observe(Pe), Pe.parentElement && ee.observe(Pe.parentElement), () => {
          ee.disconnect()
        }
      }), [Pe, Qe, Xe]), (0, ye.useEffect)((() => {
        Qe && (null === Pe || void 0 === Pe || Pe.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Pe, Qe]);
      const Se = (0, ye.useCallback)((ee => {
        ue(ee), Me && (Me.current = ee)
      }), [ue, Me]);
      return (0, Ye.createPortal)((0, Le.jsxs)(Le.Fragment, {
        children: [de && (0, Le.jsx)(Fe, {
          rect: de,
          margin: xe
        }), (0, Le.jsxs)("div", {
          ref: Se,
          ...he({
            className: qe()("tooltip-container SmallTextLight TutorialStep", le)
          }),
          children: [Re, (0, Le.jsx)("div", {
            ...me({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, se.n)())
    }
    const Ze = (0, ye.forwardRef)((function(ee, Pe) {
      let {
        placement: Ne = "right",
        children: Me,
        ...qe
      } = ee;
      const Ye = ue(qe),
        te = (0, ye.useRef)(null),
        le = (0, ye.useRef)(null);
      Xe(qe, Ye, te, le);
      const [se, Qe] = (0, ye.useState)(null), xe = Me.ref, Re = (0, ye.useCallback)((ee => {
        le.current = ee, Qe(ee), he(Pe, ee), he(xe, ee)
      }), [Pe, xe]);
      return (0, Le.jsxs)(Le.Fragment, {
        children: [(0, ye.cloneElement)(Me, {
          ref: Re
        }), Ye && (0, Le.jsx)(Se, {
          target: se,
          placement: Ne,
          boxRef: te,
          children: (0, Le.jsx)(de, {
            ...qe
          })
        })]
      })
    }));

    function je(ee) {
      const Pe = ue(ee),
        Ne = (0, ye.useRef)(null);
      return Xe(ee, Pe, Ne, null), Pe ? (0, Ye.createPortal)((0, Le.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Le.jsx)("div", {
          ref: Ne,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Le.jsx)(de, {
            ...ee
          })
        })
      }), (0, se.n)()) : null
    }
  },
  66210: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Me
    });
    class Me {
      constructor(ee, Pe, Ne) {
        this.Dx = ee, this.beforeOpen = Pe, this.afterClose = Ne, this.open = !1, this.DL = !1, this.snapshot = void 0, this.getSnapshot = () => this.snapshot, this.show = () => {
          this.isEnabled() && !this.DL && (this.open = !0, this.beforeOpen(this), this.emit())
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
      closePanel(ee) {
        this.open = !1, this.onClosed(), this.emit(), this.afterClose(ee)
      }
      onClosed() {}
      dispose() {
        this.open = !1, this.emit(), this.DL = !0
      }
      isEnabled() {
        return !0
      }
      emit() {
        this.DL || (this.snapshot = this.buildSnapshot(), this.Dx(this.snapshot))
      }
    }
  },
  66092: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => QN
    });
    var Me = Ne(64);
    var qe = Ne(23),
      ye = Ne(2807),
      Ye = Ne(29),
      te = Ne(4286),
      le = Ne(1373),
      se = Ne.n(le),
      Qe = Ne(1966),
      xe = Ne(1535),
      Re = Ne(7031),
      Le = Ne(1986),
      me = Ne(1974),
      he = Ne(2814),
      ue = Ne(1847),
      He = Ne(2610),
      Xe = Ne(2705),
      de = Ne(141);
    const Ve = Ne(66095),
      Fe = Object.fromEntries(Ve.keys().map((ee => [ee.replace(/^\.\/(.*)\.webp$/, "$1"), Ve(ee)]))),
      Se = new Set;

    function Ze(ee, Pe) {
      const Ne = Pe ? ee : `${ee}-uncaught`,
        Me = (0, de.e)(Fe, Ne);
      return void 0 !== Me || Se.has(Ne) || (Se.add(Ne), console.warn(`Containment Breach has no mugshot ${Ne}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), Me
    }
    var je = Ne(1411);
    const Ke = "containmentBreach",
      ze = "Gold Coin";

    function We(ee) {
      let {
        open: Pe,
        onDismiss: Ne,
        title: Me,
        className: qe,
        decor: ye,
        headerExtra: Ye,
        status: te,
        statusRefused: le = !1,
        children: Qe
      } = ee;
      const xe = `${qe}Title`;
      return (0, je.jsx)(Re.c, {
        show: Pe,
        close: Ne,
        togglePointerLock: !1,
        className: "ContainmentBoardOverlay",
        children: (0, je.jsxs)("section", {
          className: se()("ContainmentBoardPanel", qe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": xe,
          children: [ye && (0, je.jsx)("div", {
            className: "BoardDecor",
            "aria-hidden": "true",
            children: ye
          }), (0, je.jsxs)("header", {
            className: "BoardHeader",
            children: [(0, je.jsx)("h2", {
              id: xe,
              className: "VisuallyHidden",
              children: Me
            }), Ye, (0, je.jsx)(me.l, {
              onClick: Ne
            })]
          }), (0, je.jsx)("div", {
            className: "BoardBody",
            children: Qe
          }), void 0 !== te && (0, je.jsx)("footer", {
            className: se()("BoardStatus", {
              Refused: le
            }),
            children: te
          })]
        })
      })
    }

    function ke(ee) {
      let {
        itemName: Pe
      } = ee;
      return (0, je.jsx)(he.c, {
        itemName: Pe,
        amount: 0
      })
    }

    function De(ee) {
      let {
        anomalyId: Pe,
        caught: Ne
      } = ee;
      const qe = (0, Me.useRef)(null);
      return (0, Le.e)(qe, !Ne), (0, je.jsx)("span", {
        ref: qe,
        className: se()("BoardMugshot", {
          Uncaught: !Ne
        }),
        children: (0, je.jsx)("img", {
          src: Ze(Pe, Ne),
          alt: "",
          draggable: !1
        })
      })
    }

    function Je(ee) {
      let {
        itemName: Pe,
        amount: Ne,
        held: Me,
        inTile: qe = !1
      } = ee;
      return (0, je.jsx)(ue.i, {
        delayShow: 200,
        hoverOnly: qe,
        placement: "top",
        tooltipClassName: "BoardChipTooltipBox",
        tooltipInner: (0, je.jsx)(pe, {
          itemName: Pe,
          amount: Ne,
          held: Me
        }),
        children: (0, je.jsxs)("span", {
          className: se()("BoardChip", {
            Short: void 0 !== Me && Me < Ne
          }),
          children: [(0, je.jsx)("span", {
            className: "BoardChipIcon",
            children: (0, je.jsx)(ke, {
              itemName: Pe
            })
          }), Ne.toLocaleString()]
        })
      })
    }
    const ve = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;

    function pe(ee) {
      var Pe;
      let {
        itemName: Ne,
        amount: Me,
        held: qe
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), Ye = (0, Xe.i)("itemInfo", (ee => ee[Ne])), {
        lore: te,
        droppedBy: le
      } = function(ee) {
        if ("string" !== typeof ee) return {
          lore: ee,
          droppedBy: null
        };
        const Pe = ve.exec(ee);
        return null === Pe ? {
          lore: ee,
          droppedBy: null
        } : {
          lore: "" === Pe[1] ? void 0 : Pe[1],
          droppedBy: Pe[2]
        }
      }(null === Ye || void 0 === Ye ? void 0 : Ye.description);
      return (0, je.jsxs)("div", {
        className: "BoardChipTooltip",
        children: [(0, je.jsxs)("div", {
          className: "BoardChipTooltipHeader",
          children: [(0, je.jsx)("span", {
            className: "BoardChipTooltipIcon",
            children: (0, je.jsx)(ke, {
              itemName: Ne
            })
          }), (0, je.jsx)(He.b, {
            text: null !== (Pe = null === Ye || void 0 === Ye ? void 0 : Ye.displayName) && void 0 !== Pe ? Pe : Ne,
            className: "BoardChipTooltipName"
          })]
        }), (void 0 !== te || null !== le) && (0, je.jsxs)("div", {
          className: "BoardChipTooltipBody",
          children: [void 0 !== te && (0, je.jsx)(He.b, {
            text: te,
            className: "BoardChipTooltipDescription"
          }), null !== le && (0, je.jsxs)("span", {
            className: "BoardChipTooltipSource",
            children: [(0, je.jsx)("span", {
              className: "BoardChipTooltipLabel",
              children: ye(`${Ke}:chipDroppedBy`)
            }), le]
          })]
        }), void 0 !== qe && (0, je.jsxs)("div", {
          className: se()("BoardChipTooltipHeld", {
            Short: qe < Me
          }),
          children: [(0, je.jsx)("span", {
            className: "BoardChipTooltipLabel",
            children: ye(`${Ke}:chipYouHave`)
          }), (0, je.jsxs)("span", {
            className: "BoardChipTooltipCount",
            children: [(0, je.jsx)("span", {
              className: "BoardChipTooltipHeldAmount",
              children: qe.toLocaleString()
            }), ` / ${Me.toLocaleString()}`]
          }), (0, je.jsx)("span", {
            className: "BoardChipTooltipMeter",
            children: (0, je.jsx)("span", {
              style: {
                width: (Me > 0 ? 100 * Math.min(1, qe / Me) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Ae(ee) {
      let {
        icon: Pe,
        name: Ne,
        selected: Me,
        locked: qe,
        className: ye,
        buttonRef: Ye,
        onSelect: te,
        children: le
      } = ee;
      return (0, je.jsxs)("button", {
        ref: Ye,
        type: "button",
        className: se()("BoardTile", ye, {
          Selected: Me,
          Locked: qe
        }),
        onClick: te,
        children: [(0, je.jsx)("span", {
          className: "BoardTileIcon",
          children: Pe
        }), (0, je.jsx)("span", {
          className: "BoardTileName",
          children: Ne
        }), le]
      })
    }

    function ne(ee) {
      let {
        icon: Pe,
        name: Ne,
        children: Me
      } = ee;
      return (0, je.jsxs)("header", {
        className: "BoardDetailHeader",
        children: [(0, je.jsx)("span", {
          className: "BoardDetailIcon",
          children: Pe
        }), (0, je.jsxs)("div", {
          className: "BoardDetailHeading",
          children: [(0, je.jsx)("h3", {
            children: Ne
          }), (0, je.jsx)("span", {
            className: "BoardDetailStatus",
            children: Me
          })]
        })]
      })
    }

    function Ue(ee) {
      let {
        coins: Pe,
        children: Ne
      } = ee;
      return (0, je.jsxs)("div", {
        className: "BoardWallet",
        children: [(0, je.jsx)(Je, {
          itemName: ze,
          amount: Pe
        }), Ne]
      })
    }
    var we = Ne(66210);
    const Ee = "containmentCodexView";
    class Te extends we.c {
      constructor() {
        super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = ee => {
          this.selectedId = ee, this.emit()
        }
      }
      qR(ee) {
        this.entries = ee.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
      }
      buildSnapshot() {
        return {
          open: this.open,
          entries: this.entries,
          selectedId: this.selectedId
        }
      }
    }
    const oe = {
        codexAnyDifficulty: `${Ke}:codexNeedsAny`,
        codexNormalOnly: `${Ke}:codexNeedsNormal`,
        codexHardOnly: `${Ke}:codexNeedsHard`
      },
      ge = {
        codexContained: "Contained",
        codexEncountered: "Sighted",
        codexUnidentified: "Unknown"
      },
      Ge = {
        codexContained: `${Ke}:codexContainedBadge`,
        codexEncountered: `${Ke}:codexEncounteredBadge`,
        codexUnidentified: `${Ke}:codexUnidentifiedBadge`
      },
      re = ["94%", "81%", "88%", "46%", "72%"];

    function Be(ee) {
      let {
        entry: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)();
      return (0, je.jsx)("span", {
        className: se()("BoardBadge", ge[Pe.codexEntryState]),
        children: Ne(Ge[Pe.codexEntryState])
      })
    }

    function Ce(ee) {
      const {
        t: Pe
      } = (0, xe.D)();
      return "codexUnidentified" === ee.codexEntryState ? Pe(`${Ke}:codexUnidentifiedName`) : ee.codexEntryName
    }

    function fe(ee) {
      let {
        entry: Pe
      } = ee;
      return "codexUnidentified" === Pe.codexEntryState ? (0, je.jsx)(ke, {
        itemName: "Book"
      }) : (0, je.jsxs)("span", {
        className: "CodexPhoto",
        children: [(0, je.jsx)(De, {
          anomalyId: Pe.codexEntryId,
          caught: "codexContained" === Pe.codexEntryState
        }), (0, je.jsx)("img", {
          className: "CodexPaperclip",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
          alt: "",
          draggable: !1
        })]
      })
    }

    function Ie(ee) {
      let {
        entry: Pe,
        selected: Ne,
        onSelect: Me
      } = ee;
      const qe = "codexUnidentified" === Pe.codexEntryState;
      return (0, je.jsxs)(Ae, {
        icon: (0, je.jsx)(fe, {
          entry: Pe
        }),
        name: Ce(Pe),
        selected: Ne,
        locked: qe,
        className: se()("CodexFolder", ge[Pe.codexEntryState]),
        onSelect: () => {
          Me(Pe.codexEntryId)
        },
        children: [!qe && (0, je.jsx)(Be, {
          entry: Pe
        }), qe && (0, je.jsx)("img", {
          className: "CodexSeal",
          src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAARElEQVR4nGNggIIGHp7/MAzjw+TAnMf+/mB8RkQEjOGKYZLIgsiK4AqQJZA1gBXAOHgVwCRQJJEdCVOEYj8yQPciTAEAz0hgyamUqskAAAAASUVORK5CYII=",
          alt: "",
          draggable: !1
        })]
      })
    }

    function ie(ee) {
      let {
        count: Pe
      } = ee;
      const Ne = [];
      for (let Me = Math.min(Pe, 25); Me > 0; Me -= 5) Ne.push(Math.min(Me, 5));
      return (0, je.jsx)("span", {
        className: "CodexTallyMarks",
        "aria-hidden": "true",
        children: Ne.map(((ee, Pe) => (0, je.jsx)("span", {
          className: se()("CodexTallyGroup", {
            Gate: 5 === ee
          }),
          children: Array.from({
            length: Math.min(ee, 4)
          }, ((ee, Pe) => (0, je.jsx)("span", {
            className: "CodexTallyMark"
          }, Pe)))
        }, Pe)))
      })
    }

    function Oe(ee) {
      let {
        contained: Pe,
        total: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return (0, je.jsxs)("div", {
        className: "CodexProgress",
        children: [Me(`${Ke}:codexProgress`, {
          contained: String(Pe),
          total: String(Ne)
        }), (0, je.jsx)("span", {
          className: "CodexProgressMeter",
          children: (0, je.jsx)("span", {
            style: {
              width: Pe / Ne * 100 + "%"
            }
          })
        })]
      })
    }

    function ce(ee) {
      let {
        entry: Pe,
        fileNumber: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)(), qe = "codexContained" === Pe.codexEntryState;
      return (0, je.jsx)("section", {
        className: "BoardDetail",
        children: (0, je.jsxs)("article", {
          className: se()("CodexDossier", ge[Pe.codexEntryState]),
          children: [(0, je.jsx)("span", {
            className: "CodexFileNumber",
            children: Me(`${Ke}:codexFileNumber`, {
              number: String(Ne).padStart(3, "0")
            })
          }), (0, je.jsx)(ne, {
            icon: (0, je.jsx)(fe, {
              entry: Pe
            }),
            name: Ce(Pe),
            children: (0, je.jsx)(Be, {
              entry: Pe
            })
          }), qe && (0, je.jsxs)(je.Fragment, {
            children: [(0, je.jsx)("p", {
              className: "BoardDescription",
              children: Pe.codexEntryLore
            }), (0, je.jsxs)("p", {
              className: "CodexTally",
              children: [Me(`${Ke}:codexContainments`, {
                count: String(Pe.codexEntryContainedCount)
              }), (0, je.jsx)(ie, {
                count: Pe.codexEntryContainedCount
              })]
            }), (0, je.jsx)("span", {
              className: "CodexClosedStamp",
              "aria-hidden": "true",
              children: Me(`${Ke}:codexContainedBadge`)
            })]
          }), !qe && (0, je.jsxs)(je.Fragment, {
            children: [(0, je.jsxs)("div", {
              className: "CodexRedaction",
              children: [re.map((ee => (0, je.jsx)("span", {
                className: "CodexRedactedLine",
                style: {
                  width: ee
                }
              }, ee))), (0, je.jsx)("p", {
                className: "CodexRedacted",
                children: Me(`${Ke}:codexRedacted`)
              })]
            }), "" !== Pe.codexEntryHint && (0, je.jsxs)("aside", {
              className: "CodexNote",
              children: [(0, je.jsx)("h4", {
                children: Me(`${Ke}:codexHintLabel`)
              }), (0, je.jsx)("p", {
                children: Pe.codexEntryHint
              })]
            }), (0, je.jsx)("p", {
              className: "CodexClearance",
              children: Me(oe[Pe.codexEntryDifficulty])
            })]
          })]
        })
      })
    }

    function ae(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Qe.k)(Ee, Pe.getSnapshot()),
        {
          t: Me
        } = (0, xe.D)();
      if (0 === Ne.entries.length) return null;
      const qe = Ne.entries.find((ee => ee.codexEntryId === Ne.selectedId)),
        ye = Ne.entries.filter((ee => "codexContained" === ee.codexEntryState)).length,
        Ye = Ne.entries.map((ee => ee.codexEntryId)).sort().indexOf(qe.codexEntryId) + 1;
      return (0, je.jsxs)(We, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me(`${Ke}:codexTitle`),
        className: "ContainmentCodexPanel",
        headerExtra: (0, je.jsx)(Oe, {
          contained: ye,
          total: Ne.entries.length
        }),
        children: [(0, je.jsx)("div", {
          className: "BoardTiles",
          children: Ne.entries.map((ee => (0, je.jsx)(Ie, {
            entry: ee,
            selected: ee === qe,
            onSelect: Pe.select
          }, ee.codexEntryId)))
        }), (0, je.jsx)(ce, {
          entry: qe,
          fileNumber: Ye
        })]
      })
    }
    var be = Ne(459),
      eP = Ne(38944);
    class PP extends we.c {
      constructor(ee, Pe, Ne, Me, qe, ye) {
        super(ee, Pe, Ne), this.requests = Me, this.toRequest = qe, this.predict = ye, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = ee => {
          this.selectedId = ee, this.emit()
        }, this.act = (ee, Pe) => {
          if (!this.open || null === this.board || !this.requests.send(this.toRequest(ee, Pe), this.rollBack)) return;
          const Ne = this.predict(this.board, ee, Pe);
          null !== Ne && (this.board = Ne.board, this.notice = Ne.notice, this.emit())
        }, this.rollBack = () => {
          this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
        }, this.unsubscribeRequests = Me.subscribe((() => {
          this.emit()
        }))
      }
      qR(ee) {
        const Pe = this.messageOpens(ee);
        if (Pe && this.open) return this.board === this.confirmed && (this.board = ee), this.confirmed = ee, void this.emit();
        this.board = ee, this.confirmed = ee;
        const Ne = this.requests.settle();
        if (Pe) return this.notice = null, this.selectedId = this.openingSelection(ee), void this.show();
        const Me = this.messageNotice(ee);
        (null !== Me || Ne) && (this.notice = Me), this.emit()
      }
      dispose() {
        this.unsubscribeRequests(), super.dispose()
      }
      onClosed() {
        this.notice = null
      }
    }

    function NP(ee, Pe) {
      return ee.loadoutCoins >= Pe.loadoutCostCoins && Pe.loadoutCostParts.every((Pe => function(ee, Pe) {
        return MP(ee, Pe).loadoutHeldPartAmount
      }(ee, Pe.loadoutPartCurrency) >= Pe.loadoutPartAmount))
    }

    function MP(ee, Pe) {
      return ee.loadoutHeldParts.find((ee => ee.loadoutHeldPartCurrency === Pe))
    }

    function qP(ee, Pe) {
      return ee.loadoutSlots.find((ee => ee.loadoutSlotKind === Pe))
    }

    function yP(ee) {
      return ee.loadoutPerks.filter((ee => ee.loadoutPerkEquipped)).length >= ee.loadoutMaxPerks
    }

    function YP(ee, Pe, Ne) {
      for (const qe of ee.loadoutSlots) {
        const Me = qe.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Ne));
        if (Me) return "loadoutArmour" === qe.loadoutSlotKind ? lP(ee, qe, Me, Pe) : tP(ee, qe, Me, Pe)
      }
      const Me = ee.loadoutPerks.find((ee => ee.loadoutPerkId === Ne));
      return Me ? function(ee, Pe, Ne) {
        const Me = Pe.loadoutPerkOwned,
          qe = Pe.loadoutPerkEquipped,
          ye = Pe.loadoutPerkName,
          Ye = yP(ee);
        if ("loadoutUnlock" === Ne) {
          if (Me || !NP(ee, Pe.loadoutPerkCost)) return null;
          const Ne = {
            ...Pe,
            loadoutPerkOwned: !0,
            loadoutPerkEquipped: !Ye
          };
          return {
            board: QP(xP(ee, Pe.loadoutPerkCost), Ne),
            notice: RP(Ye ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", ye)
          }
        }
        if ("loadoutUpgrade" === Ne || !Me || "loadoutEquip" === Ne === qe || !qe && Ye) return null;
        return {
          board: QP(ee, {
            ...Pe,
            loadoutPerkEquipped: !qe
          }),
          notice: RP(qe ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", ye)
        }
      }(ee, Me, Pe) : null
    }

    function tP(ee, Pe, Ne, Me) {
      const qe = Ne.loadoutOptionOwnedTier,
        ye = Ne.loadoutOptionName;
      if ("loadoutEquip" === Me) return 0 === qe ? null : {
        board: sP(ee, Pe, Ne.loadoutOptionId, null),
        notice: RP("loadoutNoticeEquipped", ye)
      };
      const Ye = "loadoutUnlock" === Me;
      if (Ye && 0 !== qe || "loadoutUpgrade" === Me && (0 === qe || qe >= Ne.loadoutOptionTiers.length) || "loadoutUnequip" === Me) return null;
      const te = Ne.loadoutOptionTiers[qe].loadoutTierCost;
      if (!NP(ee, te)) return null;
      const le = {
          ...Ne,
          loadoutOptionOwnedTier: qe + 1
        },
        se = Ye ? Ne.loadoutOptionId : Pe.loadoutSlotEquippedId;
      return {
        board: sP(xP(ee, te), Pe, se, le),
        notice: Ye ? RP("loadoutNoticeUnlocked", ye) : RP("loadoutNoticeUpgraded", ye, qe + 1)
      }
    }

    function lP(ee, Pe, Ne, Me) {
      const qe = Ne.loadoutOptionOwnedTier > 0,
        ye = Ne.loadoutOptionName;
      if ("loadoutEquip" === Me && qe) return {
        board: sP(ee, Pe, Ne.loadoutOptionId, null),
        notice: RP("loadoutNoticeEquipped", ye)
      };
      const Ye = Ne.loadoutOptionTiers[0].loadoutTierCost;
      return "loadoutUnlock" !== Me || qe || !NP(ee, Ye) ? null : {
        board: sP(xP(ee, Ye), Pe, Ne.loadoutOptionId, {
          ...Ne,
          loadoutOptionOwnedTier: 1
        }),
        notice: RP("loadoutNoticeUnlocked", ye)
      }
    }

    function sP(ee, Pe, Ne, Me) {
      const qe = {
        ...Pe,
        loadoutSlotEquippedId: Ne,
        loadoutSlotOptions: Pe.loadoutSlotOptions.map((ee => null !== Me && ee.loadoutOptionId === Me.loadoutOptionId ? Me : ee))
      };
      return {
        ...ee,
        loadoutSlots: ee.loadoutSlots.map((ee => ee === Pe ? qe : ee))
      }
    }

    function QP(ee, Pe) {
      return {
        ...ee,
        loadoutPerks: ee.loadoutPerks.map((ee => ee.loadoutPerkId === Pe.loadoutPerkId ? Pe : ee))
      }
    }

    function xP(ee, Pe) {
      return {
        ...ee,
        loadoutCoins: ee.loadoutCoins - Pe.loadoutCostCoins,
        loadoutHeldParts: ee.loadoutHeldParts.map((ee => {
          const Ne = Pe.loadoutCostParts.find((Pe => Pe.loadoutPartCurrency === ee.loadoutHeldPartCurrency));
          return Ne ? {
            ...ee,
            loadoutHeldPartAmount: ee.loadoutHeldPartAmount - Ne.loadoutPartAmount
          } : ee
        }))
      }
    }

    function RP(ee, Pe) {
      return {
        loadoutNoticeKey: ee,
        loadoutNoticeRefused: !1,
        loadoutNoticeName: Pe,
        loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
      }
    }
    const LP = "containmentLoadoutView";
    class mP extends PP {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, Ne, Me, ((ee, Pe) => ({
          messageType: "containmentLoadoutAction",
          data: {
            loadoutAction: ee,
            loadoutOptionId: Pe
          }
        })), YP), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = ee => {
          this.slot = ee, this.selectedId = hP(this.board, ee), this.emit()
        }
      }
      messageOpens(ee) {
        return ee.loadoutMessageOpens
      }
      messageNotice(ee) {
        return ee.loadoutNotice
      }
      openingSelection(ee) {
        return hP(ee, this.slot)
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

    function hP(ee, Pe) {
      if ("loadoutPerks" === Pe) {
        var Ne;
        const Pe = ee.loadoutPerks;
        return (null !== (Ne = Pe.find((ee => ee.loadoutPerkEquipped))) && void 0 !== Ne ? Ne : Pe[0]).loadoutPerkId
      }
      return qP(ee, Pe).loadoutSlotEquippedId
    }
    const uP = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
    var HP = Ne(38633),
      XP = Ne(1639);
    const dP = {
        loadoutPrimary: `${Ke}:loadoutSlotPrimary`,
        loadoutSecondary: `${Ke}:loadoutSlotSecondary`,
        loadoutOffensive: `${Ke}:loadoutSlotOffensive`,
        loadoutSelfHelp: `${Ke}:loadoutSlotSelfHelp`,
        loadoutArmour: `${Ke}:loadoutSlotArmour`,
        loadoutPerks: `${Ke}:loadoutSlotPerks`
      },
      VP = {
        section: "right",
        JL: "bottom",
        act: "top"
      },
      FP = (0, Me.createContext)({
        step: null,
        targetRef: () => {}
      });

    function SP() {
      const {
        step: ee,
        targetRef: Pe
      } = (0, Me.useContext)(FP);
      return (Ne, Me) => (null === ee || void 0 === ee ? void 0 : ee.kind) === Ne && ee.id === Me ? Pe : void 0
    }

    function ZP(ee, Pe) {
      const Ne = Pe.loadoutTargetId;
      if ("loadoutPerks" === Pe.loadoutTargetSection) {
        const Pe = ee.loadoutPerks.find((ee => ee.loadoutPerkId === Ne));
        return {
          name: Pe.loadoutPerkName,
          owned: Pe.loadoutPerkOwned,
          equipped: Pe.loadoutPerkEquipped
        }
      }
      const Me = qP(ee, Pe.loadoutTargetSection),
        qe = Me.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Ne));
      return {
        name: qe.loadoutOptionName,
        owned: qe.loadoutOptionOwnedTier > 0,
        equipped: Me.loadoutSlotEquippedId === Ne
      }
    }

    function jP(ee, Pe, Ne, Me) {
      const [qe, ye] = ee(`${Ke}:${Pe}`, {
        [Ne]: "\x01"
      }).split("\x01");
      return (0, je.jsxs)(je.Fragment, {
        children: [qe, (0, je.jsx)("span", {
          className: "LoadoutWalkthroughName",
          children: Me
        }), ye]
      })
    }

    function KP(ee) {
      let {
        view: Pe,
        onDismiss: Ne,
        children: qe
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), Ye = Pe.loadout, te = Pe.open ? Ye.loadoutWalkthrough.map((ee => ({
        target: ee,
        info: ZP(Ye, ee)
      }))).find((ee => {
        let {
          info: Pe
        } = ee;
        return !Pe.equipped
      })) : void 0;
      let le = null,
        se = null;
      if (void 0 !== te) {
        const {
          target: ee,
          info: Ne
        } = te;
        Pe.slot !== ee.loadoutTargetSection ? (le = {
          kind: "section",
          id: ee.loadoutTargetSection
        }, se = jP(ye, "loadoutWalkthroughSection", "section", ye(dP[ee.loadoutTargetSection]))) : Pe.selectedId !== ee.loadoutTargetId ? (le = {
          kind: "JL",
          id: ee.loadoutTargetId
        }, se = jP(ye, "loadoutWalkthroughPick", "name", Ne.name)) : (le = {
          kind: "act",
          id: ee.loadoutTargetId
        }, se = jP(ye, Ne.owned ? "loadoutWalkthroughEquip" : "loadoutWalkthroughUnlock", "name", Ne.name))
      }
      const Qe = null === le ? null : function(ee) {
          return `${ee.kind}:${ee.id}`
        }(le),
        [Re, Le] = (0, Me.useState)(null),
        me = (0, Me.useCallback)((ee => {
          Le((Pe => null !== ee ? {
            key: Qe,
            node: ee
          } : (null === Pe || void 0 === Pe ? void 0 : Pe.key) === Qe ? null : Pe))
        }), [Qe]),
        he = null !== Qe && (null === Re || void 0 === Re ? void 0 : Re.key) === Qe ? Re.node : null;
      return (0, je.jsxs)(FP.Provider, {
        value: {
          step: le,
          targetRef: me
        },
        children: [qe, null !== le && null !== he && (0, je.jsx)(zP, {
          target: he,
          placement: VP[le.kind],
          onDismiss: Ne,
          children: se
        }, Qe)]
      })
    }

    function zP(ee) {
      let {
        target: Pe,
        placement: Ne,
        onDismiss: qe,
        children: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)(), te = (0, Me.useRef)(Pe);
      return te.current = Pe, (0, XP.m)("popup", te, qe), (0, je.jsxs)(HP.d, {
        target: Pe,
        placement: Ne,
        className: "LoadoutWalkthroughStep",
        spotlightMargin: 10,
        children: [(0, je.jsxs)("div", {
          className: "LoadoutWalkthroughHeader",
          children: [(0, je.jsx)("img", {
            className: "LoadoutWalkthroughPortrait",
            src: uP,
            alt: "",
            draggable: !1
          }), (0, je.jsx)("span", {
            className: "LoadoutWalkthroughSpeaker",
            children: Ye(`${Ke}:operatorName`)
          }), (0, je.jsx)(me.l, {
            onClick: qe,
            ariaLabel: Ye(`${Ke}:loadoutWalkthroughClose`),
            padIgnore: !0
          })]
        }), (0, je.jsx)("p", {
          className: "LoadoutWalkthroughText",
          children: ye
        })]
      })
    }
    const WP = new Set(["loadoutStatReload", "loadoutStatResupply"]);

    function kP(ee) {
      let {
        cost: Pe,
        loadout: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)();
      return Pe.loadoutCostCoins <= 0 && 0 === Pe.loadoutCostParts.length ? (0, je.jsx)("span", {
        className: "LoadoutCost",
        children: Me(`${Ke}:loadoutFree`)
      }) : (0, je.jsxs)("span", {
        className: "LoadoutCost",
        children: [Pe.loadoutCostCoins > 0 && (0, je.jsx)(Je, {
          itemName: ze,
          amount: Pe.loadoutCostCoins,
          held: Ne.loadoutCoins
        }), Pe.loadoutCostParts.map((ee => {
          const Pe = MP(Ne, ee.loadoutPartCurrency);
          return (0, je.jsx)(Je, {
            itemName: Pe.loadoutHeldPartItem,
            amount: ee.loadoutPartAmount,
            held: Pe.loadoutHeldPartAmount
          }, ee.loadoutPartCurrency)
        }))]
      })
    }
    const DP = {
      loadoutStatFireRate: `${Ke}:loadoutUnitPerMinute`,
      loadoutStatReload: `${Ke}:loadoutUnitSeconds`,
      loadoutStatResupply: `${Ke}:loadoutUnitSeconds`
    };

    function JP(ee) {
      return "loadoutStatPotency" === ee.loadoutStatKind ? (0, be.H)(ee.loadoutStatValue) : String(ee.loadoutStatValue)
    }

    function vP(ee) {
      var Pe;
      let {
        option: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)(), qe = Ne.loadoutOptionTiers, ye = null === (Pe = qe[0]) || void 0 === Pe ? void 0 : Pe.loadoutTierStats.map((ee => ee.loadoutStatKind));
      if (!ye || 0 === ye.length) return null;
      const Ye = Ne.loadoutOptionOwnedTier,
        te = (ee, Pe) => {
          var Ne;
          return null === (Ne = qe[ee]) || void 0 === Ne ? void 0 : Ne.loadoutTierStats.find((ee => ee.loadoutStatKind === Pe))
        };
      return (0, je.jsxs)("table", {
        className: "LoadoutTierTable",
        children: [(0, je.jsx)("thead", {
          children: (0, je.jsxs)("tr", {
            children: [(0, je.jsx)("th", {}), qe.map(((ee, Pe) => (0, je.jsx)("th", {
              className: se()({
                Current: Pe + 1 === Ye,
                Next: Pe === Ye
              }),
              children: Me(`${Ke}:loadoutTier`, {
                tier: (0, be.H)(Pe + 1)
              })
            }, Pe)))]
          })
        }), (0, je.jsx)("tbody", {
          children: ye.map((ee => {
            const Pe = DP[ee];
            return (0, je.jsxs)("tr", {
              children: [(0, je.jsxs)("th", {
                scope: "row",
                children: [Me(`${Ke}:${ee}`), Pe && (0, je.jsx)("span", {
                  className: "LoadoutStatUnit",
                  children: Me(Pe)
                })]
              }), qe.map(((Pe, Ne) => {
                const Me = te(Ne, ee),
                  qe = Ne > 0 ? te(Ne - 1, ee) : void 0,
                  ye = Me && qe ? Me.loadoutStatValue - qe.loadoutStatValue : 0,
                  le = WP.has(ee) ? ye < 0 : ye > 0,
                  Qe = Ne === Ye;
                return (0, je.jsxs)("td", {
                  className: se()({
                    Current: Ne + 1 === Ye,
                    Next: Qe,
                    Gain: le,
                    Owned: Ne < Ye
                  }),
                  children: [Qe && le && (0, je.jsx)("span", {
                    className: "LoadoutGainArrow",
                    "aria-hidden": "true",
                    children: ye < 0 ? "\u25bc" : "\u25b2"
                  }), Me ? JP(Me) : "-"]
                }, Ne)
              }))]
            }, ee)
          }))
        })]
      })
    }

    function pP(ee) {
      let {
        view: Pe,
        controller: Ne,
        slot: Me,
        option: qe
      } = ee;
      const {
        t: ye
      } = (0, xe.D)(), Ye = Pe.loadout, te = qe.loadoutOptionOwnedTier, le = qe.loadoutOptionTiers.length, se = Me.loadoutSlotEquippedId === qe.loadoutOptionId, Qe = te < le ? qe.loadoutOptionTiers[te].loadoutTierCost : null, Re = null !== Qe && NP(Ye, Qe), Le = qe.loadoutOptionId, he = SP();
      return (0, je.jsxs)(je.Fragment, {
        children: [(0, je.jsx)(nP, {
          icon: qe.loadoutOptionIcon,
          name: qe.loadoutOptionName,
          status: 0 === te ? ye(`${Ke}:loadoutLocked`) : le > 1 ? ye(`${Ke}:loadoutTier`, {
            tier: (0, be.H)(te)
          }) : null,
          locked: 0 === te,
          equipped: se
        }), (0, je.jsx)("p", {
          className: "BoardDescription",
          children: qe.loadoutOptionDescription
        }), (0, je.jsx)(vP, {
          option: qe
        }), (0, je.jsxs)("div", {
          ref: he("act", Le),
          className: "BoardActions",
          children: [null !== Qe && (0, je.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, je.jsx)(kP, {
              cost: Qe,
              loadout: Ye
            }), (0, je.jsx)(me.m, {
              disabled: !Re || Pe.pending,
              onClick: () => {
                Ne.act(0 === te ? "loadoutUnlock" : "loadoutUpgrade", Le)
              },
              children: 0 === te ? ye(`${Ke}:loadoutUnlock`) : ye(`${Ke}:loadoutUpgrade`, {
                tier: (0, be.H)(te + 1)
              })
            })]
          }), null === Qe && le > 1 && (0, je.jsx)("span", {
            className: "BoardHint",
            children: ye(`${Ke}:loadoutMaxed`)
          }), te > 0 && !se && (0, je.jsx)(me.e, {
            disabled: Pe.pending,
            onClick: () => {
              Ne.act("loadoutEquip", Le)
            },
            children: ye(`${Ke}:loadoutEquip`)
          })]
        })]
      })
    }

    function AP(ee) {
      let {
        view: Pe,
        controller: Ne,
        perk: Me
      } = ee;
      const {
        t: qe
      } = (0, xe.D)(), ye = Pe.loadout, Ye = yP(ye), te = Me.loadoutPerkId, le = SP();
      return (0, je.jsxs)(je.Fragment, {
        children: [(0, je.jsx)(nP, {
          icon: Me.loadoutPerkIcon,
          name: Me.loadoutPerkName,
          status: Me.loadoutPerkOwned ? null : qe(`${Ke}:loadoutLocked`),
          locked: !Me.loadoutPerkOwned,
          equipped: Me.loadoutPerkEquipped
        }), (0, je.jsx)("p", {
          className: "BoardDescription",
          children: Me.loadoutPerkDescription
        }), (0, je.jsxs)("div", {
          ref: le("act", te),
          className: "BoardActions",
          children: [!Me.loadoutPerkOwned && (0, je.jsxs)("div", {
            className: "LoadoutBuy",
            children: [(0, je.jsx)(kP, {
              cost: Me.loadoutPerkCost,
              loadout: ye
            }), (0, je.jsx)(me.m, {
              disabled: !NP(ye, Me.loadoutPerkCost) || Pe.pending,
              onClick: () => {
                Ne.act("loadoutUnlock", te)
              },
              children: qe(`${Ke}:loadoutUnlock`)
            })]
          }), Me.loadoutPerkOwned && !Me.loadoutPerkEquipped && (0, je.jsx)(me.e, {
            disabled: Ye || Pe.pending,
            onClick: () => {
              Ne.act("loadoutEquip", te)
            },
            children: qe(`${Ke}:loadoutEquip`)
          }), Me.loadoutPerkOwned && !Me.loadoutPerkEquipped && Ye && (0, je.jsx)("span", {
            className: "BoardHint",
            children: qe(`${Ke}:loadoutSocketsFullHint`)
          }), Me.loadoutPerkEquipped && (0, je.jsx)(me.Z, {
            disabled: Pe.pending,
            onClick: () => {
              Ne.act("loadoutUnequip", te)
            },
            children: qe(`${Ke}:loadoutUnequip`)
          })]
        })]
      })
    }

    function nP(ee) {
      let {
        icon: Pe,
        name: Ne,
        status: Me,
        locked: qe,
        equipped: ye
      } = ee;
      const {
        t: Ye
      } = (0, xe.D)();
      return (0, je.jsxs)(ne, {
        icon: (0, je.jsx)(ke, {
          itemName: Pe
        }),
        name: Ne,
        children: [null !== Me && (0, je.jsx)("span", {
          className: se()("LoadoutStatusText", {
            Locked: qe
          }),
          children: Me
        }), ye && (0, je.jsx)("span", {
          className: "BoardBadge",
          children: Ye(`${Ke}:loadoutEquippedBadge`)
        })]
      })
    }

    function UP(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const Me = Pe.loadout;
      if ("loadoutPerks" === Pe.slot) {
        const ee = Me.loadoutPerks.find((ee => ee.loadoutPerkId === Pe.selectedId));
        return (0, je.jsx)("section", {
          className: "BoardDetail",
          children: ee && (0, je.jsx)(AP, {
            view: Pe,
            controller: Ne,
            perk: ee
          })
        })
      }
      const qe = qP(Me, Pe.slot),
        ye = qe.loadoutSlotOptions.find((ee => ee.loadoutOptionId === Pe.selectedId));
      return (0, je.jsx)("section", {
        className: "BoardDetail",
        children: ye && (0, je.jsx)(pP, {
          view: Pe,
          controller: Ne,
          slot: qe,
          option: ye
        })
      })
    }

    function wP(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)(), qe = Pe.loadout, ye = SP();
      return (0, je.jsxs)("nav", {
        className: "LoadoutKit",
        "aria-label": Me(`${Ke}:loadoutKit`),
        children: [qe.loadoutSlots.map((ee => {
          const qe = ee.loadoutSlotOptions.find((Pe => Pe.loadoutOptionId === ee.loadoutSlotEquippedId));
          return (0, je.jsxs)("button", {
            ref: ye("section", ee.loadoutSlotKind),
            type: "button",
            className: se()("LoadoutKitSlot", {
              Selected: Pe.slot === ee.loadoutSlotKind
            }),
            onClick: () => {
              Ne.selectSlot(ee.loadoutSlotKind)
            },
            children: [(0, je.jsx)("span", {
              className: "LoadoutKitIcon",
              children: qe && (0, je.jsx)(ke, {
                itemName: qe.loadoutOptionIcon
              })
            }), (0, je.jsxs)("span", {
              className: "LoadoutKitText",
              children: [(0, je.jsxs)("span", {
                className: "LoadoutKitTop",
                children: [(0, je.jsx)("span", {
                  className: "LoadoutKitLabel",
                  children: Me(dP[ee.loadoutSlotKind])
                }), qe && (0, je.jsx)(eP.e, {
                  owned: qe.loadoutOptionOwnedTier,
                  total: qe.loadoutOptionTiers.length
                })]
              }), (0, je.jsx)("span", {
                className: "LoadoutKitName",
                children: null === qe || void 0 === qe ? void 0 : qe.loadoutOptionName
              })]
            })]
          }, ee.loadoutSlotKind)
        })), (0, je.jsx)(EP, {
          view: Pe,
          controller: Ne
        })]
      })
    }

    function EP(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const {
        t: Me
      } = (0, xe.D)(), qe = Pe.loadout, ye = qe.loadoutPerks.filter((ee => ee.loadoutPerkEquipped)), Ye = SP();
      return (0, je.jsxs)("button", {
        ref: Ye("section", "loadoutPerks"),
        type: "button",
        className: se()("LoadoutKitSlot", "LoadoutPerks", {
          Selected: "loadoutPerks" === Pe.slot
        }),
        onClick: () => {
          Ne.selectSlot("loadoutPerks")
        },
        children: [(0, je.jsxs)("span", {
          className: "LoadoutKitTop",
          children: [(0, je.jsx)("span", {
            className: "LoadoutKitLabel",
            children: Me(dP.loadoutPerks)
          }), (0, je.jsx)("span", {
            className: "LoadoutPerkCount",
            children: Me(`${Ke}:loadoutPerkCount`, {
              equipped: String(ye.length),
              max: String(qe.loadoutMaxPerks)
            })
          })]
        }), (0, je.jsx)("span", {
          className: "LoadoutSockets",
          children: Array.from({
            length: qe.loadoutMaxPerks
          }, ((ee, Pe) => {
            const Ne = ye[Pe];
            return (0, je.jsxs)("span", {
              className: se()("LoadoutSocket", {
                Filled: Ne,
                Empty: !Ne
              }),
              children: [(0, je.jsx)("span", {
                className: "LoadoutSocketWell",
                children: Ne && (0, je.jsx)(ke, {
                  itemName: Ne.loadoutPerkIcon
                })
              }), (0, je.jsx)("span", {
                className: "LoadoutSocketName",
                children: Ne ? Ne.loadoutPerkName : Me(`${Ke}:loadoutPerkSocketEmpty`)
              })]
            }, Pe)
          }))
        })]
      })
    }

    function TP(ee) {
      let {
        icon: Pe,
        name: Ne,
        selected: Me,
        equipped: qe,
        locked: ye,
        ownedTier: Ye,
        tiers: te,
        buttonRef: le,
        onSelect: se
      } = ee;
      const {
        t: Qe
      } = (0, xe.D)();
      return (0, je.jsxs)(Ae, {
        icon: (0, je.jsx)(ke, {
          itemName: Pe
        }),
        name: Ne,
        selected: Me,
        locked: ye,
        buttonRef: le,
        onSelect: se,
        children: [qe && (0, je.jsx)("span", {
          className: "BoardBadge",
          children: Qe(`${Ke}:loadoutEquippedBadge`)
        }), ye && (0, je.jsx)("span", {
          className: "BoardBadge Muted",
          children: Qe(`${Ke}:loadoutLocked`)
        }), !ye && (0, je.jsx)(eP.e, {
          owned: Ye,
          total: te
        })]
      })
    }

    function oP(ee) {
      let {
        view: Pe,
        controller: Ne
      } = ee;
      const Me = Pe.loadout,
        qe = SP();
      if ("loadoutPerks" === Pe.slot) return (0, je.jsx)("div", {
        className: "BoardTiles",
        children: Me.loadoutPerks.map((ee => (0, je.jsx)(TP, {
          icon: ee.loadoutPerkIcon,
          name: ee.loadoutPerkName,
          selected: Pe.selectedId === ee.loadoutPerkId,
          equipped: ee.loadoutPerkEquipped,
          locked: !ee.loadoutPerkOwned,
          ownedTier: 0,
          tiers: 0,
          buttonRef: qe("JL", ee.loadoutPerkId),
          onSelect: () => {
            Ne.select(ee.loadoutPerkId)
          }
        }, ee.loadoutPerkId)))
      });
      const ye = qP(Me, Pe.slot);
      return (0, je.jsx)("div", {
        className: "BoardTiles",
        children: ye.loadoutSlotOptions.map((ee => (0, je.jsx)(TP, {
          icon: ee.loadoutOptionIcon,
          name: ee.loadoutOptionName,
          selected: Pe.selectedId === ee.loadoutOptionId,
          equipped: ye.loadoutSlotEquippedId === ee.loadoutOptionId,
          locked: 0 === ee.loadoutOptionOwnedTier,
          ownedTier: ee.loadoutOptionOwnedTier,
          tiers: ee.loadoutOptionTiers.length,
          buttonRef: qe("JL", ee.loadoutOptionId),
          onSelect: () => {
            Ne.select(ee.loadoutOptionId)
          }
        }, ee.loadoutOptionId)))
      })
    }

    function gP(ee) {
      let {
        loadout: Pe
      } = ee;
      return (0, je.jsx)(Ue, {
        coins: Pe.loadoutCoins,
        children: Pe.loadoutHeldParts.filter((ee => ee.loadoutHeldPartAmount > 0)).map((ee => (0, je.jsx)(Je, {
          itemName: ee.loadoutHeldPartItem,
          amount: ee.loadoutHeldPartAmount
        }, ee.loadoutHeldPartCurrency)))
      })
    }

    function GP(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Qe.k)(LP, Pe.getSnapshot()),
        {
          t: Me
        } = (0, xe.D)();
      if (null === Ne.loadout) return null;
      const qe = Ne.notice;
      return (0, je.jsx)(KP, {
        view: Ne,
        onDismiss: Pe.dismiss,
        children: (0, je.jsxs)(We, {
          open: Ne.open,
          onDismiss: Pe.dismiss,
          title: Me(`${Ke}:loadoutTitle`),
          className: "ContainmentLoadoutPanel",
          headerExtra: (0, je.jsx)(gP, {
            loadout: Ne.loadout
          }),
          statusRefused: null === qe || void 0 === qe ? void 0 : qe.loadoutNoticeRefused,
          status: (0, je.jsxs)(je.Fragment, {
            children: [(0, je.jsx)("span", {
              className: "LoadoutRadioBadge",
              children: Me(`${Ke}:loadoutRadioBadge`)
            }), null !== qe && Me(`${Ke}:${qe.loadoutNoticeKey}`, {
              name: qe.loadoutNoticeName,
              tier: (0, be.H)(qe.loadoutNoticeTier),
              max: String(Ne.loadout.loadoutMaxPerks)
            })]
          }),
          children: [(0, je.jsx)(wP, {
            view: Ne,
            controller: Pe
          }), (0, je.jsx)(oP, {
            view: Ne,
            controller: Pe
          }), (0, je.jsx)(UP, {
            view: Ne,
            controller: Pe
          })]
        })
      })
    }

    function rP(ee, Pe, Ne) {
      const Me = ee.locatorEntries.find((ee => ee.locatorEntryId === Ne));
      if (!Me) return null;
      const qe = Me.locatorEntryName;
      if ("locatorDisarm" === Pe) return Me.locatorEntryArmed ? {
        board: BP(ee, null),
        notice: CP("locatorNoticeDisarmed", qe)
      } : null;
      if ("locatorArm" === Pe) return Me.locatorEntryOwned && !Me.locatorEntryArmed ? {
        board: BP(ee, Ne),
        notice: CP("locatorNoticeArmed", qe)
      } : null;
      if (Me.locatorEntryOwned || ee.locatorCoins < Me.locatorEntryPrice) return null;
      const ye = BP({
        ...ee,
        locatorCoins: ee.locatorCoins - Me.locatorEntryPrice
      }, Ne);
      return {
        board: {
          ...ye,
          locatorEntries: ye.locatorEntries.map((ee => ee.locatorEntryId === Ne ? {
            ...ee,
            locatorEntryOwned: !0
          } : ee))
        },
        notice: CP("locatorNoticeBought", qe)
      }
    }

    function BP(ee, Pe) {
      return {
        ...ee,
        locatorEntries: ee.locatorEntries.map((ee => {
          const Ne = ee.locatorEntryId === Pe;
          return ee.locatorEntryArmed === Ne ? ee : {
            ...ee,
            locatorEntryArmed: Ne
          }
        }))
      }
    }

    function CP(ee, Pe) {
      return {
        locatorNoticeKey: ee,
        locatorNoticeRefused: !1,
        locatorNoticeName: Pe
      }
    }
    const fP = "containmentLocatorView";
    class IP extends PP {
      constructor(ee, Pe, Ne, Me) {
        super(ee, Pe, Ne, Me, ((ee, Pe) => ({
          messageType: "containmentLocatorAction",
          data: {
            locatorAction: ee,
            locatorAnomalyId: Pe
          }
        })), rP), this.snapshot = this.buildSnapshot()
      }
      messageOpens(ee) {
        return ee.locatorMessageOpens
      }
      messageNotice(ee) {
        return ee.locatorNotice
      }
      openingSelection(ee) {
        var Pe;
        const Ne = ee.locatorEntries;
        return (null !== (Pe = Ne.find((ee => ee.locatorEntryArmed))) && void 0 !== Pe ? Pe : Ne[0]).locatorEntryId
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
    const iP = {
        locatorContained: `${Ke}:locatorFlavourContained`,
        locatorEncountered: `${Ke}:locatorFlavourEncountered`,
        locatorUnseen: `${Ke}:locatorFlavourUnseen`
      },
      OP = {
        codexAnyDifficulty: null,
        codexNormalOnly: `${Ke}:locatorAttunedNormal`,
        codexHardOnly: `${Ke}:locatorAttunedHard`
      };

    function cP() {
      return (0, je.jsx)(je.Fragment, {
        children: Array.from({
          length: 5
        }, ((ee, Pe) => (0, je.jsx)("span", {
          className: "LocatorFly",
          children: (0, je.jsx)("img", {
            src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
            alt: "",
            draggable: !1
          })
        }, Pe)))
      })
    }

    function aP(ee) {
      let {
        entry: Pe
      } = ee;
      const {
        t: Ne
      } = (0, xe.D)();
      return Pe.locatorEntryArmed ? (0, je.jsx)("span", {
        className: "BoardBadge Armed",
        children: Ne(`${Ke}:locatorArmedBadge`)
      }) : Pe.locatorEntryOwned ? (0, je.jsx)("span", {
        className: "BoardBadge",
        children: Ne(`${Ke}:locatorOwnedBadge`)
      }) : null
    }

    function bP(ee) {
      let {
        entry: Pe,
        coins: Ne,
        inTile: Me = !1
      } = ee;
      return (0, je.jsx)(Je, {
        itemName: ze,
        amount: Pe.locatorEntryPrice,
        held: Ne,
        inTile: Me
      })
    }

    function eN(ee) {
      let {
        view: Pe,
        controller: Ne,
        entry: Me
      } = ee;
      const {
        t: qe
      } = (0, xe.D)(), ye = Me.locatorEntryId, Ye = Pe.locators.locatorEntries.find((ee => ee.locatorEntryArmed && ee !== Me));
      return (0, je.jsxs)("div", {
        className: "BoardActions",
        children: [Me.locatorEntryArmed && (0, je.jsx)(me.Z, {
          disabled: Pe.pending,
          onClick: () => {
            Ne.act("locatorDisarm", ye)
          },
          children: qe(`${Ke}:locatorDisarm`)
        }), Me.locatorEntryOwned && !Me.locatorEntryArmed && (0, je.jsx)(me.e, {
          disabled: Pe.pending,
          onClick: () => {
            Ne.act("locatorArm", ye)
          },
          children: qe(`${Ke}:locatorArm`)
        }), !Me.locatorEntryOwned && (0, je.jsxs)("div", {
          className: "LocatorBuy",
          children: [(0, je.jsx)(bP, {
            entry: Me,
            coins: Pe.locators.locatorCoins
          }), (0, je.jsx)(me.m, {
            disabled: Pe.locators.locatorCoins < Me.locatorEntryPrice || Pe.pending,
            onClick: () => {
              Ne.act("locatorBuy", ye)
            },
            children: qe(`${Ke}:locatorBuy`)
          })]
        }), Ye && !Me.locatorEntryArmed && (0, je.jsx)("span", {
          className: "BoardHint",
          children: qe(`${Ke}:locatorReplacesHint`, {
            name: Ye.locatorEntryName
          })
        })]
      })
    }

    function PN(ee) {
      let {
        entry: Pe
      } = ee;
      return "locatorUnseen" === Pe.locatorEntryStanding ? (0, je.jsx)(ke, {
        itemName: "Compass"
      }) : (0, je.jsx)(De, {
        anomalyId: Pe.locatorEntryId,
        caught: "locatorContained" === Pe.locatorEntryStanding
      })
    }

    function NN(ee) {
      let {
        view: Pe,
        controller: Ne,
        entry: Me
      } = ee;
      const {
        t: qe
      } = (0, xe.D)(), ye = OP[Me.locatorEntryDifficulty];
      return (0, je.jsxs)("section", {
        className: "BoardDetail",
        children: [(0, je.jsxs)("div", {
          className: se()("LocatorLabel", {
            Armed: Me.locatorEntryArmed
          }),
          children: [(0, je.jsx)(ne, {
            icon: (0, je.jsx)(PN, {
              entry: Me
            }),
            name: qe(`${Ke}:locatorName`, {
              name: Me.locatorEntryName
            }),
            children: (0, je.jsx)(aP, {
              entry: Me
            })
          }), (0, je.jsx)("p", {
            className: "BoardDescription",
            children: qe(Me.locatorEntryArmed ? `${Ke}:locatorFlavourArmed` : iP[Me.locatorEntryStanding])
          }), null !== ye && (0, je.jsx)("p", {
            className: "LocatorAttuned",
            children: qe(ye)
          }), (0, je.jsx)("p", {
            className: "BoardDescription LocatorUsage",
            children: qe(`${Ke}:locatorUsage`)
          })]
        }), (0, je.jsx)(eN, {
          view: Pe,
          controller: Ne,
          entry: Me
        })]
      })
    }

    function MN(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Qe.k)(fP, Pe.getSnapshot()),
        {
          t: Me
        } = (0, xe.D)(),
        qe = Ne.locators;
      if (null === qe) return null;
      const ye = qe.locatorEntries.find((ee => ee.locatorEntryId === Ne.selectedId)),
        Ye = Ne.notice;
      return (0, je.jsxs)(We, {
        open: Ne.open,
        onDismiss: Pe.dismiss,
        title: Me(`${Ke}:locatorTitle`),
        className: "ContainmentLocatorPanel",
        decor: (0, je.jsx)(cP, {}),
        headerExtra: (0, je.jsx)(Ue, {
          coins: qe.locatorCoins
        }),
        statusRefused: null === Ye || void 0 === Ye ? void 0 : Ye.locatorNoticeRefused,
        status: (0, je.jsxs)(je.Fragment, {
          children: [(0, je.jsx)("span", {
            className: "LocatorKeeperBadge",
            children: Me(`${Ke}:locatorKeeperName`)
          }), null !== Ye && Me(`${Ke}:${Ye.locatorNoticeKey}`, {
            name: Ye.locatorNoticeName
          })]
        }),
        children: [(0, je.jsx)("div", {
          className: "BoardTiles",
          children: qe.locatorEntries.map((ee => (0, je.jsxs)(Ae, {
            icon: (0, je.jsx)(PN, {
              entry: ee
            }),
            name: ee.locatorEntryName,
            selected: ee === ye,
            locked: !1,
            className: se()("LocatorTag", {
              Armed: ee.locatorEntryArmed
            }),
            onSelect: () => {
              Pe.select(ee.locatorEntryId)
            },
            children: [(0, je.jsx)(aP, {
              entry: ee
            }), !ee.locatorEntryOwned && (0, je.jsx)(bP, {
              entry: ee,
              coins: qe.locatorCoins,
              inTile: !0
            })]
          }, ee.locatorEntryId)))
        }), (0, je.jsx)(NN, {
          view: Ne,
          controller: Pe,
          entry: ye
        })]
      })
    }

    function qN(ee) {
      let {
        loadout: Pe,
        codex: Ne,
        locator: Me
      } = ee;
      return (0, je.jsxs)(je.Fragment, {
        children: [(0, je.jsx)(GP, {
          controller: Pe
        }), (0, je.jsx)(ae, {
          controller: Ne
        }), (0, je.jsx)(MN, {
          controller: Me
        })]
      })
    }
    var yN = Ne(46244);
    class YN {
      constructor(ee) {
        this.sendMessageToServer = ee, this.replyTimer = null, this.listeners = new Set
      }
      isPending() {
        return null !== this.replyTimer
      }
      send(ee, Pe) {
        return !this.isPending() && (this.replyTimer = setTimeout((() => {
          this.replyTimer = null, Pe(), this.notify()
        }), yN.e), this.sendMessageToServer(ee), this.notify(), !0)
      }
      settle() {
        return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      dispose() {
        this.settle(), this.listeners.clear()
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    }
    var tN = Ne(66212);
    const lN = new Map([
      ["npc_general", uP],
      ["npc_tentacle_guy", tN]
    ]);

    function sN(ee) {
      const Pe = lN.get(ee);
      if (void 0 === Pe) return null;
      const Ne = document.createElement("img");
      return Ne.src = Pe, Ne.alt = "", Ne.draggable = !1, Ne.style.imageRendering = "pixelated", Ne
    }
    const QN = function() {
      let ee, Pe = !1,
        Ne = null,
        le = null;
      const se = [],
        Qe = ee => {
          for (const Pe of se) Pe !== ee && Pe.close();
          (0, te.B)()
        },
        xe = ee => {
          ee && (0, te.o)()
        },
        Re = new YN((Pe => {
          ee.sendMessageToServer(Pe.messageType, Pe.data)
        })),
        Le = new mP((ee => {
          Ye.l.Dx(LP, ee, !0)
        }), Qe, xe, Re),
        me = new Te((ee => {
          Ye.l.Dx(Ee, ee, !0)
        }), Qe, xe),
        he = new IP((ee => {
          Ye.l.Dx(fP, ee, !0)
        }), Qe, xe, Re);
      se.push(Le, me, he);
      return {
        onCreate: Pe => {
          ee = Pe, Ne = (0, te.P)(null, {
            content: (0, Me.createElement)(qN, {
              loadout: Le,
              codex: me,
              locator: he
            }),
            onClose: () => {
              for (const ee of se) ee.close()
            }
          }), le = (0, ye.g)(sN)
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          "containmentLoadout" === ee ? Le.qR(Pe) : "containmentLoadoutClose" === ee ? Le.isOpen() && (Le.close(), (0, te.n)()) : "containmentCodex" === ee ? me.qR(Pe) : "containmentLocator" === ee && he.qR(Pe)
        },
        tR: () => {
          Pe || qe.d.get("loadingOverlayVisible") || (Pe = !0, ee.sendMessageToServer("containmentEntered", null))
        },
        onClose: () => {
          var ee, Pe;
          null === (ee = Ne) || void 0 === ee || ee(), Ne = null, null === (Pe = le) || void 0 === Pe || Pe(), le = null;
          for (const Ne of se) Ne.dispose();
          Re.dispose()
        }
      }
    }
  },
  38635: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      A: () => ne,
      E: () => Ue,
      F: () => we,
      G: () => Ae,
      I: () => Ee,
      c: () => le,
      e: () => ke,
      h: () => te,
      j: () => pe,
      k: () => ze,
      n: () => Se,
      r: () => ve,
      v: () => Je,
      x: () => Ke
    });
    var Me = Ne(37);
    const qe = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      ye = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Ye = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      te = ye.filter((ee => "docsButton" !== ee)),
      le = Ye.filter((ee => "aiHelperButton" !== ee)),
      se = "codeEditorTutorials",
      Qe = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xe = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let Re = null,
      Le = null;
    const me = new Set,
      he = new Set;
    let ue = null;
    const He = new Set,
      Xe = new Set;

    function de() {
      Xe.forEach((ee => {
        ee()
      }))
    }

    function Ve() {
      if (!Re) {
        const ee = Me.k.getItem(se);
        Re = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof ee && null !== ee ? ee : {}
        }
      }
      return Re
    }

    function Fe(ee) {
      const Pe = Ve();
      Pe[ee] || (Re = {
        ...Pe,
        [ee]: !0
      }, Me.k.setItem(se, Re))
    }

    function Se(ee) {
      return "docsOverview" === ee ? ye : "aiHelperOverview" === ee ? Ye : Le ? qe[Le] : []
    }

    function Ze(ee) {
      return ("worldCodeButton" !== ee || !Ve().worldCodeIntroShown) && !He.has(ee)
    }

    function je(ee) {
      var Pe;
      return (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee ? ue.stepsDone : me
    }

    function Ke(ee, Pe) {
      if (! function(ee) {
          return ue ? ue.name === ee : "welcome" === ee
        }(ee) || !Ze(Pe) || je(ee).has(Pe)) return !1;
      if (ue) return !0;
      const Ne = Qe[Pe];
      return Ne ? !Ve()[Ne] || he.has(Pe) : !Ve()[xe[ee]]
    }

    function ze(ee) {
      var Pe;
      return null !== (Pe = Se(ee).find((Pe => Ke(ee, Pe)))) && void 0 !== Pe ? Pe : null
    }

    function We(ee) {
      var Pe;
      Fe(xe[ee]), (null === (Pe = ue) || void 0 === Pe ? void 0 : Pe.name) === ee && (ue = null)
    }

    function ke(ee) {
      const Pe = (ue ? [ue.name] : ["welcome", "docsOverview"]).find((Pe => ze(Pe) === ee));
      if (!Pe) return;
      je(Pe).add(ee);
      const Ne = Qe[ee];
      Ne && (Fe(Ne), ue || he.add(ee)), null === ze(Pe) && We(Pe), de()
    }

    function De(ee, Pe) {
      const Ne = Se(ee),
        Me = je(ee);
      for (let qe = Ne.indexOf(Pe) - 1; qe >= 0; qe--)
        if (Me.has(Ne[qe]) && Ze(Ne[qe])) return Ne[qe];
      return null
    }

    function Je(ee, Pe) {
      return null !== De(ee, Pe)
    }

    function ve(ee, Pe) {
      const Ne = De(ee, Pe);
      Ne && (je(ee).delete(Ne), de())
    }

    function pe(ee) {
      We(ee), "welcome" === ee && Se("welcome").forEach((ee => {
        const Pe = Qe[ee];
        Pe && Fe(Pe)
      })), de()
    }

    function Ae(ee) {
      ue = {
        name: ee,
        stepsDone: new Set
      }, de()
    }

    function ne() {
      (ue || 0 !== me.size || 0 !== he.size) && (ue = null, me.clear(), he.clear(), de())
    }

    function Ue(ee, Pe) {
      const Ne = Pe ? ee : Le === ee ? null : Le;
      Ne !== Le && (Le = Ne, de())
    }

    function we(ee, Pe) {
      He.has(ee) === Pe && (Pe ? He.delete(ee) : He.add(ee), de())
    }

    function Ee(ee) {
      return Xe.add(ee), () => {
        Xe.delete(ee)
      }
    }
  },
  66102: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/breach-zero-uncaught.c7d4410f99269ac1ee2f.webp"
  },
  66106: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/breach-zero.ef5aacecf502228cd20b.webp"
  },
  66113: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/brood-father-uncaught.ee678432c71b7061fae1.webp"
  },
  66115: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/brood-father.e48391955a574c1155fa.webp"
  },
  66120: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/carousel-uncaught.a92757620f569f31d7d2.webp"
  },
  66122: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/carousel.5fc13db7958067d6e1a3.webp"
  },
  66127: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/deadlock-uncaught.feadbdbbf2d040dce5c0.webp"
  },
  66133: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/deadlock.2bcaeaa57376fd78ddcb.webp"
  },
  66138: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/doom-warlord-uncaught.b25b11d54326d386a901.webp"
  },
  66147: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/doom-warlord.d9ef07d4167ff931b0f0.webp"
  },
  66154: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/frost-revenant-uncaught.c0271636eeae988b1a40.webp"
  },
  66158: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/frost-revenant.fed6021646d7f0f81876.webp"
  },
  66165: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/hollow-choir-uncaught.7eaab76a15f82bd79558.webp"
  },
  66167: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/hollow-choir.05f9c51994aecece852a.webp"
  },
  66173: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/magma-warden-uncaught.5308736fbb8a503cdfc7.webp"
  },
  66180: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/magma-warden.cc4302a49a39ae962a31.webp"
  },
  66182: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/patient-zero-uncaught.1f9ec012a14c4dbdcc8f.webp"
  },
  66188: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/patient-zero.cc76984bb20e9f9ace76.webp"
  },
  66192: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/siege-engine-uncaught.88e0ad7fec37ba2b4a2e.webp"
  },
  66200: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/siege-engine.b2e2382e415f4ae470ac.webp"
  },
  66203: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/warp-stalker-uncaught.c3b1b82ecb18446b71b0.webp"
  },
  66208: (ee, Pe, Ne) => {
    ee.exports = Ne.p + "static/media/warp-stalker.851972c629601b668aa7.webp"
  },
  66212: ee => {
    ee.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAYElEQVR4nGNgIBIwovH/45JnRFaUGN+Comr+whq4GiZ0RVycnGAMAlAxsC0sMN2fvn9DodEBzEQGdUV5hvNnV4JpGJuPkwtTIQh4umZhZWMonDqjGCsbHcCCBkQjs0kDAPeaHpfX1eroAAAAAElFTkSuQmCC"
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);