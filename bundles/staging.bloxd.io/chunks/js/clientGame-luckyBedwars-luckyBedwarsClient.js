export const id = 24;
export const ids = [24];
export const modules = {
  40774: (tt, pt, ht) => {
    ht.d(pt, {
      e: () => Kt,
      i: () => qt,
      j: () => Ot,
      k: () => It,
      l: () => Tt,
      m: () => ot,
      q: () => it
    });
    var Lt = ht(37430),
      Rt = ht(3981),
      At = ht(3986),
      bt = ht(11320),
      Ut = ht(1760),
      Gt = ht(40267),
      et = ht(64),
      kt = ht(77),
      mt = ht(1504);

    function Tt() {
      var tt;
      return (0, Ut.i)(Rt.e, (0, Rt.v)()), (0, mt.jsx)(mt.Fragment, {
        children: null === (tt = (0, Rt.v)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function Ot(tt) {
      var pt;
      let {
        show: ht
      } = tt;
      (0, Ut.i)(Rt.e, (0, Rt.v)());
      const Gt = null === (pt = (0, Rt.v)()) || void 0 === pt ? void 0 : pt.menu;
      return (0, et.useEffect)((() => {
        var tt;
        ht || (null === Gt || void 0 === Gt || null === (tt = Gt.onClose) || void 0 === tt || tt.call(Gt), (0, At.r)())
      }), [ht, Gt]), (0, et.useEffect)((() => ht ? (0, bt.d)(At.B, At.g) : void 0), [ht]), (0, mt.jsx)(Lt.c, {
        showing: ht,
        globallyUniqueKey: "clientGameMenu",
        children: null === Gt || void 0 === Gt ? void 0 : Gt.content
      })
    }
    const rt = new Map;

    function ft(tt) {
      let pt = rt.get(tt);
      return pt || (pt = new Gt.d, rt.set(tt, pt)), pt
    }

    function Kt(tt) {
      let {
        placement: pt = "bottom"
      } = tt;
      const ht = (0, et.useRef)(null);
      return (0, et.useLayoutEffect)((() => ft(pt).claim(ht.current)), [pt]), (0, mt.jsx)("div", {
        ref: ht,
        id: `clientGameHud-${pt}`,
        style: {
          display: "contents"
        }
      })
    }

    function it(tt) {
      return (0, Gt.h)(ft(tt))
    }

    function qt(tt) {
      let {
        children: pt,
        placement: ht = "bottom"
      } = tt;
      const Lt = it(ht);
      return Lt ? (0, kt.createPortal)(pt, Lt) : null
    }
    const ot = new Gt.d;

    function It() {
      const tt = (0, Gt.h)(ot);
      return (0, mt.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === tt ? void 0 : {
          "--top-hud-floor": `${tt}px`
        },
        children: (0, mt.jsx)(Kt, {
          placement: "topCentre"
        })
      })
    }
  },
  37430: (tt, pt, ht) => {
    ht.d(pt, {
      c: () => At
    });
    var Lt = ht(6443),
      Rt = ht(6450);

    function At(tt) {
      let {
        children: pt,
        showing: ht,
        globallyUniqueKey: At,
        alwaysMountChildren: bt = !1,
        doGameplayStartStopOnShow: Ut = !0,
        keepsMovement: Gt = !1
      } = tt;
      return (0, Rt.b)(!0, ht, At, Gt), (0, Lt.d)(Ut, ht), ht || bt ? pt : null
    }
  },
  11320: (tt, pt, ht) => {
    ht.d(pt, {
      b: () => At,
      d: () => Rt
    });
    let Lt = null;
    const Rt = function(tt) {
        const pt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Lt = pt, () => {
          Lt === pt && (Lt = null)
        }
      },
      At = () => {
        var tt;
        return null !== (tt = Lt) && void 0 !== tt && tt.canCycle() ? Lt.cycle : null
      }
  },
  43990: (tt, pt, ht) => {
    ht.r(pt), ht.d(pt, {
      default: () => pp
    });
    const Lt = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Rt = ht(64),
      At = ht(42245),
      bt = ht(432);
    const Ut = ["Basic", "Rare", "Super"];

    function Gt(tt, pt) {
      return `${"Basic"===pt?"":`${pt} `}${"Simple"===tt?"":`${tt} `}Lucky Block`
    }
    const et = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((tt => Ut.map((pt => [Gt(tt, pt), {
      category: tt,
      rarity: pt
    }])))));
    et.keys();

    function kt(tt) {
      return et.get(tt)
    }
    const mt = "Obsidian",
      Tt = ["Cobweb"],
      Ot = [...["Red", "Blue", "Green", "Yellow"].map((tt => `${(0,bt.X)(tt)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", mt, ...Tt];

    function rt(tt) {
      return Ot.includes(tt)
    }
    var ft = ht(723);

    function Kt(tt, pt) {
      const ht = kt(tt);
      if (ht) {
        const tt = kt(pt);
        if (!tt) return;
        const Lt = Ut.length - 1 - Ut.indexOf(tt.rarity);
        return (tt.category === ht.category ? 0 : 1) * Ut.length + Lt
      }
      if (!rt(tt)) return;
      if (pt === tt) return 0;
      const Lt = tt => rt(tt) && !Tt.includes(tt) && tt !== mt;
      return Lt(tt) && Lt(pt) ? 1 : void 0
    }
    const it = [...Array.from({
      length: ft.p - ft.o
    }, ((tt, pt) => ft.o + pt)), ...Array.from({
      length: ft.o
    }, ((tt, pt) => pt))];
    class qt {
      constructor(tt) {
        this.inventory = tt, this.pending = new Map
      }
      onPlace(tt) {
        var pt;
        const ht = this.inventory.selectedSlot(),
          Lt = this.inventory.itemAt(ht);
        (null === Lt || void 0 === Lt ? void 0 : Lt.name) === tt && (null !== (pt = Lt.amount) && void 0 !== pt ? pt : 1) <= 1 && ot(tt) && this.pending.set(ht, tt)
      }
      onDrop(tt, pt) {
        pt < ft.o && null === this.inventory.itemAt(pt) && ot(tt) && this.refill(pt, tt)
      }
      Pm() {
        const tt = [...this.pending];
        this.pending.clear();
        for (const [pt, ht] of tt) null === this.inventory.itemAt(pt) && this.refill(pt, ht)
      }
      refill(tt, pt) {
        const ht = function(tt, pt, ht, Lt) {
          let Rt, At = 1 / 0;
          for (const bt of it) {
            if (bt === pt) continue;
            const Ut = Lt(bt);
            if (!Ut || bt < ft.o && pt !== ht) continue;
            const Gt = Kt(tt, Ut.name);
            void 0 !== Gt && Gt < At && (Rt = bt, At = Gt)
          }
          return Rt
        }(pt, tt, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== ht && this.inventory.swap(tt, ht)
      }
    }

    function ot(tt) {
      return !!kt(tt) || rt(tt)
    }
    var It = ht(3981),
      Qt = ht(77),
      Yt = ht(1330),
      Bt = ht.n(Yt);
    const Dt = "Lucky Clover",
      Mt = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Ct(tt) {
      return Mt[tt][0]
    }

    function jt(tt) {
      return Ut.filter((pt => tt >= Ct(pt)))
    }
    var lt = ht(424),
      Xt = ht(3941),
      st = ht(22),
      dt = ht(4837),
      Wt = ht(2509),
      ut = ht(40774),
      Pt = ht(1679);
    var gt = ht(4554),
      Ft = ht(1504);
    const nt = {
      Basic: bt.I.whiteUiText,
      Rare: bt.I.goldUiText,
      Super: bt.I.cyanUiText
    };
    let vt = 1;

    function Zt() {
      const tt = (0, Xt.j)("currencyAmounts"),
        pt = null === tt || void 0 === tt ? void 0 : tt.Clovers;
      return !pt || pt.hidden ? null : (0, Ft.jsx)(ut.i, {
        children: (0, Ft.jsx)(yt, {
          amount: pt.amount
        })
      })
    }

    function yt(tt) {
      var pt, ht, Lt;
      let {
        amount: At
      } = tt;
      const {
        openEverythingMenuName: Gt
      } = (0, st.l)(["openEverythingMenuName"]), et = (0, dt.c)(), [kt, mt] = (0, Rt.useState)(At), [Tt, Ot] = (0, Rt.useState)(null), [rt, ft] = (0, Rt.useState)(0), [Kt, it] = (0, Rt.useState)([]), qt = (0, Rt.useRef)(At), ot = (0, Rt.useRef)(!1), It = (0, Rt.useRef)(null), Yt = Gt === lt.q.SHOP;
      (0, Rt.useEffect)((() => {
        const tt = qt.current;
        if (qt.current = At, At <= tt || Yt) return void mt(At);
        const pt = et || Kt.length > 0 || (0, gt.c)() ? 0 : (ht = At - tt, Lt = !ot.current, ht <= 0 || !Lt && ht < 40 ? 0 : Math.min(4, Math.ceil(ht / 30)));
        var ht, Lt;
        if (ot.current = !0, jt(At).length > jt(tt).length && ft(vt++), pt > 0) {
          const tt = [];
          for (let ht = 0; ht < pt; ht++) tt.push({
            id: vt++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * ht
          });
          it((pt => [...pt, ...tt]))
        }
        const Rt = pt > 0 ? 600 : 0;
        Ot({
          id: vt++,
          delayMs: Rt
        });
        const Ut = performance.now() + Rt;
        let Gt = 0;
        const kt = pt => {
          const ht = bt.d.clamp((pt - Ut) / 600, 0, 1);
          mt(Math.round(tt + (At - tt) * ht)), ht < 1 && (Gt = requestAnimationFrame(kt))
        };
        return Gt = requestAnimationFrame(kt), () => {
          cancelAnimationFrame(Gt)
        }
      }), [At, Yt]);
      const Mt = function(tt) {
          var pt;
          const ht = null !== (pt = Ut.find((pt => tt < Ct(pt)))) && void 0 !== pt ? pt : "Super";
          return {
            rarity: ht,
            progress: bt.d.clamp(tt / Ct(ht), 0, 1)
          }
        }(kt),
        Xt = jt(kt).at(-1);
      return (0, Ft.jsxs)(Ft.Fragment, {
        children: [(0, Ft.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Ft.jsxs)("div", {
            className: Bt()("LuckyCloverWallet", {
              Capped: Xt && "Basic" !== Xt
            }),
            style: Xt && {
              "--luckyTierColour": nt[Xt]
            },
            children: [(0, Ft.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Mt.progress})`
              }
            }), rt > 0 && (0, Ft.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(pt=null===Tt||void 0===Tt?void 0:Tt.delayMs)&&void 0!==pt?pt:0}ms`
              }
            }, rt), (0, Ft.jsx)("div", {
              ref: It,
              className: Bt()("LuckyCloverWalletIcon", Tt && "Bounce"),
              style: {
                animationDelay: `${null!==(Lt=null===Tt||void 0===Tt?void 0:Tt.delayMs)&&void 0!==Lt?Lt:0}ms`
              },
              children: (0, Ft.jsx)(Wt.e, {
                itemName: Dt,
                amount: 0
              })
            }, null !== (ht = null === Tt || void 0 === Tt ? void 0 : Tt.id) && void 0 !== ht ? ht : 0), (0, Ft.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: kt
            }), Xt && (0, Ft.jsx)(Pt.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Qt.createPortal)(Kt.map((tt => (0, Ft.jsx)(Nt, {
          flyer: tt,
          target: It,
          onDone: () => {
            it((pt => pt.filter((pt => pt.id !== tt.id))))
          }
        }, tt.id))), document.body)]
      })
    }

    function Nt(tt) {
      let {
        flyer: pt,
        target: ht,
        onDone: Lt
      } = tt;
      const At = (0, Rt.useRef)(null);
      return (0, Rt.useEffect)((() => {
        var tt;
        const Rt = null === (tt = ht.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        if (!At.current || !Rt) return void Lt();
        const {
          x: bt,
          y: Ut
        } = pt, Gt = bt + 140 * (Math.random() - .5), et = Ut - 30 - 40 * Math.random(), kt = At.current.animate([{
          transform: `translate(${bt}px, ${Ut}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Gt}px, ${et}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Rt.left}px, ${Rt.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: pt.delayMs,
          fill: "backwards"
        });
        return kt.onfinish = Lt, () => {
          kt.cancel()
        }
      }), []), (0, Ft.jsx)("div", {
        ref: At,
        className: "LuckyCloverFlying",
        children: (0, Ft.jsx)(Wt.e, {
          itemName: Dt,
          amount: 0
        })
      })
    }
    var wt = ht(26);
    const xt = "luckyGearUpgradeView",
      Ht = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Vt(tt) {
      var pt;
      return null !== (pt = Ht[tt.split(" ")[0]]) && void 0 !== pt ? pt : "#e07bff"
    }
    class ct {
      constructor(tt, pt) {
        this.selectedSlot = tt, this.itemAt = pt, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      dm(tt) {
        let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [ht, Lt, Rt] of tt) this.rings.push({
          id: this.nextId++,
          slot: ht,
          colour: Vt(Rt),
          until: pt + 1200
        }), ht !== this.selectedSlot() && this.unseen.set(ht, {
          from: Lt,
          to: Rt
        });
        this.bm()
      }
      Pm() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const pt = this.rings.filter((pt => pt.until > tt));
        let ht = pt.length !== this.rings.length;
        this.rings = pt;
        for (const [Lt, {
            from: Rt,
            to: At
          }] of this.unseen) {
          const tt = this.itemAt(Lt);
          (Lt === this.selectedSlot() || tt !== At && tt !== Rt) && (this.unseen.delete(Lt), ht = !0)
        }
        ht && this.bm()
      }
      bm() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, wt.m.bm(xt, this.view)
      }
    }
    var zt = ht(1760),
      Et = ht(43940);

    function St(tt) {
      let {
        ring: pt
      } = tt;
      const [ht, Lt] = (0, Rt.useState)(null);
      return (0, Rt.useLayoutEffect)((() => {
        var tt, ht;
        Lt(null !== (tt = null === (ht = (0, Et.d)(pt.slot)) || void 0 === ht ? void 0 : ht.getBoundingClientRect()) && void 0 !== tt ? tt : null)
      }), [pt]), ht ? (0, Ft.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: ht.left,
          top: ht.top,
          width: ht.width,
          height: ht.height,
          "--ringColour": pt.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Jt(tt) {
      let {
        slot: pt
      } = tt;
      const [ht, Lt] = (0, Rt.useState)(null);
      return (0, Rt.useLayoutEffect)((() => {
        const tt = new MutationObserver((() => {
          Rt()
        }));
        let ht = null;
        const Rt = () => {
          var Rt, At;
          const bt = null !== (Rt = null !== (At = document.querySelector(".BottomMiddleElements")) && void 0 !== At ? At : document.querySelector(".InGameUi")) && void 0 !== Rt ? Rt : document.body;
          bt !== ht && (tt.disconnect(), tt.observe(bt, {
            childList: !0,
            subtree: !0
          }), ht = bt), Lt((0, Et.d)(pt))
        };
        return Rt(), () => {
          tt.disconnect()
        }
      }), [pt]), ht ? (0, Qt.createPortal)((0, Ft.jsx)("div", {
        className: "LuckyGearUnseen"
      }), ht) : null
    }

    function tp(tt) {
      let {
        controller: pt
      } = tt;
      const ht = (0, zt.i)(xt, pt.getView());
      return (0, Ft.jsxs)(Ft.Fragment, {
        children: [ht.rings.map((tt => (0, Ft.jsx)(St, {
          ring: tt
        }, tt.id))), ht.unseenSlots.map((tt => (0, Ft.jsx)(Jt, {
          slot: tt
        }, tt)))]
      })
    }
    const pp = function(tt, pt, ht, bt) {
      let Ut, {
          localPlayerId: Gt
        } = bt,
        et = null;
      const kt = new qt({
          itemAt: tt => Ut.getItemSlot(Gt, tt),
          selectedSlot: () => Ut.getSelectedInventorySlotI(Gt),
          swap: (tt, pt) => {
            Ut.swapInventorySlots(tt, pt)
          }
        }),
        mt = new ct((() => Ut.getSelectedInventorySlotI(Gt)), (tt => {
          var pt;
          return null === (pt = Ut.getItemSlot(Gt, tt)) || void 0 === pt ? void 0 : pt.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, At.d)()
        },
        onCreate: tt => {
          Ut = tt, et = (0, It.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(Zt), (0, Rt.createElement)(tp, {
            controller: mt
          })))
        },
        onClose: () => {
          var tt;
          null === (tt = et) || void 0 === tt || tt()
        },
        Pm: () => {
          kt.Pm(), mt.Pm()
        },
        onReceivedMessageFromServer: (tt, pt) => {
          "luckyGearUpgrade" === tt && mt.dm(pt)
        },
        onPlayerChangeBlock: (tt, pt, ht, Lt, Rt, At) => {
          "Air" !== At && kt.onPlace(At)
        },
        onPlayerDropItem: (tt, pt, ht, Lt) => {
          kt.onDrop(pt, Lt)
        },
        onPlayerAltAction: (tt, pt, ht, Rt, At, bt) => {
          if (!bt || "Mesh" !== Ut.getEntityType(bt)) return;
          const Gt = Ut.getEntityName(bt),
            et = Object.values(Lt).find((tt => tt.name === Gt));
          et && Ut.openShop(tt, !1, et.shopTab)
        }
      }
    }
  },
  42245: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Ut
    });
    var Lt = ht(432),
      Rt = ht(41070),
      At = ht(6379);
    const bt = ["Leaf Bed", "_Leaf Bed Head", ...Lt.Tc.flatMap((tt => [`${tt} Bed`, `_${tt} Bed Head`, `${tt} Strongbed`, `_${tt} Strongbed Head`]))];

    function Ut() {
      let tt;
      return {
        onCreate(pt) {
          tt = pt
        },
        altVetoBlocks: bt,
        onPlayerAttemptAltAction(pt, ht, Lt, bt, Ut, Gt) {
          var et;
          if ((0, Rt.d)(tt.getMetaInfo(Ut).rootName) && !tt.isEntityInteractable(Gt) && (0, At.h)(null === (et = tt.oAt(pt)) || void 0 === et ? void 0 : et.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43940: (tt, pt, ht) => {
    function Lt(tt) {
      return document.querySelector(`.HotBar [data-inven-idx="${tt}"]`)
    }
    ht.d(pt, {
      d: () => Lt
    })
  },
  40267: (tt, pt, ht) => {
    ht.d(pt, {
      d: () => Rt,
      h: () => At
    });
    var Lt = ht(64);
    class Rt {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(tt) {
        if (tt !== this.value) {
          this.value = tt;
          for (const tt of this.listeners) tt()
        }
      }
      claim(tt) {
        return this.set(tt), () => {
          this.value === tt && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
    }

    function At(tt) {
      const [pt, ht] = (0, Lt.useState)((() => tt.get()));
      return (0, Lt.useEffect)((() => (ht(tt.get()), tt.subscribe((() => {
        ht(tt.get())
      })))), [tt]), pt
    }
  },
  41070: (tt, pt, ht) => {
    function Lt(tt) {
      return tt.includes("Leaf Bed")
    }

    function Rt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !Lt(tt)
    }

    function At(tt) {
      return tt.includes(" Strongbed")
    }

    function bt(tt) {
      return Lt(tt) || Rt(tt) || At(tt)
    }
    ht.d(pt, {
      d: () => bt,
      h: () => Lt,
      i: () => At,
      j: () => Rt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);