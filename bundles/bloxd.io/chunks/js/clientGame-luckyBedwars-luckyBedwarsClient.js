export const id = 25;
export const ids = [25];
export const modules = {
  65784: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      default: () => go
    });
    const Zp = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Tp = gp(64),
      zp = gp(65335),
      Op = gp(441);
    const Dp = ["Basic", "Rare", "Super"];

    function ap(pp, op) {
      return `${"Basic"===op?"":`${op} `}${"Simple"===pp?"":`${pp} `}Lucky Block`
    }
    const Bp = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((pp => Dp.map((op => [ap(pp, op), {
      category: pp,
      rarity: op
    }])))));
    Bp.keys();

    function Ip(pp) {
      return Bp.get(pp)
    }
    const lp = "Obsidian",
      bp = ["Cobweb"],
      jp = [...["Red", "Blue", "Green", "Yellow"].map((pp => `${(0,Op.U)(pp)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", lp, ...bp];

    function qp(pp) {
      return jp.includes(pp)
    }
    var Cp = gp(776);

    function ip(pp, op) {
      const gp = Ip(pp);
      if (gp) {
        const pp = Ip(op);
        if (!pp) return;
        const Zp = Dp.length - 1 - Dp.indexOf(pp.rarity);
        return (pp.category === gp.category ? 0 : 1) * Dp.length + Zp
      }
      if (!qp(pp)) return;
      if (op === pp) return 0;
      const Zp = pp => qp(pp) && !bp.includes(pp) && pp !== lp;
      return Zp(pp) && Zp(op) ? 1 : void 0
    }
    const Up = [...Array.from({
      length: Cp.m - Cp.k
    }, ((pp, op) => Cp.k + op)), ...Array.from({
      length: Cp.k
    }, ((pp, op) => op))];
    class rp {
      constructor(pp) {
        this.inventory = pp, this.pending = new Map
      }
      onPlace(pp) {
        var op;
        const gp = this.inventory.selectedSlot(),
          Zp = this.inventory.itemAt(gp);
        (null === Zp || void 0 === Zp ? void 0 : Zp.name) === pp && (null !== (op = Zp.amount) && void 0 !== op ? op : 1) <= 1 && dp(pp) && this.pending.set(gp, pp)
      }
      onDrop(pp, op) {
        op < Cp.k && null === this.inventory.itemAt(op) && dp(pp) && this.refill(op, pp)
      }
      Ll() {
        const pp = [...this.pending];
        this.pending.clear();
        for (const [op, gp] of pp) null === this.inventory.itemAt(op) && this.refill(op, gp)
      }
      refill(pp, op) {
        const gp = function(pp, op, gp, Zp) {
          let Tp, zp = 1 / 0;
          for (const Op of Up) {
            if (Op === op) continue;
            const Dp = Zp(Op);
            if (!Dp || Op < Cp.k && op !== gp) continue;
            const ap = ip(pp, Dp.name);
            void 0 !== ap && ap < zp && (Tp = Op, zp = ap)
          }
          return Tp
        }(op, pp, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== gp && this.inventory.swap(pp, gp)
      }
    }

    function dp(pp) {
      return !!Ip(pp) || qp(pp)
    }
    var Vp = gp(65339),
      vp = gp(79),
      Sp = gp(1396),
      Rp = gp.n(Sp);
    const Fp = "Lucky Clover",
      Ap = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function yp(pp) {
      return Ap[pp][0]
    }

    function sp(pp) {
      return Dp.filter((op => pp >= yp(op)))
    }
    var Jp = gp(432),
      Lp = gp(4239),
      kp = gp(1401),
      Mp = gp(1415),
      np = gp(5196),
      Xp = gp(2759),
      mp = gp(41491),
      Wp = gp(1875);
    var cp = gp(4674),
      Gp = gp(1620);
    const wp = {
      Basic: Op.E.whiteUiText,
      Rare: Op.E.goldUiText,
      Super: Op.E.cyanUiText
    };
    let Pp = 1;

    function Hp() {
      const pp = (0, Lp.h)("currencyAmounts"),
        op = null === pp || void 0 === pp ? void 0 : pp.Clovers;
      return !op || op.hidden ? null : (0, Gp.jsx)(mp.f, {
        children: (0, Gp.jsx)(Yp, {
          amount: op.amount
        })
      })
    }

    function Yp(pp) {
      var op, gp, Zp;
      let {
        amount: zp
      } = pp;
      const ap = (0, kp.h)(),
        Bp = (0, np.c)(),
        [Ip, lp] = (0, Tp.useState)(zp),
        [bp, jp] = (0, Tp.useState)(null),
        [qp, Cp] = (0, Tp.useState)(0),
        [ip, Up] = (0, Tp.useState)([]),
        rp = (0, Tp.useRef)(zp),
        dp = (0, Tp.useRef)(!1),
        Vp = (0, Tp.useRef)(null),
        Sp = (0, Mp.m)(ap, Jp.t.SHOP);
      (0, Tp.useEffect)((() => {
        const pp = rp.current;
        if (rp.current = zp, zp <= pp || Sp) return void lp(zp);
        const op = Bp || ip.length > 0 || (0, cp.b)() ? 0 : (gp = zp - pp, Zp = !dp.current, gp <= 0 || !Zp && gp < 40 ? 0 : Math.min(4, Math.ceil(gp / 30)));
        var gp, Zp;
        if (dp.current = !0, sp(zp).length > sp(pp).length && Cp(Pp++), op > 0) {
          const pp = [];
          for (let gp = 0; gp < op; gp++) pp.push({
            id: Pp++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * gp
          });
          Up((op => [...op, ...pp]))
        }
        const Tp = op > 0 ? 600 : 0;
        jp({
          id: Pp++,
          delayMs: Tp
        });
        const Dp = performance.now() + Tp;
        let ap = 0;
        const Ip = op => {
          const gp = Op.d.clamp((op - Dp) / 600, 0, 1);
          lp(Math.round(pp + (zp - pp) * gp)), gp < 1 && (ap = requestAnimationFrame(Ip))
        };
        return ap = requestAnimationFrame(Ip), () => {
          cancelAnimationFrame(ap)
        }
      }), [zp, Sp]);
      const Ap = function(pp) {
          var op;
          const gp = null !== (op = Dp.find((op => pp < yp(op)))) && void 0 !== op ? op : "Super";
          return {
            rarity: gp,
            progress: Op.d.clamp(pp / yp(gp), 0, 1)
          }
        }(Ip),
        Lp = sp(Ip).at(-1);
      return (0, Gp.jsxs)(Gp.Fragment, {
        children: [(0, Gp.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Gp.jsxs)("div", {
            className: Rp()("LuckyCloverWallet", {
              Capped: Lp && "Basic" !== Lp
            }),
            style: Lp && {
              "--luckyTierColour": wp[Lp]
            },
            children: [(0, Gp.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Ap.progress})`
              }
            }), qp > 0 && (0, Gp.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(op=null===bp||void 0===bp?void 0:bp.delayMs)&&void 0!==op?op:0}ms`
              }
            }, qp), (0, Gp.jsx)("div", {
              ref: Vp,
              className: Rp()("LuckyCloverWalletIcon", bp && "Bounce"),
              style: {
                animationDelay: `${null!==(Zp=null===bp||void 0===bp?void 0:bp.delayMs)&&void 0!==Zp?Zp:0}ms`
              },
              children: (0, Gp.jsx)(Xp.b, {
                itemName: Fp,
                amount: 0
              })
            }, null !== (gp = null === bp || void 0 === bp ? void 0 : bp.id) && void 0 !== gp ? gp : 0), (0, Gp.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Ip
            }), Lp && (0, Gp.jsx)(Wp.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, vp.createPortal)(ip.map((pp => (0, Gp.jsx)(xp, {
          flyer: pp,
          target: Vp,
          onDone: () => {
            Up((op => op.filter((op => op.id !== pp.id))))
          }
        }, pp.id))), document.body)]
      })
    }

    function xp(pp) {
      let {
        flyer: op,
        target: gp,
        onDone: Zp
      } = pp;
      const zp = (0, Tp.useRef)(null);
      return (0, Tp.useEffect)((() => {
        var pp;
        const Tp = null === (pp = gp.current) || void 0 === pp ? void 0 : pp.getBoundingClientRect();
        if (!zp.current || !Tp) return void Zp();
        const {
          x: Op,
          y: Dp
        } = op, ap = Op + 140 * (Math.random() - .5), Bp = Dp - 30 - 40 * Math.random(), Ip = zp.current.animate([{
          transform: `translate(${Op}px, ${Dp}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${ap}px, ${Bp}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Tp.left}px, ${Tp.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: op.delayMs,
          fill: "backwards"
        });
        return Ip.onfinish = Zp, () => {
          Ip.cancel()
        }
      }), []), (0, Gp.jsx)("div", {
        ref: zp,
        className: "LuckyCloverFlying",
        children: (0, Gp.jsx)(Xp.b, {
          itemName: Fp,
          amount: 0
        })
      })
    }
    var Qp = gp(20);
    const Ep = "luckyGearUpgradeView",
      hp = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function tp(pp) {
      var op;
      return null !== (op = hp[pp.split(" ")[0]]) && void 0 !== op ? op : "#e07bff"
    }
    class ep {
      constructor(pp, op) {
        this.selectedSlot = pp, this.itemAt = op, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      yl(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [gp, Zp, Tp] of pp) this.rings.push({
          id: this.nextId++,
          slot: gp,
          colour: tp(Tp),
          until: op + 1200
        }), gp !== this.selectedSlot() && this.unseen.set(gp, {
          from: Zp,
          to: Tp
        });
        this.Zl()
      }
      Ll() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const op = this.rings.filter((op => op.until > pp));
        let gp = op.length !== this.rings.length;
        this.rings = op;
        for (const [Zp, {
            from: Tp,
            to: zp
          }] of this.unseen) {
          const pp = this.itemAt(Zp);
          (Zp === this.selectedSlot() || pp !== zp && pp !== Tp) && (this.unseen.delete(Zp), gp = !0)
        }
        gp && this.Zl()
      }
      Zl() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Qp.e.Zl(Ep, this.view)
      }
    }
    var fp = gp(1946),
      Kp = gp(65695);

    function Np(pp) {
      let {
        ring: op
      } = pp;
      const [gp, Zp] = (0, Tp.useState)(null);
      return (0, Tp.useLayoutEffect)((() => {
        var pp, gp;
        Zp(null !== (pp = null === (gp = (0, Kp.e)(op.slot)) || void 0 === gp ? void 0 : gp.getBoundingClientRect()) && void 0 !== pp ? pp : null)
      }), [op]), gp ? (0, Gp.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: gp.left,
          top: gp.top,
          width: gp.width,
          height: gp.height,
          "--ringColour": op.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function po(pp) {
      let {
        slot: op
      } = pp;
      const [gp, Zp] = (0, Tp.useState)(null);
      return (0, Tp.useLayoutEffect)((() => {
        const pp = new MutationObserver((() => {
          Tp()
        }));
        let gp = null;
        const Tp = () => {
          var Tp, zp;
          const Op = null !== (Tp = null !== (zp = document.querySelector(".BottomMiddleElements")) && void 0 !== zp ? zp : document.querySelector(".InGameUi")) && void 0 !== Tp ? Tp : document.body;
          Op !== gp && (pp.disconnect(), pp.observe(Op, {
            childList: !0,
            subtree: !0
          }), gp = Op), Zp((0, Kp.e)(op))
        };
        return Tp(), () => {
          pp.disconnect()
        }
      }), [op]), gp ? (0, vp.createPortal)((0, Gp.jsx)("div", {
        className: "LuckyGearUnseen"
      }), gp) : null
    }

    function oo(pp) {
      let {
        controller: op
      } = pp;
      const gp = (0, fp.h)(Ep, op.getView());
      return (0, Gp.jsxs)(Gp.Fragment, {
        children: [gp.rings.map((pp => (0, Gp.jsx)(Np, {
          ring: pp
        }, pp.id))), gp.unseenSlots.map((pp => (0, Gp.jsx)(po, {
          slot: pp
        }, pp)))]
      })
    }
    const go = function(pp, op, gp, Op) {
      let Dp, {
        localPlayerId: ap
      } = Op;
      const Bp = new Vp.b({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Ip = new rp({
          itemAt: pp => Dp.getItemSlot(ap, pp),
          selectedSlot: () => Dp.getSelectedInventorySlotI(ap),
          swap: (pp, op) => {
            Dp.swapInventorySlots(pp, op)
          }
        }),
        lp = new ep((() => Dp.getSelectedInventorySlotI(ap)), (pp => {
          var op;
          return null === (op = Dp.getItemSlot(ap, pp)) || void 0 === op ? void 0 : op.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, zp.c)()
        },
        onCreate: pp => {
          Dp = pp, Bp.open(Dp, (0, Tp.createElement)(Tp.Fragment, null, (0, Tp.createElement)(Hp), (0, Tp.createElement)(oo, {
            controller: lp
          })))
        },
        onClose: () => {
          Bp.close()
        },
        Ll: () => {
          Ip.Ll(), lp.Ll()
        },
        onReceivedMessageFromServer: (pp, op) => {
          "luckyGearUpgrade" !== pp ? Bp.yl(pp, op) : lp.yl(op)
        },
        onPlayerChangeBlock: (pp, op, gp, Zp, Tp, zp) => {
          "Air" !== zp && Ip.onPlace(zp)
        },
        onPlayerDropItem: (pp, op, gp, Zp) => {
          Ip.onDrop(op, Zp)
        },
        onPlayerAltAction: (pp, op, gp, Tp, zp, Op) => {
          if (!Op || "Mesh" !== Dp.getEntityType(Op)) return;
          const ap = Dp.getEntityName(Op),
            Bp = Object.values(Zp).find((pp => pp.name === ap));
          Bp && Dp.openShop(pp, !1, Bp.shopTab)
        }
      }
    }
  },
  65695: (pp, op, gp) => {
    function Zp(pp) {
      return document.querySelector(`.HotBar [data-inven-idx="${pp}"]`)
    }
    gp.d(op, {
      e: () => Zp
    })
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);