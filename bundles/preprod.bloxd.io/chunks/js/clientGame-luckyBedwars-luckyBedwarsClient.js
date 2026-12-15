export const id = 25;
export const ids = [25];
export const modules = {
  66804: (DD, JD, FD) => {
    FD.r(JD), FD.d(JD, {
      default: () => JJ
    });
    const kD = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var sD = FD(66),
      UD = FD(66312),
      xD = FD(424);
    const dD = ["Basic", "Rare", "Super"];

    function uD(DD, JD) {
      return `${"Basic"===JD?"":`${JD} `}${"Simple"===DD?"":`${DD} `}Lucky Block`
    }
    const pD = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((DD => dD.map((JD => [uD(DD, JD), {
      category: DD,
      rarity: JD
    }])))));
    pD.keys();

    function zD(DD) {
      return pD.get(DD)
    }
    const jD = "Obsidian",
      tD = ["Cobweb"],
      eD = [...["Red", "Blue", "Green", "Yellow"].map((DD => `${(0,xD.U)(DD)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", jD, ...tD];

    function yD(DD) {
      return eD.includes(DD)
    }
    var hD = FD(723);

    function rD(DD, JD) {
      const FD = zD(DD);
      if (FD) {
        const DD = zD(JD);
        if (!DD) return;
        const kD = dD.length - 1 - dD.indexOf(DD.rarity);
        return (DD.category === FD.category ? 0 : 1) * dD.length + kD
      }
      if (!yD(DD)) return;
      if (JD === DD) return 0;
      const kD = DD => yD(DD) && !tD.includes(DD) && DD !== jD;
      return kD(DD) && kD(JD) ? 1 : void 0
    }
    const GD = [...Array.from({
      length: hD.o - hD.k
    }, ((DD, JD) => hD.k + JD)), ...Array.from({
      length: hD.k
    }, ((DD, JD) => JD))];
    class BD {
      constructor(DD) {
        this.inventory = DD, this.pending = new Map
      }
      onPlace(DD) {
        var JD;
        const FD = this.inventory.selectedSlot(),
          kD = this.inventory.itemAt(FD);
        (null === kD || void 0 === kD ? void 0 : kD.name) === DD && (null !== (JD = kD.amount) && void 0 !== JD ? JD : 1) <= 1 && LD(DD) && this.pending.set(FD, DD)
      }
      onDrop(DD, JD) {
        JD < hD.k && null === this.inventory.itemAt(JD) && LD(DD) && this.refill(JD, DD)
      }
      Yj() {
        const DD = [...this.pending];
        this.pending.clear();
        for (const [JD, FD] of DD) null === this.inventory.itemAt(JD) && this.refill(JD, FD)
      }
      refill(DD, JD) {
        const FD = function(DD, JD, FD, kD) {
          let sD, UD = 1 / 0;
          for (const xD of GD) {
            if (xD === JD) continue;
            const dD = kD(xD);
            if (!dD || xD < hD.k && JD !== FD) continue;
            const uD = rD(DD, dD.name);
            void 0 !== uD && uD < UD && (sD = xD, UD = uD)
          }
          return sD
        }(JD, DD, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== FD && this.inventory.swap(DD, FD)
      }
    }

    function LD(DD) {
      return !!zD(DD) || yD(DD)
    }
    var SD = FD(66320),
      fD = FD(84),
      nD = FD(1319),
      qD = FD.n(nD);
    const ID = "Lucky Clover",
      cD = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function CD(DD) {
      return cD[DD][0]
    }

    function ZD(DD) {
      return dD.filter((JD => DD >= CD(JD)))
    }
    var VD = FD(414),
      bD = FD(4150),
      TD = FD(1324),
      iD = FD(1334),
      mD = FD(5163),
      KD = FD(2822),
      ED = FD(42121),
      YD = FD(1788);
    var MD = FD(4575),
      ND = FD(1349);
    const aD = {
      Basic: xD.F.whiteUiText,
      Rare: xD.F.goldUiText,
      Super: xD.F.cyanUiText
    };
    let RD = 1;

    function HD() {
      const DD = (0, bD.n)("currencyAmounts"),
        JD = null === DD || void 0 === DD ? void 0 : DD.Clovers;
      return !JD || JD.hidden ? null : (0, ND.jsx)(ED.c, {
        children: (0, ND.jsx)(oD, {
          amount: JD.amount
        })
      })
    }

    function oD(DD) {
      var JD, FD, kD;
      let {
        amount: UD
      } = DD;
      const uD = (0, TD.h)(),
        pD = (0, mD.b)(),
        [zD, jD] = (0, sD.useState)(UD),
        [tD, eD] = (0, sD.useState)(null),
        [yD, hD] = (0, sD.useState)(0),
        [rD, GD] = (0, sD.useState)([]),
        BD = (0, sD.useRef)(UD),
        LD = (0, sD.useRef)(!1),
        SD = (0, sD.useRef)(null),
        nD = (0, iD.l)(uD, VD.n.SHOP);
      (0, sD.useEffect)((() => {
        const DD = BD.current;
        if (BD.current = UD, UD <= DD || nD) return void jD(UD);
        const JD = pD || rD.length > 0 || (0, MD.b)() ? 0 : (FD = UD - DD, kD = !LD.current, FD <= 0 || !kD && FD < 40 ? 0 : Math.min(4, Math.ceil(FD / 30)));
        var FD, kD;
        if (LD.current = !0, ZD(UD).length > ZD(DD).length && hD(RD++), JD > 0) {
          const DD = [];
          for (let FD = 0; FD < JD; FD++) DD.push({
            id: RD++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * FD
          });
          GD((JD => [...JD, ...DD]))
        }
        const sD = JD > 0 ? 600 : 0;
        eD({
          id: RD++,
          delayMs: sD
        });
        const dD = performance.now() + sD;
        let uD = 0;
        const zD = JD => {
          const FD = xD.d.clamp((JD - dD) / 600, 0, 1);
          jD(Math.round(DD + (UD - DD) * FD)), FD < 1 && (uD = requestAnimationFrame(zD))
        };
        return uD = requestAnimationFrame(zD), () => {
          cancelAnimationFrame(uD)
        }
      }), [UD, nD]);
      const cD = function(DD) {
          var JD;
          const FD = null !== (JD = dD.find((JD => DD < CD(JD)))) && void 0 !== JD ? JD : "Super";
          return {
            rarity: FD,
            progress: xD.d.clamp(DD / CD(FD), 0, 1)
          }
        }(zD),
        bD = ZD(zD).at(-1);
      return (0, ND.jsxs)(ND.Fragment, {
        children: [(0, ND.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, ND.jsxs)("div", {
            className: qD()("LuckyCloverWallet", {
              Capped: bD && "Basic" !== bD
            }),
            style: bD && {
              "--luckyTierColour": aD[bD]
            },
            children: [(0, ND.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${cD.progress})`
              }
            }), yD > 0 && (0, ND.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(JD=null===tD||void 0===tD?void 0:tD.delayMs)&&void 0!==JD?JD:0}ms`
              }
            }, yD), (0, ND.jsx)("div", {
              ref: SD,
              className: qD()("LuckyCloverWalletIcon", tD && "Bounce"),
              style: {
                animationDelay: `${null!==(kD=null===tD||void 0===tD?void 0:tD.delayMs)&&void 0!==kD?kD:0}ms`
              },
              children: (0, ND.jsx)(KD.c, {
                itemName: ID,
                amount: 0
              })
            }, null !== (FD = null === tD || void 0 === tD ? void 0 : tD.id) && void 0 !== FD ? FD : 0), (0, ND.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: zD
            }), bD && (0, ND.jsx)(YD.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, fD.createPortal)(rD.map((DD => (0, ND.jsx)(gD, {
          flyer: DD,
          target: SD,
          onDone: () => {
            GD((JD => JD.filter((JD => JD.id !== DD.id))))
          }
        }, DD.id))), document.body)]
      })
    }

    function gD(DD) {
      let {
        flyer: JD,
        target: FD,
        onDone: kD
      } = DD;
      const UD = (0, sD.useRef)(null);
      return (0, sD.useEffect)((() => {
        var DD;
        const sD = null === (DD = FD.current) || void 0 === DD ? void 0 : DD.getBoundingClientRect();
        if (!UD.current || !sD) return void kD();
        const {
          x: xD,
          y: dD
        } = JD, uD = xD + 140 * (Math.random() - .5), pD = dD - 30 - 40 * Math.random(), zD = UD.current.offsetWidth || sD.width, jD = sD.left + (sD.width - zD) / 2, tD = sD.top + (sD.height - zD) / 2, eD = UD.current.animate([{
          transform: `translate(${xD}px, ${dD}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${uD}px, ${pD}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${jD}px, ${tD}px) scale(${sD.width/zD})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: JD.delayMs,
          fill: "backwards"
        });
        return eD.onfinish = kD, () => {
          eD.cancel()
        }
      }), []), (0, ND.jsx)("div", {
        ref: UD,
        className: "LuckyCloverFlying",
        children: (0, ND.jsx)(KD.c, {
          itemName: ID,
          amount: 0
        })
      })
    }
    var vD = FD(22);
    const PD = "luckyGearUpgradeView",
      lD = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function OD(DD) {
      var JD;
      return null !== (JD = lD[DD.split(" ")[0]]) && void 0 !== JD ? JD : "#e07bff"
    }
    class QD {
      constructor(DD, JD) {
        this.selectedSlot = DD, this.itemAt = JD, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      mj(DD) {
        let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [FD, kD, sD] of DD) this.rings.push({
          id: this.nextId++,
          slot: FD,
          colour: OD(sD),
          until: JD + 1200
        }), FD !== this.selectedSlot() && this.unseen.set(FD, {
          from: kD,
          to: sD
        });
        this.zj()
      }
      Yj() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const JD = this.rings.filter((JD => JD.until > DD));
        let FD = JD.length !== this.rings.length;
        this.rings = JD;
        for (const [kD, {
            from: sD,
            to: UD
          }] of this.unseen) {
          const DD = this.itemAt(kD);
          (kD === this.selectedSlot() || DD !== UD && DD !== sD) && (this.unseen.delete(kD), FD = !0)
        }
        FD && this.zj()
      }
      zj() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, vD.h.zj(PD, this.view)
      }
    }
    var XD = FD(1855),
      wD = FD(66702);

    function WD(DD) {
      let {
        ring: JD
      } = DD;
      const [FD, kD] = (0, sD.useState)(null);
      return (0, sD.useLayoutEffect)((() => {
        var DD, FD;
        kD(null !== (DD = null === (FD = (0, wD.b)(JD.slot)) || void 0 === FD ? void 0 : FD.getBoundingClientRect()) && void 0 !== DD ? DD : null)
      }), [JD]), FD ? (0, ND.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: FD.left,
          top: FD.top,
          width: FD.width,
          height: FD.height,
          "--ringColour": JD.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function AD(DD) {
      let {
        slot: JD
      } = DD;
      const [FD, kD] = (0, sD.useState)(null);
      return (0, sD.useLayoutEffect)((() => {
        const DD = new MutationObserver((() => {
          sD()
        }));
        let FD = null;
        const sD = () => {
          var sD, UD;
          const xD = null !== (sD = null !== (UD = document.querySelector(".BottomMiddleElements")) && void 0 !== UD ? UD : document.querySelector(".InGameUi")) && void 0 !== sD ? sD : document.body;
          xD !== FD && (DD.disconnect(), DD.observe(xD, {
            childList: !0,
            subtree: !0
          }), FD = xD), kD((0, wD.b)(JD))
        };
        return sD(), () => {
          DD.disconnect()
        }
      }), [JD]), FD ? (0, fD.createPortal)((0, ND.jsx)("div", {
        className: "LuckyGearUnseen"
      }), FD) : null
    }

    function DJ(DD) {
      let {
        controller: JD
      } = DD;
      const FD = (0, XD.i)(PD, JD.getView());
      return (0, ND.jsxs)(ND.Fragment, {
        children: [FD.rings.map((DD => (0, ND.jsx)(WD, {
          ring: DD
        }, DD.id))), FD.unseenSlots.map((DD => (0, ND.jsx)(AD, {
          slot: DD
        }, DD)))]
      })
    }
    const JJ = function(DD, JD, FD, xD) {
      let dD, {
        localPlayerId: uD
      } = xD;
      const pD = new SD.d({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        zD = new BD({
          itemAt: DD => dD.getItemSlot(uD, DD),
          selectedSlot: () => dD.getSelectedInventorySlotI(uD),
          swap: (DD, JD) => {
            dD.swapInventorySlots(DD, JD)
          }
        }),
        jD = new QD((() => dD.getSelectedInventorySlotI(uD)), (DD => {
          var JD;
          return null === (JD = dD.getItemSlot(uD, DD)) || void 0 === JD ? void 0 : JD.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, UD.c)()
        },
        onCreate: DD => {
          dD = DD, pD.open(dD, (0, sD.createElement)(sD.Fragment, null, (0, sD.createElement)(HD), (0, sD.createElement)(DJ, {
            controller: jD
          })))
        },
        onClose: () => {
          pD.close()
        },
        Yj: () => {
          zD.Yj(), jD.Yj()
        },
        onReceivedMessageFromServer: (DD, JD) => {
          "luckyGearUpgrade" !== DD ? pD.mj(DD, JD) : jD.mj(JD)
        },
        onPlayerChangeBlock: (DD, JD, FD, kD, sD, UD) => {
          "Air" !== UD && zD.onPlace(UD)
        },
        onPlayerDropItem: (DD, JD, FD, kD) => {
          zD.onDrop(JD, kD)
        },
        onPlayerAltAction: (DD, JD, FD, sD, UD, xD) => {
          if (!xD || "Mesh" !== dD.getEntityType(xD)) return;
          const uD = dD.getEntityName(xD),
            pD = Object.values(kD).find((DD => DD.name === uD));
          pD && dD.openShop(DD, !1, pD.shopTab)
        }
      }
    }
  },
  66702: (DD, JD, FD) => {
    function kD(DD) {
      return document.querySelector(`.HotBar [data-inven-idx="${DD}"]`)
    }
    FD.d(JD, {
      b: () => kD
    })
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);