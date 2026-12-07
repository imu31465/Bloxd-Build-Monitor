export const id = 24;
export const ids = [24];
export const modules = {
  40193: (xx, px, gx) => {
    gx.d(px, {
      c: () => Ix,
      g: () => vx,
      i: () => wx,
      l: () => Yx,
      p: () => ax,
      r: () => dx,
      s: () => cx
    });
    var Zx = gx(36926),
      Px = gx(3903),
      Ux = gx(3911),
      bx = gx(11056),
      Fx = gx(1764),
      fx = gx(39751),
      zx = gx(74),
      kx = gx(92),
      sx = gx(1526);

    function ax() {
      var xx;
      return (0, Fx.h)(Px.i, (0, Px.E)()), (0, sx.jsx)(sx.Fragment, {
        children: null === (xx = (0, Px.E)()) || void 0 === xx ? void 0 : xx.content
      })
    }

    function wx(xx) {
      var px;
      let {
        show: gx
      } = xx;
      (0, Fx.h)(Px.i, (0, Px.E)());
      const fx = null === (px = (0, Px.E)()) || void 0 === px ? void 0 : px.menu;
      return (0, zx.useEffect)((() => {
        var xx;
        gx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, Ux.o)())
      }), [gx, fx]), (0, zx.useEffect)((() => gx ? (0, bx.f)(Ux.r, Ux.c) : void 0), [gx]), (0, sx.jsx)(Zx.b, {
        showing: gx,
        globallyUniqueKey: "clientGameMenu",
        children: null === fx || void 0 === fx ? void 0 : fx.content
      })
    }
    const Nx = new Map;

    function lx(xx) {
      let px = Nx.get(xx);
      return px || (px = new fx.d, Nx.set(xx, px)), px
    }

    function Ix(xx) {
      let {
        placement: px = "bottom"
      } = xx;
      const gx = (0, zx.useRef)(null);
      return (0, zx.useLayoutEffect)((() => lx(px).claim(gx.current)), [px]), (0, sx.jsx)("div", {
        ref: gx,
        id: `clientGameHud-${px}`,
        style: {
          display: "contents"
        }
      })
    }

    function cx(xx) {
      return (0, fx.g)(lx(xx))
    }

    function vx(xx) {
      let {
        children: px,
        placement: gx = "bottom"
      } = xx;
      const Zx = cx(gx);
      return Zx ? (0, kx.createPortal)(px, Zx) : null
    }
    const dx = new fx.d;

    function Yx() {
      const xx = (0, fx.g)(dx);
      return (0, sx.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === xx ? void 0 : {
          "--top-hud-floor": `${xx}px`
        },
        children: (0, sx.jsx)(Ix, {
          placement: "topCentre"
        })
      })
    }
  },
  36926: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux
    });
    var Zx = gx(6098),
      Px = gx(6105);

    function Ux(xx) {
      let {
        children: px,
        showing: gx,
        globallyUniqueKey: Ux,
        alwaysMountChildren: bx = !1,
        doGameplayStartStopOnShow: Fx = !0,
        keepsMovement: fx = !1
      } = xx;
      return (0, Px.b)(!0, gx, Ux, fx), (0, Zx.c)(Fx, gx), gx || bx ? px : null
    }
  },
  11056: (xx, px, gx) => {
    gx.d(px, {
      b: () => Ux,
      f: () => Px
    });
    let Zx = null;
    const Px = function(xx) {
        const px = {
          cycle: xx,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Zx = px, () => {
          Zx === px && (Zx = null)
        }
      },
      Ux = () => {
        var xx;
        return null !== (xx = Zx) && void 0 !== xx && xx.canCycle() ? Zx.cycle : null
      }
  },
  43360: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      default: () => xp
    });
    const Zx = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Px = gx(74),
      Ux = gx(41664),
      bx = gx(488);
    const Fx = ["Basic", "Rare", "Super"];

    function fx(xx, px) {
      return `${"Basic"===px?"":`${px} `}${"Simple"===xx?"":`${xx} `}Lucky Block`
    }
    const zx = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((xx => Fx.map((px => [fx(xx, px), {
      category: xx,
      rarity: px
    }])))));
    zx.keys();

    function kx(xx) {
      return zx.get(xx)
    }
    const sx = "Obsidian",
      ax = ["Cobweb"],
      wx = [...["Red", "Blue", "Green", "Yellow"].map((xx => `${(0,bx.S)(xx)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", sx, ...ax];

    function Nx(xx) {
      return wx.includes(xx)
    }
    var lx = gx(757);

    function Ix(xx, px) {
      const gx = kx(xx);
      if (gx) {
        const xx = kx(px);
        if (!xx) return;
        const Zx = Fx.length - 1 - Fx.indexOf(xx.rarity);
        return (xx.category === gx.category ? 0 : 1) * Fx.length + Zx
      }
      if (!Nx(xx)) return;
      if (px === xx) return 0;
      const Zx = xx => Nx(xx) && !ax.includes(xx) && xx !== sx;
      return Zx(xx) && Zx(px) ? 1 : void 0
    }
    const cx = [...Array.from({
      length: lx.s - lx.r
    }, ((xx, px) => lx.r + px)), ...Array.from({
      length: lx.r
    }, ((xx, px) => px))];
    class vx {
      constructor(xx) {
        this.inventory = xx, this.pending = new Map
      }
      onPlace(xx) {
        var px;
        const gx = this.inventory.selectedSlot(),
          Zx = this.inventory.itemAt(gx);
        (null === Zx || void 0 === Zx ? void 0 : Zx.name) === xx && (null !== (px = Zx.amount) && void 0 !== px ? px : 1) <= 1 && dx(xx) && this.pending.set(gx, xx)
      }
      onDrop(xx, px) {
        px < lx.r && null === this.inventory.itemAt(px) && dx(xx) && this.refill(px, xx)
      }
      Hs() {
        const xx = [...this.pending];
        this.pending.clear();
        for (const [px, gx] of xx) null === this.inventory.itemAt(px) && this.refill(px, gx)
      }
      refill(xx, px) {
        const gx = function(xx, px, gx, Zx) {
          let Px, Ux = 1 / 0;
          for (const bx of cx) {
            if (bx === px) continue;
            const Fx = Zx(bx);
            if (!Fx || bx < lx.r && px !== gx) continue;
            const fx = Ix(xx, Fx.name);
            void 0 !== fx && fx < Ux && (Px = bx, Ux = fx)
          }
          return Px
        }(px, xx, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== gx && this.inventory.swap(xx, gx)
      }
    }

    function dx(xx) {
      return !!kx(xx) || Nx(xx)
    }
    var Yx = gx(3903),
      qx = gx(92),
      hx = gx(1352),
      nx = gx.n(hx);
    const ox = "Lucky Clover",
      Lx = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Tx(xx) {
      return Lx[xx][0]
    }

    function Cx(xx) {
      return Fx.filter((px => xx >= Tx(px)))
    }
    var Hx = gx(475),
      Bx = gx(3876),
      ex = gx(24),
      Xx = gx(4667),
      yx = gx(2556),
      Dx = gx(40193),
      Jx = gx(1693);
    var Qx = gx(4473),
      Kx = gx(1526);
    const Wx = {
      Basic: bx.I.whiteUiText,
      Rare: bx.I.goldUiText,
      Super: bx.I.cyanUiText
    };
    let tx = 1;

    function Ox() {
      const xx = (0, Bx.p)("currencyAmounts"),
        px = null === xx || void 0 === xx ? void 0 : xx.Clovers;
      return !px || px.hidden ? null : (0, Kx.jsx)(Dx.g, {
        children: (0, Kx.jsx)(Vx, {
          amount: px.amount
        })
      })
    }

    function Vx(xx) {
      var px, gx, Zx;
      let {
        amount: Ux
      } = xx;
      const {
        openEverythingMenuName: fx
      } = (0, ex.p)(["openEverythingMenuName"]), zx = (0, Xx.c)(), [kx, sx] = (0, Px.useState)(Ux), [ax, wx] = (0, Px.useState)(null), [Nx, lx] = (0, Px.useState)(0), [Ix, cx] = (0, Px.useState)([]), vx = (0, Px.useRef)(Ux), dx = (0, Px.useRef)(!1), Yx = (0, Px.useRef)(null), hx = fx === Hx.k.SHOP;
      (0, Px.useEffect)((() => {
        const xx = vx.current;
        if (vx.current = Ux, Ux <= xx || hx) return void sx(Ux);
        const px = zx || Ix.length > 0 || (0, Qx.e)() ? 0 : (gx = Ux - xx, Zx = !dx.current, gx <= 0 || !Zx && gx < 40 ? 0 : Math.min(4, Math.ceil(gx / 30)));
        var gx, Zx;
        if (dx.current = !0, Cx(Ux).length > Cx(xx).length && lx(tx++), px > 0) {
          const xx = [];
          for (let gx = 0; gx < px; gx++) xx.push({
            id: tx++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * gx
          });
          cx((px => [...px, ...xx]))
        }
        const Px = px > 0 ? 600 : 0;
        wx({
          id: tx++,
          delayMs: Px
        });
        const Fx = performance.now() + Px;
        let fx = 0;
        const kx = px => {
          const gx = bx.d.clamp((px - Fx) / 600, 0, 1);
          sx(Math.round(xx + (Ux - xx) * gx)), gx < 1 && (fx = requestAnimationFrame(kx))
        };
        return fx = requestAnimationFrame(kx), () => {
          cancelAnimationFrame(fx)
        }
      }), [Ux, hx]);
      const Lx = function(xx) {
          var px;
          const gx = null !== (px = Fx.find((px => xx < Tx(px)))) && void 0 !== px ? px : "Super";
          return {
            rarity: gx,
            progress: bx.d.clamp(xx / Tx(gx), 0, 1)
          }
        }(kx),
        Bx = Cx(kx).at(-1);
      return (0, Kx.jsxs)(Kx.Fragment, {
        children: [(0, Kx.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Kx.jsxs)("div", {
            className: nx()("LuckyCloverWallet", {
              Capped: Bx && "Basic" !== Bx
            }),
            style: Bx && {
              "--luckyTierColour": Wx[Bx]
            },
            children: [(0, Kx.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Lx.progress})`
              }
            }), Nx > 0 && (0, Kx.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(px=null===ax||void 0===ax?void 0:ax.delayMs)&&void 0!==px?px:0}ms`
              }
            }, Nx), (0, Kx.jsx)("div", {
              ref: Yx,
              className: nx()("LuckyCloverWalletIcon", ax && "Bounce"),
              style: {
                animationDelay: `${null!==(Zx=null===ax||void 0===ax?void 0:ax.delayMs)&&void 0!==Zx?Zx:0}ms`
              },
              children: (0, Kx.jsx)(yx.d, {
                itemName: ox,
                amount: 0
              })
            }, null !== (gx = null === ax || void 0 === ax ? void 0 : ax.id) && void 0 !== gx ? gx : 0), (0, Kx.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: kx
            }), Bx && (0, Kx.jsx)(Jx.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, qx.createPortal)(Ix.map((xx => (0, Kx.jsx)(Mx, {
          flyer: xx,
          target: Yx,
          onDone: () => {
            cx((px => px.filter((px => px.id !== xx.id))))
          }
        }, xx.id))), document.body)]
      })
    }

    function Mx(xx) {
      let {
        flyer: px,
        target: gx,
        onDone: Zx
      } = xx;
      const Ux = (0, Px.useRef)(null);
      return (0, Px.useEffect)((() => {
        var xx;
        const Px = null === (xx = gx.current) || void 0 === xx ? void 0 : xx.getBoundingClientRect();
        if (!Ux.current || !Px) return void Zx();
        const {
          x: bx,
          y: Fx
        } = px, fx = bx + 140 * (Math.random() - .5), zx = Fx - 30 - 40 * Math.random(), kx = Ux.current.animate([{
          transform: `translate(${bx}px, ${Fx}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${fx}px, ${zx}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Px.left}px, ${Px.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: px.delayMs,
          fill: "backwards"
        });
        return kx.onfinish = Zx, () => {
          kx.cancel()
        }
      }), []), (0, Kx.jsx)("div", {
        ref: Ux,
        className: "LuckyCloverFlying",
        children: (0, Kx.jsx)(yx.d, {
          itemName: ox,
          amount: 0
        })
      })
    }
    var Gx = gx(32);
    const Sx = "luckyGearUpgradeView",
      ux = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function ix(xx) {
      var px;
      return null !== (px = ux[xx.split(" ")[0]]) && void 0 !== px ? px : "#e07bff"
    }
    class rx {
      constructor(xx, px) {
        this.selectedSlot = xx, this.itemAt = px, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Ls(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [gx, Zx, Px] of xx) this.rings.push({
          id: this.nextId++,
          slot: gx,
          colour: ix(Px),
          until: px + 1200
        }), gx !== this.selectedSlot() && this.unseen.set(gx, {
          from: Zx,
          to: Px
        });
        this.Ak()
      }
      Hs() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const px = this.rings.filter((px => px.until > xx));
        let gx = px.length !== this.rings.length;
        this.rings = px;
        for (const [Zx, {
            from: Px,
            to: Ux
          }] of this.unseen) {
          const xx = this.itemAt(Zx);
          (Zx === this.selectedSlot() || xx !== Ux && xx !== Px) && (this.unseen.delete(Zx), gx = !0)
        }
        gx && this.Ak()
      }
      Ak() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Gx.m.Ak(Sx, this.view)
      }
    }
    var mx = gx(1764),
      Ex = gx(43310);

    function jx(xx) {
      let {
        ring: px
      } = xx;
      const [gx, Zx] = (0, Px.useState)(null);
      return (0, Px.useLayoutEffect)((() => {
        var xx, gx;
        Zx(null !== (xx = null === (gx = (0, Ex.c)(px.slot)) || void 0 === gx ? void 0 : gx.getBoundingClientRect()) && void 0 !== xx ? xx : null)
      }), [px]), gx ? (0, Kx.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: gx.left,
          top: gx.top,
          width: gx.width,
          height: gx.height,
          "--ringColour": px.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Rx(xx) {
      let {
        slot: px
      } = xx;
      const [gx, Zx] = (0, Px.useState)(null);
      return (0, Px.useLayoutEffect)((() => {
        const xx = new MutationObserver((() => {
          Px()
        }));
        let gx = null;
        const Px = () => {
          var Px, Ux;
          const bx = null !== (Px = null !== (Ux = document.querySelector(".BottomMiddleElements")) && void 0 !== Ux ? Ux : document.querySelector(".InGameUi")) && void 0 !== Px ? Px : document.body;
          bx !== gx && (xx.disconnect(), xx.observe(bx, {
            childList: !0,
            subtree: !0
          }), gx = bx), Zx((0, Ex.c)(px))
        };
        return Px(), () => {
          xx.disconnect()
        }
      }), [px]), gx ? (0, qx.createPortal)((0, Kx.jsx)("div", {
        className: "LuckyGearUnseen"
      }), gx) : null
    }

    function Ax(xx) {
      let {
        controller: px
      } = xx;
      const gx = (0, mx.h)(Sx, px.getView());
      return (0, Kx.jsxs)(Kx.Fragment, {
        children: [gx.rings.map((xx => (0, Kx.jsx)(jx, {
          ring: xx
        }, xx.id))), gx.unseenSlots.map((xx => (0, Kx.jsx)(Rx, {
          slot: xx
        }, xx)))]
      })
    }
    const xp = function(xx, px, gx, bx) {
      let Fx, {
          localPlayerId: fx
        } = bx,
        zx = null;
      const kx = new vx({
          itemAt: xx => Fx.getItemSlot(fx, xx),
          selectedSlot: () => Fx.getSelectedInventorySlotI(fx),
          swap: (xx, px) => {
            Fx.swapInventorySlots(xx, px)
          }
        }),
        sx = new rx((() => Fx.getSelectedInventorySlotI(fx)), (xx => {
          var px;
          return null === (px = Fx.getItemSlot(fx, xx)) || void 0 === px ? void 0 : px.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Ux.e)()
        },
        onCreate: xx => {
          Fx = xx, zx = (0, Yx.W)((0, Px.createElement)(Px.Fragment, null, (0, Px.createElement)(Ox), (0, Px.createElement)(Ax, {
            controller: sx
          })))
        },
        onClose: () => {
          var xx;
          null === (xx = zx) || void 0 === xx || xx()
        },
        Hs: () => {
          kx.Hs(), sx.Hs()
        },
        onReceivedMessageFromServer: (xx, px) => {
          "luckyGearUpgrade" === xx && sx.Ls(px)
        },
        onPlayerChangeBlock: (xx, px, gx, Zx, Px, Ux) => {
          "Air" !== Ux && kx.onPlace(Ux)
        },
        onPlayerDropItem: (xx, px, gx, Zx) => {
          kx.onDrop(px, Zx)
        },
        onPlayerAltAction: (xx, px, gx, Px, Ux, bx) => {
          if (!bx || "Mesh" !== Fx.getEntityType(bx)) return;
          const fx = Fx.getEntityName(bx),
            zx = Object.values(Zx).find((xx => xx.name === fx));
          zx && Fx.openShop(xx, !1, zx.shopTab)
        }
      }
    }
  },
  41664: (xx, px, gx) => {
    gx.d(px, {
      e: () => Fx
    });
    var Zx = gx(488),
      Px = gx(40496),
      Ux = gx(6044);
    const bx = ["Leaf Bed", "_Leaf Bed Head", ...Zx._c.flatMap((xx => [`${xx} Bed`, `_${xx} Bed Head`, `${xx} Strongbed`, `_${xx} Strongbed Head`]))];

    function Fx() {
      let xx;
      return {
        onCreate(px) {
          xx = px
        },
        altVetoBlocks: bx,
        onPlayerAttemptAltAction(px, gx, Zx, bx, Fx, fx) {
          var zx;
          if ((0, Px.c)(xx.getMetaInfo(Fx).rootName) && !xx.isEntityInteractable(fx) && (0, Ux.d)(null === (zx = xx.GPx(px)) || void 0 === zx ? void 0 : zx.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43310: (xx, px, gx) => {
    function Zx(xx) {
      return document.querySelector(`.HotBar [data-inven-idx="${xx}"]`)
    }
    gx.d(px, {
      c: () => Zx
    })
  },
  39751: (xx, px, gx) => {
    gx.d(px, {
      d: () => Px,
      g: () => Ux
    });
    var Zx = gx(74);
    class Px {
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

    function Ux(xx) {
      const [px, gx] = (0, Zx.useState)((() => xx.get()));
      return (0, Zx.useEffect)((() => (gx(xx.get()), xx.subscribe((() => {
        gx(xx.get())
      })))), [xx]), px
    }
  },
  40496: (xx, px, gx) => {
    function Zx(xx) {
      return xx.includes("Leaf Bed")
    }

    function Px(xx) {
      return / Bed(?: Head)?(?:\||$)/.test(xx) && !Zx(xx)
    }

    function Ux(xx) {
      return xx.includes(" Strongbed")
    }

    function bx(xx) {
      return Zx(xx) || Px(xx) || Ux(xx)
    }
    gx.d(px, {
      c: () => bx,
      g: () => Zx,
      j: () => Ux,
      m: () => Px
    })
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);