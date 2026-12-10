export const id = 25;
export const ids = [25];
export const modules = {
  40486: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Ur,
      d: () => Dr,
      h: () => Er,
      j: () => Kr,
      k: () => Sr,
      n: () => pr,
      r: () => zr
    });
    var mr = or(37380),
      xr = or(3976),
      Vr = or(3978),
      Zr = or(11231),
      dr = or(1725),
      Rr = or(40055),
      gr = or(68),
      Xr = or(79),
      nr = or(1425);

    function Sr() {
      var rr;
      return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
        children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function Er(rr) {
      var Wr;
      let {
        show: or
      } = rr;
      (0, dr.i)(xr.h, (0, xr.y)());
      const Rr = null === (Wr = (0, xr.y)()) || void 0 === Wr ? void 0 : Wr.menu;
      return (0, gr.useEffect)((() => {
        var rr;
        or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
      }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
        showing: or,
        globallyUniqueKey: "clientGameMenu",
        children: null === Rr || void 0 === Rr ? void 0 : Rr.content
      })
    }
    const Br = new Map;

    function Nr(rr) {
      let Wr = Br.get(rr);
      return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
    }

    function Ur(rr) {
      let {
        placement: Wr = "bottom"
      } = rr;
      const or = (0, gr.useRef)(null);
      return (0, gr.useLayoutEffect)((() => Nr(Wr).claim(or.current)), [Wr]), (0, nr.jsx)("div", {
        ref: or,
        id: `clientGameHud-${Wr}`,
        style: {
          display: "contents"
        }
      })
    }

    function zr(rr) {
      return (0, Rr.h)(Nr(rr))
    }

    function Dr(rr) {
      let {
        children: Wr,
        placement: or = "bottom"
      } = rr;
      const mr = zr(or);
      return mr ? (0, Xr.createPortal)(Wr, mr) : null
    }
    const pr = new Rr.d;

    function Kr() {
      const rr = (0, Rr.h)(pr);
      return (0, nr.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === rr ? void 0 : {
          "--top-hud-floor": `${rr}px`
        },
        children: (0, nr.jsx)(Ur, {
          placement: "topCentre"
        })
      })
    }
  },
  37380: (rr, Wr, or) => {
    or.d(Wr, {
      b: () => Vr
    });
    var mr = or(6273),
      xr = or(6278);

    function Vr(rr) {
      let {
        children: Wr,
        showing: or,
        globallyUniqueKey: Vr,
        alwaysMountChildren: Zr = !1,
        doGameplayStartStopOnShow: dr = !0,
        keepsMovement: Rr = !1
      } = rr;
      return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
    }
  },
  42503: (rr, Wr, or) => {
    function mr(rr) {
      return "CubeBlock" === rr || "SlabBlock" === rr || "StairsBlock" === rr
    }

    function xr(rr) {
      return mr(rr) || "TwoDBlock" === rr
    }
    or.d(Wr, {
      e: () => mr,
      f: () => xr
    })
  },
  11231: (rr, Wr, or) => {
    or.d(Wr, {
      c: () => Vr,
      f: () => xr
    });
    let mr = null;
    const xr = function(rr) {
        const Wr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return mr = Wr, () => {
          mr === Wr && (mr = null)
        }
      },
      Vr = () => {
        var rr;
        return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
      }
  },
  64421: (rr, Wr, or) => {
    or.r(Wr), or.d(Wr, {
      default: () => rW
    });
    const mr = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var xr = or(68),
      Vr = or(63936),
      Zr = or(423);
    const dr = ["Basic", "Rare", "Super"];

    function Rr(rr, Wr) {
      return `${"Basic"===Wr?"":`${Wr} `}${"Simple"===rr?"":`${rr} `}Lucky Block`
    }
    const gr = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((rr => dr.map((Wr => [Rr(rr, Wr), {
      category: rr,
      rarity: Wr
    }])))));
    gr.keys();

    function Xr(rr) {
      return gr.get(rr)
    }
    const nr = "Obsidian",
      Sr = ["Cobweb"],
      Er = [...["Red", "Blue", "Green", "Yellow"].map((rr => `${(0,Zr._)(rr)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", nr, ...Sr];

    function Br(rr) {
      return Er.includes(rr)
    }
    var Nr = or(699);

    function Ur(rr, Wr) {
      const or = Xr(rr);
      if (or) {
        const rr = Xr(Wr);
        if (!rr) return;
        const mr = dr.length - 1 - dr.indexOf(rr.rarity);
        return (rr.category === or.category ? 0 : 1) * dr.length + mr
      }
      if (!Br(rr)) return;
      if (Wr === rr) return 0;
      const mr = rr => Br(rr) && !Sr.includes(rr) && rr !== nr;
      return mr(rr) && mr(Wr) ? 1 : void 0
    }
    const zr = [...Array.from({
      length: Nr.h - Nr.g
    }, ((rr, Wr) => Nr.g + Wr)), ...Array.from({
      length: Nr.g
    }, ((rr, Wr) => Wr))];
    class Dr {
      constructor(rr) {
        this.inventory = rr, this.pending = new Map
      }
      onPlace(rr) {
        var Wr;
        const or = this.inventory.selectedSlot(),
          mr = this.inventory.itemAt(or);
        (null === mr || void 0 === mr ? void 0 : mr.name) === rr && (null !== (Wr = mr.amount) && void 0 !== Wr ? Wr : 1) <= 1 && pr(rr) && this.pending.set(or, rr)
      }
      onDrop(rr, Wr) {
        Wr < Nr.g && null === this.inventory.itemAt(Wr) && pr(rr) && this.refill(Wr, rr)
      }
      yn() {
        const rr = [...this.pending];
        this.pending.clear();
        for (const [Wr, or] of rr) null === this.inventory.itemAt(Wr) && this.refill(Wr, or)
      }
      refill(rr, Wr) {
        const or = function(rr, Wr, or, mr) {
          let xr, Vr = 1 / 0;
          for (const Zr of zr) {
            if (Zr === Wr) continue;
            const dr = mr(Zr);
            if (!dr || Zr < Nr.g && Wr !== or) continue;
            const Rr = Ur(rr, dr.name);
            void 0 !== Rr && Rr < Vr && (xr = Zr, Vr = Rr)
          }
          return xr
        }(Wr, rr, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== or && this.inventory.swap(rr, or)
      }
    }

    function pr(rr) {
      return !!Xr(rr) || Br(rr)
    }
    var Kr = or(3976),
      Lr = or(79),
      lr = or(1247),
      Qr = or.n(lr);
    const Fr = "Lucky Clover",
      ar = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Cr(rr) {
      return ar[rr][0]
    }

    function Ar(rr) {
      return dr.filter((Wr => rr >= Cr(Wr)))
    }
    var fr = or(412),
      wr = or(3951),
      Or = or(20),
      kr = or(4869),
      hr = or(2439),
      cr = or(40486),
      br = or(1644);
    var Gr = or(4575),
      tr = or(1425);
    const er = {
      Basic: Zr.E.whiteUiText,
      Rare: Zr.E.goldUiText,
      Super: Zr.E.cyanUiText
    };
    let Ir = 1;

    function vr() {
      const rr = (0, wr.n)("currencyAmounts"),
        Wr = null === rr || void 0 === rr ? void 0 : rr.Clovers;
      return !Wr || Wr.hidden ? null : (0, tr.jsx)(cr.d, {
        children: (0, tr.jsx)(Mr, {
          amount: Wr.amount
        })
      })
    }

    function Mr(rr) {
      var Wr, or, mr;
      let {
        amount: Vr
      } = rr;
      const {
        openEverythingMenuName: Rr
      } = (0, Or.s)(["openEverythingMenuName"]), gr = (0, kr.d)(), [Xr, nr] = (0, xr.useState)(Vr), [Sr, Er] = (0, xr.useState)(null), [Br, Nr] = (0, xr.useState)(0), [Ur, zr] = (0, xr.useState)([]), Dr = (0, xr.useRef)(Vr), pr = (0, xr.useRef)(!1), Kr = (0, xr.useRef)(null), lr = Rr === fr.o.SHOP;
      (0, xr.useEffect)((() => {
        const rr = Dr.current;
        if (Dr.current = Vr, Vr <= rr || lr) return void nr(Vr);
        const Wr = gr || Ur.length > 0 || (0, Gr.e)() ? 0 : (or = Vr - rr, mr = !pr.current, or <= 0 || !mr && or < 40 ? 0 : Math.min(4, Math.ceil(or / 30)));
        var or, mr;
        if (pr.current = !0, Ar(Vr).length > Ar(rr).length && Nr(Ir++), Wr > 0) {
          const rr = [];
          for (let or = 0; or < Wr; or++) rr.push({
            id: Ir++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * or
          });
          zr((Wr => [...Wr, ...rr]))
        }
        const xr = Wr > 0 ? 600 : 0;
        Er({
          id: Ir++,
          delayMs: xr
        });
        const dr = performance.now() + xr;
        let Rr = 0;
        const Xr = Wr => {
          const or = Zr.c.clamp((Wr - dr) / 600, 0, 1);
          nr(Math.round(rr + (Vr - rr) * or)), or < 1 && (Rr = requestAnimationFrame(Xr))
        };
        return Rr = requestAnimationFrame(Xr), () => {
          cancelAnimationFrame(Rr)
        }
      }), [Vr, lr]);
      const ar = function(rr) {
          var Wr;
          const or = null !== (Wr = dr.find((Wr => rr < Cr(Wr)))) && void 0 !== Wr ? Wr : "Super";
          return {
            rarity: or,
            progress: Zr.c.clamp(rr / Cr(or), 0, 1)
          }
        }(Xr),
        wr = Ar(Xr).at(-1);
      return (0, tr.jsxs)(tr.Fragment, {
        children: [(0, tr.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, tr.jsxs)("div", {
            className: Qr()("LuckyCloverWallet", {
              Capped: wr && "Basic" !== wr
            }),
            style: wr && {
              "--luckyTierColour": er[wr]
            },
            children: [(0, tr.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${ar.progress})`
              }
            }), Br > 0 && (0, tr.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Wr=null===Sr||void 0===Sr?void 0:Sr.delayMs)&&void 0!==Wr?Wr:0}ms`
              }
            }, Br), (0, tr.jsx)("div", {
              ref: Kr,
              className: Qr()("LuckyCloverWalletIcon", Sr && "Bounce"),
              style: {
                animationDelay: `${null!==(mr=null===Sr||void 0===Sr?void 0:Sr.delayMs)&&void 0!==mr?mr:0}ms`
              },
              children: (0, tr.jsx)(hr.b, {
                itemName: Fr,
                amount: 0
              })
            }, null !== (or = null === Sr || void 0 === Sr ? void 0 : Sr.id) && void 0 !== or ? or : 0), (0, tr.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Xr
            }), wr && (0, tr.jsx)(br.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Lr.createPortal)(Ur.map((rr => (0, tr.jsx)(Jr, {
          flyer: rr,
          target: Kr,
          onDone: () => {
            zr((Wr => Wr.filter((Wr => Wr.id !== rr.id))))
          }
        }, rr.id))), document.body)]
      })
    }

    function Jr(rr) {
      let {
        flyer: Wr,
        target: or,
        onDone: mr
      } = rr;
      const Vr = (0, xr.useRef)(null);
      return (0, xr.useEffect)((() => {
        var rr;
        const xr = null === (rr = or.current) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
        if (!Vr.current || !xr) return void mr();
        const {
          x: Zr,
          y: dr
        } = Wr, Rr = Zr + 140 * (Math.random() - .5), gr = dr - 30 - 40 * Math.random(), Xr = Vr.current.animate([{
          transform: `translate(${Zr}px, ${dr}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Rr}px, ${gr}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${xr.left}px, ${xr.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Wr.delayMs,
          fill: "backwards"
        });
        return Xr.onfinish = mr, () => {
          Xr.cancel()
        }
      }), []), (0, tr.jsx)("div", {
        ref: Vr,
        className: "LuckyCloverFlying",
        children: (0, tr.jsx)(hr.b, {
          itemName: Fr,
          amount: 0
        })
      })
    }
    var qr = or(25);
    const Hr = "luckyGearUpgradeView",
      ur = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Tr(rr) {
      var Wr;
      return null !== (Wr = ur[rr.split(" ")[0]]) && void 0 !== Wr ? Wr : "#e07bff"
    }
    class Yr {
      constructor(rr, Wr) {
        this.selectedSlot = rr, this.itemAt = Wr, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Tn(rr) {
        let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [or, mr, xr] of rr) this.rings.push({
          id: this.nextId++,
          slot: or,
          colour: Tr(xr),
          until: Wr + 1200
        }), or !== this.selectedSlot() && this.unseen.set(or, {
          from: mr,
          to: xr
        });
        this.Un()
      }
      yn() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Wr = this.rings.filter((Wr => Wr.until > rr));
        let or = Wr.length !== this.rings.length;
        this.rings = Wr;
        for (const [mr, {
            from: xr,
            to: Vr
          }] of this.unseen) {
          const rr = this.itemAt(mr);
          (mr === this.selectedSlot() || rr !== Vr && rr !== xr) && (this.unseen.delete(mr), or = !0)
        }
        or && this.Un()
      }
      Un() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, qr.l.Un(Hr, this.view)
      }
    }
    var sr = or(1725),
      yr = or(64324);

    function ir(rr) {
      let {
        ring: Wr
      } = rr;
      const [or, mr] = (0, xr.useState)(null);
      return (0, xr.useLayoutEffect)((() => {
        var rr, or;
        mr(null !== (rr = null === (or = (0, yr.c)(Wr.slot)) || void 0 === or ? void 0 : or.getBoundingClientRect()) && void 0 !== rr ? rr : null)
      }), [Wr]), or ? (0, tr.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: or.left,
          top: or.top,
          width: or.width,
          height: or.height,
          "--ringColour": Wr.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Pr(rr) {
      let {
        slot: Wr
      } = rr;
      const [or, mr] = (0, xr.useState)(null);
      return (0, xr.useLayoutEffect)((() => {
        const rr = new MutationObserver((() => {
          xr()
        }));
        let or = null;
        const xr = () => {
          var xr, Vr;
          const Zr = null !== (xr = null !== (Vr = document.querySelector(".BottomMiddleElements")) && void 0 !== Vr ? Vr : document.querySelector(".InGameUi")) && void 0 !== xr ? xr : document.body;
          Zr !== or && (rr.disconnect(), rr.observe(Zr, {
            childList: !0,
            subtree: !0
          }), or = Zr), mr((0, yr.c)(Wr))
        };
        return xr(), () => {
          rr.disconnect()
        }
      }), [Wr]), or ? (0, Lr.createPortal)((0, tr.jsx)("div", {
        className: "LuckyGearUnseen"
      }), or) : null
    }

    function jr(rr) {
      let {
        controller: Wr
      } = rr;
      const or = (0, sr.i)(Hr, Wr.getView());
      return (0, tr.jsxs)(tr.Fragment, {
        children: [or.rings.map((rr => (0, tr.jsx)(ir, {
          ring: rr
        }, rr.id))), or.unseenSlots.map((rr => (0, tr.jsx)(Pr, {
          slot: rr
        }, rr)))]
      })
    }
    const rW = function(rr, Wr, or, Zr) {
      let dr, {
          localPlayerId: Rr
        } = Zr,
        gr = null;
      const Xr = new Dr({
          itemAt: rr => dr.getItemSlot(Rr, rr),
          selectedSlot: () => dr.getSelectedInventorySlotI(Rr),
          swap: (rr, Wr) => {
            dr.swapInventorySlots(rr, Wr)
          }
        }),
        nr = new Yr((() => dr.getSelectedInventorySlotI(Rr)), (rr => {
          var Wr;
          return null === (Wr = dr.getItemSlot(Rr, rr)) || void 0 === Wr ? void 0 : Wr.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Vr.e)()
        },
        onCreate: rr => {
          dr = rr, gr = (0, Kr.P)((0, xr.createElement)(xr.Fragment, null, (0, xr.createElement)(vr), (0, xr.createElement)(jr, {
            controller: nr
          })))
        },
        onClose: () => {
          var rr;
          null === (rr = gr) || void 0 === rr || rr()
        },
        yn: () => {
          Xr.yn(), nr.yn()
        },
        onReceivedMessageFromServer: (rr, Wr) => {
          "luckyGearUpgrade" === rr && nr.Tn(Wr)
        },
        onPlayerChangeBlock: (rr, Wr, or, mr, xr, Vr) => {
          "Air" !== Vr && Xr.onPlace(Vr)
        },
        onPlayerDropItem: (rr, Wr, or, mr) => {
          Xr.onDrop(Wr, mr)
        },
        onPlayerAltAction: (rr, Wr, or, xr, Vr, Zr) => {
          if (!Zr || "Mesh" !== dr.getEntityType(Zr)) return;
          const Rr = dr.getEntityName(Zr),
            gr = Object.values(mr).find((rr => rr.name === Rr));
          gr && dr.openShop(rr, !1, gr.shopTab)
        }
      }
    }
  },
  63936: (rr, Wr, or) => {
    or.d(Wr, {
      e: () => dr
    });
    var mr = or(423),
      xr = or(40756),
      Vr = or(42503);
    const Zr = ["Leaf Bed", "_Leaf Bed Head", ...mr.Oc.flatMap((rr => [`${rr} Bed`, `_${rr} Bed Head`, `${rr} Strongbed`, `_${rr} Strongbed Head`]))];

    function dr() {
      let rr;
      return {
        onCreate(Wr) {
          rr = Wr
        },
        altVetoBlocks: Zr,
        onPlayerAttemptAltAction(Wr, or, mr, Zr, dr, Rr) {
          var gr;
          if ((0, xr.e)(rr.getMetaInfo(dr).rootName) && !rr.isEntityInteractable(Rr) && (0, Vr.f)(null === (gr = rr.iH(Wr)) || void 0 === gr ? void 0 : gr.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  64324: (rr, Wr, or) => {
    function mr(rr) {
      return document.querySelector(`.HotBar [data-inven-idx="${rr}"]`)
    }
    or.d(Wr, {
      c: () => mr
    })
  },
  40055: (rr, Wr, or) => {
    or.d(Wr, {
      d: () => xr,
      h: () => Vr
    });
    var mr = or(68);
    class xr {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(rr) {
        if (rr !== this.value) {
          this.value = rr;
          for (const rr of this.listeners) rr()
        }
      }
      claim(rr) {
        return this.set(rr), () => {
          this.value === rr && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(rr) {
        return this.listeners.add(rr), () => {
          this.listeners.delete(rr)
        }
      }
    }

    function Vr(rr) {
      const [Wr, or] = (0, mr.useState)((() => rr.get()));
      return (0, mr.useEffect)((() => (or(rr.get()), rr.subscribe((() => {
        or(rr.get())
      })))), [rr]), Wr
    }
  },
  40756: (rr, Wr, or) => {
    function mr(rr) {
      return rr.includes("Leaf Bed")
    }

    function xr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !mr(rr)
    }

    function Vr(rr) {
      return rr.includes(" Strongbed")
    }

    function Zr(rr) {
      return mr(rr) || xr(rr) || Vr(rr)
    }
    or.d(Wr, {
      e: () => Zr,
      h: () => mr,
      l: () => Vr,
      n: () => xr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);