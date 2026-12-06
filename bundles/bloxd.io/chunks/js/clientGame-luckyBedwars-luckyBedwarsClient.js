export const id = 24;
export const ids = [24];
export const modules = {
  39694: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Ts,
      d: () => ws,
      g: () => qs,
      k: () => As,
      o: () => Ds,
      s: () => Xs,
      u: () => Ms
    });
    var ks = ts(36505),
      os = ts(3865),
      Es = ts(3873),
      Ps = ts(10901),
      Os = ts(1762),
      zs = ts(39702),
      hs = ts(49),
      ps = ts(66),
      xs = ts(1516);

    function Ds() {
      var ss;
      return (0, Os.g)(os.i, (0, os.E)()), (0, xs.jsx)(xs.Fragment, {
        children: null === (ss = (0, os.E)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function qs(ss) {
      var Cs;
      let {
        show: ts
      } = ss;
      (0, Os.g)(os.i, (0, os.E)());
      const zs = null === (Cs = (0, os.E)()) || void 0 === Cs ? void 0 : Cs.menu;
      return (0, hs.useEffect)((() => {
        var ss;
        ts || (null === zs || void 0 === zs || null === (ss = zs.onClose) || void 0 === ss || ss.call(zs), (0, Es.p)())
      }), [ts, zs]), (0, hs.useEffect)((() => ts ? (0, Ps.g)(Es.B, Es.f) : void 0), [ts]), (0, xs.jsx)(ks.b, {
        showing: ts,
        globallyUniqueKey: "clientGameMenu",
        children: null === zs || void 0 === zs ? void 0 : zs.content
      })
    }
    const fs = new Map;

    function Hs(ss) {
      let Cs = fs.get(ss);
      return Cs || (Cs = new zs.c, fs.set(ss, Cs)), Cs
    }

    function Ts(ss) {
      let {
        placement: Cs = "bottom"
      } = ss;
      const ts = (0, hs.useRef)(null);
      return (0, hs.useLayoutEffect)((() => Hs(Cs).claim(ts.current)), [Cs]), (0, xs.jsx)("div", {
        ref: ts,
        id: `clientGameHud-${Cs}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ms(ss) {
      return (0, zs.d)(Hs(ss))
    }

    function ws(ss) {
      let {
        children: Cs,
        placement: ts = "bottom"
      } = ss;
      const ks = Ms(ts);
      return ks ? (0, ps.createPortal)(Cs, ks) : null
    }
    const Xs = new zs.c;

    function As() {
      const ss = (0, zs.d)(Xs);
      return (0, xs.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ss ? void 0 : {
          "--top-hud-floor": `${ss}px`
        },
        children: (0, xs.jsx)(Ts, {
          placement: "topCentre"
        })
      })
    }
  },
  36505: (ss, Cs, ts) => {
    ts.d(Cs, {
      b: () => Es
    });
    var ks = ts(5974),
      os = ts(5982);

    function Es(ss) {
      let {
        children: Cs,
        showing: ts,
        globallyUniqueKey: Es,
        alwaysMountChildren: Ps = !1,
        doGameplayStartStopOnShow: Os = !0,
        keepsMovement: zs = !1
      } = ss;
      return (0, os.e)(!0, ts, Es, zs), (0, ks.b)(Os, ts), ts || Ps ? Cs : null
    }
  },
  10901: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Es,
      g: () => os
    });
    let ks = null;
    const os = function(ss) {
        const Cs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return ks = Cs, () => {
          ks === Cs && (ks = null)
        }
      },
      Es = () => {
        var ss;
        return null !== (ss = ks) && void 0 !== ss && ss.canCycle() ? ks.cycle : null
      }
  },
  42792: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => tC
    });
    const ks = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var os = ts(49),
      Es = ts(41110),
      Ps = ts(404);
    const Os = ["Basic", "Rare", "Super"];

    function zs(ss, Cs) {
      return `${"Basic"===Cs?"":`${Cs} `}${"Simple"===ss?"":`${ss} `}Lucky Block`
    }
    const hs = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ss => Os.map((Cs => [zs(ss, Cs), {
      category: ss,
      rarity: Cs
    }])))));
    hs.keys();

    function ps(ss) {
      return hs.get(ss)
    }
    const xs = "Obsidian",
      Ds = ["Cobweb"],
      qs = [...["Red", "Blue", "Green", "Yellow"].map((ss => `${(0,Ps.ab)(ss)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", xs, ...Ds];

    function fs(ss) {
      return qs.includes(ss)
    }
    var Hs = ts(707);

    function Ts(ss, Cs) {
      const ts = ps(ss);
      if (ts) {
        const ss = ps(Cs);
        if (!ss) return;
        const ks = Os.length - 1 - Os.indexOf(ss.rarity);
        return (ss.category === ts.category ? 0 : 1) * Os.length + ks
      }
      if (!fs(ss)) return;
      if (Cs === ss) return 0;
      const ks = ss => fs(ss) && !Ds.includes(ss) && ss !== xs;
      return ks(ss) && ks(Cs) ? 1 : void 0
    }
    const Ms = [...Array.from({
      length: Hs.m - Hs.k
    }, ((ss, Cs) => Hs.k + Cs)), ...Array.from({
      length: Hs.k
    }, ((ss, Cs) => Cs))];
    class ws {
      constructor(ss) {
        this.inventory = ss, this.pending = new Map
      }
      onPlace(ss) {
        var Cs;
        const ts = this.inventory.selectedSlot(),
          ks = this.inventory.itemAt(ts);
        (null === ks || void 0 === ks ? void 0 : ks.name) === ss && (null !== (Cs = ks.amount) && void 0 !== Cs ? Cs : 1) <= 1 && Xs(ss) && this.pending.set(ts, ss)
      }
      onDrop(ss, Cs) {
        Cs < Hs.k && null === this.inventory.itemAt(Cs) && Xs(ss) && this.refill(Cs, ss)
      }
      kD() {
        const ss = [...this.pending];
        this.pending.clear();
        for (const [Cs, ts] of ss) null === this.inventory.itemAt(Cs) && this.refill(Cs, ts)
      }
      refill(ss, Cs) {
        const ts = function(ss, Cs, ts, ks) {
          let os, Es = 1 / 0;
          for (const Ps of Ms) {
            if (Ps === Cs) continue;
            const Os = ks(Ps);
            if (!Os || Ps < Hs.k && Cs !== ts) continue;
            const zs = Ts(ss, Os.name);
            void 0 !== zs && zs < Es && (os = Ps, Es = zs)
          }
          return os
        }(Cs, ss, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== ts && this.inventory.swap(ss, ts)
      }
    }

    function Xs(ss) {
      return !!ps(ss) || fs(ss)
    }
    var As = ts(3865),
      Ss = ts(66),
      us = ts(1325),
      ns = ts.n(us);
    const vs = "Lucky Clover",
      ls = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Vs(ss) {
      return ls[ss][0]
    }

    function Gs(ss) {
      return Os.filter((Cs => ss >= Vs(Cs)))
    }
    var as = ts(392),
      Fs = ts(3846),
      Bs = ts(12),
      bs = ts(4159),
      cs = ts(2477),
      Ks = ts(39694),
      Rs = ts(1679);
    var Ls = ts(5040),
      gs = ts(1516);
    const Us = {
      Basic: Ps.I.whiteUiText,
      Rare: Ps.I.goldUiText,
      Super: Ps.I.cyanUiText
    };
    let ys = 1;

    function Ws() {
      const ss = (0, Fs.i)("currencyAmounts"),
        Cs = null === ss || void 0 === ss ? void 0 : ss.Clovers;
      return !Cs || Cs.hidden ? null : (0, gs.jsx)(Ks.d, {
        children: (0, gs.jsx)(is, {
          amount: Cs.amount
        })
      })
    }

    function is(ss) {
      var Cs, ts, ks;
      let {
        amount: Es
      } = ss;
      const {
        openEverythingMenuName: zs
      } = (0, Bs.j)(["openEverythingMenuName"]), hs = (0, bs.b)(), [ps, xs] = (0, os.useState)(Es), [Ds, qs] = (0, os.useState)(null), [fs, Hs] = (0, os.useState)(0), [Ts, Ms] = (0, os.useState)([]), ws = (0, os.useRef)(Es), Xs = (0, os.useRef)(!1), As = (0, os.useRef)(null), us = zs === as.l.SHOP;
      (0, os.useEffect)((() => {
        const ss = ws.current;
        if (ws.current = Es, Es <= ss || us) return void xs(Es);
        const Cs = hs || Ts.length > 0 || (0, Ls.b)() ? 0 : (ts = Es - ss, ks = !Xs.current, ts <= 0 || !ks && ts < 40 ? 0 : Math.min(4, Math.ceil(ts / 30)));
        var ts, ks;
        if (Xs.current = !0, Gs(Es).length > Gs(ss).length && Hs(ys++), Cs > 0) {
          const ss = [];
          for (let ts = 0; ts < Cs; ts++) ss.push({
            id: ys++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * ts
          });
          Ms((Cs => [...Cs, ...ss]))
        }
        const os = Cs > 0 ? 600 : 0;
        qs({
          id: ys++,
          delayMs: os
        });
        const Os = performance.now() + os;
        let zs = 0;
        const ps = Cs => {
          const ts = Ps.d.clamp((Cs - Os) / 600, 0, 1);
          xs(Math.round(ss + (Es - ss) * ts)), ts < 1 && (zs = requestAnimationFrame(ps))
        };
        return zs = requestAnimationFrame(ps), () => {
          cancelAnimationFrame(zs)
        }
      }), [Es, us]);
      const ls = function(ss) {
          var Cs;
          const ts = null !== (Cs = Os.find((Cs => ss < Vs(Cs)))) && void 0 !== Cs ? Cs : "Super";
          return {
            rarity: ts,
            progress: Ps.d.clamp(ss / Vs(ts), 0, 1)
          }
        }(ps),
        Fs = Gs(ps).at(-1);
      return (0, gs.jsxs)(gs.Fragment, {
        children: [(0, gs.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, gs.jsxs)("div", {
            className: ns()("LuckyCloverWallet", {
              Capped: Fs && "Basic" !== Fs
            }),
            style: Fs && {
              "--luckyTierColour": Us[Fs]
            },
            children: [(0, gs.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ls.progress})`
              }
            }), fs > 0 && (0, gs.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Cs=null===Ds||void 0===Ds?void 0:Ds.delayMs)&&void 0!==Cs?Cs:0}ms`
              }
            }, fs), (0, gs.jsx)("div", {
              ref: As,
              className: ns()("LuckyCloverWalletIcon", Ds && "Bounce"),
              style: {
                animationDelay: `${null!==(ks=null===Ds||void 0===Ds?void 0:Ds.delayMs)&&void 0!==ks?ks:0}ms`
              },
              children: (0, gs.jsx)(cs.c, {
                itemName: vs,
                amount: 0
              })
            }, null !== (ts = null === Ds || void 0 === Ds ? void 0 : Ds.id) && void 0 !== ts ? ts : 0), (0, gs.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: ps
            }), Fs && (0, gs.jsx)(Rs.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Ss.createPortal)(Ts.map((ss => (0, gs.jsx)(rs, {
          flyer: ss,
          target: As,
          onDone: () => {
            Ms((Cs => Cs.filter((Cs => Cs.id !== ss.id))))
          }
        }, ss.id))), document.body)]
      })
    }

    function rs(ss) {
      let {
        flyer: Cs,
        target: ts,
        onDone: ks
      } = ss;
      const Es = (0, os.useRef)(null);
      return (0, os.useEffect)((() => {
        var ss;
        const os = null === (ss = ts.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (!Es.current || !os) return void ks();
        const {
          x: Ps,
          y: Os
        } = Cs, zs = Ps + 140 * (Math.random() - .5), hs = Os - 30 - 40 * Math.random(), ps = Es.current.animate([{
          transform: `translate(${Ps}px, ${Os}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${zs}px, ${hs}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${os.left}px, ${os.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Cs.delayMs,
          fill: "backwards"
        });
        return ps.onfinish = ks, () => {
          ps.cancel()
        }
      }), []), (0, gs.jsx)("div", {
        ref: Es,
        className: "LuckyCloverFlying",
        children: (0, gs.jsx)(cs.c, {
          itemName: vs,
          amount: 0
        })
      })
    }
    var Zs = ts(14);
    const Qs = "luckyGearUpgradeView",
      Is = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Ys(ss) {
      var Cs;
      return null !== (Cs = Is[ss.split(" ")[0]]) && void 0 !== Cs ? Cs : "#e07bff"
    }
    class ds {
      constructor(ss, Cs) {
        this.selectedSlot = ss, this.itemAt = Cs, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      sD(ss) {
        let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [ts, ks, os] of ss) this.rings.push({
          id: this.nextId++,
          slot: ts,
          colour: Ys(os),
          until: Cs + 1200
        }), ts !== this.selectedSlot() && this.unseen.set(ts, {
          from: ks,
          to: os
        });
        this.vx()
      }
      kD() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Cs = this.rings.filter((Cs => Cs.until > ss));
        let ts = Cs.length !== this.rings.length;
        this.rings = Cs;
        for (const [ks, {
            from: os,
            to: Es
          }] of this.unseen) {
          const ss = this.itemAt(ks);
          (ks === this.selectedSlot() || ss !== Es && ss !== os) && (this.unseen.delete(ks), ts = !0)
        }
        ts && this.vx()
      }
      vx() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Zs.j.vx(Qs, this.view)
      }
    }
    var es = ts(1762),
      Ns = ts(42751);

    function ms(ss) {
      let {
        ring: Cs
      } = ss;
      const [ts, ks] = (0, os.useState)(null);
      return (0, os.useLayoutEffect)((() => {
        var ss, ts;
        ks(null !== (ss = null === (ts = (0, Ns.b)(Cs.slot)) || void 0 === ts ? void 0 : ts.getBoundingClientRect()) && void 0 !== ss ? ss : null)
      }), [Cs]), ts ? (0, gs.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: ts.left,
          top: ts.top,
          width: ts.width,
          height: ts.height,
          "--ringColour": Cs.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function sC(ss) {
      let {
        slot: Cs
      } = ss;
      const [ts, ks] = (0, os.useState)(null);
      return (0, os.useLayoutEffect)((() => {
        const ss = new MutationObserver((() => {
          os()
        }));
        let ts = null;
        const os = () => {
          var os, Es;
          const Ps = null !== (os = null !== (Es = document.querySelector(".BottomMiddleElements")) && void 0 !== Es ? Es : document.querySelector(".InGameUi")) && void 0 !== os ? os : document.body;
          Ps !== ts && (ss.disconnect(), ss.observe(Ps, {
            childList: !0,
            subtree: !0
          }), ts = Ps), ks((0, Ns.b)(Cs))
        };
        return os(), () => {
          ss.disconnect()
        }
      }), [Cs]), ts ? (0, Ss.createPortal)((0, gs.jsx)("div", {
        className: "LuckyGearUnseen"
      }), ts) : null
    }

    function CC(ss) {
      let {
        controller: Cs
      } = ss;
      const ts = (0, es.g)(Qs, Cs.getView());
      return (0, gs.jsxs)(gs.Fragment, {
        children: [ts.rings.map((ss => (0, gs.jsx)(ms, {
          ring: ss
        }, ss.id))), ts.unseenSlots.map((ss => (0, gs.jsx)(sC, {
          slot: ss
        }, ss)))]
      })
    }
    const tC = function(ss, Cs, ts, Ps) {
      let Os, {
          localPlayerId: zs
        } = Ps,
        hs = null;
      const ps = new ws({
          itemAt: ss => Os.getItemSlot(zs, ss),
          selectedSlot: () => Os.getSelectedInventorySlotI(zs),
          swap: (ss, Cs) => {
            Os.swapInventorySlots(ss, Cs)
          }
        }),
        xs = new ds((() => Os.getSelectedInventorySlotI(zs)), (ss => {
          var Cs;
          return null === (Cs = Os.getItemSlot(zs, ss)) || void 0 === Cs ? void 0 : Cs.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Es.d)()
        },
        onCreate: ss => {
          Os = ss, hs = (0, As.S)((0, os.createElement)(os.Fragment, null, (0, os.createElement)(Ws), (0, os.createElement)(CC, {
            controller: xs
          })))
        },
        onClose: () => {
          var ss;
          null === (ss = hs) || void 0 === ss || ss()
        },
        kD: () => {
          ps.kD(), xs.kD()
        },
        onReceivedMessageFromServer: (ss, Cs) => {
          "luckyGearUpgrade" === ss && xs.sD(Cs)
        },
        onPlayerChangeBlock: (ss, Cs, ts, ks, os, Es) => {
          "Air" !== Es && ps.onPlace(Es)
        },
        onPlayerDropItem: (ss, Cs, ts, ks) => {
          ps.onDrop(Cs, ks)
        },
        onPlayerAltAction: (ss, Cs, ts, os, Es, Ps) => {
          if (!Ps || "Mesh" !== Os.getEntityType(Ps)) return;
          const zs = Os.getEntityName(Ps),
            hs = Object.values(ks).find((ss => ss.name === zs));
          hs && Os.openShop(ss, !1, hs.shopTab)
        }
      }
    }
  },
  41110: (ss, Cs, ts) => {
    ts.d(Cs, {
      d: () => Os
    });
    var ks = ts(404),
      os = ts(40022),
      Es = ts(5914);
    const Ps = ["Leaf Bed", "_Leaf Bed Head", ...ks.ed.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function Os() {
      let ss;
      return {
        onCreate(Cs) {
          ss = Cs
        },
        altVetoBlocks: Ps,
        onPlayerAttemptAltAction(Cs, ts, ks, Ps, Os, zs) {
          var hs;
          if ((0, os.e)(ss.getMetaInfo(Os).rootName) && !ss.isEntityInteractable(zs) && (0, Es.e)(null === (hs = ss.LEs(Cs)) || void 0 === hs ? void 0 : hs.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  42751: (ss, Cs, ts) => {
    function ks(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }
    ts.d(Cs, {
      b: () => ks
    })
  },
  39702: (ss, Cs, ts) => {
    ts.d(Cs, {
      c: () => os,
      d: () => Es
    });
    var ks = ts(49);
    class os {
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

    function Es(ss) {
      const [Cs, ts] = (0, ks.useState)((() => ss.get()));
      return (0, ks.useEffect)((() => (ts(ss.get()), ss.subscribe((() => {
        ts(ss.get())
      })))), [ss]), Cs
    }
  },
  40022: (ss, Cs, ts) => {
    function ks(ss) {
      return ss.includes("Leaf Bed")
    }

    function os(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !ks(ss)
    }

    function Es(ss) {
      return ss.includes(" Strongbed")
    }

    function Ps(ss) {
      return ks(ss) || os(ss) || Es(ss)
    }
    ts.d(Cs, {
      e: () => Ps,
      i: () => ks,
      k: () => Es,
      n: () => os
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);