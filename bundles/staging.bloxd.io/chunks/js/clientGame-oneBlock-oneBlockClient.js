export const id = 26;
export const ids = [26];
export const modules = {
  36302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      k: () => Ue,
      n: () => Ke,
      p: () => me
    });
    var Be = Pe(59),
      fe = Pe(4539),
      Ee = Pe(2452),
      Ne = Pe(3645),
      Qe = Pe(26);
    const Fe = 8,
      ge = "InGameHeaderContainer",
      Ue = "TopRightElements";

    function Ke(ee) {
      const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = document.querySelector(`.${ge}`),
          Pe = document.querySelector(`.${Ue}`),
          Be = () => {
            const Be = ee.getBoundingClientRect(),
              fe = Me ? Me.getBoundingClientRect().right : 0,
              Ee = Pe ? Pe.getBoundingClientRect().left : window.innerWidth,
              Qe = Be.left < fe + Fe,
              ge = Be.right > Ee - Fe;
            Ne(Qe || ge)
          };
        Be();
        const fe = new ResizeObserver(Be);
        return fe.observe(ee), Me && fe.observe(Me), Pe && fe.observe(Pe), () => {
          fe.disconnect()
        }
      }), [ee, Me]), (0, Ee.f)(ee, {
        placement: Pe
      }), Pe
    }
    const ke = `.InGameUi .${ge}`,
      ie = [ke, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      de = 1e3;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [fe, ge] = (0, Be.useState)(null);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Be = new ResizeObserver((() => {
          Ee()
        }));
        Be.observe(ee), Me && Me !== ee && Be.observe(Me);
        let fe = [];

        function Ee() {
          var Ee, Ne, Qe;
          const Ue = ee.getBoundingClientRect(),
            Ke = function() {
              const ee = ie.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              for (const Me of ee) fe.includes(Me) || Be.observe(Me);
              for (const Me of fe) ee.includes(Me) || Be.unobserve(Me);
              return fe = ee, ee
            }(),
            de = Ke.filter((ee => {
              const Me = ee.getBoundingClientRect();
              return Me.width > 0 && Me.height > 0 && Ue.left < Me.right + Fe && Ue.right > Me.left - Fe
            }));
          if (0 === de.length && !Pe) return void ge(null);
          const me = Ke.find((ee => ee.matches(ke))),
            Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
            Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          ge(Math.ceil(Oe + Fe / 2) - Math.round(Re))
        }
        const Ue = setInterval(Ee, de);
        Ee(), window.addEventListener("resize", Ee);
        const Ke = (0, Qe.j)(Ne.h, Ee);
        return () => {
          Be.disconnect(), clearInterval(Ue), window.removeEventListener("resize", Ee), Ke()
        }
      }), [ee, Me, Pe]), (0, Ee.f)(ee, {
        placement: fe
      }), fe
    }
  },
  41082: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Qe,
      h: () => Fe
    });
    const Be = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      fe = [0, 1, 2, 0, 2, 3],
      Ee = [4, 5];

    function Ne(ee, Me, Pe, Be, fe) {
      for (let Ne = 0; Ne < 6; Ne++) Ee.includes(Ne) === fe && ge(ee, Me, Pe, Be, Ne)
    }

    function Qe(ee, Me, Pe, Be) {
      for (let fe = 0; fe < 6; fe++) ge(ee, Me, Pe, Be, fe)
    }

    function Fe(ee, Me, Pe, Ee, Ne) {
      for (let Qe = 0; Qe < 6; Qe++)
        for (const Fe of [0, 1]) {
          const [ge, Ue, Ke] = [Fe + 2, Fe + 1, (Fe + 3) % 4], ke = ee.length / 3;
          for (const [Me, fe] of [
              [Fe, Ue],
              [ge, Ue],
              [ge, Ke],
              [Fe, Ke]
            ])
            for (let Fe = 0; Fe < 3; Fe++) {
              const ge = Be[3 * (4 * Qe + Me) + Fe],
                Ue = Be[3 * (4 * Qe + fe) + Fe];
              ee.push((ge + (Ue - ge) * Ne) * Ee / 2 + Pe[Fe])
            }
          for (const ee of fe) Me.push(ke + ee)
        }
    }

    function ge(ee, Me, Pe, Ee, Ne) {
      let [Qe, Fe, ge] = Pe, [Ue, Ke, ke] = Ee;
      const ie = ee.length / 3;
      for (let fe = 4 * Ne; fe < 4 * Ne + 4; fe++) ee.push(Be[3 * fe] * Ue / 2 + Qe, Be[3 * fe + 1] * Ke / 2 + Fe, Be[3 * fe + 2] * ke / 2 + ge);
      for (const Be of fe) Me.push(ie + Be)
    }
  },
  42197: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => Ge
    });
    var Be = Pe(59),
      fe = Pe(3547),
      Ee = Pe(42206);
    const Ne = [1, .62, .05],
      Qe = [.35, .45, .55, .65, .55, .45].map((ee => ({
        size: .85,
        alpha: ee,
        crossed: !1
      })));
    class Fe {
      constructor(ee) {
        this.api = ee, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new Ee.n(ee)
      }
      ZK(ee) {
        this.cells = ee, this.shown = "", 0 === ee.length && this.meshes.dispose()
      }
      afterRender(ee) {
        if (0 === this.cells.length) return;
        this.pulseMs += ee;
        const Me = Qe[Math.floor(this.pulseMs / 160) % Qe.length],
          Pe = new Ee.l,
          Be = [];
        for (let Ee = 0; Ee < this.cells.length; Ee += 3) {
          const [ee, fe, Qe] = [this.cells[Ee], this.cells[Ee + 1], this.cells[Ee + 2]];
          this.api.isBlockInLoadedChunk(ee, fe, Qe) && 0 === this.api.getBlockId(ee, fe, Qe) && (Pe.add(ee, fe, Qe, Ne, Me), Be.push(ee, fe, Qe))
        }
        const fe = `${Qe.indexOf(Me)}|${Be.join(",")}`;
        fe !== this.shown && (this.shown = fe, this.meshes.show(Pe.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var ge = Pe(26),
      Ue = Pe(41046);
    const Ke = "obQuestCardChanged",
      ke = "obBlockPop",
      ie = "obPhaseParty";
    class de {
      constructor(ee) {
        this.getOneBlockPos = ee, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ee) {
        null === this.holdTimeout ? (this.card = ee, ge.i.cU(Ke, ee, !0), "task" === ee[0] && ee[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ee = this.pending;
          this.pending = null, null !== ee && this.receiveCard(ee)
        }), 1e3))) : this.pending = ee
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ee) {
        ge.i.cU(ke, ee, !0)
      }
      receiveParty(ee) {
        ge.i.cU(ie, ee, !0)
      }
      setPointer(ee) {
        this.pointer = ee
      }
      afterRender(ee) {
        const Me = this.pointer;
        if (null === Me) return;
        const Pe = this.getOneBlockPos(),
          Be = null === Pe ? null : ee.projectWorldPosToViewport([Pe[0] + .5, Pe[1] + 1.9, Pe[2] + .5]),
          fe = null !== Be && Be.x >= 0 && Be.x <= 100 && Be.y >= 0 && Be.y <= 100;
        (0, Ue.g)(Me, !fe), fe && (0, Ue.c)(Me, Math.round(100 * Be.x) / 100, Math.round(100 * Be.y) / 100)
      }
    }
    var me = Pe(2261),
      Oe = Pe(1697),
      Re = Pe(1355),
      ue = Pe(1456);
    let Ze = 1;

    function Se() {
      const [ee, Me] = (0, Be.useState)([]), [Pe, fe] = (0, Be.useState)(null);
      return (0, Oe.h)(ke, (() => {
        const ee = {
          id: Ze++,
          driftRem: 6 * (Math.random() - .5)
        };
        Me((Me => [...Me.slice(-4), ee])), setTimeout((() => {
          Me((Me => Me.filter((Me => Me.id !== ee.id))))
        }), 900)
      })), (0, Oe.h)(ie, (ee => {
        fe({
          id: Ze++,
          wire: ee
        })
      })), (0, ue.jsxs)(ue.Fragment, {
        children: [(0, ue.jsx)("div", {
          className: "OBBlockPops",
          children: ee.map((ee => (0, ue.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ee.driftRem}rem`
            },
            children: (0, ue.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ee.id)))
        }), null !== Pe && (0, ue.jsx)(Ie, {
          wire: Pe.wire,
          onDone: () => {
            fe((ee => (null === ee || void 0 === ee ? void 0 : ee.id) === Pe.id ? null : ee))
          }
        }, Pe.id)]
      })
    }
    const re = {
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
      Moon: "oneblockGame:phaseMoon"
    };

    function Ie(ee) {
      let {
        wire: Me,
        onDone: Pe
      } = ee;
      const {
        t: fe
      } = (0, Re.A)(), [Ee, Ne, Qe, Fe] = Me, ge = Object.hasOwn(re, Ee) ? fe(re[Ee]) : Ee, Ue = (0, Be.useRef)(Pe);
      return Ue.current = Pe, (0, Be.useEffect)((() => {
        const ee = setTimeout((() => {
          Ue.current()
        }), 5200);
        return () => {
          clearTimeout(ee)
        }
      }), []), (0, ue.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, ue.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ee, Me) => (0, ue.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Me % 100 + "%",
              "--ob-confetti-delay": Me % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Me % 2 === 0 ? 1 : -1)
            }
          }, Me)))
        }), (0, ue.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Ne
          },
          children: [(0, ue.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: fe("oneblockGame:obPartyUnlocked", {
              phase: ge
            })
          }), Qe.length > 0 && (0, ue.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, ue.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: fe("oneblockGame:obPartyNewBlocks")
            }), Qe.map((ee => (0, ue.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ue.jsx)(me.d, {
                itemName: ee,
                amount: 1
              })
            }, ee)))]
          }), Fe && (0, ue.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, ue.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, ue.jsx)(me.d, {
                itemName: "Chest",
                amount: 1
              })
            }), fe("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var De = Pe(1251),
      be = Pe.n(De),
      ve = Pe(36302);
    const ne = {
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

    function Ae(ee) {
      let {
        hud: Me
      } = ee;
      const Pe = (0, Oe.i)(Ke, Me.getCard());
      if ("none" === Pe[0] || void 0 === ne[Pe[1]]) return null;
      const [, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, ke] = Pe;
      return (0, ue.jsxs)(ue.Fragment, {
        children: [(0, ue.jsx)(ae, {
          task: ne[Be],
          progress: fe,
          goal: Ee,
          completed: Ne,
          mineFirst: Qe,
          pickBlockKey: ke,
          plains: "reach_plains" === Be ? null : {
            blocksMined: Fe,
            plainsAt: ge
          },
          touch: Ue
        }, Be), "mine_1" === Be && 0 === fe && !Ne && (0, ue.jsx)(we, {
          hud: Me
        })]
      })
    }

    function ae(ee) {
      let {
        task: Me,
        progress: Pe,
        goal: fe,
        completed: Ee,
        mineFirst: Ne,
        pickBlockKey: Qe,
        plains: Fe,
        touch: ge
      } = ee;
      const {
        t: Ue
      } = (0, Re.A)(), [Ke, ke] = (0, Be.useState)(null), ie = (0, ve.n)(Ke);
      let de = Ue(ge && Me.touchKey ? Me.touchKey : Me.key);
      return null !== Qe ? de = Ue("oneblockGame:obPickABlock", {
        key: Qe
      }) : Ne > 0 && (de = Ue("oneblockGame:obMineFirst", {
        count: Ne
      })), (0, ue.jsx)("div", {
        className: be()("OBQuestCardContainer", {
          Below: ie
        }),
        children: (0, ue.jsxs)("div", {
          ref: ke,
          className: be()("OBQuestCard", {
            Completed: Ee,
            Short: Ne > 0 || null !== Qe
          }),
          role: "status",
          children: [(0, ue.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, ue.jsx)(me.d, {
              itemName: Me.icon,
              amount: 1
            }), Ee && (0, ue.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, ue.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, ue.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: de
            }), fe > 1 && (0, ue.jsx)(oe, {
              className: "OBQuestCardTaskBar",
              progress: Pe,
              goal: fe
            }), null !== Fe && Fe.blocksMined < Fe.plainsAt && (0, ue.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, ue.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Ue("oneblockGame:obCardPlainsIn", {
                  count: Fe.plainsAt - Fe.blocksMined
                })
              }), (0, ue.jsx)(oe, {
                className: "OBQuestCardPlainsBar",
                progress: Fe.blocksMined,
                goal: Fe.plainsAt,
                hideCount: !0
              })]
            })]
          }), Ee && (0, ue.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function oe(ee) {
      let {
        className: Me,
        progress: Pe,
        goal: Be,
        hideCount: fe = !1
      } = ee;
      const Ee = Math.min(Pe, Be);
      return (0, ue.jsxs)("div", {
        className: be()("OBQuestCardBar", Me),
        children: [(0, ue.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Be,
          "aria-valuenow": Ee,
          children: (0, ue.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Be>0?Ee/Be:0})`
            }
          })
        }), !fe && (0, ue.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [Ee, "/", Be]
        })]
      })
    }

    function we(ee) {
      let {
        hud: Me
      } = ee;
      return (0, ue.jsx)("div", {
        ref: ee => {
          Me.setPointer(ee)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, ue.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Je = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Xe = 6400;

    function le(ee, Me) {
      const Pe = Math.ceil((ee - 3200) / Xe);
      if (Pe !== Math.ceil((Me - 3200) / Xe) || Pe <= 0) return null;
      const Be = Pe * Xe + 6;
      return [Be, 10, Be]
    }
    const Ge = function(ee, Me, Pe, Ee) {
      let Ne, {
          localPlayerId: Qe
        } = Ee,
        ge = [],
        Ue = null,
        Ke = null;
      const ke = new de((() => {
        const ee = Ne.getPositionView(Qe);
        return null === ee ? null : le(ee[0], ee[2])
      }));
      return {
        onCreate: ee => {
          Ne = ee, Ue = new Fe(Ne), Ke = (0, fe.S)((0, Be.createElement)(Be.Fragment, null, (0, Be.createElement)(Ae, {
            hud: ke
          }), (0, Be.createElement)(Se)))
        },
        onClose: () => {
          var ee, Me;
          null === (ee = Ke) || void 0 === ee || ee(), ke.dispose(), null === (Me = Ue) || void 0 === Me || Me.dispose(), Ue = null
        },
        onReceivedMessageFromServer: (ee, Me) => {
          if ("oneBlockNextBlocks" === ee) ge = Me.blocks.map((ee => Ne.blockNameToBlockId(ee)));
          else if ("obQuestCard" === ee) ke.receiveCard(Me);
          else if ("obGhostLedge" === ee) {
            var Pe;
            null === (Pe = Ue) || void 0 === Pe || Pe.ZK(Me)
          } else "obBlockPop" === ee ? ke.receivePop(Me) : "obPhaseParty" === ee && ke.receiveParty(Me)
        },
        onAfterRender: (ee, Me) => {
          var Pe;
          null === (Pe = Ue) || void 0 === Pe || Pe.afterRender(ee), ke.afterRender(Me)
        },
        IK: () => {
          if (0 === ge.length) return;
          const ee = Ne.getPositionView(Qe),
            Me = le(ee[0], ee[2]);
          if (!Me) return;
          const [Pe, Be, fe] = Me;
          if (Ne.isBlockInLoadedChunk(Pe, Be, fe) && 0 === Ne.getBlockId(Pe, Be, fe)) {
            const ee = ge.shift();
            Ne.setBlockId(Pe, Be, fe, ee)
          }
        },
        onPlayerAltAction: (ee, Me, Pe, Be, fe, Ee) => {
          ! function(ee, Me, Pe, Be) {
            if (!Pe || "Mesh" !== ee.getEntityType(Pe)) return !1;
            const fe = Je[ee.getEntityName(Pe)];
            !!fe && ee.openShop(Me, Be, fe)
          }(Ne, ee, Ee, !1)
        }
      }
    }
  },
  42206: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe,
      e: () => Fe,
      h: () => Ne,
      l: () => ge,
      n: () => Ue
    });
    var Be = Pe(42209),
      fe = Pe(41082);
    const Ee = .35,
      Ne = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      Qe = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Fe = [.95, .2, .15];
    class ge {
      constructor() {
        this.groups = []
      }
      add(ee, Me, Pe, fe, Ee) {
        let Ne = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Be.e;
        for (const Be of this.groups)
          if (ke(Be, fe, Ee)) return Be.cells.push(ee, Me, Pe), void Be.boxes.push(Ne);
        this.groups.push({
          rgb: fe,
          look: Ee,
          cells: [ee, Me, Pe],
          boxes: [Ne]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Ue {
      constructor(ee) {
        this.api = ee, this.shown = []
      }
      show(ee) {
        const Me = [];
        for (const Pe of ee) {
          const ee = this.shown.findIndex((ee => {
            let {
              group: Me
            } = ee;
            return ke(Me, Pe.rgb, Pe.look) && ie(Me, Pe)
          })); - 1 === ee ? Me.push(this.build(Pe)) : (Me.push(this.shown[ee]), this.shown.splice(ee, 1))
        }
        this.dispose(), this.shown = Me
      }
      dispose() {
        for (const {
            meshes: ee
          }
          of this.shown)
          for (const Me of ee) this.api.disposeGameMesh(Me);
        this.shown = []
      }
      build(ee) {
        const {
          rgb: Me,
          look: Pe,
          boxes: Be
        } = ee, Ne = [Me[0] + (1 - Me[0]) * Ee, Me[1] + (1 - Me[1]) * Ee, Me[2] + (1 - Me[2]) * Ee], Qe = [this.buildMesh(ee.cells, Me, Pe.alpha, ((ee, Me, fe, Ee) => {
          Ke(ee, Me, fe, Be[Ee], Pe.size, !1)
        })), this.buildMesh(ee.cells, Ne, Pe.alpha, ((ee, Me, fe, Ee) => {
          Ke(ee, Me, fe, Be[Ee], Pe.size, !0)
        }))];
        return Pe.crossed && Qe.push(this.buildMesh(ee.cells, Me, .9, ((ee, Me, Be) => {
          (0, fe.h)(ee, Me, Be, Pe.size + .01, .12)
        }))), {
          group: ee,
          meshes: Qe
        }
      }
      buildMesh(ee, Me, Pe, Be) {
        const fe = [ee[0], ee[1], ee[2]],
          Ee = [],
          Ne = [];
        for (let Qe = 0; Qe < ee.length; Qe += 3) Be(Ee, Ne, [ee[Qe] - fe[0] + .5, ee[Qe + 1] - fe[1] + .5, ee[Qe + 2] - fe[2] + .5], Qe / 3);
        return this.api.createGameMesh({
          positions: Ee,
          indices: Ne
        }, {
          rgb: [Me[0], Me[1], Me[2]],
          alpha: Pe
        }, fe)
      }
    }

    function Ke(ee, Me, Pe, Be, Ee, Ne) {
      for (let Qe = 0; Qe < Be.length; Qe += 6) {
        const Fe = [0, 0, 0],
          ge = [0, 0, 0];
        for (let ee = 0; ee < 3; ee++) Fe[ee] = Pe[ee] + ((Be[Qe + ee] + Be[Qe + ee + 3]) / 2 - .5) * Ee, ge[ee] = (Be[Qe + ee + 3] - Be[Qe + ee]) * Ee;
        (0, fe.e)(ee, Me, Fe, ge, Ne)
      }
    }

    function ke(ee, Me, Pe) {
      return ee.rgb[0] === Me[0] && ee.rgb[1] === Me[1] && ee.rgb[2] === Me[2] && ee.look === Pe
    }

    function ie(ee, Me) {
      if (ee.cells.length !== Me.cells.length) return !1;
      for (let Pe = 0; Pe < ee.cells.length; Pe++)
        if (ee.cells[Pe] !== Me.cells[Pe]) return !1;
      return ee.boxes.every(((ee, Pe) => ee === Me.boxes[Pe]))
    }
  },
  41046: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      g: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee) {
      let Me = Be.get(ee);
      return Me || (Me = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Be.set(ee, Me)), Me
    }

    function Ee(ee, Me) {
      const Pe = fe(ee);
      Pe.hidden !== Me && (Pe.hidden = Me, ee.hidden = Me)
    }

    function Ne(ee, Me, Pe) {
      const Be = fe(ee);
      Be.x === Me && Be.y === Pe || (Be.x = Me, Be.y = Pe, ee.style.translate = `${Me}vw ${Pe}vh`)
    }
  },
  42209: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Ne,
      g: () => Ke
    });
    var Be = Pe(10699),
      fe = Pe(10729),
      Ee = Pe(10752);
    const Ne = [0, 0, 0, 1, 1, 1],
      Qe = (0, fe.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Fe = (0, fe.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      ge = (0, fe.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Ue = [0, 1, 2, 3].map((ee => (0, fe.e)((0, fe.p)([
        [3, 2, 0, 5, 7, 3]
      ], ee))));

    function Ke(ee) {
      const {
        RO: Me,
        model: Pe,
        blockModel: fe,
        meta: Ke
      } = Be.h[ee];
      return void 0 !== Me ? Me : "CentreCross" === Pe ? Qe : null !== fe && void 0 !== fe && fe.startsWith("torch") ? Ke.halfblockPlacement === Ee.e.side ? Ue[Ke.rot - 1] : Ke.halfblockPlacement === Ee.e.top ? ge : Fe : Ne
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);