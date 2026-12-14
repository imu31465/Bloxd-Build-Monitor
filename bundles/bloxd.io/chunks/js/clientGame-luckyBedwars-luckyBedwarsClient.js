export const id = 25;
export const ids = [25];
export const modules = {
  66089: (YY, QY, bY) => {
    bY.r(QY), bY.d(QY, {
      default: () => QQ
    });
    const lY = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var HY = bY(64),
      vY = bY(65618),
      qY = bY(446);
    const BY = ["Basic", "Rare", "Super"];

    function VY(YY, QY) {
      return `${"Basic"===QY?"":`${QY} `}${"Simple"===YY?"":`${YY} `}Lucky Block`
    }
    const yY = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((YY => BY.map((QY => [VY(YY, QY), {
      category: YY,
      rarity: QY
    }])))));
    yY.keys();

    function pY(YY) {
      return yY.get(YY)
    }
    const ZY = "Obsidian",
      fY = ["Cobweb"],
      CY = [...["Red", "Blue", "Green", "Yellow"].map((YY => `${(0,qY.R)(YY)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", ZY, ...fY];

    function oY(YY) {
      return CY.includes(YY)
    }
    var FY = bY(739);

    function xY(YY, QY) {
      const bY = pY(YY);
      if (bY) {
        const YY = pY(QY);
        if (!YY) return;
        const lY = BY.length - 1 - BY.indexOf(YY.rarity);
        return (YY.category === bY.category ? 0 : 1) * BY.length + lY
      }
      if (!oY(YY)) return;
      if (QY === YY) return 0;
      const lY = YY => oY(YY) && !fY.includes(YY) && YY !== ZY;
      return lY(YY) && lY(QY) ? 1 : void 0
    }
    const KY = [...Array.from({
      length: FY.p - FY.n
    }, ((YY, QY) => FY.n + QY)), ...Array.from({
      length: FY.n
    }, ((YY, QY) => QY))];
    class eY {
      constructor(YY) {
        this.inventory = YY, this.pending = new Map
      }
      onPlace(YY) {
        var QY;
        const bY = this.inventory.selectedSlot(),
          lY = this.inventory.itemAt(bY);
        (null === lY || void 0 === lY ? void 0 : lY.name) === YY && (null !== (QY = lY.amount) && void 0 !== QY ? QY : 1) <= 1 && DY(YY) && this.pending.set(bY, YY)
      }
      onDrop(YY, QY) {
        QY < FY.n && null === this.inventory.itemAt(QY) && DY(YY) && this.refill(QY, YY)
      }
      AZ() {
        const YY = [...this.pending];
        this.pending.clear();
        for (const [QY, bY] of YY) null === this.inventory.itemAt(QY) && this.refill(QY, bY)
      }
      refill(YY, QY) {
        const bY = function(YY, QY, bY, lY) {
          let HY, vY = 1 / 0;
          for (const qY of KY) {
            if (qY === QY) continue;
            const BY = lY(qY);
            if (!BY || qY < FY.n && QY !== bY) continue;
            const VY = xY(YY, BY.name);
            void 0 !== VY && VY < vY && (HY = qY, vY = VY)
          }
          return HY
        }(QY, YY, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== bY && this.inventory.swap(YY, bY)
      }
    }

    function DY(YY) {
      return !!pY(YY) || oY(YY)
    }
    var GY = bY(65624),
      AY = bY(84),
      LY = bY(1391),
      mY = bY.n(LY);
    const PY = "Lucky Clover",
      rY = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function jY(YY) {
      return rY[YY][0]
    }

    function cY(YY) {
      return BY.filter((QY => YY >= jY(QY)))
    }
    var hY = bY(438),
      wY = bY(4158),
      dY = bY(1393),
      gY = bY(1406),
      zY = bY(5098),
      iY = bY(2676),
      uY = bY(41701),
      OY = bY(1813);
    var WY = bY(4630),
      tY = bY(1418);
    const EY = {
      Basic: qY.C.whiteUiText,
      Rare: qY.C.goldUiText,
      Super: qY.C.cyanUiText
    };
    let UY = 1;

    function NY() {
      const YY = (0, wY.k)("currencyAmounts"),
        QY = null === YY || void 0 === YY ? void 0 : YY.Clovers;
      return !QY || QY.hidden ? null : (0, tY.jsx)(uY.g, {
        children: (0, tY.jsx)(IY, {
          amount: QY.amount
        })
      })
    }

    function IY(YY) {
      var QY, bY, lY;
      let {
        amount: vY
      } = YY;
      const VY = (0, dY.h)(),
        yY = (0, zY.b)(),
        [pY, ZY] = (0, HY.useState)(vY),
        [fY, CY] = (0, HY.useState)(null),
        [oY, FY] = (0, HY.useState)(0),
        [xY, KY] = (0, HY.useState)([]),
        eY = (0, HY.useRef)(vY),
        DY = (0, HY.useRef)(!1),
        GY = (0, HY.useRef)(null),
        LY = (0, gY.k)(VY, hY.n.SHOP);
      (0, HY.useEffect)((() => {
        const YY = eY.current;
        if (eY.current = vY, vY <= YY || LY) return void ZY(vY);
        const QY = yY || xY.length > 0 || (0, WY.e)() ? 0 : (bY = vY - YY, lY = !DY.current, bY <= 0 || !lY && bY < 40 ? 0 : Math.min(4, Math.ceil(bY / 30)));
        var bY, lY;
        if (DY.current = !0, cY(vY).length > cY(YY).length && FY(UY++), QY > 0) {
          const YY = [];
          for (let bY = 0; bY < QY; bY++) YY.push({
            id: UY++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * bY
          });
          KY((QY => [...QY, ...YY]))
        }
        const HY = QY > 0 ? 600 : 0;
        CY({
          id: UY++,
          delayMs: HY
        });
        const BY = performance.now() + HY;
        let VY = 0;
        const pY = QY => {
          const bY = qY.d.clamp((QY - BY) / 600, 0, 1);
          ZY(Math.round(YY + (vY - YY) * bY)), bY < 1 && (VY = requestAnimationFrame(pY))
        };
        return VY = requestAnimationFrame(pY), () => {
          cancelAnimationFrame(VY)
        }
      }), [vY, LY]);
      const rY = function(YY) {
          var QY;
          const bY = null !== (QY = BY.find((QY => YY < jY(QY)))) && void 0 !== QY ? QY : "Super";
          return {
            rarity: bY,
            progress: qY.d.clamp(YY / jY(bY), 0, 1)
          }
        }(pY),
        wY = cY(pY).at(-1);
      return (0, tY.jsxs)(tY.Fragment, {
        children: [(0, tY.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, tY.jsxs)("div", {
            className: mY()("LuckyCloverWallet", {
              Capped: wY && "Basic" !== wY
            }),
            style: wY && {
              "--luckyTierColour": EY[wY]
            },
            children: [(0, tY.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${rY.progress})`
              }
            }), oY > 0 && (0, tY.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(QY=null===fY||void 0===fY?void 0:fY.delayMs)&&void 0!==QY?QY:0}ms`
              }
            }, oY), (0, tY.jsx)("div", {
              ref: GY,
              className: mY()("LuckyCloverWalletIcon", fY && "Bounce"),
              style: {
                animationDelay: `${null!==(lY=null===fY||void 0===fY?void 0:fY.delayMs)&&void 0!==lY?lY:0}ms`
              },
              children: (0, tY.jsx)(iY.d, {
                itemName: PY,
                amount: 0
              })
            }, null !== (bY = null === fY || void 0 === fY ? void 0 : fY.id) && void 0 !== bY ? bY : 0), (0, tY.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: pY
            }), wY && (0, tY.jsx)(OY.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, AY.createPortal)(xY.map((YY => (0, tY.jsx)(sY, {
          flyer: YY,
          target: GY,
          onDone: () => {
            KY((QY => QY.filter((QY => QY.id !== YY.id))))
          }
        }, YY.id))), document.body)]
      })
    }

    function sY(YY) {
      let {
        flyer: QY,
        target: bY,
        onDone: lY
      } = YY;
      const vY = (0, HY.useRef)(null);
      return (0, HY.useEffect)((() => {
        var YY;
        const HY = null === (YY = bY.current) || void 0 === YY ? void 0 : YY.getBoundingClientRect();
        if (!vY.current || !HY) return void lY();
        const {
          x: qY,
          y: BY
        } = QY, VY = qY + 140 * (Math.random() - .5), yY = BY - 30 - 40 * Math.random(), pY = vY.current.animate([{
          transform: `translate(${qY}px, ${BY}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${VY}px, ${yY}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${HY.left}px, ${HY.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: QY.delayMs,
          fill: "backwards"
        });
        return pY.onfinish = lY, () => {
          pY.cancel()
        }
      }), []), (0, tY.jsx)("div", {
        ref: vY,
        className: "LuckyCloverFlying",
        children: (0, tY.jsx)(iY.d, {
          itemName: PY,
          amount: 0
        })
      })
    }
    var nY = bY(18);
    const MY = "luckyGearUpgradeView",
      aY = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function XY(YY) {
      var QY;
      return null !== (QY = aY[YY.split(" ")[0]]) && void 0 !== QY ? QY : "#e07bff"
    }
    class TY {
      constructor(YY, QY) {
        this.selectedSlot = YY, this.itemAt = QY, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      eZ(YY) {
        let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [bY, lY, HY] of YY) this.rings.push({
          id: this.nextId++,
          slot: bY,
          colour: XY(HY),
          until: QY + 1200
        }), bY !== this.selectedSlot() && this.unseen.set(bY, {
          from: lY,
          to: HY
        });
        this.Rp()
      }
      AZ() {
        let YY = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const QY = this.rings.filter((QY => QY.until > YY));
        let bY = QY.length !== this.rings.length;
        this.rings = QY;
        for (const [lY, {
            from: HY,
            to: vY
          }] of this.unseen) {
          const YY = this.itemAt(lY);
          (lY === this.selectedSlot() || YY !== vY && YY !== HY) && (this.unseen.delete(lY), bY = !0)
        }
        bY && this.Rp()
      }
      Rp() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, nY.n.Rp(MY, this.view)
      }
    }
    var RY = bY(1897),
      SY = bY(66002);

    function JY(YY) {
      let {
        ring: QY
      } = YY;
      const [bY, lY] = (0, HY.useState)(null);
      return (0, HY.useLayoutEffect)((() => {
        var YY, bY;
        lY(null !== (YY = null === (bY = (0, SY.c)(QY.slot)) || void 0 === bY ? void 0 : bY.getBoundingClientRect()) && void 0 !== YY ? YY : null)
      }), [QY]), bY ? (0, tY.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: bY.left,
          top: bY.top,
          width: bY.width,
          height: bY.height,
          "--ringColour": QY.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function kY(YY) {
      let {
        slot: QY
      } = YY;
      const [bY, lY] = (0, HY.useState)(null);
      return (0, HY.useLayoutEffect)((() => {
        const YY = new MutationObserver((() => {
          HY()
        }));
        let bY = null;
        const HY = () => {
          var HY, vY;
          const qY = null !== (HY = null !== (vY = document.querySelector(".BottomMiddleElements")) && void 0 !== vY ? vY : document.querySelector(".InGameUi")) && void 0 !== HY ? HY : document.body;
          qY !== bY && (YY.disconnect(), YY.observe(qY, {
            childList: !0,
            subtree: !0
          }), bY = qY), lY((0, SY.c)(QY))
        };
        return HY(), () => {
          YY.disconnect()
        }
      }), [QY]), bY ? (0, AY.createPortal)((0, tY.jsx)("div", {
        className: "LuckyGearUnseen"
      }), bY) : null
    }

    function YQ(YY) {
      let {
        controller: QY
      } = YY;
      const bY = (0, RY.f)(MY, QY.getView());
      return (0, tY.jsxs)(tY.Fragment, {
        children: [bY.rings.map((YY => (0, tY.jsx)(JY, {
          ring: YY
        }, YY.id))), bY.unseenSlots.map((YY => (0, tY.jsx)(kY, {
          slot: YY
        }, YY)))]
      })
    }
    const QQ = function(YY, QY, bY, qY) {
      let BY, {
        localPlayerId: VY
      } = qY;
      const yY = new GY.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        pY = new eY({
          itemAt: YY => BY.getItemSlot(VY, YY),
          selectedSlot: () => BY.getSelectedInventorySlotI(VY),
          swap: (YY, QY) => {
            BY.swapInventorySlots(YY, QY)
          }
        }),
        ZY = new TY((() => BY.getSelectedInventorySlotI(VY)), (YY => {
          var QY;
          return null === (QY = BY.getItemSlot(VY, YY)) || void 0 === QY ? void 0 : QY.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, vY.c)()
        },
        onCreate: YY => {
          BY = YY, yY.open(BY, (0, HY.createElement)(HY.Fragment, null, (0, HY.createElement)(NY), (0, HY.createElement)(YQ, {
            controller: ZY
          })))
        },
        onClose: () => {
          yY.close()
        },
        AZ: () => {
          pY.AZ(), ZY.AZ()
        },
        onReceivedMessageFromServer: (YY, QY) => {
          "luckyGearUpgrade" !== YY ? yY.eZ(YY, QY) : ZY.eZ(QY)
        },
        onPlayerChangeBlock: (YY, QY, bY, lY, HY, vY) => {
          "Air" !== vY && pY.onPlace(vY)
        },
        onPlayerDropItem: (YY, QY, bY, lY) => {
          pY.onDrop(QY, lY)
        },
        onPlayerAltAction: (YY, QY, bY, HY, vY, qY) => {
          if (!qY || "Mesh" !== BY.getEntityType(qY)) return;
          const VY = BY.getEntityName(qY),
            yY = Object.values(lY).find((YY => YY.name === VY));
          yY && BY.openShop(YY, !1, yY.shopTab)
        }
      }
    }
  },
  66002: (YY, QY, bY) => {
    function lY(YY) {
      return document.querySelector(`.HotBar [data-inven-idx="${YY}"]`)
    }
    bY.d(QY, {
      c: () => lY
    })
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);