export const id = 28;
export const ids = [28];
export const modules = {
  42099: (OO, DO, MO) => {
    MO.d(DO, {
      B: () => gO,
      C: () => AO,
      e: () => pO,
      i: () => XO,
      j: () => PO,
      k: () => xO,
      l: () => kO,
      n: () => aO,
      o: () => QO,
      q: () => LO,
      u: () => wO,
      y: () => CO,
      z: () => ZO
    });
    var TO = MO(63),
      SO = MO(4935),
      HO = MO(4370),
      IO = MO(18),
      uO = MO(6626);
    const kO = 8,
      aO = "InGameHeaderContainer",
      QO = "TopRightElements",
      LO = "TopRightAlerts";

    function gO(OO) {
      const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const DO = document.querySelector(`.${aO}`),
          MO = document.querySelector(`.${QO}`),
          TO = () => {
            const TO = OO.getBoundingClientRect(),
              SO = DO ? DO.getBoundingClientRect().right : 0,
              IO = MO ? MO.getBoundingClientRect().left : window.innerWidth,
              uO = TO.left < SO + kO,
              aO = TO.right > IO - kO;
            HO(uO || aO)
          };
        TO();
        const SO = new ResizeObserver(TO);
        return SO.observe(OO), DO && SO.observe(DO), MO && SO.observe(MO), () => {
          SO.disconnect()
        }
      }), [OO, DO]), MO
    }
    const zO = `.InGameUi .${aO}`,
      EO = [zO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      PO = `.InGameUi .${QO}`,
      xO = `${PO} .${uO.e}`,
      XO = "cornerPushed",
      pO = 1e3;

    function wO(OO, DO, MO) {
      for (const TO of MO) DO.includes(TO) || OO.observe(TO);
      for (const TO of DO) MO.includes(TO) || OO.unobserve(TO);
      return MO
    }

    function CO(OO, DO) {
      return KO(OO).some((OO => UO(OO, DO)))
    }

    function ZO(OO, DO) {
      return KO(OO).some((OO => {
        var MO;
        return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
      }))
    }

    function KO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
    }

    function UO(OO, DO) {
      const MO = OO.getBoundingClientRect(),
        TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
    }
    const sO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function AO(OO) {
      let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
      return (0, TO.useLayoutEffect)((() => {
        if (!OO) return;
        const TO = new ResizeObserver((() => {
          KO()
        }));
        TO.observe(OO), DO && DO !== OO && TO.observe(DO);
        let uO = [],
          gO = null;

        function XO(OO, DO, MO) {
          aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
            top: OO,
            bottom: DO,
            belowToasts: MO
          }))
        }

        function ZO(OO) {
          var MO, TO;
          const SO = null !== (MO = null === DO || void 0 === DO || null === (TO = DO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : 0;
          return Math.ceil(OO + kO / 2) - Math.round(SO)
        }

        function KO() {
          var DO;
          const HO = OO.getBoundingClientRect(),
            IO = Math.ceil(HO.bottom),
            aO = function() {
              var OO, DO;
              const MO = EO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              gO = SO ? document.querySelector(xO) : null;
              const HO = null === (OO = gO) || void 0 === OO ? void 0 : OO.closest(PO),
                IO = null === (DO = gO) || void 0 === DO ? void 0 : DO.closest(`.${LO}`);
              return uO = wO(TO, uO, gO && HO && IO ? [...MO, gO, HO, IO] : MO), MO
            }(),
            QO = function(OO) {
              if (!gO) return null;
              const DO = gO.getBoundingClientRect();
              return DO.height <= 0 ? null : CO(gO, OO) ? ZO(DO.bottom) : null
            }(HO),
            pO = aO.filter((OO => {
              const DO = OO.getBoundingClientRect();
              return DO.width > 0 && DO.height > 0 && HO.left < DO.right + kO && HO.right > DO.left - kO
            }));
          if (0 === pO.length && !MO) return void XO(null, IO, QO);
          const KO = aO.find((OO => OO.matches(zO)));
          XO(ZO(Math.max(null !== (DO = null === KO || void 0 === KO ? void 0 : KO.getBoundingClientRect().bottom) && void 0 !== DO ? DO : 0, ...pO.map((OO => OO.getBoundingClientRect().bottom)))), IO, QO)
        }
        QO.current = KO;
        const UO = setInterval(KO, pO);
        KO(), window.addEventListener("resize", KO);
        const sO = (0, IO.o)(HO.f, KO);
        return () => {
          QO.current = null, TO.disconnect(), clearInterval(UO), window.removeEventListener("resize", KO), sO()
        }
      }), [OO, DO, MO, SO]), (0, TO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [uO.top, uO.belowToasts]), uO
    }
  },
  66441: (OO, DO, MO) => {
    MO.d(DO, {
      c: () => kO,
      g: () => IO,
      i: () => uO,
      k: () => aO,
      m: () => LO,
      n: () => gO,
      p: () => QO
    });
    const TO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      SO = [0, 1, 2, 0, 2, 3],
      HO = [4, 5];

    function IO(OO, DO, MO, TO, SO) {
      for (let IO = 0; IO < 6; IO++) HO.includes(IO) === SO && zO(OO, DO, MO, TO, IO)
    }

    function uO(OO, DO, MO, TO) {
      for (let SO = 0; SO < 6; SO++) zO(OO, DO, MO, TO, SO)
    }

    function kO(OO, DO, MO, TO, SO) {
      for (let HO = 0; HO < 3; HO++) {
        const [IO, kO] = [(HO + 1) % 3, (HO + 2) % 3];
        for (const aO of [-1, 1])
          for (const QO of [-1, 1]) {
            const LO = [MO[0], MO[1], MO[2]];
            LO[IO] += aO * TO[IO] / 2, LO[kO] += QO * TO[kO] / 2;
            const gO = [SO, SO, SO];
            gO[HO] = TO[HO] + SO, uO(OO, DO, LO, gO)
          }
      }
    }

    function aO(OO, DO, MO, HO, IO) {
      for (let uO = 0; uO < 6; uO++)
        for (const kO of [0, 1]) {
          const [aO, QO, LO] = [kO + 2, kO + 1, (kO + 3) % 4], gO = OO.length / 3;
          for (const [DO, SO] of [
              [kO, QO],
              [aO, QO],
              [aO, LO],
              [kO, LO]
            ])
            for (let kO = 0; kO < 3; kO++) {
              const aO = TO[3 * (4 * uO + DO) + kO],
                QO = TO[3 * (4 * uO + SO) + kO];
              OO.push((aO + (QO - aO) * IO) * HO / 2 + MO[kO])
            }
          for (const OO of SO) DO.push(gO + OO)
        }
    }

    function QO(OO, DO, MO) {
      const TO = [DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2]],
        SO = [(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2],
        HO = [];
      for (let IO = 0; IO < 3; IO++) {
        const uO = (IO + 1) % 3,
          kO = (IO + 2) % 3;
        for (const aO of [OO[uO], DO[uO]])
          for (const QO of [OO[kO], DO[kO]]) {
            const OO = [0, 0, 0],
              DO = [MO, MO, MO];
            OO[IO] = SO[IO], DO[IO] = TO[IO] + MO, OO[uO] = aO, OO[kO] = QO, HO.push([OO, DO])
          }
      }
      return HO
    }

    function LO(OO, DO, MO) {
      const TO = DO[0][0],
        SO = [],
        HO = [];
      for (const [IO, kO] of DO) uO(SO, HO, [IO[0] - TO[0], IO[1] - TO[1], IO[2] - TO[2]], kO);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function gO(OO, DO, MO, TO) {
      const SO = [],
        HO = [];
      for (const [IO, kO, aO, QO, LO, gO] of DO) uO(SO, HO, [QO + .5, LO + .5, gO + .5], [IO, kO, aO]);
      return OO.createGameMesh({
        positions: SO,
        indices: HO
      }, MO, TO)
    }

    function zO(OO, DO, MO, HO, IO) {
      let [uO, kO, aO] = MO, [QO, LO, gO] = HO;
      const zO = OO.length / 3;
      for (let SO = 4 * IO; SO < 4 * IO + 4; SO++) OO.push(TO[3 * SO] * QO / 2 + uO, TO[3 * SO + 1] * LO / 2 + kO, TO[3 * SO + 2] * gO / 2 + aO);
      for (const TO of SO) DO.push(zO + TO)
    }
  },
  66956: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => NO
    });
    var TO = MO(63),
      SO = MO(4260),
      HO = MO(66965);
    const IO = [1, .62, .05],
      uO = [.35, .45, .55, .65, .55, .45].map((OO => ({
        size: .85,
        alpha: OO,
        crossed: !1
      })));
    class kO {
      constructor(OO) {
        this.api = OO, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new HO.n(OO)
      }
      iL(OO) {
        this.cells = OO, this.shown = "", 0 === OO.length && this.meshes.dispose()
      }
      afterRender(OO) {
        if (0 === this.cells.length) return;
        this.pulseMs += OO;
        const DO = uO[Math.floor(this.pulseMs / 160) % uO.length],
          MO = new HO.j,
          TO = [];
        for (let HO = 0; HO < this.cells.length; HO += 3) {
          const [OO, SO, uO] = [this.cells[HO], this.cells[HO + 1], this.cells[HO + 2]];
          this.api.isBlockInLoadedChunk(OO, SO, uO) && 0 === this.api.getBlockId(OO, SO, uO) && (MO.add(OO, SO, uO, IO, DO), TO.push(OO, SO, uO))
        }
        const SO = `${uO.indexOf(DO)}|${TO.join(",")}`;
        SO !== this.shown && (this.shown = SO, this.meshes.show(MO.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var aO = MO(18),
      QO = MO(66611);
    const LO = "obQuestCardChanged",
      gO = "obBlockPop",
      zO = "obPhaseParty";
    class EO {
      constructor(OO) {
        this.getOneBlockPos = OO, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(OO) {
        null === this.holdTimeout ? (this.card = OO, aO.k.kL(LO, OO, !0), "task" === OO[0] && OO[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const OO = this.pending;
          this.pending = null, null !== OO && this.receiveCard(OO)
        }), 1e3))) : this.pending = OO
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(OO) {
        aO.k.kL(gO, OO, !0)
      }
      receiveParty(OO) {
        aO.k.kL(zO, OO, !0)
      }
      setPointer(OO) {
        this.pointer = OO
      }
      afterRender(OO) {
        const DO = this.pointer;
        if (null === DO) return;
        const MO = this.getOneBlockPos(),
          TO = null === MO ? null : OO.projectWorldPosToViewport([MO[0] + .5, MO[1] + 1.9, MO[2] + .5]),
          SO = null !== TO && TO.x >= 0 && TO.x <= 100 && TO.y >= 0 && TO.y <= 100;
        (0, QO.g)(DO, !SO), SO && (0, QO.d)(DO, Math.round(100 * TO.x) / 100, Math.round(100 * TO.y) / 100)
      }
    }
    var PO = MO(2743),
      xO = MO(1926),
      XO = MO(1489),
      pO = MO(1386);
    let wO = 1;

    function CO() {
      const [OO, DO] = (0, TO.useState)([]), [MO, SO] = (0, TO.useState)(null);
      return (0, xO.f)(gO, (() => {
        const OO = {
          id: wO++,
          driftRem: 6 * (Math.random() - .5)
        };
        DO((DO => [...DO.slice(-4), OO])), setTimeout((() => {
          DO((DO => DO.filter((DO => DO.id !== OO.id))))
        }), 900)
      })), (0, xO.f)(zO, (OO => {
        SO({
          id: wO++,
          wire: OO
        })
      })), (0, pO.jsxs)(pO.Fragment, {
        children: [(0, pO.jsx)("div", {
          className: "OBBlockPops",
          children: OO.map((OO => (0, pO.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${OO.driftRem}rem`
            },
            children: (0, pO.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, OO.id)))
        }), null !== MO && (0, pO.jsx)(KO, {
          wire: MO.wire,
          onDone: () => {
            SO((OO => (null === OO || void 0 === OO ? void 0 : OO.id) === MO.id ? null : OO))
          }
        }, MO.id)]
      })
    }
    const ZO = {
      Forest: "oneblockGame:phaseForest",
      Plains: "oneblockGame:phasePlains",
      Hills: "oneblockGame:phaseHills",
      Village: "oneblockGame:phaseVillage",
      Ocean: "oneblockGame:phaseOcean",
      Blossom: "oneblockGame:phaseBlossom",
      Caves: "oneblockGame:phaseCaves",
      Jungle: "oneblockGame:phaseJungle",
      Desert: "oneblockGame:phaseDesert",
      Ruins: "oneblockGame:phaseRuins",
      Swamp: "oneblockGame:phaseSwamp",
      Dungeon: "oneblockGame:phaseDungeon",
      Frozen: "oneblockGame:phaseFrozen",
      Mountains: "oneblockGame:phaseMountains",
      Rainbow: "oneblockGame:phaseRainbow",
      Volcano: "oneblockGame:phaseVolcano",
      Moon: "oneblockGame:phaseMoon",
      Canyon: "oneblockGame:phaseCanyon",
      Abyss: "oneblockGame:phaseAbyss"
    };

    function KO(OO) {
      let {
        wire: DO,
        onDone: MO
      } = OO;
      const {
        t: SO
      } = (0, XO.E)(), [HO, IO, uO, kO] = DO, aO = Object.hasOwn(ZO, HO) ? SO(ZO[HO]) : HO, QO = (0, TO.useRef)(MO);
      return QO.current = MO, (0, TO.useEffect)((() => {
        const OO = setTimeout((() => {
          QO.current()
        }), 5200);
        return () => {
          clearTimeout(OO)
        }
      }), []), (0, pO.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, pO.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((OO, DO) => (0, pO.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * DO % 100 + "%",
              "--ob-confetti-delay": DO % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (DO % 2 === 0 ? 1 : -1)
            }
          }, DO)))
        }), (0, pO.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": IO
          },
          children: [(0, pO.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: SO("oneblockGame:obPartyUnlocked", {
              phase: aO
            })
          }), uO.length > 0 && (0, pO.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, pO.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: SO("oneblockGame:obPartyNewBlocks")
            }), uO.map((OO => (0, pO.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, pO.jsx)(PO.e, {
                itemName: OO,
                amount: 1
              })
            }, OO)))]
          }), kO && (0, pO.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, pO.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, pO.jsx)(PO.e, {
                itemName: "Chest",
                amount: 1
              })
            }), SO("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var UO = MO(1348),
      sO = MO.n(UO),
      AO = MO(42099);
    const RO = {
      mine_1: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMineFirst",
        touchKey: "oneblockGame:obCardMineFirstTouch"
      },
      mine_5: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      mine_10: {
        icon: "Wood Pickaxe",
        key: "oneblockGame:obCardMine"
      },
      collect_dirt: {
        icon: "Dirt",
        key: "oneblockGame:obCardCollect"
      },
      place_5: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      place_3: {
        icon: "Dirt",
        key: "oneblockGame:obPlaceHint",
        touchKey: "oneblockGame:obPlaceHintTouch"
      },
      reach_plains: {
        icon: "Grass Block",
        key: "oneblockGame:obCardPlains"
      },
      collect_coins: {
        icon: "Gold Coin",
        key: "oneblockGame:obCardCoins"
      }
    };

    function jO(OO) {
      let {
        hud: DO
      } = OO;
      const MO = (0, xO.g)(LO, DO.getCard());
      if ("none" === MO[0] || void 0 === RO[MO[1]]) return null;
      const [, TO, SO, HO, IO, uO, kO, aO, QO, gO] = MO;
      return (0, pO.jsxs)(pO.Fragment, {
        children: [(0, pO.jsx)(eO, {
          task: RO[TO],
          progress: SO,
          goal: HO,
          completed: IO,
          mineFirst: uO,
          pickBlockKey: gO,
          plains: "reach_plains" === TO ? null : {
            blocksMined: kO,
            plainsAt: aO
          },
          touch: QO
        }, TO), "mine_1" === TO && 0 === SO && !IO && (0, pO.jsx)(iO, {
          hud: DO
        })]
      })
    }

    function eO(OO) {
      let {
        task: DO,
        progress: MO,
        goal: SO,
        completed: HO,
        mineFirst: IO,
        pickBlockKey: uO,
        plains: kO,
        touch: aO
      } = OO;
      const {
        t: QO
      } = (0, XO.E)(), [LO, gO] = (0, TO.useState)(null), zO = (0, AO.B)(LO);
      let EO = QO(aO && DO.touchKey ? DO.touchKey : DO.key);
      return null !== uO ? EO = QO("oneblockGame:obPickABlock", {
        key: uO
      }) : IO > 0 && (EO = QO("oneblockGame:obMineFirst", {
        count: IO
      })), (0, pO.jsx)("div", {
        className: sO()("OBQuestCardContainer", {
          Below: zO
        }),
        children: (0, pO.jsxs)("div", {
          ref: gO,
          className: sO()("OBQuestCard", {
            Completed: HO,
            Short: IO > 0 || null !== uO
          }),
          role: "status",
          children: [(0, pO.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, pO.jsx)(PO.e, {
              itemName: DO.icon,
              amount: 1
            }), HO && (0, pO.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, pO.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, pO.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: EO
            }), SO > 1 && (0, pO.jsx)(yO, {
              className: "OBQuestCardTaskBar",
              progress: MO,
              goal: SO
            }), null !== kO && kO.blocksMined < kO.plainsAt && (0, pO.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, pO.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: QO("oneblockGame:obCardPlainsIn", {
                  count: kO.plainsAt - kO.blocksMined
                })
              }), (0, pO.jsx)(yO, {
                className: "OBQuestCardPlainsBar",
                progress: kO.blocksMined,
                goal: kO.plainsAt,
                hideCount: !0
              })]
            })]
          }), HO && (0, pO.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function yO(OO) {
      let {
        className: DO,
        progress: MO,
        goal: TO,
        hideCount: SO = !1
      } = OO;
      const HO = Math.min(MO, TO);
      return (0, pO.jsxs)("div", {
        className: sO()("OBQuestCardBar", DO),
        children: [(0, pO.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": TO,
          "aria-valuenow": HO,
          children: (0, pO.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${TO>0?HO/TO:0})`
            }
          })
        }), !SO && (0, pO.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [HO, "/", TO]
        })]
      })
    }

    function iO(OO) {
      let {
        hud: DO
      } = OO;
      return (0, pO.jsx)("div", {
        ref: OO => {
          DO.setPointer(OO)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, pO.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const YO = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const WO = 6400;

    function fO(OO, DO) {
      const MO = Math.ceil((OO - 3200) / WO);
      if (MO !== Math.ceil((DO - 3200) / WO) || MO <= 0) return null;
      const TO = MO * WO + 6;
      return [TO, 10, TO]
    }
    const NO = function(OO, DO, MO, HO) {
      let IO, {
          localPlayerId: uO
        } = HO,
        aO = [],
        QO = null,
        LO = null;
      const gO = new EO((() => {
        const OO = IO.getPositionView(uO);
        return null === OO ? null : fO(OO[0], OO[2])
      }));
      return {
        onCreate: OO => {
          IO = OO, QO = new kO(IO), LO = (0, SO.P)((0, TO.createElement)(TO.Fragment, null, (0, TO.createElement)(jO, {
            hud: gO
          }), (0, TO.createElement)(CO)))
        },
        onClose: () => {
          var OO, DO;
          null === (OO = LO) || void 0 === OO || OO(), gO.dispose(), null === (DO = QO) || void 0 === DO || DO.dispose(), QO = null
        },
        onReceivedMessageFromServer: (OO, DO) => {
          if ("oneBlockNextBlocks" === OO) aO = DO.blocks.map((OO => IO.blockNameToBlockId(OO)));
          else if ("obQuestCard" === OO) gO.receiveCard(DO);
          else if ("obGhostLedge" === OO) {
            var MO;
            null === (MO = QO) || void 0 === MO || MO.iL(DO)
          } else "obBlockPop" === OO ? gO.receivePop(DO) : "obPhaseParty" === OO && gO.receiveParty(DO)
        },
        onAfterRender: (OO, DO) => {
          var MO;
          null === (MO = QO) || void 0 === MO || MO.afterRender(OO), gO.afterRender(DO)
        },
        fL: () => {
          if (0 === aO.length) return;
          const OO = IO.getPositionView(uO),
            DO = fO(OO[0], OO[2]);
          if (!DO) return;
          const [MO, TO, SO] = DO;
          if (IO.isBlockInLoadedChunk(MO, TO, SO) && 0 === IO.getBlockId(MO, TO, SO)) {
            const OO = aO.shift();
            IO.setBlockId(MO, TO, SO, OO)
          }
        },
        onPlayerAltAction: (OO, DO, MO, TO, SO, HO) => {
          ! function(OO, DO, MO, TO) {
            if (!MO || "Mesh" !== OO.getEntityType(MO)) return !1;
            const SO = YO[OO.getEntityName(MO)];
            !!SO && OO.openShop(DO, TO, SO)
          }(IO, OO, HO, !1)
        }
      }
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
  66611: (OO, DO, MO) => {
    MO.d(DO, {
      d: () => IO,
      g: () => HO
    });
    const TO = new WeakMap;

    function SO(OO) {
      let DO = TO.get(OO);
      return DO || (DO = {
        hidden: OO.hidden,
        x: NaN,
        y: NaN
      }, TO.set(OO, DO)), DO
    }

    function HO(OO, DO) {
      const MO = SO(OO);
      MO.hidden !== DO && (MO.hidden = DO, OO.hidden = DO)
    }

    function IO(OO, DO, MO) {
      const TO = SO(OO);
      TO.x === DO && TO.y === MO || (TO.x = DO, TO.y = MO, OO.style.translate = `${DO}vw ${MO}vh`)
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
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);