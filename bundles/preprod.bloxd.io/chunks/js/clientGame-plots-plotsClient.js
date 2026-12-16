export const id = 29;
export const ids = [29];
export const modules = {
  38574: (II, JI, iI) => {
    iI.d(JI, {
      e: () => cI,
      i: () => KI,
      l: () => yI,
      o: () => PI
    });
    var pI = iI(1427),
      rI = iI.n(pI),
      mI = iI(66),
      EI = iI(88),
      gI = iI(1877),
      wI = iI(2008),
      MI = iI(1868),
      uI = iI(1653),
      xI = iI(1566),
      kI = iI(38581),
      eI = iI(1453);

    function PI(II) {
      const [JI, iI] = (0, mI.useState)((() => (0, kI.k)(II)));
      return (0, mI.useEffect)((() => (iI((0, kI.k)(II)), (0, kI.G)((() => {
        iI((0, kI.k)(II))
      })))), [II]), JI
    }

    function DI(II, JI) {
      "function" === typeof II ? II(JI) : II && (II.current = JI)
    }

    function LI(II) {
      let {
        tutorial: JI,
        step: iI,
        enabled: pI = !0
      } = II;
      const rI = PI(JI);
      return pI && rI === iI
    }

    function XI(II, JI) {
      const iI = (0, kI.n)(II),
        pI = iI.indexOf(JI);
      return !iI.slice(pI + 1).some((JI => (0, kI.t)(II, JI)))
    }

    function HI(II, JI, iI, pI) {
      let {
        tutorial: rI,
        step: mI,
        waitForClick: EI = !1,
        onPrevious: gI
      } = II;
      const wI = JI && (0, kI.q)(rI, mI),
        MI = JI && !XI(rI, mI),
        xI = EI ? pI : iI;
      let eI = null;
      wI ? eI = () => {
        null === gI || void 0 === gI || gI(), (0, kI.o)(rI, mI)
      } : MI && (eI = () => {
        (0, kI.j)(rI)
      }), (0, uI.m)("popup", null !== xI && void 0 !== xI ? xI : iI, eI, JI && null !== xI, null, wI ? void 0 : "controller:menusSkipTutorial")
    }

    function qI(II) {
      let {
        tutorial: JI,
        step: iI,
        text: pI,
        waitForClick: rI = !1,
        onPrevious: mI
      } = II;
      const {
        t: EI
      } = (0, xI.D)(), gI = XI(JI, iI);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialStepText",
          children: pI
        }), (0, eI.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, kI.q)(JI, iI) && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === mI || void 0 === mI || mI(), (0, kI.o)(JI, iI)
            },
            children: EI("tutorial:back")
          }), !rI && (0, eI.jsx)(wI.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.c)(iI)
            },
            padDefaultFocus: !0,
            children: EI(gI ? "tutorial:done" : "tutorial:next")
          }), !gI && (0, eI.jsx)(wI.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, kI.j)(JI)
            },
            children: EI("tutorial:skip")
          })]
        })]
      })
    }
    const hI = 6;

    function ZI(II) {
      let {
        rect: JI,
        margin: iI
      } = II;
      const pI = Math.max(0, JI.top - iI),
        rI = JI.bottom + iI,
        mI = Math.max(0, JI.left - iI),
        EI = JI.right + iI;
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: rI,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: 0,
            width: mI,
            height: rI - pI
          }
        }), (0, eI.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: pI,
            left: EI,
            right: 0,
            height: rI - pI
          }
        })]
      })
    }

    function KI(II) {
      let {
        target: JI,
        placement: iI,
        boxRef: pI,
        className: wI,
        spotlight: uI = !0,
        spotlightMargin: xI = hI,
        children: kI
      } = II;
      const {
        getArrowProps: PI,
        getTooltipProps: DI,
        setTooltipRef: LI,
        setTriggerRef: XI,
        update: HI
      } = (0, gI.b)({
        placement: iI,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, xI]
      });
      (0, mI.useLayoutEffect)((() => {
        XI(JI)
      }), [JI, XI]);
      const qI = function(II, JI) {
        const [iI, pI] = (0, mI.useState)(null);
        return (0, mI.useEffect)((() => {
          if (!JI || !II) return void pI(null);
          let iI = 0,
            rI = null;
          const mI = () => {
            const JI = II.getBoundingClientRect();
            rI && JI.left === rI.left && JI.top === rI.top && JI.width === rI.width && JI.height === rI.height || (rI = JI, pI(JI)), iI = requestAnimationFrame(mI)
          };
          return mI(), () => {
            cancelAnimationFrame(iI)
          }
        }), [II, JI]), iI
      }(JI, uI);
      (0, mI.useEffect)((() => {
        null === HI || void 0 === HI || HI()
      }), [qI, HI]), (0, mI.useEffect)((() => {
        if (uI || !JI || !HI) return;
        const II = new ResizeObserver((() => {
          HI()
        }));
        return II.observe(JI), JI.parentElement && II.observe(JI.parentElement), () => {
          II.disconnect()
        }
      }), [JI, uI, HI]), (0, mI.useEffect)((() => {
        uI && (null === JI || void 0 === JI || JI.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JI, uI]);
      const KI = (0, mI.useCallback)((II => {
        LI(II), pI && (pI.current = II)
      }), [LI, pI]);
      return (0, EI.createPortal)((0, eI.jsxs)(eI.Fragment, {
        children: [qI && (0, eI.jsx)(ZI, {
          rect: qI,
          margin: xI
        }), (0, eI.jsxs)("div", {
          ref: KI,
          ...DI({
            className: rI()("tooltip-container SmallTextLight TutorialStep", wI)
          }),
          children: [kI, (0, eI.jsx)("div", {
            ...PI({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, MI.n)())
    }
    const yI = (0, mI.forwardRef)((function(II, JI) {
      let {
        placement: iI = "right",
        children: pI,
        ...rI
      } = II;
      const EI = LI(rI),
        gI = (0, mI.useRef)(null),
        wI = (0, mI.useRef)(null);
      HI(rI, EI, gI, wI);
      const [MI, uI] = (0, mI.useState)(null), xI = pI.ref, kI = (0, mI.useCallback)((II => {
        wI.current = II, uI(II), DI(JI, II), DI(xI, II)
      }), [JI, xI]);
      return (0, eI.jsxs)(eI.Fragment, {
        children: [(0, mI.cloneElement)(pI, {
          ref: kI
        }), EI && (0, eI.jsx)(KI, {
          target: MI,
          placement: iI,
          boxRef: gI,
          children: (0, eI.jsx)(qI, {
            ...rI
          })
        })]
      })
    }));

    function cI(II) {
      const JI = LI(II),
        iI = (0, mI.useRef)(null);
      return HI(II, JI, iI, null), JI ? (0, EI.createPortal)((0, eI.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eI.jsx)("div", {
          ref: iI,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eI.jsx)(qI, {
            ...II
          })
        })
      }), (0, MI.n)()) : null
    }
  },
  67293: (II, JI, iI) => {
    iI.d(JI, {
      c: () => gI,
      d: () => wI,
      e: () => EI,
      i: () => MI,
      j: () => uI
    });
    var pI = iI(67298),
      rI = iI(66766);
    const mI = .35,
      EI = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      gI = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      wI = [.95, .2, .15];
    class MI {
      constructor() {
        this.groups = []
      }
      add(II, JI, iI, rI, mI) {
        let EI = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : pI.b;
        for (const pI of this.groups)
          if (kI(pI, rI, mI)) return pI.cells.push(II, JI, iI), void pI.boxes.push(EI);
        this.groups.push({
          rgb: rI,
          look: mI,
          cells: [II, JI, iI],
          boxes: [EI]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class uI {
      constructor(II) {
        this.api = II, this.shown = []
      }
      show(II) {
        const JI = [];
        for (const iI of II) {
          const II = this.shown.findIndex((II => {
            let {
              group: JI
            } = II;
            return kI(JI, iI.rgb, iI.look) && eI(JI, iI)
          })); - 1 === II ? JI.push(this.build(iI)) : (JI.push(this.shown[II]), this.shown.splice(II, 1))
        }
        this.dispose(), this.shown = JI
      }
      dispose() {
        for (const {
            meshes: II
          }
          of this.shown)
          for (const JI of II) this.api.disposeGameMesh(JI);
        this.shown = []
      }
      build(II) {
        const {
          rgb: JI,
          look: iI,
          boxes: pI
        } = II, EI = [JI[0] + (1 - JI[0]) * mI, JI[1] + (1 - JI[1]) * mI, JI[2] + (1 - JI[2]) * mI], gI = [this.buildMesh(II.cells, JI, iI.alpha, ((II, JI, rI, mI) => {
          xI(II, JI, rI, pI[mI], iI.size, !1)
        })), this.buildMesh(II.cells, EI, iI.alpha, ((II, JI, rI, mI) => {
          xI(II, JI, rI, pI[mI], iI.size, !0)
        }))];
        return iI.crossed && gI.push(this.buildMesh(II.cells, JI, .9, ((II, JI, pI) => {
          (0, rI.k)(II, JI, pI, iI.size + .01, .12)
        }))), {
          group: II,
          meshes: gI
        }
      }
      buildMesh(II, JI, iI, pI) {
        const rI = [II[0], II[1], II[2]],
          mI = [],
          EI = [];
        for (let gI = 0; gI < II.length; gI += 3) pI(mI, EI, [II[gI] - rI[0] + .5, II[gI + 1] - rI[1] + .5, II[gI + 2] - rI[2] + .5], gI / 3);
        return this.api.createGameMesh({
          positions: mI,
          indices: EI
        }, {
          rgb: [JI[0], JI[1], JI[2]],
          alpha: iI
        }, rI)
      }
    }

    function xI(II, JI, iI, pI, mI, EI) {
      for (let gI = 0; gI < pI.length; gI += 6) {
        const wI = [0, 0, 0],
          MI = [0, 0, 0];
        for (let II = 0; II < 3; II++) wI[II] = iI[II] + ((pI[gI + II] + pI[gI + II + 3]) / 2 - .5) * mI, MI[II] = (pI[gI + II + 3] - pI[gI + II]) * mI;
        (0, rI.c)(II, JI, wI, MI, EI)
      }
    }

    function kI(II, JI, iI) {
      return II.rgb[0] === JI[0] && II.rgb[1] === JI[1] && II.rgb[2] === JI[2] && II.look === iI
    }

    function eI(II, JI) {
      if (II.cells.length !== JI.cells.length) return !1;
      for (let iI = 0; iI < II.cells.length; iI++)
        if (II.cells[iI] !== JI.cells[iI]) return !1;
      return II.boxes.every(((II, iI) => II === JI.boxes[iI]))
    }
  },
  67301: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => qp
    });
    const pI = [0, 90, 180, 270],
      rI = "plotsBlueprintRequest";
    var mI = iI(66),
      EI = iI(4411),
      gI = iI(12),
      wI = iI(2002),
      MI = iI(2651),
      uI = iI(1566),
      xI = iI(1427),
      kI = iI.n(xI),
      eI = iI(2228),
      PI = iI(42927),
      DI = iI(42458),
      LI = iI(1908),
      XI = iI(2821),
      HI = iI(2648),
      qI = iI(6449),
      hI = iI(2421);

    function ZI() {}
    const KI = (0, mI.createContext)({
      hint: null,
      journalRef: ZI,
      placementCardRef: ZI,
      buildRef: ZI
    });
    var yI = iI(19);
    const cI = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      nI = {
        farm_hut: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHut"
          },
          tier: "small"
        },
        farm_house: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmHouse"
          },
          tier: "medium"
        },
        farm_barn: {
          displayName: {
            translationKey: "plotsGame:blueprintFarmBarn"
          },
          tier: "large"
        },
        rusticHome_tent: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeTent"
          },
          tier: "small"
        },
        rusticHome_cabin: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeCabin"
          },
          tier: "medium"
        },
        rusticHome_house: {
          displayName: {
            translationKey: "plotsGame:blueprintRusticHomeHouse"
          },
          tier: "large"
        },
        market_stand: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStand"
          },
          tier: "small"
        },
        market_stall: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketStall"
          },
          tier: "medium"
        },
        market_shop: {
          displayName: {
            translationKey: "plotsGame:blueprintMarketShop"
          },
          tier: "large"
        },
        castle_wall: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleWall"
          },
          tier: "small"
        },
        castle_gate: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleGate"
          },
          tier: "large"
        },
        castle_tower: {
          displayName: {
            translationKey: "plotsGame:blueprintCastleTower"
          },
          tier: "large"
        }
      },
      CI = ["small", "medium", "large"].flatMap((II => cI.flat().filter((JI => nI[JI].tier === II))));

    function FI(II) {
      return nI[II]
    }
    const NI = new Map(cI.flatMap((II => II.slice(1).map(((JI, iI) => [JI, II[iI]])))));

    function AI(II) {
      var JI;
      return null !== (JI = NI.get(II)) && void 0 !== JI ? JI : null
    }
    const VI = {
      farm_hut: {
        key: "plotsGame:journalNoteFarmHut",
        firstBuild: !0
      },
      rusticHome_tent: {
        key: "plotsGame:journalNoteRusticHomeTent",
        firstBuild: !1
      },
      castle_tower: {
        key: "plotsGame:journalNoteCastleTower",
        firstBuild: !1
      },
      farm_house: {
        key: "plotsGame:journalNoteFarmHouse",
        firstBuild: !1
      },
      farm_barn: {
        key: "plotsGame:journalNoteFarmBarn",
        firstBuild: !1
      }
    };

    function bI(II, JI) {
      const iI = new Set(II),
        pI = function(II) {
          const JI = new Set(II);
          return new Set(CI.filter((II => {
            const iI = AI(II);
            return null === iI || JI.has(iI)
          })))
        }(iI);
      return CI.map((II => {
        const rI = II === JI;
        if (iI.has(II)) return {
          id: II,
          active: rI,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const mI = VI[II],
          EI = void 0 === mI || mI.firstBuild && iI.size > 0 ? null : mI.key;
        return pI.has(II) ? {
          id: II,
          active: rI,
          note: EI,
          state: "open",
          unlockedBy: null
        } : {
          id: II,
          active: rI,
          note: EI,
          state: "locked",
          unlockedBy: AI(II)
        }
      }))
    }
    const WI = "plotsJournalChanged";
    class GI {
      constructor(II, JI) {
        this.api = II, this.placement = JI, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.qx(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = II => {
          this.placement.start(II), (0, EI.n)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(rI, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      jx(II) {
        let [, JI, iI] = II;
        this.pages = bI(JI, iI), yI.p.Mx(WI, this.pages, !0)
      }
      openFromServer(II) {
        let [, JI] = II;
        this.openRequested = JI, this.Tx()
      }
      Tx() {
        const II = this.openRequested;
        null === II || gI.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, eI.v)() || (0, hI.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = II, (0, EI.G)()))
      }
      qx(II) {
        this.reported.has(II) || (this.reported.add(II), this.api.sendMessageToServer(rI, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: II
        }))
      }
    }
    var jI = iI(1453);
    const oI = "KeyJ";

    function fI(II) {
      let {
        journal: JI
      } = II;
      const iI = (0, wI.h)(WI, JI.getPages()),
        {
          isTouchScreen: pI
        } = (0, gI.o)(["isTouchScreen"]),
        {
          t: rI
        } = (0, uI.D)(),
        MI = (0, mI.useContext)(KI),
        xI = null !== iI;
      return (0, mI.useEffect)((() => xI ? (0, PI.e)(oI) : void 0), [xI]), (0, qI.d)((II => xI && II.code === oI && !II.repeat && !(0, hI.isTypingInInput)()), (II => {
        (0, eI.V)(II, !0, EI.G)
      })), null === iI ? null : (0, jI.jsx)(DI.f, {
        placement: "topRight",
        children: (0, jI.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, jI.jsxs)("button", {
            ref: MI.journalRef,
            type: "button",
            className: kI()("PlotsJournalButton SmallTextBold", {
              Touch: pI
            }),
            onClick: EI.G,
            children: [(0, jI.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, jI.jsx)(XI.e, {
                itemName: "Book",
                amount: 0
              })
            }), rI("plotsGame:journalButton"), !pI && (0, jI.jsx)(HI.d, {
              className: "PlotsJournalButtonKey",
              keyCode: oI
            }), "openJournal" === MI.hint && (0, jI.jsx)(LI.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var sI = iI(12989);
    const tI = [0, 90, 180, 270],
      SI = /^(meta\|rot\d)\|([lrud]+)$/,
      TI = "nesw",
      dI = /^meta\|([nesw]*)\|?(Stacked)?$/,
      aI = function(II) {
        const JI = new WeakMap;
        return (iI, pI) => {
          let rI = JI.get(iI);
          return void 0 === rI && (rI = II(iI, pI), JI.set(iI, rI)), rI
        }
      }((II => new OI(II)));
    class OI {
      constructor(II) {
        this.blockMetadata = II, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const JI = new Set(Object.keys(II).map((JI => II[JI].id)));
        JI.add(0), this.maxBlockId = Math.max(...JI)
      }
      static
      for (II) {
        return aI(II)
      }
      getBlockIdMapping(II, JI) {
        const iI = this.getBlockIdMappingKey(II, JI);
        let pI = this.blockIdMappings.get(iI);
        return void 0 === pI && tI.includes(II) && (pI = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, II, JI), this.blockIdMappings.set(iI, pI)), pI
      }
      turnBlockId(II, JI, iI) {
        return this.mapBlockId(this.blockMetadata[II], JI, this.getRotationMapping(JI, iI), iI)
      }
      getBlockIdMappingKey(II, JI) {
        return `r${II}|m${Number(JI)}`
      }
      createBlockIdMapping(II, JI, iI, pI) {
        const rI = new Uint16Array(JI + 1),
          mI = this.getRotationMapping(iI, pI);
        for (const EI in II) {
          const JI = II[EI];
          rI[JI.id] = this.mapBlockId(JI, iI, mI, pI)
        }
        return rI
      }
      getRotationMapping(II, JI) {
        const iI = Math.round(II / 90),
          pI = new Uint8Array(4);
        for (let rI = 0; rI < 4; rI++) pI[rI] = (4 + rI - iI) % 4;
        if (JI) {
          let II = pI[0];
          pI[0] = pI[1], pI[1] = II, II = pI[2], pI[2] = pI[3], pI[3] = II
        }
        return pI
      }
      mapBlockId(II, JI, iI, pI) {
        var rI;
        const {
          blockMetadata: mI
        } = this, EI = Math.round(JI / 90), {
          id: gI,
          meta: wI
        } = II, {
          rot: MI,
          rootName: uI,
          metaStr: xI
        } = wI;
        let kI;
        const [, eI, PI] = null !== (rI = dI.exec(xI)) && void 0 !== rI ? rI : [];
        if (void 0 !== eI) {
          var DI, LI;
          kI = null !== (DI = null === (LI = mI[`${uI}|meta|${[TI.split("").filter(((II,JI)=>eI.split("").some((II=>{const iI=TI.indexOf(II);return((pI?3-iI:iI)+EI)%4===JI})))).join(""),PI].filter(Boolean).join("|")}`]) || void 0 === LI ? void 0 : LI.id) && void 0 !== DI ? DI : gI
        } else if (null === MI) kI = gI;
        else {
          var XI, HI, qI;
          const II = iI[MI - 1] + 1;
          let JI = xI.replace(`rot${MI}`, `rot${II}`);
          pI && wI.stairsCorner && (JI = JI.replace(/(Left|Right)$/, (II => "Left" === II ? "Right" : "Left"))), pI && "Chest" === uI && (JI = JI.replace(/\|(left|right)$/, ((II, JI) => "left" === JI ? "|right" : "|left"))), pI && "door" === (null === (XI = mI[uI]) || void 0 === XI ? void 0 : XI.model) && (JI = JI.endsWith("|right") ? JI.slice(0, -6) : `${JI}|right`);
          const rI = SI.exec(JI);
          if (pI && null !== rI) {
            const II = "lrud".split("").filter((II => rI[2].includes("l" === II ? "r" : "r" === II ? "l" : II)));
            JI = `${rI[1]}|${II.join("")}`
          }
          const EI = `${uI}|${JI}`;
          if (kI = null !== (HI = null === (qI = mI[EI]) || void 0 === qI ? void 0 : qI.id) && void 0 !== HI ? HI : null, null === kI) {
            const II = mI[uI];
            kI = II.rootMetaDesc === EI ? II.id : gI
          }
        }
        return kI
      }
    }

    function YI(II, JI, iI) {
      let {
        xRotationMappedOrigin: pI,
        shouldSwapXZ: rI
      } = iI;
      const mI = rI ? JI : II;
      return null === pI ? mI : pI - mI
    }

    function RI(II, JI, iI) {
      let {
        zRotationMappedOrigin: pI,
        shouldSwapXZ: rI
      } = iI;
      const mI = rI ? II : JI;
      return null === pI ? mI : pI - mI
    }
    const QI = {
        farm_hut: {
          size: [7, 7, 7],
          palette: ["Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Barkless Pine Log", "Maple Wood Planks", "Smooth Stone"],
          layers: ["....... .cbhbc. .bgggb. .bgggb. .bgggb. .cbbbc. .......", "....... .cd.dc. .d...d. .d...d. .d...d. .cdddc. .......", "....... .cd.dc. .d...d. .e...d. .d...d. .cdddc. .......", "aa...aa bfdadfb bd...db bd...db bd...db bfdddfb aa...aa", ".aa.aa. .bbdbb. .bb.bb. .bb.bb. .bb.bb. .bbdbb. .aa.aa.", "..aaa.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..bbb.. ..aaa..", "...a... ...b... ...b... ...b... ...b... ...b... ...a..."]
        },
        rusticHome_tent: {
          size: [7, 6, 7],
          palette: ["Barkless Pine Log", "White Wool", "Pine Wood Planks"],
          layers: ["a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "a..a..a b.....b b.....b b.....b b.....b b.....b a..a..a", "cc.a.cc b.....b b.....b b.....b b.....b b.....b cc.a.cc", ".ccacc. .b...b. .b...b. .b...b. .b...b. .b...b. .ccacc.", "..ccc.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..b.b.. ..ccc..", "...c... ...b... ...b... ...b... ...b... ...b... ...c..."]
        },
        market_stand: {
          size: [7, 4, 4],
          palette: ["Barkless Pine Log", "Pine Wood Planks", "White Wool", "Green Wool"],
          layers: ["a.bbbba ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "a.....a ....... ....... acdcdca", "bcdcdcb bcdcdcb bcdcdcb bcdcdcb"]
        },
        castle_wall: {
          size: [8, 7, 2],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks"],
          layers: ["aaaaaaaa aaaaaaaa", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "bbbbbbbb bbbbbbbb", "cccccccc bbbbbbbb", "........ bbbbbbbb", "........ bb.bb.bb"]
        },
        farm_house: {
          size: [13, 10, 11],
          palette: ["Aspen Wood Planks", "Messy Stone", "Stone Bricks", "Smooth Stone", "Barkless Aspen Log", "Red Planks", "Maple Wood Planks", "Glass"],
          layers: ["............. .cbbdbbc..dcd .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .bgggggb....c .cbbbbbcccccd .............", "............. .dbb.bbd..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b........... .b.....b..... .dbbbbbd..... .............", "............. .eff.ffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f........... .f.....f..... .effhffe..... .............", "............. .effaffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....a..... .f.....f..... .effhffe..... .............", "............. .efffffe..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .f.....f..... .effaffe..... .............", "aa.....aa.... beaaaaaeb.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... ba.....ab.... beaaaaaeb.... aa.....aa....", ".aa...aa..... .bfffffb..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .b.....b..... .bfffffb..... .aa...aa.....", "..aa.aa...... ..bfffb...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..b...b...... ..bfffb...... ..aa.aa......", "...aaa....... ...bfb....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...b.b....... ...bfb....... ...aaa.......", "....a........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....b........ ....a........"]
        },
        rusticHome_cabin: {
          size: [11, 10, 11],
          palette: ["Pine Wood Planks", "Messy Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["........... .cbbbcbbbc. .bdddddddb. .bdddddddb. .bdddddddb. .cdddddddc. .bdddddddb. .bdddddddb. .bdddddddb. .cbbbcbbbc. ...........", "........... .cb.bcbbbc. .b.......b. .b.......b. .b.......b. .c.......c. .b.......b. .b.......b. .b.......b. .cbbbcbbbc. ...........", "........... .cd.dcdedc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdedcdedc. ...........", "........... .cdddcdddc. .d.......d. .d.......d. .d.......d. .c.......c. .d.......d. .d.......d. .d.......d. .cdddcdddc. ...........", "aa.......aa baaaaaaaaab ba.......ab ba.......ab ba.......ab aa.......aa ba.......ab ba.......ab ba.......ab baaaaaaaaab aa.......aa", ".aa.....aa. .bdddcdddb. .b.......b. .b.......b. .b.......b. .a.......a. .b.......b. .b.......b. .b.......b. .bdddcdddb. .aa.....aa.", "..aa...aa.. ..bddcddb.. ..b.....b.. ..b.....b.. ..b.....b.. ..a.....a.. ..b.....b.. ..b.....b.. ..b.....b.. ..bddcddb.. ..aa...aa..", "...aa.aa... ...bdcdb... ...b...b... ...b...b... ...b...b... ...a...a... ...b...b... ...b...b... ...b...b... ...bdcdb... ...aa.aa...", "....aaa.... ....bcb.... ....b.b.... ....b.b.... ....b.b.... ....a.a.... ....b.b.... ....b.b.... ....b.b.... ....bcb.... ....aaa....", ".....a..... .....b..... .....b..... .....b..... .....b..... .....a..... .....b..... .....b..... .....b..... .....b..... .....a....."]
        },
        market_stall: {
          size: [11, 8, 9],
          palette: ["Pine Wood Planks", "Barkless Pine Log", "Messy Stone", "Maple Wood Planks", "Orange Planks", "White Wool", "Orange Wool"],
          layers: ["..bcccccb.. ..cdddddc.. ..cdddddc.. .bcdddddcb. .cdddddddc. .cdddddddc. .cdddddddc. .bcccccccb. ...........", "..b.....b.. ........... ........... .bdddddddb. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bd.....db. .d.......d. .d......... .d.......d. .bdddddddb. ...........", "..b.....b.. ........... ........... .bdaaaaadb. .d.......d. .d.......a. .d.......d. .bdddddddb. ...........", "..afgfgfa.. ..afgfgfa.. aeafgfgfaea abdddddddba .ddddddddd. .ddddddddd. .ddddddddd. abdddddddba aeeeeeeeeea", "........... ........... ........... aeeeeeeeeea ad.......da .d.......d. ad.......da aeeeeeeeeea ...........", "........... ........... ........... ........... aeeeeeeeeea ad.......da aeeeeeeeeea ........... ...........", "........... ........... ........... ........... ........... aeeeeeeeeea ........... ........... ..........."]
        },
        farm_barn: {
          size: [21, 13, 17],
          palette: ["Smooth Stone", "Stone Bricks", "Aspen Wood Planks", "Messy Stone", "Barkless Aspen Log", "Red Planks", "Glass", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["..................... aba..bbbbbabbbbb..aba b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b b....bhhhhhhhhhb....b aba..bbbbbbbbbbb..aba .....................", "..................... .....aaaaa.aaaaa..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a.........a..... .....a....i....a..... .....aaaaaaaaaaa..... .....................", "..................... .....effef.feffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefcfeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....g.........g..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....e.........e..... .....f.........f..... .....c.........c..... .....f.........f..... .....e.........e..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "..................... .....effefffeffe..... .....f.........f..... .....f.........f..... .....f.........f..... .....f.........f..... .....ecccccccccc..... .....f.........f..... .....f.........f..... .....f.........f..... .....eccccccccce..... .....f.........f..... .....f.........f..... .....f.........f..... .....f....i....f..... .....effefffeffe..... .....................", "....cc.........cc.... ....deccecccecced.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....cecccccccccec.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhhhhhhcd.... ....dchhhhihhhhcd.... ....deccecccecced.... ....cc.........cc....", ".....c.........c..... .....dffefffeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d....i....d..... .....dffefffeffd..... .....c.........c.....", ".....c.........c..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....c.........c.....", ".....cc.......cc..... .....dffefgfeffd..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....c.........c..... .....d.........d..... .....d.........d..... .....d.........d..... .....d.........d..... .....dffefgfeffd..... .....cc.......cc.....", "......cc.....cc...... ......dfefcfefd...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......c.......c...... ......d.......d...... ......d.......d...... ......d.......d...... ......d.......d...... ......dfefcfefd...... ......cc.....cc......", ".......ccc.ccc....... .......ddfffdd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......cc...cc....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......dd...dd....... .......ddfffdd....... .......ccc.ccc.......", ".........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ccc......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ddd......... .........ccc........."]
        },
        rusticHome_house: {
          size: [17, 14, 15],
          palette: ["Pine Wood Planks", "Stone Bricks", "Smooth Stone", "Barkless Pine Log", "Maple Wood Planks", "Glass"],
          layers: ["................. .....cbbbbbc..... .....beeeeeb..... .....beeeeeb..... .cbbbbeeeeebbbbc. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .beeeeeeeeeeeeeb. .cbbbeeeeeeebbbc. .....beeeeeb..... .....beeeeeb..... .....cbbbbbc..... .................", "................. .....cbb.bbc..... .....b.....b..... .....b.....b..... .cbbbd.....dbbbc. .b.............b. .b.............b. .b.............b. .b.............b. .b.............b. .cbbbdeed..dbbbc. .....b.....b..... .....b.....b..... .....cbbbbbc..... .................", "................. .....dee.eed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....eee...e..... .....eee...e..... .....deeeeed..... .................", "................. .....deeaeed..... .....e.....e..... .....e.....e..... .defed.....defed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .defed..d..defed. .....e..e..e..... .....e..e..e..... .....deeeeed..... .................", "................. .....deeeeed..... .....e.....e..... .....e.....e..... .deeed.....deeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.............e. .deeed..d..deeed. .....e...eee..... .....e...eee..... .....deeeeed..... .................", "................. .....aaaaaaa..... .....aeeeeea..... aa...aeeeeea...aa baaaaaaaaaaaaaaab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baeeeaeeeeeaeeeab baaaaaaadaaaaaaab aa...a.....a...aa .....a.....a..... .....aaaaaaa..... .................", "................. .....deeeeed..... .....e.....e..... .aa..e.....e..aa. .beeed.....deeeb. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .b...e.....e...b. .beeed..d..deeeb. .aa..e.....e..aa. .....e.....e..... .....deeeeed..... .................", "................. .....defefed..... .....e.....e..... ..aa.e.....e.aa.. ..beed.....deeb.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..b..e.....e..b.. ..beed.....deeb.. ..aa.e.....e.aa.. .....e.....e..... .....defefed..... .................", "................. .....deeeeed..... .....e.....e..... ...aae.....eaa... ...bed.....deb... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...b.e.....e.b... ...bed.....deb... ...aae.....eaa... .....e.....e..... .....deeeeed..... .................", "....aa.....aa.... ....baaaaaaab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....ba.....ab.... ....aa.....aa.... ....ba.....ab.... ....baaaaaaab.... ....aa.....aa....", ".....aa...aa..... .....beeeeeb..... .....b.....b..... .....a.....a..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....b.....b..... .....a.....a..... .....b.....b..... .....beeeeeb..... .....aa...aa.....", "......aa.aa...... ......beeeb...... ......b...b...... ......a...a...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......b...b...... ......a...a...... ......b...b...... ......beeeb...... ......aa.aa......", ".......aaa....... .......beb....... .......b.b....... .......a.a....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......b.b....... .......a.a....... .......b.b....... .......beb....... .......aaa.......", "........a........ ........b........ ........b........ ........a........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........b........ ........a........ ........b........ ........b........ ........a........"]
        },
        market_shop: {
          size: [17, 16, 12],
          palette: ["Pine Wood Planks", "Smooth Stone", "Stone Bricks", "Barkless Pine Log", "Maple Wood Planks", "Blue Planks", "Glass", "White Wool", "Blue Wool", "Maple Ladder|meta|rot3"],
          layers: [".....bcccccb..... .....ccccccc..... .....ccccccc..... .....ccccccc..... .bcccbcccccbcccb. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ceeeeeeeeeeeeec. .ccccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .bc.cbcccccbc.cb. .c.............c. .c.............c. .c.............c. .c.............c. .c.......j.....c. .bcccbcccccbcccb. .................", ".....d.....d..... ................. ................. ................. .de.ed.....de.ed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .degedeeeeedeged. .................", ".....d.....d..... ................. ................. ................. .deaedaaaaadeaed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deaedeeeeedeaed. .................", ".....ahihiha..... .....ahihiha..... .....ahihiha..... .....ahihiha..... .deeedeeeeedeeed. .e.............e. .e.............e. .e.............e. .e.............e. .e.......j.....e. .deeedeeeeedeeed. .................", "................. ................. ................. afffffffffffffffa aaaaaaaaaaaaaaaaa .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeeeeaeeea. .aeeeaeeejeaeeea. aaaaaaaaaaaaaaaaa affffa.....affffa", "................. ................. ................. ................. affffdeeeeedffffa ae...e.....e...ea .e...e.....e...e. .e...e.....e...e. .e...e.....e...e. ae...e...j.e...ea affffdeeeeedffffa .................", "................. ................. ................. ................. .....degeged..... affffe.....effffa ae...e.....e...ea .e...e.....e...e. ae...e.....e...ea affffe.....effffa .....degeged..... .................", "................. ................. ................. ................. .....degeged..... .....e.....e..... affffe.....effffa ae...e.....e...ea affffe.....effffa .....e.....e..... .....degeged..... .................", "................. ................. ................. ................. .....deaeaed..... .....e.....e..... .....e.....e..... affffe.....effffa .....e.....e..... .....e.....e..... .....deaeaed..... .................", "................. ................. ................. ................. .....deeeeed..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....e.....e..... .....deeeeed..... .................", "................. ................. ................. ....aa.....aa.... ....faaaaaaaf.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....fa.....af.... ....faaaaaaaf.... ....aa.....aa....", "................. ................. ................. .....aa...aa..... .....feeeeef..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....f.....f..... .....feeeeef..... .....aa...aa.....", "................. ................. ................. ......aa.aa...... ......feeef...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......f...f...... ......feeef...... ......aa.aa......", "................. ................. ................. .......aaa....... .......fef....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......f.f....... .......fef....... .......aaa.......", "................. ................. ................. ........a........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........f........ ........a........"]
        },
        castle_gate: {
          size: [17, 11, 5],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Maple Ladder|meta|rot3"],
          layers: ["...aaa.....aaa... .d.a.a.....a.a.d. aaaa.a.....a.aaaa aaaa.a.....a.aaaa ...aaa.....aaa...", "...bbb.....bbb... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...bbb.....bbb...", "...abb.....bba... .d.b.b.....b.b.d. bbbb.b.....b.bbbb bbbb.b.....b.bbbb ...abb.....bba...", "...bbbb...bbbb... .d.b.bc...cb.b.d. bbbb.bc...cb.bbbb bbbb.bc...cb.bbbb ...bbbb...bbbb...", "...abbbbbbbbba... .d.bcccccccccb.d. ccccccccccccccccc bbbbcccccccccbbbb ...abbbbbbbbba...", "...bbabbabbabb... ...b.........b... ................. bbbb.........bbbb ...bbabbabbabb...", "...ab.bb.bb.ba... ...b.........b... ................. bb.b.........b.bb ...ab.bb.bb.ba...", "...bbabbabbabb... ...b.........b... ...a.........a... ...b.........b... ...bbabbabbabb...", "...abbbbbbbbba... ...bcccccccccb... ...bcccccccccb... ...bcccccccccb... ...abbbbbbbbba...", "...bbbbbbbbbbb... ...b.........b... ...b.........b... ...b.........b... ...bbbbbbbbbbb...", "...ab.bb.bb.ba... ...b.........b... ................. ...b.........b... ...ab.bb.bb.ba..."]
        },
        castle_tower: {
          size: [9, 20, 9],
          palette: ["Smooth Stone", "Stone Bricks", "Maple Wood Planks", "Barkless Pine Log", "Red Wool", "Maple Ladder|meta|rot3"],
          layers: ["aaaaaaaaa accccccca accccccca accccccca accccccca accccccca accccccca accccccca aaaaaaaaa", "bbbb.bbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbb.bbba b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b abbbbbbba", "bbbbabbbb b.......b b.......b b.......b b.......b b.......b b.......b b.....f.b bbbbbbbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbb.bbba b.......b b.......b b.......b ......... b.......b b.......b b.....f.b abbb.bbba", "bbbbabbbb b.......b b.......b b.......b a.......a b.......b b.......b b.....f.b bbbbabbbb", "abbbbbbba bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccccb bcccccfcb abbbbbbba", "bbbbbbbbb b.......b b.......b b.......b b...d...b b.......b b.......b b.......b bbbbbbbbb", "ab.bbb.ba b.......b ......... b.......b b...d...b b.......b ......... b.......b ab.bbb.ba", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....d.... ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....deee. ......... ......... ......... .........", "......... ......... ......... ......... ....a.... ......... ......... ......... ........."]
        }
      },
      UI = new Map;

    function lI(II, JI) {
      const iI = `${II}|${JI}`;
      let pI = UI.get(iI);
      if (void 0 === pI) {
        const {
          size: rI,
          palette: mI,
          layers: EI
        } = QI[II], gI = 90 === JI || 270 === JI, [wI, MI] = gI ? [rI[2], rI[0]] : [rI[0], rI[2]], uI = function(II, JI, iI) {
          let pI = null,
            rI = null,
            mI = !1;
          switch (II) {
            case 0:
              break;
            case 90:
              pI = JI - 1, mI = !0;
              break;
            case 180:
              pI = JI - 1, rI = iI - 1;
              break;
            case 270:
              rI = iI - 1, mI = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${II}`)
          }
          return {
            xRotationMappedOrigin: pI,
            zRotationMappedOrigin: rI,
            shouldSwapXZ: mI
          }
        }(JI, wI, MI), xI = OI.for(sI.e), kI = mI.map((II => (0, sI.c)(xI.turnBlockId((0, sI.g)(II), JI, !1)))), eI = [];
        EI.forEach(((II, JI) => {
          II.split(" ").forEach(((II, iI) => {
            for (let pI = 0; pI < II.length; pI++)
              if ("." !== II[pI]) {
                const rI = [YI(pI, iI, uI), JI, RI(pI, iI, uI)];
                eI.push({
                  offset: rI,
                  block: kI[II.charCodeAt(pI) - "a".charCodeAt(0)]
                })
              }
          }))
        })), pI = {
          size: [wI, rI[1], MI],
          cells: eI
        }, UI.set(iI, pI)
      }
      return pI
    }
    const vI = "plotsBuildProgressChanged",
      zI = new Map;

    function BI(II, JI, iI) {
      let pI = 0,
        rI = 0;
      return function(II) {
        let JI = zI.get(II);
        if (void 0 === JI) {
          const pI = [];
          for (const {
              offset: JI
            }
            of lI(II, 0).cells) {
            var iI;
            pI[JI[1]] = (null !== (iI = pI[JI[1]]) && void 0 !== iI ? iI : 0) + 1
          }
          JI = pI, zI.set(II, JI)
        }
        return JI
      }(II).forEach(((II, iI) => {
        pI += II, iI > JI && (rI += II)
      })), {
        id: II,
        filled: pI - rI - iI,
        total: pI
      }
    }
    class IJ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(II) {
        this.shown = II, this.topOpen = 0, null === II && this.Mx(null)
      }
      update(II, JI, iI) {
        const pI = this.shown;
        null !== pI && (II >= JI && (this.topOpen = iI), this.Mx(BI(pI.id, JI - pI.y, II >= JI ? iI : this.topOpen + iI)))
      }
      Mx(II) {
        const JI = this.progress;
        (null === II || void 0 === II ? void 0 : II.id) === (null === JI || void 0 === JI ? void 0 : JI.id) && (null === II || void 0 === II ? void 0 : II.filled) === (null === JI || void 0 === JI ? void 0 : JI.filled) && (null === II || void 0 === II ? void 0 : II.total) === (null === JI || void 0 === JI ? void 0 : JI.total) || (this.progress = II, yI.p.Mx(vI, II, !0))
      }
    }
    const JJ = "plotsPlotChanged",
      iJ = "plotsGuideChanged",
      pJ = "plotsGuideDone";
    class rJ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(II) {
        this.plot = II, yI.p.Mx(JJ, II, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(II) {
        this.guide = II, yI.p.Mx(iJ, II, !0)
      }
      receiveGuideDone() {
        yI.p.Mx(pJ, void 0, !0)
      }
    }
    var mJ = iI(1653),
      EJ = iI(67230),
      gJ = iI(38574),
      wJ = iI(2046);

    function MJ(II) {
      let {
        onSkip: JI,
        className: iI
      } = II;
      const {
        t: pI
      } = (0, uI.D)();
      return (0, jI.jsx)("button", {
        type: "button",
        className: kI()("PlotsGuideSkipButton", iI),
        ...(0, wJ.h)(JI, "pointerup"),
        children: pI("tutorial:skip")
      })
    }

    function uJ(II) {
      let {
        target: JI,
        placement: iI,
        spotlight: pI = null,
        children: rI
      } = II;
      const {
        t: EI
      } = (0, uI.D)(), gI = (0, mI.useRef)(JI);
      return gI.current = JI, (0, mJ.m)("popup", gI, null === pI ? null : pI.onSkip, null !== pI, null, "controller:menusSkipTutorial"), (0, jI.jsxs)(gJ.i, {
        target: JI,
        placement: iI,
        className: kI()("PlotsGuideBubble", {
          Passive: null === pI
        }),
        spotlight: null !== pI,
        spotlightMargin: 30,
        children: [(0, jI.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, jI.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: EJ,
            alt: "",
            draggable: !1
          }), (0, jI.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: EI("plotsGame:maverickName")
          }), null !== pI && (0, jI.jsx)(MJ, {
            onSkip: pI.onSkip
          })]
        }), (0, jI.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: rI
        })]
      })
    }

    function xJ(II) {
      let {
        className: JI,
        icon: iI,
        title: pI,
        children: rI
      } = II;
      return (0, jI.jsxs)("div", {
        className: kI()("PlotsCard", JI),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, jI.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, jI.jsx)(LI.d, {
            name: iI
          })
        }), (0, jI.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, jI.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: pI
          }), rI]
        })]
      })
    }

    function kJ(II) {
      let {
        progress: JI,
        goal: iI
      } = II;
      const pI = Math.min(JI, iI);
      return (0, jI.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, jI.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": iI,
          "aria-valuenow": pI,
          children: (0, jI.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${pI/iI})`
            }
          })
        }), (0, jI.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [pI, "/", iI]
        })]
      })
    }

    function eJ(II) {
      let {
        progress: JI,
        guide: iI
      } = II;
      const {
        t: pI
      } = (0, uI.D)(), {
        isTouchScreen: rI
      } = (0, gI.o)(["isTouchScreen"]), mI = JI.filled < 5;
      return (0, jI.jsxs)(jI.Fragment, {
        children: [(mI || JI.total - JI.filled <= 5) && (0, jI.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, jI.jsx)("div", {
            ref: iI.bindHand,
            className: "PlotsGuideHand",
            children: (0, jI.jsx)(LI.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, jI.jsx)(DI.f, {
          placement: "bottom",
          children: (0, jI.jsxs)(xJ, {
            icon: "hammer",
            title: pI(FI(JI.id).displayName.translationKey),
            children: [mI && (0, jI.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: rI ? pI("plotsGame:guideBuildTouch") : PJ(pI)
            }), (0, jI.jsx)(kJ, {
              progress: JI.filled,
              goal: JI.total
            })]
          })
        })]
      })
    }

    function PJ(II) {
      const JI = MI.B["alt-fire"][0];
      return "Mouse3" === JI ? II("plotsGame:guideBuildRightClick") : II("plotsGame:guideBuildKeys", {
        key: (0, MI.m)(JI)
      })
    }

    function DJ() {
      return (0, jI.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, jI.jsx)(LI.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var LJ = iI(1429),
      XJ = iI(1441),
      HJ = iI(1680),
      qJ = iI(5438),
      hJ = iI(47009),
      ZJ = iI(46103),
      KJ = iI(45910),
      yJ = iI(42747),
      cJ = iI(13020),
      nJ = iI(13040),
      CJ = iI(468),
      FJ = iI(45809);
    const NJ = new Map([
        ["Aspen Wood Planks", [.78, .706, .502]],
        ["Barkless Aspen Log", [.792, .718, .518]],
        ["Barkless Pine Log", [.49, .353, .275]],
        ["Blue Planks", [.247, .267, .588]],
        ["Blue Wool", [.227, .267, .651]],
        ["Glass", [.702, .902, .882]],
        ["Green Wool", [.373, .467, .125]],
        ["Maple Ladder", [.612, .471, .29]],
        ["Maple Wood Planks", [.682, .561, .353]],
        ["Messy Stone", [.557, .58, .608]],
        ["Orange Planks", [.949, .549, .231]],
        ["Orange Wool", [.988, .522, .129]],
        ["Pine Wood Planks", [.475, .341, .263]],
        ["Red Planks", [.608, .2, .184]],
        ["Red Wool", [.69, .173, .145]],
        ["Smooth Stone", [.627, .651, .678]],
        ["Stone Bricks", [.522, .545, .573]],
        ["White Wool", [.98, .98, .98]]
      ]),
      AJ = [...yJ.b.blockRemoveActionRoots, ...KJ.c, ...cJ.i, "Board", "Code Block", "Custom Lobby Block"],
      VJ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let bJ = null;

    function WJ() {
      return bJ ??= function() {
        const II = GJ(),
          JI = Math.max(...II.map((II => sI.e[II].id))) + 1,
          iI = new Int32Array(JI),
          pI = new Int32Array(JI),
          rI = new Uint8Array(JI).fill(1),
          mI = new Uint8Array(JI),
          EI = new Uint8Array(JI),
          gI = new Array(JI).fill("Air"),
          wI = new Map,
          MI = II => {
            let JI = wI.get(II);
            return void 0 === JI && (JI = wI.size + 1, wI.set(II, JI)), JI
          },
          uI = new Set(AJ);
        for (const kI of II) {
          var xI;
          const {
            id: II,
            meta: JI,
            altActionable: wI,
            canBePlacedOver: eI
          } = sI.e[kI];
          iI[II] = MI(jJ(kI));
          const PI = JI.stairsCorner;
          if (null === PI) pI[II] = iI[II];
          else {
            const iI = PI.endsWith("Right");
            pI[II] = MI(`${JI.rootName}|rot${iI?JI.rot%4+1:JI.rot}|${JI.halfblockPlacement}|${PI.replace("Right","Left")}`)
          }
          rI[II] = eI ? 1 : 0, mI[II] = wI || null !== JI.open || kI in FJ.b || uI.has(JI.rootName) || void 0 !== (0, KJ.g)(JI.rootName) ? 1 : 0;
          const {
            rootName: DI
          } = JI;
          EI[II] = null !== JI.open || KJ.c.includes(DI) || DI.includes("Bookshelf") || DI.includes("Mailbox") ? 1 : 0, gI[II] = null !== (xI = (0, ZJ.h)(II)) && void 0 !== xI ? xI : DI
        }
        return {
          kinds: iI,
          shapes: pI,
          empty: rI,
          inUse: mI,
          ownAltActionMessage: EI,
          placingItems: gI
        }
      }(), bJ
    }

    function GJ() {
      return Object.keys(sI.e).filter((II => sI.e[II].name === II))
    }

    function jJ(II) {
      var JI;
      const iI = sI.e[II],
        {
          rootName: pI,
          rot: rI
        } = iI.meta,
        [, ...mI] = (null !== (JI = iI.rootMetaDesc) && void 0 !== JI ? JI : II).split("|"),
        EI = mI.filter((II => !("meta" === II || VJ.test(II) || (0, nJ.y)(iI) && /^[nesw]+$/.test(II) || "single" === II && !0 === sI.e[pI].connectedTexture || cJ.i.includes(pI) && /^[lrud]+$/.test(II) || CJ.A.includes(pI) && /^(left|right)$/.test(II))));
      return [pI, ...EI].map((II => "fenceGate" === iI.model && II === `rot${rI}` ? "rot" + ((rI - 1) % 2 + 1) : II)).join("|")
    }

    function oJ(II, JI) {
      const {
        kinds: iI,
        shapes: pI
      } = WJ();
      return iI[II] === iI[JI] || pI[II] === pI[JI]
    }

    function fJ(II) {
      return 1 === WJ().empty[II]
    }

    function sJ(II) {
      return WJ().placingItems[II]
    }

    function tJ(II) {
      return NJ.get(sI.e[II].meta.rootName)
    }
    var SJ = iI(67298),
      TJ = iI(955);
    class dJ {
      constructor(II) {
        this.api = II, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(II) {
        const JI = TJ.g.Fx;
        this.chunks = [];
        for (let iI = 0; iI < II.length; iI += 3) {
          const pI = Math.floor(II[iI] / JI),
            rI = Math.floor(II[iI + 1] / JI),
            mI = Math.floor(II[iI + 2] / JI);
          this.watches(pI, rI, mI) || this.chunks.push(pI, rI, mI)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const II = performance.now();
        if (II - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = II;
        let JI = !1;
        for (let iI = 0; iI < this.chunks.length; iI += 3) {
          const II = this.api.getChunkVersion(this.chunks[iI], this.chunks[iI + 1], this.chunks[iI + 2]);
          this.versions[iI / 3] !== II && (this.versions[iI / 3] = II, JI = !0)
        }
        return JI
      }
      watches(II, JI, iI) {
        for (let pI = 0; pI < this.chunks.length; pI += 3)
          if (this.chunks[pI] === II && this.chunks[pI + 1] === JI && this.chunks[pI + 2] === iI) return !0;
        return !1
      }
    }
    var aJ = iI(67293);

    function OJ(II, JI, iI, pI, rI) {
      if (!II.isBlockInLoadedChunk(JI, pI - 6, iI) || !II.isBlockInLoadedChunk(JI, pI + 6 + rI, iI) || !II.canModifyBlockAt(JI, pI, iI)) return NaN;
      let mI = pI - 1;
      if (0 !== II.getBlockId(JI, mI, iI)) {
        for (; mI < pI + 6 && 0 !== II.getBlockId(JI, mI + 1, iI);) mI++;
        return mI
      }
      for (; mI > pI - 6;)
        if (mI--, 0 !== II.getBlockId(JI, mI, iI)) return mI;
      return NaN
    }

    function YJ(II, JI, iI, pI, rI) {
      let mI = 0;
      for (let EI = pI + 1; EI <= pI + rI; EI++) 0 !== II.getBlockId(JI, EI, iI) && mI++;
      return mI
    }

    function RJ(II) {
      const JI = new Map;
      for (const EI of II) {
        var iI;
        if (Number.isNaN(EI)) return null;
        JI.set(EI, (null !== (iI = JI.get(EI)) && void 0 !== iI ? iI : 0) + 1)
      }
      let pI = NaN,
        rI = 0;
      for (const [EI, gI] of JI)(gI > rI || gI === rI && EI < pI) && (pI = EI, rI = gI);
      let mI = 0;
      for (const EI of II) mI += Math.abs(EI - pI);
      return mI
    }

    function QJ(II, JI, iI, pI) {
      const {
        eye: rI,
        forward: mI,
        tanHalfFovX: EI,
        tanHalfFovY: gI
      } = II, [wI, MI] = function(II) {
        let [JI, iI, pI] = II;
        const rI = Math.hypot(JI, pI),
          [mI, EI] = [pI / rI, -JI / rI];
        return [
          [mI, 0, EI],
          [iI * EI, pI * mI - JI * EI, -iI * mI]
        ]
      }(mI), [uI, xI] = [JI * EI, iI * gI], kI = mI[0] + uI * wI[0] + xI * MI[0], eI = mI[1] + xI * MI[1], PI = mI[2] + uI * wI[2] + xI * MI[2], DI = (pI - rI[1]) / eI;
      return DI > 0 && DI < 1 / 0 ? [rI[0] + DI * kI, rI[2] + DI * PI] : null
    }
    const UJ = "plotsBlueprintPlacementChanged",
      lJ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class vJ {
      constructor(II, JI) {
        this.api = II, this.localPlayerId = JI, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = II => {
          var JI, iI, pI, mI;
          const EI = null !== (JI = null === (iI = this.placing) || void 0 === iI ? void 0 : iI.rotation) && void 0 !== JI ? JI : 0,
            {
              size: gI
            } = lI(II, EI),
            wI = this.api.wZ(this.localPlayerId),
            [MI, uI] = null !== (pI = null !== (mI = function(II, JI, iI, pI) {
              const [rI, mI, EI] = JI, [gI, wI, MI] = [Math.floor(iI[0]), Math.floor(iI[1]), Math.floor(iI[2])], uI = 6 + Math.max(rI, EI) / 2, [xI, kI] = [Math.ceil(uI + rI / 2), Math.ceil(uI + EI / 2)], [eI, PI] = [gI - xI, MI - kI], [DI, LI] = [2 * xI + 1, 2 * kI + 1], XI = new Float64Array(DI * LI), HI = new Uint16Array(DI * LI);
              for (let yI = 0; yI < DI; yI++)
                for (let JI = 0; JI < LI; JI++) {
                  const iI = OJ(II, eI + yI, PI + JI, wI, mI);
                  XI[yI * LI + JI] = iI, Number.isNaN(iI) || (HI[yI * LI + JI] = YJ(II, eI + yI, PI + JI, iI, mI))
                }
              const qI = Math.hypot(pI[0], pI[2]),
                hI = [];
              let ZI = null,
                KI = 1 / 0;
              for (let yI = 0; yI + rI <= DI; yI++)
                for (let II = 0; II + EI <= LI; II++) {
                  const [JI, mI] = [eI + yI, PI + II], [wI, xI] = [JI + rI / 2 - iI[0], mI + EI / 2 - iI[2]], kI = Math.hypot(wI, xI);
                  if (kI > uI || gI >= JI - 2 && gI < JI + rI + 2 && MI >= mI - 2 && MI < mI + EI + 2) continue;
                  hI.length = 0;
                  let DI = 0;
                  for (let iI = 0; iI < rI; iI++)
                    for (let JI = 0; JI < EI; JI++) hI.push(XI[(yI + iI) * LI + II + JI]), DI += HI[(yI + iI) * LI + II + JI];
                  const cI = RJ(hI);
                  if (null === cI) continue;
                  const nI = kI + 3 * (cI + DI) + (1 - (0 === qI ? 1 : (wI * pI[0] + xI * pI[2]) / (kI * qI))) / 2 * 6;
                  nI < KI && (KI = nI, ZI = [JI, mI])
                }
              return ZI
            }(this.api, gI, wI, this.camera.forward)) && void 0 !== mI ? mI : this.cornerOnTarget(gI)) && void 0 !== pI ? pI : [Math.floor(wI[0]) + 2, Math.floor(wI[2])];
          this.placing = {
            id: II,
            rotation: EI,
            corner: [MI, this.playerLevel(), uI],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(rI, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: II,
            rotation: JI,
            corner: iI
          } = this.placing, rI = pI[(pI.indexOf(JI) + 1) % pI.length], [mI, , EI] = lI(II, JI).size, [gI, , wI] = lI(II, rI).size;
          this.moveTo(iI[0] + Math.floor(mI / 2) - Math.floor(gI / 2), iI[2] + Math.floor(EI / 2) - Math.floor(wI / 2), rI)
        }, this.hoverAt = (II, JI) => {
          this.placing.hover = [II, JI], this.moveCentreTo(this.camera, II, JI)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (II, JI) => {
          const iI = this.placing,
            {
              eye: pI,
              forward: rI,
              tanHalfFovX: mI,
              tanHalfFovY: EI
            } = this.camera,
            gI = {
              eye: [pI[0], pI[1], pI[2]],
              forward: [rI[0], rI[1], rI[2]],
              tanHalfFovX: mI,
              tanHalfFovY: EI
            },
            wI = iI.corner[1],
            MI = QJ(gI, II, JI, wI);
          iI.hover = null, iI.drag = MI && {
            view: gI,
            ground: MI,
            corner: [iI.corner[0], iI.corner[2]],
            level: wI
          }
        }, this.dragTo = (II, JI) => {
          const iI = this.placing.drag,
            pI = iI && QJ(iI.view, II, JI, iI.level);
          null !== iI && null !== pI && this.moveTo(iI.corner[0] + Math.round(pI[0] - iI.ground[0]), iI.corner[1] + Math.round(pI[1] - iI.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const II = this.view;
          II.waiting || (II.blocked ? this.Mx({
            ...II,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const II = this.placing,
            {
              id: JI,
              rotation: iI,
              corner: pI
            } = II;
          this.api.sendMessageToServer(rI, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: JI,
            plotsCornerX: pI[0],
            plotsCornerY: pI[1],
            plotsCornerZ: pI[2],
            plotsRotation: iI
          }), II.sent = {
            atMs: performance.now(),
            corner: [...pI],
            rotation: iI,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(rI, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new dJ(II), this.meshes = new aJ.j(II)
      }
      getView() {
        return this.view
      }
      Tx() {
        const II = this.placing;
        null !== II && (null !== II.sent && !II.sent.timedOut && performance.now() - II.sent.atMs > hJ.b ? (II.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(II) || this.chunkWatch.changed() || this.view.settled !== zJ(II, this.view.blocked)) && this.update())
      }
      afterRender(II) {
        ! function(II, JI) {
          for (let iI = 0; iI < 3; iI++) JI.eye[iI] = II.cameraPosition[iI], JI.forward[iI] = II.cameraDirection[iI];
          JI.tanHalfFovX = II.tanHalfFovX, JI.tanHalfFovY = II.tanHalfFovY
        }(II, this.camera);
        const JI = this.placing;
        null !== JI && null !== JI.hover && this.moveCentreTo(this.camera, JI.hover[0], JI.hover[1])
      }
      jx(II) {
        const JI = this.placing;
        if (null === JI || null === JI.sent || "active" !== II[0]) return;
        const {
          sent: iI
        } = JI, [, pI, rI, mI, EI, gI, wI] = II;
        rI && pI === JI.id && wI === iI.rotation && mI === iI.corner[0] && EI === iI.corner[1] && gI === iI.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(II) {
        let [JI, , iI] = II;
        const pI = this.api.getTargetedBlock();
        if (null === pI) return null;
        const [rI, , mI] = pI.position;
        return [rI - Math.floor(JI / 2), mI - Math.floor(iI / 2)]
      }
      playerLevel() {
        var II;
        const [JI, iI, pI] = this.api.wZ(this.localPlayerId);
        if (null !== (II = this.api.getLocalPlayerMovement()) && void 0 !== II && II.onGround) return Math.ceil(iI - .01);
        const [rI, mI, EI] = [Math.floor(JI), Math.floor(iI), Math.floor(pI)];
        for (let gI = mI; gI >= mI - 2; gI--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(rI, gI, EI))) return gI + 1;
        return mI
      }
      followPlayerLevel(II) {
        if (BJ(II)) return !1;
        const JI = this.playerLevel();
        return JI !== II.corner[1] && (II.corner[1] = JI, !0)
      }
      moveCentreTo(II, JI, iI) {
        const pI = this.placing,
          rI = QJ(II, JI, iI, pI.corner[1]);
        if (null !== rI) {
          const [II, , JI] = lI(pI.id, pI.rotation).size;
          this.moveTo(Math.round(rI[0] - II / 2), Math.round(rI[1] - JI / 2))
        }
      }
      moveTo(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const pI = this.placing;
        if (BJ(pI)) return;
        const [rI, mI, EI] = pI.corner;
        if (this.centreOnPlot(rI, EI) && !this.centreOnPlot(II, JI, iI))
          if (this.centreOnPlot(II, EI, iI)) JI = EI;
          else {
            if (!this.centreOnPlot(rI, JI, iI)) return;
            II = rI
          } II === rI && JI === EI && iI === pI.rotation || (pI.rotation = iI, pI.corner = [II, mI, JI], pI.moved = !0, pI.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: pI,
          corner: rI
        } = this.placing, [mI, , EI] = lI(pI, iI).size;
        return this.api.canModifyBlockAt(II + Math.floor(mI / 2), rI[1], JI + Math.floor(EI / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Mx(null)
      }
      update() {
        const {
          id: II,
          rotation: JI,
          corner: iI,
          refusals: pI
        } = this.placing, rI = new aJ.i, mI = [];
        let EI = !1,
          gI = 0;
        for (const {
            offset: xI,
            block: kI
          }
          of lI(II, JI).cells) {
          const [II, JI, pI] = [iI[0] + xI[0], iI[1] + xI[1], iI[2] + xI[2]];
          mI.push(II, JI, pI);
          const wI = !this.api.canModifyBlockAt(II, JI, pI),
            MI = this.api.getBlockId(II, JI, pI),
            uI = !fJ(MI) && !oJ(this.api.blockNameToBlockId(kI), MI);
          EI ||= wI, gI += uI ? 1 : 0, wI || uI ? rI.add(II, JI, pI, aJ.d, aJ.c) : rI.add(II, JI, pI, tJ(kI), lJ, (0, SJ.f)(kI))
        }
        this.chunkWatch.watch(mI), this.meshes.show(rI.toArray());
        const wI = this.view,
          MI = BJ(this.placing),
          uI = zJ(this.placing, EI);
        (null === wI || void 0 === wI ? void 0 : wI.id) === II && wI.blocked === EI && wI.toClear === gI && wI.waiting === MI && wI.refusals === pI && wI.settled === uI || this.Mx({
          id: II,
          blocked: EI,
          toClear: gI,
          waiting: MI,
          refusals: pI,
          settled: uI
        })
      }
      Mx(II) {
        this.view = II, yI.p.Mx(UJ, II, !0)
      }
    }

    function zJ(II, JI) {
      let {
        moved: iI,
        stillSinceMs: pI
      } = II;
      return !JI && performance.now() - pI >= (iI ? 1500 : 6e3)
    }

    function BJ(II) {
      let {
        sent: JI
      } = II;
      return null !== JI && !JI.timedOut
    }
    var Ii = iI(7064);
    class Ji {
      constructor(II) {
        this.placement = II, this.press = null
      }
      down(II) {
        if (null !== this.press) return !1;
        const {
          id: JI,
          mouse: iI,
          x: pI,
          y: rI,
          atMs: mI
        } = II;
        return this.press = {
          id: JI,
          mouse: iI,
          x: pI,
          y: rI,
          atMs: mI,
          moved: !1
        }, iI || this.placement.beginDrag(II.ndcX, II.ndcY), !0
      }
      move(II) {
        const JI = this.press;
        null !== JI && JI.id === II.id && (JI.moved ||= Math.hypot(II.x - JI.x, II.y - JI.y) > 8), II.mouse ? this.placement.hoverAt(II.ndcX, II.ndcY) : (null === JI || void 0 === JI ? void 0 : JI.id) === II.id && this.placement.dragTo(II.ndcX, II.ndcY)
      }
      up(II) {
        const JI = this.press;
        (null === JI || void 0 === JI ? void 0 : JI.id) === II.id && (this.move(II), this.end(), !JI.moved && (JI.mouse || II.atMs - JI.atMs <= 250) && this.placement.tap())
      }
      cancel(II) {
        var JI;
        (null === (JI = this.press) || void 0 === JI ? void 0 : JI.id) === II && this.end()
      }
      leave(II) {
        let {
          id: JI,
          mouse: iI
        } = II;
        iI && this.placement.endHover(), this.cancel(JI)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const ii = "PlotsPlacementLayer";

    function ri(II) {
      let {
        placement: JI
      } = II;
      return null === (0, wI.h)(UJ, JI.getView()) ? null : (0, jI.jsx)(mi, {
        placement: JI
      })
    }

    function mi(II) {
      let {
        placement: JI
      } = II;
      (0, Ii.e)(!0, !0, ii);
      const iI = (0, mI.useMemo)((() => new Ji(JI)), [JI]);
      return (0, jI.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: II => {
          "mouse" === II.pointerType && 0 !== II.button || !iI.down(Ei(II)) || II.currentTarget.setPointerCapture(II.pointerId)
        },
        onPointerMove: II => {
          iI.move(Ei(II))
        },
        onPointerUp: II => {
          iI.up(Ei(II))
        },
        onPointerCancel: II => {
          iI.cancel(II.pointerId)
        },
        onLostPointerCapture: II => {
          iI.cancel(II.pointerId)
        },
        onPointerLeave: II => {
          iI.leave(Ei(II))
        },
        "aria-hidden": !0
      })
    }

    function Ei(II) {
      const {
        left: JI,
        top: iI,
        width: pI,
        height: rI
      } = II.currentTarget.getBoundingClientRect();
      return {
        id: II.pointerId,
        mouse: "mouse" === II.pointerType,
        x: II.clientX,
        y: II.clientY,
        ndcX: (II.clientX - JI) / pI * 2 - 1,
        ndcY: 1 - (II.clientY - iI) / rI * 2,
        atMs: II.timeStamp
      }
    }

    function gi() {
      return (0, HJ.p)().some((II => II !== HJ.e && II !== ii))
    }
    const wi = 2500;

    function Mi(II) {
      let {
        hud: JI,
        guide: iI,
        tracker: pI,
        placement: rI,
        children: EI
      } = II;
      const {
        t: xI
      } = (0, uI.D)(), {
        isTouchScreen: kI
      } = (0, gI.o)(["isTouchScreen"]), eI = (0, wI.h)(iJ, JI.getGuide()), PI = (0, wI.h)(JJ, JI.getPlot()), DI = (0, wI.h)(vI, pI.get()), LI = function(II) {
        const {
          loadingOverlayVisible: JI
        } = (0, gI.o)(["loadingOverlayVisible"]), iI = (0, LJ.f)(), pI = (0, qJ.c)(), [rI, EI] = (0, mI.useState)(gi);
        (0, mI.useEffect)((() => {
          const II = () => {
            EI(gi())
          };
          II();
          const JI = (0, HJ.o)(II),
            iI = (0, HJ.k)(II);
          return () => {
            JI(), iI()
          }
        }), []);
        const MI = (0, wI.h)(UJ, II.getView()),
          uI = "clientGame" === (0, XJ.n)(iI);
        return {
          hudHidden: pI || JI,
          journalOpen: uI,
          covered: rI || iI.length > 0 && !uI,
          placing: null === MI ? null : MI.settled ? "placeBuild" : "placeSpot"
        }
      }(rI), XI = function(II, JI, iI) {
        return "none" === II[0] || iI.hudHidden || iI.journalOpen || iI.covered ? null : null !== iI.placing ? iI.placing : null !== JI ? "build" : "choose" === II[1] ? "openJournal" : null
      }(eI, null === DI ? null : DI.id, LI), HI = function() {
        const [II, JI] = (0, mI.useState)(null), [iI, pI] = (0, mI.useState)(!1);
        return (0, wI.d)(pJ, (() => {
          JI(performance.now())
        })), (0, mI.useEffect)((() => {
          if (null === II) return;
          const JI = window.setTimeout((() => {
              pI(!0)
            }), wi),
            iI = window.setTimeout((() => {
              pI(!1)
            }), 7500);
          return () => {
            window.clearTimeout(JI), window.clearTimeout(iI)
          }
        }), [II]), iI
      }() && !LI.hudHidden && !LI.covered && !LI.journalOpen && null === LI.placing, [qI, hI] = (0, mI.useState)(!1);
      (0, mI.useEffect)((() => {
        LI.journalOpen && hI(!0)
      }), [LI.journalOpen]);
      const [ZI, yI] = (0, mI.useState)(null), [cI, nI] = (0, mI.useState)(null), [CI, FI] = (0, mI.useState)(null), NI = (0, mI.useMemo)((() => ({
        hint: XI,
        journalRef: yI,
        placementCardRef: nI,
        buildRef: FI
      })), [XI]), AI = "plot" === PI[0] && "own" === PI[5], VI = kI && !qI && AI ? {
        onSkip: iI.skip
      } : null;
      return (0, jI.jsxs)(KI.Provider, {
        value: NI,
        children: [EI, "openJournal" === XI && null !== ZI && (0, jI.jsx)(uJ, {
          target: ZI,
          placement: "left",
          spotlight: VI,
          children: kI ? xI("plotsGame:guideOpenJournal") : xI("plotsGame:guideOpenJournalKeys", {
            key: (0, MI.m)(oI)
          })
        }), "placeSpot" === XI && null !== cI && (0, jI.jsxs)(jI.Fragment, {
          children: [kI && (0, jI.jsx)(DJ, {}), (0, jI.jsx)(uJ, {
            target: cI,
            placement: "top",
            children: xI(kI ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === XI && null !== CI && null !== cI && (0, jI.jsx)(uJ, {
          target: kI ? CI : cI,
          placement: "top",
          children: xI(kI ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === XI && null !== DI && (0, jI.jsx)(eJ, {
          progress: DI,
          guide: iI
        }), HI && null !== ZI && (0, jI.jsx)(uJ, {
          target: ZI,
          placement: "left",
          children: xI("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var ui = iI(66908),
      xi = iI(66913);
    class ki {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.nextCell = iI, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = II => {
          this.hand = II
        }
      }
      afterRender(II) {
        const JI = this.hand;
        if (null === JI) return;
        const iI = this.nextCell.get();
        if (null === iI) return void(0, ui.g)(JI, !0);
        const pI = (0, xi.b)(JI, II, this.api.getPositionView(this.localPlayerId), iI, 1, 40);
        null !== pI && (0, ui.c)(JI, Math.round(100 * pI.x) / 100, Math.round(100 * pI.y) / 100)
      }
    }
    var ei = iI(2008),
      Pi = iI(7080),
      Di = iI(1182);
    const Li = {
        farm_hut: iI.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: iI.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: iI.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: iI.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: iI.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: iI.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: iI.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: iI.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: iI.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: iI.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: iI.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: iI.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      Xi = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Hi = ["market_stand", "rusticHome_tent", "farm_hut"].map((II => ({
        id: II,
        blocks: lI(II, 0).cells.length
      }))).sort(((II, JI) => II.blocks - JI.blocks)).map(((II, JI) => ({
        ...II,
        effortKey: Xi[JI]
      })));

    function qi(II) {
      let {
        onBuild: JI
      } = II;
      const {
        t: iI
      } = (0, uI.D)();
      return (0, jI.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, jI.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, jI.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: iI("plotsGame:guidePickTitle")
          }), (0, jI.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, jI.jsx)("img", {
              src: EJ,
              alt: "",
              draggable: !1
            }), iI("plotsGame:guidePickNote")]
          }), (0, jI.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Hi.map((II => {
              let {
                id: pI,
                blocks: rI,
                effortKey: mI
              } = II;
              return (0, jI.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, jI.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    JI(pI)
                  },
                  children: (0, jI.jsx)("img", {
                    src: Li[pI],
                    alt: "",
                    draggable: !1
                  })
                }), (0, jI.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, jI.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, jI.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: iI(FI(pI).displayName.translationKey)
                    }), (0, jI.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: iI(mI)
                    }), (0, jI.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: iI("plotsGame:journalBlocks", {
                        blocks: String(rI)
                      })
                    })]
                  }), (0, jI.jsx)(ei.p, {
                    onClick: () => {
                      JI(pI)
                    },
                    children: iI("plotsGame:placementBuild")
                  })]
                })]
              }, pI)
            }))
          })]
        })
      })
    }

    function Zi(II) {
      let {
        direction: JI,
        disabled: iI,
        onTurn: pI
      } = II;
      const {
        t: rI
      } = (0, uI.D)();
      return (0, jI.jsx)("div", {
        className: kI()("PlotsJournalArrow", JI),
        children: (0, jI.jsx)(ei.g, {
          disabled: iI,
          ariaLabel: rI("Forward" === JI ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            pI(JI)
          },
          children: (0, jI.jsx)(LI.d, {
            name: "angle-up"
          })
        })
      })
    }
    var Ki = iI(5787);
    const yi = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function ci(II) {
      let {
        page: JI,
        building: iI,
        onBuild: pI,
        onPutAway: rI
      } = II;
      const {
        t: mI
      } = (0, uI.D)(), {
        displayName: EI,
        tier: gI
      } = FI(JI.id), wI = lI(JI.id, 0).cells.length, MI = "locked" === JI.state, xI = iI ? ei.g : ei.p;
      return (0, jI.jsxs)("article", {
        className: kI()("PlotsJournalPage", {
          Locked: MI
        }),
        children: [(0, jI.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: mI(EI.translationKey)
        }), (0, jI.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [mI(yi[gI]), " \xb7 ", mI("plotsGame:journalBlocks", {
            blocks: String(wI)
          })]
        }), (0, jI.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [CI.map((II => (0, jI.jsx)("img", {
            className: kI()({
              Shown: II === JI.id
            }),
            src: Li[II],
            alt: "",
            draggable: !1
          }, II))), "completed" === JI.state && (0, jI.jsx)("span", {
            className: "PlotsJournalStamp",
            children: mI("plotsGame:journalBuilt")
          }), MI && (0, jI.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, jI.jsx)(LI.d, {
              name: "lock"
            })
          })]
        }), null !== JI.note && (0, jI.jsx)("p", {
          className: "PlotsJournalNote",
          children: mI(JI.note)
        }), (0, jI.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === JI.state && (0, jI.jsx)("p", {
            className: "PlotsJournalHint",
            children: mI("plotsGame:journalLocked", {
              name: mI(FI(JI.unlockedBy).displayName.translationKey)
            })
          }), JI.active && (0, jI.jsxs)(jI.Fragment, {
            children: [(0, jI.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: mI("plotsGame:journalBuilding")
            }), (0, jI.jsx)(ei.k, {
              onClick: rI,
              children: mI("plotsGame:journalPutAway")
            })]
          }), !MI && !JI.active && (0, jI.jsx)(xI, {
            onClick: () => {
              pI(JI.id)
            },
            children: mI("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function ni(II) {
      let {
        className: JI,
        page: iI,
        hidden: pI,
        building: rI,
        journal: EI
      } = II;
      const gI = (0, mI.useRef)(null);
      return (0, Ki.c)(gI, pI), (0, jI.jsxs)("div", {
        ref: gI,
        className: kI()("PlotsJournalSide", JI),
        children: [void 0 !== iI && (0, jI.jsx)(ci, {
          page: iI,
          building: rI,
          onBuild: EI.build,
          onPutAway: EI.putAway
        }), void 0 === iI && (0, jI.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Ci = iI(2632);

    function Fi(II) {
      return Math.cos((0, Ci.l)(II))
    }

    function Ni(II) {
      return (0, Ci.y)(Math.acos(CJ.d.clamp(II, -1, 1)))
    }

    function Ai(II, JI, iI, pI, rI) {
      const mI = Math.abs(JI - II),
        EI = (0, Ci.y)(rI / (iI * Math.abs(Math.sin((0, Ci.l)(II))))),
        gI = 450 * Math.min(1, mI / pI),
        wI = EI > 0 ? 3 * mI / EI : 1 / 0;
      return Math.round(Math.max(120, Math.min(gI, wI)))
    }
    class Vi {
      constructor() {
        this.samples = []
      }
      add(II, JI) {
        for (this.samples.push({
            x: II,
            at: JI
          }); JI - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const II = this.samples[0],
          JI = this.samples[this.samples.length - 1];
        return JI.at > II.at ? (JI.x - II.x) / (JI.at - II.at) : 0
      }
    }
    var bi = iI(4891);

    function Wi(II) {
      return Ni(new DOMMatrixReadOnly(getComputedStyle(II).transform).m11)
    }

    function Gi(II, JI) {
      II.style.transform = `rotateY(${-JI}deg)`, II.classList.add("Turning")
    }

    function ji(II, JI, iI) {
      const [pI, rI] = (0, mI.useState)(iI), EI = (0, mI.useRef)(null), gI = (0, mI.useRef)(null), wI = (0, mI.useRef)({
        Forward: null,
        Back: null
      }), MI = JI ? 2 : 1, uI = JI ? 180 : 90, xI = pI - pI % MI, kI = xI > 0, eI = xI + MI < II, PI = (0, mI.useCallback)((() => {
        const II = gI.current;
        return null === II ? xI : (gI.current = null, II.animation.cancel(), (JI = wI.current[II.direction]).style.transform = "", JI.classList.remove("Turning"), null === II.next ? xI : (rI(II.next), II.next));
        var JI
      }), [xI]), DI = (0, mI.useCallback)(((II, JI, iI, pI) => {
        const rI = wI.current[II],
          mI = Wi(rI),
          EI = JI === ("Forward" === II) ? uI : 0;
        Gi(rI, EI);
        const xI = rI.animate([{
          transform: `rotateY(${-mI}deg)`
        }, {
          transform: `rotateY(${-EI}deg)`
        }], {
          duration: (0, bi.b)() ? 0 : Ai(mI, EI, rI.offsetWidth, uI, EI > mI ? -iI : iI),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        gI.current = {
          direction: II,
          animation: xI,
          next: JI ? pI + ("Forward" === II ? MI : -MI) : null
        }, xI.onfinish = () => {
          var II;
          (null === (II = gI.current) || void 0 === II ? void 0 : II.animation) === xI && PI()
        }
      }), [MI, uI, PI]), LI = (0, mI.useCallback)((JI => {
        if (null !== EI.current) return;
        const iI = PI();
        ("Forward" === JI ? iI + MI < II : iI > 0) && DI(JI, !0, 0, iI)
      }), [PI, DI, MI, II]);
      (0, mI.useEffect)((() => () => {
        var II;
        null === (II = gI.current) || void 0 === II || II.animation.cancel()
      }), []), (0, mI.useEffect)((() => {
        const II = II => {
          var JI;
          II.pointerId !== (null === (JI = EI.current) || void 0 === JI ? void 0 : JI.pointerId) || EI.current.following || (EI.current = null)
        };
        return window.addEventListener("pointerup", II), () => {
          window.removeEventListener("pointerup", II)
        }
      }), []);
      const XI = (II, JI, iI) => {
          const pI = function(II, JI, iI, pI) {
            return (II < 0 ? iI : pI) ? CJ.d.clampAbs(II, JI) : Math.sign(II) * JI * (1 - 1 / (.55 * Math.abs(II) / JI + 1))
          }(II.base + iI, MI * II.width, eI, kI);
          return "Forward" === JI ? Math.min(pI, 0) : Math.max(pI, 0)
        },
        HI = (II, JI) => {
          const iI = EI.current;
          if (EI.current = null, null === iI.direction) return;
          iI.speed.add(II, JI);
          const pI = iI.speed.get(),
            rI = XI(iI, iI.direction, II - iI.x);
          DI(iI.direction, null !== function(II, JI, iI, pI, rI) {
            if (Math.abs(JI) >= .3 ? Math.sign(JI) !== Math.sign(II) : Math.abs(II) < .5 * iI) return null;
            const mI = II < 0 ? "Forward" : "Back";
            return ("Forward" === mI ? pI : rI) ? mI : null
          }(rI, pI, MI * iI.width, eI, kI), pI, xI)
        },
        qI = {
          onPointerDown: II => {
            var JI;
            if (!II.isPrimary || 0 !== II.button || null !== gI.current && null !== II.target.closest("button")) return;
            const iI = new Vi;
            iI.add(II.clientX, II.timeStamp);
            const pI = wI.current.Forward.offsetWidth,
              rI = gI.current;
            gI.current = null;
            let mI = 0;
            if (null !== rI) {
              const JI = wI.current[rI.direction],
                iI = Wi(JI);
              rI.animation.cancel(), Gi(JI, iI), mI = function(II, JI, iI, pI) {
                return (II < 0 ? iI : pI) ? II : Math.sign(II) * JI * (1 / (1 - Math.min(Math.abs(II) / JI, .99)) - 1) / .55
              }(function(II, JI, iI, pI) {
                return iI * (Fi(JI) - Fi("Forward" === II ? 0 : pI))
              }(rI.direction, iI, pI, uI), MI * pI, eI, kI), II.currentTarget.setPointerCapture(II.pointerId)
            }
            EI.current = {
              pointerId: II.pointerId,
              x: II.clientX,
              y: II.clientY,
              base: mI,
              width: pI,
              following: null !== rI,
              direction: null !== (JI = null === rI || void 0 === rI ? void 0 : rI.direction) && void 0 !== JI ? JI : null,
              speed: iI
            }
          },
          onPointerMove: II => {
            const JI = EI.current;
            if (null === JI || II.pointerId !== JI.pointerId) return;
            if (0 === II.buttons) return void HI(II.clientX, II.timeStamp);
            const iI = II.clientX - JI.x;
            !JI.following && function(II, JI) {
              return Math.abs(II) > 8 && Math.abs(II) > Math.abs(JI)
            }(iI, II.clientY - JI.y) && (JI.following = !0, JI.direction = iI < 0 ? "Forward" : "Back", II.currentTarget.setPointerCapture(II.pointerId)), null !== JI.direction && (JI.speed.add(II.clientX, II.timeStamp), Gi(wI.current[JI.direction], function(II, JI, iI, pI) {
              const rI = iI * Fi("Forward" === II ? 0 : pI) + JI;
              return CJ.d.clamp(Ni(rI / iI), 0, pI)
            }(JI.direction, XI(JI, JI.direction, iI), JI.width, uI)))
          },
          onPointerUp: II => {
            var JI;
            II.pointerId === (null === (JI = EI.current) || void 0 === JI ? void 0 : JI.pointerId) && HI(II.clientX, II.timeStamp)
          },
          onPointerCancel: II => {
            const JI = EI.current;
            II.pointerId === (null === JI || void 0 === JI ? void 0 : JI.pointerId) && (EI.current = null, null !== JI.direction && DI(JI.direction, !1, 0, xI))
          }
        };
      return {
        first: xI,
        step: MI,
        canGoBack: kI,
        canGoForward: eI,
        turnPage: LI,
        leaves: wI,
        pagesHandlers: qI
      }
    }

    function oi(II, JI) {
      return II > JI && II >= 600
    }

    function fi(II) {
      let {
        journal: JI,
        hud: iI,
        guide: pI
      } = II;
      const {
        t: rI
      } = (0, uI.D)(), gI = (0, wI.h)(WI, JI.getPages()), MI = (0, wI.h)(iJ, iI.getGuide()), xI = gI.find((II => II.active)), eI = (PI = MI, DI = void 0 === xI ? null : xI.id, "active" === PI[0] && null === DI);
      var PI, DI;
      const LI = (0, Di.n)(oi),
        {
          first: XI,
          step: HI,
          canGoBack: ZI,
          canGoForward: KI,
          turnPage: yI,
          leaves: cI,
          pagesHandlers: nI
        } = ji(gI.length, LI, (() => function(II) {
          const JI = II.findIndex((II => II.active));
          return -1 !== JI ? JI : Math.max(0, II.findIndex((II => "open" === II.state)))
        }(gI)));
      (0, mI.useEffect)((() => {
        JI.onOpened()
      }), [JI]), (0, qI.d)((II => !eI && ("ArrowLeft" === II.code || "ArrowRight" === II.code) && !(0, hI.isTypingInInput)()), (II => {
        II.stopPropagation(), yI("ArrowLeft" === II.code ? "Back" : "Forward")
      }));
      const CI = void 0 !== xI,
        FI = (II, iI, pI) => (0, jI.jsx)(ni, {
          className: II,
          page: iI >= 0 && iI < gI.length ? gI[iI] : void 0,
          hidden: pI,
          building: CI,
          journal: JI
        });
      return (0, jI.jsx)(Pi.c, {
        close: EI.p,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, jI.jsxs)("section", {
          className: kI()("PlotsJournal", {
            Spread: LI
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": rI("plotsGame:journalTitle"),
          children: [(0, jI.jsx)(ei.l, {
            className: "PlotsJournalClose",
            onClick: EI.p
          }), "active" === MI[0] && (0, jI.jsx)(MJ, {
            className: "PlotsJournalGuideSkip",
            onSkip: pI.skip
          }), eI && (0, jI.jsx)(qi, {
            onBuild: JI.build
          }), !eI && (0, jI.jsx)(Zi, {
            direction: "Back",
            disabled: !ZI,
            onTurn: yI
          }), (0, jI.jsx)("div", {
            hidden: eI,
            className: "PlotsJournalBookPages",
            ...nI,
            children: (0, jI.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [LI && FI("Left", XI - 2, !0), FI("Right", XI + 2 * HI - 1, !0), (0, jI.jsxs)("div", {
                ref: II => {
                  cI.current.Back = II
                },
                className: "PlotsJournalLeaf Back",
                children: [FI("Recto", XI - 1, !0), LI && FI("Verso", XI, !1)]
              }), (0, jI.jsxs)("div", {
                ref: II => {
                  cI.current.Forward = II
                },
                className: "PlotsJournalLeaf Forward",
                children: [FI("Recto", XI + HI - 1, !1), LI && FI("Verso", XI + HI, !0)]
              })]
            })
          }), !eI && (0, jI.jsx)(Zi, {
            direction: "Forward",
            disabled: !KI,
            onTurn: yI
          })]
        })
      })
    }

    function si(II, JI, iI, pI, rI) {
      const mI = Math.hypot(...JI.dir);
      if (!Number.isFinite(mI) || 0 === mI) return -1;
      const {
        from: EI,
        reach: gI,
        solid: wI
      } = JI, MI = [JI.dir[0] / mI, JI.dir[1] / mI, JI.dir[2] / mI], uI = null === wI ? gI : Math.min(gI, function(II, JI, iI) {
        const pI = ti(II, JI, iI);
        if (pI !== 1 / 0) return pI;
        return (iI[0] + .5 - II[0]) * JI[0] + (iI[1] + .5 - II[1]) * JI[1] + (iI[2] + .5 - II[2]) * JI[2]
      }(EI, MI, wI) + .75);
      let xI = -1,
        kI = 1 / 0,
        eI = 1 / 0;
      for (let PI = 0; PI < II.length; PI += 4) {
        const JI = [II[PI], II[PI + 1], II[PI + 2]],
          mI = rI(PI) ? gI : uI;
        let wI = -1,
          DI = ti(EI, MI, JI);
        if (DI > mI) {
          const II = [JI[0] + .5 - EI[0], JI[1] + .5 - EI[1], JI[2] + .5 - EI[2]];
          if (DI = II[0] * MI[0] + II[1] * MI[1] + II[2] * MI[2], DI <= 0 || DI > mI) continue;
          if (wI = Math.hypot(II[0] - DI * MI[0], II[1] - DI * MI[1], II[2] - DI * MI[2]), wI > .7 || !pI(PI)) continue
        }(wI < kI || wI === kI && DI < eI) && iI(PI) && (xI = PI, kI = wI, eI = DI)
      }
      return xI
    }

    function ti(II, JI, iI) {
      let pI = 0,
        rI = 1 / 0;
      for (let mI = 0; mI < 3; mI++) {
        const EI = iI[mI] - II[mI];
        if (0 === JI[mI]) {
          if (EI > 0 || EI + 1 < 0) return 1 / 0;
          continue
        }
        const gI = EI / JI[mI],
          wI = (EI + 1) / JI[mI];
        pI = Math.max(pI, Math.min(gI, wI)), rI = Math.min(rI, Math.max(gI, wI))
      }
      return pI <= rI ? pI : 1 / 0
    }
    var Si = iI(42691),
      Ti = iI(46072),
      di = iI(66766);
    const ai = [1, 1, 1];
    class Oi {
      constructor(II) {
        this.api = II, this.meshes = null, this.shown = null
      }
      show(II) {
        if (!(0, Si.i)(II, this.shown))
          if (this.shown = null === II ? null : [II[0], II[1], II[2]], null !== this.meshes)
            for (const JI of this.meshes) this.api.setGameMesh(JI, null === II ? {
              visible: !1
            } : {
              anchor: II,
              visible: !0
            });
          else if (null !== II) {
          const JI = [Ti.g, Ti.g, Ti.g, 0, 0, 0];
          this.meshes = [this.build([JI], Ti.k, II), this.build((0, Ti.c)(), Ti.p, II)]
        }
      }
      dispose() {
        for (const JI of null !== (II = this.meshes) && void 0 !== II ? II : []) {
          var II;
          this.api.disposeGameMesh(JI)
        }
        this.meshes = null, this.shown = null
      }
      build(II, JI, iI) {
        return (0, di.p)(this.api, II, {
          rgb: ai,
          alpha: JI,
          onTop: !0
        }, iI)
      }
    }

    function Yi(II, JI) {
      const iI = TJ.g.Me / 2;
      return II[0] < JI[0] + iI && II[0] + 1 > JI[0] - iI && II[1] < JI[1] + TJ.g.ue && II[1] + 1 > JI[1] && II[2] < JI[2] + iI && II[2] + 1 > JI[2] - iI
    }

    function Ri(II, JI) {
      return II.getClientOption(JI, "blockReach") + 1
    }
    class Qi {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.foreseen = iI, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(II) {
        this.cells = II
      }
      playerMoved() {
        return Ui(this.api.getPositionView(this.localPlayerId)).some(((II, JI) => II !== this.playerCells[JI]))
      }
      Le(II) {
        const JI = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...Ui(JI)), this.next = this.pickFrom(null === II ? [JI[0], JI[1] + 1, JI[2]] : (0, Si.e)(II), (() => !1)), this.next
      }
      pickFrom(II, JI) {
        const iI = this.api.getPositionView(this.localPlayerId),
          pI = [iI[0], iI[1] + TJ.g.ue * TJ.g.playerEyeToHeightRatio, iI[2]],
          rI = Ri(this.api, this.localPlayerId),
          {
            cells: mI
          } = this,
          EI = II => [mI[II], mI[II + 1], mI[II + 2]],
          gI = function(II, JI, iI, pI, rI, mI) {
            let EI = -1,
              gI = -1,
              wI = 1 / 0;
            for (let MI = 0; MI < II.length; MI += JI) {
              const JI = (mI(MI) ? 2 : 0) + (pI(MI) ? 1 : 0);
              if (JI < gI || rI(MI)) continue;
              const uI = (II[MI] + .5 - iI[0]) ** 2 + (II[MI + 1] + .5 - iI[1]) ** 2 + (II[MI + 2] + .5 - iI[2]) ** 2;
              (JI > gI || uI < wI) && (EI = MI, gI = JI, wI = uI)
            }
            return EI
          }(mI, 4, II, (II => 1 === mI[II + 3]), (II => {
            const pI = EI(II);
            return Yi(pI, iI) || this.foreseen.has(pI.join()) || JI(pI)
          }), (II => function(II, JI, iI) {
            return (JI[0] + .5 - II[0]) ** 2 + (JI[1] + .5 - II[1]) ** 2 + (JI[2] + .5 - II[2]) ** 2 <= iI ** 2
          }(pI, EI(II), rI)));
        return -1 === gI ? null : EI(gI)
      }
    }

    function Ui(II) {
      let [JI, iI, pI] = II;
      const rI = TJ.g.Me / 2;
      return [Math.floor(JI), Math.floor(iI), Math.floor(pI), Math.floor(JI - rI), Math.floor(JI + rI), Math.floor(iI + TJ.g.ue), Math.floor(pI - rI), Math.floor(pI + rI)]
    }
    class li {
      constructor(II, JI, iI) {
        this.api = II, this.localPlayerId = JI, this.pickNext = iI, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(II) {
        const [JI, , iI] = II.cameraDirection, pI = Math.hypot(JI, iI);
        pI > .001 && (this.heading = [JI / pI, iI / pI])
      }
      tapped(II, JI, iI) {
        const pI = Ri(this.api, this.localPlayerId),
          {
            origin: rI,
            direction: mI
          } = this.api.getActionRay(),
          EI = [...rI],
          gI = [
            [EI, [EI[0] + mI[0] * pI, EI[1] + mI[1] * pI, EI[2] + mI[2] * pI]]
          ];
        null !== II && gI.push([EI, (0, Si.e)(II)]), this.tap = {
          lines: gI,
          next: JI,
          ms: iI
        }
      }
      filled(II, JI) {
        this.tap = null, this.turnFrom(II, JI), this.retry(JI)
      }
      arrived(II, JI) {
        const {
          tap: iI
        } = this;
        if (null === iI || JI - iI.ms > 1500) return null;
        const pI = (0, Si.e)(II);
        return (0, Si.i)(iI.next, II) || iI.lines.some((II => {
          let [JI, iI] = II;
          return function(II, JI, iI) {
            const pI = [iI[0] - JI[0], iI[1] - JI[1], iI[2] - JI[2]],
              rI = [II[0] - JI[0], II[1] - JI[1], II[2] - JI[2]],
              mI = pI[0] ** 2 + pI[1] ** 2 + pI[2] ** 2,
              EI = 0 === mI ? 0 : Math.min(1, Math.max(0, (rI[0] * pI[0] + rI[1] * pI[1] + rI[2] * pI[2]) / mI));
            return Math.hypot(rI[0] - pI[0] * EI, rI[1] - pI[1] * EI, rI[2] - pI[2] * EI)
          }(pI, JI, iI) <= .9
        })) ? (this.tap = null, this.turnFrom(II, JI), iI.ms) : null
      }
      turnFrom(II, JI) {
        this.pending = {
          from: II,
          ms: JI,
          turnMs: Math.max(50, Math.min(250, JI - this.lastFillMs))
        }, this.lastFillMs = JI
      }
      retry(II) {
        const {
          pending: JI
        } = this;
        if (null === JI) return;
        if (II - JI.ms > 1500) return void(this.pending = null);
        const iI = this.pickNext((0, Si.e)(JI.from), (II => (0, Si.i)(II, JI.from)));
        if (null === iI) return;
        this.pending = null;
        const {
          turning: pI
        } = this;
        if (null !== pI && II < pI.endMs && (0, Si.i)(pI.to, iI)) return;
        const rI = this.api.getActionRay().origin,
          mI = [iI[0] + .5 - rI[0], iI[1] + .5 - rI[1], iI[2] + .5 - rI[2]],
          EI = Math.hypot(mI[0], mI[2]);
        if (EI < .3) {
          const II = Math.max(EI, .001);
          mI[0] = this.heading[0] * II, mI[2] = this.heading[1] * II
        }
        this.api.turnCamera(mI, JI.turnMs), this.turning = {
          to: iI,
          endMs: II + JI.turnMs
        }
      }
    }
    class vi {
      constructor(II, JI, iI, pI) {
        this.api = II, this.localPlayerId = JI, this.juice = iI, this.tracker = pI, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new dJ(II), this.meshes = new aJ.j(II), this.outline = new Oi(II), this.nextCell = new Qi(II, JI, this.foreseen), this.turn = new li(II, JI, ((II, JI) => this.nextCell.pickFrom(II, JI)))
      }
      jx(II) {
        const JI = "active" === II[0] ? `${II[1]}|${II[3]}|${II[4]}|${II[5]}|${II[6]}` : "";
        if ("active" !== II[0]) "built" === II[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , iI, pI, rI, mI] = II;
          JI !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = iI) : iI === this.layerY ? this.burstUnlisted(pI) : iI > this.layerY && this.finishLayer(iI), this.layerY = iI, this.layerCells.has(iI) || this.layerCells.set(iI, pI.filter(zi)), this.ghostCells = pI, this.palette = rI, this.occupiedCells = mI
        }
        JI !== this.blueprint && (this.tracker.show("active" === II[0] && II[2] ? {
          id: II[1],
          y: II[4]
        } : null), this.blueprint = JI, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((II => this.api.blockNameToBlockId(II))), this.chunkWatch.watch([...this.ghostCells.filter(zi), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(II) {
        this.burstUnlisted([]), II > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = II)
      }
      Tx() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const II = performance.now();
        let JI = !1;
        for (const [pI, rI] of this.foreseen) {
          var iI;
          if (II - rI > 1e3) this.foreseen.delete(pI), JI = !0, (null === (iI = this.lastFilled) || void 0 === iI ? void 0 : iI.join()) === pI && (this.lastFilled = this.lastSeenFilled)
        }(JI || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(II) {
        const JI = new Set;
        for (let rI = 0; rI < II.length; rI += 4) JI.add(`${II[rI]},${II[rI+1]},${II[rI+2]}`);
        const iI = [],
          {
            ghostCells: pI
          } = this;
        for (let rI = 0; rI < pI.length; rI += 4) {
          const II = `${pI[rI]},${pI[rI+1]},${pI[rI+2]}`;
          !JI.has(II) && this.open.delete(II) && iI.push(this.filledCell(rI))
        }
        this.burst(iI)
      }
      refresh() {
        const {
          ghostCells: II,
          palette: JI,
          occupiedCells: iI
        } = this, pI = new aJ.i, rI = new Set, mI = [], EI = [];
        let gI = 0;
        for (let wI = 0; wI < II.length; wI += 4) {
          const [iI, MI, uI, xI] = [II[wI], II[wI + 1], II[wI + 2], II[wI + 3]], kI = this.api.getBlockId(iI, MI, uI), eI = `${iI},${MI},${uI}`, PI = oJ(this.blockIds[xI], kI);
          !PI && fJ(kI) ? pI.add(iI, MI, uI, tJ(JI[xI]), aJ.e, (0, SJ.f)(JI[xI])) : PI ? this.open.has(eI) && mI.push(this.filledCell(wI)) : pI.add(iI, MI, uI, aJ.d, aJ.c), PI || gI++, !PI && this.api.isBlockInLoadedChunk(iI, MI, uI) && (rI.add(eI), EI.push(iI, MI, uI, fJ(kI) ? 0 : 1))
        }
        this.open = rI, this.nextCell.setCells(EI), this.tracker.update(this.layerY, this.topLayerY, gI);
        for (let wI = 0; wI < iI.length; wI += 3) {
          const [II, JI, rI] = [iI[wI], iI[wI + 1], iI[wI + 2]];
          fJ(this.api.getBlockId(II, JI, rI)) || pI.add(II, JI, rI, aJ.d, aJ.c)
        }
        this.meshes.show(pI.toArray()), this.burst(mI), this.showNext(), this.turn.retry(performance.now())
      }
      burst(II) {
        const JI = performance.now(),
          iI = [];
        for (const [rI, mI, EI] of II) {
          const II = [rI, mI, EI];
          this.lastSeenFilled = II, this.foreseen.delete(II.join()) || iI.push(II)
        }
        const pI = this.isHolding(JI);
        for (const rI of iI) {
          if (this.lastFilled = rI, pI && this.pressFilled) {
            this.turn.filled(rI, JI);
            continue
          }
          const II = this.turn.arrived(rI, JI);
          if (null !== II) {
            this.pressFilled = pI;
            for (const [JI, iI] of this.foreseen) iI <= II && this.foreseen.delete(JI)
          }
        }
        this.juice.filled(II)
      }
      showNext() {
        var II;
        this.outline.show(null !== (II = this.aimed) && void 0 !== II ? II : this.nextCell.Le(this.lastFilled))
      }
      afterRender(II) {
        var JI;
        this.turn.look(II);
        const iI = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === iI ? null : iI.position), this.outline.show(null !== (JI = this.aimed) && void 0 !== JI ? JI : this.nextCell.get())
      }
      isHolding(II) {
        return null !== this.altMs && II - this.altMs <= 500
      }
      attemptAltAction(II) {
        const JI = performance.now();
        if (this.isHolding(JI) || (this.pressFilled = !1), this.altMs = JI, this.pressFilled) return "preventPlacement";
        const iI = this.findAimed(II);
        if (null !== iI) return this.foreseen.set(iI.join(), JI), this.lastFilled = iI, this.aimed = null, this.showNext(), this.turn.filled(iI, JI), this.pressFilled = !0, "preventPlacement";
        {
          const iI = this.nextCell.get();
          null !== iI && this.turn.tapped(II, iI, JI)
        }
      }
      holdPressOnEntity() {
        const II = performance.now();
        this.pressFilled && this.isHolding(II) && (this.altMs = II)
      }
      findAimed(II) {
        return function(II, JI, iI, pI, rI, mI, EI) {
          const gI = II.eT(JI),
            wI = null === gI || null === II.blockNameToBlockId(gI.name, !0) ? null : gI.name,
            MI = II.getPositionView(JI),
            {
              origin: uI,
              direction: xI
            } = II.getActionRay(),
            kI = si(pI, {
              from: uI,
              dir: xI,
              reach: Ri(II, JI),
              solid: iI
            }, (JI => {
              const iI = [pI[JI], pI[JI + 1], pI[JI + 2]];
              return !oJ(rI[pI[JI + 3]], II.getBlockId(...iI)) && !EI.has(iI.join()) && II.isBlockInLoadedChunk(...iI) && !Yi(iI, MI)
            }), (II => null === wI || wI === sJ(rI[pI[II + 3]])), (II => null !== mI && pI[II] === mI[0] && pI[II + 1] === mI[1] && pI[II + 2] === mI[2]));
          return -1 === kI ? null : [pI[kI], pI[kI + 1], pI[kI + 2]]
        }(this.api, this.localPlayerId, II, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(II) {
        const {
          ghostCells: JI
        } = this, [iI, pI, rI] = tJ(this.palette[JI[II + 3]]);
        return [JI[II], JI[II + 1], JI[II + 2], iI, pI, rI]
      }
    }

    function zi(II, JI) {
      return JI % 4 !== 3
    }
    class Bi {
      constructor(II) {
        this.api = II, this.sent = !1
      }
      Tx() {
        this.sent || gI.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Ip = iI(4034),
      Jp = iI(66752);

    function ip(II, JI, iI) {
      const pI = [255 * II, 255 * JI, 255 * iI],
        [rI, mI, EI] = pI.map((II => II + .4 * (255 - II)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / Jp.b,
        maxLifeTime: .55 / Jp.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * Jp.b * Jp.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...pI, 1],
          maxColor: [rI, mI, EI, 1]
        }, {
          timeFraction: 1,
          minColor: [...pI, 0],
          maxColor: [rI, mI, EI, 0]
        }],
        blendMode: Ip.f.Standard
      }
    }
    const pp = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / Jp.b,
      maxLifeTime: .9 / Jp.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * Jp.b * Jp.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Ip.f.OneOne
    };
    class rp {
      constructor(II, JI) {
        this.api = II, this.localPlayerId = JI, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(II) {
        if (this.api.particlesEnabled())
          for (const [JI, iI, pI, rI, mI, EI] of II.slice(0, 3)) {
            const II = `${rI},${mI},${EI}`;
            let gI = this.chips.get(II);
            void 0 === gI && (gI = this.api.createParticles(ip(rI, mI, EI), {
              pos: [JI + .5, iI + .5, pI + .5]
            }), this.chips.set(II, gI));
            for (let JI = 0; JI < 8; JI++) this.setPoint(JI, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            gI.emitPoints([JI + .5, iI + .5, pI + .5], this.points, 8)
          }
      }
      layerDone(II) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const JI = II.length / 3;
        if (0 === JI || !this.api.particlesEnabled()) return;
        const iI = Math.min(JI, 48),
          [pI, rI, mI] = [II[0] + .5, II[1] + 1, II[2] + .5];
        let EI = 0;
        for (let gI = 0; gI < iI; gI++) {
          const wI = 3 * Math.floor(gI * JI / iI);
          for (let JI = 0; JI < 2; JI++) this.setPoint(EI++, II[wI] + Math.random() - pI, II[wI + 1] + 1 - rI, II[wI + 2] + Math.random() - mI, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(pp, {
          pos: [pI, rI, mI]
        }), this.sparkles.emitPoints([pI, rI, mI], this.points, EI)
      }
      dispose() {
        var II;
        for (const JI of this.chips.values()) JI.stop();
        this.chips.clear(), null === (II = this.sparkles) || void 0 === II || II.stop(), this.sparkles = null
      }
      setPoint(II, JI, iI, pI, rI) {
        const mI = 4 * II;
        this.points[mI] = JI, this.points[mI + 1] = iI, this.points[mI + 2] = pI, this.points[mI + 3] = rI
      }
    }
    const mp = "SpecialAction1",
      Ep = "KeyY",
      gp = "KeyX";

    function wp(II) {
      let {
        placement: JI
      } = II;
      const iI = (0, wI.h)(UJ, JI.getView()),
        {
          t: pI
        } = (0, uI.D)(),
        {
          isTouchScreen: rI
        } = (0, gI.o)(["isTouchScreen"]),
        EI = (0, mI.useContext)(KI),
        xI = null !== iI,
        PI = xI && !iI.blocked && !iI.waiting;
      if ((0, qI.d)((II => xI && !II.repeat && !(0, hI.isTypingInInput)() && !(0, eI.v)() && !rI), (II => {
          const iI = function(II, JI, iI) {
            if (II === gp) return JI.stop;
            if (II === Ep) return iI ? JI.build : xp;
            return MI.B[mp].includes(II) ? JI.rotate : null
          }(II.code, JI, PI);
          null !== iI && (II.stopPropagation(), iI())
        })), !xI) return null;
      let LI = rI ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return iI.blocked ? LI = "plotsGame:placementOffPlot" : iI.toClear > 0 ? LI = "plotsGame:placementClear" : "placeSpot" !== EI.hint && "placeBuild" !== EI.hint || (LI = null), (0, jI.jsx)(DI.f, {
        placement: "bottom",
        children: (0, jI.jsxs)("div", {
          ref: EI.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, jI.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: pI(FI(iI.id).displayName.translationKey)
          }), null !== LI && (0, jI.jsx)("div", {
            className: kI()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: iI.refusals > 0
            }),
            children: pI(LI)
          }, iI.refusals), (0, jI.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, jI.jsxs)(ei.g, {
              onClick: JI.rotate,
              children: [(0, jI.jsx)(Mp, {
                noaAction: mp
              }), pI("plotsGame:placementRotate")]
            }), (0, jI.jsxs)(ei.Q, {
              onClick: JI.stop,
              children: [(0, jI.jsx)(Mp, {
                keyCode: gp
              }), pI("general:cancel")]
            }), (0, jI.jsx)("span", {
              ref: EI.buildRef,
              className: kI()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === EI.hint && PI && rI
              }),
              children: (0, jI.jsxs)(ei.p, {
                disabled: !PI,
                onClick: JI.build,
                children: [(0, jI.jsx)(Mp, {
                  keyCode: Ep
                }), pI("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Mp(II) {
      return (0, jI.jsx)(HI.d, {
        className: "PlotsPlacementKey",
        ...II
      })
    }

    function xp() {}
    var kp = iI(4325),
      ep = iI(42503),
      Pp = iI(2734),
      Dp = iI(1622);
    const Lp = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Xp(II) {
      let {
        hud: JI
      } = II;
      const iI = (0, wI.h)(JJ, JI.getPlot()),
        [pI, rI] = (0, mI.useState)(null),
        EI = (0, ep.B)(pI);
      if ("none" === iI[0]) return null;
      const [, gI, MI, uI, xI, eI] = iI;
      return (0, jI.jsx)("div", {
        className: kI()("PlotsPlotBannerContainer", {
          Below: EI
        }),
        children: (0, jI.jsx)(Hp, {
          plotX: gI,
          plotZ: MI,
          ownerName: uI,
          ownerId: xI,
          relation: eI,
          plaqueRef: rI
        }, `${gI},${MI}`)
      })
    }

    function Hp(II) {
      var JI, iI;
      let {
        plotX: pI,
        plotZ: rI,
        ownerName: mI,
        ownerId: EI,
        relation: gI,
        plaqueRef: wI
      } = II;
      const {
        t: MI
      } = (0, uI.D)(), xI = (0, Pp.n)("hiddenPlayerNames"), eI = (0, Pp.n)("players"), PI = null === EI ? null : null !== (JI = null === (iI = eI.byId[EI]) || void 0 === iI ? void 0 : iI.cosmetics) && void 0 !== JI ? JI : null, DI = MI("plotsGame:plotBannerCoords", {
        x: pI,
        z: rI
      }), XI = "own" === gI || null !== mI;
      return (0, jI.jsxs)("div", {
        ref: wI,
        className: kI()("PlotsPlotBanner", {
          Own: "own" === gI,
          Shared: "shared" === gI
        }),
        role: "status",
        children: [(0, jI.jsxs)("span", {
          className: kI()("PlotsPlotBannerSeal", {
            Face: null !== PI
          }),
          children: [null !== PI && (0, jI.jsx)(kp.b, {
            cosmetics: PI
          }), null === PI && (0, jI.jsx)(LI.d, {
            name: Lp[gI]
          })]
        }), (0, jI.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, jI.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === gI && MI("plotsGame:plotBannerYours"), "own" !== gI && null !== mI && MI("plotsGame:plotBannerOwner", {
              name: (0, Dp.d)(mI, xI)
            }), !XI && DI]
          }), XI && (0, jI.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [DI, "shared" === gI && (0, jI.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: MI("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const qp = function(II, JI, iI, pI) {
      let {
        localPlayerId: rI
      } = pI;
      const gI = new rJ;
      let wI = null,
        MI = null,
        uI = null,
        xI = null,
        kI = null,
        eI = null;
      const PI = [];
      return {
        onCreate: II => {
          wI = new rp(II, rI);
          const JI = new IJ;
          MI = new vi(II, rI, wI, JI), uI = new vJ(II, rI), xI = new GI(II, uI), kI = new ki(II, rI, MI.nextCell), eI = new Bi(II), PI.push((0, EI.S)((0, mI.createElement)(Mi, {
            hud: gI,
            guide: kI,
            tracker: JI,
            placement: uI
          }, (0, mI.createElement)(Xp, {
            hud: gI
          }), (0, mI.createElement)(fI, {
            journal: xI
          }), (0, mI.createElement)(ri, {
            placement: uI
          }), (0, mI.createElement)(wp, {
            placement: uI
          })), {
            content: (0, mI.createElement)(fi, {
              journal: xI,
              hud: gI,
              guide: kI
            })
          }))
        },
        Tx: () => {
          eI.Tx(), MI.Tx(), uI.Tx(), xI.Tx()
        },
        onPlayerAttemptAltAction: (II, JI, iI, pI, rI, mI) => {
          if (null !== mI) return void MI.holdPressOnEntity();
          const EI = void 0 === JI ? null : [JI, iI, pI];
          return MI.attemptAltAction(EI)
        },
        onPlayerClickUp: () => {
          MI.endPress()
        },
        onAfterRender: (II, JI) => {
          uI.afterRender(JI), MI.afterRender(JI), kI.afterRender(JI)
        },
        onClose: () => {
          for (const II of PI) II();
          wI.dispose(), MI.dispose(), uI.dispose(), wI = null, MI = null, uI = null, xI = null, kI = null, eI = null
        },
        onReceivedMessageFromServer: (II, JI) => {
          if ("plotsPlot" === II) gI.receivePlot(JI);
          else if ("plotsBlueprint" === II) {
            const II = JI;
            MI.jx(II), uI.jx(II)
          } else "plotsJournal" === II ? xI.jx(JI) : "plotsJournalOpen" === II ? xI.openFromServer(JI) : "plotsPreviewEnd" === II ? uI.endFromServer() : "plotsGuide" === II ? gI.receiveGuide(JI) : "plotsGuideDone" === II && gI.receiveGuideDone()
        }
      }
    }
  },
  66752: (II, JI, iI) => {
    iI.d(JI, {
      b: () => pI,
      e: () => mI
    });
    const pI = 1 / .6,
      rI = {
        kind: "smokePuff"
      };
    class mI {
      constructor(II, JI, iI) {
        this.style = II, this.capacity = JI, this.half = iI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, JI, iI) {
        var pI;
        let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iI === this.lastFrame) return !1;
        if (this.lastFrame = iI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const mI = null !== (pI = this.particles) && void 0 !== pI ? pI : this.make(II, JI, iI);
        return mI && (mI.moveTo(JI, this.half), mI.emit(rI)), !0
      }
      make(II, JI, iI) {
        if (iI - this.failedFrame < this.retryFrames && iI >= this.failedFrame) return null;
        const mI = II.createParticles(function(II, JI) {
          var iI;
          const [
            [mI, EI, gI],
            [wI, MI, uI]
          ] = II.colours, [xI, kI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, eI = {
            minColor: [mI, EI, gI, xI],
            maxColor: [wI, MI, uI, kI]
          }, PI = [{
            timeFraction: 0,
            ...eI
          }];
          return II.hold && PI.push({
            timeFraction: II.hold,
            ...eI
          }), PI.push({
            timeFraction: 1,
            minColor: [mI, EI, gI, 0],
            maxColor: [wI, MI, uI, 0]
          }), {
            texture: null !== (iI = II.texture) && void 0 !== iI ? iI : II.soft ? rI : "square_particle",
            capacity: JI,
            minLifeTime: II.life[0] / pI,
            maxLifeTime: II.life[1] / pI,
            minEmitPower: II.power[0] * pI,
            maxEmitPower: II.power[1] * pI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * pI * pI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: PI,
            blendMode: II.blendMode
          }
        }(this.style, this.capacity), {
          pos: JI,
          half: this.half
        });
        return mI.isLive() ? (this.retryFrames = 0, this.particles = mI, mI) : (mI.dispose(), this.failedFrame = iI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42927: (II, JI, iI) => {
    iI.d(JI, {
      e: () => EI,
      h: () => gI,
      j: () => wI
    });
    const pI = new Map,
      rI = [];

    function mI() {
      for (const II of rI) II()
    }

    function EI(II) {
      var JI;
      return pI.set(II, (null !== (JI = pI.get(II)) && void 0 !== JI ? JI : 0) + 1), mI(), () => {
        const JI = pI.get(II) - 1;
        0 === JI ? pI.delete(II) : pI.set(II, JI), mI()
      }
    }

    function gI() {
      return [...pI.keys()]
    }

    function wI(II) {
      rI.push(II)
    }
  },
  38581: (II, JI, iI) => {
    iI.d(JI, {
      A: () => oI,
      E: () => fI,
      F: () => GI,
      G: () => sI,
      b: () => wI,
      c: () => NI,
      g: () => gI,
      j: () => WI,
      k: () => CI,
      n: () => KI,
      o: () => bI,
      q: () => VI,
      t: () => nI,
      x: () => jI
    });
    var pI = iI(32);
    const rI = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      mI = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      EI = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gI = mI.filter((II => "docsButton" !== II)),
      wI = EI.filter((II => "aiHelperButton" !== II)),
      MI = "codeEditorTutorials",
      uI = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      xI = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let kI = null,
      eI = null;
    const PI = new Set,
      DI = new Set;
    let LI = null;
    const XI = new Set,
      HI = new Set;

    function qI() {
      HI.forEach((II => {
        II()
      }))
    }

    function hI() {
      if (!kI) {
        const II = pI.g.getItem(MI);
        kI = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof II && null !== II ? II : {}
        }
      }
      return kI
    }

    function ZI(II) {
      const JI = hI();
      JI[II] || (kI = {
        ...JI,
        [II]: !0
      }, pI.g.setItem(MI, kI))
    }

    function KI(II) {
      return "docsOverview" === II ? mI : "aiHelperOverview" === II ? EI : eI ? rI[eI] : []
    }

    function yI(II) {
      return ("worldCodeButton" !== II || !hI().worldCodeIntroShown) && !XI.has(II)
    }

    function cI(II) {
      var JI;
      return (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II ? LI.stepsDone : PI
    }

    function nI(II, JI) {
      if (! function(II) {
          return LI ? LI.name === II : "welcome" === II
        }(II) || !yI(JI) || cI(II).has(JI)) return !1;
      if (LI) return !0;
      const iI = uI[JI];
      return iI ? !hI()[iI] || DI.has(JI) : !hI()[xI[II]]
    }

    function CI(II) {
      var JI;
      return null !== (JI = KI(II).find((JI => nI(II, JI)))) && void 0 !== JI ? JI : null
    }

    function FI(II) {
      var JI;
      ZI(xI[II]), (null === (JI = LI) || void 0 === JI ? void 0 : JI.name) === II && (LI = null)
    }

    function NI(II) {
      const JI = (LI ? [LI.name] : ["welcome", "docsOverview"]).find((JI => CI(JI) === II));
      if (!JI) return;
      cI(JI).add(II);
      const iI = uI[II];
      iI && (ZI(iI), LI || DI.add(II)), null === CI(JI) && FI(JI), qI()
    }

    function AI(II, JI) {
      const iI = KI(II),
        pI = cI(II);
      for (let rI = iI.indexOf(JI) - 1; rI >= 0; rI--)
        if (pI.has(iI[rI]) && yI(iI[rI])) return iI[rI];
      return null
    }

    function VI(II, JI) {
      return null !== AI(II, JI)
    }

    function bI(II, JI) {
      const iI = AI(II, JI);
      iI && (cI(II).delete(iI), qI())
    }

    function WI(II) {
      FI(II), "welcome" === II && KI("welcome").forEach((II => {
        const JI = uI[II];
        JI && ZI(JI)
      })), qI()
    }

    function GI(II) {
      LI = {
        name: II,
        stepsDone: new Set
      }, qI()
    }

    function jI() {
      (LI || 0 !== PI.size || 0 !== DI.size) && (LI = null, PI.clear(), DI.clear(), qI())
    }

    function oI(II, JI) {
      const iI = JI ? II : eI === II ? null : eI;
      iI !== eI && (eI = iI, qI())
    }

    function fI(II, JI) {
      XI.has(II) === JI && (JI ? XI.delete(II) : XI.add(II), qI())
    }

    function sI(II) {
      return HI.add(II), () => {
        HI.delete(II)
      }
    }
  },
  67298: (II, JI, iI) => {
    iI.d(JI, {
      b: () => EI,
      f: () => xI
    });
    var pI = iI(12989),
      rI = iI(13014),
      mI = iI(13038);
    const EI = [0, 0, 0, 1, 1, 1],
      gI = (0, rI.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      wI = (0, rI.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      MI = (0, rI.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      uI = [0, 1, 2, 3].map((II => (0, rI.b)((0, rI.l)([
        [3, 2, 0, 5, 7, 3]
      ], II))));

    function xI(II) {
      const {
        gL: JI,
        model: iI,
        blockModel: rI,
        meta: xI
      } = pI.e[II];
      return void 0 !== JI ? JI : "CentreCross" === iI ? gI : null !== rI && void 0 !== rI && rI.startsWith("torch") ? xI.halfblockPlacement === mI.e.side ? uI[xI.rot - 1] : xI.halfblockPlacement === mI.e.top ? MI : wI : EI
    }
  },
  42691: (II, JI, iI) => {
    function pI(II, JI) {
      return null === II || null === JI ? II === JI : II[0] === JI[0] && II[1] === JI[1] && II[2] === JI[2]
    }

    function rI(II) {
      return [II[0] + .5, II[1] + .5, II[2] + .5]
    }
    iI.d(JI, {
      e: () => rI,
      i: () => pI
    })
  },
  42755: (II, JI, iI) => {
    function pI(II) {
      return II.includes("Leaf Bed")
    }

    function rI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !pI(II)
    }

    function mI(II) {
      return II.includes(" Strongbed")
    }

    function EI(II) {
      return pI(II) || rI(II) || mI(II)
    }
    iI.d(JI, {
      e: () => EI,
      g: () => pI,
      i: () => mI,
      k: () => rI
    })
  },
  42747: (II, JI, iI) => {
    iI.d(JI, {
      b: () => gI
    });
    var pI = iI(42755),
      rI = iI(12989);
    let mI = null;

    function EI() {
      if (null !== mI) return mI;
      const II = [],
        JI = [],
        iI = [],
        EI = [];
      for (const mI of Object.keys(rI.i))(0, pI.g)(mI) ? II.push(mI) : (0, pI.k)(mI) && JI.push(mI), (0, pI.i)(mI) && iI.push(mI), (mI.includes(" Bed Head") || mI.includes(" Strongbed Head")) && EI.push(mI);
      return mI = {
        leafBeds: II,
        woolBeds: JI,
        strongBeds: iI,
        beds: [...II, ...JI, ...iI],
        bedHeads: EI
      }, mI
    }
    const gI = {
      get leafBeds() {
        return EI().leafBeds
      },
      get woolBeds() {
        return EI().woolBeds
      },
      get strongBeds() {
        return EI().strongBeds
      },
      get beds() {
        return EI().beds
      },
      get bedHeads() {
        return EI().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  67230: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);