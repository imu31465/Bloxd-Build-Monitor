export const id = 24;
export const ids = [24];
export const modules = {
  40440: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Ne,
      e: () => me,
      f: () => Ae,
      h: () => ce,
      i: () => ie,
      j: () => pe,
      l: () => Pe
    });
    var le = je(37090),
      Me = je(3916),
      ae = je(3923),
      Re = je(11034),
      ne = je(1765),
      Ye = je(39934),
      re = je(69),
      oe = je(89),
      Ke = je(1515);

    function ie() {
      var ee;
      return (0, ne.f)(Me.g, (0, Me.D)()), (0, Ke.jsx)(Ke.Fragment, {
        children: null === (ee = (0, Me.D)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Ae(ee) {
      var Qe;
      let {
        show: je
      } = ee;
      (0, ne.f)(Me.g, (0, Me.D)());
      const Ye = null === (Qe = (0, Me.D)()) || void 0 === Qe ? void 0 : Qe.menu;
      return (0, re.useEffect)((() => {
        var ee;
        je || (null === Ye || void 0 === Ye || null === (ee = Ye.onClose) || void 0 === ee || ee.call(Ye), (0, ae.p)())
      }), [je, Ye]), (0, re.useEffect)((() => je ? (0, Re.f)(ae.y, ae.f) : void 0), [je]), (0, Ke.jsx)(le.e, {
        showing: je,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ye || void 0 === Ye ? void 0 : Ye.content
      })
    }
    const we = new Map;

    function fe(ee) {
      let Qe = we.get(ee);
      return Qe || (Qe = new Ye.d, we.set(ee, Qe)), Qe
    }

    function Ne(ee) {
      let {
        placement: Qe = "bottom"
      } = ee;
      const je = (0, re.useRef)(null);
      return (0, re.useLayoutEffect)((() => fe(Qe).claim(je.current)), [Qe]), (0, Ke.jsx)("div", {
        ref: je,
        id: `clientGameHud-${Qe}`,
        style: {
          display: "contents"
        }
      })
    }

    function Pe(ee) {
      return (0, Ye.h)(fe(ee))
    }

    function me(ee) {
      let {
        children: Qe,
        placement: je = "bottom"
      } = ee;
      const le = Pe(je);
      return le ? (0, oe.createPortal)(Qe, le) : null
    }
    const pe = new Ye.d;

    function ce() {
      const ee = (0, Ye.h)(pe);
      return (0, Ke.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, Ke.jsx)(Ne, {
          placement: "topCentre"
        })
      })
    }
  },
  37090: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae
    });
    var le = je(6156),
      Me = je(6160);

    function ae(ee) {
      let {
        children: Qe,
        showing: je,
        globallyUniqueKey: ae,
        alwaysMountChildren: Re = !1,
        doGameplayStartStopOnShow: ne = !0,
        keepsMovement: Ye = !1
      } = ee;
      return (0, Me.b)(!0, je, ae, Ye), (0, le.d)(ne, je), je || Re ? Qe : null
    }
  },
  11034: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => ae,
      f: () => Me
    });
    let le = null;
    const Me = function(ee) {
        const Qe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return le = Qe, () => {
          le === Qe && (le = null)
        }
      },
      ae = () => {
        var ee;
        return null !== (ee = le) && void 0 !== ee && ee.canCycle() ? le.cycle : null
      }
  },
  43644: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => eQ
    });
    const le = {
      trader: {
        name: "Lucky Trader",
        shopTab: "Basic Blocks"
      },
      wizard: {
        name: "Lucky Upgrades",
        shopTab: "Team Upgrades"
      }
    };
    var Me = je(69),
      ae = je(41897),
      Re = je(450);
    const ne = ["Basic", "Rare", "Super"];

    function Ye(ee, Qe) {
      return `${"Basic"===Qe?"":`${Qe} `}${"Simple"===ee?"":`${ee} `}Lucky Block`
    }
    const re = new Map(["Simple", "Building", "Weapon", "Armour", "Tools", "Food", "Potion"].flatMap((ee => ne.map((Qe => [Ye(ee, Qe), {
      category: ee,
      rarity: Qe
    }])))));
    re.keys();

    function oe(ee) {
      return re.get(ee)
    }
    const Ke = "Obsidian",
      ie = ["Cobweb"],
      Ae = [...["Red", "Blue", "Green", "Yellow"].map((ee => `${(0,Re.Z)(ee)} Wool`)), "Maple Wood Planks", "Cracked Stone Bricks", "Baked Clay", Ke, ...ie];

    function we(ee) {
      return Ae.includes(ee)
    }
    var fe = je(735);

    function Ne(ee, Qe) {
      const je = oe(ee);
      if (je) {
        const ee = oe(Qe);
        if (!ee) return;
        const le = ne.length - 1 - ne.indexOf(ee.rarity);
        return (ee.category === je.category ? 0 : 1) * ne.length + le
      }
      if (!we(ee)) return;
      if (Qe === ee) return 0;
      const le = ee => we(ee) && !ie.includes(ee) && ee !== Ke;
      return le(ee) && le(Qe) ? 1 : void 0
    }
    const Pe = [...Array.from({
      length: fe.m - fe.l
    }, ((ee, Qe) => fe.l + Qe)), ...Array.from({
      length: fe.l
    }, ((ee, Qe) => Qe))];
    class me {
      constructor(ee) {
        this.inventory = ee, this.pending = new Map
      }
      onPlace(ee) {
        var Qe;
        const je = this.inventory.selectedSlot(),
          le = this.inventory.itemAt(je);
        (null === le || void 0 === le ? void 0 : le.name) === ee && (null !== (Qe = le.amount) && void 0 !== Qe ? Qe : 1) <= 1 && pe(ee) && this.pending.set(je, ee)
      }
      onDrop(ee, Qe) {
        Qe < fe.l && null === this.inventory.itemAt(Qe) && pe(ee) && this.refill(Qe, ee)
      }
      IK() {
        const ee = [...this.pending];
        this.pending.clear();
        for (const [Qe, je] of ee) null === this.inventory.itemAt(Qe) && this.refill(Qe, je)
      }
      refill(ee, Qe) {
        const je = function(ee, Qe, je, le) {
          let Me, ae = 1 / 0;
          for (const Re of Pe) {
            if (Re === Qe) continue;
            const ne = le(Re);
            if (!ne || Re < fe.l && Qe !== je) continue;
            const Ye = Ne(ee, ne.name);
            void 0 !== Ye && Ye < ae && (Me = Re, ae = Ye)
          }
          return Me
        }(Qe, ee, this.inventory.selectedSlot(), this.inventory.itemAt);
        void 0 !== je && this.inventory.swap(ee, je)
      }
    }

    function pe(ee) {
      return !!oe(ee) || we(ee)
    }
    var ce = je(3916),
      ve = je(89),
      Se = je(1315),
      he = je.n(Se);
    const Ge = "Lucky Clover",
      Fe = {
        Basic: [35, 45],
        Rare: [100, 130],
        Super: [250, 330]
      };

    function ge(ee) {
      return Fe[ee][0]
    }

    function te(ee) {
      return ne.filter((Qe => ee >= ge(Qe)))
    }
    var Be = je(439),
      ze = je(3888),
      Le = je(20),
      Te = je(4743),
      Ue = je(2516),
      qe = je(40440),
      Je = je(1676);
    var We = je(4476),
      Ce = je(1515);
    const ye = {
      Basic: Re.K.whiteUiText,
      Rare: Re.K.goldUiText,
      Super: Re.K.cyanUiText
    };
    let Ie = 1;

    function He() {
      const ee = (0, ze.k)("currencyAmounts"),
        Qe = null === ee || void 0 === ee ? void 0 : ee.Clovers;
      return !Qe || Qe.hidden ? null : (0, Ce.jsx)(qe.e, {
        children: (0, Ce.jsx)(se, {
          amount: Qe.amount
        })
      })
    }

    function se(ee) {
      var Qe, je, le;
      let {
        amount: ae
      } = ee;
      const {
        openEverythingMenuName: Ye
      } = (0, Le.n)(["openEverythingMenuName"]), re = (0, Te.b)(), [oe, Ke] = (0, Me.useState)(ae), [ie, Ae] = (0, Me.useState)(null), [we, fe] = (0, Me.useState)(0), [Ne, Pe] = (0, Me.useState)([]), me = (0, Me.useRef)(ae), pe = (0, Me.useRef)(!1), ce = (0, Me.useRef)(null), Se = Ye === Be.r.SHOP;
      (0, Me.useEffect)((() => {
        const ee = me.current;
        if (me.current = ae, ae <= ee || Se) return void Ke(ae);
        const Qe = re || Ne.length > 0 || (0, We.b)() ? 0 : (je = ae - ee, le = !pe.current, je <= 0 || !le && je < 40 ? 0 : Math.min(4, Math.ceil(je / 30)));
        var je, le;
        if (pe.current = !0, te(ae).length > te(ee).length && fe(Ie++), Qe > 0) {
          const ee = [];
          for (let je = 0; je < Qe; je++) ee.push({
            id: Ie++,
            x: window.innerWidth / 2 + 60 * (Math.random() - .5),
            y: .58 * window.innerHeight + 30 * (Math.random() - .5),
            delayMs: 70 * je
          });
          Pe((Qe => [...Qe, ...ee]))
        }
        const Me = Qe > 0 ? 600 : 0;
        Ae({
          id: Ie++,
          delayMs: Me
        });
        const ne = performance.now() + Me;
        let Ye = 0;
        const oe = Qe => {
          const je = Re.c.clamp((Qe - ne) / 600, 0, 1);
          Ke(Math.round(ee + (ae - ee) * je)), je < 1 && (Ye = requestAnimationFrame(oe))
        };
        return Ye = requestAnimationFrame(oe), () => {
          cancelAnimationFrame(Ye)
        }
      }), [ae, Se]);
      const Fe = function(ee) {
          var Qe;
          const je = null !== (Qe = ne.find((Qe => ee < ge(Qe)))) && void 0 !== Qe ? Qe : "Super";
          return {
            rarity: je,
            progress: Re.c.clamp(ee / ge(je), 0, 1)
          }
        }(oe),
        ze = te(oe).at(-1);
      return (0, Ce.jsxs)(Ce.Fragment, {
        children: [(0, Ce.jsx)("div", {
          className: "LuckyCloverWalletAnchor",
          children: (0, Ce.jsxs)("div", {
            className: he()("LuckyCloverWallet", {
              Capped: ze && "Basic" !== ze
            }),
            style: ze && {
              "--luckyTierColour": ye[ze]
            },
            children: [(0, Ce.jsx)("div", {
              className: "LuckyCloverWalletFill",
              style: {
                transform: `scaleX(${Fe.progress})`
              }
            }), we > 0 && (0, Ce.jsx)("div", {
              className: "LuckyCloverWalletReached",
              style: {
                animationDelay: `${null!==(Qe=null===ie||void 0===ie?void 0:ie.delayMs)&&void 0!==Qe?Qe:0}ms`
              }
            }, we), (0, Ce.jsx)("div", {
              ref: ce,
              className: he()("LuckyCloverWalletIcon", ie && "Bounce"),
              style: {
                animationDelay: `${null!==(le=null===ie||void 0===ie?void 0:ie.delayMs)&&void 0!==le?le:0}ms`
              },
              children: (0, Ce.jsx)(Ue.c, {
                itemName: Ge,
                amount: 0
              })
            }, null !== (je = null === ie || void 0 === ie ? void 0 : ie.id) && void 0 !== je ? je : 0), (0, Ce.jsx)("span", {
              className: "LuckyCloverWalletAmount SmallTextBold",
              children: oe
            }), ze && (0, Ce.jsx)(Je.e, {
              className: "LuckyCloverWalletShop",
              name: "cart-shopping"
            })]
          })
        }), (0, ve.createPortal)(Ne.map((ee => (0, Ce.jsx)(be, {
          flyer: ee,
          target: ce,
          onDone: () => {
            Pe((Qe => Qe.filter((Qe => Qe.id !== ee.id))))
          }
        }, ee.id))), document.body)]
      })
    }

    function be(ee) {
      let {
        flyer: Qe,
        target: je,
        onDone: le
      } = ee;
      const ae = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        var ee;
        const Me = null === (ee = je.current) || void 0 === ee ? void 0 : ee.getBoundingClientRect();
        if (!ae.current || !Me) return void le();
        const {
          x: Re,
          y: ne
        } = Qe, Ye = Re + 140 * (Math.random() - .5), re = ne - 30 - 40 * Math.random(), oe = ae.current.animate([{
          transform: `translate(${Re}px, ${ne}px) scale(0.3)`,
          opacity: 0
        }, {
          transform: `translate(${Ye}px, ${re}px) scale(1.3)`,
          opacity: 1,
          offset: .3
        }, {
          transform: `translate(${Me.left}px, ${Me.top}px) scale(0.8)`,
          opacity: .9
        }], {
          duration: 750,
          easing: "ease-in",
          delay: Qe.delayMs,
          fill: "backwards"
        });
        return oe.onfinish = le, () => {
          oe.cancel()
        }
      }), []), (0, Ce.jsx)("div", {
        ref: ae,
        className: "LuckyCloverFlying",
        children: (0, Ce.jsx)(Ue.c, {
          itemName: Ge,
          amount: 0
        })
      })
    }
    var de = je(28);
    const ke = "luckyGearUpgradeView",
      Oe = {
        Wood: "#c8964f",
        Stone: "#b4b4b4",
        Iron: "#f2f2f2",
        Gold: "#ffd83d",
        Diamond: "#5cf2ea"
      };

    function Xe(ee) {
      var Qe;
      return null !== (Qe = Oe[ee.split(" ")[0]]) && void 0 !== Qe ? Qe : "#e07bff"
    }
    class xe {
      constructor(ee, Qe) {
        this.selectedSlot = ee, this.itemAt = Qe, this.rings = [], this.unseen = new Map, this.view = {
          rings: [],
          unseenSlots: []
        }, this.nextId = 0
      }
      getView() {
        return this.view
      }
      WK(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
        for (const [je, le, Me] of ee) this.rings.push({
          id: this.nextId++,
          slot: je,
          colour: Xe(Me),
          until: Qe + 1200
        }), je !== this.selectedSlot() && this.unseen.set(je, {
          from: le,
          to: Me
        });
        this.iK()
      }
      IK() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
        if (!this.rings.length && !this.unseen.size) return;
        const Qe = this.rings.filter((Qe => Qe.until > ee));
        let je = Qe.length !== this.rings.length;
        this.rings = Qe;
        for (const [le, {
            from: Me,
            to: ae
          }] of this.unseen) {
          const ee = this.itemAt(le);
          (le === this.selectedSlot() || ee !== ae && ee !== Me) && (this.unseen.delete(le), je = !0)
        }
        je && this.iK()
      }
      iK() {
        this.view = {
          rings: [...this.rings],
          unseenSlots: [...this.unseen.keys()]
        }, de.i.iK(ke, this.view)
      }
    }
    var Ee = je(1765),
      Ve = je(43590);

    function ue(ee) {
      let {
        ring: Qe
      } = ee;
      const [je, le] = (0, Me.useState)(null);
      return (0, Me.useLayoutEffect)((() => {
        var ee, je;
        le(null !== (ee = null === (je = (0, Ve.b)(Qe.slot)) || void 0 === je ? void 0 : je.getBoundingClientRect()) && void 0 !== ee ? ee : null)
      }), [Qe]), je ? (0, Ce.jsx)("div", {
        className: "LuckyGearRing",
        style: {
          left: je.left,
          top: je.top,
          width: je.width,
          height: je.height,
          "--ringColour": Qe.colour,
          "--ringMs": "1200ms"
        }
      }) : null
    }

    function Ze(ee) {
      let {
        slot: Qe
      } = ee;
      const [je, le] = (0, Me.useState)(null);
      return (0, Me.useLayoutEffect)((() => {
        const ee = new MutationObserver((() => {
          Me()
        }));
        let je = null;
        const Me = () => {
          var Me, ae;
          const Re = null !== (Me = null !== (ae = document.querySelector(".BottomMiddleElements")) && void 0 !== ae ? ae : document.querySelector(".InGameUi")) && void 0 !== Me ? Me : document.body;
          Re !== je && (ee.disconnect(), ee.observe(Re, {
            childList: !0,
            subtree: !0
          }), je = Re), le((0, Ve.b)(Qe))
        };
        return Me(), () => {
          ee.disconnect()
        }
      }), [Qe]), je ? (0, ve.createPortal)((0, Ce.jsx)("div", {
        className: "LuckyGearUnseen"
      }), je) : null
    }

    function De(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, Ee.f)(ke, Qe.getView());
      return (0, Ce.jsxs)(Ce.Fragment, {
        children: [je.rings.map((ee => (0, Ce.jsx)(ue, {
          ring: ee
        }, ee.id))), je.unseenSlots.map((ee => (0, Ce.jsx)(Ze, {
          slot: ee
        }, ee)))]
      })
    }
    const eQ = function(ee, Qe, je, Re) {
      let ne, {
          localPlayerId: Ye
        } = Re,
        re = null;
      const oe = new me({
          itemAt: ee => ne.getItemSlot(Ye, ee),
          selectedSlot: () => ne.getSelectedInventorySlotI(Ye),
          swap: (ee, Qe) => {
            ne.swapInventorySlots(ee, Qe)
          }
        }),
        Ke = new xe((() => ne.getSelectedInventorySlotI(Ye)), (ee => {
          var Qe;
          return null === (Qe = ne.getItemSlot(Ye, ee)) || void 0 === Qe ? void 0 : Qe.name
        }));
      return {
        plugins: {
          placeAgainstBeds: (0, ae.c)()
        },
        onCreate: ee => {
          ne = ee, re = (0, ce.T)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(He), (0, Me.createElement)(De, {
            controller: Ke
          })))
        },
        onClose: () => {
          var ee;
          null === (ee = re) || void 0 === ee || ee()
        },
        IK: () => {
          oe.IK(), Ke.IK()
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          "luckyGearUpgrade" === ee && Ke.WK(Qe)
        },
        onPlayerChangeBlock: (ee, Qe, je, le, Me, ae) => {
          "Air" !== ae && oe.onPlace(ae)
        },
        onPlayerDropItem: (ee, Qe, je, le) => {
          oe.onDrop(Qe, le)
        },
        onPlayerAltAction: (ee, Qe, je, Me, ae, Re) => {
          if (!Re || "Mesh" !== ne.getEntityType(Re)) return;
          const Ye = ne.getEntityName(Re),
            re = Object.values(le).find((ee => ee.name === Ye));
          re && ne.openShop(ee, !1, re.shopTab)
        }
      }
    }
  },
  41897: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne
    });
    var le = je(450),
      Me = je(40737),
      ae = je(6094);
    const Re = ["Leaf Bed", "_Leaf Bed Head", ...le.Pc.flatMap((ee => [`${ee} Bed`, `_${ee} Bed Head`, `${ee} Strongbed`, `_${ee} Strongbed Head`]))];

    function ne() {
      let ee;
      return {
        onCreate(Qe) {
          ee = Qe
        },
        altVetoBlocks: Re,
        onPlayerAttemptAltAction(Qe, je, le, Re, ne, Ye) {
          var re;
          if ((0, Me.d)(ee.getMetaInfo(ne).rootName) && !ee.isEntityInteractable(Ye) && (0, ae.d)(null === (re = ee.wae(Qe)) || void 0 === re ? void 0 : re.typeObj.type)) return "preventAction"
        }
      }
    }
  },
  43590: (ee, Qe, je) => {
    function le(ee) {
      return document.querySelector(`.HotBar [data-inven-idx="${ee}"]`)
    }
    je.d(Qe, {
      b: () => le
    })
  },
  39934: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me,
      h: () => ae
    });
    var le = je(69);
    class Me {
      constructor() {
        this.value = null, this.listeners = new Set
      }
      set(ee) {
        if (ee !== this.value) {
          this.value = ee;
          for (const ee of this.listeners) ee()
        }
      }
      claim(ee) {
        return this.set(ee), () => {
          this.value === ee && this.set(null)
        }
      }
      get() {
        return this.value
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
    }

    function ae(ee) {
      const [Qe, je] = (0, le.useState)((() => ee.get()));
      return (0, le.useEffect)((() => (je(ee.get()), ee.subscribe((() => {
        je(ee.get())
      })))), [ee]), Qe
    }
  },
  40737: (ee, Qe, je) => {
    function le(ee) {
      return ee.includes("Leaf Bed")
    }

    function Me(ee) {
      return / Bed(?: Head)?(?:\||$)/.test(ee) && !le(ee)
    }

    function ae(ee) {
      return ee.includes(" Strongbed")
    }

    function Re(ee) {
      return le(ee) || Me(ee) || ae(ee)
    }
    je.d(Qe, {
      d: () => Re,
      h: () => le,
      k: () => ae,
      o: () => Me
    })
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);