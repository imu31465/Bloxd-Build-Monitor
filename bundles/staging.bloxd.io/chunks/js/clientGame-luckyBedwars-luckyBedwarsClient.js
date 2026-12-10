export const id = 24;
export const ids = [24];
export const modules = {
  40798: (NN, nN, eN) => {
    eN.d(nN, {
      c: () => TN,
      g: () => RN,
      h: () => LN,
      k: () => YN,
      m: () => dN,
      q: () => XN,
      u: () => hN
    });
    var tN = eN(37406),
      ON = eN(4036),
      VN = eN(4044),
      uN = eN(11504),
      KN = eN(1791),
      HN = eN(40279),
      FN = eN(77),
      fN = eN(99),
      rN = eN(1521);

    function dN() {
      var NN;
      return (0, KN.f)(ON.d, (0, ON.z)()), (0, rN.jsx)(rN.Fragment, {
        children: null === (NN = (0, ON.z)()) || void 0 === NN ? void 0 : NN.content
      })
    }

    function LN(NN) {
      var nN;
      let {
        show: eN
      } = NN;
      (0, KN.f)(ON.d, (0, ON.z)());
      const HN = null === (nN = (0, ON.z)()) || void 0 === nN ? void 0 : nN.menu;
      return (0, FN.useEffect)((() => {
        var NN;
        eN || (null === HN || void 0 === HN || null === (NN = HN.onClose) || void 0 === NN || NN.call(HN), (0, VN.u)())
      }), [eN, HN]), (0, FN.useEffect)((() => eN ? (0, uN.e)(VN.F, VN.i) : void 0), [eN]), (0, rN.jsx)(tN.e, {
        showing: eN,
        globallyUniqueKey: "clientGameMenu",
        children: null === HN || void 0 === HN ? void 0 : HN.content
      })
    }
    const BN = new Map;

    function jN(NN) {
      let nN = BN.get(NN);
      return nN || (nN = new HN.e, BN.set(NN, nN)), nN
    }

    function TN(NN) {
      let {
        placement: nN = "bottom"
      } = NN;
      const eN = (0, FN.useRef)(null);
      return (0, FN.useLayoutEffect)((() => jN(nN).claim(eN.current)), [nN]), (0, rN.jsx)("div", {
        ref: eN,
        id: `clientGameHud-${nN}`,
        style: {
          display: "contents"
        }
      })
    }

    function hN(NN) {
      return (0, HN.g)(jN(NN))
    }

    function RN(NN) {
      let {
        children: nN,
        placement: eN = "bottom"
      } = NN;
      const tN = hN(eN);
      return tN ? (0, fN.createPortal)(nN, tN) : null
    }
    const XN = new HN.e;

    function YN() {
      const NN = (0, HN.g)(XN);
      return (0, rN.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === NN ? void 0 : {
          "--top-hud-floor": `${NN}px`
        },
        children: (0, rN.jsx)(TN, {
          placement: "topCentre"
        })
      })
    }
  },
  37406: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => VN
    });
    var tN = eN(6491),
      ON = eN(6499);

    function VN(NN) {
      let {
        children: nN,
        showing: eN,
        globallyUniqueKey: VN,
        alwaysMountChildren: uN = !1,
        doGameplayStartStopOnShow: KN = !0,
        keepsMovement: HN = !1
      } = NN;
      return (0, ON.e)(!0, eN, VN, HN), (0, tN.e)(KN, eN), eN || uN ? nN : null
    }
  },
  11504: (NN, nN, eN) => {
    eN.d(nN, {
      d: () => VN,
      e: () => ON
    });
    let tN = null;
    const ON = function(NN) {
        const nN = {
          cycle: NN,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tN = nN, () => {
          tN === nN && (tN = null)
        }
      },
      VN = () => {
        var NN;
        return null !== (NN = tN) && void 0 !== NN && NN.canCycle() ? tN.cycle : null
      }
  },
  43951: (NN, nN, eN) => {
    eN.r(nN), eN.d(nN, {
      default: () => Nn
    });
    const tN = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var ON = eN(77),
      VN = eN(42240),
      uN = eN(448);
    const KN = ["Basic", "Rare", "Super"];

    function HN(NN, nN) {
      return `${"Basic"===nN?"":`${nN} `}${"Simple"===NN?"":`${NN} `}Lucky Block`
    }
    const FN = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((NN => KN.map((nN => [HN(NN, nN), {
      category: NN,
      rarity: nN
    }])))));
    FN.keys();

    function fN(NN) {
      return FN.get(NN)
    }
    const rN = "Obsidian",
      dN = ["Cobweb"],
      LN = [...["Red", "Blue", "Green", "Yellow"].map((NN => `${(0,uN.bb)(NN)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", rN, ...dN];

    function BN(NN) {
      return LN.includes(NN)
    }
    var jN = eN(742);

    function TN(NN, nN) {
      const eN = fN(NN);
      if (eN) {
        const NN = fN(nN);
        if (!NN) return;
        const tN = KN.length - 1 - KN.indexOf(NN.rarity);
        return (NN.category === eN.category ? 0 : 1) * KN.length + tN
      }
      if (!BN(NN)) return;
      if (nN === NN) return 0;
      const tN = NN => BN(NN) && !dN.includes(NN) && NN !== rN;
      return tN(NN) && tN(nN) ? 1 : void 0
    }
    const hN = [...Array.from({
      length: jN.i - jN.h
    }, ((NN, nN) => jN.h + nN)), ...Array.from({
      length: jN.h
    }, ((NN, nN) => nN))];
    class RN {
      constructor(NN) {
        this.inventory = NN, this.pending = new Map
      }
      onPlace(NN) {
        var nN;
        const eN = this.inventory.selectedSlot(),
          tN = this.inventory.itemAt(eN);
        (null === tN || void 0 === tN ? void 0 : tN.name) === NN && (null !== (nN = tN.amount) && void 0 !== nN ? nN : 1) <= 1 && XN(NN) && this.pending.set(eN, NN)
      }
      onDrop(NN, nN) {
        nN < jN.h && null === this.inventory.itemAt(nN) && XN(NN) && this.refill(nN, NN)
      }
      kr() {
        const NN = [...this.pending];
        this.pending.clear();
        for (const [nN, eN] of NN) null === this.inventory.itemAt(nN) && this.refill(nN, eN)
      }
      refill(NN, nN) {
        const eN = function(NN, nN, eN, tN) {
          let ON, VN = 1 / 0;
          for (const uN of hN) {
            if (uN === nN) continue;
            const KN = tN(uN);
            if (!KN || uN < jN.h && nN !== eN) continue;
            const HN = TN(NN, KN.name);
            void 0 !== HN && HN < VN && (ON = uN, VN = HN)
          }
          return ON
        }(nN, NN, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== eN && this.inventory.swap(NN, eN)
      }
    }

    function XN(NN) {
      return !!fN(NN) || BN(NN)
    }
    var YN = eN(4036),
      gN = eN(99),
      JN = eN(1354),
      iN = eN.n(JN);
    const wN = "Lucky Clover",
      ZN = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function bN(NN) {
      return ZN[NN][0]
    }

    function GN(NN) {
      return KN.filter((nN => NN >= bN(nN)))
    }
    var sN = eN(435),
      cN = eN(4004),
      oN = eN(21),
      yN = eN(4917),
      CN = eN(2573),
      MN = eN(40798),
      DN = eN(1709);
    var pN = eN(4658),
      vN = eN(1521);
    const IN = {
      Basic: uN.S.whiteUiText,
      Rare: uN.S.goldUiText,
      Super: uN.S.cyanUiText
    };
    let SN = 1;

    function kN() {
      const NN = (0, cN.k)("currencyAmounts"),
        nN = null === NN || void 0 === NN ? void 0 : NN.Clovers;
      return !nN || nN.hidden ? null : (0, vN.jsx)(MN.g, {
        children: (0, vN.jsx)(UN, {
          amount: nN.amount
        })
      })
    }

    function UN(NN) {
      var nN, eN, tN;
      let {
        amount: VN
      } = NN;
      const {
        openEverythingMenuName: HN
      } = (0, oN.s)(["openEverythingMenuName"]), FN = (0, yN.e)(), [fN, rN] = (0, ON.useState)(VN), [dN, LN] = (0, ON.useState)(null), [BN, jN] = (0, ON.useState)(0), [TN, hN] = (0, ON.useState)([]), RN = (0, ON.useRef)(VN), XN = (0, ON.useRef)(!1), YN = (0, ON.useRef)(null), JN = HN === sN.o.SHOP;
      (0, ON.useEffect)((() => {
        const NN = RN.current;
        if (RN.current = VN, VN <= NN || JN) return void rN(VN);
        const nN = FN || TN.length > 0 || (0, pN.b)() ? 0 : (eN = VN - NN, tN = !XN.current, eN <= 0 || !tN && eN < 40 ? 0 : Math.min(4, Math.ceil(eN / 30)));
        var eN, tN;
        if (XN.current = !0, GN(VN).length > GN(NN).length && jN(SN++), nN > 0) {
          const NN = [];
          for (let eN = 0; eN < nN; eN++) NN.push({
            id: SN++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * eN
          });
          hN((nN => [...nN, ...NN]))
        }
        const ON = nN > 0 ? 600 : 0;
        LN({
          id: SN++,
          delayMs: ON
        });
        const KN = performance.now() + ON;
        let HN = 0;
        const fN = nN => {
          const eN = uN.d.clamp((nN - KN) / 600, 0, 1);
          rN(Math.round(NN + (VN - NN) * eN)), eN < 1 && (HN = requestAnimationFrame(fN))
        };
        return HN = requestAnimationFrame(fN), () => {
          cancelAnimationFrame(HN)
        }
      }), [VN, JN]);
      const ZN = function(NN) {
          var nN;
          const eN = null !== (nN = KN.find((nN => NN < bN(nN)))) && void 0 !== nN ? nN : "Super";
          return {
            rarity: eN,
            progress: uN.d.clamp(NN / bN(eN), 0, 1)
          }
        }(fN),
        cN = GN(fN).at(-1);
      return (0, vN.jsxs)(vN.Fragment, {
        children: [(0, vN.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, vN.jsxs)("div", {
            className: iN()("LuckyCloverWallet", {
              Capped: cN && "Basic" !== cN
            }),
            style: cN && {
              "--luckyTierColour": IN[cN]
            },
            children: [(0, vN.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ZN.progress})`
              }
            }), BN > 0 && (0, vN.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(nN=null===dN||void 0===dN?void 0:dN.delayMs)&&void 0!==nN?nN:0}ms`
              }
            }, BN), (0, vN.jsx)("div", {
              ref: YN,
              className: iN()("LuckyCloverWalletIcon", dN && "Bounce"),
              style: {
                animationDelay: `${null!==(tN=null===dN||void 0===dN?void 0:dN.delayMs)&&void 0!==tN?tN:0}ms`
              },
              children: (0, vN.jsx)(CN.e, {
                itemName: wN,
                amount: 0
              })
            }, null !== (eN = null === dN || void 0 === dN ? void 0 : dN.id) && void 0 !== eN ? eN : 0), (0, vN.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: fN
            }), cN && (0, vN.jsx)(DN.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, gN.createPortal)(TN.map((NN => (0, vN.jsx)(QN, {
          flyer: NN,
          target: YN,
          onDone: () => {
            hN((nN => nN.filter((nN => nN.id !== NN.id))))
          }
        }, NN.id))), document.body)]
      })
    }

    function QN(NN) {
      let {
        flyer: nN,
        target: eN,
        onDone: tN
      } = NN;
      const VN = (0, ON.useRef)(null);
      return (0, ON.useEffect)((() => {
        var NN;
        const ON = null === (NN = eN.current) || void 0 === NN ? void 0 : NN.getBoundingClientRect();
        if (!VN.current || !ON) return void tN();
        const {
          x: uN,
          y: KN
        } = nN, HN = uN + 140 * (Math.random() - .5), FN = KN - 30 - 40 * Math.random(), fN = VN.current.animate([{
          transform: `translate(${uN}px, ${KN}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${HN}px, ${FN}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${ON.left}px, ${ON.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: nN.delayMs,
          fill: "backwards"
        });
        return fN.onfinish = tN, () => {
          fN.cancel()
        }
      }), []), (0, vN.jsx)("div", {
        ref: VN,
        className: "LuckyCloverFlying",
        children: (0, vN.jsx)(CN.e, {
          itemName: wN,
          amount: 0
        })
      })
    }
    var lN = eN(27);
    const xN = "luckyGearUpgradeView",
      aN = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function PN(NN) {
      var nN;
      return null !== (nN = aN[NN.split(" ")[0]]) && void 0 !== nN ? nN : "#e07bff"
    }
    class EN {
      constructor(NN, nN) {
        this.selectedSlot = NN, this.itemAt = nN, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      vr(NN) {
        let nN = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [eN, tN, ON] of NN) this.rings.push({
          id: this.nextId++,
          slot: eN,
          colour: PN(ON),
          until: nN + 1200
        }), eN !== this.selectedSlot() && this.unseen.set(eN, {
          from: tN,
          to: ON
        });
        this.dr()
      }
      kr() {
        let NN = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const nN = this.rings.filter((nN => nN.until > NN));
        let eN = nN.length !== this.rings.length;
        this.rings = nN;
        for (const [tN, {
            from: ON,
            to: VN
          }] of this.unseen) {
          const NN = this.itemAt(tN);
          (tN === this.selectedSlot() || NN !== VN && NN !== ON) && (this.unseen.delete(tN), eN = !0)
        }
        eN && this.dr()
      }
      dr() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, lN.k.dr(xN, this.view)
      }
    }
    var mN = eN(1791),
      WN = eN(43903);

    function zN(NN) {
      let {
        ring: nN
      } = NN;
      const [eN, tN] = (0, ON.useState)(null);
      return (0, ON.useLayoutEffect)((() => {
        var NN, eN;
        tN(null !== (NN = null === (eN = (0, WN.e)(nN.slot)) || void 0 === eN ? void 0 : eN.getBoundingClientRect()) && void 0 !== NN ? NN : null)
      }), [nN]), eN ? (0, vN.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: eN.left,
          top: eN.top,
          width: eN.width,
          height: eN.height,
          "--ringColour": nN.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function qN(NN) {
      let {
        slot: nN
      } = NN;
      const [eN, tN] = (0, ON.useState)(null);
      return (0, ON.useLayoutEffect)((() => {
        const NN = new MutationObserver((() => {
          ON()
        }));
        let eN = null;
        const ON = () => {
          var ON, VN;
          const uN = null !== (ON = null !== (VN = document.querySelector(".BottomMiddleElements")) && void 0 !== VN ? VN : document.querySelector(".InGameUi")) && void 0 !== ON ? ON : document.body;
          uN !== eN && (NN.disconnect(), NN.observe(uN, {
            childList: !0,
            subtree: !0
          }), eN = uN), tN((0, WN.e)(nN))
        };
        return ON(), () => {
          NN.disconnect()
        }
      }), [nN]), eN ? (0, gN.createPortal)((0, vN.jsx)("div", {
        className: "LuckyGearUnseen"
      }), eN) : null
    }

    function AN(NN) {
      let {
        controller: nN
      } = NN;
      const eN = (0, mN.f)(xN, nN.getView());
      return (0, vN.jsxs)(vN.Fragment, {
        children: [eN.rings.map((NN => (0, vN.jsx)(zN, {
          ring: NN
        }, NN.id))), eN.unseenSlots.map((NN => (0, vN.jsx)(qN, {
          slot: NN
        }, NN)))]
      })
    }
    const Nn = function(NN, nN, eN, uN) {
      let KN, {
          localPlayerId: HN
        } = uN,
        FN = null;
      const fN = new RN({
          itemAt: NN => KN.getItemSlot(HN, NN),
          selectedSlot: () => KN.getSelectedInventorySlotI(HN),
          swap: (NN, nN) => {
            KN.swapInventorySlots(NN, nN)
          }
        }),
        rN = new EN((() => KN.getSelectedInventorySlotI(HN)), (NN => {
          var nN;
          return null === (nN = KN.getItemSlot(HN, NN)) || void 0 === nN ? void 0 : nN.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, VN.e)()
        },
        onCreate: NN => {
          KN = NN, FN = (0, YN.R)((0, ON.createElement)(ON.Fragment, null, (0, ON.createElement)(kN), (0, ON.createElement)(AN, {
            controller: rN
          })))
        },
        onClose: () => {
          var NN;
          null === (NN = FN) || void 0 === NN || NN()
        },
        kr: () => {
          fN.kr(), rN.kr()
        },
        onReceivedMessageFromServer: (NN, nN) => {
          "luckyGearUpgrade" === NN && rN.vr(nN)
        },
        onPlayerChangeBlock: (NN, nN, eN, tN, ON, VN) => {
          "Air" !== VN && fN.onPlace(VN)
        },
        onPlayerDropItem: (NN, nN, eN, tN) => {
          fN.onDrop(nN, tN)
        },
        onPlayerAltAction: (NN, nN, eN, ON, VN, uN) => {
          if (!uN || "Mesh" !== KN.getEntityType(uN)) return;
          const HN = KN.getEntityName(uN),
            FN = Object.values(tN).find((NN => NN.name === HN));
          FN && KN.openShop(NN, !1, FN.shopTab)
        }
      }
    }
  },
  42240: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => KN
    });
    var tN = eN(448),
      ON = eN(41098),
      VN = eN(6433);
    const uN = ["Leaf Bed", "_Leaf Bed Head", ...tN.qd.flatMap((NN => [`${NN} Bed`, `_${NN} Bed Head`, `${NN} Strongbed`, `_${NN} Strongbed Head`]))];

    function KN() {
      let NN;
      return {
        onCreate(nN) {
          NN = nN
        },
        altVetoBlocks: uN,
        onPlayerAttemptAltAction(nN, eN, tN, uN, KN, HN) {
          var FN;
          if ((0, ON.b)(NN.getMetaInfo(KN).rootName) && !NN.isEntityInteractable(HN) && (0, VN.g)(null === (FN = NN.TVN(nN)) || void 0 === FN ? void 0 : FN.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43903: (NN, nN, eN) => {
    function tN(NN) {
      return document.querySelector(`.HotBar [data-inven-idx="${NN}"]`)
    }
    eN.d(nN, {
      e: () => tN
    })
  },
  40279: (NN, nN, eN) => {
    eN.d(nN, {
      e: () => ON,
      g: () => VN
    });
    var tN = eN(77);
    class ON {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(NN) {
        if (NN !== this.value) {
          this.value = NN;
          for (const NN of this.listeners) NN()
        }
      }
      claim(NN) {
        return this.set(NN), () => {
          this.value === NN && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(NN) {
        return this.listeners.add(NN), () => {
          this.listeners.delete(NN)
        }
      }
    }

    function VN(NN) {
      const [nN, eN] = (0, tN.useState)((() => NN.get()));
      return (0, tN.useEffect)((() => (eN(NN.get()), NN.subscribe((() => {
        eN(NN.get())
      })))), [NN]), nN
    }
  },
  41098: (NN, nN, eN) => {
    function tN(NN) {
      return NN.includes("Leaf Bed")
    }

    function ON(NN) {
      return / Bed(?: Head)?(?:\||$)/.test(NN) && !tN(NN)
    }

    function VN(NN) {
      return NN.includes(" Strongbed")
    }

    function uN(NN) {
      return tN(NN) || ON(NN) || VN(NN)
    }
    eN.d(nN, {
      b: () => uN,
      c: () => tN,
      e: () => VN,
      i: () => ON
    })
  }
};
Object.freeze(modules);
for (const NN in modules) Object.freeze(modules[NN]);