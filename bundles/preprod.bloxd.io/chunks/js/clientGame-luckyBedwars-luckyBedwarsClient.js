export const id = 23;
export const ids = [23];
export const modules = {
  39510: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => wV,
      g: () => nV,
      i: () => bV,
      m: () => cV
    });
    var tV = PV(36429),
      pV = PV(3750),
      fV = PV(3759),
      IV = PV(10445),
      SV = PV(1728),
      gV = PV(70),
      jV = PV(87),
      ZV = PV(1452);

    function cV() {
      var VV;
      return (0, SV.j)(pV.f, (0, pV.C)()), (0, ZV.jsx)(ZV.Fragment, {
        children: null === (VV = (0, pV.C)()) || void 0 === VV ? void 0 : VV.content
      })
    }

    function bV(VV) {
      var XV;
      let {
        show: PV
      } = VV;
      (0, SV.j)(pV.f, (0, pV.C)());
      const jV = null === (XV = (0, pV.C)()) || void 0 === XV ? void 0 : XV.menu;
      return (0, gV.useEffect)((() => {
        var VV;
        PV || (null === jV || void 0 === jV || null === (VV = jV.onClose) || void 0 === VV || VV.call(jV), (0, fV.p)())
      }), [PV, jV]), (0, gV.useEffect)((() => PV ? (0, IV.d)(fV.v, fV.g) : void 0), [PV]), (0, ZV.jsx)(tV.b, {
        showing: PV,
        globallyUniqueKey: "clientGameMenu",
        children: null === jV || void 0 === jV ? void 0 : jV.content
      })
    }
    const kV = new Map,
      LV = new Set;

    function TV(VV, XV) {
      XV ? kV.set(VV, XV) : kV.delete(VV);
      for (const PV of LV) PV()
    }

    function wV(VV) {
      let {
        placement: XV = "bottom"
      } = VV;
      const PV = (0, gV.useRef)(null);
      return (0, gV.useLayoutEffect)((() => {
        const VV = PV.current;
        return TV(XV, VV), () => {
          kV.get(XV) === VV && TV(XV, null)
        }
      }), [XV]), (0, ZV.jsx)("div", {
        ref: PV,
        id: `clientGameHud-${XV}`,
        style: {
          display: "contents"
        }
      })
    }

    function nV(VV) {
      let {
        children: XV,
        placement: PV = "bottom"
      } = VV;
      const [tV, pV] = (0, gV.useState)((() => {
        var VV;
        return null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null
      }));
      return (0, gV.useEffect)((() => {
        const VV = () => {
          var VV;
          pV(null !== (VV = kV.get(PV)) && void 0 !== VV ? VV : null)
        };
        return LV.add(VV), VV(), () => {
          LV.delete(VV)
        }
      }), [PV]), tV ? (0, jV.createPortal)(XV, tV) : null
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  10445: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV,
      d: () => pV
    });
    let tV = null;
    const pV = function(VV) {
        const XV = {
          cycle: VV,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return tV = XV, () => {
          tV === XV && (tV = null)
        }
      },
      fV = () => {
        var VV;
        return null !== (VV = tV) && void 0 !== VV && VV.canCycle() ? tV.cycle : null
      }
  },
  42556: (VV, XV, PV) => {
    PV.r(XV), PV.d(XV, {
      default: () => VX
    });
    const tV = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var pV = PV(70),
      fV = PV(40929),
      IV = PV(411);
    const SV = ["Basic", "Rare", "Super"];

    function gV(VV, XV) {
      return `${"Basic"===XV?"":`${XV} `}${"Simple"===VV?"":`${VV} `}Lucky Block`
    }
    const jV = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((VV => SV.map((XV => [gV(VV, XV), {
      category: VV,
      rarity: XV
    }])))));
    jV.keys();

    function ZV(VV) {
      return jV.get(VV)
    }
    const cV = "Obsidian",
      bV = ["Cobweb"],
      kV = [...["Red", "Blue", "Green", "Yellow"].map((VV => `${(0,IV.$)(VV)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", cV, ...bV];

    function LV(VV) {
      return kV.includes(VV)
    }
    var TV = PV(674);

    function wV(VV, XV) {
      const PV = ZV(VV);
      if (PV) {
        const VV = ZV(XV);
        if (!VV) return;
        const tV = SV.length - 1 - SV.indexOf(VV.rarity);
        return (VV.category === PV.category ? 0 : 1) * SV.length + tV
      }
      if (!LV(VV)) return;
      if (XV === VV) return 0;
      const tV = VV => LV(VV) && !bV.includes(VV) && VV !== cV;
      return tV(VV) && tV(XV) ? 1 : void 0
    }
    const nV = [...Array.from({
      length: TV.s - TV.p
    }, ((VV, XV) => TV.p + XV)), ...Array.from({
      length: TV.p
    }, ((VV, XV) => XV))];
    class eV {
      constructor(VV) {
        this.inventory = VV, this.pending = new Map
      }
      onPlace(VV) {
        var XV;
        const PV = this.inventory.selectedSlot(),
          tV = this.inventory.itemAt(PV);
        (null === tV || void 0 === tV ? void 0 : tV.name) === VV && (null !== (XV = tV.amount) && void 0 !== XV ? XV : 1) <= 1 && sV(VV) && this.pending.set(PV, VV)
      }
      onDrop(VV, XV) {
        XV < TV.p && null === this.inventory.itemAt(XV) && sV(VV) && this.refill(XV, VV)
      }
      rc() {
        const VV = [...this.pending];
        this.pending.clear();
        for (const [XV, PV] of VV) null === this.inventory.itemAt(XV) && this.refill(XV, PV)
      }
      refill(VV, XV) {
        const PV = function(VV, XV, PV, tV) {
          let pV, fV = 1 / 0;
          for (const IV of nV) {
            if (IV === XV) continue;
            const SV = tV(IV);
            if (!SV || IV < TV.p && XV !== PV) continue;
            const gV = wV(VV, SV.name);
            void 0 !== gV && gV < fV && (pV = IV, fV = gV)
          }
          return pV
        }(XV, VV, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== PV && this.inventory.swap(VV, PV)
      }
    }

    function sV(VV) {
      return !!ZV(VV) || LV(VV)
    }
    var YV = PV(3750),
      UV = PV(87),
      CV = PV(1250),
      lV = PV.n(CV);
    const EV = "Lucky Clover",
      OV = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function FV(VV) {
      return OV[VV][0]
    }

    function KV(VV) {
      return SV.filter((XV => VV >= FV(XV)))
    }
    var rV = PV(396),
      WV = PV(3727),
      dV = PV(24),
      aV = PV(4036),
      iV = PV(2288),
      zV = PV(39510),
      uV = PV(1596);
    var vV = PV(4910),
      DV = PV(1452);
    const BV = {
      Basic: IV.L.whiteUiText,
      Rare: IV.L.goldUiText,
      Super: IV.L.cyanUiText
    };
    let QV = 1;

    function oV() {
      const VV = (0, WV.k)("currencyAmounts"),
        XV = null === VV || void 0 === VV ? void 0 : VV.Clovers;
      return !XV || XV.hidden ? null : (0, DV.jsx)(zV.g, {
        children: (0, DV.jsx)(hV, {
          amount: XV.amount
        })
      })
    }

    function hV(VV) {
      var XV, PV, tV;
      let {
        amount: fV
      } = VV;
      const {
        openEverythingMenuName: gV
      } = (0, dV.k)(["openEverythingMenuName"]), jV = (0, aV.c)(), [ZV, cV] = (0, pV.useState)(fV), [bV, kV] = (0, pV.useState)(null), [LV, TV] = (0, pV.useState)(0), [wV, nV] = (0, pV.useState)([]), eV = (0, pV.useRef)(fV), sV = (0, pV.useRef)(!1), YV = (0, pV.useRef)(null), CV = gV === rV.m.SHOP;
      (0, pV.useEffect)((() => {
        const VV = eV.current;
        if (eV.current = fV, fV <= VV || CV) return void cV(fV);
        const XV = jV || wV.length > 0 || (0, vV.b)() ? 0 : (PV = fV - VV, tV = !sV.current, PV <= 0 || !tV && PV < 40 ? 0 : Math.min(4, Math.ceil(PV / 30)));
        var PV, tV;
        if (sV.current = !0, KV(fV).length > KV(VV).length && TV(QV++), XV > 0) {
          const VV = [];
          for (let PV = 0; PV < XV; PV++) VV.push({
            id: QV++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * PV
          });
          nV((XV => [...XV, ...VV]))
        }
        const pV = XV > 0 ? 600 : 0;
        kV({
          id: QV++,
          delayMs: pV
        });
        const SV = performance.now() + pV;
        let gV = 0;
        const ZV = XV => {
          const PV = IV.e.clamp((XV - SV) / 600, 0, 1);
          cV(Math.round(VV + (fV - VV) * PV)), PV < 1 && (gV = requestAnimationFrame(ZV))
        };
        return gV = requestAnimationFrame(ZV), () => {
          cancelAnimationFrame(gV)
        }
      }), [fV, CV]);
      const OV = function(VV) {
          var XV;
          const PV = null !== (XV = SV.find((XV => VV < FV(XV)))) && void 0 !== XV ? XV : "Super";
          return {
            rarity: PV,
            progress: IV.e.clamp(VV / FV(PV), 0, 1)
          }
        }(ZV),
        WV = KV(ZV).at(-1);
      return (0, DV.jsxs)(DV.Fragment, {
        children: [(0, DV.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, DV.jsxs)("div", {
            className: lV()("LuckyCloverWallet", {
              Capped: WV && "Basic" !== WV
            }),
            style: WV && {
              "--luckyTierColour": BV[WV]
            },
            children: [(0, DV.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${OV.progress})`
              }
            }), LV > 0 && (0, DV.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(XV=null===bV||void 0===bV?void 0:bV.delayMs)&&void 0!==XV?XV:0}ms`
              }
            }, LV), (0, DV.jsx)("div", {
              ref: YV,
              className: lV()("LuckyCloverWalletIcon", bV && "Bounce"),
              style: {
                animationDelay: `${null!==(tV=null===bV||void 0===bV?void 0:bV.delayMs)&&void 0!==tV?tV:0}ms`
              },
              children: (0, DV.jsx)(iV.e, {
                itemName: EV,
                amount: 0
              })
            }, null !== (PV = null === bV || void 0 === bV ? void 0 : bV.id) && void 0 !== PV ? PV : 0), (0, DV.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: ZV
            }), WV && (0, DV.jsx)(uV.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, UV.createPortal)(wV.map((VV => (0, DV.jsx)(qV, {
          flyer: VV,
          target: YV,
          onDone: () => {
            nV((XV => XV.filter((XV => XV.id !== VV.id))))
          }
        }, VV.id))), document.body)]
      })
    }

    function qV(VV) {
      let {
        flyer: XV,
        target: PV,
        onDone: tV
      } = VV;
      const fV = (0, pV.useRef)(null);
      return (0, pV.useEffect)((() => {
        var VV;
        const pV = null === (VV = PV.current) || void 0 === VV ? void 0 : VV.getBoundingClientRect();
        if (!fV.current || !pV) return void tV();
        const {
          x: IV,
          y: SV
        } = XV, gV = IV + 140 * (Math.random() - .5), jV = SV - 30 - 40 * Math.random(), ZV = fV.current.animate([{
          transform: `translate(${IV}px, ${SV}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${gV}px, ${jV}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${pV.left}px, ${pV.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: XV.delayMs,
          fill: "backwards"
        });
        return ZV.onfinish = tV, () => {
          ZV.cancel()
        }
      }), []), (0, DV.jsx)("div", {
        ref: fV,
        className: "LuckyCloverFlying",
        children: (0, DV.jsx)(iV.e, {
          itemName: EV,
          amount: 0
        })
      })
    }
    var GV = PV(32);
    const JV = "luckyGearUpgradeView",
      NV = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function RV(VV) {
      var XV;
      return null !== (XV = NV[VV.split(" ")[0]]) && void 0 !== XV ? XV : "#e07bff"
    }
    class MV {
      constructor(VV, XV) {
        this.selectedSlot = VV, this.itemAt = XV, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Oc(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [PV, tV, pV] of VV) this.rings.push({
          id: this.nextId++,
          slot: PV,
          colour: RV(pV),
          until: XV + 1200
        }), PV !== this.selectedSlot() && this.unseen.set(PV, {
          from: tV,
          to: pV
        });
        this.mZ()
      }
      rc() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const XV = this.rings.filter((XV => XV.until > VV));
        let PV = XV.length !== this.rings.length;
        this.rings = XV;
        for (const [tV, {
            from: pV,
            to: fV
          }] of this.unseen) {
          const VV = this.itemAt(tV);
          (tV === this.selectedSlot() || VV !== fV && VV !== pV) && (this.unseen.delete(tV), PV = !0)
        }
        PV && this.mZ()
      }
      mZ() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, GV.j.mZ(JV, this.view)
      }
    }
    var AV = PV(1728),
      yV = PV(42516);

    function xV(VV) {
      let {
        ring: XV
      } = VV;
      const [PV, tV] = (0, pV.useState)(null);
      return (0, pV.useLayoutEffect)((() => {
        var VV, PV;
        tV(null !== (VV = null === (PV = (0, yV.c)(XV.slot)) || void 0 === PV ? void 0 : PV.getBoundingClientRect()) && void 0 !== VV ? VV : null)
      }), [XV]), PV ? (0, DV.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: PV.left,
          top: PV.top,
          width: PV.width,
          height: PV.height,
          "--ringColour": XV.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function HV(VV) {
      let {
        slot: XV
      } = VV;
      const [PV, tV] = (0, pV.useState)(null);
      return (0, pV.useLayoutEffect)((() => {
        const VV = new MutationObserver((() => {
          pV()
        }));
        let PV = null;
        const pV = () => {
          var pV, fV;
          const IV = null !== (pV = null !== (fV = document.querySelector(".BottomMiddleElements")) && void 0 !== fV ? fV : document.querySelector(".InGameUi")) && void 0 !== pV ? pV : document.body;
          IV !== PV && (VV.disconnect(), VV.observe(IV, {
            childList: !0,
            subtree: !0
          }), PV = IV), tV((0, yV.c)(XV))
        };
        return pV(), () => {
          VV.disconnect()
        }
      }), [XV]), PV ? (0, UV.createPortal)((0, DV.jsx)("div", {
        className: "LuckyGearUnseen"
      }), PV) : null
    }

    function mV(VV) {
      let {
        controller: XV
      } = VV;
      const PV = (0, AV.j)(JV, XV.getView());
      return (0, DV.jsxs)(DV.Fragment, {
        children: [PV.rings.map((VV => (0, DV.jsx)(xV, {
          ring: VV
        }, VV.id))), PV.unseenSlots.map((VV => (0, DV.jsx)(HV, {
          slot: VV
        }, VV)))]
      })
    }
    const VX = function(VV, XV, PV, IV) {
      let SV, {
          localPlayerId: gV
        } = IV,
        jV = null;
      const ZV = new eV({
          itemAt: VV => SV.getItemSlot(gV, VV),
          selectedSlot: () => SV.getSelectedInventorySlotI(gV),
          swap: (VV, XV) => {
            SV.swapInventorySlots(VV, XV)
          }
        }),
        cV = new MV((() => SV.getSelectedInventorySlotI(gV)), (VV => {
          var XV;
          return null === (XV = SV.getItemSlot(gV, VV)) || void 0 === XV ? void 0 : XV.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, fV.d)()
        },
        onCreate: VV => {
          SV = VV, jV = (0, YV.U)((0, pV.createElement)(pV.Fragment, null, (0, pV.createElement)(oV), (0, pV.createElement)(mV, {
            controller: cV
          })))
        },
        onClose: () => {
          var VV;
          null === (VV = jV) || void 0 === VV || VV()
        },
        rc: () => {
          ZV.rc(), cV.rc()
        },
        onReceivedMessageFromServer: (VV, XV) => {
          "luckyGearUpgrade" === VV && cV.Oc(XV)
        },
        onPlayerChangeBlock: (VV, XV, PV, tV, pV, fV) => {
          "Air" !== fV && ZV.onPlace(fV)
        },
        onPlayerDropItem: (VV, XV, PV, tV) => {
          ZV.onDrop(XV, tV)
        },
        onPlayerAltAction: (VV, XV, PV, pV, fV, IV) => {
          if (!IV || "Mesh" !== SV.getEntityType(IV)) return;
          const gV = SV.getEntityName(IV),
            jV = Object.values(tV).find((VV => VV.name === gV));
          jV && SV.openShop(VV, !1, jV.shopTab)
        }
      }
    }
  },
  40929: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => SV
    });
    var tV = PV(411),
      pV = PV(39830),
      fV = PV(5785);
    const IV = ["Leaf Bed", "_Leaf Bed Head", ...tV.Zc.flatMap((VV => [`${VV} Bed`, `_${VV} Bed Head`, `${VV} Strongbed`, `_${VV} Strongbed Head`]))];

    function SV() {
      let VV;
      return {
        onCreate(XV) {
          VV = XV
        },
        altVetoBlocks: IV,
        onPlayerAttemptAltAction(XV, PV, tV, IV, SV, gV) {
          var jV;
          if ((0, pV.e)(VV.getMetaInfo(SV).rootName) && !VV.isEntityInteractable(gV) && (0, fV.f)(null === (jV = VV.HtV(XV)) || void 0 === jV ? void 0 : jV.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42516: (VV, XV, PV) => {
    function tV(VV) {
      return document.querySelector(`.HotBar [data-inven-idx="${VV}"]`)
    }
    PV.d(XV, {
      c: () => tV
    })
  },
  39830: (VV, XV, PV) => {
    function tV(VV) {
      return VV.includes("Leaf Bed")
    }

    function pV(VV) {
      return / Bed(?: Head)?(?:\||$)/.test(VV) && !tV(VV)
    }

    function fV(VV) {
      return VV.includes(" Strongbed")
    }

    function IV(VV) {
      return tV(VV) || pV(VV) || fV(VV)
    }
    PV.d(XV, {
      e: () => IV,
      i: () => tV,
      m: () => fV,
      q: () => pV
    })
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);