export const id = 21;
export const ids = [21];
export const modules = {
  41984: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => Xe,
      h: () => Le,
      l: () => Ve,
      p: () => Re,
      q: () => de,
      r: () => He
    });
    var Me = Ne(38885),
      qe = Ne(4286),
      ye = Ne(4295),
      Ye = Ne(12690),
      te = Ne(1966),
      le = Ne(6700),
      se = Ne(64),
      Qe = Ne(80),
      xe = Ne(1411);

    function Re() {
      var ee;
      return (0, te.k)(qe.d, (0, qe.A)()), (0, xe.jsx)(xe.Fragment, {
        children: null === (ee = (0, qe.A)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function Le(ee) {
      var Pe;
      let {
        show: Ne
      } = ee;
      (0, te.k)(qe.d, (0, qe.A)());
      const le = null === (Pe = (0, qe.A)()) || void 0 === Pe ? void 0 : Pe.menu;
      return (0, se.useEffect)((() => {
        var ee;
        Ne || (null === le || void 0 === le || null === (ee = le.onClose) || void 0 === ee || ee.call(le), (0, ye.n)())
      }), [Ne, le]), (0, se.useEffect)((() => Ne ? (0, Ye.f)(ye.v, ye.e) : void 0), [Ne]), (0, xe.jsx)(Me.d, {
        showing: Ne,
        globallyUniqueKey: "clientGameMenu",
        children: null === le || void 0 === le ? void 0 : le.content
      })
    }
    const me = new Map;

    function he(ee) {
      let Pe = me.get(ee);
      return Pe || (Pe = new le.e, me.set(ee, Pe)), Pe
    }

    function ue(ee) {
      let {
        placement: Pe = "bottom"
      } = ee;
      const Ne = (0, se.useRef)(null);
      return (0, se.useLayoutEffect)((() => he(Pe).claim(Ne.current)), [Pe]), (0, xe.jsx)("div", {
        ref: Ne,
        id: `clientGameHud-${Pe}`,
        style: {
          display: "contents"
        }
      })
    }

    function He(ee) {
      return (0, le.h)(he(ee))
    }

    function Xe(ee) {
      let {
        children: Pe,
        placement: Ne = "bottom"
      } = ee;
      const Me = He(Ne);
      return Me ? (0, Qe.createPortal)(Pe, Me) : null
    }
    const de = new le.e;

    function Ve() {
      const ee = (0, le.h)(de);
      return (0, xe.jsx)("div", {
        className: "ClientGameTopCentre",
        style: null === ee ? void 0 : {
          "--top-hud-floor": `${ee}px`
        },
        children: (0, xe.jsx)(ue, {
          placement: "topCentre"
        })
      })
    }
  },
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  42034: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      D: () => Re,
      E: () => Ke,
      c: () => Xe,
      d: () => He,
      h: () => he,
      i: () => ue,
      j: () => le,
      k: () => se,
      m: () => Qe,
      q: () => xe,
      s: () => de,
      v: () => Ve,
      z: () => Fe
    });
    var Me = Ne(64),
      qe = Ne(5008),
      ye = Ne(4402),
      Ye = Ne(29),
      te = Ne(6684);
    const le = 8,
      se = "InGameHeaderContainer",
      Qe = "TopRightElements",
      xe = "TopRightAlerts";

    function Re(ee) {
      const [Pe] = (0, qe.d)(), [Ne, ye] = (0, Me.useState)(!1);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Pe = document.querySelector(`.${se}`),
          Ne = document.querySelector(`.${Qe}`),
          Me = () => {
            const Me = ee.getBoundingClientRect(),
              qe = Pe ? Pe.getBoundingClientRect().right : 0,
              Ye = Ne ? Ne.getBoundingClientRect().left : window.innerWidth,
              te = Me.left < qe + le,
              se = Me.right > Ye - le;
            ye(te || se)
          };
        Me();
        const qe = new ResizeObserver(Me);
        return qe.observe(ee), Pe && qe.observe(Pe), Ne && qe.observe(Ne), () => {
          qe.disconnect()
        }
      }), [ee, Pe]), Ne
    }
    const Le = `.InGameUi .${se}`,
      me = [Le, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      he = `.InGameUi .${Qe}`,
      ue = `${he} .${te.b}`,
      He = "cornerPushed",
      Xe = 1e3;

    function de(ee, Pe, Ne) {
      for (const Me of Ne) Pe.includes(Me) || ee.observe(Me);
      for (const Me of Pe) Ne.includes(Me) || ee.unobserve(Me);
      return Ne
    }

    function Ve(ee, Pe) {
      return Se(ee).some((ee => Ze(ee, Pe)))
    }

    function Fe(ee, Pe) {
      return Se(ee).some((ee => {
        var Ne;
        return ee.getBoundingClientRect().bottom > Pe.top && 0 !== (null === (Ne = ee.closest(`.${te.j}-exit`)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().height) && Ze(ee, Pe)
      }))
    }

    function Se(ee) {
      return Array.from(ee.querySelectorAll(`:scope > .${te.j} .NotificationToast`))
    }

    function Ze(ee, Pe) {
      const Ne = ee.getBoundingClientRect(),
        Me = new DOMMatrixReadOnly(getComputedStyle(ee).transform).m41;
      return Ne.width > 0 && Pe.left < Ne.right - Me + le && Pe.right > Ne.left - Me - le
    }
    const je = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function Ke(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [te, se] = (0, Me.useState)(je), Qe = (0, Me.useRef)(null);
      return (0, Me.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = new ResizeObserver((() => {
          Se()
        }));
        Me.observe(ee), Pe && Pe !== ee && Me.observe(Pe);
        let te = [],
          Re = null;

        function He(ee, Pe, Ne) {
          se((Me => Me.top === ee && Me.bottom === Pe && Me.belowToasts === Ne ? Me : {
            top: ee,
            bottom: Pe,
            belowToasts: Ne
          }))
        }

        function Fe(ee) {
          var Ne, Me;
          const qe = null !== (Ne = null === Pe || void 0 === Pe || null === (Me = Pe.offsetParent) || void 0 === Me ? void 0 : Me.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          return Math.ceil(ee + le / 2) - Math.round(qe)
        }

        function Se() {
          var Pe;
          const ye = ee.getBoundingClientRect(),
            Ye = Math.ceil(ye.bottom),
            se = function() {
              var ee, Pe;
              const Ne = me.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              Re = qe ? document.querySelector(ue) : null;
              const ye = null === (ee = Re) || void 0 === ee ? void 0 : ee.closest(he),
                Ye = null === (Pe = Re) || void 0 === Pe ? void 0 : Pe.closest(`.${xe}`);
              return te = de(Me, te, Re && ye && Ye ? [...Ne, Re, ye, Ye] : Ne), Ne
            }(),
            Qe = function(ee) {
              if (!Re) return null;
              const Pe = Re.getBoundingClientRect();
              return Pe.height <= 0 ? null : Ve(Re, ee) ? Fe(Pe.bottom) : null
            }(ye),
            Xe = se.filter((ee => {
              const Pe = ee.getBoundingClientRect();
              return Pe.width > 0 && Pe.height > 0 && ye.left < Pe.right + le && ye.right > Pe.left - le
            }));
          if (0 === Xe.length && !Ne) return void He(null, Ye, Qe);
          const Se = se.find((ee => ee.matches(Le)));
          He(Fe(Math.max(null !== (Pe = null === Se || void 0 === Se ? void 0 : Se.getBoundingClientRect().bottom) && void 0 !== Pe ? Pe : 0, ...Xe.map((ee => ee.getBoundingClientRect().bottom)))), Ye, Qe)
        }
        Qe.current = Se;
        const Ze = setInterval(Se, Xe);
        Se(), window.addEventListener("resize", Se);
        const je = (0, Ye.m)(ye.f, Se);
        return () => {
          Qe.current = null, Me.disconnect(), clearInterval(Ze), window.removeEventListener("resize", Se), je()
        }
      }), [ee, Pe, Ne, qe]), (0, Me.useLayoutEffect)((() => {
        var ee;
        null === (ee = Qe.current) || void 0 === ee || ee.call(Qe)
      }), [te.top, te.belowToasts]), te
    }
  },
  42015: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      g: () => qe,
      j: () => ye
    });
    var Me = Ne(64);

    function qe(ee) {
      return te(ee, le)
    }

    function ye(ee) {
      return te(ee, se)
    }

    function Ye(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function te(ee, Pe) {
      const [, Ne] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        if (0 === ee) return;
        const Me = window.setInterval((() => {
          const Me = Pe(ee);
          Ne((Pe => (null === Pe || void 0 === Pe ? void 0 : Pe.endsAt) === ee && Pe.value === Me ? Pe : {
            endsAt: ee,
            value: Me
          }))
        }), 250);
        return () => {
          window.clearInterval(Me)
        }
      }), [ee, Pe]), Pe(ee)
    }

    function le(ee) {
      return (ee - performance.now()) / 1e3
    }

    function se(ee) {
      return Math.max(0, Math.ceil(le(ee)))
    }
  },
  42049: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => qe
    });
    const Me = [{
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

    function qe(ee, Pe, Ne) {
      const qe = Math.abs(ee - Pe),
        ye = Date.now() - Ne;
      for (const Ye of Me)
        if (ee < Ye.maxDist) return qe >= Ye.hardUpdateDist || ye > Ye.timeBetweenSoftChecks && qe >= Ye.softUpdateDist;
      return !1
    }
  },
  12690: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye,
      f: () => qe
    });
    let Me = null;
    const qe = function(ee) {
        const Pe = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Me = Pe, () => {
          Me === Pe && (Me = null)
        }
      },
      ye = () => {
        var ee;
        return null !== (ee = Me) && void 0 !== ee && ee.canCycle() ? Me.cycle : null
      }
  },
  66257: (ee, Pe, Ne) => {
    function Me(ee, Pe, Ne) {
      var Me;
      const {
        width: qe,
        height: ye
      } = Ne, Ye = null !== (Me = ee.text) && void 0 !== Me ? Me : ee, te = (Ye.x / 100 - .5) * qe, le = (Ye.y / 100 - .5) * ye, se = qe / 2 - Pe.x;
      if (null !== ee.text && Math.abs(te) <= se && le >= Pe.top - ye / 2 && le <= ye / 2 - Pe.bottom) return {
        x: Ye.x,
        y: Ye.y
      };
      const Qe = Math.min(0 === te ? 1 / 0 : se / Math.abs(te), le > 0 ? (ye / 2 - Pe.bottom) / le : le < 0 ? (Pe.top - ye / 2) / le : 1 / 0);
      return !Number.isFinite(Qe) || Qe < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + te * Qe / qe * 100,
        y: 50 + le * Qe / ye * 100
      }
    }
    Ne.d(Pe, {
      b: () => Me
    })
  },
  65923: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    const Me = 1e3;

    function qe(ee, Pe) {
      const Ne = performance.now() + ee;
      return 0 !== Pe && Math.abs(Ne - Pe) < Me ? Pe : Ne
    }
  },
  66255: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => le
    });
    var Me = Ne(42049),
      qe = Ne(1535),
      ye = Ne(1590),
      Ye = Ne(66031),
      te = Ne(66257);
    class le {
      constructor(ee, Pe) {
        var Ne;
        this.classes = ee, this.distanceKey = Pe, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.DL = !1, this.cX = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.cX), null === (Ne = window.visualViewport) || void 0 === Ne || Ne.addEventListener("resize", this.cX)
      }
      bindMarker(ee) {
        const Pe = this.refs.get(ee);
        if (Pe) return Pe;
        const Ne = Pe => {
          var Me;
          null === (Me = this.markers.get(ee)) || void 0 === Me || Me.stopObserving(), this.markers.delete(ee), Pe && !this.DL ? (this.markers.set(ee, this.mount(Pe)), this.refs.set(ee, Ne)) : this.refs.delete(ee)
        };
        return this.refs.set(ee, Ne), Ne
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(ee) {
        this.render = ee
      }
      update(ee, Pe, Ne, Me, qe) {
        const ye = this.markers.get(ee);
        ye && (ye.target ??= [0, 0, 0], ye.target[0] = Pe, ye.target[1] = Ne, ye.target[2] = Me, this.place(ye), this.Yq(ye, qe && Math.hypot(Pe - qe[0], Ne - qe[1], Me - qe[2])))
      }
      toggleClass(ee, Pe, Ne) {
        var Me;
        null === (Me = this.markers.get(ee)) || void 0 === Me || Me.root.classList.toggle(Pe, Ne)
      }
      dispose() {
        var ee;
        this.DL = !0, window.removeEventListener("resize", this.cX), null === (ee = window.visualViewport) || void 0 === ee || ee.removeEventListener("resize", this.cX);
        for (const Pe of this.markers.values()) Pe.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(ee) {
        const {
          render: Pe,
          viewport: Ne
        } = this;
        if (!Pe || !ee.target) return;
        const Me = (50 - Pe.screenBandPct.y) / 100 * Ne.height,
          qe = {
            x: ee.halfSize.width + 8,
            top: ee.halfSize.height + 8,
            bottom: ee.halfSize.height + ee.labelsBelow + Me
          },
          ye = Pe.projectWorldPosToViewport(ee.target),
          le = null !== ye && void 0 !== ye ? ye : Pe.projectWorldPosToScreenPos(ee.target),
          se = (0, te.b)({
            x: le.x,
            y: le.y,
            text: ye
          }, qe, Ne);
        (0, Ye.d)(ee.root, Math.round(100 * se.x) / 100, Math.round(100 * se.y) / 100)
      }
      Yq(ee, Pe) {
        if (null === Pe) return void(null !== ee.metres && (ee.metres = null, ee.distance.textContent = ""));
        const Ne = Date.now();
        (null === ee.metres || (0, Me.e)(Pe, ee.metres, ee.metresShownAt)) && (ee.metres = Math.round(Pe), ee.metresShownAt = Ne, ee.distance.textContent = (0, qe.z)(ye.h.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(ee.metres)
        }))
      }
      mount(ee) {
        const Pe = {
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
          Ne = ee.querySelector(`.${this.classes.labels}`),
          Me = new ResizeObserver((() => {
            Pe.halfSize = {
              width: Math.max(ee.offsetWidth, Ne.offsetWidth) / 2,
              height: ee.offsetHeight / 2
            }, Pe.labelsBelow = Ne.offsetTop + Ne.offsetHeight - ee.offsetHeight, this.place(Pe)
          }));
        return Me.observe(ee, {
          box: "border-box"
        }), Me.observe(Ne, {
          box: "border-box"
        }), Pe.stopObserving = () => {
          Me.disconnect()
        }, Pe
      }
    }
  },
  66236: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => sP
    });
    const Me = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var qe = Ne(64),
      ye = Ne(4286),
      Ye = Ne(66241),
      te = Ne(9731),
      le = Ne(42023),
      se = Ne(2398),
      Qe = Ne(29);
    const xe = {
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
    const Re = 32;

    function Le(ee, Pe, Ne, Me) {
      return {
        tag: "line",
        attrs: {
          x1: ee,
          y1: Pe,
          x2: Ne,
          y2: Me,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function me(ee) {
      return {
        tag: "circle",
        attrs: {
          cx: Re,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Re,
          r: ee,
          class: "Fill"
        }
      }
    }

    function he(ee, Pe) {
      return {
        tag: "path",
        attrs: {
          d: ee,
          "stroke-width": Pe
        }
      }
    }

    function ue(ee, Pe, Ne) {
      return {
        tag: "circle",
        attrs: {
          cx: Re,
          cy: Re,
          r: ee,
          "stroke-width": Pe,
          class: Ne
        }
      }
    }

    function He(ee, Pe, Ne) {
      return {
        tag: "text",
        attrs: {
          x: ee,
          y: Pe,
          class: "Fill Label"
        },
        text: Ne
      }
    }
    const Xe = {
      pistol: ee => [Le(Re, Re - ee - 5, Re, Re - ee), Le(Re - ee - 5, Re, Re - ee, Re), Le(Re + ee, Re, Re + ee + 5, Re), me(1.4)],
      rifle: ee => [Le(Re, Re - ee - 8, Re, Re - ee), Le(Re, Re + ee, Re, Re + ee + 8), Le(Re - ee - 8, Re, Re - ee, Re), Le(Re + ee, Re, Re + ee + 8, Re), me(1)],
      smg: ee => {
        const Pe = Math.PI / 2,
          Ne = [];
        for (let Ye = 0; Ye < 4; Ye++) Ne.push((qe = Ye * Pe + .35, ye = (Ye + 1) * Pe - .35, he(`M${Re+(Me=6+ee)*Math.cos(qe)} ${Re+Me*Math.sin(qe)} A${Me} ${Me} 0 0 1 ${Re+Me*Math.cos(ye)} ${Re+Me*Math.sin(ye)}`, 2)));
        var Me, qe, ye;
        return [...Ne, me(1.4)]
      },
      shotgun: ee => [ue(ee, 3, "Ring Outline"), ue(ee, 1.5, "Ring")],
      marksman: ee => [he(`M${26-ee/2} ${39+ee/2} L32 33 L${38+ee/2} ${39+ee/2}`, 2), Le(14 - ee, Re, 24 - ee, Re, 1.5), Le(40 + ee, Re, 50 + ee, Re, 1.5), Le(14 - ee, 30, 14 - ee, 34, 1.5), Le(50 + ee, 30, 50 + ee, 34, 1.5)],
      machineGun: ee => {
        const Pe = 10 + ee,
          Ne = [];
        for (const [Me, qe] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Ne.push(he(`M${Re+Me*Pe} ${Re+qe*(Pe-5)} L${Re+Me*Pe} ${Re+qe*Pe} L${Re+Me*(Pe-5)} ${Re+qe*Pe}`, 2));
        return [...Ne, Le(Re, 28, Re, 36, 1.5), Le(28, Re, 36, Re, 1.5)]
      },
      launcher: () => [Le(14, 30, 50, 30, 1.5), Le(Re, 24, Re, 52, 1.5), Le(28, 38, 36, 38, 1.5), Le(29, 44, 35, 44, 1.5), Le(30, 50, 34, 50, 1.5), He(38, 40, "100"), He(37, 46, "200"), me(1.4, 30)],
      melee: () => [he("M32 26 L38 32 L32 38 L26 32 Z", 1.5), me(1.2)],
      throwable: () => [me(1.6)]
    };

    function de(ee) {
      let {
        tag: Pe,
        attrs: Ne,
        text: Me
      } = ee, qe = `<${Pe}`;
      for (const [ye, Ye] of Object.entries(Ne)) qe += ` ${ye}="${Ye}"`;
      return void 0 === Me ? `${qe}/>` : `${qe}>${Me}</${Pe}>`
    }
    class Ve {
      constructor(ee, Pe) {
        this.api = ee, this.localPlayerId = Pe, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ee => {
          this.element = ee, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ee && !this.enabled && (ee.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, se.getRemInPx)()))
        }, this.tokens = [Qe.l.subscribe("aimingOverlay", (ee => {
          this.sniperOverlay = "sniper" === ee
        })), Qe.l.subscribe("mouseState", (ee => {
          let {
            isDown: Pe
          } = ee;
          this.mouseDown = Pe
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      bZ(ee) {
        ee !== this.enabled && (this.enabled = ee, this.drawnVisible = null, ee || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ee, Pe) {
        var Ne, Me;
        if (!this.enabled) return;
        const {
          api: qe
        } = this, ye = qe.isAlive(this.localPlayerId) && null !== (Ne = null === (Me = qe.yE(this.localPlayerId)) || void 0 === Me ? void 0 : Me.name) && void 0 !== Ne ? Ne : null, Ye = (te = ye) && xe[te] || null;
        var te;
        if (this.setOwnsCrosshair(null !== Ye), !this.element) return;
        const le = qe.getHeldGunInaccuracy(),
          se = null !== le,
          Qe = null !== Ye && !this.sniperOverlay && qe.isCrosshairShown();
        if (Qe !== this.drawnVisible && (this.drawnVisible = Qe, this.element.style.display = Qe ? "block" : "none"), !Qe) return;
        const Re = se ? function(ee) {
            return "launcher" === ee || "melee" === ee || "throwable" === ee ? "none" : "shotgun" === ee ? "cone" : "offset"
          }(Ye) : "none",
          Le = null !== le && void 0 !== le ? le : 0;
        "cone" === Re ? this.drawCone(Ye, this.coneRadiusVh(Le, Pe) * this.gapPerVh, ee) : (this.coneDrawn = !1, this.draw(Ye, "none" === Re ? 2 : this.offsetGap(Le)));
        const me = !se && this.mouseDown;
        me !== this.drawnPressed && (this.drawnPressed = me, this.element.classList.toggle("Pressed", me))
      }
      dispose() {
        for (const ee of this.tokens) Qe.l.unsubscribe(ee);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ee, Pe) {
        var Ne, Me;
        ee !== this.drawnFamily ? (this.drawnFamily = ee, this.drawnGap = Pe, this.element.innerHTML = function(ee, Pe) {
          return `<svg viewBox="0 0 64 64">${Xe[ee](Pe).map(de).join("")}</svg>`
        }(ee, Pe), this.shapes = Array.from(null !== (Ne = null === (Me = this.element.firstElementChild) || void 0 === Me ? void 0 : Me.children) && void 0 !== Ne ? Ne : [])) : Pe !== this.drawnGap && (this.drawnGap = Pe, function(ee, Pe, Ne) {
          const Me = Xe[Pe](Ne);
          for (let qe = 0; qe < Me.length; qe++)
            for (const [Pe, Ne] of Object.entries(Me[qe].attrs)) {
              const Me = String(Ne);
              ee[qe].getAttribute(Pe) !== Me && ee[qe].setAttribute(Pe, Me)
            }
        }(this.shapes, ee, Pe))
      }
      drawCone(ee, Pe, Ne) {
        ee === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Pe - this.shownRadius) * (1 - Math.exp(-Ne / 80)) : this.shownRadius = Pe, this.coneDrawn = !0, this.draw(ee, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ee, Pe) {
        if (!(Pe > 0)) return 1;
        const Ne = ee * te.l / 2;
        return Math.max(50 * Math.tan(Ne) / Pe, 1)
      }
      offsetGap(ee) {
        const Pe = 2 + ((0, le.h)(ee) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Pe) / 2)
      }
      setOwnsCrosshair(ee) {
        ee !== this.ownsCrosshair && (this.ownsCrosshair = ee, document.body.classList.toggle("FrontlineCustomCrosshair", ee))
      }
    }
    var Fe = Ne(1373),
      Se = Ne.n(Fe),
      Ze = Ne(41984),
      je = Ne(42034),
      Ke = Ne(1535),
      ze = Ne(1966),
      We = Ne(42015),
      ke = Ne(66246),
      De = Ne(65923);
    const Je = "frontlineHudChanged",
      ve = "frontlineScoreboardChanged";
    class pe {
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
      qR(ee) {
        this.wire = ee, Qe.l.Dx(Je, ee, !0)
      }
      receiveScoreboard(ee) {
        const Pe = "scoreboard" === ee[0] ? (0, De.b)(ee[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ee,
          endsAt: Pe
        }, Qe.l.Dx(ve, this.scoreboard, !0)
      }
    }
    var Ae = Ne(1411);
    const ne = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Ue(ee) {
      let {
        className: Pe,
        point: Ne
      } = ee;
      const [Me, qe, ye, Ye, te, le] = Ne;
      return (0, Ae.jsxs)("div", {
        className: Se()(Pe, `Owner-${qe||"None"}`, `Leader-${Ye||"None"}`, {
          Contested: te,
          Here: le
        }),
        children: [(0, Ae.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Me
        }), (0, Ae.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${ye}%`
          }
        })]
      })
    }
    const we = (0, qe.memo)((function(ee) {
        let {
          points: Pe,
          markers: Ne
        } = ee;
        const {
          t: Me
        } = (0, Ke.D)();
        return Pe ? (0, Ae.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Pe.map((ee => {
            const [Pe, , , , , , , qe] = ee;
            return (0, Ae.jsxs)("div", {
              ref: Ne.points.bindMarker(Pe),
              className: "FrontlinePointMarker",
              children: [(0, Ae.jsx)(Ue, {
                className: "FrontlinePointMarkerTile",
                point: ee
              }), (0, Ae.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [qe && (0, Ae.jsx)("span", {
                  className: Se()("FrontlinePointMarkerHomeTurf", `Team-${qe}`),
                  children: Me("frontlineHud:homeTurf", {
                    team: Me(ne[qe])
                  })
                }), (0, Ae.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Pe)
          }))
        }) : null
      })),
      Ee = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Te = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function oe(ee) {
      let {
        hud: Pe,
        crosshair: Ne,
        damage: Me,
        markers: qe
      } = ee;
      const ye = (0, ze.k)(Je, Pe.getWire()),
        Ye = (0, ze.k)(ve, Pe.getScoreboard());
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)(ke.d, {
          controller: Me
        }), (0, Ae.jsx)(we, {
          points: "scoreboard" === Ye.wire[0] ? Ye.wire[6] : null,
          markers: qe
        }), (0, Ae.jsx)(Ge, {
          view: Ye
        }), (0, Ae.jsx)("div", {
          className: "FrontlineReticle",
          ref: Ne.bindElement
        }), (0, Ae.jsx)(Ze.f, {
          children: (0, Ae.jsx)(ge, {
            wire: ye
          })
        })]
      })
    }
    const ge = (0, qe.memo)((function(ee) {
        let {
          wire: Pe
        } = ee;
        const {
          t: Ne
        } = (0, Ke.D)();
        if ("capture" === Pe[0]) {
          const [, ee, Me, qe, ye, Ye, te] = Pe, le = Math.round(qe / 100 * 24);
          return (0, Ae.jsxs)("div", {
            className: Se()("FrontlinePlate", `Status-${Me}`, `Leader-${ye||"None"}`),
            children: [(0, Ae.jsx)(fe, {}), (0, Ae.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Ae.jsx)("span", {
                className: "FrontlineObjective",
                children: ee
              }), (0, Ae.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Ae.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Ne("frontlineHud:objective", {
                    point: ee,
                    friendly: Ye,
                    enemy: te
                  })
                }), (0, Ae.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Ne(Ee[Me])
                })]
              }), (0, Ae.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(qe).padStart(3, "0"), (0, Ae.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Ae.jsx)(Be, {
              segments: 24,
              lit: le
            })]
          })
        }
        if ("alert" === Pe[0]) {
          const [, ee, Me, qe] = Pe;
          return (0, Ae.jsxs)("div", {
            className: Se()("FrontlinePlate", "FrontlineAlert", `Tone-${qe}`),
            children: [(0, Ae.jsx)(fe, {}), (0, Ae.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ne(Te[ee])
            }), (0, Ae.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Me
            })]
          })
        }
        return null
      })),
      Ge = (0, qe.memo)((function(ee) {
        let {
          view: Pe
        } = ee;
        const {
          t: Ne
        } = (0, Ke.D)(), Me = (0, qe.useRef)(null), ye = function(ee, Pe) {
          const [Ne, Me] = (0, qe.useState)(!1);
          return (0, qe.useLayoutEffect)((() => {
            const Pe = ee.current;
            if (!Pe) return;
            const Ne = document.querySelector(`.${je.k}`),
              qe = document.querySelector(`.${je.m}`),
              ye = () => {
                var ee;
                const ye = Pe.querySelector(".FrontlineTeamTrack"),
                  Ye = (0, se.getRemInPx)(),
                  te = Pe.getBoundingClientRect().width - 2 * (null !== (ee = null === ye || void 0 === ye ? void 0 : ye.getBoundingClientRect().width) && void 0 !== ee ? ee : 0),
                  le = window.innerWidth / 2,
                  Qe = Ne ? Ne.getBoundingClientRect().right : 0,
                  xe = qe ? qe.getBoundingClientRect().left : window.innerWidth,
                  Re = Math.min(le - Qe, xe - le) - je.j - te / 2,
                  Le = Re < 6 * Ye,
                  me = Le ? (window.innerWidth - te) / 2 - je.j : Re;
                Pe.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(me,14*Ye)))}px`), Me(Le)
              };
            ye();
            const Ye = new ResizeObserver(ye);
            for (const ee of [Pe, Ne, qe]) ee && Ye.observe(ee);
            return window.addEventListener("resize", ye), () => {
              Ye.disconnect(), window.removeEventListener("resize", ye)
            }
          }), [ee, Pe]), Ne
        }(Me, "scoreboard" === Pe.wire[0]);
        if ("scoreboard" !== Pe.wire[0]) return null;
        const [, Ye, te, le, Qe, , xe] = Pe.wire, Re = "Red" === Ye ? "Blue" : "Red";
        return (0, Ae.jsxs)("div", {
          className: Se()("FrontlineScoreboardContainer", {
            Below: ye
          }),
          children: [(0, Ae.jsxs)("div", {
            ref: Me,
            className: "FrontlineScoreboard",
            children: [(0, Ae.jsx)(fe, {}), (0, Ae.jsx)(re, {
              team: Ye,
              tickets: te,
              goal: Qe,
              side: "Friendly"
            }), (0, Ae.jsx)("div", {
              className: "FrontlinePoints",
              children: xe.map((ee => (0, Ae.jsx)(Ue, {
                className: "FrontlinePoint",
                point: ee
              }, ee[0])))
            }), (0, Ae.jsx)(re, {
              team: Re,
              tickets: le,
              goal: Qe,
              side: "Enemy"
            })]
          }), (0, Ae.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Ae.jsx)(Ce, {
              endsAt: Pe.endsAt
            }), (0, Ae.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Ne("frontlineHud:ticketGoal", {
                goal: Qe
              })
            })]
          })]
        })
      }));

    function re(ee) {
      let {
        team: Pe,
        tickets: Ne,
        goal: Me,
        side: qe
      } = ee;
      const {
        t: ye
      } = (0, Ke.D)(), Ye = String(Ne).padStart(3, "0"), te = Ye.search(/[1-9]/), le = -1 === te ? Ye : Ye.slice(0, te), se = Math.min(20, Math.floor(Ne / Me * 20));
      return (0, Ae.jsxs)("div", {
        className: Se()("FrontlineTeamScore", qe, `Team-${Pe}`),
        children: [(0, Ae.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Ae.jsx)("span", {
            className: "Lead",
            children: le
          }), -1 !== te && Ye.slice(te)]
        }), (0, Ae.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Ae.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: ye(ne[Pe])
          }), (0, Ae.jsx)(Be, {
            segments: 20,
            lit: se
          })]
        })]
      })
    }

    function Be(ee) {
      let {
        segments: Pe,
        lit: Ne
      } = ee;
      return (0, Ae.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Pe
        }, ((ee, Pe) => (0, Ae.jsx)("i", {
          className: Se()({
            Lit: Pe < Ne
          })
        }, Pe)))
      })
    }

    function Ce(ee) {
      let {
        endsAt: Pe
      } = ee;
      const Ne = (0, We.j)(Pe);
      return (0, Ae.jsx)("div", {
        className: Se()("FrontlineClock", {
          Urgent: Ne <= 60
        }),
        children: (0, We.d)(Ne)
      })
    }

    function fe() {
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ae.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Ie = Ne(66255);
    class ie {
      constructor(ee) {
        this.hud = ee, this.points = new Ie.e({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ee, Pe) {
        this.points.setRender(ee);
        const Ne = this.hud.getScoreboard().wire;
        if ("scoreboard" === Ne[0] && this.points.hasMarkers())
          for (const [Me, , , , , , qe] of Ne[6]) qe && this.points.update(Me, qe[0], qe[1] + 2.5, qe[2], Pe)
      }
    }
    var Oe = Ne(9531),
      ce = Ne(4915);
    const ae = "frontlineRoundEndChanged";
    class be {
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
      qR(ee) {
        const Pe = "roundEnd" === ee[0] ? performance.now() + ee[5] : 0;
        this.view = {
          wire: ee,
          key: this.view.key + 1,
          endsAt: Pe
        }, Qe.l.Dx(ae, this.view, !0)
      }
    }
    var eP = Ne(4017);
    const PP = (0, qe.lazy)((() => (0, ce.c)(Promise.all([Ne.e(328), Ne.e(300)]).then((() => Ne(68517))), (ee => ee.FrontlineMvpLineup)))),
      NP = [4800, 4e3, 3200],
      MP = [1, 0, 2],
      qP = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      yP = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function YP(ee) {
      let {
        controller: Pe
      } = ee;
      const Ne = (0, ze.k)(ae, Pe.getView()),
        Me = (0, We.g)(Ne.endsAt);
      return "roundEnd" !== Ne.wire[0] || 1e3 * Me < -2e3 ? null : (0, Ae.jsx)(tP, {
        wire: Ne.wire,
        secondsLeft: Math.max(0, Math.ceil(Me))
      }, Ne.key)
    }
    const tP = (0, qe.memo)((function(ee) {
      let {
        wire: Pe,
        secondsLeft: Ne
      } = ee;
      const {
        t: ye
      } = (0, Ke.D)();
      (0, qe.useEffect)((() => (0, eP.f)()), []);
      const [, Ye, te, le, se, , Qe, xe] = Pe, Re = (0, qe.useMemo)((() => MP.filter((ee => ee < xe.length))), [xe]), Le = (0, qe.useMemo)((() => Re.map((ee => {
        const [, , , , , Pe, Ne] = xe[ee];
        return {
          cosmetics: Me.map(((ee, Ne) => [ee, Pe[Ne]])),
          size: 0 === ee ? 1.15 : .85,
          heldGun: {
            name: Ne,
            aimed: 0 === ee
          },
          showAfterMs: NP[ee]
        }
      }))), [xe, Re]);
      return (0, Ae.jsxs)("div", {
        className: Se()("FrontlineRoundEnd", `Result-${Ye}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Ae.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Ae.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Ae.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Ae.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Ae.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (me = ye(qP[Ye]), /\p{Script=Arabic}/u.test(me) ? [me] : (0, Oe.b)(me)).map(((ee, Pe) => (0, Ae.jsx)("span", {
              style: {
                "--letter": Pe
              },
              children: ee
            }, Pe)))]
          }), (0, Ae.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [te && "victory" === Ye && (0, Ae.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: ye("frontlineRoundEnd:comeback")
            }), (0, Ae.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Ae.jsx)("b", {
                className: "Friendly",
                children: le
              }), " \u2013 ", (0, Ae.jsx)("b", {
                className: "Enemy",
                children: se
              })]
            })]
          })]
        }), Re.length > 0 && (0, Ae.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": Re.length
          },
          children: [(0, Ae.jsx)(qe.Suspense, {
            fallback: null,
            children: (0, Ae.jsx)(PP, {
              className: "FrontlineRoundEndLineup",
              players: Le
            })
          }), Re.map((ee => (0, Ae.jsx)(lP, {
            mvp: xe[ee],
            place: ee
          }, ee)))]
        }), (0, Ae.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: ye("frontlineRoundEnd:nextFront", {
            map: Qe,
            seconds: String(Ne)
          })
        })]
      });
      var me
    }));

    function lP(ee) {
      let {
        mvp: Pe,
        place: Ne
      } = ee;
      const {
        t: Me
      } = (0, Ke.D)(), [qe, ye, Ye, te, le] = Pe, [se, Qe] = Me(function(ee, Pe) {
        return 1 === Pe && "damage" !== ee ? `frontlineRoundEnd:${ee}One` : `frontlineRoundEnd:${ee}`
      }(Ye, te), {
        name: "\0",
        count: te.toLocaleString()
      }).split("\0");
      return (0, Ae.jsxs)("div", {
        className: Se()("FrontlineMvpCard", `Place-${Ne+1}`, `Team-${ye}`),
        style: {
          "--revealMs": `${NP[Ne]}ms`
        },
        children: [(0, Ae.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ae.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Ae.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Me(yP[Ne])
        }), (0, Ae.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [se, (0, Ae.jsx)("span", {
            className: "FrontlineMvpName",
            children: qe
          }), Qe]
        }), (0, Ae.jsx)("div", {
          className: "FrontlineMvpKit",
          children: le
        })]
      })
    }
    const sP = function(ee, Pe, Ne, Me) {
      let {
        localPlayerId: te
      } = Me;
      const le = new pe,
        se = new be;
      let Qe = null,
        xe = null,
        Re = null,
        Le = null,
        me = null,
        he = [!1, !1];
      const ue = () => {
        var ee, Pe;
        const [Ne, Me] = he;
        null === (ee = xe) || void 0 === ee || ee.bZ(!Ne), null === (Pe = Re) || void 0 === Pe || Pe.bZ(!Me)
      };
      return {
        onCreate: ee => {
          Qe = ee, xe = new Ve(ee, te), Re = new Ye.b(ee, te), Le = new ie(le), ue(), me = (0, ye.P)((0, qe.createElement)(qe.Fragment, null, (0, qe.createElement)(oe, {
            hud: le,
            crosshair: xe,
            damage: Re,
            markers: Le
          }), (0, qe.createElement)(YP, {
            controller: se
          })))
        },
        onClose: () => {
          var ee, Pe, Ne, Me;
          null === (ee = me) || void 0 === ee || ee(), null === (Pe = xe) || void 0 === Pe || Pe.dispose(), xe = null, null === (Ne = Re) || void 0 === Ne || Ne.dispose(), Re = null, null === (Me = Le) || void 0 === Me || Me.points.dispose(), Le = null, Qe = null
        },
        onAfterRender: (ee, Pe) => {
          var Ne, Me, qe, ye, Ye;
          null === (Ne = xe) || void 0 === Ne || Ne.frame(ee, Pe.tanHalfFovY), null === (Me = Re) || void 0 === Me || Me.frame(Pe.cameraHeading), null === (qe = Le) || void 0 === qe || qe.frame(Pe, null !== (ye = null === (Ye = Qe) || void 0 === Ye ? void 0 : Ye.getPositionView(te)) && void 0 !== ye ? ye : null)
        },
        onReceivedMessageFromServer: (ee, Pe) => {
          "frontlineHud" === ee ? le.qR(Pe) : "frontlineScoreboard" === ee ? le.receiveScoreboard(Pe) : "frontlineRoundEnd" === ee ? se.qR(Pe) : "frontlinePrefs" === ee && (he = Pe, ue())
        }
      }
    }
  },
  66246: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(64),
      qe = Ne(1411);
    const ye = (0, Me.memo)((function(ee) {
      let {
        controller: Pe
      } = ee;
      return (0, qe.jsxs)("div", {
        className: "DamageFeedback",
        ref: Pe.bindElement,
        children: [(0, qe.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, qe.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, qe.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66241: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => se
    });
    var Me = Ne(4272),
      qe = Ne(29);
    const ye = "DamageFeedbackArcsShown",
      Ye = "DamageFeedbackLowShown",
      te = .45,
      le = .2;
    class se {
      constructor(ee, Pe) {
        let {
          arcs: Ne = !0,
          edgeGlow: Me = !0,
          lowHealthShade: ye = !0,
          enabled: Ye = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ee, this.localPlayerId = Pe, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Pq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ee => {
          var Pe, Ne;
          this.clearHits(), this.root = ee, this.lowLayer = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Pe ? Pe : null, this.arcLayer = null !== (Ne = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackArcs")) && void 0 !== Ne ? Ne : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Ne,
          edgeGlow: Me,
          lowHealthShade: ye
        }, this.enabled = Ye, this.token = qe.l.subscribe("damagedByOtherPlayer", (ee => {
          let {
            direction: Pe,
            bM: Ne
          } = ee;
          this.onHurt(Pe, Ne)
        })), this.syncHealth(), this.showBodyClasses()
      }
      bZ(ee) {
        ee !== this.enabled && (this.enabled = ee, this.showBodyClasses(), ee || this.clearHits(), this.showRoot())
      }
      frame(ee) {
        this.syncHealth(), this.cameraHeading = ee;
        for (const Pe of this.arcs) this.drawArcAngle(Pe)
      }
      dispose() {
        qe.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(ye, Ye)
      }
      showBodyClasses() {
        document.body.classList.toggle(ye, this.enabled && this.parts.arcs), document.body.classList.toggle(Ye, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ee;
        const Pe = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          Ne = null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.watchingId) && void 0 !== ee ? ee : null;
        Ne !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = Ne);
        const qe = (0, Me.f)(Pe, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          ye = (0, Me.f)(Pe, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          Ye = (0, Me.f)(Pe, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(qe, this.readHealth) && Object.is(ye, this.readShield) && Object.is(Ye, this.readMaxHealth)) return;
        if (this.readHealth = qe, this.readShield = ye, this.readMaxHealth = Ye, null === qe || void 0 === qe || !Ye) return this.lastHealthPool = null, this.maxHealth = null, this.Pq = 1, this.dead = !1, void this.drawLow();
        const te = qe + (null !== ye && void 0 !== ye ? ye : 0);
        if (null !== this.lastHealthPool && te < this.lastHealthPool) {
          const ee = performance.now(),
            Pe = (this.lastHealthPool - te) / Ye;
          this.lastDrop = ee - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Pe,
            at: this.lastDrop.at
          } : {
            frac: Pe,
            at: ee
          }
        }
        this.dead = qe <= 0, this.dead && this.clearHits(), this.lastHealthPool = te, this.maxHealth = Ye, this.Pq = qe > 0 ? qe / Ye : 1, this.drawLow()
      }
      onHurt(ee, Pe) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Ne = Math.min(1, this.takeDamageFrac(Pe) / .3);
        null !== ee && this.parts.arcs && this.showArc(ee, Ne), this.parts.edgeGlow && this.flashEdge(null === ee ? null : ee - this.cameraHeading, .4 + .6 * Ne)
      }
      takeDamageFrac(ee) {
        if (void 0 !== ee && this.maxHealth) return ee / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Pe
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Pe
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ee = xe((te - this.Pq) / .25),
          Pe = xe((le - this.Pq) / .15000000000000002),
          Ne = this.Pq < te;
        this.lowLayer.classList.toggle("Active", Ne), this.lowLayer.classList.toggle("Critical", this.Pq < le), this.lowLayer.style.opacity = String(Ne ? .55 + .3 * ee + .15 * Pe : 0)
      }
      showArc(ee, Pe) {
        var Ne, Me;
        if (!this.arcLayer) return;
        let qe = this.arcs.find((Pe => Qe(Pe.direction, ee) < .6));
        if (!qe) {
          const Pe = document.createElement("div");
          Pe.className = "DamageFeedbackArc", Pe.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Pe), qe = {
            element: Pe,
            direction: ee,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(qe)
        }
        qe.direction = ee, this.drawArcAngle(qe);
        const ye = qe.fade ? Number(getComputedStyle(qe.element).opacity) : 0;
        null === (Ne = qe.fade) || void 0 === Ne || Ne.cancel(), null === (Me = qe.pop) || void 0 === Me || Me.cancel(), qe.element.style.opacity = "1";
        const Ye = qe.element.animate([{
          opacity: ye
        }, {
          opacity: 1
        }], 144);
        qe.fade = Ye, qe.pop = qe.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Pe
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const te = qe;
        Ye.onfinish = () => {
          if (te.fade !== Ye) return;
          const ee = te.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ee.startTime = Ye.startTime, te.fade = ee, ee.onfinish = () => {
            te.fade === ee && (te.element.remove(), Re(this.arcs, te))
          }
        }
      }
      drawArcAngle(ee) {
        const Pe = ee.direction - this.cameraHeading;
        (null === ee.drawnAngle || Math.abs(Pe - ee.drawnAngle) > .005) && (ee.drawnAngle = Pe, ee.element.style.rotate = `${Pe}rad`)
      }
      flashEdge(ee, Pe) {
        var Ne, Me, qe;
        if (!this.root) return;
        let ye = this.flashes.find((Pe => null === Pe.angle || null === ee ? Pe.angle === ee : Qe(Pe.angle, ee) < .5));
        if (!ye) {
          const Pe = document.createElement("div");
          Pe.className = "DamageFeedbackFlash";
          const Ne = Pe.appendChild(document.createElement("div"));
          Ne.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Pe, this.arcLayer), ye = {
            element: Pe,
            glow: Ne,
            angle: ee,
            level: 0,
            animation: null
          }, this.flashes.push(ye)
        }
        const Ye = null === (Ne = ye.animation) || void 0 === Ne || null === (Me = Ne.effect) || void 0 === Me ? void 0 : Me.getComputedTiming().progress,
          te = null === Ye || void 0 === Ye ? 0 : ye.level * (1 - Ye);
        ye.level = Math.min(1, Math.max(Pe, te + .6 * Pe)), ye.angle = ee;
        const {
          x: le,
          y: se,
          rx: xe,
          ry: Le
        } = function(ee, Pe) {
          const Ne = window.innerWidth,
            Me = window.innerHeight;
          if (null === ee) return {
            x: Ne / 2,
            y: Me / 2,
            rx: 0,
            ry: 0
          };
          const qe = Math.sin(ee),
            ye = -Math.cos(ee),
            Ye = Ne / 2 / Math.max(1e-6, Math.abs(qe)),
            te = Me / 2 / Math.max(1e-6, Math.abs(ye)),
            le = Math.min(Ye, te),
            se = Math.round(Ne / 2 + qe * le),
            Qe = Math.round(Me / 2 + ye * le),
            xe = Me / 100 * (.85 + .25 * Pe),
            Re = Ye <= te,
            Le = Math.round((Re ? 30 : 74) * xe),
            me = Math.round((Re ? 58 : 26) * xe);
          return {
            x: se,
            y: Qe,
            rx: Le,
            ry: me
          }
        }(ee, ye.level), {
          style: me
        } = ye.glow;
        ye.glow.classList.toggle("Everywhere", null === ee), me.setProperty("--glowX", `${le}px`), me.setProperty("--glowY", `${se}px`), me.setProperty("--glowRx", `${xe}px`), me.setProperty("--glowRy", `${Le}px`), ye.element.style.transformOrigin = `${le}px ${se}px`, null === (qe = ye.animation) || void 0 === qe || qe.cancel();
        const he = ye.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: ye.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * ye.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * ye.level
        });
        ye.animation = he;
        const ue = ye;
        he.onfinish = () => {
          ue.animation === he && (ue.element.remove(), Re(this.flashes, ue))
        }
      }
      clearHits() {
        for (const Me of this.arcs) {
          var ee, Pe;
          null === (ee = Me.fade) || void 0 === ee || ee.cancel(), Me.fade = null, null === (Pe = Me.pop) || void 0 === Pe || Pe.cancel(), Me.element.remove()
        }
        this.arcs.length = 0;
        for (const Me of this.flashes) {
          var Ne;
          null === (Ne = Me.animation) || void 0 === Ne || Ne.cancel(), Me.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Qe(ee, Pe) {
      return Math.abs(Math.atan2(Math.sin(ee - Pe), Math.cos(ee - Pe)))
    }

    function xe(ee) {
      return Math.max(0, Math.min(1, ee))
    }

    function Re(ee, Pe) {
      const Ne = ee.indexOf(Pe); - 1 !== Ne && ee.splice(Ne, 1)
    }
  },
  9531: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    const Me = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function qe(ee) {
      return null === Me ? Array.from(ee) : Array.from(Me.segment(ee), (ee => {
        let {
          segment: Pe
        } = ee;
        return Pe
      }))
    }
  },
  66031: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Ye,
      h: () => ye
    });
    const Me = new WeakMap;

    function qe(ee) {
      let Pe = Me.get(ee);
      return Pe || (Pe = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Me.set(ee, Pe)), Pe
    }

    function ye(ee, Pe) {
      const Ne = qe(ee);
      Ne.hidden !== Pe && (Ne.hidden = Pe, ee.hidden = Pe)
    }

    function Ye(ee, Pe, Ne) {
      const Me = qe(ee);
      Me.x === Pe && Me.y === Ne || (Me.x = Pe, Me.y = Ne, ee.style.translate = `${Pe}vw ${Ne}vh`)
    }
  },
  9924: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Me
    });
    const Me = {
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