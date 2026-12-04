export const id = 24;
export const ids = [24];
export const modules = {
  39585: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => is,
      g: () => ts,
      i: () => os,
      k: () => Zs,
      m: () => ds,
      n: () => Gs,
      q: () => Ds
    });
    var Ps = qs(36418),
      as = qs(3841),
      Ys = qs(3844),
      bs = qs(10662),
      gs = qs(1777),
      vs = qs(39587),
      Fs = qs(60),
      zs = qs(74),
      Xs = qs(1552);

    function ds() {
      var ss;
      return (0, gs.i)(as.g, (0, as.z)()), (0, Xs.jsx)(Xs.Fragment, {
        children: null === (ss = (0, as.z)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function os(ss) {
      var Ms;
      let {
        show: qs
      } = ss;
      (0, gs.i)(as.g, (0, as.z)());
      const vs = null === (Ms = (0, as.z)()) || void 0 === Ms ? void 0 : Ms.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        qs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ys.o)())
      }), [qs, vs]), (0, Fs.useEffect)((() => qs ? (0, bs.e)(Ys.x, Ys.c) : void 0), [qs]), (0, Xs.jsx)(Ps.b, {
        showing: qs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map;

    function Os(ss) {
      let Ms = Bs.get(ss);
      return Ms || (Ms = new vs.c, Bs.set(ss, Ms)), Ms
    }

    function is(ss) {
      let {
        placement: Ms = "bottom"
      } = ss;
      const qs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => Os(Ms).claim(qs.current)), [Ms]), (0, Xs.jsx)("div", {
        ref: qs,
        id: `clientGameHud-${Ms}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ds(ss) {
      return (0, vs.e)(Os(ss))
    }

    function ts(ss) {
      let {
        children: Ms,
        placement: qs = "bottom"
      } = ss;
      const Ps = Ds(qs);
      return Ps ? (0, zs.createPortal)(Ms, Ps) : null
    }
    const Gs = new vs.c;

    function Zs() {
      const ss = (0, vs.e)(Gs);
      return (0, Xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, Xs.jsx)(is, {
          placement: "topCentre"
        })
      })
    }
  },
  36418: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    var Ps = qs(5879),
      as = qs(5881);

    function Ys(ss) {
      let {
        children: Ms,
        showing: qs,
        globallyUniqueKey: Ys,
        alwaysMountChildren: bs = !1,
        doGameplayStartStopOnShow: gs = !0,
        keepsMovement: vs = !1
      } = ss;
      return (0, as.c)(!0, qs, Ys, vs), (0, Ps.d)(gs, qs), qs || bs ? Ms : null
    }
  },
  10662: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ys,
      e: () => as
    });
    let Ps = null;
    const as = function(ss) {
        const Ms = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ps = Ms, () => {
          Ps === Ms && (Ps = null)
        }
      },
      Ys = () => {
        var ss;
        return null !== (ss = Ps) && void 0 !== ss && ss.canCycle() ? Ps.cycle : null
      }
  },
  42714: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      default: () => qM
    });
    const Ps = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var as = qs(60),
      Ys = qs(41070),
      bs = qs(450);
    const gs = ["Basic", "Rare", "Super"];

    function vs(ss, Ms) {
      return `${"Basic"===Ms?"":`${Ms} `}${"Simple"===ss?"":`${ss} `}Lucky Block`
    }
    const Fs = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ss => gs.map((Ms => [vs(ss, Ms), {
      category: ss,
      rarity: Ms
    }])))));
    Fs.keys();

    function zs(ss) {
      return Fs.get(ss)
    }
    const Xs = "Obsidian",
      ds = ["Cobweb"],
      os = [...["Red", "Blue", "Green", "Yellow"].map((ss => `${(0,bs.Y)(ss)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Xs, ...ds];

    function Bs(ss) {
      return os.includes(ss)
    }
    var Os = qs(766);

    function is(ss, Ms) {
      const qs = zs(ss);
      if (qs) {
        const ss = zs(Ms);
        if (!ss) return;
        const Ps = gs.length - 1 - gs.indexOf(ss.rarity);
        return (ss.category === qs.category ? 0 : 1) * gs.length + Ps
      }
      if (!Bs(ss)) return;
      if (Ms === ss) return 0;
      const Ps = ss => Bs(ss) && !ds.includes(ss) && ss !== Xs;
      return Ps(ss) && Ps(Ms) ? 1 : void 0
    }
    const Ds = [...Array.from({
      length: Os.m - Os.k
    }, ((ss, Ms) => Os.k + Ms)), ...Array.from({
      length: Os.k
    }, ((ss, Ms) => Ms))];
    class ts {
      constructor(ss) {
        this.inventory = ss, this.pending = new Map
      }
      onPlace(ss) {
        var Ms;
        const qs = this.inventory.selectedSlot(),
          Ps = this.inventory.itemAt(qs);
        (null === Ps || void 0 === Ps ? void 0 : Ps.name) === ss && (null !== (Ms = Ps.amount) && void 0 !== Ms ? Ms : 1) <= 1 && Gs(ss) && this.pending.set(qs, ss)
      }
      onDrop(ss, Ms) {
        Ms < Os.k && null === this.inventory.itemAt(Ms) && Gs(ss) && this.refill(Ms, ss)
      }
      iX() {
        const ss = [...this.pending];
        this.pending.clear();
        for (const [Ms, qs] of ss) null === this.inventory.itemAt(Ms) && this.refill(Ms, qs)
      }
      refill(ss, Ms) {
        const qs = function(ss, Ms, qs, Ps) {
          let as, Ys = 1 / 0;
          for (const bs of Ds) {
            if (bs === Ms) continue;
            const gs = Ps(bs);
            if (!gs || bs < Os.k && Ms !== qs) continue;
            const vs = is(ss, gs.name);
            void 0 !== vs && vs < Ys && (as = bs, Ys = vs)
          }
          return as
        }(Ms, ss, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== qs && this.inventory.swap(ss, qs)
      }
    }

    function Gs(ss) {
      return !!zs(ss) || Bs(ss)
    }
    var Zs = qs(3841),
      Us = qs(74),
      Qs = qs(1345),
      Ws = qs.n(Qs);
    const Es = "Lucky Clover",
      cs = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Ss(ss) {
      return cs[ss][0]
    }

    function ps(ss) {
      return gs.filter((Ms => ss >= Ss(Ms)))
    }
    var Hs = qs(436),
      Ks = qs(3819),
      ns = qs(25),
      Is = qs(4107),
      ks = qs(2500),
      xs = qs(39585),
      Ls = qs(1713);
    var Ts = qs(4925),
      ls = qs(1552);
    const As = {
      Basic: bs.G.whiteUiText,
      Rare: bs.G.goldUiText,
      Super: bs.G.cyanUiText
    };
    let fs = 1;

    function Rs() {
      const ss = (0, Ks.i)("currencyAmounts"),
        Ms = null === ss || void 0 === ss ? void 0 : ss.Clovers;
      return !Ms || Ms.hidden ? null : (0, ls.jsx)(xs.g, {
        children: (0, ls.jsx)(ys, {
          amount: Ms.amount
        })
      })
    }

    function ys(ss) {
      var Ms, qs, Ps;
      let {
        amount: Ys
      } = ss;
      const {
        openEverythingMenuName: vs
      } = (0, ns.p)(["openEverythingMenuName"]), Fs = (0, Is.c)(), [zs, Xs] = (0, as.useState)(Ys), [ds, os] = (0, as.useState)(null), [Bs, Os] = (0, as.useState)(0), [is, Ds] = (0, as.useState)([]), ts = (0, as.useRef)(Ys), Gs = (0, as.useRef)(!1), Zs = (0, as.useRef)(null), Qs = vs === Hs.q.SHOP;
      (0, as.useEffect)((() => {
        const ss = ts.current;
        if (ts.current = Ys, Ys <= ss || Qs) return void Xs(Ys);
        const Ms = Fs || is.length > 0 || (0, Ts.d)() ? 0 : (qs = Ys - ss, Ps = !Gs.current, qs <= 0 || !Ps && qs < 40 ? 0 : Math.min(4, Math.ceil(qs / 30)));
        var qs, Ps;
        if (Gs.current = !0, ps(Ys).length > ps(ss).length && Os(fs++), Ms > 0) {
          const ss = [];
          for (let qs = 0; qs < Ms; qs++) ss.push({
            id: fs++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * qs
          });
          Ds((Ms => [...Ms, ...ss]))
        }
        const as = Ms > 0 ? 600 : 0;
        os({
          id: fs++,
          delayMs: as
        });
        const gs = performance.now() + as;
        let vs = 0;
        const zs = Ms => {
          const qs = bs.e.clamp((Ms - gs) / 600, 0, 1);
          Xs(Math.round(ss + (Ys - ss) * qs)), qs < 1 && (vs = requestAnimationFrame(zs))
        };
        return vs = requestAnimationFrame(zs), () => {
          cancelAnimationFrame(vs)
        }
      }), [Ys, Qs]);
      const cs = function(ss) {
          var Ms;
          const qs = null !== (Ms = gs.find((Ms => ss < Ss(Ms)))) && void 0 !== Ms ? Ms : "Super";
          return {
            rarity: qs,
            progress: bs.e.clamp(ss / Ss(qs), 0, 1)
          }
        }(zs),
        Ks = ps(zs).at(-1);
      return (0, ls.jsxs)(ls.Fragment, {
        children: [(0, ls.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, ls.jsxs)("div", {
            className: Ws()("LuckyCloverWallet", {
              Capped: Ks && "Basic" !== Ks
            }),
            style: Ks && {
              "--luckyTierColour": As[Ks]
            },
            children: [(0, ls.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${cs.progress})`
              }
            }), Bs > 0 && (0, ls.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Ms=null===ds||void 0===ds?void 0:ds.delayMs)&&void 0!==Ms?Ms:0}ms`
              }
            }, Bs), (0, ls.jsx)("div", {
              ref: Zs,
              className: Ws()("LuckyCloverWalletIcon", ds && "Bounce"),
              style: {
                animationDelay: `${null!==(Ps=null===ds||void 0===ds?void 0:ds.delayMs)&&void 0!==Ps?Ps:0}ms`
              },
              children: (0, ls.jsx)(ks.b, {
                itemName: Es,
                amount: 0
              })
            }, null !== (qs = null === ds || void 0 === ds ? void 0 : ds.id) && void 0 !== qs ? qs : 0), (0, ls.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: zs
            }), Ks && (0, ls.jsx)(Ls.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Us.createPortal)(is.map((ss => (0, ls.jsx)(Cs, {
          flyer: ss,
          target: Zs,
          onDone: () => {
            Ds((Ms => Ms.filter((Ms => Ms.id !== ss.id))))
          }
        }, ss.id))), document.body)]
      })
    }

    function Cs(ss) {
      let {
        flyer: Ms,
        target: qs,
        onDone: Ps
      } = ss;
      const Ys = (0, as.useRef)(null);
      return (0, as.useEffect)((() => {
        var ss;
        const as = null === (ss = qs.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (!Ys.current || !as) return void Ps();
        const {
          x: bs,
          y: gs
        } = Ms, vs = bs + 140 * (Math.random() - .5), Fs = gs - 30 - 40 * Math.random(), zs = Ys.current.animate([{
          transform: `translate(${bs}px, ${gs}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${vs}px, ${Fs}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${as.left}px, ${as.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Ms.delayMs,
          fill: "backwards"
        });
        return zs.onfinish = Ps, () => {
          zs.cancel()
        }
      }), []), (0, ls.jsx)("div", {
        ref: Ys,
        className: "LuckyCloverFlying",
        children: (0, ls.jsx)(ks.b, {
          itemName: Es,
          amount: 0
        })
      })
    }
    var es = qs(28);
    const hs = "luckyGearUpgradeView",
      Ns = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function us(ss) {
      var Ms;
      return null !== (Ms = Ns[ss.split(" ")[0]]) && void 0 !== Ms ? Ms : "#e07bff"
    }
    class Vs {
      constructor(ss, Ms) {
        this.selectedSlot = ss, this.itemAt = Ms, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      BX(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [qs, Ps, as] of ss) this.rings.push({
          id: this.nextId++,
          slot: qs,
          colour: us(as),
          until: Ms + 1200
        }), qs !== this.selectedSlot() && this.unseen.set(qs, {
          from: Ps,
          to: as
        });
        this.ez()
      }
      iX() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Ms = this.rings.filter((Ms => Ms.until > ss));
        let qs = Ms.length !== this.rings.length;
        this.rings = Ms;
        for (const [Ps, {
            from: as,
            to: Ys
          }] of this.unseen) {
          const ss = this.itemAt(Ps);
          (Ps === this.selectedSlot() || ss !== Ys && ss !== as) && (this.unseen.delete(Ps), qs = !0)
        }
        qs && this.ez()
      }
      ez() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, es.l.ez(hs, this.view)
      }
    }
    var ws = qs(1777),
      rs = qs(42670);

    function ms(ss) {
      let {
        ring: Ms
      } = ss;
      const [qs, Ps] = (0, as.useState)(null);
      return (0, as.useLayoutEffect)((() => {
        var ss, qs;
        Ps(null !== (ss = null === (qs = (0, rs.e)(Ms.slot)) || void 0 === qs ? void 0 : qs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
      }), [Ms]), qs ? (0, ls.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: qs.left,
          top: qs.top,
          width: qs.width,
          height: qs.height,
          "--ringColour": Ms.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function sM(ss) {
      let {
        slot: Ms
      } = ss;
      const [qs, Ps] = (0, as.useState)(null);
      return (0, as.useLayoutEffect)((() => {
        const ss = new MutationObserver((() => {
          as()
        }));
        let qs = null;
        const as = () => {
          var as, Ys;
          const bs = null !== (as = null !== (Ys = document.querySelector(".BottomMiddleElements")) && void 0 !== Ys ? Ys : document.querySelector(".InGameUi")) && void 0 !== as ? as : document.body;
          bs !== qs && (ss.disconnect(), ss.observe(bs, {
            childList: !0,
            subtree: !0
          }), qs = bs), Ps((0, rs.e)(Ms))
        };
        return as(), () => {
          ss.disconnect()
        }
      }), [Ms]), qs ? (0, Us.createPortal)((0, ls.jsx)("div", {
        className: "LuckyGearUnseen"
      }), qs) : null
    }

    function MM(ss) {
      let {
        controller: Ms
      } = ss;
      const qs = (0, ws.i)(hs, Ms.getView());
      return (0, ls.jsxs)(ls.Fragment, {
        children: [qs.rings.map((ss => (0, ls.jsx)(ms, {
          ring: ss
        }, ss.id))), qs.unseenSlots.map((ss => (0, ls.jsx)(sM, {
          slot: ss
        }, ss)))]
      })
    }
    const qM = function(ss, Ms, qs, bs) {
      let gs, {
          localPlayerId: vs
        } = bs,
        Fs = null;
      const zs = new ts({
          itemAt: ss => gs.getItemSlot(vs, ss),
          selectedSlot: () => gs.getSelectedInventorySlotI(vs),
          swap: (ss, Ms) => {
            gs.swapInventorySlots(ss, Ms)
          }
        }),
        Xs = new Vs((() => gs.getSelectedInventorySlotI(vs)), (ss => {
          var Ms;
          return null === (Ms = gs.getItemSlot(vs, ss)) || void 0 === Ms ? void 0 : Ms.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Ys.d)()
        },
        onCreate: ss => {
          gs = ss, Fs = (0, Zs.L)((0, as.createElement)(as.Fragment, null, (0, as.createElement)(Rs), (0, as.createElement)(MM, {
            controller: Xs
          })))
        },
        onClose: () => {
          var ss;
          null === (ss = Fs) || void 0 === ss || ss()
        },
        iX: () => {
          zs.iX(), Xs.iX()
        },
        onReceivedMessageFromServer: (ss, Ms) => {
          "luckyGearUpgrade" === ss && Xs.BX(Ms)
        },
        onPlayerChangeBlock: (ss, Ms, qs, Ps, as, Ys) => {
          "Air" !== Ys && zs.onPlace(Ys)
        },
        onPlayerDropItem: (ss, Ms, qs, Ps) => {
          zs.onDrop(Ms, Ps)
        },
        onPlayerAltAction: (ss, Ms, qs, as, Ys, bs) => {
          if (!bs || "Mesh" !== gs.getEntityType(bs)) return;
          const vs = gs.getEntityName(bs),
            Fs = Object.values(Ps).find((ss => ss.name === vs));
          Fs && gs.openShop(ss, !1, Fs.shopTab)
        }
      }
    }
  },
  41070: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => gs
    });
    var Ps = qs(450),
      as = qs(39919),
      Ys = qs(5825);
    const bs = ["Leaf Bed", "_Leaf Bed Head", ...Ps.ed.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function gs() {
      let ss;
      return {
        onCreate(Ms) {
          ss = Ms
        },
        altVetoBlocks: bs,
        onPlayerAttemptAltAction(Ms, qs, Ps, bs, gs, vs) {
          var Fs;
          if ((0, as.c)(ss.getMetaInfo(gs).rootName) && !ss.isEntityInteractable(vs) && (0, Ys.h)(null === (Fs = ss.DYs(Ms)) || void 0 === Fs ? void 0 : Fs.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42670: (ss, Ms, qs) => {
    function Ps(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    qs.d(Ms, {
      e: () => Ps
    })
  },
  39587: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as,
      e: () => Ys
    });
    var Ps = qs(60);
    class as {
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

    function Ys(ss) {
      const [Ms, qs] = (0, Ps.useState)((() => ss.get()));
      return (0, Ps.useEffect)((() => (qs(ss.get()), ss.subscribe((() => {
        qs(ss.get())
      })))), [ss]), Ms
    }
  },
  39919: (ss, Ms, qs) => {
    function Ps(ss) {
      return ss.includes("Leaf Bed")
    }

    function as(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ps(ss)
    }

    function Ys(ss) {
      return ss.includes(" Strongbed")
    }

    function bs(ss) {
      return Ps(ss) || as(ss) || Ys(ss)
    }
    qs.d(Ms, {
      c: () => bs,
      e: () => Ps,
      g: () => Ys,
      k: () => as
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);