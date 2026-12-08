export const id = 248;
export const ids = [248];
export const modules = {
  37164: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP,
      h: () => SP,
      k: () => sP
    });
    var AP = RP(71);
    const fP = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(PP) {
        var JP;
        return null !== (JP = this.inFlight.get(PP)) && void 0 !== JP ? JP : 0
      }
      setInFlight(PP, JP) {
        this.getInFlight(PP) !== JP && (this.inFlight.set(PP, JP), this.notify())
      }
      subscribe(PP) {
        return this.listeners.add(PP), () => {
          this.listeners.delete(PP)
        }
      }
      getLanding(PP) {
        var JP, RP;
        return null !== (JP = null === (RP = this.landings.get(PP)) || void 0 === RP ? void 0 : RP.at(-1)) && void 0 !== JP ? JP : null
      }
      hasLanding(PP, JP) {
        var RP, AP;
        return null !== (RP = null === (AP = this.landings.get(PP)) || void 0 === AP ? void 0 : AP.includes(JP)) && void 0 !== RP && RP
      }
      addLanding(PP, JP) {
        var RP;
        const AP = null !== (RP = this.landings.get(PP)) && void 0 !== RP ? RP : [];
        return this.landings.set(PP, [...AP, JP]), this.notify(), () => {
          this.landings.set(PP, this.landings.get(PP).filter((PP => PP !== JP))), this.notify()
        }
      }
      notify() {
        for (const PP of this.listeners) PP()
      }
    };

    function sP(PP, JP) {
      const [RP, sP] = (0, AP.useState)((() => fP.getInFlight(PP)));
      return (0, AP.useLayoutEffect)((() => {
        const JP = () => {
          sP(fP.getInFlight(PP))
        };
        return JP(), fP.subscribe(JP)
      }), [PP]), Math.max(0, JP - RP)
    }

    function SP(PP, JP) {
      let RP = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, AP.useLayoutEffect)((() => {
        if (RP) return fP.addLanding(PP, JP.current)
      }), [PP, JP, RP])
    }
  },
  43649: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => fP
    });
    var AP = RP(43656);
    async function fP() {
      const {
        averageColors: PP
      } = await RP.e(263).then((() => RP(37343)));
      return new AP.e(PP)
    }
  },
  43627: (PP, JP, RP) => {
    RP.d(JP, {
      c: () => lP
    });
    var AP = RP(40554),
      fP = RP(1442),
      sP = RP(1486),
      SP = RP(42437),
      GP = RP(42497);
    class lP {
      constructor(PP, JP) {
        var RP;
        this.classes = PP, this.distanceKey = JP, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Yy = !1, this.ZH = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.ZH), null === (RP = window.visualViewport) || void 0 === RP || RP.addEventListener("resize", this.ZH)
      }
      bindMarker(PP) {
        const JP = this.refs.get(PP);
        if (JP) return JP;
        const RP = JP => {
          var AP;
          null === (AP = this.markers.get(PP)) || void 0 === AP || AP.stopObserving(), this.markers.delete(PP), JP && !this.Yy ? (this.markers.set(PP, this.mount(JP)), this.refs.set(PP, RP)) : this.refs.delete(PP)
        };
        return this.refs.set(PP, RP), RP
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(PP) {
        this.render = PP
      }
      update(PP, JP, RP, AP, fP) {
        const sP = this.markers.get(PP);
        sP && (sP.target ??= [0, 0, 0], sP.target[0] = JP, sP.target[1] = RP, sP.target[2] = AP, this.place(sP), this.Es(sP, fP && Math.hypot(JP - fP[0], RP - fP[1], AP - fP[2])))
      }
      toggleClass(PP, JP, RP) {
        var AP;
        null === (AP = this.markers.get(PP)) || void 0 === AP || AP.root.classList.toggle(JP, RP)
      }
      dispose() {
        var PP;
        this.Yy = !0, window.removeEventListener("resize", this.ZH), null === (PP = window.visualViewport) || void 0 === PP || PP.removeEventListener("resize", this.ZH);
        for (const JP of this.markers.values()) JP.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(PP) {
        const {
          render: JP,
          viewport: RP
        } = this;
        if (!JP || !PP.target) return;
        const AP = (50 - JP.screenBandPct.y) / 100 * RP.height,
          fP = {
            x: PP.halfSize.width + 8,
            top: PP.halfSize.height + 8,
            bottom: PP.halfSize.height + PP.labelsBelow + AP
          },
          sP = JP.projectWorldPosToViewport(PP.target),
          lP = null !== sP && void 0 !== sP ? sP : JP.projectWorldPosToScreenPos(PP.target),
          wP = (0, GP.b)({
            x: lP.x,
            y: lP.y,
            text: sP
          }, fP, RP);
        (0, SP.b)(PP.root, Math.round(100 * wP.x) / 100, Math.round(100 * wP.y) / 100)
      }
      Es(PP, JP) {
        if (null === JP) return void(null !== PP.metres && (PP.metres = null, PP.distance.textContent = ""));
        const RP = Date.now();
        (null === PP.metres || (0, AP.c)(JP, PP.metres, PP.metresShownAt)) && (PP.metres = Math.round(JP), PP.metresShownAt = RP, PP.distance.textContent = (0, fP.x)(sP.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(PP.metres)
        }))
      }
      mount(PP) {
        const JP = {
            root: PP,
            distance: PP.querySelector(`.${this.classes.distance}`),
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
          RP = PP.querySelector(`.${this.classes.labels}`),
          AP = new ResizeObserver((() => {
            JP.halfSize = {
              width: Math.max(PP.offsetWidth, RP.offsetWidth) / 2,
              height: PP.offsetHeight / 2
            }, JP.labelsBelow = RP.offsetTop + RP.offsetHeight - PP.offsetHeight, this.place(JP)
          }));
        return AP.observe(PP, {
          box: "border-box"
        }), AP.observe(RP, {
          box: "border-box"
        }), JP.stopObserving = () => {
          AP.disconnect()
        }, JP
      }
    }
  },
  43637: (PP, JP, RP) => {
    RP.r(JP), RP.d(JP, {
      default: () => ES
    });
    const AP = ["market", "demolition", "mining", "woodcutting", "farming"];
    var fP = RP(71),
      sP = RP(23),
      SP = RP(42657),
      GP = RP(3904),
      lP = RP(3902),
      wP = RP(43627),
      IP = RP(4500);
    const gP = "greenvilleBackpackView";
    class jP {
      constructor(PP, JP) {
        this.lg = PP, this.onCentredBurst = JP, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Xg(PP) {
        if ("hide" === PP[0]) this.view = null;
        else if ("show" === PP[0]) {
          var JP, RP;
          const [, AP, fP, sP, SP] = PP;
          this.view = {
            bag: AP,
            capacity: fP,
            shardsPerItem: sP,
            pile: SP.flatMap((PP => {
              let [JP, RP] = PP;
              return Array(RP).fill(JP)
            })),
            total: SP.reduce(((PP, JP) => {
              let [, RP] = JP;
              return PP + RP
            }), 0),
            contents: SP,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (JP = null === (RP = this.view) || void 0 === RP ? void 0 : RP.unload) && void 0 !== JP ? JP : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${PP[0]} with no backpack shown`);
          if ("unload" === PP[0]) {
            const JP = this.view.total >= this.view.capacity && !(0, IP.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: PP[1],
                bursting: JP
              }
            }, JP && this.startBurst()
          } else {
            var AP, fP;
            const JP = PP[1],
              RP = this.view.contents.find((PP => {
                let [RP] = PP;
                return RP === JP
              })),
              sP = this.view.contents.filter((PP => {
                let [RP] = PP;
                return RP !== JP
              })),
              SP = null !== (AP = null === RP || void 0 === RP ? void 0 : RP[1]) && void 0 !== AP ? AP : 0,
              GP = null !== (fP = null === RP || void 0 === RP ? void 0 : RP[2]) && void 0 !== fP ? fP : 0;
            "shard" === PP[0] ? this.view = {
              ...this.view,
              contents: [...sP, [JP, SP, GP + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...sP, [JP, SP + 1, 0]],
              pile: [...this.view.pile, JP],
              arrival: {
                item: JP,
                token: ++this.arrivalToken,
                fromShards: GP > 0
              }
            }
          }
        }
        this.lg(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var PP;
          this.burstTimer = null;
          const JP = null === (PP = this.view) || void 0 === PP ? void 0 : PP.unload;
          JP && (this.view = {
            ...this.view,
            unload: {
              ...JP,
              bursting: !1
            }
          }, this.lg(this.view))
        }), 900)
      }
    }
    var vP = RP(1337),
      yP = RP.n(vP),
      zP = RP(40473),
      pP = RP(2537),
      xP = RP(4739),
      LP = RP(1781);
    const HP = RP.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const ZP = RP.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var nP = RP(1536);
    const DP = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: HP,
          front: ZP
        }
      },
      TP = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      hP = (0, fP.forwardRef)((function(PP, JP) {
        let {
          bag: RP,
          contents: AP,
          pile: fP,
          capacity: sP,
          full: SP,
          children: GP
        } = PP;
        const lP = DP[RP];
        return (0, nP.jsxs)("div", {
          ref: JP,
          className: yP()("GreenvilleBackpackBag", lP.className, {
            Full: SP
          }),
          children: [GP, (0, nP.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: lP.back,
            alt: "",
            draggable: !1
          }), "rucksack" === RP && (0, nP.jsx)(YP, {
            contents: AP,
            capacity: sP
          }), "basket" === RP && (0, nP.jsx)(iP, {
            pile: fP
          }), null !== lP.front && (0, nP.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: lP.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function aP() {
      for (const {
          back: PP,
          front: JP
        }
        of Object.values(DP))
        for (const RP of null === JP ? [PP] : [PP, JP]) {
          const PP = new Image;
          PP.src = RP, PP.decode().catch((PP => {
            console.error("[greenville] bag art failed to load", RP, PP)
          }))
        }
    }

    function YP(PP) {
      let {
        contents: JP,
        capacity: RP
      } = PP;
      const AP = [...JP].sort(((PP, JP) => {
        let [RP] = PP, [AP] = JP;
        return RP.localeCompare(AP)
      }));
      let fP = 0;
      return (0, nP.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: AP.map((PP => {
          let [JP, AP] = PP;
          const sP = Math.min(1 - fP, AP / RP),
            SP = (0, nP.jsx)(WP, {
              item: JP,
              below: fP,
              share: sP
            }, JP);
          return fP += sP, SP
        }))
      })
    }

    function iP(PP) {
      let {
        pile: JP
      } = PP;
      return (0, nP.jsx)(nP.Fragment, {
        children: JP.map(((PP, JP) => {
          const [RP, AP, fP] = TP[JP];
          return (0, nP.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${RP}%`,
              top: `${AP}%`,
              rotate: `${fP}deg`
            },
            children: (0, nP.jsx)(pP.d, {
              itemName: PP,
              amount: 0
            })
          }, JP)
        }))
      })
    }
    const WP = (0, fP.memo)((function(PP) {
      let {
        item: JP,
        below: RP,
        share: AP
      } = PP;
      return (0, nP.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${RP})`,
          height: `calc(var(--rise) * ${AP} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((PP, RP) => (0, nP.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, nP.jsx)(pP.d, {
            itemName: JP,
            amount: 0
          })
        }, RP)))
      })
    }));
    var mP = RP(93),
      OP = RP(16),
      rP = RP(2367),
      XP = RP(1442);
    const oP = [{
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

    function NP(PP, JP) {
      const RP = PP.getBoundingClientRect(),
        AP = JP.left + JP.width / 2 - (RP.left + RP.width / 2);
      return PP.animate([{
        transform: `translate(${AP}px, ${JP.bottom-RP.bottom}px) scale(${JP.width/RP.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function cP(PP) {
      let {
        view: JP,
        bursting: RP,
        leaving: AP,
        bagRef: sP,
        cornerBag: SP,
        leftFrom: GP
      } = PP;
      const {
        t: lP
      } = (0, XP.A)(), {
        isTouchScreen: wP
      } = (0, OP.q)(["isTouchScreen"]), gP = (0, fP.useRef)(null), jP = (0, fP.useRef)(RP).current;
      return (0, fP.useLayoutEffect)((() => {
        const PP = gP.current,
          JP = jP || (0, IP.b)() ? null : NP(PP, SP.current.getBoundingClientRect());
        return () => {
          GP.current = PP.getBoundingClientRect(), null === JP || void 0 === JP || JP.cancel()
        }
      }), [jP, SP, GP]), (0, fP.useLayoutEffect)((() => {
        if (!RP || (0, IP.b)()) return;
        const PP = sP.current.animate(oP, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          PP.cancel()
        }
      }), [RP, sP]), (0, mP.createPortal)((0, nP.jsxs)("div", {
        className: yP()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === JP.bag,
          Bursting: RP,
          Leaving: AP
        }),
        role: "status",
        children: [(0, nP.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: lP("basket" === JP.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, nP.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, nP.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, nP.jsx)("div", {
            ref: gP,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, nP.jsx)(hP, {
              ref: sP,
              bag: JP.bag,
              contents: JP.contents,
              pile: JP.pile,
              capacity: JP.capacity,
              full: !RP
            })
          })]
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === JP.bag && lP("greenvilleGame:basketReturnClerk"), "rucksack" === JP.bag && wP && lP("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === JP.bag && !wP && (0, nP.jsxs)(nP.Fragment, {
            children: [(0, nP.jsx)(rP.b, {
              noaAction: "SpecialAction2"
            }), lP("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var FP = RP(2404),
      kP = RP(43639);
    const qP = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let eP = 1;

    function dP(PP) {
      let {
        x: JP,
        y: RP
      } = PP;
      return {
        x: Math.min(Math.max(JP, 32), window.innerWidth - 32),
        y: Math.min(Math.max(RP, 32), window.innerHeight - 32)
      }
    }

    function KP(PP) {
      let {
        unload: JP,
        from: RP
      } = PP;
      const AP = (0, xP.d)(),
        [sP, SP] = (0, fP.useState)([]),
        [GP, lP] = (0, fP.useState)([]),
        wP = (0, fP.useRef)(null),
        gP = (0, fP.useRef)(null === JP || void 0 === JP ? void 0 : JP.token);
      (0, fP.useLayoutEffect)((() => {
        if (null !== JP && JP.token !== gP.current && (gP.current = JP.token, !AP && !(0, IP.b)())) {
          const PP = function(PP, JP) {
            const RP = Math.max(1, Math.min(4, Math.floor(14 / PP.items.length))),
              AP = [];
            for (const [sP, SP] of PP.items) {
              const PP = Math.min(SP, RP);
              for (let JP = 0; JP < PP; JP++) AP.push({
                item: sP,
                gain: JP === PP - 1 ? SP : null
              })
            }
            const fP = {
              x: JP.left + JP.width / 2,
              y: JP.top + .55 * JP.height
            };
            return AP.map(((PP, RP) => {
              let {
                item: sP,
                gain: SP
              } = PP;
              const GP = (240 * (RP + .5) / AP.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                lP = JP.height * (.6 + .35 * Math.random());
              return {
                id: eP++,
                item: sP,
                order: RP,
                from: fP,
                burstTo: dP({
                  x: fP.x + Math.cos(GP) * lP,
                  y: fP.y + Math.sin(GP) * lP
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: SP
              }
            }))
          }(JP, RP.current.getBoundingClientRect());
          SP((JP => [...JP, ...PP]))
        }
      }), [JP]), (0, fP.useEffect)((() => () => {
        var PP;
        null === (PP = wP.current) || void 0 === PP || PP.cancel()
      }), []);
      const jP = (0, fP.useCallback)(((PP, JP) => {
          var RP;
          null !== JP && void 0 !== JP && JP.slot && (null === (RP = wP.current) || void 0 === RP || RP.cancel(), wP.current = JP.element.animate(qP, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== JP && null !== PP.gain) {
            const RP = JP.element.getBoundingClientRect(),
              AP = {
                id: PP.id,
                item: PP.item,
                count: PP.gain,
                at: {
                  x: RP.left + RP.width / 2,
                  y: RP.top
                }
              };
            lP((PP => [...PP, AP]))
          }
          SP((JP => JP.filter((JP => JP.id !== PP.id))))
        }), []),
        vP = (0, fP.useCallback)((PP => {
          lP((JP => JP.filter((JP => JP.id !== PP))))
        }), []);
      return (0, mP.createPortal)((0, nP.jsxs)(nP.Fragment, {
        children: [sP.map((PP => (0, nP.jsx)(QP, {
          flight: PP,
          onLanded: jP
        }, PP.id))), GP.map((PP => (0, nP.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: PP.at.x,
            top: PP.at.y
          },
          onAnimationEnd: () => {
            vP(PP.id)
          },
          children: ["+", PP.count, (0, nP.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, nP.jsx)(pP.d, {
              itemName: PP.item,
              amount: 0
            })
          })]
        }, PP.id)))]
      }), document.body)
    }

    function BP(PP, JP, RP) {
      let {
        x: AP,
        y: fP
      } = PP;
      return `translate(${AP}px, ${fP}px) scale(${JP}) rotate(${RP}deg)`
    }

    function QP(PP) {
      let {
        flight: JP,
        onLanded: RP
      } = PP;
      const AP = (0, fP.useRef)(null);
      return (0, fP.useEffect)((() => {
        const {
          from: PP,
          burstTo: fP,
          spinDeg: sP,
          order: SP
        } = JP, GP = AP.current, lP = GP.animate([{
          transform: BP(PP, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: BP(fP, 1.3, sP),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * SP,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let wP = null;
        return lP.onfinish = () => {
          const PP = function(PP) {
            const JP = FP.gameBridge.latest("hotbar").items.findIndex((JP => (null === JP || void 0 === JP ? void 0 : JP.name) === PP)),
              RP = -1 === JP ? null : (0, kP.c)(JP);
            if (null !== RP) return {
              element: RP,
              slot: !0
            };
            const AP = document.querySelector(".HotBar");
            return null === AP ? null : {
              element: AP,
              slot: !1
            }
          }(JP.item);
          if (null === PP) return void RP(JP, null);
          const AP = PP.element.getBoundingClientRect();
          wP = GP.animate([{
            transform: BP(fP, 1.3, sP),
            easing: "ease-out"
          }, {
            transform: BP({
              x: fP.x,
              y: fP.y - 24
            }, 1.4, 1.1 * sP),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: BP({
              x: AP.left + AP.width / 2,
              y: AP.top + AP.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * SP,
            fill: "both"
          }), wP.onfinish = () => {
            RP(JP, PP)
          }
        }, () => {
          lP.onfinish = null, lP.cancel(), null !== wP && (wP.onfinish = null, wP.cancel())
        }
      }), [JP, RP]), (0, nP.jsx)("div", {
        ref: AP,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, nP.jsx)(pP.d, {
          itemName: JP.item,
          amount: 0
        })
      })
    }
    const CP = 1800,
      MP = [{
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
      UP = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let tP = 1;

    function bP(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(gP, null), (0, fP.useEffect)(aP, []);
      const RP = JP.getView();
      return null === RP ? null : (0, nP.jsx)(zP.f, {
        placement: "bottomLeft",
        children: (0, nP.jsx)(VP, {
          view: RP
        })
      })
    }

    function VP(PP) {
      let {
        view: JP
      } = PP;
      const RP = (0, xP.d)(),
        [AP, sP] = (0, fP.useState)([]),
        SP = (0, fP.useRef)(null),
        GP = (0, fP.useRef)(null),
        lP = (0, fP.useRef)(null),
        wP = (0, fP.useRef)(null),
        gP = (0, fP.useRef)([]),
        jP = (0, fP.useRef)({
          arrival: JP.arrival,
          showToken: JP.showToken
        }),
        {
          arrival: vP,
          showToken: zP,
          unload: LP
        } = JP,
        HP = null !== LP && LP.bursting;
      (0, fP.useLayoutEffect)((() => {
        var PP;
        if (zP !== jP.current.showToken) sP([]);
        else if (null !== vP && vP.token !== (null === (PP = jP.current.arrival) || void 0 === PP ? void 0 : PP.token) && !(0, IP.b)()) {
          const PP = {
            id: tP++,
            item: vP.item,
            fromShards: vP.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          sP((JP => JP.length < 6 ? [...JP, PP] : JP))
        }
        jP.current = {
          arrival: vP,
          showToken: zP
        }
      }), [vP, zP]), (0, fP.useEffect)((() => () => {
        for (const PP of gP.current) PP.cancel()
      }), []);
      const ZP = (0, fP.useCallback)((() => {
          for (const PP of gP.current) PP.cancel();
          gP.current = [SP.current.animate(MP, {
            duration: 300,
            easing: "ease-out"
          }), wP.current.animate(UP, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        DP = (0, fP.useCallback)((PP => {
          sP((JP => JP.filter((JP => JP.id !== PP)))), ZP()
        }), [ZP]),
        TP = JP.total - AP.length,
        aP = TP >= JP.capacity,
        YP = function(PP) {
          const [JP, RP] = (0, fP.useState)(null);
          return (0, fP.useLayoutEffect)((() => {
            if (!PP) return void RP(null);
            RP("shown");
            const JP = window.setTimeout((() => {
                RP("leaving")
              }), CP),
              AP = window.setTimeout((() => {
                RP(null)
              }), 2050);
            return () => {
              window.clearTimeout(JP), window.clearTimeout(AP)
            }
          }), [PP]), JP
        }("basket" === JP.bag && aP),
        iP = !RP && ("basket" === JP.bag ? null !== YP : aP || HP);
      (0, fP.useLayoutEffect)((() => {
        const PP = lP.current;
        if (iP || null === PP) return;
        if (lP.current = null, (0, IP.b)()) return;
        const JP = NP(SP.current, PP);
        return () => {
          JP.cancel()
        }
      }), [iP]);
      const WP = JP.contents.map((PP => {
          let [RP, fP, sP] = PP;
          const SP = AP.filter((PP => PP.item === RP)),
            GP = SP.some((PP => PP.fromShards));
          return [RP, fP - SP.length, GP ? JP.shardsPerItem : sP]
        })),
        mP = WP.filter((PP => {
          let [, JP, RP] = PP;
          return JP > 0 || RP > 0
        })).reverse().slice(0, 4);
      return (0, nP.jsxs)("div", {
        className: yP()("GreenvilleBackpack", {
          Basket: "basket" === JP.bag,
          Away: iP
        }),
        children: [(0, nP.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, nP.jsx)("span", {
            ref: wP,
            className: yP()("GreenvilleBackpackTotal", {
              Full: aP
            }),
            children: TP
          }), (0, nP.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", JP.capacity]
          })]
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, nP.jsx)(hP, {
            ref: SP,
            bag: JP.bag,
            contents: WP,
            pile: JP.pile.slice(0, JP.pile.length - AP.length),
            capacity: JP.capacity,
            full: aP,
            children: AP.map((PP => (0, nP.jsx)(uP, {
              drop: PP,
              onLanded: DP
            }, PP.id)))
          }), iP && (0, nP.jsx)(cP, {
            view: JP,
            bursting: HP,
            leaving: "leaving" === YP,
            bagRef: GP,
            cornerBag: SP,
            leftFrom: lP
          }), (0, nP.jsx)(KP, {
            unload: LP,
            from: iP ? GP : SP
          }), (0, nP.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: mP.length > 0 && (0, nP.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: mP.map((PP => {
                let [RP, AP, fP] = PP;
                return (0, nP.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, nP.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, nP.jsx)(pP.d, {
                      itemName: RP,
                      amount: 0
                    })
                  }), AP > 0 && (0, nP.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", AP]
                  }), fP > 0 && (0, nP.jsx)(EP, {
                    shards: fP,
                    shardsPerItem: JP.shardsPerItem
                  })]
                }, RP)
              }))
            })
          })]
        })]
      })
    }

    function EP(PP) {
      let {
        shards: JP,
        shardsPerItem: RP
      } = PP;
      return (0, nP.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: RP
        }, ((PP, RP) => (0, nP.jsx)("span", {
          className: yP()("GreenvilleBackpackShard", {
            Filled: RP < JP
          })
        }, RP)))
      })
    }

    function uP(PP) {
      let {
        drop: JP,
        onLanded: RP
      } = PP;
      const AP = (0, fP.useRef)(null);
      return (0, fP.useLayoutEffect)((() => {
        const {
          driftEm: PP,
          spinDeg: fP
        } = JP, sP = AP.current.animate([{
          transform: `translate(${PP}em, -3.2em) rotate(${fP}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*PP}em, -2.4em) rotate(${.7*fP}deg) scale(1.1)`,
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
        return sP.onfinish = () => {
          RP(JP.id)
        }, () => {
          sP.onfinish = null, sP.cancel()
        }
      }), [JP, RP]), (0, nP.jsx)("div", {
        ref: AP,
        className: "GreenvilleBackpackFalling",
        children: (0, nP.jsx)(pP.d, {
          itemName: JP.item,
          amount: 0
        })
      })
    }
    var PJ = RP(37178),
      JJ = RP(3867),
      RJ = RP(37164);
    const AJ = "gold",
      fJ = "Gold Coin";

    function sJ() {
      var PP, JP;
      return null !== (PP = null === (JP = (0, JJ.j)("currencyAmounts")) || void 0 === JP ? void 0 : JP[AJ].amount) && void 0 !== PP ? PP : 0
    }
    const SJ = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      GJ = [{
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
    let lJ = 1;

    function wJ(PP) {
      var JP;
      let {
        sounds: RP
      } = PP;
      const AP = null === (JP = (0, JJ.j)("currencyAmounts")) || void 0 === JP ? void 0 : JP[AJ];
      return !AP || AP.hidden ? null : (0, nP.jsx)(IJ, {
        gold: AP.amount,
        sounds: RP
      })
    }

    function IJ(PP) {
      let {
        gold: JP,
        sounds: RP
      } = PP;
      const AP = (0, xP.d)(),
        [sP, SP] = (0, fP.useState)([]),
        GP = (0, fP.useRef)(null),
        lP = (0, fP.useRef)(null),
        wP = (0, fP.useRef)(null),
        gP = (0, fP.useRef)(null),
        jP = (0, fP.useRef)(JP);
      (0, fP.useLayoutEffect)((() => {
        const PP = JP - jP.current;
        if (jP.current = JP, !(PP <= 0) && (RP.onGain(), !AP && !(0, IP.b)())) {
          const JP = function(PP) {
            const JP = Math.max(1, Math.min(8, Math.floor(PP))),
              RP = Math.floor(PP / JP),
              AP = [];
            for (let fP = 0; fP < JP; fP++) {
              const sP = -Math.PI / 2 + (1 === JP ? 0 : 2.4 * (fP / (JP - 1) - .5)) + .3 * (Math.random() - .5),
                SP = 40 + 35 * Math.random();
              AP.push({
                id: lJ++,
                burst: {
                  x: Math.cos(sP) * SP,
                  y: Math.sin(sP) * SP
                },
                gold: fP === JP - 1 ? PP - RP * (JP - 1) : RP,
                delayMs: 45 * fP,
                step: fP,
                steps: JP
              })
            }
            return AP
          }(PP);
          SP((PP => [...PP, ...JP.slice(0, Math.max(0, 24 - PP.length))]))
        }
      }), [JP]), (0, fP.useEffect)((() => () => {
        var PP;
        null === (PP = wP.current) || void 0 === PP || PP.cancel()
      }), []), (0, fP.useLayoutEffect)((() => () => {
        RJ.d.setInFlight(AJ, 0)
      }), []);
      const vP = (0, fP.useCallback)(((PP, JP) => {
          gP.current = JP, RP.onCoinLanded(PP.step, PP.steps), SP((JP => JP.filter((JP => {
            let {
              id: RP
            } = JP;
            return RP !== PP.id
          }))))
        }), [RP]),
        yP = sP.length,
        zP = (0, fP.useRef)(yP);
      (0, fP.useEffect)((() => {
        var PP, JP;
        yP < zP.current && (null === (PP = wP.current) || void 0 === PP || PP.cancel(), wP.current = (null !== (JP = gP.current) && void 0 !== JP ? JP : GP.current).animate(0 === yP ? GJ : SJ, {
          duration: 0 === yP ? 380 : 160,
          easing: "ease-out"
        }));
        zP.current = yP
      }), [yP]);
      const LP = sP.reduce(((PP, JP) => PP + JP.gold), 0);
      return (0, fP.useLayoutEffect)((() => {
        RJ.d.setInFlight(AJ, LP)
      }), [LP]), (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, nP.jsxs)("div", {
            ref: GP,
            className: "GreenvilleGoldPurseBody",
            children: [(0, nP.jsx)("span", {
              ref: lP,
              className: "GreenvilleGoldPurseIcon",
              children: (0, nP.jsx)(pP.d, {
                itemName: fJ,
                amount: 0
              })
            }), (0, nP.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, PJ.c)(Math.max(0, JP - LP))
            })]
          })
        }), (0, mP.createPortal)(sP.map((PP => (0, nP.jsx)(gJ, {
          coin: PP,
          target: lP,
          onLanded: vP
        }, PP.id))), document.body)]
      })
    }

    function gJ(PP) {
      let {
        coin: JP,
        target: RP,
        onLanded: AP
      } = PP;
      const sP = (0, fP.useRef)(null),
        [SP] = (0, fP.useState)((() => RJ.d.getLanding(AJ))),
        [GP, lP] = (0, fP.useState)(null !== SP);
      return (0, fP.useEffect)((() => {
        const PP = (null !== SP && void 0 !== SP ? SP : RP.current).getBoundingClientRect(),
          {
            burst: fP
          } = JP,
          GP = window.innerWidth / 2,
          wP = window.innerHeight / 2,
          IP = PP.left + PP.width / 2,
          gP = PP.top + PP.height / 2,
          jP = sP.current.animate([{
            transform: `translate(${GP}px, ${wP}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${GP+.7*fP.x}px, ${wP+.7*fP.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${GP+fP.x}px, ${wP+fP.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${GP+fP.x}px, ${wP+fP.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${IP}px, ${gP}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: JP.delayMs,
            fill: "both"
          });
        let vP = jP;
        vP.onfinish = () => {
          AP(JP, SP)
        };
        const yP = RJ.d.subscribe((() => {
          var PP;
          if (null === SP || vP !== jP || RJ.d.hasLanding(AJ, SP)) return;
          const fP = RP.current.getBoundingClientRect();
          jP.commitStyles(), vP = sP.current.animate([{
            transform: `translate(${fP.left+fP.width/2}px, ${fP.top+fP.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + JP.delayMs - Number(null !== (PP = jP.currentTime) && void 0 !== PP ? PP : 0)),
            easing: "ease-in",
            fill: "both"
          }), vP.onfinish = () => {
            AP(JP, null)
          }, jP.onfinish = null, jP.cancel(), lP(!1)
        }));
        return () => {
          yP(), vP.onfinish = null, vP.cancel()
        }
      }), [JP, RP, SP, AP]), (0, nP.jsx)("div", {
        ref: sP,
        className: yP()("GreenvilleGoldCoin", {
          IntoMenu: GP
        }),
        children: (0, nP.jsx)(pP.d, {
          itemName: fJ,
          amount: 0
        })
      })
    }
    var jJ = RP(42420);
    class vJ {
      constructor(PP) {
        this.onTimedOut = PP, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let PP = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : jJ.b;
        this.timer ??= setTimeout(this.onTimeout, PP)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class yJ {
      constructor(PP, JP) {
        this.send = PP, this.onAnswersTimedOut = JP, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const PP = performance.now();
          for (; this.unanswered.length > 0 && PP - this.unanswered[0].sentAtMs >= jJ.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new vJ(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((PP => {
          let {
            request: JP
          } = PP;
          return JP
        }))
      }
      ig() {
        return 0 === this.unanswered.length
      }
      push(PP) {
        const JP = this.nextId++;
        this.unanswered.push({
          request: PP,
          id: JP,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(PP, JP)
      }
      takeAnswer(PP) {
        const JP = this.unanswered.findIndex((JP => JP.id === PP));
        if (-1 === JP) return null;
        const {
          request: RP
        } = this.unanswered[JP];
        return this.unanswered.splice(0, JP + 1), this.waitForOldest(), RP
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + jJ.b - performance.now()))
      }
    }
    class zJ {
      constructor(PP, JP, RP) {
        this.confirmed = PP, this.send = JP, this.onAnswersTimedOut = RP, this.sent = void 0, this.held = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new vJ(this.onAnswerTimeout)
      }
      confirm(PP) {
        this.confirmed = PP
      }
      getLastPending() {
        var PP, JP;
        return null !== (PP = this.held) && void 0 !== PP ? PP : null === (JP = this.sent) || void 0 === JP ? void 0 : JP.pv
      }
      getLatest() {
        var PP;
        return null !== (PP = this.getLastPending()) && void 0 !== PP ? PP : this.confirmed
      }
      ig() {
        return void 0 === this.sent
      }
      push(PP) {
        void 0 === this.sent ? this.sendPick(PP) : this.held = PP
      }
      takeAnswer(PP, JP) {
        var RP;
        this.confirmed = JP, PP === (null === (RP = this.sent) || void 0 === RP ? void 0 : RP.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.held = void 0, this.answerTimer.stop()
      }
      sendPick(PP) {
        this.sent = {
          pv: PP,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(PP, this.sent.id)
      }
      sendHeld() {
        const PP = this.held;
        return this.sent = void 0, this.held = void 0, void 0 !== PP && PP !== this.confirmed && (this.sendPick(PP), !0)
      }
    }
    class pJ {
      constructor(PP, JP, RP) {
        this.closed = PP, this.lg = JP, this.menu = RP, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = PP
      }
      getView() {
        return this.view
      }
      show(PP) {
        this.set(PP), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(PP) {
        this.view = PP, this.lg(PP)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const xJ = "greenvilleDepotView",
      LJ = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class HJ extends pJ {
      constructor(PP, JP, RP) {
        super(LJ, PP, JP), this.picks = void 0, this.select = PP => {
          this.set({
            ...this.getView(),
            selected: PP
          })
        }, this.pv = PP => {
          const JP = this.getView();
          PP !== JP.picked && (this.picks.push(PP), this.set({
            ...JP,
            picked: PP,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const PP = this.getView();
          PP.open && this.set({
            ...PP,
            picked: this.picks.getLatest()
          })
        }, this.picks = new zJ(0, RP, this.onAnswersTimedOut)
      }
      Xg(PP) {
        if ("openDepot" === PP[0]) {
          const JP = PP[4];
          null !== JP && this.picks.takeAnswer(JP, PP[2]);
          const RP = this.getView();
          if (null !== JP && !RP.open) return;
          this.picks.confirm(PP[2]);
          const AP = this.picks.getLatest(),
            fP = !RP.open;
          this.show({
            open: !0,
            explosives: PP[1],
            picked: AP,
            selected: fP ? AP : RP.selected,
            level: PP[3],
            line: fP ? "demolitionDepotIntro" : RP.line
          })
        } else "closeDepot" !== PP[0] && "hide" !== PP[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var ZJ = RP(1706),
      nJ = RP(1784),
      DJ = RP(37124),
      TJ = RP(5441),
      hJ = RP(2359),
      aJ = RP(6166);

    function YJ(PP) {
      var JP;
      let {
        item: RP,
        className: AP
      } = PP;
      return (0, nP.jsx)(hJ.d, {
        className: AP,
        text: null !== (JP = (0, DJ.displayNameOf)((0, TJ.b)(RP))) && void 0 !== JP ? JP : RP
      })
    }

    function iJ(PP) {
      let {
        item: JP
      } = PP;
      return (0, nP.jsx)(pP.d, {
        itemName: JP,
        amount: 0
      })
    }

    function WJ(PP) {
      let {
        open: JP,
        onDismiss: RP,
        title: AP,
        className: fP,
        headerExtra: sP,
        tabs: SP,
        status: GP,
        children: lP
      } = PP;
      const wP = `${fP}Title`;
      return (0, nP.jsx)(aJ.e, {
        show: JP,
        close: RP,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, nP.jsxs)("section", {
          className: yP()("GreenvilleBoard", fP),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": wP,
          children: [(0, nP.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, nP.jsx)("h2", {
              id: wP,
              className: "VisuallyHidden",
              children: AP
            }), sP, (0, nP.jsx)(nJ.g, {
              onClick: RP
            })]
          }), SP, (0, nP.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: lP
          }), GP && (0, nP.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: GP.speaker
            }), GP.line]
          })]
        })
      })
    }

    function mJ(PP) {
      let {
        tabs: JP,
        selected: RP,
        onSelect: AP
      } = PP;
      return (0, nP.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: JP.map((PP => {
          const JP = PP.id === RP;
          return (0, nP.jsxs)("button", {
            type: "button",
            className: yP()("GreenvilleBoardTab", {
              Selected: JP
            }),
            "aria-pressed": JP,
            "data-pad-tab": !0,
            "data-pad-selected": JP ? "true" : void 0,
            onClick: () => {
              AP(PP.id)
            },
            children: [PP.label, PP.badge]
          }, PP.id)
        }))
      })
    }

    function OJ(PP) {
      let {
        className: JP,
        roomy: RP = !1,
        children: AP
      } = PP;
      return (0, nP.jsx)("div", {
        className: yP()("GreenvilleBoardTiles", JP, {
          Roomy: RP
        }),
        style: RP ? {
          "--tile-columns": (sP = fP.Children.count(AP), sP <= 3 ? sP : Math.min(4, Math.ceil(sP / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: AP
      });
      var sP
    }

    function rJ(PP) {
      let {
        icon: JP,
        name: RP,
        selected: AP,
        locked: fP = !1,
        className: sP,
        onSelect: SP,
        children: GP
      } = PP;
      return (0, nP.jsxs)("button", {
        type: "button",
        className: yP()("GreenvilleBoardTile", sP, {
          Selected: AP,
          Locked: fP
        }),
        "aria-pressed": AP,
        "data-pad-default-focus": AP || void 0,
        onClick: SP,
        children: [(0, nP.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: JP
        }), (0, nP.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: RP
        }), GP]
      })
    }

    function XJ(PP) {
      let {
        icon: JP,
        name: RP,
        badges: AP,
        children: fP
      } = PP;
      return (0, nP.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, nP.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, nP.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: JP
            })
          }), (0, nP.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, nP.jsx)("h3", {
              children: RP
            }), AP && (0, nP.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: AP
            })]
          })]
        }), fP]
      })
    }

    function oJ(PP) {
      let {
        level: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return (0, nP.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, nP.jsx)(ZJ.b, {
          name: "lock"
        }), RP("greenvilleGame:boardLevelBadge", {
          level: JP
        })]
      })
    }

    function NJ() {
      const {
        t: PP
      } = (0, XP.A)();
      return (0, nP.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: PP("greenvilleGame:demolitionDepotPicked")
      })
    }

    function cJ(PP) {
      let {
        line: JP,
        picked: RP,
        level: AP
      } = PP;
      const fP = JP[3];
      return (0, nP.jsxs)(nP.Fragment, {
        children: [RP && (0, nP.jsx)(NJ, {}), fP > AP && (0, nP.jsx)(oJ, {
          level: fP
        })]
      })
    }

    function FJ(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), fP = JP.selected, sP = JP.explosives[fP], [SP, GP, lP, wP, IP] = sP, gP = fP === JP.picked, jP = wP > JP.level;
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(iJ, {
          item: SP
        }),
        name: AP(`greenvilleGame:${GP}`),
        badges: jP && (0, nP.jsx)(oJ, {
          level: wP
        }),
        children: [(0, nP.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: AP(`greenvilleGame:${lP}`)
        }), (0, nP.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: AP("greenvilleGame:demolitionDepotMaxLive", {
            count: IP
          })
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [gP && (0, nP.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: AP("greenvilleGame:demolitionDepotPicked")
          }), !gP && (0, nP.jsx)(nJ.c, {
            disabled: jP,
            onClick: () => {
              RP.pv(fP)
            },
            children: AP("greenvilleGame:demolitionDepotLoad")
          }), jP && (0, nP.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AP("greenvilleGame:demolitionDepotLocked", {
              level: wP
            })
          })]
        })]
      })
    }

    function kJ(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, LP.l)(xJ, JP.getView()),
        {
          t: AP
        } = (0, XP.A)();
      return 0 === RP.explosives.length ? null : (0, nP.jsxs)(WJ, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, nP.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: AP("greenvilleGame:demolitionDepotLevel", {
            level: RP.level
          })
        }),
        status: {
          speaker: AP("greenvilleGame:demolitionGrubnikName"),
          line: AP(`greenvilleGame:${RP.line}`)
        },
        children: [(0, nP.jsx)(OJ, {
          roomy: !0,
          children: RP.explosives.map(((PP, fP) => {
            const [sP, SP, GP, lP, wP] = PP;
            return (0, nP.jsxs)(rJ, {
              icon: (0, nP.jsx)(iJ, {
                item: sP
              }),
              name: AP(`greenvilleGame:${SP}`),
              selected: fP === RP.selected,
              locked: lP > RP.level,
              className: yP()("GreenvilleDepotCrate", {
                Picked: fP === RP.picked
              }),
              onSelect: () => {
                JP.select(fP)
              },
              children: [(0, nP.jsx)(cJ, {
                line: PP,
                picked: fP === RP.picked,
                level: RP.level
              }), (0, nP.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: AP("greenvilleGame:demolitionDepotMaxLive", {
                  count: wP
                })
              }), (0, nP.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: AP(`greenvilleGame:${GP}`)
              })]
            }, sP)
          }))
        }), (0, nP.jsx)(FJ, {
          view: RP,
          controller: JP
        })]
      })
    }
    const qJ = "greenvilleGarageView",
      eJ = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class dJ extends pJ {
      constructor(PP, JP, RP) {
        super(eJ, PP, JP), this.picks = void 0, this.select = PP => {
          this.set({
            ...this.getView(),
            selected: PP
          })
        }, this.pv = PP => {
          PP !== this.picks.getLastPending() && (this.picks.push(PP), this.set({
            ...this.getView(),
            out: PP,
            awaiting: !this.picks.ig(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const PP = this.getView();
          PP.open && this.set({
            ...PP,
            out: this.picks.getLatest(),
            awaiting: !this.picks.ig()
          })
        }, this.picks = new zJ(null, RP, this.onAnswersTimedOut)
      }
      Xg(PP) {
        if ("open" === PP[0]) {
          var JP;
          const RP = PP[3];
          null !== RP && this.picks.takeAnswer(RP, PP[2]);
          const AP = this.getView();
          if (null !== RP && !AP.open) return;
          this.picks.confirm(PP[2]);
          const fP = PP[1],
            sP = this.picks.getLatest(),
            SP = !AP.open;
          this.show({
            open: !0,
            cars: fP,
            out: sP,
            awaiting: !this.picks.ig(),
            selected: SP ? null !== (JP = null !== sP && void 0 !== sP ? sP : fP[0]) && void 0 !== JP ? JP : null : AP.selected,
            line: SP ? "dealershipGarageIntro" : AP.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function KJ() {
      const {
        t: PP
      } = (0, XP.A)();
      return (0, nP.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: PP("greenvilleGame:dealershipGarageOut")
      })
    }

    function BJ(PP) {
      let {
        car: JP,
        out: RP,
        awaiting: AP,
        controller: fP
      } = PP;
      const {
        t: sP
      } = (0, XP.A)();
      return (0, nP.jsx)(XJ, {
        icon: (0, nP.jsx)(iJ, {
          item: JP
        }),
        name: (0, nP.jsx)(YJ, {
          item: JP
        }),
        children: (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [RP && (0, nP.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: sP("greenvilleGame:dealershipGarageOut")
          }), (0, nP.jsx)(nJ.c, {
            disabled: RP && AP,
            onClick: () => {
              fP.pv(JP)
            },
            children: sP(RP ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function QJ(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, LP.l)(qJ, JP.getView()),
        {
          t: AP
        } = (0, XP.A)(),
        fP = 0 === RP.cars.length;
      return (0, nP.jsxs)(WJ, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: AP("greenvilleGame:dealershipDelName"),
          line: AP(fP ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${RP.line}`)
        },
        children: [!fP && (0, nP.jsx)(OJ, {
          roomy: !0,
          children: RP.cars.map((PP => {
            const AP = PP === RP.out;
            return (0, nP.jsx)(rJ, {
              icon: (0, nP.jsx)(iJ, {
                item: PP
              }),
              name: (0, nP.jsx)(YJ, {
                item: PP
              }),
              selected: PP === RP.selected,
              className: yP()("GreenvilleGarageBay", {
                Out: AP
              }),
              onSelect: () => {
                JP.select(PP)
              },
              children: AP && (0, nP.jsx)(KJ, {})
            }, PP)
          }))
        }), null !== RP.selected && (0, nP.jsx)(BJ, {
          car: RP.selected,
          out: RP.selected === RP.out,
          awaiting: RP.awaiting,
          controller: JP
        })]
      })
    }
    const CJ = {
        kind: "intro"
      },
      MJ = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: CJ
      };

    function UJ(PP) {
      let [JP, RP, AP, fP, sP, SP] = PP;
      return {
        slot: JP,
        titleKey: RP,
        items: AP,
        exp: fP,
        gold: sP,
        VG: SP,
        ready: AP.every((PP => {
          let [, JP, RP] = PP;
          return RP >= JP
        }))
      }
    }

    function tJ(PP, JP) {
      return "sell" === JP.action ? function(PP, JP) {
        const RP = PP.sellLines.map((PP => {
          const [RP, , AP] = PP;
          return null !== JP && JP !== RP ? PP : [RP, 0, AP]
        }));
        return {
          ...PP,
          sellLines: RP
        }
      }(PP, JP.item) : "accept" === JP.action ? function(PP, JP) {
        var RP;
        const AP = PP.orders[JP];
        return {
          ...PP,
          tracked: null !== (RP = PP.tracked) && void 0 !== RP ? RP : JP,
          orders: PP.orders.map((PP => PP === AP ? {
            ...PP,
            VG: !0
          } : PP)),
          sellLines: PP.sellLines.map((PP => {
            const [JP, RP, fP] = PP, sP = AP.items.find((PP => {
              let [RP] = PP;
              return RP === JP
            }));
            return void 0 === sP ? PP : [JP, Math.max(0, RP - sP[1]), fP]
          }))
        }
      }(PP, JP.slot) : "track" === JP.action ? {
        ...PP,
        tracked: JP.slot
      } : {
        ...PP,
        delivering: [...PP.delivering, JP.slot]
      }
    }
    const bJ = "greenvilleLumberMillView",
      VJ = "greenvilleLumberTrackerView";
    class EJ extends pJ {
      constructor(PP, JP, RP, AP) {
        super(MJ, PP, RP), this.publishTracker = JP, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = CJ, this.selectTab = PP => {
          this.tab = PP, this.set({
            ...this.getView(),
            tab: PP
          })
        }, this.selectOrder = PP => {
          this.selectedSlot = PP, this.set({
            ...this.getView(),
            selectedSlot: PP
          })
        }, this.selectWood = PP => {
          this.selectedWood = PP, this.set({
            ...this.getView(),
            selectedWood: PP
          })
        }, this.accept = PP => {
          this.findOrder(PP).VG || this.queue({
            action: "accept",
            slot: PP
          })
        }, this.track = PP => {
          this.getView().tracked !== PP && this.findOrder(PP).VG && this.queue({
            action: "track",
            slot: PP
          })
        }, this.deliver = PP => {
          const JP = this.findOrder(PP);
          JP.VG && JP.ready && !this.getView().delivering.includes(PP) && this.queue({
            action: "deliver",
            slot: PP
          })
        }, this.sell = PP => {
          this.getView().sellLines.some((JP => {
            let [RP, AP] = JP;
            return AP > 0 && (null === PP || PP === RP)
          })) && this.queue({
            action: "sell",
            item: PP
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new yJ(((PP, JP) => {
          AP(function(PP, JP) {
            return "sell" === PP.action ? {
              lumberAction: "sell",
              lumberSellItem: PP.item,
              greenvilleLumberRequestId: JP
            } : {
              lumberAction: PP.action,
              lumberSlot: PP.slot,
              greenvilleLumberRequestId: JP
            }
          }(PP, JP))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Xg(PP) {
        if ("open" === PP[0]) {
          const RP = PP[5],
            AP = null === RP ? null : this.commands.takeAnswer(RP),
            fP = !this.getView().open;
          if (null !== RP && fP) return;
          if (fP) this.onReopened(PP);
          else if (null !== AP) {
            var JP;
            this.line = null !== (JP = function(PP, JP, RP) {
              if ("deliver" === PP.action) {
                const [, AP] = JP[1][PP.slot];
                return RP[1][PP.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: AP
                }
              }
              if ("sell" !== PP.action) return null;
              let AP = 0;
              return JP[3].forEach(((JP, fP) => {
                let [sP, SP] = JP;
                null !== PP.item && PP.item !== sP || (AP += Math.max(0, SP - RP[3][fP][1]))
              })), AP > 0 ? {
                kind: "bought",
                count: AP
              } : null
            }(AP, this.board, PP)) && void 0 !== JP ? JP : this.line
          }
          this.board = PP, this.show(this.getBoardView())
        } else "close" === PP[0] ? this.close() : (this.tracker = null === PP[1] ? null : UJ(PP[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(PP) {
        return this.getView().orders.find((JP => JP.slot === PP))
      }
      onReopened(PP) {
        let [, JP, , RP] = PP;
        const AP = JP.map(UJ).find((PP => PP.VG && PP.ready)),
          fP = RP.findIndex((PP => {
            let [, JP] = PP;
            return JP > 0
          }));
        void 0 === AP && -1 !== fP || (this.tab = "orders"), void 0 !== AP && (this.selectedSlot = AP.slot), -1 === fP || this.selectedWood < RP.length && RP[this.selectedWood][1] > 0 || (this.selectedWood = fP), this.line = CJ
      }
      getBoardView() {
        const [, PP, JP, RP, AP] = this.board;
        let fP = {
          open: !0,
          orders: PP.map(UJ),
          tracked: JP,
          sellLines: RP,
          level: AP,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const sP of this.commands.getPending()) fP = tJ(fP, sP);
        return fP
      }
      queue(PP) {
        this.commands.push(PP), this.set(this.getBoardView())
      }
    }
    var uJ = RP(1673),
      PR = RP(2460);

    function JR(PP) {
      let {
        amount: JP,
        fullAmount: RP = JP,
        item: AP = fJ,
        held: fP,
        inTile: sP = !1,
        iconRef: SP
      } = PP;
      return (0, nP.jsx)(uJ.g, {
        delayShow: 200,
        hoverOnly: sP,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, nP.jsx)(RR, {
          item: AP,
          amount: JP,
          held: fP
        }),
        children: (0, nP.jsxs)("span", {
          className: yP()("GreenvilleBoardChip", {
            Short: void 0 !== fP && fP < JP
          }),
          children: [(0, nP.jsx)("span", {
            ref: SP,
            className: "GreenvilleBoardChipIcon",
            children: (0, nP.jsx)(iJ, {
              item: AP
            })
          }), RP > JP && (0, nP.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: RP.toLocaleString()
          }), JP.toLocaleString()]
        })
      })
    }

    function RR(PP) {
      let {
        item: JP,
        amount: RP,
        held: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), sP = (0, PR.i)("itemInfo", (PP => PP[JP]));
      return (0, nP.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, nP.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, nP.jsx)(iJ, {
              item: JP
            })
          }), (0, nP.jsx)(YJ, {
            item: JP,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === sP || void 0 === sP ? void 0 : sP.description) && (0, nP.jsx)(hJ.d, {
          text: sP.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== AP && (0, nP.jsxs)("div", {
          className: yP()("GreenvilleChipTooltipHeld", {
            Short: AP < RP
          }),
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: fP("greenvilleGame:boardYouHave")
          }), (0, nP.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: AP.toLocaleString()
            }), ` / ${RP.toLocaleString()}`]
          }), (0, nP.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, nP.jsx)("span", {
              style: {
                width: (RP > 0 ? 100 * Math.min(1, AP / RP) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function AR(PP) {
      let {
        children: JP
      } = PP;
      const RP = (0, fP.useRef)(null);
      (0, RJ.h)(AJ, RP);
      const AP = (0, RJ.k)(AJ, sJ());
      return (0, nP.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [JP, (0, nP.jsx)(JR, {
          amount: AP,
          iconRef: RP
        })]
      })
    }

    function fR(PP, JP, RP) {
      const AP = (0, fP.useRef)({
          slot: PP,
          VG: JP
        }),
        sP = (0, fP.useRef)(-1 / 0);
      return (0, fP.useLayoutEffect)((() => {
        AP.current.slot === PP && AP.current.VG && !JP && (sP.current = performance.now()), AP.current = {
          slot: PP,
          VG: JP
        }
      }), [PP, JP]), () => {
        performance.now() - sP.current >= 500 && RP(PP)
      }
    }
    const sR = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function SR(PP, JP) {
      return PP.VG ? PP.ready ? "Ready" : PP.slot === JP ? "Tracking" : "Accepted" : "New"
    }

    function GR(PP) {
      let {
        state: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return (0, nP.jsx)("span", {
        className: yP()("GreenvilleBoardBadge GreenvilleLumberState", JP, {
          Muted: "Accepted" === JP
        }),
        children: RP(`greenvilleGame:${sR[JP]}`)
      })
    }

    function lR(PP) {
      let {
        order: JP
      } = PP;
      return (0, nP.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: JP.items.map((PP => {
          let [JP, RP, AP] = PP;
          const fP = AP >= RP;
          return (0, nP.jsxs)("span", {
            className: yP()("GreenvilleLumberNeed", {
              Met: fP
            }),
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, nP.jsx)(iJ, {
                item: JP
              })
            }), (0, nP.jsx)(YJ, {
              item: JP,
              className: "GreenvilleLumberNeedName"
            }), (0, nP.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(AP, RP).toLocaleString(), "/", RP.toLocaleString()]
            }), (0, nP.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: fP && "\u2713"
            })]
          }, JP)
        }))
      })
    }

    function wR(PP) {
      let {
        order: JP,
        inTile: RP = !1
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, nP.jsx)(JR, {
          amount: JP.gold,
          inTile: RP
        }), (0, nP.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: AP("greenvilleGame:boardExpGain", {
            exp: JP.exp
          })
        })]
      })
    }

    function IR(PP) {
      let {
        view: JP,
        order: RP,
        controller: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), {
        slot: sP,
        items: SP,
        VG: GP,
        ready: lP
      } = RP, wP = fR(sP, GP, AP.accept), IP = SP.reduce(((PP, JP) => {
        let [, RP, AP] = JP;
        return PP + Math.max(0, RP - AP)
      }), 0);
      return (0, nP.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!GP && (0, nP.jsx)(nJ.c, {
          onClick: wP,
          children: fP("greenvilleGame:lumberBoardAccept")
        }), GP && (0, nP.jsx)(nJ.j, {
          disabled: !lP,
          loading: JP.delivering.includes(sP),
          onClick: () => {
            AP.deliver(sP)
          },
          children: fP("greenvilleGame:lumberBoardDeliver")
        }), GP && !lP && (0, nP.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: fP("greenvilleGame:lumberBoardDeliverMissing", {
            count: IP
          })
        }), GP && sP !== JP.tracked && (0, nP.jsx)(nJ.O, {
          onClick: () => {
            AP.track(sP)
          },
          children: fP("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function gR(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), fP = JP.orders[JP.selectedSlot], sP = SR(fP, JP.tracked), SP = fP.VG && fP.slot === JP.tracked;
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(iJ, {
          item: fP.items[0][0]
        }),
        name: AP(`greenvilleGame:${fP.titleKey}`),
        badges: (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)(GR, {
            state: sP
          }), SP && "Ready" === sP && (0, nP.jsx)(GR, {
            state: "Tracking"
          })]
        }),
        children: [(0, nP.jsx)(lR, {
          order: fP
        }), (0, nP.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:lumberBoardReward")
            }), (0, nP.jsx)("dd", {
              children: (0, nP.jsx)(wR, {
                order: fP
              })
            })]
          })
        }), (0, nP.jsx)(IR, {
          view: JP,
          order: fP,
          controller: RP
        })]
      })
    }

    function jR(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)(OJ, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: JP.orders.map((PP => {
            const fP = SR(PP, JP.tracked);
            return (0, nP.jsxs)(rJ, {
              icon: (0, nP.jsx)(iJ, {
                item: PP.items[0][0]
              }),
              name: AP(`greenvilleGame:${PP.titleKey}`),
              selected: PP.slot === JP.selectedSlot,
              className: yP()("GreenvilleLumberTicket", fP),
              onSelect: () => {
                RP.selectOrder(PP.slot)
              },
              children: [(0, nP.jsx)(GR, {
                state: fP
              }), (0, nP.jsx)(lR, {
                order: PP
              }), (0, nP.jsx)(wR, {
                order: PP,
                inTile: !0
              })]
            }, PP.slot)
          }))
        }), (0, nP.jsx)(gR, {
          view: JP,
          controller: RP
        })]
      })
    }

    function vR(PP) {
      let {
        item: JP
      } = PP;
      return (0, nP.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, nP.jsx)(iJ, {
          item: JP
        })
      })
    }

    function yR(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), [fP, sP, SP] = JP.sellLines[JP.selectedWood], GP = function(PP, JP) {
        let RP = 0,
          AP = 0;
        for (const fP of PP.orders)
          if (fP.VG)
            for (const [PP, sP, SP] of fP.items) PP === JP && (RP += sP, AP = SP);
        return Math.min(RP, AP)
      }(JP, fP), lP = JP.sellLines.some((PP => {
        let [, JP] = PP;
        return JP > 0
      }));
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(vR, {
          item: fP
        }),
        name: (0, nP.jsx)(YJ, {
          item: fP
        }),
        badges: sP > 0 && (0, nP.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: AP("greenvilleGame:lumberBoardSellHeld", {
            count: sP
          })
        }),
        children: [(0, nP.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:boardYouHave")
            }), (0, nP.jsx)("dd", {
              children: (GP + sP).toLocaleString()
            })]
          }), (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:lumberBoardSellKept")
            }), (0, nP.jsx)("dd", {
              children: GP.toLocaleString()
            })]
          }), (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:lumberBoardSellSpare")
            }), (0, nP.jsx)("dd", {
              className: yP()("GreenvilleLumberSpare", {
                None: 0 === sP
              }),
              children: sP.toLocaleString()
            })]
          }), (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:lumberBoardSellEach")
            }), (0, nP.jsx)("dd", {
              children: (0, nP.jsx)(JR, {
                amount: SP
              })
            })]
          })]
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, nP.jsxs)(nJ.j, {
            disabled: 0 === sP,
            onClick: () => {
              RP.sell(fP)
            },
            children: [sP > 0 && AP("greenvilleGame:lumberBoardSell", {
              count: sP
            }), 0 === sP && AP(GP > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, nP.jsx)(nJ.c, {
            disabled: !lP,
            onClick: () => {
              RP.sell(null)
            },
            children: AP("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function zR(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)(OJ, {
          className: "GreenvilleLumberWoodPile",
          children: JP.sellLines.map(((PP, fP) => {
            let [sP, SP, GP] = PP;
            return (0, nP.jsxs)(rJ, {
              icon: (0, nP.jsx)(vR, {
                item: sP
              }),
              name: (0, nP.jsx)(YJ, {
                item: sP
              }),
              selected: fP === JP.selectedWood,
              className: yP()("GreenvilleLumberWood", {
                Spare: SP > 0
              }),
              onSelect: () => {
                RP.selectWood(fP)
              },
              children: [SP > 0 && (0, nP.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: AP("greenvilleGame:lumberBoardSellHeld", {
                  count: SP
                })
              }), (0, nP.jsx)(JR, {
                amount: GP,
                inTile: !0
              })]
            }, sP)
          }))
        }), (0, nP.jsx)(yR, {
          view: JP,
          controller: RP
        })]
      })
    }

    function pR(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, LP.l)(bJ, JP.getView()),
        {
          t: AP
        } = (0, XP.A)(),
        fP = function(PP) {
          const {
            t: JP
          } = (0, XP.A)();
          return "delivered" === PP.kind ? JP("greenvilleGame:lumberTimbertoothThanks", {
            order: JP(`greenvilleGame:${PP.titleKey}`)
          }) : "bought" === PP.kind ? JP("greenvilleGame:lumberTimbertoothBought", {
            count: PP.count
          }) : JP("greenvilleGame:lumberBoardIntro")
        }(RP.line);
      if (0 === RP.orders.length) return null;
      const sP = RP.orders.filter((PP => PP.VG && PP.ready)).length,
        SP = RP.sellLines.reduce(((PP, JP) => {
          let [, RP] = JP;
          return PP + RP
        }), 0);
      return (0, nP.jsxs)(WJ, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, nP.jsx)(AR, {
          children: (0, nP.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: AP("greenvilleGame:lumberBoardLevel", {
              level: RP.level
            })
          })
        }),
        tabs: (0, nP.jsx)(mJ, {
          tabs: [{
            id: "orders",
            label: AP("greenvilleGame:lumberBoardOrders"),
            badge: sP > 0 && (0, nP.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: AP("greenvilleGame:lumberBoardReadyCount", {
                count: sP
              })
            })
          }, {
            id: "sell",
            label: AP("greenvilleGame:lumberBoardSellHeading"),
            badge: SP > 0 && (0, nP.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: AP("greenvilleGame:lumberBoardSellHeld", {
                count: SP
              })
            })
          }],
          selected: RP.tab,
          onSelect: JP.selectTab
        }),
        status: {
          speaker: AP("greenvilleGame:lumberTimbertoothName"),
          line: fP
        },
        children: ["orders" === RP.tab && (0, nP.jsx)(jR, {
          view: RP,
          controller: JP
        }), "sell" === RP.tab && (0, nP.jsx)(zR, {
          view: RP,
          controller: JP
        })]
      })
    }

    function xR(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(VJ, null);
      const {
        t: RP
      } = (0, XP.A)(), AP = JP.getTracker();
      return null === AP ? null : (0, nP.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, nP.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: RP(`greenvilleGame:${AP.titleKey}`)
        }), (0, nP.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: AP.items.map((PP => {
            let [JP, RP, AP] = PP;
            return (0, nP.jsxs)("li", {
              className: yP()("GreenvilleTrackerRow", {
                Done: AP >= RP
              }),
              children: [(0, nP.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, nP.jsx)(pP.d, {
                  itemName: JP,
                  amount: 0
                })
              }), (0, nP.jsx)(YJ, {
                item: JP,
                className: "GreenvilleTrackerLabel"
              }), (0, nP.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(AP, RP), "/", RP]
              })]
            }, JP)
          }))
        }), AP.ready && (0, nP.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: RP("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const LR = "greenvilleOreBuyerView",
      HR = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class ZR extends pJ {
      constructor(PP, JP, RP) {
        super(HR, PP, JP), this.sales = void 0, this.serverLines = [], this.select = PP => {
          this.set({
            ...this.getView(),
            selected: PP
          })
        }, this.sell = PP => {
          this.getView().lines.some((JP => {
            let [RP, , , AP] = JP;
            return AP > 0 && (null === PP || PP === RP)
          })) && (this.sales.push(PP), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const PP = this.getView();
          PP.open && this.set({
            ...PP,
            lines: this.getLines()
          })
        }, this.sales = new yJ(RP, this.onAnswersTimedOut)
      }
      Xg(PP) {
        if ("close" !== PP[0]) {
          const [, JP, RP] = PP, AP = "open" === PP[0] ? PP[3] : null;
          null !== AP && this.sales.takeAnswer(AP);
          const fP = this.getView();
          if ((null !== AP || "refresh" === PP[0]) && !fP.open) return;
          this.serverLines = JP;
          const sP = JP.findIndex((PP => PP[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: fP.open ? fP.selected : Math.max(0, sP),
            level: RP
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const PP = this.sales.getPending();
        return this.serverLines.map((JP => {
          const [RP, AP, fP, , sP] = JP;
          return PP.some((PP => null === PP || PP === RP)) ? [RP, AP, fP, 0, sP] : JP
        }))
      }
    }

    function nR(PP) {
      let {
        line: JP,
        level: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), [, , fP, sP, SP] = JP;
      return (0, nP.jsxs)(nP.Fragment, {
        children: [sP > 0 && (0, nP.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: AP("greenvilleGame:oreBuyerHeld", {
            count: sP
          })
        }), fP > RP && (0, nP.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, nP.jsx)(ZJ.b, {
            name: "lock"
          }), AP("greenvilleGame:boardLevelBadge", {
            level: fP
          })]
        }), fP <= RP && SP && (0, nP.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: AP("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function DR(PP) {
      let {
        line: JP
      } = PP;
      return (0, nP.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, nP.jsx)(iJ, {
          item: JP[0]
        })
      })
    }

    function TR(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), fP = JP.lines[JP.selected], [sP, SP, GP, lP, wP] = fP, IP = GP > JP.level, gP = JP.lines.some((PP => PP[3] > 0));
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(DR, {
          line: fP
        }),
        name: (0, nP.jsx)(YJ, {
          item: sP
        }),
        badges: (0, nP.jsx)(nR, {
          line: fP,
          level: JP.level
        }),
        children: [(0, nP.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:boardYouHave")
            }), (0, nP.jsx)("dd", {
              className: yP()("GreenvilleOreHeld", {
                None: 0 === lP
              }),
              children: lP.toLocaleString()
            })]
          }), (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:oreBuyerPriceEach")
            }), (0, nP.jsx)("dd", {
              children: (0, nP.jsx)(JR, {
                amount: SP
              })
            })]
          })]
        }), wP && (0, nP.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: AP("greenvilleGame:oreBuyerLegendary")
        }), IP && (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: AP("greenvilleGame:oreBuyerLocked", {
              level: GP
            })
          }), (0, nP.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: AP("greenvilleGame:oreBuyerTip")
          })]
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, nP.jsxs)(nJ.j, {
            disabled: 0 === lP,
            onClick: () => {
              RP.sell(sP)
            },
            children: [lP > 0 && AP("greenvilleGame:oreBuyerSell", {
              count: lP
            }), 0 === lP && AP("greenvilleGame:oreBuyerSellNone")]
          }), (0, nP.jsx)(nJ.c, {
            disabled: !gP,
            onClick: () => {
              RP.sell(null)
            },
            children: AP("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function hR(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, LP.l)(LR, JP.getView()),
        {
          t: AP
        } = (0, XP.A)();
      return 0 === RP.lines.length ? null : (0, nP.jsxs)(WJ, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, nP.jsx)(AR, {
          children: (0, nP.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: AP("greenvilleGame:oreBuyerLevel", {
              level: RP.level
            })
          })
        }),
        status: {
          speaker: AP("greenvilleGame:oreBuyerName"),
          line: AP("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, nP.jsx)(OJ, {
          roomy: !0,
          children: RP.lines.map(((PP, AP) => {
            const [fP, sP, SP, GP, lP] = PP;
            return (0, nP.jsxs)(rJ, {
              icon: (0, nP.jsx)(DR, {
                line: PP
              }),
              name: (0, nP.jsx)(YJ, {
                item: fP
              }),
              selected: AP === RP.selected,
              locked: SP > RP.level && 0 === GP,
              className: yP()("GreenvilleOreTile", {
                Legendary: lP
              }),
              onSelect: () => {
                JP.select(AP)
              },
              children: [(0, nP.jsx)(nR, {
                line: PP,
                level: RP.level
              }), (0, nP.jsx)(JR, {
                amount: sP,
                inTile: !0
              })]
            }, fP)
          }))
        }), (0, nP.jsx)(TR, {
          view: RP,
          controller: JP
        })]
      })
    }
    const aR = {
      kind: "greet"
    };

    function YR(PP) {
      return PP.every((PP => {
        let [, , JP, RP] = PP;
        return RP >= JP
      }))
    }

    function iR(PP) {
      let [JP, RP, AP, fP, sP, SP] = PP;
      return {
        slot: JP,
        nameKey: RP,
        needs: AP,
        exp: fP,
        gold: sP,
        VG: SP,
        ready: YR(AP)
      }
    }

    function WR(PP, JP) {
      let [, , RP, AP] = PP;
      return JP ? RP : RP - AP
    }

    function mR(PP, JP) {
      let [RP, AP] = PP;
      return RP === JP.item && null !== AP === JP.golden
    }

    function OR(PP, JP) {
      return (JP.golden ? PP.goldenLines : PP.sellLines).find((PP => mR(PP, JP)))
    }

    function rR(PP, JP) {
      return "sell" === JP.action ? NR(function(PP, JP, RP) {
        const AP = PP => {
          if (null !== JP && !mR(PP, JP)) return PP;
          const [AP, fP, sP, SP, GP] = PP;
          return [AP, fP, sP - WR(PP, RP), RP ? 0 : SP, GP]
        };
        return {
          ...PP,
          sellLines: PP.sellLines.map(AP),
          goldenLines: XR(PP.goldenLines.map(AP))
        }
      }(PP, JP.kind, JP.all)) : "accept" === JP.action ? function(PP, JP) {
        var RP;
        const {
          needs: AP
        } = PP.orders[JP], fP = PP => {
          const [JP, RP, fP, sP, SP] = PP, GP = oR(AP, PP);
          return GP ? [JP, RP, fP, Math.min(fP, sP + GP[2]), SP] : PP
        };
        return {
          ...PP,
          tracked: null !== (RP = PP.tracked) && void 0 !== RP ? RP : JP,
          orders: PP.orders.map((PP => PP.slot === JP ? {
            ...PP,
            VG: !0
          } : PP)),
          sellLines: PP.sellLines.map(fP),
          goldenLines: PP.goldenLines.map(fP)
        }
      }(PP, JP.slot) : "track" === JP.action ? {
        ...PP,
        tracked: JP.slot
      } : NR(function(PP, JP) {
        const {
          needs: RP
        } = PP.orders[JP], AP = PP => {
          const [JP, AP, fP, sP, SP] = PP, GP = oR(RP, PP);
          return GP ? [JP, AP, fP - GP[2], sP - GP[2], SP] : PP
        };
        return {
          ...PP,
          sellLines: PP.sellLines.map(AP),
          goldenLines: XR(PP.goldenLines.map(AP)),
          delivering: [...PP.delivering, JP]
        }
      }(PP, JP.slot))
    }

    function XR(PP) {
      return PP.filter((PP => {
        let [, , JP] = PP;
        return JP > 0
      }))
    }

    function oR(PP, JP) {
      let [RP, AP] = JP;
      return PP.find((PP => {
        let [JP, fP] = PP;
        return JP === RP && fP === AP
      }))
    }

    function NR(PP) {
      const JP = (JP, RP) => {
          const AP = (null === RP ? PP.sellLines : PP.goldenLines).find((PP => {
            let [RP] = PP;
            return RP === JP
          }));
          return AP ? AP[2] : 0
        },
        RP = PP.orders.map((RP => {
          if (PP.delivering.includes(RP.slot)) return RP;
          const AP = RP.needs.map((PP => {
            let [RP, AP, fP] = PP;
            return [RP, AP, fP, JP(RP, AP)]
          }));
          return {
            ...RP,
            needs: AP,
            ready: YR(AP)
          }
        }));
      return {
        ...PP,
        orders: RP
      }
    }

    function cR(PP) {
      let [, , , JP, RP] = PP;
      return [...JP, ...RP].reduce(((PP, JP) => {
        let [, , RP] = JP;
        return PP + RP
      }), 0)
    }
    const FR = "greenvilleFarmBoardView",
      kR = "greenvilleFarmTrackerView",
      qR = {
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
        line: aR
      };
    class eR extends pJ {
      constructor(PP, JP, RP, AP) {
        super(qR, PP, RP), this.publishTracker = JP, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = aR, this.selectTab = PP => {
          this.tab = PP, this.set(this.getBoardView())
        }, this.selectOrder = PP => {
          this.selectedOrder = PP, this.set(this.getBoardView())
        }, this.selectProduce = PP => {
          this.selectedProduce = PP, this.set(this.getBoardView())
        }, this.accept = PP => {
          this.getView().orders[PP].VG || this.queue({
            action: "accept",
            slot: PP
          })
        }, this.track = PP => {
          const JP = this.getView();
          JP.tracked !== PP && JP.orders[PP].VG && this.queue({
            action: "track",
            slot: PP
          })
        }, this.deliver = PP => {
          const JP = this.getView(),
            RP = JP.orders[PP];
          RP.VG && RP.ready && !JP.delivering.includes(PP) && this.queue({
            action: "deliver",
            slot: PP
          })
        }, this.sell = (PP, JP) => {
          this.queueSale({
            item: PP,
            golden: JP
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new yJ(((PP, JP) => {
          AP(function(PP, JP) {
            return "sell" !== PP.action ? {
              farmAction: PP.action,
              farmSlot: PP.slot,
              greenvilleFarmRequestId: JP
            } : PP.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: JP
            } : null === PP.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: JP
            } : {
              farmAction: PP.kind.golden ? "sellGolden" : "sell",
              farmSellItem: PP.kind.item,
              greenvilleFarmRequestId: JP
            }
          }(PP, JP))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Xg(PP) {
        if ("open" === PP[0]) {
          const RP = PP[7],
            AP = null === RP ? null : this.commands.takeAnswer(RP),
            fP = !this.getView().open;
          if (null !== RP && fP) return;
          const sP = this.board;
          if (this.board = PP, fP) this.onReopened();
          else if (null !== AP) {
            var JP;
            this.line = null !== (JP = function(PP, JP, RP) {
              const AP = RP[6] - JP[6];
              if (AP <= 0) return null;
              if ("deliver" === PP.action) return {
                kind: "delivered",
                nameKey: JP[1][PP.slot][1],
                gold: AP
              };
              const fP = cR(JP) - cR(RP);
              return "sell" === PP.action && fP > 0 ? {
                kind: "sold",
                count: fP,
                gold: AP
              } : null
            }(AP, sP, PP)) && void 0 !== JP ? JP : this.line
          }
          this.show(this.settleView())
        } else "close" === PP[0] ? this.close() : (this.tracker = null === PP[1] ? null : iR(PP[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = aR;
        const PP = this.toView(this.board).orders.find((PP => PP.VG && PP.ready));
        PP && (this.tab = "orders", this.selectedOrder = PP.slot)
      }
      queueSale(PP, JP) {
        const {
          sellLines: RP,
          goldenLines: AP
        } = this.getView();
        [...RP, ...AP].some((RP => WR(RP, JP) > 0 && (null === PP || mR(RP, PP)))) && this.queue({
          action: "sell",
          kind: PP,
          all: JP
        })
      }
      toView(PP) {
        let [, JP, RP, AP, fP, sP] = PP;
        return {
          open: !0,
          orders: JP.map(iR),
          tracked: RP,
          sellLines: AP,
          goldenLines: fP,
          level: sP,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let PP = this.toView(this.board);
        for (const JP of this.commands.getPending()) PP = rR(PP, JP);
        return {
          ...PP,
          selectedProduce: this.pickProduce(PP)
        }
      }
      settleView() {
        const PP = this.getBoardView();
        return this.commands.ig() && (this.selectedProduce = PP.selectedProduce), PP
      }
      pickProduce(PP) {
        var JP, RP;
        const AP = this.selectedProduce;
        if (AP && OR(PP, AP)) return AP;
        if (AP) return {
          item: AP.item,
          golden: !1
        };
        const [fP, sP] = null !== (JP = null !== (RP = PP.goldenLines[0]) && void 0 !== RP ? RP : PP.sellLines.find((PP => {
          let [, , JP] = PP;
          return JP > 0
        }))) && void 0 !== JP ? JP : PP.sellLines[0];
        return {
          item: fP,
          golden: null !== sP
        }
      }
      queue(PP) {
        this.commands.push(PP), this.set(this.getBoardView())
      }
    }
    var dR = RP(1800);

    function KR() {
      const PP = (0, fP.useRef)(null);
      return (0, dR.e)(PP), (0, nP.jsx)("span", {
        ref: PP,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function BR(PP) {
      let {
        item: JP,
        golden: RP
      } = PP;
      return (0, nP.jsx)("span", {
        className: yP()("GreenvilleFarmProduce", {
          Golden: RP
        }),
        children: (0, nP.jsx)(iJ, {
          item: JP
        })
      })
    }

    function QR(PP) {
      let {
        item: JP,
        goldenNameKey: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return null !== RP ? (0, nP.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: AP(RP)
      }) : (0, nP.jsx)(YJ, {
        item: JP
      })
    }
    const CR = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function MR(PP, JP) {
      return PP.VG ? PP.ready ? "Ready" : JP ? "Tracking" : "Accepted" : "New"
    }

    function UR(PP) {
      return PP.needs.some((PP => {
        let [, JP] = PP;
        return null !== JP
      }))
    }

    function tR(PP) {
      let {
        order: JP
      } = PP;
      const [RP, AP] = JP.needs[0];
      return (0, nP.jsx)(BR, {
        item: RP,
        golden: null !== AP
      })
    }

    function bR(PP) {
      let {
        state: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return (0, nP.jsx)("span", {
        className: yP()("GreenvilleBoardBadge GreenvilleFarmState", JP),
        children: RP(CR[JP])
      })
    }

    function VR(PP) {
      let {
        needs: JP
      } = PP;
      return (0, nP.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: JP.map((PP => {
          let [JP, RP, AP, fP] = PP;
          const sP = fP >= AP;
          return (0, nP.jsxs)("span", {
            className: yP()("GreenvilleFarmNeed", {
              Met: sP,
              Golden: null !== RP
            }),
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, nP.jsx)(BR, {
                item: JP,
                golden: null !== RP
              })
            }), (0, nP.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, nP.jsx)(QR, {
                item: JP,
                goldenNameKey: RP
              })
            }), (0, nP.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [sP && "\u2713 ", Math.min(fP, AP), "/", AP]
            })]
          }, `${JP}|${RP}`)
        }))
      })
    }

    function ER(PP) {
      let {
        order: JP,
        inTile: RP = !1
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, nP.jsx)(JR, {
          amount: JP.gold,
          inTile: RP
        }), (0, nP.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: AP("greenvilleGame:boardExpGain", {
            exp: JP.exp
          })
        })]
      })
    }

    function uR(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), fP = JP.orders[JP.selectedOrder], {
        slot: sP,
        nameKey: SP,
        needs: GP,
        VG: lP,
        ready: wP
      } = fP, IP = sP === JP.tracked, gP = fR(sP, lP, RP.accept), jP = GP.reduce(((PP, JP) => {
        let [, , RP, AP] = JP;
        return PP + Math.max(0, RP - AP)
      }), 0);
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(tR, {
          order: fP
        }),
        name: AP(SP),
        badges: (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)(bR, {
            state: MR(fP, IP)
          }), UR(fP) && (0, nP.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: AP("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, nP.jsx)(VR, {
          needs: GP
        }), (0, nP.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:farmBoardReward")
            }), (0, nP.jsx)("dd", {
              children: (0, nP.jsx)(ER, {
                order: fP
              })
            })]
          })
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!lP && (0, nP.jsx)(nJ.c, {
            onClick: gP,
            children: AP("greenvilleGame:farmOrderAccept")
          }), lP && IP && (0, nP.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, nP.jsx)(ZJ.b, {
              name: "crosshairs"
            }), AP("greenvilleGame:farmOrderTracking")]
          }), lP && !IP && (0, nP.jsx)(nJ.O, {
            onClick: () => {
              RP.track(sP)
            },
            children: AP("greenvilleGame:farmOrderTrack")
          }), lP && (0, nP.jsx)(nJ.j, {
            disabled: !wP,
            loading: JP.delivering.includes(sP),
            onClick: () => {
              RP.deliver(sP)
            },
            children: AP("greenvilleGame:farmOrderDeliver")
          }), lP && !wP && (0, nP.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AP("greenvilleGame:farmBoardMissing", {
              count: jP
            })
          })]
        })]
      })
    }

    function PA(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)(OJ, {
          roomy: !0,
          children: JP.orders.map((PP => (0, nP.jsxs)(rJ, {
            icon: (0, nP.jsx)(tR, {
              order: PP
            }),
            name: AP(PP.nameKey),
            selected: PP.slot === JP.selectedOrder,
            className: yP()("GreenvilleFarmBasket", {
              WantsGolden: UR(PP)
            }),
            onSelect: () => {
              RP.selectOrder(PP.slot)
            },
            children: [(0, nP.jsx)(bR, {
              state: MR(PP, PP.slot === JP.tracked)
            }), (0, nP.jsx)(VR, {
              needs: PP.needs
            }), (0, nP.jsx)(ER, {
              order: PP,
              inTile: !0
            })]
          }, PP.slot)))
        }), (0, nP.jsx)(uR, {
          view: JP,
          controller: RP
        })]
      })
    }

    function JA(PP) {
      let {
        line: JP,
        selected: RP,
        onSelect: AP
      } = PP;
      const [fP, sP, SP, , GP] = JP, lP = null !== sP;
      return (0, nP.jsxs)(rJ, {
        icon: (0, nP.jsx)(BR, {
          item: fP,
          golden: lP
        }),
        name: (0, nP.jsx)(QR, {
          item: fP,
          goldenNameKey: sP
        }),
        selected: RP,
        className: yP()("GreenvilleFarmCrate", {
          Golden: lP,
          Empty: 0 === SP
        }),
        onSelect: AP,
        children: [lP && (0, nP.jsx)(KR, {}), SP > 0 && (0, nP.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", SP]
        }), (0, nP.jsx)(JR, {
          amount: GP,
          inTile: !0
        })]
      })
    }

    function RA(PP) {
      let {
        view: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), fP = [...JP.sellLines, ...JP.goldenLines], sP = fP.some((PP => WR(PP, !1) > 0)), SP = fP.some((PP => WR(PP, !0) > 0));
      return (0, nP.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, nP.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: AP("greenvilleGame:farmBoardPrices")
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, nP.jsx)(nJ.c, {
            disabled: !sP,
            onClick: RP.sellSpare,
            children: AP("greenvilleGame:farmStallSellSurplus")
          }), (0, nP.jsx)(nJ.J, {
            disabled: !SP,
            onClick: RP.sellAll,
            children: AP("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function AA(PP) {
      let {
        line: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), [fP, sP, SP, GP, lP] = JP, wP = null !== sP, IP = WR(JP, !1);
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(BR, {
          item: fP,
          golden: wP
        }),
        name: (0, nP.jsx)(QR, {
          item: fP,
          goldenNameKey: sP
        }),
        badges: wP && (0, nP.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: AP("greenvilleGame:farmBoardGolden")
        }),
        children: [wP && (0, nP.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: AP("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, nP.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:boardYouHave")
            }), (0, nP.jsx)("dd", {
              children: SP
            })]
          }), GP > 0 && (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:farmBoardKept")
            }), (0, nP.jsx)("dd", {
              children: GP
            })]
          }), (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:farmBoardSpare")
            }), (0, nP.jsx)("dd", {
              children: IP
            })]
          }), (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: AP("greenvilleGame:farmBoardPriceEach")
            }), (0, nP.jsx)("dd", {
              children: (0, nP.jsx)(JR, {
                amount: lP
              })
            })]
          })]
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [IP > 0 && (0, nP.jsx)(nJ.j, {
            onClick: () => {
              RP.sell(fP, wP)
            },
            children: AP("greenvilleGame:farmBoardSell", {
              count: IP
            })
          }), 0 === SP && (0, nP.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AP("greenvilleGame:farmStallNothing")
          }), SP > 0 && 0 === IP && (0, nP.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: AP("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function fA(PP) {
      let {
        view: JP,
        produce: RP,
        controller: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), sP = PP => {
        const [JP, fP] = PP;
        return (0, nP.jsx)(JA, {
          line: PP,
          selected: mR(PP, RP),
          onSelect: () => {
            AP.selectProduce({
              item: JP,
              golden: null !== fP
            })
          }
        }, `${JP}|${null!==fP}`)
      };
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsxs)(OJ, {
          children: [(0, nP.jsx)(RA, {
            view: JP,
            controller: AP
          }), JP.goldenLines.length > 0 && (0, nP.jsxs)(nP.Fragment, {
            children: [(0, nP.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: fP("greenvilleGame:farmBoardGoldenCrops")
            }), JP.goldenLines.map(sP), (0, nP.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), JP.sellLines.map(sP)]
        }), (0, nP.jsx)(AA, {
          line: OR(JP, RP),
          controller: AP
        })]
      })
    }

    function sA(PP) {
      let {
        controller: JP
      } = PP;
      const RP = (0, LP.l)(FR, JP.getView()),
        {
          t: AP
        } = (0, XP.A)(),
        fP = function(PP) {
          const {
            t: JP
          } = (0, XP.A)();
          return "delivered" === PP.kind ? JP("greenvilleGame:tillieDelivered", {
            order: JP(PP.nameKey),
            gold: PP.gold
          }) : "sold" === PP.kind ? JP("greenvilleGame:tillieSold", {
            count: PP.count,
            gold: PP.gold
          }) : JP("greenvilleGame:tillieGreet")
        }(RP.line),
        sP = RP.selectedProduce;
      if (null === sP) return null;
      const SP = function(PP) {
        return PP.orders.filter((PP => PP.VG && PP.ready)).length
      }(RP);
      return (0, nP.jsxs)(WJ, {
        open: RP.open,
        onDismiss: JP.dismiss,
        title: AP("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, nP.jsx)(AR, {
          children: (0, nP.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: AP("greenvilleGame:farmBoardLevel", {
              level: RP.level
            })
          })
        }),
        tabs: (0, nP.jsx)(mJ, {
          tabs: [{
            id: "orders",
            label: AP("greenvilleGame:farmBoardOrdersTab"),
            badge: SP > 0 && (0, nP.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: AP("greenvilleGame:farmBoardReadyCount", {
                count: SP
              })
            })
          }, {
            id: "stall",
            label: AP("greenvilleGame:farmBoardStallTab")
          }],
          selected: RP.tab,
          onSelect: JP.selectTab
        }),
        status: {
          speaker: AP("greenvilleGame:farmTillieName"),
          line: fP
        },
        children: ["orders" === RP.tab && (0, nP.jsx)(PA, {
          view: RP,
          controller: JP
        }), "stall" === RP.tab && (0, nP.jsx)(fA, {
          view: RP,
          produce: sP,
          controller: JP
        })]
      })
    }
    var SA = RP(42423);

    function GA(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(kR, null);
      const {
        t: RP
      } = (0, XP.A)(), AP = JP.getTracker();
      return null === AP ? null : (0, nP.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, nP.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: RP(AP.nameKey)
        }), (0, nP.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: AP.needs.map((PP => {
            let [JP, AP, fP, sP] = PP;
            return (0, nP.jsxs)("li", {
              className: yP()("GreenvilleTrackerRow", {
                Done: sP >= fP,
                Golden: null !== AP
              }),
              children: [(0, nP.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, nP.jsx)(pP.d, {
                  itemName: JP,
                  amount: 0
                })
              }), (0, nP.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === AP ? (0, SA.f)(RP, JP) : RP(AP)
              }), (0, nP.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(sP, fP), "/", fP]
              })]
            }, `${JP}|${AP}`)
          }))
        }), AP.ready && (0, nP.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: RP("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const lA = "greenvillePlaceView",
      wA = "greenvilleMoodView";
    class IA {
      constructor(PP, JP) {
        this.publishPlace = PP, this.publishMood = JP, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Xg(PP) {
        const JP = performance.now();
        switch (PP[0]) {
          case "hudMood": {
            const [, RP, AP, fP, sP, SP, GP] = PP;
            return this.mood = {
              energy: RP,
              earningsPercent: AP,
              breakEvenEnergy: fP,
              restedEndsAt: sP > 0 ? JP + sP : 0,
              adBoosted: SP,
              luckPercent: GP
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [JP, RP, AP] = PP;
            this.place = {
              kind: JP,
              place: RP,
              levels: AP
            };
            break
          }
          case "hudJob": {
            const [JP, RP, AP, fP, sP, SP, GP, lP, wP] = PP;
            this.place = {
              kind: JP,
              place: RP,
              job: AP,
              level: fP,
              expInto: sP,
              expNeeded: SP,
              status: null === GP ? null : gA(GP),
              next: null === lP ? null : {
                item: lP[0],
                nameKey: lP[1],
                level: lP[2]
              },
              stats: wP.map((PP => {
                let [JP, RP, AP, fP] = PP;
                return {
                  stat: JP,
                  value: RP,
                  max: AP,
                  boosted: fP
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [RP, AP, fP, sP, SP, GP, lP, wP, IP] = PP;
            this.place = {
              kind: RP,
              houseName: AP,
              ownerName: fP,
              isOwner: sP,
              visitorsAllowed: SP,
              pvp: GP,
              parkour: lP,
              runStartedAt: wP < 0 ? null : this.getRunStart(JP - wP),
              bestTimes: IP.map((PP => {
                let [JP, RP] = PP;
                return {
                  playerName: JP,
                  seconds: RP
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [JP, RP, AP] = PP;
            this.place = {
              kind: JP,
              eliminations: RP,
              wins: AP
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(PP) {
        var JP;
        const RP = "hudHome" === (null === (JP = this.place) || void 0 === JP ? void 0 : JP.kind) ? this.place.runStartedAt : null;
        return null !== RP && Math.abs(RP - PP) < 500 ? RP : PP
      }
    }

    function gA(PP) {
      switch (PP[0]) {
        case "hudTier":
          return {
            kind: PP[0], tierKey: PP[1], locked: PP[2]
          };
        case "hudBay":
          return {
            kind: PP[0], materialKey: PP[1], objectKey: PP[2], percent: PP[3]
          };
        case "hudBayEmpty":
          return {
            kind: PP[0]
          };
        case "hudFarmTier":
          return {
            kind: PP[0], goldenPercent: PP[1]
          }
      }
    }
    var jA = RP(5573),
      vA = RP(1348),
      yA = RP(1219),
      zA = RP(39959),
      pA = RP(1500),
      xA = RP(898);
    const LA = JSON.parse('{"d":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      HA = xA.d.hg,
      ZA = 1e3 * HA,
      nA = HA,
      DA = nA + 2 * HA,
      TA = 4 * DA + nA;

    function hA(PP, JP, RP) {
      return JP >= PP.x0 && JP <= PP.x1 && RP >= PP.z0 && RP <= PP.z1
    }
    const aA = LA.e,
      YA = Object.fromEntries(Object.entries(LA.d).map((PP => {
        let [JP, {
          name: RP
        }] = PP;
        return [JP, RP]
      })));

    function iA(PP, JP) {
      return [ZA + nA + PP * DA, ZA + nA + JP * DA]
    }

    function WA() {
      const PP = [];
      aA.forEach(((JP, RP) => {
        JP.forEach(((JP, AP) => {
          if ("residential" !== JP.kind) return;
          const [fP, sP] = iA(AP, RP);
          for (const [RP, SP, GP] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) PP.push({
            chunk: [fP / HA + RP, 0, sP / HA + SP],
            facing: GP,
            neighbourhood: JP.name
          })
        }))
      }));
      const JP = ZA + TA / 2,
        RP = PP => {
          let {
            chunk: RP
          } = PP;
          return Math.hypot(RP[0] * HA + HA / 2 - JP, RP[2] * HA + HA / 2 - JP)
        };
      return PP.sort(((PP, JP) => RP(PP) - RP(JP)))
    }
    const mA = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      OA = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function rA(PP, JP) {
      switch (JP) {
        case "quarry":
          return YA.quarry;
        case "demolitionYard":
          return YA.industry;
        case "marketStreet":
          return YA.market;
        case "farm":
          return YA.farm;
        case "lumberMill":
          return YA.lumberMill;
        case "supermarket":
          return PP("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return PP(`greenvilleGame:${JP}`)
      }
    }

    function XA(PP) {
      let {
        controller: JP,
        children: RP
      } = PP;
      (0, LP.l)(lA, null);
      const [AP, sP] = (0, fP.useState)(null), [SP, GP] = (0, fP.useState)(null);
      (0, jA.l)(SP, ".RightElements"),
      function(PP) {
        const JP = (0, zA.c)(zP.m),
          RP = (0, yA.n)(vA.m);
        (0, fP.useLayoutEffect)((() => {
          if (!PP || null === JP || !RP) return;
          const AP = new ResizeObserver((() => {
            PP.style.setProperty("--greenville-top-bar-below", `${Math.ceil(JP-PP.getBoundingClientRect().top)}px`)
          }));
          return AP.observe(PP, {
            box: "border-box"
          }), () => {
            AP.disconnect(), PP.style.removeProperty("--greenville-top-bar-below")
          }
        }), [PP, JP, RP])
      }(AP);
      const lP = JP.getPlace(),
        wP = "hudTown" === (null === lP || void 0 === lP ? void 0 : lP.kind) ? lP : null;
      return (0, nP.jsx)(zP.f, {
        placement: "topRight",
        children: (0, nP.jsx)("div", {
          ref: sP,
          className: "GreenvilleHudColumn",
          children: (0, nP.jsxs)("div", {
            ref: GP,
            className: "GreenvilleHudColumnStack",
            children: [RP, wP && (0, nP.jsx)(NA, {
              levels: wP.levels
            }), "hudJob" === (null === lP || void 0 === lP ? void 0 : lP.kind) && (0, nP.jsx)(cA, {
              job: lP
            }), "hudHome" === (null === lP || void 0 === lP ? void 0 : lP.kind) && lP.bestTimes.length > 0 && (0, nP.jsx)(FA, {
              home: lP
            }), "hudSpleef" === (null === lP || void 0 === lP ? void 0 : lP.kind) && (0, nP.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, nP.jsx)(oA, {
                rows: [
                  ["greenvilleGame:spleefEliminations", lP.eliminations],
                  ["greenvilleGame:spleefWins", lP.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function oA(PP) {
      let {
        rows: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return (0, nP.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: JP.map((PP => {
          let [JP, AP] = PP;
          return (0, nP.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: RP(JP)
            }), (0, nP.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, PJ.c)(AP)
            })]
          }, JP)
        }))
      })
    }

    function NA(PP) {
      let {
        levels: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return (0, nP.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, nP.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: RP("greenvilleGame:jobs")
        }), (0, nP.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: AP.map(((PP, AP) => {
            const fP = JP[AP],
              sP = RP(`greenvilleGame:${PP}`);
            return (0, nP.jsxs)("li", {
              className: yP()("GreenvilleJobsStripJob", {
                Max: fP >= 50
              }),
              "aria-label": RP("greenvilleGame:jobLevel", {
                job: sP,
                level: fP
              }),
              children: [(0, nP.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, nP.jsx)(pP.d, {
                  itemName: mA[PP],
                  amount: 0
                })
              }), (0, nP.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: sP
              }), (0, nP.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: RP("greenvilleGame:levelShort", {
                  level: fP
                })
              })]
            }, PP)
          }))
        })]
      })
    }

    function cA(PP) {
      let {
        job: {
          stats: JP,
          next: RP
        }
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nP.Fragment, {
        children: [JP.length > 0 && (0, nP.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, nP.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: JP.map((PP => {
              let {
                stat: JP,
                value: RP,
                max: fP,
                boosted: sP
              } = PP;
              return (0, nP.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, nP.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: AP(OA[JP])
                }), (0, nP.jsxs)("span", {
                  className: yP()("GreenvilleTrackerValue", {
                    Boosted: sP
                  }),
                  children: [(0, PJ.c)(RP), null !== fP && `/${(0,PJ.c)(fP)}`]
                })]
              }, JP)
            }))
          })
        }), null !== RP && (0, nP.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: AP("greenvilleGame:nextUnlock")
          }), (0, nP.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, nP.jsx)(pP.d, {
                itemName: RP.item,
                amount: 0
              })
            }), (0, nP.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, nP.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: AP(RP.nameKey)
              }), (0, nP.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: AP("greenvilleGame:unlockAtLevel", {
                  level: RP.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function FA(PP) {
      let {
        home: JP
      } = PP;
      const {
        t: RP,
        selectedLanguage: AP
      } = (0, XP.A)(), fP = (0, PR.l)("hiddenPlayerNames");
      return (0, nP.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, nP.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, nP.jsx)(ZJ.b, {
            name: "trophy"
          }), RP("greenvilleGame:parkourBestTimes")]
        }), (0, nP.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: JP.bestTimes.slice(0, 3).map(((PP, JP) => {
            let {
              playerName: sP,
              seconds: SP
            } = PP;
            return (0, nP.jsxs)("li", {
              className: yP()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === JP
              }),
              children: [(0, nP.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: JP + 1
              }), (0, nP.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, pA.h)(sP, fP)
              }), (0, nP.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: RP("greenvilleGame:parkourTime", {
                  seconds: SP.toLocaleString(AP.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${JP}|${sP}`)
          }))
        })]
      })
    }
    const kA = "greenvilleLevelUpsView";
    class qA {
      constructor(PP) {
        this.publishReveals = PP, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = PP => {
          var JP, RP;
          this.dispose(), this.heldAfterToken = null !== (JP = null === (RP = this.reveals[0]) || void 0 === RP ? void 0 : RP.token) && void 0 !== JP ? JP : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), PP)
        }, this.celebrate = (PP, JP) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: PP,
            gold: JP,
            token: ++this.token
          }])
        }, this.revealed = PP => {
          this.setReveals(this.reveals.filter((JP => JP.token !== PP)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((PP => PP.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Xg(PP) {
        const [JP, RP, AP] = PP;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: JP,
          level: RP,
          unlocks: AP.map((PP => {
            let [JP, RP, AP] = PP;
            return {
              item: JP,
              nameKey: RP,
              level: AP
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(PP) {
        this.reveals = PP, this.publishReveals(this.getReveals())
      }
    }
    const eA = [{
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
      dA = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      KA = Array.from({
        length: 16
      }, ((PP, JP) => ({
        "--angle": 360 * JP / 16 + JP % 3 * 7 + "deg",
        "--distance": 5 + JP % 4 * 1.2 + "rem",
        "--delay": JP % 5 * 30 + "ms"
      })));

    function BA(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(kA, null);
      const RP = JP.getReveals();
      return 0 === RP.length ? null : (0, mP.createPortal)((0, nP.jsx)(QA, {
        reveal: RP[0],
        onDone: JP.revealed
      }, RP[0].token), document.body)
    }

    function QA(PP) {
      let {
        reveal: JP,
        onDone: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), sP = (0, fP.useRef)(null), SP = "levelUp" === JP.kind ? JP.unlocks : [], GP = 0 === SP.length ? 2600 : 4200;
      return (0, fP.useLayoutEffect)((() => {
        const PP = document.querySelector(".GreenvilleTopBar");
        PP && sP.current.style.setProperty("--top-bar-bottom", `${PP.getBoundingClientRect().bottom}px`)
      }), []), (0, fP.useEffect)((() => {
        const PP = sP.current.animate(eA, {
          duration: GP,
          fill: "both"
        });
        return PP.onfinish = () => {
          RP(JP.token)
        }, () => {
          PP.onfinish = null, PP.cancel()
        }
      }), [JP, GP, RP]), (0, nP.jsxs)("div", {
        ref: sP,
        className: yP()("GreenvilleLevelUpReveal", {
          Plain: 0 === SP.length
        }),
        style: {
          "--reveal-ms": `${GP}ms`,
          "--unlock-count": SP.length
        },
        role: "status",
        children: [SP.length > 0 && (0, nP.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, nP.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, nP.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, nP.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, nP.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: KA.map(((PP, JP) => (0, nP.jsx)("span", {
                style: PP
              }, JP)))
            }), (0, nP.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: SP.map((PP => (0, nP.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, nP.jsx)(pP.d, {
                  itemName: PP.item,
                  amount: 0
                })
              }, `${PP.level}|${PP.nameKey}`)))
            })]
          })
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === JP.kind && (0, nP.jsx)(CA, {
            levelUp: JP
          }), "celebration" === JP.kind && (0, nP.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: AP(dA[JP.celebration], {
              gold: (0, PJ.c)(JP.gold)
            })
          })]
        })]
      })
    }

    function CA(PP) {
      let {
        levelUp: {
          job: JP,
          level: RP,
          unlocks: AP
        }
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), sP = fP(`greenvilleGame:${JP}`);
      return (0, nP.jsxs)(nP.Fragment, {
        children: [AP.length > 0 && (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: fP("greenvilleGame:levelUpUnlockHeading", {
              job: sP,
              level: 1 === AP.length ? AP[0].level : RP
            })
          }), (0, nP.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: AP.map((PP => (0, nP.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: fP(PP.nameKey)
            }, `${PP.level}|${PP.nameKey}`)))
          })]
        }), 0 === AP.length && (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: fP("greenvilleGame:levelUpHeading")
          }), (0, nP.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: fP("greenvilleGame:jobLevel", {
              job: sP,
              level: RP
            })
          })]
        })]
      })
    }
    const MA = "greenvilleMarketView";

    function UA(PP) {
      return PP.map((PP => {
        let [JP, RP, AP, fP, sP, SP] = PP;
        return {
          key: `${JP}|${RP}|${AP}|${fP}|${sP}`,
          icon: JP,
          target: [RP, AP, fP],
          item: sP,
          label: SP
        }
      }))
    }

    function tA(PP, JP) {
      return JP > 0 ? PP + JP : 0
    }
    class bA {
      constructor(PP) {
        this.lg = PP, this.view = null
      }
      getView() {
        return this.view
      }
      Xg(PP) {
        const JP = performance.now();
        switch (PP[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [RP, AP, fP, sP, SP, GP] = PP;
            this.view = {
              job: {
                kind: RP,
                goods: AP,
                shelves: sP,
                speedyEndsAt: tA(JP, SP),
                onTimeEndsAt: tA(JP, GP)
              },
              waypoints: UA(fP)
            };
            break
          }
          case "marketStock": {
            const [RP, AP, fP, sP, SP] = PP;
            this.view = {
              job: {
                kind: RP,
                goods: AP,
                shelves: [],
                speedyEndsAt: tA(JP, sP),
                onTimeEndsAt: tA(JP, SP)
              },
              waypoints: UA(fP)
            };
            break
          }
          case "marketDeliver": {
            const [RP, AP, fP, sP, SP, GP] = PP;
            this.view = {
              job: {
                kind: RP,
                parcelsLeft: AP,
                delivered: fP,
                gold: sP,
                endsAt: JP + GP
              },
              waypoints: UA(SP)
            };
            break
          }
        }
        this.lg(this.view)
      }
    }
    var VA = RP(40511);
    const EA = [{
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

    function uA(PP) {
      var JP;
      let {
        controller: RP
      } = PP;
      (0, LP.l)(MA, null);
      const AP = null === (JP = RP.getView()) || void 0 === JP ? void 0 : JP.job;
      return "marketDeliver" !== (null === AP || void 0 === AP ? void 0 : AP.kind) ? null : (0, nP.jsx)(zP.f, {
        placement: "topCentre",
        children: (0, nP.jsx)(Pf, {
          endsAt: AP.endsAt,
          delivered: AP.delivered
        })
      })
    }

    function Pf(PP) {
      let {
        endsAt: JP,
        delivered: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), sP = (0, VA.g)(JP), SP = (0, fP.useRef)(null), GP = (0, fP.useRef)(null), lP = (0, fP.useRef)({
        endsAt: JP,
        delivered: RP
      }), [wP, gP] = (0, fP.useState)(null);
      return (0, fP.useLayoutEffect)((() => {
        const PP = RP > lP.current.delivered ? Math.round((JP - lP.current.endsAt) / 1e3) : 0;
        var AP;
        (lP.current = {
          endsAt: JP,
          delivered: RP
        }, PP <= 0) || (gP((JP => {
          var RP;
          return {
            seconds: PP,
            token: (null !== (RP = null === JP || void 0 === JP ? void 0 : JP.token) && void 0 !== RP ? RP : 0) + 1
          }
        })), (0, IP.b)() || (null === (AP = GP.current) || void 0 === AP || AP.cancel(), GP.current = SP.current.animate(EA, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [JP, RP]), (0, fP.useEffect)((() => () => {
        var PP;
        null === (PP = GP.current) || void 0 === PP || PP.cancel()
      }), []), (0, nP.jsxs)("div", {
        className: yP()("GreenvilleMarketCountdown Market", {
          Urgent: sP < 10
        }),
        role: "timer",
        children: [(0, nP.jsx)("div", {
          ref: SP,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, VA.b)(sP)
        }), null !== wP && (0, nP.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            gP(null)
          },
          children: AP("greenvilleGame:marketCountdownAdded", {
            seconds: wP.seconds
          })
        }, wP.token)]
      })
    }

    function Jf(PP) {
      var JP;
      let {
        controller: RP
      } = PP;
      (0, LP.l)(MA, null);
      const AP = null === (JP = RP.getView()) || void 0 === JP ? void 0 : JP.job;
      return AP ? (0, nP.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === AP.kind && (0, nP.jsx)(ff, {
          shift: AP
        }), "marketDeliver" !== AP.kind && (0, nP.jsx)(Rf, {
          task: AP
        })]
      }) : null
    }

    function Rf(PP) {
      let {
        task: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)(), AP = "marketPick" === JP.kind && JP.goods.every((PP => {
        let [, JP] = PP;
        return 0 === JP
      }));
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: RP("marketPick" === JP.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, nP.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: JP.goods.map((PP => {
            let [JP, AP, fP] = PP;
            return (0, nP.jsxs)("li", {
              className: yP()("GreenvilleTrackerRow", {
                Done: 0 === AP
              }),
              children: [(0, nP.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, nP.jsx)(pP.d, {
                  itemName: JP,
                  amount: 0
                })
              }), (0, nP.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, SA.f)(RP, JP)
              }), (0, nP.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [fP - AP, "/", fP]
              })]
            }, JP)
          }))
        }), AP && (0, nP.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: RP("greenvilleGame:marketPanelReturn")
        }), (0, nP.jsx)(Af, {
          speedyEndsAt: JP.speedyEndsAt,
          onTimeEndsAt: JP.onTimeEndsAt
        })]
      })
    }

    function Af(PP) {
      let {
        speedyEndsAt: JP,
        onTimeEndsAt: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), fP = (0, VA.g)(JP), sP = (0, VA.g)(RP);
      return fP > 0 ? (0, nP.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: AP("greenvilleGame:marketPanelSpeedy", {
          seconds: fP
        })
      }) : sP > 0 ? (0, nP.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: AP("greenvilleGame:marketPanelOnTime", {
          seconds: sP
        })
      }) : null
    }

    function ff(PP) {
      let {
        shift: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: RP("greenvilleGame:marketPanelDeliveries")
        }), (0, nP.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, nP.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: RP("greenvilleGame:marketPanelParcels")
            }), (0, nP.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: JP.parcelsLeft
            })]
          }), (0, nP.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: RP("greenvilleGame:marketPanelDelivered")
            }), (0, nP.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: JP.delivered
            })]
          }), (0, nP.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: RP("greenvilleGame:marketPanelEarned")
            }), (0, nP.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, nP.jsx)(pP.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, nP.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, PJ.c)(JP.gold)
            })]
          })]
        }), 0 === JP.parcelsLeft && (0, nP.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: RP("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var sf = RP(42461);
    const Sf = [1, .8, .2],
      Gf = .02,
      lf = [];
    class wf {
      constructor(PP, JP) {
        this.api = PP, this.market = JP, this.shelves = lf, this.goods = new Map
      }
      frame() {
        var PP;
        const JP = null === (PP = this.market.getView()) || void 0 === PP ? void 0 : PP.job,
          RP = "marketPick" === (null === JP || void 0 === JP ? void 0 : JP.kind) ? JP.shelves : lf;
        if (RP !== this.shelves) {
          this.shelves = RP;
          for (const [PP, JP] of this.goods) {
            RP.some((JP => {
              let [RP] = JP;
              return RP === PP
            })) || (this.disposeMeshes(JP), this.goods.delete(PP))
          }
          for (const [PP, JP] of RP) this.goods.has(PP) || this.goods.set(PP, [this.buildMesh(JP, !1), this.buildMesh(JP, !0)])
        }
      }
      dispose() {
        for (const PP of this.goods.values()) this.disposeMeshes(PP);
        this.goods.clear(), this.shelves = lf
      }
      buildMesh(PP, JP) {
        const RP = [PP[0], PP[1], PP[2]],
          AP = [],
          fP = [];
        for (let sP = 0; sP < PP.length; sP += 6) {
          const SP = [PP[sP] - RP[0] - Gf, PP[sP + 1] - RP[1] - Gf, PP[sP + 2] - RP[2] - Gf],
            GP = [PP[sP + 3] - RP[0] + Gf, PP[sP + 4] - RP[1] + Gf, PP[sP + 5] - RP[2] + Gf],
            lP = [GP[0] - SP[0], GP[1] - SP[1], GP[2] - SP[2]],
            wP = [(SP[0] + GP[0]) / 2, (SP[1] + GP[1]) / 2, (SP[2] + GP[2]) / 2];
          JP ? (0, sf.e)(AP, fP, wP, lP, .06) : (0, sf.i)(AP, fP, wP, lP)
        }
        return this.api.createGameMesh({
          positions: AP,
          indices: fP
        }, {
          rgb: Sf,
          alpha: JP ? .85 : .14
        }, RP)
      }
      disposeMeshes(PP) {
        for (const JP of PP) this.api.disposeGameMesh(JP)
      }
    }
    const If = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      gf = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function jf(PP) {
      let {
        market: JP,
        markers: RP
      } = PP;
      (0, LP.l)(MA, null);
      const AP = JP.getView();
      if (null === AP || void 0 === AP || !AP.waypoints.length) return null;
      const {
        job: fP,
        waypoints: sP
      } = AP, SP = "marketDeliver" === fP.kind ? [] : fP.goods;
      return (0, nP.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: sP.map((PP => {
          var JP, AP;
          return (0, nP.jsx)(vf, {
            waypoint: PP,
            left: null !== (JP = null === (AP = SP.find((JP => {
              let [RP] = JP;
              return RP === PP.item
            }))) || void 0 === AP ? void 0 : AP[1]) && void 0 !== JP ? JP : null,
            bind: RP.waypoints.bindMarker(PP.key)
          }, PP.key)
        }))
      })
    }

    function vf(PP) {
      let {
        waypoint: {
          icon: JP,
          item: RP,
          label: AP
        },
        left: fP,
        bind: sP
      } = PP;
      return (0, nP.jsxs)(yf, {
        bind: sP,
        look: gf[JP],
        label: AP,
        children: [null !== RP && (0, nP.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, nP.jsx)(pP.d, {
            itemName: RP,
            amount: 0
          })
        }), null !== fP && (0, nP.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", fP]
        }), null === RP && (0, nP.jsx)(ZJ.b, {
          name: If[JP]
        })]
      })
    }

    function yf(PP) {
      let {
        bind: JP,
        look: RP,
        label: AP,
        extra: fP,
        children: sP
      } = PP;
      return (0, nP.jsxs)("div", {
        ref: JP,
        className: yP()("GreenvilleMarketWaypoint", {
          House: "house" === RP,
          Shelf: "shelf" === RP
        }),
        children: ["house" === RP && (0, nP.jsx)(zf, {}), (0, nP.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: sP
        }), fP, (0, nP.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== AP && (0, nP.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: AP
          }), (0, nP.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function zf() {
      const PP = (0, fP.useRef)(null);
      return (0, dR.e)(PP), (0, nP.jsx)("span", {
        ref: PP,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const pf = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class xf {
      constructor(PP) {
        this.market = PP, this.waypoints = new wP.c(pf, "greenvilleGame:marketDistance")
      }
      frame(PP, JP) {
        this.waypoints.setRender(PP);
        const RP = this.market.getView();
        if (RP && this.waypoints.hasMarkers())
          for (const {
              key: AP,
              icon: fP,
              target: sP
            }
            of RP.waypoints) {
            const [PP, SP, GP] = sP;
            if (this.waypoints.update(AP, PP, SP + 1, GP, JP), "marketShelf" === fP && "marketPick" === RP.job.kind) {
              const RP = null !== JP && Math.hypot(PP - JP[0], GP - JP[2]) < 6;
              this.waypoints.toggleClass(AP, "Near", RP)
            }
          }
      }
    }
    const Lf = "greenvilleMapView",
      Hf = {
        open: !1
      };
    class Zf extends pJ {
      constructor(PP, JP, RP) {
        super(Hf, PP, JP), this.nav = RP, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(PP) {
        super.set(PP), this.nav.setFullMapOpen(PP.open)
      }
    }
    var nf = RP(42641),
      Df = RP(42632);
    const Tf = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function hf(PP, JP) {
      return JP.map(((JP, RP) => {
        const AP = JP.lastIndexOf(" "),
          fP = JP.slice(AP + 1);
        let sP = Tf[fP];
        return void 0 === sP && (console.warn(`Greenville street "${JP}" has no suffix abbreviation`), sP = fP), {
          axis: PP,
          line: RP,
          name: JP,
          shortName: JP.slice(0, AP),
          suffix: sP
        }
      }))
    }
    const af = {
        eastWest: hf("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: hf("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Yf = {
        kind: "outside"
      };

    function Wf(PP, JP, RP) {
      return 100 * (PP + 1) + JP + (RP ? 1 : 0)
    }

    function mf(PP, JP, RP, AP) {
      return {
        x0: ZA + PP,
        z0: ZA + JP,
        x1: ZA + PP + RP - 1,
        z1: ZA + JP + AP - 1
      }
    }
    let Of = null;

    function rf(PP, JP, RP, AP) {
      if (AP && "outside" !== AP.kind) {
        const {
          box: RP
        } = AP;
        if (!hA(RP, PP, JP) && hA({
            x0: RP.x0 - 2,
            z0: RP.z0 - 2,
            x1: RP.x1 + 2,
            z1: RP.z1 + 2
          }, PP, JP)) return AP
      }
      return function(PP, JP, RP) {
        const {
          eastWest: AP,
          northSouth: fP
        } = af;
        switch (PP.kind) {
          case "outside":
            return Yf;
          case "street": {
            const JP = PP.segment * DA + nA,
              RP = PP.line * DA;
            return {
              kind: "street",
              box: "eastWest" === PP.axis ? mf(JP, RP, DA - nA, nA) : mf(RP, JP, nA, DA - nA),
              street: af[PP.axis][PP.line],
              block: 100 * (PP.segment + 1)
            }
          }
          case "junction": {
            const sP = mf(PP.column * DA, PP.row * DA, nA, nA),
              SP = [AP[PP.row], fP[PP.column]],
              GP = "street" === (null === RP || void 0 === RP ? void 0 : RP.kind) ? RP.street : "junction" === (null === RP || void 0 === RP ? void 0 : RP.kind) ? RP.along : null,
              lP = GP && SP.includes(GP) ? GP : Math.abs(Math.sin(JP)) > Math.abs(Math.cos(JP)) ? SP[0] : SP[1];
            return {
              kind: "junction",
              box: sP,
              along: lP,
              cross: lP === SP[0] ? SP[1] : SP[0]
            }
          }
          case "plot": {
            const JP = PP.column * DA + nA + PP.dx * nA,
              RP = PP.row * DA + nA + PP.dz * nA,
              fP = 0 === PP.dz;
            return {
              kind: "plot",
              box: mf(JP, RP, nA, nA),
              plotId: (sP = (ZA + JP) / nA, SP = (ZA + RP) / nA, Of || (Of = new Map(WA().map(((PP, JP) => {
                let {
                  chunk: RP
                } = PP;
                return [`${RP[0]},${RP[2]}`, JP + 1]
              })))), Of.get(`${sP},${SP}`)),
              number: Wf(PP.column, 0 === PP.dx ? 30 : 70, fP),
              street: AP[fP ? PP.row : PP.row + 1],
              neighbourhood: PP.neighbourhood
            }
          }
          case "tile": {
            const {
              column: JP,
              row: RP,
              district: fP
            } = PP;
            return {
              kind: "tile",
              box: mf(JP * DA + nA, RP * DA + nA, DA - nA, DA - nA),
              district: fP,
              number: Wf(JP, 50, !0),
              street: AP[RP]
            }
          }
        }
        var sP, SP
      }(function(PP, JP) {
        const RP = PP - ZA,
          AP = JP - ZA;
        if (RP < 0 || AP < 0 || RP >= TA || AP >= TA) return {
          kind: "outside"
        };
        const fP = Math.floor(RP / DA),
          sP = Math.floor(AP / DA),
          SP = RP - fP * DA - nA,
          GP = AP - sP * DA - nA;
        if (SP < 0 && GP < 0) return {
          kind: "junction",
          column: fP,
          row: sP
        };
        if (GP < 0) return {
          kind: "street",
          axis: "eastWest",
          line: sP,
          segment: fP
        };
        if (SP < 0) return {
          kind: "street",
          axis: "northSouth",
          line: fP,
          segment: sP
        };
        const lP = aA[sP][fP];
        return "residential" === lP.kind ? {
          kind: "plot",
          column: fP,
          row: sP,
          dx: Math.floor(SP / nA),
          dz: Math.floor(GP / nA),
          neighbourhood: lP.name
        } : {
          kind: "tile",
          column: fP,
          row: sP,
          district: lP.district
        }
      }(PP, JP), RP, AP)
    }

    function Xf(PP) {
      switch (PP.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${PP.along.name}|${PP.cross.name}`;
        case "plot":
        case "tile":
          return `${PP.kind}|${PP.number}|${PP.street.name}`;
        case "street":
          return `street|${PP.block}|${PP.street.name}`
      }
    }
    const of = xA.d.hg, Nf = {
      origin: ZA,
      size: TA,
      cA: -2 * of,
      FA: 4 * of
    }, Ff = new Set(["quarry", "industry"]);
    const kf = {
        origin: 1562 * of,
        size: 13 * of,
        cA: 0,
        FA: 5 * of
      },
      qf = RP.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var ef = RP(42532),
      df = RP(42639),
      Kf = RP(43656),
      Bf = RP(43649),
      Qf = RP(924);
    const Cf = xA.d.hg;
    class Mf {
      constructor(PP, JP, RP) {
        this.api = PP, this.map = JP, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Cf, Cf), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Yy = !1, this.ids = new Uint16Array(Cf * Cf), this.tops = new Int32Array(Cf * Cf), this.edgeIds = new Uint16Array(Cf), this.edgeTops = new Int32Array(Cf), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = PP => {
          this.cancelIdle = null;
          let JP = !1;
          const RP = performance.now();
          let AP = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const fP of this.order) {
              if (!this.readVersions(fP)) continue;
              const sP = !PP.didTimeout && PP.timeRemaining() < 2;
              if (!AP && (sP || performance.now() - RP > 6)) {
                JP = !0;
                break
              }
              AP = !1, this.versions.set(this.current, fP * this.layers), this.paint(fP % this.columns, Math.floor(fP / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(JP ? 0 : 500)
        };
        const {
          origin: AP,
          size: fP,
          cA: sP,
          FA: SP
        } = JP.area;
        this.columns = fP / Cf, this.lowestLayer = sP / Cf, this.layers = (SP - sP) / Cf, this.plots = new Set(RP.map((PP => {
          let {
            chunkX: JP,
            chunkZ: RP
          } = PP;
          return RP * this.columns + JP
        }))), this.heights = new Int32Array(fP * fP).fill(Kf.g), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = fP, this.canvas.height = fP, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== RP.length ? (this.focusOn(AP + fP / 2, AP + fP / 2), Promise.all([(0, Bf.d)(), this.drawBakedMap()]).then((PP => {
          let [JP] = PP;
          this.colours = {
            lookup: JP,
            drawn: JP.getDrawnIds()
          }
        }), (PP => {
          console.error("Greenville map: block colours failed to load", PP)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(PP) {
        this.host = PP, null === PP || void 0 === PP || PP.replaceChildren(this.canvas)
      }
      focusOn(PP, JP) {
        const {
          columns: RP
        } = this, {
          origin: AP
        } = this.map.area, fP = Math.min(RP - 1, Math.max(0, Math.floor((PP - AP) / Cf))), sP = Math.min(RP - 1, Math.max(0, Math.floor((JP - AP) / Cf)));
        fP === this.focus.column && sP === this.focus.row || (this.focus = {
          column: fP,
          row: sP
        }, this.order = [...this.plots].sort(((PP, JP) => Math.hypot(PP % RP - fP, Math.floor(PP / RP) - sP) - Math.hypot(JP % RP - fP, Math.floor(JP / RP) - sP))))
      }
      forget(PP, JP) {
        const RP = JP * this.columns + PP;
        this.stale[RP] = 1, this.versions.fill(NaN, RP * this.layers, (RP + 1) * this.layers)
      }
      dispose() {
        var PP, JP;
        null !== this.timer && clearTimeout(this.timer), null === (PP = this.cancelIdle) || void 0 === PP || PP.call(this), this.host = null, this.Yy = !0, null === (JP = this.baked) || void 0 === JP || JP.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const PP = await fetch(this.map.imageUrl);
          if (!PP.ok) throw new Error(`HTTP ${PP.status}`);
          const JP = await createImageBitmap(await PP.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Yy) return void JP.close();
          this.baked = JP, this.context.drawImage(JP, 0, 0)
        } catch (PP) {
          console.error("Greenville map: the baked map failed to load", PP)
        }
      }
      schedule(PP) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, Qf.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), PP)
      }
      readVersions(PP) {
        const {
          origin: JP
        } = this.map.area, RP = JP / Cf + PP % this.columns, AP = JP / Cf + Math.floor(PP / this.columns);
        let fP = !1;
        for (let SP = 0; SP < this.layers; SP++) {
          var sP;
          const JP = null !== (sP = this.api.getChunkVersion(RP, this.lowestLayer + SP, AP)) && void 0 !== sP ? sP : 0;
          this.current[SP] = JP, fP ||= JP !== this.versions[PP * this.layers + SP]
        }
        return fP
      }
      repaintIfPainted(PP, JP) {
        const RP = JP * this.columns + PP;
        PP < this.columns && JP < this.columns && 1 === this.painted[RP] && this.versions.fill(NaN, RP * this.layers, (RP + 1) * this.layers)
      }
      storeHeights(PP, JP) {
        const {
          size: RP
        } = this.map.area;
        let AP = !1,
          fP = !1;
        for (let sP = 0; sP < this.ids.length; sP++) {
          const SP = sP % Cf,
            GP = Math.floor(sP / Cf),
            lP = (JP * Cf + GP) * RP + PP * Cf + SP,
            wP = 0 === this.ids[sP] ? Kf.g : this.tops[sP];
          this.heights[lP] !== wP && (AP ||= SP === Cf - 1, fP ||= GP === Cf - 1, this.heights[lP] = wP)
        }
        AP && this.repaintIfPainted(PP + 1, JP), fP && this.repaintIfPainted(PP, JP + 1)
      }
      readEdgeHeights(PP, JP, RP, AP, fP) {
        const {
          origin: sP,
          size: SP,
          cA: GP,
          FA: lP
        } = this.map.area;
        this.api.readColumnTops(PP, JP, RP, AP, GP, lP, fP, this.edgeIds, this.edgeTops);
        const wP = RP - PP;
        for (let IP = 0; IP < Cf; IP++) {
          const RP = (JP - sP + Math.floor(IP / wP)) * SP + PP - sP + IP % wP;
          this.heights[RP] = 0 === this.edgeIds[IP] ? Kf.g : this.edgeTops[IP]
        }
      }
      paint(PP, JP, RP, AP) {
        const {
          origin: fP,
          size: sP,
          cA: SP,
          FA: GP
        } = this.map.area, lP = JP * this.columns + PP, wP = 1 === this.stale[lP];
        this.stale[lP] = 0;
        const IP = fP + PP * Cf,
          gP = fP + JP * Cf,
          jP = sP - (PP + 1) * Cf,
          {
            ids: vP,
            tops: yP,
            heights: zP
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(wP && (this.context.clearRect(jP, JP * Cf, Cf, Cf), this.baked && this.context.drawImage(this.baked, jP, JP * Cf, Cf, Cf, jP, JP * Cf, Cf, Cf), vP.fill(0), this.storeHeights(PP, JP)));
        this.painted[lP] = 1, this.api.readColumnTops(IP, gP, IP + Cf, gP + Cf, SP, GP, AP, vP, yP), this.storeHeights(PP, JP), this.plots.has(lP - 1) || this.readEdgeHeights(IP - 1, gP, IP, gP + Cf, AP), this.plots.has(lP - this.columns) || this.readEdgeHeights(IP, gP - 1, IP + Cf, gP, AP);
        const pP = this.image.data;
        for (let xP = 0; xP < Cf; xP++)
          for (let AP = 0; AP < Cf; AP++) {
            const fP = 4 * (xP * Cf + Cf - 1 - AP),
              SP = vP[xP * Cf + AP];
            if (0 === SP) {
              pP[fP + 3] = 0;
              continue
            }
            const GP = PP * Cf + AP,
              lP = JP * Cf + xP;
            RP.drawPixel(pP, fP, SP, yP[xP * Cf + AP], zP[(lP - 1) * sP + GP], zP[lP * sP + GP - 1])
          }
        this.context.putImageData(this.image, jP, JP * Cf)
      }
    }
    const Uf = 5 * Math.PI / 180,
      tf = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class bf {
      constructor(PP) {
        this.onTerrainHost = PP, this.terrainHost = null, this.dg = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...tf
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = PP => {
          this.terrainHost = PP, this.onTerrainHost()
        }, this.mountWorld = PP => {
          var JP;
          this.dg = PP, this.written = {
            ...tf
          }, null === (JP = this.worldResize) || void 0 === JP || JP.disconnect(), this.worldResize = null, PP && (this.worldResize = new ResizeObserver((PP => {
            let [JP] = PP;
            this.worldPx = {
              width: JP.contentRect.width,
              height: JP.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(PP))
        }, this.mountArrow = PP => {
          var JP;
          this.arrowTrack = PP, this.arrow = null !== (JP = null === PP || void 0 === PP ? void 0 : PP.querySelector(".GreenvilleNavArrow")) && void 0 !== JP ? JP : null, this.written = {
            ...tf
          }
        }, this.mountGoal = PP => {
          this.goalTrack = PP, PP && (PP.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(PP) {
        this.goal = PP, this.goalTrack && (this.goalTrack.hidden = null === PP), this.written.left = NaN
      }
      write(PP, JP, RP, AP, fP, sP, SP) {
        const {
          dg: GP,
          arrowTrack: lP,
          arrow: wP,
          written: IP
        } = this;
        if (!GP || !lP || !wP) return;
        const gP = Math.abs(Math.atan2(Math.sin(RP - IP.heading), Math.cos(RP - IP.heading))),
          jP = sP !== IP.scale,
          {
            width: vP,
            height: yP
          } = this.worldPx,
          zP = jP || !(Math.hypot((AP - IP.left) * vP, (fP - IP.top) * yP) < 1),
          pP = jP || !(Math.hypot(PP - IP.u, JP - IP.v) * Math.min(vP, yP) * sP < 1);
        zP && (this.written.left = AP, this.written.top = fP, GP.style.transform = `translate(${100*AP}%, ${100*fP}%) scale(${sP})`, this.writeGoal(AP, fP, sP)), pP && (this.written.u = PP, this.written.v = JP, lP.style.transform = `translate(${100*PP}%, ${100*JP}%)`), (jP || gP >= Uf) && (wP.style.transform = `translate(-50%, -50%) scale(${1/sP}) rotate(${180+180*RP/Math.PI}deg)`, this.written.heading = RP), jP && (GP.style.setProperty("--greenville-map-unzoom", String(1 / sP)), GP.style.setProperty("--greenville-map-fade", String(SP)), this.written.scale = sP)
      }
      writeGoal(PP, JP, RP) {
        const {
          goal: AP,
          goalTrack: fP
        } = this;
        if (!AP || !fP) return;
        const sP = PP + AP[0] * RP - .5,
          SP = JP + AP[1] * RP - .5,
          GP = Math.min(1, .4 / Math.max(Math.abs(sP), Math.abs(SP)));
        fP.style.transform = `translate(${100*(.5+sP*GP)}%, ${100*(.5+SP*GP)}%)`
      }
    }
    const Vf = "greenvilleNavAddress",
      Ef = "greenvilleNavPlots",
      uf = "greenvilleNavMarkers",
      Ps = {
        kind: "outside"
      };
    class Rs {
      constructor(PP, JP, RP, AP) {
        this.map = PP, this.publishAddress = JP, this.publishPlots = RP, this.publishMarkers = AP, this.address = Ps, this.addressKey = Xf(Ps), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = df.d, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new bf(this.placeTerrain), this.fullMap = new bf(this.placeTerrain);
        const {
          origin: fP,
          size: sP
        } = PP.area;
        this.logLocalScale = Math.log(sP / 80), this.plots = {
          plots: (PP.city ? WA() : []).map(((PP, JP) => {
            let {
              chunk: RP,
              facing: AP
            } = PP;
            return {
              plotId: JP + 1,
              chunkX: RP[0] - fP / xA.d.hg,
              chunkZ: RP[2] - fP / xA.d.hg,
              facing: AP,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(PP) {
        this.terrain = new Mf(PP, this.map, this.plots.plots)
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
      setGoal(PP) {
        const {
          origin: JP,
          size: RP
        } = this.map.area;
        this.minimap.setGoal(PP && [(JP + RP - PP.x) / RP, (PP.z - JP) / RP])
      }
      Xg(PP) {
        const JP = [...this.plots.plots];
        for (const [sP, SP, GP] of "plotsAll" === PP[0] ? PP[1] : [PP[1]]) {
          const PP = JP[sP - 1];
          var RP;
          if (PP.state === SP && PP.mine === GP || (JP[sP - 1] = {
              ...PP,
              state: SP,
              mine: GP
            }), PP.state !== SP) null === (RP = this.terrain) || void 0 === RP || RP.forget(PP.chunkX, PP.chunkZ)
        }
        this.plots = {
          plots: JP,
          animate: "plotsOne" === PP[0]
        };
        const AP = JP.find((PP => PP.mine)),
          fP = this.map.area.origin / xA.d.hg;
        this.homeGate = AP ? function(PP, JP, RP) {
          const AP = PP[0] * HA,
            fP = PP[2] * HA,
            sP = HA / 2 + .5;
          return "north" === JP ? [AP + sP, fP - RP] : [AP + HA - sP, fP + HA + RP]
        }([AP.chunkX + fP, 0, AP.chunkZ + fP], AP.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(PP) {
        this.markers = PP.map((PP => {
          const [JP, RP] = [this.toMapUnits(PP[2]), this.toMapUnits(PP[3])];
          return "mapPlace" === PP[0] ? {
            kind: "place",
            place: PP[1],
            x: JP,
            z: RP
          } : {
            kind: "npc",
            face: null === PP[1] ? "npc" : `npc_${PP[1]}`,
            x: JP,
            z: RP
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(PP) {
        PP !== this.fullMapOpen && (this.fullMapOpen = PP, this.fullMapZoom = df.d, this.placeTerrain())
      }
      setFullMapZoom(PP) {
        this.fullMapZoom = PP
      }
      frame(PP, JP, RP) {
        if (!JP) return;
        const AP = Math.floor(JP[0]),
          fP = Math.floor(JP[1]),
          sP = Math.floor(JP[2]),
          {
            origin: SP,
            size: GP
          } = this.map.area;
        if (AP !== this.block.x || fP !== this.block.y || sP !== this.block.z) {
          AP === this.block.x && sP === this.block.z || (this.terrain.focusOn(AP, sP), this.address = rf(AP, sP, PP.cameraHeading, this.address)), this.block = {
            x: AP,
            y: fP,
            z: sP
          };
          const JP = this.map.city && (lP = this.address, wP = fP, IP = this.inSewers, !(wP >= (IP ? -1 : -3)) && ("street" === lP.kind || "junction" === lP.kind || "tile" === lP.kind && !Ff.has(lP.district))),
            RP = Xf(this.address);
          RP === this.addressKey && JP === this.inSewers || (this.addressKey = RP, this.inSewers = JP, this.publishAddress(this.address))
        }
        var lP, wP, IP;
        const gP = performance.now(),
          jP = function(PP, JP, RP, AP) {
            return !PP || AP || "tile" === JP.kind && "quarry" === JP.district ? 1 : RP || "plot" !== JP.kind && "tile" !== JP.kind ? 0 : 1
          }(this.map.city, this.address, RP, this.inSewers);
        if (this.zoom !== jP) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const PP = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(gP - this.lastFrameMs) / 150);
          this.zoom += (jP - this.zoom) * (Number.isNaN(PP) ? 1 : PP), Math.abs(jP - this.zoom) < .002 && (this.zoom = jP)
        }
        this.lastFrameMs = gP;
        const vP = (SP + GP - JP[0]) / GP,
          yP = (JP[2] - SP) / GP,
          zP = PP.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: PP,
            x: JP,
            y: RP
          } = this.fullMapZoom;
          this.fullMap.write(vP, yP, zP, JP, RP, PP, 0)
        } else if (this.isMapShown()) {
          const PP = Math.exp(this.zoom * this.logLocalScale),
            JP = vP + (.5 - vP) * this.zoom - vP * PP,
            RP = yP + (.5 - yP) * this.zoom - yP * PP;
          this.minimap.write(vP, yP, zP, JP, RP, PP, this.zoom)
        }
      }
      toMapUnits(PP) {
        return (PP - this.map.area.origin) / xA.d.hg
      }
    }
    const As = TA / xA.d.hg,
      fs = `matrix(-1 0 0 1 ${As} 0)`,
      ss = .08,
      Ss = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      Gs = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      ls = {
        quarry: mA.mining,
        industry: mA.demolition,
        market: mA.market,
        lumberMill: mA.woodcutting,
        farm: mA.farming,
        dealership: "Light Blue Car"
      },
      ws = {
        drillBay: mA.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: mA.demolition,
        farmField: mA.farming,
        woods: mA.woodcutting
      },
      Is = aA.flatMap(((PP, JP) => PP.map(((PP, RP) => ({
        tile: PP,
        x: 1 + 3 * RP,
        z: 1 + 3 * JP
      }))))),
      gs = Is.flatMap((PP => {
        let {
          tile: JP,
          x: RP,
          z: AP
        } = PP;
        return "residential" === JP.kind ? [] : [{
          tile: JP,
          x: RP,
          z: AP
        }]
      })),
      vs = Is.flatMap((PP => {
        let {
          tile: JP,
          x: RP,
          z: AP
        } = PP;
        return "residential" === JP.kind ? [{
          name: JP.name,
          x: RP,
          z: AP
        }] : []
      })),
      ys = [...af.eastWest, ...af.northSouth],
      zs = {
        "--greenville-sewers-fog": 32 / (2 * TA) * 100 + "%"
      },
      ps = {
        "--greenville-map-tile": 2 / As * 100 + "cqw"
      };

    function xs(PP, JP) {
      return {
        left: (As - PP) / As * 100 + "%",
        top: JP / As * 100 + "%"
      }
    }

    function Ls(PP) {
      let {
        axis: JP,
        line: RP
      } = PP;
      const AP = .3,
        fP = 3 * RP + AP,
        sP = As - .6;
      return "eastWest" === JP ? {
        x: AP,
        y: fP,
        width: sP,
        height: .4
      } : {
        x: fP,
        y: AP,
        width: .4,
        height: sP
      }
    }

    function Hs(PP) {
      let {
        controller: JP,
        full: RP = !1
      } = PP;
      const AP = RP ? JP.fullMap : JP.minimap;
      (0, LP.l)(Ef, null), (0, LP.l)(Vf, null);
      const fP = JP.isInSewers(),
        {
          plots: sP,
          animate: SP
        } = JP.getPlots(),
        {
          city: GP
        } = JP.map;
      return (0, nP.jsxs)("div", {
        className: yP()("GreenvilleNavMap", {
          Full: RP,
          Sewers: fP
        }),
        style: RP ? ps : void 0,
        children: [(0, nP.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: AP.mountWorld,
          children: (0, nP.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [GP && (0, nP.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${As} ${As}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, nP.jsxs)("g", {
                transform: fs,
                children: [(0, nP.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: As,
                  height: As
                }), ys.map((PP => (0, nP.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...Ls(PP)
                }, PP.name))), gs.map((PP => {
                  let {
                    tile: JP,
                    x: RP,
                    z: AP
                  } = PP;
                  return (0, nP.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": JP.district,
                    x: RP,
                    y: AP,
                    width: 2,
                    height: 2
                  }, JP.district)
                })), sP.map((PP => (0, nP.jsx)(Ds, {
                  plot: PP,
                  animate: SP
                }, PP.plotId)))]
              })
            }), (0, nP.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: AP.mountTerrain
            }), GP && (0, nP.jsxs)(nP.Fragment, {
              children: [(0, nP.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${As} ${As}`,
                preserveAspectRatio: "none",
                children: (0, nP.jsx)("g", {
                  transform: fs,
                  children: sP.map((PP => (0, nP.jsx)("rect", {
                    className: yP()("GreenvilleNavLot", {
                      Vacant: "vacant" === PP.state,
                      Loading: "loading" === PP.state,
                      Mine: PP.mine
                    }),
                    x: PP.chunkX + ss,
                    y: PP.chunkZ + ss,
                    width: .84,
                    height: .84
                  }, PP.plotId)))
                })
              }), fP && (0, nP.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: qf,
                alt: "",
                draggable: !1
              }), gs.map((PP => {
                let {
                  tile: JP,
                  x: RP,
                  z: AP
                } = PP;
                const fP = ls[JP.district];
                return fP && (0, nP.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: xs(RP + 1, AP + 1),
                  children: (0, nP.jsx)(pP.d, {
                    itemName: fP,
                    amount: 0
                  })
                }, JP.district)
              })), RP && (0, nP.jsx)(Zs, {}), (0, nP.jsx)(ns, {
                controller: JP
              })]
            }), (0, nP.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: AP.mountArrow,
              children: [fP && (0, nP.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: zs
              }), (0, nP.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, nP.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, nP.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), sP.map((PP => PP.mine && (0, nP.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: xs(PP.chunkX + .5, PP.chunkZ + ("north" === PP.facing ? 0 : 1)),
              children: (0, nP.jsx)(ZJ.b, {
                name: "house"
              })
            }, PP.plotId)))]
          })
        }), !RP && (0, nP.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: JP.minimap.mountGoal,
          children: (0, nP.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, nP.jsx)(ZJ.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Zs() {
      return (0, nP.jsxs)(nP.Fragment, {
        children: [gs.map((PP => {
          let {
            tile: JP,
            x: RP,
            z: AP
          } = PP;
          return (0, nP.jsx)("span", {
            className: yP()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: JP.district in ls
            }),
            style: xs(RP + 1, AP + 1),
            children: YA[JP.district]
          }, JP.district)
        })), vs.map((PP => {
          let {
            name: JP,
            x: RP,
            z: AP
          } = PP;
          return (0, nP.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: xs(RP + 1, AP + 1),
            children: JP
          }, JP)
        }))]
      })
    }

    function ns(PP) {
      let {
        controller: JP
      } = PP;
      return (0, LP.l)(uf, null), (0, nP.jsx)(nP.Fragment, {
        children: JP.getMarkers().map(((PP, JP) => (0, nP.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: xs(PP.x, PP.z),
          children: ["npc" === PP.kind && (0, nP.jsx)(ef.e, {
            icon: PP.face
          }), "place" === PP.kind && (0, nP.jsx)(pP.d, {
            itemName: ws[PP.place],
            amount: 0
          })]
        }, JP)))
      })
    }
    const Ds = (0, fP.memo)((function(PP) {
      let {
        plot: JP,
        animate: RP
      } = PP;
      const AP = (0, fP.useRef)(null),
        sP = (0, fP.useRef)(JP.state),
        SP = (0, fP.useRef)(null);
      return (0, fP.useLayoutEffect)((() => {
        var PP;
        const fP = sP.current;
        sP.current = JP.state, fP !== JP.state && (null === (PP = SP.current) || void 0 === PP || PP.cancel(), RP && !(0, IP.b)() && ("built" === JP.state ? SP.current = AP.current.animate(Ss, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === JP.state && (SP.current = AP.current.animate(Gs, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [JP.state]), (0, fP.useEffect)((() => () => {
        var PP;
        null === (PP = SP.current) || void 0 === PP || PP.cancel()
      }), []), (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: JP.chunkX + ss,
          y: JP.chunkZ + ss,
          width: .84,
          height: .84
        }), (0, nP.jsx)("rect", {
          ref: AP,
          className: yP()("GreenvilleNavPlotRoof", {
            Loading: "loading" === JP.state,
            Built: "built" === JP.state,
            Mine: JP.mine
          }),
          x: JP.chunkX + ss,
          y: JP.chunkZ + ss,
          width: .84,
          height: .84
        })]
      })
    }));

    function Ts(PP) {
      let {
        controller: JP,
        nav: RP
      } = PP;
      const AP = (0, LP.l)(Lf, JP.getView()),
        {
          t: sP
        } = (0, XP.A)(),
        SP = (0, fP.useRef)(null);
      return (0, nP.jsx)(WJ, {
        open: AP.open,
        onDismiss: JP.dismiss,
        title: sP("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, nP.jsxs)("div", {
          ref: SP,
          className: "GreenvilleMapFrame",
          children: [(0, nP.jsx)(Hs, {
            controller: RP,
            full: !0
          }), (0, nP.jsx)(hs, {
            frame: SP,
            nav: RP
          })]
        })
      })
    }

    function hs(PP) {
      let {
        frame: JP,
        nav: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)(), sP = (0, Df.c)(JP, !0, "", 1);
      return (0, fP.useEffect)((() => {
        RP.setFullMapZoom(sP.view)
      }), [RP, sP.view]), (0, nP.jsx)(nf.d, {
        zoom: sP,
        zoomInLabel: AP("greenvilleGame:mapZoomIn"),
        zoomOutLabel: AP("greenvilleGame:mapZoomOut")
      })
    }
    var as = RP(1817);

    function Ys(PP) {
      let {
        controller: JP,
        onOpen: RP
      } = PP;
      const [AP, sP] = (0, fP.useState)((() => JP.isMapShown()));
      (0, LP.h)(Vf, (() => {
        sP(JP.isMapShown())
      }));
      const SP = (0, xP.d)(),
        {
          isTouchScreen: GP
        } = (0, OP.q)(["isTouchScreen"]),
        {
          t: lP
        } = (0, XP.A)(),
        [wP, IP] = (0, fP.useState)(null);
      return function(PP) {
        (0, fP.useLayoutEffect)((() => {
          if (!PP) return;
          const JP = PP.closest(".GreenvilleHudColumnStack"),
            RP = new ResizeObserver((() => {
              PP.offsetWidth > 0 && JP.style.setProperty("--greenville-map-width", `${PP.offsetWidth}px`)
            }));
          return RP.observe(PP), () => {
            RP.disconnect()
          }
        }), [PP])
      }(wP), (0, nP.jsx)("div", {
        className: yP()("GreenvilleNavRoom", {
          Hidden: SP || !AP
        }),
        children: (0, nP.jsxs)("button", {
          ref: IP,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": lP("greenvilleGame:map"),
          ...(0, as.f)(RP, "pointerup"),
          onMouseDown: PP => {
            PP.preventDefault()
          },
          children: [(0, nP.jsx)(Hs, {
            controller: JP
          }), (0, nP.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [GP && (0, nP.jsx)(ZJ.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !GP && (0, nP.jsx)(rP.b, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const is = RP.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      Ws = RP.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      ms = {
        area: Nf,
        imageUrl: is,
        city: !0
      },
      Os = {
        area: kf,
        imageUrl: Ws,
        city: !1
      };

    function rs(PP) {
      return PP >= 75 ? "face-smile" : PP >= 50 ? "face-diagonal-mouth" : PP >= 25 ? "face-worried" : "face-dizzy"
    }

    function Xs(PP) {
      const JP = Math.round(PP);
      return `${JP>0?"+":""}${JP}%`
    }

    function os(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(wA, null);
      const RP = JP.getMood();
      return RP ? (0, nP.jsx)(zP.f, {
        placement: "statBars",
        children: (0, nP.jsx)(Ns, {
          mood: RP
        })
      }) : null
    }

    function Ns(PP) {
      let {
        mood: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)(), AP = function(PP) {
        const [, JP] = (0, fP.useState)(0);
        return (0, fP.useEffect)((() => {
          const RP = PP - performance.now();
          if (RP <= 0) return;
          const AP = window.setTimeout((() => {
            JP((PP => PP + 1))
          }), RP);
          return () => {
            window.clearTimeout(AP)
          }
        }), [PP]), PP > performance.now()
      }(JP.restedEndsAt), {
        energy: sP,
        breakEvenEnergy: SP,
        luckPercent: GP
      } = JP, lP = null !== GP && void 0 !== GP ? GP : JP.earningsPercent;
      return (0, nP.jsxs)("div", {
        className: yP()("GreenvilleMoodChip", {
          Exhausted: sP < 25,
          Rested: AP,
          Tired: !AP && sP < SP && sP >= 25,
          Drained: !AP && sP < 25
        }),
        role: "img",
        "aria-label": RP("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(sP)
        }),
        children: [(0, nP.jsx)(ZJ.b, {
          name: rs(sP),
          className: "GreenvilleMoodChipFace"
        }), AP && (0, nP.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: RP("greenvilleGame:moodRestedGlyph")
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${SP}%`
          },
          children: [(0, nP.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, nP.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,sP))/100})`
              }
            })
          }), (0, nP.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === GP && (0, nP.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, nP.jsx)(pP.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, nP.jsxs)("span", {
          className: yP()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(lP) > 0,
            Negative: Math.round(lP) < 0
          }),
          children: [null !== GP && (0, nP.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: RP("greenvilleGame:luck")
          }), Xs(lP)]
        }), JP.adBoosted && (0, nP.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, nP.jsx)(ZJ.b, {
            name: "bolt"
          })
        })]
      })
    }

    function cs(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(lA, null);
      const RP = JP.getPlace();
      return "hudHome" !== (null === RP || void 0 === RP ? void 0 : RP.kind) || null === RP.runStartedAt ? null : (0, nP.jsx)(zP.f, {
        placement: "topCentre",
        children: (0, nP.jsx)(Fs, {
          startedAt: RP.runStartedAt
        })
      })
    }

    function Fs(PP) {
      let {
        startedAt: JP
      } = PP;
      const RP = Math.max(0, Math.floor(-(0, VA.e)(JP)));
      return (0, nP.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, nP.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(RP / 60), ":", String(RP % 60).padStart(2, "0")]
        })
      })
    }
    const ks = "greenvilleSmugglerView",
      qs = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class es extends pJ {
      constructor(PP, JP, RP, AP) {
        super(qs, PP, JP), this.onBought = AP, this.purchases = void 0, this.day = 0, this.select = PP => {
          this.set({
            ...this.getView(),
            selected: PP
          })
        }, this.buy = PP => {
          const JP = this.getView();
          JP.open && this.purchases.ig() && !JP.soldOutSlots.includes(PP) && this.purchases.push([this.day, PP])
        }, this.purchases = new yJ(((PP, JP) => {
          let [AP, fP] = PP;
          RP(AP, fP, JP)
        }), (() => {}))
      }
      Xg(PP) {
        if ("close" === PP[0]) return void this.close();
        const [JP, RP, AP, fP, sP, SP] = PP;
        null !== SP && this.purchases.takeAnswer(SP[0]);
        const GP = this.getView();
        if ("update" === JP && !GP.open) return;
        this.day = RP;
        const lP = AP.findIndex(((PP, JP) => !sP.includes(JP)));
        let wP = "update" === JP ? GP : qs;
        if (null !== SP) {
          const [, PP, JP] = SP;
          wP = {
            statusKey: null === PP ? JP : "greenvilleGame:smugglerBought",
            boughtSlot: PP
          }
        }
        const IP = {
          open: !0,
          deals: AP,
          soldOutSlots: sP,
          selected: GP.open ? GP.selected : Math.max(0, lP),
          rotatesAtMs: Date.now() + fP,
          statusKey: wP.statusKey,
          boughtSlot: wP.boughtSlot
        };
        "open" === JP ? this.show(IP) : this.set(IP), null !== SP && null !== SP[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var ds = RP(42648);
    const Ks = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Bs(PP) {
      let {
        deal: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)(), [AP, fP] = JP;
      return (0, nP.jsxs)(nP.Fragment, {
        children: [(0, nP.jsx)(YJ, {
          item: AP
        }), fP > 1 && ` ${RP("greenvilleGame:smugglerAmount",{amount:fP})}`]
      })
    }

    function Qs(PP, JP) {
      return PP.boughtSlot === JP ? "bought" : PP.soldOutSlots.includes(JP) ? "soldOut" : "forSale"
    }

    function Cs(PP) {
      let [, , JP, RP] = PP;
      return JP < RP
    }

    function Ms(PP) {
      let {
        state: JP,
        deal: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nP.Fragment, {
        children: ["bought" === JP && (0, nP.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: AP("greenvilleGame:smugglerJustBought")
        }), "soldOut" === JP && (0, nP.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: AP("greenvilleGame:smugglerSoldOut")
        }), "forSale" === JP && Cs(RP) && (0, nP.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, nP.jsx)(ZJ.b, {
            name: "cloud-fog"
          }), AP("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const Us = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function ts(PP) {
      let {
        view: JP,
        gold: RP,
        controller: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), sP = JP.selected, SP = JP.deals[sP], [GP, , lP, wP] = SP, IP = Qs(JP, sP), gP = lP > RP;
      return (0, nP.jsxs)(XJ, {
        icon: (0, nP.jsx)(iJ, {
          item: GP
        }),
        name: (0, nP.jsx)(Bs, {
          deal: SP
        }),
        badges: (0, nP.jsx)(Ms, {
          state: IP,
          deal: SP
        }),
        children: [(0, nP.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, nP.jsxs)("div", {
            children: [(0, nP.jsx)("dt", {
              children: fP("greenvilleGame:smugglerPrice")
            }), (0, nP.jsx)("dd", {
              children: (0, nP.jsx)(JR, {
                amount: lP,
                fullAmount: "forSale" === IP ? wP : lP,
                held: "forSale" === IP ? RP : void 0
              })
            })]
          })
        }), (0, nP.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === IP && gP && (0, nP.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fP("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, nP.jsx)(nJ.j, {
            disabled: "forSale" !== IP || gP,
            onClick: () => {
              AP.buy(sP)
            },
            children: fP(Us[IP])
          })]
        })]
      })
    }

    function bs(PP) {
      var JP;
      let {
        controller: RP
      } = PP;
      const AP = (0, LP.l)(ks, RP.getView()),
        fP = sJ(),
        {
          t: sP
        } = (0, XP.A)(),
        SP = (0, ds.b)(Ks, AP.rotatesAtMs, AP.open);
      return 0 === AP.deals.length ? null : (0, nP.jsxs)(WJ, {
        open: AP.open,
        onDismiss: RP.dismiss,
        title: sP("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, nP.jsx)(AR, {
          children: (0, nP.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: SP
          })
        }),
        status: {
          speaker: sP("greenvilleGame:smugglerName"),
          line: sP(null !== (JP = AP.statusKey) && void 0 !== JP ? JP : "greenvilleGame:smugglerIntro")
        },
        children: [(0, nP.jsx)(OJ, {
          roomy: !0,
          children: AP.deals.map(((PP, JP) => {
            const [sP, , SP] = PP, GP = Qs(AP, JP);
            return (0, nP.jsxs)(rJ, {
              icon: (0, nP.jsx)(iJ, {
                item: sP
              }),
              name: (0, nP.jsx)(Bs, {
                deal: PP
              }),
              selected: JP === AP.selected,
              locked: "soldOut" === GP,
              className: yP()("GreenvilleSmugglerPocket", {
                Bought: "bought" === GP
              }),
              onSelect: () => {
                RP.select(JP)
              },
              children: [(0, nP.jsx)(Ms, {
                state: GP,
                deal: PP
              }), (0, nP.jsx)(JR, {
                amount: SP,
                held: "forSale" === GP ? fP : void 0,
                inTile: !0
              })]
            }, JP)
          }))
        }), (0, nP.jsx)(ts, {
          view: AP,
          gold: fP,
          controller: RP
        })]
      })
    }
    var Vs = RP(37305);
    const Es = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      us = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function PS(PP) {
      return PP ? `${PP.number}|${PP.street.name}` : ""
    }

    function JS(PP) {
      let {
        address: JP,
        large: RP,
        rootRef: AP
      } = PP;
      const sP = function(PP) {
          switch (PP.kind) {
            case "junction":
              return [{
                street: PP.along,
                number: null
              }, {
                street: PP.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: PP.street,
                number: PP.number
              }, null];
            case "street":
              return [{
                street: PP.street,
                number: PP.block
              }, null]
          }
        }(JP),
        SP = RP && "plot" === JP.kind ? JP.neighbourhood : null,
        GP = (0, fP.useRef)(null),
        lP = (0, fP.useRef)(null),
        wP = (0, fP.useRef)(sP),
        gP = (0, fP.useRef)({
          large: RP,
          top: 0,
          height: 0
        }),
        jP = (0, fP.useRef)([]),
        vP = (0, fP.useRef)(null);
      (0, fP.useLayoutEffect)((() => {
        const PP = wP.current;
        if (wP.current = sP, (0, IP.b)()) return;
        const JP = [];
        if (PS(PP[0]) !== PS(sP[0]) && JP.push(GP.current.animate(Es, {
            duration: 180,
            easing: "ease-out"
          })), sP[1] && !PP[1] && JP.push(lP.current.animate(us, {
            duration: 220,
            easing: "ease-out"
          })), JP.length > 0) {
          for (const PP of jP.current) PP.cancel();
          jP.current = JP
        }
      }), [PS(sP[0]), PS(sP[1])]), (0, fP.useLayoutEffect)((() => {
        var PP;
        const JP = AP.current,
          fP = gP.current;
        gP.current = {
          large: RP,
          top: JP.offsetTop,
          height: JP.offsetHeight
        }, fP.large === RP || 0 === fP.height || 0 === JP.offsetHeight || (0, IP.b)() || (null === (PP = vP.current) || void 0 === PP || PP.cancel(), vP.current = JP.animate([{
          transform: `translateY(${fP.top-JP.offsetTop}px) scale(${fP.height/JP.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [RP, SP, PS(sP[0]), PS(sP[1])]), (0, fP.useEffect)((() => {
        const PP = AP.current,
          JP = new ResizeObserver((() => {
            gP.current = {
              ...gP.current,
              top: PP.offsetTop,
              height: PP.offsetHeight
            }
          }));
        return JP.observe(PP.parentElement), () => {
          var PP;
          JP.disconnect();
          for (const JP of jP.current) JP.cancel();
          null === (PP = vP.current) || void 0 === PP || PP.cancel()
        }
      }), [AP]);
      const [zP, pP] = sP;
      return (0, nP.jsxs)("div", {
        ref: AP,
        className: yP()("GreenvilleNavSign", {
          Large: RP
        }),
        children: [(0, nP.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== SP && (0, nP.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: SP
          }), (0, nP.jsx)(RS, {
            blade: zP,
            textRef: GP
          })]
        }), pP && (0, nP.jsx)("div", {
          ref: lP,
          className: "GreenvilleNavBlade",
          children: (0, nP.jsx)(RS, {
            blade: pP
          })
        })]
      })
    }

    function RS(PP) {
      let {
        blade: JP,
        textRef: RP
      } = PP;
      return (0, nP.jsxs)("span", {
        ref: RP,
        className: "GreenvilleNavBladeText",
        children: [null !== JP.number && (0, nP.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: JP.number
        }), (0, nP.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [JP.street.shortName, " ", (0, nP.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: JP.street.suffix
          })]
        })]
      })
    }
    const AS = "4rem",
      fS = `translateY(${AS}) scale(1.4)`,
      sS = [{
        transform: fS,
        opacity: 0
      }, {
        transform: fS,
        opacity: 1,
        offset: .12
      }, {
        transform: fS,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      SS = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function GS(PP) {
      var JP;
      let {
        controller: RP,
        nav: AP
      } = PP;
      (0, LP.l)(lA, null), (0, LP.l)(Vf, null);
      const {
        t: sP
      } = (0, XP.A)(), SP = (0, xP.d)(), GP = (0, fP.useRef)(null), lP = (0, fP.useRef)(null), wP = (0, fP.useRef)(null), gP = (0, fP.useRef)(null), jP = (0, fP.useRef)(null), vP = (0, fP.useRef)(null), yP = (0, PR.l)("hiddenPlayerNames"), [pP, HP] = (0, fP.useState)(null), {
        top: ZP,
        bottom: DP,
        belowToasts: TP
      } = (0, Vs.s)(pP, pP, !1, !0), hP = RP.getPlace(), aP = AP.getAddress(), YP = AP.isInSewers(), iP = hP && function(PP, JP, RP, AP, fP) {
        if (AP) return {
          key: "sewers",
          name: PP("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (JP.kind) {
          case "hudTown":
            return "city" !== JP.place ? {
              key: JP.place,
              name: PP(`greenvilleGame:${JP.place}`),
              eyebrow: null
            } : "tile" === RP.kind ? {
              key: `place|${YA[RP.district]}`,
              name: YA[RP.district],
              eyebrow: null
            } : "outside" === RP.kind ? {
              key: "city|outside",
              name: PP("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const RP = rA(PP, JP.place);
            return {
              key: `place|${RP}`,
              name: RP,
              eyebrow: null
            }
          }
          case "hudHome": {
            const RP = JP.isOwner ? PP("greenvilleGame:placeYourHouse") : PP("greenvilleGame:homePlayersHouse", {
                player: (0, pA.h)(JP.ownerName, fP)
              }),
              AP = `home|${JP.ownerName}|${JP.houseName}`;
            return null === JP.houseName ? {
              key: AP,
              name: RP,
              eyebrow: null
            } : {
              key: AP,
              name: JP.houseName,
              eyebrow: RP
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: PP("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(sP, hP, aP, YP, yP), WP = iP ? iP.key : null;
      (0, fP.useLayoutEffect)((() => {
        var PP, JP, RP, AP;
        if (null === WP) return null === (RP = gP.current) || void 0 === RP || RP.cancel(), void(null === (AP = jP.current) || void 0 === AP || AP.cancel());
        if (GP.current === WP) return;
        if (GP.current = WP, SP) return;
        const fP = (0, IP.b)();
        null === (PP = gP.current) || void 0 === PP || PP.cancel(), gP.current = lP.current.animate(fP ? SS : sS, {
          duration: fP ? 400 : 2200
        }), null === (JP = jP.current) || void 0 === JP || JP.cancel(), !fP && wP.current && (jP.current = wP.current.animate(function(PP) {
          const JP = `0 calc(${AS} + ${(1.4-1)*PP}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: JP,
            offset: .12
          }, {
            translate: JP,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(lP.current.offsetHeight), {
          duration: 2200
        }))
      }), [WP]), (0, fP.useLayoutEffect)((() => () => {
        var PP, JP;
        null === (PP = gP.current) || void 0 === PP || PP.cancel(), null === (JP = jP.current) || void 0 === JP || JP.cancel(), zP.m.set(null)
      }), []);
      const mP = pP && DP;
      if ((0, fP.useLayoutEffect)((() => {
          zP.m.set(mP)
        }), [mP]), !hP) return null;
      let OP = "outside" === aP.kind || YP ? null : aP;
      return !iP || "plot" !== aP.kind && "tile" !== aP.kind ? iP && OP && (null === (JP = vP.current) || void 0 === JP ? void 0 : JP.key) === iP.key && (OP = vP.current.address) : vP.current = {
        key: iP.key,
        address: aP
      }, (0, nP.jsxs)("div", {
        ref: HP,
        className: "GreenvilleTopBar",
        style: {
          "--greenville-top-clearance": null === ZP ? void 0 : `${ZP}px`,
          "--greenville-toasts-clearance": null === TP ? void 0 : `${TP}px`
        },
        children: [iP && (0, nP.jsx)(lS, {
          title: iP,
          tagRef: lP,
          job: YP || "hudJob" !== hP.kind ? null : hP,
          home: YP || "hudHome" !== hP.kind ? null : hP,
          sewers: YP
        }), OP && (0, nP.jsx)(JS, {
          address: OP,
          large: !iP,
          rootRef: wP
        })]
      })
    }

    function lS(PP) {
      let {
        title: JP,
        tagRef: RP,
        job: AP,
        home: fP,
        sewers: sP
      } = PP;
      return (0, nP.jsxs)("div", {
        ref: RP,
        className: yP()("GreenvillePlaceTag", {
          Sewers: sP
        }),
        role: "status",
        children: [null !== JP.eyebrow && (0, nP.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: JP.eyebrow
        }), (0, nP.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: JP.name
        }), AP && (0, nP.jsx)(wS, {
          job: AP
        }), fP && (0, nP.jsx)(gS, {
          home: fP
        })]
      })
    }

    function wS(PP) {
      let {
        job: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)(), {
        level: AP,
        expInto: fP,
        expNeeded: sP
      } = JP, SP = 0 === sP;
      return (0, nP.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, nP.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, nP.jsx)(pP.d, {
            itemName: mA[JP.job],
            amount: 0
          })
        }), (0, nP.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: RP("greenvilleGame:levelShort", {
            level: AP
          })
        }), (0, nP.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": SP ? 100 : Math.round(fP / sP * 100),
          children: (0, nP.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${SP?1:Math.min(1,fP/sP)})`
            }
          })
        }), !SP && (0, nP.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, PJ.c)(fP), "/", (0, PJ.c)(sP)]
        }), SP && (0, nP.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: RP("greenvilleGame:levelMax")
        }), null !== JP.status && (0, nP.jsx)(IS, {
          status: JP.status
        })]
      })
    }

    function IS(PP) {
      let {
        status: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      switch (JP.kind) {
        case "hudTier":
          return (0, nP.jsxs)("span", {
            className: yP()("GreenvillePlaceChip", {
              Locked: JP.locked
            }),
            children: [JP.locked && (0, nP.jsx)(ZJ.b, {
              name: "lock"
            }), RP(`greenvilleGame:${JP.tierKey}`)]
          });
        case "hudBay":
          return (0, nP.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [RP("greenvilleGame:demolitionBayObject", {
              material: RP(`greenvilleGame:${JP.materialKey}`),
              object: RP(`greenvilleGame:${JP.objectKey}`)
            }), (0, nP.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, nP.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${JP.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, nP.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: RP("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, nP.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: RP("greenvilleGame:farmGoldenChance", {
              percent: JP.goldenPercent
            })
          })
      }
    }

    function gS(PP) {
      let {
        home: JP
      } = PP;
      const {
        t: RP
      } = (0, XP.A)();
      return JP.pvp || JP.parkour || !JP.visitorsAllowed ? (0, nP.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [JP.pvp && (0, nP.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: RP("greenvilleGame:houseChipPvp")
        }), JP.parkour && (0, nP.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: RP("greenvilleGame:houseChipParkour")
        }), !JP.visitorsAllowed && (0, nP.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, nP.jsx)(ZJ.b, {
            name: "lock"
          }), RP("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const jS = "greenvilleTutorialView",
      vS = "target",
      yS = "home",
      zS = jJ.b + 1e4,
      pS = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function xS(PP) {
      return null === PP ? "" : "jobs" === PP.kind ? PP.kind : `${PP.owner}|${PP.lineKey}|${PP.action}`
    }
    class LS {
      constructor(PP, JP, RP, AP, fP) {
        this.markers = PP, this.lg = JP, this.send = RP, this.celebrate = AP, this.nav = fP, this.view = pS, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = PP => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: PP
          })
        }, this.skip = PP => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: PP
          })
        }, this.pv = PP => {
          const JP = this.view.picker;
          null === JP || JP.movingIn || PP === this.getLatestHouse() || (this.tries.push(PP), this.set({
            ...this.view,
            picker: {
              ...JP,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const PP = this.view.picker;
          null === PP || PP.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, zS), this.set({
            ...this.view,
            picker: {
              ...PP,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const PP = this.view.picker;
          null !== PP && this.set({
            ...this.view,
            picker: {
              ...PP,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const PP = this.view.picker;
          null !== PP && void 0 !== PP && PP.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...PP,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new yJ(((PP, JP) => {
          RP({
            tutorialAction: "try",
            tutorialHouse: PP,
            greenvilleHouseTryRequestId: JP
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      Xg(PP) {
        switch (PP[0]) {
          case "tutCard": {
            const [, JP, RP, AP, fP, sP, SP, GP, lP] = PP;
            this.setCard({
              kind: "step",
              owner: JP,
              lineKey: RP,
              byDevice: AP,
              count: fP,
              goal: sP,
              action: SP,
              target: GP && {
                x: GP[0],
                y: GP[1],
                z: GP[2],
                labelKey: GP[3]
              },
              skippable: lP
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: PP[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var JP;
            const [, RP, AP, fP] = PP, sP = this.view.picker;
            null !== fP && this.tries.takeAnswer(fP), this.confirmedHouse = AP, this.set({
              ...this.view,
              picker: {
                houses: RP.map((PP => {
                  let [JP, RP, AP] = PP;
                  return {
                    schemName: JP,
                    icon: RP,
                    titleKey: AP
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (JP = null === sP || void 0 === sP ? void 0 : sP.movingIn) && void 0 !== JP && JP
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
            this.celebrate(PP[1], PP[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: PP[1]
            })
        }
      }
      getTarget() {
        const PP = this.view.card;
        return "step" === (null === PP || void 0 === PP ? void 0 : PP.kind) ? PP.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const PP = this.nav.getHomeGate(),
          JP = this.getTarget();
        return null === PP || JP && Math.hypot(JP.x - PP[0], JP.z - PP[1]) < 12 ? null : PP
      }
      frame(PP, JP) {
        if (this.markers.setRender(PP), !this.markers.hasMarkers()) return;
        const RP = this.getTarget();
        RP && this.markers.update(vS, RP.x, RP.y + 1, RP.z, JP);
        const AP = JP && this.getShownHome();
        AP && this.markers.update(yS, AP[0], 2, AP[1], JP)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(PP) {
        xS(PP) !== xS(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: PP
        });
        const JP = this.getTarget();
        this.nav.setGoal(JP && {
          x: JP.x,
          z: JP.z
        })
      }
      set(PP) {
        this.view = PP, this.lg(PP)
      }
      press(PP) {
        const JP = JSON.stringify(PP);
        this.pressed.has(JP) || (this.pressed.set(JP, setTimeout((() => {
          this.pressed.delete(JP)
        }), 3e3)), this.send(PP))
      }
      forgetPresses() {
        for (const PP of this.pressed.values()) clearTimeout(PP);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var PP;
        return null !== (PP = this.tries.getPending().at(-1)) && void 0 !== PP ? PP : this.confirmedHouse
      }
    }
    const HS = "GreenvilleHousePickerTitle";

    function ZS() {}

    function nS(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(jS, null);
      const RP = JP.getView().picker;
      return (0, nP.jsx)(aJ.e, {
        show: null !== RP,
        forcePointerUnlock: null !== RP,
        close: ZS,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== RP && (0, nP.jsx)(DS, {
          picker: RP,
          controller: JP
        })
      })
    }

    function DS(PP) {
      let {
        picker: JP,
        controller: RP
      } = PP;
      const {
        t: AP
      } = (0, XP.A)();
      return (0, nP.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": HS,
        children: [(0, nP.jsx)("h2", {
          id: HS,
          className: "GreenvilleHousePickerTitle",
          children: AP("greenvilleGame:tutPickerTitle")
        }), (0, nP.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: JP.houses.map((PP => {
            let {
              schemName: fP,
              icon: sP,
              titleKey: SP
            } = PP;
            const GP = fP === JP.selected;
            return (0, nP.jsxs)("button", {
              type: "button",
              className: yP()("GreenvilleHousePickerHouse", {
                Selected: GP
              }),
              "aria-pressed": GP,
              disabled: JP.movingIn,
              "data-pad-default-focus": GP || void 0,
              onClick: () => {
                RP.pv(fP)
              },
              children: [(0, nP.jsx)("img", {
                src: `/textures/games/greenville/${sP}`,
                alt: "",
                draggable: !1
              }), (0, nP.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: AP(`greenvilleGame:${SP}`)
              })]
            }, fP)
          }))
        }), (0, nP.jsx)(nJ.j, {
          className: "GreenvilleHousePickerMoveIn",
          loading: JP.movingIn,
          onClick: RP.moveIn,
          children: AP("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var TS = RP(42428),
      hS = RP(1993),
      aS = RP(2798),
      YS = RP(5804);

    function iS(PP, JP, RP, AP, sP) {
      const SP = sP ? null : AP,
        {
          isTouchScreen: GP
        } = (0, OP.q)(["isTouchScreen"]),
        lP = (0, xP.d)(),
        wP = (0, fP.useRef)(1 / 0),
        IP = JP => () => {
          performance.now() >= wP.current && !(0, hS.n)() && null === PP.getView().picker && JP()
        },
        gP = !GP && !lP && (null !== RP || null !== SP),
        jP = (0, YS.e)("hudCard", gP ? {
          yes: RP && IP(RP),
          no: SP && IP(SP)
        } : null);
      return (0, fP.useLayoutEffect)((() => {
        wP.current = jP ? performance.now() + aS.r : 1 / 0
      }), [jP, JP]), jP
    }

    function WS(PP) {
      let {
        keyCode: JP
      } = PP;
      return (0, nP.jsx)(rP.b, {
        className: "GreenvilleTutorialCardKey",
        keyCode: JP,
        padHidesKey: !0
      })
    }
    const mS = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      OS = new zA.b;

    function rS() {
      const [PP, JP] = (0, fP.useState)(null);
      return (0, fP.useLayoutEffect)((() => PP ? OS.claim(PP) : void 0), [PP]), (0, nP.jsx)("div", {
        ref: JP,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function XS(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(jS, null);
      const RP = (0, yA.n)(vA.m),
        AP = (0, zP.n)("topCentre"),
        sP = (0, zA.c)(OS),
        SP = RP ? sP : AP,
        [GP] = (0, fP.useState)((() => {
          const PP = document.createElement("div");
          return PP.style.display = "contents", PP
        }));
      (0, fP.useLayoutEffect)((() => {
        if (SP) return SP.append(GP), () => {
          GP.remove()
        }
      }), [SP, GP]);
      const lP = JP.getView().card;
      return SP && (0, mP.createPortal)((0, nP.jsxs)(nP.Fragment, {
        children: ["step" === (null === lP || void 0 === lP ? void 0 : lP.kind) && (0, nP.jsx)(oS, {
          card: lP,
          controller: JP,
          wide: !RP
        }), "jobs" === (null === lP || void 0 === lP ? void 0 : lP.kind) && (0, nP.jsx)(NS, {
          card: lP,
          controller: JP,
          wide: !RP
        })]
      }), GP)
    }

    function oS(PP) {
      let {
        card: JP,
        controller: RP,
        wide: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), {
        isTouchScreen: sP
      } = (0, OP.q)(["isTouchScreen"]), SP = fP(`greenvilleGame:${JP.lineKey}${JP.byDevice&&sP?"Touch":""}`, {
        count: (0, PJ.c)(JP.count),
        goal: (0, PJ.c)(JP.goal),
        target: JP.target && fP(JP.target.labelKey)
      }), GP = JP.goal > 0, lP = JP.skippable ? () => {
        RP.skip(JP.owner)
      } : null, wP = FS(), IP = iS(RP, xS(JP), "go" === JP.action ? RP.go : null, lP, wP.compact), gP = "go" === JP.action && (0, nP.jsxs)(nJ.j, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: RP.go,
        children: [fP("greenvilleGame:tutGo"), IP && (0, nP.jsx)(WS, {
          keyCode: "KeyY"
        })]
      });
      return (0, nP.jsx)(kS, {
        wide: AP,
        fold: wP,
        heading: (0, nP.jsxs)(nP.Fragment, {
          children: [(0, nP.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: SP
          }), GP && (0, nP.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, PJ.c)(Math.min(JP.count, JP.goal)), "/", (0, PJ.c)(JP.goal)]
          })]
        }),
        compactAction: gP,
        body: GP && (0, nP.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, nP.jsx)("span", {
            style: {
              width: `${Math.min(100,100*JP.count/JP.goal)}%`
            }
          })
        }),
        actions: (gP || lP) && (0, nP.jsxs)(nP.Fragment, {
          children: [gP, lP && (0, nP.jsx)(cS, {
            owner: JP.owner,
            skip: lP,
            showKey: IP
          })]
        })
      })
    }

    function NS(PP) {
      let {
        card: JP,
        controller: RP,
        wide: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)(), sP = () => {
        RP.skip("guide")
      }, SP = FS(), GP = iS(RP, xS(JP), null, sP, SP.compact);
      return (0, nP.jsx)(kS, {
        wide: AP,
        fold: SP,
        jobs: !0,
        heading: (0, nP.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: fP("greenvilleGame:tutJobsTitle")
        }),
        body: (0, nP.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: JP.places.map((PP => (0, nP.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, nP.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, nP.jsx)(pP.d, {
                itemName: mA[mS[PP]],
                amount: 0
              })
            }), (0, nP.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: rA(fP, PP)
            }), (0, nP.jsx)(nJ.j, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                RP.goTo(PP)
              },
              children: fP("greenvilleGame:tutGo")
            })]
          }, PP)))
        }),
        actions: (0, nP.jsx)(cS, {
          owner: "guide",
          skip: sP,
          showKey: GP
        })
      })
    }

    function cS(PP) {
      let {
        owner: JP,
        skip: RP,
        showKey: AP
      } = PP;
      const {
        t: fP
      } = (0, XP.A)();
      return (0, nP.jsxs)(nJ.f, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: RP,
        children: [fP("guide" === JP ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), AP && (0, nP.jsx)(WS, {
          keyCode: "KeyX"
        })]
      })
    }

    function FS() {
      const PP = (0, TS.e)(),
        [JP, RP] = (0, fP.useState)(!1);
      return {
        phone: PP,
        expanded: JP,
        setExpanded: RP,
        compact: PP && !JP
      }
    }

    function kS(PP) {
      let {
        wide: JP,
        fold: {
          phone: RP,
          expanded: AP,
          setExpanded: fP,
          compact: sP
        },
        jobs: SP = !1,
        heading: GP,
        compactAction: lP,
        body: wP,
        actions: IP
      } = PP;
      return (0, nP.jsxs)("div", {
        className: yP()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: JP,
          Jobs: SP,
          Compact: sP
        }),
        children: [(0, nP.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, nP.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [RP && (0, nP.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": AP,
              ...(0, as.f)((() => {
                fP(!AP)
              }), "pointerup"),
              children: [GP, (0, nP.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: AP ? "\u25b4" : "\u25be"
              })]
            }), !RP && GP, sP && lP]
          }), !sP && wP]
        }), !sP && IP && (0, nP.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: IP
        })]
      })
    }

    function qS(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(jS, null), (0, LP.l)(Ef, null);
      const {
        isTouchScreen: RP
      } = (0, OP.q)(["isTouchScreen"]), {
        t: AP
      } = (0, XP.A)(), fP = JP.getTarget(), sP = JP.getShownHome();
      return null === fP && null === sP ? null : (0, nP.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== fP && (0, nP.jsx)(yf, {
          bind: JP.markers.bindMarker(vS),
          look: "house",
          label: AP(fP.labelKey),
          extra: RP && (0, nP.jsx)(ZJ.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, nP.jsx)(ZJ.b, {
            name: "flag"
          })
        }), null !== sP && (0, nP.jsx)(yf, {
          bind: JP.markers.bindMarker(yS),
          look: "house",
          label: AP("greenvilleGame:tutMarkHome"),
          children: (0, nP.jsx)(ZJ.b, {
            name: "house"
          })
        })]
      })
    }
    var eS = RP(43668),
      dS = RP(43673);
    class KS {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.muffle = RP, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), PP.preloadSounds(["thunderRain"])
      }
      strike(PP, JP, RP) {
        const AP = this.api.getCameraPosition(),
          fP = Math.hypot(AP[0] - PP, AP[2] - JP);
        if (fP > 160) return;
        if ("underground" !== this.muffle()) {
          var sP;
          const PP = .55 * (1 - .6 * fP / 160) * (RP ? .35 : 1);
          null === (sP = this.flashAnimation) || void 0 === sP || sP.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: PP,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const SP = setTimeout((() => {
          this.thunders.delete(SP), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - fP / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), fP / 60 * 1e3);
        this.thunders.add(SP)
      }
      dispose() {
        var PP;
        null === (PP = this.flashAnimation) || void 0 === PP || PP.cancel(), this.flash.remove();
        for (const JP of this.thunders) clearTimeout(JP);
        this.thunders.clear()
      }
    }
    const BS = {
        rain: {
          style: dS.d,
          rate: .6
        },
        storm: {
          style: dS.d,
          rate: 1
        },
        snow: {
          style: {
            ...dS.f,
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
      QS = "greenvilleWeatherView";
    class CS {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.name = RP, this.sound = null, PP.preloadSounds([RP])
      }
      set(PP, JP) {
        0 === PP ? this.stop() : this.sound ? this.sound.setRelativeVolume(PP).setMuffle(JP) : this.sound = this.api.playSound(this.localPlayerId, this.name, PP, 1, void 0, !0).setMuffle(JP)
      }
      stop() {
        var PP;
        null === (PP = this.sound) || void 0 === PP || PP.stop(), this.sound = null
      }
    }
    class MS {
      constructor(PP, JP, RP) {
        this.api = PP, this.localPlayerId = JP, this.publishWeather = RP, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new KS(PP, JP, (() => this.muffle())), this.rain = new CS(PP, JP, "rainLoop"), this.roofPatter = new CS(PP, JP, "rainOnRoofLoop"), PP.prepareSoundMuffle("underground")
      }
      Xg(PP) {
        if ("weather" === PP[0]) this.weather = PP[1], this.publishWeather(this.weather);
        else if ("lightning" === PP[0]) {
          var JP, RP;
          this.lightning.strike(PP[1], PP[2], null !== (JP = null === (RP = this.precipitation) || void 0 === RP ? void 0 : RP.isRoofed()) && void 0 !== JP && JP)
        } else this.inCabin = PP[1]
      }
      getWeather() {
        return this.weather
      }
      frame(PP, JP) {
        this.inSewers = JP;
        const RP = performance.now(),
          AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250);
        if (this.lastMs = RP, this.shown !== this.weather && 0 === this.strength) {
          var fP, sP;
          this.shown = this.weather;
          const PP = null === (fP = BS[this.shown]) || void 0 === fP ? void 0 : fP.style;
          var SP;
          if (PP && PP !== (null === (sP = this.precipitation) || void 0 === sP ? void 0 : sP.style)) null === (SP = this.precipitation) || void 0 === SP || SP.dispose(), this.precipitation = new eS.b(this.api, PP)
        }
        const GP = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = GP > this.strength ? Math.min(GP, this.strength + AP / 2e4) : Math.max(GP, this.strength - AP / 2e4);
        const lP = BS[this.shown];
        lP && this.precipitation.onAfterRender(PP, this.strength * lP.rate);
        const wP = (null === lP || void 0 === lP ? void 0 : lP.style) === dS.d ? this.strength * lP.rate : 0;
        this.rain.set(.35 * wP, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * wP : 0, null)
      }
      dispose() {
        var PP;
        null === (PP = this.precipitation) || void 0 === PP || PP.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const US = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      tS = {
        clear: US,
        rain: {
          ...US,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...US,
          deliveryGold: 1.5
        },
        snow: {
          ...US,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...US,
          smugglerPrice: .75
        }
      },
      bS = {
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

    function VS(PP) {
      let {
        controller: JP
      } = PP;
      (0, LP.l)(QS, null);
      const {
        t: RP
      } = (0, XP.A)(), AP = JP ? JP.getWeather() : "clear";
      if ("clear" === AP) return null;
      const {
        modifier: fP,
        icon: sP,
        nameKey: SP,
        perkKey: GP,
        perk: lP
      } = bS[AP], wP = RP(GP, {
        percent: Math.round(100 * Math.abs(tS[AP][lP] - 1))
      });
      return (0, nP.jsx)(zP.f, {
        placement: "statBars",
        children: (0, nP.jsxs)("div", {
          className: yP()("GreenvilleWeatherChip", fP),
          role: "img",
          "aria-label": `${RP(SP)}: ${wP}`,
          children: [(0, nP.jsx)(ZJ.b, {
            name: sP,
            className: "GreenvilleWeatherChipIcon"
          }), (0, nP.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: wP
          })]
        })
      })
    }
    const ES = function(PP, JP, RP, AP) {
      let IP, {
        localPlayerId: vP
      } = AP;
      const yP = new qA((PP => {
          sP.m.lg(kA, PP)
        })),
        zP = new jP((PP => {
          sP.m.lg(gP, PP)
        }), yP.holdFor),
        pP = {
          onGain: () => {
            IP.playSound(vP, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (PP, JP) => {
            IP.playSound(vP, "pickUp", .3, 1 + .5 * PP / Math.max(1, JP - 1))
          }
        },
        xP = [],
        LP = {
          open: PP => {
            for (const JP of xP) JP !== PP && JP.onMenuClosed();
            (0, lP.E)()
          },
          close: lP.q,
          dismiss: lP.s
        },
        HP = new ZR((PP => {
          sP.m.lg(LR, PP)
        }), LP, ((PP, JP) => {
          IP.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: PP,
            greenvilleOreSellRequestId: JP
          })
        })),
        ZP = new HJ((PP => {
          sP.m.lg(xJ, PP)
        }), LP, ((PP, JP) => {
          IP.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: PP,
            greenvilleDemolitionPickRequestId: JP
          })
        })),
        nP = new dJ((PP => {
          sP.m.lg(qJ, PP)
        }), LP, ((PP, JP) => {
          IP.sendMessageToServer("greenvilleGaragePick", {
            garageCar: PP,
            greenvilleGaragePickRequestId: JP
          })
        })),
        DP = new bA((PP => {
          sP.m.lg(MA, PP)
        })),
        TP = new IA((PP => {
          sP.m.lg(lA, PP)
        }), (PP => {
          sP.m.lg(wA, PP)
        })),
        hP = new Rs(function(PP) {
          return "profIsland" === PP ? Os : ms
        }(RP), (PP => {
          sP.m.lg(Vf, PP)
        }), (PP => {
          sP.m.lg(Ef, PP)
        }), (PP => {
          sP.m.lg(uf, PP)
        })),
        aP = new Zf((PP => {
          sP.m.lg(Lf, PP)
        }), LP, hP);
      let YP = null,
        iP = null,
        WP = null,
        mP = null;
      const OP = new EJ((PP => {
          sP.m.lg(bJ, PP)
        }), (PP => {
          sP.m.lg(VJ, PP)
        }), LP, (PP => {
          IP.sendMessageToServer("greenvilleLumberAction", PP)
        })),
        rP = new eR((PP => {
          sP.m.lg(FR, PP)
        }), (PP => {
          sP.m.lg(kR, PP)
        }), LP, (PP => {
          IP.sendMessageToServer("greenvilleFarmAction", PP)
        })),
        XP = new es((PP => {
          sP.m.lg(ks, PP)
        }), LP, ((PP, JP, RP) => {
          IP.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: PP,
            smugglerSlot: JP,
            greenvilleSmuggleRequestId: RP
          })
        }), (() => {
          (0, SP.b)(IP, vP)
        }));
      xP.push(HP, ZP, nP, OP, rP, XP, aP);
      let oP = null,
        NP = null,
        cP = null;
      return {
        onCreate: PP => {
          IP = PP, hP.start(PP), YP = new xf(DP), iP = new wf(PP, DP), mP = RP ? null : new MS(PP, vP, (PP => {
            sP.m.lg(QS, PP)
          })), WP = new LS(new wP.c(pf, "greenvilleGame:marketDistance"), (PP => {
            sP.m.lg(jS, PP)
          }), (JP => {
            PP.sendMessageToServer("greenvilleTutorialAction", JP)
          }), yP.celebrate, hP), oP = (0, lP.R)((0, fP.createElement)(fP.Fragment, null, (0, fP.createElement)(GS, {
            controller: TP,
            nav: hP
          }), (0, fP.createElement)(bP, {
            controller: zP
          }), (0, fP.createElement)(BA, {
            controller: yP
          }), (0, fP.createElement)(jf, {
            market: DP,
            markers: YP
          }), (0, fP.createElement)(qS, {
            controller: WP
          }), (0, fP.createElement)(nS, {
            controller: WP
          }), (0, fP.createElement)(uA, {
            controller: DP
          }), (0, fP.createElement)(XS, {
            controller: WP
          }), (0, fP.createElement)(os, {
            controller: TP
          }), (0, fP.createElement)(VS, {
            controller: mP
          }), (0, fP.createElement)(XA, {
            controller: TP
          }, (0, fP.createElement)(rS), (0, fP.createElement)(Ys, {
            controller: hP,
            onOpen: aP.open
          }), (0, fP.createElement)(wJ, {
            sounds: pP
          }), (0, fP.createElement)(GA, {
            controller: rP
          }), (0, fP.createElement)(Jf, {
            controller: DP
          }), (0, fP.createElement)(xR, {
            controller: OP
          })), (0, fP.createElement)(cs, {
            controller: TP
          })), {
            content: (0, fP.createElement)(fP.Fragment, null, (0, fP.createElement)(hR, {
              controller: HP
            }), (0, fP.createElement)(kJ, {
              controller: ZP
            }), (0, fP.createElement)(QJ, {
              controller: nP
            }), (0, fP.createElement)(pR, {
              controller: OP
            }), (0, fP.createElement)(sA, {
              controller: rP
            }), (0, fP.createElement)(bs, {
              controller: XP
            }), (0, fP.createElement)(Ts, {
              controller: aP,
              nav: hP
            })),
            onClose: () => {
              for (const PP of xP) PP.onMenuClosed()
            }
          }), NP = (0, lP.O)(aP.open), cP = (0, GP.B)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: aP.open
          })
        },
        onClose: () => {
          var PP;
          oP(), NP(), cP(), hP.dispose(), yP.dispose(), zP.dispose(), HP.dropPresses(), ZP.dropPresses(), nP.dropPresses(), YP.waypoints.dispose(), iP.dispose(), OP.dropPresses(), rP.dropPresses(), WP.dispose(), XP.dropPresses(), null === (PP = mP) || void 0 === PP || PP.dispose()
        },
        onAfterRender: (PP, JP) => {
          var RP;
          const AP = IP.getPositionView(vP);
          YP.frame(JP, AP), iP.frame(), WP.frame(JP, AP), hP.frame(JP, AP, IP.isLocalPlayerInVehicle()), null === (RP = mP) || void 0 === RP || RP.frame(JP.cameraPosition, hP.isInSewers())
        },
        onReceivedMessageFromServer: (PP, JP) => {
          "greenvilleBackpack" === PP ? zP.Xg(JP) : "greenvilleOreBuyer" === PP ? HP.Xg(JP) : "greenvilleLumberMill" === PP ? OP.Xg(JP) : "greenvilleDemolition" === PP ? ZP.Xg(JP) : "greenvilleGarage" === PP ? nP.Xg(JP) : "greenvilleFarmBoard" === PP ? rP.Xg(JP) : "greenvilleSmuggler" === PP ? XP.Xg(JP) : "greenvilleMarket" === PP ? DP.Xg(JP) : "greenvilleHud" === PP ? TP.Xg(JP) : "greenvilleLevelUp" === PP ? yP.Xg(JP) : "greenvillePlots" === PP ? hP.Xg(JP) : "greenvilleMapMarkers" === PP ? hP.receiveMarkers(JP) : "greenvilleTutorial" === PP ? WP.Xg(JP) : "greenvilleWeather" === PP && mP.Xg(JP)
        }
      }
    }
  },
  43668: (PP, JP, RP) => {
    RP.d(JP, {
      b: () => fP
    });
    var AP = RP(115);
    class fP {
      constructor(PP, JP) {
        this.api = PP, this.style = JP, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, AP.isMobile)() ? JP.touch : JP.desktop;
        const {
          half: RP,
          low: fP,
          high: sP
        } = JP.box;
        this.boxHalfExtents = [RP, (sP - fP) / 2, RP]
      }
      onAfterRender(PP) {
        let JP = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const RP = performance.now(),
          AP = 0 === this.lastMs ? 0 : Math.min(RP - this.lastMs, 250) / 1e3;
        this.lastMs = RP;
        const {
          half: fP,
          low: sP,
          high: SP
        } = this.style.box, GP = Math.hypot(PP[0] - this.last[0], PP[1] - this.last[1], PP[2] - this.last[2]) > fP;
        if (this.last[0] = PP[0], this.last[1] = PP[1], this.last[2] = PP[2], GP && this.dispose(), (GP || RP >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = RP + 250, this.roofed = this.hasRoof(PP)), !this.api.particlesEnabled()) return void this.dispose();
        const lP = this.tier.perS * JP;
        if (this.roofed || lP <= 0) return void(this.budget = 0);
        const wP = this.at;
        let IP;
        wP[0] = PP[0], wP[1] = PP[1] + (sP + SP) / 2, wP[2] = PP[2], this.system ? (this.budget = Math.min(this.budget + lP * AP, lP / 4), IP = Math.floor(this.budget), this.budget -= IP) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: wP,
          half: this.boxHalfExtents
        }), IP = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), IP > 0 && (this.system.moveTo(wP, this.boxHalfExtents), this.system.emit(IP))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var PP;
        null === (PP = this.system) || void 0 === PP || PP.dispose(), this.system = null
      }
      hasRoof(PP) {
        let [JP, RP, AP] = PP;
        const fP = Math.floor(JP),
          sP = Math.floor(AP);
        let SP = 0;
        for (let GP = Math.floor(RP) + 1; GP <= Math.floor(RP) + this.style.box.high; GP++)
          if (SP = this.api.isSolidToPlayerBlockId(this.api.getBlockId(fP, GP, sP)) ? SP + 1 : 0, SP >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  43639: (PP, JP, RP) => {
    function AP(PP) {
      return document.querySelector(`.HotBar [data-inven-idx="${PP}"]`)
    }
    RP.d(JP, {
      c: () => AP
    })
  },
  43673: (PP, JP, RP) => {
    RP.d(JP, {
      d: () => gP,
      f: () => lP
    });
    var AP = RP(3587),
      fP = RP(42490);

    function sP(PP, JP, RP, AP) {
      let [fP, sP, SP] = PP;
      return [{
        timeFraction: 0,
        minColor: [fP, sP, SP, 0]
      }, {
        timeFraction: RP,
        minColor: [fP, sP, SP, JP]
      }, {
        timeFraction: AP,
        minColor: [fP, sP, SP, JP]
      }, {
        timeFraction: 1,
        minColor: [fP, sP, SP, 0]
      }]
    }
    const SP = [8, 12],
      GP = .3,
      lP = {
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
          minLifeTime: SP[0] / fP.e,
          maxLifeTime: SP[1] / fP.e,
          minEmitPower: 1.1 * fP.e * .8,
          maxEmitPower: 1.1 * fP.e * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [GP, -1, GP],
          colorGradients: sP([245, 250, 255], .9, .12, .85),
          blendMode: AP.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      wP = [.9, 1.2],
      IP = [.04, .1],
      gP = {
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
          minLifeTime: wP[0] / fP.e,
          maxLifeTime: wP[1] / fP.e,
          minEmitPower: 14 * fP.e * .9,
          maxEmitPower: 14 * fP.e * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [IP[0], -1, IP[0]],
          dir2: [IP[1], -1, IP[1]],
          colorGradients: sP([190, 210, 235], .6, .08, .9),
          blendMode: AP.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  43656: (PP, JP, RP) => {
    RP.d(JP, {
      e: () => GP,
      g: () => SP
    });
    var AP = RP(11649);
    const fP = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      sP = [150, 150, 150],
      SP = -2147483648;
    class GP {
      constructor(PP) {
        this.averages = PP, this.byId = new Map
      }
      get(PP) {
        var JP, RP, SP, GP, lP;
        const wP = this.byId.get(PP);
        if (void 0 !== wP) return wP;
        const IP = null !== (JP = null === (RP = AP.f[PP]) || void 0 === RP ? void 0 : RP.name) && void 0 !== JP ? JP : "",
          gP = IP.split("|")[0],
          jP = null !== (SP = this.averages[IP]) && void 0 !== SP ? SP : this.averages[gP],
          vP = null !== (GP = null !== (lP = null === jP || void 0 === jP ? void 0 : jP[0]) && void 0 !== lP ? lP : fP[gP]) && void 0 !== GP ? GP : 0 === (null === jP || void 0 === jP ? void 0 : jP.length) ? null : sP;
        return this.byId.set(PP, vP), vP
      }
      getDrawnIds() {
        const PP = new Uint8Array(65536);
        for (let JP = 1; JP < 65536; JP++) void 0 !== AP.f[JP] && null !== this.get(JP) && (PP[JP] = 1);
        return PP
      }
      drawPixel(PP, JP, RP, AP, fP, sP) {
        const GP = function(PP, JP, RP) {
            const AP = PP - JP + (PP - RP);
            return Math.max(.65, Math.min(1.2, .97 + .055 * AP))
          }(AP, fP === SP ? AP : fP, sP === SP ? AP : sP),
          lP = this.get(RP);
        PP[JP] = lP[0] * GP, PP[JP + 1] = lP[1] * GP, PP[JP + 2] = lP[2] * GP, PP[JP + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const PP in modules) Object.freeze(modules[PP]);