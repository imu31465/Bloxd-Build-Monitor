export const id = 25;
export const ids = [25];
export const modules = {
  64599: (TT, wT, NT) => {
    NT.r(wT), NT.d(wT, {
      default: () => Tw
    });
    const dT = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var yT = NT(78),
      rT = NT(64126),
      xT = NT(433);
    const YT = ["Basic", "Rare", "Super"];

    function GT(TT, wT) {
      return `${"Basic"===wT?"":`${wT} `}${"Simple"===TT?"":`${TT} `}Lucky Block`
    }
    const oT = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((TT => YT.map((wT => [GT(TT, wT), {
      category: TT,
      rarity: wT
    }])))));
    oT.keys();

    function VT(TT) {
      return oT.get(TT)
    }
    const hT = "Obsidian",
      mT = ["Cobweb"],
      WT = [...["Red", "Blue", "Green", "Yellow"].map((TT => `${(0,xT.S)(TT)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", hT, ...mT];

    function BT(TT) {
      return WT.includes(TT)
    }
    var FT = NT(727);

    function RT(TT, wT) {
      const NT = VT(TT);
      if (NT) {
        const TT = VT(wT);
        if (!TT) return;
        const dT = YT.length - 1 - YT.indexOf(TT.rarity);
        return (TT.category === NT.category ? 0 : 1) * YT.length + dT
      }
      if (!BT(TT)) return;
      if (wT === TT) return 0;
      const dT = TT => BT(TT) && !mT.includes(TT) && TT !== hT;
      return dT(TT) && dT(wT) ? 1 : void 0
    }
    const ST = [...Array.from({
      length: FT.i - FT.h
    }, ((TT, wT) => FT.h + wT)), ...Array.from({
      length: FT.h
    }, ((TT, wT) => wT))];
    class AT {
      constructor(TT) {
        this.inventory = TT, this.pending = new Map
      }
      onPlace(TT) {
        var wT;
        const NT = this.inventory.selectedSlot(),
          dT = this.inventory.itemAt(NT);
        (null === dT || void 0 === dT ? void 0 : dT.name) === TT && (null !== (wT = dT.amount) && void 0 !== wT ? wT : 1) <= 1 && DT(TT) && this.pending.set(NT, TT)
      }
      onDrop(TT, wT) {
        wT < FT.h && null === this.inventory.itemAt(wT) && DT(TT) && this.refill(wT, TT)
      }
      wm() {
        const TT = [...this.pending];
        this.pending.clear();
        for (const [wT, NT] of TT) null === this.inventory.itemAt(wT) && this.refill(wT, NT)
      }
      refill(TT, wT) {
        const NT = function(TT, wT, NT, dT) {
          let yT, rT = 1 / 0;
          for (const xT of ST) {
            if (xT === wT) continue;
            const YT = dT(xT);
            if (!YT || xT < FT.h && wT !== NT) continue;
            const GT = RT(TT, YT.name);
            void 0 !== GT && GT < rT && (yT = xT, rT = GT)
          }
          return yT
        }(wT, TT, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== NT && this.inventory.swap(TT, NT)
      }
    }

    function DT(TT) {
      return !!VT(TT) || BT(TT)
    }
    var MT = NT(64133),
      uT = NT(93),
      fT = NT(1318),
      kT = NT.n(fT);
    const XT = "Lucky Clover",
      UT = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function lT(TT) {
      return UT[TT][0]
    }

    function bT(TT) {
      return YT.filter((wT => TT >= lT(wT)))
    }
    var gT = NT(425),
      eT = NT(4081),
      LT = NT(26),
      ET = NT(5002),
      iT = NT(2628),
      cT = NT(40474),
      KT = NT(1763);
    var jT = NT(4536),
      PT = NT(1513);
    const qT = {
      Basic: xT.y.whiteUiText,
      Rare: xT.y.goldUiText,
      Super: xT.y.cyanUiText
    };
    let zT = 1;

    function sT() {
      const TT = (0, eT.l)("currencyAmounts"),
        wT = null === TT || void 0 === TT ? void 0 : TT.Clovers;
      return !wT || wT.hidden ? null : (0, PT.jsx)(cT.g, {
        children: (0, PT.jsx)(aT, {
          amount: wT.amount
        })
      })
    }

    function aT(TT) {
      var wT, NT, dT;
      let {
        amount: rT
      } = TT;
      const {
        openEverythingMenuName: GT
      } = (0, LT.i)(["openEverythingMenuName"]), oT = (0, ET.c)(), [VT, hT] = (0, yT.useState)(rT), [mT, WT] = (0, yT.useState)(null), [BT, FT] = (0, yT.useState)(0), [RT, ST] = (0, yT.useState)([]), AT = (0, yT.useRef)(rT), DT = (0, yT.useRef)(!1), MT = (0, yT.useRef)(null), fT = GT === gT.i.SHOP;
      (0, yT.useEffect)((() => {
        const TT = AT.current;
        if (AT.current = rT, rT <= TT || fT) return void hT(rT);
        const wT = oT || RT.length > 0 || (0, jT.c)() ? 0 : (NT = rT - TT, dT = !DT.current, NT <= 0 || !dT && NT < 40 ? 0 : Math.min(4, Math.ceil(NT / 30)));
        var NT, dT;
        if (DT.current = !0, bT(rT).length > bT(TT).length && FT(zT++), wT > 0) {
          const TT = [];
          for (let NT = 0; NT < wT; NT++) TT.push({
            id: zT++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * NT
          });
          ST((wT => [...wT, ...TT]))
        }
        const yT = wT > 0 ? 600 : 0;
        WT({
          id: zT++,
          delayMs: yT
        });
        const YT = performance.now() + yT;
        let GT = 0;
        const VT = wT => {
          const NT = xT.d.clamp((wT - YT) / 600, 0, 1);
          hT(Math.round(TT + (rT - TT) * NT)), NT < 1 && (GT = requestAnimationFrame(VT))
        };
        return GT = requestAnimationFrame(VT), () => {
          cancelAnimationFrame(GT)
        }
      }), [rT, fT]);
      const UT = function(TT) {
          var wT;
          const NT = null !== (wT = YT.find((wT => TT < lT(wT)))) && void 0 !== wT ? wT : "Super";
          return {
            rarity: NT,
            progress: xT.d.clamp(TT / lT(NT), 0, 1)
          }
        }(VT),
        eT = bT(VT).at(-1);
      return (0, PT.jsxs)(PT.Fragment, {
        children: [(0, PT.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, PT.jsxs)("div", {
            className: kT()("LuckyCloverWallet", {
              Capped: eT && "Basic" !== eT
            }),
            style: eT && {
              "--luckyTierColour": qT[eT]
            },
            children: [(0, PT.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${UT.progress})`
              }
            }), BT > 0 && (0, PT.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(wT=null===mT||void 0===mT?void 0:mT.delayMs)&&void 0!==wT?wT:0}ms`
              }
            }, BT), (0, PT.jsx)("div", {
              ref: MT,
              className: kT()("LuckyCloverWalletIcon", mT && "Bounce"),
              style: {
                animationDelay: `${null!==(dT=null===mT||void 0===mT?void 0:mT.delayMs)&&void 0!==dT?dT:0}ms`
              },
              children: (0, PT.jsx)(iT.b, {
                itemName: XT,
                amount: 0
              })
            }, null !== (NT = null === mT || void 0 === mT ? void 0 : mT.id) && void 0 !== NT ? NT : 0), (0, PT.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: VT
            }), eT && (0, PT.jsx)(KT.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, uT.createPortal)(RT.map((TT => (0, PT.jsx)(pT, {
          flyer: TT,
          target: MT,
          onDone: () => {
            ST((wT => wT.filter((wT => wT.id !== TT.id))))
          }
        }, TT.id))), document.body)]
      })
    }

    function pT(TT) {
      let {
        flyer: wT,
        target: NT,
        onDone: dT
      } = TT;
      const rT = (0, yT.useRef)(null);
      return (0, yT.useEffect)((() => {
        var TT;
        const yT = null === (TT = NT.current) || void 0 === TT ? void 0 : TT.getBoundingClientRect();
        if (!rT.current || !yT) return void dT();
        const {
          x: xT,
          y: YT
        } = wT, GT = xT + 140 * (Math.random() - .5), oT = YT - 30 - 40 * Math.random(), VT = rT.current.animate([{
          transform: `translate(${xT}px, ${YT}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${GT}px, ${oT}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${yT.left}px, ${yT.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: wT.delayMs,
          fill: "backwards"
        });
        return VT.onfinish = dT, () => {
          VT.cancel()
        }
      }), []), (0, PT.jsx)("div", {
        ref: rT,
        className: "LuckyCloverFlying",
        children: (0, PT.jsx)(iT.b, {
          itemName: XT,
          amount: 0
        })
      })
    }
    var nT = NT(32);
    const vT = "luckyGearUpgradeView",
      JT = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function OT(TT) {
      var wT;
      return null !== (wT = JT[TT.split(" ")[0]]) && void 0 !== wT ? wT : "#e07bff"
    }
    class CT {
      constructor(TT, wT) {
        this.selectedSlot = TT, this.itemAt = wT, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Qh(TT) {
        let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [NT, dT, yT] of TT) this.rings.push({
          id: this.nextId++,
          slot: NT,
          colour: OT(yT),
          until: wT + 1200
        }), NT !== this.selectedSlot() && this.unseen.set(NT, {
          from: dT,
          to: yT
        });
        this.Xh()
      }
      wm() {
        let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const wT = this.rings.filter((wT => wT.until > TT));
        let NT = wT.length !== this.rings.length;
        this.rings = wT;
        for (const [dT, {
            from: yT,
            to: rT
          }] of this.unseen) {
          const TT = this.itemAt(dT);
          (dT === this.selectedSlot() || TT !== rT && TT !== yT) && (this.unseen.delete(dT), NT = !0)
        }
        NT && this.Xh()
      }
      Xh() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, nT.h.Xh(vT, this.view)
      }
    }
    var ZT = NT(1826),
      IT = NT(64511);

    function tT(TT) {
      let {
        ring: wT
      } = TT;
      const [NT, dT] = (0, yT.useState)(null);
      return (0, yT.useLayoutEffect)((() => {
        var TT, NT;
        dT(null !== (TT = null === (NT = (0, IT.d)(wT.slot)) || void 0 === NT ? void 0 : NT.getBoundingClientRect()) && void 0 !== TT ? TT : null)
      }), [wT]), NT ? (0, PT.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: NT.left,
          top: NT.top,
          width: NT.width,
          height: NT.height,
          "--ringColour": wT.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function QT(TT) {
      let {
        slot: wT
      } = TT;
      const [NT, dT] = (0, yT.useState)(null);
      return (0, yT.useLayoutEffect)((() => {
        const TT = new MutationObserver((() => {
          yT()
        }));
        let NT = null;
        const yT = () => {
          var yT, rT;
          const xT = null !== (yT = null !== (rT = document.querySelector(".BottomMiddleElements")) && void 0 !== rT ? rT : document.querySelector(".InGameUi")) && void 0 !== yT ? yT : document.body;
          xT !== NT && (TT.disconnect(), TT.observe(xT, {
            childList: !0,
            subtree: !0
          }), NT = xT), dT((0, IT.d)(wT))
        };
        return yT(), () => {
          TT.disconnect()
        }
      }), [wT]), NT ? (0, uT.createPortal)((0, PT.jsx)("div", {
        className: "LuckyGearUnseen"
      }), NT) : null
    }

    function HT(TT) {
      let {
        controller: wT
      } = TT;
      const NT = (0, ZT.j)(vT, wT.getView());
      return (0, PT.jsxs)(PT.Fragment, {
        children: [NT.rings.map((TT => (0, PT.jsx)(tT, {
          ring: TT
        }, TT.id))), NT.unseenSlots.map((TT => (0, PT.jsx)(QT, {
          slot: TT
        }, TT)))]
      })
    }
    const Tw = function(TT, wT, NT, xT) {
      let YT, {
        localPlayerId: GT
      } = xT;
      const oT = new MT.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        VT = new AT({
          itemAt: TT => YT.getItemSlot(GT, TT),
          selectedSlot: () => YT.getSelectedInventorySlotI(GT),
          swap: (TT, wT) => {
            YT.swapInventorySlots(TT, wT)
          }
        }),
        hT = new CT((() => YT.getSelectedInventorySlotI(GT)), (TT => {
          var wT;
          return null === (wT = YT.getItemSlot(GT, TT)) || void 0 === wT ? void 0 : wT.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, rT.d)()
        },
        onCreate: TT => {
          YT = TT, oT.open(YT, (0, yT.createElement)(yT.Fragment, null, (0, yT.createElement)(sT), (0, yT.createElement)(HT, {
            controller: hT
          })))
        },
        onClose: () => {
          oT.close()
        },
        wm: () => {
          VT.wm(), hT.wm()
        },
        onReceivedMessageFromServer: (TT, wT) => {
          "luckyGearUpgrade" !== TT ? oT.Qh(TT, wT) : hT.Qh(wT)
        },
        onPlayerChangeBlock: (TT, wT, NT, dT, yT, rT) => {
          "Air" !== rT && VT.onPlace(rT)
        },
        onPlayerDropItem: (TT, wT, NT, dT) => {
          VT.onDrop(wT, dT)
        },
        onPlayerAltAction: (TT, wT, NT, yT, rT, xT) => {
          if (!xT || "Mesh" !== YT.getEntityType(xT)) return;
          const GT = YT.getEntityName(xT),
            oT = Object.values(dT).find((TT => TT.name === GT));
          oT && YT.openShop(TT, !1, oT.shopTab)
        }
      }
    }
  },
  64511: (TT, wT, NT) => {
    function dT(TT) {
      return document.querySelector(`.HotBar [data-inven-idx="${TT}"]`)
    }
    NT.d(wT, {
      d: () => dT
    })
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);