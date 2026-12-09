export const id = 27;
export const ids = [27];
export const modules = {
  37294: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => re,
      j: () => oe,
      k: () => Ke,
      m: () => ie,
      q: () => pe
    });
    var le = je(69),
      Me = je(4449),
      ae = je(4005),
      Re = je(28),
      ne = je(5784);
    const Ye = 8,
      re = "InGameHeaderContainer",
      oe = "TopRightElements",
      Ke = "TopRightAlerts";

    function ie(ee) {
      const [Qe] = (0, Me.e)(), [je, ae] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const Qe = document.querySelector(`.${re}`),
          je = document.querySelector(`.${oe}`),
          le = () => {
            const le = ee.getBoundingClientRect(),
              Me = Qe ? Qe.getBoundingClientRect().right : 0,
              Re = je ? je.getBoundingClientRect().left : window.innerWidth,
              ne = le.left < Me + Ye,
              re = le.right > Re - Ye;
            ae(ne || re)
          };
        le();
        const Me = new ResizeObserver(le);
        return Me.observe(ee), Qe && Me.observe(Qe), je && Me.observe(je), () => {
          Me.disconnect()
        }
      }), [ee, Qe]), je
    }
    const Ae = `.InGameUi .${re}`,
      we = [Ae, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fe = `.InGameUi .${oe}`,
      Ne = `${fe} .${ne.e}`,
      Pe = 1e3,
      me = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ne, re] = (0, le.useState)(me), oe = (0, le.useRef)(null);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const le = new ResizeObserver((() => {
          ce()
        }));
        le.observe(ee), Qe && Qe !== ee && le.observe(Qe);
        let ne = [],
          ie = null;

        function me(ee, Qe, je) {
          re((le => le.top === ee && le.bottom === Qe && le.belowToasts === je ? le : {
            top: ee,
            bottom: Qe,
            belowToasts: je
          }))
        }

        function pe(ee) {
          var je, le;
          const Me = null !== (je = null === Qe || void 0 === Qe || null === (le = Qe.offsetParent) || void 0 === le ? void 0 : le.getBoundingClientRect().top) && void 0 !== je ? je : 0;
          return Math.ceil(ee + Ye / 2) - Math.round(Me)
        }

        function ce() {
          var Qe;
          const ae = ee.getBoundingClientRect(),
            Re = Math.ceil(ae.bottom),
            re = function() {
              var ee, Qe;
              const je = we.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              ie = Me ? document.querySelector(Ne) : null;
              const ae = null === (ee = ie) || void 0 === ee ? void 0 : ee.closest(fe),
                Re = null === (Qe = ie) || void 0 === Qe ? void 0 : Qe.closest(`.${Ke}`),
                Ye = ie && ae && Re ? [...je, ie, ae, Re] : je;
              for (const Me of Ye) ne.includes(Me) || le.observe(Me);
              for (const Me of ne) Ye.includes(Me) || le.unobserve(Me);
              return ne = Ye, je
            }(),
            oe = function(ee) {
              if (!ie) return null;
              const Qe = ie.getBoundingClientRect();
              return Qe.height <= 0 ? null : Array.from(ie.querySelectorAll(".NotificationToast")).some((Qe => {
                const je = Qe.getBoundingClientRect();
                return je.width > 0 && ee.left < je.right + Ye && ee.right > je.left - Ye
              })) ? pe(Qe.bottom) : null
            }(ae),
            Pe = re.filter((ee => {
              const Qe = ee.getBoundingClientRect();
              return Qe.width > 0 && Qe.height > 0 && ae.left < Qe.right + Ye && ae.right > Qe.left - Ye
            }));
          if (0 === Pe.length && !je) return void me(null, Re, oe);
          const ce = re.find((ee => ee.matches(Ae)));
          me(pe(Math.max(null !== (Qe = null === ce || void 0 === ce ? void 0 : ce.getBoundingClientRect().bottom) && void 0 !== Qe ? Qe : 0, ...Pe.map((ee => ee.getBoundingClientRect().bottom)))), Re, oe)
        }
        oe.current = ce;
        const ve = setInterval(ce, Pe);
        ce(), window.addEventListener("resize", ce);
        const Se = (0, Re.k)(ae.e, ce);
        return () => {
          oe.current = null, le.disconnect(), clearInterval(ve), window.removeEventListener("resize", ce), Se()
        }
      }), [ee, Qe, je, Me]), (0, le.useLayoutEffect)((() => {
        var ee;
        null === (ee = oe.current) || void 0 === ee || ee.call(oe)
      }), [ne.top, ne.belowToasts]), ne
    }
  },
  42416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye,
      d: () => Re,
      e: () => ne,
      h: () => re,
      j: () => Ke,
      m: () => ie,
      p: () => oe
    });
    const le = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      Me = [0, 1, 2, 0, 2, 3],
      ae = [4, 5];

    function Re(ee, Qe, je, le, Me) {
      for (let Re = 0; Re < 6; Re++) ae.includes(Re) === Me && Ae(ee, Qe, je, le, Re)
    }

    function ne(ee, Qe, je, le) {
      for (let Me = 0; Me < 6; Me++) Ae(ee, Qe, je, le, Me)
    }

    function Ye(ee, Qe, je, le, Me) {
      for (let ae = 0; ae < 3; ae++) {
        const [Re, Ye] = [(ae + 1) % 3, (ae + 2) % 3];
        for (const re of [-1, 1])
          for (const oe of [-1, 1]) {
            const Ke = [je[0], je[1], je[2]];
            Ke[Re] += re * le[Re] / 2, Ke[Ye] += oe * le[Ye] / 2;
            const ie = [Me, Me, Me];
            ie[ae] = le[ae] + Me, ne(ee, Qe, Ke, ie)
          }
      }
    }

    function re(ee, Qe, je, ae, Re) {
      for (let ne = 0; ne < 6; ne++)
        for (const Ye of [0, 1]) {
          const [re, oe, Ke] = [Ye + 2, Ye + 1, (Ye + 3) % 4], ie = ee.length / 3;
          for (const [Qe, Me] of [
              [Ye, oe],
              [re, oe],
              [re, Ke],
              [Ye, Ke]
            ])
            for (let Ye = 0; Ye < 3; Ye++) {
              const re = le[3 * (4 * ne + Qe) + Ye],
                oe = le[3 * (4 * ne + Me) + Ye];
              ee.push((re + (oe - re) * Re) * ae / 2 + je[Ye])
            }
          for (const ee of Me) Qe.push(ie + ee)
        }
    }

    function oe(ee, Qe, je) {
      const le = [Qe[0] - ee[0], Qe[1] - ee[1], Qe[2] - ee[2]],
        Me = [(ee[0] + Qe[0]) / 2, (ee[1] + Qe[1]) / 2, (ee[2] + Qe[2]) / 2],
        ae = [];
      for (let Re = 0; Re < 3; Re++) {
        const ne = (Re + 1) % 3,
          Ye = (Re + 2) % 3;
        for (const re of [ee[ne], Qe[ne]])
          for (const oe of [ee[Ye], Qe[Ye]]) {
            const ee = [0, 0, 0],
              Qe = [je, je, je];
            ee[Re] = Me[Re], Qe[Re] = le[Re] + je, ee[ne] = re, ee[Ye] = oe, ae.push([ee, Qe])
          }
      }
      return ae
    }

    function Ke(ee, Qe, je) {
      const le = Qe[0][0],
        Me = [],
        ae = [];
      for (const [Re, Ye] of Qe) ne(Me, ae, [Re[0] - le[0], Re[1] - le[1], Re[2] - le[2]], Ye);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function ie(ee, Qe, je, le) {
      const Me = [],
        ae = [];
      for (const [Re, Ye, re, oe, Ke, ie] of Qe) ne(Me, ae, [oe + .5, Ke + .5, ie + .5], [Re, Ye, re]);
      return ee.createGameMesh({
        positions: Me,
        indices: ae
      }, je, le)
    }

    function Ae(ee, Qe, je, ae, Re) {
      let [ne, Ye, re] = je, [oe, Ke, ie] = ae;
      const Ae = ee.length / 3;
      for (let Me = 4 * Re; Me < 4 * Re + 4; Me++) ee.push(le[3 * Me] * oe / 2 + ne, le[3 * Me + 1] * Ke / 2 + Ye, le[3 * Me + 2] * ie / 2 + re);
      for (const le of Me) Qe.push(Ae + le)
    }
  },
  43656: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => Je
    });
    var le = je(69),
      Me = je(3916),
      ae = je(43659);
    const Re = [1, .62, .05],
      ne = [.35, .45, .55, .65, .55, .45].map((ee => ({
        size: .85,
        alpha: ee,
        crossed: !1
      })));
    class Ye {
      constructor(ee) {
        this.api = ee, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new ae.r(ee)
      }
      WK(ee) {
        this.cells = ee, this.shown = "", 0 === ee.length && this.meshes.dispose()
      }
      afterRender(ee) {
        if (0 === this.cells.length) return;
        this.pulseMs += ee;
        const Qe = ne[Math.floor(this.pulseMs / 160) % ne.length],
          je = new ae.p,
          le = [];
        for (let ae = 0; ae < this.cells.length; ae += 3) {
          const [ee, Me, ne] = [this.cells[ae], this.cells[ae + 1], this.cells[ae + 2]];
          this.api.isBlockInLoadedChunk(ee, Me, ne) && 0 === this.api.getBlockId(ee, Me, ne) && (je.add(ee, Me, ne, Re, Qe), le.push(ee, Me, ne))
        }
        const Me = `${ne.indexOf(Qe)}|${le.join(",")}`;
        Me !== this.shown && (this.shown = Me, this.meshes.show(je.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var re = je(28),
      oe = je(42391);
    const Ke = "obQuestCardChanged",
      ie = "obBlockPop",
      Ae = "obPhaseParty";
    class we {
      constructor(ee) {
        this.getOneBlockPos = ee, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ee) {
        null === this.holdTimeout ? (this.card = ee, re.i.iK(Ke, ee, !0), "task" === ee[0] && ee[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ee = this.pending;
          this.pending = null, null !== ee && this.receiveCard(ee)
        }), 1e3))) : this.pending = ee
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ee) {
        re.i.iK(ie, ee, !0)
      }
      receiveParty(ee) {
        re.i.iK(Ae, ee, !0)
      }
      setPointer(ee) {
        this.pointer = ee
      }
      afterRender(ee) {
        const Qe = this.pointer;
        if (null === Qe) return;
        const je = this.getOneBlockPos(),
          le = null === je ? null : ee.projectWorldPosToViewport([je[0] + .5, je[1] + 1.9, je[2] + .5]),
          Me = null !== le && le.x >= 0 && le.x <= 100 && le.y >= 0 && le.y <= 100;
        (0, oe.e)(Qe, !Me), Me && (0, oe.b)(Qe, Math.round(100 * le.x) / 100, Math.round(100 * le.y) / 100)
      }
    }
    var fe = je(2516),
      Ne = je(1765),
      Pe = je(1412),
      me = je(1515);
    let pe = 1;

    function ce() {
      const [ee, Qe] = (0, le.useState)([]), [je, Me] = (0, le.useState)(null);
      return (0, Ne.e)(ie, (() => {
        const ee = {
          id: pe++,
          driftRem: 6 * (Math.random() - .5)
        };
        Qe((Qe => [...Qe.slice(-4), ee])), setTimeout((() => {
          Qe((Qe => Qe.filter((Qe => Qe.id !== ee.id))))
        }), 900)
      })), (0, Ne.e)(Ae, (ee => {
        Me({
          id: pe++,
          wire: ee
        })
      })), (0, me.jsxs)(me.Fragment, {
        children: [(0, me.jsx)("div", {
          className: "OBBlockPops",
          children: ee.map((ee => (0, me.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ee.driftRem}rem`
            },
            children: (0, me.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ee.id)))
        }), null !== je && (0, me.jsx)(Se, {
          wire: je.wire,
          onDone: () => {
            Me((ee => (null === ee || void 0 === ee ? void 0 : ee.id) === je.id ? null : ee))
          }
        }, je.id)]
      })
    }
    const ve = {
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

    function Se(ee) {
      let {
        wire: Qe,
        onDone: je
      } = ee;
      const {
        t: Me
      } = (0, Pe.F)(), [ae, Re, ne, Ye] = Qe, re = Object.hasOwn(ve, ae) ? Me(ve[ae]) : ae, oe = (0, le.useRef)(je);
      return oe.current = je, (0, le.useEffect)((() => {
        const ee = setTimeout((() => {
          oe.current()
        }), 5200);
        return () => {
          clearTimeout(ee)
        }
      }), []), (0, me.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, me.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ee, Qe) => (0, me.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Qe % 100 + "%",
              "--ob-confetti-delay": Qe % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Qe % 2 === 0 ? 1 : -1)
            }
          }, Qe)))
        }), (0, me.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Re
          },
          children: [(0, me.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: Me("oneblockGame:obPartyUnlocked", {
              phase: re
            })
          }), ne.length > 0 && (0, me.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, me.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: Me("oneblockGame:obPartyNewBlocks")
            }), ne.map((ee => (0, me.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, me.jsx)(fe.c, {
                itemName: ee,
                amount: 1
              })
            }, ee)))]
          }), Ye && (0, me.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, me.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, me.jsx)(fe.c, {
                itemName: "Chest",
                amount: 1
              })
            }), Me("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var he = je(1315),
      Ge = je.n(he),
      Fe = je(37294);
    const ge = {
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

    function te(ee) {
      let {
        hud: Qe
      } = ee;
      const je = (0, Ne.f)(Ke, Qe.getCard());
      if ("none" === je[0] || void 0 === ge[je[1]]) return null;
      const [, le, Me, ae, Re, ne, Ye, re, oe, ie] = je;
      return (0, me.jsxs)(me.Fragment, {
        children: [(0, me.jsx)(Be, {
          task: ge[le],
          progress: Me,
          goal: ae,
          completed: Re,
          mineFirst: ne,
          pickBlockKey: ie,
          plains: "reach_plains" === le ? null : {
            blocksMined: Ye,
            plainsAt: re
          },
          touch: oe
        }, le), "mine_1" === le && 0 === Me && !Re && (0, me.jsx)(Le, {
          hud: Qe
        })]
      })
    }

    function Be(ee) {
      let {
        task: Qe,
        progress: je,
        goal: Me,
        completed: ae,
        mineFirst: Re,
        pickBlockKey: ne,
        plains: Ye,
        touch: re
      } = ee;
      const {
        t: oe
      } = (0, Pe.F)(), [Ke, ie] = (0, le.useState)(null), Ae = (0, Fe.m)(Ke);
      let we = oe(re && Qe.touchKey ? Qe.touchKey : Qe.key);
      return null !== ne ? we = oe("oneblockGame:obPickABlock", {
        key: ne
      }) : Re > 0 && (we = oe("oneblockGame:obMineFirst", {
        count: Re
      })), (0, me.jsx)("div", {
        className: Ge()("OBQuestCardContainer", {
          Below: Ae
        }),
        children: (0, me.jsxs)("div", {
          ref: ie,
          className: Ge()("OBQuestCard", {
            Completed: ae,
            Short: Re > 0 || null !== ne
          }),
          role: "status",
          children: [(0, me.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, me.jsx)(fe.c, {
              itemName: Qe.icon,
              amount: 1
            }), ae && (0, me.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, me.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, me.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: we
            }), Me > 1 && (0, me.jsx)(ze, {
              className: "OBQuestCardTaskBar",
              progress: je,
              goal: Me
            }), null !== Ye && Ye.blocksMined < Ye.plainsAt && (0, me.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, me.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: oe("oneblockGame:obCardPlainsIn", {
                  count: Ye.plainsAt - Ye.blocksMined
                })
              }), (0, me.jsx)(ze, {
                className: "OBQuestCardPlainsBar",
                progress: Ye.blocksMined,
                goal: Ye.plainsAt,
                hideCount: !0
              })]
            })]
          }), ae && (0, me.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function ze(ee) {
      let {
        className: Qe,
        progress: je,
        goal: le,
        hideCount: Me = !1
      } = ee;
      const ae = Math.min(je, le);
      return (0, me.jsxs)("div", {
        className: Ge()("OBQuestCardBar", Qe),
        children: [(0, me.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": le,
          "aria-valuenow": ae,
          children: (0, me.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${le>0?ae/le:0})`
            }
          })
        }), !Me && (0, me.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [ae, "/", le]
        })]
      })
    }

    function Le(ee) {
      let {
        hud: Qe
      } = ee;
      return (0, me.jsx)("div", {
        ref: ee => {
          Qe.setPointer(ee)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, me.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const Te = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const Ue = 6400;

    function qe(ee, Qe) {
      const je = Math.ceil((ee - 3200) / Ue);
      if (je !== Math.ceil((Qe - 3200) / Ue) || je <= 0) return null;
      const le = je * Ue + 6;
      return [le, 10, le]
    }
    const Je = function(ee, Qe, je, ae) {
      let Re, {
          localPlayerId: ne
        } = ae,
        re = [],
        oe = null,
        Ke = null;
      const ie = new we((() => {
        const ee = Re.getPositionView(ne);
        return null === ee ? null : qe(ee[0], ee[2])
      }));
      return {
        onCreate: ee => {
          Re = ee, oe = new Ye(Re), Ke = (0, Me.T)((0, le.createElement)(le.Fragment, null, (0, le.createElement)(te, {
            hud: ie
          }), (0, le.createElement)(ce)))
        },
        onClose: () => {
          var ee, Qe;
          null === (ee = Ke) || void 0 === ee || ee(), ie.dispose(), null === (Qe = oe) || void 0 === Qe || Qe.dispose(), oe = null
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          if ("oneBlockNextBlocks" === ee) re = Qe.blocks.map((ee => Re.blockNameToBlockId(ee)));
          else if ("obQuestCard" === ee) ie.receiveCard(Qe);
          else if ("obGhostLedge" === ee) {
            var je;
            null === (je = oe) || void 0 === je || je.WK(Qe)
          } else "obBlockPop" === ee ? ie.receivePop(Qe) : "obPhaseParty" === ee && ie.receiveParty(Qe)
        },
        onAfterRender: (ee, Qe) => {
          var je;
          null === (je = oe) || void 0 === je || je.afterRender(ee), ie.afterRender(Qe)
        },
        IK: () => {
          if (0 === re.length) return;
          const ee = Re.getPositionView(ne),
            Qe = qe(ee[0], ee[2]);
          if (!Qe) return;
          const [je, le, Me] = Qe;
          if (Re.isBlockInLoadedChunk(je, le, Me) && 0 === Re.getBlockId(je, le, Me)) {
            const ee = re.shift();
            Re.setBlockId(je, le, Me, ee)
          }
        },
        onPlayerAltAction: (ee, Qe, je, le, Me, ae) => {
          ! function(ee, Qe, je, le) {
            if (!je || "Mesh" !== ee.getEntityType(je)) return !1;
            const Me = Te[ee.getEntityName(je)];
            !!Me && ee.openShop(Qe, le, Me)
          }(Re, ee, ae, !1)
        }
      }
    }
  },
  43659: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => ne,
      h: () => Ye,
      l: () => Re,
      p: () => re,
      r: () => oe
    });
    var le = je(43661),
      Me = je(42416);
    const ae = .35,
      Re = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      ne = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      Ye = [.95, .2, .15];
    class re {
      constructor() {
        this.groups = []
      }
      add(ee, Qe, je, Me, ae) {
        let Re = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : le.e;
        for (const le of this.groups)
          if (ie(le, Me, ae)) return le.cells.push(ee, Qe, je), void le.boxes.push(Re);
        this.groups.push({
          rgb: Me,
          look: ae,
          cells: [ee, Qe, je],
          boxes: [Re]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class oe {
      constructor(ee) {
        this.api = ee, this.shown = []
      }
      show(ee) {
        const Qe = [];
        for (const je of ee) {
          const ee = this.shown.findIndex((ee => {
            let {
              group: Qe
            } = ee;
            return ie(Qe, je.rgb, je.look) && Ae(Qe, je)
          })); - 1 === ee ? Qe.push(this.build(je)) : (Qe.push(this.shown[ee]), this.shown.splice(ee, 1))
        }
        this.dispose(), this.shown = Qe
      }
      dispose() {
        for (const {
            meshes: ee
          }
          of this.shown)
          for (const Qe of ee) this.api.disposeGameMesh(Qe);
        this.shown = []
      }
      build(ee) {
        const {
          rgb: Qe,
          look: je,
          boxes: le
        } = ee, Re = [Qe[0] + (1 - Qe[0]) * ae, Qe[1] + (1 - Qe[1]) * ae, Qe[2] + (1 - Qe[2]) * ae], ne = [this.buildMesh(ee.cells, Qe, je.alpha, ((ee, Qe, Me, ae) => {
          Ke(ee, Qe, Me, le[ae], je.size, !1)
        })), this.buildMesh(ee.cells, Re, je.alpha, ((ee, Qe, Me, ae) => {
          Ke(ee, Qe, Me, le[ae], je.size, !0)
        }))];
        return je.crossed && ne.push(this.buildMesh(ee.cells, Qe, .9, ((ee, Qe, le) => {
          (0, Me.h)(ee, Qe, le, je.size + .01, .12)
        }))), {
          group: ee,
          meshes: ne
        }
      }
      buildMesh(ee, Qe, je, le) {
        const Me = [ee[0], ee[1], ee[2]],
          ae = [],
          Re = [];
        for (let ne = 0; ne < ee.length; ne += 3) le(ae, Re, [ee[ne] - Me[0] + .5, ee[ne + 1] - Me[1] + .5, ee[ne + 2] - Me[2] + .5], ne / 3);
        return this.api.createGameMesh({
          positions: ae,
          indices: Re
        }, {
          rgb: [Qe[0], Qe[1], Qe[2]],
          alpha: je
        }, Me)
      }
    }

    function Ke(ee, Qe, je, le, ae, Re) {
      for (let ne = 0; ne < le.length; ne += 6) {
        const Ye = [0, 0, 0],
          re = [0, 0, 0];
        for (let ee = 0; ee < 3; ee++) Ye[ee] = je[ee] + ((le[ne + ee] + le[ne + ee + 3]) / 2 - .5) * ae, re[ee] = (le[ne + ee + 3] - le[ne + ee]) * ae;
        (0, Me.d)(ee, Qe, Ye, re, Re)
      }
    }

    function ie(ee, Qe, je) {
      return ee.rgb[0] === Qe[0] && ee.rgb[1] === Qe[1] && ee.rgb[2] === Qe[2] && ee.look === je
    }

    function Ae(ee, Qe) {
      if (ee.cells.length !== Qe.cells.length) return !1;
      for (let je = 0; je < ee.cells.length; je++)
        if (ee.cells[je] !== Qe.cells[je]) return !1;
      return ee.boxes.every(((ee, je) => ee === Qe.boxes[je]))
    }
  },
  42391: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ae
    });
    const le = new WeakMap;

    function Me(ee) {
      let Qe = le.get(ee);
      return Qe || (Qe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, le.set(ee, Qe)), Qe
    }

    function ae(ee, Qe) {
      const je = Me(ee);
      je.hidden !== Qe && (je.hidden = Qe, ee.hidden = Qe)
    }

    function Re(ee, Qe, je) {
      const le = Me(ee);
      le.x === Qe && le.y === je || (le.x = Qe, le.y = je, ee.style.translate = `${Qe}vw ${je}vh`)
    }
  },
  43661: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Re,
      i: () => Ke
    });
    var le = je(11649),
      Me = je(11670),
      ae = je(11682);
    const Re = [0, 0, 0, 1, 1, 1],
      ne = (0, Me.e)([
        [2, 0, 2, 6, 6, 6]
      ]),
      Ye = (0, Me.e)([
        [3, 0, 3, 5, 5, 5]
      ]),
      re = (0, Me.e)([
        [3, 3, 3, 5, 8, 5]
      ]),
      oe = [0, 1, 2, 3].map((ee => (0, Me.e)((0, Me.n)([
        [3, 2, 0, 5, 7, 3]
      ], ee))));

    function Ke(ee) {
      const {
        BN: Qe,
        model: je,
        blockModel: Me,
        meta: Ke
      } = le.l[ee];
      return void 0 !== Qe ? Qe : "CentreCross" === je ? ne : null !== Me && void 0 !== Me && Me.startsWith("torch") ? Ke.halfblockPlacement === ae.b.side ? oe[Ke.rot - 1] : Ke.halfblockPlacement === ae.b.top ? re : Ye : Re
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);