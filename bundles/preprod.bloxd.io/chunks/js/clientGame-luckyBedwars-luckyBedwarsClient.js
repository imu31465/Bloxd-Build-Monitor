export const id = 25;
export const ids = [25];
export const modules = {
  66941: (OO, DO, MO) => {
    MO.r(DO), MO.d(DO, {
      default: () => DD
    });
    const TO = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var SO = MO(63),
      HO = MO(66479),
      IO = MO(390);
    const uO = ["Basic", "Rare", "Super"];

    function kO(OO, DO) {
      return `${"Basic"===DO?"":`${DO} `}${"Simple"===OO?"":`${OO} `}Lucky Block`
    }
    const aO = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((OO => uO.map((DO => [kO(OO, DO), {
      category: OO,
      rarity: DO
    }])))));
    aO.keys();

    function QO(OO) {
      return aO.get(OO)
    }
    const LO = "Obsidian",
      gO = ["Cobweb"],
      zO = [...["Red", "Blue", "Green", "Yellow"].map((OO => `${(0,IO._)(OO)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", LO, ...gO];

    function EO(OO) {
      return zO.includes(OO)
    }
    var PO = MO(675);

    function xO(OO, DO) {
      const MO = QO(OO);
      if (MO) {
        const OO = QO(DO);
        if (!OO) return;
        const TO = uO.length - 1 - uO.indexOf(OO.rarity);
        return (OO.category === MO.category ? 0 : 1) * uO.length + TO
      }
      if (!EO(OO)) return;
      if (DO === OO) return 0;
      const TO = OO => EO(OO) && !gO.includes(OO) && OO !== LO;
      return TO(OO) && TO(DO) ? 1 : void 0
    }
    const XO = [...Array.from({
      length: PO.k - PO.i
    }, ((OO, DO) => PO.i + DO)), ...Array.from({
      length: PO.i
    }, ((OO, DO) => DO))];
    class pO {
      constructor(OO) {
        this.inventory = OO, this.pending = new Map
      }
      onPlace(OO) {
        var DO;
        const MO = this.inventory.selectedSlot(),
          TO = this.inventory.itemAt(MO);
        (null === TO || void 0 === TO ? void 0 : TO.name) === OO && (null !== (DO = TO.amount) && void 0 !== DO ? DO : 1) <= 1 && wO(OO) && this.pending.set(MO, OO)
      }
      onDrop(OO, DO) {
        DO < PO.i && null === this.inventory.itemAt(DO) && wO(OO) && this.refill(DO, OO)
      }
      fL() {
        const OO = [...this.pending];
        this.pending.clear();
        for (const [DO, MO] of OO) null === this.inventory.itemAt(DO) && this.refill(DO, MO)
      }
      refill(OO, DO) {
        const MO = function(OO, DO, MO, TO) {
          let SO, HO = 1 / 0;
          for (const IO of XO) {
            if (IO === DO) continue;
            const uO = TO(IO);
            if (!uO || IO < PO.i && DO !== MO) continue;
            const kO = xO(OO, uO.name);
            void 0 !== kO && kO < HO && (SO = IO, HO = kO)
          }
          return SO
        }(DO, OO, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== MO && this.inventory.swap(OO, MO)
      }
    }

    function wO(OO) {
      return !!QO(OO) || EO(OO)
    }
    var CO = MO(66482),
      ZO = MO(80),
      KO = MO(1348),
      UO = MO.n(KO);
    const sO = "Lucky Clover",
      AO = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function RO(OO) {
      return AO[OO][0]
    }

    function jO(OO) {
      return uO.filter((DO => OO >= RO(DO)))
    }
    var eO = MO(383),
      yO = MO(4238),
      iO = MO(1357),
      YO = MO(1372),
      WO = MO(5266),
      fO = MO(2743),
      NO = MO(42057),
      lO = MO(1844);
    var dO = MO(4733),
      qO = MO(1386);
    const hO = {
      Basic: IO.H.whiteUiText,
      Rare: IO.H.goldUiText,
      Super: IO.H.cyanUiText
    };
    let rO = 1;

    function cO() {
      const OO = (0, yO.i)("currencyAmounts"),
        DO = null === OO || void 0 === OO ? void 0 : OO.Clovers;
      return !DO || DO.hidden ? null : (0, qO.jsx)(NO.h, {
        children: (0, qO.jsx)(JO, {
          amount: DO.amount
        })
      })
    }

    function JO(OO) {
      var DO, MO, TO;
      let {
        amount: HO
      } = OO;
      const kO = (0, iO.n)(),
        aO = (0, WO.c)(),
        [QO, LO] = (0, SO.useState)(HO),
        [gO, zO] = (0, SO.useState)(null),
        [EO, PO] = (0, SO.useState)(0),
        [xO, XO] = (0, SO.useState)([]),
        pO = (0, SO.useRef)(HO),
        wO = (0, SO.useRef)(!1),
        CO = (0, SO.useRef)(null),
        KO = (0, YO.i)(kO, eO.s.SHOP);
      (0, SO.useEffect)((() => {
        const OO = pO.current;
        if (pO.current = HO, HO <= OO || KO) return void LO(HO);
        const DO = aO || xO.length > 0 || (0, dO.c)() ? 0 : (MO = HO - OO, TO = !wO.current, MO <= 0 || !TO && MO < 40 ? 0 : Math.min(4, Math.ceil(MO / 30)));
        var MO, TO;
        if (wO.current = !0, jO(HO).length > jO(OO).length && PO(rO++), DO > 0) {
          const OO = [];
          for (let MO = 0; MO < DO; MO++) OO.push({
            id: rO++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * MO
          });
          XO((DO => [...DO, ...OO]))
        }
        const SO = DO > 0 ? 600 : 0;
        zO({
          id: rO++,
          delayMs: SO
        });
        const uO = performance.now() + SO;
        let kO = 0;
        const QO = DO => {
          const MO = IO.e.clamp((DO - uO) / 600, 0, 1);
          LO(Math.round(OO + (HO - OO) * MO)), MO < 1 && (kO = requestAnimationFrame(QO))
        };
        return kO = requestAnimationFrame(QO), () => {
          cancelAnimationFrame(kO)
        }
      }), [HO, KO]);
      const AO = function(OO) {
          var DO;
          const MO = null !== (DO = uO.find((DO => OO < RO(DO)))) && void 0 !== DO ? DO : "Super";
          return {
            rarity: MO,
            progress: IO.e.clamp(OO / RO(MO), 0, 1)
          }
        }(QO),
        yO = jO(QO).at(-1);
      return (0, qO.jsxs)(qO.Fragment, {
        children: [(0, qO.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, qO.jsxs)("div", {
            className: UO()("LuckyCloverWallet", {
              Capped: yO && "Basic" !== yO
            }),
            style: yO && {
              "--luckyTierColour": hO[yO]
            },
            children: [(0, qO.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${AO.progress})`
              }
            }), EO > 0 && (0, qO.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(DO=null===gO||void 0===gO?void 0:gO.delayMs)&&void 0!==DO?DO:0}ms`
              }
            }, EO), (0, qO.jsx)("div", {
              ref: CO,
              className: UO()("LuckyCloverWalletIcon", gO && "Bounce"),
              style: {
                animationDelay: `${null!==(TO=null===gO||void 0===gO?void 0:gO.delayMs)&&void 0!==TO?TO:0}ms`
              },
              children: (0, qO.jsx)(fO.e, {
                itemName: sO,
                amount: 0
              })
            }, null !== (MO = null === gO || void 0 === gO ? void 0 : gO.id) && void 0 !== MO ? MO : 0), (0, qO.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: QO
            }), yO && (0, qO.jsx)(lO.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, ZO.createPortal)(xO.map((OO => (0, qO.jsx)(BO, {
          flyer: OO,
          target: CO,
          onDone: () => {
            XO((DO => DO.filter((DO => DO.id !== OO.id))))
          }
        }, OO.id))), document.body)]
      })
    }

    function BO(OO) {
      let {
        flyer: DO,
        target: MO,
        onDone: TO
      } = OO;
      const HO = (0, SO.useRef)(null);
      return (0, SO.useEffect)((() => {
        var OO;
        const SO = null === (OO = MO.current) || void 0 === OO ? void 0 : OO.getBoundingClientRect();
        if (!HO.current || !SO) return void TO();
        const {
          x: IO,
          y: uO
        } = DO, kO = IO + 140 * (Math.random() - .5), aO = uO - 30 - 40 * Math.random(), QO = HO.current.offsetWidth || SO.width, LO = SO.left + (SO.width - QO) / 2, gO = SO.top + (SO.height - QO) / 2, zO = HO.current.animate([{
          transform: `translate(${IO}px, ${uO}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${kO}px, ${aO}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${LO}px, ${gO}px) scale(${SO.width/QO})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: DO.delayMs,
          fill: "backwards"
        });
        return zO.onfinish = TO, () => {
          zO.cancel()
        }
      }), []), (0, qO.jsx)("div", {
        ref: HO,
        className: "LuckyCloverFlying",
        children: (0, qO.jsx)(fO.e, {
          itemName: sO,
          amount: 0
        })
      })
    }
    var mO = MO(18);
    const FO = "luckyGearUpgradeView",
      tO = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function oO(OO) {
      var DO;
      return null !== (DO = tO[OO.split(" ")[0]]) && void 0 !== DO ? DO : "#e07bff"
    }
    class vO {
      constructor(OO, DO) {
        this.selectedSlot = OO, this.itemAt = DO, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      iL(OO) {
        let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [MO, TO, SO] of OO) this.rings.push({
          id: this.nextId++,
          slot: MO,
          colour: oO(SO),
          until: DO + 1200
        }), MO !== this.selectedSlot() && this.unseen.set(MO, {
          from: TO,
          to: SO
        });
        this.kL()
      }
      fL() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const DO = this.rings.filter((DO => DO.until > OO));
        let MO = DO.length !== this.rings.length;
        this.rings = DO;
        for (const [TO, {
            from: SO,
            to: HO
          }] of this.unseen) {
          const OO = this.itemAt(TO);
          (TO === this.selectedSlot() || OO !== HO && OO !== SO) && (this.unseen.delete(TO), MO = !0)
        }
        MO && this.kL()
      }
      kL() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, mO.k.kL(FO, this.view)
      }
    }
    var VO = MO(1926),
      bO = MO(66844);

    function GO(OO) {
      let {
        ring: DO
      } = OO;
      const [MO, TO] = (0, SO.useState)(null);
      return (0, SO.useLayoutEffect)((() => {
        var OO, MO;
        TO(null !== (OO = null === (MO = (0, bO.c)(DO.slot)) || void 0 === MO ? void 0 : MO.getBoundingClientRect()) && void 0 !== OO ? OO : null)
      }), [DO]), MO ? (0, qO.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: MO.left,
          top: MO.top,
          width: MO.width,
          height: MO.height,
          "--ringColour": DO.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function nO(OO) {
      let {
        slot: DO
      } = OO;
      const [MO, TO] = (0, SO.useState)(null);
      return (0, SO.useLayoutEffect)((() => {
        const OO = new MutationObserver((() => {
          SO()
        }));
        let MO = null;
        const SO = () => {
          var SO, HO;
          const IO = null !== (SO = null !== (HO = document.querySelector(".BottomMiddleElements")) && void 0 !== HO ? HO : document.querySelector(".InGameUi")) && void 0 !== SO ? SO : document.body;
          IO !== MO && (OO.disconnect(), OO.observe(IO, {
            childList: !0,
            subtree: !0
          }), MO = IO), TO((0, bO.c)(DO))
        };
        return SO(), () => {
          OO.disconnect()
        }
      }), [DO]), MO ? (0, ZO.createPortal)((0, qO.jsx)("div", {
        className: "LuckyGearUnseen"
      }), MO) : null
    }

    function OD(OO) {
      let {
        controller: DO
      } = OO;
      const MO = (0, VO.g)(FO, DO.getView());
      return (0, qO.jsxs)(qO.Fragment, {
        children: [MO.rings.map((OO => (0, qO.jsx)(GO, {
          ring: OO
        }, OO.id))), MO.unseenSlots.map((OO => (0, qO.jsx)(nO, {
          slot: OO
        }, OO)))]
      })
    }
    const DD = function(OO, DO, MO, IO) {
      let uO, {
        localPlayerId: kO
      } = IO;
      const aO = new CO.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        QO = new pO({
          itemAt: OO => uO.getItemSlot(kO, OO),
          selectedSlot: () => uO.getSelectedInventorySlotI(kO),
          swap: (OO, DO) => {
            uO.swapInventorySlots(OO, DO)
          }
        }),
        LO = new vO((() => uO.getSelectedInventorySlotI(kO)), (OO => {
          var DO;
          return null === (DO = uO.getItemSlot(kO, OO)) || void 0 === DO ? void 0 : DO.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, HO.c)()
        },
        onCreate: OO => {
          uO = OO, aO.open(uO, (0, SO.createElement)(SO.Fragment, null, (0, SO.createElement)(cO), (0, SO.createElement)(OD, {
            controller: LO
          })))
        },
        onClose: () => {
          aO.close()
        },
        fL: () => {
          QO.fL(), LO.fL()
        },
        onReceivedMessageFromServer: (OO, DO) => {
          "luckyGearUpgrade" !== OO ? aO.iL(OO, DO) : LO.iL(DO)
        },
        onPlayerChangeBlock: (OO, DO, MO, TO, SO, HO) => {
          "Air" !== HO && QO.onPlace(HO)
        },
        onPlayerDropItem: (OO, DO, MO, TO) => {
          QO.onDrop(DO, TO)
        },
        onPlayerAltAction: (OO, DO, MO, SO, HO, IO) => {
          if (!IO || "Mesh" !== uO.getEntityType(IO)) return;
          const kO = uO.getEntityName(IO),
            aO = Object.values(TO).find((OO => OO.name === kO));
          aO && uO.openShop(OO, !1, aO.shopTab)
        }
      }
    }
  },
  66844: (OO, DO, MO) => {
    function TO(OO) {
      return document.querySelector(`.HotBar [data-inven-idx="${OO}"]`)
    }
    MO.d(DO, {
      c: () => TO
    })
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);