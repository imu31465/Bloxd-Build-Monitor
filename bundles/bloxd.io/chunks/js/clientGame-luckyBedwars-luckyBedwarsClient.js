export const id = 22;
export const ids = [22];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  41014: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => tj
    });
    const dt = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var qt = bt(44),
      Kt = bt(39546),
      Wt = bt(348);
    const Dt = ["Basic", "Rare", "Super"];

    function Qt(tt, jt) {
      return `${"Basic"===jt?"":`${jt} `}${"Simple"===tt?"":`${tt} `}Lucky Block`
    }
    const Ct = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((tt => Dt.map((jt => [Qt(tt, jt), {
      category: tt,
      rarity: jt
    }])))));
    Ct.keys();

    function Jt(tt) {
      return Ct.get(tt)
    }
    const Vt = "Obsidian",
      pt = ["Cobweb"],
      It = [...["Red", "Blue", "Green", "Yellow"].map((tt => `${(0,Wt.Z)(tt)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Vt, ...pt];

    function Tt(tt) {
      return It.includes(tt)
    }
    var nt = bt(645);

    function ot(tt, jt) {
      const bt = Jt(tt);
      if (bt) {
        const tt = Jt(jt);
        if (!tt) return;
        const dt = Dt.length - 1 - Dt.indexOf(tt.rarity);
        return (tt.category === bt.category ? 0 : 1) * Dt.length + dt
      }
      if (!Tt(tt)) return;
      if (jt === tt) return 0;
      const dt = tt => Tt(tt) && !pt.includes(tt) && tt !== Vt;
      return dt(tt) && dt(jt) ? 1 : void 0
    }
    const rt = [...Array.from({
      length: nt.m - nt.i
    }, ((tt, jt) => nt.i + jt)), ...Array.from({
      length: nt.i
    }, ((tt, jt) => jt))];
    class it {
      constructor(tt) {
        this.inventory = tt, this.pending = new Map
      }
      onPlace(tt) {
        var jt;
        const bt = this.inventory.selectedSlot(),
          dt = this.inventory.itemAt(bt);
        (null === dt || void 0 === dt ? void 0 : dt.name) === tt && (null !== (jt = dt.amount) && void 0 !== jt ? jt : 1) <= 1 && Rt(tt) && this.pending.set(bt, tt)
      }
      onDrop(tt, jt) {
        jt < nt.i && null === this.inventory.itemAt(jt) && Rt(tt) && this.refill(jt, tt)
      }
      BJ() {
        const tt = [...this.pending];
        this.pending.clear();
        for (const [jt, bt] of tt) null === this.inventory.itemAt(jt) && this.refill(jt, bt)
      }
      refill(tt, jt) {
        const bt = function(tt, jt, bt, dt) {
          let qt, Kt = 1 / 0;
          for (const Wt of rt) {
            if (Wt === jt) continue;
            const Dt = dt(Wt);
            if (!Dt || Wt < nt.i && jt !== bt) continue;
            const Qt = ot(tt, Dt.name);
            void 0 !== Qt && Qt < Kt && (qt = Wt, Kt = Qt)
          }
          return qt
        }(jt, tt, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== bt && this.inventory.swap(tt, bt)
      }
    }

    function Rt(tt) {
      return !!Jt(tt) || Tt(tt)
    }
    var zt = bt(3398),
      lt = bt(64),
      Bt = bt(1116),
      Yt = bt.n(Bt);
    const Nt = "Lucky Clover",
      vt = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Ot(tt) {
      return vt[tt][0]
    }

    function St(tt) {
      return Dt.filter((jt => tt >= Ot(jt)))
    }
    var Mt = bt(331),
      Ht = bt(3364),
      ct = bt(16),
      st = bt(3666),
      mt = bt(2051),
      et = bt(38134),
      Ut = bt(1434);
    var Gt = bt(1317);
    const xt = {
      Basic: Wt.M.whiteUiText,
      Rare: Wt.M.goldUiText,
      Super: Wt.M.cyanUiText
    };
    let ht = 1;

    function Zt() {
      const tt = (0, Ht.h)("currencyAmounts"),
        jt = null === tt || void 0 === tt ? void 0 : tt.Clovers;
      return !jt || jt.hidden ? null : (0, Gt.jsx)(et.f, {
        children: (0, Gt.jsx)(Pt, {
          amount: jt.amount
        })
      })
    }

    function Pt(tt) {
      var jt, bt, dt;
      let {
        amount: Kt
      } = tt;
      const {
        openEverythingMenuName: Qt
      } = (0, ct.m)(["openEverythingMenuName"]), Ct = (0, st.e)(), [Jt, Vt] = (0, qt.useState)(Kt), [pt, It] = (0, qt.useState)(null), [Tt, nt] = (0, qt.useState)(0), [ot, rt] = (0, qt.useState)([]), it = (0, qt.useRef)(Kt), Rt = (0, qt.useRef)(!1), zt = (0, qt.useRef)(null), Bt = Qt === Mt.t.SHOP;
      (0, qt.useEffect)((() => {
        const tt = it.current;
        if (it.current = Kt, Kt <= tt || Bt) return void Vt(Kt);
        const jt = Ct || ot.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : (bt = Kt - tt, dt = !Rt.current, bt <= 0 || !dt && bt < 40 ? 0 : Math.min(4, Math.ceil(bt / 30)));
        var bt, dt;
        if (Rt.current = !0, St(Kt).length > St(tt).length && nt(ht++), jt > 0) {
          const tt = [];
          for (let bt = 0; bt < jt; bt++) tt.push({
            id: ht++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * bt
          });
          rt((jt => [...jt, ...tt]))
        }
        const qt = jt > 0 ? 600 : 0;
        It({
          id: ht++,
          delayMs: qt
        });
        const Dt = performance.now() + qt;
        let Qt = 0;
        const Jt = jt => {
          const bt = Wt.e.clamp((jt - Dt) / 600, 0, 1);
          Vt(Math.round(tt + (Kt - tt) * bt)), bt < 1 && (Qt = requestAnimationFrame(Jt))
        };
        return Qt = requestAnimationFrame(Jt), () => {
          cancelAnimationFrame(Qt)
        }
      }), [Kt, Bt]);
      const vt = function(tt) {
          var jt;
          const bt = null !== (jt = Dt.find((jt => tt < Ot(jt)))) && void 0 !== jt ? jt : "Super";
          return {
            rarity: bt,
            progress: Wt.e.clamp(tt / Ot(bt), 0, 1)
          }
        }(Jt),
        Ht = St(Jt).at(-1);
      return (0, Gt.jsxs)(Gt.Fragment, {
        children: [(0, Gt.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Gt.jsxs)("div", {
            className: Yt()("LuckyCloverWallet", {
              Capped: Ht && "Basic" !== Ht
            }),
            style: Ht && {
              "--luckyTierColour": xt[Ht]
            },
            children: [(0, Gt.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${vt.progress})`
              }
            }), Tt > 0 && (0, Gt.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(jt=null===pt||void 0===pt?void 0:pt.delayMs)&&void 0!==jt?jt:0}ms`
              }
            }, Tt), (0, Gt.jsx)("div", {
              ref: zt,
              className: Yt()("LuckyCloverWalletIcon", pt && "Bounce"),
              style: {
                animationDelay: `${null!==(dt=null===pt||void 0===pt?void 0:pt.delayMs)&&void 0!==dt?dt:0}ms`
              },
              children: (0, Gt.jsx)(mt.d, {
                itemName: Nt,
                amount: 0
              })
            }, null !== (bt = null === pt || void 0 === pt ? void 0 : pt.id) && void 0 !== bt ? bt : 0), (0, Gt.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Jt
            }), Ht && (0, Gt.jsx)(Ut.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, lt.createPortal)(ot.map((tt => (0, Gt.jsx)(ut, {
          flyer: tt,
          target: zt,
          onDone: () => {
            rt((jt => jt.filter((jt => jt.id !== tt.id))))
          }
        }, tt.id))), document.body)]
      })
    }

    function ut(tt) {
      let {
        flyer: jt,
        target: bt,
        onDone: dt
      } = tt;
      const Kt = (0, qt.useRef)(null);
      return (0, qt.useEffect)((() => {
        var tt;
        const qt = null === (tt = bt.current) || void 0 === tt ? void 0 : tt.getBoundingClientRect();
        if (!Kt.current || !qt) return void dt();
        const {
          x: Wt,
          y: Dt
        } = jt, Qt = Wt + 140 * (Math.random() - .5), Ct = Dt - 30 - 40 * Math.random(), Jt = Kt.current.animate([{
          transform: `translate(${Wt}px, ${Dt}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Qt}px, ${Ct}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${qt.left}px, ${qt.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: jt.delayMs,
          fill: "backwards"
        });
        return Jt.onfinish = dt, () => {
          Jt.cancel()
        }
      }), []), (0, Gt.jsx)("div", {
        ref: Kt,
        className: "LuckyCloverFlying",
        children: (0, Gt.jsx)(mt.d, {
          itemName: Nt,
          amount: 0
        })
      })
    }
    var gt = bt(19);
    const Xt = "luckyGearUpgradeView",
      Et = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Ft(tt) {
      var jt;
      return null !== (jt = Et[tt.split(" ")[0]]) && void 0 !== jt ? jt : "#e07bff"
    }
    class yt {
      constructor(tt, jt) {
        this.selectedSlot = tt, this.itemAt = jt, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      RJ(tt) {
        let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [bt, dt, qt] of tt) this.rings.push({
          id: this.nextId++,
          slot: bt,
          colour: Ft(qt),
          until: jt + 1200
        }), bt !== this.selectedSlot() && this.unseen.set(bt, {
          from: dt,
          to: qt
        });
        this.kC()
      }
      BJ() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const jt = this.rings.filter((jt => jt.until > tt));
        let bt = jt.length !== this.rings.length;
        this.rings = jt;
        for (const [dt, {
            from: qt,
            to: Kt
          }] of this.unseen) {
          const tt = this.itemAt(dt);
          (dt === this.selectedSlot() || tt !== Kt && tt !== qt) && (this.unseen.delete(dt), bt = !0)
        }
        bt && this.kC()
      }
      kC() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, gt.k.kC(Xt, this.view)
      }
    }
    var Lt = bt(1539);

    function kt(tt) {
      return document.querySelector(`.HotBar [data-inven-idx="${tt}"]`)
    }

    function ft(tt) {
      let {
        ring: jt
      } = tt;
      const [bt, dt] = (0, qt.useState)(null);
      return (0, qt.useLayoutEffect)((() => {
        var tt, bt;
        dt(null !== (tt = null === (bt = kt(jt.slot)) || void 0 === bt ? void 0 : bt.getBoundingClientRect()) && void 0 !== tt ? tt : null)
      }), [jt]), bt ? (0, Gt.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: bt.left,
          top: bt.top,
          width: bt.width,
          height: bt.height,
          "--ringColour": jt.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function wt(tt) {
      let {
        slot: jt
      } = tt;
      const [bt, dt] = (0, qt.useState)(null);
      return (0, qt.useLayoutEffect)((() => {
        const tt = () => {
          dt(kt(jt))
        };
        tt();
        const bt = new MutationObserver(tt),
          qt = document.querySelector(".BottomMiddleElements");
        return qt && bt.observe(qt, {
          childList: !0,
          subtree: !0
        }), () => {
          bt.disconnect()
        }
      }), [jt]), bt ? (0, lt.createPortal)((0, Gt.jsx)("div", {
        className: "LuckyGearUnseen"
      }), bt) : null
    }

    function At(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Lt.j)(Xt, jt.getView());
      return (0, Gt.jsxs)(Gt.Fragment, {
        children: [bt.rings.map((tt => (0, Gt.jsx)(ft, {
          ring: tt
        }, tt.id))), bt.unseenSlots.map((tt => (0, Gt.jsx)(wt, {
          slot: tt
        }, tt)))]
      })
    }
    const tj = function(tt, jt, bt, Wt) {
      let Dt, {
          localPlayerId: Qt
        } = Wt,
        Ct = null;
      const Jt = new it({
          itemAt: tt => Dt.getItemSlot(Qt, tt),
          selectedSlot: () => Dt.getSelectedInventorySlotI(Qt),
          swap: (tt, jt) => {
            Dt.swapInventorySlots(tt, jt)
          }
        }),
        Vt = new yt((() => Dt.getSelectedInventorySlotI(Qt)), (tt => {
          var jt;
          return null === (jt = Dt.getItemSlot(Qt, tt)) || void 0 === jt ? void 0 : jt.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Kt.c)()
        },
        onCreate: tt => {
          Dt = tt, Ct = (0, zt.K)((0, qt.createElement)(qt.Fragment, null, (0, qt.createElement)(Zt), (0, qt.createElement)(At, {
            controller: Vt
          })))
        },
        onClose: () => {
          var tt;
          null === (tt = Ct) || void 0 === tt || tt()
        },
        BJ: () => {
          Jt.BJ(), Vt.BJ()
        },
        onReceivedMessageFromServer: (tt, jt) => {
          "luckyGearUpgrade" === tt && Vt.RJ(jt)
        },
        onPlayerChangeBlock: (tt, jt, bt, dt, qt, Kt) => {
          "Air" !== Kt && Jt.onPlace(Kt)
        },
        onPlayerDropItem: (tt, jt, bt, dt) => {
          Jt.onDrop(jt, dt)
        },
        onPlayerAltAction: (tt, jt, bt, qt, Kt, Wt) => {
          if (!Wt || "Mesh" !== Dt.getEntityType(Wt)) return;
          const Qt = Dt.getEntityName(Wt),
            Ct = Object.values(dt).find((tt => tt.name === Qt));
          Ct && Dt.openShop(tt, !1, Ct.shopTab)
        }
      }
    }
  },
  39546: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt
    });
    var dt = bt(348),
      qt = bt(38399),
      Kt = bt(5230);
    const Wt = ["Leaf Bed", "_Leaf Bed Head", ...dt.Qc.flatMap((tt => [`${tt} Bed`, `_${tt} Bed Head`, `${tt} Strongbed`, `_${tt} Strongbed Head`]))];

    function Dt() {
      let tt;
      return {
        onCreate(jt) {
          tt = jt
        },
        altVetoBlocks: Wt,
        onPlayerAttemptAltAction(jt, bt, dt, Wt, Dt, Qt) {
          var Ct;
          if ((0, qt.e)(tt.getMetaInfo(Dt).rootName) && !tt.isEntityInteractable(Qt) && (0, Kt.e)(null === (Ct = tt.Ndt(jt)) || void 0 === Ct ? void 0 : Ct.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  38399: (tt, jt, bt) => {
    function dt(tt) {
      return tt.includes("Leaf Bed")
    }

    function qt(tt) {
      return / Bed(?: Head)?(?:\||$)/.test(tt) && !dt(tt)
    }

    function Kt(tt) {
      return tt.includes(" Strongbed")
    }

    function Wt(tt) {
      return dt(tt) || qt(tt) || Kt(tt)
    }
    bt.d(jt, {
      e: () => Wt,
      h: () => dt,
      k: () => Kt,
      o: () => qt
    })
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);