export const id = 19;
export const ids = [19, 33];
export const modules = {
  39134: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Oe,
      i: () => Re,
      l: () => ke,
      o: () => Ke
    });
    var Be = Pe(36108),
      fe = Pe(3547),
      Ee = Pe(3551),
      Ne = Pe(10155),
      Qe = Pe(1697),
      Fe = Pe(59),
      ge = Pe(80),
      Ue = Pe(1456);

    function Ke() {
      var ee;
      return (0, Qe.i)(fe.g, (0, fe.F)()), (0, Ue.jsx)(Ue.Fragment, {
        children: null === (ee = (0, fe.F)()) || void 0 === ee ? void 0 : ee.content
      })
    }

    function ke(ee) {
      var Me;
      let {
        show: Pe
      } = ee;
      (0, Qe.i)(fe.g, (0, fe.F)());
      const ge = null === (Me = (0, fe.F)()) || void 0 === Me ? void 0 : Me.menu;
      return (0, Fe.useEffect)((() => {
        var ee;
        Pe || (null === ge || void 0 === ge || null === (ee = ge.onClose) || void 0 === ee || ee.call(ge), (0, Ee.r)())
      }), [Pe, ge]), (0, Fe.useEffect)((() => Pe ? (0, Ne.f)(Ee.z, Ee.g) : void 0), [Pe]), (0, Ue.jsx)(Be.d, {
        showing: Pe,
        globallyUniqueKey: "clientGameMenu",
        children: null === ge || void 0 === ge ? void 0 : ge.content
      })
    }
    const ie = new Map,
      de = new Set;

    function me(ee, Me) {
      Me ? ie.set(ee, Me) : ie.delete(ee);
      for (const Pe of de) Pe()
    }

    function Oe(ee) {
      let {
        placement: Me = "bottom"
      } = ee;
      const Pe = (0, Fe.useRef)(null);
      return (0, Fe.useLayoutEffect)((() => {
        const ee = Pe.current;
        return me(Me, ee), () => {
          ie.get(Me) === ee && me(Me, null)
        }
      }), [Me]), (0, Ue.jsx)("div", {
        ref: Pe,
        id: `clientGameHud-${Me}`,
        style: {
          display: "contents"
        }
      })
    }

    function Re(ee) {
      let {
        children: Me,
        placement: Pe = "bottom"
      } = ee;
      const [Be, fe] = (0, Fe.useState)((() => {
        var ee;
        return null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null
      }));
      return (0, Fe.useEffect)((() => {
        const ee = () => {
          var ee;
          fe(null !== (ee = ie.get(Pe)) && void 0 !== ee ? ee : null)
        };
        return de.add(ee), ee(), () => {
          de.delete(ee)
        }
      }), [Pe]), Be ? (0, ge.createPortal)(Me, Be) : null
    }
  },
  36108: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee
    });
    var Be = Pe(5525),
      fe = Pe(5533);

    function Ee(ee) {
      let {
        children: Me,
        showing: Pe,
        globallyUniqueKey: Ee,
        alwaysMountChildren: Ne = !1,
        doGameplayStartStopOnShow: Qe = !0,
        keepsMovement: Fe = !1
      } = ee;
      return (0, fe.b)(!0, Pe, Ee, Fe), (0, Be.b)(Qe, Pe), Pe || Ne ? Me : null
    }
  },
  36302: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => Fe,
      g: () => ge,
      k: () => Ue,
      n: () => Ke,
      p: () => me
    });
    var Be = Pe(59),
      fe = Pe(4539),
      Ee = Pe(2452),
      Ne = Pe(3645),
      Qe = Pe(26);
    const Fe = 8,
      ge = "InGameHeaderContainer",
      Ue = "TopRightElements";

    function Ke(ee) {
      const [Me] = (0, fe.c)(), [Pe, Ne] = (0, Be.useState)(!1);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Me = document.querySelector(`.${ge}`),
          Pe = document.querySelector(`.${Ue}`),
          Be = () => {
            const Be = ee.getBoundingClientRect(),
              fe = Me ? Me.getBoundingClientRect().right : 0,
              Ee = Pe ? Pe.getBoundingClientRect().left : window.innerWidth,
              Qe = Be.left < fe + Fe,
              ge = Be.right > Ee - Fe;
            Ne(Qe || ge)
          };
        Be();
        const fe = new ResizeObserver(Be);
        return fe.observe(ee), Me && fe.observe(Me), Pe && fe.observe(Pe), () => {
          fe.disconnect()
        }
      }), [ee, Me]), (0, Ee.f)(ee, {
        placement: Pe
      }), Pe
    }
    const ke = `.InGameUi .${ge}`,
      ie = [ke, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      de = 1e3;

    function me(ee) {
      let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee,
        Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [fe, ge] = (0, Be.useState)(null);
      return (0, Be.useLayoutEffect)((() => {
        if (!ee) return;
        const Be = new ResizeObserver((() => {
          Ee()
        }));
        Be.observe(ee), Me && Me !== ee && Be.observe(Me);
        let fe = [];

        function Ee() {
          var Ee, Ne, Qe;
          const Ue = ee.getBoundingClientRect(),
            Ke = function() {
              const ee = ie.map((ee => document.querySelector(ee))).filter((ee => null !== ee));
              for (const Me of ee) fe.includes(Me) || Be.observe(Me);
              for (const Me of fe) ee.includes(Me) || Be.unobserve(Me);
              return fe = ee, ee
            }(),
            de = Ke.filter((ee => {
              const Me = ee.getBoundingClientRect();
              return Me.width > 0 && Me.height > 0 && Ue.left < Me.right + Fe && Ue.right > Me.left - Fe
            }));
          if (0 === de.length && !Pe) return void ge(null);
          const me = Ke.find((ee => ee.matches(ke))),
            Oe = Math.max(null !== (Ee = null === me || void 0 === me ? void 0 : me.getBoundingClientRect().bottom) && void 0 !== Ee ? Ee : 0, ...de.map((ee => ee.getBoundingClientRect().bottom))),
            Re = null !== (Ne = null === Me || void 0 === Me || null === (Qe = Me.offsetParent) || void 0 === Qe ? void 0 : Qe.getBoundingClientRect().top) && void 0 !== Ne ? Ne : 0;
          ge(Math.ceil(Oe + Fe / 2) - Math.round(Re))
        }
        const Ue = setInterval(Ee, de);
        Ee(), window.addEventListener("resize", Ee);
        const Ke = (0, Qe.j)(Ne.h, Ee);
        return () => {
          Be.disconnect(), clearInterval(Ue), window.removeEventListener("resize", Ee), Ke()
        }
      }), [ee, Me, Pe]), (0, Ee.f)(ee, {
        placement: fe
      }), fe
    }
  },
  39165: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      e: () => fe,
      g: () => Ee
    });
    var Be = Pe(59);

    function fe(ee) {
      return Qe(ee, Fe)
    }

    function Ee(ee) {
      return Qe(ee, ge)
    }

    function Ne(ee) {
      return `${Math.floor(ee/60)}:${String(ee%60).padStart(2,"0")}`
    }

    function Qe(ee, Me) {
      const [, Pe] = (0, Be.useState)(null);
      return (0, Be.useEffect)((() => {
        if (0 === ee) return;
        const Be = window.setInterval((() => {
          const Be = Me(ee);
          Pe((Me => (null === Me || void 0 === Me ? void 0 : Me.endsAt) === ee && Me.value === Be ? Me : {
            endsAt: ee,
            value: Be
          }))
        }), 250);
        return () => {
          window.clearInterval(Be)
        }
      }), [ee, Me]), Me(ee)
    }

    function Fe(ee) {
      return (ee - performance.now()) / 1e3
    }

    function ge(ee) {
      return Math.max(0, Math.ceil(Fe(ee)))
    }
  },
  39206: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => fe
    });
    const Be = [{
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

    function fe(ee, Me, Pe) {
      const fe = Math.abs(ee - Me),
        Ee = Date.now() - Pe;
      for (const Ne of Be)
        if (ee < Ne.maxDist) return fe >= Ne.hardUpdateDist || Ee > Ne.timeBetweenSoftChecks && fe >= Ne.softUpdateDist;
      return !1
    }
  },
  10155: (ee, Me, Pe) => {
    Pe.d(Me, {
      d: () => Ee,
      f: () => fe
    });
    let Be = null;
    const fe = function(ee) {
        const Me = {
          cycle: ee,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return Be = Me, () => {
          Be === Me && (Be = null)
        }
      },
      Ee = () => {
        var ee;
        return null !== (ee = Be) && void 0 !== ee && ee.canCycle() ? Be.cycle : null
      }
  },
  41108: (ee, Me, Pe) => {
    function Be(ee, Me, Pe) {
      var Be;
      const {
        width: fe,
        height: Ee
      } = Pe, Ne = null !== (Be = ee.text) && void 0 !== Be ? Be : ee, Qe = (Ne.x / 100 - .5) * fe, Fe = (Ne.y / 100 - .5) * Ee, ge = fe / 2 - Me.x;
      if (null !== ee.text && Math.abs(Qe) <= ge && Fe >= Me.top - Ee / 2 && Fe <= Ee / 2 - Me.bottom) return {
        x: Ne.x,
        y: Ne.y
      };
      const Ue = Math.min(0 === Qe ? 1 / 0 : ge / Math.abs(Qe), Fe > 0 ? (Ee / 2 - Me.bottom) / Fe : Fe < 0 ? (Me.top - Ee / 2) / Fe : 1 / 0);
      return !Number.isFinite(Ue) || Ue < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Qe * Ue / fe * 100,
        y: 50 + Fe * Ue / Ee * 100
      }
    }
    Pe.d(Me, {
      e: () => Be
    })
  },
  41887: (ee, Me, Pe) => {
    Pe.d(Me, {
      e: () => fe
    });
    const Be = 1e3;

    function fe(ee, Me) {
      const Pe = performance.now() + ee;
      return 0 !== Me && Math.abs(Pe - Me) < Be ? Me : Pe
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
  42113: (ee, Me, Pe) => {
    Pe.r(Me), Pe.d(Me, {
      default: () => UM
    });
    const Be = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back", "hands"];
    var fe = Pe(59),
      Ee = Pe(3547),
      Ne = Pe(42117),
      Qe = Pe(39497),
      Fe = Pe(39177),
      ge = Pe(2034),
      Ue = Pe(26);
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
    const ke = 32;

    function ie(ee, Me, Pe, Be) {
      return {
        tag: "line",
        attrs: {
          x1: ee,
          y1: Me,
          x2: Pe,
          y2: Be,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function de(ee) {
      return {
        tag: "circle",
        attrs: {
          cx: ke,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ke,
          r: ee,
          class: "Fill"
        }
      }
    }

    function me(ee, Me) {
      return {
        tag: "path",
        attrs: {
          d: ee,
          "stroke-width": Me
        }
      }
    }

    function Oe(ee, Me, Pe) {
      return {
        tag: "circle",
        attrs: {
          cx: ke,
          cy: ke,
          r: ee,
          "stroke-width": Me,
          class: Pe
        }
      }
    }

    function Re(ee, Me, Pe) {
      return {
        tag: "text",
        attrs: {
          x: ee,
          y: Me,
          class: "Fill Label"
        },
        text: Pe
      }
    }
    const ue = {
      pistol: ee => [ie(ke, ke - ee - 5, ke, ke - ee), ie(ke - ee - 5, ke, ke - ee, ke), ie(ke + ee, ke, ke + ee + 5, ke), de(1.4)],
      rifle: ee => [ie(ke, ke - ee - 8, ke, ke - ee), ie(ke, ke + ee, ke, ke + ee + 8), ie(ke - ee - 8, ke, ke - ee, ke), ie(ke + ee, ke, ke + ee + 8, ke), de(1)],
      smg: ee => {
        const Me = Math.PI / 2,
          Pe = [];
        for (let Ne = 0; Ne < 4; Ne++) Pe.push((fe = Ne * Me + .35, Ee = (Ne + 1) * Me - .35, me(`M${ke+(Be=6+ee)*Math.cos(fe)} ${ke+Be*Math.sin(fe)} A${Be} ${Be} 0 0 1 ${ke+Be*Math.cos(Ee)} ${ke+Be*Math.sin(Ee)}`, 2)));
        var Be, fe, Ee;
        return [...Pe, de(1.4)]
      },
      shotgun: ee => [Oe(ee, 3, "Ring Outline"), Oe(ee, 1.5, "Ring")],
      marksman: ee => [me(`M${26-ee/2} ${39+ee/2} L32 33 L${38+ee/2} ${39+ee/2}`, 2), ie(14 - ee, ke, 24 - ee, ke, 1.5), ie(40 + ee, ke, 50 + ee, ke, 1.5), ie(14 - ee, 30, 14 - ee, 34, 1.5), ie(50 + ee, 30, 50 + ee, 34, 1.5)],
      machineGun: ee => {
        const Me = 10 + ee,
          Pe = [];
        for (const [Be, fe] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) Pe.push(me(`M${ke+Be*Me} ${ke+fe*(Me-5)} L${ke+Be*Me} ${ke+fe*Me} L${ke+Be*(Me-5)} ${ke+fe*Me}`, 2));
        return [...Pe, ie(ke, 28, ke, 36, 1.5), ie(28, ke, 36, ke, 1.5)]
      },
      launcher: () => [ie(14, 30, 50, 30, 1.5), ie(ke, 24, ke, 52, 1.5), ie(28, 38, 36, 38, 1.5), ie(29, 44, 35, 44, 1.5), ie(30, 50, 34, 50, 1.5), Re(38, 40, "100"), Re(37, 46, "200"), de(1.4, 30)],
      melee: () => [me("M32 26 L38 32 L32 38 L26 32 Z", 1.5), de(1.2)],
      throwable: () => [de(1.6)]
    };

    function Ze(ee) {
      let {
        tag: Me,
        attrs: Pe,
        text: Be
      } = ee, fe = `<${Me}`;
      for (const [Ee, Ne] of Object.entries(Pe)) fe += ` ${Ee}="${Ne}"`;
      return void 0 === Be ? `${fe}/>` : `${fe}>${Be}</${Me}>`
    }
    class Se {
      constructor(ee, Me) {
        this.api = ee, this.localPlayerId = Me, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = ee => {
          this.element = ee, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, ee && !this.enabled && (ee.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, ge.getRemInPx)()))
        }, this.tokens = [Ue.i.subscribe("aimingOverlay", (ee => {
          this.sniperOverlay = "sniper" === ee
        })), Ue.i.subscribe("mouseState", (ee => {
          let {
            isDown: Me
          } = ee;
          this.mouseDown = Me
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      qD(ee) {
        ee !== this.enabled && (this.enabled = ee, this.drawnVisible = null, ee || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(ee, Me) {
        var Pe, Be;
        if (!this.enabled) return;
        const {
          api: fe
        } = this, Ee = fe.isAlive(this.localPlayerId) && null !== (Pe = null === (Be = fe.Pfe(this.localPlayerId)) || void 0 === Be ? void 0 : Be.name) && void 0 !== Pe ? Pe : null, Ne = (Qe = Ee) && Ke[Qe] || null;
        var Qe;
        if (this.setOwnsCrosshair(null !== Ne), !this.element) return;
        const Fe = fe.getHeldGunInaccuracy(),
          ge = null !== Fe,
          Ue = null !== Ne && !this.sniperOverlay && fe.isCrosshairShown();
        if (Ue !== this.drawnVisible && (this.drawnVisible = Ue, this.element.style.display = Ue ? "block" : "none"), !Ue) return;
        const ke = ge ? function(ee) {
            return "launcher" === ee || "melee" === ee || "throwable" === ee ? "none" : "shotgun" === ee ? "cone" : "offset"
          }(Ne) : "none",
          ie = null !== Fe && void 0 !== Fe ? Fe : 0;
        "cone" === ke ? this.drawCone(Ne, this.coneRadiusVh(ie, Me) * this.gapPerVh, ee) : (this.coneDrawn = !1, this.draw(Ne, "none" === ke ? 2 : this.offsetGap(ie)));
        const de = !ge && this.mouseDown;
        de !== this.drawnPressed && (this.drawnPressed = de, this.element.classList.toggle("Pressed", de))
      }
      dispose() {
        for (const ee of this.tokens) Ue.i.unsubscribe(ee);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(ee, Me) {
        var Pe, Be;
        ee !== this.drawnFamily ? (this.drawnFamily = ee, this.drawnGap = Me, this.element.innerHTML = function(ee, Me) {
          return `<svg viewBox="0 0 64 64">${ue[ee](Me).map(Ze).join("")}</svg>`
        }(ee, Me), this.shapes = Array.from(null !== (Pe = null === (Be = this.element.firstElementChild) || void 0 === Be ? void 0 : Be.children) && void 0 !== Pe ? Pe : [])) : Me !== this.drawnGap && (this.drawnGap = Me, function(ee, Me, Pe) {
          const Be = ue[Me](Pe);
          for (let fe = 0; fe < Be.length; fe++)
            for (const [Me, Pe] of Object.entries(Be[fe].attrs)) {
              const Be = String(Pe);
              ee[fe].getAttribute(Me) !== Be && ee[fe].setAttribute(Me, Be)
            }
        }(this.shapes, ee, Me))
      }
      drawCone(ee, Me, Pe) {
        ee === this.drawnFamily && this.coneDrawn ? this.shownRadius += (Me - this.shownRadius) * (1 - Math.exp(-Pe / 80)) : this.shownRadius = Me, this.coneDrawn = !0, this.draw(ee, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(ee, Me) {
        if (!(Me > 0)) return 1;
        const Pe = ee * Qe.h / 2;
        return Math.max(50 * Math.tan(Pe) / Me, 1)
      }
      offsetGap(ee) {
        const Me = 2 + ((0, Fe.f)(ee) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * Me) / 2)
      }
      setOwnsCrosshair(ee) {
        ee !== this.ownsCrosshair && (this.ownsCrosshair = ee, document.body.classList.toggle("FrontlineCustomCrosshair", ee))
      }
    }
    var re = Pe(1251),
      Ie = Pe.n(re),
      De = Pe(39134),
      be = Pe(36302),
      ve = Pe(2452),
      ne = Pe(1355),
      Ae = Pe(1697),
      ae = Pe(39165),
      oe = Pe(42123),
      we = Pe(41887);
    const Je = "frontlineHudChanged",
      Xe = "frontlineScoreboardChanged";
    class le {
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
      ZK(ee) {
        this.wire = ee, Ue.i.cU(Je, ee, !0)
      }
      receiveScoreboard(ee) {
        const Me = "scoreboard" === ee[0] ? (0, we.e)(ee[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: ee,
          endsAt: Me
        }, Ue.i.cU(Xe, this.scoreboard, !0)
      }
    }
    var Ge = Pe(1456);
    const Ve = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function ye(ee) {
      let {
        className: Me,
        point: Pe
      } = ee;
      const [Be, fe, Ee, Ne, Qe, Fe] = Pe;
      return (0, Ge.jsxs)("div", {
        className: Ie()(Me, `Owner-${fe||"None"}`, `Leader-${Ne||"None"}`, {
          Contested: Qe,
          Here: Fe
        }),
        children: [(0, Ge.jsx)("span", {
          className: "FrontlinePointLetter",
          children: Be
        }), (0, Ge.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Ee}%`
          }
        })]
      })
    }
    const Le = (0, fe.memo)((function(ee) {
        let {
          points: Me,
          markers: Pe
        } = ee;
        const {
          t: Be
        } = (0, ne.A)();
        return Me ? (0, Ge.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: Me.map((ee => {
            const [Me, , , , , , , fe] = ee;
            return (0, Ge.jsxs)("div", {
              ref: Pe.points.bindMarker(Me),
              className: "FrontlinePointMarker",
              children: [(0, Ge.jsx)(ye, {
                className: "FrontlinePointMarkerTile",
                point: ee
              }), (0, Ge.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [fe && (0, Ge.jsx)("span", {
                  className: Ie()("FrontlinePointMarkerHomeTurf", `Team-${fe}`),
                  children: Be("frontlineHud:homeTurf", {
                    team: Be(Ve[fe])
                  })
                }), (0, Ge.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, Me)
          }))
        }) : null
      })),
      Ce = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      We = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Ye(ee) {
      let {
        hud: Me,
        crosshair: Pe,
        damage: Be,
        markers: fe
      } = ee;
      const Ee = (0, Ae.i)(Je, Me.getWire()),
        Ne = (0, Ae.i)(Xe, Me.getScoreboard());
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)(oe.b, {
          controller: Be
        }), (0, Ge.jsx)(Le, {
          points: "scoreboard" === Ne.wire[0] ? Ne.wire[6] : null,
          markers: fe
        }), (0, Ge.jsx)(xe, {
          view: Ne
        }), (0, Ge.jsx)("div", {
          className: "FrontlineReticle",
          ref: Pe.bindElement
        }), (0, Ge.jsx)(De.i, {
          children: (0, Ge.jsx)(Te, {
            wire: Ee
          })
        })]
      })
    }
    const Te = (0, fe.memo)((function(ee) {
        let {
          wire: Me
        } = ee;
        const {
          t: Pe
        } = (0, ne.A)();
        if ("capture" === Me[0]) {
          const [, ee, Be, fe, Ee, Ne, Qe] = Me, Fe = Math.round(fe / 100 * 24);
          return (0, Ge.jsxs)("div", {
            className: Ie()("FrontlinePlate", `Status-${Be}`, `Leader-${Ee||"None"}`),
            children: [(0, Ge.jsx)(pe, {}), (0, Ge.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, Ge.jsx)("span", {
                className: "FrontlineObjective",
                children: ee
              }), (0, Ge.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, Ge.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: Pe("frontlineHud:objective", {
                    point: ee,
                    friendly: Ne,
                    enemy: Qe
                  })
                }), (0, Ge.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: Pe(Ce[Be])
                })]
              }), (0, Ge.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(fe).padStart(3, "0"), (0, Ge.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, Ge.jsx)(qe, {
              segments: 24,
              lit: Fe
            })]
          })
        }
        if ("alert" === Me[0]) {
          const [, ee, Be, fe] = Me;
          return (0, Ge.jsxs)("div", {
            className: Ie()("FrontlinePlate", "FrontlineAlert", `Tone-${fe}`),
            children: [(0, Ge.jsx)(pe, {}), (0, Ge.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Pe(We[ee])
            }), (0, Ge.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: Be
            })]
          })
        }
        return null
      })),
      xe = (0, fe.memo)((function(ee) {
        let {
          view: Me
        } = ee;
        const {
          t: Pe
        } = (0, ne.A)(), Be = (0, fe.useRef)(null), Ee = function(ee, Me) {
          const [Pe, Be] = (0, fe.useState)(!1);
          return (0, fe.useLayoutEffect)((() => {
            const Me = ee.current;
            if (!Me) return;
            const Pe = document.querySelector(`.${be.g}`),
              fe = document.querySelector(`.${be.k}`),
              Ee = () => {
                var ee;
                const Ee = Me.querySelector(".FrontlineTeamTrack"),
                  Ne = (0, ge.getRemInPx)(),
                  Qe = Me.getBoundingClientRect().width - 2 * (null !== (ee = null === Ee || void 0 === Ee ? void 0 : Ee.getBoundingClientRect().width) && void 0 !== ee ? ee : 0),
                  Fe = window.innerWidth / 2,
                  Ue = Pe ? Pe.getBoundingClientRect().right : 0,
                  Ke = fe ? fe.getBoundingClientRect().left : window.innerWidth,
                  ke = Math.min(Fe - Ue, Ke - Fe) - be.e - Qe / 2,
                  ie = ke < 6 * Ne,
                  de = ie ? (window.innerWidth - Qe) / 2 - be.e : ke;
                Me.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(de,14*Ne)))}px`), Be(ie)
              };
            Ee();
            const Ne = new ResizeObserver(Ee);
            for (const ee of [Me, Pe, fe]) ee && Ne.observe(ee);
            return window.addEventListener("resize", Ee), () => {
              Ne.disconnect(), window.removeEventListener("resize", Ee)
            }
          }), [ee, Me]), Pe
        }(Be, "scoreboard" === Me.wire[0]), [Ne, Qe] = (0, fe.useState)(null);
        if ((0, ve.f)(Ne, {
            placement: Ee
          }), "scoreboard" !== Me.wire[0]) return null;
        const [, Fe, Ue, Ke, ke, , ie] = Me.wire, de = "Red" === Fe ? "Blue" : "Red";
        return (0, Ge.jsxs)("div", {
          ref: Qe,
          className: Ie()("FrontlineScoreboardContainer", {
            Below: Ee
          }),
          children: [(0, Ge.jsxs)("div", {
            ref: Be,
            className: "FrontlineScoreboard",
            children: [(0, Ge.jsx)(pe, {}), (0, Ge.jsx)(He, {
              team: Fe,
              tickets: Ue,
              goal: ke,
              side: "Friendly"
            }), (0, Ge.jsx)("div", {
              className: "FrontlinePoints",
              children: ie.map((ee => (0, Ge.jsx)(ye, {
                className: "FrontlinePoint",
                point: ee
              }, ee[0])))
            }), (0, Ge.jsx)(He, {
              team: de,
              tickets: Ke,
              goal: ke,
              side: "Enemy"
            })]
          }), (0, Ge.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, Ge.jsx)(ze, {
              endsAt: Me.endsAt
            }), (0, Ge.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: Pe("frontlineHud:ticketGoal", {
                goal: ke
              })
            })]
          })]
        })
      }));

    function He(ee) {
      let {
        team: Me,
        tickets: Pe,
        goal: Be,
        side: fe
      } = ee;
      const {
        t: Ee
      } = (0, ne.A)(), Ne = String(Pe).padStart(3, "0"), Qe = Ne.search(/[1-9]/), Fe = -1 === Qe ? Ne : Ne.slice(0, Qe), ge = Math.min(20, Math.floor(Pe / Be * 20));
      return (0, Ge.jsxs)("div", {
        className: Ie()("FrontlineTeamScore", fe, `Team-${Me}`),
        children: [(0, Ge.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, Ge.jsx)("span", {
            className: "Lead",
            children: Fe
          }), -1 !== Qe && Ne.slice(Qe)]
        }), (0, Ge.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, Ge.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Ee(Ve[Me])
          }), (0, Ge.jsx)(qe, {
            segments: 20,
            lit: ge
          })]
        })]
      })
    }

    function qe(ee) {
      let {
        segments: Me,
        lit: Pe
      } = ee;
      return (0, Ge.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: Me
        }, ((ee, Me) => (0, Ge.jsx)("i", {
          className: Ie()({
            Lit: Me < Pe
          })
        }, Me)))
      })
    }

    function ze(ee) {
      let {
        endsAt: Me
      } = ee;
      const Pe = (0, ae.g)(Me);
      return (0, Ge.jsx)("div", {
        className: Ie()("FrontlineClock", {
          Urgent: Pe <= 60
        }),
        children: (0, ae.c)(Pe)
      })
    }

    function pe() {
      return (0, Ge.jsxs)(Ge.Fragment, {
        children: [(0, Ge.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ge.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var ce = Pe(42127);
    class je {
      constructor(ee) {
        this.hud = ee, this.points = new ce.d({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(ee, Me) {
        this.points.setRender(ee);
        const Pe = this.hud.getScoreboard().wire;
        if ("scoreboard" === Pe[0] && this.points.hasMarkers())
          for (const [Be, , , , , , fe] of Pe[6]) fe && this.points.update(Be, fe[0], fe[1] + 2.5, fe[2], Me)
      }
    }
    var se = Pe(7605),
      he = Pe(3847);
    const te = "frontlineRoundEndChanged";
    class eM {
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
      ZK(ee) {
        const Me = "roundEnd" === ee[0] ? performance.now() + ee[5] : 0;
        this.view = {
          wire: ee,
          key: this.view.key + 1,
          endsAt: Me
        }, Ue.i.cU(te, this.view, !0)
      }
    }
    var MM = Pe(3303);
    const PM = (0, fe.lazy)((() => (0, he.e)(Promise.all([Pe.e(280), Pe.e(241)]).then((() => Pe(55422))), (ee => ee.FrontlineMvpLineup)))),
      BM = [4800, 4e3, 3200],
      fM = [1, 0, 2],
      EM = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      NM = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function QM(ee) {
      let {
        controller: Me
      } = ee;
      const Pe = (0, Ae.i)(te, Me.getView()),
        Be = (0, ae.e)(Pe.endsAt);
      return "roundEnd" !== Pe.wire[0] || 1e3 * Be < -2e3 ? null : (0, Ge.jsx)(FM, {
        wire: Pe.wire,
        secondsLeft: Math.max(0, Math.ceil(Be))
      }, Pe.key)
    }
    const FM = (0, fe.memo)((function(ee) {
      let {
        wire: Me,
        secondsLeft: Pe
      } = ee;
      const {
        t: Ee
      } = (0, ne.A)();
      (0, fe.useEffect)((() => (0, MM.f)()), []);
      const [, Ne, Qe, Fe, ge, , Ue, Ke] = Me, ke = (0, fe.useMemo)((() => fM.filter((ee => ee < Ke.length))), [Ke]), ie = (0, fe.useMemo)((() => ke.map((ee => {
        const [, , , , , Me, Pe] = Ke[ee];
        return {
          cosmetics: Be.map(((ee, Pe) => [ee, Me[Pe]])),
          size: 0 === ee ? 1.15 : .85,
          heldGun: {
            name: Pe,
            aimed: 0 === ee
          },
          showAfterMs: BM[ee]
        }
      }))), [Ke, ke]);
      return (0, Ge.jsxs)("div", {
        className: Ie()("FrontlineRoundEnd", `Result-${Ne}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, Ge.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, Ge.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, Ge.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, Ge.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, Ge.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (de = Ee(EM[Ne]), /\p{Script=Arabic}/u.test(de) ? [de] : (0, se.b)(de)).map(((ee, Me) => (0, Ge.jsx)("span", {
              style: {
                "--letter": Me
              },
              children: ee
            }, Me)))]
          }), (0, Ge.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Qe && "victory" === Ne && (0, Ge.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Ee("frontlineRoundEnd:comeback")
            }), (0, Ge.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, Ge.jsx)("b", {
                className: "Friendly",
                children: Fe
              }), " \u2013 ", (0, Ge.jsx)("b", {
                className: "Enemy",
                children: ge
              })]
            })]
          })]
        }), ke.length > 0 && (0, Ge.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": ke.length
          },
          children: [(0, Ge.jsx)(fe.Suspense, {
            fallback: null,
            children: (0, Ge.jsx)(PM, {
              className: "FrontlineRoundEndLineup",
              players: ie
            })
          }), ke.map((ee => (0, Ge.jsx)(gM, {
            mvp: Ke[ee],
            place: ee
          }, ee)))]
        }), (0, Ge.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Ee("frontlineRoundEnd:nextFront", {
            map: Ue,
            seconds: String(Pe)
          })
        })]
      });
      var de
    }));

    function gM(ee) {
      let {
        mvp: Me,
        place: Pe
      } = ee;
      const {
        t: Be
      } = (0, ne.A)(), [fe, Ee, Ne, Qe, Fe] = Me, [ge, Ue] = Be(function(ee, Me) {
        return 1 === Me && "damage" !== ee ? `frontlineRoundEnd:${ee}One` : `frontlineRoundEnd:${ee}`
      }(Ne, Qe), {
        name: "\0",
        count: Qe.toLocaleString()
      }).split("\0");
      return (0, Ge.jsxs)("div", {
        className: Ie()("FrontlineMvpCard", `Place-${Pe+1}`, `Team-${Ee}`),
        style: {
          "--revealMs": `${BM[Pe]}ms`
        },
        children: [(0, Ge.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, Ge.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, Ge.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: Be(NM[Pe])
        }), (0, Ge.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [ge, (0, Ge.jsx)("span", {
            className: "FrontlineMvpName",
            children: fe
          }), Ue]
        }), (0, Ge.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Fe
        })]
      })
    }
    const UM = function(ee, Me, Pe, Be) {
      let {
        localPlayerId: Qe
      } = Be;
      const Fe = new le,
        ge = new eM;
      let Ue = null,
        Ke = null,
        ke = null,
        ie = null,
        de = null,
        me = [!1, !1];
      const Oe = () => {
        var ee, Me;
        const [Pe, Be] = me;
        null === (ee = Ke) || void 0 === ee || ee.qD(!Pe), null === (Me = ke) || void 0 === Me || Me.qD(!Be)
      };
      return {
        onCreate: ee => {
          Ue = ee, Ke = new Se(ee, Qe), ke = new Ne.b(ee, Qe), ie = new je(Fe), Oe(), de = (0, Ee.S)((0, fe.createElement)(fe.Fragment, null, (0, fe.createElement)(Ye, {
            hud: Fe,
            crosshair: Ke,
            damage: ke,
            markers: ie
          }), (0, fe.createElement)(QM, {
            controller: ge
          })))
        },
        onClose: () => {
          var ee, Me, Pe, Be;
          null === (ee = de) || void 0 === ee || ee(), null === (Me = Ke) || void 0 === Me || Me.dispose(), Ke = null, null === (Pe = ke) || void 0 === Pe || Pe.dispose(), ke = null, null === (Be = ie) || void 0 === Be || Be.points.dispose(), ie = null, Ue = null
        },
        onAfterRender: (ee, Me) => {
          var Pe, Be, fe, Ee, Ne;
          null === (Pe = Ke) || void 0 === Pe || Pe.frame(ee, Me.tanHalfFovY), null === (Be = ke) || void 0 === Be || Be.frame(Me.cameraHeading), null === (fe = ie) || void 0 === fe || fe.frame(Me, null !== (Ee = null === (Ne = Ue) || void 0 === Ne ? void 0 : Ne.getPositionView(Qe)) && void 0 !== Ee ? Ee : null)
        },
        onReceivedMessageFromServer: (ee, Me) => {
          "frontlineHud" === ee ? Fe.ZK(Me) : "frontlineScoreboard" === ee ? Fe.receiveScoreboard(Me) : "frontlineRoundEnd" === ee ? ge.ZK(Me) : "frontlinePrefs" === ee && (me = Me, Oe())
        }
      }
    }
  },
  42123: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Ee
    });
    var Be = Pe(59),
      fe = Pe(1456);
    const Ee = (0, Be.memo)((function(ee) {
      let {
        controller: Me
      } = ee;
      return (0, fe.jsxs)("div", {
        className: "DamageFeedback",
        ref: Me.bindElement,
        children: [(0, fe.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, fe.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, fe.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  42117: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Qe
    });
    var Be = Pe(26);
    const fe = "DamageFeedbackArcsShown",
      Ee = .45,
      Ne = .2;
    class Qe {
      constructor(ee, Me) {
        let {
          arcs: Pe = !0,
          edgeGlow: fe = !0,
          lowHealthShade: Ee = !0,
          enabled: Ne = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ee, this.localPlayerId = Me, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Xf = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = ee => {
          var Me, Pe;
          this.clearHits(), this.root = ee, this.lowLayer = null !== (Me = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackLow")) && void 0 !== Me ? Me : null, this.arcLayer = null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.querySelector(".DamageFeedbackArcs")) && void 0 !== Pe ? Pe : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: Pe,
          edgeGlow: fe,
          lowHealthShade: Ee
        }, this.enabled = Ne, this.token = Be.i.subscribe("damagedByOtherPlayer", (ee => {
          let {
            direction: Me,
            wf: Pe
          } = ee;
          this.onHurt(Me, Pe)
        })), this.syncHealth(), this.showCustomDamage()
      }
      qD(ee) {
        ee !== this.enabled && (this.enabled = ee, this.showCustomDamage(), ee || this.clearHits(), this.showRoot())
      }
      frame(ee) {
        this.syncHealth(), this.cameraHeading = ee;
        for (const Me of this.arcs) this.drawArcAngle(Me)
      }
      dispose() {
        Be.i.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(fe)
      }
      showCustomDamage() {
        document.body.classList.toggle(fe, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const ee = this.api.getClientOption(this.localPlayerId, "_health"),
          Me = this.api.getClientOption(this.localPlayerId, "_shield"),
          Pe = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(ee, this.readHealth) && Object.is(Me, this.readShield) && Object.is(Pe, this.readMaxHealth)) return;
        if (this.readHealth = ee, this.readShield = Me, this.readMaxHealth = Pe, null === ee || void 0 === ee || !Pe) return this.lastHealthPool = null, this.maxHealth = null, this.Xf = 1, this.dead = !1, void this.drawLow();
        const Be = ee + (null !== Me && void 0 !== Me ? Me : 0);
        if (null !== this.lastHealthPool && Be < this.lastHealthPool) {
          const ee = performance.now(),
            Me = (this.lastHealthPool - Be) / Pe;
          this.lastDrop = ee - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + Me,
            at: this.lastDrop.at
          } : {
            frac: Me,
            at: ee
          }
        }
        this.dead = ee <= 0, this.dead && this.clearHits(), this.lastHealthPool = Be, this.maxHealth = Pe, this.Xf = ee > 0 ? ee / Pe : 1, this.drawLow()
      }
      onHurt(ee, Me) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const Pe = Math.min(1, this.takeDamageFrac(Me) / .3);
        null !== ee && this.parts.arcs && this.showArc(ee, Pe), this.parts.edgeGlow && this.flashEdge(null === ee ? null : ee - this.cameraHeading, .4 + .6 * Pe)
      }
      takeDamageFrac(ee) {
        if (void 0 !== ee && this.maxHealth) return ee / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: Me
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, Me
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ee = ge((Ee - this.Xf) / .25),
          Me = ge((Ne - this.Xf) / .15000000000000002),
          Pe = this.Xf < Ee;
        this.lowLayer.classList.toggle("Active", Pe), this.lowLayer.classList.toggle("Critical", this.Xf < Ne), this.lowLayer.style.opacity = String(Pe ? .55 + .3 * ee + .15 * Me : 0)
      }
      showArc(ee, Me) {
        var Pe, Be;
        if (!this.arcLayer) return;
        let fe = this.arcs.find((Me => Fe(Me.direction, ee) < .6));
        if (!fe) {
          const Me = document.createElement("div");
          Me.className = "DamageFeedbackArc", Me.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(Me), fe = {
            element: Me,
            direction: ee,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(fe)
        }
        fe.direction = ee, this.drawArcAngle(fe);
        const Ee = fe.fade ? Number(getComputedStyle(fe.element).opacity) : 0;
        null === (Pe = fe.fade) || void 0 === Pe || Pe.cancel(), null === (Be = fe.pop) || void 0 === Be || Be.cancel(), fe.element.style.opacity = "1";
        const Ne = fe.element.animate([{
          opacity: Ee
        }, {
          opacity: 1
        }], 144);
        fe.fade = Ne, fe.pop = fe.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * Me
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Qe = fe;
        Ne.onfinish = () => {
          if (Qe.fade !== Ne) return;
          const ee = Qe.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ee.startTime = Ne.startTime, Qe.fade = ee, ee.onfinish = () => {
            Qe.fade === ee && (Qe.element.remove(), Ue(this.arcs, Qe))
          }
        }
      }
      drawArcAngle(ee) {
        const Me = ee.direction - this.cameraHeading;
        (null === ee.drawnAngle || Math.abs(Me - ee.drawnAngle) > .005) && (ee.drawnAngle = Me, ee.element.style.rotate = `${Me}rad`)
      }
      flashEdge(ee, Me) {
        var Pe, Be, fe;
        if (!this.root) return;
        let Ee = this.flashes.find((Me => null === Me.angle || null === ee ? Me.angle === ee : Fe(Me.angle, ee) < .5));
        if (!Ee) {
          const Me = document.createElement("div");
          Me.className = "DamageFeedbackFlash";
          const Pe = Me.appendChild(document.createElement("div"));
          Pe.className = "DamageFeedbackFlashGlow", this.root.insertBefore(Me, this.arcLayer), Ee = {
            element: Me,
            glow: Pe,
            angle: ee,
            level: 0,
            animation: null
          }, this.flashes.push(Ee)
        }
        const Ne = null === (Pe = Ee.animation) || void 0 === Pe || null === (Be = Pe.effect) || void 0 === Be ? void 0 : Be.getComputedTiming().progress,
          Qe = null === Ne || void 0 === Ne ? 0 : Ee.level * (1 - Ne);
        Ee.level = Math.min(1, Math.max(Me, Qe + .6 * Me)), Ee.angle = ee;
        const {
          x: ge,
          y: Ke,
          rx: ke,
          ry: ie
        } = function(ee, Me) {
          const Pe = window.innerWidth,
            Be = window.innerHeight;
          if (null === ee) return {
            x: Pe / 2,
            y: Be / 2,
            rx: 0,
            ry: 0
          };
          const fe = Math.sin(ee),
            Ee = -Math.cos(ee),
            Ne = Pe / 2 / Math.max(1e-6, Math.abs(fe)),
            Qe = Be / 2 / Math.max(1e-6, Math.abs(Ee)),
            Fe = Math.min(Ne, Qe),
            ge = Math.round(Pe / 2 + fe * Fe),
            Ue = Math.round(Be / 2 + Ee * Fe),
            Ke = Be / 100 * (.85 + .25 * Me),
            ke = Ne <= Qe,
            ie = Math.round((ke ? 30 : 74) * Ke),
            de = Math.round((ke ? 58 : 26) * Ke);
          return {
            x: ge,
            y: Ue,
            rx: ie,
            ry: de
          }
        }(ee, Ee.level), {
          style: de
        } = Ee.glow;
        Ee.glow.classList.toggle("Everywhere", null === ee), de.setProperty("--glowX", `${ge}px`), de.setProperty("--glowY", `${Ke}px`), de.setProperty("--glowRx", `${ke}px`), de.setProperty("--glowRy", `${ie}px`), Ee.element.style.transformOrigin = `${ge}px ${Ke}px`, null === (fe = Ee.animation) || void 0 === fe || fe.cancel();
        const me = Ee.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Ee.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Ee.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Ee.level
        });
        Ee.animation = me;
        const Oe = Ee;
        me.onfinish = () => {
          Oe.animation === me && (Oe.element.remove(), Ue(this.flashes, Oe))
        }
      }
      clearHits() {
        for (const Be of this.arcs) {
          var ee, Me;
          null === (ee = Be.fade) || void 0 === ee || ee.cancel(), Be.fade = null, null === (Me = Be.pop) || void 0 === Me || Me.cancel(), Be.element.remove()
        }
        this.arcs.length = 0;
        for (const Be of this.flashes) {
          var Pe;
          null === (Pe = Be.animation) || void 0 === Pe || Pe.cancel(), Be.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Fe(ee, Me) {
      return Math.abs(Math.atan2(Math.sin(ee - Me), Math.cos(ee - Me)))
    }

    function ge(ee) {
      return Math.max(0, Math.min(1, ee))
    }

    function Ue(ee, Me) {
      const Pe = ee.indexOf(Me); - 1 !== Pe && ee.splice(Pe, 1)
    }
  },
  7605: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => fe
    });
    const Be = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function fe(ee) {
      return null === Be ? Array.from(ee) : Array.from(Be.segment(ee), (ee => {
        let {
          segment: Me
        } = ee;
        return Me
      }))
    }
  },
  41046: (ee, Me, Pe) => {
    Pe.d(Me, {
      c: () => Ne,
      g: () => Ee
    });
    const Be = new WeakMap;

    function fe(ee) {
      let Me = Be.get(ee);
      return Me || (Me = {
        hidden: ee.hidden,
        x: NaN,
        y: NaN
      }, Be.set(ee, Me)), Me
    }

    function Ee(ee, Me) {
      const Pe = fe(ee);
      Pe.hidden !== Me && (Pe.hidden = Me, ee.hidden = Me)
    }

    function Ne(ee, Me, Pe) {
      const Be = fe(ee);
      Be.x === Me && Be.y === Pe || (Be.x = Me, Be.y = Pe, ee.style.translate = `${Me}vw ${Pe}vh`)
    }
  },
  39525: (ee, Me, Pe) => {
    Pe.d(Me, {
      b: () => Be
    });
    const Be = {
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