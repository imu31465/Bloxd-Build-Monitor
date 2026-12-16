export const id = 25;
export const ids = [25];
export const modules = {
  66761: (ww, Pw, Uw) => {
    Uw.r(Pw), Uw.d(Pw, {
      default: () => UP
    });
    const Fw = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Dw = Uw(76),
      uw = Uw(66281),
      jw = Uw(472);
    const pw = ["Basic", "Rare", "Super"];

    function ow(ww, Pw) {
      return `${"Basic"===Pw?"":`${Pw} `}${"Simple"===ww?"":`${ww} `}Lucky Block`
    }
    const Lw = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ww => pw.map((Pw => [ow(ww, Pw), {
      category: ww,
      rarity: Pw
    }])))));
    Lw.keys();

    function Kw(ww) {
      return Lw.get(ww)
    }
    const tw = "Obsidian",
      ew = ["Cobweb"],
      Qw = [...["Red", "Blue", "Green", "Yellow"].map((ww => `${(0,jw.Q)(ww)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", tw, ...ew];

    function hw(ww) {
      return Qw.includes(ww)
    }
    var Ew = Uw(797);

    function Zw(ww, Pw) {
      const Uw = Kw(ww);
      if (Uw) {
        const ww = Kw(Pw);
        if (!ww) return;
        const Fw = pw.length - 1 - pw.indexOf(ww.rarity);
        return (ww.category === Uw.category ? 0 : 1) * pw.length + Fw
      }
      if (!hw(ww)) return;
      if (Pw === ww) return 0;
      const Fw = ww => hw(ww) && !ew.includes(ww) && ww !== tw;
      return Fw(ww) && Fw(Pw) ? 1 : void 0
    }
    const gw = [...Array.from({
      length: Ew.n - Ew.m
    }, ((ww, Pw) => Ew.m + Pw)), ...Array.from({
      length: Ew.m
    }, ((ww, Pw) => Pw))];
    class Ww {
      constructor(ww) {
        this.inventory = ww, this.pending = new Map
      }
      onPlace(ww) {
        var Pw;
        const Uw = this.inventory.selectedSlot(),
          Fw = this.inventory.itemAt(Uw);
        (null === Fw || void 0 === Fw ? void 0 : Fw.name) === ww && (null !== (Pw = Fw.amount) && void 0 !== Pw ? Pw : 1) <= 1 && nw(ww) && this.pending.set(Uw, ww)
      }
      onDrop(ww, Pw) {
        Pw < Ew.m && null === this.inventory.itemAt(Pw) && nw(ww) && this.refill(Pw, ww)
      }
      yt() {
        const ww = [...this.pending];
        this.pending.clear();
        for (const [Pw, Uw] of ww) null === this.inventory.itemAt(Pw) && this.refill(Pw, Uw)
      }
      refill(ww, Pw) {
        const Uw = function(ww, Pw, Uw, Fw) {
          let Dw, uw = 1 / 0;
          for (const jw of gw) {
            if (jw === Pw) continue;
            const pw = Fw(jw);
            if (!pw || jw < Ew.m && Pw !== Uw) continue;
            const ow = Zw(ww, pw.name);
            void 0 !== ow && ow < uw && (Dw = jw, uw = ow)
          }
          return Dw
        }(Pw, ww, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Uw && this.inventory.swap(ww, Uw)
      }
    }

    function nw(ww) {
      return !!Kw(ww) || hw(ww)
    }
    var sw = Uw(66290),
      aw = Uw(97),
      Aw = Uw(1390),
      lw = Uw.n(Aw);
    const dw = "Lucky Clover",
      Hw = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function qw(ww) {
      return Hw[ww][0]
    }

    function Mw(ww) {
      return pw.filter((Pw => ww >= qw(Pw)))
    }
    var mw = Uw(459),
      fw = Uw(4325),
      Bw = Uw(1392),
      zw = Uw(1409),
      Yw = Uw(5328),
      Sw = Uw(2780),
      iw = Uw(41992),
      kw = Uw(1853);
    var xw = Uw(4822),
      Gw = Uw(1428);
    const vw = {
      Basic: jw.z.whiteUiText,
      Rare: jw.z.goldUiText,
      Super: jw.z.cyanUiText
    };
    let Cw = 1;

    function yw() {
      const ww = (0, fw.n)("currencyAmounts"),
        Pw = null === ww || void 0 === ww ? void 0 : ww.Clovers;
      return !Pw || Pw.hidden ? null : (0, Gw.jsx)(iw.f, {
        children: (0, Gw.jsx)(Rw, {
          amount: Pw.amount
        })
      })
    }

    function Rw(ww) {
      var Pw, Uw, Fw;
      let {
        amount: uw
      } = ww;
      const ow = (0, Bw.i)(),
        Lw = (0, Yw.d)(),
        [Kw, tw] = (0, Dw.useState)(uw),
        [ew, Qw] = (0, Dw.useState)(null),
        [hw, Ew] = (0, Dw.useState)(0),
        [Zw, gw] = (0, Dw.useState)([]),
        Ww = (0, Dw.useRef)(uw),
        nw = (0, Dw.useRef)(!1),
        sw = (0, Dw.useRef)(null),
        Aw = (0, zw.i)(ow, mw.p.SHOP);
      (0, Dw.useEffect)((() => {
        const ww = Ww.current;
        if (Ww.current = uw, uw <= ww || Aw) return void tw(uw);
        const Pw = Lw || Zw.length > 0 || (0, xw.d)() ? 0 : (Uw = uw - ww, Fw = !nw.current, Uw <= 0 || !Fw && Uw < 40 ? 0 : Math.min(4, Math.ceil(Uw / 30)));
        var Uw, Fw;
        if (nw.current = !0, Mw(uw).length > Mw(ww).length && Ew(Cw++), Pw > 0) {
          const ww = [];
          for (let Uw = 0; Uw < Pw; Uw++) ww.push({
            id: Cw++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Uw
          });
          gw((Pw => [...Pw, ...ww]))
        }
        const Dw = Pw > 0 ? 600 : 0;
        Qw({
          id: Cw++,
          delayMs: Dw
        });
        const pw = performance.now() + Dw;
        let ow = 0;
        const Kw = Pw => {
          const Uw = jw.c.clamp((Pw - pw) / 600, 0, 1);
          tw(Math.round(ww + (uw - ww) * Uw)), Uw < 1 && (ow = requestAnimationFrame(Kw))
        };
        return ow = requestAnimationFrame(Kw), () => {
          cancelAnimationFrame(ow)
        }
      }), [uw, Aw]);
      const Hw = function(ww) {
          var Pw;
          const Uw = null !== (Pw = pw.find((Pw => ww < qw(Pw)))) && void 0 !== Pw ? Pw : "Super";
          return {
            rarity: Uw,
            progress: jw.c.clamp(ww / qw(Uw), 0, 1)
          }
        }(Kw),
        fw = Mw(Kw).at(-1);
      return (0, Gw.jsxs)(Gw.Fragment, {
        children: [(0, Gw.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Gw.jsxs)("div", {
            className: lw()("LuckyCloverWallet", {
              Capped: fw && "Basic" !== fw
            }),
            style: fw && {
              "--luckyTierColour": vw[fw]
            },
            children: [(0, Gw.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Hw.progress})`
              }
            }), hw > 0 && (0, Gw.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Pw=null===ew||void 0===ew?void 0:ew.delayMs)&&void 0!==Pw?Pw:0}ms`
              }
            }, hw), (0, Gw.jsx)("div", {
              ref: sw,
              className: lw()("LuckyCloverWalletIcon", ew && "Bounce"),
              style: {
                animationDelay: `${null!==(Fw=null===ew||void 0===ew?void 0:ew.delayMs)&&void 0!==Fw?Fw:0}ms`
              },
              children: (0, Gw.jsx)(Sw.e, {
                itemName: dw,
                amount: 0
              })
            }, null !== (Uw = null === ew || void 0 === ew ? void 0 : ew.id) && void 0 !== Uw ? Uw : 0), (0, Gw.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Kw
            }), fw && (0, Gw.jsx)(kw.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, aw.createPortal)(Zw.map((ww => (0, Gw.jsx)(Ow, {
          flyer: ww,
          target: sw,
          onDone: () => {
            gw((Pw => Pw.filter((Pw => Pw.id !== ww.id))))
          }
        }, ww.id))), document.body)]
      })
    }

    function Ow(ww) {
      let {
        flyer: Pw,
        target: Uw,
        onDone: Fw
      } = ww;
      const uw = (0, Dw.useRef)(null);
      return (0, Dw.useEffect)((() => {
        var ww;
        const Dw = null === (ww = Uw.current) || void 0 === ww ? void 0 : ww.getBoundingClientRect();
        if (!uw.current || !Dw) return void Fw();
        const {
          x: jw,
          y: pw
        } = Pw, ow = jw + 140 * (Math.random() - .5), Lw = pw - 30 - 40 * Math.random(), Kw = uw.current.offsetWidth || Dw.width, tw = Dw.left + (Dw.width - Kw) / 2, ew = Dw.top + (Dw.height - Kw) / 2, Qw = uw.current.animate([{
          transform: `translate(${jw}px, ${pw}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${ow}px, ${Lw}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${tw}px, ${ew}px) scale(${Dw.width/Kw})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Pw.delayMs,
          fill: "backwards"
        });
        return Qw.onfinish = Fw, () => {
          Qw.cancel()
        }
      }), []), (0, Gw.jsx)("div", {
        ref: uw,
        className: "LuckyCloverFlying",
        children: (0, Gw.jsx)(Sw.e, {
          itemName: dw,
          amount: 0
        })
      })
    }
    var Tw = Uw(25);
    const Jw = "luckyGearUpgradeView",
      Vw = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function rw(ww) {
      var Pw;
      return null !== (Pw = Vw[ww.split(" ")[0]]) && void 0 !== Pw ? Pw : "#e07bff"
    }
    class Iw {
      constructor(ww, Pw) {
        this.selectedSlot = ww, this.itemAt = Pw, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Gt(ww) {
        let Pw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Uw, Fw, Dw] of ww) this.rings.push({
          id: this.nextId++,
          slot: Uw,
          colour: rw(Dw),
          until: Pw + 1200
        }), Uw !== this.selectedSlot() && this.unseen.set(Uw, {
          from: Fw,
          to: Dw
        });
        this.Kt()
      }
      yt() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Pw = this.rings.filter((Pw => Pw.until > ww));
        let Uw = Pw.length !== this.rings.length;
        this.rings = Pw;
        for (const [Fw, {
            from: Dw,
            to: uw
          }] of this.unseen) {
          const ww = this.itemAt(Fw);
          (Fw === this.selectedSlot() || ww !== uw && ww !== Dw) && (this.unseen.delete(Fw), Uw = !0)
        }
        Uw && this.Kt()
      }
      Kt() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Tw.l.Kt(Jw, this.view)
      }
    }
    var Xw = Uw(1938),
      Nw = Uw(66668);

    function bw(ww) {
      let {
        ring: Pw
      } = ww;
      const [Uw, Fw] = (0, Dw.useState)(null);
      return (0, Dw.useLayoutEffect)((() => {
        var ww, Uw;
        Fw(null !== (ww = null === (Uw = (0, Nw.c)(Pw.slot)) || void 0 === Uw ? void 0 : Uw.getBoundingClientRect()) && void 0 !== ww ? ww : null)
      }), [Pw]), Uw ? (0, Gw.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Uw.left,
          top: Uw.top,
          width: Uw.width,
          height: Uw.height,
          "--ringColour": Pw.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function wP(ww) {
      let {
        slot: Pw
      } = ww;
      const [Uw, Fw] = (0, Dw.useState)(null);
      return (0, Dw.useLayoutEffect)((() => {
        const ww = new MutationObserver((() => {
          Dw()
        }));
        let Uw = null;
        const Dw = () => {
          var Dw, uw;
          const jw = null !== (Dw = null !== (uw = document.querySelector(".BottomMiddleElements")) && void 0 !== uw ? uw : document.querySelector(".InGameUi")) && void 0 !== Dw ? Dw : document.body;
          jw !== Uw && (ww.disconnect(), ww.observe(jw, {
            childList: !0,
            subtree: !0
          }), Uw = jw), Fw((0, Nw.c)(Pw))
        };
        return Dw(), () => {
          ww.disconnect()
        }
      }), [Pw]), Uw ? (0, aw.createPortal)((0, Gw.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Uw) : null
    }

    function PP(ww) {
      let {
        controller: Pw
      } = ww;
      const Uw = (0, Xw.m)(Jw, Pw.getView());
      return (0, Gw.jsxs)(Gw.Fragment, {
        children: [Uw.rings.map((ww => (0, Gw.jsx)(bw, {
          ring: ww
        }, ww.id))), Uw.unseenSlots.map((ww => (0, Gw.jsx)(wP, {
          slot: ww
        }, ww)))]
      })
    }
    const UP = function(ww, Pw, Uw, jw) {
      let pw, {
        localPlayerId: ow
      } = jw;
      const Lw = new sw.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Kw = new Ww({
          itemAt: ww => pw.getItemSlot(ow, ww),
          selectedSlot: () => pw.getSelectedInventorySlotI(ow),
          swap: (ww, Pw) => {
            pw.swapInventorySlots(ww, Pw)
          }
        }),
        tw = new Iw((() => pw.getSelectedInventorySlotI(ow)), (ww => {
          var Pw;
          return null === (Pw = pw.getItemSlot(ow, ww)) || void 0 === Pw ? void 0 : Pw.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, uw.b)()
        },
        onCreate: ww => {
          pw = ww, Lw.open(pw, (0, Dw.createElement)(Dw.Fragment, null, (0, Dw.createElement)(yw), (0, Dw.createElement)(PP, {
            controller: tw
          })))
        },
        onClose: () => {
          Lw.close()
        },
        yt: () => {
          Kw.yt(), tw.yt()
        },
        onReceivedMessageFromServer: (ww, Pw) => {
          "luckyGearUpgrade" !== ww ? Lw.Gt(ww, Pw) : tw.Gt(Pw)
        },
        onPlayerChangeBlock: (ww, Pw, Uw, Fw, Dw, uw) => {
          "Air" !== uw && Kw.onPlace(uw)
        },
        onPlayerDropItem: (ww, Pw, Uw, Fw) => {
          Kw.onDrop(Pw, Fw)
        },
        onPlayerAltAction: (ww, Pw, Uw, Dw, uw, jw) => {
          if (!jw || "Mesh" !== pw.getEntityType(jw)) return;
          const ow = pw.getEntityName(jw),
            Lw = Object.values(Fw).find((ww => ww.name === ow));
          Lw && pw.openShop(ww, !1, Lw.shopTab)
        }
      }
    }
  },
  66668: (ww, Pw, Uw) => {
    function Fw(ww) {
      return document.querySelector(`.HotBar [data-inven-idx="${ww}"]`)
    }
    Uw.d(Pw, {
      c: () => Fw
    })
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);