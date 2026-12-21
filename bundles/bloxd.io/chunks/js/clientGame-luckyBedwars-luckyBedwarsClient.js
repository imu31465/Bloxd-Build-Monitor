export const id = 25;
export const ids = [25];
export const modules = {
  66668: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      default: () => jR
    });
    const rk = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Yk = jk(76),
      Qk = jk(66203),
      wk = jk(472);
    const Tk = ["Basic", "Rare", "Super"];

    function ck(kk, Rk) {
      return `${"Basic"===Rk?"":`${Rk} `}${"Simple"===kk?"":`${kk} `}Lucky Block`
    }
    const yk = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((kk => Tk.map((Rk => [ck(kk, Rk), {
      category: kk,
      rarity: Rk
    }])))));
    yk.keys();

    function Uk(kk) {
      return yk.get(kk)
    }
    const Ak = "Obsidian",
      Ck = ["Cobweb"],
      Ek = [...["Red", "Blue", "Green", "Yellow"].map((kk => `${(0,wk.Q)(kk)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Ak, ...Ck];

    function Gk(kk) {
      return Ek.includes(kk)
    }
    var Lk = jk(776);

    function Dk(kk, Rk) {
      const jk = Uk(kk);
      if (jk) {
        const kk = Uk(Rk);
        if (!kk) return;
        const rk = Tk.length - 1 - Tk.indexOf(kk.rarity);
        return (kk.category === jk.category ? 0 : 1) * Tk.length + rk
      }
      if (!Gk(kk)) return;
      if (Rk === kk) return 0;
      const rk = kk => Gk(kk) && !Ck.includes(kk) && kk !== Ak;
      return rk(kk) && rk(Rk) ? 1 : void 0
    }
    const bk = [...Array.from({
      length: Lk.m - Lk.l
    }, ((kk, Rk) => Lk.l + Rk)), ...Array.from({
      length: Lk.l
    }, ((kk, Rk) => Rk))];
    class Bk {
      constructor(kk) {
        this.inventory = kk, this.pending = new Map
      }
      onPlace(kk) {
        var Rk;
        const jk = this.inventory.selectedSlot(),
          rk = this.inventory.itemAt(jk);
        (null === rk || void 0 === rk ? void 0 : rk.name) === kk && (null !== (Rk = rk.amount) && void 0 !== Rk ? Rk : 1) <= 1 && Ik(kk) && this.pending.set(jk, kk)
      }
      onDrop(kk, Rk) {
        Rk < Lk.l && null === this.inventory.itemAt(Rk) && Ik(kk) && this.refill(Rk, kk)
      }
      vA() {
        const kk = [...this.pending];
        this.pending.clear();
        for (const [Rk, jk] of kk) null === this.inventory.itemAt(Rk) && this.refill(Rk, jk)
      }
      refill(kk, Rk) {
        const jk = function(kk, Rk, jk, rk) {
          let Yk, Qk = 1 / 0;
          for (const wk of bk) {
            if (wk === Rk) continue;
            const Tk = rk(wk);
            if (!Tk || wk < Lk.l && Rk !== jk) continue;
            const ck = Dk(kk, Tk.name);
            void 0 !== ck && ck < Qk && (Yk = wk, Qk = ck)
          }
          return Yk
        }(Rk, kk, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== jk && this.inventory.swap(kk, jk)
      }
    }

    function Ik(kk) {
      return !!Uk(kk) || Gk(kk)
    }
    var dk = jk(66210),
      lk = jk(94),
      Sk = jk(1383),
      qk = jk.n(Sk);
    const nk = "Lucky Clover",
      Kk = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ak(kk) {
      return Kk[kk][0]
    }

    function pk(kk) {
      return Tk.filter((Rk => kk >= ak(Rk)))
    }
    var zk = jk(460),
      Fk = jk(4311),
      Hk = jk(1386),
      Zk = jk(1397),
      tk = jk(5331),
      Xk = jk(2757),
      xk = jk(42236),
      Jk = jk(1867);
    var Nk = jk(4824),
      vk = jk(1413);
    const fk = {
      Basic: wk.B.whiteUiText,
      Rare: wk.B.goldUiText,
      Super: wk.B.cyanUiText
    };
    let ik = 1;

    function Vk() {
      const kk = (0, Fk.i)("currencyAmounts"),
        Rk = null === kk || void 0 === kk ? void 0 : kk.Clovers;
      return !Rk || Rk.hidden ? null : (0, vk.jsx)(xk.f, {
        children: (0, vk.jsx)(sk, {
          amount: Rk.amount
        })
      })
    }

    function sk(kk) {
      var Rk, jk, rk;
      let {
        amount: Qk
      } = kk;
      const ck = (0, Hk.l)(),
        yk = (0, tk.e)(),
        [Uk, Ak] = (0, Yk.useState)(Qk),
        [Ck, Ek] = (0, Yk.useState)(null),
        [Gk, Lk] = (0, Yk.useState)(0),
        [Dk, bk] = (0, Yk.useState)([]),
        Bk = (0, Yk.useRef)(Qk),
        Ik = (0, Yk.useRef)(!1),
        dk = (0, Yk.useRef)(null),
        Sk = (0, Zk.h)(ck, zk.r.SHOP);
      (0, Yk.useEffect)((() => {
        const kk = Bk.current;
        if (Bk.current = Qk, Qk <= kk || Sk) return void Ak(Qk);
        const Rk = yk || Dk.length > 0 || (0, Nk.b)() ? 0 : (jk = Qk - kk, rk = !Ik.current, jk <= 0 || !rk && jk < 40 ? 0 : Math.min(4, Math.ceil(jk / 30)));
        var jk, rk;
        if (Ik.current = !0, pk(Qk).length > pk(kk).length && Lk(ik++), Rk > 0) {
          const kk = [];
          for (let jk = 0; jk < Rk; jk++) kk.push({
            id: ik++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * jk
          });
          bk((Rk => [...Rk, ...kk]))
        }
        const Yk = Rk > 0 ? 600 : 0;
        Ek({
          id: ik++,
          delayMs: Yk
        });
        const Tk = performance.now() + Yk;
        let ck = 0;
        const Uk = Rk => {
          const jk = wk.e.clamp((Rk - Tk) / 600, 0, 1);
          Ak(Math.round(kk + (Qk - kk) * jk)), jk < 1 && (ck = requestAnimationFrame(Uk))
        };
        return ck = requestAnimationFrame(Uk), () => {
          cancelAnimationFrame(ck)
        }
      }), [Qk, Sk]);
      const Kk = function(kk) {
          var Rk;
          const jk = null !== (Rk = Tk.find((Rk => kk < ak(Rk)))) && void 0 !== Rk ? Rk : "Super";
          return {
            rarity: jk,
            progress: wk.e.clamp(kk / ak(jk), 0, 1)
          }
        }(Uk),
        Fk = pk(Uk).at(-1);
      return (0, vk.jsxs)(vk.Fragment, {
        children: [(0, vk.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, vk.jsxs)("div", {
            className: qk()("LuckyCloverWallet", {
              Capped: Fk && "Basic" !== Fk
            }),
            style: Fk && {
              "--luckyTierColour": fk[Fk]
            },
            children: [(0, vk.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Kk.progress})`
              }
            }), Gk > 0 && (0, vk.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Rk=null===Ck||void 0===Ck?void 0:Ck.delayMs)&&void 0!==Rk?Rk:0}ms`
              }
            }, Gk), (0, vk.jsx)("div", {
              ref: dk,
              className: qk()("LuckyCloverWalletIcon", Ck && "Bounce"),
              style: {
                animationDelay: `${null!==(rk=null===Ck||void 0===Ck?void 0:Ck.delayMs)&&void 0!==rk?rk:0}ms`
              },
              children: (0, vk.jsx)(Xk.c, {
                itemName: nk,
                amount: 0
              })
            }, null !== (jk = null === Ck || void 0 === Ck ? void 0 : Ck.id) && void 0 !== jk ? jk : 0), (0, vk.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Uk
            }), Fk && (0, vk.jsx)(Jk.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, lk.createPortal)(Dk.map((kk => (0, vk.jsx)(uk, {
          flyer: kk,
          target: dk,
          onDone: () => {
            bk((Rk => Rk.filter((Rk => Rk.id !== kk.id))))
          }
        }, kk.id))), document.body)]
      })
    }

    function uk(kk) {
      let {
        flyer: Rk,
        target: jk,
        onDone: rk
      } = kk;
      const Qk = (0, Yk.useRef)(null);
      return (0, Yk.useEffect)((() => {
        var kk;
        const Yk = null === (kk = jk.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        if (!Qk.current || !Yk) return void rk();
        const {
          x: wk,
          y: Tk
        } = Rk, ck = wk + 140 * (Math.random() - .5), yk = Tk - 30 - 40 * Math.random(), Uk = Qk.current.offsetWidth || Yk.width, Ak = Yk.left + (Yk.width - Uk) / 2, Ck = Yk.top + (Yk.height - Uk) / 2, Ek = Qk.current.animate([{
          transform: `translate(${wk}px, ${Tk}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${ck}px, ${yk}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Ak}px, ${Ck}px) scale(${Yk.width/Uk})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Rk.delayMs,
          fill: "backwards"
        });
        return Ek.onfinish = rk, () => {
          Ek.cancel()
        }
      }), []), (0, vk.jsx)("div", {
        ref: Qk,
        className: "LuckyCloverFlying",
        children: (0, vk.jsx)(Xk.c, {
          itemName: nk,
          amount: 0
        })
      })
    }
    var Pk = jk(29);
    const mk = "luckyGearUpgradeView",
      hk = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function gk(kk) {
      var Rk;
      return null !== (Rk = hk[kk.split(" ")[0]]) && void 0 !== Rk ? Rk : "#e07bff"
    }
    class ek {
      constructor(kk, Rk) {
        this.selectedSlot = kk, this.itemAt = Rk, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      xA(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [jk, rk, Yk] of kk) this.rings.push({
          id: this.nextId++,
          slot: jk,
          colour: gk(Yk),
          until: Rk + 1200
        }), jk !== this.selectedSlot() && this.unseen.set(jk, {
          from: rk,
          to: Yk
        });
        this.EA()
      }
      vA() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Rk = this.rings.filter((Rk => Rk.until > kk));
        let jk = Rk.length !== this.rings.length;
        this.rings = Rk;
        for (const [rk, {
            from: Yk,
            to: Qk
          }] of this.unseen) {
          const kk = this.itemAt(rk);
          (rk === this.selectedSlot() || kk !== Qk && kk !== Yk) && (this.unseen.delete(rk), jk = !0)
        }
        jk && this.EA()
      }
      EA() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, Pk.l.EA(mk, this.view)
      }
    }
    var Wk = jk(1963),
      Ok = jk(66585);

    function Mk(kk) {
      let {
        ring: Rk
      } = kk;
      const [jk, rk] = (0, Yk.useState)(null);
      return (0, Yk.useLayoutEffect)((() => {
        var kk, jk;
        rk(null !== (kk = null === (jk = (0, Ok.e)(Rk.slot)) || void 0 === jk ? void 0 : jk.getBoundingClientRect()) && void 0 !== kk ? kk : null)
      }), [Rk]), jk ? (0, vk.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: jk.left,
          top: jk.top,
          width: jk.width,
          height: jk.height,
          "--ringColour": Rk.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function kR(kk) {
      let {
        slot: Rk
      } = kk;
      const [jk, rk] = (0, Yk.useState)(null);
      return (0, Yk.useLayoutEffect)((() => {
        const kk = new MutationObserver((() => {
          Yk()
        }));
        let jk = null;
        const Yk = () => {
          var Yk, Qk;
          const wk = null !== (Yk = null !== (Qk = document.querySelector(".BottomMiddleElements")) && void 0 !== Qk ? Qk : document.querySelector(".InGameUi")) && void 0 !== Yk ? Yk : document.body;
          wk !== jk && (kk.disconnect(), kk.observe(wk, {
            childList: !0,
            subtree: !0
          }), jk = wk), rk((0, Ok.e)(Rk))
        };
        return Yk(), () => {
          kk.disconnect()
        }
      }), [Rk]), jk ? (0, lk.createPortal)((0, vk.jsx)("div", {
        className: "LuckyGearUnseen"
      }), jk) : null
    }

    function RR(kk) {
      let {
        controller: Rk
      } = kk;
      const jk = (0, Wk.h)(mk, Rk.getView());
      return (0, vk.jsxs)(vk.Fragment, {
        children: [jk.rings.map((kk => (0, vk.jsx)(Mk, {
          ring: kk
        }, kk.id))), jk.unseenSlots.map((kk => (0, vk.jsx)(kR, {
          slot: kk
        }, kk)))]
      })
    }
    const jR = function(kk, Rk, jk, wk) {
      let Tk, {
        localPlayerId: ck
      } = wk;
      const yk = new dk.d({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Uk = new Bk({
          itemAt: kk => Tk.getItemSlot(ck, kk),
          selectedSlot: () => Tk.getSelectedInventorySlotI(ck),
          swap: (kk, Rk) => {
            Tk.swapInventorySlots(kk, Rk)
          }
        }),
        Ak = new ek((() => Tk.getSelectedInventorySlotI(ck)), (kk => {
          var Rk;
          return null === (Rk = Tk.getItemSlot(ck, kk)) || void 0 === Rk ? void 0 : Rk.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Qk.d)()
        },
        onCreate: kk => {
          Tk = kk, yk.open(Tk, (0, Yk.createElement)(Yk.Fragment, null, (0, Yk.createElement)(Vk), (0, Yk.createElement)(RR, {
            controller: Ak
          })))
        },
        onClose: () => {
          yk.close()
        },
        vA: () => {
          Uk.vA(), Ak.vA()
        },
        onReceivedMessageFromServer: (kk, Rk) => {
          "luckyGearUpgrade" !== kk ? yk.xA(kk, Rk) : Ak.xA(Rk)
        },
        onPlayerChangeBlock: (kk, Rk, jk, rk, Yk, Qk) => {
          "Air" !== Qk && Uk.onPlace(Qk)
        },
        onPlayerDropItem: (kk, Rk, jk, rk) => {
          Uk.onDrop(Rk, rk)
        },
        onPlayerAltAction: (kk, Rk, jk, Yk, Qk, wk) => {
          if (!wk || "Mesh" !== Tk.getEntityType(wk)) return;
          const ck = Tk.getEntityName(wk),
            yk = Object.values(rk).find((kk => kk.name === ck));
          yk && Tk.openShop(kk, !1, yk.shopTab)
        }
      }
    }
  },
  66585: (kk, Rk, jk) => {
    function rk(kk) {
      return document.querySelector(`.HotBar [data-inven-idx="${kk}"]`)
    }
    jk.d(Rk, {
      e: () => rk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);