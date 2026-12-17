export const id = 29;
export const ids = [29];
export const modules = {
  39120: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => SU,
      g: () => RU,
      j: () => LU,
      k: () => JU
    });
    var nU = eU(1406),
      FU = eU.n(nU),
      OU = eU(70),
      pU = eU(91),
      KU = eU(1868),
      TU = eU(1979),
      wU = eU(1863),
      qU = eU(1637),
      uU = eU(1527),
      AU = eU(39122),
      lU = eU(1435);

    function JU(UU) {
      const [jU, eU] = (0, OU.useState)((() => (0, AU.m)(UU)));
      return (0, OU.useEffect)((() => (eU((0, AU.m)(UU)), (0, AU.I)((() => {
        eU((0, AU.m)(UU))
      })))), [UU]), jU
    }

    function WU(UU, jU) {
      "function" === typeof UU ? UU(jU) : UU && (UU.current = jU)
    }

    function aU(UU) {
      let {
        tutorial: jU,
        step: eU,
        enabled: nU = !0
      } = UU;
      const FU = JU(jU);
      return nU && FU === eU
    }

    function zU(UU, jU) {
      const eU = (0, AU.n)(UU),
        nU = eU.indexOf(jU);
      return !eU.slice(nU + 1).some((jU => (0, AU.v)(UU, jU)))
    }

    function fU(UU, jU, eU, nU) {
      let {
        tutorial: FU,
        step: OU,
        waitForClick: pU = !1,
        onPrevious: KU
      } = UU;
      const TU = jU && (0, AU.s)(FU, OU),
        wU = jU && !zU(FU, OU),
        uU = pU ? nU : eU;
      let lU = null;
      TU ? lU = () => {
        null === KU || void 0 === KU || KU(), (0, AU.q)(FU, OU)
      } : wU && (lU = () => {
        (0, AU.j)(FU)
      }), (0, qU.r)("popup", null !== uU && void 0 !== uU ? uU : eU, lU, jU && null !== uU, null, TU ? void 0 : "controller:menusSkipTutorial")
    }

    function tU(UU) {
      let {
        tutorial: jU,
        step: eU,
        text: nU,
        waitForClick: FU = !1,
        onPrevious: OU
      } = UU;
      const {
        t: pU
      } = (0, uU.P)(), KU = zU(jU, eU);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialStepText",
          children: nU
        }), (0, lU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.s)(jU, eU) && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === OU || void 0 === OU || OU(), (0, AU.q)(jU, eU)
            },
            children: pU("tutorial:back")
          }), !FU && (0, lU.jsx)(TU.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.c)(eU)
            },
            padDefaultFocus: !0,
            children: pU(KU ? "tutorial:done" : "tutorial:next")
          }), !KU && (0, lU.jsx)(TU.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.j)(jU)
            },
            children: pU("tutorial:skip")
          })]
        })]
      })
    }
    const HU = 6;

    function DU(UU) {
      let {
        rect: jU,
        margin: eU
      } = UU;
      const nU = Math.max(0, jU.top - eU),
        FU = jU.bottom + eU,
        OU = Math.max(0, jU.left - eU),
        pU = jU.right + eU;
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: FU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: 0,
            width: OU,
            height: FU - nU
          }
        }), (0, lU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: nU,
            left: pU,
            right: 0,
            height: FU - nU
          }
        })]
      })
    }

    function RU(UU) {
      let {
        target: jU,
        placement: eU,
        boxRef: nU,
        className: TU,
        spotlight: qU = !0,
        spotlightMargin: uU = HU,
        children: AU
      } = UU;
      const {
        getArrowProps: JU,
        getTooltipProps: WU,
        setTooltipRef: aU,
        setTriggerRef: zU,
        update: fU
      } = (0, KU.b)({
        placement: eU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uU]
      });
      (0, OU.useLayoutEffect)((() => {
        zU(jU)
      }), [jU, zU]);
      const tU = function(UU, jU) {
        const [eU, nU] = (0, OU.useState)(null);
        return (0, OU.useEffect)((() => {
          if (!jU || !UU) return void nU(null);
          let eU = 0,
            FU = null;
          const OU = () => {
            const jU = UU.getBoundingClientRect();
            FU && jU.left === FU.left && jU.top === FU.top && jU.width === FU.width && jU.height === FU.height || (FU = jU, nU(jU)), eU = requestAnimationFrame(OU)
          };
          return OU(), () => {
            cancelAnimationFrame(eU)
          }
        }), [UU, jU]), eU
      }(jU, qU);
      (0, OU.useEffect)((() => {
        null === fU || void 0 === fU || fU()
      }), [tU, fU]), (0, OU.useEffect)((() => {
        if (qU || !jU || !fU) return;
        const UU = new ResizeObserver((() => {
          fU()
        }));
        return UU.observe(jU), jU.parentElement && UU.observe(jU.parentElement), () => {
          UU.disconnect()
        }
      }), [jU, qU, fU]), (0, OU.useEffect)((() => {
        qU && (null === jU || void 0 === jU || jU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [jU, qU]);
      const RU = (0, OU.useCallback)((UU => {
        aU(UU), nU && (nU.current = UU)
      }), [aU, nU]);
      return (0, pU.createPortal)((0, lU.jsxs)(lU.Fragment, {
        children: [tU && (0, lU.jsx)(DU, {
          rect: tU,
          margin: uU
        }), (0, lU.jsxs)("div", {
          ref: RU,
          ...WU({
            className: FU()("tooltip-container SmallTextLight TutorialStep", TU)
          }),
          children: [AU, (0, lU.jsx)("div", {
            ...JU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, wU.j)())
    }
    const LU = (0, OU.forwardRef)((function(UU, jU) {
      let {
        placement: eU = "right",
        children: nU,
        ...FU
      } = UU;
      const pU = aU(FU),
        KU = (0, OU.useRef)(null),
        TU = (0, OU.useRef)(null);
      fU(FU, pU, KU, TU);
      const [wU, qU] = (0, OU.useState)(null), uU = nU.ref, AU = (0, OU.useCallback)((UU => {
        TU.current = UU, qU(UU), WU(jU, UU), WU(uU, UU)
      }), [jU, uU]);
      return (0, lU.jsxs)(lU.Fragment, {
        children: [(0, OU.cloneElement)(nU, {
          ref: AU
        }), pU && (0, lU.jsx)(RU, {
          target: wU,
          placement: eU,
          boxRef: KU,
          children: (0, lU.jsx)(tU, {
            ...FU
          })
        })]
      })
    }));

    function SU(UU) {
      const jU = aU(UU),
        eU = (0, OU.useRef)(null);
      return fU(UU, jU, eU, null), jU ? (0, pU.createPortal)((0, lU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, lU.jsx)("div", {
          ref: eU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, lU.jsx)(tU, {
            ...UU
          })
        })
      }), (0, wU.j)()) : null
    }
  },
  66960: (UU, jU, eU) => {
    eU.d(jU, {
      d: () => KU,
      e: () => TU,
      i: () => pU,
      m: () => wU,
      q: () => qU
    });
    var nU = eU(66968),
      FU = eU(66388);
    const OU = .35,
      pU = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      KU = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      TU = [.95, .2, .15];
    class wU {
      constructor() {
        this.groups = []
      }
      add(UU, jU, eU, FU, OU) {
        let pU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : nU.e;
        for (const nU of this.groups)
          if (AU(nU, FU, OU)) return nU.cells.push(UU, jU, eU), void nU.boxes.push(pU);
        this.groups.push({
          rgb: FU,
          look: OU,
          cells: [UU, jU, eU],
          boxes: [pU]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class qU {
      constructor(UU) {
        this.api = UU, this.shown = []
      }
      show(UU) {
        const jU = [];
        for (const eU of UU) {
          const UU = this.shown.findIndex((UU => {
            let {
              group: jU
            } = UU;
            return AU(jU, eU.rgb, eU.look) && lU(jU, eU)
          })); - 1 === UU ? jU.push(this.build(eU)) : (jU.push(this.shown[UU]), this.shown.splice(UU, 1))
        }
        this.dispose(), this.shown = jU
      }
      dispose() {
        for (const {
            meshes: UU
          }
          of this.shown)
          for (const jU of UU) this.api.disposeGameMesh(jU);
        this.shown = []
      }
      build(UU) {
        const {
          rgb: jU,
          look: eU,
          boxes: nU
        } = UU, pU = [jU[0] + (1 - jU[0]) * OU, jU[1] + (1 - jU[1]) * OU, jU[2] + (1 - jU[2]) * OU], KU = [this.buildMesh(UU.cells, jU, eU.alpha, ((UU, jU, FU, OU) => {
          uU(UU, jU, FU, nU[OU], eU.size, !1)
        })), this.buildMesh(UU.cells, pU, eU.alpha, ((UU, jU, FU, OU) => {
          uU(UU, jU, FU, nU[OU], eU.size, !0)
        }))];
        return eU.crossed && KU.push(this.buildMesh(UU.cells, jU, .9, ((UU, jU, nU) => {
          (0, FU.i)(UU, jU, nU, eU.size + .01, .12)
        }))), {
          group: UU,
          meshes: KU
        }
      }
      buildMesh(UU, jU, eU, nU) {
        const FU = [UU[0], UU[1], UU[2]],
          OU = [],
          pU = [];
        for (let KU = 0; KU < UU.length; KU += 3) nU(OU, pU, [UU[KU] - FU[0] + .5, UU[KU + 1] - FU[1] + .5, UU[KU + 2] - FU[2] + .5], KU / 3);
        return this.api.createGameMesh({
          positions: OU,
          indices: pU
        }, {
          rgb: [jU[0], jU[1], jU[2]],
          alpha: eU
        }, FU)
      }
    }

    function uU(UU, jU, eU, nU, OU, pU) {
      for (let KU = 0; KU < nU.length; KU += 6) {
        const TU = [0, 0, 0],
          wU = [0, 0, 0];
        for (let UU = 0; UU < 3; UU++) TU[UU] = eU[UU] + ((nU[KU + UU] + nU[KU + UU + 3]) / 2 - .5) * OU, wU[UU] = (nU[KU + UU + 3] - nU[KU + UU]) * OU;
        (0, FU.e)(UU, jU, TU, wU, pU)
      }
    }

    function AU(UU, jU, eU) {
      return UU.rgb[0] === jU[0] && UU.rgb[1] === jU[1] && UU.rgb[2] === jU[2] && UU.look === eU
    }

    function lU(UU, jU) {
      if (UU.cells.length !== jU.cells.length) return !1;
      for (let eU = 0; eU < UU.cells.length; eU++)
        if (UU.cells[eU] !== jU.cells[eU]) return !1;
      return UU.boxes.every(((UU, eU) => UU === jU.boxes[eU]))
    }
  },
  66977: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => zn
    });
    const nU = [0, 90, 180, 270],
      FU = "plotsBlueprintRequest";
    var OU = eU(70),
      pU = eU(4375),
      KU = eU(15),
      TU = eU(1970),
      wU = eU(2656),
      qU = eU(1527),
      uU = eU(1406),
      AU = eU.n(uU),
      lU = eU(2228),
      JU = eU(42903),
      WU = eU(42433),
      aU = eU(1899),
      zU = eU(2841),
      fU = eU(2650),
      tU = eU(6556),
      HU = eU(2427);

    function DU() {}
    const RU = (0, OU.createContext)({
      hint: null,
      journalRef: DU,
      placementCardRef: DU,
      buildRef: DU
    });
    var LU = eU(22);
    const SU = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      cU = {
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
      NU = ["small", "medium", "large"].flatMap((UU => SU.flat().filter((jU => cU[jU].tier === UU))));

    function XU(UU) {
      return cU[UU]
    }
    const oU = new Map(SU.flatMap((UU => UU.slice(1).map(((jU, eU) => [jU, UU[eU]])))));

    function EU(UU) {
      var jU;
      return null !== (jU = oU.get(UU)) && void 0 !== jU ? jU : null
    }
    const BU = {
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

    function ZU(UU, jU) {
      const eU = new Set(UU),
        nU = function(UU) {
          const jU = new Set(UU);
          return new Set(NU.filter((UU => {
            const eU = EU(UU);
            return null === eU || jU.has(eU)
          })))
        }(eU);
      return NU.map((UU => {
        const FU = UU === jU;
        if (eU.has(UU)) return {
          id: UU,
          active: FU,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const OU = BU[UU],
          pU = void 0 === OU || OU.firstBuild && eU.size > 0 ? null : OU.key;
        return nU.has(UU) ? {
          id: UU,
          active: FU,
          note: pU,
          state: "open",
          unlockedBy: null
        } : {
          id: UU,
          active: FU,
          note: pU,
          state: "locked",
          unlockedBy: EU(UU)
        }
      }))
    }
    const rU = "plotsJournalChanged";
    class YU {
      constructor(UU, jU) {
        this.api = UU, this.placement = jU, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Hu(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = UU => {
          this.placement.start(UU), (0, pU.m)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(FU, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Gu(UU) {
        let [, jU, eU] = UU;
        this.pages = ZU(jU, eU), LU.m.Au(rU, this.pages, !0)
      }
      openFromServer(UU) {
        let [, jU] = UU;
        this.openRequested = jU, this.yu()
      }
      yu() {
        const UU = this.openRequested;
        null === UU || KU.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, lU.s)() || (0, HU.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = UU, (0, pU.A)()))
      }
      Hu(UU) {
        this.reported.has(UU) || (this.reported.add(UU), this.api.sendMessageToServer(FU, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: UU
        }))
      }
    }
    var IU = eU(1435);
    const GU = "KeyJ";

    function hU(UU) {
      let {
        journal: jU
      } = UU;
      const eU = (0, TU.i)(rU, jU.getPages()),
        {
          isTouchScreen: nU
        } = (0, KU.p)(["isTouchScreen"]),
        {
          t: FU
        } = (0, qU.P)(),
        wU = (0, OU.useContext)(RU),
        uU = null !== eU;
      return (0, OU.useEffect)((() => uU ? (0, JU.c)(GU) : void 0), [uU]), (0, tU.b)((UU => uU && UU.code === GU && !UU.repeat && !(0, HU.isTypingInInput)()), (UU => {
        (0, lU.W)(UU, !0, pU.A)
      })), null === eU ? null : (0, IU.jsx)(WU.g, {
        placement: "topRight",
        children: (0, IU.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, IU.jsxs)("button", {
            ref: wU.journalRef,
            type: "button",
            className: AU()("PlotsJournalButton SmallTextBold", {
              Touch: nU
            }),
            onClick: pU.A,
            children: [(0, IU.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, IU.jsx)(zU.c, {
                itemName: "Book",
                amount: 0
              })
            }), FU("plotsGame:journalButton"), !nU && (0, IU.jsx)(fU.d, {
              className: "PlotsJournalButtonKey",
              keyCode: GU
            }), "openJournal" === wU.hint && (0, IU.jsx)(aU.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var VU = eU(9945);
    const yU = [0, 90, 180, 270],
      iU = /^(meta\|rot\d)\|([lrud]+)$/,
      gU = "nesw",
      QU = /^meta\|([nesw]*)\|?(Stacked)?$/,
      CU = function(UU) {
        const jU = new WeakMap;
        return (eU, nU) => {
          let FU = jU.get(eU);
          return void 0 === FU && (FU = UU(eU, nU), jU.set(eU, FU)), FU
        }
      }((UU => new mU(UU)));
    class mU {
      constructor(UU) {
        this.blockMetadata = UU, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const jU = new Set(Object.keys(UU).map((jU => UU[jU].id)));
        jU.add(0), this.maxBlockId = Math.max(...jU)
      }
      static
      for (UU) {
        return CU(UU)
      }
      getBlockIdMapping(UU, jU) {
        const eU = this.getBlockIdMappingKey(UU, jU);
        let nU = this.blockIdMappings.get(eU);
        return void 0 === nU && yU.includes(UU) && (nU = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, UU, jU), this.blockIdMappings.set(eU, nU)), nU
      }
      turnBlockId(UU, jU, eU) {
        return this.mapBlockId(this.blockMetadata[UU], jU, this.getRotationMapping(jU, eU), eU)
      }
      getBlockIdMappingKey(UU, jU) {
        return `r${UU}|m${Number(jU)}`
      }
      createBlockIdMapping(UU, jU, eU, nU) {
        const FU = new Uint16Array(jU + 1),
          OU = this.getRotationMapping(eU, nU);
        for (const pU in UU) {
          const jU = UU[pU];
          FU[jU.id] = this.mapBlockId(jU, eU, OU, nU)
        }
        return FU
      }
      getRotationMapping(UU, jU) {
        const eU = Math.round(UU / 90),
          nU = new Uint8Array(4);
        for (let FU = 0; FU < 4; FU++) nU[FU] = (4 + FU - eU) % 4;
        if (jU) {
          let UU = nU[0];
          nU[0] = nU[1], nU[1] = UU, UU = nU[2], nU[2] = nU[3], nU[3] = UU
        }
        return nU
      }
      mapBlockId(UU, jU, eU, nU) {
        var FU;
        const {
          blockMetadata: OU
        } = this, pU = Math.round(jU / 90), {
          id: KU,
          meta: TU
        } = UU, {
          rot: wU,
          rootName: qU,
          metaStr: uU
        } = TU;
        let AU;
        const [, lU, JU] = null !== (FU = QU.exec(uU)) && void 0 !== FU ? FU : [];
        if (void 0 !== lU) {
          var WU, aU;
          AU = null !== (WU = null === (aU = OU[`${qU}|meta|${[gU.split("").filter(((UU,jU)=>lU.split("").some((UU=>{const eU=gU.indexOf(UU);return((nU?3-eU:eU)+pU)%4===jU})))).join(""),JU].filter(Boolean).join("|")}`]) || void 0 === aU ? void 0 : aU.id) && void 0 !== WU ? WU : KU
        } else if (null === wU) AU = KU;
        else {
          var zU, fU, tU;
          const UU = eU[wU - 1] + 1;
          let jU = uU.replace(`rot${wU}`, `rot${UU}`);
          nU && TU.stairsCorner && (jU = jU.replace(/(Left|Right)$/, (UU => "Left" === UU ? "Right" : "Left"))), nU && "Chest" === qU && (jU = jU.replace(/\|(left|right)$/, ((UU, jU) => "left" === jU ? "|right" : "|left"))), nU && "door" === (null === (zU = OU[qU]) || void 0 === zU ? void 0 : zU.model) && (jU = jU.endsWith("|right") ? jU.slice(0, -6) : `${jU}|right`);
          const FU = iU.exec(jU);
          if (nU && null !== FU) {
            const UU = "lrud".split("").filter((UU => FU[2].includes("l" === UU ? "r" : "r" === UU ? "l" : UU)));
            jU = `${FU[1]}|${UU.join("")}`
          }
          const pU = `${qU}|${jU}`;
          if (AU = null !== (fU = null === (tU = OU[pU]) || void 0 === tU ? void 0 : tU.id) && void 0 !== fU ? fU : null, null === AU) {
            const UU = OU[qU];
            AU = UU.rootMetaDesc === pU ? UU.id : KU
          }
        }
        return AU
      }
    }

    function kU(UU, jU, eU) {
      let {
        xRotationMappedOrigin: nU,
        shouldSwapXZ: FU
      } = eU;
      const OU = FU ? jU : UU;
      return null === nU ? OU : nU - OU
    }

    function sU(UU, jU, eU) {
      let {
        zRotationMappedOrigin: nU,
        shouldSwapXZ: FU
      } = eU;
      const OU = FU ? UU : jU;
      return null === nU ? OU : nU - OU
    }
    const bU = {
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
      MU = new Map;

    function xU(UU, jU) {
      const eU = `${UU}|${jU}`;
      let nU = MU.get(eU);
      if (void 0 === nU) {
        const {
          size: FU,
          palette: OU,
          layers: pU
        } = bU[UU], KU = 90 === jU || 270 === jU, [TU, wU] = KU ? [FU[2], FU[0]] : [FU[0], FU[2]], qU = function(UU, jU, eU) {
          let nU = null,
            FU = null,
            OU = !1;
          switch (UU) {
            case 0:
              break;
            case 90:
              nU = jU - 1, OU = !0;
              break;
            case 180:
              nU = jU - 1, FU = eU - 1;
              break;
            case 270:
              FU = eU - 1, OU = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${UU}`)
          }
          return {
            xRotationMappedOrigin: nU,
            zRotationMappedOrigin: FU,
            shouldSwapXZ: OU
          }
        }(jU, TU, wU), uU = mU.for(VU.j), AU = OU.map((UU => (0, VU.f)(uU.turnBlockId((0, VU.m)(UU), jU, !1)))), lU = [];
        pU.forEach(((UU, jU) => {
          UU.split(" ").forEach(((UU, eU) => {
            for (let nU = 0; nU < UU.length; nU++)
              if ("." !== UU[nU]) {
                const FU = [kU(nU, eU, qU), jU, sU(nU, eU, qU)];
                lU.push({
                  offset: FU,
                  block: AU[UU.charCodeAt(nU) - "a".charCodeAt(0)]
                })
              }
          }))
        })), nU = {
          size: [TU, FU[1], wU],
          cells: lU
        }, MU.set(eU, nU)
      }
      return nU
    }
    const vU = "plotsBuildProgressChanged",
      PU = new Map;

    function dU(UU, jU, eU) {
      let nU = 0,
        FU = 0;
      return function(UU) {
        let jU = PU.get(UU);
        if (void 0 === jU) {
          const nU = [];
          for (const {
              offset: jU
            }
            of xU(UU, 0).cells) {
            var eU;
            nU[jU[1]] = (null !== (eU = nU[jU[1]]) && void 0 !== eU ? eU : 0) + 1
          }
          jU = nU, PU.set(UU, jU)
        }
        return jU
      }(UU).forEach(((UU, eU) => {
        nU += UU, eU > jU && (FU += UU)
      })), {
        id: UU,
        filled: nU - FU - eU,
        total: nU
      }
    }
    class Uj {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(UU) {
        this.shown = UU, this.topOpen = 0, null === UU && this.Au(null)
      }
      update(UU, jU, eU) {
        const nU = this.shown;
        null !== nU && (UU >= jU && (this.topOpen = eU), this.Au(dU(nU.id, jU - nU.y, UU >= jU ? eU : this.topOpen + eU)))
      }
      Au(UU) {
        const jU = this.progress;
        (null === UU || void 0 === UU ? void 0 : UU.id) === (null === jU || void 0 === jU ? void 0 : jU.id) && (null === UU || void 0 === UU ? void 0 : UU.filled) === (null === jU || void 0 === jU ? void 0 : jU.filled) && (null === UU || void 0 === UU ? void 0 : UU.total) === (null === jU || void 0 === jU ? void 0 : jU.total) || (this.progress = UU, LU.m.Au(vU, UU, !0))
      }
    }
    const jj = "plotsPlotChanged",
      ej = "plotsGuideChanged",
      nj = "plotsGuideDone";
    class Fj {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(UU) {
        this.plot = UU, LU.m.Au(jj, UU, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(UU) {
        this.guide = UU, LU.m.Au(ej, UU, !0)
      }
      receiveGuideDone() {
        LU.m.Au(nj, void 0, !0)
      }
    }
    var Oj = eU(1637),
      pj = eU(66890),
      Kj = eU(39120),
      Tj = eU(1995);

    function wj(UU) {
      let {
        onSkip: jU,
        className: eU
      } = UU;
      const {
        t: nU
      } = (0, qU.P)();
      return (0, IU.jsx)("button", {
        type: "button",
        className: AU()("PlotsGuideSkipButton", eU),
        ...(0, Tj.h)(jU, "pointerup"),
        children: nU("tutorial:skip")
      })
    }

    function qj(UU) {
      let {
        target: jU,
        placement: eU,
        spotlight: nU = null,
        children: FU
      } = UU;
      const {
        t: pU
      } = (0, qU.P)(), KU = (0, OU.useRef)(jU);
      return KU.current = jU, (0, Oj.r)("popup", KU, null === nU ? null : nU.onSkip, null !== nU, null, "controller:menusSkipTutorial"), (0, IU.jsxs)(Kj.g, {
        target: jU,
        placement: eU,
        className: AU()("PlotsGuideBubble", {
          Passive: null === nU
        }),
        spotlight: null !== nU,
        spotlightMargin: 30,
        children: [(0, IU.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, IU.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: pj,
            alt: "",
            draggable: !1
          }), (0, IU.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: pU("plotsGame:maverickName")
          }), null !== nU && (0, IU.jsx)(wj, {
            onSkip: nU.onSkip
          })]
        }), (0, IU.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: FU
        })]
      })
    }

    function uj(UU) {
      let {
        className: jU,
        icon: eU,
        title: nU,
        children: FU
      } = UU;
      return (0, IU.jsxs)("div", {
        className: AU()("PlotsCard", jU),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, IU.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, IU.jsx)(aU.c, {
            name: eU
          })
        }), (0, IU.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, IU.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: nU
          }), FU]
        })]
      })
    }

    function Aj(UU) {
      let {
        progress: jU,
        goal: eU
      } = UU;
      const nU = Math.min(jU, eU);
      return (0, IU.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, IU.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": eU,
          "aria-valuenow": nU,
          children: (0, IU.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${nU/eU})`
            }
          })
        }), (0, IU.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [nU, "/", eU]
        })]
      })
    }

    function lj(UU) {
      let {
        progress: jU,
        guide: eU
      } = UU;
      const {
        t: nU
      } = (0, qU.P)(), {
        isTouchScreen: FU
      } = (0, KU.p)(["isTouchScreen"]), OU = jU.filled < 5;
      return (0, IU.jsxs)(IU.Fragment, {
        children: [(OU || jU.total - jU.filled <= 5) && (0, IU.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, IU.jsx)("div", {
            ref: eU.bindHand,
            className: "PlotsGuideHand",
            children: (0, IU.jsx)(aU.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, IU.jsx)(WU.g, {
          placement: "bottom",
          children: (0, IU.jsxs)(uj, {
            icon: "hammer",
            title: nU(XU(jU.id).displayName.translationKey),
            children: [OU && (0, IU.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: FU ? nU("plotsGame:guideBuildTouch") : Jj(nU)
            }), (0, IU.jsx)(Aj, {
              progress: jU.filled,
              goal: jU.total
            })]
          })
        })]
      })
    }

    function Jj(UU) {
      const jU = wU.x["alt-fire"][0];
      return "Mouse3" === jU ? UU("plotsGame:guideBuildRightClick") : UU("plotsGame:guideBuildKeys", {
        key: (0, wU.o)(jU)
      })
    }

    function Wj() {
      return (0, IU.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, IU.jsx)(aU.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var aj = eU(1414),
      zj = eU(1424),
      fj = eU(1666),
      tj = eU(5438),
      Hj = eU(46763),
      Dj = eU(45894),
      Rj = eU(45689),
      Lj = eU(42733),
      Sj = eU(9975),
      cj = eU(9993),
      Nj = eU(474),
      Xj = eU(45605);
    const oj = new Map([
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
      Ej = [...Lj.e.blockRemoveActionRoots, ...Rj.e, ...Sj.g, "Board", "Code Block", "Custom Lobby Block"],
      Bj = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let Zj = null;

    function rj() {
      return Zj ??= function() {
        const UU = Yj(),
          jU = Math.max(...UU.map((UU => VU.j[UU].id))) + 1,
          eU = new Int32Array(jU),
          nU = new Int32Array(jU),
          FU = new Uint8Array(jU).fill(1),
          OU = new Uint8Array(jU),
          pU = new Uint8Array(jU),
          KU = new Array(jU).fill("Air"),
          TU = new Map,
          wU = UU => {
            let jU = TU.get(UU);
            return void 0 === jU && (jU = TU.size + 1, TU.set(UU, jU)), jU
          },
          qU = new Set(Ej);
        for (const AU of UU) {
          var uU;
          const {
            id: UU,
            meta: jU,
            altActionable: TU,
            canBePlacedOver: lU
          } = VU.j[AU];
          eU[UU] = wU(Ij(AU));
          const JU = jU.stairsCorner;
          if (null === JU) nU[UU] = eU[UU];
          else {
            const eU = JU.endsWith("Right");
            nU[UU] = wU(`${jU.rootName}|rot${eU?jU.rot%4+1:jU.rot}|${jU.halfblockPlacement}|${JU.replace("Right","Left")}`)
          }
          FU[UU] = lU ? 1 : 0, OU[UU] = TU || null !== jU.open || AU in Xj.c || qU.has(jU.rootName) || void 0 !== (0, Rj.f)(jU.rootName) ? 1 : 0;
          const {
            rootName: WU
          } = jU;
          pU[UU] = null !== jU.open || Rj.e.includes(WU) || WU.includes("Bookshelf") || WU.includes("Mailbox") ? 1 : 0, KU[UU] = null !== (uU = (0, Dj.h)(UU)) && void 0 !== uU ? uU : WU
        }
        return {
          kinds: eU,
          shapes: nU,
          empty: FU,
          inUse: OU,
          ownAltActionMessage: pU,
          placingItems: KU
        }
      }(), Zj
    }

    function Yj() {
      return Object.keys(VU.j).filter((UU => VU.j[UU].name === UU))
    }

    function Ij(UU) {
      var jU;
      const eU = VU.j[UU],
        {
          rootName: nU,
          rot: FU
        } = eU.meta,
        [, ...OU] = (null !== (jU = eU.rootMetaDesc) && void 0 !== jU ? jU : UU).split("|"),
        pU = OU.filter((UU => !("meta" === UU || Bj.test(UU) || (0, cj.t)(eU) && /^[nesw]+$/.test(UU) || "single" === UU && !0 === VU.j[nU].connectedTexture || Sj.g.includes(nU) && /^[lrud]+$/.test(UU) || Nj.y.includes(nU) && /^(left|right)$/.test(UU))));
      return [nU, ...pU].map((UU => "fenceGate" === eU.model && UU === `rot${FU}` ? "rot" + ((FU - 1) % 2 + 1) : UU)).join("|")
    }

    function Gj(UU, jU) {
      const {
        kinds: eU,
        shapes: nU
      } = rj();
      return eU[UU] === eU[jU] || nU[UU] === nU[jU]
    }

    function hj(UU) {
      return 1 === rj().empty[UU]
    }

    function Vj(UU) {
      return rj().placingItems[UU]
    }

    function yj(UU) {
      return oj.get(VU.j[UU].meta.rootName)
    }
    var ij = eU(66968),
      gj = eU(938);
    class Qj {
      constructor(UU) {
        this.api = UU, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(UU) {
        const jU = gj.g.ou;
        this.chunks = [];
        for (let eU = 0; eU < UU.length; eU += 3) {
          const nU = Math.floor(UU[eU] / jU),
            FU = Math.floor(UU[eU + 1] / jU),
            OU = Math.floor(UU[eU + 2] / jU);
          this.watches(nU, FU, OU) || this.chunks.push(nU, FU, OU)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const UU = performance.now();
        if (UU - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = UU;
        let jU = !1;
        for (let eU = 0; eU < this.chunks.length; eU += 3) {
          const UU = this.api.getChunkVersion(this.chunks[eU], this.chunks[eU + 1], this.chunks[eU + 2]);
          this.versions[eU / 3] !== UU && (this.versions[eU / 3] = UU, jU = !0)
        }
        return jU
      }
      watches(UU, jU, eU) {
        for (let nU = 0; nU < this.chunks.length; nU += 3)
          if (this.chunks[nU] === UU && this.chunks[nU + 1] === jU && this.chunks[nU + 2] === eU) return !0;
        return !1
      }
    }
    var Cj = eU(66960);

    function mj(UU, jU, eU, nU, FU) {
      if (!UU.isBlockInLoadedChunk(jU, nU - 6, eU) || !UU.isBlockInLoadedChunk(jU, nU + 6 + FU, eU) || !UU.canModifyBlockAt(jU, nU, eU)) return NaN;
      let OU = nU - 1;
      if (0 !== UU.getBlockId(jU, OU, eU)) {
        for (; OU < nU + 6 && 0 !== UU.getBlockId(jU, OU + 1, eU);) OU++;
        return OU
      }
      for (; OU > nU - 6;)
        if (OU--, 0 !== UU.getBlockId(jU, OU, eU)) return OU;
      return NaN
    }

    function kj(UU, jU, eU, nU, FU) {
      let OU = 0;
      for (let pU = nU + 1; pU <= nU + FU; pU++) 0 !== UU.getBlockId(jU, pU, eU) && OU++;
      return OU
    }

    function sj(UU) {
      const jU = new Map;
      for (const pU of UU) {
        var eU;
        if (Number.isNaN(pU)) return null;
        jU.set(pU, (null !== (eU = jU.get(pU)) && void 0 !== eU ? eU : 0) + 1)
      }
      let nU = NaN,
        FU = 0;
      for (const [pU, KU] of jU)(KU > FU || KU === FU && pU < nU) && (nU = pU, FU = KU);
      let OU = 0;
      for (const pU of UU) OU += Math.abs(pU - nU);
      return OU
    }

    function bj(UU, jU, eU, nU) {
      const {
        eye: FU,
        forward: OU,
        tanHalfFovX: pU,
        tanHalfFovY: KU
      } = UU, [TU, wU] = function(UU) {
        let [jU, eU, nU] = UU;
        const FU = Math.hypot(jU, nU),
          [OU, pU] = [nU / FU, -jU / FU];
        return [
          [OU, 0, pU],
          [eU * pU, nU * OU - jU * pU, -eU * OU]
        ]
      }(OU), [qU, uU] = [jU * pU, eU * KU], AU = OU[0] + qU * TU[0] + uU * wU[0], lU = OU[1] + uU * wU[1], JU = OU[2] + qU * TU[2] + uU * wU[2], WU = (nU - FU[1]) / lU;
      return WU > 0 && WU < 1 / 0 ? [FU[0] + WU * AU, FU[2] + WU * JU] : null
    }
    const Mj = "plotsBlueprintPlacementChanged",
      xj = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class vj {
      constructor(UU, jU) {
        this.api = UU, this.localPlayerId = jU, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = UU => {
          var jU, eU, nU, OU;
          const pU = null !== (jU = null === (eU = this.placing) || void 0 === eU ? void 0 : eU.rotation) && void 0 !== jU ? jU : 0,
            {
              size: KU
            } = xU(UU, pU),
            TU = this.api.jR(this.localPlayerId),
            [wU, qU] = null !== (nU = null !== (OU = function(UU, jU, eU, nU) {
              const [FU, OU, pU] = jU, [KU, TU, wU] = [Math.floor(eU[0]), Math.floor(eU[1]), Math.floor(eU[2])], qU = 6 + Math.max(FU, pU) / 2, [uU, AU] = [Math.ceil(qU + FU / 2), Math.ceil(qU + pU / 2)], [lU, JU] = [KU - uU, wU - AU], [WU, aU] = [2 * uU + 1, 2 * AU + 1], zU = new Float64Array(WU * aU), fU = new Uint16Array(WU * aU);
              for (let LU = 0; LU < WU; LU++)
                for (let jU = 0; jU < aU; jU++) {
                  const eU = mj(UU, lU + LU, JU + jU, TU, OU);
                  zU[LU * aU + jU] = eU, Number.isNaN(eU) || (fU[LU * aU + jU] = kj(UU, lU + LU, JU + jU, eU, OU))
                }
              const tU = Math.hypot(nU[0], nU[2]),
                HU = [];
              let DU = null,
                RU = 1 / 0;
              for (let LU = 0; LU + FU <= WU; LU++)
                for (let UU = 0; UU + pU <= aU; UU++) {
                  const [jU, OU] = [lU + LU, JU + UU], [TU, uU] = [jU + FU / 2 - eU[0], OU + pU / 2 - eU[2]], AU = Math.hypot(TU, uU);
                  if (AU > qU || KU >= jU - 2 && KU < jU + FU + 2 && wU >= OU - 2 && wU < OU + pU + 2) continue;
                  HU.length = 0;
                  let WU = 0;
                  for (let eU = 0; eU < FU; eU++)
                    for (let jU = 0; jU < pU; jU++) HU.push(zU[(LU + eU) * aU + UU + jU]), WU += fU[(LU + eU) * aU + UU + jU];
                  const SU = sj(HU);
                  if (null === SU) continue;
                  const cU = AU + 3 * (SU + WU) + (1 - (0 === tU ? 1 : (TU * nU[0] + uU * nU[2]) / (AU * tU))) / 2 * 6;
                  cU < RU && (RU = cU, DU = [jU, OU])
                }
              return DU
            }(this.api, KU, TU, this.camera.forward)) && void 0 !== OU ? OU : this.cornerOnTarget(KU)) && void 0 !== nU ? nU : [Math.floor(TU[0]) + 2, Math.floor(TU[2])];
          this.placing = {
            id: UU,
            rotation: pU,
            corner: [wU, this.playerLevel(), qU],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(FU, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: UU,
            rotation: jU,
            corner: eU
          } = this.placing, FU = nU[(nU.indexOf(jU) + 1) % nU.length], [OU, , pU] = xU(UU, jU).size, [KU, , TU] = xU(UU, FU).size;
          this.moveTo(eU[0] + Math.floor(OU / 2) - Math.floor(KU / 2), eU[2] + Math.floor(pU / 2) - Math.floor(TU / 2), FU)
        }, this.hoverAt = (UU, jU) => {
          this.placing.hover = [UU, jU], this.moveCentreTo(this.camera, UU, jU)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (UU, jU) => {
          const eU = this.placing,
            {
              eye: nU,
              forward: FU,
              tanHalfFovX: OU,
              tanHalfFovY: pU
            } = this.camera,
            KU = {
              eye: [nU[0], nU[1], nU[2]],
              forward: [FU[0], FU[1], FU[2]],
              tanHalfFovX: OU,
              tanHalfFovY: pU
            },
            TU = eU.corner[1],
            wU = bj(KU, UU, jU, TU);
          eU.hover = null, eU.drag = wU && {
            view: KU,
            ground: wU,
            corner: [eU.corner[0], eU.corner[2]],
            level: TU
          }
        }, this.dragTo = (UU, jU) => {
          const eU = this.placing.drag,
            nU = eU && bj(eU.view, UU, jU, eU.level);
          null !== eU && null !== nU && this.moveTo(eU.corner[0] + Math.round(nU[0] - eU.ground[0]), eU.corner[1] + Math.round(nU[1] - eU.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const UU = this.view;
          UU.waiting || (UU.blocked ? this.Au({
            ...UU,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const UU = this.placing,
            {
              id: jU,
              rotation: eU,
              corner: nU
            } = UU;
          this.api.sendMessageToServer(FU, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: jU,
            plotsCornerX: nU[0],
            plotsCornerY: nU[1],
            plotsCornerZ: nU[2],
            plotsRotation: eU
          }), UU.sent = {
            atMs: performance.now(),
            corner: [...nU],
            rotation: eU,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(FU, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Qj(UU), this.meshes = new Cj.q(UU)
      }
      getView() {
        return this.view
      }
      yu() {
        const UU = this.placing;
        null !== UU && (null !== UU.sent && !UU.sent.timedOut && performance.now() - UU.sent.atMs > Hj.c ? (UU.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(UU) || this.chunkWatch.changed() || this.view.settled !== Pj(UU, this.view.blocked)) && this.update())
      }
      afterRender(UU) {
        ! function(UU, jU) {
          for (let eU = 0; eU < 3; eU++) jU.eye[eU] = UU.cameraPosition[eU], jU.forward[eU] = UU.cameraDirection[eU];
          jU.tanHalfFovX = UU.tanHalfFovX, jU.tanHalfFovY = UU.tanHalfFovY
        }(UU, this.camera);
        const jU = this.placing;
        null !== jU && null !== jU.hover && this.moveCentreTo(this.camera, jU.hover[0], jU.hover[1])
      }
      Gu(UU) {
        const jU = this.placing;
        if (null === jU || null === jU.sent || "active" !== UU[0]) return;
        const {
          sent: eU
        } = jU, [, nU, FU, OU, pU, KU, TU] = UU;
        FU && nU === jU.id && TU === eU.rotation && OU === eU.corner[0] && pU === eU.corner[1] && KU === eU.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(UU) {
        let [jU, , eU] = UU;
        const nU = this.api.getTargetedBlock();
        if (null === nU) return null;
        const [FU, , OU] = nU.position;
        return [FU - Math.floor(jU / 2), OU - Math.floor(eU / 2)]
      }
      playerLevel() {
        var UU;
        const [jU, eU, nU] = this.api.jR(this.localPlayerId);
        if (null !== (UU = this.api.getLocalPlayerMovement()) && void 0 !== UU && UU.onGround) return Math.ceil(eU - .01);
        const [FU, OU, pU] = [Math.floor(jU), Math.floor(eU), Math.floor(nU)];
        for (let KU = OU; KU >= OU - 2; KU--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(FU, KU, pU))) return KU + 1;
        return OU
      }
      followPlayerLevel(UU) {
        if (dj(UU)) return !1;
        const jU = this.playerLevel();
        return jU !== UU.corner[1] && (UU.corner[1] = jU, !0)
      }
      moveCentreTo(UU, jU, eU) {
        const nU = this.placing,
          FU = bj(UU, jU, eU, nU.corner[1]);
        if (null !== FU) {
          const [UU, , jU] = xU(nU.id, nU.rotation).size;
          this.moveTo(Math.round(FU[0] - UU / 2), Math.round(FU[1] - jU / 2))
        }
      }
      moveTo(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const nU = this.placing;
        if (dj(nU)) return;
        const [FU, OU, pU] = nU.corner;
        if (this.centreOnPlot(FU, pU) && !this.centreOnPlot(UU, jU, eU))
          if (this.centreOnPlot(UU, pU, eU)) jU = pU;
          else {
            if (!this.centreOnPlot(FU, jU, eU)) return;
            UU = FU
          } UU === FU && jU === pU && eU === nU.rotation || (nU.rotation = eU, nU.corner = [UU, OU, jU], nU.moved = !0, nU.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: nU,
          corner: FU
        } = this.placing, [OU, , pU] = xU(nU, eU).size;
        return this.api.canModifyBlockAt(UU + Math.floor(OU / 2), FU[1], jU + Math.floor(pU / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Au(null)
      }
      update() {
        const {
          id: UU,
          rotation: jU,
          corner: eU,
          refusals: nU
        } = this.placing, FU = new Cj.m, OU = [];
        let pU = !1,
          KU = 0;
        for (const {
            offset: uU,
            block: AU
          }
          of xU(UU, jU).cells) {
          const [UU, jU, nU] = [eU[0] + uU[0], eU[1] + uU[1], eU[2] + uU[2]];
          OU.push(UU, jU, nU);
          const TU = !this.api.canModifyBlockAt(UU, jU, nU),
            wU = this.api.getBlockId(UU, jU, nU),
            qU = !hj(wU) && !Gj(this.api.blockNameToBlockId(AU), wU);
          pU ||= TU, KU += qU ? 1 : 0, TU || qU ? FU.add(UU, jU, nU, Cj.e, Cj.d) : FU.add(UU, jU, nU, yj(AU), xj, (0, ij.f)(AU))
        }
        this.chunkWatch.watch(OU), this.meshes.show(FU.toArray());
        const TU = this.view,
          wU = dj(this.placing),
          qU = Pj(this.placing, pU);
        (null === TU || void 0 === TU ? void 0 : TU.id) === UU && TU.blocked === pU && TU.toClear === KU && TU.waiting === wU && TU.refusals === nU && TU.settled === qU || this.Au({
          id: UU,
          blocked: pU,
          toClear: KU,
          waiting: wU,
          refusals: nU,
          settled: qU
        })
      }
      Au(UU) {
        this.view = UU, LU.m.Au(Mj, UU, !0)
      }
    }

    function Pj(UU, jU) {
      let {
        moved: eU,
        stillSinceMs: nU
      } = UU;
      return !jU && performance.now() - nU >= (eU ? 1500 : 6e3)
    }

    function dj(UU) {
      let {
        sent: jU
      } = UU;
      return null !== jU && !jU.timedOut
    }
    var Ue = eU(7132);
    class je {
      constructor(UU) {
        this.placement = UU, this.press = null
      }
      down(UU) {
        if (null !== this.press) return !1;
        const {
          id: jU,
          mouse: eU,
          x: nU,
          y: FU,
          atMs: OU
        } = UU;
        return this.press = {
          id: jU,
          mouse: eU,
          x: nU,
          y: FU,
          atMs: OU,
          moved: !1
        }, eU || this.placement.beginDrag(UU.ndcX, UU.ndcY), !0
      }
      move(UU) {
        const jU = this.press;
        null !== jU && jU.id === UU.id && (jU.moved ||= Math.hypot(UU.x - jU.x, UU.y - jU.y) > 8), UU.mouse ? this.placement.hoverAt(UU.ndcX, UU.ndcY) : (null === jU || void 0 === jU ? void 0 : jU.id) === UU.id && this.placement.dragTo(UU.ndcX, UU.ndcY)
      }
      up(UU) {
        const jU = this.press;
        (null === jU || void 0 === jU ? void 0 : jU.id) === UU.id && (this.move(UU), this.end(), !jU.moved && (jU.mouse || UU.atMs - jU.atMs <= 250) && this.placement.tap())
      }
      cancel(UU) {
        var jU;
        (null === (jU = this.press) || void 0 === jU ? void 0 : jU.id) === UU && this.end()
      }
      leave(UU) {
        let {
          id: jU,
          mouse: eU
        } = UU;
        eU && this.placement.endHover(), this.cancel(jU)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const ee = "PlotsPlacementLayer";

    function ne(UU) {
      let {
        placement: jU
      } = UU;
      return null === (0, TU.i)(Mj, jU.getView()) ? null : (0, IU.jsx)(Fe, {
        placement: jU
      })
    }

    function Fe(UU) {
      let {
        placement: jU
      } = UU;
      (0, Ue.c)(!0, !0, ee);
      const eU = (0, OU.useMemo)((() => new je(jU)), [jU]);
      return (0, IU.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: UU => {
          "mouse" === UU.pointerType && 0 !== UU.button || !eU.down(Oe(UU)) || UU.currentTarget.setPointerCapture(UU.pointerId)
        },
        onPointerMove: UU => {
          eU.move(Oe(UU))
        },
        onPointerUp: UU => {
          eU.up(Oe(UU))
        },
        onPointerCancel: UU => {
          eU.cancel(UU.pointerId)
        },
        onLostPointerCapture: UU => {
          eU.cancel(UU.pointerId)
        },
        onPointerLeave: UU => {
          eU.leave(Oe(UU))
        },
        "aria-hidden": !0
      })
    }

    function Oe(UU) {
      const {
        left: jU,
        top: eU,
        width: nU,
        height: FU
      } = UU.currentTarget.getBoundingClientRect();
      return {
        id: UU.pointerId,
        mouse: "mouse" === UU.pointerType,
        x: UU.clientX,
        y: UU.clientY,
        ndcX: (UU.clientX - jU) / nU * 2 - 1,
        ndcY: 1 - (UU.clientY - eU) / FU * 2,
        atMs: UU.timeStamp
      }
    }

    function pe() {
      return (0, fj.w)().some((UU => UU !== fj.g && UU !== ee))
    }
    const Ke = 2500;

    function Te(UU) {
      let {
        hud: jU,
        guide: eU,
        tracker: nU,
        placement: FU,
        children: pU
      } = UU;
      const {
        t: uU
      } = (0, qU.P)(), {
        isTouchScreen: AU
      } = (0, KU.p)(["isTouchScreen"]), lU = (0, TU.i)(ej, jU.getGuide()), JU = (0, TU.i)(jj, jU.getPlot()), WU = (0, TU.i)(vU, nU.get()), aU = function(UU) {
        const {
          loadingOverlayVisible: jU
        } = (0, KU.p)(["loadingOverlayVisible"]), eU = (0, aj.i)(), nU = (0, tj.e)(), [FU, pU] = (0, OU.useState)(pe);
        (0, OU.useEffect)((() => {
          const UU = () => {
            pU(pe())
          };
          UU();
          const jU = (0, fj.s)(UU),
            eU = (0, fj.p)(UU);
          return () => {
            jU(), eU()
          }
        }), []);
        const wU = (0, TU.i)(Mj, UU.getView()),
          qU = "clientGame" === (0, zj.n)(eU);
        return {
          hudHidden: nU || jU,
          journalOpen: qU,
          covered: FU || eU.length > 0 && !qU,
          placing: null === wU ? null : wU.settled ? "placeBuild" : "placeSpot"
        }
      }(FU), zU = function(UU, jU, eU) {
        return "none" === UU[0] || eU.hudHidden || eU.journalOpen || eU.covered ? null : null !== eU.placing ? eU.placing : null !== jU ? "build" : "choose" === UU[1] ? "openJournal" : null
      }(lU, null === WU ? null : WU.id, aU), fU = function() {
        const [UU, jU] = (0, OU.useState)(null), [eU, nU] = (0, OU.useState)(!1);
        return (0, TU.f)(nj, (() => {
          jU(performance.now())
        })), (0, OU.useEffect)((() => {
          if (null === UU) return;
          const jU = window.setTimeout((() => {
              nU(!0)
            }), Ke),
            eU = window.setTimeout((() => {
              nU(!1)
            }), 7500);
          return () => {
            window.clearTimeout(jU), window.clearTimeout(eU)
          }
        }), [UU]), eU
      }() && !aU.hudHidden && !aU.covered && !aU.journalOpen && null === aU.placing, [tU, HU] = (0, OU.useState)(!1);
      (0, OU.useEffect)((() => {
        aU.journalOpen && HU(!0)
      }), [aU.journalOpen]);
      const [DU, LU] = (0, OU.useState)(null), [SU, cU] = (0, OU.useState)(null), [NU, XU] = (0, OU.useState)(null), oU = (0, OU.useMemo)((() => ({
        hint: zU,
        journalRef: LU,
        placementCardRef: cU,
        buildRef: XU
      })), [zU]), EU = "plot" === JU[0] && "own" === JU[5], BU = AU && !tU && EU ? {
        onSkip: eU.skip
      } : null;
      return (0, IU.jsxs)(RU.Provider, {
        value: oU,
        children: [pU, "openJournal" === zU && null !== DU && (0, IU.jsx)(qj, {
          target: DU,
          placement: "left",
          spotlight: BU,
          children: AU ? uU("plotsGame:guideOpenJournal") : uU("plotsGame:guideOpenJournalKeys", {
            key: (0, wU.o)(GU)
          })
        }), "placeSpot" === zU && null !== SU && (0, IU.jsxs)(IU.Fragment, {
          children: [AU && (0, IU.jsx)(Wj, {}), (0, IU.jsx)(qj, {
            target: SU,
            placement: "top",
            children: uU(AU ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === zU && null !== NU && null !== SU && (0, IU.jsx)(qj, {
          target: AU ? NU : SU,
          placement: "top",
          children: uU(AU ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === zU && null !== WU && (0, IU.jsx)(lj, {
          progress: WU,
          guide: eU
        }), fU && null !== DU && (0, IU.jsx)(qj, {
          target: DU,
          placement: "left",
          children: uU("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var we = eU(66576),
      qe = eU(66585);
    class ue {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.nextCell = eU, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = UU => {
          this.hand = UU
        }
      }
      afterRender(UU) {
        const jU = this.hand;
        if (null === jU) return;
        const eU = this.nextCell.get();
        if (null === eU) return void(0, we.h)(jU, !0);
        const nU = (0, qe.e)(jU, UU, this.api.getPositionView(this.localPlayerId), eU, 1, 40);
        null !== nU && (0, we.d)(jU, Math.round(100 * nU.x) / 100, Math.round(100 * nU.y) / 100)
      }
    }
    var Ae = eU(1979),
      le = eU(7146),
      Je = eU(1173);
    const We = {
        farm_hut: eU.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: eU.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: eU.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: eU.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: eU.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: eU.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: eU.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: eU.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: eU.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: eU.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: eU.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: eU.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      ae = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      ze = ["market_stand", "rusticHome_tent", "farm_hut"].map((UU => ({
        id: UU,
        blocks: xU(UU, 0).cells.length
      }))).sort(((UU, jU) => UU.blocks - jU.blocks)).map(((UU, jU) => ({
        ...UU,
        effortKey: ae[jU]
      })));

    function fe(UU) {
      let {
        onBuild: jU
      } = UU;
      const {
        t: eU
      } = (0, qU.P)();
      return (0, IU.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, IU.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, IU.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: eU("plotsGame:guidePickTitle")
          }), (0, IU.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, IU.jsx)("img", {
              src: pj,
              alt: "",
              draggable: !1
            }), eU("plotsGame:guidePickNote")]
          }), (0, IU.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: ze.map((UU => {
              let {
                id: nU,
                blocks: FU,
                effortKey: OU
              } = UU;
              return (0, IU.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, IU.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    jU(nU)
                  },
                  children: (0, IU.jsx)("img", {
                    src: We[nU],
                    alt: "",
                    draggable: !1
                  })
                }), (0, IU.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, IU.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, IU.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: eU(XU(nU).displayName.translationKey)
                    }), (0, IU.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: eU(OU)
                    }), (0, IU.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: eU("plotsGame:journalBlocks", {
                        blocks: String(FU)
                      })
                    })]
                  }), (0, IU.jsx)(Ae.o, {
                    onClick: () => {
                      jU(nU)
                    },
                    children: eU("plotsGame:placementBuild")
                  })]
                })]
              }, nU)
            }))
          })]
        })
      })
    }

    function te(UU) {
      let {
        direction: jU,
        disabled: eU,
        onTurn: nU
      } = UU;
      const {
        t: FU
      } = (0, qU.P)();
      return (0, IU.jsx)("div", {
        className: AU()("PlotsJournalArrow", jU),
        children: (0, IU.jsx)(Ae.f, {
          disabled: eU,
          ariaLabel: FU("Forward" === jU ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            nU(jU)
          },
          children: (0, IU.jsx)(aU.c, {
            name: "angle-up"
          })
        })
      })
    }
    var He = eU(5801);
    const De = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Re(UU) {
      let {
        page: jU,
        building: eU,
        onBuild: nU,
        onPutAway: FU
      } = UU;
      const {
        t: OU
      } = (0, qU.P)(), {
        displayName: pU,
        tier: KU
      } = XU(jU.id), TU = xU(jU.id, 0).cells.length, wU = "locked" === jU.state, uU = eU ? Ae.f : Ae.o;
      return (0, IU.jsxs)("article", {
        className: AU()("PlotsJournalPage", {
          Locked: wU
        }),
        children: [(0, IU.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: OU(pU.translationKey)
        }), (0, IU.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [OU(De[KU]), " \xb7 ", OU("plotsGame:journalBlocks", {
            blocks: String(TU)
          })]
        }), (0, IU.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [NU.map((UU => (0, IU.jsx)("img", {
            className: AU()({
              Shown: UU === jU.id
            }),
            src: We[UU],
            alt: "",
            draggable: !1
          }, UU))), "completed" === jU.state && (0, IU.jsx)("span", {
            className: "PlotsJournalStamp",
            children: OU("plotsGame:journalBuilt")
          }), wU && (0, IU.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, IU.jsx)(aU.c, {
              name: "lock"
            })
          })]
        }), null !== jU.note && (0, IU.jsx)("p", {
          className: "PlotsJournalNote",
          children: OU(jU.note)
        }), (0, IU.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === jU.state && (0, IU.jsx)("p", {
            className: "PlotsJournalHint",
            children: OU("plotsGame:journalLocked", {
              name: OU(XU(jU.unlockedBy).displayName.translationKey)
            })
          }), jU.active && (0, IU.jsxs)(IU.Fragment, {
            children: [(0, IU.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: OU("plotsGame:journalBuilding")
            }), (0, IU.jsx)(Ae.i, {
              onClick: FU,
              children: OU("plotsGame:journalPutAway")
            })]
          }), !wU && !jU.active && (0, IU.jsx)(uU, {
            onClick: () => {
              nU(jU.id)
            },
            children: OU("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function Le(UU) {
      let {
        className: jU,
        page: eU,
        hidden: nU,
        building: FU,
        journal: pU
      } = UU;
      const KU = (0, OU.useRef)(null);
      return (0, He.e)(KU, nU), (0, IU.jsxs)("div", {
        ref: KU,
        className: AU()("PlotsJournalSide", jU),
        children: [void 0 !== eU && (0, IU.jsx)(Re, {
          page: eU,
          building: FU,
          onBuild: pU.build,
          onPutAway: pU.putAway
        }), void 0 === eU && (0, IU.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Se = eU(2641);

    function ce(UU) {
      return Math.cos((0, Se.g)(UU))
    }

    function Ne(UU) {
      return (0, Se.s)(Math.acos(Nj.e.clamp(UU, -1, 1)))
    }

    function Xe(UU, jU, eU, nU, FU) {
      const OU = Math.abs(jU - UU),
        pU = (0, Se.s)(FU / (eU * Math.abs(Math.sin((0, Se.g)(UU))))),
        KU = 450 * Math.min(1, OU / nU),
        TU = pU > 0 ? 3 * OU / pU : 1 / 0;
      return Math.round(Math.max(120, Math.min(KU, TU)))
    }
    class oe {
      constructor() {
        this.samples = []
      }
      add(UU, jU) {
        for (this.samples.push({
            x: UU,
            at: jU
          }); jU - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const UU = this.samples[0],
          jU = this.samples[this.samples.length - 1];
        return jU.at > UU.at ? (jU.x - UU.x) / (jU.at - UU.at) : 0
      }
    }
    var Ee = eU(4880);

    function Be(UU) {
      return Ne(new DOMMatrixReadOnly(getComputedStyle(UU).transform).m11)
    }

    function Ze(UU, jU) {
      UU.style.transform = `rotateY(${-jU}deg)`, UU.classList.add("Turning")
    }

    function re(UU, jU, eU) {
      const [nU, FU] = (0, OU.useState)(eU), pU = (0, OU.useRef)(null), KU = (0, OU.useRef)(null), TU = (0, OU.useRef)({
        Forward: null,
        Back: null
      }), wU = jU ? 2 : 1, qU = jU ? 180 : 90, uU = nU - nU % wU, AU = uU > 0, lU = uU + wU < UU, JU = (0, OU.useCallback)((() => {
        const UU = KU.current;
        return null === UU ? uU : (KU.current = null, UU.animation.cancel(), (jU = TU.current[UU.direction]).style.transform = "", jU.classList.remove("Turning"), null === UU.next ? uU : (FU(UU.next), UU.next));
        var jU
      }), [uU]), WU = (0, OU.useCallback)(((UU, jU, eU, nU) => {
        const FU = TU.current[UU],
          OU = Be(FU),
          pU = jU === ("Forward" === UU) ? qU : 0;
        Ze(FU, pU);
        const uU = FU.animate([{
          transform: `rotateY(${-OU}deg)`
        }, {
          transform: `rotateY(${-pU}deg)`
        }], {
          duration: (0, Ee.b)() ? 0 : Xe(OU, pU, FU.offsetWidth, qU, pU > OU ? -eU : eU),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        KU.current = {
          direction: UU,
          animation: uU,
          next: jU ? nU + ("Forward" === UU ? wU : -wU) : null
        }, uU.onfinish = () => {
          var UU;
          (null === (UU = KU.current) || void 0 === UU ? void 0 : UU.animation) === uU && JU()
        }
      }), [wU, qU, JU]), aU = (0, OU.useCallback)((jU => {
        if (null !== pU.current) return;
        const eU = JU();
        ("Forward" === jU ? eU + wU < UU : eU > 0) && WU(jU, !0, 0, eU)
      }), [JU, WU, wU, UU]);
      (0, OU.useEffect)((() => () => {
        var UU;
        null === (UU = KU.current) || void 0 === UU || UU.animation.cancel()
      }), []), (0, OU.useEffect)((() => {
        const UU = UU => {
          var jU;
          UU.pointerId !== (null === (jU = pU.current) || void 0 === jU ? void 0 : jU.pointerId) || pU.current.following || (pU.current = null)
        };
        return window.addEventListener("pointerup", UU), () => {
          window.removeEventListener("pointerup", UU)
        }
      }), []);
      const zU = (UU, jU, eU) => {
          const nU = function(UU, jU, eU, nU) {
            return (UU < 0 ? eU : nU) ? Nj.e.clampAbs(UU, jU) : Math.sign(UU) * jU * (1 - 1 / (.55 * Math.abs(UU) / jU + 1))
          }(UU.base + eU, wU * UU.width, lU, AU);
          return "Forward" === jU ? Math.min(nU, 0) : Math.max(nU, 0)
        },
        fU = (UU, jU) => {
          const eU = pU.current;
          if (pU.current = null, null === eU.direction) return;
          eU.speed.add(UU, jU);
          const nU = eU.speed.get(),
            FU = zU(eU, eU.direction, UU - eU.x);
          WU(eU.direction, null !== function(UU, jU, eU, nU, FU) {
            if (Math.abs(jU) >= .3 ? Math.sign(jU) !== Math.sign(UU) : Math.abs(UU) < .5 * eU) return null;
            const OU = UU < 0 ? "Forward" : "Back";
            return ("Forward" === OU ? nU : FU) ? OU : null
          }(FU, nU, wU * eU.width, lU, AU), nU, uU)
        },
        tU = {
          onPointerDown: UU => {
            var jU;
            if (!UU.isPrimary || 0 !== UU.button || null !== KU.current && null !== UU.target.closest("button")) return;
            const eU = new oe;
            eU.add(UU.clientX, UU.timeStamp);
            const nU = TU.current.Forward.offsetWidth,
              FU = KU.current;
            KU.current = null;
            let OU = 0;
            if (null !== FU) {
              const jU = TU.current[FU.direction],
                eU = Be(jU);
              FU.animation.cancel(), Ze(jU, eU), OU = function(UU, jU, eU, nU) {
                return (UU < 0 ? eU : nU) ? UU : Math.sign(UU) * jU * (1 / (1 - Math.min(Math.abs(UU) / jU, .99)) - 1) / .55
              }(function(UU, jU, eU, nU) {
                return eU * (ce(jU) - ce("Forward" === UU ? 0 : nU))
              }(FU.direction, eU, nU, qU), wU * nU, lU, AU), UU.currentTarget.setPointerCapture(UU.pointerId)
            }
            pU.current = {
              pointerId: UU.pointerId,
              x: UU.clientX,
              y: UU.clientY,
              base: OU,
              width: nU,
              following: null !== FU,
              direction: null !== (jU = null === FU || void 0 === FU ? void 0 : FU.direction) && void 0 !== jU ? jU : null,
              speed: eU
            }
          },
          onPointerMove: UU => {
            const jU = pU.current;
            if (null === jU || UU.pointerId !== jU.pointerId) return;
            if (0 === UU.buttons) return void fU(UU.clientX, UU.timeStamp);
            const eU = UU.clientX - jU.x;
            !jU.following && function(UU, jU) {
              return Math.abs(UU) > 8 && Math.abs(UU) > Math.abs(jU)
            }(eU, UU.clientY - jU.y) && (jU.following = !0, jU.direction = eU < 0 ? "Forward" : "Back", UU.currentTarget.setPointerCapture(UU.pointerId)), null !== jU.direction && (jU.speed.add(UU.clientX, UU.timeStamp), Ze(TU.current[jU.direction], function(UU, jU, eU, nU) {
              const FU = eU * ce("Forward" === UU ? 0 : nU) + jU;
              return Nj.e.clamp(Ne(FU / eU), 0, nU)
            }(jU.direction, zU(jU, jU.direction, eU), jU.width, qU)))
          },
          onPointerUp: UU => {
            var jU;
            UU.pointerId === (null === (jU = pU.current) || void 0 === jU ? void 0 : jU.pointerId) && fU(UU.clientX, UU.timeStamp)
          },
          onPointerCancel: UU => {
            const jU = pU.current;
            UU.pointerId === (null === jU || void 0 === jU ? void 0 : jU.pointerId) && (pU.current = null, null !== jU.direction && WU(jU.direction, !1, 0, uU))
          }
        };
      return {
        first: uU,
        step: wU,
        canGoBack: AU,
        canGoForward: lU,
        turnPage: aU,
        leaves: TU,
        pagesHandlers: tU
      }
    }

    function Ye(UU, jU) {
      return UU > jU && UU >= 600
    }

    function Ie(UU) {
      let {
        journal: jU,
        hud: eU,
        guide: nU
      } = UU;
      const {
        t: FU
      } = (0, qU.P)(), KU = (0, TU.i)(rU, jU.getPages()), wU = (0, TU.i)(ej, eU.getGuide()), uU = KU.find((UU => UU.active)), lU = (JU = wU, WU = void 0 === uU ? null : uU.id, "active" === JU[0] && null === WU);
      var JU, WU;
      const aU = (0, Je.o)(Ye),
        {
          first: zU,
          step: fU,
          canGoBack: DU,
          canGoForward: RU,
          turnPage: LU,
          leaves: SU,
          pagesHandlers: cU
        } = re(KU.length, aU, (() => function(UU) {
          const jU = UU.findIndex((UU => UU.active));
          return -1 !== jU ? jU : Math.max(0, UU.findIndex((UU => "open" === UU.state)))
        }(KU)));
      (0, OU.useEffect)((() => {
        jU.onOpened()
      }), [jU]), (0, tU.b)((UU => !lU && ("ArrowLeft" === UU.code || "ArrowRight" === UU.code) && !(0, HU.isTypingInInput)()), (UU => {
        UU.stopPropagation(), LU("ArrowLeft" === UU.code ? "Back" : "Forward")
      }));
      const NU = void 0 !== uU,
        XU = (UU, eU, nU) => (0, IU.jsx)(Le, {
          className: UU,
          page: eU >= 0 && eU < KU.length ? KU[eU] : void 0,
          hidden: nU,
          building: NU,
          journal: jU
        });
      return (0, IU.jsx)(le.d, {
        close: pU.n,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, IU.jsxs)("section", {
          className: AU()("PlotsJournal", {
            Spread: aU
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": FU("plotsGame:journalTitle"),
          children: [(0, IU.jsx)(Ae.l, {
            className: "PlotsJournalClose",
            onClick: pU.n
          }), "active" === wU[0] && (0, IU.jsx)(wj, {
            className: "PlotsJournalGuideSkip",
            onSkip: nU.skip
          }), lU && (0, IU.jsx)(fe, {
            onBuild: jU.build
          }), !lU && (0, IU.jsx)(te, {
            direction: "Back",
            disabled: !DU,
            onTurn: LU
          }), (0, IU.jsx)("div", {
            hidden: lU,
            className: "PlotsJournalBookPages",
            ...cU,
            children: (0, IU.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [aU && XU("Left", zU - 2, !0), XU("Right", zU + 2 * fU - 1, !0), (0, IU.jsxs)("div", {
                ref: UU => {
                  SU.current.Back = UU
                },
                className: "PlotsJournalLeaf Back",
                children: [XU("Recto", zU - 1, !0), aU && XU("Verso", zU, !1)]
              }), (0, IU.jsxs)("div", {
                ref: UU => {
                  SU.current.Forward = UU
                },
                className: "PlotsJournalLeaf Forward",
                children: [XU("Recto", zU + fU - 1, !1), aU && XU("Verso", zU + fU, !0)]
              })]
            })
          }), !lU && (0, IU.jsx)(te, {
            direction: "Forward",
            disabled: !RU,
            onTurn: LU
          })]
        })
      })
    }

    function Ge(UU, jU, eU, nU, FU) {
      const OU = Math.hypot(...jU.dir);
      if (!Number.isFinite(OU) || 0 === OU) return -1;
      const {
        from: pU,
        reach: KU,
        solid: TU
      } = jU, wU = [jU.dir[0] / OU, jU.dir[1] / OU, jU.dir[2] / OU], qU = null === TU ? KU : Math.min(KU, function(UU, jU, eU) {
        const nU = he(UU, jU, eU);
        if (nU !== 1 / 0) return nU;
        return (eU[0] + .5 - UU[0]) * jU[0] + (eU[1] + .5 - UU[1]) * jU[1] + (eU[2] + .5 - UU[2]) * jU[2]
      }(pU, wU, TU) + .75);
      let uU = -1,
        AU = 1 / 0,
        lU = 1 / 0;
      for (let JU = 0; JU < UU.length; JU += 4) {
        const jU = [UU[JU], UU[JU + 1], UU[JU + 2]],
          OU = FU(JU) ? KU : qU;
        let TU = -1,
          WU = he(pU, wU, jU);
        if (WU > OU) {
          const UU = [jU[0] + .5 - pU[0], jU[1] + .5 - pU[1], jU[2] + .5 - pU[2]];
          if (WU = UU[0] * wU[0] + UU[1] * wU[1] + UU[2] * wU[2], WU <= 0 || WU > OU) continue;
          if (TU = Math.hypot(UU[0] - WU * wU[0], UU[1] - WU * wU[1], UU[2] - WU * wU[2]), TU > .7 || !nU(JU)) continue
        }(TU < AU || TU === AU && WU < lU) && eU(JU) && (uU = JU, AU = TU, lU = WU)
      }
      return uU
    }

    function he(UU, jU, eU) {
      let nU = 0,
        FU = 1 / 0;
      for (let OU = 0; OU < 3; OU++) {
        const pU = eU[OU] - UU[OU];
        if (0 === jU[OU]) {
          if (pU > 0 || pU + 1 < 0) return 1 / 0;
          continue
        }
        const KU = pU / jU[OU],
          TU = (pU + 1) / jU[OU];
        nU = Math.max(nU, Math.min(KU, TU)), FU = Math.min(FU, Math.max(KU, TU))
      }
      return nU <= FU ? nU : 1 / 0
    }
    var Ve = eU(42672),
      ye = eU(45863),
      ie = eU(66388);
    const ge = [1, 1, 1];
    class Qe {
      constructor(UU) {
        this.api = UU, this.meshes = null, this.shown = null
      }
      show(UU) {
        if (!(0, Ve.e)(UU, this.shown))
          if (this.shown = null === UU ? null : [UU[0], UU[1], UU[2]], null !== this.meshes)
            for (const jU of this.meshes) this.api.setGameMesh(jU, null === UU ? {
              visible: !1
            } : {
              anchor: UU,
              visible: !0
            });
          else if (null !== UU) {
          const jU = [ye.e, ye.e, ye.e, 0, 0, 0];
          this.meshes = [this.build([jU], ye.i, UU), this.build((0, ye.d)(), ye.o, UU)]
        }
      }
      dispose() {
        for (const jU of null !== (UU = this.meshes) && void 0 !== UU ? UU : []) {
          var UU;
          this.api.disposeGameMesh(jU)
        }
        this.meshes = null, this.shown = null
      }
      build(UU, jU, eU) {
        return (0, ie.l)(this.api, UU, {
          rgb: ge,
          alpha: jU,
          onTop: !0
        }, eU)
      }
    }

    function Ce(UU, jU) {
      const eU = gj.g.Kl / 2;
      return UU[0] < jU[0] + eU && UU[0] + 1 > jU[0] - eU && UU[1] < jU[1] + gj.g.Tl && UU[1] + 1 > jU[1] && UU[2] < jU[2] + eU && UU[2] + 1 > jU[2] - eU
    }

    function me(UU, jU) {
      return UU.getClientOption(jU, "blockReach") + 1
    }
    class ke {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.foreseen = eU, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(UU) {
        this.cells = UU
      }
      playerMoved() {
        return se(this.api.getPositionView(this.localPlayerId)).some(((UU, jU) => UU !== this.playerCells[jU]))
      }
      Jl(UU) {
        const jU = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...se(jU)), this.next = this.pickFrom(null === UU ? [jU[0], jU[1] + 1, jU[2]] : (0, Ve.c)(UU), (() => !1)), this.next
      }
      pickFrom(UU, jU) {
        const eU = this.api.getPositionView(this.localPlayerId),
          nU = [eU[0], eU[1] + gj.g.Tl * gj.g.playerEyeToHeightRatio, eU[2]],
          FU = me(this.api, this.localPlayerId),
          {
            cells: OU
          } = this,
          pU = UU => [OU[UU], OU[UU + 1], OU[UU + 2]],
          KU = function(UU, jU, eU, nU, FU, OU) {
            let pU = -1,
              KU = -1,
              TU = 1 / 0;
            for (let wU = 0; wU < UU.length; wU += jU) {
              const jU = (OU(wU) ? 2 : 0) + (nU(wU) ? 1 : 0);
              if (jU < KU || FU(wU)) continue;
              const qU = (UU[wU] + .5 - eU[0]) ** 2 + (UU[wU + 1] + .5 - eU[1]) ** 2 + (UU[wU + 2] + .5 - eU[2]) ** 2;
              (jU > KU || qU < TU) && (pU = wU, KU = jU, TU = qU)
            }
            return pU
          }(OU, 4, UU, (UU => 1 === OU[UU + 3]), (UU => {
            const nU = pU(UU);
            return Ce(nU, eU) || this.foreseen.has(nU.join()) || jU(nU)
          }), (UU => function(UU, jU, eU) {
            return (jU[0] + .5 - UU[0]) ** 2 + (jU[1] + .5 - UU[1]) ** 2 + (jU[2] + .5 - UU[2]) ** 2 <= eU ** 2
          }(nU, pU(UU), FU)));
        return -1 === KU ? null : pU(KU)
      }
    }

    function se(UU) {
      let [jU, eU, nU] = UU;
      const FU = gj.g.Kl / 2;
      return [Math.floor(jU), Math.floor(eU), Math.floor(nU), Math.floor(jU - FU), Math.floor(jU + FU), Math.floor(eU + gj.g.Tl), Math.floor(nU - FU), Math.floor(nU + FU)]
    }
    class be {
      constructor(UU, jU, eU) {
        this.api = UU, this.localPlayerId = jU, this.pickNext = eU, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(UU) {
        const [jU, , eU] = UU.cameraDirection, nU = Math.hypot(jU, eU);
        nU > .001 && (this.heading = [jU / nU, eU / nU])
      }
      tapped(UU, jU, eU) {
        const nU = me(this.api, this.localPlayerId),
          {
            origin: FU,
            direction: OU
          } = this.api.getActionRay(),
          pU = [...FU],
          KU = [
            [pU, [pU[0] + OU[0] * nU, pU[1] + OU[1] * nU, pU[2] + OU[2] * nU]]
          ];
        null !== UU && KU.push([pU, (0, Ve.c)(UU)]), this.tap = {
          lines: KU,
          next: jU,
          ms: eU
        }
      }
      filled(UU, jU) {
        this.tap = null, this.turnFrom(UU, jU), this.retry(jU)
      }
      arrived(UU, jU) {
        const {
          tap: eU
        } = this;
        if (null === eU || jU - eU.ms > 1500) return null;
        const nU = (0, Ve.c)(UU);
        return (0, Ve.e)(eU.next, UU) || eU.lines.some((UU => {
          let [jU, eU] = UU;
          return function(UU, jU, eU) {
            const nU = [eU[0] - jU[0], eU[1] - jU[1], eU[2] - jU[2]],
              FU = [UU[0] - jU[0], UU[1] - jU[1], UU[2] - jU[2]],
              OU = nU[0] ** 2 + nU[1] ** 2 + nU[2] ** 2,
              pU = 0 === OU ? 0 : Math.min(1, Math.max(0, (FU[0] * nU[0] + FU[1] * nU[1] + FU[2] * nU[2]) / OU));
            return Math.hypot(FU[0] - nU[0] * pU, FU[1] - nU[1] * pU, FU[2] - nU[2] * pU)
          }(nU, jU, eU) <= .9
        })) ? (this.tap = null, this.turnFrom(UU, jU), eU.ms) : null
      }
      turnFrom(UU, jU) {
        this.pending = {
          from: UU,
          ms: jU,
          turnMs: Math.max(50, Math.min(250, jU - this.lastFillMs))
        }, this.lastFillMs = jU
      }
      retry(UU) {
        const {
          pending: jU
        } = this;
        if (null === jU) return;
        if (UU - jU.ms > 1500) return void(this.pending = null);
        const eU = this.pickNext((0, Ve.c)(jU.from), (UU => (0, Ve.e)(UU, jU.from)));
        if (null === eU) return;
        this.pending = null;
        const {
          turning: nU
        } = this;
        if (null !== nU && UU < nU.endMs && (0, Ve.e)(nU.to, eU)) return;
        const FU = this.api.getActionRay().origin,
          OU = [eU[0] + .5 - FU[0], eU[1] + .5 - FU[1], eU[2] + .5 - FU[2]],
          pU = Math.hypot(OU[0], OU[2]);
        if (pU < .3) {
          const UU = Math.max(pU, .001);
          OU[0] = this.heading[0] * UU, OU[2] = this.heading[1] * UU
        }
        this.api.turnCamera(OU, jU.turnMs), this.turning = {
          to: eU,
          endMs: UU + jU.turnMs
        }
      }
    }
    class Me {
      constructor(UU, jU, eU, nU) {
        this.api = UU, this.localPlayerId = jU, this.juice = eU, this.tracker = nU, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Qj(UU), this.meshes = new Cj.q(UU), this.outline = new Qe(UU), this.nextCell = new ke(UU, jU, this.foreseen), this.turn = new be(UU, jU, ((UU, jU) => this.nextCell.pickFrom(UU, jU)))
      }
      Gu(UU) {
        const jU = "active" === UU[0] ? `${UU[1]}|${UU[3]}|${UU[4]}|${UU[5]}|${UU[6]}` : "";
        if ("active" !== UU[0]) "built" === UU[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , eU, nU, FU, OU] = UU;
          jU !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = eU) : eU === this.layerY ? this.burstUnlisted(nU) : eU > this.layerY && this.finishLayer(eU), this.layerY = eU, this.layerCells.has(eU) || this.layerCells.set(eU, nU.filter(xe)), this.ghostCells = nU, this.palette = FU, this.occupiedCells = OU
        }
        jU !== this.blueprint && (this.tracker.show("active" === UU[0] && UU[2] ? {
          id: UU[1],
          y: UU[4]
        } : null), this.blueprint = jU, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((UU => this.api.blockNameToBlockId(UU))), this.chunkWatch.watch([...this.ghostCells.filter(xe), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(UU) {
        this.burstUnlisted([]), UU > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = UU)
      }
      yu() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const UU = performance.now();
        let jU = !1;
        for (const [nU, FU] of this.foreseen) {
          var eU;
          if (UU - FU > 1e3) this.foreseen.delete(nU), jU = !0, (null === (eU = this.lastFilled) || void 0 === eU ? void 0 : eU.join()) === nU && (this.lastFilled = this.lastSeenFilled)
        }(jU || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(UU) {
        const jU = new Set;
        for (let FU = 0; FU < UU.length; FU += 4) jU.add(`${UU[FU]},${UU[FU+1]},${UU[FU+2]}`);
        const eU = [],
          {
            ghostCells: nU
          } = this;
        for (let FU = 0; FU < nU.length; FU += 4) {
          const UU = `${nU[FU]},${nU[FU+1]},${nU[FU+2]}`;
          !jU.has(UU) && this.open.delete(UU) && eU.push(this.filledCell(FU))
        }
        this.burst(eU)
      }
      refresh() {
        const {
          ghostCells: UU,
          palette: jU,
          occupiedCells: eU
        } = this, nU = new Cj.m, FU = new Set, OU = [], pU = [];
        let KU = 0;
        for (let TU = 0; TU < UU.length; TU += 4) {
          const [eU, wU, qU, uU] = [UU[TU], UU[TU + 1], UU[TU + 2], UU[TU + 3]], AU = this.api.getBlockId(eU, wU, qU), lU = `${eU},${wU},${qU}`, JU = Gj(this.blockIds[uU], AU);
          !JU && hj(AU) ? nU.add(eU, wU, qU, yj(jU[uU]), Cj.i, (0, ij.f)(jU[uU])) : JU ? this.open.has(lU) && OU.push(this.filledCell(TU)) : nU.add(eU, wU, qU, Cj.e, Cj.d), JU || KU++, !JU && this.api.isBlockInLoadedChunk(eU, wU, qU) && (FU.add(lU), pU.push(eU, wU, qU, hj(AU) ? 0 : 1))
        }
        this.open = FU, this.nextCell.setCells(pU), this.tracker.update(this.layerY, this.topLayerY, KU);
        for (let TU = 0; TU < eU.length; TU += 3) {
          const [UU, jU, FU] = [eU[TU], eU[TU + 1], eU[TU + 2]];
          hj(this.api.getBlockId(UU, jU, FU)) || nU.add(UU, jU, FU, Cj.e, Cj.d)
        }
        this.meshes.show(nU.toArray()), this.burst(OU), this.showNext(), this.turn.retry(performance.now())
      }
      burst(UU) {
        const jU = performance.now(),
          eU = [];
        for (const [FU, OU, pU] of UU) {
          const UU = [FU, OU, pU];
          this.lastSeenFilled = UU, this.foreseen.delete(UU.join()) || eU.push(UU)
        }
        const nU = this.isHolding(jU);
        for (const FU of eU) {
          if (this.lastFilled = FU, nU && this.pressFilled) {
            this.turn.filled(FU, jU);
            continue
          }
          const UU = this.turn.arrived(FU, jU);
          if (null !== UU) {
            this.pressFilled = nU;
            for (const [jU, eU] of this.foreseen) eU <= UU && this.foreseen.delete(jU)
          }
        }
        this.juice.filled(UU)
      }
      showNext() {
        var UU;
        this.outline.show(null !== (UU = this.aimed) && void 0 !== UU ? UU : this.nextCell.Jl(this.lastFilled))
      }
      afterRender(UU) {
        var jU;
        this.turn.look(UU);
        const eU = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === eU ? null : eU.position), this.outline.show(null !== (jU = this.aimed) && void 0 !== jU ? jU : this.nextCell.get())
      }
      isHolding(UU) {
        return null !== this.altMs && UU - this.altMs <= 500
      }
      attemptAltAction(UU) {
        const jU = performance.now();
        if (this.isHolding(jU) || (this.pressFilled = !1), this.altMs = jU, this.pressFilled) return "preventPlacement";
        const eU = this.findAimed(UU);
        if (null !== eU) return this.foreseen.set(eU.join(), jU), this.lastFilled = eU, this.aimed = null, this.showNext(), this.turn.filled(eU, jU), this.pressFilled = !0, "preventPlacement";
        {
          const eU = this.nextCell.get();
          null !== eU && this.turn.tapped(UU, eU, jU)
        }
      }
      holdPressOnEntity() {
        const UU = performance.now();
        this.pressFilled && this.isHolding(UU) && (this.altMs = UU)
      }
      findAimed(UU) {
        return function(UU, jU, eU, nU, FU, OU, pU) {
          const KU = UU.yV(jU),
            TU = null === KU || null === UU.blockNameToBlockId(KU.name, !0) ? null : KU.name,
            wU = UU.getPositionView(jU),
            {
              origin: qU,
              direction: uU
            } = UU.getActionRay(),
            AU = Ge(nU, {
              from: qU,
              dir: uU,
              reach: me(UU, jU),
              solid: eU
            }, (jU => {
              const eU = [nU[jU], nU[jU + 1], nU[jU + 2]];
              return !Gj(FU[nU[jU + 3]], UU.getBlockId(...eU)) && !pU.has(eU.join()) && UU.isBlockInLoadedChunk(...eU) && !Ce(eU, wU)
            }), (UU => null === TU || TU === Vj(FU[nU[UU + 3]])), (UU => null !== OU && nU[UU] === OU[0] && nU[UU + 1] === OU[1] && nU[UU + 2] === OU[2]));
          return -1 === AU ? null : [nU[AU], nU[AU + 1], nU[AU + 2]]
        }(this.api, this.localPlayerId, UU, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(UU) {
        const {
          ghostCells: jU
        } = this, [eU, nU, FU] = yj(this.palette[jU[UU + 3]]);
        return [jU[UU], jU[UU + 1], jU[UU + 2], eU, nU, FU]
      }
    }

    function xe(UU, jU) {
      return jU % 4 !== 3
    }
    class ve {
      constructor(UU) {
        this.api = UU, this.sent = !1
      }
      yu() {
        this.sent || KU.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Pe = eU(4005),
      de = eU(66381);

    function Un(UU, jU, eU) {
      const nU = [255 * UU, 255 * jU, 255 * eU],
        [FU, OU, pU] = nU.map((UU => UU + .4 * (255 - UU)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / de.c,
        maxLifeTime: .55 / de.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * de.c * de.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...nU, 1],
          maxColor: [FU, OU, pU, 1]
        }, {
          timeFraction: 1,
          minColor: [...nU, 0],
          maxColor: [FU, OU, pU, 0]
        }],
        blendMode: Pe.h.Standard
      }
    }
    const jn = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / de.c,
      maxLifeTime: .9 / de.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * de.c * de.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Pe.h.OneOne
    };
    class en {
      constructor(UU, jU) {
        this.api = UU, this.localPlayerId = jU, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(UU) {
        if (this.api.particlesEnabled())
          for (const [jU, eU, nU, FU, OU, pU] of UU.slice(0, 3)) {
            const UU = `${FU},${OU},${pU}`;
            let KU = this.chips.get(UU);
            void 0 === KU && (KU = this.api.createParticles(Un(FU, OU, pU), {
              pos: [jU + .5, eU + .5, nU + .5]
            }), this.chips.set(UU, KU));
            for (let jU = 0; jU < 8; jU++) this.setPoint(jU, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            KU.emitPoints([jU + .5, eU + .5, nU + .5], this.points, 8)
          }
      }
      layerDone(UU) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const jU = UU.length / 3;
        if (0 === jU || !this.api.particlesEnabled()) return;
        const eU = Math.min(jU, 48),
          [nU, FU, OU] = [UU[0] + .5, UU[1] + 1, UU[2] + .5];
        let pU = 0;
        for (let KU = 0; KU < eU; KU++) {
          const TU = 3 * Math.floor(KU * jU / eU);
          for (let jU = 0; jU < 2; jU++) this.setPoint(pU++, UU[TU] + Math.random() - nU, UU[TU + 1] + 1 - FU, UU[TU + 2] + Math.random() - OU, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(jn, {
          pos: [nU, FU, OU]
        }), this.sparkles.emitPoints([nU, FU, OU], this.points, pU)
      }
      dispose() {
        var UU;
        for (const jU of this.chips.values()) jU.stop();
        this.chips.clear(), null === (UU = this.sparkles) || void 0 === UU || UU.stop(), this.sparkles = null
      }
      setPoint(UU, jU, eU, nU, FU) {
        const OU = 4 * UU;
        this.points[OU] = jU, this.points[OU + 1] = eU, this.points[OU + 2] = nU, this.points[OU + 3] = FU
      }
    }
    const nn = "SpecialAction1",
      Fn = "KeyY",
      On = "KeyX";

    function pn(UU) {
      let {
        placement: jU
      } = UU;
      const eU = (0, TU.i)(Mj, jU.getView()),
        {
          t: nU
        } = (0, qU.P)(),
        {
          isTouchScreen: FU
        } = (0, KU.p)(["isTouchScreen"]),
        pU = (0, OU.useContext)(RU),
        uU = null !== eU,
        JU = uU && !eU.blocked && !eU.waiting;
      if ((0, tU.b)((UU => uU && !UU.repeat && !(0, HU.isTypingInInput)() && !(0, lU.s)() && !FU), (UU => {
          const eU = function(UU, jU, eU) {
            if (UU === On) return jU.stop;
            if (UU === Fn) return eU ? jU.build : Tn;
            return wU.x[nn].includes(UU) ? jU.rotate : null
          }(UU.code, jU, JU);
          null !== eU && (UU.stopPropagation(), eU())
        })), !uU) return null;
      let aU = FU ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return eU.blocked ? aU = "plotsGame:placementOffPlot" : eU.toClear > 0 ? aU = "plotsGame:placementClear" : "placeSpot" !== pU.hint && "placeBuild" !== pU.hint || (aU = null), (0, IU.jsx)(WU.g, {
        placement: "bottom",
        children: (0, IU.jsxs)("div", {
          ref: pU.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, IU.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: nU(XU(eU.id).displayName.translationKey)
          }), null !== aU && (0, IU.jsx)("div", {
            className: AU()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: eU.refusals > 0
            }),
            children: nU(aU)
          }, eU.refusals), (0, IU.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, IU.jsxs)(Ae.f, {
              onClick: jU.rotate,
              children: [(0, IU.jsx)(Kn, {
                noaAction: nn
              }), nU("plotsGame:placementRotate")]
            }), (0, IU.jsxs)(Ae.T, {
              onClick: jU.stop,
              children: [(0, IU.jsx)(Kn, {
                keyCode: On
              }), nU("general:cancel")]
            }), (0, IU.jsx)("span", {
              ref: pU.buildRef,
              className: AU()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === pU.hint && JU && FU
              }),
              children: (0, IU.jsxs)(Ae.o, {
                disabled: !JU,
                onClick: jU.build,
                children: [(0, IU.jsx)(Kn, {
                  keyCode: Fn
                }), nU("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Kn(UU) {
      return (0, IU.jsx)(fU.d, {
        className: "PlotsPlacementKey",
        ...UU
      })
    }

    function Tn() {}
    var wn = eU(4290),
      qn = eU(42487),
      un = eU(2742),
      An = eU(1600);
    const Jn = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function Wn(UU) {
      let {
        hud: jU
      } = UU;
      const eU = (0, TU.i)(jj, jU.getPlot()),
        [nU, FU] = (0, OU.useState)(null),
        pU = (0, qn.G)(nU);
      if ("none" === eU[0]) return null;
      const [, KU, wU, qU, uU, lU] = eU;
      return (0, IU.jsx)("div", {
        className: AU()("PlotsPlotBannerContainer", {
          Below: pU
        }),
        children: (0, IU.jsx)(an, {
          plotX: KU,
          plotZ: wU,
          ownerName: qU,
          ownerId: uU,
          relation: lU,
          plaqueRef: FU
        }, `${KU},${wU}`)
      })
    }

    function an(UU) {
      var jU, eU;
      let {
        plotX: nU,
        plotZ: FU,
        ownerName: OU,
        ownerId: pU,
        relation: KU,
        plaqueRef: TU
      } = UU;
      const {
        t: wU
      } = (0, qU.P)(), uU = (0, un.j)("hiddenPlayerNames"), lU = (0, un.j)("players"), JU = null === pU ? null : null !== (jU = null === (eU = lU.byId[pU]) || void 0 === eU ? void 0 : eU.cosmetics) && void 0 !== jU ? jU : null, WU = wU("plotsGame:plotBannerCoords", {
        x: nU,
        z: FU
      }), zU = "own" === KU || null !== OU;
      return (0, IU.jsxs)("div", {
        ref: TU,
        className: AU()("PlotsPlotBanner", {
          Own: "own" === KU,
          Shared: "shared" === KU
        }),
        role: "status",
        children: [(0, IU.jsxs)("span", {
          className: AU()("PlotsPlotBannerSeal", {
            Face: null !== JU
          }),
          children: [null !== JU && (0, IU.jsx)(wn.b, {
            cosmetics: JU
          }), null === JU && (0, IU.jsx)(aU.c, {
            name: Jn[KU]
          })]
        }), (0, IU.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, IU.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === KU && wU("plotsGame:plotBannerYours"), "own" !== KU && null !== OU && wU("plotsGame:plotBannerOwner", {
              name: (0, An.d)(OU, uU)
            }), !zU && WU]
          }), zU && (0, IU.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [WU, "shared" === KU && (0, IU.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: wU("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const zn = function(UU, jU, eU, nU) {
      let {
        localPlayerId: FU
      } = nU;
      const KU = new Fj;
      let TU = null,
        wU = null,
        qU = null,
        uU = null,
        AU = null,
        lU = null;
      const JU = [];
      return {
        onCreate: UU => {
          TU = new en(UU, FU);
          const jU = new Uj;
          wU = new Me(UU, FU, TU, jU), qU = new vj(UU, FU), uU = new YU(UU, qU), AU = new ue(UU, FU, wU.nextCell), lU = new ve(UU), JU.push((0, pU.K)((0, OU.createElement)(Te, {
            hud: KU,
            guide: AU,
            tracker: jU,
            placement: qU
          }, (0, OU.createElement)(Wn, {
            hud: KU
          }), (0, OU.createElement)(hU, {
            journal: uU
          }), (0, OU.createElement)(ne, {
            placement: qU
          }), (0, OU.createElement)(pn, {
            placement: qU
          })), {
            content: (0, OU.createElement)(Ie, {
              journal: uU,
              hud: KU,
              guide: AU
            })
          }))
        },
        yu: () => {
          lU.yu(), wU.yu(), qU.yu(), uU.yu()
        },
        onPlayerAttemptAltAction: (UU, jU, eU, nU, FU, OU) => {
          if (null !== OU) return void wU.holdPressOnEntity();
          const pU = void 0 === jU ? null : [jU, eU, nU];
          return wU.attemptAltAction(pU)
        },
        onPlayerClickUp: () => {
          wU.endPress()
        },
        onAfterRender: (UU, jU) => {
          qU.afterRender(jU), wU.afterRender(jU), AU.afterRender(jU)
        },
        onClose: () => {
          for (const UU of JU) UU();
          TU.dispose(), wU.dispose(), qU.dispose(), TU = null, wU = null, qU = null, uU = null, AU = null, lU = null
        },
        onReceivedMessageFromServer: (UU, jU) => {
          if ("plotsPlot" === UU) KU.receivePlot(jU);
          else if ("plotsBlueprint" === UU) {
            const UU = jU;
            wU.Gu(UU), qU.Gu(UU)
          } else "plotsJournal" === UU ? uU.Gu(jU) : "plotsJournalOpen" === UU ? uU.openFromServer(jU) : "plotsPreviewEnd" === UU ? qU.endFromServer() : "plotsGuide" === UU ? KU.receiveGuide(jU) : "plotsGuideDone" === UU && KU.receiveGuideDone()
        }
      }
    }
  },
  66381: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => nU,
      g: () => OU
    });
    const nU = 1 / .6,
      FU = {
        kind: "smokePuff"
      };
    class OU {
      constructor(UU, jU, eU) {
        this.style = UU, this.capacity = jU, this.half = eU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, jU, eU) {
        var nU;
        let FU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eU === this.lastFrame) return !1;
        if (this.lastFrame = eU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const OU = null !== (nU = this.particles) && void 0 !== nU ? nU : this.make(UU, jU, eU);
        return OU && (OU.moveTo(jU, this.half), OU.emit(FU)), !0
      }
      make(UU, jU, eU) {
        if (eU - this.failedFrame < this.retryFrames && eU >= this.failedFrame) return null;
        const OU = UU.createParticles(function(UU, jU) {
          var eU;
          const [
            [OU, pU, KU],
            [TU, wU, qU]
          ] = UU.colours, [uU, AU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, lU = {
            minColor: [OU, pU, KU, uU],
            maxColor: [TU, wU, qU, AU]
          }, JU = [{
            timeFraction: 0,
            ...lU
          }];
          return UU.hold && JU.push({
            timeFraction: UU.hold,
            ...lU
          }), JU.push({
            timeFraction: 1,
            minColor: [OU, pU, KU, 0],
            maxColor: [TU, wU, qU, 0]
          }), {
            texture: null !== (eU = UU.texture) && void 0 !== eU ? eU : UU.soft ? FU : "square_particle",
            capacity: jU,
            minLifeTime: UU.life[0] / nU,
            maxLifeTime: UU.life[1] / nU,
            minEmitPower: UU.power[0] * nU,
            maxEmitPower: UU.power[1] * nU,
            minSize: UU.size[0],
            maxSize: UU.size[1],
            emitRate: 0,
            gravity: [0, UU.lift * nU * nU, 0],
            dir1: [-UU.spread, 1, -UU.spread],
            dir2: [UU.spread, 1, UU.spread],
            colorGradients: JU,
            blendMode: UU.blendMode
          }
        }(this.style, this.capacity), {
          pos: jU,
          half: this.half
        });
        return OU.isLive() ? (this.retryFrames = 0, this.particles = OU, OU) : (OU.dispose(), this.failedFrame = eU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42903: (UU, jU, eU) => {
    eU.d(jU, {
      c: () => pU,
      e: () => KU,
      i: () => TU
    });
    const nU = new Map,
      FU = [];

    function OU() {
      for (const UU of FU) UU()
    }

    function pU(UU) {
      var jU;
      return nU.set(UU, (null !== (jU = nU.get(UU)) && void 0 !== jU ? jU : 0) + 1), OU(), () => {
        const jU = nU.get(UU) - 1;
        0 === jU ? nU.delete(UU) : nU.set(UU, jU), OU()
      }
    }

    function KU() {
      return [...nU.keys()]
    }

    function TU(UU) {
      FU.push(UU)
    }
  },
  39122: (UU, jU, eU) => {
    eU.d(jU, {
      C: () => GU,
      G: () => hU,
      H: () => YU,
      I: () => VU,
      b: () => TU,
      c: () => oU,
      f: () => KU,
      j: () => rU,
      m: () => NU,
      n: () => RU,
      q: () => ZU,
      s: () => BU,
      v: () => cU,
      z: () => IU
    });
    var nU = eU(32);
    const FU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      OU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      pU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      KU = OU.filter((UU => "docsButton" !== UU)),
      TU = pU.filter((UU => "aiHelperButton" !== UU)),
      wU = "codeEditorTutorials",
      qU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      lU = null;
    const JU = new Set,
      WU = new Set;
    let aU = null;
    const zU = new Set,
      fU = new Set;

    function tU() {
      fU.forEach((UU => {
        UU()
      }))
    }

    function HU() {
      if (!AU) {
        const UU = nU.g.getItem(wU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function DU(UU) {
      const jU = HU();
      jU[UU] || (AU = {
        ...jU,
        [UU]: !0
      }, nU.g.setItem(wU, AU))
    }

    function RU(UU) {
      return "docsOverview" === UU ? OU : "aiHelperOverview" === UU ? pU : lU ? FU[lU] : []
    }

    function LU(UU) {
      return ("worldCodeButton" !== UU || !HU().worldCodeIntroShown) && !zU.has(UU)
    }

    function SU(UU) {
      var jU;
      return (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU ? aU.stepsDone : JU
    }

    function cU(UU, jU) {
      if (! function(UU) {
          return aU ? aU.name === UU : "welcome" === UU
        }(UU) || !LU(jU) || SU(UU).has(jU)) return !1;
      if (aU) return !0;
      const eU = qU[jU];
      return eU ? !HU()[eU] || WU.has(jU) : !HU()[uU[UU]]
    }

    function NU(UU) {
      var jU;
      return null !== (jU = RU(UU).find((jU => cU(UU, jU)))) && void 0 !== jU ? jU : null
    }

    function XU(UU) {
      var jU;
      DU(uU[UU]), (null === (jU = aU) || void 0 === jU ? void 0 : jU.name) === UU && (aU = null)
    }

    function oU(UU) {
      const jU = (aU ? [aU.name] : ["welcome", "docsOverview"]).find((jU => NU(jU) === UU));
      if (!jU) return;
      SU(jU).add(UU);
      const eU = qU[UU];
      eU && (DU(eU), aU || WU.add(UU)), null === NU(jU) && XU(jU), tU()
    }

    function EU(UU, jU) {
      const eU = RU(UU),
        nU = SU(UU);
      for (let FU = eU.indexOf(jU) - 1; FU >= 0; FU--)
        if (nU.has(eU[FU]) && LU(eU[FU])) return eU[FU];
      return null
    }

    function BU(UU, jU) {
      return null !== EU(UU, jU)
    }

    function ZU(UU, jU) {
      const eU = EU(UU, jU);
      eU && (SU(UU).delete(eU), tU())
    }

    function rU(UU) {
      XU(UU), "welcome" === UU && RU("welcome").forEach((UU => {
        const jU = qU[UU];
        jU && DU(jU)
      })), tU()
    }

    function YU(UU) {
      aU = {
        name: UU,
        stepsDone: new Set
      }, tU()
    }

    function IU() {
      (aU || 0 !== JU.size || 0 !== WU.size) && (aU = null, JU.clear(), WU.clear(), tU())
    }

    function GU(UU, jU) {
      const eU = jU ? UU : lU === UU ? null : lU;
      eU !== lU && (lU = eU, tU())
    }

    function hU(UU, jU) {
      zU.has(UU) === jU && (jU ? zU.delete(UU) : zU.add(UU), tU())
    }

    function VU(UU) {
      return fU.add(UU), () => {
        fU.delete(UU)
      }
    }
  },
  66968: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => pU,
      f: () => uU
    });
    var nU = eU(9945),
      FU = eU(9971),
      OU = eU(9986);
    const pU = [0, 0, 0, 1, 1, 1],
      KU = (0, FU.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      TU = (0, FU.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      wU = (0, FU.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      qU = [0, 1, 2, 3].map((UU => (0, FU.e)((0, FU.m)([
        [3, 2, 0, 5, 7, 3]
      ], UU))));

    function uU(UU) {
      const {
        kW: jU,
        model: eU,
        blockModel: FU,
        meta: uU
      } = nU.j[UU];
      return void 0 !== jU ? jU : "CentreCross" === eU ? KU : null !== FU && void 0 !== FU && FU.startsWith("torch") ? uU.halfblockPlacement === OU.e.side ? qU[uU.rot - 1] : uU.halfblockPlacement === OU.e.top ? wU : TU : pU
    }
  },
  42672: (UU, jU, eU) => {
    function nU(UU, jU) {
      return null === UU || null === jU ? UU === jU : UU[0] === jU[0] && UU[1] === jU[1] && UU[2] === jU[2]
    }

    function FU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    eU.d(jU, {
      c: () => FU,
      e: () => nU
    })
  },
  42736: (UU, jU, eU) => {
    function nU(UU) {
      return UU.includes("Leaf Bed")
    }

    function FU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !nU(UU)
    }

    function OU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return nU(UU) || FU(UU) || OU(UU)
    }
    eU.d(jU, {
      c: () => pU,
      g: () => nU,
      i: () => OU,
      l: () => FU
    })
  },
  42733: (UU, jU, eU) => {
    eU.d(jU, {
      e: () => KU
    });
    var nU = eU(42736),
      FU = eU(9945);
    let OU = null;

    function pU() {
      if (null !== OU) return OU;
      const UU = [],
        jU = [],
        eU = [],
        pU = [];
      for (const OU of Object.keys(FU.p))(0, nU.g)(OU) ? UU.push(OU) : (0, nU.l)(OU) && jU.push(OU), (0, nU.i)(OU) && eU.push(OU), (OU.includes(" Bed Head") || OU.includes(" Strongbed Head")) && pU.push(OU);
      return OU = {
        leafBeds: UU,
        woolBeds: jU,
        strongBeds: eU,
        beds: [...UU, ...jU, ...eU],
        bedHeads: pU
      }, OU
    }
    const KU = {
      get leafBeds() {
        return pU().leafBeds
      },
      get woolBeds() {
        return pU().woolBeds
      },
      get strongBeds() {
        return pU().strongBeds
      },
      get beds() {
        return pU().beds
      },
      get bedHeads() {
        return pU().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66890: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);