export const id = 24;
export const ids = [24];
export const modules = {
  66720: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Xe
    });
    const Xk = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Lucky Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Sk = Ck(62),
      Tk = Ck(66209),
      wk = Ck(156);
    const ik = ["Basic", "Rare", "Super"];

    function Gk(kk, ek) {
      return `${"Basic"===ek?"":`${ek} `}${"Simple"===kk?"":`${kk} `}Lucky Block`
    }
    const Vk = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((kk => ik.map((ek => [Gk(kk, ek), {
      category: kk,
      rarity: ek
    }])))));
    Vk.keys();

    function Yk(kk) {
      return Vk.get(kk)
    }
    const dk = "Obsidian",
      uk = ["Cobweb"],
      Kk = [...["Red", "Blue", "Green", "Yellow"].map((kk => `${(0,wk.I)(kk)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", dk, ...uk];

    function Qk(kk) {
      return Kk.includes(kk)
    }
    var Jk = Ck(435);

    function Pk(kk, ek) {
      const Ck = Yk(kk);
      if (Ck) {
        const kk = Yk(ek);
        if (!kk) return;
        const Xk = ik.length - 1 - ik.indexOf(kk.rarity);
        return (kk.category === Ck.category ? 0 : 1) * ik.length + Xk
      }
      if (!Qk(kk)) return;
      if (ek === kk) return 0;
      const Xk = kk => Qk(kk) && !uk.includes(kk) && kk !== dk;
      return Xk(kk) && Xk(ek) ? 1 : void 0
    }
    const xk = [...Array.from({
      length: Jk.q - Jk.m
    }, ((kk, ek) => Jk.m + ek)), ...Array.from({
      length: Jk.m
    }, ((kk, ek) => ek))];
    class ck {
      constructor(kk) {
        this.inventory = kk, this.pending = new Map
      }
      onPlace(kk) {
        var ek;
        const Ck = this.inventory.selectedSlot(),
          Xk = this.inventory.itemAt(Ck);
        (null === Xk || void 0 === Xk ? void 0 : Xk.name) === kk && (null !== (ek = Xk.amount) && void 0 !== ek ? ek : 1) <= 1 && Ak(kk) && this.pending.set(Ck, kk)
      }
      onDrop(kk, ek) {
        ek < Jk.m && null === this.inventory.itemAt(ek) && Ak(kk) && this.refill(ek, kk)
      }
      pd() {
        const kk = [...this.pending];
        this.pending.clear();
        for (const [ek, Ck] of kk) null === this.inventory.itemAt(ek) && this.refill(ek, Ck)
      }
      refill(kk, ek) {
        const Ck = function(kk, ek, Ck, Xk) {
          let Sk, Tk = 1 / 0;
          for (const wk of xk) {
            if (wk === ek) continue;
            const ik = Xk(wk);
            if (!ik || wk < Jk.m && ek !== Ck) continue;
            const Gk = Pk(kk, ik.name);
            void 0 !== Gk && Gk < Tk && (Sk = wk, Tk = Gk)
          }
          return Sk
        }(ek, kk, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== Ck && this.inventory.swap(kk, Ck)
      }
    }

    function Ak(kk) {
      return !!Yk(kk) || Qk(kk)
    }
    var yk = Ck(66213),
      Uk = Ck(83),
      Rk = Ck(1363),
      lk = Ck.n(Rk);
    const pk = "Lucky Clover",
      nk = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function fk(kk) {
      return nk[kk][0]
    }

    function Zk(kk) {
      return ik.filter((ek => kk >= fk(ek)))
    }
    var ak = Ck(447),
      qk = Ck(4762),
      bk = Ck(1369),
      rk = Ck(1386),
      Mk = Ck(6002),
      jk = Ck(2921),
      Lk = Ck(43062),
      zk = Ck(1917);
    var hk = Ck(5044),
      Dk = Ck(2002),
      Ek = Ck(1402);
    const sk = {
      Basic: wk.x.whiteUiText,
      Rare: wk.x.goldUiText,
      Super: wk.x.cyanUiText
    };
    let Ik = 1;

    function tk() {
      const kk = (0, qk.i)("currencyAmounts"),
        ek = null === kk || void 0 === kk ? void 0 : kk.Clovers;
      return !ek || ek.hidden ? null : (0, Ek.jsx)(Lk.f, {
        children: (0, Ek.jsx)(Wk, {
          amount: ek.amount
        })
      })
    }

    function Wk(kk) {
      var ek, Ck, Xk;
      let {
        amount: Tk
      } = kk;
      const Gk = (0, bk.m)(),
        Vk = (0, Mk.d)(),
        [Yk, dk] = (0, Sk.useState)(Tk),
        [uk, Kk] = (0, Sk.useState)(null),
        [Qk, Jk] = (0, Sk.useState)(0),
        [Pk, xk] = (0, Sk.useState)([]),
        ck = (0, Sk.useRef)(Tk),
        Ak = (0, Sk.useRef)(!1),
        yk = (0, Sk.useRef)(null),
        Rk = (0, rk.k)(Gk, ak.q.SHOP);
      (0, Sk.useEffect)((() => {
        const kk = ck.current;
        if (ck.current = Tk, Tk <= kk || Rk) return void dk(Tk);
        const ek = Vk || Pk.length > 0 || (0, hk.b)() ? 0 : (Ck = Tk - kk, Xk = !Ak.current, Ck <= 0 || !Xk && Ck < 40 ? 0 : Math.min(4, Math.ceil(Ck / 30)));
        var Ck, Xk;
        if (Ak.current = !0, Zk(Tk).length > Zk(kk).length && Jk(Ik++), ek > 0) {
          const kk = [];
          for (let Ck = 0; Ck < ek; Ck++) kk.push({
            id: Ik++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * Ck
          });
          xk((ek => [...ek, ...kk]))
        }
        const Sk = ek > 0 ? 600 : 0;
        Kk({
          id: Ik++,
          delayMs: Sk
        });
        const ik = performance.now() + Sk;
        let Gk = 0;
        const Yk = ek => {
          const Ck = wk.e.clamp((ek - ik) / 600, 0, 1);
          dk(Math.round(kk + (Tk - kk) * Ck)), Ck < 1 && (Gk = requestAnimationFrame(Yk))
        };
        return Gk = requestAnimationFrame(Yk), () => {
          cancelAnimationFrame(Gk)
        }
      }), [Tk, Rk]);
      const nk = function(kk) {
          var ek;
          const Ck = null !== (ek = ik.find((ek => kk < fk(ek)))) && void 0 !== ek ? ek : "Super";
          return {
            rarity: Ck,
            progress: wk.e.clamp(kk / fk(Ck), 0, 1)
          }
        }(Yk),
        qk = Zk(Yk).at(-1);
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [(0, Ek.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Ek.jsxs)("div", {
            className: lk()("LuckyCloverWallet", {
              Capped: qk && "Basic" !== qk
            }),
            style: qk && {
              "--luckyTierColour": sk[qk]
            },
            children: [(0, Ek.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${nk.progress})`
              }
            }), Qk > 0 && (0, Ek.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(ek=null===uk||void 0===uk?void 0:uk.delayMs)&&void 0!==ek?ek:0}ms`
              }
            }, Qk), (0, Ek.jsx)("div", {
              ref: yk,
              className: lk()("LuckyCloverWalletIcon", uk && "Bounce"),
              style: {
                animationDelay: `${null!==(Xk=null===uk||void 0===uk?void 0:uk.delayMs)&&void 0!==Xk?Xk:0}ms`
              },
              children: (0, Ek.jsx)(jk.d, {
                itemName: pk,
                amount: 0
              })
            }, null !== (Ck = null === uk || void 0 === uk ? void 0 : uk.id) && void 0 !== Ck ? Ck : 0), (0, Ek.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: Yk
            }), qk && (0, Ek.jsx)(zk.c, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Uk.createPortal)(Pk.map((kk => (0, Ek.jsx)(Hk, {
          flyer: kk,
          target: yk,
          onDone: () => {
            xk((ek => ek.filter((ek => ek.id !== kk.id))))
          }
        }, kk.id))), (0, Dk.d)())]
      })
    }

    function Hk(kk) {
      let {
        flyer: ek,
        target: Ck,
        onDone: Xk
      } = kk;
      const Tk = (0, Sk.useRef)(null);
      return (0, Sk.useEffect)((() => {
        var kk;
        const Sk = null === (kk = Ck.current) || void 0 === kk ? void 0 : kk.getBoundingClientRect();
        if (!Tk.current || !Sk) return void Xk();
        const {
          x: wk,
          y: ik
        } = ek, Gk = wk + 140 * (Math.random() - .5), Vk = ik - 30 - 40 * Math.random(), Yk = Tk.current.offsetWidth || Sk.width, dk = Sk.left + (Sk.width - Yk) / 2, uk = Sk.top + (Sk.height - Yk) / 2, Kk = Tk.current.animate([{
          transform: `translate(${wk}px, ${ik}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Gk}px, ${Vk}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${dk}px, ${uk}px) scale(${Sk.width/Yk})`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: ek.delayMs,
          fill: "backwards"
        });
        return Kk.onfinish = Xk, () => {
          Kk.cancel()
        }
      }), []), (0, Ek.jsx)("div", {
        ref: Tk,
        className: "LuckyCloverFlying",
        children: (0, Ek.jsx)(jk.d, {
          itemName: pk,
          amount: 0
        })
      })
    }
    var vk = Ck(26);
    const mk = "luckyGearUpgradeView",
      Ok = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function gk(kk) {
      var ek;
      return null !== (ek = Ok[kk.split(" ")[0]]) && void 0 !== ek ? ek : "#e07bff"
    }
    class Nk {
      constructor(kk, ek) {
        this.selectedSlot = kk, this.itemAt = ek, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Rd(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [Ck, Xk, Sk] of kk) this.rings.push({
          id: this.nextId++,
          slot: Ck,
          colour: gk(Sk),
          until: ek + 1200
        }), Ck !== this.selectedSlot() && this.unseen.set(Ck, {
          from: Xk,
          to: Sk
        });
        this.Xd()
      }
      pd() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const ek = this.rings.filter((ek => ek.until > kk));
        let Ck = ek.length !== this.rings.length;
        this.rings = ek;
        for (const [Xk, {
            from: Sk,
            to: Tk
          }] of this.unseen) {
          const kk = this.itemAt(Xk);
          (Xk === this.selectedSlot() || kk !== Tk && kk !== Sk) && (this.unseen.delete(Xk), Ck = !0)
        }
        Ck && this.Xd()
      }
      Xd() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, vk.k.Xd(mk, this.view)
      }
    }
    var Bk = Ck(1994),
      Fk = Ck(66651);

    function ke(kk) {
      let {
        ring: ek
      } = kk;
      const [Ck, Xk] = (0, Sk.useState)(null);
      return (0, Sk.useLayoutEffect)((() => {
        var kk, Ck;
        Xk(null !== (kk = null === (Ck = (0, Fk.d)(ek.slot)) || void 0 === Ck ? void 0 : Ck.getBoundingClientRect()) && void 0 !== kk ? kk : null)
      }), [ek]), Ck ? (0, Ek.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: Ck.left,
          top: Ck.top,
          width: Ck.width,
          height: Ck.height,
          "--ringColour": ek.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function ee(kk) {
      let {
        slot: ek
      } = kk;
      const [Ck, Xk] = (0, Sk.useState)(null);
      return (0, Sk.useLayoutEffect)((() => {
        const kk = new MutationObserver((() => {
          Sk()
        }));
        let Ck = null;
        const Sk = () => {
          var Sk, Tk;
          const wk = null !== (Sk = null !== (Tk = document.querySelector(".BottomMiddleElements")) && void 0 !== Tk ? Tk : document.querySelector(".InGameUi")) && void 0 !== Sk ? Sk : document.body;
          wk !== Ck && (kk.disconnect(), kk.observe(wk, {
            childList: !0,
            subtree: !0
          }), Ck = wk), Xk((0, Fk.d)(ek))
        };
        return Sk(), () => {
          kk.disconnect()
        }
      }), [ek]), Ck ? (0, Uk.createPortal)((0, Ek.jsx)("div", {
        className: "LuckyGearUnseen"
      }), Ck) : null
    }

    function Ce(kk) {
      let {
        controller: ek
      } = kk;
      const Ck = (0, Bk.i)(mk, ek.getView());
      return (0, Ek.jsxs)(Ek.Fragment, {
        children: [Ck.rings.map((kk => (0, Ek.jsx)(ke, {
          ring: kk
        }, kk.id))), Ck.unseenSlots.map((kk => (0, Ek.jsx)(ee, {
          slot: kk
        }, kk)))]
      })
    }
    const Xe = function(kk, ek, Ck, wk) {
      let ik, {
        localPlayerId: Gk
      } = wk;
      const Vk = new yk.d({
          wallet: !1,
          mapImageDir: "luckyBedwars",
          boardTitleKey: "mode_lucky",
          noTierLossKey: "gearKeptItemsLost",
          matchEvents: !0
        }),
        Yk = new ck({
          itemAt: kk => ik.getItemSlot(Gk, kk),
          selectedSlot: () => ik.getSelectedInventorySlotI(Gk),
          swap: (kk, ek) => {
            ik.swapInventorySlots(kk, ek)
          }
        }),
        dk = new Nk((() => ik.getSelectedInventorySlotI(Gk)), (kk => {
          var ek;
          return null === (ek = ik.getItemSlot(Gk, kk)) || void 0 === ek ? void 0 : ek.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Tk.b)()
        },
        onCreate: kk => {
          ik = kk, Vk.open(ik, (0, Sk.createElement)(Sk.Fragment, null, (0, Sk.createElement)(tk), (0, Sk.createElement)(Ce, {
            controller: dk
          })))
        },
        onClose: () => {
          Vk.close()
        },
        pd: () => {
          Yk.pd(), dk.pd()
        },
        onReceivedMessageFromServer: (kk, ek) => {
          "luckyGearUpgrade" !== kk ? Vk.Rd(kk, ek) : dk.Rd(ek)
        },
        onPlayerChangeBlock: (kk, ek, Ck, Xk, Sk, Tk) => {
          "Air" !== Tk && Yk.onPlace(Tk)
        },
        onPlayerDropItem: (kk, ek, Ck, Xk) => {
          Yk.onDrop(ek, Xk)
        },
        onPlayerAltAction: (kk, ek, Ck, Sk, Tk, wk) => {
          if (!wk || "Mesh" !== ik.getEntityType(wk)) return;
          const Gk = ik.getEntityName(wk),
            Vk = Object.values(Xk).find((kk => kk.name === Gk));
          Vk && ik.openShop(kk, !1, Vk.shopTab)
        }
      }
    }
  },
  66651: (kk, ek, Ck) => {
    function Xk(kk) {
      return document.querySelector(`.HotBar [data-inven-idx="${kk}"]`)
    }
    Ck.d(ek, {
      d: () => Xk
    })
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);