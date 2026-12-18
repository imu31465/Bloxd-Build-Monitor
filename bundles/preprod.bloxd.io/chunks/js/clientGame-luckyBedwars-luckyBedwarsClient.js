export const id = 25;
export const ids = [25];
export const modules = {
  66355: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => PP
    });
    const Me = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var qe = Ne(64),
      ye = Ne(65889),
      Ye = Ne(459);
    const te = ["Basic", "Rare", "Super"];

    function le(ee, Pe) {
      return `${"Basic"===Pe?"":`${Pe} `}${"Simple"===ee?"":`${ee} `}Lucky Block`
    }
    const se = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ee => te.map((Pe => [le(ee, Pe), {
      category: ee,
      rarity: Pe
    }])))));
    se.keys();

    function Qe(ee) {
      return se.get(ee)
    }
    const xe = "Obsidian",
      Re = ["Cobweb"],
      Le = [...["Red", "Blue", "Green", "Yellow"].map((ee => `${(0,Ye.R)(ee)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", xe, ...Re];

    function me(ee) {
      return Le.includes(ee)
    }
    var he = Ne(755);

    function ue(ee, Pe) {
      const Ne = Qe(ee);
      if (Ne) {
        const ee = Qe(Pe);
        if (!ee) return;
        const Me = te.length - 1 - te.indexOf(ee.rarity);
        return (ee.category === Ne.category ? 0 : 1) * te.length + Me
      }
      if (!me(ee)) return;
      if (Pe === ee) return 0;
      const Me = ee => me(ee) && !Re.includes(ee) && ee !== xe;
      return Me(ee) && Me(Pe) ? 1 : void 0
    }
    const He = [...Array.from({
      length: he.m - he.j
    }, ((ee, Pe) => he.j + Pe)), ...Array.from({
      length: he.j
    }, ((ee, Pe) => Pe))];
    class Xe {
      constructor(ee) {
        this.inventory = ee, this.pending = new Map
      }
      onPlace(ee) {
        var Pe;
        const Ne = this.inventory.selectedSlot(),
          Me = this.inventory.itemAt(Ne);
        (null === Me || void 0 === Me ? void 0 : Me.name) === ee && (null !== (Pe = Me.amount) && void 0 !== Pe ? Pe : 1) <= 1 && de(ee) && this.pending.set(Ne, ee)
      }
      onDrop(ee, Pe) {
        Pe < he.j && null === this.inventory.itemAt(Pe) && de(ee) && this.refill(Pe, ee)
      }
      tR() {
        const ee = [...this.pending];
        this.pending.clear();
        for (const [Pe, Ne] of ee) null === this.inventory.itemAt(Pe) && this.refill(Pe, Ne)
      }
      refill(ee, Pe) {
        const Ne = function(ee, Pe, Ne, Me) {
          let qe, ye = 1 / 0;
          for (const Ye of He) {
            if (Ye === Pe) continue;
            const te = Me(Ye);
            if (!te || Ye < he.j && Pe !== Ne) continue;
            const le = ue(ee, te.name);
            void 0 !== le && le < ye && (qe = Ye, ye = le)
          }
          return qe
        }(Pe, ee, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Ne && this.inventory.swap(ee, Ne)
      }
    }

    function de(ee) {
      return !!Qe(ee) || me(ee)
    }
    var Ve = Ne(65892),
      Fe = Ne(80),
      Se = Ne(1373),
      Ze = Ne.n(Se);
    const je = "Lucky Clover",
      Ke = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ze(ee) {
      return Ke[ee][0]
    }

    function We(ee) {
      return te.filter((Pe => ee >= ze(Pe)))
    }
    var ke = Ne(449),
      De = Ne(4262),
      Je = Ne(1381),
      ve = Ne(1389),
      pe = Ne(5353),
      Ae = Ne(2814),
      ne = Ne(41984),
      Ue = Ne(1874);
    var we = Ne(4803),
      Ee = Ne(1411);
    const Te = {
      Basic: Ye.x.whiteUiText,
      Rare: Ye.x.goldUiText,
      Super: Ye.x.cyanUiText
    };
    let oe = 1;

    function ge() {
      const ee = (0, De.j)("currencyAmounts"),
        Pe = null === ee || void 0 === ee ? void 0 : ee.Clovers;
      return !Pe || Pe.hidden ? null : (0, Ee.jsx)(ne.f, {
        children: (0, Ee.jsx)(Ge, {
          amount: Pe.amount
        })
      })
    }

    function Ge(ee) {
      var Pe, Ne, Me;
      let {
        amount: ye
      } = ee;
      const le = (0, Je.n)(),
        se = (0, pe.b)(),
        [Qe, xe] = (0, qe.useState)(ye),
        [Re, Le] = (0, qe.useState)(null),
        [me, he] = (0, qe.useState)(0),
        [ue, He] = (0, qe.useState)([]),
        Xe = (0, qe.useRef)(ye),
        de = (0, qe.useRef)(!1),
        Ve = (0, qe.useRef)(null),
        Se = (0, ve.j)(le, ke.k.SHOP);
      (0, qe.useEffect)((() => {
        const ee = Xe.current;
        if (Xe.current = ye, ye <= ee || Se) return void xe(ye);
        const Pe = se || ue.length > 0 || (0, we.b)() ? 0 : (Ne = ye - ee, Me = !de.current, Ne <= 0 || !Me && Ne < 40 ? 0 : Math.min(4, Math.ceil(Ne / 30)));
        var Ne, Me;
        if (de.current = !0, We(ye).length > We(ee).length && he(oe++), Pe > 0) {
          const ee = [];
          for (let Ne = 0; Ne < Pe; Ne++) ee.push({
            id: oe++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Ne
          });
          He((Pe => [...Pe, ...ee]))
        }
        const qe = Pe > 0 ? 600 : 0;
        Le({
          id: oe++,
          delayMs: qe
        });
        const te = performance.now() + qe;
        let le = 0;
        const Qe = Pe => {
          const Ne = Ye.c.clamp((Pe - te) / 600, 0, 1);
          xe(Math.round(ee + (ye - ee) * Ne)), Ne < 1 && (le = requestAnimationFrame(Qe))
        };
        return le = requestAnimationFrame(Qe), () => {
          cancelAnimationFrame(le)
        }
      }), [ye, Se]);
      const Ke = function(ee) {
          var Pe;
          const Ne = null !== (Pe = te.find((Pe => ee < ze(Pe)))) && void 0 !== Pe ? Pe : "Super";
          return {
            rarity: Ne,
            progress: Ye.c.clamp(ee / ze(Ne), 0, 1)
          }
        }(Qe),
        De = We(Qe).at(-1);
      return (0, Ee.jsxs)(Ee.Fragment, {
        children: [(0, Ee.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Ee.jsxs)("div", {
            className: Ze()("LuckyCloverWallet", {
              Capped: De && "Basic" !== De
            }),
            style: De && {
              "--luckyTierColour": Te[De]
            },
            children: [(0, Ee.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Ke.progress})`
              }
            }), me > 0 && (0, Ee.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Pe=null===Re||void 0===Re?void 0:Re.delayMs)&&void 0!==Pe?Pe:0}ms`
              }
            }, me), (0, Ee.jsx)("div", {
              ref: Ve,
              className: Ze()("LuckyCloverWalletIcon", Re && "Bounce"),
              style: {
                animationDelay: `${null!==(Me=null===Re||void 0===Re?void 0:Re.delayMs)&&void 0!==Me?Me:0}ms`
              },
              children: (0, Ee.jsx)(Ae.c, {
                itemName: je,
                amount: 0
              })
            }, null !== (Ne = null === Re || void 0 === Re ? void 0 : Re.id) && void 0 !== Ne ? Ne : 0), (0, Ee.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Qe
            }), De && (0, Ee.jsx)(Ue.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Fe.createPortal)(ue.map((ee => (0, Ee.jsx)(re, {
          flyer: ee,
          target: Ve,
          onDone: () => {
            He((Pe => Pe.filter((Pe => Pe.id !== ee.id))))
          }
        }, ee.id))), document.body)]
      })
    }

    function re(ee) {
      let {
        flyer: Pe,
        target: Ne,
        onDone: Me
      } = ee;
      const ye = (0, qe.useRef)(null);
      return (0, qe.useEffect)((() => {
        var ee;
        const qe = null === (ee = Ne.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        if (!ye.current || !qe) return void Me();
        const {
          x: Ye,
          y: te
        } = Pe, le = Ye + 140 * (Math.random() - .5), se = te - 30 - 40 * Math.random(), Qe = ye.current.offsetWidth || qe.width, xe = qe.left + (qe.width - Qe) / 2, Re = qe.top + (qe.height - Qe) / 2, Le = ye.current.animate([{
          transform: `translate(${Ye}px, ${te}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${le}px, ${se}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${xe}px, ${Re}px) scale(${qe.width/Qe})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Pe.delayMs,
          fill: "backwards"
        });
        return Le.onfinish = Me, () => {
          Le.cancel()
        }
      }), []), (0, Ee.jsx)("div", {
        ref: ye,
        className: "LuckyCloverFlying",
        children: (0, Ee.jsx)(Ae.c, {
          itemName: je,
          amount: 0
        })
      })
    }
    var Be = Ne(29);
    const Ce = "luckyGearUpgradeView",
      fe = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Ie(ee) {
      var Pe;
      return null !== (Pe = fe[ee.split(" ")[0]]) && void 0 !== Pe ? Pe : "#e07bff"
    }
    class ie {
      constructor(ee, Pe) {
        this.selectedSlot = ee, this.itemAt = Pe, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      qR(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Ne, Me, qe] of ee) this.rings.push({
          id: this.nextId++,
          slot: Ne,
          colour: Ie(qe),
          until: Pe + 1200
        }), Ne !== this.selectedSlot() && this.unseen.set(Ne, {
          from: Me,
          to: qe
        });
        this.Dx()
      }
      tR() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Pe = this.rings.filter((Pe => Pe.until > ee));
        let Ne = Pe.length !== this.rings.length;
        this.rings = Pe;
        for (const [Me, {
            from: qe,
            to: ye
          }] of this.unseen) {
          const ee = this.itemAt(Me);
          (Me === this.selectedSlot() || ee !== ye && ee !== qe) && (this.unseen.delete(Me), Ne = !0)
        }
        Ne && this.Dx()
      }
      Dx() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Be.l.Dx(Ce, this.view)
      }
    }
    var Oe = Ne(1966),
      ce = Ne(66280);

    function ae(ee) {
      let {
        ring: Pe
      } = ee;
      const [Ne, Me] = (0, qe.useState)(null);
      return (0, qe.useLayoutEffect)((() => {
        var ee, Ne;
        Me(null !== (ee = null === (Ne = (0, ce.c)(Pe.slot)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect()) && void 0 !== ee ? ee : null)
      }), [Pe]), Ne ? (0, Ee.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Ne.left,
          top: Ne.top,
          width: Ne.width,
          height: Ne.height,
          "--ringColour": Pe.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function be(ee) {
      let {
        slot: Pe
      } = ee;
      const [Ne, Me] = (0, qe.useState)(null);
      return (0, qe.useLayoutEffect)((() => {
        const ee = new MutationObserver((() => {
          qe()
        }));
        let Ne = null;
        const qe = () => {
          var qe, ye;
          const Ye = null !== (qe = null !== (ye = document.querySelector(".BottomMiddleElements")) && void 0 !== ye ? ye : document.querySelector(".InGameUi")) && void 0 !== qe ? qe : document.body;
          Ye !== Ne && (ee.disconnect(), ee.observe(Ye, {
            childList: !0,
            subtree: !0
          }), Ne = Ye), Me((0, ce.c)(Pe))
        };
        return qe(), () => {
          ee.disconnect()
        }
      }), [Pe]), Ne ? (0, Fe.createPortal)((0, Ee.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Ne) : null
    }

    function eP(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, Oe.k)(Ce, Pe.getView());
      return (0, Ee.jsxs)(Ee.Fragment, {
        children: [Ne.rings.map((ee => (0, Ee.jsx)(ae, {
          ring: ee
        }, ee.id))), Ne.unseenSlots.map((ee => (0, Ee.jsx)(be, {
          slot: ee
        }, ee)))]
      })
    }
    const PP = function(ee, Pe, Ne, Ye) {
      let te, {
        localPlayerId: le
      } = Ye;
      const se = new Ve.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Qe = new Xe({
          itemAt: ee => te.getItemSlot(le, ee),
          selectedSlot: () => te.getSelectedInventorySlotI(le),
          swap: (ee, Pe) => {
            te.swapInventorySlots(ee, Pe)
          }
        }),
        xe = new ie((() => te.getSelectedInventorySlotI(le)), (ee => {
          var Pe;
          return null === (Pe = te.getItemSlot(le, ee)) || void 0 === Pe ? void 0 : Pe.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, ye.c)()
        },
        onCreate: ee => {
          te = ee, se.open(te, (0, qe.createElement)(qe.Fragment, null, (0, qe.createElement)(ge), (0, qe.createElement)(eP, {
            controller: xe
          })))
        },
        onClose: () => {
          se.close()
        },
        tR: () => {
          Qe.tR(), xe.tR()
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          "luckyGearUpgrade" !== ee ? se.qR(ee, Pe) : xe.qR(Pe)
        },
        onPlayerChangeBlock: (ee, Pe, Ne, Me, qe, ye) => {
          "Air" !== ye && Qe.onPlace(ye)
        },
        onPlayerDropItem: (ee, Pe, Ne, Me) => {
          Qe.onDrop(Pe, Me)
        },
        onPlayerAltAction: (ee, Pe, Ne, qe, ye, Ye) => {
          if (!Ye || "Mesh" !== te.getEntityType(Ye)) return;
          const le = te.getEntityName(Ye),
            se = Object.values(Me).find((ee => ee.name === le));
          se && te.openShop(ee, !1, se.shopTab)
        }
      }
    }
  },
  66280: (ee, Pe, Ne) => {
    function Me(ee) {
      return document.querySelector(`.HotBar [data-inven-idx="${ee}"]`)
    }
    Ne.d(Pe, {
      c: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);