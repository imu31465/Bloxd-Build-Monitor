export const id = 25;
export const ids = [25];
export const modules = {
  67267: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => JJ
    });
    const pI = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var rI = iI(66),
      mI = iI(66792),
      EI = iI(468);
    const gI = ["Basic", "Rare", "Super"];

    function wI(II, JI) {
      return `${"Basic"===JI?"":`${JI} `}${"Simple"===II?"":`${II} `}Lucky Block`
    }
    const MI = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((II => gI.map((JI => [wI(II, JI), {
      category: II,
      rarity: JI
    }])))));
    MI.keys();

    function uI(II) {
      return MI.get(II)
    }
    const xI = "Obsidian",
      kI = ["Cobweb"],
      eI = [...["Red", "Blue", "Green", "Yellow"].map((II => `${(0,EI.T)(II)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", xI, ...kI];

    function PI(II) {
      return eI.includes(II)
    }
    var DI = iI(784);

    function LI(II, JI) {
      const iI = uI(II);
      if (iI) {
        const II = uI(JI);
        if (!II) return;
        const pI = gI.length - 1 - gI.indexOf(II.rarity);
        return (II.category === iI.category ? 0 : 1) * gI.length + pI
      }
      if (!PI(II)) return;
      if (JI === II) return 0;
      const pI = II => PI(II) && !kI.includes(II) && II !== xI;
      return pI(II) && pI(JI) ? 1 : void 0
    }
    const XI = [...Array.from({
      length: DI.m - DI.j
    }, ((II, JI) => DI.j + JI)), ...Array.from({
      length: DI.j
    }, ((II, JI) => JI))];
    class HI {
      constructor(II) {
        this.inventory = II, this.pending = new Map
      }
      onPlace(II) {
        var JI;
        const iI = this.inventory.selectedSlot(),
          pI = this.inventory.itemAt(iI);
        (null === pI || void 0 === pI ? void 0 : pI.name) === II && (null !== (JI = pI.amount) && void 0 !== JI ? JI : 1) <= 1 && qI(II) && this.pending.set(iI, II)
      }
      onDrop(II, JI) {
        JI < DI.j && null === this.inventory.itemAt(JI) && qI(II) && this.refill(JI, II)
      }
      Tx() {
        const II = [...this.pending];
        this.pending.clear();
        for (const [JI, iI] of II) null === this.inventory.itemAt(JI) && this.refill(JI, iI)
      }
      refill(II, JI) {
        const iI = function(II, JI, iI, pI) {
          let rI, mI = 1 / 0;
          for (const EI of XI) {
            if (EI === JI) continue;
            const gI = pI(EI);
            if (!gI || EI < DI.j && JI !== iI) continue;
            const wI = LI(II, gI.name);
            void 0 !== wI && wI < mI && (rI = EI, mI = wI)
          }
          return rI
        }(JI, II, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== iI && this.inventory.swap(II, iI)
      }
    }

    function qI(II) {
      return !!uI(II) || PI(II)
    }
    var hI = iI(66800),
      ZI = iI(88),
      KI = iI(1427),
      yI = iI.n(KI);
    const cI = "Lucky Clover",
      nI = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function CI(II) {
      return nI[II][0]
    }

    function FI(II) {
      return gI.filter((JI => II >= CI(JI)))
    }
    var NI = iI(453),
      AI = iI(4376),
      VI = iI(1429),
      bI = iI(1441),
      WI = iI(5438),
      GI = iI(2821),
      jI = iI(42458),
      oI = iI(1908);
    var fI = iI(4891),
      sI = iI(1453);
    const tI = {
      Basic: EI.D.whiteUiText,
      Rare: EI.D.goldUiText,
      Super: EI.D.cyanUiText
    };
    let SI = 1;

    function TI() {
      const II = (0, AI.m)("currencyAmounts"),
        JI = null === II || void 0 === II ? void 0 : II.Clovers;
      return !JI || JI.hidden ? null : (0, sI.jsx)(jI.f, {
        children: (0, sI.jsx)(dI, {
          amount: JI.amount
        })
      })
    }

    function dI(II) {
      var JI, iI, pI;
      let {
        amount: mI
      } = II;
      const wI = (0, VI.f)(),
        MI = (0, WI.c)(),
        [uI, xI] = (0, rI.useState)(mI),
        [kI, eI] = (0, rI.useState)(null),
        [PI, DI] = (0, rI.useState)(0),
        [LI, XI] = (0, rI.useState)([]),
        HI = (0, rI.useRef)(mI),
        qI = (0, rI.useRef)(!1),
        hI = (0, rI.useRef)(null),
        KI = (0, bI.h)(wI, NI.r.SHOP);
      (0, rI.useEffect)((() => {
        const II = HI.current;
        if (HI.current = mI, mI <= II || KI) return void xI(mI);
        const JI = MI || LI.length > 0 || (0, fI.b)() ? 0 : (iI = mI - II, pI = !qI.current, iI <= 0 || !pI && iI < 40 ? 0 : Math.min(4, Math.ceil(iI / 30)));
        var iI, pI;
        if (qI.current = !0, FI(mI).length > FI(II).length && DI(SI++), JI > 0) {
          const II = [];
          for (let iI = 0; iI < JI; iI++) II.push({
            id: SI++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * iI
          });
          XI((JI => [...JI, ...II]))
        }
        const rI = JI > 0 ? 600 : 0;
        eI({
          id: SI++,
          delayMs: rI
        });
        const gI = performance.now() + rI;
        let wI = 0;
        const uI = JI => {
          const iI = EI.d.clamp((JI - gI) / 600, 0, 1);
          xI(Math.round(II + (mI - II) * iI)), iI < 1 && (wI = requestAnimationFrame(uI))
        };
        return wI = requestAnimationFrame(uI), () => {
          cancelAnimationFrame(wI)
        }
      }), [mI, KI]);
      const nI = function(II) {
          var JI;
          const iI = null !== (JI = gI.find((JI => II < CI(JI)))) && void 0 !== JI ? JI : "Super";
          return {
            rarity: iI,
            progress: EI.d.clamp(II / CI(iI), 0, 1)
          }
        }(uI),
        AI = FI(uI).at(-1);
      return (0, sI.jsxs)(sI.Fragment, {
        children: [(0, sI.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, sI.jsxs)("div", {
            className: yI()("LuckyCloverWallet", {
              Capped: AI && "Basic" !== AI
            }),
            style: AI && {
              "--luckyTierColour": tI[AI]
            },
            children: [(0, sI.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${nI.progress})`
              }
            }), PI > 0 && (0, sI.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(JI=null===kI||void 0===kI?void 0:kI.delayMs)&&void 0!==JI?JI:0}ms`
              }
            }, PI), (0, sI.jsx)("div", {
              ref: hI,
              className: yI()("LuckyCloverWalletIcon", kI && "Bounce"),
              style: {
                animationDelay: `${null!==(pI=null===kI||void 0===kI?void 0:kI.delayMs)&&void 0!==pI?pI:0}ms`
              },
              children: (0, sI.jsx)(GI.e, {
                itemName: cI,
                amount: 0
              })
            }, null !== (iI = null === kI || void 0 === kI ? void 0 : kI.id) && void 0 !== iI ? iI : 0), (0, sI.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: uI
            }), AI && (0, sI.jsx)(oI.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, ZI.createPortal)(LI.map((II => (0, sI.jsx)(aI, {
          flyer: II,
          target: hI,
          onDone: () => {
            XI((JI => JI.filter((JI => JI.id !== II.id))))
          }
        }, II.id))), document.body)]
      })
    }

    function aI(II) {
      let {
        flyer: JI,
        target: iI,
        onDone: pI
      } = II;
      const mI = (0, rI.useRef)(null);
      return (0, rI.useEffect)((() => {
        var II;
        const rI = null === (II = iI.current) || void 0 === II ? void 0 : II.getBoundingClientRect();
        if (!mI.current || !rI) return void pI();
        const {
          x: EI,
          y: gI
        } = JI, wI = EI + 140 * (Math.random() - .5), MI = gI - 30 - 40 * Math.random(), uI = mI.current.offsetWidth || rI.width, xI = rI.left + (rI.width - uI) / 2, kI = rI.top + (rI.height - uI) / 2, eI = mI.current.animate([{
          transform: `translate(${EI}px, ${gI}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${wI}px, ${MI}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${xI}px, ${kI}px) scale(${rI.width/uI})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: JI.delayMs,
          fill: "backwards"
        });
        return eI.onfinish = pI, () => {
          eI.cancel()
        }
      }), []), (0, sI.jsx)("div", {
        ref: mI,
        className: "LuckyCloverFlying",
        children: (0, sI.jsx)(GI.e, {
          itemName: cI,
          amount: 0
        })
      })
    }
    var OI = iI(19);
    const YI = "luckyGearUpgradeView",
      RI = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function QI(II) {
      var JI;
      return null !== (JI = RI[II.split(" ")[0]]) && void 0 !== JI ? JI : "#e07bff"
    }
    class UI {
      constructor(II, JI) {
        this.selectedSlot = II, this.itemAt = JI, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      jx(II) {
        let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [iI, pI, rI] of II) this.rings.push({
          id: this.nextId++,
          slot: iI,
          colour: QI(rI),
          until: JI + 1200
        }), iI !== this.selectedSlot() && this.unseen.set(iI, {
          from: pI,
          to: rI
        });
        this.Mx()
      }
      Tx() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const JI = this.rings.filter((JI => JI.until > II));
        let iI = JI.length !== this.rings.length;
        this.rings = JI;
        for (const [pI, {
            from: rI,
            to: mI
          }] of this.unseen) {
          const II = this.itemAt(pI);
          (pI === this.selectedSlot() || II !== mI && II !== rI) && (this.unseen.delete(pI), iI = !0)
        }
        iI && this.Mx()
      }
      Mx() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, OI.p.Mx(YI, this.view)
      }
    }
    var lI = iI(2002),
      vI = iI(67178);

    function zI(II) {
      let {
        ring: JI
      } = II;
      const [iI, pI] = (0, rI.useState)(null);
      return (0, rI.useLayoutEffect)((() => {
        var II, iI;
        pI(null !== (II = null === (iI = (0, vI.d)(JI.slot)) || void 0 === iI ? void 0 : iI.getBoundingClientRect()) && void 0 !== II ? II : null)
      }), [JI]), iI ? (0, sI.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: iI.left,
          top: iI.top,
          width: iI.width,
          height: iI.height,
          "--ringColour": JI.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function BI(II) {
      let {
        slot: JI
      } = II;
      const [iI, pI] = (0, rI.useState)(null);
      return (0, rI.useLayoutEffect)((() => {
        const II = new MutationObserver((() => {
          rI()
        }));
        let iI = null;
        const rI = () => {
          var rI, mI;
          const EI = null !== (rI = null !== (mI = document.querySelector(".BottomMiddleElements")) && void 0 !== mI ? mI : document.querySelector(".InGameUi")) && void 0 !== rI ? rI : document.body;
          EI !== iI && (II.disconnect(), II.observe(EI, {
            childList: !0,
            subtree: !0
          }), iI = EI), pI((0, vI.d)(JI))
        };
        return rI(), () => {
          II.disconnect()
        }
      }), [JI]), iI ? (0, ZI.createPortal)((0, sI.jsx)("div", {
        className: "LuckyGearUnseen"
      }), iI) : null
    }

    function IJ(II) {
      let {
        controller: JI
      } = II;
      const iI = (0, lI.h)(YI, JI.getView());
      return (0, sI.jsxs)(sI.Fragment, {
        children: [iI.rings.map((II => (0, sI.jsx)(zI, {
          ring: II
        }, II.id))), iI.unseenSlots.map((II => (0, sI.jsx)(BI, {
          slot: II
        }, II)))]
      })
    }
    const JJ = function(II, JI, iI, EI) {
      let gI, {
        localPlayerId: wI
      } = EI;
      const MI = new hI.c({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        uI = new HI({
          itemAt: II => gI.getItemSlot(wI, II),
          selectedSlot: () => gI.getSelectedInventorySlotI(wI),
          swap: (II, JI) => {
            gI.swapInventorySlots(II, JI)
          }
        }),
        xI = new UI((() => gI.getSelectedInventorySlotI(wI)), (II => {
          var JI;
          return null === (JI = gI.getItemSlot(wI, II)) || void 0 === JI ? void 0 : JI.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, mI.d)()
        },
        onCreate: II => {
          gI = II, MI.open(gI, (0, rI.createElement)(rI.Fragment, null, (0, rI.createElement)(TI), (0, rI.createElement)(IJ, {
            controller: xI
          })))
        },
        onClose: () => {
          MI.close()
        },
        Tx: () => {
          uI.Tx(), xI.Tx()
        },
        onReceivedMessageFromServer: (II, JI) => {
          "luckyGearUpgrade" !== II ? MI.jx(II, JI) : xI.jx(JI)
        },
        onPlayerChangeBlock: (II, JI, iI, pI, rI, mI) => {
          "Air" !== mI && uI.onPlace(mI)
        },
        onPlayerDropItem: (II, JI, iI, pI) => {
          uI.onDrop(JI, pI)
        },
        onPlayerAltAction: (II, JI, iI, rI, mI, EI) => {
          if (!EI || "Mesh" !== gI.getEntityType(EI)) return;
          const wI = gI.getEntityName(EI),
            MI = Object.values(pI).find((II => II.name === wI));
          MI && gI.openShop(II, !1, MI.shopTab)
        }
      }
    }
  },
  67178: (II, JI, iI) => {
    function pI(II) {
      return document.querySelector(`.HotBar [data-inven-idx="${II}"]`)
    }
    iI.d(JI, {
      d: () => pI
    })
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);