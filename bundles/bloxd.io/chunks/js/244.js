export const id = 244;
export const ids = [244];
export const modules = {
  36511: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => sF,
      g: () => uF,
      k: () => AF
    });
    var KF = IF(83);
    const sF = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(FF) {
        var cF;
        return null !== (cF = this.inFlight.get(FF)) && void 0 !== cF ? cF : 0
      }
      setInFlight(FF, cF) {
        this.getInFlight(FF) !== cF && (this.inFlight.set(FF, cF), this.notify())
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      getLanding(FF) {
        var cF, IF;
        return null !== (cF = null === (IF = this.landings.get(FF)) || void 0 === IF ? void 0 : IF.at(-1)) && void 0 !== cF ? cF : null
      }
      hasLanding(FF, cF) {
        var IF, KF;
        return null !== (IF = null === (KF = this.landings.get(FF)) || void 0 === KF ? void 0 : KF.includes(cF)) && void 0 !== IF && IF
      }
      addLanding(FF, cF) {
        var IF;
        const KF = null !== (IF = this.landings.get(FF)) && void 0 !== IF ? IF : [];
        return this.landings.set(FF, [...KF, cF]), this.notify(), () => {
          this.landings.set(FF, this.landings.get(FF).filter((FF => FF !== cF))), this.notify()
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    };

    function AF(FF, cF) {
      const [IF, AF] = (0, KF.useState)((() => sF.getInFlight(FF)));
      return (0, KF.useLayoutEffect)((() => {
        const cF = () => {
          AF(sF.getInFlight(FF))
        };
        return cF(), sF.subscribe(cF)
      }), [FF]), Math.max(0, cF - IF)
    }

    function uF(FF, cF) {
      let IF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, KF.useLayoutEffect)((() => {
        if (IF) return sF.addLanding(FF, cF.current)
      }), [FF, cF, IF])
    }
  },
  42597: (FF, cF, IF) => {
    IF.d(cF, {
      b: () => sF
    });
    var KF = IF(42599);
    async function sF() {
      const {
        averageColors: FF
      } = await IF.e(259).then((() => IF(36690)));
      return new KF.d(FF)
    }
  },
  42569: (FF, cF, IF) => {
    IF.d(cF, {
      c: () => bF
    });
    var KF = IF(39727),
      sF = IF(1393),
      AF = IF(1442),
      uF = IF(41517),
      iF = IF(41560);
    class bF {
      constructor(FF, cF) {
        var IF;
        this.classes = FF, this.distanceKey = cF, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.lY = !1, this.GV = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.GV), null === (IF = window.visualViewport) || void 0 === IF || IF.addEventListener("resize", this.GV)
      }
      bindMarker(FF) {
        const cF = this.refs.get(FF);
        if (cF) return cF;
        const IF = cF => {
          var KF;
          null === (KF = this.markers.get(FF)) || void 0 === KF || KF.stopObserving(), this.markers.delete(FF), cF && !this.lY ? (this.markers.set(FF, this.mount(cF)), this.refs.set(FF, IF)) : this.refs.delete(FF)
        };
        return this.refs.set(FF, IF), IF
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(FF) {
        this.render = FF
      }
      update(FF, cF, IF, KF, sF) {
        const AF = this.markers.get(FF);
        AF && (AF.target ??= [0, 0, 0], AF.target[0] = cF, AF.target[1] = IF, AF.target[2] = KF, this.place(AF), this.vc(AF, sF && Math.hypot(cF - sF[0], IF - sF[1], KF - sF[2])))
      }
      toggleClass(FF, cF, IF) {
        var KF;
        null === (KF = this.markers.get(FF)) || void 0 === KF || KF.root.classList.toggle(cF, IF)
      }
      dispose() {
        var FF;
        this.lY = !0, window.removeEventListener("resize", this.GV), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.GV);
        for (const cF of this.markers.values()) cF.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(FF) {
        const {
          render: cF,
          viewport: IF
        } = this;
        if (!cF || !FF.target) return;
        const KF = (50 - cF.screenBandPct.y) / 100 * IF.height,
          sF = {
            x: FF.halfSize.width + 8,
            top: FF.halfSize.height + 8,
            bottom: FF.halfSize.height + FF.labelsBelow + KF
          },
          AF = cF.projectWorldPosToViewport(FF.target),
          bF = null !== AF && void 0 !== AF ? AF : cF.projectWorldPosToScreenPos(FF.target),
          oF = (0, iF.d)({
            x: bF.x,
            y: bF.y,
            text: AF
          }, sF, IF);
        (0, uF.d)(FF.root, Math.round(100 * oF.x) / 100, Math.round(100 * oF.y) / 100)
      }
      vc(FF, cF) {
        if (null === cF) return void(null !== FF.metres && (FF.metres = null, FF.distance.textContent = ""));
        const IF = Date.now();
        (null === FF.metres || (0, KF.c)(cF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(cF), FF.metresShownAt = IF, FF.distance.textContent = (0, sF.x)(AF.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(FF.metres)
        }))
      }
      mount(FF) {
        const cF = {
            root: FF,
            distance: FF.querySelector(`.${this.classes.distance}`),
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
          IF = FF.querySelector(`.${this.classes.labels}`),
          KF = new ResizeObserver((() => {
            cF.halfSize = {
              width: Math.max(FF.offsetWidth, IF.offsetWidth) / 2,
              height: FF.offsetHeight / 2
            }, cF.labelsBelow = IF.offsetTop + IF.offsetHeight - FF.offsetHeight, this.place(cF)
          }));
        return KF.observe(FF, {
          box: "border-box"
        }), KF.observe(IF, {
          box: "border-box"
        }), cF.stopObserving = () => {
          KF.disconnect()
        }, cF
      }
    }
  },
  42575: (FF, cF, IF) => {
    IF.r(cF), IF.d(cF, {
      default: () => Eu
    });
    const KF = ["market", "demolition", "mining", "woodcutting", "farming"];
    var sF = IF(83),
      AF = IF(34),
      uF = IF(41689),
      iF = IF(3798),
      bF = IF(3793),
      oF = IF(42569),
      rF = IF(4913);
    const GF = "greenvilleBackpackView";
    class kF {
      constructor(FF, cF) {
        this.YG = FF, this.onCentredBurst = cF, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      OG(FF) {
        if ("hide" === FF[0]) this.view = null;
        else if ("show" === FF[0]) {
          var cF, IF;
          const [, KF, sF, AF, uF] = FF;
          this.view = {
            bag: KF,
            capacity: sF,
            shardsPerItem: AF,
            pile: uF.flatMap((FF => {
              let [cF, IF] = FF;
              return Array(IF).fill(cF)
            })),
            total: uF.reduce(((FF, cF) => {
              let [, IF] = cF;
              return FF + IF
            }), 0),
            contents: uF,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (cF = null === (IF = this.view) || void 0 === IF ? void 0 : IF.unload) && void 0 !== cF ? cF : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${FF[0]} with no backpack shown`);
          if ("unload" === FF[0]) {
            const cF = this.view.total >= this.view.capacity && !(0, rF.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: FF[1],
                bursting: cF
              }
            }, cF && this.startBurst()
          } else {
            var KF, sF;
            const cF = FF[1],
              IF = this.view.contents.find((FF => {
                let [IF] = FF;
                return IF === cF
              })),
              AF = this.view.contents.filter((FF => {
                let [IF] = FF;
                return IF !== cF
              })),
              uF = null !== (KF = null === IF || void 0 === IF ? void 0 : IF[1]) && void 0 !== KF ? KF : 0,
              iF = null !== (sF = null === IF || void 0 === IF ? void 0 : IF[2]) && void 0 !== sF ? sF : 0;
            "shard" === FF[0] ? this.view = {
              ...this.view,
              contents: [...AF, [cF, uF, iF + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...AF, [cF, uF + 1, 0]],
              pile: [...this.view.pile, cF],
              arrival: {
                item: cF,
                token: ++this.arrivalToken,
                fromShards: iF > 0
              }
            }
          }
        }
        this.YG(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var FF;
          this.burstTimer = null;
          const cF = null === (FF = this.view) || void 0 === FF ? void 0 : FF.unload;
          cF && (this.view = {
            ...this.view,
            unload: {
              ...cF,
              bursting: !1
            }
          }, this.YG(this.view))
        }), 900)
      }
    }
    var QF = IF(1294),
      YF = IF.n(QF),
      zF = IF(39651),
      BF = IF(2441),
      JF = IF(4061),
      SF = IF(1710);
    const VF = IF.p + "static/media/basketBack.894735b1b96ae0c08f802076fbc78da3.svg";
    const tF = IF.p + "static/media/basketFront.2576af8c356cd306a74d58a5622f450e.svg";
    var RF = IF(1490);
    const pF = {
        rucksack: {
          className: "Rucksack",
          back: "data:image/png;base64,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",
          front: null
        },
        basket: {
          className: "Basket",
          back: VF,
          front: tF
        }
      },
      fF = [
        [12, 21, -8],
        [37, 21, 5],
        [62, 21, -4],
        [24, 8, 9],
        [50, 8, -6]
      ],
      MF = (0, sF.forwardRef)((function(FF, cF) {
        let {
          bag: IF,
          contents: KF,
          pile: sF,
          capacity: AF,
          full: uF,
          children: iF
        } = FF;
        const bF = pF[IF];
        return (0, RF.jsxs)("div", {
          ref: cF,
          className: YF()("GreenvilleBackpackBag", bF.className, {
            Full: uF
          }),
          children: [iF, (0, RF.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: bF.back,
            alt: "",
            draggable: !1
          }), "rucksack" === IF && (0, RF.jsx)(DF, {
            contents: KF,
            capacity: AF
          }), "basket" === IF && (0, RF.jsx)(LF, {
            pile: sF
          }), null !== bF.front && (0, RF.jsx)("img", {
            className: "GreenvilleBackpackArt",
            src: bF.front,
            alt: "",
            draggable: !1
          })]
        })
      }));

    function eF() {
      for (const {
          back: FF,
          front: cF
        }
        of Object.values(pF))
        for (const IF of null === cF ? [FF] : [FF, cF]) {
          const FF = new Image;
          FF.src = IF, FF.decode().catch((FF => {
            console.error("[greenville] bag art failed to load", IF, FF)
          }))
        }
    }

    function DF(FF) {
      let {
        contents: cF,
        capacity: IF
      } = FF;
      const KF = [...cF].sort(((FF, cF) => {
        let [IF] = FF, [KF] = cF;
        return IF.localeCompare(KF)
      }));
      let sF = 0;
      return (0, RF.jsx)("div", {
        className: "GreenvilleBackpackWindow",
        children: KF.map((FF => {
          let [cF, KF] = FF;
          const AF = Math.min(1 - sF, KF / IF),
            uF = (0, RF.jsx)(CF, {
              item: cF,
              below: sF,
              share: AF
            }, cF);
          return sF += AF, uF
        }))
      })
    }

    function LF(FF) {
      let {
        pile: cF
      } = FF;
      return (0, RF.jsx)(RF.Fragment, {
        children: cF.map(((FF, cF) => {
          const [IF, KF, sF] = fF[cF];
          return (0, RF.jsx)("div", {
            className: "GreenvilleBasketGood",
            style: {
              left: `${IF}%`,
              top: `${KF}%`,
              rotate: `${sF}deg`
            },
            children: (0, RF.jsx)(BF.c, {
              itemName: FF,
              amount: 0
            })
          }, cF)
        }))
      })
    }
    const CF = (0, sF.memo)((function(FF) {
      let {
        item: cF,
        below: IF,
        share: KF
      } = FF;
      return (0, RF.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${IF})`,
          height: `calc(var(--rise) * ${KF} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((FF, IF) => (0, RF.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, RF.jsx)(BF.c, {
            itemName: cF,
            amount: 0
          })
        }, IF)))
      })
    }));
    var xF = IF(103),
      aF = IF(26),
      qF = IF(2257),
      PF = IF(1393);
    const TF = [{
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

    function dF(FF, cF) {
      const IF = FF.getBoundingClientRect(),
        KF = cF.left + cF.width / 2 - (IF.left + IF.width / 2);
      return FF.animate([{
        transform: `translate(${KF}px, ${cF.bottom-IF.bottom}px) scale(${cF.width/IF.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function XF(FF) {
      let {
        view: cF,
        bursting: IF,
        leaving: KF,
        bagRef: AF,
        cornerBag: uF,
        leftFrom: iF
      } = FF;
      const {
        t: bF
      } = (0, PF.F)(), {
        isTouchScreen: oF
      } = (0, aF.n)(["isTouchScreen"]), GF = (0, sF.useRef)(null), kF = (0, sF.useRef)(IF).current;
      return (0, sF.useLayoutEffect)((() => {
        const FF = GF.current,
          cF = kF || (0, rF.b)() ? null : dF(FF, uF.current.getBoundingClientRect());
        return () => {
          iF.current = FF.getBoundingClientRect(), null === cF || void 0 === cF || cF.cancel()
        }
      }), [kF, uF, iF]), (0, sF.useLayoutEffect)((() => {
        if (!IF || (0, rF.b)()) return;
        const FF = AF.current.animate(TF, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          FF.cancel()
        }
      }), [IF, AF]), (0, xF.createPortal)((0, RF.jsxs)("div", {
        className: YF()("GreenvilleBackpackSpotlight", {
          Basket: "basket" === cF.bag,
          Bursting: IF,
          Leaving: KF
        }),
        role: "status",
        children: [(0, RF.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: bF("basket" === cF.bag ? "greenvilleGame:basketFull" : "greenvilleGame:backpackFull")
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, RF.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, RF.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, RF.jsx)("div", {
            ref: GF,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, RF.jsx)(MF, {
              ref: AF,
              bag: cF.bag,
              contents: cF.contents,
              pile: cF.pile,
              capacity: cF.capacity,
              full: !IF
            })
          })]
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: ["basket" === cF.bag && bF("greenvilleGame:basketReturnClerk"), "rucksack" === cF.bag && oF && bF("greenvilleGame:backpackReturnSurfaceTouch"), "rucksack" === cF.bag && !oF && (0, RF.jsxs)(RF.Fragment, {
            children: [(0, RF.jsx)(qF.d, {
              noaAction: "SpecialAction2"
            }), bF("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var yF = IF(2300),
      lF = IF(42582);
    const HF = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let OF = 1;

    function UF(FF) {
      let {
        x: cF,
        y: IF
      } = FF;
      return {
        x: Math.min(Math.max(cF, 32), window.innerWidth - 32),
        y: Math.min(Math.max(IF, 32), window.innerHeight - 32)
      }
    }

    function hF(FF) {
      let {
        unload: cF,
        from: IF
      } = FF;
      const KF = (0, JF.d)(),
        [AF, uF] = (0, sF.useState)([]),
        [iF, bF] = (0, sF.useState)([]),
        oF = (0, sF.useRef)(null),
        GF = (0, sF.useRef)(null === cF || void 0 === cF ? void 0 : cF.token);
      (0, sF.useLayoutEffect)((() => {
        if (null !== cF && cF.token !== GF.current && (GF.current = cF.token, !KF && !(0, rF.b)())) {
          const FF = function(FF, cF) {
            const IF = Math.max(1, Math.min(4, Math.floor(14 / FF.items.length))),
              KF = [];
            for (const [AF, uF] of FF.items) {
              const FF = Math.min(uF, IF);
              for (let cF = 0; cF < FF; cF++) KF.push({
                item: AF,
                gain: cF === FF - 1 ? uF : null
              })
            }
            const sF = {
              x: cF.left + cF.width / 2,
              y: cF.top + .55 * cF.height
            };
            return KF.map(((FF, IF) => {
              let {
                item: AF,
                gain: uF
              } = FF;
              const iF = (240 * (IF + .5) / KF.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                bF = cF.height * (.6 + .35 * Math.random());
              return {
                id: OF++,
                item: AF,
                order: IF,
                from: sF,
                burstTo: UF({
                  x: sF.x + Math.cos(iF) * bF,
                  y: sF.y + Math.sin(iF) * bF
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: uF
              }
            }))
          }(cF, IF.current.getBoundingClientRect());
          uF((cF => [...cF, ...FF]))
        }
      }), [cF]), (0, sF.useEffect)((() => () => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.cancel()
      }), []);
      const kF = (0, sF.useCallback)(((FF, cF) => {
          var IF;
          null !== cF && void 0 !== cF && cF.slot && (null === (IF = oF.current) || void 0 === IF || IF.cancel(), oF.current = cF.element.animate(HF, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== cF && null !== FF.gain) {
            const IF = cF.element.getBoundingClientRect(),
              KF = {
                id: FF.id,
                item: FF.item,
                count: FF.gain,
                at: {
                  x: IF.left + IF.width / 2,
                  y: IF.top
                }
              };
            bF((FF => [...FF, KF]))
          }
          uF((cF => cF.filter((cF => cF.id !== FF.id))))
        }), []),
        QF = (0, sF.useCallback)((FF => {
          bF((cF => cF.filter((cF => cF.id !== FF))))
        }), []);
      return (0, xF.createPortal)((0, RF.jsxs)(RF.Fragment, {
        children: [AF.map((FF => (0, RF.jsx)(nF, {
          flight: FF,
          onLanded: kF
        }, FF.id))), iF.map((FF => (0, RF.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: FF.at.x,
            top: FF.at.y
          },
          onAnimationEnd: () => {
            QF(FF.id)
          },
          children: ["+", FF.count, (0, RF.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, RF.jsx)(BF.c, {
              itemName: FF.item,
              amount: 0
            })
          })]
        }, FF.id)))]
      }), document.body)
    }

    function mF(FF, cF, IF) {
      let {
        x: KF,
        y: sF
      } = FF;
      return `translate(${KF}px, ${sF}px) scale(${cF}) rotate(${IF}deg)`
    }

    function nF(FF) {
      let {
        flight: cF,
        onLanded: IF
      } = FF;
      const KF = (0, sF.useRef)(null);
      return (0, sF.useEffect)((() => {
        const {
          from: FF,
          burstTo: sF,
          spinDeg: AF,
          order: uF
        } = cF, iF = KF.current, bF = iF.animate([{
          transform: mF(FF, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: mF(sF, 1.3, AF),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * uF,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let oF = null;
        return bF.onfinish = () => {
          const FF = function(FF) {
            const cF = yF.gameBridge.latest("hotbar").items.findIndex((cF => (null === cF || void 0 === cF ? void 0 : cF.name) === FF)),
              IF = -1 === cF ? null : (0, lF.e)(cF);
            if (null !== IF) return {
              element: IF,
              slot: !0
            };
            const KF = document.querySelector(".HotBar");
            return null === KF ? null : {
              element: KF,
              slot: !1
            }
          }(cF.item);
          if (null === FF) return void IF(cF, null);
          const KF = FF.element.getBoundingClientRect();
          oF = iF.animate([{
            transform: mF(sF, 1.3, AF),
            easing: "ease-out"
          }, {
            transform: mF({
              x: sF.x,
              y: sF.y - 24
            }, 1.4, 1.1 * AF),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: mF({
              x: KF.left + KF.width / 2,
              y: KF.top + KF.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * uF,
            fill: "both"
          }), oF.onfinish = () => {
            IF(cF, FF)
          }
        }, () => {
          bF.onfinish = null, bF.cancel(), null !== oF && (oF.onfinish = null, oF.cancel())
        }
      }), [cF, IF]), (0, RF.jsx)("div", {
        ref: KF,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, RF.jsx)(BF.c, {
          itemName: cF.item,
          amount: 0
        })
      })
    }
    const ZF = 1800,
      jF = [{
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
      NF = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let wF = 1;

    function EF(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(GF, null), (0, sF.useEffect)(eF, []);
      const IF = cF.getView();
      return null === IF ? null : (0, RF.jsx)(zF.i, {
        placement: "bottomLeft",
        children: (0, RF.jsx)(gF, {
          view: IF
        })
      })
    }

    function gF(FF) {
      let {
        view: cF
      } = FF;
      const IF = (0, JF.d)(),
        [KF, AF] = (0, sF.useState)([]),
        uF = (0, sF.useRef)(null),
        iF = (0, sF.useRef)(null),
        bF = (0, sF.useRef)(null),
        oF = (0, sF.useRef)(null),
        GF = (0, sF.useRef)([]),
        kF = (0, sF.useRef)({
          arrival: cF.arrival,
          showToken: cF.showToken
        }),
        {
          arrival: QF,
          showToken: zF,
          unload: SF
        } = cF,
        VF = null !== SF && SF.bursting;
      (0, sF.useLayoutEffect)((() => {
        var FF;
        if (zF !== kF.current.showToken) AF([]);
        else if (null !== QF && QF.token !== (null === (FF = kF.current.arrival) || void 0 === FF ? void 0 : FF.token) && !(0, rF.b)()) {
          const FF = {
            id: wF++,
            item: QF.item,
            fromShards: QF.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          AF((cF => cF.length < 6 ? [...cF, FF] : cF))
        }
        kF.current = {
          arrival: QF,
          showToken: zF
        }
      }), [QF, zF]), (0, sF.useEffect)((() => () => {
        for (const FF of GF.current) FF.cancel()
      }), []);
      const tF = (0, sF.useCallback)((() => {
          for (const FF of GF.current) FF.cancel();
          GF.current = [uF.current.animate(jF, {
            duration: 300,
            easing: "ease-out"
          }), oF.current.animate(NF, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        pF = (0, sF.useCallback)((FF => {
          AF((cF => cF.filter((cF => cF.id !== FF)))), tF()
        }), [tF]),
        fF = cF.total - KF.length,
        eF = fF >= cF.capacity,
        DF = function(FF) {
          const [cF, IF] = (0, sF.useState)(null);
          return (0, sF.useLayoutEffect)((() => {
            if (!FF) return void IF(null);
            IF("shown");
            const cF = window.setTimeout((() => {
                IF("leaving")
              }), ZF),
              KF = window.setTimeout((() => {
                IF(null)
              }), 2050);
            return () => {
              window.clearTimeout(cF), window.clearTimeout(KF)
            }
          }), [FF]), cF
        }("basket" === cF.bag && eF),
        LF = !IF && ("basket" === cF.bag ? null !== DF : eF || VF);
      (0, sF.useLayoutEffect)((() => {
        const FF = bF.current;
        if (LF || null === FF) return;
        if (bF.current = null, (0, rF.b)()) return;
        const cF = dF(uF.current, FF);
        return () => {
          cF.cancel()
        }
      }), [LF]);
      const CF = cF.contents.map((FF => {
          let [IF, sF, AF] = FF;
          const uF = KF.filter((FF => FF.item === IF)),
            iF = uF.some((FF => FF.fromShards));
          return [IF, sF - uF.length, iF ? cF.shardsPerItem : AF]
        })),
        xF = CF.filter((FF => {
          let [, cF, IF] = FF;
          return cF > 0 || IF > 0
        })).reverse().slice(0, 4);
      return (0, RF.jsxs)("div", {
        className: YF()("GreenvilleBackpack", {
          Basket: "basket" === cF.bag,
          Away: LF
        }),
        children: [(0, RF.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, RF.jsx)("span", {
            ref: oF,
            className: YF()("GreenvilleBackpackTotal", {
              Full: eF
            }),
            children: fF
          }), (0, RF.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", cF.capacity]
          })]
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, RF.jsx)(MF, {
            ref: uF,
            bag: cF.bag,
            contents: CF,
            pile: cF.pile.slice(0, cF.pile.length - KF.length),
            capacity: cF.capacity,
            full: eF,
            children: KF.map((FF => (0, RF.jsx)(vF, {
              drop: FF,
              onLanded: pF
            }, FF.id)))
          }), LF && (0, RF.jsx)(XF, {
            view: cF,
            bursting: VF,
            leaving: "leaving" === DF,
            bagRef: iF,
            cornerBag: uF,
            leftFrom: bF
          }), (0, RF.jsx)(hF, {
            unload: SF,
            from: LF ? iF : uF
          }), (0, RF.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: xF.length > 0 && (0, RF.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: xF.map((FF => {
                let [IF, KF, sF] = FF;
                return (0, RF.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, RF.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, RF.jsx)(BF.c, {
                      itemName: IF,
                      amount: 0
                    })
                  }), KF > 0 && (0, RF.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", KF]
                  }), sF > 0 && (0, RF.jsx)(WF, {
                    shards: sF,
                    shardsPerItem: cF.shardsPerItem
                  })]
                }, IF)
              }))
            })
          })]
        })]
      })
    }

    function WF(FF) {
      let {
        shards: cF,
        shardsPerItem: IF
      } = FF;
      return (0, RF.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: IF
        }, ((FF, IF) => (0, RF.jsx)("span", {
          className: YF()("GreenvilleBackpackShard", {
            Filled: IF < cF
          })
        }, IF)))
      })
    }

    function vF(FF) {
      let {
        drop: cF,
        onLanded: IF
      } = FF;
      const KF = (0, sF.useRef)(null);
      return (0, sF.useLayoutEffect)((() => {
        const {
          driftEm: FF,
          spinDeg: sF
        } = cF, AF = KF.current.animate([{
          transform: `translate(${FF}em, -3.2em) rotate(${sF}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*FF}em, -2.4em) rotate(${.7*sF}deg) scale(1.1)`,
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
        return AF.onfinish = () => {
          IF(cF.id)
        }, () => {
          AF.onfinish = null, AF.cancel()
        }
      }), [cF, IF]), (0, RF.jsx)("div", {
        ref: KF,
        className: "GreenvilleBackpackFalling",
        children: (0, RF.jsx)(BF.c, {
          itemName: cF.item,
          amount: 0
        })
      })
    }
    var Fc = IF(36521),
      cc = IF(3761),
      Ic = IF(36511);
    const Kc = "gold",
      sc = "Gold Coin";

    function Ac() {
      var FF, cF;
      return null !== (FF = null === (cF = (0, cc.e)("currencyAmounts")) || void 0 === cF ? void 0 : cF[Kc].amount) && void 0 !== FF ? FF : 0
    }
    const uc = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      ic = [{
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
    let bc = 1;

    function oc(FF) {
      var cF;
      let {
        sounds: IF
      } = FF;
      const KF = null === (cF = (0, cc.e)("currencyAmounts")) || void 0 === cF ? void 0 : cF[Kc];
      return !KF || KF.hidden ? null : (0, RF.jsx)(rc, {
        gold: KF.amount,
        sounds: IF
      })
    }

    function rc(FF) {
      let {
        gold: cF,
        sounds: IF
      } = FF;
      const KF = (0, JF.d)(),
        [AF, uF] = (0, sF.useState)([]),
        iF = (0, sF.useRef)(null),
        bF = (0, sF.useRef)(null),
        oF = (0, sF.useRef)(null),
        GF = (0, sF.useRef)(null),
        kF = (0, sF.useRef)(cF);
      (0, sF.useLayoutEffect)((() => {
        const FF = cF - kF.current;
        if (kF.current = cF, !(FF <= 0) && (IF.onGain(), !KF && !(0, rF.b)())) {
          const cF = function(FF) {
            const cF = Math.max(1, Math.min(8, Math.floor(FF))),
              IF = Math.floor(FF / cF),
              KF = [];
            for (let sF = 0; sF < cF; sF++) {
              const AF = -Math.PI / 2 + (1 === cF ? 0 : 2.4 * (sF / (cF - 1) - .5)) + .3 * (Math.random() - .5),
                uF = 40 + 35 * Math.random();
              KF.push({
                id: bc++,
                burst: {
                  x: Math.cos(AF) * uF,
                  y: Math.sin(AF) * uF
                },
                gold: sF === cF - 1 ? FF - IF * (cF - 1) : IF,
                delayMs: 45 * sF,
                step: sF,
                steps: cF
              })
            }
            return KF
          }(FF);
          uF((FF => [...FF, ...cF.slice(0, Math.max(0, 24 - FF.length))]))
        }
      }), [cF]), (0, sF.useEffect)((() => () => {
        var FF;
        null === (FF = oF.current) || void 0 === FF || FF.cancel()
      }), []), (0, sF.useLayoutEffect)((() => () => {
        Ic.c.setInFlight(Kc, 0)
      }), []);
      const QF = (0, sF.useCallback)(((FF, cF) => {
          GF.current = cF, IF.onCoinLanded(FF.step, FF.steps), uF((cF => cF.filter((cF => {
            let {
              id: IF
            } = cF;
            return IF !== FF.id
          }))))
        }), [IF]),
        YF = AF.length,
        zF = (0, sF.useRef)(YF);
      (0, sF.useEffect)((() => {
        var FF, cF;
        YF < zF.current && (null === (FF = oF.current) || void 0 === FF || FF.cancel(), oF.current = (null !== (cF = GF.current) && void 0 !== cF ? cF : iF.current).animate(0 === YF ? ic : uc, {
          duration: 0 === YF ? 380 : 160,
          easing: "ease-out"
        }));
        zF.current = YF
      }), [YF]);
      const SF = AF.reduce(((FF, cF) => FF + cF.gold), 0);
      return (0, sF.useLayoutEffect)((() => {
        Ic.c.setInFlight(Kc, SF)
      }), [SF]), (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, RF.jsxs)("div", {
            ref: iF,
            className: "GreenvilleGoldPurseBody",
            children: [(0, RF.jsx)("span", {
              ref: bF,
              className: "GreenvilleGoldPurseIcon",
              children: (0, RF.jsx)(BF.c, {
                itemName: sc,
                amount: 0
              })
            }), (0, RF.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, Fc.e)(Math.max(0, cF - SF))
            })]
          })
        }), (0, xF.createPortal)(AF.map((FF => (0, RF.jsx)(Gc, {
          coin: FF,
          target: bF,
          onLanded: QF
        }, FF.id))), document.body)]
      })
    }

    function Gc(FF) {
      let {
        coin: cF,
        target: IF,
        onLanded: KF
      } = FF;
      const AF = (0, sF.useRef)(null),
        [uF] = (0, sF.useState)((() => Ic.c.getLanding(Kc))),
        [iF, bF] = (0, sF.useState)(null !== uF);
      return (0, sF.useEffect)((() => {
        const FF = (null !== uF && void 0 !== uF ? uF : IF.current).getBoundingClientRect(),
          {
            burst: sF
          } = cF,
          iF = window.innerWidth / 2,
          oF = window.innerHeight / 2,
          rF = FF.left + FF.width / 2,
          GF = FF.top + FF.height / 2,
          kF = AF.current.animate([{
            transform: `translate(${iF}px, ${oF}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${iF+.7*sF.x}px, ${oF+.7*sF.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${iF+sF.x}px, ${oF+sF.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${iF+sF.x}px, ${oF+sF.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${rF}px, ${GF}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: cF.delayMs,
            fill: "both"
          });
        let QF = kF;
        QF.onfinish = () => {
          KF(cF, uF)
        };
        const YF = Ic.c.subscribe((() => {
          var FF;
          if (null === uF || QF !== kF || Ic.c.hasLanding(Kc, uF)) return;
          const sF = IF.current.getBoundingClientRect();
          kF.commitStyles(), QF = AF.current.animate([{
            transform: `translate(${sF.left+sF.width/2}px, ${sF.top+sF.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + cF.delayMs - Number(null !== (FF = kF.currentTime) && void 0 !== FF ? FF : 0)),
            easing: "ease-in",
            fill: "both"
          }), QF.onfinish = () => {
            KF(cF, null)
          }, kF.onfinish = null, kF.cancel(), bF(!1)
        }));
        return () => {
          YF(), QF.onfinish = null, QF.cancel()
        }
      }), [cF, IF, uF, KF]), (0, RF.jsx)("div", {
        ref: AF,
        className: YF()("GreenvilleGoldCoin", {
          IntoMenu: iF
        }),
        children: (0, RF.jsx)(BF.c, {
          itemName: sc,
          amount: 0
        })
      })
    }
    var kc = IF(41499);
    class Qc {
      constructor(FF) {
        this.onTimedOut = FF, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : kc.c;
        this.timer ??= setTimeout(this.onTimeout, FF)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Yc {
      constructor(FF, cF) {
        this.send = FF, this.onAnswersTimedOut = cF, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const FF = performance.now();
          for (; this.unanswered.length > 0 && FF - this.unanswered[0].sentAtMs >= kc.c;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new Qc(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((FF => {
          let {
            request: cF
          } = FF;
          return cF
        }))
      }
      dG() {
        return 0 === this.unanswered.length
      }
      push(FF) {
        const cF = this.nextId++;
        this.unanswered.push({
          request: FF,
          id: cF,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(FF, cF)
      }
      takeAnswer(FF) {
        const cF = this.unanswered.findIndex((cF => cF.id === FF));
        if (-1 === cF) return null;
        const {
          request: IF
        } = this.unanswered[cF];
        return this.unanswered.splice(0, cF + 1), this.waitForOldest(), IF
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + kc.c - performance.now()))
      }
    }
    class zc {
      constructor(FF, cF, IF) {
        this.confirmed = FF, this.send = cF, this.onAnswersTimedOut = IF, this.sent = void 0, this.nu = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new Qc(this.onAnswerTimeout)
      }
      confirm(FF) {
        this.confirmed = FF
      }
      getLastPending() {
        var FF, cF;
        return null !== (FF = this.nu) && void 0 !== FF ? FF : null === (cF = this.sent) || void 0 === cF ? void 0 : cF.qQ
      }
      getLatest() {
        var FF;
        return null !== (FF = this.getLastPending()) && void 0 !== FF ? FF : this.confirmed
      }
      dG() {
        return void 0 === this.sent
      }
      push(FF) {
        void 0 === this.sent ? this.sendPick(FF) : this.nu = FF
      }
      takeAnswer(FF, cF) {
        var IF;
        this.confirmed = cF, FF === (null === (IF = this.sent) || void 0 === IF ? void 0 : IF.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.nu = void 0, this.answerTimer.stop()
      }
      sendPick(FF) {
        this.sent = {
          qQ: FF,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(FF, this.sent.id)
      }
      sendHeld() {
        const FF = this.nu;
        return this.sent = void 0, this.nu = void 0, void 0 !== FF && FF !== this.confirmed && (this.sendPick(FF), !0)
      }
    }
    class Bc {
      constructor(FF, cF, IF) {
        this.closed = FF, this.YG = cF, this.menu = IF, this.view = void 0, this.dismiss = () => {
          this.closePanel() && this.menu.dismiss()
        }, this.onMenuClosed = () => {
          this.closePanel()
        }, this.view = FF
      }
      getView() {
        return this.view
      }
      show(FF) {
        this.set(FF), this.menu.open(this)
      }
      close() {
        this.closePanel() && this.menu.close()
      }
      set(FF) {
        this.view = FF, this.YG(FF)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const Jc = "greenvilleDepotView",
      Sc = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Vc extends Bc {
      constructor(FF, cF, IF) {
        super(Sc, FF, cF), this.picks = void 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.qQ = FF => {
          const cF = this.getView();
          FF !== cF.picked && (this.picks.push(FF), this.set({
            ...cF,
            picked: FF,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            picked: this.picks.getLatest()
          })
        }, this.picks = new zc(0, IF, this.onAnswersTimedOut)
      }
      OG(FF) {
        if ("openDepot" === FF[0]) {
          const cF = FF[4];
          null !== cF && this.picks.takeAnswer(cF, FF[2]);
          const IF = this.getView();
          if (null !== cF && !IF.open) return;
          this.picks.confirm(FF[2]);
          const KF = this.picks.getLatest(),
            sF = !IF.open;
          this.show({
            open: !0,
            explosives: FF[1],
            picked: KF,
            selected: sF ? KF : IF.selected,
            level: FF[3],
            line: sF ? "demolitionDepotIntro" : IF.line
          })
        } else "closeDepot" !== FF[0] && "hide" !== FF[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var tc = IF(1625),
      Rc = IF(1714),
      pc = IF(36473),
      fc = IF(5076),
      Mc = IF(2249),
      ec = IF(5858);

    function Dc(FF) {
      var cF;
      let {
        item: IF,
        className: KF
      } = FF;
      return (0, RF.jsx)(Mc.d, {
        className: KF,
        text: null !== (cF = (0, pc.displayNameOf)((0, fc.e)(IF))) && void 0 !== cF ? cF : IF
      })
    }

    function Lc(FF) {
      let {
        item: cF
      } = FF;
      return (0, RF.jsx)(BF.c, {
        itemName: cF,
        amount: 0
      })
    }

    function Cc(FF) {
      let {
        open: cF,
        onDismiss: IF,
        title: KF,
        className: sF,
        headerExtra: AF,
        tabs: uF,
        status: iF,
        children: bF
      } = FF;
      const oF = `${sF}Title`;
      return (0, RF.jsx)(ec.c, {
        show: cF,
        close: IF,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, RF.jsxs)("section", {
          className: YF()("GreenvilleBoard", sF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": oF,
          children: [(0, RF.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, RF.jsx)("h2", {
              id: oF,
              className: "VisuallyHidden",
              children: KF
            }), AF, (0, RF.jsx)(Rc.j, {
              onClick: IF
            })]
          }), uF, (0, RF.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: bF
          }), iF && (0, RF.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: iF.speaker
            }), iF.line]
          })]
        })
      })
    }

    function xc(FF) {
      let {
        tabs: cF,
        selected: IF,
        onSelect: KF
      } = FF;
      return (0, RF.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: cF.map((FF => {
          const cF = FF.id === IF;
          return (0, RF.jsxs)("button", {
            type: "button",
            className: YF()("GreenvilleBoardTab", {
              Selected: cF
            }),
            "aria-pressed": cF,
            "data-pad-tab": !0,
            "data-pad-selected": cF ? "true" : void 0,
            onClick: () => {
              KF(FF.id)
            },
            children: [FF.label, FF.badge]
          }, FF.id)
        }))
      })
    }

    function ac(FF) {
      let {
        className: cF,
        roomy: IF = !1,
        children: KF
      } = FF;
      return (0, RF.jsx)("div", {
        className: YF()("GreenvilleBoardTiles", cF, {
          Roomy: IF
        }),
        style: IF ? {
          "--tile-columns": (AF = sF.Children.count(KF), AF <= 3 ? AF : Math.min(4, Math.ceil(AF / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: KF
      });
      var AF
    }

    function qc(FF) {
      let {
        icon: cF,
        name: IF,
        selected: KF,
        locked: sF = !1,
        className: AF,
        onSelect: uF,
        children: iF
      } = FF;
      return (0, RF.jsxs)("button", {
        type: "button",
        className: YF()("GreenvilleBoardTile", AF, {
          Selected: KF,
          Locked: sF
        }),
        "aria-pressed": KF,
        "data-pad-default-focus": KF || void 0,
        onClick: uF,
        children: [(0, RF.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: cF
        }), (0, RF.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: IF
        }), iF]
      })
    }

    function Pc(FF) {
      let {
        icon: cF,
        name: IF,
        badges: KF,
        children: sF
      } = FF;
      return (0, RF.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, RF.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, RF.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: cF
            })
          }), (0, RF.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, RF.jsx)("h3", {
              children: IF
            }), KF && (0, RF.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: KF
            })]
          })]
        }), sF]
      })
    }

    function Tc(FF) {
      let {
        level: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return (0, RF.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, RF.jsx)(tc.b, {
          name: "lock"
        }), IF("greenvilleGame:boardLevelBadge", {
          level: cF
        })]
      })
    }

    function dc() {
      const {
        t: FF
      } = (0, PF.F)();
      return (0, RF.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: FF("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Xc(FF) {
      let {
        line: cF,
        picked: IF,
        level: KF
      } = FF;
      const sF = cF[3];
      return (0, RF.jsxs)(RF.Fragment, {
        children: [IF && (0, RF.jsx)(dc, {}), sF > KF && (0, RF.jsx)(Tc, {
          level: sF
        })]
      })
    }

    function yc(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), sF = cF.selected, AF = cF.explosives[sF], [uF, iF, bF, oF, rF] = AF, GF = sF === cF.picked, kF = oF > cF.level;
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(Lc, {
          item: uF
        }),
        name: KF(`greenvilleGame:${iF}`),
        badges: kF && (0, RF.jsx)(Tc, {
          level: oF
        }),
        children: [(0, RF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: KF(`greenvilleGame:${bF}`)
        }), (0, RF.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: KF("greenvilleGame:demolitionDepotMaxLive", {
            count: rF
          })
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [GF && (0, RF.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: KF("greenvilleGame:demolitionDepotPicked")
          }), !GF && (0, RF.jsx)(Rc.e, {
            disabled: kF,
            onClick: () => {
              IF.qQ(sF)
            },
            children: KF("greenvilleGame:demolitionDepotLoad")
          }), kF && (0, RF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: KF("greenvilleGame:demolitionDepotLocked", {
              level: oF
            })
          })]
        })]
      })
    }

    function lc(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, SF.g)(Jc, cF.getView()),
        {
          t: KF
        } = (0, PF.F)();
      return 0 === IF.explosives.length ? null : (0, RF.jsxs)(Cc, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, RF.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: KF("greenvilleGame:demolitionDepotLevel", {
            level: IF.level
          })
        }),
        status: {
          speaker: KF("greenvilleGame:demolitionGrubnikName"),
          line: KF(`greenvilleGame:${IF.line}`)
        },
        children: [(0, RF.jsx)(ac, {
          roomy: !0,
          children: IF.explosives.map(((FF, sF) => {
            const [AF, uF, iF, bF, oF] = FF;
            return (0, RF.jsxs)(qc, {
              icon: (0, RF.jsx)(Lc, {
                item: AF
              }),
              name: KF(`greenvilleGame:${uF}`),
              selected: sF === IF.selected,
              locked: bF > IF.level,
              className: YF()("GreenvilleDepotCrate", {
                Picked: sF === IF.picked
              }),
              onSelect: () => {
                cF.select(sF)
              },
              children: [(0, RF.jsx)(Xc, {
                line: FF,
                picked: sF === IF.picked,
                level: IF.level
              }), (0, RF.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: KF("greenvilleGame:demolitionDepotMaxLive", {
                  count: oF
                })
              }), (0, RF.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: KF(`greenvilleGame:${iF}`)
              })]
            }, AF)
          }))
        }), (0, RF.jsx)(yc, {
          view: IF,
          controller: cF
        })]
      })
    }
    const Hc = "greenvilleGarageView",
      Oc = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class Uc extends Bc {
      constructor(FF, cF, IF) {
        super(Oc, FF, cF), this.picks = void 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.qQ = FF => {
          FF !== this.picks.getLastPending() && (this.picks.push(FF), this.set({
            ...this.getView(),
            out: FF,
            awaiting: !this.picks.dG(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            out: this.picks.getLatest(),
            awaiting: !this.picks.dG()
          })
        }, this.picks = new zc(null, IF, this.onAnswersTimedOut)
      }
      OG(FF) {
        if ("open" === FF[0]) {
          var cF;
          const IF = FF[3];
          null !== IF && this.picks.takeAnswer(IF, FF[2]);
          const KF = this.getView();
          if (null !== IF && !KF.open) return;
          this.picks.confirm(FF[2]);
          const sF = FF[1],
            AF = this.picks.getLatest(),
            uF = !KF.open;
          this.show({
            open: !0,
            cars: sF,
            out: AF,
            awaiting: !this.picks.dG(),
            selected: uF ? null !== (cF = null !== AF && void 0 !== AF ? AF : sF[0]) && void 0 !== cF ? cF : null : KF.selected,
            line: uF ? "dealershipGarageIntro" : KF.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function hc() {
      const {
        t: FF
      } = (0, PF.F)();
      return (0, RF.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: FF("greenvilleGame:dealershipGarageOut")
      })
    }

    function mc(FF) {
      let {
        car: cF,
        out: IF,
        awaiting: KF,
        controller: sF
      } = FF;
      const {
        t: AF
      } = (0, PF.F)();
      return (0, RF.jsx)(Pc, {
        icon: (0, RF.jsx)(Lc, {
          item: cF
        }),
        name: (0, RF.jsx)(Dc, {
          item: cF
        }),
        children: (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [IF && (0, RF.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: AF("greenvilleGame:dealershipGarageOut")
          }), (0, RF.jsx)(Rc.e, {
            disabled: IF && KF,
            onClick: () => {
              sF.qQ(cF)
            },
            children: AF(IF ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function nc(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, SF.g)(Hc, cF.getView()),
        {
          t: KF
        } = (0, PF.F)(),
        sF = 0 === IF.cars.length;
      return (0, RF.jsxs)(Cc, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: KF("greenvilleGame:dealershipDelName"),
          line: KF(sF ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${IF.line}`)
        },
        children: [!sF && (0, RF.jsx)(ac, {
          roomy: !0,
          children: IF.cars.map((FF => {
            const KF = FF === IF.out;
            return (0, RF.jsx)(qc, {
              icon: (0, RF.jsx)(Lc, {
                item: FF
              }),
              name: (0, RF.jsx)(Dc, {
                item: FF
              }),
              selected: FF === IF.selected,
              className: YF()("GreenvilleGarageBay", {
                Out: KF
              }),
              onSelect: () => {
                cF.select(FF)
              },
              children: KF && (0, RF.jsx)(hc, {})
            }, FF)
          }))
        }), null !== IF.selected && (0, RF.jsx)(mc, {
          car: IF.selected,
          out: IF.selected === IF.out,
          awaiting: IF.awaiting,
          controller: cF
        })]
      })
    }
    const Zc = {
        kind: "intro"
      },
      jc = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Zc
      };

    function Nc(FF) {
      let [cF, IF, KF, sF, AF, uF] = FF;
      return {
        slot: cF,
        titleKey: IF,
        items: KF,
        exp: sF,
        gold: AF,
        Ib: uF,
        ready: KF.every((FF => {
          let [, cF, IF] = FF;
          return IF >= cF
        }))
      }
    }

    function wc(FF, cF) {
      return "sell" === cF.action ? function(FF, cF) {
        const IF = FF.sellLines.map((FF => {
          const [IF, , KF] = FF;
          return null !== cF && cF !== IF ? FF : [IF, 0, KF]
        }));
        return {
          ...FF,
          sellLines: IF
        }
      }(FF, cF.item) : "accept" === cF.action ? function(FF, cF) {
        var IF;
        const KF = FF.orders[cF];
        return {
          ...FF,
          tracked: null !== (IF = FF.tracked) && void 0 !== IF ? IF : cF,
          orders: FF.orders.map((FF => FF === KF ? {
            ...FF,
            Ib: !0
          } : FF)),
          sellLines: FF.sellLines.map((FF => {
            const [cF, IF, sF] = FF, AF = KF.items.find((FF => {
              let [IF] = FF;
              return IF === cF
            }));
            return void 0 === AF ? FF : [cF, Math.max(0, IF - AF[1]), sF]
          }))
        }
      }(FF, cF.slot) : "track" === cF.action ? {
        ...FF,
        tracked: cF.slot
      } : {
        ...FF,
        delivering: [...FF.delivering, cF.slot]
      }
    }
    const Ec = "greenvilleLumberMillView",
      gc = "greenvilleLumberTrackerView";
    class Wc extends Bc {
      constructor(FF, cF, IF, KF) {
        super(jc, FF, IF), this.publishTracker = cF, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Zc, this.selectTab = FF => {
          this.tab = FF, this.set({
            ...this.getView(),
            tab: FF
          })
        }, this.selectOrder = FF => {
          this.selectedSlot = FF, this.set({
            ...this.getView(),
            selectedSlot: FF
          })
        }, this.selectWood = FF => {
          this.selectedWood = FF, this.set({
            ...this.getView(),
            selectedWood: FF
          })
        }, this.accept = FF => {
          this.findOrder(FF).Ib || this.queue({
            action: "accept",
            slot: FF
          })
        }, this.track = FF => {
          this.getView().tracked !== FF && this.findOrder(FF).Ib && this.queue({
            action: "track",
            slot: FF
          })
        }, this.deliver = FF => {
          const cF = this.findOrder(FF);
          cF.Ib && cF.ready && !this.getView().delivering.includes(FF) && this.queue({
            action: "deliver",
            slot: FF
          })
        }, this.sell = FF => {
          this.getView().sellLines.some((cF => {
            let [IF, KF] = cF;
            return KF > 0 && (null === FF || FF === IF)
          })) && this.queue({
            action: "sell",
            item: FF
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Yc(((FF, cF) => {
          KF(function(FF, cF) {
            return "sell" === FF.action ? {
              lumberAction: "sell",
              lumberSellItem: FF.item,
              greenvilleLumberRequestId: cF
            } : {
              lumberAction: FF.action,
              lumberSlot: FF.slot,
              greenvilleLumberRequestId: cF
            }
          }(FF, cF))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      OG(FF) {
        if ("open" === FF[0]) {
          const IF = FF[5],
            KF = null === IF ? null : this.commands.takeAnswer(IF),
            sF = !this.getView().open;
          if (null !== IF && sF) return;
          if (sF) this.onReopened(FF);
          else if (null !== KF) {
            var cF;
            this.line = null !== (cF = function(FF, cF, IF) {
              if ("deliver" === FF.action) {
                const [, KF] = cF[1][FF.slot];
                return IF[1][FF.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: KF
                }
              }
              if ("sell" !== FF.action) return null;
              let KF = 0;
              return cF[3].forEach(((cF, sF) => {
                let [AF, uF] = cF;
                null !== FF.item && FF.item !== AF || (KF += Math.max(0, uF - IF[3][sF][1]))
              })), KF > 0 ? {
                kind: "bought",
                count: KF
              } : null
            }(KF, this.board, FF)) && void 0 !== cF ? cF : this.line
          }
          this.board = FF, this.show(this.getBoardView())
        } else "close" === FF[0] ? this.close() : (this.tracker = null === FF[1] ? null : Nc(FF[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(FF) {
        return this.getView().orders.find((cF => cF.slot === FF))
      }
      onReopened(FF) {
        let [, cF, , IF] = FF;
        const KF = cF.map(Nc).find((FF => FF.Ib && FF.ready)),
          sF = IF.findIndex((FF => {
            let [, cF] = FF;
            return cF > 0
          }));
        void 0 === KF && -1 !== sF || (this.tab = "orders"), void 0 !== KF && (this.selectedSlot = KF.slot), -1 === sF || this.selectedWood < IF.length && IF[this.selectedWood][1] > 0 || (this.selectedWood = sF), this.line = Zc
      }
      getBoardView() {
        const [, FF, cF, IF, KF] = this.board;
        let sF = {
          open: !0,
          orders: FF.map(Nc),
          tracked: cF,
          sellLines: IF,
          level: KF,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const AF of this.commands.getPending()) sF = wc(sF, AF);
        return sF
      }
      queue(FF) {
        this.commands.push(FF), this.set(this.getBoardView())
      }
    }
    var vc = IF(1600),
      FI = IF(2361);

    function cI(FF) {
      let {
        amount: cF,
        fullAmount: IF = cF,
        item: KF = sc,
        nu: sF,
        inTile: AF = !1,
        iconRef: uF
      } = FF;
      return (0, RF.jsx)(vc.h, {
        delayShow: 200,
        hoverOnly: AF,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, RF.jsx)(II, {
          item: KF,
          amount: cF,
          nu: sF
        }),
        children: (0, RF.jsxs)("span", {
          className: YF()("GreenvilleBoardChip", {
            Short: void 0 !== sF && sF < cF
          }),
          children: [(0, RF.jsx)("span", {
            ref: uF,
            className: "GreenvilleBoardChipIcon",
            children: (0, RF.jsx)(Lc, {
              item: KF
            })
          }), IF > cF && (0, RF.jsx)("s", {
            className: "GreenvilleBoardChipFull",
            children: IF.toLocaleString()
          }), cF.toLocaleString()]
        })
      })
    }

    function II(FF) {
      let {
        item: cF,
        amount: IF,
        nu: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), AF = (0, FI.d)("itemInfo", (FF => FF[cF]));
      return (0, RF.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, RF.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, RF.jsx)(Lc, {
              item: cF
            })
          }), (0, RF.jsx)(Dc, {
            item: cF,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === AF || void 0 === AF ? void 0 : AF.description) && (0, RF.jsx)(Mc.d, {
          text: AF.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== KF && (0, RF.jsxs)("div", {
          className: YF()("GreenvilleChipTooltipHeld", {
            Short: KF < IF
          }),
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: sF("greenvilleGame:boardYouHave")
          }), (0, RF.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: KF.toLocaleString()
            }), ` / ${IF.toLocaleString()}`]
          }), (0, RF.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, RF.jsx)("span", {
              style: {
                width: (IF > 0 ? 100 * Math.min(1, KF / IF) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function KI(FF) {
      let {
        children: cF
      } = FF;
      const IF = (0, sF.useRef)(null);
      (0, Ic.g)(Kc, IF);
      const KF = (0, Ic.k)(Kc, Ac());
      return (0, RF.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [cF, (0, RF.jsx)(cI, {
          amount: KF,
          iconRef: IF
        })]
      })
    }

    function sI(FF, cF, IF) {
      const KF = (0, sF.useRef)({
          slot: FF,
          Ib: cF
        }),
        AF = (0, sF.useRef)(-1 / 0);
      return (0, sF.useLayoutEffect)((() => {
        KF.current.slot === FF && KF.current.Ib && !cF && (AF.current = performance.now()), KF.current = {
          slot: FF,
          Ib: cF
        }
      }), [FF, cF]), () => {
        performance.now() - AF.current >= 500 && IF(FF)
      }
    }
    const AI = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function uI(FF, cF) {
      return FF.Ib ? FF.ready ? "Ready" : FF.slot === cF ? "Tracking" : "Accepted" : "New"
    }

    function iI(FF) {
      let {
        state: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return (0, RF.jsx)("span", {
        className: YF()("GreenvilleBoardBadge GreenvilleLumberState", cF, {
          Muted: "Accepted" === cF
        }),
        children: IF(`greenvilleGame:${AI[cF]}`)
      })
    }

    function bI(FF) {
      let {
        order: cF
      } = FF;
      return (0, RF.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: cF.items.map((FF => {
          let [cF, IF, KF] = FF;
          const sF = KF >= IF;
          return (0, RF.jsxs)("span", {
            className: YF()("GreenvilleLumberNeed", {
              Met: sF
            }),
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, RF.jsx)(Lc, {
                item: cF
              })
            }), (0, RF.jsx)(Dc, {
              item: cF,
              className: "GreenvilleLumberNeedName"
            }), (0, RF.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(KF, IF).toLocaleString(), "/", IF.toLocaleString()]
            }), (0, RF.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: sF && "\u2713"
            })]
          }, cF)
        }))
      })
    }

    function oI(FF) {
      let {
        order: cF,
        inTile: IF = !1
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, RF.jsx)(cI, {
          amount: cF.gold,
          inTile: IF
        }), (0, RF.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: KF("greenvilleGame:boardExpGain", {
            exp: cF.exp
          })
        })]
      })
    }

    function rI(FF) {
      let {
        view: cF,
        order: IF,
        controller: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), {
        slot: AF,
        items: uF,
        Ib: iF,
        ready: bF
      } = IF, oF = sI(AF, iF, KF.accept), rF = uF.reduce(((FF, cF) => {
        let [, IF, KF] = cF;
        return FF + Math.max(0, IF - KF)
      }), 0);
      return (0, RF.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!iF && (0, RF.jsx)(Rc.e, {
          onClick: oF,
          children: sF("greenvilleGame:lumberBoardAccept")
        }), iF && (0, RF.jsx)(Rc.m, {
          disabled: !bF,
          loading: cF.delivering.includes(AF),
          onClick: () => {
            KF.deliver(AF)
          },
          children: sF("greenvilleGame:lumberBoardDeliver")
        }), iF && !bF && (0, RF.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: sF("greenvilleGame:lumberBoardDeliverMissing", {
            count: rF
          })
        }), iF && AF !== cF.tracked && (0, RF.jsx)(Rc.T, {
          onClick: () => {
            KF.track(AF)
          },
          children: sF("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function GI(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), sF = cF.orders[cF.selectedSlot], AF = uI(sF, cF.tracked), uF = sF.Ib && sF.slot === cF.tracked;
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(Lc, {
          item: sF.items[0][0]
        }),
        name: KF(`greenvilleGame:${sF.titleKey}`),
        badges: (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)(iI, {
            state: AF
          }), uF && "Ready" === AF && (0, RF.jsx)(iI, {
            state: "Tracking"
          })]
        }),
        children: [(0, RF.jsx)(bI, {
          order: sF
        }), (0, RF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:lumberBoardReward")
            }), (0, RF.jsx)("dd", {
              children: (0, RF.jsx)(oI, {
                order: sF
              })
            })]
          })
        }), (0, RF.jsx)(rI, {
          view: cF,
          order: sF,
          controller: IF
        })]
      })
    }

    function kI(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)(ac, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: cF.orders.map((FF => {
            const sF = uI(FF, cF.tracked);
            return (0, RF.jsxs)(qc, {
              icon: (0, RF.jsx)(Lc, {
                item: FF.items[0][0]
              }),
              name: KF(`greenvilleGame:${FF.titleKey}`),
              selected: FF.slot === cF.selectedSlot,
              className: YF()("GreenvilleLumberTicket", sF),
              onSelect: () => {
                IF.selectOrder(FF.slot)
              },
              children: [(0, RF.jsx)(iI, {
                state: sF
              }), (0, RF.jsx)(bI, {
                order: FF
              }), (0, RF.jsx)(oI, {
                order: FF,
                inTile: !0
              })]
            }, FF.slot)
          }))
        }), (0, RF.jsx)(GI, {
          view: cF,
          controller: IF
        })]
      })
    }

    function QI(FF) {
      let {
        item: cF
      } = FF;
      return (0, RF.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, RF.jsx)(Lc, {
          item: cF
        })
      })
    }

    function YI(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), [sF, AF, uF] = cF.sellLines[cF.selectedWood], iF = function(FF, cF) {
        let IF = 0,
          KF = 0;
        for (const sF of FF.orders)
          if (sF.Ib)
            for (const [FF, AF, uF] of sF.items) FF === cF && (IF += AF, KF = uF);
        return Math.min(IF, KF)
      }(cF, sF), bF = cF.sellLines.some((FF => {
        let [, cF] = FF;
        return cF > 0
      }));
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(QI, {
          item: sF
        }),
        name: (0, RF.jsx)(Dc, {
          item: sF
        }),
        badges: AF > 0 && (0, RF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: KF("greenvilleGame:lumberBoardSellHeld", {
            count: AF
          })
        }),
        children: [(0, RF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:boardYouHave")
            }), (0, RF.jsx)("dd", {
              children: (iF + AF).toLocaleString()
            })]
          }), (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:lumberBoardSellKept")
            }), (0, RF.jsx)("dd", {
              children: iF.toLocaleString()
            })]
          }), (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:lumberBoardSellSpare")
            }), (0, RF.jsx)("dd", {
              className: YF()("GreenvilleLumberSpare", {
                None: 0 === AF
              }),
              children: AF.toLocaleString()
            })]
          }), (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:lumberBoardSellEach")
            }), (0, RF.jsx)("dd", {
              children: (0, RF.jsx)(cI, {
                amount: uF
              })
            })]
          })]
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, RF.jsxs)(Rc.m, {
            disabled: 0 === AF,
            onClick: () => {
              IF.sell(sF)
            },
            children: [AF > 0 && KF("greenvilleGame:lumberBoardSell", {
              count: AF
            }), 0 === AF && KF(iF > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, RF.jsx)(Rc.e, {
            disabled: !bF,
            onClick: () => {
              IF.sell(null)
            },
            children: KF("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function zI(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)(ac, {
          className: "GreenvilleLumberWoodPile",
          children: cF.sellLines.map(((FF, sF) => {
            let [AF, uF, iF] = FF;
            return (0, RF.jsxs)(qc, {
              icon: (0, RF.jsx)(QI, {
                item: AF
              }),
              name: (0, RF.jsx)(Dc, {
                item: AF
              }),
              selected: sF === cF.selectedWood,
              className: YF()("GreenvilleLumberWood", {
                Spare: uF > 0
              }),
              onSelect: () => {
                IF.selectWood(sF)
              },
              children: [uF > 0 && (0, RF.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: KF("greenvilleGame:lumberBoardSellHeld", {
                  count: uF
                })
              }), (0, RF.jsx)(cI, {
                amount: iF,
                inTile: !0
              })]
            }, AF)
          }))
        }), (0, RF.jsx)(YI, {
          view: cF,
          controller: IF
        })]
      })
    }

    function BI(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, SF.g)(Ec, cF.getView()),
        {
          t: KF
        } = (0, PF.F)(),
        sF = function(FF) {
          const {
            t: cF
          } = (0, PF.F)();
          return "delivered" === FF.kind ? cF("greenvilleGame:lumberTimbertoothThanks", {
            order: cF(`greenvilleGame:${FF.titleKey}`)
          }) : "bought" === FF.kind ? cF("greenvilleGame:lumberTimbertoothBought", {
            count: FF.count
          }) : cF("greenvilleGame:lumberBoardIntro")
        }(IF.line);
      if (0 === IF.orders.length) return null;
      const AF = IF.orders.filter((FF => FF.Ib && FF.ready)).length,
        uF = IF.sellLines.reduce(((FF, cF) => {
          let [, IF] = cF;
          return FF + IF
        }), 0);
      return (0, RF.jsxs)(Cc, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, RF.jsx)(KI, {
          children: (0, RF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: KF("greenvilleGame:lumberBoardLevel", {
              level: IF.level
            })
          })
        }),
        tabs: (0, RF.jsx)(xc, {
          tabs: [{
            id: "orders",
            label: KF("greenvilleGame:lumberBoardOrders"),
            badge: AF > 0 && (0, RF.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: KF("greenvilleGame:lumberBoardReadyCount", {
                count: AF
              })
            })
          }, {
            id: "sell",
            label: KF("greenvilleGame:lumberBoardSellHeading"),
            badge: uF > 0 && (0, RF.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: KF("greenvilleGame:lumberBoardSellHeld", {
                count: uF
              })
            })
          }],
          selected: IF.tab,
          onSelect: cF.selectTab
        }),
        status: {
          speaker: KF("greenvilleGame:lumberTimbertoothName"),
          line: sF
        },
        children: ["orders" === IF.tab && (0, RF.jsx)(kI, {
          view: IF,
          controller: cF
        }), "sell" === IF.tab && (0, RF.jsx)(zI, {
          view: IF,
          controller: cF
        })]
      })
    }

    function JI(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(gc, null);
      const {
        t: IF
      } = (0, PF.F)(), KF = cF.getTracker();
      return null === KF ? null : (0, RF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, RF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: IF(`greenvilleGame:${KF.titleKey}`)
        }), (0, RF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: KF.items.map((FF => {
            let [cF, IF, KF] = FF;
            return (0, RF.jsxs)("li", {
              className: YF()("GreenvilleTrackerRow", {
                Done: KF >= IF
              }),
              children: [(0, RF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, RF.jsx)(BF.c, {
                  itemName: cF,
                  amount: 0
                })
              }), (0, RF.jsx)(Dc, {
                item: cF,
                className: "GreenvilleTrackerLabel"
              }), (0, RF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(KF, IF), "/", IF]
              })]
            }, cF)
          }))
        }), KF.ready && (0, RF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: IF("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const SI = "greenvilleOreBuyerView",
      VI = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class tI extends Bc {
      constructor(FF, cF, IF) {
        super(VI, FF, cF), this.sales = void 0, this.serverLines = [], this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.sell = FF => {
          this.getView().lines.some((cF => {
            let [IF, , , KF] = cF;
            return KF > 0 && (null === FF || FF === IF)
          })) && (this.sales.push(FF), this.set({
            ...this.getView(),
            lines: this.getLines()
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            lines: this.getLines()
          })
        }, this.sales = new Yc(IF, this.onAnswersTimedOut)
      }
      OG(FF) {
        if ("close" !== FF[0]) {
          const [, cF, IF] = FF, KF = "open" === FF[0] ? FF[3] : null;
          null !== KF && this.sales.takeAnswer(KF);
          const sF = this.getView();
          if ((null !== KF || "refresh" === FF[0]) && !sF.open) return;
          this.serverLines = cF;
          const AF = cF.findIndex((FF => FF[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: sF.open ? sF.selected : Math.max(0, AF),
            level: IF
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const FF = this.sales.getPending();
        return this.serverLines.map((cF => {
          const [IF, KF, sF, , AF] = cF;
          return FF.some((FF => null === FF || FF === IF)) ? [IF, KF, sF, 0, AF] : cF
        }))
      }
    }

    function RI(FF) {
      let {
        line: cF,
        level: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), [, , sF, AF, uF] = cF;
      return (0, RF.jsxs)(RF.Fragment, {
        children: [AF > 0 && (0, RF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: KF("greenvilleGame:oreBuyerHeld", {
            count: AF
          })
        }), sF > IF && (0, RF.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, RF.jsx)(tc.b, {
            name: "lock"
          }), KF("greenvilleGame:boardLevelBadge", {
            level: sF
          })]
        }), sF <= IF && uF && (0, RF.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: KF("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function pI(FF) {
      let {
        line: cF
      } = FF;
      return (0, RF.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, RF.jsx)(Lc, {
          item: cF[0]
        })
      })
    }

    function fI(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), sF = cF.lines[cF.selected], [AF, uF, iF, bF, oF] = sF, rF = iF > cF.level, GF = cF.lines.some((FF => FF[3] > 0));
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(pI, {
          line: sF
        }),
        name: (0, RF.jsx)(Dc, {
          item: AF
        }),
        badges: (0, RF.jsx)(RI, {
          line: sF,
          level: cF.level
        }),
        children: [(0, RF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:boardYouHave")
            }), (0, RF.jsx)("dd", {
              className: YF()("GreenvilleOreHeld", {
                None: 0 === bF
              }),
              children: bF.toLocaleString()
            })]
          }), (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:oreBuyerPriceEach")
            }), (0, RF.jsx)("dd", {
              children: (0, RF.jsx)(cI, {
                amount: uF
              })
            })]
          })]
        }), oF && (0, RF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: KF("greenvilleGame:oreBuyerLegendary")
        }), rF && (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: KF("greenvilleGame:oreBuyerLocked", {
              level: iF
            })
          }), (0, RF.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: KF("greenvilleGame:oreBuyerTip")
          })]
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, RF.jsxs)(Rc.m, {
            disabled: 0 === bF,
            onClick: () => {
              IF.sell(AF)
            },
            children: [bF > 0 && KF("greenvilleGame:oreBuyerSell", {
              count: bF
            }), 0 === bF && KF("greenvilleGame:oreBuyerSellNone")]
          }), (0, RF.jsx)(Rc.e, {
            disabled: !GF,
            onClick: () => {
              IF.sell(null)
            },
            children: KF("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function MI(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, SF.g)(SI, cF.getView()),
        {
          t: KF
        } = (0, PF.F)();
      return 0 === IF.lines.length ? null : (0, RF.jsxs)(Cc, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, RF.jsx)(KI, {
          children: (0, RF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: KF("greenvilleGame:oreBuyerLevel", {
              level: IF.level
            })
          })
        }),
        status: {
          speaker: KF("greenvilleGame:oreBuyerName"),
          line: KF("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, RF.jsx)(ac, {
          roomy: !0,
          children: IF.lines.map(((FF, KF) => {
            const [sF, AF, uF, iF, bF] = FF;
            return (0, RF.jsxs)(qc, {
              icon: (0, RF.jsx)(pI, {
                line: FF
              }),
              name: (0, RF.jsx)(Dc, {
                item: sF
              }),
              selected: KF === IF.selected,
              locked: uF > IF.level && 0 === iF,
              className: YF()("GreenvilleOreTile", {
                Legendary: bF
              }),
              onSelect: () => {
                cF.select(KF)
              },
              children: [(0, RF.jsx)(RI, {
                line: FF,
                level: IF.level
              }), (0, RF.jsx)(cI, {
                amount: AF,
                inTile: !0
              })]
            }, sF)
          }))
        }), (0, RF.jsx)(fI, {
          view: IF,
          controller: cF
        })]
      })
    }
    const eI = {
      kind: "greet"
    };

    function DI(FF) {
      return FF.every((FF => {
        let [, , cF, IF] = FF;
        return IF >= cF
      }))
    }

    function LI(FF) {
      let [cF, IF, KF, sF, AF, uF] = FF;
      return {
        slot: cF,
        nameKey: IF,
        needs: KF,
        exp: sF,
        gold: AF,
        Ib: uF,
        ready: DI(KF)
      }
    }

    function CI(FF, cF) {
      let [, , IF, KF] = FF;
      return cF ? IF : IF - KF
    }

    function xI(FF, cF) {
      let [IF, KF] = FF;
      return IF === cF.item && null !== KF === cF.golden
    }

    function aI(FF, cF) {
      return (cF.golden ? FF.goldenLines : FF.sellLines).find((FF => xI(FF, cF)))
    }

    function qI(FF, cF) {
      return "sell" === cF.action ? dI(function(FF, cF, IF) {
        const KF = FF => {
          if (null !== cF && !xI(FF, cF)) return FF;
          const [KF, sF, AF, uF, iF] = FF;
          return [KF, sF, AF - CI(FF, IF), IF ? 0 : uF, iF]
        };
        return {
          ...FF,
          sellLines: FF.sellLines.map(KF),
          goldenLines: PI(FF.goldenLines.map(KF))
        }
      }(FF, cF.kind, cF.all)) : "accept" === cF.action ? function(FF, cF) {
        var IF;
        const {
          needs: KF
        } = FF.orders[cF], sF = FF => {
          const [cF, IF, sF, AF, uF] = FF, iF = TI(KF, FF);
          return iF ? [cF, IF, sF, Math.min(sF, AF + iF[2]), uF] : FF
        };
        return {
          ...FF,
          tracked: null !== (IF = FF.tracked) && void 0 !== IF ? IF : cF,
          orders: FF.orders.map((FF => FF.slot === cF ? {
            ...FF,
            Ib: !0
          } : FF)),
          sellLines: FF.sellLines.map(sF),
          goldenLines: FF.goldenLines.map(sF)
        }
      }(FF, cF.slot) : "track" === cF.action ? {
        ...FF,
        tracked: cF.slot
      } : dI(function(FF, cF) {
        const {
          needs: IF
        } = FF.orders[cF], KF = FF => {
          const [cF, KF, sF, AF, uF] = FF, iF = TI(IF, FF);
          return iF ? [cF, KF, sF - iF[2], AF - iF[2], uF] : FF
        };
        return {
          ...FF,
          sellLines: FF.sellLines.map(KF),
          goldenLines: PI(FF.goldenLines.map(KF)),
          delivering: [...FF.delivering, cF]
        }
      }(FF, cF.slot))
    }

    function PI(FF) {
      return FF.filter((FF => {
        let [, , cF] = FF;
        return cF > 0
      }))
    }

    function TI(FF, cF) {
      let [IF, KF] = cF;
      return FF.find((FF => {
        let [cF, sF] = FF;
        return cF === IF && sF === KF
      }))
    }

    function dI(FF) {
      const cF = (cF, IF) => {
          const KF = (null === IF ? FF.sellLines : FF.goldenLines).find((FF => {
            let [IF] = FF;
            return IF === cF
          }));
          return KF ? KF[2] : 0
        },
        IF = FF.orders.map((IF => {
          if (FF.delivering.includes(IF.slot)) return IF;
          const KF = IF.needs.map((FF => {
            let [IF, KF, sF] = FF;
            return [IF, KF, sF, cF(IF, KF)]
          }));
          return {
            ...IF,
            needs: KF,
            ready: DI(KF)
          }
        }));
      return {
        ...FF,
        orders: IF
      }
    }

    function XI(FF) {
      let [, , , cF, IF] = FF;
      return [...cF, ...IF].reduce(((FF, cF) => {
        let [, , IF] = cF;
        return FF + IF
      }), 0)
    }
    const yI = "greenvilleFarmBoardView",
      lI = "greenvilleFarmTrackerView",
      HI = {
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
        line: eI
      };
    class OI extends Bc {
      constructor(FF, cF, IF, KF) {
        super(HI, FF, IF), this.publishTracker = cF, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = eI, this.selectTab = FF => {
          this.tab = FF, this.set(this.getBoardView())
        }, this.selectOrder = FF => {
          this.selectedOrder = FF, this.set(this.getBoardView())
        }, this.selectProduce = FF => {
          this.selectedProduce = FF, this.set(this.getBoardView())
        }, this.accept = FF => {
          this.getView().orders[FF].Ib || this.queue({
            action: "accept",
            slot: FF
          })
        }, this.track = FF => {
          const cF = this.getView();
          cF.tracked !== FF && cF.orders[FF].Ib && this.queue({
            action: "track",
            slot: FF
          })
        }, this.deliver = FF => {
          const cF = this.getView(),
            IF = cF.orders[FF];
          IF.Ib && IF.ready && !cF.delivering.includes(FF) && this.queue({
            action: "deliver",
            slot: FF
          })
        }, this.sell = (FF, cF) => {
          this.queueSale({
            item: FF,
            golden: cF
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Yc(((FF, cF) => {
          KF(function(FF, cF) {
            return "sell" !== FF.action ? {
              farmAction: FF.action,
              farmSlot: FF.slot,
              greenvilleFarmRequestId: cF
            } : FF.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: cF
            } : null === FF.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: cF
            } : {
              farmAction: FF.kind.golden ? "sellGolden" : "sell",
              farmSellItem: FF.kind.item,
              greenvilleFarmRequestId: cF
            }
          }(FF, cF))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      OG(FF) {
        if ("open" === FF[0]) {
          const IF = FF[7],
            KF = null === IF ? null : this.commands.takeAnswer(IF),
            sF = !this.getView().open;
          if (null !== IF && sF) return;
          const AF = this.board;
          if (this.board = FF, sF) this.onReopened();
          else if (null !== KF) {
            var cF;
            this.line = null !== (cF = function(FF, cF, IF) {
              const KF = IF[6] - cF[6];
              if (KF <= 0) return null;
              if ("deliver" === FF.action) return {
                kind: "delivered",
                nameKey: cF[1][FF.slot][1],
                gold: KF
              };
              const sF = XI(cF) - XI(IF);
              return "sell" === FF.action && sF > 0 ? {
                kind: "sold",
                count: sF,
                gold: KF
              } : null
            }(KF, AF, FF)) && void 0 !== cF ? cF : this.line
          }
          this.show(this.settleView())
        } else "close" === FF[0] ? this.close() : (this.tracker = null === FF[1] ? null : LI(FF[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = eI;
        const FF = this.toView(this.board).orders.find((FF => FF.Ib && FF.ready));
        FF && (this.tab = "orders", this.selectedOrder = FF.slot)
      }
      queueSale(FF, cF) {
        const {
          sellLines: IF,
          goldenLines: KF
        } = this.getView();
        [...IF, ...KF].some((IF => CI(IF, cF) > 0 && (null === FF || xI(IF, FF)))) && this.queue({
          action: "sell",
          kind: FF,
          all: cF
        })
      }
      toView(FF) {
        let [, cF, IF, KF, sF, AF] = FF;
        return {
          open: !0,
          orders: cF.map(LI),
          tracked: IF,
          sellLines: KF,
          goldenLines: sF,
          level: AF,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let FF = this.toView(this.board);
        for (const cF of this.commands.getPending()) FF = qI(FF, cF);
        return {
          ...FF,
          selectedProduce: this.pickProduce(FF)
        }
      }
      settleView() {
        const FF = this.getBoardView();
        return this.commands.dG() && (this.selectedProduce = FF.selectedProduce), FF
      }
      pickProduce(FF) {
        var cF, IF;
        const KF = this.selectedProduce;
        if (KF && aI(FF, KF)) return KF;
        if (KF) return {
          item: KF.item,
          golden: !1
        };
        const [sF, AF] = null !== (cF = null !== (IF = FF.goldenLines[0]) && void 0 !== IF ? IF : FF.sellLines.find((FF => {
          let [, , cF] = FF;
          return cF > 0
        }))) && void 0 !== cF ? cF : FF.sellLines[0];
        return {
          item: sF,
          golden: null !== AF
        }
      }
      queue(FF) {
        this.commands.push(FF), this.set(this.getBoardView())
      }
    }
    var UI = IF(1725);

    function hI() {
      const FF = (0, sF.useRef)(null);
      return (0, UI.e)(FF), (0, RF.jsx)("span", {
        ref: FF,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function mI(FF) {
      let {
        item: cF,
        golden: IF
      } = FF;
      return (0, RF.jsx)("span", {
        className: YF()("GreenvilleFarmProduce", {
          Golden: IF
        }),
        children: (0, RF.jsx)(Lc, {
          item: cF
        })
      })
    }

    function nI(FF) {
      let {
        item: cF,
        goldenNameKey: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return null !== IF ? (0, RF.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: KF(IF)
      }) : (0, RF.jsx)(Dc, {
        item: cF
      })
    }
    const ZI = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function jI(FF, cF) {
      return FF.Ib ? FF.ready ? "Ready" : cF ? "Tracking" : "Accepted" : "New"
    }

    function NI(FF) {
      return FF.needs.some((FF => {
        let [, cF] = FF;
        return null !== cF
      }))
    }

    function wI(FF) {
      let {
        order: cF
      } = FF;
      const [IF, KF] = cF.needs[0];
      return (0, RF.jsx)(mI, {
        item: IF,
        golden: null !== KF
      })
    }

    function EI(FF) {
      let {
        state: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return (0, RF.jsx)("span", {
        className: YF()("GreenvilleBoardBadge GreenvilleFarmState", cF),
        children: IF(ZI[cF])
      })
    }

    function gI(FF) {
      let {
        needs: cF
      } = FF;
      return (0, RF.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: cF.map((FF => {
          let [cF, IF, KF, sF] = FF;
          const AF = sF >= KF;
          return (0, RF.jsxs)("span", {
            className: YF()("GreenvilleFarmNeed", {
              Met: AF,
              Golden: null !== IF
            }),
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, RF.jsx)(mI, {
                item: cF,
                golden: null !== IF
              })
            }), (0, RF.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, RF.jsx)(nI, {
                item: cF,
                goldenNameKey: IF
              })
            }), (0, RF.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [AF && "\u2713 ", Math.min(sF, KF), "/", KF]
            })]
          }, `${cF}|${IF}`)
        }))
      })
    }

    function WI(FF) {
      let {
        order: cF,
        inTile: IF = !1
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, RF.jsx)(cI, {
          amount: cF.gold,
          inTile: IF
        }), (0, RF.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: KF("greenvilleGame:boardExpGain", {
            exp: cF.exp
          })
        })]
      })
    }

    function vI(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), sF = cF.orders[cF.selectedOrder], {
        slot: AF,
        nameKey: uF,
        needs: iF,
        Ib: bF,
        ready: oF
      } = sF, rF = AF === cF.tracked, GF = sI(AF, bF, IF.accept), kF = iF.reduce(((FF, cF) => {
        let [, , IF, KF] = cF;
        return FF + Math.max(0, IF - KF)
      }), 0);
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(wI, {
          order: sF
        }),
        name: KF(uF),
        badges: (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)(EI, {
            state: jI(sF, rF)
          }), NI(sF) && (0, RF.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: KF("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, RF.jsx)(gI, {
          needs: iF
        }), (0, RF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:farmBoardReward")
            }), (0, RF.jsx)("dd", {
              children: (0, RF.jsx)(WI, {
                order: sF
              })
            })]
          })
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!bF && (0, RF.jsx)(Rc.e, {
            onClick: GF,
            children: KF("greenvilleGame:farmOrderAccept")
          }), bF && rF && (0, RF.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, RF.jsx)(tc.b, {
              name: "crosshairs"
            }), KF("greenvilleGame:farmOrderTracking")]
          }), bF && !rF && (0, RF.jsx)(Rc.T, {
            onClick: () => {
              IF.track(AF)
            },
            children: KF("greenvilleGame:farmOrderTrack")
          }), bF && (0, RF.jsx)(Rc.m, {
            disabled: !oF,
            loading: cF.delivering.includes(AF),
            onClick: () => {
              IF.deliver(AF)
            },
            children: KF("greenvilleGame:farmOrderDeliver")
          }), bF && !oF && (0, RF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: KF("greenvilleGame:farmBoardMissing", {
              count: kF
            })
          })]
        })]
      })
    }

    function FK(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)(ac, {
          roomy: !0,
          children: cF.orders.map((FF => (0, RF.jsxs)(qc, {
            icon: (0, RF.jsx)(wI, {
              order: FF
            }),
            name: KF(FF.nameKey),
            selected: FF.slot === cF.selectedOrder,
            className: YF()("GreenvilleFarmBasket", {
              WantsGolden: NI(FF)
            }),
            onSelect: () => {
              IF.selectOrder(FF.slot)
            },
            children: [(0, RF.jsx)(EI, {
              state: jI(FF, FF.slot === cF.tracked)
            }), (0, RF.jsx)(gI, {
              needs: FF.needs
            }), (0, RF.jsx)(WI, {
              order: FF,
              inTile: !0
            })]
          }, FF.slot)))
        }), (0, RF.jsx)(vI, {
          view: cF,
          controller: IF
        })]
      })
    }

    function cK(FF) {
      let {
        line: cF,
        selected: IF,
        onSelect: KF
      } = FF;
      const [sF, AF, uF, , iF] = cF, bF = null !== AF;
      return (0, RF.jsxs)(qc, {
        icon: (0, RF.jsx)(mI, {
          item: sF,
          golden: bF
        }),
        name: (0, RF.jsx)(nI, {
          item: sF,
          goldenNameKey: AF
        }),
        selected: IF,
        className: YF()("GreenvilleFarmCrate", {
          Golden: bF,
          Empty: 0 === uF
        }),
        onSelect: KF,
        children: [bF && (0, RF.jsx)(hI, {}), uF > 0 && (0, RF.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", uF]
        }), (0, RF.jsx)(cI, {
          amount: iF,
          inTile: !0
        })]
      })
    }

    function IK(FF) {
      let {
        view: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), sF = [...cF.sellLines, ...cF.goldenLines], AF = sF.some((FF => CI(FF, !1) > 0)), uF = sF.some((FF => CI(FF, !0) > 0));
      return (0, RF.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, RF.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: KF("greenvilleGame:farmBoardPrices")
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, RF.jsx)(Rc.e, {
            disabled: !AF,
            onClick: IF.sellSpare,
            children: KF("greenvilleGame:farmStallSellSurplus")
          }), (0, RF.jsx)(Rc.J, {
            disabled: !uF,
            onClick: IF.sellAll,
            children: KF("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function KK(FF) {
      let {
        line: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), [sF, AF, uF, iF, bF] = cF, oF = null !== AF, rF = CI(cF, !1);
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(mI, {
          item: sF,
          golden: oF
        }),
        name: (0, RF.jsx)(nI, {
          item: sF,
          goldenNameKey: AF
        }),
        badges: oF && (0, RF.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: KF("greenvilleGame:farmBoardGolden")
        }),
        children: [oF && (0, RF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: KF("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, RF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:boardYouHave")
            }), (0, RF.jsx)("dd", {
              children: uF
            })]
          }), iF > 0 && (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:farmBoardKept")
            }), (0, RF.jsx)("dd", {
              children: iF
            })]
          }), (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:farmBoardSpare")
            }), (0, RF.jsx)("dd", {
              children: rF
            })]
          }), (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: KF("greenvilleGame:farmBoardPriceEach")
            }), (0, RF.jsx)("dd", {
              children: (0, RF.jsx)(cI, {
                amount: bF
              })
            })]
          })]
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [rF > 0 && (0, RF.jsx)(Rc.m, {
            onClick: () => {
              IF.sell(sF, oF)
            },
            children: KF("greenvilleGame:farmBoardSell", {
              count: rF
            })
          }), 0 === uF && (0, RF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: KF("greenvilleGame:farmStallNothing")
          }), uF > 0 && 0 === rF && (0, RF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: KF("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function sK(FF) {
      let {
        view: cF,
        produce: IF,
        controller: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), AF = FF => {
        const [cF, sF] = FF;
        return (0, RF.jsx)(cK, {
          line: FF,
          selected: xI(FF, IF),
          onSelect: () => {
            KF.selectProduce({
              item: cF,
              golden: null !== sF
            })
          }
        }, `${cF}|${null!==sF}`)
      };
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsxs)(ac, {
          children: [(0, RF.jsx)(IK, {
            view: cF,
            controller: KF
          }), cF.goldenLines.length > 0 && (0, RF.jsxs)(RF.Fragment, {
            children: [(0, RF.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: sF("greenvilleGame:farmBoardGoldenCrops")
            }), cF.goldenLines.map(AF), (0, RF.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), cF.sellLines.map(AF)]
        }), (0, RF.jsx)(KK, {
          line: aI(cF, IF),
          controller: KF
        })]
      })
    }

    function AK(FF) {
      let {
        controller: cF
      } = FF;
      const IF = (0, SF.g)(yI, cF.getView()),
        {
          t: KF
        } = (0, PF.F)(),
        sF = function(FF) {
          const {
            t: cF
          } = (0, PF.F)();
          return "delivered" === FF.kind ? cF("greenvilleGame:tillieDelivered", {
            order: cF(FF.nameKey),
            gold: FF.gold
          }) : "sold" === FF.kind ? cF("greenvilleGame:tillieSold", {
            count: FF.count,
            gold: FF.gold
          }) : cF("greenvilleGame:tillieGreet")
        }(IF.line),
        AF = IF.selectedProduce;
      if (null === AF) return null;
      const uF = function(FF) {
        return FF.orders.filter((FF => FF.Ib && FF.ready)).length
      }(IF);
      return (0, RF.jsxs)(Cc, {
        open: IF.open,
        onDismiss: cF.dismiss,
        title: KF("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, RF.jsx)(KI, {
          children: (0, RF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: KF("greenvilleGame:farmBoardLevel", {
              level: IF.level
            })
          })
        }),
        tabs: (0, RF.jsx)(xc, {
          tabs: [{
            id: "orders",
            label: KF("greenvilleGame:farmBoardOrdersTab"),
            badge: uF > 0 && (0, RF.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: KF("greenvilleGame:farmBoardReadyCount", {
                count: uF
              })
            })
          }, {
            id: "stall",
            label: KF("greenvilleGame:farmBoardStallTab")
          }],
          selected: IF.tab,
          onSelect: cF.selectTab
        }),
        status: {
          speaker: KF("greenvilleGame:farmTillieName"),
          line: sF
        },
        children: ["orders" === IF.tab && (0, RF.jsx)(FK, {
          view: IF,
          controller: cF
        }), "stall" === IF.tab && (0, RF.jsx)(sK, {
          view: IF,
          produce: AF,
          controller: cF
        })]
      })
    }
    var uK = IF(41505);

    function iK(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(lI, null);
      const {
        t: IF
      } = (0, PF.F)(), KF = cF.getTracker();
      return null === KF ? null : (0, RF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, RF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: IF(KF.nameKey)
        }), (0, RF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: KF.needs.map((FF => {
            let [cF, KF, sF, AF] = FF;
            return (0, RF.jsxs)("li", {
              className: YF()("GreenvilleTrackerRow", {
                Done: AF >= sF,
                Golden: null !== KF
              }),
              children: [(0, RF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, RF.jsx)(BF.c, {
                  itemName: cF,
                  amount: 0
                })
              }), (0, RF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === KF ? (0, uK.e)(IF, cF) : IF(KF)
              }), (0, RF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(AF, sF), "/", sF]
              })]
            }, `${cF}|${KF}`)
          }))
        }), KF.ready && (0, RF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: IF("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const bK = "greenvillePlaceView",
      oK = "greenvilleMoodView";
    class rK {
      constructor(FF, cF) {
        this.publishPlace = FF, this.publishMood = cF, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      OG(FF) {
        const cF = performance.now();
        switch (FF[0]) {
          case "hudMood": {
            const [, IF, KF, sF, AF, uF, iF] = FF;
            return this.mood = {
              energy: IF,
              earningsPercent: KF,
              breakEvenEnergy: sF,
              restedEndsAt: AF > 0 ? cF + AF : 0,
              adBoosted: uF,
              luckPercent: iF
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [cF, IF, KF] = FF;
            this.place = {
              kind: cF,
              place: IF,
              levels: KF
            };
            break
          }
          case "hudJob": {
            const [cF, IF, KF, sF, AF, uF, iF, bF, oF] = FF;
            this.place = {
              kind: cF,
              place: IF,
              job: KF,
              level: sF,
              expInto: AF,
              expNeeded: uF,
              status: null === iF ? null : GK(iF),
              next: null === bF ? null : {
                item: bF[0],
                nameKey: bF[1],
                level: bF[2]
              },
              stats: oF.map((FF => {
                let [cF, IF, KF, sF] = FF;
                return {
                  stat: cF,
                  value: IF,
                  max: KF,
                  boosted: sF
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [IF, KF, sF, AF, uF, iF, bF, oF, rF] = FF;
            this.place = {
              kind: IF,
              houseName: KF,
              ownerName: sF,
              isOwner: AF,
              visitorsAllowed: uF,
              pvp: iF,
              parkour: bF,
              runStartedAt: oF < 0 ? null : this.getRunStart(cF - oF),
              bestTimes: rF.map((FF => {
                let [cF, IF] = FF;
                return {
                  playerName: cF,
                  seconds: IF
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [cF, IF, KF] = FF;
            this.place = {
              kind: cF,
              eliminations: IF,
              wins: KF
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(FF) {
        var cF;
        const IF = "hudHome" === (null === (cF = this.place) || void 0 === cF ? void 0 : cF.kind) ? this.place.runStartedAt : null;
        return null !== IF && Math.abs(IF - FF) < 500 ? IF : FF
      }
    }

    function GK(FF) {
      switch (FF[0]) {
        case "hudTier":
          return {
            kind: FF[0], tierKey: FF[1], locked: FF[2]
          };
        case "hudBay":
          return {
            kind: FF[0], materialKey: FF[1], objectKey: FF[2], percent: FF[3]
          };
        case "hudBayEmpty":
          return {
            kind: FF[0]
          };
        case "hudFarmTier":
          return {
            kind: FF[0], goldenPercent: FF[1]
          }
      }
    }
    var kK = IF(5187),
      QK = IF(1307),
      YK = IF(1191),
      zK = IF(39656),
      BK = IF(1460),
      JK = IF(879);
    const SK = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"d":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      VK = JK.g.qG,
      tK = 1e3 * VK,
      RK = VK,
      pK = RK + 2 * VK,
      fK = 4 * pK + RK;

    function MK(FF, cF, IF) {
      return cF >= FF.x0 && cF <= FF.x1 && IF >= FF.z0 && IF <= FF.z1
    }
    const eK = SK.d,
      DK = Object.fromEntries(Object.entries(SK.b).map((FF => {
        let [cF, {
          name: IF
        }] = FF;
        return [cF, IF]
      })));

    function LK(FF, cF) {
      return [tK + RK + FF * pK, tK + RK + cF * pK]
    }

    function CK() {
      const FF = [];
      eK.forEach(((cF, IF) => {
        cF.forEach(((cF, KF) => {
          if ("residential" !== cF.kind) return;
          const [sF, AF] = LK(KF, IF);
          for (const [IF, uF, iF] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) FF.push({
            chunk: [sF / VK + IF, 0, AF / VK + uF],
            facing: iF,
            neighbourhood: cF.name
          })
        }))
      }));
      const cF = tK + fK / 2,
        IF = FF => {
          let {
            chunk: IF
          } = FF;
          return Math.hypot(IF[0] * VK + VK / 2 - cF, IF[2] * VK + VK / 2 - cF)
        };
      return FF.sort(((FF, cF) => IF(FF) - IF(cF)))
    }
    const xK = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      aK = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function qK(FF, cF) {
      switch (cF) {
        case "quarry":
          return DK.quarry;
        case "demolitionYard":
          return DK.industry;
        case "marketStreet":
          return DK.market;
        case "farm":
          return DK.farm;
        case "lumberMill":
          return DK.lumberMill;
        case "supermarket":
          return FF("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return FF(`greenvilleGame:${cF}`)
      }
    }

    function PK(FF) {
      let {
        controller: cF,
        children: IF
      } = FF;
      (0, SF.g)(bK, null);
      const [KF, AF] = (0, sF.useState)(null), [uF, iF] = (0, sF.useState)(null);
      (0, kK.i)(uF, ".RightElements"),
      function(FF) {
        const cF = (0, zK.f)(zF.s),
          IF = (0, YK.s)(QK.h);
        (0, sF.useLayoutEffect)((() => {
          if (!FF || null === cF || !IF) return;
          const KF = new ResizeObserver((() => {
            FF.style.setProperty("--greenville-top-bar-below", `${Math.ceil(cF-FF.getBoundingClientRect().top)}px`)
          }));
          return KF.observe(FF, {
            box: "border-box"
          }), () => {
            KF.disconnect(), FF.style.removeProperty("--greenville-top-bar-below")
          }
        }), [FF, cF, IF])
      }(KF);
      const bF = cF.getPlace(),
        oF = "hudTown" === (null === bF || void 0 === bF ? void 0 : bF.kind) ? bF : null;
      return (0, RF.jsx)(zF.i, {
        placement: "topRight",
        children: (0, RF.jsx)("div", {
          ref: AF,
          className: "GreenvilleHudColumn",
          children: (0, RF.jsxs)("div", {
            ref: iF,
            className: "GreenvilleHudColumnStack",
            children: [IF, oF && (0, RF.jsx)(dK, {
              levels: oF.levels
            }), "hudJob" === (null === bF || void 0 === bF ? void 0 : bF.kind) && (0, RF.jsx)(XK, {
              job: bF
            }), "hudHome" === (null === bF || void 0 === bF ? void 0 : bF.kind) && bF.bestTimes.length > 0 && (0, RF.jsx)(yK, {
              home: bF
            }), "hudSpleef" === (null === bF || void 0 === bF ? void 0 : bF.kind) && (0, RF.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, RF.jsx)(TK, {
                rows: [
                  ["greenvilleGame:spleefEliminations", bF.eliminations],
                  ["greenvilleGame:spleefWins", bF.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function TK(FF) {
      let {
        rows: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return (0, RF.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: cF.map((FF => {
          let [cF, KF] = FF;
          return (0, RF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: IF(cF)
            }), (0, RF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, Fc.e)(KF)
            })]
          }, cF)
        }))
      })
    }

    function dK(FF) {
      let {
        levels: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return (0, RF.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, RF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: IF("greenvilleGame:jobs")
        }), (0, RF.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: KF.map(((FF, KF) => {
            const sF = cF[KF],
              AF = IF(`greenvilleGame:${FF}`);
            return (0, RF.jsxs)("li", {
              className: YF()("GreenvilleJobsStripJob", {
                Max: sF >= 50
              }),
              "aria-label": IF("greenvilleGame:jobLevel", {
                job: AF,
                level: sF
              }),
              children: [(0, RF.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, RF.jsx)(BF.c, {
                  itemName: xK[FF],
                  amount: 0
                })
              }), (0, RF.jsx)("span", {
                className: "GreenvilleJobsStripName",
                "aria-hidden": "true",
                children: AF
              }), (0, RF.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: IF("greenvilleGame:levelShort", {
                  level: sF
                })
              })]
            }, FF)
          }))
        })]
      })
    }

    function XK(FF) {
      let {
        job: {
          stats: cF,
          next: IF
        }
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)(RF.Fragment, {
        children: [cF.length > 0 && (0, RF.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, RF.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: cF.map((FF => {
              let {
                stat: cF,
                value: IF,
                max: sF,
                boosted: AF
              } = FF;
              return (0, RF.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, RF.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: KF(aK[cF])
                }), (0, RF.jsxs)("span", {
                  className: YF()("GreenvilleTrackerValue", {
                    Boosted: AF
                  }),
                  children: [(0, Fc.e)(IF), null !== sF && `/${(0,Fc.e)(sF)}`]
                })]
              }, cF)
            }))
          })
        }), null !== IF && (0, RF.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: KF("greenvilleGame:nextUnlock")
          }), (0, RF.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, RF.jsx)(BF.c, {
                itemName: IF.item,
                amount: 0
              })
            }), (0, RF.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, RF.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: KF(IF.nameKey)
              }), (0, RF.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: KF("greenvilleGame:unlockAtLevel", {
                  level: IF.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function yK(FF) {
      let {
        home: cF
      } = FF;
      const {
        t: IF,
        selectedLanguage: KF
      } = (0, PF.F)(), sF = (0, FI.h)("hiddenPlayerNames");
      return (0, RF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, RF.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, RF.jsx)(tc.b, {
            name: "trophy"
          }), IF("greenvilleGame:parkourBestTimes")]
        }), (0, RF.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: cF.bestTimes.slice(0, 3).map(((FF, cF) => {
            let {
              playerName: AF,
              seconds: uF
            } = FF;
            return (0, RF.jsxs)("li", {
              className: YF()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === cF
              }),
              children: [(0, RF.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: cF + 1
              }), (0, RF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, BK.g)(AF, sF)
              }), (0, RF.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: IF("greenvilleGame:parkourTime", {
                  seconds: uF.toLocaleString(KF.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${cF}|${AF}`)
          }))
        })]
      })
    }
    const lK = "greenvilleLevelUpsView";
    class HK {
      constructor(FF) {
        this.publishReveals = FF, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = FF => {
          var cF, IF;
          this.dispose(), this.heldAfterToken = null !== (cF = null === (IF = this.reveals[0]) || void 0 === IF ? void 0 : IF.token) && void 0 !== cF ? cF : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), FF)
        }, this.celebrate = (FF, cF) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: FF,
            gold: cF,
            token: ++this.token
          }])
        }, this.revealed = FF => {
          this.setReveals(this.reveals.filter((cF => cF.token !== FF)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((FF => FF.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      OG(FF) {
        const [cF, IF, KF] = FF;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: cF,
          level: IF,
          unlocks: KF.map((FF => {
            let [cF, IF, KF] = FF;
            return {
              item: cF,
              nameKey: IF,
              level: KF
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(FF) {
        this.reveals = FF, this.publishReveals(this.getReveals())
      }
    }
    const OK = [{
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
      UK = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      hK = Array.from({
        length: 16
      }, ((FF, cF) => ({
        "--angle": 360 * cF / 16 + cF % 3 * 7 + "deg",
        "--distance": 5 + cF % 4 * 1.2 + "rem",
        "--delay": cF % 5 * 30 + "ms"
      })));

    function mK(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(lK, null);
      const IF = cF.getReveals();
      return 0 === IF.length ? null : (0, xF.createPortal)((0, RF.jsx)(nK, {
        reveal: IF[0],
        onDone: cF.revealed
      }, IF[0].token), document.body)
    }

    function nK(FF) {
      let {
        reveal: cF,
        onDone: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), AF = (0, sF.useRef)(null), uF = "levelUp" === cF.kind ? cF.unlocks : [], iF = 0 === uF.length ? 2600 : 4200;
      return (0, sF.useLayoutEffect)((() => {
        const FF = document.querySelector(".GreenvilleTopBar");
        FF && AF.current.style.setProperty("--top-bar-bottom", `${FF.getBoundingClientRect().bottom}px`)
      }), []), (0, sF.useEffect)((() => {
        const FF = AF.current.animate(OK, {
          duration: iF,
          fill: "both"
        });
        return FF.onfinish = () => {
          IF(cF.token)
        }, () => {
          FF.onfinish = null, FF.cancel()
        }
      }), [cF, iF, IF]), (0, RF.jsxs)("div", {
        ref: AF,
        className: YF()("GreenvilleLevelUpReveal", {
          Plain: 0 === uF.length
        }),
        style: {
          "--reveal-ms": `${iF}ms`,
          "--unlock-count": uF.length
        },
        role: "status",
        children: [uF.length > 0 && (0, RF.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, RF.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, RF.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, RF.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, RF.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: hK.map(((FF, cF) => (0, RF.jsx)("span", {
                style: FF
              }, cF)))
            }), (0, RF.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: uF.map((FF => (0, RF.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, RF.jsx)(BF.c, {
                  itemName: FF.item,
                  amount: 0
                })
              }, `${FF.level}|${FF.nameKey}`)))
            })]
          })
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === cF.kind && (0, RF.jsx)(ZK, {
            levelUp: cF
          }), "celebration" === cF.kind && (0, RF.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: KF(UK[cF.celebration], {
              gold: (0, Fc.e)(cF.gold)
            })
          })]
        })]
      })
    }

    function ZK(FF) {
      let {
        levelUp: {
          job: cF,
          level: IF,
          unlocks: KF
        }
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), AF = sF(`greenvilleGame:${cF}`);
      return (0, RF.jsxs)(RF.Fragment, {
        children: [KF.length > 0 && (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sF("greenvilleGame:levelUpUnlockHeading", {
              job: AF,
              level: 1 === KF.length ? KF[0].level : IF
            })
          }), (0, RF.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: KF.map((FF => (0, RF.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: sF(FF.nameKey)
            }, `${FF.level}|${FF.nameKey}`)))
          })]
        }), 0 === KF.length && (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: sF("greenvilleGame:levelUpHeading")
          }), (0, RF.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: sF("greenvilleGame:jobLevel", {
              job: AF,
              level: IF
            })
          })]
        })]
      })
    }
    const jK = "greenvilleMarketView";

    function NK(FF) {
      return FF.map((FF => {
        let [cF, IF, KF, sF, AF, uF] = FF;
        return {
          key: `${cF}|${IF}|${KF}|${sF}|${AF}`,
          icon: cF,
          target: [IF, KF, sF],
          item: AF,
          label: uF
        }
      }))
    }

    function wK(FF, cF) {
      return cF > 0 ? FF + cF : 0
    }
    class EK {
      constructor(FF) {
        this.YG = FF, this.view = null
      }
      getView() {
        return this.view
      }
      OG(FF) {
        const cF = performance.now();
        switch (FF[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketPick": {
            const [IF, KF, sF, AF, uF, iF] = FF;
            this.view = {
              job: {
                kind: IF,
                goods: KF,
                shelves: AF,
                speedyEndsAt: wK(cF, uF),
                onTimeEndsAt: wK(cF, iF)
              },
              waypoints: NK(sF)
            };
            break
          }
          case "marketStock": {
            const [IF, KF, sF, AF, uF] = FF;
            this.view = {
              job: {
                kind: IF,
                goods: KF,
                shelves: [],
                speedyEndsAt: wK(cF, AF),
                onTimeEndsAt: wK(cF, uF)
              },
              waypoints: NK(sF)
            };
            break
          }
          case "marketDeliver": {
            const [IF, KF, sF, AF, uF, iF] = FF;
            this.view = {
              job: {
                kind: IF,
                parcelsLeft: KF,
                delivered: sF,
                gold: AF,
                endsAt: cF + iF
              },
              waypoints: NK(uF)
            };
            break
          }
        }
        this.YG(this.view)
      }
    }
    var gK = IF(39684);
    const WK = [{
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

    function vK(FF) {
      var cF;
      let {
        controller: IF
      } = FF;
      (0, SF.g)(jK, null);
      const KF = null === (cF = IF.getView()) || void 0 === cF ? void 0 : cF.job;
      return "marketDeliver" !== (null === KF || void 0 === KF ? void 0 : KF.kind) ? null : (0, RF.jsx)(zF.i, {
        placement: "topCentre",
        children: (0, RF.jsx)(Fs, {
          endsAt: KF.endsAt,
          delivered: KF.delivered
        })
      })
    }

    function Fs(FF) {
      let {
        endsAt: cF,
        delivered: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), AF = (0, gK.f)(cF), uF = (0, sF.useRef)(null), iF = (0, sF.useRef)(null), bF = (0, sF.useRef)({
        endsAt: cF,
        delivered: IF
      }), [oF, GF] = (0, sF.useState)(null);
      return (0, sF.useLayoutEffect)((() => {
        const FF = IF > bF.current.delivered ? Math.round((cF - bF.current.endsAt) / 1e3) : 0;
        var KF;
        (bF.current = {
          endsAt: cF,
          delivered: IF
        }, FF <= 0) || (GF((cF => {
          var IF;
          return {
            seconds: FF,
            token: (null !== (IF = null === cF || void 0 === cF ? void 0 : cF.token) && void 0 !== IF ? IF : 0) + 1
          }
        })), (0, rF.b)() || (null === (KF = iF.current) || void 0 === KF || KF.cancel(), iF.current = uF.current.animate(WK, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [cF, IF]), (0, sF.useEffect)((() => () => {
        var FF;
        null === (FF = iF.current) || void 0 === FF || FF.cancel()
      }), []), (0, RF.jsxs)("div", {
        className: YF()("GreenvilleMarketCountdown Market", {
          Urgent: AF < 10
        }),
        role: "timer",
        children: [(0, RF.jsx)("div", {
          ref: uF,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: (0, gK.d)(AF)
        }), null !== oF && (0, RF.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            GF(null)
          },
          children: KF("greenvilleGame:marketCountdownAdded", {
            seconds: oF.seconds
          })
        }, oF.token)]
      })
    }

    function cs(FF) {
      var cF;
      let {
        controller: IF
      } = FF;
      (0, SF.g)(jK, null);
      const KF = null === (cF = IF.getView()) || void 0 === cF ? void 0 : cF.job;
      return KF ? (0, RF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === KF.kind && (0, RF.jsx)(ss, {
          shift: KF
        }), "marketDeliver" !== KF.kind && (0, RF.jsx)(Is, {
          task: KF
        })]
      }) : null
    }

    function Is(FF) {
      let {
        task: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)(), KF = "marketPick" === cF.kind && cF.goods.every((FF => {
        let [, cF] = FF;
        return 0 === cF
      }));
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: IF("marketPick" === cF.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, RF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: cF.goods.map((FF => {
            let [cF, KF, sF] = FF;
            return (0, RF.jsxs)("li", {
              className: YF()("GreenvilleTrackerRow", {
                Done: 0 === KF
              }),
              children: [(0, RF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, RF.jsx)(BF.c, {
                  itemName: cF,
                  amount: 0
                })
              }), (0, RF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, uK.e)(IF, cF)
              }), (0, RF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [sF - KF, "/", sF]
              })]
            }, cF)
          }))
        }), KF && (0, RF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: IF("greenvilleGame:marketPanelReturn")
        }), (0, RF.jsx)(Ks, {
          speedyEndsAt: cF.speedyEndsAt,
          onTimeEndsAt: cF.onTimeEndsAt
        })]
      })
    }

    function Ks(FF) {
      let {
        speedyEndsAt: cF,
        onTimeEndsAt: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), sF = (0, gK.f)(cF), AF = (0, gK.f)(IF);
      return sF > 0 ? (0, RF.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: KF("greenvilleGame:marketPanelSpeedy", {
          seconds: sF
        })
      }) : AF > 0 ? (0, RF.jsx)("div", {
        className: "GreenvilleTrackerTip OnTime",
        children: KF("greenvilleGame:marketPanelOnTime", {
          seconds: AF
        })
      }) : null
    }

    function ss(FF) {
      let {
        shift: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: IF("greenvilleGame:marketPanelDeliveries")
        }), (0, RF.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, RF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: IF("greenvilleGame:marketPanelParcels")
            }), (0, RF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: cF.parcelsLeft
            })]
          }), (0, RF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: IF("greenvilleGame:marketPanelDelivered")
            }), (0, RF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: cF.delivered
            })]
          }), (0, RF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: IF("greenvilleGame:marketPanelEarned")
            }), (0, RF.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, RF.jsx)(BF.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, RF.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, Fc.e)(cF.gold)
            })]
          })]
        }), 0 === cF.parcelsLeft && (0, RF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: IF("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    var As = IF(41536);
    const us = [1, .8, .2],
      is = .02,
      bs = [];
    class os {
      constructor(FF, cF) {
        this.api = FF, this.market = cF, this.shelves = bs, this.goods = new Map
      }
      frame() {
        var FF;
        const cF = null === (FF = this.market.getView()) || void 0 === FF ? void 0 : FF.job,
          IF = "marketPick" === (null === cF || void 0 === cF ? void 0 : cF.kind) ? cF.shelves : bs;
        if (IF !== this.shelves) {
          this.shelves = IF;
          for (const [FF, cF] of this.goods) {
            IF.some((cF => {
              let [IF] = cF;
              return IF === FF
            })) || (this.disposeMeshes(cF), this.goods.delete(FF))
          }
          for (const [FF, cF] of IF) this.goods.has(FF) || this.goods.set(FF, [this.buildMesh(cF, !1), this.buildMesh(cF, !0)])
        }
      }
      dispose() {
        for (const FF of this.goods.values()) this.disposeMeshes(FF);
        this.goods.clear(), this.shelves = bs
      }
      buildMesh(FF, cF) {
        const IF = [FF[0], FF[1], FF[2]],
          KF = [],
          sF = [];
        for (let AF = 0; AF < FF.length; AF += 6) {
          const uF = [FF[AF] - IF[0] - is, FF[AF + 1] - IF[1] - is, FF[AF + 2] - IF[2] - is],
            iF = [FF[AF + 3] - IF[0] + is, FF[AF + 4] - IF[1] + is, FF[AF + 5] - IF[2] + is],
            bF = [iF[0] - uF[0], iF[1] - uF[1], iF[2] - uF[2]],
            oF = [(uF[0] + iF[0]) / 2, (uF[1] + iF[1]) / 2, (uF[2] + iF[2]) / 2];
          cF ? (0, As.c)(KF, sF, oF, bF, .06) : (0, As.g)(KF, sF, oF, bF)
        }
        return this.api.createGameMesh({
          positions: KF,
          indices: sF
        }, {
          rgb: us,
          alpha: cF ? .85 : .14
        }, IF)
      }
      disposeMeshes(FF) {
        for (const cF of FF) this.api.disposeGameMesh(cF)
      }
    }
    const rs = {
        marketShelf: "cart-shopping",
        marketHouse: "house",
        marketDepot: "truck"
      },
      Gs = {
        marketShelf: "shelf",
        marketHouse: "house",
        marketDepot: "plain"
      };

    function ks(FF) {
      let {
        market: cF,
        markers: IF
      } = FF;
      (0, SF.g)(jK, null);
      const KF = cF.getView();
      if (null === KF || void 0 === KF || !KF.waypoints.length) return null;
      const {
        job: sF,
        waypoints: AF
      } = KF, uF = "marketDeliver" === sF.kind ? [] : sF.goods;
      return (0, RF.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: AF.map((FF => {
          var cF, KF;
          return (0, RF.jsx)(Qs, {
            waypoint: FF,
            left: null !== (cF = null === (KF = uF.find((cF => {
              let [IF] = cF;
              return IF === FF.item
            }))) || void 0 === KF ? void 0 : KF[1]) && void 0 !== cF ? cF : null,
            bind: IF.waypoints.bindMarker(FF.key)
          }, FF.key)
        }))
      })
    }

    function Qs(FF) {
      let {
        waypoint: {
          icon: cF,
          item: IF,
          label: KF
        },
        left: sF,
        bind: AF
      } = FF;
      return (0, RF.jsxs)(Ys, {
        bind: AF,
        look: Gs[cF],
        label: KF,
        children: [null !== IF && (0, RF.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, RF.jsx)(BF.c, {
            itemName: IF,
            amount: 0
          })
        }), null !== sF && (0, RF.jsxs)("span", {
          className: "GreenvilleMarketWaypointCount SmallTextBold",
          children: ["\xd7", sF]
        }), null === IF && (0, RF.jsx)(tc.b, {
          name: rs[cF]
        })]
      })
    }

    function Ys(FF) {
      let {
        bind: cF,
        look: IF,
        label: KF,
        extra: sF,
        children: AF
      } = FF;
      return (0, RF.jsxs)("div", {
        ref: cF,
        className: YF()("GreenvilleMarketWaypoint", {
          House: "house" === IF,
          Shelf: "shelf" === IF
        }),
        children: ["house" === IF && (0, RF.jsx)(zs, {}), (0, RF.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: AF
        }), sF, (0, RF.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== KF && (0, RF.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: KF
          }), (0, RF.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function zs() {
      const FF = (0, sF.useRef)(null);
      return (0, UI.e)(FF), (0, RF.jsx)("span", {
        ref: FF,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Bs = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class Ss {
      constructor(FF) {
        this.market = FF, this.waypoints = new oF.c(Bs, "greenvilleGame:marketDistance")
      }
      frame(FF, cF) {
        this.waypoints.setRender(FF);
        const IF = this.market.getView();
        if (IF && this.waypoints.hasMarkers())
          for (const {
              key: KF,
              icon: sF,
              target: AF
            }
            of IF.waypoints) {
            const [FF, uF, iF] = AF;
            if (this.waypoints.update(KF, FF, uF + 1, iF, cF), "marketShelf" === sF && "marketPick" === IF.job.kind) {
              const IF = null !== cF && Math.hypot(FF - cF[0], iF - cF[2]) < 6;
              this.waypoints.toggleClass(KF, "Near", IF)
            }
          }
      }
    }
    const Vs = "greenvilleMapView",
      ts = {
        open: !1
      };
    class Rs extends Bc {
      constructor(FF, cF, IF) {
        super(ts, FF, cF), this.nav = IF, this.open = () => {
          this.show({
            open: !0
          })
        }
      }
      dropPresses() {}
      set(FF) {
        super.set(FF), this.nav.setFullMapOpen(FF.open)
      }
    }
    var ps = IF(41677),
      fs = IF(41669);
    const Ms = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function es(FF, cF) {
      return cF.map(((cF, IF) => {
        const KF = cF.lastIndexOf(" "),
          sF = cF.slice(KF + 1);
        let AF = Ms[sF];
        return void 0 === AF && (console.warn(`Greenville street "${cF}" has no suffix abbreviation`), AF = sF), {
          axis: FF,
          line: IF,
          name: cF,
          shortName: cF.slice(0, KF),
          suffix: AF
        }
      }))
    }
    const Ds = {
        eastWest: es("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: es("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      Ls = {
        kind: "outside"
      };

    function Cs(FF, cF, IF) {
      return 100 * (FF + 1) + cF + (IF ? 1 : 0)
    }

    function xs(FF, cF, IF, KF) {
      return {
        x0: tK + FF,
        z0: tK + cF,
        x1: tK + FF + IF - 1,
        z1: tK + cF + KF - 1
      }
    }
    let as = null;

    function qs(FF, cF, IF, KF) {
      if (KF && "outside" !== KF.kind) {
        const {
          box: IF
        } = KF;
        if (!MK(IF, FF, cF) && MK({
            x0: IF.x0 - 2,
            z0: IF.z0 - 2,
            x1: IF.x1 + 2,
            z1: IF.z1 + 2
          }, FF, cF)) return KF
      }
      return function(FF, cF, IF) {
        const {
          eastWest: KF,
          northSouth: sF
        } = Ds;
        switch (FF.kind) {
          case "outside":
            return Ls;
          case "street": {
            const cF = FF.segment * pK + RK,
              IF = FF.line * pK;
            return {
              kind: "street",
              box: "eastWest" === FF.axis ? xs(cF, IF, pK - RK, RK) : xs(IF, cF, RK, pK - RK),
              street: Ds[FF.axis][FF.line],
              block: 100 * (FF.segment + 1)
            }
          }
          case "junction": {
            const AF = xs(FF.column * pK, FF.row * pK, RK, RK),
              uF = [KF[FF.row], sF[FF.column]],
              iF = "street" === (null === IF || void 0 === IF ? void 0 : IF.kind) ? IF.street : "junction" === (null === IF || void 0 === IF ? void 0 : IF.kind) ? IF.along : null,
              bF = iF && uF.includes(iF) ? iF : Math.abs(Math.sin(cF)) > Math.abs(Math.cos(cF)) ? uF[0] : uF[1];
            return {
              kind: "junction",
              box: AF,
              along: bF,
              cross: bF === uF[0] ? uF[1] : uF[0]
            }
          }
          case "plot": {
            const cF = FF.column * pK + RK + FF.dx * RK,
              IF = FF.row * pK + RK + FF.dz * RK,
              sF = 0 === FF.dz;
            return {
              kind: "plot",
              box: xs(cF, IF, RK, RK),
              plotId: (AF = (tK + cF) / RK, uF = (tK + IF) / RK, as || (as = new Map(CK().map(((FF, cF) => {
                let {
                  chunk: IF
                } = FF;
                return [`${IF[0]},${IF[2]}`, cF + 1]
              })))), as.get(`${AF},${uF}`)),
              number: Cs(FF.column, 0 === FF.dx ? 30 : 70, sF),
              street: KF[sF ? FF.row : FF.row + 1],
              neighbourhood: FF.neighbourhood
            }
          }
          case "tile": {
            const {
              column: cF,
              row: IF,
              district: sF
            } = FF;
            return {
              kind: "tile",
              box: xs(cF * pK + RK, IF * pK + RK, pK - RK, pK - RK),
              district: sF,
              number: Cs(cF, 50, !0),
              street: KF[IF]
            }
          }
        }
        var AF, uF
      }(function(FF, cF) {
        const IF = FF - tK,
          KF = cF - tK;
        if (IF < 0 || KF < 0 || IF >= fK || KF >= fK) return {
          kind: "outside"
        };
        const sF = Math.floor(IF / pK),
          AF = Math.floor(KF / pK),
          uF = IF - sF * pK - RK,
          iF = KF - AF * pK - RK;
        if (uF < 0 && iF < 0) return {
          kind: "junction",
          column: sF,
          row: AF
        };
        if (iF < 0) return {
          kind: "street",
          axis: "eastWest",
          line: AF,
          segment: sF
        };
        if (uF < 0) return {
          kind: "street",
          axis: "northSouth",
          line: sF,
          segment: AF
        };
        const bF = eK[AF][sF];
        return "residential" === bF.kind ? {
          kind: "plot",
          column: sF,
          row: AF,
          dx: Math.floor(uF / RK),
          dz: Math.floor(iF / RK),
          neighbourhood: bF.name
        } : {
          kind: "tile",
          column: sF,
          row: AF,
          district: bF.district
        }
      }(FF, cF), IF, KF)
    }

    function Ps(FF) {
      switch (FF.kind) {
        case "outside":
          return "outside";
        case "junction":
          return `junction|${FF.along.name}|${FF.cross.name}`;
        case "plot":
        case "tile":
          return `${FF.kind}|${FF.number}|${FF.street.name}`;
        case "street":
          return `street|${FF.block}|${FF.street.name}`
      }
    }
    const Ts = JK.g.qG,
      ds = {
        origin: tK,
        size: fK,
        LK: -2 * Ts,
        CK: 4 * Ts
      },
      Xs = new Set(["quarry", "industry"]);
    const ys = {
        origin: 1562 * Ts,
        size: 13 * Ts,
        LK: 0,
        CK: 5 * Ts
      },
      ls = IF.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Hs = IF(41584),
      Os = IF(41675),
      Us = IF(42599),
      hs = IF(42597),
      ms = IF(907);
    const ns = JK.g.qG;
    class Zs {
      constructor(FF, cF, IF) {
        this.api = FF, this.map = cF, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(ns, ns), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.lY = !1, this.ids = new Uint16Array(ns * ns), this.tops = new Int32Array(ns * ns), this.edgeIds = new Uint16Array(ns), this.edgeTops = new Int32Array(ns), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = FF => {
          this.cancelIdle = null;
          let cF = !1;
          const IF = performance.now();
          let KF = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const sF of this.order) {
              if (!this.readVersions(sF)) continue;
              const AF = !FF.didTimeout && FF.timeRemaining() < 2;
              if (!KF && (AF || performance.now() - IF > 6)) {
                cF = !0;
                break
              }
              KF = !1, this.versions.set(this.current, sF * this.layers), this.paint(sF % this.columns, Math.floor(sF / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(cF ? 0 : 500)
        };
        const {
          origin: KF,
          size: sF,
          LK: AF,
          CK: uF
        } = cF.area;
        this.columns = sF / ns, this.lowestLayer = AF / ns, this.layers = (uF - AF) / ns, this.plots = new Set(IF.map((FF => {
          let {
            chunkX: cF,
            chunkZ: IF
          } = FF;
          return IF * this.columns + cF
        }))), this.heights = new Int32Array(sF * sF).fill(Us.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = sF, this.canvas.height = sF, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== IF.length ? (this.focusOn(KF + sF / 2, KF + sF / 2), Promise.all([(0, hs.b)(), this.drawBakedMap()]).then((FF => {
          let [cF] = FF;
          this.colours = {
            lookup: cF,
            drawn: cF.getDrawnIds()
          }
        }), (FF => {
          console.error("Greenville map: block colours failed to load", FF)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(FF) {
        this.host = FF, null === FF || void 0 === FF || FF.replaceChildren(this.canvas)
      }
      focusOn(FF, cF) {
        const {
          columns: IF
        } = this, {
          origin: KF
        } = this.map.area, sF = Math.min(IF - 1, Math.max(0, Math.floor((FF - KF) / ns))), AF = Math.min(IF - 1, Math.max(0, Math.floor((cF - KF) / ns)));
        sF === this.focus.column && AF === this.focus.row || (this.focus = {
          column: sF,
          row: AF
        }, this.order = [...this.plots].sort(((FF, cF) => Math.hypot(FF % IF - sF, Math.floor(FF / IF) - AF) - Math.hypot(cF % IF - sF, Math.floor(cF / IF) - AF))))
      }
      forget(FF, cF) {
        const IF = cF * this.columns + FF;
        this.stale[IF] = 1, this.versions.fill(NaN, IF * this.layers, (IF + 1) * this.layers)
      }
      dispose() {
        var FF, cF;
        null !== this.timer && clearTimeout(this.timer), null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.host = null, this.lY = !0, null === (cF = this.baked) || void 0 === cF || cF.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const FF = await fetch(this.map.imageUrl);
          if (!FF.ok) throw new Error(`HTTP ${FF.status}`);
          const cF = await createImageBitmap(await FF.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.lY) return void cF.close();
          this.baked = cF, this.context.drawImage(cF, 0, 0)
        } catch (FF) {
          console.error("Greenville map: the baked map failed to load", FF)
        }
      }
      schedule(FF) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, ms.e)(this.pass, {
            timeoutMs: 1e3
          })
        }), FF)
      }
      readVersions(FF) {
        const {
          origin: cF
        } = this.map.area, IF = cF / ns + FF % this.columns, KF = cF / ns + Math.floor(FF / this.columns);
        let sF = !1;
        for (let uF = 0; uF < this.layers; uF++) {
          var AF;
          const cF = null !== (AF = this.api.getChunkVersion(IF, this.lowestLayer + uF, KF)) && void 0 !== AF ? AF : 0;
          this.current[uF] = cF, sF ||= cF !== this.versions[FF * this.layers + uF]
        }
        return sF
      }
      repaintIfPainted(FF, cF) {
        const IF = cF * this.columns + FF;
        FF < this.columns && cF < this.columns && 1 === this.painted[IF] && this.versions.fill(NaN, IF * this.layers, (IF + 1) * this.layers)
      }
      storeHeights(FF, cF) {
        const {
          size: IF
        } = this.map.area;
        let KF = !1,
          sF = !1;
        for (let AF = 0; AF < this.ids.length; AF++) {
          const uF = AF % ns,
            iF = Math.floor(AF / ns),
            bF = (cF * ns + iF) * IF + FF * ns + uF,
            oF = 0 === this.ids[AF] ? Us.f : this.tops[AF];
          this.heights[bF] !== oF && (KF ||= uF === ns - 1, sF ||= iF === ns - 1, this.heights[bF] = oF)
        }
        KF && this.repaintIfPainted(FF + 1, cF), sF && this.repaintIfPainted(FF, cF + 1)
      }
      readEdgeHeights(FF, cF, IF, KF, sF) {
        const {
          origin: AF,
          size: uF,
          LK: iF,
          CK: bF
        } = this.map.area;
        this.api.readColumnTops(FF, cF, IF, KF, iF, bF, sF, this.edgeIds, this.edgeTops);
        const oF = IF - FF;
        for (let rF = 0; rF < ns; rF++) {
          const IF = (cF - AF + Math.floor(rF / oF)) * uF + FF - AF + rF % oF;
          this.heights[IF] = 0 === this.edgeIds[rF] ? Us.f : this.edgeTops[rF]
        }
      }
      paint(FF, cF, IF, KF) {
        const {
          origin: sF,
          size: AF,
          LK: uF,
          CK: iF
        } = this.map.area, bF = cF * this.columns + FF, oF = 1 === this.stale[bF];
        this.stale[bF] = 0;
        const rF = sF + FF * ns,
          GF = sF + cF * ns,
          kF = AF - (FF + 1) * ns,
          {
            ids: QF,
            tops: YF,
            heights: zF
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(oF && (this.context.clearRect(kF, cF * ns, ns, ns), this.baked && this.context.drawImage(this.baked, kF, cF * ns, ns, ns, kF, cF * ns, ns, ns), QF.fill(0), this.storeHeights(FF, cF)));
        this.painted[bF] = 1, this.api.readColumnTops(rF, GF, rF + ns, GF + ns, uF, iF, KF, QF, YF), this.storeHeights(FF, cF), this.plots.has(bF - 1) || this.readEdgeHeights(rF - 1, GF, rF, GF + ns, KF), this.plots.has(bF - this.columns) || this.readEdgeHeights(rF, GF - 1, rF + ns, GF, KF);
        const BF = this.image.data;
        for (let JF = 0; JF < ns; JF++)
          for (let KF = 0; KF < ns; KF++) {
            const sF = 4 * (JF * ns + ns - 1 - KF),
              uF = QF[JF * ns + KF];
            if (0 === uF) {
              BF[sF + 3] = 0;
              continue
            }
            const iF = FF * ns + KF,
              bF = cF * ns + JF;
            IF.drawPixel(BF, sF, uF, YF[JF * ns + KF], zF[(bF - 1) * AF + iF], zF[bF * AF + iF - 1])
          }
        this.context.putImageData(this.image, kF, cF * ns)
      }
    }
    const Ns = 5 * Math.PI / 180,
      ws = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Es {
      constructor(FF) {
        this.onTerrainHost = FF, this.terrainHost = null, this.NG = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...ws
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = FF => {
          this.terrainHost = FF, this.onTerrainHost()
        }, this.mountWorld = FF => {
          var cF;
          this.NG = FF, this.written = {
            ...ws
          }, null === (cF = this.worldResize) || void 0 === cF || cF.disconnect(), this.worldResize = null, FF && (this.worldResize = new ResizeObserver((FF => {
            let [cF] = FF;
            this.worldPx = {
              width: cF.contentRect.width,
              height: cF.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(FF))
        }, this.mountArrow = FF => {
          var cF;
          this.arrowTrack = FF, this.arrow = null !== (cF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".GreenvilleNavArrow")) && void 0 !== cF ? cF : null, this.written = {
            ...ws
          }
        }, this.mountGoal = FF => {
          this.goalTrack = FF, FF && (FF.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(FF) {
        this.goal = FF, this.goalTrack && (this.goalTrack.hidden = null === FF), this.written.left = NaN
      }
      write(FF, cF, IF, KF, sF, AF, uF) {
        const {
          NG: iF,
          arrowTrack: bF,
          arrow: oF,
          written: rF
        } = this;
        if (!iF || !bF || !oF) return;
        const GF = Math.abs(Math.atan2(Math.sin(IF - rF.heading), Math.cos(IF - rF.heading))),
          kF = AF !== rF.scale,
          {
            width: QF,
            height: YF
          } = this.worldPx,
          zF = kF || !(Math.hypot((KF - rF.left) * QF, (sF - rF.top) * YF) < 1),
          BF = kF || !(Math.hypot(FF - rF.u, cF - rF.v) * Math.min(QF, YF) * AF < 1);
        zF && (this.written.left = KF, this.written.top = sF, iF.style.transform = `translate(${100*KF}%, ${100*sF}%) scale(${AF})`, this.writeGoal(KF, sF, AF)), BF && (this.written.u = FF, this.written.v = cF, bF.style.transform = `translate(${100*FF}%, ${100*cF}%)`), (kF || GF >= Ns) && (oF.style.transform = `translate(-50%, -50%) scale(${1/AF}) rotate(${180+180*IF/Math.PI}deg)`, this.written.heading = IF), kF && (iF.style.setProperty("--greenville-map-unzoom", String(1 / AF)), iF.style.setProperty("--greenville-map-fade", String(uF)), this.written.scale = AF)
      }
      writeGoal(FF, cF, IF) {
        const {
          goal: KF,
          goalTrack: sF
        } = this;
        if (!KF || !sF) return;
        const AF = FF + KF[0] * IF - .5,
          uF = cF + KF[1] * IF - .5,
          iF = Math.min(1, .4 / Math.max(Math.abs(AF), Math.abs(uF)));
        sF.style.transform = `translate(${100*(.5+AF*iF)}%, ${100*(.5+uF*iF)}%)`
      }
    }
    const gs = "greenvilleNavAddress",
      Ws = "greenvilleNavPlots",
      vs = "greenvilleNavMarkers",
      FA = {
        kind: "outside"
      };
    class cA {
      constructor(FF, cF, IF, KF) {
        this.map = FF, this.publishAddress = cF, this.publishPlots = IF, this.publishMarkers = KF, this.address = FA, this.addressKey = Ps(FA), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = Os.f, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Es(this.placeTerrain), this.fullMap = new Es(this.placeTerrain);
        const {
          origin: sF,
          size: AF
        } = FF.area;
        this.logLocalScale = Math.log(AF / 80), this.plots = {
          plots: (FF.city ? CK() : []).map(((FF, cF) => {
            let {
              chunk: IF,
              facing: KF
            } = FF;
            return {
              plotId: cF + 1,
              chunkX: IF[0] - sF / JK.g.qG,
              chunkZ: IF[2] - sF / JK.g.qG,
              facing: KF,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(FF) {
        this.terrain = new Zs(FF, this.map, this.plots.plots)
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
      setGoal(FF) {
        const {
          origin: cF,
          size: IF
        } = this.map.area;
        this.minimap.setGoal(FF && [(cF + IF - FF.x) / IF, (FF.z - cF) / IF])
      }
      OG(FF) {
        const cF = [...this.plots.plots];
        for (const [AF, uF, iF] of "plotsAll" === FF[0] ? FF[1] : [FF[1]]) {
          const FF = cF[AF - 1];
          var IF;
          if (FF.state === uF && FF.mine === iF || (cF[AF - 1] = {
              ...FF,
              state: uF,
              mine: iF
            }), FF.state !== uF) null === (IF = this.terrain) || void 0 === IF || IF.forget(FF.chunkX, FF.chunkZ)
        }
        this.plots = {
          plots: cF,
          animate: "plotsOne" === FF[0]
        };
        const KF = cF.find((FF => FF.mine)),
          sF = this.map.area.origin / JK.g.qG;
        this.homeGate = KF ? function(FF, cF, IF) {
          const KF = FF[0] * VK,
            sF = FF[2] * VK,
            AF = VK / 2 + .5;
          return "north" === cF ? [KF + AF, sF - IF] : [KF + VK - AF, sF + VK + IF]
        }([KF.chunkX + sF, 0, KF.chunkZ + sF], KF.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(FF) {
        this.markers = FF.map((FF => {
          const [cF, IF] = [this.toMapUnits(FF[2]), this.toMapUnits(FF[3])];
          return "mapPlace" === FF[0] ? {
            kind: "place",
            place: FF[1],
            x: cF,
            z: IF
          } : {
            kind: "npc",
            face: null === FF[1] ? "npc" : `npc_${FF[1]}`,
            x: cF,
            z: IF
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(FF) {
        FF !== this.fullMapOpen && (this.fullMapOpen = FF, this.fullMapZoom = Os.f, this.placeTerrain())
      }
      setFullMapZoom(FF) {
        this.fullMapZoom = FF
      }
      frame(FF, cF, IF) {
        if (!cF) return;
        const KF = Math.floor(cF[0]),
          sF = Math.floor(cF[1]),
          AF = Math.floor(cF[2]),
          {
            origin: uF,
            size: iF
          } = this.map.area;
        if (KF !== this.block.x || sF !== this.block.y || AF !== this.block.z) {
          KF === this.block.x && AF === this.block.z || (this.terrain.focusOn(KF, AF), this.address = qs(KF, AF, FF.cameraHeading, this.address)), this.block = {
            x: KF,
            y: sF,
            z: AF
          };
          const cF = this.map.city && (bF = this.address, oF = sF, rF = this.inSewers, !(oF >= (rF ? -1 : -3)) && ("street" === bF.kind || "junction" === bF.kind || "tile" === bF.kind && !Xs.has(bF.district))),
            IF = Ps(this.address);
          IF === this.addressKey && cF === this.inSewers || (this.addressKey = IF, this.inSewers = cF, this.publishAddress(this.address))
        }
        var bF, oF, rF;
        const GF = performance.now(),
          kF = function(FF, cF, IF, KF) {
            return !FF || KF || "tile" === cF.kind && "quarry" === cF.district ? 1 : IF || "plot" !== cF.kind && "tile" !== cF.kind ? 0 : 1
          }(this.map.city, this.address, IF, this.inSewers);
        if (this.zoom !== kF) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const FF = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(GF - this.lastFrameMs) / 150);
          this.zoom += (kF - this.zoom) * (Number.isNaN(FF) ? 1 : FF), Math.abs(kF - this.zoom) < .002 && (this.zoom = kF)
        }
        this.lastFrameMs = GF;
        const QF = (uF + iF - cF[0]) / iF,
          YF = (cF[2] - uF) / iF,
          zF = FF.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: FF,
            x: cF,
            y: IF
          } = this.fullMapZoom;
          this.fullMap.write(QF, YF, zF, cF, IF, FF, 0)
        } else if (this.isMapShown()) {
          const FF = Math.exp(this.zoom * this.logLocalScale),
            cF = QF + (.5 - QF) * this.zoom - QF * FF,
            IF = YF + (.5 - YF) * this.zoom - YF * FF;
          this.minimap.write(QF, YF, zF, cF, IF, FF, this.zoom)
        }
      }
      toMapUnits(FF) {
        return (FF - this.map.area.origin) / JK.g.qG
      }
    }
    const IA = fK / JK.g.qG,
      KA = `matrix(-1 0 0 1 ${IA} 0)`,
      sA = .08,
      AA = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      uA = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      iA = {
        quarry: xK.mining,
        industry: xK.demolition,
        market: xK.market,
        lumberMill: xK.woodcutting,
        farm: xK.farming,
        dealership: "Light Blue Car"
      },
      bA = {
        drillBay: xK.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: xK.demolition,
        farmField: xK.farming,
        woods: xK.woodcutting
      },
      oA = eK.flatMap(((FF, cF) => FF.map(((FF, IF) => ({
        tile: FF,
        x: 1 + 3 * IF,
        z: 1 + 3 * cF
      }))))),
      rA = oA.flatMap((FF => {
        let {
          tile: cF,
          x: IF,
          z: KF
        } = FF;
        return "residential" === cF.kind ? [] : [{
          tile: cF,
          x: IF,
          z: KF
        }]
      })),
      GA = oA.flatMap((FF => {
        let {
          tile: cF,
          x: IF,
          z: KF
        } = FF;
        return "residential" === cF.kind ? [{
          name: cF.name,
          x: IF,
          z: KF
        }] : []
      })),
      kA = [...Ds.eastWest, ...Ds.northSouth],
      QA = {
        "--greenville-sewers-fog": 32 / (2 * fK) * 100 + "%"
      },
      YA = {
        "--greenville-map-tile": 2 / IA * 100 + "cqw"
      };

    function zA(FF, cF) {
      return {
        left: (IA - FF) / IA * 100 + "%",
        top: cF / IA * 100 + "%"
      }
    }

    function BA(FF) {
      let {
        axis: cF,
        line: IF
      } = FF;
      const KF = .3,
        sF = 3 * IF + KF,
        AF = IA - .6;
      return "eastWest" === cF ? {
        x: KF,
        y: sF,
        width: AF,
        height: .4
      } : {
        x: sF,
        y: KF,
        width: .4,
        height: AF
      }
    }

    function JA(FF) {
      let {
        controller: cF,
        full: IF = !1
      } = FF;
      const KF = IF ? cF.fullMap : cF.minimap;
      (0, SF.g)(Ws, null), (0, SF.g)(gs, null);
      const sF = cF.isInSewers(),
        {
          plots: AF,
          animate: uF
        } = cF.getPlots(),
        {
          city: iF
        } = cF.map;
      return (0, RF.jsxs)("div", {
        className: YF()("GreenvilleNavMap", {
          Full: IF,
          Sewers: sF
        }),
        style: IF ? YA : void 0,
        children: [(0, RF.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: KF.mountWorld,
          children: (0, RF.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [iF && (0, RF.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${IA} ${IA}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, RF.jsxs)("g", {
                transform: KA,
                children: [(0, RF.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: IA,
                  height: IA
                }), kA.map((FF => (0, RF.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...BA(FF)
                }, FF.name))), rA.map((FF => {
                  let {
                    tile: cF,
                    x: IF,
                    z: KF
                  } = FF;
                  return (0, RF.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": cF.district,
                    x: IF,
                    y: KF,
                    width: 2,
                    height: 2
                  }, cF.district)
                })), AF.map((FF => (0, RF.jsx)(tA, {
                  plot: FF,
                  animate: uF
                }, FF.plotId)))]
              })
            }), (0, RF.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: KF.mountTerrain
            }), iF && (0, RF.jsxs)(RF.Fragment, {
              children: [(0, RF.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${IA} ${IA}`,
                preserveAspectRatio: "none",
                children: (0, RF.jsx)("g", {
                  transform: KA,
                  children: AF.map((FF => (0, RF.jsx)("rect", {
                    className: YF()("GreenvilleNavLot", {
                      Vacant: "vacant" === FF.state,
                      Loading: "loading" === FF.state,
                      Mine: FF.mine
                    }),
                    x: FF.chunkX + sA,
                    y: FF.chunkZ + sA,
                    width: .84,
                    height: .84
                  }, FF.plotId)))
                })
              }), sF && (0, RF.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: ls,
                alt: "",
                draggable: !1
              }), rA.map((FF => {
                let {
                  tile: cF,
                  x: IF,
                  z: KF
                } = FF;
                const sF = iA[cF.district];
                return sF && (0, RF.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: zA(IF + 1, KF + 1),
                  children: (0, RF.jsx)(BF.c, {
                    itemName: sF,
                    amount: 0
                  })
                }, cF.district)
              })), IF && (0, RF.jsx)(SA, {}), (0, RF.jsx)(VA, {
                controller: cF
              })]
            }), (0, RF.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: KF.mountArrow,
              children: [sF && (0, RF.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: QA
              }), (0, RF.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, RF.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, RF.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), AF.map((FF => FF.mine && (0, RF.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: zA(FF.chunkX + .5, FF.chunkZ + ("north" === FF.facing ? 0 : 1)),
              children: (0, RF.jsx)(tc.b, {
                name: "house"
              })
            }, FF.plotId)))]
          })
        }), !IF && (0, RF.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: cF.minimap.mountGoal,
          children: (0, RF.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, RF.jsx)(tc.b, {
              name: "flag"
            })
          })
        })]
      })
    }

    function SA() {
      return (0, RF.jsxs)(RF.Fragment, {
        children: [rA.map((FF => {
          let {
            tile: cF,
            x: IF,
            z: KF
          } = FF;
          return (0, RF.jsx)("span", {
            className: YF()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: cF.district in iA
            }),
            style: zA(IF + 1, KF + 1),
            children: DK[cF.district]
          }, cF.district)
        })), GA.map((FF => {
          let {
            name: cF,
            x: IF,
            z: KF
          } = FF;
          return (0, RF.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: zA(IF + 1, KF + 1),
            children: cF
          }, cF)
        }))]
      })
    }

    function VA(FF) {
      let {
        controller: cF
      } = FF;
      return (0, SF.g)(vs, null), (0, RF.jsx)(RF.Fragment, {
        children: cF.getMarkers().map(((FF, cF) => (0, RF.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: zA(FF.x, FF.z),
          children: ["npc" === FF.kind && (0, RF.jsx)(Hs.d, {
            icon: FF.face
          }), "place" === FF.kind && (0, RF.jsx)(BF.c, {
            itemName: bA[FF.place],
            amount: 0
          })]
        }, cF)))
      })
    }
    const tA = (0, sF.memo)((function(FF) {
      let {
        plot: cF,
        animate: IF
      } = FF;
      const KF = (0, sF.useRef)(null),
        AF = (0, sF.useRef)(cF.state),
        uF = (0, sF.useRef)(null);
      return (0, sF.useLayoutEffect)((() => {
        var FF;
        const sF = AF.current;
        AF.current = cF.state, sF !== cF.state && (null === (FF = uF.current) || void 0 === FF || FF.cancel(), IF && !(0, rF.b)() && ("built" === cF.state ? uF.current = KF.current.animate(AA, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === cF.state && (uF.current = KF.current.animate(uA, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [cF.state]), (0, sF.useEffect)((() => () => {
        var FF;
        null === (FF = uF.current) || void 0 === FF || FF.cancel()
      }), []), (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: cF.chunkX + sA,
          y: cF.chunkZ + sA,
          width: .84,
          height: .84
        }), (0, RF.jsx)("rect", {
          ref: KF,
          className: YF()("GreenvilleNavPlotRoof", {
            Loading: "loading" === cF.state,
            Built: "built" === cF.state,
            Mine: cF.mine
          }),
          x: cF.chunkX + sA,
          y: cF.chunkZ + sA,
          width: .84,
          height: .84
        })]
      })
    }));

    function RA(FF) {
      let {
        controller: cF,
        nav: IF
      } = FF;
      const KF = (0, SF.g)(Vs, cF.getView()),
        {
          t: AF
        } = (0, PF.F)(),
        uF = (0, sF.useRef)(null);
      return (0, RF.jsx)(Cc, {
        open: KF.open,
        onDismiss: cF.dismiss,
        title: AF("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, RF.jsxs)("div", {
          ref: uF,
          className: "GreenvilleMapFrame",
          children: [(0, RF.jsx)(JA, {
            controller: IF,
            full: !0
          }), (0, RF.jsx)(pA, {
            frame: uF,
            nav: IF
          })]
        })
      })
    }

    function pA(FF) {
      let {
        frame: cF,
        nav: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)(), AF = (0, fs.d)(cF, !0, "", 1);
      return (0, sF.useEffect)((() => {
        IF.setFullMapZoom(AF.view)
      }), [IF, AF.view]), (0, RF.jsx)(ps.c, {
        zoom: AF,
        zoomInLabel: KF("greenvilleGame:mapZoomIn"),
        zoomOutLabel: KF("greenvilleGame:mapZoomOut")
      })
    }
    var fA = IF(1740);

    function MA(FF) {
      let {
        controller: cF,
        onOpen: IF
      } = FF;
      const [KF, AF] = (0, sF.useState)((() => cF.isMapShown()));
      (0, SF.e)(gs, (() => {
        AF(cF.isMapShown())
      }));
      const uF = (0, JF.d)(),
        {
          isTouchScreen: iF
        } = (0, aF.n)(["isTouchScreen"]),
        {
          t: bF
        } = (0, PF.F)(),
        [oF, rF] = (0, sF.useState)(null);
      return function(FF) {
        (0, sF.useLayoutEffect)((() => {
          if (!FF) return;
          const cF = FF.closest(".GreenvilleHudColumnStack"),
            IF = new ResizeObserver((() => {
              FF.offsetWidth > 0 && cF.style.setProperty("--greenville-map-width", `${FF.offsetWidth}px`)
            }));
          return IF.observe(FF), () => {
            IF.disconnect()
          }
        }), [FF])
      }(oF), (0, RF.jsx)("div", {
        className: YF()("GreenvilleNavRoom", {
          Hidden: uF || !KF
        }),
        children: (0, RF.jsxs)("button", {
          ref: rF,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": bF("greenvilleGame:map"),
          ...(0, fA.h)(IF, "pointerup"),
          onMouseDown: FF => {
            FF.preventDefault()
          },
          children: [(0, RF.jsx)(JA, {
            controller: cF
          }), (0, RF.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [iF && (0, RF.jsx)(tc.b, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !iF && (0, RF.jsx)(qF.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const eA = IF.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      DA = IF.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      LA = {
        area: ds,
        imageUrl: eA,
        city: !0
      },
      CA = {
        area: ys,
        imageUrl: DA,
        city: !1
      };

    function xA(FF) {
      return FF >= 75 ? "face-smile" : FF >= 50 ? "face-diagonal-mouth" : FF >= 25 ? "face-worried" : "face-dizzy"
    }

    function aA(FF) {
      const cF = Math.round(FF);
      return `${cF>0?"+":""}${cF}%`
    }

    function qA(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(oK, null);
      const IF = cF.getMood();
      return IF ? (0, RF.jsx)(zF.i, {
        placement: "statBars",
        children: (0, RF.jsx)(PA, {
          mood: IF
        })
      }) : null
    }

    function PA(FF) {
      let {
        mood: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)(), KF = function(FF) {
        const [, cF] = (0, sF.useState)(0);
        return (0, sF.useEffect)((() => {
          const IF = FF - performance.now();
          if (IF <= 0) return;
          const KF = window.setTimeout((() => {
            cF((FF => FF + 1))
          }), IF);
          return () => {
            window.clearTimeout(KF)
          }
        }), [FF]), FF > performance.now()
      }(cF.restedEndsAt), {
        energy: AF,
        breakEvenEnergy: uF,
        luckPercent: iF
      } = cF, bF = null !== iF && void 0 !== iF ? iF : cF.earningsPercent;
      return (0, RF.jsxs)("div", {
        className: YF()("GreenvilleMoodChip", {
          Exhausted: AF < 25,
          Rested: KF,
          Tired: !KF && AF < uF && AF >= 25,
          Drained: !KF && AF < 25
        }),
        role: "img",
        "aria-label": IF("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(AF)
        }),
        children: [(0, RF.jsx)(tc.b, {
          name: xA(AF),
          className: "GreenvilleMoodChipFace"
        }), KF && (0, RF.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: IF("greenvilleGame:moodRestedGlyph")
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${uF}%`
          },
          children: [(0, RF.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, RF.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,AF))/100})`
              }
            })
          }), (0, RF.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === iF && (0, RF.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, RF.jsx)(BF.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, RF.jsxs)("span", {
          className: YF()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(bF) > 0,
            Negative: Math.round(bF) < 0
          }),
          children: [null !== iF && (0, RF.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: IF("greenvilleGame:luck")
          }), aA(bF)]
        }), cF.adBoosted && (0, RF.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, RF.jsx)(tc.b, {
            name: "bolt"
          })
        })]
      })
    }

    function TA(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(bK, null);
      const IF = cF.getPlace();
      return "hudHome" !== (null === IF || void 0 === IF ? void 0 : IF.kind) || null === IF.runStartedAt ? null : (0, RF.jsx)(zF.i, {
        placement: "topCentre",
        children: (0, RF.jsx)(dA, {
          startedAt: IF.runStartedAt
        })
      })
    }

    function dA(FF) {
      let {
        startedAt: cF
      } = FF;
      const IF = Math.max(0, Math.floor(-(0, gK.e)(cF)));
      return (0, RF.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, RF.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(IF / 60), ":", String(IF % 60).padStart(2, "0")]
        })
      })
    }
    const XA = "greenvilleSmugglerView",
      yA = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class lA extends Bc {
      constructor(FF, cF, IF, KF) {
        super(yA, FF, cF), this.onBought = KF, this.purchases = void 0, this.day = 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.buy = FF => {
          const cF = this.getView();
          cF.open && this.purchases.dG() && !cF.soldOutSlots.includes(FF) && this.purchases.push([this.day, FF])
        }, this.purchases = new Yc(((FF, cF) => {
          let [KF, sF] = FF;
          IF(KF, sF, cF)
        }), (() => {}))
      }
      OG(FF) {
        if ("close" === FF[0]) return void this.close();
        const [cF, IF, KF, sF, AF, uF] = FF;
        null !== uF && this.purchases.takeAnswer(uF[0]);
        const iF = this.getView();
        if ("update" === cF && !iF.open) return;
        this.day = IF;
        const bF = KF.findIndex(((FF, cF) => !AF.includes(cF)));
        let oF = "update" === cF ? iF : yA;
        if (null !== uF) {
          const [, FF, cF] = uF;
          oF = {
            statusKey: null === FF ? cF : "greenvilleGame:smugglerBought",
            boughtSlot: FF
          }
        }
        const rF = {
          open: !0,
          deals: KF,
          soldOutSlots: AF,
          selected: iF.open ? iF.selected : Math.max(0, bF),
          rotatesAtMs: Date.now() + sF,
          statusKey: oF.statusKey,
          boughtSlot: oF.boughtSlot
        };
        "open" === cF ? this.show(rF) : this.set(rF), null !== uF && null !== uF[1] && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var HA = IF(41683);
    const OA = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function UA(FF) {
      let {
        deal: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)(), [KF, sF] = cF;
      return (0, RF.jsxs)(RF.Fragment, {
        children: [(0, RF.jsx)(Dc, {
          item: KF
        }), sF > 1 && ` ${IF("greenvilleGame:smugglerAmount",{amount:sF})}`]
      })
    }

    function hA(FF, cF) {
      return FF.boughtSlot === cF ? "bought" : FF.soldOutSlots.includes(cF) ? "soldOut" : "forSale"
    }

    function mA(FF) {
      let [, , cF, IF] = FF;
      return cF < IF
    }

    function nA(FF) {
      let {
        state: cF,
        deal: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)(RF.Fragment, {
        children: ["bought" === cF && (0, RF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: KF("greenvilleGame:smugglerJustBought")
        }), "soldOut" === cF && (0, RF.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: KF("greenvilleGame:smugglerSoldOut")
        }), "forSale" === cF && mA(IF) && (0, RF.jsxs)("span", {
          className: "GreenvilleBoardBadge",
          children: [(0, RF.jsx)(tc.b, {
            name: "cloud-fog"
          }), KF("greenvilleGame:smugglerFogSale")]
        })]
      })
    }
    const ZA = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function jA(FF) {
      let {
        view: cF,
        gold: IF,
        controller: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), AF = cF.selected, uF = cF.deals[AF], [iF, , bF, oF] = uF, rF = hA(cF, AF), GF = bF > IF;
      return (0, RF.jsxs)(Pc, {
        icon: (0, RF.jsx)(Lc, {
          item: iF
        }),
        name: (0, RF.jsx)(UA, {
          deal: uF
        }),
        badges: (0, RF.jsx)(nA, {
          state: rF,
          deal: uF
        }),
        children: [(0, RF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, RF.jsxs)("div", {
            children: [(0, RF.jsx)("dt", {
              children: sF("greenvilleGame:smugglerPrice")
            }), (0, RF.jsx)("dd", {
              children: (0, RF.jsx)(cI, {
                amount: bF,
                fullAmount: "forSale" === rF ? oF : bF,
                nu: "forSale" === rF ? IF : void 0
              })
            })]
          })
        }), (0, RF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === rF && GF && (0, RF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: sF("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, RF.jsx)(Rc.m, {
            disabled: "forSale" !== rF || GF,
            onClick: () => {
              KF.buy(AF)
            },
            children: sF(ZA[rF])
          })]
        })]
      })
    }

    function NA(FF) {
      var cF;
      let {
        controller: IF
      } = FF;
      const KF = (0, SF.g)(XA, IF.getView()),
        sF = Ac(),
        {
          t: AF
        } = (0, PF.F)(),
        uF = (0, HA.b)(OA, KF.rotatesAtMs, KF.open);
      return 0 === KF.deals.length ? null : (0, RF.jsxs)(Cc, {
        open: KF.open,
        onDismiss: IF.dismiss,
        title: AF("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, RF.jsx)(KI, {
          children: (0, RF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: uF
          })
        }),
        status: {
          speaker: AF("greenvilleGame:smugglerName"),
          line: AF(null !== (cF = KF.statusKey) && void 0 !== cF ? cF : "greenvilleGame:smugglerIntro")
        },
        children: [(0, RF.jsx)(ac, {
          roomy: !0,
          children: KF.deals.map(((FF, cF) => {
            const [AF, , uF] = FF, iF = hA(KF, cF);
            return (0, RF.jsxs)(qc, {
              icon: (0, RF.jsx)(Lc, {
                item: AF
              }),
              name: (0, RF.jsx)(UA, {
                deal: FF
              }),
              selected: cF === KF.selected,
              locked: "soldOut" === iF,
              className: YF()("GreenvilleSmugglerPocket", {
                Bought: "bought" === iF
              }),
              onSelect: () => {
                IF.select(cF)
              },
              children: [(0, RF.jsx)(nA, {
                state: iF,
                deal: FF
              }), (0, RF.jsx)(cI, {
                amount: uF,
                nu: "forSale" === iF ? sF : void 0,
                inTile: !0
              })]
            }, cF)
          }))
        }), (0, RF.jsx)(jA, {
          view: KF,
          gold: sF,
          controller: IF
        })]
      })
    }
    var wA = IF(36654);
    const EA = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      gA = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function WA(FF) {
      return FF ? `${FF.number}|${FF.street.name}` : ""
    }

    function vA(FF) {
      let {
        address: cF,
        large: IF,
        rootRef: KF
      } = FF;
      const AF = function(FF) {
          switch (FF.kind) {
            case "junction":
              return [{
                street: FF.along,
                number: null
              }, {
                street: FF.cross,
                number: null
              }];
            case "plot":
            case "tile":
              return [{
                street: FF.street,
                number: FF.number
              }, null];
            case "street":
              return [{
                street: FF.street,
                number: FF.block
              }, null]
          }
        }(cF),
        uF = IF && "plot" === cF.kind ? cF.neighbourhood : null,
        iF = (0, sF.useRef)(null),
        bF = (0, sF.useRef)(null),
        oF = (0, sF.useRef)(AF),
        GF = (0, sF.useRef)({
          large: IF,
          top: 0,
          height: 0
        }),
        kF = (0, sF.useRef)([]),
        QF = (0, sF.useRef)(null);
      (0, sF.useLayoutEffect)((() => {
        const FF = oF.current;
        if (oF.current = AF, (0, rF.b)()) return;
        const cF = [];
        if (WA(FF[0]) !== WA(AF[0]) && cF.push(iF.current.animate(EA, {
            duration: 180,
            easing: "ease-out"
          })), AF[1] && !FF[1] && cF.push(bF.current.animate(gA, {
            duration: 220,
            easing: "ease-out"
          })), cF.length > 0) {
          for (const FF of kF.current) FF.cancel();
          kF.current = cF
        }
      }), [WA(AF[0]), WA(AF[1])]), (0, sF.useLayoutEffect)((() => {
        var FF;
        const cF = KF.current,
          sF = GF.current;
        GF.current = {
          large: IF,
          top: cF.offsetTop,
          height: cF.offsetHeight
        }, sF.large === IF || 0 === sF.height || 0 === cF.offsetHeight || (0, rF.b)() || (null === (FF = QF.current) || void 0 === FF || FF.cancel(), QF.current = cF.animate([{
          transform: `translateY(${sF.top-cF.offsetTop}px) scale(${sF.height/cF.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [IF, uF, WA(AF[0]), WA(AF[1])]), (0, sF.useEffect)((() => {
        const FF = KF.current,
          cF = new ResizeObserver((() => {
            GF.current = {
              ...GF.current,
              top: FF.offsetTop,
              height: FF.offsetHeight
            }
          }));
        return cF.observe(FF.parentElement), () => {
          var FF;
          cF.disconnect();
          for (const cF of kF.current) cF.cancel();
          null === (FF = QF.current) || void 0 === FF || FF.cancel()
        }
      }), [KF]);
      const [zF, BF] = AF;
      return (0, RF.jsxs)("div", {
        ref: KF,
        className: YF()("GreenvilleNavSign", {
          Large: IF
        }),
        children: [(0, RF.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== uF && (0, RF.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: uF
          }), (0, RF.jsx)(Fu, {
            blade: zF,
            textRef: iF
          })]
        }), BF && (0, RF.jsx)("div", {
          ref: bF,
          className: "GreenvilleNavBlade",
          children: (0, RF.jsx)(Fu, {
            blade: BF
          })
        })]
      })
    }

    function Fu(FF) {
      let {
        blade: cF,
        textRef: IF
      } = FF;
      return (0, RF.jsxs)("span", {
        ref: IF,
        className: "GreenvilleNavBladeText",
        children: [null !== cF.number && (0, RF.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: cF.number
        }), (0, RF.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [cF.street.shortName, " ", (0, RF.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: cF.street.suffix
          })]
        })]
      })
    }
    const cu = "4rem",
      Iu = `translateY(${cu}) scale(1.4)`,
      Ku = [{
        transform: Iu,
        opacity: 0
      }, {
        transform: Iu,
        opacity: 1,
        offset: .12
      }, {
        transform: Iu,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      su = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Au(FF) {
      var cF;
      let {
        controller: IF,
        nav: KF
      } = FF;
      (0, SF.g)(bK, null), (0, SF.g)(gs, null);
      const {
        t: AF
      } = (0, PF.F)(), uF = (0, JF.d)(), iF = (0, sF.useRef)(null), bF = (0, sF.useRef)(null), oF = (0, sF.useRef)(null), GF = (0, sF.useRef)(null), kF = (0, sF.useRef)(null), QF = (0, sF.useRef)(null), YF = (0, FI.h)("hiddenPlayerNames"), [BF, VF] = (0, sF.useState)(null), {
        top: tF,
        bottom: pF
      } = (0, wA.r)(BF), fF = IF.getPlace(), MF = KF.getAddress(), eF = KF.isInSewers(), DF = fF && function(FF, cF, IF, KF, sF) {
        if (KF) return {
          key: "sewers",
          name: FF("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (cF.kind) {
          case "hudTown":
            return "city" !== cF.place ? {
              key: cF.place,
              name: FF(`greenvilleGame:${cF.place}`),
              eyebrow: null
            } : "tile" === IF.kind ? {
              key: `place|${DK[IF.district]}`,
              name: DK[IF.district],
              eyebrow: null
            } : "outside" === IF.kind ? {
              key: "city|outside",
              name: FF("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const IF = qK(FF, cF.place);
            return {
              key: `place|${IF}`,
              name: IF,
              eyebrow: null
            }
          }
          case "hudHome": {
            const IF = cF.isOwner ? FF("greenvilleGame:placeYourHouse") : FF("greenvilleGame:homePlayersHouse", {
                player: (0, BK.g)(cF.ownerName, sF)
              }),
              KF = `home|${cF.ownerName}|${cF.houseName}`;
            return null === cF.houseName ? {
              key: KF,
              name: IF,
              eyebrow: null
            } : {
              key: KF,
              name: cF.houseName,
              eyebrow: IF
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: FF("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(AF, fF, MF, eF, YF), LF = DF ? DF.key : null;
      (0, sF.useLayoutEffect)((() => {
        var FF, cF, IF, KF;
        if (null === LF) return null === (IF = GF.current) || void 0 === IF || IF.cancel(), void(null === (KF = kF.current) || void 0 === KF || KF.cancel());
        if (iF.current === LF) return;
        if (iF.current = LF, uF) return;
        const sF = (0, rF.b)();
        null === (FF = GF.current) || void 0 === FF || FF.cancel(), GF.current = bF.current.animate(sF ? su : Ku, {
          duration: sF ? 400 : 2200
        }), null === (cF = kF.current) || void 0 === cF || cF.cancel(), !sF && oF.current && (kF.current = oF.current.animate(function(FF) {
          const cF = `0 calc(${cu} + ${(1.4-1)*FF}px)`;
          return [{
            translate: "0 0",
            easing: "ease-out"
          }, {
            translate: cF,
            offset: .12
          }, {
            translate: cF,
            offset: .7,
            easing: "ease-in-out"
          }, {
            translate: "0 0"
          }]
        }(bF.current.offsetHeight), {
          duration: 2200
        }))
      }), [LF]), (0, sF.useLayoutEffect)((() => () => {
        var FF, cF;
        null === (FF = GF.current) || void 0 === FF || FF.cancel(), null === (cF = kF.current) || void 0 === cF || cF.cancel(), zF.s.set(null)
      }), []);
      const CF = BF && pF;
      if ((0, sF.useLayoutEffect)((() => {
          zF.s.set(CF)
        }), [CF]), !fF) return null;
      let xF = "outside" === MF.kind || eF ? null : MF;
      return !DF || "plot" !== MF.kind && "tile" !== MF.kind ? DF && xF && (null === (cF = QF.current) || void 0 === cF ? void 0 : cF.key) === DF.key && (xF = QF.current.address) : QF.current = {
        key: DF.key,
        address: MF
      }, (0, RF.jsxs)("div", {
        ref: VF,
        className: "GreenvilleTopBar",
        style: null === tF ? void 0 : {
          "--greenville-top-clearance": `${tF}px`
        },
        children: [DF && (0, RF.jsx)(uu, {
          title: DF,
          tagRef: bF,
          job: eF || "hudJob" !== fF.kind ? null : fF,
          home: eF || "hudHome" !== fF.kind ? null : fF,
          sewers: eF
        }), xF && (0, RF.jsx)(vA, {
          address: xF,
          large: !DF,
          rootRef: oF
        })]
      })
    }

    function uu(FF) {
      let {
        title: cF,
        tagRef: IF,
        job: KF,
        home: sF,
        sewers: AF
      } = FF;
      return (0, RF.jsxs)("div", {
        ref: IF,
        className: YF()("GreenvillePlaceTag", {
          Sewers: AF
        }),
        role: "status",
        children: [null !== cF.eyebrow && (0, RF.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: cF.eyebrow
        }), (0, RF.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: cF.name
        }), KF && (0, RF.jsx)(iu, {
          job: KF
        }), sF && (0, RF.jsx)(ou, {
          home: sF
        })]
      })
    }

    function iu(FF) {
      let {
        job: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)(), {
        level: KF,
        expInto: sF,
        expNeeded: AF
      } = cF, uF = 0 === AF;
      return (0, RF.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, RF.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, RF.jsx)(BF.c, {
            itemName: xK[cF.job],
            amount: 0
          })
        }), (0, RF.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: IF("greenvilleGame:levelShort", {
            level: KF
          })
        }), (0, RF.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": uF ? 100 : Math.round(sF / AF * 100),
          children: (0, RF.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${uF?1:Math.min(1,sF/AF)})`
            }
          })
        }), !uF && (0, RF.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, Fc.e)(sF), "/", (0, Fc.e)(AF)]
        }), uF && (0, RF.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: IF("greenvilleGame:levelMax")
        }), null !== cF.status && (0, RF.jsx)(bu, {
          status: cF.status
        })]
      })
    }

    function bu(FF) {
      let {
        status: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      switch (cF.kind) {
        case "hudTier":
          return (0, RF.jsxs)("span", {
            className: YF()("GreenvillePlaceChip", {
              Locked: cF.locked
            }),
            children: [cF.locked && (0, RF.jsx)(tc.b, {
              name: "lock"
            }), IF(`greenvilleGame:${cF.tierKey}`)]
          });
        case "hudBay":
          return (0, RF.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [IF("greenvilleGame:demolitionBayObject", {
              material: IF(`greenvilleGame:${cF.materialKey}`),
              object: IF(`greenvilleGame:${cF.objectKey}`)
            }), (0, RF.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, RF.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${cF.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, RF.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: IF("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, RF.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: IF("greenvilleGame:farmGoldenChance", {
              percent: cF.goldenPercent
            })
          })
      }
    }

    function ou(FF) {
      let {
        home: cF
      } = FF;
      const {
        t: IF
      } = (0, PF.F)();
      return cF.pvp || cF.parkour || !cF.visitorsAllowed ? (0, RF.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [cF.pvp && (0, RF.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: IF("greenvilleGame:houseChipPvp")
        }), cF.parkour && (0, RF.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: IF("greenvilleGame:houseChipParkour")
        }), !cF.visitorsAllowed && (0, RF.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, RF.jsx)(tc.b, {
            name: "lock"
          }), IF("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const ru = "greenvilleTutorialView",
      Gu = "target",
      ku = "home",
      Qu = kc.c + 1e4,
      Yu = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function zu(FF) {
      return null === FF ? "" : "jobs" === FF.kind ? FF.kind : `${FF.owner}|${FF.lineKey}|${FF.action}`
    }
    class Bu {
      constructor(FF, cF, IF, KF, sF) {
        this.markers = FF, this.YG = cF, this.send = IF, this.celebrate = KF, this.nav = sF, this.view = Yu, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: null
          })
        }, this.goTo = FF => {
          this.press({
            tutorialAction: "go",
            tutorialPlace: FF
          })
        }, this.skip = FF => {
          this.press({
            tutorialAction: "skip",
            tutorialOwner: FF
          })
        }, this.qQ = FF => {
          const cF = this.view.picker;
          null === cF || cF.movingIn || FF === this.getLatestHouse() || (this.tries.push(FF), this.set({
            ...this.view,
            picker: {
              ...cF,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const FF = this.view.picker;
          null === FF || FF.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, Qu), this.set({
            ...this.view,
            picker: {
              ...FF,
              movingIn: !0
            }
          }))
        }, this.showLatestPick = () => {
          const FF = this.view.picker;
          null !== FF && this.set({
            ...this.view,
            picker: {
              ...FF,
              selected: this.getLatestHouse()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const FF = this.view.picker;
          null !== FF && void 0 !== FF && FF.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...FF,
              selected: this.getLatestHouse(),
              movingIn: !1
            }
          }))
        }, this.tries = new Yc(((FF, cF) => {
          IF({
            tutorialAction: "try",
            tutorialHouse: FF,
            greenvilleHouseTryRequestId: cF
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      OG(FF) {
        switch (FF[0]) {
          case "tutCard": {
            const [, cF, IF, KF, sF, AF, uF, iF, bF] = FF;
            this.setCard({
              kind: "step",
              owner: cF,
              lineKey: IF,
              byDevice: KF,
              count: sF,
              goal: AF,
              action: uF,
              target: iF && {
                x: iF[0],
                y: iF[1],
                z: iF[2],
                labelKey: iF[3]
              },
              skippable: bF
            });
            break
          }
          case "tutJobs":
            this.setCard({
              kind: "jobs",
              places: FF[1]
            });
            break;
          case "tutHidden":
            this.setCard(null);
            break;
          case "tutPicker": {
            var cF;
            const [, IF, KF, sF] = FF, AF = this.view.picker;
            null !== sF && this.tries.takeAnswer(sF), this.confirmedHouse = KF, this.set({
              ...this.view,
              picker: {
                houses: IF.map((FF => {
                  let [cF, IF, KF] = FF;
                  return {
                    schemName: cF,
                    icon: IF,
                    titleKey: KF
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (cF = null === AF || void 0 === AF ? void 0 : AF.movingIn) && void 0 !== cF && cF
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
            this.celebrate(FF[1], FF[2]);
            break;
          case "tutHomeMarker":
            this.set({
              ...this.view,
              homeMarker: FF[1]
            })
        }
      }
      getTarget() {
        const FF = this.view.card;
        return "step" === (null === FF || void 0 === FF ? void 0 : FF.kind) ? FF.target : null
      }
      getShownHome() {
        if (!this.view.homeMarker) return null;
        const FF = this.nav.getHomeGate(),
          cF = this.getTarget();
        return null === FF || cF && Math.hypot(cF.x - FF[0], cF.z - FF[1]) < 12 ? null : FF
      }
      frame(FF, cF) {
        if (this.markers.setRender(FF), !this.markers.hasMarkers()) return;
        const IF = this.getTarget();
        IF && this.markers.update(Gu, IF.x, IF.y + 1, IF.z, cF);
        const KF = cF && this.getShownHome();
        KF && this.markers.update(ku, KF[0], 2, KF[1], cF)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(FF) {
        zu(FF) !== zu(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: FF
        });
        const cF = this.getTarget();
        this.nav.setGoal(cF && {
          x: cF.x,
          z: cF.z
        })
      }
      set(FF) {
        this.view = FF, this.YG(FF)
      }
      press(FF) {
        const cF = JSON.stringify(FF);
        this.pressed.has(cF) || (this.pressed.set(cF, setTimeout((() => {
          this.pressed.delete(cF)
        }), 3e3)), this.send(FF))
      }
      forgetPresses() {
        for (const FF of this.pressed.values()) clearTimeout(FF);
        this.pressed.clear()
      }
      dropPickerPresses() {
        this.tries.clear(), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
      getLatestHouse() {
        var FF;
        return null !== (FF = this.tries.getPending().at(-1)) && void 0 !== FF ? FF : this.confirmedHouse
      }
    }
    const Ju = "GreenvilleHousePickerTitle";

    function Su() {}

    function Vu(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(ru, null);
      const IF = cF.getView().picker;
      return (0, RF.jsx)(ec.c, {
        show: null !== IF,
        forcePointerUnlock: null !== IF,
        close: Su,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== IF && (0, RF.jsx)(tu, {
          picker: IF,
          controller: cF
        })
      })
    }

    function tu(FF) {
      let {
        picker: cF,
        controller: IF
      } = FF;
      const {
        t: KF
      } = (0, PF.F)();
      return (0, RF.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": Ju,
        children: [(0, RF.jsx)("h2", {
          id: Ju,
          className: "GreenvilleHousePickerTitle",
          children: KF("greenvilleGame:tutPickerTitle")
        }), (0, RF.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: cF.houses.map((FF => {
            let {
              schemName: sF,
              icon: AF,
              titleKey: uF
            } = FF;
            const iF = sF === cF.selected;
            return (0, RF.jsxs)("button", {
              type: "button",
              className: YF()("GreenvilleHousePickerHouse", {
                Selected: iF
              }),
              "aria-pressed": iF,
              disabled: cF.movingIn,
              "data-pad-default-focus": iF || void 0,
              onClick: () => {
                IF.qQ(sF)
              },
              children: [(0, RF.jsx)("img", {
                src: `/textures/games/greenville/${AF}`,
                alt: "",
                draggable: !1
              }), (0, RF.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: KF(`greenvilleGame:${uF}`)
              })]
            }, sF)
          }))
        }), (0, RF.jsx)(Rc.m, {
          className: "GreenvilleHousePickerMoveIn",
          loading: cF.movingIn,
          onClick: IF.moveIn,
          children: KF("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var Ru = IF(41509),
      pu = IF(1905),
      fu = IF(5468),
      Mu = IF(5452);

    function eu(FF, cF, IF, KF, AF) {
      const uF = AF ? null : KF,
        {
          isTouchScreen: iF
        } = (0, aF.n)(["isTouchScreen"]),
        bF = (0, JF.d)(),
        oF = (0, sF.useRef)(1 / 0),
        rF = cF => () => {
          performance.now() >= oF.current && !(0, pu.n)() && null === FF.getView().picker && cF()
        },
        GF = !iF && !bF && (null !== IF || null !== uF),
        kF = (0, Mu.e)("hudCard", GF ? {
          yes: IF && rF(IF),
          no: uF && rF(uF)
        } : null);
      return (0, sF.useLayoutEffect)((() => {
        oF.current = kF ? performance.now() + fu.r : 1 / 0
      }), [kF, cF]), kF
    }

    function Du(FF) {
      let {
        keyCode: cF
      } = FF;
      return (0, RF.jsx)(qF.d, {
        className: "GreenvilleTutorialCardKey",
        keyCode: cF,
        padHidesKey: !0
      })
    }
    const Lu = {
        farm: "farming",
        lumberMill: "woodcutting",
        quarry: "mining",
        marketStreet: "market",
        demolitionYard: "demolition"
      },
      Cu = new zK.b;

    function xu() {
      const [FF, cF] = (0, sF.useState)(null);
      return (0, sF.useLayoutEffect)((() => FF ? Cu.claim(FF) : void 0), [FF]), (0, RF.jsx)("div", {
        ref: cF,
        className: "GreenvilleTutorialCardSlot"
      })
    }

    function au(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(ru, null);
      const IF = (0, YK.s)(QK.h),
        KF = (0, zF.t)("topCentre"),
        AF = (0, zK.f)(Cu),
        uF = IF ? AF : KF,
        [iF] = (0, sF.useState)((() => {
          const FF = document.createElement("div");
          return FF.style.display = "contents", FF
        }));
      (0, sF.useLayoutEffect)((() => {
        if (uF) return uF.append(iF), () => {
          iF.remove()
        }
      }), [uF, iF]);
      const bF = cF.getView().card;
      return uF && (0, xF.createPortal)((0, RF.jsxs)(RF.Fragment, {
        children: ["step" === (null === bF || void 0 === bF ? void 0 : bF.kind) && (0, RF.jsx)(qu, {
          card: bF,
          controller: cF,
          wide: !IF
        }), "jobs" === (null === bF || void 0 === bF ? void 0 : bF.kind) && (0, RF.jsx)(Pu, {
          card: bF,
          controller: cF,
          wide: !IF
        })]
      }), iF)
    }

    function qu(FF) {
      let {
        card: cF,
        controller: IF,
        wide: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), {
        isTouchScreen: AF
      } = (0, aF.n)(["isTouchScreen"]), uF = sF(`greenvilleGame:${cF.lineKey}${cF.byDevice&&AF?"Touch":""}`, {
        count: (0, Fc.e)(cF.count),
        goal: (0, Fc.e)(cF.goal),
        target: cF.target && sF(cF.target.labelKey)
      }), iF = cF.goal > 0, bF = cF.skippable ? () => {
        IF.skip(cF.owner)
      } : null, oF = du(), rF = eu(IF, zu(cF), "go" === cF.action ? IF.go : null, bF, oF.compact), GF = "go" === cF.action && (0, RF.jsxs)(Rc.m, {
        className: "GreenvilleTutorialCardGo",
        touchPressOn: "pointerup",
        onClick: IF.go,
        children: [sF("greenvilleGame:tutGo"), rF && (0, RF.jsx)(Du, {
          keyCode: "KeyY"
        })]
      });
      return (0, RF.jsx)(Xu, {
        wide: KF,
        fold: oF,
        heading: (0, RF.jsxs)(RF.Fragment, {
          children: [(0, RF.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: uF
          }), iF && (0, RF.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, Fc.e)(Math.min(cF.count, cF.goal)), "/", (0, Fc.e)(cF.goal)]
          })]
        }),
        compactAction: GF,
        body: iF && (0, RF.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, RF.jsx)("span", {
            style: {
              width: `${Math.min(100,100*cF.count/cF.goal)}%`
            }
          })
        }),
        actions: (GF || bF) && (0, RF.jsxs)(RF.Fragment, {
          children: [GF, bF && (0, RF.jsx)(Tu, {
            owner: cF.owner,
            skip: bF,
            showKey: rF
          })]
        })
      })
    }

    function Pu(FF) {
      let {
        card: cF,
        controller: IF,
        wide: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)(), AF = () => {
        IF.skip("guide")
      }, uF = du(), iF = eu(IF, zu(cF), null, AF, uF.compact);
      return (0, RF.jsx)(Xu, {
        wide: KF,
        fold: uF,
        jobs: !0,
        heading: (0, RF.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: sF("greenvilleGame:tutJobsTitle")
        }),
        body: (0, RF.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: cF.places.map((FF => (0, RF.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, RF.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, RF.jsx)(BF.c, {
                itemName: xK[Lu[FF]],
                amount: 0
              })
            }), (0, RF.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: qK(sF, FF)
            }), (0, RF.jsx)(Rc.m, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                IF.goTo(FF)
              },
              children: sF("greenvilleGame:tutGo")
            })]
          }, FF)))
        }),
        actions: (0, RF.jsx)(Tu, {
          owner: "guide",
          skip: AF,
          showKey: iF
        })
      })
    }

    function Tu(FF) {
      let {
        owner: cF,
        skip: IF,
        showKey: KF
      } = FF;
      const {
        t: sF
      } = (0, PF.F)();
      return (0, RF.jsxs)(Rc.h, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: IF,
        children: [sF("guide" === cF ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis"), KF && (0, RF.jsx)(Du, {
          keyCode: "KeyX"
        })]
      })
    }

    function du() {
      const FF = (0, Ru.f)(),
        [cF, IF] = (0, sF.useState)(!1);
      return {
        phone: FF,
        expanded: cF,
        setExpanded: IF,
        compact: FF && !cF
      }
    }

    function Xu(FF) {
      let {
        wide: cF,
        fold: {
          phone: IF,
          expanded: KF,
          setExpanded: sF,
          compact: AF
        },
        jobs: uF = !1,
        heading: iF,
        compactAction: bF,
        body: oF,
        actions: rF
      } = FF;
      return (0, RF.jsxs)("div", {
        className: YF()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Wide: cF,
          Jobs: uF,
          Compact: AF
        }),
        children: [(0, RF.jsxs)("div", {
          className: "GreenvilleTutorialCardMain",
          children: [(0, RF.jsxs)("div", {
            className: "GreenvilleTutorialCardHead",
            children: [IF && (0, RF.jsxs)("button", {
              type: "button",
              className: "GreenvilleTutorialCardToggle",
              "aria-expanded": KF,
              ...(0, fA.h)((() => {
                sF(!KF)
              }), "pointerup"),
              children: [iF, (0, RF.jsx)("span", {
                className: "GreenvilleTutorialCardChevron",
                "aria-hidden": "true",
                children: KF ? "\u25b4" : "\u25be"
              })]
            }), !IF && iF, AF && bF]
          }), !AF && oF]
        }), !AF && rF && (0, RF.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: rF
        })]
      })
    }

    function yu(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(ru, null), (0, SF.g)(Ws, null);
      const {
        isTouchScreen: IF
      } = (0, aF.n)(["isTouchScreen"]), {
        t: KF
      } = (0, PF.F)(), sF = cF.getTarget(), AF = cF.getShownHome();
      return null === sF && null === AF ? null : (0, RF.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== sF && (0, RF.jsx)(Ys, {
          bind: cF.markers.bindMarker(Gu),
          look: "house",
          label: KF(sF.labelKey),
          extra: IF && (0, RF.jsx)(tc.b, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, RF.jsx)(tc.b, {
            name: "flag"
          })
        }), null !== AF && (0, RF.jsx)(Ys, {
          bind: cF.markers.bindMarker(ku),
          look: "house",
          label: KF("greenvilleGame:tutMarkHome"),
          children: (0, RF.jsx)(tc.b, {
            name: "house"
          })
        })]
      })
    }
    var lu = IF(42619),
      Hu = IF(42626);
    class Ou {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.muffle = IF, this.flash = document.createElement("div"), this.flashAnimation = null, this.thunders = new Set, this.flash.className = "GreenvilleLightningFlash", document.body.append(this.flash), FF.preloadSounds(["thunderRain"])
      }
      strike(FF, cF, IF) {
        const KF = this.api.getCameraPosition(),
          sF = Math.hypot(KF[0] - FF, KF[2] - cF);
        if (sF > 160) return;
        if ("underground" !== this.muffle()) {
          var AF;
          const FF = .55 * (1 - .6 * sF / 160) * (IF ? .35 : 1);
          null === (AF = this.flashAnimation) || void 0 === AF || AF.cancel(), this.flashAnimation = this.flash.animate([{
            opacity: 0
          }, {
            opacity: FF,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 450,
            easing: "ease-out"
          })
        }
        const uF = setTimeout((() => {
          this.thunders.delete(uF), this.api.playSound(this.localPlayerId, "thunderRain", .7 * (1 - sF / 160), .9 + .2 * Math.random()).setMuffle(this.muffle())
        }), sF / 60 * 1e3);
        this.thunders.add(uF)
      }
      dispose() {
        var FF;
        null === (FF = this.flashAnimation) || void 0 === FF || FF.cancel(), this.flash.remove();
        for (const cF of this.thunders) clearTimeout(cF);
        this.thunders.clear()
      }
    }
    const Uu = {
        rain: {
          style: Hu.e,
          rate: .6
        },
        storm: {
          style: Hu.e,
          rate: 1
        },
        snow: {
          style: {
            ...Hu.g,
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
      hu = "greenvilleWeatherView";
    class mu {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.name = IF, this.sound = null, FF.preloadSounds([IF])
      }
      set(FF, cF) {
        0 === FF ? this.stop() : this.sound ? this.sound.setRelativeVolume(FF).setMuffle(cF) : this.sound = this.api.playSound(this.localPlayerId, this.name, FF, 1, void 0, !0).setMuffle(cF)
      }
      stop() {
        var FF;
        null === (FF = this.sound) || void 0 === FF || FF.stop(), this.sound = null
      }
    }
    class nu {
      constructor(FF, cF, IF) {
        this.api = FF, this.localPlayerId = cF, this.publishWeather = IF, this.weather = "clear", this.shown = "clear", this.strength = 0, this.lastMs = 0, this.precipitation = null, this.rain = void 0, this.roofPatter = void 0, this.inSewers = !1, this.inCabin = !1, this.lightning = void 0, this.lightning = new Ou(FF, cF, (() => this.muffle())), this.rain = new mu(FF, cF, "rainLoop"), this.roofPatter = new mu(FF, cF, "rainOnRoofLoop"), FF.prepareSoundMuffle("underground")
      }
      OG(FF) {
        if ("weather" === FF[0]) this.weather = FF[1], this.publishWeather(this.weather);
        else if ("lightning" === FF[0]) {
          var cF, IF;
          this.lightning.strike(FF[1], FF[2], null !== (cF = null === (IF = this.precipitation) || void 0 === IF ? void 0 : IF.isRoofed()) && void 0 !== cF && cF)
        } else this.inCabin = FF[1]
      }
      getWeather() {
        return this.weather
      }
      frame(FF, cF) {
        this.inSewers = cF;
        const IF = performance.now(),
          KF = 0 === this.lastMs ? 0 : Math.min(IF - this.lastMs, 250);
        if (this.lastMs = IF, this.shown !== this.weather && 0 === this.strength) {
          var sF, AF;
          this.shown = this.weather;
          const FF = null === (sF = Uu[this.shown]) || void 0 === sF ? void 0 : sF.style;
          var uF;
          if (FF && FF !== (null === (AF = this.precipitation) || void 0 === AF ? void 0 : AF.style)) null === (uF = this.precipitation) || void 0 === uF || uF.dispose(), this.precipitation = new lu.d(this.api, FF)
        }
        const iF = this.shown === this.weather && "clear" !== this.shown ? 1 : 0;
        this.strength = iF > this.strength ? Math.min(iF, this.strength + KF / 2e4) : Math.max(iF, this.strength - KF / 2e4);
        const bF = Uu[this.shown];
        bF && this.precipitation.onAfterRender(FF, this.strength * bF.rate);
        const oF = (null === bF || void 0 === bF ? void 0 : bF.style) === Hu.e ? this.strength * bF.rate : 0;
        this.rain.set(.35 * oF, this.muffle()), this.roofPatter.set("cabin" === this.muffle() ? .4 * oF : 0, null)
      }
      dispose() {
        var FF;
        null === (FF = this.precipitation) || void 0 === FF || FF.dispose(), this.precipitation = null, this.rain.stop(), this.roofPatter.stop(), this.lightning.dispose()
      }
      muffle() {
        return this.inSewers ? "underground" : this.inCabin ? "cabin" : null
      }
    }
    const Zu = {
        farmGold: 1,
        oreGold: 1,
        deliveryGold: 1,
        regrowTimeScale: 1,
        smugglerPrice: 1
      },
      ju = {
        clear: Zu,
        rain: {
          ...Zu,
          farmGold: 1.2,
          regrowTimeScale: .6
        },
        storm: {
          ...Zu,
          deliveryGold: 1.5
        },
        snow: {
          ...Zu,
          oreGold: 1.3,
          deliveryGold: 1.3,
          regrowTimeScale: 1.4
        },
        fog: {
          ...Zu,
          smugglerPrice: .75
        }
      },
      Nu = {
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

    function wu(FF) {
      let {
        controller: cF
      } = FF;
      (0, SF.g)(hu, null);
      const {
        t: IF
      } = (0, PF.F)(), KF = cF ? cF.getWeather() : "clear";
      if ("clear" === KF) return null;
      const {
        modifier: sF,
        icon: AF,
        nameKey: uF,
        perkKey: iF,
        perk: bF
      } = Nu[KF], oF = IF(iF, {
        percent: Math.round(100 * Math.abs(ju[KF][bF] - 1))
      });
      return (0, RF.jsx)(zF.i, {
        placement: "statBars",
        children: (0, RF.jsxs)("div", {
          className: YF()("GreenvilleWeatherChip", sF),
          role: "img",
          "aria-label": `${IF(uF)}: ${oF}`,
          children: [(0, RF.jsx)(tc.b, {
            name: AF,
            className: "GreenvilleWeatherChipIcon"
          }), (0, RF.jsx)("span", {
            className: "GreenvilleWeatherChipPerk",
            children: oF
          })]
        })
      })
    }
    const Eu = function(FF, cF, IF, KF) {
      let rF, {
        localPlayerId: QF
      } = KF;
      const YF = new HK((FF => {
          AF.k.YG(lK, FF)
        })),
        zF = new kF((FF => {
          AF.k.YG(GF, FF)
        }), YF.holdFor),
        BF = {
          onGain: () => {
            rF.playSound(QF, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (FF, cF) => {
            rF.playSound(QF, "pickUp", .3, 1 + .5 * FF / Math.max(1, cF - 1))
          }
        },
        JF = [],
        SF = {
          open: FF => {
            for (const cF of JF) cF !== FF && cF.onMenuClosed();
            (0, bF.N)()
          },
          close: bF.m,
          dismiss: bF.p
        },
        VF = new tI((FF => {
          AF.k.YG(SI, FF)
        }), SF, ((FF, cF) => {
          rF.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: FF,
            greenvilleOreSellRequestId: cF
          })
        })),
        tF = new Vc((FF => {
          AF.k.YG(Jc, FF)
        }), SF, ((FF, cF) => {
          rF.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: FF,
            greenvilleDemolitionPickRequestId: cF
          })
        })),
        RF = new Uc((FF => {
          AF.k.YG(Hc, FF)
        }), SF, ((FF, cF) => {
          rF.sendMessageToServer("greenvilleGaragePick", {
            garageCar: FF,
            greenvilleGaragePickRequestId: cF
          })
        })),
        pF = new EK((FF => {
          AF.k.YG(jK, FF)
        })),
        fF = new rK((FF => {
          AF.k.YG(bK, FF)
        }), (FF => {
          AF.k.YG(oK, FF)
        })),
        MF = new cA(function(FF) {
          return "profIsland" === FF ? CA : LA
        }(IF), (FF => {
          AF.k.YG(gs, FF)
        }), (FF => {
          AF.k.YG(Ws, FF)
        }), (FF => {
          AF.k.YG(vs, FF)
        })),
        eF = new Rs((FF => {
          AF.k.YG(Vs, FF)
        }), SF, MF);
      let DF = null,
        LF = null,
        CF = null,
        xF = null;
      const aF = new Wc((FF => {
          AF.k.YG(Ec, FF)
        }), (FF => {
          AF.k.YG(gc, FF)
        }), SF, (FF => {
          rF.sendMessageToServer("greenvilleLumberAction", FF)
        })),
        qF = new OI((FF => {
          AF.k.YG(yI, FF)
        }), (FF => {
          AF.k.YG(lI, FF)
        }), SF, (FF => {
          rF.sendMessageToServer("greenvilleFarmAction", FF)
        })),
        PF = new lA((FF => {
          AF.k.YG(XA, FF)
        }), SF, ((FF, cF, IF) => {
          rF.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: FF,
            smugglerSlot: cF,
            greenvilleSmuggleRequestId: IF
          })
        }), (() => {
          (0, uF.b)(rF, QF)
        }));
      JF.push(VF, tF, RF, aF, qF, PF, eF);
      let TF = null,
        dF = null,
        XF = null;
      return {
        onCreate: FF => {
          rF = FF, MF.start(FF), DF = new Ss(pF), LF = new os(FF, pF), xF = IF ? null : new nu(FF, QF, (FF => {
            AF.k.YG(hu, FF)
          })), CF = new Bu(new oF.c(Bs, "greenvilleGame:marketDistance"), (FF => {
            AF.k.YG(ru, FF)
          }), (cF => {
            FF.sendMessageToServer("greenvilleTutorialAction", cF)
          }), YF.celebrate, MF), TF = (0, bF.Y)((0, sF.createElement)(sF.Fragment, null, (0, sF.createElement)(Au, {
            controller: fF,
            nav: MF
          }), (0, sF.createElement)(EF, {
            controller: zF
          }), (0, sF.createElement)(mK, {
            controller: YF
          }), (0, sF.createElement)(ks, {
            market: pF,
            markers: DF
          }), (0, sF.createElement)(yu, {
            controller: CF
          }), (0, sF.createElement)(Vu, {
            controller: CF
          }), (0, sF.createElement)(vK, {
            controller: pF
          }), (0, sF.createElement)(au, {
            controller: CF
          }), (0, sF.createElement)(qA, {
            controller: fF
          }), (0, sF.createElement)(wu, {
            controller: xF
          }), (0, sF.createElement)(PK, {
            controller: fF
          }, (0, sF.createElement)(xu), (0, sF.createElement)(MA, {
            controller: MF,
            onOpen: eF.open
          }), (0, sF.createElement)(oc, {
            sounds: BF
          }), (0, sF.createElement)(iK, {
            controller: qF
          }), (0, sF.createElement)(cs, {
            controller: pF
          }), (0, sF.createElement)(JI, {
            controller: aF
          })), (0, sF.createElement)(TA, {
            controller: fF
          })), {
            content: (0, sF.createElement)(sF.Fragment, null, (0, sF.createElement)(MI, {
              controller: VF
            }), (0, sF.createElement)(lc, {
              controller: tF
            }), (0, sF.createElement)(nc, {
              controller: RF
            }), (0, sF.createElement)(BI, {
              controller: aF
            }), (0, sF.createElement)(AK, {
              controller: qF
            }), (0, sF.createElement)(NA, {
              controller: PF
            }), (0, sF.createElement)(RA, {
              controller: eF,
              nav: MF
            })),
            onClose: () => {
              for (const FF of JF) FF.onMenuClosed()
            }
          }), dF = (0, bF.U)(eF.open), XF = (0, iF.t)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: eF.open
          })
        },
        onClose: () => {
          var FF;
          TF(), dF(), XF(), MF.dispose(), YF.dispose(), zF.dispose(), VF.dropPresses(), tF.dropPresses(), RF.dropPresses(), DF.waypoints.dispose(), LF.dispose(), aF.dropPresses(), qF.dropPresses(), CF.dispose(), PF.dropPresses(), null === (FF = xF) || void 0 === FF || FF.dispose()
        },
        onAfterRender: (FF, cF) => {
          var IF;
          const KF = rF.getPositionView(QF);
          DF.frame(cF, KF), LF.frame(), CF.frame(cF, KF), MF.frame(cF, KF, rF.isLocalPlayerInVehicle()), null === (IF = xF) || void 0 === IF || IF.frame(cF.cameraPosition, MF.isInSewers())
        },
        onReceivedMessageFromServer: (FF, cF) => {
          "greenvilleBackpack" === FF ? zF.OG(cF) : "greenvilleOreBuyer" === FF ? VF.OG(cF) : "greenvilleLumberMill" === FF ? aF.OG(cF) : "greenvilleDemolition" === FF ? tF.OG(cF) : "greenvilleGarage" === FF ? RF.OG(cF) : "greenvilleFarmBoard" === FF ? qF.OG(cF) : "greenvilleSmuggler" === FF ? PF.OG(cF) : "greenvilleMarket" === FF ? pF.OG(cF) : "greenvilleHud" === FF ? fF.OG(cF) : "greenvilleLevelUp" === FF ? YF.OG(cF) : "greenvillePlots" === FF ? MF.OG(cF) : "greenvilleMapMarkers" === FF ? MF.receiveMarkers(cF) : "greenvilleTutorial" === FF ? CF.OG(cF) : "greenvilleWeather" === FF && xF.OG(cF)
        }
      }
    }
  },
  42176: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => KF,
      e: () => AF
    });
    const KF = 1 / .6,
      sF = {
        kind: "smokePuff"
      };
    class AF {
      constructor(FF, cF, IF) {
        this.style = FF, this.capacity = cF, this.half = IF, this.particles = null, this.lastFrame = -1
      }
      emit(FF, cF, IF) {
        let AF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        return IF !== this.lastFrame && (this.lastFrame = IF, this.particles || (this.particles = FF.createParticles(function(FF, cF) {
          const [
            [IF, AF, uF],
            [iF, bF, oF]
          ] = FF.colours;
          return {
            texture: FF.soft ? sF : "square_particle",
            capacity: cF,
            minLifeTime: FF.life[0] / KF,
            maxLifeTime: FF.life[1] / KF,
            minEmitPower: FF.power[0] * KF,
            maxEmitPower: FF.power[1] * KF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * KF * KF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: [{
              timeFraction: 0,
              minColor: [IF, AF, uF, FF.alpha],
              maxColor: [iF, bF, oF, FF.alpha]
            }, {
              timeFraction: 1,
              minColor: [IF, AF, uF, 0],
              maxColor: [iF, bF, oF, 0]
            }],
            blendMode: FF.blendMode
          }
        }(this.style, this.capacity), {
          pos: cF,
          half: this.half
        })), this.particles.moveTo(cF, this.half), this.particles.emit(AF), !0)
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null
      }
    }
  },
  42619: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => sF
    });
    var KF = IF(120);
    class sF {
      constructor(FF, cF) {
        this.api = FF, this.style = cF, this.tier = void 0, this.boxHalfExtents = void 0, this.system = null, this.at = [0, 0, 0], this.last = [0, 0, 0], this.budget = 0, this.lastMs = 0, this.roofed = !1, this.nextRoofCheckMs = 0, this.tier = (0, KF.isMobile)() ? cF.touch : cF.desktop;
        const {
          half: IF,
          low: sF,
          high: AF
        } = cF.box;
        this.boxHalfExtents = [IF, (AF - sF) / 2, IF]
      }
      onAfterRender(FF) {
        let cF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        const IF = performance.now(),
          KF = 0 === this.lastMs ? 0 : Math.min(IF - this.lastMs, 250) / 1e3;
        this.lastMs = IF;
        const {
          half: sF,
          low: AF,
          high: uF
        } = this.style.box, iF = Math.hypot(FF[0] - this.last[0], FF[1] - this.last[1], FF[2] - this.last[2]) > sF;
        if (this.last[0] = FF[0], this.last[1] = FF[1], this.last[2] = FF[2], iF && this.dispose(), (iF || IF >= this.nextRoofCheckMs) && (this.nextRoofCheckMs = IF + 250, this.roofed = this.hasRoof(FF)), !this.api.particlesEnabled()) return void this.dispose();
        const bF = this.tier.perS * cF;
        if (this.roofed || bF <= 0) return void(this.budget = 0);
        const oF = this.at;
        let rF;
        oF[0] = FF[0], oF[1] = FF[1] + (AF + uF) / 2, oF[2] = FF[2], this.system ? (this.budget = Math.min(this.budget + bF * KF, bF / 4), rF = Math.floor(this.budget), this.budget -= rF) : (this.system = this.api.createParticles({
          ...this.style.particles,
          capacity: this.tier.capacity,
          emitRate: 0
        }, {
          pos: oF,
          half: this.boxHalfExtents
        }), rF = this.style.prefill ? Math.floor(this.tier.capacity / 2) : 0), rF > 0 && (this.system.moveTo(oF, this.boxHalfExtents), this.system.emit(rF))
      }
      isRoofed() {
        return this.roofed
      }
      dispose() {
        var FF;
        null === (FF = this.system) || void 0 === FF || FF.dispose(), this.system = null
      }
      hasRoof(FF) {
        let [cF, IF, KF] = FF;
        const sF = Math.floor(cF),
          AF = Math.floor(KF);
        let uF = 0;
        for (let iF = Math.floor(IF) + 1; iF <= Math.floor(IF) + this.style.box.high; iF++)
          if (uF = this.api.isSolidToPlayerBlockId(this.api.getBlockId(sF, iF, AF)) ? uF + 1 : 0, uF >= this.style.roofThickness) return !0;
        return !1
      }
    }
  },
  42582: (FF, cF, IF) => {
    function KF(FF) {
      return document.querySelector(`.HotBar [data-inven-idx="${FF}"]`)
    }
    IF.d(cF, {
      e: () => KF
    })
  },
  42626: (FF, cF, IF) => {
    IF.d(cF, {
      e: () => GF,
      g: () => bF
    });
    var KF = IF(3339),
      sF = IF(42176);

    function AF(FF, cF, IF, KF) {
      let [sF, AF, uF] = FF;
      return [{
        timeFraction: 0,
        minColor: [sF, AF, uF, 0]
      }, {
        timeFraction: IF,
        minColor: [sF, AF, uF, cF]
      }, {
        timeFraction: KF,
        minColor: [sF, AF, uF, cF]
      }, {
        timeFraction: 1,
        minColor: [sF, AF, uF, 0]
      }]
    }
    const uF = [8, 12],
      iF = .3,
      bF = {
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
          minLifeTime: uF[0] / sF.d,
          maxLifeTime: uF[1] / sF.d,
          minEmitPower: 1.1 * sF.d * .8,
          maxEmitPower: 1.1 * sF.d * 1.2,
          minSize: .05,
          maxSize: .13,
          gravity: [0, 0, 0],
          dir1: [-.3, -1, -.3],
          dir2: [iF, -1, iF],
          colorGradients: AF([245, 250, 255], .9, .12, .85),
          blendMode: KF.g.Standard
        },
        prefill: !0,
        roofThickness: 4
      },
      oF = [.9, 1.2],
      rF = [.04, .1],
      GF = {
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
          minLifeTime: oF[0] / sF.d,
          maxLifeTime: oF[1] / sF.d,
          minEmitPower: 14 * sF.d * .9,
          maxEmitPower: 14 * sF.d * 1.1,
          minSize: .04,
          maxSize: .07,
          gravity: [0, 0, 0],
          dir1: [rF[0], -1, rF[0]],
          dir2: [rF[1], -1, rF[1]],
          colorGradients: AF([190, 210, 235], .6, .08, .9),
          blendMode: KF.g.Standard
        },
        prefill: !1,
        roofThickness: 1
      }
  },
  42599: (FF, cF, IF) => {
    IF.d(cF, {
      d: () => iF,
      f: () => uF
    });
    var KF = IF(11284);
    const sF = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      AF = [150, 150, 150],
      uF = -2147483648;
    class iF {
      constructor(FF) {
        this.averages = FF, this.byId = new Map
      }
      get(FF) {
        var cF, IF, uF, iF, bF;
        const oF = this.byId.get(FF);
        if (void 0 !== oF) return oF;
        const rF = null !== (cF = null === (IF = KF.g[FF]) || void 0 === IF ? void 0 : IF.name) && void 0 !== cF ? cF : "",
          GF = rF.split("|")[0],
          kF = null !== (uF = this.averages[rF]) && void 0 !== uF ? uF : this.averages[GF],
          QF = null !== (iF = null !== (bF = null === kF || void 0 === kF ? void 0 : kF[0]) && void 0 !== bF ? bF : sF[GF]) && void 0 !== iF ? iF : 0 === (null === kF || void 0 === kF ? void 0 : kF.length) ? null : AF;
        return this.byId.set(FF, QF), QF
      }
      getDrawnIds() {
        const FF = new Uint8Array(65536);
        for (let cF = 1; cF < 65536; cF++) void 0 !== KF.g[cF] && null !== this.get(cF) && (FF[cF] = 1);
        return FF
      }
      drawPixel(FF, cF, IF, KF, sF, AF) {
        const iF = function(FF, cF, IF) {
            const KF = FF - cF + (FF - IF);
            return Math.max(.65, Math.min(1.2, .97 + .055 * KF))
          }(KF, sF === uF ? KF : sF, AF === uF ? KF : AF),
          bF = this.get(IF);
        FF[cF] = bF[0] * iF, FF[cF + 1] = bF[1] * iF, FF[cF + 2] = bF[2] * iF, FF[cF + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);