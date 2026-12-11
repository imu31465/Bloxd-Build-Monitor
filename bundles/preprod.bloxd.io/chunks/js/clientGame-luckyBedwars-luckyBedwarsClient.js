export const id = 25;
export const ids = [25];
export const modules = {
  40687: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      d: () => Yx,
      g: () => dx,
      h: () => Px,
      i: () => ux,
      l: () => hx,
      n: () => Gx,
      p: () => Sx
    });
    var Kx = Hx(37471),
      rx = Hx(4058),
      vx = Hx(4066),
      Bx = Hx(11376),
      ox = Hx(1766),
      fx = Hx(40256),
      cx = Hx(76),
      Tx = Hx(89),
      px = Hx(1482);

    function hx() {
      var xx;
      return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
        children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function Px(xx) {
      var Ex;
      let {
        show: Hx
      } = xx;
      (0, ox.j)(rx.i, (0, rx.C)());
      const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
      return (0, cx.useEffect)((() => {
        var xx;
        Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
      }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
        showing: Hx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Zx = new Map;

    function jx(xx) {
      let Ex = Zx.get(xx);
      return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
    }

    function Yx(xx) {
      let {
        placement: Ex = "bottom"
      } = xx;
      const Hx = (0, cx.useRef)(null);
      return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
        ref: Hx,
        id: `clientGameHud-${Ex}`,
        style: {
          display: "contents"
        }
      })
    }

    function Sx(xx) {
      return (0, fx.i)(jx(xx))
    }

    function dx(xx) {
      let {
        children: Ex,
        placement: Hx = "bottom"
      } = xx;
      const Kx = Sx(Hx);
      return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
    }
    const Gx = new fx.e;

    function ux() {
      const xx = (0, fx.i)(Gx);
      return (0, px.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, px.jsx)(Yx, {
          placement: "topCentre"
        })
      })
    }
  },
  37471: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx
    });
    var Kx = Hx(6418),
      rx = Hx(6404);

    function vx(xx) {
      let {
        children: Ex,
        showing: Hx,
        globallyUniqueKey: vx,
        alwaysMountChildren: Bx = !1,
        doGameplayStartStopOnShow: ox = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
    }
  },
  42675: (xx, Ex, Hx) => {
    function Kx(xx) {
      return "CubeBlock" === xx || "SlabBlock" === xx || "StairsBlock" === xx
    }

    function rx(xx) {
      return Kx(xx) || "TwoDBlock" === xx
    }
    Hx.d(Ex, {
      d: () => Kx,
      e: () => rx
    })
  },
  11376: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      b: () => vx,
      f: () => rx
    });
    let Kx = null;
    const rx = function(xx) {
        const Ex = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Kx = Ex, () => {
          Kx === Ex && (Kx = null)
        }
      },
      vx = () => {
        var xx;
        return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
      }
  },
  64618: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      default: () => xE
    });
    const Kx = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var rx = Hx(76),
      vx = Hx(64172),
      Bx = Hx(468);
    const ox = ["Basic", "Rare", "Super"];

    function fx(xx, Ex) {
      return `${"Basic"===Ex?"":`${Ex} `}${"Simple"===xx?"":`${xx} `}Lucky Block`
    }
    const cx = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((xx => ox.map((Ex => [fx(xx, Ex), {
      category: xx,
      rarity: Ex
    }])))));
    cx.keys();

    function Tx(xx) {
      return cx.get(xx)
    }
    const px = "Obsidian",
      hx = ["Cobweb"],
      Px = [...["Red", "Blue", "Green", "Yellow"].map((xx => `${(0,Bx.R)(xx)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", px, ...hx];

    function Zx(xx) {
      return Px.includes(xx)
    }
    var jx = Hx(735);

    function Yx(xx, Ex) {
      const Hx = Tx(xx);
      if (Hx) {
        const xx = Tx(Ex);
        if (!xx) return;
        const Kx = ox.length - 1 - ox.indexOf(xx.rarity);
        return (xx.category === Hx.category ? 0 : 1) * ox.length + Kx
      }
      if (!Zx(xx)) return;
      if (Ex === xx) return 0;
      const Kx = xx => Zx(xx) && !hx.includes(xx) && xx !== px;
      return Kx(xx) && Kx(Ex) ? 1 : void 0
    }
    const Sx = [...Array.from({
      length: jx.m - jx.j
    }, ((xx, Ex) => jx.j + Ex)), ...Array.from({
      length: jx.j
    }, ((xx, Ex) => Ex))];
    class dx {
      constructor(xx) {
        this.inventory = xx, this.pending = new Map
      }
      onPlace(xx) {
        var Ex;
        const Hx = this.inventory.selectedSlot(),
          Kx = this.inventory.itemAt(Hx);
        (null === Kx || void 0 === Kx ? void 0 : Kx.name) === xx && (null !== (Ex = Kx.amount) && void 0 !== Ex ? Ex : 1) <= 1 && Gx(xx) && this.pending.set(Hx, xx)
      }
      onDrop(xx, Ex) {
        Ex < jx.j && null === this.inventory.itemAt(Ex) && Gx(xx) && this.refill(Ex, xx)
      }
      zp() {
        const xx = [...this.pending];
        this.pending.clear();
        for (const [Ex, Hx] of xx) null === this.inventory.itemAt(Ex) && this.refill(Ex, Hx)
      }
      refill(xx, Ex) {
        const Hx = function(xx, Ex, Hx, Kx) {
          let rx, vx = 1 / 0;
          for (const Bx of Sx) {
            if (Bx === Ex) continue;
            const ox = Kx(Bx);
            if (!ox || Bx < jx.j && Ex !== Hx) continue;
            const fx = Yx(xx, ox.name);
            void 0 !== fx && fx < vx && (rx = Bx, vx = fx)
          }
          return rx
        }(Ex, xx, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Hx && this.inventory.swap(xx, Hx)
      }
    }

    function Gx(xx) {
      return !!Tx(xx) || Zx(xx)
    }
    var ux = Hx(4058),
      ax = Hx(89),
      Rx = Hx(1311),
      tx = Hx.n(Rx);
    const Ax = "Lucky Clover",
      bx = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Qx(xx) {
      return bx[xx][0]
    }

    function nx(xx) {
      return ox.filter((Ex => xx >= Qx(Ex)))
    }
    var wx = Hx(452),
      Dx = Hx(4028),
      Fx = Hx(25),
      Xx = Hx(4921),
      qx = Hx(2557),
      gx = Hx(40687),
      Vx = Hx(1700);
    var Ix = Hx(4631),
      lx = Hx(1482);
    const yx = {
      Basic: Bx.A.whiteUiText,
      Rare: Bx.A.goldUiText,
      Super: Bx.A.cyanUiText
    };
    let Ux = 1;

    function kx() {
      const xx = (0, Dx.l)("currencyAmounts"),
        Ex = null === xx || void 0 === xx ? void 0 : xx.Clovers;
      return !Ex || Ex.hidden ? null : (0, lx.jsx)(gx.g, {
        children: (0, lx.jsx)(Mx, {
          amount: Ex.amount
        })
      })
    }

    function Mx(xx) {
      var Ex, Hx, Kx;
      let {
        amount: vx
      } = xx;
      const {
        openEverythingMenuName: fx
      } = (0, Fx.j)(["openEverythingMenuName"]), cx = (0, Xx.b)(), [Tx, px] = (0, rx.useState)(vx), [hx, Px] = (0, rx.useState)(null), [Zx, jx] = (0, rx.useState)(0), [Yx, Sx] = (0, rx.useState)([]), dx = (0, rx.useRef)(vx), Gx = (0, rx.useRef)(!1), ux = (0, rx.useRef)(null), Rx = fx === wx.l.SHOP;
      (0, rx.useEffect)((() => {
        const xx = dx.current;
        if (dx.current = vx, vx <= xx || Rx) return void px(vx);
        const Ex = cx || Yx.length > 0 || (0, Ix.b)() ? 0 : (Hx = vx - xx, Kx = !Gx.current, Hx <= 0 || !Kx && Hx < 40 ? 0 : Math.min(4, Math.ceil(Hx / 30)));
        var Hx, Kx;
        if (Gx.current = !0, nx(vx).length > nx(xx).length && jx(Ux++), Ex > 0) {
          const xx = [];
          for (let Hx = 0; Hx < Ex; Hx++) xx.push({
            id: Ux++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Hx
          });
          Sx((Ex => [...Ex, ...xx]))
        }
        const rx = Ex > 0 ? 600 : 0;
        Px({
          id: Ux++,
          delayMs: rx
        });
        const ox = performance.now() + rx;
        let fx = 0;
        const Tx = Ex => {
          const Hx = Bx.e.clamp((Ex - ox) / 600, 0, 1);
          px(Math.round(xx + (vx - xx) * Hx)), Hx < 1 && (fx = requestAnimationFrame(Tx))
        };
        return fx = requestAnimationFrame(Tx), () => {
          cancelAnimationFrame(fx)
        }
      }), [vx, Rx]);
      const bx = function(xx) {
          var Ex;
          const Hx = null !== (Ex = ox.find((Ex => xx < Qx(Ex)))) && void 0 !== Ex ? Ex : "Super";
          return {
            rarity: Hx,
            progress: Bx.e.clamp(xx / Qx(Hx), 0, 1)
          }
        }(Tx),
        Dx = nx(Tx).at(-1);
      return (0, lx.jsxs)(lx.Fragment, {
        children: [(0, lx.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, lx.jsxs)("div", {
            className: tx()("LuckyCloverWallet", {
              Capped: Dx && "Basic" !== Dx
            }),
            style: Dx && {
              "--luckyTierColour": yx[Dx]
            },
            children: [(0, lx.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${bx.progress})`
              }
            }), Zx > 0 && (0, lx.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Ex=null===hx||void 0===hx?void 0:hx.delayMs)&&void 0!==Ex?Ex:0}ms`
              }
            }, Zx), (0, lx.jsx)("div", {
              ref: ux,
              className: tx()("LuckyCloverWalletIcon", hx && "Bounce"),
              style: {
                animationDelay: `${null!==(Kx=null===hx||void 0===hx?void 0:hx.delayMs)&&void 0!==Kx?Kx:0}ms`
              },
              children: (0, lx.jsx)(qx.e, {
                itemName: Ax,
                amount: 0
              })
            }, null !== (Hx = null === hx || void 0 === hx ? void 0 : hx.id) && void 0 !== Hx ? Hx : 0), (0, lx.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Tx
            }), Dx && (0, lx.jsx)(Vx.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, ax.createPortal)(Yx.map((xx => (0, lx.jsx)(Jx, {
          flyer: xx,
          target: ux,
          onDone: () => {
            Sx((Ex => Ex.filter((Ex => Ex.id !== xx.id))))
          }
        }, xx.id))), document.body)]
      })
    }

    function Jx(xx) {
      let {
        flyer: Ex,
        target: Hx,
        onDone: Kx
      } = xx;
      const vx = (0, rx.useRef)(null);
      return (0, rx.useEffect)((() => {
        var xx;
        const rx = null === (xx = Hx.current) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
        if (!vx.current || !rx) return void Kx();
        const {
          x: Bx,
          y: ox
        } = Ex, fx = Bx + 140 * (Math.random() - .5), cx = ox - 30 - 40 * Math.random(), Tx = vx.current.animate([{
          transform: `translate(${Bx}px, ${ox}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${fx}px, ${cx}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${rx.left}px, ${rx.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Ex.delayMs,
          fill: "backwards"
        });
        return Tx.onfinish = Kx, () => {
          Tx.cancel()
        }
      }), []), (0, lx.jsx)("div", {
        ref: vx,
        className: "LuckyCloverFlying",
        children: (0, lx.jsx)(qx.e, {
          itemName: Ax,
          amount: 0
        })
      })
    }
    var ex = Hx(30);
    const mx = "luckyGearUpgradeView",
      Lx = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Ox(xx) {
      var Ex;
      return null !== (Ex = Lx[xx.split(" ")[0]]) && void 0 !== Ex ? Ex : "#e07bff"
    }
    class Wx {
      constructor(xx, Ex) {
        this.selectedSlot = xx, this.itemAt = Ex, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Lp(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Hx, Kx, rx] of xx) this.rings.push({
          id: this.nextId++,
          slot: Hx,
          colour: Ox(rx),
          until: Ex + 1200
        }), Hx !== this.selectedSlot() && this.unseen.set(Hx, {
          from: Kx,
          to: rx
        });
        this.ap()
      }
      zp() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Ex = this.rings.filter((Ex => Ex.until > xx));
        let Hx = Ex.length !== this.rings.length;
        this.rings = Ex;
        for (const [Kx, {
            from: rx,
            to: vx
          }] of this.unseen) {
          const xx = this.itemAt(Kx);
          (Kx === this.selectedSlot() || xx !== vx && xx !== rx) && (this.unseen.delete(Kx), Hx = !0)
        }
        Hx && this.ap()
      }
      ap() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, ex.l.ap(mx, this.view)
      }
    }
    var ix = Hx(1766),
      zx = Hx(64541);

    function Nx(xx) {
      let {
        ring: Ex
      } = xx;
      const [Hx, Kx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        var xx, Hx;
        Kx(null !== (xx = null === (Hx = (0, zx.d)(Ex.slot)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect()) && void 0 !== xx ? xx : null)
      }), [Ex]), Hx ? (0, lx.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Hx.left,
          top: Hx.top,
          width: Hx.width,
          height: Hx.height,
          "--ringColour": Ex.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Cx(xx) {
      let {
        slot: Ex
      } = xx;
      const [Hx, Kx] = (0, rx.useState)(null);
      return (0, rx.useLayoutEffect)((() => {
        const xx = new MutationObserver((() => {
          rx()
        }));
        let Hx = null;
        const rx = () => {
          var rx, vx;
          const Bx = null !== (rx = null !== (vx = document.querySelector(".BottomMiddleElements")) && void 0 !== vx ? vx : document.querySelector(".InGameUi")) && void 0 !== rx ? rx : document.body;
          Bx !== Hx && (xx.disconnect(), xx.observe(Bx, {
            childList: !0,
            subtree: !0
          }), Hx = Bx), Kx((0, zx.d)(Ex))
        };
        return rx(), () => {
          xx.disconnect()
        }
      }), [Ex]), Hx ? (0, ax.createPortal)((0, lx.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Hx) : null
    }

    function sx(xx) {
      let {
        controller: Ex
      } = xx;
      const Hx = (0, ix.j)(mx, Ex.getView());
      return (0, lx.jsxs)(lx.Fragment, {
        children: [Hx.rings.map((xx => (0, lx.jsx)(Nx, {
          ring: xx
        }, xx.id))), Hx.unseenSlots.map((xx => (0, lx.jsx)(Cx, {
          slot: xx
        }, xx)))]
      })
    }
    const xE = function(xx, Ex, Hx, Bx) {
      let ox, {
          localPlayerId: fx
        } = Bx,
        cx = null;
      const Tx = new dx({
          itemAt: xx => ox.getItemSlot(fx, xx),
          selectedSlot: () => ox.getSelectedInventorySlotI(fx),
          swap: (xx, Ex) => {
            ox.swapInventorySlots(xx, Ex)
          }
        }),
        px = new Wx((() => ox.getSelectedInventorySlotI(fx)), (xx => {
          var Ex;
          return null === (Ex = ox.getItemSlot(fx, xx)) || void 0 === Ex ? void 0 : Ex.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, vx.e)()
        },
        onCreate: xx => {
          ox = xx, cx = (0, ux.O)((0, rx.createElement)(rx.Fragment, null, (0, rx.createElement)(kx), (0, rx.createElement)(sx, {
            controller: px
          })))
        },
        onClose: () => {
          var xx;
          null === (xx = cx) || void 0 === xx || xx()
        },
        zp: () => {
          Tx.zp(), px.zp()
        },
        onReceivedMessageFromServer: (xx, Ex) => {
          "luckyGearUpgrade" === xx && px.Lp(Ex)
        },
        onPlayerChangeBlock: (xx, Ex, Hx, Kx, rx, vx) => {
          "Air" !== vx && Tx.onPlace(vx)
        },
        onPlayerDropItem: (xx, Ex, Hx, Kx) => {
          Tx.onDrop(Ex, Kx)
        },
        onPlayerAltAction: (xx, Ex, Hx, rx, vx, Bx) => {
          if (!Bx || "Mesh" !== ox.getEntityType(Bx)) return;
          const fx = ox.getEntityName(Bx),
            cx = Object.values(Kx).find((xx => xx.name === fx));
          cx && ox.openShop(xx, !1, cx.shopTab)
        }
      }
    }
  },
  64172: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => ox
    });
    var Kx = Hx(468),
      rx = Hx(40937),
      vx = Hx(42675);
    const Bx = ["Leaf Bed", "_Leaf Bed Head", ...Kx.Uc.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];

    function ox() {
      let xx;
      return {
        onCreate(Ex) {
          xx = Ex
        },
        altVetoBlocks: Bx,
        onPlayerAttemptAltAction(Ex, Hx, Kx, Bx, ox, fx) {
          var cx;
          if ((0, rx.d)(xx.getMetaInfo(ox).rootName) && !xx.isEntityInteractable(fx) && (0, vx.e)(null === (cx = xx.Tm(Ex)) || void 0 === cx ? void 0 : cx.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  64541: (xx, Ex, Hx) => {
    function Kx(xx) {
      return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
    }
    Hx.d(Ex, {
      d: () => Kx
    })
  },
  40256: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx,
      i: () => vx
    });
    var Kx = Hx(76);
    class rx {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(xx) {
        if (xx !== this.value) {
          this.value = xx;
          for (const xx of this.listeners) xx()
        }
      }
      claim(xx) {
        return this.set(xx), () => {
          this.value === xx && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(xx) {
        return this.listeners.add(xx), () => {
          this.listeners.delete(xx)
        }
      }
    }

    function vx(xx) {
      const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
      return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
        Hx(xx.get())
      })))), [xx]), Ex
    }
  },
  40937: (xx, Ex, Hx) => {
    function Kx(xx) {
      return xx.includes("Leaf Bed")
    }

    function rx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Kx(xx)
    }

    function vx(xx) {
      return xx.includes(" Strongbed")
    }

    function Bx(xx) {
      return Kx(xx) || rx(xx) || vx(xx)
    }
    Hx.d(Ex, {
      d: () => Bx,
      h: () => Kx,
      k: () => vx,
      n: () => rx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);