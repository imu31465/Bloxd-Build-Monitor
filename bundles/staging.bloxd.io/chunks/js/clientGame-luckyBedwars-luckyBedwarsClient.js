export const id = 24;
export const ids = [24];
export const modules = {
  40631: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Qs,
      h: () => ls,
      k: () => xs,
      m: () => ms,
      o: () => Ps,
      p: () => Cs,
      r: () => Ms
    });
    var us = Gs(37308),
      ns = Gs(3925),
      cs = Gs(3932),
      Es = Gs(11239),
      Ks = Gs(1730),
      bs = Gs(40146),
      os = Gs(67),
      Zs = Gs(81),
      Us = Gs(1481);

    function Ps() {
      var ss;
      return (0, Ks.k)(ns.h, (0, ns.F)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ns.F)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function xs(ss) {
      var ws;
      let {
        show: Gs
      } = ss;
      (0, Ks.k)(ns.h, (0, ns.F)());
      const bs = null === (ws = (0, ns.F)()) || void 0 === ws ? void 0 : ws.menu;
      return (0, os.useEffect)((() => {
        var ss;
        Gs || (null === bs || void 0 === bs || null === (ss = bs.onClose) || void 0 === ss || ss.call(bs), (0, cs.m)())
      }), [Gs, bs]), (0, os.useEffect)((() => Gs ? (0, Es.c)(cs.v, cs.f) : void 0), [Gs]), (0, Us.jsx)(us.e, {
        showing: Gs,
        globallyUniqueKey: "clientGameMenu",
        children: null === bs || void 0 === bs ? void 0 : bs.content
      })
    }
    const qs = new Map;

    function ks(ss) {
      let ws = qs.get(ss);
      return ws || (ws = new bs.e, qs.set(ss, ws)), ws
    }

    function Qs(ss) {
      let {
        placement: ws = "bottom"
      } = ss;
      const Gs = (0, os.useRef)(null);
      return (0, os.useLayoutEffect)((() => ks(ws).claim(Gs.current)), [ws]), (0, Us.jsx)("div", {
        ref: Gs,
        id: `clientGameHud-${ws}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, bs.i)(ks(ss))
    }

    function ls(ss) {
      let {
        children: ws,
        placement: Gs = "bottom"
      } = ss;
      const us = Ms(Gs);
      return us ? (0, Zs.createPortal)(ws, us) : null
    }
    const Cs = new bs.e;

    function ms() {
      const ss = (0, bs.i)(Cs);
      return (0, Us.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Us.jsx)(Qs, {
          placement: "topCentre"
        })
      })
    }
  },
  37308: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => cs
    });
    var us = Gs(6339),
      ns = Gs(6342);

    function cs(ss) {
      let {
        children: ws,
        showing: Gs,
        globallyUniqueKey: cs,
        alwaysMountChildren: Es = !1,
        doGameplayStartStopOnShow: Ks = !0,
        keepsMovement: bs = !1
      } = ss;
      return (0, ns.d)(!0, Gs, cs, bs), (0, us.d)(Ks, Gs), Gs || Es ? ws : null
    }
  },
  11239: (ss, ws, Gs) => {
    Gs.d(ws, {
      b: () => cs,
      c: () => ns
    });
    let us = null;
    const ns = function(ss) {
        const ws = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return us = ws, () => {
          us === ws && (us = null)
        }
      },
      cs = () => {
        var ss;
        return null !== (ss = us) && void 0 !== ss && ss.canCycle() ? us.cycle : null
      }
  },
  43683: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => Gw
    });
    const us = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var ns = Gs(67),
      cs = Gs(42013),
      Es = Gs(418);
    const Ks = ["Basic", "Rare", "Super"];

    function bs(ss, ws) {
      return `${"Basic"===ws?"":`${ws} `}${"Simple"===ss?"":`${ss} `}Lucky Block`
    }
    const os = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ss => Ks.map((ws => [bs(ss, ws), {
      category: ss,
      rarity: ws
    }])))));
    os.keys();

    function Zs(ss) {
      return os.get(ss)
    }
    const Us = "Obsidian",
      Ps = ["Cobweb"],
      xs = [...["Red", "Blue", "Green", "Yellow"].map((ss => `${(0,Es.X)(ss)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Us, ...Ps];

    function qs(ss) {
      return xs.includes(ss)
    }
    var ks = Gs(701);

    function Qs(ss, ws) {
      const Gs = Zs(ss);
      if (Gs) {
        const ss = Zs(ws);
        if (!ss) return;
        const us = Ks.length - 1 - Ks.indexOf(ss.rarity);
        return (ss.category === Gs.category ? 0 : 1) * Ks.length + us
      }
      if (!qs(ss)) return;
      if (ws === ss) return 0;
      const us = ss => qs(ss) && !Ps.includes(ss) && ss !== Us;
      return us(ss) && us(ws) ? 1 : void 0
    }
    const Ms = [...Array.from({
      length: ks.o - ks.l
    }, ((ss, ws) => ks.l + ws)), ...Array.from({
      length: ks.l
    }, ((ss, ws) => ws))];
    class ls {
      constructor(ss) {
        this.inventory = ss, this.pending = new Map
      }
      onPlace(ss) {
        var ws;
        const Gs = this.inventory.selectedSlot(),
          us = this.inventory.itemAt(Gs);
        (null === us || void 0 === us ? void 0 : us.name) === ss && (null !== (ws = us.amount) && void 0 !== ws ? ws : 1) <= 1 && Cs(ss) && this.pending.set(Gs, ss)
      }
      onDrop(ss, ws) {
        ws < ks.l && null === this.inventory.itemAt(ws) && Cs(ss) && this.refill(ws, ss)
      }
      vo() {
        const ss = [...this.pending];
        this.pending.clear();
        for (const [ws, Gs] of ss) null === this.inventory.itemAt(ws) && this.refill(ws, Gs)
      }
      refill(ss, ws) {
        const Gs = function(ss, ws, Gs, us) {
          let ns, cs = 1 / 0;
          for (const Es of Ms) {
            if (Es === ws) continue;
            const Ks = us(Es);
            if (!Ks || Es < ks.l && ws !== Gs) continue;
            const bs = Qs(ss, Ks.name);
            void 0 !== bs && bs < cs && (ns = Es, cs = bs)
          }
          return ns
        }(ws, ss, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Gs && this.inventory.swap(ss, Gs)
      }
    }

    function Cs(ss) {
      return !!Zs(ss) || qs(ss)
    }
    var ms = Gs(3925),
      gs = Gs(81),
      rs = Gs(1294),
      Ds = Gs.n(rs);
    const ys = "Lucky Clover",
      Fs = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function zs(ss) {
      return Fs[ss][0]
    }

    function Os(ss) {
      return Ks.filter((ws => ss >= zs(ws)))
    }
    var Is = Gs(405),
      es = Gs(3882),
      Bs = Gs(22),
      Hs = Gs(4772),
      Ts = Gs(2437),
      hs = Gs(40631),
      Ss = Gs(1656);
    var ts = Gs(4507),
      Rs = Gs(1481);
    const Ws = {
      Basic: Es.L.whiteUiText,
      Rare: Es.L.goldUiText,
      Super: Es.L.cyanUiText
    };
    let Vs = 1;

    function Ls() {
      const ss = (0, es.i)("currencyAmounts"),
        ws = null === ss || void 0 === ss ? void 0 : ss.Clovers;
      return !ws || ws.hidden ? null : (0, Rs.jsx)(hs.h, {
        children: (0, Rs.jsx)(ps, {
          amount: ws.amount
        })
      })
    }

    function ps(ss) {
      var ws, Gs, us;
      let {
        amount: cs
      } = ss;
      const {
        openEverythingMenuName: bs
      } = (0, Bs.t)(["openEverythingMenuName"]), os = (0, Hs.e)(), [Zs, Us] = (0, ns.useState)(cs), [Ps, xs] = (0, ns.useState)(null), [qs, ks] = (0, ns.useState)(0), [Qs, Ms] = (0, ns.useState)([]), ls = (0, ns.useRef)(cs), Cs = (0, ns.useRef)(!1), ms = (0, ns.useRef)(null), rs = bs === Is.u.SHOP;
      (0, ns.useEffect)((() => {
        const ss = ls.current;
        if (ls.current = cs, cs <= ss || rs) return void Us(cs);
        const ws = os || Qs.length > 0 || (0, ts.b)() ? 0 : (Gs = cs - ss, us = !Cs.current, Gs <= 0 || !us && Gs < 40 ? 0 : Math.min(4, Math.ceil(Gs / 30)));
        var Gs, us;
        if (Cs.current = !0, Os(cs).length > Os(ss).length && ks(Vs++), ws > 0) {
          const ss = [];
          for (let Gs = 0; Gs < ws; Gs++) ss.push({
            id: Vs++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Gs
          });
          Ms((ws => [...ws, ...ss]))
        }
        const ns = ws > 0 ? 600 : 0;
        xs({
          id: Vs++,
          delayMs: ns
        });
        const Ks = performance.now() + ns;
        let bs = 0;
        const Zs = ws => {
          const Gs = Es.b.clamp((ws - Ks) / 600, 0, 1);
          Us(Math.round(ss + (cs - ss) * Gs)), Gs < 1 && (bs = requestAnimationFrame(Zs))
        };
        return bs = requestAnimationFrame(Zs), () => {
          cancelAnimationFrame(bs)
        }
      }), [cs, rs]);
      const Fs = function(ss) {
          var ws;
          const Gs = null !== (ws = Ks.find((ws => ss < zs(ws)))) && void 0 !== ws ? ws : "Super";
          return {
            rarity: Gs,
            progress: Es.b.clamp(ss / zs(Gs), 0, 1)
          }
        }(Zs),
        es = Os(Zs).at(-1);
      return (0, Rs.jsxs)(Rs.Fragment, {
        children: [(0, Rs.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Rs.jsxs)("div", {
            className: Ds()("LuckyCloverWallet", {
              Capped: es && "Basic" !== es
            }),
            style: es && {
              "--luckyTierColour": Ws[es]
            },
            children: [(0, Rs.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Fs.progress})`
              }
            }), qs > 0 && (0, Rs.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(ws=null===Ps||void 0===Ps?void 0:Ps.delayMs)&&void 0!==ws?ws:0}ms`
              }
            }, qs), (0, Rs.jsx)("div", {
              ref: ms,
              className: Ds()("LuckyCloverWalletIcon", Ps && "Bounce"),
              style: {
                animationDelay: `${null!==(us=null===Ps||void 0===Ps?void 0:Ps.delayMs)&&void 0!==us?us:0}ms`
              },
              children: (0, Rs.jsx)(Ts.e, {
                itemName: ys,
                amount: 0
              })
            }, null !== (Gs = null === Ps || void 0 === Ps ? void 0 : Ps.id) && void 0 !== Gs ? Gs : 0), (0, Rs.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Zs
            }), es && (0, Rs.jsx)(Ss.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, gs.createPortal)(Qs.map((ss => (0, Rs.jsx)(vs, {
          flyer: ss,
          target: ms,
          onDone: () => {
            Ms((ws => ws.filter((ws => ws.id !== ss.id))))
          }
        }, ss.id))), document.body)]
      })
    }

    function vs(ss) {
      let {
        flyer: ws,
        target: Gs,
        onDone: us
      } = ss;
      const cs = (0, ns.useRef)(null);
      return (0, ns.useEffect)((() => {
        var ss;
        const ns = null === (ss = Gs.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (!cs.current || !ns) return void us();
        const {
          x: Es,
          y: Ks
        } = ws, bs = Es + 140 * (Math.random() - .5), os = Ks - 30 - 40 * Math.random(), Zs = cs.current.animate([{
          transform: `translate(${Es}px, ${Ks}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${bs}px, ${os}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${ns.left}px, ${ns.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: ws.delayMs,
          fill: "backwards"
        });
        return Zs.onfinish = us, () => {
          Zs.cancel()
        }
      }), []), (0, Rs.jsx)("div", {
        ref: cs,
        className: "LuckyCloverFlying",
        children: (0, Rs.jsx)(Ts.e, {
          itemName: ys,
          amount: 0
        })
      })
    }
    var Ys = Gs(25);
    const as = "luckyGearUpgradeView",
      fs = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Ns(ss) {
      var ws;
      return null !== (ws = fs[ss.split(" ")[0]]) && void 0 !== ws ? ws : "#e07bff"
    }
    class Xs {
      constructor(ss, ws) {
        this.selectedSlot = ss, this.itemAt = ws, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Wo(ss) {
        let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Gs, us, ns] of ss) this.rings.push({
          id: this.nextId++,
          slot: Gs,
          colour: Ns(ns),
          until: ws + 1200
        }), Gs !== this.selectedSlot() && this.unseen.set(Gs, {
          from: us,
          to: ns
        });
        this.bo()
      }
      vo() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const ws = this.rings.filter((ws => ws.until > ss));
        let Gs = ws.length !== this.rings.length;
        this.rings = ws;
        for (const [us, {
            from: ns,
            to: cs
          }] of this.unseen) {
          const ss = this.itemAt(us);
          (us === this.selectedSlot() || ss !== cs && ss !== ns) && (this.unseen.delete(us), Gs = !0)
        }
        Gs && this.bo()
      }
      bo() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Ys.j.bo(as, this.view)
      }
    }
    var As = Gs(1730),
      ds = Gs(43629);

    function is(ss) {
      let {
        ring: ws
      } = ss;
      const [Gs, us] = (0, ns.useState)(null);
      return (0, ns.useLayoutEffect)((() => {
        var ss, Gs;
        us(null !== (ss = null === (Gs = (0, ds.c)(ws.slot)) || void 0 === Gs ? void 0 : Gs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
      }), [ws]), Gs ? (0, Rs.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Gs.left,
          top: Gs.top,
          width: Gs.width,
          height: Gs.height,
          "--ringColour": ws.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function sw(ss) {
      let {
        slot: ws
      } = ss;
      const [Gs, us] = (0, ns.useState)(null);
      return (0, ns.useLayoutEffect)((() => {
        const ss = new MutationObserver((() => {
          ns()
        }));
        let Gs = null;
        const ns = () => {
          var ns, cs;
          const Es = null !== (ns = null !== (cs = document.querySelector(".BottomMiddleElements")) && void 0 !== cs ? cs : document.querySelector(".InGameUi")) && void 0 !== ns ? ns : document.body;
          Es !== Gs && (ss.disconnect(), ss.observe(Es, {
            childList: !0,
            subtree: !0
          }), Gs = Es), us((0, ds.c)(ws))
        };
        return ns(), () => {
          ss.disconnect()
        }
      }), [ws]), Gs ? (0, gs.createPortal)((0, Rs.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Gs) : null
    }

    function ww(ss) {
      let {
        controller: ws
      } = ss;
      const Gs = (0, As.k)(as, ws.getView());
      return (0, Rs.jsxs)(Rs.Fragment, {
        children: [Gs.rings.map((ss => (0, Rs.jsx)(is, {
          ring: ss
        }, ss.id))), Gs.unseenSlots.map((ss => (0, Rs.jsx)(sw, {
          slot: ss
        }, ss)))]
      })
    }
    const Gw = function(ss, ws, Gs, Es) {
      let Ks, {
          localPlayerId: bs
        } = Es,
        os = null;
      const Zs = new ls({
          itemAt: ss => Ks.getItemSlot(bs, ss),
          selectedSlot: () => Ks.getSelectedInventorySlotI(bs),
          swap: (ss, ws) => {
            Ks.swapInventorySlots(ss, ws)
          }
        }),
        Us = new Xs((() => Ks.getSelectedInventorySlotI(bs)), (ss => {
          var ws;
          return null === (ws = Ks.getItemSlot(bs, ss)) || void 0 === ws ? void 0 : ws.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, cs.d)()
        },
        onCreate: ss => {
          Ks = ss, os = (0, ms.Z)((0, ns.createElement)(ns.Fragment, null, (0, ns.createElement)(Ls), (0, ns.createElement)(ww, {
            controller: Us
          })))
        },
        onClose: () => {
          var ss;
          null === (ss = os) || void 0 === ss || ss()
        },
        vo: () => {
          Zs.vo(), Us.vo()
        },
        onReceivedMessageFromServer: (ss, ws) => {
          "luckyGearUpgrade" === ss && Us.Wo(ws)
        },
        onPlayerChangeBlock: (ss, ws, Gs, us, ns, cs) => {
          "Air" !== cs && Zs.onPlace(cs)
        },
        onPlayerDropItem: (ss, ws, Gs, us) => {
          Zs.onDrop(ws, us)
        },
        onPlayerAltAction: (ss, ws, Gs, ns, cs, Es) => {
          if (!Es || "Mesh" !== Ks.getEntityType(Es)) return;
          const bs = Ks.getEntityName(Es),
            os = Object.values(us).find((ss => ss.name === bs));
          os && Ks.openShop(ss, !1, os.shopTab)
        }
      }
    }
  },
  42013: (ss, ws, Gs) => {
    Gs.d(ws, {
      d: () => Ks
    });
    var us = Gs(418),
      ns = Gs(40936),
      cs = Gs(6285);
    const Es = ["Leaf Bed", "_Leaf Bed Head", ...us.Yc.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function Ks() {
      let ss;
      return {
        onCreate(ws) {
          ss = ws
        },
        altVetoBlocks: Es,
        onPlayerAttemptAltAction(ws, Gs, us, Es, Ks, bs) {
          var os;
          if ((0, ns.e)(ss.getMetaInfo(Ks).rootName) && !ss.isEntityInteractable(bs) && (0, cs.d)(null === (os = ss.Lcs(ws)) || void 0 === os ? void 0 : os.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43629: (ss, ws, Gs) => {
    function us(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    Gs.d(ws, {
      c: () => us
    })
  },
  40146: (ss, ws, Gs) => {
    Gs.d(ws, {
      e: () => ns,
      i: () => cs
    });
    var us = Gs(67);
    class ns {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ss) {
        if (ss !== this.value) {
          this.value = ss;
          for (const ss of this.listeners) ss()
        }
      }
      claim(ss) {
        return this.set(ss), () => {
          this.value === ss && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ss) {
        return this.listeners.add(ss), () => {
          this.listeners.delete(ss)
        }
      }
    }

    function cs(ss) {
      const [ws, Gs] = (0, us.useState)((() => ss.get()));
      return (0, us.useEffect)((() => (Gs(ss.get()), ss.subscribe((() => {
        Gs(ss.get())
      })))), [ss]), ws
    }
  },
  40936: (ss, ws, Gs) => {
    function us(ss) {
      return ss.includes("Leaf Bed")
    }

    function ns(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !us(ss)
    }

    function cs(ss) {
      return ss.includes(" Strongbed")
    }

    function Es(ss) {
      return us(ss) || ns(ss) || cs(ss)
    }
    Gs.d(ws, {
      e: () => Es,
      i: () => us,
      j: () => cs,
      k: () => ns
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);