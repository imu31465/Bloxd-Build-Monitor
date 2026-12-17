export const id = 29;
export const ids = [29];
export const modules = {
  38687: (OO, DO, MO) => {
    MO.d(DO, {
      e: () => sO,
      f: () => KO,
      i: () => UO,
      j: () => EO
    });
    var TO = MO(1348),
      SO = MO.n(TO),
      HO = MO(63),
      IO = MO(80),
      uO = MO(1821),
      kO = MO(1940),
      aO = MO(1812),
      QO = MO(1579),
      LO = MO(1489),
      gO = MO(38696),
      zO = MO(1386);

    function EO(OO) {
      const [DO, MO] = (0, HO.useState)((() => (0, gO.l)(OO)));
      return (0, HO.useEffect)((() => (MO((0, gO.l)(OO)), (0, gO.P)((() => {
        MO((0, gO.l)(OO))
      })))), [OO]), DO
    }

    function PO(OO, DO) {
      "function" === typeof OO ? OO(DO) : OO && (OO.current = DO)
    }

    function xO(OO) {
      let {
        tutorial: DO,
        step: MO,
        enabled: TO = !0
      } = OO;
      const SO = EO(DO);
      return TO && SO === MO
    }

    function XO(OO, DO) {
      const MO = (0, gO.p)(OO),
        TO = MO.indexOf(DO);
      return !MO.slice(TO + 1).some((DO => (0, gO.w)(OO, DO)))
    }

    function pO(OO, DO, MO, TO) {
      let {
        tutorial: SO,
        step: HO,
        waitForClick: IO = !1,
        onPrevious: uO
      } = OO;
      const kO = DO && (0, gO.u)(SO, HO),
        aO = DO && !XO(SO, HO),
        LO = IO ? TO : MO;
      let zO = null;
      kO ? zO = () => {
        null === uO || void 0 === uO || uO(), (0, gO.t)(SO, HO)
      } : aO && (zO = () => {
        (0, gO.h)(SO)
      }), (0, QO.r)("popup", null !== LO && void 0 !== LO ? LO : MO, zO, DO && null !== LO, null, kO ? void 0 : "controller:menusSkipTutorial")
    }

    function wO(OO) {
      let {
        tutorial: DO,
        step: MO,
        text: TO,
        waitForClick: SO = !1,
        onPrevious: HO
      } = OO;
      const {
        t: IO
      } = (0, LO.E)(), uO = XO(DO, MO);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialStepText",
          children: TO
        }), (0, zO.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, gO.u)(DO, MO) && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === HO || void 0 === HO || HO(), (0, gO.t)(DO, MO)
            },
            children: IO("tutorial:back")
          }), !SO && (0, zO.jsx)(kO.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.e)(MO)
            },
            padDefaultFocus: !0,
            children: IO(uO ? "tutorial:done" : "tutorial:next")
          }), !uO && (0, zO.jsx)(kO.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, gO.h)(DO)
            },
            children: IO("tutorial:skip")
          })]
        })]
      })
    }
    const CO = 6;

    function ZO(OO) {
      let {
        rect: DO,
        margin: MO
      } = OO;
      const TO = Math.max(0, DO.top - MO),
        SO = DO.bottom + MO,
        HO = Math.max(0, DO.left - MO),
        IO = DO.right + MO;
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: SO,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: 0,
            width: HO,
            height: SO - TO
          }
        }), (0, zO.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: TO,
            left: IO,
            right: 0,
            height: SO - TO
          }
        })]
      })
    }

    function KO(OO) {
      let {
        target: DO,
        placement: MO,
        boxRef: TO,
        className: kO,
        spotlight: QO = !0,
        spotlightMargin: LO = CO,
        children: gO
      } = OO;
      const {
        getArrowProps: EO,
        getTooltipProps: PO,
        setTooltipRef: xO,
        setTriggerRef: XO,
        update: pO
      } = (0, uO.d)({
        placement: MO,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, LO]
      });
      (0, HO.useLayoutEffect)((() => {
        XO(DO)
      }), [DO, XO]);
      const wO = function(OO, DO) {
        const [MO, TO] = (0, HO.useState)(null);
        return (0, HO.useEffect)((() => {
          if (!DO || !OO) return void TO(null);
          let MO = 0,
            SO = null;
          const HO = () => {
            const DO = OO.getBoundingClientRect();
            SO && DO.left === SO.left && DO.top === SO.top && DO.width === SO.width && DO.height === SO.height || (SO = DO, TO(DO)), MO = requestAnimationFrame(HO)
          };
          return HO(), () => {
            cancelAnimationFrame(MO)
          }
        }), [OO, DO]), MO
      }(DO, QO);
      (0, HO.useEffect)((() => {
        null === pO || void 0 === pO || pO()
      }), [wO, pO]), (0, HO.useEffect)((() => {
        if (QO || !DO || !pO) return;
        const OO = new ResizeObserver((() => {
          pO()
        }));
        return OO.observe(DO), DO.parentElement && OO.observe(DO.parentElement), () => {
          OO.disconnect()
        }
      }), [DO, QO, pO]), (0, HO.useEffect)((() => {
        QO && (null === DO || void 0 === DO || DO.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [DO, QO]);
      const KO = (0, HO.useCallback)((OO => {
        xO(OO), TO && (TO.current = OO)
      }), [xO, TO]);
      return (0, IO.createPortal)((0, zO.jsxs)(zO.Fragment, {
        children: [wO && (0, zO.jsx)(ZO, {
          rect: wO,
          margin: LO
        }), (0, zO.jsxs)("div", {
          ref: KO,
          ...PO({
            className: SO()("tooltip-container SmallTextLight TutorialStep", kO)
          }),
          children: [gO, (0, zO.jsx)("div", {
            ...EO({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, aO.g)())
    }
    const UO = (0, HO.forwardRef)((function(OO, DO) {
      let {
        placement: MO = "right",
        children: TO,
        ...SO
      } = OO;
      const IO = xO(SO),
        uO = (0, HO.useRef)(null),
        kO = (0, HO.useRef)(null);
      pO(SO, IO, uO, kO);
      const [aO, QO] = (0, HO.useState)(null), LO = TO.ref, gO = (0, HO.useCallback)((OO => {
        kO.current = OO, QO(OO), PO(DO, OO), PO(LO, OO)
      }), [DO, LO]);
      return (0, zO.jsxs)(zO.Fragment, {
        children: [(0, HO.cloneElement)(TO, {
          ref: gO
        }), IO && (0, zO.jsx)(KO, {
          target: aO,
          placement: MO,
          boxRef: uO,
          children: (0, zO.jsx)(wO, {
            ...SO
          })
        })]
      })
    }));

    function sO(OO) {
      const DO = xO(OO),
        MO = (0, HO.useRef)(null);
      return pO(OO, DO, MO, null), DO ? (0, IO.createPortal)((0, zO.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, zO.jsx)("div", {
          ref: MO,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, zO.jsx)(wO, {
            ...OO
          })
        })
      }), (0, aO.g)()) : null
    }
  },
  66965: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => uO,
      f: () => kO,
      h: () => IO,
      j: () => aO,
      n: () => QO
    });
    var TO = MO(66974),
      SO = MO(66441);
    const HO = .35,
      IO = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      uO = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      kO = [.95, .2, .15];
    class aO {
      constructor() {
        this.groups = []
      }
      add(OO, DO, MO, SO, HO) {
        let IO = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : TO.c;
        for (const TO of this.groups)
          if (gO(TO, SO, HO)) return TO.cells.push(OO, DO, MO), void TO.boxes.push(IO);
        this.groups.push({
          rgb: SO,
          look: HO,
          cells: [OO, DO, MO],
          boxes: [IO]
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
        const DO = [];
        for (const MO of OO) {
          const OO = this.shown.findIndex((OO => {
            let {
              group: DO
            } = OO;
            return gO(DO, MO.rgb, MO.look) && zO(DO, MO)
          })); - 1 === OO ? DO.push(this.build(MO)) : (DO.push(this.shown[OO]), this.shown.splice(OO, 1))
        }
        this.dispose(), this.shown = DO
      }
      dispose() {
        for (const {
            meshes: OO
          }
          of this.shown)
          for (const DO of OO) this.api.disposeGameMesh(DO);
        this.shown = []
      }
      build(OO) {
        const {
          rgb: DO,
          look: MO,
          boxes: TO
        } = OO, IO = [DO[0] + (1 - DO[0]) * HO, DO[1] + (1 - DO[1]) * HO, DO[2] + (1 - DO[2]) * HO], uO = [this.buildMesh(OO.cells, DO, MO.alpha, ((OO, DO, SO, HO) => {
          LO(OO, DO, SO, TO[HO], MO.size, !1)
        })), this.buildMesh(OO.cells, IO, MO.alpha, ((OO, DO, SO, HO) => {
          LO(OO, DO, SO, TO[HO], MO.size, !0)
        }))];
        return MO.crossed && uO.push(this.buildMesh(OO.cells, DO, .9, ((OO, DO, TO) => {
          (0, SO.k)(OO, DO, TO, MO.size + .01, .12)
        }))), {
          group: OO,
          meshes: uO
        }
      }
      buildMesh(OO, DO, MO, TO) {
        const SO = [OO[0], OO[1], OO[2]],
          HO = [],
          IO = [];
        for (let uO = 0; uO < OO.length; uO += 3) TO(HO, IO, [OO[uO] - SO[0] + .5, OO[uO + 1] - SO[1] + .5, OO[uO + 2] - SO[2] + .5], uO / 3);
        return this.api.createGameMesh({
          positions: HO,
          indices: IO
        }, {
          rgb: [DO[0], DO[1], DO[2]],
          alpha: MO
        }, SO)
      }
    }

    function LO(OO, DO, MO, TO, HO, IO) {
      for (let uO = 0; uO < TO.length; uO += 6) {
        const kO = [0, 0, 0],
          aO = [0, 0, 0];
        for (let OO = 0; OO < 3; OO++) kO[OO] = MO[OO] + ((TO[uO + OO] + TO[uO + OO + 3]) / 2 - .5) * HO, aO[OO] = (TO[uO + OO + 3] - TO[uO + OO]) * HO;
        (0, SO.g)(OO, DO, kO, aO, IO)
      }
    }

    function gO(OO, DO, MO) {
      return OO.rgb[0] === DO[0] && OO.rgb[1] === DO[1] && OO.rgb[2] === DO[2] && OO.look === MO
    }

    function zO(OO, DO) {
      if (OO.cells.length !== DO.cells.length) return !1;
      for (let MO = 0; MO < OO.cells.length; MO++)
        if (OO.cells[MO] !== DO.cells[MO]) return !1;
      return OO.boxes.every(((OO, MO) => OO === DO.boxes[MO]))
    }
  },
  66979: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => xT
    });
    const TO = [0, 90, 180, 270],
      SO = "plotsBlueprintRequest";
    var HO = MO(63),
      IO = MO(4260),
      uO = MO(13),
      kO = MO(1926),
      aO = MO(2573),
      QO = MO(1489),
      LO = MO(1348),
      gO = MO.n(LO),
      zO = MO(2146),
      EO = MO(42550),
      PO = MO(42057),
      xO = MO(1844),
      XO = MO(2743),
      pO = MO(2564),
      wO = MO(6336),
      CO = MO(2341);

    function ZO() {}
    const KO = (0, HO.createContext)({
      hint: null,
      journalRef: ZO,
      placementCardRef: ZO,
      buildRef: ZO
    });
    var UO = MO(18);
    const sO = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      AO = {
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
      RO = ["small", "medium", "large"].flatMap((OO => sO.flat().filter((DO => AO[DO].tier === OO))));

    function jO(OO) {
      return AO[OO]
    }
    const eO = new Map(sO.flatMap((OO => OO.slice(1).map(((DO, MO) => [DO, OO[MO]])))));

    function yO(OO) {
      var DO;
      return null !== (DO = eO.get(OO)) && void 0 !== DO ? DO : null
    }
    const iO = {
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

    function YO(OO, DO) {
      const MO = new Set(OO),
        TO = function(OO) {
          const DO = new Set(OO);
          return new Set(RO.filter((OO => {
            const MO = yO(OO);
            return null === MO || DO.has(MO)
          })))
        }(MO);
      return RO.map((OO => {
        const SO = OO === DO;
        if (MO.has(OO)) return {
          id: OO,
          active: SO,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const HO = iO[OO],
          IO = void 0 === HO || HO.firstBuild && MO.size > 0 ? null : HO.key;
        return TO.has(OO) ? {
          id: OO,
          active: SO,
          note: IO,
          state: "open",
          unlockedBy: null
        } : {
          id: OO,
          active: SO,
          note: IO,
          state: "locked",
          unlockedBy: yO(OO)
        }
      }))
    }
    const WO = "plotsJournalChanged";
    class fO {
      constructor(OO, DO) {
        this.api = OO, this.placement = DO, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.xL(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = OO => {
          this.placement.start(OO), (0, IO.l)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(SO, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      iL(OO) {
        let [, DO, MO] = OO;
        this.pages = YO(DO, MO), UO.k.kL(WO, this.pages, !0)
      }
      openFromServer(OO) {
        let [, DO] = OO;
        this.openRequested = DO, this.fL()
      }
      fL() {
        const OO = this.openRequested;
        null === OO || uO.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, zO.v)() || (0, CO.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = OO, (0, IO.D)()))
      }
      xL(OO) {
        this.reported.has(OO) || (this.reported.add(OO), this.api.sendMessageToServer(SO, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: OO
        }))
      }
    }
    var NO = MO(1386);
    const lO = "KeyJ";

    function dO(OO) {
      let {
        journal: DO
      } = OO;
      const MO = (0, kO.g)(WO, DO.getPages()),
        {
          isTouchScreen: TO
        } = (0, uO.n)(["isTouchScreen"]),
        {
          t: SO
        } = (0, QO.E)(),
        aO = (0, HO.useContext)(KO),
        LO = null !== MO;
      return (0, HO.useEffect)((() => LO ? (0, EO.d)(lO) : void 0), [LO]), (0, wO.d)((OO => LO && OO.code === lO && !OO.repeat && !(0, CO.isTypingInInput)()), (OO => {
        (0, zO.W)(OO, !0, IO.D)
      })), null === MO ? null : (0, NO.jsx)(PO.h, {
        placement: "topRight",
        children: (0, NO.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, NO.jsxs)("button", {
            ref: aO.journalRef,
            type: "button",
            className: gO()("PlotsJournalButton SmallTextBold", {
              Touch: TO
            }),
            onClick: IO.D,
            children: [(0, NO.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, NO.jsx)(XO.e, {
                itemName: "Book",
                amount: 0
              })
            }), SO("plotsGame:journalButton"), !TO && (0, NO.jsx)(pO.c, {
              className: "PlotsJournalButtonKey",
              keyCode: lO
            }), "openJournal" === aO.hint && (0, NO.jsx)(xO.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var qO = MO(9579);
    const hO = [0, 90, 180, 270],
      rO = /^(meta\|rot\d)\|([lrud]+)$/,
      cO = "nesw",
      JO = /^meta\|([nesw]*)\|?(Stacked)?$/,
      BO = function(OO) {
        const DO = new WeakMap;
        return (MO, TO) => {
          let SO = DO.get(MO);
          return void 0 === SO && (SO = OO(MO, TO), DO.set(MO, SO)), SO
        }
      }((OO => new mO(OO)));
    class mO {
      constructor(OO) {
        this.blockMetadata = OO, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const DO = new Set(Object.keys(OO).map((DO => OO[DO].id)));
        DO.add(0), this.maxBlockId = Math.max(...DO)
      }
      static
      for (OO) {
        return BO(OO)
      }
      getBlockIdMapping(OO, DO) {
        const MO = this.getBlockIdMappingKey(OO, DO);
        let TO = this.blockIdMappings.get(MO);
        return void 0 === TO && hO.includes(OO) && (TO = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, OO, DO), this.blockIdMappings.set(MO, TO)), TO
      }
      turnBlockId(OO, DO, MO) {
        return this.mapBlockId(this.blockMetadata[OO], DO, this.getRotationMapping(DO, MO), MO)
      }
      getBlockIdMappingKey(OO, DO) {
        return `r${OO}|m${Number(DO)}`
      }
      createBlockIdMapping(OO, DO, MO, TO) {
        const SO = new Uint16Array(DO + 1),
          HO = this.getRotationMapping(MO, TO);
        for (const IO in OO) {
          const DO = OO[IO];
          SO[DO.id] = this.mapBlockId(DO, MO, HO, TO)
        }
        return SO
      }
      getRotationMapping(OO, DO) {
        const MO = Math.round(OO / 90),
          TO = new Uint8Array(4);
        for (let SO = 0; SO < 4; SO++) TO[SO] = (4 + SO - MO) % 4;
        if (DO) {
          let OO = TO[0];
          TO[0] = TO[1], TO[1] = OO, OO = TO[2], TO[2] = TO[3], TO[3] = OO
        }
        return TO
      }
      mapBlockId(OO, DO, MO, TO) {
        var SO;
        const {
          blockMetadata: HO
        } = this, IO = Math.round(DO / 90), {
          id: uO,
          meta: kO
        } = OO, {
          rot: aO,
          rootName: QO,
          metaStr: LO
        } = kO;
        let gO;
        const [, zO, EO] = null !== (SO = JO.exec(LO)) && void 0 !== SO ? SO : [];
        if (void 0 !== zO) {
          var PO, xO;
          gO = null !== (PO = null === (xO = HO[`${QO}|meta|${[cO.split("").filter(((OO,DO)=>zO.split("").some((OO=>{const MO=cO.indexOf(OO);return((TO?3-MO:MO)+IO)%4===DO})))).join(""),EO].filter(Boolean).join("|")}`]) || void 0 === xO ? void 0 : xO.id) && void 0 !== PO ? PO : uO
        } else if (null === aO) gO = uO;
        else {
          var XO, pO, wO;
          const OO = MO[aO - 1] + 1;
          let DO = LO.replace(`rot${aO}`, `rot${OO}`);
          TO && kO.stairsCorner && (DO = DO.replace(/(Left|Right)$/, (OO => "Left" === OO ? "Right" : "Left"))), TO && "Chest" === QO && (DO = DO.replace(/\|(left|right)$/, ((OO, DO) => "left" === DO ? "|right" : "|left"))), TO && "door" === (null === (XO = HO[QO]) || void 0 === XO ? void 0 : XO.model) && (DO = DO.endsWith("|right") ? DO.slice(0, -6) : `${DO}|right`);
          const SO = rO.exec(DO);
          if (TO && null !== SO) {
            const OO = "lrud".split("").filter((OO => SO[2].includes("l" === OO ? "r" : "r" === OO ? "l" : OO)));
            DO = `${SO[1]}|${OO.join("")}`
          }
          const IO = `${QO}|${DO}`;
          if (gO = null !== (pO = null === (wO = HO[IO]) || void 0 === wO ? void 0 : wO.id) && void 0 !== pO ? pO : null, null === gO) {
            const OO = HO[QO];
            gO = OO.rootMetaDesc === IO ? OO.id : uO
          }
        }
        return gO
      }
    }

    function FO(OO, DO, MO) {
      let {
        xRotationMappedOrigin: TO,
        shouldSwapXZ: SO
      } = MO;
      const HO = SO ? DO : OO;
      return null === TO ? HO : TO - HO
    }

    function tO(OO, DO, MO) {
      let {
        zRotationMappedOrigin: TO,
        shouldSwapXZ: SO
      } = MO;
      const HO = SO ? OO : DO;
      return null === TO ? HO : TO - HO
    }
    const oO = {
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
      vO = new Map;

    function VO(OO, DO) {
      const MO = `${OO}|${DO}`;
      let TO = vO.get(MO);
      if (void 0 === TO) {
        const {
          size: SO,
          palette: HO,
          layers: IO
        } = oO[OO], uO = 90 === DO || 270 === DO, [kO, aO] = uO ? [SO[2], SO[0]] : [SO[0], SO[2]], QO = function(OO, DO, MO) {
          let TO = null,
            SO = null,
            HO = !1;
          switch (OO) {
            case 0:
              break;
            case 90:
              TO = DO - 1, HO = !0;
              break;
            case 180:
              TO = DO - 1, SO = MO - 1;
              break;
            case 270:
              SO = MO - 1, HO = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${OO}`)
          }
          return {
            xRotationMappedOrigin: TO,
            zRotationMappedOrigin: SO,
            shouldSwapXZ: HO
          }
        }(DO, kO, aO), LO = mO.for(qO.j), gO = HO.map((OO => (0, qO.h)(LO.turnBlockId((0, qO.k)(OO), DO, !1)))), zO = [];
        IO.forEach(((OO, DO) => {
          OO.split(" ").forEach(((OO, MO) => {
            for (let TO = 0; TO < OO.length; TO++)
              if ("." !== OO[TO]) {
                const SO = [FO(TO, MO, QO), DO, tO(TO, MO, QO)];
                zO.push({
                  offset: SO,
                  block: gO[OO.charCodeAt(TO) - "a".charCodeAt(0)]
                })
              }
          }))
        })), TO = {
          size: [kO, SO[1], aO],
          cells: zO
        }, vO.set(MO, TO)
      }
      return TO
    }
    const bO = "plotsBuildProgressChanged",
      GO = new Map;

    function nO(OO, DO, MO) {
      let TO = 0,
        SO = 0;
      return function(OO) {
        let DO = GO.get(OO);
        if (void 0 === DO) {
          const TO = [];
          for (const {
              offset: DO
            }
            of VO(OO, 0).cells) {
            var MO;
            TO[DO[1]] = (null !== (MO = TO[DO[1]]) && void 0 !== MO ? MO : 0) + 1
          }
          DO = TO, GO.set(OO, DO)
        }
        return DO
      }(OO).forEach(((OO, MO) => {
        TO += OO, MO > DO && (SO += OO)
      })), {
        id: OO,
        filled: TO - SO - MO,
        total: TO
      }
    }
    class OD {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(OO) {
        this.shown = OO, this.topOpen = 0, null === OO && this.kL(null)
      }
      update(OO, DO, MO) {
        const TO = this.shown;
        null !== TO && (OO >= DO && (this.topOpen = MO), this.kL(nO(TO.id, DO - TO.y, OO >= DO ? MO : this.topOpen + MO)))
      }
      kL(OO) {
        const DO = this.progress;
        (null === OO || void 0 === OO ? void 0 : OO.id) === (null === DO || void 0 === DO ? void 0 : DO.id) && (null === OO || void 0 === OO ? void 0 : OO.filled) === (null === DO || void 0 === DO ? void 0 : DO.filled) && (null === OO || void 0 === OO ? void 0 : OO.total) === (null === DO || void 0 === DO ? void 0 : DO.total) || (this.progress = OO, UO.k.kL(bO, OO, !0))
      }
    }
    const DD = "plotsPlotChanged",
      MD = "plotsGuideChanged",
      TD = "plotsGuideDone";
    class SD {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(OO) {
        this.plot = OO, UO.k.kL(DD, OO, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(OO) {
        this.guide = OO, UO.k.kL(MD, OO, !0)
      }
      receiveGuideDone() {
        UO.k.kL(TD, void 0, !0)
      }
    }
    var HD = MO(1579),
      ID = MO(66901),
      uD = MO(38687),
      kD = MO(1957);

    function aD(OO) {
      let {
        onSkip: DO,
        className: MO
      } = OO;
      const {
        t: TO
      } = (0, QO.E)();
      return (0, NO.jsx)("button", {
        type: "button",
        className: gO()("PlotsGuideSkipButton", MO),
        ...(0, kD.d)(DO, "pointerup"),
        children: TO("tutorial:skip")
      })
    }

    function QD(OO) {
      let {
        target: DO,
        placement: MO,
        spotlight: TO = null,
        children: SO
      } = OO;
      const {
        t: IO
      } = (0, QO.E)(), uO = (0, HO.useRef)(DO);
      return uO.current = DO, (0, HD.r)("popup", uO, null === TO ? null : TO.onSkip, null !== TO, null, "controller:menusSkipTutorial"), (0, NO.jsxs)(uD.f, {
        target: DO,
        placement: MO,
        className: gO()("PlotsGuideBubble", {
          Passive: null === TO
        }),
        spotlight: null !== TO,
        spotlightMargin: 30,
        children: [(0, NO.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, NO.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: ID,
            alt: "",
            draggable: !1
          }), (0, NO.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: IO("plotsGame:maverickName")
          }), null !== TO && (0, NO.jsx)(aD, {
            onSkip: TO.onSkip
          })]
        }), (0, NO.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: SO
        })]
      })
    }

    function LD(OO) {
      let {
        className: DO,
        icon: MO,
        title: TO,
        children: SO
      } = OO;
      return (0, NO.jsxs)("div", {
        className: gO()("PlotsCard", DO),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, NO.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, NO.jsx)(xO.b, {
            name: MO
          })
        }), (0, NO.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, NO.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: TO
          }), SO]
        })]
      })
    }

    function gD(OO) {
      let {
        progress: DO,
        goal: MO
      } = OO;
      const TO = Math.min(DO, MO);
      return (0, NO.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, NO.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": MO,
          "aria-valuenow": TO,
          children: (0, NO.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${TO/MO})`
            }
          })
        }), (0, NO.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [TO, "/", MO]
        })]
      })
    }

    function zD(OO) {
      let {
        progress: DO,
        guide: MO
      } = OO;
      const {
        t: TO
      } = (0, QO.E)(), {
        isTouchScreen: SO
      } = (0, uO.n)(["isTouchScreen"]), HO = DO.filled < 5;
      return (0, NO.jsxs)(NO.Fragment, {
        children: [(HO || DO.total - DO.filled <= 5) && (0, NO.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, NO.jsx)("div", {
            ref: MO.bindHand,
            className: "PlotsGuideHand",
            children: (0, NO.jsx)(xO.b, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, NO.jsx)(PO.h, {
          placement: "bottom",
          children: (0, NO.jsxs)(LD, {
            icon: "hammer",
            title: TO(jO(DO.id).displayName.translationKey),
            children: [HO && (0, NO.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: SO ? TO("plotsGame:guideBuildTouch") : ED(TO)
            }), (0, NO.jsx)(gD, {
              progress: DO.filled,
              goal: DO.total
            })]
          })
        })]
      })
    }

    function ED(OO) {
      const DO = aO.w["alt-fire"][0];
      return "Mouse3" === DO ? OO("plotsGame:guideBuildRightClick") : OO("plotsGame:guideBuildKeys", {
        key: (0, aO.m)(DO)
      })
    }

    function PD() {
      return (0, NO.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, NO.jsx)(xO.b, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var xD = MO(1357),
      XD = MO(1372),
      pD = MO(1609),
      wD = MO(5266),
      CD = MO(46444),
      ZD = MO(45589),
      KD = MO(45376),
      UD = MO(42365),
      sD = MO(9611),
      AD = MO(9626),
      RD = MO(390),
      jD = MO(45267);
    const eD = new Map([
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
      yD = [...UD.c.blockRemoveActionRoots, ...KD.c, ...sD.h, "Board", "Code Block", "Custom Lobby Block"],
      iD = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let YD = null;

    function WD() {
      return YD ??= function() {
        const OO = fD(),
          DO = Math.max(...OO.map((OO => qO.j[OO].id))) + 1,
          MO = new Int32Array(DO),
          TO = new Int32Array(DO),
          SO = new Uint8Array(DO).fill(1),
          HO = new Uint8Array(DO),
          IO = new Uint8Array(DO),
          uO = new Array(DO).fill("Air"),
          kO = new Map,
          aO = OO => {
            let DO = kO.get(OO);
            return void 0 === DO && (DO = kO.size + 1, kO.set(OO, DO)), DO
          },
          QO = new Set(yD);
        for (const gO of OO) {
          var LO;
          const {
            id: OO,
            meta: DO,
            altActionable: kO,
            canBePlacedOver: zO
          } = qO.j[gO];
          MO[OO] = aO(ND(gO));
          const EO = DO.stairsCorner;
          if (null === EO) TO[OO] = MO[OO];
          else {
            const MO = EO.endsWith("Right");
            TO[OO] = aO(`${DO.rootName}|rot${MO?DO.rot%4+1:DO.rot}|${DO.halfblockPlacement}|${EO.replace("Right","Left")}`)
          }
          SO[OO] = zO ? 1 : 0, HO[OO] = kO || null !== DO.open || gO in jD.d || QO.has(DO.rootName) || void 0 !== (0, KD.e)(DO.rootName) ? 1 : 0;
          const {
            rootName: PO
          } = DO;
          IO[OO] = null !== DO.open || KD.c.includes(PO) || PO.includes("Bookshelf") || PO.includes("Mailbox") ? 1 : 0, uO[OO] = null !== (LO = (0, ZD.h)(OO)) && void 0 !== LO ? LO : PO
        }
        return {
          kinds: MO,
          shapes: TO,
          empty: SO,
          inUse: HO,
          ownAltActionMessage: IO,
          placingItems: uO
        }
      }(), YD
    }

    function fD() {
      return Object.keys(qO.j).filter((OO => qO.j[OO].name === OO))
    }

    function ND(OO) {
      var DO;
      const MO = qO.j[OO],
        {
          rootName: TO,
          rot: SO
        } = MO.meta,
        [, ...HO] = (null !== (DO = MO.rootMetaDesc) && void 0 !== DO ? DO : OO).split("|"),
        IO = HO.filter((OO => !("meta" === OO || iD.test(OO) || (0, AD.z)(MO) && /^[nesw]+$/.test(OO) || "single" === OO && !0 === qO.j[TO].connectedTexture || sD.h.includes(TO) && /^[lrud]+$/.test(OO) || RD.D.includes(TO) && /^(left|right)$/.test(OO))));
      return [TO, ...IO].map((OO => "fenceGate" === MO.model && OO === `rot${SO}` ? "rot" + ((SO - 1) % 2 + 1) : OO)).join("|")
    }

    function lD(OO, DO) {
      const {
        kinds: MO,
        shapes: TO
      } = WD();
      return MO[OO] === MO[DO] || TO[OO] === TO[DO]
    }

    function dD(OO) {
      return 1 === WD().empty[OO]
    }

    function qD(OO) {
      return WD().placingItems[OO]
    }

    function hD(OO) {
      return eD.get(qO.j[OO].meta.rootName)
    }
    var rD = MO(66974),
      cD = MO(861);
    class JD {
      constructor(OO) {
        this.api = OO, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(OO) {
        const DO = cD.g.UL;
        this.chunks = [];
        for (let MO = 0; MO < OO.length; MO += 3) {
          const TO = Math.floor(OO[MO] / DO),
            SO = Math.floor(OO[MO + 1] / DO),
            HO = Math.floor(OO[MO + 2] / DO);
          this.watches(TO, SO, HO) || this.chunks.push(TO, SO, HO)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const OO = performance.now();
        if (OO - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = OO;
        let DO = !1;
        for (let MO = 0; MO < this.chunks.length; MO += 3) {
          const OO = this.api.getChunkVersion(this.chunks[MO], this.chunks[MO + 1], this.chunks[MO + 2]);
          this.versions[MO / 3] !== OO && (this.versions[MO / 3] = OO, DO = !0)
        }
        return DO
      }
      watches(OO, DO, MO) {
        for (let TO = 0; TO < this.chunks.length; TO += 3)
          if (this.chunks[TO] === OO && this.chunks[TO + 1] === DO && this.chunks[TO + 2] === MO) return !0;
        return !1
      }
    }
    var BD = MO(66965);

    function mD(OO, DO, MO, TO, SO) {
      if (!OO.isBlockInLoadedChunk(DO, TO - 6, MO) || !OO.isBlockInLoadedChunk(DO, TO + 6 + SO, MO) || !OO.canModifyBlockAt(DO, TO, MO)) return NaN;
      let HO = TO - 1;
      if (0 !== OO.getBlockId(DO, HO, MO)) {
        for (; HO < TO + 6 && 0 !== OO.getBlockId(DO, HO + 1, MO);) HO++;
        return HO
      }
      for (; HO > TO - 6;)
        if (HO--, 0 !== OO.getBlockId(DO, HO, MO)) return HO;
      return NaN
    }

    function FD(OO, DO, MO, TO, SO) {
      let HO = 0;
      for (let IO = TO + 1; IO <= TO + SO; IO++) 0 !== OO.getBlockId(DO, IO, MO) && HO++;
      return HO
    }

    function tD(OO) {
      const DO = new Map;
      for (const IO of OO) {
        var MO;
        if (Number.isNaN(IO)) return null;
        DO.set(IO, (null !== (MO = DO.get(IO)) && void 0 !== MO ? MO : 0) + 1)
      }
      let TO = NaN,
        SO = 0;
      for (const [IO, uO] of DO)(uO > SO || uO === SO && IO < TO) && (TO = IO, SO = uO);
      let HO = 0;
      for (const IO of OO) HO += Math.abs(IO - TO);
      return HO
    }

    function oD(OO, DO, MO, TO) {
      const {
        eye: SO,
        forward: HO,
        tanHalfFovX: IO,
        tanHalfFovY: uO
      } = OO, [kO, aO] = function(OO) {
        let [DO, MO, TO] = OO;
        const SO = Math.hypot(DO, TO),
          [HO, IO] = [TO / SO, -DO / SO];
        return [
          [HO, 0, IO],
          [MO * IO, TO * HO - DO * IO, -MO * HO]
        ]
      }(HO), [QO, LO] = [DO * IO, MO * uO], gO = HO[0] + QO * kO[0] + LO * aO[0], zO = HO[1] + LO * aO[1], EO = HO[2] + QO * kO[2] + LO * aO[2], PO = (TO - SO[1]) / zO;
      return PO > 0 && PO < 1 / 0 ? [SO[0] + PO * gO, SO[2] + PO * EO] : null
    }
    const vD = "plotsBlueprintPlacementChanged",
      VD = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class bD {
      constructor(OO, DO) {
        this.api = OO, this.localPlayerId = DO, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = OO => {
          var DO, MO, TO, HO;
          const IO = null !== (DO = null === (MO = this.placing) || void 0 === MO ? void 0 : MO.rotation) && void 0 !== DO ? DO : 0,
            {
              size: uO
            } = VO(OO, IO),
            kO = this.api.gC(this.localPlayerId),
            [aO, QO] = null !== (TO = null !== (HO = function(OO, DO, MO, TO) {
              const [SO, HO, IO] = DO, [uO, kO, aO] = [Math.floor(MO[0]), Math.floor(MO[1]), Math.floor(MO[2])], QO = 6 + Math.max(SO, IO) / 2, [LO, gO] = [Math.ceil(QO + SO / 2), Math.ceil(QO + IO / 2)], [zO, EO] = [uO - LO, aO - gO], [PO, xO] = [2 * LO + 1, 2 * gO + 1], XO = new Float64Array(PO * xO), pO = new Uint16Array(PO * xO);
              for (let UO = 0; UO < PO; UO++)
                for (let DO = 0; DO < xO; DO++) {
                  const MO = mD(OO, zO + UO, EO + DO, kO, HO);
                  XO[UO * xO + DO] = MO, Number.isNaN(MO) || (pO[UO * xO + DO] = FD(OO, zO + UO, EO + DO, MO, HO))
                }
              const wO = Math.hypot(TO[0], TO[2]),
                CO = [];
              let ZO = null,
                KO = 1 / 0;
              for (let UO = 0; UO + SO <= PO; UO++)
                for (let OO = 0; OO + IO <= xO; OO++) {
                  const [DO, HO] = [zO + UO, EO + OO], [kO, LO] = [DO + SO / 2 - MO[0], HO + IO / 2 - MO[2]], gO = Math.hypot(kO, LO);
                  if (gO > QO || uO >= DO - 2 && uO < DO + SO + 2 && aO >= HO - 2 && aO < HO + IO + 2) continue;
                  CO.length = 0;
                  let PO = 0;
                  for (let MO = 0; MO < SO; MO++)
                    for (let DO = 0; DO < IO; DO++) CO.push(XO[(UO + MO) * xO + OO + DO]), PO += pO[(UO + MO) * xO + OO + DO];
                  const sO = tD(CO);
                  if (null === sO) continue;
                  const AO = gO + 3 * (sO + PO) + (1 - (0 === wO ? 1 : (kO * TO[0] + LO * TO[2]) / (gO * wO))) / 2 * 6;
                  AO < KO && (KO = AO, ZO = [DO, HO])
                }
              return ZO
            }(this.api, uO, kO, this.camera.forward)) && void 0 !== HO ? HO : this.cornerOnTarget(uO)) && void 0 !== TO ? TO : [Math.floor(kO[0]) + 2, Math.floor(kO[2])];
          this.placing = {
            id: OO,
            rotation: IO,
            corner: [aO, this.playerLevel(), QO],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(SO, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: OO,
            rotation: DO,
            corner: MO
          } = this.placing, SO = TO[(TO.indexOf(DO) + 1) % TO.length], [HO, , IO] = VO(OO, DO).size, [uO, , kO] = VO(OO, SO).size;
          this.moveTo(MO[0] + Math.floor(HO / 2) - Math.floor(uO / 2), MO[2] + Math.floor(IO / 2) - Math.floor(kO / 2), SO)
        }, this.hoverAt = (OO, DO) => {
          this.placing.hover = [OO, DO], this.moveCentreTo(this.camera, OO, DO)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (OO, DO) => {
          const MO = this.placing,
            {
              eye: TO,
              forward: SO,
              tanHalfFovX: HO,
              tanHalfFovY: IO
            } = this.camera,
            uO = {
              eye: [TO[0], TO[1], TO[2]],
              forward: [SO[0], SO[1], SO[2]],
              tanHalfFovX: HO,
              tanHalfFovY: IO
            },
            kO = MO.corner[1],
            aO = oD(uO, OO, DO, kO);
          MO.hover = null, MO.drag = aO && {
            view: uO,
            ground: aO,
            corner: [MO.corner[0], MO.corner[2]],
            level: kO
          }
        }, this.dragTo = (OO, DO) => {
          const MO = this.placing.drag,
            TO = MO && oD(MO.view, OO, DO, MO.level);
          null !== MO && null !== TO && this.moveTo(MO.corner[0] + Math.round(TO[0] - MO.ground[0]), MO.corner[1] + Math.round(TO[1] - MO.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const OO = this.view;
          OO.waiting || (OO.blocked ? this.kL({
            ...OO,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const OO = this.placing,
            {
              id: DO,
              rotation: MO,
              corner: TO
            } = OO;
          this.api.sendMessageToServer(SO, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: DO,
            plotsCornerX: TO[0],
            plotsCornerY: TO[1],
            plotsCornerZ: TO[2],
            plotsRotation: MO
          }), OO.sent = {
            atMs: performance.now(),
            corner: [...TO],
            rotation: MO,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(SO, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new JD(OO), this.meshes = new BD.n(OO)
      }
      getView() {
        return this.view
      }
      fL() {
        const OO = this.placing;
        null !== OO && (null !== OO.sent && !OO.sent.timedOut && performance.now() - OO.sent.atMs > CD.d ? (OO.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(OO) || this.chunkWatch.changed() || this.view.settled !== GD(OO, this.view.blocked)) && this.update())
      }
      afterRender(OO) {
        ! function(OO, DO) {
          for (let MO = 0; MO < 3; MO++) DO.eye[MO] = OO.cameraPosition[MO], DO.forward[MO] = OO.cameraDirection[MO];
          DO.tanHalfFovX = OO.tanHalfFovX, DO.tanHalfFovY = OO.tanHalfFovY
        }(OO, this.camera);
        const DO = this.placing;
        null !== DO && null !== DO.hover && this.moveCentreTo(this.camera, DO.hover[0], DO.hover[1])
      }
      iL(OO) {
        const DO = this.placing;
        if (null === DO || null === DO.sent || "active" !== OO[0]) return;
        const {
          sent: MO
        } = DO, [, TO, SO, HO, IO, uO, kO] = OO;
        SO && TO === DO.id && kO === MO.rotation && HO === MO.corner[0] && IO === MO.corner[1] && uO === MO.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(OO) {
        let [DO, , MO] = OO;
        const TO = this.api.getTargetedBlock();
        if (null === TO) return null;
        const [SO, , HO] = TO.position;
        return [SO - Math.floor(DO / 2), HO - Math.floor(MO / 2)]
      }
      playerLevel() {
        var OO;
        const [DO, MO, TO] = this.api.gC(this.localPlayerId);
        if (null !== (OO = this.api.getLocalPlayerMovement()) && void 0 !== OO && OO.onGround) return Math.ceil(MO - .01);
        const [SO, HO, IO] = [Math.floor(DO), Math.floor(MO), Math.floor(TO)];
        for (let uO = HO; uO >= HO - 2; uO--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(SO, uO, IO))) return uO + 1;
        return HO
      }
      followPlayerLevel(OO) {
        if (nD(OO)) return !1;
        const DO = this.playerLevel();
        return DO !== OO.corner[1] && (OO.corner[1] = DO, !0)
      }
      moveCentreTo(OO, DO, MO) {
        const TO = this.placing,
          SO = oD(OO, DO, MO, TO.corner[1]);
        if (null !== SO) {
          const [OO, , DO] = VO(TO.id, TO.rotation).size;
          this.moveTo(Math.round(SO[0] - OO / 2), Math.round(SO[1] - DO / 2))
        }
      }
      moveTo(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const TO = this.placing;
        if (nD(TO)) return;
        const [SO, HO, IO] = TO.corner;
        if (this.centreOnPlot(SO, IO) && !this.centreOnPlot(OO, DO, MO))
          if (this.centreOnPlot(OO, IO, MO)) DO = IO;
          else {
            if (!this.centreOnPlot(SO, DO, MO)) return;
            OO = SO
          } OO === SO && DO === IO && MO === TO.rotation || (TO.rotation = MO, TO.corner = [OO, HO, DO], TO.moved = !0, TO.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(OO, DO) {
        let MO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: TO,
          corner: SO
        } = this.placing, [HO, , IO] = VO(TO, MO).size;
        return this.api.canModifyBlockAt(OO + Math.floor(HO / 2), SO[1], DO + Math.floor(IO / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.kL(null)
      }
      update() {
        const {
          id: OO,
          rotation: DO,
          corner: MO,
          refusals: TO
        } = this.placing, SO = new BD.j, HO = [];
        let IO = !1,
          uO = 0;
        for (const {
            offset: LO,
            block: gO
          }
          of VO(OO, DO).cells) {
          const [OO, DO, TO] = [MO[0] + LO[0], MO[1] + LO[1], MO[2] + LO[2]];
          HO.push(OO, DO, TO);
          const kO = !this.api.canModifyBlockAt(OO, DO, TO),
            aO = this.api.getBlockId(OO, DO, TO),
            QO = !dD(aO) && !lD(this.api.blockNameToBlockId(gO), aO);
          IO ||= kO, uO += QO ? 1 : 0, kO || QO ? SO.add(OO, DO, TO, BD.f, BD.d) : SO.add(OO, DO, TO, hD(gO), VD, (0, rD.d)(gO))
        }
        this.chunkWatch.watch(HO), this.meshes.show(SO.toArray());
        const kO = this.view,
          aO = nD(this.placing),
          QO = GD(this.placing, IO);
        (null === kO || void 0 === kO ? void 0 : kO.id) === OO && kO.blocked === IO && kO.toClear === uO && kO.waiting === aO && kO.refusals === TO && kO.settled === QO || this.kL({
          id: OO,
          blocked: IO,
          toClear: uO,
          waiting: aO,
          refusals: TO,
          settled: QO
        })
      }
      kL(OO) {
        this.view = OO, UO.k.kL(vD, OO, !0)
      }
    }

    function GD(OO, DO) {
      let {
        moved: MO,
        stillSinceMs: TO
      } = OO;
      return !DO && performance.now() - TO >= (MO ? 1500 : 6e3)
    }

    function nD(OO) {
      let {
        sent: DO
      } = OO;
      return null !== DO && !DO.timedOut
    }
    var OM = MO(6963);
    class DM {
      constructor(OO) {
        this.placement = OO, this.press = null
      }
      down(OO) {
        if (null !== this.press) return !1;
        const {
          id: DO,
          mouse: MO,
          x: TO,
          y: SO,
          atMs: HO
        } = OO;
        return this.press = {
          id: DO,
          mouse: MO,
          x: TO,
          y: SO,
          atMs: HO,
          moved: !1
        }, MO || this.placement.beginDrag(OO.ndcX, OO.ndcY), !0
      }
      move(OO) {
        const DO = this.press;
        null !== DO && DO.id === OO.id && (DO.moved ||= Math.hypot(OO.x - DO.x, OO.y - DO.y) > 8), OO.mouse ? this.placement.hoverAt(OO.ndcX, OO.ndcY) : (null === DO || void 0 === DO ? void 0 : DO.id) === OO.id && this.placement.dragTo(OO.ndcX, OO.ndcY)
      }
      up(OO) {
        const DO = this.press;
        (null === DO || void 0 === DO ? void 0 : DO.id) === OO.id && (this.move(OO), this.end(), !DO.moved && (DO.mouse || OO.atMs - DO.atMs <= 250) && this.placement.tap())
      }
      cancel(OO) {
        var DO;
        (null === (DO = this.press) || void 0 === DO ? void 0 : DO.id) === OO && this.end()
      }
      leave(OO) {
        let {
          id: DO,
          mouse: MO
        } = OO;
        MO && this.placement.endHover(), this.cancel(DO)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const MM = "PlotsPlacementLayer";

    function TM(OO) {
      let {
        placement: DO
      } = OO;
      return null === (0, kO.g)(vD, DO.getView()) ? null : (0, NO.jsx)(SM, {
        placement: DO
      })
    }

    function SM(OO) {
      let {
        placement: DO
      } = OO;
      (0, OM.e)(!0, !0, MM);
      const MO = (0, HO.useMemo)((() => new DM(DO)), [DO]);
      return (0, NO.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: OO => {
          "mouse" === OO.pointerType && 0 !== OO.button || !MO.down(HM(OO)) || OO.currentTarget.setPointerCapture(OO.pointerId)
        },
        onPointerMove: OO => {
          MO.move(HM(OO))
        },
        onPointerUp: OO => {
          MO.up(HM(OO))
        },
        onPointerCancel: OO => {
          MO.cancel(OO.pointerId)
        },
        onLostPointerCapture: OO => {
          MO.cancel(OO.pointerId)
        },
        onPointerLeave: OO => {
          MO.leave(HM(OO))
        },
        "aria-hidden": !0
      })
    }

    function HM(OO) {
      const {
        left: DO,
        top: MO,
        width: TO,
        height: SO
      } = OO.currentTarget.getBoundingClientRect();
      return {
        id: OO.pointerId,
        mouse: "mouse" === OO.pointerType,
        x: OO.clientX,
        y: OO.clientY,
        ndcX: (OO.clientX - DO) / TO * 2 - 1,
        ndcY: 1 - (OO.clientY - MO) / SO * 2,
        atMs: OO.timeStamp
      }
    }

    function IM() {
      return (0, pD.o)().some((OO => OO !== pD.f && OO !== MM))
    }
    const uM = 2500;

    function kM(OO) {
      let {
        hud: DO,
        guide: MO,
        tracker: TO,
        placement: SO,
        children: IO
      } = OO;
      const {
        t: LO
      } = (0, QO.E)(), {
        isTouchScreen: gO
      } = (0, uO.n)(["isTouchScreen"]), zO = (0, kO.g)(MD, DO.getGuide()), EO = (0, kO.g)(DD, DO.getPlot()), PO = (0, kO.g)(bO, TO.get()), xO = function(OO) {
        const {
          loadingOverlayVisible: DO
        } = (0, uO.n)(["loadingOverlayVisible"]), MO = (0, xD.n)(), TO = (0, wD.c)(), [SO, IO] = (0, HO.useState)(IM);
        (0, HO.useEffect)((() => {
          const OO = () => {
            IO(IM())
          };
          OO();
          const DO = (0, pD.m)(OO),
            MO = (0, pD.l)(OO);
          return () => {
            DO(), MO()
          }
        }), []);
        const aO = (0, kO.g)(vD, OO.getView()),
          QO = "clientGame" === (0, XD.p)(MO);
        return {
          hudHidden: TO || DO,
          journalOpen: QO,
          covered: SO || MO.length > 0 && !QO,
          placing: null === aO ? null : aO.settled ? "placeBuild" : "placeSpot"
        }
      }(SO), XO = function(OO, DO, MO) {
        return "none" === OO[0] || MO.hudHidden || MO.journalOpen || MO.covered ? null : null !== MO.placing ? MO.placing : null !== DO ? "build" : "choose" === OO[1] ? "openJournal" : null
      }(zO, null === PO ? null : PO.id, xO), pO = function() {
        const [OO, DO] = (0, HO.useState)(null), [MO, TO] = (0, HO.useState)(!1);
        return (0, kO.f)(TD, (() => {
          DO(performance.now())
        })), (0, HO.useEffect)((() => {
          if (null === OO) return;
          const DO = window.setTimeout((() => {
              TO(!0)
            }), uM),
            MO = window.setTimeout((() => {
              TO(!1)
            }), 7500);
          return () => {
            window.clearTimeout(DO), window.clearTimeout(MO)
          }
        }), [OO]), MO
      }() && !xO.hudHidden && !xO.covered && !xO.journalOpen && null === xO.placing, [wO, CO] = (0, HO.useState)(!1);
      (0, HO.useEffect)((() => {
        xO.journalOpen && CO(!0)
      }), [xO.journalOpen]);
      const [ZO, UO] = (0, HO.useState)(null), [sO, AO] = (0, HO.useState)(null), [RO, jO] = (0, HO.useState)(null), eO = (0, HO.useMemo)((() => ({
        hint: XO,
        journalRef: UO,
        placementCardRef: AO,
        buildRef: jO
      })), [XO]), yO = "plot" === EO[0] && "own" === EO[5], iO = gO && !wO && yO ? {
        onSkip: MO.skip
      } : null;
      return (0, NO.jsxs)(KO.Provider, {
        value: eO,
        children: [IO, "openJournal" === XO && null !== ZO && (0, NO.jsx)(QD, {
          target: ZO,
          placement: "left",
          spotlight: iO,
          children: gO ? LO("plotsGame:guideOpenJournal") : LO("plotsGame:guideOpenJournalKeys", {
            key: (0, aO.m)(lO)
          })
        }), "placeSpot" === XO && null !== sO && (0, NO.jsxs)(NO.Fragment, {
          children: [gO && (0, NO.jsx)(PD, {}), (0, NO.jsx)(QD, {
            target: sO,
            placement: "top",
            children: LO(gO ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === XO && null !== RO && null !== sO && (0, NO.jsx)(QD, {
          target: gO ? RO : sO,
          placement: "top",
          children: LO(gO ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === XO && null !== PO && (0, NO.jsx)(zD, {
          progress: PO,
          guide: MO
        }), pO && null !== ZO && (0, NO.jsx)(QD, {
          target: ZO,
          placement: "left",
          children: LO("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var aM = MO(66611),
      QM = MO(66613);
    class LM {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.nextCell = MO, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = OO => {
          this.hand = OO
        }
      }
      afterRender(OO) {
        const DO = this.hand;
        if (null === DO) return;
        const MO = this.nextCell.get();
        if (null === MO) return void(0, aM.g)(DO, !0);
        const TO = (0, QM.c)(DO, OO, this.api.getPositionView(this.localPlayerId), MO, 1, 40);
        null !== TO && (0, aM.d)(DO, Math.round(100 * TO.x) / 100, Math.round(100 * TO.y) / 100)
      }
    }
    var gM = MO(1940),
      zM = MO(6974),
      EM = MO(1109);
    const PM = {
        farm_hut: MO.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: MO.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: MO.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: MO.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: MO.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: MO.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: MO.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: MO.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: MO.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: MO.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: MO.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: MO.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      xM = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      XM = ["market_stand", "rusticHome_tent", "farm_hut"].map((OO => ({
        id: OO,
        blocks: VO(OO, 0).cells.length
      }))).sort(((OO, DO) => OO.blocks - DO.blocks)).map(((OO, DO) => ({
        ...OO,
        effortKey: xM[DO]
      })));

    function pM(OO) {
      let {
        onBuild: DO
      } = OO;
      const {
        t: MO
      } = (0, QO.E)();
      return (0, NO.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, NO.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, NO.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: MO("plotsGame:guidePickTitle")
          }), (0, NO.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, NO.jsx)("img", {
              src: ID,
              alt: "",
              draggable: !1
            }), MO("plotsGame:guidePickNote")]
          }), (0, NO.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: XM.map((OO => {
              let {
                id: TO,
                blocks: SO,
                effortKey: HO
              } = OO;
              return (0, NO.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, NO.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    DO(TO)
                  },
                  children: (0, NO.jsx)("img", {
                    src: PM[TO],
                    alt: "",
                    draggable: !1
                  })
                }), (0, NO.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, NO.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, NO.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: MO(jO(TO).displayName.translationKey)
                    }), (0, NO.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: MO(HO)
                    }), (0, NO.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: MO("plotsGame:journalBlocks", {
                        blocks: String(SO)
                      })
                    })]
                  }), (0, NO.jsx)(gM.m, {
                    onClick: () => {
                      DO(TO)
                    },
                    children: MO("plotsGame:placementBuild")
                  })]
                })]
              }, TO)
            }))
          })]
        })
      })
    }

    function wM(OO) {
      let {
        direction: DO,
        disabled: MO,
        onTurn: TO
      } = OO;
      const {
        t: SO
      } = (0, QO.E)();
      return (0, NO.jsx)("div", {
        className: gO()("PlotsJournalArrow", DO),
        children: (0, NO.jsx)(gM.f, {
          disabled: MO,
          ariaLabel: SO("Forward" === DO ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            TO(DO)
          },
          children: (0, NO.jsx)(xO.b, {
            name: "angle-up"
          })
        })
      })
    }
    var CM = MO(5598);
    const ZM = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function KM(OO) {
      let {
        page: DO,
        building: MO,
        onBuild: TO,
        onPutAway: SO
      } = OO;
      const {
        t: HO
      } = (0, QO.E)(), {
        displayName: IO,
        tier: uO
      } = jO(DO.id), kO = VO(DO.id, 0).cells.length, aO = "locked" === DO.state, LO = MO ? gM.f : gM.m;
      return (0, NO.jsxs)("article", {
        className: gO()("PlotsJournalPage", {
          Locked: aO
        }),
        children: [(0, NO.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: HO(IO.translationKey)
        }), (0, NO.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [HO(ZM[uO]), " \xb7 ", HO("plotsGame:journalBlocks", {
            blocks: String(kO)
          })]
        }), (0, NO.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [RO.map((OO => (0, NO.jsx)("img", {
            className: gO()({
              Shown: OO === DO.id
            }),
            src: PM[OO],
            alt: "",
            draggable: !1
          }, OO))), "completed" === DO.state && (0, NO.jsx)("span", {
            className: "PlotsJournalStamp",
            children: HO("plotsGame:journalBuilt")
          }), aO && (0, NO.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, NO.jsx)(xO.b, {
              name: "lock"
            })
          })]
        }), null !== DO.note && (0, NO.jsx)("p", {
          className: "PlotsJournalNote",
          children: HO(DO.note)
        }), (0, NO.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === DO.state && (0, NO.jsx)("p", {
            className: "PlotsJournalHint",
            children: HO("plotsGame:journalLocked", {
              name: HO(jO(DO.unlockedBy).displayName.translationKey)
            })
          }), DO.active && (0, NO.jsxs)(NO.Fragment, {
            children: [(0, NO.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: HO("plotsGame:journalBuilding")
            }), (0, NO.jsx)(gM.i, {
              onClick: SO,
              children: HO("plotsGame:journalPutAway")
            })]
          }), !aO && !DO.active && (0, NO.jsx)(LO, {
            onClick: () => {
              TO(DO.id)
            },
            children: HO("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function UM(OO) {
      let {
        className: DO,
        page: MO,
        hidden: TO,
        building: SO,
        journal: IO
      } = OO;
      const uO = (0, HO.useRef)(null);
      return (0, CM.d)(uO, TO), (0, NO.jsxs)("div", {
        ref: uO,
        className: gO()("PlotsJournalSide", DO),
        children: [void 0 !== MO && (0, NO.jsx)(KM, {
          page: MO,
          building: SO,
          onBuild: IO.build,
          onPutAway: IO.putAway
        }), void 0 === MO && (0, NO.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var sM = MO(2555);

    function AM(OO) {
      return Math.cos((0, sM.j)(OO))
    }

    function RM(OO) {
      return (0, sM.B)(Math.acos(RD.e.clamp(OO, -1, 1)))
    }

    function jM(OO, DO, MO, TO, SO) {
      const HO = Math.abs(DO - OO),
        IO = (0, sM.B)(SO / (MO * Math.abs(Math.sin((0, sM.j)(OO))))),
        uO = 450 * Math.min(1, HO / TO),
        kO = IO > 0 ? 3 * HO / IO : 1 / 0;
      return Math.round(Math.max(120, Math.min(uO, kO)))
    }
    class eM {
      constructor() {
        this.samples = []
      }
      add(OO, DO) {
        for (this.samples.push({
            x: OO,
            at: DO
          }); DO - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const OO = this.samples[0],
          DO = this.samples[this.samples.length - 1];
        return DO.at > OO.at ? (DO.x - OO.x) / (DO.at - OO.at) : 0
      }
    }
    var yM = MO(4733);

    function iM(OO) {
      return RM(new DOMMatrixReadOnly(getComputedStyle(OO).transform).m11)
    }

    function YM(OO, DO) {
      OO.style.transform = `rotateY(${-DO}deg)`, OO.classList.add("Turning")
    }

    function WM(OO, DO, MO) {
      const [TO, SO] = (0, HO.useState)(MO), IO = (0, HO.useRef)(null), uO = (0, HO.useRef)(null), kO = (0, HO.useRef)({
        Forward: null,
        Back: null
      }), aO = DO ? 2 : 1, QO = DO ? 180 : 90, LO = TO - TO % aO, gO = LO > 0, zO = LO + aO < OO, EO = (0, HO.useCallback)((() => {
        const OO = uO.current;
        return null === OO ? LO : (uO.current = null, OO.animation.cancel(), (DO = kO.current[OO.direction]).style.transform = "", DO.classList.remove("Turning"), null === OO.next ? LO : (SO(OO.next), OO.next));
        var DO
      }), [LO]), PO = (0, HO.useCallback)(((OO, DO, MO, TO) => {
        const SO = kO.current[OO],
          HO = iM(SO),
          IO = DO === ("Forward" === OO) ? QO : 0;
        YM(SO, IO);
        const LO = SO.animate([{
          transform: `rotateY(${-HO}deg)`
        }, {
          transform: `rotateY(${-IO}deg)`
        }], {
          duration: (0, yM.c)() ? 0 : jM(HO, IO, SO.offsetWidth, QO, IO > HO ? -MO : MO),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        uO.current = {
          direction: OO,
          animation: LO,
          next: DO ? TO + ("Forward" === OO ? aO : -aO) : null
        }, LO.onfinish = () => {
          var OO;
          (null === (OO = uO.current) || void 0 === OO ? void 0 : OO.animation) === LO && EO()
        }
      }), [aO, QO, EO]), xO = (0, HO.useCallback)((DO => {
        if (null !== IO.current) return;
        const MO = EO();
        ("Forward" === DO ? MO + aO < OO : MO > 0) && PO(DO, !0, 0, MO)
      }), [EO, PO, aO, OO]);
      (0, HO.useEffect)((() => () => {
        var OO;
        null === (OO = uO.current) || void 0 === OO || OO.animation.cancel()
      }), []), (0, HO.useEffect)((() => {
        const OO = OO => {
          var DO;
          OO.pointerId !== (null === (DO = IO.current) || void 0 === DO ? void 0 : DO.pointerId) || IO.current.following || (IO.current = null)
        };
        return window.addEventListener("pointerup", OO), () => {
          window.removeEventListener("pointerup", OO)
        }
      }), []);
      const XO = (OO, DO, MO) => {
          const TO = function(OO, DO, MO, TO) {
            return (OO < 0 ? MO : TO) ? RD.e.clampAbs(OO, DO) : Math.sign(OO) * DO * (1 - 1 / (.55 * Math.abs(OO) / DO + 1))
          }(OO.base + MO, aO * OO.width, zO, gO);
          return "Forward" === DO ? Math.min(TO, 0) : Math.max(TO, 0)
        },
        pO = (OO, DO) => {
          const MO = IO.current;
          if (IO.current = null, null === MO.direction) return;
          MO.speed.add(OO, DO);
          const TO = MO.speed.get(),
            SO = XO(MO, MO.direction, OO - MO.x);
          PO(MO.direction, null !== function(OO, DO, MO, TO, SO) {
            if (Math.abs(DO) >= .3 ? Math.sign(DO) !== Math.sign(OO) : Math.abs(OO) < .5 * MO) return null;
            const HO = OO < 0 ? "Forward" : "Back";
            return ("Forward" === HO ? TO : SO) ? HO : null
          }(SO, TO, aO * MO.width, zO, gO), TO, LO)
        },
        wO = {
          onPointerDown: OO => {
            var DO;
            if (!OO.isPrimary || 0 !== OO.button || null !== uO.current && null !== OO.target.closest("button")) return;
            const MO = new eM;
            MO.add(OO.clientX, OO.timeStamp);
            const TO = kO.current.Forward.offsetWidth,
              SO = uO.current;
            uO.current = null;
            let HO = 0;
            if (null !== SO) {
              const DO = kO.current[SO.direction],
                MO = iM(DO);
              SO.animation.cancel(), YM(DO, MO), HO = function(OO, DO, MO, TO) {
                return (OO < 0 ? MO : TO) ? OO : Math.sign(OO) * DO * (1 / (1 - Math.min(Math.abs(OO) / DO, .99)) - 1) / .55
              }(function(OO, DO, MO, TO) {
                return MO * (AM(DO) - AM("Forward" === OO ? 0 : TO))
              }(SO.direction, MO, TO, QO), aO * TO, zO, gO), OO.currentTarget.setPointerCapture(OO.pointerId)
            }
            IO.current = {
              pointerId: OO.pointerId,
              x: OO.clientX,
              y: OO.clientY,
              base: HO,
              width: TO,
              following: null !== SO,
              direction: null !== (DO = null === SO || void 0 === SO ? void 0 : SO.direction) && void 0 !== DO ? DO : null,
              speed: MO
            }
          },
          onPointerMove: OO => {
            const DO = IO.current;
            if (null === DO || OO.pointerId !== DO.pointerId) return;
            if (0 === OO.buttons) return void pO(OO.clientX, OO.timeStamp);
            const MO = OO.clientX - DO.x;
            !DO.following && function(OO, DO) {
              return Math.abs(OO) > 8 && Math.abs(OO) > Math.abs(DO)
            }(MO, OO.clientY - DO.y) && (DO.following = !0, DO.direction = MO < 0 ? "Forward" : "Back", OO.currentTarget.setPointerCapture(OO.pointerId)), null !== DO.direction && (DO.speed.add(OO.clientX, OO.timeStamp), YM(kO.current[DO.direction], function(OO, DO, MO, TO) {
              const SO = MO * AM("Forward" === OO ? 0 : TO) + DO;
              return RD.e.clamp(RM(SO / MO), 0, TO)
            }(DO.direction, XO(DO, DO.direction, MO), DO.width, QO)))
          },
          onPointerUp: OO => {
            var DO;
            OO.pointerId === (null === (DO = IO.current) || void 0 === DO ? void 0 : DO.pointerId) && pO(OO.clientX, OO.timeStamp)
          },
          onPointerCancel: OO => {
            const DO = IO.current;
            OO.pointerId === (null === DO || void 0 === DO ? void 0 : DO.pointerId) && (IO.current = null, null !== DO.direction && PO(DO.direction, !1, 0, LO))
          }
        };
      return {
        first: LO,
        step: aO,
        canGoBack: gO,
        canGoForward: zO,
        turnPage: xO,
        leaves: kO,
        pagesHandlers: wO
      }
    }

    function fM(OO, DO) {
      return OO > DO && OO >= 600
    }

    function NM(OO) {
      let {
        journal: DO,
        hud: MO,
        guide: TO
      } = OO;
      const {
        t: SO
      } = (0, QO.E)(), uO = (0, kO.g)(WO, DO.getPages()), aO = (0, kO.g)(MD, MO.getGuide()), LO = uO.find((OO => OO.active)), zO = (EO = aO, PO = void 0 === LO ? null : LO.id, "active" === EO[0] && null === PO);
      var EO, PO;
      const xO = (0, EM.r)(fM),
        {
          first: XO,
          step: pO,
          canGoBack: ZO,
          canGoForward: KO,
          turnPage: UO,
          leaves: sO,
          pagesHandlers: AO
        } = WM(uO.length, xO, (() => function(OO) {
          const DO = OO.findIndex((OO => OO.active));
          return -1 !== DO ? DO : Math.max(0, OO.findIndex((OO => "open" === OO.state)))
        }(uO)));
      (0, HO.useEffect)((() => {
        DO.onOpened()
      }), [DO]), (0, wO.d)((OO => !zO && ("ArrowLeft" === OO.code || "ArrowRight" === OO.code) && !(0, CO.isTypingInInput)()), (OO => {
        OO.stopPropagation(), UO("ArrowLeft" === OO.code ? "Back" : "Forward")
      }));
      const RO = void 0 !== LO,
        jO = (OO, MO, TO) => (0, NO.jsx)(UM, {
          className: OO,
          page: MO >= 0 && MO < uO.length ? uO[MO] : void 0,
          hidden: TO,
          building: RO,
          journal: DO
        });
      return (0, NO.jsx)(zM.b, {
        close: IO.o,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, NO.jsxs)("section", {
          className: gO()("PlotsJournal", {
            Spread: xO
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": SO("plotsGame:journalTitle"),
          children: [(0, NO.jsx)(gM.k, {
            className: "PlotsJournalClose",
            onClick: IO.o
          }), "active" === aO[0] && (0, NO.jsx)(aD, {
            className: "PlotsJournalGuideSkip",
            onSkip: TO.skip
          }), zO && (0, NO.jsx)(pM, {
            onBuild: DO.build
          }), !zO && (0, NO.jsx)(wM, {
            direction: "Back",
            disabled: !ZO,
            onTurn: UO
          }), (0, NO.jsx)("div", {
            hidden: zO,
            className: "PlotsJournalBookPages",
            ...AO,
            children: (0, NO.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [xO && jO("Left", XO - 2, !0), jO("Right", XO + 2 * pO - 1, !0), (0, NO.jsxs)("div", {
                ref: OO => {
                  sO.current.Back = OO
                },
                className: "PlotsJournalLeaf Back",
                children: [jO("Recto", XO - 1, !0), xO && jO("Verso", XO, !1)]
              }), (0, NO.jsxs)("div", {
                ref: OO => {
                  sO.current.Forward = OO
                },
                className: "PlotsJournalLeaf Forward",
                children: [jO("Recto", XO + pO - 1, !1), xO && jO("Verso", XO + pO, !0)]
              })]
            })
          }), !zO && (0, NO.jsx)(wM, {
            direction: "Forward",
            disabled: !KO,
            onTurn: UO
          })]
        })
      })
    }

    function lM(OO, DO, MO, TO, SO) {
      const HO = Math.hypot(...DO.dir);
      if (!Number.isFinite(HO) || 0 === HO) return -1;
      const {
        from: IO,
        reach: uO,
        solid: kO
      } = DO, aO = [DO.dir[0] / HO, DO.dir[1] / HO, DO.dir[2] / HO], QO = null === kO ? uO : Math.min(uO, function(OO, DO, MO) {
        const TO = dM(OO, DO, MO);
        if (TO !== 1 / 0) return TO;
        return (MO[0] + .5 - OO[0]) * DO[0] + (MO[1] + .5 - OO[1]) * DO[1] + (MO[2] + .5 - OO[2]) * DO[2]
      }(IO, aO, kO) + .75);
      let LO = -1,
        gO = 1 / 0,
        zO = 1 / 0;
      for (let EO = 0; EO < OO.length; EO += 4) {
        const DO = [OO[EO], OO[EO + 1], OO[EO + 2]],
          HO = SO(EO) ? uO : QO;
        let kO = -1,
          PO = dM(IO, aO, DO);
        if (PO > HO) {
          const OO = [DO[0] + .5 - IO[0], DO[1] + .5 - IO[1], DO[2] + .5 - IO[2]];
          if (PO = OO[0] * aO[0] + OO[1] * aO[1] + OO[2] * aO[2], PO <= 0 || PO > HO) continue;
          if (kO = Math.hypot(OO[0] - PO * aO[0], OO[1] - PO * aO[1], OO[2] - PO * aO[2]), kO > .7 || !TO(EO)) continue
        }(kO < gO || kO === gO && PO < zO) && MO(EO) && (LO = EO, gO = kO, zO = PO)
      }
      return LO
    }

    function dM(OO, DO, MO) {
      let TO = 0,
        SO = 1 / 0;
      for (let HO = 0; HO < 3; HO++) {
        const IO = MO[HO] - OO[HO];
        if (0 === DO[HO]) {
          if (IO > 0 || IO + 1 < 0) return 1 / 0;
          continue
        }
        const uO = IO / DO[HO],
          kO = (IO + 1) / DO[HO];
        TO = Math.max(TO, Math.min(uO, kO)), SO = Math.min(SO, Math.max(uO, kO))
      }
      return TO <= SO ? TO : 1 / 0
    }
    var qM = MO(42317),
      hM = MO(45565),
      rM = MO(66441);
    const cM = [1, 1, 1];
    class JM {
      constructor(OO) {
        this.api = OO, this.meshes = null, this.shown = null
      }
      show(OO) {
        if (!(0, qM.e)(OO, this.shown))
          if (this.shown = null === OO ? null : [OO[0], OO[1], OO[2]], null !== this.meshes)
            for (const DO of this.meshes) this.api.setGameMesh(DO, null === OO ? {
              visible: !1
            } : {
              anchor: OO,
              visible: !0
            });
          else if (null !== OO) {
          const DO = [hM.i, hM.i, hM.i, 0, 0, 0];
          this.meshes = [this.build([DO], hM.l, OO), this.build((0, hM.e)(), hM.n, OO)]
        }
      }
      dispose() {
        for (const DO of null !== (OO = this.meshes) && void 0 !== OO ? OO : []) {
          var OO;
          this.api.disposeGameMesh(DO)
        }
        this.meshes = null, this.shown = null
      }
      build(OO, DO, MO) {
        return (0, rM.n)(this.api, OO, {
          rgb: cM,
          alpha: DO,
          onTop: !0
        }, MO)
      }
    }

    function BM(OO, DO) {
      const MO = cD.g.Bg / 2;
      return OO[0] < DO[0] + MO && OO[0] + 1 > DO[0] - MO && OO[1] < DO[1] + cD.g.mg && OO[1] + 1 > DO[1] && OO[2] < DO[2] + MO && OO[2] + 1 > DO[2] - MO
    }

    function mM(OO, DO) {
      return OO.getClientOption(DO, "blockReach") + 1
    }
    class FM {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.foreseen = MO, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(OO) {
        this.cells = OO
      }
      playerMoved() {
        return tM(this.api.getPositionView(this.localPlayerId)).some(((OO, DO) => OO !== this.playerCells[DO]))
      }
      bg(OO) {
        const DO = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...tM(DO)), this.next = this.pickFrom(null === OO ? [DO[0], DO[1] + 1, DO[2]] : (0, qM.c)(OO), (() => !1)), this.next
      }
      pickFrom(OO, DO) {
        const MO = this.api.getPositionView(this.localPlayerId),
          TO = [MO[0], MO[1] + cD.g.mg * cD.g.playerEyeToHeightRatio, MO[2]],
          SO = mM(this.api, this.localPlayerId),
          {
            cells: HO
          } = this,
          IO = OO => [HO[OO], HO[OO + 1], HO[OO + 2]],
          uO = function(OO, DO, MO, TO, SO, HO) {
            let IO = -1,
              uO = -1,
              kO = 1 / 0;
            for (let aO = 0; aO < OO.length; aO += DO) {
              const DO = (HO(aO) ? 2 : 0) + (TO(aO) ? 1 : 0);
              if (DO < uO || SO(aO)) continue;
              const QO = (OO[aO] + .5 - MO[0]) ** 2 + (OO[aO + 1] + .5 - MO[1]) ** 2 + (OO[aO + 2] + .5 - MO[2]) ** 2;
              (DO > uO || QO < kO) && (IO = aO, uO = DO, kO = QO)
            }
            return IO
          }(HO, 4, OO, (OO => 1 === HO[OO + 3]), (OO => {
            const TO = IO(OO);
            return BM(TO, MO) || this.foreseen.has(TO.join()) || DO(TO)
          }), (OO => function(OO, DO, MO) {
            return (DO[0] + .5 - OO[0]) ** 2 + (DO[1] + .5 - OO[1]) ** 2 + (DO[2] + .5 - OO[2]) ** 2 <= MO ** 2
          }(TO, IO(OO), SO)));
        return -1 === uO ? null : IO(uO)
      }
    }

    function tM(OO) {
      let [DO, MO, TO] = OO;
      const SO = cD.g.Bg / 2;
      return [Math.floor(DO), Math.floor(MO), Math.floor(TO), Math.floor(DO - SO), Math.floor(DO + SO), Math.floor(MO + cD.g.mg), Math.floor(TO - SO), Math.floor(TO + SO)]
    }
    class oM {
      constructor(OO, DO, MO) {
        this.api = OO, this.localPlayerId = DO, this.pickNext = MO, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(OO) {
        const [DO, , MO] = OO.cameraDirection, TO = Math.hypot(DO, MO);
        TO > .001 && (this.heading = [DO / TO, MO / TO])
      }
      tapped(OO, DO, MO) {
        const TO = mM(this.api, this.localPlayerId),
          {
            origin: SO,
            direction: HO
          } = this.api.getActionRay(),
          IO = [...SO],
          uO = [
            [IO, [IO[0] + HO[0] * TO, IO[1] + HO[1] * TO, IO[2] + HO[2] * TO]]
          ];
        null !== OO && uO.push([IO, (0, qM.c)(OO)]), this.tap = {
          lines: uO,
          next: DO,
          ms: MO
        }
      }
      filled(OO, DO) {
        this.tap = null, this.turnFrom(OO, DO), this.retry(DO)
      }
      arrived(OO, DO) {
        const {
          tap: MO
        } = this;
        if (null === MO || DO - MO.ms > 1500) return null;
        const TO = (0, qM.c)(OO);
        return (0, qM.e)(MO.next, OO) || MO.lines.some((OO => {
          let [DO, MO] = OO;
          return function(OO, DO, MO) {
            const TO = [MO[0] - DO[0], MO[1] - DO[1], MO[2] - DO[2]],
              SO = [OO[0] - DO[0], OO[1] - DO[1], OO[2] - DO[2]],
              HO = TO[0] ** 2 + TO[1] ** 2 + TO[2] ** 2,
              IO = 0 === HO ? 0 : Math.min(1, Math.max(0, (SO[0] * TO[0] + SO[1] * TO[1] + SO[2] * TO[2]) / HO));
            return Math.hypot(SO[0] - TO[0] * IO, SO[1] - TO[1] * IO, SO[2] - TO[2] * IO)
          }(TO, DO, MO) <= .9
        })) ? (this.tap = null, this.turnFrom(OO, DO), MO.ms) : null
      }
      turnFrom(OO, DO) {
        this.pending = {
          from: OO,
          ms: DO,
          turnMs: Math.max(50, Math.min(250, DO - this.lastFillMs))
        }, this.lastFillMs = DO
      }
      retry(OO) {
        const {
          pending: DO
        } = this;
        if (null === DO) return;
        if (OO - DO.ms > 1500) return void(this.pending = null);
        const MO = this.pickNext((0, qM.c)(DO.from), (OO => (0, qM.e)(OO, DO.from)));
        if (null === MO) return;
        this.pending = null;
        const {
          turning: TO
        } = this;
        if (null !== TO && OO < TO.endMs && (0, qM.e)(TO.to, MO)) return;
        const SO = this.api.getActionRay().origin,
          HO = [MO[0] + .5 - SO[0], MO[1] + .5 - SO[1], MO[2] + .5 - SO[2]],
          IO = Math.hypot(HO[0], HO[2]);
        if (IO < .3) {
          const OO = Math.max(IO, .001);
          HO[0] = this.heading[0] * OO, HO[2] = this.heading[1] * OO
        }
        this.api.turnCamera(HO, DO.turnMs), this.turning = {
          to: MO,
          endMs: OO + DO.turnMs
        }
      }
    }
    class vM {
      constructor(OO, DO, MO, TO) {
        this.api = OO, this.localPlayerId = DO, this.juice = MO, this.tracker = TO, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new JD(OO), this.meshes = new BD.n(OO), this.outline = new JM(OO), this.nextCell = new FM(OO, DO, this.foreseen), this.turn = new oM(OO, DO, ((OO, DO) => this.nextCell.pickFrom(OO, DO)))
      }
      iL(OO) {
        const DO = "active" === OO[0] ? `${OO[1]}|${OO[3]}|${OO[4]}|${OO[5]}|${OO[6]}` : "";
        if ("active" !== OO[0]) "built" === OO[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , MO, TO, SO, HO] = OO;
          DO !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = MO) : MO === this.layerY ? this.burstUnlisted(TO) : MO > this.layerY && this.finishLayer(MO), this.layerY = MO, this.layerCells.has(MO) || this.layerCells.set(MO, TO.filter(VM)), this.ghostCells = TO, this.palette = SO, this.occupiedCells = HO
        }
        DO !== this.blueprint && (this.tracker.show("active" === OO[0] && OO[2] ? {
          id: OO[1],
          y: OO[4]
        } : null), this.blueprint = DO, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((OO => this.api.blockNameToBlockId(OO))), this.chunkWatch.watch([...this.ghostCells.filter(VM), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(OO) {
        this.burstUnlisted([]), OO > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = OO)
      }
      fL() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const OO = performance.now();
        let DO = !1;
        for (const [TO, SO] of this.foreseen) {
          var MO;
          if (OO - SO > 1e3) this.foreseen.delete(TO), DO = !0, (null === (MO = this.lastFilled) || void 0 === MO ? void 0 : MO.join()) === TO && (this.lastFilled = this.lastSeenFilled)
        }(DO || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(OO) {
        const DO = new Set;
        for (let SO = 0; SO < OO.length; SO += 4) DO.add(`${OO[SO]},${OO[SO+1]},${OO[SO+2]}`);
        const MO = [],
          {
            ghostCells: TO
          } = this;
        for (let SO = 0; SO < TO.length; SO += 4) {
          const OO = `${TO[SO]},${TO[SO+1]},${TO[SO+2]}`;
          !DO.has(OO) && this.open.delete(OO) && MO.push(this.filledCell(SO))
        }
        this.burst(MO)
      }
      refresh() {
        const {
          ghostCells: OO,
          palette: DO,
          occupiedCells: MO
        } = this, TO = new BD.j, SO = new Set, HO = [], IO = [];
        let uO = 0;
        for (let kO = 0; kO < OO.length; kO += 4) {
          const [MO, aO, QO, LO] = [OO[kO], OO[kO + 1], OO[kO + 2], OO[kO + 3]], gO = this.api.getBlockId(MO, aO, QO), zO = `${MO},${aO},${QO}`, EO = lD(this.blockIds[LO], gO);
          !EO && dD(gO) ? TO.add(MO, aO, QO, hD(DO[LO]), BD.h, (0, rD.d)(DO[LO])) : EO ? this.open.has(zO) && HO.push(this.filledCell(kO)) : TO.add(MO, aO, QO, BD.f, BD.d), EO || uO++, !EO && this.api.isBlockInLoadedChunk(MO, aO, QO) && (SO.add(zO), IO.push(MO, aO, QO, dD(gO) ? 0 : 1))
        }
        this.open = SO, this.nextCell.setCells(IO), this.tracker.update(this.layerY, this.topLayerY, uO);
        for (let kO = 0; kO < MO.length; kO += 3) {
          const [OO, DO, SO] = [MO[kO], MO[kO + 1], MO[kO + 2]];
          dD(this.api.getBlockId(OO, DO, SO)) || TO.add(OO, DO, SO, BD.f, BD.d)
        }
        this.meshes.show(TO.toArray()), this.burst(HO), this.showNext(), this.turn.retry(performance.now())
      }
      burst(OO) {
        const DO = performance.now(),
          MO = [];
        for (const [SO, HO, IO] of OO) {
          const OO = [SO, HO, IO];
          this.lastSeenFilled = OO, this.foreseen.delete(OO.join()) || MO.push(OO)
        }
        const TO = this.isHolding(DO);
        for (const SO of MO) {
          if (this.lastFilled = SO, TO && this.pressFilled) {
            this.turn.filled(SO, DO);
            continue
          }
          const OO = this.turn.arrived(SO, DO);
          if (null !== OO) {
            this.pressFilled = TO;
            for (const [DO, MO] of this.foreseen) MO <= OO && this.foreseen.delete(DO)
          }
        }
        this.juice.filled(OO)
      }
      showNext() {
        var OO;
        this.outline.show(null !== (OO = this.aimed) && void 0 !== OO ? OO : this.nextCell.bg(this.lastFilled))
      }
      afterRender(OO) {
        var DO;
        this.turn.look(OO);
        const MO = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === MO ? null : MO.position), this.outline.show(null !== (DO = this.aimed) && void 0 !== DO ? DO : this.nextCell.get())
      }
      isHolding(OO) {
        return null !== this.altMs && OO - this.altMs <= 500
      }
      attemptAltAction(OO) {
        const DO = performance.now();
        if (this.isHolding(DO) || (this.pressFilled = !1), this.altMs = DO, this.pressFilled) return "preventPlacement";
        const MO = this.findAimed(OO);
        if (null !== MO) return this.foreseen.set(MO.join(), DO), this.lastFilled = MO, this.aimed = null, this.showNext(), this.turn.filled(MO, DO), this.pressFilled = !0, "preventPlacement";
        {
          const MO = this.nextCell.get();
          null !== MO && this.turn.tapped(OO, MO, DO)
        }
      }
      holdPressOnEntity() {
        const OO = performance.now();
        this.pressFilled && this.isHolding(OO) && (this.altMs = OO)
      }
      findAimed(OO) {
        return function(OO, DO, MO, TO, SO, HO, IO) {
          const uO = OO.lN(DO),
            kO = null === uO || null === OO.blockNameToBlockId(uO.name, !0) ? null : uO.name,
            aO = OO.getPositionView(DO),
            {
              origin: QO,
              direction: LO
            } = OO.getActionRay(),
            gO = lM(TO, {
              from: QO,
              dir: LO,
              reach: mM(OO, DO),
              solid: MO
            }, (DO => {
              const MO = [TO[DO], TO[DO + 1], TO[DO + 2]];
              return !lD(SO[TO[DO + 3]], OO.getBlockId(...MO)) && !IO.has(MO.join()) && OO.isBlockInLoadedChunk(...MO) && !BM(MO, aO)
            }), (OO => null === kO || kO === qD(SO[TO[OO + 3]])), (OO => null !== HO && TO[OO] === HO[0] && TO[OO + 1] === HO[1] && TO[OO + 2] === HO[2]));
          return -1 === gO ? null : [TO[gO], TO[gO + 1], TO[gO + 2]]
        }(this.api, this.localPlayerId, OO, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(OO) {
        const {
          ghostCells: DO
        } = this, [MO, TO, SO] = hD(this.palette[DO[OO + 3]]);
        return [DO[OO], DO[OO + 1], DO[OO + 2], MO, TO, SO]
      }
    }

    function VM(OO, DO) {
      return DO % 4 !== 3
    }
    class bM {
      constructor(OO) {
        this.api = OO, this.sent = !1
      }
      fL() {
        this.sent || uO.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var GM = MO(3911),
      nM = MO(66430);

    function OT(OO, DO, MO) {
      const TO = [255 * OO, 255 * DO, 255 * MO],
        [SO, HO, IO] = TO.map((OO => OO + .4 * (255 - OO)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / nM.c,
        maxLifeTime: .55 / nM.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * nM.c * nM.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...TO, 1],
          maxColor: [SO, HO, IO, 1]
        }, {
          timeFraction: 1,
          minColor: [...TO, 0],
          maxColor: [SO, HO, IO, 0]
        }],
        blendMode: GM.h.Standard
      }
    }
    const DT = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / nM.c,
      maxLifeTime: .9 / nM.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * nM.c * nM.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: GM.h.OneOne
    };
    class MT {
      constructor(OO, DO) {
        this.api = OO, this.localPlayerId = DO, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(OO) {
        if (this.api.particlesEnabled())
          for (const [DO, MO, TO, SO, HO, IO] of OO.slice(0, 3)) {
            const OO = `${SO},${HO},${IO}`;
            let uO = this.chips.get(OO);
            void 0 === uO && (uO = this.api.createParticles(OT(SO, HO, IO), {
              pos: [DO + .5, MO + .5, TO + .5]
            }), this.chips.set(OO, uO));
            for (let DO = 0; DO < 8; DO++) this.setPoint(DO, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            uO.emitPoints([DO + .5, MO + .5, TO + .5], this.points, 8)
          }
      }
      layerDone(OO) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const DO = OO.length / 3;
        if (0 === DO || !this.api.particlesEnabled()) return;
        const MO = Math.min(DO, 48),
          [TO, SO, HO] = [OO[0] + .5, OO[1] + 1, OO[2] + .5];
        let IO = 0;
        for (let uO = 0; uO < MO; uO++) {
          const kO = 3 * Math.floor(uO * DO / MO);
          for (let DO = 0; DO < 2; DO++) this.setPoint(IO++, OO[kO] + Math.random() - TO, OO[kO + 1] + 1 - SO, OO[kO + 2] + Math.random() - HO, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(DT, {
          pos: [TO, SO, HO]
        }), this.sparkles.emitPoints([TO, SO, HO], this.points, IO)
      }
      dispose() {
        var OO;
        for (const DO of this.chips.values()) DO.stop();
        this.chips.clear(), null === (OO = this.sparkles) || void 0 === OO || OO.stop(), this.sparkles = null
      }
      setPoint(OO, DO, MO, TO, SO) {
        const HO = 4 * OO;
        this.points[HO] = DO, this.points[HO + 1] = MO, this.points[HO + 2] = TO, this.points[HO + 3] = SO
      }
    }
    const TT = "SpecialAction1",
      ST = "KeyY",
      HT = "KeyX";

    function IT(OO) {
      let {
        placement: DO
      } = OO;
      const MO = (0, kO.g)(vD, DO.getView()),
        {
          t: TO
        } = (0, QO.E)(),
        {
          isTouchScreen: SO
        } = (0, uO.n)(["isTouchScreen"]),
        IO = (0, HO.useContext)(KO),
        LO = null !== MO,
        EO = LO && !MO.blocked && !MO.waiting;
      if ((0, wO.d)((OO => LO && !OO.repeat && !(0, CO.isTypingInInput)() && !(0, zO.v)() && !SO), (OO => {
          const MO = function(OO, DO, MO) {
            if (OO === HT) return DO.stop;
            if (OO === ST) return MO ? DO.build : kT;
            return aO.w[TT].includes(OO) ? DO.rotate : null
          }(OO.code, DO, EO);
          null !== MO && (OO.stopPropagation(), MO())
        })), !LO) return null;
      let xO = SO ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return MO.blocked ? xO = "plotsGame:placementOffPlot" : MO.toClear > 0 ? xO = "plotsGame:placementClear" : "placeSpot" !== IO.hint && "placeBuild" !== IO.hint || (xO = null), (0, NO.jsx)(PO.h, {
        placement: "bottom",
        children: (0, NO.jsxs)("div", {
          ref: IO.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, NO.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: TO(jO(MO.id).displayName.translationKey)
          }), null !== xO && (0, NO.jsx)("div", {
            className: gO()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: MO.refusals > 0
            }),
            children: TO(xO)
          }, MO.refusals), (0, NO.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, NO.jsxs)(gM.f, {
              onClick: DO.rotate,
              children: [(0, NO.jsx)(uT, {
                noaAction: TT
              }), TO("plotsGame:placementRotate")]
            }), (0, NO.jsxs)(gM.R, {
              onClick: DO.stop,
              children: [(0, NO.jsx)(uT, {
                keyCode: HT
              }), TO("general:cancel")]
            }), (0, NO.jsx)("span", {
              ref: IO.buildRef,
              className: gO()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === IO.hint && EO && SO
              }),
              children: (0, NO.jsxs)(gM.m, {
                disabled: !EO,
                onClick: DO.build,
                children: [(0, NO.jsx)(uT, {
                  keyCode: ST
                }), TO("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function uT(OO) {
      return (0, NO.jsx)(pO.c, {
        className: "PlotsPlacementKey",
        ...OO
      })
    }

    function kT() {}
    var aT = MO(4189),
      QT = MO(42099),
      LT = MO(2654),
      gT = MO(1548);
    const zT = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function ET(OO) {
      let {
        hud: DO
      } = OO;
      const MO = (0, kO.g)(DD, DO.getPlot()),
        [TO, SO] = (0, HO.useState)(null),
        IO = (0, QT.B)(TO);
      if ("none" === MO[0]) return null;
      const [, uO, aO, QO, LO, zO] = MO;
      return (0, NO.jsx)("div", {
        className: gO()("PlotsPlotBannerContainer", {
          Below: IO
        }),
        children: (0, NO.jsx)(PT, {
          plotX: uO,
          plotZ: aO,
          ownerName: QO,
          ownerId: LO,
          relation: zO,
          plaqueRef: SO
        }, `${uO},${aO}`)
      })
    }

    function PT(OO) {
      var DO, MO;
      let {
        plotX: TO,
        plotZ: SO,
        ownerName: HO,
        ownerId: IO,
        relation: uO,
        plaqueRef: kO
      } = OO;
      const {
        t: aO
      } = (0, QO.E)(), LO = (0, LT.i)("hiddenPlayerNames"), zO = (0, LT.i)("players"), EO = null === IO ? null : null !== (DO = null === (MO = zO.byId[IO]) || void 0 === MO ? void 0 : MO.cosmetics) && void 0 !== DO ? DO : null, PO = aO("plotsGame:plotBannerCoords", {
        x: TO,
        z: SO
      }), XO = "own" === uO || null !== HO;
      return (0, NO.jsxs)("div", {
        ref: kO,
        className: gO()("PlotsPlotBanner", {
          Own: "own" === uO,
          Shared: "shared" === uO
        }),
        role: "status",
        children: [(0, NO.jsxs)("span", {
          className: gO()("PlotsPlotBannerSeal", {
            Face: null !== EO
          }),
          children: [null !== EO && (0, NO.jsx)(aT.e, {
            cosmetics: EO
          }), null === EO && (0, NO.jsx)(xO.b, {
            name: zT[uO]
          })]
        }), (0, NO.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, NO.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === uO && aO("plotsGame:plotBannerYours"), "own" !== uO && null !== HO && aO("plotsGame:plotBannerOwner", {
              name: (0, gT.h)(HO, LO)
            }), !XO && PO]
          }), XO && (0, NO.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [PO, "shared" === uO && (0, NO.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: aO("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const xT = function(OO, DO, MO, TO) {
      let {
        localPlayerId: SO
      } = TO;
      const uO = new SD;
      let kO = null,
        aO = null,
        QO = null,
        LO = null,
        gO = null,
        zO = null;
      const EO = [];
      return {
        onCreate: OO => {
          kO = new MT(OO, SO);
          const DO = new OD;
          aO = new vM(OO, SO, kO, DO), QO = new bD(OO, SO), LO = new fO(OO, QO), gO = new LM(OO, SO, aO.nextCell), zO = new bM(OO), EO.push((0, IO.P)((0, HO.createElement)(kM, {
            hud: uO,
            guide: gO,
            tracker: DO,
            placement: QO
          }, (0, HO.createElement)(ET, {
            hud: uO
          }), (0, HO.createElement)(dO, {
            journal: LO
          }), (0, HO.createElement)(TM, {
            placement: QO
          }), (0, HO.createElement)(IT, {
            placement: QO
          })), {
            content: (0, HO.createElement)(NM, {
              journal: LO,
              hud: uO,
              guide: gO
            })
          }))
        },
        fL: () => {
          zO.fL(), aO.fL(), QO.fL(), LO.fL()
        },
        onPlayerAttemptAltAction: (OO, DO, MO, TO, SO, HO) => {
          if (null !== HO) return void aO.holdPressOnEntity();
          const IO = void 0 === DO ? null : [DO, MO, TO];
          return aO.attemptAltAction(IO)
        },
        onPlayerClickUp: () => {
          aO.endPress()
        },
        onAfterRender: (OO, DO) => {
          QO.afterRender(DO), aO.afterRender(DO), gO.afterRender(DO)
        },
        onClose: () => {
          for (const OO of EO) OO();
          kO.dispose(), aO.dispose(), QO.dispose(), kO = null, aO = null, QO = null, LO = null, gO = null, zO = null
        },
        onReceivedMessageFromServer: (OO, DO) => {
          if ("plotsPlot" === OO) uO.receivePlot(DO);
          else if ("plotsBlueprint" === OO) {
            const OO = DO;
            aO.iL(OO), QO.iL(OO)
          } else "plotsJournal" === OO ? LO.iL(DO) : "plotsJournalOpen" === OO ? LO.openFromServer(DO) : "plotsPreviewEnd" === OO ? QO.endFromServer() : "plotsGuide" === OO ? uO.receiveGuide(DO) : "plotsGuideDone" === OO && uO.receiveGuideDone()
        }
      }
    }
  },
  66430: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => TO,
      d: () => HO
    });
    const TO = 1 / .6,
      SO = {
        kind: "smokePuff"
      };
    class HO {
      constructor(OO, DO, MO) {
        this.style = OO, this.capacity = DO, this.half = MO, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(OO, DO, MO) {
        var TO;
        let SO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (MO === this.lastFrame) return !1;
        if (this.lastFrame = MO, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const HO = null !== (TO = this.particles) && void 0 !== TO ? TO : this.make(OO, DO, MO);
        return HO && (HO.moveTo(DO, this.half), HO.emit(SO)), !0
      }
      make(OO, DO, MO) {
        if (MO - this.failedFrame < this.retryFrames && MO >= this.failedFrame) return null;
        const HO = OO.createParticles(function(OO, DO) {
          var MO;
          const [
            [HO, IO, uO],
            [kO, aO, QO]
          ] = OO.colours, [LO, gO] = "number" === typeof OO.alpha ? [OO.alpha, OO.alpha] : OO.alpha, zO = {
            minColor: [HO, IO, uO, LO],
            maxColor: [kO, aO, QO, gO]
          }, EO = [{
            timeFraction: 0,
            ...zO
          }];
          return OO.hold && EO.push({
            timeFraction: OO.hold,
            ...zO
          }), EO.push({
            timeFraction: 1,
            minColor: [HO, IO, uO, 0],
            maxColor: [kO, aO, QO, 0]
          }), {
            texture: null !== (MO = OO.texture) && void 0 !== MO ? MO : OO.soft ? SO : "square_particle",
            capacity: DO,
            minLifeTime: OO.life[0] / TO,
            maxLifeTime: OO.life[1] / TO,
            minEmitPower: OO.power[0] * TO,
            maxEmitPower: OO.power[1] * TO,
            minSize: OO.size[0],
            maxSize: OO.size[1],
            emitRate: 0,
            gravity: [0, OO.lift * TO * TO, 0],
            dir1: [-OO.spread, 1, -OO.spread],
            dir2: [OO.spread, 1, OO.spread],
            colorGradients: EO,
            blendMode: OO.blendMode
          }
        }(this.style, this.capacity), {
          pos: DO,
          half: this.half
        });
        return HO.isLive() ? (this.retryFrames = 0, this.particles = HO, HO) : (HO.dispose(), this.failedFrame = MO, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  42550: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      h: () => uO,
      i: () => kO
    });
    const TO = new Map,
      SO = [];

    function HO() {
      for (const OO of SO) OO()
    }

    function IO(OO) {
      var DO;
      return TO.set(OO, (null !== (DO = TO.get(OO)) && void 0 !== DO ? DO : 0) + 1), HO(), () => {
        const DO = TO.get(OO) - 1;
        0 === DO ? TO.delete(OO) : TO.set(OO, DO), HO()
      }
    }

    function uO() {
      return [...TO.keys()]
    }

    function kO(OO) {
      SO.push(OO)
    }
  },
  38696: (OO, DO, MO) => {
    MO.d(DO, {
      D: () => lO,
      H: () => dO,
      L: () => fO,
      P: () => qO,
      c: () => kO,
      e: () => eO,
      g: () => uO,
      h: () => WO,
      l: () => RO,
      p: () => KO,
      t: () => YO,
      u: () => iO,
      w: () => AO,
      z: () => NO
    });
    var TO = MO(27);
    const SO = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      HO = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      IO = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      uO = HO.filter((OO => "docsButton" !== OO)),
      kO = IO.filter((OO => "aiHelperButton" !== OO)),
      aO = "codeEditorTutorials",
      QO = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      LO = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let gO = null,
      zO = null;
    const EO = new Set,
      PO = new Set;
    let xO = null;
    const XO = new Set,
      pO = new Set;

    function wO() {
      pO.forEach((OO => {
        OO()
      }))
    }

    function CO() {
      if (!gO) {
        const OO = TO.g.getItem(aO);
        gO = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof OO && null !== OO ? OO : {}
        }
      }
      return gO
    }

    function ZO(OO) {
      const DO = CO();
      DO[OO] || (gO = {
        ...DO,
        [OO]: !0
      }, TO.g.setItem(aO, gO))
    }

    function KO(OO) {
      return "docsOverview" === OO ? HO : "aiHelperOverview" === OO ? IO : zO ? SO[zO] : []
    }

    function UO(OO) {
      return ("worldCodeButton" !== OO || !CO().worldCodeIntroShown) && !XO.has(OO)
    }

    function sO(OO) {
      var DO;
      return (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO ? xO.stepsDone : EO
    }

    function AO(OO, DO) {
      if (! function(OO) {
          return xO ? xO.name === OO : "welcome" === OO
        }(OO) || !UO(DO) || sO(OO).has(DO)) return !1;
      if (xO) return !0;
      const MO = QO[DO];
      return MO ? !CO()[MO] || PO.has(DO) : !CO()[LO[OO]]
    }

    function RO(OO) {
      var DO;
      return null !== (DO = KO(OO).find((DO => AO(OO, DO)))) && void 0 !== DO ? DO : null
    }

    function jO(OO) {
      var DO;
      ZO(LO[OO]), (null === (DO = xO) || void 0 === DO ? void 0 : DO.name) === OO && (xO = null)
    }

    function eO(OO) {
      const DO = (xO ? [xO.name] : ["welcome", "docsOverview"]).find((DO => RO(DO) === OO));
      if (!DO) return;
      sO(DO).add(OO);
      const MO = QO[OO];
      MO && (ZO(MO), xO || PO.add(OO)), null === RO(DO) && jO(DO), wO()
    }

    function yO(OO, DO) {
      const MO = KO(OO),
        TO = sO(OO);
      for (let SO = MO.indexOf(DO) - 1; SO >= 0; SO--)
        if (TO.has(MO[SO]) && UO(MO[SO])) return MO[SO];
      return null
    }

    function iO(OO, DO) {
      return null !== yO(OO, DO)
    }

    function YO(OO, DO) {
      const MO = yO(OO, DO);
      MO && (sO(OO).delete(MO), wO())
    }

    function WO(OO) {
      jO(OO), "welcome" === OO && KO("welcome").forEach((OO => {
        const DO = QO[OO];
        DO && ZO(DO)
      })), wO()
    }

    function fO(OO) {
      xO = {
        name: OO,
        stepsDone: new Set
      }, wO()
    }

    function NO() {
      (xO || 0 !== EO.size || 0 !== PO.size) && (xO = null, EO.clear(), PO.clear(), wO())
    }

    function lO(OO, DO) {
      const MO = DO ? OO : zO === OO ? null : zO;
      MO !== zO && (zO = MO, wO())
    }

    function dO(OO, DO) {
      XO.has(OO) === DO && (DO ? XO.delete(OO) : XO.add(OO), wO())
    }

    function qO(OO) {
      return pO.add(OO), () => {
        pO.delete(OO)
      }
    }
  },
  66974: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => IO,
      d: () => LO
    });
    var TO = MO(9579),
      SO = MO(9606),
      HO = MO(9620);
    const IO = [0, 0, 0, 1, 1, 1],
      uO = (0, SO.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      kO = (0, SO.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      aO = (0, SO.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      QO = [0, 1, 2, 3].map((OO => (0, SO.e)((0, SO.p)([
        [3, 2, 0, 5, 7, 3]
      ], OO))));

    function LO(OO) {
      const {
        nP: DO,
        model: MO,
        blockModel: SO,
        meta: LO
      } = TO.j[OO];
      return void 0 !== DO ? DO : "CentreCross" === MO ? uO : null !== SO && void 0 !== SO && SO.startsWith("torch") ? LO.halfblockPlacement === HO.e.side ? QO[LO.rot - 1] : LO.halfblockPlacement === HO.e.top ? aO : kO : IO
    }
  },
  42317: (OO, DO, MO) => {
    function TO(OO, DO) {
      return null === OO || null === DO ? OO === DO : OO[0] === DO[0] && OO[1] === DO[1] && OO[2] === DO[2]
    }

    function SO(OO) {
      return [OO[0] + .5, OO[1] + .5, OO[2] + .5]
    }
    MO.d(DO, {
      c: () => SO,
      e: () => TO
    })
  },
  42369: (OO, DO, MO) => {
    function TO(OO) {
      return OO.includes("Leaf Bed")
    }

    function SO(OO) {
      return / Bed(?: Head)?(?:\||$)/.test(OO) && !TO(OO)
    }

    function HO(OO) {
      return OO.includes(" Strongbed")
    }

    function IO(OO) {
      return TO(OO) || SO(OO) || HO(OO)
    }
    MO.d(DO, {
      b: () => IO,
      d: () => TO,
      e: () => HO,
      i: () => SO
    })
  },
  42365: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => uO
    });
    var TO = MO(42369),
      SO = MO(9579);
    let HO = null;

    function IO() {
      if (null !== HO) return HO;
      const OO = [],
        DO = [],
        MO = [],
        IO = [];
      for (const HO of Object.keys(SO.m))(0, TO.d)(HO) ? OO.push(HO) : (0, TO.i)(HO) && DO.push(HO), (0, TO.e)(HO) && MO.push(HO), (HO.includes(" Bed Head") || HO.includes(" Strongbed Head")) && IO.push(HO);
      return HO = {
        leafBeds: OO,
        woolBeds: DO,
        strongBeds: MO,
        beds: [...OO, ...DO, ...MO],
        bedHeads: IO
      }, HO
    }
    const uO = {
      get leafBeds() {
        return IO().leafBeds
      },
      get woolBeds() {
        return IO().woolBeds
      },
      get strongBeds() {
        return IO().strongBeds
      },
      get beds() {
        return IO().beds
      },
      get bedHeads() {
        return IO().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66901: OO => {
    OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);