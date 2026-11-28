export const id = 18;
export const ids = [18];
export const modules = {
  38134: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => ot,
      f: () => rt,
      j: () => pt,
      m: () => Vt
    });
    var dt = bt(35445),
      qt = bt(3398),
      Kt = bt(3406),
      Wt = bt(9865),
      Dt = bt(1539),
      Qt = bt(44),
      Ct = bt(64),
      Jt = bt(1317);

    function Vt() {
      var tt;
      return (0, Dt.j)(qt.g, (0, qt.y)()), (0, Jt.jsx)(Jt.Fragment, {
        children: null === (tt = (0, qt.y)()) || void 0 === tt ? void 0 : tt.content
      })
    }

    function pt(tt) {
      var jt;
      let {
        show: bt
      } = tt;
      (0, Dt.j)(qt.g, (0, qt.y)());
      const Ct = null === (jt = (0, qt.y)()) || void 0 === jt ? void 0 : jt.menu;
      return (0, Qt.useEffect)((() => {
        var tt;
        bt || (null === Ct || void 0 === Ct || null === (tt = Ct.onClose) || void 0 === tt || tt.call(Ct), (0, Kt.p)())
      }), [bt, Ct]), (0, Qt.useEffect)((() => bt ? (0, Wt.g)(Kt.y, Kt.h) : void 0), [bt]), (0, Jt.jsx)(dt.c, {
        showing: bt,
        globallyUniqueKey: "clientGameMenu",
        children: null === Ct || void 0 === Ct ? void 0 : Ct.content
      })
    }
    const It = new Map,
      Tt = new Set;

    function nt(tt, jt) {
      jt ? It.set(tt, jt) : It.delete(tt);
      for (const bt of Tt) bt()
    }

    function ot(tt) {
      let {
        placement: jt = "bottom"
      } = tt;
      const bt = (0, Qt.useRef)(null);
      return (0, Qt.useLayoutEffect)((() => {
        const tt = bt.current;
        return nt(jt, tt), () => {
          It.get(jt) === tt && nt(jt, null)
        }
      }), [jt]), (0, Jt.jsx)("div", {
        ref: bt,
        id: `clientGameHud-${jt}`,
        style: {
          display: "contents"
        }
      })
    }

    function rt(tt) {
      let {
        children: jt,
        placement: bt = "bottom"
      } = tt;
      const [dt, qt] = (0, Qt.useState)((() => {
        var tt;
        return null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null
      }));
      return (0, Qt.useEffect)((() => {
        const tt = () => {
          var tt;
          qt(null !== (tt = It.get(bt)) && void 0 !== tt ? tt : null)
        };
        return Tt.add(tt), tt(), () => {
          Tt.delete(tt)
        }
      }), [bt]), dt ? (0, Ct.createPortal)(jt, dt) : null
    }
  },
  35445: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(5287),
      qt = bt(5289);

    function Kt(tt) {
      let {
        children: jt,
        showing: bt,
        globallyUniqueKey: Kt,
        alwaysMountChildren: Wt = !1,
        doGameplayStartStopOnShow: Dt = !0,
        keepsMovement: Qt = !1
      } = tt;
      return (0, qt.c)(!0, bt, Kt, Qt), (0, dt.e)(Dt, bt), bt || Wt ? jt : null
    }
  },
  38187: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Dt,
      g: () => Qt,
      h: () => Ct,
      i: () => Jt,
      m: () => Tt
    });
    var dt = bt(44),
      qt = bt(4334),
      Kt = bt(3518),
      Wt = bt(19);
    const Dt = 8,
      Qt = "InGameHeaderContainer",
      Ct = "TopRightElements";

    function Jt(tt) {
      const [jt] = (0, qt.c)(), [bt, Kt] = (0, dt.useState)(!1);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const jt = document.querySelector(`.${Qt}`),
          bt = document.querySelector(`.${Ct}`),
          dt = () => {
            const dt = tt.getBoundingClientRect(),
              qt = jt ? jt.getBoundingClientRect().right : 0,
              Wt = bt ? bt.getBoundingClientRect().left : window.innerWidth,
              Qt = dt.left < qt + Dt,
              Ct = dt.right > Wt - Dt;
            Kt(Qt || Ct)
          };
        dt();
        const qt = new ResizeObserver(dt);
        return qt.observe(tt), jt && qt.observe(jt), bt && qt.observe(bt), () => {
          qt.disconnect()
        }
      }), [tt, jt]), bt
    }
    const Vt = `.InGameUi .${Qt}`,
      pt = [Vt, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      It = 1e3;

    function Tt(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tt,
        bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [qt, Qt] = (0, dt.useState)(null);
      return (0, dt.useLayoutEffect)((() => {
        if (!tt) return;
        const dt = new ResizeObserver((() => {
          Ct()
        }));
        dt.observe(tt), jt && jt !== tt && dt.observe(jt);
        let qt = [];

        function Ct() {
          var Kt, Wt, Ct;
          const Jt = tt.getBoundingClientRect(),
            It = function() {
              const tt = pt.map((tt => document.querySelector(tt))).filter((tt => null !== tt));
              for (const jt of tt) qt.includes(jt) || dt.observe(jt);
              for (const jt of qt) tt.includes(jt) || dt.unobserve(jt);
              return qt = tt, tt
            }(),
            Tt = It.filter((tt => {
              const jt = tt.getBoundingClientRect();
              return jt.width > 0 && jt.height > 0 && Jt.left < jt.right + Dt && Jt.right > jt.left - Dt
            }));
          if (0 === Tt.length && !bt) return void Qt(null);
          const nt = It.find((tt => tt.matches(Vt))),
            ot = Math.max(null !== (Kt = null === nt || void 0 === nt ? void 0 : nt.getBoundingClientRect().bottom) && void 0 !== Kt ? Kt : 0, ...Tt.map((tt => tt.getBoundingClientRect().bottom))),
            rt = null !== (Wt = null === jt || void 0 === jt || null === (Ct = jt.offsetParent) || void 0 === Ct ? void 0 : Ct.getBoundingClientRect().top) && void 0 !== Wt ? Wt : 0;
          Qt(Math.ceil(ot + Dt / 2) - Math.round(rt))
        }
        const Jt = setInterval(Ct, It);
        Ct(), window.addEventListener("resize", Ct);
        const Tt = (0, Wt.o)(Kt.g, Ct);
        return () => {
          dt.disconnect(), clearInterval(Jt), window.removeEventListener("resize", Ct), Tt()
        }
      }), [tt, jt, bt]), qt
    }
  },
  38140: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      e: () => qt,
      h: () => Kt
    });
    var dt = bt(44);

    function qt(tt) {
      return Dt(tt, Qt)
    }

    function Kt(tt) {
      return Dt(tt, Ct)
    }

    function Wt(tt) {
      return `${Math.floor(tt/60)}:${String(tt%60).padStart(2,"0")}`
    }

    function Dt(tt, jt) {
      const [, bt] = (0, dt.useState)(null);
      return (0, dt.useEffect)((() => {
        if (0 === tt) return;
        const dt = window.setInterval((() => {
          const dt = jt(tt);
          bt((jt => (null === jt || void 0 === jt ? void 0 : jt.endsAt) === tt && jt.value === dt ? jt : {
            endsAt: tt,
            value: dt
          }))
        }), 250);
        return () => {
          window.clearInterval(dt)
        }
      }), [tt, jt]), jt(tt)
    }

    function Qt(tt) {
      return (tt - performance.now()) / 1e3
    }

    function Ct(tt) {
      return Math.max(0, Math.ceil(Qt(tt)))
    }
  },
  38180: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => qt
    });
    const dt = [{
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

    function qt(tt, jt, bt) {
      const qt = Math.abs(tt - jt),
        Kt = Date.now() - bt;
      for (const Wt of dt)
        if (tt < Wt.maxDist) return qt >= Wt.hardUpdateDist || Kt > Wt.timeBetweenSoftChecks && qt >= Wt.softUpdateDist;
      return !1
    }
  },
  9865: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Kt,
      g: () => qt
    });
    let dt = null;
    const qt = function(tt) {
        const jt = {
          cycle: tt,
          canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
        };
        return dt = jt, () => {
          dt === jt && (dt = null)
        }
      },
      Kt = () => {
        var tt;
        return null !== (tt = dt) && void 0 !== tt && tt.canCycle() ? dt.cycle : null
      }
  },
  40011: (tt, jt, bt) => {
    function dt(tt, jt, bt) {
      var dt;
      const {
        width: qt,
        height: Kt
      } = bt, Wt = null !== (dt = tt.text) && void 0 !== dt ? dt : tt, Dt = (Wt.x / 100 - .5) * qt, Qt = (Wt.y / 100 - .5) * Kt, Ct = qt / 2 - jt.x;
      if (null !== tt.text && Math.abs(Dt) <= Ct && Qt >= jt.top - Kt / 2 && Qt <= Kt / 2 - jt.bottom) return {
        x: Wt.x,
        y: Wt.y
      };
      const Jt = Math.min(0 === Dt ? 1 / 0 : Ct / Math.abs(Dt), Qt > 0 ? (Kt / 2 - jt.bottom) / Qt : Qt < 0 ? (jt.top - Kt / 2) / Qt : 1 / 0);
      return !Number.isFinite(Jt) || Jt < 0 ? {
        x: 50,
        y: 50
      } : {
        x: 50 + Dt * Jt / qt * 100,
        y: 50 + Qt * Jt / Kt * 100
      }
    }
    bt.d(jt, {
      d: () => dt
    })
  },
  40962: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = 1e3;

    function qt(tt, jt) {
      const bt = performance.now() + tt;
      return 0 !== jt && Math.abs(bt - jt) < dt ? jt : bt
    }
  },
  40967: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Qt
    });
    var dt = bt(38180),
      qt = bt(1204),
      Kt = bt(1274),
      Wt = bt(39960),
      Dt = bt(40011);
    class Qt {
      constructor(tt, jt) {
        var bt;
        this.classes = tt, this.distanceKey = jt, this.markers = new Map, this.refs = new Map, this.viewport = {
          width: window.innerWidth,
          height: window.innerHeight
        }, this.render = null, this.iI = !1, this.jB = () => {
          this.viewport = {
            width: window.innerWidth,
            height: window.innerHeight
          }
        }, window.addEventListener("resize", this.jB), null === (bt = window.visualViewport) || void 0 === bt || bt.addEventListener("resize", this.jB)
      }
      bindMarker(tt) {
        const jt = this.refs.get(tt);
        if (jt) return jt;
        const bt = jt => {
          var dt;
          null === (dt = this.markers.get(tt)) || void 0 === dt || dt.stopObserving(), this.markers.delete(tt), jt && !this.iI ? (this.markers.set(tt, this.mount(jt)), this.refs.set(tt, bt)) : this.refs.delete(tt)
        };
        return this.refs.set(tt, bt), bt
      }
      hasMarkers() {
        return this.markers.size > 0
      }
      setRender(tt) {
        this.render = tt
      }
      update(tt, jt, bt, dt, qt) {
        const Kt = this.markers.get(tt);
        Kt && (Kt.target ??= [0, 0, 0], Kt.target[0] = jt, Kt.target[1] = bt, Kt.target[2] = dt, this.place(Kt), this.Aj(Kt, qt && Math.hypot(jt - qt[0], bt - qt[1], dt - qt[2])))
      }
      dispose() {
        var tt;
        this.iI = !0, window.removeEventListener("resize", this.jB), null === (tt = window.visualViewport) || void 0 === tt || tt.removeEventListener("resize", this.jB);
        for (const jt of this.markers.values()) jt.stopObserving();
        this.markers.clear(), this.refs.clear(), this.render = null
      }
      place(tt) {
        const {
          render: jt,
          viewport: bt
        } = this;
        if (!jt || !tt.target) return;
        const dt = (50 - jt.screenBandPct.y) / 100 * bt.height,
          qt = {
            x: tt.halfSize.width + 8,
            top: tt.halfSize.height + 8,
            bottom: tt.halfSize.height + tt.labelsBelow + dt
          },
          Kt = jt.projectWorldPosToViewport(tt.target),
          Qt = null !== Kt && void 0 !== Kt ? Kt : jt.projectWorldPosToScreenPos(tt.target),
          Ct = (0, Dt.d)({
            x: Qt.x,
            y: Qt.y,
            text: Kt
          }, qt, bt);
        (0, Wt.d)(tt.root, Math.round(100 * Ct.x) / 100, Math.round(100 * Ct.y) / 100)
      }
      Aj(tt, jt) {
        if (null === jt) return void(null !== tt.metres && (tt.metres = null, tt.distance.textContent = ""));
        const bt = Date.now();
        (null === tt.metres || (0, dt.e)(jt, tt.metres, tt.metresShownAt)) && (tt.metres = Math.round(jt), tt.metresShownAt = bt, tt.distance.textContent = (0, qt.D)(Kt.g.get().getCurrentLanguageCode(), this.distanceKey, {
          distance: String(tt.metres)
        }))
      }
      mount(tt) {
        const jt = {
            root: tt,
            distance: tt.querySelector(`.${this.classes.distance}`),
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
          bt = tt.querySelector(`.${this.classes.labels}`),
          dt = new ResizeObserver((() => {
            jt.halfSize = {
              width: Math.max(tt.offsetWidth, bt.offsetWidth) / 2,
              height: tt.offsetHeight / 2
            }, jt.labelsBelow = bt.offsetTop + bt.offsetHeight - tt.offsetHeight, this.place(jt)
          }));
        return dt.observe(tt, {
          box: "border-box"
        }), dt.observe(bt, {
          box: "border-box"
        }), jt.stopObserving = () => {
          dt.disconnect()
        }, jt
      }
    }
  },
  40944: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Cj
    });
    const dt = ["skin", "head", "body", "legs", "shoes", "eyebrows", "eyes", "hat", "back"];
    var qt = bt(44),
      Kt = bt(3398),
      Wt = bt(40950),
      Dt = bt(38485),
      Qt = bt(38155),
      Ct = bt(1880),
      Jt = bt(19);
    const Vt = {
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
    const pt = 32;

    function It(tt, jt, bt, dt) {
      return {
        tag: "line",
        attrs: {
          x1: tt,
          y1: jt,
          x2: bt,
          y2: dt,
          "stroke-width": arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 2
        }
      }
    }

    function Tt(tt) {
      return {
        tag: "circle",
        attrs: {
          cx: pt,
          cy: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pt,
          r: tt,
          class: "Fill"
        }
      }
    }

    function nt(tt, jt) {
      return {
        tag: "path",
        attrs: {
          d: tt,
          "stroke-width": jt
        }
      }
    }

    function ot(tt, jt, bt) {
      return {
        tag: "circle",
        attrs: {
          cx: pt,
          cy: pt,
          r: tt,
          "stroke-width": jt,
          class: bt
        }
      }
    }

    function rt(tt, jt, bt) {
      return {
        tag: "text",
        attrs: {
          x: tt,
          y: jt,
          class: "Fill Label"
        },
        text: bt
      }
    }
    const it = {
      pistol: tt => [It(pt, pt - tt - 5, pt, pt - tt), It(pt - tt - 5, pt, pt - tt, pt), It(pt + tt, pt, pt + tt + 5, pt), Tt(1.4)],
      rifle: tt => [It(pt, pt - tt - 8, pt, pt - tt), It(pt, pt + tt, pt, pt + tt + 8), It(pt - tt - 8, pt, pt - tt, pt), It(pt + tt, pt, pt + tt + 8, pt), Tt(1)],
      smg: tt => {
        const jt = Math.PI / 2,
          bt = [];
        for (let Wt = 0; Wt < 4; Wt++) bt.push((qt = Wt * jt + .35, Kt = (Wt + 1) * jt - .35, nt(`M${pt+(dt=6+tt)*Math.cos(qt)} ${pt+dt*Math.sin(qt)} A${dt} ${dt} 0 0 1 ${pt+dt*Math.cos(Kt)} ${pt+dt*Math.sin(Kt)}`, 2)));
        var dt, qt, Kt;
        return [...bt, Tt(1.4)]
      },
      shotgun: tt => [ot(tt, 3, "Ring Outline"), ot(tt, 1.5, "Ring")],
      marksman: tt => [nt(`M${26-tt/2} ${39+tt/2} L32 33 L${38+tt/2} ${39+tt/2}`, 2), It(14 - tt, pt, 24 - tt, pt, 1.5), It(40 + tt, pt, 50 + tt, pt, 1.5), It(14 - tt, 30, 14 - tt, 34, 1.5), It(50 + tt, 30, 50 + tt, 34, 1.5)],
      machineGun: tt => {
        const jt = 10 + tt,
          bt = [];
        for (const [dt, qt] of [
            [-1, -1],
            [1, -1],
            [-1, 1],
            [1, 1]
          ]) bt.push(nt(`M${pt+dt*jt} ${pt+qt*(jt-5)} L${pt+dt*jt} ${pt+qt*jt} L${pt+dt*(jt-5)} ${pt+qt*jt}`, 2));
        return [...bt, It(pt, 28, pt, 36, 1.5), It(28, pt, 36, pt, 1.5)]
      },
      launcher: () => [It(14, 30, 50, 30, 1.5), It(pt, 24, pt, 52, 1.5), It(28, 38, 36, 38, 1.5), It(29, 44, 35, 44, 1.5), It(30, 50, 34, 50, 1.5), rt(38, 40, "100"), rt(37, 46, "200"), Tt(1.4, 30)],
      melee: () => [nt("M32 26 L38 32 L32 38 L26 32 Z", 1.5), Tt(1.2)],
      throwable: () => [Tt(1.6)]
    };

    function Rt(tt) {
      let {
        tag: jt,
        attrs: bt,
        text: dt
      } = tt, qt = `<${jt}`;
      for (const [Kt, Wt] of Object.entries(bt)) qt += ` ${Kt}="${Wt}"`;
      return void 0 === dt ? `${qt}/>` : `${qt}>${dt}</${jt}>`
    }
    class zt {
      constructor(tt, jt) {
        this.api = tt, this.localPlayerId = jt, this.element = null, this.drawnFamily = null, this.shapes = [], this.drawnGap = 0, this.coneDrawn = !1, this.drawnVisible = null, this.drawnPressed = null, this.shownRadius = 0, this.ownsCrosshair = !1, this.enabled = !0, this.sniperOverlay = !1, this.mouseDown = !1, this.gapPerVh = 0, this.tokens = void 0, this.bindElement = tt => {
          this.element = tt, this.drawnFamily = null, this.drawnVisible = null, this.drawnPressed = null, tt && !this.enabled && (tt.style.display = "none")
        }, this.measure = () => {
          this.gapPerVh = window.innerHeight / 100 * (64 / (4 * (0, Ct.getRemInPx)()))
        }, this.tokens = [Jt.k.subscribe("aimingOverlay", (tt => {
          this.sniperOverlay = "sniper" === tt
        })), Jt.k.subscribe("mouseState", (tt => {
          let {
            isDown: jt
          } = tt;
          this.mouseDown = jt
        }))], window.addEventListener("resize", this.measure), this.measure()
      }
      TY(tt) {
        tt !== this.enabled && (this.enabled = tt, this.drawnVisible = null, tt || (this.setOwnsCrosshair(!1), this.element && (this.element.style.display = "none")))
      }
      frame(tt, jt) {
        var bt, dt;
        if (!this.enabled) return;
        const {
          api: qt
        } = this, Kt = qt.isAlive(this.localPlayerId) && null !== (bt = null === (dt = qt.Ndt(this.localPlayerId)) || void 0 === dt ? void 0 : dt.name) && void 0 !== bt ? bt : null, Wt = (Dt = Kt) && Vt[Dt] || null;
        var Dt;
        if (this.setOwnsCrosshair(null !== Wt), !this.element) return;
        const Qt = qt.getHeldGunInaccuracy(),
          Ct = null !== Qt,
          Jt = null !== Wt && !this.sniperOverlay && qt.isCrosshairShown();
        if (Jt !== this.drawnVisible && (this.drawnVisible = Jt, this.element.style.display = Jt ? "block" : "none"), !Jt) return;
        const pt = Ct ? function(tt) {
            return "launcher" === tt || "melee" === tt || "throwable" === tt ? "none" : "shotgun" === tt ? "cone" : "offset"
          }(Wt) : "none",
          It = null !== Qt && void 0 !== Qt ? Qt : 0;
        "cone" === pt ? this.drawCone(Wt, this.coneRadiusVh(It, jt) * this.gapPerVh, tt) : (this.coneDrawn = !1, this.draw(Wt, "none" === pt ? 2 : this.offsetGap(It)));
        const Tt = !Ct && this.mouseDown;
        Tt !== this.drawnPressed && (this.drawnPressed = Tt, this.element.classList.toggle("Pressed", Tt))
      }
      dispose() {
        for (const tt of this.tokens) Jt.k.unsubscribe(tt);
        window.removeEventListener("resize", this.measure), this.setOwnsCrosshair(!1)
      }
      draw(tt, jt) {
        var bt, dt;
        tt !== this.drawnFamily ? (this.drawnFamily = tt, this.drawnGap = jt, this.element.innerHTML = function(tt, jt) {
          return `<svg viewBox="0 0 64 64">${it[tt](jt).map(Rt).join("")}</svg>`
        }(tt, jt), this.shapes = Array.from(null !== (bt = null === (dt = this.element.firstElementChild) || void 0 === dt ? void 0 : dt.children) && void 0 !== bt ? bt : [])) : jt !== this.drawnGap && (this.drawnGap = jt, function(tt, jt, bt) {
          const dt = it[jt](bt);
          for (let qt = 0; qt < dt.length; qt++)
            for (const [jt, bt] of Object.entries(dt[qt].attrs)) {
              const dt = String(bt);
              tt[qt].getAttribute(jt) !== dt && tt[qt].setAttribute(jt, dt)
            }
        }(this.shapes, tt, jt))
      }
      drawCone(tt, jt, bt) {
        tt === this.drawnFamily && this.coneDrawn ? this.shownRadius += (jt - this.shownRadius) * (1 - Math.exp(-bt / 80)) : this.shownRadius = jt, this.coneDrawn = !0, this.draw(tt, Math.round(4 * this.shownRadius) / 4)
      }
      coneRadiusVh(tt, jt) {
        if (!(jt > 0)) return 1;
        const bt = tt * Dt.l / 2;
        return Math.max(50 * Math.tan(bt) / jt, 1)
      }
      offsetGap(tt) {
        const jt = 2 + ((0, Qt.c)(tt) - 1) * this.gapPerVh;
        return Math.min(24, Math.round(2 * jt) / 2)
      }
      setOwnsCrosshair(tt) {
        tt !== this.ownsCrosshair && (this.ownsCrosshair = tt, document.body.classList.toggle("FrontlineCustomCrosshair", tt))
      }
    }
    var lt = bt(1116),
      Bt = bt.n(lt),
      Yt = bt(38134),
      Nt = bt(38187),
      vt = bt(1204),
      Ot = bt(1539),
      St = bt(38140),
      Mt = bt(40959),
      Ht = bt(40962);
    const ct = "frontlineHudChanged",
      st = "frontlineScoreboardChanged";
    class mt {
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
      RJ(tt) {
        this.wire = tt, Jt.k.kC(ct, tt, !0)
      }
      receiveScoreboard(tt) {
        const jt = "scoreboard" === tt[0] ? (0, Ht.d)(tt[5], this.scoreboard.endsAt) : 0;
        this.scoreboard = {
          wire: tt,
          endsAt: jt
        }, Jt.k.kC(st, this.scoreboard, !0)
      }
    }
    var et = bt(1317);
    const Ut = {
      Red: "frontlineHud:teamRed",
      Blue: "frontlineHud:teamBlue"
    };

    function Gt(tt) {
      let {
        className: jt,
        point: bt
      } = tt;
      const [dt, qt, Kt, Wt, Dt, Qt] = bt;
      return (0, et.jsxs)("div", {
        className: Bt()(jt, `Owner-${qt||"None"}`, `Leader-${Wt||"None"}`, {
          Contested: Dt,
          Here: Qt
        }),
        children: [(0, et.jsx)("span", {
          className: "FrontlinePointLetter",
          children: dt
        }), (0, et.jsx)("i", {
          className: "FrontlinePointFill",
          style: {
            width: `${Kt}%`
          }
        })]
      })
    }
    const xt = (0, qt.memo)((function(tt) {
        let {
          points: jt,
          markers: bt
        } = tt;
        const {
          t: dt
        } = (0, vt.J)();
        return jt ? (0, et.jsx)("div", {
          className: "FrontlinePointMarkers",
          children: jt.map((tt => {
            const [jt, , , , , , , qt] = tt;
            return (0, et.jsxs)("div", {
              ref: bt.points.bindMarker(jt),
              className: "FrontlinePointMarker",
              children: [(0, et.jsx)(Gt, {
                className: "FrontlinePointMarkerTile",
                point: tt
              }), (0, et.jsxs)("div", {
                className: "FrontlinePointMarkerLabels",
                children: [qt && (0, et.jsx)("span", {
                  className: Bt()("FrontlinePointMarkerHomeTurf", `Team-${qt}`),
                  children: dt("frontlineHud:homeTurf", {
                    team: dt(Ut[qt])
                  })
                }), (0, et.jsx)("span", {
                  className: "FrontlinePointMarkerDistance"
                })]
              })]
            }, jt)
          }))
        }) : null
      })),
      ht = {
        capturing: "frontlineHud:capturing",
        contesting: "frontlineHud:contesting",
        defending: "frontlineHud:defending",
        captured: "frontlineHud:captured"
      },
      Zt = {
        captured: "frontlineHud:capturedTag",
        lost: "frontlineHud:lostTag",
        milestone: "frontlineHud:milestoneTag",
        nearVictory: "frontlineHud:nearVictoryTag",
        reinforcements: "frontlineHud:reinforcementsTag"
      };

    function Pt(tt) {
      let {
        hud: jt,
        crosshair: bt,
        damage: dt,
        markers: qt
      } = tt;
      const Kt = (0, Ot.j)(ct, jt.getWire()),
        Wt = (0, Ot.j)(st, jt.getScoreboard());
      return (0, et.jsxs)(et.Fragment, {
        children: [(0, et.jsx)(Mt.c, {
          controller: dt
        }), (0, et.jsx)(xt, {
          points: "scoreboard" === Wt.wire[0] ? Wt.wire[6] : null,
          markers: qt
        }), (0, et.jsx)(gt, {
          view: Wt
        }), (0, et.jsx)("div", {
          className: "FrontlineReticle",
          ref: bt.bindElement
        }), (0, et.jsx)(Yt.f, {
          children: (0, et.jsx)(ut, {
            wire: Kt
          })
        })]
      })
    }
    const ut = (0, qt.memo)((function(tt) {
        let {
          wire: jt
        } = tt;
        const {
          t: bt
        } = (0, vt.J)();
        if ("capture" === jt[0]) {
          const [, tt, dt, qt, Kt, Wt, Dt] = jt, Qt = Math.round(qt / 100 * 24);
          return (0, et.jsxs)("div", {
            className: Bt()("FrontlinePlate", `Status-${dt}`, `Leader-${Kt||"None"}`),
            children: [(0, et.jsx)(yt, {}), (0, et.jsxs)("div", {
              className: "FrontlinePlateRow",
              children: [(0, et.jsx)("span", {
                className: "FrontlineObjective",
                children: tt
              }), (0, et.jsxs)("div", {
                className: "FrontlinePlateMiddle",
                children: [(0, et.jsx)("div", {
                  className: "FrontlinePlateMeta",
                  children: bt("frontlineHud:objective", {
                    point: tt,
                    friendly: Wt,
                    enemy: Dt
                  })
                }), (0, et.jsx)("div", {
                  className: "FrontlinePlateStatus",
                  children: bt(ht[dt])
                })]
              }), (0, et.jsxs)("span", {
                className: "FrontlinePercent",
                children: [String(qt).padStart(3, "0"), (0, et.jsx)("small", {
                  children: "%"
                })]
              })]
            }), (0, et.jsx)(Et, {
              segments: 24,
              lit: Qt
            })]
          })
        }
        if ("alert" === jt[0]) {
          const [, tt, dt, qt] = jt;
          return (0, et.jsxs)("div", {
            className: Bt()("FrontlinePlate", "FrontlineAlert", `Tone-${qt}`),
            children: [(0, et.jsx)(yt, {}), (0, et.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: bt(Zt[tt])
            }), (0, et.jsx)("div", {
              className: "FrontlinePlateStatus",
              children: dt
            })]
          })
        }
        return null
      })),
      gt = (0, qt.memo)((function(tt) {
        let {
          view: jt
        } = tt;
        const {
          t: bt
        } = (0, vt.J)(), dt = (0, qt.useRef)(null), Kt = function(tt, jt) {
          const [bt, dt] = (0, qt.useState)(!1);
          return (0, qt.useLayoutEffect)((() => {
            const jt = tt.current;
            if (!jt) return;
            const bt = document.querySelector(`.${Nt.g}`),
              qt = document.querySelector(`.${Nt.h}`),
              Kt = () => {
                var tt;
                const Kt = jt.querySelector(".FrontlineTeamTrack"),
                  Wt = (0, Ct.getRemInPx)(),
                  Dt = jt.getBoundingClientRect().width - 2 * (null !== (tt = null === Kt || void 0 === Kt ? void 0 : Kt.getBoundingClientRect().width) && void 0 !== tt ? tt : 0),
                  Qt = window.innerWidth / 2,
                  Jt = bt ? bt.getBoundingClientRect().right : 0,
                  Vt = qt ? qt.getBoundingClientRect().left : window.innerWidth,
                  pt = Math.min(Qt - Jt, Vt - Qt) - Nt.c - Dt / 2,
                  It = pt < 6 * Wt,
                  Tt = It ? (window.innerWidth - Dt) / 2 - Nt.c : pt;
                jt.style.setProperty("--frontlineTrackWidth", `${Math.max(0,Math.floor(Math.min(Tt,14*Wt)))}px`), dt(It)
              };
            Kt();
            const Wt = new ResizeObserver(Kt);
            for (const tt of [jt, bt, qt]) tt && Wt.observe(tt);
            return window.addEventListener("resize", Kt), () => {
              Wt.disconnect(), window.removeEventListener("resize", Kt)
            }
          }), [tt, jt]), bt
        }(dt, "scoreboard" === jt.wire[0]);
        if ("scoreboard" !== jt.wire[0]) return null;
        const [, Wt, Dt, Qt, Jt, , Vt] = jt.wire, pt = "Red" === Wt ? "Blue" : "Red";
        return (0, et.jsxs)("div", {
          className: Bt()("FrontlineScoreboardContainer", {
            Below: Kt
          }),
          children: [(0, et.jsxs)("div", {
            ref: dt,
            className: "FrontlineScoreboard",
            children: [(0, et.jsx)(yt, {}), (0, et.jsx)(Xt, {
              team: Wt,
              tickets: Dt,
              goal: Jt,
              side: "Friendly"
            }), (0, et.jsx)("div", {
              className: "FrontlinePoints",
              children: Vt.map((tt => (0, et.jsx)(Gt, {
                className: "FrontlinePoint",
                point: tt
              }, tt[0])))
            }), (0, et.jsx)(Xt, {
              team: pt,
              tickets: Qt,
              goal: Jt,
              side: "Enemy"
            })]
          }), (0, et.jsxs)("div", {
            className: "FrontlineClockTab",
            children: [(0, et.jsx)(Ft, {
              endsAt: jt.endsAt
            }), (0, et.jsx)("div", {
              className: "FrontlinePlateMeta",
              children: bt("frontlineHud:ticketGoal", {
                goal: Jt
              })
            })]
          })]
        })
      }));

    function Xt(tt) {
      let {
        team: jt,
        tickets: bt,
        goal: dt,
        side: qt
      } = tt;
      const {
        t: Kt
      } = (0, vt.J)(), Wt = String(bt).padStart(3, "0"), Dt = Wt.search(/[1-9]/), Qt = -1 === Dt ? Wt : Wt.slice(0, Dt), Ct = Math.min(20, Math.floor(bt / dt * 20));
      return (0, et.jsxs)("div", {
        className: Bt()("FrontlineTeamScore", qt, `Team-${jt}`),
        children: [(0, et.jsxs)("div", {
          className: "FrontlineTickets",
          children: [(0, et.jsx)("span", {
            className: "Lead",
            children: Qt
          }), -1 !== Dt && Wt.slice(Dt)]
        }), (0, et.jsxs)("div", {
          className: "FrontlineTeamTrack",
          children: [(0, et.jsx)("div", {
            className: "FrontlinePlateMeta",
            children: Kt(Ut[jt])
          }), (0, et.jsx)(Et, {
            segments: 20,
            lit: Ct
          })]
        })]
      })
    }

    function Et(tt) {
      let {
        segments: jt,
        lit: bt
      } = tt;
      return (0, et.jsx)("div", {
        className: "FrontlineBar",
        children: Array.from({
          length: jt
        }, ((tt, jt) => (0, et.jsx)("i", {
          className: Bt()({
            Lit: jt < bt
          })
        }, jt)))
      })
    }

    function Ft(tt) {
      let {
        endsAt: jt
      } = tt;
      const bt = (0, St.h)(jt);
      return (0, et.jsx)("div", {
        className: Bt()("FrontlineClock", {
          Urgent: bt <= 60
        }),
        children: (0, St.d)(bt)
      })
    }

    function yt() {
      return (0, et.jsxs)(et.Fragment, {
        children: [(0, et.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, et.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        })]
      })
    }
    var Lt = bt(40967);
    class kt {
      constructor(tt) {
        this.hud = tt, this.points = new Lt.c({
          labels: "FrontlinePointMarkerLabels",
          distance: "FrontlinePointMarkerDistance"
        }, "frontlineHud:markerDistance")
      }
      frame(tt, jt) {
        this.points.setRender(tt);
        const bt = this.hud.getScoreboard().wire;
        if ("scoreboard" === bt[0] && this.points.hasMarkers())
          for (const [dt, , , , , , qt] of bt[6]) qt && this.points.update(dt, qt[0], qt[1] + 2.5, qt[2], jt)
      }
    }
    var ft = bt(7381),
      wt = bt(3702);
    const At = "frontlineRoundEndChanged";
    class tj {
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
      RJ(tt) {
        const jt = "roundEnd" === tt[0] ? performance.now() + tt[5] : 0;
        this.view = {
          wire: tt,
          key: this.view.key + 1,
          endsAt: jt
        }, Jt.k.kC(At, this.view, !0)
      }
    }
    var jj = bt(2993);
    const bj = (0, qt.lazy)((() => (0, wt.d)(Promise.all([bt.e(267), bt.e(229)]).then((() => bt(54139))), (tt => tt.FrontlineMvpLineup)))),
      dj = [4800, 4e3, 3200],
      qj = [1, 0, 2],
      Kj = {
        victory: "frontlineRoundEnd:victory",
        defeat: "frontlineRoundEnd:defeat",
        draw: "frontlineRoundEnd:draw"
      },
      Wj = ["frontlineRoundEnd:mvp", "frontlineRoundEnd:second", "frontlineRoundEnd:third"];

    function Dj(tt) {
      let {
        controller: jt
      } = tt;
      const bt = (0, Ot.j)(At, jt.getView()),
        dt = (0, St.e)(bt.endsAt);
      return "roundEnd" !== bt.wire[0] || 1e3 * dt < -2e3 ? null : (0, et.jsx)(aj, {
        wire: bt.wire,
        secondsLeft: Math.max(0, Math.ceil(dt))
      }, bt.key)
    }
    const aj = (0, qt.memo)((function(tt) {
      let {
        wire: jt,
        secondsLeft: bt
      } = tt;
      const {
        t: Kt
      } = (0, vt.J)();
      (0, qt.useEffect)((() => (0, jj.d)()), []);
      const [, Wt, Dt, Qt, Ct, , Jt, Vt] = jt, pt = (0, qt.useMemo)((() => qj.filter((tt => tt < Vt.length))), [Vt]), It = (0, qt.useMemo)((() => pt.map((tt => {
        const [, , , , , jt, bt] = Vt[tt];
        return {
          cosmetics: dt.map(((tt, bt) => [tt, jt[bt]])),
          size: 0 === tt ? 1.15 : .85,
          heldGun: {
            name: bt,
            aimed: 0 === tt
          },
          showAfterMs: dj[tt]
        }
      }))), [Vt, pt]);
      return (0, et.jsxs)("div", {
        className: Bt()("FrontlineRoundEnd", `Result-${Wt}`),
        style: {
          "--titleRiseMs": "2600ms"
        },
        children: [(0, et.jsx)("div", {
          className: "FrontlineRoundEndVeil"
        }), (0, et.jsxs)("div", {
          className: "FrontlineRoundEndTitle",
          children: [(0, et.jsxs)("div", {
            className: "FrontlineRoundEndResult",
            children: [(0, et.jsx)("i", {
              className: "FrontlineBracket TopLeft"
            }), (0, et.jsx)("i", {
              className: "FrontlineBracket BottomRight"
            }), (Tt = Kt(Kj[Wt]), /\p{Script=Arabic}/u.test(Tt) ? [Tt] : (0, ft.d)(Tt)).map(((tt, jt) => (0, et.jsx)("span", {
              style: {
                "--letter": jt
              },
              children: tt
            }, jt)))]
          }), (0, et.jsxs)("div", {
            className: "FrontlineRoundEndScore",
            children: [Dt && "victory" === Wt && (0, et.jsx)("span", {
              className: "FrontlineRoundEndComeback",
              children: Kt("frontlineRoundEnd:comeback")
            }), (0, et.jsxs)("span", {
              className: "FrontlineRoundEndTickets",
              children: [(0, et.jsx)("b", {
                className: "Friendly",
                children: Qt
              }), " \u2013 ", (0, et.jsx)("b", {
                className: "Enemy",
                children: Ct
              })]
            })]
          })]
        }), pt.length > 0 && (0, et.jsxs)("div", {
          className: "FrontlineRoundEndMvps",
          style: {
            "--columns": pt.length
          },
          children: [(0, et.jsx)(qt.Suspense, {
            fallback: null,
            children: (0, et.jsx)(bj, {
              className: "FrontlineRoundEndLineup",
              players: It
            })
          }), pt.map((tt => (0, et.jsx)(Qj, {
            mvp: Vt[tt],
            place: tt
          }, tt)))]
        }), (0, et.jsx)("div", {
          className: "FrontlineRoundEndNext",
          children: Kt("frontlineRoundEnd:nextFront", {
            map: Jt,
            seconds: String(bt)
          })
        })]
      });
      var Tt
    }));

    function Qj(tt) {
      let {
        mvp: jt,
        place: bt
      } = tt;
      const {
        t: dt
      } = (0, vt.J)(), [qt, Kt, Wt, Dt, Qt] = jt, [Ct, Jt] = dt(function(tt, jt) {
        return 1 === jt && "damage" !== tt ? `frontlineRoundEnd:${tt}One` : `frontlineRoundEnd:${tt}`
      }(Wt, Dt), {
        name: "\0",
        count: Dt.toLocaleString()
      }).split("\0");
      return (0, et.jsxs)("div", {
        className: Bt()("FrontlineMvpCard", `Place-${bt+1}`, `Team-${Kt}`),
        style: {
          "--revealMs": `${dj[bt]}ms`
        },
        children: [(0, et.jsx)("i", {
          className: "FrontlineBracket TopRight"
        }), (0, et.jsx)("i", {
          className: "FrontlineBracket BottomLeft"
        }), (0, et.jsx)("div", {
          className: "FrontlineMvpPlace",
          children: dt(Wj[bt])
        }), (0, et.jsxs)("div", {
          className: "FrontlineMvpLine",
          children: [Ct, (0, et.jsx)("span", {
            className: "FrontlineMvpName",
            children: qt
          }), Jt]
        }), (0, et.jsx)("div", {
          className: "FrontlineMvpKit",
          children: Qt
        })]
      })
    }
    const Cj = function(tt, jt, bt, dt) {
      let {
        localPlayerId: Dt
      } = dt;
      const Qt = new mt,
        Ct = new tj;
      let Jt = null,
        Vt = null,
        pt = null,
        It = null,
        Tt = null,
        nt = [!1, !1];
      const ot = () => {
        var tt, jt;
        const [bt, dt] = nt;
        null === (tt = Vt) || void 0 === tt || tt.TY(!bt), null === (jt = pt) || void 0 === jt || jt.TY(!dt)
      };
      return {
        onCreate: tt => {
          Jt = tt, Vt = new zt(tt, Dt), pt = new Wt.e(tt, Dt), It = new kt(Qt), ot(), Tt = (0, Kt.K)((0, qt.createElement)(qt.Fragment, null, (0, qt.createElement)(Pt, {
            hud: Qt,
            crosshair: Vt,
            damage: pt,
            markers: It
          }), (0, qt.createElement)(Dj, {
            controller: Ct
          })))
        },
        onClose: () => {
          var tt, jt, bt, dt;
          null === (tt = Tt) || void 0 === tt || tt(), null === (jt = Vt) || void 0 === jt || jt.dispose(), Vt = null, null === (bt = pt) || void 0 === bt || bt.dispose(), pt = null, null === (dt = It) || void 0 === dt || dt.points.dispose(), It = null, Jt = null
        },
        onAfterRender: (tt, jt) => {
          var bt, dt, qt, Kt, Wt;
          null === (bt = Vt) || void 0 === bt || bt.frame(tt, jt.tanHalfFovY), null === (dt = pt) || void 0 === dt || dt.frame(jt.cameraHeading), null === (qt = It) || void 0 === qt || qt.frame(jt, null !== (Kt = null === (Wt = Jt) || void 0 === Wt ? void 0 : Wt.getPositionView(Dt)) && void 0 !== Kt ? Kt : null)
        },
        onReceivedMessageFromServer: (tt, jt) => {
          "frontlineHud" === tt ? Qt.RJ(jt) : "frontlineScoreboard" === tt ? Qt.receiveScoreboard(jt) : "frontlineRoundEnd" === tt ? Ct.RJ(jt) : "frontlinePrefs" === tt && (nt = jt, ot())
        }
      }
    }
  },
  40959: (tt, jt, bt) => {
    bt.d(jt, {
      c: () => Kt
    });
    var dt = bt(44),
      qt = bt(1317);
    const Kt = (0, dt.memo)((function(tt) {
      let {
        controller: jt
      } = tt;
      return (0, qt.jsxs)("div", {
        className: "DamageFeedback",
        ref: jt.bindElement,
        children: [(0, qt.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, qt.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, qt.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  40950: (tt, jt, bt) => {
    bt.d(jt, {
      e: () => Dt
    });
    var dt = bt(19);
    const qt = "DamageFeedbackArcsShown",
      Kt = .45,
      Wt = .2;
    class Dt {
      constructor(tt, jt) {
        let {
          arcs: bt = !0,
          edgeGlow: qt = !0,
          lowHealthShade: Kt = !0,
          enabled: Wt = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = tt, this.localPlayerId = jt, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Zq = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.bindElement = tt => {
          var jt, bt;
          this.clearHits(), this.root = tt, this.lowLayer = null !== (jt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackLow")) && void 0 !== jt ? jt : null, this.arcLayer = null !== (bt = null === tt || void 0 === tt ? void 0 : tt.querySelector(".DamageFeedbackArcs")) && void 0 !== bt ? bt : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: bt,
          edgeGlow: qt,
          lowHealthShade: Kt
        }, this.enabled = Wt, this.token = dt.k.subscribe("damagedByOtherPlayer", (tt => {
          let {
            direction: jt,
            xq: bt
          } = tt;
          this.onHurt(jt, bt)
        })), this.syncHealth(), this.showCustomDamage()
      }
      TY(tt) {
        tt !== this.enabled && (this.enabled = tt, this.showCustomDamage(), tt || this.clearHits(), this.showRoot())
      }
      frame(tt) {
        this.syncHealth(), this.cameraHeading = tt;
        for (const jt of this.arcs) this.drawArcAngle(jt)
      }
      dispose() {
        dt.k.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(qt)
      }
      showCustomDamage() {
        document.body.classList.toggle(qt, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        const tt = this.api.getClientOption(this.localPlayerId, "_health"),
          jt = this.api.getClientOption(this.localPlayerId, "_shield"),
          bt = this.api.getClientOption(this.localPlayerId, "_totalMaxHealth");
        if (Object.is(tt, this.readHealth) && Object.is(jt, this.readShield) && Object.is(bt, this.readMaxHealth)) return;
        if (this.readHealth = tt, this.readShield = jt, this.readMaxHealth = bt, null === tt || void 0 === tt || !bt) return this.lastHealthPool = null, this.maxHealth = null, this.Zq = 1, this.dead = !1, void this.drawLow();
        const dt = tt + (null !== jt && void 0 !== jt ? jt : 0);
        if (null !== this.lastHealthPool && dt < this.lastHealthPool) {
          const tt = performance.now(),
            jt = (this.lastHealthPool - dt) / bt;
          this.lastDrop = tt - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + jt,
            at: this.lastDrop.at
          } : {
            frac: jt,
            at: tt
          }
        }
        this.dead = tt <= 0, this.dead && this.clearHits(), this.lastHealthPool = dt, this.maxHealth = bt, this.Zq = tt > 0 ? tt / bt : 1, this.drawLow()
      }
      onHurt(tt, jt) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const bt = Math.min(1, this.takeDamageFrac(jt) / .3);
        null !== tt && this.parts.arcs && this.showArc(tt, bt), this.parts.edgeGlow && this.flashEdge(null === tt ? null : tt - this.cameraHeading, .4 + .6 * bt)
      }
      takeDamageFrac(tt) {
        if (void 0 !== tt && this.maxHealth) return tt / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: jt
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, jt
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const tt = Ct((Kt - this.Zq) / .25),
          jt = Ct((Wt - this.Zq) / .15000000000000002),
          bt = this.Zq < Kt;
        this.lowLayer.classList.toggle("Active", bt), this.lowLayer.classList.toggle("Critical", this.Zq < Wt), this.lowLayer.style.opacity = String(bt ? .55 + .3 * tt + .15 * jt : 0)
      }
      showArc(tt, jt) {
        var bt, dt;
        if (!this.arcLayer) return;
        let qt = this.arcs.find((jt => Qt(jt.direction, tt) < .6));
        if (!qt) {
          const jt = document.createElement("div");
          jt.className = "DamageFeedbackArc", jt.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(jt), qt = {
            element: jt,
            direction: tt,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(qt)
        }
        qt.direction = tt, this.drawArcAngle(qt);
        const Kt = qt.fade ? Number(getComputedStyle(qt.element).opacity) : 0;
        null === (bt = qt.fade) || void 0 === bt || bt.cancel(), null === (dt = qt.pop) || void 0 === dt || dt.cancel(), qt.element.style.opacity = "1";
        const Wt = qt.element.animate([{
          opacity: Kt
        }, {
          opacity: 1
        }], 144);
        qt.fade = Wt, qt.pop = qt.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * jt
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Dt = qt;
        Wt.onfinish = () => {
          if (Dt.fade !== Wt) return;
          const tt = Dt.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          tt.startTime = Wt.startTime, Dt.fade = tt, tt.onfinish = () => {
            Dt.fade === tt && (Dt.element.remove(), Jt(this.arcs, Dt))
          }
        }
      }
      drawArcAngle(tt) {
        const jt = tt.direction - this.cameraHeading;
        (null === tt.drawnAngle || Math.abs(jt - tt.drawnAngle) > .005) && (tt.drawnAngle = jt, tt.element.style.rotate = `${jt}rad`)
      }
      flashEdge(tt, jt) {
        var bt, dt, qt;
        if (!this.root) return;
        let Kt = this.flashes.find((jt => null === jt.angle || null === tt ? jt.angle === tt : Qt(jt.angle, tt) < .5));
        if (!Kt) {
          const jt = document.createElement("div");
          jt.className = "DamageFeedbackFlash";
          const bt = jt.appendChild(document.createElement("div"));
          bt.className = "DamageFeedbackFlashGlow", this.root.insertBefore(jt, this.arcLayer), Kt = {
            element: jt,
            glow: bt,
            angle: tt,
            level: 0,
            animation: null
          }, this.flashes.push(Kt)
        }
        const Wt = null === (bt = Kt.animation) || void 0 === bt || null === (dt = bt.effect) || void 0 === dt ? void 0 : dt.getComputedTiming().progress,
          Dt = null === Wt || void 0 === Wt ? 0 : Kt.level * (1 - Wt);
        Kt.level = Math.min(1, Math.max(jt, Dt + .6 * jt)), Kt.angle = tt;
        const {
          x: Ct,
          y: Vt,
          rx: pt,
          ry: It
        } = function(tt, jt) {
          const bt = window.innerWidth,
            dt = window.innerHeight;
          if (null === tt) return {
            x: bt / 2,
            y: dt / 2,
            rx: 0,
            ry: 0
          };
          const qt = Math.sin(tt),
            Kt = -Math.cos(tt),
            Wt = bt / 2 / Math.max(1e-6, Math.abs(qt)),
            Dt = dt / 2 / Math.max(1e-6, Math.abs(Kt)),
            Qt = Math.min(Wt, Dt),
            Ct = Math.round(bt / 2 + qt * Qt),
            Jt = Math.round(dt / 2 + Kt * Qt),
            Vt = dt / 100 * (.85 + .25 * jt),
            pt = Wt <= Dt,
            It = Math.round((pt ? 30 : 74) * Vt),
            Tt = Math.round((pt ? 58 : 26) * Vt);
          return {
            x: Ct,
            y: Jt,
            rx: It,
            ry: Tt
          }
        }(tt, Kt.level), {
          style: Tt
        } = Kt.glow;
        Kt.glow.classList.toggle("Everywhere", null === tt), Tt.setProperty("--glowX", `${Ct}px`), Tt.setProperty("--glowY", `${Vt}px`), Tt.setProperty("--glowRx", `${pt}px`), Tt.setProperty("--glowRy", `${It}px`), Kt.element.style.transformOrigin = `${Ct}px ${Vt}px`, null === (qt = Kt.animation) || void 0 === qt || qt.cancel();
        const nt = Kt.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Kt.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Kt.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Kt.level
        });
        Kt.animation = nt;
        const ot = Kt;
        nt.onfinish = () => {
          ot.animation === nt && (ot.element.remove(), Jt(this.flashes, ot))
        }
      }
      clearHits() {
        for (const dt of this.arcs) {
          var tt, jt;
          null === (tt = dt.fade) || void 0 === tt || tt.cancel(), dt.fade = null, null === (jt = dt.pop) || void 0 === jt || jt.cancel(), dt.element.remove()
        }
        this.arcs.length = 0;
        for (const dt of this.flashes) {
          var bt;
          null === (bt = dt.animation) || void 0 === bt || bt.cancel(), dt.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function Qt(tt, jt) {
      return Math.abs(Math.atan2(Math.sin(tt - jt), Math.cos(tt - jt)))
    }

    function Ct(tt) {
      return Math.max(0, Math.min(1, tt))
    }

    function Jt(tt, jt) {
      const bt = tt.indexOf(jt); - 1 !== bt && tt.splice(bt, 1)
    }
  },
  7381: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => qt
    });
    const dt = "function" === typeof Intl.Segmenter ? new Intl.Segmenter(void 0, {
      granularity: "grapheme"
    }) : null;

    function qt(tt) {
      return null === dt ? Array.from(tt) : Array.from(dt.segment(tt), (tt => {
        let {
          segment: jt
        } = tt;
        return jt
      }))
    }
  },
  39960: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => Wt,
      f: () => Kt
    });
    const dt = new WeakMap;

    function qt(tt) {
      let jt = dt.get(tt);
      return jt || (jt = {
        hidden: tt.hidden,
        x: NaN,
        y: NaN
      }, dt.set(tt, jt)), jt
    }

    function Kt(tt, jt) {
      const bt = qt(tt);
      bt.hidden !== jt && (bt.hidden = jt, tt.hidden = jt)
    }

    function Wt(tt, jt, bt) {
      const dt = qt(tt);
      dt.x === jt && dt.y === bt || (dt.x = jt, dt.y = bt, tt.style.translate = `${jt}vw ${bt}vh`)
    }
  },
  38511: (tt, jt, bt) => {
    bt.d(jt, {
      d: () => dt
    });
    const dt = {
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
for (const tt in modules) Object.freeze(modules[tt]);