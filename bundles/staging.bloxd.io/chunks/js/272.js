export const id = 272;
export const ids = [272];
export const modules = {
  38365: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => vY
    });
    var lY = bY(6691),
      HY = bY(6673);

    function vY(YY) {
      let {
        children: QY,
        showing: bY,
        globallyUniqueKey: vY,
        alwaysMountChildren: qY = !1,
        doGameplayStartStopOnShow: BY = !0,
        keepsMovement: VY = !1
      } = YY;
      return (0, HY.d)(!0, bY, vY, VY), (0, lY.b)(BY, bY), bY || qY ? QY : null
    }
  },
  38720: (YY, QY, bY) => {
    bY.d(QY, {
      B: () => DY,
      D: () => GY,
      H: () => AY,
      J: () => fY,
      N: () => rY,
      d: () => eY,
      e: () => KY,
      h: () => FY,
      l: () => xY,
      p: () => VY,
      t: () => yY,
      x: () => pY,
      y: () => ZY
    });
    var lY = bY(64),
      HY = bY(4809),
      vY = bY(4293),
      qY = bY(18),
      BY = bY(6335);
    const VY = 8,
      yY = "InGameHeaderContainer",
      pY = "TopRightElements",
      ZY = "TopRightAlerts";

    function fY(YY) {
      const [QY] = (0, HY.c)(), [bY, vY] = (0, lY.useState)(!1);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const QY = document.querySelector(`.${yY}`),
          bY = document.querySelector(`.${pY}`),
          lY = () => {
            const lY = YY.getBoundingClientRect(),
              HY = QY ? QY.getBoundingClientRect().right : 0,
              qY = bY ? bY.getBoundingClientRect().left : window.innerWidth,
              BY = lY.left < HY + VY,
              yY = lY.right > qY - VY;
            vY(BY || yY)
          };
        lY();
        const HY = new ResizeObserver(lY);
        return HY.observe(YY), QY && HY.observe(QY), bY && HY.observe(bY), () => {
          HY.disconnect()
        }
      }), [YY, QY]), bY
    }
    const CY = `.InGameUi .${yY}`,
      oY = [CY, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FY = `.InGameUi .${pY}`,
      xY = `${FY} .${BY.b}`,
      KY = "cornerPushed",
      eY = 1e3;

    function DY(YY, QY, bY) {
      for (const lY of bY) QY.includes(lY) || YY.observe(lY);
      for (const lY of QY) bY.includes(lY) || YY.unobserve(lY);
      return bY
    }

    function GY(YY, QY) {
      return LY(YY).some((YY => mY(YY, QY)))
    }

    function AY(YY, QY) {
      return LY(YY).some((YY => {
        var bY;
        return YY.getBoundingClientRect().bottom > QY.top && 0 !== (null === (bY = YY.closest(`.${BY.f}-exit`)) || void 0 === bY ? void 0 : bY.getBoundingClientRect().height) && mY(YY, QY)
      }))
    }

    function LY(YY) {
      return Array.from(YY.querySelectorAll(`:scope > .${BY.f} .NotificationToast`))
    }

    function mY(YY, QY) {
      const bY = YY.getBoundingClientRect(),
        lY = new DOMMatrixReadOnly(getComputedStyle(YY).transform).m41;
      return bY.width > 0 && QY.left < bY.right - lY + VY && QY.right > bY.left - lY - VY
    }
    const PY = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function rY(YY) {
      let QY = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : YY,
        bY = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        HY = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [BY, yY] = (0, lY.useState)(PY), pY = (0, lY.useRef)(null);
      return (0, lY.useLayoutEffect)((() => {
        if (!YY) return;
        const lY = new ResizeObserver((() => {
          LY()
        }));
        lY.observe(YY), QY && QY !== YY && lY.observe(QY);
        let BY = [],
          fY = null;

        function KY(YY, QY, bY) {
          yY((lY => lY.top === YY && lY.bottom === QY && lY.belowToasts === bY ? lY : {
            top: YY,
            bottom: QY,
            belowToasts: bY
          }))
        }

        function AY(YY) {
          var bY, lY;
          const HY = null !== (bY = null === QY || void 0 === QY || null === (lY = QY.offsetParent) || void 0 === lY ? void 0 : lY.getBoundingClientRect().top) && void 0 !== bY ? bY : 0;
          return Math.ceil(YY + VY / 2) - Math.round(HY)
        }

        function LY() {
          var QY;
          const vY = YY.getBoundingClientRect(),
            qY = Math.ceil(vY.bottom),
            yY = function() {
              var YY, QY;
              const bY = oY.map((YY => document.querySelector(YY))).filter((YY => null !== YY));
              fY = HY ? document.querySelector(xY) : null;
              const vY = null === (YY = fY) || void 0 === YY ? void 0 : YY.closest(FY),
                qY = null === (QY = fY) || void 0 === QY ? void 0 : QY.closest(`.${ZY}`);
              return BY = DY(lY, BY, fY && vY && qY ? [...bY, fY, vY, qY] : bY), bY
            }(),
            pY = function(YY) {
              if (!fY) return null;
              const QY = fY.getBoundingClientRect();
              return QY.height <= 0 ? null : GY(fY, YY) ? AY(QY.bottom) : null
            }(vY),
            eY = yY.filter((YY => {
              const QY = YY.getBoundingClientRect();
              return QY.width > 0 && QY.height > 0 && vY.left < QY.right + VY && vY.right > QY.left - VY
            }));
          if (0 === eY.length && !bY) return void KY(null, qY, pY);
          const LY = yY.find((YY => YY.matches(CY)));
          KY(AY(Math.max(null !== (QY = null === LY || void 0 === LY ? void 0 : LY.getBoundingClientRect().bottom) && void 0 !== QY ? QY : 0, ...eY.map((YY => YY.getBoundingClientRect().bottom)))), qY, pY)
        }
        pY.current = LY;
        const mY = setInterval(LY, eY);
        LY(), window.addEventListener("resize", LY);
        const PY = (0, qY.p)(vY.f, LY);
        return () => {
          pY.current = null, lY.disconnect(), clearInterval(mY), window.removeEventListener("resize", LY), PY()
        }
      }), [YY, QY, bY, HY]), (0, lY.useLayoutEffect)((() => {
        var YY;
        null === (YY = pY.current) || void 0 === YY || YY.call(pY)
      }), [BY.top, BY.belowToasts]), BY
    }
  },
  65971: (YY, QY, bY) => {
    bY.d(QY, {
      c: () => vY
    });
    var lY = bY(64),
      HY = bY(1418);
    const vY = (0, lY.memo)((function(YY) {
      let {
        controller: QY
      } = YY;
      return (0, HY.jsxs)("div", {
        className: "DamageFeedback",
        ref: QY.bindElement,
        children: [(0, HY.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, HY.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, HY.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65966: (YY, QY, bY) => {
    bY.d(QY, {
      b: () => VY
    });
    var lY = bY(4171),
      HY = bY(18);
    const vY = "DamageFeedbackArcsShown",
      qY = .45,
      BY = .2;
    class VY {
      constructor(YY, QY) {
        let {
          arcs: bY = !0,
          edgeGlow: lY = !0,
          lowHealthShade: vY = !0,
          enabled: qY = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = YY, this.localPlayerId = QY, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.hQ = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = YY => {
          var QY, bY;
          this.clearHits(), this.root = YY, this.lowLayer = null !== (QY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".DamageFeedbackLow")) && void 0 !== QY ? QY : null, this.arcLayer = null !== (bY = null === YY || void 0 === YY ? void 0 : YY.querySelector(".DamageFeedbackArcs")) && void 0 !== bY ? bY : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: bY,
          edgeGlow: lY,
          lowHealthShade: vY
        }, this.enabled = qY, this.token = HY.n.subscribe("damagedByOtherPlayer", (YY => {
          let {
            direction: QY,
            jQ: bY
          } = YY;
          this.onHurt(QY, bY)
        })), this.syncHealth(), this.showCustomDamage()
      }
      sG(YY) {
        YY !== this.enabled && (this.enabled = YY, this.showCustomDamage(), YY || this.clearHits(), this.showRoot())
      }
      frame(YY) {
        this.syncHealth(), this.cameraHeading = YY;
        for (const QY of this.arcs) this.drawArcAngle(QY)
      }
      dispose() {
        HY.n.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(vY)
      }
      showCustomDamage() {
        document.body.classList.toggle(vY, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var YY;
        const QY = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          bY = null !== (YY = null === QY || void 0 === QY ? void 0 : QY.watchingId) && void 0 !== YY ? YY : null;
        bY !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = bY);
        const HY = (0, lY.f)(QY, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          vY = (0, lY.f)(QY, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          qY = (0, lY.f)(QY, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(HY, this.readHealth) && Object.is(vY, this.readShield) && Object.is(qY, this.readMaxHealth)) return;
        if (this.readHealth = HY, this.readShield = vY, this.readMaxHealth = qY, null === HY || void 0 === HY || !qY) return this.lastHealthPool = null, this.maxHealth = null, this.hQ = 1, this.dead = !1, void this.drawLow();
        const BY = HY + (null !== vY && void 0 !== vY ? vY : 0);
        if (null !== this.lastHealthPool && BY < this.lastHealthPool) {
          const YY = performance.now(),
            QY = (this.lastHealthPool - BY) / qY;
          this.lastDrop = YY - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + QY,
            at: this.lastDrop.at
          } : {
            frac: QY,
            at: YY
          }
        }
        this.dead = HY <= 0, this.dead && this.clearHits(), this.lastHealthPool = BY, this.maxHealth = qY, this.hQ = HY > 0 ? HY / qY : 1, this.drawLow()
      }
      onHurt(YY, QY) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const bY = Math.min(1, this.takeDamageFrac(QY) / .3);
        null !== YY && this.parts.arcs && this.showArc(YY, bY), this.parts.edgeGlow && this.flashEdge(null === YY ? null : YY - this.cameraHeading, .4 + .6 * bY)
      }
      takeDamageFrac(YY) {
        if (void 0 !== YY && this.maxHealth) return YY / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: QY
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, QY
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const YY = pY((qY - this.hQ) / .25),
          QY = pY((BY - this.hQ) / .15000000000000002),
          bY = this.hQ < qY;
        this.lowLayer.classList.toggle("Active", bY), this.lowLayer.classList.toggle("Critical", this.hQ < BY), this.lowLayer.style.opacity = String(bY ? .55 + .3 * YY + .15 * QY : 0)
      }
      showArc(YY, QY) {
        var bY, lY;
        if (!this.arcLayer) return;
        let HY = this.arcs.find((QY => yY(QY.direction, YY) < .6));
        if (!HY) {
          const QY = document.createElement("div");
          QY.className = "DamageFeedbackArc", QY.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(QY), HY = {
            element: QY,
            direction: YY,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(HY)
        }
        HY.direction = YY, this.drawArcAngle(HY);
        const vY = HY.fade ? Number(getComputedStyle(HY.element).opacity) : 0;
        null === (bY = HY.fade) || void 0 === bY || bY.cancel(), null === (lY = HY.pop) || void 0 === lY || lY.cancel(), HY.element.style.opacity = "1";
        const qY = HY.element.animate([{
          opacity: vY
        }, {
          opacity: 1
        }], 144);
        HY.fade = qY, HY.pop = HY.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * QY
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const BY = HY;
        qY.onfinish = () => {
          if (BY.fade !== qY) return;
          const YY = BY.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          YY.startTime = qY.startTime, BY.fade = YY, YY.onfinish = () => {
            BY.fade === YY && (BY.element.remove(), ZY(this.arcs, BY))
          }
        }
      }
      drawArcAngle(YY) {
        const QY = YY.direction - this.cameraHeading;
        (null === YY.drawnAngle || Math.abs(QY - YY.drawnAngle) > .005) && (YY.drawnAngle = QY, YY.element.style.rotate = `${QY}rad`)
      }
      flashEdge(YY, QY) {
        var bY, lY, HY;
        if (!this.root) return;
        let vY = this.flashes.find((QY => null === QY.angle || null === YY ? QY.angle === YY : yY(QY.angle, YY) < .5));
        if (!vY) {
          const QY = document.createElement("div");
          QY.className = "DamageFeedbackFlash";
          const bY = QY.appendChild(document.createElement("div"));
          bY.className = "DamageFeedbackFlashGlow", this.root.insertBefore(QY, this.arcLayer), vY = {
            element: QY,
            glow: bY,
            angle: YY,
            level: 0,
            animation: null
          }, this.flashes.push(vY)
        }
        const qY = null === (bY = vY.animation) || void 0 === bY || null === (lY = bY.effect) || void 0 === lY ? void 0 : lY.getComputedTiming().progress,
          BY = null === qY || void 0 === qY ? 0 : vY.level * (1 - qY);
        vY.level = Math.min(1, Math.max(QY, BY + .6 * QY)), vY.angle = YY;
        const {
          x: VY,
          y: pY,
          rx: fY,
          ry: CY
        } = function(YY, QY) {
          const bY = window.innerWidth,
            lY = window.innerHeight;
          if (null === YY) return {
            x: bY / 2,
            y: lY / 2,
            rx: 0,
            ry: 0
          };
          const HY = Math.sin(YY),
            vY = -Math.cos(YY),
            qY = bY / 2 / Math.max(1e-6, Math.abs(HY)),
            BY = lY / 2 / Math.max(1e-6, Math.abs(vY)),
            VY = Math.min(qY, BY),
            yY = Math.round(bY / 2 + HY * VY),
            pY = Math.round(lY / 2 + vY * VY),
            ZY = lY / 100 * (.85 + .25 * QY),
            fY = qY <= BY,
            CY = Math.round((fY ? 30 : 74) * ZY),
            oY = Math.round((fY ? 58 : 26) * ZY);
          return {
            x: yY,
            y: pY,
            rx: CY,
            ry: oY
          }
        }(YY, vY.level), {
          style: oY
        } = vY.glow;
        vY.glow.classList.toggle("Everywhere", null === YY), oY.setProperty("--glowX", `${VY}px`), oY.setProperty("--glowY", `${pY}px`), oY.setProperty("--glowRx", `${fY}px`), oY.setProperty("--glowRy", `${CY}px`), vY.element.style.transformOrigin = `${VY}px ${pY}px`, null === (HY = vY.animation) || void 0 === HY || HY.cancel();
        const FY = vY.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: vY.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * vY.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * vY.level
        });
        vY.animation = FY;
        const xY = vY;
        FY.onfinish = () => {
          xY.animation === FY && (xY.element.remove(), ZY(this.flashes, xY))
        }
      }
      clearHits() {
        for (const lY of this.arcs) {
          var YY, QY;
          null === (YY = lY.fade) || void 0 === YY || YY.cancel(), lY.fade = null, null === (QY = lY.pop) || void 0 === QY || QY.cancel(), lY.element.remove()
        }
        this.arcs.length = 0;
        for (const lY of this.flashes) {
          var bY;
          null === (bY = lY.animation) || void 0 === bY || bY.cancel(), lY.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function yY(YY, QY) {
      return Math.abs(Math.atan2(Math.sin(YY - QY), Math.cos(YY - QY)))
    }

    function pY(YY) {
      return Math.max(0, Math.min(1, YY))
    }

    function ZY(YY, QY) {
      const bY = YY.indexOf(QY); - 1 !== bY && YY.splice(bY, 1)
    }
  }
};
Object.freeze(modules);
for (const YY in modules) Object.freeze(modules[YY]);