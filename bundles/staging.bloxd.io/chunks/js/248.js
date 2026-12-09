export const id = 248;
export const ids = [248];
export const modules = {
  37159: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Me,
      h: () => Re,
      i: () => ae
    });
    var le = je(69);
    const Me = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ee) {
        var Qe;
        return null !== (Qe = this.inFlight.get(ee)) && void 0 !== Qe ? Qe : 0
      }
      setInFlight(ee, Qe) {
        this.getInFlight(ee) !== Qe && (this.inFlight.set(ee, Qe), this.notify())
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      getLanding(ee) {
        var Qe, je;
        return null !== (Qe = null === (je = this.landings.get(ee)) || void 0 === je ? void 0 : je.at(-1)) && void 0 !== Qe ? Qe : null
      }
      hasLanding(ee, Qe) {
        var je, le;
        return null !== (je = null === (le = this.landings.get(ee)) || void 0 === le ? void 0 : le.includes(Qe)) && void 0 !== je && je
      }
      addLanding(ee, Qe) {
        var je;
        const le = null !== (je = this.landings.get(ee)) && void 0 !== je ? je : [];
        return this.landings.set(ee, [...le, Qe]), this.notify(), () => {
          this.landings.set(ee, this.landings.get(ee).filter((ee => ee !== Qe))), this.notify()
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    };

    function ae(ee, Qe) {
      const [je, ae] = (0, le.useState)((() => Me.getInFlight(ee)));
      return (0, le.useLayoutEffect)((() => {
        const Qe = () => {
          ae(Me.getInFlight(ee))
        };
        return Qe(), Me.subscribe(Qe)
      }), [ee]), Math.max(0, Qe - je)
    }

    function Re(ee, Qe) {
      let je = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, le.useLayoutEffect)((() => {
        if (je) return Me.addLanding(ee, Qe.current)
      }), [ee, Qe, je])
    }
  },
  43603: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    var le = je(43612);
    async function Me() {
      const {
        averageColors: ee
      } = await je.e(263).then((() => je(37348)));
      return new le.c(ee)
    }
  },
  43571: (ee, Qe, je) => {
    je.d(Qe, {
      e: () => Ye
    });
    var le = je(40508),
      Me = je(1412),
      ae = je(1474),
      Re = je(42391),
      ne = je(42460);
    class Ye {
      constructor(ee, Qe) {
        var je;
        this.classes = ee, this.distanceKey = Qe, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.sw = !1, this.kS = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.kS), null === (je = window.visualViewport) || void 0 === je || je.addEventListener("resize", this.kS)
      }
      bindMarker(ee) {
        const Qe = this.refs.get(ee);
        if (Qe) return Qe;
        const je = Qe => {
          var le;
          null === (le = this.markers.get(ee)) || void 0 === le || le.stopObserving(), this.markers.delete(ee), Qe && !this.sw ? (this.markers.set(ee, this.mount(Qe)), this.refs.set(ee, je)) : this.refs.delete(ee)
        };
        return this.refs.set(ee, je), je
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ee) {
        this.render = ee
      }
      update(ee, Qe, je, le, Me) {
        const ae = this.markers.get(ee);
        ae && (ae.target ??= [0, 0, 0], ae.target[0] = Qe, ae.target[1] = je, ae.target[2] = le, this.place(ae), this.da(ae, Me && Math.hypot(Qe - Me[0], je - Me[1], le - Me[2])))
      }
      toggleClass(ee, Qe, je) {
        var le;
        null === (le = this.markers.get(ee)) || void 0 === le || le.root.classList.toggle(Qe, je)
      }
      dispose() {
        var ee;
        this.sw = !0, window.removeEventListener("resize", this.kS), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", this.kS);
        for (const Qe of this.markers.values()) Qe.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ee) {
        const {
          render: Qe,
          viewport: je
        } = this;
        if (!Qe || !ee.target) return;
        const le = (50 - Qe.screenBandPct.y) / 100 * je.height,
          Me = {
            x: ee.halfSize.width + 8,
            top: ee.halfSize.height + 8,
            bottom: ee.halfSize.height + ee.labelsBelow + le
          },
          ae = Qe.projectWorldPosToViewport(ee.target),
          Ye = null !== ae && void 0 !== ae ? ae : Qe.projectWorldPosToScreenPos(ee.target),
          re = (0, ne.b)({
            x: Ye.x,
            y: Ye.y,
            text: ae
          }, Me, je);
        (0, Re.b)(ee.root, Math.round(100 * re.x) / 100, Math.round(100 * re.y) / 100)
      }
      da(ee, Qe) {
        if (null === Qe) return void(null !== ee.metres && (ee.metres = null, ee.distance.textContent = ""));
        const je = Date.now();
        (null === ee.metres || (0, le.b)(Qe, ee.metres, ee.metresShownAt)) && (ee.metres = Math.round(Qe), ee.metresShownAt = je, ee.distance.textContent = (0, Me.z)(ae.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ee.metres)
        }))
      }
      mount(ee) {
        const Qe = {
            root: ee,
            distance: ee.querySelector(`.${this.classes.distance}`),
            halfSize: {
              width: 0,
              height: 0
            },
            labelsBelow: 0,
            target: null,
            metres: null,
            metresShownAt: 0,
            stopObserving: () => {}
          },
          je = ee.querySelector(`.${this.classes.labels}`),
          le = new ResizeObserver((() => {
            Qe.halfSize = {
              width: Math.max(ee.offsetWidth, je.offsetWidth) / 2,
              height: ee.offsetHeight / 2
            }, Qe.labelsBelow = je.offsetTop + je.offsetHeight - ee.offsetHeight, this.place(Qe)
          }));
        return le.observe(ee, {
          box: "border-box"
        }), le.observe(je, {
          box: "border-box"
        }), Qe.stopObserving = () => {
          le.disconnect()
        }, Qe
      }
    }
  },
  43582: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => xR
    });
    const le = ["market", "demolition", "mining", "woodcutting", "farming"];
    var Me = je(69),
      ae = je(28),
      Re = je(42631),
      ne = je(3923),
      Ye = je(3916),
      re = je(43571),
      oe = je(4476);
    const Ke = "greenvilleBackpackView";
    class ie {
      constructor(ee, Qe) {
        this.iK = ee, this.onCentredBurst = Qe, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      WK(ee) {
        if ("hide" === ee[0]) this.view = null;
        else if ("show" === ee[0]) {
          var Qe, je;
          const [, le, Me, ae, Re] = ee;
          this.view = {
            bag: le,
            capacity: Me,
            shardsPerItem: ae,
            pile: Re.flatMap((ee => {
              let [Qe, je] = ee;
              return Array(je).fill(Qe)
            })),
            total: Re.reduce(((ee, Qe) => {
              let [, je] = Qe;
              return ee + je
            }), 0),
            contents: Re,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Qe = null === (je = this.view) || void 0 === je ? void 0 : je.unload) && void 0 !== Qe ? Qe : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ee[0]} with no backpack shown`);
          if ("unload" === ee[0]) {
            const Qe = this.view.total >= this.view.capacity && !(0, oe.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ee[1],
                bursting: Qe
              }
            }, Qe && this.startBurst()
          } else {
            var le, Me;
            const Qe = ee[1],
              je = this.view.contents.find((ee => {
                let [je] = ee;
                return je === Qe
              })),
              ae = this.view.contents.filter((ee => {
                let [je] = ee;
                return je !== Qe
              })),
              Re = null !== (le = null === je || void 0 === je ? void 0 : je[1]) && void 0 !== le ? le : 0,
              ne = null !== (Me = null === je || void 0 === je ? void 0 : je[2]) && void 0 !== Me ? Me : 0;
            "shard" === ee[0] ? this.view = {
              ...this.view,
              contents: [...ae, [Qe, Re, ne + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...ae, [Qe, Re + 1, 0]],
              pile: [...this.view.pile, Qe],
              arrival: {
                item: Qe,
                token: ++this.arrivalToken,
                fromShards: ne > 0
              }
            }
          }
        }
        this.iK(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ee;
          this.burstTimer = null;
          const Qe = null === (ee = this.view) || void 0 === ee ? void 0 : ee.unload;
          Qe && (this.view = {
            ...this.view,
            unload: {
              ...Qe,
              bursting: !1
            }
          }, this.iK(this.view))
        }), 900)
      }
    }
    var Ae = je(1315),
      we = je.n(Ae),
      fe = je(40440),
      Ne = je(2516),
      Pe = je(4743),
      me = je(1765);
    const pe = je.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const ce = je.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var ve = je(1515);
    const Se = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: pe,
          front: ce
        }
      },
      he = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      Ge = (0, Me.forwardRef)((function(ee, Qe) {
        let {
          bag: je,
          contents: le,
          pile: Me,
          capacity: ae,
          full: Re,
          children: ne
        } = ee;
        const Ye = Se[je];
        return (0, ve.jsxs)("div", {
          ref: Qe,
          className: we()("GreenvilleBackpackBag", Ye.className, {
            Full: Re
          }),
          children: [ne, (0, ve.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Ye.back,
            alt: "",
            draggable: !1
          }), "rucksack" === je && (0, ve.jsx)(ge, {
            contents: le,
            capacity: ae
          }), "basket" === je && (0, ve.jsx)(te, {
            pile: Me
          }), null !== Ye.front && (0, ve.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: Ye.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function Fe() {
      for (const {
          back: ee,
          front: Qe
        }
        of Object.values(Se))
        for (const je of null === Qe ? [ee] : [ee, Qe]) {
          const ee = new Image;
          ee.src = je, ee.decode().catch((ee => {
            console.error("[greenville] bag art failed to load", je, ee)
          }))
        }
    }

    function ge(ee) {
      let {
        contents: Qe,
        capacity: je
      } = ee;
      const le = [...Qe].sort(((ee, Qe) => {
        let [je] = ee, [le] = Qe;
        return je.localeCompare(le)
      }));
      let Me = 0;
      return (0, ve.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: le.map((ee => {
          let [Qe, le] = ee;
          const ae = Math.min(1 - Me, le / je),
            Re = (0, ve.jsx)(Be, {
              item: Qe,
              below: Me,
              share: ae
            }, Qe);
          return Me += ae, Re
        }))
      })
    }

    function te(ee) {
      let {
        pile: Qe
      } = ee;
      return (0, ve.jsx)(ve.Fragment, {
        children: Qe.map(((ee, Qe) => {
          const [je, le, Me] = he[Qe];
          return (0, ve.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${je}%`,
              top: `${le}%`,
              rotate: `${Me}deg`
            },
            children: (0, ve.jsx)(Ne.c, {
              itemName: ee,
              amount: 0
            })
          }, Qe)
        }))
      })
    }
    const Be = (0, Me.memo)((function(ee) {
      let {
        item: Qe,
        below: je,
        share: le
      } = ee;
      return (0, ve.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${je})`,
          height: `calc(var(--rise) * ${le} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ee, je) => (0, ve.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, ve.jsx)(Ne.c, {
            itemName: Qe,
            amount: 0
          })
        }, je)))
      })
    }));
    var ze = je(89),
      Le = je(20),
      Te = je(2328),
      Ue = je(1412);
    const qe = [{
      transform: "scale(1)"
    }, {
      transform: "scale(1.18, 0.78)",
      offset: .2
    }, {
      transform: "scale(0.88, 1.22) rotate(-5deg)",
      offset: .45
    }, {
      transform: "scale(1.05, 0.96) rotate(3deg)",
      offset: .7
    }, {
      transform: "scale(1)"
    }];

    function Je(ee, Qe) {
      const je = ee.getBoundingClientRect(),
        le = Qe.left + Qe.width / 2 - (je.left + je.width / 2);
      return ee.animate([{
        transform: `translate(${le}px, ${Qe.bottom-je.bottom}px) scale(${Qe.width/je.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function We(ee) {
      let {
        view: Qe,
        bursting: je,
        leaving: le,
        bagRef: ae,
        cornerBag: Re,
        leftFrom: ne
      } = ee;
      const {
        t: Ye
      } = (0, Ue.F)(), {
        isTouchScreen: re
      } = (0, Le.n)(["isTouchScreen"]), Ke = (0, Me.useRef)(null), ie = (0, Me.useRef)(je).current;
      return (0, Me.useLayoutEffect)((() => {
        const ee = Ke.current,
          Qe = ie || (0, oe.b)() ? null : Je(ee, Re.current.getBoundingClientRect());
        return () => {
          ne.current = ee.getBoundingClientRect(), null === Qe || void 0 === Qe || Qe.cancel()
        }
      }), [ie, Re, ne]), (0, Me.useLayoutEffect)((() => {
        if (!je || (0, oe.b)()) return;
        const ee = ae.current.animate(qe, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ee.cancel()
        }
      }), [je, ae]), (0, ze.createPortal)((0, ve.jsxs)("div", {
        className: we()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === Qe.bag,
          Bursting: je,
          Leaving: le
        }),
        role: "status",
        children: [(0, ve.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Ye("basket" === Qe.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, ve.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, ve.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, ve.jsx)("div", {
            ref: Ke,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, ve.jsx)(Ge, {
              ref: ae,
              bag: Qe.bag,
              contents: Qe.contents,
              pile: Qe.pile,
              capacity: Qe.capacity,
              full: !je
            })
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === Qe.bag && Ye("greenvilleGame:basketReturnClerk"), "rucksack" === Qe.bag && re && Ye("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === Qe.bag && !re && (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)(Te.b, {
              noaAction: "SpecialAction2"
            }), Ye("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var Ce = je(2379),
      ye = je(43590);
    const Ie = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let He = 1;

    function se(ee) {
      let {
        x: Qe,
        y: je
      } = ee;
      return {
        x: Math.min(Math.max(Qe, 32), window.innerWidth - 32),
        y: Math.min(Math.max(je, 32), window.innerHeight - 32)
      }
    }

    function be(ee) {
      let {
        unload: Qe,
        from: je
      } = ee;
      const le = (0, Pe.b)(),
        [ae, Re] = (0, Me.useState)([]),
        [ne, Ye] = (0, Me.useState)([]),
        re = (0, Me.useRef)(null),
        Ke = (0, Me.useRef)(null === Qe || void 0 === Qe ? void 0 : Qe.token);
      (0, Me.useLayoutEffect)((() => {
        if (null !== Qe && Qe.token !== Ke.current && (Ke.current = Qe.token, !le && !(0, oe.b)())) {
          const ee = function(ee, Qe) {
            const je = Math.max(1, Math.min(4, Math.floor(14 / ee.items.length))),
              le = [];
            for (const [ae, Re] of ee.items) {
              const ee = Math.min(Re, je);
              for (let Qe = 0; Qe < ee; Qe++) le.push({
                item: ae,
                gain: Qe === ee - 1 ? Re : null
              })
            }
            const Me = {
              x: Qe.left + Qe.width / 2,
              y: Qe.top + .55 * Qe.height
            };
            return le.map(((ee, je) => {
              let {
                item: ae,
                gain: Re
              } = ee;
              const ne = (240 * (je + .5) / le.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Ye = Qe.height * (.6 + .35 * Math.random());
              return {
                id: He++,
                item: ae,
                order: je,
                from: Me,
                burstTo: se({
                  x: Me.x + Math.cos(ne) * Ye,
                  y: Me.y + Math.sin(ne) * Ye
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Re
              }
            }))
          }(Qe, je.current.getBoundingClientRect());
          Re((Qe => [...Qe, ...ee]))
        }
      }), [Qe]), (0, Me.useEffect)((() => () => {
        var ee;
        null === (ee = re.current) || void 0 === ee || ee.cancel()
      }), []);
      const ie = (0, Me.useCallback)(((ee, Qe) => {
          var je;
          null !== Qe && void 0 !== Qe && Qe.slot && (null === (je = re.current) || void 0 === je || je.cancel(), re.current = Qe.element.animate(Ie, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Qe && null !== ee.gain) {
            const je = Qe.element.getBoundingClientRect(),
              le = {
                id: ee.id,
                item: ee.item,
                count: ee.gain,
                at: {
                  x: je.left + je.width / 2,
                  y: je.top
                }
              };
            Ye((ee => [...ee, le]))
          }
          Re((Qe => Qe.filter((Qe => Qe.id !== ee.id))))
        }), []),
        Ae = (0, Me.useCallback)((ee => {
          Ye((Qe => Qe.filter((Qe => Qe.id !== ee))))
        }), []);
      return (0, ze.createPortal)((0, ve.jsxs)(ve.Fragment, {
        children: [ae.map((ee => (0, ve.jsx)(ke, {
          flight: ee,
          onLanded: ie
        }, ee.id))), ne.map((ee => (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ee.at.x,
            top: ee.at.y
          },
          onAnimationEnd: () => {
            Ae(ee.id)
          },
          children: ["+", ee.count, (0, ve.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, ve.jsx)(Ne.c, {
              itemName: ee.item,
              amount: 0
            })
          })]
        }, ee.id)))]
      }), document.body)
    }

    function de(ee, Qe, je) {
      let {
        x: le,
        y: Me
      } = ee;
      return `translate(${le}px, ${Me}px) scale(${Qe}) rotate(${je}deg)`
    }

    function ke(ee) {
      let {
        flight: Qe,
        onLanded: je
      } = ee;
      const le = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => {
        const {
          from: ee,
          burstTo: Me,
          spinDeg: ae,
          order: Re
        } = Qe, ne = le.current, Ye = ne.animate([{
          transform: de(ee, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: de(Me, 1.3, ae),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Re,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let re = null;
        return Ye.onfinish = () => {
          const ee = function(ee) {
            const Qe = Ce.gameBridge.latest("hotbar").items.findIndex((Qe => (null === Qe || void 0 === Qe ? void 0 : Qe.name) === ee)),
              je = -1 === Qe ? null : (0, ye.b)(Qe);
            if (null !== je) return {
              element: je,
              slot: !0
            };
            const le = document.querySelector(".HotBar");
            return null === le ? null : {
              element: le,
              slot: !1
            }
          }(Qe.item);
          if (null === ee) return void je(Qe, null);
          const le = ee.element.getBoundingClientRect();
          re = ne.animate([{
            transform: de(Me, 1.3, ae),
            easing: "ease-out"
          }, {
            transform: de({
              x: Me.x,
              y: Me.y - 24
            }, 1.4, 1.1 * ae),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: de({
              x: le.left + le.width / 2,
              y: le.top + le.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Re,
            fill: "both"
          }), re.onfinish = () => {
            je(Qe, ee)
          }
        }, () => {
          Ye.onfinish = null, Ye.cancel(), null !== re && (re.onfinish = null, re.cancel())
        }
      }), [Qe, je]), (0, ve.jsx)("div", {
        ref: le,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, ve.jsx)(Ne.c, {
          itemName: Qe.item,
          amount: 0
        })
      })
    }
    const Oe = 1800,
      Xe = [{
        transform: "scale(1)"
      }, {
        transform: "scale(1.12, 0.86)",
        offset: .3
      }, {
        transform: "scale(0.96, 1.05)",
        offset: .65
      }, {
        transform: "scale(1)"
      }],
      xe = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let Ee = 1;

    function Ve(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(Ke, null), (0, Me.useEffect)(Fe, []);
      const je = Qe.getView();
      return null === je ? null : (0, ve.jsx)(fe.e, {
        placement: "bottomLeft",
        children: (0, ve.jsx)(ue, {
          view: je
        })
      })
    }

    function ue(ee) {
      let {
        view: Qe
      } = ee;
      const je = (0, Pe.b)(),
        [le, ae] = (0, Me.useState)([]),
        Re = (0, Me.useRef)(null),
        ne = (0, Me.useRef)(null),
        Ye = (0, Me.useRef)(null),
        re = (0, Me.useRef)(null),
        Ke = (0, Me.useRef)([]),
        ie = (0, Me.useRef)({
          arrival: Qe.arrival,
          showToken: Qe.showToken
        }),
        {
          arrival: Ae,
          showToken: fe,
          unload: me
        } = Qe,
        pe = null !== me && me.bursting;
      (0, Me.useLayoutEffect)((() => {
        var ee;
        if (fe !== ie.current.showToken) ae([]);
        else if (null !== Ae && Ae.token !== (null === (ee = ie.current.arrival) || void 0 === ee ? void 0 : ee.token) && !(0, oe.b)()) {
          const ee = {
            id: Ee++,
            item: Ae.item,
            fromShards: Ae.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          ae((Qe => Qe.length < 6 ? [...Qe, ee] : Qe))
        }
        ie.current = {
          arrival: Ae,
          showToken: fe
        }
      }), [Ae, fe]), (0, Me.useEffect)((() => () => {
        for (const ee of Ke.current) ee.cancel()
      }), []);
      const ce = (0, Me.useCallback)((() => {
          for (const ee of Ke.current) ee.cancel();
          Ke.current = [Re.current.animate(Xe, {
            duration: 300,
            easing: "ease-out"
          }), re.current.animate(xe, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        Se = (0, Me.useCallback)((ee => {
          ae((Qe => Qe.filter((Qe => Qe.id !== ee)))), ce()
        }), [ce]),
        he = Qe.total - le.length,
        Fe = he >= Qe.capacity,
        ge = function(ee) {
          const [Qe, je] = (0, Me.useState)(null);
          return (0, Me.useLayoutEffect)((() => {
            if (!ee) return void je(null);
            je("shown");
            const Qe = window.setTimeout((() => {
                je("leaving")
              }), Oe),
              le = window.setTimeout((() => {
                je(null)
              }), 2050);
            return () => {
              window.clearTimeout(Qe), window.clearTimeout(le)
            }
          }), [ee]), Qe
        }("basket" === Qe.bag && Fe),
        te = !je && ("basket" === Qe.bag ? null !== ge : Fe || pe);
      (0, Me.useLayoutEffect)((() => {
        const ee = Ye.current;
        if (te || null === ee) return;
        if (Ye.current = null, (0, oe.b)()) return;
        const Qe = Je(Re.current, ee);
        return () => {
          Qe.cancel()
        }
      }), [te]);
      const Be = Qe.contents.map((ee => {
          let [je, Me, ae] = ee;
          const Re = le.filter((ee => ee.item === je)),
            ne = Re.some((ee => ee.fromShards));
          return [je, Me - Re.length, ne ? Qe.shardsPerItem : ae]
        })),
        ze = Be.filter((ee => {
          let [, Qe, je] = ee;
          return Qe > 0 || je > 0
        })).reverse().slice(0, 4);
      return (0, ve.jsxs)("div", {
        className: we()("GreenvilleBackpack", {
          Basket: "basket" === Qe.bag,
          Away: te
        }),
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, ve.jsx)("span", {
            ref: re,
            className: we()("GreenvilleBackpackTotal", {
              Full: Fe
            }),
            children: he
          }), (0, ve.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Qe.capacity]
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, ve.jsx)(Ge, {
            ref: Re,
            bag: Qe.bag,
            contents: Be,
            pile: Qe.pile.slice(0, Qe.pile.length - le.length),
            capacity: Qe.capacity,
            full: Fe,
            children: le.map((ee => (0, ve.jsx)(De, {
              drop: ee,
              onLanded: Se
            }, ee.id)))
          }), te && (0, ve.jsx)(We, {
            view: Qe,
            bursting: pe,
            leaving: "leaving" === ge,
            bagRef: ne,
            cornerBag: Re,
            leftFrom: Ye
          }), (0, ve.jsx)(be, {
            unload: me,
            from: te ? ne : Re
          }), (0, ve.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: ze.length > 0 && (0, ve.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: ze.map((ee => {
                let [je, le, Me] = ee;
                return (0, ve.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, ve.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, ve.jsx)(Ne.c, {
                      itemName: je,
                      amount: 0
                    })
                  }), le > 0 && (0, ve.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", le]
                  }), Me > 0 && (0, ve.jsx)(Ze, {
                    shards: Me,
                    shardsPerItem: Qe.shardsPerItem
                  })]
                }, je)
              }))
            })
          })]
        })]
      })
    }

    function Ze(ee) {
      let {
        shards: Qe,
        shardsPerItem: je
      } = ee;
      return (0, ve.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: je
        }, ((ee, je) => (0, ve.jsx)("span", {
          className: we()("GreenvilleBackpackShard", {
            Filled: je < Qe
          })
        }, je)))
      })
    }

    function De(ee) {
      let {
        drop: Qe,
        onLanded: je
      } = ee;
      const le = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        const {
          driftEm: ee,
          spinDeg: Me
        } = Qe, ae = le.current.animate([{
          transform: `translate(${ee}em, -3.2em) rotate(${Me}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ee}em, -2.4em) rotate(${.7*Me}deg) scale(1.1)`,
          opacity: 1,
          offset: .25
        }, {
          transform: "translate(0, 0.3em) rotate(0deg) scale(0.7)",
          opacity: 1,
          offset: .85
        }, {
          transform: "translate(0, 1em) scale(0.5)",
          opacity: 1
        }], {
          duration: 420,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        });
        return ae.onfinish = () => {
          je(Qe.id)
        }, () => {
          ae.onfinish = null, ae.cancel()
        }
      }), [Qe, je]), (0, ve.jsx)("div", {
        ref: le,
        className: "GreenvilleBackpackFalling",
        children: (0, ve.jsx)(Ne.c, {
          itemName: Qe.item,
          amount: 0
        })
      })
    }
    var eQ = je(37165),
      QQ = je(3888),
      jQ = je(37159);
    const lQ = "gold",
      MQ = "Gold Coin";

    function aQ() {
      var ee, Qe;
      return null !== (ee = null === (Qe = (0, QQ.k)("currencyAmounts")) || void 0 === Qe ? void 0 : Qe[lQ].amount) && void 0 !== ee ? ee : 0
    }
    const RQ = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      nQ = [{
        transform: "scale(1)",
        filter: "brightness(1)"
      }, {
        transform: "scale(1.3)",
        filter: "brightness(1.5)",
        offset: .3
      }, {
        transform: "scale(1)",
        filter: "brightness(1)"
      }];
    let YQ = 1;

    function rQ(ee) {
      var Qe;
      let {
        sounds: je
      } = ee;
      const le = null === (Qe = (0, QQ.k)("currencyAmounts")) || void 0 === Qe ? void 0 : Qe[lQ];
      return !le || le.hidden ? null : (0, ve.jsx)(oQ, {
        gold: le.amount,
        sounds: je
      })
    }

    function oQ(ee) {
      let {
        gold: Qe,
        sounds: je
      } = ee;
      const le = (0, Pe.b)(),
        [ae, Re] = (0, Me.useState)([]),
        ne = (0, Me.useRef)(null),
        Ye = (0, Me.useRef)(null),
        re = (0, Me.useRef)(null),
        Ke = (0, Me.useRef)(null),
        ie = (0, Me.useRef)(Qe);
      (0, Me.useLayoutEffect)((() => {
        const ee = Qe - ie.current;
        if (ie.current = Qe, !(ee <= 0) && (je.onGain(), !le && !(0, oe.b)())) {
          const Qe = function(ee) {
            const Qe = Math.max(1, Math.min(8, Math.floor(ee))),
              je = Math.floor(ee / Qe),
              le = [];
            for (let Me = 0; Me < Qe; Me++) {
              const ae = -Math.PI / 2 + (1 === Qe ? 0 : 2.4 * (Me / (Qe - 1) - .5)) + .3 * (Math.random() - .5),
                Re = 40 + 35 * Math.random();
              le.push({
                id: YQ++,
                burst: {
                  x: Math.cos(ae) * Re,
                  y: Math.sin(ae) * Re
                },
                gold: Me === Qe - 1 ? ee - je * (Qe - 1) : je,
                delayMs: 45 * Me,
                step: Me,
                steps: Qe
              })
            }
            return le
          }(ee);
          Re((ee => [...ee, ...Qe.slice(0, Math.max(0, 24 - ee.length))]))
        }
      }), [Qe]), (0, Me.useEffect)((() => () => {
        var ee;
        null === (ee = re.current) || void 0 === ee || ee.cancel()
      }), []), (0, Me.useLayoutEffect)((() => () => {
        jQ.e.setInFlight(lQ, 0)
      }), []);
      const Ae = (0, Me.useCallback)(((ee, Qe) => {
          Ke.current = Qe, je.onCoinLanded(ee.step, ee.steps), Re((Qe => Qe.filter((Qe => {
            let {
              id: je
            } = Qe;
            return je !== ee.id
          }))))
        }), [je]),
        we = ae.length,
        fe = (0, Me.useRef)(we);
      (0, Me.useEffect)((() => {
        var ee, Qe;
        we < fe.current && (null === (ee = re.current) || void 0 === ee || ee.cancel(), re.current = (null !== (Qe = Ke.current) && void 0 !== Qe ? Qe : ne.current).animate(0 === we ? nQ : RQ, {
          duration: 0 === we ? 380 : 160,
          easing: "ease-out"
        }));
        fe.current = we
      }), [we]);
      const me = ae.reduce(((ee, Qe) => ee + Qe.gold), 0);
      return (0, Me.useLayoutEffect)((() => {
        jQ.e.setInFlight(lQ, me)
      }), [me]), (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, ve.jsxs)("div", {
            ref: ne,
            className: "GreenvilleGoldPurseBody",
            children: [(0, ve.jsx)("span", {
              ref: Ye,
              className: "GreenvilleGoldPurseIcon",
              children: (0, ve.jsx)(Ne.c, {
                itemName: MQ,
                amount: 0
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, eQ.e)(Math.max(0, Qe - me))
            })]
          })
        }), (0, ze.createPortal)(ae.map((ee => (0, ve.jsx)(KQ, {
          coin: ee,
          target: Ye,
          onLanded: Ae
        }, ee.id))), document.body)]
      })
    }

    function KQ(ee) {
      let {
        coin: Qe,
        target: je,
        onLanded: le
      } = ee;
      const ae = (0, Me.useRef)(null),
        [Re] = (0, Me.useState)((() => jQ.e.getLanding(lQ))),
        [ne, Ye] = (0, Me.useState)(null !== Re);
      return (0, Me.useEffect)((() => {
        const ee = (null !== Re && void 0 !== Re ? Re : je.current).getBoundingClientRect(),
          {
            burst: Me
          } = Qe,
          ne = window.innerWidth / 2,
          re = window.innerHeight / 2,
          oe = ee.left + ee.width / 2,
          Ke = ee.top + ee.height / 2,
          ie = ae.current.animate([{
            transform: `translate(${ne}px, ${re}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${ne+.7*Me.x}px, ${re+.7*Me.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${ne+Me.x}px, ${re+Me.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${ne+Me.x}px, ${re+Me.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${oe}px, ${Ke}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Qe.delayMs,
            fill: "both"
          });
        let Ae = ie;
        Ae.onfinish = () => {
          le(Qe, Re)
        };
        const we = jQ.e.subscribe((() => {
          var ee;
          if (null === Re || Ae !== ie || jQ.e.hasLanding(lQ, Re)) return;
          const Me = je.current.getBoundingClientRect();
          ie.commitStyles(), Ae = ae.current.animate([{
            transform: `translate(${Me.left+Me.width/2}px, ${Me.top+Me.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Qe.delayMs - Number(null !== (ee = ie.currentTime) && void 0 !== ee ? ee : 0)),
            easing: "ease-in",
            fill: "both"
          }), Ae.onfinish = () => {
            le(Qe, null)
          }, ie.onfinish = null, ie.cancel(), Ye(!1)
        }));
        return () => {
          we(), Ae.onfinish = null, Ae.cancel()
        }
      }), [Qe, je, Re, le]), (0, ve.jsx)("div", {
        ref: ae,
        className: we()("GreenvilleGoldCoin", {
          IntoMenu: ne
        }),
        children: (0, ve.jsx)(Ne.c, {
          itemName: MQ,
          amount: 0
        })
      })
    }
    var iQ = je(42376);
    class AQ {
      constructor(ee) {
        this.onTimedOut = ee, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iQ.e;
        this.timer ??= setTimeout(this.onTimeout, ee)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class wQ {
      constructor(ee, Qe) {
        this.send = ee, this.onAnswersTimedOut = Qe, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const ee = performance.now();
          for (; this.unanswered.length > 0 && ee - this.unanswered[0].sentAtMs >= iQ.e;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new AQ(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((ee => {
          let {
            request: Qe
          } = ee;
          return Qe
        }))
      }
      LK() {
        return 0 === this.unanswered.length
      }
      push(ee) {
        const Qe = this.nextId++;
        this.unanswered.push({
          request: ee,
          id: Qe,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(ee, Qe)
      }
      takeAnswer(ee) {
        const Qe = this.unanswered.findIndex((Qe => Qe.id === ee));
        if (-1 === Qe) return null;
        const {
          request: je
        } = this.unanswered[Qe];
        return this.unanswered.splice(0, Qe + 1), this.waitForOldest(), je
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + iQ.e - performance.now()))
      }
    }
    class fQ {
      constructor(ee, Qe, je) {
        this.confirmed = ee, this.send = Qe, this.onAnswersTimedOut = je, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new AQ(this.onAnswerTimeout)
      }
      confirm(ee) {
        this.confirmed = ee
      }
      getLastPending() {
        var ee, Qe;
        return null !== (ee = this.held) && void 0 !== ee ? ee : null === (Qe = this.sent) || void 0 === Qe ? void 0 : Qe.UA
      }
      getLatest() {
        var ee;
        return null !== (ee = this.getLastPending()) && void 0 !== ee ? ee : this.confirmed
      }
      LK() {
        return void 0 === this.sent
      }
      push(ee) {
        void 0 === this.sent ? this.sendPick(ee) : this.held = ee
      }
      takeAnswer(ee, Qe) {
        var je;
        this.confirmed = Qe, ee === (null === (je = this.sent) || void 0 === je ? void 0 : je.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(ee) {
        this.sent = {
          UA: ee,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(ee, this.sent.id)
      }
      sendHeld() {
        const ee = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== ee && ee !== this.confirmed && (this.sendPick(ee), !0)
      }
    }
    class NQ {
      constructor(ee, Qe, je) {
        this.closed = ee, this.iK = Qe, this.menu = je, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = ee
      }
      getView() {
        return this.view
      }
      show(ee) {
        this.set(ee), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(ee) {
        this.view = ee, this.iK(ee)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const PQ = "greenvilleDepotView",
      mQ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class pQ extends NQ {
      constructor(ee, Qe, je) {
        super(mQ, ee, Qe), this.picks = void 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.UA = ee => {
          const Qe = this.getView();
          ee !== Qe.picked && (this.picks.push(ee), this.set({
            ...Qe,
            picked: ee,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            picked: this.picks.getLatest()
          })
        }, this.picks = new fQ(0, je, this.onAnswersTimedOut)
      }
      WK(ee) {
        if ("openDepot" === ee[0]) {
          const Qe = ee[4];
          null !== Qe && this.picks.takeAnswer(Qe, ee[2]);
          const je = this.getView();
          if (null !== Qe && !je.open) return;
          this.picks.confirm(ee[2]);
          const le = this.picks.getLatest(),
            Me = !je.open;
          this.show({
            open: !0,
            explosives: ee[1],
            picked: le,
            selected: Me ? le : je.selected,
            level: ee[3],
            line: Me ? "demolitionDepotIntro" : je.line
          })
        } else "closeDepot" !== ee[0] && "hide" !== ee[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var cQ = je(1676),
      vQ = je(1768),
      SQ = je(37130),
      hQ = je(5422),
      GQ = je(2320),
      FQ = je(6152);

    function gQ(ee) {
      var Qe;
      let {
        item: je,
        className: le
      } = ee;
      return (0, ve.jsx)(GQ.e, {
        className: le,
        text: null !== (Qe = (0, SQ.displayNameOf)((0, hQ.b)(je))) && void 0 !== Qe ? Qe : je
      })
    }

    function tQ(ee) {
      let {
        item: Qe
      } = ee;
      return (0, ve.jsx)(Ne.c, {
        itemName: Qe,
        amount: 0
      })
    }

    function BQ(ee) {
      let {
        open: Qe,
        onDismiss: je,
        title: le,
        className: Me,
        headerExtra: ae,
        tabs: Re,
        status: ne,
        children: Ye
      } = ee;
      const re = `${Me}Title`;
      return (0, ve.jsx)(FQ.d, {
        show: Qe,
        close: je,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, ve.jsxs)("section", {
          className: we()("GreenvilleBoard", Me),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": re,
          children: [(0, ve.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, ve.jsx)("h2", {
              id: re,
              className: "VisuallyHidden",
              children: le
            }), ae, (0, ve.jsx)(vQ.p, {
              onClick: je
            })]
          }), Re, (0, ve.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: Ye
          }), ne && (0, ve.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: ne.speaker
            }), ne.line]
          })]
        })
      })
    }

    function zQ(ee) {
      let {
        tabs: Qe,
        selected: je,
        onSelect: le
      } = ee;
      return (0, ve.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Qe.map((ee => {
          const Qe = ee.id === je;
          return (0, ve.jsxs)("button", {
            type: "button",
            className: we()("GreenvilleBoardTab", {
              Selected: Qe
            }),
            "aria-pressed": Qe,
            "data-pad-tab": !0,
            "data-pad-selected": Qe ? "true" : void 0,
            onClick: () => {
              le(ee.id)
            },
            children: [ee.label, ee.badge]
          }, ee.id)
        }))
      })
    }

    function LQ(ee) {
      let {
        className: Qe,
        roomy: je = !1,
        children: le
      } = ee;
      return (0, ve.jsx)("div", {
        className: we()("GreenvilleBoardTiles", Qe, {
          Roomy: je
        }),
        style: je ? {
          "--tile-columns": (ae = Me.Children.count(le), ae <= 3 ? ae : Math.min(4, Math.ceil(ae / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: le
      });
      var ae
    }

    function TQ(ee) {
      let {
        icon: Qe,
        name: je,
        selected: le,
        locked: Me = !1,
        className: ae,
        onSelect: Re,
        children: ne
      } = ee;
      return (0, ve.jsxs)("button", {
        type: "button",
        className: we()("GreenvilleBoardTile", ae, {
          Selected: le,
          Locked: Me
        }),
        "aria-pressed": le,
        "data-pad-default-focus": le || void 0,
        onClick: Re,
        children: [(0, ve.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Qe
        }), (0, ve.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: je
        }), ne]
      })
    }

    function UQ(ee) {
      let {
        icon: Qe,
        name: je,
        badges: le,
        children: Me
      } = ee;
      return (0, ve.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, ve.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, ve.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Qe
            })
          }), (0, ve.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, ve.jsx)("h3", {
              children: je
            }), le && (0, ve.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: le
            })]
          })]
        }), Me]
      })
    }

    function qQ(ee) {
      let {
        level: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return (0, ve.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, ve.jsx)(cQ.e, {
          name: "lock"
        }), je("greenvilleGame:boardLevelBadge", {
          level: Qe
        })]
      })
    }

    function JQ() {
      const {
        t: ee
      } = (0, Ue.F)();
      return (0, ve.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ee("greenvilleGame:demolitionDepotPicked")
      })
    }

    function WQ(ee) {
      let {
        line: Qe,
        picked: je,
        level: le
      } = ee;
      const Me = Qe[3];
      return (0, ve.jsxs)(ve.Fragment, {
        children: [je && (0, ve.jsx)(JQ, {}), Me > le && (0, ve.jsx)(qQ, {
          level: Me
        })]
      })
    }

    function CQ(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), Me = Qe.selected, ae = Qe.explosives[Me], [Re, ne, Ye, re, oe] = ae, Ke = Me === Qe.picked, ie = re > Qe.level;
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(tQ, {
          item: Re
        }),
        name: le(`greenvilleGame:${ne}`),
        badges: ie && (0, ve.jsx)(qQ, {
          level: re
        }),
        children: [(0, ve.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: le(`greenvilleGame:${Ye}`)
        }), (0, ve.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: le("greenvilleGame:demolitionDepotMaxLive", {
            count: oe
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ke && (0, ve.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: le("greenvilleGame:demolitionDepotPicked")
          }), !Ke && (0, ve.jsx)(vQ.i, {
            disabled: ie,
            onClick: () => {
              je.UA(Me)
            },
            children: le("greenvilleGame:demolitionDepotLoad")
          }), ie && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: le("greenvilleGame:demolitionDepotLocked", {
              level: re
            })
          })]
        })]
      })
    }

    function yQ(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, me.f)(PQ, Qe.getView()),
        {
          t: le
        } = (0, Ue.F)();
      return 0 === je.explosives.length ? null : (0, ve.jsxs)(BQ, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, ve.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: le("greenvilleGame:demolitionDepotLevel", {
            level: je.level
          })
        }),
        status: {
          speaker: le("greenvilleGame:demolitionGrubnikName"),
          line: le(`greenvilleGame:${je.line}`)
        },
        children: [(0, ve.jsx)(LQ, {
          roomy: !0,
          children: je.explosives.map(((ee, Me) => {
            const [ae, Re, ne, Ye, re] = ee;
            return (0, ve.jsxs)(TQ, {
              icon: (0, ve.jsx)(tQ, {
                item: ae
              }),
              name: le(`greenvilleGame:${Re}`),
              selected: Me === je.selected,
              locked: Ye > je.level,
              className: we()("GreenvilleDepotCrate", {
                Picked: Me === je.picked
              }),
              onSelect: () => {
                Qe.select(Me)
              },
              children: [(0, ve.jsx)(WQ, {
                line: ee,
                picked: Me === je.picked,
                level: je.level
              }), (0, ve.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: le("greenvilleGame:demolitionDepotMaxLive", {
                  count: re
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: le(`greenvilleGame:${ne}`)
              })]
            }, ae)
          }))
        }), (0, ve.jsx)(CQ, {
          view: je,
          controller: Qe
        })]
      })
    }
    const IQ = "greenvilleGarageView",
      HQ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class sQ extends NQ {
      constructor(ee, Qe, je) {
        super(HQ, ee, Qe), this.picks = void 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.UA = ee => {
          ee !== this.picks.getLastPending() && (this.picks.push(ee), this.set({
            ...this.getView(),
            out: ee,
            awaiting: !this.picks.LK(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            out: this.picks.getLatest(),
            awaiting: !this.picks.LK()
          })
        }, this.picks = new fQ(null, je, this.onAnswersTimedOut)
      }
      WK(ee) {
        if ("open" === ee[0]) {
          var Qe;
          const je = ee[3];
          null !== je && this.picks.takeAnswer(je, ee[2]);
          const le = this.getView();
          if (null !== je && !le.open) return;
          this.picks.confirm(ee[2]);
          const Me = ee[1],
            ae = this.picks.getLatest(),
            Re = !le.open;
          this.show({
            open: !0,
            cars: Me,
            out: ae,
            awaiting: !this.picks.LK(),
            selected: Re ? null !== (Qe = null !== ae && void 0 !== ae ? ae : Me[0]) && void 0 !== Qe ? Qe : null : le.selected,
            line: Re ? "dealershipGarageIntro" : le.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function bQ() {
      const {
        t: ee
      } = (0, Ue.F)();
      return (0, ve.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ee("greenvilleGame:dealershipGarageOut")
      })
    }

    function dQ(ee) {
      let {
        car: Qe,
        out: je,
        awaiting: le,
        controller: Me
      } = ee;
      const {
        t: ae
      } = (0, Ue.F)();
      return (0, ve.jsx)(UQ, {
        icon: (0, ve.jsx)(tQ, {
          item: Qe
        }),
        name: (0, ve.jsx)(gQ, {
          item: Qe
        }),
        children: (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [je && (0, ve.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: ae("greenvilleGame:dealershipGarageOut")
          }), (0, ve.jsx)(vQ.i, {
            disabled: je && le,
            onClick: () => {
              Me.UA(Qe)
            },
            children: ae(je ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function kQ(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, me.f)(IQ, Qe.getView()),
        {
          t: le
        } = (0, Ue.F)(),
        Me = 0 === je.cars.length;
      return (0, ve.jsxs)(BQ, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: le("greenvilleGame:dealershipDelName"),
          line: le(Me ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${je.line}`)
        },
        children: [!Me && (0, ve.jsx)(LQ, {
          roomy: !0,
          children: je.cars.map((ee => {
            const le = ee === je.out;
            return (0, ve.jsx)(TQ, {
              icon: (0, ve.jsx)(tQ, {
                item: ee
              }),
              name: (0, ve.jsx)(gQ, {
                item: ee
              }),
              selected: ee === je.selected,
              className: we()("GreenvilleGarageBay", {
                Out: le
              }),
              onSelect: () => {
                Qe.select(ee)
              },
              children: le && (0, ve.jsx)(bQ, {})
            }, ee)
          }))
        }), null !== je.selected && (0, ve.jsx)(dQ, {
          car: je.selected,
          out: je.selected === je.out,
          awaiting: je.awaiting,
          controller: Qe
        })]
      })
    }
    const OQ = {
        kind: "intro"
      },
      XQ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: OQ
      };

    function xQ(ee) {
      let [Qe, je, le, Me, ae, Re] = ee;
      return {
        slot: Qe,
        titleKey: je,
        items: le,
        exp: Me,
        gold: ae,
        dn: Re,
        ready: le.every((ee => {
          let [, Qe, je] = ee;
          return je >= Qe
        }))
      }
    }

    function EQ(ee, Qe) {
      return "sell" === Qe.action ? function(ee, Qe) {
        const je = ee.sellLines.map((ee => {
          const [je, , le] = ee;
          return null !== Qe && Qe !== je ? ee : [je, 0, le]
        }));
        return {
          ...ee,
          sellLines: je
        }
      }(ee, Qe.item) : "accept" === Qe.action ? function(ee, Qe) {
        var je;
        const le = ee.orders[Qe];
        return {
          ...ee,
          tracked: null !== (je = ee.tracked) && void 0 !== je ? je : Qe,
          orders: ee.orders.map((ee => ee === le ? {
            ...ee,
            dn: !0
          } : ee)),
          sellLines: ee.sellLines.map((ee => {
            const [Qe, je, Me] = ee, ae = le.items.find((ee => {
              let [je] = ee;
              return je === Qe
            }));
            return void 0 === ae ? ee : [Qe, Math.max(0, je - ae[1]), Me]
          }))
        }
      }(ee, Qe.slot) : "track" === Qe.action ? {
        ...ee,
        tracked: Qe.slot
      } : {
        ...ee,
        delivering: [...ee.delivering, Qe.slot]
      }
    }
    const VQ = "greenvilleLumberMillView",
      uQ = "greenvilleLumberTrackerView";
    class ZQ extends NQ {
      constructor(ee, Qe, je, le) {
        super(XQ, ee, je), this.publishTracker = Qe, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = OQ, this.selectTab = ee => {
          this.tab = ee, this.set({
            ...this.getView(),
            tab: ee
          })
        }, this.selectOrder = ee => {
          this.selectedSlot = ee, this.set({
            ...this.getView(),
            selectedSlot: ee
          })
        }, this.selectWood = ee => {
          this.selectedWood = ee, this.set({
            ...this.getView(),
            selectedWood: ee
          })
        }, this.accept = ee => {
          this.findOrder(ee).dn || this.queue({
            action: "accept",
            slot: ee
          })
        }, this.track = ee => {
          this.getView().tracked !== ee && this.findOrder(ee).dn && this.queue({
            action: "track",
            slot: ee
          })
        }, this.deliver = ee => {
          const Qe = this.findOrder(ee);
          Qe.dn && Qe.ready && !this.getView().delivering.includes(ee) && this.queue({
            action: "deliver",
            slot: ee
          })
        }, this.sell = ee => {
          this.getView().sellLines.some((Qe => {
            let [je, le] = Qe;
            return le > 0 && (null === ee || ee === je)
          })) && this.queue({
            action: "sell",
            item: ee
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new wQ(((ee, Qe) => {
          le(function(ee, Qe) {
            return "sell" === ee.action ? {
              lumberAction: "sell",
              lumberSellItem: ee.item,
              greenvilleLumberRequestId: Qe
            } : {
              lumberAction: ee.action,
              lumberSlot: ee.slot,
              greenvilleLumberRequestId: Qe
            }
          }(ee, Qe))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      WK(ee) {
        if ("open" === ee[0]) {
          const je = ee[5],
            le = null === je ? null : this.commands.takeAnswer(je),
            Me = !this.getView().open;
          if (null !== je && Me) return;
          if (Me) this.onReopened(ee);
          else if (null !== le) {
            var Qe;
            this.line = null !== (Qe = function(ee, Qe, je) {
              if ("deliver" === ee.action) {
                const [, le] = Qe[1][ee.slot];
                return je[1][ee.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: le
                }
              }
              if ("sell" !== ee.action) return null;
              let le = 0;
              return Qe[3].forEach(((Qe, Me) => {
                let [ae, Re] = Qe;
                null !== ee.item && ee.item !== ae || (le += Math.max(0, Re - je[3][Me][1]))
              })), le > 0 ? {
                kind: "bought",
                count: le
              } : null
            }(le, this.board, ee)) && void 0 !== Qe ? Qe : this.line
          }
          this.board = ee, this.show(this.getBoardView())
        } else "close" === ee[0] ? this.close() : (this.tracker = null === ee[1] ? null : xQ(ee[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ee) {
        return this.getView().orders.find((Qe => Qe.slot === ee))
      }
      onReopened(ee) {
        let [, Qe, , je] = ee;
        const le = Qe.map(xQ).find((ee => ee.dn && ee.ready)),
          Me = je.findIndex((ee => {
            let [, Qe] = ee;
            return Qe > 0
          }));
        void 0 === le && -1 !== Me || (this.tab = "orders"), void 0 !== le && (this.selectedSlot = le.slot), -1 === Me || this.selectedWood < je.length && je[this.selectedWood][1] > 0 || (this.selectedWood = Me), this.line = OQ
      }
      getBoardView() {
        const [, ee, Qe, je, le] = this.board;
        let Me = {
          open: !0,
          orders: ee.map(xQ),
          tracked: Qe,
          sellLines: je,
          level: le,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const ae of this.commands.getPending()) Me = EQ(Me, ae);
        return Me
      }
      queue(ee) {
        this.commands.push(ee), this.set(this.getBoardView())
      }
    }
    var DQ = je(1652),
      ej = je(2434);

    function Qj(ee) {
      let {
        amount: Qe,
        fullAmount: je = Qe,
        item: le = MQ,
        held: Me,
        inTile: ae = !1,
        iconRef: Re
      } = ee;
      return (0, ve.jsx)(DQ.g, {
        delayShow: 200,
        hoverOnly: ae,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, ve.jsx)(jj, {
          item: le,
          amount: Qe,
          held: Me
        }),
        children: (0, ve.jsxs)("span", {
          className: we()("GreenvilleBoardChip", {
            Short: void 0 !== Me && Me < Qe
          }),
          children: [(0, ve.jsx)("span", {
            ref: Re,
            className: "GreenvilleBoardChipIcon",
            children: (0, ve.jsx)(tQ, {
              item: le
            })
          }), je > Qe && (0, ve.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: je.toLocaleString()
          }), Qe.toLocaleString()]
        })
      })
    }

    function jj(ee) {
      let {
        item: Qe,
        amount: je,
        held: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), ae = (0, ej.i)("itemInfo", (ee => ee[Qe]));
      return (0, ve.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, ve.jsx)(tQ, {
              item: Qe
            })
          }), (0, ve.jsx)(gQ, {
            item: Qe,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === ae || void 0 === ae ? void 0 : ae.description) && (0, ve.jsx)(GQ.e, {
          text: ae.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== le && (0, ve.jsxs)("div", {
          className: we()("GreenvilleChipTooltipHeld", {
            Short: le < je
          }),
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: Me("greenvilleGame:boardYouHave")
          }), (0, ve.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: le.toLocaleString()
            }), ` / ${je.toLocaleString()}`]
          }), (0, ve.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, ve.jsx)("span", {
              style: {
                width: (je > 0 ? 100 * Math.min(1, le / je) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function lj(ee) {
      let {
        children: Qe
      } = ee;
      const je = (0, Me.useRef)(null);
      (0, jQ.h)(lQ, je);
      const le = (0, jQ.i)(lQ, aQ());
      return (0, ve.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Qe, (0, ve.jsx)(Qj, {
          amount: le,
          iconRef: je
        })]
      })
    }

    function Mj(ee, Qe, je) {
      const le = (0, Me.useRef)({
          slot: ee,
          dn: Qe
        }),
        ae = (0, Me.useRef)(-1 / 0);
      return (0, Me.useLayoutEffect)((() => {
        le.current.slot === ee && le.current.dn && !Qe && (ae.current = performance.now()), le.current = {
          slot: ee,
          dn: Qe
        }
      }), [ee, Qe]), () => {
        performance.now() - ae.current >= 500 && je(ee)
      }
    }
    const aj = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Rj(ee, Qe) {
      return ee.dn ? ee.ready ? "Ready" : ee.slot === Qe ? "Tracking" : "Accepted" : "New"
    }

    function nj(ee) {
      let {
        state: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return (0, ve.jsx)("span", {
        className: we()("GreenvilleBoardBadge GreenvilleLumberState", Qe, {
          Muted: "Accepted" === Qe
        }),
        children: je(`greenvilleGame:${aj[Qe]}`)
      })
    }

    function Yj(ee) {
      let {
        order: Qe
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Qe.items.map((ee => {
          let [Qe, je, le] = ee;
          const Me = le >= je;
          return (0, ve.jsxs)("span", {
            className: we()("GreenvilleLumberNeed", {
              Met: Me
            }),
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, ve.jsx)(tQ, {
                item: Qe
              })
            }), (0, ve.jsx)(gQ, {
              item: Qe,
              className: "GreenvilleLumberNeedName"
            }), (0, ve.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(le, je).toLocaleString(), "/", je.toLocaleString()]
            }), (0, ve.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: Me && "\u2713"
            })]
          }, Qe)
        }))
      })
    }

    function rj(ee) {
      let {
        order: Qe,
        inTile: je = !1
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, ve.jsx)(Qj, {
          amount: Qe.gold,
          inTile: je
        }), (0, ve.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: le("greenvilleGame:boardExpGain", {
            exp: Qe.exp
          })
        })]
      })
    }

    function oj(ee) {
      let {
        view: Qe,
        order: je,
        controller: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), {
        slot: ae,
        items: Re,
        dn: ne,
        ready: Ye
      } = je, re = Mj(ae, ne, le.accept), oe = Re.reduce(((ee, Qe) => {
        let [, je, le] = Qe;
        return ee + Math.max(0, je - le)
      }), 0);
      return (0, ve.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!ne && (0, ve.jsx)(vQ.i, {
          onClick: re,
          children: Me("greenvilleGame:lumberBoardAccept")
        }), ne && (0, ve.jsx)(vQ.t, {
          disabled: !Ye,
          loading: Qe.delivering.includes(ae),
          onClick: () => {
            le.deliver(ae)
          },
          children: Me("greenvilleGame:lumberBoardDeliver")
        }), ne && !Ye && (0, ve.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: Me("greenvilleGame:lumberBoardDeliverMissing", {
            count: oe
          })
        }), ne && ae !== Qe.tracked && (0, ve.jsx)(vQ.$, {
          onClick: () => {
            le.track(ae)
          },
          children: Me("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Kj(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), Me = Qe.orders[Qe.selectedSlot], ae = Rj(Me, Qe.tracked), Re = Me.dn && Me.slot === Qe.tracked;
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(tQ, {
          item: Me.items[0][0]
        }),
        name: le(`greenvilleGame:${Me.titleKey}`),
        badges: (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)(nj, {
            state: ae
          }), Re && "Ready" === ae && (0, ve.jsx)(nj, {
            state: "Tracking"
          })]
        }),
        children: [(0, ve.jsx)(Yj, {
          order: Me
        }), (0, ve.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:lumberBoardReward")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(rj, {
                order: Me
              })
            })]
          })
        }), (0, ve.jsx)(oj, {
          view: Qe,
          order: Me,
          controller: je
        })]
      })
    }

    function ij(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(LQ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Qe.orders.map((ee => {
            const Me = Rj(ee, Qe.tracked);
            return (0, ve.jsxs)(TQ, {
              icon: (0, ve.jsx)(tQ, {
                item: ee.items[0][0]
              }),
              name: le(`greenvilleGame:${ee.titleKey}`),
              selected: ee.slot === Qe.selectedSlot,
              className: we()("GreenvilleLumberTicket", Me),
              onSelect: () => {
                je.selectOrder(ee.slot)
              },
              children: [(0, ve.jsx)(nj, {
                state: Me
              }), (0, ve.jsx)(Yj, {
                order: ee
              }), (0, ve.jsx)(rj, {
                order: ee,
                inTile: !0
              })]
            }, ee.slot)
          }))
        }), (0, ve.jsx)(Kj, {
          view: Qe,
          controller: je
        })]
      })
    }

    function Aj(ee) {
      let {
        item: Qe
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, ve.jsx)(tQ, {
          item: Qe
        })
      })
    }

    function wj(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), [Me, ae, Re] = Qe.sellLines[Qe.selectedWood], ne = function(ee, Qe) {
        let je = 0,
          le = 0;
        for (const Me of ee.orders)
          if (Me.dn)
            for (const [ee, ae, Re] of Me.items) ee === Qe && (je += ae, le = Re);
        return Math.min(je, le)
      }(Qe, Me), Ye = Qe.sellLines.some((ee => {
        let [, Qe] = ee;
        return Qe > 0
      }));
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(Aj, {
          item: Me
        }),
        name: (0, ve.jsx)(gQ, {
          item: Me
        }),
        badges: ae > 0 && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: le("greenvilleGame:lumberBoardSellHeld", {
            count: ae
          })
        }),
        children: [(0, ve.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:boardYouHave")
            }), (0, ve.jsx)("dd", {
              children: (ne + ae).toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:lumberBoardSellKept")
            }), (0, ve.jsx)("dd", {
              children: ne.toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:lumberBoardSellSpare")
            }), (0, ve.jsx)("dd", {
              className: we()("GreenvilleLumberSpare", {
                None: 0 === ae
              }),
              children: ae.toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:lumberBoardSellEach")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(Qj, {
                amount: Re
              })
            })]
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ve.jsxs)(vQ.t, {
            disabled: 0 === ae,
            onClick: () => {
              je.sell(Me)
            },
            children: [ae > 0 && le("greenvilleGame:lumberBoardSell", {
              count: ae
            }), 0 === ae && le(ne > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, ve.jsx)(vQ.i, {
            disabled: !Ye,
            onClick: () => {
              je.sell(null)
            },
            children: le("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function fj(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(LQ, {
          className: "GreenvilleLumberWoodPile",
          children: Qe.sellLines.map(((ee, Me) => {
            let [ae, Re, ne] = ee;
            return (0, ve.jsxs)(TQ, {
              icon: (0, ve.jsx)(Aj, {
                item: ae
              }),
              name: (0, ve.jsx)(gQ, {
                item: ae
              }),
              selected: Me === Qe.selectedWood,
              className: we()("GreenvilleLumberWood", {
                Spare: Re > 0
              }),
              onSelect: () => {
                je.selectWood(Me)
              },
              children: [Re > 0 && (0, ve.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: le("greenvilleGame:lumberBoardSellHeld", {
                  count: Re
                })
              }), (0, ve.jsx)(Qj, {
                amount: ne,
                inTile: !0
              })]
            }, ae)
          }))
        }), (0, ve.jsx)(wj, {
          view: Qe,
          controller: je
        })]
      })
    }

    function Nj(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, me.f)(VQ, Qe.getView()),
        {
          t: le
        } = (0, Ue.F)(),
        Me = function(ee) {
          const {
            t: Qe
          } = (0, Ue.F)();
          return "delivered" === ee.kind ? Qe("greenvilleGame:lumberTimbertoothThanks", {
            order: Qe(`greenvilleGame:${ee.titleKey}`)
          }) : "bought" === ee.kind ? Qe("greenvilleGame:lumberTimbertoothBought", {
            count: ee.count
          }) : Qe("greenvilleGame:lumberBoardIntro")
        }(je.line);
      if (0 === je.orders.length) return null;
      const ae = je.orders.filter((ee => ee.dn && ee.ready)).length,
        Re = je.sellLines.reduce(((ee, Qe) => {
          let [, je] = Qe;
          return ee + je
        }), 0);
      return (0, ve.jsxs)(BQ, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, ve.jsx)(lj, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: le("greenvilleGame:lumberBoardLevel", {
              level: je.level
            })
          })
        }),
        tabs: (0, ve.jsx)(zQ, {
          tabs: [{
            id: "orders",
            label: le("greenvilleGame:lumberBoardOrders"),
            badge: ae > 0 && (0, ve.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: le("greenvilleGame:lumberBoardReadyCount", {
                count: ae
              })
            })
          }, {
            id: "sell",
            label: le("greenvilleGame:lumberBoardSellHeading"),
            badge: Re > 0 && (0, ve.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: le("greenvilleGame:lumberBoardSellHeld", {
                count: Re
              })
            })
          }],
          selected: je.tab,
          onSelect: Qe.selectTab
        }),
        status: {
          speaker: le("greenvilleGame:lumberTimbertoothName"),
          line: Me
        },
        children: ["orders" === je.tab && (0, ve.jsx)(ij, {
          view: je,
          controller: Qe
        }), "sell" === je.tab && (0, ve.jsx)(fj, {
          view: je,
          controller: Qe
        })]
      })
    }

    function Pj(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(uQ, null);
      const {
        t: je
      } = (0, Ue.F)(), le = Qe.getTracker();
      return null === le ? null : (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: je(`greenvilleGame:${le.titleKey}`)
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: le.items.map((ee => {
            let [Qe, je, le] = ee;
            return (0, ve.jsxs)("li", {
              className: we()("GreenvilleTrackerRow", {
                Done: le >= je
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(Ne.c, {
                  itemName: Qe,
                  amount: 0
                })
              }), (0, ve.jsx)(gQ, {
                item: Qe,
                className: "GreenvilleTrackerLabel"
              }), (0, ve.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(le, je), "/", je]
              })]
            }, Qe)
          }))
        }), le.ready && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: je("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const mj = "greenvilleOreBuyerView",
      pj = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class cj extends NQ {
      constructor(ee, Qe, je) {
        super(pj, ee, Qe), this.sales = void 0, this.serverLines = [], this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.sell = ee => {
          this.getView().lines.some((Qe => {
            let [je, , , le] = Qe;
            return le > 0 && (null === ee || ee === je)
          })) && (this.sales.push(ee), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            lines: this.getLines()
          })
        }, this.sales = new wQ(je, this.onAnswersTimedOut)
      }
      WK(ee) {
        if ("close" !== ee[0]) {
          const [, Qe, je] = ee, le = "open" === ee[0] ? ee[3] : null;
          null !== le && this.sales.takeAnswer(le);
          const Me = this.getView();
          if ((null !== le || "refresh" === ee[0]) && !Me.open) return;
          this.serverLines = Qe;
          const ae = Qe.findIndex((ee => ee[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: Me.open ? Me.selected : Math.max(0, ae),
            level: je
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ee = this.sales.getPending();
        return this.serverLines.map((Qe => {
          const [je, le, Me, , ae] = Qe;
          return ee.some((ee => null === ee || ee === je)) ? [je, le, Me, 0, ae] : Qe
        }))
      }
    }

    function vj(ee) {
      let {
        line: Qe,
        level: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), [, , Me, ae, Re] = Qe;
      return (0, ve.jsxs)(ve.Fragment, {
        children: [ae > 0 && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: le("greenvilleGame:oreBuyerHeld", {
            count: ae
          })
        }), Me > je && (0, ve.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, ve.jsx)(cQ.e, {
            name: "lock"
          }), le("greenvilleGame:boardLevelBadge", {
            level: Me
          })]
        }), Me <= je && Re && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: le("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Sj(ee) {
      let {
        line: Qe
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, ve.jsx)(tQ, {
          item: Qe[0]
        })
      })
    }

    function hj(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), Me = Qe.lines[Qe.selected], [ae, Re, ne, Ye, re] = Me, oe = ne > Qe.level, Ke = Qe.lines.some((ee => ee[3] > 0));
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(Sj, {
          line: Me
        }),
        name: (0, ve.jsx)(gQ, {
          item: ae
        }),
        badges: (0, ve.jsx)(vj, {
          line: Me,
          level: Qe.level
        }),
        children: [(0, ve.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:boardYouHave")
            }), (0, ve.jsx)("dd", {
              className: we()("GreenvilleOreHeld", {
                None: 0 === Ye
              }),
              children: Ye.toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:oreBuyerPriceEach")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(Qj, {
                amount: Re
              })
            })]
          })]
        }), re && (0, ve.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: le("greenvilleGame:oreBuyerLegendary")
        }), oe && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: le("greenvilleGame:oreBuyerLocked", {
              level: ne
            })
          }), (0, ve.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: le("greenvilleGame:oreBuyerTip")
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ve.jsxs)(vQ.t, {
            disabled: 0 === Ye,
            onClick: () => {
              je.sell(ae)
            },
            children: [Ye > 0 && le("greenvilleGame:oreBuyerSell", {
              count: Ye
            }), 0 === Ye && le("greenvilleGame:oreBuyerSellNone")]
          }), (0, ve.jsx)(vQ.i, {
            disabled: !Ke,
            onClick: () => {
              je.sell(null)
            },
            children: le("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function Gj(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, me.f)(mj, Qe.getView()),
        {
          t: le
        } = (0, Ue.F)();
      return 0 === je.lines.length ? null : (0, ve.jsxs)(BQ, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, ve.jsx)(lj, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: le("greenvilleGame:oreBuyerLevel", {
              level: je.level
            })
          })
        }),
        status: {
          speaker: le("greenvilleGame:oreBuyerName"),
          line: le("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, ve.jsx)(LQ, {
          roomy: !0,
          children: je.lines.map(((ee, le) => {
            const [Me, ae, Re, ne, Ye] = ee;
            return (0, ve.jsxs)(TQ, {
              icon: (0, ve.jsx)(Sj, {
                line: ee
              }),
              name: (0, ve.jsx)(gQ, {
                item: Me
              }),
              selected: le === je.selected,
              locked: Re > je.level && 0 === ne,
              className: we()("GreenvilleOreTile", {
                Legendary: Ye
              }),
              onSelect: () => {
                Qe.select(le)
              },
              children: [(0, ve.jsx)(vj, {
                line: ee,
                level: je.level
              }), (0, ve.jsx)(Qj, {
                amount: ae,
                inTile: !0
              })]
            }, Me)
          }))
        }), (0, ve.jsx)(hj, {
          view: je,
          controller: Qe
        })]
      })
    }
    const Fj = {
      kind: "greet"
    };

    function gj(ee) {
      return ee.every((ee => {
        let [, , Qe, je] = ee;
        return je >= Qe
      }))
    }

    function tj(ee) {
      let [Qe, je, le, Me, ae, Re] = ee;
      return {
        slot: Qe,
        nameKey: je,
        needs: le,
        exp: Me,
        gold: ae,
        dn: Re,
        ready: gj(le)
      }
    }

    function Bj(ee, Qe) {
      let [, , je, le] = ee;
      return Qe ? je : je - le
    }

    function zj(ee, Qe) {
      let [je, le] = ee;
      return je === Qe.item && null !== le === Qe.golden
    }

    function Lj(ee, Qe) {
      return (Qe.golden ? ee.goldenLines : ee.sellLines).find((ee => zj(ee, Qe)))
    }

    function Tj(ee, Qe) {
      return "sell" === Qe.action ? Jj(function(ee, Qe, je) {
        const le = ee => {
          if (null !== Qe && !zj(ee, Qe)) return ee;
          const [le, Me, ae, Re, ne] = ee;
          return [le, Me, ae - Bj(ee, je), je ? 0 : Re, ne]
        };
        return {
          ...ee,
          sellLines: ee.sellLines.map(le),
          goldenLines: Uj(ee.goldenLines.map(le))
        }
      }(ee, Qe.kind, Qe.all)) : "accept" === Qe.action ? function(ee, Qe) {
        var je;
        const {
          needs: le
        } = ee.orders[Qe], Me = ee => {
          const [Qe, je, Me, ae, Re] = ee, ne = qj(le, ee);
          return ne ? [Qe, je, Me, Math.min(Me, ae + ne[2]), Re] : ee
        };
        return {
          ...ee,
          tracked: null !== (je = ee.tracked) && void 0 !== je ? je : Qe,
          orders: ee.orders.map((ee => ee.slot === Qe ? {
            ...ee,
            dn: !0
          } : ee)),
          sellLines: ee.sellLines.map(Me),
          goldenLines: ee.goldenLines.map(Me)
        }
      }(ee, Qe.slot) : "track" === Qe.action ? {
        ...ee,
        tracked: Qe.slot
      } : Jj(function(ee, Qe) {
        const {
          needs: je
        } = ee.orders[Qe], le = ee => {
          const [Qe, le, Me, ae, Re] = ee, ne = qj(je, ee);
          return ne ? [Qe, le, Me - ne[2], ae - ne[2], Re] : ee
        };
        return {
          ...ee,
          sellLines: ee.sellLines.map(le),
          goldenLines: Uj(ee.goldenLines.map(le)),
          delivering: [...ee.delivering, Qe]
        }
      }(ee, Qe.slot))
    }

    function Uj(ee) {
      return ee.filter((ee => {
        let [, , Qe] = ee;
        return Qe > 0
      }))
    }

    function qj(ee, Qe) {
      let [je, le] = Qe;
      return ee.find((ee => {
        let [Qe, Me] = ee;
        return Qe === je && Me === le
      }))
    }

    function Jj(ee) {
      const Qe = (Qe, je) => {
          const le = (null === je ? ee.sellLines : ee.goldenLines).find((ee => {
            let [je] = ee;
            return je === Qe
          }));
          return le ? le[2] : 0
        },
        je = ee.orders.map((je => {
          if (ee.delivering.includes(je.slot)) return je;
          const le = je.needs.map((ee => {
            let [je, le, Me] = ee;
            return [je, le, Me, Qe(je, le)]
          }));
          return {
            ...je,
            needs: le,
            ready: gj(le)
          }
        }));
      return {
        ...ee,
        orders: je
      }
    }

    function Wj(ee) {
      let [, , , Qe, je] = ee;
      return [...Qe, ...je].reduce(((ee, Qe) => {
        let [, , je] = Qe;
        return ee + je
      }), 0)
    }
    const Cj = "greenvilleFarmBoardView",
      yj = "greenvilleFarmTrackerView",
      Ij = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        goldenLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedOrder: 0,
        selectedProduce: null,
        line: Fj
      };
    class Hj extends NQ {
      constructor(ee, Qe, je, le) {
        super(Ij, ee, je), this.publishTracker = Qe, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Fj, this.selectTab = ee => {
          this.tab = ee, this.set(this.getBoardView())
        }, this.selectOrder = ee => {
          this.selectedOrder = ee, this.set(this.getBoardView())
        }, this.selectProduce = ee => {
          this.selectedProduce = ee, this.set(this.getBoardView())
        }, this.accept = ee => {
          this.getView().orders[ee].dn || this.queue({
            action: "accept",
            slot: ee
          })
        }, this.track = ee => {
          const Qe = this.getView();
          Qe.tracked !== ee && Qe.orders[ee].dn && this.queue({
            action: "track",
            slot: ee
          })
        }, this.deliver = ee => {
          const Qe = this.getView(),
            je = Qe.orders[ee];
          je.dn && je.ready && !Qe.delivering.includes(ee) && this.queue({
            action: "deliver",
            slot: ee
          })
        }, this.sell = (ee, Qe) => {
          this.queueSale({
            item: ee,
            golden: Qe
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new wQ(((ee, Qe) => {
          le(function(ee, Qe) {
            return "sell" !== ee.action ? {
              farmAction: ee.action,
              farmSlot: ee.slot,
              greenvilleFarmRequestId: Qe
            } : ee.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: Qe
            } : null === ee.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: Qe
            } : {
              farmAction: ee.kind.golden ? "sellGolden" : "sell",
              farmSellItem: ee.kind.item,
              greenvilleFarmRequestId: Qe
            }
          }(ee, Qe))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      WK(ee) {
        if ("open" === ee[0]) {
          const je = ee[7],
            le = null === je ? null : this.commands.takeAnswer(je),
            Me = !this.getView().open;
          if (null !== je && Me) return;
          const ae = this.board;
          if (this.board = ee, Me) this.onReopened();
          else if (null !== le) {
            var Qe;
            this.line = null !== (Qe = function(ee, Qe, je) {
              const le = je[6] - Qe[6];
              if (le <= 0) return null;
              if ("deliver" === ee.action) return {
                kind: "delivered",
                nameKey: Qe[1][ee.slot][1],
                gold: le
              };
              const Me = Wj(Qe) - Wj(je);
              return "sell" === ee.action && Me > 0 ? {
                kind: "sold",
                count: Me,
                gold: le
              } : null
            }(le, ae, ee)) && void 0 !== Qe ? Qe : this.line
          }
          this.show(this.settleView())
        } else "close" === ee[0] ? this.close() : (this.tracker = null === ee[1] ? null : tj(ee[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Fj;
        const ee = this.toView(this.board).orders.find((ee => ee.dn && ee.ready));
        ee && (this.tab = "orders", this.selectedOrder = ee.slot)
      }
      queueSale(ee, Qe) {
        const {
          sellLines: je,
          goldenLines: le
        } = this.getView();
        [...je, ...le].some((je => Bj(je, Qe) > 0 && (null === ee || zj(je, ee)))) && this.queue({
          action: "sell",
          kind: ee,
          all: Qe
        })
      }
      toView(ee) {
        let [, Qe, je, le, Me, ae] = ee;
        return {
          open: !0,
          orders: Qe.map(tj),
          tracked: je,
          sellLines: le,
          goldenLines: Me,
          level: ae,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ee = this.toView(this.board);
        for (const Qe of this.commands.getPending()) ee = Tj(ee, Qe);
        return {
          ...ee,
          selectedProduce: this.pickProduce(ee)
        }
      }
      settleView() {
        const ee = this.getBoardView();
        return this.commands.LK() && (this.selectedProduce = ee.selectedProduce), ee
      }
      pickProduce(ee) {
        var Qe, je;
        const le = this.selectedProduce;
        if (le && Lj(ee, le)) return le;
        if (le) return {
          item: le.item,
          golden: !1
        };
        const [Me, ae] = null !== (Qe = null !== (je = ee.goldenLines[0]) && void 0 !== je ? je : ee.sellLines.find((ee => {
          let [, , Qe] = ee;
          return Qe > 0
        }))) && void 0 !== Qe ? Qe : ee.sellLines[0];
        return {
          item: Me,
          golden: null !== ae
        }
      }
      queue(ee) {
        this.commands.push(ee), this.set(this.getBoardView())
      }
    }
    var sj = je(1788);

    function bj() {
      const ee = (0, Me.useRef)(null);
      return (0, sj.b)(ee), (0, ve.jsx)("span", {
        ref: ee,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function dj(ee) {
      let {
        item: Qe,
        golden: je
      } = ee;
      return (0, ve.jsx)("span", {
        className: we()("GreenvilleFarmProduce", {
          Golden: je
        }),
        children: (0, ve.jsx)(tQ, {
          item: Qe
        })
      })
    }

    function kj(ee) {
      let {
        item: Qe,
        goldenNameKey: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return null !== je ? (0, ve.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: le(je)
      }) : (0, ve.jsx)(gQ, {
        item: Qe
      })
    }
    const Oj = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function Xj(ee, Qe) {
      return ee.dn ? ee.ready ? "Ready" : Qe ? "Tracking" : "Accepted" : "New"
    }

    function xj(ee) {
      return ee.needs.some((ee => {
        let [, Qe] = ee;
        return null !== Qe
      }))
    }

    function Ej(ee) {
      let {
        order: Qe
      } = ee;
      const [je, le] = Qe.needs[0];
      return (0, ve.jsx)(dj, {
        item: je,
        golden: null !== le
      })
    }

    function Vj(ee) {
      let {
        state: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return (0, ve.jsx)("span", {
        className: we()("GreenvilleBoardBadge GreenvilleFarmState", Qe),
        children: je(Oj[Qe])
      })
    }

    function uj(ee) {
      let {
        needs: Qe
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Qe.map((ee => {
          let [Qe, je, le, Me] = ee;
          const ae = Me >= le;
          return (0, ve.jsxs)("span", {
            className: we()("GreenvilleFarmNeed", {
              Met: ae,
              Golden: null !== je
            }),
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, ve.jsx)(dj, {
                item: Qe,
                golden: null !== je
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, ve.jsx)(kj, {
                item: Qe,
                goldenNameKey: je
              })
            }), (0, ve.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [ae && "\u2713 ", Math.min(Me, le), "/", le]
            })]
          }, `${Qe}|${je}`)
        }))
      })
    }

    function Zj(ee) {
      let {
        order: Qe,
        inTile: je = !1
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, ve.jsx)(Qj, {
          amount: Qe.gold,
          inTile: je
        }), (0, ve.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: le("greenvilleGame:boardExpGain", {
            exp: Qe.exp
          })
        })]
      })
    }

    function Dj(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), Me = Qe.orders[Qe.selectedOrder], {
        slot: ae,
        nameKey: Re,
        needs: ne,
        dn: Ye,
        ready: re
      } = Me, oe = ae === Qe.tracked, Ke = Mj(ae, Ye, je.accept), ie = ne.reduce(((ee, Qe) => {
        let [, , je, le] = Qe;
        return ee + Math.max(0, je - le)
      }), 0);
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(Ej, {
          order: Me
        }),
        name: le(Re),
        badges: (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)(Vj, {
            state: Xj(Me, oe)
          }), xj(Me) && (0, ve.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: le("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, ve.jsx)(uj, {
          needs: ne
        }), (0, ve.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:farmBoardReward")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(Zj, {
                order: Me
              })
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Ye && (0, ve.jsx)(vQ.i, {
            onClick: Ke,
            children: le("greenvilleGame:farmOrderAccept")
          }), Ye && oe && (0, ve.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, ve.jsx)(cQ.e, {
              name: "crosshairs"
            }), le("greenvilleGame:farmOrderTracking")]
          }), Ye && !oe && (0, ve.jsx)(vQ.$, {
            onClick: () => {
              je.track(ae)
            },
            children: le("greenvilleGame:farmOrderTrack")
          }), Ye && (0, ve.jsx)(vQ.t, {
            disabled: !re,
            loading: Qe.delivering.includes(ae),
            onClick: () => {
              je.deliver(ae)
            },
            children: le("greenvilleGame:farmOrderDeliver")
          }), Ye && !re && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: le("greenvilleGame:farmBoardMissing", {
              count: ie
            })
          })]
        })]
      })
    }

    function el(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(LQ, {
          roomy: !0,
          children: Qe.orders.map((ee => (0, ve.jsxs)(TQ, {
            icon: (0, ve.jsx)(Ej, {
              order: ee
            }),
            name: le(ee.nameKey),
            selected: ee.slot === Qe.selectedOrder,
            className: we()("GreenvilleFarmBasket", {
              WantsGolden: xj(ee)
            }),
            onSelect: () => {
              je.selectOrder(ee.slot)
            },
            children: [(0, ve.jsx)(Vj, {
              state: Xj(ee, ee.slot === Qe.tracked)
            }), (0, ve.jsx)(uj, {
              needs: ee.needs
            }), (0, ve.jsx)(Zj, {
              order: ee,
              inTile: !0
            })]
          }, ee.slot)))
        }), (0, ve.jsx)(Dj, {
          view: Qe,
          controller: je
        })]
      })
    }

    function Ql(ee) {
      let {
        line: Qe,
        selected: je,
        onSelect: le
      } = ee;
      const [Me, ae, Re, , ne] = Qe, Ye = null !== ae;
      return (0, ve.jsxs)(TQ, {
        icon: (0, ve.jsx)(dj, {
          item: Me,
          golden: Ye
        }),
        name: (0, ve.jsx)(kj, {
          item: Me,
          goldenNameKey: ae
        }),
        selected: je,
        className: we()("GreenvilleFarmCrate", {
          Golden: Ye,
          Empty: 0 === Re
        }),
        onSelect: le,
        children: [Ye && (0, ve.jsx)(bj, {}), Re > 0 && (0, ve.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Re]
        }), (0, ve.jsx)(Qj, {
          amount: ne,
          inTile: !0
        })]
      })
    }

    function jl(ee) {
      let {
        view: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), Me = [...Qe.sellLines, ...Qe.goldenLines], ae = Me.some((ee => Bj(ee, !1) > 0)), Re = Me.some((ee => Bj(ee, !0) > 0));
      return (0, ve.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, ve.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: le("greenvilleGame:farmBoardPrices")
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, ve.jsx)(vQ.i, {
            disabled: !ae,
            onClick: je.sellSpare,
            children: le("greenvilleGame:farmStallSellSurplus")
          }), (0, ve.jsx)(vQ.T, {
            disabled: !Re,
            onClick: je.sellAll,
            children: le("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function ll(ee) {
      let {
        line: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), [Me, ae, Re, ne, Ye] = Qe, re = null !== ae, oe = Bj(Qe, !1);
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(dj, {
          item: Me,
          golden: re
        }),
        name: (0, ve.jsx)(kj, {
          item: Me,
          goldenNameKey: ae
        }),
        badges: re && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: le("greenvilleGame:farmBoardGolden")
        }),
        children: [re && (0, ve.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: le("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, ve.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:boardYouHave")
            }), (0, ve.jsx)("dd", {
              children: Re
            })]
          }), ne > 0 && (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:farmBoardKept")
            }), (0, ve.jsx)("dd", {
              children: ne
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:farmBoardSpare")
            }), (0, ve.jsx)("dd", {
              children: oe
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: le("greenvilleGame:farmBoardPriceEach")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(Qj, {
                amount: Ye
              })
            })]
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [oe > 0 && (0, ve.jsx)(vQ.t, {
            onClick: () => {
              je.sell(Me, re)
            },
            children: le("greenvilleGame:farmBoardSell", {
              count: oe
            })
          }), 0 === Re && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: le("greenvilleGame:farmStallNothing")
          }), Re > 0 && 0 === oe && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: le("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Ml(ee) {
      let {
        view: Qe,
        produce: je,
        controller: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), ae = ee => {
        const [Qe, Me] = ee;
        return (0, ve.jsx)(Ql, {
          line: ee,
          selected: zj(ee, je),
          onSelect: () => {
            le.selectProduce({
              item: Qe,
              golden: null !== Me
            })
          }
        }, `${Qe}|${null!==Me}`)
      };
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsxs)(LQ, {
          children: [(0, ve.jsx)(jl, {
            view: Qe,
            controller: le
          }), Qe.goldenLines.length > 0 && (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: Me("greenvilleGame:farmBoardGoldenCrops")
            }), Qe.goldenLines.map(ae), (0, ve.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Qe.sellLines.map(ae)]
        }), (0, ve.jsx)(ll, {
          line: Lj(Qe, je),
          controller: le
        })]
      })
    }

    function al(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, me.f)(Cj, Qe.getView()),
        {
          t: le
        } = (0, Ue.F)(),
        Me = function(ee) {
          const {
            t: Qe
          } = (0, Ue.F)();
          return "delivered" === ee.kind ? Qe("greenvilleGame:tillieDelivered", {
            order: Qe(ee.nameKey),
            gold: ee.gold
          }) : "sold" === ee.kind ? Qe("greenvilleGame:tillieSold", {
            count: ee.count,
            gold: ee.gold
          }) : Qe("greenvilleGame:tillieGreet")
        }(je.line),
        ae = je.selectedProduce;
      if (null === ae) return null;
      const Re = function(ee) {
        return ee.orders.filter((ee => ee.dn && ee.ready)).length
      }(je);
      return (0, ve.jsxs)(BQ, {
        open: je.open,
        onDismiss: Qe.dismiss,
        title: le("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, ve.jsx)(lj, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: le("greenvilleGame:farmBoardLevel", {
              level: je.level
            })
          })
        }),
        tabs: (0, ve.jsx)(zQ, {
          tabs: [{
            id: "orders",
            label: le("greenvilleGame:farmBoardOrdersTab"),
            badge: Re > 0 && (0, ve.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: le("greenvilleGame:farmBoardReadyCount", {
                count: Re
              })
            })
          }, {
            id: "stall",
            label: le("greenvilleGame:farmBoardStallTab")
          }],
          selected: je.tab,
          onSelect: Qe.selectTab
        }),
        status: {
          speaker: le("greenvilleGame:farmTillieName"),
          line: Me
        },
        children: ["orders" === je.tab && (0, ve.jsx)(el, {
          view: je,
          controller: Qe
        }), "stall" === je.tab && (0, ve.jsx)(Ml, {
          view: je,
          produce: ae,
          controller: Qe
        })]
      })
    }
    var Rl = je(42379);

    function nl(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(yj, null);
      const {
        t: je
      } = (0, Ue.F)(), le = Qe.getTracker();
      return null === le ? null : (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: je(le.nameKey)
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: le.needs.map((ee => {
            let [Qe, le, Me, ae] = ee;
            return (0, ve.jsxs)("li", {
              className: we()("GreenvilleTrackerRow", {
                Done: ae >= Me,
                Golden: null !== le
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(Ne.c, {
                  itemName: Qe,
                  amount: 0
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === le ? (0, Rl.h)(je, Qe) : je(le)
              }), (0, ve.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(ae, Me), "/", Me]
              })]
            }, `${Qe}|${le}`)
          }))
        }), le.ready && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: je("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Yl = "greenvillePlaceView",
      rl = "greenvilleMoodView";
    class ol {
      constructor(ee, Qe) {
        this.publishPlace = ee, this.publishMood = Qe, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      WK(ee) {
        const Qe = performance.now();
        switch (ee[0]) {
          case "hudMood": {
            const [, je, le, Me, ae, Re, ne] = ee;
            return this.mood = {
              energy: je,
              earningsPercent: le,
              breakEvenEnergy: Me,
              restedEndsAt: ae > 0 ? Qe + ae : 0,
              adBoosted: Re,
              luckPercent: ne
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Qe, je, le] = ee;
            this.place = {
              kind: Qe,
              place: je,
              levels: le
            };
            break
          }
          case "hudJob": {
            const [Qe, je, le, Me, ae, Re, ne, Ye, re] = ee;
            this.place = {
              kind: Qe,
              place: je,
              job: le,
              level: Me,
              expInto: ae,
              expNeeded: Re,
              status: null === ne ? null : Kl(ne),
              next: null === Ye ? null : {
                item: Ye[0],
                nameKey: Ye[1],
                level: Ye[2]
              },
              stats: re.map((ee => {
                let [Qe, je, le, Me] = ee;
                return {
                  stat: Qe,
                  value: je,
                  max: le,
                  boosted: Me
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [je, le, Me, ae, Re, ne, Ye, re, oe] = ee;
            this.place = {
              kind: je,
              houseName: le,
              ownerName: Me,
              isOwner: ae,
              visitorsAllowed: Re,
              pvp: ne,
              parkour: Ye,
              runStartedAt: re < 0 ? null : this.getRunStart(Qe - re),
              bestTimes: oe.map((ee => {
                let [Qe, je] = ee;
                return {
                  playerName: Qe,
                  seconds: je
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Qe, je, le] = ee;
            this.place = {
              kind: Qe,
              eliminations: je,
              wins: le
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ee) {
        var Qe;
        const je = "hudHome" === (null === (Qe = this.place) || void 0 === Qe ? void 0 : Qe.kind) ? this.place.runStartedAt : null;
        return null !== je && Math.abs(je - ee) < 500 ? je : ee
      }
    }

    function Kl(ee) {
      switch (ee[0]) {
        case "hudTier":
          return {
            kind: ee[0], tierKey: ee[1], locked: ee[2]
          };
        case "hudBay":
          return {
            kind: ee[0], materialKey: ee[1], objectKey: ee[2], percent: ee[3]
          };
        case "hudBayEmpty":
          return {
            kind: ee[0]
          };
        case "hudFarmTier":
          return {
            kind: ee[0], goldenPercent: ee[1]
          }
      }
    }
    var il = je(5546),
      Al = je(1329),
      wl = je(1179),
      fl = je(39934),
      Nl = je(1486),
      Pl = je(862);
    const ml = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      pl = Pl.h.tK,
      cl = 1e3 * pl,
      vl = pl,
      Sl = vl + 2 * pl,
      hl = 4 * Sl + vl;

    function Gl(ee, Qe, je) {
      return Qe >= ee.x0 && Qe <= ee.x1 && je >= ee.z0 && je <= ee.z1
    }
    const Fl = ml.e,
      gl = Object.fromEntries(Object.entries(ml.b).map((ee => {
        let [Qe, {
          name: je
        }] = ee;
        return [Qe, je]
      })));

    function tl(ee, Qe) {
      return [cl + vl + ee * Sl, cl + vl + Qe * Sl]
    }

    function Bl() {
      const ee = [];
      Fl.forEach(((Qe, je) => {
        Qe.forEach(((Qe, le) => {
          if ("residential" !== Qe.kind) return;
          const [Me, ae] = tl(le, je);
          for (const [je, Re, ne] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ee.push({
            chunk: [Me / pl + je, 0, ae / pl + Re],
            facing: ne,
            neighbourhood: Qe.name
          })
        }))
      }));
      const Qe = cl + hl / 2,
        je = ee => {
          let {
            chunk: je
          } = ee;
          return Math.hypot(je[0] * pl + pl / 2 - Qe, je[2] * pl + pl / 2 - Qe)
        };
      return ee.sort(((ee, Qe) => je(ee) - je(Qe)))
    }
    const zl = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      Ll = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function Tl(ee, Qe) {
      switch (Qe) {
        case "quarry":
          return gl.quarry;
        case "demolitionYard":
          return gl.industry;
        case "marketStreet":
          return gl.market;
        case "farm":
          return gl.farm;
        case "lumberMill":
          return gl.lumberMill;
        case "supermarket":
          return ee("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ee(`greenvilleGame:${Qe}`)
      }
    }

    function Ul(ee) {
      let {
        controller: Qe,
        children: je
      } = ee;
      (0, me.f)(Yl, null);
      const [le, ae] = (0, Me.useState)(null), [Re, ne] = (0, Me.useState)(null);
      (0, il.l)(Re, ".RightElements"),
      function(ee) {
        const Qe = (0, fl.h)(fe.j),
          je = (0, wl.h)(Al.j);
        (0, Me.useLayoutEffect)((() => {
          if (!ee || null === Qe || !je) return;
          const le = new ResizeObserver((() => {
            ee.style.setProperty("--greenville-top-bar-below", `${Math.ceil(Qe-ee.getBoundingClientRect().top)}px`)
          }));
          return le.observe(ee, {
            box: "border-box"
          }), () => {
            le.disconnect(), ee.style.removeProperty("--greenville-top-bar-below")
          }
        }), [ee, Qe, je])
      }(le);
      const Ye = Qe.getPlace(),
        re = "hudTown" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) ? Ye : null;
      return (0, ve.jsx)(fe.e, {
        placement: "topRight",
        children: (0, ve.jsx)("div", {
          ref: ae,
          className: "GreenvilleHudColumn",
          children: (0, ve.jsxs)("div", {
            ref: ne,
            className: "GreenvilleHudColumnStack",
            children: [je, re && (0, ve.jsx)(Jl, {
              levels: re.levels
            }), "hudJob" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (0, ve.jsx)(Wl, {
              job: Ye
            }), "hudHome" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && Ye.bestTimes.length > 0 && (0, ve.jsx)(Cl, {
              home: Ye
            }), "hudSpleef" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (0, ve.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, ve.jsx)(ql, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Ye.eliminations],
                  ["greenvilleGame:spleefWins", Ye.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function ql(ee) {
      let {
        rows: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return (0, ve.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Qe.map((ee => {
          let [Qe, le] = ee;
          return (0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: je(Qe)
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, eQ.e)(le)
            })]
          }, Qe)
        }))
      })
    }

    function Jl(ee) {
      let {
        levels: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: je("greenvilleGame:jobs")
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: le.map(((ee, le) => {
            const Me = Qe[le],
              ae = je(`greenvilleGame:${ee}`);
            return (0, ve.jsxs)("li", {
              className: we()("GreenvilleJobsStripJob", {
                Max: Me >= 50
              }),
              "aria-label": je("greenvilleGame:jobLevel", {
                job: ae,
                level: Me
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(Ne.c, {
                  itemName: zl[ee],
                  amount: 0
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: ae
              }), (0, ve.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: je("greenvilleGame:levelShort", {
                  level: Me
                })
              })]
            }, ee)
          }))
        })]
      })
    }

    function Wl(ee) {
      let {
        job: {
          stats: Qe,
          next: je
        }
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [Qe.length > 0 && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, ve.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Qe.map((ee => {
              let {
                stat: Qe,
                value: je,
                max: Me,
                boosted: ae
              } = ee;
              return (0, ve.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, ve.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: le(Ll[Qe])
                }), (0, ve.jsxs)("span", {
                  className: we()("GreenvilleTrackerValue", {
                    Boosted: ae
                  }),
                  children: [(0, eQ.e)(je), null !== Me && `/${(0,eQ.e)(Me)}`]
                })]
              }, Qe)
            }))
          })
        }), null !== je && (0, ve.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: le("greenvilleGame:nextUnlock")
          }), (0, ve.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, ve.jsx)(Ne.c, {
                itemName: je.item,
                amount: 0
              })
            }), (0, ve.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, ve.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: le(je.nameKey)
              }), (0, ve.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: le("greenvilleGame:unlockAtLevel", {
                  level: je.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Cl(ee) {
      let {
        home: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, Ue.F)(), Me = (0, ej.m)("hiddenPlayerNames");
      return (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ve.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, ve.jsx)(cQ.e, {
            name: "trophy"
          }), je("greenvilleGame:parkourBestTimes")]
        }), (0, ve.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Qe.bestTimes.slice(0, 3).map(((ee, Qe) => {
            let {
              playerName: ae,
              seconds: Re
            } = ee;
            return (0, ve.jsxs)("li", {
              className: we()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Qe
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Qe + 1
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Nl.g)(ae, Me)
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: je("greenvilleGame:parkourTime", {
                  seconds: Re.toLocaleString(le.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Qe}|${ae}`)
          }))
        })]
      })
    }
    const yl = "greenvilleLevelUpsView";
    class Il {
      constructor(ee) {
        this.publishReveals = ee, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ee => {
          var Qe, je;
          this.dispose(), this.heldAfterToken = null !== (Qe = null === (je = this.reveals[0]) || void 0 === je ? void 0 : je.token) && void 0 !== Qe ? Qe : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ee)
        }, this.celebrate = (ee, Qe) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ee,
            gold: Qe,
            token: ++this.token
          }])
        }, this.revealed = ee => {
          this.setReveals(this.reveals.filter((Qe => Qe.token !== ee)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ee => ee.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      WK(ee) {
        const [Qe, je, le] = ee;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Qe,
          level: je,
          unlocks: le.map((ee => {
            let [Qe, je, le] = ee;
            return {
              item: Qe,
              nameKey: je,
              level: le
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ee) {
        this.reveals = ee, this.publishReveals(this.getReveals())
      }
    }
    const Hl = [{
        opacity: 0
      }, {
        opacity: 1,
        offset: .04
      }, {
        opacity: 1,
        offset: .9
      }, {
        opacity: 0
      }],
      sl = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      bl = Array.from({
        length: 16
      }, ((ee, Qe) => ({
        "--angle": 360 * Qe / 16 + Qe % 3 * 7 + "deg",
        "--distance": 5 + Qe % 4 * 1.2 + "rem",
        "--delay": Qe % 5 * 30 + "ms"
      })));

    function dl(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(yl, null);
      const je = Qe.getReveals();
      return 0 === je.length ? null : (0, ze.createPortal)((0, ve.jsx)(kl, {
        reveal: je[0],
        onDone: Qe.revealed
      }, je[0].token), document.body)
    }

    function kl(ee) {
      let {
        reveal: Qe,
        onDone: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), ae = (0, Me.useRef)(null), Re = "levelUp" === Qe.kind ? Qe.unlocks : [], ne = 0 === Re.length ? 2600 : 4200;
      return (0, Me.useLayoutEffect)((() => {
        const ee = document.querySelector(".GreenvilleTopBar");
        ee && ae.current.style.setProperty("--top-bar-bottom", `${ee.getBoundingClientRect().bottom}px`)
      }), []), (0, Me.useEffect)((() => {
        const ee = ae.current.animate(Hl, {
          duration: ne,
          fill: "both"
        });
        return ee.onfinish = () => {
          je(Qe.token)
        }, () => {
          ee.onfinish = null, ee.cancel()
        }
      }), [Qe, ne, je]), (0, ve.jsxs)("div", {
        ref: ae,
        className: we()("GreenvilleLevelUpReveal", {
          Plain: 0 === Re.length
        }),
        style: {
          "--reveal-ms": `${ne}ms`,
          "--unlock-count": Re.length
        },
        role: "status",
        children: [Re.length > 0 && (0, ve.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, ve.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, ve.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, ve.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, ve.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: bl.map(((ee, Qe) => (0, ve.jsx)("span", {
                style: ee
              }, Qe)))
            }), (0, ve.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Re.map((ee => (0, ve.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, ve.jsx)(Ne.c, {
                  itemName: ee.item,
                  amount: 0
                })
              }, `${ee.level}|${ee.nameKey}`)))
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Qe.kind && (0, ve.jsx)(Ol, {
            levelUp: Qe
          }), "celebration" === Qe.kind && (0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: le(sl[Qe.celebration], {
              gold: (0, eQ.e)(Qe.gold)
            })
          })]
        })]
      })
    }

    function Ol(ee) {
      let {
        levelUp: {
          job: Qe,
          level: je,
          unlocks: le
        }
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), ae = Me(`greenvilleGame:${Qe}`);
      return (0, ve.jsxs)(ve.Fragment, {
        children: [le.length > 0 && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Me("greenvilleGame:levelUpUnlockHeading", {
              job: ae,
              level: 1 === le.length ? le[0].level : je
            })
          }), (0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: le.map((ee => (0, ve.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: Me(ee.nameKey)
            }, `${ee.level}|${ee.nameKey}`)))
          })]
        }), 0 === le.length && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: Me("greenvilleGame:levelUpHeading")
          }), (0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Me("greenvilleGame:jobLevel", {
              job: ae,
              level: je
            })
          })]
        })]
      })
    }
    const Xl = "greenvilleMarketView";

    function xl(ee) {
      return ee.map((ee => {
        let [Qe, je, le, Me, ae, Re] = ee;
        return {
          key: `${Qe}|${je}|${le}|${Me}|${ae}`,
          icon: Qe,
          target: [je, le, Me],
          item: ae,
          label: Re
        }
      }))
    }

    function El(ee, Qe) {
      return Qe > 0 ? ee + Qe : 0
    }
    class Vl {
      constructor(ee) {
        this.iK = ee, this.view = null
      }
      getView() {
        return this.view
      }
      WK(ee) {
        const Qe = performance.now();
        switch (ee[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [je, le, Me, ae, Re, ne] = ee;
            this.view = {
              job: {
                kind: je,
                goods: le,
                shelves: ae,
                speedyEndsAt: El(Qe, Re),
                onTimeEndsAt: El(Qe, ne)
              },
              waypoints: xl(Me)
            };
            break
          }
          case "marketStock": {
            const [je, le, Me, ae, Re] = ee;
            this.view = {
              job: {
                kind: je,
                goods: le,
                shelves: [],
                speedyEndsAt: El(Qe, ae),
                onTimeEndsAt: El(Qe, Re)
              },
              waypoints: xl(Me)
            };
            break
          }
          case "marketDeliver": {
            const [je, le, Me, ae, Re, ne] = ee;
            this.view = {
              job: {
                kind: je,
                parcelsLeft: le,
                delivered: Me,
                gold: ae,
                endsAt: Qe + ne
              },
              waypoints: xl(Re)
            };
            break
          }
        }
        this.iK(this.view)
      }
    }
    var ul = je(40467);
    const Zl = [{
      transform: "scale(1)",
      filter: "brightness(1)"
    }, {
      transform: "scale(1.35)",
      filter: "brightness(1.4)",
      offset: .3
    }, {
      transform: "scale(1)",
      filter: "brightness(1)"
    }];

    function Dl(ee) {
      var Qe;
      let {
        controller: je
      } = ee;
      (0, me.f)(Xl, null);
      const le = null === (Qe = je.getView()) || void 0 === Qe ? void 0 : Qe.job;
      return "marketDeliver" !== (null === le || void 0 === le ? void 0 : le.kind) ? null : (0, ve.jsx)(fe.e, {
        placement: "topCentre",
        children: (0, ve.jsx)(eM, {
          endsAt: le.endsAt,
          delivered: le.delivered
        })
      })
    }

    function eM(ee) {
      let {
        endsAt: Qe,
        delivered: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), ae = (0, ul.h)(Qe), Re = (0, Me.useRef)(null), ne = (0, Me.useRef)(null), Ye = (0, Me.useRef)({
        endsAt: Qe,
        delivered: je
      }), [re, Ke] = (0, Me.useState)(null);
      return (0, Me.useLayoutEffect)((() => {
        const ee = je > Ye.current.delivered ? Math.round((Qe - Ye.current.endsAt) / 1e3) : 0;
        var le;
        (Ye.current = {
          endsAt: Qe,
          delivered: je
        }, ee <= 0) || (Ke((Qe => {
          var je;
          return {
            seconds: ee,
            token: (null !== (je = null === Qe || void 0 === Qe ? void 0 : Qe.token) && void 0 !== je ? je : 0) + 1
          }
        })), (0, oe.b)() || (null === (le = ne.current) || void 0 === le || le.cancel(), ne.current = Re.current.animate(Zl, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Qe, je]), (0, Me.useEffect)((() => () => {
        var ee;
        null === (ee = ne.current) || void 0 === ee || ee.cancel()
      }), []), (0, ve.jsxs)("div", {
        className: we()("GreenvilleMarketCountdown Market", {
          Urgent: ae < 10
        }),
        role: "timer",
        children: [(0, ve.jsx)("div", {
          ref: Re,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, ul.d)(ae)
        }), null !== re && (0, ve.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Ke(null)
          },
          children: le("greenvilleGame:marketCountdownAdded", {
            seconds: re.seconds
          })
        }, re.token)]
      })
    }

    function QM(ee) {
      var Qe;
      let {
        controller: je
      } = ee;
      (0, me.f)(Xl, null);
      const le = null === (Qe = je.getView()) || void 0 === Qe ? void 0 : Qe.job;
      return le ? (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === le.kind && (0, ve.jsx)(MM, {
          shift: le
        }), "marketDeliver" !== le.kind && (0, ve.jsx)(jM, {
          task: le
        })]
      }) : null
    }

    function jM(ee) {
      let {
        task: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)(), le = "marketPick" === Qe.kind && Qe.goods.every((ee => {
        let [, Qe] = ee;
        return 0 === Qe
      }));
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: je("marketPick" === Qe.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Qe.goods.map((ee => {
            let [Qe, le, Me] = ee;
            return (0, ve.jsxs)("li", {
              className: we()("GreenvilleTrackerRow", {
                Done: 0 === le
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(Ne.c, {
                  itemName: Qe,
                  amount: 0
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Rl.h)(je, Qe)
              }), (0, ve.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Me - le, "/", Me]
              })]
            }, Qe)
          }))
        }), le && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: je("greenvilleGame:marketPanelReturn")
        }), (0, ve.jsx)(lM, {
          speedyEndsAt: Qe.speedyEndsAt,
          onTimeEndsAt: Qe.onTimeEndsAt
        })]
      })
    }

    function lM(ee) {
      let {
        speedyEndsAt: Qe,
        onTimeEndsAt: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), Me = (0, ul.h)(Qe), ae = (0, ul.h)(je);
      return Me > 0 ? (0, ve.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: le("greenvilleGame:marketPanelSpeedy", {
          seconds: Me
        })
      }) : ae > 0 ? (0, ve.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: le("greenvilleGame:marketPanelOnTime", {
          seconds: ae
        })
      }) : null
    }

    function MM(ee) {
      let {
        shift: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: je("greenvilleGame:marketPanelDeliveries")
        }), (0, ve.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: je("greenvilleGame:marketPanelParcels")
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Qe.parcelsLeft
            })]
          }), (0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: je("greenvilleGame:marketPanelDelivered")
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Qe.delivered
            })]
          }), (0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: je("greenvilleGame:marketPanelEarned")
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, ve.jsx)(Ne.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, eQ.e)(Qe.gold)
            })]
          })]
        }), 0 === Qe.parcelsLeft && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: je("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var aM = je(42416);
    const RM = [1, .8, .2],
      nM = .02,
      YM = [];
    class rM {
      constructor(ee, Qe) {
        this.api = ee, this.market = Qe, this.shelves = YM, this.goods = new Map
      }
      frame() {
        var ee;
        const Qe = null === (ee = this.market.getView()) || void 0 === ee ? void 0 : ee.job,
          je = "marketPick" === (null === Qe || void 0 === Qe ? void 0 : Qe.kind) ? Qe.shelves : YM;
        if (je !== this.shelves) {
          this.shelves = je;
          for (const [ee, Qe] of this.goods) {
            je.some((Qe => {
              let [je] = Qe;
              return je === ee
            })) || (this.disposeMeshes(Qe), this.goods.delete(ee))
          }
          for (const [ee, Qe] of je) this.goods.has(ee) || this.goods.set(ee, [this.buildMesh(Qe, !1), this.buildMesh(Qe, !0)])
        }
      }
      dispose() {
        for (const ee of this.goods.values()) this.disposeMeshes(ee);
        this.goods.clear(), this.shelves = YM
      }
      buildMesh(ee, Qe) {
        const je = [ee[0], ee[1], ee[2]],
          le = [],
          Me = [];
        for (let ae = 0; ae < ee.length; ae += 6) {
          const Re = [ee[ae] - je[0] - nM, ee[ae + 1] - je[1] - nM, ee[ae + 2] - je[2] - nM],
            ne = [ee[ae + 3] - je[0] + nM, ee[ae + 4] - je[1] + nM, ee[ae + 5] - je[2] + nM],
            Ye = [ne[0] - Re[0], ne[1] - Re[1], ne[2] - Re[2]],
            re = [(Re[0] + ne[0]) / 2, (Re[1] + ne[1]) / 2, (Re[2] + ne[2]) / 2];
          Qe ? (0, aM.b)(le, Me, re, Ye, .06) : (0, aM.e)(le, Me, re, Ye)
        }
        return this.api.createGameMesh({
          positions: le,
          indices: Me
        }, {
          rgb: RM,
          alpha: Qe ? .85 : .14
        }, je)
      }
      disposeMeshes(ee) {
        for (const Qe of ee) this.api.disposeGameMesh(Qe)
      }
    }
    const oM = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      KM = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function iM(ee) {
      let {
        market: Qe,
        markers: je
      } = ee;
      (0, me.f)(Xl, null);
      const le = Qe.getView();
      if (null === le || void 0 === le || !le.waypoints.length) return null;
      const {
        job: Me,
        waypoints: ae
      } = le, Re = "marketDeliver" === Me.kind ? [] : Me.goods;
      return (0, ve.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: ae.map((ee => {
          var Qe, le;
          return (0, ve.jsx)(AM, {
            waypoint: ee,
            left: null !== (Qe = null === (le = Re.find((Qe => {
              let [je] = Qe;
              return je === ee.item
            }))) || void 0 === le ? void 0 : le[1]) && void 0 !== Qe ? Qe : null,
            bind: je.waypoints.bindMarker(ee.key)
          }, ee.key)
        }))
      })
    }

    function AM(ee) {
      let {
        waypoint: {
          icon: Qe,
          item: je,
          label: le
        },
        left: Me,
        bind: ae
      } = ee;
      return (0, ve.jsxs)(wM, {
        bind: ae,
        look: KM[Qe],
        label: le,
        children: [null !== je && (0, ve.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, ve.jsx)(Ne.c, {
            itemName: je,
            amount: 0
          })
        }), null !== Me && (0, ve.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", Me]
        }), null === je && (0, ve.jsx)(cQ.e, {
          name: oM[Qe]
        })]
      })
    }

    function wM(ee) {
      let {
        bind: Qe,
        look: je,
        label: le,
        extra: Me,
        children: ae
      } = ee;
      return (0, ve.jsxs)("div", {
        ref: Qe,
        className: we()("GreenvilleMarketWaypoint", {
          House: "house" === je,
          Shelf: "shelf" === je
        }),
        children: ["house" === je && (0, ve.jsx)(fM, {}), (0, ve.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: ae
        }), Me, (0, ve.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== le && (0, ve.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: le
          }), (0, ve.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function fM() {
      const ee = (0, Me.useRef)(null);
      return (0, sj.b)(ee), (0, ve.jsx)("span", {
        ref: ee,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const NM = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class PM {
      constructor(ee) {
        this.market = ee, this.waypoints = new re.e(NM, "greenvilleGame:marketDistance")
      }
      frame(ee, Qe) {
        this.waypoints.setRender(ee);
        const je = this.market.getView();
        if (je && this.waypoints.hasMarkers())
          for (const {
              key: le,
              icon: Me,
              target: ae
            }
            of je.waypoints) {
            const [ee, Re, ne] = ae;
            if (this.waypoints.update(le, ee, Re + 1, ne, Qe), "marketShelf" === Me && "marketPick" === je.job.kind) {
              const je = null !== Qe && Math.hypot(ee - Qe[0], ne - Qe[2]) < 6;
              this.waypoints.toggleClass(le, "Near", je)
            }
          }
      }
    }
    const mM = "greenvilleMapView",
      pM = {
        open: !1
      };
    class cM extends NQ {
      constructor(ee, Qe, je) {
        super(pM, ee, Qe), this.nav = je, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(ee) {
        super.set(ee), this.nav.setFullMapOpen(ee.open)
      }
    }
    var vM = je(42612),
      SM = je(42598);
    const hM = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function GM(ee, Qe) {
      return Qe.map(((Qe, je) => {
        const le = Qe.lastIndexOf(" "),
          Me = Qe.slice(le + 1);
        let ae = hM[Me];
        return void 0 === ae && (console.warn(`Greenville street "${Qe}" has no suffix abbreviation`), ae = Me), {
          axis: ee,
          line: je,
          name: Qe,
          shortName: Qe.slice(0, le),
          suffix: ae
        }
      }))
    }
    const FM = {
        eastWest: GM("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: GM("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      gM = {
        kind: "outside"
      };

    function tM(ee, Qe, je) {
      return 100 * (ee + 1) + Qe + (je ? 1 : 0)
    }

    function BM(ee, Qe, je, le) {
      return {
        x0: cl + ee,
        z0: cl + Qe,
        x1: cl + ee + je - 1,
        z1: cl + Qe + le - 1
      }
    }
    let zM = null;

    function LM(ee, Qe, je, le) {
      if (le && "outside" !== le.kind) {
        const {
          box: je
        } = le;
        if (!Gl(je, ee, Qe) && Gl({
            x0: je.x0 - 2,
            z0: je.z0 - 2,
            x1: je.x1 + 2,
            z1: je.z1 + 2
          }, ee, Qe)) return le
      }
      return function(ee, Qe, je) {
        const {
          eastWest: le,
          northSouth: Me
        } = FM;
        switch (ee.kind) {
          case "outside":
            return gM;
          case "street": {
            const Qe = ee.segment * Sl + vl,
              je = ee.line * Sl;
            return {
              kind: "street",
              box: "eastWest" === ee.axis ? BM(Qe, je, Sl - vl, vl) : BM(je, Qe, vl, Sl - vl),
              street: FM[ee.axis][ee.line],
              block: 100 * (ee.segment + 1)
            }
          }
          case "junction": {
            const ae = BM(ee.column * Sl, ee.row * Sl, vl, vl),
              Re = [le[ee.row], Me[ee.column]],
              ne = "street" === (null === je || void 0 === je ? void 0 : je.kind) ? je.street : "junction" === (null === je || void 0 === je ? void 0 : je.kind) ? je.along : null,
              Ye = ne && Re.includes(ne) ? ne : Math.abs(Math.sin(Qe)) > Math.abs(Math.cos(Qe)) ? Re[0] : Re[1];
            return {
              kind: "junction",
              box: ae,
              along: Ye,
              cross: Ye === Re[0] ? Re[1] : Re[0]
            }
          }
          case "plot": {
            const Qe = ee.column * Sl + vl + ee.dx * vl,
              je = ee.row * Sl + vl + ee.dz * vl,
              Me = 0 === ee.dz;
            return {
              kind: "plot",
              box: BM(Qe, je, vl, vl),
              plotId: (ae = (cl + Qe) / vl, Re = (cl + je) / vl, zM || (zM = new Map(Bl().map(((ee, Qe) => {
                let {
                  chunk: je
                } = ee;
                return [`${je[0]},${je[2]}`, Qe + 1]
              })))), zM.get(`${ae},${Re}`)),
              number: tM(ee.column, 0 === ee.dx ? 30 : 70, Me),
              street: le[Me ? ee.row : ee.row + 1],
              neighbourhood: ee.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Qe,
              row: je,
              district: Me
            } = ee;
            return {
              kind: "tile",
              box: BM(Qe * Sl + vl, je * Sl + vl, Sl - vl, Sl - vl),
              district: Me,
              number: tM(Qe, 50, !0),
              street: le[je]
            }
          }
        }
        var ae, Re
      }(function(ee, Qe) {
        const je = ee - cl,
          le = Qe - cl;
        if (je < 0 || le < 0 || je >= hl || le >= hl) return {
          kind: "outside"
        };
        const Me = Math.floor(je / Sl),
          ae = Math.floor(le / Sl),
          Re = je - Me * Sl - vl,
          ne = le - ae * Sl - vl;
        if (Re < 0 && ne < 0) return {
          kind: "junction",
          column: Me,
          row: ae
        };
        if (ne < 0) return {
          kind: "street",
          axis: "eastWest",
          line: ae,
          segment: Me
        };
        if (Re < 0) return {
          kind: "street",
          axis: "northSouth",
          line: Me,
          segment: ae
        };
        const Ye = Fl[ae][Me];
        return "residential" === Ye.kind ? {
          kind: "plot",
          column: Me,
          row: ae,
          dx: Math.floor(Re / vl),
          dz: Math.floor(ne / vl),
          neighbourhood: Ye.name
        } : {
          kind: "tile",
          column: Me,
          row: ae,
          district: Ye.district
        }
      }(ee, Qe), je, le)
    }

    function TM(ee) {
      switch (ee.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${ee.along.name}|${ee.cross.name}`;
        case "plot":
        case "tile":
          return `${ee.kind}|${ee.number}|${ee.street.name}`;
        case "street":
          return `street|${ee.block}|${ee.street.name}`
      }
    }
    const UM = Pl.h.tK,
      qM = {
        origin: cl,
        size: hl,
        bl: -2 * UM,
        dl: 4 * UM
      },
      JM = new Set(["quarry", "industry"]);
    const WM = {
        origin: 1562 * UM,
        size: 13 * UM,
        bl: 0,
        dl: 5 * UM
      },
      CM = je.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var yM = je(42492),
      IM = je(42604),
      HM = je(43612),
      sM = je(43603),
      bM = je(893);
    const dM = Pl.h.tK;
    class kM {
      constructor(ee, Qe, je) {
        this.api = ee, this.map = Qe, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(dM, dM), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.sw = !1, this.ids = new Uint16Array(dM * dM), this.tops = new Int32Array(dM * dM), this.edgeIds = new Uint16Array(dM), this.edgeTops = new Int32Array(dM), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ee => {
          this.cancelIdle = null;
          let Qe = !1;
          const je = performance.now();
          let le = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const Me of this.order) {
              if (!this.readVersions(Me)) continue;
              const ae = !ee.didTimeout && ee.timeRemaining() < 2;
              if (!le && (ae || performance.now() - je > 6)) {
                Qe = !0;
                break
              }
              le = !1, this.versions.set(this.current, Me * this.layers), this.paint(Me % this.columns, Math.floor(Me / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Qe ? 0 : 500)
        };
        const {
          origin: le,
          size: Me,
          bl: ae,
          dl: Re
        } = Qe.area;
        this.columns = Me / dM, this.lowestLayer = ae / dM, this.layers = (Re - ae) / dM, this.plots = new Set(je.map((ee => {
          let {
            chunkX: Qe,
            chunkZ: je
          } = ee;
          return je * this.columns + Qe
        }))), this.heights = new Int32Array(Me * Me).fill(HM.d), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = Me, this.canvas.height = Me, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== je.length ? (this.focusOn(le + Me / 2, le + Me / 2), Promise.all([(0, sM.b)(), this.drawBakedMap()]).then((ee => {
          let [Qe] = ee;
          this.colours = {
            lookup: Qe,
            drawn: Qe.getDrawnIds()
          }
        }), (ee => {
          console.error("Greenville map: block colours failed to load", ee)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ee) {
        this.host = ee, null === ee || void 0 === ee || ee.replaceChildren(this.canvas)
      }
      focusOn(ee, Qe) {
        const {
          columns: je
        } = this, {
          origin: le
        } = this.map.area, Me = Math.min(je - 1, Math.max(0, Math.floor((ee - le) / dM))), ae = Math.min(je - 1, Math.max(0, Math.floor((Qe - le) / dM)));
        Me === this.focus.column && ae === this.focus.row || (this.focus = {
          column: Me,
          row: ae
        }, this.order = [...this.plots].sort(((ee, Qe) => Math.hypot(ee % je - Me, Math.floor(ee / je) - ae) - Math.hypot(Qe % je - Me, Math.floor(Qe / je) - ae))))
      }
      forget(ee, Qe) {
        const je = Qe * this.columns + ee;
        this.stale[je] = 1, this.versions.fill(NaN, je * this.layers, (je + 1) * this.layers)
      }
      dispose() {
        var ee, Qe;
        null !== this.timer && clearTimeout(this.timer), null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.host = null, this.sw = !0, null === (Qe = this.baked) || void 0 === Qe || Qe.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ee = await fetch(this.map.imageUrl);
          if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
          const Qe = await createImageBitmap(await ee.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.sw) return void Qe.close();
          this.baked = Qe, this.context.drawImage(Qe, 0, 0)
        } catch (ee) {
          console.error("Greenville map: the baked map failed to load", ee)
        }
      }
      schedule(ee) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, bM.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), ee)
      }
      readVersions(ee) {
        const {
          origin: Qe
        } = this.map.area, je = Qe / dM + ee % this.columns, le = Qe / dM + Math.floor(ee / this.columns);
        let Me = !1;
        for (let Re = 0; Re < this.layers; Re++) {
          var ae;
          const Qe = null !== (ae = this.api.getChunkVersion(je, this.lowestLayer + Re, le)) && void 0 !== ae ? ae : 0;
          this.current[Re] = Qe, Me ||= Qe !== this.versions[ee * this.layers + Re]
        }
        return Me
      }
      repaintIfPainted(ee, Qe) {
        const je = Qe * this.columns + ee;
        ee < this.columns && Qe < this.columns && 1 === this.painted[je] && this.versions.fill(NaN, je * this.layers, (je + 1) * this.layers)
      }
      storeHeights(ee, Qe) {
        const {
          size: je
        } = this.map.area;
        let le = !1,
          Me = !1;
        for (let ae = 0; ae < this.ids.length; ae++) {
          const Re = ae % dM,
            ne = Math.floor(ae / dM),
            Ye = (Qe * dM + ne) * je + ee * dM + Re,
            re = 0 === this.ids[ae] ? HM.d : this.tops[ae];
          this.heights[Ye] !== re && (le ||= Re === dM - 1, Me ||= ne === dM - 1, this.heights[Ye] = re)
        }
        le && this.repaintIfPainted(ee + 1, Qe), Me && this.repaintIfPainted(ee, Qe + 1)
      }
      readEdgeHeights(ee, Qe, je, le, Me) {
        const {
          origin: ae,
          size: Re,
          bl: ne,
          dl: Ye
        } = this.map.area;
        this.api.readColumnTops(ee, Qe, je, le, ne, Ye, Me, this.edgeIds, this.edgeTops);
        const re = je - ee;
        for (let oe = 0; oe < dM; oe++) {
          const je = (Qe - ae + Math.floor(oe / re)) * Re + ee - ae + oe % re;
          this.heights[je] = 0 === this.edgeIds[oe] ? HM.d : this.edgeTops[oe]
        }
      }
      paint(ee, Qe, je, le) {
        const {
          origin: Me,
          size: ae,
          bl: Re,
          dl: ne
        } = this.map.area, Ye = Qe * this.columns + ee, re = 1 === this.stale[Ye];
        this.stale[Ye] = 0;
        const oe = Me + ee * dM,
          Ke = Me + Qe * dM,
          ie = ae - (ee + 1) * dM,
          {
            ids: Ae,
            tops: we,
            heights: fe
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(re && (this.context.clearRect(ie, Qe * dM, dM, dM), this.baked && this.context.drawImage(this.baked, ie, Qe * dM, dM, dM, ie, Qe * dM, dM, dM), Ae.fill(0), this.storeHeights(ee, Qe)));
        this.painted[Ye] = 1, this.api.readColumnTops(oe, Ke, oe + dM, Ke + dM, Re, ne, le, Ae, we), this.storeHeights(ee, Qe), this.plots.has(Ye - 1) || this.readEdgeHeights(oe - 1, Ke, oe, Ke + dM, le), this.plots.has(Ye - this.columns) || this.readEdgeHeights(oe, Ke - 1, oe + dM, Ke, le);
        const Ne = this.image.data;
        for (let Pe = 0; Pe < dM; Pe++)
          for (let le = 0; le < dM; le++) {
            const Me = 4 * (Pe * dM + dM - 1 - le),
              Re = Ae[Pe * dM + le];
            if (0 === Re) {
              Ne[Me + 3] = 0;
              continue
            }
            const ne = ee * dM + le,
              Ye = Qe * dM + Pe;
            je.drawPixel(Ne, Me, Re, we[Pe * dM + le], fe[(Ye - 1) * ae + ne], fe[Ye * ae + ne - 1])
          }
        this.context.putImageData(this.image, ie, Qe * dM)
      }
    }
    const OM = 5 * Math.PI / 180,
      XM = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class xM {
      constructor(ee) {
        this.onTerrainHost = ee, this.terrainHost = null, this.dK = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...XM
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ee => {
          this.terrainHost = ee, this.onTerrainHost()
        }, this.mountWorld = ee => {
          var Qe;
          this.dK = ee, this.written = {
            ...XM
          }, null === (Qe = this.worldResize) || void 0 === Qe || Qe.disconnect(), this.worldResize = null, ee && (this.worldResize = new ResizeObserver((ee => {
            let [Qe] = ee;
            this.worldPx = {
              width: Qe.contentRect.width,
              height: Qe.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ee))
        }, this.mountArrow = ee => {
          var Qe;
          this.arrowTrack = ee, this.arrow = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".GreenvilleNavArrow")) && void 0 !== Qe ? Qe : null, this.written = {
            ...XM
          }
        }, this.mountGoal = ee => {
          this.goalTrack = ee, ee && (ee.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ee) {
        this.goal = ee, this.goalTrack && (this.goalTrack.hidden = null === ee), this.written.left = NaN
      }
      write(ee, Qe, je, le, Me, ae, Re) {
        const {
          dK: ne,
          arrowTrack: Ye,
          arrow: re,
          written: oe
        } = this;
        if (!ne || !Ye || !re) return;
        const Ke = Math.abs(Math.atan2(Math.sin(je - oe.heading), Math.cos(je - oe.heading))),
          ie = ae !== oe.scale,
          {
            width: Ae,
            height: we
          } = this.worldPx,
          fe = ie || !(Math.hypot((le - oe.left) * Ae, (Me - oe.top) * we) < 1),
          Ne = ie || !(Math.hypot(ee - oe.u, Qe - oe.v) * Math.min(Ae, we) * ae < 1);
        fe && (this.written.left = le, this.written.top = Me, ne.style.transform = `translate(${100*le}%, ${100*Me}%) scale(${ae})`, this.writeGoal(le, Me, ae)), Ne && (this.written.u = ee, this.written.v = Qe, Ye.style.transform = `translate(${100*ee}%, ${100*Qe}%)`), (ie || Ke >= OM) && (re.style.transform = `translate(-50%, -50%) scale(${1/ae}) rotate(${180+180*je/Math.PI}deg)`, this.written.heading = je), ie && (ne.style.setProperty("--greenville-map-unzoom", String(1 / ae)), ne.style.setProperty("--greenville-map-fade", String(Re)), this.written.scale = ae)
      }
      writeGoal(ee, Qe, je) {
        const {
          goal: le,
          goalTrack: Me
        } = this;
        if (!le || !Me) return;
        const ae = ee + le[0] * je - .5,
          Re = Qe + le[1] * je - .5,
          ne = Math.min(1, .4 / Math.max(Math.abs(ae), Math.abs(Re)));
        Me.style.transform = `translate(${100*(.5+ae*ne)}%, ${100*(.5+Re*ne)}%)`
      }
    }
    const EM = "greenvilleNavAddress",
      VM = "greenvilleNavPlots",
      uM = "greenvilleNavMarkers",
      ZM = {
        kind: "outside"
      };
    class DM {
      constructor(ee, Qe, je, le) {
        this.map = ee, this.publishAddress = Qe, this.publishPlots = je, this.publishMarkers = le, this.address = ZM, this.addressKey = TM(ZM), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = IM.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new xM(this.placeTerrain), this.fullMap = new xM(this.placeTerrain);
        const {
          origin: Me,
          size: ae
        } = ee.area;
        this.logLocalScale = Math.log(ae / 80), this.plots = {
          plots: (ee.city ? Bl() : []).map(((ee, Qe) => {
            let {
              chunk: je,
              facing: le
            } = ee;
            return {
              plotId: Qe + 1,
              chunkX: je[0] - Me / Pl.h.tK,
              chunkZ: je[2] - Me / Pl.h.tK,
              facing: le,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ee) {
        this.terrain = new kM(ee, this.map, this.plots.plots)
      }
      dispose() {
        this.terrain.dispose()
      }
      getAddress() {
        return this.address
      }
      isInSewers() {
        return this.inSewers
      }
      isMapShown() {
        return !this.map.city || "outside" !== this.address.kind
      }
      getPlots() {
        return this.plots
      }
      getMarkers() {
        return this.markers
      }
      getHomeGate() {
        return this.homeGate
      }
      setGoal(ee) {
        const {
          origin: Qe,
          size: je
        } = this.map.area;
        this.minimap.setGoal(ee && [(Qe + je - ee.x) / je, (ee.z - Qe) / je])
      }
      WK(ee) {
        const Qe = [...this.plots.plots];
        for (const [ae, Re, ne] of "plotsAll" === ee[0] ? ee[1] : [ee[1]]) {
          const ee = Qe[ae - 1];
          var je;
          if (ee.state === Re && ee.mine === ne || (Qe[ae - 1] = {
              ...ee,
              state: Re,
              mine: ne
            }), ee.state !== Re) null === (je = this.terrain) || void 0 === je || je.forget(ee.chunkX, ee.chunkZ)
        }
        this.plots = {
          plots: Qe,
          animate: "plotsOne" === ee[0]
        };
        const le = Qe.find((ee => ee.mine)),
          Me = this.map.area.origin / Pl.h.tK;
        this.homeGate = le ? function(ee, Qe, je) {
          const le = ee[0] * pl,
            Me = ee[2] * pl,
            ae = pl / 2 + .5;
          return "north" === Qe ? [le + ae, Me - je] : [le + pl - ae, Me + pl + je]
        }([le.chunkX + Me, 0, le.chunkZ + Me], le.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ee) {
        this.markers = ee.map((ee => {
          const [Qe, je] = [this.toMapUnits(ee[2]), this.toMapUnits(ee[3])];
          return "mapPlace" === ee[0] ? {
            kind: "place",
            place: ee[1],
            x: Qe,
            z: je
          } : {
            kind: "npc",
            face: null === ee[1] ? "npc" : `npc_${ee[1]}`,
            x: Qe,
            z: je
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ee) {
        ee !== this.fullMapOpen && (this.fullMapOpen = ee, this.fullMapZoom = IM.f, this.placeTerrain())
      }
      setFullMapZoom(ee) {
        this.fullMapZoom = ee
      }
      frame(ee, Qe, je) {
        if (!Qe) return;
        const le = Math.floor(Qe[0]),
          Me = Math.floor(Qe[1]),
          ae = Math.floor(Qe[2]),
          {
            origin: Re,
            size: ne
          } = this.map.area;
        if (le !== this.block.x || Me !== this.block.y || ae !== this.block.z) {
          le === this.block.x && ae === this.block.z || (this.terrain.focusOn(le, ae), this.address = LM(le, ae, ee.cameraHeading, this.address)), this.block = {
            x: le,
            y: Me,
            z: ae
          };
          const Qe = this.map.city && (Ye = this.address, re = Me, oe = this.inSewers, !(re >= (oe ? -1 : -3)) && ("street" === Ye.kind || "junction" === Ye.kind || "tile" === Ye.kind && !JM.has(Ye.district))),
            je = TM(this.address);
          je === this.addressKey && Qe === this.inSewers || (this.addressKey = je, this.inSewers = Qe, this.publishAddress(this.address))
        }
        var Ye, re, oe;
        const Ke = performance.now(),
          ie = function(ee, Qe, je, le) {
            return !ee || le || "tile" === Qe.kind && "quarry" === Qe.district ? 1 : je || "plot" !== Qe.kind && "tile" !== Qe.kind ? 0 : 1
          }(this.map.city, this.address, je, this.inSewers);
        if (this.zoom !== ie) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ee = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Ke - this.lastFrameMs) / 150);
          this.zoom += (ie - this.zoom) * (Number.isNaN(ee) ? 1 : ee), Math.abs(ie - this.zoom) < .002 && (this.zoom = ie)
        }
        this.lastFrameMs = Ke;
        const Ae = (Re + ne - Qe[0]) / ne,
          we = (Qe[2] - Re) / ne,
          fe = ee.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ee,
            x: Qe,
            y: je
          } = this.fullMapZoom;
          this.fullMap.write(Ae, we, fe, Qe, je, ee, 0)
        } else if (this.isMapShown()) {
          const ee = Math.exp(this.zoom * this.logLocalScale),
            Qe = Ae + (.5 - Ae) * this.zoom - Ae * ee,
            je = we + (.5 - we) * this.zoom - we * ee;
          this.minimap.write(Ae, we, fe, Qe, je, ee, this.zoom)
        }
      }
      toMapUnits(ee) {
        return (ee - this.map.area.origin) / Pl.h.tK
      }
    }
    const ea = hl / Pl.h.tK,
      Qa = `matrix(-1 0 0 1 ${ea} 0)`,
      ja = .08,
      la = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Ma = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      aa = {
        quarry: zl.mining,
        industry: zl.demolition,
        market: zl.market,
        lumberMill: zl.woodcutting,
        farm: zl.farming,
        dealership: "Light Blue Car"
      },
      Ra = {
        drillBay: zl.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: zl.demolition,
        farmField: zl.farming,
        woods: zl.woodcutting
      },
      na = Fl.flatMap(((ee, Qe) => ee.map(((ee, je) => ({
        tile: ee,
        x: 1 + 3 * je,
        z: 1 + 3 * Qe
      }))))),
      Ya = na.flatMap((ee => {
        let {
          tile: Qe,
          x: je,
          z: le
        } = ee;
        return "residential" === Qe.kind ? [] : [{
          tile: Qe,
          x: je,
          z: le
        }]
      })),
      ra = na.flatMap((ee => {
        let {
          tile: Qe,
          x: je,
          z: le
        } = ee;
        return "residential" === Qe.kind ? [{
          name: Qe.name,
          x: je,
          z: le
        }] : []
      })),
      oa = [...FM.eastWest, ...FM.northSouth],
      Ka = {
        "--greenville-sewers-fog": 32 / (2 * hl) * 100 + "%"
      },
      ia = {
        "--greenville-map-tile": 2 / ea * 100 + "cqw"
      };

    function Aa(ee, Qe) {
      return {
        left: (ea - ee) / ea * 100 + "%",
        top: Qe / ea * 100 + "%"
      }
    }

    function wa(ee) {
      let {
        axis: Qe,
        line: je
      } = ee;
      const le = .3,
        Me = 3 * je + le,
        ae = ea - .6;
      return "eastWest" === Qe ? {
        x: le,
        y: Me,
        width: ae,
        height: .4
      } : {
        x: Me,
        y: le,
        width: .4,
        height: ae
      }
    }

    function fa(ee) {
      let {
        controller: Qe,
        full: je = !1
      } = ee;
      const le = je ? Qe.fullMap : Qe.minimap;
      (0, me.f)(VM, null), (0, me.f)(EM, null);
      const Me = Qe.isInSewers(),
        {
          plots: ae,
          animate: Re
        } = Qe.getPlots(),
        {
          city: ne
        } = Qe.map;
      return (0, ve.jsxs)("div", {
        className: we()("GreenvilleNavMap", {
          Full: je,
          Sewers: Me
        }),
        style: je ? ia : void 0,
        children: [(0, ve.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: le.mountWorld,
          children: (0, ve.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [ne && (0, ve.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${ea} ${ea}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, ve.jsxs)("g", {
                transform: Qa,
                children: [(0, ve.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: ea,
                  height: ea
                }), oa.map((ee => (0, ve.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...wa(ee)
                }, ee.name))), Ya.map((ee => {
                  let {
                    tile: Qe,
                    x: je,
                    z: le
                  } = ee;
                  return (0, ve.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Qe.district,
                    x: je,
                    y: le,
                    width: 2,
                    height: 2
                  }, Qe.district)
                })), ae.map((ee => (0, ve.jsx)(ma, {
                  plot: ee,
                  animate: Re
                }, ee.plotId)))]
              })
            }), (0, ve.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: le.mountTerrain
            }), ne && (0, ve.jsxs)(ve.Fragment, {
              children: [(0, ve.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${ea} ${ea}`,
                preserveAspectRatio: "none",
                children: (0, ve.jsx)("g", {
                  transform: Qa,
                  children: ae.map((ee => (0, ve.jsx)("rect", {
                    className: we()("GreenvilleNavLot", {
                      Vacant: "vacant" === ee.state,
                      Loading: "loading" === ee.state,
                      Mine: ee.mine
                    }),
                    x: ee.chunkX + ja,
                    y: ee.chunkZ + ja,
                    width: .84,
                    height: .84
                  }, ee.plotId)))
                })
              }), Me && (0, ve.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: CM,
                alt: "",
                draggable: !1
              }), Ya.map((ee => {
                let {
                  tile: Qe,
                  x: je,
                  z: le
                } = ee;
                const Me = aa[Qe.district];
                return Me && (0, ve.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Aa(je + 1, le + 1),
                  children: (0, ve.jsx)(Ne.c, {
                    itemName: Me,
                    amount: 0
                  })
                }, Qe.district)
              })), je && (0, ve.jsx)(Na, {}), (0, ve.jsx)(Pa, {
                controller: Qe
              })]
            }), (0, ve.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: le.mountArrow,
              children: [Me && (0, ve.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: Ka
              }), (0, ve.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, ve.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, ve.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), ae.map((ee => ee.mine && (0, ve.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Aa(ee.chunkX + .5, ee.chunkZ + ("north" === ee.facing ? 0 : 1)),
              children: (0, ve.jsx)(cQ.e, {
                name: "house"
              })
            }, ee.plotId)))]
          })
        }), !je && (0, ve.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Qe.minimap.mountGoal,
          children: (0, ve.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, ve.jsx)(cQ.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Na() {
      return (0, ve.jsxs)(ve.Fragment, {
        children: [Ya.map((ee => {
          let {
            tile: Qe,
            x: je,
            z: le
          } = ee;
          return (0, ve.jsx)("span", {
            className: we()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Qe.district in aa
            }),
            style: Aa(je + 1, le + 1),
            children: gl[Qe.district]
          }, Qe.district)
        })), ra.map((ee => {
          let {
            name: Qe,
            x: je,
            z: le
          } = ee;
          return (0, ve.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Aa(je + 1, le + 1),
            children: Qe
          }, Qe)
        }))]
      })
    }

    function Pa(ee) {
      let {
        controller: Qe
      } = ee;
      return (0, me.f)(uM, null), (0, ve.jsx)(ve.Fragment, {
        children: Qe.getMarkers().map(((ee, Qe) => (0, ve.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Aa(ee.x, ee.z),
          children: ["npc" === ee.kind && (0, ve.jsx)(yM.e, {
            icon: ee.face
          }), "place" === ee.kind && (0, ve.jsx)(Ne.c, {
            itemName: Ra[ee.place],
            amount: 0
          })]
        }, Qe)))
      })
    }
    const ma = (0, Me.memo)((function(ee) {
      let {
        plot: Qe,
        animate: je
      } = ee;
      const le = (0, Me.useRef)(null),
        ae = (0, Me.useRef)(Qe.state),
        Re = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        var ee;
        const Me = ae.current;
        ae.current = Qe.state, Me !== Qe.state && (null === (ee = Re.current) || void 0 === ee || ee.cancel(), je && !(0, oe.b)() && ("built" === Qe.state ? Re.current = le.current.animate(la, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Qe.state && (Re.current = le.current.animate(Ma, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Qe.state]), (0, Me.useEffect)((() => () => {
        var ee;
        null === (ee = Re.current) || void 0 === ee || ee.cancel()
      }), []), (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Qe.chunkX + ja,
          y: Qe.chunkZ + ja,
          width: .84,
          height: .84
        }), (0, ve.jsx)("rect", {
          ref: le,
          className: we()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Qe.state,
            Built: "built" === Qe.state,
            Mine: Qe.mine
          }),
          x: Qe.chunkX + ja,
          y: Qe.chunkZ + ja,
          width: .84,
          height: .84
        })]
      })
    }));

    function pa(ee) {
      let {
        controller: Qe,
        nav: je
      } = ee;
      const le = (0, me.f)(mM, Qe.getView()),
        {
          t: ae
        } = (0, Ue.F)(),
        Re = (0, Me.useRef)(null);
      return (0, ve.jsx)(BQ, {
        open: le.open,
        onDismiss: Qe.dismiss,
        title: ae("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, ve.jsxs)("div", {
          ref: Re,
          className: "GreenvilleMapFrame",
          children: [(0, ve.jsx)(fa, {
            controller: je,
            full: !0
          }), (0, ve.jsx)(ca, {
            frame: Re,
            nav: je
          })]
        })
      })
    }

    function ca(ee) {
      let {
        frame: Qe,
        nav: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)(), ae = (0, SM.d)(Qe, !0, "", 1);
      return (0, Me.useEffect)((() => {
        je.setFullMapZoom(ae.view)
      }), [je, ae.view]), (0, ve.jsx)(vM.b, {
        zoom: ae,
        zoomInLabel: le("greenvilleGame:mapZoomIn"),
        zoomOutLabel: le("greenvilleGame:mapZoomOut")
      })
    }
    var va = je(1813);

    function Sa(ee) {
      let {
        controller: Qe,
        onOpen: je
      } = ee;
      const [le, ae] = (0, Me.useState)((() => Qe.isMapShown()));
      (0, me.e)(EM, (() => {
        ae(Qe.isMapShown())
      }));
      const Re = (0, Pe.b)(),
        {
          isTouchScreen: ne
        } = (0, Le.n)(["isTouchScreen"]),
        {
          t: Ye
        } = (0, Ue.F)(),
        [re, oe] = (0, Me.useState)(null);
      return function(ee) {
        (0, Me.useLayoutEffect)((() => {
          if (!ee) return;
          const Qe = ee.closest(".GreenvilleHudColumnStack"),
            je = new ResizeObserver((() => {
              ee.offsetWidth > 0 && Qe.style.setProperty("--greenville-map-width", `${ee.offsetWidth}px`)
            }));
          return je.observe(ee), () => {
            je.disconnect()
          }
        }), [ee])
      }(re), (0, ve.jsx)("div", {
        className: we()("GreenvilleNavRoom", {
          Hidden: Re || !le
        }),
        children: (0, ve.jsxs)("button", {
          ref: oe,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Ye("greenvilleGame:map"),
          ...(0, va.g)(je, "pointerup"),
          onMouseDown: ee => {
            ee.preventDefault()
          },
          children: [(0, ve.jsx)(fa, {
            controller: Qe
          }), (0, ve.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [ne && (0, ve.jsx)(cQ.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !ne && (0, ve.jsx)(Te.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ha = je.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ga = je.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Fa = {
        area: qM,
        imageUrl: ha,
        city: !0
      },
      ga = {
        area: WM,
        imageUrl: Ga,
        city: !1
      };

    function ta(ee) {
      return ee >= 75 ? "face-smile" : ee >= 50 ? "face-diagonal-mouth" : ee >= 25 ? "face-worried" : "face-dizzy"
    }

    function Ba(ee) {
      const Qe = Math.round(ee);
      return `${Qe>0?"+":""}${Qe}%`
    }

    function za(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(rl, null);
      const je = Qe.getMood();
      return je ? (0, ve.jsx)(fe.e, {
        placement: "statBars",
        children: (0, ve.jsx)(La, {
          mood: je
        })
      }) : null
    }

    function La(ee) {
      let {
        mood: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)(), le = function(ee) {
        const [, Qe] = (0, Me.useState)(0);
        return (0, Me.useEffect)((() => {
          const je = ee - performance.now();
          if (je <= 0) return;
          const le = window.setTimeout((() => {
            Qe((ee => ee + 1))
          }), je);
          return () => {
            window.clearTimeout(le)
          }
        }), [ee]), ee > performance.now()
      }(Qe.restedEndsAt), {
        energy: ae,
        breakEvenEnergy: Re,
        luckPercent: ne
      } = Qe, Ye = null !== ne && void 0 !== ne ? ne : Qe.earningsPercent;
      return (0, ve.jsxs)("div", {
        className: we()("GreenvilleMoodChip", {
          Exhausted: ae < 25,
          Rested: le,
          Tired: !le && ae < Re && ae >= 25,
          Drained: !le && ae < 25
        }),
        role: "img",
        "aria-label": je("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(ae)
        }),
        children: [(0, ve.jsx)(cQ.e, {
          name: ta(ae),
          className: "GreenvilleMoodChipFace"
        }), le && (0, ve.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: je("greenvilleGame:moodRestedGlyph")
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Re}%`
          },
          children: [(0, ve.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, ve.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,ae))/100})`
              }
            })
          }), (0, ve.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === ne && (0, ve.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, ve.jsx)(Ne.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, ve.jsxs)("span", {
          className: we()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Ye) > 0,
            Negative: Math.round(Ye) < 0
          }),
          children: [null !== ne && (0, ve.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: je("greenvilleGame:luck")
          }), Ba(Ye)]
        }), Qe.adBoosted && (0, ve.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, ve.jsx)(cQ.e, {
            name: "bolt"
          })
        })]
      })
    }

    function Ta(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(Yl, null);
      const je = Qe.getPlace();
      return "hudHome" !== (null === je || void 0 === je ? void 0 : je.kind) || null === je.runStartedAt ? null : (0, ve.jsx)(fe.e, {
        placement: "topCentre",
        children: (0, ve.jsx)(Ua, {
          startedAt: je.runStartedAt
        })
      })
    }

    function Ua(ee) {
      let {
        startedAt: Qe
      } = ee;
      const je = Math.max(0, Math.floor(-(0, ul.f)(Qe)));
      return (0, ve.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, ve.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(je / 60), ":", String(je % 60).padStart(2, "0")]
        })
      })
    }
    const qa = "greenvilleSmugglerView",
      Ja = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Wa extends NQ {
      constructor(ee, Qe, je, le) {
        super(Ja, ee, Qe), this.onBought = le, this.purchases = void 0, this.day = 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.buy = ee => {
          const Qe = this.getView();
          Qe.open && this.purchases.LK() && !Qe.soldOutSlots.includes(ee) && this.purchases.push([this.day, ee])
        }, this.purchases = new wQ(((ee, Qe) => {
          let [le, Me] = ee;
          je(le, Me, Qe)
        }), (() => {}))
      }
      WK(ee) {
        if ("close" === ee[0]) return void this.close();
        const [Qe, je, le, Me, ae, Re] = ee;
        null !== Re && this.purchases.takeAnswer(Re[0]);
        const ne = this.getView();
        if ("update" === Qe && !ne.open) return;
        this.day = je;
        const Ye = le.findIndex(((ee, Qe) => !ae.includes(Qe)));
        let re = "update" === Qe ? ne : Ja;
        if (null !== Re) {
          const [, ee, Qe] = Re;
          re = {
            statusKey: null === ee ? Qe : "greenvilleGame:smugglerBought",
            boughtSlot: ee
          }
        }
        const oe = {
          open: !0,
          deals: le,
          soldOutSlots: ae,
          selected: ne.open ? ne.selected : Math.max(0, Ye),
          rotatesAtMs: Date.now() + Me,
          statusKey: re.statusKey,
          boughtSlot: re.boughtSlot
        };
        "open" === Qe ? this.show(oe) : this.set(oe), null !== Re && null !== Re[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Ca = je(42624);
    const ya = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Ia(ee) {
      let {
        deal: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)(), [le, Me] = Qe;
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(gQ, {
          item: le
        }), Me > 1 && ` ${je("greenvilleGame:smugglerAmount",{amount:Me})}`]
      })
    }

    function Ha(ee, Qe) {
      return ee.boughtSlot === Qe ? "bought" : ee.soldOutSlots.includes(Qe) ? "soldOut" : "forSale"
    }

    function sa(ee) {
      let [, , Qe, je] = ee;
      return Qe < je
    }

    function ba(ee) {
      let {
        state: Qe,
        deal: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: ["bought" === Qe && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: le("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Qe && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: le("greenvilleGame:smugglerSoldOut")
        }), "forSale" === Qe && sa(je) && (0, ve.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, ve.jsx)(cQ.e, {
            name: "cloud-fog"
          }), le("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const da = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function ka(ee) {
      let {
        view: Qe,
        gold: je,
        controller: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), ae = Qe.selected, Re = Qe.deals[ae], [ne, , Ye, re] = Re, oe = Ha(Qe, ae), Ke = Ye > je;
      return (0, ve.jsxs)(UQ, {
        icon: (0, ve.jsx)(tQ, {
          item: ne
        }),
        name: (0, ve.jsx)(Ia, {
          deal: Re
        }),
        badges: (0, ve.jsx)(ba, {
          state: oe,
          deal: Re
        }),
        children: [(0, ve.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Me("greenvilleGame:smugglerPrice")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(Qj, {
                amount: Ye,
                fullAmount: "forSale" === oe ? re : Ye,
                held: "forSale" === oe ? je : void 0
              })
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === oe && Ke && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Me("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, ve.jsx)(vQ.t, {
            disabled: "forSale" !== oe || Ke,
            onClick: () => {
              le.buy(ae)
            },
            children: Me(da[oe])
          })]
        })]
      })
    }

    function Oa(ee) {
      var Qe;
      let {
        controller: je
      } = ee;
      const le = (0, me.f)(qa, je.getView()),
        Me = aQ(),
        {
          t: ae
        } = (0, Ue.F)(),
        Re = (0, Ca.b)(ya, le.rotatesAtMs, le.open);
      return 0 === le.deals.length ? null : (0, ve.jsxs)(BQ, {
        open: le.open,
        onDismiss: je.dismiss,
        title: ae("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, ve.jsx)(lj, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Re
          })
        }),
        status: {
          speaker: ae("greenvilleGame:smugglerName"),
          line: ae(null !== (Qe = le.statusKey) && void 0 !== Qe ? Qe : "greenvilleGame:smugglerIntro")
        },
        children: [(0, ve.jsx)(LQ, {
          roomy: !0,
          children: le.deals.map(((ee, Qe) => {
            const [ae, , Re] = ee, ne = Ha(le, Qe);
            return (0, ve.jsxs)(TQ, {
              icon: (0, ve.jsx)(tQ, {
                item: ae
              }),
              name: (0, ve.jsx)(Ia, {
                deal: ee
              }),
              selected: Qe === le.selected,
              locked: "soldOut" === ne,
              className: we()("GreenvilleSmugglerPocket", {
                Bought: "bought" === ne
              }),
              onSelect: () => {
                je.select(Qe)
              },
              children: [(0, ve.jsx)(ba, {
                state: ne,
                deal: ee
              }), (0, ve.jsx)(Qj, {
                amount: Re,
                held: "forSale" === ne ? Me : void 0,
                inTile: !0
              })]
            }, Qe)
          }))
        }), (0, ve.jsx)(ka, {
          view: le,
          gold: Me,
          controller: je
        })]
      })
    }
    var Xa = je(37294);
    const xa = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Ea = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Va(ee) {
      return ee ? `${ee.number}|${ee.street.name}` : ""
    }

    function ua(ee) {
      let {
        address: Qe,
        large: je,
        rootRef: le
      } = ee;
      const ae = function(ee) {
          switch (ee.kind) {
            case "junction":
              return [{
                street: ee.along,
                number: null
              }, {
                street: ee.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: ee.street,
                number: ee.number
              }, null];
            case "street":
              return [{
                street: ee.street,
                number: ee.block
              }, null]
          }
        }(Qe),
        Re = je && "plot" === Qe.kind ? Qe.neighbourhood : null,
        ne = (0, Me.useRef)(null),
        Ye = (0, Me.useRef)(null),
        re = (0, Me.useRef)(ae),
        Ke = (0, Me.useRef)({
          large: je,
          top: 0,
          height: 0
        }),
        ie = (0, Me.useRef)([]),
        Ae = (0, Me.useRef)(null);
      (0, Me.useLayoutEffect)((() => {
        const ee = re.current;
        if (re.current = ae, (0, oe.b)()) return;
        const Qe = [];
        if (Va(ee[0]) !== Va(ae[0]) && Qe.push(ne.current.animate(xa, {
            duration: 180,
            easing: "ease-out"
          })), ae[1] && !ee[1] && Qe.push(Ye.current.animate(Ea, {
            duration: 220,
            easing: "ease-out"
          })), Qe.length > 0) {
          for (const ee of ie.current) ee.cancel();
          ie.current = Qe
        }
      }), [Va(ae[0]), Va(ae[1])]), (0, Me.useLayoutEffect)((() => {
        var ee;
        const Qe = le.current,
          Me = Ke.current;
        Ke.current = {
          large: je,
          top: Qe.offsetTop,
          height: Qe.offsetHeight
        }, Me.large === je || 0 === Me.height || 0 === Qe.offsetHeight || (0, oe.b)() || (null === (ee = Ae.current) || void 0 === ee || ee.cancel(), Ae.current = Qe.animate([{
          transform: `translateY(${Me.top-Qe.offsetTop}px) scale(${Me.height/Qe.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [je, Re, Va(ae[0]), Va(ae[1])]), (0, Me.useEffect)((() => {
        const ee = le.current,
          Qe = new ResizeObserver((() => {
            Ke.current = {
              ...Ke.current,
              top: ee.offsetTop,
              height: ee.offsetHeight
            }
          }));
        return Qe.observe(ee.parentElement), () => {
          var ee;
          Qe.disconnect();
          for (const Qe of ie.current) Qe.cancel();
          null === (ee = Ae.current) || void 0 === ee || ee.cancel()
        }
      }), [le]);
      const [fe, Ne] = ae;
      return (0, ve.jsxs)("div", {
        ref: le,
        className: we()("GreenvilleNavSign", {
          Large: je
        }),
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Re && (0, ve.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Re
          }), (0, ve.jsx)(Za, {
            blade: fe,
            textRef: ne
          })]
        }), Ne && (0, ve.jsx)("div", {
          ref: Ye,
          className: "GreenvilleNavBlade",
          children: (0, ve.jsx)(Za, {
            blade: Ne
          })
        })]
      })
    }

    function Za(ee) {
      let {
        blade: Qe,
        textRef: je
      } = ee;
      return (0, ve.jsxs)("span", {
        ref: je,
        className: "GreenvilleNavBladeText",
        children: [null !== Qe.number && (0, ve.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Qe.number
        }), (0, ve.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Qe.street.shortName, " ", (0, ve.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Qe.street.suffix
          })]
        })]
      })
    }
    const Da = "4rem",
      eR = `translateY(${Da}) scale(1.4)`,
      QR = [{
        transform: eR,
        opacity: 0
      }, {
        transform: eR,
        opacity: 1,
        offset: .12
      }, {
        transform: eR,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      jR = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function lR(ee) {
      var Qe;
      let {
        controller: je,
        nav: le
      } = ee;
      (0, me.f)(Yl, null), (0, me.f)(EM, null);
      const {
        t: ae
      } = (0, Ue.F)(), Re = (0, Pe.b)(), ne = (0, Me.useRef)(null), Ye = (0, Me.useRef)(null), re = (0, Me.useRef)(null), Ke = (0, Me.useRef)(null), ie = (0, Me.useRef)(null), Ae = (0, Me.useRef)(null), we = (0, ej.m)("hiddenPlayerNames"), [Ne, pe] = (0, Me.useState)(null), {
        top: ce,
        bottom: Se,
        belowToasts: he
      } = (0, Xa.q)(Ne, Ne, !1, !0), Ge = je.getPlace(), Fe = le.getAddress(), ge = le.isInSewers(), te = Ge && function(ee, Qe, je, le, Me) {
        if (le) return {
          key: "sewers",
          name: ee("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Qe.kind) {
          case "hudTown":
            return "city" !== Qe.place ? {
              key: Qe.place,
              name: ee(`greenvilleGame:${Qe.place}`),
              eyebrow: null
            } : "tile" === je.kind ? {
              key: `place|${gl[je.district]}`,
              name: gl[je.district],
              eyebrow: null
            } : "outside" === je.kind ? {
              key: "city|outside",
              name: ee("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const je = Tl(ee, Qe.place);
            return {
              key: `place|${je}`,
              name: je,
              eyebrow: null
            }
          }
          case "hudHome": {
            const je = Qe.isOwner ? ee("greenvilleGame:placeYourHouse") : ee("greenvilleGame:homePlayersHouse", {
                player: (0, Nl.g)(Qe.ownerName, Me)
              }),
              le = `home|${Qe.ownerName}|${Qe.houseName}`;
            return null === Qe.houseName ? {
              key: le,
              name: je,
              eyebrow: null
            } : {
              key: le,
              name: Qe.houseName,
              eyebrow: je
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ee("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(ae, Ge, Fe, ge, we), Be = te ? te.key : null;
      (0, Me.useLayoutEffect)((() => {
        var ee, Qe, je, le;
        if (null === Be) return null === (je = Ke.current) || void 0 === je || je.cancel(), void(null === (le = ie.current) || void 0 === le || le.cancel());
        if (ne.current === Be) return;
        if (ne.current = Be, Re) return;
        const Me = (0, oe.b)();
        null === (ee = Ke.current) || void 0 === ee || ee.cancel(), Ke.current = Ye.current.animate(Me ? jR : QR, {
          duration: Me ? 400 : 2200
        }), null === (Qe = ie.current) || void 0 === Qe || Qe.cancel(), !Me && re.current && (ie.current = re.current.animate(function(ee) {
          const Qe = `0 calc(${Da} + ${(1.4-1)*ee}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: Qe,
            offset: .12
          }, {
            translate: Qe,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(Ye.current.offsetHeight), {
          duration: 2200
        }))
      }), [Be]), (0, Me.useLayoutEffect)((() => () => {
        var ee, Qe;
        null === (ee = Ke.current) || void 0 === ee || ee.cancel(), null === (Qe = ie.current) || void 0 === Qe || Qe.cancel(), fe.j.set(null)
      }), []);
      const ze = Ne && Se;
      if ((0, Me.useLayoutEffect)((() => {
          fe.j.set(ze)
        }), [ze]), !Ge) return null;
      let Le = "outside" === Fe.kind || ge ? null : Fe;
      return !te || "plot" !== Fe.kind && "tile" !== Fe.kind ? te && Le && (null === (Qe = Ae.current) || void 0 === Qe ? void 0 : Qe.key) === te.key && (Le = Ae.current.address) : Ae.current = {
        key: te.key,
        address: Fe
      }, (0, ve.jsxs)("div", {
        ref: pe,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === ce ? void 0 : `${ce}px`,
          "--greenville-toasts-clearance": null === he ? void 0 : `${he}px`
        },
        children: [te && (0, ve.jsx)(MR, {
          title: te,
          tagRef: Ye,
          job: ge || "hudJob" !== Ge.kind ? null : Ge,
          home: ge || "hudHome" !== Ge.kind ? null : Ge,
          sewers: ge
        }), Le && (0, ve.jsx)(ua, {
          address: Le,
          large: !te,
          rootRef: re
        })]
      })
    }

    function MR(ee) {
      let {
        title: Qe,
        tagRef: je,
        job: le,
        home: Me,
        sewers: ae
      } = ee;
      return (0, ve.jsxs)("div", {
        ref: je,
        className: we()("GreenvillePlaceTag", {
          Sewers: ae
        }),
        role: "status",
        children: [null !== Qe.eyebrow && (0, ve.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Qe.eyebrow
        }), (0, ve.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Qe.name
        }), le && (0, ve.jsx)(aR, {
          job: le
        }), Me && (0, ve.jsx)(nR, {
          home: Me
        })]
      })
    }

    function aR(ee) {
      let {
        job: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)(), {
        level: le,
        expInto: Me,
        expNeeded: ae
      } = Qe, Re = 0 === ae;
      return (0, ve.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, ve.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, ve.jsx)(Ne.c, {
            itemName: zl[Qe.job],
            amount: 0
          })
        }), (0, ve.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: je("greenvilleGame:levelShort", {
            level: le
          })
        }), (0, ve.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Re ? 100 : Math.round(Me / ae * 100),
          children: (0, ve.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Re?1:Math.min(1,Me/ae)})`
            }
          })
        }), !Re && (0, ve.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, eQ.e)(Me), "/", (0, eQ.e)(ae)]
        }), Re && (0, ve.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: je("greenvilleGame:levelMax")
        }), null !== Qe.status && (0, ve.jsx)(RR, {
          status: Qe.status
        })]
      })
    }

    function RR(ee) {
      let {
        status: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      switch (Qe.kind) {
        case "hudTier":
          return (0, ve.jsxs)("span", {
            className: we()("GreenvillePlaceChip", {
              Locked: Qe.locked
            }),
            children: [Qe.locked && (0, ve.jsx)(cQ.e, {
              name: "lock"
            }), je(`greenvilleGame:${Qe.tierKey}`)]
          });
        case "hudBay":
          return (0, ve.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [je("greenvilleGame:demolitionBayObject", {
              material: je(`greenvilleGame:${Qe.materialKey}`),
              object: je(`greenvilleGame:${Qe.objectKey}`)
            }), (0, ve.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, ve.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Qe.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, ve.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: je("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, ve.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: je("greenvilleGame:farmGoldenChance", {
              percent: Qe.goldenPercent
            })
          })
      }
    }

    function nR(ee) {
      let {
        home: Qe
      } = ee;
      const {
        t: je
      } = (0, Ue.F)();
      return Qe.pvp || Qe.parkour || !Qe.visitorsAllowed ? (0, ve.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Qe.pvp && (0, ve.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: je("greenvilleGame:houseChipPvp")
        }), Qe.parkour && (0, ve.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: je("greenvilleGame:houseChipParkour")
        }), !Qe.visitorsAllowed && (0, ve.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, ve.jsx)(cQ.e, {
            name: "lock"
          }), je("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const YR = "greenvilleTutorialView",
      rR = "target",
      oR = "home",
      KR = iQ.e + 1e4,
      iR = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function AR(ee) {
      return null === ee ? "" : "jobs" === ee.kind ? ee.kind : `${ee.owner}|${ee.lineKey}|${ee.action}`
    }
    class wR {
      constructor(ee, Qe, je, le, Me) {
        this.markers = ee, this.iK = Qe, this.send = je, this.celebrate = le, this.nav = Me, this.view = iR, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = ee => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: ee
          })
        }, this.skip = ee => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: ee
          })
        }, this.UA = ee => {
          const Qe = this.view.picker;
          null === Qe || Qe.movingIn || ee === this.getLatestHouse() || (this.tries.push(ee), this.set({
            ...this.view,
            picker: {
              ...Qe,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const ee = this.view.picker;
          null === ee || ee.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, KR), this.set({
            ...this.view,
            picker: {
              ...ee,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const ee = this.view.picker;
          null !== ee && this.set({
            ...this.view,
            picker: {
              ...ee,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ee = this.view.picker;
          null !== ee && void 0 !== ee && ee.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ee,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new wQ(((ee, Qe) => {
          je({
            tutorialAction: "try",
            tutorialHouse: ee,
            greenvilleHouseTryRequestId: Qe
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      WK(ee) {
        switch (ee[0]) {
          case "tutCard": {
            const [, Qe, je, le, Me, ae, Re, ne, Ye] = ee;
            this.setCard({
              kind: "step",
              owner: Qe,
              lineKey: je,
              byDevice: le,
              count: Me,
              goal: ae,
              action: Re,
              target: ne && {
                x: ne[0],
                y: ne[1],
                z: ne[2],
                labelKey: ne[3]
              },
              skippable: Ye
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: ee[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var Qe;
            const [, je, le, Me] = ee, ae = this.view.picker;
            null !== Me && this.tries.takeAnswer(Me), this.confirmedHouse = le, this.set({
              ...this.view,
              picker: {
                houses: je.map((ee => {
                  let [Qe, je, le] = ee;
                  return {
                    schemName: Qe,
                    icon: je,
                    titleKey: le
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (Qe = null === ae || void 0 === ae ? void 0 : ae.movingIn) && void 0 !== Qe && Qe
              }
            });
            break
          }
          case "tutPickerClosed":
            this.dropPickerPresses(), this.set({
              ...this.view,
              picker: null
            });
            break;
          case "tutCelebrate":
            this.celebrate(ee[1], ee[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: ee[1]
            })
        }
      }
      getTarget() {
        const ee = this.view.card;
        return "step" === (null === ee || void 0 === ee ? void 0 : ee.kind) ? ee.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const ee = this.nav.getHomeGate(),
          Qe = this.getTarget();
        return null === ee || Qe && Math.hypot(Qe.x - ee[0], Qe.z - ee[1]) < 12 ? null : ee
      }
      frame(ee, Qe) {
        if (this.markers.setRender(ee), !this.markers.hasMarkers()) return;
        const je = this.getTarget();
        je && this.markers.update(rR, je.x, je.y + 1, je.z, Qe);
        const le = Qe && this.getShownHome();
        le && this.markers.update(oR, le[0], 2, le[1], Qe)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(ee) {
        AR(ee) !== AR(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: ee
        });
        const Qe = this.getTarget();
        this.nav.setGoal(Qe && {
          x: Qe.x,
          z: Qe.z
        })
      }
      set(ee) {
        this.view = ee, this.iK(ee)
      }
      press(ee) {
        const Qe = JSON.stringify(ee);
        this.pressed.has(Qe) || (this.pressed.set(Qe, setTimeout((() => {
          this.pressed.delete(Qe)
        }), 3e3)), this.send(ee))
      }
      forgetPresses() {
        for (const ee of this.pressed.values()) clearTimeout(ee);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var ee;
        return null !== (ee = this.tries.getPending().at(-1)) && void 0 !== ee ? ee : this.confirmedHouse
      }
    }
    const fR = "GreenvilleHousePickerTitle";

    function NR() {}

    function PR(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(YR, null);
      const je = Qe.getView().picker;
      return (0, ve.jsx)(FQ.d, {
        show: null !== je,
        forcePointerUnlock: null !== je,
        close: NR,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== je && (0, ve.jsx)(mR, {
          picker: je,
          controller: Qe
        })
      })
    }

    function mR(ee) {
      let {
        picker: Qe,
        controller: je
      } = ee;
      const {
        t: le
      } = (0, Ue.F)();
      return (0, ve.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": fR,
        children: [(0, ve.jsx)("h2", {
          id: fR,
          className: "GreenvilleHousePickerTitle",
          children: le("greenvilleGame:tutPickerTitle")
        }), (0, ve.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Qe.houses.map((ee => {
            let {
              schemName: Me,
              icon: ae,
              titleKey: Re
            } = ee;
            const ne = Me === Qe.selected;
            return (0, ve.jsxs)("button", {
              type: "button",
              className: we()("GreenvilleHousePickerHouse", {
                Selected: ne
              }),
              "aria-pressed": ne,
              disabled: Qe.movingIn,
              "data-pad-default-focus": ne || void 0,
              onClick: () => {
                je.UA(Me)
              },
              children: [(0, ve.jsx)("img", {
                src: `/textures/games/greenville/${ae}`,
                alt: "",
                draggable: !1
              }), (0, ve.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: le(`greenvilleGame:${Re}`)
              })]
            }, Me)
          }))
        }), (0, ve.jsx)(vQ.t, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Qe.movingIn,
          onClick: je.moveIn,
          children: le("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var pR = je(42388),
      cR = je(1974),
      vR = je(2757),
      SR = je(5771);

    function hR(ee, Qe, je, le, ae) {
      const Re = ae ? null : le,
        {
          isTouchScreen: ne
        } = (0, Le.n)(["isTouchScreen"]),
        Ye = (0, Pe.b)(),
        re = (0, Me.useRef)(1 / 0),
        oe = Qe => () => {
          performance.now() >= re.current && !(0, cR.q)() && null === ee.getView().picker && Qe()
        },
        Ke = !ne && !Ye && (null !== je || null !== Re),
        ie = (0, SR.c)("hudCard", Ke ? {
          yes: je && oe(je),
          no: Re && oe(Re)
        } : null);
      return (0, Me.useLayoutEffect)((() => {
        re.current = ie ? performance.now() + vR.s : 1 / 0
      }), [ie, Qe]), ie
    }

    function GR(ee) {
      let {
        keyCode: Qe
      } = ee;
      return (0, ve.jsx)(Te.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: Qe,
        padHidesKey: !0
      })
    }
    const FR = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      gR = new fl.d;

    function tR() {
      const [ee, Qe] = (0, Me.useState)(null);
      return (0, Me.useLayoutEffect)((() => ee ? gR.claim(ee) : void 0), [ee]), (0, ve.jsx)("div", {
        ref: Qe,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function BR(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(YR, null);
      const je = (0, wl.h)(Al.j),
        le = (0, fe.l)("topCentre"),
        ae = (0, fl.h)(gR),
        Re = je ? ae : le,
        [ne] = (0, Me.useState)((() => {
          const ee = document.createElement("div");
          return ee.style.display = "contents", ee
        }));
      (0, Me.useLayoutEffect)((() => {
        if (Re) return Re.append(ne), () => {
          ne.remove()
        }
      }), [Re, ne]);
      const Ye = Qe.getView().card;
      return Re && (0, ze.createPortal)((0, ve.jsxs)(ve.Fragment, {
        children: ["step" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (0, ve.jsx)(zR, {
          card: Ye,
          controller: Qe,
          wide: !je
        }), "jobs" === (null === Ye || void 0 === Ye ? void 0 : Ye.kind) && (0, ve.jsx)(LR, {
          card: Ye,
          controller: Qe,
          wide: !je
        })]
      }), ne)
    }

    function zR(ee) {
      let {
        card: Qe,
        controller: je,
        wide: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), {
        isTouchScreen: ae
      } = (0, Le.n)(["isTouchScreen"]), Re = Me(`greenvilleGame:${Qe.lineKey}${Qe.byDevice&&ae?"Touch":""}`, {
        count: (0, eQ.e)(Qe.count),
        goal: (0, eQ.e)(Qe.goal),
        target: Qe.target && Me(Qe.target.labelKey)
      }), ne = Qe.goal > 0, Ye = Qe.skippable ? () => {
        je.skip(Qe.owner)
      } : null, re = UR(), oe = hR(je, AR(Qe), "go" === Qe.action ? je.go : null, Ye, re.compact), Ke = "go" === Qe.action && (0, ve.jsxs)(vQ.t, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: je.go,
        children: [Me("greenvilleGame:tutGo"), oe && (0, ve.jsx)(GR, {
          keyCode: "KeyY"
        })]
      });
      return (0, ve.jsx)(qR, {
        wide: le,
        fold: re,
        heading: (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Re
          }), ne && (0, ve.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, eQ.e)(Math.min(Qe.count, Qe.goal)), "/", (0, eQ.e)(Qe.goal)]
          })]
        }),
        compactAction: Ke,
        body: ne && (0, ve.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, ve.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Qe.count/Qe.goal)}%`
            }
          })
        }),
        actions: (Ke || Ye) && (0, ve.jsxs)(ve.Fragment, {
          children: [Ke, Ye && (0, ve.jsx)(TR, {
            owner: Qe.owner,
            skip: Ye,
            showKey: oe
          })]
        })
      })
    }

    function LR(ee) {
      let {
        card: Qe,
        controller: je,
        wide: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)(), ae = () => {
        je.skip("guide")
      }, Re = UR(), ne = hR(je, AR(Qe), null, ae, Re.compact);
      return (0, ve.jsx)(qR, {
        wide: le,
        fold: Re,
        jobs: !0,
        heading: (0, ve.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Me("greenvilleGame:tutJobsTitle")
        }),
        body: (0, ve.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Qe.places.map((ee => (0, ve.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, ve.jsx)(Ne.c, {
                itemName: zl[FR[ee]],
                amount: 0
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: Tl(Me, ee)
            }), (0, ve.jsx)(vQ.t, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                je.goTo(ee)
              },
              children: Me("greenvilleGame:tutGo")
            })]
          }, ee)))
        }),
        actions: (0, ve.jsx)(TR, {
          owner: "guide",
          skip: ae,
          showKey: ne
        })
      })
    }

    function TR(ee) {
      let {
        owner: Qe,
        skip: je,
        showKey: le
      } = ee;
      const {
        t: Me
      } = (0, Ue.F)();
      return (0, ve.jsxs)(vQ.m, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: je,
        children: [Me("guide" === Qe ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), le && (0, ve.jsx)(GR, {
          keyCode: "KeyX"
        })]
      })
    }

    function UR() {
      const ee = (0, pR.g)(),
        [Qe, je] = (0, Me.useState)(!1);
      return {
        phone: ee,
        expanded: Qe,
        setExpanded: je,
        compact: ee && !Qe
      }
    }

    function qR(ee) {
      let {
        wide: Qe,
        fold: {
          phone: je,
          expanded: le,
          setExpanded: Me,
          compact: ae
        },
        jobs: Re = !1,
        heading: ne,
        compactAction: Ye,
        body: re,
        actions: oe
      } = ee;
      return (0, ve.jsxs)("div", {
        className: we()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: Qe,
          Jobs: Re,
          Compact: ae
        }),
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, ve.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [je && (0, ve.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": le,
              ...(0, va.g)((() => {
                Me(!le)
              }), "pointerup"),
              children: [ne, (0, ve.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: le ? "\u25b4" : "\u25be"
              })]
            }), !je && ne, ae && Ye]
          }), !ae && re]
        }), !ae && oe && (0, ve.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: oe
        })]
      })
    }

    function JR(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(YR, null), (0, me.f)(VM, null);
      const {
        isTouchScreen: je
      } = (0, Le.n)(["isTouchScreen"]), {
        t: le
      } = (0, Ue.F)(), Me = Qe.getTarget(), ae = Qe.getShownHome();
      return null === Me && null === ae ? null : (0, ve.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== Me && (0, ve.jsx)(wM, {
          bind: Qe.markers.bindMarker(rR),
          look: "house",
          label: le(Me.labelKey),
          extra: je && (0, ve.jsx)(cQ.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, ve.jsx)(cQ.e, {
            name: "flag"
          })
        }), null !== ae && (0, ve.jsx)(wM, {
          bind: Qe.markers.bindMarker(oR),
          look: "house",
          label: le("greenvilleGame:tutMarkHome"),
          children: (0, ve.jsx)(cQ.e, {
            name: "house"
          })
        })]
      })
    }
    var WR = je(43632),
      CR = je(43635);
    class yR {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.muffle = je, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), ee.preloadSounds(["thunderRain"])
      }
      strike(ee, Qe, je) {
        const le = this.api.getCameraPosition(),
          Me = Math.hypot(le[0] - ee, le[2] - Qe);
        if (Me > 160) return;
        if ("underground" !== this.muffle()) {
          var ae;
          const ee = .55 * (1 - .6 * Me / 160) * (je ? .35 : 1);
          null === (ae = this.flashAnimation) || void 0 === ae || ae.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: ee,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const Re = setTimeout((() => {
          this.thunders.delete(Re), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - Me / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), Me / 60 * 1e3);
        this.thunders.add(Re)
      }
      dispose() {
        var ee;
        null === (ee = this.flashAnimation) || void 0 === ee || ee.cancel(), this.flash.remove();
        for (const Qe of this.thunders) clearTimeout(Qe);
        this.thunders.clear()
      }
    }
    const IR = {
        rain: {
          style: CR.d,
          rate: .6
        },
        storm: {
          style: CR.d,
          rate: 1
        },
        snow: {
          style: {
            ...CR.h,
            desktop: {
              capacity: 1200,
              perS: 110
            },
            prefill: !1,
            roofThickness: 1
          },
          rate: 1
        }
      },
      HR = "greenvilleWeatherView";
    class sR {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.name = je, this.sound = null, ee.preloadSounds([je])
      }
      set(ee, Qe) {
        0 === ee ? this.stop() : this.sound ? this.sound.setRelativeVolume(ee).setMuffle(Qe) : this.sound = this.api.playSound(this.localPlayerId, this.name, ee, 1, void 0, !0).setMuffle(Qe)
      }
      stop() {
        var ee;
        null === (ee = this.sound) || void 0 === ee || ee.stop(), this.sound = null
      }
    }
    class bR {
      constructor(ee, Qe, je) {
        this.api = ee, this.localPlayerId = Qe, this.publishWeather = je, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new yR(ee, Qe, (() => this.muffle())), this.rain = new sR(ee, Qe, "rainLoop"), this.roofPatter = new sR(ee, Qe, "rainOnRoofLoop"), ee.prepareSoundMuffle("underground")
      }
      WK(ee) {
        if ("weather" === ee[0]) this.weather = ee[1], this.publishWeather(this.weather);
        else if ("lightning" === ee[0]) {
          var Qe, je;
          this.lightning.strike(ee[1], ee[2], null !== (Qe = null === (je = this.precipitation) || void 0 === je ? void 0 : je.isRoofed()) && void 0 !== Qe && Qe)
        } else this.inCabin = ee[1]
      }
      getWeather() {
        return this.weather
      }
      frame(ee, Qe) {
        this.inSewers = Qe;
        const je = performance.now(),
          le = 0 === this.lastMs ? 0 : Math.min(je - this.lastMs, 250);
        if (this.lastMs = je, this.shown !== this.weather && 0 === this.strength) {
          var Me, ae;
          this.shown = this.weather;
          const ee = null === (Me = IR[this.shown]) || void 0 === Me ? void 0 : Me.style;
          var Re;
          if (ee && ee !== (null === (ae = this.precipitation) || void 0 === ae ? void 0 : ae.style)) null === (Re = this.precipitation) || void 0 === Re || Re.dispose(), this.precipitation = new WR.c(this.api, ee)
        }
        const ne = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = ne > this.strength ? Math.min(ne, this.strength + le / 2e4) : Math.max(ne, this.strength - le / 2e4);
        const Ye = IR[this.shown];
        Ye && this.precipitation.onAfterRender(ee, this.strength * Ye.rate);
        const re = (null === Ye || void 0 === Ye ? void 0 : Ye.style) === CR.d ? this.strength * Ye.rate : 0;
        this.rain.set(.35 * re, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * re : 0, null)
      }
      dispose() {
        var ee;
        null === (ee = this.precipitation) || void 0 === ee || ee.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const dR = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      kR = {
        clear: dR,
        rain: {
          ...dR,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...dR,
          deliveryGold: 1.5
        },
        snow: {
          ...dR,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...dR,
          smugglerPrice: .75
        }
      },
      OR = {
        rain: {
          modifier: "Rain",
          icon: "cloud-rain",
          nameKey: "greenvilleGame:weatherRain",
          perkKey: "greenvilleGame:weatherPerkRain",
          perk: "farmGold"
        },
        storm: {
          modifier: "Storm",
          icon: "cloud-bolt",
          nameKey: "greenvilleGame:weatherStorm",
          perkKey: "greenvilleGame:weatherPerkStorm",
          perk: "deliveryGold"
        },
        snow: {
          modifier: "Snow",
          icon: "cloud-snow",
          nameKey: "greenvilleGame:weatherSnow",
          perkKey: "greenvilleGame:weatherPerkSnow",
          perk: "oreGold"
        },
        fog: {
          modifier: "Fog",
          icon: "cloud-fog",
          nameKey: "greenvilleGame:weatherFog",
          perkKey: "greenvilleGame:weatherPerkFog",
          perk: "smugglerPrice"
        }
      };

    function XR(ee) {
      let {
        controller: Qe
      } = ee;
      (0, me.f)(HR, null);
      const {
        t: je
      } = (0, Ue.F)(), le = Qe ? Qe.getWeather() : "clear";
      if ("clear" === le) return null;
      const {
        modifier: Me,
        icon: ae,
        nameKey: Re,
        perkKey: ne,
        perk: Ye
      } = OR[le], re = je(ne, {
        percent: Math.round(100 * Math.abs(kR[le][Ye] - 1))
      });
      return (0, ve.jsx)(fe.e, {
        placement: "statBars",
        children: (0, ve.jsxs)("div", {
          className: we()("GreenvilleWeatherChip", Me),
          role: "img",
          "aria-label": `${je(Re)}: ${re}`,
          children: [(0, ve.jsx)(cQ.e, {
            name: ae,
            className: "GreenvilleWeatherChipIcon"
          }), (0, ve.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: re
          })]
        })
      })
    }
    const xR = function(ee, Qe, je, le) {
      let oe, {
        localPlayerId: Ae
      } = le;
      const we = new Il((ee => {
          ae.i.iK(yl, ee)
        })),
        fe = new ie((ee => {
          ae.i.iK(Ke, ee)
        }), we.holdFor),
        Ne = {
          onGain: () => {
            oe.playSound(Ae, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ee, Qe) => {
            oe.playSound(Ae, "pickUp", .3, 1 + .5 * ee / Math.max(1, Qe - 1))
          }
        },
        Pe = [],
        me = {
          open: ee => {
            for (const Qe of Pe) Qe !== ee && Qe.onMenuClosed();
            (0, Ye.H)()
          },
          close: Ye.r,
          dismiss: Ye.s
        },
        pe = new cj((ee => {
          ae.i.iK(mj, ee)
        }), me, ((ee, Qe) => {
          oe.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: ee,
            greenvilleOreSellRequestId: Qe
          })
        })),
        ce = new pQ((ee => {
          ae.i.iK(PQ, ee)
        }), me, ((ee, Qe) => {
          oe.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: ee,
            greenvilleDemolitionPickRequestId: Qe
          })
        })),
        ve = new sQ((ee => {
          ae.i.iK(IQ, ee)
        }), me, ((ee, Qe) => {
          oe.sendMessageToServer("greenvilleGaragePick", {
            garageCar: ee,
            greenvilleGaragePickRequestId: Qe
          })
        })),
        Se = new Vl((ee => {
          ae.i.iK(Xl, ee)
        })),
        he = new ol((ee => {
          ae.i.iK(Yl, ee)
        }), (ee => {
          ae.i.iK(rl, ee)
        })),
        Ge = new DM(function(ee) {
          return "profIsland" === ee ? ga : Fa
        }(je), (ee => {
          ae.i.iK(EM, ee)
        }), (ee => {
          ae.i.iK(VM, ee)
        }), (ee => {
          ae.i.iK(uM, ee)
        })),
        Fe = new cM((ee => {
          ae.i.iK(mM, ee)
        }), me, Ge);
      let ge = null,
        te = null,
        Be = null,
        ze = null;
      const Le = new ZQ((ee => {
          ae.i.iK(VQ, ee)
        }), (ee => {
          ae.i.iK(uQ, ee)
        }), me, (ee => {
          oe.sendMessageToServer("greenvilleLumberAction", ee)
        })),
        Te = new Hj((ee => {
          ae.i.iK(Cj, ee)
        }), (ee => {
          ae.i.iK(yj, ee)
        }), me, (ee => {
          oe.sendMessageToServer("greenvilleFarmAction", ee)
        })),
        Ue = new Wa((ee => {
          ae.i.iK(qa, ee)
        }), me, ((ee, Qe, je) => {
          oe.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: ee,
            smugglerSlot: Qe,
            greenvilleSmuggleRequestId: je
          })
        }), (() => {
          (0, Re.d)(oe, Ae)
        }));
      Pe.push(pe, ce, ve, Le, Te, Ue, Fe);
      let qe = null,
        Je = null,
        We = null;
      return {
        onCreate: ee => {
          oe = ee, Ge.start(ee), ge = new PM(Se), te = new rM(ee, Se), ze = je ? null : new bR(ee, Ae, (ee => {
            ae.i.iK(HR, ee)
          })), Be = new wR(new re.e(NM, "greenvilleGame:marketDistance"), (ee => {
            ae.i.iK(YR, ee)
          }), (Qe => {
            ee.sendMessageToServer("greenvilleTutorialAction", Qe)
          }), we.celebrate, Ge), qe = (0, Ye.T)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(lR, {
            controller: he,
            nav: Ge
          }), (0, Me.createElement)(Ve, {
            controller: fe
          }), (0, Me.createElement)(dl, {
            controller: we
          }), (0, Me.createElement)(iM, {
            market: Se,
            markers: ge
          }), (0, Me.createElement)(JR, {
            controller: Be
          }), (0, Me.createElement)(PR, {
            controller: Be
          }), (0, Me.createElement)(Dl, {
            controller: Se
          }), (0, Me.createElement)(BR, {
            controller: Be
          }), (0, Me.createElement)(za, {
            controller: he
          }), (0, Me.createElement)(XR, {
            controller: ze
          }), (0, Me.createElement)(Ul, {
            controller: he
          }, (0, Me.createElement)(tR), (0, Me.createElement)(Sa, {
            controller: Ge,
            onOpen: Fe.open
          }), (0, Me.createElement)(rQ, {
            sounds: Ne
          }), (0, Me.createElement)(nl, {
            controller: Te
          }), (0, Me.createElement)(QM, {
            controller: Se
          }), (0, Me.createElement)(Pj, {
            controller: Le
          })), (0, Me.createElement)(Ta, {
            controller: he
          })), {
            content: (0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(Gj, {
              controller: pe
            }), (0, Me.createElement)(yQ, {
              controller: ce
            }), (0, Me.createElement)(kQ, {
              controller: ve
            }), (0, Me.createElement)(Nj, {
              controller: Le
            }), (0, Me.createElement)(al, {
              controller: Te
            }), (0, Me.createElement)(Oa, {
              controller: Ue
            }), (0, Me.createElement)(pa, {
              controller: Fe,
              nav: Ge
            })),
            onClose: () => {
              for (const ee of Pe) ee.onMenuClosed()
            }
          }), Je = (0, Ye.Q)(Fe.open), We = (0, ne.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: Fe.open
          })
        },
        onClose: () => {
          var ee;
          qe(), Je(), We(), Ge.dispose(), we.dispose(), fe.dispose(), pe.dropPresses(), ce.dropPresses(), ve.dropPresses(), ge.waypoints.dispose(), te.dispose(), Le.dropPresses(), Te.dropPresses(), Be.dispose(), Ue.dropPresses(), null === (ee = ze) || void 0 === ee || ee.dispose()
        },
        onAfterRender: (ee, Qe) => {
          var je;
          const le = oe.getPositionView(Ae);
          ge.frame(Qe, le), te.frame(), Be.frame(Qe, le), Ge.frame(Qe, le, oe.isLocalPlayerInVehicle()), null === (je = ze) || void 0 === je || je.frame(Qe.cameraPosition, Ge.isInSewers())
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          "greenvilleBackpack" === ee ? fe.WK(Qe) : "greenvilleOreBuyer" === ee ? pe.WK(Qe) : "greenvilleLumberMill" === ee ? Le.WK(Qe) : "greenvilleDemolition" === ee ? ce.WK(Qe) : "greenvilleGarage" === ee ? ve.WK(Qe) : "greenvilleFarmBoard" === ee ? Te.WK(Qe) : "greenvilleSmuggler" === ee ? Ue.WK(Qe) : "greenvilleMarket" === ee ? Se.WK(Qe) : "greenvilleHud" === ee ? he.WK(Qe) : "greenvilleLevelUp" === ee ? we.WK(Qe) : "greenvillePlots" === ee ? Ge.WK(Qe) : "greenvilleMapMarkers" === ee ? Ge.receiveMarkers(Qe) : "greenvilleTutorial" === ee ? Be.WK(Qe) : "greenvilleWeather" === ee && ze.WK(Qe)
        }
      }
    }
  },
  43632: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    var le = je(117);
    class Me {
      constructor(ee, Qe) {
        this.api = ee, this.style = Qe, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, le.isMobile)() ? Qe.touch : Qe.desktop;
        const {
          half: je,
          low: Me,
          high: ae
        } = Qe.box;
        this.boxHalfExtents = [je, (ae - Me) / 2, je]
      }
      onAfterRender(ee) {
        let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const je = performance.now(),
          le = 0 === this.lastMs ? 0 : Math.min(je - this.lastMs, 250) / 1e3;
        this.lastMs = je;
        const {
          half: Me,
          low: ae,
          high: Re
        } = this.style.box, ne = Math.hypot(ee[0] - this.last[0], ee[1] - this.last[1], ee[2] - this.last[2]) > Me;
        if (this.last[0] = ee[0], this.last[1] = ee[1], this.last[2] = ee[2], ne && this.dispose(), (ne || je >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = je + 250, this.roofed = this.hasRoof(ee)), !this.api.particlesEnabled()) return void this.dispose();
        const Ye = this.tier.perS * Qe;
        if (this.roofed || Ye <= 0) return void(this.budget = 0);
        const re = this.at;
        let oe;
        re[0] = ee[0], re[1] = ee[1] + (ae + Re) / 2, re[2] = ee[2], this.system ? (this.budget = Math.min(this.budget + Ye * le, Ye / 4), oe = Math.floor(this.budget), this.budget -= oe) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: re,
          half: this.boxHalfExtents
        }), oe = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), oe > 0 && (this.system.moveTo(re, this.boxHalfExtents), this.system.emit(oe))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var ee;
        null === (ee = this.system) || void 0 === ee || ee.dispose(), this.system = null
      }
      hasRoof(ee) {
        let [Qe, je, le] = ee;
        const Me = Math.floor(Qe),
          ae = Math.floor(le);
        let Re = 0;
        for (let ne = Math.floor(je) + 1; ne <= Math.floor(je) + this.style.box.high; ne++)
          if (Re = this.api.isSolidToPlayerBlockId(this.api.getBlockId(Me, ne, ae)) ? Re + 1 : 0, Re >= this.style.roofThickness) return !0;
        return !1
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
  43635: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ke,
      h: () => Ye
    });
    var le = je(3600),
      Me = je(42458);

    function ae(ee, Qe, je, le) {
      let [Me, ae, Re] = ee;
      return [{
        timeFraction: 0,
        minColor: [Me, ae, Re, 0]
      }, {
        timeFraction: je,
        minColor: [Me, ae, Re, Qe]
      }, {
        timeFraction: le,
        minColor: [Me, ae, Re, Qe]
      }, {
        timeFraction: 1,
        minColor: [Me, ae, Re, 0]
      }]
    }
    const Re = [8, 12],
      ne = .3,
      Ye = {
        box: {
          half: 20,
          low: -2,
          high: 16
        },
        desktop: {
          capacity: 900,
          perS: 80
        },
        touch: {
          capacity: 360,
          perS: 34
        },
        particles: {
          texture: {
            kind: "smokePuff"
          },
          minLifeTime: Re[0] / Me.d,
          maxLifeTime: Re[1] / Me.d,
          minEmitPower: 1.1 * Me.d * .8,
          maxEmitPower: 1.1 * Me.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [ne, -1, ne],
          colorGradients: ae([245, 250, 255], .9, .12, .85),
          blendMode: le.e.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      re = [.9, 1.2],
      oe = [.04, .1],
      Ke = {
        box: {
          half: 16,
          low: -2,
          high: 14
        },
        desktop: {
          capacity: 1200,
          perS: 900
        },
        touch: {
          capacity: 480,
          perS: 360
        },
        particles: {
          texture: "square_particle",
          minLifeTime: re[0] / Me.d,
          maxLifeTime: re[1] / Me.d,
          minEmitPower: 14 * Me.d * .9,
          maxEmitPower: 14 * Me.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [oe[0], -1, oe[0]],
          dir2: [oe[1], -1, oe[1]],
          colorGradients: ae([190, 210, 235], .6, .08, .9),
          blendMode: le.e.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43612: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => ne,
      d: () => Re
    });
    var le = je(11649);
    const Me = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      ae = [150, 150, 150],
      Re = -2147483648;
    class ne {
      constructor(ee) {
        this.averages = ee, this.byId = new Map
      }
      get(ee) {
        var Qe, je, Re, ne, Ye;
        const re = this.byId.get(ee);
        if (void 0 !== re) return re;
        const oe = null !== (Qe = null === (je = le.l[ee]) || void 0 === je ? void 0 : je.name) && void 0 !== Qe ? Qe : "",
          Ke = oe.split("|")[0],
          ie = null !== (Re = this.averages[oe]) && void 0 !== Re ? Re : this.averages[Ke],
          Ae = null !== (ne = null !== (Ye = null === ie || void 0 === ie ? void 0 : ie[0]) && void 0 !== Ye ? Ye : Me[Ke]) && void 0 !== ne ? ne : 0 === (null === ie || void 0 === ie ? void 0 : ie.length) ? null : ae;
        return this.byId.set(ee, Ae), Ae
      }
      getDrawnIds() {
        const ee = new Uint8Array(65536);
        for (let Qe = 1; Qe < 65536; Qe++) void 0 !== le.l[Qe] && null !== this.get(Qe) && (ee[Qe] = 1);
        return ee
      }
      drawPixel(ee, Qe, je, le, Me, ae) {
        const ne = function(ee, Qe, je) {
            const le = ee - Qe + (ee - je);
            return Math.max(.65, Math.min(1.2, .97 + .055 * le))
          }(le, Me === Re ? le : Me, ae === Re ? le : ae),
          Ye = this.get(je);
        ee[Qe] = Ye[0] * ne, ee[Qe + 1] = Ye[1] * ne, ee[Qe + 2] = Ye[2] * ne, ee[Qe + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);