export const id = 23;
export const ids = [23];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  42178: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => eM
    });
    const Be = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var fe = Pe(59),
      Ee = Pe(40546),
      Ne = Pe(349);
    const Qe = ["Basic", "Rare", "Super"];

    function Fe(ee, Me) {
      return `${"Basic"===Me?"":`${Me} `}${"Simple"===ee?"":`${ee} `}Lucky Block`
    }
    const ge = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ee => Qe.map((Me => [Fe(ee, Me), {
      category: ee,
      rarity: Me
    }])))));
    ge.keys();

    function Ue(ee) {
      return ge.get(ee)
    }
    const Ke = "Obsidian",
      ke = ["Cobweb"],
      ie = [...["Red", "Blue", "Green", "Yellow"].map((ee => `${(0,Ne.W)(ee)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Ke, ...ke];

    function de(ee) {
      return ie.includes(ee)
    }
    var me = Pe(666);

    function Oe(ee, Me) {
      const Pe = Ue(ee);
      if (Pe) {
        const ee = Ue(Me);
        if (!ee) return;
        const Be = Qe.length - 1 - Qe.indexOf(ee.rarity);
        return (ee.category === Pe.category ? 0 : 1) * Qe.length + Be
      }
      if (!de(ee)) return;
      if (Me === ee) return 0;
      const Be = ee => de(ee) && !ke.includes(ee) && ee !== Ke;
      return Be(ee) && Be(Me) ? 1 : void 0
    }
    const Re = [...Array.from({
      length: me.v - me.r
    }, ((ee, Me) => me.r + Me)), ...Array.from({
      length: me.r
    }, ((ee, Me) => Me))];
    class ue {
      constructor(ee) {
        this.inventory = ee, this.pending = new Map
      }
      onPlace(ee) {
        var Me;
        const Pe = this.inventory.selectedSlot(),
          Be = this.inventory.itemAt(Pe);
        (null === Be || void 0 === Be ? void 0 : Be.name) === ee && (null !== (Me = Be.amount) && void 0 !== Me ? Me : 1) <= 1 && Ze(ee) && this.pending.set(Pe, ee)
      }
      onDrop(ee, Me) {
        Me < me.r && null === this.inventory.itemAt(Me) && Ze(ee) && this.refill(Me, ee)
      }
      IK() {
        const ee = [...this.pending];
        this.pending.clear();
        for (const [Me, Pe] of ee) null === this.inventory.itemAt(Me) && this.refill(Me, Pe)
      }
      refill(ee, Me) {
        const Pe = function(ee, Me, Pe, Be) {
          let fe, Ee = 1 / 0;
          for (const Ne of Re) {
            if (Ne === Me) continue;
            const Qe = Be(Ne);
            if (!Qe || Ne < me.r && Me !== Pe) continue;
            const Fe = Oe(ee, Qe.name);
            void 0 !== Fe && Fe < Ee && (fe = Ne, Ee = Fe)
          }
          return fe
        }(Me, ee, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Pe && this.inventory.swap(ee, Pe)
      }
    }

    function Ze(ee) {
      return !!Ue(ee) || de(ee)
    }
    var Se = Pe(3547),
      re = Pe(80),
      Ie = Pe(1251),
      De = Pe.n(Ie);
    const be = "Lucky Clover",
      ve = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ne(ee) {
      return ve[ee][0]
    }

    function Ae(ee) {
      return Qe.filter((Me => ee >= ne(Me)))
    }
    var ae = Pe(340),
      oe = Pe(3529),
      we = Pe(24),
      Je = Pe(3817),
      Xe = Pe(2261),
      le = Pe(39134),
      Ge = Pe(1585);
    var Ve = Pe(4545),
      ye = Pe(1456);
    const Le = {
      Basic: Ne.D.whiteUiText,
      Rare: Ne.D.goldUiText,
      Super: Ne.D.cyanUiText
    };
    let Ce = 1;

    function We() {
      const ee = (0, oe.k)("currencyAmounts"),
        Me = null === ee || void 0 === ee ? void 0 : ee.Clovers;
      return !Me || Me.hidden ? null : (0, ye.jsx)(le.i, {
        children: (0, ye.jsx)(Ye, {
          amount: Me.amount
        })
      })
    }

    function Ye(ee) {
      var Me, Pe, Be;
      let {
        amount: Ee
      } = ee;
      const {
        openEverythingMenuName: Fe
      } = (0, we.o)(["openEverythingMenuName"]), ge = (0, Je.e)(), [Ue, Ke] = (0, fe.useState)(Ee), [ke, ie] = (0, fe.useState)(null), [de, me] = (0, fe.useState)(0), [Oe, Re] = (0, fe.useState)([]), ue = (0, fe.useRef)(Ee), Ze = (0, fe.useRef)(!1), Se = (0, fe.useRef)(null), Ie = Fe === ae.r.SHOP;
      (0, fe.useEffect)((() => {
        const ee = ue.current;
        if (ue.current = Ee, Ee <= ee || Ie) return void Ke(Ee);
        const Me = ge || Oe.length > 0 || (0, Ve.d)() ? 0 : (Pe = Ee - ee, Be = !Ze.current, Pe <= 0 || !Be && Pe < 40 ? 0 : Math.min(4, Math.ceil(Pe / 30)));
        var Pe, Be;
        if (Ze.current = !0, Ae(Ee).length > Ae(ee).length && me(Ce++), Me > 0) {
          const ee = [];
          for (let Pe = 0; Pe < Me; Pe++) ee.push({
            id: Ce++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Pe
          });
          Re((Me => [...Me, ...ee]))
        }
        const fe = Me > 0 ? 600 : 0;
        ie({
          id: Ce++,
          delayMs: fe
        });
        const Qe = performance.now() + fe;
        let Fe = 0;
        const Ue = Me => {
          const Pe = Ne.b.clamp((Me - Qe) / 600, 0, 1);
          Ke(Math.round(ee + (Ee - ee) * Pe)), Pe < 1 && (Fe = requestAnimationFrame(Ue))
        };
        return Fe = requestAnimationFrame(Ue), () => {
          cancelAnimationFrame(Fe)
        }
      }), [Ee, Ie]);
      const ve = function(ee) {
          var Me;
          const Pe = null !== (Me = Qe.find((Me => ee < ne(Me)))) && void 0 !== Me ? Me : "Super";
          return {
            rarity: Pe,
            progress: Ne.b.clamp(ee / ne(Pe), 0, 1)
          }
        }(Ue),
        oe = Ae(Ue).at(-1);
      return (0, ye.jsxs)(ye.Fragment, {
        children: [(0, ye.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, ye.jsxs)("div", {
            className: De()("LuckyCloverWallet", {
              Capped: oe && "Basic" !== oe
            }),
            style: oe && {
              "--luckyTierColour": Le[oe]
            },
            children: [(0, ye.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ve.progress})`
              }
            }), de > 0 && (0, ye.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Me=null===ke||void 0===ke?void 0:ke.delayMs)&&void 0!==Me?Me:0}ms`
              }
            }, de), (0, ye.jsx)("div", {
              ref: Se,
              className: De()("LuckyCloverWalletIcon", ke && "Bounce"),
              style: {
                animationDelay: `${null!==(Be=null===ke||void 0===ke?void 0:ke.delayMs)&&void 0!==Be?Be:0}ms`
              },
              children: (0, ye.jsx)(Xe.d, {
                itemName: be,
                amount: 0
              })
            }, null !== (Pe = null === ke || void 0 === ke ? void 0 : ke.id) && void 0 !== Pe ? Pe : 0), (0, ye.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Ue
            }), oe && (0, ye.jsx)(Ge.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, re.createPortal)(Oe.map((ee => (0, ye.jsx)(Te, {
          flyer: ee,
          target: Se,
          onDone: () => {
            Re((Me => Me.filter((Me => Me.id !== ee.id))))
          }
        }, ee.id))), document.body)]
      })
    }

    function Te(ee) {
      let {
        flyer: Me,
        target: Pe,
        onDone: Be
      } = ee;
      const Ee = (0, fe.useRef)(null);
      return (0, fe.useEffect)((() => {
        var ee;
        const fe = null === (ee = Pe.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        if (!Ee.current || !fe) return void Be();
        const {
          x: Ne,
          y: Qe
        } = Me, Fe = Ne + 140 * (Math.random() - .5), ge = Qe - 30 - 40 * Math.random(), Ue = Ee.current.animate([{
          transform: `translate(${Ne}px, ${Qe}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Fe}px, ${ge}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${fe.left}px, ${fe.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Me.delayMs,
          fill: "backwards"
        });
        return Ue.onfinish = Be, () => {
          Ue.cancel()
        }
      }), []), (0, ye.jsx)("div", {
        ref: Ee,
        className: "LuckyCloverFlying",
        children: (0, ye.jsx)(Xe.d, {
          itemName: be,
          amount: 0
        })
      })
    }
    var xe = Pe(26);
    const He = "luckyGearUpgradeView",
      qe = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function ze(ee) {
      var Me;
      return null !== (Me = qe[ee.split(" ")[0]]) && void 0 !== Me ? Me : "#e07bff"
    }
    class pe {
      constructor(ee, Me) {
        this.selectedSlot = ee, this.itemAt = Me, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      ZK(ee) {
        let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Pe, Be, fe] of ee) this.rings.push({
          id: this.nextId++,
          slot: Pe,
          colour: ze(fe),
          until: Me + 1200
        }), Pe !== this.selectedSlot() && this.unseen.set(Pe, {
          from: Be,
          to: fe
        });
        this.cU()
      }
      IK() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Me = this.rings.filter((Me => Me.until > ee));
        let Pe = Me.length !== this.rings.length;
        this.rings = Me;
        for (const [Be, {
            from: fe,
            to: Ee
          }] of this.unseen) {
          const ee = this.itemAt(Be);
          (Be === this.selectedSlot() || ee !== Ee && ee !== fe) && (this.unseen.delete(Be), Pe = !0)
        }
        Pe && this.cU()
      }
      cU() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, xe.i.cU(He, this.view)
      }
    }
    var ce = Pe(1697),
      je = Pe(42137);

    function se(ee) {
      let {
        ring: Me
      } = ee;
      const [Pe, Be] = (0, fe.useState)(null);
      return (0, fe.useLayoutEffect)((() => {
        var ee, Pe;
        Be(null !== (ee = null === (Pe = (0, je.e)(Me.slot)) || void 0 === Pe ? void 0 : Pe.getBoundingClientRect()) && void 0 !== ee ? ee : null)
      }), [Me]), Pe ? (0, ye.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Pe.left,
          top: Pe.top,
          width: Pe.width,
          height: Pe.height,
          "--ringColour": Me.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function he(ee) {
      let {
        slot: Me
      } = ee;
      const [Pe, Be] = (0, fe.useState)(null);
      return (0, fe.useLayoutEffect)((() => {
        const ee = new MutationObserver((() => {
          fe()
        }));
        let Pe = null;
        const fe = () => {
          var fe, Ee;
          const Ne = null !== (fe = null !== (Ee = document.querySelector(".BottomMiddleElements")) && void 0 !== Ee ? Ee : document.querySelector(".InGameUi")) && void 0 !== fe ? fe : document.body;
          Ne !== Pe && (ee.disconnect(), ee.observe(Ne, {
            childList: !0,
            subtree: !0
          }), Pe = Ne), Be((0, je.e)(Me))
        };
        return fe(), () => {
          ee.disconnect()
        }
      }), [Me]), Pe ? (0, re.createPortal)((0, ye.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Pe) : null
    }

    function te(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, ce.i)(He, Me.getView());
      return (0, ye.jsxs)(ye.Fragment, {
        children: [Pe.rings.map((ee => (0, ye.jsx)(se, {
          ring: ee
        }, ee.id))), Pe.unseenSlots.map((ee => (0, ye.jsx)(he, {
          slot: ee
        }, ee)))]
      })
    }
    const eM = function(ee, Me, Pe, Ne) {
      let Qe, {
          localPlayerId: Fe
        } = Ne,
        ge = null;
      const Ue = new ue({
          itemAt: ee => Qe.getItemSlot(Fe, ee),
          selectedSlot: () => Qe.getSelectedInventorySlotI(Fe),
          swap: (ee, Me) => {
            Qe.swapInventorySlots(ee, Me)
          }
        }),
        Ke = new pe((() => Qe.getSelectedInventorySlotI(Fe)), (ee => {
          var Me;
          return null === (Me = Qe.getItemSlot(Fe, ee)) || void 0 === Me ? void 0 : Me.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Ee.b)()
        },
        onCreate: ee => {
          Qe = ee, ge = (0, Se.S)((0, fe.createElement)(fe.Fragment, null, (0, fe.createElement)(We), (0, fe.createElement)(te, {
            controller: Ke
          })))
        },
        onClose: () => {
          var ee;
          null === (ee = ge) || void 0 === ee || ee()
        },
        IK: () => {
          Ue.IK(), Ke.IK()
        },
        onReceivedMessageFromServer: (ee, Me) => {
          "luckyGearUpgrade" === ee && Ke.ZK(Me)
        },
        onPlayerChangeBlock: (ee, Me, Pe, Be, fe, Ee) => {
          "Air" !== Ee && Ue.onPlace(Ee)
        },
        onPlayerDropItem: (ee, Me, Pe, Be) => {
          Ue.onDrop(Me, Be)
        },
        onPlayerAltAction: (ee, Me, Pe, fe, Ee, Ne) => {
          if (!Ne || "Mesh" !== Qe.getEntityType(Ne)) return;
          const Fe = Qe.getEntityName(Ne),
            ge = Object.values(Be).find((ee => ee.name === Fe));
          ge && Qe.openShop(ee, !1, ge.shopTab)
        }
      }
    }
  },
  40546: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(349),
      fe = Pe(39405),
      Ee = Pe(5458);
    const Ne = ["Leaf Bed", "_Leaf Bed Head", ...Be.Gc.flatMap((ee => [`${ee} Bed`, `_${ee} Bed Head`, `${ee} Strongbed`, `_${ee} Strongbed Head`]))];

    function Qe() {
      let ee;
      return {
        onCreate(Me) {
          ee = Me
        },
        altVetoBlocks: Ne,
        onPlayerAttemptAltAction(Me, Pe, Be, Ne, Qe, Fe) {
          var ge;
          if ((0, fe.e)(ee.getMetaInfo(Qe).rootName) && !ee.isEntityInteractable(Fe) && (0, Ee.f)(null === (ge = ee.Pfe(Me)) || void 0 === ge ? void 0 : ge.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42137: (ee, Me, Pe) => {
    function Be(ee) {
      return document.querySelector(`.HotBar [data-inven-idx="${ee}"]`)
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  39405: (ee, Me, Pe) => {
    function Be(ee) {
      return ee.includes("Leaf Bed")
    }

    function fe(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !Be(ee)
    }

    function Ee(ee) {
      return ee.includes(" Strongbed")
    }

    function Ne(ee) {
      return Be(ee) || fe(ee) || Ee(ee)
    }
    Pe.d(Me, {
      e: () => Ne,
      g: () => Be,
      h: () => Ee,
      i: () => fe
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);