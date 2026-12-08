export const id = 24;
export const ids = [24];
export const modules = {
  40473: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => pP,
      f: () => LP,
      g: () => vP,
      j: () => ZP,
      l: () => jP,
      m: () => HP,
      n: () => xP
    });
    var AP = RP(37095),
      fP = RP(3902),
      sP = RP(3904),
      SP = RP(11053),
      GP = RP(1781),
      lP = RP(39959),
      wP = RP(71),
      IP = RP(93),
      gP = RP(1536);

    function jP() {
      var PP;
      return (0, GP.l)(fP.h, (0, fP.D)()), (0, gP.jsx)(gP.Fragment, {
        children: null === (PP = (0, fP.D)()) || void 0 === PP ? void 0 : PP.content
      })
    }

    function vP(PP) {
      var JP;
      let {
        show: RP
      } = PP;
      (0, GP.l)(fP.h, (0, fP.D)());
      const lP = null === (JP = (0, fP.D)()) || void 0 === JP ? void 0 : JP.menu;
      return (0, wP.useEffect)((() => {
        var PP;
        RP || (null === lP || void 0 === lP || null === (PP = lP.onClose) || void 0 === PP || PP.call(lP), (0, sP.v)())
      }), [RP, lP]), (0, wP.useEffect)((() => RP ? (0, SP.e)(sP.C, sP.g) : void 0), [RP]), (0, gP.jsx)(AP.e, {
        showing: RP,
        globallyUniqueKey: "clientGameMenu",
        children: null === lP || void 0 === lP ? void 0 : lP.content
      })
    }
    const yP = new Map;

    function zP(PP) {
      let JP = yP.get(PP);
      return JP || (JP = new lP.b, yP.set(PP, JP)), JP
    }

    function pP(PP) {
      let {
        placement: JP = "bottom"
      } = PP;
      const RP = (0, wP.useRef)(null);
      return (0, wP.useLayoutEffect)((() => zP(JP).claim(RP.current)), [JP]), (0, gP.jsx)("div", {
        ref: RP,
        id: `clientGameHud-${JP}`,
        style: {
          display: "contents"
        }
      })
    }

    function xP(PP) {
      return (0, lP.c)(zP(PP))
    }

    function LP(PP) {
      let {
        children: JP,
        placement: RP = "bottom"
      } = PP;
      const AP = xP(RP);
      return AP ? (0, IP.createPortal)(JP, AP) : null
    }
    const HP = new lP.b;

    function ZP() {
      const PP = (0, lP.c)(HP);
      return (0, gP.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === PP ? void 0 : {
          "--top-hud-floor": `${PP}px`
        },
        children: (0, gP.jsx)(pP, {
          placement: "topCentre"
        })
      })
    }
  },
  37095: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => sP
    });
    var AP = RP(6171),
      fP = RP(6177);

    function sP(PP) {
      let {
        children: JP,
        showing: RP,
        globallyUniqueKey: sP,
        alwaysMountChildren: SP = !1,
        doGameplayStartStopOnShow: GP = !0,
        keepsMovement: lP = !1
      } = PP;
      return (0, fP.e)(!0, RP, sP, lP), (0, AP.c)(GP, RP), RP || SP ? JP : null
    }
  },
  11053: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => sP,
      e: () => fP
    });
    let AP = null;
    const fP = function(PP) {
        const JP = {
          cycle: PP,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return AP = JP, () => {
          AP === JP && (AP = null)
        }
      },
      sP = () => {
        var PP;
        return null !== (PP = AP) && void 0 !== PP && PP.canCycle() ? AP.cycle : null
      }
  },
  43682: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => PJ
    });
    const AP = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var fP = RP(71),
      sP = RP(41970),
      SP = RP(457);
    const GP = ["Basic", "Rare", "Super"];

    function lP(PP, JP) {
      return `${"Basic"===JP?"":`${JP} `}${"Simple"===PP?"":`${PP} `}Lucky Block`
    }
    const wP = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((PP => GP.map((JP => [lP(PP, JP), {
      category: PP,
      rarity: JP
    }])))));
    wP.keys();

    function IP(PP) {
      return wP.get(PP)
    }
    const gP = "Obsidian",
      jP = ["Cobweb"],
      vP = [...["Red", "Blue", "Green", "Yellow"].map((PP => `${(0,SP.$)(PP)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", gP, ...jP];

    function yP(PP) {
      return vP.includes(PP)
    }
    var zP = RP(766);

    function pP(PP, JP) {
      const RP = IP(PP);
      if (RP) {
        const PP = IP(JP);
        if (!PP) return;
        const AP = GP.length - 1 - GP.indexOf(PP.rarity);
        return (PP.category === RP.category ? 0 : 1) * GP.length + AP
      }
      if (!yP(PP)) return;
      if (JP === PP) return 0;
      const AP = PP => yP(PP) && !jP.includes(PP) && PP !== gP;
      return AP(PP) && AP(JP) ? 1 : void 0
    }
    const xP = [...Array.from({
      length: zP.o - zP.l
    }, ((PP, JP) => zP.l + JP)), ...Array.from({
      length: zP.l
    }, ((PP, JP) => JP))];
    class LP {
      constructor(PP) {
        this.inventory = PP, this.pending = new Map
      }
      onPlace(PP) {
        var JP;
        const RP = this.inventory.selectedSlot(),
          AP = this.inventory.itemAt(RP);
        (null === AP || void 0 === AP ? void 0 : AP.name) === PP && (null !== (JP = AP.amount) && void 0 !== JP ? JP : 1) <= 1 && HP(PP) && this.pending.set(RP, PP)
      }
      onDrop(PP, JP) {
        JP < zP.l && null === this.inventory.itemAt(JP) && HP(PP) && this.refill(JP, PP)
      }
      cg() {
        const PP = [...this.pending];
        this.pending.clear();
        for (const [JP, RP] of PP) null === this.inventory.itemAt(JP) && this.refill(JP, RP)
      }
      refill(PP, JP) {
        const RP = function(PP, JP, RP, AP) {
          let fP, sP = 1 / 0;
          for (const SP of xP) {
            if (SP === JP) continue;
            const GP = AP(SP);
            if (!GP || SP < zP.l && JP !== RP) continue;
            const lP = pP(PP, GP.name);
            void 0 !== lP && lP < sP && (fP = SP, sP = lP)
          }
          return fP
        }(JP, PP, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== RP && this.inventory.swap(PP, RP)
      }
    }

    function HP(PP) {
      return !!IP(PP) || yP(PP)
    }
    var ZP = RP(3902),
      nP = RP(93),
      DP = RP(1337),
      TP = RP.n(DP);
    const hP = "Lucky Clover",
      aP = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function YP(PP) {
      return aP[PP][0]
    }

    function iP(PP) {
      return GP.filter((JP => PP >= YP(JP)))
    }
    var WP = RP(445),
      mP = RP(3867),
      OP = RP(16),
      rP = RP(4739),
      XP = RP(2537),
      oP = RP(40473),
      NP = RP(1706);
    var cP = RP(4500),
      FP = RP(1536);
    const kP = {
      Basic: SP.M.whiteUiText,
      Rare: SP.M.goldUiText,
      Super: SP.M.cyanUiText
    };
    let qP = 1;

    function eP() {
      const PP = (0, mP.j)("currencyAmounts"),
        JP = null === PP || void 0 === PP ? void 0 : PP.Clovers;
      return !JP || JP.hidden ? null : (0, FP.jsx)(oP.f, {
        children: (0, FP.jsx)(dP, {
          amount: JP.amount
        })
      })
    }

    function dP(PP) {
      var JP, RP, AP;
      let {
        amount: sP
      } = PP;
      const {
        openEverythingMenuName: lP
      } = (0, OP.q)(["openEverythingMenuName"]), wP = (0, rP.d)(), [IP, gP] = (0, fP.useState)(sP), [jP, vP] = (0, fP.useState)(null), [yP, zP] = (0, fP.useState)(0), [pP, xP] = (0, fP.useState)([]), LP = (0, fP.useRef)(sP), HP = (0, fP.useRef)(!1), ZP = (0, fP.useRef)(null), DP = lP === WP.r.SHOP;
      (0, fP.useEffect)((() => {
        const PP = LP.current;
        if (LP.current = sP, sP <= PP || DP) return void gP(sP);
        const JP = wP || pP.length > 0 || (0, cP.b)() ? 0 : (RP = sP - PP, AP = !HP.current, RP <= 0 || !AP && RP < 40 ? 0 : Math.min(4, Math.ceil(RP / 30)));
        var RP, AP;
        if (HP.current = !0, iP(sP).length > iP(PP).length && zP(qP++), JP > 0) {
          const PP = [];
          for (let RP = 0; RP < JP; RP++) PP.push({
            id: qP++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * RP
          });
          xP((JP => [...JP, ...PP]))
        }
        const fP = JP > 0 ? 600 : 0;
        vP({
          id: qP++,
          delayMs: fP
        });
        const GP = performance.now() + fP;
        let lP = 0;
        const IP = JP => {
          const RP = SP.b.clamp((JP - GP) / 600, 0, 1);
          gP(Math.round(PP + (sP - PP) * RP)), RP < 1 && (lP = requestAnimationFrame(IP))
        };
        return lP = requestAnimationFrame(IP), () => {
          cancelAnimationFrame(lP)
        }
      }), [sP, DP]);
      const aP = function(PP) {
          var JP;
          const RP = null !== (JP = GP.find((JP => PP < YP(JP)))) && void 0 !== JP ? JP : "Super";
          return {
            rarity: RP,
            progress: SP.b.clamp(PP / YP(RP), 0, 1)
          }
        }(IP),
        mP = iP(IP).at(-1);
      return (0, FP.jsxs)(FP.Fragment, {
        children: [(0, FP.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, FP.jsxs)("div", {
            className: TP()("LuckyCloverWallet", {
              Capped: mP && "Basic" !== mP
            }),
            style: mP && {
              "--luckyTierColour": kP[mP]
            },
            children: [(0, FP.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${aP.progress})`
              }
            }), yP > 0 && (0, FP.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(JP=null===jP||void 0===jP?void 0:jP.delayMs)&&void 0!==JP?JP:0}ms`
              }
            }, yP), (0, FP.jsx)("div", {
              ref: ZP,
              className: TP()("LuckyCloverWalletIcon", jP && "Bounce"),
              style: {
                animationDelay: `${null!==(AP=null===jP||void 0===jP?void 0:jP.delayMs)&&void 0!==AP?AP:0}ms`
              },
              children: (0, FP.jsx)(XP.d, {
                itemName: hP,
                amount: 0
              })
            }, null !== (RP = null === jP || void 0 === jP ? void 0 : jP.id) && void 0 !== RP ? RP : 0), (0, FP.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: IP
            }), mP && (0, FP.jsx)(NP.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, nP.createPortal)(pP.map((PP => (0, FP.jsx)(KP, {
          flyer: PP,
          target: ZP,
          onDone: () => {
            xP((JP => JP.filter((JP => JP.id !== PP.id))))
          }
        }, PP.id))), document.body)]
      })
    }

    function KP(PP) {
      let {
        flyer: JP,
        target: RP,
        onDone: AP
      } = PP;
      const sP = (0, fP.useRef)(null);
      return (0, fP.useEffect)((() => {
        var PP;
        const fP = null === (PP = RP.current) || void 0 === PP ? void 0 : PP.getBoundingClientRect();
        if (!sP.current || !fP) return void AP();
        const {
          x: SP,
          y: GP
        } = JP, lP = SP + 140 * (Math.random() - .5), wP = GP - 30 - 40 * Math.random(), IP = sP.current.animate([{
          transform: `translate(${SP}px, ${GP}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${lP}px, ${wP}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${fP.left}px, ${fP.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: JP.delayMs,
          fill: "backwards"
        });
        return IP.onfinish = AP, () => {
          IP.cancel()
        }
      }), []), (0, FP.jsx)("div", {
        ref: sP,
        className: "LuckyCloverFlying",
        children: (0, FP.jsx)(XP.d, {
          itemName: hP,
          amount: 0
        })
      })
    }
    var BP = RP(23);
    const QP = "luckyGearUpgradeView",
      CP = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function MP(PP) {
      var JP;
      return null !== (JP = CP[PP.split(" ")[0]]) && void 0 !== JP ? JP : "#e07bff"
    }
    class UP {
      constructor(PP, JP) {
        this.selectedSlot = PP, this.itemAt = JP, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Xg(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [RP, AP, fP] of PP) this.rings.push({
          id: this.nextId++,
          slot: RP,
          colour: MP(fP),
          until: JP + 1200
        }), RP !== this.selectedSlot() && this.unseen.set(RP, {
          from: AP,
          to: fP
        });
        this.lg()
      }
      cg() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const JP = this.rings.filter((JP => JP.until > PP));
        let RP = JP.length !== this.rings.length;
        this.rings = JP;
        for (const [AP, {
            from: fP,
            to: sP
          }] of this.unseen) {
          const PP = this.itemAt(AP);
          (AP === this.selectedSlot() || PP !== sP && PP !== fP) && (this.unseen.delete(AP), RP = !0)
        }
        RP && this.lg()
      }
      lg() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, BP.m.lg(QP, this.view)
      }
    }
    var tP = RP(1781),
      bP = RP(43639);

    function VP(PP) {
      let {
        ring: JP
      } = PP;
      const [RP, AP] = (0, fP.useState)(null);
      return (0, fP.useLayoutEffect)((() => {
        var PP, RP;
        AP(null !== (PP = null === (RP = (0, bP.c)(JP.slot)) || void 0 === RP ? void 0 : RP.getBoundingClientRect()) && void 0 !== PP ? PP : null)
      }), [JP]), RP ? (0, FP.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: RP.left,
          top: RP.top,
          width: RP.width,
          height: RP.height,
          "--ringColour": JP.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function EP(PP) {
      let {
        slot: JP
      } = PP;
      const [RP, AP] = (0, fP.useState)(null);
      return (0, fP.useLayoutEffect)((() => {
        const PP = new MutationObserver((() => {
          fP()
        }));
        let RP = null;
        const fP = () => {
          var fP, sP;
          const SP = null !== (fP = null !== (sP = document.querySelector(".BottomMiddleElements")) && void 0 !== sP ? sP : document.querySelector(".InGameUi")) && void 0 !== fP ? fP : document.body;
          SP !== RP && (PP.disconnect(), PP.observe(SP, {
            childList: !0,
            subtree: !0
          }), RP = SP), AP((0, bP.c)(JP))
        };
        return fP(), () => {
          PP.disconnect()
        }
      }), [JP]), RP ? (0, nP.createPortal)((0, FP.jsx)("div", {
        className: "LuckyGearUnseen"
      }), RP) : null
    }

    function uP(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, tP.l)(QP, JP.getView());
      return (0, FP.jsxs)(FP.Fragment, {
        children: [RP.rings.map((PP => (0, FP.jsx)(VP, {
          ring: PP
        }, PP.id))), RP.unseenSlots.map((PP => (0, FP.jsx)(EP, {
          slot: PP
        }, PP)))]
      })
    }
    const PJ = function(PP, JP, RP, SP) {
      let GP, {
          localPlayerId: lP
        } = SP,
        wP = null;
      const IP = new LP({
          itemAt: PP => GP.getItemSlot(lP, PP),
          selectedSlot: () => GP.getSelectedInventorySlotI(lP),
          swap: (PP, JP) => {
            GP.swapInventorySlots(PP, JP)
          }
        }),
        gP = new UP((() => GP.getSelectedInventorySlotI(lP)), (PP => {
          var JP;
          return null === (JP = GP.getItemSlot(lP, PP)) || void 0 === JP ? void 0 : JP.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, sP.c)()
        },
        onCreate: PP => {
          GP = PP, wP = (0, ZP.R)((0, fP.createElement)(fP.Fragment, null, (0, fP.createElement)(eP), (0, fP.createElement)(uP, {
            controller: gP
          })))
        },
        onClose: () => {
          var PP;
          null === (PP = wP) || void 0 === PP || PP()
        },
        cg: () => {
          IP.cg(), gP.cg()
        },
        onReceivedMessageFromServer: (PP, JP) => {
          "luckyGearUpgrade" === PP && gP.Xg(JP)
        },
        onPlayerChangeBlock: (PP, JP, RP, AP, fP, sP) => {
          "Air" !== sP && IP.onPlace(sP)
        },
        onPlayerDropItem: (PP, JP, RP, AP) => {
          IP.onDrop(JP, AP)
        },
        onPlayerAltAction: (PP, JP, RP, fP, sP, SP) => {
          if (!SP || "Mesh" !== GP.getEntityType(SP)) return;
          const lP = GP.getEntityName(SP),
            wP = Object.values(AP).find((PP => PP.name === lP));
          wP && GP.openShop(PP, !1, wP.shopTab)
        }
      }
    }
  },
  41970: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => GP
    });
    var AP = RP(457),
      fP = RP(40815),
      sP = RP(6113);
    const SP = ["Leaf Bed", "_Leaf Bed Head", ...AP.id.flatMap((PP => [`${PP} Bed`, `_${PP} Bed Head`, `${PP} Strongbed`, `_${PP} Strongbed Head`]))];

    function GP() {
      let PP;
      return {
        onCreate(JP) {
          PP = JP
        },
        altVetoBlocks: SP,
        onPlayerAttemptAltAction(JP, RP, AP, SP, GP, lP) {
          var wP;
          if ((0, fP.d)(PP.getMetaInfo(GP).rootName) && !PP.isEntityInteractable(lP) && (0, sP.d)(null === (wP = PP.hsP(JP)) || void 0 === wP ? void 0 : wP.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43639: (PP, JP, RP) => {
    function AP(PP) {
      return document.querySelector(`.HotBar [data-inven-idx="${PP}"]`)
    }
    RP.d(JP, {
      c: () => AP
    })
  },
  39959: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP,
      c: () => sP
    });
    var AP = RP(71);
    class fP {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(PP) {
        if (PP !== this.value) {
          this.value = PP;
          for (const PP of this.listeners) PP()
        }
      }
      claim(PP) {
        return this.set(PP), () => {
          this.value === PP && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
    }

    function sP(PP) {
      const [JP, RP] = (0, AP.useState)((() => PP.get()));
      return (0, AP.useEffect)((() => (RP(PP.get()), PP.subscribe((() => {
        RP(PP.get())
      })))), [PP]), JP
    }
  },
  40815: (PP, JP, RP) => {
    function AP(PP) {
      return PP.includes("Leaf Bed")
    }

    function fP(PP) {
      return / Bed(?: Head)?(?:\||$)/.test(PP) && !AP(PP)
    }

    function sP(PP) {
      return PP.includes(" Strongbed")
    }

    function SP(PP) {
      return AP(PP) || fP(PP) || sP(PP)
    }
    RP.d(JP, {
      d: () => SP,
      g: () => AP,
      h: () => sP,
      j: () => fP
    })
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);