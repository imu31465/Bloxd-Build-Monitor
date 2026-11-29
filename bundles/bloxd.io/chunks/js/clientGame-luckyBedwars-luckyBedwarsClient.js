export const id = 22;
export const ids = [22];
export const modules = {
  38128: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => eX,
      c: () => bX,
      d: () => hX,
      e: () => dX
    });
    var fX = CX(35490),
      aX = CX(3483),
      nX = CX(3490),
      AX = CX(9891),
      oX = CX(1585),
      iX = CX(58),
      LX = CX(82),
      cX = CX(1373);

    function dX() {
      var XX;
      return (0, oX.d)(aX.f, (0, aX.v)()), (0, cX.jsx)(cX.Fragment, {
        children: null === (XX = (0, aX.v)()) || void 0 === XX ? void 0 : XX.content
      })
    }

    function hX(XX) {
      var RX;
      let {
        show: CX
      } = XX;
      (0, oX.d)(aX.f, (0, aX.v)());
      const LX = null === (RX = (0, aX.v)()) || void 0 === RX ? void 0 : RX.menu;
      return (0, iX.useEffect)((() => {
        var XX;
        CX || (null === LX || void 0 === LX || null === (XX = LX.onClose) || void 0 === XX || XX.call(LX), (0, nX.r)())
      }), [CX, LX]), (0, iX.useEffect)((() => CX ? (0, AX.e)(nX.A, nX.f) : void 0), [CX]), (0, cX.jsx)(fX.d, {
        showing: CX,
        globallyUniqueKey: "clientGameMenu",
        children: null === LX || void 0 === LX ? void 0 : LX.content
      })
    }
    const PX = new Map,
      GX = new Set;

    function NX(XX, RX) {
      RX ? PX.set(XX, RX) : PX.delete(XX);
      for (const CX of GX) CX()
    }

    function eX(XX) {
      let {
        placement: RX = "bottom"
      } = XX;
      const CX = (0, iX.useRef)(null);
      return (0, iX.useLayoutEffect)((() => {
        const XX = CX.current;
        return NX(RX, XX), () => {
          PX.get(RX) === XX && NX(RX, null)
        }
      }), [RX]), (0, cX.jsx)("div", {
        ref: CX,
        id: `clientGameHud-${RX}`,
        style: {
          display: "contents"
        }
      })
    }

    function bX(XX) {
      let {
        children: RX,
        placement: CX = "bottom"
      } = XX;
      const [fX, aX] = (0, iX.useState)((() => {
        var XX;
        return null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null
      }));
      return (0, iX.useEffect)((() => {
        const XX = () => {
          var XX;
          aX(null !== (XX = PX.get(CX)) && void 0 !== XX ? XX : null)
        };
        return GX.add(XX), XX(), () => {
          GX.delete(XX)
        }
      }), [CX]), fX ? (0, LX.createPortal)(RX, fX) : null
    }
  },
  35490: (XX, RX, CX) => {
    CX.d(RX, {
      d: () => nX
    });
    var fX = CX(5237),
      aX = CX(5241);

    function nX(XX) {
      let {
        children: RX,
        showing: CX,
        globallyUniqueKey: nX,
        alwaysMountChildren: AX = !1,
        doGameplayStartStopOnShow: oX = !0,
        keepsMovement: iX = !1
      } = XX;
      return (0, aX.d)(!0, CX, nX, iX), (0, fX.e)(oX, CX), CX || AX ? RX : null
    }
  },
  9891: (XX, RX, CX) => {
    CX.d(RX, {
      c: () => nX,
      e: () => aX
    });
    let fX = null;
    const aX = function(XX) {
        const RX = {
          cycle: XX,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fX = RX, () => {
          fX === RX && (fX = null)
        }
      },
      nX = () => {
        var XX;
        return null !== (XX = fX) && void 0 !== XX && XX.canCycle() ? fX.cycle : null
      }
  },
  41180: (XX, RX, CX) => {
    CX.r(RX), CX.d(RX, {
      default: () => rX
    });
    const fX = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var aX = CX(58),
      nX = CX(39558),
      AX = CX(395);
    const oX = ["Basic", "Rare", "Super"];

    function iX(XX, RX) {
      return `${"Basic"===RX?"":`${RX} `}${"Simple"===XX?"":`${XX} `}Lucky Block`
    }
    const LX = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((XX => oX.map((RX => [iX(XX, RX), {
      category: XX,
      rarity: RX
    }])))));
    LX.keys();

    function cX(XX) {
      return LX.get(XX)
    }
    const dX = "Obsidian",
      hX = ["Cobweb"],
      PX = [...["Red", "Blue", "Green", "Yellow"].map((XX => `${(0,AX.jb)(XX)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", dX, ...hX];

    function GX(XX) {
      return PX.includes(XX)
    }
    var NX = CX(685);

    function eX(XX, RX) {
      const CX = cX(XX);
      if (CX) {
        const XX = cX(RX);
        if (!XX) return;
        const fX = oX.length - 1 - oX.indexOf(XX.rarity);
        return (XX.category === CX.category ? 0 : 1) * oX.length + fX
      }
      if (!GX(XX)) return;
      if (RX === XX) return 0;
      const fX = XX => GX(XX) && !hX.includes(XX) && XX !== dX;
      return fX(XX) && fX(RX) ? 1 : void 0
    }
    const bX = [...Array.from({
      length: NX.p - NX.m
    }, ((XX, RX) => NX.m + RX)), ...Array.from({
      length: NX.m
    }, ((XX, RX) => RX))];
    class QX {
      constructor(XX) {
        this.inventory = XX, this.pending = new Map
      }
      onPlace(XX) {
        var RX;
        const CX = this.inventory.selectedSlot(),
          fX = this.inventory.itemAt(CX);
        (null === fX || void 0 === fX ? void 0 : fX.name) === XX && (null !== (RX = fX.amount) && void 0 !== RX ? RX : 1) <= 1 && TX(XX) && this.pending.set(CX, XX)
      }
      onDrop(XX, RX) {
        RX < NX.m && null === this.inventory.itemAt(RX) && TX(XX) && this.refill(RX, XX)
      }
      Id() {
        const XX = [...this.pending];
        this.pending.clear();
        for (const [RX, CX] of XX) null === this.inventory.itemAt(RX) && this.refill(RX, CX)
      }
      refill(XX, RX) {
        const CX = function(XX, RX, CX, fX) {
          let aX, nX = 1 / 0;
          for (const AX of bX) {
            if (AX === RX) continue;
            const oX = fX(AX);
            if (!oX || AX < NX.m && RX !== CX) continue;
            const iX = eX(XX, oX.name);
            void 0 !== iX && iX < nX && (aX = AX, nX = iX)
          }
          return aX
        }(RX, XX, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== CX && this.inventory.swap(XX, CX)
      }
    }

    function TX(XX) {
      return !!cX(XX) || GX(XX)
    }
    var uX = CX(3483),
      jX = CX(82),
      SX = CX(1189),
      zX = CX.n(SX);
    const WX = "Lucky Clover",
      ZX = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function JX(XX) {
      return ZX[XX][0]
    }

    function pX(XX) {
      return oX.filter((RX => XX >= JX(RX)))
    }
    var BX = CX(381),
      VX = CX(3460),
      MX = CX(23),
      UX = CX(3692),
      FX = CX(2124),
      xX = CX(38128),
      yX = CX(1482);
    var kX = CX(1373);
    const mX = {
      Basic: AX.T.whiteUiText,
      Rare: AX.T.goldUiText,
      Super: AX.T.cyanUiText
    };
    let vX = 1;

    function KX() {
      const XX = (0, VX.k)("currencyAmounts"),
        RX = null === XX || void 0 === XX ? void 0 : XX.Clovers;
      return !RX || RX.hidden ? null : (0, kX.jsx)(xX.c, {
        children: (0, kX.jsx)(qX, {
          amount: RX.amount
        })
      })
    }

    function qX(XX) {
      var RX, CX, fX;
      let {
        amount: nX
      } = XX;
      const {
        openEverythingMenuName: iX
      } = (0, MX.n)(["openEverythingMenuName"]), LX = (0, UX.e)(), [cX, dX] = (0, aX.useState)(nX), [hX, PX] = (0, aX.useState)(null), [GX, NX] = (0, aX.useState)(0), [eX, bX] = (0, aX.useState)([]), QX = (0, aX.useRef)(nX), TX = (0, aX.useRef)(!1), uX = (0, aX.useRef)(null), SX = iX === BX.p.SHOP;
      (0, aX.useEffect)((() => {
        const XX = QX.current;
        if (QX.current = nX, nX <= XX || SX) return void dX(nX);
        const RX = LX || eX.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : (CX = nX - XX, fX = !TX.current, CX <= 0 || !fX && CX < 40 ? 0 : Math.min(4, Math.ceil(CX / 30)));
        var CX, fX;
        if (TX.current = !0, pX(nX).length > pX(XX).length && NX(vX++), RX > 0) {
          const XX = [];
          for (let CX = 0; CX < RX; CX++) XX.push({
            id: vX++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * CX
          });
          bX((RX => [...RX, ...XX]))
        }
        const aX = RX > 0 ? 600 : 0;
        PX({
          id: vX++,
          delayMs: aX
        });
        const oX = performance.now() + aX;
        let iX = 0;
        const cX = RX => {
          const CX = AX.e.clamp((RX - oX) / 600, 0, 1);
          dX(Math.round(XX + (nX - XX) * CX)), CX < 1 && (iX = requestAnimationFrame(cX))
        };
        return iX = requestAnimationFrame(cX), () => {
          cancelAnimationFrame(iX)
        }
      }), [nX, SX]);
      const ZX = function(XX) {
          var RX;
          const CX = null !== (RX = oX.find((RX => XX < JX(RX)))) && void 0 !== RX ? RX : "Super";
          return {
            rarity: CX,
            progress: AX.e.clamp(XX / JX(CX), 0, 1)
          }
        }(cX),
        VX = pX(cX).at(-1);
      return (0, kX.jsxs)(kX.Fragment, {
        children: [(0, kX.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, kX.jsxs)("div", {
            className: zX()("LuckyCloverWallet", {
              Capped: VX && "Basic" !== VX
            }),
            style: VX && {
              "--luckyTierColour": mX[VX]
            },
            children: [(0, kX.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ZX.progress})`
              }
            }), GX > 0 && (0, kX.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(RX=null===hX||void 0===hX?void 0:hX.delayMs)&&void 0!==RX?RX:0}ms`
              }
            }, GX), (0, kX.jsx)("div", {
              ref: uX,
              className: zX()("LuckyCloverWalletIcon", hX && "Bounce"),
              style: {
                animationDelay: `${null!==(fX=null===hX||void 0===hX?void 0:hX.delayMs)&&void 0!==fX?fX:0}ms`
              },
              children: (0, kX.jsx)(FX.b, {
                itemName: WX,
                amount: 0
              })
            }, null !== (CX = null === hX || void 0 === hX ? void 0 : hX.id) && void 0 !== CX ? CX : 0), (0, kX.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: cX
            }), VX && (0, kX.jsx)(yX.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, jX.createPortal)(eX.map((XX => (0, kX.jsx)(lX, {
          flyer: XX,
          target: uX,
          onDone: () => {
            bX((RX => RX.filter((RX => RX.id !== XX.id))))
          }
        }, XX.id))), document.body)]
      })
    }

    function lX(XX) {
      let {
        flyer: RX,
        target: CX,
        onDone: fX
      } = XX;
      const nX = (0, aX.useRef)(null);
      return (0, aX.useEffect)((() => {
        var XX;
        const aX = null === (XX = CX.current) || void 0 === XX ? void 0 : XX.getBoundingClientRect();
        if (!nX.current || !aX) return void fX();
        const {
          x: AX,
          y: oX
        } = RX, iX = AX + 140 * (Math.random() - .5), LX = oX - 30 - 40 * Math.random(), cX = nX.current.animate([{
          transform: `translate(${AX}px, ${oX}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${iX}px, ${LX}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${aX.left}px, ${aX.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: RX.delayMs,
          fill: "backwards"
        });
        return cX.onfinish = fX, () => {
          cX.cancel()
        }
      }), []), (0, kX.jsx)("div", {
        ref: nX,
        className: "LuckyCloverFlying",
        children: (0, kX.jsx)(FX.b, {
          itemName: WX,
          amount: 0
        })
      })
    }
    var YX = CX(27);
    const DX = "luckyGearUpgradeView",
      IX = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function wX(XX) {
      var RX;
      return null !== (RX = IX[XX.split(" ")[0]]) && void 0 !== RX ? RX : "#e07bff"
    }
    class HX {
      constructor(XX, RX) {
        this.selectedSlot = XX, this.itemAt = RX, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      ld(XX) {
        let RX = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [CX, fX, aX] of XX) this.rings.push({
          id: this.nextId++,
          slot: CX,
          colour: wX(aX),
          until: RX + 1200
        }), CX !== this.selectedSlot() && this.unseen.set(CX, {
          from: fX,
          to: aX
        });
        this.ed()
      }
      Id() {
        let XX = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const RX = this.rings.filter((RX => RX.until > XX));
        let CX = RX.length !== this.rings.length;
        this.rings = RX;
        for (const [fX, {
            from: aX,
            to: nX
          }] of this.unseen) {
          const XX = this.itemAt(fX);
          (fX === this.selectedSlot() || XX !== nX && XX !== aX) && (this.unseen.delete(fX), CX = !0)
        }
        CX && this.ed()
      }
      ed() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, YX.j.ed(DX, this.view)
      }
    }
    var sX = CX(1585);

    function OX(XX) {
      return document.querySelector(`.HotBar [data-inven-idx="${XX}"]`)
    }

    function gX(XX) {
      let {
        ring: RX
      } = XX;
      const [CX, fX] = (0, aX.useState)(null);
      return (0, aX.useLayoutEffect)((() => {
        var XX, CX;
        fX(null !== (XX = null === (CX = OX(RX.slot)) || void 0 === CX ? void 0 : CX.getBoundingClientRect()) && void 0 !== XX ? XX : null)
      }), [RX]), CX ? (0, kX.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: CX.left,
          top: CX.top,
          width: CX.width,
          height: CX.height,
          "--ringColour": RX.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function EX(XX) {
      let {
        slot: RX
      } = XX;
      const [CX, fX] = (0, aX.useState)(null);
      return (0, aX.useLayoutEffect)((() => {
        const XX = () => {
          fX(OX(RX))
        };
        XX();
        const CX = new MutationObserver(XX),
          aX = document.querySelector(".BottomMiddleElements");
        return aX && CX.observe(aX, {
          childList: !0,
          subtree: !0
        }), () => {
          CX.disconnect()
        }
      }), [RX]), CX ? (0, jX.createPortal)((0, kX.jsx)("div", {
        className: "LuckyGearUnseen"
      }), CX) : null
    }

    function tX(XX) {
      let {
        controller: RX
      } = XX;
      const CX = (0, sX.d)(DX, RX.getView());
      return (0, kX.jsxs)(kX.Fragment, {
        children: [CX.rings.map((XX => (0, kX.jsx)(gX, {
          ring: XX
        }, XX.id))), CX.unseenSlots.map((XX => (0, kX.jsx)(EX, {
          slot: XX
        }, XX)))]
      })
    }
    const rX = function(XX, RX, CX, AX) {
      let oX, {
          localPlayerId: iX
        } = AX,
        LX = null;
      const cX = new QX({
          itemAt: XX => oX.getItemSlot(iX, XX),
          selectedSlot: () => oX.getSelectedInventorySlotI(iX),
          swap: (XX, RX) => {
            oX.swapInventorySlots(XX, RX)
          }
        }),
        dX = new HX((() => oX.getSelectedInventorySlotI(iX)), (XX => {
          var RX;
          return null === (RX = oX.getItemSlot(iX, XX)) || void 0 === RX ? void 0 : RX.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, nX.b)()
        },
        onCreate: XX => {
          oX = XX, LX = (0, uX.J)((0, aX.createElement)(aX.Fragment, null, (0, aX.createElement)(KX), (0, aX.createElement)(tX, {
            controller: dX
          })))
        },
        onClose: () => {
          var XX;
          null === (XX = LX) || void 0 === XX || XX()
        },
        Id: () => {
          cX.Id(), dX.Id()
        },
        onReceivedMessageFromServer: (XX, RX) => {
          "luckyGearUpgrade" === XX && dX.ld(RX)
        },
        onPlayerChangeBlock: (XX, RX, CX, fX, aX, nX) => {
          "Air" !== nX && cX.onPlace(nX)
        },
        onPlayerDropItem: (XX, RX, CX, fX) => {
          cX.onDrop(RX, fX)
        },
        onPlayerAltAction: (XX, RX, CX, aX, nX, AX) => {
          if (!AX || "Mesh" !== oX.getEntityType(AX)) return;
          const iX = oX.getEntityName(AX),
            LX = Object.values(fX).find((XX => XX.name === iX));
          LX && oX.openShop(XX, !1, LX.shopTab)
        }
      }
    }
  },
  39558: (XX, RX, CX) => {
    CX.d(RX, {
      b: () => oX
    });
    var fX = CX(395),
      aX = CX(38396),
      nX = CX(5164);
    const AX = ["Leaf Bed", "_Leaf Bed Head", ...fX.ed.flatMap((XX => [`${XX} Bed`, `_${XX} Bed Head`, `${XX} Strongbed`, `_${XX} Strongbed Head`]))];

    function oX() {
      let XX;
      return {
        onCreate(RX) {
          XX = RX
        },
        altVetoBlocks: AX,
        onPlayerAttemptAltAction(RX, CX, fX, AX, oX, iX) {
          var LX;
          if ((0, aX.e)(XX.getMetaInfo(oX).rootName) && !XX.isEntityInteractable(iX) && (0, nX.h)(null === (LX = XX.ACX(RX)) || void 0 === LX ? void 0 : LX.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38396: (XX, RX, CX) => {
    function fX(XX) {
      return XX.includes("Leaf Bed")
    }

    function aX(XX) {
      return / Bed(?: Head)?(?:\||$)/.test(XX) && !fX(XX)
    }

    function nX(XX) {
      return XX.includes(" Strongbed")
    }

    function AX(XX) {
      return fX(XX) || aX(XX) || nX(XX)
    }
    CX.d(RX, {
      e: () => AX,
      g: () => fX,
      h: () => nX,
      j: () => aX
    })
  }
};
Object.freeze(modules);
for (const XX in modules) Object.freeze(modules[XX]);