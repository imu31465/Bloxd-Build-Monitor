export const id = 25;
export const ids = [25];
export const modules = {
  65665: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      default: () => yy
    });
    const kO = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var LO = EO(58),
      zO = EO(65185),
      nO = EO(404);
    const dO = ["Basic", "Rare", "Super"];

    function BO(OO, yO) {
      return `${"Basic"===yO?"":`${yO} `}${"Simple"===OO?"":`${OO} `}Lucky Block`
    }
    const HO = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((OO => dO.map((yO => [BO(OO, yO), {
      category: OO,
      rarity: yO
    }])))));
    HO.keys();

    function QO(OO) {
      return HO.get(OO)
    }
    const hO = "Obsidian",
      VO = ["Cobweb"],
      tO = [...["Red", "Blue", "Green", "Yellow"].map((OO => `${(0,nO.J)(OO)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", hO, ...VO];

    function gO(OO) {
      return tO.includes(OO)
    }
    var wO = EO(692);

    function bO(OO, yO) {
      const EO = QO(OO);
      if (EO) {
        const OO = QO(yO);
        if (!OO) return;
        const kO = dO.length - 1 - dO.indexOf(OO.rarity);
        return (OO.category === EO.category ? 0 : 1) * dO.length + kO
      }
      if (!gO(OO)) return;
      if (yO === OO) return 0;
      const kO = OO => gO(OO) && !VO.includes(OO) && OO !== hO;
      return kO(OO) && kO(yO) ? 1 : void 0
    }
    const DO = [...Array.from({
      length: wO.m - wO.j
    }, ((OO, yO) => wO.j + yO)), ...Array.from({
      length: wO.j
    }, ((OO, yO) => yO))];
    class UO {
      constructor(OO) {
        this.inventory = OO, this.pending = new Map
      }
      onPlace(OO) {
        var yO;
        const EO = this.inventory.selectedSlot(),
          kO = this.inventory.itemAt(EO);
        (null === kO || void 0 === kO ? void 0 : kO.name) === OO && (null !== (yO = kO.amount) && void 0 !== yO ? yO : 1) <= 1 && RO(OO) && this.pending.set(EO, OO)
      }
      onDrop(OO, yO) {
        yO < wO.j && null === this.inventory.itemAt(yO) && RO(OO) && this.refill(yO, OO)
      }
      xh() {
        const OO = [...this.pending];
        this.pending.clear();
        for (const [yO, EO] of OO) null === this.inventory.itemAt(yO) && this.refill(yO, EO)
      }
      refill(OO, yO) {
        const EO = function(OO, yO, EO, kO) {
          let LO, zO = 1 / 0;
          for (const nO of DO) {
            if (nO === yO) continue;
            const dO = kO(nO);
            if (!dO || nO < wO.j && yO !== EO) continue;
            const BO = bO(OO, dO.name);
            void 0 !== BO && BO < zO && (LO = nO, zO = BO)
          }
          return LO
        }(yO, OO, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== EO && this.inventory.swap(OO, EO)
      }
    }

    function RO(OO) {
      return !!QO(OO) || gO(OO)
    }
    var KO = EO(65188),
      cO = EO(74),
      FO = EO(1230),
      fO = EO.n(FO);
    const GO = "Lucky Clover",
      ZO = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function vO(OO) {
      return ZO[OO][0]
    }

    function JO(OO) {
      return dO.filter((yO => OO >= vO(yO)))
    }
    var pO = EO(399),
      mO = EO(4082),
      jO = EO(1235),
      sO = EO(1245),
      oO = EO(4988),
      iO = EO(2574),
      lO = EO(41363),
      TO = EO(1674);
    var uO = EO(4524),
      qO = EO(1265);
    const xO = {
      Basic: nO.v.whiteUiText,
      Rare: nO.v.goldUiText,
      Super: nO.v.cyanUiText
    };
    let NO = 1;

    function IO() {
      const OO = (0, mO.k)("currencyAmounts"),
        yO = null === OO || void 0 === OO ? void 0 : OO.Clovers;
      return !yO || yO.hidden ? null : (0, qO.jsx)(lO.d, {
        children: (0, qO.jsx)(YO, {
          amount: yO.amount
        })
      })
    }

    function YO(OO) {
      var yO, EO, kO;
      let {
        amount: zO
      } = OO;
      const BO = (0, jO.h)(),
        HO = (0, oO.e)(),
        [QO, hO] = (0, LO.useState)(zO),
        [VO, tO] = (0, LO.useState)(null),
        [gO, wO] = (0, LO.useState)(0),
        [bO, DO] = (0, LO.useState)([]),
        UO = (0, LO.useRef)(zO),
        RO = (0, LO.useRef)(!1),
        KO = (0, LO.useRef)(null),
        FO = (0, sO.l)(BO, pO.m.SHOP);
      (0, LO.useEffect)((() => {
        const OO = UO.current;
        if (UO.current = zO, zO <= OO || FO) return void hO(zO);
        const yO = HO || bO.length > 0 || (0, uO.b)() ? 0 : (EO = zO - OO, kO = !RO.current, EO <= 0 || !kO && EO < 40 ? 0 : Math.min(4, Math.ceil(EO / 30)));
        var EO, kO;
        if (RO.current = !0, JO(zO).length > JO(OO).length && wO(NO++), yO > 0) {
          const OO = [];
          for (let EO = 0; EO < yO; EO++) OO.push({
            id: NO++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * EO
          });
          DO((yO => [...yO, ...OO]))
        }
        const LO = yO > 0 ? 600 : 0;
        tO({
          id: NO++,
          delayMs: LO
        });
        const dO = performance.now() + LO;
        let BO = 0;
        const QO = yO => {
          const EO = nO.c.clamp((yO - dO) / 600, 0, 1);
          hO(Math.round(OO + (zO - OO) * EO)), EO < 1 && (BO = requestAnimationFrame(QO))
        };
        return BO = requestAnimationFrame(QO), () => {
          cancelAnimationFrame(BO)
        }
      }), [zO, FO]);
      const ZO = function(OO) {
          var yO;
          const EO = null !== (yO = dO.find((yO => OO < vO(yO)))) && void 0 !== yO ? yO : "Super";
          return {
            rarity: EO,
            progress: nO.c.clamp(OO / vO(EO), 0, 1)
          }
        }(QO),
        mO = JO(QO).at(-1);
      return (0, qO.jsxs)(qO.Fragment, {
        children: [(0, qO.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, qO.jsxs)("div", {
            className: fO()("LuckyCloverWallet", {
              Capped: mO && "Basic" !== mO
            }),
            style: mO && {
              "--luckyTierColour": xO[mO]
            },
            children: [(0, qO.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ZO.progress})`
              }
            }), gO > 0 && (0, qO.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(yO=null===VO||void 0===VO?void 0:VO.delayMs)&&void 0!==yO?yO:0}ms`
              }
            }, gO), (0, qO.jsx)("div", {
              ref: KO,
              className: fO()("LuckyCloverWalletIcon", VO && "Bounce"),
              style: {
                animationDelay: `${null!==(kO=null===VO||void 0===VO?void 0:VO.delayMs)&&void 0!==kO?kO:0}ms`
              },
              children: (0, qO.jsx)(iO.c, {
                itemName: GO,
                amount: 0
              })
            }, null !== (EO = null === VO || void 0 === VO ? void 0 : VO.id) && void 0 !== EO ? EO : 0), (0, qO.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: QO
            }), mO && (0, qO.jsx)(TO.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, cO.createPortal)(bO.map((OO => (0, qO.jsx)(XO, {
          flyer: OO,
          target: KO,
          onDone: () => {
            DO((yO => yO.filter((yO => yO.id !== OO.id))))
          }
        }, OO.id))), document.body)]
      })
    }

    function XO(OO) {
      let {
        flyer: yO,
        target: EO,
        onDone: kO
      } = OO;
      const zO = (0, LO.useRef)(null);
      return (0, LO.useEffect)((() => {
        var OO;
        const LO = null === (OO = EO.current) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
        if (!zO.current || !LO) return void kO();
        const {
          x: nO,
          y: dO
        } = yO, BO = nO + 140 * (Math.random() - .5), HO = dO - 30 - 40 * Math.random(), QO = zO.current.animate([{
          transform: `translate(${nO}px, ${dO}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${BO}px, ${HO}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${LO.left}px, ${LO.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: yO.delayMs,
          fill: "backwards"
        });
        return QO.onfinish = kO, () => {
          QO.cancel()
        }
      }), []), (0, qO.jsx)("div", {
        ref: zO,
        className: "LuckyCloverFlying",
        children: (0, qO.jsx)(iO.c, {
          itemName: GO,
          amount: 0
        })
      })
    }
    var aO = EO(24);
    const CO = "luckyGearUpgradeView",
      PO = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function rO(OO) {
      var yO;
      return null !== (yO = PO[OO.split(" ")[0]]) && void 0 !== yO ? yO : "#e07bff"
    }
    class WO {
      constructor(OO, yO) {
        this.selectedSlot = OO, this.itemAt = yO, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Th(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [EO, kO, LO] of OO) this.rings.push({
          id: this.nextId++,
          slot: EO,
          colour: rO(LO),
          until: yO + 1200
        }), EO !== this.selectedSlot() && this.unseen.set(EO, {
          from: kO,
          to: LO
        });
        this.Bh()
      }
      xh() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const yO = this.rings.filter((yO => yO.until > OO));
        let EO = yO.length !== this.rings.length;
        this.rings = yO;
        for (const [kO, {
            from: LO,
            to: zO
          }] of this.unseen) {
          const OO = this.itemAt(kO);
          (kO === this.selectedSlot() || OO !== zO && OO !== LO) && (this.unseen.delete(kO), EO = !0)
        }
        EO && this.Bh()
      }
      Bh() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, aO.l.Bh(CO, this.view)
      }
    }
    var AO = EO(1759),
      eO = EO(65576);

    function SO(OO) {
      let {
        ring: yO
      } = OO;
      const [EO, kO] = (0, LO.useState)(null);
      return (0, LO.useLayoutEffect)((() => {
        var OO, EO;
        kO(null !== (OO = null === (EO = (0, eO.d)(yO.slot)) || void 0 === EO ? void 0 : EO.getBoundingClientRect()) && void 0 !== OO ? OO : null)
      }), [yO]), EO ? (0, qO.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: EO.left,
          top: EO.top,
          width: EO.width,
          height: EO.height,
          "--ringColour": yO.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function MO(OO) {
      let {
        slot: yO
      } = OO;
      const [EO, kO] = (0, LO.useState)(null);
      return (0, LO.useLayoutEffect)((() => {
        const OO = new MutationObserver((() => {
          LO()
        }));
        let EO = null;
        const LO = () => {
          var LO, zO;
          const nO = null !== (LO = null !== (zO = document.querySelector(".BottomMiddleElements")) && void 0 !== zO ? zO : document.querySelector(".InGameUi")) && void 0 !== LO ? LO : document.body;
          nO !== EO && (OO.disconnect(), OO.observe(nO, {
            childList: !0,
            subtree: !0
          }), EO = nO), kO((0, eO.d)(yO))
        };
        return LO(), () => {
          OO.disconnect()
        }
      }), [yO]), EO ? (0, cO.createPortal)((0, qO.jsx)("div", {
        className: "LuckyGearUnseen"
      }), EO) : null
    }

    function Oy(OO) {
      let {
        controller: yO
      } = OO;
      const EO = (0, AO.k)(CO, yO.getView());
      return (0, qO.jsxs)(qO.Fragment, {
        children: [EO.rings.map((OO => (0, qO.jsx)(SO, {
          ring: OO
        }, OO.id))), EO.unseenSlots.map((OO => (0, qO.jsx)(MO, {
          slot: OO
        }, OO)))]
      })
    }
    const yy = function(OO, yO, EO, nO) {
      let dO, {
        localPlayerId: BO
      } = nO;
      const HO = new KO.e({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        QO = new UO({
          itemAt: OO => dO.getItemSlot(BO, OO),
          selectedSlot: () => dO.getSelectedInventorySlotI(BO),
          swap: (OO, yO) => {
            dO.swapInventorySlots(OO, yO)
          }
        }),
        hO = new WO((() => dO.getSelectedInventorySlotI(BO)), (OO => {
          var yO;
          return null === (yO = dO.getItemSlot(BO, OO)) || void 0 === yO ? void 0 : yO.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, zO.c)()
        },
        onCreate: OO => {
          dO = OO, HO.open(dO, (0, LO.createElement)(LO.Fragment, null, (0, LO.createElement)(IO), (0, LO.createElement)(Oy, {
            controller: hO
          })))
        },
        onClose: () => {
          HO.close()
        },
        xh: () => {
          QO.xh(), hO.xh()
        },
        onReceivedMessageFromServer: (OO, yO) => {
          "luckyGearUpgrade" !== OO ? HO.Th(OO, yO) : hO.Th(yO)
        },
        onPlayerChangeBlock: (OO, yO, EO, kO, LO, zO) => {
          "Air" !== zO && QO.onPlace(zO)
        },
        onPlayerDropItem: (OO, yO, EO, kO) => {
          QO.onDrop(yO, kO)
        },
        onPlayerAltAction: (OO, yO, EO, LO, zO, nO) => {
          if (!nO || "Mesh" !== dO.getEntityType(nO)) return;
          const BO = dO.getEntityName(nO),
            HO = Object.values(kO).find((OO => OO.name === BO));
          HO && dO.openShop(OO, !1, HO.shopTab)
        }
      }
    }
  },
  65576: (OO, yO, EO) => {
    function kO(OO) {
      return document.querySelector(`.HotBar [data-inven-idx="${OO}"]`)
    }
    EO.d(yO, {
      d: () => kO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);