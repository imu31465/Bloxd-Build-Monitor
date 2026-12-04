export const id = 24;
export const ids = [24];
export const modules = {
  39651: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => BF,
      i: () => SF,
      m: () => QF,
      p: () => tF,
      q: () => kF,
      s: () => VF,
      t: () => JF
    });
    var KF = IF(36439),
      sF = IF(3793),
      AF = IF(3798),
      uF = IF(10705),
      iF = IF(1710),
      bF = IF(39656),
      oF = IF(83),
      rF = IF(103),
      GF = IF(1490);

    function kF() {
      var FF;
      return (0, iF.g)(sF.f, (0, sF.J)()), (0, GF.jsx)(GF.Fragment, {
        children: null === (FF = (0, sF.J)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function QF(FF) {
      var cF;
      let {
        show: IF
      } = FF;
      (0, iF.g)(sF.f, (0, sF.J)());
      const bF = null === (cF = (0, sF.J)()) || void 0 === cF ? void 0 : cF.menu;
      return (0, oF.useEffect)((() => {
        var FF;
        IF || (null === bF || void 0 === bF || null === (FF = bF.onClose) || void 0 === FF || FF.call(bF), (0, AF.p)())
      }), [IF, bF]), (0, oF.useEffect)((() => IF ? (0, uF.g)(AF.x, AF.f) : void 0), [IF]), (0, GF.jsx)(KF.e, {
        showing: IF,
        globallyUniqueKey: "clientGameMenu",
        children: null === bF || void 0 === bF ? void 0 : bF.content
      })
    }
    const YF = new Map;

    function zF(FF) {
      let cF = YF.get(FF);
      return cF || (cF = new bF.b, YF.set(FF, cF)), cF
    }

    function BF(FF) {
      let {
        placement: cF = "bottom"
      } = FF;
      const IF = (0, oF.useRef)(null);
      return (0, oF.useLayoutEffect)((() => zF(cF).claim(IF.current)), [cF]), (0, GF.jsx)("div", {
        ref: IF,
        id: `clientGameHud-${cF}`,
        style: {
          display: "contents"
        }
      })
    }

    function JF(FF) {
      return (0, bF.f)(zF(FF))
    }

    function SF(FF) {
      let {
        children: cF,
        placement: IF = "bottom"
      } = FF;
      const KF = JF(IF);
      return KF ? (0, rF.createPortal)(cF, KF) : null
    }
    const VF = new bF.b;

    function tF() {
      const FF = (0, bF.f)(VF);
      return (0, GF.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === FF ? void 0 : {
          "--top-hud-floor": `${FF}px`
        },
        children: (0, GF.jsx)(BF, {
          placement: "topCentre"
        })
      })
    }
  },
  36439: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF
    });
    var KF = IF(5867),
      sF = IF(5869);

    function AF(FF) {
      let {
        children: cF,
        showing: IF,
        globallyUniqueKey: AF,
        alwaysMountChildren: uF = !1,
        doGameplayStartStopOnShow: iF = !0,
        keepsMovement: bF = !1
      } = FF;
      return (0, sF.e)(!0, IF, AF, bF), (0, KF.d)(iF, IF), IF || uF ? cF : null
    }
  },
  10705: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => AF,
      g: () => sF
    });
    let KF = null;
    const sF = function(FF) {
        const cF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return KF = cF, () => {
          KF === cF && (KF = null)
        }
      },
      AF = () => {
        var FF;
        return null !== (FF = KF) && void 0 !== FF && FF.canCycle() ? KF.cycle : null
      }
  },
  42637: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => Fc
    });
    const KF = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var sF = IF(83),
      AF = IF(41011),
      uF = IF(450);
    const iF = ["Basic", "Rare", "Super"];

    function bF(FF, cF) {
      return `${"Basic"===cF?"":`${cF} `}${"Simple"===FF?"":`${FF} `}Lucky Block`
    }
    const oF = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((FF => iF.map((cF => [bF(FF, cF), {
      category: FF,
      rarity: cF
    }])))));
    oF.keys();

    function rF(FF) {
      return oF.get(FF)
    }
    const GF = "Obsidian",
      kF = ["Cobweb"],
      QF = [...["Red", "Blue", "Green", "Yellow"].map((FF => `${(0,uF.$)(FF)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", GF, ...kF];

    function YF(FF) {
      return QF.includes(FF)
    }
    var zF = IF(741);

    function BF(FF, cF) {
      const IF = rF(FF);
      if (IF) {
        const FF = rF(cF);
        if (!FF) return;
        const KF = iF.length - 1 - iF.indexOf(FF.rarity);
        return (FF.category === IF.category ? 0 : 1) * iF.length + KF
      }
      if (!YF(FF)) return;
      if (cF === FF) return 0;
      const KF = FF => YF(FF) && !kF.includes(FF) && FF !== GF;
      return KF(FF) && KF(cF) ? 1 : void 0
    }
    const JF = [...Array.from({
      length: zF.m - zF.k
    }, ((FF, cF) => zF.k + cF)), ...Array.from({
      length: zF.k
    }, ((FF, cF) => cF))];
    class SF {
      constructor(FF) {
        this.inventory = FF, this.pending = new Map
      }
      onPlace(FF) {
        var cF;
        const IF = this.inventory.selectedSlot(),
          KF = this.inventory.itemAt(IF);
        (null === KF || void 0 === KF ? void 0 : KF.name) === FF && (null !== (cF = KF.amount) && void 0 !== cF ? cF : 1) <= 1 && VF(FF) && this.pending.set(IF, FF)
      }
      onDrop(FF, cF) {
        cF < zF.k && null === this.inventory.itemAt(cF) && VF(FF) && this.refill(cF, FF)
      }
      mG() {
        const FF = [...this.pending];
        this.pending.clear();
        for (const [cF, IF] of FF) null === this.inventory.itemAt(cF) && this.refill(cF, IF)
      }
      refill(FF, cF) {
        const IF = function(FF, cF, IF, KF) {
          let sF, AF = 1 / 0;
          for (const uF of JF) {
            if (uF === cF) continue;
            const iF = KF(uF);
            if (!iF || uF < zF.k && cF !== IF) continue;
            const bF = BF(FF, iF.name);
            void 0 !== bF && bF < AF && (sF = uF, AF = bF)
          }
          return sF
        }(cF, FF, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== IF && this.inventory.swap(FF, IF)
      }
    }

    function VF(FF) {
      return !!rF(FF) || YF(FF)
    }
    var tF = IF(3793),
      RF = IF(103),
      pF = IF(1294),
      fF = IF.n(pF);
    const MF = "Lucky Clover",
      eF = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function DF(FF) {
      return eF[FF][0]
    }

    function LF(FF) {
      return iF.filter((cF => FF >= DF(cF)))
    }
    var CF = IF(440),
      xF = IF(3761),
      aF = IF(26),
      qF = IF(4061),
      PF = IF(2441),
      TF = IF(39651),
      dF = IF(1625);
    var XF = IF(4913),
      yF = IF(1490);
    const lF = {
      Basic: uF.M.whiteUiText,
      Rare: uF.M.goldUiText,
      Super: uF.M.cyanUiText
    };
    let HF = 1;

    function OF() {
      const FF = (0, xF.e)("currencyAmounts"),
        cF = null === FF || void 0 === FF ? void 0 : FF.Clovers;
      return !cF || cF.hidden ? null : (0, yF.jsx)(TF.i, {
        children: (0, yF.jsx)(UF, {
          amount: cF.amount
        })
      })
    }

    function UF(FF) {
      var cF, IF, KF;
      let {
        amount: AF
      } = FF;
      const {
        openEverythingMenuName: bF
      } = (0, aF.n)(["openEverythingMenuName"]), oF = (0, qF.d)(), [rF, GF] = (0, sF.useState)(AF), [kF, QF] = (0, sF.useState)(null), [YF, zF] = (0, sF.useState)(0), [BF, JF] = (0, sF.useState)([]), SF = (0, sF.useRef)(AF), VF = (0, sF.useRef)(!1), tF = (0, sF.useRef)(null), pF = bF === CF.q.SHOP;
      (0, sF.useEffect)((() => {
        const FF = SF.current;
        if (SF.current = AF, AF <= FF || pF) return void GF(AF);
        const cF = oF || BF.length > 0 || (0, XF.b)() ? 0 : (IF = AF - FF, KF = !VF.current, IF <= 0 || !KF && IF < 40 ? 0 : Math.min(4, Math.ceil(IF / 30)));
        var IF, KF;
        if (VF.current = !0, LF(AF).length > LF(FF).length && zF(HF++), cF > 0) {
          const FF = [];
          for (let IF = 0; IF < cF; IF++) FF.push({
            id: HF++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * IF
          });
          JF((cF => [...cF, ...FF]))
        }
        const sF = cF > 0 ? 600 : 0;
        QF({
          id: HF++,
          delayMs: sF
        });
        const iF = performance.now() + sF;
        let bF = 0;
        const rF = cF => {
          const IF = uF.d.clamp((cF - iF) / 600, 0, 1);
          GF(Math.round(FF + (AF - FF) * IF)), IF < 1 && (bF = requestAnimationFrame(rF))
        };
        return bF = requestAnimationFrame(rF), () => {
          cancelAnimationFrame(bF)
        }
      }), [AF, pF]);
      const eF = function(FF) {
          var cF;
          const IF = null !== (cF = iF.find((cF => FF < DF(cF)))) && void 0 !== cF ? cF : "Super";
          return {
            rarity: IF,
            progress: uF.d.clamp(FF / DF(IF), 0, 1)
          }
        }(rF),
        xF = LF(rF).at(-1);
      return (0, yF.jsxs)(yF.Fragment, {
        children: [(0, yF.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, yF.jsxs)("div", {
            className: fF()("LuckyCloverWallet", {
              Capped: xF && "Basic" !== xF
            }),
            style: xF && {
              "--luckyTierColour": lF[xF]
            },
            children: [(0, yF.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${eF.progress})`
              }
            }), YF > 0 && (0, yF.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(cF=null===kF||void 0===kF?void 0:kF.delayMs)&&void 0!==cF?cF:0}ms`
              }
            }, YF), (0, yF.jsx)("div", {
              ref: tF,
              className: fF()("LuckyCloverWalletIcon", kF && "Bounce"),
              style: {
                animationDelay: `${null!==(KF=null===kF||void 0===kF?void 0:kF.delayMs)&&void 0!==KF?KF:0}ms`
              },
              children: (0, yF.jsx)(PF.c, {
                itemName: MF,
                amount: 0
              })
            }, null !== (IF = null === kF || void 0 === kF ? void 0 : kF.id) && void 0 !== IF ? IF : 0), (0, yF.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: rF
            }), xF && (0, yF.jsx)(dF.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, RF.createPortal)(BF.map((FF => (0, yF.jsx)(hF, {
          flyer: FF,
          target: tF,
          onDone: () => {
            JF((cF => cF.filter((cF => cF.id !== FF.id))))
          }
        }, FF.id))), document.body)]
      })
    }

    function hF(FF) {
      let {
        flyer: cF,
        target: IF,
        onDone: KF
      } = FF;
      const AF = (0, sF.useRef)(null);
      return (0, sF.useEffect)((() => {
        var FF;
        const sF = null === (FF = IF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        if (!AF.current || !sF) return void KF();
        const {
          x: uF,
          y: iF
        } = cF, bF = uF + 140 * (Math.random() - .5), oF = iF - 30 - 40 * Math.random(), rF = AF.current.animate([{
          transform: `translate(${uF}px, ${iF}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${bF}px, ${oF}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${sF.left}px, ${sF.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: cF.delayMs,
          fill: "backwards"
        });
        return rF.onfinish = KF, () => {
          rF.cancel()
        }
      }), []), (0, yF.jsx)("div", {
        ref: AF,
        className: "LuckyCloverFlying",
        children: (0, yF.jsx)(PF.c, {
          itemName: MF,
          amount: 0
        })
      })
    }
    var mF = IF(34);
    const nF = "luckyGearUpgradeView",
      ZF = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function jF(FF) {
      var cF;
      return null !== (cF = ZF[FF.split(" ")[0]]) && void 0 !== cF ? cF : "#e07bff"
    }
    class NF {
      constructor(FF, cF) {
        this.selectedSlot = FF, this.itemAt = cF, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      OG(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [IF, KF, sF] of FF) this.rings.push({
          id: this.nextId++,
          slot: IF,
          colour: jF(sF),
          until: cF + 1200
        }), IF !== this.selectedSlot() && this.unseen.set(IF, {
          from: KF,
          to: sF
        });
        this.YG()
      }
      mG() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const cF = this.rings.filter((cF => cF.until > FF));
        let IF = cF.length !== this.rings.length;
        this.rings = cF;
        for (const [KF, {
            from: sF,
            to: AF
          }] of this.unseen) {
          const FF = this.itemAt(KF);
          (KF === this.selectedSlot() || FF !== AF && FF !== sF) && (this.unseen.delete(KF), IF = !0)
        }
        IF && this.YG()
      }
      YG() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, mF.k.YG(nF, this.view)
      }
    }
    var wF = IF(1710),
      EF = IF(42582);

    function gF(FF) {
      let {
        ring: cF
      } = FF;
      const [IF, KF] = (0, sF.useState)(null);
      return (0, sF.useLayoutEffect)((() => {
        var FF, IF;
        KF(null !== (FF = null === (IF = (0, EF.e)(cF.slot)) || void 0 === IF ? void 0 : IF.getBoundingClientRect()) && void 0 !== FF ? FF : null)
      }), [cF]), IF ? (0, yF.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: IF.left,
          top: IF.top,
          width: IF.width,
          height: IF.height,
          "--ringColour": cF.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function WF(FF) {
      let {
        slot: cF
      } = FF;
      const [IF, KF] = (0, sF.useState)(null);
      return (0, sF.useLayoutEffect)((() => {
        const FF = new MutationObserver((() => {
          sF()
        }));
        let IF = null;
        const sF = () => {
          var sF, AF;
          const uF = null !== (sF = null !== (AF = document.querySelector(".BottomMiddleElements")) && void 0 !== AF ? AF : document.querySelector(".InGameUi")) && void 0 !== sF ? sF : document.body;
          uF !== IF && (FF.disconnect(), FF.observe(uF, {
            childList: !0,
            subtree: !0
          }), IF = uF), KF((0, EF.e)(cF))
        };
        return sF(), () => {
          FF.disconnect()
        }
      }), [cF]), IF ? (0, RF.createPortal)((0, yF.jsx)("div", {
        className: "LuckyGearUnseen"
      }), IF) : null
    }

    function vF(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, wF.g)(nF, cF.getView());
      return (0, yF.jsxs)(yF.Fragment, {
        children: [IF.rings.map((FF => (0, yF.jsx)(gF, {
          ring: FF
        }, FF.id))), IF.unseenSlots.map((FF => (0, yF.jsx)(WF, {
          slot: FF
        }, FF)))]
      })
    }
    const Fc = function(FF, cF, IF, uF) {
      let iF, {
          localPlayerId: bF
        } = uF,
        oF = null;
      const rF = new SF({
          itemAt: FF => iF.getItemSlot(bF, FF),
          selectedSlot: () => iF.getSelectedInventorySlotI(bF),
          swap: (FF, cF) => {
            iF.swapInventorySlots(FF, cF)
          }
        }),
        GF = new NF((() => iF.getSelectedInventorySlotI(bF)), (FF => {
          var cF;
          return null === (cF = iF.getItemSlot(bF, FF)) || void 0 === cF ? void 0 : cF.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, AF.d)()
        },
        onCreate: FF => {
          iF = FF, oF = (0, tF.Y)((0, sF.createElement)(sF.Fragment, null, (0, sF.createElement)(OF), (0, sF.createElement)(vF, {
            controller: GF
          })))
        },
        onClose: () => {
          var FF;
          null === (FF = oF) || void 0 === FF || FF()
        },
        mG: () => {
          rF.mG(), GF.mG()
        },
        onReceivedMessageFromServer: (FF, cF) => {
          "luckyGearUpgrade" === FF && GF.OG(cF)
        },
        onPlayerChangeBlock: (FF, cF, IF, KF, sF, AF) => {
          "Air" !== AF && rF.onPlace(AF)
        },
        onPlayerDropItem: (FF, cF, IF, KF) => {
          rF.onDrop(cF, KF)
        },
        onPlayerAltAction: (FF, cF, IF, sF, AF, uF) => {
          if (!uF || "Mesh" !== iF.getEntityType(uF)) return;
          const bF = iF.getEntityName(uF),
            oF = Object.values(KF).find((FF => FF.name === bF));
          oF && iF.openShop(FF, !1, oF.shopTab)
        }
      }
    }
  },
  41011: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF
    });
    var KF = IF(450),
      sF = IF(39930),
      AF = IF(5801);
    const uF = ["Leaf Bed", "_Leaf Bed Head", ...KF.Zc.flatMap((FF => [`${FF} Bed`, `_${FF} Bed Head`, `${FF} Strongbed`, `_${FF} Strongbed Head`]))];

    function iF() {
      let FF;
      return {
        onCreate(cF) {
          FF = cF
        },
        altVetoBlocks: uF,
        onPlayerAttemptAltAction(cF, IF, KF, uF, iF, bF) {
          var oF;
          if ((0, sF.b)(FF.getMetaInfo(iF).rootName) && !FF.isEntityInteractable(bF) && (0, AF.d)(null === (oF = FF.nsF(cF)) || void 0 === oF ? void 0 : oF.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42582: (FF, cF, IF) => {
    function KF(FF) {
      return document.querySelector(`.HotBar [data-inven-idx="${FF}"]`)
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  39656: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF,
      f: () => AF
    });
    var KF = IF(83);
    class sF {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(FF) {
        if (FF !== this.value) {
          this.value = FF;
          for (const FF of this.listeners) FF()
        }
      }
      claim(FF) {
        return this.set(FF), () => {
          this.value === FF && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
    }

    function AF(FF) {
      const [cF, IF] = (0, KF.useState)((() => FF.get()));
      return (0, KF.useEffect)((() => (IF(FF.get()), FF.subscribe((() => {
        IF(FF.get())
      })))), [FF]), cF
    }
  },
  39930: (FF, cF, IF) => {
    function KF(FF) {
      return FF.includes("Leaf Bed")
    }

    function sF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !KF(FF)
    }

    function AF(FF) {
      return FF.includes(" Strongbed")
    }

    function uF(FF) {
      return KF(FF) || sF(FF) || AF(FF)
    }
    IF.d(cF, {
      b: () => uF,
      c: () => KF,
      e: () => AF,
      f: () => sF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);