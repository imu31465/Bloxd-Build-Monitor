export const id = 244;
export const ids = [244];
export const modules = {
  36647: (II, RI, sI) => {
    sI.d(RI, {
      d: () => QI,
      e: () => eI,
      i: () => TI
    });
    var WI = sI(73);
    const QI = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(II) {
        var RI;
        return null !== (RI = this.inFlight.get(II)) && void 0 !== RI ? RI : 0
      }
      setInFlight(II, RI) {
        this.getInFlight(II) !== RI && (this.inFlight.set(II, RI), this.notify())
      }
      subscribe(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      getLanding(II) {
        var RI, sI;
        return null !== (RI = null === (sI = this.landings.get(II)) || void 0 === sI ? void 0 : sI.at(-1)) && void 0 !== RI ? RI : null
      }
      hasLanding(II, RI) {
        var sI, WI;
        return null !== (sI = null === (WI = this.landings.get(II)) || void 0 === WI ? void 0 : WI.includes(RI)) && void 0 !== sI && sI
      }
      addLanding(II, RI) {
        var sI;
        const WI = null !== (sI = this.landings.get(II)) && void 0 !== sI ? sI : [];
        return this.landings.set(II, [...WI, RI]), this.notify(), () => {
          this.landings.set(II, this.landings.get(II).filter((II => II !== RI))), this.notify()
        }
      }
      notify() {
        for (const II of this.listeners) II()
      }
    };

    function TI(II, RI) {
      const [sI, TI] = (0, WI.useState)((() => QI.getInFlight(II)));
      return (0, WI.useLayoutEffect)((() => {
        const RI = () => {
          TI(QI.getInFlight(II))
        };
        return RI(), QI.subscribe(RI)
      }), [II]), Math.max(0, RI - sI)
    }

    function eI(II, RI) {
      let sI = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, WI.useLayoutEffect)((() => {
        if (sI) return QI.addLanding(II, RI.current)
      }), [II, RI, sI])
    }
  },
  42815: (II, RI, sI) => {
    sI.d(RI, {
      c: () => QI
    });
    var WI = sI(42822);
    async function QI() {
      const {
        averageColors: II
      } = await sI.e(259).then((() => sI(36822)));
      return new WI.b(II)
    }
  },
  42788: (II, RI, sI) => {
    sI.d(RI, {
      b: () => MI
    });
    var WI = sI(39841),
      QI = sI(1468),
      TI = sI(1525),
      eI = sI(41687),
      gI = sI(41742);
    class MI {
      constructor(II, RI) {
        var sI;
        this.classes = II, this.distanceKey = RI, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.pJ = !1, this.yE = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.yE), null === (sI = window.visualViewport) || void 0 === sI || sI.addEventListener("resize", this.yE)
      }
      bindMarker(II) {
        const RI = this.refs.get(II);
        if (RI) return RI;
        const sI = RI => {
          var WI;
          null === (WI = this.markers.get(II)) || void 0 === WI || WI.stopObserving(), this.markers.delete(II), RI && !this.pJ ? (this.markers.set(II, this.mount(RI)), this.refs.set(II, sI)) : this.refs.delete(II)
        };
        return this.refs.set(II, sI), sI
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(II) {
        this.render = II
      }
      update(II, RI, sI, WI, QI) {
        const TI = this.markers.get(II);
        TI && (TI.target ??= [0, 0, 0], TI.target[0] = RI, TI.target[1] = sI, TI.target[2] = WI, this.place(TI), this.Oe(TI, QI && Math.hypot(RI - QI[0], sI - QI[1], WI - QI[2])))
      }
      toggleClass(II, RI, sI) {
        var WI;
        null === (WI = this.markers.get(II)) || void 0 === WI || WI.root.classList.toggle(RI, sI)
      }
      dispose() {
        var II;
        this.pJ = !0, window.removeEventListener("resize", this.yE), null === (II = window.visualViewport) || void 0 === II || II.removeEventListener("resize", this.yE);
        for (const RI of this.markers.values()) RI.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(II) {
        const {
          render: RI,
          viewport: sI
        } = this;
        if (!RI || !II.target) return;
        const WI = (50 - RI.screenBandPct.y) / 100 * sI.height,
          QI = {
            x: II.halfSize.width + 8,
            top: II.halfSize.height + 8,
            bottom: II.halfSize.height + II.labelsBelow + WI
          },
          TI = RI.projectWorldPosToViewport(II.target),
          MI = null !== TI && void 0 !== TI ? TI : RI.projectWorldPosToScreenPos(II.target),
          OI = (0, gI.c)({
            x: MI.x,
            y: MI.y,
            text: TI
          }, QI, sI);
        (0, eI.c)(II.root, Math.round(100 * OI.x) / 100, Math.round(100 * OI.y) / 100)
      }
      Oe(II, RI) {
        if (null === RI) return void(null !== II.metres && (II.metres = null, II.distance.textContent = ""));
        const sI = Date.now();
        (null === II.metres || (0, WI.d)(RI, II.metres, II.metresShownAt)) && (II.metres = Math.round(RI), II.metresShownAt = sI, II.distance.textContent = (0, QI.B)(TI.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(II.metres)
        }))
      }
      mount(II) {
        const RI = {
            root: II,
            distance: II.querySelector(`.${this.classes.distance}`),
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
          sI = II.querySelector(`.${this.classes.labels}`),
          WI = new ResizeObserver((() => {
            RI.halfSize = {
              width: Math.max(II.offsetWidth, sI.offsetWidth) / 2,
              height: II.offsetHeight / 2
            }, RI.labelsBelow = sI.offsetTop + sI.offsetHeight - II.offsetHeight, this.place(RI)
          }));
        return WI.observe(II, {
          box: "border-box"
        }), WI.observe(sI, {
          box: "border-box"
        }), RI.stopObserving = () => {
          WI.disconnect()
        }, RI
      }
    }
  },
  42799: (II, RI, sI) => {
    sI.r(RI), sI.d(RI, {
      default: () => pe
    });
    const WI = ["market", "demolition", "mining", "woodcutting", "farming"];
    var QI = sI(73),
      TI = sI(35),
      eI = sI(41876),
      gI = sI(3880),
      MI = sI(3878),
      OI = sI(42788),
      lI = sI(5038);
    const AI = "greenvilleBackpackView";
    class cI {
      constructor(II, RI) {
        this.QA = II, this.onCentredBurst = RI, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      rA(II) {
        if ("hide" === II[0]) this.view = null;
        else if ("show" === II[0]) {
          var RI, sI;
          const [, WI, QI, TI, eI] = II;
          this.view = {
            bag: WI,
            capacity: QI,
            shardsPerItem: TI,
            pile: eI.flatMap((II => {
              let [RI, sI] = II;
              return Array(sI).fill(RI)
            })),
            total: eI.reduce(((II, RI) => {
              let [, sI] = RI;
              return II + sI
            }), 0),
            contents: eI,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (RI = null === (sI = this.view) || void 0 === sI ? void 0 : sI.unload) && void 0 !== RI ? RI : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${II[0]} with no backpack shown`);
          if ("unload" === II[0]) {
            const RI = this.view.total >= this.view.capacity && !(0, lI.e)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: II[1],
                bursting: RI
              }
            }, RI && this.startBurst()
          } else {
            var WI, QI;
            const RI = II[1],
              sI = this.view.contents.find((II => {
                let [sI] = II;
                return sI === RI
              })),
              TI = this.view.contents.filter((II => {
                let [sI] = II;
                return sI !== RI
              })),
              eI = null !== (WI = null === sI || void 0 === sI ? void 0 : sI[1]) && void 0 !== WI ? WI : 0,
              gI = null !== (QI = null === sI || void 0 === sI ? void 0 : sI[2]) && void 0 !== QI ? QI : 0;
            "shard" === II[0] ? this.view = {
              ...this.view,
              contents: [...TI, [RI, eI, gI + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...TI, [RI, eI + 1, 0]],
              pile: [...this.view.pile, RI],
              arrival: {
                item: RI,
                token: ++this.arrivalToken,
                fromShards: gI > 0
              }
            }
          }
        }
        this.QA(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var II;
          this.burstTimer = null;
          const RI = null === (II = this.view) || void 0 === II ? void 0 : II.unload;
          RI && (this.view = {
            ...this.view,
            unload: {
              ...RI,
              bursting: !1
            }
          }, this.QA(this.view))
        }), 900)
      }
    }
    var zI = sI(1368),
      JI = sI.n(zI),
      qI = sI(39761),
      XI = sI(2579),
      wI = sI(4157),
      EI = sI(1825);
    const kI = sI.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const bI = sI.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var xI = sI(1575);
    const SI = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: kI,
          front: bI
        }
      },
      HI = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      pI = (0, QI.forwardRef)((function(II, RI) {
        let {
          bag: sI,
          contents: WI,
          pile: QI,
          capacity: TI,
          full: eI,
          children: gI
        } = II;
        const MI = SI[sI];
        return (0, xI.jsxs)("div", {
          ref: RI,
          className: JI()("GreenvilleBackpackBag", MI.className, {
            Full: eI
          }),
          children: [gI, (0, xI.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: MI.back,
            alt: "",
            draggable: !1
          }), "rucksack" === sI && (0, xI.jsx)(KI, {
            contents: WI,
            capacity: TI
          }), "basket" === sI && (0, xI.jsx)(rI, {
            pile: QI
          }), null !== MI.front && (0, xI.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: MI.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function vI() {
      for (const {
          back: II,
          front: RI
        }
        of Object.values(SI))
        for (const sI of null === RI ? [II] : [II, RI]) {
          const II = new Image;
          II.src = sI, II.decode().catch((II => {
            console.error("[greenville] bag art failed to load", sI, II)
          }))
        }
    }

    function KI(II) {
      let {
        contents: RI,
        capacity: sI
      } = II;
      const WI = [...RI].sort(((II, RI) => {
        let [sI] = II, [WI] = RI;
        return sI.localeCompare(WI)
      }));
      let QI = 0;
      return (0, xI.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: WI.map((II => {
          let [RI, WI] = II;
          const TI = Math.min(1 - QI, WI / sI),
            eI = (0, xI.jsx)(dI, {
              item: RI,
              below: QI,
              share: TI
            }, RI);
          return QI += TI, eI
        }))
      })
    }

    function rI(II) {
      let {
        pile: RI
      } = II;
      return (0, xI.jsx)(xI.Fragment, {
        children: RI.map(((II, RI) => {
          const [sI, WI, QI] = HI[RI];
          return (0, xI.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${sI}%`,
              top: `${WI}%`,
              rotate: `${QI}deg`
            },
            children: (0, xI.jsx)(XI.d, {
              itemName: II,
              amount: 0
            })
          }, RI)
        }))
      })
    }
    const dI = (0, QI.memo)((function(II) {
      let {
        item: RI,
        below: sI,
        share: WI
      } = II;
      return (0, xI.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${sI})`,
          height: `calc(var(--rise) * ${WI} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((II, sI) => (0, xI.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, xI.jsx)(XI.d, {
            itemName: RI,
            amount: 0
          })
        }, sI)))
      })
    }));
    var jI = sI(95),
      nI = sI(30),
      ZI = sI(2412),
      LI = sI(1468);
    const CI = [{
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

    function FI(II, RI) {
      const sI = II.getBoundingClientRect(),
        WI = RI.left + RI.width / 2 - (sI.left + sI.width / 2);
      return II.animate([{
        transform: `translate(${WI}px, ${RI.bottom-sI.bottom}px) scale(${RI.width/sI.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function iI(II) {
      let {
        view: RI,
        bursting: sI,
        leaving: WI,
        bagRef: TI,
        cornerBag: eI,
        leftFrom: gI
      } = II;
      const {
        t: MI
      } = (0, LI.H)(), {
        isTouchScreen: OI
      } = (0, nI.n)(["isTouchScreen"]), AI = (0, QI.useRef)(null), cI = (0, QI.useRef)(sI).current;
      return (0, QI.useLayoutEffect)((() => {
        const II = AI.current,
          RI = cI || (0, lI.e)() ? null : FI(II, eI.current.getBoundingClientRect());
        return () => {
          gI.current = II.getBoundingClientRect(), null === RI || void 0 === RI || RI.cancel()
        }
      }), [cI, eI, gI]), (0, QI.useLayoutEffect)((() => {
        if (!sI || (0, lI.e)()) return;
        const II = TI.current.animate(CI, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          II.cancel()
        }
      }), [sI, TI]), (0, jI.createPortal)((0, xI.jsxs)("div", {
        className: JI()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === RI.bag,
          Bursting: sI,
          Leaving: WI
        }),
        role: "status",
        children: [(0, xI.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: MI("basket" === RI.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, xI.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, xI.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, xI.jsx)("div", {
            ref: AI,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, xI.jsx)(pI, {
              ref: TI,
              bag: RI.bag,
              contents: RI.contents,
              pile: RI.pile,
              capacity: RI.capacity,
              full: !sI
            })
          })]
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === RI.bag && MI("greenvilleGame:basketReturnClerk"), "rucksack" === RI.bag && OI && MI("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === RI.bag && !OI && (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)(ZI.e, {
              noaAction: "SpecialAction2"
            }), MI("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var mI = sI(2452),
      VI = sI(42807);
    const DI = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let BI = 1;

    function tI(II) {
      let {
        x: RI,
        y: sI
      } = II;
      return {
        x: Math.min(Math.max(RI, 32), window.innerWidth - 32),
        y: Math.min(Math.max(sI, 32), window.innerHeight - 32)
      }
    }

    function fI(II) {
      let {
        unload: RI,
        from: sI
      } = II;
      const WI = (0, wI.e)(),
        [TI, eI] = (0, QI.useState)([]),
        [gI, MI] = (0, QI.useState)([]),
        OI = (0, QI.useRef)(null),
        AI = (0, QI.useRef)(null === RI || void 0 === RI ? void 0 : RI.token);
      (0, QI.useLayoutEffect)((() => {
        if (null !== RI && RI.token !== AI.current && (AI.current = RI.token, !WI && !(0, lI.e)())) {
          const II = function(II, RI) {
            const sI = Math.max(1, Math.min(4, Math.floor(14 / II.items.length))),
              WI = [];
            for (const [TI, eI] of II.items) {
              const II = Math.min(eI, sI);
              for (let RI = 0; RI < II; RI++) WI.push({
                item: TI,
                gain: RI === II - 1 ? eI : null
              })
            }
            const QI = {
              x: RI.left + RI.width / 2,
              y: RI.top + .55 * RI.height
            };
            return WI.map(((II, sI) => {
              let {
                item: TI,
                gain: eI
              } = II;
              const gI = (240 * (sI + .5) / WI.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                MI = RI.height * (.6 + .35 * Math.random());
              return {
                id: BI++,
                item: TI,
                order: sI,
                from: QI,
                burstTo: tI({
                  x: QI.x + Math.cos(gI) * MI,
                  y: QI.y + Math.sin(gI) * MI
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: eI
              }
            }))
          }(RI, sI.current.getBoundingClientRect());
          eI((RI => [...RI, ...II]))
        }
      }), [RI]), (0, QI.useEffect)((() => () => {
        var II;
        null === (II = OI.current) || void 0 === II || II.cancel()
      }), []);
      const cI = (0, QI.useCallback)(((II, RI) => {
          var sI;
          null !== RI && void 0 !== RI && RI.slot && (null === (sI = OI.current) || void 0 === sI || sI.cancel(), OI.current = RI.element.animate(DI, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== RI && null !== II.gain) {
            const sI = RI.element.getBoundingClientRect(),
              WI = {
                id: II.id,
                item: II.item,
                count: II.gain,
                at: {
                  x: sI.left + sI.width / 2,
                  y: sI.top
                }
              };
            MI((II => [...II, WI]))
          }
          eI((RI => RI.filter((RI => RI.id !== II.id))))
        }), []),
        zI = (0, QI.useCallback)((II => {
          MI((RI => RI.filter((RI => RI.id !== II))))
        }), []);
      return (0, jI.createPortal)((0, xI.jsxs)(xI.Fragment, {
        children: [TI.map((II => (0, xI.jsx)(UI, {
          flight: II,
          onLanded: cI
        }, II.id))), gI.map((II => (0, xI.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: II.at.x,
            top: II.at.y
          },
          onAnimationEnd: () => {
            zI(II.id)
          },
          children: ["+", II.count, (0, xI.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, xI.jsx)(XI.d, {
              itemName: II.item,
              amount: 0
            })
          })]
        }, II.id)))]
      }), document.body)
    }

    function YI(II, RI, sI) {
      let {
        x: WI,
        y: QI
      } = II;
      return `translate(${WI}px, ${QI}px) scale(${RI}) rotate(${sI}deg)`
    }

    function UI(II) {
      let {
        flight: RI,
        onLanded: sI
      } = II;
      const WI = (0, QI.useRef)(null);
      return (0, QI.useEffect)((() => {
        const {
          from: II,
          burstTo: QI,
          spinDeg: TI,
          order: eI
        } = RI, gI = WI.current, MI = gI.animate([{
          transform: YI(II, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: YI(QI, 1.3, TI),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * eI,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let OI = null;
        return MI.onfinish = () => {
          const II = function(II) {
            const RI = mI.gameBridge.latest("hotbar").items.findIndex((RI => (null === RI || void 0 === RI ? void 0 : RI.name) === II)),
              sI = -1 === RI ? null : (0, VI.c)(RI);
            if (null !== sI) return {
              element: sI,
              slot: !0
            };
            const WI = document.querySelector(".HotBar");
            return null === WI ? null : {
              element: WI,
              slot: !1
            }
          }(RI.item);
          if (null === II) return void sI(RI, null);
          const WI = II.element.getBoundingClientRect();
          OI = gI.animate([{
            transform: YI(QI, 1.3, TI),
            easing: "ease-out"
          }, {
            transform: YI({
              x: QI.x,
              y: QI.y - 24
            }, 1.4, 1.1 * TI),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: YI({
              x: WI.left + WI.width / 2,
              y: WI.top + WI.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * eI,
            fill: "both"
          }), OI.onfinish = () => {
            sI(RI, II)
          }
        }, () => {
          MI.onfinish = null, MI.cancel(), null !== OI && (OI.onfinish = null, OI.cancel())
        }
      }), [RI, sI]), (0, xI.jsx)("div", {
        ref: WI,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, xI.jsx)(XI.d, {
          itemName: RI.item,
          amount: 0
        })
      })
    }
    const GI = 1800,
      uI = [{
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
      NI = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let aI = 1;

    function oI(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(AI, null), (0, QI.useEffect)(vI, []);
      const sI = RI.getView();
      return null === sI ? null : (0, xI.jsx)(qI.d, {
        placement: "bottomLeft",
        children: (0, xI.jsx)(PI, {
          view: sI
        })
      })
    }

    function PI(II) {
      let {
        view: RI
      } = II;
      const sI = (0, wI.e)(),
        [WI, TI] = (0, QI.useState)([]),
        eI = (0, QI.useRef)(null),
        gI = (0, QI.useRef)(null),
        MI = (0, QI.useRef)(null),
        OI = (0, QI.useRef)(null),
        AI = (0, QI.useRef)([]),
        cI = (0, QI.useRef)({
          arrival: RI.arrival,
          showToken: RI.showToken
        }),
        {
          arrival: zI,
          showToken: qI,
          unload: EI
        } = RI,
        kI = null !== EI && EI.bursting;
      (0, QI.useLayoutEffect)((() => {
        var II;
        if (qI !== cI.current.showToken) TI([]);
        else if (null !== zI && zI.token !== (null === (II = cI.current.arrival) || void 0 === II ? void 0 : II.token) && !(0, lI.e)()) {
          const II = {
            id: aI++,
            item: zI.item,
            fromShards: zI.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          TI((RI => RI.length < 6 ? [...RI, II] : RI))
        }
        cI.current = {
          arrival: zI,
          showToken: qI
        }
      }), [zI, qI]), (0, QI.useEffect)((() => () => {
        for (const II of AI.current) II.cancel()
      }), []);
      const bI = (0, QI.useCallback)((() => {
          for (const II of AI.current) II.cancel();
          AI.current = [eI.current.animate(uI, {
            duration: 300,
            easing: "ease-out"
          }), OI.current.animate(NI, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        SI = (0, QI.useCallback)((II => {
          TI((RI => RI.filter((RI => RI.id !== II)))), bI()
        }), [bI]),
        HI = RI.total - WI.length,
        vI = HI >= RI.capacity,
        KI = function(II) {
          const [RI, sI] = (0, QI.useState)(null);
          return (0, QI.useLayoutEffect)((() => {
            if (!II) return void sI(null);
            sI("shown");
            const RI = window.setTimeout((() => {
                sI("leaving")
              }), GI),
              WI = window.setTimeout((() => {
                sI(null)
              }), 2050);
            return () => {
              window.clearTimeout(RI), window.clearTimeout(WI)
            }
          }), [II]), RI
        }("basket" === RI.bag && vI),
        rI = !sI && ("basket" === RI.bag ? null !== KI : vI || kI);
      (0, QI.useLayoutEffect)((() => {
        const II = MI.current;
        if (rI || null === II) return;
        if (MI.current = null, (0, lI.e)()) return;
        const RI = FI(eI.current, II);
        return () => {
          RI.cancel()
        }
      }), [rI]);
      const dI = RI.contents.map((II => {
          let [sI, QI, TI] = II;
          const eI = WI.filter((II => II.item === sI)),
            gI = eI.some((II => II.fromShards));
          return [sI, QI - eI.length, gI ? RI.shardsPerItem : TI]
        })),
        jI = dI.filter((II => {
          let [, RI, sI] = II;
          return RI > 0 || sI > 0
        })).reverse().slice(0, 4);
      return (0, xI.jsxs)("div", {
        className: JI()("GreenvilleBackpack", {
          Basket: "basket" === RI.bag,
          Away: rI
        }),
        children: [(0, xI.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, xI.jsx)("span", {
            ref: OI,
            className: JI()("GreenvilleBackpackTotal", {
              Full: vI
            }),
            children: HI
          }), (0, xI.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", RI.capacity]
          })]
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, xI.jsx)(pI, {
            ref: eI,
            bag: RI.bag,
            contents: dI,
            pile: RI.pile.slice(0, RI.pile.length - WI.length),
            capacity: RI.capacity,
            full: vI,
            children: WI.map((II => (0, xI.jsx)(hI, {
              drop: II,
              onLanded: SI
            }, II.id)))
          }), rI && (0, xI.jsx)(iI, {
            view: RI,
            bursting: kI,
            leaving: "leaving" === KI,
            bagRef: gI,
            cornerBag: eI,
            leftFrom: MI
          }), (0, xI.jsx)(fI, {
            unload: EI,
            from: rI ? gI : eI
          }), (0, xI.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: jI.length > 0 && (0, xI.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: jI.map((II => {
                let [sI, WI, QI] = II;
                return (0, xI.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, xI.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, xI.jsx)(XI.d, {
                      itemName: sI,
                      amount: 0
                    })
                  }), WI > 0 && (0, xI.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", WI]
                  }), QI > 0 && (0, xI.jsx)(yI, {
                    shards: QI,
                    shardsPerItem: RI.shardsPerItem
                  })]
                }, sI)
              }))
            })
          })]
        })]
      })
    }

    function yI(II) {
      let {
        shards: RI,
        shardsPerItem: sI
      } = II;
      return (0, xI.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: sI
        }, ((II, sI) => (0, xI.jsx)("span", {
          className: JI()("GreenvilleBackpackShard", {
            Filled: sI < RI
          })
        }, sI)))
      })
    }

    function hI(II) {
      let {
        drop: RI,
        onLanded: sI
      } = II;
      const WI = (0, QI.useRef)(null);
      return (0, QI.useLayoutEffect)((() => {
        const {
          driftEm: II,
          spinDeg: QI
        } = RI, TI = WI.current.animate([{
          transform: `translate(${II}em, -3.2em) rotate(${QI}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*II}em, -2.4em) rotate(${.7*QI}deg) scale(1.1)`,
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
        return TI.onfinish = () => {
          sI(RI.id)
        }, () => {
          TI.onfinish = null, TI.cancel()
        }
      }), [RI, sI]), (0, xI.jsx)("div", {
        ref: WI,
        className: "GreenvilleBackpackFalling",
        children: (0, xI.jsx)(XI.d, {
          itemName: RI.item,
          amount: 0
        })
      })
    }
    var IR = sI(36657),
      RR = sI(3850),
      sR = sI(36647);
    const WR = "gold",
      QR = "Gold Coin";

    function TR() {
      var II, RI;
      return null !== (II = null === (RI = (0, RR.f)("currencyAmounts")) || void 0 === RI ? void 0 : RI[WR].amount) && void 0 !== II ? II : 0
    }
    const eR = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      gR = [{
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
    let MR = 1;

    function OR(II) {
      var RI;
      let {
        sounds: sI
      } = II;
      const WI = null === (RI = (0, RR.f)("currencyAmounts")) || void 0 === RI ? void 0 : RI[WR];
      return !WI || WI.hidden ? null : (0, xI.jsx)(lR, {
        gold: WI.amount,
        sounds: sI
      })
    }

    function lR(II) {
      let {
        gold: RI,
        sounds: sI
      } = II;
      const WI = (0, wI.e)(),
        [TI, eI] = (0, QI.useState)([]),
        gI = (0, QI.useRef)(null),
        MI = (0, QI.useRef)(null),
        OI = (0, QI.useRef)(null),
        AI = (0, QI.useRef)(null),
        cI = (0, QI.useRef)(RI);
      (0, QI.useLayoutEffect)((() => {
        const II = RI - cI.current;
        if (cI.current = RI, !(II <= 0) && (sI.onGain(), !WI && !(0, lI.e)())) {
          const RI = function(II) {
            const RI = Math.max(1, Math.min(8, Math.floor(II))),
              sI = Math.floor(II / RI),
              WI = [];
            for (let QI = 0; QI < RI; QI++) {
              const TI = -Math.PI / 2 + (1 === RI ? 0 : 2.4 * (QI / (RI - 1) - .5)) + .3 * (Math.random() - .5),
                eI = 40 + 35 * Math.random();
              WI.push({
                id: MR++,
                burst: {
                  x: Math.cos(TI) * eI,
                  y: Math.sin(TI) * eI
                },
                gold: QI === RI - 1 ? II - sI * (RI - 1) : sI,
                delayMs: 45 * QI,
                step: QI,
                steps: RI
              })
            }
            return WI
          }(II);
          eI((II => [...II, ...RI.slice(0, Math.max(0, 24 - II.length))]))
        }
      }), [RI]), (0, QI.useEffect)((() => () => {
        var II;
        null === (II = OI.current) || void 0 === II || II.cancel()
      }), []), (0, QI.useLayoutEffect)((() => () => {
        sR.d.setInFlight(WR, 0)
      }), []);
      const zI = (0, QI.useCallback)(((II, RI) => {
          AI.current = RI, sI.onCoinLanded(II.step, II.steps), eI((RI => RI.filter((RI => {
            let {
              id: sI
            } = RI;
            return sI !== II.id
          }))))
        }), [sI]),
        JI = TI.length,
        qI = (0, QI.useRef)(JI);
      (0, QI.useEffect)((() => {
        var II, RI;
        JI < qI.current && (null === (II = OI.current) || void 0 === II || II.cancel(), OI.current = (null !== (RI = AI.current) && void 0 !== RI ? RI : gI.current).animate(0 === JI ? gR : eR, {
          duration: 0 === JI ? 380 : 160,
          easing: "ease-out"
        }));
        qI.current = JI
      }), [JI]);
      const EI = TI.reduce(((II, RI) => II + RI.gold), 0);
      return (0, QI.useLayoutEffect)((() => {
        sR.d.setInFlight(WR, EI)
      }), [EI]), (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, xI.jsxs)("div", {
            ref: gI,
            className: "GreenvilleGoldPurseBody",
            children: [(0, xI.jsx)("span", {
              ref: MI,
              className: "GreenvilleGoldPurseIcon",
              children: (0, xI.jsx)(XI.d, {
                itemName: QR,
                amount: 0
              })
            }), (0, xI.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, IR.d)(Math.max(0, RI - EI))
            })]
          })
        }), (0, jI.createPortal)(TI.map((II => (0, xI.jsx)(AR, {
          coin: II,
          target: MI,
          onLanded: zI
        }, II.id))), document.body)]
      })
    }

    function AR(II) {
      let {
        coin: RI,
        target: sI,
        onLanded: WI
      } = II;
      const TI = (0, QI.useRef)(null),
        [eI] = (0, QI.useState)((() => sR.d.getLanding(WR))),
        [gI, MI] = (0, QI.useState)(null !== eI);
      return (0, QI.useEffect)((() => {
        const II = (null !== eI && void 0 !== eI ? eI : sI.current).getBoundingClientRect(),
          {
            burst: QI
          } = RI,
          gI = window.innerWidth / 2,
          OI = window.innerHeight / 2,
          lI = II.left + II.width / 2,
          AI = II.top + II.height / 2,
          cI = TI.current.animate([{
            transform: `translate(${gI}px, ${OI}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${gI+.7*QI.x}px, ${OI+.7*QI.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${gI+QI.x}px, ${OI+QI.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${gI+QI.x}px, ${OI+QI.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${lI}px, ${AI}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: RI.delayMs,
            fill: "both"
          });
        let zI = cI;
        zI.onfinish = () => {
          WI(RI, eI)
        };
        const JI = sR.d.subscribe((() => {
          var II;
          if (null === eI || zI !== cI || sR.d.hasLanding(WR, eI)) return;
          const QI = sI.current.getBoundingClientRect();
          cI.commitStyles(), zI = TI.current.animate([{
            transform: `translate(${QI.left+QI.width/2}px, ${QI.top+QI.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + RI.delayMs - Number(null !== (II = cI.currentTime) && void 0 !== II ? II : 0)),
            easing: "ease-in",
            fill: "both"
          }), zI.onfinish = () => {
            WI(RI, null)
          }, cI.onfinish = null, cI.cancel(), MI(!1)
        }));
        return () => {
          JI(), zI.onfinish = null, zI.cancel()
        }
      }), [RI, sI, eI, WI]), (0, xI.jsx)("div", {
        ref: TI,
        className: JI()("GreenvilleGoldCoin", {
          IntoMenu: gI
        }),
        children: (0, xI.jsx)(XI.d, {
          itemName: QR,
          amount: 0
        })
      })
    }
    var cR = sI(41668);
    class zR {
      constructor(II) {
        this.onTimedOut = II, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cR.b;
        this.timer ??= setTimeout(this.onTimeout, II)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class JR {
      constructor(II, RI) {
        this.send = II, this.onAnswersTimedOut = RI, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const II = performance.now();
          for (; this.unanswered.length > 0 && II - this.unanswered[0].sentAtMs >= cR.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new zR(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((II => {
          let {
            request: RI
          } = II;
          return RI
        }))
      }
      SA() {
        return 0 === this.unanswered.length
      }
      push(II) {
        const RI = this.nextId++;
        this.unanswered.push({
          request: II,
          id: RI,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(II, RI)
      }
      takeAnswer(II) {
        const RI = this.unanswered.findIndex((RI => RI.id === II));
        if (-1 === RI) return null;
        const {
          request: sI
        } = this.unanswered[RI];
        return this.unanswered.splice(0, RI + 1), this.waitForOldest(), sI
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + cR.b - performance.now()))
      }
    }
    class qR {
      constructor(II, RI, sI) {
        this.confirmed = II, this.send = RI, this.onAnswersTimedOut = sI, this.sent = void 0, this.GO = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new zR(this.onAnswerTimeout)
      }
      confirm(II) {
        this.confirmed = II
      }
      getLastPending() {
        var II, RI;
        return null !== (II = this.GO) && void 0 !== II ? II : null === (RI = this.sent) || void 0 === RI ? void 0 : RI.qz
      }
      getLatest() {
        var II;
        return null !== (II = this.getLastPending()) && void 0 !== II ? II : this.confirmed
      }
      SA() {
        return void 0 === this.sent
      }
      push(II) {
        void 0 === this.sent ? this.sendPick(II) : this.GO = II
      }
      takeAnswer(II, RI) {
        var sI;
        this.confirmed = RI, II === (null === (sI = this.sent) || void 0 === sI ? void 0 : sI.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.GO = void 0, this.answerTimer.stop()
      }
      sendPick(II) {
        this.sent = {
          qz: II,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(II, this.sent.id)
      }
      sendHeld() {
        const II = this.GO;
        return this.sent = void 0, this.GO = void 0, void 0 !== II && II !== this.confirmed && (this.sendPick(II), !0)
      }
    }
    class XR {
      constructor(II, RI, sI) {
        this.closed = II, this.QA = RI, this.menu = sI, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = II
      }
      getView() {
        return this.view
      }
      show(II) {
        this.set(II), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(II) {
        this.view = II, this.QA(II)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const wR = "greenvilleDepotView",
      ER = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class kR extends XR {
      constructor(II, RI, sI) {
        super(ER, II, RI), this.picks = void 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.qz = II => {
          const RI = this.getView();
          II !== RI.picked && (this.picks.push(II), this.set({
            ...RI,
            picked: II,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            picked: this.picks.getLatest()
          })
        }, this.picks = new qR(0, sI, this.onAnswersTimedOut)
      }
      rA(II) {
        if ("openDepot" === II[0]) {
          const RI = II[4];
          null !== RI && this.picks.takeAnswer(RI, II[2]);
          const sI = this.getView();
          if (null !== RI && !sI.open) return;
          this.picks.confirm(II[2]);
          const WI = this.picks.getLatest(),
            QI = !sI.open;
          this.show({
            open: !0,
            explosives: II[1],
            picked: WI,
            selected: QI ? WI : sI.selected,
            level: II[3],
            line: QI ? "demolitionDepotIntro" : sI.line
          })
        } else "closeDepot" !== II[0] && "hide" !== II[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var bR = sI(1747),
      xR = sI(1829),
      SR = sI(36625),
      HR = sI(5214),
      pR = sI(2405),
      vR = sI(6030);

    function KR(II) {
      var RI;
      let {
        item: sI,
        className: WI
      } = II;
      return (0, xI.jsx)(pR.c, {
        className: WI,
        text: null !== (RI = (0, SR.displayNameOf)((0, HR.d)(sI))) && void 0 !== RI ? RI : sI
      })
    }

    function rR(II) {
      let {
        item: RI
      } = II;
      return (0, xI.jsx)(XI.d, {
        itemName: RI,
        amount: 0
      })
    }

    function dR(II) {
      let {
        open: RI,
        onDismiss: sI,
        title: WI,
        className: QI,
        headerExtra: TI,
        tabs: eI,
        status: gI,
        children: MI
      } = II;
      const OI = `${QI}Title`;
      return (0, xI.jsx)(vR.c, {
        show: RI,
        close: sI,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, xI.jsxs)("section", {
          className: JI()("GreenvilleBoard", QI),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": OI,
          children: [(0, xI.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, xI.jsx)("h2", {
              id: OI,
              className: "VisuallyHidden",
              children: WI
            }), TI, (0, xI.jsx)(xR.o, {
              onClick: sI
            })]
          }), eI, (0, xI.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: MI
          }), gI && (0, xI.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: gI.speaker
            }), gI.line]
          })]
        })
      })
    }

    function jR(II) {
      let {
        tabs: RI,
        selected: sI,
        onSelect: WI
      } = II;
      return (0, xI.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: RI.map((II => {
          const RI = II.id === sI;
          return (0, xI.jsxs)("button", {
            type: "button",
            className: JI()("GreenvilleBoardTab", {
              Selected: RI
            }),
            "aria-pressed": RI,
            "data-pad-tab": !0,
            "data-pad-selected": RI ? "true" : void 0,
            onClick: () => {
              WI(II.id)
            },
            children: [II.label, II.badge]
          }, II.id)
        }))
      })
    }

    function nR(II) {
      let {
        className: RI,
        roomy: sI = !1,
        children: WI
      } = II;
      return (0, xI.jsx)("div", {
        className: JI()("GreenvilleBoardTiles", RI, {
          Roomy: sI
        }),
        style: sI ? {
          "--tile-columns": (TI = QI.Children.count(WI), TI <= 3 ? TI : Math.min(4, Math.ceil(TI / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: WI
      });
      var TI
    }

    function ZR(II) {
      let {
        icon: RI,
        name: sI,
        selected: WI,
        locked: QI = !1,
        className: TI,
        onSelect: eI,
        children: gI
      } = II;
      return (0, xI.jsxs)("button", {
        type: "button",
        className: JI()("GreenvilleBoardTile", TI, {
          Selected: WI,
          Locked: QI
        }),
        "aria-pressed": WI,
        "data-pad-default-focus": WI || void 0,
        onClick: eI,
        children: [(0, xI.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: RI
        }), (0, xI.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: sI
        }), gI]
      })
    }

    function LR(II) {
      let {
        icon: RI,
        name: sI,
        badges: WI,
        children: QI
      } = II;
      return (0, xI.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, xI.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, xI.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: RI
            })
          }), (0, xI.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, xI.jsx)("h3", {
              children: sI
            }), WI && (0, xI.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: WI
            })]
          })]
        }), QI]
      })
    }

    function CR(II) {
      let {
        level: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, xI.jsx)(bR.b, {
          name: "lock"
        }), sI("greenvilleGame:boardLevelBadge", {
          level: RI
        })]
      })
    }

    function FR() {
      const {
        t: II
      } = (0, LI.H)();
      return (0, xI.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: II("greenvilleGame:demolitionDepotPicked")
      })
    }

    function iR(II) {
      let {
        line: RI,
        picked: sI,
        level: WI
      } = II;
      const QI = RI[3];
      return (0, xI.jsxs)(xI.Fragment, {
        children: [sI && (0, xI.jsx)(FR, {}), QI > WI && (0, xI.jsx)(CR, {
          level: QI
        })]
      })
    }

    function mR(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), QI = RI.selected, TI = RI.explosives[QI], [eI, gI, MI, OI, lI] = TI, AI = QI === RI.picked, cI = OI > RI.level;
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(rR, {
          item: eI
        }),
        name: WI(`greenvilleGame:${gI}`),
        badges: cI && (0, xI.jsx)(CR, {
          level: OI
        }),
        children: [(0, xI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: WI(`greenvilleGame:${MI}`)
        }), (0, xI.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: WI("greenvilleGame:demolitionDepotMaxLive", {
            count: lI
          })
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [AI && (0, xI.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: WI("greenvilleGame:demolitionDepotPicked")
          }), !AI && (0, xI.jsx)(xR.g, {
            disabled: cI,
            onClick: () => {
              sI.qz(QI)
            },
            children: WI("greenvilleGame:demolitionDepotLoad")
          }), cI && (0, xI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: WI("greenvilleGame:demolitionDepotLocked", {
              level: OI
            })
          })]
        })]
      })
    }

    function VR(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, EI.i)(wR, RI.getView()),
        {
          t: WI
        } = (0, LI.H)();
      return 0 === sI.explosives.length ? null : (0, xI.jsxs)(dR, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, xI.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: WI("greenvilleGame:demolitionDepotLevel", {
            level: sI.level
          })
        }),
        status: {
          speaker: WI("greenvilleGame:demolitionGrubnikName"),
          line: WI(`greenvilleGame:${sI.line}`)
        },
        children: [(0, xI.jsx)(nR, {
          roomy: !0,
          children: sI.explosives.map(((II, QI) => {
            const [TI, eI, gI, MI, OI] = II;
            return (0, xI.jsxs)(ZR, {
              icon: (0, xI.jsx)(rR, {
                item: TI
              }),
              name: WI(`greenvilleGame:${eI}`),
              selected: QI === sI.selected,
              locked: MI > sI.level,
              className: JI()("GreenvilleDepotCrate", {
                Picked: QI === sI.picked
              }),
              onSelect: () => {
                RI.select(QI)
              },
              children: [(0, xI.jsx)(iR, {
                line: II,
                picked: QI === sI.picked,
                level: sI.level
              }), (0, xI.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: WI("greenvilleGame:demolitionDepotMaxLive", {
                  count: OI
                })
              }), (0, xI.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: WI(`greenvilleGame:${gI}`)
              })]
            }, TI)
          }))
        }), (0, xI.jsx)(mR, {
          view: sI,
          controller: RI
        })]
      })
    }
    const DR = "greenvilleGarageView",
      BR = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class tR extends XR {
      constructor(II, RI, sI) {
        super(BR, II, RI), this.picks = void 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.qz = II => {
          II !== this.picks.getLastPending() && (this.picks.push(II), this.set({
            ...this.getView(),
            out: II,
            awaiting: !this.picks.SA(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            out: this.picks.getLatest(),
            awaiting: !this.picks.SA()
          })
        }, this.picks = new qR(null, sI, this.onAnswersTimedOut)
      }
      rA(II) {
        if ("open" === II[0]) {
          var RI;
          const sI = II[3];
          null !== sI && this.picks.takeAnswer(sI, II[2]);
          const WI = this.getView();
          if (null !== sI && !WI.open) return;
          this.picks.confirm(II[2]);
          const QI = II[1],
            TI = this.picks.getLatest(),
            eI = !WI.open;
          this.show({
            open: !0,
            cars: QI,
            out: TI,
            awaiting: !this.picks.SA(),
            selected: eI ? null !== (RI = null !== TI && void 0 !== TI ? TI : QI[0]) && void 0 !== RI ? RI : null : WI.selected,
            line: eI ? "dealershipGarageIntro" : WI.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function fR() {
      const {
        t: II
      } = (0, LI.H)();
      return (0, xI.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: II("greenvilleGame:dealershipGarageOut")
      })
    }

    function YR(II) {
      let {
        car: RI,
        out: sI,
        awaiting: WI,
        controller: QI
      } = II;
      const {
        t: TI
      } = (0, LI.H)();
      return (0, xI.jsx)(LR, {
        icon: (0, xI.jsx)(rR, {
          item: RI
        }),
        name: (0, xI.jsx)(KR, {
          item: RI
        }),
        children: (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [sI && (0, xI.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: TI("greenvilleGame:dealershipGarageOut")
          }), (0, xI.jsx)(xR.g, {
            disabled: sI && WI,
            onClick: () => {
              QI.qz(RI)
            },
            children: TI(sI ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function UR(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, EI.i)(DR, RI.getView()),
        {
          t: WI
        } = (0, LI.H)(),
        QI = 0 === sI.cars.length;
      return (0, xI.jsxs)(dR, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: WI("greenvilleGame:dealershipDelName"),
          line: WI(QI ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${sI.line}`)
        },
        children: [!QI && (0, xI.jsx)(nR, {
          roomy: !0,
          children: sI.cars.map((II => {
            const WI = II === sI.out;
            return (0, xI.jsx)(ZR, {
              icon: (0, xI.jsx)(rR, {
                item: II
              }),
              name: (0, xI.jsx)(KR, {
                item: II
              }),
              selected: II === sI.selected,
              className: JI()("GreenvilleGarageBay", {
                Out: WI
              }),
              onSelect: () => {
                RI.select(II)
              },
              children: WI && (0, xI.jsx)(fR, {})
            }, II)
          }))
        }), null !== sI.selected && (0, xI.jsx)(YR, {
          car: sI.selected,
          out: sI.selected === sI.out,
          awaiting: sI.awaiting,
          controller: RI
        })]
      })
    }
    const GR = {
        kind: "intro"
      },
      uR = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: GR
      };

    function NR(II) {
      let [RI, sI, WI, QI, TI, eI] = II;
      return {
        slot: RI,
        titleKey: sI,
        items: WI,
        exp: QI,
        gold: TI,
        QO: eI,
        ready: WI.every((II => {
          let [, RI, sI] = II;
          return sI >= RI
        }))
      }
    }

    function aR(II, RI) {
      return "sell" === RI.action ? function(II, RI) {
        const sI = II.sellLines.map((II => {
          const [sI, , WI] = II;
          return null !== RI && RI !== sI ? II : [sI, 0, WI]
        }));
        return {
          ...II,
          sellLines: sI
        }
      }(II, RI.item) : "accept" === RI.action ? function(II, RI) {
        var sI;
        const WI = II.orders[RI];
        return {
          ...II,
          tracked: null !== (sI = II.tracked) && void 0 !== sI ? sI : RI,
          orders: II.orders.map((II => II === WI ? {
            ...II,
            QO: !0
          } : II)),
          sellLines: II.sellLines.map((II => {
            const [RI, sI, QI] = II, TI = WI.items.find((II => {
              let [sI] = II;
              return sI === RI
            }));
            return void 0 === TI ? II : [RI, Math.max(0, sI - TI[1]), QI]
          }))
        }
      }(II, RI.slot) : "track" === RI.action ? {
        ...II,
        tracked: RI.slot
      } : {
        ...II,
        delivering: [...II.delivering, RI.slot]
      }
    }
    const oR = "greenvilleLumberMillView",
      PR = "greenvilleLumberTrackerView";
    class yR extends XR {
      constructor(II, RI, sI, WI) {
        super(uR, II, sI), this.publishTracker = RI, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = GR, this.selectTab = II => {
          this.tab = II, this.set({
            ...this.getView(),
            tab: II
          })
        }, this.selectOrder = II => {
          this.selectedSlot = II, this.set({
            ...this.getView(),
            selectedSlot: II
          })
        }, this.selectWood = II => {
          this.selectedWood = II, this.set({
            ...this.getView(),
            selectedWood: II
          })
        }, this.accept = II => {
          this.findOrder(II).QO || this.queue({
            action: "accept",
            slot: II
          })
        }, this.track = II => {
          this.getView().tracked !== II && this.findOrder(II).QO && this.queue({
            action: "track",
            slot: II
          })
        }, this.deliver = II => {
          const RI = this.findOrder(II);
          RI.QO && RI.ready && !this.getView().delivering.includes(II) && this.queue({
            action: "deliver",
            slot: II
          })
        }, this.sell = II => {
          this.getView().sellLines.some((RI => {
            let [sI, WI] = RI;
            return WI > 0 && (null === II || II === sI)
          })) && this.queue({
            action: "sell",
            item: II
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new JR(((II, RI) => {
          WI(function(II, RI) {
            return "sell" === II.action ? {
              lumberAction: "sell",
              lumberSellItem: II.item,
              greenvilleLumberRequestId: RI
            } : {
              lumberAction: II.action,
              lumberSlot: II.slot,
              greenvilleLumberRequestId: RI
            }
          }(II, RI))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      rA(II) {
        if ("open" === II[0]) {
          const sI = II[5],
            WI = null === sI ? null : this.commands.takeAnswer(sI),
            QI = !this.getView().open;
          if (null !== sI && QI) return;
          if (QI) this.onReopened(II);
          else if (null !== WI) {
            var RI;
            this.line = null !== (RI = function(II, RI, sI) {
              if ("deliver" === II.action) {
                const [, WI] = RI[1][II.slot];
                return sI[1][II.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: WI
                }
              }
              if ("sell" !== II.action) return null;
              let WI = 0;
              return RI[3].forEach(((RI, QI) => {
                let [TI, eI] = RI;
                null !== II.item && II.item !== TI || (WI += Math.max(0, eI - sI[3][QI][1]))
              })), WI > 0 ? {
                kind: "bought",
                count: WI
              } : null
            }(WI, this.board, II)) && void 0 !== RI ? RI : this.line
          }
          this.board = II, this.show(this.getBoardView())
        } else "close" === II[0] ? this.close() : (this.tracker = null === II[1] ? null : NR(II[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(II) {
        return this.getView().orders.find((RI => RI.slot === II))
      }
      onReopened(II) {
        let [, RI, , sI] = II;
        const WI = RI.map(NR).find((II => II.QO && II.ready)),
          QI = sI.findIndex((II => {
            let [, RI] = II;
            return RI > 0
          }));
        void 0 === WI && -1 !== QI || (this.tab = "orders"), void 0 !== WI && (this.selectedSlot = WI.slot), -1 === QI || this.selectedWood < sI.length && sI[this.selectedWood][1] > 0 || (this.selectedWood = QI), this.line = GR
      }
      getBoardView() {
        const [, II, RI, sI, WI] = this.board;
        let QI = {
          open: !0,
          orders: II.map(NR),
          tracked: RI,
          sellLines: sI,
          level: WI,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const TI of this.commands.getPending()) QI = aR(QI, TI);
        return QI
      }
      queue(II) {
        this.commands.push(II), this.set(this.getBoardView())
      }
    }
    var hR = sI(1714),
      Is = sI(2488);

    function Rs(II) {
      let {
        amount: RI,
        item: sI = QR,
        GO: WI,
        inTile: QI = !1,
        iconRef: TI
      } = II;
      return (0, xI.jsx)(hR.g, {
        delayShow: 200,
        hoverOnly: QI,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, xI.jsx)(ss, {
          item: sI,
          amount: RI,
          GO: WI
        }),
        children: (0, xI.jsxs)("span", {
          className: JI()("GreenvilleBoardChip", {
            Short: void 0 !== WI && WI < RI
          }),
          children: [(0, xI.jsx)("span", {
            ref: TI,
            className: "GreenvilleBoardChipIcon",
            children: (0, xI.jsx)(rR, {
              item: sI
            })
          }), RI.toLocaleString()]
        })
      })
    }

    function ss(II) {
      let {
        item: RI,
        amount: sI,
        GO: WI
      } = II;
      const {
        t: QI
      } = (0, LI.H)(), TI = (0, Is.e)("itemInfo", (II => II[RI]));
      return (0, xI.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, xI.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, xI.jsx)(rR, {
              item: RI
            })
          }), (0, xI.jsx)(KR, {
            item: RI,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === TI || void 0 === TI ? void 0 : TI.description) && (0, xI.jsx)(pR.c, {
          text: TI.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== WI && (0, xI.jsxs)("div", {
          className: JI()("GreenvilleChipTooltipHeld", {
            Short: WI < sI
          }),
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: QI("greenvilleGame:boardYouHave")
          }), (0, xI.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: WI.toLocaleString()
            }), ` / ${sI.toLocaleString()}`]
          }), (0, xI.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, xI.jsx)("span", {
              style: {
                width: (sI > 0 ? 100 * Math.min(1, WI / sI) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Ws(II) {
      let {
        children: RI
      } = II;
      const sI = (0, QI.useRef)(null);
      (0, sR.e)(WR, sI);
      const WI = (0, sR.i)(WR, TR());
      return (0, xI.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [RI, (0, xI.jsx)(Rs, {
          amount: WI,
          iconRef: sI
        })]
      })
    }

    function Qs(II, RI, sI) {
      const WI = (0, QI.useRef)({
          slot: II,
          QO: RI
        }),
        TI = (0, QI.useRef)(-1 / 0);
      return (0, QI.useLayoutEffect)((() => {
        WI.current.slot === II && WI.current.QO && !RI && (TI.current = performance.now()), WI.current = {
          slot: II,
          QO: RI
        }
      }), [II, RI]), () => {
        performance.now() - TI.current >= 500 && sI(II)
      }
    }
    const Ts = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function es(II, RI) {
      return II.QO ? II.ready ? "Ready" : II.slot === RI ? "Tracking" : "Accepted" : "New"
    }

    function gs(II) {
      let {
        state: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsx)("span", {
        className: JI()("GreenvilleBoardBadge GreenvilleLumberState", RI, {
          Muted: "Accepted" === RI
        }),
        children: sI(`greenvilleGame:${Ts[RI]}`)
      })
    }

    function Ms(II) {
      let {
        order: RI
      } = II;
      return (0, xI.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: RI.items.map((II => {
          let [RI, sI, WI] = II;
          const QI = WI >= sI;
          return (0, xI.jsxs)("span", {
            className: JI()("GreenvilleLumberNeed", {
              Met: QI
            }),
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, xI.jsx)(rR, {
                item: RI
              })
            }), (0, xI.jsx)(KR, {
              item: RI,
              className: "GreenvilleLumberNeedName"
            }), (0, xI.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(WI, sI).toLocaleString(), "/", sI.toLocaleString()]
            }), (0, xI.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: QI && "\u2713"
            })]
          }, RI)
        }))
      })
    }

    function Os(II) {
      let {
        order: RI,
        inTile: sI = !1
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, xI.jsx)(Rs, {
          amount: RI.gold,
          inTile: sI
        }), (0, xI.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: WI("greenvilleGame:boardExpGain", {
            exp: RI.exp
          })
        })]
      })
    }

    function ls(II) {
      let {
        view: RI,
        order: sI,
        controller: WI
      } = II;
      const {
        t: QI
      } = (0, LI.H)(), {
        slot: TI,
        items: eI,
        QO: gI,
        ready: MI
      } = sI, OI = Qs(TI, gI, WI.accept), lI = eI.reduce(((II, RI) => {
        let [, sI, WI] = RI;
        return II + Math.max(0, sI - WI)
      }), 0);
      return (0, xI.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!gI && (0, xI.jsx)(xR.g, {
          onClick: OI,
          children: QI("greenvilleGame:lumberBoardAccept")
        }), gI && (0, xI.jsx)(xR.s, {
          disabled: !MI,
          loading: RI.delivering.includes(TI),
          onClick: () => {
            WI.deliver(TI)
          },
          children: QI("greenvilleGame:lumberBoardDeliver")
        }), gI && !MI && (0, xI.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: QI("greenvilleGame:lumberBoardDeliverMissing", {
            count: lI
          })
        }), gI && TI !== RI.tracked && (0, xI.jsx)(xR.V, {
          onClick: () => {
            WI.track(TI)
          },
          children: QI("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function As(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), QI = RI.orders[RI.selectedSlot], TI = es(QI, RI.tracked), eI = QI.QO && QI.slot === RI.tracked;
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(rR, {
          item: QI.items[0][0]
        }),
        name: WI(`greenvilleGame:${QI.titleKey}`),
        badges: (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(gs, {
            state: TI
          }), eI && "Ready" === TI && (0, xI.jsx)(gs, {
            state: "Tracking"
          })]
        }),
        children: [(0, xI.jsx)(Ms, {
          order: QI
        }), (0, xI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:lumberBoardReward")
            }), (0, xI.jsx)("dd", {
              children: (0, xI.jsx)(Os, {
                order: QI
              })
            })]
          })
        }), (0, xI.jsx)(ls, {
          view: RI,
          order: QI,
          controller: sI
        })]
      })
    }

    function cs(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)(nR, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: RI.orders.map((II => {
            const QI = es(II, RI.tracked);
            return (0, xI.jsxs)(ZR, {
              icon: (0, xI.jsx)(rR, {
                item: II.items[0][0]
              }),
              name: WI(`greenvilleGame:${II.titleKey}`),
              selected: II.slot === RI.selectedSlot,
              className: JI()("GreenvilleLumberTicket", QI),
              onSelect: () => {
                sI.selectOrder(II.slot)
              },
              children: [(0, xI.jsx)(gs, {
                state: QI
              }), (0, xI.jsx)(Ms, {
                order: II
              }), (0, xI.jsx)(Os, {
                order: II,
                inTile: !0
              })]
            }, II.slot)
          }))
        }), (0, xI.jsx)(As, {
          view: RI,
          controller: sI
        })]
      })
    }

    function zs(II) {
      let {
        item: RI
      } = II;
      return (0, xI.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, xI.jsx)(rR, {
          item: RI
        })
      })
    }

    function qs(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), [QI, TI, eI] = RI.sellLines[RI.selectedWood], gI = function(II, RI) {
        let sI = 0,
          WI = 0;
        for (const QI of II.orders)
          if (QI.QO)
            for (const [II, TI, eI] of QI.items) II === RI && (sI += TI, WI = eI);
        return Math.min(sI, WI)
      }(RI, QI), MI = RI.sellLines.some((II => {
        let [, RI] = II;
        return RI > 0
      }));
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(zs, {
          item: QI
        }),
        name: (0, xI.jsx)(KR, {
          item: QI
        }),
        badges: TI > 0 && (0, xI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: WI("greenvilleGame:lumberBoardSellHeld", {
            count: TI
          })
        }),
        children: [(0, xI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:boardYouHave")
            }), (0, xI.jsx)("dd", {
              children: (gI + TI).toLocaleString()
            })]
          }), (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:lumberBoardSellKept")
            }), (0, xI.jsx)("dd", {
              children: gI.toLocaleString()
            })]
          }), (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:lumberBoardSellSpare")
            }), (0, xI.jsx)("dd", {
              className: JI()("GreenvilleLumberSpare", {
                None: 0 === TI
              }),
              children: TI.toLocaleString()
            })]
          }), (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:lumberBoardSellEach")
            }), (0, xI.jsx)("dd", {
              children: (0, xI.jsx)(Rs, {
                amount: eI
              })
            })]
          })]
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, xI.jsxs)(xR.s, {
            disabled: 0 === TI,
            onClick: () => {
              sI.sell(QI)
            },
            children: [TI > 0 && WI("greenvilleGame:lumberBoardSell", {
              count: TI
            }), 0 === TI && WI(gI > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, xI.jsx)(xR.g, {
            disabled: !MI,
            onClick: () => {
              sI.sell(null)
            },
            children: WI("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Xs(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)(nR, {
          className: "GreenvilleLumberWoodPile",
          children: RI.sellLines.map(((II, QI) => {
            let [TI, eI, gI] = II;
            return (0, xI.jsxs)(ZR, {
              icon: (0, xI.jsx)(zs, {
                item: TI
              }),
              name: (0, xI.jsx)(KR, {
                item: TI
              }),
              selected: QI === RI.selectedWood,
              className: JI()("GreenvilleLumberWood", {
                Spare: eI > 0
              }),
              onSelect: () => {
                sI.selectWood(QI)
              },
              children: [eI > 0 && (0, xI.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: WI("greenvilleGame:lumberBoardSellHeld", {
                  count: eI
                })
              }), (0, xI.jsx)(Rs, {
                amount: gI,
                inTile: !0
              })]
            }, TI)
          }))
        }), (0, xI.jsx)(qs, {
          view: RI,
          controller: sI
        })]
      })
    }

    function ws(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, EI.i)(oR, RI.getView()),
        {
          t: WI
        } = (0, LI.H)(),
        QI = function(II) {
          const {
            t: RI
          } = (0, LI.H)();
          return "delivered" === II.kind ? RI("greenvilleGame:lumberTimbertoothThanks", {
            order: RI(`greenvilleGame:${II.titleKey}`)
          }) : "bought" === II.kind ? RI("greenvilleGame:lumberTimbertoothBought", {
            count: II.count
          }) : RI("greenvilleGame:lumberBoardIntro")
        }(sI.line);
      if (0 === sI.orders.length) return null;
      const TI = sI.orders.filter((II => II.QO && II.ready)).length,
        eI = sI.sellLines.reduce(((II, RI) => {
          let [, sI] = RI;
          return II + sI
        }), 0);
      return (0, xI.jsxs)(dR, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, xI.jsx)(Ws, {
          children: (0, xI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: WI("greenvilleGame:lumberBoardLevel", {
              level: sI.level
            })
          })
        }),
        tabs: (0, xI.jsx)(jR, {
          tabs: [{
            id: "orders",
            label: WI("greenvilleGame:lumberBoardOrders"),
            badge: TI > 0 && (0, xI.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: WI("greenvilleGame:lumberBoardReadyCount", {
                count: TI
              })
            })
          }, {
            id: "sell",
            label: WI("greenvilleGame:lumberBoardSellHeading"),
            badge: eI > 0 && (0, xI.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: WI("greenvilleGame:lumberBoardSellHeld", {
                count: eI
              })
            })
          }],
          selected: sI.tab,
          onSelect: RI.selectTab
        }),
        status: {
          speaker: WI("greenvilleGame:lumberTimbertoothName"),
          line: QI
        },
        children: ["orders" === sI.tab && (0, xI.jsx)(cs, {
          view: sI,
          controller: RI
        }), "sell" === sI.tab && (0, xI.jsx)(Xs, {
          view: sI,
          controller: RI
        })]
      })
    }

    function Es(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(PR, null);
      const {
        t: sI
      } = (0, LI.H)(), WI = RI.getTracker();
      return null === WI ? null : (0, xI.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, xI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: sI(`greenvilleGame:${WI.titleKey}`)
        }), (0, xI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: WI.items.map((II => {
            let [RI, sI, WI] = II;
            return (0, xI.jsxs)("li", {
              className: JI()("GreenvilleTrackerRow", {
                Done: WI >= sI
              }),
              children: [(0, xI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, xI.jsx)(XI.d, {
                  itemName: RI,
                  amount: 0
                })
              }), (0, xI.jsx)(KR, {
                item: RI,
                className: "GreenvilleTrackerLabel"
              }), (0, xI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(WI, sI), "/", sI]
              })]
            }, RI)
          }))
        }), WI.ready && (0, xI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: sI("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const ks = "greenvilleOreBuyerView",
      bs = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class xs extends XR {
      constructor(II, RI, sI) {
        super(bs, II, RI), this.sales = void 0, this.serverLines = [], this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.sell = II => {
          this.getView().lines.some((RI => {
            let [sI, , , WI] = RI;
            return WI > 0 && (null === II || II === sI)
          })) && (this.sales.push(II), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const II = this.getView();
          II.open && this.set({
            ...II,
            lines: this.getLines()
          })
        }, this.sales = new JR(sI, this.onAnswersTimedOut)
      }
      rA(II) {
        if ("close" !== II[0]) {
          const [, RI, sI] = II, WI = "open" === II[0] ? II[3] : null;
          null !== WI && this.sales.takeAnswer(WI);
          const QI = this.getView();
          if ((null !== WI || "refresh" === II[0]) && !QI.open) return;
          this.serverLines = RI;
          const TI = RI.findIndex((II => II[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: QI.open ? QI.selected : Math.max(0, TI),
            level: sI
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const II = this.sales.getPending();
        return this.serverLines.map((RI => {
          const [sI, WI, QI, , TI] = RI;
          return II.some((II => null === II || II === sI)) ? [sI, WI, QI, 0, TI] : RI
        }))
      }
    }

    function Ss(II) {
      let {
        line: RI,
        level: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), [, , QI, TI, eI] = RI;
      return (0, xI.jsxs)(xI.Fragment, {
        children: [TI > 0 && (0, xI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: WI("greenvilleGame:oreBuyerHeld", {
            count: TI
          })
        }), QI > sI && (0, xI.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, xI.jsx)(bR.b, {
            name: "lock"
          }), WI("greenvilleGame:boardLevelBadge", {
            level: QI
          })]
        }), QI <= sI && eI && (0, xI.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: WI("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Hs(II) {
      let {
        line: RI
      } = II;
      return (0, xI.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, xI.jsx)(rR, {
          item: RI[0]
        })
      })
    }

    function ps(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), QI = RI.lines[RI.selected], [TI, eI, gI, MI, OI] = QI, lI = gI > RI.level, AI = RI.lines.some((II => II[3] > 0));
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(Hs, {
          line: QI
        }),
        name: (0, xI.jsx)(KR, {
          item: TI
        }),
        badges: (0, xI.jsx)(Ss, {
          line: QI,
          level: RI.level
        }),
        children: [(0, xI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:boardYouHave")
            }), (0, xI.jsx)("dd", {
              className: JI()("GreenvilleOreHeld", {
                None: 0 === MI
              }),
              children: MI.toLocaleString()
            })]
          }), (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:oreBuyerPriceEach")
            }), (0, xI.jsx)("dd", {
              children: (0, xI.jsx)(Rs, {
                amount: eI
              })
            })]
          })]
        }), OI && (0, xI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: WI("greenvilleGame:oreBuyerLegendary")
        }), lI && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: WI("greenvilleGame:oreBuyerLocked", {
              level: gI
            })
          }), (0, xI.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: WI("greenvilleGame:oreBuyerTip")
          })]
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, xI.jsxs)(xR.s, {
            disabled: 0 === MI,
            onClick: () => {
              sI.sell(TI)
            },
            children: [MI > 0 && WI("greenvilleGame:oreBuyerSell", {
              count: MI
            }), 0 === MI && WI("greenvilleGame:oreBuyerSellNone")]
          }), (0, xI.jsx)(xR.g, {
            disabled: !AI,
            onClick: () => {
              sI.sell(null)
            },
            children: WI("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function vs(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, EI.i)(ks, RI.getView()),
        {
          t: WI
        } = (0, LI.H)();
      return 0 === sI.lines.length ? null : (0, xI.jsxs)(dR, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, xI.jsx)(Ws, {
          children: (0, xI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: WI("greenvilleGame:oreBuyerLevel", {
              level: sI.level
            })
          })
        }),
        status: {
          speaker: WI("greenvilleGame:oreBuyerName"),
          line: WI("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, xI.jsx)(nR, {
          roomy: !0,
          children: sI.lines.map(((II, WI) => {
            const [QI, TI, eI, gI, MI] = II;
            return (0, xI.jsxs)(ZR, {
              icon: (0, xI.jsx)(Hs, {
                line: II
              }),
              name: (0, xI.jsx)(KR, {
                item: QI
              }),
              selected: WI === sI.selected,
              locked: eI > sI.level && 0 === gI,
              className: JI()("GreenvilleOreTile", {
                Legendary: MI
              }),
              onSelect: () => {
                RI.select(WI)
              },
              children: [(0, xI.jsx)(Ss, {
                line: II,
                level: sI.level
              }), (0, xI.jsx)(Rs, {
                amount: TI,
                inTile: !0
              })]
            }, QI)
          }))
        }), (0, xI.jsx)(ps, {
          view: sI,
          controller: RI
        })]
      })
    }
    const Ks = {
      kind: "greet"
    };

    function rs(II) {
      return II.every((II => {
        let [, , RI, sI] = II;
        return sI >= RI
      }))
    }

    function ds(II) {
      let [RI, sI, WI, QI, TI, eI] = II;
      return {
        slot: RI,
        nameKey: sI,
        needs: WI,
        exp: QI,
        gold: TI,
        QO: eI,
        ready: rs(WI)
      }
    }

    function ns(II, RI) {
      let [, , sI, WI] = II;
      return RI ? sI : sI - WI
    }

    function Zs(II, RI) {
      let [sI, WI] = II;
      return sI === RI.item && null !== WI === RI.golden
    }

    function Ls(II, RI) {
      return (RI.golden ? II.goldenLines : II.sellLines).find((II => Zs(II, RI)))
    }

    function Cs(II, RI) {
      return "sell" === RI.action ? ms(function(II, RI, sI) {
        const WI = II => {
          if (null !== RI && !Zs(II, RI)) return II;
          const [WI, QI, TI, eI, gI] = II;
          return [WI, QI, TI - ns(II, sI), sI ? 0 : eI, gI]
        };
        return {
          ...II,
          sellLines: II.sellLines.map(WI),
          goldenLines: Fs(II.goldenLines.map(WI))
        }
      }(II, RI.kind, RI.all)) : "accept" === RI.action ? function(II, RI) {
        var sI;
        const {
          needs: WI
        } = II.orders[RI], QI = II => {
          const [RI, sI, QI, TI, eI] = II, gI = is(WI, II);
          return gI ? [RI, sI, QI, Math.min(QI, TI + gI[2]), eI] : II
        };
        return {
          ...II,
          tracked: null !== (sI = II.tracked) && void 0 !== sI ? sI : RI,
          orders: II.orders.map((II => II.slot === RI ? {
            ...II,
            QO: !0
          } : II)),
          sellLines: II.sellLines.map(QI),
          goldenLines: II.goldenLines.map(QI)
        }
      }(II, RI.slot) : "track" === RI.action ? {
        ...II,
        tracked: RI.slot
      } : ms(function(II, RI) {
        const {
          needs: sI
        } = II.orders[RI], WI = II => {
          const [RI, WI, QI, TI, eI] = II, gI = is(sI, II);
          return gI ? [RI, WI, QI - gI[2], TI - gI[2], eI] : II
        };
        return {
          ...II,
          sellLines: II.sellLines.map(WI),
          goldenLines: Fs(II.goldenLines.map(WI)),
          delivering: [...II.delivering, RI]
        }
      }(II, RI.slot))
    }

    function Fs(II) {
      return II.filter((II => {
        let [, , RI] = II;
        return RI > 0
      }))
    }

    function is(II, RI) {
      let [sI, WI] = RI;
      return II.find((II => {
        let [RI, QI] = II;
        return RI === sI && QI === WI
      }))
    }

    function ms(II) {
      const RI = (RI, sI) => {
          const WI = (null === sI ? II.sellLines : II.goldenLines).find((II => {
            let [sI] = II;
            return sI === RI
          }));
          return WI ? WI[2] : 0
        },
        sI = II.orders.map((sI => {
          if (II.delivering.includes(sI.slot)) return sI;
          const WI = sI.needs.map((II => {
            let [sI, WI, QI] = II;
            return [sI, WI, QI, RI(sI, WI)]
          }));
          return {
            ...sI,
            needs: WI,
            ready: rs(WI)
          }
        }));
      return {
        ...II,
        orders: sI
      }
    }

    function Vs(II) {
      let [, , , RI, sI] = II;
      return [...RI, ...sI].reduce(((II, RI) => {
        let [, , sI] = RI;
        return II + sI
      }), 0)
    }
    const Ds = "greenvilleFarmBoardView",
      Bs = "greenvilleFarmTrackerView",
      ts = {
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
        line: Ks
      };
    class fs extends XR {
      constructor(II, RI, sI, WI) {
        super(ts, II, sI), this.publishTracker = RI, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = Ks, this.selectTab = II => {
          this.tab = II, this.set(this.getBoardView())
        }, this.selectOrder = II => {
          this.selectedOrder = II, this.set(this.getBoardView())
        }, this.selectProduce = II => {
          this.selectedProduce = II, this.set(this.getBoardView())
        }, this.accept = II => {
          this.getView().orders[II].QO || this.queue({
            action: "accept",
            slot: II
          })
        }, this.track = II => {
          const RI = this.getView();
          RI.tracked !== II && RI.orders[II].QO && this.queue({
            action: "track",
            slot: II
          })
        }, this.deliver = II => {
          const RI = this.getView(),
            sI = RI.orders[II];
          sI.QO && sI.ready && !RI.delivering.includes(II) && this.queue({
            action: "deliver",
            slot: II
          })
        }, this.sell = (II, RI) => {
          this.queueSale({
            item: II,
            golden: RI
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new JR(((II, RI) => {
          WI(function(II, RI) {
            return "sell" !== II.action ? {
              farmAction: II.action,
              farmSlot: II.slot,
              greenvilleFarmRequestId: RI
            } : II.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: RI
            } : null === II.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: RI
            } : {
              farmAction: II.kind.golden ? "sellGolden" : "sell",
              farmSellItem: II.kind.item,
              greenvilleFarmRequestId: RI
            }
          }(II, RI))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      rA(II) {
        if ("open" === II[0]) {
          const sI = II[7],
            WI = null === sI ? null : this.commands.takeAnswer(sI),
            QI = !this.getView().open;
          if (null !== sI && QI) return;
          const TI = this.board;
          if (this.board = II, QI) this.onReopened();
          else if (null !== WI) {
            var RI;
            this.line = null !== (RI = function(II, RI, sI) {
              const WI = sI[6] - RI[6];
              if (WI <= 0) return null;
              if ("deliver" === II.action) return {
                kind: "delivered",
                nameKey: RI[1][II.slot][1],
                gold: WI
              };
              const QI = Vs(RI) - Vs(sI);
              return "sell" === II.action && QI > 0 ? {
                kind: "sold",
                count: QI,
                gold: WI
              } : null
            }(WI, TI, II)) && void 0 !== RI ? RI : this.line
          }
          this.show(this.settleView())
        } else "close" === II[0] ? this.close() : (this.tracker = null === II[1] ? null : ds(II[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = Ks;
        const II = this.toView(this.board).orders.find((II => II.QO && II.ready));
        II && (this.tab = "orders", this.selectedOrder = II.slot)
      }
      queueSale(II, RI) {
        const {
          sellLines: sI,
          goldenLines: WI
        } = this.getView();
        [...sI, ...WI].some((sI => ns(sI, RI) > 0 && (null === II || Zs(sI, II)))) && this.queue({
          action: "sell",
          kind: II,
          all: RI
        })
      }
      toView(II) {
        let [, RI, sI, WI, QI, TI] = II;
        return {
          open: !0,
          orders: RI.map(ds),
          tracked: sI,
          sellLines: WI,
          goldenLines: QI,
          level: TI,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let II = this.toView(this.board);
        for (const RI of this.commands.getPending()) II = Cs(II, RI);
        return {
          ...II,
          selectedProduce: this.pickProduce(II)
        }
      }
      settleView() {
        const II = this.getBoardView();
        return this.commands.SA() && (this.selectedProduce = II.selectedProduce), II
      }
      pickProduce(II) {
        var RI, sI;
        const WI = this.selectedProduce;
        if (WI && Ls(II, WI)) return WI;
        if (WI) return {
          item: WI.item,
          golden: !1
        };
        const [QI, TI] = null !== (RI = null !== (sI = II.goldenLines[0]) && void 0 !== sI ? sI : II.sellLines.find((II => {
          let [, , RI] = II;
          return RI > 0
        }))) && void 0 !== RI ? RI : II.sellLines[0];
        return {
          item: QI,
          golden: null !== TI
        }
      }
      queue(II) {
        this.commands.push(II), this.set(this.getBoardView())
      }
    }
    var Ys = sI(1848);

    function Us() {
      const II = (0, QI.useRef)(null);
      return (0, Ys.c)(II), (0, xI.jsx)("span", {
        ref: II,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Gs(II) {
      let {
        item: RI,
        golden: sI
      } = II;
      return (0, xI.jsx)("span", {
        className: JI()("GreenvilleFarmProduce", {
          Golden: sI
        }),
        children: (0, xI.jsx)(rR, {
          item: RI
        })
      })
    }

    function us(II) {
      let {
        item: RI,
        goldenNameKey: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return null !== sI ? (0, xI.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: WI(sI)
      }) : (0, xI.jsx)(KR, {
        item: RI
      })
    }
    const Ns = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function as(II, RI) {
      return II.QO ? II.ready ? "Ready" : RI ? "Tracking" : "Accepted" : "New"
    }

    function os(II) {
      return II.needs.some((II => {
        let [, RI] = II;
        return null !== RI
      }))
    }

    function Ps(II) {
      let {
        order: RI
      } = II;
      const [sI, WI] = RI.needs[0];
      return (0, xI.jsx)(Gs, {
        item: sI,
        golden: null !== WI
      })
    }

    function ys(II) {
      let {
        state: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsx)("span", {
        className: JI()("GreenvilleBoardBadge GreenvilleFarmState", RI),
        children: sI(Ns[RI])
      })
    }

    function hs(II) {
      let {
        needs: RI
      } = II;
      return (0, xI.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: RI.map((II => {
          let [RI, sI, WI, QI] = II;
          const TI = QI >= WI;
          return (0, xI.jsxs)("span", {
            className: JI()("GreenvilleFarmNeed", {
              Met: TI,
              Golden: null !== sI
            }),
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, xI.jsx)(Gs, {
                item: RI,
                golden: null !== sI
              })
            }), (0, xI.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, xI.jsx)(us, {
                item: RI,
                goldenNameKey: sI
              })
            }), (0, xI.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [TI && "\u2713 ", Math.min(QI, WI), "/", WI]
            })]
          }, `${RI}|${sI}`)
        }))
      })
    }

    function IW(II) {
      let {
        order: RI,
        inTile: sI = !1
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, xI.jsx)(Rs, {
          amount: RI.gold,
          inTile: sI
        }), (0, xI.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: WI("greenvilleGame:boardExpGain", {
            exp: RI.exp
          })
        })]
      })
    }

    function RW(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), QI = RI.orders[RI.selectedOrder], {
        slot: TI,
        nameKey: eI,
        needs: gI,
        QO: MI,
        ready: OI
      } = QI, lI = TI === RI.tracked, AI = Qs(TI, MI, sI.accept), cI = gI.reduce(((II, RI) => {
        let [, , sI, WI] = RI;
        return II + Math.max(0, sI - WI)
      }), 0);
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(Ps, {
          order: QI
        }),
        name: WI(eI),
        badges: (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)(ys, {
            state: as(QI, lI)
          }), os(QI) && (0, xI.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: WI("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, xI.jsx)(hs, {
          needs: gI
        }), (0, xI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:farmBoardReward")
            }), (0, xI.jsx)("dd", {
              children: (0, xI.jsx)(IW, {
                order: QI
              })
            })]
          })
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!MI && (0, xI.jsx)(xR.g, {
            onClick: AI,
            children: WI("greenvilleGame:farmOrderAccept")
          }), MI && lI && (0, xI.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, xI.jsx)(bR.b, {
              name: "crosshairs"
            }), WI("greenvilleGame:farmOrderTracking")]
          }), MI && !lI && (0, xI.jsx)(xR.V, {
            onClick: () => {
              sI.track(TI)
            },
            children: WI("greenvilleGame:farmOrderTrack")
          }), MI && (0, xI.jsx)(xR.s, {
            disabled: !OI,
            loading: RI.delivering.includes(TI),
            onClick: () => {
              sI.deliver(TI)
            },
            children: WI("greenvilleGame:farmOrderDeliver")
          }), MI && !OI && (0, xI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: WI("greenvilleGame:farmBoardMissing", {
              count: cI
            })
          })]
        })]
      })
    }

    function sW(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)(nR, {
          roomy: !0,
          children: RI.orders.map((II => (0, xI.jsxs)(ZR, {
            icon: (0, xI.jsx)(Ps, {
              order: II
            }),
            name: WI(II.nameKey),
            selected: II.slot === RI.selectedOrder,
            className: JI()("GreenvilleFarmBasket", {
              WantsGolden: os(II)
            }),
            onSelect: () => {
              sI.selectOrder(II.slot)
            },
            children: [(0, xI.jsx)(ys, {
              state: as(II, II.slot === RI.tracked)
            }), (0, xI.jsx)(hs, {
              needs: II.needs
            }), (0, xI.jsx)(IW, {
              order: II,
              inTile: !0
            })]
          }, II.slot)))
        }), (0, xI.jsx)(RW, {
          view: RI,
          controller: sI
        })]
      })
    }

    function WW(II) {
      let {
        line: RI,
        selected: sI,
        onSelect: WI
      } = II;
      const [QI, TI, eI, , gI] = RI, MI = null !== TI;
      return (0, xI.jsxs)(ZR, {
        icon: (0, xI.jsx)(Gs, {
          item: QI,
          golden: MI
        }),
        name: (0, xI.jsx)(us, {
          item: QI,
          goldenNameKey: TI
        }),
        selected: sI,
        className: JI()("GreenvilleFarmCrate", {
          Golden: MI,
          Empty: 0 === eI
        }),
        onSelect: WI,
        children: [MI && (0, xI.jsx)(Us, {}), eI > 0 && (0, xI.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", eI]
        }), (0, xI.jsx)(Rs, {
          amount: gI,
          inTile: !0
        })]
      })
    }

    function QW(II) {
      let {
        view: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), QI = [...RI.sellLines, ...RI.goldenLines], TI = QI.some((II => ns(II, !1) > 0)), eI = QI.some((II => ns(II, !0) > 0));
      return (0, xI.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, xI.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: WI("greenvilleGame:farmBoardPrices")
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, xI.jsx)(xR.g, {
            disabled: !TI,
            onClick: sI.sellSpare,
            children: WI("greenvilleGame:farmStallSellSurplus")
          }), (0, xI.jsx)(xR.R, {
            disabled: !eI,
            onClick: sI.sellAll,
            children: WI("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function TW(II) {
      let {
        line: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), [QI, TI, eI, gI, MI] = RI, OI = null !== TI, lI = ns(RI, !1);
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(Gs, {
          item: QI,
          golden: OI
        }),
        name: (0, xI.jsx)(us, {
          item: QI,
          goldenNameKey: TI
        }),
        badges: OI && (0, xI.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: WI("greenvilleGame:farmBoardGolden")
        }),
        children: [OI && (0, xI.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: WI("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, xI.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:boardYouHave")
            }), (0, xI.jsx)("dd", {
              children: eI
            })]
          }), gI > 0 && (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:farmBoardKept")
            }), (0, xI.jsx)("dd", {
              children: gI
            })]
          }), (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:farmBoardSpare")
            }), (0, xI.jsx)("dd", {
              children: lI
            })]
          }), (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: WI("greenvilleGame:farmBoardPriceEach")
            }), (0, xI.jsx)("dd", {
              children: (0, xI.jsx)(Rs, {
                amount: MI
              })
            })]
          })]
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [lI > 0 && (0, xI.jsx)(xR.s, {
            onClick: () => {
              sI.sell(QI, OI)
            },
            children: WI("greenvilleGame:farmBoardSell", {
              count: lI
            })
          }), 0 === eI && (0, xI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: WI("greenvilleGame:farmStallNothing")
          }), eI > 0 && 0 === lI && (0, xI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: WI("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function eW(II) {
      let {
        view: RI,
        produce: sI,
        controller: WI
      } = II;
      const {
        t: QI
      } = (0, LI.H)(), TI = II => {
        const [RI, QI] = II;
        return (0, xI.jsx)(WW, {
          line: II,
          selected: Zs(II, sI),
          onSelect: () => {
            WI.selectProduce({
              item: RI,
              golden: null !== QI
            })
          }
        }, `${RI}|${null!==QI}`)
      };
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsxs)(nR, {
          children: [(0, xI.jsx)(QW, {
            view: RI,
            controller: WI
          }), RI.goldenLines.length > 0 && (0, xI.jsxs)(xI.Fragment, {
            children: [(0, xI.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: QI("greenvilleGame:farmBoardGoldenCrops")
            }), RI.goldenLines.map(TI), (0, xI.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), RI.sellLines.map(TI)]
        }), (0, xI.jsx)(TW, {
          line: Ls(RI, sI),
          controller: WI
        })]
      })
    }

    function gW(II) {
      let {
        controller: RI
      } = II;
      const sI = (0, EI.i)(Ds, RI.getView()),
        {
          t: WI
        } = (0, LI.H)(),
        QI = function(II) {
          const {
            t: RI
          } = (0, LI.H)();
          return "delivered" === II.kind ? RI("greenvilleGame:tillieDelivered", {
            order: RI(II.nameKey),
            gold: II.gold
          }) : "sold" === II.kind ? RI("greenvilleGame:tillieSold", {
            count: II.count,
            gold: II.gold
          }) : RI("greenvilleGame:tillieGreet")
        }(sI.line),
        TI = sI.selectedProduce;
      if (null === TI) return null;
      const eI = function(II) {
        return II.orders.filter((II => II.QO && II.ready)).length
      }(sI);
      return (0, xI.jsxs)(dR, {
        open: sI.open,
        onDismiss: RI.dismiss,
        title: WI("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, xI.jsx)(Ws, {
          children: (0, xI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: WI("greenvilleGame:farmBoardLevel", {
              level: sI.level
            })
          })
        }),
        tabs: (0, xI.jsx)(jR, {
          tabs: [{
            id: "orders",
            label: WI("greenvilleGame:farmBoardOrdersTab"),
            badge: eI > 0 && (0, xI.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: WI("greenvilleGame:farmBoardReadyCount", {
                count: eI
              })
            })
          }, {
            id: "stall",
            label: WI("greenvilleGame:farmBoardStallTab")
          }],
          selected: sI.tab,
          onSelect: RI.selectTab
        }),
        status: {
          speaker: WI("greenvilleGame:farmTillieName"),
          line: QI
        },
        children: ["orders" === sI.tab && (0, xI.jsx)(sW, {
          view: sI,
          controller: RI
        }), "stall" === sI.tab && (0, xI.jsx)(eW, {
          view: sI,
          produce: TI,
          controller: RI
        })]
      })
    }
    var MW = sI(41677);

    function OW(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(Bs, null);
      const {
        t: sI
      } = (0, LI.H)(), WI = RI.getTracker();
      return null === WI ? null : (0, xI.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, xI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: sI(WI.nameKey)
        }), (0, xI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: WI.needs.map((II => {
            let [RI, WI, QI, TI] = II;
            return (0, xI.jsxs)("li", {
              className: JI()("GreenvilleTrackerRow", {
                Done: TI >= QI,
                Golden: null !== WI
              }),
              children: [(0, xI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, xI.jsx)(XI.d, {
                  itemName: RI,
                  amount: 0
                })
              }), (0, xI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === WI ? (0, MW.i)(sI, RI) : sI(WI)
              }), (0, xI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(TI, QI), "/", QI]
              })]
            }, `${RI}|${WI}`)
          }))
        }), WI.ready && (0, xI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: sI("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const lW = "greenvillePlaceView",
      AW = "greenvilleMoodView";
    class cW {
      constructor(II, RI) {
        this.publishPlace = II, this.publishMood = RI, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      rA(II) {
        const RI = performance.now();
        switch (II[0]) {
          case "hudMood": {
            const [, sI, WI, QI, TI, eI, gI] = II;
            return this.mood = {
              energy: sI,
              earningsPercent: WI,
              breakEvenEnergy: QI,
              restedEndsAt: TI > 0 ? RI + TI : 0,
              adBoosted: eI,
              luckPercent: gI
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [RI, sI, WI] = II;
            this.place = {
              kind: RI,
              place: sI,
              levels: WI
            };
            break
          }
          case "hudJob": {
            const [RI, sI, WI, QI, TI, eI, gI, MI, OI] = II;
            this.place = {
              kind: RI,
              place: sI,
              job: WI,
              level: QI,
              expInto: TI,
              expNeeded: eI,
              status: null === gI ? null : zW(gI),
              next: null === MI ? null : {
                item: MI[0],
                nameKey: MI[1],
                level: MI[2]
              },
              stats: OI.map((II => {
                let [RI, sI, WI, QI] = II;
                return {
                  stat: RI,
                  value: sI,
                  max: WI,
                  boosted: QI
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [sI, WI, QI, TI, eI, gI, MI, OI, lI] = II;
            this.place = {
              kind: sI,
              houseName: WI,
              ownerName: QI,
              isOwner: TI,
              visitorsAllowed: eI,
              pvp: gI,
              parkour: MI,
              runStartedAt: OI < 0 ? null : this.getRunStart(RI - OI),
              bestTimes: lI.map((II => {
                let [RI, sI] = II;
                return {
                  playerName: RI,
                  seconds: sI
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [RI, sI, WI] = II;
            this.place = {
              kind: RI,
              eliminations: sI,
              wins: WI
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(II) {
        var RI;
        const sI = "hudHome" === (null === (RI = this.place) || void 0 === RI ? void 0 : RI.kind) ? this.place.runStartedAt : null;
        return null !== sI && Math.abs(sI - II) < 500 ? sI : II
      }
    }

    function zW(II) {
      switch (II[0]) {
        case "hudTier":
          return {
            kind: II[0], tierKey: II[1], locked: II[2]
          };
        case "hudBay":
          return {
            kind: II[0], materialKey: II[1], objectKey: II[2], percent: II[3]
          };
        case "hudBayEmpty":
          return {
            kind: II[0]
          };
        case "hudFarmTier":
          return {
            kind: II[0], goldenPercent: II[1]
          }
      }
    }
    var JW = sI(5343),
      qW = sI(1535),
      XW = sI(237);
    const wW = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"c":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      EW = XW.i.kA,
      kW = 1e3 * EW,
      bW = EW,
      xW = bW + 2 * EW,
      SW = 4 * xW + bW;

    function HW(II, RI, sI) {
      return RI >= II.x0 && RI <= II.x1 && sI >= II.z0 && sI <= II.z1
    }
    const pW = wW.c,
      vW = Object.fromEntries(Object.entries(wW.b).map((II => {
        let [RI, {
          name: sI
        }] = II;
        return [RI, sI]
      })));

    function KW(II, RI) {
      return [kW + bW + II * xW, kW + bW + RI * xW]
    }

    function rW() {
      const II = [];
      pW.forEach(((RI, sI) => {
        RI.forEach(((RI, WI) => {
          if ("residential" !== RI.kind) return;
          const [QI, TI] = KW(WI, sI);
          for (const [sI, eI, gI] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) II.push({
            chunk: [QI / EW + sI, 0, TI / EW + eI],
            facing: gI,
            neighbourhood: RI.name
          })
        }))
      }));
      const RI = kW + SW / 2,
        sI = II => {
          let {
            chunk: sI
          } = II;
          return Math.hypot(sI[0] * EW + EW / 2 - RI, sI[2] * EW + EW / 2 - RI)
        };
      return II.sort(((II, RI) => sI(II) - sI(RI)))
    }
    const dW = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      jW = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function nW(II, RI) {
      switch (RI) {
        case "quarry":
          return vW.quarry;
        case "demolitionYard":
          return vW.industry;
        case "marketStreet":
          return vW.market;
        case "farm":
          return vW.farm;
        case "lumberMill":
          return vW.lumberMill;
        case "supermarket":
          return II("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return II(`greenvilleGame:${RI}`)
      }
    }

    function ZW(II) {
      let {
        controller: RI,
        children: sI
      } = II;
      (0, EI.i)(lW, null);
      const [WI, TI] = (0, QI.useState)(null);
      (0, JW.h)(WI, ".RightElements");
      const eI = RI.getPlace();
      return (0, xI.jsx)(qI.d, {
        placement: "topRight",
        children: (0, xI.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, xI.jsxs)("div", {
            ref: TI,
            className: "GreenvilleHudColumnStack",
            children: [sI, "hudTown" === (null === eI || void 0 === eI ? void 0 : eI.kind) && (0, xI.jsx)(CW, {
              levels: eI.levels
            }), "hudJob" === (null === eI || void 0 === eI ? void 0 : eI.kind) && (0, xI.jsx)(FW, {
              job: eI
            }), "hudHome" === (null === eI || void 0 === eI ? void 0 : eI.kind) && eI.bestTimes.length > 0 && (0, xI.jsx)(iW, {
              home: eI
            }), "hudSpleef" === (null === eI || void 0 === eI ? void 0 : eI.kind) && (0, xI.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, xI.jsx)(LW, {
                rows: [
                  ["greenvilleGame:spleefEliminations", eI.eliminations],
                  ["greenvilleGame:spleefWins", eI.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function LW(II) {
      let {
        rows: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: RI.map((II => {
          let [RI, WI] = II;
          return (0, xI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: sI(RI)
            }), (0, xI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, IR.d)(WI)
            })]
          }, RI)
        }))
      })
    }

    function CW(II) {
      let {
        levels: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, xI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: sI("greenvilleGame:jobs")
        }), (0, xI.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: WI.map(((II, WI) => {
            const QI = RI[WI];
            return (0, xI.jsxs)("li", {
              className: JI()("GreenvilleJobsStripJob", {
                Max: QI >= 50
              }),
              "aria-label": sI("greenvilleGame:jobLevel", {
                job: sI(`greenvilleGame:${II}`),
                level: QI
              }),
              children: [(0, xI.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, xI.jsx)(XI.d, {
                  itemName: dW[II],
                  amount: 0
                })
              }), (0, xI.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: sI("greenvilleGame:levelShort", {
                  level: QI
                })
              })]
            }, II)
          }))
        })]
      })
    }

    function FW(II) {
      let {
        job: {
          stats: RI,
          next: sI
        }
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: [RI.length > 0 && (0, xI.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, xI.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: RI.map((II => {
              let {
                stat: RI,
                value: sI,
                max: QI,
                boosted: TI
              } = II;
              return (0, xI.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, xI.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: WI(jW[RI])
                }), (0, xI.jsxs)("span", {
                  className: JI()("GreenvilleTrackerValue", {
                    Boosted: TI
                  }),
                  children: [(0, IR.d)(sI), null !== QI && `/${(0,IR.d)(QI)}`]
                })]
              }, RI)
            }))
          })
        }), null !== sI && (0, xI.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: WI("greenvilleGame:nextUnlock")
          }), (0, xI.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, xI.jsx)(XI.d, {
                itemName: sI.item,
                amount: 0
              })
            }), (0, xI.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, xI.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: WI(sI.nameKey)
              }), (0, xI.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: WI("greenvilleGame:unlockAtLevel", {
                  level: sI.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function iW(II) {
      let {
        home: RI
      } = II;
      const {
        t: sI,
        selectedLanguage: WI
      } = (0, LI.H)(), QI = (0, Is.g)("hiddenPlayerNames");
      return (0, xI.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, xI.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, xI.jsx)(bR.b, {
            name: "trophy"
          }), sI("greenvilleGame:parkourBestTimes")]
        }), (0, xI.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: RI.bestTimes.slice(0, 3).map(((II, RI) => {
            let {
              playerName: TI,
              seconds: eI
            } = II;
            return (0, xI.jsxs)("li", {
              className: JI()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === RI
              }),
              children: [(0, xI.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: RI + 1
              }), (0, xI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, qW.e)(TI, QI)
              }), (0, xI.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: sI("greenvilleGame:parkourTime", {
                  seconds: eI.toLocaleString(WI.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${RI}|${TI}`)
          }))
        })]
      })
    }
    const mW = "greenvilleLevelUpsView";
    class VW {
      constructor(II) {
        this.publishReveals = II, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = II => {
          var RI, sI;
          this.dispose(), this.heldAfterToken = null !== (RI = null === (sI = this.reveals[0]) || void 0 === sI ? void 0 : sI.token) && void 0 !== RI ? RI : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), II)
        }, this.celebrate = (II, RI) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: II,
            gold: RI,
            token: ++this.token
          }])
        }, this.revealed = II => {
          this.setReveals(this.reveals.filter((RI => RI.token !== II)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((II => II.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      rA(II) {
        const [RI, sI, WI] = II;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: RI,
          level: sI,
          unlocks: WI.map((II => {
            let [RI, sI, WI] = II;
            return {
              item: RI,
              nameKey: sI,
              level: WI
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(II) {
        this.reveals = II, this.publishReveals(this.getReveals())
      }
    }
    const DW = [{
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
      BW = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      tW = Array.from({
        length: 16
      }, ((II, RI) => ({
        "--angle": 360 * RI / 16 + RI % 3 * 7 + "deg",
        "--distance": 5 + RI % 4 * 1.2 + "rem",
        "--delay": RI % 5 * 30 + "ms"
      })));

    function fW(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(mW, null);
      const sI = RI.getReveals();
      return 0 === sI.length ? null : (0, jI.createPortal)((0, xI.jsx)(YW, {
        reveal: sI[0],
        onDone: RI.revealed
      }, sI[0].token), document.body)
    }

    function YW(II) {
      let {
        reveal: RI,
        onDone: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), TI = (0, QI.useRef)(null), eI = "levelUp" === RI.kind ? RI.unlocks : [], gI = 0 === eI.length ? 2600 : 4200;
      return (0, QI.useLayoutEffect)((() => {
        const II = document.querySelector(".GreenvilleTopBar");
        II && TI.current.style.setProperty("--top-bar-bottom", `${II.getBoundingClientRect().bottom}px`)
      }), []), (0, QI.useEffect)((() => {
        const II = TI.current.animate(DW, {
          duration: gI,
          fill: "both"
        });
        return II.onfinish = () => {
          sI(RI.token)
        }, () => {
          II.onfinish = null, II.cancel()
        }
      }), [RI, gI, sI]), (0, xI.jsxs)("div", {
        ref: TI,
        className: JI()("GreenvilleLevelUpReveal", {
          Plain: 0 === eI.length
        }),
        style: {
          "--reveal-ms": `${gI}ms`,
          "--unlock-count": eI.length
        },
        role: "status",
        children: [eI.length > 0 && (0, xI.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, xI.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, xI.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, xI.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, xI.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: tW.map(((II, RI) => (0, xI.jsx)("span", {
                style: II
              }, RI)))
            }), (0, xI.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: eI.map((II => (0, xI.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, xI.jsx)(XI.d, {
                  itemName: II.item,
                  amount: 0
                })
              }, `${II.level}|${II.nameKey}`)))
            })]
          })
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === RI.kind && (0, xI.jsx)(UW, {
            levelUp: RI
          }), "celebration" === RI.kind && (0, xI.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: WI(BW[RI.celebration], {
              gold: (0, IR.d)(RI.gold)
            })
          })]
        })]
      })
    }

    function UW(II) {
      let {
        levelUp: {
          job: RI,
          level: sI,
          unlocks: WI
        }
      } = II;
      const {
        t: QI
      } = (0, LI.H)(), TI = QI(`greenvilleGame:${RI}`);
      return (0, xI.jsxs)(xI.Fragment, {
        children: [WI.length > 0 && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: QI("greenvilleGame:levelUpUnlockHeading", {
              job: TI,
              level: 1 === WI.length ? WI[0].level : sI
            })
          }), (0, xI.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: WI.map((II => (0, xI.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: QI(II.nameKey)
            }, `${II.level}|${II.nameKey}`)))
          })]
        }), 0 === WI.length && (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: QI("greenvilleGame:levelUpHeading")
          }), (0, xI.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: QI("greenvilleGame:jobLevel", {
              job: TI,
              level: sI
            })
          })]
        })]
      })
    }
    const GW = "greenvilleMarketView";

    function uW(II) {
      return II.map((II => {
        let [RI, sI, WI, QI, TI, eI] = II;
        return {
          key: `${RI}|${sI}|${WI}|${QI}|${TI}`,
          icon: RI,
          target: [sI, WI, QI],
          item: TI,
          label: eI
        }
      }))
    }

    function NW(II, RI) {
      return RI > 0 ? II + RI : 0
    }
    class aW {
      constructor(II) {
        this.QA = II, this.view = null
      }
      getView() {
        return this.view
      }
      rA(II) {
        const RI = performance.now();
        switch (II[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [sI, WI, QI, TI, eI, gI] = II;
            this.view = {
              job: {
                kind: sI,
                goods: WI,
                shelves: TI,
                speedyEndsAt: NW(RI, eI),
                onTimeEndsAt: NW(RI, gI)
              },
              waypoints: uW(QI)
            };
            break
          }
          case "marketStock": {
            const [sI, WI, QI, TI, eI] = II;
            this.view = {
              job: {
                kind: sI,
                goods: WI,
                shelves: [],
                speedyEndsAt: NW(RI, TI),
                onTimeEndsAt: NW(RI, eI)
              },
              waypoints: uW(QI)
            };
            break
          }
          case "marketDeliver": {
            const [sI, WI, QI, TI, eI, gI] = II;
            this.view = {
              job: {
                kind: sI,
                parcelsLeft: WI,
                delivered: QI,
                gold: TI,
                endsAt: RI + gI
              },
              waypoints: uW(eI)
            };
            break
          }
        }
        this.QA(this.view)
      }
    }
    var oW = sI(39796);
    const PW = [{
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

    function yW(II) {
      var RI;
      let {
        controller: sI
      } = II;
      (0, EI.i)(GW, null);
      const WI = null === (RI = sI.getView()) || void 0 === RI ? void 0 : RI.job;
      return "marketDeliver" !== (null === WI || void 0 === WI ? void 0 : WI.kind) ? null : (0, xI.jsx)(hW, {
        endsAt: WI.endsAt,
        delivered: WI.delivered
      })
    }

    function hW(II) {
      let {
        endsAt: RI,
        delivered: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), TI = (0, oW.k)(RI), eI = (0, QI.useRef)(null), gI = (0, QI.useRef)(null), MI = (0, QI.useRef)({
        endsAt: RI,
        delivered: sI
      }), [OI, AI] = (0, QI.useState)(null);
      return (0, QI.useLayoutEffect)((() => {
        const II = sI > MI.current.delivered ? Math.round((RI - MI.current.endsAt) / 1e3) : 0;
        var WI;
        (MI.current = {
          endsAt: RI,
          delivered: sI
        }, II <= 0) || (AI((RI => {
          var sI;
          return {
            seconds: II,
            token: (null !== (sI = null === RI || void 0 === RI ? void 0 : RI.token) && void 0 !== sI ? sI : 0) + 1
          }
        })), (0, lI.e)() || (null === (WI = gI.current) || void 0 === WI || WI.cancel(), gI.current = eI.current.animate(PW, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [RI, sI]), (0, QI.useEffect)((() => () => {
        var II;
        null === (II = gI.current) || void 0 === II || II.cancel()
      }), []), (0, xI.jsxs)("div", {
        className: JI()("GreenvilleMarketCountdown", {
          Urgent: TI < 10
        }),
        role: "timer",
        children: [(0, xI.jsx)("div", {
          ref: eI,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, oW.e)(TI)
        }), null !== OI && (0, xI.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            AI(null)
          },
          children: WI("greenvilleGame:marketCountdownAdded", {
            seconds: OI.seconds
          })
        }, OI.token)]
      })
    }

    function IQ(II) {
      var RI;
      let {
        controller: sI
      } = II;
      (0, EI.i)(GW, null);
      const WI = null === (RI = sI.getView()) || void 0 === RI ? void 0 : RI.job;
      return WI ? (0, xI.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === WI.kind && (0, xI.jsx)(WQ, {
          shift: WI
        }), "marketDeliver" !== WI.kind && (0, xI.jsx)(RQ, {
          task: WI
        })]
      }) : null
    }

    function RQ(II) {
      let {
        task: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)(), WI = "marketPick" === RI.kind && RI.goods.every((II => {
        let [, RI] = II;
        return 0 === RI
      }));
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: sI("marketPick" === RI.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, xI.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: RI.goods.map((II => {
            let [RI, WI, QI] = II;
            return (0, xI.jsxs)("li", {
              className: JI()("GreenvilleTrackerRow", {
                Done: 0 === WI
              }),
              children: [(0, xI.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, xI.jsx)(XI.d, {
                  itemName: RI,
                  amount: 0
                })
              }), (0, xI.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, MW.i)(sI, RI)
              }), (0, xI.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [QI - WI, "/", QI]
              })]
            }, RI)
          }))
        }), WI && (0, xI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: sI("greenvilleGame:marketPanelReturn")
        }), (0, xI.jsx)(sQ, {
          speedyEndsAt: RI.speedyEndsAt,
          onTimeEndsAt: RI.onTimeEndsAt
        })]
      })
    }

    function sQ(II) {
      let {
        speedyEndsAt: RI,
        onTimeEndsAt: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), QI = (0, oW.k)(RI), TI = (0, oW.k)(sI);
      return QI > 0 ? (0, xI.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: WI("greenvilleGame:marketPanelSpeedy", {
          seconds: QI
        })
      }) : TI > 0 ? (0, xI.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: WI("greenvilleGame:marketPanelOnTime", {
          seconds: TI
        })
      }) : null
    }

    function WQ(II) {
      let {
        shift: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: sI("greenvilleGame:marketPanelDeliveries")
        }), (0, xI.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, xI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: sI("greenvilleGame:marketPanelParcels")
            }), (0, xI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: RI.parcelsLeft
            })]
          }), (0, xI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: sI("greenvilleGame:marketPanelDelivered")
            }), (0, xI.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: RI.delivered
            })]
          }), (0, xI.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: sI("greenvilleGame:marketPanelEarned")
            }), (0, xI.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, xI.jsx)(XI.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, xI.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, IR.d)(RI.gold)
            })]
          })]
        }), 0 === RI.parcelsLeft && (0, xI.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: sI("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var QQ = sI(41718);
    const TQ = [1, .8, .2],
      eQ = .02,
      gQ = [];
    class MQ {
      constructor(II, RI) {
        this.api = II, this.market = RI, this.shelves = gQ, this.goods = new Map
      }
      frame() {
        var II;
        const RI = null === (II = this.market.getView()) || void 0 === II ? void 0 : II.job,
          sI = "marketPick" === (null === RI || void 0 === RI ? void 0 : RI.kind) ? RI.shelves : gQ;
        if (sI !== this.shelves) {
          this.shelves = sI;
          for (const [II, RI] of this.goods) {
            sI.some((RI => {
              let [sI] = RI;
              return sI === II
            })) || (this.disposeMeshes(RI), this.goods.delete(II))
          }
          for (const [II, RI] of sI) this.goods.has(II) || this.goods.set(II, [this.buildMesh(RI, !1), this.buildMesh(RI, !0)])
        }
      }
      dispose() {
        for (const II of this.goods.values()) this.disposeMeshes(II);
        this.goods.clear(), this.shelves = gQ
      }
      buildMesh(II, RI) {
        const sI = [II[0], II[1], II[2]],
          WI = [],
          QI = [];
        for (let TI = 0; TI < II.length; TI += 6) {
          const eI = [II[TI] - sI[0] - eQ, II[TI + 1] - sI[1] - eQ, II[TI + 2] - sI[2] - eQ],
            gI = [II[TI + 3] - sI[0] + eQ, II[TI + 4] - sI[1] + eQ, II[TI + 5] - sI[2] + eQ],
            MI = [gI[0] - eI[0], gI[1] - eI[1], gI[2] - eI[2]],
            OI = [(eI[0] + gI[0]) / 2, (eI[1] + gI[1]) / 2, (eI[2] + gI[2]) / 2];
          RI ? (0, QQ.c)(WI, QI, OI, MI, .06) : (0, QQ.i)(WI, QI, OI, MI)
        }
        return this.api.createGameMesh({
          positions: WI,
          indices: QI
        }, {
          rgb: TQ,
          alpha: RI ? .85 : .14
        }, sI)
      }
      disposeMeshes(II) {
        for (const RI of II) this.api.disposeGameMesh(RI)
      }
    }
    const OQ = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      lQ = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function AQ(II) {
      let {
        market: RI,
        markers: sI
      } = II;
      (0, EI.i)(GW, null);
      const WI = RI.getView();
      if (null === WI || void 0 === WI || !WI.waypoints.length) return null;
      const {
        job: QI,
        waypoints: TI
      } = WI, eI = "marketDeliver" === QI.kind ? [] : QI.goods;
      return (0, xI.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: TI.map((II => {
          var RI, WI;
          return (0, xI.jsx)(cQ, {
            waypoint: II,
            left: null !== (RI = null === (WI = eI.find((RI => {
              let [sI] = RI;
              return sI === II.item
            }))) || void 0 === WI ? void 0 : WI[1]) && void 0 !== RI ? RI : null,
            bind: sI.waypoints.bindMarker(II.key)
          }, II.key)
        }))
      })
    }

    function cQ(II) {
      let {
        waypoint: {
          icon: RI,
          item: sI,
          label: WI
        },
        left: QI,
        bind: TI
      } = II;
      return (0, xI.jsxs)(zQ, {
        bind: TI,
        look: lQ[RI],
        label: WI,
        children: [null !== sI && (0, xI.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, xI.jsx)(XI.d, {
            itemName: sI,
            amount: 0
          })
        }), null !== QI && (0, xI.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", QI]
        }), null === sI && (0, xI.jsx)(bR.b, {
          name: OQ[RI]
        })]
      })
    }

    function zQ(II) {
      let {
        bind: RI,
        look: sI,
        label: WI,
        extra: QI,
        children: TI
      } = II;
      return (0, xI.jsxs)("div", {
        ref: RI,
        className: JI()("GreenvilleMarketWaypoint", {
          House: "house" === sI,
          Shelf: "shelf" === sI
        }),
        children: ["house" === sI && (0, xI.jsx)(JQ, {}), (0, xI.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: TI
        }), QI, (0, xI.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== WI && (0, xI.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: WI
          }), (0, xI.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function JQ() {
      const II = (0, QI.useRef)(null);
      return (0, Ys.c)(II), (0, xI.jsx)("span", {
        ref: II,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const qQ = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class XQ {
      constructor(II) {
        this.market = II, this.waypoints = new OI.b(qQ, "greenvilleGame:marketDistance")
      }
      frame(II, RI) {
        this.waypoints.setRender(II);
        const sI = this.market.getView();
        if (sI && this.waypoints.hasMarkers())
          for (const {
              key: WI,
              icon: QI,
              target: TI
            }
            of sI.waypoints) {
            const [II, eI, gI] = TI;
            if (this.waypoints.update(WI, II, eI + 1, gI, RI), "marketShelf" === QI && "marketPick" === sI.job.kind) {
              const sI = null !== RI && Math.hypot(II - RI[0], gI - RI[2]) < 6;
              this.waypoints.toggleClass(WI, "Near", sI)
            }
          }
      }
    }
    const wQ = "greenvilleMapView",
      EQ = {
        open: !1
      };
    class kQ extends XR {
      constructor(II, RI, sI) {
        super(EQ, II, RI), this.nav = sI, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(II) {
        super.set(II), this.nav.setFullMapOpen(II.open)
      }
    }
    var bQ = sI(41867),
      xQ = sI(41860);
    const SQ = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function HQ(II, RI) {
      return RI.map(((RI, sI) => {
        const WI = RI.lastIndexOf(" "),
          QI = RI.slice(WI + 1);
        let TI = SQ[QI];
        return void 0 === TI && (console.warn(`Greenville street "${RI}" has no suffix abbreviation`), TI = QI), {
          axis: II,
          line: sI,
          name: RI,
          shortName: RI.slice(0, WI),
          suffix: TI
        }
      }))
    }
    const pQ = {
        eastWest: HQ("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: HQ("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      vQ = {
        kind: "outside"
      };

    function KQ(II, RI, sI) {
      return 100 * (II + 1) + RI + (sI ? 1 : 0)
    }

    function rQ(II, RI, sI, WI) {
      return {
        x0: kW + II,
        z0: kW + RI,
        x1: kW + II + sI - 1,
        z1: kW + RI + WI - 1
      }
    }
    let dQ = null;

    function jQ(II, RI, sI, WI) {
      if (WI && "outside" !== WI.kind) {
        const {
          box: sI
        } = WI;
        if (!HW(sI, II, RI) && HW({
            x0: sI.x0 - 2,
            z0: sI.z0 - 2,
            x1: sI.x1 + 2,
            z1: sI.z1 + 2
          }, II, RI)) return WI
      }
      return function(II, RI, sI) {
        const {
          eastWest: WI,
          northSouth: QI
        } = pQ;
        switch (II.kind) {
          case "outside":
            return vQ;
          case "street": {
            const RI = II.segment * xW + bW,
              sI = II.line * xW;
            return {
              kind: "street",
              box: "eastWest" === II.axis ? rQ(RI, sI, xW - bW, bW) : rQ(sI, RI, bW, xW - bW),
              street: pQ[II.axis][II.line],
              block: 100 * (II.segment + 1)
            }
          }
          case "junction": {
            const TI = rQ(II.column * xW, II.row * xW, bW, bW),
              eI = [WI[II.row], QI[II.column]],
              gI = "street" === (null === sI || void 0 === sI ? void 0 : sI.kind) ? sI.street : "junction" === (null === sI || void 0 === sI ? void 0 : sI.kind) ? sI.along : null,
              MI = gI && eI.includes(gI) ? gI : Math.abs(Math.sin(RI)) > Math.abs(Math.cos(RI)) ? eI[0] : eI[1];
            return {
              kind: "junction",
              box: TI,
              along: MI,
              cross: MI === eI[0] ? eI[1] : eI[0]
            }
          }
          case "plot": {
            const RI = II.column * xW + bW + II.dx * bW,
              sI = II.row * xW + bW + II.dz * bW,
              QI = 0 === II.dz;
            return {
              kind: "plot",
              box: rQ(RI, sI, bW, bW),
              plotId: (TI = (kW + RI) / bW, eI = (kW + sI) / bW, dQ || (dQ = new Map(rW().map(((II, RI) => {
                let {
                  chunk: sI
                } = II;
                return [`${sI[0]},${sI[2]}`, RI + 1]
              })))), dQ.get(`${TI},${eI}`)),
              number: KQ(II.column, 0 === II.dx ? 30 : 70, QI),
              street: WI[QI ? II.row : II.row + 1],
              neighbourhood: II.neighbourhood
            }
          }
          case "tile": {
            const {
              column: RI,
              row: sI,
              district: QI
            } = II;
            return {
              kind: "tile",
              box: rQ(RI * xW + bW, sI * xW + bW, xW - bW, xW - bW),
              district: QI,
              number: KQ(RI, 50, !0),
              street: WI[sI]
            }
          }
        }
        var TI, eI
      }(function(II, RI) {
        const sI = II - kW,
          WI = RI - kW;
        if (sI < 0 || WI < 0 || sI >= SW || WI >= SW) return {
          kind: "outside"
        };
        const QI = Math.floor(sI / xW),
          TI = Math.floor(WI / xW),
          eI = sI - QI * xW - bW,
          gI = WI - TI * xW - bW;
        if (eI < 0 && gI < 0) return {
          kind: "junction",
          column: QI,
          row: TI
        };
        if (gI < 0) return {
          kind: "street",
          axis: "eastWest",
          line: TI,
          segment: QI
        };
        if (eI < 0) return {
          kind: "street",
          axis: "northSouth",
          line: QI,
          segment: TI
        };
        const MI = pW[TI][QI];
        return "residential" === MI.kind ? {
          kind: "plot",
          column: QI,
          row: TI,
          dx: Math.floor(eI / bW),
          dz: Math.floor(gI / bW),
          neighbourhood: MI.name
        } : {
          kind: "tile",
          column: QI,
          row: TI,
          district: MI.district
        }
      }(II, RI), sI, WI)
    }

    function nQ(II) {
      switch (II.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${II.along.name}|${II.cross.name}`;
        case "plot":
        case "tile":
          return `${II.kind}|${II.number}|${II.street.name}`;
        case "street":
          return `street|${II.block}|${II.street.name}`
      }
    }
    const ZQ = XW.i.kA,
      LQ = {
        origin: kW,
        size: SW,
        Ms: -2 * ZQ,
        Os: 4 * ZQ
      },
      CQ = new Set(["quarry", "industry"]);
    const FQ = {
        origin: 1562 * ZQ,
        size: 13 * ZQ,
        Ms: 0,
        Os: 5 * ZQ
      },
      iQ = sI.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var mQ = sI(41773),
      VQ = sI(41865),
      DQ = sI(42822),
      BQ = sI(42815),
      tQ = sI(299);
    const fQ = XW.i.kA;
    class YQ {
      constructor(II, RI, sI) {
        this.api = II, this.map = RI, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(fQ, fQ), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.pJ = !1, this.ids = new Uint16Array(fQ * fQ), this.tops = new Int32Array(fQ * fQ), this.edgeIds = new Uint16Array(fQ), this.edgeTops = new Int32Array(fQ), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = II => {
          this.cancelIdle = null;
          let RI = !1;
          const sI = performance.now();
          let WI = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const QI of this.order) {
              if (!this.readVersions(QI)) continue;
              const TI = !II.didTimeout && II.timeRemaining() < 2;
              if (!WI && (TI || performance.now() - sI > 6)) {
                RI = !0;
                break
              }
              WI = !1, this.versions.set(this.current, QI * this.layers), this.paint(QI % this.columns, Math.floor(QI / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(RI ? 0 : 500)
        };
        const {
          origin: WI,
          size: QI,
          Ms: TI,
          Os: eI
        } = RI.area;
        this.columns = QI / fQ, this.lowestLayer = TI / fQ, this.layers = (eI - TI) / fQ, this.plots = new Set(sI.map((II => {
          let {
            chunkX: RI,
            chunkZ: sI
          } = II;
          return sI * this.columns + RI
        }))), this.heights = new Int32Array(QI * QI).fill(DQ.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = QI, this.canvas.height = QI, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== sI.length ? (this.focusOn(WI + QI / 2, WI + QI / 2), Promise.all([(0, BQ.c)(), this.drawBakedMap()]).then((II => {
          let [RI] = II;
          this.colours = {
            lookup: RI,
            drawn: RI.getDrawnIds()
          }
        }), (II => {
          console.error("Greenville map: block colours failed to load", II)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(II) {
        this.host = II, null === II || void 0 === II || II.replaceChildren(this.canvas)
      }
      focusOn(II, RI) {
        const {
          columns: sI
        } = this, {
          origin: WI
        } = this.map.area, QI = Math.min(sI - 1, Math.max(0, Math.floor((II - WI) / fQ))), TI = Math.min(sI - 1, Math.max(0, Math.floor((RI - WI) / fQ)));
        QI === this.focus.column && TI === this.focus.row || (this.focus = {
          column: QI,
          row: TI
        }, this.order = [...this.plots].sort(((II, RI) => Math.hypot(II % sI - QI, Math.floor(II / sI) - TI) - Math.hypot(RI % sI - QI, Math.floor(RI / sI) - TI))))
      }
      forget(II, RI) {
        const sI = RI * this.columns + II;
        this.stale[sI] = 1, this.versions.fill(NaN, sI * this.layers, (sI + 1) * this.layers)
      }
      dispose() {
        var II, RI;
        null !== this.timer && clearTimeout(this.timer), null === (II = this.cancelIdle) || void 0 === II || II.call(this), this.host = null, this.pJ = !0, null === (RI = this.baked) || void 0 === RI || RI.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const II = await fetch(this.map.imageUrl);
          if (!II.ok) throw new Error(`HTTP ${II.status}`);
          const RI = await createImageBitmap(await II.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.pJ) return void RI.close();
          this.baked = RI, this.context.drawImage(RI, 0, 0)
        } catch (II) {
          console.error("Greenville map: the baked map failed to load", II)
        }
      }
      schedule(II) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, tQ.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), II)
      }
      readVersions(II) {
        const {
          origin: RI
        } = this.map.area, sI = RI / fQ + II % this.columns, WI = RI / fQ + Math.floor(II / this.columns);
        let QI = !1;
        for (let eI = 0; eI < this.layers; eI++) {
          var TI;
          const RI = null !== (TI = this.api.getChunkVersion(sI, this.lowestLayer + eI, WI)) && void 0 !== TI ? TI : 0;
          this.current[eI] = RI, QI ||= RI !== this.versions[II * this.layers + eI]
        }
        return QI
      }
      repaintIfPainted(II, RI) {
        const sI = RI * this.columns + II;
        II < this.columns && RI < this.columns && 1 === this.painted[sI] && this.versions.fill(NaN, sI * this.layers, (sI + 1) * this.layers)
      }
      storeHeights(II, RI) {
        const {
          size: sI
        } = this.map.area;
        let WI = !1,
          QI = !1;
        for (let TI = 0; TI < this.ids.length; TI++) {
          const eI = TI % fQ,
            gI = Math.floor(TI / fQ),
            MI = (RI * fQ + gI) * sI + II * fQ + eI,
            OI = 0 === this.ids[TI] ? DQ.f : this.tops[TI];
          this.heights[MI] !== OI && (WI ||= eI === fQ - 1, QI ||= gI === fQ - 1, this.heights[MI] = OI)
        }
        WI && this.repaintIfPainted(II + 1, RI), QI && this.repaintIfPainted(II, RI + 1)
      }
      readEdgeHeights(II, RI, sI, WI, QI) {
        const {
          origin: TI,
          size: eI,
          Ms: gI,
          Os: MI
        } = this.map.area;
        this.api.readColumnTops(II, RI, sI, WI, gI, MI, QI, this.edgeIds, this.edgeTops);
        const OI = sI - II;
        for (let lI = 0; lI < fQ; lI++) {
          const sI = (RI - TI + Math.floor(lI / OI)) * eI + II - TI + lI % OI;
          this.heights[sI] = 0 === this.edgeIds[lI] ? DQ.f : this.edgeTops[lI]
        }
      }
      paint(II, RI, sI, WI) {
        const {
          origin: QI,
          size: TI,
          Ms: eI,
          Os: gI
        } = this.map.area, MI = RI * this.columns + II, OI = 1 === this.stale[MI];
        this.stale[MI] = 0;
        const lI = QI + II * fQ,
          AI = QI + RI * fQ,
          cI = TI - (II + 1) * fQ,
          {
            ids: zI,
            tops: JI,
            heights: qI
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(OI && (this.context.clearRect(cI, RI * fQ, fQ, fQ), this.baked && this.context.drawImage(this.baked, cI, RI * fQ, fQ, fQ, cI, RI * fQ, fQ, fQ), zI.fill(0), this.storeHeights(II, RI)));
        this.painted[MI] = 1, this.api.readColumnTops(lI, AI, lI + fQ, AI + fQ, eI, gI, WI, zI, JI), this.storeHeights(II, RI), this.plots.has(MI - 1) || this.readEdgeHeights(lI - 1, AI, lI, AI + fQ, WI), this.plots.has(MI - this.columns) || this.readEdgeHeights(lI, AI - 1, lI + fQ, AI, WI);
        const XI = this.image.data;
        for (let wI = 0; wI < fQ; wI++)
          for (let WI = 0; WI < fQ; WI++) {
            const QI = 4 * (wI * fQ + fQ - 1 - WI),
              eI = zI[wI * fQ + WI];
            if (0 === eI) {
              XI[QI + 3] = 0;
              continue
            }
            const gI = II * fQ + WI,
              MI = RI * fQ + wI;
            sI.drawPixel(XI, QI, eI, JI[wI * fQ + WI], qI[(MI - 1) * TI + gI], qI[MI * TI + gI - 1])
          }
        this.context.putImageData(this.image, cI, RI * fQ)
      }
    }
    const UQ = 5 * Math.PI / 180,
      GQ = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class uQ {
      constructor(II) {
        this.onTerrainHost = II, this.terrainHost = null, this.FA = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...GQ
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = II => {
          this.terrainHost = II, this.onTerrainHost()
        }, this.mountWorld = II => {
          var RI;
          this.FA = II, this.written = {
            ...GQ
          }, null === (RI = this.worldResize) || void 0 === RI || RI.disconnect(), this.worldResize = null, II && (this.worldResize = new ResizeObserver((II => {
            let [RI] = II;
            this.worldPx = {
              width: RI.contentRect.width,
              height: RI.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(II))
        }, this.mountArrow = II => {
          var RI;
          this.arrowTrack = II, this.arrow = null !== (RI = null === II || void 0 === II ? void 0 : II.querySelector(".GreenvilleNavArrow")) && void 0 !== RI ? RI : null, this.written = {
            ...GQ
          }
        }, this.mountGoal = II => {
          this.goalTrack = II, II && (II.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(II) {
        this.goal = II, this.goalTrack && (this.goalTrack.hidden = null === II), this.written.left = NaN
      }
      write(II, RI, sI, WI, QI, TI, eI) {
        const {
          FA: gI,
          arrowTrack: MI,
          arrow: OI,
          written: lI
        } = this;
        if (!gI || !MI || !OI) return;
        const AI = Math.abs(Math.atan2(Math.sin(sI - lI.heading), Math.cos(sI - lI.heading))),
          cI = TI !== lI.scale,
          {
            width: zI,
            height: JI
          } = this.worldPx,
          qI = cI || !(Math.hypot((WI - lI.left) * zI, (QI - lI.top) * JI) < 1),
          XI = cI || !(Math.hypot(II - lI.u, RI - lI.v) * Math.min(zI, JI) * TI < 1);
        qI && (this.written.left = WI, this.written.top = QI, gI.style.transform = `translate(${100*WI}%, ${100*QI}%) scale(${TI})`, this.writeGoal(WI, QI, TI)), XI && (this.written.u = II, this.written.v = RI, MI.style.transform = `translate(${100*II}%, ${100*RI}%)`), (cI || AI >= UQ) && (OI.style.transform = `translate(-50%, -50%) scale(${1/TI}) rotate(${180+180*sI/Math.PI}deg)`, this.written.heading = sI), cI && (gI.style.setProperty("--greenville-map-unzoom", String(1 / TI)), gI.style.setProperty("--greenville-map-fade", String(eI)), this.written.scale = TI)
      }
      writeGoal(II, RI, sI) {
        const {
          goal: WI,
          goalTrack: QI
        } = this;
        if (!WI || !QI) return;
        const TI = II + WI[0] * sI - .5,
          eI = RI + WI[1] * sI - .5,
          gI = Math.min(1, .4 / Math.max(Math.abs(TI), Math.abs(eI)));
        QI.style.transform = `translate(${100*(.5+TI*gI)}%, ${100*(.5+eI*gI)}%)`
      }
    }
    const NQ = "greenvilleNavAddress",
      aQ = "greenvilleNavPlots",
      oQ = "greenvilleNavMarkers",
      PQ = {
        kind: "outside"
      };
    class yQ {
      constructor(II, RI, sI, WI) {
        this.map = II, this.publishAddress = RI, this.publishPlots = sI, this.publishMarkers = WI, this.address = PQ, this.addressKey = nQ(PQ), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = VQ.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new uQ(this.placeTerrain), this.fullMap = new uQ(this.placeTerrain);
        const {
          origin: QI,
          size: TI
        } = II.area;
        this.logLocalScale = Math.log(TI / 80), this.plots = {
          plots: (II.city ? rW() : []).map(((II, RI) => {
            let {
              chunk: sI,
              facing: WI
            } = II;
            return {
              plotId: RI + 1,
              chunkX: sI[0] - QI / XW.i.kA,
              chunkZ: sI[2] - QI / XW.i.kA,
              facing: WI,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(II) {
        this.terrain = new YQ(II, this.map, this.plots.plots)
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
      setGoal(II) {
        const {
          origin: RI,
          size: sI
        } = this.map.area;
        this.minimap.setGoal(II && [(RI + sI - II.x) / sI, (II.z - RI) / sI])
      }
      rA(II) {
        const RI = [...this.plots.plots];
        for (const [TI, eI, gI] of "plotsAll" === II[0] ? II[1] : [II[1]]) {
          const II = RI[TI - 1];
          var sI;
          if (II.state === eI && II.mine === gI || (RI[TI - 1] = {
              ...II,
              state: eI,
              mine: gI
            }), II.state !== eI) null === (sI = this.terrain) || void 0 === sI || sI.forget(II.chunkX, II.chunkZ)
        }
        this.plots = {
          plots: RI,
          animate: "plotsOne" === II[0]
        };
        const WI = RI.find((II => II.mine)),
          QI = this.map.area.origin / XW.i.kA;
        this.homeGate = WI ? function(II, RI, sI) {
          const WI = II[0] * EW,
            QI = II[2] * EW,
            TI = EW / 2 + .5;
          return "north" === RI ? [WI + TI, QI - sI] : [WI + EW - TI, QI + EW + sI]
        }([WI.chunkX + QI, 0, WI.chunkZ + QI], WI.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(II) {
        this.markers = II.map((II => {
          const [RI, sI] = [this.toMapUnits(II[2]), this.toMapUnits(II[3])];
          return "mapPlace" === II[0] ? {
            kind: "place",
            place: II[1],
            x: RI,
            z: sI
          } : {
            kind: "npc",
            face: null === II[1] ? "npc" : `npc_${II[1]}`,
            x: RI,
            z: sI
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(II) {
        II !== this.fullMapOpen && (this.fullMapOpen = II, this.fullMapZoom = VQ.g, this.placeTerrain())
      }
      setFullMapZoom(II) {
        this.fullMapZoom = II
      }
      frame(II, RI, sI) {
        if (!RI) return;
        const WI = Math.floor(RI[0]),
          QI = Math.floor(RI[1]),
          TI = Math.floor(RI[2]),
          {
            origin: eI,
            size: gI
          } = this.map.area;
        if (WI !== this.block.x || QI !== this.block.y || TI !== this.block.z) {
          WI === this.block.x && TI === this.block.z || (this.terrain.focusOn(WI, TI), this.address = jQ(WI, TI, II.cameraHeading, this.address)), this.block = {
            x: WI,
            y: QI,
            z: TI
          };
          const RI = this.map.city && (MI = this.address, OI = QI, lI = this.inSewers, !(OI >= (lI ? -1 : -3)) && ("street" === MI.kind || "junction" === MI.kind || "tile" === MI.kind && !CQ.has(MI.district))),
            sI = nQ(this.address);
          sI === this.addressKey && RI === this.inSewers || (this.addressKey = sI, this.inSewers = RI, this.publishAddress(this.address))
        }
        var MI, OI, lI;
        const AI = performance.now(),
          cI = function(II, RI, sI, WI) {
            return !II || WI || "tile" === RI.kind && "quarry" === RI.district ? 1 : sI || "plot" !== RI.kind && "tile" !== RI.kind ? 0 : 1
          }(this.map.city, this.address, sI, this.inSewers);
        if (this.zoom !== cI) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const II = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(AI - this.lastFrameMs) / 150);
          this.zoom += (cI - this.zoom) * (Number.isNaN(II) ? 1 : II), Math.abs(cI - this.zoom) < .002 && (this.zoom = cI)
        }
        this.lastFrameMs = AI;
        const zI = (eI + gI - RI[0]) / gI,
          JI = (RI[2] - eI) / gI,
          qI = II.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: II,
            x: RI,
            y: sI
          } = this.fullMapZoom;
          this.fullMap.write(zI, JI, qI, RI, sI, II, 0)
        } else if (this.isMapShown()) {
          const II = Math.exp(this.zoom * this.logLocalScale),
            RI = zI + (.5 - zI) * this.zoom - zI * II,
            sI = JI + (.5 - JI) * this.zoom - JI * II;
          this.minimap.write(zI, JI, qI, RI, sI, II, this.zoom)
        }
      }
      toMapUnits(II) {
        return (II - this.map.area.origin) / XW.i.kA
      }
    }
    const hQ = SW / XW.i.kA,
      IT = `matrix(-1 0 0 1 ${hQ} 0)`,
      RT = .08,
      sT = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      WT = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      QT = {
        quarry: dW.mining,
        industry: dW.demolition,
        market: dW.market,
        lumberMill: dW.woodcutting,
        farm: dW.farming,
        dealership: "Light Blue Car"
      },
      TT = {
        drillBay: dW.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: dW.demolition,
        farmField: dW.farming,
        woods: dW.woodcutting
      },
      eT = pW.flatMap(((II, RI) => II.map(((II, sI) => ({
        tile: II,
        x: 1 + 3 * sI,
        z: 1 + 3 * RI
      }))))),
      gT = eT.flatMap((II => {
        let {
          tile: RI,
          x: sI,
          z: WI
        } = II;
        return "residential" === RI.kind ? [] : [{
          tile: RI,
          x: sI,
          z: WI
        }]
      })),
      MT = eT.flatMap((II => {
        let {
          tile: RI,
          x: sI,
          z: WI
        } = II;
        return "residential" === RI.kind ? [{
          name: RI.name,
          x: sI,
          z: WI
        }] : []
      })),
      OT = [...pQ.eastWest, ...pQ.northSouth],
      lT = {
        "--greenville-sewers-fog": 32 / (2 * SW) * 100 + "%"
      },
      AT = {
        "--greenville-map-tile": 2 / hQ * 100 + "cqw"
      };

    function cT(II, RI) {
      return {
        left: (hQ - II) / hQ * 100 + "%",
        top: RI / hQ * 100 + "%"
      }
    }

    function zT(II) {
      let {
        axis: RI,
        line: sI
      } = II;
      const WI = .3,
        QI = 3 * sI + WI,
        TI = hQ - .6;
      return "eastWest" === RI ? {
        x: WI,
        y: QI,
        width: TI,
        height: .4
      } : {
        x: QI,
        y: WI,
        width: .4,
        height: TI
      }
    }

    function JT(II) {
      let {
        controller: RI,
        full: sI = !1
      } = II;
      const WI = sI ? RI.fullMap : RI.minimap;
      (0, EI.i)(aQ, null), (0, EI.i)(NQ, null);
      const QI = RI.isInSewers(),
        {
          plots: TI,
          animate: eI
        } = RI.getPlots(),
        {
          city: gI
        } = RI.map;
      return (0, xI.jsxs)("div", {
        className: JI()("GreenvilleNavMap", {
          Full: sI,
          Sewers: QI
        }),
        style: sI ? AT : void 0,
        children: [(0, xI.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: WI.mountWorld,
          children: (0, xI.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [gI && (0, xI.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${hQ} ${hQ}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, xI.jsxs)("g", {
                transform: IT,
                children: [(0, xI.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: hQ,
                  height: hQ
                }), OT.map((II => (0, xI.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...zT(II)
                }, II.name))), gT.map((II => {
                  let {
                    tile: RI,
                    x: sI,
                    z: WI
                  } = II;
                  return (0, xI.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": RI.district,
                    x: sI,
                    y: WI,
                    width: 2,
                    height: 2
                  }, RI.district)
                })), TI.map((II => (0, xI.jsx)(wT, {
                  plot: II,
                  animate: eI
                }, II.plotId)))]
              })
            }), (0, xI.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: WI.mountTerrain
            }), gI && (0, xI.jsxs)(xI.Fragment, {
              children: [(0, xI.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${hQ} ${hQ}`,
                preserveAspectRatio: "none",
                children: (0, xI.jsx)("g", {
                  transform: IT,
                  children: TI.map((II => (0, xI.jsx)("rect", {
                    className: JI()("GreenvilleNavLot", {
                      Vacant: "vacant" === II.state,
                      Loading: "loading" === II.state,
                      Mine: II.mine
                    }),
                    x: II.chunkX + RT,
                    y: II.chunkZ + RT,
                    width: .84,
                    height: .84
                  }, II.plotId)))
                })
              }), QI && (0, xI.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: iQ,
                alt: "",
                draggable: !1
              }), gT.map((II => {
                let {
                  tile: RI,
                  x: sI,
                  z: WI
                } = II;
                const QI = QT[RI.district];
                return QI && (0, xI.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: cT(sI + 1, WI + 1),
                  children: (0, xI.jsx)(XI.d, {
                    itemName: QI,
                    amount: 0
                  })
                }, RI.district)
              })), sI && (0, xI.jsx)(qT, {}), (0, xI.jsx)(XT, {
                controller: RI
              })]
            }), (0, xI.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: WI.mountArrow,
              children: [QI && (0, xI.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: lT
              }), (0, xI.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, xI.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, xI.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), TI.map((II => II.mine && (0, xI.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: cT(II.chunkX + .5, II.chunkZ + ("north" === II.facing ? 0 : 1)),
              children: (0, xI.jsx)(bR.b, {
                name: "house"
              })
            }, II.plotId)))]
          })
        }), !sI && (0, xI.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: RI.minimap.mountGoal,
          children: (0, xI.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, xI.jsx)(bR.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function qT() {
      return (0, xI.jsxs)(xI.Fragment, {
        children: [gT.map((II => {
          let {
            tile: RI,
            x: sI,
            z: WI
          } = II;
          return (0, xI.jsx)("span", {
            className: JI()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: RI.district in QT
            }),
            style: cT(sI + 1, WI + 1),
            children: vW[RI.district]
          }, RI.district)
        })), MT.map((II => {
          let {
            name: RI,
            x: sI,
            z: WI
          } = II;
          return (0, xI.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: cT(sI + 1, WI + 1),
            children: RI
          }, RI)
        }))]
      })
    }

    function XT(II) {
      let {
        controller: RI
      } = II;
      return (0, EI.i)(oQ, null), (0, xI.jsx)(xI.Fragment, {
        children: RI.getMarkers().map(((II, RI) => (0, xI.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: cT(II.x, II.z),
          children: ["npc" === II.kind && (0, xI.jsx)(mQ.d, {
            icon: II.face
          }), "place" === II.kind && (0, xI.jsx)(XI.d, {
            itemName: TT[II.place],
            amount: 0
          })]
        }, RI)))
      })
    }
    const wT = (0, QI.memo)((function(II) {
      let {
        plot: RI,
        animate: sI
      } = II;
      const WI = (0, QI.useRef)(null),
        TI = (0, QI.useRef)(RI.state),
        eI = (0, QI.useRef)(null);
      return (0, QI.useLayoutEffect)((() => {
        var II;
        const QI = TI.current;
        TI.current = RI.state, QI !== RI.state && (null === (II = eI.current) || void 0 === II || II.cancel(), sI && !(0, lI.e)() && ("built" === RI.state ? eI.current = WI.current.animate(sT, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === RI.state && (eI.current = WI.current.animate(WT, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [RI.state]), (0, QI.useEffect)((() => () => {
        var II;
        null === (II = eI.current) || void 0 === II || II.cancel()
      }), []), (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: RI.chunkX + RT,
          y: RI.chunkZ + RT,
          width: .84,
          height: .84
        }), (0, xI.jsx)("rect", {
          ref: WI,
          className: JI()("GreenvilleNavPlotRoof", {
            Loading: "loading" === RI.state,
            Built: "built" === RI.state,
            Mine: RI.mine
          }),
          x: RI.chunkX + RT,
          y: RI.chunkZ + RT,
          width: .84,
          height: .84
        })]
      })
    }));

    function ET(II) {
      let {
        controller: RI,
        nav: sI
      } = II;
      const WI = (0, EI.i)(wQ, RI.getView()),
        {
          t: TI
        } = (0, LI.H)(),
        eI = (0, QI.useRef)(null);
      return (0, xI.jsx)(dR, {
        open: WI.open,
        onDismiss: RI.dismiss,
        title: TI("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, xI.jsxs)("div", {
          ref: eI,
          className: "GreenvilleMapFrame",
          children: [(0, xI.jsx)(JT, {
            controller: sI,
            full: !0
          }), (0, xI.jsx)(kT, {
            frame: eI,
            nav: sI
          })]
        })
      })
    }

    function kT(II) {
      let {
        frame: RI,
        nav: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)(), TI = (0, xQ.b)(RI, !0, "", 1);
      return (0, QI.useEffect)((() => {
        sI.setFullMapZoom(TI.view)
      }), [sI, TI.view]), (0, xI.jsx)(bQ.b, {
        zoom: TI,
        zoomInLabel: WI("greenvilleGame:mapZoomIn"),
        zoomOutLabel: WI("greenvilleGame:mapZoomOut")
      })
    }
    var bT = sI(1867);

    function xT(II) {
      let {
        controller: RI,
        onOpen: sI
      } = II;
      const [WI, TI] = (0, QI.useState)((() => RI.isMapShown()));
      (0, EI.g)(NQ, (() => {
        TI(RI.isMapShown())
      }));
      const eI = (0, wI.e)(),
        {
          isTouchScreen: gI
        } = (0, nI.n)(["isTouchScreen"]),
        {
          t: MI
        } = (0, LI.H)(),
        [OI, lI] = (0, QI.useState)(null);
      return function(II) {
        (0, QI.useLayoutEffect)((() => {
          if (!II) return;
          const RI = II.closest(".GreenvilleHudColumnStack"),
            sI = new ResizeObserver((() => {
              II.offsetWidth > 0 && RI.style.setProperty("--greenville-map-width", `${II.offsetWidth}px`)
            }));
          return sI.observe(II), () => {
            sI.disconnect()
          }
        }), [II])
      }(OI), (0, xI.jsx)("div", {
        className: JI()("GreenvilleNavRoom", {
          Hidden: eI || !WI
        }),
        children: (0, xI.jsxs)("button", {
          ref: lI,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": MI("greenvilleGame:map"),
          ...(0, bT.c)(sI, "pointerup"),
          onMouseDown: II => {
            II.preventDefault()
          },
          children: [(0, xI.jsx)(JT, {
            controller: RI
          }), (0, xI.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [gI && (0, xI.jsx)(bR.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !gI && (0, xI.jsx)(ZI.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ST = sI.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      HT = sI.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      pT = {
        area: LQ,
        imageUrl: ST,
        city: !0
      },
      vT = {
        area: FQ,
        imageUrl: HT,
        city: !1
      };

    function KT(II) {
      return II >= 75 ? "face-smile" : II >= 50 ? "face-diagonal-mouth" : II >= 25 ? "face-worried" : "face-dizzy"
    }

    function rT(II) {
      const RI = Math.round(II);
      return `${RI>0?"+":""}${RI}%`
    }

    function dT(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(AW, null);
      const sI = RI.getMood();
      return sI ? (0, xI.jsx)(qI.d, {
        placement: "statBars",
        children: (0, xI.jsx)(jT, {
          mood: sI
        })
      }) : null
    }

    function jT(II) {
      let {
        mood: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)(), WI = function(II) {
        const [, RI] = (0, QI.useState)(0);
        return (0, QI.useEffect)((() => {
          const sI = II - performance.now();
          if (sI <= 0) return;
          const WI = window.setTimeout((() => {
            RI((II => II + 1))
          }), sI);
          return () => {
            window.clearTimeout(WI)
          }
        }), [II]), II > performance.now()
      }(RI.restedEndsAt), {
        energy: TI,
        breakEvenEnergy: eI,
        luckPercent: gI
      } = RI, MI = null !== gI && void 0 !== gI ? gI : RI.earningsPercent;
      return (0, xI.jsxs)("div", {
        className: JI()("GreenvilleMoodChip", {
          Exhausted: TI < 25,
          Rested: WI,
          Tired: !WI && TI < eI && TI >= 25,
          Drained: !WI && TI < 25
        }),
        role: "img",
        "aria-label": sI("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(TI)
        }),
        children: [(0, xI.jsx)(bR.b, {
          name: KT(TI),
          className: "GreenvilleMoodChipFace"
        }), WI && (0, xI.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: sI("greenvilleGame:moodRestedGlyph")
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${eI}%`
          },
          children: [(0, xI.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, xI.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,TI))/100})`
              }
            })
          }), (0, xI.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === gI && (0, xI.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, xI.jsx)(XI.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, xI.jsxs)("span", {
          className: JI()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(MI) > 0,
            Negative: Math.round(MI) < 0
          }),
          children: [null !== gI && (0, xI.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: sI("greenvilleGame:luck")
          }), rT(MI)]
        }), RI.adBoosted && (0, xI.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, xI.jsx)(bR.b, {
            name: "bolt"
          })
        })]
      })
    }

    function nT(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(lW, null);
      const sI = RI.getPlace();
      return "hudHome" !== (null === sI || void 0 === sI ? void 0 : sI.kind) || null === sI.runStartedAt ? null : (0, xI.jsx)(ZT, {
        startedAt: sI.runStartedAt
      })
    }

    function ZT(II) {
      let {
        startedAt: RI
      } = II;
      const sI = Math.max(0, Math.floor(-(0, oW.g)(RI)));
      return (0, xI.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, xI.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(sI / 60), ":", String(sI % 60).padStart(2, "0")]
        })
      })
    }
    const LT = "greenvilleSmugglerView",
      CT = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class FT extends XR {
      constructor(II, RI, sI, WI) {
        super(CT, II, RI), this.onBought = WI, this.purchases = void 0, this.day = 0, this.select = II => {
          this.set({
            ...this.getView(),
            selected: II
          })
        }, this.buy = II => {
          const RI = this.getView();
          RI.open && this.purchases.SA() && !RI.soldOutSlots.includes(II) && this.purchases.push([this.day, II])
        }, this.purchases = new JR(((II, RI) => {
          let [WI, QI] = II;
          sI(WI, QI, RI)
        }), (() => {}))
      }
      rA(II) {
        if ("close" === II[0]) return void this.close();
        const [, RI, sI, WI, QI, TI] = II;
        null !== TI && this.purchases.takeAnswer(TI[0]);
        const eI = this.getView();
        if (null !== TI && !eI.open) return;
        this.day = RI;
        const [, gI, MI] = null !== TI && void 0 !== TI ? TI : [null, null, null], OI = sI.findIndex(((II, RI) => !QI.includes(RI))), lI = {
          open: !0,
          deals: sI,
          soldOutSlots: QI,
          selected: eI.open ? eI.selected : Math.max(0, OI),
          rotatesAtMs: Date.now() + WI,
          statusKey: null === gI ? MI : "greenvilleGame:smugglerBought",
          boughtSlot: gI
        };
        null === TI ? this.show(lI) : this.set(lI), null !== gI && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var iT = sI(41874);
    const mT = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function VT(II) {
      let {
        deal: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)(), [WI, QI] = RI;
      return (0, xI.jsxs)(xI.Fragment, {
        children: [(0, xI.jsx)(KR, {
          item: WI
        }), QI > 1 && ` ${sI("greenvilleGame:smugglerAmount",{amount:QI})}`]
      })
    }

    function DT(II, RI) {
      return II.boughtSlot === RI ? "bought" : II.soldOutSlots.includes(RI) ? "soldOut" : "forSale"
    }

    function BT(II) {
      let {
        state: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return (0, xI.jsxs)(xI.Fragment, {
        children: ["bought" === RI && (0, xI.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: sI("greenvilleGame:smugglerJustBought")
        }), "soldOut" === RI && (0, xI.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: sI("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const tT = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function fT(II) {
      let {
        view: RI,
        gold: sI,
        controller: WI
      } = II;
      const {
        t: QI
      } = (0, LI.H)(), TI = RI.selected, eI = RI.deals[TI], [gI, , MI] = eI, OI = DT(RI, TI), lI = MI > sI;
      return (0, xI.jsxs)(LR, {
        icon: (0, xI.jsx)(rR, {
          item: gI
        }),
        name: (0, xI.jsx)(VT, {
          deal: eI
        }),
        badges: (0, xI.jsx)(BT, {
          state: OI
        }),
        children: [(0, xI.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, xI.jsxs)("div", {
            children: [(0, xI.jsx)("dt", {
              children: QI("greenvilleGame:smugglerPrice")
            }), (0, xI.jsx)("dd", {
              children: (0, xI.jsx)(Rs, {
                amount: MI,
                GO: "forSale" === OI ? sI : void 0
              })
            })]
          })
        }), (0, xI.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === OI && lI && (0, xI.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: QI("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, xI.jsx)(xR.s, {
            disabled: "forSale" !== OI || lI,
            onClick: () => {
              WI.buy(TI)
            },
            children: QI(tT[OI])
          })]
        })]
      })
    }

    function YT(II) {
      var RI;
      let {
        controller: sI
      } = II;
      const WI = (0, EI.i)(LT, sI.getView()),
        QI = TR(),
        {
          t: TI
        } = (0, LI.H)(),
        eI = (0, iT.b)(mT, WI.rotatesAtMs, WI.open);
      return 0 === WI.deals.length ? null : (0, xI.jsxs)(dR, {
        open: WI.open,
        onDismiss: sI.dismiss,
        title: TI("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, xI.jsx)(Ws, {
          children: (0, xI.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: eI
          })
        }),
        status: {
          speaker: TI("greenvilleGame:smugglerName"),
          line: TI(null !== (RI = WI.statusKey) && void 0 !== RI ? RI : "greenvilleGame:smugglerIntro")
        },
        children: [(0, xI.jsx)(nR, {
          roomy: !0,
          children: WI.deals.map(((II, RI) => {
            const [TI, , eI] = II, gI = DT(WI, RI);
            return (0, xI.jsxs)(ZR, {
              icon: (0, xI.jsx)(rR, {
                item: TI
              }),
              name: (0, xI.jsx)(VT, {
                deal: II
              }),
              selected: RI === WI.selected,
              locked: "soldOut" === gI,
              className: JI()("GreenvilleSmugglerPocket", {
                Bought: "bought" === gI
              }),
              onSelect: () => {
                sI.select(RI)
              },
              children: [(0, xI.jsx)(BT, {
                state: gI
              }), (0, xI.jsx)(Rs, {
                amount: eI,
                GO: "forSale" === gI ? QI : void 0,
                inTile: !0
              })]
            }, RI)
          }))
        }), (0, xI.jsx)(fT, {
          view: WI,
          gold: QI,
          controller: sI
        })]
      })
    }
    const UT = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      GT = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function uT(II) {
      return II ? `${II.number}|${II.street.name}` : ""
    }

    function NT(II) {
      let {
        address: RI,
        large: sI,
        rootRef: WI
      } = II;
      const TI = function(II) {
          switch (II.kind) {
            case "junction":
              return [{
                street: II.along,
                number: null
              }, {
                street: II.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: II.street,
                number: II.number
              }, null];
            case "street":
              return [{
                street: II.street,
                number: II.block
              }, null]
          }
        }(RI),
        eI = sI && "plot" === RI.kind ? RI.neighbourhood : null,
        gI = (0, QI.useRef)(null),
        MI = (0, QI.useRef)(null),
        OI = (0, QI.useRef)(TI),
        AI = (0, QI.useRef)({
          large: sI,
          top: 0,
          height: 0
        }),
        cI = (0, QI.useRef)([]),
        zI = (0, QI.useRef)(null);
      (0, QI.useLayoutEffect)((() => {
        const II = OI.current;
        if (OI.current = TI, (0, lI.e)()) return;
        const RI = [];
        if (uT(II[0]) !== uT(TI[0]) && RI.push(gI.current.animate(UT, {
            duration: 180,
            easing: "ease-out"
          })), TI[1] && !II[1] && RI.push(MI.current.animate(GT, {
            duration: 220,
            easing: "ease-out"
          })), RI.length > 0) {
          for (const II of cI.current) II.cancel();
          cI.current = RI
        }
      }), [uT(TI[0]), uT(TI[1])]), (0, QI.useLayoutEffect)((() => {
        var II;
        const RI = WI.current,
          QI = AI.current;
        AI.current = {
          large: sI,
          top: RI.offsetTop,
          height: RI.offsetHeight
        }, QI.large === sI || 0 === QI.height || 0 === RI.offsetHeight || (0, lI.e)() || (null === (II = zI.current) || void 0 === II || II.cancel(), zI.current = RI.animate([{
          transform: `translateY(${QI.top-RI.offsetTop}px) scale(${QI.height/RI.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [sI, eI, uT(TI[0]), uT(TI[1])]), (0, QI.useEffect)((() => {
        const II = WI.current,
          RI = new ResizeObserver((() => {
            AI.current = {
              ...AI.current,
              top: II.offsetTop,
              height: II.offsetHeight
            }
          }));
        return RI.observe(II.parentElement), () => {
          var II;
          RI.disconnect();
          for (const RI of cI.current) RI.cancel();
          null === (II = zI.current) || void 0 === II || II.cancel()
        }
      }), [WI]);
      const [qI, XI] = TI;
      return (0, xI.jsxs)("div", {
        ref: WI,
        className: JI()("GreenvilleNavSign", {
          Large: sI
        }),
        children: [(0, xI.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== eI && (0, xI.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: eI
          }), (0, xI.jsx)(aT, {
            blade: qI,
            textRef: gI
          })]
        }), XI && (0, xI.jsx)("div", {
          ref: MI,
          className: "GreenvilleNavBlade",
          children: (0, xI.jsx)(aT, {
            blade: XI
          })
        })]
      })
    }

    function aT(II) {
      let {
        blade: RI,
        textRef: sI
      } = II;
      return (0, xI.jsxs)("span", {
        ref: sI,
        className: "GreenvilleNavBladeText",
        children: [null !== RI.number && (0, xI.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: RI.number
        }), (0, xI.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [RI.street.shortName, " ", (0, xI.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: RI.street.suffix
          })]
        })]
      })
    }
    const oT = "4rem",
      PT = `translateY(${oT}) scale(1.4)`,
      yT = [{
        transform: PT,
        opacity: 0
      }, {
        transform: PT,
        opacity: 1,
        offset: .12
      }, {
        transform: PT,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      hT = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Ie(II) {
      var RI;
      let {
        controller: sI,
        nav: WI
      } = II;
      (0, EI.i)(lW, null), (0, EI.i)(NQ, null);
      const {
        t: TI
      } = (0, LI.H)(), eI = (0, wI.e)(), gI = (0, QI.useRef)(null), MI = (0, QI.useRef)(null), OI = (0, QI.useRef)(null), AI = (0, QI.useRef)(null), cI = (0, QI.useRef)(null), zI = (0, QI.useRef)(null), JI = (0, Is.g)("hiddenPlayerNames"), qI = sI.getPlace(), XI = WI.getAddress(), kI = WI.isInSewers(), bI = qI && function(II, RI, sI, WI, QI) {
        if (WI) return {
          key: "sewers",
          name: II("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (RI.kind) {
          case "hudTown":
            return "city" !== RI.place ? {
              key: RI.place,
              name: II(`greenvilleGame:${RI.place}`),
              eyebrow: null
            } : "tile" === sI.kind ? {
              key: `place|${vW[sI.district]}`,
              name: vW[sI.district],
              eyebrow: null
            } : "outside" === sI.kind ? {
              key: "city|outside",
              name: II("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const sI = nW(II, RI.place);
            return {
              key: `place|${sI}`,
              name: sI,
              eyebrow: null
            }
          }
          case "hudHome": {
            const sI = RI.isOwner ? II("greenvilleGame:placeYourHouse") : II("greenvilleGame:homePlayersHouse", {
                player: (0, qW.e)(RI.ownerName, QI)
              }),
              WI = `home|${RI.ownerName}|${RI.houseName}`;
            return null === RI.houseName ? {
              key: WI,
              name: sI,
              eyebrow: null
            } : {
              key: WI,
              name: RI.houseName,
              eyebrow: sI
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: II("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(TI, qI, XI, kI, JI), SI = bI ? bI.key : null;
      if ((0, QI.useLayoutEffect)((() => {
          var II, RI, sI, WI;
          if (null === SI) return null === (sI = AI.current) || void 0 === sI || sI.cancel(), void(null === (WI = cI.current) || void 0 === WI || WI.cancel());
          if (gI.current === SI) return;
          if (gI.current = SI, eI) return;
          const QI = (0, lI.e)();
          null === (II = AI.current) || void 0 === II || II.cancel(), AI.current = MI.current.animate(QI ? hT : yT, {
            duration: QI ? 400 : 2200
          }), null === (RI = cI.current) || void 0 === RI || RI.cancel(), !QI && OI.current && (cI.current = OI.current.animate(function(II) {
            const RI = `0 calc(${oT} + ${(1.4-1)*II}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: RI,
              offset: .12
            }, {
              translate: RI,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(MI.current.offsetHeight), {
            duration: 2200
          }))
        }), [SI]), (0, QI.useEffect)((() => () => {
          var II, RI;
          null === (II = AI.current) || void 0 === II || II.cancel(), null === (RI = cI.current) || void 0 === RI || RI.cancel()
        }), []), !qI) return null;
      let HI = "outside" === XI.kind || kI ? null : XI;
      return !bI || "plot" !== XI.kind && "tile" !== XI.kind ? bI && HI && (null === (RI = zI.current) || void 0 === RI ? void 0 : RI.key) === bI.key && (HI = zI.current.address) : zI.current = {
        key: bI.key,
        address: XI
      }, (0, xI.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [bI && (0, xI.jsx)(Re, {
          title: bI,
          tagRef: MI,
          job: kI || "hudJob" !== qI.kind ? null : qI,
          home: kI || "hudHome" !== qI.kind ? null : qI,
          sewers: kI
        }), HI && (0, xI.jsx)(NT, {
          address: HI,
          large: !bI,
          rootRef: OI
        })]
      })
    }

    function Re(II) {
      let {
        title: RI,
        tagRef: sI,
        job: WI,
        home: QI,
        sewers: TI
      } = II;
      return (0, xI.jsxs)("div", {
        ref: sI,
        className: JI()("GreenvillePlaceTag", {
          Sewers: TI
        }),
        role: "status",
        children: [null !== RI.eyebrow && (0, xI.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: RI.eyebrow
        }), (0, xI.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: RI.name
        }), WI && (0, xI.jsx)(se, {
          job: WI
        }), QI && (0, xI.jsx)(Qe, {
          home: QI
        })]
      })
    }

    function se(II) {
      let {
        job: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)(), {
        level: WI,
        expInto: QI,
        expNeeded: TI
      } = RI, eI = 0 === TI;
      return (0, xI.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, xI.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, xI.jsx)(XI.d, {
            itemName: dW[RI.job],
            amount: 0
          })
        }), (0, xI.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: sI("greenvilleGame:levelShort", {
            level: WI
          })
        }), (0, xI.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": eI ? 100 : Math.round(QI / TI * 100),
          children: (0, xI.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${eI?1:Math.min(1,QI/TI)})`
            }
          })
        }), !eI && (0, xI.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, IR.d)(QI), "/", (0, IR.d)(TI)]
        }), eI && (0, xI.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: sI("greenvilleGame:levelMax")
        }), null !== RI.status && (0, xI.jsx)(We, {
          status: RI.status
        })]
      })
    }

    function We(II) {
      let {
        status: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      switch (RI.kind) {
        case "hudTier":
          return (0, xI.jsxs)("span", {
            className: JI()("GreenvillePlaceChip", {
              Locked: RI.locked
            }),
            children: [RI.locked && (0, xI.jsx)(bR.b, {
              name: "lock"
            }), sI(`greenvilleGame:${RI.tierKey}`)]
          });
        case "hudBay":
          return (0, xI.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [sI("greenvilleGame:demolitionBayObject", {
              material: sI(`greenvilleGame:${RI.materialKey}`),
              object: sI(`greenvilleGame:${RI.objectKey}`)
            }), (0, xI.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, xI.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${RI.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, xI.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: sI("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, xI.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: sI("greenvilleGame:farmGoldenChance", {
              percent: RI.goldenPercent
            })
          })
      }
    }

    function Qe(II) {
      let {
        home: RI
      } = II;
      const {
        t: sI
      } = (0, LI.H)();
      return RI.pvp || RI.parkour || !RI.visitorsAllowed ? (0, xI.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [RI.pvp && (0, xI.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: sI("greenvilleGame:houseChipPvp")
        }), RI.parkour && (0, xI.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: sI("greenvilleGame:houseChipParkour")
        }), !RI.visitorsAllowed && (0, xI.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, xI.jsx)(bR.b, {
            name: "lock"
          }), sI("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const Te = "greenvilleTutorialView",
      ee = "target",
      ge = "home",
      Me = cR.b + 1e4,
      Oe = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function le(II) {
      return null === II ? "" : "jobs" === II.kind ? II.kind : `${II.owner}|${II.lineKey}|${II.action}`
    }
    class Ae {
      constructor(II, RI, sI, WI, QI) {
        this.markers = II, this.QA = RI, this.send = sI, this.celebrate = WI, this.nav = QI, this.view = Oe, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = II => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: II
          })
        }, this.skip = II => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: II
          })
        }, this.qz = II => {
          const RI = this.view.picker;
          null === RI || RI.movingIn || II === this.getLatestHouse() || (this.tries.push(II), this.set({
            ...this.view,
            picker: {
              ...RI,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const II = this.view.picker;
          null === II || II.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Me), this.set({
            ...this.view,
            picker: {
              ...II,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const II = this.view.picker;
          null !== II && this.set({
            ...this.view,
            picker: {
              ...II,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const II = this.view.picker;
          null !== II && void 0 !== II && II.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...II,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new JR(((II, RI) => {
          sI({
            tutorialAction: "try",
            tutorialHouse: II,
            greenvilleHouseTryRequestId: RI
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      rA(II) {
        switch (II[0]) {
          case "tutCard": {
            const [, RI, sI, WI, QI, TI, eI, gI, MI] = II;
            this.setCard({
              kind: "step",
              owner: RI,
              lineKey: sI,
              byDevice: WI,
              count: QI,
              goal: TI,
              action: eI,
              target: gI && {
                x: gI[0],
                y: gI[1],
                z: gI[2],
                labelKey: gI[3]
              },
              skippable: MI
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: II[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var RI;
            const [, sI, WI, QI] = II, TI = this.view.picker;
            null !== QI && this.tries.takeAnswer(QI), this.confirmedHouse = WI, this.set({
              ...this.view,
              picker: {
                houses: sI.map((II => {
                  let [RI, sI, WI] = II;
                  return {
                    schemName: RI,
                    icon: sI,
                    titleKey: WI
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (RI = null === TI || void 0 === TI ? void 0 : TI.movingIn) && void 0 !== RI && RI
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
            this.celebrate(II[1], II[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: II[1]
            })
        }
      }
      getTarget() {
        const II = this.view.card;
        return "step" === (null === II || void 0 === II ? void 0 : II.kind) ? II.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const II = this.nav.getHomeGate(),
          RI = this.getTarget();
        return null === II || RI && Math.hypot(RI.x - II[0], RI.z - II[1]) < 12 ? null : II
      }
      frame(II, RI) {
        if (this.markers.setRender(II), !this.markers.hasMarkers()) return;
        const sI = this.getTarget();
        sI && this.markers.update(ee, sI.x, sI.y + 1, sI.z, RI);
        const WI = RI && this.getShownHome();
        WI && this.markers.update(ge, WI[0], 2, WI[1], RI)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(II) {
        le(II) !== le(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: II
        });
        const RI = this.getTarget();
        this.nav.setGoal(RI && {
          x: RI.x,
          z: RI.z
        })
      }
      set(II) {
        this.view = II, this.QA(II)
      }
      press(II) {
        const RI = JSON.stringify(II);
        this.pressed.has(RI) || (this.pressed.set(RI, setTimeout((() => {
          this.pressed.delete(RI)
        }), 3e3)), this.send(II))
      }
      forgetPresses() {
        for (const II of this.pressed.values()) clearTimeout(II);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var II;
        return null !== (II = this.tries.getPending().at(-1)) && void 0 !== II ? II : this.confirmedHouse
      }
    }
    const ce = "GreenvilleHousePickerTitle";

    function ze() {}

    function Je(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(Te, null);
      const sI = RI.getView().picker;
      return (0, xI.jsx)(vR.c, {
        show: null !== sI,
        forcePointerUnlock: null !== sI,
        close: ze,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== sI && (0, xI.jsx)(qe, {
          picker: sI,
          controller: RI
        })
      })
    }

    function qe(II) {
      let {
        picker: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": ce,
        children: [(0, xI.jsx)("h2", {
          id: ce,
          className: "GreenvilleHousePickerTitle",
          children: WI("greenvilleGame:tutPickerTitle")
        }), (0, xI.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: RI.houses.map((II => {
            let {
              schemName: QI,
              icon: TI,
              titleKey: eI
            } = II;
            const gI = QI === RI.selected;
            return (0, xI.jsxs)("button", {
              type: "button",
              className: JI()("GreenvilleHousePickerHouse", {
                Selected: gI
              }),
              "aria-pressed": gI,
              disabled: RI.movingIn,
              "data-pad-default-focus": gI || void 0,
              onClick: () => {
                sI.qz(QI)
              },
              children: [(0, xI.jsx)("img", {
                src: `/textures/games/greenville/${TI}`,
                alt: "",
                draggable: !1
              }), (0, xI.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: WI(`greenvilleGame:${eI}`)
              })]
            }, QI)
          }))
        }), (0, xI.jsx)(xR.s, {
          className: "GreenvilleHousePickerMoveIn",
          loading: RI.movingIn,
          onClick: sI.moveIn,
          children: WI("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Xe = sI(41679);
    const we = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function Ee(II) {
      let {
        controller: RI,
        hud: sI
      } = II;
      (0, EI.i)(Te, null);
      const WI = RI.getView().card;
      return (0, xI.jsxs)(xI.Fragment, {
        children: ["step" === (null === WI || void 0 === WI ? void 0 : WI.kind) && (0, xI.jsx)(ke, {
          card: WI,
          controller: RI,
          hud: sI
        }), "jobs" === (null === WI || void 0 === WI ? void 0 : WI.kind) && (0, xI.jsx)(be, {
          card: WI,
          controller: RI
        })]
      })
    }

    function ke(II) {
      let {
        card: RI,
        controller: sI,
        hud: WI
      } = II;
      const {
        t: QI
      } = (0, LI.H)(), {
        isTouchScreen: TI
      } = (0, nI.n)(["isTouchScreen"]);
      (0, EI.i)(lW, null);
      const eI = WI.getPlace(),
        gI = "hudJob" === (null === eI || void 0 === eI ? void 0 : eI.kind) && "quarry" === eI.place,
        MI = QI(`greenvilleGame:${RI.lineKey}${RI.byDevice&&TI?"Touch":""}`, {
          count: (0, IR.d)(RI.count),
          goal: (0, IR.d)(RI.goal),
          target: RI.target && QI(RI.target.labelKey)
        }),
        OI = RI.goal > 0,
        lI = "go" === RI.action && (0, xI.jsxs)(xR.s, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: sI.go,
          children: [QI("greenvilleGame:tutGo"), !TI && !gI && (0, xI.jsx)(ZI.e, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, xI.jsxs)(Se, {
        heading: (0, xI.jsxs)(xI.Fragment, {
          children: [(0, xI.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: MI
          }), OI && (0, xI.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, IR.d)(Math.min(RI.count, RI.goal)), "/", (0, IR.d)(RI.goal)]
          })]
        }),
        compactAction: lI,
        children: [OI && (0, xI.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, xI.jsx)("span", {
            style: {
              width: `${Math.min(100,100*RI.count/RI.goal)}%`
            }
          })
        }), (lI || RI.skippable) && (0, xI.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [lI, RI.skippable && (0, xI.jsx)(xe, {
            owner: RI.owner,
            controller: sI
          })]
        })]
      })
    }

    function be(II) {
      let {
        card: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsxs)(Se, {
        heading: (0, xI.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: WI("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, xI.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: RI.places.map((II => (0, xI.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, xI.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, xI.jsx)(XI.d, {
                itemName: dW[we[II]],
                amount: 0
              })
            }), (0, xI.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: nW(WI, II)
            }), (0, xI.jsx)(xR.s, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                sI.goTo(II)
              },
              children: WI("greenvilleGame:tutGo")
            })]
          }, II)))
        }), (0, xI.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, xI.jsx)(xe, {
            owner: "guide",
            controller: sI
          })
        })]
      })
    }

    function xe(II) {
      let {
        owner: RI,
        controller: sI
      } = II;
      const {
        t: WI
      } = (0, LI.H)();
      return (0, xI.jsx)(xR.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          sI.skip(RI)
        },
        children: WI("guide" === RI ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function Se(II) {
      let {
        heading: RI,
        compactAction: sI,
        children: WI
      } = II;
      const TI = (0, Xe.g)(),
        [eI, gI] = (0, QI.useState)(!1),
        MI = TI && !eI;
      return (0, xI.jsxs)("div", {
        className: JI()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: MI
        }),
        children: [(0, xI.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [TI && (0, xI.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": eI,
            ...(0, bT.c)((() => {
              gI(!eI)
            }), "pointerup"),
            children: [RI, (0, xI.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: eI ? "\u25b4" : "\u25be"
            })]
          }), !TI && RI, MI && sI]
        }), !MI && WI]
      })
    }

    function He(II) {
      let {
        controller: RI
      } = II;
      (0, EI.i)(Te, null), (0, EI.i)(aQ, null);
      const {
        isTouchScreen: sI
      } = (0, nI.n)(["isTouchScreen"]), {
        t: WI
      } = (0, LI.H)(), QI = RI.getTarget(), TI = RI.getShownHome();
      return null === QI && null === TI ? null : (0, xI.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== QI && (0, xI.jsx)(zQ, {
          bind: RI.markers.bindMarker(ee),
          look: "house",
          label: WI(QI.labelKey),
          extra: sI && (0, xI.jsx)(bR.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, xI.jsx)(bR.b, {
            name: "flag"
          })
        }), null !== TI && (0, xI.jsx)(zQ, {
          bind: RI.markers.bindMarker(ge),
          look: "house",
          label: WI("greenvilleGame:tutMarkHome"),
          children: (0, xI.jsx)(bR.b, {
            name: "house"
          })
        })]
      })
    }
    const pe = function(II, RI, sI, WI) {
      let lI, {
        localPlayerId: zI
      } = WI;
      const JI = new VW((II => {
          TI.m.QA(mW, II)
        })),
        qI = new cI((II => {
          TI.m.QA(AI, II)
        }), JI.holdFor),
        XI = {
          onGain: () => {
            lI.playSound(zI, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (II, RI) => {
            lI.playSound(zI, "pickUp", .3, 1 + .5 * II / Math.max(1, RI - 1))
          }
        },
        wI = [],
        EI = {
          open: II => {
            for (const RI of wI) RI !== II && RI.onMenuClosed();
            (0, MI.B)()
          },
          close: MI.n,
          dismiss: MI.p
        },
        kI = new xs((II => {
          TI.m.QA(ks, II)
        }), EI, ((II, RI) => {
          lI.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: II,
            greenvilleOreSellRequestId: RI
          })
        })),
        bI = new kR((II => {
          TI.m.QA(wR, II)
        }), EI, ((II, RI) => {
          lI.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: II,
            greenvilleDemolitionPickRequestId: RI
          })
        })),
        xI = new tR((II => {
          TI.m.QA(DR, II)
        }), EI, ((II, RI) => {
          lI.sendMessageToServer("greenvilleGaragePick", {
            garageCar: II,
            greenvilleGaragePickRequestId: RI
          })
        })),
        SI = new aW((II => {
          TI.m.QA(GW, II)
        })),
        HI = new cW((II => {
          TI.m.QA(lW, II)
        }), (II => {
          TI.m.QA(AW, II)
        })),
        pI = new yQ(function(II) {
          return "profIsland" === II ? vT : pT
        }(sI), (II => {
          TI.m.QA(NQ, II)
        }), (II => {
          TI.m.QA(aQ, II)
        }), (II => {
          TI.m.QA(oQ, II)
        })),
        vI = new kQ((II => {
          TI.m.QA(wQ, II)
        }), EI, pI);
      let KI = null,
        rI = null,
        dI = null;
      const jI = new yR((II => {
          TI.m.QA(oR, II)
        }), (II => {
          TI.m.QA(PR, II)
        }), EI, (II => {
          lI.sendMessageToServer("greenvilleLumberAction", II)
        })),
        nI = new fs((II => {
          TI.m.QA(Ds, II)
        }), (II => {
          TI.m.QA(Bs, II)
        }), EI, (II => {
          lI.sendMessageToServer("greenvilleFarmAction", II)
        })),
        ZI = new FT((II => {
          TI.m.QA(LT, II)
        }), EI, ((II, RI, sI) => {
          lI.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: II,
            smugglerSlot: RI,
            greenvilleSmuggleRequestId: sI
          })
        }), (() => {
          (0, eI.b)(lI, zI)
        }));
      wI.push(kI, bI, xI, jI, nI, ZI, vI);
      let LI = null,
        CI = null,
        FI = null;
      return {
        onCreate: II => {
          lI = II, pI.start(II), KI = new XQ(SI), rI = new MQ(II, SI), dI = new Ae(new OI.b(qQ, "greenvilleGame:marketDistance"), (II => {
            TI.m.QA(Te, II)
          }), (RI => {
            II.sendMessageToServer("greenvilleTutorialAction", RI)
          }), JI.celebrate, pI), LI = (0, MI.N)((0, QI.createElement)(QI.Fragment, null, (0, QI.createElement)(oI, {
            controller: qI
          }), (0, QI.createElement)(fW, {
            controller: JI
          }), (0, QI.createElement)(AQ, {
            market: SI,
            markers: KI
          }), (0, QI.createElement)(He, {
            controller: dI
          }), (0, QI.createElement)(Je, {
            controller: dI
          }), (0, QI.createElement)(yW, {
            controller: SI
          }), (0, QI.createElement)(Ie, {
            controller: HI,
            nav: pI
          }), (0, QI.createElement)(dT, {
            controller: HI
          }), (0, QI.createElement)(ZW, {
            controller: HI
          }, (0, QI.createElement)(Ee, {
            controller: dI,
            hud: HI
          }), (0, QI.createElement)(OR, {
            sounds: XI
          }), (0, QI.createElement)(xT, {
            controller: pI,
            onOpen: vI.open
          }), (0, QI.createElement)(OW, {
            controller: nI
          }), (0, QI.createElement)(IQ, {
            controller: SI
          }), (0, QI.createElement)(Es, {
            controller: jI
          })), (0, QI.createElement)(nT, {
            controller: HI
          })), {
            content: (0, QI.createElement)(QI.Fragment, null, (0, QI.createElement)(vs, {
              controller: kI
            }), (0, QI.createElement)(VR, {
              controller: bI
            }), (0, QI.createElement)(UR, {
              controller: xI
            }), (0, QI.createElement)(ws, {
              controller: jI
            }), (0, QI.createElement)(gW, {
              controller: nI
            }), (0, QI.createElement)(YT, {
              controller: ZI
            }), (0, QI.createElement)(ET, {
              controller: vI,
              nav: pI
            })),
            onClose: () => {
              for (const II of wI) II.onMenuClosed()
            }
          }), CI = (0, MI.J)(vI.open), FI = (0, gI.u)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: vI.open
          })
        },
        onClose: () => {
          LI(), CI(), FI(), pI.dispose(), JI.dispose(), qI.dispose(), kI.dropPresses(), bI.dropPresses(), xI.dropPresses(), KI.waypoints.dispose(), rI.dispose(), jI.dropPresses(), nI.dropPresses(), dI.dispose(), ZI.dropPresses()
        },
        onAfterRender: (II, RI) => {
          const sI = lI.getPositionView(zI);
          KI.frame(RI, sI), rI.frame(), dI.frame(RI, sI), pI.frame(RI, sI, lI.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (II, RI) => {
          "greenvilleBackpack" === II ? qI.rA(RI) : "greenvilleOreBuyer" === II ? kI.rA(RI) : "greenvilleLumberMill" === II ? jI.rA(RI) : "greenvilleDemolition" === II ? bI.rA(RI) : "greenvilleGarage" === II ? xI.rA(RI) : "greenvilleFarmBoard" === II ? nI.rA(RI) : "greenvilleSmuggler" === II ? ZI.rA(RI) : "greenvilleMarket" === II ? SI.rA(RI) : "greenvilleHud" === II ? HI.rA(RI) : "greenvilleLevelUp" === II ? JI.rA(RI) : "greenvillePlots" === II ? pI.rA(RI) : "greenvilleMapMarkers" === II ? pI.receiveMarkers(RI) : "greenvilleTutorial" === II && dI.rA(RI)
        }
      }
    }
  },
  42807: (II, RI, sI) => {
    function WI(II) {
      return document.querySelector(`.HotBar [data-inven-idx="${II}"]`)
    }
    sI.d(RI, {
      c: () => WI
    })
  },
  42822: (II, RI, sI) => {
    sI.d(RI, {
      b: () => gI,
      f: () => eI
    });
    var WI = sI(11309);
    const QI = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      TI = [150, 150, 150],
      eI = -2147483648;
    class gI {
      constructor(II) {
        this.averages = II, this.byId = new Map
      }
      get(II) {
        var RI, sI, eI, gI, MI;
        const OI = this.byId.get(II);
        if (void 0 !== OI) return OI;
        const lI = null !== (RI = null === (sI = WI.l[II]) || void 0 === sI ? void 0 : sI.name) && void 0 !== RI ? RI : "",
          AI = lI.split("|")[0],
          cI = null !== (eI = this.averages[lI]) && void 0 !== eI ? eI : this.averages[AI],
          zI = null !== (gI = null !== (MI = null === cI || void 0 === cI ? void 0 : cI[0]) && void 0 !== MI ? MI : QI[AI]) && void 0 !== gI ? gI : 0 === (null === cI || void 0 === cI ? void 0 : cI.length) ? null : TI;
        return this.byId.set(II, zI), zI
      }
      getDrawnIds() {
        const II = new Uint8Array(65536);
        for (let RI = 1; RI < 65536; RI++) void 0 !== WI.l[RI] && null !== this.get(RI) && (II[RI] = 1);
        return II
      }
      drawPixel(II, RI, sI, WI, QI, TI) {
        const gI = function(II, RI, sI) {
            const WI = II - RI + (II - sI);
            return Math.max(.65, Math.min(1.2, .97 + .055 * WI))
          }(WI, QI === eI ? WI : QI, TI === eI ? WI : TI),
          MI = this.get(sI);
        II[RI] = MI[0] * gI, II[RI + 1] = MI[1] * gI, II[RI + 2] = MI[2] * gI, II[RI + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);