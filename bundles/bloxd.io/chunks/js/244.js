export const id = 244;
export const ids = [244];
export const modules = {
  36783: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU,
      g: () => pU,
      h: () => gU
    });
    var tU = FU(55);
    const aU = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(UU) {
        var uU;
        return null !== (uU = this.inFlight.get(UU)) && void 0 !== uU ? uU : 0
      }
      setInFlight(UU, uU) {
        this.getInFlight(UU) !== uU && (this.inFlight.set(UU, uU), this.notify())
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      getLanding(UU) {
        var uU, FU;
        return null !== (uU = null === (FU = this.landings.get(UU)) || void 0 === FU ? void 0 : FU.at(-1)) && void 0 !== uU ? uU : null
      }
      hasLanding(UU, uU) {
        var FU, tU;
        return null !== (FU = null === (tU = this.landings.get(UU)) || void 0 === tU ? void 0 : tU.includes(uU)) && void 0 !== FU && FU
      }
      addLanding(UU, uU) {
        var FU;
        const tU = null !== (FU = this.landings.get(UU)) && void 0 !== FU ? FU : [];
        return this.landings.set(UU, [...tU, uU]), this.notify(), () => {
          this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== uU))), this.notify()
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    };

    function gU(UU, uU) {
      const [FU, gU] = (0, tU.useState)((() => aU.getInFlight(UU)));
      return (0, tU.useLayoutEffect)((() => {
        const uU = () => {
          gU(aU.getInFlight(UU))
        };
        return uU(), aU.subscribe(uU)
      }), [UU]), Math.max(0, uU - FU)
    }

    function pU(UU, uU) {
      let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, tU.useLayoutEffect)((() => {
        if (FU) return aU.addLanding(UU, uU.current)
      }), [UU, uU, FU])
    }
  },
  42973: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => aU
    });
    var tU = FU(42975);
    async function aU() {
      const {
        averageColors: UU
      } = await FU.e(259).then((() => FU(36979)));
      return new tU.e(UU)
    }
  },
  42943: (UU, uU, FU) => {
    FU.d(uU, {
      c: () => NU
    });
    var tU = FU(40031),
      aU = FU(1424),
      gU = FU(1498),
      pU = FU(41820),
      nU = FU(41887);
    class NU {
      constructor(UU, uU) {
        var FU;
        this.classes = UU, this.distanceKey = uU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Rx = !1, this.eC = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.eC), null === (FU = window.visualViewport) || void 0 === FU || FU.addEventListener("resize", this.eC)
      }
      bindMarker(UU) {
        const uU = this.refs.get(UU);
        if (uU) return uU;
        const FU = uU => {
          var tU;
          null === (tU = this.markers.get(UU)) || void 0 === tU || tU.stopObserving(), this.markers.delete(UU), uU && !this.Rx ? (this.markers.set(UU, this.mount(uU)), this.refs.set(UU, FU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, FU), FU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, uU, FU, tU, aU) {
        const gU = this.markers.get(UU);
        gU && (gU.target ??= [0, 0, 0], gU.target[0] = uU, gU.target[1] = FU, gU.target[2] = tU, this.place(gU), this.Up(gU, aU && Math.hypot(uU - aU[0], FU - aU[1], tU - aU[2])))
      }
      toggleClass(UU, uU, FU) {
        var tU;
        null === (tU = this.markers.get(UU)) || void 0 === tU || tU.root.classList.toggle(uU, FU)
      }
      dispose() {
        var UU;
        this.Rx = !0, window.removeEventListener("resize", this.eC), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.eC);
        for (const uU of this.markers.values()) uU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: uU,
          viewport: FU
        } = this;
        if (!uU || !UU.target) return;
        const tU = (50 - uU.screenBandPct.y) / 100 * FU.height,
          aU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + tU
          },
          gU = uU.projectWorldPosToViewport(UU.target),
          NU = null !== gU && void 0 !== gU ? gU : uU.projectWorldPosToScreenPos(UU.target),
          dU = (0, nU.e)({
            x: NU.x,
            y: NU.y,
            text: gU
          }, aU, FU);
        (0, pU.e)(UU.root, Math.round(100 * dU.x) / 100, Math.round(100 * dU.y) / 100)
      }
      Up(UU, uU) {
        if (null === uU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const FU = Date.now();
        (null === UU.metres || (0, tU.e)(uU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(uU), UU.metresShownAt = FU, UU.distance.textContent = (0, aU.x)(gU.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const uU = {
            root: UU,
            distance: UU.querySelector(`.${this.classes.distance}`),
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
          FU = UU.querySelector(`.${this.classes.labels}`),
          tU = new ResizeObserver((() => {
            uU.halfSize = {
              width: Math.max(UU.offsetWidth, FU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, uU.labelsBelow = FU.offsetTop + FU.offsetHeight - UU.offsetHeight, this.place(uU)
          }));
        return tU.observe(UU, {
          box: "border-box"
        }), tU.observe(FU, {
          box: "border-box"
        }), uU.stopObserving = () => {
          tU.disconnect()
        }, uU
      }
    }
  },
  42956: (UU, uU, FU) => {
    FU.r(uU), FU.d(uU, {
      default: () => Pp
    });
    const tU = ["market", "demolition", "mining", "woodcutting", "farming"];
    var aU = FU(55),
      gU = FU(25),
      pU = FU(42016),
      nU = FU(3925),
      NU = FU(3919),
      dU = FU(42943),
      AU = FU(5079);
    const oU = "greenvilleBackpackView";
    class WU {
      constructor(UU, uU) {
        this.ao = UU, this.onCentredBurst = uU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      ro(UU) {
        if ("hide" === UU[0]) this.view = null;
        else if ("show" === UU[0]) {
          var uU, FU;
          const [, tU, aU, gU, pU] = UU;
          this.view = {
            bag: tU,
            capacity: aU,
            shardsPerItem: gU,
            pile: pU.flatMap((UU => {
              let [uU, FU] = UU;
              return Array(FU).fill(uU)
            })),
            total: pU.reduce(((UU, uU) => {
              let [, FU] = uU;
              return UU + FU
            }), 0),
            contents: pU,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (uU = null === (FU = this.view) || void 0 === FU ? void 0 : FU.unload) && void 0 !== uU ? uU : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${UU[0]} with no backpack shown`);
          if ("unload" === UU[0]) {
            const uU = this.view.total >= this.view.capacity && !(0, AU.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: UU[1],
                bursting: uU
              }
            }, uU && this.startBurst()
          } else {
            var tU, aU;
            const uU = UU[1],
              FU = this.view.contents.find((UU => {
                let [FU] = UU;
                return FU === uU
              })),
              gU = this.view.contents.filter((UU => {
                let [FU] = UU;
                return FU !== uU
              })),
              pU = null !== (tU = null === FU || void 0 === FU ? void 0 : FU[1]) && void 0 !== tU ? tU : 0,
              nU = null !== (aU = null === FU || void 0 === FU ? void 0 : FU[2]) && void 0 !== aU ? aU : 0;
            "shard" === UU[0] ? this.view = {
              ...this.view,
              contents: [...gU, [uU, pU, nU + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...gU, [uU, pU + 1, 0]],
              pile: [...this.view.pile, uU],
              arrival: {
                item: uU,
                token: ++this.arrivalToken,
                fromShards: nU > 0
              }
            }
          }
        }
        this.ao(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var UU;
          this.burstTimer = null;
          const uU = null === (UU = this.view) || void 0 === UU ? void 0 : UU.unload;
          uU && (this.view = {
            ...this.view,
            unload: {
              ...uU,
              bursting: !1
            }
          }, this.ao(this.view))
        }), 900)
      }
    }
    var KU = FU(1331),
      xU = FU.n(KU),
      LU = FU(39947),
      eU = FU(2539),
      bU = FU(4199),
      qU = FU(1789);
    const CU = FU.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const vU = FU.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var iU = FU(1548);
    const sU = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: CU,
          front: vU
        }
      },
      GU = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      PU = (0, aU.forwardRef)((function(UU, uU) {
        let {
          bag: FU,
          contents: tU,
          pile: aU,
          capacity: gU,
          full: pU,
          children: nU
        } = UU;
        const NU = sU[FU];
        return (0, iU.jsxs)("div", {
          ref: uU,
          className: xU()("GreenvilleBackpackBag", NU.className, {
            Full: pU
          }),
          children: [nU, (0, iU.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: NU.back,
            alt: "",
            draggable: !1
          }), "rucksack" === FU && (0, iU.jsx)(EU, {
            contents: tU,
            capacity: gU
          }), "basket" === FU && (0, iU.jsx)(yU, {
            pile: aU
          }), null !== NU.front && (0, iU.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: NU.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function hU() {
      for (const {
          back: UU,
          front: uU
        }
        of Object.values(sU))
        for (const FU of null === uU ? [UU] : [UU, uU]) {
          const UU = new Image;
          UU.src = FU, UU.decode().catch((UU => {
            console.error("[greenville] bag art failed to load", FU, UU)
          }))
        }
    }

    function EU(UU) {
      let {
        contents: uU,
        capacity: FU
      } = UU;
      const tU = [...uU].sort(((UU, uU) => {
        let [FU] = UU, [tU] = uU;
        return FU.localeCompare(tU)
      }));
      let aU = 0;
      return (0, iU.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: tU.map((UU => {
          let [uU, tU] = UU;
          const gU = Math.min(1 - aU, tU / FU),
            pU = (0, iU.jsx)(cU, {
              item: uU,
              below: aU,
              share: gU
            }, uU);
          return aU += gU, pU
        }))
      })
    }

    function yU(UU) {
      let {
        pile: uU
      } = UU;
      return (0, iU.jsx)(iU.Fragment, {
        children: uU.map(((UU, uU) => {
          const [FU, tU, aU] = GU[uU];
          return (0, iU.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${FU}%`,
              top: `${tU}%`,
              rotate: `${aU}deg`
            },
            children: (0, iU.jsx)(eU.e, {
              itemName: UU,
              amount: 0
            })
          }, uU)
        }))
      })
    }
    const cU = (0, aU.memo)((function(UU) {
      let {
        item: uU,
        below: FU,
        share: tU
      } = UU;
      return (0, iU.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${FU})`,
          height: `calc(var(--rise) * ${tU} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((UU, FU) => (0, iU.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, iU.jsx)(eU.e, {
            itemName: uU,
            amount: 0
          })
        }, FU)))
      })
    }));
    var zU = FU(76),
      JU = FU(22),
      SU = FU(2365),
      ZU = FU(1424);
    const jU = [{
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

    function QU(UU, uU) {
      const FU = UU.getBoundingClientRect(),
        tU = uU.left + uU.width / 2 - (FU.left + FU.width / 2);
      return UU.animate([{
        transform: `translate(${tU}px, ${uU.bottom-FU.bottom}px) scale(${uU.width/FU.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function rU(UU) {
      let {
        view: uU,
        bursting: FU,
        leaving: tU,
        bagRef: gU,
        cornerBag: pU,
        leftFrom: nU
      } = UU;
      const {
        t: NU
      } = (0, ZU.C)(), {
        isTouchScreen: dU
      } = (0, JU.m)(["isTouchScreen"]), oU = (0, aU.useRef)(null), WU = (0, aU.useRef)(FU).current;
      return (0, aU.useLayoutEffect)((() => {
        const UU = oU.current,
          uU = WU || (0, AU.e)() ? null : QU(UU, pU.current.getBoundingClientRect());
        return () => {
          nU.current = UU.getBoundingClientRect(), null === uU || void 0 === uU || uU.cancel()
        }
      }), [WU, pU, nU]), (0, aU.useLayoutEffect)((() => {
        if (!FU || (0, AU.e)()) return;
        const UU = gU.current.animate(jU, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          UU.cancel()
        }
      }), [FU, gU]), (0, zU.createPortal)((0, iU.jsxs)("div", {
        className: xU()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === uU.bag,
          Bursting: FU,
          Leaving: tU
        }),
        role: "status",
        children: [(0, iU.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: NU("basket" === uU.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, iU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, iU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, iU.jsx)("div", {
            ref: oU,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, iU.jsx)(PU, {
              ref: gU,
              bag: uU.bag,
              contents: uU.contents,
              pile: uU.pile,
              capacity: uU.capacity,
              full: !FU
            })
          })]
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === uU.bag && NU("greenvilleGame:basketReturnClerk"), "rucksack" === uU.bag && dU && NU("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === uU.bag && !dU && (0, iU.jsxs)(iU.Fragment, {
            children: [(0, iU.jsx)(SU.d, {
              noaAction: "SpecialAction2"
            }), NU("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var IU = FU(2400),
      kU = FU(42962);
    const BU = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let MU = 1;

    function XU(UU) {
      let {
        x: uU,
        y: FU
      } = UU;
      return {
        x: Math.min(Math.max(uU, 32), window.innerWidth - 32),
        y: Math.min(Math.max(FU, 32), window.innerHeight - 32)
      }
    }

    function RU(UU) {
      let {
        unload: uU,
        from: FU
      } = UU;
      const tU = (0, bU.b)(),
        [gU, pU] = (0, aU.useState)([]),
        [nU, NU] = (0, aU.useState)([]),
        dU = (0, aU.useRef)(null),
        oU = (0, aU.useRef)(null === uU || void 0 === uU ? void 0 : uU.token);
      (0, aU.useLayoutEffect)((() => {
        if (null !== uU && uU.token !== oU.current && (oU.current = uU.token, !tU && !(0, AU.e)())) {
          const UU = function(UU, uU) {
            const FU = Math.max(1, Math.min(4, Math.floor(14 / UU.items.length))),
              tU = [];
            for (const [gU, pU] of UU.items) {
              const UU = Math.min(pU, FU);
              for (let uU = 0; uU < UU; uU++) tU.push({
                item: gU,
                gain: uU === UU - 1 ? pU : null
              })
            }
            const aU = {
              x: uU.left + uU.width / 2,
              y: uU.top + .55 * uU.height
            };
            return tU.map(((UU, FU) => {
              let {
                item: gU,
                gain: pU
              } = UU;
              const nU = (240 * (FU + .5) / tU.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                NU = uU.height * (.6 + .35 * Math.random());
              return {
                id: MU++,
                item: gU,
                order: FU,
                from: aU,
                burstTo: XU({
                  x: aU.x + Math.cos(nU) * NU,
                  y: aU.y + Math.sin(nU) * NU
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: pU
              }
            }))
          }(uU, FU.current.getBoundingClientRect());
          pU((uU => [...uU, ...UU]))
        }
      }), [uU]), (0, aU.useEffect)((() => () => {
        var UU;
        null === (UU = dU.current) || void 0 === UU || UU.cancel()
      }), []);
      const WU = (0, aU.useCallback)(((UU, uU) => {
          var FU;
          null !== uU && void 0 !== uU && uU.slot && (null === (FU = dU.current) || void 0 === FU || FU.cancel(), dU.current = uU.element.animate(BU, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== uU && null !== UU.gain) {
            const FU = uU.element.getBoundingClientRect(),
              tU = {
                id: UU.id,
                item: UU.item,
                count: UU.gain,
                at: {
                  x: FU.left + FU.width / 2,
                  y: FU.top
                }
              };
            NU((UU => [...UU, tU]))
          }
          pU((uU => uU.filter((uU => uU.id !== UU.id))))
        }), []),
        KU = (0, aU.useCallback)((UU => {
          NU((uU => uU.filter((uU => uU.id !== UU))))
        }), []);
      return (0, zU.createPortal)((0, iU.jsxs)(iU.Fragment, {
        children: [gU.map((UU => (0, iU.jsx)(lU, {
          flight: UU,
          onLanded: WU
        }, UU.id))), nU.map((UU => (0, iU.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: UU.at.x,
            top: UU.at.y
          },
          onAnimationEnd: () => {
            KU(UU.id)
          },
          children: ["+", UU.count, (0, iU.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, iU.jsx)(eU.e, {
              itemName: UU.item,
              amount: 0
            })
          })]
        }, UU.id)))]
      }), document.body)
    }

    function fU(UU, uU, FU) {
      let {
        x: tU,
        y: aU
      } = UU;
      return `translate(${tU}px, ${aU}px) scale(${uU}) rotate(${FU}deg)`
    }

    function lU(UU) {
      let {
        flight: uU,
        onLanded: FU
      } = UU;
      const tU = (0, aU.useRef)(null);
      return (0, aU.useEffect)((() => {
        const {
          from: UU,
          burstTo: aU,
          spinDeg: gU,
          order: pU
        } = uU, nU = tU.current, NU = nU.animate([{
          transform: fU(UU, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: fU(aU, 1.3, gU),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * pU,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let dU = null;
        return NU.onfinish = () => {
          const UU = function(UU) {
            const uU = IU.gameBridge.latest("hotbar").items.findIndex((uU => (null === uU || void 0 === uU ? void 0 : uU.name) === UU)),
              FU = -1 === uU ? null : (0, kU.e)(uU);
            if (null !== FU) return {
              element: FU,
              slot: !0
            };
            const tU = document.querySelector(".HotBar");
            return null === tU ? null : {
              element: tU,
              slot: !1
            }
          }(uU.item);
          if (null === UU) return void FU(uU, null);
          const tU = UU.element.getBoundingClientRect();
          dU = nU.animate([{
            transform: fU(aU, 1.3, gU),
            easing: "ease-out"
          }, {
            transform: fU({
              x: aU.x,
              y: aU.y - 24
            }, 1.4, 1.1 * gU),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: fU({
              x: tU.left + tU.width / 2,
              y: tU.top + tU.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * pU,
            fill: "both"
          }), dU.onfinish = () => {
            FU(uU, UU)
          }
        }, () => {
          NU.onfinish = null, NU.cancel(), null !== dU && (dU.onfinish = null, dU.cancel())
        }
      }), [uU, FU]), (0, iU.jsx)("div", {
        ref: tU,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, iU.jsx)(eU.e, {
          itemName: uU.item,
          amount: 0
        })
      })
    }
    const OU = 1800,
      TU = [{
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
      HU = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let mU = 1;

    function wU(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(oU, null), (0, aU.useEffect)(hU, []);
      const FU = uU.getView();
      return null === FU ? null : (0, iU.jsx)(LU.g, {
        placement: "bottomLeft",
        children: (0, iU.jsx)(YU, {
          view: FU
        })
      })
    }

    function YU(UU) {
      let {
        view: uU
      } = UU;
      const FU = (0, bU.b)(),
        [tU, gU] = (0, aU.useState)([]),
        pU = (0, aU.useRef)(null),
        nU = (0, aU.useRef)(null),
        NU = (0, aU.useRef)(null),
        dU = (0, aU.useRef)(null),
        oU = (0, aU.useRef)([]),
        WU = (0, aU.useRef)({
          arrival: uU.arrival,
          showToken: uU.showToken
        }),
        {
          arrival: KU,
          showToken: LU,
          unload: qU
        } = uU,
        CU = null !== qU && qU.bursting;
      (0, aU.useLayoutEffect)((() => {
        var UU;
        if (LU !== WU.current.showToken) gU([]);
        else if (null !== KU && KU.token !== (null === (UU = WU.current.arrival) || void 0 === UU ? void 0 : UU.token) && !(0, AU.e)()) {
          const UU = {
            id: mU++,
            item: KU.item,
            fromShards: KU.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          gU((uU => uU.length < 6 ? [...uU, UU] : uU))
        }
        WU.current = {
          arrival: KU,
          showToken: LU
        }
      }), [KU, LU]), (0, aU.useEffect)((() => () => {
        for (const UU of oU.current) UU.cancel()
      }), []);
      const vU = (0, aU.useCallback)((() => {
          for (const UU of oU.current) UU.cancel();
          oU.current = [pU.current.animate(TU, {
            duration: 300,
            easing: "ease-out"
          }), dU.current.animate(HU, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        sU = (0, aU.useCallback)((UU => {
          gU((uU => uU.filter((uU => uU.id !== UU)))), vU()
        }), [vU]),
        GU = uU.total - tU.length,
        hU = GU >= uU.capacity,
        EU = function(UU) {
          const [uU, FU] = (0, aU.useState)(null);
          return (0, aU.useLayoutEffect)((() => {
            if (!UU) return void FU(null);
            FU("shown");
            const uU = window.setTimeout((() => {
                FU("leaving")
              }), OU),
              tU = window.setTimeout((() => {
                FU(null)
              }), 2050);
            return () => {
              window.clearTimeout(uU), window.clearTimeout(tU)
            }
          }), [UU]), uU
        }("basket" === uU.bag && hU),
        yU = !FU && ("basket" === uU.bag ? null !== EU : hU || CU);
      (0, aU.useLayoutEffect)((() => {
        const UU = NU.current;
        if (yU || null === UU) return;
        if (NU.current = null, (0, AU.e)()) return;
        const uU = QU(pU.current, UU);
        return () => {
          uU.cancel()
        }
      }), [yU]);
      const cU = uU.contents.map((UU => {
          let [FU, aU, gU] = UU;
          const pU = tU.filter((UU => UU.item === FU)),
            nU = pU.some((UU => UU.fromShards));
          return [FU, aU - pU.length, nU ? uU.shardsPerItem : gU]
        })),
        zU = cU.filter((UU => {
          let [, uU, FU] = UU;
          return uU > 0 || FU > 0
        })).reverse().slice(0, 4);
      return (0, iU.jsxs)("div", {
        className: xU()("GreenvilleBackpack", {
          Basket: "basket" === uU.bag,
          Away: yU
        }),
        children: [(0, iU.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, iU.jsx)("span", {
            ref: dU,
            className: xU()("GreenvilleBackpackTotal", {
              Full: hU
            }),
            children: GU
          }), (0, iU.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", uU.capacity]
          })]
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, iU.jsx)(PU, {
            ref: pU,
            bag: uU.bag,
            contents: cU,
            pile: uU.pile.slice(0, uU.pile.length - tU.length),
            capacity: uU.capacity,
            full: hU,
            children: tU.map((UU => (0, iU.jsx)(DU, {
              drop: UU,
              onLanded: sU
            }, UU.id)))
          }), yU && (0, iU.jsx)(rU, {
            view: uU,
            bursting: CU,
            leaving: "leaving" === EU,
            bagRef: nU,
            cornerBag: pU,
            leftFrom: NU
          }), (0, iU.jsx)(RU, {
            unload: qU,
            from: yU ? nU : pU
          }), (0, iU.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: zU.length > 0 && (0, iU.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: zU.map((UU => {
                let [FU, tU, aU] = UU;
                return (0, iU.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, iU.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, iU.jsx)(eU.e, {
                      itemName: FU,
                      amount: 0
                    })
                  }), tU > 0 && (0, iU.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", tU]
                  }), aU > 0 && (0, iU.jsx)(VU, {
                    shards: aU,
                    shardsPerItem: uU.shardsPerItem
                  })]
                }, FU)
              }))
            })
          })]
        })]
      })
    }

    function VU(UU) {
      let {
        shards: uU,
        shardsPerItem: FU
      } = UU;
      return (0, iU.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: FU
        }, ((UU, FU) => (0, iU.jsx)("span", {
          className: xU()("GreenvilleBackpackShard", {
            Filled: FU < uU
          })
        }, FU)))
      })
    }

    function DU(UU) {
      let {
        drop: uU,
        onLanded: FU
      } = UU;
      const tU = (0, aU.useRef)(null);
      return (0, aU.useLayoutEffect)((() => {
        const {
          driftEm: UU,
          spinDeg: aU
        } = uU, gU = tU.current.animate([{
          transform: `translate(${UU}em, -3.2em) rotate(${aU}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*UU}em, -2.4em) rotate(${.7*aU}deg) scale(1.1)`,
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
        return gU.onfinish = () => {
          FU(uU.id)
        }, () => {
          gU.onfinish = null, gU.cancel()
        }
      }), [uU, FU]), (0, iU.jsx)("div", {
        ref: tU,
        className: "GreenvilleBackpackFalling",
        children: (0, iU.jsx)(eU.e, {
          itemName: uU.item,
          amount: 0
        })
      })
    }
    var Uu = FU(36794),
      uu = FU(3888),
      Fu = FU(36783);
    const tu = "gold",
      au = "Gold Coin";

    function gu() {
      var UU, uU;
      return null !== (UU = null === (uU = (0, uu.i)("currencyAmounts")) || void 0 === uU ? void 0 : uU[tu].amount) && void 0 !== UU ? UU : 0
    }
    const pu = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      nu = [{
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
    let Nu = 1;

    function du(UU) {
      var uU;
      let {
        sounds: FU
      } = UU;
      const tU = null === (uU = (0, uu.i)("currencyAmounts")) || void 0 === uU ? void 0 : uU[tu];
      return !tU || tU.hidden ? null : (0, iU.jsx)(Au, {
        gold: tU.amount,
        sounds: FU
      })
    }

    function Au(UU) {
      let {
        gold: uU,
        sounds: FU
      } = UU;
      const tU = (0, bU.b)(),
        [gU, pU] = (0, aU.useState)([]),
        nU = (0, aU.useRef)(null),
        NU = (0, aU.useRef)(null),
        dU = (0, aU.useRef)(null),
        oU = (0, aU.useRef)(null),
        WU = (0, aU.useRef)(uU);
      (0, aU.useLayoutEffect)((() => {
        const UU = uU - WU.current;
        if (WU.current = uU, !(UU <= 0) && (FU.onGain(), !tU && !(0, AU.e)())) {
          const uU = function(UU) {
            const uU = Math.max(1, Math.min(8, Math.floor(UU))),
              FU = Math.floor(UU / uU),
              tU = [];
            for (let aU = 0; aU < uU; aU++) {
              const gU = -Math.PI / 2 + (1 === uU ? 0 : 2.4 * (aU / (uU - 1) - .5)) + .3 * (Math.random() - .5),
                pU = 40 + 35 * Math.random();
              tU.push({
                id: Nu++,
                burst: {
                  x: Math.cos(gU) * pU,
                  y: Math.sin(gU) * pU
                },
                gold: aU === uU - 1 ? UU - FU * (uU - 1) : FU,
                delayMs: 45 * aU,
                step: aU,
                steps: uU
              })
            }
            return tU
          }(UU);
          pU((UU => [...UU, ...uU.slice(0, Math.max(0, 24 - UU.length))]))
        }
      }), [uU]), (0, aU.useEffect)((() => () => {
        var UU;
        null === (UU = dU.current) || void 0 === UU || UU.cancel()
      }), []), (0, aU.useLayoutEffect)((() => () => {
        Fu.e.setInFlight(tu, 0)
      }), []);
      const KU = (0, aU.useCallback)(((UU, uU) => {
          oU.current = uU, FU.onCoinLanded(UU.step, UU.steps), pU((uU => uU.filter((uU => {
            let {
              id: FU
            } = uU;
            return FU !== UU.id
          }))))
        }), [FU]),
        xU = gU.length,
        LU = (0, aU.useRef)(xU);
      (0, aU.useEffect)((() => {
        var UU, uU;
        xU < LU.current && (null === (UU = dU.current) || void 0 === UU || UU.cancel(), dU.current = (null !== (uU = oU.current) && void 0 !== uU ? uU : nU.current).animate(0 === xU ? nu : pu, {
          duration: 0 === xU ? 380 : 160,
          easing: "ease-out"
        }));
        LU.current = xU
      }), [xU]);
      const qU = gU.reduce(((UU, uU) => UU + uU.gold), 0);
      return (0, aU.useLayoutEffect)((() => {
        Fu.e.setInFlight(tu, qU)
      }), [qU]), (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, iU.jsxs)("div", {
            ref: nU,
            className: "GreenvilleGoldPurseBody",
            children: [(0, iU.jsx)("span", {
              ref: NU,
              className: "GreenvilleGoldPurseIcon",
              children: (0, iU.jsx)(eU.e, {
                itemName: au,
                amount: 0
              })
            }), (0, iU.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Uu.g)(Math.max(0, uU - qU))
            })]
          })
        }), (0, zU.createPortal)(gU.map((UU => (0, iU.jsx)(ou, {
          coin: UU,
          target: NU,
          onLanded: KU
        }, UU.id))), document.body)]
      })
    }

    function ou(UU) {
      let {
        coin: uU,
        target: FU,
        onLanded: tU
      } = UU;
      const gU = (0, aU.useRef)(null),
        [pU] = (0, aU.useState)((() => Fu.e.getLanding(tu))),
        [nU, NU] = (0, aU.useState)(null !== pU);
      return (0, aU.useEffect)((() => {
        const UU = (null !== pU && void 0 !== pU ? pU : FU.current).getBoundingClientRect(),
          {
            burst: aU
          } = uU,
          nU = window.innerWidth / 2,
          dU = window.innerHeight / 2,
          AU = UU.left + UU.width / 2,
          oU = UU.top + UU.height / 2,
          WU = gU.current.animate([{
            transform: `translate(${nU}px, ${dU}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${nU+.7*aU.x}px, ${dU+.7*aU.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${nU+aU.x}px, ${dU+aU.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${nU+aU.x}px, ${dU+aU.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${AU}px, ${oU}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: uU.delayMs,
            fill: "both"
          });
        let KU = WU;
        KU.onfinish = () => {
          tU(uU, pU)
        };
        const xU = Fu.e.subscribe((() => {
          var UU;
          if (null === pU || KU !== WU || Fu.e.hasLanding(tu, pU)) return;
          const aU = FU.current.getBoundingClientRect();
          WU.commitStyles(), KU = gU.current.animate([{
            transform: `translate(${aU.left+aU.width/2}px, ${aU.top+aU.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + uU.delayMs - Number(null !== (UU = WU.currentTime) && void 0 !== UU ? UU : 0)),
            easing: "ease-in",
            fill: "both"
          }), KU.onfinish = () => {
            tU(uU, null)
          }, WU.onfinish = null, WU.cancel(), NU(!1)
        }));
        return () => {
          xU(), KU.onfinish = null, KU.cancel()
        }
      }), [uU, FU, pU, tU]), (0, iU.jsx)("div", {
        ref: gU,
        className: xU()("GreenvilleGoldCoin", {
          IntoMenu: nU
        }),
        children: (0, iU.jsx)(eU.e, {
          itemName: au,
          amount: 0
        })
      })
    }
    var Wu = FU(41801);
    class Ku {
      constructor(UU) {
        this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Wu.d;
        this.timer ??= setTimeout(this.onTimeout, UU)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class xu {
      constructor(UU, uU) {
        this.send = UU, this.onAnswersTimedOut = uU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const UU = performance.now();
          for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= Wu.d;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Ku(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((UU => {
          let {
            request: uU
          } = UU;
          return uU
        }))
      }
      zo() {
        return 0 === this.unanswered.length
      }
      push(UU) {
        const uU = this.nextId++;
        this.unanswered.push({
          request: UU,
          id: uU,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(UU, uU)
      }
      takeAnswer(UU) {
        const uU = this.unanswered.findIndex((uU => uU.id === UU));
        if (-1 === uU) return null;
        const {
          request: FU
        } = this.unanswered[uU];
        return this.unanswered.splice(0, uU + 1), this.waitForOldest(), FU
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Wu.d - performance.now()))
      }
    }
    class Lu {
      constructor(UU, uU, FU) {
        this.confirmed = UU, this.send = uU, this.onAnswersTimedOut = FU, this.sent = void 0, this.ld = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Ku(this.onAnswerTimeout)
      }
      confirm(UU) {
        this.confirmed = UU
      }
      getLastPending() {
        var UU, uU;
        return null !== (UU = this.ld) && void 0 !== UU ? UU : null === (uU = this.sent) || void 0 === uU ? void 0 : uU.hK
      }
      getLatest() {
        var UU;
        return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
      }
      zo() {
        return void 0 === this.sent
      }
      push(UU) {
        void 0 === this.sent ? this.sendPick(UU) : this.ld = UU
      }
      takeAnswer(UU, uU) {
        var FU;
        this.confirmed = uU, UU === (null === (FU = this.sent) || void 0 === FU ? void 0 : FU.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.ld = void 0, this.answerTimer.stop()
      }
      sendPick(UU) {
        this.sent = {
          hK: UU,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(UU, this.sent.id)
      }
      sendHeld() {
        const UU = this.ld;
        return this.sent = void 0, this.ld = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
      }
    }
    class eu {
      constructor(UU, uU, FU) {
        this.closed = UU, this.ao = uU, this.menu = FU, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = UU
      }
      getView() {
        return this.view
      }
      show(UU) {
        this.set(UU), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(UU) {
        this.view = UU, this.ao(UU)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const bu = "greenvilleDepotView",
      qu = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Cu extends eu {
      constructor(UU, uU, FU) {
        super(qu, UU, uU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.hK = UU => {
          const uU = this.getView();
          UU !== uU.picked && (this.picks.push(UU), this.set({
            ...uU,
            picked: UU,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Lu(0, FU, this.onAnswersTimedOut)
      }
      ro(UU) {
        if ("openDepot" === UU[0]) {
          const uU = UU[4];
          null !== uU && this.picks.takeAnswer(uU, UU[2]);
          const FU = this.getView();
          if (null !== uU && !FU.open) return;
          this.picks.confirm(UU[2]);
          const tU = this.picks.getLatest(),
            aU = !FU.open;
          this.show({
            open: !0,
            explosives: UU[1],
            picked: tU,
            selected: aU ? tU : FU.selected,
            level: UU[3],
            line: aU ? "demolitionDepotIntro" : FU.line
          })
        } else "closeDepot" !== UU[0] && "hide" !== UU[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var vu = FU(1712),
      iu = FU(1796),
      su = FU(36762),
      Gu = FU(5294),
      Pu = FU(2363),
      hu = FU(6043);

    function Eu(UU) {
      var uU;
      let {
        item: FU,
        className: tU
      } = UU;
      return (0, iU.jsx)(Pu.c, {
        className: tU,
        text: null !== (uU = (0, su.displayNameOf)((0, Gu.c)(FU))) && void 0 !== uU ? uU : FU
      })
    }

    function yu(UU) {
      let {
        item: uU
      } = UU;
      return (0, iU.jsx)(eU.e, {
        itemName: uU,
        amount: 0
      })
    }

    function cu(UU) {
      let {
        open: uU,
        onDismiss: FU,
        title: tU,
        className: aU,
        headerExtra: gU,
        tabs: pU,
        status: nU,
        children: NU
      } = UU;
      const dU = `${aU}Title`;
      return (0, iU.jsx)(hu.c, {
        show: uU,
        close: FU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, iU.jsxs)("section", {
          className: xU()("GreenvilleBoard", aU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": dU,
          children: [(0, iU.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, iU.jsx)("h2", {
              id: dU,
              className: "VisuallyHidden",
              children: tU
            }), gU, (0, iU.jsx)(iu.n, {
              onClick: FU
            })]
          }), pU, (0, iU.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: NU
          }), nU && (0, iU.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: nU.speaker
            }), nU.line]
          })]
        })
      })
    }

    function zu(UU) {
      let {
        tabs: uU,
        selected: FU,
        onSelect: tU
      } = UU;
      return (0, iU.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: uU.map((UU => {
          const uU = UU.id === FU;
          return (0, iU.jsxs)("button", {
            type: "button",
            className: xU()("GreenvilleBoardTab", {
              Selected: uU
            }),
            "aria-pressed": uU,
            "data-pad-tab": !0,
            "data-pad-selected": uU ? "true" : void 0,
            onClick: () => {
              tU(UU.id)
            },
            children: [UU.label, UU.badge]
          }, UU.id)
        }))
      })
    }

    function Ju(UU) {
      let {
        className: uU,
        roomy: FU = !1,
        children: tU
      } = UU;
      return (0, iU.jsx)("div", {
        className: xU()("GreenvilleBoardTiles", uU, {
          Roomy: FU
        }),
        style: FU ? {
          "--tile-columns": (gU = aU.Children.count(tU), gU <= 3 ? gU : Math.min(4, Math.ceil(gU / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: tU
      });
      var gU
    }

    function Su(UU) {
      let {
        icon: uU,
        name: FU,
        selected: tU,
        locked: aU = !1,
        className: gU,
        onSelect: pU,
        children: nU
      } = UU;
      return (0, iU.jsxs)("button", {
        type: "button",
        className: xU()("GreenvilleBoardTile", gU, {
          Selected: tU,
          Locked: aU
        }),
        "aria-pressed": tU,
        "data-pad-default-focus": tU || void 0,
        onClick: pU,
        children: [(0, iU.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: uU
        }), (0, iU.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: FU
        }), nU]
      })
    }

    function Zu(UU) {
      let {
        icon: uU,
        name: FU,
        badges: tU,
        children: aU
      } = UU;
      return (0, iU.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, iU.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, iU.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: uU
            })
          }), (0, iU.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, iU.jsx)("h3", {
              children: FU
            }), tU && (0, iU.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: tU
            })]
          })]
        }), aU]
      })
    }

    function ju(UU) {
      let {
        level: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, iU.jsx)(vu.c, {
          name: "lock"
        }), FU("greenvilleGame:boardLevelBadge", {
          level: uU
        })]
      })
    }

    function Qu() {
      const {
        t: UU
      } = (0, ZU.C)();
      return (0, iU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:demolitionDepotPicked")
      })
    }

    function ru(UU) {
      let {
        line: uU,
        picked: FU,
        level: tU
      } = UU;
      const aU = uU[3];
      return (0, iU.jsxs)(iU.Fragment, {
        children: [FU && (0, iU.jsx)(Qu, {}), aU > tU && (0, iU.jsx)(ju, {
          level: aU
        })]
      })
    }

    function Iu(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), aU = uU.selected, gU = uU.explosives[aU], [pU, nU, NU, dU, AU] = gU, oU = aU === uU.picked, WU = dU > uU.level;
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(yu, {
          item: pU
        }),
        name: tU(`greenvilleGame:${nU}`),
        badges: WU && (0, iU.jsx)(ju, {
          level: dU
        }),
        children: [(0, iU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tU(`greenvilleGame:${NU}`)
        }), (0, iU.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: tU("greenvilleGame:demolitionDepotMaxLive", {
            count: AU
          })
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [oU && (0, iU.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: tU("greenvilleGame:demolitionDepotPicked")
          }), !oU && (0, iU.jsx)(iu.f, {
            disabled: WU,
            onClick: () => {
              FU.hK(aU)
            },
            children: tU("greenvilleGame:demolitionDepotLoad")
          }), WU && (0, iU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tU("greenvilleGame:demolitionDepotLocked", {
              level: dU
            })
          })]
        })]
      })
    }

    function ku(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, qU.h)(bu, uU.getView()),
        {
          t: tU
        } = (0, ZU.C)();
      return 0 === FU.explosives.length ? null : (0, iU.jsxs)(cu, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, iU.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: tU("greenvilleGame:demolitionDepotLevel", {
            level: FU.level
          })
        }),
        status: {
          speaker: tU("greenvilleGame:demolitionGrubnikName"),
          line: tU(`greenvilleGame:${FU.line}`)
        },
        children: [(0, iU.jsx)(Ju, {
          roomy: !0,
          children: FU.explosives.map(((UU, aU) => {
            const [gU, pU, nU, NU, dU] = UU;
            return (0, iU.jsxs)(Su, {
              icon: (0, iU.jsx)(yu, {
                item: gU
              }),
              name: tU(`greenvilleGame:${pU}`),
              selected: aU === FU.selected,
              locked: NU > FU.level,
              className: xU()("GreenvilleDepotCrate", {
                Picked: aU === FU.picked
              }),
              onSelect: () => {
                uU.select(aU)
              },
              children: [(0, iU.jsx)(ru, {
                line: UU,
                picked: aU === FU.picked,
                level: FU.level
              }), (0, iU.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: tU("greenvilleGame:demolitionDepotMaxLive", {
                  count: dU
                })
              }), (0, iU.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: tU(`greenvilleGame:${nU}`)
              })]
            }, gU)
          }))
        }), (0, iU.jsx)(Iu, {
          view: FU,
          controller: uU
        })]
      })
    }
    const Bu = "greenvilleGarageView",
      Mu = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Xu extends eu {
      constructor(UU, uU, FU) {
        super(Mu, UU, uU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.hK = UU => {
          UU !== this.picks.getLastPending() && (this.picks.push(UU), this.set({
            ...this.getView(),
            out: UU,
            awaiting: !this.picks.zo(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            out: this.picks.getLatest(),
            awaiting: !this.picks.zo()
          })
        }, this.picks = new Lu(null, FU, this.onAnswersTimedOut)
      }
      ro(UU) {
        if ("open" === UU[0]) {
          var uU;
          const FU = UU[3];
          null !== FU && this.picks.takeAnswer(FU, UU[2]);
          const tU = this.getView();
          if (null !== FU && !tU.open) return;
          this.picks.confirm(UU[2]);
          const aU = UU[1],
            gU = this.picks.getLatest(),
            pU = !tU.open;
          this.show({
            open: !0,
            cars: aU,
            out: gU,
            awaiting: !this.picks.zo(),
            selected: pU ? null !== (uU = null !== gU && void 0 !== gU ? gU : aU[0]) && void 0 !== uU ? uU : null : tU.selected,
            line: pU ? "dealershipGarageIntro" : tU.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function Ru() {
      const {
        t: UU
      } = (0, ZU.C)();
      return (0, iU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:dealershipGarageOut")
      })
    }

    function fu(UU) {
      let {
        car: uU,
        out: FU,
        awaiting: tU,
        controller: aU
      } = UU;
      const {
        t: gU
      } = (0, ZU.C)();
      return (0, iU.jsx)(Zu, {
        icon: (0, iU.jsx)(yu, {
          item: uU
        }),
        name: (0, iU.jsx)(Eu, {
          item: uU
        }),
        children: (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [FU && (0, iU.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: gU("greenvilleGame:dealershipGarageOut")
          }), (0, iU.jsx)(iu.f, {
            disabled: FU && tU,
            onClick: () => {
              aU.hK(uU)
            },
            children: gU(FU ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function lu(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, qU.h)(Bu, uU.getView()),
        {
          t: tU
        } = (0, ZU.C)(),
        aU = 0 === FU.cars.length;
      return (0, iU.jsxs)(cu, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: tU("greenvilleGame:dealershipDelName"),
          line: tU(aU ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${FU.line}`)
        },
        children: [!aU && (0, iU.jsx)(Ju, {
          roomy: !0,
          children: FU.cars.map((UU => {
            const tU = UU === FU.out;
            return (0, iU.jsx)(Su, {
              icon: (0, iU.jsx)(yu, {
                item: UU
              }),
              name: (0, iU.jsx)(Eu, {
                item: UU
              }),
              selected: UU === FU.selected,
              className: xU()("GreenvilleGarageBay", {
                Out: tU
              }),
              onSelect: () => {
                uU.select(UU)
              },
              children: tU && (0, iU.jsx)(Ru, {})
            }, UU)
          }))
        }), null !== FU.selected && (0, iU.jsx)(fu, {
          car: FU.selected,
          out: FU.selected === FU.out,
          awaiting: FU.awaiting,
          controller: uU
        })]
      })
    }
    const Ou = {
        kind: "intro"
      },
      Tu = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Ou
      };

    function Hu(UU) {
      let [uU, FU, tU, aU, gU, pU] = UU;
      return {
        slot: uU,
        titleKey: FU,
        items: tU,
        exp: aU,
        gold: gU,
        Ud: pU,
        ready: tU.every((UU => {
          let [, uU, FU] = UU;
          return FU >= uU
        }))
      }
    }

    function mu(UU, uU) {
      return "sell" === uU.action ? function(UU, uU) {
        const FU = UU.sellLines.map((UU => {
          const [FU, , tU] = UU;
          return null !== uU && uU !== FU ? UU : [FU, 0, tU]
        }));
        return {
          ...UU,
          sellLines: FU
        }
      }(UU, uU.item) : "accept" === uU.action ? function(UU, uU) {
        var FU;
        const tU = UU.orders[uU];
        return {
          ...UU,
          tracked: null !== (FU = UU.tracked) && void 0 !== FU ? FU : uU,
          orders: UU.orders.map((UU => UU === tU ? {
            ...UU,
            Ud: !0
          } : UU)),
          sellLines: UU.sellLines.map((UU => {
            const [uU, FU, aU] = UU, gU = tU.items.find((UU => {
              let [FU] = UU;
              return FU === uU
            }));
            return void 0 === gU ? UU : [uU, Math.max(0, FU - gU[1]), aU]
          }))
        }
      }(UU, uU.slot) : "track" === uU.action ? {
        ...UU,
        tracked: uU.slot
      } : {
        ...UU,
        delivering: [...UU.delivering, uU.slot]
      }
    }
    const wu = "greenvilleLumberMillView",
      Yu = "greenvilleLumberTrackerView";
    class Vu extends eu {
      constructor(UU, uU, FU, tU) {
        super(Tu, UU, FU), this.publishTracker = uU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Ou, this.selectTab = UU => {
          this.tab = UU, this.set({
            ...this.getView(),
            tab: UU
          })
        }, this.selectOrder = UU => {
          this.selectedSlot = UU, this.set({
            ...this.getView(),
            selectedSlot: UU
          })
        }, this.selectWood = UU => {
          this.selectedWood = UU, this.set({
            ...this.getView(),
            selectedWood: UU
          })
        }, this.accept = UU => {
          this.findOrder(UU).Ud || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          this.getView().tracked !== UU && this.findOrder(UU).Ud && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const uU = this.findOrder(UU);
          uU.Ud && uU.ready && !this.getView().delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = UU => {
          this.getView().sellLines.some((uU => {
            let [FU, tU] = uU;
            return tU > 0 && (null === UU || UU === FU)
          })) && this.queue({
            action: "sell",
            item: UU
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new xu(((UU, uU) => {
          tU(function(UU, uU) {
            return "sell" === UU.action ? {
              lumberAction: "sell",
              lumberSellItem: UU.item,
              greenvilleLumberRequestId: uU
            } : {
              lumberAction: UU.action,
              lumberSlot: UU.slot,
              greenvilleLumberRequestId: uU
            }
          }(UU, uU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ro(UU) {
        if ("open" === UU[0]) {
          const FU = UU[5],
            tU = null === FU ? null : this.commands.takeAnswer(FU),
            aU = !this.getView().open;
          if (null !== FU && aU) return;
          if (aU) this.onReopened(UU);
          else if (null !== tU) {
            var uU;
            this.line = null !== (uU = function(UU, uU, FU) {
              if ("deliver" === UU.action) {
                const [, tU] = uU[1][UU.slot];
                return FU[1][UU.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: tU
                }
              }
              if ("sell" !== UU.action) return null;
              let tU = 0;
              return uU[3].forEach(((uU, aU) => {
                let [gU, pU] = uU;
                null !== UU.item && UU.item !== gU || (tU += Math.max(0, pU - FU[3][aU][1]))
              })), tU > 0 ? {
                kind: "bought",
                count: tU
              } : null
            }(tU, this.board, UU)) && void 0 !== uU ? uU : this.line
          }
          this.board = UU, this.show(this.getBoardView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : Hu(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(UU) {
        return this.getView().orders.find((uU => uU.slot === UU))
      }
      onReopened(UU) {
        let [, uU, , FU] = UU;
        const tU = uU.map(Hu).find((UU => UU.Ud && UU.ready)),
          aU = FU.findIndex((UU => {
            let [, uU] = UU;
            return uU > 0
          }));
        void 0 === tU && -1 !== aU || (this.tab = "orders"), void 0 !== tU && (this.selectedSlot = tU.slot), -1 === aU || this.selectedWood < FU.length && FU[this.selectedWood][1] > 0 || (this.selectedWood = aU), this.line = Ou
      }
      getBoardView() {
        const [, UU, uU, FU, tU] = this.board;
        let aU = {
          open: !0,
          orders: UU.map(Hu),
          tracked: uU,
          sellLines: FU,
          level: tU,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const gU of this.commands.getPending()) aU = mu(aU, gU);
        return aU
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var Du = FU(1679),
      UF = FU(2453);

    function uF(UU) {
      let {
        amount: uU,
        item: FU = au,
        ld: tU,
        inTile: aU = !1,
        iconRef: gU
      } = UU;
      return (0, iU.jsx)(Du.e, {
        delayShow: 200,
        hoverOnly: aU,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, iU.jsx)(FF, {
          item: FU,
          amount: uU,
          ld: tU
        }),
        children: (0, iU.jsxs)("span", {
          className: xU()("GreenvilleBoardChip", {
            Short: void 0 !== tU && tU < uU
          }),
          children: [(0, iU.jsx)("span", {
            ref: gU,
            className: "GreenvilleBoardChipIcon",
            children: (0, iU.jsx)(yu, {
              item: FU
            })
          }), uU.toLocaleString()]
        })
      })
    }

    function FF(UU) {
      let {
        item: uU,
        amount: FU,
        ld: tU
      } = UU;
      const {
        t: aU
      } = (0, ZU.C)(), gU = (0, UF.g)("itemInfo", (UU => UU[uU]));
      return (0, iU.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, iU.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, iU.jsx)(yu, {
              item: uU
            })
          }), (0, iU.jsx)(Eu, {
            item: uU,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === gU || void 0 === gU ? void 0 : gU.description) && (0, iU.jsx)(Pu.c, {
          text: gU.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== tU && (0, iU.jsxs)("div", {
          className: xU()("GreenvilleChipTooltipHeld", {
            Short: tU < FU
          }),
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: aU("greenvilleGame:boardYouHave")
          }), (0, iU.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: tU.toLocaleString()
            }), ` / ${FU.toLocaleString()}`]
          }), (0, iU.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, iU.jsx)("span", {
              style: {
                width: (FU > 0 ? 100 * Math.min(1, tU / FU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function tF(UU) {
      let {
        children: uU
      } = UU;
      const FU = (0, aU.useRef)(null);
      (0, Fu.g)(tu, FU);
      const tU = (0, Fu.h)(tu, gu());
      return (0, iU.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [uU, (0, iU.jsx)(uF, {
          amount: tU,
          iconRef: FU
        })]
      })
    }

    function aF(UU, uU, FU) {
      const tU = (0, aU.useRef)({
          slot: UU,
          Ud: uU
        }),
        gU = (0, aU.useRef)(-1 / 0);
      return (0, aU.useLayoutEffect)((() => {
        tU.current.slot === UU && tU.current.Ud && !uU && (gU.current = performance.now()), tU.current = {
          slot: UU,
          Ud: uU
        }
      }), [UU, uU]), () => {
        performance.now() - gU.current >= 500 && FU(UU)
      }
    }
    const gF = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function pF(UU, uU) {
      return UU.Ud ? UU.ready ? "Ready" : UU.slot === uU ? "Tracking" : "Accepted" : "New"
    }

    function nF(UU) {
      let {
        state: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsx)("span", {
        className: xU()("GreenvilleBoardBadge GreenvilleLumberState", uU, {
          Muted: "Accepted" === uU
        }),
        children: FU(`greenvilleGame:${gF[uU]}`)
      })
    }

    function NF(UU) {
      let {
        order: uU
      } = UU;
      return (0, iU.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: uU.items.map((UU => {
          let [uU, FU, tU] = UU;
          const aU = tU >= FU;
          return (0, iU.jsxs)("span", {
            className: xU()("GreenvilleLumberNeed", {
              Met: aU
            }),
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, iU.jsx)(yu, {
                item: uU
              })
            }), (0, iU.jsx)(Eu, {
              item: uU,
              className: "GreenvilleLumberNeedName"
            }), (0, iU.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(tU, FU).toLocaleString(), "/", FU.toLocaleString()]
            }), (0, iU.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: aU && "\u2713"
            })]
          }, uU)
        }))
      })
    }

    function dF(UU) {
      let {
        order: uU,
        inTile: FU = !1
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, iU.jsx)(uF, {
          amount: uU.gold,
          inTile: FU
        }), (0, iU.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: tU("greenvilleGame:boardExpGain", {
            exp: uU.exp
          })
        })]
      })
    }

    function AF(UU) {
      let {
        view: uU,
        order: FU,
        controller: tU
      } = UU;
      const {
        t: aU
      } = (0, ZU.C)(), {
        slot: gU,
        items: pU,
        Ud: nU,
        ready: NU
      } = FU, dU = aF(gU, nU, tU.accept), AU = pU.reduce(((UU, uU) => {
        let [, FU, tU] = uU;
        return UU + Math.max(0, FU - tU)
      }), 0);
      return (0, iU.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!nU && (0, iU.jsx)(iu.f, {
          onClick: dU,
          children: aU("greenvilleGame:lumberBoardAccept")
        }), nU && (0, iU.jsx)(iu.r, {
          disabled: !NU,
          loading: uU.delivering.includes(gU),
          onClick: () => {
            tU.deliver(gU)
          },
          children: aU("greenvilleGame:lumberBoardDeliver")
        }), nU && !NU && (0, iU.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: aU("greenvilleGame:lumberBoardDeliverMissing", {
            count: AU
          })
        }), nU && gU !== uU.tracked && (0, iU.jsx)(iu.bb, {
          onClick: () => {
            tU.track(gU)
          },
          children: aU("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function oF(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), aU = uU.orders[uU.selectedSlot], gU = pF(aU, uU.tracked), pU = aU.Ud && aU.slot === uU.tracked;
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(yu, {
          item: aU.items[0][0]
        }),
        name: tU(`greenvilleGame:${aU.titleKey}`),
        badges: (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)(nF, {
            state: gU
          }), pU && "Ready" === gU && (0, iU.jsx)(nF, {
            state: "Tracking"
          })]
        }),
        children: [(0, iU.jsx)(NF, {
          order: aU
        }), (0, iU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:lumberBoardReward")
            }), (0, iU.jsx)("dd", {
              children: (0, iU.jsx)(dF, {
                order: aU
              })
            })]
          })
        }), (0, iU.jsx)(AF, {
          view: uU,
          order: aU,
          controller: FU
        })]
      })
    }

    function WF(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(Ju, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: uU.orders.map((UU => {
            const aU = pF(UU, uU.tracked);
            return (0, iU.jsxs)(Su, {
              icon: (0, iU.jsx)(yu, {
                item: UU.items[0][0]
              }),
              name: tU(`greenvilleGame:${UU.titleKey}`),
              selected: UU.slot === uU.selectedSlot,
              className: xU()("GreenvilleLumberTicket", aU),
              onSelect: () => {
                FU.selectOrder(UU.slot)
              },
              children: [(0, iU.jsx)(nF, {
                state: aU
              }), (0, iU.jsx)(NF, {
                order: UU
              }), (0, iU.jsx)(dF, {
                order: UU,
                inTile: !0
              })]
            }, UU.slot)
          }))
        }), (0, iU.jsx)(oF, {
          view: uU,
          controller: FU
        })]
      })
    }

    function KF(UU) {
      let {
        item: uU
      } = UU;
      return (0, iU.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, iU.jsx)(yu, {
          item: uU
        })
      })
    }

    function xF(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), [aU, gU, pU] = uU.sellLines[uU.selectedWood], nU = function(UU, uU) {
        let FU = 0,
          tU = 0;
        for (const aU of UU.orders)
          if (aU.Ud)
            for (const [UU, gU, pU] of aU.items) UU === uU && (FU += gU, tU = pU);
        return Math.min(FU, tU)
      }(uU, aU), NU = uU.sellLines.some((UU => {
        let [, uU] = UU;
        return uU > 0
      }));
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(KF, {
          item: aU
        }),
        name: (0, iU.jsx)(Eu, {
          item: aU
        }),
        badges: gU > 0 && (0, iU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tU("greenvilleGame:lumberBoardSellHeld", {
            count: gU
          })
        }),
        children: [(0, iU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:boardYouHave")
            }), (0, iU.jsx)("dd", {
              children: (nU + gU).toLocaleString()
            })]
          }), (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:lumberBoardSellKept")
            }), (0, iU.jsx)("dd", {
              children: nU.toLocaleString()
            })]
          }), (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:lumberBoardSellSpare")
            }), (0, iU.jsx)("dd", {
              className: xU()("GreenvilleLumberSpare", {
                None: 0 === gU
              }),
              children: gU.toLocaleString()
            })]
          }), (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:lumberBoardSellEach")
            }), (0, iU.jsx)("dd", {
              children: (0, iU.jsx)(uF, {
                amount: pU
              })
            })]
          })]
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, iU.jsxs)(iu.r, {
            disabled: 0 === gU,
            onClick: () => {
              FU.sell(aU)
            },
            children: [gU > 0 && tU("greenvilleGame:lumberBoardSell", {
              count: gU
            }), 0 === gU && tU(nU > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, iU.jsx)(iu.f, {
            disabled: !NU,
            onClick: () => {
              FU.sell(null)
            },
            children: tU("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function LF(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(Ju, {
          className: "GreenvilleLumberWoodPile",
          children: uU.sellLines.map(((UU, aU) => {
            let [gU, pU, nU] = UU;
            return (0, iU.jsxs)(Su, {
              icon: (0, iU.jsx)(KF, {
                item: gU
              }),
              name: (0, iU.jsx)(Eu, {
                item: gU
              }),
              selected: aU === uU.selectedWood,
              className: xU()("GreenvilleLumberWood", {
                Spare: pU > 0
              }),
              onSelect: () => {
                FU.selectWood(aU)
              },
              children: [pU > 0 && (0, iU.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: tU("greenvilleGame:lumberBoardSellHeld", {
                  count: pU
                })
              }), (0, iU.jsx)(uF, {
                amount: nU,
                inTile: !0
              })]
            }, gU)
          }))
        }), (0, iU.jsx)(xF, {
          view: uU,
          controller: FU
        })]
      })
    }

    function eF(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, qU.h)(wu, uU.getView()),
        {
          t: tU
        } = (0, ZU.C)(),
        aU = function(UU) {
          const {
            t: uU
          } = (0, ZU.C)();
          return "delivered" === UU.kind ? uU("greenvilleGame:lumberTimbertoothThanks", {
            order: uU(`greenvilleGame:${UU.titleKey}`)
          }) : "bought" === UU.kind ? uU("greenvilleGame:lumberTimbertoothBought", {
            count: UU.count
          }) : uU("greenvilleGame:lumberBoardIntro")
        }(FU.line);
      if (0 === FU.orders.length) return null;
      const gU = FU.orders.filter((UU => UU.Ud && UU.ready)).length,
        pU = FU.sellLines.reduce(((UU, uU) => {
          let [, FU] = uU;
          return UU + FU
        }), 0);
      return (0, iU.jsxs)(cu, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, iU.jsx)(tF, {
          children: (0, iU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tU("greenvilleGame:lumberBoardLevel", {
              level: FU.level
            })
          })
        }),
        tabs: (0, iU.jsx)(zu, {
          tabs: [{
            id: "orders",
            label: tU("greenvilleGame:lumberBoardOrders"),
            badge: gU > 0 && (0, iU.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: tU("greenvilleGame:lumberBoardReadyCount", {
                count: gU
              })
            })
          }, {
            id: "sell",
            label: tU("greenvilleGame:lumberBoardSellHeading"),
            badge: pU > 0 && (0, iU.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: tU("greenvilleGame:lumberBoardSellHeld", {
                count: pU
              })
            })
          }],
          selected: FU.tab,
          onSelect: uU.selectTab
        }),
        status: {
          speaker: tU("greenvilleGame:lumberTimbertoothName"),
          line: aU
        },
        children: ["orders" === FU.tab && (0, iU.jsx)(WF, {
          view: FU,
          controller: uU
        }), "sell" === FU.tab && (0, iU.jsx)(LF, {
          view: FU,
          controller: uU
        })]
      })
    }

    function bF(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(Yu, null);
      const {
        t: FU
      } = (0, ZU.C)(), tU = uU.getTracker();
      return null === tU ? null : (0, iU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, iU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FU(`greenvilleGame:${tU.titleKey}`)
        }), (0, iU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tU.items.map((UU => {
            let [uU, FU, tU] = UU;
            return (0, iU.jsxs)("li", {
              className: xU()("GreenvilleTrackerRow", {
                Done: tU >= FU
              }),
              children: [(0, iU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, iU.jsx)(eU.e, {
                  itemName: uU,
                  amount: 0
                })
              }), (0, iU.jsx)(Eu, {
                item: uU,
                className: "GreenvilleTrackerLabel"
              }), (0, iU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(tU, FU), "/", FU]
              })]
            }, uU)
          }))
        }), tU.ready && (0, iU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FU("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const qF = "greenvilleOreBuyerView",
      CF = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class vF extends eu {
      constructor(UU, uU, FU) {
        super(CF, UU, uU), this.sales = void 0, this.serverLines = [], this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.sell = UU => {
          this.getView().lines.some((uU => {
            let [FU, , , tU] = uU;
            return tU > 0 && (null === UU || UU === FU)
          })) && (this.sales.push(UU), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            lines: this.getLines()
          })
        }, this.sales = new xu(FU, this.onAnswersTimedOut)
      }
      ro(UU) {
        if ("close" !== UU[0]) {
          const [, uU, FU] = UU, tU = "open" === UU[0] ? UU[3] : null;
          null !== tU && this.sales.takeAnswer(tU);
          const aU = this.getView();
          if ((null !== tU || "refresh" === UU[0]) && !aU.open) return;
          this.serverLines = uU;
          const gU = uU.findIndex((UU => UU[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: aU.open ? aU.selected : Math.max(0, gU),
            level: FU
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const UU = this.sales.getPending();
        return this.serverLines.map((uU => {
          const [FU, tU, aU, , gU] = uU;
          return UU.some((UU => null === UU || UU === FU)) ? [FU, tU, aU, 0, gU] : uU
        }))
      }
    }

    function iF(UU) {
      let {
        line: uU,
        level: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), [, , aU, gU, pU] = uU;
      return (0, iU.jsxs)(iU.Fragment, {
        children: [gU > 0 && (0, iU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: tU("greenvilleGame:oreBuyerHeld", {
            count: gU
          })
        }), aU > FU && (0, iU.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, iU.jsx)(vu.c, {
            name: "lock"
          }), tU("greenvilleGame:boardLevelBadge", {
            level: aU
          })]
        }), aU <= FU && pU && (0, iU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: tU("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function sF(UU) {
      let {
        line: uU
      } = UU;
      return (0, iU.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, iU.jsx)(yu, {
          item: uU[0]
        })
      })
    }

    function GF(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), aU = uU.lines[uU.selected], [gU, pU, nU, NU, dU] = aU, AU = nU > uU.level, oU = uU.lines.some((UU => UU[3] > 0));
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(sF, {
          line: aU
        }),
        name: (0, iU.jsx)(Eu, {
          item: gU
        }),
        badges: (0, iU.jsx)(iF, {
          line: aU,
          level: uU.level
        }),
        children: [(0, iU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:boardYouHave")
            }), (0, iU.jsx)("dd", {
              className: xU()("GreenvilleOreHeld", {
                None: 0 === NU
              }),
              children: NU.toLocaleString()
            })]
          }), (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:oreBuyerPriceEach")
            }), (0, iU.jsx)("dd", {
              children: (0, iU.jsx)(uF, {
                amount: pU
              })
            })]
          })]
        }), dU && (0, iU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tU("greenvilleGame:oreBuyerLegendary")
        }), AU && (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: tU("greenvilleGame:oreBuyerLocked", {
              level: nU
            })
          }), (0, iU.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: tU("greenvilleGame:oreBuyerTip")
          })]
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, iU.jsxs)(iu.r, {
            disabled: 0 === NU,
            onClick: () => {
              FU.sell(gU)
            },
            children: [NU > 0 && tU("greenvilleGame:oreBuyerSell", {
              count: NU
            }), 0 === NU && tU("greenvilleGame:oreBuyerSellNone")]
          }), (0, iU.jsx)(iu.f, {
            disabled: !oU,
            onClick: () => {
              FU.sell(null)
            },
            children: tU("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function PF(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, qU.h)(qF, uU.getView()),
        {
          t: tU
        } = (0, ZU.C)();
      return 0 === FU.lines.length ? null : (0, iU.jsxs)(cu, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, iU.jsx)(tF, {
          children: (0, iU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tU("greenvilleGame:oreBuyerLevel", {
              level: FU.level
            })
          })
        }),
        status: {
          speaker: tU("greenvilleGame:oreBuyerName"),
          line: tU("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, iU.jsx)(Ju, {
          roomy: !0,
          children: FU.lines.map(((UU, tU) => {
            const [aU, gU, pU, nU, NU] = UU;
            return (0, iU.jsxs)(Su, {
              icon: (0, iU.jsx)(sF, {
                line: UU
              }),
              name: (0, iU.jsx)(Eu, {
                item: aU
              }),
              selected: tU === FU.selected,
              locked: pU > FU.level && 0 === nU,
              className: xU()("GreenvilleOreTile", {
                Legendary: NU
              }),
              onSelect: () => {
                uU.select(tU)
              },
              children: [(0, iU.jsx)(iF, {
                line: UU,
                level: FU.level
              }), (0, iU.jsx)(uF, {
                amount: gU,
                inTile: !0
              })]
            }, aU)
          }))
        }), (0, iU.jsx)(GF, {
          view: FU,
          controller: uU
        })]
      })
    }
    const hF = {
      kind: "greet"
    };

    function EF(UU) {
      return UU.every((UU => {
        let [, , uU, FU] = UU;
        return FU >= uU
      }))
    }

    function yF(UU) {
      let [uU, FU, tU, aU, gU, pU] = UU;
      return {
        slot: uU,
        nameKey: FU,
        needs: tU,
        exp: aU,
        gold: gU,
        Ud: pU,
        ready: EF(tU)
      }
    }

    function cF(UU, uU) {
      let [, , FU, tU] = UU;
      return uU ? FU : FU - tU
    }

    function zF(UU, uU) {
      let [FU, tU] = UU;
      return FU === uU.item && null !== tU === uU.golden
    }

    function JF(UU, uU) {
      return (uU.golden ? UU.goldenLines : UU.sellLines).find((UU => zF(UU, uU)))
    }

    function SF(UU, uU) {
      return "sell" === uU.action ? QF(function(UU, uU, FU) {
        const tU = UU => {
          if (null !== uU && !zF(UU, uU)) return UU;
          const [tU, aU, gU, pU, nU] = UU;
          return [tU, aU, gU - cF(UU, FU), FU ? 0 : pU, nU]
        };
        return {
          ...UU,
          sellLines: UU.sellLines.map(tU),
          goldenLines: ZF(UU.goldenLines.map(tU))
        }
      }(UU, uU.kind, uU.all)) : "accept" === uU.action ? function(UU, uU) {
        var FU;
        const {
          needs: tU
        } = UU.orders[uU], aU = UU => {
          const [uU, FU, aU, gU, pU] = UU, nU = jF(tU, UU);
          return nU ? [uU, FU, aU, Math.min(aU, gU + nU[2]), pU] : UU
        };
        return {
          ...UU,
          tracked: null !== (FU = UU.tracked) && void 0 !== FU ? FU : uU,
          orders: UU.orders.map((UU => UU.slot === uU ? {
            ...UU,
            Ud: !0
          } : UU)),
          sellLines: UU.sellLines.map(aU),
          goldenLines: UU.goldenLines.map(aU)
        }
      }(UU, uU.slot) : "track" === uU.action ? {
        ...UU,
        tracked: uU.slot
      } : QF(function(UU, uU) {
        const {
          needs: FU
        } = UU.orders[uU], tU = UU => {
          const [uU, tU, aU, gU, pU] = UU, nU = jF(FU, UU);
          return nU ? [uU, tU, aU - nU[2], gU - nU[2], pU] : UU
        };
        return {
          ...UU,
          sellLines: UU.sellLines.map(tU),
          goldenLines: ZF(UU.goldenLines.map(tU)),
          delivering: [...UU.delivering, uU]
        }
      }(UU, uU.slot))
    }

    function ZF(UU) {
      return UU.filter((UU => {
        let [, , uU] = UU;
        return uU > 0
      }))
    }

    function jF(UU, uU) {
      let [FU, tU] = uU;
      return UU.find((UU => {
        let [uU, aU] = UU;
        return uU === FU && aU === tU
      }))
    }

    function QF(UU) {
      const uU = (uU, FU) => {
          const tU = (null === FU ? UU.sellLines : UU.goldenLines).find((UU => {
            let [FU] = UU;
            return FU === uU
          }));
          return tU ? tU[2] : 0
        },
        FU = UU.orders.map((FU => {
          if (UU.delivering.includes(FU.slot)) return FU;
          const tU = FU.needs.map((UU => {
            let [FU, tU, aU] = UU;
            return [FU, tU, aU, uU(FU, tU)]
          }));
          return {
            ...FU,
            needs: tU,
            ready: EF(tU)
          }
        }));
      return {
        ...UU,
        orders: FU
      }
    }

    function rF(UU) {
      let [, , , uU, FU] = UU;
      return [...uU, ...FU].reduce(((UU, uU) => {
        let [, , FU] = uU;
        return UU + FU
      }), 0)
    }
    const IF = "greenvilleFarmBoardView",
      kF = "greenvilleFarmTrackerView",
      BF = {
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
        line: hF
      };
    class MF extends eu {
      constructor(UU, uU, FU, tU) {
        super(BF, UU, FU), this.publishTracker = uU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = hF, this.selectTab = UU => {
          this.tab = UU, this.set(this.getBoardView())
        }, this.selectOrder = UU => {
          this.selectedOrder = UU, this.set(this.getBoardView())
        }, this.selectProduce = UU => {
          this.selectedProduce = UU, this.set(this.getBoardView())
        }, this.accept = UU => {
          this.getView().orders[UU].Ud || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          const uU = this.getView();
          uU.tracked !== UU && uU.orders[UU].Ud && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const uU = this.getView(),
            FU = uU.orders[UU];
          FU.Ud && FU.ready && !uU.delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = (UU, uU) => {
          this.queueSale({
            item: UU,
            golden: uU
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new xu(((UU, uU) => {
          tU(function(UU, uU) {
            return "sell" !== UU.action ? {
              farmAction: UU.action,
              farmSlot: UU.slot,
              greenvilleFarmRequestId: uU
            } : UU.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: uU
            } : null === UU.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: uU
            } : {
              farmAction: UU.kind.golden ? "sellGolden" : "sell",
              farmSellItem: UU.kind.item,
              greenvilleFarmRequestId: uU
            }
          }(UU, uU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ro(UU) {
        if ("open" === UU[0]) {
          const FU = UU[7],
            tU = null === FU ? null : this.commands.takeAnswer(FU),
            aU = !this.getView().open;
          if (null !== FU && aU) return;
          const gU = this.board;
          if (this.board = UU, aU) this.onReopened();
          else if (null !== tU) {
            var uU;
            this.line = null !== (uU = function(UU, uU, FU) {
              const tU = FU[6] - uU[6];
              if (tU <= 0) return null;
              if ("deliver" === UU.action) return {
                kind: "delivered",
                nameKey: uU[1][UU.slot][1],
                gold: tU
              };
              const aU = rF(uU) - rF(FU);
              return "sell" === UU.action && aU > 0 ? {
                kind: "sold",
                count: aU,
                gold: tU
              } : null
            }(tU, gU, UU)) && void 0 !== uU ? uU : this.line
          }
          this.show(this.settleView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : yF(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = hF;
        const UU = this.toView(this.board).orders.find((UU => UU.Ud && UU.ready));
        UU && (this.tab = "orders", this.selectedOrder = UU.slot)
      }
      queueSale(UU, uU) {
        const {
          sellLines: FU,
          goldenLines: tU
        } = this.getView();
        [...FU, ...tU].some((FU => cF(FU, uU) > 0 && (null === UU || zF(FU, UU)))) && this.queue({
          action: "sell",
          kind: UU,
          all: uU
        })
      }
      toView(UU) {
        let [, uU, FU, tU, aU, gU] = UU;
        return {
          open: !0,
          orders: uU.map(yF),
          tracked: FU,
          sellLines: tU,
          goldenLines: aU,
          level: gU,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let UU = this.toView(this.board);
        for (const uU of this.commands.getPending()) UU = SF(UU, uU);
        return {
          ...UU,
          selectedProduce: this.pickProduce(UU)
        }
      }
      settleView() {
        const UU = this.getBoardView();
        return this.commands.zo() && (this.selectedProduce = UU.selectedProduce), UU
      }
      pickProduce(UU) {
        var uU, FU;
        const tU = this.selectedProduce;
        if (tU && JF(UU, tU)) return tU;
        if (tU) return {
          item: tU.item,
          golden: !1
        };
        const [aU, gU] = null !== (uU = null !== (FU = UU.goldenLines[0]) && void 0 !== FU ? FU : UU.sellLines.find((UU => {
          let [, , uU] = UU;
          return uU > 0
        }))) && void 0 !== uU ? uU : UU.sellLines[0];
        return {
          item: aU,
          golden: null !== gU
        }
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var XF = FU(1816);

    function RF() {
      const UU = (0, aU.useRef)(null);
      return (0, XF.d)(UU), (0, iU.jsx)("span", {
        ref: UU,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function fF(UU) {
      let {
        item: uU,
        golden: FU
      } = UU;
      return (0, iU.jsx)("span", {
        className: xU()("GreenvilleFarmProduce", {
          Golden: FU
        }),
        children: (0, iU.jsx)(yu, {
          item: uU
        })
      })
    }

    function lF(UU) {
      let {
        item: uU,
        goldenNameKey: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return null !== FU ? (0, iU.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: tU(FU)
      }) : (0, iU.jsx)(Eu, {
        item: uU
      })
    }
    const OF = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function TF(UU, uU) {
      return UU.Ud ? UU.ready ? "Ready" : uU ? "Tracking" : "Accepted" : "New"
    }

    function HF(UU) {
      return UU.needs.some((UU => {
        let [, uU] = UU;
        return null !== uU
      }))
    }

    function mF(UU) {
      let {
        order: uU
      } = UU;
      const [FU, tU] = uU.needs[0];
      return (0, iU.jsx)(fF, {
        item: FU,
        golden: null !== tU
      })
    }

    function wF(UU) {
      let {
        state: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsx)("span", {
        className: xU()("GreenvilleBoardBadge GreenvilleFarmState", uU),
        children: FU(OF[uU])
      })
    }

    function YF(UU) {
      let {
        needs: uU
      } = UU;
      return (0, iU.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: uU.map((UU => {
          let [uU, FU, tU, aU] = UU;
          const gU = aU >= tU;
          return (0, iU.jsxs)("span", {
            className: xU()("GreenvilleFarmNeed", {
              Met: gU,
              Golden: null !== FU
            }),
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, iU.jsx)(fF, {
                item: uU,
                golden: null !== FU
              })
            }), (0, iU.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, iU.jsx)(lF, {
                item: uU,
                goldenNameKey: FU
              })
            }), (0, iU.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [gU && "\u2713 ", Math.min(aU, tU), "/", tU]
            })]
          }, `${uU}|${FU}`)
        }))
      })
    }

    function VF(UU) {
      let {
        order: uU,
        inTile: FU = !1
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, iU.jsx)(uF, {
          amount: uU.gold,
          inTile: FU
        }), (0, iU.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: tU("greenvilleGame:boardExpGain", {
            exp: uU.exp
          })
        })]
      })
    }

    function DF(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), aU = uU.orders[uU.selectedOrder], {
        slot: gU,
        nameKey: pU,
        needs: nU,
        Ud: NU,
        ready: dU
      } = aU, AU = gU === uU.tracked, oU = aF(gU, NU, FU.accept), WU = nU.reduce(((UU, uU) => {
        let [, , FU, tU] = uU;
        return UU + Math.max(0, FU - tU)
      }), 0);
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(mF, {
          order: aU
        }),
        name: tU(pU),
        badges: (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)(wF, {
            state: TF(aU, AU)
          }), HF(aU) && (0, iU.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: tU("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, iU.jsx)(YF, {
          needs: nU
        }), (0, iU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:farmBoardReward")
            }), (0, iU.jsx)("dd", {
              children: (0, iU.jsx)(VF, {
                order: aU
              })
            })]
          })
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!NU && (0, iU.jsx)(iu.f, {
            onClick: oU,
            children: tU("greenvilleGame:farmOrderAccept")
          }), NU && AU && (0, iU.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, iU.jsx)(vu.c, {
              name: "crosshairs"
            }), tU("greenvilleGame:farmOrderTracking")]
          }), NU && !AU && (0, iU.jsx)(iu.bb, {
            onClick: () => {
              FU.track(gU)
            },
            children: tU("greenvilleGame:farmOrderTrack")
          }), NU && (0, iU.jsx)(iu.r, {
            disabled: !dU,
            loading: uU.delivering.includes(gU),
            onClick: () => {
              FU.deliver(gU)
            },
            children: tU("greenvilleGame:farmOrderDeliver")
          }), NU && !dU && (0, iU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tU("greenvilleGame:farmBoardMissing", {
              count: WU
            })
          })]
        })]
      })
    }

    function Ut(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(Ju, {
          roomy: !0,
          children: uU.orders.map((UU => (0, iU.jsxs)(Su, {
            icon: (0, iU.jsx)(mF, {
              order: UU
            }),
            name: tU(UU.nameKey),
            selected: UU.slot === uU.selectedOrder,
            className: xU()("GreenvilleFarmBasket", {
              WantsGolden: HF(UU)
            }),
            onSelect: () => {
              FU.selectOrder(UU.slot)
            },
            children: [(0, iU.jsx)(wF, {
              state: TF(UU, UU.slot === uU.tracked)
            }), (0, iU.jsx)(YF, {
              needs: UU.needs
            }), (0, iU.jsx)(VF, {
              order: UU,
              inTile: !0
            })]
          }, UU.slot)))
        }), (0, iU.jsx)(DF, {
          view: uU,
          controller: FU
        })]
      })
    }

    function ut(UU) {
      let {
        line: uU,
        selected: FU,
        onSelect: tU
      } = UU;
      const [aU, gU, pU, , nU] = uU, NU = null !== gU;
      return (0, iU.jsxs)(Su, {
        icon: (0, iU.jsx)(fF, {
          item: aU,
          golden: NU
        }),
        name: (0, iU.jsx)(lF, {
          item: aU,
          goldenNameKey: gU
        }),
        selected: FU,
        className: xU()("GreenvilleFarmCrate", {
          Golden: NU,
          Empty: 0 === pU
        }),
        onSelect: tU,
        children: [NU && (0, iU.jsx)(RF, {}), pU > 0 && (0, iU.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", pU]
        }), (0, iU.jsx)(uF, {
          amount: nU,
          inTile: !0
        })]
      })
    }

    function Ft(UU) {
      let {
        view: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), aU = [...uU.sellLines, ...uU.goldenLines], gU = aU.some((UU => cF(UU, !1) > 0)), pU = aU.some((UU => cF(UU, !0) > 0));
      return (0, iU.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, iU.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: tU("greenvilleGame:farmBoardPrices")
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, iU.jsx)(iu.f, {
            disabled: !gU,
            onClick: FU.sellSpare,
            children: tU("greenvilleGame:farmStallSellSurplus")
          }), (0, iU.jsx)(iu.W, {
            disabled: !pU,
            onClick: FU.sellAll,
            children: tU("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function tt(UU) {
      let {
        line: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), [aU, gU, pU, nU, NU] = uU, dU = null !== gU, AU = cF(uU, !1);
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(fF, {
          item: aU,
          golden: dU
        }),
        name: (0, iU.jsx)(lF, {
          item: aU,
          goldenNameKey: gU
        }),
        badges: dU && (0, iU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: tU("greenvilleGame:farmBoardGolden")
        }),
        children: [dU && (0, iU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: tU("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, iU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:boardYouHave")
            }), (0, iU.jsx)("dd", {
              children: pU
            })]
          }), nU > 0 && (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:farmBoardKept")
            }), (0, iU.jsx)("dd", {
              children: nU
            })]
          }), (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:farmBoardSpare")
            }), (0, iU.jsx)("dd", {
              children: AU
            })]
          }), (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: tU("greenvilleGame:farmBoardPriceEach")
            }), (0, iU.jsx)("dd", {
              children: (0, iU.jsx)(uF, {
                amount: NU
              })
            })]
          })]
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [AU > 0 && (0, iU.jsx)(iu.r, {
            onClick: () => {
              FU.sell(aU, dU)
            },
            children: tU("greenvilleGame:farmBoardSell", {
              count: AU
            })
          }), 0 === pU && (0, iU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tU("greenvilleGame:farmStallNothing")
          }), pU > 0 && 0 === AU && (0, iU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: tU("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function gt(UU) {
      let {
        view: uU,
        produce: FU,
        controller: tU
      } = UU;
      const {
        t: aU
      } = (0, ZU.C)(), gU = UU => {
        const [uU, aU] = UU;
        return (0, iU.jsx)(ut, {
          line: UU,
          selected: zF(UU, FU),
          onSelect: () => {
            tU.selectProduce({
              item: uU,
              golden: null !== aU
            })
          }
        }, `${uU}|${null!==aU}`)
      };
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsxs)(Ju, {
          children: [(0, iU.jsx)(Ft, {
            view: uU,
            controller: tU
          }), uU.goldenLines.length > 0 && (0, iU.jsxs)(iU.Fragment, {
            children: [(0, iU.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: aU("greenvilleGame:farmBoardGoldenCrops")
            }), uU.goldenLines.map(gU), (0, iU.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), uU.sellLines.map(gU)]
        }), (0, iU.jsx)(tt, {
          line: JF(uU, FU),
          controller: tU
        })]
      })
    }

    function pt(UU) {
      let {
        controller: uU
      } = UU;
      const FU = (0, qU.h)(IF, uU.getView()),
        {
          t: tU
        } = (0, ZU.C)(),
        aU = function(UU) {
          const {
            t: uU
          } = (0, ZU.C)();
          return "delivered" === UU.kind ? uU("greenvilleGame:tillieDelivered", {
            order: uU(UU.nameKey),
            gold: UU.gold
          }) : "sold" === UU.kind ? uU("greenvilleGame:tillieSold", {
            count: UU.count,
            gold: UU.gold
          }) : uU("greenvilleGame:tillieGreet")
        }(FU.line),
        gU = FU.selectedProduce;
      if (null === gU) return null;
      const pU = function(UU) {
        return UU.orders.filter((UU => UU.Ud && UU.ready)).length
      }(FU);
      return (0, iU.jsxs)(cu, {
        open: FU.open,
        onDismiss: uU.dismiss,
        title: tU("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, iU.jsx)(tF, {
          children: (0, iU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: tU("greenvilleGame:farmBoardLevel", {
              level: FU.level
            })
          })
        }),
        tabs: (0, iU.jsx)(zu, {
          tabs: [{
            id: "orders",
            label: tU("greenvilleGame:farmBoardOrdersTab"),
            badge: pU > 0 && (0, iU.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: tU("greenvilleGame:farmBoardReadyCount", {
                count: pU
              })
            })
          }, {
            id: "stall",
            label: tU("greenvilleGame:farmBoardStallTab")
          }],
          selected: FU.tab,
          onSelect: uU.selectTab
        }),
        status: {
          speaker: tU("greenvilleGame:farmTillieName"),
          line: aU
        },
        children: ["orders" === FU.tab && (0, iU.jsx)(Ut, {
          view: FU,
          controller: uU
        }), "stall" === FU.tab && (0, iU.jsx)(gt, {
          view: FU,
          produce: gU,
          controller: uU
        })]
      })
    }
    var nt = FU(41809);

    function Nt(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(kF, null);
      const {
        t: FU
      } = (0, ZU.C)(), tU = uU.getTracker();
      return null === tU ? null : (0, iU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, iU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FU(tU.nameKey)
        }), (0, iU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: tU.needs.map((UU => {
            let [uU, tU, aU, gU] = UU;
            return (0, iU.jsxs)("li", {
              className: xU()("GreenvilleTrackerRow", {
                Done: gU >= aU,
                Golden: null !== tU
              }),
              children: [(0, iU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, iU.jsx)(eU.e, {
                  itemName: uU,
                  amount: 0
                })
              }), (0, iU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === tU ? (0, nt.g)(FU, uU) : FU(tU)
              }), (0, iU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(gU, aU), "/", aU]
              })]
            }, `${uU}|${tU}`)
          }))
        }), tU.ready && (0, iU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FU("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const dt = "greenvillePlaceView",
      At = "greenvilleMoodView";
    class ot {
      constructor(UU, uU) {
        this.publishPlace = UU, this.publishMood = uU, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      ro(UU) {
        const uU = performance.now();
        switch (UU[0]) {
          case "hudMood": {
            const [, FU, tU, aU, gU, pU, nU] = UU;
            return this.mood = {
              energy: FU,
              earningsPercent: tU,
              breakEvenEnergy: aU,
              restedEndsAt: gU > 0 ? uU + gU : 0,
              adBoosted: pU,
              luckPercent: nU
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [uU, FU, tU] = UU;
            this.place = {
              kind: uU,
              place: FU,
              levels: tU
            };
            break
          }
          case "hudJob": {
            const [uU, FU, tU, aU, gU, pU, nU, NU, dU] = UU;
            this.place = {
              kind: uU,
              place: FU,
              job: tU,
              level: aU,
              expInto: gU,
              expNeeded: pU,
              status: null === nU ? null : Wt(nU),
              next: null === NU ? null : {
                item: NU[0],
                nameKey: NU[1],
                level: NU[2]
              },
              stats: dU.map((UU => {
                let [uU, FU, tU, aU] = UU;
                return {
                  stat: uU,
                  value: FU,
                  max: tU,
                  boosted: aU
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [FU, tU, aU, gU, pU, nU, NU, dU, AU] = UU;
            this.place = {
              kind: FU,
              houseName: tU,
              ownerName: aU,
              isOwner: gU,
              visitorsAllowed: pU,
              pvp: nU,
              parkour: NU,
              runStartedAt: dU < 0 ? null : this.getRunStart(uU - dU),
              bestTimes: AU.map((UU => {
                let [uU, FU] = UU;
                return {
                  playerName: uU,
                  seconds: FU
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [uU, FU, tU] = UU;
            this.place = {
              kind: uU,
              eliminations: FU,
              wins: tU
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(UU) {
        var uU;
        const FU = "hudHome" === (null === (uU = this.place) || void 0 === uU ? void 0 : uU.kind) ? this.place.runStartedAt : null;
        return null !== FU && Math.abs(FU - UU) < 500 ? FU : UU
      }
    }

    function Wt(UU) {
      switch (UU[0]) {
        case "hudTier":
          return {
            kind: UU[0], tierKey: UU[1], locked: UU[2]
          };
        case "hudBay":
          return {
            kind: UU[0], materialKey: UU[1], objectKey: UU[2], percent: UU[3]
          };
        case "hudBayEmpty":
          return {
            kind: UU[0]
          };
        case "hudFarmTier":
          return {
            kind: UU[0], goldenPercent: UU[1]
          }
      }
    }
    var Kt = FU(5406),
      xt = FU(1512),
      Lt = FU(221);
    const et = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"g":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      bt = Lt.e.Eo,
      qt = 1e3 * bt,
      Ct = bt,
      vt = Ct + 2 * bt,
      it = 4 * vt + Ct;

    function st(UU, uU, FU) {
      return uU >= UU.x0 && uU <= UU.x1 && FU >= UU.z0 && FU <= UU.z1
    }
    const Gt = et.g,
      Pt = Object.fromEntries(Object.entries(et.d).map((UU => {
        let [uU, {
          name: FU
        }] = UU;
        return [uU, FU]
      })));

    function ht(UU, uU) {
      return [qt + Ct + UU * vt, qt + Ct + uU * vt]
    }

    function Et() {
      const UU = [];
      Gt.forEach(((uU, FU) => {
        uU.forEach(((uU, tU) => {
          if ("residential" !== uU.kind) return;
          const [aU, gU] = ht(tU, FU);
          for (const [FU, pU, nU] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) UU.push({
            chunk: [aU / bt + FU, 0, gU / bt + pU],
            facing: nU,
            neighbourhood: uU.name
          })
        }))
      }));
      const uU = qt + it / 2,
        FU = UU => {
          let {
            chunk: FU
          } = UU;
          return Math.hypot(FU[0] * bt + bt / 2 - uU, FU[2] * bt + bt / 2 - uU)
        };
      return UU.sort(((UU, uU) => FU(UU) - FU(uU)))
    }
    const yt = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      ct = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function zt(UU, uU) {
      switch (uU) {
        case "quarry":
          return Pt.quarry;
        case "demolitionYard":
          return Pt.industry;
        case "marketStreet":
          return Pt.market;
        case "farm":
          return Pt.farm;
        case "lumberMill":
          return Pt.lumberMill;
        case "supermarket":
          return UU("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return UU(`greenvilleGame:${uU}`)
      }
    }

    function Jt(UU) {
      let {
        controller: uU,
        children: FU
      } = UU;
      (0, qU.h)(dt, null);
      const [tU, gU] = (0, aU.useState)(null);
      (0, Kt.k)(tU, ".RightElements");
      const pU = uU.getPlace();
      return (0, iU.jsx)(LU.g, {
        placement: "topRight",
        children: (0, iU.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, iU.jsxs)("div", {
            ref: gU,
            className: "GreenvilleHudColumnStack",
            children: [FU, "hudTown" === (null === pU || void 0 === pU ? void 0 : pU.kind) && (0, iU.jsx)(Zt, {
              levels: pU.levels
            }), "hudJob" === (null === pU || void 0 === pU ? void 0 : pU.kind) && (0, iU.jsx)(jt, {
              job: pU
            }), "hudHome" === (null === pU || void 0 === pU ? void 0 : pU.kind) && pU.bestTimes.length > 0 && (0, iU.jsx)(Qt, {
              home: pU
            }), "hudSpleef" === (null === pU || void 0 === pU ? void 0 : pU.kind) && (0, iU.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, iU.jsx)(St, {
                rows: [
                  ["greenvilleGame:spleefEliminations", pU.eliminations],
                  ["greenvilleGame:spleefWins", pU.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function St(UU) {
      let {
        rows: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: uU.map((UU => {
          let [uU, tU] = UU;
          return (0, iU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FU(uU)
            }), (0, iU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Uu.g)(tU)
            })]
          }, uU)
        }))
      })
    }

    function Zt(UU) {
      let {
        levels: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, iU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FU("greenvilleGame:jobs")
        }), (0, iU.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: tU.map(((UU, tU) => {
            const aU = uU[tU];
            return (0, iU.jsxs)("li", {
              className: xU()("GreenvilleJobsStripJob", {
                Max: aU >= 50
              }),
              "aria-label": FU("greenvilleGame:jobLevel", {
                job: FU(`greenvilleGame:${UU}`),
                level: aU
              }),
              children: [(0, iU.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, iU.jsx)(eU.e, {
                  itemName: yt[UU],
                  amount: 0
                })
              }), (0, iU.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: FU("greenvilleGame:levelShort", {
                  level: aU
                })
              })]
            }, UU)
          }))
        })]
      })
    }

    function jt(UU) {
      let {
        job: {
          stats: uU,
          next: FU
        }
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: [uU.length > 0 && (0, iU.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, iU.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: uU.map((UU => {
              let {
                stat: uU,
                value: FU,
                max: aU,
                boosted: gU
              } = UU;
              return (0, iU.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, iU.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: tU(ct[uU])
                }), (0, iU.jsxs)("span", {
                  className: xU()("GreenvilleTrackerValue", {
                    Boosted: gU
                  }),
                  children: [(0, Uu.g)(FU), null !== aU && `/${(0,Uu.g)(aU)}`]
                })]
              }, uU)
            }))
          })
        }), null !== FU && (0, iU.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: tU("greenvilleGame:nextUnlock")
          }), (0, iU.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, iU.jsx)(eU.e, {
                itemName: FU.item,
                amount: 0
              })
            }), (0, iU.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, iU.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: tU(FU.nameKey)
              }), (0, iU.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: tU("greenvilleGame:unlockAtLevel", {
                  level: FU.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Qt(UU) {
      let {
        home: uU
      } = UU;
      const {
        t: FU,
        selectedLanguage: tU
      } = (0, ZU.C)(), aU = (0, UF.h)("hiddenPlayerNames");
      return (0, iU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, iU.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, iU.jsx)(vu.c, {
            name: "trophy"
          }), FU("greenvilleGame:parkourBestTimes")]
        }), (0, iU.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: uU.bestTimes.slice(0, 3).map(((UU, uU) => {
            let {
              playerName: gU,
              seconds: pU
            } = UU;
            return (0, iU.jsxs)("li", {
              className: xU()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === uU
              }),
              children: [(0, iU.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: uU + 1
              }), (0, iU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, xt.g)(gU, aU)
              }), (0, iU.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: FU("greenvilleGame:parkourTime", {
                  seconds: pU.toLocaleString(tU.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${uU}|${gU}`)
          }))
        })]
      })
    }
    const rt = "greenvilleLevelUpsView";
    class It {
      constructor(UU) {
        this.publishReveals = UU, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = UU => {
          var uU, FU;
          this.dispose(), this.heldAfterToken = null !== (uU = null === (FU = this.reveals[0]) || void 0 === FU ? void 0 : FU.token) && void 0 !== uU ? uU : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), UU)
        }, this.celebrate = (UU, uU) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: UU,
            gold: uU,
            token: ++this.token
          }])
        }, this.revealed = UU => {
          this.setReveals(this.reveals.filter((uU => uU.token !== UU)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((UU => UU.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      ro(UU) {
        const [uU, FU, tU] = UU;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: uU,
          level: FU,
          unlocks: tU.map((UU => {
            let [uU, FU, tU] = UU;
            return {
              item: uU,
              nameKey: FU,
              level: tU
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(UU) {
        this.reveals = UU, this.publishReveals(this.getReveals())
      }
    }
    const kt = [{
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
      Bt = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Mt = Array.from({
        length: 16
      }, ((UU, uU) => ({
        "--angle": 360 * uU / 16 + uU % 3 * 7 + "deg",
        "--distance": 5 + uU % 4 * 1.2 + "rem",
        "--delay": uU % 5 * 30 + "ms"
      })));

    function Xt(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(rt, null);
      const FU = uU.getReveals();
      return 0 === FU.length ? null : (0, zU.createPortal)((0, iU.jsx)(Rt, {
        reveal: FU[0],
        onDone: uU.revealed
      }, FU[0].token), document.body)
    }

    function Rt(UU) {
      let {
        reveal: uU,
        onDone: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), gU = (0, aU.useRef)(null), pU = "levelUp" === uU.kind ? uU.unlocks : [], nU = 0 === pU.length ? 2600 : 4200;
      return (0, aU.useLayoutEffect)((() => {
        const UU = document.querySelector(".GreenvilleTopBar");
        UU && gU.current.style.setProperty("--top-bar-bottom", `${UU.getBoundingClientRect().bottom}px`)
      }), []), (0, aU.useEffect)((() => {
        const UU = gU.current.animate(kt, {
          duration: nU,
          fill: "both"
        });
        return UU.onfinish = () => {
          FU(uU.token)
        }, () => {
          UU.onfinish = null, UU.cancel()
        }
      }), [uU, nU, FU]), (0, iU.jsxs)("div", {
        ref: gU,
        className: xU()("GreenvilleLevelUpReveal", {
          Plain: 0 === pU.length
        }),
        style: {
          "--reveal-ms": `${nU}ms`,
          "--unlock-count": pU.length
        },
        role: "status",
        children: [pU.length > 0 && (0, iU.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, iU.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, iU.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, iU.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, iU.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Mt.map(((UU, uU) => (0, iU.jsx)("span", {
                style: UU
              }, uU)))
            }), (0, iU.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: pU.map((UU => (0, iU.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, iU.jsx)(eU.e, {
                  itemName: UU.item,
                  amount: 0
                })
              }, `${UU.level}|${UU.nameKey}`)))
            })]
          })
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === uU.kind && (0, iU.jsx)(ft, {
            levelUp: uU
          }), "celebration" === uU.kind && (0, iU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: tU(Bt[uU.celebration], {
              gold: (0, Uu.g)(uU.gold)
            })
          })]
        })]
      })
    }

    function ft(UU) {
      let {
        levelUp: {
          job: uU,
          level: FU,
          unlocks: tU
        }
      } = UU;
      const {
        t: aU
      } = (0, ZU.C)(), gU = aU(`greenvilleGame:${uU}`);
      return (0, iU.jsxs)(iU.Fragment, {
        children: [tU.length > 0 && (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aU("greenvilleGame:levelUpUnlockHeading", {
              job: gU,
              level: 1 === tU.length ? tU[0].level : FU
            })
          }), (0, iU.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: tU.map((UU => (0, iU.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: aU(UU.nameKey)
            }, `${UU.level}|${UU.nameKey}`)))
          })]
        }), 0 === tU.length && (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: aU("greenvilleGame:levelUpHeading")
          }), (0, iU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: aU("greenvilleGame:jobLevel", {
              job: gU,
              level: FU
            })
          })]
        })]
      })
    }
    const lt = "greenvilleMarketView";

    function Ot(UU) {
      return UU.map((UU => {
        let [uU, FU, tU, aU, gU, pU] = UU;
        return {
          key: `${uU}|${FU}|${tU}|${aU}|${gU}`,
          icon: uU,
          target: [FU, tU, aU],
          item: gU,
          label: pU
        }
      }))
    }

    function Tt(UU, uU) {
      return uU > 0 ? UU + uU : 0
    }
    class Ht {
      constructor(UU) {
        this.ao = UU, this.view = null
      }
      getView() {
        return this.view
      }
      ro(UU) {
        const uU = performance.now();
        switch (UU[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [FU, tU, aU, gU, pU, nU] = UU;
            this.view = {
              job: {
                kind: FU,
                goods: tU,
                shelves: gU,
                speedyEndsAt: Tt(uU, pU),
                onTimeEndsAt: Tt(uU, nU)
              },
              waypoints: Ot(aU)
            };
            break
          }
          case "marketStock": {
            const [FU, tU, aU, gU, pU] = UU;
            this.view = {
              job: {
                kind: FU,
                goods: tU,
                shelves: [],
                speedyEndsAt: Tt(uU, gU),
                onTimeEndsAt: Tt(uU, pU)
              },
              waypoints: Ot(aU)
            };
            break
          }
          case "marketDeliver": {
            const [FU, tU, aU, gU, pU, nU] = UU;
            this.view = {
              job: {
                kind: FU,
                parcelsLeft: tU,
                delivered: aU,
                gold: gU,
                endsAt: uU + nU
              },
              waypoints: Ot(pU)
            };
            break
          }
        }
        this.ao(this.view)
      }
    }
    var mt = FU(39982);
    const wt = [{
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

    function Yt(UU) {
      var uU;
      let {
        controller: FU
      } = UU;
      (0, qU.h)(lt, null);
      const tU = null === (uU = FU.getView()) || void 0 === uU ? void 0 : uU.job;
      return "marketDeliver" !== (null === tU || void 0 === tU ? void 0 : tU.kind) ? null : (0, iU.jsx)(Vt, {
        endsAt: tU.endsAt,
        delivered: tU.delivered
      })
    }

    function Vt(UU) {
      let {
        endsAt: uU,
        delivered: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), gU = (0, mt.j)(uU), pU = (0, aU.useRef)(null), nU = (0, aU.useRef)(null), NU = (0, aU.useRef)({
        endsAt: uU,
        delivered: FU
      }), [dU, oU] = (0, aU.useState)(null);
      return (0, aU.useLayoutEffect)((() => {
        const UU = FU > NU.current.delivered ? Math.round((uU - NU.current.endsAt) / 1e3) : 0;
        var tU;
        (NU.current = {
          endsAt: uU,
          delivered: FU
        }, UU <= 0) || (oU((uU => {
          var FU;
          return {
            seconds: UU,
            token: (null !== (FU = null === uU || void 0 === uU ? void 0 : uU.token) && void 0 !== FU ? FU : 0) + 1
          }
        })), (0, AU.e)() || (null === (tU = nU.current) || void 0 === tU || tU.cancel(), nU.current = pU.current.animate(wt, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [uU, FU]), (0, aU.useEffect)((() => () => {
        var UU;
        null === (UU = nU.current) || void 0 === UU || UU.cancel()
      }), []), (0, iU.jsxs)("div", {
        className: xU()("GreenvilleMarketCountdown", {
          Urgent: gU < 10
        }),
        role: "timer",
        children: [(0, iU.jsx)("div", {
          ref: pU,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, mt.d)(gU)
        }), null !== dU && (0, iU.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            oU(null)
          },
          children: tU("greenvilleGame:marketCountdownAdded", {
            seconds: dU.seconds
          })
        }, dU.token)]
      })
    }

    function Dt(UU) {
      var uU;
      let {
        controller: FU
      } = UU;
      (0, qU.h)(lt, null);
      const tU = null === (uU = FU.getView()) || void 0 === uU ? void 0 : uU.job;
      return tU ? (0, iU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === tU.kind && (0, iU.jsx)(Fa, {
          shift: tU
        }), "marketDeliver" !== tU.kind && (0, iU.jsx)(Ua, {
          task: tU
        })]
      }) : null
    }

    function Ua(UU) {
      let {
        task: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)(), tU = "marketPick" === uU.kind && uU.goods.every((UU => {
        let [, uU] = UU;
        return 0 === uU
      }));
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FU("marketPick" === uU.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, iU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: uU.goods.map((UU => {
            let [uU, tU, aU] = UU;
            return (0, iU.jsxs)("li", {
              className: xU()("GreenvilleTrackerRow", {
                Done: 0 === tU
              }),
              children: [(0, iU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, iU.jsx)(eU.e, {
                  itemName: uU,
                  amount: 0
                })
              }), (0, iU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, nt.g)(FU, uU)
              }), (0, iU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [aU - tU, "/", aU]
              })]
            }, uU)
          }))
        }), tU && (0, iU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FU("greenvilleGame:marketPanelReturn")
        }), (0, iU.jsx)(ua, {
          speedyEndsAt: uU.speedyEndsAt,
          onTimeEndsAt: uU.onTimeEndsAt
        })]
      })
    }

    function ua(UU) {
      let {
        speedyEndsAt: uU,
        onTimeEndsAt: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), aU = (0, mt.j)(uU), gU = (0, mt.j)(FU);
      return aU > 0 ? (0, iU.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: tU("greenvilleGame:marketPanelSpeedy", {
          seconds: aU
        })
      }) : gU > 0 ? (0, iU.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: tU("greenvilleGame:marketPanelOnTime", {
          seconds: gU
        })
      }) : null
    }

    function Fa(UU) {
      let {
        shift: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: FU("greenvilleGame:marketPanelDeliveries")
        }), (0, iU.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, iU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FU("greenvilleGame:marketPanelParcels")
            }), (0, iU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: uU.parcelsLeft
            })]
          }), (0, iU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FU("greenvilleGame:marketPanelDelivered")
            }), (0, iU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: uU.delivered
            })]
          }), (0, iU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: FU("greenvilleGame:marketPanelEarned")
            }), (0, iU.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, iU.jsx)(eU.e, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, iU.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Uu.g)(uU.gold)
            })]
          })]
        }), 0 === uU.parcelsLeft && (0, iU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: FU("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var ta = FU(41856);
    const aa = [1, .8, .2],
      ga = .02,
      pa = [];
    class na {
      constructor(UU, uU) {
        this.api = UU, this.market = uU, this.shelves = pa, this.goods = new Map
      }
      frame() {
        var UU;
        const uU = null === (UU = this.market.getView()) || void 0 === UU ? void 0 : UU.job,
          FU = "marketPick" === (null === uU || void 0 === uU ? void 0 : uU.kind) ? uU.shelves : pa;
        if (FU !== this.shelves) {
          this.shelves = FU;
          for (const [UU, uU] of this.goods) {
            FU.some((uU => {
              let [FU] = uU;
              return FU === UU
            })) || (this.disposeMeshes(uU), this.goods.delete(UU))
          }
          for (const [UU, uU] of FU) this.goods.has(UU) || this.goods.set(UU, [this.buildMesh(uU, !1), this.buildMesh(uU, !0)])
        }
      }
      dispose() {
        for (const UU of this.goods.values()) this.disposeMeshes(UU);
        this.goods.clear(), this.shelves = pa
      }
      buildMesh(UU, uU) {
        const FU = [UU[0], UU[1], UU[2]],
          tU = [],
          aU = [];
        for (let gU = 0; gU < UU.length; gU += 6) {
          const pU = [UU[gU] - FU[0] - ga, UU[gU + 1] - FU[1] - ga, UU[gU + 2] - FU[2] - ga],
            nU = [UU[gU + 3] - FU[0] + ga, UU[gU + 4] - FU[1] + ga, UU[gU + 5] - FU[2] + ga],
            NU = [nU[0] - pU[0], nU[1] - pU[1], nU[2] - pU[2]],
            dU = [(pU[0] + nU[0]) / 2, (pU[1] + nU[1]) / 2, (pU[2] + nU[2]) / 2];
          uU ? (0, ta.d)(tU, aU, dU, NU, .06) : (0, ta.g)(tU, aU, dU, NU)
        }
        return this.api.createGameMesh({
          positions: tU,
          indices: aU
        }, {
          rgb: aa,
          alpha: uU ? .85 : .14
        }, FU)
      }
      disposeMeshes(UU) {
        for (const uU of UU) this.api.disposeGameMesh(uU)
      }
    }
    const Na = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      da = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function Aa(UU) {
      let {
        market: uU,
        markers: FU
      } = UU;
      (0, qU.h)(lt, null);
      const tU = uU.getView();
      if (null === tU || void 0 === tU || !tU.waypoints.length) return null;
      const {
        job: aU,
        waypoints: gU
      } = tU, pU = "marketDeliver" === aU.kind ? [] : aU.goods;
      return (0, iU.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: gU.map((UU => {
          var uU, tU;
          return (0, iU.jsx)(oa, {
            waypoint: UU,
            left: null !== (uU = null === (tU = pU.find((uU => {
              let [FU] = uU;
              return FU === UU.item
            }))) || void 0 === tU ? void 0 : tU[1]) && void 0 !== uU ? uU : null,
            bind: FU.waypoints.bindMarker(UU.key)
          }, UU.key)
        }))
      })
    }

    function oa(UU) {
      let {
        waypoint: {
          icon: uU,
          item: FU,
          label: tU
        },
        left: aU,
        bind: gU
      } = UU;
      return (0, iU.jsxs)(Wa, {
        bind: gU,
        look: da[uU],
        label: tU,
        children: [null !== FU && (0, iU.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, iU.jsx)(eU.e, {
            itemName: FU,
            amount: 0
          })
        }), null !== aU && (0, iU.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", aU]
        }), null === FU && (0, iU.jsx)(vu.c, {
          name: Na[uU]
        })]
      })
    }

    function Wa(UU) {
      let {
        bind: uU,
        look: FU,
        label: tU,
        extra: aU,
        children: gU
      } = UU;
      return (0, iU.jsxs)("div", {
        ref: uU,
        className: xU()("GreenvilleMarketWaypoint", {
          House: "house" === FU,
          Shelf: "shelf" === FU
        }),
        children: ["house" === FU && (0, iU.jsx)(Ka, {}), (0, iU.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: gU
        }), aU, (0, iU.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== tU && (0, iU.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: tU
          }), (0, iU.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Ka() {
      const UU = (0, aU.useRef)(null);
      return (0, XF.d)(UU), (0, iU.jsx)("span", {
        ref: UU,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const xa = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class La {
      constructor(UU) {
        this.market = UU, this.waypoints = new dU.c(xa, "greenvilleGame:marketDistance")
      }
      frame(UU, uU) {
        this.waypoints.setRender(UU);
        const FU = this.market.getView();
        if (FU && this.waypoints.hasMarkers())
          for (const {
              key: tU,
              icon: aU,
              target: gU
            }
            of FU.waypoints) {
            const [UU, pU, nU] = gU;
            if (this.waypoints.update(tU, UU, pU + 1, nU, uU), "marketShelf" === aU && "marketPick" === FU.job.kind) {
              const FU = null !== uU && Math.hypot(UU - uU[0], nU - uU[2]) < 6;
              this.waypoints.toggleClass(tU, "Near", FU)
            }
          }
      }
    }
    const ea = "greenvilleMapView",
      ba = {
        open: !1
      };
    class qa extends eu {
      constructor(UU, uU, FU) {
        super(ba, UU, uU), this.nav = FU, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(UU) {
        super.set(UU), this.nav.setFullMapOpen(UU.open)
      }
    }
    var Ca = FU(42007),
      va = FU(42002);
    const ia = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function sa(UU, uU) {
      return uU.map(((uU, FU) => {
        const tU = uU.lastIndexOf(" "),
          aU = uU.slice(tU + 1);
        let gU = ia[aU];
        return void 0 === gU && (console.warn(`Greenville street "${uU}" has no suffix abbreviation`), gU = aU), {
          axis: UU,
          line: FU,
          name: uU,
          shortName: uU.slice(0, tU),
          suffix: gU
        }
      }))
    }
    const Ga = {
        eastWest: sa("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: sa("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Pa = {
        kind: "outside"
      };

    function ha(UU, uU, FU) {
      return 100 * (UU + 1) + uU + (FU ? 1 : 0)
    }

    function Ea(UU, uU, FU, tU) {
      return {
        x0: qt + UU,
        z0: qt + uU,
        x1: qt + UU + FU - 1,
        z1: qt + uU + tU - 1
      }
    }
    let ya = null;

    function ca(UU, uU, FU, tU) {
      if (tU && "outside" !== tU.kind) {
        const {
          box: FU
        } = tU;
        if (!st(FU, UU, uU) && st({
            x0: FU.x0 - 2,
            z0: FU.z0 - 2,
            x1: FU.x1 + 2,
            z1: FU.z1 + 2
          }, UU, uU)) return tU
      }
      return function(UU, uU, FU) {
        const {
          eastWest: tU,
          northSouth: aU
        } = Ga;
        switch (UU.kind) {
          case "outside":
            return Pa;
          case "street": {
            const uU = UU.segment * vt + Ct,
              FU = UU.line * vt;
            return {
              kind: "street",
              box: "eastWest" === UU.axis ? Ea(uU, FU, vt - Ct, Ct) : Ea(FU, uU, Ct, vt - Ct),
              street: Ga[UU.axis][UU.line],
              block: 100 * (UU.segment + 1)
            }
          }
          case "junction": {
            const gU = Ea(UU.column * vt, UU.row * vt, Ct, Ct),
              pU = [tU[UU.row], aU[UU.column]],
              nU = "street" === (null === FU || void 0 === FU ? void 0 : FU.kind) ? FU.street : "junction" === (null === FU || void 0 === FU ? void 0 : FU.kind) ? FU.along : null,
              NU = nU && pU.includes(nU) ? nU : Math.abs(Math.sin(uU)) > Math.abs(Math.cos(uU)) ? pU[0] : pU[1];
            return {
              kind: "junction",
              box: gU,
              along: NU,
              cross: NU === pU[0] ? pU[1] : pU[0]
            }
          }
          case "plot": {
            const uU = UU.column * vt + Ct + UU.dx * Ct,
              FU = UU.row * vt + Ct + UU.dz * Ct,
              aU = 0 === UU.dz;
            return {
              kind: "plot",
              box: Ea(uU, FU, Ct, Ct),
              plotId: (gU = (qt + uU) / Ct, pU = (qt + FU) / Ct, ya || (ya = new Map(Et().map(((UU, uU) => {
                let {
                  chunk: FU
                } = UU;
                return [`${FU[0]},${FU[2]}`, uU + 1]
              })))), ya.get(`${gU},${pU}`)),
              number: ha(UU.column, 0 === UU.dx ? 30 : 70, aU),
              street: tU[aU ? UU.row : UU.row + 1],
              neighbourhood: UU.neighbourhood
            }
          }
          case "tile": {
            const {
              column: uU,
              row: FU,
              district: aU
            } = UU;
            return {
              kind: "tile",
              box: Ea(uU * vt + Ct, FU * vt + Ct, vt - Ct, vt - Ct),
              district: aU,
              number: ha(uU, 50, !0),
              street: tU[FU]
            }
          }
        }
        var gU, pU
      }(function(UU, uU) {
        const FU = UU - qt,
          tU = uU - qt;
        if (FU < 0 || tU < 0 || FU >= it || tU >= it) return {
          kind: "outside"
        };
        const aU = Math.floor(FU / vt),
          gU = Math.floor(tU / vt),
          pU = FU - aU * vt - Ct,
          nU = tU - gU * vt - Ct;
        if (pU < 0 && nU < 0) return {
          kind: "junction",
          column: aU,
          row: gU
        };
        if (nU < 0) return {
          kind: "street",
          axis: "eastWest",
          line: gU,
          segment: aU
        };
        if (pU < 0) return {
          kind: "street",
          axis: "northSouth",
          line: aU,
          segment: gU
        };
        const NU = Gt[gU][aU];
        return "residential" === NU.kind ? {
          kind: "plot",
          column: aU,
          row: gU,
          dx: Math.floor(pU / Ct),
          dz: Math.floor(nU / Ct),
          neighbourhood: NU.name
        } : {
          kind: "tile",
          column: aU,
          row: gU,
          district: NU.district
        }
      }(UU, uU), FU, tU)
    }

    function za(UU) {
      switch (UU.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${UU.along.name}|${UU.cross.name}`;
        case "plot":
        case "tile":
          return `${UU.kind}|${UU.number}|${UU.street.name}`;
        case "street":
          return `street|${UU.block}|${UU.street.name}`
      }
    }
    const Ja = Lt.e.Eo,
      Sa = {
        origin: qt,
        size: it,
        gF: -2 * Ja,
        pF: 4 * Ja
      },
      Za = new Set(["quarry", "industry"]);
    const ja = {
        origin: 1562 * Ja,
        size: 13 * Ja,
        gF: 0,
        pF: 5 * Ja
      },
      Qa = FU.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var ra = FU(41917),
      Ia = FU(42004),
      ka = FU(42975),
      Ba = FU(42973),
      Ma = FU(281);
    const Xa = Lt.e.Eo;
    class Ra {
      constructor(UU, uU, FU) {
        this.api = UU, this.map = uU, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Xa, Xa), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Rx = !1, this.ids = new Uint16Array(Xa * Xa), this.tops = new Int32Array(Xa * Xa), this.edgeIds = new Uint16Array(Xa), this.edgeTops = new Int32Array(Xa), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = UU => {
          this.cancelIdle = null;
          let uU = !1;
          const FU = performance.now();
          let tU = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const aU of this.order) {
              if (!this.readVersions(aU)) continue;
              const gU = !UU.didTimeout && UU.timeRemaining() < 2;
              if (!tU && (gU || performance.now() - FU > 6)) {
                uU = !0;
                break
              }
              tU = !1, this.versions.set(this.current, aU * this.layers), this.paint(aU % this.columns, Math.floor(aU / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(uU ? 0 : 500)
        };
        const {
          origin: tU,
          size: aU,
          gF: gU,
          pF: pU
        } = uU.area;
        this.columns = aU / Xa, this.lowestLayer = gU / Xa, this.layers = (pU - gU) / Xa, this.plots = new Set(FU.map((UU => {
          let {
            chunkX: uU,
            chunkZ: FU
          } = UU;
          return FU * this.columns + uU
        }))), this.heights = new Int32Array(aU * aU).fill(ka.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = aU, this.canvas.height = aU, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== FU.length ? (this.focusOn(tU + aU / 2, tU + aU / 2), Promise.all([(0, Ba.e)(), this.drawBakedMap()]).then((UU => {
          let [uU] = UU;
          this.colours = {
            lookup: uU,
            drawn: uU.getDrawnIds()
          }
        }), (UU => {
          console.error("Greenville map: block colours failed to load", UU)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(UU) {
        this.host = UU, null === UU || void 0 === UU || UU.replaceChildren(this.canvas)
      }
      focusOn(UU, uU) {
        const {
          columns: FU
        } = this, {
          origin: tU
        } = this.map.area, aU = Math.min(FU - 1, Math.max(0, Math.floor((UU - tU) / Xa))), gU = Math.min(FU - 1, Math.max(0, Math.floor((uU - tU) / Xa)));
        aU === this.focus.column && gU === this.focus.row || (this.focus = {
          column: aU,
          row: gU
        }, this.order = [...this.plots].sort(((UU, uU) => Math.hypot(UU % FU - aU, Math.floor(UU / FU) - gU) - Math.hypot(uU % FU - aU, Math.floor(uU / FU) - gU))))
      }
      forget(UU, uU) {
        const FU = uU * this.columns + UU;
        this.stale[FU] = 1, this.versions.fill(NaN, FU * this.layers, (FU + 1) * this.layers)
      }
      dispose() {
        var UU, uU;
        null !== this.timer && clearTimeout(this.timer), null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.host = null, this.Rx = !0, null === (uU = this.baked) || void 0 === uU || uU.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const UU = await fetch(this.map.imageUrl);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          const uU = await createImageBitmap(await UU.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Rx) return void uU.close();
          this.baked = uU, this.context.drawImage(uU, 0, 0)
        } catch (UU) {
          console.error("Greenville map: the baked map failed to load", UU)
        }
      }
      schedule(UU) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Ma.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), UU)
      }
      readVersions(UU) {
        const {
          origin: uU
        } = this.map.area, FU = uU / Xa + UU % this.columns, tU = uU / Xa + Math.floor(UU / this.columns);
        let aU = !1;
        for (let pU = 0; pU < this.layers; pU++) {
          var gU;
          const uU = null !== (gU = this.api.getChunkVersion(FU, this.lowestLayer + pU, tU)) && void 0 !== gU ? gU : 0;
          this.current[pU] = uU, aU ||= uU !== this.versions[UU * this.layers + pU]
        }
        return aU
      }
      repaintIfPainted(UU, uU) {
        const FU = uU * this.columns + UU;
        UU < this.columns && uU < this.columns && 1 === this.painted[FU] && this.versions.fill(NaN, FU * this.layers, (FU + 1) * this.layers)
      }
      storeHeights(UU, uU) {
        const {
          size: FU
        } = this.map.area;
        let tU = !1,
          aU = !1;
        for (let gU = 0; gU < this.ids.length; gU++) {
          const pU = gU % Xa,
            nU = Math.floor(gU / Xa),
            NU = (uU * Xa + nU) * FU + UU * Xa + pU,
            dU = 0 === this.ids[gU] ? ka.g : this.tops[gU];
          this.heights[NU] !== dU && (tU ||= pU === Xa - 1, aU ||= nU === Xa - 1, this.heights[NU] = dU)
        }
        tU && this.repaintIfPainted(UU + 1, uU), aU && this.repaintIfPainted(UU, uU + 1)
      }
      readEdgeHeights(UU, uU, FU, tU, aU) {
        const {
          origin: gU,
          size: pU,
          gF: nU,
          pF: NU
        } = this.map.area;
        this.api.readColumnTops(UU, uU, FU, tU, nU, NU, aU, this.edgeIds, this.edgeTops);
        const dU = FU - UU;
        for (let AU = 0; AU < Xa; AU++) {
          const FU = (uU - gU + Math.floor(AU / dU)) * pU + UU - gU + AU % dU;
          this.heights[FU] = 0 === this.edgeIds[AU] ? ka.g : this.edgeTops[AU]
        }
      }
      paint(UU, uU, FU, tU) {
        const {
          origin: aU,
          size: gU,
          gF: pU,
          pF: nU
        } = this.map.area, NU = uU * this.columns + UU, dU = 1 === this.stale[NU];
        this.stale[NU] = 0;
        const AU = aU + UU * Xa,
          oU = aU + uU * Xa,
          WU = gU - (UU + 1) * Xa,
          {
            ids: KU,
            tops: xU,
            heights: LU
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(dU && (this.context.clearRect(WU, uU * Xa, Xa, Xa), this.baked && this.context.drawImage(this.baked, WU, uU * Xa, Xa, Xa, WU, uU * Xa, Xa, Xa), KU.fill(0), this.storeHeights(UU, uU)));
        this.painted[NU] = 1, this.api.readColumnTops(AU, oU, AU + Xa, oU + Xa, pU, nU, tU, KU, xU), this.storeHeights(UU, uU), this.plots.has(NU - 1) || this.readEdgeHeights(AU - 1, oU, AU, oU + Xa, tU), this.plots.has(NU - this.columns) || this.readEdgeHeights(AU, oU - 1, AU + Xa, oU, tU);
        const eU = this.image.data;
        for (let bU = 0; bU < Xa; bU++)
          for (let tU = 0; tU < Xa; tU++) {
            const aU = 4 * (bU * Xa + Xa - 1 - tU),
              pU = KU[bU * Xa + tU];
            if (0 === pU) {
              eU[aU + 3] = 0;
              continue
            }
            const nU = UU * Xa + tU,
              NU = uU * Xa + bU;
            FU.drawPixel(eU, aU, pU, xU[bU * Xa + tU], LU[(NU - 1) * gU + nU], LU[NU * gU + nU - 1])
          }
        this.context.putImageData(this.image, WU, uU * Xa)
      }
    }
    const fa = 5 * Math.PI / 180,
      la = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Oa {
      constructor(UU) {
        this.onTerrainHost = UU, this.terrainHost = null, this.fo = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...la
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = UU => {
          this.terrainHost = UU, this.onTerrainHost()
        }, this.mountWorld = UU => {
          var uU;
          this.fo = UU, this.written = {
            ...la
          }, null === (uU = this.worldResize) || void 0 === uU || uU.disconnect(), this.worldResize = null, UU && (this.worldResize = new ResizeObserver((UU => {
            let [uU] = UU;
            this.worldPx = {
              width: uU.contentRect.width,
              height: uU.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(UU))
        }, this.mountArrow = UU => {
          var uU;
          this.arrowTrack = UU, this.arrow = null !== (uU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".GreenvilleNavArrow")) && void 0 !== uU ? uU : null, this.written = {
            ...la
          }
        }, this.mountGoal = UU => {
          this.goalTrack = UU, UU && (UU.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(UU) {
        this.goal = UU, this.goalTrack && (this.goalTrack.hidden = null === UU), this.written.left = NaN
      }
      write(UU, uU, FU, tU, aU, gU, pU) {
        const {
          fo: nU,
          arrowTrack: NU,
          arrow: dU,
          written: AU
        } = this;
        if (!nU || !NU || !dU) return;
        const oU = Math.abs(Math.atan2(Math.sin(FU - AU.heading), Math.cos(FU - AU.heading))),
          WU = gU !== AU.scale,
          {
            width: KU,
            height: xU
          } = this.worldPx,
          LU = WU || !(Math.hypot((tU - AU.left) * KU, (aU - AU.top) * xU) < 1),
          eU = WU || !(Math.hypot(UU - AU.u, uU - AU.v) * Math.min(KU, xU) * gU < 1);
        LU && (this.written.left = tU, this.written.top = aU, nU.style.transform = `translate(${100*tU}%, ${100*aU}%) scale(${gU})`, this.writeGoal(tU, aU, gU)), eU && (this.written.u = UU, this.written.v = uU, NU.style.transform = `translate(${100*UU}%, ${100*uU}%)`), (WU || oU >= fa) && (dU.style.transform = `translate(-50%, -50%) scale(${1/gU}) rotate(${180+180*FU/Math.PI}deg)`, this.written.heading = FU), WU && (nU.style.setProperty("--greenville-map-unzoom", String(1 / gU)), nU.style.setProperty("--greenville-map-fade", String(pU)), this.written.scale = gU)
      }
      writeGoal(UU, uU, FU) {
        const {
          goal: tU,
          goalTrack: aU
        } = this;
        if (!tU || !aU) return;
        const gU = UU + tU[0] * FU - .5,
          pU = uU + tU[1] * FU - .5,
          nU = Math.min(1, .4 / Math.max(Math.abs(gU), Math.abs(pU)));
        aU.style.transform = `translate(${100*(.5+gU*nU)}%, ${100*(.5+pU*nU)}%)`
      }
    }
    const Ta = "greenvilleNavAddress",
      Ha = "greenvilleNavPlots",
      ma = "greenvilleNavMarkers",
      wa = {
        kind: "outside"
      };
    class Ya {
      constructor(UU, uU, FU, tU) {
        this.map = UU, this.publishAddress = uU, this.publishPlots = FU, this.publishMarkers = tU, this.address = wa, this.addressKey = za(wa), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Ia.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Oa(this.placeTerrain), this.fullMap = new Oa(this.placeTerrain);
        const {
          origin: aU,
          size: gU
        } = UU.area;
        this.logLocalScale = Math.log(gU / 80), this.plots = {
          plots: (UU.city ? Et() : []).map(((UU, uU) => {
            let {
              chunk: FU,
              facing: tU
            } = UU;
            return {
              plotId: uU + 1,
              chunkX: FU[0] - aU / Lt.e.Eo,
              chunkZ: FU[2] - aU / Lt.e.Eo,
              facing: tU,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(UU) {
        this.terrain = new Ra(UU, this.map, this.plots.plots)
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
      setGoal(UU) {
        const {
          origin: uU,
          size: FU
        } = this.map.area;
        this.minimap.setGoal(UU && [(uU + FU - UU.x) / FU, (UU.z - uU) / FU])
      }
      ro(UU) {
        const uU = [...this.plots.plots];
        for (const [gU, pU, nU] of "plotsAll" === UU[0] ? UU[1] : [UU[1]]) {
          const UU = uU[gU - 1];
          var FU;
          if (UU.state === pU && UU.mine === nU || (uU[gU - 1] = {
              ...UU,
              state: pU,
              mine: nU
            }), UU.state !== pU) null === (FU = this.terrain) || void 0 === FU || FU.forget(UU.chunkX, UU.chunkZ)
        }
        this.plots = {
          plots: uU,
          animate: "plotsOne" === UU[0]
        };
        const tU = uU.find((UU => UU.mine)),
          aU = this.map.area.origin / Lt.e.Eo;
        this.homeGate = tU ? function(UU, uU, FU) {
          const tU = UU[0] * bt,
            aU = UU[2] * bt,
            gU = bt / 2 + .5;
          return "north" === uU ? [tU + gU, aU - FU] : [tU + bt - gU, aU + bt + FU]
        }([tU.chunkX + aU, 0, tU.chunkZ + aU], tU.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(UU) {
        this.markers = UU.map((UU => {
          const [uU, FU] = [this.toMapUnits(UU[2]), this.toMapUnits(UU[3])];
          return "mapPlace" === UU[0] ? {
            kind: "place",
            place: UU[1],
            x: uU,
            z: FU
          } : {
            kind: "npc",
            face: null === UU[1] ? "npc" : `npc_${UU[1]}`,
            x: uU,
            z: FU
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(UU) {
        UU !== this.fullMapOpen && (this.fullMapOpen = UU, this.fullMapZoom = Ia.g, this.placeTerrain())
      }
      setFullMapZoom(UU) {
        this.fullMapZoom = UU
      }
      frame(UU, uU, FU) {
        if (!uU) return;
        const tU = Math.floor(uU[0]),
          aU = Math.floor(uU[1]),
          gU = Math.floor(uU[2]),
          {
            origin: pU,
            size: nU
          } = this.map.area;
        if (tU !== this.block.x || aU !== this.block.y || gU !== this.block.z) {
          tU === this.block.x && gU === this.block.z || (this.terrain.focusOn(tU, gU), this.address = ca(tU, gU, UU.cameraHeading, this.address)), this.block = {
            x: tU,
            y: aU,
            z: gU
          };
          const uU = this.map.city && (NU = this.address, dU = aU, AU = this.inSewers, !(dU >= (AU ? -1 : -3)) && ("street" === NU.kind || "junction" === NU.kind || "tile" === NU.kind && !Za.has(NU.district))),
            FU = za(this.address);
          FU === this.addressKey && uU === this.inSewers || (this.addressKey = FU, this.inSewers = uU, this.publishAddress(this.address))
        }
        var NU, dU, AU;
        const oU = performance.now(),
          WU = function(UU, uU, FU, tU) {
            return !UU || tU || "tile" === uU.kind && "quarry" === uU.district ? 1 : FU || "plot" !== uU.kind && "tile" !== uU.kind ? 0 : 1
          }(this.map.city, this.address, FU, this.inSewers);
        if (this.zoom !== WU) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const UU = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(oU - this.lastFrameMs) / 150);
          this.zoom += (WU - this.zoom) * (Number.isNaN(UU) ? 1 : UU), Math.abs(WU - this.zoom) < .002 && (this.zoom = WU)
        }
        this.lastFrameMs = oU;
        const KU = (pU + nU - uU[0]) / nU,
          xU = (uU[2] - pU) / nU,
          LU = UU.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: UU,
            x: uU,
            y: FU
          } = this.fullMapZoom;
          this.fullMap.write(KU, xU, LU, uU, FU, UU, 0)
        } else if (this.isMapShown()) {
          const UU = Math.exp(this.zoom * this.logLocalScale),
            uU = KU + (.5 - KU) * this.zoom - KU * UU,
            FU = xU + (.5 - xU) * this.zoom - xU * UU;
          this.minimap.write(KU, xU, LU, uU, FU, UU, this.zoom)
        }
      }
      toMapUnits(UU) {
        return (UU - this.map.area.origin) / Lt.e.Eo
      }
    }
    const Va = it / Lt.e.Eo,
      Da = `matrix(-1 0 0 1 ${Va} 0)`,
      Ug = .08,
      ug = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Fg = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      tg = {
        quarry: yt.mining,
        industry: yt.demolition,
        market: yt.market,
        lumberMill: yt.woodcutting,
        farm: yt.farming,
        dealership: "Light Blue Car"
      },
      ag = {
        drillBay: yt.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: yt.demolition,
        farmField: yt.farming,
        woods: yt.woodcutting
      },
      gg = Gt.flatMap(((UU, uU) => UU.map(((UU, FU) => ({
        tile: UU,
        x: 1 + 3 * FU,
        z: 1 + 3 * uU
      }))))),
      pg = gg.flatMap((UU => {
        let {
          tile: uU,
          x: FU,
          z: tU
        } = UU;
        return "residential" === uU.kind ? [] : [{
          tile: uU,
          x: FU,
          z: tU
        }]
      })),
      ng = gg.flatMap((UU => {
        let {
          tile: uU,
          x: FU,
          z: tU
        } = UU;
        return "residential" === uU.kind ? [{
          name: uU.name,
          x: FU,
          z: tU
        }] : []
      })),
      Ng = [...Ga.eastWest, ...Ga.northSouth],
      dg = {
        "--greenville-sewers-fog": 32 / (2 * it) * 100 + "%"
      },
      Ag = {
        "--greenville-map-tile": 2 / Va * 100 + "cqw"
      };

    function og(UU, uU) {
      return {
        left: (Va - UU) / Va * 100 + "%",
        top: uU / Va * 100 + "%"
      }
    }

    function Wg(UU) {
      let {
        axis: uU,
        line: FU
      } = UU;
      const tU = .3,
        aU = 3 * FU + tU,
        gU = Va - .6;
      return "eastWest" === uU ? {
        x: tU,
        y: aU,
        width: gU,
        height: .4
      } : {
        x: aU,
        y: tU,
        width: .4,
        height: gU
      }
    }

    function Kg(UU) {
      let {
        controller: uU,
        full: FU = !1
      } = UU;
      const tU = FU ? uU.fullMap : uU.minimap;
      (0, qU.h)(Ha, null), (0, qU.h)(Ta, null);
      const aU = uU.isInSewers(),
        {
          plots: gU,
          animate: pU
        } = uU.getPlots(),
        {
          city: nU
        } = uU.map;
      return (0, iU.jsxs)("div", {
        className: xU()("GreenvilleNavMap", {
          Full: FU,
          Sewers: aU
        }),
        style: FU ? Ag : void 0,
        children: [(0, iU.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: tU.mountWorld,
          children: (0, iU.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [nU && (0, iU.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Va} ${Va}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, iU.jsxs)("g", {
                transform: Da,
                children: [(0, iU.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Va,
                  height: Va
                }), Ng.map((UU => (0, iU.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Wg(UU)
                }, UU.name))), pg.map((UU => {
                  let {
                    tile: uU,
                    x: FU,
                    z: tU
                  } = UU;
                  return (0, iU.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": uU.district,
                    x: FU,
                    y: tU,
                    width: 2,
                    height: 2
                  }, uU.district)
                })), gU.map((UU => (0, iU.jsx)(eg, {
                  plot: UU,
                  animate: pU
                }, UU.plotId)))]
              })
            }), (0, iU.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: tU.mountTerrain
            }), nU && (0, iU.jsxs)(iU.Fragment, {
              children: [(0, iU.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Va} ${Va}`,
                preserveAspectRatio: "none",
                children: (0, iU.jsx)("g", {
                  transform: Da,
                  children: gU.map((UU => (0, iU.jsx)("rect", {
                    className: xU()("GreenvilleNavLot", {
                      Vacant: "vacant" === UU.state,
                      Loading: "loading" === UU.state,
                      Mine: UU.mine
                    }),
                    x: UU.chunkX + Ug,
                    y: UU.chunkZ + Ug,
                    width: .84,
                    height: .84
                  }, UU.plotId)))
                })
              }), aU && (0, iU.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Qa,
                alt: "",
                draggable: !1
              }), pg.map((UU => {
                let {
                  tile: uU,
                  x: FU,
                  z: tU
                } = UU;
                const aU = tg[uU.district];
                return aU && (0, iU.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: og(FU + 1, tU + 1),
                  children: (0, iU.jsx)(eU.e, {
                    itemName: aU,
                    amount: 0
                  })
                }, uU.district)
              })), FU && (0, iU.jsx)(xg, {}), (0, iU.jsx)(Lg, {
                controller: uU
              })]
            }), (0, iU.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: tU.mountArrow,
              children: [aU && (0, iU.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: dg
              }), (0, iU.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, iU.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, iU.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), gU.map((UU => UU.mine && (0, iU.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: og(UU.chunkX + .5, UU.chunkZ + ("north" === UU.facing ? 0 : 1)),
              children: (0, iU.jsx)(vu.c, {
                name: "house"
              })
            }, UU.plotId)))]
          })
        }), !FU && (0, iU.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: uU.minimap.mountGoal,
          children: (0, iU.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, iU.jsx)(vu.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function xg() {
      return (0, iU.jsxs)(iU.Fragment, {
        children: [pg.map((UU => {
          let {
            tile: uU,
            x: FU,
            z: tU
          } = UU;
          return (0, iU.jsx)("span", {
            className: xU()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: uU.district in tg
            }),
            style: og(FU + 1, tU + 1),
            children: Pt[uU.district]
          }, uU.district)
        })), ng.map((UU => {
          let {
            name: uU,
            x: FU,
            z: tU
          } = UU;
          return (0, iU.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: og(FU + 1, tU + 1),
            children: uU
          }, uU)
        }))]
      })
    }

    function Lg(UU) {
      let {
        controller: uU
      } = UU;
      return (0, qU.h)(ma, null), (0, iU.jsx)(iU.Fragment, {
        children: uU.getMarkers().map(((UU, uU) => (0, iU.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: og(UU.x, UU.z),
          children: ["npc" === UU.kind && (0, iU.jsx)(ra.b, {
            icon: UU.face
          }), "place" === UU.kind && (0, iU.jsx)(eU.e, {
            itemName: ag[UU.place],
            amount: 0
          })]
        }, uU)))
      })
    }
    const eg = (0, aU.memo)((function(UU) {
      let {
        plot: uU,
        animate: FU
      } = UU;
      const tU = (0, aU.useRef)(null),
        gU = (0, aU.useRef)(uU.state),
        pU = (0, aU.useRef)(null);
      return (0, aU.useLayoutEffect)((() => {
        var UU;
        const aU = gU.current;
        gU.current = uU.state, aU !== uU.state && (null === (UU = pU.current) || void 0 === UU || UU.cancel(), FU && !(0, AU.e)() && ("built" === uU.state ? pU.current = tU.current.animate(ug, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === uU.state && (pU.current = tU.current.animate(Fg, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [uU.state]), (0, aU.useEffect)((() => () => {
        var UU;
        null === (UU = pU.current) || void 0 === UU || UU.cancel()
      }), []), (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: uU.chunkX + Ug,
          y: uU.chunkZ + Ug,
          width: .84,
          height: .84
        }), (0, iU.jsx)("rect", {
          ref: tU,
          className: xU()("GreenvilleNavPlotRoof", {
            Loading: "loading" === uU.state,
            Built: "built" === uU.state,
            Mine: uU.mine
          }),
          x: uU.chunkX + Ug,
          y: uU.chunkZ + Ug,
          width: .84,
          height: .84
        })]
      })
    }));

    function bg(UU) {
      let {
        controller: uU,
        nav: FU
      } = UU;
      const tU = (0, qU.h)(ea, uU.getView()),
        {
          t: gU
        } = (0, ZU.C)(),
        pU = (0, aU.useRef)(null);
      return (0, iU.jsx)(cu, {
        open: tU.open,
        onDismiss: uU.dismiss,
        title: gU("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, iU.jsxs)("div", {
          ref: pU,
          className: "GreenvilleMapFrame",
          children: [(0, iU.jsx)(Kg, {
            controller: FU,
            full: !0
          }), (0, iU.jsx)(qg, {
            frame: pU,
            nav: FU
          })]
        })
      })
    }

    function qg(UU) {
      let {
        frame: uU,
        nav: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)(), gU = (0, va.d)(uU, !0, "", 1);
      return (0, aU.useEffect)((() => {
        FU.setFullMapZoom(gU.view)
      }), [FU, gU.view]), (0, iU.jsx)(Ca.b, {
        zoom: gU,
        zoomInLabel: tU("greenvilleGame:mapZoomIn"),
        zoomOutLabel: tU("greenvilleGame:mapZoomOut")
      })
    }
    var Cg = FU(1828);

    function vg(UU) {
      let {
        controller: uU,
        onOpen: FU
      } = UU;
      const [tU, gU] = (0, aU.useState)((() => uU.isMapShown()));
      (0, qU.d)(Ta, (() => {
        gU(uU.isMapShown())
      }));
      const pU = (0, bU.b)(),
        {
          isTouchScreen: nU
        } = (0, JU.m)(["isTouchScreen"]),
        {
          t: NU
        } = (0, ZU.C)(),
        [dU, AU] = (0, aU.useState)(null);
      return function(UU) {
        (0, aU.useLayoutEffect)((() => {
          if (!UU) return;
          const uU = UU.closest(".GreenvilleHudColumnStack"),
            FU = new ResizeObserver((() => {
              UU.offsetWidth > 0 && uU.style.setProperty("--greenville-map-width", `${UU.offsetWidth}px`)
            }));
          return FU.observe(UU), () => {
            FU.disconnect()
          }
        }), [UU])
      }(dU), (0, iU.jsx)("div", {
        className: xU()("GreenvilleNavRoom", {
          Hidden: pU || !tU
        }),
        children: (0, iU.jsxs)("button", {
          ref: AU,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": NU("greenvilleGame:map"),
          ...(0, Cg.d)(FU, "pointerup"),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          children: [(0, iU.jsx)(Kg, {
            controller: uU
          }), (0, iU.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [nU && (0, iU.jsx)(vu.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !nU && (0, iU.jsx)(SU.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ig = FU.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      sg = FU.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      Gg = {
        area: Sa,
        imageUrl: ig,
        city: !0
      },
      Pg = {
        area: ja,
        imageUrl: sg,
        city: !1
      };

    function hg(UU) {
      return UU >= 75 ? "face-smile" : UU >= 50 ? "face-diagonal-mouth" : UU >= 25 ? "face-worried" : "face-dizzy"
    }

    function Eg(UU) {
      const uU = Math.round(UU);
      return `${uU>0?"+":""}${uU}%`
    }

    function yg(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(At, null);
      const FU = uU.getMood();
      return FU ? (0, iU.jsx)(LU.g, {
        placement: "statBars",
        children: (0, iU.jsx)(cg, {
          mood: FU
        })
      }) : null
    }

    function cg(UU) {
      let {
        mood: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)(), tU = function(UU) {
        const [, uU] = (0, aU.useState)(0);
        return (0, aU.useEffect)((() => {
          const FU = UU - performance.now();
          if (FU <= 0) return;
          const tU = window.setTimeout((() => {
            uU((UU => UU + 1))
          }), FU);
          return () => {
            window.clearTimeout(tU)
          }
        }), [UU]), UU > performance.now()
      }(uU.restedEndsAt), {
        energy: gU,
        breakEvenEnergy: pU,
        luckPercent: nU
      } = uU, NU = null !== nU && void 0 !== nU ? nU : uU.earningsPercent;
      return (0, iU.jsxs)("div", {
        className: xU()("GreenvilleMoodChip", {
          Exhausted: gU < 25,
          Rested: tU,
          Tired: !tU && gU < pU && gU >= 25,
          Drained: !tU && gU < 25
        }),
        role: "img",
        "aria-label": FU("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(gU)
        }),
        children: [(0, iU.jsx)(vu.c, {
          name: hg(gU),
          className: "GreenvilleMoodChipFace"
        }), tU && (0, iU.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: FU("greenvilleGame:moodRestedGlyph")
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${pU}%`
          },
          children: [(0, iU.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, iU.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,gU))/100})`
              }
            })
          }), (0, iU.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === nU && (0, iU.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, iU.jsx)(eU.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, iU.jsxs)("span", {
          className: xU()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(NU) > 0,
            Negative: Math.round(NU) < 0
          }),
          children: [null !== nU && (0, iU.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: FU("greenvilleGame:luck")
          }), Eg(NU)]
        }), uU.adBoosted && (0, iU.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, iU.jsx)(vu.c, {
            name: "bolt"
          })
        })]
      })
    }

    function zg(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(dt, null);
      const FU = uU.getPlace();
      return "hudHome" !== (null === FU || void 0 === FU ? void 0 : FU.kind) || null === FU.runStartedAt ? null : (0, iU.jsx)(Jg, {
        startedAt: FU.runStartedAt
      })
    }

    function Jg(UU) {
      let {
        startedAt: uU
      } = UU;
      const FU = Math.max(0, Math.floor(-(0, mt.g)(uU)));
      return (0, iU.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, iU.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(FU / 60), ":", String(FU % 60).padStart(2, "0")]
        })
      })
    }
    const Sg = "greenvilleSmugglerView",
      Zg = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class jg extends eu {
      constructor(UU, uU, FU, tU) {
        super(Zg, UU, uU), this.onBought = tU, this.purchases = void 0, this.day = 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.buy = UU => {
          const uU = this.getView();
          uU.open && this.purchases.zo() && !uU.soldOutSlots.includes(UU) && this.purchases.push([this.day, UU])
        }, this.purchases = new xu(((UU, uU) => {
          let [tU, aU] = UU;
          FU(tU, aU, uU)
        }), (() => {}))
      }
      ro(UU) {
        if ("close" === UU[0]) return void this.close();
        const [, uU, FU, tU, aU, gU] = UU;
        null !== gU && this.purchases.takeAnswer(gU[0]);
        const pU = this.getView();
        if (null !== gU && !pU.open) return;
        this.day = uU;
        const [, nU, NU] = null !== gU && void 0 !== gU ? gU : [null, null, null], dU = FU.findIndex(((UU, uU) => !aU.includes(uU))), AU = {
          open: !0,
          deals: FU,
          soldOutSlots: aU,
          selected: pU.open ? pU.selected : Math.max(0, dU),
          rotatesAtMs: Date.now() + tU,
          statusKey: null === nU ? NU : "greenvilleGame:smugglerBought",
          boughtSlot: nU
        };
        null === gU ? this.show(AU) : this.set(AU), null !== nU && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Qg = FU(42013);
    const rg = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Ig(UU) {
      let {
        deal: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)(), [tU, aU] = uU;
      return (0, iU.jsxs)(iU.Fragment, {
        children: [(0, iU.jsx)(Eu, {
          item: tU
        }), aU > 1 && ` ${FU("greenvilleGame:smugglerAmount",{amount:aU})}`]
      })
    }

    function kg(UU, uU) {
      return UU.boughtSlot === uU ? "bought" : UU.soldOutSlots.includes(uU) ? "soldOut" : "forSale"
    }

    function Bg(UU) {
      let {
        state: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(iU.Fragment, {
        children: ["bought" === uU && (0, iU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: FU("greenvilleGame:smugglerJustBought")
        }), "soldOut" === uU && (0, iU.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: FU("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const Mg = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function Xg(UU) {
      let {
        view: uU,
        gold: FU,
        controller: tU
      } = UU;
      const {
        t: aU
      } = (0, ZU.C)(), gU = uU.selected, pU = uU.deals[gU], [nU, , NU] = pU, dU = kg(uU, gU), AU = NU > FU;
      return (0, iU.jsxs)(Zu, {
        icon: (0, iU.jsx)(yu, {
          item: nU
        }),
        name: (0, iU.jsx)(Ig, {
          deal: pU
        }),
        badges: (0, iU.jsx)(Bg, {
          state: dU
        }),
        children: [(0, iU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, iU.jsxs)("div", {
            children: [(0, iU.jsx)("dt", {
              children: aU("greenvilleGame:smugglerPrice")
            }), (0, iU.jsx)("dd", {
              children: (0, iU.jsx)(uF, {
                amount: NU,
                ld: "forSale" === dU ? FU : void 0
              })
            })]
          })
        }), (0, iU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === dU && AU && (0, iU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: aU("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, iU.jsx)(iu.r, {
            disabled: "forSale" !== dU || AU,
            onClick: () => {
              tU.buy(gU)
            },
            children: aU(Mg[dU])
          })]
        })]
      })
    }

    function Rg(UU) {
      var uU;
      let {
        controller: FU
      } = UU;
      const tU = (0, qU.h)(Sg, FU.getView()),
        aU = gu(),
        {
          t: gU
        } = (0, ZU.C)(),
        pU = (0, Qg.c)(rg, tU.rotatesAtMs, tU.open);
      return 0 === tU.deals.length ? null : (0, iU.jsxs)(cu, {
        open: tU.open,
        onDismiss: FU.dismiss,
        title: gU("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, iU.jsx)(tF, {
          children: (0, iU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: pU
          })
        }),
        status: {
          speaker: gU("greenvilleGame:smugglerName"),
          line: gU(null !== (uU = tU.statusKey) && void 0 !== uU ? uU : "greenvilleGame:smugglerIntro")
        },
        children: [(0, iU.jsx)(Ju, {
          roomy: !0,
          children: tU.deals.map(((UU, uU) => {
            const [gU, , pU] = UU, nU = kg(tU, uU);
            return (0, iU.jsxs)(Su, {
              icon: (0, iU.jsx)(yu, {
                item: gU
              }),
              name: (0, iU.jsx)(Ig, {
                deal: UU
              }),
              selected: uU === tU.selected,
              locked: "soldOut" === nU,
              className: xU()("GreenvilleSmugglerPocket", {
                Bought: "bought" === nU
              }),
              onSelect: () => {
                FU.select(uU)
              },
              children: [(0, iU.jsx)(Bg, {
                state: nU
              }), (0, iU.jsx)(uF, {
                amount: pU,
                ld: "forSale" === nU ? aU : void 0,
                inTile: !0
              })]
            }, uU)
          }))
        }), (0, iU.jsx)(Xg, {
          view: tU,
          gold: aU,
          controller: FU
        })]
      })
    }
    const fg = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      lg = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Og(UU) {
      return UU ? `${UU.number}|${UU.street.name}` : ""
    }

    function Tg(UU) {
      let {
        address: uU,
        large: FU,
        rootRef: tU
      } = UU;
      const gU = function(UU) {
          switch (UU.kind) {
            case "junction":
              return [{
                street: UU.along,
                number: null
              }, {
                street: UU.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: UU.street,
                number: UU.number
              }, null];
            case "street":
              return [{
                street: UU.street,
                number: UU.block
              }, null]
          }
        }(uU),
        pU = FU && "plot" === uU.kind ? uU.neighbourhood : null,
        nU = (0, aU.useRef)(null),
        NU = (0, aU.useRef)(null),
        dU = (0, aU.useRef)(gU),
        oU = (0, aU.useRef)({
          large: FU,
          top: 0,
          height: 0
        }),
        WU = (0, aU.useRef)([]),
        KU = (0, aU.useRef)(null);
      (0, aU.useLayoutEffect)((() => {
        const UU = dU.current;
        if (dU.current = gU, (0, AU.e)()) return;
        const uU = [];
        if (Og(UU[0]) !== Og(gU[0]) && uU.push(nU.current.animate(fg, {
            duration: 180,
            easing: "ease-out"
          })), gU[1] && !UU[1] && uU.push(NU.current.animate(lg, {
            duration: 220,
            easing: "ease-out"
          })), uU.length > 0) {
          for (const UU of WU.current) UU.cancel();
          WU.current = uU
        }
      }), [Og(gU[0]), Og(gU[1])]), (0, aU.useLayoutEffect)((() => {
        var UU;
        const uU = tU.current,
          aU = oU.current;
        oU.current = {
          large: FU,
          top: uU.offsetTop,
          height: uU.offsetHeight
        }, aU.large === FU || 0 === aU.height || 0 === uU.offsetHeight || (0, AU.e)() || (null === (UU = KU.current) || void 0 === UU || UU.cancel(), KU.current = uU.animate([{
          transform: `translateY(${aU.top-uU.offsetTop}px) scale(${aU.height/uU.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [FU, pU, Og(gU[0]), Og(gU[1])]), (0, aU.useEffect)((() => {
        const UU = tU.current,
          uU = new ResizeObserver((() => {
            oU.current = {
              ...oU.current,
              top: UU.offsetTop,
              height: UU.offsetHeight
            }
          }));
        return uU.observe(UU.parentElement), () => {
          var UU;
          uU.disconnect();
          for (const uU of WU.current) uU.cancel();
          null === (UU = KU.current) || void 0 === UU || UU.cancel()
        }
      }), [tU]);
      const [LU, eU] = gU;
      return (0, iU.jsxs)("div", {
        ref: tU,
        className: xU()("GreenvilleNavSign", {
          Large: FU
        }),
        children: [(0, iU.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== pU && (0, iU.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: pU
          }), (0, iU.jsx)(Hg, {
            blade: LU,
            textRef: nU
          })]
        }), eU && (0, iU.jsx)("div", {
          ref: NU,
          className: "GreenvilleNavBlade",
          children: (0, iU.jsx)(Hg, {
            blade: eU
          })
        })]
      })
    }

    function Hg(UU) {
      let {
        blade: uU,
        textRef: FU
      } = UU;
      return (0, iU.jsxs)("span", {
        ref: FU,
        className: "GreenvilleNavBladeText",
        children: [null !== uU.number && (0, iU.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: uU.number
        }), (0, iU.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [uU.street.shortName, " ", (0, iU.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: uU.street.suffix
          })]
        })]
      })
    }
    const mg = "4rem",
      wg = `translateY(${mg}) scale(1.4)`,
      Yg = [{
        transform: wg,
        opacity: 0
      }, {
        transform: wg,
        opacity: 1,
        offset: .12
      }, {
        transform: wg,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      Vg = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Dg(UU) {
      var uU;
      let {
        controller: FU,
        nav: tU
      } = UU;
      (0, qU.h)(dt, null), (0, qU.h)(Ta, null);
      const {
        t: gU
      } = (0, ZU.C)(), pU = (0, bU.b)(), nU = (0, aU.useRef)(null), NU = (0, aU.useRef)(null), dU = (0, aU.useRef)(null), oU = (0, aU.useRef)(null), WU = (0, aU.useRef)(null), KU = (0, aU.useRef)(null), xU = (0, UF.h)("hiddenPlayerNames"), LU = FU.getPlace(), eU = tU.getAddress(), CU = tU.isInSewers(), vU = LU && function(UU, uU, FU, tU, aU) {
        if (tU) return {
          key: "sewers",
          name: UU("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (uU.kind) {
          case "hudTown":
            return "city" !== uU.place ? {
              key: uU.place,
              name: UU(`greenvilleGame:${uU.place}`),
              eyebrow: null
            } : "tile" === FU.kind ? {
              key: `place|${Pt[FU.district]}`,
              name: Pt[FU.district],
              eyebrow: null
            } : "outside" === FU.kind ? {
              key: "city|outside",
              name: UU("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const FU = zt(UU, uU.place);
            return {
              key: `place|${FU}`,
              name: FU,
              eyebrow: null
            }
          }
          case "hudHome": {
            const FU = uU.isOwner ? UU("greenvilleGame:placeYourHouse") : UU("greenvilleGame:homePlayersHouse", {
                player: (0, xt.g)(uU.ownerName, aU)
              }),
              tU = `home|${uU.ownerName}|${uU.houseName}`;
            return null === uU.houseName ? {
              key: tU,
              name: FU,
              eyebrow: null
            } : {
              key: tU,
              name: uU.houseName,
              eyebrow: FU
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: UU("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(gU, LU, eU, CU, xU), sU = vU ? vU.key : null;
      if ((0, aU.useLayoutEffect)((() => {
          var UU, uU, FU, tU;
          if (null === sU) return null === (FU = oU.current) || void 0 === FU || FU.cancel(), void(null === (tU = WU.current) || void 0 === tU || tU.cancel());
          if (nU.current === sU) return;
          if (nU.current = sU, pU) return;
          const aU = (0, AU.e)();
          null === (UU = oU.current) || void 0 === UU || UU.cancel(), oU.current = NU.current.animate(aU ? Vg : Yg, {
            duration: aU ? 400 : 2200
          }), null === (uU = WU.current) || void 0 === uU || uU.cancel(), !aU && dU.current && (WU.current = dU.current.animate(function(UU) {
            const uU = `0 calc(${mg} + ${(1.4-1)*UU}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: uU,
              offset: .12
            }, {
              translate: uU,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(NU.current.offsetHeight), {
            duration: 2200
          }))
        }), [sU]), (0, aU.useEffect)((() => () => {
          var UU, uU;
          null === (UU = oU.current) || void 0 === UU || UU.cancel(), null === (uU = WU.current) || void 0 === uU || uU.cancel()
        }), []), !LU) return null;
      let GU = "outside" === eU.kind || CU ? null : eU;
      return !vU || "plot" !== eU.kind && "tile" !== eU.kind ? vU && GU && (null === (uU = KU.current) || void 0 === uU ? void 0 : uU.key) === vU.key && (GU = KU.current.address) : KU.current = {
        key: vU.key,
        address: eU
      }, (0, iU.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [vU && (0, iU.jsx)(Up, {
          title: vU,
          tagRef: NU,
          job: CU || "hudJob" !== LU.kind ? null : LU,
          home: CU || "hudHome" !== LU.kind ? null : LU,
          sewers: CU
        }), GU && (0, iU.jsx)(Tg, {
          address: GU,
          large: !vU,
          rootRef: dU
        })]
      })
    }

    function Up(UU) {
      let {
        title: uU,
        tagRef: FU,
        job: tU,
        home: aU,
        sewers: gU
      } = UU;
      return (0, iU.jsxs)("div", {
        ref: FU,
        className: xU()("GreenvillePlaceTag", {
          Sewers: gU
        }),
        role: "status",
        children: [null !== uU.eyebrow && (0, iU.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: uU.eyebrow
        }), (0, iU.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: uU.name
        }), tU && (0, iU.jsx)(Fp, {
          job: tU
        }), aU && (0, iU.jsx)(ap, {
          home: aU
        })]
      })
    }

    function Fp(UU) {
      let {
        job: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)(), {
        level: tU,
        expInto: aU,
        expNeeded: gU
      } = uU, pU = 0 === gU;
      return (0, iU.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, iU.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, iU.jsx)(eU.e, {
            itemName: yt[uU.job],
            amount: 0
          })
        }), (0, iU.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: FU("greenvilleGame:levelShort", {
            level: tU
          })
        }), (0, iU.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": pU ? 100 : Math.round(aU / gU * 100),
          children: (0, iU.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${pU?1:Math.min(1,aU/gU)})`
            }
          })
        }), !pU && (0, iU.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Uu.g)(aU), "/", (0, Uu.g)(gU)]
        }), pU && (0, iU.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: FU("greenvilleGame:levelMax")
        }), null !== uU.status && (0, iU.jsx)(tp, {
          status: uU.status
        })]
      })
    }

    function tp(UU) {
      let {
        status: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      switch (uU.kind) {
        case "hudTier":
          return (0, iU.jsxs)("span", {
            className: xU()("GreenvillePlaceChip", {
              Locked: uU.locked
            }),
            children: [uU.locked && (0, iU.jsx)(vu.c, {
              name: "lock"
            }), FU(`greenvilleGame:${uU.tierKey}`)]
          });
        case "hudBay":
          return (0, iU.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [FU("greenvilleGame:demolitionBayObject", {
              material: FU(`greenvilleGame:${uU.materialKey}`),
              object: FU(`greenvilleGame:${uU.objectKey}`)
            }), (0, iU.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, iU.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${uU.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, iU.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: FU("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, iU.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: FU("greenvilleGame:farmGoldenChance", {
              percent: uU.goldenPercent
            })
          })
      }
    }

    function ap(UU) {
      let {
        home: uU
      } = UU;
      const {
        t: FU
      } = (0, ZU.C)();
      return uU.pvp || uU.parkour || !uU.visitorsAllowed ? (0, iU.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [uU.pvp && (0, iU.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: FU("greenvilleGame:houseChipPvp")
        }), uU.parkour && (0, iU.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: FU("greenvilleGame:houseChipParkour")
        }), !uU.visitorsAllowed && (0, iU.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, iU.jsx)(vu.c, {
            name: "lock"
          }), FU("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const gp = "greenvilleTutorialView",
      pp = "target",
      np = "home",
      Np = Wu.d + 1e4,
      dp = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function Ap(UU) {
      return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
    }
    class op {
      constructor(UU, uU, FU, tU, aU) {
        this.markers = UU, this.ao = uU, this.send = FU, this.celebrate = tU, this.nav = aU, this.view = dp, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = UU => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: UU
          })
        }, this.skip = UU => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: UU
          })
        }, this.hK = UU => {
          const uU = this.view.picker;
          null === uU || uU.movingIn || UU === this.getLatestHouse() || (this.tries.push(UU), this.set({
            ...this.view,
            picker: {
              ...uU,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const UU = this.view.picker;
          null === UU || UU.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Np), this.set({
            ...this.view,
            picker: {
              ...UU,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const UU = this.view.picker;
          null !== UU && this.set({
            ...this.view,
            picker: {
              ...UU,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const UU = this.view.picker;
          null !== UU && void 0 !== UU && UU.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...UU,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new xu(((UU, uU) => {
          FU({
            tutorialAction: "try",
            tutorialHouse: UU,
            greenvilleHouseTryRequestId: uU
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      ro(UU) {
        switch (UU[0]) {
          case "tutCard": {
            const [, uU, FU, tU, aU, gU, pU, nU, NU] = UU;
            this.setCard({
              kind: "step",
              owner: uU,
              lineKey: FU,
              byDevice: tU,
              count: aU,
              goal: gU,
              action: pU,
              target: nU && {
                x: nU[0],
                y: nU[1],
                z: nU[2],
                labelKey: nU[3]
              },
              skippable: NU
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: UU[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var uU;
            const [, FU, tU, aU] = UU, gU = this.view.picker;
            null !== aU && this.tries.takeAnswer(aU), this.confirmedHouse = tU, this.set({
              ...this.view,
              picker: {
                houses: FU.map((UU => {
                  let [uU, FU, tU] = UU;
                  return {
                    schemName: uU,
                    icon: FU,
                    titleKey: tU
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (uU = null === gU || void 0 === gU ? void 0 : gU.movingIn) && void 0 !== uU && uU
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
            this.celebrate(UU[1], UU[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: UU[1]
            })
        }
      }
      getTarget() {
        const UU = this.view.card;
        return "step" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? UU.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const UU = this.nav.getHomeGate(),
          uU = this.getTarget();
        return null === UU || uU && Math.hypot(uU.x - UU[0], uU.z - UU[1]) < 12 ? null : UU
      }
      frame(UU, uU) {
        if (this.markers.setRender(UU), !this.markers.hasMarkers()) return;
        const FU = this.getTarget();
        FU && this.markers.update(pp, FU.x, FU.y + 1, FU.z, uU);
        const tU = uU && this.getShownHome();
        tU && this.markers.update(np, tU[0], 2, tU[1], uU)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(UU) {
        Ap(UU) !== Ap(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: UU
        });
        const uU = this.getTarget();
        this.nav.setGoal(uU && {
          x: uU.x,
          z: uU.z
        })
      }
      set(UU) {
        this.view = UU, this.ao(UU)
      }
      press(UU) {
        const uU = JSON.stringify(UU);
        this.pressed.has(uU) || (this.pressed.set(uU, setTimeout((() => {
          this.pressed.delete(uU)
        }), 3e3)), this.send(UU))
      }
      forgetPresses() {
        for (const UU of this.pressed.values()) clearTimeout(UU);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var UU;
        return null !== (UU = this.tries.getPending().at(-1)) && void 0 !== UU ? UU : this.confirmedHouse
      }
    }
    const Wp = "GreenvilleHousePickerTitle";

    function Kp() {}

    function xp(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(gp, null);
      const FU = uU.getView().picker;
      return (0, iU.jsx)(hu.c, {
        show: null !== FU,
        forcePointerUnlock: null !== FU,
        close: Kp,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== FU && (0, iU.jsx)(Lp, {
          picker: FU,
          controller: uU
        })
      })
    }

    function Lp(UU) {
      let {
        picker: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Wp,
        children: [(0, iU.jsx)("h2", {
          id: Wp,
          className: "GreenvilleHousePickerTitle",
          children: tU("greenvilleGame:tutPickerTitle")
        }), (0, iU.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: uU.houses.map((UU => {
            let {
              schemName: aU,
              icon: gU,
              titleKey: pU
            } = UU;
            const nU = aU === uU.selected;
            return (0, iU.jsxs)("button", {
              type: "button",
              className: xU()("GreenvilleHousePickerHouse", {
                Selected: nU
              }),
              "aria-pressed": nU,
              disabled: uU.movingIn,
              "data-pad-default-focus": nU || void 0,
              onClick: () => {
                FU.hK(aU)
              },
              children: [(0, iU.jsx)("img", {
                src: `/textures/games/greenville/${gU}`,
                alt: "",
                draggable: !1
              }), (0, iU.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: tU(`greenvilleGame:${pU}`)
              })]
            }, aU)
          }))
        }), (0, iU.jsx)(iu.r, {
          className: "GreenvilleHousePickerMoveIn",
          loading: uU.movingIn,
          onClick: FU.moveIn,
          children: tU("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var ep = FU(41812);
    const bp = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function qp(UU) {
      let {
        controller: uU,
        hud: FU
      } = UU;
      (0, qU.h)(gp, null);
      const tU = uU.getView().card;
      return (0, iU.jsxs)(iU.Fragment, {
        children: ["step" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, iU.jsx)(Cp, {
          card: tU,
          controller: uU,
          hud: FU
        }), "jobs" === (null === tU || void 0 === tU ? void 0 : tU.kind) && (0, iU.jsx)(vp, {
          card: tU,
          controller: uU
        })]
      })
    }

    function Cp(UU) {
      let {
        card: uU,
        controller: FU,
        hud: tU
      } = UU;
      const {
        t: aU
      } = (0, ZU.C)(), {
        isTouchScreen: gU
      } = (0, JU.m)(["isTouchScreen"]);
      (0, qU.h)(dt, null);
      const pU = tU.getPlace(),
        nU = "hudJob" === (null === pU || void 0 === pU ? void 0 : pU.kind) && "quarry" === pU.place,
        NU = aU(`greenvilleGame:${uU.lineKey}${uU.byDevice&&gU?"Touch":""}`, {
          count: (0, Uu.g)(uU.count),
          goal: (0, Uu.g)(uU.goal),
          target: uU.target && aU(uU.target.labelKey)
        }),
        dU = uU.goal > 0,
        AU = "go" === uU.action && (0, iU.jsxs)(iu.r, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: FU.go,
          children: [aU("greenvilleGame:tutGo"), !gU && !nU && (0, iU.jsx)(SU.d, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, iU.jsxs)(sp, {
        heading: (0, iU.jsxs)(iU.Fragment, {
          children: [(0, iU.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: NU
          }), dU && (0, iU.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Uu.g)(Math.min(uU.count, uU.goal)), "/", (0, Uu.g)(uU.goal)]
          })]
        }),
        compactAction: AU,
        children: [dU && (0, iU.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, iU.jsx)("span", {
            style: {
              width: `${Math.min(100,100*uU.count/uU.goal)}%`
            }
          })
        }), (AU || uU.skippable) && (0, iU.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [AU, uU.skippable && (0, iU.jsx)(ip, {
            owner: uU.owner,
            controller: FU
          })]
        })]
      })
    }

    function vp(UU) {
      let {
        card: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsxs)(sp, {
        heading: (0, iU.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: tU("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, iU.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: uU.places.map((UU => (0, iU.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, iU.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, iU.jsx)(eU.e, {
                itemName: yt[bp[UU]],
                amount: 0
              })
            }), (0, iU.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: zt(tU, UU)
            }), (0, iU.jsx)(iu.r, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                FU.goTo(UU)
              },
              children: tU("greenvilleGame:tutGo")
            })]
          }, UU)))
        }), (0, iU.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, iU.jsx)(ip, {
            owner: "guide",
            controller: FU
          })
        })]
      })
    }

    function ip(UU) {
      let {
        owner: uU,
        controller: FU
      } = UU;
      const {
        t: tU
      } = (0, ZU.C)();
      return (0, iU.jsx)(iu.j, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          FU.skip(uU)
        },
        children: tU("guide" === uU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function sp(UU) {
      let {
        heading: uU,
        compactAction: FU,
        children: tU
      } = UU;
      const gU = (0, ep.g)(),
        [pU, nU] = (0, aU.useState)(!1),
        NU = gU && !pU;
      return (0, iU.jsxs)("div", {
        className: xU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: NU
        }),
        children: [(0, iU.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [gU && (0, iU.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": pU,
            ...(0, Cg.d)((() => {
              nU(!pU)
            }), "pointerup"),
            children: [uU, (0, iU.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: pU ? "\u25b4" : "\u25be"
            })]
          }), !gU && uU, NU && FU]
        }), !NU && tU]
      })
    }

    function Gp(UU) {
      let {
        controller: uU
      } = UU;
      (0, qU.h)(gp, null), (0, qU.h)(Ha, null);
      const {
        isTouchScreen: FU
      } = (0, JU.m)(["isTouchScreen"]), {
        t: tU
      } = (0, ZU.C)(), aU = uU.getTarget(), gU = uU.getShownHome();
      return null === aU && null === gU ? null : (0, iU.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== aU && (0, iU.jsx)(Wa, {
          bind: uU.markers.bindMarker(pp),
          look: "house",
          label: tU(aU.labelKey),
          extra: FU && (0, iU.jsx)(vu.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, iU.jsx)(vu.c, {
            name: "flag"
          })
        }), null !== gU && (0, iU.jsx)(Wa, {
          bind: uU.markers.bindMarker(np),
          look: "house",
          label: tU("greenvilleGame:tutMarkHome"),
          children: (0, iU.jsx)(vu.c, {
            name: "house"
          })
        })]
      })
    }
    const Pp = function(UU, uU, FU, tU) {
      let AU, {
        localPlayerId: KU
      } = tU;
      const xU = new It((UU => {
          gU.h.ao(rt, UU)
        })),
        LU = new WU((UU => {
          gU.h.ao(oU, UU)
        }), xU.holdFor),
        eU = {
          onGain: () => {
            AU.playSound(KU, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (UU, uU) => {
            AU.playSound(KU, "pickUp", .3, 1 + .5 * UU / Math.max(1, uU - 1))
          }
        },
        bU = [],
        qU = {
          open: UU => {
            for (const uU of bU) uU !== UU && uU.onMenuClosed();
            (0, NU.E)()
          },
          close: NU.l,
          dismiss: NU.o
        },
        CU = new vF((UU => {
          gU.h.ao(qF, UU)
        }), qU, ((UU, uU) => {
          AU.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: UU,
            greenvilleOreSellRequestId: uU
          })
        })),
        vU = new Cu((UU => {
          gU.h.ao(bu, UU)
        }), qU, ((UU, uU) => {
          AU.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: UU,
            greenvilleDemolitionPickRequestId: uU
          })
        })),
        iU = new Xu((UU => {
          gU.h.ao(Bu, UU)
        }), qU, ((UU, uU) => {
          AU.sendMessageToServer("greenvilleGaragePick", {
            garageCar: UU,
            greenvilleGaragePickRequestId: uU
          })
        })),
        sU = new Ht((UU => {
          gU.h.ao(lt, UU)
        })),
        GU = new ot((UU => {
          gU.h.ao(dt, UU)
        }), (UU => {
          gU.h.ao(At, UU)
        })),
        PU = new Ya(function(UU) {
          return "profIsland" === UU ? Pg : Gg
        }(FU), (UU => {
          gU.h.ao(Ta, UU)
        }), (UU => {
          gU.h.ao(Ha, UU)
        }), (UU => {
          gU.h.ao(ma, UU)
        })),
        hU = new qa((UU => {
          gU.h.ao(ea, UU)
        }), qU, PU);
      let EU = null,
        yU = null,
        cU = null;
      const zU = new Vu((UU => {
          gU.h.ao(wu, UU)
        }), (UU => {
          gU.h.ao(Yu, UU)
        }), qU, (UU => {
          AU.sendMessageToServer("greenvilleLumberAction", UU)
        })),
        JU = new MF((UU => {
          gU.h.ao(IF, UU)
        }), (UU => {
          gU.h.ao(kF, UU)
        }), qU, (UU => {
          AU.sendMessageToServer("greenvilleFarmAction", UU)
        })),
        SU = new jg((UU => {
          gU.h.ao(Sg, UU)
        }), qU, ((UU, uU, FU) => {
          AU.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: UU,
            smugglerSlot: uU,
            greenvilleSmuggleRequestId: FU
          })
        }), (() => {
          (0, pU.e)(AU, KU)
        }));
      bU.push(CU, vU, iU, zU, JU, SU, hU);
      let ZU = null,
        jU = null,
        QU = null;
      return {
        onCreate: UU => {
          AU = UU, PU.start(UU), EU = new La(sU), yU = new na(UU, sU), cU = new op(new dU.c(xa, "greenvilleGame:marketDistance"), (UU => {
            gU.h.ao(gp, UU)
          }), (uU => {
            UU.sendMessageToServer("greenvilleTutorialAction", uU)
          }), xU.celebrate, PU), ZU = (0, NU.O)((0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(wU, {
            controller: LU
          }), (0, aU.createElement)(Xt, {
            controller: xU
          }), (0, aU.createElement)(Aa, {
            market: sU,
            markers: EU
          }), (0, aU.createElement)(Gp, {
            controller: cU
          }), (0, aU.createElement)(xp, {
            controller: cU
          }), (0, aU.createElement)(Yt, {
            controller: sU
          }), (0, aU.createElement)(Dg, {
            controller: GU,
            nav: PU
          }), (0, aU.createElement)(yg, {
            controller: GU
          }), (0, aU.createElement)(Jt, {
            controller: GU
          }, (0, aU.createElement)(qp, {
            controller: cU,
            hud: GU
          }), (0, aU.createElement)(du, {
            sounds: eU
          }), (0, aU.createElement)(vg, {
            controller: PU,
            onOpen: hU.open
          }), (0, aU.createElement)(Nt, {
            controller: JU
          }), (0, aU.createElement)(Dt, {
            controller: sU
          }), (0, aU.createElement)(bF, {
            controller: zU
          })), (0, aU.createElement)(zg, {
            controller: GU
          })), {
            content: (0, aU.createElement)(aU.Fragment, null, (0, aU.createElement)(PF, {
              controller: CU
            }), (0, aU.createElement)(ku, {
              controller: vU
            }), (0, aU.createElement)(lu, {
              controller: iU
            }), (0, aU.createElement)(eF, {
              controller: zU
            }), (0, aU.createElement)(pt, {
              controller: JU
            }), (0, aU.createElement)(Rg, {
              controller: SU
            }), (0, aU.createElement)(bg, {
              controller: hU,
              nav: PU
            })),
            onClose: () => {
              for (const UU of bU) UU.onMenuClosed()
            }
          }), jU = (0, NU.J)(hU.open), QU = (0, nU.q)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: hU.open
          })
        },
        onClose: () => {
          ZU(), jU(), QU(), PU.dispose(), xU.dispose(), LU.dispose(), CU.dropPresses(), vU.dropPresses(), iU.dropPresses(), EU.waypoints.dispose(), yU.dispose(), zU.dropPresses(), JU.dropPresses(), cU.dispose(), SU.dropPresses()
        },
        onAfterRender: (UU, uU) => {
          const FU = AU.getPositionView(KU);
          EU.frame(uU, FU), yU.frame(), cU.frame(uU, FU), PU.frame(uU, FU, AU.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (UU, uU) => {
          "greenvilleBackpack" === UU ? LU.ro(uU) : "greenvilleOreBuyer" === UU ? CU.ro(uU) : "greenvilleLumberMill" === UU ? zU.ro(uU) : "greenvilleDemolition" === UU ? vU.ro(uU) : "greenvilleGarage" === UU ? iU.ro(uU) : "greenvilleFarmBoard" === UU ? JU.ro(uU) : "greenvilleSmuggler" === UU ? SU.ro(uU) : "greenvilleMarket" === UU ? sU.ro(uU) : "greenvilleHud" === UU ? GU.ro(uU) : "greenvilleLevelUp" === UU ? xU.ro(uU) : "greenvillePlots" === UU ? PU.ro(uU) : "greenvilleMapMarkers" === UU ? PU.receiveMarkers(uU) : "greenvilleTutorial" === UU && cU.ro(uU)
        }
      }
    }
  },
  42962: (UU, uU, FU) => {
    function tU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    FU.d(uU, {
      e: () => tU
    })
  },
  42975: (UU, uU, FU) => {
    FU.d(uU, {
      e: () => nU,
      g: () => pU
    });
    var tU = FU(11314);
    const aU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      gU = [150, 150, 150],
      pU = -2147483648;
    class nU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var uU, FU, pU, nU, NU;
        const dU = this.byId.get(UU);
        if (void 0 !== dU) return dU;
        const AU = null !== (uU = null === (FU = tU.j[UU]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : "",
          oU = AU.split("|")[0],
          WU = null !== (pU = this.averages[AU]) && void 0 !== pU ? pU : this.averages[oU],
          KU = null !== (nU = null !== (NU = null === WU || void 0 === WU ? void 0 : WU[0]) && void 0 !== NU ? NU : aU[oU]) && void 0 !== nU ? nU : 0 === (null === WU || void 0 === WU ? void 0 : WU.length) ? null : gU;
        return this.byId.set(UU, KU), KU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let uU = 1; uU < 65536; uU++) void 0 !== tU.j[uU] && null !== this.get(uU) && (UU[uU] = 1);
        return UU
      }
      drawPixel(UU, uU, FU, tU, aU, gU) {
        const nU = function(UU, uU, FU) {
            const tU = UU - uU + (UU - FU);
            return Math.max(.65, Math.min(1.2, .97 + .055 * tU))
          }(tU, aU === pU ? tU : aU, gU === pU ? tU : gU),
          NU = this.get(FU);
        UU[uU] = NU[0] * nU, UU[uU + 1] = NU[1] * nU, UU[uU + 2] = NU[2] * nU, UU[uU + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);