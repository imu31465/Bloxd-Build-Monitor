export const id = 23;
export const ids = [23];
export const modules = {
  38984: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => ZF,
      h: () => yF,
      j: () => gF,
      k: () => qF
    });
    var HF = pF(36028),
      oF = pF(3581),
      vF = pF(3590),
      WF = pF(10248),
      tF = pF(1659),
      KF = pF(51),
      zF = pF(68),
      CF = pF(1429);

    function qF() {
      var FF;
      return (0, tF.j)(oF.g, (0, oF.B)()), (0, CF.jsx)(CF.Fragment, {
        children: null === (FF = (0, oF.B)()) || void 0 === FF ? void 0 : FF.content
      })
    }

    function gF(FF) {
      var jF;
      let {
        show: pF
      } = FF;
      (0, tF.j)(oF.g, (0, oF.B)());
      const zF = null === (jF = (0, oF.B)()) || void 0 === jF ? void 0 : jF.menu;
      return (0, KF.useEffect)((() => {
        var FF;
        pF || (null === zF || void 0 === zF || null === (FF = zF.onClose) || void 0 === FF || FF.call(zF), (0, vF.o)())
      }), [pF, zF]), (0, KF.useEffect)((() => pF ? (0, WF.g)(vF.u, vF.f) : void 0), [pF]), (0, CF.jsx)(HF.b, {
        showing: pF,
        globallyUniqueKey: "clientGameMenu",
        children: null === zF || void 0 === zF ? void 0 : zF.content
      })
    }
    const iF = new Map,
      lF = new Set;

    function sF(FF, jF) {
      jF ? iF.set(FF, jF) : iF.delete(FF);
      for (const pF of lF) pF()
    }

    function ZF(FF) {
      let {
        placement: jF = "bottom"
      } = FF;
      const pF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const FF = pF.current;
        return sF(jF, FF), () => {
          iF.get(jF) === FF && sF(jF, null)
        }
      }), [jF]), (0, CF.jsx)("div", {
        ref: pF,
        id: `clientGameHud-${jF}`,
        style: {
          display: "contents"
        }
      })
    }

    function yF(FF) {
      let {
        children: jF,
        placement: pF = "bottom"
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => {
        var FF;
        return null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null
      }));
      return (0, KF.useEffect)((() => {
        const FF = () => {
          var FF;
          oF(null !== (FF = iF.get(pF)) && void 0 !== FF ? FF : null)
        };
        return lF.add(FF), FF(), () => {
          lF.delete(FF)
        }
      }), [pF]), HF ? (0, zF.createPortal)(jF, HF) : null
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  10248: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => vF,
      g: () => oF
    });
    let HF = null;
    const oF = function(FF) {
        const jF = {
          cycle: FF,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return HF = jF, () => {
          HF === jF && (HF = null)
        }
      },
      vF = () => {
        var FF;
        return null !== (FF = HF) && void 0 !== FF && FF.canCycle() ? HF.cycle : null
      }
  },
  42005: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => Fj
    });
    const HF = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var oF = pF(51),
      vF = pF(40351),
      WF = pF(362);
    const tF = ["Basic", "Rare", "Super"];

    function KF(FF, jF) {
      return `${"Basic"===jF?"":`${jF} `}${"Simple"===FF?"":`${FF} `}Lucky Block`
    }
    const zF = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((FF => tF.map((jF => [KF(FF, jF), {
      category: FF,
      rarity: jF
    }])))));
    zF.keys();

    function CF(FF) {
      return zF.get(FF)
    }
    const qF = "Obsidian",
      gF = ["Cobweb"],
      iF = [...["Red", "Blue", "Green", "Yellow"].map((FF => `${(0,WF.X)(FF)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", qF, ...gF];

    function lF(FF) {
      return iF.includes(FF)
    }
    var sF = pF(654);

    function ZF(FF, jF) {
      const pF = CF(FF);
      if (pF) {
        const FF = CF(jF);
        if (!FF) return;
        const HF = tF.length - 1 - tF.indexOf(FF.rarity);
        return (FF.category === pF.category ? 0 : 1) * tF.length + HF
      }
      if (!lF(FF)) return;
      if (jF === FF) return 0;
      const HF = FF => lF(FF) && !gF.includes(FF) && FF !== qF;
      return HF(FF) && HF(jF) ? 1 : void 0
    }
    const yF = [...Array.from({
      length: sF.t - sF.r
    }, ((FF, jF) => sF.r + jF)), ...Array.from({
      length: sF.r
    }, ((FF, jF) => jF))];
    class JF {
      constructor(FF) {
        this.inventory = FF, this.pending = new Map
      }
      onPlace(FF) {
        var jF;
        const pF = this.inventory.selectedSlot(),
          HF = this.inventory.itemAt(pF);
        (null === HF || void 0 === HF ? void 0 : HF.name) === FF && (null !== (jF = HF.amount) && void 0 !== jF ? jF : 1) <= 1 && RF(FF) && this.pending.set(pF, FF)
      }
      onDrop(FF, jF) {
        jF < sF.r && null === this.inventory.itemAt(jF) && RF(FF) && this.refill(jF, FF)
      }
      Mq() {
        const FF = [...this.pending];
        this.pending.clear();
        for (const [jF, pF] of FF) null === this.inventory.itemAt(jF) && this.refill(jF, pF)
      }
      refill(FF, jF) {
        const pF = function(FF, jF, pF, HF) {
          let oF, vF = 1 / 0;
          for (const WF of yF) {
            if (WF === jF) continue;
            const tF = HF(WF);
            if (!tF || WF < sF.r && jF !== pF) continue;
            const KF = ZF(FF, tF.name);
            void 0 !== KF && KF < vF && (oF = WF, vF = KF)
          }
          return oF
        }(jF, FF, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== pF && this.inventory.swap(FF, pF)
      }
    }

    function RF(FF) {
      return !!CF(FF) || lF(FF)
    }
    var DF = pF(3581),
      hF = pF(68),
      bF = pF(1233),
      OF = pF.n(bF);
    const YF = "Lucky Clover",
      XF = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function QF(FF) {
      return XF[FF][0]
    }

    function mF(FF) {
      return tF.filter((jF => FF >= QF(jF)))
    }
    var IF = pF(344),
      MF = pF(3549),
      TF = pF(20),
      LF = pF(3848),
      xF = pF(2211),
      fF = pF(38984),
      aF = pF(1550);
    var VF = pF(4612),
      EF = pF(1429);
    const dF = {
      Basic: WF.H.whiteUiText,
      Rare: WF.H.goldUiText,
      Super: WF.H.cyanUiText
    };
    let nF = 1;

    function BF() {
      const FF = (0, MF.h)("currencyAmounts"),
        jF = null === FF || void 0 === FF ? void 0 : FF.Clovers;
      return !jF || jF.hidden ? null : (0, EF.jsx)(fF.h, {
        children: (0, EF.jsx)(AF, {
          amount: jF.amount
        })
      })
    }

    function AF(FF) {
      var jF, pF, HF;
      let {
        amount: vF
      } = FF;
      const {
        openEverythingMenuName: KF
      } = (0, TF.p)(["openEverythingMenuName"]), zF = (0, LF.e)(), [CF, qF] = (0, oF.useState)(vF), [gF, iF] = (0, oF.useState)(null), [lF, sF] = (0, oF.useState)(0), [ZF, yF] = (0, oF.useState)([]), JF = (0, oF.useRef)(vF), RF = (0, oF.useRef)(!1), DF = (0, oF.useRef)(null), bF = KF === IF.q.SHOP;
      (0, oF.useEffect)((() => {
        const FF = JF.current;
        if (JF.current = vF, vF <= FF || bF) return void qF(vF);
        const jF = zF || ZF.length > 0 || (0, VF.b)() ? 0 : (pF = vF - FF, HF = !RF.current, pF <= 0 || !HF && pF < 40 ? 0 : Math.min(4, Math.ceil(pF / 30)));
        var pF, HF;
        if (RF.current = !0, mF(vF).length > mF(FF).length && sF(nF++), jF > 0) {
          const FF = [];
          for (let pF = 0; pF < jF; pF++) FF.push({
            id: nF++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * pF
          });
          yF((jF => [...jF, ...FF]))
        }
        const oF = jF > 0 ? 600 : 0;
        iF({
          id: nF++,
          delayMs: oF
        });
        const tF = performance.now() + oF;
        let KF = 0;
        const CF = jF => {
          const pF = WF.c.clamp((jF - tF) / 600, 0, 1);
          qF(Math.round(FF + (vF - FF) * pF)), pF < 1 && (KF = requestAnimationFrame(CF))
        };
        return KF = requestAnimationFrame(CF), () => {
          cancelAnimationFrame(KF)
        }
      }), [vF, bF]);
      const XF = function(FF) {
          var jF;
          const pF = null !== (jF = tF.find((jF => FF < QF(jF)))) && void 0 !== jF ? jF : "Super";
          return {
            rarity: pF,
            progress: WF.c.clamp(FF / QF(pF), 0, 1)
          }
        }(CF),
        MF = mF(CF).at(-1);
      return (0, EF.jsxs)(EF.Fragment, {
        children: [(0, EF.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, EF.jsxs)("div", {
            className: OF()("LuckyCloverWallet", {
              Capped: MF && "Basic" !== MF
            }),
            style: MF && {
              "--luckyTierColour": dF[MF]
            },
            children: [(0, EF.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${XF.progress})`
              }
            }), lF > 0 && (0, EF.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(jF=null===gF||void 0===gF?void 0:gF.delayMs)&&void 0!==jF?jF:0}ms`
              }
            }, lF), (0, EF.jsx)("div", {
              ref: DF,
              className: OF()("LuckyCloverWalletIcon", gF && "Bounce"),
              style: {
                animationDelay: `${null!==(HF=null===gF||void 0===gF?void 0:gF.delayMs)&&void 0!==HF?HF:0}ms`
              },
              children: (0, EF.jsx)(xF.c, {
                itemName: YF,
                amount: 0
              })
            }, null !== (pF = null === gF || void 0 === gF ? void 0 : gF.id) && void 0 !== pF ? pF : 0), (0, EF.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: CF
            }), MF && (0, EF.jsx)(aF.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, hF.createPortal)(ZF.map((FF => (0, EF.jsx)(UF, {
          flyer: FF,
          target: DF,
          onDone: () => {
            yF((jF => jF.filter((jF => jF.id !== FF.id))))
          }
        }, FF.id))), document.body)]
      })
    }

    function UF(FF) {
      let {
        flyer: jF,
        target: pF,
        onDone: HF
      } = FF;
      const vF = (0, oF.useRef)(null);
      return (0, oF.useEffect)((() => {
        var FF;
        const oF = null === (FF = pF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
        if (!vF.current || !oF) return void HF();
        const {
          x: WF,
          y: tF
        } = jF, KF = WF + 140 * (Math.random() - .5), zF = tF - 30 - 40 * Math.random(), CF = vF.current.animate([{
          transform: `translate(${WF}px, ${tF}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${KF}px, ${zF}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${oF.left}px, ${oF.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: jF.delayMs,
          fill: "backwards"
        });
        return CF.onfinish = HF, () => {
          CF.cancel()
        }
      }), []), (0, EF.jsx)("div", {
        ref: vF,
        className: "LuckyCloverFlying",
        children: (0, EF.jsx)(xF.c, {
          itemName: YF,
          amount: 0
        })
      })
    }
    var eF = pF(23);
    const GF = "luckyGearUpgradeView",
      SF = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function wF(FF) {
      var jF;
      return null !== (jF = SF[FF.split(" ")[0]]) && void 0 !== jF ? jF : "#e07bff"
    }
    class cF {
      constructor(FF, jF) {
        this.selectedSlot = FF, this.itemAt = jF, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Qq(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [pF, HF, oF] of FF) this.rings.push({
          id: this.nextId++,
          slot: pF,
          colour: wF(oF),
          until: jF + 1200
        }), pF !== this.selectedSlot() && this.unseen.set(pF, {
          from: HF,
          to: oF
        });
        this.Hq()
      }
      Mq() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const jF = this.rings.filter((jF => jF.until > FF));
        let pF = jF.length !== this.rings.length;
        this.rings = jF;
        for (const [HF, {
            from: oF,
            to: vF
          }] of this.unseen) {
          const FF = this.itemAt(HF);
          (HF === this.selectedSlot() || FF !== vF && FF !== oF) && (this.unseen.delete(HF), pF = !0)
        }
        pF && this.Hq()
      }
      Hq() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, eF.l.Hq(GF, this.view)
      }
    }
    var uF = pF(1659),
      rF = pF(41967);

    function kF(FF) {
      let {
        ring: jF
      } = FF;
      const [pF, HF] = (0, oF.useState)(null);
      return (0, oF.useLayoutEffect)((() => {
        var FF, pF;
        HF(null !== (FF = null === (pF = (0, rF.b)(jF.slot)) || void 0 === pF ? void 0 : pF.getBoundingClientRect()) && void 0 !== FF ? FF : null)
      }), [jF]), pF ? (0, EF.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: pF.left,
          top: pF.top,
          width: pF.width,
          height: pF.height,
          "--ringColour": jF.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function PF(FF) {
      let {
        slot: jF
      } = FF;
      const [pF, HF] = (0, oF.useState)(null);
      return (0, oF.useLayoutEffect)((() => {
        const FF = new MutationObserver((() => {
          oF()
        }));
        let pF = null;
        const oF = () => {
          var oF, vF;
          const WF = null !== (oF = null !== (vF = document.querySelector(".BottomMiddleElements")) && void 0 !== vF ? vF : document.querySelector(".InGameUi")) && void 0 !== oF ? oF : document.body;
          WF !== pF && (FF.disconnect(), FF.observe(WF, {
            childList: !0,
            subtree: !0
          }), pF = WF), HF((0, rF.b)(jF))
        };
        return oF(), () => {
          FF.disconnect()
        }
      }), [jF]), pF ? (0, hF.createPortal)((0, EF.jsx)("div", {
        className: "LuckyGearUnseen"
      }), pF) : null
    }

    function NF(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, uF.j)(GF, jF.getView());
      return (0, EF.jsxs)(EF.Fragment, {
        children: [pF.rings.map((FF => (0, EF.jsx)(kF, {
          ring: FF
        }, FF.id))), pF.unseenSlots.map((FF => (0, EF.jsx)(PF, {
          slot: FF
        }, FF)))]
      })
    }
    const Fj = function(FF, jF, pF, WF) {
      let tF, {
          localPlayerId: KF
        } = WF,
        zF = null;
      const CF = new JF({
          itemAt: FF => tF.getItemSlot(KF, FF),
          selectedSlot: () => tF.getSelectedInventorySlotI(KF),
          swap: (FF, jF) => {
            tF.swapInventorySlots(FF, jF)
          }
        }),
        qF = new cF((() => tF.getSelectedInventorySlotI(KF)), (FF => {
          var jF;
          return null === (jF = tF.getItemSlot(KF, FF)) || void 0 === jF ? void 0 : jF.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, vF.d)()
        },
        onCreate: FF => {
          tF = FF, zF = (0, DF.P)((0, oF.createElement)(oF.Fragment, null, (0, oF.createElement)(BF), (0, oF.createElement)(NF, {
            controller: qF
          })))
        },
        onClose: () => {
          var FF;
          null === (FF = zF) || void 0 === FF || FF()
        },
        Mq: () => {
          CF.Mq(), qF.Mq()
        },
        onReceivedMessageFromServer: (FF, jF) => {
          "luckyGearUpgrade" === FF && qF.Qq(jF)
        },
        onPlayerChangeBlock: (FF, jF, pF, HF, oF, vF) => {
          "Air" !== vF && CF.onPlace(vF)
        },
        onPlayerDropItem: (FF, jF, pF, HF) => {
          CF.onDrop(jF, HF)
        },
        onPlayerAltAction: (FF, jF, pF, oF, vF, WF) => {
          if (!WF || "Mesh" !== tF.getEntityType(WF)) return;
          const KF = tF.getEntityName(WF),
            zF = Object.values(HF).find((FF => FF.name === KF));
          zF && tF.openShop(FF, !1, zF.shopTab)
        }
      }
    }
  },
  40351: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF
    });
    var HF = pF(362),
      oF = pF(39274),
      vF = pF(5639);
    const WF = ["Leaf Bed", "_Leaf Bed Head", ...HF.Uc.flatMap((FF => [`${FF} Bed`, `_${FF} Bed Head`, `${FF} Strongbed`, `_${FF} Strongbed Head`]))];

    function tF() {
      let FF;
      return {
        onCreate(jF) {
          FF = jF
        },
        altVetoBlocks: WF,
        onPlayerAttemptAltAction(jF, pF, HF, WF, tF, KF) {
          var zF;
          if ((0, oF.c)(FF.getMetaInfo(tF).rootName) && !FF.isEntityInteractable(KF) && (0, vF.h)(null === (zF = FF.cHF(jF)) || void 0 === zF ? void 0 : zF.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41967: (FF, jF, pF) => {
    function HF(FF) {
      return document.querySelector(`.HotBar [data-inven-idx="${FF}"]`)
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  39274: (FF, jF, pF) => {
    function HF(FF) {
      return FF.includes("Leaf Bed")
    }

    function oF(FF) {
      return / Bed(?: Head)?(?:\||$)/.test(FF) && !HF(FF)
    }

    function vF(FF) {
      return FF.includes(" Strongbed")
    }

    function WF(FF) {
      return HF(FF) || oF(FF) || vF(FF)
    }
    pF.d(jF, {
      c: () => WF,
      f: () => HF,
      i: () => vF,
      l: () => oF
    })
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);