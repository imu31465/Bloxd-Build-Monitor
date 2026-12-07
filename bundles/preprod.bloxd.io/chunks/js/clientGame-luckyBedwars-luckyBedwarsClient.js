export const id = 24;
export const ids = [24];
export const modules = {
  40172: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => kb,
      e: () => ab,
      g: () => Xb,
      k: () => Nb,
      n: () => wb,
      r: () => lb,
      u: () => ib
    });
    var Yb = Qb(36801),
      Vb = Qb(3852),
      Hb = Qb(3861),
      Sb = Qb(10909),
      rb = Qb(1804),
      fb = Qb(39712),
      mb = Qb(73),
      Ab = Qb(90),
      Fb = Qb(1569);

    function wb() {
      var bb;
      return (0, rb.h)(Vb.h, (0, Vb.x)()), (0, Fb.jsx)(Fb.Fragment, {
        children: null === (bb = (0, Vb.x)()) || void 0 === bb ? void 0 : bb.content
      })
    }

    function Xb(bb) {
      var Lb;
      let {
        show: Qb
      } = bb;
      (0, rb.h)(Vb.h, (0, Vb.x)());
      const fb = null === (Lb = (0, Vb.x)()) || void 0 === Lb ? void 0 : Lb.menu;
      return (0, mb.useEffect)((() => {
        var bb;
        Qb || (null === fb || void 0 === fb || null === (bb = fb.onClose) || void 0 === bb || bb.call(fb), (0, Hb.p)())
      }), [Qb, fb]), (0, mb.useEffect)((() => Qb ? (0, Sb.g)(Hb.y, Hb.h) : void 0), [Qb]), (0, Fb.jsx)(Yb.d, {
        showing: Qb,
        globallyUniqueKey: "clientGameMenu",
        children: null === fb || void 0 === fb ? void 0 : fb.content
      })
    }
    const Gb = new Map;

    function Tb(bb) {
      let Lb = Gb.get(bb);
      return Lb || (Lb = new fb.d, Gb.set(bb, Lb)), Lb
    }

    function kb(bb) {
      let {
        placement: Lb = "bottom"
      } = bb;
      const Qb = (0, mb.useRef)(null);
      return (0, mb.useLayoutEffect)((() => Tb(Lb).claim(Qb.current)), [Lb]), (0, Fb.jsx)("div", {
        ref: Qb,
        id: `clientGameHud-${Lb}`,
        style: {
          display: "contents"
        }
      })
    }

    function ib(bb) {
      return (0, fb.f)(Tb(bb))
    }

    function ab(bb) {
      let {
        children: Lb,
        placement: Qb = "bottom"
      } = bb;
      const Yb = ib(Qb);
      return Yb ? (0, Ab.createPortal)(Lb, Yb) : null
    }
    const lb = new fb.d;

    function Nb() {
      const bb = (0, fb.f)(lb);
      return (0, Fb.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === bb ? void 0 : {
          "--top-hud-floor": `${bb}px`
        },
        children: (0, Fb.jsx)(kb, {
          placement: "topCentre"
        })
      })
    }
  },
  36801: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Hb
    });
    var Yb = Qb(6108),
      Vb = Qb(6116);

    function Hb(bb) {
      let {
        children: Lb,
        showing: Qb,
        globallyUniqueKey: Hb,
        alwaysMountChildren: Sb = !1,
        doGameplayStartStopOnShow: rb = !0,
        keepsMovement: fb = !1
      } = bb;
      return (0, Vb.c)(!0, Qb, Hb, fb), (0, Yb.b)(rb, Qb), Qb || Sb ? Lb : null
    }
  },
  10909: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb,
      g: () => Vb
    });
    let Yb = null;
    const Vb = function(bb) {
        const Lb = {
          cycle: bb,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Yb = Lb, () => {
          Yb === Lb && (Yb = null)
        }
      },
      Hb = () => {
        var bb;
        return null !== (bb = Yb) && void 0 !== bb && bb.canCycle() ? Yb.cycle : null
      }
  },
  43311: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      default: () => bL
    });
    const Yb = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Vb = Qb(73),
      Hb = Qb(41622),
      Sb = Qb(445);
    const rb = ["Basic", "Rare", "Super"];

    function fb(bb, Lb) {
      return `${"Basic"===Lb?"":`${Lb} `}${"Simple"===bb?"":`${bb} `}Lucky Block`
    }
    const mb = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((bb => rb.map((Lb => [fb(bb, Lb), {
      category: bb,
      rarity: Lb
    }])))));
    mb.keys();

    function Ab(bb) {
      return mb.get(bb)
    }
    const Fb = "Obsidian",
      wb = ["Cobweb"],
      Xb = [...["Red", "Blue", "Green", "Yellow"].map((bb => `${(0,Sb.V)(bb)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Fb, ...wb];

    function Gb(bb) {
      return Xb.includes(bb)
    }
    var Tb = Qb(745);

    function kb(bb, Lb) {
      const Qb = Ab(bb);
      if (Qb) {
        const bb = Ab(Lb);
        if (!bb) return;
        const Yb = rb.length - 1 - rb.indexOf(bb.rarity);
        return (bb.category === Qb.category ? 0 : 1) * rb.length + Yb
      }
      if (!Gb(bb)) return;
      if (Lb === bb) return 0;
      const Yb = bb => Gb(bb) && !wb.includes(bb) && bb !== Fb;
      return Yb(bb) && Yb(Lb) ? 1 : void 0
    }
    const ib = [...Array.from({
      length: Tb.r - Tb.o
    }, ((bb, Lb) => Tb.o + Lb)), ...Array.from({
      length: Tb.o
    }, ((bb, Lb) => Lb))];
    class ab {
      constructor(bb) {
        this.inventory = bb, this.pending = new Map
      }
      onPlace(bb) {
        var Lb;
        const Qb = this.inventory.selectedSlot(),
          Yb = this.inventory.itemAt(Qb);
        (null === Yb || void 0 === Yb ? void 0 : Yb.name) === bb && (null !== (Lb = Yb.amount) && void 0 !== Lb ? Lb : 1) <= 1 && lb(bb) && this.pending.set(Qb, bb)
      }
      onDrop(bb, Lb) {
        Lb < Tb.o && null === this.inventory.itemAt(Lb) && lb(bb) && this.refill(Lb, bb)
      }
      pF() {
        const bb = [...this.pending];
        this.pending.clear();
        for (const [Lb, Qb] of bb) null === this.inventory.itemAt(Lb) && this.refill(Lb, Qb)
      }
      refill(bb, Lb) {
        const Qb = function(bb, Lb, Qb, Yb) {
          let Vb, Hb = 1 / 0;
          for (const Sb of ib) {
            if (Sb === Lb) continue;
            const rb = Yb(Sb);
            if (!rb || Sb < Tb.o && Lb !== Qb) continue;
            const fb = kb(bb, rb.name);
            void 0 !== fb && fb < Hb && (Vb = Sb, Hb = fb)
          }
          return Vb
        }(Lb, bb, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Qb && this.inventory.swap(bb, Qb)
      }
    }

    function lb(bb) {
      return !!Ab(bb) || Gb(bb)
    }
    var Nb = Qb(3852),
      sb = Qb(90),
      xb = Qb(1385),
      zb = Qb.n(xb);
    const Pb = "Lucky Clover",
      gb = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Jb(bb) {
      return gb[bb][0]
    }

    function eb(bb) {
      return rb.filter((Lb => bb >= Jb(Lb)))
    }
    var Kb = Qb(430),
      pb = Qb(3813),
      Mb = Qb(23),
      ob = Qb(4639),
      jb = Qb(2556),
      Ib = Qb(40172),
      Eb = Qb(1729);
    var Ob = Qb(4423),
      Bb = Qb(1569);
    const hb = {
      Basic: Sb.G.whiteUiText,
      Rare: Sb.G.goldUiText,
      Super: Sb.G.cyanUiText
    };
    let tb = 1;

    function Cb() {
      const bb = (0, pb.j)("currencyAmounts"),
        Lb = null === bb || void 0 === bb ? void 0 : bb.Clovers;
      return !Lb || Lb.hidden ? null : (0, Bb.jsx)(Ib.e, {
        children: (0, Bb.jsx)(qb, {
          amount: Lb.amount
        })
      })
    }

    function qb(bb) {
      var Lb, Qb, Yb;
      let {
        amount: Hb
      } = bb;
      const {
        openEverythingMenuName: fb
      } = (0, Mb.m)(["openEverythingMenuName"]), mb = (0, ob.e)(), [Ab, Fb] = (0, Vb.useState)(Hb), [wb, Xb] = (0, Vb.useState)(null), [Gb, Tb] = (0, Vb.useState)(0), [kb, ib] = (0, Vb.useState)([]), ab = (0, Vb.useRef)(Hb), lb = (0, Vb.useRef)(!1), Nb = (0, Vb.useRef)(null), xb = fb === Kb.p.SHOP;
      (0, Vb.useEffect)((() => {
        const bb = ab.current;
        if (ab.current = Hb, Hb <= bb || xb) return void Fb(Hb);
        const Lb = mb || kb.length > 0 || (0, Ob.d)() ? 0 : (Qb = Hb - bb, Yb = !lb.current, Qb <= 0 || !Yb && Qb < 40 ? 0 : Math.min(4, Math.ceil(Qb / 30)));
        var Qb, Yb;
        if (lb.current = !0, eb(Hb).length > eb(bb).length && Tb(tb++), Lb > 0) {
          const bb = [];
          for (let Qb = 0; Qb < Lb; Qb++) bb.push({
            id: tb++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Qb
          });
          ib((Lb => [...Lb, ...bb]))
        }
        const Vb = Lb > 0 ? 600 : 0;
        Xb({
          id: tb++,
          delayMs: Vb
        });
        const rb = performance.now() + Vb;
        let fb = 0;
        const Ab = Lb => {
          const Qb = Sb.b.clamp((Lb - rb) / 600, 0, 1);
          Fb(Math.round(bb + (Hb - bb) * Qb)), Qb < 1 && (fb = requestAnimationFrame(Ab))
        };
        return fb = requestAnimationFrame(Ab), () => {
          cancelAnimationFrame(fb)
        }
      }), [Hb, xb]);
      const gb = function(bb) {
          var Lb;
          const Qb = null !== (Lb = rb.find((Lb => bb < Jb(Lb)))) && void 0 !== Lb ? Lb : "Super";
          return {
            rarity: Qb,
            progress: Sb.b.clamp(bb / Jb(Qb), 0, 1)
          }
        }(Ab),
        pb = eb(Ab).at(-1);
      return (0, Bb.jsxs)(Bb.Fragment, {
        children: [(0, Bb.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Bb.jsxs)("div", {
            className: zb()("LuckyCloverWallet", {
              Capped: pb && "Basic" !== pb
            }),
            style: pb && {
              "--luckyTierColour": hb[pb]
            },
            children: [(0, Bb.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${gb.progress})`
              }
            }), Gb > 0 && (0, Bb.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Lb=null===wb||void 0===wb?void 0:wb.delayMs)&&void 0!==Lb?Lb:0}ms`
              }
            }, Gb), (0, Bb.jsx)("div", {
              ref: Nb,
              className: zb()("LuckyCloverWalletIcon", wb && "Bounce"),
              style: {
                animationDelay: `${null!==(Yb=null===wb||void 0===wb?void 0:wb.delayMs)&&void 0!==Yb?Yb:0}ms`
              },
              children: (0, Bb.jsx)(jb.c, {
                itemName: Pb,
                amount: 0
              })
            }, null !== (Qb = null === wb || void 0 === wb ? void 0 : wb.id) && void 0 !== Qb ? Qb : 0), (0, Bb.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Ab
            }), pb && (0, Bb.jsx)(Eb.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, sb.createPortal)(kb.map((bb => (0, Bb.jsx)(ub, {
          flyer: bb,
          target: Nb,
          onDone: () => {
            ib((Lb => Lb.filter((Lb => Lb.id !== bb.id))))
          }
        }, bb.id))), document.body)]
      })
    }

    function ub(bb) {
      let {
        flyer: Lb,
        target: Qb,
        onDone: Yb
      } = bb;
      const Hb = (0, Vb.useRef)(null);
      return (0, Vb.useEffect)((() => {
        var bb;
        const Vb = null === (bb = Qb.current) || void 0 === bb ? void 0 : bb.getBoundingClientRect();
        if (!Hb.current || !Vb) return void Yb();
        const {
          x: Sb,
          y: rb
        } = Lb, fb = Sb + 140 * (Math.random() - .5), mb = rb - 30 - 40 * Math.random(), Ab = Hb.current.animate([{
          transform: `translate(${Sb}px, ${rb}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${fb}px, ${mb}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Vb.left}px, ${Vb.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Lb.delayMs,
          fill: "backwards"
        });
        return Ab.onfinish = Yb, () => {
          Ab.cancel()
        }
      }), []), (0, Bb.jsx)("div", {
        ref: Hb,
        className: "LuckyCloverFlying",
        children: (0, Bb.jsx)(jb.c, {
          itemName: Pb,
          amount: 0
        })
      })
    }
    var cb = Qb(30);
    const yb = "luckyGearUpgradeView",
      Wb = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Db(bb) {
      var Lb;
      return null !== (Lb = Wb[bb.split(" ")[0]]) && void 0 !== Lb ? Lb : "#e07bff"
    }
    class Ub {
      constructor(bb, Lb) {
        this.selectedSlot = bb, this.itemAt = Lb, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      JF(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Qb, Yb, Vb] of bb) this.rings.push({
          id: this.nextId++,
          slot: Qb,
          colour: Db(Vb),
          until: Lb + 1200
        }), Qb !== this.selectedSlot() && this.unseen.set(Qb, {
          from: Yb,
          to: Vb
        });
        this.YF()
      }
      pF() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Lb = this.rings.filter((Lb => Lb.until > bb));
        let Qb = Lb.length !== this.rings.length;
        this.rings = Lb;
        for (const [Yb, {
            from: Vb,
            to: Hb
          }] of this.unseen) {
          const bb = this.itemAt(Yb);
          (Yb === this.selectedSlot() || bb !== Hb && bb !== Vb) && (this.unseen.delete(Yb), Qb = !0)
        }
        Qb && this.YF()
      }
      YF() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, cb.i.YF(yb, this.view)
      }
    }
    var Zb = Qb(1804),
      nb = Qb(43263);

    function vb(bb) {
      let {
        ring: Lb
      } = bb;
      const [Qb, Yb] = (0, Vb.useState)(null);
      return (0, Vb.useLayoutEffect)((() => {
        var bb, Qb;
        Yb(null !== (bb = null === (Qb = (0, nb.b)(Lb.slot)) || void 0 === Qb ? void 0 : Qb.getBoundingClientRect()) && void 0 !== bb ? bb : null)
      }), [Lb]), Qb ? (0, Bb.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Qb.left,
          top: Qb.top,
          width: Qb.width,
          height: Qb.height,
          "--ringColour": Lb.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Rb(bb) {
      let {
        slot: Lb
      } = bb;
      const [Qb, Yb] = (0, Vb.useState)(null);
      return (0, Vb.useLayoutEffect)((() => {
        const bb = new MutationObserver((() => {
          Vb()
        }));
        let Qb = null;
        const Vb = () => {
          var Vb, Hb;
          const Sb = null !== (Vb = null !== (Hb = document.querySelector(".BottomMiddleElements")) && void 0 !== Hb ? Hb : document.querySelector(".InGameUi")) && void 0 !== Vb ? Vb : document.body;
          Sb !== Qb && (bb.disconnect(), bb.observe(Sb, {
            childList: !0,
            subtree: !0
          }), Qb = Sb), Yb((0, nb.b)(Lb))
        };
        return Vb(), () => {
          bb.disconnect()
        }
      }), [Lb]), Qb ? (0, sb.createPortal)((0, Bb.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Qb) : null
    }

    function db(bb) {
      let {
        controller: Lb
      } = bb;
      const Qb = (0, Zb.h)(yb, Lb.getView());
      return (0, Bb.jsxs)(Bb.Fragment, {
        children: [Qb.rings.map((bb => (0, Bb.jsx)(vb, {
          ring: bb
        }, bb.id))), Qb.unseenSlots.map((bb => (0, Bb.jsx)(Rb, {
          slot: bb
        }, bb)))]
      })
    }
    const bL = function(bb, Lb, Qb, Sb) {
      let rb, {
          localPlayerId: fb
        } = Sb,
        mb = null;
      const Ab = new ab({
          itemAt: bb => rb.getItemSlot(fb, bb),
          selectedSlot: () => rb.getSelectedInventorySlotI(fb),
          swap: (bb, Lb) => {
            rb.swapInventorySlots(bb, Lb)
          }
        }),
        Fb = new Ub((() => rb.getSelectedInventorySlotI(fb)), (bb => {
          var Lb;
          return null === (Lb = rb.getItemSlot(fb, bb)) || void 0 === Lb ? void 0 : Lb.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Hb.c)()
        },
        onCreate: bb => {
          rb = bb, mb = (0, Nb.J)((0, Vb.createElement)(Vb.Fragment, null, (0, Vb.createElement)(Cb), (0, Vb.createElement)(db, {
            controller: Fb
          })))
        },
        onClose: () => {
          var bb;
          null === (bb = mb) || void 0 === bb || bb()
        },
        pF: () => {
          Ab.pF(), Fb.pF()
        },
        onReceivedMessageFromServer: (bb, Lb) => {
          "luckyGearUpgrade" === bb && Fb.JF(Lb)
        },
        onPlayerChangeBlock: (bb, Lb, Qb, Yb, Vb, Hb) => {
          "Air" !== Hb && Ab.onPlace(Hb)
        },
        onPlayerDropItem: (bb, Lb, Qb, Yb) => {
          Ab.onDrop(Lb, Yb)
        },
        onPlayerAltAction: (bb, Lb, Qb, Vb, Hb, Sb) => {
          if (!Sb || "Mesh" !== rb.getEntityType(Sb)) return;
          const fb = rb.getEntityName(Sb),
            mb = Object.values(Yb).find((bb => bb.name === fb));
          mb && rb.openShop(bb, !1, mb.shopTab)
        }
      }
    }
  },
  41622: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => rb
    });
    var Yb = Qb(445),
      Vb = Qb(40465),
      Hb = Qb(6046);
    const Sb = ["Leaf Bed", "_Leaf Bed Head", ...Yb.Sc.flatMap((bb => [`${bb} Bed`, `_${bb} Bed Head`, `${bb} Strongbed`, `_${bb} Strongbed Head`]))];

    function rb() {
      let bb;
      return {
        onCreate(Lb) {
          bb = Lb
        },
        altVetoBlocks: Sb,
        onPlayerAttemptAltAction(Lb, Qb, Yb, Sb, rb, fb) {
          var mb;
          if ((0, Vb.c)(bb.getMetaInfo(rb).rootName) && !bb.isEntityInteractable(fb) && (0, Hb.h)(null === (mb = bb.UHb(Lb)) || void 0 === mb ? void 0 : mb.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43263: (bb, Lb, Qb) => {
    function Yb(bb) {
      return document.querySelector(`.HotBar [data-inven-idx="${bb}"]`)
    }
    Qb.d(Lb, {
      b: () => Yb
    })
  },
  39712: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      d: () => Vb,
      f: () => Hb
    });
    var Yb = Qb(73);
    class Vb {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(bb) {
        if (bb !== this.value) {
          this.value = bb;
          for (const bb of this.listeners) bb()
        }
      }
      claim(bb) {
        return this.set(bb), () => {
          this.value === bb && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(bb) {
        return this.listeners.add(bb), () => {
          this.listeners.delete(bb)
        }
      }
    }

    function Hb(bb) {
      const [Lb, Qb] = (0, Yb.useState)((() => bb.get()));
      return (0, Yb.useEffect)((() => (Qb(bb.get()), bb.subscribe((() => {
        Qb(bb.get())
      })))), [bb]), Lb
    }
  },
  40465: (bb, Lb, Qb) => {
    function Yb(bb) {
      return bb.includes("Leaf Bed")
    }

    function Vb(bb) {
      return / Bed(?: Head)?(?:\||$)/.test(bb) && !Yb(bb)
    }

    function Hb(bb) {
      return bb.includes(" Strongbed")
    }

    function Sb(bb) {
      return Yb(bb) || Vb(bb) || Hb(bb)
    }
    Qb.d(Lb, {
      c: () => Sb,
      e: () => Yb,
      i: () => Hb,
      l: () => Vb
    })
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);