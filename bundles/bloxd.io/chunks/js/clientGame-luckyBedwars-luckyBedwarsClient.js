export const id = 24;
export const ids = [24];
export const modules = {
  39947: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => eU,
      g: () => bU,
      j: () => WU,
      m: () => oU
    });
    var tU = FU(36733),
      aU = FU(3919),
      gU = FU(3925),
      pU = FU(10709),
      nU = FU(1789),
      NU = FU(55),
      dU = FU(76),
      AU = FU(1548);

    function oU() {
      var UU;
      return (0, nU.h)(aU.h, (0, aU.B)()), (0, AU.jsx)(AU.Fragment, {
        children: null === (UU = (0, aU.B)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function WU(UU) {
      var uU;
      let {
        show: FU
      } = UU;
      (0, nU.h)(aU.h, (0, aU.B)());
      const dU = null === (uU = (0, aU.B)()) || void 0 === uU ? void 0 : uU.menu;
      return (0, NU.useEffect)((() => {
        var UU;
        FU || (null === dU || void 0 === dU || null === (UU = dU.onClose) || void 0 === UU || UU.call(dU), (0, gU.n)())
      }), [FU, dU]), (0, NU.useEffect)((() => FU ? (0, pU.h)(gU.t, gU.f) : void 0), [FU]), (0, AU.jsx)(tU.e, {
        showing: FU,
        globallyUniqueKey: "clientGameMenu",
        children: null === dU || void 0 === dU ? void 0 : dU.content
      })
    }
    const KU = new Map,
      xU = new Set;

    function LU(UU, uU) {
      uU ? KU.set(UU, uU) : KU.delete(UU);
      for (const FU of xU) FU()
    }

    function eU(UU) {
      let {
        placement: uU = "bottom"
      } = UU;
      const FU = (0, NU.useRef)(null);
      return (0, NU.useLayoutEffect)((() => {
        const UU = FU.current;
        return LU(uU, UU), () => {
          KU.get(uU) === UU && LU(uU, null)
        }
      }), [uU]), (0, AU.jsx)("div", {
        ref: FU,
        id: `clientGameHud-${uU}`,
        style: {
          display: "contents"
        }
      })
    }

    function bU(UU) {
      let {
        children: uU,
        placement: FU = "bottom"
      } = UU;
      const [tU, aU] = (0, NU.useState)((() => {
        var UU;
        return null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null
      }));
      return (0, NU.useEffect)((() => {
        const UU = () => {
          var UU;
          aU(null !== (UU = KU.get(FU)) && void 0 !== UU ? UU : null)
        };
        return xU.add(UU), UU(), () => {
          xU.delete(UU)
        }
      }), [FU]), tU ? (0, dU.createPortal)(uU, tU) : null
    }
  },
  36733: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => gU
    });
    var tU = FU(6046),
      aU = FU(6053);

    function gU(UU) {
      let {
        children: uU,
        showing: FU,
        globallyUniqueKey: gU,
        alwaysMountChildren: pU = !1,
        doGameplayStartStopOnShow: nU = !0,
        keepsMovement: NU = !1
      } = UU;
      return (0, aU.d)(!0, FU, gU, NU), (0, tU.b)(nU, FU), FU || pU ? uU : null
    }
  },
  10709: (UU, uU, FU) => {
    FU.d(uU, {
      d: () => gU,
      h: () => aU
    });
    let tU = null;
    const aU = function(UU) {
        const uU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tU = uU, () => {
          tU === uU && (tU = null)
        }
      },
      gU = () => {
        var UU;
        return null !== (UU = tU) && void 0 !== UU && UU.canCycle() ? tU.cycle : null
      }
  },
  42995: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Uu
    });
    const tU = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var aU = FU(55),
      gU = FU(41375),
      pU = FU(384);
    const nU = ["Basic", "Rare", "Super"];

    function NU(UU, uU) {
      return `${"Basic"===uU?"":`${uU} `}${"Simple"===UU?"":`${UU} `}Lucky Block`
    }
    const dU = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((UU => nU.map((uU => [NU(UU, uU), {
      category: UU,
      rarity: uU
    }])))));
    dU.keys();

    function AU(UU) {
      return dU.get(UU)
    }
    const oU = "Obsidian",
      WU = ["Cobweb"],
      KU = [...["Red", "Blue", "Green", "Yellow"].map((UU => `${(0,pU.U)(UU)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", oU, ...WU];

    function xU(UU) {
      return KU.includes(UU)
    }
    var LU = FU(721);

    function eU(UU, uU) {
      const FU = AU(UU);
      if (FU) {
        const UU = AU(uU);
        if (!UU) return;
        const tU = nU.length - 1 - nU.indexOf(UU.rarity);
        return (UU.category === FU.category ? 0 : 1) * nU.length + tU
      }
      if (!xU(UU)) return;
      if (uU === UU) return 0;
      const tU = UU => xU(UU) && !WU.includes(UU) && UU !== oU;
      return tU(UU) && tU(uU) ? 1 : void 0
    }
    const bU = [...Array.from({
      length: LU.p - LU.m
    }, ((UU, uU) => LU.m + uU)), ...Array.from({
      length: LU.m
    }, ((UU, uU) => uU))];
    class qU {
      constructor(UU) {
        this.inventory = UU, this.pending = new Map
      }
      onPlace(UU) {
        var uU;
        const FU = this.inventory.selectedSlot(),
          tU = this.inventory.itemAt(FU);
        (null === tU || void 0 === tU ? void 0 : tU.name) === UU && (null !== (uU = tU.amount) && void 0 !== uU ? uU : 1) <= 1 && CU(UU) && this.pending.set(FU, UU)
      }
      onDrop(UU, uU) {
        uU < LU.m && null === this.inventory.itemAt(uU) && CU(UU) && this.refill(uU, UU)
      }
      Bo() {
        const UU = [...this.pending];
        this.pending.clear();
        for (const [uU, FU] of UU) null === this.inventory.itemAt(uU) && this.refill(uU, FU)
      }
      refill(UU, uU) {
        const FU = function(UU, uU, FU, tU) {
          let aU, gU = 1 / 0;
          for (const pU of bU) {
            if (pU === uU) continue;
            const nU = tU(pU);
            if (!nU || pU < LU.m && uU !== FU) continue;
            const NU = eU(UU, nU.name);
            void 0 !== NU && NU < gU && (aU = pU, gU = NU)
          }
          return aU
        }(uU, UU, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== FU && this.inventory.swap(UU, FU)
      }
    }

    function CU(UU) {
      return !!AU(UU) || xU(UU)
    }
    var vU = FU(3919),
      iU = FU(76),
      sU = FU(1331),
      GU = FU.n(sU);
    const PU = "Lucky Clover",
      hU = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function EU(UU) {
      return hU[UU][0]
    }

    function yU(UU) {
      return nU.filter((uU => UU >= EU(uU)))
    }
    var cU = FU(371),
      zU = FU(3888),
      JU = FU(22),
      SU = FU(4199),
      ZU = FU(2539),
      jU = FU(39947),
      QU = FU(1712);
    var rU = FU(5079),
      IU = FU(1548);
    const kU = {
      Basic: pU.I.whiteUiText,
      Rare: pU.I.goldUiText,
      Super: pU.I.cyanUiText
    };
    let BU = 1;

    function MU() {
      const UU = (0, zU.i)("currencyAmounts"),
        uU = null === UU || void 0 === UU ? void 0 : UU.Clovers;
      return !uU || uU.hidden ? null : (0, IU.jsx)(jU.g, {
        children: (0, IU.jsx)(XU, {
          amount: uU.amount
        })
      })
    }

    function XU(UU) {
      var uU, FU, tU;
      let {
        amount: gU
      } = UU;
      const {
        openEverythingMenuName: NU
      } = (0, JU.m)(["openEverythingMenuName"]), dU = (0, SU.b)(), [AU, oU] = (0, aU.useState)(gU), [WU, KU] = (0, aU.useState)(null), [xU, LU] = (0, aU.useState)(0), [eU, bU] = (0, aU.useState)([]), qU = (0, aU.useRef)(gU), CU = (0, aU.useRef)(!1), vU = (0, aU.useRef)(null), sU = NU === cU.q.SHOP;
      (0, aU.useEffect)((() => {
        const UU = qU.current;
        if (qU.current = gU, gU <= UU || sU) return void oU(gU);
        const uU = dU || eU.length > 0 || (0, rU.e)() ? 0 : (FU = gU - UU, tU = !CU.current, FU <= 0 || !tU && FU < 40 ? 0 : Math.min(4, Math.ceil(FU / 30)));
        var FU, tU;
        if (CU.current = !0, yU(gU).length > yU(UU).length && LU(BU++), uU > 0) {
          const UU = [];
          for (let FU = 0; FU < uU; FU++) UU.push({
            id: BU++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * FU
          });
          bU((uU => [...uU, ...UU]))
        }
        const aU = uU > 0 ? 600 : 0;
        KU({
          id: BU++,
          delayMs: aU
        });
        const nU = performance.now() + aU;
        let NU = 0;
        const AU = uU => {
          const FU = pU.c.clamp((uU - nU) / 600, 0, 1);
          oU(Math.round(UU + (gU - UU) * FU)), FU < 1 && (NU = requestAnimationFrame(AU))
        };
        return NU = requestAnimationFrame(AU), () => {
          cancelAnimationFrame(NU)
        }
      }), [gU, sU]);
      const hU = function(UU) {
          var uU;
          const FU = null !== (uU = nU.find((uU => UU < EU(uU)))) && void 0 !== uU ? uU : "Super";
          return {
            rarity: FU,
            progress: pU.c.clamp(UU / EU(FU), 0, 1)
          }
        }(AU),
        zU = yU(AU).at(-1);
      return (0, IU.jsxs)(IU.Fragment, {
        children: [(0, IU.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, IU.jsxs)("div", {
            className: GU()("LuckyCloverWallet", {
              Capped: zU && "Basic" !== zU
            }),
            style: zU && {
              "--luckyTierColour": kU[zU]
            },
            children: [(0, IU.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${hU.progress})`
              }
            }), xU > 0 && (0, IU.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(uU=null===WU||void 0===WU?void 0:WU.delayMs)&&void 0!==uU?uU:0}ms`
              }
            }, xU), (0, IU.jsx)("div", {
              ref: vU,
              className: GU()("LuckyCloverWalletIcon", WU && "Bounce"),
              style: {
                animationDelay: `${null!==(tU=null===WU||void 0===WU?void 0:WU.delayMs)&&void 0!==tU?tU:0}ms`
              },
              children: (0, IU.jsx)(ZU.e, {
                itemName: PU,
                amount: 0
              })
            }, null !== (FU = null === WU || void 0 === WU ? void 0 : WU.id) && void 0 !== FU ? FU : 0), (0, IU.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: AU
            }), zU && (0, IU.jsx)(QU.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, iU.createPortal)(eU.map((UU => (0, IU.jsx)(RU, {
          flyer: UU,
          target: vU,
          onDone: () => {
            bU((uU => uU.filter((uU => uU.id !== UU.id))))
          }
        }, UU.id))), document.body)]
      })
    }

    function RU(UU) {
      let {
        flyer: uU,
        target: FU,
        onDone: tU
      } = UU;
      const gU = (0, aU.useRef)(null);
      return (0, aU.useEffect)((() => {
        var UU;
        const aU = null === (UU = FU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (!gU.current || !aU) return void tU();
        const {
          x: pU,
          y: nU
        } = uU, NU = pU + 140 * (Math.random() - .5), dU = nU - 30 - 40 * Math.random(), AU = gU.current.animate([{
          transform: `translate(${pU}px, ${nU}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${NU}px, ${dU}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${aU.left}px, ${aU.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: uU.delayMs,
          fill: "backwards"
        });
        return AU.onfinish = tU, () => {
          AU.cancel()
        }
      }), []), (0, IU.jsx)("div", {
        ref: gU,
        className: "LuckyCloverFlying",
        children: (0, IU.jsx)(ZU.e, {
          itemName: PU,
          amount: 0
        })
      })
    }
    var fU = FU(25);
    const lU = "luckyGearUpgradeView",
      OU = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function TU(UU) {
      var uU;
      return null !== (uU = OU[UU.split(" ")[0]]) && void 0 !== uU ? uU : "#e07bff"
    }
    class HU {
      constructor(UU, uU) {
        this.selectedSlot = UU, this.itemAt = uU, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      ro(UU) {
        let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [FU, tU, aU] of UU) this.rings.push({
          id: this.nextId++,
          slot: FU,
          colour: TU(aU),
          until: uU + 1200
        }), FU !== this.selectedSlot() && this.unseen.set(FU, {
          from: tU,
          to: aU
        });
        this.ao()
      }
      Bo() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const uU = this.rings.filter((uU => uU.until > UU));
        let FU = uU.length !== this.rings.length;
        this.rings = uU;
        for (const [tU, {
            from: aU,
            to: gU
          }] of this.unseen) {
          const UU = this.itemAt(tU);
          (tU === this.selectedSlot() || UU !== gU && UU !== aU) && (this.unseen.delete(tU), FU = !0)
        }
        FU && this.ao()
      }
      ao() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, fU.h.ao(lU, this.view)
      }
    }
    var mU = FU(1789),
      wU = FU(42962);

    function YU(UU) {
      let {
        ring: uU
      } = UU;
      const [FU, tU] = (0, aU.useState)(null);
      return (0, aU.useLayoutEffect)((() => {
        var UU, FU;
        tU(null !== (UU = null === (FU = (0, wU.e)(uU.slot)) || void 0 === FU ? void 0 : FU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
      }), [uU]), FU ? (0, IU.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: FU.left,
          top: FU.top,
          width: FU.width,
          height: FU.height,
          "--ringColour": uU.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function VU(UU) {
      let {
        slot: uU
      } = UU;
      const [FU, tU] = (0, aU.useState)(null);
      return (0, aU.useLayoutEffect)((() => {
        const UU = new MutationObserver((() => {
          aU()
        }));
        let FU = null;
        const aU = () => {
          var aU, gU;
          const pU = null !== (aU = null !== (gU = document.querySelector(".BottomMiddleElements")) && void 0 !== gU ? gU : document.querySelector(".InGameUi")) && void 0 !== aU ? aU : document.body;
          pU !== FU && (UU.disconnect(), UU.observe(pU, {
            childList: !0,
            subtree: !0
          }), FU = pU), tU((0, wU.e)(uU))
        };
        return aU(), () => {
          UU.disconnect()
        }
      }), [uU]), FU ? (0, iU.createPortal)((0, IU.jsx)("div", {
        className: "LuckyGearUnseen"
      }), FU) : null
    }

    function DU(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, mU.h)(lU, uU.getView());
      return (0, IU.jsxs)(IU.Fragment, {
        children: [FU.rings.map((UU => (0, IU.jsx)(YU, {
          ring: UU
        }, UU.id))), FU.unseenSlots.map((UU => (0, IU.jsx)(VU, {
          slot: UU
        }, UU)))]
      })
    }
    const Uu = function(UU, uU, FU, pU) {
      let nU, {
          localPlayerId: NU
        } = pU,
        dU = null;
      const AU = new qU({
          itemAt: UU => nU.getItemSlot(NU, UU),
          selectedSlot: () => nU.getSelectedInventorySlotI(NU),
          swap: (UU, uU) => {
            nU.swapInventorySlots(UU, uU)
          }
        }),
        oU = new HU((() => nU.getSelectedInventorySlotI(NU)), (UU => {
          var uU;
          return null === (uU = nU.getItemSlot(NU, UU)) || void 0 === uU ? void 0 : uU.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, gU.e)()
        },
        onCreate: UU => {
          nU = UU, dU = (0, vU.O)((0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(MU), (0, aU.createElement)(DU, {
            controller: oU
          })))
        },
        onClose: () => {
          var UU;
          null === (UU = dU) || void 0 === UU || UU()
        },
        Bo: () => {
          AU.Bo(), oU.Bo()
        },
        onReceivedMessageFromServer: (UU, uU) => {
          "luckyGearUpgrade" === UU && oU.ro(uU)
        },
        onPlayerChangeBlock: (UU, uU, FU, tU, aU, gU) => {
          "Air" !== gU && AU.onPlace(gU)
        },
        onPlayerDropItem: (UU, uU, FU, tU) => {
          AU.onDrop(uU, tU)
        },
        onPlayerAltAction: (UU, uU, FU, aU, gU, pU) => {
          if (!pU || "Mesh" !== nU.getEntityType(pU)) return;
          const NU = nU.getEntityName(pU),
            dU = Object.values(tU).find((UU => UU.name === NU));
          dU && nU.openShop(UU, !1, dU.shopTab)
        }
      }
    }
  },
  41375: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU
    });
    var tU = FU(384),
      aU = FU(40242),
      gU = FU(5995);
    const pU = ["Leaf Bed", "_Leaf Bed Head", ...tU.Rc.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];

    function nU() {
      let UU;
      return {
        onCreate(uU) {
          UU = uU
        },
        altVetoBlocks: pU,
        onPlayerAttemptAltAction(uU, FU, tU, pU, nU, NU) {
          var dU;
          if ((0, aU.e)(UU.getMetaInfo(nU).rootName) && !UU.isEntityInteractable(NU) && (0, gU.e)(null === (dU = UU.kaU(uU)) || void 0 === dU ? void 0 : dU.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42962: (UU, uU, FU) => {
    function tU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  40242: (UU, uU, FU) => {
    function tU(UU) {
      return UU.includes("Leaf Bed")
    }

    function aU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !tU(UU)
    }

    function gU(UU) {
      return UU.includes(" Strongbed")
    }

    function pU(UU) {
      return tU(UU) || aU(UU) || gU(UU)
    }
    FU.d(uU, {
      e: () => pU,
      i: () => tU,
      k: () => gU,
      l: () => aU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);