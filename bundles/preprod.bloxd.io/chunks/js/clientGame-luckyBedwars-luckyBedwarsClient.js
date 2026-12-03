export const id = 24;
export const ids = [24];
export const modules = {
  39761: (II, RI, sI) => {
    sI.d(RI, {
      b: () => XI,
      d: () => wI,
      h: () => cI,
      j: () => AI
    });
    var WI = sI(36594),
      QI = sI(3878),
      TI = sI(3880),
      eI = sI(10712),
      gI = sI(1825),
      MI = sI(73),
      OI = sI(95),
      lI = sI(1575);

    function AI() {
      var II;
      return (0, gI.i)(QI.f, (0, QI.z)()), (0, lI.jsx)(lI.Fragment, {
        children: null === (II = (0, QI.z)()) || void 0 === II ? void 0 : II.content
      })
    }

    function cI(II) {
      var RI;
      let {
        show: sI
      } = II;
      (0, gI.i)(QI.f, (0, QI.z)());
      const OI = null === (RI = (0, QI.z)()) || void 0 === RI ? void 0 : RI.menu;
      return (0, MI.useEffect)((() => {
        var II;
        sI || (null === OI || void 0 === OI || null === (II = OI.onClose) || void 0 === II || II.call(OI), (0, TI.p)())
      }), [sI, OI]), (0, MI.useEffect)((() => sI ? (0, eI.f)(TI.y, TI.h) : void 0), [sI]), (0, lI.jsx)(WI.b, {
        showing: sI,
        globallyUniqueKey: "clientGameMenu",
        children: null === OI || void 0 === OI ? void 0 : OI.content
      })
    }
    const zI = new Map,
      JI = new Set;

    function qI(II, RI) {
      RI ? zI.set(II, RI) : zI.delete(II);
      for (const sI of JI) sI()
    }

    function XI(II) {
      let {
        placement: RI = "bottom"
      } = II;
      const sI = (0, MI.useRef)(null);
      return (0, MI.useLayoutEffect)((() => {
        const II = sI.current;
        return qI(RI, II), () => {
          zI.get(RI) === II && qI(RI, null)
        }
      }), [RI]), (0, lI.jsx)("div", {
        ref: sI,
        id: `clientGameHud-${RI}`,
        style: {
          display: "contents"
        }
      })
    }

    function wI(II) {
      let {
        children: RI,
        placement: sI = "bottom"
      } = II;
      const [WI, QI] = (0, MI.useState)((() => {
        var II;
        return null !== (II = zI.get(sI)) && void 0 !== II ? II : null
      }));
      return (0, MI.useEffect)((() => {
        const II = () => {
          var II;
          QI(null !== (II = zI.get(sI)) && void 0 !== II ? II : null)
        };
        return JI.add(II), II(), () => {
          JI.delete(II)
        }
      }), [sI]), WI ? (0, OI.createPortal)(RI, WI) : null
    }
  },
  36594: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI
    });
    var WI = sI(6034),
      QI = sI(6036);

    function TI(II) {
      let {
        children: RI,
        showing: sI,
        globallyUniqueKey: TI,
        alwaysMountChildren: eI = !1,
        doGameplayStartStopOnShow: gI = !0,
        keepsMovement: MI = !1
      } = II;
      return (0, QI.d)(!0, sI, TI, MI), (0, WI.c)(gI, sI), sI || eI ? RI : null
    }
  },
  10712: (II, RI, sI) => {
    sI.d(RI, {
      b: () => TI,
      f: () => QI
    });
    let WI = null;
    const QI = function(II) {
        const RI = {
          cycle: II,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return WI = RI, () => {
          WI === RI && (WI = null)
        }
      },
      TI = () => {
        var II;
        return null !== (II = WI) && void 0 !== II && II.canCycle() ? WI.cycle : null
      }
  },
  42846: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => IR
    });
    const WI = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var QI = sI(73),
      TI = sI(41202),
      eI = sI(421);
    const gI = ["Basic", "Rare", "Super"];

    function MI(II, RI) {
      return `${"Basic"===RI?"":`${RI} `}${"Simple"===II?"":`${II} `}Lucky Block`
    }
    const OI = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((II => gI.map((RI => [MI(II, RI), {
      category: II,
      rarity: RI
    }])))));
    OI.keys();

    function lI(II) {
      return OI.get(II)
    }
    const AI = "Obsidian",
      cI = ["Cobweb"],
      zI = [...["Red", "Blue", "Green", "Yellow"].map((II => `${(0,eI.bb)(II)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", AI, ...cI];

    function JI(II) {
      return zI.includes(II)
    }
    var qI = sI(744);

    function XI(II, RI) {
      const sI = lI(II);
      if (sI) {
        const II = lI(RI);
        if (!II) return;
        const WI = gI.length - 1 - gI.indexOf(II.rarity);
        return (II.category === sI.category ? 0 : 1) * gI.length + WI
      }
      if (!JI(II)) return;
      if (RI === II) return 0;
      const WI = II => JI(II) && !cI.includes(II) && II !== AI;
      return WI(II) && WI(RI) ? 1 : void 0
    }
    const wI = [...Array.from({
      length: qI.r - qI.o
    }, ((II, RI) => qI.o + RI)), ...Array.from({
      length: qI.o
    }, ((II, RI) => RI))];
    class EI {
      constructor(II) {
        this.inventory = II, this.pending = new Map
      }
      onPlace(II) {
        var RI;
        const sI = this.inventory.selectedSlot(),
          WI = this.inventory.itemAt(sI);
        (null === WI || void 0 === WI ? void 0 : WI.name) === II && (null !== (RI = WI.amount) && void 0 !== RI ? RI : 1) <= 1 && kI(II) && this.pending.set(sI, II)
      }
      onDrop(II, RI) {
        RI < qI.o && null === this.inventory.itemAt(RI) && kI(II) && this.refill(RI, II)
      }
      nA() {
        const II = [...this.pending];
        this.pending.clear();
        for (const [RI, sI] of II) null === this.inventory.itemAt(RI) && this.refill(RI, sI)
      }
      refill(II, RI) {
        const sI = function(II, RI, sI, WI) {
          let QI, TI = 1 / 0;
          for (const eI of wI) {
            if (eI === RI) continue;
            const gI = WI(eI);
            if (!gI || eI < qI.o && RI !== sI) continue;
            const MI = XI(II, gI.name);
            void 0 !== MI && MI < TI && (QI = eI, TI = MI)
          }
          return QI
        }(RI, II, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== sI && this.inventory.swap(II, sI)
      }
    }

    function kI(II) {
      return !!lI(II) || JI(II)
    }
    var bI = sI(3878),
      xI = sI(95),
      SI = sI(1368),
      HI = sI.n(SI);
    const pI = "Lucky Clover",
      vI = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function KI(II) {
      return vI[II][0]
    }

    function rI(II) {
      return gI.filter((RI => II >= KI(RI)))
    }
    var dI = sI(406),
      jI = sI(3850),
      nI = sI(30),
      ZI = sI(4157),
      LI = sI(2579),
      CI = sI(39761),
      FI = sI(1747);
    var iI = sI(5038),
      mI = sI(1575);
    const VI = {
      Basic: eI.L.whiteUiText,
      Rare: eI.L.goldUiText,
      Super: eI.L.cyanUiText
    };
    let DI = 1;

    function BI() {
      const II = (0, jI.f)("currencyAmounts"),
        RI = null === II || void 0 === II ? void 0 : II.Clovers;
      return !RI || RI.hidden ? null : (0, mI.jsx)(CI.d, {
        children: (0, mI.jsx)(tI, {
          amount: RI.amount
        })
      })
    }

    function tI(II) {
      var RI, sI, WI;
      let {
        amount: TI
      } = II;
      const {
        openEverythingMenuName: MI
      } = (0, nI.n)(["openEverythingMenuName"]), OI = (0, ZI.e)(), [lI, AI] = (0, QI.useState)(TI), [cI, zI] = (0, QI.useState)(null), [JI, qI] = (0, QI.useState)(0), [XI, wI] = (0, QI.useState)([]), EI = (0, QI.useRef)(TI), kI = (0, QI.useRef)(!1), bI = (0, QI.useRef)(null), SI = MI === dI.p.SHOP;
      (0, QI.useEffect)((() => {
        const II = EI.current;
        if (EI.current = TI, TI <= II || SI) return void AI(TI);
        const RI = OI || XI.length > 0 || (0, iI.e)() ? 0 : (sI = TI - II, WI = !kI.current, sI <= 0 || !WI && sI < 40 ? 0 : Math.min(4, Math.ceil(sI / 30)));
        var sI, WI;
        if (kI.current = !0, rI(TI).length > rI(II).length && qI(DI++), RI > 0) {
          const II = [];
          for (let sI = 0; sI < RI; sI++) II.push({
            id: DI++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * sI
          });
          wI((RI => [...RI, ...II]))
        }
        const QI = RI > 0 ? 600 : 0;
        zI({
          id: DI++,
          delayMs: QI
        });
        const gI = performance.now() + QI;
        let MI = 0;
        const lI = RI => {
          const sI = eI.b.clamp((RI - gI) / 600, 0, 1);
          AI(Math.round(II + (TI - II) * sI)), sI < 1 && (MI = requestAnimationFrame(lI))
        };
        return MI = requestAnimationFrame(lI), () => {
          cancelAnimationFrame(MI)
        }
      }), [TI, SI]);
      const vI = function(II) {
          var RI;
          const sI = null !== (RI = gI.find((RI => II < KI(RI)))) && void 0 !== RI ? RI : "Super";
          return {
            rarity: sI,
            progress: eI.b.clamp(II / KI(sI), 0, 1)
          }
        }(lI),
        jI = rI(lI).at(-1);
      return (0, mI.jsxs)(mI.Fragment, {
        children: [(0, mI.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, mI.jsxs)("div", {
            className: HI()("LuckyCloverWallet", {
              Capped: jI && "Basic" !== jI
            }),
            style: jI && {
              "--luckyTierColour": VI[jI]
            },
            children: [(0, mI.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${vI.progress})`
              }
            }), JI > 0 && (0, mI.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(RI=null===cI||void 0===cI?void 0:cI.delayMs)&&void 0!==RI?RI:0}ms`
              }
            }, JI), (0, mI.jsx)("div", {
              ref: bI,
              className: HI()("LuckyCloverWalletIcon", cI && "Bounce"),
              style: {
                animationDelay: `${null!==(WI=null===cI||void 0===cI?void 0:cI.delayMs)&&void 0!==WI?WI:0}ms`
              },
              children: (0, mI.jsx)(LI.d, {
                itemName: pI,
                amount: 0
              })
            }, null !== (sI = null === cI || void 0 === cI ? void 0 : cI.id) && void 0 !== sI ? sI : 0), (0, mI.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: lI
            }), jI && (0, mI.jsx)(FI.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, xI.createPortal)(XI.map((II => (0, mI.jsx)(fI, {
          flyer: II,
          target: bI,
          onDone: () => {
            wI((RI => RI.filter((RI => RI.id !== II.id))))
          }
        }, II.id))), document.body)]
      })
    }

    function fI(II) {
      let {
        flyer: RI,
        target: sI,
        onDone: WI
      } = II;
      const TI = (0, QI.useRef)(null);
      return (0, QI.useEffect)((() => {
        var II;
        const QI = null === (II = sI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        if (!TI.current || !QI) return void WI();
        const {
          x: eI,
          y: gI
        } = RI, MI = eI + 140 * (Math.random() - .5), OI = gI - 30 - 40 * Math.random(), lI = TI.current.animate([{
          transform: `translate(${eI}px, ${gI}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${MI}px, ${OI}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${QI.left}px, ${QI.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: RI.delayMs,
          fill: "backwards"
        });
        return lI.onfinish = WI, () => {
          lI.cancel()
        }
      }), []), (0, mI.jsx)("div", {
        ref: TI,
        className: "LuckyCloverFlying",
        children: (0, mI.jsx)(LI.d, {
          itemName: pI,
          amount: 0
        })
      })
    }
    var YI = sI(35);
    const UI = "luckyGearUpgradeView",
      GI = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function uI(II) {
      var RI;
      return null !== (RI = GI[II.split(" ")[0]]) && void 0 !== RI ? RI : "#e07bff"
    }
    class NI {
      constructor(II, RI) {
        this.selectedSlot = II, this.itemAt = RI, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      rA(II) {
        let RI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [sI, WI, QI] of II) this.rings.push({
          id: this.nextId++,
          slot: sI,
          colour: uI(QI),
          until: RI + 1200
        }), sI !== this.selectedSlot() && this.unseen.set(sI, {
          from: WI,
          to: QI
        });
        this.QA()
      }
      nA() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const RI = this.rings.filter((RI => RI.until > II));
        let sI = RI.length !== this.rings.length;
        this.rings = RI;
        for (const [WI, {
            from: QI,
            to: TI
          }] of this.unseen) {
          const II = this.itemAt(WI);
          (WI === this.selectedSlot() || II !== TI && II !== QI) && (this.unseen.delete(WI), sI = !0)
        }
        sI && this.QA()
      }
      QA() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, YI.m.QA(UI, this.view)
      }
    }
    var aI = sI(1825),
      oI = sI(42807);

    function PI(II) {
      let {
        ring: RI
      } = II;
      const [sI, WI] = (0, QI.useState)(null);
      return (0, QI.useLayoutEffect)((() => {
        var II, sI;
        WI(null !== (II = null === (sI = (0, oI.c)(RI.slot)) || void 0 === sI ? void 0 : sI.getBoundingClientRect()) && void 0 !== II ? II : null)
      }), [RI]), sI ? (0, mI.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: sI.left,
          top: sI.top,
          width: sI.width,
          height: sI.height,
          "--ringColour": RI.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function yI(II) {
      let {
        slot: RI
      } = II;
      const [sI, WI] = (0, QI.useState)(null);
      return (0, QI.useLayoutEffect)((() => {
        const II = new MutationObserver((() => {
          QI()
        }));
        let sI = null;
        const QI = () => {
          var QI, TI;
          const eI = null !== (QI = null !== (TI = document.querySelector(".BottomMiddleElements")) && void 0 !== TI ? TI : document.querySelector(".InGameUi")) && void 0 !== QI ? QI : document.body;
          eI !== sI && (II.disconnect(), II.observe(eI, {
            childList: !0,
            subtree: !0
          }), sI = eI), WI((0, oI.c)(RI))
        };
        return QI(), () => {
          II.disconnect()
        }
      }), [RI]), sI ? (0, xI.createPortal)((0, mI.jsx)("div", {
        className: "LuckyGearUnseen"
      }), sI) : null
    }

    function hI(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, aI.i)(UI, RI.getView());
      return (0, mI.jsxs)(mI.Fragment, {
        children: [sI.rings.map((II => (0, mI.jsx)(PI, {
          ring: II
        }, II.id))), sI.unseenSlots.map((II => (0, mI.jsx)(yI, {
          slot: II
        }, II)))]
      })
    }
    const IR = function(II, RI, sI, eI) {
      let gI, {
          localPlayerId: MI
        } = eI,
        OI = null;
      const lI = new EI({
          itemAt: II => gI.getItemSlot(MI, II),
          selectedSlot: () => gI.getSelectedInventorySlotI(MI),
          swap: (II, RI) => {
            gI.swapInventorySlots(II, RI)
          }
        }),
        AI = new NI((() => gI.getSelectedInventorySlotI(MI)), (II => {
          var RI;
          return null === (RI = gI.getItemSlot(MI, II)) || void 0 === RI ? void 0 : RI.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, TI.e)()
        },
        onCreate: II => {
          gI = II, OI = (0, bI.N)((0, QI.createElement)(QI.Fragment, null, (0, QI.createElement)(BI), (0, QI.createElement)(hI, {
            controller: AI
          })))
        },
        onClose: () => {
          var II;
          null === (II = OI) || void 0 === II || II()
        },
        nA: () => {
          lI.nA(), AI.nA()
        },
        onReceivedMessageFromServer: (II, RI) => {
          "luckyGearUpgrade" === II && AI.rA(RI)
        },
        onPlayerChangeBlock: (II, RI, sI, WI, QI, TI) => {
          "Air" !== TI && lI.onPlace(TI)
        },
        onPlayerDropItem: (II, RI, sI, WI) => {
          lI.onDrop(RI, WI)
        },
        onPlayerAltAction: (II, RI, sI, QI, TI, eI) => {
          if (!eI || "Mesh" !== gI.getEntityType(eI)) return;
          const MI = gI.getEntityName(eI),
            OI = Object.values(WI).find((II => II.name === MI));
          OI && gI.openShop(II, !1, OI.shopTab)
        }
      }
    }
  },
  41202: (II, RI, sI) => {
    sI.d(RI, {
      e: () => gI
    });
    var WI = sI(421),
      QI = sI(40078),
      TI = sI(5984);
    const eI = ["Leaf Bed", "_Leaf Bed Head", ...WI.fd.flatMap((II => [`${II} Bed`, `_${II} Bed Head`, `${II} Strongbed`, `_${II} Strongbed Head`]))];

    function gI() {
      let II;
      return {
        onCreate(RI) {
          II = RI
        },
        altVetoBlocks: eI,
        onPlayerAttemptAltAction(RI, sI, WI, eI, gI, MI) {
          var OI;
          if ((0, QI.d)(II.getMetaInfo(gI).rootName) && !II.isEntityInteractable(MI) && (0, TI.f)(null === (OI = II.VQI(RI)) || void 0 === OI ? void 0 : OI.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42807: (II, RI, sI) => {
    function WI(II) {
      return document.querySelector(`.HotBar [data-inven-idx="${II}"]`)
    }
    sI.d(RI, {
      c: () => WI
    })
  },
  40078: (II, RI, sI) => {
    function WI(II) {
      return II.includes("Leaf Bed")
    }

    function QI(II) {
      return / Bed(?: Head)?(?:\||$)/.test(II) && !WI(II)
    }

    function TI(II) {
      return II.includes(" Strongbed")
    }

    function eI(II) {
      return WI(II) || QI(II) || TI(II)
    }
    sI.d(RI, {
      d: () => eI,
      g: () => WI,
      j: () => TI,
      m: () => QI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);