export const id = 22;
export const ids = [22];
export const modules = {
  38680: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => Ms,
      f: () => ys,
      h: () => as,
      k: () => Hs
    });
    var Ts = fs(35709),
      ws = fs(3551),
      Ds = fs(3557),
      Ks = fs(10086),
      ls = fs(1600),
      Fs = fs(53),
      vs = fs(73),
      Us = fs(1357);

    function Hs() {
      var ss;
      return (0, ls.i)(ws.f, (0, ws.v)()), (0, Us.jsx)(Us.Fragment, {
        children: null === (ss = (0, ws.v)()) || void 0 === ss ? void 0 : ss.content
      })
    }

    function as(ss) {
      var Qs;
      let {
        show: fs
      } = ss;
      (0, ls.i)(ws.f, (0, ws.v)());
      const vs = null === (Qs = (0, ws.v)()) || void 0 === Qs ? void 0 : Qs.menu;
      return (0, Fs.useEffect)((() => {
        var ss;
        fs || (null === vs || void 0 === vs || null === (ss = vs.onClose) || void 0 === ss || ss.call(vs), (0, Ds.o)())
      }), [fs, vs]), (0, Fs.useEffect)((() => fs ? (0, Ks.g)(Ds.y, Ds.c) : void 0), [fs]), (0, Us.jsx)(Ts.d, {
        showing: fs,
        globallyUniqueKey: "clientGameMenu",
        children: null === vs || void 0 === vs ? void 0 : vs.content
      })
    }
    const Bs = new Map,
      Os = new Set;

    function As(ss, Qs) {
      Qs ? Bs.set(ss, Qs) : Bs.delete(ss);
      for (const fs of Os) fs()
    }

    function Ms(ss) {
      let {
        placement: Qs = "bottom"
      } = ss;
      const fs = (0, Fs.useRef)(null);
      return (0, Fs.useLayoutEffect)((() => {
        const ss = fs.current;
        return As(Qs, ss), () => {
          Bs.get(Qs) === ss && As(Qs, null)
        }
      }), [Qs]), (0, Us.jsx)("div", {
        ref: fs,
        id: `clientGameHud-${Qs}`,
        style: {
          display: "contents"
        }
      })
    }

    function ys(ss) {
      let {
        children: Qs,
        placement: fs = "bottom"
      } = ss;
      const [Ts, ws] = (0, Fs.useState)((() => {
        var ss;
        return null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null
      }));
      return (0, Fs.useEffect)((() => {
        const ss = () => {
          var ss;
          ws(null !== (ss = Bs.get(fs)) && void 0 !== ss ? ss : null)
        };
        return Os.add(ss), ss(), () => {
          Os.delete(ss)
        }
      }), [fs]), Ts ? (0, vs.createPortal)(Qs, Ts) : null
    }
  },
  35709: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds
    });
    var Ts = fs(5587),
      ws = fs(5591);

    function Ds(ss) {
      let {
        children: Qs,
        showing: fs,
        globallyUniqueKey: Ds,
        alwaysMountChildren: Ks = !1,
        doGameplayStartStopOnShow: ls = !0,
        keepsMovement: Fs = !1
      } = ss;
      return (0, ws.b)(!0, fs, Ds, Fs), (0, Ts.b)(ls, fs), fs || Ks ? Qs : null
    }
  },
  10086: (ss, Qs, fs) => {
    fs.d(Qs, {
      d: () => Ds,
      g: () => ws
    });
    let Ts = null;
    const ws = function(ss) {
        const Qs = {
          cycle: ss,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Ts = Qs, () => {
          Ts === Qs && (Ts = null)
        }
      },
      Ds = () => {
        var ss;
        return null !== (ss = Ts) && void 0 !== ss && ss.canCycle() ? Ts.cycle : null
      }
  },
  41563: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => QQ
    });
    const Ts = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var ws = fs(53),
      Ds = fs(40048),
      Ks = fs(351);
    const ls = ["Basic", "Rare", "Super"];

    function Fs(ss, Qs) {
      return `${"Basic"===Qs?"":`${Qs} `}${"Simple"===ss?"":`${ss} `}Lucky Block`
    }
    const vs = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ss => ls.map((Qs => [Fs(ss, Qs), {
      category: ss,
      rarity: Qs
    }])))));
    vs.keys();

    function Us(ss) {
      return vs.get(ss)
    }
    const Hs = "Obsidian",
      as = ["Cobweb"],
      Bs = [...["Red", "Blue", "Green", "Yellow"].map((ss => `${(0,Ks.bb)(ss)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Hs, ...as];

    function Os(ss) {
      return Bs.includes(ss)
    }
    var As = fs(641);

    function Ms(ss, Qs) {
      const fs = Us(ss);
      if (fs) {
        const ss = Us(Qs);
        if (!ss) return;
        const Ts = ls.length - 1 - ls.indexOf(ss.rarity);
        return (ss.category === fs.category ? 0 : 1) * ls.length + Ts
      }
      if (!Os(ss)) return;
      if (Qs === ss) return 0;
      const Ts = ss => Os(ss) && !as.includes(ss) && ss !== Hs;
      return Ts(ss) && Ts(Qs) ? 1 : void 0
    }
    const ys = [...Array.from({
      length: As.t - As.r
    }, ((ss, Qs) => As.r + Qs)), ...Array.from({
      length: As.r
    }, ((ss, Qs) => Qs))];
    class es {
      constructor(ss) {
        this.inventory = ss, this.pending = new Map
      }
      onPlace(ss) {
        var Qs;
        const fs = this.inventory.selectedSlot(),
          Ts = this.inventory.itemAt(fs);
        (null === Ts || void 0 === Ts ? void 0 : Ts.name) === ss && (null !== (Qs = Ts.amount) && void 0 !== Qs ? Qs : 1) <= 1 && ns(ss) && this.pending.set(fs, ss)
      }
      onDrop(ss, Qs) {
        Qs < As.r && null === this.inventory.itemAt(Qs) && ns(ss) && this.refill(Qs, ss)
      }
      kH() {
        const ss = [...this.pending];
        this.pending.clear();
        for (const [Qs, fs] of ss) null === this.inventory.itemAt(Qs) && this.refill(Qs, fs)
      }
      refill(ss, Qs) {
        const fs = function(ss, Qs, fs, Ts) {
          let ws, Ds = 1 / 0;
          for (const Ks of ys) {
            if (Ks === Qs) continue;
            const ls = Ts(Ks);
            if (!ls || Ks < As.r && Qs !== fs) continue;
            const Fs = Ms(ss, ls.name);
            void 0 !== Fs && Fs < Ds && (ws = Ks, Ds = Fs)
          }
          return ws
        }(Qs, ss, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== fs && this.inventory.swap(ss, fs)
      }
    }

    function ns(ss) {
      return !!Us(ss) || Os(ss)
    }
    var Ns = fs(3551),
      cs = fs(73),
      Gs = fs(1165),
      Cs = fs.n(Gs);
    const ks = "Lucky Clover",
      hs = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Zs(ss) {
      return hs[ss][0]
    }

    function Ls(ss) {
      return ls.filter((Qs => ss >= Zs(Qs)))
    }
    var ds = fs(340),
      ts = fs(3519),
      rs = fs(20),
      us = fs(3811),
      Is = fs(2137),
      ps = fs(38680),
      xs = fs(1500);
    var qs = fs(1357);
    const ms = {
      Basic: Ks.J.whiteUiText,
      Rare: Ks.J.goldUiText,
      Super: Ks.J.cyanUiText
    };
    let is = 1;

    function Vs() {
      const ss = (0, ts.i)("currencyAmounts"),
        Qs = null === ss || void 0 === ss ? void 0 : ss.Clovers;
      return !Qs || Qs.hidden ? null : (0, qs.jsx)(ps.f, {
        children: (0, qs.jsx)(Es, {
          amount: Qs.amount
        })
      })
    }

    function Es(ss) {
      var Qs, fs, Ts;
      let {
        amount: Ds
      } = ss;
      const {
        openEverythingMenuName: Fs
      } = (0, rs.o)(["openEverythingMenuName"]), vs = (0, us.e)(), [Us, Hs] = (0, ws.useState)(Ds), [as, Bs] = (0, ws.useState)(null), [Os, As] = (0, ws.useState)(0), [Ms, ys] = (0, ws.useState)([]), es = (0, ws.useRef)(Ds), ns = (0, ws.useRef)(!1), Ns = (0, ws.useRef)(null), Gs = Fs === ds.p.SHOP;
      (0, ws.useEffect)((() => {
        const ss = es.current;
        if (es.current = Ds, Ds <= ss || Gs) return void Hs(Ds);
        const Qs = vs || Ms.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : (fs = Ds - ss, Ts = !ns.current, fs <= 0 || !Ts && fs < 40 ? 0 : Math.min(4, Math.ceil(fs / 30)));
        var fs, Ts;
        if (ns.current = !0, Ls(Ds).length > Ls(ss).length && As(is++), Qs > 0) {
          const ss = [];
          for (let fs = 0; fs < Qs; fs++) ss.push({
            id: is++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * fs
          });
          ys((Qs => [...Qs, ...ss]))
        }
        const ws = Qs > 0 ? 600 : 0;
        Bs({
          id: is++,
          delayMs: ws
        });
        const ls = performance.now() + ws;
        let Fs = 0;
        const Us = Qs => {
          const fs = Ks.b.clamp((Qs - ls) / 600, 0, 1);
          Hs(Math.round(ss + (Ds - ss) * fs)), fs < 1 && (Fs = requestAnimationFrame(Us))
        };
        return Fs = requestAnimationFrame(Us), () => {
          cancelAnimationFrame(Fs)
        }
      }), [Ds, Gs]);
      const hs = function(ss) {
          var Qs;
          const fs = null !== (Qs = ls.find((Qs => ss < Zs(Qs)))) && void 0 !== Qs ? Qs : "Super";
          return {
            rarity: fs,
            progress: Ks.b.clamp(ss / Zs(fs), 0, 1)
          }
        }(Us),
        ts = Ls(Us).at(-1);
      return (0, qs.jsxs)(qs.Fragment, {
        children: [(0, qs.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, qs.jsxs)("div", {
            className: Cs()("LuckyCloverWallet", {
              Capped: ts && "Basic" !== ts
            }),
            style: ts && {
              "--luckyTierColour": ms[ts]
            },
            children: [(0, qs.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${hs.progress})`
              }
            }), Os > 0 && (0, qs.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Qs=null===as||void 0===as?void 0:as.delayMs)&&void 0!==Qs?Qs:0}ms`
              }
            }, Os), (0, qs.jsx)("div", {
              ref: Ns,
              className: Cs()("LuckyCloverWalletIcon", as && "Bounce"),
              style: {
                animationDelay: `${null!==(Ts=null===as||void 0===as?void 0:as.delayMs)&&void 0!==Ts?Ts:0}ms`
              },
              children: (0, qs.jsx)(Is.e, {
                itemName: ks,
                amount: 0
              })
            }, null !== (fs = null === as || void 0 === as ? void 0 : as.id) && void 0 !== fs ? fs : 0), (0, qs.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Us
            }), ts && (0, qs.jsx)(xs.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, cs.createPortal)(Ms.map((ss => (0, qs.jsx)(zs, {
          flyer: ss,
          target: Ns,
          onDone: () => {
            ys((Qs => Qs.filter((Qs => Qs.id !== ss.id))))
          }
        }, ss.id))), document.body)]
      })
    }

    function zs(ss) {
      let {
        flyer: Qs,
        target: fs,
        onDone: Ts
      } = ss;
      const Ds = (0, ws.useRef)(null);
      return (0, ws.useEffect)((() => {
        var ss;
        const ws = null === (ss = fs.current) || void 0 === ss ? void 0 : ss.getBoundingClientRect();
        if (!Ds.current || !ws) return void Ts();
        const {
          x: Ks,
          y: ls
        } = Qs, Fs = Ks + 140 * (Math.random() - .5), vs = ls - 30 - 40 * Math.random(), Us = Ds.current.animate([{
          transform: `translate(${Ks}px, ${ls}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Fs}px, ${vs}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${ws.left}px, ${ws.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Qs.delayMs,
          fill: "backwards"
        });
        return Us.onfinish = Ts, () => {
          Us.cancel()
        }
      }), []), (0, qs.jsx)("div", {
        ref: Ds,
        className: "LuckyCloverFlying",
        children: (0, qs.jsx)(Is.e, {
          itemName: ks,
          amount: 0
        })
      })
    }
    var Ys = fs(28);
    const gs = "luckyGearUpgradeView",
      bs = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Ws(ss) {
      var Qs;
      return null !== (Qs = bs[ss.split(" ")[0]]) && void 0 !== Qs ? Qs : "#e07bff"
    }
    class Xs {
      constructor(ss, Qs) {
        this.selectedSlot = ss, this.itemAt = Qs, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      GH(ss) {
        let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [fs, Ts, ws] of ss) this.rings.push({
          id: this.nextId++,
          slot: fs,
          colour: Ws(ws),
          until: Qs + 1200
        }), fs !== this.selectedSlot() && this.unseen.set(fs, {
          from: Ts,
          to: ws
        });
        this.oU()
      }
      kH() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Qs = this.rings.filter((Qs => Qs.until > ss));
        let fs = Qs.length !== this.rings.length;
        this.rings = Qs;
        for (const [Ts, {
            from: ws,
            to: Ds
          }] of this.unseen) {
          const ss = this.itemAt(Ts);
          (Ts === this.selectedSlot() || ss !== Ds && ss !== ws) && (this.unseen.delete(Ts), fs = !0)
        }
        fs && this.oU()
      }
      oU() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Ys.k.oU(gs, this.view)
      }
    }
    var Rs = fs(1600);

    function Ps(ss) {
      return document.querySelector(`.HotBar [data-inven-idx="${ss}"]`)
    }

    function os(ss) {
      let {
        ring: Qs
      } = ss;
      const [fs, Ts] = (0, ws.useState)(null);
      return (0, ws.useLayoutEffect)((() => {
        var ss, fs;
        Ts(null !== (ss = null === (fs = Ps(Qs.slot)) || void 0 === fs ? void 0 : fs.getBoundingClientRect()) && void 0 !== ss ? ss : null)
      }), [Qs]), fs ? (0, qs.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: fs.left,
          top: fs.top,
          width: fs.width,
          height: fs.height,
          "--ringColour": Qs.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Ss(ss) {
      let {
        slot: Qs
      } = ss;
      const [fs, Ts] = (0, ws.useState)(null);
      return (0, ws.useLayoutEffect)((() => {
        const ss = new MutationObserver((() => {
          ws()
        }));
        let fs = null;
        const ws = () => {
          var ws, Ds;
          const Ks = null !== (ws = null !== (Ds = document.querySelector(".BottomMiddleElements")) && void 0 !== Ds ? Ds : document.querySelector(".InGameUi")) && void 0 !== ws ? ws : document.body;
          Ks !== fs && (ss.disconnect(), ss.observe(Ks, {
            childList: !0,
            subtree: !0
          }), fs = Ks), Ts(Ps(Qs))
        };
        return ws(), () => {
          ss.disconnect()
        }
      }), [Qs]), fs ? (0, cs.createPortal)((0, qs.jsx)("div", {
        className: "LuckyGearUnseen"
      }), fs) : null
    }

    function sQ(ss) {
      let {
        controller: Qs
      } = ss;
      const fs = (0, Rs.i)(gs, Qs.getView());
      return (0, qs.jsxs)(qs.Fragment, {
        children: [fs.rings.map((ss => (0, qs.jsx)(os, {
          ring: ss
        }, ss.id))), fs.unseenSlots.map((ss => (0, qs.jsx)(Ss, {
          slot: ss
        }, ss)))]
      })
    }
    const QQ = function(ss, Qs, fs, Ks) {
      let ls, {
          localPlayerId: Fs
        } = Ks,
        vs = null;
      const Us = new es({
          itemAt: ss => ls.getItemSlot(Fs, ss),
          selectedSlot: () => ls.getSelectedInventorySlotI(Fs),
          swap: (ss, Qs) => {
            ls.swapInventorySlots(ss, Qs)
          }
        }),
        Hs = new Xs((() => ls.getSelectedInventorySlotI(Fs)), (ss => {
          var Qs;
          return null === (Qs = ls.getItemSlot(Fs, ss)) || void 0 === Qs ? void 0 : Qs.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Ds.c)()
        },
        onCreate: ss => {
          ls = ss, vs = (0, Ns.L)((0, ws.createElement)(ws.Fragment, null, (0, ws.createElement)(Vs), (0, ws.createElement)(sQ, {
            controller: Hs
          })))
        },
        onClose: () => {
          var ss;
          null === (ss = vs) || void 0 === ss || ss()
        },
        kH: () => {
          Us.kH(), Hs.kH()
        },
        onReceivedMessageFromServer: (ss, Qs) => {
          "luckyGearUpgrade" === ss && Hs.GH(Qs)
        },
        onPlayerChangeBlock: (ss, Qs, fs, Ts, ws, Ds) => {
          "Air" !== Ds && Us.onPlace(Ds)
        },
        onPlayerDropItem: (ss, Qs, fs, Ts) => {
          Us.onDrop(Qs, Ts)
        },
        onPlayerAltAction: (ss, Qs, fs, ws, Ds, Ks) => {
          if (!Ks || "Mesh" !== ls.getEntityType(Ks)) return;
          const Fs = ls.getEntityName(Ks),
            vs = Object.values(Ts).find((ss => ss.name === Fs));
          vs && ls.openShop(ss, !1, vs.shopTab)
        }
      }
    }
  },
  40048: (ss, Qs, fs) => {
    fs.d(Qs, {
      c: () => ls
    });
    var Ts = fs(351),
      ws = fs(38911),
      Ds = fs(5520);
    const Ks = ["Leaf Bed", "_Leaf Bed Head", ...Ts.Zc.flatMap((ss => [`${ss} Bed`, `_${ss} Bed Head`, `${ss} Strongbed`, `_${ss} Strongbed Head`]))];

    function ls() {
      let ss;
      return {
        onCreate(Qs) {
          ss = Qs
        },
        altVetoBlocks: Ks,
        onPlayerAttemptAltAction(Qs, fs, Ts, Ks, ls, Fs) {
          var vs;
          if ((0, ws.e)(ss.getMetaInfo(ls).rootName) && !ss.isEntityInteractable(Fs) && (0, Ds.d)(null === (vs = ss.WTs(Qs)) || void 0 === vs ? void 0 : vs.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38911: (ss, Qs, fs) => {
    function Ts(ss) {
      return ss.includes("Leaf Bed")
    }

    function ws(ss) {
      return / Bed(?: Head)?(?:\||$)/.test(ss) && !Ts(ss)
    }

    function Ds(ss) {
      return ss.includes(" Strongbed")
    }

    function Ks(ss) {
      return Ts(ss) || ws(ss) || Ds(ss)
    }
    fs.d(Qs, {
      e: () => Ks,
      h: () => Ts,
      l: () => Ds,
      m: () => ws
    })
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);