export const id = 25;
export const ids = [25];
export const modules = {
  40495: (ff, tf, If) => {
    If.d(tf, {
      e: () => Cf,
      i: () => Uf,
      j: () => uf,
      k: () => rf,
      o: () => zf,
      q: () => Jf,
      s: () => wf
    });
    var bf = If(37375),
      ef = If(3982),
      Lf = If(3984),
      nf = If(11211),
      Ef = If(1761),
      af = If(40070),
      df = If(77),
      sf = If(88),
      Df = If(1474);

    function zf() {
      var ff;
      return (0, Ef.f)(ef.h, (0, ef.D)()), (0, Df.jsx)(Df.Fragment, {
        children: null === (ff = (0, ef.D)()) || void 0 === ff ? void 0 : ff.content
      })
    }

    function uf(ff) {
      var tf;
      let {
        show: If
      } = ff;
      (0, Ef.f)(ef.h, (0, ef.D)());
      const af = null === (tf = (0, ef.D)()) || void 0 === tf ? void 0 : tf.menu;
      return (0, df.useEffect)((() => {
        var ff;
        If || (null === af || void 0 === af || null === (ff = af.onClose) || void 0 === ff || ff.call(af), (0, Lf.o)())
      }), [If, af]), (0, df.useEffect)((() => If ? (0, nf.e)(Lf.w, Lf.h) : void 0), [If]), (0, Df.jsx)(bf.c, {
        showing: If,
        globallyUniqueKey: "clientGameMenu",
        children: null === af || void 0 === af ? void 0 : af.content
      })
    }
    const Xf = new Map;

    function of(ff) {
      let tf = Xf.get(ff);
      return tf || (tf = new af.d, Xf.set(ff, tf)), tf
    }

    function Cf(ff) {
      let {
        placement: tf = "bottom"
      } = ff;
      const If = (0, df.useRef)(null);
      return (0, df.useLayoutEffect)((() => of(tf).claim(If.current)), [tf]), (0, Df.jsx)("div", {
        ref: If,
        id: `clientGameHud-${tf}`,
        style: {
          display: "contents"
        }
      })
    }

    function wf(ff) {
      return (0, af.g)(of(ff))
    }

    function Uf(ff) {
      let {
        children: tf,
        placement: If = "bottom"
      } = ff;
      const bf = wf(If);
      return bf ? (0, sf.createPortal)(tf, bf) : null
    }
    const Jf = new af.d;

    function rf() {
      const ff = (0, af.g)(Jf);
      return (0, Df.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ff ? void 0 : {
          "--top-hud-floor": `${ff}px`
        },
        children: (0, Df.jsx)(Cf, {
          placement: "topCentre"
        })
      })
    }
  },
  37375: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(6279),
      ef = If(6282);

    function Lf(ff) {
      let {
        children: tf,
        showing: If,
        globallyUniqueKey: Lf,
        alwaysMountChildren: nf = !1,
        doGameplayStartStopOnShow: Ef = !0,
        keepsMovement: af = !1
      } = ff;
      return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
    }
  },
  42494: (ff, tf, If) => {
    function bf(ff) {
      return "CubeBlock" === ff || "SlabBlock" === ff || "StairsBlock" === ff
    }

    function ef(ff) {
      return bf(ff) || "TwoDBlock" === ff
    }
    If.d(tf, {
      c: () => bf,
      e: () => ef
    })
  },
  11211: (ff, tf, If) => {
    If.d(tf, {
      d: () => Lf,
      e: () => ef
    });
    let bf = null;
    const ef = function(ff) {
        const tf = {
          cycle: ff,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return bf = tf, () => {
          bf === tf && (bf = null)
        }
      },
      Lf = () => {
        var ff;
        return null !== (ff = bf) && void 0 !== ff && ff.canCycle() ? bf.cycle : null
      }
  },
  64620: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      default: () => It
    });
    const bf = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var ef = If(77),
      Lf = If(64155),
      nf = If(452);
    const Ef = ["Basic", "Rare", "Super"];

    function af(ff, tf) {
      return `${"Basic"===tf?"":`${tf} `}${"Simple"===ff?"":`${ff} `}Lucky Block`
    }
    const df = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ff => Ef.map((tf => [af(ff, tf), {
      category: ff,
      rarity: tf
    }])))));
    df.keys();

    function sf(ff) {
      return df.get(ff)
    }
    const Df = "Obsidian",
      zf = ["Cobweb"],
      uf = [...["Red", "Blue", "Green", "Yellow"].map((ff => `${(0,nf.R)(ff)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Df, ...zf];

    function Xf(ff) {
      return uf.includes(ff)
    }
    var of = If(730);

    function Cf(ff, tf) {
      const If = sf(ff);
      if (If) {
        const ff = sf(tf);
        if (!ff) return;
        const bf = Ef.length - 1 - Ef.indexOf(ff.rarity);
        return (ff.category === If.category ? 0 : 1) * Ef.length + bf
      }
      if (!Xf(ff)) return;
      if (tf === ff) return 0;
      const bf = ff => Xf(ff) && !zf.includes(ff) && ff !== Df;
      return bf(ff) && bf(tf) ? 1 : void 0
    }
    const wf = [...Array.from({
      length: of.l - of.j
    }, ((ff, tf) => of.j + tf)), ...Array.from({
      length: of.j
    }, ((ff, tf) => tf))];
    class Uf {
      constructor(ff) {
        this.inventory = ff, this.pending = new Map
      }
      onPlace(ff) {
        var tf;
        const If = this.inventory.selectedSlot(),
          bf = this.inventory.itemAt(If);
        (null === bf || void 0 === bf ? void 0 : bf.name) === ff && (null !== (tf = bf.amount) && void 0 !== tf ? tf : 1) <= 1 && Jf(ff) && this.pending.set(If, ff)
      }
      onDrop(ff, tf) {
        tf < of.j && null === this.inventory.itemAt(tf) && Jf(ff) && this.refill(tf, ff)
      }
      tD() {
        const ff = [...this.pending];
        this.pending.clear();
        for (const [tf, If] of ff) null === this.inventory.itemAt(tf) && this.refill(tf, If)
      }
      refill(ff, tf) {
        const If = function(ff, tf, If, bf) {
          let ef, Lf = 1 / 0;
          for (const nf of wf) {
            if (nf === tf) continue;
            const Ef = bf(nf);
            if (!Ef || nf < of.j && tf !== If) continue;
            const af = Cf(ff, Ef.name);
            void 0 !== af && af < Lf && (ef = nf, Lf = af)
          }
          return ef
        }(tf, ff, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== If && this.inventory.swap(ff, If)
      }
    }

    function Jf(ff) {
      return !!sf(ff) || Xf(ff)
    }
    var rf = If(3982),
      Tf = If(88),
      Of = If(1293),
      kf = If.n(Of);
    const Kf = "Lucky Clover",
      lf = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function Bf(ff) {
      return lf[ff][0]
    }

    function Qf(ff) {
      return Ef.filter((tf => ff >= Bf(tf)))
    }
    var Yf = If(440),
      Af = If(3952),
      Sf = If(22),
      Vf = If(4828),
      jf = If(2535),
      Rf = If(40495),
      Pf = If(1686);
    var yf = If(4534),
      mf = If(1474);
    const hf = {
      Basic: nf.z.whiteUiText,
      Rare: nf.z.goldUiText,
      Super: nf.z.cyanUiText
    };
    let vf = 1;

    function Nf() {
      const ff = (0, Af.j)("currencyAmounts"),
        tf = null === ff || void 0 === ff ? void 0 : ff.Clovers;
      return !tf || tf.hidden ? null : (0, mf.jsx)(Rf.i, {
        children: (0, mf.jsx)(Gf, {
          amount: tf.amount
        })
      })
    }

    function Gf(ff) {
      var tf, If, bf;
      let {
        amount: Lf
      } = ff;
      const {
        openEverythingMenuName: af
      } = (0, Sf.m)(["openEverythingMenuName"]), df = (0, Vf.e)(), [sf, Df] = (0, ef.useState)(Lf), [zf, uf] = (0, ef.useState)(null), [Xf, of] = (0, ef.useState)(0), [Cf, wf] = (0, ef.useState)([]), Uf = (0, ef.useRef)(Lf), Jf = (0, ef.useRef)(!1), rf = (0, ef.useRef)(null), Of = af === Yf.r.SHOP;
      (0, ef.useEffect)((() => {
        const ff = Uf.current;
        if (Uf.current = Lf, Lf <= ff || Of) return void Df(Lf);
        const tf = df || Cf.length > 0 || (0, yf.d)() ? 0 : (If = Lf - ff, bf = !Jf.current, If <= 0 || !bf && If < 40 ? 0 : Math.min(4, Math.ceil(If / 30)));
        var If, bf;
        if (Jf.current = !0, Qf(Lf).length > Qf(ff).length && of(vf++), tf > 0) {
          const ff = [];
          for (let If = 0; If < tf; If++) ff.push({
            id: vf++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * If
          });
          wf((tf => [...tf, ...ff]))
        }
        const ef = tf > 0 ? 600 : 0;
        uf({
          id: vf++,
          delayMs: ef
        });
        const Ef = performance.now() + ef;
        let af = 0;
        const sf = tf => {
          const If = nf.d.clamp((tf - Ef) / 600, 0, 1);
          Df(Math.round(ff + (Lf - ff) * If)), If < 1 && (af = requestAnimationFrame(sf))
        };
        return af = requestAnimationFrame(sf), () => {
          cancelAnimationFrame(af)
        }
      }), [Lf, Of]);
      const lf = function(ff) {
          var tf;
          const If = null !== (tf = Ef.find((tf => ff < Bf(tf)))) && void 0 !== tf ? tf : "Super";
          return {
            rarity: If,
            progress: nf.d.clamp(ff / Bf(If), 0, 1)
          }
        }(sf),
        Af = Qf(sf).at(-1);
      return (0, mf.jsxs)(mf.Fragment, {
        children: [(0, mf.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, mf.jsxs)("div", {
            className: kf()("LuckyCloverWallet", {
              Capped: Af && "Basic" !== Af
            }),
            style: Af && {
              "--luckyTierColour": hf[Af]
            },
            children: [(0, mf.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${lf.progress})`
              }
            }), Xf > 0 && (0, mf.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(tf=null===zf||void 0===zf?void 0:zf.delayMs)&&void 0!==tf?tf:0}ms`
              }
            }, Xf), (0, mf.jsx)("div", {
              ref: rf,
              className: kf()("LuckyCloverWalletIcon", zf && "Bounce"),
              style: {
                animationDelay: `${null!==(bf=null===zf||void 0===zf?void 0:zf.delayMs)&&void 0!==bf?bf:0}ms`
              },
              children: (0, mf.jsx)(jf.c, {
                itemName: Kf,
                amount: 0
              })
            }, null !== (If = null === zf || void 0 === zf ? void 0 : zf.id) && void 0 !== If ? If : 0), (0, mf.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: sf
            }), Af && (0, mf.jsx)(Pf.b, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, Tf.createPortal)(Cf.map((ff => (0, mf.jsx)(Zf, {
          flyer: ff,
          target: rf,
          onDone: () => {
            wf((tf => tf.filter((tf => tf.id !== ff.id))))
          }
        }, ff.id))), document.body)]
      })
    }

    function Zf(ff) {
      let {
        flyer: tf,
        target: If,
        onDone: bf
      } = ff;
      const Lf = (0, ef.useRef)(null);
      return (0, ef.useEffect)((() => {
        var ff;
        const ef = null === (ff = If.current) || void 0 === ff ? void 0 : ff.getBoundingClientRect();
        if (!Lf.current || !ef) return void bf();
        const {
          x: nf,
          y: Ef
        } = tf, af = nf + 140 * (Math.random() - .5), df = Ef - 30 - 40 * Math.random(), sf = Lf.current.animate([{
          transform: `translate(${nf}px, ${Ef}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${af}px, ${df}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${ef.left}px, ${ef.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: tf.delayMs,
          fill: "backwards"
        });
        return sf.onfinish = bf, () => {
          sf.cancel()
        }
      }), []), (0, mf.jsx)("div", {
        ref: Lf,
        className: "LuckyCloverFlying",
        children: (0, mf.jsx)(jf.c, {
          itemName: Kf,
          amount: 0
        })
      })
    }
    var xf = If(28);
    const Mf = "luckyGearUpgradeView",
      Wf = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function qf(ff) {
      var tf;
      return null !== (tf = Wf[ff.split(" ")[0]]) && void 0 !== tf ? tf : "#e07bff"
    }
    class gf {
      constructor(ff, tf) {
        this.selectedSlot = ff, this.itemAt = tf, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      Fs(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [If, bf, ef] of ff) this.rings.push({
          id: this.nextId++,
          slot: If,
          colour: qf(ef),
          until: tf + 1200
        }), If !== this.selectedSlot() && this.unseen.set(If, {
          from: bf,
          to: ef
        });
        this.Os()
      }
      tD() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const tf = this.rings.filter((tf => tf.until > ff));
        let If = tf.length !== this.rings.length;
        this.rings = tf;
        for (const [bf, {
            from: ef,
            to: Lf
          }] of this.unseen) {
          const ff = this.itemAt(bf);
          (bf === this.selectedSlot() || ff !== Lf && ff !== ef) && (this.unseen.delete(bf), If = !0)
        }
        If && this.Os()
      }
      Os() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, xf.f.Os(Mf, this.view)
      }
    }
    var pf = If(1761),
      Ff = If(64545);

    function Hf(ff) {
      let {
        ring: tf
      } = ff;
      const [If, bf] = (0, ef.useState)(null);
      return (0, ef.useLayoutEffect)((() => {
        var ff, If;
        bf(null !== (ff = null === (If = (0, Ff.c)(tf.slot)) || void 0 === If ? void 0 : If.getBoundingClientRect()) && void 0 !== ff ? ff : null)
      }), [tf]), If ? (0, mf.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: If.left,
          top: If.top,
          width: If.width,
          height: If.height,
          "--ringColour": tf.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function ft(ff) {
      let {
        slot: tf
      } = ff;
      const [If, bf] = (0, ef.useState)(null);
      return (0, ef.useLayoutEffect)((() => {
        const ff = new MutationObserver((() => {
          ef()
        }));
        let If = null;
        const ef = () => {
          var ef, Lf;
          const nf = null !== (ef = null !== (Lf = document.querySelector(".BottomMiddleElements")) && void 0 !== Lf ? Lf : document.querySelector(".InGameUi")) && void 0 !== ef ? ef : document.body;
          nf !== If && (ff.disconnect(), ff.observe(nf, {
            childList: !0,
            subtree: !0
          }), If = nf), bf((0, Ff.c)(tf))
        };
        return ef(), () => {
          ff.disconnect()
        }
      }), [tf]), If ? (0, Tf.createPortal)((0, mf.jsx)("div", {
        className: "LuckyGearUnseen"
      }), If) : null
    }

    function tt(ff) {
      let {
        controller: tf
      } = ff;
      const If = (0, pf.f)(Mf, tf.getView());
      return (0, mf.jsxs)(mf.Fragment, {
        children: [If.rings.map((ff => (0, mf.jsx)(Hf, {
          ring: ff
        }, ff.id))), If.unseenSlots.map((ff => (0, mf.jsx)(ft, {
          slot: ff
        }, ff)))]
      })
    }
    const It = function(ff, tf, If, nf) {
      let Ef, {
          localPlayerId: af
        } = nf,
        df = null;
      const sf = new Uf({
          itemAt: ff => Ef.getItemSlot(af, ff),
          selectedSlot: () => Ef.getSelectedInventorySlotI(af),
          swap: (ff, tf) => {
            Ef.swapInventorySlots(ff, tf)
          }
        }),
        Df = new gf((() => Ef.getSelectedInventorySlotI(af)), (ff => {
          var tf;
          return null === (tf = Ef.getItemSlot(af, ff)) || void 0 === tf ? void 0 : tf.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, Lf.b)()
        },
        onCreate: ff => {
          Ef = ff, df = (0, rf.R)((0, ef.createElement)(ef.Fragment, null, (0, ef.createElement)(Nf), (0, ef.createElement)(tt, {
            controller: Df
          })))
        },
        onClose: () => {
          var ff;
          null === (ff = df) || void 0 === ff || ff()
        },
        tD: () => {
          sf.tD(), Df.tD()
        },
        onReceivedMessageFromServer: (ff, tf) => {
          "luckyGearUpgrade" === ff && Df.Fs(tf)
        },
        onPlayerChangeBlock: (ff, tf, If, bf, ef, Lf) => {
          "Air" !== Lf && sf.onPlace(Lf)
        },
        onPlayerDropItem: (ff, tf, If, bf) => {
          sf.onDrop(tf, bf)
        },
        onPlayerAltAction: (ff, tf, If, ef, Lf, nf) => {
          if (!nf || "Mesh" !== Ef.getEntityType(nf)) return;
          const af = Ef.getEntityName(nf),
            df = Object.values(bf).find((ff => ff.name === af));
          df && Ef.openShop(ff, !1, df.shopTab)
        }
      }
    }
  },
  64155: (ff, tf, If) => {
    If.d(tf, {
      b: () => Ef
    });
    var bf = If(452),
      ef = If(40763),
      Lf = If(42494);
    const nf = ["Leaf Bed", "_Leaf Bed Head", ...bf.Mc.flatMap((ff => [`${ff} Bed`, `_${ff} Bed Head`, `${ff} Strongbed`, `_${ff} Strongbed Head`]))];

    function Ef() {
      let ff;
      return {
        onCreate(tf) {
          ff = tf
        },
        altVetoBlocks: nf,
        onPlayerAttemptAltAction(tf, If, bf, nf, Ef, af) {
          var df;
          if ((0, ef.c)(ff.getMetaInfo(Ef).rootName) && !ff.isEntityInteractable(af) && (0, Lf.e)(null === (df = ff.Tm(tf)) || void 0 === df ? void 0 : df.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  64545: (ff, tf, If) => {
    function bf(ff) {
      return document.querySelector(`.HotBar [data-inven-idx="${ff}"]`)
    }
    If.d(tf, {
      c: () => bf
    })
  },
  40070: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef,
      g: () => Lf
    });
    var bf = If(77);
    class ef {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ff) {
        if (ff !== this.value) {
          this.value = ff;
          for (const ff of this.listeners) ff()
        }
      }
      claim(ff) {
        return this.set(ff), () => {
          this.value === ff && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ff) {
        return this.listeners.add(ff), () => {
          this.listeners.delete(ff)
        }
      }
    }

    function Lf(ff) {
      const [tf, If] = (0, bf.useState)((() => ff.get()));
      return (0, bf.useEffect)((() => (If(ff.get()), ff.subscribe((() => {
        If(ff.get())
      })))), [ff]), tf
    }
  },
  40763: (ff, tf, If) => {
    function bf(ff) {
      return ff.includes("Leaf Bed")
    }

    function ef(ff) {
      return / Bed(?: Head)?(?:\||$)/.test(ff) && !bf(ff)
    }

    function Lf(ff) {
      return ff.includes(" Strongbed")
    }

    function nf(ff) {
      return bf(ff) || ef(ff) || Lf(ff)
    }
    If.d(tf, {
      c: () => nf,
      e: () => bf,
      i: () => Lf,
      j: () => ef
    })
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);