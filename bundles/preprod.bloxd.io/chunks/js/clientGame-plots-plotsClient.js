export const id = 29;
export const ids = [29];
export const modules = {
  37178: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => XT,
      e: () => fT,
      f: () => kT,
      i: () => BT
    });
    var dT = NT(1318),
      yT = NT.n(dT),
      rT = NT(78),
      xT = NT(93),
      YT = NT(1741),
      GT = NT(1828),
      oT = NT(1734),
      VT = NT(1520),
      hT = NT(1414),
      mT = NT(37185),
      WT = NT(1513);

    function BT(TT) {
      const [wT, NT] = (0, rT.useState)((() => (0, mT.m)(TT)));
      return (0, rT.useEffect)((() => (NT((0, mT.m)(TT)), (0, mT.F)((() => {
        NT((0, mT.m)(TT))
      })))), [TT]), wT
    }

    function FT(TT, wT) {
      "function" === typeof TT ? TT(wT) : TT && (TT.current = wT)
    }

    function RT(TT) {
      let {
        tutorial: wT,
        step: NT,
        enabled: dT = !0
      } = TT;
      const yT = BT(wT);
      return dT && yT === NT
    }

    function ST(TT, wT) {
      const NT = (0, mT.o)(TT),
        dT = NT.indexOf(wT);
      return !NT.slice(dT + 1).some((wT => (0, mT.w)(TT, wT)))
    }

    function AT(TT, wT, NT, dT) {
      let {
        tutorial: yT,
        step: rT,
        waitForClick: xT = !1,
        onPrevious: YT
      } = TT;
      const GT = wT && (0, mT.s)(yT, rT),
        oT = wT && !ST(yT, rT),
        hT = xT ? dT : NT;
      let WT = null;
      GT ? WT = () => {
        null === YT || void 0 === YT || YT(), (0, mT.r)(yT, rT)
      } : oT && (WT = () => {
        (0, mT.k)(yT)
      }), (0, VT.m)("popup", null !== hT && void 0 !== hT ? hT : NT, WT, wT && null !== hT, null, GT ? void 0 : "controller:menusSkipTutorial")
    }

    function DT(TT) {
      let {
        tutorial: wT,
        step: NT,
        text: dT,
        waitForClick: yT = !1,
        onPrevious: rT
      } = TT;
      const {
        t: xT
      } = (0, hT.G)(), YT = ST(wT, NT);
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, WT.jsx)("div", {
          className: "TutorialStepText",
          children: dT
        }), (0, WT.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, mT.s)(wT, NT) && (0, WT.jsx)(GT.j, {
            className: "TutorialStepButton",
            onClick: () => {
              null === rT || void 0 === rT || rT(), (0, mT.r)(wT, NT)
            },
            children: xT("tutorial:back")
          }), !yT && (0, WT.jsx)(GT.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, mT.f)(NT)
            },
            padDefaultFocus: !0,
            children: xT(YT ? "tutorial:done" : "tutorial:next")
          }), !YT && (0, WT.jsx)(GT.j, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, mT.k)(wT)
            },
            children: xT("tutorial:skip")
          })]
        })]
      })
    }
    const MT = 6;

    function uT(TT) {
      let {
        rect: wT,
        margin: NT
      } = TT;
      const dT = Math.max(0, wT.top - NT),
        yT = wT.bottom + NT,
        rT = Math.max(0, wT.left - NT),
        xT = wT.right + NT;
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dT
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: yT,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dT,
            left: 0,
            width: rT,
            height: yT - dT
          }
        }), (0, WT.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dT,
            left: xT,
            right: 0,
            height: yT - dT
          }
        })]
      })
    }

    function fT(TT) {
      let {
        target: wT,
        placement: NT,
        boxRef: dT,
        className: GT,
        spotlight: VT = !0,
        spotlightMargin: hT = MT,
        children: mT
      } = TT;
      const {
        getArrowProps: BT,
        getTooltipProps: FT,
        setTooltipRef: RT,
        setTriggerRef: ST,
        update: AT
      } = (0, YT.c)({
        placement: NT,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hT]
      });
      (0, rT.useLayoutEffect)((() => {
        ST(wT)
      }), [wT, ST]);
      const DT = function(TT, wT) {
        const [NT, dT] = (0, rT.useState)(null);
        return (0, rT.useEffect)((() => {
          if (!wT || !TT) return void dT(null);
          let NT = 0,
            yT = null;
          const rT = () => {
            const wT = TT.getBoundingClientRect();
            yT && wT.left === yT.left && wT.top === yT.top && wT.width === yT.width && wT.height === yT.height || (yT = wT, dT(wT)), NT = requestAnimationFrame(rT)
          };
          return rT(), () => {
            cancelAnimationFrame(NT)
          }
        }), [TT, wT]), NT
      }(wT, VT);
      (0, rT.useEffect)((() => {
        null === AT || void 0 === AT || AT()
      }), [DT, AT]), (0, rT.useEffect)((() => {
        if (VT || !wT || !AT) return;
        const TT = new ResizeObserver((() => {
          AT()
        }));
        return TT.observe(wT), wT.parentElement && TT.observe(wT.parentElement), () => {
          TT.disconnect()
        }
      }), [wT, VT, AT]), (0, rT.useEffect)((() => {
        VT && (null === wT || void 0 === wT || wT.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [wT, VT]);
      const fT = (0, rT.useCallback)((TT => {
        RT(TT), dT && (dT.current = TT)
      }), [RT, dT]);
      return (0, xT.createPortal)((0, WT.jsxs)(WT.Fragment, {
        children: [DT && (0, WT.jsx)(uT, {
          rect: DT,
          margin: hT
        }), (0, WT.jsxs)("div", {
          ref: fT,
          ...FT({
            className: yT()("tooltip-container SmallTextLight TutorialStep", GT)
          }),
          children: [mT, (0, WT.jsx)("div", {
            ...BT({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, oT.i)())
    }
    const kT = (0, rT.forwardRef)((function(TT, wT) {
      let {
        placement: NT = "right",
        children: dT,
        ...yT
      } = TT;
      const xT = RT(yT),
        YT = (0, rT.useRef)(null),
        GT = (0, rT.useRef)(null);
      AT(yT, xT, YT, GT);
      const [oT, VT] = (0, rT.useState)(null), hT = dT.ref, mT = (0, rT.useCallback)((TT => {
        GT.current = TT, VT(TT), FT(wT, TT), FT(hT, TT)
      }), [wT, hT]);
      return (0, WT.jsxs)(WT.Fragment, {
        children: [(0, rT.cloneElement)(dT, {
          ref: mT
        }), xT && (0, WT.jsx)(fT, {
          target: oT,
          placement: NT,
          boxRef: YT,
          children: (0, WT.jsx)(DT, {
            ...yT
          })
        })]
      })
    }));

    function XT(TT) {
      const wT = RT(TT),
        NT = (0, rT.useRef)(null);
      return AT(TT, wT, NT, null), wT ? (0, xT.createPortal)((0, WT.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, WT.jsx)("div", {
          ref: NT,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, WT.jsx)(DT, {
            ...TT
          })
        })
      }), (0, oT.i)()) : null
    }
  },
  64622: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => YT,
      d: () => GT,
      h: () => xT,
      l: () => oT,
      o: () => VT
    });
    var dT = NT(64625),
      yT = NT(64100);
    const rT = .35,
      xT = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      YT = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      GT = [.95, .2, .15];
    class oT {
      constructor() {
        this.groups = []
      }
      add(TT, wT, NT, yT, rT) {
        let xT = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : dT.b;
        for (const dT of this.groups)
          if (mT(dT, yT, rT)) return dT.cells.push(TT, wT, NT), void dT.boxes.push(xT);
        this.groups.push({
          rgb: yT,
          look: rT,
          cells: [TT, wT, NT],
          boxes: [xT]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class VT {
      constructor(TT) {
        this.api = TT, this.shown = []
      }
      show(TT) {
        const wT = [];
        for (const NT of TT) {
          const TT = this.shown.findIndex((TT => {
            let {
              group: wT
            } = TT;
            return mT(wT, NT.rgb, NT.look) && WT(wT, NT)
          })); - 1 === TT ? wT.push(this.build(NT)) : (wT.push(this.shown[TT]), this.shown.splice(TT, 1))
        }
        this.dispose(), this.shown = wT
      }
      dispose() {
        for (const {
            meshes: TT
          }
          of this.shown)
          for (const wT of TT) this.api.disposeGameMesh(wT);
        this.shown = []
      }
      build(TT) {
        const {
          rgb: wT,
          look: NT,
          boxes: dT
        } = TT, xT = [wT[0] + (1 - wT[0]) * rT, wT[1] + (1 - wT[1]) * rT, wT[2] + (1 - wT[2]) * rT], YT = [this.buildMesh(TT.cells, wT, NT.alpha, ((TT, wT, yT, rT) => {
          hT(TT, wT, yT, dT[rT], NT.size, !1)
        })), this.buildMesh(TT.cells, xT, NT.alpha, ((TT, wT, yT, rT) => {
          hT(TT, wT, yT, dT[rT], NT.size, !0)
        }))];
        return NT.crossed && YT.push(this.buildMesh(TT.cells, wT, .9, ((TT, wT, dT) => {
          (0, yT.j)(TT, wT, dT, NT.size + .01, .12)
        }))), {
          group: TT,
          meshes: YT
        }
      }
      buildMesh(TT, wT, NT, dT) {
        const yT = [TT[0], TT[1], TT[2]],
          rT = [],
          xT = [];
        for (let YT = 0; YT < TT.length; YT += 3) dT(rT, xT, [TT[YT] - yT[0] + .5, TT[YT + 1] - yT[1] + .5, TT[YT + 2] - yT[2] + .5], YT / 3);
        return this.api.createGameMesh({
          positions: rT,
          indices: xT
        }, {
          rgb: [wT[0], wT[1], wT[2]],
          alpha: NT
        }, yT)
      }
    }

    function hT(TT, wT, NT, dT, rT, xT) {
      for (let YT = 0; YT < dT.length; YT += 6) {
        const GT = [0, 0, 0],
          oT = [0, 0, 0];
        for (let TT = 0; TT < 3; TT++) GT[TT] = NT[TT] + ((dT[YT + TT] + dT[YT + TT + 3]) / 2 - .5) * rT, oT[TT] = (dT[YT + TT + 3] - dT[YT + TT]) * rT;
        (0, yT.g)(TT, wT, GT, oT, xT)
      }
    }

    function mT(TT, wT, NT) {
      return TT.rgb[0] === wT[0] && TT.rgb[1] === wT[1] && TT.rgb[2] === wT[2] && TT.look === NT
    }

    function WT(TT, wT) {
      if (TT.cells.length !== wT.cells.length) return !1;
      for (let NT = 0; NT < TT.cells.length; NT++)
        if (TT.cells[NT] !== wT.cells[NT]) return !1;
      return TT.boxes.every(((TT, NT) => TT === wT.boxes[NT]))
    }
  },
  64628: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Fd
    });
    const dT = [0, 90, 180, 270],
      yT = "plotsBlueprintRequest";
    var rT = NT(78),
      xT = NT(4103),
      YT = NT(26),
      GT = NT(1826),
      oT = NT(2466),
      VT = NT(1414),
      hT = NT(1318),
      mT = NT.n(hT),
      WT = NT(2026),
      BT = NT(40890),
      FT = NT(40474),
      RT = NT(1763),
      ST = NT(2628),
      AT = NT(2454),
      DT = NT(5940),
      MT = NT(2230);

    function uT() {}
    const fT = (0, rT.createContext)({
      hint: null,
      journalRef: uT,
      placementCardRef: uT,
      buildRef: uT
    });
    var kT = NT(32);
    const XT = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      UT = {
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
      lT = ["small", "medium", "large"].flatMap((TT => XT.flat().filter((wT => UT[wT].tier === TT))));

    function bT(TT) {
      return UT[TT]
    }
    const gT = new Map(XT.flatMap((TT => TT.slice(1).map(((wT, NT) => [wT, TT[NT]])))));

    function eT(TT) {
      var wT;
      return null !== (wT = gT.get(TT)) && void 0 !== wT ? wT : null
    }
    const LT = {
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

    function ET(TT, wT) {
      const NT = new Set(TT),
        dT = function(TT) {
          const wT = new Set(TT);
          return new Set(lT.filter((TT => {
            const NT = eT(TT);
            return null === NT || wT.has(NT)
          })))
        }(NT);
      return lT.map((TT => {
        const yT = TT === wT;
        if (NT.has(TT)) return {
          id: TT,
          active: yT,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const rT = LT[TT],
          xT = void 0 === rT || rT.firstBuild && NT.size > 0 ? null : rT.key;
        return dT.has(TT) ? {
          id: TT,
          active: yT,
          note: xT,
          state: "open",
          unlockedBy: null
        } : {
          id: TT,
          active: yT,
          note: xT,
          state: "locked",
          unlockedBy: eT(TT)
        }
      }))
    }
    const iT = "plotsJournalChanged";
    class cT {
      constructor(TT, wT) {
        this.api = TT, this.placement = wT, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Kh(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = TT => {
          this.placement.start(TT), (0, xT.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(yT, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Qh(TT) {
        let [, wT, NT] = TT;
        this.pages = ET(wT, NT), kT.h.Xh(iT, this.pages, !0)
      }
      openFromServer(TT) {
        let [, wT] = TT;
        this.openRequested = wT, this.wm()
      }
      wm() {
        const TT = this.openRequested;
        null === TT || YT.b.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, WT.u)() || (0, MT.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = TT, (0, xT.F)()))
      }
      Kh(TT) {
        this.reported.has(TT) || (this.reported.add(TT), this.api.sendMessageToServer(yT, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: TT
        }))
      }
    }
    var KT = NT(1513);
    const jT = "KeyJ";

    function PT(TT) {
      let {
        journal: wT
      } = TT;
      const NT = (0, GT.j)(iT, wT.getPages()),
        {
          isTouchScreen: dT
        } = (0, YT.i)(["isTouchScreen"]),
        {
          t: yT
        } = (0, VT.G)(),
        oT = (0, rT.useContext)(fT),
        hT = null !== NT;
      return (0, rT.useEffect)((() => hT ? (0, BT.c)(jT) : void 0), [hT]), (0, DT.e)((TT => hT && TT.code === jT && !TT.repeat && !(0, MT.isTypingInInput)()), (TT => {
        (0, WT.Y)(TT, !0, xT.F)
      })), null === NT ? null : (0, KT.jsx)(FT.g, {
        placement: "topRight",
        children: (0, KT.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, KT.jsxs)("button", {
            ref: oT.journalRef,
            type: "button",
            className: mT()("PlotsJournalButton SmallTextBold", {
              Touch: dT
            }),
            onClick: xT.F,
            children: [(0, KT.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, KT.jsx)(ST.b, {
                itemName: "Book",
                amount: 0
              })
            }), yT("plotsGame:journalButton"), !dT && (0, KT.jsx)(AT.b, {
              className: "PlotsJournalButtonKey",
              keyCode: jT
            }), "openJournal" === oT.hint && (0, KT.jsx)(RT.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var qT = NT(12068);
    const zT = [0, 90, 180, 270],
      sT = /^(meta\|rot\d)\|([lrud]+)$/,
      aT = "nesw",
      pT = /^meta\|([nesw]*)\|?(Stacked)?$/,
      nT = function(TT) {
        const wT = new WeakMap;
        return (NT, dT) => {
          let yT = wT.get(NT);
          return void 0 === yT && (yT = TT(NT, dT), wT.set(NT, yT)), yT
        }
      }((TT => new vT(TT)));
    class vT {
      constructor(TT) {
        this.blockMetadata = TT, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const wT = new Set(Object.keys(TT).map((wT => TT[wT].id)));
        wT.add(0), this.maxBlockId = Math.max(...wT)
      }
      static
      for (TT) {
        return nT(TT)
      }
      getBlockIdMapping(TT, wT) {
        const NT = this.getBlockIdMappingKey(TT, wT);
        let dT = this.blockIdMappings.get(NT);
        return void 0 === dT && zT.includes(TT) && (dT = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, TT, wT), this.blockIdMappings.set(NT, dT)), dT
      }
      turnBlockId(TT, wT, NT) {
        return this.mapBlockId(this.blockMetadata[TT], wT, this.getRotationMapping(wT, NT), NT)
      }
      getBlockIdMappingKey(TT, wT) {
        return `r${TT}|m${Number(wT)}`
      }
      createBlockIdMapping(TT, wT, NT, dT) {
        const yT = new Uint16Array(wT + 1),
          rT = this.getRotationMapping(NT, dT);
        for (const xT in TT) {
          const wT = TT[xT];
          yT[wT.id] = this.mapBlockId(wT, NT, rT, dT)
        }
        return yT
      }
      getRotationMapping(TT, wT) {
        const NT = Math.round(TT / 90),
          dT = new Uint8Array(4);
        for (let yT = 0; yT < 4; yT++) dT[yT] = (4 + yT - NT) % 4;
        if (wT) {
          let TT = dT[0];
          dT[0] = dT[1], dT[1] = TT, TT = dT[2], dT[2] = dT[3], dT[3] = TT
        }
        return dT
      }
      mapBlockId(TT, wT, NT, dT) {
        var yT;
        const {
          blockMetadata: rT
        } = this, xT = Math.round(wT / 90), {
          id: YT,
          meta: GT
        } = TT, {
          rot: oT,
          rootName: VT,
          metaStr: hT
        } = GT;
        let mT;
        const [, WT, BT] = null !== (yT = pT.exec(hT)) && void 0 !== yT ? yT : [];
        if (void 0 !== WT) {
          var FT, RT;
          mT = null !== (FT = null === (RT = rT[`${VT}|meta|${[aT.split("").filter(((TT,wT)=>WT.split("").some((TT=>{const NT=aT.indexOf(TT);return((dT?3-NT:NT)+xT)%4===wT})))).join(""),BT].filter(Boolean).join("|")}`]) || void 0 === RT ? void 0 : RT.id) && void 0 !== FT ? FT : YT
        } else if (null === oT) mT = YT;
        else {
          var ST, AT, DT;
          const TT = NT[oT - 1] + 1;
          let wT = hT.replace(`rot${oT}`, `rot${TT}`);
          dT && GT.stairsCorner && (wT = wT.replace(/(Left|Right)$/, (TT => "Left" === TT ? "Right" : "Left"))), dT && "Chest" === VT && (wT = wT.replace(/\|(left|right)$/, ((TT, wT) => "left" === wT ? "|right" : "|left"))), dT && "door" === (null === (ST = rT[VT]) || void 0 === ST ? void 0 : ST.model) && (wT = wT.endsWith("|right") ? wT.slice(0, -6) : `${wT}|right`);
          const yT = sT.exec(wT);
          if (dT && null !== yT) {
            const TT = "lrud".split("").filter((TT => yT[2].includes("l" === TT ? "r" : "r" === TT ? "l" : TT)));
            wT = `${yT[1]}|${TT.join("")}`
          }
          const xT = `${VT}|${wT}`;
          if (mT = null !== (AT = null === (DT = rT[xT]) || void 0 === DT ? void 0 : DT.id) && void 0 !== AT ? AT : null, null === mT) {
            const TT = rT[VT];
            mT = TT.rootMetaDesc === xT ? TT.id : YT
          }
        }
        return mT
      }
    }

    function JT(TT, wT, NT) {
      let {
        xRotationMappedOrigin: dT,
        shouldSwapXZ: yT
      } = NT;
      const rT = yT ? wT : TT;
      return null === dT ? rT : dT - rT
    }

    function OT(TT, wT, NT) {
      let {
        zRotationMappedOrigin: dT,
        shouldSwapXZ: yT
      } = NT;
      const rT = yT ? TT : wT;
      return null === dT ? rT : dT - rT
    }
    const CT = {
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
      ZT = new Map;

    function IT(TT, wT) {
      const NT = `${TT}|${wT}`;
      let dT = ZT.get(NT);
      if (void 0 === dT) {
        const {
          size: yT,
          palette: rT,
          layers: xT
        } = CT[TT], YT = 90 === wT || 270 === wT, [GT, oT] = YT ? [yT[2], yT[0]] : [yT[0], yT[2]], VT = function(TT, wT, NT) {
          let dT = null,
            yT = null,
            rT = !1;
          switch (TT) {
            case 0:
              break;
            case 90:
              dT = wT - 1, rT = !0;
              break;
            case 180:
              dT = wT - 1, yT = NT - 1;
              break;
            case 270:
              yT = NT - 1, rT = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${TT}`)
          }
          return {
            xRotationMappedOrigin: dT,
            zRotationMappedOrigin: yT,
            shouldSwapXZ: rT
          }
        }(wT, GT, oT), hT = vT.for(qT.i), mT = rT.map((TT => (0, qT.f)(hT.turnBlockId((0, qT.j)(TT), wT, !1)))), WT = [];
        xT.forEach(((TT, wT) => {
          TT.split(" ").forEach(((TT, NT) => {
            for (let dT = 0; dT < TT.length; dT++)
              if ("." !== TT[dT]) {
                const yT = [JT(dT, NT, VT), wT, OT(dT, NT, VT)];
                WT.push({
                  offset: yT,
                  block: mT[TT.charCodeAt(dT) - "a".charCodeAt(0)]
                })
              }
          }))
        })), dT = {
          size: [GT, yT[1], oT],
          cells: WT
        }, ZT.set(NT, dT)
      }
      return dT
    }
    const tT = "plotsBuildProgressChanged",
      QT = new Map;

    function HT(TT, wT, NT) {
      let dT = 0,
        yT = 0;
      return function(TT) {
        let wT = QT.get(TT);
        if (void 0 === wT) {
          const dT = [];
          for (const {
              offset: wT
            }
            of IT(TT, 0).cells) {
            var NT;
            dT[wT[1]] = (null !== (NT = dT[wT[1]]) && void 0 !== NT ? NT : 0) + 1
          }
          wT = dT, QT.set(TT, wT)
        }
        return wT
      }(TT).forEach(((TT, NT) => {
        dT += TT, NT > wT && (yT += TT)
      })), {
        id: TT,
        filled: dT - yT - NT,
        total: dT
      }
    }
    class Tw {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(TT) {
        this.shown = TT, this.topOpen = 0, null === TT && this.Xh(null)
      }
      update(TT, wT, NT) {
        const dT = this.shown;
        null !== dT && (TT >= wT && (this.topOpen = NT), this.Xh(HT(dT.id, wT - dT.y, TT >= wT ? NT : this.topOpen + NT)))
      }
      Xh(TT) {
        const wT = this.progress;
        (null === TT || void 0 === TT ? void 0 : TT.id) === (null === wT || void 0 === wT ? void 0 : wT.id) && (null === TT || void 0 === TT ? void 0 : TT.filled) === (null === wT || void 0 === wT ? void 0 : wT.filled) && (null === TT || void 0 === TT ? void 0 : TT.total) === (null === wT || void 0 === wT ? void 0 : wT.total) || (this.progress = TT, kT.h.Xh(tT, TT, !0))
      }
    }
    const ww = "plotsPlotChanged",
      Nw = "plotsGuideChanged",
      dw = "plotsGuideDone";
    class yw {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(TT) {
        this.plot = TT, kT.h.Xh(ww, TT, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(TT) {
        this.guide = TT, kT.h.Xh(Nw, TT, !0)
      }
      receiveGuideDone() {
        kT.h.Xh(dw, void 0, !0)
      }
    }
    var rw = NT(1520),
      xw = NT(64559),
      Yw = NT(37178),
      Gw = NT(1852);

    function ow(TT) {
      let {
        onSkip: wT,
        className: NT
      } = TT;
      const {
        t: dT
      } = (0, VT.G)();
      return (0, KT.jsx)("button", {
        type: "button",
        className: mT()("PlotsGuideSkipButton", NT),
        ...(0, Gw.h)(wT, "pointerup"),
        children: dT("tutorial:skip")
      })
    }

    function Vw(TT) {
      let {
        target: wT,
        placement: NT,
        spotlight: dT = null,
        children: yT
      } = TT;
      const {
        t: xT
      } = (0, VT.G)(), YT = (0, rT.useRef)(wT);
      return YT.current = wT, (0, rw.m)("popup", YT, null === dT ? null : dT.onSkip, null !== dT, null, "controller:menusSkipTutorial"), (0, KT.jsxs)(Yw.e, {
        target: wT,
        placement: NT,
        className: mT()("PlotsGuideBubble", {
          Passive: null === dT
        }),
        spotlight: null !== dT,
        spotlightMargin: 30,
        children: [(0, KT.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, KT.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: xw,
            alt: "",
            draggable: !1
          }), (0, KT.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: xT("plotsGame:maverickName")
          }), null !== dT && (0, KT.jsx)(ow, {
            onSkip: dT.onSkip
          })]
        }), (0, KT.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: yT
        })]
      })
    }

    function hw(TT) {
      let {
        className: wT,
        icon: NT,
        title: dT,
        children: yT
      } = TT;
      return (0, KT.jsxs)("div", {
        className: mT()("PlotsCard", wT),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, KT.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, KT.jsx)(RT.d, {
            name: NT
          })
        }), (0, KT.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, KT.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: dT
          }), yT]
        })]
      })
    }

    function mw(TT) {
      let {
        progress: wT,
        goal: NT
      } = TT;
      const dT = Math.min(wT, NT);
      return (0, KT.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, KT.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": NT,
          "aria-valuenow": dT,
          children: (0, KT.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${dT/NT})`
            }
          })
        }), (0, KT.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [dT, "/", NT]
        })]
      })
    }

    function Ww(TT) {
      let {
        progress: wT,
        guide: NT
      } = TT;
      const {
        t: dT
      } = (0, VT.G)(), {
        isTouchScreen: yT
      } = (0, YT.i)(["isTouchScreen"]), rT = wT.filled < 5;
      return (0, KT.jsxs)(KT.Fragment, {
        children: [(rT || wT.total - wT.filled <= 5) && (0, KT.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, KT.jsx)("div", {
            ref: NT.bindHand,
            className: "PlotsGuideHand",
            children: (0, KT.jsx)(RT.d, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, KT.jsx)(FT.g, {
          placement: "bottom",
          children: (0, KT.jsxs)(hw, {
            icon: "hammer",
            title: dT(bT(wT.id).displayName.translationKey),
            children: [rT && (0, KT.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: yT ? dT("plotsGame:guideBuildTouch") : Bw(dT)
            }), (0, KT.jsx)(mw, {
              progress: wT.filled,
              goal: wT.total
            })]
          })
        })]
      })
    }

    function Bw(TT) {
      const wT = oT.z["alt-fire"][0];
      return "Mouse3" === wT ? TT("plotsGame:guideBuildRightClick") : TT("plotsGame:guideBuildKeys", {
        key: (0, oT.n)(wT)
      })
    }

    function Fw() {
      return (0, KT.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, KT.jsx)(RT.d, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var Rw = NT(1538),
      Sw = NT(5002),
      Aw = NT(44061),
      Dw = NT(43208),
      Mw = NT(43016),
      uw = NT(40726),
      fw = NT(12091),
      kw = NT(12108),
      Xw = NT(433),
      Uw = NT(42927);
    const lw = new Map([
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
      bw = [...uw.e.blockRemoveActionRoots, ...Mw.c, ...fw.l, "Board", "Code Block", "Custom Lobby Block"],
      gw = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let ew = null;

    function Lw() {
      return ew ??= function() {
        const TT = Ew(),
          wT = Math.max(...TT.map((TT => qT.i[TT].id))) + 1,
          NT = new Int32Array(wT),
          dT = new Int32Array(wT),
          yT = new Uint8Array(wT).fill(1),
          rT = new Uint8Array(wT),
          xT = new Uint8Array(wT),
          YT = new Array(wT).fill("Air"),
          GT = new Map,
          oT = TT => {
            let wT = GT.get(TT);
            return void 0 === wT && (wT = GT.size + 1, GT.set(TT, wT)), wT
          },
          VT = new Set(bw);
        for (const mT of TT) {
          var hT;
          const {
            id: TT,
            meta: wT,
            altActionable: GT,
            canBePlacedOver: WT
          } = qT.i[mT];
          NT[TT] = oT(iw(mT));
          const BT = wT.stairsCorner;
          if (null === BT) dT[TT] = NT[TT];
          else {
            const NT = BT.endsWith("Right");
            dT[TT] = oT(`${wT.rootName}|rot${NT?wT.rot%4+1:wT.rot}|${wT.halfblockPlacement}|${BT.replace("Right","Left")}`)
          }
          yT[TT] = WT ? 1 : 0, rT[TT] = GT || null !== wT.open || mT in Uw.b || VT.has(wT.rootName) || void 0 !== (0, Mw.e)(wT.rootName) ? 1 : 0;
          const {
            rootName: FT
          } = wT;
          xT[TT] = null !== wT.open || Mw.c.includes(FT) || FT.includes("Bookshelf") || FT.includes("Mailbox") ? 1 : 0, YT[TT] = null !== (hT = (0, Dw.e)(TT)) && void 0 !== hT ? hT : FT
        }
        return {
          kinds: NT,
          shapes: dT,
          empty: yT,
          inUse: rT,
          ownAltActionMessage: xT,
          placingItems: YT
        }
      }(), ew
    }

    function Ew() {
      return Object.keys(qT.i).filter((TT => qT.i[TT].name === TT))
    }

    function iw(TT) {
      var wT;
      const NT = qT.i[TT],
        {
          rootName: dT,
          rot: yT
        } = NT.meta,
        [, ...rT] = (null !== (wT = NT.rootMetaDesc) && void 0 !== wT ? wT : TT).split("|"),
        xT = rT.filter((TT => !("meta" === TT || gw.test(TT) || (0, kw.F)(NT) && /^[nesw]+$/.test(TT) || "single" === TT && !0 === qT.i[dT].connectedTexture || fw.l.includes(dT) && /^[lrud]+$/.test(TT) || Xw.x.includes(dT) && /^(left|right)$/.test(TT))));
      return [dT, ...xT].map((TT => "fenceGate" === NT.model && TT === `rot${yT}` ? "rot" + ((yT - 1) % 2 + 1) : TT)).join("|")
    }

    function Kw(TT, wT) {
      const {
        kinds: NT,
        shapes: dT
      } = Lw();
      return NT[TT] === NT[wT] || dT[TT] === dT[wT]
    }

    function jw(TT) {
      return 1 === Lw().empty[TT]
    }

    function Pw(TT) {
      return Lw().placingItems[TT]
    }

    function qw(TT) {
      return lw.get(qT.i[TT].meta.rootName)
    }
    var zw = NT(64625),
      sw = NT(884);
    class aw {
      constructor(TT) {
        this.api = TT, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(TT) {
        const wT = sw.e.ph;
        this.chunks = [];
        for (let NT = 0; NT < TT.length; NT += 3) {
          const dT = Math.floor(TT[NT] / wT),
            yT = Math.floor(TT[NT + 1] / wT),
            rT = Math.floor(TT[NT + 2] / wT);
          this.watches(dT, yT, rT) || this.chunks.push(dT, yT, rT)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const TT = performance.now();
        if (TT - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = TT;
        let wT = !1;
        for (let NT = 0; NT < this.chunks.length; NT += 3) {
          const TT = this.api.getChunkVersion(this.chunks[NT], this.chunks[NT + 1], this.chunks[NT + 2]);
          this.versions[NT / 3] !== TT && (this.versions[NT / 3] = TT, wT = !0)
        }
        return wT
      }
      watches(TT, wT, NT) {
        for (let dT = 0; dT < this.chunks.length; dT += 3)
          if (this.chunks[dT] === TT && this.chunks[dT + 1] === wT && this.chunks[dT + 2] === NT) return !0;
        return !1
      }
    }
    var pw = NT(64622);

    function nw(TT, wT, NT, dT, yT) {
      if (!TT.isBlockInLoadedChunk(wT, dT - 6, NT) || !TT.isBlockInLoadedChunk(wT, dT + 6 + yT, NT) || !TT.canModifyBlockAt(wT, dT, NT)) return NaN;
      let rT = dT - 1;
      if (0 !== TT.getBlockId(wT, rT, NT)) {
        for (; rT < dT + 6 && 0 !== TT.getBlockId(wT, rT + 1, NT);) rT++;
        return rT
      }
      for (; rT > dT - 6;)
        if (rT--, 0 !== TT.getBlockId(wT, rT, NT)) return rT;
      return NaN
    }

    function vw(TT, wT, NT, dT, yT) {
      let rT = 0;
      for (let xT = dT + 1; xT <= dT + yT; xT++) 0 !== TT.getBlockId(wT, xT, NT) && rT++;
      return rT
    }

    function Jw(TT) {
      const wT = new Map;
      for (const xT of TT) {
        var NT;
        if (Number.isNaN(xT)) return null;
        wT.set(xT, (null !== (NT = wT.get(xT)) && void 0 !== NT ? NT : 0) + 1)
      }
      let dT = NaN,
        yT = 0;
      for (const [xT, YT] of wT)(YT > yT || YT === yT && xT < dT) && (dT = xT, yT = YT);
      let rT = 0;
      for (const xT of TT) rT += Math.abs(xT - dT);
      return rT
    }

    function Ow(TT, wT, NT, dT) {
      const {
        eye: yT,
        forward: rT,
        tanHalfFovX: xT,
        tanHalfFovY: YT
      } = TT, [GT, oT] = function(TT) {
        let [wT, NT, dT] = TT;
        const yT = Math.hypot(wT, dT),
          [rT, xT] = [dT / yT, -wT / yT];
        return [
          [rT, 0, xT],
          [NT * xT, dT * rT - wT * xT, -NT * rT]
        ]
      }(rT), [VT, hT] = [wT * xT, NT * YT], mT = rT[0] + VT * GT[0] + hT * oT[0], WT = rT[1] + hT * oT[1], BT = rT[2] + VT * GT[2] + hT * oT[2], FT = (dT - yT[1]) / WT;
      return FT > 0 && FT < 1 / 0 ? [yT[0] + FT * mT, yT[2] + FT * BT] : null
    }
    const Cw = "plotsBlueprintPlacementChanged",
      Zw = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class Iw {
      constructor(TT, wT) {
        this.api = TT, this.localPlayerId = wT, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = TT => {
          var wT, NT, dT, rT;
          const xT = null !== (wT = null === (NT = this.placing) || void 0 === NT ? void 0 : NT.rotation) && void 0 !== wT ? wT : 0,
            {
              size: YT
            } = IT(TT, xT),
            GT = this.api.XM(this.localPlayerId),
            [oT, VT] = null !== (dT = null !== (rT = function(TT, wT, NT, dT) {
              const [yT, rT, xT] = wT, [YT, GT, oT] = [Math.floor(NT[0]), Math.floor(NT[1]), Math.floor(NT[2])], VT = 6 + Math.max(yT, xT) / 2, [hT, mT] = [Math.ceil(VT + yT / 2), Math.ceil(VT + xT / 2)], [WT, BT] = [YT - hT, oT - mT], [FT, RT] = [2 * hT + 1, 2 * mT + 1], ST = new Float64Array(FT * RT), AT = new Uint16Array(FT * RT);
              for (let kT = 0; kT < FT; kT++)
                for (let wT = 0; wT < RT; wT++) {
                  const NT = nw(TT, WT + kT, BT + wT, GT, rT);
                  ST[kT * RT + wT] = NT, Number.isNaN(NT) || (AT[kT * RT + wT] = vw(TT, WT + kT, BT + wT, NT, rT))
                }
              const DT = Math.hypot(dT[0], dT[2]),
                MT = [];
              let uT = null,
                fT = 1 / 0;
              for (let kT = 0; kT + yT <= FT; kT++)
                for (let TT = 0; TT + xT <= RT; TT++) {
                  const [wT, rT] = [WT + kT, BT + TT], [GT, hT] = [wT + yT / 2 - NT[0], rT + xT / 2 - NT[2]], mT = Math.hypot(GT, hT);
                  if (mT > VT || YT >= wT - 2 && YT < wT + yT + 2 && oT >= rT - 2 && oT < rT + xT + 2) continue;
                  MT.length = 0;
                  let FT = 0;
                  for (let NT = 0; NT < yT; NT++)
                    for (let wT = 0; wT < xT; wT++) MT.push(ST[(kT + NT) * RT + TT + wT]), FT += AT[(kT + NT) * RT + TT + wT];
                  const XT = Jw(MT);
                  if (null === XT) continue;
                  const UT = mT + 3 * (XT + FT) + (1 - (0 === DT ? 1 : (GT * dT[0] + hT * dT[2]) / (mT * DT))) / 2 * 6;
                  UT < fT && (fT = UT, uT = [wT, rT])
                }
              return uT
            }(this.api, YT, GT, this.camera.forward)) && void 0 !== rT ? rT : this.cornerOnTarget(YT)) && void 0 !== dT ? dT : [Math.floor(GT[0]) + 2, Math.floor(GT[2])];
          this.placing = {
            id: TT,
            rotation: xT,
            corner: [oT, this.playerLevel(), VT],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(yT, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: TT,
            rotation: wT,
            corner: NT
          } = this.placing, yT = dT[(dT.indexOf(wT) + 1) % dT.length], [rT, , xT] = IT(TT, wT).size, [YT, , GT] = IT(TT, yT).size;
          this.moveTo(NT[0] + Math.floor(rT / 2) - Math.floor(YT / 2), NT[2] + Math.floor(xT / 2) - Math.floor(GT / 2), yT)
        }, this.hoverAt = (TT, wT) => {
          this.placing.hover = [TT, wT], this.moveCentreTo(this.camera, TT, wT)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (TT, wT) => {
          const NT = this.placing,
            {
              eye: dT,
              forward: yT,
              tanHalfFovX: rT,
              tanHalfFovY: xT
            } = this.camera,
            YT = {
              eye: [dT[0], dT[1], dT[2]],
              forward: [yT[0], yT[1], yT[2]],
              tanHalfFovX: rT,
              tanHalfFovY: xT
            },
            GT = NT.corner[1],
            oT = Ow(YT, TT, wT, GT);
          NT.hover = null, NT.drag = oT && {
            view: YT,
            ground: oT,
            corner: [NT.corner[0], NT.corner[2]],
            level: GT
          }
        }, this.dragTo = (TT, wT) => {
          const NT = this.placing.drag,
            dT = NT && Ow(NT.view, TT, wT, NT.level);
          null !== NT && null !== dT && this.moveTo(NT.corner[0] + Math.round(dT[0] - NT.ground[0]), NT.corner[1] + Math.round(dT[1] - NT.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const TT = this.view;
          TT.waiting || (TT.blocked ? this.Xh({
            ...TT,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const TT = this.placing,
            {
              id: wT,
              rotation: NT,
              corner: dT
            } = TT;
          this.api.sendMessageToServer(yT, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: wT,
            plotsCornerX: dT[0],
            plotsCornerY: dT[1],
            plotsCornerZ: dT[2],
            plotsRotation: NT
          }), TT.sent = {
            atMs: performance.now(),
            corner: [...dT],
            rotation: NT,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(yT, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new aw(TT), this.meshes = new pw.o(TT)
      }
      getView() {
        return this.view
      }
      wm() {
        const TT = this.placing;
        null !== TT && (null !== TT.sent && !TT.sent.timedOut && performance.now() - TT.sent.atMs > Aw.e ? (TT.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(TT) || this.chunkWatch.changed() || this.view.settled !== tw(TT, this.view.blocked)) && this.update())
      }
      afterRender(TT) {
        ! function(TT, wT) {
          for (let NT = 0; NT < 3; NT++) wT.eye[NT] = TT.cameraPosition[NT], wT.forward[NT] = TT.cameraDirection[NT];
          wT.tanHalfFovX = TT.tanHalfFovX, wT.tanHalfFovY = TT.tanHalfFovY
        }(TT, this.camera);
        const wT = this.placing;
        null !== wT && null !== wT.hover && this.moveCentreTo(this.camera, wT.hover[0], wT.hover[1])
      }
      Qh(TT) {
        const wT = this.placing;
        if (null === wT || null === wT.sent || "active" !== TT[0]) return;
        const {
          sent: NT
        } = wT, [, dT, yT, rT, xT, YT, GT] = TT;
        yT && dT === wT.id && GT === NT.rotation && rT === NT.corner[0] && xT === NT.corner[1] && YT === NT.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(TT) {
        let [wT, , NT] = TT;
        const dT = this.api.getTargetedBlock();
        if (null === dT) return null;
        const [yT, , rT] = dT.position;
        return [yT - Math.floor(wT / 2), rT - Math.floor(NT / 2)]
      }
      playerLevel() {
        var TT;
        const [wT, NT, dT] = this.api.XM(this.localPlayerId);
        if (null !== (TT = this.api.getLocalPlayerMovement()) && void 0 !== TT && TT.onGround) return Math.ceil(NT - .01);
        const [yT, rT, xT] = [Math.floor(wT), Math.floor(NT), Math.floor(dT)];
        for (let YT = rT; YT >= rT - 2; YT--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(yT, YT, xT))) return YT + 1;
        return rT
      }
      followPlayerLevel(TT) {
        if (Qw(TT)) return !1;
        const wT = this.playerLevel();
        return wT !== TT.corner[1] && (TT.corner[1] = wT, !0)
      }
      moveCentreTo(TT, wT, NT) {
        const dT = this.placing,
          yT = Ow(TT, wT, NT, dT.corner[1]);
        if (null !== yT) {
          const [TT, , wT] = IT(dT.id, dT.rotation).size;
          this.moveTo(Math.round(yT[0] - TT / 2), Math.round(yT[1] - wT / 2))
        }
      }
      moveTo(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const dT = this.placing;
        if (Qw(dT)) return;
        const [yT, rT, xT] = dT.corner;
        if (this.centreOnPlot(yT, xT) && !this.centreOnPlot(TT, wT, NT))
          if (this.centreOnPlot(TT, xT, NT)) wT = xT;
          else {
            if (!this.centreOnPlot(yT, wT, NT)) return;
            TT = yT
          } TT === yT && wT === xT && NT === dT.rotation || (dT.rotation = NT, dT.corner = [TT, rT, wT], dT.moved = !0, dT.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(TT, wT) {
        let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: dT,
          corner: yT
        } = this.placing, [rT, , xT] = IT(dT, NT).size;
        return this.api.canModifyBlockAt(TT + Math.floor(rT / 2), yT[1], wT + Math.floor(xT / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Xh(null)
      }
      update() {
        const {
          id: TT,
          rotation: wT,
          corner: NT,
          refusals: dT
        } = this.placing, yT = new pw.l, rT = [];
        let xT = !1,
          YT = 0;
        for (const {
            offset: hT,
            block: mT
          }
          of IT(TT, wT).cells) {
          const [TT, wT, dT] = [NT[0] + hT[0], NT[1] + hT[1], NT[2] + hT[2]];
          rT.push(TT, wT, dT);
          const GT = !this.api.canModifyBlockAt(TT, wT, dT),
            oT = this.api.getBlockId(TT, wT, dT),
            VT = !jw(oT) && !Kw(this.api.blockNameToBlockId(mT), oT);
          xT ||= GT, YT += VT ? 1 : 0, GT || VT ? yT.add(TT, wT, dT, pw.d, pw.b) : yT.add(TT, wT, dT, qw(mT), Zw, (0, zw.e)(mT))
        }
        this.chunkWatch.watch(rT), this.meshes.show(yT.toArray());
        const GT = this.view,
          oT = Qw(this.placing),
          VT = tw(this.placing, xT);
        (null === GT || void 0 === GT ? void 0 : GT.id) === TT && GT.blocked === xT && GT.toClear === YT && GT.waiting === oT && GT.refusals === dT && GT.settled === VT || this.Xh({
          id: TT,
          blocked: xT,
          toClear: YT,
          waiting: oT,
          refusals: dT,
          settled: VT
        })
      }
      Xh(TT) {
        this.view = TT, kT.h.Xh(Cw, TT, !0)
      }
    }

    function tw(TT, wT) {
      let {
        moved: NT,
        stillSinceMs: dT
      } = TT;
      return !wT && performance.now() - dT >= (NT ? 1500 : 6e3)
    }

    function Qw(TT) {
      let {
        sent: wT
      } = TT;
      return null !== wT && !wT.timedOut
    }
    var Hw = NT(6485);
    class TN {
      constructor(TT) {
        this.placement = TT, this.press = null
      }
      down(TT) {
        if (null !== this.press) return !1;
        const {
          id: wT,
          mouse: NT,
          x: dT,
          y: yT,
          atMs: rT
        } = TT;
        return this.press = {
          id: wT,
          mouse: NT,
          x: dT,
          y: yT,
          atMs: rT,
          moved: !1
        }, NT || this.placement.beginDrag(TT.ndcX, TT.ndcY), !0
      }
      move(TT) {
        const wT = this.press;
        null !== wT && wT.id === TT.id && (wT.moved ||= Math.hypot(TT.x - wT.x, TT.y - wT.y) > 8), TT.mouse ? this.placement.hoverAt(TT.ndcX, TT.ndcY) : (null === wT || void 0 === wT ? void 0 : wT.id) === TT.id && this.placement.dragTo(TT.ndcX, TT.ndcY)
      }
      up(TT) {
        const wT = this.press;
        (null === wT || void 0 === wT ? void 0 : wT.id) === TT.id && (this.move(TT), this.end(), !wT.moved && (wT.mouse || TT.atMs - wT.atMs <= 250) && this.placement.tap())
      }
      cancel(TT) {
        var wT;
        (null === (wT = this.press) || void 0 === wT ? void 0 : wT.id) === TT && this.end()
      }
      leave(TT) {
        let {
          id: wT,
          mouse: NT
        } = TT;
        NT && this.placement.endHover(), this.cancel(wT)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const wN = "PlotsPlacementLayer";

    function NN(TT) {
      let {
        placement: wT
      } = TT;
      return null === (0, GT.j)(Cw, wT.getView()) ? null : (0, KT.jsx)(dN, {
        placement: wT
      })
    }

    function dN(TT) {
      let {
        placement: wT
      } = TT;
      (0, Hw.b)(!0, !0, wN);
      const NT = (0, rT.useMemo)((() => new TN(wT)), [wT]);
      return (0, KT.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: TT => {
          "mouse" === TT.pointerType && 0 !== TT.button || !NT.down(yN(TT)) || TT.currentTarget.setPointerCapture(TT.pointerId)
        },
        onPointerMove: TT => {
          NT.move(yN(TT))
        },
        onPointerUp: TT => {
          NT.up(yN(TT))
        },
        onPointerCancel: TT => {
          NT.cancel(TT.pointerId)
        },
        onLostPointerCapture: TT => {
          NT.cancel(TT.pointerId)
        },
        onPointerLeave: TT => {
          NT.leave(yN(TT))
        },
        "aria-hidden": !0
      })
    }

    function yN(TT) {
      const {
        left: wT,
        top: NT,
        width: dT,
        height: yT
      } = TT.currentTarget.getBoundingClientRect();
      return {
        id: TT.pointerId,
        mouse: "mouse" === TT.pointerType,
        x: TT.clientX,
        y: TT.clientY,
        ndcX: (TT.clientX - wT) / dT * 2 - 1,
        ndcY: 1 - (TT.clientY - NT) / yT * 2,
        atMs: TT.timeStamp
      }
    }

    function rN() {
      return (0, Rw.j)().some((TT => TT !== Rw.c && TT !== wN))
    }
    const xN = 2500;

    function YN(TT) {
      let {
        hud: wT,
        guide: NT,
        tracker: dT,
        placement: yT,
        children: xT
      } = TT;
      const {
        t: hT
      } = (0, VT.G)(), {
        isTouchScreen: mT
      } = (0, YT.i)(["isTouchScreen"]), WT = (0, GT.j)(Nw, wT.getGuide()), BT = (0, GT.j)(ww, wT.getPlot()), FT = (0, GT.j)(tT, dT.get()), RT = function(TT) {
        const {
          openInGameMenuName: wT,
          openEverythingMenuName: NT,
          loadingOverlayVisible: dT
        } = (0, YT.i)(["openInGameMenuName", "openEverythingMenuName", "loadingOverlayVisible"]), yT = (0, Sw.c)(), [xT, oT] = (0, rT.useState)(rN);
        (0, rT.useEffect)((() => {
          const TT = () => {
            oT(rN())
          };
          TT();
          const wT = (0, Rw.h)(TT),
            NT = (0, Rw.g)(TT);
          return () => {
            wT(), NT()
          }
        }), []);
        const VT = (0, GT.j)(Cw, TT.getView()),
          hT = "clientGame" === wT;
        return {
          hudHidden: yT || dT,
          journalOpen: hT,
          covered: xT || null !== NT || null !== wT && !hT,
          placing: null === VT ? null : VT.settled ? "placeBuild" : "placeSpot"
        }
      }(yT), ST = function(TT, wT, NT) {
        return "none" === TT[0] || NT.hudHidden || NT.journalOpen || NT.covered ? null : null !== NT.placing ? NT.placing : null !== wT ? "build" : "choose" === TT[1] ? "openJournal" : null
      }(WT, null === FT ? null : FT.id, RT), AT = function() {
        const [TT, wT] = (0, rT.useState)(null), [NT, dT] = (0, rT.useState)(!1);
        return (0, GT.i)(dw, (() => {
          wT(performance.now())
        })), (0, rT.useEffect)((() => {
          if (null === TT) return;
          const wT = window.setTimeout((() => {
              dT(!0)
            }), xN),
            NT = window.setTimeout((() => {
              dT(!1)
            }), 7500);
          return () => {
            window.clearTimeout(wT), window.clearTimeout(NT)
          }
        }), [TT]), NT
      }() && !RT.hudHidden && !RT.covered && !RT.journalOpen && null === RT.placing, [DT, MT] = (0, rT.useState)(!1);
      (0, rT.useEffect)((() => {
        RT.journalOpen && MT(!0)
      }), [RT.journalOpen]);
      const [uT, kT] = (0, rT.useState)(null), [XT, UT] = (0, rT.useState)(null), [lT, bT] = (0, rT.useState)(null), gT = (0, rT.useMemo)((() => ({
        hint: ST,
        journalRef: kT,
        placementCardRef: UT,
        buildRef: bT
      })), [ST]), eT = "plot" === BT[0] && "own" === BT[5], LT = mT && !DT && eT ? {
        onSkip: NT.skip
      } : null;
      return (0, KT.jsxs)(fT.Provider, {
        value: gT,
        children: [xT, "openJournal" === ST && null !== uT && (0, KT.jsx)(Vw, {
          target: uT,
          placement: "left",
          spotlight: LT,
          children: mT ? hT("plotsGame:guideOpenJournal") : hT("plotsGame:guideOpenJournalKeys", {
            key: (0, oT.n)(jT)
          })
        }), "placeSpot" === ST && null !== XT && (0, KT.jsxs)(KT.Fragment, {
          children: [mT && (0, KT.jsx)(Fw, {}), (0, KT.jsx)(Vw, {
            target: XT,
            placement: "top",
            children: hT(mT ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === ST && null !== lT && null !== XT && (0, KT.jsx)(Vw, {
          target: mT ? lT : XT,
          placement: "top",
          children: hT(mT ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === ST && null !== FT && (0, KT.jsx)(Ww, {
          progress: FT,
          guide: NT
        }), AT && null !== uT && (0, KT.jsx)(Vw, {
          target: uT,
          placement: "left",
          children: hT("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var GN = NT(64257),
      oN = NT(64260);
    class VN {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.nextCell = NT, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = TT => {
          this.hand = TT
        }
      }
      afterRender(TT) {
        const wT = this.hand;
        if (null === wT) return;
        const NT = this.nextCell.get();
        if (null === NT) return void(0, GN.e)(wT, !0);
        const dT = (0, oN.c)(wT, TT, this.api.getPositionView(this.localPlayerId), NT, 1, 40);
        null !== dT && (0, GN.d)(wT, Math.round(100 * dT.x) / 100, Math.round(100 * dT.y) / 100)
      }
    }
    var hN = NT(1828),
      mN = NT(6490),
      WN = NT(1134);
    const BN = {
        farm_hut: NT.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: NT.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: NT.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: NT.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: NT.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: NT.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: NT.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: NT.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: NT.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: NT.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: NT.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: NT.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      FN = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      RN = ["market_stand", "rusticHome_tent", "farm_hut"].map((TT => ({
        id: TT,
        blocks: IT(TT, 0).cells.length
      }))).sort(((TT, wT) => TT.blocks - wT.blocks)).map(((TT, wT) => ({
        ...TT,
        effortKey: FN[wT]
      })));

    function SN(TT) {
      let {
        onBuild: wT
      } = TT;
      const {
        t: NT
      } = (0, VT.G)();
      return (0, KT.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, KT.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, KT.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: NT("plotsGame:guidePickTitle")
          }), (0, KT.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, KT.jsx)("img", {
              src: xw,
              alt: "",
              draggable: !1
            }), NT("plotsGame:guidePickNote")]
          }), (0, KT.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: RN.map((TT => {
              let {
                id: dT,
                blocks: yT,
                effortKey: rT
              } = TT;
              return (0, KT.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, KT.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    wT(dT)
                  },
                  children: (0, KT.jsx)("img", {
                    src: BN[dT],
                    alt: "",
                    draggable: !1
                  })
                }), (0, KT.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, KT.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, KT.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: NT(bT(dT).displayName.translationKey)
                    }), (0, KT.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: NT(rT)
                    }), (0, KT.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: NT("plotsGame:journalBlocks", {
                        blocks: String(yT)
                      })
                    })]
                  }), (0, KT.jsx)(hN.m, {
                    onClick: () => {
                      wT(dT)
                    },
                    children: NT("plotsGame:placementBuild")
                  })]
                })]
              }, dT)
            }))
          })]
        })
      })
    }

    function AN(TT) {
      let {
        direction: wT,
        disabled: NT,
        onTurn: dT
      } = TT;
      const {
        t: yT
      } = (0, VT.G)();
      return (0, KT.jsx)("div", {
        className: mT()("PlotsJournalArrow", wT),
        children: (0, KT.jsx)(hN.f, {
          disabled: NT,
          ariaLabel: yT("Forward" === wT ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            dT(wT)
          },
          children: (0, KT.jsx)(RT.d, {
            name: "angle-up"
          })
        })
      })
    }
    var DN = NT(5338);
    const MN = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function uN(TT) {
      let {
        page: wT,
        building: NT,
        onBuild: dT,
        onPutAway: yT
      } = TT;
      const {
        t: rT
      } = (0, VT.G)(), {
        displayName: xT,
        tier: YT
      } = bT(wT.id), GT = IT(wT.id, 0).cells.length, oT = "locked" === wT.state, hT = NT ? hN.f : hN.m;
      return (0, KT.jsxs)("article", {
        className: mT()("PlotsJournalPage", {
          Locked: oT
        }),
        children: [(0, KT.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: rT(xT.translationKey)
        }), (0, KT.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [rT(MN[YT]), " \xb7 ", rT("plotsGame:journalBlocks", {
            blocks: String(GT)
          })]
        }), (0, KT.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [lT.map((TT => (0, KT.jsx)("img", {
            className: mT()({
              Shown: TT === wT.id
            }),
            src: BN[TT],
            alt: "",
            draggable: !1
          }, TT))), "completed" === wT.state && (0, KT.jsx)("span", {
            className: "PlotsJournalStamp",
            children: rT("plotsGame:journalBuilt")
          }), oT && (0, KT.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, KT.jsx)(RT.d, {
              name: "lock"
            })
          })]
        }), null !== wT.note && (0, KT.jsx)("p", {
          className: "PlotsJournalNote",
          children: rT(wT.note)
        }), (0, KT.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === wT.state && (0, KT.jsx)("p", {
            className: "PlotsJournalHint",
            children: rT("plotsGame:journalLocked", {
              name: rT(bT(wT.unlockedBy).displayName.translationKey)
            })
          }), wT.active && (0, KT.jsxs)(KT.Fragment, {
            children: [(0, KT.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: rT("plotsGame:journalBuilding")
            }), (0, KT.jsx)(hN.j, {
              onClick: yT,
              children: rT("plotsGame:journalPutAway")
            })]
          }), !oT && !wT.active && (0, KT.jsx)(hT, {
            onClick: () => {
              dT(wT.id)
            },
            children: rT("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function fN(TT) {
      let {
        className: wT,
        page: NT,
        hidden: dT,
        building: yT,
        journal: xT
      } = TT;
      const YT = (0, rT.useRef)(null);
      return (0, DN.d)(YT, dT), (0, KT.jsxs)("div", {
        ref: YT,
        className: mT()("PlotsJournalSide", wT),
        children: [void 0 !== NT && (0, KT.jsx)(uN, {
          page: NT,
          building: yT,
          onBuild: xT.build,
          onPutAway: xT.putAway
        }), void 0 === NT && (0, KT.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var kN = NT(2443);

    function XN(TT) {
      return Math.cos((0, kN.n)(TT))
    }

    function UN(TT) {
      return (0, kN.D)(Math.acos(Xw.d.clamp(TT, -1, 1)))
    }

    function lN(TT, wT, NT, dT, yT) {
      const rT = Math.abs(wT - TT),
        xT = (0, kN.D)(yT / (NT * Math.abs(Math.sin((0, kN.n)(TT))))),
        YT = 450 * Math.min(1, rT / dT),
        GT = xT > 0 ? 3 * rT / xT : 1 / 0;
      return Math.round(Math.max(120, Math.min(YT, GT)))
    }
    class bN {
      constructor() {
        this.samples = []
      }
      add(TT, wT) {
        for (this.samples.push({
            x: TT,
            at: wT
          }); wT - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const TT = this.samples[0],
          wT = this.samples[this.samples.length - 1];
        return wT.at > TT.at ? (wT.x - TT.x) / (wT.at - TT.at) : 0
      }
    }
    var gN = NT(4536);

    function eN(TT) {
      return UN(new DOMMatrixReadOnly(getComputedStyle(TT).transform).m11)
    }

    function LN(TT, wT) {
      TT.style.transform = `rotateY(${-wT}deg)`, TT.classList.add("Turning")
    }

    function EN(TT, wT, NT) {
      const [dT, yT] = (0, rT.useState)(NT), xT = (0, rT.useRef)(null), YT = (0, rT.useRef)(null), GT = (0, rT.useRef)({
        Forward: null,
        Back: null
      }), oT = wT ? 2 : 1, VT = wT ? 180 : 90, hT = dT - dT % oT, mT = hT > 0, WT = hT + oT < TT, BT = (0, rT.useCallback)((() => {
        const TT = YT.current;
        return null === TT ? hT : (YT.current = null, TT.animation.cancel(), (wT = GT.current[TT.direction]).style.transform = "", wT.classList.remove("Turning"), null === TT.next ? hT : (yT(TT.next), TT.next));
        var wT
      }), [hT]), FT = (0, rT.useCallback)(((TT, wT, NT, dT) => {
        const yT = GT.current[TT],
          rT = eN(yT),
          xT = wT === ("Forward" === TT) ? VT : 0;
        LN(yT, xT);
        const hT = yT.animate([{
          transform: `rotateY(${-rT}deg)`
        }, {
          transform: `rotateY(${-xT}deg)`
        }], {
          duration: (0, gN.c)() ? 0 : lN(rT, xT, yT.offsetWidth, VT, xT > rT ? -NT : NT),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        YT.current = {
          direction: TT,
          animation: hT,
          next: wT ? dT + ("Forward" === TT ? oT : -oT) : null
        }, hT.onfinish = () => {
          var TT;
          (null === (TT = YT.current) || void 0 === TT ? void 0 : TT.animation) === hT && BT()
        }
      }), [oT, VT, BT]), RT = (0, rT.useCallback)((wT => {
        if (null !== xT.current) return;
        const NT = BT();
        ("Forward" === wT ? NT + oT < TT : NT > 0) && FT(wT, !0, 0, NT)
      }), [BT, FT, oT, TT]);
      (0, rT.useEffect)((() => () => {
        var TT;
        null === (TT = YT.current) || void 0 === TT || TT.animation.cancel()
      }), []), (0, rT.useEffect)((() => {
        const TT = TT => {
          var wT;
          TT.pointerId !== (null === (wT = xT.current) || void 0 === wT ? void 0 : wT.pointerId) || xT.current.following || (xT.current = null)
        };
        return window.addEventListener("pointerup", TT), () => {
          window.removeEventListener("pointerup", TT)
        }
      }), []);
      const ST = (TT, wT, NT) => {
          const dT = function(TT, wT, NT, dT) {
            return (TT < 0 ? NT : dT) ? Xw.d.clampAbs(TT, wT) : Math.sign(TT) * wT * (1 - 1 / (.55 * Math.abs(TT) / wT + 1))
          }(TT.base + NT, oT * TT.width, WT, mT);
          return "Forward" === wT ? Math.min(dT, 0) : Math.max(dT, 0)
        },
        AT = (TT, wT) => {
          const NT = xT.current;
          if (xT.current = null, null === NT.direction) return;
          NT.speed.add(TT, wT);
          const dT = NT.speed.get(),
            yT = ST(NT, NT.direction, TT - NT.x);
          FT(NT.direction, null !== function(TT, wT, NT, dT, yT) {
            if (Math.abs(wT) >= .3 ? Math.sign(wT) !== Math.sign(TT) : Math.abs(TT) < .5 * NT) return null;
            const rT = TT < 0 ? "Forward" : "Back";
            return ("Forward" === rT ? dT : yT) ? rT : null
          }(yT, dT, oT * NT.width, WT, mT), dT, hT)
        },
        DT = {
          onPointerDown: TT => {
            var wT;
            if (!TT.isPrimary || 0 !== TT.button || null !== YT.current && null !== TT.target.closest("button")) return;
            const NT = new bN;
            NT.add(TT.clientX, TT.timeStamp);
            const dT = GT.current.Forward.offsetWidth,
              yT = YT.current;
            YT.current = null;
            let rT = 0;
            if (null !== yT) {
              const wT = GT.current[yT.direction],
                NT = eN(wT);
              yT.animation.cancel(), LN(wT, NT), rT = function(TT, wT, NT, dT) {
                return (TT < 0 ? NT : dT) ? TT : Math.sign(TT) * wT * (1 / (1 - Math.min(Math.abs(TT) / wT, .99)) - 1) / .55
              }(function(TT, wT, NT, dT) {
                return NT * (XN(wT) - XN("Forward" === TT ? 0 : dT))
              }(yT.direction, NT, dT, VT), oT * dT, WT, mT), TT.currentTarget.setPointerCapture(TT.pointerId)
            }
            xT.current = {
              pointerId: TT.pointerId,
              x: TT.clientX,
              y: TT.clientY,
              base: rT,
              width: dT,
              following: null !== yT,
              direction: null !== (wT = null === yT || void 0 === yT ? void 0 : yT.direction) && void 0 !== wT ? wT : null,
              speed: NT
            }
          },
          onPointerMove: TT => {
            const wT = xT.current;
            if (null === wT || TT.pointerId !== wT.pointerId) return;
            if (0 === TT.buttons) return void AT(TT.clientX, TT.timeStamp);
            const NT = TT.clientX - wT.x;
            !wT.following && function(TT, wT) {
              return Math.abs(TT) > 8 && Math.abs(TT) > Math.abs(wT)
            }(NT, TT.clientY - wT.y) && (wT.following = !0, wT.direction = NT < 0 ? "Forward" : "Back", TT.currentTarget.setPointerCapture(TT.pointerId)), null !== wT.direction && (wT.speed.add(TT.clientX, TT.timeStamp), LN(GT.current[wT.direction], function(TT, wT, NT, dT) {
              const yT = NT * XN("Forward" === TT ? 0 : dT) + wT;
              return Xw.d.clamp(UN(yT / NT), 0, dT)
            }(wT.direction, ST(wT, wT.direction, NT), wT.width, VT)))
          },
          onPointerUp: TT => {
            var wT;
            TT.pointerId === (null === (wT = xT.current) || void 0 === wT ? void 0 : wT.pointerId) && AT(TT.clientX, TT.timeStamp)
          },
          onPointerCancel: TT => {
            const wT = xT.current;
            TT.pointerId === (null === wT || void 0 === wT ? void 0 : wT.pointerId) && (xT.current = null, null !== wT.direction && FT(wT.direction, !1, 0, hT))
          }
        };
      return {
        first: hT,
        step: oT,
        canGoBack: mT,
        canGoForward: WT,
        turnPage: RT,
        leaves: GT,
        pagesHandlers: DT
      }
    }

    function iN(TT, wT) {
      return TT > wT && TT >= 600
    }

    function cN(TT) {
      let {
        journal: wT,
        hud: NT,
        guide: dT
      } = TT;
      const {
        t: yT
      } = (0, VT.G)(), YT = (0, GT.j)(iT, wT.getPages()), oT = (0, GT.j)(Nw, NT.getGuide()), hT = YT.find((TT => TT.active)), WT = (BT = oT, FT = void 0 === hT ? null : hT.id, "active" === BT[0] && null === FT);
      var BT, FT;
      const RT = (0, WN.p)(iN),
        {
          first: ST,
          step: AT,
          canGoBack: uT,
          canGoForward: fT,
          turnPage: kT,
          leaves: XT,
          pagesHandlers: UT
        } = EN(YT.length, RT, (() => function(TT) {
          const wT = TT.findIndex((TT => TT.active));
          return -1 !== wT ? wT : Math.max(0, TT.findIndex((TT => "open" === TT.state)))
        }(YT)));
      (0, rT.useEffect)((() => {
        wT.onOpened()
      }), [wT]), (0, DT.e)((TT => !WT && ("ArrowLeft" === TT.code || "ArrowRight" === TT.code) && !(0, MT.isTypingInInput)()), (TT => {
        TT.stopPropagation(), kT("ArrowLeft" === TT.code ? "Back" : "Forward")
      }));
      const lT = void 0 !== hT,
        bT = (TT, NT, dT) => (0, KT.jsx)(fN, {
          className: TT,
          page: NT >= 0 && NT < YT.length ? YT[NT] : void 0,
          hidden: dT,
          building: lT,
          journal: wT
        });
      return (0, KT.jsx)(mN.e, {
        close: xT.n,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, KT.jsxs)("section", {
          className: mT()("PlotsJournal", {
            Spread: RT
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": yT("plotsGame:journalTitle"),
          children: [(0, KT.jsx)(hN.k, {
            className: "PlotsJournalClose",
            onClick: xT.n
          }), "active" === oT[0] && (0, KT.jsx)(ow, {
            className: "PlotsJournalGuideSkip",
            onSkip: dT.skip
          }), WT && (0, KT.jsx)(SN, {
            onBuild: wT.build
          }), !WT && (0, KT.jsx)(AN, {
            direction: "Back",
            disabled: !uT,
            onTurn: kT
          }), (0, KT.jsx)("div", {
            hidden: WT,
            className: "PlotsJournalBookPages",
            ...UT,
            children: (0, KT.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [RT && bT("Left", ST - 2, !0), bT("Right", ST + 2 * AT - 1, !0), (0, KT.jsxs)("div", {
                ref: TT => {
                  XT.current.Back = TT
                },
                className: "PlotsJournalLeaf Back",
                children: [bT("Recto", ST - 1, !0), RT && bT("Verso", ST, !1)]
              }), (0, KT.jsxs)("div", {
                ref: TT => {
                  XT.current.Forward = TT
                },
                className: "PlotsJournalLeaf Forward",
                children: [bT("Recto", ST + AT - 1, !1), RT && bT("Verso", ST + AT, !0)]
              })]
            })
          }), !WT && (0, KT.jsx)(AN, {
            direction: "Forward",
            disabled: !fT,
            onTurn: kT
          })]
        })
      })
    }

    function KN(TT, wT, NT, dT, yT) {
      const rT = Math.hypot(...wT.dir);
      if (!Number.isFinite(rT) || 0 === rT) return -1;
      const {
        from: xT,
        reach: YT,
        solid: GT
      } = wT, oT = [wT.dir[0] / rT, wT.dir[1] / rT, wT.dir[2] / rT], VT = null === GT ? YT : Math.min(YT, function(TT, wT, NT) {
        const dT = jN(TT, wT, NT);
        if (dT !== 1 / 0) return dT;
        return (NT[0] + .5 - TT[0]) * wT[0] + (NT[1] + .5 - TT[1]) * wT[1] + (NT[2] + .5 - TT[2]) * wT[2]
      }(xT, oT, GT) + .75);
      let hT = -1,
        mT = 1 / 0,
        WT = 1 / 0;
      for (let BT = 0; BT < TT.length; BT += 4) {
        const wT = [TT[BT], TT[BT + 1], TT[BT + 2]],
          rT = yT(BT) ? YT : VT;
        let GT = -1,
          FT = jN(xT, oT, wT);
        if (FT > rT) {
          const TT = [wT[0] + .5 - xT[0], wT[1] + .5 - xT[1], wT[2] + .5 - xT[2]];
          if (FT = TT[0] * oT[0] + TT[1] * oT[1] + TT[2] * oT[2], FT <= 0 || FT > rT) continue;
          if (GT = Math.hypot(TT[0] - FT * oT[0], TT[1] - FT * oT[1], TT[2] - FT * oT[2]), GT > .7 || !dT(BT)) continue
        }(GT < mT || GT === mT && FT < WT) && NT(BT) && (hT = BT, mT = GT, WT = FT)
      }
      return hT
    }

    function jN(TT, wT, NT) {
      let dT = 0,
        yT = 1 / 0;
      for (let rT = 0; rT < 3; rT++) {
        const xT = NT[rT] - TT[rT];
        if (0 === wT[rT]) {
          if (xT > 0 || xT + 1 < 0) return 1 / 0;
          continue
        }
        const YT = xT / wT[rT],
          GT = (xT + 1) / wT[rT];
        dT = Math.max(dT, Math.min(YT, GT)), yT = Math.min(yT, Math.max(YT, GT))
      }
      return dT <= yT ? dT : 1 / 0
    }
    var PN = NT(40702),
      qN = NT(43190),
      zN = NT(64100);
    const sN = [1, 1, 1];
    class aN {
      constructor(TT) {
        this.api = TT, this.meshes = null, this.shown = null
      }
      show(TT) {
        if (!(0, PN.e)(TT, this.shown))
          if (this.shown = null === TT ? null : [TT[0], TT[1], TT[2]], null !== this.meshes)
            for (const wT of this.meshes) this.api.setGameMesh(wT, null === TT ? {
              visible: !1
            } : {
              anchor: TT,
              visible: !0
            });
          else if (null !== TT) {
          const wT = [qN.h, qN.h, qN.h, 0, 0, 0];
          this.meshes = [this.build([wT], qN.k, TT), this.build((0, qN.e)(), qN.n, TT)]
        }
      }
      dispose() {
        for (const wT of null !== (TT = this.meshes) && void 0 !== TT ? TT : []) {
          var TT;
          this.api.disposeGameMesh(wT)
        }
        this.meshes = null, this.shown = null
      }
      build(TT, wT, NT) {
        return (0, zN.r)(this.api, TT, {
          rgb: sN,
          alpha: wT,
          onTop: !0
        }, NT)
      }
    }

    function pN(TT, wT) {
      const NT = sw.e.WW / 2;
      return TT[0] < wT[0] + NT && TT[0] + 1 > wT[0] - NT && TT[1] < wT[1] + sw.e.FW && TT[1] + 1 > wT[1] && TT[2] < wT[2] + NT && TT[2] + 1 > wT[2] - NT
    }

    function nN(TT, wT) {
      return TT.getClientOption(wT, "blockReach") + 1
    }
    class vN {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.foreseen = NT, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(TT) {
        this.cells = TT
      }
      playerMoved() {
        return JN(this.api.getPositionView(this.localPlayerId)).some(((TT, wT) => TT !== this.playerCells[wT]))
      }
      XW(TT) {
        const wT = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...JN(wT)), this.next = this.pickFrom(null === TT ? [wT[0], wT[1] + 1, wT[2]] : (0, PN.c)(TT), (() => !1)), this.next
      }
      pickFrom(TT, wT) {
        const NT = this.api.getPositionView(this.localPlayerId),
          dT = [NT[0], NT[1] + sw.e.FW * sw.e.playerEyeToHeightRatio, NT[2]],
          yT = nN(this.api, this.localPlayerId),
          {
            cells: rT
          } = this,
          xT = TT => [rT[TT], rT[TT + 1], rT[TT + 2]],
          YT = function(TT, wT, NT, dT, yT, rT) {
            let xT = -1,
              YT = -1,
              GT = 1 / 0;
            for (let oT = 0; oT < TT.length; oT += wT) {
              const wT = (rT(oT) ? 2 : 0) + (dT(oT) ? 1 : 0);
              if (wT < YT || yT(oT)) continue;
              const VT = (TT[oT] + .5 - NT[0]) ** 2 + (TT[oT + 1] + .5 - NT[1]) ** 2 + (TT[oT + 2] + .5 - NT[2]) ** 2;
              (wT > YT || VT < GT) && (xT = oT, YT = wT, GT = VT)
            }
            return xT
          }(rT, 4, TT, (TT => 1 === rT[TT + 3]), (TT => {
            const dT = xT(TT);
            return pN(dT, NT) || this.foreseen.has(dT.join()) || wT(dT)
          }), (TT => function(TT, wT, NT) {
            return (wT[0] + .5 - TT[0]) ** 2 + (wT[1] + .5 - TT[1]) ** 2 + (wT[2] + .5 - TT[2]) ** 2 <= NT ** 2
          }(dT, xT(TT), yT)));
        return -1 === YT ? null : xT(YT)
      }
    }

    function JN(TT) {
      let [wT, NT, dT] = TT;
      const yT = sw.e.WW / 2;
      return [Math.floor(wT), Math.floor(NT), Math.floor(dT), Math.floor(wT - yT), Math.floor(wT + yT), Math.floor(NT + sw.e.FW), Math.floor(dT - yT), Math.floor(dT + yT)]
    }
    class ON {
      constructor(TT, wT, NT) {
        this.api = TT, this.localPlayerId = wT, this.pickNext = NT, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(TT) {
        const [wT, , NT] = TT.cameraDirection, dT = Math.hypot(wT, NT);
        dT > .001 && (this.heading = [wT / dT, NT / dT])
      }
      tapped(TT, wT, NT) {
        const dT = nN(this.api, this.localPlayerId),
          {
            origin: yT,
            direction: rT
          } = this.api.getActionRay(),
          xT = [...yT],
          YT = [
            [xT, [xT[0] + rT[0] * dT, xT[1] + rT[1] * dT, xT[2] + rT[2] * dT]]
          ];
        null !== TT && YT.push([xT, (0, PN.c)(TT)]), this.tap = {
          lines: YT,
          next: wT,
          ms: NT
        }
      }
      filled(TT, wT) {
        this.tap = null, this.turnFrom(TT, wT), this.retry(wT)
      }
      arrived(TT, wT) {
        const {
          tap: NT
        } = this;
        if (null === NT || wT - NT.ms > 1500) return null;
        const dT = (0, PN.c)(TT);
        return (0, PN.e)(NT.next, TT) || NT.lines.some((TT => {
          let [wT, NT] = TT;
          return function(TT, wT, NT) {
            const dT = [NT[0] - wT[0], NT[1] - wT[1], NT[2] - wT[2]],
              yT = [TT[0] - wT[0], TT[1] - wT[1], TT[2] - wT[2]],
              rT = dT[0] ** 2 + dT[1] ** 2 + dT[2] ** 2,
              xT = 0 === rT ? 0 : Math.min(1, Math.max(0, (yT[0] * dT[0] + yT[1] * dT[1] + yT[2] * dT[2]) / rT));
            return Math.hypot(yT[0] - dT[0] * xT, yT[1] - dT[1] * xT, yT[2] - dT[2] * xT)
          }(dT, wT, NT) <= .9
        })) ? (this.tap = null, this.turnFrom(TT, wT), NT.ms) : null
      }
      turnFrom(TT, wT) {
        this.pending = {
          from: TT,
          ms: wT,
          turnMs: Math.max(50, Math.min(250, wT - this.lastFillMs))
        }, this.lastFillMs = wT
      }
      retry(TT) {
        const {
          pending: wT
        } = this;
        if (null === wT) return;
        if (TT - wT.ms > 1500) return void(this.pending = null);
        const NT = this.pickNext((0, PN.c)(wT.from), (TT => (0, PN.e)(TT, wT.from)));
        if (null === NT) return;
        this.pending = null;
        const {
          turning: dT
        } = this;
        if (null !== dT && TT < dT.endMs && (0, PN.e)(dT.to, NT)) return;
        const yT = this.api.getActionRay().origin,
          rT = [NT[0] + .5 - yT[0], NT[1] + .5 - yT[1], NT[2] + .5 - yT[2]],
          xT = Math.hypot(rT[0], rT[2]);
        if (xT < .3) {
          const TT = Math.max(xT, .001);
          rT[0] = this.heading[0] * TT, rT[2] = this.heading[1] * TT
        }
        this.api.turnCamera(rT, wT.turnMs), this.turning = {
          to: NT,
          endMs: TT + wT.turnMs
        }
      }
    }
    class CN {
      constructor(TT, wT, NT, dT) {
        this.api = TT, this.localPlayerId = wT, this.juice = NT, this.tracker = dT, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new aw(TT), this.meshes = new pw.o(TT), this.outline = new aN(TT), this.nextCell = new vN(TT, wT, this.foreseen), this.turn = new ON(TT, wT, ((TT, wT) => this.nextCell.pickFrom(TT, wT)))
      }
      Qh(TT) {
        const wT = "active" === TT[0] ? `${TT[1]}|${TT[3]}|${TT[4]}|${TT[5]}|${TT[6]}` : "";
        if ("active" !== TT[0]) "built" === TT[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , NT, dT, yT, rT] = TT;
          wT !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = NT) : NT === this.layerY ? this.burstUnlisted(dT) : NT > this.layerY && this.finishLayer(NT), this.layerY = NT, this.layerCells.has(NT) || this.layerCells.set(NT, dT.filter(ZN)), this.ghostCells = dT, this.palette = yT, this.occupiedCells = rT
        }
        wT !== this.blueprint && (this.tracker.show("active" === TT[0] && TT[2] ? {
          id: TT[1],
          y: TT[4]
        } : null), this.blueprint = wT, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((TT => this.api.blockNameToBlockId(TT))), this.chunkWatch.watch([...this.ghostCells.filter(ZN), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(TT) {
        this.burstUnlisted([]), TT > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = TT)
      }
      wm() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const TT = performance.now();
        let wT = !1;
        for (const [dT, yT] of this.foreseen) {
          var NT;
          if (TT - yT > 1e3) this.foreseen.delete(dT), wT = !0, (null === (NT = this.lastFilled) || void 0 === NT ? void 0 : NT.join()) === dT && (this.lastFilled = this.lastSeenFilled)
        }(wT || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(TT) {
        const wT = new Set;
        for (let yT = 0; yT < TT.length; yT += 4) wT.add(`${TT[yT]},${TT[yT+1]},${TT[yT+2]}`);
        const NT = [],
          {
            ghostCells: dT
          } = this;
        for (let yT = 0; yT < dT.length; yT += 4) {
          const TT = `${dT[yT]},${dT[yT+1]},${dT[yT+2]}`;
          !wT.has(TT) && this.open.delete(TT) && NT.push(this.filledCell(yT))
        }
        this.burst(NT)
      }
      refresh() {
        const {
          ghostCells: TT,
          palette: wT,
          occupiedCells: NT
        } = this, dT = new pw.l, yT = new Set, rT = [], xT = [];
        let YT = 0;
        for (let GT = 0; GT < TT.length; GT += 4) {
          const [NT, oT, VT, hT] = [TT[GT], TT[GT + 1], TT[GT + 2], TT[GT + 3]], mT = this.api.getBlockId(NT, oT, VT), WT = `${NT},${oT},${VT}`, BT = Kw(this.blockIds[hT], mT);
          !BT && jw(mT) ? dT.add(NT, oT, VT, qw(wT[hT]), pw.h, (0, zw.e)(wT[hT])) : BT ? this.open.has(WT) && rT.push(this.filledCell(GT)) : dT.add(NT, oT, VT, pw.d, pw.b), BT || YT++, !BT && this.api.isBlockInLoadedChunk(NT, oT, VT) && (yT.add(WT), xT.push(NT, oT, VT, jw(mT) ? 0 : 1))
        }
        this.open = yT, this.nextCell.setCells(xT), this.tracker.update(this.layerY, this.topLayerY, YT);
        for (let GT = 0; GT < NT.length; GT += 3) {
          const [TT, wT, yT] = [NT[GT], NT[GT + 1], NT[GT + 2]];
          jw(this.api.getBlockId(TT, wT, yT)) || dT.add(TT, wT, yT, pw.d, pw.b)
        }
        this.meshes.show(dT.toArray()), this.burst(rT), this.showNext(), this.turn.retry(performance.now())
      }
      burst(TT) {
        const wT = performance.now(),
          NT = [];
        for (const [yT, rT, xT] of TT) {
          const TT = [yT, rT, xT];
          this.lastSeenFilled = TT, this.foreseen.delete(TT.join()) || NT.push(TT)
        }
        const dT = this.isHolding(wT);
        for (const yT of NT) {
          if (this.lastFilled = yT, dT && this.pressFilled) {
            this.turn.filled(yT, wT);
            continue
          }
          const TT = this.turn.arrived(yT, wT);
          if (null !== TT) {
            this.pressFilled = dT;
            for (const [wT, NT] of this.foreseen) NT <= TT && this.foreseen.delete(wT)
          }
        }
        this.juice.filled(TT)
      }
      showNext() {
        var TT;
        this.outline.show(null !== (TT = this.aimed) && void 0 !== TT ? TT : this.nextCell.XW(this.lastFilled))
      }
      afterRender(TT) {
        var wT;
        this.turn.look(TT);
        const NT = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === NT ? null : NT.position), this.outline.show(null !== (wT = this.aimed) && void 0 !== wT ? wT : this.nextCell.get())
      }
      isHolding(TT) {
        return null !== this.altMs && TT - this.altMs <= 500
      }
      attemptAltAction(TT) {
        const wT = performance.now();
        if (this.isHolding(wT) || (this.pressFilled = !1), this.altMs = wT, this.pressFilled) return "preventPlacement";
        const NT = this.findAimed(TT);
        if (null !== NT) return this.foreseen.set(NT.join(), wT), this.lastFilled = NT, this.aimed = null, this.showNext(), this.turn.filled(NT, wT), this.pressFilled = !0, "preventPlacement";
        {
          const NT = this.nextCell.get();
          null !== NT && this.turn.tapped(TT, NT, wT)
        }
      }
      holdPressOnEntity() {
        const TT = performance.now();
        this.pressFilled && this.isHolding(TT) && (this.altMs = TT)
      }
      findAimed(TT) {
        return function(TT, wT, NT, dT, yT, rT, xT) {
          const YT = TT.nH(wT),
            GT = null === YT || null === TT.blockNameToBlockId(YT.name, !0) ? null : YT.name,
            oT = TT.getPositionView(wT),
            {
              origin: VT,
              direction: hT
            } = TT.getActionRay(),
            mT = KN(dT, {
              from: VT,
              dir: hT,
              reach: nN(TT, wT),
              solid: NT
            }, (wT => {
              const NT = [dT[wT], dT[wT + 1], dT[wT + 2]];
              return !Kw(yT[dT[wT + 3]], TT.getBlockId(...NT)) && !xT.has(NT.join()) && TT.isBlockInLoadedChunk(...NT) && !pN(NT, oT)
            }), (TT => null === GT || GT === Pw(yT[dT[TT + 3]])), (TT => null !== rT && dT[TT] === rT[0] && dT[TT + 1] === rT[1] && dT[TT + 2] === rT[2]));
          return -1 === mT ? null : [dT[mT], dT[mT + 1], dT[mT + 2]]
        }(this.api, this.localPlayerId, TT, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(TT) {
        const {
          ghostCells: wT
        } = this, [NT, dT, yT] = qw(this.palette[wT[TT + 3]]);
        return [wT[TT], wT[TT + 1], wT[TT + 2], NT, dT, yT]
      }
    }

    function ZN(TT, wT) {
      return wT % 4 !== 3
    }
    class IN {
      constructor(TT) {
        this.api = TT, this.sent = !1
      }
      wm() {
        this.sent || YT.b.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var tN = NT(3777),
      QN = NT(64083);

    function HN(TT, wT, NT) {
      const dT = [255 * TT, 255 * wT, 255 * NT],
        [yT, rT, xT] = dT.map((TT => TT + .4 * (255 - TT)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / QN.c,
        maxLifeTime: .55 / QN.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * QN.c * QN.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...dT, 1],
          maxColor: [yT, rT, xT, 1]
        }, {
          timeFraction: 1,
          minColor: [...dT, 0],
          maxColor: [yT, rT, xT, 0]
        }],
        blendMode: tN.g.Standard
      }
    }
    const Td = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / QN.c,
      maxLifeTime: .9 / QN.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * QN.c * QN.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: tN.g.OneOne
    };
    class wd {
      constructor(TT, wT) {
        this.api = TT, this.localPlayerId = wT, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(TT) {
        if (this.api.particlesEnabled())
          for (const [wT, NT, dT, yT, rT, xT] of TT.slice(0, 3)) {
            const TT = `${yT},${rT},${xT}`;
            let YT = this.chips.get(TT);
            void 0 === YT && (YT = this.api.createParticles(HN(yT, rT, xT), {
              pos: [wT + .5, NT + .5, dT + .5]
            }), this.chips.set(TT, YT));
            for (let wT = 0; wT < 8; wT++) this.setPoint(wT, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            YT.emitPoints([wT + .5, NT + .5, dT + .5], this.points, 8)
          }
      }
      layerDone(TT) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const wT = TT.length / 3;
        if (0 === wT || !this.api.particlesEnabled()) return;
        const NT = Math.min(wT, 48),
          [dT, yT, rT] = [TT[0] + .5, TT[1] + 1, TT[2] + .5];
        let xT = 0;
        for (let YT = 0; YT < NT; YT++) {
          const GT = 3 * Math.floor(YT * wT / NT);
          for (let wT = 0; wT < 2; wT++) this.setPoint(xT++, TT[GT] + Math.random() - dT, TT[GT + 1] + 1 - yT, TT[GT + 2] + Math.random() - rT, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Td, {
          pos: [dT, yT, rT]
        }), this.sparkles.emitPoints([dT, yT, rT], this.points, xT)
      }
      dispose() {
        var TT;
        for (const wT of this.chips.values()) wT.stop();
        this.chips.clear(), null === (TT = this.sparkles) || void 0 === TT || TT.stop(), this.sparkles = null
      }
      setPoint(TT, wT, NT, dT, yT) {
        const rT = 4 * TT;
        this.points[rT] = wT, this.points[rT + 1] = NT, this.points[rT + 2] = dT, this.points[rT + 3] = yT
      }
    }
    const Nd = "SpecialAction1",
      dd = "KeyY",
      yd = "KeyX";

    function rd(TT) {
      let {
        placement: wT
      } = TT;
      const NT = (0, GT.j)(Cw, wT.getView()),
        {
          t: dT
        } = (0, VT.G)(),
        {
          isTouchScreen: yT
        } = (0, YT.i)(["isTouchScreen"]),
        xT = (0, rT.useContext)(fT),
        hT = null !== NT,
        BT = hT && !NT.blocked && !NT.waiting;
      if ((0, DT.e)((TT => hT && !TT.repeat && !(0, MT.isTypingInInput)() && !(0, WT.u)() && !yT), (TT => {
          const NT = function(TT, wT, NT) {
            if (TT === yd) return wT.stop;
            if (TT === dd) return NT ? wT.build : Yd;
            return oT.z[Nd].includes(TT) ? wT.rotate : null
          }(TT.code, wT, BT);
          null !== NT && (TT.stopPropagation(), NT())
        })), !hT) return null;
      let RT = yT ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return NT.blocked ? RT = "plotsGame:placementOffPlot" : NT.toClear > 0 ? RT = "plotsGame:placementClear" : "placeSpot" !== xT.hint && "placeBuild" !== xT.hint || (RT = null), (0, KT.jsx)(FT.g, {
        placement: "bottom",
        children: (0, KT.jsxs)("div", {
          ref: xT.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, KT.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: dT(bT(NT.id).displayName.translationKey)
          }), null !== RT && (0, KT.jsx)("div", {
            className: mT()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: NT.refusals > 0
            }),
            children: dT(RT)
          }, NT.refusals), (0, KT.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, KT.jsxs)(hN.f, {
              onClick: wT.rotate,
              children: [(0, KT.jsx)(xd, {
                noaAction: Nd
              }), dT("plotsGame:placementRotate")]
            }), (0, KT.jsxs)(hN.Q, {
              onClick: wT.stop,
              children: [(0, KT.jsx)(xd, {
                keyCode: yd
              }), dT("general:cancel")]
            }), (0, KT.jsx)("span", {
              ref: xT.buildRef,
              className: mT()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === xT.hint && BT && yT
              }),
              children: (0, KT.jsxs)(hN.m, {
                disabled: !BT,
                onClick: wT.build,
                children: [(0, KT.jsx)(xd, {
                  keyCode: dd
                }), dT("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function xd(TT) {
      return (0, KT.jsx)(AT.b, {
        className: "PlotsPlacementKey",
        ...TT
      })
    }

    function Yd() {}
    var Gd = NT(4026),
      od = NT(37589),
      Vd = NT(2541),
      hd = NT(1487);
    const md = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Wd(TT) {
      let {
        hud: wT
      } = TT;
      const NT = (0, GT.j)(ww, wT.getPlot()),
        [dT, yT] = (0, rT.useState)(null),
        xT = (0, od.E)(dT);
      if ("none" === NT[0]) return null;
      const [, YT, oT, VT, hT, WT] = NT;
      return (0, KT.jsx)("div", {
        className: mT()("PlotsPlotBannerContainer", {
          Below: xT
        }),
        children: (0, KT.jsx)(Bd, {
          plotX: YT,
          plotZ: oT,
          ownerName: VT,
          ownerId: hT,
          relation: WT,
          plaqueRef: yT
        }, `${YT},${oT}`)
      })
    }

    function Bd(TT) {
      var wT, NT;
      let {
        plotX: dT,
        plotZ: yT,
        ownerName: rT,
        ownerId: xT,
        relation: YT,
        plaqueRef: GT
      } = TT;
      const {
        t: oT
      } = (0, VT.G)(), hT = (0, Vd.m)("hiddenPlayerNames"), WT = (0, Vd.m)("players"), BT = null === xT ? null : null !== (wT = null === (NT = WT.byId[xT]) || void 0 === NT ? void 0 : NT.cosmetics) && void 0 !== wT ? wT : null, FT = oT("plotsGame:plotBannerCoords", {
        x: dT,
        z: yT
      }), ST = "own" === YT || null !== rT;
      return (0, KT.jsxs)("div", {
        ref: GT,
        className: mT()("PlotsPlotBanner", {
          Own: "own" === YT,
          Shared: "shared" === YT
        }),
        role: "status",
        children: [(0, KT.jsxs)("span", {
          className: mT()("PlotsPlotBannerSeal", {
            Face: null !== BT
          }),
          children: [null !== BT && (0, KT.jsx)(Gd.d, {
            cosmetics: BT
          }), null === BT && (0, KT.jsx)(RT.d, {
            name: md[YT]
          })]
        }), (0, KT.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, KT.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === YT && oT("plotsGame:plotBannerYours"), "own" !== YT && null !== rT && oT("plotsGame:plotBannerOwner", {
              name: (0, hd.f)(rT, hT)
            }), !ST && FT]
          }), ST && (0, KT.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [FT, "shared" === YT && (0, KT.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: oT("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const Fd = function(TT, wT, NT, dT) {
      let {
        localPlayerId: yT
      } = dT;
      const YT = new yw;
      let GT = null,
        oT = null,
        VT = null,
        hT = null,
        mT = null,
        WT = null;
      const BT = [];
      return {
        onCreate: TT => {
          GT = new wd(TT, yT);
          const wT = new Tw;
          oT = new CN(TT, yT, GT, wT), VT = new Iw(TT, yT), hT = new cT(TT, VT), mT = new VN(TT, yT, oT.nextCell), WT = new IN(TT), BT.push((0, xT.W)((0, rT.createElement)(YN, {
            hud: YT,
            guide: mT,
            tracker: wT,
            placement: VT
          }, (0, rT.createElement)(Wd, {
            hud: YT
          }), (0, rT.createElement)(PT, {
            journal: hT
          }), (0, rT.createElement)(NN, {
            placement: VT
          }), (0, rT.createElement)(rd, {
            placement: VT
          })), {
            content: (0, rT.createElement)(cN, {
              journal: hT,
              hud: YT,
              guide: mT
            })
          }))
        },
        wm: () => {
          WT.wm(), oT.wm(), VT.wm(), hT.wm()
        },
        onPlayerAttemptAltAction: (TT, wT, NT, dT, yT, rT) => {
          if (null !== rT) return void oT.holdPressOnEntity();
          const xT = void 0 === wT ? null : [wT, NT, dT];
          return oT.attemptAltAction(xT)
        },
        onPlayerClickUp: () => {
          oT.endPress()
        },
        onAfterRender: (TT, wT) => {
          VT.afterRender(wT), oT.afterRender(wT), mT.afterRender(wT)
        },
        onClose: () => {
          for (const TT of BT) TT();
          GT.dispose(), oT.dispose(), VT.dispose(), GT = null, oT = null, VT = null, hT = null, mT = null, WT = null
        },
        onReceivedMessageFromServer: (TT, wT) => {
          if ("plotsPlot" === TT) YT.receivePlot(wT);
          else if ("plotsBlueprint" === TT) {
            const TT = wT;
            oT.Qh(TT), VT.Qh(TT)
          } else "plotsJournal" === TT ? hT.Qh(wT) : "plotsJournalOpen" === TT ? hT.openFromServer(wT) : "plotsPreviewEnd" === TT ? VT.endFromServer() : "plotsGuide" === TT ? YT.receiveGuide(wT) : "plotsGuideDone" === TT && YT.receiveGuideDone()
        }
      }
    }
  },
  64083: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => dT,
      e: () => rT
    });
    const dT = 1 / .6,
      yT = {
        kind: "smokePuff"
      };
    class rT {
      constructor(TT, wT, NT) {
        this.style = TT, this.capacity = wT, this.half = NT, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(TT, wT, NT) {
        var dT;
        let yT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (NT === this.lastFrame) return !1;
        if (this.lastFrame = NT, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const rT = null !== (dT = this.particles) && void 0 !== dT ? dT : this.make(TT, wT, NT);
        return rT && (rT.moveTo(wT, this.half), rT.emit(yT)), !0
      }
      make(TT, wT, NT) {
        if (NT - this.failedFrame < this.retryFrames && NT >= this.failedFrame) return null;
        const rT = TT.createParticles(function(TT, wT) {
          var NT;
          const [
            [rT, xT, YT],
            [GT, oT, VT]
          ] = TT.colours, [hT, mT] = "number" === typeof TT.alpha ? [TT.alpha, TT.alpha] : TT.alpha, WT = {
            minColor: [rT, xT, YT, hT],
            maxColor: [GT, oT, VT, mT]
          }, BT = [{
            timeFraction: 0,
            ...WT
          }];
          return TT.hold && BT.push({
            timeFraction: TT.hold,
            ...WT
          }), BT.push({
            timeFraction: 1,
            minColor: [rT, xT, YT, 0],
            maxColor: [GT, oT, VT, 0]
          }), {
            texture: null !== (NT = TT.texture) && void 0 !== NT ? NT : TT.soft ? yT : "square_particle",
            capacity: wT,
            minLifeTime: TT.life[0] / dT,
            maxLifeTime: TT.life[1] / dT,
            minEmitPower: TT.power[0] * dT,
            maxEmitPower: TT.power[1] * dT,
            minSize: TT.size[0],
            maxSize: TT.size[1],
            emitRate: 0,
            gravity: [0, TT.lift * dT * dT, 0],
            dir1: [-TT.spread, 1, -TT.spread],
            dir2: [TT.spread, 1, TT.spread],
            colorGradients: BT,
            blendMode: TT.blendMode
          }
        }(this.style, this.capacity), {
          pos: wT,
          half: this.half
        });
        return rT.isLive() ? (this.retryFrames = 0, this.particles = rT, rT) : (rT.dispose(), this.failedFrame = NT, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var TT;
        null === (TT = this.particles) || void 0 === TT || TT.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  40890: (TT, wT, NT) => {
    NT.d(wT, {
      c: () => xT,
      e: () => YT,
      g: () => GT
    });
    const dT = new Map,
      yT = [];

    function rT() {
      for (const TT of yT) TT()
    }

    function xT(TT) {
      var wT;
      return dT.set(TT, (null !== (wT = dT.get(TT)) && void 0 !== wT ? wT : 0) + 1), rT(), () => {
        const wT = dT.get(TT) - 1;
        0 === wT ? dT.delete(TT) : dT.set(TT, wT), rT()
      }
    }

    function YT() {
      return [...dT.keys()]
    }

    function GT(TT) {
      yT.push(TT)
    }
  },
  37185: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => PT,
      E: () => cT,
      F: () => qT,
      d: () => GT,
      f: () => gT,
      j: () => YT,
      k: () => iT,
      m: () => lT,
      o: () => fT,
      r: () => ET,
      s: () => LT,
      w: () => UT,
      x: () => KT,
      z: () => jT
    });
    var dT = NT(46);
    const yT = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      rT = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xT = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      YT = rT.filter((TT => "docsButton" !== TT)),
      GT = xT.filter((TT => "aiHelperButton" !== TT)),
      oT = "codeEditorTutorials",
      VT = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hT = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let mT = null,
      WT = null;
    const BT = new Set,
      FT = new Set;
    let RT = null;
    const ST = new Set,
      AT = new Set;

    function DT() {
      AT.forEach((TT => {
        TT()
      }))
    }

    function MT() {
      if (!mT) {
        const TT = dT.i.getItem(oT);
        mT = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof TT && null !== TT ? TT : {}
        }
      }
      return mT
    }

    function uT(TT) {
      const wT = MT();
      wT[TT] || (mT = {
        ...wT,
        [TT]: !0
      }, dT.i.setItem(oT, mT))
    }

    function fT(TT) {
      return "docsOverview" === TT ? rT : "aiHelperOverview" === TT ? xT : WT ? yT[WT] : []
    }

    function kT(TT) {
      return ("worldCodeButton" !== TT || !MT().worldCodeIntroShown) && !ST.has(TT)
    }

    function XT(TT) {
      var wT;
      return (null === (wT = RT) || void 0 === wT ? void 0 : wT.name) === TT ? RT.stepsDone : BT
    }

    function UT(TT, wT) {
      if (! function(TT) {
          return RT ? RT.name === TT : "welcome" === TT
        }(TT) || !kT(wT) || XT(TT).has(wT)) return !1;
      if (RT) return !0;
      const NT = VT[wT];
      return NT ? !MT()[NT] || FT.has(wT) : !MT()[hT[TT]]
    }

    function lT(TT) {
      var wT;
      return null !== (wT = fT(TT).find((wT => UT(TT, wT)))) && void 0 !== wT ? wT : null
    }

    function bT(TT) {
      var wT;
      uT(hT[TT]), (null === (wT = RT) || void 0 === wT ? void 0 : wT.name) === TT && (RT = null)
    }

    function gT(TT) {
      const wT = (RT ? [RT.name] : ["welcome", "docsOverview"]).find((wT => lT(wT) === TT));
      if (!wT) return;
      XT(wT).add(TT);
      const NT = VT[TT];
      NT && (uT(NT), RT || FT.add(TT)), null === lT(wT) && bT(wT), DT()
    }

    function eT(TT, wT) {
      const NT = fT(TT),
        dT = XT(TT);
      for (let yT = NT.indexOf(wT) - 1; yT >= 0; yT--)
        if (dT.has(NT[yT]) && kT(NT[yT])) return NT[yT];
      return null
    }

    function LT(TT, wT) {
      return null !== eT(TT, wT)
    }

    function ET(TT, wT) {
      const NT = eT(TT, wT);
      NT && (XT(TT).delete(NT), DT())
    }

    function iT(TT) {
      bT(TT), "welcome" === TT && fT("welcome").forEach((TT => {
        const wT = VT[TT];
        wT && uT(wT)
      })), DT()
    }

    function cT(TT) {
      RT = {
        name: TT,
        stepsDone: new Set
      }, DT()
    }

    function KT() {
      (RT || 0 !== BT.size || 0 !== FT.size) && (RT = null, BT.clear(), FT.clear(), DT())
    }

    function jT(TT, wT) {
      const NT = wT ? TT : WT === TT ? null : WT;
      NT !== WT && (WT = NT, DT())
    }

    function PT(TT, wT) {
      ST.has(TT) === wT && (wT ? ST.delete(TT) : ST.add(TT), DT())
    }

    function qT(TT) {
      return AT.add(TT), () => {
        AT.delete(TT)
      }
    }
  },
  64625: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => xT,
      e: () => hT
    });
    var dT = NT(12068),
      yT = NT(12083),
      rT = NT(12105);
    const xT = [0, 0, 0, 1, 1, 1],
      YT = (0, yT.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      GT = (0, yT.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      oT = (0, yT.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      VT = [0, 1, 2, 3].map((TT => (0, yT.c)((0, yT.l)([
        [3, 2, 0, 5, 7, 3]
      ], TT))));

    function hT(TT) {
      const {
        xR: wT,
        model: NT,
        blockModel: yT,
        meta: hT
      } = dT.i[TT];
      return void 0 !== wT ? wT : "CentreCross" === NT ? YT : null !== yT && void 0 !== yT && yT.startsWith("torch") ? hT.halfblockPlacement === rT.c.side ? VT[hT.rot - 1] : hT.halfblockPlacement === rT.c.top ? oT : GT : xT
    }
  },
  40702: (TT, wT, NT) => {
    function dT(TT, wT) {
      return null === TT || null === wT ? TT === wT : TT[0] === wT[0] && TT[1] === wT[1] && TT[2] === wT[2]
    }

    function yT(TT) {
      return [TT[0] + .5, TT[1] + .5, TT[2] + .5]
    }
    NT.d(wT, {
      c: () => yT,
      e: () => dT
    })
  },
  40729: (TT, wT, NT) => {
    function dT(TT) {
      return TT.includes("Leaf Bed")
    }

    function yT(TT) {
      return / Bed(?: Head)?(?:\||$)/.test(TT) && !dT(TT)
    }

    function rT(TT) {
      return TT.includes(" Strongbed")
    }

    function xT(TT) {
      return dT(TT) || yT(TT) || rT(TT)
    }
    NT.d(wT, {
      e: () => xT,
      i: () => dT,
      j: () => rT,
      k: () => yT
    })
  },
  40726: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => YT
    });
    var dT = NT(40729),
      yT = NT(12068);
    let rT = null;

    function xT() {
      if (null !== rT) return rT;
      const TT = [],
        wT = [],
        NT = [],
        xT = [];
      for (const rT of Object.keys(yT.n))(0, dT.i)(rT) ? TT.push(rT) : (0, dT.k)(rT) && wT.push(rT), (0, dT.j)(rT) && NT.push(rT), (rT.includes(" Bed Head") || rT.includes(" Strongbed Head")) && xT.push(rT);
      return rT = {
        leafBeds: TT,
        woolBeds: wT,
        strongBeds: NT,
        beds: [...TT, ...wT, ...NT],
        bedHeads: xT
      }, rT
    }
    const YT = {
      get leafBeds() {
        return xT().leafBeds
      },
      get woolBeds() {
        return xT().woolBeds
      },
      get strongBeds() {
        return xT().strongBeds
      },
      get beds() {
        return xT().beds
      },
      get bedHeads() {
        return xT().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  64559: TT => {
    TT.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);