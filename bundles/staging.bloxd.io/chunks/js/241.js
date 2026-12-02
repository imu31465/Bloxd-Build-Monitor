export const id = 241;
export const ids = [241];
export const modules = {
  36478: (UU, oU, yU) => {
    yU.d(oU, {
      e: () => RU,
      h: () => VU,
      i: () => DU
    });
    var qU = yU(68);
    const RU = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(UU) {
        var oU;
        return null !== (oU = this.inFlight.get(UU)) && void 0 !== oU ? oU : 0
      }
      setInFlight(UU, oU) {
        this.getInFlight(UU) !== oU && (this.inFlight.set(UU, oU), this.notify())
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      getLanding(UU) {
        var oU, yU;
        return null !== (oU = null === (yU = this.landings.get(UU)) || void 0 === yU ? void 0 : yU.at(-1)) && void 0 !== oU ? oU : null
      }
      hasLanding(UU, oU) {
        var yU, qU;
        return null !== (yU = null === (qU = this.landings.get(UU)) || void 0 === qU ? void 0 : qU.includes(oU)) && void 0 !== yU && yU
      }
      addLanding(UU, oU) {
        var yU;
        const qU = null !== (yU = this.landings.get(UU)) && void 0 !== yU ? yU : [];
        return this.landings.set(UU, [...qU, oU]), this.notify(), () => {
          this.landings.set(UU, this.landings.get(UU).filter((UU => UU !== oU))), this.notify()
        }
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    };

    function DU(UU, oU) {
      const [yU, DU] = (0, qU.useState)((() => RU.getInFlight(UU)));
      return (0, qU.useLayoutEffect)((() => {
        const oU = () => {
          DU(RU.getInFlight(UU))
        };
        return oU(), RU.subscribe(oU)
      }), [UU]), Math.max(0, oU - yU)
    }

    function VU(UU, oU) {
      let yU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, qU.useLayoutEffect)((() => {
        if (yU) return RU.addLanding(UU, oU.current)
      }), [UU, oU, yU])
    }
  },
  42573: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => RU
    });
    var qU = yU(42575);
    async function RU() {
      const {
        averageColors: UU
      } = await yU.e(257).then((() => yU(36643)));
      return new qU.d(UU)
    }
  },
  42552: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => MU
    });
    var qU = yU(39602),
      RU = yU(1440),
      DU = yU(1510),
      VU = yU(41426),
      kU = yU(41480);
    class MU {
      constructor(UU, oU) {
        var yU;
        this.classes = UU, this.distanceKey = oU, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Np = !1, this.mF = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.mF), null === (yU = window.visualViewport) || void 0 === yU || yU.addEventListener("resize", this.mF)
      }
      bindMarker(UU) {
        const oU = this.refs.get(UU);
        if (oU) return oU;
        const yU = oU => {
          var qU;
          null === (qU = this.markers.get(UU)) || void 0 === qU || qU.stopObserving(), this.markers.delete(UU), oU && !this.Np ? (this.markers.set(UU, this.mount(oU)), this.refs.set(UU, yU)) : this.refs.delete(UU)
        };
        return this.refs.set(UU, yU), yU
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(UU) {
        this.render = UU
      }
      update(UU, oU, yU, qU, RU) {
        const DU = this.markers.get(UU);
        DU && (DU.target ??= [0, 0, 0], DU.target[0] = oU, DU.target[1] = yU, DU.target[2] = qU, this.place(DU), this.mo(DU, RU && Math.hypot(oU - RU[0], yU - RU[1], qU - RU[2])))
      }
      dispose() {
        var UU;
        this.Np = !0, window.removeEventListener("resize", this.mF), null === (UU = window.visualViewport) || void 0 === UU || UU.removeEventListener("resize", this.mF);
        for (const oU of this.markers.values()) oU.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(UU) {
        const {
          render: oU,
          viewport: yU
        } = this;
        if (!oU || !UU.target) return;
        const qU = (50 - oU.screenBandPct.y) / 100 * yU.height,
          RU = {
            x: UU.halfSize.width + 8,
            top: UU.halfSize.height + 8,
            bottom: UU.halfSize.height + UU.labelsBelow + qU
          },
          DU = oU.projectWorldPosToViewport(UU.target),
          MU = null !== DU && void 0 !== DU ? DU : oU.projectWorldPosToScreenPos(UU.target),
          ZU = (0, kU.e)({
            x: MU.x,
            y: MU.y,
            text: DU
          }, RU, yU);
        (0, VU.c)(UU.root, Math.round(100 * ZU.x) / 100, Math.round(100 * ZU.y) / 100)
      }
      mo(UU, oU) {
        if (null === oU) return void(null !== UU.metres && (UU.metres = null, UU.distance.textContent = ""));
        const yU = Date.now();
        (null === UU.metres || (0, qU.e)(oU, UU.metres, UU.metresShownAt)) && (UU.metres = Math.round(oU), UU.metresShownAt = yU, UU.distance.textContent = (0, RU.B)(DU.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(UU.metres)
        }))
      }
      mount(UU) {
        const oU = {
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
          yU = UU.querySelector(`.${this.classes.labels}`),
          qU = new ResizeObserver((() => {
            oU.halfSize = {
              width: Math.max(UU.offsetWidth, yU.offsetWidth) / 2,
              height: UU.offsetHeight / 2
            }, oU.labelsBelow = yU.offsetTop + yU.offsetHeight - UU.offsetHeight, this.place(oU)
          }));
        return qU.observe(UU, {
          box: "border-box"
        }), qU.observe(yU, {
          box: "border-box"
        }), oU.stopObserving = () => {
          qU.disconnect()
        }, oU
      }
    }
  },
  42560: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      default: () => TV
    });
    const qU = ["market", "demolition", "mining", "woodcutting", "farming"];
    var RU = yU(68),
      DU = yU(28),
      VU = yU(41648),
      kU = yU(3799),
      MU = yU(3796),
      ZU = yU(42552),
      nU = yU(4935);
    const TU = "greenvilleBackpackView";
    class hU {
      constructor(UU, oU) {
        this.MT = UU, this.onCentredBurst = oU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      HT(UU) {
        if ("hide" === UU[0]) this.view = null;
        else if ("show" === UU[0]) {
          var oU, yU;
          const qU = UU[3];
          this.view = {
            capacity: UU[1],
            shardsPerItem: UU[2],
            total: qU.reduce(((UU, oU) => {
              let [, yU] = oU;
              return UU + yU
            }), 0),
            contents: qU,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (oU = null === (yU = this.view) || void 0 === yU ? void 0 : yU.unload) && void 0 !== oU ? oU : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${UU[0]} with no backpack shown`);
          if ("unload" === UU[0]) {
            const oU = this.view.total >= this.view.capacity && !(0, nU.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: UU[1],
                bursting: oU
              }
            }, oU && this.startBurst()
          } else {
            var qU, RU;
            const oU = UU[1],
              yU = this.view.contents.find((UU => {
                let [yU] = UU;
                return yU === oU
              })),
              DU = this.view.contents.filter((UU => {
                let [yU] = UU;
                return yU !== oU
              })),
              VU = null !== (qU = null === yU || void 0 === yU ? void 0 : yU[1]) && void 0 !== qU ? qU : 0,
              kU = null !== (RU = null === yU || void 0 === yU ? void 0 : yU[2]) && void 0 !== RU ? RU : 0;
            "shard" === UU[0] ? this.view = {
              ...this.view,
              contents: [...DU, [oU, VU, kU + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...DU, [oU, VU + 1, 0]],
              arrival: {
                item: oU,
                token: ++this.arrivalToken,
                fromShards: kU > 0
              }
            }
          }
        }
        this.MT(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var UU;
          this.burstTimer = null;
          const oU = null === (UU = this.view) || void 0 === UU ? void 0 : UU.unload;
          oU && (this.view = {
            ...this.view,
            unload: {
              ...oU,
              bursting: !1
            }
          }, this.MT(this.view))
        }), 900)
      }
    }
    var PU = yU(1350),
      pU = yU.n(PU),
      mU = yU(39550),
      CU = yU(2325),
      wU = yU(4084),
      KU = yU(1793);
    const FU = "data:image/png;base64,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";
    var eU = yU(1548);
    const lU = (0, RU.forwardRef)((function(UU, oU) {
      let {
        contents: yU,
        capacity: qU,
        full: RU,
        children: DU
      } = UU;
      const VU = [...yU].sort(((UU, oU) => {
        let [yU] = UU, [qU] = oU;
        return yU.localeCompare(qU)
      }));
      let kU = 0;
      return (0, eU.jsxs)("div", {
        ref: oU,
        className: "GreenvilleBackpackBag",
        children: [DU, (0, eU.jsx)("img", {
          className: pU()("GreenvilleBackpackArt", {
            Full: RU
          }),
          src: FU,
          alt: "",
          draggable: !1
        }), (0, eU.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: VU.map((UU => {
            let [oU, yU] = UU;
            const RU = Math.min(1 - kU, yU / qU),
              DU = (0, eU.jsx)(rU, {
                item: oU,
                below: kU,
                share: RU
              }, oU);
            return kU += RU, DU
          }))
        })]
      })
    }));

    function sU() {
      const UU = new Image;
      UU.src = FU, UU.decode().catch((UU => {
        console.error("[greenville] backpack art failed to load", UU)
      }))
    }
    const rU = (0, RU.memo)((function(UU) {
      let {
        item: oU,
        below: yU,
        share: qU
      } = UU;
      return (0, eU.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${yU})`,
          height: `calc(var(--rise) * ${qU} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((UU, yU) => (0, eU.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, eU.jsx)(CU.d, {
            itemName: oU,
            amount: 0
          })
        }, yU)))
      })
    }));
    var aU = yU(76),
      OU = yU(21),
      JU = yU(2390),
      GU = yU(1440);
    const YU = [{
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

    function QU(UU, oU) {
      const yU = UU.getBoundingClientRect(),
        qU = oU.left + oU.width / 2 - (yU.left + yU.width / 2);
      return UU.animate([{
        transform: `translate(${qU}px, ${oU.bottom-yU.bottom}px) scale(${oU.width/yU.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function AU(UU) {
      let {
        view: oU,
        bursting: yU,
        bagRef: qU,
        cornerBag: DU,
        leftFrom: VU
      } = UU;
      const {
        t: kU
      } = (0, GU.J)(), {
        isTouchScreen: MU
      } = (0, OU.q)(["isTouchScreen"]), ZU = (0, RU.useRef)(null), TU = (0, RU.useRef)(yU).current;
      return (0, RU.useLayoutEffect)((() => {
        const UU = ZU.current,
          oU = TU || (0, nU.d)() ? null : QU(UU, DU.current.getBoundingClientRect());
        return () => {
          VU.current = UU.getBoundingClientRect(), null === oU || void 0 === oU || oU.cancel()
        }
      }), [TU, DU, VU]), (0, RU.useLayoutEffect)((() => {
        if (!yU || (0, nU.d)()) return;
        const UU = qU.current.animate(YU, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          UU.cancel()
        }
      }), [yU, qU]), (0, aU.createPortal)((0, eU.jsxs)("div", {
        className: pU()("GreenvilleBackpackSpotlight", {
          Bursting: yU
        }),
        role: "status",
        children: [(0, eU.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: kU("greenvilleGame:backpackFull")
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, eU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, eU.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, eU.jsx)("div", {
            ref: ZU,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, eU.jsx)(lU, {
              ref: qU,
              contents: oU.contents,
              capacity: oU.capacity,
              full: !yU
            })
          })]
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: [MU && kU("greenvilleGame:backpackReturnSurfaceTouch"), !MU && (0, eU.jsxs)(eU.Fragment, {
            children: [(0, eU.jsx)(JU.d, {
              noaAction: "SpecialAction2"
            }), kU("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var HU = yU(2335),
      bU = yU(42564);
    const xU = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let NU = 1;

    function zU(UU) {
      let {
        x: oU,
        y: yU
      } = UU;
      return {
        x: Math.min(Math.max(oU, 32), window.innerWidth - 32),
        y: Math.min(Math.max(yU, 32), window.innerHeight - 32)
      }
    }

    function vU(UU) {
      let {
        unload: oU,
        from: yU
      } = UU;
      const qU = (0, wU.b)(),
        [DU, VU] = (0, RU.useState)([]),
        [kU, MU] = (0, RU.useState)([]),
        ZU = (0, RU.useRef)(null),
        TU = (0, RU.useRef)(null === oU || void 0 === oU ? void 0 : oU.token);
      (0, RU.useLayoutEffect)((() => {
        if (null !== oU && oU.token !== TU.current && (TU.current = oU.token, !qU && !(0, nU.d)())) {
          const UU = function(UU, oU) {
            const yU = Math.max(1, Math.min(4, Math.floor(14 / UU.items.length))),
              qU = [];
            for (const [DU, VU] of UU.items) {
              const UU = Math.min(VU, yU);
              for (let oU = 0; oU < UU; oU++) qU.push({
                item: DU,
                gain: oU === UU - 1 ? VU : null
              })
            }
            const RU = {
              x: oU.left + oU.width / 2,
              y: oU.top + .55 * oU.height
            };
            return qU.map(((UU, yU) => {
              let {
                item: DU,
                gain: VU
              } = UU;
              const kU = (240 * (yU + .5) / qU.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                MU = oU.height * (.6 + .35 * Math.random());
              return {
                id: NU++,
                item: DU,
                order: yU,
                from: RU,
                burstTo: zU({
                  x: RU.x + Math.cos(kU) * MU,
                  y: RU.y + Math.sin(kU) * MU
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: VU
              }
            }))
          }(oU, yU.current.getBoundingClientRect());
          VU((oU => [...oU, ...UU]))
        }
      }), [oU]), (0, RU.useEffect)((() => () => {
        var UU;
        null === (UU = ZU.current) || void 0 === UU || UU.cancel()
      }), []);
      const hU = (0, RU.useCallback)(((UU, oU) => {
          var yU;
          null !== oU && void 0 !== oU && oU.slot && (null === (yU = ZU.current) || void 0 === yU || yU.cancel(), ZU.current = oU.element.animate(xU, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== oU && null !== UU.gain) {
            const yU = oU.element.getBoundingClientRect(),
              qU = {
                id: UU.id,
                item: UU.item,
                count: UU.gain,
                at: {
                  x: yU.left + yU.width / 2,
                  y: yU.top
                }
              };
            MU((UU => [...UU, qU]))
          }
          VU((oU => oU.filter((oU => oU.id !== UU.id))))
        }), []),
        PU = (0, RU.useCallback)((UU => {
          MU((oU => oU.filter((oU => oU.id !== UU))))
        }), []);
      return (0, aU.createPortal)((0, eU.jsxs)(eU.Fragment, {
        children: [DU.map((UU => (0, eU.jsx)(gU, {
          flight: UU,
          onLanded: hU
        }, UU.id))), kU.map((UU => (0, eU.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: UU.at.x,
            top: UU.at.y
          },
          onAnimationEnd: () => {
            PU(UU.id)
          },
          children: ["+", UU.count, (0, eU.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, eU.jsx)(CU.d, {
              itemName: UU.item,
              amount: 0
            })
          })]
        }, UU.id)))]
      }), document.body)
    }

    function tU(UU, oU, yU) {
      let {
        x: qU,
        y: RU
      } = UU;
      return `translate(${qU}px, ${RU}px) scale(${oU}) rotate(${yU}deg)`
    }

    function gU(UU) {
      let {
        flight: oU,
        onLanded: yU
      } = UU;
      const qU = (0, RU.useRef)(null);
      return (0, RU.useEffect)((() => {
        const {
          from: UU,
          burstTo: RU,
          spinDeg: DU,
          order: VU
        } = oU, kU = qU.current, MU = kU.animate([{
          transform: tU(UU, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: tU(RU, 1.3, DU),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * VU,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let ZU = null;
        return MU.onfinish = () => {
          const UU = function(UU) {
            const oU = HU.gameBridge.latest("hotbar").items.findIndex((oU => (null === oU || void 0 === oU ? void 0 : oU.name) === UU)),
              yU = -1 === oU ? null : (0, bU.c)(oU);
            if (null !== yU) return {
              element: yU,
              slot: !0
            };
            const qU = document.querySelector(".HotBar");
            return null === qU ? null : {
              element: qU,
              slot: !1
            }
          }(oU.item);
          if (null === UU) return void yU(oU, null);
          const qU = UU.element.getBoundingClientRect();
          ZU = kU.animate([{
            transform: tU(RU, 1.3, DU),
            easing: "ease-out"
          }, {
            transform: tU({
              x: RU.x,
              y: RU.y - 24
            }, 1.4, 1.1 * DU),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: tU({
              x: qU.left + qU.width / 2,
              y: qU.top + qU.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * VU,
            fill: "both"
          }), ZU.onfinish = () => {
            yU(oU, UU)
          }
        }, () => {
          MU.onfinish = null, MU.cancel(), null !== ZU && (ZU.onfinish = null, ZU.cancel())
        }
      }), [oU, yU]), (0, eU.jsx)("div", {
        ref: qU,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, eU.jsx)(CU.d, {
          itemName: oU.item,
          amount: 0
        })
      })
    }
    const LU = [{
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
      IU = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let BU = 1;

    function jU(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(TU, null), (0, RU.useEffect)(sU, []);
      const yU = oU.getView();
      return null === yU ? null : (0, eU.jsx)(mU.d, {
        placement: "bottomLeft",
        children: (0, eU.jsx)(SU, {
          view: yU
        })
      })
    }

    function SU(UU) {
      let {
        view: oU
      } = UU;
      const yU = (0, wU.b)(),
        [qU, DU] = (0, RU.useState)([]),
        VU = (0, RU.useRef)(null),
        kU = (0, RU.useRef)(null),
        MU = (0, RU.useRef)(null),
        ZU = (0, RU.useRef)(null),
        TU = (0, RU.useRef)([]),
        hU = (0, RU.useRef)({
          arrival: oU.arrival,
          showToken: oU.showToken
        }),
        {
          arrival: PU,
          showToken: mU,
          unload: KU
        } = oU,
        FU = null !== KU && KU.bursting;
      (0, RU.useLayoutEffect)((() => {
        var UU;
        if (mU !== hU.current.showToken) DU([]);
        else if (null !== PU && PU.token !== (null === (UU = hU.current.arrival) || void 0 === UU ? void 0 : UU.token) && !(0, nU.d)()) {
          const UU = {
            id: BU++,
            item: PU.item,
            fromShards: PU.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          DU((oU => oU.length < 6 ? [...oU, UU] : oU))
        }
        hU.current = {
          arrival: PU,
          showToken: mU
        }
      }), [PU, mU]), (0, RU.useEffect)((() => () => {
        for (const UU of TU.current) UU.cancel()
      }), []);
      const sU = (0, RU.useCallback)((() => {
          for (const UU of TU.current) UU.cancel();
          TU.current = [VU.current.animate(LU, {
            duration: 300,
            easing: "ease-out"
          }), ZU.current.animate(IU, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        rU = (0, RU.useCallback)((UU => {
          DU((oU => oU.filter((oU => oU.id !== UU)))), sU()
        }), [sU]),
        aU = oU.total - qU.length,
        OU = aU >= oU.capacity,
        JU = !yU && (OU || FU);
      (0, RU.useLayoutEffect)((() => {
        const UU = MU.current;
        if (JU || null === UU) return;
        if (MU.current = null, (0, nU.d)()) return;
        const oU = QU(VU.current, UU);
        return () => {
          oU.cancel()
        }
      }), [JU]);
      const GU = oU.contents.map((UU => {
          let [yU, RU, DU] = UU;
          const VU = qU.filter((UU => UU.item === yU)),
            kU = VU.some((UU => UU.fromShards));
          return [yU, RU - VU.length, kU ? oU.shardsPerItem : DU]
        })),
        YU = GU.filter((UU => {
          let [, oU, yU] = UU;
          return oU > 0 || yU > 0
        })).reverse().slice(0, 4);
      return (0, eU.jsxs)("div", {
        className: pU()("GreenvilleBackpack", {
          Away: JU
        }),
        children: [(0, eU.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, eU.jsx)("span", {
            ref: ZU,
            className: pU()("GreenvilleBackpackTotal", {
              Full: OU
            }),
            children: aU
          }), (0, eU.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", oU.capacity]
          })]
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, eU.jsx)(lU, {
            ref: VU,
            contents: GU,
            capacity: oU.capacity,
            full: OU,
            children: qU.map((UU => (0, eU.jsx)(uU, {
              drop: UU,
              onLanded: rU
            }, UU.id)))
          }), JU && (0, eU.jsx)(AU, {
            view: oU,
            bursting: FU,
            bagRef: kU,
            cornerBag: VU,
            leftFrom: MU
          }), (0, eU.jsx)(vU, {
            unload: KU,
            from: JU ? kU : VU
          }), (0, eU.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: YU.length > 0 && (0, eU.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: YU.map((UU => {
                let [yU, qU, RU] = UU;
                return (0, eU.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, eU.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, eU.jsx)(CU.d, {
                      itemName: yU,
                      amount: 0
                    })
                  }), qU > 0 && (0, eU.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", qU]
                  }), RU > 0 && (0, eU.jsx)(dU, {
                    shards: RU,
                    shardsPerItem: oU.shardsPerItem
                  })]
                }, yU)
              }))
            })
          })]
        })]
      })
    }

    function dU(UU) {
      let {
        shards: oU,
        shardsPerItem: yU
      } = UU;
      return (0, eU.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: yU
        }, ((UU, yU) => (0, eU.jsx)("span", {
          className: pU()("GreenvilleBackpackShard", {
            Filled: yU < oU
          })
        }, yU)))
      })
    }

    function uU(UU) {
      let {
        drop: oU,
        onLanded: yU
      } = UU;
      const qU = (0, RU.useRef)(null);
      return (0, RU.useLayoutEffect)((() => {
        const {
          driftEm: UU,
          spinDeg: RU
        } = oU, DU = qU.current.animate([{
          transform: `translate(${UU}em, -3.2em) rotate(${RU}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*UU}em, -2.4em) rotate(${.7*RU}deg) scale(1.1)`,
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
        return DU.onfinish = () => {
          yU(oU.id)
        }, () => {
          DU.onfinish = null, DU.cancel()
        }
      }), [oU, yU]), (0, eU.jsx)("div", {
        ref: qU,
        className: "GreenvilleBackpackFalling",
        children: (0, eU.jsx)(CU.d, {
          itemName: oU.item,
          amount: 0
        })
      })
    }
    var XU = yU(36495),
      EU = yU(3761),
      WU = yU(36478);
    const cU = "gold",
      iU = "Gold Coin";

    function fU() {
      var UU, oU;
      return null !== (UU = null === (oU = (0, EU.g)("currencyAmounts")) || void 0 === oU ? void 0 : oU[cU].amount) && void 0 !== UU ? UU : 0
    }
    const Uo = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      oo = [{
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
    let yo = 1;

    function qo(UU) {
      var oU;
      let {
        sounds: yU
      } = UU;
      const qU = null === (oU = (0, EU.g)("currencyAmounts")) || void 0 === oU ? void 0 : oU[cU];
      return !qU || qU.hidden ? null : (0, eU.jsx)(Ro, {
        gold: qU.amount,
        sounds: yU
      })
    }

    function Ro(UU) {
      let {
        gold: oU,
        sounds: yU
      } = UU;
      const qU = (0, wU.b)(),
        [DU, VU] = (0, RU.useState)([]),
        kU = (0, RU.useRef)(null),
        MU = (0, RU.useRef)(null),
        ZU = (0, RU.useRef)(null),
        TU = (0, RU.useRef)(null),
        hU = (0, RU.useRef)(oU);
      (0, RU.useLayoutEffect)((() => {
        const UU = oU - hU.current;
        if (hU.current = oU, !(UU <= 0) && (yU.onGain(), !qU && !(0, nU.d)())) {
          const oU = function(UU) {
            const oU = Math.max(1, Math.min(8, Math.floor(UU))),
              yU = Math.floor(UU / oU),
              qU = [];
            for (let RU = 0; RU < oU; RU++) {
              const DU = -Math.PI / 2 + (1 === oU ? 0 : 2.4 * (RU / (oU - 1) - .5)) + .3 * (Math.random() - .5),
                VU = 40 + 35 * Math.random();
              qU.push({
                id: yo++,
                burst: {
                  x: Math.cos(DU) * VU,
                  y: Math.sin(DU) * VU
                },
                gold: RU === oU - 1 ? UU - yU * (oU - 1) : yU,
                delayMs: 45 * RU,
                step: RU,
                steps: oU
              })
            }
            return qU
          }(UU);
          VU((UU => [...UU, ...oU.slice(0, Math.max(0, 24 - UU.length))]))
        }
      }), [oU]), (0, RU.useEffect)((() => () => {
        var UU;
        null === (UU = ZU.current) || void 0 === UU || UU.cancel()
      }), []), (0, RU.useLayoutEffect)((() => () => {
        WU.e.setInFlight(cU, 0)
      }), []);
      const PU = (0, RU.useCallback)(((UU, oU) => {
          TU.current = oU, yU.onCoinLanded(UU.step, UU.steps), VU((oU => oU.filter((oU => {
            let {
              id: yU
            } = oU;
            return yU !== UU.id
          }))))
        }), [yU]),
        pU = DU.length,
        mU = (0, RU.useRef)(pU);
      (0, RU.useEffect)((() => {
        var UU, oU;
        pU < mU.current && (null === (UU = ZU.current) || void 0 === UU || UU.cancel(), ZU.current = (null !== (oU = TU.current) && void 0 !== oU ? oU : kU.current).animate(0 === pU ? oo : Uo, {
          duration: 0 === pU ? 380 : 160,
          easing: "ease-out"
        }));
        mU.current = pU
      }), [pU]);
      const KU = DU.reduce(((UU, oU) => UU + oU.gold), 0);
      return (0, RU.useLayoutEffect)((() => {
        WU.e.setInFlight(cU, KU)
      }), [KU]), (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, eU.jsxs)("div", {
            ref: kU,
            className: "GreenvilleGoldPurseBody",
            children: [(0, eU.jsx)("span", {
              ref: MU,
              className: "GreenvilleGoldPurseIcon",
              children: (0, eU.jsx)(CU.d, {
                itemName: iU,
                amount: 0
              })
            }), (0, eU.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, XU.g)(Math.max(0, oU - KU))
            })]
          })
        }), (0, aU.createPortal)(DU.map((UU => (0, eU.jsx)(Do, {
          coin: UU,
          target: MU,
          onLanded: PU
        }, UU.id))), document.body)]
      })
    }

    function Do(UU) {
      let {
        coin: oU,
        target: yU,
        onLanded: qU
      } = UU;
      const DU = (0, RU.useRef)(null),
        [VU] = (0, RU.useState)((() => WU.e.getLanding(cU))),
        [kU, MU] = (0, RU.useState)(null !== VU);
      return (0, RU.useEffect)((() => {
        const UU = (null !== VU && void 0 !== VU ? VU : yU.current).getBoundingClientRect(),
          {
            burst: RU
          } = oU,
          kU = window.innerWidth / 2,
          ZU = window.innerHeight / 2,
          nU = UU.left + UU.width / 2,
          TU = UU.top + UU.height / 2,
          hU = DU.current.animate([{
            transform: `translate(${kU}px, ${ZU}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${kU+.7*RU.x}px, ${ZU+.7*RU.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${kU+RU.x}px, ${ZU+RU.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${kU+RU.x}px, ${ZU+RU.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${nU}px, ${TU}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: oU.delayMs,
            fill: "both"
          });
        let PU = hU;
        PU.onfinish = () => {
          qU(oU, VU)
        };
        const pU = WU.e.subscribe((() => {
          var UU;
          if (null === VU || PU !== hU || WU.e.hasLanding(cU, VU)) return;
          const RU = yU.current.getBoundingClientRect();
          hU.commitStyles(), PU = DU.current.animate([{
            transform: `translate(${RU.left+RU.width/2}px, ${RU.top+RU.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + oU.delayMs - Number(null !== (UU = hU.currentTime) && void 0 !== UU ? UU : 0)),
            easing: "ease-in",
            fill: "both"
          }), PU.onfinish = () => {
            qU(oU, null)
          }, hU.onfinish = null, hU.cancel(), MU(!1)
        }));
        return () => {
          pU(), PU.onfinish = null, PU.cancel()
        }
      }), [oU, yU, VU, qU]), (0, eU.jsx)("div", {
        ref: DU,
        className: pU()("GreenvilleGoldCoin", {
          IntoMenu: kU
        }),
        children: (0, eU.jsx)(CU.d, {
          itemName: iU,
          amount: 0
        })
      })
    }
    var Vo = yU(41408);
    class ko {
      constructor(UU) {
        this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
          this.timer = null, this.onTimedOut()
        }
      }
      start() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vo.b;
        this.timer ??= setTimeout(this.onTimeout, UU)
      }
      restart() {
        this.stop(), this.start()
      }
      stop() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
    }
    class Mo {
      constructor(UU, oU) {
        this.send = UU, this.onAnswersTimedOut = oU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          const UU = performance.now();
          for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= Vo.b;) this.unanswered.shift();
          this.waitForOldest(), this.onAnswersTimedOut()
        }, this.answerTimer = new ko(this.onAnswerTimeout)
      }
      getPending() {
        return this.unanswered.map((UU => {
          let {
            request: oU
          } = UU;
          return oU
        }))
      }
      JT() {
        return 0 === this.unanswered.length
      }
      push(UU) {
        const oU = this.nextId++;
        this.unanswered.push({
          request: UU,
          id: oU,
          sentAtMs: performance.now()
        }), this.answerTimer.start(), this.send(UU, oU)
      }
      takeAnswer(UU) {
        const oU = this.unanswered.findIndex((oU => oU.id === UU));
        if (-1 === oU) return null;
        const {
          request: yU
        } = this.unanswered[oU];
        return this.unanswered.splice(0, oU + 1), this.waitForOldest(), yU
      }
      clear() {
        this.unanswered = [], this.answerTimer.stop()
      }
      waitForOldest() {
        this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Vo.b - performance.now()))
      }
    }
    class Zo {
      constructor(UU, oU, yU) {
        this.confirmed = UU, this.send = oU, this.onAnswersTimedOut = yU, this.sent = void 0, this.AZ = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
          this.sendHeld() || this.onAnswersTimedOut()
        }, this.answerTimer = new ko(this.onAnswerTimeout)
      }
      confirm(UU) {
        this.confirmed = UU
      }
      getLastPending() {
        var UU, oU;
        return null !== (UU = this.AZ) && void 0 !== UU ? UU : null === (oU = this.sent) || void 0 === oU ? void 0 : oU.OP
      }
      getLatest() {
        var UU;
        return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
      }
      JT() {
        return void 0 === this.sent
      }
      push(UU) {
        void 0 === this.sent ? this.sendPick(UU) : this.AZ = UU
      }
      takeAnswer(UU, oU) {
        var yU;
        this.confirmed = oU, UU === (null === (yU = this.sent) || void 0 === yU ? void 0 : yU.id) && (this.answerTimer.stop(), this.sendHeld())
      }
      clear() {
        this.sent = void 0, this.AZ = void 0, this.answerTimer.stop()
      }
      sendPick(UU) {
        this.sent = {
          OP: UU,
          id: this.nextId++
        }, this.answerTimer.restart(), this.send(UU, this.sent.id)
      }
      sendHeld() {
        const UU = this.AZ;
        return this.sent = void 0, this.AZ = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
      }
    }
    class no {
      constructor(UU, oU, yU) {
        this.closed = UU, this.MT = oU, this.menu = yU, this.view = void 0, this.dismiss = () => {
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
        this.view = UU, this.MT(UU)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const To = "greenvilleDepotView",
      ho = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Po extends no {
      constructor(UU, oU, yU) {
        super(ho, UU, oU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.OP = UU => {
          const oU = this.getView();
          UU !== oU.picked && (this.picks.push(UU), this.set({
            ...oU,
            picked: UU,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            picked: this.picks.getLatest()
          })
        }, this.picks = new Zo(0, yU, this.onAnswersTimedOut)
      }
      HT(UU) {
        if ("openDepot" === UU[0]) {
          const oU = UU[4];
          null !== oU && this.picks.takeAnswer(oU, UU[2]);
          const yU = this.getView();
          if (null !== oU && !yU.open) return;
          this.picks.confirm(UU[2]);
          const qU = this.picks.getLatest(),
            RU = !yU.open;
          this.show({
            open: !0,
            explosives: UU[1],
            picked: qU,
            selected: RU ? qU : yU.selected,
            level: UU[3],
            line: RU ? "demolitionDepotIntro" : yU.line
          })
        } else "closeDepot" !== UU[0] && "hide" !== UU[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var po = yU(1721),
      mo = yU(1799),
      Co = yU(36456),
      wo = yU(5132),
      Ko = yU(2306),
      Fo = yU(5897);

    function eo(UU) {
      var oU;
      let {
        item: yU,
        className: qU
      } = UU;
      return (0, eU.jsx)(Ko.c, {
        className: qU,
        text: null !== (oU = (0, Co.displayNameOf)((0, wo.e)(yU))) && void 0 !== oU ? oU : yU
      })
    }

    function so(UU) {
      let {
        item: oU
      } = UU;
      return (0, eU.jsx)(CU.d, {
        itemName: oU,
        amount: 0
      })
    }

    function ro(UU) {
      let {
        open: oU,
        onDismiss: yU,
        title: qU,
        className: RU,
        headerExtra: DU,
        tabs: VU,
        status: kU,
        children: MU
      } = UU;
      const ZU = `${RU}Title`;
      return (0, eU.jsx)(Fo.e, {
        show: oU,
        close: yU,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, eU.jsxs)("section", {
          className: pU()("GreenvilleBoard", RU),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ZU,
          children: [(0, eU.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, eU.jsx)("h2", {
              id: ZU,
              className: "VisuallyHidden",
              children: qU
            }), DU, (0, eU.jsx)(mo.i, {
              onClick: yU
            })]
          }), VU, (0, eU.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: MU
          }), kU && (0, eU.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: kU.speaker
            }), kU.line]
          })]
        })
      })
    }

    function ao(UU) {
      let {
        tabs: oU,
        selected: yU,
        onSelect: qU
      } = UU;
      return (0, eU.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: oU.map((UU => {
          const oU = UU.id === yU;
          return (0, eU.jsxs)("button", {
            type: "button",
            className: pU()("GreenvilleBoardTab", {
              Selected: oU
            }),
            "aria-pressed": oU,
            "data-pad-tab": !0,
            "data-pad-selected": oU ? "true" : void 0,
            onClick: () => {
              qU(UU.id)
            },
            children: [UU.label, UU.badge]
          }, UU.id)
        }))
      })
    }

    function Oo(UU) {
      let {
        className: oU,
        roomy: yU = !1,
        children: qU
      } = UU;
      return (0, eU.jsx)("div", {
        className: pU()("GreenvilleBoardTiles", oU, {
          Roomy: yU
        }),
        style: yU ? {
          "--tile-columns": (DU = RU.Children.count(qU), DU <= 3 ? DU : Math.min(4, Math.ceil(DU / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: qU
      });
      var DU
    }

    function Jo(UU) {
      let {
        icon: oU,
        name: yU,
        selected: qU,
        locked: RU = !1,
        className: DU,
        onSelect: VU,
        children: kU
      } = UU;
      return (0, eU.jsxs)("button", {
        type: "button",
        className: pU()("GreenvilleBoardTile", DU, {
          Selected: qU,
          Locked: RU
        }),
        "aria-pressed": qU,
        "data-pad-default-focus": qU || void 0,
        onClick: VU,
        children: [(0, eU.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: oU
        }), (0, eU.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: yU
        }), kU]
      })
    }

    function Go(UU) {
      let {
        icon: oU,
        name: yU,
        badges: qU,
        children: RU
      } = UU;
      return (0, eU.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, eU.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, eU.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: oU
            })
          }), (0, eU.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, eU.jsx)("h3", {
              children: yU
            }), qU && (0, eU.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: qU
            })]
          })]
        }), RU]
      })
    }

    function Yo(UU) {
      let {
        level: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, eU.jsx)(po.c, {
          name: "lock"
        }), yU("greenvilleGame:boardLevelBadge", {
          level: oU
        })]
      })
    }

    function Qo() {
      const {
        t: UU
      } = (0, GU.J)();
      return (0, eU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:demolitionDepotPicked")
      })
    }

    function Ao(UU) {
      let {
        line: oU,
        picked: yU,
        level: qU
      } = UU;
      const RU = oU[3];
      return (0, eU.jsxs)(eU.Fragment, {
        children: [yU && (0, eU.jsx)(Qo, {}), RU > qU && (0, eU.jsx)(Yo, {
          level: RU
        })]
      })
    }

    function Ho(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), RU = oU.selected, DU = oU.explosives[RU], [VU, kU, MU, ZU, nU] = DU, TU = RU === oU.picked, hU = ZU > oU.level;
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(so, {
          item: VU
        }),
        name: qU(`greenvilleGame:${kU}`),
        badges: hU && (0, eU.jsx)(Yo, {
          level: ZU
        }),
        children: [(0, eU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: qU(`greenvilleGame:${MU}`)
        }), (0, eU.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: qU("greenvilleGame:demolitionDepotMaxLive", {
            count: nU
          })
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [TU && (0, eU.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: qU("greenvilleGame:demolitionDepotPicked")
          }), !TU && (0, eU.jsx)(mo.e, {
            disabled: hU,
            onClick: () => {
              yU.OP(RU)
            },
            children: qU("greenvilleGame:demolitionDepotLoad")
          }), hU && (0, eU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: qU("greenvilleGame:demolitionDepotLocked", {
              level: ZU
            })
          })]
        })]
      })
    }

    function bo(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, KU.l)(To, oU.getView()),
        {
          t: qU
        } = (0, GU.J)();
      return 0 === yU.explosives.length ? null : (0, eU.jsxs)(ro, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, eU.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: qU("greenvilleGame:demolitionDepotLevel", {
            level: yU.level
          })
        }),
        status: {
          speaker: qU("greenvilleGame:demolitionGrubnikName"),
          line: qU(`greenvilleGame:${yU.line}`)
        },
        children: [(0, eU.jsx)(Oo, {
          roomy: !0,
          children: yU.explosives.map(((UU, RU) => {
            const [DU, VU, kU, MU, ZU] = UU;
            return (0, eU.jsxs)(Jo, {
              icon: (0, eU.jsx)(so, {
                item: DU
              }),
              name: qU(`greenvilleGame:${VU}`),
              selected: RU === yU.selected,
              locked: MU > yU.level,
              className: pU()("GreenvilleDepotCrate", {
                Picked: RU === yU.picked
              }),
              onSelect: () => {
                oU.select(RU)
              },
              children: [(0, eU.jsx)(Ao, {
                line: UU,
                picked: RU === yU.picked,
                level: yU.level
              }), (0, eU.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: qU("greenvilleGame:demolitionDepotMaxLive", {
                  count: ZU
                })
              }), (0, eU.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: qU(`greenvilleGame:${kU}`)
              })]
            }, DU)
          }))
        }), (0, eU.jsx)(Ho, {
          view: yU,
          controller: oU
        })]
      })
    }
    const xo = "greenvilleGarageView",
      No = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class zo extends no {
      constructor(UU, oU, yU) {
        super(No, UU, oU), this.picks = void 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.OP = UU => {
          UU !== this.picks.getLastPending() && (this.picks.push(UU), this.set({
            ...this.getView(),
            out: UU,
            awaiting: !this.picks.JT(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const UU = this.getView();
          UU.open && this.set({
            ...UU,
            out: this.picks.getLatest(),
            awaiting: !this.picks.JT()
          })
        }, this.picks = new Zo(null, yU, this.onAnswersTimedOut)
      }
      HT(UU) {
        if ("open" === UU[0]) {
          var oU;
          const yU = UU[3];
          null !== yU && this.picks.takeAnswer(yU, UU[2]);
          const qU = this.getView();
          if (null !== yU && !qU.open) return;
          this.picks.confirm(UU[2]);
          const RU = UU[1],
            DU = this.picks.getLatest(),
            VU = !qU.open;
          this.show({
            open: !0,
            cars: RU,
            out: DU,
            awaiting: !this.picks.JT(),
            selected: VU ? null !== (oU = null !== DU && void 0 !== DU ? DU : RU[0]) && void 0 !== oU ? oU : null : qU.selected,
            line: VU ? "dealershipGarageIntro" : qU.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function vo() {
      const {
        t: UU
      } = (0, GU.J)();
      return (0, eU.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: UU("greenvilleGame:dealershipGarageOut")
      })
    }

    function to(UU) {
      let {
        car: oU,
        out: yU,
        awaiting: qU,
        controller: RU
      } = UU;
      const {
        t: DU
      } = (0, GU.J)();
      return (0, eU.jsx)(Go, {
        icon: (0, eU.jsx)(so, {
          item: oU
        }),
        name: (0, eU.jsx)(eo, {
          item: oU
        }),
        children: (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [yU && (0, eU.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: DU("greenvilleGame:dealershipGarageOut")
          }), (0, eU.jsx)(mo.e, {
            disabled: yU && qU,
            onClick: () => {
              RU.OP(oU)
            },
            children: DU(yU ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function go(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, KU.l)(xo, oU.getView()),
        {
          t: qU
        } = (0, GU.J)(),
        RU = 0 === yU.cars.length;
      return (0, eU.jsxs)(ro, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: qU("greenvilleGame:dealershipDelName"),
          line: qU(RU ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${yU.line}`)
        },
        children: [!RU && (0, eU.jsx)(Oo, {
          roomy: !0,
          children: yU.cars.map((UU => {
            const qU = UU === yU.out;
            return (0, eU.jsx)(Jo, {
              icon: (0, eU.jsx)(so, {
                item: UU
              }),
              name: (0, eU.jsx)(eo, {
                item: UU
              }),
              selected: UU === yU.selected,
              className: pU()("GreenvilleGarageBay", {
                Out: qU
              }),
              onSelect: () => {
                oU.select(UU)
              },
              children: qU && (0, eU.jsx)(vo, {})
            }, UU)
          }))
        }), null !== yU.selected && (0, eU.jsx)(to, {
          car: yU.selected,
          out: yU.selected === yU.out,
          awaiting: yU.awaiting,
          controller: oU
        })]
      })
    }
    const Lo = {
        kind: "intro"
      },
      Io = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Lo
      };

    function Bo(UU) {
      let [oU, yU, qU, RU, DU, VU] = UU;
      return {
        slot: oU,
        titleKey: yU,
        items: qU,
        exp: RU,
        gold: DU,
        pn: VU,
        ready: qU.every((UU => {
          let [, oU, yU] = UU;
          return yU >= oU
        }))
      }
    }

    function jo(UU, oU) {
      return "sell" === oU.action ? function(UU, oU) {
        const yU = UU.sellLines.map((UU => {
          const [yU, , qU] = UU;
          return null !== oU && oU !== yU ? UU : [yU, 0, qU]
        }));
        return {
          ...UU,
          sellLines: yU
        }
      }(UU, oU.item) : "accept" === oU.action ? function(UU, oU) {
        var yU;
        const qU = UU.orders[oU];
        return {
          ...UU,
          tracked: null !== (yU = UU.tracked) && void 0 !== yU ? yU : oU,
          orders: UU.orders.map((UU => UU === qU ? {
            ...UU,
            pn: !0
          } : UU)),
          sellLines: UU.sellLines.map((UU => {
            const [oU, yU, RU] = UU, DU = qU.items.find((UU => {
              let [yU] = UU;
              return yU === oU
            }));
            return void 0 === DU ? UU : [oU, Math.max(0, yU - DU[1]), RU]
          }))
        }
      }(UU, oU.slot) : "track" === oU.action ? {
        ...UU,
        tracked: oU.slot
      } : {
        ...UU,
        delivering: [...UU.delivering, oU.slot]
      }
    }
    const So = "greenvilleLumberMillView",
      uo = "greenvilleLumberTrackerView";
    class Xo extends no {
      constructor(UU, oU, yU, qU) {
        super(Io, UU, yU), this.publishTracker = oU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Lo, this.selectTab = UU => {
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
          this.findOrder(UU).pn || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          this.getView().tracked !== UU && this.findOrder(UU).pn && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const oU = this.findOrder(UU);
          oU.pn && oU.ready && !this.getView().delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = UU => {
          this.getView().sellLines.some((oU => {
            let [yU, qU] = oU;
            return qU > 0 && (null === UU || UU === yU)
          })) && this.queue({
            action: "sell",
            item: UU
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new Mo(((UU, oU) => {
          qU(function(UU, oU) {
            return "sell" === UU.action ? {
              lumberAction: "sell",
              lumberSellItem: UU.item,
              greenvilleLumberRequestId: oU
            } : {
              lumberAction: UU.action,
              lumberSlot: UU.slot,
              greenvilleLumberRequestId: oU
            }
          }(UU, oU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      HT(UU) {
        if ("open" === UU[0]) {
          const yU = UU[5],
            qU = null === yU ? null : this.commands.takeAnswer(yU),
            RU = !this.getView().open;
          if (null !== yU && RU) return;
          if (RU) this.onReopened(UU);
          else if (null !== qU) {
            var oU;
            this.line = null !== (oU = function(UU, oU, yU) {
              if ("deliver" === UU.action) {
                const [, qU] = oU[1][UU.slot];
                return yU[1][UU.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: qU
                }
              }
              if ("sell" !== UU.action) return null;
              let qU = 0;
              return oU[3].forEach(((oU, RU) => {
                let [DU, VU] = oU;
                null !== UU.item && UU.item !== DU || (qU += Math.max(0, VU - yU[3][RU][1]))
              })), qU > 0 ? {
                kind: "bought",
                count: qU
              } : null
            }(qU, this.board, UU)) && void 0 !== oU ? oU : this.line
          }
          this.board = UU, this.show(this.getBoardView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : Bo(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(UU) {
        return this.getView().orders.find((oU => oU.slot === UU))
      }
      onReopened(UU) {
        let [, oU, , yU] = UU;
        const qU = oU.map(Bo).find((UU => UU.pn && UU.ready)),
          RU = yU.findIndex((UU => {
            let [, oU] = UU;
            return oU > 0
          }));
        void 0 === qU && -1 !== RU || (this.tab = "orders"), void 0 !== qU && (this.selectedSlot = qU.slot), -1 === RU || this.selectedWood < yU.length && yU[this.selectedWood][1] > 0 || (this.selectedWood = RU), this.line = Lo
      }
      getBoardView() {
        const [, UU, oU, yU, qU] = this.board;
        let RU = {
          open: !0,
          orders: UU.map(Bo),
          tracked: oU,
          sellLines: yU,
          level: qU,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const DU of this.commands.getPending()) RU = jo(RU, DU);
        return RU
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var Eo = yU(1695),
      Wo = yU(2385);

    function co(UU) {
      let {
        amount: oU,
        item: yU = iU,
        AZ: qU,
        inTile: RU = !1,
        iconRef: DU
      } = UU;
      return (0, eU.jsx)(Eo.h, {
        delayShow: 200,
        hoverOnly: RU,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, eU.jsx)(io, {
          item: yU,
          amount: oU,
          AZ: qU
        }),
        children: (0, eU.jsxs)("span", {
          className: pU()("GreenvilleBoardChip", {
            Short: void 0 !== qU && qU < oU
          }),
          children: [(0, eU.jsx)("span", {
            ref: DU,
            className: "GreenvilleBoardChipIcon",
            children: (0, eU.jsx)(so, {
              item: yU
            })
          }), oU.toLocaleString()]
        })
      })
    }

    function io(UU) {
      let {
        item: oU,
        amount: yU,
        AZ: qU
      } = UU;
      const {
        t: RU
      } = (0, GU.J)(), DU = (0, Wo.g)("itemInfo", (UU => UU[oU]));
      return (0, eU.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, eU.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, eU.jsx)(so, {
              item: oU
            })
          }), (0, eU.jsx)(eo, {
            item: oU,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === DU || void 0 === DU ? void 0 : DU.description) && (0, eU.jsx)(Ko.c, {
          text: DU.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== qU && (0, eU.jsxs)("div", {
          className: pU()("GreenvilleChipTooltipHeld", {
            Short: qU < yU
          }),
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: RU("greenvilleGame:boardYouHave")
          }), (0, eU.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: qU.toLocaleString()
            }), ` / ${yU.toLocaleString()}`]
          }), (0, eU.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, eU.jsx)("span", {
              style: {
                width: (yU > 0 ? 100 * Math.min(1, qU / yU) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function fo(UU) {
      let {
        children: oU
      } = UU;
      const yU = (0, RU.useRef)(null);
      (0, WU.h)(cU, yU);
      const qU = (0, WU.i)(cU, fU());
      return (0, eU.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [oU, (0, eU.jsx)(co, {
          amount: qU,
          iconRef: yU
        })]
      })
    }

    function Uy(UU, oU, yU) {
      const qU = (0, RU.useRef)({
          slot: UU,
          pn: oU
        }),
        DU = (0, RU.useRef)(-1 / 0);
      return (0, RU.useLayoutEffect)((() => {
        qU.current.slot === UU && qU.current.pn && !oU && (DU.current = performance.now()), qU.current = {
          slot: UU,
          pn: oU
        }
      }), [UU, oU]), () => {
        performance.now() - DU.current >= 500 && yU(UU)
      }
    }
    const oy = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function yy(UU, oU) {
      return UU.pn ? UU.ready ? "Ready" : UU.slot === oU ? "Tracking" : "Accepted" : "New"
    }

    function qy(UU) {
      let {
        state: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsx)("span", {
        className: pU()("GreenvilleBoardBadge GreenvilleLumberState", oU, {
          Muted: "Accepted" === oU
        }),
        children: yU(`greenvilleGame:${oy[oU]}`)
      })
    }

    function Ry(UU) {
      let {
        order: oU
      } = UU;
      return (0, eU.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: oU.items.map((UU => {
          let [oU, yU, qU] = UU;
          const RU = qU >= yU;
          return (0, eU.jsxs)("span", {
            className: pU()("GreenvilleLumberNeed", {
              Met: RU
            }),
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, eU.jsx)(so, {
                item: oU
              })
            }), (0, eU.jsx)(eo, {
              item: oU,
              className: "GreenvilleLumberNeedName"
            }), (0, eU.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(qU, yU).toLocaleString(), "/", yU.toLocaleString()]
            }), (0, eU.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: RU && "\u2713"
            })]
          }, oU)
        }))
      })
    }

    function Dy(UU) {
      let {
        order: oU,
        inTile: yU = !1
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, eU.jsx)(co, {
          amount: oU.gold,
          inTile: yU
        }), (0, eU.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: qU("greenvilleGame:boardExpGain", {
            exp: oU.exp
          })
        })]
      })
    }

    function Vy(UU) {
      let {
        view: oU,
        order: yU,
        controller: qU
      } = UU;
      const {
        t: RU
      } = (0, GU.J)(), {
        slot: DU,
        items: VU,
        pn: kU,
        ready: MU
      } = yU, ZU = Uy(DU, kU, qU.accept), nU = VU.reduce(((UU, oU) => {
        let [, yU, qU] = oU;
        return UU + Math.max(0, yU - qU)
      }), 0);
      return (0, eU.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!kU && (0, eU.jsx)(mo.e, {
          onClick: ZU,
          children: RU("greenvilleGame:lumberBoardAccept")
        }), kU && (0, eU.jsx)(mo.l, {
          disabled: !MU,
          loading: oU.delivering.includes(DU),
          onClick: () => {
            qU.deliver(DU)
          },
          children: RU("greenvilleGame:lumberBoardDeliver")
        }), kU && !MU && (0, eU.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: RU("greenvilleGame:lumberBoardDeliverMissing", {
            count: nU
          })
        }), kU && DU !== oU.tracked && (0, eU.jsx)(mo.S, {
          onClick: () => {
            qU.track(DU)
          },
          children: RU("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function ky(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), RU = oU.orders[oU.selectedSlot], DU = yy(RU, oU.tracked), VU = RU.pn && RU.slot === oU.tracked;
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(so, {
          item: RU.items[0][0]
        }),
        name: qU(`greenvilleGame:${RU.titleKey}`),
        badges: (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)(qy, {
            state: DU
          }), VU && "Ready" === DU && (0, eU.jsx)(qy, {
            state: "Tracking"
          })]
        }),
        children: [(0, eU.jsx)(Ry, {
          order: RU
        }), (0, eU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:lumberBoardReward")
            }), (0, eU.jsx)("dd", {
              children: (0, eU.jsx)(Dy, {
                order: RU
              })
            })]
          })
        }), (0, eU.jsx)(Vy, {
          view: oU,
          order: RU,
          controller: yU
        })]
      })
    }

    function My(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)(Oo, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: oU.orders.map((UU => {
            const RU = yy(UU, oU.tracked);
            return (0, eU.jsxs)(Jo, {
              icon: (0, eU.jsx)(so, {
                item: UU.items[0][0]
              }),
              name: qU(`greenvilleGame:${UU.titleKey}`),
              selected: UU.slot === oU.selectedSlot,
              className: pU()("GreenvilleLumberTicket", RU),
              onSelect: () => {
                yU.selectOrder(UU.slot)
              },
              children: [(0, eU.jsx)(qy, {
                state: RU
              }), (0, eU.jsx)(Ry, {
                order: UU
              }), (0, eU.jsx)(Dy, {
                order: UU,
                inTile: !0
              })]
            }, UU.slot)
          }))
        }), (0, eU.jsx)(ky, {
          view: oU,
          controller: yU
        })]
      })
    }

    function Zy(UU) {
      let {
        item: oU
      } = UU;
      return (0, eU.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, eU.jsx)(so, {
          item: oU
        })
      })
    }

    function ny(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), [RU, DU, VU] = oU.sellLines[oU.selectedWood], kU = function(UU, oU) {
        let yU = 0,
          qU = 0;
        for (const RU of UU.orders)
          if (RU.pn)
            for (const [UU, DU, VU] of RU.items) UU === oU && (yU += DU, qU = VU);
        return Math.min(yU, qU)
      }(oU, RU), MU = oU.sellLines.some((UU => {
        let [, oU] = UU;
        return oU > 0
      }));
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(Zy, {
          item: RU
        }),
        name: (0, eU.jsx)(eo, {
          item: RU
        }),
        badges: DU > 0 && (0, eU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: qU("greenvilleGame:lumberBoardSellHeld", {
            count: DU
          })
        }),
        children: [(0, eU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:boardYouHave")
            }), (0, eU.jsx)("dd", {
              children: (kU + DU).toLocaleString()
            })]
          }), (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:lumberBoardSellKept")
            }), (0, eU.jsx)("dd", {
              children: kU.toLocaleString()
            })]
          }), (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:lumberBoardSellSpare")
            }), (0, eU.jsx)("dd", {
              className: pU()("GreenvilleLumberSpare", {
                None: 0 === DU
              }),
              children: DU.toLocaleString()
            })]
          }), (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:lumberBoardSellEach")
            }), (0, eU.jsx)("dd", {
              children: (0, eU.jsx)(co, {
                amount: VU
              })
            })]
          })]
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, eU.jsxs)(mo.l, {
            disabled: 0 === DU,
            onClick: () => {
              yU.sell(RU)
            },
            children: [DU > 0 && qU("greenvilleGame:lumberBoardSell", {
              count: DU
            }), 0 === DU && qU(kU > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, eU.jsx)(mo.e, {
            disabled: !MU,
            onClick: () => {
              yU.sell(null)
            },
            children: qU("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function Ty(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)(Oo, {
          className: "GreenvilleLumberWoodPile",
          children: oU.sellLines.map(((UU, RU) => {
            let [DU, VU, kU] = UU;
            return (0, eU.jsxs)(Jo, {
              icon: (0, eU.jsx)(Zy, {
                item: DU
              }),
              name: (0, eU.jsx)(eo, {
                item: DU
              }),
              selected: RU === oU.selectedWood,
              className: pU()("GreenvilleLumberWood", {
                Spare: VU > 0
              }),
              onSelect: () => {
                yU.selectWood(RU)
              },
              children: [VU > 0 && (0, eU.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: qU("greenvilleGame:lumberBoardSellHeld", {
                  count: VU
                })
              }), (0, eU.jsx)(co, {
                amount: kU,
                inTile: !0
              })]
            }, DU)
          }))
        }), (0, eU.jsx)(ny, {
          view: oU,
          controller: yU
        })]
      })
    }

    function hy(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, KU.l)(So, oU.getView()),
        {
          t: qU
        } = (0, GU.J)(),
        RU = function(UU) {
          const {
            t: oU
          } = (0, GU.J)();
          return "delivered" === UU.kind ? oU("greenvilleGame:lumberTimbertoothThanks", {
            order: oU(`greenvilleGame:${UU.titleKey}`)
          }) : "bought" === UU.kind ? oU("greenvilleGame:lumberTimbertoothBought", {
            count: UU.count
          }) : oU("greenvilleGame:lumberBoardIntro")
        }(yU.line);
      if (0 === yU.orders.length) return null;
      const DU = yU.orders.filter((UU => UU.pn && UU.ready)).length,
        VU = yU.sellLines.reduce(((UU, oU) => {
          let [, yU] = oU;
          return UU + yU
        }), 0);
      return (0, eU.jsxs)(ro, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, eU.jsx)(fo, {
          children: (0, eU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: qU("greenvilleGame:lumberBoardLevel", {
              level: yU.level
            })
          })
        }),
        tabs: (0, eU.jsx)(ao, {
          tabs: [{
            id: "orders",
            label: qU("greenvilleGame:lumberBoardOrders"),
            badge: DU > 0 && (0, eU.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: qU("greenvilleGame:lumberBoardReadyCount", {
                count: DU
              })
            })
          }, {
            id: "sell",
            label: qU("greenvilleGame:lumberBoardSellHeading"),
            badge: VU > 0 && (0, eU.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: qU("greenvilleGame:lumberBoardSellHeld", {
                count: VU
              })
            })
          }],
          selected: yU.tab,
          onSelect: oU.selectTab
        }),
        status: {
          speaker: qU("greenvilleGame:lumberTimbertoothName"),
          line: RU
        },
        children: ["orders" === yU.tab && (0, eU.jsx)(My, {
          view: yU,
          controller: oU
        }), "sell" === yU.tab && (0, eU.jsx)(Ty, {
          view: yU,
          controller: oU
        })]
      })
    }

    function Py(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(uo, null);
      const {
        t: yU
      } = (0, GU.J)(), qU = oU.getTracker();
      return null === qU ? null : (0, eU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, eU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yU(`greenvilleGame:${qU.titleKey}`)
        }), (0, eU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: qU.items.map((UU => {
            let [oU, yU, qU] = UU;
            return (0, eU.jsxs)("li", {
              className: pU()("GreenvilleTrackerRow", {
                Done: qU >= yU
              }),
              children: [(0, eU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, eU.jsx)(CU.d, {
                  itemName: oU,
                  amount: 0
                })
              }), (0, eU.jsx)(eo, {
                item: oU,
                className: "GreenvilleTrackerLabel"
              }), (0, eU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(qU, yU), "/", yU]
              })]
            }, oU)
          }))
        }), qU.ready && (0, eU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yU("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const py = "greenvilleOreBuyerView",
      my = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class Cy extends no {
      constructor(UU, oU, yU) {
        super(my, UU, oU), this.sales = void 0, this.serverLines = [], this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.sell = UU => {
          this.getView().lines.some((oU => {
            let [yU, , , qU] = oU;
            return qU > 0 && (null === UU || UU === yU)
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
        }, this.sales = new Mo(yU, this.onAnswersTimedOut)
      }
      HT(UU) {
        if ("close" !== UU[0]) {
          const [, oU, yU] = UU, qU = "open" === UU[0] ? UU[3] : null;
          null !== qU && this.sales.takeAnswer(qU);
          const RU = this.getView();
          if ((null !== qU || "refresh" === UU[0]) && !RU.open) return;
          this.serverLines = oU;
          const DU = oU.findIndex((UU => UU[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: RU.open ? RU.selected : Math.max(0, DU),
            level: yU
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const UU = this.sales.getPending();
        return this.serverLines.map((oU => {
          const [yU, qU, RU, , DU] = oU;
          return UU.some((UU => null === UU || UU === yU)) ? [yU, qU, RU, 0, DU] : oU
        }))
      }
    }

    function wy(UU) {
      let {
        line: oU,
        level: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), [, , RU, DU, VU] = oU;
      return (0, eU.jsxs)(eU.Fragment, {
        children: [DU > 0 && (0, eU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: qU("greenvilleGame:oreBuyerHeld", {
            count: DU
          })
        }), RU > yU && (0, eU.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, eU.jsx)(po.c, {
            name: "lock"
          }), qU("greenvilleGame:boardLevelBadge", {
            level: RU
          })]
        }), RU <= yU && VU && (0, eU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: qU("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Ky(UU) {
      let {
        line: oU
      } = UU;
      return (0, eU.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, eU.jsx)(so, {
          item: oU[0]
        })
      })
    }

    function Fy(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), RU = oU.lines[oU.selected], [DU, VU, kU, MU, ZU] = RU, nU = kU > oU.level, TU = oU.lines.some((UU => UU[3] > 0));
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(Ky, {
          line: RU
        }),
        name: (0, eU.jsx)(eo, {
          item: DU
        }),
        badges: (0, eU.jsx)(wy, {
          line: RU,
          level: oU.level
        }),
        children: [(0, eU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:boardYouHave")
            }), (0, eU.jsx)("dd", {
              className: pU()("GreenvilleOreHeld", {
                None: 0 === MU
              }),
              children: MU.toLocaleString()
            })]
          }), (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:oreBuyerPriceEach")
            }), (0, eU.jsx)("dd", {
              children: (0, eU.jsx)(co, {
                amount: VU
              })
            })]
          })]
        }), ZU && (0, eU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: qU("greenvilleGame:oreBuyerLegendary")
        }), nU && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: qU("greenvilleGame:oreBuyerLocked", {
              level: kU
            })
          }), (0, eU.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: qU("greenvilleGame:oreBuyerTip")
          })]
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, eU.jsxs)(mo.l, {
            disabled: 0 === MU,
            onClick: () => {
              yU.sell(DU)
            },
            children: [MU > 0 && qU("greenvilleGame:oreBuyerSell", {
              count: MU
            }), 0 === MU && qU("greenvilleGame:oreBuyerSellNone")]
          }), (0, eU.jsx)(mo.e, {
            disabled: !TU,
            onClick: () => {
              yU.sell(null)
            },
            children: qU("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function ey(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, KU.l)(py, oU.getView()),
        {
          t: qU
        } = (0, GU.J)();
      return 0 === yU.lines.length ? null : (0, eU.jsxs)(ro, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, eU.jsx)(fo, {
          children: (0, eU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: qU("greenvilleGame:oreBuyerLevel", {
              level: yU.level
            })
          })
        }),
        status: {
          speaker: qU("greenvilleGame:oreBuyerName"),
          line: qU("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, eU.jsx)(Oo, {
          roomy: !0,
          children: yU.lines.map(((UU, qU) => {
            const [RU, DU, VU, kU, MU] = UU;
            return (0, eU.jsxs)(Jo, {
              icon: (0, eU.jsx)(Ky, {
                line: UU
              }),
              name: (0, eU.jsx)(eo, {
                item: RU
              }),
              selected: qU === yU.selected,
              locked: VU > yU.level && 0 === kU,
              className: pU()("GreenvilleOreTile", {
                Legendary: MU
              }),
              onSelect: () => {
                oU.select(qU)
              },
              children: [(0, eU.jsx)(wy, {
                line: UU,
                level: yU.level
              }), (0, eU.jsx)(co, {
                amount: DU,
                inTile: !0
              })]
            }, RU)
          }))
        }), (0, eU.jsx)(Fy, {
          view: yU,
          controller: oU
        })]
      })
    }
    const ly = {
      kind: "greet"
    };

    function sy(UU) {
      return UU.every((UU => {
        let [, , oU, yU] = UU;
        return yU >= oU
      }))
    }

    function ry(UU) {
      let [oU, yU, qU, RU, DU, VU] = UU;
      return {
        slot: oU,
        nameKey: yU,
        needs: qU,
        exp: RU,
        gold: DU,
        pn: VU,
        ready: sy(qU)
      }
    }

    function ay(UU, oU) {
      let [, , yU, qU] = UU;
      return oU ? yU : yU - qU
    }

    function Oy(UU, oU) {
      let [yU, qU] = UU;
      return yU === oU.item && null !== qU === oU.golden
    }

    function Jy(UU, oU) {
      return (oU.golden ? UU.goldenLines : UU.sellLines).find((UU => Oy(UU, oU)))
    }

    function Gy(UU, oU) {
      return "sell" === oU.action ? Ay(function(UU, oU, yU) {
        const qU = UU => {
          if (null !== oU && !Oy(UU, oU)) return UU;
          const [qU, RU, DU, VU, kU] = UU;
          return [qU, RU, DU - ay(UU, yU), yU ? 0 : VU, kU]
        };
        return {
          ...UU,
          sellLines: UU.sellLines.map(qU),
          goldenLines: Yy(UU.goldenLines.map(qU))
        }
      }(UU, oU.kind, oU.all)) : "accept" === oU.action ? function(UU, oU) {
        var yU;
        const {
          needs: qU
        } = UU.orders[oU], RU = UU => {
          const [oU, yU, RU, DU, VU] = UU, kU = Qy(qU, UU);
          return kU ? [oU, yU, RU, Math.min(RU, DU + kU[2]), VU] : UU
        };
        return {
          ...UU,
          tracked: null !== (yU = UU.tracked) && void 0 !== yU ? yU : oU,
          orders: UU.orders.map((UU => UU.slot === oU ? {
            ...UU,
            pn: !0
          } : UU)),
          sellLines: UU.sellLines.map(RU),
          goldenLines: UU.goldenLines.map(RU)
        }
      }(UU, oU.slot) : "track" === oU.action ? {
        ...UU,
        tracked: oU.slot
      } : Ay(function(UU, oU) {
        const {
          needs: yU
        } = UU.orders[oU], qU = UU => {
          const [oU, qU, RU, DU, VU] = UU, kU = Qy(yU, UU);
          return kU ? [oU, qU, RU - kU[2], DU - kU[2], VU] : UU
        };
        return {
          ...UU,
          sellLines: UU.sellLines.map(qU),
          goldenLines: Yy(UU.goldenLines.map(qU)),
          delivering: [...UU.delivering, oU]
        }
      }(UU, oU.slot))
    }

    function Yy(UU) {
      return UU.filter((UU => {
        let [, , oU] = UU;
        return oU > 0
      }))
    }

    function Qy(UU, oU) {
      let [yU, qU] = oU;
      return UU.find((UU => {
        let [oU, RU] = UU;
        return oU === yU && RU === qU
      }))
    }

    function Ay(UU) {
      const oU = (oU, yU) => {
          const qU = (null === yU ? UU.sellLines : UU.goldenLines).find((UU => {
            let [yU] = UU;
            return yU === oU
          }));
          return qU ? qU[2] : 0
        },
        yU = UU.orders.map((yU => {
          if (UU.delivering.includes(yU.slot)) return yU;
          const qU = yU.needs.map((UU => {
            let [yU, qU, RU] = UU;
            return [yU, qU, RU, oU(yU, qU)]
          }));
          return {
            ...yU,
            needs: qU,
            ready: sy(qU)
          }
        }));
      return {
        ...UU,
        orders: yU
      }
    }

    function Hy(UU) {
      let [, , , oU, yU] = UU;
      return [...oU, ...yU].reduce(((UU, oU) => {
        let [, , yU] = oU;
        return UU + yU
      }), 0)
    }
    const by = "greenvilleFarmBoardView",
      xy = "greenvilleFarmTrackerView",
      Ny = {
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
        line: ly
      };
    class zy extends no {
      constructor(UU, oU, yU, qU) {
        super(Ny, UU, yU), this.publishTracker = oU, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = ly, this.selectTab = UU => {
          this.tab = UU, this.set(this.getBoardView())
        }, this.selectOrder = UU => {
          this.selectedOrder = UU, this.set(this.getBoardView())
        }, this.selectProduce = UU => {
          this.selectedProduce = UU, this.set(this.getBoardView())
        }, this.accept = UU => {
          this.getView().orders[UU].pn || this.queue({
            action: "accept",
            slot: UU
          })
        }, this.track = UU => {
          const oU = this.getView();
          oU.tracked !== UU && oU.orders[UU].pn && this.queue({
            action: "track",
            slot: UU
          })
        }, this.deliver = UU => {
          const oU = this.getView(),
            yU = oU.orders[UU];
          yU.pn && yU.ready && !oU.delivering.includes(UU) && this.queue({
            action: "deliver",
            slot: UU
          })
        }, this.sell = (UU, oU) => {
          this.queueSale({
            item: UU,
            golden: oU
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new Mo(((UU, oU) => {
          qU(function(UU, oU) {
            return "sell" !== UU.action ? {
              farmAction: UU.action,
              farmSlot: UU.slot,
              greenvilleFarmRequestId: oU
            } : UU.all ? {
              farmAction: "sellAll",
              greenvilleFarmRequestId: oU
            } : null === UU.kind ? {
              farmAction: "sell",
              farmSellItem: null,
              greenvilleFarmRequestId: oU
            } : {
              farmAction: UU.kind.golden ? "sellGolden" : "sell",
              farmSellItem: UU.kind.item,
              greenvilleFarmRequestId: oU
            }
          }(UU, oU))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      HT(UU) {
        if ("open" === UU[0]) {
          const yU = UU[7],
            qU = null === yU ? null : this.commands.takeAnswer(yU),
            RU = !this.getView().open;
          if (null !== yU && RU) return;
          const DU = this.board;
          if (this.board = UU, RU) this.onReopened();
          else if (null !== qU) {
            var oU;
            this.line = null !== (oU = function(UU, oU, yU) {
              const qU = yU[6] - oU[6];
              if (qU <= 0) return null;
              if ("deliver" === UU.action) return {
                kind: "delivered",
                nameKey: oU[1][UU.slot][1],
                gold: qU
              };
              const RU = Hy(oU) - Hy(yU);
              return "sell" === UU.action && RU > 0 ? {
                kind: "sold",
                count: RU,
                gold: qU
              } : null
            }(qU, DU, UU)) && void 0 !== oU ? oU : this.line
          }
          this.show(this.settleView())
        } else "close" === UU[0] ? this.close() : (this.tracker = null === UU[1] ? null : ry(UU[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = ly;
        const UU = this.toView(this.board).orders.find((UU => UU.pn && UU.ready));
        UU && (this.tab = "orders", this.selectedOrder = UU.slot)
      }
      queueSale(UU, oU) {
        const {
          sellLines: yU,
          goldenLines: qU
        } = this.getView();
        [...yU, ...qU].some((yU => ay(yU, oU) > 0 && (null === UU || Oy(yU, UU)))) && this.queue({
          action: "sell",
          kind: UU,
          all: oU
        })
      }
      toView(UU) {
        let [, oU, yU, qU, RU, DU] = UU;
        return {
          open: !0,
          orders: oU.map(ry),
          tracked: yU,
          sellLines: qU,
          goldenLines: RU,
          level: DU,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let UU = this.toView(this.board);
        for (const oU of this.commands.getPending()) UU = Gy(UU, oU);
        return {
          ...UU,
          selectedProduce: this.pickProduce(UU)
        }
      }
      settleView() {
        const UU = this.getBoardView();
        return this.commands.JT() && (this.selectedProduce = UU.selectedProduce), UU
      }
      pickProduce(UU) {
        var oU, yU;
        const qU = this.selectedProduce;
        if (qU && Jy(UU, qU)) return qU;
        if (qU) return {
          item: qU.item,
          golden: !1
        };
        const [RU, DU] = null !== (oU = null !== (yU = UU.goldenLines[0]) && void 0 !== yU ? yU : UU.sellLines.find((UU => {
          let [, , oU] = UU;
          return oU > 0
        }))) && void 0 !== oU ? oU : UU.sellLines[0];
        return {
          item: RU,
          golden: null !== DU
        }
      }
      queue(UU) {
        this.commands.push(UU), this.set(this.getBoardView())
      }
    }
    var vy = yU(1817);

    function ty() {
      const UU = (0, RU.useRef)(null);
      return (0, vy.b)(UU), (0, eU.jsx)("span", {
        ref: UU,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function gy(UU) {
      let {
        item: oU,
        golden: yU
      } = UU;
      return (0, eU.jsx)("span", {
        className: pU()("GreenvilleFarmProduce", {
          Golden: yU
        }),
        children: (0, eU.jsx)(so, {
          item: oU
        })
      })
    }

    function Ly(UU) {
      let {
        item: oU,
        goldenNameKey: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return null !== yU ? (0, eU.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: qU(yU)
      }) : (0, eU.jsx)(eo, {
        item: oU
      })
    }
    const Iy = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function By(UU, oU) {
      return UU.pn ? UU.ready ? "Ready" : oU ? "Tracking" : "Accepted" : "New"
    }

    function jy(UU) {
      return UU.needs.some((UU => {
        let [, oU] = UU;
        return null !== oU
      }))
    }

    function Sy(UU) {
      let {
        order: oU
      } = UU;
      const [yU, qU] = oU.needs[0];
      return (0, eU.jsx)(gy, {
        item: yU,
        golden: null !== qU
      })
    }

    function dy(UU) {
      let {
        state: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsx)("span", {
        className: pU()("GreenvilleBoardBadge GreenvilleFarmState", oU),
        children: yU(Iy[oU])
      })
    }

    function uy(UU) {
      let {
        needs: oU
      } = UU;
      return (0, eU.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: oU.map((UU => {
          let [oU, yU, qU, RU] = UU;
          const DU = RU >= qU;
          return (0, eU.jsxs)("span", {
            className: pU()("GreenvilleFarmNeed", {
              Met: DU,
              Golden: null !== yU
            }),
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, eU.jsx)(gy, {
                item: oU,
                golden: null !== yU
              })
            }), (0, eU.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, eU.jsx)(Ly, {
                item: oU,
                goldenNameKey: yU
              })
            }), (0, eU.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [DU && "\u2713 ", Math.min(RU, qU), "/", qU]
            })]
          }, `${oU}|${yU}`)
        }))
      })
    }

    function Xy(UU) {
      let {
        order: oU,
        inTile: yU = !1
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, eU.jsx)(co, {
          amount: oU.gold,
          inTile: yU
        }), (0, eU.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: qU("greenvilleGame:boardExpGain", {
            exp: oU.exp
          })
        })]
      })
    }

    function Ey(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), RU = oU.orders[oU.selectedOrder], {
        slot: DU,
        nameKey: VU,
        needs: kU,
        pn: MU,
        ready: ZU
      } = RU, nU = DU === oU.tracked, TU = Uy(DU, MU, yU.accept), hU = kU.reduce(((UU, oU) => {
        let [, , yU, qU] = oU;
        return UU + Math.max(0, yU - qU)
      }), 0);
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(Sy, {
          order: RU
        }),
        name: qU(VU),
        badges: (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)(dy, {
            state: By(RU, nU)
          }), jy(RU) && (0, eU.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: qU("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, eU.jsx)(uy, {
          needs: kU
        }), (0, eU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:farmBoardReward")
            }), (0, eU.jsx)("dd", {
              children: (0, eU.jsx)(Xy, {
                order: RU
              })
            })]
          })
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!MU && (0, eU.jsx)(mo.e, {
            onClick: TU,
            children: qU("greenvilleGame:farmOrderAccept")
          }), MU && nU && (0, eU.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, eU.jsx)(po.c, {
              name: "crosshairs"
            }), qU("greenvilleGame:farmOrderTracking")]
          }), MU && !nU && (0, eU.jsx)(mo.S, {
            onClick: () => {
              yU.track(DU)
            },
            children: qU("greenvilleGame:farmOrderTrack")
          }), MU && (0, eU.jsx)(mo.l, {
            disabled: !ZU,
            loading: oU.delivering.includes(DU),
            onClick: () => {
              yU.deliver(DU)
            },
            children: qU("greenvilleGame:farmOrderDeliver")
          }), MU && !ZU && (0, eU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: qU("greenvilleGame:farmBoardMissing", {
              count: hU
            })
          })]
        })]
      })
    }

    function Wy(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)(Oo, {
          roomy: !0,
          children: oU.orders.map((UU => (0, eU.jsxs)(Jo, {
            icon: (0, eU.jsx)(Sy, {
              order: UU
            }),
            name: qU(UU.nameKey),
            selected: UU.slot === oU.selectedOrder,
            className: pU()("GreenvilleFarmBasket", {
              WantsGolden: jy(UU)
            }),
            onSelect: () => {
              yU.selectOrder(UU.slot)
            },
            children: [(0, eU.jsx)(dy, {
              state: By(UU, UU.slot === oU.tracked)
            }), (0, eU.jsx)(uy, {
              needs: UU.needs
            }), (0, eU.jsx)(Xy, {
              order: UU,
              inTile: !0
            })]
          }, UU.slot)))
        }), (0, eU.jsx)(Ey, {
          view: oU,
          controller: yU
        })]
      })
    }

    function cy(UU) {
      let {
        line: oU,
        selected: yU,
        onSelect: qU
      } = UU;
      const [RU, DU, VU, , kU] = oU, MU = null !== DU;
      return (0, eU.jsxs)(Jo, {
        icon: (0, eU.jsx)(gy, {
          item: RU,
          golden: MU
        }),
        name: (0, eU.jsx)(Ly, {
          item: RU,
          goldenNameKey: DU
        }),
        selected: yU,
        className: pU()("GreenvilleFarmCrate", {
          Golden: MU,
          Empty: 0 === VU
        }),
        onSelect: qU,
        children: [MU && (0, eU.jsx)(ty, {}), VU > 0 && (0, eU.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", VU]
        }), (0, eU.jsx)(co, {
          amount: kU,
          inTile: !0
        })]
      })
    }

    function iy(UU) {
      let {
        view: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), RU = [...oU.sellLines, ...oU.goldenLines], DU = RU.some((UU => ay(UU, !1) > 0)), VU = RU.some((UU => ay(UU, !0) > 0));
      return (0, eU.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, eU.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: qU("greenvilleGame:farmBoardPrices")
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, eU.jsx)(mo.e, {
            disabled: !DU,
            onClick: yU.sellSpare,
            children: qU("greenvilleGame:farmStallSellSurplus")
          }), (0, eU.jsx)(mo.L, {
            disabled: !VU,
            onClick: yU.sellAll,
            children: qU("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function fy(UU) {
      let {
        line: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), [RU, DU, VU, kU, MU] = oU, ZU = null !== DU, nU = ay(oU, !1);
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(gy, {
          item: RU,
          golden: ZU
        }),
        name: (0, eU.jsx)(Ly, {
          item: RU,
          goldenNameKey: DU
        }),
        badges: ZU && (0, eU.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: qU("greenvilleGame:farmBoardGolden")
        }),
        children: [ZU && (0, eU.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: qU("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, eU.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:boardYouHave")
            }), (0, eU.jsx)("dd", {
              children: VU
            })]
          }), kU > 0 && (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:farmBoardKept")
            }), (0, eU.jsx)("dd", {
              children: kU
            })]
          }), (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:farmBoardSpare")
            }), (0, eU.jsx)("dd", {
              children: nU
            })]
          }), (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: qU("greenvilleGame:farmBoardPriceEach")
            }), (0, eU.jsx)("dd", {
              children: (0, eU.jsx)(co, {
                amount: MU
              })
            })]
          })]
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [nU > 0 && (0, eU.jsx)(mo.l, {
            onClick: () => {
              yU.sell(RU, ZU)
            },
            children: qU("greenvilleGame:farmBoardSell", {
              count: nU
            })
          }), 0 === VU && (0, eU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: qU("greenvilleGame:farmStallNothing")
          }), VU > 0 && 0 === nU && (0, eU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: qU("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function Uq(UU) {
      let {
        view: oU,
        produce: yU,
        controller: qU
      } = UU;
      const {
        t: RU
      } = (0, GU.J)(), DU = UU => {
        const [oU, RU] = UU;
        return (0, eU.jsx)(cy, {
          line: UU,
          selected: Oy(UU, yU),
          onSelect: () => {
            qU.selectProduce({
              item: oU,
              golden: null !== RU
            })
          }
        }, `${oU}|${null!==RU}`)
      };
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsxs)(Oo, {
          children: [(0, eU.jsx)(iy, {
            view: oU,
            controller: qU
          }), oU.goldenLines.length > 0 && (0, eU.jsxs)(eU.Fragment, {
            children: [(0, eU.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: RU("greenvilleGame:farmBoardGoldenCrops")
            }), oU.goldenLines.map(DU), (0, eU.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), oU.sellLines.map(DU)]
        }), (0, eU.jsx)(fy, {
          line: Jy(oU, yU),
          controller: qU
        })]
      })
    }

    function oq(UU) {
      let {
        controller: oU
      } = UU;
      const yU = (0, KU.l)(by, oU.getView()),
        {
          t: qU
        } = (0, GU.J)(),
        RU = function(UU) {
          const {
            t: oU
          } = (0, GU.J)();
          return "delivered" === UU.kind ? oU("greenvilleGame:tillieDelivered", {
            order: oU(UU.nameKey),
            gold: UU.gold
          }) : "sold" === UU.kind ? oU("greenvilleGame:tillieSold", {
            count: UU.count,
            gold: UU.gold
          }) : oU("greenvilleGame:tillieGreet")
        }(yU.line),
        DU = yU.selectedProduce;
      if (null === DU) return null;
      const VU = function(UU) {
        return UU.orders.filter((UU => UU.pn && UU.ready)).length
      }(yU);
      return (0, eU.jsxs)(ro, {
        open: yU.open,
        onDismiss: oU.dismiss,
        title: qU("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, eU.jsx)(fo, {
          children: (0, eU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: qU("greenvilleGame:farmBoardLevel", {
              level: yU.level
            })
          })
        }),
        tabs: (0, eU.jsx)(ao, {
          tabs: [{
            id: "orders",
            label: qU("greenvilleGame:farmBoardOrdersTab"),
            badge: VU > 0 && (0, eU.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: qU("greenvilleGame:farmBoardReadyCount", {
                count: VU
              })
            })
          }, {
            id: "stall",
            label: qU("greenvilleGame:farmBoardStallTab")
          }],
          selected: yU.tab,
          onSelect: oU.selectTab
        }),
        status: {
          speaker: qU("greenvilleGame:farmTillieName"),
          line: RU
        },
        children: ["orders" === yU.tab && (0, eU.jsx)(Wy, {
          view: yU,
          controller: oU
        }), "stall" === yU.tab && (0, eU.jsx)(Uq, {
          view: yU,
          produce: DU,
          controller: oU
        })]
      })
    }
    var yq = yU(41417);

    function qq(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(xy, null);
      const {
        t: yU
      } = (0, GU.J)(), qU = oU.getTracker();
      return null === qU ? null : (0, eU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, eU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yU(qU.nameKey)
        }), (0, eU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: qU.needs.map((UU => {
            let [oU, qU, RU, DU] = UU;
            return (0, eU.jsxs)("li", {
              className: pU()("GreenvilleTrackerRow", {
                Done: DU >= RU,
                Golden: null !== qU
              }),
              children: [(0, eU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, eU.jsx)(CU.d, {
                  itemName: oU,
                  amount: 0
                })
              }), (0, eU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === qU ? (0, yq.f)(yU, oU) : yU(qU)
              }), (0, eU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(DU, RU), "/", RU]
              })]
            }, `${oU}|${qU}`)
          }))
        }), qU.ready && (0, eU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yU("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const Rq = "greenvillePlaceView",
      Dq = "greenvilleMoodView";
    class Vq {
      constructor(UU, oU) {
        this.publishPlace = UU, this.publishMood = oU, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      HT(UU) {
        const oU = performance.now();
        switch (UU[0]) {
          case "hudMood": {
            const [, yU, qU, RU, DU, VU, kU] = UU;
            return this.mood = {
              energy: yU,
              earningsPercent: qU,
              breakEvenEnergy: RU,
              restedEndsAt: DU > 0 ? oU + DU : 0,
              adBoosted: VU,
              luckPercent: kU
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [oU, yU, qU] = UU;
            this.place = {
              kind: oU,
              place: yU,
              levels: qU
            };
            break
          }
          case "hudJob": {
            const [oU, yU, qU, RU, DU, VU, kU, MU, ZU] = UU;
            this.place = {
              kind: oU,
              place: yU,
              job: qU,
              level: RU,
              expInto: DU,
              expNeeded: VU,
              status: null === kU ? null : kq(kU),
              next: null === MU ? null : {
                item: MU[0],
                nameKey: MU[1],
                level: MU[2]
              },
              stats: ZU.map((UU => {
                let [oU, yU, qU, RU] = UU;
                return {
                  stat: oU,
                  value: yU,
                  max: qU,
                  boosted: RU
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [yU, qU, RU, DU, VU, kU, MU, ZU, nU] = UU;
            this.place = {
              kind: yU,
              houseName: qU,
              ownerName: RU,
              isOwner: DU,
              visitorsAllowed: VU,
              pvp: kU,
              parkour: MU,
              runStartedAt: ZU < 0 ? null : this.getRunStart(oU - ZU),
              bestTimes: nU.map((UU => {
                let [oU, yU] = UU;
                return {
                  playerName: oU,
                  seconds: yU
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [oU, yU, qU] = UU;
            this.place = {
              kind: oU,
              eliminations: yU,
              wins: qU
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(UU) {
        var oU;
        const yU = "hudHome" === (null === (oU = this.place) || void 0 === oU ? void 0 : oU.kind) ? this.place.runStartedAt : null;
        return null !== yU && Math.abs(yU - UU) < 500 ? yU : UU
      }
    }

    function kq(UU) {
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
    var Mq = yU(5261),
      Zq = yU(1517),
      nq = yU(224);
    const Tq = JSON.parse('{"e":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"f":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      hq = nq.f.rT,
      Pq = 1e3 * hq,
      pq = hq,
      mq = pq + 2 * hq,
      Cq = 4 * mq + pq;

    function wq(UU, oU, yU) {
      return oU >= UU.x0 && oU <= UU.x1 && yU >= UU.z0 && yU <= UU.z1
    }
    const Kq = Tq.f,
      Fq = Object.fromEntries(Object.entries(Tq.e).map((UU => {
        let [oU, {
          name: yU
        }] = UU;
        return [oU, yU]
      })));

    function eq(UU, oU) {
      return [Pq + pq + UU * mq, Pq + pq + oU * mq]
    }

    function lq() {
      const UU = [];
      Kq.forEach(((oU, yU) => {
        oU.forEach(((oU, qU) => {
          if ("residential" !== oU.kind) return;
          const [RU, DU] = eq(qU, yU);
          for (const [yU, VU, kU] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) UU.push({
            chunk: [RU / hq + yU, 0, DU / hq + VU],
            facing: kU,
            neighbourhood: oU.name
          })
        }))
      }));
      const oU = Pq + Cq / 2,
        yU = UU => {
          let {
            chunk: yU
          } = UU;
          return Math.hypot(yU[0] * hq + hq / 2 - oU, yU[2] * hq + hq / 2 - oU)
        };
      return UU.sort(((UU, oU) => yU(UU) - yU(oU)))
    }
    const sq = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      rq = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function aq(UU, oU) {
      switch (oU) {
        case "quarry":
          return Fq.quarry;
        case "demolitionYard":
          return Fq.industry;
        case "marketStreet":
          return Fq.market;
        case "farm":
          return Fq.farm;
        case "lumberMill":
          return Fq.lumberMill;
        case "supermarket":
          return UU("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return UU(`greenvilleGame:${oU}`)
      }
    }

    function Oq(UU) {
      let {
        controller: oU,
        children: yU
      } = UU;
      (0, KU.l)(Rq, null);
      const [qU, DU] = (0, RU.useState)(null);
      (0, Mq.m)(qU, ".RightElements");
      const VU = oU.getPlace();
      return (0, eU.jsx)(mU.d, {
        placement: "topRight",
        children: (0, eU.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, eU.jsxs)("div", {
            ref: DU,
            className: "GreenvilleHudColumnStack",
            children: [yU, "hudTown" === (null === VU || void 0 === VU ? void 0 : VU.kind) && (0, eU.jsx)(Gq, {
              levels: VU.levels
            }), "hudJob" === (null === VU || void 0 === VU ? void 0 : VU.kind) && (0, eU.jsx)(Yq, {
              job: VU
            }), "hudHome" === (null === VU || void 0 === VU ? void 0 : VU.kind) && VU.bestTimes.length > 0 && (0, eU.jsx)(Qq, {
              home: VU
            }), "hudSpleef" === (null === VU || void 0 === VU ? void 0 : VU.kind) && (0, eU.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, eU.jsx)(Jq, {
                rows: [
                  ["greenvilleGame:spleefEliminations", VU.eliminations],
                  ["greenvilleGame:spleefWins", VU.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function Jq(UU) {
      let {
        rows: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: oU.map((UU => {
          let [oU, qU] = UU;
          return (0, eU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yU(oU)
            }), (0, eU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, XU.g)(qU)
            })]
          }, oU)
        }))
      })
    }

    function Gq(UU) {
      let {
        levels: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, eU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yU("greenvilleGame:jobs")
        }), (0, eU.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: qU.map(((UU, qU) => {
            const RU = oU[qU];
            return (0, eU.jsxs)("li", {
              className: pU()("GreenvilleJobsStripJob", {
                Max: RU >= 50
              }),
              "aria-label": yU("greenvilleGame:jobLevel", {
                job: yU(`greenvilleGame:${UU}`),
                level: RU
              }),
              children: [(0, eU.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, eU.jsx)(CU.d, {
                  itemName: sq[UU],
                  amount: 0
                })
              }), (0, eU.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: yU("greenvilleGame:levelShort", {
                  level: RU
                })
              })]
            }, UU)
          }))
        })]
      })
    }

    function Yq(UU) {
      let {
        job: {
          stats: oU,
          next: yU
        }
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: [oU.length > 0 && (0, eU.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, eU.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: oU.map((UU => {
              let {
                stat: oU,
                value: yU,
                max: RU,
                boosted: DU
              } = UU;
              return (0, eU.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, eU.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: qU(rq[oU])
                }), (0, eU.jsxs)("span", {
                  className: pU()("GreenvilleTrackerValue", {
                    Boosted: DU
                  }),
                  children: [(0, XU.g)(yU), null !== RU && `/${(0,XU.g)(RU)}`]
                })]
              }, oU)
            }))
          })
        }), null !== yU && (0, eU.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: qU("greenvilleGame:nextUnlock")
          }), (0, eU.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, eU.jsx)(CU.d, {
                itemName: yU.item,
                amount: 0
              })
            }), (0, eU.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, eU.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: qU(yU.nameKey)
              }), (0, eU.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: qU("greenvilleGame:unlockAtLevel", {
                  level: yU.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function Qq(UU) {
      let {
        home: oU
      } = UU;
      const {
        t: yU,
        selectedLanguage: qU
      } = (0, GU.J)(), RU = (0, Wo.i)("hiddenPlayerNames");
      return (0, eU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, eU.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, eU.jsx)(po.c, {
            name: "trophy"
          }), yU("greenvilleGame:parkourBestTimes")]
        }), (0, eU.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: oU.bestTimes.slice(0, 3).map(((UU, oU) => {
            let {
              playerName: DU,
              seconds: VU
            } = UU;
            return (0, eU.jsxs)("li", {
              className: pU()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === oU
              }),
              children: [(0, eU.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: oU + 1
              }), (0, eU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, Zq.h)(DU, RU)
              }), (0, eU.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: yU("greenvilleGame:parkourTime", {
                  seconds: VU.toLocaleString(qU.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${oU}|${DU}`)
          }))
        })]
      })
    }
    const Aq = "greenvilleLevelUpsView";
    class Hq {
      constructor(UU) {
        this.publishReveals = UU, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = UU => {
          var oU, yU;
          this.dispose(), this.heldAfterToken = null !== (oU = null === (yU = this.reveals[0]) || void 0 === yU ? void 0 : yU.token) && void 0 !== oU ? oU : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), UU)
        }, this.celebrate = (UU, oU) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: UU,
            gold: oU,
            token: ++this.token
          }])
        }, this.revealed = UU => {
          this.setReveals(this.reveals.filter((oU => oU.token !== UU)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((UU => UU.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      HT(UU) {
        const [oU, yU, qU] = UU;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: oU,
          level: yU,
          unlocks: qU.map((UU => {
            let [oU, yU, qU] = UU;
            return {
              item: oU,
              nameKey: yU,
              level: qU
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(UU) {
        this.reveals = UU, this.publishReveals(this.getReveals())
      }
    }
    const bq = [{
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
      xq = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      Nq = Array.from({
        length: 16
      }, ((UU, oU) => ({
        "--angle": 360 * oU / 16 + oU % 3 * 7 + "deg",
        "--distance": 5 + oU % 4 * 1.2 + "rem",
        "--delay": oU % 5 * 30 + "ms"
      })));

    function zq(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(Aq, null);
      const yU = oU.getReveals();
      return 0 === yU.length ? null : (0, aU.createPortal)((0, eU.jsx)(vq, {
        reveal: yU[0],
        onDone: oU.revealed
      }, yU[0].token), document.body)
    }

    function vq(UU) {
      let {
        reveal: oU,
        onDone: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), DU = (0, RU.useRef)(null), VU = "levelUp" === oU.kind ? oU.unlocks : [], kU = 0 === VU.length ? 2600 : 4200;
      return (0, RU.useLayoutEffect)((() => {
        const UU = document.querySelector(".GreenvilleTopBar");
        UU && DU.current.style.setProperty("--top-bar-bottom", `${UU.getBoundingClientRect().bottom}px`)
      }), []), (0, RU.useEffect)((() => {
        const UU = DU.current.animate(bq, {
          duration: kU,
          fill: "both"
        });
        return UU.onfinish = () => {
          yU(oU.token)
        }, () => {
          UU.onfinish = null, UU.cancel()
        }
      }), [oU, kU, yU]), (0, eU.jsxs)("div", {
        ref: DU,
        className: pU()("GreenvilleLevelUpReveal", {
          Plain: 0 === VU.length
        }),
        style: {
          "--reveal-ms": `${kU}ms`,
          "--unlock-count": VU.length
        },
        role: "status",
        children: [VU.length > 0 && (0, eU.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, eU.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, eU.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, eU.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, eU.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: Nq.map(((UU, oU) => (0, eU.jsx)("span", {
                style: UU
              }, oU)))
            }), (0, eU.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: VU.map((UU => (0, eU.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, eU.jsx)(CU.d, {
                  itemName: UU.item,
                  amount: 0
                })
              }, `${UU.level}|${UU.nameKey}`)))
            })]
          })
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === oU.kind && (0, eU.jsx)(tq, {
            levelUp: oU
          }), "celebration" === oU.kind && (0, eU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: qU(xq[oU.celebration], {
              gold: (0, XU.g)(oU.gold)
            })
          })]
        })]
      })
    }

    function tq(UU) {
      let {
        levelUp: {
          job: oU,
          level: yU,
          unlocks: qU
        }
      } = UU;
      const {
        t: RU
      } = (0, GU.J)(), DU = RU(`greenvilleGame:${oU}`);
      return (0, eU.jsxs)(eU.Fragment, {
        children: [qU.length > 0 && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: RU("greenvilleGame:levelUpUnlockHeading", {
              job: DU,
              level: 1 === qU.length ? qU[0].level : yU
            })
          }), (0, eU.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: qU.map((UU => (0, eU.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: RU(UU.nameKey)
            }, `${UU.level}|${UU.nameKey}`)))
          })]
        }), 0 === qU.length && (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: RU("greenvilleGame:levelUpHeading")
          }), (0, eU.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: RU("greenvilleGame:jobLevel", {
              job: DU,
              level: yU
            })
          })]
        })]
      })
    }
    const gq = "greenvilleMarketView";

    function Lq(UU) {
      return UU.map((UU => {
        let [oU, yU, qU, RU, DU, VU] = UU;
        return {
          key: `${oU}|${yU}|${qU}|${RU}|${DU}`,
          icon: oU,
          target: [yU, qU, RU],
          item: DU,
          label: VU
        }
      }))
    }
    class Iq {
      constructor(UU) {
        this.MT = UU, this.view = null
      }
      getView() {
        return this.view
      }
      HT(UU) {
        const oU = performance.now();
        switch (UU[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: Lq(UU[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [yU, qU, RU, DU] = UU;
            this.view = {
              job: {
                kind: yU,
                goods: qU,
                tipEndsAt: DU > 0 ? oU + DU : 0
              },
              waypoints: Lq(RU)
            };
            break
          }
          case "marketDeliver": {
            const [yU, qU, RU, DU, VU, kU] = UU;
            this.view = {
              job: {
                kind: yU,
                parcelsLeft: qU,
                delivered: RU,
                gold: DU,
                endsAt: oU + kU
              },
              waypoints: Lq(VU)
            };
            break
          }
        }
        this.MT(this.view)
      }
    }
    var Bq = yU(39579);
    const jq = [{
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

    function Sq(UU) {
      var oU;
      let {
        controller: yU
      } = UU;
      (0, KU.l)(gq, null);
      const qU = null === (oU = yU.getView()) || void 0 === oU ? void 0 : oU.job;
      return "marketDeliver" !== (null === qU || void 0 === qU ? void 0 : qU.kind) ? null : (0, eU.jsx)(dq, {
        endsAt: qU.endsAt,
        delivered: qU.delivered
      })
    }

    function dq(UU) {
      let {
        endsAt: oU,
        delivered: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), DU = Math.max(0, Math.ceil((0, Bq.i)(oU))), VU = (0, RU.useRef)(null), kU = (0, RU.useRef)(null), MU = (0, RU.useRef)({
        endsAt: oU,
        delivered: yU
      }), [ZU, TU] = (0, RU.useState)(null);
      (0, RU.useLayoutEffect)((() => {
        const UU = yU > MU.current.delivered ? Math.round((oU - MU.current.endsAt) / 1e3) : 0;
        var qU;
        (MU.current = {
          endsAt: oU,
          delivered: yU
        }, UU <= 0) || (TU((oU => {
          var yU;
          return {
            seconds: UU,
            token: (null !== (yU = null === oU || void 0 === oU ? void 0 : oU.token) && void 0 !== yU ? yU : 0) + 1
          }
        })), (0, nU.d)() || (null === (qU = kU.current) || void 0 === qU || qU.cancel(), kU.current = VU.current.animate(jq, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [oU, yU]), (0, RU.useEffect)((() => () => {
        var UU;
        null === (UU = kU.current) || void 0 === UU || UU.cancel()
      }), []);
      const hU = Math.floor(DU / 60);
      return (0, eU.jsxs)("div", {
        className: pU()("GreenvilleMarketCountdown", {
          Urgent: DU < 10
        }),
        role: "timer",
        children: [(0, eU.jsxs)("div", {
          ref: VU,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [hU, ":", String(DU % 60).padStart(2, "0")]
        }), null !== ZU && (0, eU.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            TU(null)
          },
          children: qU("greenvilleGame:marketCountdownAdded", {
            seconds: ZU.seconds
          })
        }, ZU.token)]
      })
    }

    function uq(UU) {
      var oU;
      let {
        controller: yU
      } = UU;
      (0, KU.l)(gq, null);
      const qU = null === (oU = yU.getView()) || void 0 === oU ? void 0 : oU.job;
      return qU ? (0, eU.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === qU.kind && (0, eU.jsx)(Wq, {
          shift: qU
        }), "marketDeliver" !== qU.kind && (0, eU.jsx)(Xq, {
          task: qU
        })]
      }) : null
    }

    function Xq(UU) {
      let {
        task: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)(), qU = "marketPick" === oU.kind && oU.goods.every((UU => {
        let [, oU] = UU;
        return 0 === oU
      }));
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yU("marketPick" === oU.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, eU.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: oU.goods.map((UU => {
            let [oU, qU, RU] = UU;
            return (0, eU.jsxs)("li", {
              className: pU()("GreenvilleTrackerRow", {
                Done: 0 === qU
              }),
              children: [(0, eU.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, eU.jsx)(CU.d, {
                  itemName: oU,
                  amount: 0
                })
              }), (0, eU.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, yq.f)(yU, oU)
              }), (0, eU.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [RU - qU, "/", RU]
              })]
            }, oU)
          }))
        }), qU && (0, eU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yU("greenvilleGame:marketPanelReturn")
        }), !qU && 0 !== oU.tipEndsAt && (0, eU.jsx)(Eq, {
          endsAt: oU.tipEndsAt
        })]
      })
    }

    function Eq(UU) {
      let {
        endsAt: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)(), qU = Math.ceil((0, Bq.i)(oU));
      return qU <= 0 ? null : (0, eU.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: yU("greenvilleGame:marketPanelTip", {
          seconds: qU
        })
      })
    }

    function Wq(UU) {
      let {
        shift: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: yU("greenvilleGame:marketPanelDeliveries")
        }), (0, eU.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, eU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yU("greenvilleGame:marketPanelParcels")
            }), (0, eU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: oU.parcelsLeft
            })]
          }), (0, eU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yU("greenvilleGame:marketPanelDelivered")
            }), (0, eU.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: oU.delivered
            })]
          }), (0, eU.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: yU("greenvilleGame:marketPanelEarned")
            }), (0, eU.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, eU.jsx)(CU.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, eU.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, XU.g)(oU.gold)
            })]
          })]
        }), 0 === oU.parcelsLeft && (0, eU.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: yU("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const cq = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function iq(UU) {
      var oU;
      let {
        market: yU,
        markers: qU
      } = UU;
      (0, KU.l)(gq, null);
      const RU = null === (oU = yU.getView()) || void 0 === oU ? void 0 : oU.waypoints;
      return null !== RU && void 0 !== RU && RU.length ? (0, eU.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: RU.map((UU => (0, eU.jsx)(fq, {
          waypoint: UU,
          bind: qU.waypoints.bindMarker(UU.key)
        }, UU.key)))
      }) : null
    }

    function fq(UU) {
      let {
        waypoint: {
          icon: oU,
          item: yU,
          label: qU
        },
        bind: RU
      } = UU;
      return (0, eU.jsxs)(UR, {
        bind: RU,
        house: "marketHouse" === oU,
        label: qU,
        children: [null !== yU && (0, eU.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, eU.jsx)(CU.d, {
            itemName: yU,
            amount: 0
          })
        }), null === yU && (0, eU.jsx)(po.c, {
          name: cq[oU]
        })]
      })
    }

    function UR(UU) {
      let {
        bind: oU,
        house: yU,
        label: qU,
        extra: RU,
        children: DU
      } = UU;
      return (0, eU.jsxs)("div", {
        ref: oU,
        className: pU()("GreenvilleMarketWaypoint", {
          House: yU
        }),
        children: [yU && (0, eU.jsx)(oR, {}), (0, eU.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: DU
        }), RU, (0, eU.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== qU && (0, eU.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: qU
          }), (0, eU.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function oR() {
      const UU = (0, RU.useRef)(null);
      return (0, vy.b)(UU), (0, eU.jsx)("span", {
        ref: UU,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const yR = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class qR {
      constructor(UU) {
        this.market = UU, this.waypoints = new ZU.b(yR, "greenvilleGame:marketDistance")
      }
      frame(UU, oU) {
        this.waypoints.setRender(UU);
        const yU = this.market.getView();
        if (yU && this.waypoints.hasMarkers())
          for (const {
              key: qU,
              target: RU
            }
            of yU.waypoints) this.waypoints.update(qU, RU[0], RU[1] + 1, RU[2], oU)
      }
    }
    const RR = "greenvilleMapView",
      DR = {
        open: !1
      };
    class VR extends no {
      constructor(UU, oU, yU) {
        super(DR, UU, oU), this.nav = yU, this.open = () => {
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
    var kR = yU(41629),
      MR = yU(41620);
    const ZR = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function nR(UU, oU) {
      return oU.map(((oU, yU) => {
        const qU = oU.lastIndexOf(" "),
          RU = oU.slice(qU + 1);
        let DU = ZR[RU];
        return void 0 === DU && (console.warn(`Greenville street "${oU}" has no suffix abbreviation`), DU = RU), {
          axis: UU,
          line: yU,
          name: oU,
          shortName: oU.slice(0, qU),
          suffix: DU
        }
      }))
    }
    const TR = {
        eastWest: nR("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: nR("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      hR = {
        kind: "outside"
      };

    function PR(UU, oU, yU) {
      return 100 * (UU + 1) + oU + (yU ? 1 : 0)
    }

    function pR(UU, oU, yU, qU) {
      return {
        x0: Pq + UU,
        z0: Pq + oU,
        x1: Pq + UU + yU - 1,
        z1: Pq + oU + qU - 1
      }
    }
    let mR = null;

    function CR(UU, oU, yU, qU) {
      if (qU && "outside" !== qU.kind) {
        const {
          box: yU
        } = qU;
        if (!wq(yU, UU, oU) && wq({
            x0: yU.x0 - 2,
            z0: yU.z0 - 2,
            x1: yU.x1 + 2,
            z1: yU.z1 + 2
          }, UU, oU)) return qU
      }
      return function(UU, oU, yU) {
        const {
          eastWest: qU,
          northSouth: RU
        } = TR;
        switch (UU.kind) {
          case "outside":
            return hR;
          case "street": {
            const oU = UU.segment * mq + pq,
              yU = UU.line * mq;
            return {
              kind: "street",
              box: "eastWest" === UU.axis ? pR(oU, yU, mq - pq, pq) : pR(yU, oU, pq, mq - pq),
              street: TR[UU.axis][UU.line],
              block: 100 * (UU.segment + 1)
            }
          }
          case "junction": {
            const DU = pR(UU.column * mq, UU.row * mq, pq, pq),
              VU = [qU[UU.row], RU[UU.column]],
              kU = "street" === (null === yU || void 0 === yU ? void 0 : yU.kind) ? yU.street : "junction" === (null === yU || void 0 === yU ? void 0 : yU.kind) ? yU.along : null,
              MU = kU && VU.includes(kU) ? kU : Math.abs(Math.sin(oU)) > Math.abs(Math.cos(oU)) ? VU[0] : VU[1];
            return {
              kind: "junction",
              box: DU,
              along: MU,
              cross: MU === VU[0] ? VU[1] : VU[0]
            }
          }
          case "plot": {
            const oU = UU.column * mq + pq + UU.dx * pq,
              yU = UU.row * mq + pq + UU.dz * pq,
              RU = 0 === UU.dz;
            return {
              kind: "plot",
              box: pR(oU, yU, pq, pq),
              plotId: (DU = (Pq + oU) / pq, VU = (Pq + yU) / pq, mR || (mR = new Map(lq().map(((UU, oU) => {
                let {
                  chunk: yU
                } = UU;
                return [`${yU[0]},${yU[2]}`, oU + 1]
              })))), mR.get(`${DU},${VU}`)),
              number: PR(UU.column, 0 === UU.dx ? 30 : 70, RU),
              street: qU[RU ? UU.row : UU.row + 1],
              neighbourhood: UU.neighbourhood
            }
          }
          case "tile": {
            const {
              column: oU,
              row: yU,
              district: RU
            } = UU;
            return {
              kind: "tile",
              box: pR(oU * mq + pq, yU * mq + pq, mq - pq, mq - pq),
              district: RU,
              number: PR(oU, 50, !0),
              street: qU[yU]
            }
          }
        }
        var DU, VU
      }(function(UU, oU) {
        const yU = UU - Pq,
          qU = oU - Pq;
        if (yU < 0 || qU < 0 || yU >= Cq || qU >= Cq) return {
          kind: "outside"
        };
        const RU = Math.floor(yU / mq),
          DU = Math.floor(qU / mq),
          VU = yU - RU * mq - pq,
          kU = qU - DU * mq - pq;
        if (VU < 0 && kU < 0) return {
          kind: "junction",
          column: RU,
          row: DU
        };
        if (kU < 0) return {
          kind: "street",
          axis: "eastWest",
          line: DU,
          segment: RU
        };
        if (VU < 0) return {
          kind: "street",
          axis: "northSouth",
          line: RU,
          segment: DU
        };
        const MU = Kq[DU][RU];
        return "residential" === MU.kind ? {
          kind: "plot",
          column: RU,
          row: DU,
          dx: Math.floor(VU / pq),
          dz: Math.floor(kU / pq),
          neighbourhood: MU.name
        } : {
          kind: "tile",
          column: RU,
          row: DU,
          district: MU.district
        }
      }(UU, oU), yU, qU)
    }

    function wR(UU) {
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
    const KR = nq.f.rT,
      FR = {
        origin: Pq,
        size: Cq,
        Oo: -2 * KR,
        Jo: 4 * KR
      },
      eR = new Set(["quarry", "industry"]);
    const lR = {
        origin: 1562 * KR,
        size: 13 * KR,
        Oo: 0,
        Jo: 5 * KR
      },
      sR = yU.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var rR = yU(41517),
      aR = yU(41624),
      OR = yU(42575),
      JR = yU(42573),
      GR = yU(276);
    const YR = nq.f.rT;
    class QR {
      constructor(UU, oU, yU) {
        this.api = UU, this.map = oU, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(YR, YR), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Np = !1, this.ids = new Uint16Array(YR * YR), this.tops = new Int32Array(YR * YR), this.edgeIds = new Uint16Array(YR), this.edgeTops = new Int32Array(YR), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = UU => {
          this.cancelIdle = null;
          let oU = !1;
          const yU = performance.now();
          let qU = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const RU of this.order) {
              if (!this.readVersions(RU)) continue;
              const DU = !UU.didTimeout && UU.timeRemaining() < 2;
              if (!qU && (DU || performance.now() - yU > 6)) {
                oU = !0;
                break
              }
              qU = !1, this.versions.set(this.current, RU * this.layers), this.paint(RU % this.columns, Math.floor(RU / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(oU ? 0 : 500)
        };
        const {
          origin: qU,
          size: RU,
          Oo: DU,
          Jo: VU
        } = oU.area;
        this.columns = RU / YR, this.lowestLayer = DU / YR, this.layers = (VU - DU) / YR, this.plots = new Set(yU.map((UU => {
          let {
            chunkX: oU,
            chunkZ: yU
          } = UU;
          return yU * this.columns + oU
        }))), this.heights = new Int32Array(RU * RU).fill(OR.f), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = RU, this.canvas.height = RU, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== yU.length ? (this.focusOn(qU + RU / 2, qU + RU / 2), Promise.all([(0, JR.d)(), this.drawBakedMap()]).then((UU => {
          let [oU] = UU;
          this.colours = {
            lookup: oU,
            drawn: oU.getDrawnIds()
          }
        }), (UU => {
          console.error("Greenville map: block colours failed to load", UU)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(UU) {
        this.host = UU, null === UU || void 0 === UU || UU.replaceChildren(this.canvas)
      }
      focusOn(UU, oU) {
        const {
          columns: yU
        } = this, {
          origin: qU
        } = this.map.area, RU = Math.min(yU - 1, Math.max(0, Math.floor((UU - qU) / YR))), DU = Math.min(yU - 1, Math.max(0, Math.floor((oU - qU) / YR)));
        RU === this.focus.column && DU === this.focus.row || (this.focus = {
          column: RU,
          row: DU
        }, this.order = [...this.plots].sort(((UU, oU) => Math.hypot(UU % yU - RU, Math.floor(UU / yU) - DU) - Math.hypot(oU % yU - RU, Math.floor(oU / yU) - DU))))
      }
      forget(UU, oU) {
        const yU = oU * this.columns + UU;
        this.stale[yU] = 1, this.versions.fill(NaN, yU * this.layers, (yU + 1) * this.layers)
      }
      dispose() {
        var UU, oU;
        null !== this.timer && clearTimeout(this.timer), null === (UU = this.cancelIdle) || void 0 === UU || UU.call(this), this.host = null, this.Np = !0, null === (oU = this.baked) || void 0 === oU || oU.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const UU = await fetch(this.map.imageUrl);
          if (!UU.ok) throw new Error(`HTTP ${UU.status}`);
          const oU = await createImageBitmap(await UU.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Np) return void oU.close();
          this.baked = oU, this.context.drawImage(oU, 0, 0)
        } catch (UU) {
          console.error("Greenville map: the baked map failed to load", UU)
        }
      }
      schedule(UU) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, GR.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), UU)
      }
      readVersions(UU) {
        const {
          origin: oU
        } = this.map.area, yU = oU / YR + UU % this.columns, qU = oU / YR + Math.floor(UU / this.columns);
        let RU = !1;
        for (let VU = 0; VU < this.layers; VU++) {
          var DU;
          const oU = null !== (DU = this.api.getChunkVersion(yU, this.lowestLayer + VU, qU)) && void 0 !== DU ? DU : 0;
          this.current[VU] = oU, RU ||= oU !== this.versions[UU * this.layers + VU]
        }
        return RU
      }
      repaintIfPainted(UU, oU) {
        const yU = oU * this.columns + UU;
        UU < this.columns && oU < this.columns && 1 === this.painted[yU] && this.versions.fill(NaN, yU * this.layers, (yU + 1) * this.layers)
      }
      storeHeights(UU, oU) {
        const {
          size: yU
        } = this.map.area;
        let qU = !1,
          RU = !1;
        for (let DU = 0; DU < this.ids.length; DU++) {
          const VU = DU % YR,
            kU = Math.floor(DU / YR),
            MU = (oU * YR + kU) * yU + UU * YR + VU,
            ZU = 0 === this.ids[DU] ? OR.f : this.tops[DU];
          this.heights[MU] !== ZU && (qU ||= VU === YR - 1, RU ||= kU === YR - 1, this.heights[MU] = ZU)
        }
        qU && this.repaintIfPainted(UU + 1, oU), RU && this.repaintIfPainted(UU, oU + 1)
      }
      readEdgeHeights(UU, oU, yU, qU, RU) {
        const {
          origin: DU,
          size: VU,
          Oo: kU,
          Jo: MU
        } = this.map.area;
        this.api.readColumnTops(UU, oU, yU, qU, kU, MU, RU, this.edgeIds, this.edgeTops);
        const ZU = yU - UU;
        for (let nU = 0; nU < YR; nU++) {
          const yU = (oU - DU + Math.floor(nU / ZU)) * VU + UU - DU + nU % ZU;
          this.heights[yU] = 0 === this.edgeIds[nU] ? OR.f : this.edgeTops[nU]
        }
      }
      paint(UU, oU, yU, qU) {
        const {
          origin: RU,
          size: DU,
          Oo: VU,
          Jo: kU
        } = this.map.area, MU = oU * this.columns + UU, ZU = 1 === this.stale[MU];
        this.stale[MU] = 0;
        const nU = RU + UU * YR,
          TU = RU + oU * YR,
          hU = DU - (UU + 1) * YR,
          {
            ids: PU,
            tops: pU,
            heights: mU
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(ZU && (this.context.clearRect(hU, oU * YR, YR, YR), this.baked && this.context.drawImage(this.baked, hU, oU * YR, YR, YR, hU, oU * YR, YR, YR), PU.fill(0), this.storeHeights(UU, oU)));
        this.painted[MU] = 1, this.api.readColumnTops(nU, TU, nU + YR, TU + YR, VU, kU, qU, PU, pU), this.storeHeights(UU, oU), this.plots.has(MU - 1) || this.readEdgeHeights(nU - 1, TU, nU, TU + YR, qU), this.plots.has(MU - this.columns) || this.readEdgeHeights(nU, TU - 1, nU + YR, TU, qU);
        const CU = this.image.data;
        for (let wU = 0; wU < YR; wU++)
          for (let qU = 0; qU < YR; qU++) {
            const RU = 4 * (wU * YR + YR - 1 - qU),
              VU = PU[wU * YR + qU];
            if (0 === VU) {
              CU[RU + 3] = 0;
              continue
            }
            const kU = UU * YR + qU,
              MU = oU * YR + wU;
            yU.drawPixel(CU, RU, VU, pU[wU * YR + qU], mU[(MU - 1) * DU + kU], mU[MU * DU + kU - 1])
          }
        this.context.putImageData(this.image, hU, oU * YR)
      }
    }
    const AR = 5 * Math.PI / 180,
      HR = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class bR {
      constructor(UU) {
        this.onTerrainHost = UU, this.terrainHost = null, this.gT = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...HR
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = UU => {
          this.terrainHost = UU, this.onTerrainHost()
        }, this.mountWorld = UU => {
          var oU;
          this.gT = UU, this.written = {
            ...HR
          }, null === (oU = this.worldResize) || void 0 === oU || oU.disconnect(), this.worldResize = null, UU && (this.worldResize = new ResizeObserver((UU => {
            let [oU] = UU;
            this.worldPx = {
              width: oU.contentRect.width,
              height: oU.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(UU))
        }, this.mountArrow = UU => {
          var oU;
          this.arrowTrack = UU, this.arrow = null !== (oU = null === UU || void 0 === UU ? void 0 : UU.querySelector(".GreenvilleNavArrow")) && void 0 !== oU ? oU : null, this.written = {
            ...HR
          }
        }, this.mountGoal = UU => {
          this.goalTrack = UU, UU && (UU.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(UU) {
        this.goal = UU, this.goalTrack && (this.goalTrack.hidden = null === UU), this.written.left = NaN
      }
      write(UU, oU, yU, qU, RU, DU, VU) {
        const {
          gT: kU,
          arrowTrack: MU,
          arrow: ZU,
          written: nU
        } = this;
        if (!kU || !MU || !ZU) return;
        const TU = Math.abs(Math.atan2(Math.sin(yU - nU.heading), Math.cos(yU - nU.heading))),
          hU = DU !== nU.scale,
          {
            width: PU,
            height: pU
          } = this.worldPx,
          mU = hU || !(Math.hypot((qU - nU.left) * PU, (RU - nU.top) * pU) < 1),
          CU = hU || !(Math.hypot(UU - nU.u, oU - nU.v) * Math.min(PU, pU) * DU < 1);
        mU && (this.written.left = qU, this.written.top = RU, kU.style.transform = `translate(${100*qU}%, ${100*RU}%) scale(${DU})`, this.writeGoal(qU, RU, DU)), CU && (this.written.u = UU, this.written.v = oU, MU.style.transform = `translate(${100*UU}%, ${100*oU}%)`), (hU || TU >= AR) && (ZU.style.transform = `translate(-50%, -50%) scale(${1/DU}) rotate(${180+180*yU/Math.PI}deg)`, this.written.heading = yU), hU && (kU.style.setProperty("--greenville-map-unzoom", String(1 / DU)), kU.style.setProperty("--greenville-map-fade", String(VU)), this.written.scale = DU)
      }
      writeGoal(UU, oU, yU) {
        const {
          goal: qU,
          goalTrack: RU
        } = this;
        if (!qU || !RU) return;
        const DU = UU + qU[0] * yU - .5,
          VU = oU + qU[1] * yU - .5,
          kU = Math.min(1, .4 / Math.max(Math.abs(DU), Math.abs(VU)));
        RU.style.transform = `translate(${100*(.5+DU*kU)}%, ${100*(.5+VU*kU)}%)`
      }
    }
    const xR = "greenvilleNavAddress",
      NR = "greenvilleNavPlots",
      zR = "greenvilleNavMarkers",
      vR = {
        kind: "outside"
      };
    class tR {
      constructor(UU, oU, yU, qU) {
        this.map = UU, this.publishAddress = oU, this.publishPlots = yU, this.publishMarkers = qU, this.address = vR, this.addressKey = wR(vR), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = aR.i, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new bR(this.placeTerrain), this.fullMap = new bR(this.placeTerrain);
        const {
          origin: RU,
          size: DU
        } = UU.area;
        this.logLocalScale = Math.log(DU / 80), this.plots = {
          plots: (UU.city ? lq() : []).map(((UU, oU) => {
            let {
              chunk: yU,
              facing: qU
            } = UU;
            return {
              plotId: oU + 1,
              chunkX: yU[0] - RU / nq.f.rT,
              chunkZ: yU[2] - RU / nq.f.rT,
              facing: qU,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(UU) {
        this.terrain = new QR(UU, this.map, this.plots.plots)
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
          origin: oU,
          size: yU
        } = this.map.area;
        this.minimap.setGoal(UU && [(oU + yU - UU.x) / yU, (UU.z - oU) / yU])
      }
      HT(UU) {
        const oU = [...this.plots.plots];
        for (const [DU, VU, kU] of "plotsAll" === UU[0] ? UU[1] : [UU[1]]) {
          const UU = oU[DU - 1];
          var yU;
          if (UU.state === VU && UU.mine === kU || (oU[DU - 1] = {
              ...UU,
              state: VU,
              mine: kU
            }), UU.state !== VU) null === (yU = this.terrain) || void 0 === yU || yU.forget(UU.chunkX, UU.chunkZ)
        }
        this.plots = {
          plots: oU,
          animate: "plotsOne" === UU[0]
        };
        const qU = oU.find((UU => UU.mine)),
          RU = this.map.area.origin / nq.f.rT;
        this.homeGate = qU ? function(UU, oU, yU) {
          const qU = UU[0] * hq,
            RU = UU[2] * hq,
            DU = hq / 2 + .5;
          return "north" === oU ? [qU + DU, RU - yU] : [qU + hq - DU, RU + hq + yU]
        }([qU.chunkX + RU, 0, qU.chunkZ + RU], qU.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(UU) {
        this.markers = UU.map((UU => {
          const [oU, yU] = [this.toMapUnits(UU[2]), this.toMapUnits(UU[3])];
          return "mapPlace" === UU[0] ? {
            kind: "place",
            place: UU[1],
            x: oU,
            z: yU
          } : {
            kind: "npc",
            face: null === UU[1] ? "npc" : `npc_${UU[1]}`,
            x: oU,
            z: yU
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(UU) {
        UU !== this.fullMapOpen && (this.fullMapOpen = UU, this.fullMapZoom = aR.i, this.placeTerrain())
      }
      setFullMapZoom(UU) {
        this.fullMapZoom = UU
      }
      frame(UU, oU, yU) {
        if (!oU) return;
        const qU = Math.floor(oU[0]),
          RU = Math.floor(oU[1]),
          DU = Math.floor(oU[2]),
          {
            origin: VU,
            size: kU
          } = this.map.area;
        if (qU !== this.block.x || RU !== this.block.y || DU !== this.block.z) {
          qU === this.block.x && DU === this.block.z || (this.terrain.focusOn(qU, DU), this.address = CR(qU, DU, UU.cameraHeading, this.address)), this.block = {
            x: qU,
            y: RU,
            z: DU
          };
          const oU = this.map.city && (MU = this.address, ZU = RU, nU = this.inSewers, !(ZU >= (nU ? -1 : -3)) && ("street" === MU.kind || "junction" === MU.kind || "tile" === MU.kind && !eR.has(MU.district))),
            yU = wR(this.address);
          yU === this.addressKey && oU === this.inSewers || (this.addressKey = yU, this.inSewers = oU, this.publishAddress(this.address))
        }
        var MU, ZU, nU;
        const TU = performance.now(),
          hU = function(UU, oU, yU, qU) {
            return !UU || qU || "tile" === oU.kind && "quarry" === oU.district ? 1 : yU || "plot" !== oU.kind && "tile" !== oU.kind ? 0 : 1
          }(this.map.city, this.address, yU, this.inSewers);
        if (this.zoom !== hU) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const UU = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(TU - this.lastFrameMs) / 150);
          this.zoom += (hU - this.zoom) * (Number.isNaN(UU) ? 1 : UU), Math.abs(hU - this.zoom) < .002 && (this.zoom = hU)
        }
        this.lastFrameMs = TU;
        const PU = (VU + kU - oU[0]) / kU,
          pU = (oU[2] - VU) / kU,
          mU = UU.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: UU,
            x: oU,
            y: yU
          } = this.fullMapZoom;
          this.fullMap.write(PU, pU, mU, oU, yU, UU, 0)
        } else if (this.isMapShown()) {
          const UU = Math.exp(this.zoom * this.logLocalScale),
            oU = PU + (.5 - PU) * this.zoom - PU * UU,
            yU = pU + (.5 - pU) * this.zoom - pU * UU;
          this.minimap.write(PU, pU, mU, oU, yU, UU, this.zoom)
        }
      }
      toMapUnits(UU) {
        return (UU - this.map.area.origin) / nq.f.rT
      }
    }
    const gR = Cq / nq.f.rT,
      LR = `matrix(-1 0 0 1 ${gR} 0)`,
      IR = .08,
      BR = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      jR = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      SR = {
        quarry: sq.mining,
        industry: sq.demolition,
        market: sq.market,
        lumberMill: sq.woodcutting,
        farm: sq.farming,
        dealership: "Light Blue Car"
      },
      dR = {
        drillBay: sq.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: sq.demolition,
        farmField: sq.farming,
        woods: sq.woodcutting
      },
      uR = Kq.flatMap(((UU, oU) => UU.map(((UU, yU) => ({
        tile: UU,
        x: 1 + 3 * yU,
        z: 1 + 3 * oU
      }))))),
      XR = uR.flatMap((UU => {
        let {
          tile: oU,
          x: yU,
          z: qU
        } = UU;
        return "residential" === oU.kind ? [] : [{
          tile: oU,
          x: yU,
          z: qU
        }]
      })),
      ER = uR.flatMap((UU => {
        let {
          tile: oU,
          x: yU,
          z: qU
        } = UU;
        return "residential" === oU.kind ? [{
          name: oU.name,
          x: yU,
          z: qU
        }] : []
      })),
      WR = [...TR.eastWest, ...TR.northSouth],
      cR = {
        "--greenville-sewers-fog": 32 / (2 * Cq) * 100 + "%"
      },
      iR = {
        "--greenville-map-tile": 2 / gR * 100 + "cqw"
      };

    function fR(UU, oU) {
      return {
        left: (gR - UU) / gR * 100 + "%",
        top: oU / gR * 100 + "%"
      }
    }

    function UD(UU) {
      let {
        axis: oU,
        line: yU
      } = UU;
      const qU = .3,
        RU = 3 * yU + qU,
        DU = gR - .6;
      return "eastWest" === oU ? {
        x: qU,
        y: RU,
        width: DU,
        height: .4
      } : {
        x: RU,
        y: qU,
        width: .4,
        height: DU
      }
    }

    function oD(UU) {
      let {
        controller: oU,
        full: yU = !1
      } = UU;
      const qU = yU ? oU.fullMap : oU.minimap;
      (0, KU.l)(NR, null), (0, KU.l)(xR, null);
      const RU = oU.isInSewers(),
        {
          plots: DU,
          animate: VU
        } = oU.getPlots(),
        {
          city: kU
        } = oU.map;
      return (0, eU.jsxs)("div", {
        className: pU()("GreenvilleNavMap", {
          Full: yU,
          Sewers: RU
        }),
        style: yU ? iR : void 0,
        children: [(0, eU.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: qU.mountWorld,
          children: (0, eU.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [kU && (0, eU.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${gR} ${gR}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, eU.jsxs)("g", {
                transform: LR,
                children: [(0, eU.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: gR,
                  height: gR
                }), WR.map((UU => (0, eU.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...UD(UU)
                }, UU.name))), XR.map((UU => {
                  let {
                    tile: oU,
                    x: yU,
                    z: qU
                  } = UU;
                  return (0, eU.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": oU.district,
                    x: yU,
                    y: qU,
                    width: 2,
                    height: 2
                  }, oU.district)
                })), DU.map((UU => (0, eU.jsx)(RD, {
                  plot: UU,
                  animate: VU
                }, UU.plotId)))]
              })
            }), (0, eU.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: qU.mountTerrain
            }), kU && (0, eU.jsxs)(eU.Fragment, {
              children: [(0, eU.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${gR} ${gR}`,
                preserveAspectRatio: "none",
                children: (0, eU.jsx)("g", {
                  transform: LR,
                  children: DU.map((UU => (0, eU.jsx)("rect", {
                    className: pU()("GreenvilleNavLot", {
                      Vacant: "vacant" === UU.state,
                      Loading: "loading" === UU.state,
                      Mine: UU.mine
                    }),
                    x: UU.chunkX + IR,
                    y: UU.chunkZ + IR,
                    width: .84,
                    height: .84
                  }, UU.plotId)))
                })
              }), RU && (0, eU.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: sR,
                alt: "",
                draggable: !1
              }), XR.map((UU => {
                let {
                  tile: oU,
                  x: yU,
                  z: qU
                } = UU;
                const RU = SR[oU.district];
                return RU && (0, eU.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: fR(yU + 1, qU + 1),
                  children: (0, eU.jsx)(CU.d, {
                    itemName: RU,
                    amount: 0
                  })
                }, oU.district)
              })), yU && (0, eU.jsx)(yD, {}), (0, eU.jsx)(qD, {
                controller: oU
              })]
            }), (0, eU.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: qU.mountArrow,
              children: [RU && (0, eU.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: cR
              }), (0, eU.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, eU.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, eU.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), DU.map((UU => UU.mine && (0, eU.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: fR(UU.chunkX + .5, UU.chunkZ + ("north" === UU.facing ? 0 : 1)),
              children: (0, eU.jsx)(po.c, {
                name: "house"
              })
            }, UU.plotId)))]
          })
        }), !yU && (0, eU.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: oU.minimap.mountGoal,
          children: (0, eU.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, eU.jsx)(po.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function yD() {
      return (0, eU.jsxs)(eU.Fragment, {
        children: [XR.map((UU => {
          let {
            tile: oU,
            x: yU,
            z: qU
          } = UU;
          return (0, eU.jsx)("span", {
            className: pU()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: oU.district in SR
            }),
            style: fR(yU + 1, qU + 1),
            children: Fq[oU.district]
          }, oU.district)
        })), ER.map((UU => {
          let {
            name: oU,
            x: yU,
            z: qU
          } = UU;
          return (0, eU.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: fR(yU + 1, qU + 1),
            children: oU
          }, oU)
        }))]
      })
    }

    function qD(UU) {
      let {
        controller: oU
      } = UU;
      return (0, KU.l)(zR, null), (0, eU.jsx)(eU.Fragment, {
        children: oU.getMarkers().map(((UU, oU) => (0, eU.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: fR(UU.x, UU.z),
          children: ["npc" === UU.kind && (0, eU.jsx)(rR.d, {
            icon: UU.face
          }), "place" === UU.kind && (0, eU.jsx)(CU.d, {
            itemName: dR[UU.place],
            amount: 0
          })]
        }, oU)))
      })
    }
    const RD = (0, RU.memo)((function(UU) {
      let {
        plot: oU,
        animate: yU
      } = UU;
      const qU = (0, RU.useRef)(null),
        DU = (0, RU.useRef)(oU.state),
        VU = (0, RU.useRef)(null);
      return (0, RU.useLayoutEffect)((() => {
        var UU;
        const RU = DU.current;
        DU.current = oU.state, RU !== oU.state && (null === (UU = VU.current) || void 0 === UU || UU.cancel(), yU && !(0, nU.d)() && ("built" === oU.state ? VU.current = qU.current.animate(BR, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === oU.state && (VU.current = qU.current.animate(jR, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [oU.state]), (0, RU.useEffect)((() => () => {
        var UU;
        null === (UU = VU.current) || void 0 === UU || UU.cancel()
      }), []), (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: oU.chunkX + IR,
          y: oU.chunkZ + IR,
          width: .84,
          height: .84
        }), (0, eU.jsx)("rect", {
          ref: qU,
          className: pU()("GreenvilleNavPlotRoof", {
            Loading: "loading" === oU.state,
            Built: "built" === oU.state,
            Mine: oU.mine
          }),
          x: oU.chunkX + IR,
          y: oU.chunkZ + IR,
          width: .84,
          height: .84
        })]
      })
    }));

    function DD(UU) {
      let {
        controller: oU,
        nav: yU
      } = UU;
      const qU = (0, KU.l)(RR, oU.getView()),
        {
          t: DU
        } = (0, GU.J)(),
        VU = (0, RU.useRef)(null);
      return (0, eU.jsx)(ro, {
        open: qU.open,
        onDismiss: oU.dismiss,
        title: DU("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, eU.jsxs)("div", {
          ref: VU,
          className: "GreenvilleMapFrame",
          children: [(0, eU.jsx)(oD, {
            controller: yU,
            full: !0
          }), (0, eU.jsx)(VD, {
            frame: VU,
            nav: yU
          })]
        })
      })
    }

    function VD(UU) {
      let {
        frame: oU,
        nav: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)(), DU = (0, MR.b)(oU, !0, "", 1);
      return (0, RU.useEffect)((() => {
        yU.setFullMapZoom(DU.view)
      }), [yU, DU.view]), (0, eU.jsx)(kR.e, {
        zoom: DU,
        zoomInLabel: qU("greenvilleGame:mapZoomIn"),
        zoomOutLabel: qU("greenvilleGame:mapZoomOut")
      })
    }
    var kD = yU(1831);

    function MD(UU) {
      let {
        controller: oU,
        onOpen: yU
      } = UU;
      const [qU, DU] = (0, RU.useState)((() => oU.isMapShown()));
      (0, KU.i)(xR, (() => {
        DU(oU.isMapShown())
      }));
      const VU = (0, wU.b)(),
        {
          isTouchScreen: kU
        } = (0, OU.q)(["isTouchScreen"]),
        {
          t: MU
        } = (0, GU.J)(),
        [ZU, nU] = (0, RU.useState)(null);
      return function(UU) {
        (0, RU.useLayoutEffect)((() => {
          if (!UU) return;
          const oU = UU.closest(".GreenvilleHudColumnStack"),
            yU = new ResizeObserver((() => {
              UU.offsetWidth > 0 && oU.style.setProperty("--greenville-map-width", `${UU.offsetWidth}px`)
            }));
          return yU.observe(UU), () => {
            yU.disconnect()
          }
        }), [UU])
      }(ZU), (0, eU.jsx)("div", {
        className: pU()("GreenvilleNavRoom", {
          Hidden: VU || !qU
        }),
        children: (0, eU.jsxs)("button", {
          ref: nU,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": MU("greenvilleGame:map"),
          ...(0, kD.e)(yU, "pointerup"),
          onMouseDown: UU => {
            UU.preventDefault()
          },
          children: [(0, eU.jsx)(oD, {
            controller: oU
          }), (0, eU.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [kU && (0, eU.jsx)(po.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !kU && (0, eU.jsx)(JU.d, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const ZD = yU.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      nD = yU.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      TD = {
        area: FR,
        imageUrl: ZD,
        city: !0
      },
      hD = {
        area: lR,
        imageUrl: nD,
        city: !1
      };

    function PD(UU) {
      return UU >= 75 ? "face-smile" : UU >= 50 ? "face-diagonal-mouth" : UU >= 25 ? "face-worried" : "face-dizzy"
    }

    function pD(UU) {
      const oU = Math.round(UU);
      return `${oU>0?"+":""}${oU}%`
    }

    function mD(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(Dq, null);
      const yU = oU.getMood();
      return yU ? (0, eU.jsx)(mU.d, {
        placement: "statBars",
        children: (0, eU.jsx)(CD, {
          mood: yU
        })
      }) : null
    }

    function CD(UU) {
      let {
        mood: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)(), qU = function(UU) {
        const [, oU] = (0, RU.useState)(0);
        return (0, RU.useEffect)((() => {
          const yU = UU - performance.now();
          if (yU <= 0) return;
          const qU = window.setTimeout((() => {
            oU((UU => UU + 1))
          }), yU);
          return () => {
            window.clearTimeout(qU)
          }
        }), [UU]), UU > performance.now()
      }(oU.restedEndsAt), {
        energy: DU,
        breakEvenEnergy: VU,
        luckPercent: kU
      } = oU, MU = null !== kU && void 0 !== kU ? kU : oU.earningsPercent;
      return (0, eU.jsxs)("div", {
        className: pU()("GreenvilleMoodChip", {
          Exhausted: DU < 25,
          Rested: qU,
          Tired: !qU && DU < VU && DU >= 25,
          Drained: !qU && DU < 25
        }),
        role: "img",
        "aria-label": yU("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(DU)
        }),
        children: [(0, eU.jsx)(po.c, {
          name: PD(DU),
          className: "GreenvilleMoodChipFace"
        }), qU && (0, eU.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: yU("greenvilleGame:moodRestedGlyph")
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${VU}%`
          },
          children: [(0, eU.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, eU.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,DU))/100})`
              }
            })
          }), (0, eU.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === kU && (0, eU.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, eU.jsx)(CU.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, eU.jsxs)("span", {
          className: pU()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(MU) > 0,
            Negative: Math.round(MU) < 0
          }),
          children: [null !== kU && (0, eU.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: yU("greenvilleGame:luck")
          }), pD(MU)]
        }), oU.adBoosted && (0, eU.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, eU.jsx)(po.c, {
            name: "bolt"
          })
        })]
      })
    }

    function wD(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(Rq, null);
      const yU = oU.getPlace();
      return "hudHome" !== (null === yU || void 0 === yU ? void 0 : yU.kind) || null === yU.runStartedAt ? null : (0, eU.jsx)(KD, {
        startedAt: yU.runStartedAt
      })
    }

    function KD(UU) {
      let {
        startedAt: oU
      } = UU;
      const yU = Math.max(0, Math.floor(-(0, Bq.i)(oU)));
      return (0, eU.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, eU.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(yU / 60), ":", String(yU % 60).padStart(2, "0")]
        })
      })
    }
    const FD = "greenvilleSmugglerView",
      eD = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class lD extends no {
      constructor(UU, oU, yU, qU) {
        super(eD, UU, oU), this.onBought = qU, this.purchases = void 0, this.day = 0, this.select = UU => {
          this.set({
            ...this.getView(),
            selected: UU
          })
        }, this.buy = UU => {
          const oU = this.getView();
          oU.open && this.purchases.JT() && !oU.soldOutSlots.includes(UU) && this.purchases.push([this.day, UU])
        }, this.purchases = new Mo(((UU, oU) => {
          let [qU, RU] = UU;
          yU(qU, RU, oU)
        }), (() => {}))
      }
      HT(UU) {
        if ("close" === UU[0]) return void this.close();
        const [, oU, yU, qU, RU, DU] = UU;
        null !== DU && this.purchases.takeAnswer(DU[0]);
        const VU = this.getView();
        if (null !== DU && !VU.open) return;
        this.day = oU;
        const [, kU, MU] = null !== DU && void 0 !== DU ? DU : [null, null, null], ZU = yU.findIndex(((UU, oU) => !RU.includes(oU))), nU = {
          open: !0,
          deals: yU,
          soldOutSlots: RU,
          selected: VU.open ? VU.selected : Math.max(0, ZU),
          rotatesAtMs: Date.now() + qU,
          statusKey: null === kU ? MU : "greenvilleGame:smugglerBought",
          boughtSlot: kU
        };
        null === DU ? this.show(nU) : this.set(nU), null !== kU && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var sD = yU(41641);
    const rD = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function aD(UU) {
      let {
        deal: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)(), [qU, RU] = oU;
      return (0, eU.jsxs)(eU.Fragment, {
        children: [(0, eU.jsx)(eo, {
          item: qU
        }), RU > 1 && ` ${yU("greenvilleGame:smugglerAmount",{amount:RU})}`]
      })
    }

    function OD(UU, oU) {
      return UU.boughtSlot === oU ? "bought" : UU.soldOutSlots.includes(oU) ? "soldOut" : "forSale"
    }

    function JD(UU) {
      let {
        state: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return (0, eU.jsxs)(eU.Fragment, {
        children: ["bought" === oU && (0, eU.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: yU("greenvilleGame:smugglerJustBought")
        }), "soldOut" === oU && (0, eU.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: yU("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const GD = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function YD(UU) {
      let {
        view: oU,
        gold: yU,
        controller: qU
      } = UU;
      const {
        t: RU
      } = (0, GU.J)(), DU = oU.selected, VU = oU.deals[DU], [kU, , MU] = VU, ZU = OD(oU, DU), nU = MU > yU;
      return (0, eU.jsxs)(Go, {
        icon: (0, eU.jsx)(so, {
          item: kU
        }),
        name: (0, eU.jsx)(aD, {
          deal: VU
        }),
        badges: (0, eU.jsx)(JD, {
          state: ZU
        }),
        children: [(0, eU.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, eU.jsxs)("div", {
            children: [(0, eU.jsx)("dt", {
              children: RU("greenvilleGame:smugglerPrice")
            }), (0, eU.jsx)("dd", {
              children: (0, eU.jsx)(co, {
                amount: MU,
                AZ: "forSale" === ZU ? yU : void 0
              })
            })]
          })
        }), (0, eU.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === ZU && nU && (0, eU.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: RU("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, eU.jsx)(mo.l, {
            disabled: "forSale" !== ZU || nU,
            onClick: () => {
              qU.buy(DU)
            },
            children: RU(GD[ZU])
          })]
        })]
      })
    }

    function QD(UU) {
      var oU;
      let {
        controller: yU
      } = UU;
      const qU = (0, KU.l)(FD, yU.getView()),
        RU = fU(),
        {
          t: DU
        } = (0, GU.J)(),
        VU = (0, sD.c)(rD, qU.rotatesAtMs, qU.open);
      return 0 === qU.deals.length ? null : (0, eU.jsxs)(ro, {
        open: qU.open,
        onDismiss: yU.dismiss,
        title: DU("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, eU.jsx)(fo, {
          children: (0, eU.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: VU
          })
        }),
        status: {
          speaker: DU("greenvilleGame:smugglerName"),
          line: DU(null !== (oU = qU.statusKey) && void 0 !== oU ? oU : "greenvilleGame:smugglerIntro")
        },
        children: [(0, eU.jsx)(Oo, {
          roomy: !0,
          children: qU.deals.map(((UU, oU) => {
            const [DU, , VU] = UU, kU = OD(qU, oU);
            return (0, eU.jsxs)(Jo, {
              icon: (0, eU.jsx)(so, {
                item: DU
              }),
              name: (0, eU.jsx)(aD, {
                deal: UU
              }),
              selected: oU === qU.selected,
              locked: "soldOut" === kU,
              className: pU()("GreenvilleSmugglerPocket", {
                Bought: "bought" === kU
              }),
              onSelect: () => {
                yU.select(oU)
              },
              children: [(0, eU.jsx)(JD, {
                state: kU
              }), (0, eU.jsx)(co, {
                amount: VU,
                AZ: "forSale" === kU ? RU : void 0,
                inTile: !0
              })]
            }, oU)
          }))
        }), (0, eU.jsx)(YD, {
          view: qU,
          gold: RU,
          controller: yU
        })]
      })
    }
    const AD = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      HD = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function bD(UU) {
      return UU ? `${UU.number}|${UU.street.name}` : ""
    }

    function xD(UU) {
      let {
        address: oU,
        large: yU,
        rootRef: qU
      } = UU;
      const DU = function(UU) {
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
        }(oU),
        VU = yU && "plot" === oU.kind ? oU.neighbourhood : null,
        kU = (0, RU.useRef)(null),
        MU = (0, RU.useRef)(null),
        ZU = (0, RU.useRef)(DU),
        TU = (0, RU.useRef)({
          large: yU,
          top: 0,
          height: 0
        }),
        hU = (0, RU.useRef)([]),
        PU = (0, RU.useRef)(null);
      (0, RU.useLayoutEffect)((() => {
        const UU = ZU.current;
        if (ZU.current = DU, (0, nU.d)()) return;
        const oU = [];
        if (bD(UU[0]) !== bD(DU[0]) && oU.push(kU.current.animate(AD, {
            duration: 180,
            easing: "ease-out"
          })), DU[1] && !UU[1] && oU.push(MU.current.animate(HD, {
            duration: 220,
            easing: "ease-out"
          })), oU.length > 0) {
          for (const UU of hU.current) UU.cancel();
          hU.current = oU
        }
      }), [bD(DU[0]), bD(DU[1])]), (0, RU.useLayoutEffect)((() => {
        var UU;
        const oU = qU.current,
          RU = TU.current;
        TU.current = {
          large: yU,
          top: oU.offsetTop,
          height: oU.offsetHeight
        }, RU.large === yU || 0 === RU.height || 0 === oU.offsetHeight || (0, nU.d)() || (null === (UU = PU.current) || void 0 === UU || UU.cancel(), PU.current = oU.animate([{
          transform: `translateY(${RU.top-oU.offsetTop}px) scale(${RU.height/oU.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [yU, VU, bD(DU[0]), bD(DU[1])]), (0, RU.useEffect)((() => {
        const UU = qU.current,
          oU = new ResizeObserver((() => {
            TU.current = {
              ...TU.current,
              top: UU.offsetTop,
              height: UU.offsetHeight
            }
          }));
        return oU.observe(UU.parentElement), () => {
          var UU;
          oU.disconnect();
          for (const oU of hU.current) oU.cancel();
          null === (UU = PU.current) || void 0 === UU || UU.cancel()
        }
      }), [qU]);
      const [mU, CU] = DU;
      return (0, eU.jsxs)("div", {
        ref: qU,
        className: pU()("GreenvilleNavSign", {
          Large: yU
        }),
        children: [(0, eU.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== VU && (0, eU.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: VU
          }), (0, eU.jsx)(ND, {
            blade: mU,
            textRef: kU
          })]
        }), CU && (0, eU.jsx)("div", {
          ref: MU,
          className: "GreenvilleNavBlade",
          children: (0, eU.jsx)(ND, {
            blade: CU
          })
        })]
      })
    }

    function ND(UU) {
      let {
        blade: oU,
        textRef: yU
      } = UU;
      return (0, eU.jsxs)("span", {
        ref: yU,
        className: "GreenvilleNavBladeText",
        children: [null !== oU.number && (0, eU.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: oU.number
        }), (0, eU.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [oU.street.shortName, " ", (0, eU.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: oU.street.suffix
          })]
        })]
      })
    }
    const zD = "4rem",
      vD = `translateY(${zD}) scale(1.4)`,
      tD = [{
        transform: vD,
        opacity: 0
      }, {
        transform: vD,
        opacity: 1,
        offset: .12
      }, {
        transform: vD,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      gD = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function LD(UU) {
      var oU;
      let {
        controller: yU,
        nav: qU
      } = UU;
      (0, KU.l)(Rq, null), (0, KU.l)(xR, null);
      const {
        t: DU
      } = (0, GU.J)(), VU = (0, wU.b)(), kU = (0, RU.useRef)(null), MU = (0, RU.useRef)(null), ZU = (0, RU.useRef)(null), TU = (0, RU.useRef)(null), hU = (0, RU.useRef)(null), PU = (0, RU.useRef)(null), pU = (0, Wo.i)("hiddenPlayerNames"), mU = yU.getPlace(), CU = qU.getAddress(), FU = qU.isInSewers(), lU = mU && function(UU, oU, yU, qU, RU) {
        if (qU) return {
          key: "sewers",
          name: UU("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (oU.kind) {
          case "hudTown":
            return "city" !== oU.place ? {
              key: oU.place,
              name: UU(`greenvilleGame:${oU.place}`),
              eyebrow: null
            } : "tile" === yU.kind ? {
              key: `place|${Fq[yU.district]}`,
              name: Fq[yU.district],
              eyebrow: null
            } : "outside" === yU.kind ? {
              key: "city|outside",
              name: UU("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const yU = aq(UU, oU.place);
            return {
              key: `place|${yU}`,
              name: yU,
              eyebrow: null
            }
          }
          case "hudHome": {
            const yU = oU.isOwner ? UU("greenvilleGame:placeYourHouse") : UU("greenvilleGame:homePlayersHouse", {
                player: (0, Zq.h)(oU.ownerName, RU)
              }),
              qU = `home|${oU.ownerName}|${oU.houseName}`;
            return null === oU.houseName ? {
              key: qU,
              name: yU,
              eyebrow: null
            } : {
              key: qU,
              name: oU.houseName,
              eyebrow: yU
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: UU("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(DU, mU, CU, FU, pU), sU = lU ? lU.key : null;
      if ((0, RU.useLayoutEffect)((() => {
          var UU, oU, yU, qU;
          if (null === sU) return null === (yU = TU.current) || void 0 === yU || yU.cancel(), void(null === (qU = hU.current) || void 0 === qU || qU.cancel());
          if (kU.current === sU) return;
          if (kU.current = sU, VU) return;
          const RU = (0, nU.d)();
          null === (UU = TU.current) || void 0 === UU || UU.cancel(), TU.current = MU.current.animate(RU ? gD : tD, {
            duration: RU ? 400 : 2200
          }), null === (oU = hU.current) || void 0 === oU || oU.cancel(), !RU && ZU.current && (hU.current = ZU.current.animate(function(UU) {
            const oU = `0 calc(${zD} + ${(1.4-1)*UU}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: oU,
              offset: .12
            }, {
              translate: oU,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(MU.current.offsetHeight), {
            duration: 2200
          }))
        }), [sU]), (0, RU.useEffect)((() => () => {
          var UU, oU;
          null === (UU = TU.current) || void 0 === UU || UU.cancel(), null === (oU = hU.current) || void 0 === oU || oU.cancel()
        }), []), !mU) return null;
      let rU = "outside" === CU.kind || FU ? null : CU;
      return !lU || "plot" !== CU.kind && "tile" !== CU.kind ? lU && rU && (null === (oU = PU.current) || void 0 === oU ? void 0 : oU.key) === lU.key && (rU = PU.current.address) : PU.current = {
        key: lU.key,
        address: CU
      }, (0, eU.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [lU && (0, eU.jsx)(ID, {
          title: lU,
          tagRef: MU,
          job: FU || "hudJob" !== mU.kind ? null : mU,
          home: FU || "hudHome" !== mU.kind ? null : mU,
          sewers: FU
        }), rU && (0, eU.jsx)(xD, {
          address: rU,
          large: !lU,
          rootRef: ZU
        })]
      })
    }

    function ID(UU) {
      let {
        title: oU,
        tagRef: yU,
        job: qU,
        home: RU,
        sewers: DU
      } = UU;
      return (0, eU.jsxs)("div", {
        ref: yU,
        className: pU()("GreenvillePlaceTag", {
          Sewers: DU
        }),
        role: "status",
        children: [null !== oU.eyebrow && (0, eU.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: oU.eyebrow
        }), (0, eU.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: oU.name
        }), qU && (0, eU.jsx)(BD, {
          job: qU
        }), RU && (0, eU.jsx)(SD, {
          home: RU
        })]
      })
    }

    function BD(UU) {
      let {
        job: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)(), {
        level: qU,
        expInto: RU,
        expNeeded: DU
      } = oU, VU = 0 === DU;
      return (0, eU.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, eU.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, eU.jsx)(CU.d, {
            itemName: sq[oU.job],
            amount: 0
          })
        }), (0, eU.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: yU("greenvilleGame:levelShort", {
            level: qU
          })
        }), (0, eU.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": VU ? 100 : Math.round(RU / DU * 100),
          children: (0, eU.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${VU?1:Math.min(1,RU/DU)})`
            }
          })
        }), !VU && (0, eU.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, XU.g)(RU), "/", (0, XU.g)(DU)]
        }), VU && (0, eU.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: yU("greenvilleGame:levelMax")
        }), null !== oU.status && (0, eU.jsx)(jD, {
          status: oU.status
        })]
      })
    }

    function jD(UU) {
      let {
        status: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      switch (oU.kind) {
        case "hudTier":
          return (0, eU.jsxs)("span", {
            className: pU()("GreenvillePlaceChip", {
              Locked: oU.locked
            }),
            children: [oU.locked && (0, eU.jsx)(po.c, {
              name: "lock"
            }), yU(`greenvilleGame:${oU.tierKey}`)]
          });
        case "hudBay":
          return (0, eU.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [yU("greenvilleGame:demolitionBayObject", {
              material: yU(`greenvilleGame:${oU.materialKey}`),
              object: yU(`greenvilleGame:${oU.objectKey}`)
            }), (0, eU.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, eU.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${oU.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, eU.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: yU("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, eU.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: yU("greenvilleGame:farmGoldenChance", {
              percent: oU.goldenPercent
            })
          })
      }
    }

    function SD(UU) {
      let {
        home: oU
      } = UU;
      const {
        t: yU
      } = (0, GU.J)();
      return oU.pvp || oU.parkour || !oU.visitorsAllowed ? (0, eU.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [oU.pvp && (0, eU.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: yU("greenvilleGame:houseChipPvp")
        }), oU.parkour && (0, eU.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: yU("greenvilleGame:houseChipParkour")
        }), !oU.visitorsAllowed && (0, eU.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, eU.jsx)(po.c, {
            name: "lock"
          }), yU("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const dD = "greenvilleTutorialView",
      uD = "target",
      XD = "home",
      ED = Vo.b + 1e4,
      WD = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function cD(UU) {
      return null === UU ? "" : "jobs" === UU.kind ? UU.kind : `${UU.owner}|${UU.lineKey}|${UU.action}`
    }
    class iD {
      constructor(UU, oU, yU, qU, RU) {
        this.markers = UU, this.MT = oU, this.send = yU, this.celebrate = qU, this.nav = RU, this.view = WD, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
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
        }, this.OP = UU => {
          const oU = this.view.picker;
          null === oU || oU.movingIn || UU === this.getLatestHouse() || (this.tries.push(UU), this.set({
            ...this.view,
            picker: {
              ...oU,
              selected: this.getLatestHouse()
            }
          }))
        }, this.moveIn = () => {
          const UU = this.view.picker;
          null === UU || UU.movingIn || (this.send({
            tutorialAction: "movein"
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, ED), this.set({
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
        }, this.tries = new Mo(((UU, oU) => {
          yU({
            tutorialAction: "try",
            tutorialHouse: UU,
            greenvilleHouseTryRequestId: oU
          })
        }), this.showLatestPick)
      }
      getView() {
        return this.view
      }
      HT(UU) {
        switch (UU[0]) {
          case "tutCard": {
            const [, oU, yU, qU, RU, DU, VU, kU, MU] = UU;
            this.setCard({
              kind: "step",
              owner: oU,
              lineKey: yU,
              byDevice: qU,
              count: RU,
              goal: DU,
              action: VU,
              target: kU && {
                x: kU[0],
                y: kU[1],
                z: kU[2],
                labelKey: kU[3]
              },
              skippable: MU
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
            var oU;
            const [, yU, qU, RU] = UU, DU = this.view.picker;
            null !== RU && this.tries.takeAnswer(RU), this.confirmedHouse = qU, this.set({
              ...this.view,
              picker: {
                houses: yU.map((UU => {
                  let [oU, yU, qU] = UU;
                  return {
                    schemName: oU,
                    icon: yU,
                    titleKey: qU
                  }
                })),
                selected: this.getLatestHouse(),
                movingIn: null !== (oU = null === DU || void 0 === DU ? void 0 : DU.movingIn) && void 0 !== oU && oU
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
          oU = this.getTarget();
        return null === UU || oU && Math.hypot(oU.x - UU[0], oU.z - UU[1]) < 12 ? null : UU
      }
      frame(UU, oU) {
        if (this.markers.setRender(UU), !this.markers.hasMarkers()) return;
        const yU = this.getTarget();
        yU && this.markers.update(uD, yU.x, yU.y + 1, yU.z, oU);
        const qU = oU && this.getShownHome();
        qU && this.markers.update(XD, qU[0], 2, qU[1], oU)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.markers.dispose()
      }
      setCard(UU) {
        cD(UU) !== cD(this.view.card) && this.forgetPresses(), this.set({
          ...this.view,
          card: UU
        });
        const oU = this.getTarget();
        this.nav.setGoal(oU && {
          x: oU.x,
          z: oU.z
        })
      }
      set(UU) {
        this.view = UU, this.MT(UU)
      }
      press(UU) {
        const oU = JSON.stringify(UU);
        this.pressed.has(oU) || (this.pressed.set(oU, setTimeout((() => {
          this.pressed.delete(oU)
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
    const fD = "GreenvilleHousePickerTitle";

    function UV() {}

    function oV(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(dD, null);
      const yU = oU.getView().picker;
      return (0, eU.jsx)(Fo.e, {
        show: null !== yU,
        forcePointerUnlock: null !== yU,
        close: UV,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== yU && (0, eU.jsx)(yV, {
          picker: yU,
          controller: oU
        })
      })
    }

    function yV(UU) {
      let {
        picker: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": fD,
        children: [(0, eU.jsx)("h2", {
          id: fD,
          className: "GreenvilleHousePickerTitle",
          children: qU("greenvilleGame:tutPickerTitle")
        }), (0, eU.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: oU.houses.map((UU => {
            let {
              schemName: RU,
              icon: DU,
              titleKey: VU
            } = UU;
            const kU = RU === oU.selected;
            return (0, eU.jsxs)("button", {
              type: "button",
              className: pU()("GreenvilleHousePickerHouse", {
                Selected: kU
              }),
              "aria-pressed": kU,
              disabled: oU.movingIn,
              "data-pad-default-focus": kU || void 0,
              onClick: () => {
                yU.OP(RU)
              },
              children: [(0, eU.jsx)("img", {
                src: `/textures/games/greenville/${DU}`,
                alt: "",
                draggable: !1
              }), (0, eU.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: qU(`greenvilleGame:${VU}`)
              })]
            }, RU)
          }))
        }), (0, eU.jsx)(mo.l, {
          className: "GreenvilleHousePickerMoveIn",
          loading: oU.movingIn,
          onClick: yU.moveIn,
          children: qU("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var qV = yU(41421);
    const RV = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function DV(UU) {
      let {
        controller: oU,
        hud: yU
      } = UU;
      (0, KU.l)(dD, null);
      const qU = oU.getView().card;
      return (0, eU.jsxs)(eU.Fragment, {
        children: ["step" === (null === qU || void 0 === qU ? void 0 : qU.kind) && (0, eU.jsx)(VV, {
          card: qU,
          controller: oU,
          hud: yU
        }), "jobs" === (null === qU || void 0 === qU ? void 0 : qU.kind) && (0, eU.jsx)(kV, {
          card: qU,
          controller: oU
        })]
      })
    }

    function VV(UU) {
      let {
        card: oU,
        controller: yU,
        hud: qU
      } = UU;
      const {
        t: RU
      } = (0, GU.J)(), {
        isTouchScreen: DU
      } = (0, OU.q)(["isTouchScreen"]);
      (0, KU.l)(Rq, null);
      const VU = qU.getPlace(),
        kU = "hudJob" === (null === VU || void 0 === VU ? void 0 : VU.kind) && "quarry" === VU.place,
        MU = RU(`greenvilleGame:${oU.lineKey}${oU.byDevice&&DU?"Touch":""}`, {
          count: (0, XU.g)(oU.count),
          goal: (0, XU.g)(oU.goal),
          target: oU.target && RU(oU.target.labelKey)
        }),
        ZU = oU.goal > 0,
        nU = "go" === oU.action && (0, eU.jsxs)(mo.l, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: yU.go,
          children: [RU("greenvilleGame:tutGo"), !DU && !kU && (0, eU.jsx)(JU.d, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, eU.jsxs)(ZV, {
        heading: (0, eU.jsxs)(eU.Fragment, {
          children: [(0, eU.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: MU
          }), ZU && (0, eU.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, XU.g)(Math.min(oU.count, oU.goal)), "/", (0, XU.g)(oU.goal)]
          })]
        }),
        compactAction: nU,
        children: [ZU && (0, eU.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, eU.jsx)("span", {
            style: {
              width: `${Math.min(100,100*oU.count/oU.goal)}%`
            }
          })
        }), (nU || oU.skippable) && (0, eU.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [nU, oU.skippable && (0, eU.jsx)(MV, {
            owner: oU.owner,
            controller: yU
          })]
        })]
      })
    }

    function kV(UU) {
      let {
        card: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsxs)(ZV, {
        heading: (0, eU.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: qU("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, eU.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: oU.places.map((UU => (0, eU.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, eU.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, eU.jsx)(CU.d, {
                itemName: sq[RV[UU]],
                amount: 0
              })
            }), (0, eU.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: aq(qU, UU)
            }), (0, eU.jsx)(mo.l, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                yU.goTo(UU)
              },
              children: qU("greenvilleGame:tutGo")
            })]
          }, UU)))
        }), (0, eU.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, eU.jsx)(MV, {
            owner: "guide",
            controller: yU
          })
        })]
      })
    }

    function MV(UU) {
      let {
        owner: oU,
        controller: yU
      } = UU;
      const {
        t: qU
      } = (0, GU.J)();
      return (0, eU.jsx)(mo.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          yU.skip(oU)
        },
        children: qU("guide" === oU ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function ZV(UU) {
      let {
        heading: oU,
        compactAction: yU,
        children: qU
      } = UU;
      const DU = (0, qV.d)(),
        [VU, kU] = (0, RU.useState)(!1),
        MU = DU && !VU;
      return (0, eU.jsxs)("div", {
        className: pU()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: MU
        }),
        children: [(0, eU.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [DU && (0, eU.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": VU,
            ...(0, kD.e)((() => {
              kU(!VU)
            }), "pointerup"),
            children: [oU, (0, eU.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: VU ? "\u25b4" : "\u25be"
            })]
          }), !DU && oU, MU && yU]
        }), !MU && qU]
      })
    }

    function nV(UU) {
      let {
        controller: oU
      } = UU;
      (0, KU.l)(dD, null), (0, KU.l)(NR, null);
      const {
        isTouchScreen: yU
      } = (0, OU.q)(["isTouchScreen"]), {
        t: qU
      } = (0, GU.J)(), RU = oU.getTarget(), DU = oU.getShownHome();
      return null === RU && null === DU ? null : (0, eU.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== RU && (0, eU.jsx)(UR, {
          bind: oU.markers.bindMarker(uD),
          house: !0,
          label: qU(RU.labelKey),
          extra: yU && (0, eU.jsx)(po.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, eU.jsx)(po.c, {
            name: "flag"
          })
        }), null !== DU && (0, eU.jsx)(UR, {
          bind: oU.markers.bindMarker(XD),
          house: !0,
          label: qU("greenvilleGame:tutMarkHome"),
          children: (0, eU.jsx)(po.c, {
            name: "house"
          })
        })]
      })
    }
    const TV = function(UU, oU, yU, qU) {
      let nU, {
        localPlayerId: PU
      } = qU;
      const pU = new Hq((UU => {
          DU.m.MT(Aq, UU)
        })),
        mU = new hU((UU => {
          DU.m.MT(TU, UU)
        }), pU.holdFor),
        CU = {
          onGain: () => {
            nU.playSound(PU, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (UU, oU) => {
            nU.playSound(PU, "pickUp", .3, 1 + .5 * UU / Math.max(1, oU - 1))
          }
        },
        wU = [],
        KU = {
          open: UU => {
            for (const oU of wU) oU !== UU && oU.onMenuClosed();
            (0, MU.E)()
          },
          close: MU.n,
          dismiss: MU.r
        },
        FU = new Cy((UU => {
          DU.m.MT(py, UU)
        }), KU, ((UU, oU) => {
          nU.sendMessageToServer("greenvilleOreSell", {
            oreSellItem: UU,
            greenvilleOreSellRequestId: oU
          })
        })),
        eU = new Po((UU => {
          DU.m.MT(To, UU)
        }), KU, ((UU, oU) => {
          nU.sendMessageToServer("greenvilleDemolitionPick", {
            demolitionIndex: UU,
            greenvilleDemolitionPickRequestId: oU
          })
        })),
        lU = new zo((UU => {
          DU.m.MT(xo, UU)
        }), KU, ((UU, oU) => {
          nU.sendMessageToServer("greenvilleGaragePick", {
            garageCar: UU,
            greenvilleGaragePickRequestId: oU
          })
        })),
        sU = new Iq((UU => {
          DU.m.MT(gq, UU)
        })),
        rU = new Vq((UU => {
          DU.m.MT(Rq, UU)
        }), (UU => {
          DU.m.MT(Dq, UU)
        })),
        aU = new tR(function(UU) {
          return "profIsland" === UU ? hD : TD
        }(yU), (UU => {
          DU.m.MT(xR, UU)
        }), (UU => {
          DU.m.MT(NR, UU)
        }), (UU => {
          DU.m.MT(zR, UU)
        })),
        OU = new VR((UU => {
          DU.m.MT(RR, UU)
        }), KU, aU);
      let JU = null,
        GU = null;
      const YU = new Xo((UU => {
          DU.m.MT(So, UU)
        }), (UU => {
          DU.m.MT(uo, UU)
        }), KU, (UU => {
          nU.sendMessageToServer("greenvilleLumberAction", UU)
        })),
        QU = new zy((UU => {
          DU.m.MT(by, UU)
        }), (UU => {
          DU.m.MT(xy, UU)
        }), KU, (UU => {
          nU.sendMessageToServer("greenvilleFarmAction", UU)
        })),
        AU = new lD((UU => {
          DU.m.MT(FD, UU)
        }), KU, ((UU, oU, yU) => {
          nU.sendMessageToServer("greenvilleSmuggle", {
            smugglerDay: UU,
            smugglerSlot: oU,
            greenvilleSmuggleRequestId: yU
          })
        }), (() => {
          (0, VU.e)(nU, PU)
        }));
      wU.push(FU, eU, lU, YU, QU, AU, OU);
      let HU = null,
        bU = null,
        xU = null;
      return {
        onCreate: UU => {
          nU = UU, aU.start(UU), JU = new qR(sU), GU = new iD(new ZU.b(yR, "greenvilleGame:marketDistance"), (UU => {
            DU.m.MT(dD, UU)
          }), (oU => {
            UU.sendMessageToServer("greenvilleTutorialAction", oU)
          }), pU.celebrate, aU), HU = (0, MU.T)((0, RU.createElement)(RU.Fragment, null, (0, RU.createElement)(jU, {
            controller: mU
          }), (0, RU.createElement)(zq, {
            controller: pU
          }), (0, RU.createElement)(iq, {
            market: sU,
            markers: JU
          }), (0, RU.createElement)(nV, {
            controller: GU
          }), (0, RU.createElement)(oV, {
            controller: GU
          }), (0, RU.createElement)(Sq, {
            controller: sU
          }), (0, RU.createElement)(LD, {
            controller: rU,
            nav: aU
          }), (0, RU.createElement)(mD, {
            controller: rU
          }), (0, RU.createElement)(Oq, {
            controller: rU
          }, (0, RU.createElement)(DV, {
            controller: GU,
            hud: rU
          }), (0, RU.createElement)(qo, {
            sounds: CU
          }), (0, RU.createElement)(MD, {
            controller: aU,
            onOpen: OU.open
          }), (0, RU.createElement)(qq, {
            controller: QU
          }), (0, RU.createElement)(uq, {
            controller: sU
          }), (0, RU.createElement)(Py, {
            controller: YU
          })), (0, RU.createElement)(wD, {
            controller: rU
          })), {
            content: (0, RU.createElement)(RU.Fragment, null, (0, RU.createElement)(ey, {
              controller: FU
            }), (0, RU.createElement)(bo, {
              controller: eU
            }), (0, RU.createElement)(go, {
              controller: lU
            }), (0, RU.createElement)(hy, {
              controller: YU
            }), (0, RU.createElement)(oq, {
              controller: QU
            }), (0, RU.createElement)(QD, {
              controller: AU
            }), (0, RU.createElement)(DD, {
              controller: OU,
              nav: aU
            })),
            onClose: () => {
              for (const UU of wU) UU.onMenuClosed()
            }
          }), bU = (0, MU.N)(OU.open), xU = (0, kU.y)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: OU.open
          })
        },
        onClose: () => {
          HU(), bU(), xU(), aU.dispose(), pU.dispose(), mU.dispose(), FU.dropPresses(), eU.dropPresses(), lU.dropPresses(), JU.waypoints.dispose(), YU.dropPresses(), QU.dropPresses(), GU.dispose(), AU.dropPresses()
        },
        onAfterRender: (UU, oU) => {
          const yU = nU.getPositionView(PU);
          JU.frame(oU, yU), GU.frame(oU, yU), aU.frame(oU, yU, nU.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (UU, oU) => {
          "greenvilleBackpack" === UU ? mU.HT(oU) : "greenvilleOreBuyer" === UU ? FU.HT(oU) : "greenvilleLumberMill" === UU ? YU.HT(oU) : "greenvilleDemolition" === UU ? eU.HT(oU) : "greenvilleGarage" === UU ? lU.HT(oU) : "greenvilleFarmBoard" === UU ? QU.HT(oU) : "greenvilleSmuggler" === UU ? AU.HT(oU) : "greenvilleMarket" === UU ? sU.HT(oU) : "greenvilleHud" === UU ? rU.HT(oU) : "greenvilleLevelUp" === UU ? pU.HT(oU) : "greenvillePlots" === UU ? aU.HT(oU) : "greenvilleMapMarkers" === UU ? aU.receiveMarkers(oU) : "greenvilleTutorial" === UU && GU.HT(oU)
        }
      }
    }
  },
  42564: (UU, oU, yU) => {
    function qU(UU) {
      return document.querySelector(`.HotBar [data-inven-idx="${UU}"]`)
    }
    yU.d(oU, {
      c: () => qU
    })
  },
  42575: (UU, oU, yU) => {
    yU.d(oU, {
      d: () => kU,
      f: () => VU
    });
    var qU = yU(11120);
    const RU = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      DU = [150, 150, 150],
      VU = -2147483648;
    class kU {
      constructor(UU) {
        this.averages = UU, this.byId = new Map
      }
      get(UU) {
        var oU, yU, VU, kU, MU;
        const ZU = this.byId.get(UU);
        if (void 0 !== ZU) return ZU;
        const nU = null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.name) && void 0 !== oU ? oU : "",
          TU = nU.split("|")[0],
          hU = null !== (VU = this.averages[nU]) && void 0 !== VU ? VU : this.averages[TU],
          PU = null !== (kU = null !== (MU = null === hU || void 0 === hU ? void 0 : hU[0]) && void 0 !== MU ? MU : RU[TU]) && void 0 !== kU ? kU : 0 === (null === hU || void 0 === hU ? void 0 : hU.length) ? null : DU;
        return this.byId.set(UU, PU), PU
      }
      getDrawnIds() {
        const UU = new Uint8Array(65536);
        for (let oU = 1; oU < 65536; oU++) void 0 !== qU.i[oU] && null !== this.get(oU) && (UU[oU] = 1);
        return UU
      }
      drawPixel(UU, oU, yU, qU, RU, DU) {
        const kU = function(UU, oU, yU) {
            const qU = UU - oU + (UU - yU);
            return Math.max(.65, Math.min(1.2, .97 + .055 * qU))
          }(qU, RU === VU ? qU : RU, DU === VU ? qU : DU),
          MU = this.get(yU);
        UU[oU] = MU[0] * kU, UU[oU + 1] = MU[1] * kU, UU[oU + 2] = MU[2] * kU, UU[oU + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);