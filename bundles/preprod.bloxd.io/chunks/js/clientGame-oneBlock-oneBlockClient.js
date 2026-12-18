export const id = 28;
export const ids = [28];
export const modules = {
  42034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => Re,
      E: () => Ke,
      c: () => Xe,
      d: () => He,
      h: () => he,
      i: () => ue,
      j: () => le,
      k: () => se,
      m: () => Qe,
      q: () => xe,
      s: () => de,
      v: () => Ve,
      z: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(5008),
      ye = Ne(4402),
      Ye = Ne(29),
      te = Ne(6684);
    const le = 8,
      se = "InGameHeaderContainer",
      Qe = "TopRightElements",
      xe = "TopRightAlerts";

    function Re(ee) {
      const [Pe] = (0, qe.d)(), [Ne, ye] = (0, Me.useState)(!1);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Pe = document.querySelector(`.${se}`),
          Ne = document.querySelector(`.${Qe}`),
          Me = () => {
            const Me = ee.getBoundingClientRect(),
              qe = Pe ? Pe.getBoundingClientRect().right : 0,
              Ye = Ne ? Ne.getBoundingClientRect().left : window.innerWidth,
              te = Me.left < qe + le,
              se = Me.right > Ye - le;
            ye(te || se)
          };
        Me();
        const qe = new ResizeObserver(Me);
        return qe.observe(ee), Pe && qe.observe(Pe), Ne && qe.observe(Ne), () => {
          qe.disconnect()
        }
      }), [ee, Pe]), Ne
    }
    const Le = `.InGameUi .${se}`,
      me = [Le, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      he = `.InGameUi .${Qe}`,
      ue = `${he} .${te.b}`,
      He = "cornerPushed",
      Xe = 1e3;

    function de(ee, Pe, Ne) {
      for (const Me of Ne) Pe.includes(Me) || ee.observe(Me);
      for (const Me of Pe) Ne.includes(Me) || ee.unobserve(Me);
      return Ne
    }

    function Ve(ee, Pe) {
      return Se(ee).some((ee => Ze(ee, Pe)))
    }

    function Fe(ee, Pe) {
      return Se(ee).some((ee => {
        var Ne;
        return ee.getBoundingClientRect().bottom > Pe.top && 0 !== (null === (Ne = ee.closest(`.${te.j}-exit`)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().height) && Ze(ee, Pe)
      }))
    }

    function Se(ee) {
      return Array.from(ee.querySelectorAll(`:scope > .${te.j} .NotificationToast`))
    }

    function Ze(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = new DOMMatrixReadOnly(getComputedStyle(ee).transform).m41;
      return Ne.width > 0 && Pe.left < Ne.right - Me + le && Pe.right > Ne.left - Me - le
    }
    const je = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = new ResizeObserver((() => {
          Se()
        }));
        Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
        let te = [],
          Re = null;

        function He(ee, Pe, Ne) {
          se((Me => Me.top === ee && Me.bottom === Pe && Me.belowToasts === Ne ? Me : {
            top: ee,
            bottom: Pe,
            belowToasts: Ne
          }))
        }

        function Fe(ee) {
          var Ne, Me;
          const qe = null !== (Ne = null === Pe || void 0 === Pe || null === (Me = Pe.offsetParent) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          return Math.ceil(ee + le / 2) - Math.round(qe)
        }

        function Se() {
          var Pe;
          const ye = ee.getBoundingClientRect(),
            Ye = Math.ceil(ye.bottom),
            se = function() {
              var ee, Pe;
              const Ne = me.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              Re = qe ? document.querySelector(ue) : null;
              const ye = null === (ee = Re) || void 0 === ee ? void 0 : ee.closest(he),
                Ye = null === (Pe = Re) || void 0 === Pe ? void 0 : Pe.closest(`.${xe}`);
              return te = de(Me, te, Re && ye && Ye ? [...Ne, Re, ye, Ye] : Ne), Ne
            }(),
            Qe = function(ee) {
              if (!Re) return null;
              const Pe = Re.getBoundingClientRect();
              return Pe.height <= 0 ? null : Ve(Re, ee) ? Fe(Pe.bottom) : null
            }(ye),
            Xe = se.filter((ee => {
              const Pe = ee.getBoundingClientRect();
              return Pe.width > 0 && Pe.height > 0 && ye.left < Pe.right + le && ye.right > Pe.left - le
            }));
          if (0 === Xe.length && !Ne) return void He(null, Ye, Qe);
          const Se = se.find((ee => ee.matches(Le)));
          He(Fe(Math.max(null !== (Pe = null === Se || void 0 === Se ? void 0 : Se.getBoundingClientRect().bottom) && void 0 !== Pe ? Pe : 0, ...Xe.map((ee => ee.getBoundingClientRect().bottom)))), Ye, Qe)
        }
        Qe.current = Se;
        const Ze = setInterval(Se, Xe);
        Se(), window.addEventListener("resize", Se);
        const je = (0, Ye.m)(ye.f, Se);
        return () => {
          Qe.current = null, Me.disconnect(), clearInterval(Ze), window.removeEventListener("resize", Se), je()
        }
      }), [ee, Pe, Ne, qe]), (0, Me.useLayoutEffect)((() => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.call(Qe)
      }), [te.top, te.belowToasts]), te
    }
  },
  65850: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => le,
      f: () => Ye,
      i: () => te,
      j: () => se,
      m: () => xe,
      n: () => Re,
      p: () => Qe
    });
    const Me = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
      qe = [0, 1, 2, 0, 2, 3],
      ye = [4, 5];

    function Ye(ee, Pe, Ne, Me, qe) {
      for (let Ye = 0; Ye < 6; Ye++) ye.includes(Ye) === qe && Le(ee, Pe, Ne, Me, Ye)
    }

    function te(ee, Pe, Ne, Me) {
      for (let qe = 0; qe < 6; qe++) Le(ee, Pe, Ne, Me, qe)
    }

    function le(ee, Pe, Ne, Me, qe) {
      for (let ye = 0; ye < 3; ye++) {
        const [Ye, le] = [(ye + 1) % 3, (ye + 2) % 3];
        for (const se of [-1, 1])
          for (const Qe of [-1, 1]) {
            const xe = [Ne[0], Ne[1], Ne[2]];
            xe[Ye] += se * Me[Ye] / 2, xe[le] += Qe * Me[le] / 2;
            const Re = [qe, qe, qe];
            Re[ye] = Me[ye] + qe, te(ee, Pe, xe, Re)
          }
      }
    }

    function se(ee, Pe, Ne, ye, Ye) {
      for (let te = 0; te < 6; te++)
        for (const le of [0, 1]) {
          const [se, Qe, xe] = [le + 2, le + 1, (le + 3) % 4], Re = ee.length / 3;
          for (const [Pe, qe] of [
              [le, Qe],
              [se, Qe],
              [se, xe],
              [le, xe]
            ])
            for (let le = 0; le < 3; le++) {
              const se = Me[3 * (4 * te + Pe) + le],
                Qe = Me[3 * (4 * te + qe) + le];
              ee.push((se + (Qe - se) * Ye) * ye / 2 + Ne[le])
            }
          for (const ee of qe) Pe.push(Re + ee)
        }
    }

    function Qe(ee, Pe, Ne) {
      const Me = [Pe[0] - ee[0], Pe[1] - ee[1], Pe[2] - ee[2]],
        qe = [(ee[0] + Pe[0]) / 2, (ee[1] + Pe[1]) / 2, (ee[2] + Pe[2]) / 2],
        ye = [];
      for (let Ye = 0; Ye < 3; Ye++) {
        const te = (Ye + 1) % 3,
          le = (Ye + 2) % 3;
        for (const se of [ee[te], Pe[te]])
          for (const Qe of [ee[le], Pe[le]]) {
            const ee = [0, 0, 0],
              Pe = [Ne, Ne, Ne];
            ee[Ye] = qe[Ye], Pe[Ye] = Me[Ye] + Ne, ee[te] = se, ee[le] = Qe, ye.push([ee, Pe])
          }
      }
      return ye
    }

    function xe(ee, Pe, Ne) {
      const Me = Pe[0][0],
        qe = [],
        ye = [];
      for (const [Ye, le] of Pe) te(qe, ye, [Ye[0] - Me[0], Ye[1] - Me[1], Ye[2] - Me[2]], le);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Re(ee, Pe, Ne, Me) {
      const qe = [],
        ye = [];
      for (const [Ye, le, se, Qe, xe, Re] of Pe) te(qe, ye, [Qe + .5, xe + .5, Re + .5], [Ye, le, se]);
      return ee.createGameMesh({
        positions: qe,
        indices: ye
      }, Ne, Me)
    }

    function Le(ee, Pe, Ne, ye, Ye) {
      let [te, le, se] = Ne, [Qe, xe, Re] = ye;
      const Le = ee.length / 3;
      for (let qe = 4 * Ye; qe < 4 * Ye + 4; qe++) ee.push(Me[3 * qe] * Qe / 2 + te, Me[3 * qe + 1] * xe / 2 + le, Me[3 * qe + 2] * Re / 2 + se);
      for (const Me of qe) Pe.push(Le + Me)
    }
  },
  66371: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => ne
    });
    var Me = Ne(64),
      qe = Ne(4286),
      ye = Ne(66378);
    const Ye = [1, .62, .05],
      te = [.35, .45, .55, .65, .55, .45].map((ee => ({
        size: .85,
        alpha: ee,
        crossed: !1
      })));
    class le {
      constructor(ee) {
        this.api = ee, this.cells = [], this.meshes = void 0, this.pulseMs = 0, this.shown = "", this.meshes = new ye.l(ee)
      }
      qR(ee) {
        this.cells = ee, this.shown = "", 0 === ee.length && this.meshes.dispose()
      }
      afterRender(ee) {
        if (0 === this.cells.length) return;
        this.pulseMs += ee;
        const Pe = te[Math.floor(this.pulseMs / 160) % te.length],
          Ne = new ye.h,
          Me = [];
        for (let ye = 0; ye < this.cells.length; ye += 3) {
          const [ee, qe, te] = [this.cells[ye], this.cells[ye + 1], this.cells[ye + 2]];
          this.api.isBlockInLoadedChunk(ee, qe, te) && 0 === this.api.getBlockId(ee, qe, te) && (Ne.add(ee, qe, te, Ye, Pe), Me.push(ee, qe, te))
        }
        const qe = `${te.indexOf(Pe)}|${Me.join(",")}`;
        qe !== this.shown && (this.shown = qe, this.meshes.show(Ne.toArray()))
      }
      dispose() {
        this.meshes.dispose(), this.cells = []
      }
    }
    var se = Ne(29),
      Qe = Ne(66031);
    const xe = "obQuestCardChanged",
      Re = "obBlockPop",
      Le = "obPhaseParty";
    class me {
      constructor(ee) {
        this.getOneBlockPos = ee, this.card = ["none"], this.pointer = null, this.pending = null, this.holdTimeout = null
      }
      getCard() {
        return this.card
      }
      receiveCard(ee) {
        null === this.holdTimeout ? (this.card = ee, se.l.Dx(xe, ee, !0), "task" === ee[0] && ee[4] && (this.holdTimeout = setTimeout((() => {
          this.holdTimeout = null;
          const ee = this.pending;
          this.pending = null, null !== ee && this.receiveCard(ee)
        }), 1e3))) : this.pending = ee
      }
      dispose() {
        null !== this.holdTimeout && (clearTimeout(this.holdTimeout), this.holdTimeout = null), this.pending = null
      }
      receivePop(ee) {
        se.l.Dx(Re, ee, !0)
      }
      receiveParty(ee) {
        se.l.Dx(Le, ee, !0)
      }
      setPointer(ee) {
        this.pointer = ee
      }
      afterRender(ee) {
        const Pe = this.pointer;
        if (null === Pe) return;
        const Ne = this.getOneBlockPos(),
          Me = null === Ne ? null : ee.projectWorldPosToViewport([Ne[0] + .5, Ne[1] + 1.9, Ne[2] + .5]),
          qe = null !== Me && Me.x >= 0 && Me.x <= 100 && Me.y >= 0 && Me.y <= 100;
        (0, Qe.h)(Pe, !qe), qe && (0, Qe.d)(Pe, Math.round(100 * Me.x) / 100, Math.round(100 * Me.y) / 100)
      }
    }
    var he = Ne(2814),
      ue = Ne(1966),
      He = Ne(1535),
      Xe = Ne(1411);
    let de = 1;

    function Ve() {
      const [ee, Pe] = (0, Me.useState)([]), [Ne, qe] = (0, Me.useState)(null);
      return (0, ue.i)(Re, (() => {
        const ee = {
          id: de++,
          driftRem: 6 * (Math.random() - .5)
        };
        Pe((Pe => [...Pe.slice(-4), ee])), setTimeout((() => {
          Pe((Pe => Pe.filter((Pe => Pe.id !== ee.id))))
        }), 900)
      })), (0, ue.i)(Le, (ee => {
        qe({
          id: de++,
          wire: ee
        })
      })), (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)("div", {
          className: "OBBlockPops",
          children: ee.map((ee => (0, Xe.jsx)("div", {
            className: "OBBlockPop",
            style: {
              "--ob-pop-drift": `${ee.driftRem}rem`
            },
            children: (0, Xe.jsx)("span", {
              className: "OBBlockPopPlus",
              children: "+1"
            })
          }, ee.id)))
        }), null !== Ne && (0, Xe.jsx)(Se, {
          wire: Ne.wire,
          onDone: () => {
            qe((ee => (null === ee || void 0 === ee ? void 0 : ee.id) === Ne.id ? null : ee))
          }
        }, Ne.id)]
      })
    }
    const Fe = {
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
        wire: Pe,
        onDone: Ne
      } = ee;
      const {
        t: qe
      } = (0, He.D)(), [ye, Ye, te, le] = Pe, se = Object.hasOwn(Fe, ye) ? qe(Fe[ye]) : ye, Qe = (0, Me.useRef)(Ne);
      return Qe.current = Ne, (0, Me.useEffect)((() => {
        const ee = setTimeout((() => {
          Qe.current()
        }), 5200);
        return () => {
          clearTimeout(ee)
        }
      }), []), (0, Xe.jsxs)("div", {
        className: "OBPhaseParty",
        role: "status",
        children: [(0, Xe.jsx)("div", {
          className: "OBPhasePartyConfetti",
          children: Array.from({
            length: 26
          }, ((ee, Pe) => (0, Xe.jsx)("span", {
            style: {
              "--ob-confetti-x": 37 * Pe % 100 + "%",
              "--ob-confetti-delay": Pe % 7 * 90 + "ms",
              "--ob-confetti-spin": "" + (Pe % 2 === 0 ? 1 : -1)
            }
          }, Pe)))
        }), (0, Xe.jsxs)("div", {
          className: "OBPhasePartyPanel",
          style: {
            "--ob-phase-colour": Ye
          },
          children: [(0, Xe.jsx)("div", {
            className: "OBPhasePartyTitle",
            children: qe("oneblockGame:obPartyUnlocked", {
              phase: se
            })
          }), te.length > 0 && (0, Xe.jsxs)("div", {
            className: "OBPhasePartyNew",
            children: [(0, Xe.jsx)("span", {
              className: "OBPhasePartyNewLabel",
              children: qe("oneblockGame:obPartyNewBlocks")
            }), te.map((ee => (0, Xe.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Xe.jsx)(he.c, {
                itemName: ee,
                amount: 1
              })
            }, ee)))]
          }), le && (0, Xe.jsxs)("div", {
            className: "OBPhasePartyGift",
            children: [(0, Xe.jsx)("span", {
              className: "OBPhasePartyBlock",
              children: (0, Xe.jsx)(he.c, {
                itemName: "Chest",
                amount: 1
              })
            }), qe("oneblockGame:obPartyGift")]
          })]
        })]
      })
    }
    var Ze = Ne(1373),
      je = Ne.n(Ze),
      Ke = Ne(42034);
    const ze = {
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

    function We(ee) {
      let {
        hud: Pe
      } = ee;
      const Ne = (0, ue.k)(xe, Pe.getCard());
      if ("none" === Ne[0] || void 0 === ze[Ne[1]]) return null;
      const [, Me, qe, ye, Ye, te, le, se, Qe, Re] = Ne;
      return (0, Xe.jsxs)(Xe.Fragment, {
        children: [(0, Xe.jsx)(ke, {
          task: ze[Me],
          progress: qe,
          goal: ye,
          completed: Ye,
          mineFirst: te,
          pickBlockKey: Re,
          plains: "reach_plains" === Me ? null : {
            blocksMined: le,
            plainsAt: se
          },
          touch: Qe
        }, Me), "mine_1" === Me && 0 === qe && !Ye && (0, Xe.jsx)(Je, {
          hud: Pe
        })]
      })
    }

    function ke(ee) {
      let {
        task: Pe,
        progress: Ne,
        goal: qe,
        completed: ye,
        mineFirst: Ye,
        pickBlockKey: te,
        plains: le,
        touch: se
      } = ee;
      const {
        t: Qe
      } = (0, He.D)(), [xe, Re] = (0, Me.useState)(null), Le = (0, Ke.D)(xe);
      let me = Qe(se && Pe.touchKey ? Pe.touchKey : Pe.key);
      return null !== te ? me = Qe("oneblockGame:obPickABlock", {
        key: te
      }) : Ye > 0 && (me = Qe("oneblockGame:obMineFirst", {
        count: Ye
      })), (0, Xe.jsx)("div", {
        className: je()("OBQuestCardContainer", {
          Below: Le
        }),
        children: (0, Xe.jsxs)("div", {
          ref: Re,
          className: je()("OBQuestCard", {
            Completed: ye,
            Short: Ye > 0 || null !== te
          }),
          role: "status",
          children: [(0, Xe.jsxs)("span", {
            className: "OBQuestCardIcon",
            children: [(0, Xe.jsx)(he.c, {
              itemName: Pe.icon,
              amount: 1
            }), ye && (0, Xe.jsx)("span", {
              className: "OBQuestCardTick"
            })]
          }), (0, Xe.jsxs)("div", {
            className: "OBQuestCardBody",
            children: [(0, Xe.jsx)("div", {
              className: "OBQuestCardLine SmallTextBold",
              children: me
            }), qe > 1 && (0, Xe.jsx)(De, {
              className: "OBQuestCardTaskBar",
              progress: Ne,
              goal: qe
            }), null !== le && le.blocksMined < le.plainsAt && (0, Xe.jsxs)("div", {
              className: "OBQuestCardPlains",
              children: [(0, Xe.jsx)("span", {
                className: "OBQuestCardPlainsLabel",
                children: Qe("oneblockGame:obCardPlainsIn", {
                  count: le.plainsAt - le.blocksMined
                })
              }), (0, Xe.jsx)(De, {
                className: "OBQuestCardPlainsBar",
                progress: le.blocksMined,
                goal: le.plainsAt,
                hideCount: !0
              })]
            })]
          }), ye && (0, Xe.jsx)("span", {
            className: "OBQuestCardBurst"
          })]
        })
      })
    }

    function De(ee) {
      let {
        className: Pe,
        progress: Ne,
        goal: Me,
        hideCount: qe = !1
      } = ee;
      const ye = Math.min(Ne, Me);
      return (0, Xe.jsxs)("div", {
        className: je()("OBQuestCardBar", Pe),
        children: [(0, Xe.jsx)("div", {
          className: "OBQuestCardBarTrack",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": Me,
          "aria-valuenow": ye,
          children: (0, Xe.jsx)("div", {
            className: "OBQuestCardBarFill",
            style: {
              transform: `scaleX(${Me>0?ye/Me:0})`
            }
          })
        }), !qe && (0, Xe.jsxs)("span", {
          className: "OBQuestCardBarCount",
          children: [ye, "/", Me]
        })]
      })
    }

    function Je(ee) {
      let {
        hud: Pe
      } = ee;
      return (0, Xe.jsx)("div", {
        ref: ee => {
          Pe.setPointer(ee)
        },
        className: "OBBlockPointer",
        hidden: !0,
        children: (0, Xe.jsx)("span", {
          className: "OBBlockPointerArrow"
        })
      })
    }
    const ve = {
      Maverick: "Portal Config",
      "Bling Bling": "Bank",
      Fred: "Farmer",
      Spencer: "Painter's Guild",
      Lorenzo: "Monster Hunter's Guild",
      Gill: "Farmer's Guild",
      Wren: "Travelling Trader"
    };
    const pe = 6400;

    function Ae(ee, Pe) {
      const Ne = Math.ceil((ee - 3200) / pe);
      if (Ne !== Math.ceil((Pe - 3200) / pe) || Ne <= 0) return null;
      const Me = Ne * pe + 6;
      return [Me, 10, Me]
    }
    const ne = function(ee, Pe, Ne, ye) {
      let Ye, {
          localPlayerId: te
        } = ye,
        se = [],
        Qe = null,
        xe = null;
      const Re = new me((() => {
        const ee = Ye.getPositionView(te);
        return null === ee ? null : Ae(ee[0], ee[2])
      }));
      return {
        onCreate: ee => {
          Ye = ee, Qe = new le(Ye), xe = (0, qe.P)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(We, {
            hud: Re
          }), (0, Me.createElement)(Ve)))
        },
        onClose: () => {
          var ee, Pe;
          null === (ee = xe) || void 0 === ee || ee(), Re.dispose(), null === (Pe = Qe) || void 0 === Pe || Pe.dispose(), Qe = null
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          if ("oneBlockNextBlocks" === ee) se = Pe.blocks.map((ee => Ye.blockNameToBlockId(ee)));
          else if ("obQuestCard" === ee) Re.receiveCard(Pe);
          else if ("obGhostLedge" === ee) {
            var Ne;
            null === (Ne = Qe) || void 0 === Ne || Ne.qR(Pe)
          } else "obBlockPop" === ee ? Re.receivePop(Pe) : "obPhaseParty" === ee && Re.receiveParty(Pe)
        },
        onAfterRender: (ee, Pe) => {
          var Ne;
          null === (Ne = Qe) || void 0 === Ne || Ne.afterRender(ee), Re.afterRender(Pe)
        },
        tR: () => {
          if (0 === se.length) return;
          const ee = Ye.getPositionView(te),
            Pe = Ae(ee[0], ee[2]);
          if (!Pe) return;
          const [Ne, Me, qe] = Pe;
          if (Ye.isBlockInLoadedChunk(Ne, Me, qe) && 0 === Ye.getBlockId(Ne, Me, qe)) {
            const ee = se.shift();
            Ye.setBlockId(Ne, Me, qe, ee)
          }
        },
        onPlayerAltAction: (ee, Pe, Ne, Me, qe, ye) => {
          ! function(ee, Pe, Ne, Me) {
            if (!Ne || "Mesh" !== ee.getEntityType(Ne)) return !1;
            const qe = ve[ee.getEntityName(Ne)];
            !!qe && ee.openShop(Pe, Me, qe)
          }(Ye, ee, ye, !1)
        }
      }
    }
  },
  66378: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => te,
      e: () => le,
      f: () => Ye,
      h: () => se,
      l: () => Qe
    });
    var Me = Ne(66387),
      qe = Ne(65850);
    const ye = .35,
      Ye = {
        size: .9,
        alpha: .35,
        crossed: !1
      },
      te = {
        size: 1.04,
        alpha: .45,
        crossed: !0
      },
      le = [.95, .2, .15];
    class se {
      constructor() {
        this.groups = []
      }
      add(ee, Pe, Ne, qe, ye) {
        let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Me.c;
        for (const Me of this.groups)
          if (Re(Me, qe, ye)) return Me.cells.push(ee, Pe, Ne), void Me.boxes.push(Ye);
        this.groups.push({
          rgb: qe,
          look: ye,
          cells: [ee, Pe, Ne],
          boxes: [Ye]
        })
      }
      toArray() {
        return this.groups
      }
    }
    class Qe {
      constructor(ee) {
        this.api = ee, this.shown = []
      }
      show(ee) {
        const Pe = [];
        for (const Ne of ee) {
          const ee = this.shown.findIndex((ee => {
            let {
              group: Pe
            } = ee;
            return Re(Pe, Ne.rgb, Ne.look) && Le(Pe, Ne)
          })); - 1 === ee ? Pe.push(this.build(Ne)) : (Pe.push(this.shown[ee]), this.shown.splice(ee, 1))
        }
        this.dispose(), this.shown = Pe
      }
      dispose() {
        for (const {
            meshes: ee
          }
          of this.shown)
          for (const Pe of ee) this.api.disposeGameMesh(Pe);
        this.shown = []
      }
      build(ee) {
        const {
          rgb: Pe,
          look: Ne,
          boxes: Me
        } = ee, Ye = [Pe[0] + (1 - Pe[0]) * ye, Pe[1] + (1 - Pe[1]) * ye, Pe[2] + (1 - Pe[2]) * ye], te = [this.buildMesh(ee.cells, Pe, Ne.alpha, ((ee, Pe, qe, ye) => {
          xe(ee, Pe, qe, Me[ye], Ne.size, !1)
        })), this.buildMesh(ee.cells, Ye, Ne.alpha, ((ee, Pe, qe, ye) => {
          xe(ee, Pe, qe, Me[ye], Ne.size, !0)
        }))];
        return Ne.crossed && te.push(this.buildMesh(ee.cells, Pe, .9, ((ee, Pe, Me) => {
          (0, qe.j)(ee, Pe, Me, Ne.size + .01, .12)
        }))), {
          group: ee,
          meshes: te
        }
      }
      buildMesh(ee, Pe, Ne, Me) {
        const qe = [ee[0], ee[1], ee[2]],
          ye = [],
          Ye = [];
        for (let te = 0; te < ee.length; te += 3) Me(ye, Ye, [ee[te] - qe[0] + .5, ee[te + 1] - qe[1] + .5, ee[te + 2] - qe[2] + .5], te / 3);
        return this.api.createGameMesh({
          positions: ye,
          indices: Ye
        }, {
          rgb: [Pe[0], Pe[1], Pe[2]],
          alpha: Ne
        }, qe)
      }
    }

    function xe(ee, Pe, Ne, Me, ye, Ye) {
      for (let te = 0; te < Me.length; te += 6) {
        const le = [0, 0, 0],
          se = [0, 0, 0];
        for (let ee = 0; ee < 3; ee++) le[ee] = Ne[ee] + ((Me[te + ee] + Me[te + ee + 3]) / 2 - .5) * ye, se[ee] = (Me[te + ee + 3] - Me[te + ee]) * ye;
        (0, qe.f)(ee, Pe, le, se, Ye)
      }
    }

    function Re(ee, Pe, Ne) {
      return ee.rgb[0] === Pe[0] && ee.rgb[1] === Pe[1] && ee.rgb[2] === Pe[2] && ee.look === Ne
    }

    function Le(ee, Pe) {
      if (ee.cells.length !== Pe.cells.length) return !1;
      for (let Ne = 0; Ne < ee.cells.length; Ne++)
        if (ee.cells[Ne] !== Pe.cells[Ne]) return !1;
      return ee.boxes.every(((ee, Ne) => ee === Pe.boxes[Ne]))
    }
  },
  66031: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    const Me = new WeakMap;

    function qe(ee) {
      let Pe = Me.get(ee);
      return Pe || (Pe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Me.set(ee, Pe)), Pe
    }

    function ye(ee, Pe) {
      const Ne = qe(ee);
      Ne.hidden !== Pe && (Ne.hidden = Pe, ee.hidden = Pe)
    }

    function Ye(ee, Pe, Ne) {
      const Me = qe(ee);
      Me.x === Pe && Me.y === Ne || (Me.x = Pe, Me.y = Ne, ee.style.translate = `${Pe}vw ${Ne}vh`)
    }
  },
  66387: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye,
      d: () => xe
    });
    var Me = Ne(9736),
      qe = Ne(9769),
      ye = Ne(9787);
    const Ye = [0, 0, 0, 1, 1, 1],
      te = (0, qe.b)([
        [2, 0, 2, 6, 6, 6]
      ]),
      le = (0, qe.b)([
        [3, 0, 3, 5, 5, 5]
      ]),
      se = (0, qe.b)([
        [3, 3, 3, 5, 8, 5]
      ]),
      Qe = [0, 1, 2, 3].map((ee => (0, qe.b)((0, qe.i)([
        [3, 2, 0, 5, 7, 3]
      ], ee))));

    function xe(ee) {
      const {
        Lu: Pe,
        model: Ne,
        blockModel: qe,
        meta: xe
      } = Me.e[ee];
      return void 0 !== Pe ? Pe : "CentreCross" === Ne ? te : null !== qe && void 0 !== qe && qe.startsWith("torch") ? xe.halfblockPlacement === ye.d.side ? Qe[xe.rot - 1] : xe.halfblockPlacement === ye.d.top ? se : le : Ye
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);