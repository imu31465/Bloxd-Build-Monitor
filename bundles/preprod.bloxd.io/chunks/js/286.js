export const id = 286;
export const ids = [286];
export const modules = {
  38704: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => UD
    });
    var kD = FD(6745),
      sD = FD(6733);

    function UD(DD) {
      let {
        children: JD,
        showing: FD,
        globallyUniqueKey: UD,
        alwaysMountChildren: xD = !1,
        doGameplayStartStopOnShow: dD = !0,
        keepsMovement: uD = !1
      } = DD;
      return (0, sD.b)(!0, FD, UD, uD), (0, kD.b)(dD, FD), FD || xD ? JD : null
    }
  },
  39071: (DD, JD, FD) => {
    FD.d(JD, {
      C: () => fD,
      F: () => tD,
      G: () => cD,
      d: () => BD,
      e: () => GD,
      f: () => hD,
      h: () => rD,
      k: () => uD,
      n: () => pD,
      q: () => zD,
      t: () => jD,
      x: () => LD,
      z: () => SD
    });
    var kD = FD(66),
      sD = FD(4812),
      UD = FD(4261),
      xD = FD(22),
      dD = FD(6432);
    const uD = 8,
      pD = "InGameHeaderContainer",
      zD = "TopRightElements",
      jD = "TopRightAlerts";

    function tD(DD) {
      const [JD] = (0, sD.b)(), [FD, UD] = (0, kD.useState)(!1);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const JD = document.querySelector(`.${pD}`),
          FD = document.querySelector(`.${zD}`),
          kD = () => {
            const kD = DD.getBoundingClientRect(),
              sD = JD ? JD.getBoundingClientRect().right : 0,
              xD = FD ? FD.getBoundingClientRect().left : window.innerWidth,
              dD = kD.left < sD + uD,
              pD = kD.right > xD - uD;
            UD(dD || pD)
          };
        kD();
        const sD = new ResizeObserver(kD);
        return sD.observe(DD), JD && sD.observe(JD), FD && sD.observe(FD), () => {
          sD.disconnect()
        }
      }), [DD, JD]), FD
    }
    const eD = `.InGameUi .${pD}`,
      yD = [eD, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      hD = `.InGameUi .${zD}`,
      rD = `${hD} .${dD.d}`,
      GD = "cornerPushed",
      BD = 1e3;

    function LD(DD, JD, FD) {
      for (const kD of FD) JD.includes(kD) || DD.observe(kD);
      for (const kD of JD) FD.includes(kD) || DD.unobserve(kD);
      return FD
    }

    function SD(DD, JD) {
      return nD(DD).some((DD => qD(DD, JD)))
    }

    function fD(DD, JD) {
      return nD(DD).some((DD => {
        var FD;
        return DD.getBoundingClientRect().bottom > JD.top && 0 !== (null === (FD = DD.closest(`.${dD.i}-exit`)) || void 0 === FD ? void 0 : FD.getBoundingClientRect().height) && qD(DD, JD)
      }))
    }

    function nD(DD) {
      return Array.from(DD.querySelectorAll(`:scope > .${dD.i} .NotificationToast`))
    }

    function qD(DD, JD) {
      const FD = DD.getBoundingClientRect(),
        kD = new DOMMatrixReadOnly(getComputedStyle(DD).transform).m41;
      return FD.width > 0 && JD.left < FD.right - kD + uD && JD.right > FD.left - kD - uD
    }
    const ID = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function cD(DD) {
      let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DD,
        FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        sD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dD, pD] = (0, kD.useState)(ID), zD = (0, kD.useRef)(null);
      return (0, kD.useLayoutEffect)((() => {
        if (!DD) return;
        const kD = new ResizeObserver((() => {
          nD()
        }));
        kD.observe(DD), JD && JD !== DD && kD.observe(JD);
        let dD = [],
          tD = null;

        function GD(DD, JD, FD) {
          pD((kD => kD.top === DD && kD.bottom === JD && kD.belowToasts === FD ? kD : {
            top: DD,
            bottom: JD,
            belowToasts: FD
          }))
        }

        function fD(DD) {
          var FD, kD;
          const sD = null !== (FD = null === JD || void 0 === JD || null === (kD = JD.offsetParent) || void 0 === kD ? void 0 : kD.getBoundingClientRect().top) && void 0 !== FD ? FD : 0;
          return Math.ceil(DD + uD / 2) - Math.round(sD)
        }

        function nD() {
          var JD;
          const UD = DD.getBoundingClientRect(),
            xD = Math.ceil(UD.bottom),
            pD = function() {
              var DD, JD;
              const FD = yD.map((DD => document.querySelector(DD))).filter((DD => null !== DD));
              tD = sD ? document.querySelector(rD) : null;
              const UD = null === (DD = tD) || void 0 === DD ? void 0 : DD.closest(hD),
                xD = null === (JD = tD) || void 0 === JD ? void 0 : JD.closest(`.${jD}`);
              return dD = LD(kD, dD, tD && UD && xD ? [...FD, tD, UD, xD] : FD), FD
            }(),
            zD = function(DD) {
              if (!tD) return null;
              const JD = tD.getBoundingClientRect();
              return JD.height <= 0 ? null : SD(tD, DD) ? fD(JD.bottom) : null
            }(UD),
            BD = pD.filter((DD => {
              const JD = DD.getBoundingClientRect();
              return JD.width > 0 && JD.height > 0 && UD.left < JD.right + uD && UD.right > JD.left - uD
            }));
          if (0 === BD.length && !FD) return void GD(null, xD, zD);
          const nD = pD.find((DD => DD.matches(eD)));
          GD(fD(Math.max(null !== (JD = null === nD || void 0 === nD ? void 0 : nD.getBoundingClientRect().bottom) && void 0 !== JD ? JD : 0, ...BD.map((DD => DD.getBoundingClientRect().bottom)))), xD, zD)
        }
        zD.current = nD;
        const qD = setInterval(nD, BD);
        nD(), window.addEventListener("resize", nD);
        const ID = (0, xD.j)(UD.e, nD);
        return () => {
          zD.current = null, kD.disconnect(), clearInterval(qD), window.removeEventListener("resize", nD), ID()
        }
      }), [DD, JD, FD, sD]), (0, kD.useLayoutEffect)((() => {
        var DD;
        null === (DD = zD.current) || void 0 === DD || DD.call(zD)
      }), [dD.top, dD.belowToasts]), dD
    }
  },
  66672: (DD, JD, FD) => {
    FD.d(JD, {
      e: () => UD
    });
    var kD = FD(66),
      sD = FD(1349);
    const UD = (0, kD.memo)((function(DD) {
      let {
        controller: JD
      } = DD;
      return (0, sD.jsxs)("div", {
        className: "DamageFeedback",
        ref: JD.bindElement,
        children: [(0, sD.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, sD.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, sD.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  66664: (DD, JD, FD) => {
    FD.d(JD, {
      d: () => pD
    });
    var kD = FD(4161),
      sD = FD(22);
    const UD = "DamageFeedbackArcsShown",
      xD = "DamageFeedbackLowShown",
      dD = .45,
      uD = .2;
    class pD {
      constructor(DD, JD) {
        let {
          arcs: FD = !0,
          edgeGlow: kD = !0,
          lowHealthShade: UD = !0,
          enabled: xD = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = DD, this.localPlayerId = JD, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.qs = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = DD => {
          var JD, FD;
          this.clearHits(), this.root = DD, this.lowLayer = null !== (JD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".DamageFeedbackLow")) && void 0 !== JD ? JD : null, this.arcLayer = null !== (FD = null === DD || void 0 === DD ? void 0 : DD.querySelector(".DamageFeedbackArcs")) && void 0 !== FD ? FD : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: FD,
          edgeGlow: kD,
          lowHealthShade: UD
        }, this.enabled = xD, this.token = sD.h.subscribe("damagedByOtherPlayer", (DD => {
          let {
            direction: JD,
            Ls: FD
          } = DD;
          this.onHurt(JD, FD)
        })), this.syncHealth(), this.showBodyClasses()
      }
      pI(DD) {
        DD !== this.enabled && (this.enabled = DD, this.showBodyClasses(), DD || this.clearHits(), this.showRoot())
      }
      frame(DD) {
        this.syncHealth(), this.cameraHeading = DD;
        for (const JD of this.arcs) this.drawArcAngle(JD)
      }
      dispose() {
        sD.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(UD, xD)
      }
      showBodyClasses() {
        document.body.classList.toggle(UD, this.enabled && this.parts.arcs), document.body.classList.toggle(xD, this.enabled && this.parts.lowHealthShade)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var DD;
        const JD = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.watchingId) && void 0 !== DD ? DD : null;
        FD !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = FD);
        const sD = (0, kD.f)(JD, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          UD = (0, kD.f)(JD, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          xD = (0, kD.f)(JD, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(sD, this.readHealth) && Object.is(UD, this.readShield) && Object.is(xD, this.readMaxHealth)) return;
        if (this.readHealth = sD, this.readShield = UD, this.readMaxHealth = xD, null === sD || void 0 === sD || !xD) return this.lastHealthPool = null, this.maxHealth = null, this.qs = 1, this.dead = !1, void this.drawLow();
        const dD = sD + (null !== UD && void 0 !== UD ? UD : 0);
        if (null !== this.lastHealthPool && dD < this.lastHealthPool) {
          const DD = performance.now(),
            JD = (this.lastHealthPool - dD) / xD;
          this.lastDrop = DD - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + JD,
            at: this.lastDrop.at
          } : {
            frac: JD,
            at: DD
          }
        }
        this.dead = sD <= 0, this.dead && this.clearHits(), this.lastHealthPool = dD, this.maxHealth = xD, this.qs = sD > 0 ? sD / xD : 1, this.drawLow()
      }
      onHurt(DD, JD) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const FD = Math.min(1, this.takeDamageFrac(JD) / .3);
        null !== DD && this.parts.arcs && this.showArc(DD, FD), this.parts.edgeGlow && this.flashEdge(null === DD ? null : DD - this.cameraHeading, .4 + .6 * FD)
      }
      takeDamageFrac(DD) {
        if (void 0 !== DD && this.maxHealth) return DD / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: JD
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, JD
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const DD = jD((dD - this.qs) / .25),
          JD = jD((uD - this.qs) / .15000000000000002),
          FD = this.qs < dD;
        this.lowLayer.classList.toggle("Active", FD), this.lowLayer.classList.toggle("Critical", this.qs < uD), this.lowLayer.style.opacity = String(FD ? .55 + .3 * DD + .15 * JD : 0)
      }
      showArc(DD, JD) {
        var FD, kD;
        if (!this.arcLayer) return;
        let sD = this.arcs.find((JD => zD(JD.direction, DD) < .6));
        if (!sD) {
          const JD = document.createElement("div");
          JD.className = "DamageFeedbackArc", JD.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(JD), sD = {
            element: JD,
            direction: DD,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(sD)
        }
        sD.direction = DD, this.drawArcAngle(sD);
        const UD = sD.fade ? Number(getComputedStyle(sD.element).opacity) : 0;
        null === (FD = sD.fade) || void 0 === FD || FD.cancel(), null === (kD = sD.pop) || void 0 === kD || kD.cancel(), sD.element.style.opacity = "1";
        const xD = sD.element.animate([{
          opacity: UD
        }, {
          opacity: 1
        }], 144);
        sD.fade = xD, sD.pop = sD.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * JD
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const dD = sD;
        xD.onfinish = () => {
          if (dD.fade !== xD) return;
          const DD = dD.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          DD.startTime = xD.startTime, dD.fade = DD, DD.onfinish = () => {
            dD.fade === DD && (dD.element.remove(), tD(this.arcs, dD))
          }
        }
      }
      drawArcAngle(DD) {
        const JD = DD.direction - this.cameraHeading;
        (null === DD.drawnAngle || Math.abs(JD - DD.drawnAngle) > .005) && (DD.drawnAngle = JD, DD.element.style.rotate = `${JD}rad`)
      }
      flashEdge(DD, JD) {
        var FD, kD, sD;
        if (!this.root) return;
        let UD = this.flashes.find((JD => null === JD.angle || null === DD ? JD.angle === DD : zD(JD.angle, DD) < .5));
        if (!UD) {
          const JD = document.createElement("div");
          JD.className = "DamageFeedbackFlash";
          const FD = JD.appendChild(document.createElement("div"));
          FD.className = "DamageFeedbackFlashGlow", this.root.insertBefore(JD, this.arcLayer), UD = {
            element: JD,
            glow: FD,
            angle: DD,
            level: 0,
            animation: null
          }, this.flashes.push(UD)
        }
        const xD = null === (FD = UD.animation) || void 0 === FD || null === (kD = FD.effect) || void 0 === kD ? void 0 : kD.getComputedTiming().progress,
          dD = null === xD || void 0 === xD ? 0 : UD.level * (1 - xD);
        UD.level = Math.min(1, Math.max(JD, dD + .6 * JD)), UD.angle = DD;
        const {
          x: uD,
          y: pD,
          rx: jD,
          ry: eD
        } = function(DD, JD) {
          const FD = window.innerWidth,
            kD = window.innerHeight;
          if (null === DD) return {
            x: FD / 2,
            y: kD / 2,
            rx: 0,
            ry: 0
          };
          const sD = Math.sin(DD),
            UD = -Math.cos(DD),
            xD = FD / 2 / Math.max(1e-6, Math.abs(sD)),
            dD = kD / 2 / Math.max(1e-6, Math.abs(UD)),
            uD = Math.min(xD, dD),
            pD = Math.round(FD / 2 + sD * uD),
            zD = Math.round(kD / 2 + UD * uD),
            jD = kD / 100 * (.85 + .25 * JD),
            tD = xD <= dD,
            eD = Math.round((tD ? 30 : 74) * jD),
            yD = Math.round((tD ? 58 : 26) * jD);
          return {
            x: pD,
            y: zD,
            rx: eD,
            ry: yD
          }
        }(DD, UD.level), {
          style: yD
        } = UD.glow;
        UD.glow.classList.toggle("Everywhere", null === DD), yD.setProperty("--glowX", `${uD}px`), yD.setProperty("--glowY", `${pD}px`), yD.setProperty("--glowRx", `${jD}px`), yD.setProperty("--glowRy", `${eD}px`), UD.element.style.transformOrigin = `${uD}px ${pD}px`, null === (sD = UD.animation) || void 0 === sD || sD.cancel();
        const hD = UD.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: UD.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * UD.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * UD.level
        });
        UD.animation = hD;
        const rD = UD;
        hD.onfinish = () => {
          rD.animation === hD && (rD.element.remove(), tD(this.flashes, rD))
        }
      }
      clearHits() {
        for (const kD of this.arcs) {
          var DD, JD;
          null === (DD = kD.fade) || void 0 === DD || DD.cancel(), kD.fade = null, null === (JD = kD.pop) || void 0 === JD || JD.cancel(), kD.element.remove()
        }
        this.arcs.length = 0;
        for (const kD of this.flashes) {
          var FD;
          null === (FD = kD.animation) || void 0 === FD || FD.cancel(), kD.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function zD(DD, JD) {
      return Math.abs(Math.atan2(Math.sin(DD - JD), Math.cos(DD - JD)))
    }

    function jD(DD) {
      return Math.max(0, Math.min(1, DD))
    }

    function tD(DD, JD) {
      const FD = DD.indexOf(JD); - 1 !== FD && DD.splice(FD, 1)
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);