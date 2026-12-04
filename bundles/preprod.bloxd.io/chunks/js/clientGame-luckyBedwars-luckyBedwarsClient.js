export const id = 24;
export const ids = [24];
export const modules = {
  39810: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Fs,
      h: () => is,
      j: () => Ks,
      m: () => Ns
    });
    var fs = xs(36659),
      Bs = xs(3872),
      Gs = xs(3875),
      Ys = xs(10785),
      Xs = xs(1765),
      rs = xs(66),
      Es = xs(88),
      qs = xs(1518);

    function Ns() {
      var ss;
      return (0, Xs.f)(Bs.i, (0, Bs.A)()), (0, qs.jsx)(qs.Fragment, {
        children: null === (ss = (0, Bs.A)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function Ks(ss) {
      var ds;
      let {
        show: xs
      } = ss;
      (0, Xs.f)(Bs.i, (0, Bs.A)());
      const Es = null === (ds = (0, Bs.A)()) || void 0 === ds ? void 0 : ds.menu;
      return (0, rs.useEffect)((() => {
        var ss;
        xs || (null === Es || void 0 === Es || null === (ss = Es.onClose) || void 0 === ss || ss.call(Es), (0, Gs.r)())
      }), [xs, Es]), (0, rs.useEffect)((() => xs ? (0, Ys.i)(Gs.A, Gs.f) : void 0), [xs]), (0, qs.jsx)(fs.e, {
        showing: xs,
        globallyUniqueKey: "clientGameMenu",
        children: null === Es || void 0 === Es ? void 0 : Es.content
      })
    }
    const ws = new Map,
      Ls = new Set;

    function Vs(ss, ds) {
      ds ? ws.set(ss, ds) : ws.delete(ss);
      for (const xs of Ls) xs()
    }

    function Fs(ss) {
      let {
        placement: ds = "bottom"
      } = ss;
      const xs = (0, rs.useRef)(null);
      return (0, rs.useLayoutEffect)((() => {
        const ss = xs.current;
        return Vs(ds, ss), () => {
          ws.get(ds) === ss && Vs(ds, null)
        }
      }), [ds]), (0, qs.jsx)("div", {
        ref: xs,
        id: `clientGameHud-${ds}`,
        style: {
          display: "contents"
        }
      })
    }

    function is(ss) {
      let {
        children: ds,
        placement: xs = "bottom"
      } = ss;
      const [fs, Bs] = (0, rs.useState)((() => {
        var ss;
        return null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null
      }));
      return (0, rs.useEffect)((() => {
        const ss = () => {
          var ss;
          Bs(null !== (ss = ws.get(xs)) && void 0 !== ss ? ss : null)
        };
        return Ls.add(ss), ss(), () => {
          Ls.delete(ss)
        }
      }), [xs]), fs ? (0, Es.createPortal)(ds, fs) : null
    }
  },
  36659: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs
    });
    var fs = xs(5946),
      Bs = xs(5948);

    function Gs(ss) {
      let {
        children: ds,
        showing: xs,
        globallyUniqueKey: Gs,
        alwaysMountChildren: Ys = !1,
        doGameplayStartStopOnShow: Xs = !0,
        keepsMovement: rs = !1
      } = ss;
      return (0, Bs.c)(!0, xs, Gs, rs), (0, fs.d)(Xs, xs), xs || Ys ? ds : null
    }
  },
  10785: (ss, ds, xs) => {
    xs.d(ds, {
      e: () => Gs,
      i: () => Bs
    });
    let fs = null;
    const Bs = function(ss) {
        const ds = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return fs = ds, () => {
          fs === ds && (fs = null)
        }
      },
      Gs = () => {
        var ss;
        return null !== (ss = fs) && void 0 !== ss && ss.canCycle() ? fs.cycle : null
      }
  },
  42934: (ss, ds, xs) => {
    xs.r(ds), xs.d(ds, {
      default: () => dj
    });
    const fs = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Bs = xs(66),
      Gs = xs(41280),
      Ys = xs(456);
    const Xs = ["Basic", "Rare", "Super"];

    function rs(ss, ds) {
      return `${"Basic"===ds?"":`${ds} `}${"Simple"===ss?"":`${ss} `}Lucky Block`
    }
    const Es = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ss => Xs.map((ds => [rs(ss, ds), {
      category: ss,
      rarity: ds
    }])))));
    Es.keys();

    function qs(ss) {
      return Es.get(ss)
    }
    const Ns = "Obsidian",
      Ks = ["Cobweb"],
      ws = [...["Red", "Blue", "Green", "Yellow"].map((ss => `${(0,Ys.eb)(ss)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Ns, ...Ks];

    function Ls(ss) {
      return ws.includes(ss)
    }
    var Vs = xs(744);

    function Fs(ss, ds) {
      const xs = qs(ss);
      if (xs) {
        const ss = qs(ds);
        if (!ss) return;
        const fs = Xs.length - 1 - Xs.indexOf(ss.rarity);
        return (ss.category === xs.category ? 0 : 1) * Xs.length + fs
      }
      if (!Ls(ss)) return;
      if (ds === ss) return 0;
      const fs = ss => Ls(ss) && !Ks.includes(ss) && ss !== Ns;
      return fs(ss) && fs(ds) ? 1 : void 0
    }
    const is = [...Array.from({
      length: Vs.q - Vs.o
    }, ((ss, ds) => Vs.o + ds)), ...Array.from({
      length: Vs.o
    }, ((ss, ds) => ds))];
    class Os {
      constructor(ss) {
        this.inventory = ss, this.pending = new Map
      }
      onPlace(ss) {
        var ds;
        const xs = this.inventory.selectedSlot(),
          fs = this.inventory.itemAt(xs);
        (null === fs || void 0 === fs ? void 0 : fs.name) === ss && (null !== (ds = fs.amount) && void 0 !== ds ? ds : 1) <= 1 && ps(ss) && this.pending.set(xs, ss)
      }
      onDrop(ss, ds) {
        ds < Vs.o && null === this.inventory.itemAt(ds) && ps(ss) && this.refill(ds, ss)
      }
      zE() {
        const ss = [...this.pending];
        this.pending.clear();
        for (const [ds, xs] of ss) null === this.inventory.itemAt(ds) && this.refill(ds, xs)
      }
      refill(ss, ds) {
        const xs = function(ss, ds, xs, fs) {
          let Bs, Gs = 1 / 0;
          for (const Ys of is) {
            if (Ys === ds) continue;
            const Xs = fs(Ys);
            if (!Xs || Ys < Vs.o && ds !== xs) continue;
            const rs = Fs(ss, Xs.name);
            void 0 !== rs && rs < Gs && (Bs = Ys, Gs = rs)
          }
          return Bs
        }(ds, ss, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== xs && this.inventory.swap(ss, xs)
      }
    }

    function ps(ss) {
      return !!qs(ss) || Ls(ss)
    }
    var us = xs(3872),
      gs = xs(88),
      es = xs(1311),
      Rs = xs.n(es);
    const Ss = "Lucky Clover",
      bs = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Ws(ss) {
      return bs[ss][0]
    }

    function cs(ss) {
      return Xs.filter((ds => ss >= Ws(ds)))
    }
    var Hs = xs(447),
      vs = xs(3847),
      Us = xs(16),
      Ts = xs(4126),
      ys = xs(2492),
      Zs = xs(39810),
      Cs = xs(1676);
    var As = xs(4989),
      zs = xs(1518);
    const as = {
      Basic: Ys.M.whiteUiText,
      Rare: Ys.M.goldUiText,
      Super: Ys.M.cyanUiText
    };
    let ls = 1;

    function os() {
      const ss = (0, vs.g)("currencyAmounts"),
        ds = null === ss || void 0 === ss ? void 0 : ss.Clovers;
      return !ds || ds.hidden ? null : (0, zs.jsx)(Zs.h, {
        children: (0, zs.jsx)(ms, {
          amount: ds.amount
        })
      })
    }

    function ms(ss) {
      var ds, xs, fs;
      let {
        amount: Gs
      } = ss;
      const {
        openEverythingMenuName: rs
      } = (0, Us.o)(["openEverythingMenuName"]), Es = (0, Ts.b)(), [qs, Ns] = (0, Bs.useState)(Gs), [Ks, ws] = (0, Bs.useState)(null), [Ls, Vs] = (0, Bs.useState)(0), [Fs, is] = (0, Bs.useState)([]), Os = (0, Bs.useRef)(Gs), ps = (0, Bs.useRef)(!1), us = (0, Bs.useRef)(null), es = rs === Hs.u.SHOP;
      (0, Bs.useEffect)((() => {
        const ss = Os.current;
        if (Os.current = Gs, Gs <= ss || es) return void Ns(Gs);
        const ds = Es || Fs.length > 0 || (0, As.c)() ? 0 : (xs = Gs - ss, fs = !ps.current, xs <= 0 || !fs && xs < 40 ? 0 : Math.min(4, Math.ceil(xs / 30)));
        var xs, fs;
        if (ps.current = !0, cs(Gs).length > cs(ss).length && Vs(ls++), ds > 0) {
          const ss = [];
          for (let xs = 0; xs < ds; xs++) ss.push({
            id: ls++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * xs
          });
          is((ds => [...ds, ...ss]))
        }
        const Bs = ds > 0 ? 600 : 0;
        ws({
          id: ls++,
          delayMs: Bs
        });
        const Xs = performance.now() + Bs;
        let rs = 0;
        const qs = ds => {
          const xs = Ys.e.clamp((ds - Xs) / 600, 0, 1);
          Ns(Math.round(ss + (Gs - ss) * xs)), xs < 1 && (rs = requestAnimationFrame(qs))
        };
        return rs = requestAnimationFrame(qs), () => {
          cancelAnimationFrame(rs)
        }
      }), [Gs, es]);
      const bs = function(ss) {
          var ds;
          const xs = null !== (ds = Xs.find((ds => ss < Ws(ds)))) && void 0 !== ds ? ds : "Super";
          return {
            rarity: xs,
            progress: Ys.e.clamp(ss / Ws(xs), 0, 1)
          }
        }(qs),
        vs = cs(qs).at(-1);
      return (0, zs.jsxs)(zs.Fragment, {
        children: [(0, zs.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, zs.jsxs)("div", {
            className: Rs()("LuckyCloverWallet", {
              Capped: vs && "Basic" !== vs
            }),
            style: vs && {
              "--luckyTierColour": as[vs]
            },
            children: [(0, zs.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${bs.progress})`
              }
            }), Ls > 0 && (0, zs.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(ds=null===Ks||void 0===Ks?void 0:Ks.delayMs)&&void 0!==ds?ds:0}ms`
              }
            }, Ls), (0, zs.jsx)("div", {
              ref: us,
              className: Rs()("LuckyCloverWalletIcon", Ks && "Bounce"),
              style: {
                animationDelay: `${null!==(fs=null===Ks||void 0===Ks?void 0:Ks.delayMs)&&void 0!==fs?fs:0}ms`
              },
              children: (0, zs.jsx)(ys.d, {
                itemName: Ss,
                amount: 0
              })
            }, null !== (xs = null === Ks || void 0 === Ks ? void 0 : Ks.id) && void 0 !== xs ? xs : 0), (0, zs.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: qs
            }), vs && (0, zs.jsx)(Cs.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, gs.createPortal)(Fs.map((ss => (0, zs.jsx)(Is, {
          flyer: ss,
          target: us,
          onDone: () => {
            is((ds => ds.filter((ds => ds.id !== ss.id))))
          }
        }, ss.id))), document.body)]
      })
    }

    function Is(ss) {
      let {
        flyer: ds,
        target: xs,
        onDone: fs
      } = ss;
      const Gs = (0, Bs.useRef)(null);
      return (0, Bs.useEffect)((() => {
        var ss;
        const Bs = null === (ss = xs.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (!Gs.current || !Bs) return void fs();
        const {
          x: Ys,
          y: Xs
        } = ds, rs = Ys + 140 * (Math.random() - .5), Es = Xs - 30 - 40 * Math.random(), qs = Gs.current.animate([{
          transform: `translate(${Ys}px, ${Xs}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${rs}px, ${Es}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Bs.left}px, ${Bs.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: ds.delayMs,
          fill: "backwards"
        });
        return qs.onfinish = fs, () => {
          qs.cancel()
        }
      }), []), (0, zs.jsx)("div", {
        ref: Gs,
        className: "LuckyCloverFlying",
        children: (0, zs.jsx)(ys.d, {
          itemName: Ss,
          amount: 0
        })
      })
    }
    var Qs = xs(19);
    const ks = "luckyGearUpgradeView",
      Ps = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function ns(ss) {
      var ds;
      return null !== (ds = Ps[ss.split(" ")[0]]) && void 0 !== ds ? ds : "#e07bff"
    }
    class Ms {
      constructor(ss, ds) {
        this.selectedSlot = ss, this.itemAt = ds, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      ZE(ss) {
        let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [xs, fs, Bs] of ss) this.rings.push({
          id: this.nextId++,
          slot: xs,
          colour: ns(Bs),
          until: ds + 1200
        }), xs !== this.selectedSlot() && this.unseen.set(xs, {
          from: fs,
          to: Bs
        });
        this.EE()
      }
      zE() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const ds = this.rings.filter((ds => ds.until > ss));
        let xs = ds.length !== this.rings.length;
        this.rings = ds;
        for (const [fs, {
            from: Bs,
            to: Gs
          }] of this.unseen) {
          const ss = this.itemAt(fs);
          (fs === this.selectedSlot() || ss !== Gs && ss !== Bs) && (this.unseen.delete(fs), xs = !0)
        }
        xs && this.EE()
      }
      EE() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Qs.k.EE(ks, this.view)
      }
    }
    var ts = xs(1765),
      hs = xs(42893);

    function Ds(ss) {
      let {
        ring: ds
      } = ss;
      const [xs, fs] = (0, Bs.useState)(null);
      return (0, Bs.useLayoutEffect)((() => {
        var ss, xs;
        fs(null !== (ss = null === (xs = (0, hs.c)(ds.slot)) || void 0 === xs ? void 0 : xs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
      }), [ds]), xs ? (0, zs.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: xs.left,
          top: xs.top,
          width: xs.width,
          height: xs.height,
          "--ringColour": ds.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function sj(ss) {
      let {
        slot: ds
      } = ss;
      const [xs, fs] = (0, Bs.useState)(null);
      return (0, Bs.useLayoutEffect)((() => {
        const ss = new MutationObserver((() => {
          Bs()
        }));
        let xs = null;
        const Bs = () => {
          var Bs, Gs;
          const Ys = null !== (Bs = null !== (Gs = document.querySelector(".BottomMiddleElements")) && void 0 !== Gs ? Gs : document.querySelector(".InGameUi")) && void 0 !== Bs ? Bs : document.body;
          Ys !== xs && (ss.disconnect(), ss.observe(Ys, {
            childList: !0,
            subtree: !0
          }), xs = Ys), fs((0, hs.c)(ds))
        };
        return Bs(), () => {
          ss.disconnect()
        }
      }), [ds]), xs ? (0, gs.createPortal)((0, zs.jsx)("div", {
        className: "LuckyGearUnseen"
      }), xs) : null
    }

    function jj(ss) {
      let {
        controller: ds
      } = ss;
      const xs = (0, ts.f)(ks, ds.getView());
      return (0, zs.jsxs)(zs.Fragment, {
        children: [xs.rings.map((ss => (0, zs.jsx)(Ds, {
          ring: ss
        }, ss.id))), xs.unseenSlots.map((ss => (0, zs.jsx)(sj, {
          slot: ss
        }, ss)))]
      })
    }
    const dj = function(ss, ds, xs, Ys) {
      let Xs, {
          localPlayerId: rs
        } = Ys,
        Es = null;
      const qs = new Os({
          itemAt: ss => Xs.getItemSlot(rs, ss),
          selectedSlot: () => Xs.getSelectedInventorySlotI(rs),
          swap: (ss, ds) => {
            Xs.swapInventorySlots(ss, ds)
          }
        }),
        Ns = new Ms((() => Xs.getSelectedInventorySlotI(rs)), (ss => {
          var ds;
          return null === (ds = Xs.getItemSlot(rs, ss)) || void 0 === ds ? void 0 : ds.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Gs.d)()
        },
        onCreate: ss => {
          Xs = ss, Es = (0, us.P)((0, Bs.createElement)(Bs.Fragment, null, (0, Bs.createElement)(os), (0, Bs.createElement)(jj, {
            controller: Ns
          })))
        },
        onClose: () => {
          var ss;
          null === (ss = Es) || void 0 === ss || ss()
        },
        zE: () => {
          qs.zE(), Ns.zE()
        },
        onReceivedMessageFromServer: (ss, ds) => {
          "luckyGearUpgrade" === ss && Ns.ZE(ds)
        },
        onPlayerChangeBlock: (ss, ds, xs, fs, Bs, Gs) => {
          "Air" !== Gs && qs.onPlace(Gs)
        },
        onPlayerDropItem: (ss, ds, xs, fs) => {
          qs.onDrop(ds, fs)
        },
        onPlayerAltAction: (ss, ds, xs, Bs, Gs, Ys) => {
          if (!Ys || "Mesh" !== Xs.getEntityType(Ys)) return;
          const rs = Xs.getEntityName(Ys),
            Es = Object.values(fs).find((ss => ss.name === rs));
          Es && Xs.openShop(ss, !1, Es.shopTab)
        }
      }
    }
  },
  41280: (ss, ds, xs) => {
    xs.d(ds, {
      d: () => Xs
    });
    var fs = xs(456),
      Bs = xs(40110),
      Gs = xs(5881);
    const Ys = ["Leaf Bed", "_Leaf Bed Head", ...fs.ld.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function Xs() {
      let ss;
      return {
        onCreate(ds) {
          ss = ds
        },
        altVetoBlocks: Ys,
        onPlayerAttemptAltAction(ds, xs, fs, Ys, Xs, rs) {
          var Es;
          if ((0, Bs.c)(ss.getMetaInfo(Xs).rootName) && !ss.isEntityInteractable(rs) && (0, Gs.c)(null === (Es = ss.dBs(ds)) || void 0 === Es ? void 0 : Es.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42893: (ss, ds, xs) => {
    function fs(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    xs.d(ds, {
      c: () => fs
    })
  },
  40110: (ss, ds, xs) => {
    function fs(ss) {
      return ss.includes("Leaf Bed")
    }

    function Bs(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !fs(ss)
    }

    function Gs(ss) {
      return ss.includes(" Strongbed")
    }

    function Ys(ss) {
      return fs(ss) || Bs(ss) || Gs(ss)
    }
    xs.d(ds, {
      c: () => Ys,
      e: () => fs,
      h: () => Gs,
      k: () => Bs
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);