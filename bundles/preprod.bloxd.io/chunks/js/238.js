export const id = 238;
export const ids = [238];
export const modules = {
  36084: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => oF,
      c: () => WF,
      f: () => vF
    });
    var HF = pF(51);
    const oF = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(FF) {
        var jF;
        return null !== (jF = this.inFlight.get(FF)) && void 0 !== jF ? jF : 0
      }
      setInFlight(FF, jF) {
        this.getInFlight(FF) !== jF && (this.inFlight.set(FF, jF), this.notify())
      }
      subscribe(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      getLanding(FF) {
        var jF, pF;
        return null !== (jF = null === (pF = this.landings.get(FF)) || void 0 === pF ? void 0 : pF.at(-1)) && void 0 !== jF ? jF : null
      }
      hasLanding(FF, jF) {
        var pF, HF;
        return null !== (pF = null === (HF = this.landings.get(FF)) || void 0 === HF ? void 0 : HF.includes(jF)) && void 0 !== pF && pF
      }
      addLanding(FF, jF) {
        var pF;
        const HF = null !== (pF = this.landings.get(FF)) && void 0 !== pF ? pF : [];
        return this.landings.set(FF, [...HF, jF]), this.notify(), () => {
          this.landings.set(FF, this.landings.get(FF).filter((FF => FF !== jF))), this.notify()
        }
      }
      notify() {
        for (const FF of this.listeners) FF()
      }
    };

    function vF(FF, jF) {
      const [pF, vF] = (0, HF.useState)((() => oF.getInFlight(FF)));
      return (0, HF.useLayoutEffect)((() => {
        const jF = () => {
          vF(oF.getInFlight(FF))
        };
        return jF(), oF.subscribe(jF)
      }), [FF]), Math.max(0, jF - pF)
    }

    function WF(FF, jF) {
      let pF = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, HF.useLayoutEffect)((() => {
        if (pF) return oF.addLanding(FF, jF.current)
      }), [FF, jF, pF])
    }
  },
  41979: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => oF
    });
    var HF = pF(41981);
    async function oF() {
      const {
        averageColors: FF
      } = await pF.e(249).then((() => pF(36255)));
      return new HF.d(FF)
    }
  },
  41949: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => KF
    });
    var HF = pF(39047),
      oF = pF(1314),
      vF = pF(1389),
      WF = pF(40825),
      tF = pF(40889);
    class KF {
      constructor(FF, jF) {
        var pF;
        this.classes = FF, this.distanceKey = jF, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.xl = !1, this.RJ = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.RJ), null === (pF = window.visualViewport) || void 0 === pF || pF.addEventListener("resize", this.RJ)
      }
      bindMarker(FF) {
        const jF = this.refs.get(FF);
        if (jF) return jF;
        const pF = jF => {
          var HF;
          null === (HF = this.markers.get(FF)) || void 0 === HF || HF.stopObserving(), this.markers.delete(FF), jF && !this.xl ? (this.markers.set(FF, this.mount(jF)), this.refs.set(FF, pF)) : this.refs.delete(FF)
        };
        return this.refs.set(FF, pF), pF
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(FF) {
        this.render = FF
      }
      update(FF, jF, pF, HF, oF) {
        const vF = this.markers.get(FF);
        vF && (vF.target ??= [0, 0, 0], vF.target[0] = jF, vF.target[1] = pF, vF.target[2] = HF, this.place(vF), this.Wv(vF, oF && Math.hypot(jF - oF[0], pF - oF[1], HF - oF[2])))
      }
      dispose() {
        var FF;
        this.xl = !0, window.removeEventListener("resize", this.RJ), null === (FF = window.visualViewport) || void 0 === FF || FF.removeEventListener("resize", this.RJ);
        for (const jF of this.markers.values()) jF.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(FF) {
        const {
          render: jF,
          viewport: pF
        } = this;
        if (!jF || !FF.target) return;
        const HF = (50 - jF.screenBandPct.y) / 100 * pF.height,
          oF = {
            x: FF.halfSize.width + 8,
            top: FF.halfSize.height + 8,
            bottom: FF.halfSize.height + FF.labelsBelow + HF
          },
          vF = jF.projectWorldPosToViewport(FF.target),
          KF = null !== vF && void 0 !== vF ? vF : jF.projectWorldPosToScreenPos(FF.target),
          zF = (0, tF.d)({
            x: KF.x,
            y: KF.y,
            text: vF
          }, oF, pF);
        (0, WF.e)(FF.root, Math.round(100 * zF.x) / 100, Math.round(100 * zF.y) / 100)
      }
      Wv(FF, jF) {
        if (null === jF) return void(null !== FF.metres && (FF.metres = null, FF.distance.textContent = ""));
        const pF = Date.now();
        (null === FF.metres || (0, HF.d)(jF, FF.metres, FF.metresShownAt)) && (FF.metres = Math.round(jF), FF.metresShownAt = pF, FF.distance.textContent = (0, oF.v)(vF.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(FF.metres)
        }))
      }
      mount(FF) {
        const jF = {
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
          pF = FF.querySelector(`.${this.classes.labels}`),
          HF = new ResizeObserver((() => {
            jF.halfSize = {
              width: Math.max(FF.offsetWidth, pF.offsetWidth) / 2,
              height: FF.offsetHeight / 2
            }, jF.labelsBelow = pF.offsetTop + pF.offsetHeight - FF.offsetHeight, this.place(jF)
          }));
        return HF.observe(FF, {
          box: "border-box"
        }), HF.observe(pF, {
          box: "border-box"
        }), jF.stopObserving = () => {
          HF.disconnect()
        }, jF
      }
    }
  },
  41959: (FF, jF, pF) => {
    pF.r(jF), pF.d(jF, {
      default: () => sW
    });
    const HF = "ore sell",
      oF = "lumber ",
      vF = "farm ",
      WF = ["market", "demolition", "mining", "woodcutting", "farming"],
      tF = "tutorial ";
    var KF = pF(51),
      zF = pF(23),
      CF = pF(40921),
      qF = pF(41055),
      gF = pF(3590),
      iF = pF(3581),
      lF = pF(41949),
      sF = pF(4612);
    const ZF = "greenvilleBackpackView";
    class yF {
      constructor(FF, jF) {
        this.Hq = FF, this.onCentredBurst = jF, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      Qq(FF) {
        if ("hide" === FF[0]) this.view = null;
        else if ("show" === FF[0]) {
          var jF, pF;
          const HF = FF[3];
          this.view = {
            Nq: FF[1],
            shardsPerItem: FF[2],
            total: HF.reduce(((FF, jF) => {
              let [, pF] = jF;
              return FF + pF
            }), 0),
            contents: HF,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (jF = null === (pF = this.view) || void 0 === pF ? void 0 : pF.unload) && void 0 !== jF ? jF : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${FF[0]} with no backpack shown`);
          if ("unload" === FF[0]) {
            const jF = this.view.total >= this.view.Nq && !(0, sF.b)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: FF[1],
                bursting: jF
              }
            }, jF && this.startBurst()
          } else {
            var HF, oF;
            const jF = FF[1],
              pF = this.view.contents.find((FF => {
                let [pF] = FF;
                return pF === jF
              })),
              vF = this.view.contents.filter((FF => {
                let [pF] = FF;
                return pF !== jF
              })),
              WF = null !== (HF = null === pF || void 0 === pF ? void 0 : pF[1]) && void 0 !== HF ? HF : 0,
              tF = null !== (oF = null === pF || void 0 === pF ? void 0 : pF[2]) && void 0 !== oF ? oF : 0;
            "shard" === FF[0] ? this.view = {
              ...this.view,
              contents: [...vF, [jF, WF, tF + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...vF, [jF, WF + 1, 0]],
              arrival: {
                item: jF,
                token: ++this.arrivalToken,
                fromShards: tF > 0
              }
            }
          }
        }
        this.Hq(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var FF;
          this.burstTimer = null;
          const jF = null === (FF = this.view) || void 0 === FF ? void 0 : FF.unload;
          jF && (this.view = {
            ...this.view,
            unload: {
              ...jF,
              bursting: !1
            }
          }, this.Hq(this.view))
        }), 900)
      }
    }
    var JF = pF(1233),
      RF = pF.n(JF),
      DF = pF(38984),
      hF = pF(2211),
      bF = pF(3848),
      OF = pF(1659);
    const YF = "data:image/png;base64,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";
    var XF = pF(1429);
    const QF = (0, KF.forwardRef)((function(FF, jF) {
      let {
        contents: pF,
        Nq: HF,
        full: oF,
        children: vF
      } = FF;
      const WF = [...pF].sort(((FF, jF) => {
        let [pF] = FF, [HF] = jF;
        return pF.localeCompare(HF)
      }));
      let tF = 0;
      return (0, XF.jsxs)("div", {
        ref: jF,
        className: "GreenvilleBackpackBag",
        children: [vF, (0, XF.jsx)("img", {
          className: RF()("GreenvilleBackpackArt", {
            Full: oF
          }),
          src: YF,
          alt: "",
          draggable: !1
        }), (0, XF.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: WF.map((FF => {
            let [jF, pF] = FF;
            const oF = Math.min(1 - tF, pF / HF),
              vF = (0, XF.jsx)(IF, {
                item: jF,
                below: tF,
                share: oF
              }, jF);
            return tF += oF, vF
          }))
        })]
      })
    }));

    function mF() {
      const FF = new Image;
      FF.src = YF, FF.decode().catch((FF => {
        console.error("[greenville] backpack art failed to load", FF)
      }))
    }
    const IF = (0, KF.memo)((function(FF) {
      let {
        item: jF,
        below: pF,
        share: HF
      } = FF;
      return (0, XF.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${pF})`,
          height: `calc(var(--rise) * ${HF} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((FF, pF) => (0, XF.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, XF.jsx)(hF.c, {
            itemName: jF,
            amount: 0
          })
        }, pF)))
      })
    }));
    var MF = pF(68),
      TF = pF(20),
      LF = pF(2269),
      xF = pF(1314);
    const fF = [{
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

    function aF(FF, jF) {
      const pF = FF.getBoundingClientRect(),
        HF = jF.left + jF.width / 2 - (pF.left + pF.width / 2);
      return FF.animate([{
        transform: `translate(${HF}px, ${jF.bottom-pF.bottom}px) scale(${jF.width/pF.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function VF(FF) {
      let {
        view: jF,
        bursting: pF,
        bagRef: HF,
        cornerBag: oF,
        leftFrom: vF
      } = FF;
      const {
        t: WF
      } = (0, xF.C)(), {
        isTouchScreen: tF
      } = (0, TF.p)(["isTouchScreen"]), zF = (0, KF.useRef)(null), CF = (0, KF.useRef)(pF).current;
      return (0, KF.useLayoutEffect)((() => {
        const FF = zF.current,
          jF = CF || (0, sF.b)() ? null : aF(FF, oF.current.getBoundingClientRect());
        return () => {
          vF.current = FF.getBoundingClientRect(), null === jF || void 0 === jF || jF.cancel()
        }
      }), [CF, oF, vF]), (0, KF.useLayoutEffect)((() => {
        if (!pF || (0, sF.b)()) return;
        const FF = HF.current.animate(fF, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          FF.cancel()
        }
      }), [pF, HF]), (0, MF.createPortal)((0, XF.jsxs)("div", {
        className: RF()("GreenvilleBackpackSpotlight", {
          Bursting: pF
        }),
        role: "status",
        children: [(0, XF.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: WF("greenvilleGame:backpackFull")
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, XF.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, XF.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, XF.jsx)("div", {
            ref: zF,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, XF.jsx)(QF, {
              ref: HF,
              contents: jF.contents,
              Nq: jF.Nq,
              full: !pF
            })
          })]
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: [tF && WF("greenvilleGame:backpackReturnSurfaceTouch"), !tF && (0, XF.jsxs)(XF.Fragment, {
            children: [(0, XF.jsx)(LF.e, {
              noaAction: "SpecialAction2"
            }), WF("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var EF = pF(2223),
      dF = pF(41967);
    const nF = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let BF = 1;

    function AF(FF) {
      let {
        x: jF,
        y: pF
      } = FF;
      return {
        x: Math.min(Math.max(jF, 32), window.innerWidth - 32),
        y: Math.min(Math.max(pF, 32), window.innerHeight - 32)
      }
    }

    function UF(FF) {
      let {
        unload: jF,
        from: pF
      } = FF;
      const HF = (0, bF.e)(),
        [oF, vF] = (0, KF.useState)([]),
        [WF, tF] = (0, KF.useState)([]),
        zF = (0, KF.useRef)(null),
        CF = (0, KF.useRef)(null === jF || void 0 === jF ? void 0 : jF.token);
      (0, KF.useLayoutEffect)((() => {
        if (null !== jF && jF.token !== CF.current && (CF.current = jF.token, !HF && !(0, sF.b)())) {
          const FF = function(FF, jF) {
            const pF = Math.max(1, Math.min(4, Math.floor(14 / FF.items.length))),
              HF = [];
            for (const [vF, WF] of FF.items) {
              const FF = Math.min(WF, pF);
              for (let jF = 0; jF < FF; jF++) HF.push({
                item: vF,
                gain: jF === FF - 1 ? WF : null
              })
            }
            const oF = {
              x: jF.left + jF.width / 2,
              y: jF.top + .55 * jF.height
            };
            return HF.map(((FF, pF) => {
              let {
                item: vF,
                gain: WF
              } = FF;
              const tF = (240 * (pF + .5) / HF.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                KF = jF.height * (.6 + .35 * Math.random());
              return {
                id: BF++,
                item: vF,
                order: pF,
                from: oF,
                burstTo: AF({
                  x: oF.x + Math.cos(tF) * KF,
                  y: oF.y + Math.sin(tF) * KF
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: WF
              }
            }))
          }(jF, pF.current.getBoundingClientRect());
          vF((jF => [...jF, ...FF]))
        }
      }), [jF]), (0, KF.useEffect)((() => () => {
        var FF;
        null === (FF = zF.current) || void 0 === FF || FF.cancel()
      }), []);
      const qF = (0, KF.useCallback)(((FF, jF) => {
          var pF;
          null !== jF && void 0 !== jF && jF.slot && (null === (pF = zF.current) || void 0 === pF || pF.cancel(), zF.current = jF.element.animate(nF, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== jF && null !== FF.gain) {
            const pF = jF.element.getBoundingClientRect(),
              HF = {
                id: FF.id,
                item: FF.item,
                count: FF.gain,
                at: {
                  x: pF.left + pF.width / 2,
                  y: pF.top
                }
              };
            tF((FF => [...FF, HF]))
          }
          vF((jF => jF.filter((jF => jF.id !== FF.id))))
        }), []),
        gF = (0, KF.useCallback)((FF => {
          tF((jF => jF.filter((jF => jF.id !== FF))))
        }), []);
      return (0, MF.createPortal)((0, XF.jsxs)(XF.Fragment, {
        children: [oF.map((FF => (0, XF.jsx)(GF, {
          flight: FF,
          onLanded: qF
        }, FF.id))), WF.map((FF => (0, XF.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: FF.at.x,
            top: FF.at.y
          },
          onAnimationEnd: () => {
            gF(FF.id)
          },
          children: ["+", FF.count, (0, XF.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, XF.jsx)(hF.c, {
              itemName: FF.item,
              amount: 0
            })
          })]
        }, FF.id)))]
      }), document.body)
    }

    function eF(FF, jF, pF) {
      let {
        x: HF,
        y: oF
      } = FF;
      return `translate(${HF}px, ${oF}px) scale(${jF}) rotate(${pF}deg)`
    }

    function GF(FF) {
      let {
        flight: jF,
        onLanded: pF
      } = FF;
      const HF = (0, KF.useRef)(null);
      return (0, KF.useEffect)((() => {
        const {
          from: FF,
          burstTo: oF,
          spinDeg: vF,
          order: WF
        } = jF, tF = HF.current, KF = tF.animate([{
          transform: eF(FF, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: eF(oF, 1.3, vF),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * WF,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let zF = null;
        return KF.onfinish = () => {
          const FF = function(FF) {
            const jF = EF.gameBridge.latest("hotbar").items.findIndex((jF => (null === jF || void 0 === jF ? void 0 : jF.name) === FF)),
              pF = -1 === jF ? null : (0, dF.b)(jF);
            if (null !== pF) return {
              element: pF,
              slot: !0
            };
            const HF = document.querySelector(".HotBar");
            return null === HF ? null : {
              element: HF,
              slot: !1
            }
          }(jF.item);
          if (null === FF) return void pF(jF, null);
          const HF = FF.element.getBoundingClientRect();
          zF = tF.animate([{
            transform: eF(oF, 1.3, vF),
            easing: "ease-out"
          }, {
            transform: eF({
              x: oF.x,
              y: oF.y - 24
            }, 1.4, 1.1 * vF),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: eF({
              x: HF.left + HF.width / 2,
              y: HF.top + HF.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * WF,
            fill: "both"
          }), zF.onfinish = () => {
            pF(jF, FF)
          }
        }, () => {
          KF.onfinish = null, KF.cancel(), null !== zF && (zF.onfinish = null, zF.cancel())
        }
      }), [jF, pF]), (0, XF.jsx)("div", {
        ref: HF,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, XF.jsx)(hF.c, {
          itemName: jF.item,
          amount: 0
        })
      })
    }
    const SF = [{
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
      wF = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let cF = 1;

    function uF(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(ZF, null), (0, KF.useEffect)(mF, []);
      const pF = jF.getView();
      return null === pF ? null : (0, XF.jsx)(DF.h, {
        placement: "bottomLeft",
        children: (0, XF.jsx)(rF, {
          view: pF
        })
      })
    }

    function rF(FF) {
      let {
        view: jF
      } = FF;
      const pF = (0, bF.e)(),
        [HF, oF] = (0, KF.useState)([]),
        vF = (0, KF.useRef)(null),
        WF = (0, KF.useRef)(null),
        tF = (0, KF.useRef)(null),
        zF = (0, KF.useRef)(null),
        CF = (0, KF.useRef)([]),
        qF = (0, KF.useRef)({
          arrival: jF.arrival,
          showToken: jF.showToken
        }),
        {
          arrival: gF,
          showToken: iF,
          unload: lF
        } = jF,
        ZF = null !== lF && lF.bursting;
      (0, KF.useLayoutEffect)((() => {
        var FF;
        if (iF !== qF.current.showToken) oF([]);
        else if (null !== gF && gF.token !== (null === (FF = qF.current.arrival) || void 0 === FF ? void 0 : FF.token) && !(0, sF.b)()) {
          const FF = {
            id: cF++,
            item: gF.item,
            fromShards: gF.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          oF((jF => jF.length < 6 ? [...jF, FF] : jF))
        }
        qF.current = {
          arrival: gF,
          showToken: iF
        }
      }), [gF, iF]), (0, KF.useEffect)((() => () => {
        for (const FF of CF.current) FF.cancel()
      }), []);
      const yF = (0, KF.useCallback)((() => {
          for (const FF of CF.current) FF.cancel();
          CF.current = [vF.current.animate(SF, {
            duration: 300,
            easing: "ease-out"
          }), zF.current.animate(wF, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        JF = (0, KF.useCallback)((FF => {
          oF((jF => jF.filter((jF => jF.id !== FF)))), yF()
        }), [yF]),
        DF = jF.total - HF.length,
        OF = DF >= jF.Nq,
        YF = !pF && (OF || ZF);
      (0, KF.useLayoutEffect)((() => {
        const FF = tF.current;
        if (YF || null === FF) return;
        if (tF.current = null, (0, sF.b)()) return;
        const jF = aF(vF.current, FF);
        return () => {
          jF.cancel()
        }
      }), [YF]);
      const mF = jF.contents.map((FF => {
          let [pF, oF, vF] = FF;
          const WF = HF.filter((FF => FF.item === pF)),
            tF = WF.some((FF => FF.fromShards));
          return [pF, oF - WF.length, tF ? jF.shardsPerItem : vF]
        })),
        IF = mF.filter((FF => {
          let [, jF, pF] = FF;
          return jF > 0 || pF > 0
        })).reverse().slice(0, 4);
      return (0, XF.jsxs)("div", {
        className: RF()("GreenvilleBackpack", {
          Away: YF
        }),
        children: [(0, XF.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, XF.jsx)("span", {
            ref: zF,
            className: RF()("GreenvilleBackpackTotal", {
              Full: OF
            }),
            children: DF
          }), (0, XF.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", jF.Nq]
          })]
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, XF.jsx)(QF, {
            ref: vF,
            contents: mF,
            Nq: jF.Nq,
            full: OF,
            children: HF.map((FF => (0, XF.jsx)(PF, {
              drop: FF,
              onLanded: JF
            }, FF.id)))
          }), YF && (0, XF.jsx)(VF, {
            view: jF,
            bursting: ZF,
            bagRef: WF,
            cornerBag: vF,
            leftFrom: tF
          }), (0, XF.jsx)(UF, {
            unload: lF,
            from: YF ? WF : vF
          }), (0, XF.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: IF.length > 0 && (0, XF.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: IF.map((FF => {
                let [pF, HF, oF] = FF;
                return (0, XF.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, XF.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, XF.jsx)(hF.c, {
                      itemName: pF,
                      amount: 0
                    })
                  }), HF > 0 && (0, XF.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", HF]
                  }), oF > 0 && (0, XF.jsx)(kF, {
                    shards: oF,
                    shardsPerItem: jF.shardsPerItem
                  })]
                }, pF)
              }))
            })
          })]
        })]
      })
    }

    function kF(FF) {
      let {
        shards: jF,
        shardsPerItem: pF
      } = FF;
      return (0, XF.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: pF
        }, ((FF, pF) => (0, XF.jsx)("span", {
          className: RF()("GreenvilleBackpackShard", {
            Filled: pF < jF
          })
        }, pF)))
      })
    }

    function PF(FF) {
      let {
        drop: jF,
        onLanded: pF
      } = FF;
      const HF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        const {
          driftEm: FF,
          spinDeg: oF
        } = jF, vF = HF.current.animate([{
          transform: `translate(${FF}em, -3.2em) rotate(${oF}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*FF}em, -2.4em) rotate(${.7*oF}deg) scale(1.1)`,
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
        return vF.onfinish = () => {
          pF(jF.id)
        }, () => {
          vF.onfinish = null, vF.cancel()
        }
      }), [jF, pF]), (0, XF.jsx)("div", {
        ref: HF,
        className: "GreenvilleBackpackFalling",
        children: (0, XF.jsx)(hF.c, {
          itemName: jF.item,
          amount: 0
        })
      })
    }
    var NF = pF(36088),
      Fj = pF(3549),
      jj = pF(36084);
    const pj = "gold",
      Hj = "Gold Coin";

    function oj() {
      var FF, jF;
      return null !== (FF = null === (jF = (0, Fj.h)("currencyAmounts")) || void 0 === jF ? void 0 : jF[pj].amount) && void 0 !== FF ? FF : 0
    }
    const vj = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      Wj = [{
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
    let tj = 1;

    function Kj(FF) {
      var jF;
      let {
        sounds: pF
      } = FF;
      const HF = null === (jF = (0, Fj.h)("currencyAmounts")) || void 0 === jF ? void 0 : jF[pj];
      return !HF || HF.hidden ? null : (0, XF.jsx)(zj, {
        gold: HF.amount,
        sounds: pF
      })
    }

    function zj(FF) {
      let {
        gold: jF,
        sounds: pF
      } = FF;
      const HF = (0, bF.e)(),
        [oF, vF] = (0, KF.useState)([]),
        WF = (0, KF.useRef)(null),
        tF = (0, KF.useRef)(null),
        zF = (0, KF.useRef)(null),
        CF = (0, KF.useRef)(null),
        qF = (0, KF.useRef)(jF);
      (0, KF.useLayoutEffect)((() => {
        const FF = jF - qF.current;
        if (qF.current = jF, !(FF <= 0) && (pF.onGain(), !HF && !(0, sF.b)())) {
          const jF = function(FF) {
            const jF = Math.max(1, Math.min(8, Math.floor(FF))),
              pF = Math.floor(FF / jF),
              HF = [];
            for (let oF = 0; oF < jF; oF++) {
              const vF = -Math.PI / 2 + (1 === jF ? 0 : 2.4 * (oF / (jF - 1) - .5)) + .3 * (Math.random() - .5),
                WF = 40 + 35 * Math.random();
              HF.push({
                id: tj++,
                burst: {
                  x: Math.cos(vF) * WF,
                  y: Math.sin(vF) * WF
                },
                gold: oF === jF - 1 ? FF - pF * (jF - 1) : pF,
                delayMs: 45 * oF,
                step: oF,
                steps: jF
              })
            }
            return HF
          }(FF);
          vF((FF => [...FF, ...jF.slice(0, Math.max(0, 24 - FF.length))]))
        }
      }), [jF]), (0, KF.useEffect)((() => () => {
        var FF;
        null === (FF = zF.current) || void 0 === FF || FF.cancel()
      }), []), (0, KF.useLayoutEffect)((() => () => {
        jj.b.setInFlight(pj, 0)
      }), []);
      const gF = (0, KF.useCallback)(((FF, jF) => {
          CF.current = jF, pF.onCoinLanded(FF.step, FF.steps), vF((jF => jF.filter((jF => {
            let {
              id: pF
            } = jF;
            return pF !== FF.id
          }))))
        }), [pF]),
        iF = oF.length,
        lF = (0, KF.useRef)(iF);
      (0, KF.useEffect)((() => {
        var FF, jF;
        iF < lF.current && (null === (FF = zF.current) || void 0 === FF || FF.cancel(), zF.current = (null !== (jF = CF.current) && void 0 !== jF ? jF : WF.current).animate(0 === iF ? Wj : vj, {
          duration: 0 === iF ? 380 : 160,
          easing: "ease-out"
        }));
        lF.current = iF
      }), [iF]);
      const ZF = oF.reduce(((FF, jF) => FF + jF.gold), 0);
      return (0, KF.useLayoutEffect)((() => {
        jj.b.setInFlight(pj, ZF)
      }), [ZF]), (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, XF.jsxs)("div", {
            ref: WF,
            className: "GreenvilleGoldPurseBody",
            children: [(0, XF.jsx)("span", {
              ref: tF,
              className: "GreenvilleGoldPurseIcon",
              children: (0, XF.jsx)(hF.c, {
                itemName: Hj,
                amount: 0
              })
            }), (0, XF.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, NF.h)(Math.max(0, jF - ZF))
            })]
          })
        }), (0, MF.createPortal)(oF.map((FF => (0, XF.jsx)(Cj, {
          coin: FF,
          target: tF,
          onLanded: gF
        }, FF.id))), document.body)]
      })
    }

    function Cj(FF) {
      let {
        coin: jF,
        target: pF,
        onLanded: HF
      } = FF;
      const oF = (0, KF.useRef)(null),
        [vF] = (0, KF.useState)((() => jj.b.getLanding(pj))),
        [WF, tF] = (0, KF.useState)(null !== vF);
      return (0, KF.useEffect)((() => {
        const FF = (null !== vF && void 0 !== vF ? vF : pF.current).getBoundingClientRect(),
          {
            burst: WF
          } = jF,
          KF = window.innerWidth / 2,
          zF = window.innerHeight / 2,
          CF = FF.left + FF.width / 2,
          qF = FF.top + FF.height / 2,
          gF = oF.current.animate([{
            transform: `translate(${KF}px, ${zF}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${KF+.7*WF.x}px, ${zF+.7*WF.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${KF+WF.x}px, ${zF+WF.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${KF+WF.x}px, ${zF+WF.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${CF}px, ${qF}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: jF.delayMs,
            fill: "both"
          });
        let iF = gF;
        iF.onfinish = () => {
          HF(jF, vF)
        };
        const lF = jj.b.subscribe((() => {
          var FF;
          if (null === vF || iF !== gF || jj.b.hasLanding(pj, vF)) return;
          const WF = pF.current.getBoundingClientRect();
          gF.commitStyles(), iF = oF.current.animate([{
            transform: `translate(${WF.left+WF.width/2}px, ${WF.top+WF.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + jF.delayMs - Number(null !== (FF = gF.currentTime) && void 0 !== FF ? FF : 0)),
            easing: "ease-in",
            fill: "both"
          }), iF.onfinish = () => {
            HF(jF, null)
          }, gF.onfinish = null, gF.cancel(), tF(!1)
        }));
        return () => {
          lF(), iF.onfinish = null, iF.cancel()
        }
      }), [jF, pF, vF, HF]), (0, XF.jsx)("div", {
        ref: oF,
        className: RF()("GreenvilleGoldCoin", {
          IntoMenu: WF
        }),
        children: (0, XF.jsx)(hF.c, {
          itemName: Hj,
          amount: 0
        })
      })
    }
    class qj {
      constructor(FF, jF, pF) {
        this.pacer = FF, this.send = jF, this.onAnswersTimedOut = pF, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const FF = this.queued.shift();
                this.unanswered.push(FF), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(FF)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, FF.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      hq() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var FF;
        return null !== (FF = this.queued.at(-1)) && void 0 !== FF ? FF : this.unanswered.at(-1)
      }
      push(FF) {
        this.queued.push(FF), this.flush()
      }
      dropWaiting() {
        const FF = this.queued.length > 0;
        return this.queued = [], FF
      }
      takeAnswer() {
        var FF;
        const jF = null !== (FF = this.unanswered.shift()) && void 0 !== FF ? FF : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), jF
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class gj {
      constructor(FF, jF, pF, HF) {
        this.confirmed = FF, this.picks = void 0, this.picks = new qj(jF, pF, HF)
      }
      confirm(FF) {
        this.confirmed = FF
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var FF;
        return null !== (FF = this.getLastPending()) && void 0 !== FF ? FF : this.confirmed
      }
      hq() {
        return this.picks.hq()
      }
      pushLatest(FF) {
        var jF;
        const pF = null !== (jF = this.picks.getLastSent()) && void 0 !== jF ? jF : this.confirmed;
        this.picks.dropWaiting() && FF === pF || this.picks.push(FF)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class ij {
      constructor(FF, jF, pF) {
        this.closed = FF, this.Hq = jF, this.menu = pF, this.view = void 0, this.dismiss = () => {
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
        this.view = FF, this.Hq(FF)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const lj = "greenvilleDepotView",
      sj = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class Zj extends ij {
      constructor(FF, jF, pF, HF) {
        super(sj, FF, jF), this.picks = void 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.Di = FF => {
          const jF = this.getView();
          FF !== jF.picked && (this.picks.pushLatest(FF), this.set({
            ...jF,
            picked: FF,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            picked: this.picks.getLatest()
          })
        }, this.picks = new gj(0, HF, pF, this.onAnswersTimedOut)
      }
      Qq(FF) {
        if ("openDepot" === FF[0]) {
          const jF = FF[4];
          jF && this.picks.takeAnswer();
          const pF = this.getView();
          if (jF && !pF.open) return;
          this.picks.confirm(FF[2]);
          const HF = this.picks.getLatest(),
            oF = !pF.open;
          this.show({
            open: !0,
            explosives: FF[1],
            picked: HF,
            selected: oF ? HF : pF.selected,
            level: FF[3],
            line: oF ? "demolitionDepotIntro" : pF.line
          })
        } else "closeDepot" !== FF[0] && "hide" !== FF[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var yj = pF(1550),
      Jj = pF(1665),
      Rj = pF(36058),
      Dj = pF(4842),
      hj = pF(2200),
      bj = pF(5687);

    function Oj(FF) {
      var jF;
      let {
        item: pF,
        className: HF
      } = FF;
      return (0, XF.jsx)(hj.d, {
        className: HF,
        text: null !== (jF = (0, Rj.displayNameOf)((0, Dj.e)(pF))) && void 0 !== jF ? jF : pF
      })
    }

    function Yj(FF) {
      let {
        item: jF
      } = FF;
      return (0, XF.jsx)(hF.c, {
        itemName: jF,
        amount: 0
      })
    }

    function Xj(FF) {
      let {
        open: jF,
        onDismiss: pF,
        title: HF,
        className: oF,
        headerExtra: vF,
        tabs: WF,
        status: tF,
        children: KF
      } = FF;
      const zF = `${oF}Title`;
      return (0, XF.jsx)(bj.b, {
        show: jF,
        close: pF,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, XF.jsxs)("section", {
          className: RF()("GreenvilleBoard", oF),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": zF,
          children: [(0, XF.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, XF.jsx)("h2", {
              id: zF,
              className: "VisuallyHidden",
              children: HF
            }), vF, (0, XF.jsx)(Jj.h, {
              onClick: pF
            })]
          }), WF, (0, XF.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: KF
          }), tF && (0, XF.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: tF.speaker
            }), tF.line]
          })]
        })
      })
    }

    function Qj(FF) {
      let {
        tabs: jF,
        selected: pF,
        onSelect: HF
      } = FF;
      return (0, XF.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: jF.map((FF => {
          const jF = FF.id === pF;
          return (0, XF.jsxs)("button", {
            type: "button",
            className: RF()("GreenvilleBoardTab", {
              Selected: jF
            }),
            "aria-pressed": jF,
            "data-pad-tab": !0,
            "data-pad-selected": jF ? "true" : void 0,
            onClick: () => {
              HF(FF.id)
            },
            children: [FF.label, FF.badge]
          }, FF.id)
        }))
      })
    }

    function mj(FF) {
      let {
        className: jF,
        roomy: pF = !1,
        children: HF
      } = FF;
      return (0, XF.jsx)("div", {
        className: RF()("GreenvilleBoardTiles", jF, {
          Roomy: pF
        }),
        style: pF ? {
          "--tile-columns": (oF = KF.Children.count(HF), oF <= 3 ? oF : Math.min(4, Math.ceil(oF / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: HF
      });
      var oF
    }

    function Ij(FF) {
      let {
        icon: jF,
        name: pF,
        selected: HF,
        locked: oF = !1,
        className: vF,
        onSelect: WF,
        children: tF
      } = FF;
      return (0, XF.jsxs)("button", {
        type: "button",
        className: RF()("GreenvilleBoardTile", vF, {
          Selected: HF,
          Locked: oF
        }),
        "aria-pressed": HF,
        "data-pad-default-focus": HF || void 0,
        onClick: WF,
        children: [(0, XF.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: jF
        }), (0, XF.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: pF
        }), tF]
      })
    }

    function Mj(FF) {
      let {
        icon: jF,
        name: pF,
        badges: HF,
        children: oF
      } = FF;
      return (0, XF.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, XF.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, XF.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: jF
            })
          }), (0, XF.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, XF.jsx)("h3", {
              children: pF
            }), HF && (0, XF.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: HF
            })]
          })]
        }), oF]
      })
    }

    function Tj(FF) {
      let {
        level: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, XF.jsx)(yj.e, {
          name: "lock"
        }), pF("greenvilleGame:boardLevelBadge", {
          level: jF
        })]
      })
    }

    function Lj() {
      const {
        t: FF
      } = (0, xF.C)();
      return (0, XF.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: FF("greenvilleGame:demolitionDepotPicked")
      })
    }

    function xj(FF) {
      let {
        line: jF,
        picked: pF,
        level: HF
      } = FF;
      const oF = jF[3];
      return (0, XF.jsxs)(XF.Fragment, {
        children: [pF && (0, XF.jsx)(Lj, {}), oF > HF && (0, XF.jsx)(Tj, {
          level: oF
        })]
      })
    }

    function fj(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = jF.selected, vF = jF.explosives[oF], [WF, tF, KF, zF, CF] = vF, qF = oF === jF.picked, gF = zF > jF.level;
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Yj, {
          item: WF
        }),
        name: HF(`greenvilleGame:${tF}`),
        badges: gF && (0, XF.jsx)(Tj, {
          level: zF
        }),
        children: [(0, XF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: HF(`greenvilleGame:${KF}`)
        }), (0, XF.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: HF("greenvilleGame:demolitionDepotMaxLive", {
            count: CF
          })
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [qF && (0, XF.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: HF("greenvilleGame:demolitionDepotPicked")
          }), !qF && (0, XF.jsx)(Jj.f, {
            disabled: gF,
            onClick: () => {
              pF.Di(oF)
            },
            children: HF("greenvilleGame:demolitionDepotLoad")
          }), gF && (0, XF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: HF("greenvilleGame:demolitionDepotLocked", {
              level: zF
            })
          })]
        })]
      })
    }

    function aj(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, OF.j)(lj, jF.getView()),
        {
          t: HF
        } = (0, xF.C)();
      return 0 === pF.explosives.length ? null : (0, XF.jsxs)(Xj, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, XF.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: HF("greenvilleGame:demolitionDepotLevel", {
            level: pF.level
          })
        }),
        status: {
          speaker: HF("greenvilleGame:demolitionGrubnikName"),
          line: HF(`greenvilleGame:${pF.line}`)
        },
        children: [(0, XF.jsx)(mj, {
          roomy: !0,
          children: pF.explosives.map(((FF, oF) => {
            const [vF, WF, tF, KF, zF] = FF;
            return (0, XF.jsxs)(Ij, {
              icon: (0, XF.jsx)(Yj, {
                item: vF
              }),
              name: HF(`greenvilleGame:${WF}`),
              selected: oF === pF.selected,
              locked: KF > pF.level,
              className: RF()("GreenvilleDepotCrate", {
                Picked: oF === pF.picked
              }),
              onSelect: () => {
                jF.select(oF)
              },
              children: [(0, XF.jsx)(xj, {
                line: FF,
                picked: oF === pF.picked,
                level: pF.level
              }), (0, XF.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: HF("greenvilleGame:demolitionDepotMaxLive", {
                  count: zF
                })
              }), (0, XF.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: HF(`greenvilleGame:${tF}`)
              })]
            }, vF)
          }))
        }), (0, XF.jsx)(fj, {
          view: pF,
          controller: jF
        })]
      })
    }
    const Vj = "greenvilleGarageView",
      Ej = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class dj extends ij {
      constructor(FF, jF, pF, HF) {
        super(Ej, FF, jF), this.picks = void 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.Di = FF => {
          FF !== this.picks.getLastPending() && (this.picks.pushLatest(FF), this.set({
            ...this.getView(),
            out: FF,
            awaiting: !this.picks.hq(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const FF = this.getView();
          FF.open && this.set({
            ...FF,
            out: this.picks.getLatest(),
            awaiting: !this.picks.hq()
          })
        }, this.picks = new gj(null, HF, pF, this.onAnswersTimedOut)
      }
      Qq(FF) {
        if ("open" === FF[0]) {
          var jF;
          const pF = FF[3];
          pF && this.picks.takeAnswer();
          const HF = this.getView();
          if (pF && !HF.open) return;
          this.picks.confirm(FF[2]);
          const oF = FF[1],
            vF = this.picks.getLatest(),
            WF = !HF.open;
          this.show({
            open: !0,
            cars: oF,
            out: vF,
            awaiting: !this.picks.hq(),
            selected: WF ? null !== (jF = null !== vF && void 0 !== vF ? vF : oF[0]) && void 0 !== jF ? jF : null : HF.selected,
            line: WF ? "dealershipGarageIntro" : HF.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function nj() {
      const {
        t: FF
      } = (0, xF.C)();
      return (0, XF.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: FF("greenvilleGame:dealershipGarageOut")
      })
    }

    function Bj(FF) {
      let {
        car: jF,
        out: pF,
        awaiting: HF,
        controller: oF
      } = FF;
      const {
        t: vF
      } = (0, xF.C)();
      return (0, XF.jsx)(Mj, {
        icon: (0, XF.jsx)(Yj, {
          item: jF
        }),
        name: (0, XF.jsx)(Oj, {
          item: jF
        }),
        children: (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [pF && (0, XF.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: vF("greenvilleGame:dealershipGarageOut")
          }), (0, XF.jsx)(Jj.f, {
            disabled: pF && HF,
            onClick: () => {
              oF.Di(jF)
            },
            children: vF(pF ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function Aj(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, OF.j)(Vj, jF.getView()),
        {
          t: HF
        } = (0, xF.C)(),
        oF = 0 === pF.cars.length;
      return (0, XF.jsxs)(Xj, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: HF("greenvilleGame:dealershipDelName"),
          line: HF(oF ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${pF.line}`)
        },
        children: [!oF && (0, XF.jsx)(mj, {
          roomy: !0,
          children: pF.cars.map((FF => {
            const HF = FF === pF.out;
            return (0, XF.jsx)(Ij, {
              icon: (0, XF.jsx)(Yj, {
                item: FF
              }),
              name: (0, XF.jsx)(Oj, {
                item: FF
              }),
              selected: FF === pF.selected,
              className: RF()("GreenvilleGarageBay", {
                Out: HF
              }),
              onSelect: () => {
                jF.select(FF)
              },
              children: HF && (0, XF.jsx)(nj, {})
            }, FF)
          }))
        }), null !== pF.selected && (0, XF.jsx)(Bj, {
          car: pF.selected,
          out: pF.selected === pF.out,
          awaiting: pF.awaiting,
          controller: jF
        })]
      })
    }
    const Uj = {
        kind: "intro"
      },
      ej = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: Uj
      };

    function Gj(FF) {
      let [jF, pF, HF, oF, vF, WF] = FF;
      return {
        slot: jF,
        titleKey: pF,
        items: HF,
        exp: oF,
        gold: vF,
        tC: WF,
        ready: HF.every((FF => {
          let [, jF, pF] = FF;
          return pF >= jF
        }))
      }
    }

    function Sj(FF, jF) {
      return "sell" === jF.action ? function(FF, jF) {
        const pF = FF.sellLines.map((FF => {
          const [pF, , HF] = FF;
          return null !== jF && jF !== pF ? FF : [pF, 0, HF]
        }));
        return {
          ...FF,
          sellLines: pF
        }
      }(FF, jF.item) : "accept" === jF.action ? function(FF, jF) {
        var pF;
        const HF = FF.orders[jF];
        return {
          ...FF,
          tracked: null !== (pF = FF.tracked) && void 0 !== pF ? pF : jF,
          orders: FF.orders.map((FF => FF === HF ? {
            ...FF,
            tC: !0
          } : FF)),
          sellLines: FF.sellLines.map((FF => {
            const [jF, pF, oF] = FF, vF = HF.items.find((FF => {
              let [pF] = FF;
              return pF === jF
            }));
            return void 0 === vF ? FF : [jF, Math.max(0, pF - vF[1]), oF]
          }))
        }
      }(FF, jF.slot) : "track" === jF.action ? {
        ...FF,
        tracked: jF.slot
      } : {
        ...FF,
        delivering: [...FF.delivering, jF.slot]
      }
    }
    const wj = "greenvilleLumberMillView",
      cj = "greenvilleLumberTrackerView";
    class uj extends ij {
      constructor(FF, jF, pF, HF, vF) {
        super(ej, FF, pF), this.publishTracker = jF, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = Uj, this.selectTab = FF => {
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
          this.findOrder(FF).tC || this.queue({
            action: "accept",
            slot: FF
          })
        }, this.track = FF => {
          this.getView().tracked !== FF && this.findOrder(FF).tC && this.queue({
            action: "track",
            slot: FF
          })
        }, this.deliver = FF => {
          const jF = this.findOrder(FF);
          jF.tC && jF.ready && !this.getView().delivering.includes(FF) && this.queue({
            action: "deliver",
            slot: FF
          })
        }, this.sell = FF => {
          this.getView().sellLines.some((jF => {
            let [pF, HF] = jF;
            return HF > 0 && (null === FF || FF === pF)
          })) && this.queue({
            action: "sell",
            item: FF
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new qj(vF, (FF => {
          HF(function(FF) {
            return "sell" === FF.action ? null === FF.item ? `${oF}sell` : `${oF}sell ${FF.item}` : `${oF}${FF.action} ${FF.slot}`
          }(FF))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Qq(FF) {
        if ("open" === FF[0]) {
          const pF = FF[5],
            HF = pF ? this.commands.takeAnswer() : null,
            oF = !this.getView().open;
          if (pF && oF) return;
          if (oF) this.onReopened(FF);
          else if (null !== HF) {
            var jF;
            this.line = null !== (jF = function(FF, jF, pF) {
              if ("deliver" === FF.action) {
                const [, HF] = jF[1][FF.slot];
                return pF[1][FF.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: HF
                }
              }
              if ("sell" !== FF.action) return null;
              let HF = 0;
              return jF[3].forEach(((jF, oF) => {
                let [vF, WF] = jF;
                null !== FF.item && FF.item !== vF || (HF += Math.max(0, WF - pF[3][oF][1]))
              })), HF > 0 ? {
                kind: "bought",
                count: HF
              } : null
            }(HF, this.board, FF)) && void 0 !== jF ? jF : this.line
          }
          this.board = FF, this.show(this.getBoardView())
        } else "close" === FF[0] ? this.close() : (this.tracker = null === FF[1] ? null : Gj(FF[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(FF) {
        return this.getView().orders.find((jF => jF.slot === FF))
      }
      onReopened(FF) {
        let [, jF, , pF] = FF;
        const HF = jF.map(Gj).find((FF => FF.tC && FF.ready)),
          oF = pF.findIndex((FF => {
            let [, jF] = FF;
            return jF > 0
          }));
        void 0 === HF && -1 !== oF || (this.tab = "orders"), void 0 !== HF && (this.selectedSlot = HF.slot), -1 === oF || this.selectedWood < pF.length && pF[this.selectedWood][1] > 0 || (this.selectedWood = oF), this.line = Uj
      }
      getBoardView() {
        const [, FF, jF, pF, HF] = this.board;
        let oF = {
          open: !0,
          orders: FF.map(Gj),
          tracked: jF,
          sellLines: pF,
          level: HF,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const vF of this.commands.getPending()) oF = Sj(oF, vF);
        return oF
      }
      queue(FF) {
        this.commands.push(FF), this.set(this.getBoardView())
      }
    }
    var rj = pF(1587),
      kj = pF(2259);

    function Pj(FF) {
      let {
        amount: jF,
        item: pF = Hj,
        dz: HF,
        inTile: oF = !1,
        iconRef: vF
      } = FF;
      return (0, XF.jsx)(rj.f, {
        delayShow: 200,
        hoverOnly: oF,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, XF.jsx)(Nj, {
          item: pF,
          amount: jF,
          dz: HF
        }),
        children: (0, XF.jsxs)("span", {
          className: RF()("GreenvilleBoardChip", {
            Short: void 0 !== HF && HF < jF
          }),
          children: [(0, XF.jsx)("span", {
            ref: vF,
            className: "GreenvilleBoardChipIcon",
            children: (0, XF.jsx)(Yj, {
              item: pF
            })
          }), jF.toLocaleString()]
        })
      })
    }

    function Nj(FF) {
      let {
        item: jF,
        amount: pF,
        dz: HF
      } = FF;
      const {
        t: oF
      } = (0, xF.C)(), vF = (0, kj.g)("itemInfo", (FF => FF[jF]));
      return (0, XF.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, XF.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, XF.jsx)(Yj, {
              item: jF
            })
          }), (0, XF.jsx)(Oj, {
            item: jF,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === vF || void 0 === vF ? void 0 : vF.description) && (0, XF.jsx)(hj.d, {
          text: vF.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== HF && (0, XF.jsxs)("div", {
          className: RF()("GreenvilleChipTooltipHeld", {
            Short: HF < pF
          }),
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: oF("greenvilleGame:boardYouHave")
          }), (0, XF.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: HF.toLocaleString()
            }), ` / ${pF.toLocaleString()}`]
          }), (0, XF.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, XF.jsx)("span", {
              style: {
                width: (pF > 0 ? 100 * Math.min(1, HF / pF) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function Fp(FF) {
      let {
        children: jF
      } = FF;
      const pF = (0, KF.useRef)(null);
      (0, jj.c)(pj, pF);
      const HF = (0, jj.f)(pj, oj());
      return (0, XF.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [jF, (0, XF.jsx)(Pj, {
          amount: HF,
          iconRef: pF
        })]
      })
    }

    function jp(FF, jF, pF) {
      const HF = (0, KF.useRef)({
          slot: FF,
          tC: jF
        }),
        oF = (0, KF.useRef)(-1 / 0);
      return (0, KF.useLayoutEffect)((() => {
        HF.current.slot === FF && HF.current.tC && !jF && (oF.current = performance.now()), HF.current = {
          slot: FF,
          tC: jF
        }
      }), [FF, jF]), () => {
        performance.now() - oF.current >= 500 && pF(FF)
      }
    }
    const pp = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function Hp(FF, jF) {
      return FF.tC ? FF.ready ? "Ready" : FF.slot === jF ? "Tracking" : "Accepted" : "New"
    }

    function op(FF) {
      let {
        state: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsx)("span", {
        className: RF()("GreenvilleBoardBadge GreenvilleLumberState", jF, {
          Muted: "Accepted" === jF
        }),
        children: pF(`greenvilleGame:${pp[jF]}`)
      })
    }

    function vp(FF) {
      let {
        order: jF
      } = FF;
      return (0, XF.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: jF.items.map((FF => {
          let [jF, pF, HF] = FF;
          const oF = HF >= pF;
          return (0, XF.jsxs)("span", {
            className: RF()("GreenvilleLumberNeed", {
              Met: oF
            }),
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, XF.jsx)(Yj, {
                item: jF
              })
            }), (0, XF.jsx)(Oj, {
              item: jF,
              className: "GreenvilleLumberNeedName"
            }), (0, XF.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(HF, pF).toLocaleString(), "/", pF.toLocaleString()]
            }), (0, XF.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: oF && "\u2713"
            })]
          }, jF)
        }))
      })
    }

    function Wp(FF) {
      let {
        order: jF,
        inTile: pF = !1
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, XF.jsx)(Pj, {
          amount: jF.gold,
          inTile: pF
        }), (0, XF.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: HF("greenvilleGame:boardExpGain", {
            exp: jF.exp
          })
        })]
      })
    }

    function tp(FF) {
      let {
        view: jF,
        order: pF,
        controller: HF
      } = FF;
      const {
        t: oF
      } = (0, xF.C)(), {
        slot: vF,
        items: WF,
        tC: tF,
        ready: KF
      } = pF, zF = jp(vF, tF, HF.accept), CF = WF.reduce(((FF, jF) => {
        let [, pF, HF] = jF;
        return FF + Math.max(0, pF - HF)
      }), 0);
      return (0, XF.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!tF && (0, XF.jsx)(Jj.f, {
          onClick: zF,
          children: oF("greenvilleGame:lumberBoardAccept")
        }), tF && (0, XF.jsx)(Jj.l, {
          disabled: !KF,
          loading: jF.delivering.includes(vF),
          onClick: () => {
            HF.deliver(vF)
          },
          children: oF("greenvilleGame:lumberBoardDeliver")
        }), tF && !KF && (0, XF.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: oF("greenvilleGame:lumberBoardDeliverMissing", {
            count: CF
          })
        }), tF && vF !== jF.tracked && (0, XF.jsx)(Jj.O, {
          onClick: () => {
            HF.track(vF)
          },
          children: oF("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function Kp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = jF.orders[jF.selectedSlot], vF = Hp(oF, jF.tracked), WF = oF.tC && oF.slot === jF.tracked;
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Yj, {
          item: oF.items[0][0]
        }),
        name: HF(`greenvilleGame:${oF.titleKey}`),
        badges: (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)(op, {
            state: vF
          }), WF && "Ready" === vF && (0, XF.jsx)(op, {
            state: "Tracking"
          })]
        }),
        children: [(0, XF.jsx)(vp, {
          order: oF
        }), (0, XF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:lumberBoardReward")
            }), (0, XF.jsx)("dd", {
              children: (0, XF.jsx)(Wp, {
                order: oF
              })
            })]
          })
        }), (0, XF.jsx)(tp, {
          view: jF,
          order: oF,
          controller: pF
        })]
      })
    }

    function zp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(mj, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: jF.orders.map((FF => {
            const oF = Hp(FF, jF.tracked);
            return (0, XF.jsxs)(Ij, {
              icon: (0, XF.jsx)(Yj, {
                item: FF.items[0][0]
              }),
              name: HF(`greenvilleGame:${FF.titleKey}`),
              selected: FF.slot === jF.selectedSlot,
              className: RF()("GreenvilleLumberTicket", oF),
              onSelect: () => {
                pF.selectOrder(FF.slot)
              },
              children: [(0, XF.jsx)(op, {
                state: oF
              }), (0, XF.jsx)(vp, {
                order: FF
              }), (0, XF.jsx)(Wp, {
                order: FF,
                inTile: !0
              })]
            }, FF.slot)
          }))
        }), (0, XF.jsx)(Kp, {
          view: jF,
          controller: pF
        })]
      })
    }

    function Cp(FF) {
      let {
        item: jF
      } = FF;
      return (0, XF.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, XF.jsx)(Yj, {
          item: jF
        })
      })
    }

    function qp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), [oF, vF, WF] = jF.sellLines[jF.selectedWood], tF = function(FF, jF) {
        let pF = 0,
          HF = 0;
        for (const oF of FF.orders)
          if (oF.tC)
            for (const [FF, vF, WF] of oF.items) FF === jF && (pF += vF, HF = WF);
        return Math.min(pF, HF)
      }(jF, oF), KF = jF.sellLines.some((FF => {
        let [, jF] = FF;
        return jF > 0
      }));
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Cp, {
          item: oF
        }),
        name: (0, XF.jsx)(Oj, {
          item: oF
        }),
        badges: vF > 0 && (0, XF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: HF("greenvilleGame:lumberBoardSellHeld", {
            count: vF
          })
        }),
        children: [(0, XF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:boardYouHave")
            }), (0, XF.jsx)("dd", {
              children: (tF + vF).toLocaleString()
            })]
          }), (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:lumberBoardSellKept")
            }), (0, XF.jsx)("dd", {
              children: tF.toLocaleString()
            })]
          }), (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:lumberBoardSellSpare")
            }), (0, XF.jsx)("dd", {
              className: RF()("GreenvilleLumberSpare", {
                None: 0 === vF
              }),
              children: vF.toLocaleString()
            })]
          }), (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:lumberBoardSellEach")
            }), (0, XF.jsx)("dd", {
              children: (0, XF.jsx)(Pj, {
                amount: WF
              })
            })]
          })]
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, XF.jsxs)(Jj.l, {
            disabled: 0 === vF,
            onClick: () => {
              pF.sell(oF)
            },
            children: [vF > 0 && HF("greenvilleGame:lumberBoardSell", {
              count: vF
            }), 0 === vF && HF(tF > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, XF.jsx)(Jj.f, {
            disabled: !KF,
            onClick: () => {
              pF.sell(null)
            },
            children: HF("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function gp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(mj, {
          className: "GreenvilleLumberWoodPile",
          children: jF.sellLines.map(((FF, oF) => {
            let [vF, WF, tF] = FF;
            return (0, XF.jsxs)(Ij, {
              icon: (0, XF.jsx)(Cp, {
                item: vF
              }),
              name: (0, XF.jsx)(Oj, {
                item: vF
              }),
              selected: oF === jF.selectedWood,
              className: RF()("GreenvilleLumberWood", {
                Spare: WF > 0
              }),
              onSelect: () => {
                pF.selectWood(oF)
              },
              children: [WF > 0 && (0, XF.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: HF("greenvilleGame:lumberBoardSellHeld", {
                  count: WF
                })
              }), (0, XF.jsx)(Pj, {
                amount: tF,
                inTile: !0
              })]
            }, vF)
          }))
        }), (0, XF.jsx)(qp, {
          view: jF,
          controller: pF
        })]
      })
    }

    function ip(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, OF.j)(wj, jF.getView()),
        {
          t: HF
        } = (0, xF.C)(),
        oF = function(FF) {
          const {
            t: jF
          } = (0, xF.C)();
          return "delivered" === FF.kind ? jF("greenvilleGame:lumberTimbertoothThanks", {
            order: jF(`greenvilleGame:${FF.titleKey}`)
          }) : "bought" === FF.kind ? jF("greenvilleGame:lumberTimbertoothBought", {
            count: FF.count
          }) : jF("greenvilleGame:lumberBoardIntro")
        }(pF.line);
      if (0 === pF.orders.length) return null;
      const vF = pF.orders.filter((FF => FF.tC && FF.ready)).length,
        WF = pF.sellLines.reduce(((FF, jF) => {
          let [, pF] = jF;
          return FF + pF
        }), 0);
      return (0, XF.jsxs)(Xj, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, XF.jsx)(Fp, {
          children: (0, XF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: HF("greenvilleGame:lumberBoardLevel", {
              level: pF.level
            })
          })
        }),
        tabs: (0, XF.jsx)(Qj, {
          tabs: [{
            id: "orders",
            label: HF("greenvilleGame:lumberBoardOrders"),
            badge: vF > 0 && (0, XF.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: HF("greenvilleGame:lumberBoardReadyCount", {
                count: vF
              })
            })
          }, {
            id: "sell",
            label: HF("greenvilleGame:lumberBoardSellHeading"),
            badge: WF > 0 && (0, XF.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: HF("greenvilleGame:lumberBoardSellHeld", {
                count: WF
              })
            })
          }],
          selected: pF.tab,
          onSelect: jF.selectTab
        }),
        status: {
          speaker: HF("greenvilleGame:lumberTimbertoothName"),
          line: oF
        },
        children: ["orders" === pF.tab && (0, XF.jsx)(zp, {
          view: pF,
          controller: jF
        }), "sell" === pF.tab && (0, XF.jsx)(gp, {
          view: pF,
          controller: jF
        })]
      })
    }

    function lp(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(cj, null);
      const {
        t: pF
      } = (0, xF.C)(), HF = jF.getTracker();
      return null === HF ? null : (0, XF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, XF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: pF(`greenvilleGame:${HF.titleKey}`)
        }), (0, XF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: HF.items.map((FF => {
            let [jF, pF, HF] = FF;
            return (0, XF.jsxs)("li", {
              className: RF()("GreenvilleTrackerRow", {
                Done: HF >= pF
              }),
              children: [(0, XF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, XF.jsx)(hF.c, {
                  itemName: jF,
                  amount: 0
                })
              }), (0, XF.jsx)(Oj, {
                item: jF,
                className: "GreenvilleTrackerLabel"
              }), (0, XF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(HF, pF), "/", pF]
              })]
            }, jF)
          }))
        }), HF.ready && (0, XF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: pF("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const sp = "greenvilleOreBuyerView",
      Zp = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class yp extends ij {
      constructor(FF, jF, pF, HF) {
        super(Zp, FF, jF), this.sales = void 0, this.serverLines = [], this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.sell = FF => {
          this.getView().lines.some((jF => {
            let [pF, , , HF] = jF;
            return HF > 0 && (null === FF || FF === pF)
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
        }, this.sales = new qj(HF, pF, this.onAnswersTimedOut)
      }
      Qq(FF) {
        if ("close" !== FF[0]) {
          const [, jF, pF] = FF, HF = "open" === FF[0] && FF[3];
          HF && this.sales.takeAnswer();
          const oF = this.getView();
          if ((HF || "refresh" === FF[0]) && !oF.open) return;
          this.serverLines = jF;
          const vF = jF.findIndex((FF => FF[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: oF.open ? oF.selected : Math.max(0, vF),
            level: pF
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const FF = this.sales.getPending();
        return this.serverLines.map((jF => {
          const [pF, HF, oF, , vF] = jF;
          return FF.some((FF => null === FF || FF === pF)) ? [pF, HF, oF, 0, vF] : jF
        }))
      }
    }

    function Jp(FF) {
      let {
        line: jF,
        level: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), [, , oF, vF, WF] = jF;
      return (0, XF.jsxs)(XF.Fragment, {
        children: [vF > 0 && (0, XF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: HF("greenvilleGame:oreBuyerHeld", {
            count: vF
          })
        }), oF > pF && (0, XF.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, XF.jsx)(yj.e, {
            name: "lock"
          }), HF("greenvilleGame:boardLevelBadge", {
            level: oF
          })]
        }), oF <= pF && WF && (0, XF.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: HF("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function Rp(FF) {
      let {
        line: jF
      } = FF;
      return (0, XF.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, XF.jsx)(Yj, {
          item: jF[0]
        })
      })
    }

    function Dp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = jF.lines[jF.selected], [vF, WF, tF, KF, zF] = oF, CF = tF > jF.level, qF = jF.lines.some((FF => FF[3] > 0));
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Rp, {
          line: oF
        }),
        name: (0, XF.jsx)(Oj, {
          item: vF
        }),
        badges: (0, XF.jsx)(Jp, {
          line: oF,
          level: jF.level
        }),
        children: [(0, XF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:boardYouHave")
            }), (0, XF.jsx)("dd", {
              className: RF()("GreenvilleOreHeld", {
                None: 0 === KF
              }),
              children: KF.toLocaleString()
            })]
          }), (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:oreBuyerPriceEach")
            }), (0, XF.jsx)("dd", {
              children: (0, XF.jsx)(Pj, {
                amount: WF
              })
            })]
          })]
        }), zF && (0, XF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: HF("greenvilleGame:oreBuyerLegendary")
        }), CF && (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: HF("greenvilleGame:oreBuyerLocked", {
              level: tF
            })
          }), (0, XF.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: HF("greenvilleGame:oreBuyerTip")
          })]
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, XF.jsxs)(Jj.l, {
            disabled: 0 === KF,
            onClick: () => {
              pF.sell(vF)
            },
            children: [KF > 0 && HF("greenvilleGame:oreBuyerSell", {
              count: KF
            }), 0 === KF && HF("greenvilleGame:oreBuyerSellNone")]
          }), (0, XF.jsx)(Jj.f, {
            disabled: !qF,
            onClick: () => {
              pF.sell(null)
            },
            children: HF("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function hp(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, OF.j)(sp, jF.getView()),
        {
          t: HF
        } = (0, xF.C)();
      return 0 === pF.lines.length ? null : (0, XF.jsxs)(Xj, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, XF.jsx)(Fp, {
          children: (0, XF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: HF("greenvilleGame:oreBuyerLevel", {
              level: pF.level
            })
          })
        }),
        status: {
          speaker: HF("greenvilleGame:oreBuyerName"),
          line: HF("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, XF.jsx)(mj, {
          roomy: !0,
          children: pF.lines.map(((FF, HF) => {
            const [oF, vF, WF, tF, KF] = FF;
            return (0, XF.jsxs)(Ij, {
              icon: (0, XF.jsx)(Rp, {
                line: FF
              }),
              name: (0, XF.jsx)(Oj, {
                item: oF
              }),
              selected: HF === pF.selected,
              locked: WF > pF.level && 0 === tF,
              className: RF()("GreenvilleOreTile", {
                Legendary: KF
              }),
              onSelect: () => {
                jF.select(HF)
              },
              children: [(0, XF.jsx)(Jp, {
                line: FF,
                level: pF.level
              }), (0, XF.jsx)(Pj, {
                amount: vF,
                inTile: !0
              })]
            }, oF)
          }))
        }), (0, XF.jsx)(Dp, {
          view: pF,
          controller: jF
        })]
      })
    }
    const bp = {
      kind: "greet"
    };

    function Op(FF) {
      return FF.every((FF => {
        let [, , jF, pF] = FF;
        return pF >= jF
      }))
    }

    function Yp(FF) {
      let [jF, pF, HF, oF, vF, WF] = FF;
      return {
        slot: jF,
        nameKey: pF,
        needs: HF,
        exp: oF,
        gold: vF,
        tC: WF,
        ready: Op(HF)
      }
    }

    function Xp(FF, jF) {
      let [, , pF, HF] = FF;
      return jF ? pF : pF - HF
    }

    function Qp(FF, jF) {
      let [pF, HF] = FF;
      return pF === jF.item && null !== HF === jF.golden
    }

    function mp(FF, jF) {
      return (jF.golden ? FF.goldenLines : FF.sellLines).find((FF => Qp(FF, jF)))
    }

    function Ip(FF, jF) {
      return "sell" === jF.action ? Lp(function(FF, jF, pF) {
        const HF = FF => {
          if (null !== jF && !Qp(FF, jF)) return FF;
          const [HF, oF, vF, WF, tF] = FF;
          return [HF, oF, vF - Xp(FF, pF), pF ? 0 : WF, tF]
        };
        return {
          ...FF,
          sellLines: FF.sellLines.map(HF),
          goldenLines: Mp(FF.goldenLines.map(HF))
        }
      }(FF, jF.kind, jF.all)) : "accept" === jF.action ? function(FF, jF) {
        var pF;
        const {
          needs: HF
        } = FF.orders[jF], oF = FF => {
          const [jF, pF, oF, vF, WF] = FF, tF = Tp(HF, FF);
          return tF ? [jF, pF, oF, Math.min(oF, vF + tF[2]), WF] : FF
        };
        return {
          ...FF,
          tracked: null !== (pF = FF.tracked) && void 0 !== pF ? pF : jF,
          orders: FF.orders.map((FF => FF.slot === jF ? {
            ...FF,
            tC: !0
          } : FF)),
          sellLines: FF.sellLines.map(oF),
          goldenLines: FF.goldenLines.map(oF)
        }
      }(FF, jF.slot) : "track" === jF.action ? {
        ...FF,
        tracked: jF.slot
      } : Lp(function(FF, jF) {
        const {
          needs: pF
        } = FF.orders[jF], HF = FF => {
          const [jF, HF, oF, vF, WF] = FF, tF = Tp(pF, FF);
          return tF ? [jF, HF, oF - tF[2], vF - tF[2], WF] : FF
        };
        return {
          ...FF,
          sellLines: FF.sellLines.map(HF),
          goldenLines: Mp(FF.goldenLines.map(HF)),
          delivering: [...FF.delivering, jF]
        }
      }(FF, jF.slot))
    }

    function Mp(FF) {
      return FF.filter((FF => {
        let [, , jF] = FF;
        return jF > 0
      }))
    }

    function Tp(FF, jF) {
      let [pF, HF] = jF;
      return FF.find((FF => {
        let [jF, oF] = FF;
        return jF === pF && oF === HF
      }))
    }

    function Lp(FF) {
      const jF = (jF, pF) => {
          const HF = (null === pF ? FF.sellLines : FF.goldenLines).find((FF => {
            let [pF] = FF;
            return pF === jF
          }));
          return HF ? HF[2] : 0
        },
        pF = FF.orders.map((pF => {
          if (FF.delivering.includes(pF.slot)) return pF;
          const HF = pF.needs.map((FF => {
            let [pF, HF, oF] = FF;
            return [pF, HF, oF, jF(pF, HF)]
          }));
          return {
            ...pF,
            needs: HF,
            ready: Op(HF)
          }
        }));
      return {
        ...FF,
        orders: pF
      }
    }

    function xp(FF) {
      let [, , , jF, pF] = FF;
      return [...jF, ...pF].reduce(((FF, jF) => {
        let [, , pF] = jF;
        return FF + pF
      }), 0)
    }
    const fp = "greenvilleFarmBoardView",
      ap = "greenvilleFarmTrackerView",
      Vp = {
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
        line: bp
      };
    class Ep extends ij {
      constructor(FF, jF, pF, HF, oF) {
        super(Vp, FF, pF), this.publishTracker = jF, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = bp, this.selectTab = FF => {
          this.tab = FF, this.set(this.getBoardView())
        }, this.selectOrder = FF => {
          this.selectedOrder = FF, this.set(this.getBoardView())
        }, this.selectProduce = FF => {
          this.selectedProduce = FF, this.set(this.getBoardView())
        }, this.accept = FF => {
          this.getView().orders[FF].tC || this.queue({
            action: "accept",
            slot: FF
          })
        }, this.track = FF => {
          const jF = this.getView();
          jF.tracked !== FF && jF.orders[FF].tC && this.queue({
            action: "track",
            slot: FF
          })
        }, this.deliver = FF => {
          const jF = this.getView(),
            pF = jF.orders[FF];
          pF.tC && pF.ready && !jF.delivering.includes(FF) && this.queue({
            action: "deliver",
            slot: FF
          })
        }, this.sell = (FF, jF) => {
          this.queueSale({
            item: FF,
            golden: jF
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new qj(oF, (FF => {
          HF(function(FF) {
            return "sell" !== FF.action ? `${vF}${FF.action} ${FF.slot}` : FF.all ? `${vF}sellAll` : null === FF.kind ? `${vF}sell` : `${vF}${FF.kind.golden?"sellGolden":"sell"} ${FF.kind.item}`
          }(FF))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      Qq(FF) {
        if ("open" === FF[0]) {
          const pF = FF[7],
            HF = pF ? this.commands.takeAnswer() : null,
            oF = !this.getView().open;
          if (pF && oF) return;
          const vF = this.board;
          if (this.board = FF, oF) this.onReopened();
          else if (null !== HF) {
            var jF;
            this.line = null !== (jF = function(FF, jF, pF) {
              const HF = pF[6] - jF[6];
              if (HF <= 0) return null;
              if ("deliver" === FF.action) return {
                kind: "delivered",
                nameKey: jF[1][FF.slot][1],
                gold: HF
              };
              const oF = xp(jF) - xp(pF);
              return "sell" === FF.action && oF > 0 ? {
                kind: "sold",
                count: oF,
                gold: HF
              } : null
            }(HF, vF, FF)) && void 0 !== jF ? jF : this.line
          }
          this.show(this.settleView())
        } else "close" === FF[0] ? this.close() : (this.tracker = null === FF[1] ? null : Yp(FF[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = bp;
        const FF = this.toView(this.board).orders.find((FF => FF.tC && FF.ready));
        FF && (this.tab = "orders", this.selectedOrder = FF.slot)
      }
      queueSale(FF, jF) {
        const {
          sellLines: pF,
          goldenLines: HF
        } = this.getView();
        [...pF, ...HF].some((pF => Xp(pF, jF) > 0 && (null === FF || Qp(pF, FF)))) && this.queue({
          action: "sell",
          kind: FF,
          all: jF
        })
      }
      toView(FF) {
        let [, jF, pF, HF, oF, vF] = FF;
        return {
          open: !0,
          orders: jF.map(Yp),
          tracked: pF,
          sellLines: HF,
          goldenLines: oF,
          level: vF,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let FF = this.toView(this.board);
        for (const jF of this.commands.getPending()) FF = Ip(FF, jF);
        return {
          ...FF,
          selectedProduce: this.pickProduce(FF)
        }
      }
      settleView() {
        const FF = this.getBoardView();
        return this.commands.hq() && (this.selectedProduce = FF.selectedProduce), FF
      }
      pickProduce(FF) {
        var jF, pF;
        const HF = this.selectedProduce;
        if (HF && mp(FF, HF)) return HF;
        if (HF) return {
          item: HF.item,
          golden: !1
        };
        const [oF, vF] = null !== (jF = null !== (pF = FF.goldenLines[0]) && void 0 !== pF ? pF : FF.sellLines.find((FF => {
          let [, , jF] = FF;
          return jF > 0
        }))) && void 0 !== jF ? jF : FF.sellLines[0];
        return {
          item: oF,
          golden: null !== vF
        }
      }
      queue(FF) {
        this.commands.push(FF), this.set(this.getBoardView())
      }
    }
    var dp = pF(1569);

    function np() {
      const FF = (0, KF.useRef)(null);
      return (0, dp.b)(FF), (0, XF.jsx)("span", {
        ref: FF,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function Bp(FF) {
      let {
        item: jF,
        golden: pF
      } = FF;
      return (0, XF.jsx)("span", {
        className: RF()("GreenvilleFarmProduce", {
          Golden: pF
        }),
        children: (0, XF.jsx)(Yj, {
          item: jF
        })
      })
    }

    function Ap(FF) {
      let {
        item: jF,
        goldenNameKey: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return null !== pF ? (0, XF.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: HF(pF)
      }) : (0, XF.jsx)(Oj, {
        item: jF
      })
    }
    const Up = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function ep(FF, jF) {
      return FF.tC ? FF.ready ? "Ready" : jF ? "Tracking" : "Accepted" : "New"
    }

    function Gp(FF) {
      return FF.needs.some((FF => {
        let [, jF] = FF;
        return null !== jF
      }))
    }

    function Sp(FF) {
      let {
        order: jF
      } = FF;
      const [pF, HF] = jF.needs[0];
      return (0, XF.jsx)(Bp, {
        item: pF,
        golden: null !== HF
      })
    }

    function wp(FF) {
      let {
        state: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsx)("span", {
        className: RF()("GreenvilleBoardBadge GreenvilleFarmState", jF),
        children: pF(Up[jF])
      })
    }

    function cp(FF) {
      let {
        needs: jF
      } = FF;
      return (0, XF.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: jF.map((FF => {
          let [jF, pF, HF, oF] = FF;
          const vF = oF >= HF;
          return (0, XF.jsxs)("span", {
            className: RF()("GreenvilleFarmNeed", {
              Met: vF,
              Golden: null !== pF
            }),
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, XF.jsx)(Bp, {
                item: jF,
                golden: null !== pF
              })
            }), (0, XF.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, XF.jsx)(Ap, {
                item: jF,
                goldenNameKey: pF
              })
            }), (0, XF.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [vF && "\u2713 ", Math.min(oF, HF), "/", HF]
            })]
          }, `${jF}|${pF}`)
        }))
      })
    }

    function rp(FF) {
      let {
        order: jF,
        inTile: pF = !1
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, XF.jsx)(Pj, {
          amount: jF.gold,
          inTile: pF
        }), (0, XF.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: HF("greenvilleGame:boardExpGain", {
            exp: jF.exp
          })
        })]
      })
    }

    function kp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = jF.orders[jF.selectedOrder], {
        slot: vF,
        nameKey: WF,
        needs: tF,
        tC: KF,
        ready: zF
      } = oF, CF = vF === jF.tracked, qF = jp(vF, KF, pF.accept), gF = tF.reduce(((FF, jF) => {
        let [, , pF, HF] = jF;
        return FF + Math.max(0, pF - HF)
      }), 0);
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Sp, {
          order: oF
        }),
        name: HF(WF),
        badges: (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)(wp, {
            state: ep(oF, CF)
          }), Gp(oF) && (0, XF.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: HF("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, XF.jsx)(cp, {
          needs: tF
        }), (0, XF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:farmBoardReward")
            }), (0, XF.jsx)("dd", {
              children: (0, XF.jsx)(rp, {
                order: oF
              })
            })]
          })
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!KF && (0, XF.jsx)(Jj.f, {
            onClick: qF,
            children: HF("greenvilleGame:farmOrderAccept")
          }), KF && CF && (0, XF.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, XF.jsx)(yj.e, {
              name: "crosshairs"
            }), HF("greenvilleGame:farmOrderTracking")]
          }), KF && !CF && (0, XF.jsx)(Jj.O, {
            onClick: () => {
              pF.track(vF)
            },
            children: HF("greenvilleGame:farmOrderTrack")
          }), KF && (0, XF.jsx)(Jj.l, {
            disabled: !zF,
            loading: jF.delivering.includes(vF),
            onClick: () => {
              pF.deliver(vF)
            },
            children: HF("greenvilleGame:farmOrderDeliver")
          }), KF && !zF && (0, XF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: HF("greenvilleGame:farmBoardMissing", {
              count: gF
            })
          })]
        })]
      })
    }

    function Pp(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(mj, {
          roomy: !0,
          children: jF.orders.map((FF => (0, XF.jsxs)(Ij, {
            icon: (0, XF.jsx)(Sp, {
              order: FF
            }),
            name: HF(FF.nameKey),
            selected: FF.slot === jF.selectedOrder,
            className: RF()("GreenvilleFarmBasket", {
              WantsGolden: Gp(FF)
            }),
            onSelect: () => {
              pF.selectOrder(FF.slot)
            },
            children: [(0, XF.jsx)(wp, {
              state: ep(FF, FF.slot === jF.tracked)
            }), (0, XF.jsx)(cp, {
              needs: FF.needs
            }), (0, XF.jsx)(rp, {
              order: FF,
              inTile: !0
            })]
          }, FF.slot)))
        }), (0, XF.jsx)(kp, {
          view: jF,
          controller: pF
        })]
      })
    }

    function Np(FF) {
      let {
        line: jF,
        selected: pF,
        onSelect: HF
      } = FF;
      const [oF, vF, WF, , tF] = jF, KF = null !== vF;
      return (0, XF.jsxs)(Ij, {
        icon: (0, XF.jsx)(Bp, {
          item: oF,
          golden: KF
        }),
        name: (0, XF.jsx)(Ap, {
          item: oF,
          goldenNameKey: vF
        }),
        selected: pF,
        className: RF()("GreenvilleFarmCrate", {
          Golden: KF,
          Empty: 0 === WF
        }),
        onSelect: HF,
        children: [KF && (0, XF.jsx)(np, {}), WF > 0 && (0, XF.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", WF]
        }), (0, XF.jsx)(Pj, {
          amount: tF,
          inTile: !0
        })]
      })
    }

    function FH(FF) {
      let {
        view: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = [...jF.sellLines, ...jF.goldenLines], vF = oF.some((FF => Xp(FF, !1) > 0)), WF = oF.some((FF => Xp(FF, !0) > 0));
      return (0, XF.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, XF.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: HF("greenvilleGame:farmBoardPrices")
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, XF.jsx)(Jj.f, {
            disabled: !vF,
            onClick: pF.sellSpare,
            children: HF("greenvilleGame:farmStallSellSurplus")
          }), (0, XF.jsx)(Jj.H, {
            disabled: !WF,
            onClick: pF.sellAll,
            children: HF("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function jH(FF) {
      let {
        line: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), [oF, vF, WF, tF, KF] = jF, zF = null !== vF, CF = Xp(jF, !1);
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Bp, {
          item: oF,
          golden: zF
        }),
        name: (0, XF.jsx)(Ap, {
          item: oF,
          goldenNameKey: vF
        }),
        badges: zF && (0, XF.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: HF("greenvilleGame:farmBoardGolden")
        }),
        children: [zF && (0, XF.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: HF("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, XF.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:boardYouHave")
            }), (0, XF.jsx)("dd", {
              children: WF
            })]
          }), tF > 0 && (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:farmBoardKept")
            }), (0, XF.jsx)("dd", {
              children: tF
            })]
          }), (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:farmBoardSpare")
            }), (0, XF.jsx)("dd", {
              children: CF
            })]
          }), (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: HF("greenvilleGame:farmBoardPriceEach")
            }), (0, XF.jsx)("dd", {
              children: (0, XF.jsx)(Pj, {
                amount: KF
              })
            })]
          })]
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [CF > 0 && (0, XF.jsx)(Jj.l, {
            onClick: () => {
              pF.sell(oF, zF)
            },
            children: HF("greenvilleGame:farmBoardSell", {
              count: CF
            })
          }), 0 === WF && (0, XF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: HF("greenvilleGame:farmStallNothing")
          }), WF > 0 && 0 === CF && (0, XF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: HF("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function pH(FF) {
      let {
        view: jF,
        produce: pF,
        controller: HF
      } = FF;
      const {
        t: oF
      } = (0, xF.C)(), vF = FF => {
        const [jF, oF] = FF;
        return (0, XF.jsx)(Np, {
          line: FF,
          selected: Qp(FF, pF),
          onSelect: () => {
            HF.selectProduce({
              item: jF,
              golden: null !== oF
            })
          }
        }, `${jF}|${null!==oF}`)
      };
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsxs)(mj, {
          children: [(0, XF.jsx)(FH, {
            view: jF,
            controller: HF
          }), jF.goldenLines.length > 0 && (0, XF.jsxs)(XF.Fragment, {
            children: [(0, XF.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: oF("greenvilleGame:farmBoardGoldenCrops")
            }), jF.goldenLines.map(vF), (0, XF.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), jF.sellLines.map(vF)]
        }), (0, XF.jsx)(jH, {
          line: mp(jF, pF),
          controller: HF
        })]
      })
    }

    function HH(FF) {
      let {
        controller: jF
      } = FF;
      const pF = (0, OF.j)(fp, jF.getView()),
        {
          t: HF
        } = (0, xF.C)(),
        oF = function(FF) {
          const {
            t: jF
          } = (0, xF.C)();
          return "delivered" === FF.kind ? jF("greenvilleGame:tillieDelivered", {
            order: jF(FF.nameKey),
            gold: FF.gold
          }) : "sold" === FF.kind ? jF("greenvilleGame:tillieSold", {
            count: FF.count,
            gold: FF.gold
          }) : jF("greenvilleGame:tillieGreet")
        }(pF.line),
        vF = pF.selectedProduce;
      if (null === vF) return null;
      const WF = function(FF) {
        return FF.orders.filter((FF => FF.tC && FF.ready)).length
      }(pF);
      return (0, XF.jsxs)(Xj, {
        open: pF.open,
        onDismiss: jF.dismiss,
        title: HF("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, XF.jsx)(Fp, {
          children: (0, XF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: HF("greenvilleGame:farmBoardLevel", {
              level: pF.level
            })
          })
        }),
        tabs: (0, XF.jsx)(Qj, {
          tabs: [{
            id: "orders",
            label: HF("greenvilleGame:farmBoardOrdersTab"),
            badge: WF > 0 && (0, XF.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: HF("greenvilleGame:farmBoardReadyCount", {
                count: WF
              })
            })
          }, {
            id: "stall",
            label: HF("greenvilleGame:farmBoardStallTab")
          }],
          selected: pF.tab,
          onSelect: jF.selectTab
        }),
        status: {
          speaker: HF("greenvilleGame:farmTillieName"),
          line: oF
        },
        children: ["orders" === pF.tab && (0, XF.jsx)(Pp, {
          view: pF,
          controller: jF
        }), "stall" === pF.tab && (0, XF.jsx)(pH, {
          view: pF,
          produce: vF,
          controller: jF
        })]
      })
    }
    var oH = pF(40813);

    function vH(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(ap, null);
      const {
        t: pF
      } = (0, xF.C)(), HF = jF.getTracker();
      return null === HF ? null : (0, XF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, XF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: pF(HF.nameKey)
        }), (0, XF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: HF.needs.map((FF => {
            let [jF, HF, oF, vF] = FF;
            return (0, XF.jsxs)("li", {
              className: RF()("GreenvilleTrackerRow", {
                Done: vF >= oF,
                Golden: null !== HF
              }),
              children: [(0, XF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, XF.jsx)(hF.c, {
                  itemName: jF,
                  amount: 0
                })
              }), (0, XF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === HF ? (0, oH.c)(pF, jF) : pF(HF)
              }), (0, XF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(vF, oF), "/", oF]
              })]
            }, `${jF}|${HF}`)
          }))
        }), HF.ready && (0, XF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: pF("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const WH = "greenvillePlaceView",
      tH = "greenvilleMoodView";
    class KH {
      constructor(FF, jF) {
        this.publishPlace = FF, this.publishMood = jF, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      Qq(FF) {
        const jF = performance.now();
        switch (FF[0]) {
          case "hudMood": {
            const [, pF, HF, oF, vF, WF, tF] = FF;
            return this.mood = {
              energy: pF,
              earningsPercent: HF,
              breakEvenEnergy: oF,
              restedEndsAt: vF > 0 ? jF + vF : 0,
              adBoosted: WF,
              luckPercent: tF
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [jF, pF, HF] = FF;
            this.place = {
              kind: jF,
              place: pF,
              levels: HF
            };
            break
          }
          case "hudJob": {
            const [jF, pF, HF, oF, vF, WF, tF, KF, zF] = FF;
            this.place = {
              kind: jF,
              place: pF,
              job: HF,
              level: oF,
              expInto: vF,
              expNeeded: WF,
              status: null === tF ? null : zH(tF),
              next: null === KF ? null : {
                item: KF[0],
                nameKey: KF[1],
                level: KF[2]
              },
              stats: zF.map((FF => {
                let [jF, pF, HF, oF] = FF;
                return {
                  stat: jF,
                  value: pF,
                  max: HF,
                  boosted: oF
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [pF, HF, oF, vF, WF, tF, KF, zF, CF] = FF;
            this.place = {
              kind: pF,
              houseName: HF,
              ownerName: oF,
              isOwner: vF,
              visitorsAllowed: WF,
              pvp: tF,
              parkour: KF,
              runStartedAt: zF < 0 ? null : this.getRunStart(jF - zF),
              bestTimes: CF.map((FF => {
                let [jF, pF] = FF;
                return {
                  playerName: jF,
                  seconds: pF
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [jF, pF, HF] = FF;
            this.place = {
              kind: jF,
              eliminations: pF,
              wins: HF
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(FF) {
        var jF;
        const pF = "hudHome" === (null === (jF = this.place) || void 0 === jF ? void 0 : jF.kind) ? this.place.runStartedAt : null;
        return null !== pF && Math.abs(pF - FF) < 500 ? pF : FF
      }
    }

    function zH(FF) {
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
    var CH = pF(4989),
      qH = pF(1396),
      gH = pF(182);
    const iH = JSON.parse('{"b":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      lH = gH.i.Jq,
      sH = 1e3 * lH,
      ZH = lH,
      yH = ZH + 2 * lH,
      JH = 4 * yH + ZH;

    function RH(FF, jF, pF) {
      return jF >= FF.x0 && jF <= FF.x1 && pF >= FF.z0 && pF <= FF.z1
    }
    const DH = iH.e,
      hH = Object.fromEntries(Object.entries(iH.b).map((FF => {
        let [jF, {
          name: pF
        }] = FF;
        return [jF, pF]
      })));

    function bH(FF, jF) {
      return [sH + ZH + FF * yH, sH + ZH + jF * yH]
    }

    function OH() {
      const FF = [];
      DH.forEach(((jF, pF) => {
        jF.forEach(((jF, HF) => {
          if ("residential" !== jF.kind) return;
          const [oF, vF] = bH(HF, pF);
          for (const [pF, WF, tF] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) FF.push({
            chunk: [oF / lH + pF, 0, vF / lH + WF],
            facing: tF,
            neighbourhood: jF.name
          })
        }))
      }));
      const jF = sH + JH / 2,
        pF = FF => {
          let {
            chunk: pF
          } = FF;
          return Math.hypot(pF[0] * lH + lH / 2 - jF, pF[2] * lH + lH / 2 - jF)
        };
      return FF.sort(((FF, jF) => pF(FF) - pF(jF)))
    }
    const YH = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      XH = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function QH(FF, jF) {
      switch (jF) {
        case "quarry":
          return hH.quarry;
        case "demolitionYard":
          return hH.industry;
        case "marketStreet":
          return hH.market;
        case "farm":
          return hH.farm;
        case "lumberMill":
          return hH.lumberMill;
        case "supermarket":
          return FF("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return FF(`greenvilleGame:${jF}`)
      }
    }

    function mH(FF) {
      let {
        controller: jF,
        children: pF
      } = FF;
      (0, OF.j)(WH, null);
      const [HF, oF] = (0, KF.useState)(null);
      (0, CH.j)(HF, ".RightElements");
      const vF = jF.getPlace();
      return (0, XF.jsx)(DF.h, {
        placement: "topRight",
        children: (0, XF.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, XF.jsxs)("div", {
            ref: oF,
            className: "GreenvilleHudColumnStack",
            children: [pF, "hudTown" === (null === vF || void 0 === vF ? void 0 : vF.kind) && (0, XF.jsx)(MH, {
              levels: vF.levels
            }), "hudJob" === (null === vF || void 0 === vF ? void 0 : vF.kind) && (0, XF.jsx)(TH, {
              job: vF
            }), "hudHome" === (null === vF || void 0 === vF ? void 0 : vF.kind) && vF.bestTimes.length > 0 && (0, XF.jsx)(LH, {
              home: vF
            }), "hudSpleef" === (null === vF || void 0 === vF ? void 0 : vF.kind) && (0, XF.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, XF.jsx)(IH, {
                rows: [
                  ["greenvilleGame:spleefEliminations", vF.eliminations],
                  ["greenvilleGame:spleefWins", vF.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function IH(FF) {
      let {
        rows: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: jF.map((FF => {
          let [jF, HF] = FF;
          return (0, XF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: pF(jF)
            }), (0, XF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, NF.h)(HF)
            })]
          }, jF)
        }))
      })
    }

    function MH(FF) {
      let {
        levels: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, XF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: pF("greenvilleGame:jobs")
        }), (0, XF.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: WF.map(((FF, HF) => {
            const oF = jF[HF];
            return (0, XF.jsxs)("li", {
              className: RF()("GreenvilleJobsStripJob", {
                Max: oF >= 50
              }),
              "aria-label": pF("greenvilleGame:jobLevel", {
                job: pF(`greenvilleGame:${FF}`),
                level: oF
              }),
              children: [(0, XF.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, XF.jsx)(hF.c, {
                  itemName: YH[FF],
                  amount: 0
                })
              }), (0, XF.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: pF("greenvilleGame:levelShort", {
                  level: oF
                })
              })]
            }, FF)
          }))
        })]
      })
    }

    function TH(FF) {
      let {
        job: {
          stats: jF,
          next: pF
        }
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: [jF.length > 0 && (0, XF.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, XF.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: jF.map((FF => {
              let {
                stat: jF,
                value: pF,
                max: oF,
                boosted: vF
              } = FF;
              return (0, XF.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, XF.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: HF(XH[jF])
                }), (0, XF.jsxs)("span", {
                  className: RF()("GreenvilleTrackerValue", {
                    Boosted: vF
                  }),
                  children: [(0, NF.h)(pF), null !== oF && `/${(0,NF.h)(oF)}`]
                })]
              }, jF)
            }))
          })
        }), null !== pF && (0, XF.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: HF("greenvilleGame:nextUnlock")
          }), (0, XF.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, XF.jsx)(hF.c, {
                itemName: pF.item,
                amount: 0
              })
            }), (0, XF.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, XF.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: HF(pF.nameKey)
              }), (0, XF.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: HF("greenvilleGame:unlockAtLevel", {
                  level: pF.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function LH(FF) {
      let {
        home: jF
      } = FF;
      const {
        t: pF,
        selectedLanguage: HF
      } = (0, xF.C)(), oF = (0, kj.h)("hiddenPlayerNames");
      return (0, XF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, XF.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, XF.jsx)(yj.e, {
            name: "trophy"
          }), pF("greenvilleGame:parkourBestTimes")]
        }), (0, XF.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: jF.bestTimes.slice(0, 3).map(((FF, jF) => {
            let {
              playerName: vF,
              seconds: WF
            } = FF;
            return (0, XF.jsxs)("li", {
              className: RF()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === jF
              }),
              children: [(0, XF.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: jF + 1
              }), (0, XF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, qH.e)(vF, oF)
              }), (0, XF.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: pF("greenvilleGame:parkourTime", {
                  seconds: WF.toLocaleString(HF.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${jF}|${vF}`)
          }))
        })]
      })
    }
    const xH = "greenvilleLevelUpsView";
    class fH {
      constructor(FF) {
        this.publishReveals = FF, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = FF => {
          var jF, pF;
          this.dispose(), this.heldAfterToken = null !== (jF = null === (pF = this.reveals[0]) || void 0 === pF ? void 0 : pF.token) && void 0 !== jF ? jF : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), FF)
        }, this.celebrate = (FF, jF) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: FF,
            gold: jF,
            token: ++this.token
          }])
        }, this.revealed = FF => {
          this.setReveals(this.reveals.filter((jF => jF.token !== FF)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((FF => FF.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      Qq(FF) {
        const [jF, pF, HF] = FF;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: jF,
          level: pF,
          unlocks: HF.map((FF => {
            let [jF, pF, HF] = FF;
            return {
              item: jF,
              nameKey: pF,
              level: HF
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(FF) {
        this.reveals = FF, this.publishReveals(this.getReveals())
      }
    }
    const aH = [{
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
      VH = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      EH = Array.from({
        length: 16
      }, ((FF, jF) => ({
        "--angle": 360 * jF / 16 + jF % 3 * 7 + "deg",
        "--distance": 5 + jF % 4 * 1.2 + "rem",
        "--delay": jF % 5 * 30 + "ms"
      })));

    function dH(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(xH, null);
      const pF = jF.getReveals();
      return 0 === pF.length ? null : (0, MF.createPortal)((0, XF.jsx)(nH, {
        reveal: pF[0],
        onDone: jF.revealed
      }, pF[0].token), document.body)
    }

    function nH(FF) {
      let {
        reveal: jF,
        onDone: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = (0, KF.useRef)(null), vF = "levelUp" === jF.kind ? jF.unlocks : [], WF = 0 === vF.length ? 2600 : 4200;
      return (0, KF.useLayoutEffect)((() => {
        const FF = document.querySelector(".GreenvilleTopBar");
        FF && oF.current.style.setProperty("--top-bar-bottom", `${FF.getBoundingClientRect().bottom}px`)
      }), []), (0, KF.useEffect)((() => {
        const FF = oF.current.animate(aH, {
          duration: WF,
          fill: "both"
        });
        return FF.onfinish = () => {
          pF(jF.token)
        }, () => {
          FF.onfinish = null, FF.cancel()
        }
      }), [jF, WF, pF]), (0, XF.jsxs)("div", {
        ref: oF,
        className: RF()("GreenvilleLevelUpReveal", {
          Plain: 0 === vF.length
        }),
        style: {
          "--reveal-ms": `${WF}ms`,
          "--unlock-count": vF.length
        },
        role: "status",
        children: [vF.length > 0 && (0, XF.jsx)("div", {
          className: "GreenvilleLevelUpRevealStage",
          "aria-hidden": "true",
          children: (0, XF.jsxs)("div", {
            className: "GreenvilleLevelUpRevealMover",
            children: [(0, XF.jsx)("div", {
              className: "GreenvilleLevelUpRevealRays"
            }), (0, XF.jsx)("div", {
              className: "GreenvilleLevelUpRevealGlow"
            }), (0, XF.jsx)("div", {
              className: "GreenvilleLevelUpRevealSparks",
              children: EH.map(((FF, jF) => (0, XF.jsx)("span", {
                style: FF
              }, jF)))
            }), (0, XF.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: vF.map((FF => (0, XF.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, XF.jsx)(hF.c, {
                  itemName: FF.item,
                  amount: 0
                })
              }, `${FF.level}|${FF.nameKey}`)))
            })]
          })
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === jF.kind && (0, XF.jsx)(BH, {
            levelUp: jF
          }), "celebration" === jF.kind && (0, XF.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: HF(VH[jF.celebration], {
              gold: (0, NF.h)(jF.gold)
            })
          })]
        })]
      })
    }

    function BH(FF) {
      let {
        levelUp: {
          job: jF,
          level: pF,
          unlocks: HF
        }
      } = FF;
      const {
        t: oF
      } = (0, xF.C)(), vF = oF(`greenvilleGame:${jF}`);
      return (0, XF.jsxs)(XF.Fragment, {
        children: [HF.length > 0 && (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: oF("greenvilleGame:levelUpUnlockHeading", {
              job: vF,
              level: 1 === HF.length ? HF[0].level : pF
            })
          }), (0, XF.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: HF.map((FF => (0, XF.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: oF(FF.nameKey)
            }, `${FF.level}|${FF.nameKey}`)))
          })]
        }), 0 === HF.length && (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: oF("greenvilleGame:levelUpHeading")
          }), (0, XF.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: oF("greenvilleGame:jobLevel", {
              job: vF,
              level: pF
            })
          })]
        })]
      })
    }
    const AH = "greenvilleMarketView";

    function UH(FF) {
      return FF.map((FF => {
        let [jF, pF, HF, oF, vF, WF] = FF;
        return {
          key: `${jF}|${pF}|${HF}|${oF}|${vF}`,
          icon: jF,
          target: [pF, HF, oF],
          item: vF,
          label: WF
        }
      }))
    }
    class eH {
      constructor(FF) {
        this.Hq = FF, this.view = null
      }
      getView() {
        return this.view
      }
      Qq(FF) {
        const jF = performance.now();
        switch (FF[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: UH(FF[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [pF, HF, oF, vF] = FF;
            this.view = {
              job: {
                kind: pF,
                goods: HF,
                tipEndsAt: vF > 0 ? jF + vF : 0
              },
              waypoints: UH(oF)
            };
            break
          }
          case "marketDeliver": {
            const [pF, HF, oF, vF, WF, tF] = FF;
            this.view = {
              job: {
                kind: pF,
                parcelsLeft: HF,
                delivered: oF,
                gold: vF,
                endsAt: jF + tF
              },
              waypoints: UH(WF)
            };
            break
          }
        }
        this.Hq(this.view)
      }
    }
    var GH = pF(39019);
    const SH = [{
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

    function wH(FF) {
      var jF;
      let {
        controller: pF
      } = FF;
      (0, OF.j)(AH, null);
      const HF = null === (jF = pF.getView()) || void 0 === jF ? void 0 : jF.job;
      return "marketDeliver" !== (null === HF || void 0 === HF ? void 0 : HF.kind) ? null : (0, XF.jsx)(cH, {
        endsAt: HF.endsAt,
        delivered: HF.delivered
      })
    }

    function cH(FF) {
      let {
        endsAt: jF,
        delivered: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = Math.max(0, Math.ceil((0, GH.e)(jF))), vF = (0, KF.useRef)(null), WF = (0, KF.useRef)(null), tF = (0, KF.useRef)({
        endsAt: jF,
        delivered: pF
      }), [zF, CF] = (0, KF.useState)(null);
      (0, KF.useLayoutEffect)((() => {
        const FF = pF > tF.current.delivered ? Math.round((jF - tF.current.endsAt) / 1e3) : 0;
        var HF;
        (tF.current = {
          endsAt: jF,
          delivered: pF
        }, FF <= 0) || (CF((jF => {
          var pF;
          return {
            seconds: FF,
            token: (null !== (pF = null === jF || void 0 === jF ? void 0 : jF.token) && void 0 !== pF ? pF : 0) + 1
          }
        })), (0, sF.b)() || (null === (HF = WF.current) || void 0 === HF || HF.cancel(), WF.current = vF.current.animate(SH, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [jF, pF]), (0, KF.useEffect)((() => () => {
        var FF;
        null === (FF = WF.current) || void 0 === FF || FF.cancel()
      }), []);
      const qF = Math.floor(oF / 60);
      return (0, XF.jsxs)("div", {
        className: RF()("GreenvilleMarketCountdown", {
          Urgent: oF < 10
        }),
        role: "timer",
        children: [(0, XF.jsxs)("div", {
          ref: vF,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [qF, ":", String(oF % 60).padStart(2, "0")]
        }), null !== zF && (0, XF.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            CF(null)
          },
          children: HF("greenvilleGame:marketCountdownAdded", {
            seconds: zF.seconds
          })
        }, zF.token)]
      })
    }

    function uH(FF) {
      var jF;
      let {
        controller: pF
      } = FF;
      (0, OF.j)(AH, null);
      const HF = null === (jF = pF.getView()) || void 0 === jF ? void 0 : jF.job;
      return HF ? (0, XF.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === HF.kind && (0, XF.jsx)(PH, {
          shift: HF
        }), "marketDeliver" !== HF.kind && (0, XF.jsx)(rH, {
          task: HF
        })]
      }) : null
    }

    function rH(FF) {
      let {
        task: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)(), HF = "marketPick" === jF.kind && jF.goods.every((FF => {
        let [, jF] = FF;
        return 0 === jF
      }));
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: pF("marketPick" === jF.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, XF.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: jF.goods.map((FF => {
            let [jF, HF, oF] = FF;
            return (0, XF.jsxs)("li", {
              className: RF()("GreenvilleTrackerRow", {
                Done: 0 === HF
              }),
              children: [(0, XF.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, XF.jsx)(hF.c, {
                  itemName: jF,
                  amount: 0
                })
              }), (0, XF.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, oH.c)(pF, jF)
              }), (0, XF.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [oF - HF, "/", oF]
              })]
            }, jF)
          }))
        }), HF && (0, XF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: pF("greenvilleGame:marketPanelReturn")
        }), !HF && 0 !== jF.tipEndsAt && (0, XF.jsx)(kH, {
          endsAt: jF.tipEndsAt
        })]
      })
    }

    function kH(FF) {
      let {
        endsAt: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)(), HF = Math.ceil((0, GH.e)(jF));
      return HF <= 0 ? null : (0, XF.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: pF("greenvilleGame:marketPanelTip", {
          seconds: HF
        })
      })
    }

    function PH(FF) {
      let {
        shift: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: pF("greenvilleGame:marketPanelDeliveries")
        }), (0, XF.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, XF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: pF("greenvilleGame:marketPanelParcels")
            }), (0, XF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: jF.parcelsLeft
            })]
          }), (0, XF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: pF("greenvilleGame:marketPanelDelivered")
            }), (0, XF.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: jF.delivered
            })]
          }), (0, XF.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: pF("greenvilleGame:marketPanelEarned")
            }), (0, XF.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, XF.jsx)(hF.c, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, XF.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, NF.h)(jF.gold)
            })]
          })]
        }), 0 === jF.parcelsLeft && (0, XF.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: pF("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const NH = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function Fo(FF) {
      var jF;
      let {
        market: pF,
        markers: HF
      } = FF;
      (0, OF.j)(AH, null);
      const oF = null === (jF = pF.getView()) || void 0 === jF ? void 0 : jF.waypoints;
      return null !== oF && void 0 !== oF && oF.length ? (0, XF.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: oF.map((FF => (0, XF.jsx)(jo, {
          waypoint: FF,
          bind: HF.waypoints.bindMarker(FF.key)
        }, FF.key)))
      }) : null
    }

    function jo(FF) {
      let {
        waypoint: {
          icon: jF,
          item: pF,
          label: HF
        },
        bind: oF
      } = FF;
      return (0, XF.jsxs)(po, {
        bind: oF,
        house: "marketHouse" === jF,
        label: HF,
        children: [null !== pF && (0, XF.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, XF.jsx)(hF.c, {
            itemName: pF,
            amount: 0
          })
        }), null === pF && (0, XF.jsx)(yj.e, {
          name: NH[jF]
        })]
      })
    }

    function po(FF) {
      let {
        bind: jF,
        house: pF,
        label: HF,
        extra: oF,
        children: vF
      } = FF;
      return (0, XF.jsxs)("div", {
        ref: jF,
        className: RF()("GreenvilleMarketWaypoint", {
          House: pF
        }),
        children: [pF && (0, XF.jsx)(Ho, {}), (0, XF.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: vF
        }), oF, (0, XF.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== HF && (0, XF.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: HF
          }), (0, XF.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Ho() {
      const FF = (0, KF.useRef)(null);
      return (0, dp.b)(FF), (0, XF.jsx)("span", {
        ref: FF,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const oo = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class vo {
      constructor(FF) {
        this.market = FF, this.waypoints = new lF.e(oo, "greenvilleGame:marketDistance")
      }
      frame(FF, jF) {
        this.waypoints.setRender(FF);
        const pF = this.market.getView();
        if (pF && this.waypoints.hasMarkers())
          for (const {
              key: HF,
              target: oF
            }
            of pF.waypoints) this.waypoints.update(HF, oF[0], oF[1] + 1, oF[2], jF)
      }
    }
    const Wo = "greenvilleMapView",
      to = {
        open: !1
      };
    class Ko extends ij {
      constructor(FF, jF, pF) {
        super(to, FF, jF), this.nav = pF, this.open = () => {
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
    var zo = pF(41037),
      Co = pF(41029);
    const qo = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function go(FF, jF) {
      return jF.map(((jF, pF) => {
        const HF = jF.lastIndexOf(" "),
          oF = jF.slice(HF + 1);
        let vF = qo[oF];
        return void 0 === vF && (console.warn(`Greenville street "${jF}" has no suffix abbreviation`), vF = oF), {
          axis: FF,
          line: pF,
          name: jF,
          shortName: jF.slice(0, HF),
          suffix: vF
        }
      }))
    }
    const io = {
        eastWest: go("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: go("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      so = {
        kind: "outside"
      };

    function Zo(FF, jF, pF) {
      return 100 * (FF + 1) + jF + (pF ? 1 : 0)
    }

    function yo(FF, jF, pF, HF) {
      return {
        x0: sH + FF,
        z0: sH + jF,
        x1: sH + FF + pF - 1,
        z1: sH + jF + HF - 1
      }
    }
    let Jo = null;

    function Ro(FF, jF, pF, HF) {
      if (HF && "outside" !== HF.kind) {
        const {
          box: pF
        } = HF;
        if (!RH(pF, FF, jF) && RH({
            x0: pF.x0 - 2,
            z0: pF.z0 - 2,
            x1: pF.x1 + 2,
            z1: pF.z1 + 2
          }, FF, jF)) return HF
      }
      return function(FF, jF, pF) {
        const {
          eastWest: HF,
          northSouth: oF
        } = io;
        switch (FF.kind) {
          case "outside":
            return so;
          case "street": {
            const jF = FF.segment * yH + ZH,
              pF = FF.line * yH;
            return {
              kind: "street",
              box: "eastWest" === FF.axis ? yo(jF, pF, yH - ZH, ZH) : yo(pF, jF, ZH, yH - ZH),
              street: io[FF.axis][FF.line],
              block: 100 * (FF.segment + 1)
            }
          }
          case "junction": {
            const vF = yo(FF.column * yH, FF.row * yH, ZH, ZH),
              WF = [HF[FF.row], oF[FF.column]],
              tF = "street" === (null === pF || void 0 === pF ? void 0 : pF.kind) ? pF.street : "junction" === (null === pF || void 0 === pF ? void 0 : pF.kind) ? pF.along : null,
              KF = tF && WF.includes(tF) ? tF : Math.abs(Math.sin(jF)) > Math.abs(Math.cos(jF)) ? WF[0] : WF[1];
            return {
              kind: "junction",
              box: vF,
              along: KF,
              cross: KF === WF[0] ? WF[1] : WF[0]
            }
          }
          case "plot": {
            const jF = FF.column * yH + ZH + FF.dx * ZH,
              pF = FF.row * yH + ZH + FF.dz * ZH,
              oF = 0 === FF.dz;
            return {
              kind: "plot",
              box: yo(jF, pF, ZH, ZH),
              plotId: (vF = (sH + jF) / ZH, WF = (sH + pF) / ZH, Jo || (Jo = new Map(OH().map(((FF, jF) => {
                let {
                  chunk: pF
                } = FF;
                return [`${pF[0]},${pF[2]}`, jF + 1]
              })))), Jo.get(`${vF},${WF}`)),
              number: Zo(FF.column, 0 === FF.dx ? 30 : 70, oF),
              street: HF[oF ? FF.row : FF.row + 1],
              neighbourhood: FF.neighbourhood
            }
          }
          case "tile": {
            const {
              column: jF,
              row: pF,
              district: oF
            } = FF;
            return {
              kind: "tile",
              box: yo(jF * yH + ZH, pF * yH + ZH, yH - ZH, yH - ZH),
              district: oF,
              number: Zo(jF, 50, !0),
              street: HF[pF]
            }
          }
        }
        var vF, WF
      }(function(FF, jF) {
        const pF = FF - sH,
          HF = jF - sH;
        if (pF < 0 || HF < 0 || pF >= JH || HF >= JH) return {
          kind: "outside"
        };
        const oF = Math.floor(pF / yH),
          vF = Math.floor(HF / yH),
          WF = pF - oF * yH - ZH,
          tF = HF - vF * yH - ZH;
        if (WF < 0 && tF < 0) return {
          kind: "junction",
          column: oF,
          row: vF
        };
        if (tF < 0) return {
          kind: "street",
          axis: "eastWest",
          line: vF,
          segment: oF
        };
        if (WF < 0) return {
          kind: "street",
          axis: "northSouth",
          line: oF,
          segment: vF
        };
        const KF = DH[vF][oF];
        return "residential" === KF.kind ? {
          kind: "plot",
          column: oF,
          row: vF,
          dx: Math.floor(WF / ZH),
          dz: Math.floor(tF / ZH),
          neighbourhood: KF.name
        } : {
          kind: "tile",
          column: oF,
          row: vF,
          district: KF.district
        }
      }(FF, jF), pF, HF)
    }

    function Do(FF) {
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
    const ho = gH.i.Jq,
      bo = {
        origin: sH,
        size: JH,
        lj: -2 * ho,
        sj: 4 * ho
      },
      Oo = new Set(["quarry", "industry"]);
    const Yo = {
        origin: 1562 * ho,
        size: 13 * ho,
        lj: 0,
        sj: 5 * ho
      },
      Xo = pF.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var Qo = pF(40928),
      mo = pF(41031),
      Io = pF(41981),
      Mo = pF(41979),
      To = pF(242);
    const Lo = gH.i.Jq;
    class xo {
      constructor(FF, jF, pF) {
        this.api = FF, this.map = jF, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(Lo, Lo), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.xl = !1, this.ids = new Uint16Array(Lo * Lo), this.tops = new Int32Array(Lo * Lo), this.edgeIds = new Uint16Array(Lo), this.edgeTops = new Int32Array(Lo), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = FF => {
          this.cancelIdle = null;
          let jF = !1;
          const pF = performance.now();
          let HF = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const oF of this.order) {
              if (!this.readVersions(oF)) continue;
              const vF = !FF.didTimeout && FF.timeRemaining() < 2;
              if (!HF && (vF || performance.now() - pF > 6)) {
                jF = !0;
                break
              }
              HF = !1, this.versions.set(this.current, oF * this.layers), this.paint(oF % this.columns, Math.floor(oF / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(jF ? 0 : 500)
        };
        const {
          origin: HF,
          size: oF,
          lj: vF,
          sj: WF
        } = jF.area;
        this.columns = oF / Lo, this.lowestLayer = vF / Lo, this.layers = (WF - vF) / Lo, this.plots = new Set(pF.map((FF => {
          let {
            chunkX: jF,
            chunkZ: pF
          } = FF;
          return pF * this.columns + jF
        }))), this.heights = new Int32Array(oF * oF).fill(Io.e), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = oF, this.canvas.height = oF, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== pF.length ? (this.focusOn(HF + oF / 2, HF + oF / 2), Promise.all([(0, Mo.c)(), this.drawBakedMap()]).then((FF => {
          let [jF] = FF;
          this.colours = {
            lookup: jF,
            drawn: jF.getDrawnIds()
          }
        }), (FF => {
          console.error("Greenville map: block colours failed to load", FF)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(FF) {
        this.host = FF, null === FF || void 0 === FF || FF.replaceChildren(this.canvas)
      }
      focusOn(FF, jF) {
        const {
          columns: pF
        } = this, {
          origin: HF
        } = this.map.area, oF = Math.min(pF - 1, Math.max(0, Math.floor((FF - HF) / Lo))), vF = Math.min(pF - 1, Math.max(0, Math.floor((jF - HF) / Lo)));
        oF === this.focus.column && vF === this.focus.row || (this.focus = {
          column: oF,
          row: vF
        }, this.order = [...this.plots].sort(((FF, jF) => Math.hypot(FF % pF - oF, Math.floor(FF / pF) - vF) - Math.hypot(jF % pF - oF, Math.floor(jF / pF) - vF))))
      }
      forget(FF, jF) {
        const pF = jF * this.columns + FF;
        this.stale[pF] = 1, this.versions.fill(NaN, pF * this.layers, (pF + 1) * this.layers)
      }
      dispose() {
        var FF, jF;
        null !== this.timer && clearTimeout(this.timer), null === (FF = this.cancelIdle) || void 0 === FF || FF.call(this), this.host = null, this.xl = !0, null === (jF = this.baked) || void 0 === jF || jF.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const FF = await fetch(this.map.imageUrl);
          if (!FF.ok) throw new Error(`HTTP ${FF.status}`);
          const jF = await createImageBitmap(await FF.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.xl) return void jF.close();
          this.baked = jF, this.context.drawImage(jF, 0, 0)
        } catch (FF) {
          console.error("Greenville map: the baked map failed to load", FF)
        }
      }
      schedule(FF) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, To.d)(this.pass, {
            timeoutMs: 1e3
          })
        }), FF)
      }
      readVersions(FF) {
        const {
          origin: jF
        } = this.map.area, pF = jF / Lo + FF % this.columns, HF = jF / Lo + Math.floor(FF / this.columns);
        let oF = !1;
        for (let WF = 0; WF < this.layers; WF++) {
          var vF;
          const jF = null !== (vF = this.api.getChunkVersion(pF, this.lowestLayer + WF, HF)) && void 0 !== vF ? vF : 0;
          this.current[WF] = jF, oF ||= jF !== this.versions[FF * this.layers + WF]
        }
        return oF
      }
      repaintIfPainted(FF, jF) {
        const pF = jF * this.columns + FF;
        FF < this.columns && jF < this.columns && 1 === this.painted[pF] && this.versions.fill(NaN, pF * this.layers, (pF + 1) * this.layers)
      }
      storeHeights(FF, jF) {
        const {
          size: pF
        } = this.map.area;
        let HF = !1,
          oF = !1;
        for (let vF = 0; vF < this.ids.length; vF++) {
          const WF = vF % Lo,
            tF = Math.floor(vF / Lo),
            KF = (jF * Lo + tF) * pF + FF * Lo + WF,
            zF = 0 === this.ids[vF] ? Io.e : this.tops[vF];
          this.heights[KF] !== zF && (HF ||= WF === Lo - 1, oF ||= tF === Lo - 1, this.heights[KF] = zF)
        }
        HF && this.repaintIfPainted(FF + 1, jF), oF && this.repaintIfPainted(FF, jF + 1)
      }
      readEdgeHeights(FF, jF, pF, HF, oF) {
        const {
          origin: vF,
          size: WF,
          lj: tF,
          sj: KF
        } = this.map.area;
        this.api.readColumnTops(FF, jF, pF, HF, tF, KF, oF, this.edgeIds, this.edgeTops);
        const zF = pF - FF;
        for (let CF = 0; CF < Lo; CF++) {
          const pF = (jF - vF + Math.floor(CF / zF)) * WF + FF - vF + CF % zF;
          this.heights[pF] = 0 === this.edgeIds[CF] ? Io.e : this.edgeTops[CF]
        }
      }
      paint(FF, jF, pF, HF) {
        const {
          origin: oF,
          size: vF,
          lj: WF,
          sj: tF
        } = this.map.area, KF = jF * this.columns + FF, zF = 1 === this.stale[KF];
        this.stale[KF] = 0;
        const CF = oF + FF * Lo,
          qF = oF + jF * Lo,
          gF = vF - (FF + 1) * Lo,
          {
            ids: iF,
            tops: lF,
            heights: sF
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(zF && (this.context.clearRect(gF, jF * Lo, Lo, Lo), this.baked && this.context.drawImage(this.baked, gF, jF * Lo, Lo, Lo, gF, jF * Lo, Lo, Lo), iF.fill(0), this.storeHeights(FF, jF)));
        this.painted[KF] = 1, this.api.readColumnTops(CF, qF, CF + Lo, qF + Lo, WF, tF, HF, iF, lF), this.storeHeights(FF, jF), this.plots.has(KF - 1) || this.readEdgeHeights(CF - 1, qF, CF, qF + Lo, HF), this.plots.has(KF - this.columns) || this.readEdgeHeights(CF, qF - 1, CF + Lo, qF, HF);
        const ZF = this.image.data;
        for (let yF = 0; yF < Lo; yF++)
          for (let HF = 0; HF < Lo; HF++) {
            const oF = 4 * (yF * Lo + Lo - 1 - HF),
              WF = iF[yF * Lo + HF];
            if (0 === WF) {
              ZF[oF + 3] = 0;
              continue
            }
            const tF = FF * Lo + HF,
              KF = jF * Lo + yF;
            pF.drawPixel(ZF, oF, WF, lF[yF * Lo + HF], sF[(KF - 1) * vF + tF], sF[KF * vF + tF - 1])
          }
        this.context.putImageData(this.image, gF, jF * Lo)
      }
    }
    const fo = 5 * Math.PI / 180,
      ao = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Vo {
      constructor(FF) {
        this.onTerrainHost = FF, this.terrainHost = null, this.fq = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...ao
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = FF => {
          this.terrainHost = FF, this.onTerrainHost()
        }, this.mountWorld = FF => {
          var jF;
          this.fq = FF, this.written = {
            ...ao
          }, null === (jF = this.worldResize) || void 0 === jF || jF.disconnect(), this.worldResize = null, FF && (this.worldResize = new ResizeObserver((FF => {
            let [jF] = FF;
            this.worldPx = {
              width: jF.contentRect.width,
              height: jF.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(FF))
        }, this.mountArrow = FF => {
          var jF;
          this.arrowTrack = FF, this.arrow = null !== (jF = null === FF || void 0 === FF ? void 0 : FF.querySelector(".GreenvilleNavArrow")) && void 0 !== jF ? jF : null, this.written = {
            ...ao
          }
        }, this.mountGoal = FF => {
          this.goalTrack = FF, FF && (FF.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(FF) {
        this.goal = FF, this.goalTrack && (this.goalTrack.hidden = null === FF), this.written.left = NaN
      }
      write(FF, jF, pF, HF, oF, vF, WF) {
        const {
          fq: tF,
          arrowTrack: KF,
          arrow: zF,
          written: CF
        } = this;
        if (!tF || !KF || !zF) return;
        const qF = Math.abs(Math.atan2(Math.sin(pF - CF.heading), Math.cos(pF - CF.heading))),
          gF = vF !== CF.scale,
          {
            width: iF,
            height: lF
          } = this.worldPx,
          sF = gF || !(Math.hypot((HF - CF.left) * iF, (oF - CF.top) * lF) < 1),
          ZF = gF || !(Math.hypot(FF - CF.u, jF - CF.v) * Math.min(iF, lF) * vF < 1);
        sF && (this.written.left = HF, this.written.top = oF, tF.style.transform = `translate(${100*HF}%, ${100*oF}%) scale(${vF})`, this.writeGoal(HF, oF, vF)), ZF && (this.written.u = FF, this.written.v = jF, KF.style.transform = `translate(${100*FF}%, ${100*jF}%)`), (gF || qF >= fo) && (zF.style.transform = `translate(-50%, -50%) scale(${1/vF}) rotate(${180+180*pF/Math.PI}deg)`, this.written.heading = pF), gF && (tF.style.setProperty("--greenville-map-unzoom", String(1 / vF)), tF.style.setProperty("--greenville-map-fade", String(WF)), this.written.scale = vF)
      }
      writeGoal(FF, jF, pF) {
        const {
          goal: HF,
          goalTrack: oF
        } = this;
        if (!HF || !oF) return;
        const vF = FF + HF[0] * pF - .5,
          WF = jF + HF[1] * pF - .5,
          tF = Math.min(1, .4 / Math.max(Math.abs(vF), Math.abs(WF)));
        oF.style.transform = `translate(${100*(.5+vF*tF)}%, ${100*(.5+WF*tF)}%)`
      }
    }
    const Eo = "greenvilleNavAddress",
      no = "greenvilleNavPlots",
      Bo = "greenvilleNavMarkers",
      Ao = {
        kind: "outside"
      };
    class Uo {
      constructor(FF, jF, pF, HF) {
        this.map = FF, this.publishAddress = jF, this.publishPlots = pF, this.publishMarkers = HF, this.address = Ao, this.addressKey = Do(Ao), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = mo.g, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Vo(this.placeTerrain), this.fullMap = new Vo(this.placeTerrain);
        const {
          origin: oF,
          size: vF
        } = FF.area;
        this.logLocalScale = Math.log(vF / 80), this.plots = {
          plots: (FF.city ? OH() : []).map(((FF, jF) => {
            let {
              chunk: pF,
              facing: HF
            } = FF;
            return {
              plotId: jF + 1,
              chunkX: pF[0] - oF / gH.i.Jq,
              chunkZ: pF[2] - oF / gH.i.Jq,
              facing: HF,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(FF) {
        this.terrain = new xo(FF, this.map, this.plots.plots)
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
          origin: jF,
          size: pF
        } = this.map.area;
        this.minimap.setGoal(FF && [(jF + pF - FF.x) / pF, (FF.z - jF) / pF])
      }
      Qq(FF) {
        const jF = [...this.plots.plots];
        for (const [vF, WF, tF] of "plotsAll" === FF[0] ? FF[1] : [FF[1]]) {
          const FF = jF[vF - 1];
          var pF;
          if (FF.state === WF && FF.mine === tF || (jF[vF - 1] = {
              ...FF,
              state: WF,
              mine: tF
            }), FF.state !== WF) null === (pF = this.terrain) || void 0 === pF || pF.forget(FF.chunkX, FF.chunkZ)
        }
        this.plots = {
          plots: jF,
          animate: "plotsOne" === FF[0]
        };
        const HF = jF.find((FF => FF.mine)),
          oF = this.map.area.origin / gH.i.Jq;
        this.homeGate = HF ? function(FF, jF, pF) {
          const HF = FF[0] * lH,
            oF = FF[2] * lH,
            vF = lH / 2 + .5;
          return "north" === jF ? [HF + vF, oF - pF] : [HF + lH - vF, oF + lH + pF]
        }([HF.chunkX + oF, 0, HF.chunkZ + oF], HF.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(FF) {
        this.markers = FF.map((FF => {
          const [jF, pF] = [this.toMapUnits(FF[2]), this.toMapUnits(FF[3])];
          return "mapPlace" === FF[0] ? {
            kind: "place",
            place: FF[1],
            x: jF,
            z: pF
          } : {
            kind: "npc",
            face: null === FF[1] ? "npc" : `npc_${FF[1]}`,
            x: jF,
            z: pF
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(FF) {
        FF !== this.fullMapOpen && (this.fullMapOpen = FF, this.fullMapZoom = mo.g, this.placeTerrain())
      }
      setFullMapZoom(FF) {
        this.fullMapZoom = FF
      }
      frame(FF, jF, pF) {
        if (!jF) return;
        const HF = Math.floor(jF[0]),
          oF = Math.floor(jF[1]),
          vF = Math.floor(jF[2]),
          {
            origin: WF,
            size: tF
          } = this.map.area;
        if (HF !== this.block.x || oF !== this.block.y || vF !== this.block.z) {
          HF === this.block.x && vF === this.block.z || (this.terrain.focusOn(HF, vF), this.address = Ro(HF, vF, FF.cameraHeading, this.address)), this.block = {
            x: HF,
            y: oF,
            z: vF
          };
          const jF = this.map.city && (KF = this.address, zF = oF, CF = this.inSewers, !(zF >= (CF ? -1 : -3)) && ("street" === KF.kind || "junction" === KF.kind || "tile" === KF.kind && !Oo.has(KF.district))),
            pF = Do(this.address);
          pF === this.addressKey && jF === this.inSewers || (this.addressKey = pF, this.inSewers = jF, this.publishAddress(this.address))
        }
        var KF, zF, CF;
        const qF = performance.now(),
          gF = function(FF, jF, pF, HF) {
            return !FF || HF || "tile" === jF.kind && "quarry" === jF.district ? 1 : pF || "plot" !== jF.kind && "tile" !== jF.kind ? 0 : 1
          }(this.map.city, this.address, pF, this.inSewers);
        if (this.zoom !== gF) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const FF = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(qF - this.lastFrameMs) / 150);
          this.zoom += (gF - this.zoom) * (Number.isNaN(FF) ? 1 : FF), Math.abs(gF - this.zoom) < .002 && (this.zoom = gF)
        }
        this.lastFrameMs = qF;
        const iF = (WF + tF - jF[0]) / tF,
          lF = (jF[2] - WF) / tF,
          sF = FF.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: FF,
            x: jF,
            y: pF
          } = this.fullMapZoom;
          this.fullMap.write(iF, lF, sF, jF, pF, FF, 0)
        } else if (this.isMapShown()) {
          const FF = Math.exp(this.zoom * this.logLocalScale),
            jF = iF + (.5 - iF) * this.zoom - iF * FF,
            pF = lF + (.5 - lF) * this.zoom - lF * FF;
          this.minimap.write(iF, lF, sF, jF, pF, FF, this.zoom)
        }
      }
      toMapUnits(FF) {
        return (FF - this.map.area.origin) / gH.i.Jq
      }
    }
    const eo = JH / gH.i.Jq,
      Go = `matrix(-1 0 0 1 ${eo} 0)`,
      So = .08,
      wo = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      co = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      uo = {
        quarry: YH.mining,
        industry: YH.demolition,
        market: YH.market,
        lumberMill: YH.woodcutting,
        farm: YH.farming,
        dealership: "Light Blue Car"
      },
      ro = {
        drillBay: YH.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: YH.demolition,
        farmField: YH.farming,
        woods: YH.woodcutting
      },
      ko = DH.flatMap(((FF, jF) => FF.map(((FF, pF) => ({
        tile: FF,
        x: 1 + 3 * pF,
        z: 1 + 3 * jF
      }))))),
      Po = ko.flatMap((FF => {
        let {
          tile: jF,
          x: pF,
          z: HF
        } = FF;
        return "residential" === jF.kind ? [] : [{
          tile: jF,
          x: pF,
          z: HF
        }]
      })),
      No = ko.flatMap((FF => {
        let {
          tile: jF,
          x: pF,
          z: HF
        } = FF;
        return "residential" === jF.kind ? [{
          name: jF.name,
          x: pF,
          z: HF
        }] : []
      })),
      Fv = [...io.eastWest, ...io.northSouth],
      jv = {
        "--greenville-sewers-fog": 32 / (2 * JH) * 100 + "%"
      },
      pv = {
        "--greenville-map-tile": 2 / eo * 100 + "cqw"
      };

    function Hv(FF, jF) {
      return {
        left: (eo - FF) / eo * 100 + "%",
        top: jF / eo * 100 + "%"
      }
    }

    function ov(FF) {
      let {
        axis: jF,
        line: pF
      } = FF;
      const HF = .3,
        oF = 3 * pF + HF,
        vF = eo - .6;
      return "eastWest" === jF ? {
        x: HF,
        y: oF,
        width: vF,
        height: .4
      } : {
        x: oF,
        y: HF,
        width: .4,
        height: vF
      }
    }

    function vv(FF) {
      let {
        controller: jF,
        full: pF = !1
      } = FF;
      const HF = pF ? jF.fullMap : jF.minimap;
      (0, OF.j)(no, null), (0, OF.j)(Eo, null);
      const oF = jF.isInSewers(),
        {
          plots: vF,
          animate: WF
        } = jF.getPlots(),
        {
          city: tF
        } = jF.map;
      return (0, XF.jsxs)("div", {
        className: RF()("GreenvilleNavMap", {
          Full: pF,
          Sewers: oF
        }),
        style: pF ? pv : void 0,
        children: [(0, XF.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: HF.mountWorld,
          children: (0, XF.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [tF && (0, XF.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${eo} ${eo}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, XF.jsxs)("g", {
                transform: Go,
                children: [(0, XF.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: eo,
                  height: eo
                }), Fv.map((FF => (0, XF.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...ov(FF)
                }, FF.name))), Po.map((FF => {
                  let {
                    tile: jF,
                    x: pF,
                    z: HF
                  } = FF;
                  return (0, XF.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": jF.district,
                    x: pF,
                    y: HF,
                    width: 2,
                    height: 2
                  }, jF.district)
                })), vF.map((FF => (0, XF.jsx)(Kv, {
                  plot: FF,
                  animate: WF
                }, FF.plotId)))]
              })
            }), (0, XF.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: HF.mountTerrain
            }), tF && (0, XF.jsxs)(XF.Fragment, {
              children: [(0, XF.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${eo} ${eo}`,
                preserveAspectRatio: "none",
                children: (0, XF.jsx)("g", {
                  transform: Go,
                  children: vF.map((FF => (0, XF.jsx)("rect", {
                    className: RF()("GreenvilleNavLot", {
                      Vacant: "vacant" === FF.state,
                      Loading: "loading" === FF.state,
                      Mine: FF.mine
                    }),
                    x: FF.chunkX + So,
                    y: FF.chunkZ + So,
                    width: .84,
                    height: .84
                  }, FF.plotId)))
                })
              }), oF && (0, XF.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: Xo,
                alt: "",
                draggable: !1
              }), Po.map((FF => {
                let {
                  tile: jF,
                  x: pF,
                  z: HF
                } = FF;
                const oF = uo[jF.district];
                return oF && (0, XF.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: Hv(pF + 1, HF + 1),
                  children: (0, XF.jsx)(hF.c, {
                    itemName: oF,
                    amount: 0
                  })
                }, jF.district)
              })), pF && (0, XF.jsx)(Wv, {}), (0, XF.jsx)(tv, {
                controller: jF
              })]
            }), (0, XF.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: HF.mountArrow,
              children: [oF && (0, XF.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: jv
              }), (0, XF.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, XF.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, XF.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), vF.map((FF => FF.mine && (0, XF.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: Hv(FF.chunkX + .5, FF.chunkZ + ("north" === FF.facing ? 0 : 1)),
              children: (0, XF.jsx)(yj.e, {
                name: "house"
              })
            }, FF.plotId)))]
          })
        }), !pF && (0, XF.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: jF.minimap.mountGoal,
          children: (0, XF.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, XF.jsx)(yj.e, {
              name: "flag"
            })
          })
        })]
      })
    }

    function Wv() {
      return (0, XF.jsxs)(XF.Fragment, {
        children: [Po.map((FF => {
          let {
            tile: jF,
            x: pF,
            z: HF
          } = FF;
          return (0, XF.jsx)("span", {
            className: RF()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: jF.district in uo
            }),
            style: Hv(pF + 1, HF + 1),
            children: hH[jF.district]
          }, jF.district)
        })), No.map((FF => {
          let {
            name: jF,
            x: pF,
            z: HF
          } = FF;
          return (0, XF.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: Hv(pF + 1, HF + 1),
            children: jF
          }, jF)
        }))]
      })
    }

    function tv(FF) {
      let {
        controller: jF
      } = FF;
      return (0, OF.j)(Bo, null), (0, XF.jsx)(XF.Fragment, {
        children: jF.getMarkers().map(((FF, jF) => (0, XF.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: Hv(FF.x, FF.z),
          children: ["npc" === FF.kind && (0, XF.jsx)(Qo.d, {
            icon: FF.face
          }), "place" === FF.kind && (0, XF.jsx)(hF.c, {
            itemName: ro[FF.place],
            amount: 0
          })]
        }, jF)))
      })
    }
    const Kv = (0, KF.memo)((function(FF) {
      let {
        plot: jF,
        animate: pF
      } = FF;
      const HF = (0, KF.useRef)(null),
        oF = (0, KF.useRef)(jF.state),
        vF = (0, KF.useRef)(null);
      return (0, KF.useLayoutEffect)((() => {
        var FF;
        const WF = oF.current;
        oF.current = jF.state, WF !== jF.state && (null === (FF = vF.current) || void 0 === FF || FF.cancel(), pF && !(0, sF.b)() && ("built" === jF.state ? vF.current = HF.current.animate(wo, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === jF.state && (vF.current = HF.current.animate(co, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [jF.state]), (0, KF.useEffect)((() => () => {
        var FF;
        null === (FF = vF.current) || void 0 === FF || FF.cancel()
      }), []), (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: jF.chunkX + So,
          y: jF.chunkZ + So,
          width: .84,
          height: .84
        }), (0, XF.jsx)("rect", {
          ref: HF,
          className: RF()("GreenvilleNavPlotRoof", {
            Loading: "loading" === jF.state,
            Built: "built" === jF.state,
            Mine: jF.mine
          }),
          x: jF.chunkX + So,
          y: jF.chunkZ + So,
          width: .84,
          height: .84
        })]
      })
    }));

    function zv(FF) {
      let {
        controller: jF,
        nav: pF
      } = FF;
      const HF = (0, OF.j)(Wo, jF.getView()),
        {
          t: oF
        } = (0, xF.C)(),
        vF = (0, KF.useRef)(null);
      return (0, XF.jsx)(Xj, {
        open: HF.open,
        onDismiss: jF.dismiss,
        title: oF("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, XF.jsxs)("div", {
          ref: vF,
          className: "GreenvilleMapFrame",
          children: [(0, XF.jsx)(vv, {
            controller: pF,
            full: !0
          }), (0, XF.jsx)(Cv, {
            frame: vF,
            nav: pF
          })]
        })
      })
    }

    function Cv(FF) {
      let {
        frame: jF,
        nav: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)(), oF = (0, Co.c)(jF, !0, "", 1);
      return (0, KF.useEffect)((() => {
        pF.setFullMapZoom(oF.view)
      }), [pF, oF.view]), (0, XF.jsx)(zo.e, {
        zoom: oF,
        zoomInLabel: HF("greenvilleGame:mapZoomIn"),
        zoomOutLabel: HF("greenvilleGame:mapZoomOut")
      })
    }
    var qv = pF(1688);

    function gv(FF) {
      let {
        controller: jF,
        onOpen: pF
      } = FF;
      const [HF, oF] = (0, KF.useState)((() => jF.isMapShown()));
      (0, OF.h)(Eo, (() => {
        oF(jF.isMapShown())
      }));
      const vF = (0, bF.e)(),
        {
          isTouchScreen: WF
        } = (0, TF.p)(["isTouchScreen"]),
        {
          t: tF
        } = (0, xF.C)(),
        [zF, CF] = (0, KF.useState)(null);
      return function(FF) {
        (0, KF.useLayoutEffect)((() => {
          if (!FF) return;
          const jF = FF.closest(".GreenvilleHudColumnStack"),
            pF = new ResizeObserver((() => {
              FF.offsetWidth > 0 && jF.style.setProperty("--greenville-map-width", `${FF.offsetWidth}px`)
            }));
          return pF.observe(FF), () => {
            pF.disconnect()
          }
        }), [FF])
      }(zF), (0, XF.jsx)("div", {
        className: RF()("GreenvilleNavRoom", {
          Hidden: vF || !HF
        }),
        children: (0, XF.jsxs)("button", {
          ref: CF,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": tF("greenvilleGame:map"),
          ...(0, qv.f)(pF, "pointerup"),
          onMouseDown: FF => {
            FF.preventDefault()
          },
          children: [(0, XF.jsx)(vv, {
            controller: jF
          }), (0, XF.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [WF && (0, XF.jsx)(yj.e, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !WF && (0, XF.jsx)(LF.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const iv = pF.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      lv = pF.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      sv = {
        area: bo,
        imageUrl: iv,
        city: !0
      },
      Zv = {
        area: Yo,
        imageUrl: lv,
        city: !1
      };

    function yv(FF) {
      return FF >= 75 ? "face-smile" : FF >= 50 ? "face-diagonal-mouth" : FF >= 25 ? "face-worried" : "face-dizzy"
    }

    function Jv(FF) {
      const jF = Math.round(FF);
      return `${jF>0?"+":""}${jF}%`
    }

    function Rv(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(tH, null);
      const pF = jF.getMood();
      return pF ? (0, XF.jsx)(DF.h, {
        placement: "statBars",
        children: (0, XF.jsx)(Dv, {
          mood: pF
        })
      }) : null
    }

    function Dv(FF) {
      let {
        mood: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)(), HF = function(FF) {
        const [, jF] = (0, KF.useState)(0);
        return (0, KF.useEffect)((() => {
          const pF = FF - performance.now();
          if (pF <= 0) return;
          const HF = window.setTimeout((() => {
            jF((FF => FF + 1))
          }), pF);
          return () => {
            window.clearTimeout(HF)
          }
        }), [FF]), FF > performance.now()
      }(jF.restedEndsAt), {
        energy: oF,
        breakEvenEnergy: vF,
        luckPercent: WF
      } = jF, tF = null !== WF && void 0 !== WF ? WF : jF.earningsPercent;
      return (0, XF.jsxs)("div", {
        className: RF()("GreenvilleMoodChip", {
          Exhausted: oF < 25,
          Rested: HF,
          Tired: !HF && oF < vF && oF >= 25,
          Drained: !HF && oF < 25
        }),
        role: "img",
        "aria-label": pF("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(oF)
        }),
        children: [(0, XF.jsx)(yj.e, {
          name: yv(oF),
          className: "GreenvilleMoodChipFace"
        }), HF && (0, XF.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: pF("greenvilleGame:moodRestedGlyph")
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${vF}%`
          },
          children: [(0, XF.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, XF.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,oF))/100})`
              }
            })
          }), (0, XF.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === WF && (0, XF.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, XF.jsx)(hF.c, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, XF.jsxs)("span", {
          className: RF()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(tF) > 0,
            Negative: Math.round(tF) < 0
          }),
          children: [null !== WF && (0, XF.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: pF("greenvilleGame:luck")
          }), Jv(tF)]
        }), jF.adBoosted && (0, XF.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, XF.jsx)(yj.e, {
            name: "bolt"
          })
        })]
      })
    }

    function hv(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(WH, null);
      const pF = jF.getPlace();
      return "hudHome" !== (null === pF || void 0 === pF ? void 0 : pF.kind) || null === pF.runStartedAt ? null : (0, XF.jsx)(bv, {
        startedAt: pF.runStartedAt
      })
    }

    function bv(FF) {
      let {
        startedAt: jF
      } = FF;
      const pF = Math.max(0, Math.floor(-(0, GH.e)(jF)));
      return (0, XF.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, XF.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(pF / 60), ":", String(pF % 60).padStart(2, "0")]
        })
      })
    }
    const Ov = "greenvilleSmugglerView",
      Yv = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class Xv extends ij {
      constructor(FF, jF, pF, HF, oF) {
        super(Yv, FF, jF), this.onBought = oF, this.purchases = void 0, this.day = 0, this.select = FF => {
          this.set({
            ...this.getView(),
            selected: FF
          })
        }, this.buy = FF => {
          const jF = this.getView();
          jF.open && this.purchases.hq() && !jF.soldOutSlots.includes(FF) && this.purchases.push([this.day, FF])
        }, this.purchases = new qj(HF, (FF => {
          let [jF, HF] = FF;
          pF(jF, HF)
        }), (() => {}))
      }
      Qq(FF) {
        if ("close" === FF[0]) return void this.close();
        const [, jF, pF, HF, oF, vF] = FF;
        null !== vF && this.purchases.takeAnswer();
        const WF = this.getView();
        if (null !== vF && !WF.open) return;
        this.day = jF;
        const [tF, KF] = null !== vF && void 0 !== vF ? vF : [null, null], zF = pF.findIndex(((FF, jF) => !oF.includes(jF))), CF = {
          open: !0,
          deals: pF,
          soldOutSlots: oF,
          selected: WF.open ? WF.selected : Math.max(0, zF),
          rotatesAtMs: Date.now() + HF,
          statusKey: null === tF ? KF : "greenvilleGame:smugglerBought",
          boughtSlot: tF
        };
        null === vF ? this.show(CF) : this.set(CF), null !== tF && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var Qv = pF(41048);
    const mv = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function Iv(FF) {
      let {
        deal: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)(), [HF, oF] = jF;
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsx)(Oj, {
          item: HF
        }), oF > 1 && ` ${pF("greenvilleGame:smugglerAmount",{amount:oF})}`]
      })
    }

    function Mv(FF, jF) {
      return FF.boughtSlot === jF ? "bought" : FF.soldOutSlots.includes(jF) ? "soldOut" : "forSale"
    }

    function Tv(FF) {
      let {
        state: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return (0, XF.jsxs)(XF.Fragment, {
        children: ["bought" === jF && (0, XF.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: pF("greenvilleGame:smugglerJustBought")
        }), "soldOut" === jF && (0, XF.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: pF("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const Lv = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function xv(FF) {
      let {
        view: jF,
        gold: pF,
        controller: HF
      } = FF;
      const {
        t: oF
      } = (0, xF.C)(), vF = jF.selected, WF = jF.deals[vF], [tF, , KF] = WF, zF = Mv(jF, vF), CF = KF > pF;
      return (0, XF.jsxs)(Mj, {
        icon: (0, XF.jsx)(Yj, {
          item: tF
        }),
        name: (0, XF.jsx)(Iv, {
          deal: WF
        }),
        badges: (0, XF.jsx)(Tv, {
          state: zF
        }),
        children: [(0, XF.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("dt", {
              children: oF("greenvilleGame:smugglerPrice")
            }), (0, XF.jsx)("dd", {
              children: (0, XF.jsx)(Pj, {
                amount: KF,
                dz: "forSale" === zF ? pF : void 0
              })
            })]
          })
        }), (0, XF.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === zF && CF && (0, XF.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: oF("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, XF.jsx)(Jj.l, {
            disabled: "forSale" !== zF || CF,
            onClick: () => {
              HF.buy(vF)
            },
            children: oF(Lv[zF])
          })]
        })]
      })
    }

    function fv(FF) {
      var jF;
      let {
        controller: pF
      } = FF;
      const HF = (0, OF.j)(Ov, pF.getView()),
        oF = oj(),
        {
          t: vF
        } = (0, xF.C)(),
        WF = (0, Qv.d)(mv, HF.rotatesAtMs, HF.open);
      return 0 === HF.deals.length ? null : (0, XF.jsxs)(Xj, {
        open: HF.open,
        onDismiss: pF.dismiss,
        title: vF("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, XF.jsx)(Fp, {
          children: (0, XF.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: WF
          })
        }),
        status: {
          speaker: vF("greenvilleGame:smugglerName"),
          line: vF(null !== (jF = HF.statusKey) && void 0 !== jF ? jF : "greenvilleGame:smugglerIntro")
        },
        children: [(0, XF.jsx)(mj, {
          roomy: !0,
          children: HF.deals.map(((FF, jF) => {
            const [vF, , WF] = FF, tF = Mv(HF, jF);
            return (0, XF.jsxs)(Ij, {
              icon: (0, XF.jsx)(Yj, {
                item: vF
              }),
              name: (0, XF.jsx)(Iv, {
                deal: FF
              }),
              selected: jF === HF.selected,
              locked: "soldOut" === tF,
              className: RF()("GreenvilleSmugglerPocket", {
                Bought: "bought" === tF
              }),
              onSelect: () => {
                pF.select(jF)
              },
              children: [(0, XF.jsx)(Tv, {
                state: tF
              }), (0, XF.jsx)(Pj, {
                amount: WF,
                dz: "forSale" === tF ? oF : void 0,
                inTile: !0
              })]
            }, jF)
          }))
        }), (0, XF.jsx)(xv, {
          view: HF,
          gold: oF,
          controller: pF
        })]
      })
    }
    const av = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      Vv = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function Ev(FF) {
      return FF ? `${FF.number}|${FF.street.name}` : ""
    }

    function dv(FF) {
      let {
        address: jF,
        large: pF,
        rootRef: HF
      } = FF;
      const oF = function(FF) {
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
        }(jF),
        vF = pF && "plot" === jF.kind ? jF.neighbourhood : null,
        WF = (0, KF.useRef)(null),
        tF = (0, KF.useRef)(null),
        zF = (0, KF.useRef)(oF),
        CF = (0, KF.useRef)({
          large: pF,
          top: 0,
          height: 0
        }),
        qF = (0, KF.useRef)([]),
        gF = (0, KF.useRef)(null);
      (0, KF.useLayoutEffect)((() => {
        const FF = zF.current;
        if (zF.current = oF, (0, sF.b)()) return;
        const jF = [];
        if (Ev(FF[0]) !== Ev(oF[0]) && jF.push(WF.current.animate(av, {
            duration: 180,
            easing: "ease-out"
          })), oF[1] && !FF[1] && jF.push(tF.current.animate(Vv, {
            duration: 220,
            easing: "ease-out"
          })), jF.length > 0) {
          for (const FF of qF.current) FF.cancel();
          qF.current = jF
        }
      }), [Ev(oF[0]), Ev(oF[1])]), (0, KF.useLayoutEffect)((() => {
        var FF;
        const jF = HF.current,
          oF = CF.current;
        CF.current = {
          large: pF,
          top: jF.offsetTop,
          height: jF.offsetHeight
        }, oF.large === pF || 0 === oF.height || 0 === jF.offsetHeight || (0, sF.b)() || (null === (FF = gF.current) || void 0 === FF || FF.cancel(), gF.current = jF.animate([{
          transform: `translateY(${oF.top-jF.offsetTop}px) scale(${oF.height/jF.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [pF, vF, Ev(oF[0]), Ev(oF[1])]), (0, KF.useEffect)((() => {
        const FF = HF.current,
          jF = new ResizeObserver((() => {
            CF.current = {
              ...CF.current,
              top: FF.offsetTop,
              height: FF.offsetHeight
            }
          }));
        return jF.observe(FF.parentElement), () => {
          var FF;
          jF.disconnect();
          for (const jF of qF.current) jF.cancel();
          null === (FF = gF.current) || void 0 === FF || FF.cancel()
        }
      }), [HF]);
      const [iF, lF] = oF;
      return (0, XF.jsxs)("div", {
        ref: HF,
        className: RF()("GreenvilleNavSign", {
          Large: pF
        }),
        children: [(0, XF.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== vF && (0, XF.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: vF
          }), (0, XF.jsx)(nv, {
            blade: iF,
            textRef: WF
          })]
        }), lF && (0, XF.jsx)("div", {
          ref: tF,
          className: "GreenvilleNavBlade",
          children: (0, XF.jsx)(nv, {
            blade: lF
          })
        })]
      })
    }

    function nv(FF) {
      let {
        blade: jF,
        textRef: pF
      } = FF;
      return (0, XF.jsxs)("span", {
        ref: pF,
        className: "GreenvilleNavBladeText",
        children: [null !== jF.number && (0, XF.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: jF.number
        }), (0, XF.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [jF.street.shortName, " ", (0, XF.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: jF.street.suffix
          })]
        })]
      })
    }
    const Bv = "4rem",
      Av = `translateY(${Bv}) scale(1.4)`,
      Uv = [{
        transform: Av,
        opacity: 0
      }, {
        transform: Av,
        opacity: 1,
        offset: .12
      }, {
        transform: Av,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      ev = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function Gv(FF) {
      var jF;
      let {
        controller: pF,
        nav: HF
      } = FF;
      (0, OF.j)(WH, null), (0, OF.j)(Eo, null);
      const {
        t: oF
      } = (0, xF.C)(), vF = (0, bF.e)(), WF = (0, KF.useRef)(null), tF = (0, KF.useRef)(null), zF = (0, KF.useRef)(null), CF = (0, KF.useRef)(null), qF = (0, KF.useRef)(null), gF = (0, KF.useRef)(null), iF = (0, kj.h)("hiddenPlayerNames"), lF = pF.getPlace(), ZF = HF.getAddress(), yF = HF.isInSewers(), JF = lF && function(FF, jF, pF, HF, oF) {
        if (HF) return {
          key: "sewers",
          name: FF("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (jF.kind) {
          case "hudTown":
            return "city" !== jF.place ? {
              key: jF.place,
              name: FF(`greenvilleGame:${jF.place}`),
              eyebrow: null
            } : "tile" === pF.kind ? {
              key: `place|${hH[pF.district]}`,
              name: hH[pF.district],
              eyebrow: null
            } : "outside" === pF.kind ? {
              key: "city|outside",
              name: FF("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const pF = QH(FF, jF.place);
            return {
              key: `place|${pF}`,
              name: pF,
              eyebrow: null
            }
          }
          case "hudHome": {
            const pF = jF.isOwner ? FF("greenvilleGame:placeYourHouse") : FF("greenvilleGame:homePlayersHouse", {
                player: (0, qH.e)(jF.ownerName, oF)
              }),
              HF = `home|${jF.ownerName}|${jF.houseName}`;
            return null === jF.houseName ? {
              key: HF,
              name: pF,
              eyebrow: null
            } : {
              key: HF,
              name: jF.houseName,
              eyebrow: pF
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: FF("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(oF, lF, ZF, yF, iF), RF = JF ? JF.key : null;
      if ((0, KF.useLayoutEffect)((() => {
          var FF, jF, pF, HF;
          if (null === RF) return null === (pF = CF.current) || void 0 === pF || pF.cancel(), void(null === (HF = qF.current) || void 0 === HF || HF.cancel());
          if (WF.current === RF) return;
          if (WF.current = RF, vF) return;
          const oF = (0, sF.b)();
          null === (FF = CF.current) || void 0 === FF || FF.cancel(), CF.current = tF.current.animate(oF ? ev : Uv, {
            duration: oF ? 400 : 2200
          }), null === (jF = qF.current) || void 0 === jF || jF.cancel(), !oF && zF.current && (qF.current = zF.current.animate(function(FF) {
            const jF = `0 calc(${Bv} + ${(1.4-1)*FF}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: jF,
              offset: .12
            }, {
              translate: jF,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(tF.current.offsetHeight), {
            duration: 2200
          }))
        }), [RF]), (0, KF.useEffect)((() => () => {
          var FF, jF;
          null === (FF = CF.current) || void 0 === FF || FF.cancel(), null === (jF = qF.current) || void 0 === jF || jF.cancel()
        }), []), !lF) return null;
      let DF = "outside" === ZF.kind || yF ? null : ZF;
      return !JF || "plot" !== ZF.kind && "tile" !== ZF.kind ? JF && DF && (null === (jF = gF.current) || void 0 === jF ? void 0 : jF.key) === JF.key && (DF = gF.current.address) : gF.current = {
        key: JF.key,
        address: ZF
      }, (0, XF.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [JF && (0, XF.jsx)(Sv, {
          title: JF,
          tagRef: tF,
          job: yF || "hudJob" !== lF.kind ? null : lF,
          home: yF || "hudHome" !== lF.kind ? null : lF,
          sewers: yF
        }), DF && (0, XF.jsx)(dv, {
          address: DF,
          large: !JF,
          rootRef: zF
        })]
      })
    }

    function Sv(FF) {
      let {
        title: jF,
        tagRef: pF,
        job: HF,
        home: oF,
        sewers: vF
      } = FF;
      return (0, XF.jsxs)("div", {
        ref: pF,
        className: RF()("GreenvillePlaceTag", {
          Sewers: vF
        }),
        role: "status",
        children: [null !== jF.eyebrow && (0, XF.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: jF.eyebrow
        }), (0, XF.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: jF.name
        }), HF && (0, XF.jsx)(wv, {
          job: HF
        }), oF && (0, XF.jsx)(uv, {
          home: oF
        })]
      })
    }

    function wv(FF) {
      let {
        job: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)(), {
        level: HF,
        expInto: oF,
        expNeeded: vF
      } = jF, WF = 0 === vF;
      return (0, XF.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, XF.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, XF.jsx)(hF.c, {
            itemName: YH[jF.job],
            amount: 0
          })
        }), (0, XF.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: pF("greenvilleGame:levelShort", {
            level: HF
          })
        }), (0, XF.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": WF ? 100 : Math.round(oF / vF * 100),
          children: (0, XF.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${WF?1:Math.min(1,oF/vF)})`
            }
          })
        }), !WF && (0, XF.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, NF.h)(oF), "/", (0, NF.h)(vF)]
        }), WF && (0, XF.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: pF("greenvilleGame:levelMax")
        }), null !== jF.status && (0, XF.jsx)(cv, {
          status: jF.status
        })]
      })
    }

    function cv(FF) {
      let {
        status: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      switch (jF.kind) {
        case "hudTier":
          return (0, XF.jsxs)("span", {
            className: RF()("GreenvillePlaceChip", {
              Locked: jF.locked
            }),
            children: [jF.locked && (0, XF.jsx)(yj.e, {
              name: "lock"
            }), pF(`greenvilleGame:${jF.tierKey}`)]
          });
        case "hudBay":
          return (0, XF.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [pF("greenvilleGame:demolitionBayObject", {
              material: pF(`greenvilleGame:${jF.materialKey}`),
              object: pF(`greenvilleGame:${jF.objectKey}`)
            }), (0, XF.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, XF.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${jF.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, XF.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: pF("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, XF.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: pF("greenvilleGame:farmGoldenChance", {
              percent: jF.goldenPercent
            })
          })
      }
    }

    function uv(FF) {
      let {
        home: jF
      } = FF;
      const {
        t: pF
      } = (0, xF.C)();
      return jF.pvp || jF.parkour || !jF.visitorsAllowed ? (0, XF.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [jF.pvp && (0, XF.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: pF("greenvilleGame:houseChipPvp")
        }), jF.parkour && (0, XF.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: pF("greenvilleGame:houseChipParkour")
        }), !jF.visitorsAllowed && (0, XF.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, XF.jsx)(yj.e, {
            name: "lock"
          }), pF("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const rv = "greenvilleTutorialView",
      kv = "target",
      Pv = "home",
      Nv = `${tF}go`,
      FW = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function jW(FF) {
      return null === FF ? "" : "jobs" === FF.kind ? FF.kind : `${FF.owner}|${FF.lineKey}|${FF.action}`
    }
    class pW {
      constructor(FF, jF, pF, HF, oF, vF) {
        this.markers = FF, this.Hq = jF, this.send = pF, this.pacer = HF, this.celebrate = oF, this.nav = vF, this.view = FW, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(Nv)
        }, this.goTo = FF => {
          this.waiting = this.waiting.filter((FF => {
            let {
              command: jF
            } = FF;
            return !jF.startsWith(`${Nv} `)
          })), this.press(`${Nv} ${FF}`)
        }, this.skip = FF => {
          this.press(`${tF}skip ${FF}`)
        }, this.Di = FF => {
          const jF = this.view.picker;
          null === jF || jF.movingIn || FF === this.picks.getLatest() || (this.picks.pushLatest(FF), this.set({
            ...this.view,
            picker: {
              ...jF,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const FF = this.view.picker;
          null === FF || FF.movingIn || (this.queue({
            command: `${tF}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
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
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const FF = this.view.picker;
          null !== FF && void 0 !== FF && FF.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...FF,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new gj("", HF, (FF => {
          pF(`${tF}try ${FF}`)
        }), this.showLatestPick), this.unsubscribePacer = HF.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      Qq(FF) {
        switch (FF[0]) {
          case "tutCard": {
            const [, jF, pF, HF, oF, vF, WF, tF, KF] = FF;
            this.setCard({
              kind: "step",
              owner: jF,
              lineKey: pF,
              byDevice: HF,
              count: oF,
              goal: vF,
              action: WF,
              target: tF && {
                x: tF[0],
                y: tF[1],
                z: tF[2],
                labelKey: tF[3]
              },
              skippable: KF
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
            var jF;
            const [, pF, HF, oF] = FF, vF = this.view.picker;
            oF && this.picks.takeAnswer(), this.picks.confirm(HF), this.set({
              ...this.view,
              picker: {
                houses: pF.map((FF => {
                  let [jF, pF, HF] = FF;
                  return {
                    schemName: jF,
                    icon: pF,
                    titleKey: HF
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (jF = null === vF || void 0 === vF ? void 0 : vF.movingIn) && void 0 !== jF && jF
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
          jF = this.getTarget();
        return null === FF || jF && Math.hypot(jF.x - FF[0], jF.z - FF[1]) < 12 ? null : FF
      }
      frame(FF, jF) {
        if (this.markers.setRender(FF), !this.markers.hasMarkers()) return;
        const pF = this.getTarget();
        pF && this.markers.update(kv, pF.x, pF.y + 1, pF.z, jF);
        const HF = jF && this.getShownHome();
        HF && this.markers.update(Pv, HF[0], 2, HF[1], jF)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(FF) {
        jW(FF) !== jW(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((FF => {
          let {
            picker: jF
          } = FF;
          return jF
        }))), this.set({
          ...this.view,
          card: FF
        });
        const jF = this.getTarget();
        this.nav.setGoal(jF && {
          x: jF.x,
          z: jF.z
        })
      }
      set(FF) {
        this.view = FF, this.Hq(FF)
      }
      press(FF) {
        const jF = this.waiting.some((jF => jF.command === FF));
        this.pressed.has(FF) || jF || (this.pressed.set(FF, setTimeout((() => {
          this.pressed.delete(FF)
        }), 3e3)), this.queue({
          command: FF,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const FF of this.pressed.values()) clearTimeout(FF);
        this.pressed.clear()
      }
      queue(FF) {
        this.waiting.push(FF), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((FF => {
          let {
            picker: jF
          } = FF;
          return !jF
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const HW = "GreenvilleHousePickerTitle";

    function oW() {}

    function vW(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(rv, null);
      const pF = jF.getView().picker;
      return (0, XF.jsx)(bj.b, {
        show: null !== pF,
        forcePointerUnlock: null !== pF,
        close: oW,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== pF && (0, XF.jsx)(WW, {
          picker: pF,
          controller: jF
        })
      })
    }

    function WW(FF) {
      let {
        picker: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": HW,
        children: [(0, XF.jsx)("h2", {
          id: HW,
          className: "GreenvilleHousePickerTitle",
          children: HF("greenvilleGame:tutPickerTitle")
        }), (0, XF.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: jF.houses.map((FF => {
            let {
              schemName: oF,
              icon: vF,
              titleKey: WF
            } = FF;
            const tF = oF === jF.selected;
            return (0, XF.jsxs)("button", {
              type: "button",
              className: RF()("GreenvilleHousePickerHouse", {
                Selected: tF
              }),
              "aria-pressed": tF,
              disabled: jF.movingIn,
              "data-pad-default-focus": tF || void 0,
              onClick: () => {
                pF.Di(oF)
              },
              children: [(0, XF.jsx)("img", {
                src: `/textures/games/greenville/${vF}`,
                alt: "",
                draggable: !1
              }), (0, XF.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: HF(`greenvilleGame:${WF}`)
              })]
            }, oF)
          }))
        }), (0, XF.jsx)(Jj.l, {
          className: "GreenvilleHousePickerMoveIn",
          loading: jF.movingIn,
          onClick: pF.moveIn,
          children: HF("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var tW = pF(40822);
    const KW = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function zW(FF) {
      let {
        controller: jF,
        hud: pF
      } = FF;
      (0, OF.j)(rv, null);
      const HF = jF.getView().card;
      return (0, XF.jsxs)(XF.Fragment, {
        children: ["step" === (null === HF || void 0 === HF ? void 0 : HF.kind) && (0, XF.jsx)(CW, {
          card: HF,
          controller: jF,
          hud: pF
        }), "jobs" === (null === HF || void 0 === HF ? void 0 : HF.kind) && (0, XF.jsx)(qW, {
          card: HF,
          controller: jF
        })]
      })
    }

    function CW(FF) {
      let {
        card: jF,
        controller: pF,
        hud: HF
      } = FF;
      const {
        t: oF
      } = (0, xF.C)(), {
        isTouchScreen: vF
      } = (0, TF.p)(["isTouchScreen"]);
      (0, OF.j)(WH, null);
      const WF = HF.getPlace(),
        tF = "hudJob" === (null === WF || void 0 === WF ? void 0 : WF.kind) && "quarry" === WF.place,
        KF = oF(`greenvilleGame:${jF.lineKey}${jF.byDevice&&vF?"Touch":""}`, {
          count: (0, NF.h)(jF.count),
          goal: (0, NF.h)(jF.goal),
          target: jF.target && oF(jF.target.labelKey)
        }),
        zF = jF.goal > 0,
        CF = "go" === jF.action && (0, XF.jsxs)(Jj.l, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: pF.go,
          children: [oF("greenvilleGame:tutGo"), !vF && !tF && (0, XF.jsx)(LF.e, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, XF.jsxs)(iW, {
        heading: (0, XF.jsxs)(XF.Fragment, {
          children: [(0, XF.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: KF
          }), zF && (0, XF.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, NF.h)(Math.min(jF.count, jF.goal)), "/", (0, NF.h)(jF.goal)]
          })]
        }),
        compactAction: CF,
        children: [zF && (0, XF.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, XF.jsx)("span", {
            style: {
              width: `${Math.min(100,100*jF.count/jF.goal)}%`
            }
          })
        }), (CF || jF.skippable) && (0, XF.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [CF, jF.skippable && (0, XF.jsx)(gW, {
            owner: jF.owner,
            controller: pF
          })]
        })]
      })
    }

    function qW(FF) {
      let {
        card: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsxs)(iW, {
        heading: (0, XF.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: HF("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, XF.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: jF.places.map((FF => (0, XF.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, XF.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, XF.jsx)(hF.c, {
                itemName: YH[KW[FF]],
                amount: 0
              })
            }), (0, XF.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: QH(HF, FF)
            }), (0, XF.jsx)(Jj.l, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                pF.goTo(FF)
              },
              children: HF("greenvilleGame:tutGo")
            })]
          }, FF)))
        }), (0, XF.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, XF.jsx)(gW, {
            owner: "guide",
            controller: pF
          })
        })]
      })
    }

    function gW(FF) {
      let {
        owner: jF,
        controller: pF
      } = FF;
      const {
        t: HF
      } = (0, xF.C)();
      return (0, XF.jsx)(Jj.g, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          pF.skip(jF)
        },
        children: HF("guide" === jF ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function iW(FF) {
      let {
        heading: jF,
        compactAction: pF,
        children: HF
      } = FF;
      const oF = (0, tW.g)(),
        [vF, WF] = (0, KF.useState)(!1),
        tF = oF && !vF;
      return (0, XF.jsxs)("div", {
        className: RF()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: tF
        }),
        children: [(0, XF.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [oF && (0, XF.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": vF,
            ...(0, qv.f)((() => {
              WF(!vF)
            }), "pointerup"),
            children: [jF, (0, XF.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: vF ? "\u25b4" : "\u25be"
            })]
          }), !oF && jF, tF && pF]
        }), !tF && HF]
      })
    }

    function lW(FF) {
      let {
        controller: jF
      } = FF;
      (0, OF.j)(rv, null), (0, OF.j)(no, null);
      const {
        isTouchScreen: pF
      } = (0, TF.p)(["isTouchScreen"]), {
        t: HF
      } = (0, xF.C)(), oF = jF.getTarget(), vF = jF.getShownHome();
      return null === oF && null === vF ? null : (0, XF.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== oF && (0, XF.jsx)(po, {
          bind: jF.markers.bindMarker(kv),
          house: !0,
          label: HF(oF.labelKey),
          extra: pF && (0, XF.jsx)(yj.e, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, XF.jsx)(yj.e, {
            name: "flag"
          })
        }), null !== vF && (0, XF.jsx)(po, {
          bind: jF.markers.bindMarker(Pv),
          house: !0,
          label: HF("greenvilleGame:tutMarkHome"),
          children: (0, XF.jsx)(yj.e, {
            name: "house"
          })
        })]
      })
    }
    const sW = function(FF, jF, pF, oF) {
      let vF, {
        localPlayerId: WF
      } = oF;
      const tF = new fH((FF => {
          zF.l.Hq(xH, FF)
        })),
        sF = new yF((FF => {
          zF.l.Hq(ZF, FF)
        }), tF.holdFor),
        JF = {
          onGain: () => {
            vF.playSound(WF, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (FF, jF) => {
            vF.playSound(WF, "pickUp", .3, 1 + .5 * FF / Math.max(1, jF - 1))
          }
        },
        RF = [],
        DF = {
          open: FF => {
            for (const jF of RF) jF !== FF && jF.onMenuClosed();
            (0, iF.E)()
          },
          close: iF.k,
          dismiss: iF.n
        },
        hF = new CF.e,
        bF = new yp((FF => {
          zF.l.Hq(sp, FF)
        }), DF, (FF => {
          vF.sendCommand(null === FF ? HF : `${HF} ${FF}`)
        }), hF),
        OF = new Zj((FF => {
          zF.l.Hq(lj, FF)
        }), DF, (FF => {
          vF.sendCommand(`demolition pick ${FF}`)
        }), hF),
        YF = new dj((FF => {
          zF.l.Hq(Vj, FF)
        }), DF, (FF => {
          vF.sendCommand(`garage pick ${FF}`)
        }), hF),
        XF = new eH((FF => {
          zF.l.Hq(AH, FF)
        })),
        QF = new KH((FF => {
          zF.l.Hq(WH, FF)
        }), (FF => {
          zF.l.Hq(tH, FF)
        })),
        mF = new Uo(function(FF) {
          return "profIsland" === FF ? Zv : sv
        }(pF), (FF => {
          zF.l.Hq(Eo, FF)
        }), (FF => {
          zF.l.Hq(no, FF)
        }), (FF => {
          zF.l.Hq(Bo, FF)
        })),
        IF = new Ko((FF => {
          zF.l.Hq(Wo, FF)
        }), DF, mF);
      let MF = null,
        TF = null;
      const LF = new uj((FF => {
          zF.l.Hq(wj, FF)
        }), (FF => {
          zF.l.Hq(cj, FF)
        }), DF, (FF => {
          vF.sendCommand(FF)
        }), hF),
        xF = new Ep((FF => {
          zF.l.Hq(fp, FF)
        }), (FF => {
          zF.l.Hq(ap, FF)
        }), DF, (FF => {
          vF.sendCommand(FF)
        }), hF),
        fF = new Xv((FF => {
          zF.l.Hq(Ov, FF)
        }), DF, ((FF, jF) => {
          vF.sendCommand(`smuggle ${FF} ${jF}`)
        }), hF, (() => {
          (0, qF.e)(vF, WF)
        }));
      RF.push(bF, OF, YF, LF, xF, fF, IF);
      let aF = null,
        VF = null,
        EF = null;
      return {
        onCreate: FF => {
          vF = FF, mF.start(FF), MF = new vo(XF), TF = new pW(new lF.e(oo, "greenvilleGame:marketDistance"), (FF => {
            zF.l.Hq(rv, FF)
          }), (jF => {
            FF.sendCommand(jF)
          }), hF, tF.celebrate, mF), aF = (0, iF.P)((0, KF.createElement)(KF.Fragment, null, (0, KF.createElement)(uF, {
            controller: sF
          }), (0, KF.createElement)(dH, {
            controller: tF
          }), (0, KF.createElement)(Fo, {
            market: XF,
            markers: MF
          }), (0, KF.createElement)(lW, {
            controller: TF
          }), (0, KF.createElement)(vW, {
            controller: TF
          }), (0, KF.createElement)(wH, {
            controller: XF
          }), (0, KF.createElement)(Gv, {
            controller: QF,
            nav: mF
          }), (0, KF.createElement)(Rv, {
            controller: QF
          }), (0, KF.createElement)(mH, {
            controller: QF
          }, (0, KF.createElement)(zW, {
            controller: TF,
            hud: QF
          }), (0, KF.createElement)(Kj, {
            sounds: JF
          }), (0, KF.createElement)(gv, {
            controller: mF,
            onOpen: IF.open
          }), (0, KF.createElement)(vH, {
            controller: xF
          }), (0, KF.createElement)(uH, {
            controller: XF
          }), (0, KF.createElement)(lp, {
            controller: LF
          })), (0, KF.createElement)(hv, {
            controller: QF
          })), {
            content: (0, KF.createElement)(KF.Fragment, null, (0, KF.createElement)(hp, {
              controller: bF
            }), (0, KF.createElement)(aj, {
              controller: OF
            }), (0, KF.createElement)(Aj, {
              controller: YF
            }), (0, KF.createElement)(ip, {
              controller: LF
            }), (0, KF.createElement)(HH, {
              controller: xF
            }), (0, KF.createElement)(fv, {
              controller: fF
            }), (0, KF.createElement)(zv, {
              controller: IF,
              nav: mF
            })),
            onClose: () => {
              for (const FF of RF) FF.onMenuClosed()
            }
          }), VF = (0, iF.K)(IF.open), EF = (0, gF.s)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: IF.open
          })
        },
        onClose: () => {
          aF(), VF(), EF(), mF.dispose(), tF.dispose(), sF.dispose(), bF.dropPresses(), OF.dropPresses(), YF.dropPresses(), MF.waypoints.dispose(), LF.dropPresses(), xF.dropPresses(), TF.dispose(), fF.dropPresses(), hF.dispose()
        },
        onAfterRender: (FF, jF) => {
          const pF = vF.getPositionView(WF);
          MF.frame(jF, pF), TF.frame(jF, pF), mF.frame(jF, pF, vF.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (FF, jF) => {
          "greenvilleBackpack" === FF ? sF.Qq(jF) : "greenvilleOreBuyer" === FF ? bF.Qq(jF) : "greenvilleLumberMill" === FF ? LF.Qq(jF) : "greenvilleDemolition" === FF ? OF.Qq(jF) : "greenvilleGarage" === FF ? YF.Qq(jF) : "greenvilleFarmBoard" === FF ? xF.Qq(jF) : "greenvilleSmuggler" === FF ? fF.Qq(jF) : "greenvilleMarket" === FF ? XF.Qq(jF) : "greenvilleHud" === FF ? QF.Qq(jF) : "greenvilleLevelUp" === FF ? tF.Qq(jF) : "greenvillePlots" === FF ? mF.Qq(jF) : "greenvilleMapMarkers" === FF ? mF.receiveMarkers(jF) : "greenvilleTutorial" === FF && TF.Qq(jF)
        }
      }
    }
  },
  41967: (FF, jF, pF) => {
    function HF(FF) {
      return document.querySelector(`.HotBar [data-inven-idx="${FF}"]`)
    }
    pF.d(jF, {
      b: () => HF
    })
  },
  41981: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => tF,
      e: () => WF
    });
    var HF = pF(10797);
    const oF = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      vF = [150, 150, 150],
      WF = -2147483648;
    class tF {
      constructor(FF) {
        this.averages = FF, this.byId = new Map
      }
      get(FF) {
        var jF, pF, WF, tF, KF;
        const zF = this.byId.get(FF);
        if (void 0 !== zF) return zF;
        const CF = null !== (jF = null === (pF = HF.i[FF]) || void 0 === pF ? void 0 : pF.name) && void 0 !== jF ? jF : "",
          qF = CF.split("|")[0],
          gF = null !== (WF = this.averages[CF]) && void 0 !== WF ? WF : this.averages[qF],
          iF = null !== (tF = null !== (KF = null === gF || void 0 === gF ? void 0 : gF[0]) && void 0 !== KF ? KF : oF[qF]) && void 0 !== tF ? tF : 0 === (null === gF || void 0 === gF ? void 0 : gF.length) ? null : vF;
        return this.byId.set(FF, iF), iF
      }
      getDrawnIds() {
        const FF = new Uint8Array(65536);
        for (let jF = 1; jF < 65536; jF++) void 0 !== HF.i[jF] && null !== this.get(jF) && (FF[jF] = 1);
        return FF
      }
      drawPixel(FF, jF, pF, HF, oF, vF) {
        const tF = function(FF, jF, pF) {
            const HF = FF - jF + (FF - pF);
            return Math.max(.65, Math.min(1.2, .97 + .055 * HF))
          }(HF, oF === WF ? HF : oF, vF === WF ? HF : vF),
          KF = this.get(pF);
        FF[jF] = KF[0] * tF, FF[jF + 1] = KF[1] * tF, FF[jF + 2] = KF[2] * tF, FF[jF + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);