export const id = 22;
export const ids = [22];
export const modules = {
  39046: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => Nx,
      d: () => Ax,
      f: () => ix,
      h: () => ox
    });
    var rx = Ox(35970),
      Kx = Ox(3663),
      hx = Ox(3667),
      cx = Ox(10186),
      Jx = Ox(1770),
      tx = Ox(64),
      Sx = Ox(83),
      Dx = Ox(1484);

    function ox() {
      var xx;
      return (0, Jx.i)(Kx.c, (0, Kx.x)()), (0, Dx.jsx)(Dx.Fragment, {
        children: null === (xx = (0, Kx.x)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function ix(xx) {
      var Hx;
      let {
        show: Ox
      } = xx;
      (0, Jx.i)(Kx.c, (0, Kx.x)());
      const Sx = null === (Hx = (0, Kx.x)()) || void 0 === Hx ? void 0 : Hx.menu;
      return (0, tx.useEffect)((() => {
        var xx;
        Ox || (null === Sx || void 0 === Sx || null === (xx = Sx.onClose) || void 0 === xx || xx.call(Sx), (0, hx.t)())
      }), [Ox, Sx]), (0, tx.useEffect)((() => Ox ? (0, cx.f)(hx.y, hx.h) : void 0), [Ox]), (0, Dx.jsx)(rx.d, {
        showing: Ox,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sx || void 0 === Sx ? void 0 : Sx.content
      })
    }
    const Xx = new Map,
      Ix = new Set;

    function jx(xx, Hx) {
      Hx ? Xx.set(xx, Hx) : Xx.delete(xx);
      for (const Ox of Ix) Ox()
    }

    function Nx(xx) {
      let {
        placement: Hx = "bottom"
      } = xx;
      const Ox = (0, tx.useRef)(null);
      return (0, tx.useLayoutEffect)((() => {
        const xx = Ox.current;
        return jx(Hx, xx), () => {
          Xx.get(Hx) === xx && jx(Hx, null)
        }
      }), [Hx]), (0, Dx.jsx)("div", {
        ref: Ox,
        id: `clientGameHud-${Hx}`,
        style: {
          display: "contents"
        }
      })
    }

    function Ax(xx) {
      let {
        children: Hx,
        placement: Ox = "bottom"
      } = xx;
      const [rx, Kx] = (0, tx.useState)((() => {
        var xx;
        return null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null
      }));
      return (0, tx.useEffect)((() => {
        const xx = () => {
          var xx;
          Kx(null !== (xx = Xx.get(Ox)) && void 0 !== xx ? xx : null)
        };
        return Ix.add(xx), xx(), () => {
          Ix.delete(xx)
        }
      }), [Ox]), rx ? (0, Sx.createPortal)(Hx, rx) : null
    }
  },
  35970: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      d: () => hx
    });
    var rx = Ox(5638),
      Kx = Ox(5646);

    function hx(xx) {
      let {
        children: Hx,
        showing: Ox,
        globallyUniqueKey: hx,
        alwaysMountChildren: cx = !1,
        doGameplayStartStopOnShow: Jx = !0,
        keepsMovement: tx = !1
      } = xx;
      return (0, Kx.b)(!0, Ox, hx, tx), (0, rx.c)(Jx, Ox), Ox || cx ? Hx : null
    }
  },
  10186: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      c: () => hx,
      f: () => Kx
    });
    let rx = null;
    const Kx = function(xx) {
        const Hx = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return rx = Hx, () => {
          rx === Hx && (rx = null)
        }
      },
      hx = () => {
        var xx;
        return null !== (xx = rx) && void 0 !== xx && xx.canCycle() ? rx.cycle : null
      }
  },
  41900: (xx, Hx, Ox) => {
    Ox.r(Hx), Ox.d(Hx, {
      default: () => vx
    });
    const rx = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Kx = Ox(64),
      hx = Ox(40388),
      cx = Ox(409);
    const Jx = ["Basic", "Rare", "Super"];

    function tx(xx, Hx) {
      return `${"Basic"===Hx?"":`${Hx} `}${"Simple"===xx?"":`${xx} `}Lucky Block`
    }
    const Sx = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((xx => Jx.map((Hx => [tx(xx, Hx), {
      category: xx,
      rarity: Hx
    }])))));
    Sx.keys();

    function Dx(xx) {
      return Sx.get(xx)
    }
    const ox = "Obsidian",
      ix = ["Cobweb"],
      Xx = [...["Red", "Blue", "Green", "Yellow"].map((xx => `${(0,cx.Y)(xx)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", ox, ...ix];

    function Ix(xx) {
      return Xx.includes(xx)
    }
    var jx = Ox(730);

    function Nx(xx, Hx) {
      const Ox = Dx(xx);
      if (Ox) {
        const xx = Dx(Hx);
        if (!xx) return;
        const rx = Jx.length - 1 - Jx.indexOf(xx.rarity);
        return (xx.category === Ox.category ? 0 : 1) * Jx.length + rx
      }
      if (!Ix(xx)) return;
      if (Hx === xx) return 0;
      const rx = xx => Ix(xx) && !ix.includes(xx) && xx !== ox;
      return rx(xx) && rx(Hx) ? 1 : void 0
    }
    const Ax = [...Array.from({
      length: jx.s - jx.o
    }, ((xx, Hx) => jx.o + Hx)), ...Array.from({
      length: jx.o
    }, ((xx, Hx) => Hx))];
    class fx {
      constructor(xx) {
        this.inventory = xx, this.pending = new Map
      }
      onPlace(xx) {
        var Hx;
        const Ox = this.inventory.selectedSlot(),
          rx = this.inventory.itemAt(Ox);
        (null === rx || void 0 === rx ? void 0 : rx.name) === xx && (null !== (Hx = rx.amount) && void 0 !== Hx ? Hx : 1) <= 1 && Tx(xx) && this.pending.set(Ox, xx)
      }
      onDrop(xx, Hx) {
        Hx < jx.o && null === this.inventory.itemAt(Hx) && Tx(xx) && this.refill(Hx, xx)
      }
      xi() {
        const xx = [...this.pending];
        this.pending.clear();
        for (const [Hx, Ox] of xx) null === this.inventory.itemAt(Hx) && this.refill(Hx, Ox)
      }
      refill(xx, Hx) {
        const Ox = function(xx, Hx, Ox, rx) {
          let Kx, hx = 1 / 0;
          for (const cx of Ax) {
            if (cx === Hx) continue;
            const Jx = rx(cx);
            if (!Jx || cx < jx.o && Hx !== Ox) continue;
            const tx = Nx(xx, Jx.name);
            void 0 !== tx && tx < hx && (Kx = cx, hx = tx)
          }
          return Kx
        }(Hx, xx, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Ox && this.inventory.swap(xx, Ox)
      }
    }

    function Tx(xx) {
      return !!Dx(xx) || Ix(xx)
    }
    var ax = Ox(3663),
      Px = Ox(83),
      zx = Ox(1271),
      Wx = Ox.n(zx);
    const Yx = "Lucky Clover",
      Fx = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ux(xx) {
      return Fx[xx][0]
    }

    function dx(xx) {
      return Jx.filter((Hx => xx >= ux(Hx)))
    }
    var Gx = Ox(390),
      bx = Ox(3633),
      Mx = Ox(17),
      Qx = Ox(3906),
      mx = Ox(2302),
      sx = Ox(39046),
      nx = Ox(1641);
    var lx = Ox(1484);
    const ex = {
      Basic: cx.H.whiteUiText,
      Rare: cx.H.goldUiText,
      Super: cx.H.cyanUiText
    };
    let px = 1;

    function Ex() {
      const xx = (0, bx.k)("currencyAmounts"),
        Hx = null === xx || void 0 === xx ? void 0 : xx.Clovers;
      return !Hx || Hx.hidden ? null : (0, lx.jsx)(sx.d, {
        children: (0, lx.jsx)(Rx, {
          amount: Hx.amount
        })
      })
    }

    function Rx(xx) {
      var Hx, Ox, rx;
      let {
        amount: hx
      } = xx;
      const {
        openEverythingMenuName: tx
      } = (0, Mx.k)(["openEverythingMenuName"]), Sx = (0, Qx.e)(), [Dx, ox] = (0, Kx.useState)(hx), [ix, Xx] = (0, Kx.useState)(null), [Ix, jx] = (0, Kx.useState)(0), [Nx, Ax] = (0, Kx.useState)([]), fx = (0, Kx.useRef)(hx), Tx = (0, Kx.useRef)(!1), ax = (0, Kx.useRef)(null), zx = tx === Gx.m.SHOP;
      (0, Kx.useEffect)((() => {
        const xx = fx.current;
        if (fx.current = hx, hx <= xx || zx) return void ox(hx);
        const Hx = Sx || Nx.length > 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : (Ox = hx - xx, rx = !Tx.current, Ox <= 0 || !rx && Ox < 40 ? 0 : Math.min(4, Math.ceil(Ox / 30)));
        var Ox, rx;
        if (Tx.current = !0, dx(hx).length > dx(xx).length && jx(px++), Hx > 0) {
          const xx = [];
          for (let Ox = 0; Ox < Hx; Ox++) xx.push({
            id: px++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Ox
          });
          Ax((Hx => [...Hx, ...xx]))
        }
        const Kx = Hx > 0 ? 600 : 0;
        Xx({
          id: px++,
          delayMs: Kx
        });
        const Jx = performance.now() + Kx;
        let tx = 0;
        const Dx = Hx => {
          const Ox = cx.b.clamp((Hx - Jx) / 600, 0, 1);
          ox(Math.round(xx + (hx - xx) * Ox)), Ox < 1 && (tx = requestAnimationFrame(Dx))
        };
        return tx = requestAnimationFrame(Dx), () => {
          cancelAnimationFrame(tx)
        }
      }), [hx, zx]);
      const Fx = function(xx) {
          var Hx;
          const Ox = null !== (Hx = Jx.find((Hx => xx < ux(Hx)))) && void 0 !== Hx ? Hx : "Super";
          return {
            rarity: Ox,
            progress: cx.b.clamp(xx / ux(Ox), 0, 1)
          }
        }(Dx),
        bx = dx(Dx).at(-1);
      return (0, lx.jsxs)(lx.Fragment, {
        children: [(0, lx.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, lx.jsxs)("div", {
            className: Wx()("LuckyCloverWallet", {
              Capped: bx && "Basic" !== bx
            }),
            style: bx && {
              "--luckyTierColour": ex[bx]
            },
            children: [(0, lx.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Fx.progress})`
              }
            }), Ix > 0 && (0, lx.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Hx=null===ix||void 0===ix?void 0:ix.delayMs)&&void 0!==Hx?Hx:0}ms`
              }
            }, Ix), (0, lx.jsx)("div", {
              ref: ax,
              className: Wx()("LuckyCloverWalletIcon", ix && "Bounce"),
              style: {
                animationDelay: `${null!==(rx=null===ix||void 0===ix?void 0:ix.delayMs)&&void 0!==rx?rx:0}ms`
              },
              children: (0, lx.jsx)(mx.b, {
                itemName: Yx,
                amount: 0
              })
            }, null !== (Ox = null === ix || void 0 === ix ? void 0 : ix.id) && void 0 !== Ox ? Ox : 0), (0, lx.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Dx
            }), bx && (0, lx.jsx)(nx.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Px.createPortal)(Nx.map((xx => (0, lx.jsx)(Ux, {
          flyer: xx,
          target: ax,
          onDone: () => {
            Ax((Hx => Hx.filter((Hx => Hx.id !== xx.id))))
          }
        }, xx.id))), document.body)]
      })
    }

    function Ux(xx) {
      let {
        flyer: Hx,
        target: Ox,
        onDone: rx
      } = xx;
      const hx = (0, Kx.useRef)(null);
      return (0, Kx.useEffect)((() => {
        var xx;
        const Kx = null === (xx = Ox.current) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
        if (!hx.current || !Kx) return void rx();
        const {
          x: cx,
          y: Jx
        } = Hx, tx = cx + 140 * (Math.random() - .5), Sx = Jx - 30 - 40 * Math.random(), Dx = hx.current.animate([{
          transform: `translate(${cx}px, ${Jx}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${tx}px, ${Sx}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Kx.left}px, ${Kx.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Hx.delayMs,
          fill: "backwards"
        });
        return Dx.onfinish = rx, () => {
          Dx.cancel()
        }
      }), []), (0, lx.jsx)("div", {
        ref: hx,
        className: "LuckyCloverFlying",
        children: (0, lx.jsx)(mx.b, {
          itemName: Yx,
          amount: 0
        })
      })
    }
    var qx = Ox(21);
    const Lx = "luckyGearUpgradeView",
      Vx = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function wx(xx) {
      var Hx;
      return null !== (Hx = Vx[xx.split(" ")[0]]) && void 0 !== Hx ? Hx : "#e07bff"
    }
    class Bx {
      constructor(xx, Hx) {
        this.selectedSlot = xx, this.itemAt = Hx, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      ko(xx) {
        let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Ox, rx, Kx] of xx) this.rings.push({
          id: this.nextId++,
          slot: Ox,
          colour: wx(Kx),
          until: Hx + 1200
        }), Ox !== this.selectedSlot() && this.unseen.set(Ox, {
          from: rx,
          to: Kx
        });
        this.ao()
      }
      xi() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Hx = this.rings.filter((Hx => Hx.until > xx));
        let Ox = Hx.length !== this.rings.length;
        this.rings = Hx;
        for (const [rx, {
            from: Kx,
            to: hx
          }] of this.unseen) {
          const xx = this.itemAt(rx);
          (rx === this.selectedSlot() || xx !== hx && xx !== Kx) && (this.unseen.delete(rx), Ox = !0)
        }
        Ox && this.ao()
      }
      ao() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, qx.j.ao(Lx, this.view)
      }
    }
    var Zx = Ox(1770);

    function gx(xx) {
      return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
    }

    function Cx(xx) {
      let {
        ring: Hx
      } = xx;
      const [Ox, rx] = (0, Kx.useState)(null);
      return (0, Kx.useLayoutEffect)((() => {
        var xx, Ox;
        rx(null !== (xx = null === (Ox = gx(Hx.slot)) || void 0 === Ox ? void 0 : Ox.getBoundingClientRect()) && void 0 !== xx ? xx : null)
      }), [Hx]), Ox ? (0, lx.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Ox.left,
          top: Ox.top,
          width: Ox.width,
          height: Ox.height,
          "--ringColour": Hx.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function kx(xx) {
      let {
        slot: Hx
      } = xx;
      const [Ox, rx] = (0, Kx.useState)(null);
      return (0, Kx.useLayoutEffect)((() => {
        const xx = new MutationObserver((() => {
          Kx()
        }));
        let Ox = null;
        const Kx = () => {
          var Kx, hx;
          const cx = null !== (Kx = null !== (hx = document.querySelector(".BottomMiddleElements")) && void 0 !== hx ? hx : document.querySelector(".InGameUi")) && void 0 !== Kx ? Kx : document.body;
          cx !== Ox && (xx.disconnect(), xx.observe(cx, {
            childList: !0,
            subtree: !0
          }), Ox = cx), rx(gx(Hx))
        };
        return Kx(), () => {
          xx.disconnect()
        }
      }), [Hx]), Ox ? (0, Px.createPortal)((0, lx.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Ox) : null
    }

    function yx(xx) {
      let {
        controller: Hx
      } = xx;
      const Ox = (0, Zx.i)(Lx, Hx.getView());
      return (0, lx.jsxs)(lx.Fragment, {
        children: [Ox.rings.map((xx => (0, lx.jsx)(Cx, {
          ring: xx
        }, xx.id))), Ox.unseenSlots.map((xx => (0, lx.jsx)(kx, {
          slot: xx
        }, xx)))]
      })
    }
    const vx = function(xx, Hx, Ox, cx) {
      let Jx, {
          localPlayerId: tx
        } = cx,
        Sx = null;
      const Dx = new fx({
          itemAt: xx => Jx.getItemSlot(tx, xx),
          selectedSlot: () => Jx.getSelectedInventorySlotI(tx),
          swap: (xx, Hx) => {
            Jx.swapInventorySlots(xx, Hx)
          }
        }),
        ox = new Bx((() => Jx.getSelectedInventorySlotI(tx)), (xx => {
          var Hx;
          return null === (Hx = Jx.getItemSlot(tx, xx)) || void 0 === Hx ? void 0 : Hx.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, hx.b)()
        },
        onCreate: xx => {
          Jx = xx, Sx = (0, ax.L)((0, Kx.createElement)(Kx.Fragment, null, (0, Kx.createElement)(Ex), (0, Kx.createElement)(yx, {
            controller: ox
          })))
        },
        onClose: () => {
          var xx;
          null === (xx = Sx) || void 0 === xx || xx()
        },
        xi: () => {
          Dx.xi(), ox.xi()
        },
        onReceivedMessageFromServer: (xx, Hx) => {
          "luckyGearUpgrade" === xx && ox.ko(Hx)
        },
        onPlayerChangeBlock: (xx, Hx, Ox, rx, Kx, hx) => {
          "Air" !== hx && Dx.onPlace(hx)
        },
        onPlayerDropItem: (xx, Hx, Ox, rx) => {
          Dx.onDrop(Hx, rx)
        },
        onPlayerAltAction: (xx, Hx, Ox, Kx, hx, cx) => {
          if (!cx || "Mesh" !== Jx.getEntityType(cx)) return;
          const tx = Jx.getEntityName(cx),
            Sx = Object.values(rx).find((xx => xx.name === tx));
          Sx && Jx.openShop(xx, !1, Sx.shopTab)
        }
      }
    }
  },
  40388: (xx, Hx, Ox) => {
    Ox.d(Hx, {
      b: () => Jx
    });
    var rx = Ox(409),
      Kx = Ox(39278),
      hx = Ox(5570);
    const cx = ["Leaf Bed", "_Leaf Bed Head", ...rx.Jc.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];

    function Jx() {
      let xx;
      return {
        onCreate(Hx) {
          xx = Hx
        },
        altVetoBlocks: cx,
        onPlayerAttemptAltAction(Hx, Ox, rx, cx, Jx, tx) {
          var Sx;
          if ((0, Kx.c)(xx.getMetaInfo(Jx).rootName) && !xx.isEntityInteractable(tx) && (0, hx.e)(null === (Sx = xx.Vrx(Hx)) || void 0 === Sx ? void 0 : Sx.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  39278: (xx, Hx, Ox) => {
    function rx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Kx(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !rx(xx)
    }

    function hx(xx) {
      return xx.includes(" Strongbed")
    }

    function cx(xx) {
      return rx(xx) || Kx(xx) || hx(xx)
    }
    Ox.d(Hx, {
      c: () => cx,
      d: () => rx,
      h: () => hx,
      i: () => Kx
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);