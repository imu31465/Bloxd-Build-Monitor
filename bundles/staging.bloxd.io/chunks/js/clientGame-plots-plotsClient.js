export const id = 29;
export const ids = [29];
export const modules = {
  37987: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => PY,
      g: () => LY,
      k: () => mY,
      m: () => oY
    });
    var lY = bY(1391),
      HY = bY.n(lY),
      vY = bY(64),
      qY = bY(84),
      BY = bY(1794),
      VY = bY(1900),
      yY = bY(1792),
      pY = bY(1598),
      ZY = bY(1517),
      fY = bY(37989),
      CY = bY(1418);

    function oY(YY) {
      const [QY, bY] = (0, vY.useState)((() => (0, fY.o)(YY)));
      return (0, vY.useEffect)((() => (bY((0, fY.o)(YY)), (0, fY.L)((() => {
        bY((0, fY.o)(YY))
      })))), [YY]), QY
    }

    function FY(YY, QY) {
      "function" === typeof YY ? YY(QY) : YY && (YY.current = QY)
    }

    function xY(YY) {
      let {
        tutorial: QY,
        step: bY,
        enabled: lY = !0
      } = YY;
      const HY = oY(QY);
      return lY && HY === bY
    }

    function KY(YY, QY) {
      const bY = (0, fY.s)(YY),
        lY = bY.indexOf(QY);
      return !bY.slice(lY + 1).some((QY => (0, fY.y)(YY, QY)))
    }

    function eY(YY, QY, bY, lY) {
      let {
        tutorial: HY,
        step: vY,
        waitForClick: qY = !1,
        onPrevious: BY
      } = YY;
      const VY = QY && (0, fY.x)(HY, vY),
        yY = QY && !KY(HY, vY),
        ZY = qY ? lY : bY;
      let CY = null;
      VY ? CY = () => {
        null === BY || void 0 === BY || BY(), (0, fY.v)(HY, vY)
      } : yY && (CY = () => {
        (0, fY.k)(HY)
      }), (0, pY.s)("popup", null !== ZY && void 0 !== ZY ? ZY : bY, CY, QY && null !== ZY, null, VY ? void 0 : "controller:menusSkipTutorial")
    }

    function DY(YY) {
      let {
        tutorial: QY,
        step: bY,
        text: lY,
        waitForClick: HY = !1,
        onPrevious: vY
      } = YY;
      const {
        t: qY
      } = (0, ZY.B)(), BY = KY(QY, bY);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialStepText",
          children: lY
        }), (0, CY.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, fY.x)(QY, bY) && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === vY || void 0 === vY || vY(), (0, fY.v)(QY, bY)
            },
            children: qY("tutorial:back")
          }), !HY && (0, CY.jsx)(VY.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.h)(bY)
            },
            padDefaultFocus: !0,
            children: qY(BY ? "tutorial:done" : "tutorial:next")
          }), !BY && (0, CY.jsx)(VY.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, fY.k)(QY)
            },
            children: qY("tutorial:skip")
          })]
        })]
      })
    }
    const GY = 6;

    function AY(YY) {
      let {
        rect: QY,
        margin: bY
      } = YY;
      const lY = Math.max(0, QY.top - bY),
        HY = QY.bottom + bY,
        vY = Math.max(0, QY.left - bY),
        qY = QY.right + bY;
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: HY,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: 0,
            width: vY,
            height: HY - lY
          }
        }), (0, CY.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: lY,
            left: qY,
            right: 0,
            height: HY - lY
          }
        })]
      })
    }

    function LY(YY) {
      let {
        target: QY,
        placement: bY,
        boxRef: lY,
        className: VY,
        spotlight: pY = !0,
        spotlightMargin: ZY = GY,
        children: fY
      } = YY;
      const {
        getArrowProps: oY,
        getTooltipProps: FY,
        setTooltipRef: xY,
        setTriggerRef: KY,
        update: eY
      } = (0, BY.e)({
        placement: bY,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ZY]
      });
      (0, vY.useLayoutEffect)((() => {
        KY(QY)
      }), [QY, KY]);
      const DY = function(YY, QY) {
        const [bY, lY] = (0, vY.useState)(null);
        return (0, vY.useEffect)((() => {
          if (!QY || !YY) return void lY(null);
          let bY = 0,
            HY = null;
          const vY = () => {
            const QY = YY.getBoundingClientRect();
            HY && QY.left === HY.left && QY.top === HY.top && QY.width === HY.width && QY.height === HY.height || (HY = QY, lY(QY)), bY = requestAnimationFrame(vY)
          };
          return vY(), () => {
            cancelAnimationFrame(bY)
          }
        }), [YY, QY]), bY
      }(QY, pY);
      (0, vY.useEffect)((() => {
        null === eY || void 0 === eY || eY()
      }), [DY, eY]), (0, vY.useEffect)((() => {
        if (pY || !QY || !eY) return;
        const YY = new ResizeObserver((() => {
          eY()
        }));
        return YY.observe(QY), QY.parentElement && YY.observe(QY.parentElement), () => {
          YY.disconnect()
        }
      }), [QY, pY, eY]), (0, vY.useEffect)((() => {
        pY && (null === QY || void 0 === QY || QY.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [QY, pY]);
      const LY = (0, vY.useCallback)((YY => {
        xY(YY), lY && (lY.current = YY)
      }), [xY, lY]);
      return (0, qY.createPortal)((0, CY.jsxs)(CY.Fragment, {
        children: [DY && (0, CY.jsx)(AY, {
          rect: DY,
          margin: ZY
        }), (0, CY.jsxs)("div", {
          ref: LY,
          ...FY({
            className: HY()("tooltip-container SmallTextLight TutorialStep", VY)
          }),
          children: [fY, (0, CY.jsx)("div", {
            ...oY({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, yY.j)())
    }
    const mY = (0, vY.forwardRef)((function(YY, QY) {
      let {
        placement: bY = "right",
        children: lY,
        ...HY
      } = YY;
      const qY = xY(HY),
        BY = (0, vY.useRef)(null),
        VY = (0, vY.useRef)(null);
      eY(HY, qY, BY, VY);
      const [yY, pY] = (0, vY.useState)(null), ZY = lY.ref, fY = (0, vY.useCallback)((YY => {
        VY.current = YY, pY(YY), FY(QY, YY), FY(ZY, YY)
      }), [QY, ZY]);
      return (0, CY.jsxs)(CY.Fragment, {
        children: [(0, vY.cloneElement)(lY, {
          ref: fY
        }), qY && (0, CY.jsx)(LY, {
          target: yY,
          placement: bY,
          boxRef: BY,
          children: (0, CY.jsx)(DY, {
            ...HY
          })
        })]
      })
    }));

    function PY(YY) {
      const QY = xY(YY),
        bY = (0, vY.useRef)(null);
      return eY(YY, QY, bY, null), QY ? (0, qY.createPortal)((0, CY.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, CY.jsx)("div", {
          ref: bY,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, CY.jsx)(DY, {
            ...YY
          })
        })
      }), (0, yY.j)()) : null
    }
  },
  66111: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY,
      g: () => VY,
      k: () => qY,
      n: () => yY,
      o: () => pY
    });
    var lY = bY(66116),
      HY = bY(65589);
    const vY = .35,
      qY = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      BY = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      VY = [.95, .2, .15];
    class yY {
      constructor() {
        this.groups = []
      }
      add(YY, QY, bY, HY, vY) {
        let qY = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : lY.d;
        for (const lY of this.groups)
          if (fY(lY, HY, vY)) return lY.cells.push(YY, QY, bY), void lY.boxes.push(qY);
        this.groups.push({
          rgb: HY,
          look: vY,
          cells: [YY, QY, bY],
          boxes: [qY]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class pY {
      constructor(YY) {
        this.api = YY, this.shown = []
      }
      show(YY) {
        const QY = [];
        for (const bY of YY) {
          const YY = this.shown.findIndex((YY => {
            let {
              group: QY
            } = YY;
            return fY(QY, bY.rgb, bY.look) && CY(QY, bY)
          })); - 1 === YY ? QY.push(this.build(bY)) : (QY.push(this.shown[YY]), this.shown.splice(YY, 1))
        }
        this.dispose(), this.shown = QY
      }
      dispose() {
        for (const {
            meshes: YY
          }
          of this.shown)
          for (const QY of YY) this.api.disposeGameMesh(QY);
        this.shown = []
      }
      build(YY) {
        const {
          rgb: QY,
          look: bY,
          boxes: lY
        } = YY, qY = [QY[0] + (1 - QY[0]) * vY, QY[1] + (1 - QY[1]) * vY, QY[2] + (1 - QY[2]) * vY], BY = [this.buildMesh(YY.cells, QY, bY.alpha, ((YY, QY, HY, vY) => {
          ZY(YY, QY, HY, lY[vY], bY.size, !1)
        })), this.buildMesh(YY.cells, qY, bY.alpha, ((YY, QY, HY, vY) => {
          ZY(YY, QY, HY, lY[vY], bY.size, !0)
        }))];
        return bY.crossed && BY.push(this.buildMesh(YY.cells, QY, .9, ((YY, QY, lY) => {
          (0, HY.i)(YY, QY, lY, bY.size + .01, .12)
        }))), {
          group: YY,
          meshes: BY
        }
      }
      buildMesh(YY, QY, bY, lY) {
        const HY = [YY[0], YY[1], YY[2]],
          vY = [],
          qY = [];
        for (let BY = 0; BY < YY.length; BY += 3) lY(vY, qY, [YY[BY] - HY[0] + .5, YY[BY + 1] - HY[1] + .5, YY[BY + 2] - HY[2] + .5], BY / 3);
        return this.api.createGameMesh({
          positions: vY,
          indices: qY
        }, {
          rgb: [QY[0], QY[1], QY[2]],
          alpha: bY
        }, HY)
      }
    }

    function ZY(YY, QY, bY, lY, vY, qY) {
      for (let BY = 0; BY < lY.length; BY += 6) {
        const VY = [0, 0, 0],
          yY = [0, 0, 0];
        for (let YY = 0; YY < 3; YY++) VY[YY] = bY[YY] + ((lY[BY + YY] + lY[BY + YY + 3]) / 2 - .5) * vY, yY[YY] = (lY[BY + YY + 3] - lY[BY + YY]) * vY;
        (0, HY.d)(YY, QY, VY, yY, qY)
      }
    }

    function fY(YY, QY, bY) {
      return YY.rgb[0] === QY[0] && YY.rgb[1] === QY[1] && YY.rgb[2] === QY[2] && YY.look === bY
    }

    function CY(YY, QY) {
      if (YY.cells.length !== QY.cells.length) return !1;
      for (let bY = 0; bY < YY.cells.length; bY++)
        if (YY.cells[bY] !== QY.cells[bY]) return !1;
      return YY.boxes.every(((YY, bY) => YY === QY.boxes[bY]))
    }
  },
  66120: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => xl
    });
    const lY = [0, 90, 180, 270],
      HY = "plotsBlueprintRequest";
    var vY = bY(64),
      qY = bY(4196),
      BY = bY(16),
      VY = bY(1897),
      yY = bY(2520),
      pY = bY(1517),
      ZY = bY(1391),
      fY = bY.n(ZY),
      CY = bY(2092),
      oY = bY(42154),
      FY = bY(41701),
      xY = bY(1813),
      KY = bY(2676),
      eY = bY(2506),
      DY = bY(6048),
      GY = bY(2297);

    function AY() {}
    const LY = (0, vY.createContext)({
      hint: null,
      journalRef: AY,
      placementCardRef: AY,
      buildRef: AY
    });
    var mY = bY(18);
    const PY = [
        ["farm_hut", "farm_house", "farm_barn"],
        ["rusticHome_tent", "rusticHome_cabin", "rusticHome_house"],
        ["market_stand", "market_stall", "market_shop"],
        ["castle_wall", "castle_gate", "castle_tower"]
      ],
      rY = {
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
      jY = ["small", "medium", "large"].flatMap((YY => PY.flat().filter((QY => rY[QY].tier === YY))));

    function cY(YY) {
      return rY[YY]
    }
    const hY = new Map(PY.flatMap((YY => YY.slice(1).map(((QY, bY) => [QY, YY[bY]])))));

    function wY(YY) {
      var QY;
      return null !== (QY = hY.get(YY)) && void 0 !== QY ? QY : null
    }
    const dY = {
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

    function gY(YY, QY) {
      const bY = new Set(YY),
        lY = function(YY) {
          const QY = new Set(YY);
          return new Set(jY.filter((YY => {
            const bY = wY(YY);
            return null === bY || QY.has(bY)
          })))
        }(bY);
      return jY.map((YY => {
        const HY = YY === QY;
        if (bY.has(YY)) return {
          id: YY,
          active: HY,
          note: null,
          state: "completed",
          unlockedBy: null
        };
        const vY = dY[YY],
          qY = void 0 === vY || vY.firstBuild && bY.size > 0 ? null : vY.key;
        return lY.has(YY) ? {
          id: YY,
          active: HY,
          note: qY,
          state: "open",
          unlockedBy: null
        } : {
          id: YY,
          active: HY,
          note: qY,
          state: "locked",
          unlockedBy: wY(YY)
        }
      }))
    }
    const zY = "plotsJournalChanged";
    class iY {
      constructor(YY, QY) {
        this.api = YY, this.placement = QY, this.pages = null, this.openRequested = null, this.openedOffered = !1, this.reported = new Set, this.onOpened = () => {
          this.placement.stop(), this.HZ(this.openedOffered ? "journal_offered" : "journal_opened"), this.openedOffered = !1
        }, this.build = YY => {
          this.placement.start(YY), (0, qY.r)()
        }, this.putAway = () => {
          this.api.sendMessageToServer(HY, {
            plotsBlueprintAction: "plotsCancel"
          })
        }
      }
      getPages() {
        return this.pages
      }
      eZ(YY) {
        let [, QY, bY] = YY;
        this.pages = gY(QY, bY), mY.n.Rp(zY, this.pages, !0)
      }
      openFromServer(YY) {
        let [, QY] = YY;
        this.openRequested = QY, this.AZ()
      }
      AZ() {
        const YY = this.openRequested;
        null === YY || BY.d.get("loadingOverlayVisible") || (this.openRequested = null, null === this.pages || (0, CY.w)() || (0, GY.isTypingInInput)() || null !== this.placement.getView() || (this.openedOffered = YY, (0, qY.J)()))
      }
      HZ(YY) {
        this.reported.has(YY) || (this.reported.add(YY), this.api.sendMessageToServer(HY, {
          plotsBlueprintAction: "plotsReport",
          plotsReportStep: YY
        }))
      }
    }
    var uY = bY(1418);
    const OY = "KeyJ";

    function WY(YY) {
      let {
        journal: QY
      } = YY;
      const bY = (0, VY.f)(zY, QY.getPages()),
        {
          isTouchScreen: lY
        } = (0, BY.o)(["isTouchScreen"]),
        {
          t: HY
        } = (0, pY.B)(),
        yY = (0, vY.useContext)(LY),
        ZY = null !== bY;
      return (0, vY.useEffect)((() => ZY ? (0, oY.e)(OY) : void 0), [ZY]), (0, DY.b)((YY => ZY && YY.code === OY && !YY.repeat && !(0, GY.isTypingInInput)()), (YY => {
        (0, CY.S)(YY, !0, qY.J)
      })), null === bY ? null : (0, uY.jsx)(FY.g, {
        placement: "topRight",
        children: (0, uY.jsx)("div", {
          className: "PlotsJournalButtonContainer",
          children: (0, uY.jsxs)("button", {
            ref: yY.journalRef,
            type: "button",
            className: fY()("PlotsJournalButton SmallTextBold", {
              Touch: lY
            }),
            onClick: qY.J,
            children: [(0, uY.jsx)("span", {
              className: "PlotsJournalButtonIcon",
              children: (0, uY.jsx)(KY.d, {
                itemName: "Book",
                amount: 0
              })
            }), HY("plotsGame:journalButton"), !lY && (0, uY.jsx)(eY.b, {
              className: "PlotsJournalButtonKey",
              keyCode: OY
            }), "openJournal" === yY.hint && (0, uY.jsx)(xY.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon HandLeftAnim PlotsJournalButtonHand"
            })]
          })
        })
      })
    }
    var tY = bY(12541);
    const EY = [0, 90, 180, 270],
      UY = /^(meta\|rot\d)\|([lrud]+)$/,
      NY = "nesw",
      IY = /^meta\|([nesw]*)\|?(Stacked)?$/,
      sY = function(YY) {
        const QY = new WeakMap;
        return (bY, lY) => {
          let HY = QY.get(bY);
          return void 0 === HY && (HY = YY(bY, lY), QY.set(bY, HY)), HY
        }
      }((YY => new nY(YY)));
    class nY {
      constructor(YY) {
        this.blockMetadata = YY, this.blockIdMappings = new Map, this.maxBlockId = void 0;
        const QY = new Set(Object.keys(YY).map((QY => YY[QY].id)));
        QY.add(0), this.maxBlockId = Math.max(...QY)
      }
      static
      for (YY) {
        return sY(YY)
      }
      getBlockIdMapping(YY, QY) {
        const bY = this.getBlockIdMappingKey(YY, QY);
        let lY = this.blockIdMappings.get(bY);
        return void 0 === lY && EY.includes(YY) && (lY = this.createBlockIdMapping(this.blockMetadata, this.maxBlockId, YY, QY), this.blockIdMappings.set(bY, lY)), lY
      }
      turnBlockId(YY, QY, bY) {
        return this.mapBlockId(this.blockMetadata[YY], QY, this.getRotationMapping(QY, bY), bY)
      }
      getBlockIdMappingKey(YY, QY) {
        return `r${YY}|m${Number(QY)}`
      }
      createBlockIdMapping(YY, QY, bY, lY) {
        const HY = new Uint16Array(QY + 1),
          vY = this.getRotationMapping(bY, lY);
        for (const qY in YY) {
          const QY = YY[qY];
          HY[QY.id] = this.mapBlockId(QY, bY, vY, lY)
        }
        return HY
      }
      getRotationMapping(YY, QY) {
        const bY = Math.round(YY / 90),
          lY = new Uint8Array(4);
        for (let HY = 0; HY < 4; HY++) lY[HY] = (4 + HY - bY) % 4;
        if (QY) {
          let YY = lY[0];
          lY[0] = lY[1], lY[1] = YY, YY = lY[2], lY[2] = lY[3], lY[3] = YY
        }
        return lY
      }
      mapBlockId(YY, QY, bY, lY) {
        var HY;
        const {
          blockMetadata: vY
        } = this, qY = Math.round(QY / 90), {
          id: BY,
          meta: VY
        } = YY, {
          rot: yY,
          rootName: pY,
          metaStr: ZY
        } = VY;
        let fY;
        const [, CY, oY] = null !== (HY = IY.exec(ZY)) && void 0 !== HY ? HY : [];
        if (void 0 !== CY) {
          var FY, xY;
          fY = null !== (FY = null === (xY = vY[`${pY}|meta|${[NY.split("").filter(((YY,QY)=>CY.split("").some((YY=>{const bY=NY.indexOf(YY);return((lY?3-bY:bY)+qY)%4===QY})))).join(""),oY].filter(Boolean).join("|")}`]) || void 0 === xY ? void 0 : xY.id) && void 0 !== FY ? FY : BY
        } else if (null === yY) fY = BY;
        else {
          var KY, eY, DY;
          const YY = bY[yY - 1] + 1;
          let QY = ZY.replace(`rot${yY}`, `rot${YY}`);
          lY && VY.stairsCorner && (QY = QY.replace(/(Left|Right)$/, (YY => "Left" === YY ? "Right" : "Left"))), lY && "Chest" === pY && (QY = QY.replace(/\|(left|right)$/, ((YY, QY) => "left" === QY ? "|right" : "|left"))), lY && "door" === (null === (KY = vY[pY]) || void 0 === KY ? void 0 : KY.model) && (QY = QY.endsWith("|right") ? QY.slice(0, -6) : `${QY}|right`);
          const HY = UY.exec(QY);
          if (lY && null !== HY) {
            const YY = "lrud".split("").filter((YY => HY[2].includes("l" === YY ? "r" : "r" === YY ? "l" : YY)));
            QY = `${HY[1]}|${YY.join("")}`
          }
          const qY = `${pY}|${QY}`;
          if (fY = null !== (eY = null === (DY = vY[qY]) || void 0 === DY ? void 0 : DY.id) && void 0 !== eY ? eY : null, null === fY) {
            const YY = vY[pY];
            fY = YY.rootMetaDesc === qY ? YY.id : BY
          }
        }
        return fY
      }
    }

    function MY(YY, QY, bY) {
      let {
        xRotationMappedOrigin: lY,
        shouldSwapXZ: HY
      } = bY;
      const vY = HY ? QY : YY;
      return null === lY ? vY : lY - vY
    }

    function aY(YY, QY, bY) {
      let {
        zRotationMappedOrigin: lY,
        shouldSwapXZ: HY
      } = bY;
      const vY = HY ? YY : QY;
      return null === lY ? vY : lY - vY
    }
    const XY = {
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
      TY = new Map;

    function RY(YY, QY) {
      const bY = `${YY}|${QY}`;
      let lY = TY.get(bY);
      if (void 0 === lY) {
        const {
          size: HY,
          palette: vY,
          layers: qY
        } = XY[YY], BY = 90 === QY || 270 === QY, [VY, yY] = BY ? [HY[2], HY[0]] : [HY[0], HY[2]], pY = function(YY, QY, bY) {
          let lY = null,
            HY = null,
            vY = !1;
          switch (YY) {
            case 0:
              break;
            case 90:
              lY = QY - 1, vY = !0;
              break;
            case 180:
              lY = QY - 1, HY = bY - 1;
              break;
            case 270:
              HY = bY - 1, vY = !0;
              break;
            default:
              throw new Error(`Invalid rotation: ${YY}`)
          }
          return {
            xRotationMappedOrigin: lY,
            zRotationMappedOrigin: HY,
            shouldSwapXZ: vY
          }
        }(QY, VY, yY), ZY = nY.for(tY.f), fY = vY.map((YY => (0, tY.e)(ZY.turnBlockId((0, tY.h)(YY), QY, !1)))), CY = [];
        qY.forEach(((YY, QY) => {
          YY.split(" ").forEach(((YY, bY) => {
            for (let lY = 0; lY < YY.length; lY++)
              if ("." !== YY[lY]) {
                const HY = [MY(lY, bY, pY), QY, aY(lY, bY, pY)];
                CY.push({
                  offset: HY,
                  block: fY[YY.charCodeAt(lY) - "a".charCodeAt(0)]
                })
              }
          }))
        })), lY = {
          size: [VY, HY[1], yY],
          cells: CY
        }, TY.set(bY, lY)
      }
      return lY
    }
    const SY = "plotsBuildProgressChanged",
      JY = new Map;

    function kY(YY, QY, bY) {
      let lY = 0,
        HY = 0;
      return function(YY) {
        let QY = JY.get(YY);
        if (void 0 === QY) {
          const lY = [];
          for (const {
              offset: QY
            }
            of RY(YY, 0).cells) {
            var bY;
            lY[QY[1]] = (null !== (bY = lY[QY[1]]) && void 0 !== bY ? bY : 0) + 1
          }
          QY = lY, JY.set(YY, QY)
        }
        return QY
      }(YY).forEach(((YY, bY) => {
        lY += YY, bY > QY && (HY += YY)
      })), {
        id: YY,
        filled: lY - HY - bY,
        total: lY
      }
    }
    class YQ {
      constructor() {
        this.shown = null, this.topOpen = 0, this.progress = null
      }
      get() {
        return this.progress
      }
      show(YY) {
        this.shown = YY, this.topOpen = 0, null === YY && this.Rp(null)
      }
      update(YY, QY, bY) {
        const lY = this.shown;
        null !== lY && (YY >= QY && (this.topOpen = bY), this.Rp(kY(lY.id, QY - lY.y, YY >= QY ? bY : this.topOpen + bY)))
      }
      Rp(YY) {
        const QY = this.progress;
        (null === YY || void 0 === YY ? void 0 : YY.id) === (null === QY || void 0 === QY ? void 0 : QY.id) && (null === YY || void 0 === YY ? void 0 : YY.filled) === (null === QY || void 0 === QY ? void 0 : QY.filled) && (null === YY || void 0 === YY ? void 0 : YY.total) === (null === QY || void 0 === QY ? void 0 : QY.total) || (this.progress = YY, mY.n.Rp(SY, YY, !0))
      }
    }
    const QQ = "plotsPlotChanged",
      bQ = "plotsGuideChanged",
      lQ = "plotsGuideDone";
    class HQ {
      constructor() {
        this.plot = ["none"], this.guide = ["none"]
      }
      getPlot() {
        return this.plot
      }
      receivePlot(YY) {
        this.plot = YY, mY.n.Rp(QQ, YY, !0)
      }
      getGuide() {
        return this.guide
      }
      receiveGuide(YY) {
        this.guide = YY, mY.n.Rp(bQ, YY, !0)
      }
      receiveGuideDone() {
        mY.n.Rp(lQ, void 0, !0)
      }
    }
    var vQ = bY(1598),
      qQ = bY(66038),
      BQ = bY(37987),
      VQ = bY(1929);

    function yQ(YY) {
      let {
        onSkip: QY,
        className: bY
      } = YY;
      const {
        t: lY
      } = (0, pY.B)();
      return (0, uY.jsx)("button", {
        type: "button",
        className: fY()("PlotsGuideSkipButton", bY),
        ...(0, VQ.i)(QY, "pointerup"),
        children: lY("tutorial:skip")
      })
    }

    function pQ(YY) {
      let {
        target: QY,
        placement: bY,
        spotlight: lY = null,
        children: HY
      } = YY;
      const {
        t: qY
      } = (0, pY.B)(), BY = (0, vY.useRef)(QY);
      return BY.current = QY, (0, vQ.s)("popup", BY, null === lY ? null : lY.onSkip, null !== lY, null, "controller:menusSkipTutorial"), (0, uY.jsxs)(BQ.g, {
        target: QY,
        placement: bY,
        className: fY()("PlotsGuideBubble", {
          Passive: null === lY
        }),
        spotlight: null !== lY,
        spotlightMargin: 30,
        children: [(0, uY.jsxs)("div", {
          className: "PlotsGuideBubbleHeader",
          children: [(0, uY.jsx)("img", {
            className: "PlotsGuideBubblePortrait",
            src: qQ,
            alt: "",
            draggable: !1
          }), (0, uY.jsx)("span", {
            className: "PlotsGuideBubbleSpeaker",
            children: qY("plotsGame:maverickName")
          }), null !== lY && (0, uY.jsx)(yQ, {
            onSkip: lY.onSkip
          })]
        }), (0, uY.jsx)("p", {
          className: "PlotsGuideBubbleText",
          children: HY
        })]
      })
    }

    function ZQ(YY) {
      let {
        className: QY,
        icon: bY,
        title: lY,
        children: HY
      } = YY;
      return (0, uY.jsxs)("div", {
        className: fY()("PlotsCard", QY),
        role: "status",
        "data-passing-over-row": "",
        children: [(0, uY.jsx)("span", {
          className: "PlotsCardIcon",
          children: (0, uY.jsx)(xY.e, {
            name: bY
          })
        }), (0, uY.jsxs)("div", {
          className: "PlotsCardBody",
          children: [(0, uY.jsx)("div", {
            className: "PlotsCardTitle SmallTextBold",
            children: lY
          }), HY]
        })]
      })
    }

    function fQ(YY) {
      let {
        progress: QY,
        goal: bY
      } = YY;
      const lY = Math.min(QY, bY);
      return (0, uY.jsxs)("div", {
        className: "PlotsProgress",
        children: [(0, uY.jsx)("div", {
          className: "PlotsProgressBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": bY,
          "aria-valuenow": lY,
          children: (0, uY.jsx)("div", {
            className: "PlotsProgressBarFill",
            style: {
              transform: `scaleX(${lY/bY})`
            }
          })
        }), (0, uY.jsxs)("span", {
          className: "PlotsProgressCount",
          children: [lY, "/", bY]
        })]
      })
    }

    function CQ(YY) {
      let {
        progress: QY,
        guide: bY
      } = YY;
      const {
        t: lY
      } = (0, pY.B)(), {
        isTouchScreen: HY
      } = (0, BY.o)(["isTouchScreen"]), vY = QY.filled < 5;
      return (0, uY.jsxs)(uY.Fragment, {
        children: [(vY || QY.total - QY.filled <= 5) && (0, uY.jsx)("div", {
          className: "PlotsGuideHandLayer",
          children: (0, uY.jsx)("div", {
            ref: bY.bindHand,
            className: "PlotsGuideHand",
            children: (0, uY.jsx)(xY.e, {
              name: "hand-point-left",
              className: "SmallTextBold TouchTutorialIcon"
            })
          })
        }), (0, uY.jsx)(FY.g, {
          placement: "bottom",
          children: (0, uY.jsxs)(ZQ, {
            icon: "hammer",
            title: lY(cY(QY.id).displayName.translationKey),
            children: [vY && (0, uY.jsx)("div", {
              className: "PlotsCardHint SmallTextLight",
              children: HY ? lY("plotsGame:guideBuildTouch") : oQ(lY)
            }), (0, uY.jsx)(fQ, {
              progress: QY.filled,
              goal: QY.total
            })]
          })
        })]
      })
    }

    function oQ(YY) {
      const QY = yY.v["alt-fire"][0];
      return "Mouse3" === QY ? YY("plotsGame:guideBuildRightClick") : YY("plotsGame:guideBuildKeys", {
        key: (0, yY.l)(QY)
      })
    }

    function FQ() {
      return (0, uY.jsx)("div", {
        className: "PlotsGuideDragHand",
        children: (0, uY.jsx)(xY.e, {
          name: "hand-back-point-up",
          className: "SmallTextBold TouchTutorialIcon"
        })
      })
    }
    var xQ = bY(1393),
      KQ = bY(1406),
      eQ = bY(1626),
      DQ = bY(5098),
      GQ = bY(45544),
      AQ = bY(44673),
      LQ = bY(44454),
      mQ = bY(41974),
      PQ = bY(12582),
      rQ = bY(12602),
      jQ = bY(446),
      cQ = bY(44354);
    const hQ = new Map([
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
      wQ = [...mQ.c.blockRemoveActionRoots, ...LQ.e, ...PQ.i, "Board", "Code Block", "Custom Lobby Block"],
      dQ = /^(open|closed|(inner|outer)(Left|Right)|Stacked|books\d+|Roots|\w*GrassRoots|Growing|FreshlyGrown|empty|full)$/;
    let gQ = null;

    function zQ() {
      return gQ ??= function() {
        const YY = iQ(),
          QY = Math.max(...YY.map((YY => tY.f[YY].id))) + 1,
          bY = new Int32Array(QY),
          lY = new Int32Array(QY),
          HY = new Uint8Array(QY).fill(1),
          vY = new Uint8Array(QY),
          qY = new Uint8Array(QY),
          BY = new Array(QY).fill("Air"),
          VY = new Map,
          yY = YY => {
            let QY = VY.get(YY);
            return void 0 === QY && (QY = VY.size + 1, VY.set(YY, QY)), QY
          },
          pY = new Set(wQ);
        for (const fY of YY) {
          var ZY;
          const {
            id: YY,
            meta: QY,
            altActionable: VY,
            canBePlacedOver: CY
          } = tY.f[fY];
          bY[YY] = yY(uQ(fY));
          const oY = QY.stairsCorner;
          if (null === oY) lY[YY] = bY[YY];
          else {
            const bY = oY.endsWith("Right");
            lY[YY] = yY(`${QY.rootName}|rot${bY?QY.rot%4+1:QY.rot}|${QY.halfblockPlacement}|${oY.replace("Right","Left")}`)
          }
          HY[YY] = CY ? 1 : 0, vY[YY] = VY || null !== QY.open || fY in cQ.b || pY.has(QY.rootName) || void 0 !== (0, LQ.h)(QY.rootName) ? 1 : 0;
          const {
            rootName: FY
          } = QY;
          qY[YY] = null !== QY.open || LQ.e.includes(FY) || FY.includes("Bookshelf") || FY.includes("Mailbox") ? 1 : 0, BY[YY] = null !== (ZY = (0, AQ.h)(YY)) && void 0 !== ZY ? ZY : FY
        }
        return {
          kinds: bY,
          shapes: lY,
          empty: HY,
          inUse: vY,
          ownAltActionMessage: qY,
          placingItems: BY
        }
      }(), gQ
    }

    function iQ() {
      return Object.keys(tY.f).filter((YY => tY.f[YY].name === YY))
    }

    function uQ(YY) {
      var QY;
      const bY = tY.f[YY],
        {
          rootName: lY,
          rot: HY
        } = bY.meta,
        [, ...vY] = (null !== (QY = bY.rootMetaDesc) && void 0 !== QY ? QY : YY).split("|"),
        qY = vY.filter((YY => !("meta" === YY || dQ.test(YY) || (0, rQ.F)(bY) && /^[nesw]+$/.test(YY) || "single" === YY && !0 === tY.f[lY].connectedTexture || PQ.i.includes(lY) && /^[lrud]+$/.test(YY) || jQ.z.includes(lY) && /^(left|right)$/.test(YY))));
      return [lY, ...qY].map((YY => "fenceGate" === bY.model && YY === `rot${HY}` ? "rot" + ((HY - 1) % 2 + 1) : YY)).join("|")
    }

    function OQ(YY, QY) {
      const {
        kinds: bY,
        shapes: lY
      } = zQ();
      return bY[YY] === bY[QY] || lY[YY] === lY[QY]
    }

    function WQ(YY) {
      return 1 === zQ().empty[YY]
    }

    function tQ(YY) {
      return zQ().placingItems[YY]
    }

    function EQ(YY) {
      return hQ.get(tY.f[YY].meta.rootName)
    }
    var UQ = bY(66116),
      NQ = bY(912);
    class IQ {
      constructor(YY) {
        this.api = YY, this.chunks = [], this.versions = [], this.lastCheckMs = -1 / 0
      }
      watch(YY) {
        const QY = NQ.f.ZZ;
        this.chunks = [];
        for (let bY = 0; bY < YY.length; bY += 3) {
          const lY = Math.floor(YY[bY] / QY),
            HY = Math.floor(YY[bY + 1] / QY),
            vY = Math.floor(YY[bY + 2] / QY);
          this.watches(lY, HY, vY) || this.chunks.push(lY, HY, vY)
        }
        this.versions = [], this.lastCheckMs = -1 / 0, this.changed()
      }
      changed() {
        const YY = performance.now();
        if (YY - this.lastCheckMs < 100) return !1;
        this.lastCheckMs = YY;
        let QY = !1;
        for (let bY = 0; bY < this.chunks.length; bY += 3) {
          const YY = this.api.getChunkVersion(this.chunks[bY], this.chunks[bY + 1], this.chunks[bY + 2]);
          this.versions[bY / 3] !== YY && (this.versions[bY / 3] = YY, QY = !0)
        }
        return QY
      }
      watches(YY, QY, bY) {
        for (let lY = 0; lY < this.chunks.length; lY += 3)
          if (this.chunks[lY] === YY && this.chunks[lY + 1] === QY && this.chunks[lY + 2] === bY) return !0;
        return !1
      }
    }
    var sQ = bY(66111);

    function nQ(YY, QY, bY, lY, HY) {
      if (!YY.isBlockInLoadedChunk(QY, lY - 6, bY) || !YY.isBlockInLoadedChunk(QY, lY + 6 + HY, bY) || !YY.canModifyBlockAt(QY, lY, bY)) return NaN;
      let vY = lY - 1;
      if (0 !== YY.getBlockId(QY, vY, bY)) {
        for (; vY < lY + 6 && 0 !== YY.getBlockId(QY, vY + 1, bY);) vY++;
        return vY
      }
      for (; vY > lY - 6;)
        if (vY--, 0 !== YY.getBlockId(QY, vY, bY)) return vY;
      return NaN
    }

    function MQ(YY, QY, bY, lY, HY) {
      let vY = 0;
      for (let qY = lY + 1; qY <= lY + HY; qY++) 0 !== YY.getBlockId(QY, qY, bY) && vY++;
      return vY
    }

    function aQ(YY) {
      const QY = new Map;
      for (const qY of YY) {
        var bY;
        if (Number.isNaN(qY)) return null;
        QY.set(qY, (null !== (bY = QY.get(qY)) && void 0 !== bY ? bY : 0) + 1)
      }
      let lY = NaN,
        HY = 0;
      for (const [qY, BY] of QY)(BY > HY || BY === HY && qY < lY) && (lY = qY, HY = BY);
      let vY = 0;
      for (const qY of YY) vY += Math.abs(qY - lY);
      return vY
    }

    function XQ(YY, QY, bY, lY) {
      const {
        eye: HY,
        forward: vY,
        tanHalfFovX: qY,
        tanHalfFovY: BY
      } = YY, [VY, yY] = function(YY) {
        let [QY, bY, lY] = YY;
        const HY = Math.hypot(QY, lY),
          [vY, qY] = [lY / HY, -QY / HY];
        return [
          [vY, 0, qY],
          [bY * qY, lY * vY - QY * qY, -bY * vY]
        ]
      }(vY), [pY, ZY] = [QY * qY, bY * BY], fY = vY[0] + pY * VY[0] + ZY * yY[0], CY = vY[1] + ZY * yY[1], oY = vY[2] + pY * VY[2] + ZY * yY[2], FY = (lY - HY[1]) / CY;
      return FY > 0 && FY < 1 / 0 ? [HY[0] + FY * fY, HY[2] + FY * oY] : null
    }
    const TQ = "plotsBlueprintPlacementChanged",
      RQ = {
        size: .9,
        alpha: .2,
        crossed: !1
      };
    class SQ {
      constructor(YY, QY) {
        this.api = YY, this.localPlayerId = QY, this.placing = null, this.view = null, this.camera = {
          eye: [0, 0, 0],
          forward: [0, 0, 1],
          tanHalfFovX: 1,
          tanHalfFovY: 1
        }, this.chunkWatch = void 0, this.meshes = void 0, this.start = YY => {
          var QY, bY, lY, vY;
          const qY = null !== (QY = null === (bY = this.placing) || void 0 === bY ? void 0 : bY.rotation) && void 0 !== QY ? QY : 0,
            {
              size: BY
            } = RY(YY, qY),
            VY = this.api.PD(this.localPlayerId),
            [yY, pY] = null !== (lY = null !== (vY = function(YY, QY, bY, lY) {
              const [HY, vY, qY] = QY, [BY, VY, yY] = [Math.floor(bY[0]), Math.floor(bY[1]), Math.floor(bY[2])], pY = 6 + Math.max(HY, qY) / 2, [ZY, fY] = [Math.ceil(pY + HY / 2), Math.ceil(pY + qY / 2)], [CY, oY] = [BY - ZY, yY - fY], [FY, xY] = [2 * ZY + 1, 2 * fY + 1], KY = new Float64Array(FY * xY), eY = new Uint16Array(FY * xY);
              for (let mY = 0; mY < FY; mY++)
                for (let QY = 0; QY < xY; QY++) {
                  const bY = nQ(YY, CY + mY, oY + QY, VY, vY);
                  KY[mY * xY + QY] = bY, Number.isNaN(bY) || (eY[mY * xY + QY] = MQ(YY, CY + mY, oY + QY, bY, vY))
                }
              const DY = Math.hypot(lY[0], lY[2]),
                GY = [];
              let AY = null,
                LY = 1 / 0;
              for (let mY = 0; mY + HY <= FY; mY++)
                for (let YY = 0; YY + qY <= xY; YY++) {
                  const [QY, vY] = [CY + mY, oY + YY], [VY, ZY] = [QY + HY / 2 - bY[0], vY + qY / 2 - bY[2]], fY = Math.hypot(VY, ZY);
                  if (fY > pY || BY >= QY - 2 && BY < QY + HY + 2 && yY >= vY - 2 && yY < vY + qY + 2) continue;
                  GY.length = 0;
                  let FY = 0;
                  for (let bY = 0; bY < HY; bY++)
                    for (let QY = 0; QY < qY; QY++) GY.push(KY[(mY + bY) * xY + YY + QY]), FY += eY[(mY + bY) * xY + YY + QY];
                  const PY = aQ(GY);
                  if (null === PY) continue;
                  const rY = fY + 3 * (PY + FY) + (1 - (0 === DY ? 1 : (VY * lY[0] + ZY * lY[2]) / (fY * DY))) / 2 * 6;
                  rY < LY && (LY = rY, AY = [QY, vY])
                }
              return AY
            }(this.api, BY, VY, this.camera.forward)) && void 0 !== vY ? vY : this.cornerOnTarget(BY)) && void 0 !== lY ? lY : [Math.floor(VY[0]) + 2, Math.floor(VY[2])];
          this.placing = {
            id: YY,
            rotation: qY,
            corner: [yY, this.playerLevel(), pY],
            sent: null,
            refusals: 0,
            hover: null,
            drag: null,
            moved: !1,
            stillSinceMs: performance.now()
          }, this.update(), this.api.sendMessageToServer(HY, {
            plotsBlueprintAction: "plotsPreview"
          })
        }, this.rotate = () => {
          const {
            id: YY,
            rotation: QY,
            corner: bY
          } = this.placing, HY = lY[(lY.indexOf(QY) + 1) % lY.length], [vY, , qY] = RY(YY, QY).size, [BY, , VY] = RY(YY, HY).size;
          this.moveTo(bY[0] + Math.floor(vY / 2) - Math.floor(BY / 2), bY[2] + Math.floor(qY / 2) - Math.floor(VY / 2), HY)
        }, this.hoverAt = (YY, QY) => {
          this.placing.hover = [YY, QY], this.moveCentreTo(this.camera, YY, QY)
        }, this.endHover = () => {
          this.placing.hover = null
        }, this.beginDrag = (YY, QY) => {
          const bY = this.placing,
            {
              eye: lY,
              forward: HY,
              tanHalfFovX: vY,
              tanHalfFovY: qY
            } = this.camera,
            BY = {
              eye: [lY[0], lY[1], lY[2]],
              forward: [HY[0], HY[1], HY[2]],
              tanHalfFovX: vY,
              tanHalfFovY: qY
            },
            VY = bY.corner[1],
            yY = XQ(BY, YY, QY, VY);
          bY.hover = null, bY.drag = yY && {
            view: BY,
            ground: yY,
            corner: [bY.corner[0], bY.corner[2]],
            level: VY
          }
        }, this.dragTo = (YY, QY) => {
          const bY = this.placing.drag,
            lY = bY && XQ(bY.view, YY, QY, bY.level);
          null !== bY && null !== lY && this.moveTo(bY.corner[0] + Math.round(lY[0] - bY.ground[0]), bY.corner[1] + Math.round(lY[1] - bY.ground[1]))
        }, this.endDrag = () => {
          this.placing.drag = null
        }, this.tap = () => {
          const YY = this.view;
          YY.waiting || (YY.blocked ? this.Rp({
            ...YY,
            refusals: ++this.placing.refusals
          }) : this.build())
        }, this.build = () => {
          const YY = this.placing,
            {
              id: QY,
              rotation: bY,
              corner: lY
            } = YY;
          this.api.sendMessageToServer(HY, {
            plotsBlueprintAction: "plotsPlace",
            plotsBlueprintId: QY,
            plotsCornerX: lY[0],
            plotsCornerY: lY[1],
            plotsCornerZ: lY[2],
            plotsRotation: bY
          }), YY.sent = {
            atMs: performance.now(),
            corner: [...lY],
            rotation: bY,
            timedOut: !1
          }, this.update()
        }, this.stop = () => {
          null !== this.placing && (this.close(), this.api.sendMessageToServer(HY, {
            plotsBlueprintAction: "plotsPreviewOff"
          }))
        }, this.chunkWatch = new IQ(YY), this.meshes = new sQ.o(YY)
      }
      getView() {
        return this.view
      }
      AZ() {
        const YY = this.placing;
        null !== YY && (null !== YY.sent && !YY.sent.timedOut && performance.now() - YY.sent.atMs > GQ.c ? (YY.sent.timedOut = !0, this.update()) : (this.followPlayerLevel(YY) || this.chunkWatch.changed() || this.view.settled !== JQ(YY, this.view.blocked)) && this.update())
      }
      afterRender(YY) {
        ! function(YY, QY) {
          for (let bY = 0; bY < 3; bY++) QY.eye[bY] = YY.cameraPosition[bY], QY.forward[bY] = YY.cameraDirection[bY];
          QY.tanHalfFovX = YY.tanHalfFovX, QY.tanHalfFovY = YY.tanHalfFovY
        }(YY, this.camera);
        const QY = this.placing;
        null !== QY && null !== QY.hover && this.moveCentreTo(this.camera, QY.hover[0], QY.hover[1])
      }
      eZ(YY) {
        const QY = this.placing;
        if (null === QY || null === QY.sent || "active" !== YY[0]) return;
        const {
          sent: bY
        } = QY, [, lY, HY, vY, qY, BY, VY] = YY;
        HY && lY === QY.id && VY === bY.rotation && vY === bY.corner[0] && qY === bY.corner[1] && BY === bY.corner[2] && this.close()
      }
      endFromServer() {
        null !== this.placing && this.close()
      }
      dispose() {
        this.meshes.dispose()
      }
      cornerOnTarget(YY) {
        let [QY, , bY] = YY;
        const lY = this.api.getTargetedBlock();
        if (null === lY) return null;
        const [HY, , vY] = lY.position;
        return [HY - Math.floor(QY / 2), vY - Math.floor(bY / 2)]
      }
      playerLevel() {
        var YY;
        const [QY, bY, lY] = this.api.PD(this.localPlayerId);
        if (null !== (YY = this.api.getLocalPlayerMovement()) && void 0 !== YY && YY.onGround) return Math.ceil(bY - .01);
        const [HY, vY, qY] = [Math.floor(QY), Math.floor(bY), Math.floor(lY)];
        for (let BY = vY; BY >= vY - 2; BY--)
          if (this.api.isSolidToPlayerBlockId(this.api.getBlockId(HY, BY, qY))) return BY + 1;
        return vY
      }
      followPlayerLevel(YY) {
        if (kQ(YY)) return !1;
        const QY = this.playerLevel();
        return QY !== YY.corner[1] && (YY.corner[1] = QY, !0)
      }
      moveCentreTo(YY, QY, bY) {
        const lY = this.placing,
          HY = XQ(YY, QY, bY, lY.corner[1]);
        if (null !== HY) {
          const [YY, , QY] = RY(lY.id, lY.rotation).size;
          this.moveTo(Math.round(HY[0] - YY / 2), Math.round(HY[1] - QY / 2))
        }
      }
      moveTo(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const lY = this.placing;
        if (kQ(lY)) return;
        const [HY, vY, qY] = lY.corner;
        if (this.centreOnPlot(HY, qY) && !this.centreOnPlot(YY, QY, bY))
          if (this.centreOnPlot(YY, qY, bY)) QY = qY;
          else {
            if (!this.centreOnPlot(HY, QY, bY)) return;
            YY = HY
          } YY === HY && QY === qY && bY === lY.rotation || (lY.rotation = bY, lY.corner = [YY, vY, QY], lY.moved = !0, lY.stillSinceMs = performance.now(), this.update())
      }
      centreOnPlot(YY, QY) {
        let bY = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.placing.rotation;
        const {
          id: lY,
          corner: HY
        } = this.placing, [vY, , qY] = RY(lY, bY).size;
        return this.api.canModifyBlockAt(YY + Math.floor(vY / 2), HY[1], QY + Math.floor(qY / 2))
      }
      close() {
        this.placing = null, this.meshes.dispose(), this.Rp(null)
      }
      update() {
        const {
          id: YY,
          rotation: QY,
          corner: bY,
          refusals: lY
        } = this.placing, HY = new sQ.n, vY = [];
        let qY = !1,
          BY = 0;
        for (const {
            offset: ZY,
            block: fY
          }
          of RY(YY, QY).cells) {
          const [YY, QY, lY] = [bY[0] + ZY[0], bY[1] + ZY[1], bY[2] + ZY[2]];
          vY.push(YY, QY, lY);
          const VY = !this.api.canModifyBlockAt(YY, QY, lY),
            yY = this.api.getBlockId(YY, QY, lY),
            pY = !WQ(yY) && !OQ(this.api.blockNameToBlockId(fY), yY);
          qY ||= VY, BY += pY ? 1 : 0, VY || pY ? HY.add(YY, QY, lY, sQ.g, sQ.c) : HY.add(YY, QY, lY, EQ(fY), RQ, (0, UQ.f)(fY))
        }
        this.chunkWatch.watch(vY), this.meshes.show(HY.toArray());
        const VY = this.view,
          yY = kQ(this.placing),
          pY = JQ(this.placing, qY);
        (null === VY || void 0 === VY ? void 0 : VY.id) === YY && VY.blocked === qY && VY.toClear === BY && VY.waiting === yY && VY.refusals === lY && VY.settled === pY || this.Rp({
          id: YY,
          blocked: qY,
          toClear: BY,
          waiting: yY,
          refusals: lY,
          settled: pY
        })
      }
      Rp(YY) {
        this.view = YY, mY.n.Rp(TQ, YY, !0)
      }
    }

    function JQ(YY, QY) {
      let {
        moved: bY,
        stillSinceMs: lY
      } = YY;
      return !QY && performance.now() - lY >= (bY ? 1500 : 6e3)
    }

    function kQ(YY) {
      let {
        sent: QY
      } = YY;
      return null !== QY && !QY.timedOut
    }
    var Yb = bY(6673);
    class Qb {
      constructor(YY) {
        this.placement = YY, this.press = null
      }
      down(YY) {
        if (null !== this.press) return !1;
        const {
          id: QY,
          mouse: bY,
          x: lY,
          y: HY,
          atMs: vY
        } = YY;
        return this.press = {
          id: QY,
          mouse: bY,
          x: lY,
          y: HY,
          atMs: vY,
          moved: !1
        }, bY || this.placement.beginDrag(YY.ndcX, YY.ndcY), !0
      }
      move(YY) {
        const QY = this.press;
        null !== QY && QY.id === YY.id && (QY.moved ||= Math.hypot(YY.x - QY.x, YY.y - QY.y) > 8), YY.mouse ? this.placement.hoverAt(YY.ndcX, YY.ndcY) : (null === QY || void 0 === QY ? void 0 : QY.id) === YY.id && this.placement.dragTo(YY.ndcX, YY.ndcY)
      }
      up(YY) {
        const QY = this.press;
        (null === QY || void 0 === QY ? void 0 : QY.id) === YY.id && (this.move(YY), this.end(), !QY.moved && (QY.mouse || YY.atMs - QY.atMs <= 250) && this.placement.tap())
      }
      cancel(YY) {
        var QY;
        (null === (QY = this.press) || void 0 === QY ? void 0 : QY.id) === YY && this.end()
      }
      leave(YY) {
        let {
          id: QY,
          mouse: bY
        } = YY;
        bY && this.placement.endHover(), this.cancel(QY)
      }
      end() {
        this.press.mouse || this.placement.endDrag(), this.press = null
      }
    }
    const bb = "PlotsPlacementLayer";

    function lb(YY) {
      let {
        placement: QY
      } = YY;
      return null === (0, VY.f)(TQ, QY.getView()) ? null : (0, uY.jsx)(Hb, {
        placement: QY
      })
    }

    function Hb(YY) {
      let {
        placement: QY
      } = YY;
      (0, Yb.d)(!0, !0, bb);
      const bY = (0, vY.useMemo)((() => new Qb(QY)), [QY]);
      return (0, uY.jsx)("div", {
        className: "PlotsPlacementLayer",
        onPointerDown: YY => {
          "mouse" === YY.pointerType && 0 !== YY.button || !bY.down(vb(YY)) || YY.currentTarget.setPointerCapture(YY.pointerId)
        },
        onPointerMove: YY => {
          bY.move(vb(YY))
        },
        onPointerUp: YY => {
          bY.up(vb(YY))
        },
        onPointerCancel: YY => {
          bY.cancel(YY.pointerId)
        },
        onLostPointerCapture: YY => {
          bY.cancel(YY.pointerId)
        },
        onPointerLeave: YY => {
          bY.leave(vb(YY))
        },
        "aria-hidden": !0
      })
    }

    function vb(YY) {
      const {
        left: QY,
        top: bY,
        width: lY,
        height: HY
      } = YY.currentTarget.getBoundingClientRect();
      return {
        id: YY.pointerId,
        mouse: "mouse" === YY.pointerType,
        x: YY.clientX,
        y: YY.clientY,
        ndcX: (YY.clientX - QY) / lY * 2 - 1,
        ndcY: 1 - (YY.clientY - bY) / HY * 2,
        atMs: YY.timeStamp
      }
    }

    function qb() {
      return (0, eQ.r)().some((YY => YY !== eQ.h && YY !== bb))
    }
    const Bb = 2500;

    function Vb(YY) {
      let {
        hud: QY,
        guide: bY,
        tracker: lY,
        placement: HY,
        children: qY
      } = YY;
      const {
        t: ZY
      } = (0, pY.B)(), {
        isTouchScreen: fY
      } = (0, BY.o)(["isTouchScreen"]), CY = (0, VY.f)(bQ, QY.getGuide()), oY = (0, VY.f)(QQ, QY.getPlot()), FY = (0, VY.f)(SY, lY.get()), xY = function(YY) {
        const {
          loadingOverlayVisible: QY
        } = (0, BY.o)(["loadingOverlayVisible"]), bY = (0, xQ.h)(), lY = (0, DQ.b)(), [HY, qY] = (0, vY.useState)(qb);
        (0, vY.useEffect)((() => {
          const YY = () => {
            qY(qb())
          };
          YY();
          const QY = (0, eQ.q)(YY),
            bY = (0, eQ.p)(YY);
          return () => {
            QY(), bY()
          }
        }), []);
        const yY = (0, VY.f)(TQ, YY.getView()),
          pY = "clientGame" === (0, KQ.s)(bY);
        return {
          hudHidden: lY || QY,
          journalOpen: pY,
          covered: HY || bY.length > 0 && !pY,
          placing: null === yY ? null : yY.settled ? "placeBuild" : "placeSpot"
        }
      }(HY), KY = function(YY, QY, bY) {
        return "none" === YY[0] || bY.hudHidden || bY.journalOpen || bY.covered ? null : null !== bY.placing ? bY.placing : null !== QY ? "build" : "choose" === YY[1] ? "openJournal" : null
      }(CY, null === FY ? null : FY.id, xY), eY = function() {
        const [YY, QY] = (0, vY.useState)(null), [bY, lY] = (0, vY.useState)(!1);
        return (0, VY.e)(lQ, (() => {
          QY(performance.now())
        })), (0, vY.useEffect)((() => {
          if (null === YY) return;
          const QY = window.setTimeout((() => {
              lY(!0)
            }), Bb),
            bY = window.setTimeout((() => {
              lY(!1)
            }), 7500);
          return () => {
            window.clearTimeout(QY), window.clearTimeout(bY)
          }
        }), [YY]), bY
      }() && !xY.hudHidden && !xY.covered && !xY.journalOpen && null === xY.placing, [DY, GY] = (0, vY.useState)(!1);
      (0, vY.useEffect)((() => {
        xY.journalOpen && GY(!0)
      }), [xY.journalOpen]);
      const [AY, mY] = (0, vY.useState)(null), [PY, rY] = (0, vY.useState)(null), [jY, cY] = (0, vY.useState)(null), hY = (0, vY.useMemo)((() => ({
        hint: KY,
        journalRef: mY,
        placementCardRef: rY,
        buildRef: cY
      })), [KY]), wY = "plot" === oY[0] && "own" === oY[5], dY = fY && !DY && wY ? {
        onSkip: bY.skip
      } : null;
      return (0, uY.jsxs)(LY.Provider, {
        value: hY,
        children: [qY, "openJournal" === KY && null !== AY && (0, uY.jsx)(pQ, {
          target: AY,
          placement: "left",
          spotlight: dY,
          children: fY ? ZY("plotsGame:guideOpenJournal") : ZY("plotsGame:guideOpenJournalKeys", {
            key: (0, yY.l)(OY)
          })
        }), "placeSpot" === KY && null !== PY && (0, uY.jsxs)(uY.Fragment, {
          children: [fY && (0, uY.jsx)(FQ, {}), (0, uY.jsx)(pQ, {
            target: PY,
            placement: "top",
            children: ZY(fY ? "plotsGame:guidePlaceSpotTouch" : "plotsGame:guidePlaceSpotMouse")
          })]
        }), "placeBuild" === KY && null !== jY && null !== PY && (0, uY.jsx)(pQ, {
          target: fY ? jY : PY,
          placement: "top",
          children: ZY(fY ? "plotsGame:guidePlaceBuildTouch" : "plotsGame:guidePlaceBuildMouse")
        }), "build" === KY && null !== FY && (0, uY.jsx)(CQ, {
          progress: FY,
          guide: bY
        }), eY && null !== AY && (0, uY.jsx)(pQ, {
          target: AY,
          placement: "left",
          children: ZY("plotsGame:guideMoreBuilds")
        })]
      })
    }
    var yb = bY(65734),
      pb = bY(65736);
    class Zb {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.nextCell = bY, this.hand = null, this.skip = () => {
          this.api.sendMessageToServer("plotsGuideSkip", null)
        }, this.bindHand = YY => {
          this.hand = YY
        }
      }
      afterRender(YY) {
        const QY = this.hand;
        if (null === QY) return;
        const bY = this.nextCell.get();
        if (null === bY) return void(0, yb.h)(QY, !0);
        const lY = (0, pb.d)(QY, YY, this.api.getPositionView(this.localPlayerId), bY, 1, 40);
        null !== lY && (0, yb.e)(QY, Math.round(100 * lY.x) / 100, Math.round(100 * lY.y) / 100)
      }
    }
    var fb = bY(1900),
      Cb = bY(6682),
      ob = bY(1197);
    const Fb = {
        farm_hut: bY.p + "static/media/farm_hut.6896d8a2c96c4aa7f2fd.webp",
        farm_house: bY.p + "static/media/farm_house.cec7df65d0fe7e2bda7f.webp",
        farm_barn: bY.p + "static/media/farm_barn.be0d2b53d8dee46c2a20.webp",
        rusticHome_tent: bY.p + "static/media/rusticHome_tent.e0c857b94eb15660ffce.webp",
        rusticHome_cabin: bY.p + "static/media/rusticHome_cabin.d6d2030fc12c0f2f3bdd.webp",
        rusticHome_house: bY.p + "static/media/rusticHome_house.4e3af79cf97326dfd0f6.webp",
        market_stand: bY.p + "static/media/market_stand.945ed55a5fced389f3f2.webp",
        market_stall: bY.p + "static/media/market_stall.9a562807f9dff591618a.webp",
        market_shop: bY.p + "static/media/market_shop.190d8a0a0ea37a0db19e.webp",
        castle_wall: bY.p + "static/media/castle_wall.a836dd2c0361ad566caa.webp",
        castle_gate: bY.p + "static/media/castle_gate.84f01ebbd69b2fa991ce.webp",
        castle_tower: bY.p + "static/media/castle_tower.f93382e3a0eeb3089817.webp"
      },
      xb = ["plotsGame:guideEffortQuick", "plotsGame:guideEffortMedium", "plotsGame:guideEffortBigger"],
      Kb = ["market_stand", "rusticHome_tent", "farm_hut"].map((YY => ({
        id: YY,
        blocks: RY(YY, 0).cells.length
      }))).sort(((YY, QY) => YY.blocks - QY.blocks)).map(((YY, QY) => ({
        ...YY,
        effortKey: xb[QY]
      })));

    function eb(YY) {
      let {
        onBuild: QY
      } = YY;
      const {
        t: bY
      } = (0, pY.B)();
      return (0, uY.jsx)("div", {
        className: "PlotsJournalBookPages PlotsGuideChooserCover",
        children: (0, uY.jsxs)("div", {
          className: "PlotsGuideChooser",
          children: [(0, uY.jsx)("h3", {
            className: "PlotsGuideChooserTitle",
            children: bY("plotsGame:guidePickTitle")
          }), (0, uY.jsxs)("p", {
            className: "PlotsGuideChooserNote",
            children: [(0, uY.jsx)("img", {
              src: qQ,
              alt: "",
              draggable: !1
            }), bY("plotsGame:guidePickNote")]
          }), (0, uY.jsx)("div", {
            className: "PlotsGuideChooserStarters",
            children: Kb.map((YY => {
              let {
                id: lY,
                blocks: HY,
                effortKey: vY
              } = YY;
              return (0, uY.jsxs)("article", {
                className: "PlotsGuideStarter",
                children: [(0, uY.jsx)("button", {
                  type: "button",
                  className: "PlotsGuideStarterSketch",
                  tabIndex: -1,
                  "aria-hidden": !0,
                  "data-pad-ignore": !0,
                  onClick: () => {
                    QY(lY)
                  },
                  children: (0, uY.jsx)("img", {
                    src: Fb[lY],
                    alt: "",
                    draggable: !1
                  })
                }), (0, uY.jsxs)("div", {
                  className: "PlotsGuideStarterInfo",
                  children: [(0, uY.jsxs)("span", {
                    className: "PlotsGuideStarterText",
                    children: [(0, uY.jsx)("span", {
                      className: "PlotsGuideStarterName",
                      children: bY(cY(lY).displayName.translationKey)
                    }), (0, uY.jsx)("span", {
                      className: "PlotsGuideStarterEffort",
                      children: bY(vY)
                    }), (0, uY.jsx)("span", {
                      className: "PlotsGuideStarterBlocks",
                      children: bY("plotsGame:journalBlocks", {
                        blocks: String(HY)
                      })
                    })]
                  }), (0, uY.jsx)(fb.n, {
                    onClick: () => {
                      QY(lY)
                    },
                    children: bY("plotsGame:placementBuild")
                  })]
                })]
              }, lY)
            }))
          })]
        })
      })
    }

    function Db(YY) {
      let {
        direction: QY,
        disabled: bY,
        onTurn: lY
      } = YY;
      const {
        t: HY
      } = (0, pY.B)();
      return (0, uY.jsx)("div", {
        className: fY()("PlotsJournalArrow", QY),
        children: (0, uY.jsx)(fb.e, {
          disabled: bY,
          ariaLabel: HY("Forward" === QY ? "plotsGame:journalNextPage" : "plotsGame:journalPreviousPage"),
          onClick: () => {
            lY(QY)
          },
          children: (0, uY.jsx)(xY.e, {
            name: "angle-up"
          })
        })
      })
    }
    var Gb = bY(5443);
    const Ab = {
      small: "plotsGame:journalTierSmall",
      medium: "plotsGame:journalTierMedium",
      large: "plotsGame:journalTierLarge"
    };

    function Lb(YY) {
      let {
        page: QY,
        building: bY,
        onBuild: lY,
        onPutAway: HY
      } = YY;
      const {
        t: vY
      } = (0, pY.B)(), {
        displayName: qY,
        tier: BY
      } = cY(QY.id), VY = RY(QY.id, 0).cells.length, yY = "locked" === QY.state, ZY = bY ? fb.e : fb.n;
      return (0, uY.jsxs)("article", {
        className: fY()("PlotsJournalPage", {
          Locked: yY
        }),
        children: [(0, uY.jsx)("h3", {
          className: "PlotsJournalPageName",
          children: vY(qY.translationKey)
        }), (0, uY.jsxs)("div", {
          className: "PlotsJournalPageMeta",
          children: [vY(Ab[BY]), " \xb7 ", vY("plotsGame:journalBlocks", {
            blocks: String(VY)
          })]
        }), (0, uY.jsxs)("div", {
          className: "PlotsJournalSketch",
          children: [jY.map((YY => (0, uY.jsx)("img", {
            className: fY()({
              Shown: YY === QY.id
            }),
            src: Fb[YY],
            alt: "",
            draggable: !1
          }, YY))), "completed" === QY.state && (0, uY.jsx)("span", {
            className: "PlotsJournalStamp",
            children: vY("plotsGame:journalBuilt")
          }), yY && (0, uY.jsx)("span", {
            className: "PlotsJournalLock",
            children: (0, uY.jsx)(xY.e, {
              name: "lock"
            })
          })]
        }), null !== QY.note && (0, uY.jsx)("p", {
          className: "PlotsJournalNote",
          children: vY(QY.note)
        }), (0, uY.jsxs)("div", {
          className: "PlotsJournalPageAction",
          children: ["locked" === QY.state && (0, uY.jsx)("p", {
            className: "PlotsJournalHint",
            children: vY("plotsGame:journalLocked", {
              name: vY(cY(QY.unlockedBy).displayName.translationKey)
            })
          }), QY.active && (0, uY.jsxs)(uY.Fragment, {
            children: [(0, uY.jsx)("p", {
              className: "PlotsJournalHint Building",
              children: vY("plotsGame:journalBuilding")
            }), (0, uY.jsx)(fb.g, {
              onClick: HY,
              children: vY("plotsGame:journalPutAway")
            })]
          }), !yY && !QY.active && (0, uY.jsx)(ZY, {
            onClick: () => {
              lY(QY.id)
            },
            children: vY("plotsGame:placementBuild")
          })]
        })]
      })
    }

    function mb(YY) {
      let {
        className: QY,
        page: bY,
        hidden: lY,
        building: HY,
        journal: qY
      } = YY;
      const BY = (0, vY.useRef)(null);
      return (0, Gb.c)(BY, lY), (0, uY.jsxs)("div", {
        ref: BY,
        className: fY()("PlotsJournalSide", QY),
        children: [void 0 !== bY && (0, uY.jsx)(Lb, {
          page: bY,
          building: HY,
          onBuild: qY.build,
          onPutAway: qY.putAway
        }), void 0 === bY && (0, uY.jsx)("div", {
          className: "PlotsJournalPage"
        })]
      })
    }
    var Pb = bY(2494);

    function rb(YY) {
      return Math.cos((0, Pb.j)(YY))
    }

    function jb(YY) {
      return (0, Pb.t)(Math.acos(jQ.d.clamp(YY, -1, 1)))
    }

    function cb(YY, QY, bY, lY, HY) {
      const vY = Math.abs(QY - YY),
        qY = (0, Pb.t)(HY / (bY * Math.abs(Math.sin((0, Pb.j)(YY))))),
        BY = 450 * Math.min(1, vY / lY),
        VY = qY > 0 ? 3 * vY / qY : 1 / 0;
      return Math.round(Math.max(120, Math.min(BY, VY)))
    }
    class hb {
      constructor() {
        this.samples = []
      }
      add(YY, QY) {
        for (this.samples.push({
            x: YY,
            at: QY
          }); QY - this.samples[0].at > 100;) this.samples.shift()
      }
      get() {
        const YY = this.samples[0],
          QY = this.samples[this.samples.length - 1];
        return QY.at > YY.at ? (QY.x - YY.x) / (QY.at - YY.at) : 0
      }
    }
    var wb = bY(4630);

    function db(YY) {
      return jb(new DOMMatrixReadOnly(getComputedStyle(YY).transform).m11)
    }

    function gb(YY, QY) {
      YY.style.transform = `rotateY(${-QY}deg)`, YY.classList.add("Turning")
    }

    function zb(YY, QY, bY) {
      const [lY, HY] = (0, vY.useState)(bY), qY = (0, vY.useRef)(null), BY = (0, vY.useRef)(null), VY = (0, vY.useRef)({
        Forward: null,
        Back: null
      }), yY = QY ? 2 : 1, pY = QY ? 180 : 90, ZY = lY - lY % yY, fY = ZY > 0, CY = ZY + yY < YY, oY = (0, vY.useCallback)((() => {
        const YY = BY.current;
        return null === YY ? ZY : (BY.current = null, YY.animation.cancel(), (QY = VY.current[YY.direction]).style.transform = "", QY.classList.remove("Turning"), null === YY.next ? ZY : (HY(YY.next), YY.next));
        var QY
      }), [ZY]), FY = (0, vY.useCallback)(((YY, QY, bY, lY) => {
        const HY = VY.current[YY],
          vY = db(HY),
          qY = QY === ("Forward" === YY) ? pY : 0;
        gb(HY, qY);
        const ZY = HY.animate([{
          transform: `rotateY(${-vY}deg)`
        }, {
          transform: `rotateY(${-qY}deg)`
        }], {
          duration: (0, wb.e)() ? 0 : cb(vY, qY, HY.offsetWidth, pY, qY > vY ? -bY : bY),
          easing: "cubic-bezier(0.25, 0.75, 0.5, 1)"
        });
        BY.current = {
          direction: YY,
          animation: ZY,
          next: QY ? lY + ("Forward" === YY ? yY : -yY) : null
        }, ZY.onfinish = () => {
          var YY;
          (null === (YY = BY.current) || void 0 === YY ? void 0 : YY.animation) === ZY && oY()
        }
      }), [yY, pY, oY]), xY = (0, vY.useCallback)((QY => {
        if (null !== qY.current) return;
        const bY = oY();
        ("Forward" === QY ? bY + yY < YY : bY > 0) && FY(QY, !0, 0, bY)
      }), [oY, FY, yY, YY]);
      (0, vY.useEffect)((() => () => {
        var YY;
        null === (YY = BY.current) || void 0 === YY || YY.animation.cancel()
      }), []), (0, vY.useEffect)((() => {
        const YY = YY => {
          var QY;
          YY.pointerId !== (null === (QY = qY.current) || void 0 === QY ? void 0 : QY.pointerId) || qY.current.following || (qY.current = null)
        };
        return window.addEventListener("pointerup", YY), () => {
          window.removeEventListener("pointerup", YY)
        }
      }), []);
      const KY = (YY, QY, bY) => {
          const lY = function(YY, QY, bY, lY) {
            return (YY < 0 ? bY : lY) ? jQ.d.clampAbs(YY, QY) : Math.sign(YY) * QY * (1 - 1 / (.55 * Math.abs(YY) / QY + 1))
          }(YY.base + bY, yY * YY.width, CY, fY);
          return "Forward" === QY ? Math.min(lY, 0) : Math.max(lY, 0)
        },
        eY = (YY, QY) => {
          const bY = qY.current;
          if (qY.current = null, null === bY.direction) return;
          bY.speed.add(YY, QY);
          const lY = bY.speed.get(),
            HY = KY(bY, bY.direction, YY - bY.x);
          FY(bY.direction, null !== function(YY, QY, bY, lY, HY) {
            if (Math.abs(QY) >= .3 ? Math.sign(QY) !== Math.sign(YY) : Math.abs(YY) < .5 * bY) return null;
            const vY = YY < 0 ? "Forward" : "Back";
            return ("Forward" === vY ? lY : HY) ? vY : null
          }(HY, lY, yY * bY.width, CY, fY), lY, ZY)
        },
        DY = {
          onPointerDown: YY => {
            var QY;
            if (!YY.isPrimary || 0 !== YY.button || null !== BY.current && null !== YY.target.closest("button")) return;
            const bY = new hb;
            bY.add(YY.clientX, YY.timeStamp);
            const lY = VY.current.Forward.offsetWidth,
              HY = BY.current;
            BY.current = null;
            let vY = 0;
            if (null !== HY) {
              const QY = VY.current[HY.direction],
                bY = db(QY);
              HY.animation.cancel(), gb(QY, bY), vY = function(YY, QY, bY, lY) {
                return (YY < 0 ? bY : lY) ? YY : Math.sign(YY) * QY * (1 / (1 - Math.min(Math.abs(YY) / QY, .99)) - 1) / .55
              }(function(YY, QY, bY, lY) {
                return bY * (rb(QY) - rb("Forward" === YY ? 0 : lY))
              }(HY.direction, bY, lY, pY), yY * lY, CY, fY), YY.currentTarget.setPointerCapture(YY.pointerId)
            }
            qY.current = {
              pointerId: YY.pointerId,
              x: YY.clientX,
              y: YY.clientY,
              base: vY,
              width: lY,
              following: null !== HY,
              direction: null !== (QY = null === HY || void 0 === HY ? void 0 : HY.direction) && void 0 !== QY ? QY : null,
              speed: bY
            }
          },
          onPointerMove: YY => {
            const QY = qY.current;
            if (null === QY || YY.pointerId !== QY.pointerId) return;
            if (0 === YY.buttons) return void eY(YY.clientX, YY.timeStamp);
            const bY = YY.clientX - QY.x;
            !QY.following && function(YY, QY) {
              return Math.abs(YY) > 8 && Math.abs(YY) > Math.abs(QY)
            }(bY, YY.clientY - QY.y) && (QY.following = !0, QY.direction = bY < 0 ? "Forward" : "Back", YY.currentTarget.setPointerCapture(YY.pointerId)), null !== QY.direction && (QY.speed.add(YY.clientX, YY.timeStamp), gb(VY.current[QY.direction], function(YY, QY, bY, lY) {
              const HY = bY * rb("Forward" === YY ? 0 : lY) + QY;
              return jQ.d.clamp(jb(HY / bY), 0, lY)
            }(QY.direction, KY(QY, QY.direction, bY), QY.width, pY)))
          },
          onPointerUp: YY => {
            var QY;
            YY.pointerId === (null === (QY = qY.current) || void 0 === QY ? void 0 : QY.pointerId) && eY(YY.clientX, YY.timeStamp)
          },
          onPointerCancel: YY => {
            const QY = qY.current;
            YY.pointerId === (null === QY || void 0 === QY ? void 0 : QY.pointerId) && (qY.current = null, null !== QY.direction && FY(QY.direction, !1, 0, ZY))
          }
        };
      return {
        first: ZY,
        step: yY,
        canGoBack: fY,
        canGoForward: CY,
        turnPage: xY,
        leaves: VY,
        pagesHandlers: DY
      }
    }

    function ib(YY, QY) {
      return YY > QY && YY >= 600
    }

    function ub(YY) {
      let {
        journal: QY,
        hud: bY,
        guide: lY
      } = YY;
      const {
        t: HY
      } = (0, pY.B)(), BY = (0, VY.f)(zY, QY.getPages()), yY = (0, VY.f)(bQ, bY.getGuide()), ZY = BY.find((YY => YY.active)), CY = (oY = yY, FY = void 0 === ZY ? null : ZY.id, "active" === oY[0] && null === FY);
      var oY, FY;
      const xY = (0, ob.n)(ib),
        {
          first: KY,
          step: eY,
          canGoBack: AY,
          canGoForward: LY,
          turnPage: mY,
          leaves: PY,
          pagesHandlers: rY
        } = zb(BY.length, xY, (() => function(YY) {
          const QY = YY.findIndex((YY => YY.active));
          return -1 !== QY ? QY : Math.max(0, YY.findIndex((YY => "open" === YY.state)))
        }(BY)));
      (0, vY.useEffect)((() => {
        QY.onOpened()
      }), [QY]), (0, DY.b)((YY => !CY && ("ArrowLeft" === YY.code || "ArrowRight" === YY.code) && !(0, GY.isTypingInInput)()), (YY => {
        YY.stopPropagation(), mY("ArrowLeft" === YY.code ? "Back" : "Forward")
      }));
      const jY = void 0 !== ZY,
        cY = (YY, bY, lY) => (0, uY.jsx)(mb, {
          className: YY,
          page: bY >= 0 && bY < BY.length ? BY[bY] : void 0,
          hidden: lY,
          building: jY,
          journal: QY
        });
      return (0, uY.jsx)(Cb.c, {
        close: qY.t,
        togglePointerLock: !1,
        className: "PlotsJournalOverlay",
        closeClassnameList: ["PlotsJournal", "PlotsJournalArrow"],
        children: (0, uY.jsxs)("section", {
          className: fY()("PlotsJournal", {
            Spread: xY
          }),
          role: "dialog",
          "aria-modal": "true",
          "aria-label": HY("plotsGame:journalTitle"),
          children: [(0, uY.jsx)(fb.j, {
            className: "PlotsJournalClose",
            onClick: qY.t
          }), "active" === yY[0] && (0, uY.jsx)(yQ, {
            className: "PlotsJournalGuideSkip",
            onSkip: lY.skip
          }), CY && (0, uY.jsx)(eb, {
            onBuild: QY.build
          }), !CY && (0, uY.jsx)(Db, {
            direction: "Back",
            disabled: !AY,
            onTurn: mY
          }), (0, uY.jsx)("div", {
            hidden: CY,
            className: "PlotsJournalBookPages",
            ...rY,
            children: (0, uY.jsxs)("div", {
              className: "PlotsJournalSheet",
              children: [xY && cY("Left", KY - 2, !0), cY("Right", KY + 2 * eY - 1, !0), (0, uY.jsxs)("div", {
                ref: YY => {
                  PY.current.Back = YY
                },
                className: "PlotsJournalLeaf Back",
                children: [cY("Recto", KY - 1, !0), xY && cY("Verso", KY, !1)]
              }), (0, uY.jsxs)("div", {
                ref: YY => {
                  PY.current.Forward = YY
                },
                className: "PlotsJournalLeaf Forward",
                children: [cY("Recto", KY + eY - 1, !1), xY && cY("Verso", KY + eY, !0)]
              })]
            })
          }), !CY && (0, uY.jsx)(Db, {
            direction: "Forward",
            disabled: !LY,
            onTurn: mY
          })]
        })
      })
    }

    function Ob(YY, QY, bY, lY, HY) {
      const vY = Math.hypot(...QY.dir);
      if (!Number.isFinite(vY) || 0 === vY) return -1;
      const {
        from: qY,
        reach: BY,
        solid: VY
      } = QY, yY = [QY.dir[0] / vY, QY.dir[1] / vY, QY.dir[2] / vY], pY = null === VY ? BY : Math.min(BY, function(YY, QY, bY) {
        const lY = Wb(YY, QY, bY);
        if (lY !== 1 / 0) return lY;
        return (bY[0] + .5 - YY[0]) * QY[0] + (bY[1] + .5 - YY[1]) * QY[1] + (bY[2] + .5 - YY[2]) * QY[2]
      }(qY, yY, VY) + .75);
      let ZY = -1,
        fY = 1 / 0,
        CY = 1 / 0;
      for (let oY = 0; oY < YY.length; oY += 4) {
        const QY = [YY[oY], YY[oY + 1], YY[oY + 2]],
          vY = HY(oY) ? BY : pY;
        let VY = -1,
          FY = Wb(qY, yY, QY);
        if (FY > vY) {
          const YY = [QY[0] + .5 - qY[0], QY[1] + .5 - qY[1], QY[2] + .5 - qY[2]];
          if (FY = YY[0] * yY[0] + YY[1] * yY[1] + YY[2] * yY[2], FY <= 0 || FY > vY) continue;
          if (VY = Math.hypot(YY[0] - FY * yY[0], YY[1] - FY * yY[1], YY[2] - FY * yY[2]), VY > .7 || !lY(oY)) continue
        }(VY < fY || VY === fY && FY < CY) && bY(oY) && (ZY = oY, fY = VY, CY = FY)
      }
      return ZY
    }

    function Wb(YY, QY, bY) {
      let lY = 0,
        HY = 1 / 0;
      for (let vY = 0; vY < 3; vY++) {
        const qY = bY[vY] - YY[vY];
        if (0 === QY[vY]) {
          if (qY > 0 || qY + 1 < 0) return 1 / 0;
          continue
        }
        const BY = qY / QY[vY],
          VY = (qY + 1) / QY[vY];
        lY = Math.max(lY, Math.min(BY, VY)), HY = Math.min(HY, Math.max(BY, VY))
      }
      return lY <= HY ? lY : 1 / 0
    }
    var tb = bY(41957),
      Eb = bY(44639),
      Ub = bY(65589);
    const Nb = [1, 1, 1];
    class Ib {
      constructor(YY) {
        this.api = YY, this.meshes = null, this.shown = null
      }
      show(YY) {
        if (!(0, tb.f)(YY, this.shown))
          if (this.shown = null === YY ? null : [YY[0], YY[1], YY[2]], null !== this.meshes)
            for (const QY of this.meshes) this.api.setGameMesh(QY, null === YY ? {
              visible: !1
            } : {
              anchor: YY,
              visible: !0
            });
          else if (null !== YY) {
          const QY = [Eb.e, Eb.e, Eb.e, 0, 0, 0];
          this.meshes = [this.build([QY], Eb.h, YY), this.build((0, Eb.c)(), Eb.o, YY)]
        }
      }
      dispose() {
        for (const QY of null !== (YY = this.meshes) && void 0 !== YY ? YY : []) {
          var YY;
          this.api.disposeGameMesh(QY)
        }
        this.meshes = null, this.shown = null
      }
      build(YY, QY, bY) {
        return (0, Ub.m)(this.api, YY, {
          rgb: Nb,
          alpha: QY,
          onTop: !0
        }, bY)
      }
    }

    function sb(YY, QY) {
      const bY = NQ.f.nf / 2;
      return YY[0] < QY[0] + bY && YY[0] + 1 > QY[0] - bY && YY[1] < QY[1] + NQ.f.Mf && YY[1] + 1 > QY[1] && YY[2] < QY[2] + bY && YY[2] + 1 > QY[2] - bY
    }

    function nb(YY, QY) {
      return YY.getClientOption(QY, "blockReach") + 1
    }
    class Mb {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.foreseen = bY, this.cells = [], this.playerCells = [], this.next = null
      }
      get() {
        return this.next
      }
      setCells(YY) {
        this.cells = YY
      }
      playerMoved() {
        return ab(this.api.getPositionView(this.localPlayerId)).some(((YY, QY) => YY !== this.playerCells[QY]))
      }
      Jf(YY) {
        const QY = this.api.getPositionView(this.localPlayerId);
        return this.playerCells.splice(0, 1 / 0, ...ab(QY)), this.next = this.pickFrom(null === YY ? [QY[0], QY[1] + 1, QY[2]] : (0, tb.c)(YY), (() => !1)), this.next
      }
      pickFrom(YY, QY) {
        const bY = this.api.getPositionView(this.localPlayerId),
          lY = [bY[0], bY[1] + NQ.f.Mf * NQ.f.playerEyeToHeightRatio, bY[2]],
          HY = nb(this.api, this.localPlayerId),
          {
            cells: vY
          } = this,
          qY = YY => [vY[YY], vY[YY + 1], vY[YY + 2]],
          BY = function(YY, QY, bY, lY, HY, vY) {
            let qY = -1,
              BY = -1,
              VY = 1 / 0;
            for (let yY = 0; yY < YY.length; yY += QY) {
              const QY = (vY(yY) ? 2 : 0) + (lY(yY) ? 1 : 0);
              if (QY < BY || HY(yY)) continue;
              const pY = (YY[yY] + .5 - bY[0]) ** 2 + (YY[yY + 1] + .5 - bY[1]) ** 2 + (YY[yY + 2] + .5 - bY[2]) ** 2;
              (QY > BY || pY < VY) && (qY = yY, BY = QY, VY = pY)
            }
            return qY
          }(vY, 4, YY, (YY => 1 === vY[YY + 3]), (YY => {
            const lY = qY(YY);
            return sb(lY, bY) || this.foreseen.has(lY.join()) || QY(lY)
          }), (YY => function(YY, QY, bY) {
            return (QY[0] + .5 - YY[0]) ** 2 + (QY[1] + .5 - YY[1]) ** 2 + (QY[2] + .5 - YY[2]) ** 2 <= bY ** 2
          }(lY, qY(YY), HY)));
        return -1 === BY ? null : qY(BY)
      }
    }

    function ab(YY) {
      let [QY, bY, lY] = YY;
      const HY = NQ.f.nf / 2;
      return [Math.floor(QY), Math.floor(bY), Math.floor(lY), Math.floor(QY - HY), Math.floor(QY + HY), Math.floor(bY + NQ.f.Mf), Math.floor(lY - HY), Math.floor(lY + HY)]
    }
    class Xb {
      constructor(YY, QY, bY) {
        this.api = YY, this.localPlayerId = QY, this.pickNext = bY, this.turning = null, this.pending = null, this.lastFillMs = -1 / 0, this.tap = null, this.heading = [0, 1]
      }
      look(YY) {
        const [QY, , bY] = YY.cameraDirection, lY = Math.hypot(QY, bY);
        lY > .001 && (this.heading = [QY / lY, bY / lY])
      }
      tapped(YY, QY, bY) {
        const lY = nb(this.api, this.localPlayerId),
          {
            origin: HY,
            direction: vY
          } = this.api.getActionRay(),
          qY = [...HY],
          BY = [
            [qY, [qY[0] + vY[0] * lY, qY[1] + vY[1] * lY, qY[2] + vY[2] * lY]]
          ];
        null !== YY && BY.push([qY, (0, tb.c)(YY)]), this.tap = {
          lines: BY,
          next: QY,
          ms: bY
        }
      }
      filled(YY, QY) {
        this.tap = null, this.turnFrom(YY, QY), this.retry(QY)
      }
      arrived(YY, QY) {
        const {
          tap: bY
        } = this;
        if (null === bY || QY - bY.ms > 1500) return null;
        const lY = (0, tb.c)(YY);
        return (0, tb.f)(bY.next, YY) || bY.lines.some((YY => {
          let [QY, bY] = YY;
          return function(YY, QY, bY) {
            const lY = [bY[0] - QY[0], bY[1] - QY[1], bY[2] - QY[2]],
              HY = [YY[0] - QY[0], YY[1] - QY[1], YY[2] - QY[2]],
              vY = lY[0] ** 2 + lY[1] ** 2 + lY[2] ** 2,
              qY = 0 === vY ? 0 : Math.min(1, Math.max(0, (HY[0] * lY[0] + HY[1] * lY[1] + HY[2] * lY[2]) / vY));
            return Math.hypot(HY[0] - lY[0] * qY, HY[1] - lY[1] * qY, HY[2] - lY[2] * qY)
          }(lY, QY, bY) <= .9
        })) ? (this.tap = null, this.turnFrom(YY, QY), bY.ms) : null
      }
      turnFrom(YY, QY) {
        this.pending = {
          from: YY,
          ms: QY,
          turnMs: Math.max(50, Math.min(250, QY - this.lastFillMs))
        }, this.lastFillMs = QY
      }
      retry(YY) {
        const {
          pending: QY
        } = this;
        if (null === QY) return;
        if (YY - QY.ms > 1500) return void(this.pending = null);
        const bY = this.pickNext((0, tb.c)(QY.from), (YY => (0, tb.f)(YY, QY.from)));
        if (null === bY) return;
        this.pending = null;
        const {
          turning: lY
        } = this;
        if (null !== lY && YY < lY.endMs && (0, tb.f)(lY.to, bY)) return;
        const HY = this.api.getActionRay().origin,
          vY = [bY[0] + .5 - HY[0], bY[1] + .5 - HY[1], bY[2] + .5 - HY[2]],
          qY = Math.hypot(vY[0], vY[2]);
        if (qY < .3) {
          const YY = Math.max(qY, .001);
          vY[0] = this.heading[0] * YY, vY[2] = this.heading[1] * YY
        }
        this.api.turnCamera(vY, QY.turnMs), this.turning = {
          to: bY,
          endMs: YY + QY.turnMs
        }
      }
    }
    class Tb {
      constructor(YY, QY, bY, lY) {
        this.api = YY, this.localPlayerId = QY, this.juice = bY, this.tracker = lY, this.ghostCells = [], this.palette = [], this.blockIds = [], this.occupiedCells = [], this.blueprint = "", this.layerY = 0, this.topLayerY = 0, this.layerCells = new Map, this.open = new Set, this.lastFilled = null, this.lastSeenFilled = null, this.aimed = null, this.altMs = null, this.pressFilled = !1, this.foreseen = new Map, this.turn = void 0, this.nextCell = void 0, this.chunkWatch = void 0, this.meshes = void 0, this.outline = void 0, this.chunkWatch = new IQ(YY), this.meshes = new sQ.o(YY), this.outline = new Ib(YY), this.nextCell = new Mb(YY, QY, this.foreseen), this.turn = new Xb(YY, QY, ((YY, QY) => this.nextCell.pickFrom(YY, QY)))
      }
      eZ(YY) {
        const QY = "active" === YY[0] ? `${YY[1]}|${YY[3]}|${YY[4]}|${YY[5]}|${YY[6]}` : "";
        if ("active" !== YY[0]) "built" === YY[0] && "" !== this.blueprint && this.finishLayer(1 / 0), this.ghostCells = [], this.palette = [], this.occupiedCells = [];
        else {
          const [, , , , , , , bY, lY, HY, vY] = YY;
          QY !== this.blueprint ? (this.layerCells.clear(), this.topLayerY = bY) : bY === this.layerY ? this.burstUnlisted(lY) : bY > this.layerY && this.finishLayer(bY), this.layerY = bY, this.layerCells.has(bY) || this.layerCells.set(bY, lY.filter(Rb)), this.ghostCells = lY, this.palette = HY, this.occupiedCells = vY
        }
        QY !== this.blueprint && (this.tracker.show("active" === YY[0] && YY[2] ? {
          id: YY[1],
          y: YY[4]
        } : null), this.blueprint = QY, this.open.clear(), this.foreseen.clear(), this.lastFilled = null, this.lastSeenFilled = null), this.blockIds = this.palette.map((YY => this.api.blockNameToBlockId(YY))), this.chunkWatch.watch([...this.ghostCells.filter(Rb), ...this.occupiedCells]), this.refresh()
      }
      finishLayer(YY) {
        this.burstUnlisted([]), YY > this.topLayerY && (this.juice.layerDone(this.layerCells.get(this.topLayerY)), this.topLayerY = YY)
      }
      AZ() {
        if (this.chunkWatch.changed()) return void this.refresh();
        const YY = performance.now();
        let QY = !1;
        for (const [lY, HY] of this.foreseen) {
          var bY;
          if (YY - HY > 1e3) this.foreseen.delete(lY), QY = !0, (null === (bY = this.lastFilled) || void 0 === bY ? void 0 : bY.join()) === lY && (this.lastFilled = this.lastSeenFilled)
        }(QY || this.nextCell.playerMoved()) && this.showNext()
      }
      dispose() {
        this.meshes.dispose(), this.outline.dispose()
      }
      burstUnlisted(YY) {
        const QY = new Set;
        for (let HY = 0; HY < YY.length; HY += 4) QY.add(`${YY[HY]},${YY[HY+1]},${YY[HY+2]}`);
        const bY = [],
          {
            ghostCells: lY
          } = this;
        for (let HY = 0; HY < lY.length; HY += 4) {
          const YY = `${lY[HY]},${lY[HY+1]},${lY[HY+2]}`;
          !QY.has(YY) && this.open.delete(YY) && bY.push(this.filledCell(HY))
        }
        this.burst(bY)
      }
      refresh() {
        const {
          ghostCells: YY,
          palette: QY,
          occupiedCells: bY
        } = this, lY = new sQ.n, HY = new Set, vY = [], qY = [];
        let BY = 0;
        for (let VY = 0; VY < YY.length; VY += 4) {
          const [bY, yY, pY, ZY] = [YY[VY], YY[VY + 1], YY[VY + 2], YY[VY + 3]], fY = this.api.getBlockId(bY, yY, pY), CY = `${bY},${yY},${pY}`, oY = OQ(this.blockIds[ZY], fY);
          !oY && WQ(fY) ? lY.add(bY, yY, pY, EQ(QY[ZY]), sQ.k, (0, UQ.f)(QY[ZY])) : oY ? this.open.has(CY) && vY.push(this.filledCell(VY)) : lY.add(bY, yY, pY, sQ.g, sQ.c), oY || BY++, !oY && this.api.isBlockInLoadedChunk(bY, yY, pY) && (HY.add(CY), qY.push(bY, yY, pY, WQ(fY) ? 0 : 1))
        }
        this.open = HY, this.nextCell.setCells(qY), this.tracker.update(this.layerY, this.topLayerY, BY);
        for (let VY = 0; VY < bY.length; VY += 3) {
          const [YY, QY, HY] = [bY[VY], bY[VY + 1], bY[VY + 2]];
          WQ(this.api.getBlockId(YY, QY, HY)) || lY.add(YY, QY, HY, sQ.g, sQ.c)
        }
        this.meshes.show(lY.toArray()), this.burst(vY), this.showNext(), this.turn.retry(performance.now())
      }
      burst(YY) {
        const QY = performance.now(),
          bY = [];
        for (const [HY, vY, qY] of YY) {
          const YY = [HY, vY, qY];
          this.lastSeenFilled = YY, this.foreseen.delete(YY.join()) || bY.push(YY)
        }
        const lY = this.isHolding(QY);
        for (const HY of bY) {
          if (this.lastFilled = HY, lY && this.pressFilled) {
            this.turn.filled(HY, QY);
            continue
          }
          const YY = this.turn.arrived(HY, QY);
          if (null !== YY) {
            this.pressFilled = lY;
            for (const [QY, bY] of this.foreseen) bY <= YY && this.foreseen.delete(QY)
          }
        }
        this.juice.filled(YY)
      }
      showNext() {
        var YY;
        this.outline.show(null !== (YY = this.aimed) && void 0 !== YY ? YY : this.nextCell.Jf(this.lastFilled))
      }
      afterRender(YY) {
        var QY;
        this.turn.look(YY);
        const bY = this.api.getTargetedBlock();
        this.aimed = this.pressFilled && this.isHolding(performance.now()) ? null : this.findAimed(null === bY ? null : bY.position), this.outline.show(null !== (QY = this.aimed) && void 0 !== QY ? QY : this.nextCell.get())
      }
      isHolding(YY) {
        return null !== this.altMs && YY - this.altMs <= 500
      }
      attemptAltAction(YY) {
        const QY = performance.now();
        if (this.isHolding(QY) || (this.pressFilled = !1), this.altMs = QY, this.pressFilled) return "preventPlacement";
        const bY = this.findAimed(YY);
        if (null !== bY) return this.foreseen.set(bY.join(), QY), this.lastFilled = bY, this.aimed = null, this.showNext(), this.turn.filled(bY, QY), this.pressFilled = !0, "preventPlacement";
        {
          const bY = this.nextCell.get();
          null !== bY && this.turn.tapped(YY, bY, QY)
        }
      }
      holdPressOnEntity() {
        const YY = performance.now();
        this.pressFilled && this.isHolding(YY) && (this.altMs = YY)
      }
      findAimed(YY) {
        return function(YY, QY, bY, lY, HY, vY, qY) {
          const BY = YY.wR(QY),
            VY = null === BY || null === YY.blockNameToBlockId(BY.name, !0) ? null : BY.name,
            yY = YY.getPositionView(QY),
            {
              origin: pY,
              direction: ZY
            } = YY.getActionRay(),
            fY = Ob(lY, {
              from: pY,
              dir: ZY,
              reach: nb(YY, QY),
              solid: bY
            }, (QY => {
              const bY = [lY[QY], lY[QY + 1], lY[QY + 2]];
              return !OQ(HY[lY[QY + 3]], YY.getBlockId(...bY)) && !qY.has(bY.join()) && YY.isBlockInLoadedChunk(...bY) && !sb(bY, yY)
            }), (YY => null === VY || VY === tQ(HY[lY[YY + 3]])), (YY => null !== vY && lY[YY] === vY[0] && lY[YY + 1] === vY[1] && lY[YY + 2] === vY[2]));
          return -1 === fY ? null : [lY[fY], lY[fY + 1], lY[fY + 2]]
        }(this.api, this.localPlayerId, YY, this.ghostCells, this.blockIds, this.nextCell.get(), this.foreseen)
      }
      endPress() {
        this.altMs = null, this.pressFilled = !1
      }
      filledCell(YY) {
        const {
          ghostCells: QY
        } = this, [bY, lY, HY] = EQ(this.palette[QY[YY + 3]]);
        return [QY[YY], QY[YY + 1], QY[YY + 2], bY, lY, HY]
      }
    }

    function Rb(YY, QY) {
      return QY % 4 !== 3
    }
    class Sb {
      constructor(YY) {
        this.api = YY, this.sent = !1
      }
      AZ() {
        this.sent || BY.d.get("loadingOverlayVisible") || (this.sent = !0, this.api.sendMessageToServer("plotsEntered", null))
      }
    }
    var Jb = bY(3848),
      kb = bY(65576);

    function Yl(YY, QY, bY) {
      const lY = [255 * YY, 255 * QY, 255 * bY],
        [HY, vY, qY] = lY.map((YY => YY + .4 * (255 - YY)));
      return {
        texture: "square_particle",
        capacity: 48,
        minLifeTime: .3 / kb.b,
        maxLifeTime: .55 / kb.b,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 1,
        maxEmitPower: 1,
        emitRate: 0,
        gravity: [0, -14 * kb.b * kb.b, 0],
        colorGradients: [{
          timeFraction: 0,
          minColor: [...lY, 1],
          maxColor: [HY, vY, qY, 1]
        }, {
          timeFraction: 1,
          minColor: [...lY, 0],
          maxColor: [HY, vY, qY, 0]
        }],
        blendMode: Jb.g.Standard
      }
    }
    const Ql = {
      texture: "glint",
      mipmaps: !1,
      capacity: 96,
      minLifeTime: .5 / kb.b,
      maxLifeTime: .9 / kb.b,
      minSize: .15,
      maxSize: .3,
      minEmitPower: 1,
      maxEmitPower: 1,
      emitRate: 0,
      gravity: [0, 2 * kb.b * kb.b, 0],
      colorGradients: [{
        timeFraction: 0,
        minColor: [255, 224, 97, 1],
        maxColor: [255, 166, 38, 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }],
      blendMode: Jb.g.OneOne
    };
    class bl {
      constructor(YY, QY) {
        this.api = YY, this.localPlayerId = QY, this.chips = new Map, this.sparkles = null, this.points = new Float32Array(384)
      }
      filled(YY) {
        if (this.api.particlesEnabled())
          for (const [QY, bY, lY, HY, vY, qY] of YY.slice(0, 3)) {
            const YY = `${HY},${vY},${qY}`;
            let BY = this.chips.get(YY);
            void 0 === BY && (BY = this.api.createParticles(Yl(HY, vY, qY), {
              pos: [QY + .5, bY + .5, lY + .5]
            }), this.chips.set(YY, BY));
            for (let QY = 0; QY < 8; QY++) this.setPoint(QY, .9 * (Math.random() - .5), .9 * (Math.random() - .5), .9 * (Math.random() - .5), 1.5 + 1.5 * Math.random());
            BY.emitPoints([QY + .5, bY + .5, lY + .5], this.points, 8)
          }
      }
      layerDone(YY) {
        this.api.playSound(this.localPlayerId, "magicAccent2", .7, 1.1);
        const QY = YY.length / 3;
        if (0 === QY || !this.api.particlesEnabled()) return;
        const bY = Math.min(QY, 48),
          [lY, HY, vY] = [YY[0] + .5, YY[1] + 1, YY[2] + .5];
        let qY = 0;
        for (let BY = 0; BY < bY; BY++) {
          const VY = 3 * Math.floor(BY * QY / bY);
          for (let QY = 0; QY < 2; QY++) this.setPoint(qY++, YY[VY] + Math.random() - lY, YY[VY + 1] + 1 - HY, YY[VY + 2] + Math.random() - vY, .6 + .8 * Math.random())
        }
        this.sparkles ??= this.api.createParticles(Ql, {
          pos: [lY, HY, vY]
        }), this.sparkles.emitPoints([lY, HY, vY], this.points, qY)
      }
      dispose() {
        var YY;
        for (const QY of this.chips.values()) QY.stop();
        this.chips.clear(), null === (YY = this.sparkles) || void 0 === YY || YY.stop(), this.sparkles = null
      }
      setPoint(YY, QY, bY, lY, HY) {
        const vY = 4 * YY;
        this.points[vY] = QY, this.points[vY + 1] = bY, this.points[vY + 2] = lY, this.points[vY + 3] = HY
      }
    }
    const ll = "SpecialAction1",
      Hl = "KeyY",
      vl = "KeyX";

    function ql(YY) {
      let {
        placement: QY
      } = YY;
      const bY = (0, VY.f)(TQ, QY.getView()),
        {
          t: lY
        } = (0, pY.B)(),
        {
          isTouchScreen: HY
        } = (0, BY.o)(["isTouchScreen"]),
        qY = (0, vY.useContext)(LY),
        ZY = null !== bY,
        oY = ZY && !bY.blocked && !bY.waiting;
      if ((0, DY.b)((YY => ZY && !YY.repeat && !(0, GY.isTypingInInput)() && !(0, CY.w)() && !HY), (YY => {
          const bY = function(YY, QY, bY) {
            if (YY === vl) return QY.stop;
            if (YY === Hl) return bY ? QY.build : Vl;
            return yY.v[ll].includes(YY) ? QY.rotate : null
          }(YY.code, QY, oY);
          null !== bY && (YY.stopPropagation(), bY())
        })), !ZY) return null;
      let xY = HY ? "plotsGame:placementHintTouch" : "plotsGame:placementHint";
      return bY.blocked ? xY = "plotsGame:placementOffPlot" : bY.toClear > 0 ? xY = "plotsGame:placementClear" : "placeSpot" !== qY.hint && "placeBuild" !== qY.hint || (xY = null), (0, uY.jsx)(FY.g, {
        placement: "bottom",
        children: (0, uY.jsxs)("div", {
          ref: qY.placementCardRef,
          className: "PlotsPlacementCard",
          children: [(0, uY.jsx)("div", {
            className: "PlotsPlacementCardTitle SmallTextBold",
            children: lY(cY(bY.id).displayName.translationKey)
          }), null !== xY && (0, uY.jsx)("div", {
            className: fY()("PlotsPlacementCardHint SmallTextLight", {
              Nudge: bY.refusals > 0
            }),
            children: lY(xY)
          }, bY.refusals), (0, uY.jsxs)("div", {
            className: "PlotsPlacementCardButtons",
            children: [(0, uY.jsxs)(fb.e, {
              onClick: QY.rotate,
              children: [(0, uY.jsx)(Bl, {
                noaAction: ll
              }), lY("plotsGame:placementRotate")]
            }), (0, uY.jsxs)(fb.R, {
              onClick: QY.stop,
              children: [(0, uY.jsx)(Bl, {
                keyCode: vl
              }), lY("general:cancel")]
            }), (0, uY.jsx)("span", {
              ref: qY.buildRef,
              className: fY()("PlotsPlacementBuild", {
                Pulse: "placeBuild" === qY.hint && oY && HY
              }),
              children: (0, uY.jsxs)(fb.n, {
                disabled: !oY,
                onClick: QY.build,
                children: [(0, uY.jsx)(Bl, {
                  keyCode: Hl
                }), lY("plotsGame:placementBuild")]
              })
            })]
          })]
        })
      })
    }

    function Bl(YY) {
      return (0, uY.jsx)(eY.b, {
        className: "PlotsPlacementKey",
        ...YY
      })
    }

    function Vl() {}
    var yl = bY(4110),
      pl = bY(38720),
      Zl = bY(2596),
      fl = bY(1574);
    const Cl = {
      own: "crown",
      shared: "user-group",
      other: "house"
    };

    function ol(YY) {
      let {
        hud: QY
      } = YY;
      const bY = (0, VY.f)(QQ, QY.getPlot()),
        [lY, HY] = (0, vY.useState)(null),
        qY = (0, pl.J)(lY);
      if ("none" === bY[0]) return null;
      const [, BY, yY, pY, ZY, CY] = bY;
      return (0, uY.jsx)("div", {
        className: fY()("PlotsPlotBannerContainer", {
          Below: qY
        }),
        children: (0, uY.jsx)(Fl, {
          plotX: BY,
          plotZ: yY,
          ownerName: pY,
          ownerId: ZY,
          relation: CY,
          plaqueRef: HY
        }, `${BY},${yY}`)
      })
    }

    function Fl(YY) {
      var QY, bY;
      let {
        plotX: lY,
        plotZ: HY,
        ownerName: vY,
        ownerId: qY,
        relation: BY,
        plaqueRef: VY
      } = YY;
      const {
        t: yY
      } = (0, pY.B)(), ZY = (0, Zl.k)("hiddenPlayerNames"), CY = (0, Zl.k)("players"), oY = null === qY ? null : null !== (QY = null === (bY = CY.byId[qY]) || void 0 === bY ? void 0 : bY.cosmetics) && void 0 !== QY ? QY : null, FY = yY("plotsGame:plotBannerCoords", {
        x: lY,
        z: HY
      }), KY = "own" === BY || null !== vY;
      return (0, uY.jsxs)("div", {
        ref: VY,
        className: fY()("PlotsPlotBanner", {
          Own: "own" === BY,
          Shared: "shared" === BY
        }),
        role: "status",
        children: [(0, uY.jsxs)("span", {
          className: fY()("PlotsPlotBannerSeal", {
            Face: null !== oY
          }),
          children: [null !== oY && (0, uY.jsx)(yl.e, {
            cosmetics: oY
          }), null === oY && (0, uY.jsx)(xY.e, {
            name: Cl[BY]
          })]
        }), (0, uY.jsxs)("div", {
          className: "PlotsPlotBannerText",
          children: [(0, uY.jsxs)("div", {
            className: "PlotsPlotBannerTitle SmallTextBold",
            children: ["own" === BY && yY("plotsGame:plotBannerYours"), "own" !== BY && null !== vY && yY("plotsGame:plotBannerOwner", {
              name: (0, fl.g)(vY, ZY)
            }), !KY && FY]
          }), KY && (0, uY.jsxs)("div", {
            className: "PlotsPlotBannerCoords SmallTextLight",
            children: [FY, "shared" === BY && (0, uY.jsx)("span", {
              className: "PlotsPlotBannerBadge",
              children: yY("plotsGame:plotBannerShared")
            })]
          })]
        })]
      })
    }
    const xl = function(YY, QY, bY, lY) {
      let {
        localPlayerId: HY
      } = lY;
      const BY = new HQ;
      let VY = null,
        yY = null,
        pY = null,
        ZY = null,
        fY = null,
        CY = null;
      const oY = [];
      return {
        onCreate: YY => {
          VY = new bl(YY, HY);
          const QY = new YQ;
          yY = new Tb(YY, HY, VY, QY), pY = new SQ(YY, HY), ZY = new iY(YY, pY), fY = new Zb(YY, HY, yY.nextCell), CY = new Sb(YY), oY.push((0, qY.X)((0, vY.createElement)(Vb, {
            hud: BY,
            guide: fY,
            tracker: QY,
            placement: pY
          }, (0, vY.createElement)(ol, {
            hud: BY
          }), (0, vY.createElement)(WY, {
            journal: ZY
          }), (0, vY.createElement)(lb, {
            placement: pY
          }), (0, vY.createElement)(ql, {
            placement: pY
          })), {
            content: (0, vY.createElement)(ub, {
              journal: ZY,
              hud: BY,
              guide: fY
            })
          }))
        },
        AZ: () => {
          CY.AZ(), yY.AZ(), pY.AZ(), ZY.AZ()
        },
        onPlayerAttemptAltAction: (YY, QY, bY, lY, HY, vY) => {
          if (null !== vY) return void yY.holdPressOnEntity();
          const qY = void 0 === QY ? null : [QY, bY, lY];
          return yY.attemptAltAction(qY)
        },
        onPlayerClickUp: () => {
          yY.endPress()
        },
        onAfterRender: (YY, QY) => {
          pY.afterRender(QY), yY.afterRender(QY), fY.afterRender(QY)
        },
        onClose: () => {
          for (const YY of oY) YY();
          VY.dispose(), yY.dispose(), pY.dispose(), VY = null, yY = null, pY = null, ZY = null, fY = null, CY = null
        },
        onReceivedMessageFromServer: (YY, QY) => {
          if ("plotsPlot" === YY) BY.receivePlot(QY);
          else if ("plotsBlueprint" === YY) {
            const YY = QY;
            yY.eZ(YY), pY.eZ(YY)
          } else "plotsJournal" === YY ? ZY.eZ(QY) : "plotsJournalOpen" === YY ? ZY.openFromServer(QY) : "plotsPreviewEnd" === YY ? pY.endFromServer() : "plotsGuide" === YY ? BY.receiveGuide(QY) : "plotsGuideDone" === YY && BY.receiveGuideDone()
        }
      }
    }
  },
  65576: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => lY,
      f: () => vY
    });
    const lY = 1 / .6,
      HY = {
        kind: "smokePuff"
      };
    class vY {
      constructor(YY, QY, bY) {
        this.style = YY, this.capacity = QY, this.half = bY, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(YY, QY, bY) {
        var lY;
        let HY = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (bY === this.lastFrame) return !1;
        if (this.lastFrame = bY, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const vY = null !== (lY = this.particles) && void 0 !== lY ? lY : this.make(YY, QY, bY);
        return vY && (vY.moveTo(QY, this.half), vY.emit(HY)), !0
      }
      make(YY, QY, bY) {
        if (bY - this.failedFrame < this.retryFrames && bY >= this.failedFrame) return null;
        const vY = YY.createParticles(function(YY, QY) {
          var bY;
          const [
            [vY, qY, BY],
            [VY, yY, pY]
          ] = YY.colours, [ZY, fY] = "number" === typeof YY.alpha ? [YY.alpha, YY.alpha] : YY.alpha, CY = {
            minColor: [vY, qY, BY, ZY],
            maxColor: [VY, yY, pY, fY]
          }, oY = [{
            timeFraction: 0,
            ...CY
          }];
          return YY.hold && oY.push({
            timeFraction: YY.hold,
            ...CY
          }), oY.push({
            timeFraction: 1,
            minColor: [vY, qY, BY, 0],
            maxColor: [VY, yY, pY, 0]
          }), {
            texture: null !== (bY = YY.texture) && void 0 !== bY ? bY : YY.soft ? HY : "square_particle",
            capacity: QY,
            minLifeTime: YY.life[0] / lY,
            maxLifeTime: YY.life[1] / lY,
            minEmitPower: YY.power[0] * lY,
            maxEmitPower: YY.power[1] * lY,
            minSize: YY.size[0],
            maxSize: YY.size[1],
            emitRate: 0,
            gravity: [0, YY.lift * lY * lY, 0],
            dir1: [-YY.spread, 1, -YY.spread],
            dir2: [YY.spread, 1, YY.spread],
            colorGradients: oY,
            blendMode: YY.blendMode
          }
        }(this.style, this.capacity), {
          pos: QY,
          half: this.half
        });
        return vY.isLive() ? (this.retryFrames = 0, this.particles = vY, vY) : (vY.dispose(), this.failedFrame = bY, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var YY;
        null === (YY = this.particles) || void 0 === YY || YY.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  42154: (YY, QY, bY) => {
    bY.d(QY, {
      e: () => qY,
      f: () => BY,
      h: () => VY
    });
    const lY = new Map,
      HY = [];

    function vY() {
      for (const YY of HY) YY()
    }

    function qY(YY) {
      var QY;
      return lY.set(YY, (null !== (QY = lY.get(YY)) && void 0 !== QY ? QY : 0) + 1), vY(), () => {
        const QY = lY.get(YY) - 1;
        0 === QY ? lY.delete(YY) : lY.set(YY, QY), vY()
      }
    }

    function BY() {
      return [...lY.keys()]
    }

    function VY(YY) {
      HY.push(YY)
    }
  },
  37989: (YY, QY, bY) => {
    bY.d(QY, {
      C: () => OY,
      F: () => WY,
      H: () => iY,
      L: () => tY,
      e: () => VY,
      h: () => hY,
      j: () => BY,
      k: () => zY,
      o: () => jY,
      s: () => LY,
      v: () => gY,
      x: () => dY,
      y: () => rY,
      z: () => uY
    });
    var lY = bY(29);
    const HY = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      vY = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      qY = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      BY = vY.filter((YY => "docsButton" !== YY)),
      VY = qY.filter((YY => "aiHelperButton" !== YY)),
      yY = "codeEditorTutorials",
      pY = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ZY = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let fY = null,
      CY = null;
    const oY = new Set,
      FY = new Set;
    let xY = null;
    const KY = new Set,
      eY = new Set;

    function DY() {
      eY.forEach((YY => {
        YY()
      }))
    }

    function GY() {
      if (!fY) {
        const YY = lY.k.getItem(yY);
        fY = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof YY && null !== YY ? YY : {}
        }
      }
      return fY
    }

    function AY(YY) {
      const QY = GY();
      QY[YY] || (fY = {
        ...QY,
        [YY]: !0
      }, lY.k.setItem(yY, fY))
    }

    function LY(YY) {
      return "docsOverview" === YY ? vY : "aiHelperOverview" === YY ? qY : CY ? HY[CY] : []
    }

    function mY(YY) {
      return ("worldCodeButton" !== YY || !GY().worldCodeIntroShown) && !KY.has(YY)
    }

    function PY(YY) {
      var QY;
      return (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY ? xY.stepsDone : oY
    }

    function rY(YY, QY) {
      if (! function(YY) {
          return xY ? xY.name === YY : "welcome" === YY
        }(YY) || !mY(QY) || PY(YY).has(QY)) return !1;
      if (xY) return !0;
      const bY = pY[QY];
      return bY ? !GY()[bY] || FY.has(QY) : !GY()[ZY[YY]]
    }

    function jY(YY) {
      var QY;
      return null !== (QY = LY(YY).find((QY => rY(YY, QY)))) && void 0 !== QY ? QY : null
    }

    function cY(YY) {
      var QY;
      AY(ZY[YY]), (null === (QY = xY) || void 0 === QY ? void 0 : QY.name) === YY && (xY = null)
    }

    function hY(YY) {
      const QY = (xY ? [xY.name] : ["welcome", "docsOverview"]).find((QY => jY(QY) === YY));
      if (!QY) return;
      PY(QY).add(YY);
      const bY = pY[YY];
      bY && (AY(bY), xY || FY.add(YY)), null === jY(QY) && cY(QY), DY()
    }

    function wY(YY, QY) {
      const bY = LY(YY),
        lY = PY(YY);
      for (let HY = bY.indexOf(QY) - 1; HY >= 0; HY--)
        if (lY.has(bY[HY]) && mY(bY[HY])) return bY[HY];
      return null
    }

    function dY(YY, QY) {
      return null !== wY(YY, QY)
    }

    function gY(YY, QY) {
      const bY = wY(YY, QY);
      bY && (PY(YY).delete(bY), DY())
    }

    function zY(YY) {
      cY(YY), "welcome" === YY && LY("welcome").forEach((YY => {
        const QY = pY[YY];
        QY && AY(QY)
      })), DY()
    }

    function iY(YY) {
      xY = {
        name: YY,
        stepsDone: new Set
      }, DY()
    }

    function uY() {
      (xY || 0 !== oY.size || 0 !== FY.size) && (xY = null, oY.clear(), FY.clear(), DY())
    }

    function OY(YY, QY) {
      const bY = QY ? YY : CY === YY ? null : CY;
      bY !== CY && (CY = bY, DY())
    }

    function WY(YY, QY) {
      KY.has(YY) === QY && (QY ? KY.delete(YY) : KY.add(YY), DY())
    }

    function tY(YY) {
      return eY.add(YY), () => {
        eY.delete(YY)
      }
    }
  },
  66116: (YY, QY, bY) => {
    bY.d(QY, {
      d: () => qY,
      f: () => ZY
    });
    var lY = bY(12541),
      HY = bY(12576),
      vY = bY(12597);
    const qY = [0, 0, 0, 1, 1, 1],
      BY = (0, HY.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      VY = (0, HY.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      yY = (0, HY.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      pY = [0, 1, 2, 3].map((YY => (0, HY.e)((0, HY.p)([
        [3, 2, 0, 5, 7, 3]
      ], YY))));

    function ZY(YY) {
      const {
        TF: QY,
        model: bY,
        blockModel: HY,
        meta: ZY
      } = lY.f[YY];
      return void 0 !== QY ? QY : "CentreCross" === bY ? BY : null !== HY && void 0 !== HY && HY.startsWith("torch") ? ZY.halfblockPlacement === vY.e.side ? pY[ZY.rot - 1] : ZY.halfblockPlacement === vY.e.top ? yY : VY : qY
    }
  },
  41957: (YY, QY, bY) => {
    function lY(YY, QY) {
      return null === YY || null === QY ? YY === QY : YY[0] === QY[0] && YY[1] === QY[1] && YY[2] === QY[2]
    }

    function HY(YY) {
      return [YY[0] + .5, YY[1] + .5, YY[2] + .5]
    }
    bY.d(QY, {
      c: () => HY,
      f: () => lY
    })
  },
  41980: (YY, QY, bY) => {
    function lY(YY) {
      return YY.includes("Leaf Bed")
    }

    function HY(YY) {
      return / Bed(?: Head)?(?:\||$)/.test(YY) && !lY(YY)
    }

    function vY(YY) {
      return YY.includes(" Strongbed")
    }

    function qY(YY) {
      return lY(YY) || HY(YY) || vY(YY)
    }
    bY.d(QY, {
      c: () => qY,
      g: () => lY,
      j: () => vY,
      m: () => HY
    })
  },
  41974: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => BY
    });
    var lY = bY(41980),
      HY = bY(12541);
    let vY = null;

    function qY() {
      if (null !== vY) return vY;
      const YY = [],
        QY = [],
        bY = [],
        qY = [];
      for (const vY of Object.keys(HY.k))(0, lY.g)(vY) ? YY.push(vY) : (0, lY.m)(vY) && QY.push(vY), (0, lY.j)(vY) && bY.push(vY), (vY.includes(" Bed Head") || vY.includes(" Strongbed Head")) && qY.push(vY);
      return vY = {
        leafBeds: YY,
        woolBeds: QY,
        strongBeds: bY,
        beds: [...YY, ...QY, ...bY],
        bedHeads: qY
      }, vY
    }
    const BY = {
      get leafBeds() {
        return qY().leafBeds
      },
      get woolBeds() {
        return qY().woolBeds
      },
      get strongBeds() {
        return qY().strongBeds
      },
      get beds() {
        return qY().beds
      },
      get bedHeads() {
        return qY().bedHeads
      },
      blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
    }
  },
  66038: YY => {
    YY.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYUlEQVR4nGNgIBP8R8NYwX+GDVNRMQOm4v8MC9qxYwZUxf//b+T4//8A+///51khGMTeyIGp8Nz0gv8MDoFgGsbeUB2BXeHESHcUjFNhR4Dj/zp3OzAGsbEphHgIOyYNAACzzGY5JF2GbAAAAABJRU5ErkJggg=="
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);