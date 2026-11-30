export const id = 22;
export const ids = [22];
export const modules = {
  38756: (CC, DC, lC) => {
    lC.d(DC, {
      b: () => yC,
      f: () => iC,
      j: () => hC,
      m: () => cC
    });
    var oC = lC(35823),
      aC = lC(3597),
      PC = lC(3603),
      AC = lC(10116),
      KC = lC(1692),
      LC = lC(81),
      vC = lC(100),
      bC = lC(1431);

    function cC() {
      var CC;
      return (0, KC.k)(aC.g, (0, aC.w)()), (0, bC.jsx)(bC.Fragment, {
        children: null === (CC = (0, aC.w)()) || void 0 === CC ? void 0 : CC.content
      })
    }

    function hC(CC) {
      var DC;
      let {
        show: lC
      } = CC;
      (0, KC.k)(aC.g, (0, aC.w)());
      const vC = null === (DC = (0, aC.w)()) || void 0 === DC ? void 0 : DC.menu;
      return (0, LC.useEffect)((() => {
        var CC;
        lC || (null === vC || void 0 === vC || null === (CC = vC.onClose) || void 0 === CC || CC.call(vC), (0, PC.q)())
      }), [lC, vC]), (0, LC.useEffect)((() => lC ? (0, AC.g)(PC.B, PC.i) : void 0), [lC]), (0, bC.jsx)(oC.e, {
        showing: lC,
        globallyUniqueKey: "clientGameMenu",
        children: null === vC || void 0 === vC ? void 0 : vC.content
      })
    }
    const kC = new Map,
      QC = new Set;

    function rC(CC, DC) {
      DC ? kC.set(CC, DC) : kC.delete(CC);
      for (const lC of QC) lC()
    }

    function yC(CC) {
      let {
        placement: DC = "bottom"
      } = CC;
      const lC = (0, LC.useRef)(null);
      return (0, LC.useLayoutEffect)((() => {
        const CC = lC.current;
        return rC(DC, CC), () => {
          kC.get(DC) === CC && rC(DC, null)
        }
      }), [DC]), (0, bC.jsx)("div", {
        ref: lC,
        id: `clientGameHud-${DC}`,
        style: {
          display: "contents"
        }
      })
    }

    function iC(CC) {
      let {
        children: DC,
        placement: lC = "bottom"
      } = CC;
      const [oC, aC] = (0, LC.useState)((() => {
        var CC;
        return null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null
      }));
      return (0, LC.useEffect)((() => {
        const CC = () => {
          var CC;
          aC(null !== (CC = kC.get(lC)) && void 0 !== CC ? CC : null)
        };
        return QC.add(CC), CC(), () => {
          QC.delete(CC)
        }
      }), [lC]), oC ? (0, vC.createPortal)(DC, oC) : null
    }
  },
  35823: (CC, DC, lC) => {
    lC.d(DC, {
      e: () => PC
    });
    var oC = lC(5590),
      aC = lC(5593);

    function PC(CC) {
      let {
        children: DC,
        showing: lC,
        globallyUniqueKey: PC,
        alwaysMountChildren: AC = !1,
        doGameplayStartStopOnShow: KC = !0,
        keepsMovement: LC = !1
      } = CC;
      return (0, aC.c)(!0, lC, PC, LC), (0, oC.c)(KC, lC), lC || AC ? DC : null
    }
  },
  10116: (CC, DC, lC) => {
    lC.d(DC, {
      c: () => PC,
      g: () => aC
    });
    let oC = null;
    const aC = function(CC) {
        const DC = {
          cycle: CC,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return oC = DC, () => {
          oC === DC && (oC = null)
        }
      },
      PC = () => {
        var CC;
        return null !== (CC = oC) && void 0 !== CC && CC.canCycle() ? oC.cycle : null
      }
  },
  41696: (CC, DC, lC) => {
    lC.r(DC), lC.d(DC, {
      default: () => pC
    });
    const oC = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var aC = lC(81),
      PC = lC(40117),
      AC = lC(382);
    const KC = ["Basic", "Rare", "Super"];

    function LC(CC, DC) {
      return `${"Basic"===DC?"":`${DC} `}${"Simple"===CC?"":`${CC} `}Lucky Block`
    }
    const vC = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((CC => KC.map((DC => [LC(CC, DC), {
      category: CC,
      rarity: DC
    }])))));
    vC.keys();

    function bC(CC) {
      return vC.get(CC)
    }
    const cC = "Obsidian",
      hC = ["Cobweb"],
      kC = [...["Red", "Blue", "Green", "Yellow"].map((CC => `${(0,AC.W)(CC)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", cC, ...hC];

    function QC(CC) {
      return kC.includes(CC)
    }
    var rC = lC(702);

    function yC(CC, DC) {
      const lC = bC(CC);
      if (lC) {
        const CC = bC(DC);
        if (!CC) return;
        const oC = KC.length - 1 - KC.indexOf(CC.rarity);
        return (CC.category === lC.category ? 0 : 1) * KC.length + oC
      }
      if (!QC(CC)) return;
      if (DC === CC) return 0;
      const oC = CC => QC(CC) && !hC.includes(CC) && CC !== cC;
      return oC(CC) && oC(DC) ? 1 : void 0
    }
    const iC = [...Array.from({
      length: rC.r - rC.o
    }, ((CC, DC) => rC.o + DC)), ...Array.from({
      length: rC.o
    }, ((CC, DC) => DC))];
    class XC {
      constructor(CC) {
        this.inventory = CC, this.pending = new Map
      }
      onPlace(CC) {
        var DC;
        const lC = this.inventory.selectedSlot(),
          oC = this.inventory.itemAt(lC);
        (null === oC || void 0 === oC ? void 0 : oC.name) === CC && (null !== (DC = oC.amount) && void 0 !== DC ? DC : 1) <= 1 && RC(CC) && this.pending.set(lC, CC)
      }
      onDrop(CC, DC) {
        DC < rC.o && null === this.inventory.itemAt(DC) && RC(CC) && this.refill(DC, CC)
      }
      jc() {
        const CC = [...this.pending];
        this.pending.clear();
        for (const [DC, lC] of CC) null === this.inventory.itemAt(DC) && this.refill(DC, lC)
      }
      refill(CC, DC) {
        const lC = function(CC, DC, lC, oC) {
          let aC, PC = 1 / 0;
          for (const AC of iC) {
            if (AC === DC) continue;
            const KC = oC(AC);
            if (!KC || AC < rC.o && DC !== lC) continue;
            const LC = yC(CC, KC.name);
            void 0 !== LC && LC < PC && (aC = AC, PC = LC)
          }
          return aC
        }(DC, CC, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== lC && this.inventory.swap(CC, lC)
      }
    }

    function RC(CC) {
      return !!bC(CC) || QC(CC)
    }
    var EC = lC(3597),
      xC = lC(100),
      nC = lC(1214),
      wC = lC.n(nC);
    const uC = "Lucky Clover",
      jC = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function SC(CC) {
      return jC[CC][0]
    }

    function BC(CC) {
      return KC.filter((DC => CC >= SC(DC)))
    }
    var sC = lC(368),
      ZC = lC(3564),
      UC = lC(22),
      TC = lC(3875),
      dC = lC(2203),
      MC = lC(38756),
      IC = lC(1581);
    var eC = lC(1431);
    const qC = {
      Basic: AC.I.whiteUiText,
      Rare: AC.I.goldUiText,
      Super: AC.I.cyanUiText
    };
    let tC = 1;

    function FC() {
      const CC = (0, ZC.h)("currencyAmounts"),
        DC = null === CC || void 0 === CC ? void 0 : CC.Clovers;
      return !DC || DC.hidden ? null : (0, eC.jsx)(MC.f, {
        children: (0, eC.jsx)(JC, {
          amount: DC.amount
        })
      })
    }

    function JC(CC) {
      var DC, lC, oC;
      let {
        amount: PC
      } = CC;
      const {
        openEverythingMenuName: LC
      } = (0, UC.n)(["openEverythingMenuName"]), vC = (0, TC.c)(), [bC, cC] = (0, aC.useState)(PC), [hC, kC] = (0, aC.useState)(null), [QC, rC] = (0, aC.useState)(0), [yC, iC] = (0, aC.useState)([]), XC = (0, aC.useRef)(PC), RC = (0, aC.useRef)(!1), EC = (0, aC.useRef)(null), nC = LC === sC.n.SHOP;
      (0, aC.useEffect)((() => {
        const CC = XC.current;
        if (XC.current = PC, PC <= CC || nC) return void cC(PC);
        const DC = vC || yC.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : (lC = PC - CC, oC = !RC.current, lC <= 0 || !oC && lC < 40 ? 0 : Math.min(4, Math.ceil(lC / 30)));
        var lC, oC;
        if (RC.current = !0, BC(PC).length > BC(CC).length && rC(tC++), DC > 0) {
          const CC = [];
          for (let lC = 0; lC < DC; lC++) CC.push({
            id: tC++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * lC
          });
          iC((DC => [...DC, ...CC]))
        }
        const aC = DC > 0 ? 600 : 0;
        kC({
          id: tC++,
          delayMs: aC
        });
        const KC = performance.now() + aC;
        let LC = 0;
        const bC = DC => {
          const lC = AC.d.clamp((DC - KC) / 600, 0, 1);
          cC(Math.round(CC + (PC - CC) * lC)), lC < 1 && (LC = requestAnimationFrame(bC))
        };
        return LC = requestAnimationFrame(bC), () => {
          cancelAnimationFrame(LC)
        }
      }), [PC, nC]);
      const jC = function(CC) {
          var DC;
          const lC = null !== (DC = KC.find((DC => CC < SC(DC)))) && void 0 !== DC ? DC : "Super";
          return {
            rarity: lC,
            progress: AC.d.clamp(CC / SC(lC), 0, 1)
          }
        }(bC),
        ZC = BC(bC).at(-1);
      return (0, eC.jsxs)(eC.Fragment, {
        children: [(0, eC.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, eC.jsxs)("div", {
            className: wC()("LuckyCloverWallet", {
              Capped: ZC && "Basic" !== ZC
            }),
            style: ZC && {
              "--luckyTierColour": qC[ZC]
            },
            children: [(0, eC.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${jC.progress})`
              }
            }), QC > 0 && (0, eC.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(DC=null===hC||void 0===hC?void 0:hC.delayMs)&&void 0!==DC?DC:0}ms`
              }
            }, QC), (0, eC.jsx)("div", {
              ref: EC,
              className: wC()("LuckyCloverWalletIcon", hC && "Bounce"),
              style: {
                animationDelay: `${null!==(oC=null===hC||void 0===hC?void 0:hC.delayMs)&&void 0!==oC?oC:0}ms`
              },
              children: (0, eC.jsx)(dC.c, {
                itemName: uC,
                amount: 0
              })
            }, null !== (lC = null === hC || void 0 === hC ? void 0 : hC.id) && void 0 !== lC ? lC : 0), (0, eC.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: bC
            }), ZC && (0, eC.jsx)(IC.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, xC.createPortal)(yC.map((CC => (0, eC.jsx)(OC, {
          flyer: CC,
          target: EC,
          onDone: () => {
            iC((DC => DC.filter((DC => DC.id !== CC.id))))
          }
        }, CC.id))), document.body)]
      })
    }

    function OC(CC) {
      let {
        flyer: DC,
        target: lC,
        onDone: oC
      } = CC;
      const PC = (0, aC.useRef)(null);
      return (0, aC.useEffect)((() => {
        var CC;
        const aC = null === (CC = lC.current) || void 0 === CC ? void 0 : CC.getBoundingClientRect();
        if (!PC.current || !aC) return void oC();
        const {
          x: AC,
          y: KC
        } = DC, LC = AC + 140 * (Math.random() - .5), vC = KC - 30 - 40 * Math.random(), bC = PC.current.animate([{
          transform: `translate(${AC}px, ${KC}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${LC}px, ${vC}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${aC.left}px, ${aC.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: DC.delayMs,
          fill: "backwards"
        });
        return bC.onfinish = oC, () => {
          bC.cancel()
        }
      }), []), (0, eC.jsx)("div", {
        ref: PC,
        className: "LuckyCloverFlying",
        children: (0, eC.jsx)(dC.c, {
          itemName: uC,
          amount: 0
        })
      })
    }
    var VC = lC(29);
    const HC = "luckyGearUpgradeView",
      WC = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function mC(CC) {
      var DC;
      return null !== (DC = WC[CC.split(" ")[0]]) && void 0 !== DC ? DC : "#e07bff"
    }
    class fC {
      constructor(CC, DC) {
        this.selectedSlot = CC, this.itemAt = DC, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      nc(CC) {
        let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [lC, oC, aC] of CC) this.rings.push({
          id: this.nextId++,
          slot: lC,
          colour: mC(aC),
          until: DC + 1200
        }), lC !== this.selectedSlot() && this.unseen.set(lC, {
          from: oC,
          to: aC
        });
        this.zb()
      }
      jc() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const DC = this.rings.filter((DC => DC.until > CC));
        let lC = DC.length !== this.rings.length;
        this.rings = DC;
        for (const [oC, {
            from: aC,
            to: PC
          }] of this.unseen) {
          const CC = this.itemAt(oC);
          (oC === this.selectedSlot() || CC !== PC && CC !== aC) && (this.unseen.delete(oC), lC = !0)
        }
        lC && this.zb()
      }
      zb() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, VC.h.zb(HC, this.view)
      }
    }
    var GC = lC(1692);

    function gC(CC) {
      return document.querySelector(`.HotBar [data-inven-idx="${CC}"]`)
    }

    function zC(CC) {
      let {
        ring: DC
      } = CC;
      const [lC, oC] = (0, aC.useState)(null);
      return (0, aC.useLayoutEffect)((() => {
        var CC, lC;
        oC(null !== (CC = null === (lC = gC(DC.slot)) || void 0 === lC ? void 0 : lC.getBoundingClientRect()) && void 0 !== CC ? CC : null)
      }), [DC]), lC ? (0, eC.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: lC.left,
          top: lC.top,
          width: lC.width,
          height: lC.height,
          "--ringColour": DC.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function YC(CC) {
      let {
        slot: DC
      } = CC;
      const [lC, oC] = (0, aC.useState)(null);
      return (0, aC.useLayoutEffect)((() => {
        const CC = new MutationObserver((() => {
          aC()
        }));
        let lC = null;
        const aC = () => {
          var aC, PC;
          const AC = null !== (aC = null !== (PC = document.querySelector(".BottomMiddleElements")) && void 0 !== PC ? PC : document.querySelector(".InGameUi")) && void 0 !== aC ? aC : document.body;
          AC !== lC && (CC.disconnect(), CC.observe(AC, {
            childList: !0,
            subtree: !0
          }), lC = AC), oC(gC(DC))
        };
        return aC(), () => {
          CC.disconnect()
        }
      }), [DC]), lC ? (0, xC.createPortal)((0, eC.jsx)("div", {
        className: "LuckyGearUnseen"
      }), lC) : null
    }

    function NC(CC) {
      let {
        controller: DC
      } = CC;
      const lC = (0, GC.k)(HC, DC.getView());
      return (0, eC.jsxs)(eC.Fragment, {
        children: [lC.rings.map((CC => (0, eC.jsx)(zC, {
          ring: CC
        }, CC.id))), lC.unseenSlots.map((CC => (0, eC.jsx)(YC, {
          slot: CC
        }, CC)))]
      })
    }
    const pC = function(CC, DC, lC, AC) {
      let KC, {
          localPlayerId: LC
        } = AC,
        vC = null;
      const bC = new XC({
          itemAt: CC => KC.getItemSlot(LC, CC),
          selectedSlot: () => KC.getSelectedInventorySlotI(LC),
          swap: (CC, DC) => {
            KC.swapInventorySlots(CC, DC)
          }
        }),
        cC = new fC((() => KC.getSelectedInventorySlotI(LC)), (CC => {
          var DC;
          return null === (DC = KC.getItemSlot(LC, CC)) || void 0 === DC ? void 0 : DC.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, PC.d)()
        },
        onCreate: CC => {
          KC = CC, vC = (0, EC.I)((0, aC.createElement)(aC.Fragment, null, (0, aC.createElement)(FC), (0, aC.createElement)(NC, {
            controller: cC
          })))
        },
        onClose: () => {
          var CC;
          null === (CC = vC) || void 0 === CC || CC()
        },
        jc: () => {
          bC.jc(), cC.jc()
        },
        onReceivedMessageFromServer: (CC, DC) => {
          "luckyGearUpgrade" === CC && cC.nc(DC)
        },
        onPlayerChangeBlock: (CC, DC, lC, oC, aC, PC) => {
          "Air" !== PC && bC.onPlace(PC)
        },
        onPlayerDropItem: (CC, DC, lC, oC) => {
          bC.onDrop(DC, oC)
        },
        onPlayerAltAction: (CC, DC, lC, aC, PC, AC) => {
          if (!AC || "Mesh" !== KC.getEntityType(AC)) return;
          const LC = KC.getEntityName(AC),
            vC = Object.values(oC).find((CC => CC.name === LC));
          vC && KC.openShop(CC, !1, vC.shopTab)
        }
      }
    }
  },
  40117: (CC, DC, lC) => {
    lC.d(DC, {
      d: () => KC
    });
    var oC = lC(382),
      aC = lC(38996),
      PC = lC(5525);
    const AC = ["Leaf Bed", "_Leaf Bed Head", ...oC.Tc.flatMap((CC => [`${CC} Bed`, `_${CC} Bed Head`, `${CC} Strongbed`, `_${CC} Strongbed Head`]))];

    function KC() {
      let CC;
      return {
        onCreate(DC) {
          CC = DC
        },
        altVetoBlocks: AC,
        onPlayerAttemptAltAction(DC, lC, oC, AC, KC, LC) {
          var vC;
          if ((0, aC.c)(CC.getMetaInfo(KC).rootName) && !CC.isEntityInteractable(LC) && (0, PC.e)(null === (vC = CC.joC(DC)) || void 0 === vC ? void 0 : vC.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38996: (CC, DC, lC) => {
    function oC(CC) {
      return CC.includes("Leaf Bed")
    }

    function aC(CC) {
      return / Bed(?: Head)?(?:\||$)/.test(CC) && !oC(CC)
    }

    function PC(CC) {
      return CC.includes(" Strongbed")
    }

    function AC(CC) {
      return oC(CC) || aC(CC) || PC(CC)
    }
    lC.d(DC, {
      c: () => AC,
      f: () => oC,
      g: () => PC,
      k: () => aC
    })
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);