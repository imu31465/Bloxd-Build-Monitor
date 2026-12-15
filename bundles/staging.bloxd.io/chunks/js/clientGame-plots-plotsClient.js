export const id = 29;
export const ids = [29];
export const modules = {
  37671: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => GO,
      e: () => FO,
      g: () => fO,
      j: () => gO
    });
    var kO = EO(1230),
      LO = EO.n(kO),
      zO = EO(58),
      nO = EO(74),
      dO = EO(1646),
      BO = EO(1768),
      HO = EO(1643),
      QO = EO(1443),
      hO = EO(1358),
      VO = EO(37674),
      tO = EO(1265);

    function gO(OO) {
      const [yO, EO] = (0, zO.useState)((() => (0, VO.t)(OO)));
      return (0, zO.useEffect)((() => (EO((0, VO.t)(OO)), (0, VO.S)((() => {
        EO((0, VO.t)(OO))
      })))), [OO]), yO
    }

    function wO(OO, yO) {
      "function" === typeof OO ? OO(yO) : OO && (OO.current = yO)
    }

    function bO(OO) {
      let {
        tutorial: yO,
        step: EO,
        enabled: kO = !0
      } = OO;
      const LO = gO(yO);
      return kO && LO === EO
    }

    function DO(OO, yO) {
      const EO = (0, VO.u)(OO),
        kO = EO.indexOf(yO);
      return !EO.slice(kO + 1).some((yO => (0, VO.D)(OO, yO)))
    }

    function UO(OO, yO, EO, kO) {
      let {
        tutorial: LO,
        step: zO,
        waitForClick: nO = !1,
        onPrevious: dO
      } = OO;
      const BO = yO && (0, VO.A)(LO, zO),
        HO = yO && !DO(LO, zO),
        hO = nO ? kO : EO;
      let tO = null;
      BO ? tO = () => {
        null === dO || void 0 === dO || dO(), (0, VO.x)(LO, zO)
      } : HO && (tO = () => {
        (0, VO.p)(LO)
      }), (0, QO.s)("popup", null !== hO && void 0 !== hO ? hO : EO, tO, yO && null !== hO, null, BO ? void 0 : "controller:menusSkipTutorial")
    }

    function RO(OO) {
      let {
        tutorial: yO,
        step: EO,
        text: kO,
        waitForClick: LO = !1,
        onPrevious: zO
      } = OO;
      const {
        t: nO
      } = (0, hO.B)(), dO = DO(yO, EO);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialStepText",
          children: kO
        }), (0, tO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, VO.A)(yO, EO) && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === zO || void 0 === zO || zO(), (0, VO.x)(yO, EO)
            },
            children: nO("tutorial:back")
          }), !LO && (0, tO.jsx)(BO.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.i)(EO)
            },
            padDefaultFocus: !0,
            children: nO(dO ? "tutorial:done" : "tutorial:next")
          }), !dO && (0, tO.jsx)(BO.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, VO.p)(yO)
            },
            children: nO("tutorial:skip")
          })]
        })]
      })
    }
    const KO = 6;

    function cO(OO) {
      let {
        rect: yO,
        margin: EO
      } = OO;
      const kO = Math.max(0, yO.top - EO),
        LO = yO.bottom + EO,
        zO = Math.max(0, yO.left - EO),
        nO = yO.right + EO;
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: LO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: 0,
            width: zO,
            height: LO - kO
          }
        }), (0, tO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kO,
            left: nO,
            right: 0,
            height: LO - kO
          }
        })]
      })
    }

    function FO(OO) {
      let {
        target: yO,
        placement: EO,
        boxRef: kO,
        className: BO,
        spotlight: QO = !0,
        spotlightMargin: hO = KO,
        children: VO
      } = OO;
      const {
        getArrowProps: gO,
        getTooltipProps: wO,
        setTooltipRef: bO,
        setTriggerRef: DO,
        update: UO
      } = (0, dO.e)({
        placement: EO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hO]
      });
      (0, zO.useLayoutEffect)((() => {
        DO(yO)
      }), [yO, DO]);
      const RO = function(OO, yO) {
        const [EO, kO] = (0, zO.useState)(null);
        return (0, zO.useEffect)((() => {
          if (!yO || !OO) return void kO(null);
          let EO = 0,
            LO = null;
          const zO = () => {
            const yO = OO.getBoundingClientRect();
            LO && yO.left === LO.left && yO.top === LO.top && yO.width === LO.width && yO.height === LO.height || (LO = yO, kO(yO)), EO = requestAnimationFrame(zO)
          };
          return zO(), () => {
            cancelAnimationFrame(EO)
          }
        }), [OO, yO]), EO
      }(yO, QO);
      (0, zO.useEffect)((() => {
        null === UO || void 0 === UO || UO()
      }), [RO, UO]), (0, zO.useEffect)((() => {
        if (QO || !yO || !UO) return;
        const OO = new ResizeObserver((() => {
          UO()
        }));
        return OO.observe(yO), yO.parentElement && OO.observe(yO.parentElement), () => {
          OO.disconnect()
        }
      }), [yO, QO, UO]), (0, zO.useEffect)((() => {
        QO && (null === yO || void 0 === yO || yO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [yO, QO]);
      const FO = (0, zO.useCallback)((OO => {
        bO(OO), kO && (kO.current = OO)
      }), [bO, kO]);
      return (0, nO.createPortal)((0, tO.jsxs)(tO.Fragment, {
        children: [RO && (0, tO.jsx)(cO, {
          rect: RO,
          margin: hO
        }), (0, tO.jsxs)("div", {
          ref: FO,
          ...wO({
            className: LO()("tooltip-container SmallTextLight TutorialStep", BO)
          }),
          children: [VO, (0, tO.jsx)("div", {
            ...gO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, HO.o)())
    }
    const fO = (0, zO.forwardRef)((function(OO, yO) {
      let {
        placement: EO = "right",
        children: kO,
        ...LO
      } = OO;
      const nO = bO(LO),
        dO = (0, zO.useRef)(null),
        BO = (0, zO.useRef)(null);
      UO(LO, nO, dO, BO);
      const [HO, QO] = (0, zO.useState)(null), hO = kO.ref, VO = (0, zO.useCallback)((OO => {
        BO.current = OO, QO(OO), wO(yO, OO), wO(hO, OO)
      }), [yO, hO]);
      return (0, tO.jsxs)(tO.Fragment, {
        children: [(0, zO.cloneElement)(kO, {
          ref: VO
        }), nO && (0, tO.jsx)(FO, {
          target: HO,
          placement: EO,
          boxRef: dO,
          children: (0, tO.jsx)(RO, {
            ...LO
          })
        })]
      })
    }));

    function GO(OO) {
      const yO = bO(OO),
        EO = (0, zO.useRef)(null);
      return UO(OO, yO, EO, null), yO ? (0, nO.createPortal)((0, tO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, tO.jsx)("div", {
          ref: EO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, tO.jsx)(RO, {
            ...OO
          })
        })
      }), (0, HO.o)()) : null
    }
  },
  65692: (OO, yO, EO) => {
    EO.d(yO, {
      e: () => dO,
      g: () => BO,
      j: () => nO,
      k: () => HO,
      l: () => QO
    });
    var kO = EO(65699),
      LO = EO(65138);
    const zO = .35,
      nO = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      dO = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      BO = [.95, .2, .15];
    class HO {
      constructor() {
        this.groups = []
      }
      add(OO, yO, EO, LO, zO) {
        let nO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kO.c;
        for (const kO of this.groups)
          if (VO(kO, LO, zO)) return kO.cells.push(OO, yO, EO), void kO.boxes.push(nO);
        this.groups.push({
          rgb: LO,
          look: zO,
          cells: [OO, yO, EO],
          boxes: [nO]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class QO {
      constructor(OO) {
        this.api = OO, this.shown = []
      }
      show(OO) {
        const yO = [];
        for (const EO of OO) {
          const OO = this.shown.findIndex((OO => {
            let {
              group: yO
            } = OO;
            return VO(yO, EO.rgb, EO.look) && tO(yO, EO)
          })); - 1 === OO ? yO.push(this.build(EO)) : (yO.push(this.shown[OO]), this.shown.splice(OO, 1))
        }
        this.dispose(), this.shown = yO
      }
      dispose() {
        for (const {
            meshes: OO
          }
          of this.shown)
          for (const yO of OO) this.api.disposeGameMesh(yO);
        this.shown = []
      }
      build(OO) {
        const {
          rgb: yO,
          look: EO,
          boxes: kO
        } = OO, nO = [yO[0] + (1 - yO[0]) * zO, yO[1] + (1 - yO[1]) * zO, yO[2] + (1 - yO[2]) * zO], dO = [this.buildMesh(OO.cells, yO, EO.alpha, ((OO, yO, LO, zO) => {
          hO(OO, yO, LO, kO[zO], EO.size, !1)
        })), this.buildMesh(OO.cells, nO, EO.alpha, ((OO, yO, LO, zO) => {
          hO(OO, yO, LO, kO[zO], EO.size, !0)
        }))];
        return EO.crossed && dO.push(this.buildMesh(OO.cells, yO, .9, ((OO, yO, kO) => {
          (0, LO.n)(OO, yO, kO, EO.size + .01, .12)
        }))), {
          group: OO,
          meshes: dO
        }
      }
      buildMesh(OO, yO, EO, kO) {
        const LO = [OO[0], OO[1], OO[2]],
          zO = [],
          nO = [];
        for (let dO = 0; dO < OO.length; dO += 3) kO(zO, nO, [OO[dO] - LO[0] + .5, OO[dO + 1] - LO[1] + .5, OO[dO + 2] - LO[2] + .5], dO / 3);
        return this.api.createGameMesh({
          positions: zO,
          indices: nO
        }, {
          rgb: [yO[0], yO[1], yO[2]],
          alpha: EO
        }, LO)
      }
    }

    function hO(OO, yO, EO, kO, zO, nO) {
      for (let dO = 0; dO < kO.length; dO += 6) {
        const BO = [0, 0, 0],
          HO = [0, 0, 0];
        for (let OO = 0; OO < 3; OO++) BO[OO] = EO[OO] + ((kO[dO + OO] + kO[dO + OO + 3]) / 2 - .5) * zO, HO[OO] = (kO[dO + OO + 3] - kO[dO + OO]) * zO;
        (0, LO.g)(OO, yO, BO, HO, nO)
      }
    }

    function VO(OO, yO, EO) {
      return OO.rgb[0] === yO[0] && OO.rgb[1] === yO[1] && OO.rgb[2] === yO[2] && OO.look === EO
    }

    function tO(OO, yO) {
      if (OO.cells.length !== yO.cells.length) return !1;
      for (let EO = 0; EO < OO.cells.length; EO++)
        if (OO.cells[EO] !== yO.cells[EO]) return !1;
      return OO.boxes.every(((OO, EO) => OO === yO.boxes[EO]))
    }
  },
  65701: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => bk
    });
    const kO = [0, 90, 180, 270],
      LO = "plotsBlueprintRequest";
    var zO = EO(58),
      nO = EO(4114),
      dO = EO(21),
      BO = EO(1759),
      HO = EO(2407),
      QO = EO(1358),
      hO = EO(1230),
      VO = EO.n(hO),
      tO = EO(1962),
      gO = EO(41797),
      wO = EO(41363),
      bO = EO(1674),
      DO = EO(2574),
      UO = EO(2400),
      RO = EO(5913),
      KO = EO(2158);

    function cO() {}
    const FO = (0, zO.createContext)({
      hint: null,
      journalRef: cO,
      placementCardRef: cO,
      buildRef: cO
    });
    var fO = EO(24);
    const GO = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      ZO = {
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
      vO = ["small", "medium", "large"].flatMap((OO => GO.flat().filter((yO => ZO[yO].tier === OO))));

    function JO(OO) {
      return ZO[OO]
    }
    const pO = new Map(GO.flatMap((OO => OO.slice(1).map(((yO, EO) => [yO, OO[EO]])))));

    function mO(OO) {
      var yO;
      return null !== (yO = pO.get(OO)) && void 0 !== yO ? yO : null
    }
    const jO = {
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

    function sO(OO, yO) {
      const EO = new Set(OO),
        kO = function(OO) {
          const yO = new Set(OO);
          return new Set(vO.filter((OO => {
            const EO = mO(OO);
            return null === EO || yO.has(EO)
          })))
        }(EO);
      return vO.map((OO => {
        const LO = OO === yO;
        if (EO.has(OO)) return {
          id: OO,
          active: LO,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const zO = jO[OO],
          nO = void 0 === zO || zO.firstBuild && EO.size > 0 ? null : zO.key;
        return kO.has(OO) ? {
          id: OO,
          active: LO,
          note: nO,
          state: "open",
          unlockedBy: null
        } : {
          id: OO,
          active: LO,
          note: nO,
          state: "locked",
          unlockedBy: mO(OO)
        }
      }))
    }
    const oO = "plotsJournalChanged";
    class iO {
      constructor(OO, yO) {
        this.api = OO, this.placement = yO, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Dh(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = OO => {
          this.placement.start(OO), (0, nO.k)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(LO, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      Th(OO) {
        let [, yO, EO] = OO;
        this.pages = sO(yO, EO), fO.l.Bh(oO, this.pages, !0)
      }
      openFromServer(OO) {
        let [, yO] = OO;
        this.openRequested = yO, this.xh()
      }
      xh() {
        const OO = this.openRequested;
        null === OO || dO.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, tO.o)() || (0, KO.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = OO, (0, nO.D)()))
      }
      Dh(OO) {
        this.reported.has(OO) || (this.reported.add(OO), this.api.sendMessageToServer(LO, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: OO
        }))
      }
    }
    var lO = EO(1265);
    const TO = "KeyJ";

    function uO(OO) {
      let {
        journal: yO
      } = OO;
      const EO = (0, BO.k)(oO, yO.getPages()),
        {
          isTouchScreen: kO
        } = (0, dO.r)(["isTouchScreen"]),
        {
          t: LO
        } = (0, QO.B)(),
        HO = (0, zO.useContext)(FO),
        hO = null !== EO;
      return (0, zO.useEffect)((() => hO ? (0, gO.b)(TO) : void 0), [hO]), (0, RO.d)((OO => hO && OO.code === TO && !OO.repeat && !(0, KO.isTypingInInput)()), (OO => {
        (0, tO.X)(OO, !0, nO.D)
      })), null === EO ? null : (0, lO.jsx)(wO.d, {
        placement: "topRight",
        children: (0, lO.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, lO.jsxs)("button", {
            ref: HO.journalRef,
            type: "button",
            className: VO()("PlotsJournalButton SmallTextBold", {
              Touch: kO
            }),
            onClick: nO.D,
            children: [(0, lO.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, lO.jsx)(DO.c, {
                itemName: "Book",
                amount: 0
              })
            }), LO("plotsGame:journalButton"), !kO && (0, lO.jsx)(UO.c, {
              className: "PlotsJournalButtonKey",
              keyCode: TO
            }), "openJournal" === HO.hint && (0, lO.jsx)(bO.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var qO = EO(12305);
    const xO = [0, 90, 180, 270],
      NO = /^(meta\|rot\d)\|([lrud]+)$/,
      IO = "nesw",
      YO = /^meta\|([nesw]*)\|?(Stacked)?$/,
      XO = function(OO) {
        const yO = new WeakMap;
        return (EO, kO) => {
          let LO = yO.get(EO);
          return void 0 === LO && (LO = OO(EO, kO), yO.set(EO, LO)), LO
        }
      }((OO => new aO(OO)));
    class aO {
      constructor(OO) {
        this.blockMetadata = OO, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const yO = new Set(Object.keys(OO).map((yO => OO[yO].id)));
        yO.add(0), this.maxBlockId = Math.max(...yO)
      }
      static
      for (OO) {
        return XO(OO)
      }
      getBlockIdMapping(OO, yO) {
        const EO = this.getBlockIdMappingKey(OO, yO);
        let kO = this.blockIdMappings.get(EO);
        return void 0 === kO && xO.includes(OO) && (kO = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, OO, yO), this.blockIdMappings.set(EO, kO)), kO
      }
      turnBlockId(OO, yO, EO) {
        return this.mapBlockId(this.blockMetadata[OO], yO, this.getRotationMapping(yO, EO), EO)
      }
      getBlockIdMappingKey(OO, yO) {
        return `r${OO}|m${Number(yO)}`
      }
      createBlockIdMapping(OO, yO, EO, kO) {
        const LO = new Uint16Array(yO + 1),
          zO = this.getRotationMapping(EO, kO);
        for (const nO in OO) {
          const yO = OO[nO];
          LO[yO.id] = this.mapBlockId(yO, EO, zO, kO)
        }
        return LO
      }
      getRotationMapping(OO, yO) {
        const EO = Math.round(OO / 90),
          kO = new Uint8Array(4);
        for (let LO = 0; LO < 4; LO++) kO[LO] = (4 + LO - EO) % 4;
        if (yO) {
          let OO = kO[0];
          kO[0] = kO[1], kO[1] = OO, OO = kO[2], kO[2] = kO[3], kO[3] = OO
        }
        return kO
      }
      mapBlockId(OO, yO, EO, kO) {
        var LO;
        const {
          blockMetadata: zO
        } = this, nO = Math.round(yO / 90), {
          id: dO,
          meta: BO
        } = OO, {
          rot: HO,
          rootName: QO,
          metaStr: hO
        } = BO;
        let VO;
        const [, tO, gO] = null !== (LO = YO.exec(hO)) && void 0 !== LO ? LO : [];
        if (void 0 !== tO) {
          var wO, bO;
          VO = null !== (wO = null === (bO = zO[`${QO}|meta|${[IO.split("").filter(((OO,yO)=>tO.split("").some((OO=>{const EO=IO.indexOf(OO);return((kO?3-EO:EO)+nO)%4===yO})))).join(""),gO].filter(Boolean).join("|")}`]) || void 0 === bO ? void 0 : bO.id) && void 0 !== wO ? wO : dO
        } else if (null === HO) VO = dO;
        else {
          var DO, UO, RO;
          const OO = EO[HO - 1] + 1;
          let yO = hO.replace(`rot${HO}`, `rot${OO}`);
          kO && BO.stairsCorner && (yO = yO.replace(/(Left|Right)$/, (OO => "Left" === OO ? "Right" : "Left"))), kO && "Chest" === QO && (yO = yO.replace(/\|(left|right)$/, ((OO, yO) => "left" === yO ? "|right" : "|left"))), kO && "door" === (null === (DO = zO[QO]) || void 0 === DO ? void 0 : DO.model) && (yO = yO.endsWith("|right") ? yO.slice(0, -6) : `${yO}|right`);
          const LO = NO.exec(yO);
          if (kO && null !== LO) {
            const OO = "lrud".split("").filter((OO => LO[2].includes("l" === OO ? "r" : "r" === OO ? "l" : OO)));
            yO = `${LO[1]}|${OO.join("")}`
          }
          const nO = `${QO}|${yO}`;
          if (VO = null !== (UO = null === (RO = zO[nO]) || void 0 === RO ? void 0 : RO.id) && void 0 !== UO ? UO : null, null === VO) {
            const OO = zO[QO];
            VO = OO.rootMetaDesc === nO ? OO.id : dO
          }
        }
        return VO
      }
    }

    function CO(OO, yO, EO) {
      let {
        xRotationMappedOrigin: kO,
        shouldSwapXZ: LO
      } = EO;
      const zO = LO ? yO : OO;
      return null === kO ? zO : kO - zO
    }

    function PO(OO, yO, EO) {
      let {
        zRotationMappedOrigin: kO,
        shouldSwapXZ: LO
      } = EO;
      const zO = LO ? OO : yO;
      return null === kO ? zO : kO - zO
    }
    const rO = {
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
      WO = new Map;

    function AO(OO, yO) {
      const EO = `${OO}|${yO}`;
      let kO = WO.get(EO);
      if (void 0 === kO) {
        const {
          size: LO,
          palette: zO,
          layers: nO
        } = rO[OO], dO = 90 === yO || 270 === yO, [BO, HO] = dO ? [LO[2], LO[0]] : [LO[0], LO[2]], QO = function(OO, yO, EO) {
          let kO = null,
            LO = null,
            zO = !1;
          switch (OO) {
            case 0:
              break;
            case 90:
              kO = yO - 1, zO = !0;
              break;
            case 180:
              kO = yO - 1, LO = EO - 1;
              break;
            case 270:
              LO = EO - 1, zO = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${OO}`)
          }
          return {
            xRotationMappedOrigin: kO,
            zRotationMappedOrigin: LO,
            shouldSwapXZ: zO
          }
        }(yO, BO, HO), hO = aO.for(qO.h), VO = zO.map((OO => (0, qO.g)(hO.turnBlockId((0, qO.j)(OO), yO, !1)))), tO = [];
        nO.forEach(((OO, yO) => {
          OO.split(" ").forEach(((OO, EO) => {
            for (let kO = 0; kO < OO.length; kO++)
              if ("." !== OO[kO]) {
                const LO = [CO(kO, EO, QO), yO, PO(kO, EO, QO)];
                tO.push({
                  offset: LO,
                  block: VO[OO.charCodeAt(kO) - "a".charCodeAt(0)]
                })
              }
          }))
        })), kO = {
          size: [BO, LO[1], HO],
          cells: tO
        }, WO.set(EO, kO)
      }
      return kO
    }
    const eO = "plotsBuildProgressChanged",
      SO = new Map;

    function MO(OO, yO, EO) {
      let kO = 0,
        LO = 0;
      return function(OO) {
        let yO = SO.get(OO);
        if (void 0 === yO) {
          const kO = [];
          for (const {
              offset: yO
            }
            of AO(OO, 0).cells) {
            var EO;
            kO[yO[1]] = (null !== (EO = kO[yO[1]]) && void 0 !== EO ? EO : 0) + 1
          }
          yO = kO, SO.set(OO, yO)
        }
        return yO
      }(OO).forEach(((OO, EO) => {
        kO += OO, EO > yO && (LO += OO)
      })), {
        id: OO,
        filled: kO - LO - EO,
        total: kO
      }
    }
    class Oy {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(OO) {
        this.shown = OO, this.topOpen = 0, null === OO && this.Bh(null)
      }
      update(OO, yO, EO) {
        const kO = this.shown;
        null !== kO && (OO >= yO && (this.topOpen = EO), this.Bh(MO(kO.id, yO - kO.y, OO >= yO ? EO : this.topOpen + EO)))
      }
      Bh(OO) {
        const yO = this.progress;
        (null === OO || void 0 === OO ? void 0 : OO.id) === (null === yO || void 0 === yO ? void 0 : yO.id) && (null === OO || void 0 === OO ? void 0 : OO.filled) === (null === yO || void 0 === yO ? void 0 : yO.filled) && (null === OO || void 0 === OO ? void 0 : OO.total) === (null === yO || void 0 === yO ? void 0 : yO.total) || (this.progress = OO, fO.l.Bh(eO, OO, !0))
      }
    }
    const yy = "plotsPlotChanged",
      Ey = "plotsGuideChanged",
      ky = "plotsGuideDone";
    class Ly {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(OO) {
        this.plot = OO, fO.l.Bh(yy, OO, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(OO) {
        this.guide = OO, fO.l.Bh(Ey, OO, !0)
      }
      receiveGuideDone() {
        fO.l.Bh(ky, void 0, !0)
      }
    }
    var zy = EO(1443),
      ny = EO(65618),
      dy = EO(37671),
      By = EO(1784);

    function Hy(OO) {
      let {
        onSkip: yO,
        className: EO
      } = OO;
      const {
        t: kO
      } = (0, QO.B)();
      return (0, lO.jsx)("button", {
        type: "button",
        className: VO()("PlotsGuideSkipButton", EO),
        ...(0, By.h)(yO, "pointerup"),
        children: kO("tutorial:skip")
      })
    }

    function Qy(OO) {
      let {
        target: yO,
        placement: EO,
        spotlight: kO = null,
        children: LO
      } = OO;
      const {
        t: nO
      } = (0, QO.B)(), dO = (0, zO.useRef)(yO);
      return dO.current = yO, (0, zy.s)("popup", dO, null === kO ? null : kO.onSkip, null !== kO, null, "controller:menusSkipTutorial"), (0, lO.jsxs)(dy.e, {
        target: yO,
        placement: EO,
        className: VO()("PlotsGuideBubble", {
          Passive: null === kO
        }),
        spotlight: null !== kO,
        spotlightMargin: 30,
        children: [(0, lO.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, lO.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: ny,
            alt: "",
            draggable: !1
          }), (0, lO.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: nO("plotsGame:maverickName")
          }), null !== kO && (0, lO.jsx)(Hy, {
            onSkip: kO.onSkip
          })]
        }), (0, lO.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: LO
        })]
      })
    }

    function hy(OO) {
      let {
        className: yO,
        icon: EO,
        title: kO,
        children: LO
      } = OO;
      return (0, lO.jsxs)("div", {
        className: VO()("PlotsCard", yO),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, lO.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, lO.jsx)(bO.c, {
            name: EO
          })
        }), (0, lO.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, lO.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: kO
          }), LO]
        })]
      })
    }

    function Vy(OO) {
      let {
        progress: yO,
        goal: EO
      } = OO;
      const kO = Math.min(yO, EO);
      return (0, lO.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, lO.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": EO,
          "aria-valuenow": kO,
          children: (0, lO.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${kO/EO})`
            }
          })
        }), (0, lO.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [kO, "/", EO]
        })]
      })
    }

    function ty(OO) {
      let {
        progress: yO,
        guide: EO
      } = OO;
      const {
        t: kO
      } = (0, QO.B)(), {
        isTouchScreen: LO
      } = (0, dO.r)(["isTouchScreen"]), zO = yO.filled < 5;
      return (0, lO.jsxs)(lO.Fragment, {
        children: [(zO || yO.total - yO.filled <= 5) && (0, lO.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, lO.jsx)("div", {
            ref: EO.bindHand,
            className: "PlotsGuideHand",
            children: (0, lO.jsx)(bO.c, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, lO.jsx)(wO.d, {
          placement: "bottom",
          children: (0, lO.jsxs)(hy, {
            icon: "hammer",
            title: kO(JO(yO.id).displayName.translationKey),
            children: [zO && (0, lO.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: LO ? kO("plotsGame:guideBuildTouch") : gy(kO)
            }), (0, lO.jsx)(Vy, {
              progress: yO.filled,
              goal: yO.total
            })]
          })
        })]
      })
    }

    function gy(OO) {
      const yO = HO.w["alt-fire"][0];
      return "Mouse3" === yO ? OO("plotsGame:guideBuildRightClick") : OO("plotsGame:guideBuildKeys", {
        key: (0, HO.n)(yO)
      })
    }

    function wy() {
      return (0, lO.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, lO.jsx)(bO.c, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var by = EO(1235),
      Dy = EO(1245),
      Uy = EO(1468),
      Ry = EO(4988),
      Ky = EO(45172),
      cy = EO(44338),
      Fy = EO(44121),
      fy = EO(41631),
      Gy = EO(12325),
      Zy = EO(12343),
      vy = EO(404),
      Jy = EO(44031);
    const py = new Map([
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
      my = [...fy.c.blockRemoveActionRoots, ...Fy.d, ...Gy.j, "Board", "Code Block", "Custom Lobby Block"],
      jy = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let sy = null;

    function oy() {
      return sy ??= function() {
        const OO = iy(),
          yO = Math.max(...OO.map((OO => qO.h[OO].id))) + 1,
          EO = new Int32Array(yO),
          kO = new Int32Array(yO),
          LO = new Uint8Array(yO).fill(1),
          zO = new Uint8Array(yO),
          nO = new Uint8Array(yO),
          dO = new Array(yO).fill("Air"),
          BO = new Map,
          HO = OO => {
            let yO = BO.get(OO);
            return void 0 === yO && (yO = BO.size + 1, BO.set(OO, yO)), yO
          },
          QO = new Set(my);
        for (const VO of OO) {
          var hO;
          const {
            id: OO,
            meta: yO,
            altActionable: BO,
            canBePlacedOver: tO
          } = qO.h[VO];
          EO[OO] = HO(ly(VO));
          const gO = yO.stairsCorner;
          if (null === gO) kO[OO] = EO[OO];
          else {
            const EO = gO.endsWith("Right");
            kO[OO] = HO(`${yO.rootName}|rot${EO?yO.rot%4+1:yO.rot}|${yO.halfblockPlacement}|${gO.replace("Right","Left")}`)
          }
          LO[OO] = tO ? 1 : 0, zO[OO] = BO || null !== yO.open || VO in Jy.b || QO.has(yO.rootName) || void 0 !== (0, Fy.h)(yO.rootName) ? 1 : 0;
          const {
            rootName: wO
          } = yO;
          nO[OO] = null !== yO.open || Fy.d.includes(wO) || wO.includes("Bookshelf") || wO.includes("Mailbox") ? 1 : 0, dO[OO] = null !== (hO = (0, cy.g)(OO)) && void 0 !== hO ? hO : wO
        }
        return {
          kinds: EO,
          shapes: kO,
          empty: LO,
          inUse: zO,
          ownAltActionMessage: nO,
          placingItems: dO
        }
      }(), sy
    }

    function iy() {
      return Object.keys(qO.h).filter((OO => qO.h[OO].name === OO))
    }

    function ly(OO) {
      var yO;
      const EO = qO.h[OO],
        {
          rootName: kO,
          rot: LO
        } = EO.meta,
        [, ...zO] = (null !== (yO = EO.rootMetaDesc) && void 0 !== yO ? yO : OO).split("|"),
        nO = zO.filter((OO => !("meta" === OO || jy.test(OO) || (0, Zy.A)(EO) && /^[nesw]+$/.test(OO) || "single" === OO && !0 === qO.h[kO].connectedTexture || Gy.j.includes(kO) && /^[lrud]+$/.test(OO) || vy.u.includes(kO) && /^(left|right)$/.test(OO))));
      return [kO, ...nO].map((OO => "fenceGate" === EO.model && OO === `rot${LO}` ? "rot" + ((LO - 1) % 2 + 1) : OO)).join("|")
    }

    function Ty(OO, yO) {
      const {
        kinds: EO,
        shapes: kO
      } = oy();
      return EO[OO] === EO[yO] || kO[OO] === kO[yO]
    }

    function uy(OO) {
      return 1 === oy().empty[OO]
    }

    function qy(OO) {
      return oy().placingItems[OO]
    }

    function xy(OO) {
      return py.get(qO.h[OO].meta.rootName)
    }
    var Ny = EO(65699),
      Iy = EO(809);
    class Yy {
      constructor(OO) {
        this.api = OO, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(OO) {
        const yO = Iy.i.Zh;
        this.chunks = [];
        for (let EO = 0; EO < OO.length; EO += 3) {
          const kO = Math.floor(OO[EO] / yO),
            LO = Math.floor(OO[EO + 1] / yO),
            zO = Math.floor(OO[EO + 2] / yO);
          this.watches(kO, LO, zO) || this.chunks.push(kO, LO, zO)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const OO = performance.now();
        if (OO - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = OO;
        let yO = !1;
        for (let EO = 0; EO < this.chunks.length; EO += 3) {
          const OO = this.api.getChunkVersion(this.chunks[EO], this.chunks[EO + 1], this.chunks[EO + 2]);
          this.versions[EO / 3] !== OO && (this.versions[EO / 3] = OO, yO = !0)
        }
        return yO
      }
      watches(OO, yO, EO) {
        for (let kO = 0; kO < this.chunks.length; kO += 3)
          if (this.chunks[kO] === OO && this.chunks[kO + 1] === yO && this.chunks[kO + 2] === EO) return !0;
        return !1
      }
    }
    var Xy = EO(65692);

    function ay(OO, yO, EO, kO, LO) {
      if (!OO.isBlockInLoadedChunk(yO, kO - 6, EO) || !OO.isBlockInLoadedChunk(yO, kO + 6 + LO, EO) || !OO.canModifyBlockAt(yO, kO, EO)) return NaN;
      let zO = kO - 1;
      if (0 !== OO.getBlockId(yO, zO, EO)) {
        for (; zO < kO + 6 && 0 !== OO.getBlockId(yO, zO + 1, EO);) zO++;
        return zO
      }
      for (; zO > kO - 6;)
        if (zO--, 0 !== OO.getBlockId(yO, zO, EO)) return zO;
      return NaN
    }

    function Cy(OO, yO, EO, kO, LO) {
      let zO = 0;
      for (let nO = kO + 1; nO <= kO + LO; nO++) 0 !== OO.getBlockId(yO, nO, EO) && zO++;
      return zO
    }

    function Py(OO) {
      const yO = new Map;
      for (const nO of OO) {
        var EO;
        if (Number.isNaN(nO)) return null;
        yO.set(nO, (null !== (EO = yO.get(nO)) && void 0 !== EO ? EO : 0) + 1)
      }
      let kO = NaN,
        LO = 0;
      for (const [nO, dO] of yO)(dO > LO || dO === LO && nO < kO) && (kO = nO, LO = dO);
      let zO = 0;
      for (const nO of OO) zO += Math.abs(nO - kO);
      return zO
    }

    function ry(OO, yO, EO, kO) {
      const {
        eye: LO,
        forward: zO,
        tanHalfFovX: nO,
        tanHalfFovY: dO
      } = OO, [BO, HO] = function(OO) {
        let [yO, EO, kO] = OO;
        const LO = Math.hypot(yO, kO),
          [zO, nO] = [kO / LO, -yO / LO];
        return [
          [zO, 0, nO],
          [EO * nO, kO * zO - yO * nO, -EO * zO]
        ]
      }(zO), [QO, hO] = [yO * nO, EO * dO], VO = zO[0] + QO * BO[0] + hO * HO[0], tO = zO[1] + hO * HO[1], gO = zO[2] + QO * BO[2] + hO * HO[2], wO = (kO - LO[1]) / tO;
      return wO > 0 && wO < 1 / 0 ? [LO[0] + wO * VO, LO[2] + wO * gO] : null
    }
    const Wy = "plotsBlueprintPlacementChanged",
      Ay = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class ey {
      constructor(OO, yO) {
        this.api = OO, this.localPlayerId = yO, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = OO => {
          var yO, EO, kO, zO;
          const nO = null !== (yO = null === (EO = this.placing) || void 0 === EO ? void 0 : EO.rotation) && void 0 !== yO ? yO : 0,
            {
              size: dO
            } = AO(OO, nO),
            BO = this.api.oR(this.localPlayerId),
            [HO, QO] = null !== (kO = null !== (zO = function(OO, yO, EO, kO) {
              const [LO, zO, nO] = yO, [dO, BO, HO] = [Math.floor(EO[0]), Math.floor(EO[1]), Math.floor(EO[2])], QO = 6 + Math.max(LO, nO) / 2, [hO, VO] = [Math.ceil(QO + LO / 2), Math.ceil(QO + nO / 2)], [tO, gO] = [dO - hO, HO - VO], [wO, bO] = [2 * hO + 1, 2 * VO + 1], DO = new Float64Array(wO * bO), UO = new Uint16Array(wO * bO);
              for (let fO = 0; fO < wO; fO++)
                for (let yO = 0; yO < bO; yO++) {
                  const EO = ay(OO, tO + fO, gO + yO, BO, zO);
                  DO[fO * bO + yO] = EO, Number.isNaN(EO) || (UO[fO * bO + yO] = Cy(OO, tO + fO, gO + yO, EO, zO))
                }
              const RO = Math.hypot(kO[0], kO[2]),
                KO = [];
              let cO = null,
                FO = 1 / 0;
              for (let fO = 0; fO + LO <= wO; fO++)
                for (let OO = 0; OO + nO <= bO; OO++) {
                  const [yO, zO] = [tO + fO, gO + OO], [BO, hO] = [yO + LO / 2 - EO[0], zO + nO / 2 - EO[2]], VO = Math.hypot(BO, hO);
                  if (VO > QO || dO >= yO - 2 && dO < yO + LO + 2 && HO >= zO - 2 && HO < zO + nO + 2) continue;
                  KO.length = 0;
                  let wO = 0;
                  for (let EO = 0; EO < LO; EO++)
                    for (let yO = 0; yO < nO; yO++) KO.push(DO[(fO + EO) * bO + OO + yO]), wO += UO[(fO + EO) * bO + OO + yO];
                  const GO = Py(KO);
                  if (null === GO) continue;
                  const ZO = VO + 3 * (GO + wO) + (1 - (0 === RO ? 1 : (BO * kO[0] + hO * kO[2]) / (VO * RO))) / 2 * 6;
                  ZO < FO && (FO = ZO, cO = [yO, zO])
                }
              return cO
            }(this.api, dO, BO, this.camera.forward)) && void 0 !== zO ? zO : this.cornerOnTarget(dO)) && void 0 !== kO ? kO : [Math.floor(BO[0]) + 2, Math.floor(BO[2])];
          this.placing = {
            id: OO,
            rotation: nO,
            corner: [HO, this.playerLevel(), QO],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(LO, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: OO,
            rotation: yO,
            corner: EO
          } = this.placing, LO = kO[(kO.indexOf(yO) + 1) % kO.length], [zO, , nO] = AO(OO, yO).size, [dO, , BO] = AO(OO, LO).size;
          this.moveTo(EO[0] + Math.floor(zO / 2) - Math.floor(dO / 2), EO[2] + Math.floor(nO / 2) - Math.floor(BO / 2), LO)
        }, this.hoverAt = (OO, yO) => {
          this.placing.hover = [OO, yO], this.moveCentreTo(this.camera, OO, yO)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (OO, yO) => {
          const EO = this.placing,
            {
              eye: kO,
              forward: LO,
              tanHalfFovX: zO,
              tanHalfFovY: nO
            } = this.camera,
            dO = {
              eye: [kO[0], kO[1], kO[2]],
              forward: [LO[0], LO[1], LO[2]],
              tanHalfFovX: zO,
              tanHalfFovY: nO
            },
            BO = EO.corner[1],
            HO = ry(dO, OO, yO, BO);
          EO.hover = null, EO.drag = HO && {
            view: dO,
            ground: HO,
            corner: [EO.corner[0], EO.corner[2]],
            level: BO
          }
        }, this.dragTo = (OO, yO) => {
          const EO = this.placing.drag,
            kO = EO && ry(EO.view, OO, yO, EO.level);
          null !== EO && null !== kO && this.moveTo(EO.corner[0] + Math.round(kO[0] - EO.ground[0]), EO.corner[1] + Math.round(kO[1] - EO.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const OO = this.view;
          OO.waiting || (OO.blocked ? this.Bh({
            ...OO,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const OO = this.placing,
            {
              id: yO,
              rotation: EO,
              corner: kO
            } = OO;
          this.api.sendMessageToServer(LO, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: yO,
            plotsCornerX: kO[0],
            plotsCornerY: kO[1],
            plotsCornerZ: kO[2],
            plotsRotation: EO
          }), OO.sent = {
            atMs: performance.now(),
            corner: [...kO],
            rotation: EO,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(LO, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new Yy(OO), this.meshes = new Xy.l(OO)
      }
      getView() {
        return this.view
      }
      xh() {
        const OO = this.placing;
        null !== OO && (null !== OO.sent && !OO.sent.timedOut && performance.now() - OO.sent.atMs > Ky.e ? (OO.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(OO) || this.chunkWatch.changed() || this.view.settled !== Sy(OO, this.view.blocked)) && this.update())
      }
      afterRender(OO) {
        ! function(OO, yO) {
          for (let EO = 0; EO < 3; EO++) yO.eye[EO] = OO.cameraPosition[EO], yO.forward[EO] = OO.cameraDirection[EO];
          yO.tanHalfFovX = OO.tanHalfFovX, yO.tanHalfFovY = OO.tanHalfFovY
        }(OO, this.camera);
        const yO = this.placing;
        null !== yO && null !== yO.hover && this.moveCentreTo(this.camera, yO.hover[0], yO.hover[1])
      }
      Th(OO) {
        const yO = this.placing;
        if (null === yO || null === yO.sent || "active" !== OO[0]) return;
        const {
          sent: EO
        } = yO, [, kO, LO, zO, nO, dO, BO] = OO;
        LO && kO === yO.id && BO === EO.rotation && zO === EO.corner[0] && nO === EO.corner[1] && dO === EO.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(OO) {
        let [yO, , EO] = OO;
        const kO = this.api.getTargetedBlock();
        if (null === kO) return null;
        const [LO, , zO] = kO.position;
        return [LO - Math.floor(yO / 2), zO - Math.floor(EO / 2)]
      }
      playerLevel() {
        var OO;
        const [yO, EO, kO] = this.api.oR(this.localPlayerId);
        if (null !== (OO = this.api.getLocalPlayerMovement()) && void 0 !== OO && OO.onGround) return Math.ceil(EO - .01);
        const [LO, zO, nO] = [Math.floor(yO), Math.floor(EO), Math.floor(kO)];
        for (let dO = zO; dO >= zO - 2; dO--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(LO, dO, nO))) return dO + 1;
        return zO
      }
      followPlayerLevel(OO) {
        if (My(OO)) return !1;
        const yO = this.playerLevel();
        return yO !== OO.corner[1] && (OO.corner[1] = yO, !0)
      }
      moveCentreTo(OO, yO, EO) {
        const kO = this.placing,
          LO = ry(OO, yO, EO, kO.corner[1]);
        if (null !== LO) {
          const [OO, , yO] = AO(kO.id, kO.rotation).size;
          this.moveTo(Math.round(LO[0] - OO / 2), Math.round(LO[1] - yO / 2))
        }
      }
      moveTo(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const kO = this.placing;
        if (My(kO)) return;
        const [LO, zO, nO] = kO.corner;
        if (this.centreOnPlot(LO, nO) && !this.centreOnPlot(OO, yO, EO))
          if (this.centreOnPlot(OO, nO, EO)) yO = nO;
          else {
            if (!this.centreOnPlot(LO, yO, EO)) return;
            OO = LO
          } OO === LO && yO === nO && EO === kO.rotation || (kO.rotation = EO, kO.corner = [OO, zO, yO], kO.moved = !0, kO.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(OO, yO) {
        let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: kO,
          corner: LO
        } = this.placing, [zO, , nO] = AO(kO, EO).size;
        return this.api.canModifyBlockAt(OO + Math.floor(zO / 2), LO[1], yO + Math.floor(nO / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Bh(null)
      }
      update() {
        const {
          id: OO,
          rotation: yO,
          corner: EO,
          refusals: kO
        } = this.placing, LO = new Xy.k, zO = [];
        let nO = !1,
          dO = 0;
        for (const {
            offset: hO,
            block: VO
          }
          of AO(OO, yO).cells) {
          const [OO, yO, kO] = [EO[0] + hO[0], EO[1] + hO[1], EO[2] + hO[2]];
          zO.push(OO, yO, kO);
          const BO = !this.api.canModifyBlockAt(OO, yO, kO),
            HO = this.api.getBlockId(OO, yO, kO),
            QO = !uy(HO) && !Ty(this.api.blockNameToBlockId(VO), HO);
          nO ||= BO, dO += QO ? 1 : 0, BO || QO ? LO.add(OO, yO, kO, Xy.g, Xy.e) : LO.add(OO, yO, kO, xy(VO), Ay, (0, Ny.d)(VO))
        }
        this.chunkWatch.watch(zO), this.meshes.show(LO.toArray());
        const BO = this.view,
          HO = My(this.placing),
          QO = Sy(this.placing, nO);
        (null === BO || void 0 === BO ? void 0 : BO.id) === OO && BO.blocked === nO && BO.toClear === dO && BO.waiting === HO && BO.refusals === kO && BO.settled === QO || this.Bh({
          id: OO,
          blocked: nO,
          toClear: dO,
          waiting: HO,
          refusals: kO,
          settled: QO
        })
      }
      Bh(OO) {
        this.view = OO, fO.l.Bh(Wy, OO, !0)
      }
    }

    function Sy(OO, yO) {
      let {
        moved: EO,
        stillSinceMs: kO
      } = OO;
      return !yO && performance.now() - kO >= (EO ? 1500 : 6e3)
    }

    function My(OO) {
      let {
        sent: yO
      } = OO;
      return null !== yO && !yO.timedOut
    }
    var OE = EO(6496);
    class yE {
      constructor(OO) {
        this.placement = OO, this.press = null
      }
      down(OO) {
        if (null !== this.press) return !1;
        const {
          id: yO,
          mouse: EO,
          x: kO,
          y: LO,
          atMs: zO
        } = OO;
        return this.press = {
          id: yO,
          mouse: EO,
          x: kO,
          y: LO,
          atMs: zO,
          moved: !1
        }, EO || this.placement.beginDrag(OO.ndcX, OO.ndcY), !0
      }
      move(OO) {
        const yO = this.press;
        null !== yO && yO.id === OO.id && (yO.moved ||= Math.hypot(OO.x - yO.x, OO.y - yO.y) > 8), OO.mouse ? this.placement.hoverAt(OO.ndcX, OO.ndcY) : (null === yO || void 0 === yO ? void 0 : yO.id) === OO.id && this.placement.dragTo(OO.ndcX, OO.ndcY)
      }
      up(OO) {
        const yO = this.press;
        (null === yO || void 0 === yO ? void 0 : yO.id) === OO.id && (this.move(OO), this.end(), !yO.moved && (yO.mouse || OO.atMs - yO.atMs <= 250) && this.placement.tap())
      }
      cancel(OO) {
        var yO;
        (null === (yO = this.press) || void 0 === yO ? void 0 : yO.id) === OO && this.end()
      }
      leave(OO) {
        let {
          id: yO,
          mouse: EO
        } = OO;
        EO && this.placement.endHover(), this.cancel(yO)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const EE = "PlotsPlacementLayer";

    function kE(OO) {
      let {
        placement: yO
      } = OO;
      return null === (0, BO.k)(Wy, yO.getView()) ? null : (0, lO.jsx)(LE, {
        placement: yO
      })
    }

    function LE(OO) {
      let {
        placement: yO
      } = OO;
      (0, OE.b)(!0, !0, EE);
      const EO = (0, zO.useMemo)((() => new yE(yO)), [yO]);
      return (0, lO.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: OO => {
          "mouse" === OO.pointerType && 0 !== OO.button || !EO.down(zE(OO)) || OO.currentTarget.setPointerCapture(OO.pointerId)
        },
        onPointerMove: OO => {
          EO.move(zE(OO))
        },
        onPointerUp: OO => {
          EO.up(zE(OO))
        },
        onPointerCancel: OO => {
          EO.cancel(OO.pointerId)
        },
        onLostPointerCapture: OO => {
          EO.cancel(OO.pointerId)
        },
        onPointerLeave: OO => {
          EO.leave(zE(OO))
        },
        "aria-hidden": !0
      })
    }

    function zE(OO) {
      const {
        left: yO,
        top: EO,
        width: kO,
        height: LO
      } = OO.currentTarget.getBoundingClientRect();
      return {
        id: OO.pointerId,
        mouse: "mouse" === OO.pointerType,
        x: OO.clientX,
        y: OO.clientY,
        ndcX: (OO.clientX - yO) / kO * 2 - 1,
        ndcY: 1 - (OO.clientY - EO) / LO * 2,
        atMs: OO.timeStamp
      }
    }

    function nE() {
      return (0, Uy.u)().some((OO => OO !== Uy.f && OO !== EE))
    }
    const dE = 2500;

    function BE(OO) {
      let {
        hud: yO,
        guide: EO,
        tracker: kO,
        placement: LO,
        children: nO
      } = OO;
      const {
        t: hO
      } = (0, QO.B)(), {
        isTouchScreen: VO
      } = (0, dO.r)(["isTouchScreen"]), tO = (0, BO.k)(Ey, yO.getGuide()), gO = (0, BO.k)(yy, yO.getPlot()), wO = (0, BO.k)(eO, kO.get()), bO = function(OO) {
        const {
          loadingOverlayVisible: yO
        } = (0, dO.r)(["loadingOverlayVisible"]), EO = (0, by.h)(), kO = (0, Ry.e)(), [LO, nO] = (0, zO.useState)(nE);
        (0, zO.useEffect)((() => {
          const OO = () => {
            nO(nE())
          };
          OO();
          const yO = (0, Uy.s)(OO),
            EO = (0, Uy.o)(OO);
          return () => {
            yO(), EO()
          }
        }), []);
        const HO = (0, BO.k)(Wy, OO.getView()),
          QO = "clientGame" === (0, Dy.r)(EO);
        return {
          hudHidden: kO || yO,
          journalOpen: QO,
          covered: LO || EO.length > 0 && !QO,
          placing: null === HO ? null : HO.settled ? "placeBuild" : "placeSpot"
        }
      }(LO), DO = function(OO, yO, EO) {
        return "none" === OO[0] || EO.hudHidden || EO.journalOpen || EO.covered ? null : null !== EO.placing ? EO.placing : null !== yO ? "build" : "choose" === OO[1] ? "openJournal" : null
      }(tO, null === wO ? null : wO.id, bO), UO = function() {
        const [OO, yO] = (0, zO.useState)(null), [EO, kO] = (0, zO.useState)(!1);
        return (0, BO.g)(ky, (() => {
          yO(performance.now())
        })), (0, zO.useEffect)((() => {
          if (null === OO) return;
          const yO = window.setTimeout((() => {
              kO(!0)
            }), dE),
            EO = window.setTimeout((() => {
              kO(!1)
            }), 7500);
          return () => {
            window.clearTimeout(yO), window.clearTimeout(EO)
          }
        }), [OO]), EO
      }() && !bO.hudHidden && !bO.covered && !bO.journalOpen && null === bO.placing, [RO, KO] = (0, zO.useState)(!1);
      (0, zO.useEffect)((() => {
        bO.journalOpen && KO(!0)
      }), [bO.journalOpen]);
      const [cO, fO] = (0, zO.useState)(null), [GO, ZO] = (0, zO.useState)(null), [vO, JO] = (0, zO.useState)(null), pO = (0, zO.useMemo)((() => ({
        hint: DO,
        journalRef: fO,
        placementCardRef: ZO,
        buildRef: JO
      })), [DO]), mO = "plot" === gO[0] && "own" === gO[5], jO = VO && !RO && mO ? {
        onSkip: EO.skip
      } : null;
      return (0, lO.jsxs)(FO.Provider, {
        value: pO,
        children: [nO, "openJournal" === DO && null !== cO && (0, lO.jsx)(Qy, {
          target: cO,
          placement: "left",
          spotlight: jO,
          children: VO ? hO("plotsGame:guideOpenJournal") : hO("plotsGame:guideOpenJournalKeys", {
            key: (0, HO.n)(TO)
          })
        }), "placeSpot" === DO && null !== GO && (0, lO.jsxs)(lO.Fragment, {
          children: [VO && (0, lO.jsx)(wy, {}), (0, lO.jsx)(Qy, {
            target: GO,
            placement: "top",
            children: hO(VO ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === DO && null !== vO && null !== GO && (0, lO.jsx)(Qy, {
          target: VO ? vO : GO,
          placement: "top",
          children: hO(VO ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === DO && null !== wO && (0, lO.jsx)(ty, {
          progress: wO,
          guide: EO
        }), UO && null !== cO && (0, lO.jsx)(Qy, {
          target: cO,
          placement: "left",
          children: hO("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var HE = EO(65316),
      QE = EO(65324);
    class hE {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.nextCell = EO, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = OO => {
          this.hand = OO
        }
      }
      afterRender(OO) {
        const yO = this.hand;
        if (null === yO) return;
        const EO = this.nextCell.get();
        if (null === EO) return void(0, HE.g)(yO, !0);
        const kO = (0, QE.d)(yO, OO, this.api.getPositionView(this.localPlayerId), EO, 1, 40);
        null !== kO && (0, HE.e)(yO, Math.round(100 * kO.x) / 100, Math.round(100 * kO.y) / 100)
      }
    }
    var VE = EO(1768),
      tE = EO(6501),
      gE = EO(1077);
    const wE = {
        farm_hut: EO.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: EO.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: EO.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: EO.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: EO.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: EO.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: EO.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: EO.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: EO.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: EO.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: EO.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: EO.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      bE = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      DE = ["market_stand", "rusticHome_tent", "farm_hut"].map((OO => ({
        id: OO,
        blocks: AO(OO, 0).cells.length
      }))).sort(((OO, yO) => OO.blocks - yO.blocks)).map(((OO, yO) => ({
        ...OO,
        effortKey: bE[yO]
      })));

    function UE(OO) {
      let {
        onBuild: yO
      } = OO;
      const {
        t: EO
      } = (0, QO.B)();
      return (0, lO.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, lO.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, lO.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: EO("plotsGame:guidePickTitle")
          }), (0, lO.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, lO.jsx)("img", {
              src: ny,
              alt: "",
              draggable: !1
            }), EO("plotsGame:guidePickNote")]
          }), (0, lO.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: DE.map((OO => {
              let {
                id: kO,
                blocks: LO,
                effortKey: zO
              } = OO;
              return (0, lO.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, lO.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    yO(kO)
                  },
                  children: (0, lO.jsx)("img", {
                    src: wE[kO],
                    alt: "",
                    draggable: !1
                  })
                }), (0, lO.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, lO.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, lO.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: EO(JO(kO).displayName.translationKey)
                    }), (0, lO.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: EO(zO)
                    }), (0, lO.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: EO("plotsGame:journalBlocks", {
                        blocks: String(LO)
                      })
                    })]
                  }), (0, lO.jsx)(VE.j, {
                    onClick: () => {
                      yO(kO)
                    },
                    children: EO("plotsGame:placementBuild")
                  })]
                })]
              }, kO)
            }))
          })]
        })
      })
    }

    function RE(OO) {
      let {
        direction: yO,
        disabled: EO,
        onTurn: kO
      } = OO;
      const {
        t: LO
      } = (0, QO.B)();
      return (0, lO.jsx)("div", {
        className: VO()("PlotsJournalArrow", yO),
        children: (0, lO.jsx)(VE.d, {
          disabled: EO,
          ariaLabel: LO("Forward" === yO ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            kO(yO)
          },
          children: (0, lO.jsx)(bO.c, {
            name: "angle-up"
          })
        })
      })
    }
    var KE = EO(5315);
    const cE = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function FE(OO) {
      let {
        page: yO,
        building: EO,
        onBuild: kO,
        onPutAway: LO
      } = OO;
      const {
        t: zO
      } = (0, QO.B)(), {
        displayName: nO,
        tier: dO
      } = JO(yO.id), BO = AO(yO.id, 0).cells.length, HO = "locked" === yO.state, hO = EO ? VE.d : VE.j;
      return (0, lO.jsxs)("article", {
        className: VO()("PlotsJournalPage", {
          Locked: HO
        }),
        children: [(0, lO.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: zO(nO.translationKey)
        }), (0, lO.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [zO(cE[dO]), " \xb7 ", zO("plotsGame:journalBlocks", {
            blocks: String(BO)
          })]
        }), (0, lO.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [vO.map((OO => (0, lO.jsx)("img", {
            className: VO()({
              Shown: OO === yO.id
            }),
            src: wE[OO],
            alt: "",
            draggable: !1
          }, OO))), "completed" === yO.state && (0, lO.jsx)("span", {
            className: "PlotsJournalStamp",
            children: zO("plotsGame:journalBuilt")
          }), HO && (0, lO.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, lO.jsx)(bO.c, {
              name: "lock"
            })
          })]
        }), null !== yO.note && (0, lO.jsx)("p", {
          className: "PlotsJournalNote",
          children: zO(yO.note)
        }), (0, lO.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === yO.state && (0, lO.jsx)("p", {
            className: "PlotsJournalHint",
            children: zO("plotsGame:journalLocked", {
              name: zO(JO(yO.unlockedBy).displayName.translationKey)
            })
          }), yO.active && (0, lO.jsxs)(lO.Fragment, {
            children: [(0, lO.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: zO("plotsGame:journalBuilding")
            }), (0, lO.jsx)(VE.g, {
              onClick: LO,
              children: zO("plotsGame:journalPutAway")
            })]
          }), !HO && !yO.active && (0, lO.jsx)(hO, {
            onClick: () => {
              kO(yO.id)
            },
            children: zO("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function fE(OO) {
      let {
        className: yO,
        page: EO,
        hidden: kO,
        building: LO,
        journal: nO
      } = OO;
      const dO = (0, zO.useRef)(null);
      return (0, KE.d)(dO, kO), (0, lO.jsxs)("div", {
        ref: dO,
        className: VO()("PlotsJournalSide", yO),
        children: [void 0 !== EO && (0, lO.jsx)(FE, {
          page: EO,
          building: LO,
          onBuild: nO.build,
          onPutAway: nO.putAway
        }), void 0 === EO && (0, lO.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var GE = EO(2382);

    function ZE(OO) {
      return Math.cos((0, GE.h)(OO))
    }

    function vE(OO) {
      return (0, GE.w)(Math.acos(vy.c.clamp(OO, -1, 1)))
    }

    function JE(OO, yO, EO, kO, LO) {
      const zO = Math.abs(yO - OO),
        nO = (0, GE.w)(LO / (EO * Math.abs(Math.sin((0, GE.h)(OO))))),
        dO = 450 * Math.min(1, zO / kO),
        BO = nO > 0 ? 3 * zO / nO : 1 / 0;
      return Math.round(Math.max(120, Math.min(dO, BO)))
    }
    class pE {
      constructor() {
        this.samples = []
      }
      add(OO, yO) {
        for (this.samples.push({
            x: OO,
            at: yO
          }); yO - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const OO = this.samples[0],
          yO = this.samples[this.samples.length - 1];
        return yO.at > OO.at ? (yO.x - OO.x) / (yO.at - OO.at) : 0
      }
    }
    var mE = EO(4524);

    function jE(OO) {
      return vE(new DOMMatrixReadOnly(getComputedStyle(OO).transform).m11)
    }

    function sE(OO, yO) {
      OO.style.transform = `rotateY(${-yO}deg)`, OO.classList.add("Turning")
    }

    function oE(OO, yO, EO) {
      const [kO, LO] = (0, zO.useState)(EO), nO = (0, zO.useRef)(null), dO = (0, zO.useRef)(null), BO = (0, zO.useRef)({
        Forward: null,
        Back: null
      }), HO = yO ? 2 : 1, QO = yO ? 180 : 90, hO = kO - kO % HO, VO = hO > 0, tO = hO + HO < OO, gO = (0, zO.useCallback)((() => {
        const OO = dO.current;
        return null === OO ? hO : (dO.current = null, OO.animation.cancel(), (yO = BO.current[OO.direction]).style.transform = "", yO.classList.remove("Turning"), null === OO.next ? hO : (LO(OO.next), OO.next));
        var yO
      }), [hO]), wO = (0, zO.useCallback)(((OO, yO, EO, kO) => {
        const LO = BO.current[OO],
          zO = jE(LO),
          nO = yO === ("Forward" === OO) ? QO : 0;
        sE(LO, nO);
        const hO = LO.animate([{
          transform: `rotateY(${-zO}deg)`
        }, {
          transform: `rotateY(${-nO}deg)`
        }], {
          duration: (0, mE.b)() ? 0 : JE(zO, nO, LO.offsetWidth, QO, nO > zO ? -EO : EO),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        dO.current = {
          direction: OO,
          animation: hO,
          next: yO ? kO + ("Forward" === OO ? HO : -HO) : null
        }, hO.onfinish = () => {
          var OO;
          (null === (OO = dO.current) || void 0 === OO ? void 0 : OO.animation) === hO && gO()
        }
      }), [HO, QO, gO]), bO = (0, zO.useCallback)((yO => {
        if (null !== nO.current) return;
        const EO = gO();
        ("Forward" === yO ? EO + HO < OO : EO > 0) && wO(yO, !0, 0, EO)
      }), [gO, wO, HO, OO]);
      (0, zO.useEffect)((() => () => {
        var OO;
        null === (OO = dO.current) || void 0 === OO || OO.animation.cancel()
      }), []), (0, zO.useEffect)((() => {
        const OO = OO => {
          var yO;
          OO.pointerId !== (null === (yO = nO.current) || void 0 === yO ? void 0 : yO.pointerId) || nO.current.following || (nO.current = null)
        };
        return window.addEventListener("pointerup", OO), () => {
          window.removeEventListener("pointerup", OO)
        }
      }), []);
      const DO = (OO, yO, EO) => {
          const kO = function(OO, yO, EO, kO) {
            return (OO < 0 ? EO : kO) ? vy.c.clampAbs(OO, yO) : Math.sign(OO) * yO * (1 - 1 / (.55 * Math.abs(OO) / yO + 1))
          }(OO.base + EO, HO * OO.width, tO, VO);
          return "Forward" === yO ? Math.min(kO, 0) : Math.max(kO, 0)
        },
        UO = (OO, yO) => {
          const EO = nO.current;
          if (nO.current = null, null === EO.direction) return;
          EO.speed.add(OO, yO);
          const kO = EO.speed.get(),
            LO = DO(EO, EO.direction, OO - EO.x);
          wO(EO.direction, null !== function(OO, yO, EO, kO, LO) {
            if (Math.abs(yO) >= .3 ? Math.sign(yO) !== Math.sign(OO) : Math.abs(OO) < .5 * EO) return null;
            const zO = OO < 0 ? "Forward" : "Back";
            return ("Forward" === zO ? kO : LO) ? zO : null
          }(LO, kO, HO * EO.width, tO, VO), kO, hO)
        },
        RO = {
          onPointerDown: OO => {
            var yO;
            if (!OO.isPrimary || 0 !== OO.button || null !== dO.current && null !== OO.target.closest("button")) return;
            const EO = new pE;
            EO.add(OO.clientX, OO.timeStamp);
            const kO = BO.current.Forward.offsetWidth,
              LO = dO.current;
            dO.current = null;
            let zO = 0;
            if (null !== LO) {
              const yO = BO.current[LO.direction],
                EO = jE(yO);
              LO.animation.cancel(), sE(yO, EO), zO = function(OO, yO, EO, kO) {
                return (OO < 0 ? EO : kO) ? OO : Math.sign(OO) * yO * (1 / (1 - Math.min(Math.abs(OO) / yO, .99)) - 1) / .55
              }(function(OO, yO, EO, kO) {
                return EO * (ZE(yO) - ZE("Forward" === OO ? 0 : kO))
              }(LO.direction, EO, kO, QO), HO * kO, tO, VO), OO.currentTarget.setPointerCapture(OO.pointerId)
            }
            nO.current = {
              pointerId: OO.pointerId,
              x: OO.clientX,
              y: OO.clientY,
              base: zO,
              width: kO,
              following: null !== LO,
              direction: null !== (yO = null === LO || void 0 === LO ? void 0 : LO.direction) && void 0 !== yO ? yO : null,
              speed: EO
            }
          },
          onPointerMove: OO => {
            const yO = nO.current;
            if (null === yO || OO.pointerId !== yO.pointerId) return;
            if (0 === OO.buttons) return void UO(OO.clientX, OO.timeStamp);
            const EO = OO.clientX - yO.x;
            !yO.following && function(OO, yO) {
              return Math.abs(OO) > 8 && Math.abs(OO) > Math.abs(yO)
            }(EO, OO.clientY - yO.y) && (yO.following = !0, yO.direction = EO < 0 ? "Forward" : "Back", OO.currentTarget.setPointerCapture(OO.pointerId)), null !== yO.direction && (yO.speed.add(OO.clientX, OO.timeStamp), sE(BO.current[yO.direction], function(OO, yO, EO, kO) {
              const LO = EO * ZE("Forward" === OO ? 0 : kO) + yO;
              return vy.c.clamp(vE(LO / EO), 0, kO)
            }(yO.direction, DO(yO, yO.direction, EO), yO.width, QO)))
          },
          onPointerUp: OO => {
            var yO;
            OO.pointerId === (null === (yO = nO.current) || void 0 === yO ? void 0 : yO.pointerId) && UO(OO.clientX, OO.timeStamp)
          },
          onPointerCancel: OO => {
            const yO = nO.current;
            OO.pointerId === (null === yO || void 0 === yO ? void 0 : yO.pointerId) && (nO.current = null, null !== yO.direction && wO(yO.direction, !1, 0, hO))
          }
        };
      return {
        first: hO,
        step: HO,
        canGoBack: VO,
        canGoForward: tO,
        turnPage: bO,
        leaves: BO,
        pagesHandlers: RO
      }
    }

    function iE(OO, yO) {
      return OO > yO && OO >= 600
    }

    function lE(OO) {
      let {
        journal: yO,
        hud: EO,
        guide: kO
      } = OO;
      const {
        t: LO
      } = (0, QO.B)(), dO = (0, BO.k)(oO, yO.getPages()), HO = (0, BO.k)(Ey, EO.getGuide()), hO = dO.find((OO => OO.active)), tO = (gO = HO, wO = void 0 === hO ? null : hO.id, "active" === gO[0] && null === wO);
      var gO, wO;
      const bO = (0, gE.p)(iE),
        {
          first: DO,
          step: UO,
          canGoBack: cO,
          canGoForward: FO,
          turnPage: fO,
          leaves: GO,
          pagesHandlers: ZO
        } = oE(dO.length, bO, (() => function(OO) {
          const yO = OO.findIndex((OO => OO.active));
          return -1 !== yO ? yO : Math.max(0, OO.findIndex((OO => "open" === OO.state)))
        }(dO)));
      (0, zO.useEffect)((() => {
        yO.onOpened()
      }), [yO]), (0, RO.d)((OO => !tO && ("ArrowLeft" === OO.code || "ArrowRight" === OO.code) && !(0, KO.isTypingInInput)()), (OO => {
        OO.stopPropagation(), fO("ArrowLeft" === OO.code ? "Back" : "Forward")
      }));
      const vO = void 0 !== hO,
        JO = (OO, EO, kO) => (0, lO.jsx)(fE, {
          className: OO,
          page: EO >= 0 && EO < dO.length ? dO[EO] : void 0,
          hidden: kO,
          building: vO,
          journal: yO
        });
      return (0, lO.jsx)(tE.e, {
        close: nO.l,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, lO.jsxs)("section", {
          className: VO()("PlotsJournal", {
            Spread: bO
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": LO("plotsGame:journalTitle"),
          children: [(0, lO.jsx)(VE.h, {
            className: "PlotsJournalClose",
            onClick: nO.l
          }), "active" === HO[0] && (0, lO.jsx)(Hy, {
            className: "PlotsJournalGuideSkip",
            onSkip: kO.skip
          }), tO && (0, lO.jsx)(UE, {
            onBuild: yO.build
          }), !tO && (0, lO.jsx)(RE, {
            direction: "Back",
            disabled: !cO,
            onTurn: fO
          }), (0, lO.jsx)("div", {
            hidden: tO,
            className: "PlotsJournalBookPages",
            ...ZO,
            children: (0, lO.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [bO && JO("Left", DO - 2, !0), JO("Right", DO + 2 * UO - 1, !0), (0, lO.jsxs)("div", {
                ref: OO => {
                  GO.current.Back = OO
                },
                className: "PlotsJournalLeaf Back",
                children: [JO("Recto", DO - 1, !0), bO && JO("Verso", DO, !1)]
              }), (0, lO.jsxs)("div", {
                ref: OO => {
                  GO.current.Forward = OO
                },
                className: "PlotsJournalLeaf Forward",
                children: [JO("Recto", DO + UO - 1, !1), bO && JO("Verso", DO + UO, !0)]
              })]
            })
          }), !tO && (0, lO.jsx)(RE, {
            direction: "Forward",
            disabled: !FO,
            onTurn: fO
          })]
        })
      })
    }

    function TE(OO, yO, EO, kO, LO) {
      const zO = Math.hypot(...yO.dir);
      if (!Number.isFinite(zO) || 0 === zO) return -1;
      const {
        from: nO,
        reach: dO,
        solid: BO
      } = yO, HO = [yO.dir[0] / zO, yO.dir[1] / zO, yO.dir[2] / zO], QO = null === BO ? dO : Math.min(dO, function(OO, yO, EO) {
        const kO = uE(OO, yO, EO);
        if (kO !== 1 / 0) return kO;
        return (EO[0] + .5 - OO[0]) * yO[0] + (EO[1] + .5 - OO[1]) * yO[1] + (EO[2] + .5 - OO[2]) * yO[2]
      }(nO, HO, BO) + .75);
      let hO = -1,
        VO = 1 / 0,
        tO = 1 / 0;
      for (let gO = 0; gO < OO.length; gO += 4) {
        const yO = [OO[gO], OO[gO + 1], OO[gO + 2]],
          zO = LO(gO) ? dO : QO;
        let BO = -1,
          wO = uE(nO, HO, yO);
        if (wO > zO) {
          const OO = [yO[0] + .5 - nO[0], yO[1] + .5 - nO[1], yO[2] + .5 - nO[2]];
          if (wO = OO[0] * HO[0] + OO[1] * HO[1] + OO[2] * HO[2], wO <= 0 || wO > zO) continue;
          if (BO = Math.hypot(OO[0] - wO * HO[0], OO[1] - wO * HO[1], OO[2] - wO * HO[2]), BO > .7 || !kO(gO)) continue
        }(BO < VO || BO === VO && wO < tO) && EO(gO) && (hO = gO, VO = BO, tO = wO)
      }
      return hO
    }

    function uE(OO, yO, EO) {
      let kO = 0,
        LO = 1 / 0;
      for (let zO = 0; zO < 3; zO++) {
        const nO = EO[zO] - OO[zO];
        if (0 === yO[zO]) {
          if (nO > 0 || nO + 1 < 0) return 1 / 0;
          continue
        }
        const dO = nO / yO[zO],
          BO = (nO + 1) / yO[zO];
        kO = Math.max(kO, Math.min(dO, BO)), LO = Math.min(LO, Math.max(dO, BO))
      }
      return kO <= LO ? kO : 1 / 0
    }
    var qE = EO(41604),
      xE = EO(44311),
      NE = EO(65138);
    const IE = [1, 1, 1];
    class YE {
      constructor(OO) {
        this.api = OO, this.meshes = null, this.shown = null
      }
      show(OO) {
        if (!(0, qE.h)(OO, this.shown))
          if (this.shown = null === OO ? null : [OO[0], OO[1], OO[2]], null !== this.meshes)
            for (const yO of this.meshes) this.api.setGameMesh(yO, null === OO ? {
              visible: !1
            } : {
              anchor: OO,
              visible: !0
            });
          else if (null !== OO) {
          const yO = [xE.f, xE.f, xE.f, 0, 0, 0];
          this.meshes = [this.build([yO], xE.j, OO), this.build((0, xE.c)(), xE.p, OO)]
        }
      }
      dispose() {
        for (const yO of null !== (OO = this.meshes) && void 0 !== OO ? OO : []) {
          var OO;
          this.api.disposeGameMesh(yO)
        }
        this.meshes = null, this.shown = null
      }
      build(OO, yO, EO) {
        return (0, NE.t)(this.api, OO, {
          rgb: IE,
          alpha: yO,
          onTop: !0
        }, EO)
      }
    }

    function XE(OO, yO) {
      const EO = Iy.i.eV / 2;
      return OO[0] < yO[0] + EO && OO[0] + 1 > yO[0] - EO && OO[1] < yO[1] + Iy.i.Ot && OO[1] + 1 > yO[1] && OO[2] < yO[2] + EO && OO[2] + 1 > yO[2] - EO
    }

    function aE(OO, yO) {
      return OO.getClientOption(yO, "blockReach") + 1
    }
    class CE {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.foreseen = EO, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(OO) {
        this.cells = OO
      }
      playerMoved() {
        return PE(this.api.getPositionView(this.localPlayerId)).some(((OO, yO) => OO !== this.playerCells[yO]))
      }
      nt(OO) {
        const yO = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...PE(yO)), this.next = this.pickFrom(null === OO ? [yO[0], yO[1] + 1, yO[2]] : (0, qE.e)(OO), (() => !1)), this.next
      }
      pickFrom(OO, yO) {
        const EO = this.api.getPositionView(this.localPlayerId),
          kO = [EO[0], EO[1] + Iy.i.Ot * Iy.i.playerEyeToHeightRatio, EO[2]],
          LO = aE(this.api, this.localPlayerId),
          {
            cells: zO
          } = this,
          nO = OO => [zO[OO], zO[OO + 1], zO[OO + 2]],
          dO = function(OO, yO, EO, kO, LO, zO) {
            let nO = -1,
              dO = -1,
              BO = 1 / 0;
            for (let HO = 0; HO < OO.length; HO += yO) {
              const yO = (zO(HO) ? 2 : 0) + (kO(HO) ? 1 : 0);
              if (yO < dO || LO(HO)) continue;
              const QO = (OO[HO] + .5 - EO[0]) ** 2 + (OO[HO + 1] + .5 - EO[1]) ** 2 + (OO[HO + 2] + .5 - EO[2]) ** 2;
              (yO > dO || QO < BO) && (nO = HO, dO = yO, BO = QO)
            }
            return nO
          }(zO, 4, OO, (OO => 1 === zO[OO + 3]), (OO => {
            const kO = nO(OO);
            return XE(kO, EO) || this.foreseen.has(kO.join()) || yO(kO)
          }), (OO => function(OO, yO, EO) {
            return (yO[0] + .5 - OO[0]) ** 2 + (yO[1] + .5 - OO[1]) ** 2 + (yO[2] + .5 - OO[2]) ** 2 <= EO ** 2
          }(kO, nO(OO), LO)));
        return -1 === dO ? null : nO(dO)
      }
    }

    function PE(OO) {
      let [yO, EO, kO] = OO;
      const LO = Iy.i.eV / 2;
      return [Math.floor(yO), Math.floor(EO), Math.floor(kO), Math.floor(yO - LO), Math.floor(yO + LO), Math.floor(EO + Iy.i.Ot), Math.floor(kO - LO), Math.floor(kO + LO)]
    }
    class rE {
      constructor(OO, yO, EO) {
        this.api = OO, this.localPlayerId = yO, this.pickNext = EO, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(OO) {
        const [yO, , EO] = OO.cameraDirection, kO = Math.hypot(yO, EO);
        kO > .001 && (this.heading = [yO / kO, EO / kO])
      }
      tapped(OO, yO, EO) {
        const kO = aE(this.api, this.localPlayerId),
          {
            origin: LO,
            direction: zO
          } = this.api.getActionRay(),
          nO = [...LO],
          dO = [
            [nO, [nO[0] + zO[0] * kO, nO[1] + zO[1] * kO, nO[2] + zO[2] * kO]]
          ];
        null !== OO && dO.push([nO, (0, qE.e)(OO)]), this.tap = {
          lines: dO,
          next: yO,
          ms: EO
        }
      }
      filled(OO, yO) {
        this.tap = null, this.turnFrom(OO, yO), this.retry(yO)
      }
      arrived(OO, yO) {
        const {
          tap: EO
        } = this;
        if (null === EO || yO - EO.ms > 1500) return null;
        const kO = (0, qE.e)(OO);
        return (0, qE.h)(EO.next, OO) || EO.lines.some((OO => {
          let [yO, EO] = OO;
          return function(OO, yO, EO) {
            const kO = [EO[0] - yO[0], EO[1] - yO[1], EO[2] - yO[2]],
              LO = [OO[0] - yO[0], OO[1] - yO[1], OO[2] - yO[2]],
              zO = kO[0] ** 2 + kO[1] ** 2 + kO[2] ** 2,
              nO = 0 === zO ? 0 : Math.min(1, Math.max(0, (LO[0] * kO[0] + LO[1] * kO[1] + LO[2] * kO[2]) / zO));
            return Math.hypot(LO[0] - kO[0] * nO, LO[1] - kO[1] * nO, LO[2] - kO[2] * nO)
          }(kO, yO, EO) <= .9
        })) ? (this.tap = null, this.turnFrom(OO, yO), EO.ms) : null
      }
      turnFrom(OO, yO) {
        this.pending = {
          from: OO,
          ms: yO,
          turnMs: Math.max(50, Math.min(250, yO - this.lastFillMs))
        }, this.lastFillMs = yO
      }
      retry(OO) {
        const {
          pending: yO
        } = this;
        if (null === yO) return;
        if (OO - yO.ms > 1500) return void(this.pending = null);
        const EO = this.pickNext((0, qE.e)(yO.from), (OO => (0, qE.h)(OO, yO.from)));
        if (null === EO) return;
        this.pending = null;
        const {
          turning: kO
        } = this;
        if (null !== kO && OO < kO.endMs && (0, qE.h)(kO.to, EO)) return;
        const LO = this.api.getActionRay().origin,
          zO = [EO[0] + .5 - LO[0], EO[1] + .5 - LO[1], EO[2] + .5 - LO[2]],
          nO = Math.hypot(zO[0], zO[2]);
        if (nO < .3) {
          const OO = Math.max(nO, .001);
          zO[0] = this.heading[0] * OO, zO[2] = this.heading[1] * OO
        }
        this.api.turnCamera(zO, yO.turnMs), this.turning = {
          to: EO,
          endMs: OO + yO.turnMs
        }
      }
    }
    class WE {
      constructor(OO, yO, EO, kO) {
        this.api = OO, this.localPlayerId = yO, this.juice = EO, this.tracker = kO, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new Yy(OO), this.meshes = new Xy.l(OO), this.outline = new YE(OO), this.nextCell = new CE(OO, yO, this.foreseen), this.turn = new rE(OO, yO, ((OO, yO) => this.nextCell.pickFrom(OO, yO)))
      }
      Th(OO) {
        const yO = "active" === OO[0] ? `${OO[1]}|${OO[3]}|${OO[4]}|${OO[5]}|${OO[6]}` : "";
        if ("active" !== OO[0]) "built" === OO[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , EO, kO, LO, zO] = OO;
          yO !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = EO) : EO === this.layerY ? this.burstUnlisted(kO) : EO > this.layerY && this.finishLayer(EO), this.layerY = EO, this.layerCells.has(EO) || this.layerCells.set(EO, kO.filter(AE)), this.ghostCells = kO, this.palette = LO, this.occupiedCells = zO
        }
        yO !== this.blueprint && (this.tracker.show("active" === OO[0] && OO[2] ? {
          id: OO[1],
          y: OO[4]
        } : null), this.blueprint = yO, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((OO => this.api.blockNameToBlockId(OO))), this.chunkWatch.watch([...this.ghostCells.filter(AE), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(OO) {
        this.burstUnlisted([]), OO > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = OO)
      }
      xh() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const OO = performance.now();
        let yO = !1;
        for (const [kO, LO] of this.foreseen) {
          var EO;
          if (OO - LO > 1e3) this.foreseen.delete(kO), yO = !0, (null === (EO = this.lastFilled) || void 0 === EO ? void 0 : EO.join()) === kO && (this.lastFilled = this.lastSeenFilled)
        }(yO || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(OO) {
        const yO = new Set;
        for (let LO = 0; LO < OO.length; LO += 4) yO.add(`${OO[LO]},${OO[LO+1]},${OO[LO+2]}`);
        const EO = [],
          {
            ghostCells: kO
          } = this;
        for (let LO = 0; LO < kO.length; LO += 4) {
          const OO = `${kO[LO]},${kO[LO+1]},${kO[LO+2]}`;
          !yO.has(OO) && this.open.delete(OO) && EO.push(this.filledCell(LO))
        }
        this.burst(EO)
      }
      refresh() {
        const {
          ghostCells: OO,
          palette: yO,
          occupiedCells: EO
        } = this, kO = new Xy.k, LO = new Set, zO = [], nO = [];
        let dO = 0;
        for (let BO = 0; BO < OO.length; BO += 4) {
          const [EO, HO, QO, hO] = [OO[BO], OO[BO + 1], OO[BO + 2], OO[BO + 3]], VO = this.api.getBlockId(EO, HO, QO), tO = `${EO},${HO},${QO}`, gO = Ty(this.blockIds[hO], VO);
          !gO && uy(VO) ? kO.add(EO, HO, QO, xy(yO[hO]), Xy.j, (0, Ny.d)(yO[hO])) : gO ? this.open.has(tO) && zO.push(this.filledCell(BO)) : kO.add(EO, HO, QO, Xy.g, Xy.e), gO || dO++, !gO && this.api.isBlockInLoadedChunk(EO, HO, QO) && (LO.add(tO), nO.push(EO, HO, QO, uy(VO) ? 0 : 1))
        }
        this.open = LO, this.nextCell.setCells(nO), this.tracker.update(this.layerY, this.topLayerY, dO);
        for (let BO = 0; BO < EO.length; BO += 3) {
          const [OO, yO, LO] = [EO[BO], EO[BO + 1], EO[BO + 2]];
          uy(this.api.getBlockId(OO, yO, LO)) || kO.add(OO, yO, LO, Xy.g, Xy.e)
        }
        this.meshes.show(kO.toArray()), this.burst(zO), this.showNext(), this.turn.retry(performance.now())
      }
      burst(OO) {
        const yO = performance.now(),
          EO = [];
        for (const [LO, zO, nO] of OO) {
          const OO = [LO, zO, nO];
          this.lastSeenFilled = OO, this.foreseen.delete(OO.join()) || EO.push(OO)
        }
        const kO = this.isHolding(yO);
        for (const LO of EO) {
          if (this.lastFilled = LO, kO && this.pressFilled) {
            this.turn.filled(LO, yO);
            continue
          }
          const OO = this.turn.arrived(LO, yO);
          if (null !== OO) {
            this.pressFilled = kO;
            for (const [yO, EO] of this.foreseen) EO <= OO && this.foreseen.delete(yO)
          }
        }
        this.juice.filled(OO)
      }
      showNext() {
        var OO;
        this.outline.show(null !== (OO = this.aimed) && void 0 !== OO ? OO : this.nextCell.nt(this.lastFilled))
      }
      afterRender(OO) {
        var yO;
        this.turn.look(OO);
        const EO = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === EO ? null : EO.position), this.outline.show(null !== (yO = this.aimed) && void 0 !== yO ? yO : this.nextCell.get())
      }
      isHolding(OO) {
        return null !== this.altMs && OO - this.altMs <= 500
      }
      attemptAltAction(OO) {
        const yO = performance.now();
        if (this.isHolding(yO) || (this.pressFilled = !1), this.altMs = yO, this.pressFilled) return "preventPlacement";
        const EO = this.findAimed(OO);
        if (null !== EO) return this.foreseen.set(EO.join(), yO), this.lastFilled = EO, this.aimed = null, this.showNext(), this.turn.filled(EO, yO), this.pressFilled = !0, "preventPlacement";
        {
          const EO = this.nextCell.get();
          null !== EO && this.turn.tapped(OO, EO, yO)
        }
      }
      holdPressOnEntity() {
        const OO = performance.now();
        this.pressFilled && this.isHolding(OO) && (this.altMs = OO)
      }
      findAimed(OO) {
        return function(OO, yO, EO, kO, LO, zO, nO) {
          const dO = OO.fY(yO),
            BO = null === dO || null === OO.blockNameToBlockId(dO.name, !0) ? null : dO.name,
            HO = OO.getPositionView(yO),
            {
              origin: QO,
              direction: hO
            } = OO.getActionRay(),
            VO = TE(kO, {
              from: QO,
              dir: hO,
              reach: aE(OO, yO),
              solid: EO
            }, (yO => {
              const EO = [kO[yO], kO[yO + 1], kO[yO + 2]];
              return !Ty(LO[kO[yO + 3]], OO.getBlockId(...EO)) && !nO.has(EO.join()) && OO.isBlockInLoadedChunk(...EO) && !XE(EO, HO)
            }), (OO => null === BO || BO === qy(LO[kO[OO + 3]])), (OO => null !== zO && kO[OO] === zO[0] && kO[OO + 1] === zO[1] && kO[OO + 2] === zO[2]));
          return -1 === VO ? null : [kO[VO], kO[VO + 1], kO[VO + 2]]
        }(this.api, this.localPlayerId, OO, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(OO) {
        const {
          ghostCells: yO
        } = this, [EO, kO, LO] = xy(this.palette[yO[OO + 3]]);
        return [yO[OO], yO[OO + 1], yO[OO + 2], EO, kO, LO]
      }
    }

    function AE(OO, yO) {
      return yO % 4 !== 3
    }
    class eE {
      constructor(OO) {
        this.api = OO, this.sent = !1
      }
      xh() {
        this.sent || dO.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var SE = EO(3784),
      ME = EO(65130);

    function Ok(OO, yO, EO) {
      const kO = [255 * OO, 255 * yO, 255 * EO],
        [LO, zO, nO] = kO.map((OO => OO + .4 * (255 - OO)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / ME.d,
        maxLifeTime: .55 / ME.d,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * ME.d * ME.d, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...kO, 1],
          maxColor: [LO, zO, nO, 1]
        }, {
          timeFraction: 1,
          minColor: [...kO, 0],
          maxColor: [LO, zO, nO, 0]
        }],
        blendMode: SE.f.Standard
      }
    }
    const yk = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / ME.d,
      maxLifeTime: .9 / ME.d,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * ME.d * ME.d, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: SE.f.OneOne
    };
    class Ek {
      constructor(OO, yO) {
        this.api = OO, this.localPlayerId = yO, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(OO) {
        if (this.api.particlesEnabled())
          for (const [yO, EO, kO, LO, zO, nO] of OO.slice(0, 3)) {
            const OO = `${LO},${zO},${nO}`;
            let dO = this.chips.get(OO);
            void 0 === dO && (dO = this.api.createParticles(Ok(LO, zO, nO), {
              pos: [yO + .5, EO + .5, kO + .5]
            }), this.chips.set(OO, dO));
            for (let yO = 0; yO < 8; yO++) this.setPoint(yO, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            dO.emitPoints([yO + .5, EO + .5, kO + .5], this.points, 8)
          }
      }
      layerDone(OO) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const yO = OO.length / 3;
        if (0 === yO || !this.api.particlesEnabled()) return;
        const EO = Math.min(yO, 48),
          [kO, LO, zO] = [OO[0] + .5, OO[1] + 1, OO[2] + .5];
        let nO = 0;
        for (let dO = 0; dO < EO; dO++) {
          const BO = 3 * Math.floor(dO * yO / EO);
          for (let yO = 0; yO < 2; yO++) this.setPoint(nO++, OO[BO] + Math.random() - kO, OO[BO + 1] + 1 - LO, OO[BO + 2] + Math.random() - zO, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(yk, {
          pos: [kO, LO, zO]
        }), this.sparkles.emitPoints([kO, LO, zO], this.points, nO)
      }
      dispose() {
        var OO;
        for (const yO of this.chips.values()) yO.stop();
        this.chips.clear(), null === (OO = this.sparkles) || void 0 === OO || OO.stop(), this.sparkles = null
      }
      setPoint(OO, yO, EO, kO, LO) {
        const zO = 4 * OO;
        this.points[zO] = yO, this.points[zO + 1] = EO, this.points[zO + 2] = kO, this.points[zO + 3] = LO
      }
    }
    const kk = "SpecialAction1",
      Lk = "KeyY",
      zk = "KeyX";

    function nk(OO) {
      let {
        placement: yO
      } = OO;
      const EO = (0, BO.k)(Wy, yO.getView()),
        {
          t: kO
        } = (0, QO.B)(),
        {
          isTouchScreen: LO
        } = (0, dO.r)(["isTouchScreen"]),
        nO = (0, zO.useContext)(FO),
        hO = null !== EO,
        gO = hO && !EO.blocked && !EO.waiting;
      if ((0, RO.d)((OO => hO && !OO.repeat && !(0, KO.isTypingInInput)() && !(0, tO.o)() && !LO), (OO => {
          const EO = function(OO, yO, EO) {
            if (OO === zk) return yO.stop;
            if (OO === Lk) return EO ? yO.build : Bk;
            return HO.w[kk].includes(OO) ? yO.rotate : null
          }(OO.code, yO, gO);
          null !== EO && (OO.stopPropagation(), EO())
        })), !hO) return null;
      let bO = LO ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return EO.blocked ? bO = "plotsGame:placementOffPlot" : EO.toClear > 0 ? bO = "plotsGame:placementClear" : "placeSpot" !== nO.hint && "placeBuild" !== nO.hint || (bO = null), (0, lO.jsx)(wO.d, {
        placement: "bottom",
        children: (0, lO.jsxs)("div", {
          ref: nO.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, lO.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: kO(JO(EO.id).displayName.translationKey)
          }), null !== bO && (0, lO.jsx)("div", {
            className: VO()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: EO.refusals > 0
            }),
            children: kO(bO)
          }, EO.refusals), (0, lO.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, lO.jsxs)(VE.d, {
              onClick: yO.rotate,
              children: [(0, lO.jsx)(dk, {
                noaAction: kk
              }), kO("plotsGame:placementRotate")]
            }), (0, lO.jsxs)(VE.N, {
              onClick: yO.stop,
              children: [(0, lO.jsx)(dk, {
                keyCode: zk
              }), kO("general:cancel")]
            }), (0, lO.jsx)("span", {
              ref: nO.buildRef,
              className: VO()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === nO.hint && gO && LO
              }),
              children: (0, lO.jsxs)(VE.j, {
                disabled: !gO,
                onClick: yO.build,
                children: [(0, lO.jsx)(dk, {
                  keyCode: Lk
                }), kO("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function dk(OO) {
      return (0, lO.jsx)(UO.c, {
        className: "PlotsPlacementKey",
        ...OO
      })
    }

    function Bk() {}
    var Hk = EO(4028),
      Qk = EO(38415),
      hk = EO(2498),
      Vk = EO(1409);
    const tk = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function gk(OO) {
      let {
        hud: yO
      } = OO;
      const EO = (0, BO.k)(yy, yO.getPlot()),
        [kO, LO] = (0, zO.useState)(null),
        nO = (0, Qk.B)(kO);
      if ("none" === EO[0]) return null;
      const [, dO, HO, QO, hO, tO] = EO;
      return (0, lO.jsx)("div", {
        className: VO()("PlotsPlotBannerContainer", {
          Below: nO
        }),
        children: (0, lO.jsx)(wk, {
          plotX: dO,
          plotZ: HO,
          ownerName: QO,
          ownerId: hO,
          relation: tO,
          plaqueRef: LO
        }, `${dO},${HO}`)
      })
    }

    function wk(OO) {
      var yO, EO;
      let {
        plotX: kO,
        plotZ: LO,
        ownerName: zO,
        ownerId: nO,
        relation: dO,
        plaqueRef: BO
      } = OO;
      const {
        t: HO
      } = (0, QO.B)(), hO = (0, hk.k)("hiddenPlayerNames"), tO = (0, hk.k)("players"), gO = null === nO ? null : null !== (yO = null === (EO = tO.byId[nO]) || void 0 === EO ? void 0 : EO.cosmetics) && void 0 !== yO ? yO : null, wO = HO("plotsGame:plotBannerCoords", {
        x: kO,
        z: LO
      }), DO = "own" === dO || null !== zO;
      return (0, lO.jsxs)("div", {
        ref: BO,
        className: VO()("PlotsPlotBanner", {
          Own: "own" === dO,
          Shared: "shared" === dO
        }),
        role: "status",
        children: [(0, lO.jsxs)("span", {
          className: VO()("PlotsPlotBannerSeal", {
            Face: null !== gO
          }),
          children: [null !== gO && (0, lO.jsx)(Hk.d, {
            cosmetics: gO
          }), null === gO && (0, lO.jsx)(bO.c, {
            name: tk[dO]
          })]
        }), (0, lO.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, lO.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === dO && HO("plotsGame:plotBannerYours"), "own" !== dO && null !== zO && HO("plotsGame:plotBannerOwner", {
              name: (0, Vk.h)(zO, hO)
            }), !DO && wO]
          }), DO && (0, lO.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [wO, "shared" === dO && (0, lO.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: HO("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const bk = function(OO, yO, EO, kO) {
      let {
        localPlayerId: LO
      } = kO;
      const dO = new Ly;
      let BO = null,
        HO = null,
        QO = null,
        hO = null,
        VO = null,
        tO = null;
      const gO = [];
      return {
        onCreate: OO => {
          BO = new Ek(OO, LO);
          const yO = new Oy;
          HO = new WE(OO, LO, BO, yO), QO = new ey(OO, LO), hO = new iO(OO, QO), VO = new hE(OO, LO, HO.nextCell), tO = new eE(OO), gO.push((0, nO.S)((0, zO.createElement)(BE, {
            hud: dO,
            guide: VO,
            tracker: yO,
            placement: QO
          }, (0, zO.createElement)(gk, {
            hud: dO
          }), (0, zO.createElement)(uO, {
            journal: hO
          }), (0, zO.createElement)(kE, {
            placement: QO
          }), (0, zO.createElement)(nk, {
            placement: QO
          })), {
            content: (0, zO.createElement)(lE, {
              journal: hO,
              hud: dO,
              guide: VO
            })
          }))
        },
        xh: () => {
          tO.xh(), HO.xh(), QO.xh(), hO.xh()
        },
        onPlayerAttemptAltAction: (OO, yO, EO, kO, LO, zO) => {
          if (null !== zO) return void HO.holdPressOnEntity();
          const nO = void 0 === yO ? null : [yO, EO, kO];
          return HO.attemptAltAction(nO)
        },
        onPlayerClickUp: () => {
          HO.endPress()
        },
        onAfterRender: (OO, yO) => {
          QO.afterRender(yO), HO.afterRender(yO), VO.afterRender(yO)
        },
        onClose: () => {
          for (const OO of gO) OO();
          BO.dispose(), HO.dispose(), QO.dispose(), BO = null, HO = null, QO = null, hO = null, VO = null, tO = null
        },
        onReceivedMessageFromServer: (OO, yO) => {
          if ("plotsPlot" === OO) dO.receivePlot(yO);
          else if ("plotsBlueprint" === OO) {
            const OO = yO;
            HO.Th(OO), QO.Th(OO)
          } else "plotsJournal" === OO ? hO.Th(yO) : "plotsJournalOpen" === OO ? hO.openFromServer(yO) : "plotsPreviewEnd" === OO ? QO.endFromServer() : "plotsGuide" === OO ? dO.receiveGuide(yO) : "plotsGuideDone" === OO && dO.receiveGuideDone()
        }
      }
    }
  },
  65130: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => kO,
      f: () => zO
    });
    const kO = 1 / .6,
      LO = {
        kind: "smokePuff"
      };
    class zO {
      constructor(OO, yO, EO) {
        this.style = OO, this.capacity = yO, this.half = EO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, yO, EO) {
        var kO;
        let LO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (EO === this.lastFrame) return !1;
        if (this.lastFrame = EO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const zO = null !== (kO = this.particles) && void 0 !== kO ? kO : this.make(OO, yO, EO);
        return zO && (zO.moveTo(yO, this.half), zO.emit(LO)), !0
      }
      make(OO, yO, EO) {
        if (EO - this.failedFrame < this.retryFrames && EO >= this.failedFrame) return null;
        const zO = OO.createParticles(function(OO, yO) {
          var EO;
          const [
            [zO, nO, dO],
            [BO, HO, QO]
          ] = OO.colours, [hO, VO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, tO = {
            minColor: [zO, nO, dO, hO],
            maxColor: [BO, HO, QO, VO]
          }, gO = [{
            timeFraction: 0,
            ...tO
          }];
          return OO.hold && gO.push({
            timeFraction: OO.hold,
            ...tO
          }), gO.push({
            timeFraction: 1,
            minColor: [zO, nO, dO, 0],
            maxColor: [BO, HO, QO, 0]
          }), {
            texture: null !== (EO = OO.texture) && void 0 !== EO ? EO : OO.soft ? LO : "square_particle",
            capacity: yO,
            minLifeTime: OO.life[0] / kO,
            maxLifeTime: OO.life[1] / kO,
            minEmitPower: OO.power[0] * kO,
            maxEmitPower: OO.power[1] * kO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * kO * kO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: gO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: yO,
          half: this.half
        });
        return zO.isLive() ? (this.retryFrames = 0, this.particles = zO, zO) : (zO.dispose(), this.failedFrame = EO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var OO;
        null === (OO = this.particles) || void 0 === OO || OO.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  41797: (OO, yO, EO) => {
    EO.d(yO, {
      b: () => nO,
      e: () => dO,
      i: () => BO
    });
    const kO = new Map,
      LO = [];

    function zO() {
      for (const OO of LO) OO()
    }

    function nO(OO) {
      var yO;
      return kO.set(OO, (null !== (yO = kO.get(OO)) && void 0 !== yO ? yO : 0) + 1), zO(), () => {
        const yO = kO.get(OO) - 1;
        0 === yO ? kO.delete(OO) : kO.set(OO, yO), zO()
      }
    }

    function dO() {
      return [...kO.keys()]
    }

    function BO(OO) {
      LO.push(OO)
    }
  },
  37674: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => jO,
      D: () => ZO,
      H: () => lO,
      K: () => TO,
      N: () => uO,
      P: () => iO,
      S: () => qO,
      e: () => BO,
      i: () => pO,
      l: () => dO,
      p: () => oO,
      t: () => vO,
      u: () => FO,
      x: () => sO
    });
    var kO = EO(32);
    const LO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      zO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dO = zO.filter((OO => "docsButton" !== OO)),
      BO = nO.filter((OO => "aiHelperButton" !== OO)),
      HO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let VO = null,
      tO = null;
    const gO = new Set,
      wO = new Set;
    let bO = null;
    const DO = new Set,
      UO = new Set;

    function RO() {
      UO.forEach((OO => {
        OO()
      }))
    }

    function KO() {
      if (!VO) {
        const OO = kO.i.getItem(HO);
        VO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return VO
    }

    function cO(OO) {
      const yO = KO();
      yO[OO] || (VO = {
        ...yO,
        [OO]: !0
      }, kO.i.setItem(HO, VO))
    }

    function FO(OO) {
      return "docsOverview" === OO ? zO : "aiHelperOverview" === OO ? nO : tO ? LO[tO] : []
    }

    function fO(OO) {
      return ("worldCodeButton" !== OO || !KO().worldCodeIntroShown) && !DO.has(OO)
    }

    function GO(OO) {
      var yO;
      return (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO ? bO.stepsDone : gO
    }

    function ZO(OO, yO) {
      if (! function(OO) {
          return bO ? bO.name === OO : "welcome" === OO
        }(OO) || !fO(yO) || GO(OO).has(yO)) return !1;
      if (bO) return !0;
      const EO = QO[yO];
      return EO ? !KO()[EO] || wO.has(yO) : !KO()[hO[OO]]
    }

    function vO(OO) {
      var yO;
      return null !== (yO = FO(OO).find((yO => ZO(OO, yO)))) && void 0 !== yO ? yO : null
    }

    function JO(OO) {
      var yO;
      cO(hO[OO]), (null === (yO = bO) || void 0 === yO ? void 0 : yO.name) === OO && (bO = null)
    }

    function pO(OO) {
      const yO = (bO ? [bO.name] : ["welcome", "docsOverview"]).find((yO => vO(yO) === OO));
      if (!yO) return;
      GO(yO).add(OO);
      const EO = QO[OO];
      EO && (cO(EO), bO || wO.add(OO)), null === vO(yO) && JO(yO), RO()
    }

    function mO(OO, yO) {
      const EO = FO(OO),
        kO = GO(OO);
      for (let LO = EO.indexOf(yO) - 1; LO >= 0; LO--)
        if (kO.has(EO[LO]) && fO(EO[LO])) return EO[LO];
      return null
    }

    function jO(OO, yO) {
      return null !== mO(OO, yO)
    }

    function sO(OO, yO) {
      const EO = mO(OO, yO);
      EO && (GO(OO).delete(EO), RO())
    }

    function oO(OO) {
      JO(OO), "welcome" === OO && FO("welcome").forEach((OO => {
        const yO = QO[OO];
        yO && cO(yO)
      })), RO()
    }

    function iO(OO) {
      bO = {
        name: OO,
        stepsDone: new Set
      }, RO()
    }

    function lO() {
      (bO || 0 !== gO.size || 0 !== wO.size) && (bO = null, gO.clear(), wO.clear(), RO())
    }

    function TO(OO, yO) {
      const EO = yO ? OO : tO === OO ? null : tO;
      EO !== tO && (tO = EO, RO())
    }

    function uO(OO, yO) {
      DO.has(OO) === yO && (yO ? DO.delete(OO) : DO.add(OO), RO())
    }

    function qO(OO) {
      return UO.add(OO), () => {
        UO.delete(OO)
      }
    }
  },
  65699: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => nO,
      d: () => hO
    });
    var kO = EO(12305),
      LO = EO(12322),
      zO = EO(12338);
    const nO = [0, 0, 0, 1, 1, 1],
      dO = (0, LO.c)([
        [2, 0, 2, 6, 6, 6]
      ]),
      BO = (0, LO.c)([
        [3, 0, 3, 5, 5, 5]
      ]),
      HO = (0, LO.c)([
        [3, 3, 3, 5, 8, 5]
      ]),
      QO = [0, 1, 2, 3].map((OO => (0, LO.c)((0, LO.r)([
        [3, 2, 0, 5, 7, 3]
      ], OO))));

    function hO(OO) {
      const {
        Mw: yO,
        model: EO,
        blockModel: LO,
        meta: hO
      } = kO.h[OO];
      return void 0 !== yO ? yO : "CentreCross" === EO ? dO : null !== LO && void 0 !== LO && LO.startsWith("torch") ? hO.halfblockPlacement === zO.e.side ? QO[hO.rot - 1] : hO.halfblockPlacement === zO.e.top ? HO : BO : nO
    }
  },
  41604: (OO, yO, EO) => {
    function kO(OO, yO) {
      return null === OO || null === yO ? OO === yO : OO[0] === yO[0] && OO[1] === yO[1] && OO[2] === yO[2]
    }

    function LO(OO) {
      return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
    }
    EO.d(yO, {
      e: () => LO,
      h: () => kO
    })
  },
  41634: (OO, yO, EO) => {
    function kO(OO) {
      return OO.includes("Leaf Bed")
    }

    function LO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !kO(OO)
    }

    function zO(OO) {
      return OO.includes(" Strongbed")
    }

    function nO(OO) {
      return kO(OO) || LO(OO) || zO(OO)
    }
    EO.d(yO, {
      d: () => nO,
      e: () => kO,
      f: () => zO,
      g: () => LO
    })
  },
  41631: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => dO
    });
    var kO = EO(41634),
      LO = EO(12305);
    let zO = null;

    function nO() {
      if (null !== zO) return zO;
      const OO = [],
        yO = [],
        EO = [],
        nO = [];
      for (const zO of Object.keys(LO.n))(0, kO.e)(zO) ? OO.push(zO) : (0, kO.g)(zO) && yO.push(zO), (0, kO.f)(zO) && EO.push(zO), (zO.includes(" Bed Head") || zO.includes(" Strongbed Head")) && nO.push(zO);
      return zO = {
        leafBeds: OO,
        woolBeds: yO,
        strongBeds: EO,
        beds: [...OO, ...yO, ...EO],
        bedHeads: nO
      }, zO
    }
    const dO = {
      get leafBeds() {
        return nO().leafBeds
      },
      get woolBeds() {
        return nO().woolBeds
      },
      get strongBeds() {
        return nO().strongBeds
      },
      get beds() {
        return nO().beds
      },
      get bedHeads() {
        return nO().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  65618: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);