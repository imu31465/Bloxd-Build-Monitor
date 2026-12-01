export const id = 238;
export const ids = [238];
export const modules = {
  36164: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe,
      h: () => Ne,
      i: () => Ee
    });
    var Be = Pe(59);
    const fe = new class {
      constructor() {
        this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
      }
      getInFlight(ee) {
        var Me;
        return null !== (Me = this.inFlight.get(ee)) && void 0 !== Me ? Me : 0
      }
      setInFlight(ee, Me) {
        this.getInFlight(ee) !== Me && (this.inFlight.set(ee, Me), this.notify())
      }
      subscribe(ee) {
        return this.listeners.add(ee), () => {
          this.listeners.delete(ee)
        }
      }
      getLanding(ee) {
        var Me, Pe;
        return null !== (Me = null === (Pe = this.landings.get(ee)) || void 0 === Pe ? void 0 : Pe.at(-1)) && void 0 !== Me ? Me : null
      }
      hasLanding(ee, Me) {
        var Pe, Be;
        return null !== (Pe = null === (Be = this.landings.get(ee)) || void 0 === Be ? void 0 : Be.includes(Me)) && void 0 !== Pe && Pe
      }
      addLanding(ee, Me) {
        var Pe;
        const Be = null !== (Pe = this.landings.get(ee)) && void 0 !== Pe ? Pe : [];
        return this.landings.set(ee, [...Be, Me]), this.notify(), () => {
          this.landings.set(ee, this.landings.get(ee).filter((ee => ee !== Me))), this.notify()
        }
      }
      notify() {
        for (const ee of this.listeners) ee()
      }
    };

    function Ee(ee, Me) {
      const [Pe, Ee] = (0, Be.useState)((() => fe.getInFlight(ee)));
      return (0, Be.useLayoutEffect)((() => {
        const Me = () => {
          Ee(fe.getInFlight(ee))
        };
        return Me(), fe.subscribe(Me)
      }), [ee]), Math.max(0, Me - Pe)
    }

    function Ne(ee, Me) {
      let Pe = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
      (0, Be.useLayoutEffect)((() => {
        if (Pe) return fe.addLanding(ee, Me.current)
      }), [ee, Me, Pe])
    }
  },
  42143: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    var Be = Pe(42152);
    async function fe() {
      const {
        averageColors: ee
      } = await Pe.e(249).then((() => Pe(36333)));
      return new Be.d(ee)
    }
  },
  42127: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Fe
    });
    var Be = Pe(39206),
      fe = Pe(1355),
      Ee = Pe(1415),
      Ne = Pe(41046),
      Qe = Pe(41108);
    class Fe {
      constructor(ee, Me) {
        var Pe;
        this.classes = ee, this.distanceKey = Me, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.Jd = !1, this.nS = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.nS), null === (Pe = window.visualViewport) || void 0 === Pe || Pe.addEventListener("resize", this.nS)
      }
      bindMarker(ee) {
        const Me = this.refs.get(ee);
        if (Me) return Me;
        const Pe = Me => {
          var Be;
          null === (Be = this.markers.get(ee)) || void 0 === Be || Be.stopObserving(), this.markers.delete(ee), Me && !this.Jd ? (this.markers.set(ee, this.mount(Me)), this.refs.set(ee, Pe)) : this.refs.delete(ee)
        };
        return this.refs.set(ee, Pe), Pe
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ee) {
        this.render = ee
      }
      update(ee, Me, Pe, Be, fe) {
        const Ee = this.markers.get(ee);
        Ee && (Ee.target ??= [0, 0, 0], Ee.target[0] = Me, Ee.target[1] = Pe, Ee.target[2] = Be, this.place(Ee), this.fE(Ee, fe && Math.hypot(Me - fe[0], Pe - fe[1], Be - fe[2])))
      }
      dispose() {
        var ee;
        this.Jd = !0, window.removeEventListener("resize", this.nS), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", this.nS);
        for (const Me of this.markers.values()) Me.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ee) {
        const {
          render: Me,
          viewport: Pe
        } = this;
        if (!Me || !ee.target) return;
        const Be = (50 - Me.screenBandPct.y) / 100 * Pe.height,
          fe = {
            x: ee.halfSize.width + 8,
            top: ee.halfSize.height + 8,
            bottom: ee.halfSize.height + ee.labelsBelow + Be
          },
          Ee = Me.projectWorldPosToViewport(ee.target),
          Fe = null !== Ee && void 0 !== Ee ? Ee : Me.projectWorldPosToScreenPos(ee.target),
          ge = (0, Qe.e)({
            x: Fe.x,
            y: Fe.y,
            text: Ee
          }, fe, Pe);
        (0, Ne.c)(ee.root, Math.round(100 * ge.x) / 100, Math.round(100 * ge.y) / 100)
      }
      fE(ee, Me) {
        if (null === Me) return void(null !== ee.metres && (ee.metres = null, ee.distance.textContent = ""));
        const Pe = Date.now();
        (null === ee.metres || (0, Be.d)(Me, ee.metres, ee.metresShownAt)) && (ee.metres = Math.round(Me), ee.metresShownAt = Pe, ee.distance.textContent = (0, fe.v)(Ee.e.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ee.metres)
        }))
      }
      mount(ee) {
        const Me = {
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
          Pe = ee.querySelector(`.${this.classes.labels}`),
          Be = new ResizeObserver((() => {
            Me.halfSize = {
              width: Math.max(ee.offsetWidth, Pe.offsetWidth) / 2,
              height: ee.offsetHeight / 2
            }, Me.labelsBelow = Pe.offsetTop + Pe.offsetHeight - ee.offsetHeight, this.place(Me)
          }));
        return Be.observe(ee, {
          box: "border-box"
        }), Be.observe(Pe, {
          box: "border-box"
        }), Me.stopObserving = () => {
          Be.disconnect()
        }, Me
      }
    }
  },
  42133: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => dN
    });
    const Be = "ore sell",
      fe = "lumber ",
      Ee = "farm ",
      Ne = ["market", "demolition", "mining", "woodcutting", "farming"],
      Qe = "tutorial ";
    var Fe = Pe(59),
      ge = Pe(26),
      Ue = Pe(41147),
      Ke = Pe(41259),
      ke = Pe(3551),
      ie = Pe(3547),
      de = Pe(42127),
      me = Pe(4545);
    const Oe = "greenvilleBackpackView";
    class Re {
      constructor(ee, Me) {
        this.cU = ee, this.onCentredBurst = Me, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
      }
      getView() {
        return this.view
      }
      ZK(ee) {
        if ("hide" === ee[0]) this.view = null;
        else if ("show" === ee[0]) {
          var Me, Pe;
          const Be = ee[3];
          this.view = {
            TK: ee[1],
            shardsPerItem: ee[2],
            total: Be.reduce(((ee, Me) => {
              let [, Pe] = Me;
              return ee + Pe
            }), 0),
            contents: Be,
            arrival: null,
            showToken: ++this.showToken,
            unload: null !== (Me = null === (Pe = this.view) || void 0 === Pe ? void 0 : Pe.unload) && void 0 !== Me ? Me : null
          }
        } else {
          if (null === this.view) return void console.warn(`[greenville] backpack ${ee[0]} with no backpack shown`);
          if ("unload" === ee[0]) {
            const Me = this.view.total >= this.view.TK && !(0, me.d)();
            this.view = {
              ...this.view,
              unload: {
                token: ++this.unloadToken,
                items: ee[1],
                bursting: Me
              }
            }, Me && this.startBurst()
          } else {
            var Be, fe;
            const Me = ee[1],
              Pe = this.view.contents.find((ee => {
                let [Pe] = ee;
                return Pe === Me
              })),
              Ee = this.view.contents.filter((ee => {
                let [Pe] = ee;
                return Pe !== Me
              })),
              Ne = null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe[1]) && void 0 !== Be ? Be : 0,
              Qe = null !== (fe = null === Pe || void 0 === Pe ? void 0 : Pe[2]) && void 0 !== fe ? fe : 0;
            "shard" === ee[0] ? this.view = {
              ...this.view,
              contents: [...Ee, [Me, Ne, Qe + 1]]
            } : this.view = {
              ...this.view,
              total: this.view.total + 1,
              contents: [...Ee, [Me, Ne + 1, 0]],
              arrival: {
                item: Me,
                token: ++this.arrivalToken,
                fromShards: Qe > 0
              }
            }
          }
        }
        this.cU(this.view)
      }
      dispose() {
        null !== this.burstTimer && (window.clearTimeout(this.burstTimer), this.burstTimer = null)
      }
      startBurst() {
        this.dispose(), this.onCentredBurst(900), this.burstTimer = window.setTimeout((() => {
          var ee;
          this.burstTimer = null;
          const Me = null === (ee = this.view) || void 0 === ee ? void 0 : ee.unload;
          Me && (this.view = {
            ...this.view,
            unload: {
              ...Me,
              bursting: !1
            }
          }, this.cU(this.view))
        }), 900)
      }
    }
    var ue = Pe(1251),
      Ze = Pe.n(ue),
      Se = Pe(39134),
      re = Pe(2261),
      Ie = Pe(3817),
      De = Pe(1697);
    const be = "data:image/png;base64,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";
    var ve = Pe(1456);
    const ne = (0, Fe.forwardRef)((function(ee, Me) {
      let {
        contents: Pe,
        TK: Be,
        full: fe,
        children: Ee
      } = ee;
      const Ne = [...Pe].sort(((ee, Me) => {
        let [Pe] = ee, [Be] = Me;
        return Pe.localeCompare(Be)
      }));
      let Qe = 0;
      return (0, ve.jsxs)("div", {
        ref: Me,
        className: "GreenvilleBackpackBag",
        children: [Ee, (0, ve.jsx)("img", {
          className: Ze()("GreenvilleBackpackArt", {
            Full: fe
          }),
          src: be,
          alt: "",
          draggable: !1
        }), (0, ve.jsx)("div", {
          className: "GreenvilleBackpackWindow",
          children: Ne.map((ee => {
            let [Me, Pe] = ee;
            const fe = Math.min(1 - Qe, Pe / Be),
              Ee = (0, ve.jsx)(ae, {
                item: Me,
                below: Qe,
                share: fe
              }, Me);
            return Qe += fe, Ee
          }))
        })]
      })
    }));

    function Ae() {
      const ee = new Image;
      ee.src = be, ee.decode().catch((ee => {
        console.error("[greenville] backpack art failed to load", ee)
      }))
    }
    const ae = (0, Fe.memo)((function(ee) {
      let {
        item: Me,
        below: Pe,
        share: Be
      } = ee;
      return (0, ve.jsx)("div", {
        className: "GreenvilleBackpackOre",
        style: {
          bottom: `calc(var(--rise) * ${Pe})`,
          height: `calc(var(--rise) * ${Be} + var(--slant))`
        },
        children: Array.from({
          length: 18
        }, ((ee, Pe) => (0, ve.jsx)("div", {
          className: "GreenvilleBackpackOreTile",
          children: (0, ve.jsx)(re.d, {
            itemName: Me,
            amount: 0
          })
        }, Pe)))
      })
    }));
    var oe = Pe(80),
      we = Pe(24),
      Je = Pe(2317),
      Xe = Pe(1355);
    const le = [{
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

    function Ge(ee, Me) {
      const Pe = ee.getBoundingClientRect(),
        Be = Me.left + Me.width / 2 - (Pe.left + Pe.width / 2);
      return ee.animate([{
        transform: `translate(${Be}px, ${Me.bottom-Pe.bottom}px) scale(${Me.width/Pe.width})`
      }, {
        transform: "none"
      }], {
        duration: 480,
        easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
      })
    }

    function Ve(ee) {
      let {
        view: Me,
        bursting: Pe,
        bagRef: Be,
        cornerBag: fe,
        leftFrom: Ee
      } = ee;
      const {
        t: Ne
      } = (0, Xe.A)(), {
        isTouchScreen: Qe
      } = (0, we.o)(["isTouchScreen"]), ge = (0, Fe.useRef)(null), Ue = (0, Fe.useRef)(Pe).current;
      return (0, Fe.useLayoutEffect)((() => {
        const ee = ge.current,
          Me = Ue || (0, me.d)() ? null : Ge(ee, fe.current.getBoundingClientRect());
        return () => {
          Ee.current = ee.getBoundingClientRect(), null === Me || void 0 === Me || Me.cancel()
        }
      }), [Ue, fe, Ee]), (0, Fe.useLayoutEffect)((() => {
        if (!Pe || (0, me.d)()) return;
        const ee = Be.current.animate(le, {
          duration: 520,
          easing: "ease-out"
        });
        return () => {
          ee.cancel()
        }
      }), [Pe, Be]), (0, oe.createPortal)((0, ve.jsxs)("div", {
        className: Ze()("GreenvilleBackpackSpotlight", {
          Bursting: Pe
        }),
        role: "status",
        children: [(0, ve.jsx)("span", {
          className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
          children: Ne("greenvilleGame:backpackFull")
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightStage",
          children: [(0, ve.jsx)("div", {
            className: "GreenvilleBackpackSpotlightGlow"
          }), (0, ve.jsx)("div", {
            className: "GreenvilleBackpackSpotlightRing"
          }), (0, ve.jsx)("div", {
            ref: ge,
            className: "GreenvilleBackpackSpotlightMover",
            children: (0, ve.jsx)(ne, {
              ref: Be,
              contents: Me.contents,
              TK: Me.TK,
              full: !Pe
            })
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackSpotlightPrompt SmallTextBold",
          children: [Qe && Ne("greenvilleGame:backpackReturnSurfaceTouch"), !Qe && (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)(Je.e, {
              noaAction: "SpecialAction2"
            }), Ne("greenvilleGame:backpackReturnSurface")]
          })]
        })]
      }), document.body)
    }
    var ye = Pe(2269),
      Le = Pe(42137);
    const Ce = [{
      transform: "scale(1.3)"
    }, {
      transform: "scale(1)"
    }];
    let We = 1;

    function Ye(ee) {
      let {
        x: Me,
        y: Pe
      } = ee;
      return {
        x: Math.min(Math.max(Me, 32), window.innerWidth - 32),
        y: Math.min(Math.max(Pe, 32), window.innerHeight - 32)
      }
    }

    function Te(ee) {
      let {
        unload: Me,
        from: Pe
      } = ee;
      const Be = (0, Ie.e)(),
        [fe, Ee] = (0, Fe.useState)([]),
        [Ne, Qe] = (0, Fe.useState)([]),
        ge = (0, Fe.useRef)(null),
        Ue = (0, Fe.useRef)(null === Me || void 0 === Me ? void 0 : Me.token);
      (0, Fe.useLayoutEffect)((() => {
        if (null !== Me && Me.token !== Ue.current && (Ue.current = Me.token, !Be && !(0, me.d)())) {
          const ee = function(ee, Me) {
            const Pe = Math.max(1, Math.min(4, Math.floor(14 / ee.items.length))),
              Be = [];
            for (const [Ee, Ne] of ee.items) {
              const ee = Math.min(Ne, Pe);
              for (let Me = 0; Me < ee; Me++) Be.push({
                item: Ee,
                gain: Me === ee - 1 ? Ne : null
              })
            }
            const fe = {
              x: Me.left + Me.width / 2,
              y: Me.top + .55 * Me.height
            };
            return Be.map(((ee, Pe) => {
              let {
                item: Ee,
                gain: Ne
              } = ee;
              const Qe = (240 * (Pe + .5) / Be.length - 210 + 16 * (Math.random() - .5)) * Math.PI / 180,
                Fe = Me.height * (.6 + .35 * Math.random());
              return {
                id: We++,
                item: Ee,
                order: Pe,
                from: fe,
                burstTo: Ye({
                  x: fe.x + Math.cos(Qe) * Fe,
                  y: fe.y + Math.sin(Qe) * Fe
                }),
                spinDeg: 540 * (Math.random() - .5),
                gain: Ne
              }
            }))
          }(Me, Pe.current.getBoundingClientRect());
          Ee((Me => [...Me, ...ee]))
        }
      }), [Me]), (0, Fe.useEffect)((() => () => {
        var ee;
        null === (ee = ge.current) || void 0 === ee || ee.cancel()
      }), []);
      const Ke = (0, Fe.useCallback)(((ee, Me) => {
          var Pe;
          null !== Me && void 0 !== Me && Me.slot && (null === (Pe = ge.current) || void 0 === Pe || Pe.cancel(), ge.current = Me.element.animate(Ce, {
            duration: 200,
            easing: "ease-out"
          }));
          if (null !== Me && null !== ee.gain) {
            const Pe = Me.element.getBoundingClientRect(),
              Be = {
                id: ee.id,
                item: ee.item,
                count: ee.gain,
                at: {
                  x: Pe.left + Pe.width / 2,
                  y: Pe.top
                }
              };
            Qe((ee => [...ee, Be]))
          }
          Ee((Me => Me.filter((Me => Me.id !== ee.id))))
        }), []),
        ke = (0, Fe.useCallback)((ee => {
          Qe((Me => Me.filter((Me => Me.id !== ee))))
        }), []);
      return (0, oe.createPortal)((0, ve.jsxs)(ve.Fragment, {
        children: [fe.map((ee => (0, ve.jsx)(He, {
          flight: ee,
          onLanded: Ke
        }, ee.id))), Ne.map((ee => (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackGain SmallTextBold",
          style: {
            left: ee.at.x,
            top: ee.at.y
          },
          onAnimationEnd: () => {
            ke(ee.id)
          },
          children: ["+", ee.count, (0, ve.jsx)("div", {
            className: "GreenvilleBackpackGainIcon",
            children: (0, ve.jsx)(re.d, {
              itemName: ee.item,
              amount: 0
            })
          })]
        }, ee.id)))]
      }), document.body)
    }

    function xe(ee, Me, Pe) {
      let {
        x: Be,
        y: fe
      } = ee;
      return `translate(${Be}px, ${fe}px) scale(${Me}) rotate(${Pe}deg)`
    }

    function He(ee) {
      let {
        flight: Me,
        onLanded: Pe
      } = ee;
      const Be = (0, Fe.useRef)(null);
      return (0, Fe.useEffect)((() => {
        const {
          from: ee,
          burstTo: fe,
          spinDeg: Ee,
          order: Ne
        } = Me, Qe = Be.current, Fe = Qe.animate([{
          transform: xe(ee, .4, 0),
          opacity: 0
        }, {
          opacity: 1,
          offset: .2
        }, {
          transform: xe(fe, 1.3, Ee),
          opacity: 1
        }], {
          duration: 420,
          delay: 15 * Ne,
          easing: "cubic-bezier(0.15, 0.85, 0.3, 1)",
          fill: "both"
        });
        let ge = null;
        return Fe.onfinish = () => {
          const ee = function(ee) {
            const Me = ye.gameBridge.latest("hotbar").items.findIndex((Me => (null === Me || void 0 === Me ? void 0 : Me.name) === ee)),
              Pe = -1 === Me ? null : (0, Le.e)(Me);
            if (null !== Pe) return {
              element: Pe,
              slot: !0
            };
            const Be = document.querySelector(".HotBar");
            return null === Be ? null : {
              element: Be,
              slot: !1
            }
          }(Me.item);
          if (null === ee) return void Pe(Me, null);
          const Be = ee.element.getBoundingClientRect();
          ge = Qe.animate([{
            transform: xe(fe, 1.3, Ee),
            easing: "ease-out"
          }, {
            transform: xe({
              x: fe.x,
              y: fe.y - 24
            }, 1.4, 1.1 * Ee),
            offset: .3,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: xe({
              x: Be.left + Be.width / 2,
              y: Be.top + Be.height / 2
            }, .6, 0)
          }], {
            duration: 460,
            delay: 140 + 60 * Ne,
            fill: "both"
          }), ge.onfinish = () => {
            Pe(Me, ee)
          }
        }, () => {
          Fe.onfinish = null, Fe.cancel(), null !== ge && (ge.onfinish = null, ge.cancel())
        }
      }), [Me, Pe]), (0, ve.jsx)("div", {
        ref: Be,
        className: "GreenvilleBackpackFlyingOut",
        children: (0, ve.jsx)(re.d, {
          itemName: Me.item,
          amount: 0
        })
      })
    }
    const qe = [{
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
      ze = [{
        transform: "scale(1.3)"
      }, {
        transform: "scale(1)"
      }];
    let pe = 1;

    function ce(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(Oe, null), (0, Fe.useEffect)(Ae, []);
      const Pe = Me.getView();
      return null === Pe ? null : (0, ve.jsx)(Se.i, {
        placement: "bottomLeft",
        children: (0, ve.jsx)(je, {
          view: Pe
        })
      })
    }

    function je(ee) {
      let {
        view: Me
      } = ee;
      const Pe = (0, Ie.e)(),
        [Be, fe] = (0, Fe.useState)([]),
        Ee = (0, Fe.useRef)(null),
        Ne = (0, Fe.useRef)(null),
        Qe = (0, Fe.useRef)(null),
        ge = (0, Fe.useRef)(null),
        Ue = (0, Fe.useRef)([]),
        Ke = (0, Fe.useRef)({
          arrival: Me.arrival,
          showToken: Me.showToken
        }),
        {
          arrival: ke,
          showToken: ie,
          unload: de
        } = Me,
        Oe = null !== de && de.bursting;
      (0, Fe.useLayoutEffect)((() => {
        var ee;
        if (ie !== Ke.current.showToken) fe([]);
        else if (null !== ke && ke.token !== (null === (ee = Ke.current.arrival) || void 0 === ee ? void 0 : ee.token) && !(0, me.d)()) {
          const ee = {
            id: pe++,
            item: ke.item,
            fromShards: ke.fromShards,
            driftEm: 1.4 * (Math.random() - .5),
            spinDeg: 70 * (Math.random() - .5)
          };
          fe((Me => Me.length < 6 ? [...Me, ee] : Me))
        }
        Ke.current = {
          arrival: ke,
          showToken: ie
        }
      }), [ke, ie]), (0, Fe.useEffect)((() => () => {
        for (const ee of Ue.current) ee.cancel()
      }), []);
      const Re = (0, Fe.useCallback)((() => {
          for (const ee of Ue.current) ee.cancel();
          Ue.current = [Ee.current.animate(qe, {
            duration: 300,
            easing: "ease-out"
          }), ge.current.animate(ze, {
            duration: 220,
            easing: "ease-out"
          })]
        }), []),
        ue = (0, Fe.useCallback)((ee => {
          fe((Me => Me.filter((Me => Me.id !== ee)))), Re()
        }), [Re]),
        Se = Me.total - Be.length,
        De = Se >= Me.TK,
        be = !Pe && (De || Oe);
      (0, Fe.useLayoutEffect)((() => {
        const ee = Qe.current;
        if (be || null === ee) return;
        if (Qe.current = null, (0, me.d)()) return;
        const Me = Ge(Ee.current, ee);
        return () => {
          Me.cancel()
        }
      }), [be]);
      const Ae = Me.contents.map((ee => {
          let [Pe, fe, Ee] = ee;
          const Ne = Be.filter((ee => ee.item === Pe)),
            Qe = Ne.some((ee => ee.fromShards));
          return [Pe, fe - Ne.length, Qe ? Me.shardsPerItem : Ee]
        })),
        ae = Ae.filter((ee => {
          let [, Me, Pe] = ee;
          return Me > 0 || Pe > 0
        })).reverse().slice(0, 4);
      return (0, ve.jsxs)("div", {
        className: Ze()("GreenvilleBackpack", {
          Away: be
        }),
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleBackpackCount SmallTextBold",
          children: [(0, ve.jsx)("span", {
            ref: ge,
            className: Ze()("GreenvilleBackpackTotal", {
              Full: De
            }),
            children: Se
          }), (0, ve.jsxs)("span", {
            className: "GreenvilleBackpackCapacity",
            children: ["/ ", Me.TK]
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBackpackRow",
          children: [(0, ve.jsx)(ne, {
            ref: Ee,
            contents: Ae,
            TK: Me.TK,
            full: De,
            children: Be.map((ee => (0, ve.jsx)(he, {
              drop: ee,
              onLanded: ue
            }, ee.id)))
          }), be && (0, ve.jsx)(Ve, {
            view: Me,
            bursting: Oe,
            bagRef: Ne,
            cornerBag: Ee,
            leftFrom: Qe
          }), (0, ve.jsx)(Te, {
            unload: de,
            from: be ? Ne : Ee
          }), (0, ve.jsx)("div", {
            className: "GreenvilleBackpackInfo",
            children: ae.length > 0 && (0, ve.jsx)("div", {
              className: "GreenvilleBackpackTallies",
              children: ae.map((ee => {
                let [Pe, Be, fe] = ee;
                return (0, ve.jsxs)("div", {
                  className: "GreenvilleBackpackTally",
                  children: [(0, ve.jsx)("div", {
                    className: "GreenvilleBackpackTallyIcon",
                    children: (0, ve.jsx)(re.d, {
                      itemName: Pe,
                      amount: 0
                    })
                  }), Be > 0 && (0, ve.jsxs)("span", {
                    className: "SmallTextBold",
                    children: ["\xd7", Be]
                  }), fe > 0 && (0, ve.jsx)(se, {
                    shards: fe,
                    shardsPerItem: Me.shardsPerItem
                  })]
                }, Pe)
              }))
            })
          })]
        })]
      })
    }

    function se(ee) {
      let {
        shards: Me,
        shardsPerItem: Pe
      } = ee;
      return (0, ve.jsx)("div", {
        className: "GreenvilleBackpackShards",
        children: Array.from({
          length: Pe
        }, ((ee, Pe) => (0, ve.jsx)("span", {
          className: Ze()("GreenvilleBackpackShard", {
            Filled: Pe < Me
          })
        }, Pe)))
      })
    }

    function he(ee) {
      let {
        drop: Me,
        onLanded: Pe
      } = ee;
      const Be = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const {
          driftEm: ee,
          spinDeg: fe
        } = Me, Ee = Be.current.animate([{
          transform: `translate(${ee}em, -3.2em) rotate(${fe}deg) scale(1.2)`,
          opacity: 0
        }, {
          transform: `translate(${.7*ee}em, -2.4em) rotate(${.7*fe}deg) scale(1.1)`,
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
        return Ee.onfinish = () => {
          Pe(Me.id)
        }, () => {
          Ee.onfinish = null, Ee.cancel()
        }
      }), [Me, Pe]), (0, ve.jsx)("div", {
        ref: Be,
        className: "GreenvilleBackpackFalling",
        children: (0, ve.jsx)(re.d, {
          itemName: Me.item,
          amount: 0
        })
      })
    }
    var te = Pe(36171),
      eM = Pe(3529),
      MM = Pe(36164);
    const PM = "gold",
      BM = "Gold Coin";

    function fM() {
      var ee, Me;
      return null !== (ee = null === (Me = (0, eM.k)("currencyAmounts")) || void 0 === Me ? void 0 : Me[PM].amount) && void 0 !== ee ? ee : 0
    }
    const EM = [{
        transform: "scale(1.18)"
      }, {
        transform: "scale(1)"
      }],
      NM = [{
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
    let QM = 1;

    function FM(ee) {
      var Me;
      let {
        sounds: Pe
      } = ee;
      const Be = null === (Me = (0, eM.k)("currencyAmounts")) || void 0 === Me ? void 0 : Me[PM];
      return !Be || Be.hidden ? null : (0, ve.jsx)(gM, {
        gold: Be.amount,
        sounds: Pe
      })
    }

    function gM(ee) {
      let {
        gold: Me,
        sounds: Pe
      } = ee;
      const Be = (0, Ie.e)(),
        [fe, Ee] = (0, Fe.useState)([]),
        Ne = (0, Fe.useRef)(null),
        Qe = (0, Fe.useRef)(null),
        ge = (0, Fe.useRef)(null),
        Ue = (0, Fe.useRef)(null),
        Ke = (0, Fe.useRef)(Me);
      (0, Fe.useLayoutEffect)((() => {
        const ee = Me - Ke.current;
        if (Ke.current = Me, !(ee <= 0) && (Pe.onGain(), !Be && !(0, me.d)())) {
          const Me = function(ee) {
            const Me = Math.max(1, Math.min(8, Math.floor(ee))),
              Pe = Math.floor(ee / Me),
              Be = [];
            for (let fe = 0; fe < Me; fe++) {
              const Ee = -Math.PI / 2 + (1 === Me ? 0 : 2.4 * (fe / (Me - 1) - .5)) + .3 * (Math.random() - .5),
                Ne = 40 + 35 * Math.random();
              Be.push({
                id: QM++,
                burst: {
                  x: Math.cos(Ee) * Ne,
                  y: Math.sin(Ee) * Ne
                },
                gold: fe === Me - 1 ? ee - Pe * (Me - 1) : Pe,
                delayMs: 45 * fe,
                step: fe,
                steps: Me
              })
            }
            return Be
          }(ee);
          Ee((ee => [...ee, ...Me.slice(0, Math.max(0, 24 - ee.length))]))
        }
      }), [Me]), (0, Fe.useEffect)((() => () => {
        var ee;
        null === (ee = ge.current) || void 0 === ee || ee.cancel()
      }), []), (0, Fe.useLayoutEffect)((() => () => {
        MM.e.setInFlight(PM, 0)
      }), []);
      const ke = (0, Fe.useCallback)(((ee, Me) => {
          Ue.current = Me, Pe.onCoinLanded(ee.step, ee.steps), Ee((Me => Me.filter((Me => {
            let {
              id: Pe
            } = Me;
            return Pe !== ee.id
          }))))
        }), [Pe]),
        ie = fe.length,
        de = (0, Fe.useRef)(ie);
      (0, Fe.useEffect)((() => {
        var ee, Me;
        ie < de.current && (null === (ee = ge.current) || void 0 === ee || ee.cancel(), ge.current = (null !== (Me = Ue.current) && void 0 !== Me ? Me : Ne.current).animate(0 === ie ? NM : EM, {
          duration: 0 === ie ? 380 : 160,
          easing: "ease-out"
        }));
        de.current = ie
      }), [ie]);
      const Oe = fe.reduce(((ee, Me) => ee + Me.gold), 0);
      return (0, Fe.useLayoutEffect)((() => {
        MM.e.setInFlight(PM, Oe)
      }), [Oe]), (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("div", {
          className: "GreenvilleGoldPurse",
          children: (0, ve.jsxs)("div", {
            ref: Ne,
            className: "GreenvilleGoldPurseBody",
            children: [(0, ve.jsx)("span", {
              ref: Qe,
              className: "GreenvilleGoldPurseIcon",
              children: (0, ve.jsx)(re.d, {
                itemName: BM,
                amount: 0
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleGoldPurseAmount SmallTextBold",
              children: (0, te.e)(Math.max(0, Me - Oe))
            })]
          })
        }), (0, oe.createPortal)(fe.map((ee => (0, ve.jsx)(UM, {
          coin: ee,
          target: Qe,
          onLanded: ke
        }, ee.id))), document.body)]
      })
    }

    function UM(ee) {
      let {
        coin: Me,
        target: Pe,
        onLanded: Be
      } = ee;
      const fe = (0, Fe.useRef)(null),
        [Ee] = (0, Fe.useState)((() => MM.e.getLanding(PM))),
        [Ne, Qe] = (0, Fe.useState)(null !== Ee);
      return (0, Fe.useEffect)((() => {
        const ee = (null !== Ee && void 0 !== Ee ? Ee : Pe.current).getBoundingClientRect(),
          {
            burst: Ne
          } = Me,
          Fe = window.innerWidth / 2,
          ge = window.innerHeight / 2,
          Ue = ee.left + ee.width / 2,
          Ke = ee.top + ee.height / 2,
          ke = fe.current.animate([{
            transform: `translate(${Fe}px, ${ge}px) scale(0.3)`,
            opacity: 0,
            easing: "ease-out"
          }, {
            transform: `translate(${Fe+.7*Ne.x}px, ${ge+.7*Ne.y}px) scale(1.25)`,
            opacity: 1,
            offset: .15,
            easing: "ease-out"
          }, {
            transform: `translate(${Fe+Ne.x}px, ${ge+Ne.y}px) scale(1)`,
            offset: .35,
            easing: "ease-in-out"
          }, {
            transform: `translate(${Fe+Ne.x}px, ${ge+Ne.y+6}px) scale(1)`,
            offset: .45,
            easing: "cubic-bezier(0.55, 0, 1, 0.45)"
          }, {
            transform: `translate(${Ue}px, ${Ke}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: 950,
            delay: Me.delayMs,
            fill: "both"
          });
        let ie = ke;
        ie.onfinish = () => {
          Be(Me, Ee)
        };
        const de = MM.e.subscribe((() => {
          var ee;
          if (null === Ee || ie !== ke || MM.e.hasLanding(PM, Ee)) return;
          const Ne = Pe.current.getBoundingClientRect();
          ke.commitStyles(), ie = fe.current.animate([{
            transform: `translate(${Ne.left+Ne.width/2}px, ${Ne.top+Ne.height/2}px) scale(0.6)`,
            opacity: 1
          }], {
            duration: Math.max(150, 950 + Me.delayMs - Number(null !== (ee = ke.currentTime) && void 0 !== ee ? ee : 0)),
            easing: "ease-in",
            fill: "both"
          }), ie.onfinish = () => {
            Be(Me, null)
          }, ke.onfinish = null, ke.cancel(), Qe(!1)
        }));
        return () => {
          de(), ie.onfinish = null, ie.cancel()
        }
      }), [Me, Pe, Ee, Be]), (0, ve.jsx)("div", {
        ref: fe,
        className: Ze()("GreenvilleGoldCoin", {
          IntoMenu: Ne
        }),
        children: (0, ve.jsx)(re.d, {
          itemName: BM,
          amount: 0
        })
      })
    }
    class KM {
      constructor(ee, Me, Pe) {
        this.pacer = ee, this.send = Me, this.onAnswersTimedOut = Pe, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
          if (!this.flushing) {
            this.flushing = !0;
            try {
              for (; this.queued.length > 0 && this.pacer.tryStart();) {
                const ee = this.queued.shift();
                this.unanswered.push(ee), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(ee)
              }
            } finally {
              this.flushing = !1
            }
          }
        }, this.onAnswerTimeout = () => {
          this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
        }, ee.subscribe(this.flush)
      }
      getPending() {
        return [...this.unanswered, ...this.queued]
      }
      iK() {
        return 0 === this.unanswered.length && 0 === this.queued.length
      }
      getLastSent() {
        return this.unanswered.at(-1)
      }
      getLastPending() {
        var ee;
        return null !== (ee = this.queued.at(-1)) && void 0 !== ee ? ee : this.unanswered.at(-1)
      }
      push(ee) {
        this.queued.push(ee), this.flush()
      }
      dropWaiting() {
        const ee = this.queued.length > 0;
        return this.queued = [], ee
      }
      takeAnswer() {
        var ee;
        const Me = null !== (ee = this.unanswered.shift()) && void 0 !== ee ? ee : null;
        return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), Me
      }
      clear() {
        this.queued = [], this.unanswered = [], this.stopAnswerTimer()
      }
      stopAnswerTimer() {
        null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
      }
    }
    class kM {
      constructor(ee, Me, Pe, Be) {
        this.confirmed = ee, this.picks = void 0, this.picks = new KM(Me, Pe, Be)
      }
      confirm(ee) {
        this.confirmed = ee
      }
      getLastPending() {
        return this.picks.getLastPending()
      }
      getLatest() {
        var ee;
        return null !== (ee = this.getLastPending()) && void 0 !== ee ? ee : this.confirmed
      }
      iK() {
        return this.picks.iK()
      }
      pushLatest(ee) {
        var Me;
        const Pe = null !== (Me = this.picks.getLastSent()) && void 0 !== Me ? Me : this.confirmed;
        this.picks.dropWaiting() && ee === Pe || this.picks.push(ee)
      }
      takeAnswer() {
        this.picks.takeAnswer()
      }
      clear() {
        this.picks.clear()
      }
    }
    class iM {
      constructor(ee, Me, Pe) {
        this.closed = ee, this.cU = Me, this.menu = Pe, this.view = void 0, this.dismiss = () => {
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
        this.view = ee, this.cU(ee)
      }
      closePanel() {
        return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
      }
    }
    const dM = "greenvilleDepotView",
      mM = {
        open: !1,
        explosives: [],
        picked: 0,
        selected: 0,
        level: 1,
        line: "demolitionDepotIntro"
      };
    class OM extends iM {
      constructor(ee, Me, Pe, Be) {
        super(mM, ee, Me), this.picks = void 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.ki = ee => {
          const Me = this.getView();
          ee !== Me.picked && (this.picks.pushLatest(ee), this.set({
            ...Me,
            picked: ee,
            line: "demolitionGrubnikPicked"
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            picked: this.picks.getLatest()
          })
        }, this.picks = new kM(0, Be, Pe, this.onAnswersTimedOut)
      }
      ZK(ee) {
        if ("openDepot" === ee[0]) {
          const Me = ee[4];
          Me && this.picks.takeAnswer();
          const Pe = this.getView();
          if (Me && !Pe.open) return;
          this.picks.confirm(ee[2]);
          const Be = this.picks.getLatest(),
            fe = !Pe.open;
          this.show({
            open: !0,
            explosives: ee[1],
            picked: Be,
            selected: fe ? Be : Pe.selected,
            level: ee[3],
            line: fe ? "demolitionDepotIntro" : Pe.line
          })
        } else "closeDepot" !== ee[0] && "hide" !== ee[0] || this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }
    var RM = Pe(1585),
      uM = Pe(1702),
      ZM = Pe(36133),
      SM = Pe(4737),
      rM = Pe(2242),
      IM = Pe(5522);

    function DM(ee) {
      var Me;
      let {
        item: Pe,
        className: Be
      } = ee;
      return (0, ve.jsx)(rM.e, {
        className: Be,
        text: null !== (Me = (0, ZM.displayNameOf)((0, SM.e)(Pe))) && void 0 !== Me ? Me : Pe
      })
    }

    function bM(ee) {
      let {
        item: Me
      } = ee;
      return (0, ve.jsx)(re.d, {
        itemName: Me,
        amount: 0
      })
    }

    function vM(ee) {
      let {
        open: Me,
        onDismiss: Pe,
        title: Be,
        className: fe,
        headerExtra: Ee,
        tabs: Ne,
        status: Qe,
        children: Fe
      } = ee;
      const ge = `${fe}Title`;
      return (0, ve.jsx)(IM.c, {
        show: Me,
        close: Pe,
        togglePointerLock: !1,
        ignorePressesAsShown: !0,
        className: "GreenvilleBoardOverlay",
        children: (0, ve.jsxs)("section", {
          className: Ze()("GreenvilleBoard", fe),
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": ge,
          children: [(0, ve.jsxs)("header", {
            className: "GreenvilleBoardHeader",
            children: [(0, ve.jsx)("h2", {
              id: ge,
              className: "VisuallyHidden",
              children: Be
            }), Ee, (0, ve.jsx)(uM.n, {
              onClick: Pe
            })]
          }), Ne, (0, ve.jsx)("div", {
            className: "GreenvilleBoardBody",
            children: Fe
          }), Qe && (0, ve.jsxs)("footer", {
            className: "GreenvilleBoardStatus",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleBoardSpeaker",
              children: Qe.speaker
            }), Qe.line]
          })]
        })
      })
    }

    function nM(ee) {
      let {
        tabs: Me,
        selected: Pe,
        onSelect: Be
      } = ee;
      return (0, ve.jsx)("nav", {
        className: "GreenvilleBoardTabs",
        "data-pad-tabs": "1",
        children: Me.map((ee => {
          const Me = ee.id === Pe;
          return (0, ve.jsxs)("button", {
            type: "button",
            className: Ze()("GreenvilleBoardTab", {
              Selected: Me
            }),
            "aria-pressed": Me,
            "data-pad-tab": !0,
            "data-pad-selected": Me ? "true" : void 0,
            onClick: () => {
              Be(ee.id)
            },
            children: [ee.label, ee.badge]
          }, ee.id)
        }))
      })
    }

    function AM(ee) {
      let {
        className: Me,
        roomy: Pe = !1,
        children: Be
      } = ee;
      return (0, ve.jsx)("div", {
        className: Ze()("GreenvilleBoardTiles", Me, {
          Roomy: Pe
        }),
        style: Pe ? {
          "--tile-columns": (fe = Fe.Children.count(Be), fe <= 3 ? fe : Math.min(4, Math.ceil(fe / 2)))
        } : void 0,
        "data-pad-select-on-focus": !0,
        children: Be
      });
      var fe
    }

    function aM(ee) {
      let {
        icon: Me,
        name: Pe,
        selected: Be,
        locked: fe = !1,
        className: Ee,
        onSelect: Ne,
        children: Qe
      } = ee;
      return (0, ve.jsxs)("button", {
        type: "button",
        className: Ze()("GreenvilleBoardTile", Ee, {
          Selected: Be,
          Locked: fe
        }),
        "aria-pressed": Be,
        "data-pad-default-focus": Be || void 0,
        onClick: Ne,
        children: [(0, ve.jsx)("span", {
          className: "GreenvilleBoardTileIcon",
          children: Me
        }), (0, ve.jsx)("span", {
          className: "GreenvilleBoardTileName",
          children: Pe
        }), Qe]
      })
    }

    function oM(ee) {
      let {
        icon: Me,
        name: Pe,
        badges: Be,
        children: fe
      } = ee;
      return (0, ve.jsxs)("section", {
        className: "GreenvilleBoardDetail",
        children: [(0, ve.jsxs)("header", {
          className: "GreenvilleBoardDetailHeader",
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleBoardDetailHero",
            children: (0, ve.jsx)("span", {
              className: "GreenvilleBoardDetailIcon",
              children: Me
            })
          }), (0, ve.jsxs)("div", {
            className: "GreenvilleBoardDetailHeading",
            children: [(0, ve.jsx)("h3", {
              children: Pe
            }), Be && (0, ve.jsx)("span", {
              className: "GreenvilleBoardDetailBadges",
              children: Be
            })]
          })]
        }), fe]
      })
    }

    function wM(ee) {
      let {
        level: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsxs)("span", {
        className: "GreenvilleBoardBadge Muted",
        children: [(0, ve.jsx)(RM.c, {
          name: "lock"
        }), Pe("greenvilleGame:boardLevelBadge", {
          level: Me
        })]
      })
    }

    function JM() {
      const {
        t: ee
      } = (0, Xe.A)();
      return (0, ve.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ee("greenvilleGame:demolitionDepotPicked")
      })
    }

    function XM(ee) {
      let {
        line: Me,
        picked: Pe,
        level: Be
      } = ee;
      const fe = Me[3];
      return (0, ve.jsxs)(ve.Fragment, {
        children: [Pe && (0, ve.jsx)(JM, {}), fe > Be && (0, ve.jsx)(wM, {
          level: fe
        })]
      })
    }

    function lM(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = Me.selected, Ee = Me.explosives[fe], [Ne, Qe, Fe, ge, Ue] = Ee, Ke = fe === Me.picked, ke = ge > Me.level;
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(bM, {
          item: Ne
        }),
        name: Be(`greenvilleGame:${Qe}`),
        badges: ke && (0, ve.jsx)(wM, {
          level: ge
        }),
        children: [(0, ve.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Be(`greenvilleGame:${Fe}`)
        }), (0, ve.jsx)("p", {
          className: "GreenvilleDepotStencil",
          children: Be("greenvilleGame:demolitionDepotMaxLive", {
            count: Ue
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ke && (0, ve.jsx)("span", {
            className: "GreenvilleDepotLoaded",
            children: Be("greenvilleGame:demolitionDepotPicked")
          }), !Ke && (0, ve.jsx)(uM.h, {
            disabled: ke,
            onClick: () => {
              Pe.ki(fe)
            },
            children: Be("greenvilleGame:demolitionDepotLoad")
          }), ke && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Be("greenvilleGame:demolitionDepotLocked", {
              level: ge
            })
          })]
        })]
      })
    }

    function GM(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, De.i)(dM, Me.getView()),
        {
          t: Be
        } = (0, Xe.A)();
      return 0 === Pe.explosives.length ? null : (0, ve.jsxs)(vM, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be("greenvilleGame:demolitionDepotTitle"),
        className: "GreenvilleDepotBoard",
        headerExtra: (0, ve.jsx)("span", {
          className: "GreenvilleBoardLevel",
          children: Be("greenvilleGame:demolitionDepotLevel", {
            level: Pe.level
          })
        }),
        status: {
          speaker: Be("greenvilleGame:demolitionGrubnikName"),
          line: Be(`greenvilleGame:${Pe.line}`)
        },
        children: [(0, ve.jsx)(AM, {
          roomy: !0,
          children: Pe.explosives.map(((ee, fe) => {
            const [Ee, Ne, Qe, Fe, ge] = ee;
            return (0, ve.jsxs)(aM, {
              icon: (0, ve.jsx)(bM, {
                item: Ee
              }),
              name: Be(`greenvilleGame:${Ne}`),
              selected: fe === Pe.selected,
              locked: Fe > Pe.level,
              className: Ze()("GreenvilleDepotCrate", {
                Picked: fe === Pe.picked
              }),
              onSelect: () => {
                Me.select(fe)
              },
              children: [(0, ve.jsx)(XM, {
                line: ee,
                picked: fe === Pe.picked,
                level: Pe.level
              }), (0, ve.jsx)("span", {
                className: "GreenvilleDepotStencil",
                children: Be("greenvilleGame:demolitionDepotMaxLive", {
                  count: ge
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleDepotBlurb",
                children: Be(`greenvilleGame:${Qe}`)
              })]
            }, Ee)
          }))
        }), (0, ve.jsx)(lM, {
          view: Pe,
          controller: Me
        })]
      })
    }
    const VM = "greenvilleGarageView",
      yM = {
        open: !1,
        cars: [],
        out: null,
        awaiting: !1,
        selected: null,
        line: "dealershipGarageIntro"
      };
    class LM extends iM {
      constructor(ee, Me, Pe, Be) {
        super(yM, ee, Me), this.picks = void 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.ki = ee => {
          ee !== this.picks.getLastPending() && (this.picks.pushLatest(ee), this.set({
            ...this.getView(),
            out: ee,
            awaiting: !this.picks.iK(),
            line: "dealershipGarageTip"
          }))
        }, this.onAnswersTimedOut = () => {
          const ee = this.getView();
          ee.open && this.set({
            ...ee,
            out: this.picks.getLatest(),
            awaiting: !this.picks.iK()
          })
        }, this.picks = new kM(null, Be, Pe, this.onAnswersTimedOut)
      }
      ZK(ee) {
        if ("open" === ee[0]) {
          var Me;
          const Pe = ee[3];
          Pe && this.picks.takeAnswer();
          const Be = this.getView();
          if (Pe && !Be.open) return;
          this.picks.confirm(ee[2]);
          const fe = ee[1],
            Ee = this.picks.getLatest(),
            Ne = !Be.open;
          this.show({
            open: !0,
            cars: fe,
            out: Ee,
            awaiting: !this.picks.iK(),
            selected: Ne ? null !== (Me = null !== Ee && void 0 !== Ee ? Ee : fe[0]) && void 0 !== Me ? Me : null : Be.selected,
            line: Ne ? "dealershipGarageIntro" : Be.line
          })
        } else this.close()
      }
      dropPresses() {
        this.picks.clear()
      }
    }

    function CM() {
      const {
        t: ee
      } = (0, Xe.A)();
      return (0, ve.jsx)("span", {
        className: "GreenvilleBoardBadge",
        children: ee("greenvilleGame:dealershipGarageOut")
      })
    }

    function WM(ee) {
      let {
        car: Me,
        out: Pe,
        awaiting: Be,
        controller: fe
      } = ee;
      const {
        t: Ee
      } = (0, Xe.A)();
      return (0, ve.jsx)(oM, {
        icon: (0, ve.jsx)(bM, {
          item: Me
        }),
        name: (0, ve.jsx)(DM, {
          item: Me
        }),
        children: (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Pe && (0, ve.jsx)("span", {
            className: "GreenvilleGarageOutStamp",
            children: Ee("greenvilleGame:dealershipGarageOut")
          }), (0, ve.jsx)(uM.h, {
            disabled: Pe && Be,
            onClick: () => {
              fe.ki(Me)
            },
            children: Ee(Pe ? "greenvilleGame:dealershipGarageBringBack" : "greenvilleGame:dealershipGarageTakeOut")
          })]
        })
      })
    }

    function YM(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, De.i)(VM, Me.getView()),
        {
          t: Be
        } = (0, Xe.A)(),
        fe = 0 === Pe.cars.length;
      return (0, ve.jsxs)(vM, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be("greenvilleGame:dealershipGarageTitle"),
        className: "GreenvilleGarageBoard",
        status: {
          speaker: Be("greenvilleGame:dealershipDelName"),
          line: Be(fe ? "greenvilleGame:dealershipGarageEmpty" : `greenvilleGame:${Pe.line}`)
        },
        children: [!fe && (0, ve.jsx)(AM, {
          roomy: !0,
          children: Pe.cars.map((ee => {
            const Be = ee === Pe.out;
            return (0, ve.jsx)(aM, {
              icon: (0, ve.jsx)(bM, {
                item: ee
              }),
              name: (0, ve.jsx)(DM, {
                item: ee
              }),
              selected: ee === Pe.selected,
              className: Ze()("GreenvilleGarageBay", {
                Out: Be
              }),
              onSelect: () => {
                Me.select(ee)
              },
              children: Be && (0, ve.jsx)(CM, {})
            }, ee)
          }))
        }), null !== Pe.selected && (0, ve.jsx)(WM, {
          car: Pe.selected,
          out: Pe.selected === Pe.out,
          awaiting: Pe.awaiting,
          controller: Me
        })]
      })
    }
    const TM = {
        kind: "intro"
      },
      xM = {
        open: !1,
        orders: [],
        tracked: null,
        sellLines: [],
        level: 1,
        delivering: [],
        tab: "orders",
        selectedSlot: 0,
        selectedWood: 0,
        line: TM
      };

    function HM(ee) {
      let [Me, Pe, Be, fe, Ee, Ne] = ee;
      return {
        slot: Me,
        titleKey: Pe,
        items: Be,
        exp: fe,
        gold: Ee,
        fU: Ne,
        ready: Be.every((ee => {
          let [, Me, Pe] = ee;
          return Pe >= Me
        }))
      }
    }

    function qM(ee, Me) {
      return "sell" === Me.action ? function(ee, Me) {
        const Pe = ee.sellLines.map((ee => {
          const [Pe, , Be] = ee;
          return null !== Me && Me !== Pe ? ee : [Pe, 0, Be]
        }));
        return {
          ...ee,
          sellLines: Pe
        }
      }(ee, Me.item) : "accept" === Me.action ? function(ee, Me) {
        var Pe;
        const Be = ee.orders[Me];
        return {
          ...ee,
          tracked: null !== (Pe = ee.tracked) && void 0 !== Pe ? Pe : Me,
          orders: ee.orders.map((ee => ee === Be ? {
            ...ee,
            fU: !0
          } : ee)),
          sellLines: ee.sellLines.map((ee => {
            const [Me, Pe, fe] = ee, Ee = Be.items.find((ee => {
              let [Pe] = ee;
              return Pe === Me
            }));
            return void 0 === Ee ? ee : [Me, Math.max(0, Pe - Ee[1]), fe]
          }))
        }
      }(ee, Me.slot) : "track" === Me.action ? {
        ...ee,
        tracked: Me.slot
      } : {
        ...ee,
        delivering: [...ee.delivering, Me.slot]
      }
    }
    const zM = "greenvilleLumberMillView",
      pM = "greenvilleLumberTrackerView";
    class cM extends iM {
      constructor(ee, Me, Pe, Be, Ee) {
        super(xM, ee, Pe), this.publishTracker = Me, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedSlot = 0, this.selectedWood = 0, this.line = TM, this.selectTab = ee => {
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
          this.findOrder(ee).fU || this.queue({
            action: "accept",
            slot: ee
          })
        }, this.track = ee => {
          this.getView().tracked !== ee && this.findOrder(ee).fU && this.queue({
            action: "track",
            slot: ee
          })
        }, this.deliver = ee => {
          const Me = this.findOrder(ee);
          Me.fU && Me.ready && !this.getView().delivering.includes(ee) && this.queue({
            action: "deliver",
            slot: ee
          })
        }, this.sell = ee => {
          this.getView().sellLines.some((Me => {
            let [Pe, Be] = Me;
            return Be > 0 && (null === ee || ee === Pe)
          })) && this.queue({
            action: "sell",
            item: ee
          })
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.getBoardView())
        }, this.commands = new KM(Ee, (ee => {
          Be(function(ee) {
            return "sell" === ee.action ? null === ee.item ? `${fe}sell` : `${fe}sell ${ee.item}` : `${fe}${ee.action} ${ee.slot}`
          }(ee))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ZK(ee) {
        if ("open" === ee[0]) {
          const Pe = ee[5],
            Be = Pe ? this.commands.takeAnswer() : null,
            fe = !this.getView().open;
          if (Pe && fe) return;
          if (fe) this.onReopened(ee);
          else if (null !== Be) {
            var Me;
            this.line = null !== (Me = function(ee, Me, Pe) {
              if ("deliver" === ee.action) {
                const [, Be] = Me[1][ee.slot];
                return Pe[1][ee.slot][5] ? null : {
                  kind: "delivered",
                  titleKey: Be
                }
              }
              if ("sell" !== ee.action) return null;
              let Be = 0;
              return Me[3].forEach(((Me, fe) => {
                let [Ee, Ne] = Me;
                null !== ee.item && ee.item !== Ee || (Be += Math.max(0, Ne - Pe[3][fe][1]))
              })), Be > 0 ? {
                kind: "bought",
                count: Be
              } : null
            }(Be, this.board, ee)) && void 0 !== Me ? Me : this.line
          }
          this.board = ee, this.show(this.getBoardView())
        } else "close" === ee[0] ? this.close() : (this.tracker = null === ee[1] ? null : HM(ee[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      findOrder(ee) {
        return this.getView().orders.find((Me => Me.slot === ee))
      }
      onReopened(ee) {
        let [, Me, , Pe] = ee;
        const Be = Me.map(HM).find((ee => ee.fU && ee.ready)),
          fe = Pe.findIndex((ee => {
            let [, Me] = ee;
            return Me > 0
          }));
        void 0 === Be && -1 !== fe || (this.tab = "orders"), void 0 !== Be && (this.selectedSlot = Be.slot), -1 === fe || this.selectedWood < Pe.length && Pe[this.selectedWood][1] > 0 || (this.selectedWood = fe), this.line = TM
      }
      getBoardView() {
        const [, ee, Me, Pe, Be] = this.board;
        let fe = {
          open: !0,
          orders: ee.map(HM),
          tracked: Me,
          sellLines: Pe,
          level: Be,
          delivering: [],
          tab: this.tab,
          selectedSlot: this.selectedSlot,
          selectedWood: this.selectedWood,
          line: this.line
        };
        for (const Ee of this.commands.getPending()) fe = qM(fe, Ee);
        return fe
      }
      queue(ee) {
        this.commands.push(ee), this.set(this.getBoardView())
      }
    }
    var jM = Pe(1617),
      sM = Pe(2306);

    function hM(ee) {
      let {
        amount: Me,
        item: Pe = BM,
        Gg: Be,
        inTile: fe = !1,
        iconRef: Ee
      } = ee;
      return (0, ve.jsx)(jM.g, {
        delayShow: 200,
        hoverOnly: fe,
        placement: "top",
        tooltipClassName: "GreenvilleChipTooltipBox",
        tooltipInner: (0, ve.jsx)(tM, {
          item: Pe,
          amount: Me,
          Gg: Be
        }),
        children: (0, ve.jsxs)("span", {
          className: Ze()("GreenvilleBoardChip", {
            Short: void 0 !== Be && Be < Me
          }),
          children: [(0, ve.jsx)("span", {
            ref: Ee,
            className: "GreenvilleBoardChipIcon",
            children: (0, ve.jsx)(bM, {
              item: Pe
            })
          }), Me.toLocaleString()]
        })
      })
    }

    function tM(ee) {
      let {
        item: Me,
        amount: Pe,
        Gg: Be
      } = ee;
      const {
        t: fe
      } = (0, Xe.A)(), Ee = (0, sM.e)("itemInfo", (ee => ee[Me]));
      return (0, ve.jsxs)("div", {
        className: "GreenvilleChipTooltip",
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleChipTooltipHeader",
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleChipTooltipIcon",
            children: (0, ve.jsx)(bM, {
              item: Me
            })
          }), (0, ve.jsx)(DM, {
            item: Me,
            className: "GreenvilleChipTooltipName"
          })]
        }), void 0 !== (null === Ee || void 0 === Ee ? void 0 : Ee.description) && (0, ve.jsx)(rM.e, {
          text: Ee.description,
          className: "GreenvilleChipTooltipDescription"
        }), void 0 !== Be && (0, ve.jsxs)("div", {
          className: Ze()("GreenvilleChipTooltipHeld", {
            Short: Be < Pe
          }),
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleChipTooltipLabel",
            children: fe("greenvilleGame:boardYouHave")
          }), (0, ve.jsxs)("span", {
            className: "GreenvilleChipTooltipCount",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleChipTooltipHeldAmount",
              children: Be.toLocaleString()
            }), ` / ${Pe.toLocaleString()}`]
          }), (0, ve.jsx)("span", {
            className: "GreenvilleChipTooltipMeter",
            children: (0, ve.jsx)("span", {
              style: {
                width: (Pe > 0 ? 100 * Math.min(1, Be / Pe) : 100) + "%"
              }
            })
          })]
        })]
      })
    }

    function eP(ee) {
      let {
        children: Me
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      (0, MM.h)(PM, Pe);
      const Be = (0, MM.i)(PM, fM());
      return (0, ve.jsxs)("div", {
        className: "GreenvilleBoardWallet",
        children: [Me, (0, ve.jsx)(hM, {
          amount: Be,
          iconRef: Pe
        })]
      })
    }

    function MP(ee, Me, Pe) {
      const Be = (0, Fe.useRef)({
          slot: ee,
          fU: Me
        }),
        fe = (0, Fe.useRef)(-1 / 0);
      return (0, Fe.useLayoutEffect)((() => {
        Be.current.slot === ee && Be.current.fU && !Me && (fe.current = performance.now()), Be.current = {
          slot: ee,
          fU: Me
        }
      }), [ee, Me]), () => {
        performance.now() - fe.current >= 500 && Pe(ee)
      }
    }
    const PP = {
      New: "lumberBoardStateNew",
      Accepted: "lumberBoardStateAccepted",
      Tracking: "lumberBoardTracking",
      Ready: "lumberBoardStateReady"
    };

    function BP(ee, Me) {
      return ee.fU ? ee.ready ? "Ready" : ee.slot === Me ? "Tracking" : "Accepted" : "New"
    }

    function fP(ee) {
      let {
        state: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsx)("span", {
        className: Ze()("GreenvilleBoardBadge GreenvilleLumberState", Me, {
          Muted: "Accepted" === Me
        }),
        children: Pe(`greenvilleGame:${PP[Me]}`)
      })
    }

    function EP(ee) {
      let {
        order: Me
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleLumberNeeds",
        children: Me.items.map((ee => {
          let [Me, Pe, Be] = ee;
          const fe = Be >= Pe;
          return (0, ve.jsxs)("span", {
            className: Ze()("GreenvilleLumberNeed", {
              Met: fe
            }),
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleLumberNeedIcon",
              children: (0, ve.jsx)(bM, {
                item: Me
              })
            }), (0, ve.jsx)(DM, {
              item: Me,
              className: "GreenvilleLumberNeedName"
            }), (0, ve.jsxs)("span", {
              className: "GreenvilleLumberNeedCount",
              children: [Math.min(Be, Pe).toLocaleString(), "/", Pe.toLocaleString()]
            }), (0, ve.jsx)("span", {
              className: "GreenvilleLumberNeedTick",
              "aria-hidden": "true",
              children: fe && "\u2713"
            })]
          }, Me)
        }))
      })
    }

    function NP(ee) {
      let {
        order: Me,
        inTile: Pe = !1
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)("span", {
        className: "GreenvilleLumberReward",
        children: [(0, ve.jsx)(hM, {
          amount: Me.gold,
          inTile: Pe
        }), (0, ve.jsx)("span", {
          className: "GreenvilleLumberExp",
          children: Be("greenvilleGame:boardExpGain", {
            exp: Me.exp
          })
        })]
      })
    }

    function QP(ee) {
      let {
        view: Me,
        order: Pe,
        controller: Be
      } = ee;
      const {
        t: fe
      } = (0, Xe.A)(), {
        slot: Ee,
        items: Ne,
        fU: Qe,
        ready: Fe
      } = Pe, ge = MP(Ee, Qe, Be.accept), Ue = Ne.reduce(((ee, Me) => {
        let [, Pe, Be] = Me;
        return ee + Math.max(0, Pe - Be)
      }), 0);
      return (0, ve.jsxs)("div", {
        className: "GreenvilleBoardActions",
        children: [!Qe && (0, ve.jsx)(uM.h, {
          onClick: ge,
          children: fe("greenvilleGame:lumberBoardAccept")
        }), Qe && (0, ve.jsx)(uM.o, {
          disabled: !Fe,
          loading: Me.delivering.includes(Ee),
          onClick: () => {
            Be.deliver(Ee)
          },
          children: fe("greenvilleGame:lumberBoardDeliver")
        }), Qe && !Fe && (0, ve.jsx)("span", {
          className: "GreenvilleBoardHint",
          children: fe("greenvilleGame:lumberBoardDeliverMissing", {
            count: Ue
          })
        }), Qe && Ee !== Me.tracked && (0, ve.jsx)(uM.S, {
          onClick: () => {
            Be.track(Ee)
          },
          children: fe("greenvilleGame:lumberBoardTrack")
        })]
      })
    }

    function FP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = Me.orders[Me.selectedSlot], Ee = BP(fe, Me.tracked), Ne = fe.fU && fe.slot === Me.tracked;
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(bM, {
          item: fe.items[0][0]
        }),
        name: Be(`greenvilleGame:${fe.titleKey}`),
        badges: (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)(fP, {
            state: Ee
          }), Ne && "Ready" === Ee && (0, ve.jsx)(fP, {
            state: "Tracking"
          })]
        }),
        children: [(0, ve.jsx)(EP, {
          order: fe
        }), (0, ve.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:lumberBoardReward")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(NP, {
                order: fe
              })
            })]
          })
        }), (0, ve.jsx)(QP, {
          view: Me,
          order: fe,
          controller: Pe
        })]
      })
    }

    function gP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(AM, {
          className: "GreenvilleLumberTickets",
          roomy: !0,
          children: Me.orders.map((ee => {
            const fe = BP(ee, Me.tracked);
            return (0, ve.jsxs)(aM, {
              icon: (0, ve.jsx)(bM, {
                item: ee.items[0][0]
              }),
              name: Be(`greenvilleGame:${ee.titleKey}`),
              selected: ee.slot === Me.selectedSlot,
              className: Ze()("GreenvilleLumberTicket", fe),
              onSelect: () => {
                Pe.selectOrder(ee.slot)
              },
              children: [(0, ve.jsx)(fP, {
                state: fe
              }), (0, ve.jsx)(EP, {
                order: ee
              }), (0, ve.jsx)(NP, {
                order: ee,
                inTile: !0
              })]
            }, ee.slot)
          }))
        }), (0, ve.jsx)(FP, {
          view: Me,
          controller: Pe
        })]
      })
    }

    function UP(ee) {
      let {
        item: Me
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleLumberLogEnd",
        children: (0, ve.jsx)(bM, {
          item: Me
        })
      })
    }

    function KP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), [fe, Ee, Ne] = Me.sellLines[Me.selectedWood], Qe = function(ee, Me) {
        let Pe = 0,
          Be = 0;
        for (const fe of ee.orders)
          if (fe.fU)
            for (const [ee, Ee, Ne] of fe.items) ee === Me && (Pe += Ee, Be = Ne);
        return Math.min(Pe, Be)
      }(Me, fe), Fe = Me.sellLines.some((ee => {
        let [, Me] = ee;
        return Me > 0
      }));
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(UP, {
          item: fe
        }),
        name: (0, ve.jsx)(DM, {
          item: fe
        }),
        badges: Ee > 0 && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Be("greenvilleGame:lumberBoardSellHeld", {
            count: Ee
          })
        }),
        children: [(0, ve.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:boardYouHave")
            }), (0, ve.jsx)("dd", {
              children: (Qe + Ee).toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:lumberBoardSellKept")
            }), (0, ve.jsx)("dd", {
              children: Qe.toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:lumberBoardSellSpare")
            }), (0, ve.jsx)("dd", {
              className: Ze()("GreenvilleLumberSpare", {
                None: 0 === Ee
              }),
              children: Ee.toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:lumberBoardSellEach")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(hM, {
                amount: Ne
              })
            })]
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ve.jsxs)(uM.o, {
            disabled: 0 === Ee,
            onClick: () => {
              Pe.sell(fe)
            },
            children: [Ee > 0 && Be("greenvilleGame:lumberBoardSell", {
              count: Ee
            }), 0 === Ee && Be(Qe > 0 ? "greenvilleGame:lumberBoardSellKeptAll" : "greenvilleGame:lumberBoardSellNone")]
          }), (0, ve.jsx)(uM.h, {
            disabled: !Fe,
            onClick: () => {
              Pe.sell(null)
            },
            children: Be("greenvilleGame:lumberBoardSellAll")
          })]
        })]
      })
    }

    function kP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(AM, {
          className: "GreenvilleLumberWoodPile",
          children: Me.sellLines.map(((ee, fe) => {
            let [Ee, Ne, Qe] = ee;
            return (0, ve.jsxs)(aM, {
              icon: (0, ve.jsx)(UP, {
                item: Ee
              }),
              name: (0, ve.jsx)(DM, {
                item: Ee
              }),
              selected: fe === Me.selectedWood,
              className: Ze()("GreenvilleLumberWood", {
                Spare: Ne > 0
              }),
              onSelect: () => {
                Pe.selectWood(fe)
              },
              children: [Ne > 0 && (0, ve.jsx)("span", {
                className: "GreenvilleBoardBadge",
                children: Be("greenvilleGame:lumberBoardSellHeld", {
                  count: Ne
                })
              }), (0, ve.jsx)(hM, {
                amount: Qe,
                inTile: !0
              })]
            }, Ee)
          }))
        }), (0, ve.jsx)(KP, {
          view: Me,
          controller: Pe
        })]
      })
    }

    function iP(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, De.i)(zM, Me.getView()),
        {
          t: Be
        } = (0, Xe.A)(),
        fe = function(ee) {
          const {
            t: Me
          } = (0, Xe.A)();
          return "delivered" === ee.kind ? Me("greenvilleGame:lumberTimbertoothThanks", {
            order: Me(`greenvilleGame:${ee.titleKey}`)
          }) : "bought" === ee.kind ? Me("greenvilleGame:lumberTimbertoothBought", {
            count: ee.count
          }) : Me("greenvilleGame:lumberBoardIntro")
        }(Pe.line);
      if (0 === Pe.orders.length) return null;
      const Ee = Pe.orders.filter((ee => ee.fU && ee.ready)).length,
        Ne = Pe.sellLines.reduce(((ee, Me) => {
          let [, Pe] = Me;
          return ee + Pe
        }), 0);
      return (0, ve.jsxs)(vM, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be("greenvilleGame:lumberBoardTitle"),
        className: "GreenvilleLumberBoard",
        headerExtra: (0, ve.jsx)(eP, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Be("greenvilleGame:lumberBoardLevel", {
              level: Pe.level
            })
          })
        }),
        tabs: (0, ve.jsx)(nM, {
          tabs: [{
            id: "orders",
            label: Be("greenvilleGame:lumberBoardOrders"),
            badge: Ee > 0 && (0, ve.jsx)("span", {
              className: "GreenvilleBoardBadge Ready",
              children: Be("greenvilleGame:lumberBoardReadyCount", {
                count: Ee
              })
            })
          }, {
            id: "sell",
            label: Be("greenvilleGame:lumberBoardSellHeading"),
            badge: Ne > 0 && (0, ve.jsx)("span", {
              className: "GreenvilleBoardBadge",
              children: Be("greenvilleGame:lumberBoardSellHeld", {
                count: Ne
              })
            })
          }],
          selected: Pe.tab,
          onSelect: Me.selectTab
        }),
        status: {
          speaker: Be("greenvilleGame:lumberTimbertoothName"),
          line: fe
        },
        children: ["orders" === Pe.tab && (0, ve.jsx)(gP, {
          view: Pe,
          controller: Me
        }), "sell" === Pe.tab && (0, ve.jsx)(kP, {
          view: Pe,
          controller: Me
        })]
      })
    }

    function dP(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(pM, null);
      const {
        t: Pe
      } = (0, Xe.A)(), Be = Me.getTracker();
      return null === Be ? null : (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Pe(`greenvilleGame:${Be.titleKey}`)
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Be.items.map((ee => {
            let [Me, Pe, Be] = ee;
            return (0, ve.jsxs)("li", {
              className: Ze()("GreenvilleTrackerRow", {
                Done: Be >= Pe
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(re.d, {
                  itemName: Me,
                  amount: 0
                })
              }), (0, ve.jsx)(DM, {
                item: Me,
                className: "GreenvilleTrackerLabel"
              }), (0, ve.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Be, Pe), "/", Pe]
              })]
            }, Me)
          }))
        }), Be.ready && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Pe("greenvilleGame:lumberTrackerReady")
        })]
      })
    }
    const mP = "greenvilleOreBuyerView",
      OP = {
        open: !1,
        lines: [],
        selected: 0,
        level: 1
      };
    class RP extends iM {
      constructor(ee, Me, Pe, Be) {
        super(OP, ee, Me), this.sales = void 0, this.serverLines = [], this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.sell = ee => {
          this.getView().lines.some((Me => {
            let [Pe, , , Be] = Me;
            return Be > 0 && (null === ee || ee === Pe)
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
        }, this.sales = new KM(Be, Pe, this.onAnswersTimedOut)
      }
      ZK(ee) {
        if ("close" !== ee[0]) {
          const [, Me, Pe] = ee, Be = "open" === ee[0] && ee[3];
          Be && this.sales.takeAnswer();
          const fe = this.getView();
          if ((Be || "refresh" === ee[0]) && !fe.open) return;
          this.serverLines = Me;
          const Ee = Me.findIndex((ee => ee[3] > 0));
          this.show({
            open: !0,
            lines: this.getLines(),
            selected: fe.open ? fe.selected : Math.max(0, Ee),
            level: Pe
          })
        } else this.close()
      }
      dropPresses() {
        this.sales.clear()
      }
      getLines() {
        const ee = this.sales.getPending();
        return this.serverLines.map((Me => {
          const [Pe, Be, fe, , Ee] = Me;
          return ee.some((ee => null === ee || ee === Pe)) ? [Pe, Be, fe, 0, Ee] : Me
        }))
      }
    }

    function uP(ee) {
      let {
        line: Me,
        level: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), [, , fe, Ee, Ne] = Me;
      return (0, ve.jsxs)(ve.Fragment, {
        children: [Ee > 0 && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Be("greenvilleGame:oreBuyerHeld", {
            count: Ee
          })
        }), fe > Pe && (0, ve.jsxs)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: [(0, ve.jsx)(RM.c, {
            name: "lock"
          }), Be("greenvilleGame:boardLevelBadge", {
            level: fe
          })]
        }), fe <= Pe && Ne && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleOreRare",
          children: Be("greenvilleGame:oreBuyerRare")
        })]
      })
    }

    function ZP(ee) {
      let {
        line: Me
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleOreSample",
        children: (0, ve.jsx)(bM, {
          item: Me[0]
        })
      })
    }

    function SP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = Me.lines[Me.selected], [Ee, Ne, Qe, Fe, ge] = fe, Ue = Qe > Me.level, Ke = Me.lines.some((ee => ee[3] > 0));
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(ZP, {
          line: fe
        }),
        name: (0, ve.jsx)(DM, {
          item: Ee
        }),
        badges: (0, ve.jsx)(uP, {
          line: fe,
          level: Me.level
        }),
        children: [(0, ve.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:boardYouHave")
            }), (0, ve.jsx)("dd", {
              className: Ze()("GreenvilleOreHeld", {
                None: 0 === Fe
              }),
              children: Fe.toLocaleString()
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:oreBuyerPriceEach")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(hM, {
                amount: Ne
              })
            })]
          })]
        }), ge && (0, ve.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Be("greenvilleGame:oreBuyerLegendary")
        }), Ue && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("p", {
            className: "GreenvilleBoardHint",
            children: Be("greenvilleGame:oreBuyerLocked", {
              level: Qe
            })
          }), (0, ve.jsx)("p", {
            className: "GreenvilleBoardDescription",
            children: Be("greenvilleGame:oreBuyerTip")
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [(0, ve.jsxs)(uM.o, {
            disabled: 0 === Fe,
            onClick: () => {
              Pe.sell(Ee)
            },
            children: [Fe > 0 && Be("greenvilleGame:oreBuyerSell", {
              count: Fe
            }), 0 === Fe && Be("greenvilleGame:oreBuyerSellNone")]
          }), (0, ve.jsx)(uM.h, {
            disabled: !Ke,
            onClick: () => {
              Pe.sell(null)
            },
            children: Be("greenvilleGame:oreBuyerSellAll")
          })]
        })]
      })
    }

    function rP(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, De.i)(mP, Me.getView()),
        {
          t: Be
        } = (0, Xe.A)();
      return 0 === Pe.lines.length ? null : (0, ve.jsxs)(vM, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be("greenvilleGame:oreBuyerTitle"),
        className: "GreenvilleOreBuyerBoard",
        headerExtra: (0, ve.jsx)(eP, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Be("greenvilleGame:oreBuyerLevel", {
              level: Pe.level
            })
          })
        }),
        status: {
          speaker: Be("greenvilleGame:oreBuyerName"),
          line: Be("greenvilleGame:oreBuyerGreet")
        },
        children: [(0, ve.jsx)(AM, {
          roomy: !0,
          children: Pe.lines.map(((ee, Be) => {
            const [fe, Ee, Ne, Qe, Fe] = ee;
            return (0, ve.jsxs)(aM, {
              icon: (0, ve.jsx)(ZP, {
                line: ee
              }),
              name: (0, ve.jsx)(DM, {
                item: fe
              }),
              selected: Be === Pe.selected,
              locked: Ne > Pe.level && 0 === Qe,
              className: Ze()("GreenvilleOreTile", {
                Legendary: Fe
              }),
              onSelect: () => {
                Me.select(Be)
              },
              children: [(0, ve.jsx)(uP, {
                line: ee,
                level: Pe.level
              }), (0, ve.jsx)(hM, {
                amount: Ee,
                inTile: !0
              })]
            }, fe)
          }))
        }), (0, ve.jsx)(SP, {
          view: Pe,
          controller: Me
        })]
      })
    }
    const IP = {
      kind: "greet"
    };

    function DP(ee) {
      return ee.every((ee => {
        let [, , Me, Pe] = ee;
        return Pe >= Me
      }))
    }

    function bP(ee) {
      let [Me, Pe, Be, fe, Ee, Ne] = ee;
      return {
        slot: Me,
        nameKey: Pe,
        needs: Be,
        exp: fe,
        gold: Ee,
        fU: Ne,
        ready: DP(Be)
      }
    }

    function vP(ee, Me) {
      let [, , Pe, Be] = ee;
      return Me ? Pe : Pe - Be
    }

    function nP(ee, Me) {
      let [Pe, Be] = ee;
      return Pe === Me.item && null !== Be === Me.golden
    }

    function AP(ee, Me) {
      return (Me.golden ? ee.goldenLines : ee.sellLines).find((ee => nP(ee, Me)))
    }

    function aP(ee, Me) {
      return "sell" === Me.action ? JP(function(ee, Me, Pe) {
        const Be = ee => {
          if (null !== Me && !nP(ee, Me)) return ee;
          const [Be, fe, Ee, Ne, Qe] = ee;
          return [Be, fe, Ee - vP(ee, Pe), Pe ? 0 : Ne, Qe]
        };
        return {
          ...ee,
          sellLines: ee.sellLines.map(Be),
          goldenLines: oP(ee.goldenLines.map(Be))
        }
      }(ee, Me.kind, Me.all)) : "accept" === Me.action ? function(ee, Me) {
        var Pe;
        const {
          needs: Be
        } = ee.orders[Me], fe = ee => {
          const [Me, Pe, fe, Ee, Ne] = ee, Qe = wP(Be, ee);
          return Qe ? [Me, Pe, fe, Math.min(fe, Ee + Qe[2]), Ne] : ee
        };
        return {
          ...ee,
          tracked: null !== (Pe = ee.tracked) && void 0 !== Pe ? Pe : Me,
          orders: ee.orders.map((ee => ee.slot === Me ? {
            ...ee,
            fU: !0
          } : ee)),
          sellLines: ee.sellLines.map(fe),
          goldenLines: ee.goldenLines.map(fe)
        }
      }(ee, Me.slot) : "track" === Me.action ? {
        ...ee,
        tracked: Me.slot
      } : JP(function(ee, Me) {
        const {
          needs: Pe
        } = ee.orders[Me], Be = ee => {
          const [Me, Be, fe, Ee, Ne] = ee, Qe = wP(Pe, ee);
          return Qe ? [Me, Be, fe - Qe[2], Ee - Qe[2], Ne] : ee
        };
        return {
          ...ee,
          sellLines: ee.sellLines.map(Be),
          goldenLines: oP(ee.goldenLines.map(Be)),
          delivering: [...ee.delivering, Me]
        }
      }(ee, Me.slot))
    }

    function oP(ee) {
      return ee.filter((ee => {
        let [, , Me] = ee;
        return Me > 0
      }))
    }

    function wP(ee, Me) {
      let [Pe, Be] = Me;
      return ee.find((ee => {
        let [Me, fe] = ee;
        return Me === Pe && fe === Be
      }))
    }

    function JP(ee) {
      const Me = (Me, Pe) => {
          const Be = (null === Pe ? ee.sellLines : ee.goldenLines).find((ee => {
            let [Pe] = ee;
            return Pe === Me
          }));
          return Be ? Be[2] : 0
        },
        Pe = ee.orders.map((Pe => {
          if (ee.delivering.includes(Pe.slot)) return Pe;
          const Be = Pe.needs.map((ee => {
            let [Pe, Be, fe] = ee;
            return [Pe, Be, fe, Me(Pe, Be)]
          }));
          return {
            ...Pe,
            needs: Be,
            ready: DP(Be)
          }
        }));
      return {
        ...ee,
        orders: Pe
      }
    }

    function XP(ee) {
      let [, , , Me, Pe] = ee;
      return [...Me, ...Pe].reduce(((ee, Me) => {
        let [, , Pe] = Me;
        return ee + Pe
      }), 0)
    }
    const lP = "greenvilleFarmBoardView",
      GP = "greenvilleFarmTrackerView",
      VP = {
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
        line: IP
      };
    class yP extends iM {
      constructor(ee, Me, Pe, Be, fe) {
        super(VP, ee, Pe), this.publishTracker = Me, this.board = null, this.commands = void 0, this.tracker = null, this.tab = "orders", this.selectedOrder = 0, this.selectedProduce = null, this.line = IP, this.selectTab = ee => {
          this.tab = ee, this.set(this.getBoardView())
        }, this.selectOrder = ee => {
          this.selectedOrder = ee, this.set(this.getBoardView())
        }, this.selectProduce = ee => {
          this.selectedProduce = ee, this.set(this.getBoardView())
        }, this.accept = ee => {
          this.getView().orders[ee].fU || this.queue({
            action: "accept",
            slot: ee
          })
        }, this.track = ee => {
          const Me = this.getView();
          Me.tracked !== ee && Me.orders[ee].fU && this.queue({
            action: "track",
            slot: ee
          })
        }, this.deliver = ee => {
          const Me = this.getView(),
            Pe = Me.orders[ee];
          Pe.fU && Pe.ready && !Me.delivering.includes(ee) && this.queue({
            action: "deliver",
            slot: ee
          })
        }, this.sell = (ee, Me) => {
          this.queueSale({
            item: ee,
            golden: Me
          }, !1)
        }, this.sellSpare = () => {
          this.queueSale(null, !1)
        }, this.sellAll = () => {
          this.queueSale(null, !0)
        }, this.onAnswersTimedOut = () => {
          this.getView().open && this.set(this.settleView())
        }, this.commands = new KM(fe, (ee => {
          Be(function(ee) {
            return "sell" !== ee.action ? `${Ee}${ee.action} ${ee.slot}` : ee.all ? `${Ee}sellAll` : null === ee.kind ? `${Ee}sell` : `${Ee}${ee.kind.golden?"sellGolden":"sell"} ${ee.kind.item}`
          }(ee))
        }), this.onAnswersTimedOut)
      }
      getTracker() {
        return this.tracker
      }
      ZK(ee) {
        if ("open" === ee[0]) {
          const Pe = ee[7],
            Be = Pe ? this.commands.takeAnswer() : null,
            fe = !this.getView().open;
          if (Pe && fe) return;
          const Ee = this.board;
          if (this.board = ee, fe) this.onReopened();
          else if (null !== Be) {
            var Me;
            this.line = null !== (Me = function(ee, Me, Pe) {
              const Be = Pe[6] - Me[6];
              if (Be <= 0) return null;
              if ("deliver" === ee.action) return {
                kind: "delivered",
                nameKey: Me[1][ee.slot][1],
                gold: Be
              };
              const fe = XP(Me) - XP(Pe);
              return "sell" === ee.action && fe > 0 ? {
                kind: "sold",
                count: fe,
                gold: Be
              } : null
            }(Be, Ee, ee)) && void 0 !== Me ? Me : this.line
          }
          this.show(this.settleView())
        } else "close" === ee[0] ? this.close() : (this.tracker = null === ee[1] ? null : bP(ee[1]), this.publishTracker(this.tracker))
      }
      dropPresses() {
        this.commands.clear(), this.board = null
      }
      onReopened() {
        this.line = IP;
        const ee = this.toView(this.board).orders.find((ee => ee.fU && ee.ready));
        ee && (this.tab = "orders", this.selectedOrder = ee.slot)
      }
      queueSale(ee, Me) {
        const {
          sellLines: Pe,
          goldenLines: Be
        } = this.getView();
        [...Pe, ...Be].some((Pe => vP(Pe, Me) > 0 && (null === ee || nP(Pe, ee)))) && this.queue({
          action: "sell",
          kind: ee,
          all: Me
        })
      }
      toView(ee) {
        let [, Me, Pe, Be, fe, Ee] = ee;
        return {
          open: !0,
          orders: Me.map(bP),
          tracked: Pe,
          sellLines: Be,
          goldenLines: fe,
          level: Ee,
          delivering: [],
          tab: this.tab,
          selectedOrder: this.selectedOrder,
          selectedProduce: this.selectedProduce,
          line: this.line
        }
      }
      getBoardView() {
        let ee = this.toView(this.board);
        for (const Me of this.commands.getPending()) ee = aP(ee, Me);
        return {
          ...ee,
          selectedProduce: this.pickProduce(ee)
        }
      }
      settleView() {
        const ee = this.getBoardView();
        return this.commands.iK() && (this.selectedProduce = ee.selectedProduce), ee
      }
      pickProduce(ee) {
        var Me, Pe;
        const Be = this.selectedProduce;
        if (Be && AP(ee, Be)) return Be;
        if (Be) return {
          item: Be.item,
          golden: !1
        };
        const [fe, Ee] = null !== (Me = null !== (Pe = ee.goldenLines[0]) && void 0 !== Pe ? Pe : ee.sellLines.find((ee => {
          let [, , Me] = ee;
          return Me > 0
        }))) && void 0 !== Me ? Me : ee.sellLines[0];
        return {
          item: fe,
          golden: null !== Ee
        }
      }
      queue(ee) {
        this.commands.push(ee), this.set(this.getBoardView())
      }
    }
    var LP = Pe(1602);

    function CP() {
      const ee = (0, Fe.useRef)(null);
      return (0, LP.d)(ee), (0, ve.jsx)("span", {
        ref: ee,
        className: "GreenvilleFarmSparkle",
        "aria-hidden": "true"
      })
    }

    function WP(ee) {
      let {
        item: Me,
        golden: Pe
      } = ee;
      return (0, ve.jsx)("span", {
        className: Ze()("GreenvilleFarmProduce", {
          Golden: Pe
        }),
        children: (0, ve.jsx)(bM, {
          item: Me
        })
      })
    }

    function YP(ee) {
      let {
        item: Me,
        goldenNameKey: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return null !== Pe ? (0, ve.jsx)("span", {
        className: "GreenvilleFarmGoldenName",
        children: Be(Pe)
      }) : (0, ve.jsx)(DM, {
        item: Me
      })
    }
    const TP = {
      New: "greenvilleGame:farmBoardNew",
      Accepted: "greenvilleGame:farmBoardAccepted",
      Tracking: "greenvilleGame:farmOrderTracking",
      Ready: "greenvilleGame:farmBoardReady"
    };

    function xP(ee, Me) {
      return ee.fU ? ee.ready ? "Ready" : Me ? "Tracking" : "Accepted" : "New"
    }

    function HP(ee) {
      return ee.needs.some((ee => {
        let [, Me] = ee;
        return null !== Me
      }))
    }

    function qP(ee) {
      let {
        order: Me
      } = ee;
      const [Pe, Be] = Me.needs[0];
      return (0, ve.jsx)(WP, {
        item: Pe,
        golden: null !== Be
      })
    }

    function zP(ee) {
      let {
        state: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsx)("span", {
        className: Ze()("GreenvilleBoardBadge GreenvilleFarmState", Me),
        children: Pe(TP[Me])
      })
    }

    function pP(ee) {
      let {
        needs: Me
      } = ee;
      return (0, ve.jsx)("span", {
        className: "GreenvilleFarmNeeds",
        children: Me.map((ee => {
          let [Me, Pe, Be, fe] = ee;
          const Ee = fe >= Be;
          return (0, ve.jsxs)("span", {
            className: Ze()("GreenvilleFarmNeed", {
              Met: Ee,
              Golden: null !== Pe
            }),
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleFarmNeedIcon",
              children: (0, ve.jsx)(WP, {
                item: Me,
                golden: null !== Pe
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleFarmNeedName",
              children: (0, ve.jsx)(YP, {
                item: Me,
                goldenNameKey: Pe
              })
            }), (0, ve.jsxs)("span", {
              className: "GreenvilleFarmNeedCount",
              children: [Ee && "\u2713 ", Math.min(fe, Be), "/", Be]
            })]
          }, `${Me}|${Pe}`)
        }))
      })
    }

    function cP(ee) {
      let {
        order: Me,
        inTile: Pe = !1
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)("span", {
        className: "GreenvilleFarmReward",
        children: [(0, ve.jsx)(hM, {
          amount: Me.gold,
          inTile: Pe
        }), (0, ve.jsx)("span", {
          className: "GreenvilleFarmExp",
          children: Be("greenvilleGame:boardExpGain", {
            exp: Me.exp
          })
        })]
      })
    }

    function jP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = Me.orders[Me.selectedOrder], {
        slot: Ee,
        nameKey: Ne,
        needs: Qe,
        fU: Fe,
        ready: ge
      } = fe, Ue = Ee === Me.tracked, Ke = MP(Ee, Fe, Pe.accept), ke = Qe.reduce(((ee, Me) => {
        let [, , Pe, Be] = Me;
        return ee + Math.max(0, Pe - Be)
      }), 0);
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(qP, {
          order: fe
        }),
        name: Be(Ne),
        badges: (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)(zP, {
            state: xP(fe, Ue)
          }), HP(fe) && (0, ve.jsx)("span", {
            className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
            children: Be("greenvilleGame:farmBoardGolden")
          })]
        }),
        children: [(0, ve.jsx)(pP, {
          needs: Qe
        }), (0, ve.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:farmBoardReward")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(cP, {
                order: fe
              })
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [!Fe && (0, ve.jsx)(uM.h, {
            onClick: Ke,
            children: Be("greenvilleGame:farmOrderAccept")
          }), Fe && Ue && (0, ve.jsxs)("span", {
            className: "GreenvilleFarmTracking",
            children: [(0, ve.jsx)(RM.c, {
              name: "crosshairs"
            }), Be("greenvilleGame:farmOrderTracking")]
          }), Fe && !Ue && (0, ve.jsx)(uM.S, {
            onClick: () => {
              Pe.track(Ee)
            },
            children: Be("greenvilleGame:farmOrderTrack")
          }), Fe && (0, ve.jsx)(uM.o, {
            disabled: !ge,
            loading: Me.delivering.includes(Ee),
            onClick: () => {
              Pe.deliver(Ee)
            },
            children: Be("greenvilleGame:farmOrderDeliver")
          }), Fe && !ge && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Be("greenvilleGame:farmBoardMissing", {
              count: ke
            })
          })]
        })]
      })
    }

    function sP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(AM, {
          roomy: !0,
          children: Me.orders.map((ee => (0, ve.jsxs)(aM, {
            icon: (0, ve.jsx)(qP, {
              order: ee
            }),
            name: Be(ee.nameKey),
            selected: ee.slot === Me.selectedOrder,
            className: Ze()("GreenvilleFarmBasket", {
              WantsGolden: HP(ee)
            }),
            onSelect: () => {
              Pe.selectOrder(ee.slot)
            },
            children: [(0, ve.jsx)(zP, {
              state: xP(ee, ee.slot === Me.tracked)
            }), (0, ve.jsx)(pP, {
              needs: ee.needs
            }), (0, ve.jsx)(cP, {
              order: ee,
              inTile: !0
            })]
          }, ee.slot)))
        }), (0, ve.jsx)(jP, {
          view: Me,
          controller: Pe
        })]
      })
    }

    function hP(ee) {
      let {
        line: Me,
        selected: Pe,
        onSelect: Be
      } = ee;
      const [fe, Ee, Ne, , Qe] = Me, Fe = null !== Ee;
      return (0, ve.jsxs)(aM, {
        icon: (0, ve.jsx)(WP, {
          item: fe,
          golden: Fe
        }),
        name: (0, ve.jsx)(YP, {
          item: fe,
          goldenNameKey: Ee
        }),
        selected: Pe,
        className: Ze()("GreenvilleFarmCrate", {
          Golden: Fe,
          Empty: 0 === Ne
        }),
        onSelect: Be,
        children: [Fe && (0, ve.jsx)(CP, {}), Ne > 0 && (0, ve.jsxs)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmHeld",
          children: ["\xd7", Ne]
        }), (0, ve.jsx)(hM, {
          amount: Qe,
          inTile: !0
        })]
      })
    }

    function tP(ee) {
      let {
        view: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = [...Me.sellLines, ...Me.goldenLines], Ee = fe.some((ee => vP(ee, !1) > 0)), Ne = fe.some((ee => vP(ee, !0) > 0));
      return (0, ve.jsxs)("div", {
        className: "GreenvilleFarmSign",
        children: [(0, ve.jsx)("h3", {
          className: "GreenvilleFarmSignBoard",
          children: Be("greenvilleGame:farmBoardPrices")
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleFarmSignActions",
          children: [(0, ve.jsx)(uM.h, {
            disabled: !Ee,
            onClick: Pe.sellSpare,
            children: Be("greenvilleGame:farmStallSellSurplus")
          }), (0, ve.jsx)(uM.K, {
            disabled: !Ne,
            onClick: Pe.sellAll,
            children: Be("greenvilleGame:farmStallSellAll")
          })]
        })]
      })
    }

    function eB(ee) {
      let {
        line: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), [fe, Ee, Ne, Qe, Fe] = Me, ge = null !== Ee, Ue = vP(Me, !1);
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(WP, {
          item: fe,
          golden: ge
        }),
        name: (0, ve.jsx)(YP, {
          item: fe,
          goldenNameKey: Ee
        }),
        badges: ge && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge GreenvilleFarmGoldenBadge",
          children: Be("greenvilleGame:farmBoardGolden")
        }),
        children: [ge && (0, ve.jsx)("p", {
          className: "GreenvilleBoardDescription",
          children: Be("greenvilleGame:farmBoardGoldenBlurb")
        }), (0, ve.jsxs)("dl", {
          className: "GreenvilleBoardFacts",
          children: [(0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:boardYouHave")
            }), (0, ve.jsx)("dd", {
              children: Ne
            })]
          }), Qe > 0 && (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:farmBoardKept")
            }), (0, ve.jsx)("dd", {
              children: Qe
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:farmBoardSpare")
            }), (0, ve.jsx)("dd", {
              children: Ue
            })]
          }), (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: Be("greenvilleGame:farmBoardPriceEach")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(hM, {
                amount: Fe
              })
            })]
          })]
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: [Ue > 0 && (0, ve.jsx)(uM.o, {
            onClick: () => {
              Pe.sell(fe, ge)
            },
            children: Be("greenvilleGame:farmBoardSell", {
              count: Ue
            })
          }), 0 === Ne && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Be("greenvilleGame:farmStallNothing")
          }), Ne > 0 && 0 === Ue && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: Be("greenvilleGame:farmBoardAllKept")
          })]
        })]
      })
    }

    function MB(ee) {
      let {
        view: Me,
        produce: Pe,
        controller: Be
      } = ee;
      const {
        t: fe
      } = (0, Xe.A)(), Ee = ee => {
        const [Me, fe] = ee;
        return (0, ve.jsx)(hP, {
          line: ee,
          selected: nP(ee, Pe),
          onSelect: () => {
            Be.selectProduce({
              item: Me,
              golden: null !== fe
            })
          }
        }, `${Me}|${null!==fe}`)
      };
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsxs)(AM, {
          children: [(0, ve.jsx)(tP, {
            view: Me,
            controller: Be
          }), Me.goldenLines.length > 0 && (0, ve.jsxs)(ve.Fragment, {
            children: [(0, ve.jsx)("h4", {
              className: "GreenvilleFarmSection Golden",
              children: fe("greenvilleGame:farmBoardGoldenCrops")
            }), Me.goldenLines.map(Ee), (0, ve.jsx)("hr", {
              className: "GreenvilleFarmSection"
            })]
          }), Me.sellLines.map(Ee)]
        }), (0, ve.jsx)(eB, {
          line: AP(Me, Pe),
          controller: Be
        })]
      })
    }

    function PB(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, De.i)(lP, Me.getView()),
        {
          t: Be
        } = (0, Xe.A)(),
        fe = function(ee) {
          const {
            t: Me
          } = (0, Xe.A)();
          return "delivered" === ee.kind ? Me("greenvilleGame:tillieDelivered", {
            order: Me(ee.nameKey),
            gold: ee.gold
          }) : "sold" === ee.kind ? Me("greenvilleGame:tillieSold", {
            count: ee.count,
            gold: ee.gold
          }) : Me("greenvilleGame:tillieGreet")
        }(Pe.line),
        Ee = Pe.selectedProduce;
      if (null === Ee) return null;
      const Ne = function(ee) {
        return ee.orders.filter((ee => ee.fU && ee.ready)).length
      }(Pe);
      return (0, ve.jsxs)(vM, {
        open: Pe.open,
        onDismiss: Me.dismiss,
        title: Be("greenvilleGame:farmBoardTitle"),
        className: "GreenvilleFarmBoard",
        headerExtra: (0, ve.jsx)(eP, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Be("greenvilleGame:farmBoardLevel", {
              level: Pe.level
            })
          })
        }),
        tabs: (0, ve.jsx)(nM, {
          tabs: [{
            id: "orders",
            label: Be("greenvilleGame:farmBoardOrdersTab"),
            badge: Ne > 0 && (0, ve.jsx)("span", {
              className: "GreenvilleBoardBadge GreenvilleFarmReadyBadge",
              children: Be("greenvilleGame:farmBoardReadyCount", {
                count: Ne
              })
            })
          }, {
            id: "stall",
            label: Be("greenvilleGame:farmBoardStallTab")
          }],
          selected: Pe.tab,
          onSelect: Me.selectTab
        }),
        status: {
          speaker: Be("greenvilleGame:farmTillieName"),
          line: fe
        },
        children: ["orders" === Pe.tab && (0, ve.jsx)(sP, {
          view: Pe,
          controller: Me
        }), "stall" === Pe.tab && (0, ve.jsx)(MB, {
          view: Pe,
          produce: Ee,
          controller: Me
        })]
      })
    }
    var BB = Pe(41036);

    function fB(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(GP, null);
      const {
        t: Pe
      } = (0, Xe.A)(), Be = Me.getTracker();
      return null === Be ? null : (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Pe(Be.nameKey)
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Be.needs.map((ee => {
            let [Me, Be, fe, Ee] = ee;
            return (0, ve.jsxs)("li", {
              className: Ze()("GreenvilleTrackerRow", {
                Done: Ee >= fe,
                Golden: null !== Be
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(re.d, {
                  itemName: Me,
                  amount: 0
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: null === Be ? (0, BB.c)(Pe, Me) : Pe(Be)
              }), (0, ve.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [Math.min(Ee, fe), "/", fe]
              })]
            }, `${Me}|${Be}`)
          }))
        }), Be.ready && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Pe("greenvilleGame:farmOrderReady")
        })]
      })
    }
    const EB = "greenvillePlaceView",
      NB = "greenvilleMoodView";
    class QB {
      constructor(ee, Me) {
        this.publishPlace = ee, this.publishMood = Me, this.place = null, this.mood = null
      }
      getPlace() {
        return this.place
      }
      getMood() {
        return this.mood
      }
      ZK(ee) {
        const Me = performance.now();
        switch (ee[0]) {
          case "hudMood": {
            const [, Pe, Be, fe, Ee, Ne, Qe] = ee;
            return this.mood = {
              energy: Pe,
              earningsPercent: Be,
              breakEvenEnergy: fe,
              restedEndsAt: Ee > 0 ? Me + Ee : 0,
              adBoosted: Ne,
              luckPercent: Qe
            }, void this.publishMood(this.mood)
          }
          case "hudTown": {
            const [Me, Pe, Be] = ee;
            this.place = {
              kind: Me,
              place: Pe,
              levels: Be
            };
            break
          }
          case "hudJob": {
            const [Me, Pe, Be, fe, Ee, Ne, Qe, Fe, ge] = ee;
            this.place = {
              kind: Me,
              place: Pe,
              job: Be,
              level: fe,
              expInto: Ee,
              expNeeded: Ne,
              status: null === Qe ? null : FB(Qe),
              next: null === Fe ? null : {
                item: Fe[0],
                nameKey: Fe[1],
                level: Fe[2]
              },
              stats: ge.map((ee => {
                let [Me, Pe, Be, fe] = ee;
                return {
                  stat: Me,
                  value: Pe,
                  max: Be,
                  boosted: fe
                }
              }))
            };
            break
          }
          case "hudHome": {
            const [Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue] = ee;
            this.place = {
              kind: Pe,
              houseName: Be,
              ownerName: fe,
              isOwner: Ee,
              visitorsAllowed: Ne,
              pvp: Qe,
              parkour: Fe,
              runStartedAt: ge < 0 ? null : this.getRunStart(Me - ge),
              bestTimes: Ue.map((ee => {
                let [Me, Pe] = ee;
                return {
                  playerName: Me,
                  seconds: Pe
                }
              }))
            };
            break
          }
          case "hudSpleef": {
            const [Me, Pe, Be] = ee;
            this.place = {
              kind: Me,
              eliminations: Pe,
              wins: Be
            };
            break
          }
        }
        this.publishPlace(this.place)
      }
      getRunStart(ee) {
        var Me;
        const Pe = "hudHome" === (null === (Me = this.place) || void 0 === Me ? void 0 : Me.kind) ? this.place.runStartedAt : null;
        return null !== Pe && Math.abs(Pe - ee) < 500 ? Pe : ee
      }
    }

    function FB(ee) {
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
    var gB = Pe(4857),
      UB = Pe(1426),
      KB = Pe(219);
    const kB = JSON.parse('{"c":{"constructionSiteA":{"name":"Construction Site A"},"quarry":{"name":"The Quarry","skill":"Mining"},"industry":{"name":"Demolition Yard","skill":"Demolition"},"market":{"name":"Market Street","skill":"Market"},"lumberMill":{"name":"Lumber Mill","skill":"Woodcutting"},"farm":{"name":"Greenville Farm","skill":"Farming"},"constructionSiteB":{"name":"Construction Site B"},"dealership":{"name":"Wheeler\'s Wheels"},"postOffice":{"name":"Post Office & Diner"},"station":{"name":"The Station"},"docks":{"name":"The Docks"}},"e":[[{"kind":"residential","name":"Hillside"},{"kind":"district","district":"quarry"},{"kind":"district","district":"industry"},{"kind":"residential","name":"Ridgeview"}],[{"kind":"residential","name":"Willow Gardens"},{"kind":"district","district":"constructionSiteA"},{"kind":"district","district":"market"},{"kind":"residential","name":"Maple Row"}],[{"kind":"residential","name":"Birchwood"},{"kind":"district","district":"farm"},{"kind":"district","district":"lumberMill"},{"kind":"district","district":"dealership"}],[{"kind":"residential","name":"Seaview"},{"kind":"district","district":"constructionSiteB"},{"kind":"residential","name":"Harbour Terrace"},{"kind":"residential","name":"Lighthouse Point"}]]}'),
      iB = KB.e.UK,
      dB = 1e3 * iB,
      mB = iB,
      OB = mB + 2 * iB,
      RB = 4 * OB + mB;

    function uB(ee, Me, Pe) {
      return Me >= ee.x0 && Me <= ee.x1 && Pe >= ee.z0 && Pe <= ee.z1
    }
    const ZB = kB.e,
      SB = Object.fromEntries(Object.entries(kB.c).map((ee => {
        let [Me, {
          name: Pe
        }] = ee;
        return [Me, Pe]
      })));

    function rB(ee, Me) {
      return [dB + mB + ee * OB, dB + mB + Me * OB]
    }

    function IB() {
      const ee = [];
      ZB.forEach(((Me, Pe) => {
        Me.forEach(((Me, Be) => {
          if ("residential" !== Me.kind) return;
          const [fe, Ee] = rB(Be, Pe);
          for (const [Pe, Ne, Qe] of [
              [0, 0, "north"],
              [1, 0, "north"],
              [0, 1, "south"],
              [1, 1, "south"]
            ]) ee.push({
            chunk: [fe / iB + Pe, 0, Ee / iB + Ne],
            facing: Qe,
            neighbourhood: Me.name
          })
        }))
      }));
      const Me = dB + RB / 2,
        Pe = ee => {
          let {
            chunk: Pe
          } = ee;
          return Math.hypot(Pe[0] * iB + iB / 2 - Me, Pe[2] * iB + iB / 2 - Me)
        };
      return ee.sort(((ee, Me) => Pe(ee) - Pe(Me)))
    }
    const DB = {
        market: "Crate",
        demolition: "Moonstone Explosive",
        mining: "Iron Pickaxe",
        woodcutting: "Iron Axe",
        farming: "Wheat"
      },
      bB = {
        earningPower: "greenvilleGame:marketEarningPower",
        power: "greenvilleGame:demolitionPower",
        points: "greenvilleGame:demolitionPoints",
        depth: "greenvilleGame:miningDepth",
        value: "greenvilleGame:miningValue",
        backpack: "greenvilleGame:miningBackpack",
        luck: "greenvilleGame:luck"
      };

    function vB(ee, Me) {
      switch (Me) {
        case "quarry":
          return SB.quarry;
        case "demolitionYard":
          return SB.industry;
        case "marketStreet":
          return SB.market;
        case "farm":
          return SB.farm;
        case "lumberMill":
          return SB.lumberMill;
        case "supermarket":
          return ee("greenvilleGame:market");
        case "demolition":
        case "mining":
        case "woodcutting":
        case "farming":
          return ee(`greenvilleGame:${Me}`)
      }
    }

    function nB(ee) {
      let {
        controller: Me,
        children: Pe
      } = ee;
      (0, De.i)(EB, null);
      const [Be, fe] = (0, Fe.useState)(null);
      (0, gB.j)(Be, ".RightElements");
      const Ee = Me.getPlace();
      return (0, ve.jsx)(Se.i, {
        placement: "topRight",
        children: (0, ve.jsx)("div", {
          className: "GreenvilleHudColumn",
          children: (0, ve.jsxs)("div", {
            ref: fe,
            className: "GreenvilleHudColumnStack",
            children: [Pe, "hudTown" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind) && (0, ve.jsx)(aB, {
              levels: Ee.levels
            }), "hudJob" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind) && (0, ve.jsx)(oB, {
              job: Ee
            }), "hudHome" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind) && Ee.bestTimes.length > 0 && (0, ve.jsx)(wB, {
              home: Ee
            }), "hudSpleef" === (null === Ee || void 0 === Ee ? void 0 : Ee.kind) && (0, ve.jsx)("div", {
              className: "GreenvilleTrackerCard",
              children: (0, ve.jsx)(AB, {
                rows: [
                  ["greenvilleGame:spleefEliminations", Ee.eliminations],
                  ["greenvilleGame:spleefWins", Ee.wins]
                ]
              })
            })]
          })
        })
      })
    }

    function AB(ee) {
      let {
        rows: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsx)("ul", {
        className: "GreenvilleTrackerRows",
        children: Me.map((ee => {
          let [Me, Be] = ee;
          return (0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Pe(Me)
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: (0, te.e)(Be)
            })]
          }, Me)
        }))
      })
    }

    function aB(ee) {
      let {
        levels: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard GreenvilleJobsStrip",
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Pe("greenvilleGame:jobs")
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleJobsStripJobs",
          children: Ne.map(((ee, Be) => {
            const fe = Me[Be];
            return (0, ve.jsxs)("li", {
              className: Ze()("GreenvilleJobsStripJob", {
                Max: fe >= 50
              }),
              "aria-label": Pe("greenvilleGame:jobLevel", {
                job: Pe(`greenvilleGame:${ee}`),
                level: fe
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleJobsStripIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(re.d, {
                  itemName: DB[ee],
                  amount: 0
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleJobsStripLevel",
                "aria-hidden": "true",
                children: Pe("greenvilleGame:levelShort", {
                  level: fe
                })
              })]
            }, ee)
          }))
        })]
      })
    }

    function oB(ee) {
      let {
        job: {
          stats: Me,
          next: Pe
        }
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [Me.length > 0 && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerCard",
          children: (0, ve.jsx)("ul", {
            className: "GreenvilleTrackerRows",
            children: Me.map((ee => {
              let {
                stat: Me,
                value: Pe,
                max: fe,
                boosted: Ee
              } = ee;
              return (0, ve.jsxs)("li", {
                className: "GreenvilleTrackerRow",
                children: [(0, ve.jsx)("span", {
                  className: "GreenvilleTrackerLabel",
                  children: Be(bB[Me])
                }), (0, ve.jsxs)("span", {
                  className: Ze()("GreenvilleTrackerValue", {
                    Boosted: Ee
                  }),
                  children: [(0, te.e)(Pe), null !== fe && `/${(0,te.e)(fe)}`]
                })]
              }, Me)
            }))
          })
        }), null !== Pe && (0, ve.jsxs)("div", {
          className: "GreenvilleTrackerCard GreenvilleNextUnlock",
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleNextUnlockEyebrow",
            children: Be("greenvilleGame:nextUnlock")
          }), (0, ve.jsxs)("div", {
            className: "GreenvilleNextUnlockBody",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleNextUnlockIcon",
              "aria-hidden": "true",
              children: (0, ve.jsx)(re.d, {
                itemName: Pe.item,
                amount: 0
              })
            }), (0, ve.jsxs)("span", {
              className: "GreenvilleNextUnlockText",
              children: [(0, ve.jsx)("strong", {
                className: "GreenvilleNextUnlockName",
                children: Be(Pe.nameKey)
              }), (0, ve.jsx)("span", {
                className: "GreenvilleNextUnlockLevel",
                children: Be("greenvilleGame:unlockAtLevel", {
                  level: Pe.level
                })
              })]
            })]
          })]
        })]
      })
    }

    function wB(ee) {
      let {
        home: Me
      } = ee;
      const {
        t: Pe,
        selectedLanguage: Be
      } = (0, Xe.A)(), fe = (0, sM.h)("hiddenPlayerNames");
      return (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: [(0, ve.jsxs)("strong", {
          className: "GreenvilleTrackerTitle GreenvilleBestTimesTitle",
          children: [(0, ve.jsx)(RM.c, {
            name: "trophy"
          }), Pe("greenvilleGame:parkourBestTimes")]
        }), (0, ve.jsx)("ol", {
          className: "GreenvilleTrackerRows",
          children: Me.bestTimes.slice(0, 3).map(((ee, Me) => {
            let {
              playerName: Ee,
              seconds: Ne
            } = ee;
            return (0, ve.jsxs)("li", {
              className: Ze()("GreenvilleTrackerRow GreenvilleBestTime", {
                First: 0 === Me
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleBestTimeRank",
                children: Me + 1
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, UB.g)(Ee, fe)
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerValue",
                children: Pe("greenvilleGame:parkourTime", {
                  seconds: Ne.toLocaleString(Be.code, {
                    minimumFractionDigits: 1,
                    maximumFractionDigits: 1
                  })
                })
              })]
            }, `${Me}|${Ee}`)
          }))
        })]
      })
    }
    const JB = "greenvilleLevelUpsView";
    class XB {
      constructor(ee) {
        this.publishReveals = ee, this.reveals = [], this.token = 0, this.holdTimer = null, this.heldAfterToken = 0, this.holdFor = ee => {
          var Me, Pe;
          this.dispose(), this.heldAfterToken = null !== (Me = null === (Pe = this.reveals[0]) || void 0 === Pe ? void 0 : Pe.token) && void 0 !== Me ? Me : this.token, this.holdTimer = window.setTimeout((() => {
            this.holdTimer = null, this.publishReveals(this.getReveals())
          }), ee)
        }, this.celebrate = (ee, Me) => {
          this.setReveals([...this.reveals, {
            kind: "celebration",
            celebration: ee,
            gold: Me,
            token: ++this.token
          }])
        }, this.revealed = ee => {
          this.setReveals(this.reveals.filter((Me => Me.token !== ee)))
        }
      }
      getReveals() {
        return null === this.holdTimer ? this.reveals : this.reveals.filter((ee => ee.token <= this.heldAfterToken))
      }
      dispose() {
        null !== this.holdTimer && (window.clearTimeout(this.holdTimer), this.holdTimer = null)
      }
      ZK(ee) {
        const [Me, Pe, Be] = ee;
        this.setReveals([...this.reveals, {
          kind: "levelUp",
          job: Me,
          level: Pe,
          unlocks: Be.map((ee => {
            let [Me, Pe, Be] = ee;
            return {
              item: Me,
              nameKey: Pe,
              level: Be
            }
          })),
          token: ++this.token
        }])
      }
      setReveals(ee) {
        this.reveals = ee, this.publishReveals(this.getReveals())
      }
    }
    const lB = [{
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
      GB = {
        movedIn: "greenvilleGame:tutCelebrateMovedIn",
        firstGold: "greenvilleGame:tutCelebrateFirstGold",
        firstCar: "greenvilleGame:tutCelebrateFirstCar",
        lessonDone: "greenvilleGame:tutCelebrateLessonDone"
      },
      VB = Array.from({
        length: 16
      }, ((ee, Me) => ({
        "--angle": 360 * Me / 16 + Me % 3 * 7 + "deg",
        "--distance": 5 + Me % 4 * 1.2 + "rem",
        "--delay": Me % 5 * 30 + "ms"
      })));

    function yB(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(JB, null);
      const Pe = Me.getReveals();
      return 0 === Pe.length ? null : (0, oe.createPortal)((0, ve.jsx)(LB, {
        reveal: Pe[0],
        onDone: Me.revealed
      }, Pe[0].token), document.body)
    }

    function LB(ee) {
      let {
        reveal: Me,
        onDone: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = (0, Fe.useRef)(null), Ee = "levelUp" === Me.kind ? Me.unlocks : [], Ne = 0 === Ee.length ? 2600 : 4200;
      return (0, Fe.useLayoutEffect)((() => {
        const ee = document.querySelector(".GreenvilleTopBar");
        ee && fe.current.style.setProperty("--top-bar-bottom", `${ee.getBoundingClientRect().bottom}px`)
      }), []), (0, Fe.useEffect)((() => {
        const ee = fe.current.animate(lB, {
          duration: Ne,
          fill: "both"
        });
        return ee.onfinish = () => {
          Pe(Me.token)
        }, () => {
          ee.onfinish = null, ee.cancel()
        }
      }), [Me, Ne, Pe]), (0, ve.jsxs)("div", {
        ref: fe,
        className: Ze()("GreenvilleLevelUpReveal", {
          Plain: 0 === Ee.length
        }),
        style: {
          "--reveal-ms": `${Ne}ms`,
          "--unlock-count": Ee.length
        },
        role: "status",
        children: [Ee.length > 0 && (0, ve.jsx)("div", {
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
              children: VB.map(((ee, Me) => (0, ve.jsx)("span", {
                style: ee
              }, Me)))
            }), (0, ve.jsx)("div", {
              className: "GreenvilleLevelUpRevealIcon",
              children: Ee.map((ee => (0, ve.jsx)("div", {
                className: "GreenvilleLevelUpRevealItem",
                children: (0, ve.jsx)(re.d, {
                  itemName: ee.item,
                  amount: 0
                })
              }, `${ee.level}|${ee.nameKey}`)))
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleLevelUpRevealText",
          children: ["levelUp" === Me.kind && (0, ve.jsx)(CB, {
            levelUp: Me
          }), "celebration" === Me.kind && (0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: Be(GB[Me.celebration], {
              gold: (0, te.e)(Me.gold)
            })
          })]
        })]
      })
    }

    function CB(ee) {
      let {
        levelUp: {
          job: Me,
          level: Pe,
          unlocks: Be
        }
      } = ee;
      const {
        t: fe
      } = (0, Xe.A)(), Ee = fe(`greenvilleGame:${Me}`);
      return (0, ve.jsxs)(ve.Fragment, {
        children: [Be.length > 0 && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: fe("greenvilleGame:levelUpUnlockHeading", {
              job: Ee,
              level: 1 === Be.length ? Be[0].level : Pe
            })
          }), (0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealNames",
            children: Be.map((ee => (0, ve.jsx)("span", {
              className: "GreenvilleLevelUpRevealName FullyFancyText",
              children: fe(ee.nameKey)
            }, `${ee.level}|${ee.nameKey}`)))
          })]
        }), 0 === Be.length && (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealHeading SmallTextBold",
            children: fe("greenvilleGame:levelUpHeading")
          }), (0, ve.jsx)("span", {
            className: "GreenvilleLevelUpRevealName FullyFancyText",
            children: fe("greenvilleGame:jobLevel", {
              job: Ee,
              level: Pe
            })
          })]
        })]
      })
    }
    const WB = "greenvilleMarketView";

    function YB(ee) {
      return ee.map((ee => {
        let [Me, Pe, Be, fe, Ee, Ne] = ee;
        return {
          key: `${Me}|${Pe}|${Be}|${fe}|${Ee}`,
          icon: Me,
          target: [Pe, Be, fe],
          item: Ee,
          label: Ne
        }
      }))
    }
    class TB {
      constructor(ee) {
        this.cU = ee, this.view = null
      }
      getView() {
        return this.view
      }
      ZK(ee) {
        const Me = performance.now();
        switch (ee[0]) {
          case "hide":
            this.view = null;
            break;
          case "marketIdle":
            this.view = {
              job: null,
              waypoints: YB(ee[1])
            };
            break;
          case "marketPick":
          case "marketStock": {
            const [Pe, Be, fe, Ee] = ee;
            this.view = {
              job: {
                kind: Pe,
                goods: Be,
                tipEndsAt: Ee > 0 ? Me + Ee : 0
              },
              waypoints: YB(fe)
            };
            break
          }
          case "marketDeliver": {
            const [Pe, Be, fe, Ee, Ne, Qe] = ee;
            this.view = {
              job: {
                kind: Pe,
                parcelsLeft: Be,
                delivered: fe,
                gold: Ee,
                endsAt: Me + Qe
              },
              waypoints: YB(Ne)
            };
            break
          }
        }
        this.cU(this.view)
      }
    }
    var xB = Pe(39165);
    const HB = [{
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

    function qB(ee) {
      var Me;
      let {
        controller: Pe
      } = ee;
      (0, De.i)(WB, null);
      const Be = null === (Me = Pe.getView()) || void 0 === Me ? void 0 : Me.job;
      return "marketDeliver" !== (null === Be || void 0 === Be ? void 0 : Be.kind) ? null : (0, ve.jsx)(zB, {
        endsAt: Be.endsAt,
        delivered: Be.delivered
      })
    }

    function zB(ee) {
      let {
        endsAt: Me,
        delivered: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = Math.max(0, Math.ceil((0, xB.e)(Me))), Ee = (0, Fe.useRef)(null), Ne = (0, Fe.useRef)(null), Qe = (0, Fe.useRef)({
        endsAt: Me,
        delivered: Pe
      }), [ge, Ue] = (0, Fe.useState)(null);
      (0, Fe.useLayoutEffect)((() => {
        const ee = Pe > Qe.current.delivered ? Math.round((Me - Qe.current.endsAt) / 1e3) : 0;
        var Be;
        (Qe.current = {
          endsAt: Me,
          delivered: Pe
        }, ee <= 0) || (Ue((Me => {
          var Pe;
          return {
            seconds: ee,
            token: (null !== (Pe = null === Me || void 0 === Me ? void 0 : Me.token) && void 0 !== Pe ? Pe : 0) + 1
          }
        })), (0, me.d)() || (null === (Be = Ne.current) || void 0 === Be || Be.cancel(), Ne.current = Ee.current.animate(HB, {
          duration: 420,
          easing: "ease-out"
        })))
      }), [Me, Pe]), (0, Fe.useEffect)((() => () => {
        var ee;
        null === (ee = Ne.current) || void 0 === ee || ee.cancel()
      }), []);
      const Ke = Math.floor(fe / 60);
      return (0, ve.jsxs)("div", {
        className: Ze()("GreenvilleMarketCountdown", {
          Urgent: fe < 10
        }),
        role: "timer",
        children: [(0, ve.jsxs)("div", {
          ref: Ee,
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Ke, ":", String(fe % 60).padStart(2, "0")]
        }), null !== ge && (0, ve.jsx)("div", {
          className: "GreenvilleMarketCountdownAdded FullyFancyText",
          onAnimationEnd: () => {
            Ue(null)
          },
          children: Be("greenvilleGame:marketCountdownAdded", {
            seconds: ge.seconds
          })
        }, ge.token)]
      })
    }

    function pB(ee) {
      var Me;
      let {
        controller: Pe
      } = ee;
      (0, De.i)(WB, null);
      const Be = null === (Me = Pe.getView()) || void 0 === Me ? void 0 : Me.job;
      return Be ? (0, ve.jsxs)("div", {
        className: "GreenvilleTrackerCard",
        children: ["marketDeliver" === Be.kind && (0, ve.jsx)(sB, {
          shift: Be
        }), "marketDeliver" !== Be.kind && (0, ve.jsx)(cB, {
          task: Be
        })]
      }) : null
    }

    function cB(ee) {
      let {
        task: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)(), Be = "marketPick" === Me.kind && Me.goods.every((ee => {
        let [, Me] = ee;
        return 0 === Me
      }));
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Pe("marketPick" === Me.kind ? "greenvilleGame:marketPanelOrder" : "greenvilleGame:marketPanelCrate")
        }), (0, ve.jsx)("ul", {
          className: "GreenvilleTrackerRows",
          children: Me.goods.map((ee => {
            let [Me, Be, fe] = ee;
            return (0, ve.jsxs)("li", {
              className: Ze()("GreenvilleTrackerRow", {
                Done: 0 === Be
              }),
              children: [(0, ve.jsx)("span", {
                className: "GreenvilleTrackerIcon",
                "aria-hidden": "true",
                children: (0, ve.jsx)(re.d, {
                  itemName: Me,
                  amount: 0
                })
              }), (0, ve.jsx)("span", {
                className: "GreenvilleTrackerLabel",
                children: (0, BB.c)(Pe, Me)
              }), (0, ve.jsxs)("span", {
                className: "GreenvilleTrackerValue",
                children: [fe - Be, "/", fe]
              })]
            }, Me)
          }))
        }), Be && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Pe("greenvilleGame:marketPanelReturn")
        }), !Be && 0 !== Me.tipEndsAt && (0, ve.jsx)(jB, {
          endsAt: Me.tipEndsAt
        })]
      })
    }

    function jB(ee) {
      let {
        endsAt: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)(), Be = Math.ceil((0, xB.e)(Me));
      return Be <= 0 ? null : (0, ve.jsx)("div", {
        className: "GreenvilleTrackerTip",
        children: Pe("greenvilleGame:marketPanelTip", {
          seconds: Be
        })
      })
    }

    function sB(ee) {
      let {
        shift: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("strong", {
          className: "GreenvilleTrackerTitle",
          children: Pe("greenvilleGame:marketPanelDeliveries")
        }), (0, ve.jsxs)("ul", {
          className: "GreenvilleTrackerRows",
          children: [(0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Pe("greenvilleGame:marketPanelParcels")
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Me.parcelsLeft
            })]
          }), (0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Pe("greenvilleGame:marketPanelDelivered")
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue",
              children: Me.delivered
            })]
          }), (0, ve.jsxs)("li", {
            className: "GreenvilleTrackerRow",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTrackerLabel",
              children: Pe("greenvilleGame:marketPanelEarned")
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerIcon",
              "aria-hidden": "true",
              children: (0, ve.jsx)(re.d, {
                itemName: "Gold Coin",
                amount: 0
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTrackerValue Gold",
              children: (0, te.e)(Me.gold)
            })]
          })]
        }), 0 === Me.parcelsLeft && (0, ve.jsx)("div", {
          className: "GreenvilleTrackerReady",
          role: "status",
          children: Pe("greenvilleGame:marketPanelBackToBay")
        })]
      })
    }
    const hB = {
      marketNpc: "comment-dots",
      marketShelf: "cart-shopping",
      marketHouse: "house",
      marketDepot: "truck"
    };

    function tB(ee) {
      var Me;
      let {
        market: Pe,
        markers: Be
      } = ee;
      (0, De.i)(WB, null);
      const fe = null === (Me = Pe.getView()) || void 0 === Me ? void 0 : Me.waypoints;
      return null !== fe && void 0 !== fe && fe.length ? (0, ve.jsx)("div", {
        className: "GreenvilleMarketWaypoints",
        children: fe.map((ee => (0, ve.jsx)(ef, {
          waypoint: ee,
          bind: Be.waypoints.bindMarker(ee.key)
        }, ee.key)))
      }) : null
    }

    function ef(ee) {
      let {
        waypoint: {
          icon: Me,
          item: Pe,
          label: Be
        },
        bind: fe
      } = ee;
      return (0, ve.jsxs)(Mf, {
        bind: fe,
        house: "marketHouse" === Me,
        label: Be,
        children: [null !== Pe && (0, ve.jsx)("span", {
          className: "GreenvilleMarketWaypointItem",
          children: (0, ve.jsx)(re.d, {
            itemName: Pe,
            amount: 0
          })
        }), null === Pe && (0, ve.jsx)(RM.c, {
          name: hB[Me]
        })]
      })
    }

    function Mf(ee) {
      let {
        bind: Me,
        house: Pe,
        label: Be,
        extra: fe,
        children: Ee
      } = ee;
      return (0, ve.jsxs)("div", {
        ref: Me,
        className: Ze()("GreenvilleMarketWaypoint", {
          House: Pe
        }),
        children: [Pe && (0, ve.jsx)(Pf, {}), (0, ve.jsx)("div", {
          className: "GreenvilleMarketWaypointBadge",
          children: Ee
        }), fe, (0, ve.jsxs)("div", {
          className: "GreenvilleMarketWaypointLabels",
          children: [null !== Be && (0, ve.jsx)("span", {
            className: "GreenvilleMarketWaypointLabel SmallTextBold",
            children: Be
          }), (0, ve.jsx)("span", {
            className: "GreenvilleMarketWaypointDistance SmallTextBold"
          })]
        })]
      })
    }

    function Pf() {
      const ee = (0, Fe.useRef)(null);
      return (0, LP.d)(ee), (0, ve.jsx)("span", {
        ref: ee,
        className: "GreenvilleMarketWaypointPulse"
      })
    }
    const Bf = {
      labels: "GreenvilleMarketWaypointLabels",
      distance: "GreenvilleMarketWaypointDistance"
    };
    class ff {
      constructor(ee) {
        this.market = ee, this.waypoints = new de.d(Bf, "greenvilleGame:marketDistance")
      }
      frame(ee, Me) {
        this.waypoints.setRender(ee);
        const Pe = this.market.getView();
        if (Pe && this.waypoints.hasMarkers())
          for (const {
              key: Be,
              target: fe
            }
            of Pe.waypoints) this.waypoints.update(Be, fe[0], fe[1] + 1, fe[2], Me)
      }
    }
    const Ef = "greenvilleMapView",
      Nf = {
        open: !1
      };
    class Qf extends iM {
      constructor(ee, Me, Pe) {
        super(Nf, ee, Me), this.nav = Pe, this.open = () => {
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
    var Ff = Pe(41244),
      gf = Pe(41228);
    const Uf = {
      Street: "St",
      Avenue: "Ave",
      Road: "Rd",
      Lane: "Ln"
    };

    function Kf(ee, Me) {
      return Me.map(((Me, Pe) => {
        const Be = Me.lastIndexOf(" "),
          fe = Me.slice(Be + 1);
        let Ee = Uf[fe];
        return void 0 === Ee && (console.warn(`Greenville street "${Me}" has no suffix abbreviation`), Ee = fe), {
          axis: ee,
          line: Pe,
          name: Me,
          shortName: Me.slice(0, Be),
          suffix: Ee
        }
      }))
    }
    const kf = {
        eastWest: Kf("eastWest", ["Hillcrest Road", "Oak Street", "Main Street", "Elm Street", "Harbour Road"]),
        northSouth: Kf("northSouth", ["Willow Lane", "Birch Avenue", "Market Street", "Maple Avenue", "Station Road"])
      },
      df = {
        kind: "outside"
      };

    function mf(ee, Me, Pe) {
      return 100 * (ee + 1) + Me + (Pe ? 1 : 0)
    }

    function Of(ee, Me, Pe, Be) {
      return {
        x0: dB + ee,
        z0: dB + Me,
        x1: dB + ee + Pe - 1,
        z1: dB + Me + Be - 1
      }
    }
    let Rf = null;

    function uf(ee, Me, Pe, Be) {
      if (Be && "outside" !== Be.kind) {
        const {
          box: Pe
        } = Be;
        if (!uB(Pe, ee, Me) && uB({
            x0: Pe.x0 - 2,
            z0: Pe.z0 - 2,
            x1: Pe.x1 + 2,
            z1: Pe.z1 + 2
          }, ee, Me)) return Be
      }
      return function(ee, Me, Pe) {
        const {
          eastWest: Be,
          northSouth: fe
        } = kf;
        switch (ee.kind) {
          case "outside":
            return df;
          case "street": {
            const Me = ee.segment * OB + mB,
              Pe = ee.line * OB;
            return {
              kind: "street",
              box: "eastWest" === ee.axis ? Of(Me, Pe, OB - mB, mB) : Of(Pe, Me, mB, OB - mB),
              street: kf[ee.axis][ee.line],
              block: 100 * (ee.segment + 1)
            }
          }
          case "junction": {
            const Ee = Of(ee.column * OB, ee.row * OB, mB, mB),
              Ne = [Be[ee.row], fe[ee.column]],
              Qe = "street" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? Pe.street : "junction" === (null === Pe || void 0 === Pe ? void 0 : Pe.kind) ? Pe.along : null,
              Fe = Qe && Ne.includes(Qe) ? Qe : Math.abs(Math.sin(Me)) > Math.abs(Math.cos(Me)) ? Ne[0] : Ne[1];
            return {
              kind: "junction",
              box: Ee,
              along: Fe,
              cross: Fe === Ne[0] ? Ne[1] : Ne[0]
            }
          }
          case "plot": {
            const Me = ee.column * OB + mB + ee.dx * mB,
              Pe = ee.row * OB + mB + ee.dz * mB,
              fe = 0 === ee.dz;
            return {
              kind: "plot",
              box: Of(Me, Pe, mB, mB),
              plotId: (Ee = (dB + Me) / mB, Ne = (dB + Pe) / mB, Rf || (Rf = new Map(IB().map(((ee, Me) => {
                let {
                  chunk: Pe
                } = ee;
                return [`${Pe[0]},${Pe[2]}`, Me + 1]
              })))), Rf.get(`${Ee},${Ne}`)),
              number: mf(ee.column, 0 === ee.dx ? 30 : 70, fe),
              street: Be[fe ? ee.row : ee.row + 1],
              neighbourhood: ee.neighbourhood
            }
          }
          case "tile": {
            const {
              column: Me,
              row: Pe,
              district: fe
            } = ee;
            return {
              kind: "tile",
              box: Of(Me * OB + mB, Pe * OB + mB, OB - mB, OB - mB),
              district: fe,
              number: mf(Me, 50, !0),
              street: Be[Pe]
            }
          }
        }
        var Ee, Ne
      }(function(ee, Me) {
        const Pe = ee - dB,
          Be = Me - dB;
        if (Pe < 0 || Be < 0 || Pe >= RB || Be >= RB) return {
          kind: "outside"
        };
        const fe = Math.floor(Pe / OB),
          Ee = Math.floor(Be / OB),
          Ne = Pe - fe * OB - mB,
          Qe = Be - Ee * OB - mB;
        if (Ne < 0 && Qe < 0) return {
          kind: "junction",
          column: fe,
          row: Ee
        };
        if (Qe < 0) return {
          kind: "street",
          axis: "eastWest",
          line: Ee,
          segment: fe
        };
        if (Ne < 0) return {
          kind: "street",
          axis: "northSouth",
          line: fe,
          segment: Ee
        };
        const Fe = ZB[Ee][fe];
        return "residential" === Fe.kind ? {
          kind: "plot",
          column: fe,
          row: Ee,
          dx: Math.floor(Ne / mB),
          dz: Math.floor(Qe / mB),
          neighbourhood: Fe.name
        } : {
          kind: "tile",
          column: fe,
          row: Ee,
          district: Fe.district
        }
      }(ee, Me), Pe, Be)
    }

    function Zf(ee) {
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
    const Sf = KB.e.UK,
      rf = {
        origin: dB,
        size: RB,
        SM: -2 * Sf,
        rM: 4 * Sf
      },
      If = new Set(["quarry", "industry"]);
    const Df = {
        origin: 1562 * Sf,
        size: 13 * Sf,
        SM: 0,
        rM: 5 * Sf
      },
      bf = Pe.p + "static/media/greenvilleSewers.9ca15fd9e781052910dd.png";
    var vf = Pe(41149),
      nf = Pe(41235),
      Af = Pe(42152),
      af = Pe(42143),
      of = Pe(258);
    const wf = KB.e.UK;
    class Jf {
      constructor(ee, Me, Pe) {
        this.api = ee, this.map = Me, this.canvas = document.createElement("canvas"), this.context = this.canvas.getContext("2d"), this.image = this.context.createImageData(wf, wf), this.columns = void 0, this.lowestLayer = void 0, this.layers = void 0, this.plots = void 0, this.baked = null, this.Jd = !1, this.ids = new Uint16Array(wf * wf), this.tops = new Int32Array(wf * wf), this.edgeIds = new Uint16Array(wf), this.edgeTops = new Int32Array(wf), this.heights = void 0, this.versions = void 0, this.current = void 0, this.stale = void 0, this.painted = void 0, this.order = [], this.focus = {
          column: -1,
          row: -1
        }, this.colours = null, this.host = null, this.timer = null, this.cancelIdle = null, this.pass = ee => {
          this.cancelIdle = null;
          let Me = !1;
          const Pe = performance.now();
          let Be = !0;
          if (this.colours && this.host && this.host.clientWidth > 0)
            for (const fe of this.order) {
              if (!this.readVersions(fe)) continue;
              const Ee = !ee.didTimeout && ee.timeRemaining() < 2;
              if (!Be && (Ee || performance.now() - Pe > 6)) {
                Me = !0;
                break
              }
              Be = !1, this.versions.set(this.current, fe * this.layers), this.paint(fe % this.columns, Math.floor(fe / this.columns), this.colours.lookup, this.colours.drawn)
            }
          this.schedule(Me ? 0 : 500)
        };
        const {
          origin: Be,
          size: fe,
          SM: Ee,
          rM: Ne
        } = Me.area;
        this.columns = fe / wf, this.lowestLayer = Ee / wf, this.layers = (Ne - Ee) / wf, this.plots = new Set(Pe.map((ee => {
          let {
            chunkX: Me,
            chunkZ: Pe
          } = ee;
          return Pe * this.columns + Me
        }))), this.heights = new Int32Array(fe * fe).fill(Af.h), this.versions = new Float64Array(this.columns * this.columns * this.layers).fill(NaN), this.current = new Float64Array(this.layers), this.stale = new Uint8Array(this.columns * this.columns), this.painted = new Uint8Array(this.columns * this.columns), this.canvas.width = fe, this.canvas.height = fe, this.canvas.className = "GreenvilleNavMapTerrain", 0 !== Pe.length ? (this.focusOn(Be + fe / 2, Be + fe / 2), Promise.all([(0, af.d)(), this.drawBakedMap()]).then((ee => {
          let [Me] = ee;
          this.colours = {
            lookup: Me,
            drawn: Me.getDrawnIds()
          }
        }), (ee => {
          console.error("Greenville map: block colours failed to load", ee)
        })), this.schedule(0)) : this.drawBakedMap()
      }
      mount(ee) {
        this.host = ee, null === ee || void 0 === ee || ee.replaceChildren(this.canvas)
      }
      focusOn(ee, Me) {
        const {
          columns: Pe
        } = this, {
          origin: Be
        } = this.map.area, fe = Math.min(Pe - 1, Math.max(0, Math.floor((ee - Be) / wf))), Ee = Math.min(Pe - 1, Math.max(0, Math.floor((Me - Be) / wf)));
        fe === this.focus.column && Ee === this.focus.row || (this.focus = {
          column: fe,
          row: Ee
        }, this.order = [...this.plots].sort(((ee, Me) => Math.hypot(ee % Pe - fe, Math.floor(ee / Pe) - Ee) - Math.hypot(Me % Pe - fe, Math.floor(Me / Pe) - Ee))))
      }
      forget(ee, Me) {
        const Pe = Me * this.columns + ee;
        this.stale[Pe] = 1, this.versions.fill(NaN, Pe * this.layers, (Pe + 1) * this.layers)
      }
      dispose() {
        var ee, Me;
        null !== this.timer && clearTimeout(this.timer), null === (ee = this.cancelIdle) || void 0 === ee || ee.call(this), this.host = null, this.Jd = !0, null === (Me = this.baked) || void 0 === Me || Me.close(), this.baked = null
      }
      async drawBakedMap() {
        try {
          const ee = await fetch(this.map.imageUrl);
          if (!ee.ok) throw new Error(`HTTP ${ee.status}`);
          const Me = await createImageBitmap(await ee.blob(), {
            colorSpaceConversion: "none"
          });
          if (this.Jd) return void Me.close();
          this.baked = Me, this.context.drawImage(Me, 0, 0)
        } catch (ee) {
          console.error("Greenville map: the baked map failed to load", ee)
        }
      }
      schedule(ee) {
        this.timer = setTimeout((() => {
          this.timer = null, this.cancelIdle = (0, of.b)(this.pass, {
            timeoutMs: 1e3
          })
        }), ee)
      }
      readVersions(ee) {
        const {
          origin: Me
        } = this.map.area, Pe = Me / wf + ee % this.columns, Be = Me / wf + Math.floor(ee / this.columns);
        let fe = !1;
        for (let Ne = 0; Ne < this.layers; Ne++) {
          var Ee;
          const Me = null !== (Ee = this.api.getChunkVersion(Pe, this.lowestLayer + Ne, Be)) && void 0 !== Ee ? Ee : 0;
          this.current[Ne] = Me, fe ||= Me !== this.versions[ee * this.layers + Ne]
        }
        return fe
      }
      repaintIfPainted(ee, Me) {
        const Pe = Me * this.columns + ee;
        ee < this.columns && Me < this.columns && 1 === this.painted[Pe] && this.versions.fill(NaN, Pe * this.layers, (Pe + 1) * this.layers)
      }
      storeHeights(ee, Me) {
        const {
          size: Pe
        } = this.map.area;
        let Be = !1,
          fe = !1;
        for (let Ee = 0; Ee < this.ids.length; Ee++) {
          const Ne = Ee % wf,
            Qe = Math.floor(Ee / wf),
            Fe = (Me * wf + Qe) * Pe + ee * wf + Ne,
            ge = 0 === this.ids[Ee] ? Af.h : this.tops[Ee];
          this.heights[Fe] !== ge && (Be ||= Ne === wf - 1, fe ||= Qe === wf - 1, this.heights[Fe] = ge)
        }
        Be && this.repaintIfPainted(ee + 1, Me), fe && this.repaintIfPainted(ee, Me + 1)
      }
      readEdgeHeights(ee, Me, Pe, Be, fe) {
        const {
          origin: Ee,
          size: Ne,
          SM: Qe,
          rM: Fe
        } = this.map.area;
        this.api.readColumnTops(ee, Me, Pe, Be, Qe, Fe, fe, this.edgeIds, this.edgeTops);
        const ge = Pe - ee;
        for (let Ue = 0; Ue < wf; Ue++) {
          const Pe = (Me - Ee + Math.floor(Ue / ge)) * Ne + ee - Ee + Ue % ge;
          this.heights[Pe] = 0 === this.edgeIds[Ue] ? Af.h : this.edgeTops[Ue]
        }
      }
      paint(ee, Me, Pe, Be) {
        const {
          origin: fe,
          size: Ee,
          SM: Ne,
          rM: Qe
        } = this.map.area, Fe = Me * this.columns + ee, ge = 1 === this.stale[Fe];
        this.stale[Fe] = 0;
        const Ue = fe + ee * wf,
          Ke = fe + Me * wf,
          ke = Ee - (ee + 1) * wf,
          {
            ids: ie,
            tops: de,
            heights: me
          } = this;
        if (0 === this.current[0 - this.lowestLayer]) return void(ge && (this.context.clearRect(ke, Me * wf, wf, wf), this.baked && this.context.drawImage(this.baked, ke, Me * wf, wf, wf, ke, Me * wf, wf, wf), ie.fill(0), this.storeHeights(ee, Me)));
        this.painted[Fe] = 1, this.api.readColumnTops(Ue, Ke, Ue + wf, Ke + wf, Ne, Qe, Be, ie, de), this.storeHeights(ee, Me), this.plots.has(Fe - 1) || this.readEdgeHeights(Ue - 1, Ke, Ue, Ke + wf, Be), this.plots.has(Fe - this.columns) || this.readEdgeHeights(Ue, Ke - 1, Ue + wf, Ke, Be);
        const Oe = this.image.data;
        for (let Re = 0; Re < wf; Re++)
          for (let Be = 0; Be < wf; Be++) {
            const fe = 4 * (Re * wf + wf - 1 - Be),
              Ne = ie[Re * wf + Be];
            if (0 === Ne) {
              Oe[fe + 3] = 0;
              continue
            }
            const Qe = ee * wf + Be,
              Fe = Me * wf + Re;
            Pe.drawPixel(Oe, fe, Ne, de[Re * wf + Be], me[(Fe - 1) * Ee + Qe], me[Fe * Ee + Qe - 1])
          }
        this.context.putImageData(this.image, ke, Me * wf)
      }
    }
    const Xf = 5 * Math.PI / 180,
      lf = {
        u: NaN,
        v: NaN,
        left: NaN,
        top: NaN,
        scale: NaN,
        heading: NaN
      };
    class Gf {
      constructor(ee) {
        this.onTerrainHost = ee, this.terrainHost = null, this.nK = null, this.worldResize = null, this.worldPx = {
          width: 0,
          height: 0
        }, this.arrowTrack = null, this.arrow = null, this.written = {
          ...lf
        }, this.goalTrack = null, this.goal = null, this.mountTerrain = ee => {
          this.terrainHost = ee, this.onTerrainHost()
        }, this.mountWorld = ee => {
          var Me;
          this.nK = ee, this.written = {
            ...lf
          }, null === (Me = this.worldResize) || void 0 === Me || Me.disconnect(), this.worldResize = null, ee && (this.worldResize = new ResizeObserver((ee => {
            let [Me] = ee;
            this.worldPx = {
              width: Me.contentRect.width,
              height: Me.contentRect.height
            }, this.written.scale = NaN
          })), this.worldResize.observe(ee))
        }, this.mountArrow = ee => {
          var Me;
          this.arrowTrack = ee, this.arrow = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".GreenvilleNavArrow")) && void 0 !== Me ? Me : null, this.written = {
            ...lf
          }
        }, this.mountGoal = ee => {
          this.goalTrack = ee, ee && (ee.hidden = null === this.goal), this.written.left = NaN
        }
      }
      setGoal(ee) {
        this.goal = ee, this.goalTrack && (this.goalTrack.hidden = null === ee), this.written.left = NaN
      }
      write(ee, Me, Pe, Be, fe, Ee, Ne) {
        const {
          nK: Qe,
          arrowTrack: Fe,
          arrow: ge,
          written: Ue
        } = this;
        if (!Qe || !Fe || !ge) return;
        const Ke = Math.abs(Math.atan2(Math.sin(Pe - Ue.heading), Math.cos(Pe - Ue.heading))),
          ke = Ee !== Ue.scale,
          {
            width: ie,
            height: de
          } = this.worldPx,
          me = ke || !(Math.hypot((Be - Ue.left) * ie, (fe - Ue.top) * de) < 1),
          Oe = ke || !(Math.hypot(ee - Ue.u, Me - Ue.v) * Math.min(ie, de) * Ee < 1);
        me && (this.written.left = Be, this.written.top = fe, Qe.style.transform = `translate(${100*Be}%, ${100*fe}%) scale(${Ee})`, this.writeGoal(Be, fe, Ee)), Oe && (this.written.u = ee, this.written.v = Me, Fe.style.transform = `translate(${100*ee}%, ${100*Me}%)`), (ke || Ke >= Xf) && (ge.style.transform = `translate(-50%, -50%) scale(${1/Ee}) rotate(${180+180*Pe/Math.PI}deg)`, this.written.heading = Pe), ke && (Qe.style.setProperty("--greenville-map-unzoom", String(1 / Ee)), Qe.style.setProperty("--greenville-map-fade", String(Ne)), this.written.scale = Ee)
      }
      writeGoal(ee, Me, Pe) {
        const {
          goal: Be,
          goalTrack: fe
        } = this;
        if (!Be || !fe) return;
        const Ee = ee + Be[0] * Pe - .5,
          Ne = Me + Be[1] * Pe - .5,
          Qe = Math.min(1, .4 / Math.max(Math.abs(Ee), Math.abs(Ne)));
        fe.style.transform = `translate(${100*(.5+Ee*Qe)}%, ${100*(.5+Ne*Qe)}%)`
      }
    }
    const Vf = "greenvilleNavAddress",
      yf = "greenvilleNavPlots",
      Lf = "greenvilleNavMarkers",
      Cf = {
        kind: "outside"
      };
    class Wf {
      constructor(ee, Me, Pe, Be) {
        this.map = ee, this.publishAddress = Me, this.publishPlots = Pe, this.publishMarkers = Be, this.address = Cf, this.addressKey = Zf(Cf), this.block = {
          x: NaN,
          y: NaN,
          z: NaN
        }, this.inSewers = !1, this.plots = void 0, this.markers = [], this.terrain = null, this.minimap = void 0, this.homeGate = null, this.fullMap = void 0, this.fullMapOpen = !1, this.fullMapZoom = nf.h, this.zoom = 0, this.lastFrameMs = NaN, this.reducedMotion = null, this.logLocalScale = void 0, this.placeTerrain = () => {
          this.terrain.mount(this.fullMapOpen && this.fullMap.terrainHost ? this.fullMap.terrainHost : this.minimap.terrainHost)
        }, this.minimap = new Gf(this.placeTerrain), this.fullMap = new Gf(this.placeTerrain);
        const {
          origin: fe,
          size: Ee
        } = ee.area;
        this.logLocalScale = Math.log(Ee / 80), this.plots = {
          plots: (ee.city ? IB() : []).map(((ee, Me) => {
            let {
              chunk: Pe,
              facing: Be
            } = ee;
            return {
              plotId: Me + 1,
              chunkX: Pe[0] - fe / KB.e.UK,
              chunkZ: Pe[2] - fe / KB.e.UK,
              facing: Be,
              state: "vacant",
              mine: !1
            }
          })),
          animate: !1
        }
      }
      start(ee) {
        this.terrain = new Jf(ee, this.map, this.plots.plots)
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
          origin: Me,
          size: Pe
        } = this.map.area;
        this.minimap.setGoal(ee && [(Me + Pe - ee.x) / Pe, (ee.z - Me) / Pe])
      }
      ZK(ee) {
        const Me = [...this.plots.plots];
        for (const [Ee, Ne, Qe] of "plotsAll" === ee[0] ? ee[1] : [ee[1]]) {
          const ee = Me[Ee - 1];
          var Pe;
          if (ee.state === Ne && ee.mine === Qe || (Me[Ee - 1] = {
              ...ee,
              state: Ne,
              mine: Qe
            }), ee.state !== Ne) null === (Pe = this.terrain) || void 0 === Pe || Pe.forget(ee.chunkX, ee.chunkZ)
        }
        this.plots = {
          plots: Me,
          animate: "plotsOne" === ee[0]
        };
        const Be = Me.find((ee => ee.mine)),
          fe = this.map.area.origin / KB.e.UK;
        this.homeGate = Be ? function(ee, Me, Pe) {
          const Be = ee[0] * iB,
            fe = ee[2] * iB,
            Ee = iB / 2 + .5;
          return "north" === Me ? [Be + Ee, fe - Pe] : [Be + iB - Ee, fe + iB + Pe]
        }([Be.chunkX + fe, 0, Be.chunkZ + fe], Be.facing, 1) : null, this.publishPlots(this.plots)
      }
      receiveMarkers(ee) {
        this.markers = ee.map((ee => {
          const [Me, Pe] = [this.toMapUnits(ee[2]), this.toMapUnits(ee[3])];
          return "mapPlace" === ee[0] ? {
            kind: "place",
            place: ee[1],
            x: Me,
            z: Pe
          } : {
            kind: "npc",
            face: null === ee[1] ? "npc" : `npc_${ee[1]}`,
            x: Me,
            z: Pe
          }
        })), this.publishMarkers(this.markers)
      }
      setFullMapOpen(ee) {
        ee !== this.fullMapOpen && (this.fullMapOpen = ee, this.fullMapZoom = nf.h, this.placeTerrain())
      }
      setFullMapZoom(ee) {
        this.fullMapZoom = ee
      }
      frame(ee, Me, Pe) {
        if (!Me) return;
        const Be = Math.floor(Me[0]),
          fe = Math.floor(Me[1]),
          Ee = Math.floor(Me[2]),
          {
            origin: Ne,
            size: Qe
          } = this.map.area;
        if (Be !== this.block.x || fe !== this.block.y || Ee !== this.block.z) {
          Be === this.block.x && Ee === this.block.z || (this.terrain.focusOn(Be, Ee), this.address = uf(Be, Ee, ee.cameraHeading, this.address)), this.block = {
            x: Be,
            y: fe,
            z: Ee
          };
          const Me = this.map.city && (Fe = this.address, ge = fe, Ue = this.inSewers, !(ge >= (Ue ? -1 : -3)) && ("street" === Fe.kind || "junction" === Fe.kind || "tile" === Fe.kind && !If.has(Fe.district))),
            Pe = Zf(this.address);
          Pe === this.addressKey && Me === this.inSewers || (this.addressKey = Pe, this.inSewers = Me, this.publishAddress(this.address))
        }
        var Fe, ge, Ue;
        const Ke = performance.now(),
          ke = function(ee, Me, Pe, Be) {
            return !ee || Be || "tile" === Me.kind && "quarry" === Me.district ? 1 : Pe || "plot" !== Me.kind && "tile" !== Me.kind ? 0 : 1
          }(this.map.city, this.address, Pe, this.inSewers);
        if (this.zoom !== ke) {
          this.reducedMotion ??= window.matchMedia("(prefers-reduced-motion: reduce)");
          const ee = this.reducedMotion.matches ? 1 : 1 - Math.exp(-(Ke - this.lastFrameMs) / 150);
          this.zoom += (ke - this.zoom) * (Number.isNaN(ee) ? 1 : ee), Math.abs(ke - this.zoom) < .002 && (this.zoom = ke)
        }
        this.lastFrameMs = Ke;
        const ie = (Ne + Qe - Me[0]) / Qe,
          de = (Me[2] - Ne) / Qe,
          me = ee.cameraHeading;
        if (this.fullMapOpen) {
          const {
            zoom: ee,
            x: Me,
            y: Pe
          } = this.fullMapZoom;
          this.fullMap.write(ie, de, me, Me, Pe, ee, 0)
        } else if (this.isMapShown()) {
          const ee = Math.exp(this.zoom * this.logLocalScale),
            Me = ie + (.5 - ie) * this.zoom - ie * ee,
            Pe = de + (.5 - de) * this.zoom - de * ee;
          this.minimap.write(ie, de, me, Me, Pe, ee, this.zoom)
        }
      }
      toMapUnits(ee) {
        return (ee - this.map.area.origin) / KB.e.UK
      }
    }
    const Yf = RB / KB.e.UK,
      Tf = `matrix(-1 0 0 1 ${Yf} 0)`,
      xf = .08,
      Hf = [{
        transform: "scaleY(0)"
      }, {
        transform: "scaleY(1)"
      }],
      qf = [{
        opacity: 1
      }, {
        opacity: 0
      }],
      zf = {
        quarry: DB.mining,
        industry: DB.demolition,
        market: DB.market,
        lumberMill: DB.woodcutting,
        farm: DB.farming,
        dealership: "Light Blue Car"
      },
      pf = {
        drillBay: DB.mining,
        vanBay: "Yellow Kart",
        carPickup: "Light Blue Car",
        demolitionPit: DB.demolition,
        farmField: DB.farming,
        woods: DB.woodcutting
      },
      jf = ZB.flatMap(((ee, Me) => ee.map(((ee, Pe) => ({
        tile: ee,
        x: 1 + 3 * Pe,
        z: 1 + 3 * Me
      }))))),
      sf = jf.flatMap((ee => {
        let {
          tile: Me,
          x: Pe,
          z: Be
        } = ee;
        return "residential" === Me.kind ? [] : [{
          tile: Me,
          x: Pe,
          z: Be
        }]
      })),
      hf = jf.flatMap((ee => {
        let {
          tile: Me,
          x: Pe,
          z: Be
        } = ee;
        return "residential" === Me.kind ? [{
          name: Me.name,
          x: Pe,
          z: Be
        }] : []
      })),
      tf = [...kf.eastWest, ...kf.northSouth],
      eE = {
        "--greenville-sewers-fog": 32 / (2 * RB) * 100 + "%"
      },
      ME = {
        "--greenville-map-tile": 2 / Yf * 100 + "cqw"
      };

    function PE(ee, Me) {
      return {
        left: (Yf - ee) / Yf * 100 + "%",
        top: Me / Yf * 100 + "%"
      }
    }

    function BE(ee) {
      let {
        axis: Me,
        line: Pe
      } = ee;
      const Be = .3,
        fe = 3 * Pe + Be,
        Ee = Yf - .6;
      return "eastWest" === Me ? {
        x: Be,
        y: fe,
        width: Ee,
        height: .4
      } : {
        x: fe,
        y: Be,
        width: .4,
        height: Ee
      }
    }

    function fE(ee) {
      let {
        controller: Me,
        full: Pe = !1
      } = ee;
      const Be = Pe ? Me.fullMap : Me.minimap;
      (0, De.i)(yf, null), (0, De.i)(Vf, null);
      const fe = Me.isInSewers(),
        {
          plots: Ee,
          animate: Ne
        } = Me.getPlots(),
        {
          city: Qe
        } = Me.map;
      return (0, ve.jsxs)("div", {
        className: Ze()("GreenvilleNavMap", {
          Full: Pe,
          Sewers: fe
        }),
        style: Pe ? ME : void 0,
        children: [(0, ve.jsx)("div", {
          className: "GreenvilleNavMapWorld",
          ref: Be.mountWorld,
          children: (0, ve.jsxs)("div", {
            className: "GreenvilleNavMapPlane",
            children: [Qe && (0, ve.jsx)("svg", {
              className: "GreenvilleNavMapPlan",
              viewBox: `0 0 ${Yf} ${Yf}`,
              preserveAspectRatio: "none",
              shapeRendering: "crispEdges",
              children: (0, ve.jsxs)("g", {
                transform: Tf,
                children: [(0, ve.jsx)("rect", {
                  className: "GreenvilleNavGround",
                  width: Yf,
                  height: Yf
                }), tf.map((ee => (0, ve.jsx)("rect", {
                  className: "GreenvilleNavRoad",
                  ...BE(ee)
                }, ee.name))), sf.map((ee => {
                  let {
                    tile: Me,
                    x: Pe,
                    z: Be
                  } = ee;
                  return (0, ve.jsx)("rect", {
                    className: "GreenvilleNavDistrict",
                    "data-district": Me.district,
                    x: Pe,
                    y: Be,
                    width: 2,
                    height: 2
                  }, Me.district)
                })), Ee.map((ee => (0, ve.jsx)(QE, {
                  plot: ee,
                  animate: Ne
                }, ee.plotId)))]
              })
            }), (0, ve.jsx)("div", {
              className: "GreenvilleNavMapTerrainHost",
              ref: Be.mountTerrain
            }), Qe && (0, ve.jsxs)(ve.Fragment, {
              children: [(0, ve.jsx)("svg", {
                className: "GreenvilleNavMapLots",
                viewBox: `0 0 ${Yf} ${Yf}`,
                preserveAspectRatio: "none",
                children: (0, ve.jsx)("g", {
                  transform: Tf,
                  children: Ee.map((ee => (0, ve.jsx)("rect", {
                    className: Ze()("GreenvilleNavLot", {
                      Vacant: "vacant" === ee.state,
                      Loading: "loading" === ee.state,
                      Mine: ee.mine
                    }),
                    x: ee.chunkX + xf,
                    y: ee.chunkZ + xf,
                    width: .84,
                    height: .84
                  }, ee.plotId)))
                })
              }), fe && (0, ve.jsx)("img", {
                className: "GreenvilleNavSewers",
                src: bf,
                alt: "",
                draggable: !1
              }), sf.map((ee => {
                let {
                  tile: Me,
                  x: Pe,
                  z: Be
                } = ee;
                const fe = zf[Me.district];
                return fe && (0, ve.jsx)("span", {
                  className: "GreenvilleNavPin GreenvilleNavLandmark",
                  style: PE(Pe + 1, Be + 1),
                  children: (0, ve.jsx)(re.d, {
                    itemName: fe,
                    amount: 0
                  })
                }, Me.district)
              })), Pe && (0, ve.jsx)(EE, {}), (0, ve.jsx)(NE, {
                controller: Me
              })]
            }), (0, ve.jsxs)("div", {
              className: "GreenvilleNavArrowTrack",
              ref: Be.mountArrow,
              children: [fe && (0, ve.jsx)("div", {
                className: "GreenvilleNavSewersFog",
                style: eE
              }), (0, ve.jsx)("div", {
                className: "GreenvilleNavArrow",
                children: (0, ve.jsx)("svg", {
                  viewBox: "-1 -1 2 2",
                  children: (0, ve.jsx)("polygon", {
                    points: "0,-0.8 0.62,0.62 0,0.28 -0.62,0.62"
                  })
                })
              })]
            }), Ee.map((ee => ee.mine && (0, ve.jsx)("span", {
              className: "GreenvilleNavPin GreenvilleNavHome",
              style: PE(ee.chunkX + .5, ee.chunkZ + ("north" === ee.facing ? 0 : 1)),
              children: (0, ve.jsx)(RM.c, {
                name: "house"
              })
            }, ee.plotId)))]
          })
        }), !Pe && (0, ve.jsx)("div", {
          className: "GreenvilleNavGoalTrack",
          ref: Me.minimap.mountGoal,
          children: (0, ve.jsx)("span", {
            className: "GreenvilleNavPin GreenvilleNavGoal",
            children: (0, ve.jsx)(RM.c, {
              name: "flag"
            })
          })
        })]
      })
    }

    function EE() {
      return (0, ve.jsxs)(ve.Fragment, {
        children: [sf.map((ee => {
          let {
            tile: Me,
            x: Pe,
            z: Be
          } = ee;
          return (0, ve.jsx)("span", {
            className: Ze()("GreenvilleNavPlaceName SmallTextBold", {
              UnderLandmark: Me.district in zf
            }),
            style: PE(Pe + 1, Be + 1),
            children: SB[Me.district]
          }, Me.district)
        })), hf.map((ee => {
          let {
            name: Me,
            x: Pe,
            z: Be
          } = ee;
          return (0, ve.jsx)("span", {
            className: "GreenvilleNavPlaceName Neighbourhood SmallTextLight",
            style: PE(Pe + 1, Be + 1),
            children: Me
          }, Me)
        }))]
      })
    }

    function NE(ee) {
      let {
        controller: Me
      } = ee;
      return (0, De.i)(Lf, null), (0, ve.jsx)(ve.Fragment, {
        children: Me.getMarkers().map(((ee, Me) => (0, ve.jsxs)("span", {
          className: "GreenvilleNavPin GreenvilleNavMarker",
          style: PE(ee.x, ee.z),
          children: ["npc" === ee.kind && (0, ve.jsx)(vf.e, {
            icon: ee.face
          }), "place" === ee.kind && (0, ve.jsx)(re.d, {
            itemName: pf[ee.place],
            amount: 0
          })]
        }, Me)))
      })
    }
    const QE = (0, Fe.memo)((function(ee) {
      let {
        plot: Me,
        animate: Pe
      } = ee;
      const Be = (0, Fe.useRef)(null),
        fe = (0, Fe.useRef)(Me.state),
        Ee = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        var ee;
        const Ne = fe.current;
        fe.current = Me.state, Ne !== Me.state && (null === (ee = Ee.current) || void 0 === ee || ee.cancel(), Pe && !(0, me.d)() && ("built" === Me.state ? Ee.current = Be.current.animate(Hf, {
          duration: 300,
          easing: "ease-out"
        }) : "vacant" === Me.state && (Ee.current = Be.current.animate(qf, {
          duration: 400,
          easing: "ease-in"
        }))))
      }), [Me.state]), (0, Fe.useEffect)((() => () => {
        var ee;
        null === (ee = Ee.current) || void 0 === ee || ee.cancel()
      }), []), (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)("rect", {
          className: "GreenvilleNavPlotGrass",
          x: Me.chunkX + xf,
          y: Me.chunkZ + xf,
          width: .84,
          height: .84
        }), (0, ve.jsx)("rect", {
          ref: Be,
          className: Ze()("GreenvilleNavPlotRoof", {
            Loading: "loading" === Me.state,
            Built: "built" === Me.state,
            Mine: Me.mine
          }),
          x: Me.chunkX + xf,
          y: Me.chunkZ + xf,
          width: .84,
          height: .84
        })]
      })
    }));

    function FE(ee) {
      let {
        controller: Me,
        nav: Pe
      } = ee;
      const Be = (0, De.i)(Ef, Me.getView()),
        {
          t: fe
        } = (0, Xe.A)(),
        Ee = (0, Fe.useRef)(null);
      return (0, ve.jsx)(vM, {
        open: Be.open,
        onDismiss: Me.dismiss,
        title: fe("greenvilleGame:map"),
        className: "GreenvilleMapBoard",
        children: (0, ve.jsxs)("div", {
          ref: Ee,
          className: "GreenvilleMapFrame",
          children: [(0, ve.jsx)(fE, {
            controller: Pe,
            full: !0
          }), (0, ve.jsx)(gE, {
            frame: Ee,
            nav: Pe
          })]
        })
      })
    }

    function gE(ee) {
      let {
        frame: Me,
        nav: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)(), fe = (0, gf.c)(Me, !0, "", 1);
      return (0, Fe.useEffect)((() => {
        Pe.setFullMapZoom(fe.view)
      }), [Pe, fe.view]), (0, ve.jsx)(Ff.c, {
        zoom: fe,
        zoomInLabel: Be("greenvilleGame:mapZoomIn"),
        zoomOutLabel: Be("greenvilleGame:mapZoomOut")
      })
    }
    var UE = Pe(1727);

    function KE(ee) {
      let {
        controller: Me,
        onOpen: Pe
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => Me.isMapShown()));
      (0, De.h)(Vf, (() => {
        fe(Me.isMapShown())
      }));
      const Ee = (0, Ie.e)(),
        {
          isTouchScreen: Ne
        } = (0, we.o)(["isTouchScreen"]),
        {
          t: Qe
        } = (0, Xe.A)(),
        [ge, Ue] = (0, Fe.useState)(null);
      return function(ee) {
        (0, Fe.useLayoutEffect)((() => {
          if (!ee) return;
          const Me = ee.closest(".GreenvilleHudColumnStack"),
            Pe = new ResizeObserver((() => {
              ee.offsetWidth > 0 && Me.style.setProperty("--greenville-map-width", `${ee.offsetWidth}px`)
            }));
          return Pe.observe(ee), () => {
            Pe.disconnect()
          }
        }), [ee])
      }(ge), (0, ve.jsx)("div", {
        className: Ze()("GreenvilleNavRoom", {
          Hidden: Ee || !Be
        }),
        children: (0, ve.jsxs)("button", {
          ref: Ue,
          type: "button",
          className: "GreenvilleNav",
          "aria-label": Qe("greenvilleGame:map"),
          ...(0, UE.d)(Pe, "pointerup"),
          onMouseDown: ee => {
            ee.preventDefault()
          },
          children: [(0, ve.jsx)(fE, {
            controller: Me
          }), (0, ve.jsxs)("span", {
            className: "GreenvilleNavOpenHint",
            children: [Ne && (0, ve.jsx)(RM.c, {
              name: "expand",
              className: "GreenvilleNavExpandIcon"
            }), !Ne && (0, ve.jsx)(Je.e, {
              noaAction: "OpenTasksAndLeaderboard",
              padHidesKey: !0
            })]
          })]
        })
      })
    }
    const kE = Pe.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
      iE = Pe.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
      dE = {
        area: rf,
        imageUrl: kE,
        city: !0
      },
      mE = {
        area: Df,
        imageUrl: iE,
        city: !1
      };

    function OE(ee) {
      return ee >= 75 ? "face-smile" : ee >= 50 ? "face-diagonal-mouth" : ee >= 25 ? "face-worried" : "face-dizzy"
    }

    function RE(ee) {
      const Me = Math.round(ee);
      return `${Me>0?"+":""}${Me}%`
    }

    function uE(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(NB, null);
      const Pe = Me.getMood();
      return Pe ? (0, ve.jsx)(Se.i, {
        placement: "statBars",
        children: (0, ve.jsx)(ZE, {
          mood: Pe
        })
      }) : null
    }

    function ZE(ee) {
      let {
        mood: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)(), Be = function(ee) {
        const [, Me] = (0, Fe.useState)(0);
        return (0, Fe.useEffect)((() => {
          const Pe = ee - performance.now();
          if (Pe <= 0) return;
          const Be = window.setTimeout((() => {
            Me((ee => ee + 1))
          }), Pe);
          return () => {
            window.clearTimeout(Be)
          }
        }), [ee]), ee > performance.now()
      }(Me.restedEndsAt), {
        energy: fe,
        breakEvenEnergy: Ee,
        luckPercent: Ne
      } = Me, Qe = null !== Ne && void 0 !== Ne ? Ne : Me.earningsPercent;
      return (0, ve.jsxs)("div", {
        className: Ze()("GreenvilleMoodChip", {
          Exhausted: fe < 25,
          Rested: Be,
          Tired: !Be && fe < Ee && fe >= 25,
          Drained: !Be && fe < 25
        }),
        role: "img",
        "aria-label": Pe("greenvilleGame:moodEnergyLabel", {
          energy: Math.round(fe)
        }),
        children: [(0, ve.jsx)(RM.c, {
          name: OE(fe),
          className: "GreenvilleMoodChipFace"
        }), Be && (0, ve.jsx)("span", {
          className: "GreenvilleMoodChipZz",
          children: Pe("greenvilleGame:moodRestedGlyph")
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleMoodChipMeter",
          style: {
            "--greenville-break-even": `${Ee}%`
          },
          children: [(0, ve.jsx)("div", {
            className: "GreenvilleMoodChipBar",
            children: (0, ve.jsx)("div", {
              className: "GreenvilleMoodChipFill",
              style: {
                transform: `scaleX(${Math.min(100,Math.max(0,fe))/100})`
              }
            })
          }), (0, ve.jsx)("div", {
            className: "GreenvilleMoodChipTick"
          })]
        }), null === Ne && (0, ve.jsx)("span", {
          className: "GreenvilleMoodChipCoin",
          "aria-hidden": "true",
          children: (0, ve.jsx)(re.d, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), (0, ve.jsxs)("span", {
          className: Ze()("GreenvilleMoodChipEarnings", {
            Positive: Math.round(Qe) > 0,
            Negative: Math.round(Qe) < 0
          }),
          children: [null !== Ne && (0, ve.jsx)("span", {
            className: "GreenvilleMoodChipLuck",
            children: Pe("greenvilleGame:luck")
          }), RE(Qe)]
        }), Me.adBoosted && (0, ve.jsx)("span", {
          className: "GreenvilleMoodChipBoost",
          children: (0, ve.jsx)(RM.c, {
            name: "bolt"
          })
        })]
      })
    }

    function SE(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(EB, null);
      const Pe = Me.getPlace();
      return "hudHome" !== (null === Pe || void 0 === Pe ? void 0 : Pe.kind) || null === Pe.runStartedAt ? null : (0, ve.jsx)(rE, {
        startedAt: Pe.runStartedAt
      })
    }

    function rE(ee) {
      let {
        startedAt: Me
      } = ee;
      const Pe = Math.max(0, Math.floor(-(0, xB.e)(Me)));
      return (0, ve.jsx)("div", {
        className: "GreenvilleMarketCountdown",
        role: "timer",
        children: (0, ve.jsxs)("div", {
          className: "GreenvilleMarketCountdownTime FullyFancyText",
          children: [Math.floor(Pe / 60), ":", String(Pe % 60).padStart(2, "0")]
        })
      })
    }
    const IE = "greenvilleSmugglerView",
      DE = {
        open: !1,
        deals: [],
        soldOutSlots: [],
        selected: 0,
        rotatesAtMs: 0,
        statusKey: null,
        boughtSlot: null
      };
    class bE extends iM {
      constructor(ee, Me, Pe, Be, fe) {
        super(DE, ee, Me), this.onBought = fe, this.purchases = void 0, this.day = 0, this.select = ee => {
          this.set({
            ...this.getView(),
            selected: ee
          })
        }, this.buy = ee => {
          const Me = this.getView();
          Me.open && this.purchases.iK() && !Me.soldOutSlots.includes(ee) && this.purchases.push([this.day, ee])
        }, this.purchases = new KM(Be, (ee => {
          let [Me, Be] = ee;
          Pe(Me, Be)
        }), (() => {}))
      }
      ZK(ee) {
        if ("close" === ee[0]) return void this.close();
        const [, Me, Pe, Be, fe, Ee] = ee;
        null !== Ee && this.purchases.takeAnswer();
        const Ne = this.getView();
        if (null !== Ee && !Ne.open) return;
        this.day = Me;
        const [Qe, Fe] = null !== Ee && void 0 !== Ee ? Ee : [null, null], ge = Pe.findIndex(((ee, Me) => !fe.includes(Me))), Ue = {
          open: !0,
          deals: Pe,
          soldOutSlots: fe,
          selected: Ne.open ? Ne.selected : Math.max(0, ge),
          rotatesAtMs: Date.now() + Be,
          statusKey: null === Qe ? Fe : "greenvilleGame:smugglerBought",
          boughtSlot: Qe
        };
        null === Ee ? this.show(Ue) : this.set(Ue), null !== Qe && this.onBought()
      }
      dropPresses() {
        this.purchases.clear()
      }
    }
    var vE = Pe(41251);
    const nE = {
      rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
      rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
      rotatesHours: "greenvilleGame:smugglerRotatesHours"
    };

    function AE(ee) {
      let {
        deal: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)(), [Be, fe] = Me;
      return (0, ve.jsxs)(ve.Fragment, {
        children: [(0, ve.jsx)(DM, {
          item: Be
        }), fe > 1 && ` ${Pe("greenvilleGame:smugglerAmount",{amount:fe})}`]
      })
    }

    function aE(ee, Me) {
      return ee.boughtSlot === Me ? "bought" : ee.soldOutSlots.includes(Me) ? "soldOut" : "forSale"
    }

    function oE(ee) {
      let {
        state: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return (0, ve.jsxs)(ve.Fragment, {
        children: ["bought" === Me && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge",
          children: Pe("greenvilleGame:smugglerJustBought")
        }), "soldOut" === Me && (0, ve.jsx)("span", {
          className: "GreenvilleBoardBadge Muted",
          children: Pe("greenvilleGame:smugglerSoldOut")
        })]
      })
    }
    const wE = {
      forSale: "greenvilleGame:smugglerBuy",
      bought: "greenvilleGame:smugglerJustBought",
      soldOut: "greenvilleGame:smugglerSoldOut"
    };

    function JE(ee) {
      let {
        view: Me,
        gold: Pe,
        controller: Be
      } = ee;
      const {
        t: fe
      } = (0, Xe.A)(), Ee = Me.selected, Ne = Me.deals[Ee], [Qe, , Fe] = Ne, ge = aE(Me, Ee), Ue = Fe > Pe;
      return (0, ve.jsxs)(oM, {
        icon: (0, ve.jsx)(bM, {
          item: Qe
        }),
        name: (0, ve.jsx)(AE, {
          deal: Ne
        }),
        badges: (0, ve.jsx)(oE, {
          state: ge
        }),
        children: [(0, ve.jsx)("dl", {
          className: "GreenvilleBoardFacts",
          children: (0, ve.jsxs)("div", {
            children: [(0, ve.jsx)("dt", {
              children: fe("greenvilleGame:smugglerPrice")
            }), (0, ve.jsx)("dd", {
              children: (0, ve.jsx)(hM, {
                amount: Fe,
                Gg: "forSale" === ge ? Pe : void 0
              })
            })]
          })
        }), (0, ve.jsxs)("div", {
          className: "GreenvilleBoardActions",
          children: ["forSale" === ge && Ue && (0, ve.jsx)("span", {
            className: "GreenvilleBoardHint",
            children: fe("greenvilleGame:smugglerRefusedMissingGold")
          }), (0, ve.jsx)(uM.o, {
            disabled: "forSale" !== ge || Ue,
            onClick: () => {
              Be.buy(Ee)
            },
            children: fe(wE[ge])
          })]
        })]
      })
    }

    function XE(ee) {
      var Me;
      let {
        controller: Pe
      } = ee;
      const Be = (0, De.i)(IE, Pe.getView()),
        fe = fM(),
        {
          t: Ee
        } = (0, Xe.A)(),
        Ne = (0, vE.b)(nE, Be.rotatesAtMs, Be.open);
      return 0 === Be.deals.length ? null : (0, ve.jsxs)(vM, {
        open: Be.open,
        onDismiss: Pe.dismiss,
        title: Ee("greenvilleGame:smugglerTitle"),
        className: "GreenvilleSmugglerBoard",
        headerExtra: (0, ve.jsx)(eP, {
          children: (0, ve.jsx)("span", {
            className: "GreenvilleBoardLevel",
            children: Ne
          })
        }),
        status: {
          speaker: Ee("greenvilleGame:smugglerName"),
          line: Ee(null !== (Me = Be.statusKey) && void 0 !== Me ? Me : "greenvilleGame:smugglerIntro")
        },
        children: [(0, ve.jsx)(AM, {
          roomy: !0,
          children: Be.deals.map(((ee, Me) => {
            const [Ee, , Ne] = ee, Qe = aE(Be, Me);
            return (0, ve.jsxs)(aM, {
              icon: (0, ve.jsx)(bM, {
                item: Ee
              }),
              name: (0, ve.jsx)(AE, {
                deal: ee
              }),
              selected: Me === Be.selected,
              locked: "soldOut" === Qe,
              className: Ze()("GreenvilleSmugglerPocket", {
                Bought: "bought" === Qe
              }),
              onSelect: () => {
                Pe.select(Me)
              },
              children: [(0, ve.jsx)(oE, {
                state: Qe
              }), (0, ve.jsx)(hM, {
                amount: Ne,
                Gg: "forSale" === Qe ? fe : void 0,
                inTile: !0
              })]
            }, Me)
          }))
        }), (0, ve.jsx)(JE, {
          view: Be,
          gold: fe,
          controller: Pe
        })]
      })
    }
    const lE = [{
        transform: "translateY(100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }],
      GE = [{
        transform: "translateY(-100%)",
        opacity: 0
      }, {
        transform: "translateY(0)",
        opacity: 1
      }];

    function VE(ee) {
      return ee ? `${ee.number}|${ee.street.name}` : ""
    }

    function yE(ee) {
      let {
        address: Me,
        large: Pe,
        rootRef: Be
      } = ee;
      const fe = function(ee) {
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
        }(Me),
        Ee = Pe && "plot" === Me.kind ? Me.neighbourhood : null,
        Ne = (0, Fe.useRef)(null),
        Qe = (0, Fe.useRef)(null),
        ge = (0, Fe.useRef)(fe),
        Ue = (0, Fe.useRef)({
          large: Pe,
          top: 0,
          height: 0
        }),
        Ke = (0, Fe.useRef)([]),
        ke = (0, Fe.useRef)(null);
      (0, Fe.useLayoutEffect)((() => {
        const ee = ge.current;
        if (ge.current = fe, (0, me.d)()) return;
        const Me = [];
        if (VE(ee[0]) !== VE(fe[0]) && Me.push(Ne.current.animate(lE, {
            duration: 180,
            easing: "ease-out"
          })), fe[1] && !ee[1] && Me.push(Qe.current.animate(GE, {
            duration: 220,
            easing: "ease-out"
          })), Me.length > 0) {
          for (const ee of Ke.current) ee.cancel();
          Ke.current = Me
        }
      }), [VE(fe[0]), VE(fe[1])]), (0, Fe.useLayoutEffect)((() => {
        var ee;
        const Me = Be.current,
          fe = Ue.current;
        Ue.current = {
          large: Pe,
          top: Me.offsetTop,
          height: Me.offsetHeight
        }, fe.large === Pe || 0 === fe.height || 0 === Me.offsetHeight || (0, me.d)() || (null === (ee = ke.current) || void 0 === ee || ee.cancel(), ke.current = Me.animate([{
          transform: `translateY(${fe.top-Me.offsetTop}px) scale(${fe.height/Me.offsetHeight})`
        }, {
          transform: "none"
        }], {
          duration: 260,
          easing: "ease-out"
        }))
      }), [Pe, Ee, VE(fe[0]), VE(fe[1])]), (0, Fe.useEffect)((() => {
        const ee = Be.current,
          Me = new ResizeObserver((() => {
            Ue.current = {
              ...Ue.current,
              top: ee.offsetTop,
              height: ee.offsetHeight
            }
          }));
        return Me.observe(ee.parentElement), () => {
          var ee;
          Me.disconnect();
          for (const Me of Ke.current) Me.cancel();
          null === (ee = ke.current) || void 0 === ee || ee.cancel()
        }
      }), [Be]);
      const [ie, de] = fe;
      return (0, ve.jsxs)("div", {
        ref: Be,
        className: Ze()("GreenvilleNavSign", {
          Large: Pe
        }),
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleNavBlade",
          children: [null !== Ee && (0, ve.jsx)("span", {
            className: "GreenvilleNavHeader",
            children: Ee
          }), (0, ve.jsx)(LE, {
            blade: ie,
            textRef: Ne
          })]
        }), de && (0, ve.jsx)("div", {
          ref: Qe,
          className: "GreenvilleNavBlade",
          children: (0, ve.jsx)(LE, {
            blade: de
          })
        })]
      })
    }

    function LE(ee) {
      let {
        blade: Me,
        textRef: Pe
      } = ee;
      return (0, ve.jsxs)("span", {
        ref: Pe,
        className: "GreenvilleNavBladeText",
        children: [null !== Me.number && (0, ve.jsx)("span", {
          className: "GreenvilleNavNumber",
          children: Me.number
        }), (0, ve.jsxs)("span", {
          className: "GreenvilleNavStreet",
          children: [Me.street.shortName, " ", (0, ve.jsx)("span", {
            className: "GreenvilleNavSuffix",
            children: Me.street.suffix
          })]
        })]
      })
    }
    const CE = "4rem",
      WE = `translateY(${CE}) scale(1.4)`,
      YE = [{
        transform: WE,
        opacity: 0
      }, {
        transform: WE,
        opacity: 1,
        offset: .12
      }, {
        transform: WE,
        opacity: 1,
        offset: .7,
        easing: "ease-in-out"
      }, {
        transform: "none",
        opacity: 1
      }],
      TE = [{
        opacity: 0
      }, {
        opacity: 1
      }];

    function xE(ee) {
      var Me;
      let {
        controller: Pe,
        nav: Be
      } = ee;
      (0, De.i)(EB, null), (0, De.i)(Vf, null);
      const {
        t: fe
      } = (0, Xe.A)(), Ee = (0, Ie.e)(), Ne = (0, Fe.useRef)(null), Qe = (0, Fe.useRef)(null), ge = (0, Fe.useRef)(null), Ue = (0, Fe.useRef)(null), Ke = (0, Fe.useRef)(null), ke = (0, Fe.useRef)(null), ie = (0, sM.h)("hiddenPlayerNames"), de = Pe.getPlace(), Oe = Be.getAddress(), Re = Be.isInSewers(), ue = de && function(ee, Me, Pe, Be, fe) {
        if (Be) return {
          key: "sewers",
          name: ee("greenvilleGame:placeSewers"),
          eyebrow: null
        };
        switch (Me.kind) {
          case "hudTown":
            return "city" !== Me.place ? {
              key: Me.place,
              name: ee(`greenvilleGame:${Me.place}`),
              eyebrow: null
            } : "tile" === Pe.kind ? {
              key: `place|${SB[Pe.district]}`,
              name: SB[Pe.district],
              eyebrow: null
            } : "outside" === Pe.kind ? {
              key: "city|outside",
              name: ee("greenvilleGame:placeGreenville"),
              eyebrow: null
            } : null;
          case "hudJob": {
            const Pe = vB(ee, Me.place);
            return {
              key: `place|${Pe}`,
              name: Pe,
              eyebrow: null
            }
          }
          case "hudHome": {
            const Pe = Me.isOwner ? ee("greenvilleGame:placeYourHouse") : ee("greenvilleGame:homePlayersHouse", {
                player: (0, UB.g)(Me.ownerName, fe)
              }),
              Be = `home|${Me.ownerName}|${Me.houseName}`;
            return null === Me.houseName ? {
              key: Be,
              name: Pe,
              eyebrow: null
            } : {
              key: Be,
              name: Me.houseName,
              eyebrow: Pe
            }
          }
          case "hudSpleef":
            return {
              key: "spleef", name: ee("greenvilleGame:placeSpleef"), eyebrow: null
            }
        }
      }(fe, de, Oe, Re, ie), Ze = ue ? ue.key : null;
      if ((0, Fe.useLayoutEffect)((() => {
          var ee, Me, Pe, Be;
          if (null === Ze) return null === (Pe = Ue.current) || void 0 === Pe || Pe.cancel(), void(null === (Be = Ke.current) || void 0 === Be || Be.cancel());
          if (Ne.current === Ze) return;
          if (Ne.current = Ze, Ee) return;
          const fe = (0, me.d)();
          null === (ee = Ue.current) || void 0 === ee || ee.cancel(), Ue.current = Qe.current.animate(fe ? TE : YE, {
            duration: fe ? 400 : 2200
          }), null === (Me = Ke.current) || void 0 === Me || Me.cancel(), !fe && ge.current && (Ke.current = ge.current.animate(function(ee) {
            const Me = `0 calc(${CE} + ${(1.4-1)*ee}px)`;
            return [{
              translate: "0 0",
              easing: "ease-out"
            }, {
              translate: Me,
              offset: .12
            }, {
              translate: Me,
              offset: .7,
              easing: "ease-in-out"
            }, {
              translate: "0 0"
            }]
          }(Qe.current.offsetHeight), {
            duration: 2200
          }))
        }), [Ze]), (0, Fe.useEffect)((() => () => {
          var ee, Me;
          null === (ee = Ue.current) || void 0 === ee || ee.cancel(), null === (Me = Ke.current) || void 0 === Me || Me.cancel()
        }), []), !de) return null;
      let Se = "outside" === Oe.kind || Re ? null : Oe;
      return !ue || "plot" !== Oe.kind && "tile" !== Oe.kind ? ue && Se && (null === (Me = ke.current) || void 0 === Me ? void 0 : Me.key) === ue.key && (Se = ke.current.address) : ke.current = {
        key: ue.key,
        address: Oe
      }, (0, ve.jsxs)("div", {
        className: "GreenvilleTopBar",
        children: [ue && (0, ve.jsx)(HE, {
          title: ue,
          tagRef: Qe,
          job: Re || "hudJob" !== de.kind ? null : de,
          home: Re || "hudHome" !== de.kind ? null : de,
          sewers: Re
        }), Se && (0, ve.jsx)(yE, {
          address: Se,
          large: !ue,
          rootRef: ge
        })]
      })
    }

    function HE(ee) {
      let {
        title: Me,
        tagRef: Pe,
        job: Be,
        home: fe,
        sewers: Ee
      } = ee;
      return (0, ve.jsxs)("div", {
        ref: Pe,
        className: Ze()("GreenvillePlaceTag", {
          Sewers: Ee
        }),
        role: "status",
        children: [null !== Me.eyebrow && (0, ve.jsx)("span", {
          className: "GreenvillePlaceTagEyebrow",
          children: Me.eyebrow
        }), (0, ve.jsx)("strong", {
          className: "GreenvillePlaceTagName",
          children: Me.name
        }), Be && (0, ve.jsx)(qE, {
          job: Be
        }), fe && (0, ve.jsx)(pE, {
          home: fe
        })]
      })
    }

    function qE(ee) {
      let {
        job: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)(), {
        level: Be,
        expInto: fe,
        expNeeded: Ee
      } = Me, Ne = 0 === Ee;
      return (0, ve.jsxs)("div", {
        className: "GreenvillePlaceTagRow",
        children: [(0, ve.jsx)("span", {
          className: "GreenvillePlaceTagJob",
          "aria-hidden": "true",
          children: (0, ve.jsx)(re.d, {
            itemName: DB[Me.job],
            amount: 0
          })
        }), (0, ve.jsx)("span", {
          className: "GreenvillePlaceTagLevel",
          children: Pe("greenvilleGame:levelShort", {
            level: Be
          })
        }), (0, ve.jsx)("div", {
          className: "GreenvillePlaceTagBar",
          role: "progressbar",
          "aria-valuemin": 0,
          "aria-valuemax": 100,
          "aria-valuenow": Ne ? 100 : Math.round(fe / Ee * 100),
          children: (0, ve.jsx)("div", {
            className: "GreenvillePlaceTagBarFill",
            style: {
              transform: `scaleX(${Ne?1:Math.min(1,fe/Ee)})`
            }
          })
        }), !Ne && (0, ve.jsxs)("span", {
          className: "GreenvillePlaceTagExp",
          children: [(0, te.e)(fe), "/", (0, te.e)(Ee)]
        }), Ne && (0, ve.jsx)("span", {
          className: "GreenvillePlaceTagMax",
          children: Pe("greenvilleGame:levelMax")
        }), null !== Me.status && (0, ve.jsx)(zE, {
          status: Me.status
        })]
      })
    }

    function zE(ee) {
      let {
        status: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      switch (Me.kind) {
        case "hudTier":
          return (0, ve.jsxs)("span", {
            className: Ze()("GreenvillePlaceChip", {
              Locked: Me.locked
            }),
            children: [Me.locked && (0, ve.jsx)(RM.c, {
              name: "lock"
            }), Pe(`greenvilleGame:${Me.tierKey}`)]
          });
        case "hudBay":
          return (0, ve.jsxs)("span", {
            className: "GreenvillePlaceChip",
            children: [Pe("greenvilleGame:demolitionBayObject", {
              material: Pe(`greenvilleGame:${Me.materialKey}`),
              object: Pe(`greenvilleGame:${Me.objectKey}`)
            }), (0, ve.jsx)("span", {
              className: "GreenvillePlaceChipBar",
              children: (0, ve.jsx)("span", {
                className: "GreenvillePlaceChipBarFill",
                style: {
                  transform: `scaleX(${Me.percent/100})`
                }
              })
            })]
          });
        case "hudBayEmpty":
          return (0, ve.jsx)("span", {
            className: "GreenvillePlaceChip",
            children: Pe("greenvilleGame:demolitionYardIncoming")
          });
        case "hudFarmTier":
          return (0, ve.jsx)("span", {
            className: "GreenvillePlaceChip Golden",
            children: Pe("greenvilleGame:farmGoldenChance", {
              percent: Me.goldenPercent
            })
          })
      }
    }

    function pE(ee) {
      let {
        home: Me
      } = ee;
      const {
        t: Pe
      } = (0, Xe.A)();
      return Me.pvp || Me.parkour || !Me.visitorsAllowed ? (0, ve.jsxs)("div", {
        className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
        children: [Me.pvp && (0, ve.jsx)("span", {
          className: "GreenvillePlaceChip Danger",
          children: Pe("greenvilleGame:houseChipPvp")
        }), Me.parkour && (0, ve.jsx)("span", {
          className: "GreenvillePlaceChip",
          children: Pe("greenvilleGame:houseChipParkour")
        }), !Me.visitorsAllowed && (0, ve.jsxs)("span", {
          className: "GreenvillePlaceChip Locked",
          children: [(0, ve.jsx)(RM.c, {
            name: "lock"
          }), Pe("greenvilleGame:houseChipVisitorsOff")]
        })]
      }) : null
    }
    const cE = "greenvilleTutorialView",
      jE = "target",
      sE = "home",
      hE = `${Qe}go`,
      tE = {
        card: null,
        picker: null,
        homeMarker: !1
      };

    function eN(ee) {
      return null === ee ? "" : "jobs" === ee.kind ? ee.kind : `${ee.owner}|${ee.lineKey}|${ee.action}`
    }
    class MN {
      constructor(ee, Me, Pe, Be, fe, Ee) {
        this.markers = ee, this.cU = Me, this.send = Pe, this.pacer = Be, this.celebrate = fe, this.nav = Ee, this.view = tE, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = () => {
          this.press(hE)
        }, this.goTo = ee => {
          this.waiting = this.waiting.filter((ee => {
            let {
              command: Me
            } = ee;
            return !Me.startsWith(`${hE} `)
          })), this.press(`${hE} ${ee}`)
        }, this.skip = ee => {
          this.press(`${Qe}skip ${ee}`)
        }, this.ki = ee => {
          const Me = this.view.picker;
          null === Me || Me.movingIn || ee === this.picks.getLatest() || (this.picks.pushLatest(ee), this.set({
            ...this.view,
            picker: {
              ...Me,
              selected: this.picks.getLatest()
            }
          }))
        }, this.moveIn = () => {
          const ee = this.view.picker;
          null === ee || ee.movingIn || (this.queue({
            command: `${Qe}movein`,
            picker: !0
          }), this.moveInTimer = setTimeout(this.onMoveInTimedOut, 15e3), this.set({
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
              selected: this.picks.getLatest()
            }
          })
        }, this.onMoveInTimedOut = () => {
          this.moveInTimer = null;
          const ee = this.view.picker;
          null !== ee && void 0 !== ee && ee.movingIn && (console.warn("Greenville: the server never closed the house picker after Move in"), this.dropPickerPresses(), this.set({
            ...this.view,
            picker: {
              ...ee,
              selected: this.picks.getLatest(),
              movingIn: !1
            }
          }))
        }, this.flush = () => {
          if (!this.flushing) {
            for (this.flushing = !0; this.waiting.length > 0 && this.pacer.tryStart();) this.send(this.waiting.shift().command);
            this.flushing = !1
          }
        }, this.picks = new kM("", Be, (ee => {
          Pe(`${Qe}try ${ee}`)
        }), this.showLatestPick), this.unsubscribePacer = Be.subscribe(this.flush)
      }
      getView() {
        return this.view
      }
      ZK(ee) {
        switch (ee[0]) {
          case "tutCard": {
            const [, Me, Pe, Be, fe, Ee, Ne, Qe, Fe] = ee;
            this.setCard({
              kind: "step",
              owner: Me,
              lineKey: Pe,
              byDevice: Be,
              count: fe,
              goal: Ee,
              action: Ne,
              target: Qe && {
                x: Qe[0],
                y: Qe[1],
                z: Qe[2],
                labelKey: Qe[3]
              },
              skippable: Fe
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
            var Me;
            const [, Pe, Be, fe] = ee, Ee = this.view.picker;
            fe && this.picks.takeAnswer(), this.picks.confirm(Be), this.set({
              ...this.view,
              picker: {
                houses: Pe.map((ee => {
                  let [Me, Pe, Be] = ee;
                  return {
                    schemName: Me,
                    icon: Pe,
                    titleKey: Be
                  }
                })),
                selected: this.picks.getLatest(),
                movingIn: null !== (Me = null === Ee || void 0 === Ee ? void 0 : Ee.movingIn) && void 0 !== Me && Me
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
          Me = this.getTarget();
        return null === ee || Me && Math.hypot(Me.x - ee[0], Me.z - ee[1]) < 12 ? null : ee
      }
      frame(ee, Me) {
        if (this.markers.setRender(ee), !this.markers.hasMarkers()) return;
        const Pe = this.getTarget();
        Pe && this.markers.update(jE, Pe.x, Pe.y + 1, Pe.z, Me);
        const Be = Me && this.getShownHome();
        Be && this.markers.update(sE, Be[0], 2, Be[1], Me)
      }
      dispose() {
        this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
      }
      setCard(ee) {
        eN(ee) !== eN(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((ee => {
          let {
            picker: Me
          } = ee;
          return Me
        }))), this.set({
          ...this.view,
          card: ee
        });
        const Me = this.getTarget();
        this.nav.setGoal(Me && {
          x: Me.x,
          z: Me.z
        })
      }
      set(ee) {
        this.view = ee, this.cU(ee)
      }
      press(ee) {
        const Me = this.waiting.some((Me => Me.command === ee));
        this.pressed.has(ee) || Me || (this.pressed.set(ee, setTimeout((() => {
          this.pressed.delete(ee)
        }), 3e3)), this.queue({
          command: ee,
          picker: !1
        }))
      }
      forgetPresses() {
        for (const ee of this.pressed.values()) clearTimeout(ee);
        this.pressed.clear()
      }
      queue(ee) {
        this.waiting.push(ee), this.flush()
      }
      dropPickerPresses() {
        this.picks.clear(), this.waiting = this.waiting.filter((ee => {
          let {
            picker: Me
          } = ee;
          return !Me
        })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
      }
    }
    const PN = "GreenvilleHousePickerTitle";

    function BN() {}

    function fN(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(cE, null);
      const Pe = Me.getView().picker;
      return (0, ve.jsx)(IM.c, {
        show: null !== Pe,
        forcePointerUnlock: null !== Pe,
        close: BN,
        globallyUniqueKey: "greenvilleHousePicker",
        escDoesExit: !1,
        closeOnPressBackground: !1,
        padBackCloses: !1,
        doGameplayStartStopOnShow: !0,
        cameraKeeper: !0,
        ignorePressesAsShown: !0,
        className: "GreenvilleHousePickerOverlay",
        children: null !== Pe && (0, ve.jsx)(EN, {
          picker: Pe,
          controller: Me
        })
      })
    }

    function EN(ee) {
      let {
        picker: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)("section", {
        className: "GreenvilleHousePicker",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": PN,
        children: [(0, ve.jsx)("h2", {
          id: PN,
          className: "GreenvilleHousePickerTitle",
          children: Be("greenvilleGame:tutPickerTitle")
        }), (0, ve.jsx)("div", {
          className: "GreenvilleHousePickerHouses",
          children: Me.houses.map((ee => {
            let {
              schemName: fe,
              icon: Ee,
              titleKey: Ne
            } = ee;
            const Qe = fe === Me.selected;
            return (0, ve.jsxs)("button", {
              type: "button",
              className: Ze()("GreenvilleHousePickerHouse", {
                Selected: Qe
              }),
              "aria-pressed": Qe,
              disabled: Me.movingIn,
              "data-pad-default-focus": Qe || void 0,
              onClick: () => {
                Pe.ki(fe)
              },
              children: [(0, ve.jsx)("img", {
                src: `/textures/games/greenville/${Ee}`,
                alt: "",
                draggable: !1
              }), (0, ve.jsx)("span", {
                className: "GreenvilleHousePickerHouseName",
                children: Be(`greenvilleGame:${Ne}`)
              })]
            }, fe)
          }))
        }), (0, ve.jsx)(uM.o, {
          className: "GreenvilleHousePickerMoveIn",
          loading: Me.movingIn,
          onClick: Pe.moveIn,
          children: Be("greenvilleGame:tutPickerMoveIn")
        })]
      })
    }
    var NN = Pe(41041);
    const QN = {
      farm: "farming",
      lumberMill: "woodcutting",
      quarry: "mining",
      marketStreet: "market",
      demolitionYard: "demolition"
    };

    function FN(ee) {
      let {
        controller: Me,
        hud: Pe
      } = ee;
      (0, De.i)(cE, null);
      const Be = Me.getView().card;
      return (0, ve.jsxs)(ve.Fragment, {
        children: ["step" === (null === Be || void 0 === Be ? void 0 : Be.kind) && (0, ve.jsx)(gN, {
          card: Be,
          controller: Me,
          hud: Pe
        }), "jobs" === (null === Be || void 0 === Be ? void 0 : Be.kind) && (0, ve.jsx)(UN, {
          card: Be,
          controller: Me
        })]
      })
    }

    function gN(ee) {
      let {
        card: Me,
        controller: Pe,
        hud: Be
      } = ee;
      const {
        t: fe
      } = (0, Xe.A)(), {
        isTouchScreen: Ee
      } = (0, we.o)(["isTouchScreen"]);
      (0, De.i)(EB, null);
      const Ne = Be.getPlace(),
        Qe = "hudJob" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && "quarry" === Ne.place,
        Fe = fe(`greenvilleGame:${Me.lineKey}${Me.byDevice&&Ee?"Touch":""}`, {
          count: (0, te.e)(Me.count),
          goal: (0, te.e)(Me.goal),
          target: Me.target && fe(Me.target.labelKey)
        }),
        ge = Me.goal > 0,
        Ue = "go" === Me.action && (0, ve.jsxs)(uM.o, {
          className: "GreenvilleTutorialCardGo",
          touchPressOn: "pointerup",
          onClick: Pe.go,
          children: [fe("greenvilleGame:tutGo"), !Ee && !Qe && (0, ve.jsx)(Je.e, {
            className: "GreenvilleTutorialCardKey",
            noaAction: "SpecialAction2",
            padHidesKey: !0
          })]
        });
      return (0, ve.jsxs)(kN, {
        heading: (0, ve.jsxs)(ve.Fragment, {
          children: [(0, ve.jsx)("span", {
            className: "GreenvilleTutorialCardLine",
            children: Fe
          }), ge && (0, ve.jsxs)("span", {
            className: "GreenvilleTutorialCardCount",
            children: [(0, te.e)(Math.min(Me.count, Me.goal)), "/", (0, te.e)(Me.goal)]
          })]
        }),
        compactAction: Ue,
        children: [ge && (0, ve.jsx)("div", {
          className: "GreenvilleTutorialCardBar",
          "aria-hidden": "true",
          children: (0, ve.jsx)("span", {
            style: {
              width: `${Math.min(100,100*Me.count/Me.goal)}%`
            }
          })
        }), (Ue || Me.skippable) && (0, ve.jsxs)("div", {
          className: "GreenvilleTutorialCardActions",
          children: [Ue, Me.skippable && (0, ve.jsx)(KN, {
            owner: Me.owner,
            controller: Pe
          })]
        })]
      })
    }

    function UN(ee) {
      let {
        card: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsxs)(kN, {
        heading: (0, ve.jsx)("span", {
          className: "GreenvilleTutorialCardLine",
          children: Be("greenvilleGame:tutJobsTitle")
        }),
        children: [(0, ve.jsx)("ul", {
          className: "GreenvilleTutorialCardJobs",
          children: Me.places.map((ee => (0, ve.jsxs)("li", {
            className: "GreenvilleTutorialCardJob",
            children: [(0, ve.jsx)("span", {
              className: "GreenvilleTutorialCardJobIcon",
              "aria-hidden": "true",
              children: (0, ve.jsx)(re.d, {
                itemName: DB[QN[ee]],
                amount: 0
              })
            }), (0, ve.jsx)("span", {
              className: "GreenvilleTutorialCardJobName",
              children: vB(Be, ee)
            }), (0, ve.jsx)(uM.o, {
              className: "GreenvilleTutorialCardGo",
              touchPressOn: "pointerup",
              onClick: () => {
                Pe.goTo(ee)
              },
              children: Be("greenvilleGame:tutGo")
            })]
          }, ee)))
        }), (0, ve.jsx)("div", {
          className: "GreenvilleTutorialCardActions",
          children: (0, ve.jsx)(KN, {
            owner: "guide",
            controller: Pe
          })
        })]
      })
    }

    function KN(ee) {
      let {
        owner: Me,
        controller: Pe
      } = ee;
      const {
        t: Be
      } = (0, Xe.A)();
      return (0, ve.jsx)(uM.k, {
        className: "GreenvilleTutorialCardSkip",
        touchPressOn: "pointerup",
        onClick: () => {
          Pe.skip(Me)
        },
        children: Be("guide" === Me ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
      })
    }

    function kN(ee) {
      let {
        heading: Me,
        compactAction: Pe,
        children: Be
      } = ee;
      const fe = (0, NN.h)(),
        [Ee, Ne] = (0, Fe.useState)(!1),
        Qe = fe && !Ee;
      return (0, ve.jsxs)("div", {
        className: Ze()("GreenvilleTrackerCard GreenvilleTutorialCard", {
          Compact: Qe
        }),
        children: [(0, ve.jsxs)("div", {
          className: "GreenvilleTutorialCardHead",
          children: [fe && (0, ve.jsxs)("button", {
            type: "button",
            className: "GreenvilleTutorialCardToggle",
            "aria-expanded": Ee,
            ...(0, UE.d)((() => {
              Ne(!Ee)
            }), "pointerup"),
            children: [Me, (0, ve.jsx)("span", {
              className: "GreenvilleTutorialCardChevron",
              "aria-hidden": "true",
              children: Ee ? "\u25b4" : "\u25be"
            })]
          }), !fe && Me, Qe && Pe]
        }), !Qe && Be]
      })
    }

    function iN(ee) {
      let {
        controller: Me
      } = ee;
      (0, De.i)(cE, null), (0, De.i)(yf, null);
      const {
        isTouchScreen: Pe
      } = (0, we.o)(["isTouchScreen"]), {
        t: Be
      } = (0, Xe.A)(), fe = Me.getTarget(), Ee = Me.getShownHome();
      return null === fe && null === Ee ? null : (0, ve.jsxs)("div", {
        className: "GreenvilleMarketWaypoints",
        children: [null !== fe && (0, ve.jsx)(Mf, {
          bind: Me.markers.bindMarker(jE),
          house: !0,
          label: Be(fe.labelKey),
          extra: Pe && (0, ve.jsx)(RM.c, {
            name: "hand-back-point-up",
            className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
          }),
          children: (0, ve.jsx)(RM.c, {
            name: "flag"
          })
        }), null !== Ee && (0, ve.jsx)(Mf, {
          bind: Me.markers.bindMarker(sE),
          house: !0,
          label: Be("greenvilleGame:tutMarkHome"),
          children: (0, ve.jsx)(RM.c, {
            name: "house"
          })
        })]
      })
    }
    const dN = function(ee, Me, Pe, fe) {
      let Ee, {
        localPlayerId: Ne
      } = fe;
      const Qe = new XB((ee => {
          ge.i.cU(JB, ee)
        })),
        me = new Re((ee => {
          ge.i.cU(Oe, ee)
        }), Qe.holdFor),
        ue = {
          onGain: () => {
            Ee.playSound(Ne, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
          },
          onCoinLanded: (ee, Me) => {
            Ee.playSound(Ne, "pickUp", .3, 1 + .5 * ee / Math.max(1, Me - 1))
          }
        },
        Ze = [],
        Se = {
          open: ee => {
            for (const Me of Ze) Me !== ee && Me.onMenuClosed();
            (0, ie.I)()
          },
          close: ie.n,
          dismiss: ie.r
        },
        re = new Ue.d,
        Ie = new RP((ee => {
          ge.i.cU(mP, ee)
        }), Se, (ee => {
          Ee.sendCommand(null === ee ? Be : `${Be} ${ee}`)
        }), re),
        De = new OM((ee => {
          ge.i.cU(dM, ee)
        }), Se, (ee => {
          Ee.sendCommand(`demolition pick ${ee}`)
        }), re),
        be = new LM((ee => {
          ge.i.cU(VM, ee)
        }), Se, (ee => {
          Ee.sendCommand(`garage pick ${ee}`)
        }), re),
        ve = new TB((ee => {
          ge.i.cU(WB, ee)
        })),
        ne = new QB((ee => {
          ge.i.cU(EB, ee)
        }), (ee => {
          ge.i.cU(NB, ee)
        })),
        Ae = new Wf(function(ee) {
          return "profIsland" === ee ? mE : dE
        }(Pe), (ee => {
          ge.i.cU(Vf, ee)
        }), (ee => {
          ge.i.cU(yf, ee)
        }), (ee => {
          ge.i.cU(Lf, ee)
        })),
        ae = new Qf((ee => {
          ge.i.cU(Ef, ee)
        }), Se, Ae);
      let oe = null,
        we = null;
      const Je = new cM((ee => {
          ge.i.cU(zM, ee)
        }), (ee => {
          ge.i.cU(pM, ee)
        }), Se, (ee => {
          Ee.sendCommand(ee)
        }), re),
        Xe = new yP((ee => {
          ge.i.cU(lP, ee)
        }), (ee => {
          ge.i.cU(GP, ee)
        }), Se, (ee => {
          Ee.sendCommand(ee)
        }), re),
        le = new bE((ee => {
          ge.i.cU(IE, ee)
        }), Se, ((ee, Me) => {
          Ee.sendCommand(`smuggle ${ee} ${Me}`)
        }), re, (() => {
          (0, Ke.d)(Ee, Ne)
        }));
      Ze.push(Ie, De, be, Je, Xe, le, ae);
      let Ge = null,
        Ve = null,
        ye = null;
      return {
        onCreate: ee => {
          Ee = ee, Ae.start(ee), oe = new ff(ve), we = new MN(new de.d(Bf, "greenvilleGame:marketDistance"), (ee => {
            ge.i.cU(cE, ee)
          }), (Me => {
            ee.sendCommand(Me)
          }), re, Qe.celebrate, Ae), Ge = (0, ie.S)((0, Fe.createElement)(Fe.Fragment, null, (0, Fe.createElement)(ce, {
            controller: me
          }), (0, Fe.createElement)(yB, {
            controller: Qe
          }), (0, Fe.createElement)(tB, {
            market: ve,
            markers: oe
          }), (0, Fe.createElement)(iN, {
            controller: we
          }), (0, Fe.createElement)(fN, {
            controller: we
          }), (0, Fe.createElement)(qB, {
            controller: ve
          }), (0, Fe.createElement)(xE, {
            controller: ne,
            nav: Ae
          }), (0, Fe.createElement)(uE, {
            controller: ne
          }), (0, Fe.createElement)(nB, {
            controller: ne
          }, (0, Fe.createElement)(FN, {
            controller: we,
            hud: ne
          }), (0, Fe.createElement)(FM, {
            sounds: ue
          }), (0, Fe.createElement)(KE, {
            controller: Ae,
            onOpen: ae.open
          }), (0, Fe.createElement)(fB, {
            controller: Xe
          }), (0, Fe.createElement)(pB, {
            controller: ve
          }), (0, Fe.createElement)(dP, {
            controller: Je
          })), (0, Fe.createElement)(SE, {
            controller: ne
          })), {
            content: (0, Fe.createElement)(Fe.Fragment, null, (0, Fe.createElement)(rP, {
              controller: Ie
            }), (0, Fe.createElement)(GM, {
              controller: De
            }), (0, Fe.createElement)(YM, {
              controller: be
            }), (0, Fe.createElement)(iP, {
              controller: Je
            }), (0, Fe.createElement)(PB, {
              controller: Xe
            }), (0, Fe.createElement)(XE, {
              controller: le
            }), (0, Fe.createElement)(FE, {
              controller: ae,
              nav: Ae
            })),
            onClose: () => {
              for (const ee of Ze) ee.onMenuClosed()
            }
          }), Ve = (0, ie.N)(ae.open), ye = (0, ke.v)({
            id: "greenvilleMap",
            labelKey: "greenvilleGame:map",
            icon: {
              kind: "item",
              name: "Compass"
            },
            panel: !0,
            onClick: ae.open
          })
        },
        onClose: () => {
          Ge(), Ve(), ye(), Ae.dispose(), Qe.dispose(), me.dispose(), Ie.dropPresses(), De.dropPresses(), be.dropPresses(), oe.waypoints.dispose(), Je.dropPresses(), Xe.dropPresses(), we.dispose(), le.dropPresses(), re.dispose()
        },
        onAfterRender: (ee, Me) => {
          const Pe = Ee.getPositionView(Ne);
          oe.frame(Me, Pe), we.frame(Me, Pe), Ae.frame(Me, Pe, Ee.isLocalPlayerInVehicle())
        },
        onReceivedMessageFromServer: (ee, Me) => {
          "greenvilleBackpack" === ee ? me.ZK(Me) : "greenvilleOreBuyer" === ee ? Ie.ZK(Me) : "greenvilleLumberMill" === ee ? Je.ZK(Me) : "greenvilleDemolition" === ee ? De.ZK(Me) : "greenvilleGarage" === ee ? be.ZK(Me) : "greenvilleFarmBoard" === ee ? Xe.ZK(Me) : "greenvilleSmuggler" === ee ? le.ZK(Me) : "greenvilleMarket" === ee ? ve.ZK(Me) : "greenvilleHud" === ee ? ne.ZK(Me) : "greenvilleLevelUp" === ee ? Qe.ZK(Me) : "greenvillePlots" === ee ? Ae.ZK(Me) : "greenvilleMapMarkers" === ee ? Ae.receiveMarkers(Me) : "greenvilleTutorial" === ee && we.ZK(Me)
        }
      }
    }
  },
  42137: (ee, Me, Pe) => {
    function Be(ee) {
      return document.querySelector(`.HotBar [data-inven-idx="${ee}"]`)
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  42152: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Qe,
      h: () => Ne
    });
    var Be = Pe(10699);
    const fe = {
        Water: [63, 118, 228],
        Lava: [232, 110, 30]
      },
      Ee = [150, 150, 150],
      Ne = -2147483648;
    class Qe {
      constructor(ee) {
        this.averages = ee, this.byId = new Map
      }
      get(ee) {
        var Me, Pe, Ne, Qe, Fe;
        const ge = this.byId.get(ee);
        if (void 0 !== ge) return ge;
        const Ue = null !== (Me = null === (Pe = Be.h[ee]) || void 0 === Pe ? void 0 : Pe.name) && void 0 !== Me ? Me : "",
          Ke = Ue.split("|")[0],
          ke = null !== (Ne = this.averages[Ue]) && void 0 !== Ne ? Ne : this.averages[Ke],
          ie = null !== (Qe = null !== (Fe = null === ke || void 0 === ke ? void 0 : ke[0]) && void 0 !== Fe ? Fe : fe[Ke]) && void 0 !== Qe ? Qe : 0 === (null === ke || void 0 === ke ? void 0 : ke.length) ? null : Ee;
        return this.byId.set(ee, ie), ie
      }
      getDrawnIds() {
        const ee = new Uint8Array(65536);
        for (let Me = 1; Me < 65536; Me++) void 0 !== Be.h[Me] && null !== this.get(Me) && (ee[Me] = 1);
        return ee
      }
      drawPixel(ee, Me, Pe, Be, fe, Ee) {
        const Qe = function(ee, Me, Pe) {
            const Be = ee - Me + (ee - Pe);
            return Math.max(.65, Math.min(1.2, .97 + .055 * Be))
          }(Be, fe === Ne ? Be : fe, Ee === Ne ? Be : Ee),
          Fe = this.get(Pe);
        ee[Me] = Fe[0] * Qe, ee[Me + 1] = Fe[1] * Qe, ee[Me + 2] = Fe[2] * Qe, ee[Me + 3] = 255
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);