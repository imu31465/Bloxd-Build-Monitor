export const id = 29;
export const ids = [29];
export const modules = {
  38212: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => ID,
      d: () => nD,
      f: () => qD,
      j: () => yD
    });
    var kD = FD(1319),
      sD = FD.n(kD),
      UD = FD(66),
      xD = FD(84),
      dD = FD(1763),
      uD = FD(1862),
      pD = FD(1761),
      zD = FD(1536),
      jD = FD(1447),
      tD = FD(38221),
      eD = FD(1349);

    function yD(DD) {
      const [JD, FD] = (0, UD.useState)((() => (0, tD.o)(DD)));
      return (0, UD.useEffect)((() => (FD((0, tD.o)(DD)), (0, tD.M)((() => {
        FD((0, tD.o)(DD))
      })))), [DD]), JD
    }

    function hD(DD, JD) {
      "function" === typeof DD ? DD(JD) : DD && (DD.current = JD)
    }

    function rD(DD) {
      let {
        tutorial: JD,
        step: FD,
        enabled: kD = !0
      } = DD;
      const sD = yD(JD);
      return kD && sD === FD
    }

    function GD(DD, JD) {
      const FD = (0, tD.r)(DD),
        kD = FD.indexOf(JD);
      return !FD.slice(kD + 1).some((JD => (0, tD.A)(DD, JD)))
    }

    function BD(DD, JD, FD, kD) {
      let {
        tutorial: sD,
        step: UD,
        waitForClick: xD = !1,
        onPrevious: dD
      } = DD;
      const uD = JD && (0, tD.w)(sD, UD),
        pD = JD && !GD(sD, UD),
        jD = xD ? kD : FD;
      let eD = null;
      uD ? eD = () => {
        null === dD || void 0 === dD || dD(), (0, tD.u)(sD, UD)
      } : pD && (eD = () => {
        (0, tD.l)(sD)
      }), (0, zD.o)("popup", null !== jD && void 0 !== jD ? jD : FD, eD, JD && null !== jD, null, uD ? void 0 : "controller:menusSkipTutorial")
    }

    function LD(DD) {
      let {
        tutorial: JD,
        step: FD,
        text: kD,
        waitForClick: sD = !1,
        onPrevious: UD
      } = DD;
      const {
        t: xD
      } = (0, jD.I)(), dD = GD(JD, FD);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialStepText",
          children: kD
        }), (0, eD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, tD.w)(JD, FD) && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              null === UD || void 0 === UD || UD(), (0, tD.u)(JD, FD)
            },
            children: xD("tutorial:back")
          }), !sD && (0, eD.jsx)(uD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.e)(FD)
            },
            padDefaultFocus: !0,
            children: xD(dD ? "tutorial:done" : "tutorial:next")
          }), !dD && (0, eD.jsx)(uD.l, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, tD.l)(JD)
            },
            children: xD("tutorial:skip")
          })]
        })]
      })
    }
    const SD = 6;

    function fD(DD) {
      let {
        rect: JD,
        margin: FD
      } = DD;
      const kD = Math.max(0, JD.top - FD),
        sD = JD.bottom + FD,
        UD = Math.max(0, JD.left - FD),
        xD = JD.right + FD;
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: sD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: 0,
            width: UD,
            height: sD - kD
          }
        }), (0, eD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: kD,
            left: xD,
            right: 0,
            height: sD - kD
          }
        })]
      })
    }

    function nD(DD) {
      let {
        target: JD,
        placement: FD,
        boxRef: kD,
        className: uD,
        spotlight: zD = !0,
        spotlightMargin: jD = SD,
        children: tD
      } = DD;
      const {
        getArrowProps: yD,
        getTooltipProps: hD,
        setTooltipRef: rD,
        setTriggerRef: GD,
        update: BD
      } = (0, dD.d)({
        placement: FD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, jD]
      });
      (0, UD.useLayoutEffect)((() => {
        GD(JD)
      }), [JD, GD]);
      const LD = function(DD, JD) {
        const [FD, kD] = (0, UD.useState)(null);
        return (0, UD.useEffect)((() => {
          if (!JD || !DD) return void kD(null);
          let FD = 0,
            sD = null;
          const UD = () => {
            const JD = DD.getBoundingClientRect();
            sD && JD.left === sD.left && JD.top === sD.top && JD.width === sD.width && JD.height === sD.height || (sD = JD, kD(JD)), FD = requestAnimationFrame(UD)
          };
          return UD(), () => {
            cancelAnimationFrame(FD)
          }
        }), [DD, JD]), FD
      }(JD, zD);
      (0, UD.useEffect)((() => {
        null === BD || void 0 === BD || BD()
      }), [LD, BD]), (0, UD.useEffect)((() => {
        if (zD || !JD || !BD) return;
        const DD = new ResizeObserver((() => {
          BD()
        }));
        return DD.observe(JD), JD.parentElement && DD.observe(JD.parentElement), () => {
          DD.disconnect()
        }
      }), [JD, zD, BD]), (0, UD.useEffect)((() => {
        zD && (null === JD || void 0 === JD || JD.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [JD, zD]);
      const nD = (0, UD.useCallback)((DD => {
        rD(DD), kD && (kD.current = DD)
      }), [rD, kD]);
      return (0, xD.createPortal)((0, eD.jsxs)(eD.Fragment, {
        children: [LD && (0, eD.jsx)(fD, {
          rect: LD,
          margin: jD
        }), (0, eD.jsxs)("div", {
          ref: nD,
          ...hD({
            className: sD()("tooltip-container SmallTextLight TutorialStep", uD)
          }),
          children: [tD, (0, eD.jsx)("div", {
            ...yD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, pD.k)())
    }
    const qD = (0, UD.forwardRef)((function(DD, JD) {
      let {
        placement: FD = "right",
        children: kD,
        ...sD
      } = DD;
      const xD = rD(sD),
        dD = (0, UD.useRef)(null),
        uD = (0, UD.useRef)(null);
      BD(sD, xD, dD, uD);
      const [pD, zD] = (0, UD.useState)(null), jD = kD.ref, tD = (0, UD.useCallback)((DD => {
        uD.current = DD, zD(DD), hD(JD, DD), hD(jD, DD)
      }), [JD, jD]);
      return (0, eD.jsxs)(eD.Fragment, {
        children: [(0, UD.cloneElement)(kD, {
          ref: tD
        }), xD && (0, eD.jsx)(nD, {
          target: pD,
          placement: FD,
          boxRef: dD,
          children: (0, eD.jsx)(LD, {
            ...sD
          })
        })]
      })
    }));

    function ID(DD) {
      const JD = rD(DD),
        FD = (0, UD.useRef)(null);
      return BD(DD, JD, FD, null), JD ? (0, xD.createPortal)((0, eD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, eD.jsx)("div", {
          ref: FD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, eD.jsx)(LD, {
            ...DD
          })
        })
      }), (0, pD.k)()) : null
    }
  },
  66824: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => dD,
      g: () => uD,
      h: () => xD,
      i: () => pD,
      k: () => zD
    });
    var kD = FD(66833),
      sD = FD(66286);
    const UD = .35,
      xD = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      dD = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      uD = [.95, .2, .15];
    class pD {
      constructor() {
        this.groups = []
      }
      add(DD, JD, FD, sD, UD) {
        let xD = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : kD.d;
        for (const kD of this.groups)
          if (tD(kD, sD, UD)) return kD.cells.push(DD, JD, FD), void kD.boxes.push(xD);
        this.groups.push({
          rgb: sD,
          look: UD,
          cells: [DD, JD, FD],
          boxes: [xD]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class zD {
      constructor(DD) {
        this.api = DD, this.shown = []
      }
      show(DD) {
        const JD = [];
        for (const FD of DD) {
          const DD = this.shown.findIndex((DD => {
            let {
              group: JD
            } = DD;
            return tD(JD, FD.rgb, FD.look) && eD(JD, FD)
          })); - 1 === DD ? JD.push(this.build(FD)) : (JD.push(this.shown[DD]), this.shown.splice(DD, 1))
        }
        this.dispose(), this.shown = JD
      }
      dispose() {
        for (const {
            meshes: DD
          }
          of this.shown)
          for (const JD of DD) this.api.disposeGameMesh(JD);
        this.shown = []
      }
      build(DD) {
        const {
          rgb: JD,
          look: FD,
          boxes: kD
        } = DD, xD = [JD[0] + (1 - JD[0]) * UD, JD[1] + (1 - JD[1]) * UD, JD[2] + (1 - JD[2]) * UD], dD = [this.buildMesh(DD.cells, JD, FD.alpha, ((DD, JD, sD, UD) => {
          jD(DD, JD, sD, kD[UD], FD.size, !1)
        })), this.buildMesh(DD.cells, xD, FD.alpha, ((DD, JD, sD, UD) => {
          jD(DD, JD, sD, kD[UD], FD.size, !0)
        }))];
        return FD.crossed && dD.push(this.buildMesh(DD.cells, JD, .9, ((DD, JD, kD) => {
          (0, sD.o)(DD, JD, kD, FD.size + .01, .12)
        }))), {
          group: DD,
          meshes: dD
        }
      }
      buildMesh(DD, JD, FD, kD) {
        const sD = [DD[0], DD[1], DD[2]],
          UD = [],
          xD = [];
        for (let dD = 0; dD < DD.length; dD += 3) kD(UD, xD, [DD[dD] - sD[0] + .5, DD[dD + 1] - sD[1] + .5, DD[dD + 2] - sD[2] + .5], dD / 3);
        return this.api.createGameMesh({
          positions: UD,
          indices: xD
        }, {
          rgb: [JD[0], JD[1], JD[2]],
          alpha: FD
        }, sD)
      }
    }

    function jD(DD, JD, FD, kD, UD, xD) {
      for (let dD = 0; dD < kD.length; dD += 6) {
        const uD = [0, 0, 0],
          pD = [0, 0, 0];
        for (let DD = 0; DD < 3; DD++) uD[DD] = FD[DD] + ((kD[dD + DD] + kD[dD + DD + 3]) / 2 - .5) * UD, pD[DD] = (kD[dD + DD + 3] - kD[dD + DD]) * UD;
        (0, sD.h)(DD, JD, uD, pD, xD)
      }
    }

    function tD(DD, JD, FD) {
      return DD.rgb[0] === JD[0] && DD.rgb[1] === JD[1] && DD.rgb[2] === JD[2] && DD.look === FD
    }

    function eD(DD, JD) {
      if (DD.cells.length !== JD.cells.length) return !1;
      for (let FD = 0; FD < DD.cells.length; FD++)
        if (DD.cells[FD] !== JD.cells[FD]) return !1;
      return DD.boxes.every(((DD, FD) => DD === JD.boxes[FD]))
    }
  },
  66836: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => rk
    });
    const kD = [0, 90, 180, 270],
      sD = "plotsBlueprintRequest";
    var UD = FD(66),
      xD = FD(4181),
      dD = FD(18),
      uD = FD(1855),
      pD = FD(2686),
      zD = FD(1447),
      jD = FD(1319),
      tD = FD.n(jD),
      eD = FD(2088),
      yD = FD(42584),
      hD = FD(42121),
      rD = FD(1788),
      GD = FD(2822),
      BD = FD(2679),
      LD = FD(6155),
      SD = FD(2481);

    function fD() {}
    const nD = (0, UD.createContext)({
      hint: null,
      journalRef: fD,
      placementCardRef: fD,
      buildRef: fD
    });
    var qD = FD(22);
    const ID = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      cD = {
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
      CD = ["small", "medium", "large"].flatMap((DD => ID.flat().filter((JD => cD[JD].tier === DD))));

    function ZD(DD) {
      return cD[DD]
    }
    const VD = new Map(ID.flatMap((DD => DD.slice(1).map(((JD, FD) => [JD, DD[FD]])))));

    function bD(DD) {
      var JD;
      return null !== (JD = VD.get(DD)) && void 0 !== JD ? JD : null
    }
    const TD = {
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

    function iD(DD, JD) {
      const FD = new Set(DD),
        kD = function(DD) {
          const JD = new Set(DD);
          return new Set(CD.filter((DD => {
            const FD = bD(DD);
            return null === FD || JD.has(FD)
          })))
        }(FD);
      return CD.map((DD => {
        const sD = DD === JD;
        if (FD.has(DD)) return {
          id: DD,
          active: sD,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const UD = TD[DD],
          xD = void 0 === UD || UD.firstBuild && FD.size > 0 ? null : UD.key;
        return kD.has(DD) ? {
          id: DD,
          active: sD,
          note: xD,
          state: "open",
          unlockedBy: null
        } : {
          id: DD,
          active: sD,
          note: xD,
          state: "locked",
          unlockedBy: bD(DD)
        }
      }))
    }
    const mD = "plotsJournalChanged";
    class KD {
      constructor(DD, JD) {
        this.api = DD, this.placement = JD, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.Bj(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = DD => {
          this.placement.start(DD), (0, xD.k)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(sD, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      mj(DD) {
        let [, JD, FD] = DD;
        this.pages = iD(JD, FD), qD.h.zj(mD, this.pages, !0)
      }
      openFromServer(DD) {
        let [, JD] = DD;
        this.openRequested = JD, this.Yj()
      }
      Yj() {
        const DD = this.openRequested;
        null === DD || dD.e.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, eD.t)() || (0, SD.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = DD, (0, xD.B)()))
      }
      Bj(DD) {
        this.reported.has(DD) || (this.reported.add(DD), this.api.sendMessageToServer(sD, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: DD
        }))
      }
    }
    var ED = FD(1349);
    const YD = "KeyJ";

    function MD(DD) {
      let {
        journal: JD
      } = DD;
      const FD = (0, uD.i)(mD, JD.getPages()),
        {
          isTouchScreen: kD
        } = (0, dD.p)(["isTouchScreen"]),
        {
          t: sD
        } = (0, zD.I)(),
        pD = (0, UD.useContext)(nD),
        jD = null !== FD;
      return (0, UD.useEffect)((() => jD ? (0, yD.e)(YD) : void 0), [jD]), (0, LD.c)((DD => jD && DD.code === YD && !DD.repeat && !(0, SD.isTypingInInput)()), (DD => {
        (0, eD.cb)(DD, !0, xD.B)
      })), null === FD ? null : (0, ED.jsx)(hD.c, {
        placement: "topRight",
        children: (0, ED.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, ED.jsxs)("button", {
            ref: pD.journalRef,
            type: "button",
            className: tD()("PlotsJournalButton SmallTextBold", {
              Touch: kD
            }),
            onClick: xD.B,
            children: [(0, ED.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, ED.jsx)(GD.c, {
                itemName: "Book",
                amount: 0
              })
            }), sD("plotsGame:journalButton"), !kD && (0, ED.jsx)(BD.c, {
              className: "PlotsJournalButtonKey",
              keyCode: YD
            }), "openJournal" === pD.hint && (0, ED.jsx)(rD.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var ND = FD(12684);
    const aD = [0, 90, 180, 270],
      RD = /^(meta\|rot\d)\|([lrud]+)$/,
      HD = "nesw",
      oD = /^meta\|([nesw]*)\|?(Stacked)?$/,
      gD = function(DD) {
        const JD = new WeakMap;
        return (FD, kD) => {
          let sD = JD.get(FD);
          return void 0 === sD && (sD = DD(FD, kD), JD.set(FD, sD)), sD
        }
      }((DD => new vD(DD)));
    class vD {
      constructor(DD) {
        this.blockMetadata = DD, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const JD = new Set(Object.keys(DD).map((JD => DD[JD].id)));
        JD.add(0), this.maxBlockId = Math.max(...JD)
      }
      static
      for (DD) {
        return gD(DD)
      }
      getBlockIdMapping(DD, JD) {
        const FD = this.getBlockIdMappingKey(DD, JD);
        let kD = this.blockIdMappings.get(FD);
        return void 0 === kD && aD.includes(DD) && (kD = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, DD, JD), this.blockIdMappings.set(FD, kD)), kD
      }
      turnBlockId(DD, JD, FD) {
        return this.mapBlockId(this.blockMetadata[DD], JD, this.getRotationMapping(JD, FD), FD)
      }
      getBlockIdMappingKey(DD, JD) {
        return `r${DD}|m${Number(JD)}`
      }
      createBlockIdMapping(DD, JD, FD, kD) {
        const sD = new Uint16Array(JD + 1),
          UD = this.getRotationMapping(FD, kD);
        for (const xD in DD) {
          const JD = DD[xD];
          sD[JD.id] = this.mapBlockId(JD, FD, UD, kD)
        }
        return sD
      }
      getRotationMapping(DD, JD) {
        const FD = Math.round(DD / 90),
          kD = new Uint8Array(4);
        for (let sD = 0; sD < 4; sD++) kD[sD] = (4 + sD - FD) % 4;
        if (JD) {
          let DD = kD[0];
          kD[0] = kD[1], kD[1] = DD, DD = kD[2], kD[2] = kD[3], kD[3] = DD
        }
        return kD
      }
      mapBlockId(DD, JD, FD, kD) {
        var sD;
        const {
          blockMetadata: UD
        } = this, xD = Math.round(JD / 90), {
          id: dD,
          meta: uD
        } = DD, {
          rot: pD,
          rootName: zD,
          metaStr: jD
        } = uD;
        let tD;
        const [, eD, yD] = null !== (sD = oD.exec(jD)) && void 0 !== sD ? sD : [];
        if (void 0 !== eD) {
          var hD, rD;
          tD = null !== (hD = null === (rD = UD[`${zD}|meta|${[HD.split("").filter(((DD,JD)=>eD.split("").some((DD=>{const FD=HD.indexOf(DD);return((kD?3-FD:FD)+xD)%4===JD})))).join(""),yD].filter(Boolean).join("|")}`]) || void 0 === rD ? void 0 : rD.id) && void 0 !== hD ? hD : dD
        } else if (null === pD) tD = dD;
        else {
          var GD, BD, LD;
          const DD = FD[pD - 1] + 1;
          let JD = jD.replace(`rot${pD}`, `rot${DD}`);
          kD && uD.stairsCorner && (JD = JD.replace(/(Left|Right)$/, (DD => "Left" === DD ? "Right" : "Left"))), kD && "Chest" === zD && (JD = JD.replace(/\|(left|right)$/, ((DD, JD) => "left" === JD ? "|right" : "|left"))), kD && "door" === (null === (GD = UD[zD]) || void 0 === GD ? void 0 : GD.model) && (JD = JD.endsWith("|right") ? JD.slice(0, -6) : `${JD}|right`);
          const sD = RD.exec(JD);
          if (kD && null !== sD) {
            const DD = "lrud".split("").filter((DD => sD[2].includes("l" === DD ? "r" : "r" === DD ? "l" : DD)));
            JD = `${sD[1]}|${DD.join("")}`
          }
          const xD = `${zD}|${JD}`;
          if (tD = null !== (BD = null === (LD = UD[xD]) || void 0 === LD ? void 0 : LD.id) && void 0 !== BD ? BD : null, null === tD) {
            const DD = UD[zD];
            tD = DD.rootMetaDesc === xD ? DD.id : dD
          }
        }
        return tD
      }
    }

    function PD(DD, JD, FD) {
      let {
        xRotationMappedOrigin: kD,
        shouldSwapXZ: sD
      } = FD;
      const UD = sD ? JD : DD;
      return null === kD ? UD : kD - UD
    }

    function lD(DD, JD, FD) {
      let {
        zRotationMappedOrigin: kD,
        shouldSwapXZ: sD
      } = FD;
      const UD = sD ? DD : JD;
      return null === kD ? UD : kD - UD
    }
    const OD = {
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
      QD = new Map;

    function XD(DD, JD) {
      const FD = `${DD}|${JD}`;
      let kD = QD.get(FD);
      if (void 0 === kD) {
        const {
          size: sD,
          palette: UD,
          layers: xD
        } = OD[DD], dD = 90 === JD || 270 === JD, [uD, pD] = dD ? [sD[2], sD[0]] : [sD[0], sD[2]], zD = function(DD, JD, FD) {
          let kD = null,
            sD = null,
            UD = !1;
          switch (DD) {
            case 0:
              break;
            case 90:
              kD = JD - 1, UD = !0;
              break;
            case 180:
              kD = JD - 1, sD = FD - 1;
              break;
            case 270:
              sD = FD - 1, UD = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${DD}`)
          }
          return {
            xRotationMappedOrigin: kD,
            zRotationMappedOrigin: sD,
            shouldSwapXZ: UD
          }
        }(JD, uD, pD), jD = vD.for(ND.h), tD = UD.map((DD => (0, ND.e)(jD.turnBlockId((0, ND.i)(DD), JD, !1)))), eD = [];
        xD.forEach(((DD, JD) => {
          DD.split(" ").forEach(((DD, FD) => {
            for (let kD = 0; kD < DD.length; kD++)
              if ("." !== DD[kD]) {
                const sD = [PD(kD, FD, zD), JD, lD(kD, FD, zD)];
                eD.push({
                  offset: sD,
                  block: tD[DD.charCodeAt(kD) - "a".charCodeAt(0)]
                })
              }
          }))
        })), kD = {
          size: [uD, sD[1], pD],
          cells: eD
        }, QD.set(FD, kD)
      }
      return kD
    }
    const wD = "plotsBuildProgressChanged",
      WD = new Map;

    function AD(DD, JD, FD) {
      let kD = 0,
        sD = 0;
      return function(DD) {
        let JD = WD.get(DD);
        if (void 0 === JD) {
          const kD = [];
          for (const {
              offset: JD
            }
            of XD(DD, 0).cells) {
            var FD;
            kD[JD[1]] = (null !== (FD = kD[JD[1]]) && void 0 !== FD ? FD : 0) + 1
          }
          JD = kD, WD.set(DD, JD)
        }
        return JD
      }(DD).forEach(((DD, FD) => {
        kD += DD, FD > JD && (sD += DD)
      })), {
        id: DD,
        filled: kD - sD - FD,
        total: kD
      }
    }
    class DJ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(DD) {
        this.shown = DD, this.topOpen = 0, null === DD && this.zj(null)
      }
      update(DD, JD, FD) {
        const kD = this.shown;
        null !== kD && (DD >= JD && (this.topOpen = FD), this.zj(AD(kD.id, JD - kD.y, DD >= JD ? FD : this.topOpen + FD)))
      }
      zj(DD) {
        const JD = this.progress;
        (null === DD || void 0 === DD ? void 0 : DD.id) === (null === JD || void 0 === JD ? void 0 : JD.id) && (null === DD || void 0 === DD ? void 0 : DD.filled) === (null === JD || void 0 === JD ? void 0 : JD.filled) && (null === DD || void 0 === DD ? void 0 : DD.total) === (null === JD || void 0 === JD ? void 0 : JD.total) || (this.progress = DD, qD.h.zj(wD, DD, !0))
      }
    }
    const JJ = "plotsPlotChanged",
      FJ = "plotsGuideChanged",
      kJ = "plotsGuideDone";
    class sJ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(DD) {
        this.plot = DD, qD.h.zj(JJ, DD, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(DD) {
        this.guide = DD, qD.h.zj(FJ, DD, !0)
      }
      receiveGuideDone() {
        qD.h.zj(kJ, void 0, !0)
      }
    }
    var UJ = FD(1536),
      xJ = FD(66759),
      dJ = FD(38212),
      uJ = FD(1896);

    function pJ(DD) {
      let {
        onSkip: JD,
        className: FD
      } = DD;
      const {
        t: kD
      } = (0, zD.I)();
      return (0, ED.jsx)("button", {
        type: "button",
        className: tD()("PlotsGuideSkipButton", FD),
        ...(0, uJ.g)(JD, "pointerup"),
        children: kD("tutorial:skip")
      })
    }

    function zJ(DD) {
      let {
        target: JD,
        placement: FD,
        spotlight: kD = null,
        children: sD
      } = DD;
      const {
        t: xD
      } = (0, zD.I)(), dD = (0, UD.useRef)(JD);
      return dD.current = JD, (0, UJ.o)("popup", dD, null === kD ? null : kD.onSkip, null !== kD, null, "controller:menusSkipTutorial"), (0, ED.jsxs)(dJ.d, {
        target: JD,
        placement: FD,
        className: tD()("PlotsGuideBubble", {
          Passive: null === kD
        }),
        spotlight: null !== kD,
        spotlightMargin: 30,
        children: [(0, ED.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, ED.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: xJ,
            alt: "",
            draggable: !1
          }), (0, ED.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: xD("plotsGame:maverickName")
          }), null !== kD && (0, ED.jsx)(pJ, {
            onSkip: kD.onSkip
          })]
        }), (0, ED.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: sD
        })]
      })
    }

    function jJ(DD) {
      let {
        className: JD,
        icon: FD,
        title: kD,
        children: sD
      } = DD;
      return (0, ED.jsxs)("div", {
        className: tD()("PlotsCard", JD),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, ED.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, ED.jsx)(rD.e, {
            name: FD
          })
        }), (0, ED.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, ED.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: kD
          }), sD]
        })]
      })
    }

    function tJ(DD) {
      let {
        progress: JD,
        goal: FD
      } = DD;
      const kD = Math.min(JD, FD);
      return (0, ED.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, ED.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": FD,
          "aria-valuenow": kD,
          children: (0, ED.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${kD/FD})`
            }
          })
        }), (0, ED.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [kD, "/", FD]
        })]
      })
    }

    function eJ(DD) {
      let {
        progress: JD,
        guide: FD
      } = DD;
      const {
        t: kD
      } = (0, zD.I)(), {
        isTouchScreen: sD
      } = (0, dD.p)(["isTouchScreen"]), UD = JD.filled < 5;
      return (0, ED.jsxs)(ED.Fragment, {
        children: [(UD || JD.total - JD.filled <= 5) && (0, ED.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, ED.jsx)("div", {
            ref: FD.bindHand,
            className: "PlotsGuideHand",
            children: (0, ED.jsx)(rD.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, ED.jsx)(hD.c, {
          placement: "bottom",
          children: (0, ED.jsxs)(jJ, {
            icon: "hammer",
            title: kD(ZD(JD.id).displayName.translationKey),
            children: [UD && (0, ED.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: sD ? kD("plotsGame:guideBuildTouch") : yJ(kD)
            }), (0, ED.jsx)(tJ, {
              progress: JD.filled,
              goal: JD.total
            })]
          })
        })]
      })
    }

    function yJ(DD) {
      const JD = pD.t["alt-fire"][0];
      return "Mouse3" === JD ? DD("plotsGame:guideBuildRightClick") : DD("plotsGame:guideBuildKeys", {
        key: (0, pD.k)(JD)
      })
    }

    function hJ() {
      return (0, ED.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, ED.jsx)(rD.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var rJ = FD(1324),
      GJ = FD(1334),
      BJ = FD(1564),
      LJ = FD(5163),
      SJ = FD(46533),
      fJ = FD(45618),
      nJ = FD(45371),
      qJ = FD(42398),
      IJ = FD(12723),
      cJ = FD(12730),
      CJ = FD(424),
      ZJ = FD(45299);
    const VJ = new Map([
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
      bJ = [...qJ.b.blockRemoveActionRoots, ...nJ.e, ...IJ.i, "Board", "Code Block", "Custom Lobby Block"],
      TJ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let iJ = null;

    function mJ() {
      return iJ ??= function() {
        const DD = KJ(),
          JD = Math.max(...DD.map((DD => ND.h[DD].id))) + 1,
          FD = new Int32Array(JD),
          kD = new Int32Array(JD),
          sD = new Uint8Array(JD).fill(1),
          UD = new Uint8Array(JD),
          xD = new Uint8Array(JD),
          dD = new Array(JD).fill("Air"),
          uD = new Map,
          pD = DD => {
            let JD = uD.get(DD);
            return void 0 === JD && (JD = uD.size + 1, uD.set(DD, JD)), JD
          },
          zD = new Set(bJ);
        for (const tD of DD) {
          var jD;
          const {
            id: DD,
            meta: JD,
            altActionable: uD,
            canBePlacedOver: eD
          } = ND.h[tD];
          FD[DD] = pD(EJ(tD));
          const yD = JD.stairsCorner;
          if (null === yD) kD[DD] = FD[DD];
          else {
            const FD = yD.endsWith("Right");
            kD[DD] = pD(`${JD.rootName}|rot${FD?JD.rot%4+1:JD.rot}|${JD.halfblockPlacement}|${yD.replace("Right","Left")}`)
          }
          sD[DD] = eD ? 1 : 0, UD[DD] = uD || null !== JD.open || tD in ZJ.d || zD.has(JD.rootName) || void 0 !== (0, nJ.g)(JD.rootName) ? 1 : 0;
          const {
            rootName: hD
          } = JD;
          xD[DD] = null !== JD.open || nJ.e.includes(hD) || hD.includes("Bookshelf") || hD.includes("Mailbox") ? 1 : 0, dD[DD] = null !== (jD = (0, fJ.c)(DD)) && void 0 !== jD ? jD : hD
        }
        return {
          kinds: FD,
          shapes: kD,
          empty: sD,
          inUse: UD,
          ownAltActionMessage: xD,
          placingItems: dD
        }
      }(), iJ
    }

    function KJ() {
      return Object.keys(ND.h).filter((DD => ND.h[DD].name === DD))
    }

    function EJ(DD) {
      var JD;
      const FD = ND.h[DD],
        {
          rootName: kD,
          rot: sD
        } = FD.meta,
        [, ...UD] = (null !== (JD = FD.rootMetaDesc) && void 0 !== JD ? JD : DD).split("|"),
        xD = UD.filter((DD => !("meta" === DD || TJ.test(DD) || (0, cJ.q)(FD) && /^[nesw]+$/.test(DD) || "single" === DD && !0 === ND.h[kD].connectedTexture || IJ.i.includes(kD) && /^[lrud]+$/.test(DD) || CJ.C.includes(kD) && /^(left|right)$/.test(DD))));
      return [kD, ...xD].map((DD => "fenceGate" === FD.model && DD === `rot${sD}` ? "rot" + ((sD - 1) % 2 + 1) : DD)).join("|")
    }

    function YJ(DD, JD) {
      const {
        kinds: FD,
        shapes: kD
      } = mJ();
      return FD[DD] === FD[JD] || kD[DD] === kD[JD]
    }

    function MJ(DD) {
      return 1 === mJ().empty[DD]
    }

    function NJ(DD) {
      return mJ().placingItems[DD]
    }

    function aJ(DD) {
      return VJ.get(ND.h[DD].meta.rootName)
    }
    var RJ = FD(66833),
      HJ = FD(870);
    class oJ {
      constructor(DD) {
        this.api = DD, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(DD) {
        const JD = HJ.g.cj;
        this.chunks = [];
        for (let FD = 0; FD < DD.length; FD += 3) {
          const kD = Math.floor(DD[FD] / JD),
            sD = Math.floor(DD[FD + 1] / JD),
            UD = Math.floor(DD[FD + 2] / JD);
          this.watches(kD, sD, UD) || this.chunks.push(kD, sD, UD)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const DD = performance.now();
        if (DD - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = DD;
        let JD = !1;
        for (let FD = 0; FD < this.chunks.length; FD += 3) {
          const DD = this.api.getChunkVersion(this.chunks[FD], this.chunks[FD + 1], this.chunks[FD + 2]);
          this.versions[FD / 3] !== DD && (this.versions[FD / 3] = DD, JD = !0)
        }
        return JD
      }
      watches(DD, JD, FD) {
        for (let kD = 0; kD < this.chunks.length; kD += 3)
          if (this.chunks[kD] === DD && this.chunks[kD + 1] === JD && this.chunks[kD + 2] === FD) return !0;
        return !1
      }
    }
    var gJ = FD(66824);

    function vJ(DD, JD, FD, kD, sD) {
      if (!DD.isBlockInLoadedChunk(JD, kD - 6, FD) || !DD.isBlockInLoadedChunk(JD, kD + 6 + sD, FD) || !DD.canModifyBlockAt(JD, kD, FD)) return NaN;
      let UD = kD - 1;
      if (0 !== DD.getBlockId(JD, UD, FD)) {
        for (; UD < kD + 6 && 0 !== DD.getBlockId(JD, UD + 1, FD);) UD++;
        return UD
      }
      for (; UD > kD - 6;)
        if (UD--, 0 !== DD.getBlockId(JD, UD, FD)) return UD;
      return NaN
    }

    function PJ(DD, JD, FD, kD, sD) {
      let UD = 0;
      for (let xD = kD + 1; xD <= kD + sD; xD++) 0 !== DD.getBlockId(JD, xD, FD) && UD++;
      return UD
    }

    function lJ(DD) {
      const JD = new Map;
      for (const xD of DD) {
        var FD;
        if (Number.isNaN(xD)) return null;
        JD.set(xD, (null !== (FD = JD.get(xD)) && void 0 !== FD ? FD : 0) + 1)
      }
      let kD = NaN,
        sD = 0;
      for (const [xD, dD] of JD)(dD > sD || dD === sD && xD < kD) && (kD = xD, sD = dD);
      let UD = 0;
      for (const xD of DD) UD += Math.abs(xD - kD);
      return UD
    }

    function OJ(DD, JD, FD, kD) {
      const {
        eye: sD,
        forward: UD,
        tanHalfFovX: xD,
        tanHalfFovY: dD
      } = DD, [uD, pD] = function(DD) {
        let [JD, FD, kD] = DD;
        const sD = Math.hypot(JD, kD),
          [UD, xD] = [kD / sD, -JD / sD];
        return [
          [UD, 0, xD],
          [FD * xD, kD * UD - JD * xD, -FD * UD]
        ]
      }(UD), [zD, jD] = [JD * xD, FD * dD], tD = UD[0] + zD * uD[0] + jD * pD[0], eD = UD[1] + jD * pD[1], yD = UD[2] + zD * uD[2] + jD * pD[2], hD = (kD - sD[1]) / eD;
      return hD > 0 && hD < 1 / 0 ? [sD[0] + hD * tD, sD[2] + hD * yD] : null
    }
    const QJ = "plotsBlueprintPlacementChanged",
      XJ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class wJ {
      constructor(DD, JD) {
        this.api = DD, this.localPlayerId = JD, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = DD => {
          var JD, FD, kD, UD;
          const xD = null !== (JD = null === (FD = this.placing) || void 0 === FD ? void 0 : FD.rotation) && void 0 !== JD ? JD : 0,
            {
              size: dD
            } = XD(DD, xD),
            uD = this.api.PB(this.localPlayerId),
            [pD, zD] = null !== (kD = null !== (UD = function(DD, JD, FD, kD) {
              const [sD, UD, xD] = JD, [dD, uD, pD] = [Math.floor(FD[0]), Math.floor(FD[1]), Math.floor(FD[2])], zD = 6 + Math.max(sD, xD) / 2, [jD, tD] = [Math.ceil(zD + sD / 2), Math.ceil(zD + xD / 2)], [eD, yD] = [dD - jD, pD - tD], [hD, rD] = [2 * jD + 1, 2 * tD + 1], GD = new Float64Array(hD * rD), BD = new Uint16Array(hD * rD);
              for (let qD = 0; qD < hD; qD++)
                for (let JD = 0; JD < rD; JD++) {
                  const FD = vJ(DD, eD + qD, yD + JD, uD, UD);
                  GD[qD * rD + JD] = FD, Number.isNaN(FD) || (BD[qD * rD + JD] = PJ(DD, eD + qD, yD + JD, FD, UD))
                }
              const LD = Math.hypot(kD[0], kD[2]),
                SD = [];
              let fD = null,
                nD = 1 / 0;
              for (let qD = 0; qD + sD <= hD; qD++)
                for (let DD = 0; DD + xD <= rD; DD++) {
                  const [JD, UD] = [eD + qD, yD + DD], [uD, jD] = [JD + sD / 2 - FD[0], UD + xD / 2 - FD[2]], tD = Math.hypot(uD, jD);
                  if (tD > zD || dD >= JD - 2 && dD < JD + sD + 2 && pD >= UD - 2 && pD < UD + xD + 2) continue;
                  SD.length = 0;
                  let hD = 0;
                  for (let FD = 0; FD < sD; FD++)
                    for (let JD = 0; JD < xD; JD++) SD.push(GD[(qD + FD) * rD + DD + JD]), hD += BD[(qD + FD) * rD + DD + JD];
                  const ID = lJ(SD);
                  if (null === ID) continue;
                  const cD = tD + 3 * (ID + hD) + (1 - (0 === LD ? 1 : (uD * kD[0] + jD * kD[2]) / (tD * LD))) / 2 * 6;
                  cD < nD && (nD = cD, fD = [JD, UD])
                }
              return fD
            }(this.api, dD, uD, this.camera.forward)) && void 0 !== UD ? UD : this.cornerOnTarget(dD)) && void 0 !== kD ? kD : [Math.floor(uD[0]) + 2, Math.floor(uD[2])];
          this.placing = {
            id: DD,
            rotation: xD,
            corner: [pD, this.playerLevel(), zD],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(sD, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: DD,
            rotation: JD,
            corner: FD
          } = this.placing, sD = kD[(kD.indexOf(JD) + 1) % kD.length], [UD, , xD] = XD(DD, JD).size, [dD, , uD] = XD(DD, sD).size;
          this.moveTo(FD[0] + Math.floor(UD / 2) - Math.floor(dD / 2), FD[2] + Math.floor(xD / 2) - Math.floor(uD / 2), sD)
        }, this.hoverAt = (DD, JD) => {
          this.placing.hover = [DD, JD], this.moveCentreTo(this.camera, DD, JD)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (DD, JD) => {
          const FD = this.placing,
            {
              eye: kD,
              forward: sD,
              tanHalfFovX: UD,
              tanHalfFovY: xD
            } = this.camera,
            dD = {
              eye: [kD[0], kD[1], kD[2]],
              forward: [sD[0], sD[1], sD[2]],
              tanHalfFovX: UD,
              tanHalfFovY: xD
            },
            uD = FD.corner[1],
            pD = OJ(dD, DD, JD, uD);
          FD.hover = null, FD.drag = pD && {
            view: dD,
            ground: pD,
            corner: [FD.corner[0], FD.corner[2]],
            level: uD
          }
        }, this.dragTo = (DD, JD) => {
          const FD = this.placing.drag,
            kD = FD && OJ(FD.view, DD, JD, FD.level);
          null !== FD && null !== kD && this.moveTo(FD.corner[0] + Math.round(kD[0] - FD.ground[0]), FD.corner[1] + Math.round(kD[1] - FD.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const DD = this.view;
          DD.waiting || (DD.blocked ? this.zj({
            ...DD,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const DD = this.placing,
            {
              id: JD,
              rotation: FD,
              corner: kD
            } = DD;
          this.api.sendMessageToServer(sD, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: JD,
            plotsCornerX: kD[0],
            plotsCornerY: kD[1],
            plotsCornerZ: kD[2],
            plotsRotation: FD
          }), DD.sent = {
            atMs: performance.now(),
            corner: [...kD],
            rotation: FD,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(sD, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new oJ(DD), this.meshes = new gJ.k(DD)
      }
      getView() {
        return this.view
      }
      Yj() {
        const DD = this.placing;
        null !== DD && (null !== DD.sent && !DD.sent.timedOut && performance.now() - DD.sent.atMs > SJ.d ? (DD.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(DD) || this.chunkWatch.changed() || this.view.settled !== WJ(DD, this.view.blocked)) && this.update())
      }
      afterRender(DD) {
        ! function(DD, JD) {
          for (let FD = 0; FD < 3; FD++) JD.eye[FD] = DD.cameraPosition[FD], JD.forward[FD] = DD.cameraDirection[FD];
          JD.tanHalfFovX = DD.tanHalfFovX, JD.tanHalfFovY = DD.tanHalfFovY
        }(DD, this.camera);
        const JD = this.placing;
        null !== JD && null !== JD.hover && this.moveCentreTo(this.camera, JD.hover[0], JD.hover[1])
      }
      mj(DD) {
        const JD = this.placing;
        if (null === JD || null === JD.sent || "active" !== DD[0]) return;
        const {
          sent: FD
        } = JD, [, kD, sD, UD, xD, dD, uD] = DD;
        sD && kD === JD.id && uD === FD.rotation && UD === FD.corner[0] && xD === FD.corner[1] && dD === FD.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(DD) {
        let [JD, , FD] = DD;
        const kD = this.api.getTargetedBlock();
        if (null === kD) return null;
        const [sD, , UD] = kD.position;
        return [sD - Math.floor(JD / 2), UD - Math.floor(FD / 2)]
      }
      playerLevel() {
        var DD;
        const [JD, FD, kD] = this.api.PB(this.localPlayerId);
        if (null !== (DD = this.api.getLocalPlayerMovement()) && void 0 !== DD && DD.onGround) return Math.ceil(FD - .01);
        const [sD, UD, xD] = [Math.floor(JD), Math.floor(FD), Math.floor(kD)];
        for (let dD = UD; dD >= UD - 2; dD--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(sD, dD, xD))) return dD + 1;
        return UD
      }
      followPlayerLevel(DD) {
        if (AJ(DD)) return !1;
        const JD = this.playerLevel();
        return JD !== DD.corner[1] && (DD.corner[1] = JD, !0)
      }
      moveCentreTo(DD, JD, FD) {
        const kD = this.placing,
          sD = OJ(DD, JD, FD, kD.corner[1]);
        if (null !== sD) {
          const [DD, , JD] = XD(kD.id, kD.rotation).size;
          this.moveTo(Math.round(sD[0] - DD / 2), Math.round(sD[1] - JD / 2))
        }
      }
      moveTo(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const kD = this.placing;
        if (AJ(kD)) return;
        const [sD, UD, xD] = kD.corner;
        if (this.centreOnPlot(sD, xD) && !this.centreOnPlot(DD, JD, FD))
          if (this.centreOnPlot(DD, xD, FD)) JD = xD;
          else {
            if (!this.centreOnPlot(sD, JD, FD)) return;
            DD = sD
          } DD === sD && JD === xD && FD === kD.rotation || (kD.rotation = FD, kD.corner = [DD, UD, JD], kD.moved = !0, kD.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(DD, JD) {
        let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: kD,
          corner: sD
        } = this.placing, [UD, , xD] = XD(kD, FD).size;
        return this.api.canModifyBlockAt(DD + Math.floor(UD / 2), sD[1], JD + Math.floor(xD / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.zj(null)
      }
      update() {
        const {
          id: DD,
          rotation: JD,
          corner: FD,
          refusals: kD
        } = this.placing, sD = new gJ.i, UD = [];
        let xD = !1,
          dD = 0;
        for (const {
            offset: jD,
            block: tD
          }
          of XD(DD, JD).cells) {
          const [DD, JD, kD] = [FD[0] + jD[0], FD[1] + jD[1], FD[2] + jD[2]];
          UD.push(DD, JD, kD);
          const uD = !this.api.canModifyBlockAt(DD, JD, kD),
            pD = this.api.getBlockId(DD, JD, kD),
            zD = !MJ(pD) && !YJ(this.api.blockNameToBlockId(tD), pD);
          xD ||= uD, dD += zD ? 1 : 0, uD || zD ? sD.add(DD, JD, kD, gJ.g, gJ.c) : sD.add(DD, JD, kD, aJ(tD), XJ, (0, RJ.h)(tD))
        }
        this.chunkWatch.watch(UD), this.meshes.show(sD.toArray());
        const uD = this.view,
          pD = AJ(this.placing),
          zD = WJ(this.placing, xD);
        (null === uD || void 0 === uD ? void 0 : uD.id) === DD && uD.blocked === xD && uD.toClear === dD && uD.waiting === pD && uD.refusals === kD && uD.settled === zD || this.zj({
          id: DD,
          blocked: xD,
          toClear: dD,
          waiting: pD,
          refusals: kD,
          settled: zD
        })
      }
      zj(DD) {
        this.view = DD, qD.h.zj(QJ, DD, !0)
      }
    }

    function WJ(DD, JD) {
      let {
        moved: FD,
        stillSinceMs: kD
      } = DD;
      return !JD && performance.now() - kD >= (FD ? 1500 : 6e3)
    }

    function AJ(DD) {
      let {
        sent: JD
      } = DD;
      return null !== JD && !JD.timedOut
    }
    var DF = FD(6733);
    class JF {
      constructor(DD) {
        this.placement = DD, this.press = null
      }
      down(DD) {
        if (null !== this.press) return !1;
        const {
          id: JD,
          mouse: FD,
          x: kD,
          y: sD,
          atMs: UD
        } = DD;
        return this.press = {
          id: JD,
          mouse: FD,
          x: kD,
          y: sD,
          atMs: UD,
          moved: !1
        }, FD || this.placement.beginDrag(DD.ndcX, DD.ndcY), !0
      }
      move(DD) {
        const JD = this.press;
        null !== JD && JD.id === DD.id && (JD.moved ||= Math.hypot(DD.x - JD.x, DD.y - JD.y) > 8), DD.mouse ? this.placement.hoverAt(DD.ndcX, DD.ndcY) : (null === JD || void 0 === JD ? void 0 : JD.id) === DD.id && this.placement.dragTo(DD.ndcX, DD.ndcY)
      }
      up(DD) {
        const JD = this.press;
        (null === JD || void 0 === JD ? void 0 : JD.id) === DD.id && (this.move(DD), this.end(), !JD.moved && (JD.mouse || DD.atMs - JD.atMs <= 250) && this.placement.tap())
      }
      cancel(DD) {
        var JD;
        (null === (JD = this.press) || void 0 === JD ? void 0 : JD.id) === DD && this.end()
      }
      leave(DD) {
        let {
          id: JD,
          mouse: FD
        } = DD;
        FD && this.placement.endHover(), this.cancel(JD)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const FF = "PlotsPlacementLayer";

    function kF(DD) {
      let {
        placement: JD
      } = DD;
      return null === (0, uD.i)(QJ, JD.getView()) ? null : (0, ED.jsx)(sF, {
        placement: JD
      })
    }

    function sF(DD) {
      let {
        placement: JD
      } = DD;
      (0, DF.b)(!0, !0, FF);
      const FD = (0, UD.useMemo)((() => new JF(JD)), [JD]);
      return (0, ED.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: DD => {
          "mouse" === DD.pointerType && 0 !== DD.button || !FD.down(UF(DD)) || DD.currentTarget.setPointerCapture(DD.pointerId)
        },
        onPointerMove: DD => {
          FD.move(UF(DD))
        },
        onPointerUp: DD => {
          FD.up(UF(DD))
        },
        onPointerCancel: DD => {
          FD.cancel(DD.pointerId)
        },
        onLostPointerCapture: DD => {
          FD.cancel(DD.pointerId)
        },
        onPointerLeave: DD => {
          FD.leave(UF(DD))
        },
        "aria-hidden": !0
      })
    }

    function UF(DD) {
      const {
        left: JD,
        top: FD,
        width: kD,
        height: sD
      } = DD.currentTarget.getBoundingClientRect();
      return {
        id: DD.pointerId,
        mouse: "mouse" === DD.pointerType,
        x: DD.clientX,
        y: DD.clientY,
        ndcX: (DD.clientX - JD) / kD * 2 - 1,
        ndcY: 1 - (DD.clientY - FD) / sD * 2,
        atMs: DD.timeStamp
      }
    }

    function xF() {
      return (0, BJ.w)().some((DD => DD !== BJ.g && DD !== FF))
    }
    const dF = 2500;

    function uF(DD) {
      let {
        hud: JD,
        guide: FD,
        tracker: kD,
        placement: sD,
        children: xD
      } = DD;
      const {
        t: jD
      } = (0, zD.I)(), {
        isTouchScreen: tD
      } = (0, dD.p)(["isTouchScreen"]), eD = (0, uD.i)(FJ, JD.getGuide()), yD = (0, uD.i)(JJ, JD.getPlot()), hD = (0, uD.i)(wD, kD.get()), rD = function(DD) {
        const {
          loadingOverlayVisible: JD
        } = (0, dD.p)(["loadingOverlayVisible"]), FD = (0, rJ.h)(), kD = (0, LJ.b)(), [sD, xD] = (0, UD.useState)(xF);
        (0, UD.useEffect)((() => {
          const DD = () => {
            xD(xF())
          };
          DD();
          const JD = (0, BJ.t)(DD),
            FD = (0, BJ.p)(DD);
          return () => {
            JD(), FD()
          }
        }), []);
        const pD = (0, uD.i)(QJ, DD.getView()),
          zD = "clientGame" === (0, GJ.v)(FD);
        return {
          hudHidden: kD || JD,
          journalOpen: zD,
          covered: sD || FD.length > 0 && !zD,
          placing: null === pD ? null : pD.settled ? "placeBuild" : "placeSpot"
        }
      }(sD), GD = function(DD, JD, FD) {
        return "none" === DD[0] || FD.hudHidden || FD.journalOpen || FD.covered ? null : null !== FD.placing ? FD.placing : null !== JD ? "build" : "choose" === DD[1] ? "openJournal" : null
      }(eD, null === hD ? null : hD.id, rD), BD = function() {
        const [DD, JD] = (0, UD.useState)(null), [FD, kD] = (0, UD.useState)(!1);
        return (0, uD.f)(kJ, (() => {
          JD(performance.now())
        })), (0, UD.useEffect)((() => {
          if (null === DD) return;
          const JD = window.setTimeout((() => {
              kD(!0)
            }), dF),
            FD = window.setTimeout((() => {
              kD(!1)
            }), 7500);
          return () => {
            window.clearTimeout(JD), window.clearTimeout(FD)
          }
        }), [DD]), FD
      }() && !rD.hudHidden && !rD.covered && !rD.journalOpen && null === rD.placing, [LD, SD] = (0, UD.useState)(!1);
      (0, UD.useEffect)((() => {
        rD.journalOpen && SD(!0)
      }), [rD.journalOpen]);
      const [fD, qD] = (0, UD.useState)(null), [ID, cD] = (0, UD.useState)(null), [CD, ZD] = (0, UD.useState)(null), VD = (0, UD.useMemo)((() => ({
        hint: GD,
        journalRef: qD,
        placementCardRef: cD,
        buildRef: ZD
      })), [GD]), bD = "plot" === yD[0] && "own" === yD[5], TD = tD && !LD && bD ? {
        onSkip: FD.skip
      } : null;
      return (0, ED.jsxs)(nD.Provider, {
        value: VD,
        children: [xD, "openJournal" === GD && null !== fD && (0, ED.jsx)(zJ, {
          target: fD,
          placement: "left",
          spotlight: TD,
          children: tD ? jD("plotsGame:guideOpenJournal") : jD("plotsGame:guideOpenJournalKeys", {
            key: (0, pD.k)(YD)
          })
        }), "placeSpot" === GD && null !== ID && (0, ED.jsxs)(ED.Fragment, {
          children: [tD && (0, ED.jsx)(hJ, {}), (0, ED.jsx)(zJ, {
            target: ID,
            placement: "top",
            children: jD(tD ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === GD && null !== CD && null !== ID && (0, ED.jsx)(zJ, {
          target: tD ? CD : ID,
          placement: "top",
          children: jD(tD ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === GD && null !== hD && (0, ED.jsx)(eJ, {
          progress: hD,
          guide: FD
        }), BD && null !== fD && (0, ED.jsx)(zJ, {
          target: fD,
          placement: "left",
          children: jD("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var pF = FD(66439),
      zF = FD(66444);
    class jF {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.nextCell = FD, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = DD => {
          this.hand = DD
        }
      }
      afterRender(DD) {
        const JD = this.hand;
        if (null === JD) return;
        const FD = this.nextCell.get();
        if (null === FD) return void(0, pF.g)(JD, !0);
        const kD = (0, zF.e)(JD, DD, this.api.getPositionView(this.localPlayerId), FD, 1, 40);
        null !== kD && (0, pF.c)(JD, Math.round(100 * kD.x) / 100, Math.round(100 * kD.y) / 100)
      }
    }
    var tF = FD(1862),
      eF = FD(6738),
      yF = FD(1127);
    const hF = {
        farm_hut: FD.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: FD.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: FD.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: FD.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: FD.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: FD.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: FD.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: FD.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: FD.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: FD.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: FD.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: FD.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      rF = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      GF = ["market_stand", "rusticHome_tent", "farm_hut"].map((DD => ({
        id: DD,
        blocks: XD(DD, 0).cells.length
      }))).sort(((DD, JD) => DD.blocks - JD.blocks)).map(((DD, JD) => ({
        ...DD,
        effortKey: rF[JD]
      })));

    function BF(DD) {
      let {
        onBuild: JD
      } = DD;
      const {
        t: FD
      } = (0, zD.I)();
      return (0, ED.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, ED.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, ED.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: FD("plotsGame:guidePickTitle")
          }), (0, ED.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, ED.jsx)("img", {
              src: xJ,
              alt: "",
              draggable: !1
            }), FD("plotsGame:guidePickNote")]
          }), (0, ED.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: GF.map((DD => {
              let {
                id: kD,
                blocks: sD,
                effortKey: UD
              } = DD;
              return (0, ED.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, ED.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    JD(kD)
                  },
                  children: (0, ED.jsx)("img", {
                    src: hF[kD],
                    alt: "",
                    draggable: !1
                  })
                }), (0, ED.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, ED.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, ED.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: FD(ZD(kD).displayName.translationKey)
                    }), (0, ED.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: FD(UD)
                    }), (0, ED.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: FD("plotsGame:journalBlocks", {
                        blocks: String(sD)
                      })
                    })]
                  }), (0, ED.jsx)(tF.q, {
                    onClick: () => {
                      JD(kD)
                    },
                    children: FD("plotsGame:placementBuild")
                  })]
                })]
              }, kD)
            }))
          })]
        })
      })
    }

    function LF(DD) {
      let {
        direction: JD,
        disabled: FD,
        onTurn: kD
      } = DD;
      const {
        t: sD
      } = (0, zD.I)();
      return (0, ED.jsx)("div", {
        className: tD()("PlotsJournalArrow", JD),
        children: (0, ED.jsx)(tF.h, {
          disabled: FD,
          ariaLabel: sD("Forward" === JD ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            kD(JD)
          },
          children: (0, ED.jsx)(rD.e, {
            name: "angle-up"
          })
        })
      })
    }
    var SF = FD(5522);
    const fF = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function nF(DD) {
      let {
        page: JD,
        building: FD,
        onBuild: kD,
        onPutAway: sD
      } = DD;
      const {
        t: UD
      } = (0, zD.I)(), {
        displayName: xD,
        tier: dD
      } = ZD(JD.id), uD = XD(JD.id, 0).cells.length, pD = "locked" === JD.state, jD = FD ? tF.h : tF.q;
      return (0, ED.jsxs)("article", {
        className: tD()("PlotsJournalPage", {
          Locked: pD
        }),
        children: [(0, ED.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: UD(xD.translationKey)
        }), (0, ED.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [UD(fF[dD]), " \xb7 ", UD("plotsGame:journalBlocks", {
            blocks: String(uD)
          })]
        }), (0, ED.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [CD.map((DD => (0, ED.jsx)("img", {
            className: tD()({
              Shown: DD === JD.id
            }),
            src: hF[DD],
            alt: "",
            draggable: !1
          }, DD))), "completed" === JD.state && (0, ED.jsx)("span", {
            className: "PlotsJournalStamp",
            children: UD("plotsGame:journalBuilt")
          }), pD && (0, ED.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, ED.jsx)(rD.e, {
              name: "lock"
            })
          })]
        }), null !== JD.note && (0, ED.jsx)("p", {
          className: "PlotsJournalNote",
          children: UD(JD.note)
        }), (0, ED.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === JD.state && (0, ED.jsx)("p", {
            className: "PlotsJournalHint",
            children: UD("plotsGame:journalLocked", {
              name: UD(ZD(JD.unlockedBy).displayName.translationKey)
            })
          }), JD.active && (0, ED.jsxs)(ED.Fragment, {
            children: [(0, ED.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: UD("plotsGame:journalBuilding")
            }), (0, ED.jsx)(tF.l, {
              onClick: sD,
              children: UD("plotsGame:journalPutAway")
            })]
          }), !pD && !JD.active && (0, ED.jsx)(jD, {
            onClick: () => {
              kD(JD.id)
            },
            children: UD("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function qF(DD) {
      let {
        className: JD,
        page: FD,
        hidden: kD,
        building: sD,
        journal: xD
      } = DD;
      const dD = (0, UD.useRef)(null);
      return (0, SF.c)(dD, kD), (0, ED.jsxs)("div", {
        ref: dD,
        className: tD()("PlotsJournalSide", JD),
        children: [void 0 !== FD && (0, ED.jsx)(nF, {
          page: FD,
          building: sD,
          onBuild: xD.build,
          onPutAway: xD.putAway
        }), void 0 === FD && (0, ED.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var IF = FD(2673);

    function cF(DD) {
      return Math.cos((0, IF.n)(DD))
    }

    function CF(DD) {
      return (0, IF.A)(Math.acos(CJ.d.clamp(DD, -1, 1)))
    }

    function ZF(DD, JD, FD, kD, sD) {
      const UD = Math.abs(JD - DD),
        xD = (0, IF.A)(sD / (FD * Math.abs(Math.sin((0, IF.n)(DD))))),
        dD = 450 * Math.min(1, UD / kD),
        uD = xD > 0 ? 3 * UD / xD : 1 / 0;
      return Math.round(Math.max(120, Math.min(dD, uD)))
    }
    class VF {
      constructor() {
        this.samples = []
      }
      add(DD, JD) {
        for (this.samples.push({
            x: DD,
            at: JD
          }); JD - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const DD = this.samples[0],
          JD = this.samples[this.samples.length - 1];
        return JD.at > DD.at ? (JD.x - DD.x) / (JD.at - DD.at) : 0
      }
    }
    var bF = FD(4575);

    function TF(DD) {
      return CF(new DOMMatrixReadOnly(getComputedStyle(DD).transform).m11)
    }

    function iF(DD, JD) {
      DD.style.transform = `rotateY(${-JD}deg)`, DD.classList.add("Turning")
    }

    function mF(DD, JD, FD) {
      const [kD, sD] = (0, UD.useState)(FD), xD = (0, UD.useRef)(null), dD = (0, UD.useRef)(null), uD = (0, UD.useRef)({
        Forward: null,
        Back: null
      }), pD = JD ? 2 : 1, zD = JD ? 180 : 90, jD = kD - kD % pD, tD = jD > 0, eD = jD + pD < DD, yD = (0, UD.useCallback)((() => {
        const DD = dD.current;
        return null === DD ? jD : (dD.current = null, DD.animation.cancel(), (JD = uD.current[DD.direction]).style.transform = "", JD.classList.remove("Turning"), null === DD.next ? jD : (sD(DD.next), DD.next));
        var JD
      }), [jD]), hD = (0, UD.useCallback)(((DD, JD, FD, kD) => {
        const sD = uD.current[DD],
          UD = TF(sD),
          xD = JD === ("Forward" === DD) ? zD : 0;
        iF(sD, xD);
        const jD = sD.animate([{
          transform: `rotateY(${-UD}deg)`
        }, {
          transform: `rotateY(${-xD}deg)`
        }], {
          duration: (0, bF.b)() ? 0 : ZF(UD, xD, sD.offsetWidth, zD, xD > UD ? -FD : FD),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        dD.current = {
          direction: DD,
          animation: jD,
          next: JD ? kD + ("Forward" === DD ? pD : -pD) : null
        }, jD.onfinish = () => {
          var DD;
          (null === (DD = dD.current) || void 0 === DD ? void 0 : DD.animation) === jD && yD()
        }
      }), [pD, zD, yD]), rD = (0, UD.useCallback)((JD => {
        if (null !== xD.current) return;
        const FD = yD();
        ("Forward" === JD ? FD + pD < DD : FD > 0) && hD(JD, !0, 0, FD)
      }), [yD, hD, pD, DD]);
      (0, UD.useEffect)((() => () => {
        var DD;
        null === (DD = dD.current) || void 0 === DD || DD.animation.cancel()
      }), []), (0, UD.useEffect)((() => {
        const DD = DD => {
          var JD;
          DD.pointerId !== (null === (JD = xD.current) || void 0 === JD ? void 0 : JD.pointerId) || xD.current.following || (xD.current = null)
        };
        return window.addEventListener("pointerup", DD), () => {
          window.removeEventListener("pointerup", DD)
        }
      }), []);
      const GD = (DD, JD, FD) => {
          const kD = function(DD, JD, FD, kD) {
            return (DD < 0 ? FD : kD) ? CJ.d.clampAbs(DD, JD) : Math.sign(DD) * JD * (1 - 1 / (.55 * Math.abs(DD) / JD + 1))
          }(DD.base + FD, pD * DD.width, eD, tD);
          return "Forward" === JD ? Math.min(kD, 0) : Math.max(kD, 0)
        },
        BD = (DD, JD) => {
          const FD = xD.current;
          if (xD.current = null, null === FD.direction) return;
          FD.speed.add(DD, JD);
          const kD = FD.speed.get(),
            sD = GD(FD, FD.direction, DD - FD.x);
          hD(FD.direction, null !== function(DD, JD, FD, kD, sD) {
            if (Math.abs(JD) >= .3 ? Math.sign(JD) !== Math.sign(DD) : Math.abs(DD) < .5 * FD) return null;
            const UD = DD < 0 ? "Forward" : "Back";
            return ("Forward" === UD ? kD : sD) ? UD : null
          }(sD, kD, pD * FD.width, eD, tD), kD, jD)
        },
        LD = {
          onPointerDown: DD => {
            var JD;
            if (!DD.isPrimary || 0 !== DD.button || null !== dD.current && null !== DD.target.closest("button")) return;
            const FD = new VF;
            FD.add(DD.clientX, DD.timeStamp);
            const kD = uD.current.Forward.offsetWidth,
              sD = dD.current;
            dD.current = null;
            let UD = 0;
            if (null !== sD) {
              const JD = uD.current[sD.direction],
                FD = TF(JD);
              sD.animation.cancel(), iF(JD, FD), UD = function(DD, JD, FD, kD) {
                return (DD < 0 ? FD : kD) ? DD : Math.sign(DD) * JD * (1 / (1 - Math.min(Math.abs(DD) / JD, .99)) - 1) / .55
              }(function(DD, JD, FD, kD) {
                return FD * (cF(JD) - cF("Forward" === DD ? 0 : kD))
              }(sD.direction, FD, kD, zD), pD * kD, eD, tD), DD.currentTarget.setPointerCapture(DD.pointerId)
            }
            xD.current = {
              pointerId: DD.pointerId,
              x: DD.clientX,
              y: DD.clientY,
              base: UD,
              width: kD,
              following: null !== sD,
              direction: null !== (JD = null === sD || void 0 === sD ? void 0 : sD.direction) && void 0 !== JD ? JD : null,
              speed: FD
            }
          },
          onPointerMove: DD => {
            const JD = xD.current;
            if (null === JD || DD.pointerId !== JD.pointerId) return;
            if (0 === DD.buttons) return void BD(DD.clientX, DD.timeStamp);
            const FD = DD.clientX - JD.x;
            !JD.following && function(DD, JD) {
              return Math.abs(DD) > 8 && Math.abs(DD) > Math.abs(JD)
            }(FD, DD.clientY - JD.y) && (JD.following = !0, JD.direction = FD < 0 ? "Forward" : "Back", DD.currentTarget.setPointerCapture(DD.pointerId)), null !== JD.direction && (JD.speed.add(DD.clientX, DD.timeStamp), iF(uD.current[JD.direction], function(DD, JD, FD, kD) {
              const sD = FD * cF("Forward" === DD ? 0 : kD) + JD;
              return CJ.d.clamp(CF(sD / FD), 0, kD)
            }(JD.direction, GD(JD, JD.direction, FD), JD.width, zD)))
          },
          onPointerUp: DD => {
            var JD;
            DD.pointerId === (null === (JD = xD.current) || void 0 === JD ? void 0 : JD.pointerId) && BD(DD.clientX, DD.timeStamp)
          },
          onPointerCancel: DD => {
            const JD = xD.current;
            DD.pointerId === (null === JD || void 0 === JD ? void 0 : JD.pointerId) && (xD.current = null, null !== JD.direction && hD(JD.direction, !1, 0, jD))
          }
        };
      return {
        first: jD,
        step: pD,
        canGoBack: tD,
        canGoForward: eD,
        turnPage: rD,
        leaves: uD,
        pagesHandlers: LD
      }
    }

    function KF(DD, JD) {
      return DD > JD && DD >= 600
    }

    function EF(DD) {
      let {
        journal: JD,
        hud: FD,
        guide: kD
      } = DD;
      const {
        t: sD
      } = (0, zD.I)(), dD = (0, uD.i)(mD, JD.getPages()), pD = (0, uD.i)(FJ, FD.getGuide()), jD = dD.find((DD => DD.active)), eD = (yD = pD, hD = void 0 === jD ? null : jD.id, "active" === yD[0] && null === hD);
      var yD, hD;
      const rD = (0, yF.n)(KF),
        {
          first: GD,
          step: BD,
          canGoBack: fD,
          canGoForward: nD,
          turnPage: qD,
          leaves: ID,
          pagesHandlers: cD
        } = mF(dD.length, rD, (() => function(DD) {
          const JD = DD.findIndex((DD => DD.active));
          return -1 !== JD ? JD : Math.max(0, DD.findIndex((DD => "open" === DD.state)))
        }(dD)));
      (0, UD.useEffect)((() => {
        JD.onOpened()
      }), [JD]), (0, LD.c)((DD => !eD && ("ArrowLeft" === DD.code || "ArrowRight" === DD.code) && !(0, SD.isTypingInInput)()), (DD => {
        DD.stopPropagation(), qD("ArrowLeft" === DD.code ? "Back" : "Forward")
      }));
      const CD = void 0 !== jD,
        ZD = (DD, FD, kD) => (0, ED.jsx)(qF, {
          className: DD,
          page: FD >= 0 && FD < dD.length ? dD[FD] : void 0,
          hidden: kD,
          building: CD,
          journal: JD
        });
      return (0, ED.jsx)(eF.d, {
        close: xD.m,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, ED.jsxs)("section", {
          className: tD()("PlotsJournal", {
            Spread: rD
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": sD("plotsGame:journalTitle"),
          children: [(0, ED.jsx)(tF.m, {
            className: "PlotsJournalClose",
            onClick: xD.m
          }), "active" === pD[0] && (0, ED.jsx)(pJ, {
            className: "PlotsJournalGuideSkip",
            onSkip: kD.skip
          }), eD && (0, ED.jsx)(BF, {
            onBuild: JD.build
          }), !eD && (0, ED.jsx)(LF, {
            direction: "Back",
            disabled: !fD,
            onTurn: qD
          }), (0, ED.jsx)("div", {
            hidden: eD,
            className: "PlotsJournalBookPages",
            ...cD,
            children: (0, ED.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [rD && ZD("Left", GD - 2, !0), ZD("Right", GD + 2 * BD - 1, !0), (0, ED.jsxs)("div", {
                ref: DD => {
                  ID.current.Back = DD
                },
                className: "PlotsJournalLeaf Back",
                children: [ZD("Recto", GD - 1, !0), rD && ZD("Verso", GD, !1)]
              }), (0, ED.jsxs)("div", {
                ref: DD => {
                  ID.current.Forward = DD
                },
                className: "PlotsJournalLeaf Forward",
                children: [ZD("Recto", GD + BD - 1, !1), rD && ZD("Verso", GD + BD, !0)]
              })]
            })
          }), !eD && (0, ED.jsx)(LF, {
            direction: "Forward",
            disabled: !nD,
            onTurn: qD
          })]
        })
      })
    }

    function YF(DD, JD, FD, kD, sD) {
      const UD = Math.hypot(...JD.dir);
      if (!Number.isFinite(UD) || 0 === UD) return -1;
      const {
        from: xD,
        reach: dD,
        solid: uD
      } = JD, pD = [JD.dir[0] / UD, JD.dir[1] / UD, JD.dir[2] / UD], zD = null === uD ? dD : Math.min(dD, function(DD, JD, FD) {
        const kD = MF(DD, JD, FD);
        if (kD !== 1 / 0) return kD;
        return (FD[0] + .5 - DD[0]) * JD[0] + (FD[1] + .5 - DD[1]) * JD[1] + (FD[2] + .5 - DD[2]) * JD[2]
      }(xD, pD, uD) + .75);
      let jD = -1,
        tD = 1 / 0,
        eD = 1 / 0;
      for (let yD = 0; yD < DD.length; yD += 4) {
        const JD = [DD[yD], DD[yD + 1], DD[yD + 2]],
          UD = sD(yD) ? dD : zD;
        let uD = -1,
          hD = MF(xD, pD, JD);
        if (hD > UD) {
          const DD = [JD[0] + .5 - xD[0], JD[1] + .5 - xD[1], JD[2] + .5 - xD[2]];
          if (hD = DD[0] * pD[0] + DD[1] * pD[1] + DD[2] * pD[2], hD <= 0 || hD > UD) continue;
          if (uD = Math.hypot(DD[0] - hD * pD[0], DD[1] - hD * pD[1], DD[2] - hD * pD[2]), uD > .7 || !kD(yD)) continue
        }(uD < tD || uD === tD && hD < eD) && FD(yD) && (jD = yD, tD = uD, eD = hD)
      }
      return jD
    }

    function MF(DD, JD, FD) {
      let kD = 0,
        sD = 1 / 0;
      for (let UD = 0; UD < 3; UD++) {
        const xD = FD[UD] - DD[UD];
        if (0 === JD[UD]) {
          if (xD > 0 || xD + 1 < 0) return 1 / 0;
          continue
        }
        const dD = xD / JD[UD],
          uD = (xD + 1) / JD[UD];
        kD = Math.max(kD, Math.min(dD, uD)), sD = Math.min(sD, Math.max(dD, uD))
      }
      return kD <= sD ? kD : 1 / 0
    }
    var NF = FD(42345),
      aF = FD(45589),
      RF = FD(66286);
    const HF = [1, 1, 1];
    class oF {
      constructor(DD) {
        this.api = DD, this.meshes = null, this.shown = null
      }
      show(DD) {
        if (!(0, NF.f)(DD, this.shown))
          if (this.shown = null === DD ? null : [DD[0], DD[1], DD[2]], null !== this.meshes)
            for (const JD of this.meshes) this.api.setGameMesh(JD, null === DD ? {
              visible: !1
            } : {
              anchor: DD,
              visible: !0
            });
          else if (null !== DD) {
          const JD = [aF.f, aF.f, aF.f, 0, 0, 0];
          this.meshes = [this.build([JD], aF.g, DD), this.build((0, aF.d)(), aF.n, DD)]
        }
      }
      dispose() {
        for (const JD of null !== (DD = this.meshes) && void 0 !== DD ? DD : []) {
          var DD;
          this.api.disposeGameMesh(JD)
        }
        this.meshes = null, this.shown = null
      }
      build(DD, JD, FD) {
        return (0, RF.s)(this.api, DD, {
          rgb: HF,
          alpha: JD,
          onTop: !0
        }, FD)
      }
    }

    function gF(DD, JD) {
      const FD = HJ.g.Fe / 2;
      return DD[0] < JD[0] + FD && DD[0] + 1 > JD[0] - FD && DD[1] < JD[1] + HJ.g.ke && DD[1] + 1 > JD[1] && DD[2] < JD[2] + FD && DD[2] + 1 > JD[2] - FD
    }

    function vF(DD, JD) {
      return DD.getClientOption(JD, "blockReach") + 1
    }
    class PF {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.foreseen = FD, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(DD) {
        this.cells = DD
      }
      playerMoved() {
        return lF(this.api.getPositionView(this.localPlayerId)).some(((DD, JD) => DD !== this.playerCells[JD]))
      }
      pe(DD) {
        const JD = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...lF(JD)), this.next = this.pickFrom(null === DD ? [JD[0], JD[1] + 1, JD[2]] : (0, NF.c)(DD), (() => !1)), this.next
      }
      pickFrom(DD, JD) {
        const FD = this.api.getPositionView(this.localPlayerId),
          kD = [FD[0], FD[1] + HJ.g.ke * HJ.g.playerEyeToHeightRatio, FD[2]],
          sD = vF(this.api, this.localPlayerId),
          {
            cells: UD
          } = this,
          xD = DD => [UD[DD], UD[DD + 1], UD[DD + 2]],
          dD = function(DD, JD, FD, kD, sD, UD) {
            let xD = -1,
              dD = -1,
              uD = 1 / 0;
            for (let pD = 0; pD < DD.length; pD += JD) {
              const JD = (UD(pD) ? 2 : 0) + (kD(pD) ? 1 : 0);
              if (JD < dD || sD(pD)) continue;
              const zD = (DD[pD] + .5 - FD[0]) ** 2 + (DD[pD + 1] + .5 - FD[1]) ** 2 + (DD[pD + 2] + .5 - FD[2]) ** 2;
              (JD > dD || zD < uD) && (xD = pD, dD = JD, uD = zD)
            }
            return xD
          }(UD, 4, DD, (DD => 1 === UD[DD + 3]), (DD => {
            const kD = xD(DD);
            return gF(kD, FD) || this.foreseen.has(kD.join()) || JD(kD)
          }), (DD => function(DD, JD, FD) {
            return (JD[0] + .5 - DD[0]) ** 2 + (JD[1] + .5 - DD[1]) ** 2 + (JD[2] + .5 - DD[2]) ** 2 <= FD ** 2
          }(kD, xD(DD), sD)));
        return -1 === dD ? null : xD(dD)
      }
    }

    function lF(DD) {
      let [JD, FD, kD] = DD;
      const sD = HJ.g.Fe / 2;
      return [Math.floor(JD), Math.floor(FD), Math.floor(kD), Math.floor(JD - sD), Math.floor(JD + sD), Math.floor(FD + HJ.g.ke), Math.floor(kD - sD), Math.floor(kD + sD)]
    }
    class OF {
      constructor(DD, JD, FD) {
        this.api = DD, this.localPlayerId = JD, this.pickNext = FD, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(DD) {
        const [JD, , FD] = DD.cameraDirection, kD = Math.hypot(JD, FD);
        kD > .001 && (this.heading = [JD / kD, FD / kD])
      }
      tapped(DD, JD, FD) {
        const kD = vF(this.api, this.localPlayerId),
          {
            origin: sD,
            direction: UD
          } = this.api.getActionRay(),
          xD = [...sD],
          dD = [
            [xD, [xD[0] + UD[0] * kD, xD[1] + UD[1] * kD, xD[2] + UD[2] * kD]]
          ];
        null !== DD && dD.push([xD, (0, NF.c)(DD)]), this.tap = {
          lines: dD,
          next: JD,
          ms: FD
        }
      }
      filled(DD, JD) {
        this.tap = null, this.turnFrom(DD, JD), this.retry(JD)
      }
      arrived(DD, JD) {
        const {
          tap: FD
        } = this;
        if (null === FD || JD - FD.ms > 1500) return null;
        const kD = (0, NF.c)(DD);
        return (0, NF.f)(FD.next, DD) || FD.lines.some((DD => {
          let [JD, FD] = DD;
          return function(DD, JD, FD) {
            const kD = [FD[0] - JD[0], FD[1] - JD[1], FD[2] - JD[2]],
              sD = [DD[0] - JD[0], DD[1] - JD[1], DD[2] - JD[2]],
              UD = kD[0] ** 2 + kD[1] ** 2 + kD[2] ** 2,
              xD = 0 === UD ? 0 : Math.min(1, Math.max(0, (sD[0] * kD[0] + sD[1] * kD[1] + sD[2] * kD[2]) / UD));
            return Math.hypot(sD[0] - kD[0] * xD, sD[1] - kD[1] * xD, sD[2] - kD[2] * xD)
          }(kD, JD, FD) <= .9
        })) ? (this.tap = null, this.turnFrom(DD, JD), FD.ms) : null
      }
      turnFrom(DD, JD) {
        this.pending = {
          from: DD,
          ms: JD,
          turnMs: Math.max(50, Math.min(250, JD - this.lastFillMs))
        }, this.lastFillMs = JD
      }
      retry(DD) {
        const {
          pending: JD
        } = this;
        if (null === JD) return;
        if (DD - JD.ms > 1500) return void(this.pending = null);
        const FD = this.pickNext((0, NF.c)(JD.from), (DD => (0, NF.f)(DD, JD.from)));
        if (null === FD) return;
        this.pending = null;
        const {
          turning: kD
        } = this;
        if (null !== kD && DD < kD.endMs && (0, NF.f)(kD.to, FD)) return;
        const sD = this.api.getActionRay().origin,
          UD = [FD[0] + .5 - sD[0], FD[1] + .5 - sD[1], FD[2] + .5 - sD[2]],
          xD = Math.hypot(UD[0], UD[2]);
        if (xD < .3) {
          const DD = Math.max(xD, .001);
          UD[0] = this.heading[0] * DD, UD[2] = this.heading[1] * DD
        }
        this.api.turnCamera(UD, JD.turnMs), this.turning = {
          to: FD,
          endMs: DD + JD.turnMs
        }
      }
    }
    class QF {
      constructor(DD, JD, FD, kD) {
        this.api = DD, this.localPlayerId = JD, this.juice = FD, this.tracker = kD, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new oJ(DD), this.meshes = new gJ.k(DD), this.outline = new oF(DD), this.nextCell = new PF(DD, JD, this.foreseen), this.turn = new OF(DD, JD, ((DD, JD) => this.nextCell.pickFrom(DD, JD)))
      }
      mj(DD) {
        const JD = "active" === DD[0] ? `${DD[1]}|${DD[3]}|${DD[4]}|${DD[5]}|${DD[6]}` : "";
        if ("active" !== DD[0]) "built" === DD[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , FD, kD, sD, UD] = DD;
          JD !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = FD) : FD === this.layerY ? this.burstUnlisted(kD) : FD > this.layerY && this.finishLayer(FD), this.layerY = FD, this.layerCells.has(FD) || this.layerCells.set(FD, kD.filter(XF)), this.ghostCells = kD, this.palette = sD, this.occupiedCells = UD
        }
        JD !== this.blueprint && (this.tracker.show("active" === DD[0] && DD[2] ? {
          id: DD[1],
          y: DD[4]
        } : null), this.blueprint = JD, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((DD => this.api.blockNameToBlockId(DD))), this.chunkWatch.watch([...this.ghostCells.filter(XF), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(DD) {
        this.burstUnlisted([]), DD > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = DD)
      }
      Yj() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const DD = performance.now();
        let JD = !1;
        for (const [kD, sD] of this.foreseen) {
          var FD;
          if (DD - sD > 1e3) this.foreseen.delete(kD), JD = !0, (null === (FD = this.lastFilled) || void 0 === FD ? void 0 : FD.join()) === kD && (this.lastFilled = this.lastSeenFilled)
        }(JD || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(DD) {
        const JD = new Set;
        for (let sD = 0; sD < DD.length; sD += 4) JD.add(`${DD[sD]},${DD[sD+1]},${DD[sD+2]}`);
        const FD = [],
          {
            ghostCells: kD
          } = this;
        for (let sD = 0; sD < kD.length; sD += 4) {
          const DD = `${kD[sD]},${kD[sD+1]},${kD[sD+2]}`;
          !JD.has(DD) && this.open.delete(DD) && FD.push(this.filledCell(sD))
        }
        this.burst(FD)
      }
      refresh() {
        const {
          ghostCells: DD,
          palette: JD,
          occupiedCells: FD
        } = this, kD = new gJ.i, sD = new Set, UD = [], xD = [];
        let dD = 0;
        for (let uD = 0; uD < DD.length; uD += 4) {
          const [FD, pD, zD, jD] = [DD[uD], DD[uD + 1], DD[uD + 2], DD[uD + 3]], tD = this.api.getBlockId(FD, pD, zD), eD = `${FD},${pD},${zD}`, yD = YJ(this.blockIds[jD], tD);
          !yD && MJ(tD) ? kD.add(FD, pD, zD, aJ(JD[jD]), gJ.h, (0, RJ.h)(JD[jD])) : yD ? this.open.has(eD) && UD.push(this.filledCell(uD)) : kD.add(FD, pD, zD, gJ.g, gJ.c), yD || dD++, !yD && this.api.isBlockInLoadedChunk(FD, pD, zD) && (sD.add(eD), xD.push(FD, pD, zD, MJ(tD) ? 0 : 1))
        }
        this.open = sD, this.nextCell.setCells(xD), this.tracker.update(this.layerY, this.topLayerY, dD);
        for (let uD = 0; uD < FD.length; uD += 3) {
          const [DD, JD, sD] = [FD[uD], FD[uD + 1], FD[uD + 2]];
          MJ(this.api.getBlockId(DD, JD, sD)) || kD.add(DD, JD, sD, gJ.g, gJ.c)
        }
        this.meshes.show(kD.toArray()), this.burst(UD), this.showNext(), this.turn.retry(performance.now())
      }
      burst(DD) {
        const JD = performance.now(),
          FD = [];
        for (const [sD, UD, xD] of DD) {
          const DD = [sD, UD, xD];
          this.lastSeenFilled = DD, this.foreseen.delete(DD.join()) || FD.push(DD)
        }
        const kD = this.isHolding(JD);
        for (const sD of FD) {
          if (this.lastFilled = sD, kD && this.pressFilled) {
            this.turn.filled(sD, JD);
            continue
          }
          const DD = this.turn.arrived(sD, JD);
          if (null !== DD) {
            this.pressFilled = kD;
            for (const [JD, FD] of this.foreseen) FD <= DD && this.foreseen.delete(JD)
          }
        }
        this.juice.filled(DD)
      }
      showNext() {
        var DD;
        this.outline.show(null !== (DD = this.aimed) && void 0 !== DD ? DD : this.nextCell.pe(this.lastFilled))
      }
      afterRender(DD) {
        var JD;
        this.turn.look(DD);
        const FD = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === FD ? null : FD.position), this.outline.show(null !== (JD = this.aimed) && void 0 !== JD ? JD : this.nextCell.get())
      }
      isHolding(DD) {
        return null !== this.altMs && DD - this.altMs <= 500
      }
      attemptAltAction(DD) {
        const JD = performance.now();
        if (this.isHolding(JD) || (this.pressFilled = !1), this.altMs = JD, this.pressFilled) return "preventPlacement";
        const FD = this.findAimed(DD);
        if (null !== FD) return this.foreseen.set(FD.join(), JD), this.lastFilled = FD, this.aimed = null, this.showNext(), this.turn.filled(FD, JD), this.pressFilled = !0, "preventPlacement";
        {
          const FD = this.nextCell.get();
          null !== FD && this.turn.tapped(DD, FD, JD)
        }
      }
      holdPressOnEntity() {
        const DD = performance.now();
        this.pressFilled && this.isHolding(DD) && (this.altMs = DD)
      }
      findAimed(DD) {
        return function(DD, JD, FD, kD, sD, UD, xD) {
          const dD = DD.dN(JD),
            uD = null === dD || null === DD.blockNameToBlockId(dD.name, !0) ? null : dD.name,
            pD = DD.getPositionView(JD),
            {
              origin: zD,
              direction: jD
            } = DD.getActionRay(),
            tD = YF(kD, {
              from: zD,
              dir: jD,
              reach: vF(DD, JD),
              solid: FD
            }, (JD => {
              const FD = [kD[JD], kD[JD + 1], kD[JD + 2]];
              return !YJ(sD[kD[JD + 3]], DD.getBlockId(...FD)) && !xD.has(FD.join()) && DD.isBlockInLoadedChunk(...FD) && !gF(FD, pD)
            }), (DD => null === uD || uD === NJ(sD[kD[DD + 3]])), (DD => null !== UD && kD[DD] === UD[0] && kD[DD + 1] === UD[1] && kD[DD + 2] === UD[2]));
          return -1 === tD ? null : [kD[tD], kD[tD + 1], kD[tD + 2]]
        }(this.api, this.localPlayerId, DD, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(DD) {
        const {
          ghostCells: JD
        } = this, [FD, kD, sD] = aJ(this.palette[JD[DD + 3]]);
        return [JD[DD], JD[DD + 1], JD[DD + 2], FD, kD, sD]
      }
    }

    function XF(DD, JD) {
      return JD % 4 !== 3
    }
    class wF {
      constructor(DD) {
        this.api = DD, this.sent = !1
      }
      Yj() {
        this.sent || dD.e.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var WF = FD(3853),
      AF = FD(66278);

    function Dk(DD, JD, FD) {
      const kD = [255 * DD, 255 * JD, 255 * FD],
        [sD, UD, xD] = kD.map((DD => DD + .4 * (255 - DD)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / AF.c,
        maxLifeTime: .55 / AF.c,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * AF.c * AF.c, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...kD, 1],
          maxColor: [sD, UD, xD, 1]
        }, {
          timeFraction: 1,
          minColor: [...kD, 0],
          maxColor: [sD, UD, xD, 0]
        }],
        blendMode: WF.e.Standard
      }
    }
    const Jk = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / AF.c,
      maxLifeTime: .9 / AF.c,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * AF.c * AF.c, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: WF.e.OneOne
    };
    class Fk {
      constructor(DD, JD) {
        this.api = DD, this.localPlayerId = JD, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(DD) {
        if (this.api.particlesEnabled())
          for (const [JD, FD, kD, sD, UD, xD] of DD.slice(0, 3)) {
            const DD = `${sD},${UD},${xD}`;
            let dD = this.chips.get(DD);
            void 0 === dD && (dD = this.api.createParticles(Dk(sD, UD, xD), {
              pos: [JD + .5, FD + .5, kD + .5]
            }), this.chips.set(DD, dD));
            for (let JD = 0; JD < 8; JD++) this.setPoint(JD, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            dD.emitPoints([JD + .5, FD + .5, kD + .5], this.points, 8)
          }
      }
      layerDone(DD) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const JD = DD.length / 3;
        if (0 === JD || !this.api.particlesEnabled()) return;
        const FD = Math.min(JD, 48),
          [kD, sD, UD] = [DD[0] + .5, DD[1] + 1, DD[2] + .5];
        let xD = 0;
        for (let dD = 0; dD < FD; dD++) {
          const uD = 3 * Math.floor(dD * JD / FD);
          for (let JD = 0; JD < 2; JD++) this.setPoint(xD++, DD[uD] + Math.random() - kD, DD[uD + 1] + 1 - sD, DD[uD + 2] + Math.random() - UD, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Jk, {
          pos: [kD, sD, UD]
        }), this.sparkles.emitPoints([kD, sD, UD], this.points, xD)
      }
      dispose() {
        var DD;
        for (const JD of this.chips.values()) JD.stop();
        this.chips.clear(), null === (DD = this.sparkles) || void 0 === DD || DD.stop(), this.sparkles = null
      }
      setPoint(DD, JD, FD, kD, sD) {
        const UD = 4 * DD;
        this.points[UD] = JD, this.points[UD + 1] = FD, this.points[UD + 2] = kD, this.points[UD + 3] = sD
      }
    }
    const kk = "SpecialAction1",
      sk = "KeyY",
      Uk = "KeyX";

    function xk(DD) {
      let {
        placement: JD
      } = DD;
      const FD = (0, uD.i)(QJ, JD.getView()),
        {
          t: kD
        } = (0, zD.I)(),
        {
          isTouchScreen: sD
        } = (0, dD.p)(["isTouchScreen"]),
        xD = (0, UD.useContext)(nD),
        jD = null !== FD,
        yD = jD && !FD.blocked && !FD.waiting;
      if ((0, LD.c)((DD => jD && !DD.repeat && !(0, SD.isTypingInInput)() && !(0, eD.t)() && !sD), (DD => {
          const FD = function(DD, JD, FD) {
            if (DD === Uk) return JD.stop;
            if (DD === sk) return FD ? JD.build : uk;
            return pD.t[kk].includes(DD) ? JD.rotate : null
          }(DD.code, JD, yD);
          null !== FD && (DD.stopPropagation(), FD())
        })), !jD) return null;
      let rD = sD ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return FD.blocked ? rD = "plotsGame:placementOffPlot" : FD.toClear > 0 ? rD = "plotsGame:placementClear" : "placeSpot" !== xD.hint && "placeBuild" !== xD.hint || (rD = null), (0, ED.jsx)(hD.c, {
        placement: "bottom",
        children: (0, ED.jsxs)("div", {
          ref: xD.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, ED.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: kD(ZD(FD.id).displayName.translationKey)
          }), null !== rD && (0, ED.jsx)("div", {
            className: tD()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: FD.refusals > 0
            }),
            children: kD(rD)
          }, FD.refusals), (0, ED.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, ED.jsxs)(tF.h, {
              onClick: JD.rotate,
              children: [(0, ED.jsx)(dk, {
                noaAction: kk
              }), kD("plotsGame:placementRotate")]
            }), (0, ED.jsxs)(tF.S, {
              onClick: JD.stop,
              children: [(0, ED.jsx)(dk, {
                keyCode: Uk
              }), kD("general:cancel")]
            }), (0, ED.jsx)("span", {
              ref: xD.buildRef,
              className: tD()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === xD.hint && yD && sD
              }),
              children: (0, ED.jsxs)(tF.q, {
                disabled: !yD,
                onClick: JD.build,
                children: [(0, ED.jsx)(dk, {
                  keyCode: sk
                }), kD("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function dk(DD) {
      return (0, ED.jsx)(BD.c, {
        className: "PlotsPlacementKey",
        ...DD
      })
    }

    function uk() {}
    var pk = FD(4108),
      zk = FD(39071),
      jk = FD(2772),
      tk = FD(1508);
    const ek = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function yk(DD) {
      let {
        hud: JD
      } = DD;
      const FD = (0, uD.i)(JJ, JD.getPlot()),
        [kD, sD] = (0, UD.useState)(null),
        xD = (0, zk.F)(kD);
      if ("none" === FD[0]) return null;
      const [, dD, pD, zD, jD, eD] = FD;
      return (0, ED.jsx)("div", {
        className: tD()("PlotsPlotBannerContainer", {
          Below: xD
        }),
        children: (0, ED.jsx)(hk, {
          plotX: dD,
          plotZ: pD,
          ownerName: zD,
          ownerId: jD,
          relation: eD,
          plaqueRef: sD
        }, `${dD},${pD}`)
      })
    }

    function hk(DD) {
      var JD, FD;
      let {
        plotX: kD,
        plotZ: sD,
        ownerName: UD,
        ownerId: xD,
        relation: dD,
        plaqueRef: uD
      } = DD;
      const {
        t: pD
      } = (0, zD.I)(), jD = (0, jk.l)("hiddenPlayerNames"), eD = (0, jk.l)("players"), yD = null === xD ? null : null !== (JD = null === (FD = eD.byId[xD]) || void 0 === FD ? void 0 : FD.cosmetics) && void 0 !== JD ? JD : null, hD = pD("plotsGame:plotBannerCoords", {
        x: kD,
        z: sD
      }), GD = "own" === dD || null !== UD;
      return (0, ED.jsxs)("div", {
        ref: uD,
        className: tD()("PlotsPlotBanner", {
          Own: "own" === dD,
          Shared: "shared" === dD
        }),
        role: "status",
        children: [(0, ED.jsxs)("span", {
          className: tD()("PlotsPlotBannerSeal", {
            Face: null !== yD
          }),
          children: [null !== yD && (0, ED.jsx)(pk.b, {
            cosmetics: yD
          }), null === yD && (0, ED.jsx)(rD.e, {
            name: ek[dD]
          })]
        }), (0, ED.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, ED.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === dD && pD("plotsGame:plotBannerYours"), "own" !== dD && null !== UD && pD("plotsGame:plotBannerOwner", {
              name: (0, tk.f)(UD, jD)
            }), !GD && hD]
          }), GD && (0, ED.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [hD, "shared" === dD && (0, ED.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: pD("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const rk = function(DD, JD, FD, kD) {
      let {
        localPlayerId: sD
      } = kD;
      const dD = new sJ;
      let uD = null,
        pD = null,
        zD = null,
        jD = null,
        tD = null,
        eD = null;
      const yD = [];
      return {
        onCreate: DD => {
          uD = new Fk(DD, sD);
          const JD = new DJ;
          pD = new QF(DD, sD, uD, JD), zD = new wJ(DD, sD), jD = new KD(DD, zD), tD = new jF(DD, sD, pD.nextCell), eD = new wF(DD), yD.push((0, xD.M)((0, UD.createElement)(uF, {
            hud: dD,
            guide: tD,
            tracker: JD,
            placement: zD
          }, (0, UD.createElement)(yk, {
            hud: dD
          }), (0, UD.createElement)(MD, {
            journal: jD
          }), (0, UD.createElement)(kF, {
            placement: zD
          }), (0, UD.createElement)(xk, {
            placement: zD
          })), {
            content: (0, UD.createElement)(EF, {
              journal: jD,
              hud: dD,
              guide: tD
            })
          }))
        },
        Yj: () => {
          eD.Yj(), pD.Yj(), zD.Yj(), jD.Yj()
        },
        onPlayerAttemptAltAction: (DD, JD, FD, kD, sD, UD) => {
          if (null !== UD) return void pD.holdPressOnEntity();
          const xD = void 0 === JD ? null : [JD, FD, kD];
          return pD.attemptAltAction(xD)
        },
        onPlayerClickUp: () => {
          pD.endPress()
        },
        onAfterRender: (DD, JD) => {
          zD.afterRender(JD), pD.afterRender(JD), tD.afterRender(JD)
        },
        onClose: () => {
          for (const DD of yD) DD();
          uD.dispose(), pD.dispose(), zD.dispose(), uD = null, pD = null, zD = null, jD = null, tD = null, eD = null
        },
        onReceivedMessageFromServer: (DD, JD) => {
          if ("plotsPlot" === DD) dD.receivePlot(JD);
          else if ("plotsBlueprint" === DD) {
            const DD = JD;
            pD.mj(DD), zD.mj(DD)
          } else "plotsJournal" === DD ? jD.mj(JD) : "plotsJournalOpen" === DD ? jD.openFromServer(JD) : "plotsPreviewEnd" === DD ? zD.endFromServer() : "plotsGuide" === DD ? dD.receiveGuide(JD) : "plotsGuideDone" === DD && dD.receiveGuideDone()
        }
      }
    }
  },
  66278: (DD, JD, FD) => {
    FD.d(JD, {
      c: () => kD,
      g: () => UD
    });
    const kD = 1 / .6,
      sD = {
        kind: "smokePuff"
      };
    class UD {
      constructor(DD, JD, FD) {
        this.style = DD, this.capacity = JD, this.half = FD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, JD, FD) {
        var kD;
        let sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FD === this.lastFrame) return !1;
        if (this.lastFrame = FD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const UD = null !== (kD = this.particles) && void 0 !== kD ? kD : this.make(DD, JD, FD);
        return UD && (UD.moveTo(JD, this.half), UD.emit(sD)), !0
      }
      make(DD, JD, FD) {
        if (FD - this.failedFrame < this.retryFrames && FD >= this.failedFrame) return null;
        const UD = DD.createParticles(function(DD, JD) {
          var FD;
          const [
            [UD, xD, dD],
            [uD, pD, zD]
          ] = DD.colours, [jD, tD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, eD = {
            minColor: [UD, xD, dD, jD],
            maxColor: [uD, pD, zD, tD]
          }, yD = [{
            timeFraction: 0,
            ...eD
          }];
          return DD.hold && yD.push({
            timeFraction: DD.hold,
            ...eD
          }), yD.push({
            timeFraction: 1,
            minColor: [UD, xD, dD, 0],
            maxColor: [uD, pD, zD, 0]
          }), {
            texture: null !== (FD = DD.texture) && void 0 !== FD ? FD : DD.soft ? sD : "square_particle",
            capacity: JD,
            minLifeTime: DD.life[0] / kD,
            maxLifeTime: DD.life[1] / kD,
            minEmitPower: DD.power[0] * kD,
            maxEmitPower: DD.power[1] * kD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * kD * kD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: yD,
            blendMode: DD.blendMode
          }
        }(this.style, this.capacity), {
          pos: JD,
          half: this.half
        });
        return UD.isLive() ? (this.retryFrames = 0, this.particles = UD, UD) : (UD.dispose(), this.failedFrame = FD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42584: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => xD,
      g: () => dD,
      h: () => uD
    });
    const kD = new Map,
      sD = [];

    function UD() {
      for (const DD of sD) DD()
    }

    function xD(DD) {
      var JD;
      return kD.set(DD, (null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : 0) + 1), UD(), () => {
        const JD = kD.get(DD) - 1;
        0 === JD ? kD.delete(DD) : kD.set(DD, JD), UD()
      }
    }

    function dD() {
      return [...kD.keys()]
    }

    function uD(DD) {
      sD.push(DD)
    }
  },
  38221: (DD, JD, FD) => {
    FD.d(JD, {
      A: () => cD,
      C: () => ED,
      G: () => YD,
      I: () => MD,
      L: () => KD,
      M: () => ND,
      d: () => uD,
      e: () => VD,
      i: () => dD,
      l: () => mD,
      o: () => CD,
      r: () => nD,
      u: () => iD,
      w: () => TD
    });
    var kD = FD(27);
    const sD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      UD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      xD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      dD = UD.filter((DD => "docsButton" !== DD)),
      uD = xD.filter((DD => "aiHelperButton" !== DD)),
      pD = "codeEditorTutorials",
      zD = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      jD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let tD = null,
      eD = null;
    const yD = new Set,
      hD = new Set;
    let rD = null;
    const GD = new Set,
      BD = new Set;

    function LD() {
      BD.forEach((DD => {
        DD()
      }))
    }

    function SD() {
      if (!tD) {
        const DD = kD.h.getItem(pD);
        tD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return tD
    }

    function fD(DD) {
      const JD = SD();
      JD[DD] || (tD = {
        ...JD,
        [DD]: !0
      }, kD.h.setItem(pD, tD))
    }

    function nD(DD) {
      return "docsOverview" === DD ? UD : "aiHelperOverview" === DD ? xD : eD ? sD[eD] : []
    }

    function qD(DD) {
      return ("worldCodeButton" !== DD || !SD().worldCodeIntroShown) && !GD.has(DD)
    }

    function ID(DD) {
      var JD;
      return (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD ? rD.stepsDone : yD
    }

    function cD(DD, JD) {
      if (! function(DD) {
          return rD ? rD.name === DD : "welcome" === DD
        }(DD) || !qD(JD) || ID(DD).has(JD)) return !1;
      if (rD) return !0;
      const FD = zD[JD];
      return FD ? !SD()[FD] || hD.has(JD) : !SD()[jD[DD]]
    }

    function CD(DD) {
      var JD;
      return null !== (JD = nD(DD).find((JD => cD(DD, JD)))) && void 0 !== JD ? JD : null
    }

    function ZD(DD) {
      var JD;
      fD(jD[DD]), (null === (JD = rD) || void 0 === JD ? void 0 : JD.name) === DD && (rD = null)
    }

    function VD(DD) {
      const JD = (rD ? [rD.name] : ["welcome", "docsOverview"]).find((JD => CD(JD) === DD));
      if (!JD) return;
      ID(JD).add(DD);
      const FD = zD[DD];
      FD && (fD(FD), rD || hD.add(DD)), null === CD(JD) && ZD(JD), LD()
    }

    function bD(DD, JD) {
      const FD = nD(DD),
        kD = ID(DD);
      for (let sD = FD.indexOf(JD) - 1; sD >= 0; sD--)
        if (kD.has(FD[sD]) && qD(FD[sD])) return FD[sD];
      return null
    }

    function TD(DD, JD) {
      return null !== bD(DD, JD)
    }

    function iD(DD, JD) {
      const FD = bD(DD, JD);
      FD && (ID(DD).delete(FD), LD())
    }

    function mD(DD) {
      ZD(DD), "welcome" === DD && nD("welcome").forEach((DD => {
        const JD = zD[DD];
        JD && fD(JD)
      })), LD()
    }

    function KD(DD) {
      rD = {
        name: DD,
        stepsDone: new Set
      }, LD()
    }

    function ED() {
      (rD || 0 !== yD.size || 0 !== hD.size) && (rD = null, yD.clear(), hD.clear(), LD())
    }

    function YD(DD, JD) {
      const FD = JD ? DD : eD === DD ? null : eD;
      FD !== eD && (eD = FD, LD())
    }

    function MD(DD, JD) {
      GD.has(DD) === JD && (JD ? GD.delete(DD) : GD.add(DD), LD())
    }

    function ND(DD) {
      return BD.add(DD), () => {
        BD.delete(DD)
      }
    }
  },
  66833: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => xD,
      h: () => jD
    });
    var kD = FD(12684),
      sD = FD(12720),
      UD = FD(12728);
    const xD = [0, 0, 0, 1, 1, 1],
      dD = (0, sD.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      uD = (0, sD.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      pD = (0, sD.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      zD = [0, 1, 2, 3].map((DD => (0, sD.e)((0, sD.n)([
        [3, 2, 0, 5, 7, 3]
      ], DD))));

    function jD(DD) {
      const {
        Cr: JD,
        model: FD,
        blockModel: sD,
        meta: jD
      } = kD.h[DD];
      return void 0 !== JD ? JD : "CentreCross" === FD ? dD : null !== sD && void 0 !== sD && sD.startsWith("torch") ? jD.halfblockPlacement === UD.c.side ? zD[jD.rot - 1] : jD.halfblockPlacement === UD.c.top ? pD : uD : xD
    }
  },
  42345: (DD, JD, FD) => {
    function kD(DD, JD) {
      return null === DD || null === JD ? DD === JD : DD[0] === JD[0] && DD[1] === JD[1] && DD[2] === JD[2]
    }

    function sD(DD) {
      return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
    }
    FD.d(JD, {
      c: () => sD,
      f: () => kD
    })
  },
  42404: (DD, JD, FD) => {
    function kD(DD) {
      return DD.includes("Leaf Bed")
    }

    function sD(DD) {
      return / Bed(?: Head)?(?:\||$)/.test(DD) && !kD(DD)
    }

    function UD(DD) {
      return DD.includes(" Strongbed")
    }

    function xD(DD) {
      return kD(DD) || sD(DD) || UD(DD)
    }
    FD.d(JD, {
      c: () => xD,
      g: () => kD,
      i: () => UD,
      j: () => sD
    })
  },
  42398: (DD, JD, FD) => {
    FD.d(JD, {
      b: () => dD
    });
    var kD = FD(42404),
      sD = FD(12684);
    let UD = null;

    function xD() {
      if (null !== UD) return UD;
      const DD = [],
        JD = [],
        FD = [],
        xD = [];
      for (const UD of Object.keys(sD.k))(0, kD.g)(UD) ? DD.push(UD) : (0, kD.j)(UD) && JD.push(UD), (0, kD.i)(UD) && FD.push(UD), (UD.includes(" Bed Head") || UD.includes(" Strongbed Head")) && xD.push(UD);
      return UD = {
        leafBeds: DD,
        woolBeds: JD,
        strongBeds: FD,
        beds: [...DD, ...JD, ...FD],
        bedHeads: xD
      }, UD
    }
    const dD = {
      get leafBeds() {
        return xD().leafBeds
      },
      get woolBeds() {
        return xD().woolBeds
      },
      get strongBeds() {
        return xD().strongBeds
      },
      get beds() {
        return xD().beds
      },
      get bedHeads() {
        return xD().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66759: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);