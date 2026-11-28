export const id = 22;
export const ids = [22];
export const modules = {
  38177: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => gJ,
      g: () => pJ,
      h: () => SJ,
      i: () => hJ
    });
    var eJ = cJ(35462),
      sJ = cJ(3511),
      nJ = cJ(3516),
      WJ = cJ(10020),
      PJ = cJ(1532),
      xJ = cJ(45),
      FJ = cJ(56),
      iJ = cJ(1317);

    function hJ() {
      var JJ;
      return (0, PJ.h)(sJ.g, (0, sJ.z)()), (0, iJ.jsx)(iJ.Fragment, {
        children: null === (JJ = (0, sJ.z)()) || void 0 === JJ ? void 0 : JJ.content
      })
    }

    function SJ(JJ) {
      var ZJ;
      let {
        show: cJ
      } = JJ;
      (0, PJ.h)(sJ.g, (0, sJ.z)());
      const FJ = null === (ZJ = (0, sJ.z)()) || void 0 === ZJ ? void 0 : ZJ.menu;
      return (0, xJ.useEffect)((() => {
        var JJ;
        cJ || (null === FJ || void 0 === FJ || null === (JJ = FJ.onClose) || void 0 === JJ || JJ.call(FJ), (0, nJ.p)())
      }), [cJ, FJ]), (0, xJ.useEffect)((() => cJ ? (0, WJ.f)(nJ.x, nJ.h) : void 0), [cJ]), (0, iJ.jsx)(eJ.e, {
        showing: cJ,
        globallyUniqueKey: "clientGameMenu",
        children: null === FJ || void 0 === FJ ? void 0 : FJ.content
      })
    }
    const RJ = new Map,
      CJ = new Set;

    function tJ(JJ, ZJ) {
      ZJ ? RJ.set(JJ, ZJ) : RJ.delete(JJ);
      for (const cJ of CJ) cJ()
    }

    function gJ(JJ) {
      let {
        placement: ZJ = "bottom"
      } = JJ;
      const cJ = (0, xJ.useRef)(null);
      return (0, xJ.useLayoutEffect)((() => {
        const JJ = cJ.current;
        return tJ(ZJ, JJ), () => {
          RJ.get(ZJ) === JJ && tJ(ZJ, null)
        }
      }), [ZJ]), (0, iJ.jsx)("div", {
        ref: cJ,
        id: `clientGameHud-${ZJ}`,
        style: {
          display: "contents"
        }
      })
    }

    function pJ(JJ) {
      let {
        children: ZJ,
        placement: cJ = "bottom"
      } = JJ;
      const [eJ, sJ] = (0, xJ.useState)((() => {
        var JJ;
        return null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null
      }));
      return (0, xJ.useEffect)((() => {
        const JJ = () => {
          var JJ;
          sJ(null !== (JJ = RJ.get(cJ)) && void 0 !== JJ ? JJ : null)
        };
        return CJ.add(JJ), JJ(), () => {
          CJ.delete(JJ)
        }
      }), [cJ]), eJ ? (0, FJ.createPortal)(ZJ, eJ) : null
    }
  },
  35462: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ
    });
    var eJ = cJ(5345),
      sJ = cJ(5353);

    function nJ(JJ) {
      let {
        children: ZJ,
        showing: cJ,
        globallyUniqueKey: nJ,
        alwaysMountChildren: WJ = !1,
        doGameplayStartStopOnShow: PJ = !0,
        keepsMovement: xJ = !1
      } = JJ;
      return (0, sJ.c)(!0, cJ, nJ, xJ), (0, eJ.d)(PJ, cJ), cJ || WJ ? ZJ : null
    }
  },
  10020: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      e: () => nJ,
      f: () => sJ
    });
    let eJ = null;
    const sJ = function(JJ) {
        const ZJ = {
          cycle: JJ,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return eJ = ZJ, () => {
          eJ === ZJ && (eJ = null)
        }
      },
      nJ = () => {
        var JJ;
        return null !== (JJ = eJ) && void 0 !== JJ && JJ.canCycle() ? eJ.cycle : null
      }
  },
  41145: (JJ, ZJ, cJ) => {
    cJ.r(ZJ), cJ.d(ZJ, {
      default: () => oJ
    });
    const eJ = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var sJ = cJ(45),
      nJ = cJ(39516),
      WJ = cJ(378);
    const PJ = ["Basic", "Rare", "Super"];

    function xJ(JJ, ZJ) {
      return `${"Basic"===ZJ?"":`${ZJ} `}${"Simple"===JJ?"":`${JJ} `}Lucky Block`
    }
    const FJ = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((JJ => PJ.map((ZJ => [xJ(JJ, ZJ), {
      category: JJ,
      rarity: ZJ
    }])))));
    FJ.keys();

    function iJ(JJ) {
      return FJ.get(JJ)
    }
    const hJ = "Obsidian",
      SJ = ["Cobweb"],
      RJ = [...["Red", "Blue", "Green", "Yellow"].map((JJ => `${(0,WJ.Z)(JJ)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", hJ, ...SJ];

    function CJ(JJ) {
      return RJ.includes(JJ)
    }
    var tJ = cJ(640);

    function gJ(JJ, ZJ) {
      const cJ = iJ(JJ);
      if (cJ) {
        const JJ = iJ(ZJ);
        if (!JJ) return;
        const eJ = PJ.length - 1 - PJ.indexOf(JJ.rarity);
        return (JJ.category === cJ.category ? 0 : 1) * PJ.length + eJ
      }
      if (!CJ(JJ)) return;
      if (ZJ === JJ) return 0;
      const eJ = JJ => CJ(JJ) && !SJ.includes(JJ) && JJ !== hJ;
      return eJ(JJ) && eJ(ZJ) ? 1 : void 0
    }
    const pJ = [...Array.from({
      length: tJ.m - tJ.l
    }, ((JJ, ZJ) => tJ.l + ZJ)), ...Array.from({
      length: tJ.l
    }, ((JJ, ZJ) => ZJ))];
    class qJ {
      constructor(JJ) {
        this.inventory = JJ, this.pending = new Map
      }
      onPlace(JJ) {
        var ZJ;
        const cJ = this.inventory.selectedSlot(),
          eJ = this.inventory.itemAt(cJ);
        (null === eJ || void 0 === eJ ? void 0 : eJ.name) === JJ && (null !== (ZJ = eJ.amount) && void 0 !== ZJ ? ZJ : 1) <= 1 && jJ(JJ) && this.pending.set(cJ, JJ)
      }
      onDrop(JJ, ZJ) {
        ZJ < tJ.l && null === this.inventory.itemAt(ZJ) && jJ(JJ) && this.refill(ZJ, JJ)
      }
      rh() {
        const JJ = [...this.pending];
        this.pending.clear();
        for (const [ZJ, cJ] of JJ) null === this.inventory.itemAt(ZJ) && this.refill(ZJ, cJ)
      }
      refill(JJ, ZJ) {
        const cJ = function(JJ, ZJ, cJ, eJ) {
          let sJ, nJ = 1 / 0;
          for (const WJ of pJ) {
            if (WJ === ZJ) continue;
            const PJ = eJ(WJ);
            if (!PJ || WJ < tJ.l && ZJ !== cJ) continue;
            const xJ = gJ(JJ, PJ.name);
            void 0 !== xJ && xJ < nJ && (sJ = WJ, nJ = xJ)
          }
          return sJ
        }(ZJ, JJ, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== cJ && this.inventory.swap(JJ, cJ)
      }
    }

    function jJ(JJ) {
      return !!iJ(JJ) || CJ(JJ)
    }
    var IJ = cJ(3511),
      wJ = cJ(56),
      LJ = cJ(1116),
      AJ = cJ.n(LJ);
    const bJ = "Lucky Clover",
      EJ = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function HJ(JJ) {
      return EJ[JJ][0]
    }

    function aJ(JJ) {
      return PJ.filter((ZJ => JJ >= HJ(ZJ)))
    }
    var vJ = cJ(365),
      zJ = cJ(3482),
      QJ = cJ(16),
      VJ = cJ(3742),
      GJ = cJ(2072),
      kJ = cJ(38177),
      dJ = cJ(1409);
    var MJ = cJ(1317);
    const YJ = {
      Basic: WJ.L.whiteUiText,
      Rare: WJ.L.goldUiText,
      Super: WJ.L.cyanUiText
    };
    let uJ = 1;

    function OJ() {
      const JJ = (0, zJ.h)("currencyAmounts"),
        ZJ = null === JJ || void 0 === JJ ? void 0 : JJ.Clovers;
      return !ZJ || ZJ.hidden ? null : (0, MJ.jsx)(kJ.g, {
        children: (0, MJ.jsx)(KJ, {
          amount: ZJ.amount
        })
      })
    }

    function KJ(JJ) {
      var ZJ, cJ, eJ;
      let {
        amount: nJ
      } = JJ;
      const {
        openEverythingMenuName: xJ
      } = (0, QJ.n)(["openEverythingMenuName"]), FJ = (0, VJ.e)(), [iJ, hJ] = (0, sJ.useState)(nJ), [SJ, RJ] = (0, sJ.useState)(null), [CJ, tJ] = (0, sJ.useState)(0), [gJ, pJ] = (0, sJ.useState)([]), qJ = (0, sJ.useRef)(nJ), jJ = (0, sJ.useRef)(!1), IJ = (0, sJ.useRef)(null), LJ = xJ === vJ.o.SHOP;
      (0, sJ.useEffect)((() => {
        const JJ = qJ.current;
        if (qJ.current = nJ, nJ <= JJ || LJ) return void hJ(nJ);
        const ZJ = FJ || gJ.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : (cJ = nJ - JJ, eJ = !jJ.current, cJ <= 0 || !eJ && cJ < 40 ? 0 : Math.min(4, Math.ceil(cJ / 30)));
        var cJ, eJ;
        if (jJ.current = !0, aJ(nJ).length > aJ(JJ).length && tJ(uJ++), ZJ > 0) {
          const JJ = [];
          for (let cJ = 0; cJ < ZJ; cJ++) JJ.push({
            id: uJ++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * cJ
          });
          pJ((ZJ => [...ZJ, ...JJ]))
        }
        const sJ = ZJ > 0 ? 600 : 0;
        RJ({
          id: uJ++,
          delayMs: sJ
        });
        const PJ = performance.now() + sJ;
        let xJ = 0;
        const iJ = ZJ => {
          const cJ = WJ.e.clamp((ZJ - PJ) / 600, 0, 1);
          hJ(Math.round(JJ + (nJ - JJ) * cJ)), cJ < 1 && (xJ = requestAnimationFrame(iJ))
        };
        return xJ = requestAnimationFrame(iJ), () => {
          cancelAnimationFrame(xJ)
        }
      }), [nJ, LJ]);
      const EJ = function(JJ) {
          var ZJ;
          const cJ = null !== (ZJ = PJ.find((ZJ => JJ < HJ(ZJ)))) && void 0 !== ZJ ? ZJ : "Super";
          return {
            rarity: cJ,
            progress: WJ.e.clamp(JJ / HJ(cJ), 0, 1)
          }
        }(iJ),
        zJ = aJ(iJ).at(-1);
      return (0, MJ.jsxs)(MJ.Fragment, {
        children: [(0, MJ.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, MJ.jsxs)("div", {
            className: AJ()("LuckyCloverWallet", {
              Capped: zJ && "Basic" !== zJ
            }),
            style: zJ && {
              "--luckyTierColour": YJ[zJ]
            },
            children: [(0, MJ.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${EJ.progress})`
              }
            }), CJ > 0 && (0, MJ.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(ZJ=null===SJ||void 0===SJ?void 0:SJ.delayMs)&&void 0!==ZJ?ZJ:0}ms`
              }
            }, CJ), (0, MJ.jsx)("div", {
              ref: IJ,
              className: AJ()("LuckyCloverWalletIcon", SJ && "Bounce"),
              style: {
                animationDelay: `${null!==(eJ=null===SJ||void 0===SJ?void 0:SJ.delayMs)&&void 0!==eJ?eJ:0}ms`
              },
              children: (0, MJ.jsx)(GJ.b, {
                itemName: bJ,
                amount: 0
              })
            }, null !== (cJ = null === SJ || void 0 === SJ ? void 0 : SJ.id) && void 0 !== cJ ? cJ : 0), (0, MJ.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: iJ
            }), zJ && (0, MJ.jsx)(dJ.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, wJ.createPortal)(gJ.map((JJ => (0, MJ.jsx)(lJ, {
          flyer: JJ,
          target: IJ,
          onDone: () => {
            pJ((ZJ => ZJ.filter((ZJ => ZJ.id !== JJ.id))))
          }
        }, JJ.id))), document.body)]
      })
    }

    function lJ(JJ) {
      let {
        flyer: ZJ,
        target: cJ,
        onDone: eJ
      } = JJ;
      const nJ = (0, sJ.useRef)(null);
      return (0, sJ.useEffect)((() => {
        var JJ;
        const sJ = null === (JJ = cJ.current) || void 0 === JJ ? void 0 : JJ.getBoundingClientRect();
        if (!nJ.current || !sJ) return void eJ();
        const {
          x: WJ,
          y: PJ
        } = ZJ, xJ = WJ + 140 * (Math.random() - .5), FJ = PJ - 30 - 40 * Math.random(), iJ = nJ.current.animate([{
          transform: `translate(${WJ}px, ${PJ}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${xJ}px, ${FJ}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${sJ.left}px, ${sJ.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: ZJ.delayMs,
          fill: "backwards"
        });
        return iJ.onfinish = eJ, () => {
          iJ.cancel()
        }
      }), []), (0, MJ.jsx)("div", {
        ref: nJ,
        className: "LuckyCloverFlying",
        children: (0, MJ.jsx)(GJ.b, {
          itemName: bJ,
          amount: 0
        })
      })
    }
    var NJ = cJ(18);
    const yJ = "luckyGearUpgradeView",
      DJ = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function BJ(JJ) {
      var ZJ;
      return null !== (ZJ = DJ[JJ.split(" ")[0]]) && void 0 !== ZJ ? ZJ : "#e07bff"
    }
    class rJ {
      constructor(JJ, ZJ) {
        this.selectedSlot = JJ, this.itemAt = ZJ, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      yh(JJ) {
        let ZJ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [cJ, eJ, sJ] of JJ) this.rings.push({
          id: this.nextId++,
          slot: cJ,
          colour: BJ(sJ),
          until: ZJ + 1200
        }), cJ !== this.selectedSlot() && this.unseen.set(cJ, {
          from: eJ,
          to: sJ
        });
        this.ph()
      }
      rh() {
        let JJ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const ZJ = this.rings.filter((ZJ => ZJ.until > JJ));
        let cJ = ZJ.length !== this.rings.length;
        this.rings = ZJ;
        for (const [eJ, {
            from: sJ,
            to: nJ
          }] of this.unseen) {
          const JJ = this.itemAt(eJ);
          (eJ === this.selectedSlot() || JJ !== nJ && JJ !== sJ) && (this.unseen.delete(eJ), cJ = !0)
        }
        cJ && this.ph()
      }
      ph() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, NJ.j.ph(yJ, this.view)
      }
    }
    var mJ = cJ(1532);

    function fJ(JJ) {
      return document.querySelector(`.HotBar [data-inven-idx="${JJ}"]`)
    }

    function XJ(JJ) {
      let {
        ring: ZJ
      } = JJ;
      const [cJ, eJ] = (0, sJ.useState)(null);
      return (0, sJ.useLayoutEffect)((() => {
        var JJ, cJ;
        eJ(null !== (JJ = null === (cJ = fJ(ZJ.slot)) || void 0 === cJ ? void 0 : cJ.getBoundingClientRect()) && void 0 !== JJ ? JJ : null)
      }), [ZJ]), cJ ? (0, MJ.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: cJ.left,
          top: cJ.top,
          width: cJ.width,
          height: cJ.height,
          "--ringColour": ZJ.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function UJ(JJ) {
      let {
        slot: ZJ
      } = JJ;
      const [cJ, eJ] = (0, sJ.useState)(null);
      return (0, sJ.useLayoutEffect)((() => {
        const JJ = () => {
          eJ(fJ(ZJ))
        };
        JJ();
        const cJ = new MutationObserver(JJ),
          sJ = document.querySelector(".BottomMiddleElements");
        return sJ && cJ.observe(sJ, {
          childList: !0,
          subtree: !0
        }), () => {
          cJ.disconnect()
        }
      }), [ZJ]), cJ ? (0, wJ.createPortal)((0, MJ.jsx)("div", {
        className: "LuckyGearUnseen"
      }), cJ) : null
    }

    function TJ(JJ) {
      let {
        controller: ZJ
      } = JJ;
      const cJ = (0, mJ.h)(yJ, ZJ.getView());
      return (0, MJ.jsxs)(MJ.Fragment, {
        children: [cJ.rings.map((JJ => (0, MJ.jsx)(XJ, {
          ring: JJ
        }, JJ.id))), cJ.unseenSlots.map((JJ => (0, MJ.jsx)(UJ, {
          slot: JJ
        }, JJ)))]
      })
    }
    const oJ = function(JJ, ZJ, cJ, WJ) {
      let PJ, {
          localPlayerId: xJ
        } = WJ,
        FJ = null;
      const iJ = new qJ({
          itemAt: JJ => PJ.getItemSlot(xJ, JJ),
          selectedSlot: () => PJ.getSelectedInventorySlotI(xJ),
          swap: (JJ, ZJ) => {
            PJ.swapInventorySlots(JJ, ZJ)
          }
        }),
        hJ = new rJ((() => PJ.getSelectedInventorySlotI(xJ)), (JJ => {
          var ZJ;
          return null === (ZJ = PJ.getItemSlot(xJ, JJ)) || void 0 === ZJ ? void 0 : ZJ.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, nJ.d)()
        },
        onCreate: JJ => {
          PJ = JJ, FJ = (0, IJ.P)((0, sJ.createElement)(sJ.Fragment, null, (0, sJ.createElement)(OJ), (0, sJ.createElement)(TJ, {
            controller: hJ
          })))
        },
        onClose: () => {
          var JJ;
          null === (JJ = FJ) || void 0 === JJ || JJ()
        },
        rh: () => {
          iJ.rh(), hJ.rh()
        },
        onReceivedMessageFromServer: (JJ, ZJ) => {
          "luckyGearUpgrade" === JJ && hJ.yh(ZJ)
        },
        onPlayerChangeBlock: (JJ, ZJ, cJ, eJ, sJ, nJ) => {
          "Air" !== nJ && iJ.onPlace(nJ)
        },
        onPlayerDropItem: (JJ, ZJ, cJ, eJ) => {
          iJ.onDrop(ZJ, eJ)
        },
        onPlayerAltAction: (JJ, ZJ, cJ, sJ, nJ, WJ) => {
          if (!WJ || "Mesh" !== PJ.getEntityType(WJ)) return;
          const xJ = PJ.getEntityName(WJ),
            FJ = Object.values(eJ).find((JJ => JJ.name === xJ));
          FJ && PJ.openShop(JJ, !1, FJ.shopTab)
        }
      }
    }
  },
  39516: (JJ, ZJ, cJ) => {
    cJ.d(ZJ, {
      d: () => PJ
    });
    var eJ = cJ(378),
      sJ = cJ(38413),
      nJ = cJ(5276);
    const WJ = ["Leaf Bed", "_Leaf Bed Head", ...eJ.Wc.flatMap((JJ => [`${JJ} Bed`, `_${JJ} Bed Head`, `${JJ} Strongbed`, `_${JJ} Strongbed Head`]))];

    function PJ() {
      let JJ;
      return {
        onCreate(ZJ) {
          JJ = ZJ
        },
        altVetoBlocks: WJ,
        onPlayerAttemptAltAction(ZJ, cJ, eJ, WJ, PJ, xJ) {
          var FJ;
          if ((0, sJ.d)(JJ.getMetaInfo(PJ).rootName) && !JJ.isEntityInteractable(xJ) && (0, nJ.d)(null === (FJ = JJ.EcJ(ZJ)) || void 0 === FJ ? void 0 : FJ.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38413: (JJ, ZJ, cJ) => {
    function eJ(JJ) {
      return JJ.includes("Leaf Bed")
    }

    function sJ(JJ) {
      return / Bed(?: Head)?(?:\||$)/.test(JJ) && !eJ(JJ)
    }

    function nJ(JJ) {
      return JJ.includes(" Strongbed")
    }

    function WJ(JJ) {
      return eJ(JJ) || sJ(JJ) || nJ(JJ)
    }
    cJ.d(ZJ, {
      d: () => WJ,
      f: () => eJ,
      g: () => nJ,
      j: () => sJ
    })
  }
};
Object.freeze(modules);
for (const JJ in modules) Object.freeze(modules[JJ]);