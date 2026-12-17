export const id = 25;
export const ids = [25];
export const modules = {
  66938: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => jj
    });
    const nU = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var FU = eU(70),
      OU = eU(66432),
      pU = eU(474);
    const KU = ["Basic", "Rare", "Super"];

    function TU(UU, jU) {
      return `${"Basic"===jU?"":`${jU} `}${"Simple"===UU?"":`${UU} `}Lucky Block`
    }
    const wU = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((UU => KU.map((jU => [TU(UU, jU), {
      category: UU,
      rarity: jU
    }])))));
    wU.keys();

    function qU(UU) {
      return wU.get(UU)
    }
    const uU = "Obsidian",
      AU = ["Cobweb"],
      lU = [...["Red", "Blue", "Green", "Yellow"].map((UU => `${(0,pU.U)(UU)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", uU, ...AU];

    function JU(UU) {
      return lU.includes(UU)
    }
    var WU = eU(783);

    function aU(UU, jU) {
      const eU = qU(UU);
      if (eU) {
        const UU = qU(jU);
        if (!UU) return;
        const nU = KU.length - 1 - KU.indexOf(UU.rarity);
        return (UU.category === eU.category ? 0 : 1) * KU.length + nU
      }
      if (!JU(UU)) return;
      if (jU === UU) return 0;
      const nU = UU => JU(UU) && !AU.includes(UU) && UU !== uU;
      return nU(UU) && nU(jU) ? 1 : void 0
    }
    const zU = [...Array.from({
      length: WU.n - WU.k
    }, ((UU, jU) => WU.k + jU)), ...Array.from({
      length: WU.k
    }, ((UU, jU) => jU))];
    class fU {
      constructor(UU) {
        this.inventory = UU, this.pending = new Map
      }
      onPlace(UU) {
        var jU;
        const eU = this.inventory.selectedSlot(),
          nU = this.inventory.itemAt(eU);
        (null === nU || void 0 === nU ? void 0 : nU.name) === UU && (null !== (jU = nU.amount) && void 0 !== jU ? jU : 1) <= 1 && tU(UU) && this.pending.set(eU, UU)
      }
      onDrop(UU, jU) {
        jU < WU.k && null === this.inventory.itemAt(jU) && tU(UU) && this.refill(jU, UU)
      }
      yu() {
        const UU = [...this.pending];
        this.pending.clear();
        for (const [jU, eU] of UU) null === this.inventory.itemAt(jU) && this.refill(jU, eU)
      }
      refill(UU, jU) {
        const eU = function(UU, jU, eU, nU) {
          let FU, OU = 1 / 0;
          for (const pU of zU) {
            if (pU === jU) continue;
            const KU = nU(pU);
            if (!KU || pU < WU.k && jU !== eU) continue;
            const TU = aU(UU, KU.name);
            void 0 !== TU && TU < OU && (FU = pU, OU = TU)
          }
          return FU
        }(jU, UU, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== eU && this.inventory.swap(UU, eU)
      }
    }

    function tU(UU) {
      return !!qU(UU) || JU(UU)
    }
    var HU = eU(66434),
      DU = eU(91),
      RU = eU(1406),
      LU = eU.n(RU);
    const SU = "Lucky Clover",
      cU = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function NU(UU) {
      return cU[UU][0]
    }

    function XU(UU) {
      return KU.filter((jU => UU >= NU(jU)))
    }
    var oU = eU(460),
      EU = eU(4340),
      BU = eU(1414),
      ZU = eU(1424),
      rU = eU(5438),
      YU = eU(2841),
      IU = eU(42433),
      GU = eU(1899);
    var hU = eU(4880),
      VU = eU(1435);
    const yU = {
      Basic: pU.B.whiteUiText,
      Rare: pU.B.goldUiText,
      Super: pU.B.cyanUiText
    };
    let iU = 1;

    function gU() {
      const UU = (0, EU.h)("currencyAmounts"),
        jU = null === UU || void 0 === UU ? void 0 : UU.Clovers;
      return !jU || jU.hidden ? null : (0, VU.jsx)(IU.g, {
        children: (0, VU.jsx)(QU, {
          amount: jU.amount
        })
      })
    }

    function QU(UU) {
      var jU, eU, nU;
      let {
        amount: OU
      } = UU;
      const TU = (0, BU.i)(),
        wU = (0, rU.e)(),
        [qU, uU] = (0, FU.useState)(OU),
        [AU, lU] = (0, FU.useState)(null),
        [JU, WU] = (0, FU.useState)(0),
        [aU, zU] = (0, FU.useState)([]),
        fU = (0, FU.useRef)(OU),
        tU = (0, FU.useRef)(!1),
        HU = (0, FU.useRef)(null),
        RU = (0, ZU.g)(TU, oU.q.SHOP);
      (0, FU.useEffect)((() => {
        const UU = fU.current;
        if (fU.current = OU, OU <= UU || RU) return void uU(OU);
        const jU = wU || aU.length > 0 || (0, hU.b)() ? 0 : (eU = OU - UU, nU = !tU.current, eU <= 0 || !nU && eU < 40 ? 0 : Math.min(4, Math.ceil(eU / 30)));
        var eU, nU;
        if (tU.current = !0, XU(OU).length > XU(UU).length && WU(iU++), jU > 0) {
          const UU = [];
          for (let eU = 0; eU < jU; eU++) UU.push({
            id: iU++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * eU
          });
          zU((jU => [...jU, ...UU]))
        }
        const FU = jU > 0 ? 600 : 0;
        lU({
          id: iU++,
          delayMs: FU
        });
        const KU = performance.now() + FU;
        let TU = 0;
        const qU = jU => {
          const eU = pU.e.clamp((jU - KU) / 600, 0, 1);
          uU(Math.round(UU + (OU - UU) * eU)), eU < 1 && (TU = requestAnimationFrame(qU))
        };
        return TU = requestAnimationFrame(qU), () => {
          cancelAnimationFrame(TU)
        }
      }), [OU, RU]);
      const cU = function(UU) {
          var jU;
          const eU = null !== (jU = KU.find((jU => UU < NU(jU)))) && void 0 !== jU ? jU : "Super";
          return {
            rarity: eU,
            progress: pU.e.clamp(UU / NU(eU), 0, 1)
          }
        }(qU),
        EU = XU(qU).at(-1);
      return (0, VU.jsxs)(VU.Fragment, {
        children: [(0, VU.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, VU.jsxs)("div", {
            className: LU()("LuckyCloverWallet", {
              Capped: EU && "Basic" !== EU
            }),
            style: EU && {
              "--luckyTierColour": yU[EU]
            },
            children: [(0, VU.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${cU.progress})`
              }
            }), JU > 0 && (0, VU.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(jU=null===AU||void 0===AU?void 0:AU.delayMs)&&void 0!==jU?jU:0}ms`
              }
            }, JU), (0, VU.jsx)("div", {
              ref: HU,
              className: LU()("LuckyCloverWalletIcon", AU && "Bounce"),
              style: {
                animationDelay: `${null!==(nU=null===AU||void 0===AU?void 0:AU.delayMs)&&void 0!==nU?nU:0}ms`
              },
              children: (0, VU.jsx)(YU.c, {
                itemName: SU,
                amount: 0
              })
            }, null !== (eU = null === AU || void 0 === AU ? void 0 : AU.id) && void 0 !== eU ? eU : 0), (0, VU.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: qU
            }), EU && (0, VU.jsx)(GU.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, DU.createPortal)(aU.map((UU => (0, VU.jsx)(CU, {
          flyer: UU,
          target: HU,
          onDone: () => {
            zU((jU => jU.filter((jU => jU.id !== UU.id))))
          }
        }, UU.id))), document.body)]
      })
    }

    function CU(UU) {
      let {
        flyer: jU,
        target: eU,
        onDone: nU
      } = UU;
      const OU = (0, FU.useRef)(null);
      return (0, FU.useEffect)((() => {
        var UU;
        const FU = null === (UU = eU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (!OU.current || !FU) return void nU();
        const {
          x: pU,
          y: KU
        } = jU, TU = pU + 140 * (Math.random() - .5), wU = KU - 30 - 40 * Math.random(), qU = OU.current.offsetWidth || FU.width, uU = FU.left + (FU.width - qU) / 2, AU = FU.top + (FU.height - qU) / 2, lU = OU.current.animate([{
          transform: `translate(${pU}px, ${KU}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${TU}px, ${wU}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${uU}px, ${AU}px) scale(${FU.width/qU})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: jU.delayMs,
          fill: "backwards"
        });
        return lU.onfinish = nU, () => {
          lU.cancel()
        }
      }), []), (0, VU.jsx)("div", {
        ref: OU,
        className: "LuckyCloverFlying",
        children: (0, VU.jsx)(YU.c, {
          itemName: SU,
          amount: 0
        })
      })
    }
    var mU = eU(22);
    const kU = "luckyGearUpgradeView",
      sU = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function bU(UU) {
      var jU;
      return null !== (jU = sU[UU.split(" ")[0]]) && void 0 !== jU ? jU : "#e07bff"
    }
    class MU {
      constructor(UU, jU) {
        this.selectedSlot = UU, this.itemAt = jU, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Gu(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [eU, nU, FU] of UU) this.rings.push({
          id: this.nextId++,
          slot: eU,
          colour: bU(FU),
          until: jU + 1200
        }), eU !== this.selectedSlot() && this.unseen.set(eU, {
          from: nU,
          to: FU
        });
        this.Au()
      }
      yu() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const jU = this.rings.filter((jU => jU.until > UU));
        let eU = jU.length !== this.rings.length;
        this.rings = jU;
        for (const [nU, {
            from: FU,
            to: OU
          }] of this.unseen) {
          const UU = this.itemAt(nU);
          (nU === this.selectedSlot() || UU !== OU && UU !== FU) && (this.unseen.delete(nU), eU = !0)
        }
        eU && this.Au()
      }
      Au() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, mU.m.Au(kU, this.view)
      }
    }
    var xU = eU(1970),
      vU = eU(66846);

    function PU(UU) {
      let {
        ring: jU
      } = UU;
      const [eU, nU] = (0, FU.useState)(null);
      return (0, FU.useLayoutEffect)((() => {
        var UU, eU;
        nU(null !== (UU = null === (eU = (0, vU.c)(jU.slot)) || void 0 === eU ? void 0 : eU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
      }), [jU]), eU ? (0, VU.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: eU.left,
          top: eU.top,
          width: eU.width,
          height: eU.height,
          "--ringColour": jU.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function dU(UU) {
      let {
        slot: jU
      } = UU;
      const [eU, nU] = (0, FU.useState)(null);
      return (0, FU.useLayoutEffect)((() => {
        const UU = new MutationObserver((() => {
          FU()
        }));
        let eU = null;
        const FU = () => {
          var FU, OU;
          const pU = null !== (FU = null !== (OU = document.querySelector(".BottomMiddleElements")) && void 0 !== OU ? OU : document.querySelector(".InGameUi")) && void 0 !== FU ? FU : document.body;
          pU !== eU && (UU.disconnect(), UU.observe(pU, {
            childList: !0,
            subtree: !0
          }), eU = pU), nU((0, vU.c)(jU))
        };
        return FU(), () => {
          UU.disconnect()
        }
      }), [jU]), eU ? (0, DU.createPortal)((0, VU.jsx)("div", {
        className: "LuckyGearUnseen"
      }), eU) : null
    }

    function Uj(UU) {
      let {
        controller: jU
      } = UU;
      const eU = (0, xU.i)(kU, jU.getView());
      return (0, VU.jsxs)(VU.Fragment, {
        children: [eU.rings.map((UU => (0, VU.jsx)(PU, {
          ring: UU
        }, UU.id))), eU.unseenSlots.map((UU => (0, VU.jsx)(dU, {
          slot: UU
        }, UU)))]
      })
    }
    const jj = function(UU, jU, eU, pU) {
      let KU, {
        localPlayerId: TU
      } = pU;
      const wU = new HU.d({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        qU = new fU({
          itemAt: UU => KU.getItemSlot(TU, UU),
          selectedSlot: () => KU.getSelectedInventorySlotI(TU),
          swap: (UU, jU) => {
            KU.swapInventorySlots(UU, jU)
          }
        }),
        uU = new MU((() => KU.getSelectedInventorySlotI(TU)), (UU => {
          var jU;
          return null === (jU = KU.getItemSlot(TU, UU)) || void 0 === jU ? void 0 : jU.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, OU.d)()
        },
        onCreate: UU => {
          KU = UU, wU.open(KU, (0, FU.createElement)(FU.Fragment, null, (0, FU.createElement)(gU), (0, FU.createElement)(Uj, {
            controller: uU
          })))
        },
        onClose: () => {
          wU.close()
        },
        yu: () => {
          qU.yu(), uU.yu()
        },
        onReceivedMessageFromServer: (UU, jU) => {
          "luckyGearUpgrade" !== UU ? wU.Gu(UU, jU) : uU.Gu(jU)
        },
        onPlayerChangeBlock: (UU, jU, eU, nU, FU, OU) => {
          "Air" !== OU && qU.onPlace(OU)
        },
        onPlayerDropItem: (UU, jU, eU, nU) => {
          qU.onDrop(jU, nU)
        },
        onPlayerAltAction: (UU, jU, eU, FU, OU, pU) => {
          if (!pU || "Mesh" !== KU.getEntityType(pU)) return;
          const TU = KU.getEntityName(pU),
            wU = Object.values(nU).find((UU => UU.name === TU));
          wU && KU.openShop(UU, !1, wU.shopTab)
        }
      }
    }
  },
  66846: (UU, jU, eU) => {
    function nU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    eU.d(jU, {
      c: () => nU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);