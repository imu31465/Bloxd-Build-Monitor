export const id = 20;
export const ids = [20, 34];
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
  37294: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye,
      g: () => re,
      j: () => oe,
      k: () => Ke,
      m: () => ie,
      q: () => pe
    });
    var le = je(69),
      Me = je(4449),
      ae = je(4005),
      Re = je(28),
      ne = je(5784);
    const Ye = 8,
      re = "InGameHeaderContainer",
      oe = "TopRightElements",
      Ke = "TopRightAlerts";

    function ie(ee) {
      const [Qe] = (0, Me.e)(), [je, ae] = (0, le.useState)(!1);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const Qe = document.querySelector(`.${re}`),
          je = document.querySelector(`.${oe}`),
          le = () => {
            const le = ee.getBoundingClientRect(),
              Me = Qe ? Qe.getBoundingClientRect().right : 0,
              Re = je ? je.getBoundingClientRect().left : window.innerWidth,
              ne = le.left < Me + Ye,
              re = le.right > Re - Ye;
            ae(ne || re)
          };
        le();
        const Me = new ResizeObserver(le);
        return Me.observe(ee), Qe && Me.observe(Qe), je && Me.observe(je), () => {
          Me.disconnect()
        }
      }), [ee, Qe]), je
    }
    const Ae = `.InGameUi .${re}`,
      we = [Ae, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      fe = `.InGameUi .${oe}`,
      Ne = `${fe} .${ne.e}`,
      Pe = 1e3,
      me = {
        top: null,
        bottom: null,
        belowToasts: null
      };

    function pe(ee) {
      let Qe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        je = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [ne, re] = (0, le.useState)(me), oe = (0, le.useRef)(null);
      return (0, le.useLayoutEffect)((() => {
        if (!ee) return;
        const le = new ResizeObserver((() => {
          ce()
        }));
        le.observe(ee), Qe && Qe !== ee && le.observe(Qe);
        let ne = [],
          ie = null;

        function me(ee, Qe, je) {
          re((le => le.top === ee && le.bottom === Qe && le.belowToasts === je ? le : {
            top: ee,
            bottom: Qe,
            belowToasts: je
          }))
        }

        function pe(ee) {
          var je, le;
          const Me = null !== (je = null === Qe || void 0 === Qe || null === (le = Qe.offsetParent) || void 0 === le ? void 0 : le.getBoundingClientRect().top) && void 0 !== je ? je : 0;
          return Math.ceil(ee + Ye / 2) - Math.round(Me)
        }

        function ce() {
          var Qe;
          const ae = ee.getBoundingClientRect(),
            Re = Math.ceil(ae.bottom),
            re = function() {
              var ee, Qe;
              const je = we.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              ie = Me ? document.querySelector(Ne) : null;
              const ae = null === (ee = ie) || void 0 === ee ? void 0 : ee.closest(fe),
                Re = null === (Qe = ie) || void 0 === Qe ? void 0 : Qe.closest(`.${Ke}`),
                Ye = ie && ae && Re ? [...je, ie, ae, Re] : je;
              for (const Me of Ye) ne.includes(Me) || le.observe(Me);
              for (const Me of ne) Ye.includes(Me) || le.unobserve(Me);
              return ne = Ye, je
            }(),
            oe = function(ee) {
              if (!ie) return null;
              const Qe = ie.getBoundingClientRect();
              return Qe.height <= 0 ? null : Array.from(ie.querySelectorAll(".NotificationToast")).some((Qe => {
                const je = Qe.getBoundingClientRect();
                return je.width > 0 && ee.left < je.right + Ye && ee.right > je.left - Ye
              })) ? pe(Qe.bottom) : null
            }(ae),
            Pe = re.filter((ee => {
              const Qe = ee.getBoundingClientRect();
              return Qe.width > 0 && Qe.height > 0 && ae.left < Qe.right + Ye && ae.right > Qe.left - Ye
            }));
          if (0 === Pe.length && !je) return void me(null, Re, oe);
          const ce = re.find((ee => ee.matches(Ae)));
          me(pe(Math.max(null !== (Qe = null === ce || void 0 === ce ? void 0 : ce.getBoundingClientRect().bottom) && void 0 !== Qe ? Qe : 0, ...Pe.map((ee => ee.getBoundingClientRect().bottom)))), Re, oe)
        }
        oe.current = ce;
        const ve = setInterval(ce, Pe);
        ce(), window.addEventListener("resize", ce);
        const Se = (0, Re.k)(ae.e, ce);
        return () => {
          oe.current = null, le.disconnect(), clearInterval(ve), window.removeEventListener("resize", ce), Se()
        }
      }), [ee, Qe, je, Me]), (0, le.useLayoutEffect)((() => {
        var ee;
        null === (ee = oe.current) || void 0 === ee || ee.call(oe)
      }), [ne.top, ne.belowToasts]), ne
    }
  },
  40467: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Re,
      f: () => Me,
      h: () => ae
    });
    var le = je(69);

    function Me(ee) {
      return ne(ee, Ye)
    }

    function ae(ee) {
      return ne(ee, re)
    }

    function Re(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function ne(ee, Qe) {
      const [, je] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (0 === ee) return;
        const le = window.setInterval((() => {
          const le = Qe(ee);
          je((Qe => (null === Qe || void 0 === Qe ? void 0 : Qe.endsAt) === ee && Qe.value === le ? Qe : {
            endsAt: ee,
            value: le
          }))
        }), 250);
        return () => {
          window.clearInterval(le)
        }
      }), [ee, Qe]), Qe(ee)
    }

    function Ye(ee) {
      return (ee - performance.now()) / 1e3
    }

    function re(ee) {
      return Math.max(0, Math.ceil(Ye(ee)))
    }
  },
  40508: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Me
    });
    const le = [{
      maxDist: 30,
      timeBetweenSoftChecks: 1e3,
      softUpdateDist: 2,
      hardUpdateDist: 10
    }, {
      maxDist: 200,
      timeBetweenSoftChecks: 2e3,
      softUpdateDist: 5,
      hardUpdateDist: 20
    }, {
      maxDist: 1 / 0,
      timeBetweenSoftChecks: 5e3,
      softUpdateDist: 30,
      hardUpdateDist: 100
    }];

    function Me(ee, Qe, je) {
      const Me = Math.abs(ee - Qe),
        ae = Date.now() - je;
      for (const Re of le)
        if (ee < Re.maxDist) return Me >= Re.hardUpdateDist || ae > Re.timeBetweenSoftChecks && Me >= Re.softUpdateDist;
      return !1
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
  42460: (ee, Qe, je) => {
    function le(ee, Qe, je) {
      var le;
      const {
        width: Me,
        height: ae
      } = je, Re = null !== (le = ee.text) && void 0 !== le ? le : ee, ne = (Re.x / 100 - .5) * Me, Ye = (Re.y / 100 - .5) * ae, re = Me / 2 - Qe.x;
      if (null !== ee.text && Math.abs(ne) <= re && Ye >= Qe.top - ae / 2 && Ye <= ae / 2 - Qe.bottom) return {
        x: Re.x,
        y: Re.y
      };
      const oe = Math.min(0 === ne ? 1 / 0 : re / Math.abs(ne), Ye > 0 ? (ae / 2 - Qe.bottom) / Ye : Ye < 0 ? (Qe.top - ae / 2) / Ye : 1 / 0);
      return !Number.isFinite(oe) || oe < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + ne * oe / Me * 100,
        y: 50 + Ye * oe / ae * 100
      }
    }
    je.d(Qe, {
      b: () => le
    })
  },
  43316: (ee, Qe, je) => {
    je.d(Qe, {
      c: () => Me
    });
    const le = 1e3;

    function Me(ee, Qe) {
      const je = performance.now() + ee;
      return 0 !== Qe && Math.abs(je - Qe) < le ? Qe : je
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
  43558: (ee, Qe, je) => {
    je.r(Qe), je.d(Qe, {
      default: () => rQ
    });
    const le = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var Me = je(69),
      ae = je(3916),
      Re = je(43567),
      ne = je(40840),
      Ye = je(40483),
      re = je(2119),
      oe = je(28);
    const Ke = {
      M1911: "pistol",
      Deagle: "pistol",
      "Block-19": "pistol",
      "AK-47": "rifle",
      M16: "rifle",
      "TAR-21": "rifle",
      SKAR: "rifle",
      FMR: "rifle",
      MP40: "smg",
      "Mini Izu": "smg",
      "Double Barrel": "shotgun",
      "Striker-12": "shotgun",
      DMR: "marksman",
      VSR: "marksman",
      GPMG: "machineGun",
      Minigun: "machineGun",
      RPG: "launcher",
      "Moonstone Dagger": "melee",
      "Moonstone Boomerang": "melee",
      "Frag Grenade": "throwable",
      "Smoke Grenade": "throwable",
      "Mining Grenade": "throwable",
      "Splash Instant Healing Potion": "throwable",
      Snowdash: "throwable"
    };
    const ie = 32;

    function Ae(ee, Qe, je, le) {
      return {
        tag: "line",
        attrs: {
          x1: ee,
          y1: Qe,
          x2: je,
          y2: le,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function we(ee) {
      return {
        tag: "circle",
        attrs: {
          cx: ie,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie,
          r: ee,
          class: "Fill"
        }
      }
    }

    function fe(ee, Qe) {
      return {
        tag: "path",
        attrs: {
          d: ee,
          "stroke-width": Qe
        }
      }
    }

    function Ne(ee, Qe, je) {
      return {
        tag: "circle",
        attrs: {
          cx: ie,
          cy: ie,
          r: ee,
          "stroke-width": Qe,
          class: je
        }
      }
    }

    function Pe(ee, Qe, je) {
      return {
        tag: "text",
        attrs: {
          x: ee,
          y: Qe,
          class: "Fill Label"
        },
        text: je
      }
    }
    const me = {
      pistol: ee => [Ae(ie, ie - ee - 5, ie, ie - ee), Ae(ie - ee - 5, ie, ie - ee, ie), Ae(ie + ee, ie, ie + ee + 5, ie), we(1.4)],
      rifle: ee => [Ae(ie, ie - ee - 8, ie, ie - ee), Ae(ie, ie + ee, ie, ie + ee + 8), Ae(ie - ee - 8, ie, ie - ee, ie), Ae(ie + ee, ie, ie + ee + 8, ie), we(1)],
      smg: ee => {
        const Qe = Math.PI / 2,
          je = [];
        for (let Re = 0; Re < 4; Re++) je.push((Me = Re * Qe + .35, ae = (Re + 1) * Qe - .35, fe(`M${ie+(le=6+ee)*Math.cos(Me)} ${ie+le*Math.sin(Me)} A${le} ${le} 0 0 1 ${ie+le*Math.cos(ae)} ${ie+le*Math.sin(ae)}`, 2)));
        var le, Me, ae;
        return [...je, we(1.4)]
      },
      shotgun: ee => [Ne(ee, 3, "Ring Outline"), Ne(ee, 1.5, "Ring")],
      marksman: ee => [fe(`M${26-ee/2} ${39+ee/2} L32 33 L${38+ee/2} ${39+ee/2}`, 2), Ae(14 - ee, ie, 24 - ee, ie, 1.5), Ae(40 + ee, ie, 50 + ee, ie, 1.5), Ae(14 - ee, 30, 14 - ee, 34, 1.5), Ae(50 + ee, 30, 50 + ee, 34, 1.5)],
      machineGun: ee => {
        const Qe = 10 + ee,
          je = [];
        for (const [le, Me] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) je.push(fe(`M${ie+le*Qe} ${ie+Me*(Qe-5)} L${ie+le*Qe} ${ie+Me*Qe} L${ie+le*(Qe-5)} ${ie+Me*Qe}`, 2));
        return [...je, Ae(ie, 28, ie, 36, 1.5), Ae(28, ie, 36, ie, 1.5)]
      },
      launcher: () => [Ae(14, 30, 50, 30, 1.5), Ae(ie, 24, ie, 52, 1.5), Ae(28, 38, 36, 38, 1.5), Ae(29, 44, 35, 44, 1.5), Ae(30, 50, 34, 50, 1.5), Pe(38, 40, "100"), Pe(37, 46, "200"), we(1.4, 30)],
      melee: () => [fe("M32 26 L38 32 L32 38 L26 32 Z", 1.5), we(1.2)],
      throwable: () => [we(1.6)]
    };

    function pe(ee) {
      let {
        tag: Qe,
        attrs: je,
        text: le
      } = ee, Me = `<${Qe}`;
      for (const [ae, Re] of Object.entries(je)) Me += ` ${ae}="${Re}"`;
      return void 0 === le ? `${Me}/>` : `${Me}>${le}</${Qe}>`
    }
    class ce {
      constructor(ee, Qe) {
        this.api = ee, this.localPlayerId = Qe, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ee => {
          this.element = ee, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ee && !this.enabled && (ee.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, re.getRemInPx)()))
        }, this.tokens = [oe.i.subscribe("aimingOverlay", (ee => {
          this.sniperOverlay = "sniper" === ee
        })), oe.i.subscribe("mouseState", (ee => {
          let {
            isDown: Qe
          } = ee;
          this.mouseDown = Qe
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      sG(ee) {
        ee !== this.enabled && (this.enabled = ee, this.drawnVisible = null, ee || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ee, Qe) {
        var je, le;
        if (!this.enabled) return;
        const {
          api: Me
        } = this, ae = Me.isAlive(this.localPlayerId) && null !== (je = null === (le = Me.wae(this.localPlayerId)) || void 0 === le ? void 0 : le.name) && void 0 !== je ? je : null, Re = (ne = ae) && Ke[ne] || null;
        var ne;
        if (this.setOwnsCrosshair(null !== Re), !this.element) return;
        const Ye = Me.getHeldGunInaccuracy(),
          re = null !== Ye,
          oe = null !== Re && !this.sniperOverlay && Me.isCrosshairShown();
        if (oe !== this.drawnVisible && (this.drawnVisible = oe, this.element.style.display = oe ? "block" : "none"), !oe) return;
        const ie = re ? function(ee) {
            return "launcher" === ee || "melee" === ee || "throwable" === ee ? "none" : "shotgun" === ee ? "cone" : "offset"
          }(Re) : "none",
          Ae = null !== Ye && void 0 !== Ye ? Ye : 0;
        "cone" === ie ? this.drawCone(Re, this.coneRadiusVh(Ae, Qe) * this.gapPerVh, ee) : (this.coneDrawn = !1, this.draw(Re, "none" === ie ? 2 : this.offsetGap(Ae)));
        const we = !re && this.mouseDown;
        we !== this.drawnPressed && (this.drawnPressed = we, this.element.classList.toggle("Pressed", we))
      }
      dispose() {
        for (const ee of this.tokens) oe.i.unsubscribe(ee);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ee, Qe) {
        var je, le;
        ee !== this.drawnFamily ? (this.drawnFamily = ee, this.drawnGap = Qe, this.element.innerHTML = function(ee, Qe) {
          return `<svg viewBox="0 0 64 64">${me[ee](Qe).map(pe).join("")}</svg>`
        }(ee, Qe), this.shapes = Array.from(null !== (je = null === (le = this.element.firstElementChild) || void 0 === le ? void 0 : le.children) && void 0 !== je ? je : [])) : Qe !== this.drawnGap && (this.drawnGap = Qe, function(ee, Qe, je) {
          const le = me[Qe](je);
          for (let Me = 0; Me < le.length; Me++)
            for (const [Qe, je] of Object.entries(le[Me].attrs)) {
              const le = String(je);
              ee[Me].getAttribute(Qe) !== le && ee[Me].setAttribute(Qe, le)
            }
        }(this.shapes, ee, Qe))
      }
      drawCone(ee, Qe, je) {
        ee === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Qe - this.shownRadius) * (1 - Math.exp(-je / 80)) : this.shownRadius = Qe, this.coneDrawn = !0, this.draw(ee, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ee, Qe) {
        if (!(Qe > 0)) return 1;
        const je = ee * ne.i / 2;
        return Math.max(50 * Math.tan(je) / Qe, 1)
      }
      offsetGap(ee) {
        const Qe = 2 + ((0, Ye.d)(ee) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Qe) / 2)
      }
      setOwnsCrosshair(ee) {
        ee !== this.ownsCrosshair && (this.ownsCrosshair = ee, document.body.classList.toggle("FrontlineCustomCrosshair", ee))
      }
    }
    var ve = je(1315),
      Se = je.n(ve),
      he = je(40440),
      Ge = je(37294),
      Fe = je(1412),
      ge = je(1765),
      te = je(40467),
      Be = je(43569),
      ze = je(43316);
    const Le = "frontlineHudChanged",
      Te = "frontlineScoreboardChanged";
    class Ue {
      constructor() {
        this.wire = ["none"], this.scoreboard = {
          wire: ["none"],
          endsAt: 0
        }
      }
      getWire() {
        return this.wire
      }
      getScoreboard() {
        return this.scoreboard
      }
      WK(ee) {
        this.wire = ee, oe.i.iK(Le, ee, !0)
      }
      receiveScoreboard(ee) {
        const Qe = "scoreboard" === ee[0] ? (0, ze.c)(ee[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ee,
          endsAt: Qe
        }, oe.i.iK(Te, this.scoreboard, !0)
      }
    }
    var qe = je(1515);
    const Je = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function We(ee) {
      let {
        className: Qe,
        point: je
      } = ee;
      const [le, Me, ae, Re, ne, Ye] = je;
      return (0, qe.jsxs)("div", {
        className: Se()(Qe, `Owner-${Me||"None"}`, `Leader-${Re||"None"}`, {
          Contested: ne,
          Here: Ye
        }),
        children: [(0, qe.jsx)("span", {
          className: "FrontlinePointLetter",
          children: le
        }), (0, qe.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${ae}%`
          }
        })]
      })
    }
    const Ce = (0, Me.memo)((function(ee) {
        let {
          points: Qe,
          markers: je
        } = ee;
        const {
          t: le
        } = (0, Fe.F)();
        return Qe ? (0, qe.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Qe.map((ee => {
            const [Qe, , , , , , , Me] = ee;
            return (0, qe.jsxs)("div", {
              ref: je.points.bindMarker(Qe),
              className: "FrontlinePointMarker",
              children: [(0, qe.jsx)(We, {
                className: "FrontlinePointMarkerTile",
                point: ee
              }), (0, qe.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [Me && (0, qe.jsx)("span", {
                  className: Se()("FrontlinePointMarkerHomeTurf", `Team-${Me}`),
                  children: le("frontlineHud:homeTurf", {
                    team: le(Je[Me])
                  })
                }), (0, qe.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Qe)
          }))
        }) : null
      })),
      ye = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Ie = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function He(ee) {
      let {
        hud: Qe,
        crosshair: je,
        damage: le,
        markers: Me
      } = ee;
      const ae = (0, ge.f)(Le, Qe.getWire()),
        Re = (0, ge.f)(Te, Qe.getScoreboard());
      return (0, qe.jsxs)(qe.Fragment, {
        children: [(0, qe.jsx)(Be.b, {
          controller: le
        }), (0, qe.jsx)(Ce, {
          points: "scoreboard" === Re.wire[0] ? Re.wire[6] : null,
          markers: Me
        }), (0, qe.jsx)(be, {
          view: Re
        }), (0, qe.jsx)("div", {
          className: "FrontlineReticle",
          ref: je.bindElement
        }), (0, qe.jsx)(he.e, {
          children: (0, qe.jsx)(se, {
            wire: ae
          })
        })]
      })
    }
    const se = (0, Me.memo)((function(ee) {
        let {
          wire: Qe
        } = ee;
        const {
          t: je
        } = (0, Fe.F)();
        if ("capture" === Qe[0]) {
          const [, ee, le, Me, ae, Re, ne] = Qe, Ye = Math.round(Me / 100 * 24);
          return (0, qe.jsxs)("div", {
            className: Se()("FrontlinePlate", `Status-${le}`, `Leader-${ae||"None"}`),
            children: [(0, qe.jsx)(Xe, {}), (0, qe.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, qe.jsx)("span", {
                className: "FrontlineObjective",
                children: ee
              }), (0, qe.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, qe.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: je("frontlineHud:objective", {
                    point: ee,
                    friendly: Re,
                    enemy: ne
                  })
                }), (0, qe.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: je(ye[le])
                })]
              }), (0, qe.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(Me).padStart(3, "0"), (0, qe.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, qe.jsx)(ke, {
              segments: 24,
              lit: Ye
            })]
          })
        }
        if ("alert" === Qe[0]) {
          const [, ee, le, Me] = Qe;
          return (0, qe.jsxs)("div", {
            className: Se()("FrontlinePlate", "FrontlineAlert", `Tone-${Me}`),
            children: [(0, qe.jsx)(Xe, {}), (0, qe.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: je(Ie[ee])
            }), (0, qe.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: le
            })]
          })
        }
        return null
      })),
      be = (0, Me.memo)((function(ee) {
        let {
          view: Qe
        } = ee;
        const {
          t: je
        } = (0, Fe.F)(), le = (0, Me.useRef)(null), ae = function(ee, Qe) {
          const [je, le] = (0, Me.useState)(!1);
          return (0, Me.useLayoutEffect)((() => {
            const Qe = ee.current;
            if (!Qe) return;
            const je = document.querySelector(`.${Ge.g}`),
              Me = document.querySelector(`.${Ge.j}`),
              ae = () => {
                var ee;
                const ae = Qe.querySelector(".FrontlineTeamTrack"),
                  Re = (0, re.getRemInPx)(),
                  ne = Qe.getBoundingClientRect().width - 2 * (null !== (ee = null === ae || void 0 === ae ? void 0 : ae.getBoundingClientRect().width) && void 0 !== ee ? ee : 0),
                  Ye = window.innerWidth / 2,
                  oe = je ? je.getBoundingClientRect().right : 0,
                  Ke = Me ? Me.getBoundingClientRect().left : window.innerWidth,
                  ie = Math.min(Ye - oe, Ke - Ye) - Ge.d - ne / 2,
                  Ae = ie < 6 * Re,
                  we = Ae ? (window.innerWidth - ne) / 2 - Ge.d : ie;
                Qe.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(we,14*Re)))}px`), le(Ae)
              };
            ae();
            const Re = new ResizeObserver(ae);
            for (const ee of [Qe, je, Me]) ee && Re.observe(ee);
            return window.addEventListener("resize", ae), () => {
              Re.disconnect(), window.removeEventListener("resize", ae)
            }
          }), [ee, Qe]), je
        }(le, "scoreboard" === Qe.wire[0]);
        if ("scoreboard" !== Qe.wire[0]) return null;
        const [, Re, ne, Ye, oe, , Ke] = Qe.wire, ie = "Red" === Re ? "Blue" : "Red";
        return (0, qe.jsxs)("div", {
          className: Se()("FrontlineScoreboardContainer", {
            Below: ae
          }),
          children: [(0, qe.jsxs)("div", {
            ref: le,
            className: "FrontlineScoreboard",
            children: [(0, qe.jsx)(Xe, {}), (0, qe.jsx)(de, {
              team: Re,
              tickets: ne,
              goal: oe,
              side: "Friendly"
            }), (0, qe.jsx)("div", {
              className: "FrontlinePoints",
              children: Ke.map((ee => (0, qe.jsx)(We, {
                className: "FrontlinePoint",
                point: ee
              }, ee[0])))
            }), (0, qe.jsx)(de, {
              team: ie,
              tickets: Ye,
              goal: oe,
              side: "Enemy"
            })]
          }), (0, qe.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, qe.jsx)(Oe, {
              endsAt: Qe.endsAt
            }), (0, qe.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: je("frontlineHud:ticketGoal", {
                goal: oe
              })
            })]
          })]
        })
      }));

    function de(ee) {
      let {
        team: Qe,
        tickets: je,
        goal: le,
        side: Me
      } = ee;
      const {
        t: ae
      } = (0, Fe.F)(), Re = String(je).padStart(3, "0"), ne = Re.search(/[1-9]/), Ye = -1 === ne ? Re : Re.slice(0, ne), re = Math.min(20, Math.floor(je / le * 20));
      return (0, qe.jsxs)("div", {
        className: Se()("FrontlineTeamScore", Me, `Team-${Qe}`),
        children: [(0, qe.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, qe.jsx)("span", {
            className: "Lead",
            children: Ye
          }), -1 !== ne && Re.slice(ne)]
        }), (0, qe.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, qe.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: ae(Je[Qe])
          }), (0, qe.jsx)(ke, {
            segments: 20,
            lit: re
          })]
        })]
      })
    }

    function ke(ee) {
      let {
        segments: Qe,
        lit: je
      } = ee;
      return (0, qe.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Qe
        }, ((ee, Qe) => (0, qe.jsx)("i", {
          className: Se()({
            Lit: Qe < je
          })
        }, Qe)))
      })
    }

    function Oe(ee) {
      let {
        endsAt: Qe
      } = ee;
      const je = (0, te.h)(Qe);
      return (0, qe.jsx)("div", {
        className: Se()("FrontlineClock", {
          Urgent: je <= 60
        }),
        children: (0, te.d)(je)
      })
    }

    function Xe() {
      return (0, qe.jsxs)(qe.Fragment, {
        children: [(0, qe.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, qe.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var xe = je(43571);
    class Ee {
      constructor(ee) {
        this.hud = ee, this.points = new xe.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ee, Qe) {
        this.points.setRender(ee);
        const je = this.hud.getScoreboard().wire;
        if ("scoreboard" === je[0] && this.points.hasMarkers())
          for (const [le, , , , , , Me] of je[6]) Me && this.points.update(le, Me[0], Me[1] + 2.5, Me[2], Qe)
      }
    }
    var Ve = je(8450),
      ue = je(4386);
    const Ze = "frontlineRoundEndChanged";
    class De {
      constructor() {
        this.view = {
          wire: ["none"],
          key: 0,
          endsAt: 0
        }
      }
      getView() {
        return this.view
      }
      WK(ee) {
        const Qe = "roundEnd" === ee[0] ? performance.now() + ee[5] : 0;
        this.view = {
          wire: ee,
          key: this.view.key + 1,
          endsAt: Qe
        }, oe.i.iK(Ze, this.view, !0)
      }
    }
    var eQ = je(3665);
    const QQ = (0, Me.lazy)((() => (0, ue.c)(Promise.all([je.e(301), je.e(250)]).then((() => je(57566))), (ee => ee.FrontlineMvpLineup)))),
      jQ = [4800, 4e3, 3200],
      lQ = [1, 0, 2],
      MQ = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      aQ = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function RQ(ee) {
      let {
        controller: Qe
      } = ee;
      const je = (0, ge.f)(Ze, Qe.getView()),
        le = (0, te.f)(je.endsAt);
      return "roundEnd" !== je.wire[0] || 1e3 * le < -2e3 ? null : (0, qe.jsx)(nQ, {
        wire: je.wire,
        secondsLeft: Math.max(0, Math.ceil(le))
      }, je.key)
    }
    const nQ = (0, Me.memo)((function(ee) {
      let {
        wire: Qe,
        secondsLeft: je
      } = ee;
      const {
        t: ae
      } = (0, Fe.F)();
      (0, Me.useEffect)((() => (0, eQ.g)()), []);
      const [, Re, ne, Ye, re, , oe, Ke] = Qe, ie = (0, Me.useMemo)((() => lQ.filter((ee => ee < Ke.length))), [Ke]), Ae = (0, Me.useMemo)((() => ie.map((ee => {
        const [, , , , , Qe, je] = Ke[ee];
        return {
          cosmetics: le.map(((ee, je) => [ee, Qe[je]])),
          size: 0 === ee ? 1.15 : .85,
          heldGun: {
            name: je,
            aimed: 0 === ee
          },
          showAfterMs: jQ[ee]
        }
      }))), [Ke, ie]);
      return (0, qe.jsxs)("div", {
        className: Se()("FrontlineRoundEnd", `Result-${Re}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, qe.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, qe.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, qe.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, qe.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, qe.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (we = ae(MQ[Re]), /\p{Script=Arabic}/u.test(we) ? [we] : (0, Ve.d)(we)).map(((ee, Qe) => (0, qe.jsx)("span", {
              style: {
                "--letter": Qe
              },
              children: ee
            }, Qe)))]
          }), (0, qe.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [ne && "victory" === Re && (0, qe.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: ae("frontlineRoundEnd:comeback")
            }), (0, qe.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, qe.jsx)("b", {
                className: "Friendly",
                children: Ye
              }), " \u2013 ", (0, qe.jsx)("b", {
                className: "Enemy",
                children: re
              })]
            })]
          })]
        }), ie.length > 0 && (0, qe.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": ie.length
          },
          children: [(0, qe.jsx)(Me.Suspense, {
            fallback: null,
            children: (0, qe.jsx)(QQ, {
              className: "FrontlineRoundEndLineup",
              players: Ae
            })
          }), ie.map((ee => (0, qe.jsx)(YQ, {
            mvp: Ke[ee],
            place: ee
          }, ee)))]
        }), (0, qe.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: ae("frontlineRoundEnd:nextFront", {
            map: oe,
            seconds: String(je)
          })
        })]
      });
      var we
    }));

    function YQ(ee) {
      let {
        mvp: Qe,
        place: je
      } = ee;
      const {
        t: le
      } = (0, Fe.F)(), [Me, ae, Re, ne, Ye] = Qe, [re, oe] = le(function(ee, Qe) {
        return 1 === Qe && "damage" !== ee ? `frontlineRoundEnd:${ee}One` : `frontlineRoundEnd:${ee}`
      }(Re, ne), {
        name: "\0",
        count: ne.toLocaleString()
      }).split("\0");
      return (0, qe.jsxs)("div", {
        className: Se()("FrontlineMvpCard", `Place-${je+1}`, `Team-${ae}`),
        style: {
          "--revealMs": `${jQ[je]}ms`
        },
        children: [(0, qe.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, qe.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, qe.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: le(aQ[je])
        }), (0, qe.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [re, (0, qe.jsx)("span", {
            className: "FrontlineMvpName",
            children: Me
          }), oe]
        }), (0, qe.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Ye
        })]
      })
    }
    const rQ = function(ee, Qe, je, le) {
      let {
        localPlayerId: ne
      } = le;
      const Ye = new Ue,
        re = new De;
      let oe = null,
        Ke = null,
        ie = null,
        Ae = null,
        we = null,
        fe = [!1, !1];
      const Ne = () => {
        var ee, Qe;
        const [je, le] = fe;
        null === (ee = Ke) || void 0 === ee || ee.sG(!je), null === (Qe = ie) || void 0 === Qe || Qe.sG(!le)
      };
      return {
        onCreate: ee => {
          oe = ee, Ke = new ce(ee, ne), ie = new Re.d(ee, ne), Ae = new Ee(Ye), Ne(), we = (0, ae.T)((0, Me.createElement)(Me.Fragment, null, (0, Me.createElement)(He, {
            hud: Ye,
            crosshair: Ke,
            damage: ie,
            markers: Ae
          }), (0, Me.createElement)(RQ, {
            controller: re
          })))
        },
        onClose: () => {
          var ee, Qe, je, le;
          null === (ee = we) || void 0 === ee || ee(), null === (Qe = Ke) || void 0 === Qe || Qe.dispose(), Ke = null, null === (je = ie) || void 0 === je || je.dispose(), ie = null, null === (le = Ae) || void 0 === le || le.points.dispose(), Ae = null, oe = null
        },
        onAfterRender: (ee, Qe) => {
          var je, le, Me, ae, Re;
          null === (je = Ke) || void 0 === je || je.frame(ee, Qe.tanHalfFovY), null === (le = ie) || void 0 === le || le.frame(Qe.cameraHeading), null === (Me = Ae) || void 0 === Me || Me.frame(Qe, null !== (ae = null === (Re = oe) || void 0 === Re ? void 0 : Re.getPositionView(ne)) && void 0 !== ae ? ae : null)
        },
        onReceivedMessageFromServer: (ee, Qe) => {
          "frontlineHud" === ee ? Ye.WK(Qe) : "frontlineScoreboard" === ee ? Ye.receiveScoreboard(Qe) : "frontlineRoundEnd" === ee ? re.WK(Qe) : "frontlinePrefs" === ee && (fe = Qe, Ne())
        }
      }
    }
  },
  43569: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => ae
    });
    var le = je(69),
      Me = je(1515);
    const ae = (0, le.memo)((function(ee) {
      let {
        controller: Qe
      } = ee;
      return (0, Me.jsxs)("div", {
        className: "DamageFeedback",
        ref: Qe.bindElement,
        children: [(0, Me.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, Me.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, Me.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  43567: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ye
    });
    var le = je(3899),
      Me = je(28);
    const ae = "DamageFeedbackArcsShown",
      Re = .45,
      ne = .2;
    class Ye {
      constructor(ee, Qe) {
        let {
          arcs: je = !0,
          edgeGlow: le = !0,
          lowHealthShade: ae = !0,
          enabled: Re = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ee, this.localPlayerId = Qe, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Pa = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ee => {
          var Qe, je;
          this.clearHits(), this.root = ee, this.lowLayer = null !== (Qe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Qe ? Qe : null, this.arcLayer = null !== (je = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackArcs")) && void 0 !== je ? je : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: je,
          edgeGlow: le,
          lowHealthShade: ae
        }, this.enabled = Re, this.token = Me.i.subscribe("damagedByOtherPlayer", (ee => {
          let {
            direction: Qe,
            fa: je
          } = ee;
          this.onHurt(Qe, je)
        })), this.syncHealth(), this.showCustomDamage()
      }
      sG(ee) {
        ee !== this.enabled && (this.enabled = ee, this.showCustomDamage(), ee || this.clearHits(), this.showRoot())
      }
      frame(ee) {
        this.syncHealth(), this.cameraHeading = ee;
        for (const Qe of this.arcs) this.drawArcAngle(Qe)
      }
      dispose() {
        Me.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ae)
      }
      showCustomDamage() {
        document.body.classList.toggle(ae, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ee;
        const Qe = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          je = null !== (ee = null === Qe || void 0 === Qe ? void 0 : Qe.watchingId) && void 0 !== ee ? ee : null;
        je !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = je);
        const Me = (0, le.e)(Qe, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ae = (0, le.e)(Qe, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Re = (0, le.e)(Qe, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(Me, this.readHealth) && Object.is(ae, this.readShield) && Object.is(Re, this.readMaxHealth)) return;
        if (this.readHealth = Me, this.readShield = ae, this.readMaxHealth = Re, null === Me || void 0 === Me || !Re) return this.lastHealthPool = null, this.maxHealth = null, this.Pa = 1, this.dead = !1, void this.drawLow();
        const ne = Me + (null !== ae && void 0 !== ae ? ae : 0);
        if (null !== this.lastHealthPool && ne < this.lastHealthPool) {
          const ee = performance.now(),
            Qe = (this.lastHealthPool - ne) / Re;
          this.lastDrop = ee - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Qe,
            at: this.lastDrop.at
          } : {
            frac: Qe,
            at: ee
          }
        }
        this.dead = Me <= 0, this.dead && this.clearHits(), this.lastHealthPool = ne, this.maxHealth = Re, this.Pa = Me > 0 ? Me / Re : 1, this.drawLow()
      }
      onHurt(ee, Qe) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const je = Math.min(1, this.takeDamageFrac(Qe) / .3);
        null !== ee && this.parts.arcs && this.showArc(ee, je), this.parts.edgeGlow && this.flashEdge(null === ee ? null : ee - this.cameraHeading, .4 + .6 * je)
      }
      takeDamageFrac(ee) {
        if (void 0 !== ee && this.maxHealth) return ee / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Qe
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Qe
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ee = oe((Re - this.Pa) / .25),
          Qe = oe((ne - this.Pa) / .15000000000000002),
          je = this.Pa < Re;
        this.lowLayer.classList.toggle("Active", je), this.lowLayer.classList.toggle("Critical", this.Pa < ne), this.lowLayer.style.opacity = String(je ? .55 + .3 * ee + .15 * Qe : 0)
      }
      showArc(ee, Qe) {
        var je, le;
        if (!this.arcLayer) return;
        let Me = this.arcs.find((Qe => re(Qe.direction, ee) < .6));
        if (!Me) {
          const Qe = document.createElement("div");
          Qe.className = "DamageFeedbackArc", Qe.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Qe), Me = {
            element: Qe,
            direction: ee,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(Me)
        }
        Me.direction = ee, this.drawArcAngle(Me);
        const ae = Me.fade ? Number(getComputedStyle(Me.element).opacity) : 0;
        null === (je = Me.fade) || void 0 === je || je.cancel(), null === (le = Me.pop) || void 0 === le || le.cancel(), Me.element.style.opacity = "1";
        const Re = Me.element.animate([{
          opacity: ae
        }, {
          opacity: 1
        }], 144);
        Me.fade = Re, Me.pop = Me.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Qe
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const ne = Me;
        Re.onfinish = () => {
          if (ne.fade !== Re) return;
          const ee = ne.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ee.startTime = Re.startTime, ne.fade = ee, ee.onfinish = () => {
            ne.fade === ee && (ne.element.remove(), Ke(this.arcs, ne))
          }
        }
      }
      drawArcAngle(ee) {
        const Qe = ee.direction - this.cameraHeading;
        (null === ee.drawnAngle || Math.abs(Qe - ee.drawnAngle) > .005) && (ee.drawnAngle = Qe, ee.element.style.rotate = `${Qe}rad`)
      }
      flashEdge(ee, Qe) {
        var je, le, Me;
        if (!this.root) return;
        let ae = this.flashes.find((Qe => null === Qe.angle || null === ee ? Qe.angle === ee : re(Qe.angle, ee) < .5));
        if (!ae) {
          const Qe = document.createElement("div");
          Qe.className = "DamageFeedbackFlash";
          const je = Qe.appendChild(document.createElement("div"));
          je.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Qe, this.arcLayer), ae = {
            element: Qe,
            glow: je,
            angle: ee,
            level: 0,
            animation: null
          }, this.flashes.push(ae)
        }
        const Re = null === (je = ae.animation) || void 0 === je || null === (le = je.effect) || void 0 === le ? void 0 : le.getComputedTiming().progress,
          ne = null === Re || void 0 === Re ? 0 : ae.level * (1 - Re);
        ae.level = Math.min(1, Math.max(Qe, ne + .6 * Qe)), ae.angle = ee;
        const {
          x: Ye,
          y: oe,
          rx: ie,
          ry: Ae
        } = function(ee, Qe) {
          const je = window.innerWidth,
            le = window.innerHeight;
          if (null === ee) return {
            x: je / 2,
            y: le / 2,
            rx: 0,
            ry: 0
          };
          const Me = Math.sin(ee),
            ae = -Math.cos(ee),
            Re = je / 2 / Math.max(1e-6, Math.abs(Me)),
            ne = le / 2 / Math.max(1e-6, Math.abs(ae)),
            Ye = Math.min(Re, ne),
            re = Math.round(je / 2 + Me * Ye),
            oe = Math.round(le / 2 + ae * Ye),
            Ke = le / 100 * (.85 + .25 * Qe),
            ie = Re <= ne,
            Ae = Math.round((ie ? 30 : 74) * Ke),
            we = Math.round((ie ? 58 : 26) * Ke);
          return {
            x: re,
            y: oe,
            rx: Ae,
            ry: we
          }
        }(ee, ae.level), {
          style: we
        } = ae.glow;
        ae.glow.classList.toggle("Everywhere", null === ee), we.setProperty("--glowX", `${Ye}px`), we.setProperty("--glowY", `${oe}px`), we.setProperty("--glowRx", `${ie}px`), we.setProperty("--glowRy", `${Ae}px`), ae.element.style.transformOrigin = `${Ye}px ${oe}px`, null === (Me = ae.animation) || void 0 === Me || Me.cancel();
        const fe = ae.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ae.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ae.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ae.level
        });
        ae.animation = fe;
        const Ne = ae;
        fe.onfinish = () => {
          Ne.animation === fe && (Ne.element.remove(), Ke(this.flashes, Ne))
        }
      }
      clearHits() {
        for (const le of this.arcs) {
          var ee, Qe;
          null === (ee = le.fade) || void 0 === ee || ee.cancel(), le.fade = null, null === (Qe = le.pop) || void 0 === Qe || Qe.cancel(), le.element.remove()
        }
        this.arcs.length = 0;
        for (const le of this.flashes) {
          var je;
          null === (je = le.animation) || void 0 === je || je.cancel(), le.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function re(ee, Qe) {
      return Math.abs(Math.atan2(Math.sin(ee - Qe), Math.cos(ee - Qe)))
    }

    function oe(ee) {
      return Math.max(0, Math.min(1, ee))
    }

    function Ke(ee, Qe) {
      const je = ee.indexOf(Qe); - 1 !== je && ee.splice(je, 1)
    }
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
  8450: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Me
    });
    const le = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function Me(ee) {
      return null === le ? Array.from(ee) : Array.from(le.segment(ee), (ee => {
        let {
          segment: Qe
        } = ee;
        return Qe
      }))
    }
  },
  42391: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      e: () => ae
    });
    const le = new WeakMap;

    function Me(ee) {
      let Qe = le.get(ee);
      return Qe || (Qe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, le.set(ee, Qe)), Qe
    }

    function ae(ee, Qe) {
      const je = Me(ee);
      je.hidden !== Qe && (je.hidden = Qe, ee.hidden = Qe)
    }

    function Re(ee, Qe, je) {
      const le = Me(ee);
      le.x === Qe && le.y === je || (le.x = Qe, le.y = je, ee.style.translate = `${Qe}vw ${je}vh`)
    }
  },
  40862: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => le
    });
    const le = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);