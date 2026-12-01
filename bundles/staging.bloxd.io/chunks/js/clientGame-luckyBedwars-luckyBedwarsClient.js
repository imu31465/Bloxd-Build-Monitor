export const id = 23;
export const ids = [23];
export const modules = {
  38839: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => er,
      g: () => Zr,
      j: () => yr,
      l: () => Nr
    });
    var pr = tr(35935),
      sr = tr(3672),
      Kr = tr(3677),
      Cr = tr(10141),
      br = tr(1669),
      kr = tr(72),
      Sr = tr(88),
      Rr = tr(1423);

    function Nr() {
      var rr;
      return (0, br.g)(sr.g, (0, sr.A)()), (0, Rr.jsx)(Rr.Fragment, {
        children: null === (rr = (0, sr.A)()) || void 0 === rr ? void 0 : rr.content
      })
    }

    function yr(rr) {
      var Lr;
      let {
        show: tr
      } = rr;
      (0, br.g)(sr.g, (0, sr.A)());
      const Sr = null === (Lr = (0, sr.A)()) || void 0 === Lr ? void 0 : Lr.menu;
      return (0, kr.useEffect)((() => {
        var rr;
        tr || (null === Sr || void 0 === Sr || null === (rr = Sr.onClose) || void 0 === rr || rr.call(Sr), (0, Kr.u)())
      }), [tr, Sr]), (0, kr.useEffect)((() => tr ? (0, Cr.d)(Kr.x, Kr.h) : void 0), [tr]), (0, Rr.jsx)(pr.c, {
        showing: tr,
        globallyUniqueKey: "clientGameMenu",
        children: null === Sr || void 0 === Sr ? void 0 : Sr.content
      })
    }
    const qr = new Map,
      Br = new Set;

    function ar(rr, Lr) {
      Lr ? qr.set(rr, Lr) : qr.delete(rr);
      for (const tr of Br) tr()
    }

    function er(rr) {
      let {
        placement: Lr = "bottom"
      } = rr;
      const tr = (0, kr.useRef)(null);
      return (0, kr.useLayoutEffect)((() => {
        const rr = tr.current;
        return ar(Lr, rr), () => {
          qr.get(Lr) === rr && ar(Lr, null)
        }
      }), [Lr]), (0, Rr.jsx)("div", {
        ref: tr,
        id: `clientGameHud-${Lr}`,
        style: {
          display: "contents"
        }
      })
    }

    function Zr(rr) {
      let {
        children: Lr,
        placement: tr = "bottom"
      } = rr;
      const [pr, sr] = (0, kr.useState)((() => {
        var rr;
        return null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null
      }));
      return (0, kr.useEffect)((() => {
        const rr = () => {
          var rr;
          sr(null !== (rr = qr.get(tr)) && void 0 !== rr ? rr : null)
        };
        return Br.add(rr), rr(), () => {
          Br.delete(rr)
        }
      }), [tr]), pr ? (0, Sr.createPortal)(Lr, pr) : null
    }
  },
  35935: (rr, Lr, tr) => {
    tr.d(Lr, {
      c: () => Kr
    });
    var pr = tr(5678),
      sr = tr(5684);

    function Kr(rr) {
      let {
        children: Lr,
        showing: tr,
        globallyUniqueKey: Kr,
        alwaysMountChildren: Cr = !1,
        doGameplayStartStopOnShow: br = !0,
        keepsMovement: kr = !1
      } = rr;
      return (0, sr.d)(!0, tr, Kr, kr), (0, pr.c)(br, tr), tr || Cr ? Lr : null
    }
  },
  10141: (rr, Lr, tr) => {
    tr.d(Lr, {
      b: () => Kr,
      d: () => sr
    });
    let pr = null;
    const sr = function(rr) {
        const Lr = {
          cycle: rr,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return pr = Lr, () => {
          pr === Lr && (pr = null)
        }
      },
      Kr = () => {
        var rr;
        return null !== (rr = pr) && void 0 !== rr && rr.canCycle() ? pr.cycle : null
      }
  },
  42007: (rr, Lr, tr) => {
    tr.r(Lr), tr.d(Lr, {
      default: () => rL
    });
    const pr = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var sr = tr(72),
      Kr = tr(40261),
      Cr = tr(388);
    const br = ["Basic", "Rare", "Super"];

    function kr(rr, Lr) {
      return `${"Basic"===Lr?"":`${Lr} `}${"Simple"===rr?"":`${rr} `}Lucky Block`
    }
    const Sr = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((rr => br.map((Lr => [kr(rr, Lr), {
      category: rr,
      rarity: Lr
    }])))));
    Sr.keys();

    function Rr(rr) {
      return Sr.get(rr)
    }
    const Nr = "Obsidian",
      yr = ["Cobweb"],
      qr = [...["Red", "Blue", "Green", "Yellow"].map((rr => `${(0,Cr.cb)(rr)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Nr, ...yr];

    function Br(rr) {
      return qr.includes(rr)
    }
    var ar = tr(674);

    function er(rr, Lr) {
      const tr = Rr(rr);
      if (tr) {
        const rr = Rr(Lr);
        if (!rr) return;
        const pr = br.length - 1 - br.indexOf(rr.rarity);
        return (rr.category === tr.category ? 0 : 1) * br.length + pr
      }
      if (!Br(rr)) return;
      if (Lr === rr) return 0;
      const pr = rr => Br(rr) && !yr.includes(rr) && rr !== Nr;
      return pr(rr) && pr(Lr) ? 1 : void 0
    }
    const Zr = [...Array.from({
      length: ar.s - ar.p
    }, ((rr, Lr) => ar.p + Lr)), ...Array.from({
      length: ar.p
    }, ((rr, Lr) => Lr))];
    class vr {
      constructor(rr) {
        this.inventory = rr, this.pending = new Map
      }
      onPlace(rr) {
        var Lr;
        const tr = this.inventory.selectedSlot(),
          pr = this.inventory.itemAt(tr);
        (null === pr || void 0 === pr ? void 0 : pr.name) === rr && (null !== (Lr = pr.amount) && void 0 !== Lr ? Lr : 1) <= 1 && wr(rr) && this.pending.set(tr, rr)
      }
      onDrop(rr, Lr) {
        Lr < ar.p && null === this.inventory.itemAt(Lr) && wr(rr) && this.refill(Lr, rr)
      }
      ON() {
        const rr = [...this.pending];
        this.pending.clear();
        for (const [Lr, tr] of rr) null === this.inventory.itemAt(Lr) && this.refill(Lr, tr)
      }
      refill(rr, Lr) {
        const tr = function(rr, Lr, tr, pr) {
          let sr, Kr = 1 / 0;
          for (const Cr of Zr) {
            if (Cr === Lr) continue;
            const br = pr(Cr);
            if (!br || Cr < ar.p && Lr !== tr) continue;
            const kr = er(rr, br.name);
            void 0 !== kr && kr < Kr && (sr = Cr, Kr = kr)
          }
          return sr
        }(Lr, rr, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== tr && this.inventory.swap(rr, tr)
      }
    }

    function wr(rr) {
      return !!Rr(rr) || Br(rr)
    }
    var xr = tr(3672),
      jr = tr(88),
      gr = tr(1218),
      cr = tr.n(gr);
    const lr = "Lucky Clover",
      fr = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ur(rr) {
      return fr[rr][0]
    }

    function Hr(rr) {
      return br.filter((Lr => rr >= ur(Lr)))
    }
    var Er = tr(375),
      Yr = tr(3644),
      Fr = tr(26),
      ir = tr(3939),
      nr = tr(2227),
      Dr = tr(38839),
      Tr = tr(1554);
    var Jr = tr(4648),
      Wr = tr(1423);
    const Pr = {
      Basic: Cr.P.whiteUiText,
      Rare: Cr.P.goldUiText,
      Super: Cr.P.cyanUiText
    };
    let or = 1;

    function Or() {
      const rr = (0, Yr.g)("currencyAmounts"),
        Lr = null === rr || void 0 === rr ? void 0 : rr.Clovers;
      return !Lr || Lr.hidden ? null : (0, Wr.jsx)(Dr.g, {
        children: (0, Wr.jsx)(Ar, {
          amount: Lr.amount
        })
      })
    }

    function Ar(rr) {
      var Lr, tr, pr;
      let {
        amount: Kr
      } = rr;
      const {
        openEverythingMenuName: kr
      } = (0, Fr.q)(["openEverythingMenuName"]), Sr = (0, ir.d)(), [Rr, Nr] = (0, sr.useState)(Kr), [yr, qr] = (0, sr.useState)(null), [Br, ar] = (0, sr.useState)(0), [er, Zr] = (0, sr.useState)([]), vr = (0, sr.useRef)(Kr), wr = (0, sr.useRef)(!1), xr = (0, sr.useRef)(null), gr = kr === Er.o.SHOP;
      (0, sr.useEffect)((() => {
        const rr = vr.current;
        if (vr.current = Kr, Kr <= rr || gr) return void Nr(Kr);
        const Lr = Sr || er.length > 0 || (0, Jr.e)() ? 0 : (tr = Kr - rr, pr = !wr.current, tr <= 0 || !pr && tr < 40 ? 0 : Math.min(4, Math.ceil(tr / 30)));
        var tr, pr;
        if (wr.current = !0, Hr(Kr).length > Hr(rr).length && ar(or++), Lr > 0) {
          const rr = [];
          for (let tr = 0; tr < Lr; tr++) rr.push({
            id: or++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * tr
          });
          Zr((Lr => [...Lr, ...rr]))
        }
        const sr = Lr > 0 ? 600 : 0;
        qr({
          id: or++,
          delayMs: sr
        });
        const br = performance.now() + sr;
        let kr = 0;
        const Rr = Lr => {
          const tr = Cr.d.clamp((Lr - br) / 600, 0, 1);
          Nr(Math.round(rr + (Kr - rr) * tr)), tr < 1 && (kr = requestAnimationFrame(Rr))
        };
        return kr = requestAnimationFrame(Rr), () => {
          cancelAnimationFrame(kr)
        }
      }), [Kr, gr]);
      const fr = function(rr) {
          var Lr;
          const tr = null !== (Lr = br.find((Lr => rr < ur(Lr)))) && void 0 !== Lr ? Lr : "Super";
          return {
            rarity: tr,
            progress: Cr.d.clamp(rr / ur(tr), 0, 1)
          }
        }(Rr),
        Yr = Hr(Rr).at(-1);
      return (0, Wr.jsxs)(Wr.Fragment, {
        children: [(0, Wr.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Wr.jsxs)("div", {
            className: cr()("LuckyCloverWallet", {
              Capped: Yr && "Basic" !== Yr
            }),
            style: Yr && {
              "--luckyTierColour": Pr[Yr]
            },
            children: [(0, Wr.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${fr.progress})`
              }
            }), Br > 0 && (0, Wr.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Lr=null===yr||void 0===yr?void 0:yr.delayMs)&&void 0!==Lr?Lr:0}ms`
              }
            }, Br), (0, Wr.jsx)("div", {
              ref: xr,
              className: cr()("LuckyCloverWalletIcon", yr && "Bounce"),
              style: {
                animationDelay: `${null!==(pr=null===yr||void 0===yr?void 0:yr.delayMs)&&void 0!==pr?pr:0}ms`
              },
              children: (0, Wr.jsx)(nr.b, {
                itemName: lr,
                amount: 0
              })
            }, null !== (tr = null === yr || void 0 === yr ? void 0 : yr.id) && void 0 !== tr ? tr : 0), (0, Wr.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Rr
            }), Yr && (0, Wr.jsx)(Tr.d, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, jr.createPortal)(er.map((rr => (0, Wr.jsx)(dr, {
          flyer: rr,
          target: xr,
          onDone: () => {
            Zr((Lr => Lr.filter((Lr => Lr.id !== rr.id))))
          }
        }, rr.id))), document.body)]
      })
    }

    function dr(rr) {
      let {
        flyer: Lr,
        target: tr,
        onDone: pr
      } = rr;
      const Kr = (0, sr.useRef)(null);
      return (0, sr.useEffect)((() => {
        var rr;
        const sr = null === (rr = tr.current) || void 0 === rr ? void 0 : rr.getBoundingClientRect();
        if (!Kr.current || !sr) return void pr();
        const {
          x: Cr,
          y: br
        } = Lr, kr = Cr + 140 * (Math.random() - .5), Sr = br - 30 - 40 * Math.random(), Rr = Kr.current.animate([{
          transform: `translate(${Cr}px, ${br}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${kr}px, ${Sr}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${sr.left}px, ${sr.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Lr.delayMs,
          fill: "backwards"
        });
        return Rr.onfinish = pr, () => {
          Rr.cancel()
        }
      }), []), (0, Wr.jsx)("div", {
        ref: Kr,
        className: "LuckyCloverFlying",
        children: (0, Wr.jsx)(nr.b, {
          itemName: lr,
          amount: 0
        })
      })
    }
    var Ir = tr(33);
    const Xr = "luckyGearUpgradeView",
      Mr = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function hr(rr) {
      var Lr;
      return null !== (Lr = Mr[rr.split(" ")[0]]) && void 0 !== Lr ? Lr : "#e07bff"
    }
    class mr {
      constructor(rr, Lr) {
        this.selectedSlot = rr, this.itemAt = Lr, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      WN(rr) {
        let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [tr, pr, sr] of rr) this.rings.push({
          id: this.nextId++,
          slot: tr,
          colour: hr(sr),
          until: Lr + 1200
        }), tr !== this.selectedSlot() && this.unseen.set(tr, {
          from: pr,
          to: sr
        });
        this.qN()
      }
      ON() {
        let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Lr = this.rings.filter((Lr => Lr.until > rr));
        let tr = Lr.length !== this.rings.length;
        this.rings = Lr;
        for (const [pr, {
            from: sr,
            to: Kr
          }] of this.unseen) {
          const rr = this.itemAt(pr);
          (pr === this.selectedSlot() || rr !== Kr && rr !== sr) && (this.unseen.delete(pr), tr = !0)
        }
        tr && this.qN()
      }
      qN() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Ir.l.qN(Xr, this.view)
      }
    }
    var Gr = tr(1669),
      Qr = tr(41962);

    function Vr(rr) {
      let {
        ring: Lr
      } = rr;
      const [tr, pr] = (0, sr.useState)(null);
      return (0, sr.useLayoutEffect)((() => {
        var rr, tr;
        pr(null !== (rr = null === (tr = (0, Qr.c)(Lr.slot)) || void 0 === tr ? void 0 : tr.getBoundingClientRect()) && void 0 !== rr ? rr : null)
      }), [Lr]), tr ? (0, Wr.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: tr.left,
          top: tr.top,
          width: tr.width,
          height: tr.height,
          "--ringColour": Lr.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function zr(rr) {
      let {
        slot: Lr
      } = rr;
      const [tr, pr] = (0, sr.useState)(null);
      return (0, sr.useLayoutEffect)((() => {
        const rr = new MutationObserver((() => {
          sr()
        }));
        let tr = null;
        const sr = () => {
          var sr, Kr;
          const Cr = null !== (sr = null !== (Kr = document.querySelector(".BottomMiddleElements")) && void 0 !== Kr ? Kr : document.querySelector(".InGameUi")) && void 0 !== sr ? sr : document.body;
          Cr !== tr && (rr.disconnect(), rr.observe(Cr, {
            childList: !0,
            subtree: !0
          }), tr = Cr), pr((0, Qr.c)(Lr))
        };
        return sr(), () => {
          rr.disconnect()
        }
      }), [Lr]), tr ? (0, jr.createPortal)((0, Wr.jsx)("div", {
        className: "LuckyGearUnseen"
      }), tr) : null
    }

    function Ur(rr) {
      let {
        controller: Lr
      } = rr;
      const tr = (0, Gr.g)(Xr, Lr.getView());
      return (0, Wr.jsxs)(Wr.Fragment, {
        children: [tr.rings.map((rr => (0, Wr.jsx)(Vr, {
          ring: rr
        }, rr.id))), tr.unseenSlots.map((rr => (0, Wr.jsx)(zr, {
          slot: rr
        }, rr)))]
      })
    }
    const rL = function(rr, Lr, tr, Cr) {
      let br, {
          localPlayerId: kr
        } = Cr,
        Sr = null;
      const Rr = new vr({
          itemAt: rr => br.getItemSlot(kr, rr),
          selectedSlot: () => br.getSelectedInventorySlotI(kr),
          swap: (rr, Lr) => {
            br.swapInventorySlots(rr, Lr)
          }
        }),
        Nr = new mr((() => br.getSelectedInventorySlotI(kr)), (rr => {
          var Lr;
          return null === (Lr = br.getItemSlot(kr, rr)) || void 0 === Lr ? void 0 : Lr.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Kr.d)()
        },
        onCreate: rr => {
          br = rr, Sr = (0, xr.P)((0, sr.createElement)(sr.Fragment, null, (0, sr.createElement)(Or), (0, sr.createElement)(Ur, {
            controller: Nr
          })))
        },
        onClose: () => {
          var rr;
          null === (rr = Sr) || void 0 === rr || rr()
        },
        ON: () => {
          Rr.ON(), Nr.ON()
        },
        onReceivedMessageFromServer: (rr, Lr) => {
          "luckyGearUpgrade" === rr && Nr.WN(Lr)
        },
        onPlayerChangeBlock: (rr, Lr, tr, pr, sr, Kr) => {
          "Air" !== Kr && Rr.onPlace(Kr)
        },
        onPlayerDropItem: (rr, Lr, tr, pr) => {
          Rr.onDrop(Lr, pr)
        },
        onPlayerAltAction: (rr, Lr, tr, sr, Kr, Cr) => {
          if (!Cr || "Mesh" !== br.getEntityType(Cr)) return;
          const kr = br.getEntityName(Cr),
            Sr = Object.values(pr).find((rr => rr.name === kr));
          Sr && br.openShop(rr, !1, Sr.shopTab)
        }
      }
    }
  },
  40261: (rr, Lr, tr) => {
    tr.d(Lr, {
      d: () => br
    });
    var pr = tr(388),
      sr = tr(39108),
      Kr = tr(5603);
    const Cr = ["Leaf Bed", "_Leaf Bed Head", ...pr.bd.flatMap((rr => [`${rr} Bed`, `_${rr} Bed Head`, `${rr} Strongbed`, `_${rr} Strongbed Head`]))];

    function br() {
      let rr;
      return {
        onCreate(Lr) {
          rr = Lr
        },
        altVetoBlocks: Cr,
        onPlayerAttemptAltAction(Lr, tr, pr, Cr, br, kr) {
          var Sr;
          if ((0, sr.d)(rr.getMetaInfo(br).rootName) && !rr.isEntityInteractable(kr) && (0, Kr.e)(null === (Sr = rr.csr(Lr)) || void 0 === Sr ? void 0 : Sr.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  41962: (rr, Lr, tr) => {
    function pr(rr) {
      return document.querySelector(`.HotBar [data-inven-idx="${rr}"]`)
    }
    tr.d(Lr, {
      c: () => pr
    })
  },
  39108: (rr, Lr, tr) => {
    function pr(rr) {
      return rr.includes("Leaf Bed")
    }

    function sr(rr) {
      return / Bed(?: Head)?(?:\||$)/.test(rr) && !pr(rr)
    }

    function Kr(rr) {
      return rr.includes(" Strongbed")
    }

    function Cr(rr) {
      return pr(rr) || sr(rr) || Kr(rr)
    }
    tr.d(Lr, {
      d: () => Cr,
      h: () => pr,
      l: () => Kr,
      o: () => sr
    })
  }
};
Object.freeze(modules);
for (const rr in modules) Object.freeze(modules[rr]);