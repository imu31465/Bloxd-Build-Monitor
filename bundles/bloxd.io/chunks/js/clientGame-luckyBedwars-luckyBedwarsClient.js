export const id = 24;
export const ids = [24];
export const modules = {
  39550: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => CU,
      d: () => wU,
      h: () => hU,
      i: () => TU
    });
    var qU = yU(36417),
      RU = yU(3796),
      DU = yU(3799),
      VU = yU(10471),
      kU = yU(1793),
      MU = yU(68),
      ZU = yU(76),
      nU = yU(1548);

    function TU() {
      var UU;
      return (0, kU.l)(RU.f, (0, RU.D)()), (0, nU.jsx)(nU.Fragment, {
        children: null === (UU = (0, RU.D)()) || void 0 === UU ? void 0 : UU.content
      })
    }

    function hU(UU) {
      var oU;
      let {
        show: yU
      } = UU;
      (0, kU.l)(RU.f, (0, RU.D)());
      const ZU = null === (oU = (0, RU.D)()) || void 0 === oU ? void 0 : oU.menu;
      return (0, MU.useEffect)((() => {
        var UU;
        yU || (null === ZU || void 0 === ZU || null === (UU = ZU.onClose) || void 0 === UU || UU.call(ZU), (0, DU.s)())
      }), [yU, ZU]), (0, MU.useEffect)((() => yU ? (0, VU.f)(DU.C, DU.f) : void 0), [yU]), (0, nU.jsx)(qU.b, {
        showing: yU,
        globallyUniqueKey: "clientGameMenu",
        children: null === ZU || void 0 === ZU ? void 0 : ZU.content
      })
    }
    const PU = new Map,
      pU = new Set;

    function mU(UU, oU) {
      oU ? PU.set(UU, oU) : PU.delete(UU);
      for (const yU of pU) yU()
    }

    function CU(UU) {
      let {
        placement: oU = "bottom"
      } = UU;
      const yU = (0, MU.useRef)(null);
      return (0, MU.useLayoutEffect)((() => {
        const UU = yU.current;
        return mU(oU, UU), () => {
          PU.get(oU) === UU && mU(oU, null)
        }
      }), [oU]), (0, nU.jsx)("div", {
        ref: yU,
        id: `clientGameHud-${oU}`,
        style: {
          display: "contents"
        }
      })
    }

    function wU(UU) {
      let {
        children: oU,
        placement: yU = "bottom"
      } = UU;
      const [qU, RU] = (0, MU.useState)((() => {
        var UU;
        return null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null
      }));
      return (0, MU.useEffect)((() => {
        const UU = () => {
          var UU;
          RU(null !== (UU = PU.get(yU)) && void 0 !== UU ? UU : null)
        };
        return pU.add(UU), UU(), () => {
          pU.delete(UU)
        }
      }), [yU]), qU ? (0, ZU.createPortal)(oU, qU) : null
    }
  },
  36417: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU
    });
    var qU = yU(5905),
      RU = yU(5910);

    function DU(UU) {
      let {
        children: oU,
        showing: yU,
        globallyUniqueKey: DU,
        alwaysMountChildren: VU = !1,
        doGameplayStartStopOnShow: kU = !0,
        keepsMovement: MU = !1
      } = UU;
      return (0, RU.e)(!0, yU, DU, MU), (0, qU.e)(kU, yU), yU || VU ? oU : null
    }
  },
  10471: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => DU,
      f: () => RU
    });
    let qU = null;
    const RU = function(UU) {
        const oU = {
          cycle: UU,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return qU = oU, () => {
          qU === oU && (qU = null)
        }
      },
      DU = () => {
        var UU;
        return null !== (UU = qU) && void 0 !== UU && UU.canCycle() ? qU.cycle : null
      }
  },
  42598: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => Uo
    });
    const qU = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var RU = yU(68),
      DU = yU(40975),
      VU = yU(411);
    const kU = ["Basic", "Rare", "Super"];

    function MU(UU, oU) {
      return `${"Basic"===oU?"":`${oU} `}${"Simple"===UU?"":`${UU} `}Lucky Block`
    }
    const ZU = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((UU => kU.map((oU => [MU(UU, oU), {
      category: UU,
      rarity: oU
    }])))));
    ZU.keys();

    function nU(UU) {
      return ZU.get(UU)
    }
    const TU = "Obsidian",
      hU = ["Cobweb"],
      PU = [...["Red", "Blue", "Green", "Yellow"].map((UU => `${(0,VU.kb)(UU)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", TU, ...hU];

    function pU(UU) {
      return PU.includes(UU)
    }
    var mU = yU(734);

    function CU(UU, oU) {
      const yU = nU(UU);
      if (yU) {
        const UU = nU(oU);
        if (!UU) return;
        const qU = kU.length - 1 - kU.indexOf(UU.rarity);
        return (UU.category === yU.category ? 0 : 1) * kU.length + qU
      }
      if (!pU(UU)) return;
      if (oU === UU) return 0;
      const qU = UU => pU(UU) && !hU.includes(UU) && UU !== TU;
      return qU(UU) && qU(oU) ? 1 : void 0
    }
    const wU = [...Array.from({
      length: mU.t - mU.p
    }, ((UU, oU) => mU.p + oU)), ...Array.from({
      length: mU.p
    }, ((UU, oU) => oU))];
    class KU {
      constructor(UU) {
        this.inventory = UU, this.pending = new Map
      }
      onPlace(UU) {
        var oU;
        const yU = this.inventory.selectedSlot(),
          qU = this.inventory.itemAt(yU);
        (null === qU || void 0 === qU ? void 0 : qU.name) === UU && (null !== (oU = qU.amount) && void 0 !== oU ? oU : 1) <= 1 && FU(UU) && this.pending.set(yU, UU)
      }
      onDrop(UU, oU) {
        oU < mU.p && null === this.inventory.itemAt(oU) && FU(UU) && this.refill(oU, UU)
      }
      NT() {
        const UU = [...this.pending];
        this.pending.clear();
        for (const [oU, yU] of UU) null === this.inventory.itemAt(oU) && this.refill(oU, yU)
      }
      refill(UU, oU) {
        const yU = function(UU, oU, yU, qU) {
          let RU, DU = 1 / 0;
          for (const VU of wU) {
            if (VU === oU) continue;
            const kU = qU(VU);
            if (!kU || VU < mU.p && oU !== yU) continue;
            const MU = CU(UU, kU.name);
            void 0 !== MU && MU < DU && (RU = VU, DU = MU)
          }
          return RU
        }(oU, UU, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== yU && this.inventory.swap(UU, yU)
      }
    }

    function FU(UU) {
      return !!nU(UU) || pU(UU)
    }
    var eU = yU(3796),
      lU = yU(76),
      sU = yU(1350),
      rU = yU.n(sU);
    const aU = "Lucky Clover",
      OU = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function JU(UU) {
      return OU[UU][0]
    }

    function GU(UU) {
      return kU.filter((oU => UU >= JU(oU)))
    }
    var YU = yU(390),
      QU = yU(3761),
      AU = yU(21),
      HU = yU(4084),
      bU = yU(2325),
      xU = yU(39550),
      NU = yU(1721);
    var zU = yU(4935),
      vU = yU(1548);
    const tU = {
      Basic: VU.O.whiteUiText,
      Rare: VU.O.goldUiText,
      Super: VU.O.cyanUiText
    };
    let gU = 1;

    function LU() {
      const UU = (0, QU.g)("currencyAmounts"),
        oU = null === UU || void 0 === UU ? void 0 : UU.Clovers;
      return !oU || oU.hidden ? null : (0, vU.jsx)(xU.d, {
        children: (0, vU.jsx)(IU, {
          amount: oU.amount
        })
      })
    }

    function IU(UU) {
      var oU, yU, qU;
      let {
        amount: DU
      } = UU;
      const {
        openEverythingMenuName: MU
      } = (0, AU.q)(["openEverythingMenuName"]), ZU = (0, HU.b)(), [nU, TU] = (0, RU.useState)(DU), [hU, PU] = (0, RU.useState)(null), [pU, mU] = (0, RU.useState)(0), [CU, wU] = (0, RU.useState)([]), KU = (0, RU.useRef)(DU), FU = (0, RU.useRef)(!1), eU = (0, RU.useRef)(null), sU = MU === YU.p.SHOP;
      (0, RU.useEffect)((() => {
        const UU = KU.current;
        if (KU.current = DU, DU <= UU || sU) return void TU(DU);
        const oU = ZU || CU.length > 0 || (0, zU.d)() ? 0 : (yU = DU - UU, qU = !FU.current, yU <= 0 || !qU && yU < 40 ? 0 : Math.min(4, Math.ceil(yU / 30)));
        var yU, qU;
        if (FU.current = !0, GU(DU).length > GU(UU).length && mU(gU++), oU > 0) {
          const UU = [];
          for (let yU = 0; yU < oU; yU++) UU.push({
            id: gU++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * yU
          });
          wU((oU => [...oU, ...UU]))
        }
        const RU = oU > 0 ? 600 : 0;
        PU({
          id: gU++,
          delayMs: RU
        });
        const kU = performance.now() + RU;
        let MU = 0;
        const nU = oU => {
          const yU = VU.d.clamp((oU - kU) / 600, 0, 1);
          TU(Math.round(UU + (DU - UU) * yU)), yU < 1 && (MU = requestAnimationFrame(nU))
        };
        return MU = requestAnimationFrame(nU), () => {
          cancelAnimationFrame(MU)
        }
      }), [DU, sU]);
      const OU = function(UU) {
          var oU;
          const yU = null !== (oU = kU.find((oU => UU < JU(oU)))) && void 0 !== oU ? oU : "Super";
          return {
            rarity: yU,
            progress: VU.d.clamp(UU / JU(yU), 0, 1)
          }
        }(nU),
        QU = GU(nU).at(-1);
      return (0, vU.jsxs)(vU.Fragment, {
        children: [(0, vU.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, vU.jsxs)("div", {
            className: rU()("LuckyCloverWallet", {
              Capped: QU && "Basic" !== QU
            }),
            style: QU && {
              "--luckyTierColour": tU[QU]
            },
            children: [(0, vU.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${OU.progress})`
              }
            }), pU > 0 && (0, vU.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(oU=null===hU||void 0===hU?void 0:hU.delayMs)&&void 0!==oU?oU:0}ms`
              }
            }, pU), (0, vU.jsx)("div", {
              ref: eU,
              className: rU()("LuckyCloverWalletIcon", hU && "Bounce"),
              style: {
                animationDelay: `${null!==(qU=null===hU||void 0===hU?void 0:hU.delayMs)&&void 0!==qU?qU:0}ms`
              },
              children: (0, vU.jsx)(bU.d, {
                itemName: aU,
                amount: 0
              })
            }, null !== (yU = null === hU || void 0 === hU ? void 0 : hU.id) && void 0 !== yU ? yU : 0), (0, vU.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: nU
            }), QU && (0, vU.jsx)(NU.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, lU.createPortal)(CU.map((UU => (0, vU.jsx)(BU, {
          flyer: UU,
          target: eU,
          onDone: () => {
            wU((oU => oU.filter((oU => oU.id !== UU.id))))
          }
        }, UU.id))), document.body)]
      })
    }

    function BU(UU) {
      let {
        flyer: oU,
        target: yU,
        onDone: qU
      } = UU;
      const DU = (0, RU.useRef)(null);
      return (0, RU.useEffect)((() => {
        var UU;
        const RU = null === (UU = yU.current) || void 0 === UU ? void 0 : UU.getBoundingClientRect();
        if (!DU.current || !RU) return void qU();
        const {
          x: VU,
          y: kU
        } = oU, MU = VU + 140 * (Math.random() - .5), ZU = kU - 30 - 40 * Math.random(), nU = DU.current.animate([{
          transform: `translate(${VU}px, ${kU}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${MU}px, ${ZU}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${RU.left}px, ${RU.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: oU.delayMs,
          fill: "backwards"
        });
        return nU.onfinish = qU, () => {
          nU.cancel()
        }
      }), []), (0, vU.jsx)("div", {
        ref: DU,
        className: "LuckyCloverFlying",
        children: (0, vU.jsx)(bU.d, {
          itemName: aU,
          amount: 0
        })
      })
    }
    var jU = yU(28);
    const SU = "luckyGearUpgradeView",
      dU = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function uU(UU) {
      var oU;
      return null !== (oU = dU[UU.split(" ")[0]]) && void 0 !== oU ? oU : "#e07bff"
    }
    class XU {
      constructor(UU, oU) {
        this.selectedSlot = UU, this.itemAt = oU, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      HT(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [yU, qU, RU] of UU) this.rings.push({
          id: this.nextId++,
          slot: yU,
          colour: uU(RU),
          until: oU + 1200
        }), yU !== this.selectedSlot() && this.unseen.set(yU, {
          from: qU,
          to: RU
        });
        this.MT()
      }
      NT() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const oU = this.rings.filter((oU => oU.until > UU));
        let yU = oU.length !== this.rings.length;
        this.rings = oU;
        for (const [qU, {
            from: RU,
            to: DU
          }] of this.unseen) {
          const UU = this.itemAt(qU);
          (qU === this.selectedSlot() || UU !== DU && UU !== RU) && (this.unseen.delete(qU), yU = !0)
        }
        yU && this.MT()
      }
      MT() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, jU.m.MT(SU, this.view)
      }
    }
    var EU = yU(1793),
      WU = yU(42564);

    function cU(UU) {
      let {
        ring: oU
      } = UU;
      const [yU, qU] = (0, RU.useState)(null);
      return (0, RU.useLayoutEffect)((() => {
        var UU, yU;
        qU(null !== (UU = null === (yU = (0, WU.c)(oU.slot)) || void 0 === yU ? void 0 : yU.getBoundingClientRect()) && void 0 !== UU ? UU : null)
      }), [oU]), yU ? (0, vU.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: yU.left,
          top: yU.top,
          width: yU.width,
          height: yU.height,
          "--ringColour": oU.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function iU(UU) {
      let {
        slot: oU
      } = UU;
      const [yU, qU] = (0, RU.useState)(null);
      return (0, RU.useLayoutEffect)((() => {
        const UU = new MutationObserver((() => {
          RU()
        }));
        let yU = null;
        const RU = () => {
          var RU, DU;
          const VU = null !== (RU = null !== (DU = document.querySelector(".BottomMiddleElements")) && void 0 !== DU ? DU : document.querySelector(".InGameUi")) && void 0 !== RU ? RU : document.body;
          VU !== yU && (UU.disconnect(), UU.observe(VU, {
            childList: !0,
            subtree: !0
          }), yU = VU), qU((0, WU.c)(oU))
        };
        return RU(), () => {
          UU.disconnect()
        }
      }), [oU]), yU ? (0, lU.createPortal)((0, vU.jsx)("div", {
        className: "LuckyGearUnseen"
      }), yU) : null
    }

    function fU(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, EU.l)(SU, oU.getView());
      return (0, vU.jsxs)(vU.Fragment, {
        children: [yU.rings.map((UU => (0, vU.jsx)(cU, {
          ring: UU
        }, UU.id))), yU.unseenSlots.map((UU => (0, vU.jsx)(iU, {
          slot: UU
        }, UU)))]
      })
    }
    const Uo = function(UU, oU, yU, VU) {
      let kU, {
          localPlayerId: MU
        } = VU,
        ZU = null;
      const nU = new KU({
          itemAt: UU => kU.getItemSlot(MU, UU),
          selectedSlot: () => kU.getSelectedInventorySlotI(MU),
          swap: (UU, oU) => {
            kU.swapInventorySlots(UU, oU)
          }
        }),
        TU = new XU((() => kU.getSelectedInventorySlotI(MU)), (UU => {
          var oU;
          return null === (oU = kU.getItemSlot(MU, UU)) || void 0 === oU ? void 0 : oU.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, DU.b)()
        },
        onCreate: UU => {
          kU = UU, ZU = (0, eU.T)((0, RU.createElement)(RU.Fragment, null, (0, RU.createElement)(LU), (0, RU.createElement)(fU, {
            controller: TU
          })))
        },
        onClose: () => {
          var UU;
          null === (UU = ZU) || void 0 === UU || UU()
        },
        NT: () => {
          nU.NT(), TU.NT()
        },
        onReceivedMessageFromServer: (UU, oU) => {
          "luckyGearUpgrade" === UU && TU.HT(oU)
        },
        onPlayerChangeBlock: (UU, oU, yU, qU, RU, DU) => {
          "Air" !== DU && nU.onPlace(DU)
        },
        onPlayerDropItem: (UU, oU, yU, qU) => {
          nU.onDrop(oU, qU)
        },
        onPlayerAltAction: (UU, oU, yU, RU, DU, VU) => {
          if (!VU || "Mesh" !== kU.getEntityType(VU)) return;
          const MU = kU.getEntityName(VU),
            ZU = Object.values(qU).find((UU => UU.name === MU));
          ZU && kU.openShop(UU, !1, ZU.shopTab)
        }
      }
    }
  },
  40975: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => kU
    });
    var qU = yU(411),
      RU = yU(39834),
      DU = yU(5853);
    const VU = ["Leaf Bed", "_Leaf Bed Head", ...qU.qd.flatMap((UU => [`${UU} Bed`, `_${UU} Bed Head`, `${UU} Strongbed`, `_${UU} Strongbed Head`]))];

    function kU() {
      let UU;
      return {
        onCreate(oU) {
          UU = oU
        },
        altVetoBlocks: VU,
        onPlayerAttemptAltAction(oU, yU, qU, VU, kU, MU) {
          var ZU;
          if ((0, RU.d)(UU.getMetaInfo(kU).rootName) && !UU.isEntityInteractable(MU) && (0, DU.f)(null === (ZU = UU.PDU(oU)) || void 0 === ZU ? void 0 : ZU.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42564: (UU, oU, yU) => {
    function qU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    yU.d(oU, {
      c: () => qU
    })
  },
  39834: (UU, oU, yU) => {
    function qU(UU) {
      return UU.includes("Leaf Bed")
    }

    function RU(UU) {
      return / Bed(?: Head)?(?:\||$)/.test(UU) && !qU(UU)
    }

    function DU(UU) {
      return UU.includes(" Strongbed")
    }

    function VU(UU) {
      return qU(UU) || RU(UU) || DU(UU)
    }
    yU.d(oU, {
      d: () => VU,
      f: () => qU,
      i: () => DU,
      m: () => RU
    })
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);