export const id = 272;
export const ids = [272];
export const modules = {
  38069: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(6510),
      LO = EO(6496);

    function zO(OO) {
      let {
        children: yO,
        showing: EO,
        globallyUniqueKey: zO,
        alwaysMountChildren: nO = !1,
        doGameplayStartStopOnShow: dO = !0,
        keepsMovement: BO = !1
      } = OO;
      return (0, LO.b)(!0, EO, zO, BO), (0, kO.c)(dO, EO), EO || nO ? yO : null
    }
  },
  38415: (OO, yO, EO) => {
    EO.d(yO, {
      A: () => cO,
      B: () => VO,
      F: () => ZO,
      d: () => UO,
      e: () => DO,
      h: () => wO,
      k: () => bO,
      n: () => BO,
      r: () => HO,
      s: () => QO,
      t: () => hO,
      w: () => RO,
      z: () => KO
    });
    var kO = EO(58),
      LO = EO(4692),
      zO = EO(4185),
      nO = EO(24),
      dO = EO(6173);
    const BO = 8,
      HO = "InGameHeaderContainer",
      QO = "TopRightElements",
      hO = "TopRightAlerts";

    function VO(OO) {
      const [yO] = (0, LO.c)(), [EO, zO] = (0, kO.useState)(!1);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const yO = document.querySelector(`.${HO}`),
          EO = document.querySelector(`.${QO}`),
          kO = () => {
            const kO = OO.getBoundingClientRect(),
              LO = yO ? yO.getBoundingClientRect().right : 0,
              nO = EO ? EO.getBoundingClientRect().left : window.innerWidth,
              dO = kO.left < LO + BO,
              HO = kO.right > nO - BO;
            zO(dO || HO)
          };
        kO();
        const LO = new ResizeObserver(kO);
        return LO.observe(OO), yO && LO.observe(yO), EO && LO.observe(EO), () => {
          LO.disconnect()
        }
      }), [OO, yO]), EO
    }
    const tO = `.InGameUi .${HO}`,
      gO = [tO, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      wO = `.InGameUi .${QO}`,
      bO = `${wO} .${dO.b}`,
      DO = "cornerPushed",
      UO = 1e3;

    function RO(OO, yO, EO) {
      for (const kO of EO) yO.includes(kO) || OO.observe(kO);
      for (const kO of yO) EO.includes(kO) || OO.unobserve(kO);
      return EO
    }

    function KO(OO, yO) {
      return FO(OO).some((OO => fO(OO, yO)))
    }

    function cO(OO, yO) {
      return FO(OO).some((OO => {
        var EO;
        return OO.getBoundingClientRect().bottom > yO.top && 0 !== (null === (EO = OO.closest(`.${dO.e}-exit`)) || void 0 === EO ? void 0 : EO.getBoundingClientRect().height) && fO(OO, yO)
      }))
    }

    function FO(OO) {
      return Array.from(OO.querySelectorAll(`:scope > .${dO.e} .NotificationToast`))
    }

    function fO(OO, yO) {
      const EO = OO.getBoundingClientRect(),
        kO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
      return EO.width > 0 && yO.left < EO.right - kO + BO && yO.right > EO.left - kO - BO
    }
    const GO = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function ZO(OO) {
      let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
        EO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        LO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [dO, HO] = (0, kO.useState)(GO), QO = (0, kO.useRef)(null);
      return (0, kO.useLayoutEffect)((() => {
        if (!OO) return;
        const kO = new ResizeObserver((() => {
          FO()
        }));
        kO.observe(OO), yO && yO !== OO && kO.observe(yO);
        let dO = [],
          VO = null;

        function DO(OO, yO, EO) {
          HO((kO => kO.top === OO && kO.bottom === yO && kO.belowToasts === EO ? kO : {
            top: OO,
            bottom: yO,
            belowToasts: EO
          }))
        }

        function cO(OO) {
          var EO, kO;
          const LO = null !== (EO = null === yO || void 0 === yO || null === (kO = yO.offsetParent) || void 0 === kO ? void 0 : kO.getBoundingClientRect().top) && void 0 !== EO ? EO : 0;
          return Math.ceil(OO + BO / 2) - Math.round(LO)
        }

        function FO() {
          var yO;
          const zO = OO.getBoundingClientRect(),
            nO = Math.ceil(zO.bottom),
            HO = function() {
              var OO, yO;
              const EO = gO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
              VO = LO ? document.querySelector(bO) : null;
              const zO = null === (OO = VO) || void 0 === OO ? void 0 : OO.closest(wO),
                nO = null === (yO = VO) || void 0 === yO ? void 0 : yO.closest(`.${hO}`);
              return dO = RO(kO, dO, VO && zO && nO ? [...EO, VO, zO, nO] : EO), EO
            }(),
            QO = function(OO) {
              if (!VO) return null;
              const yO = VO.getBoundingClientRect();
              return yO.height <= 0 ? null : KO(VO, OO) ? cO(yO.bottom) : null
            }(zO),
            UO = HO.filter((OO => {
              const yO = OO.getBoundingClientRect();
              return yO.width > 0 && yO.height > 0 && zO.left < yO.right + BO && zO.right > yO.left - BO
            }));
          if (0 === UO.length && !EO) return void DO(null, nO, QO);
          const FO = HO.find((OO => OO.matches(tO)));
          DO(cO(Math.max(null !== (yO = null === FO || void 0 === FO ? void 0 : FO.getBoundingClientRect().bottom) && void 0 !== yO ? yO : 0, ...UO.map((OO => OO.getBoundingClientRect().bottom)))), nO, QO)
        }
        QO.current = FO;
        const fO = setInterval(FO, UO);
        FO(), window.addEventListener("resize", FO);
        const GO = (0, nO.n)(zO.c, FO);
        return () => {
          QO.current = null, kO.disconnect(), clearInterval(fO), window.removeEventListener("resize", FO), GO()
        }
      }), [OO, yO, EO, LO]), (0, kO.useLayoutEffect)((() => {
        var OO;
        null === (OO = QO.current) || void 0 === OO || OO.call(QO)
      }), [dO.top, dO.belowToasts]), dO
    }
  },
  65544: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => zO
    });
    var kO = EO(58),
      LO = EO(1265);
    const zO = (0, kO.memo)((function(OO) {
      let {
        controller: yO
      } = OO;
      return (0, LO.jsxs)("div", {
        className: "DamageFeedback",
        ref: yO.bindElement,
        children: [(0, LO.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, LO.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, LO.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  65538: (OO, yO, EO) => {
    EO.d(yO, {
      c: () => BO
    });
    var kO = EO(4087),
      LO = EO(24);
    const zO = "DamageFeedbackArcsShown",
      nO = .45,
      dO = .2;
    class BO {
      constructor(OO, yO) {
        let {
          arcs: EO = !0,
          edgeGlow: kO = !0,
          lowHealthShade: zO = !0,
          enabled: nO = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = OO, this.localPlayerId = yO, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.iy = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = OO => {
          var yO, EO;
          this.clearHits(), this.root = OO, this.lowLayer = null !== (yO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackLow")) && void 0 !== yO ? yO : null, this.arcLayer = null !== (EO = null === OO || void 0 === OO ? void 0 : OO.querySelector(".DamageFeedbackArcs")) && void 0 !== EO ? EO : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: EO,
          edgeGlow: kO,
          lowHealthShade: zO
        }, this.enabled = nO, this.token = LO.l.subscribe("damagedByOtherPlayer", (OO => {
          let {
            direction: yO,
            jy: EO
          } = OO;
          this.onHurt(yO, EO)
        })), this.syncHealth(), this.showCustomDamage()
      }
      JF(OO) {
        OO !== this.enabled && (this.enabled = OO, this.showCustomDamage(), OO || this.clearHits(), this.showRoot())
      }
      frame(OO) {
        this.syncHealth(), this.cameraHeading = OO;
        for (const yO of this.arcs) this.drawArcAngle(yO)
      }
      dispose() {
        LO.l.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(zO)
      }
      showCustomDamage() {
        document.body.classList.toggle(zO, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var OO;
        const yO = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          EO = null !== (OO = null === yO || void 0 === yO ? void 0 : yO.watchingId) && void 0 !== OO ? OO : null;
        EO !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = EO);
        const LO = (0, kO.f)(yO, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          zO = (0, kO.f)(yO, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          nO = (0, kO.f)(yO, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(LO, this.readHealth) && Object.is(zO, this.readShield) && Object.is(nO, this.readMaxHealth)) return;
        if (this.readHealth = LO, this.readShield = zO, this.readMaxHealth = nO, null === LO || void 0 === LO || !nO) return this.lastHealthPool = null, this.maxHealth = null, this.iy = 1, this.dead = !1, void this.drawLow();
        const dO = LO + (null !== zO && void 0 !== zO ? zO : 0);
        if (null !== this.lastHealthPool && dO < this.lastHealthPool) {
          const OO = performance.now(),
            yO = (this.lastHealthPool - dO) / nO;
          this.lastDrop = OO - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + yO,
            at: this.lastDrop.at
          } : {
            frac: yO,
            at: OO
          }
        }
        this.dead = LO <= 0, this.dead && this.clearHits(), this.lastHealthPool = dO, this.maxHealth = nO, this.iy = LO > 0 ? LO / nO : 1, this.drawLow()
      }
      onHurt(OO, yO) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const EO = Math.min(1, this.takeDamageFrac(yO) / .3);
        null !== OO && this.parts.arcs && this.showArc(OO, EO), this.parts.edgeGlow && this.flashEdge(null === OO ? null : OO - this.cameraHeading, .4 + .6 * EO)
      }
      takeDamageFrac(OO) {
        if (void 0 !== OO && this.maxHealth) return OO / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: yO
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, yO
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const OO = QO((nO - this.iy) / .25),
          yO = QO((dO - this.iy) / .15000000000000002),
          EO = this.iy < nO;
        this.lowLayer.classList.toggle("Active", EO), this.lowLayer.classList.toggle("Critical", this.iy < dO), this.lowLayer.style.opacity = String(EO ? .55 + .3 * OO + .15 * yO : 0)
      }
      showArc(OO, yO) {
        var EO, kO;
        if (!this.arcLayer) return;
        let LO = this.arcs.find((yO => HO(yO.direction, OO) < .6));
        if (!LO) {
          const yO = document.createElement("div");
          yO.className = "DamageFeedbackArc", yO.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(yO), LO = {
            element: yO,
            direction: OO,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(LO)
        }
        LO.direction = OO, this.drawArcAngle(LO);
        const zO = LO.fade ? Number(getComputedStyle(LO.element).opacity) : 0;
        null === (EO = LO.fade) || void 0 === EO || EO.cancel(), null === (kO = LO.pop) || void 0 === kO || kO.cancel(), LO.element.style.opacity = "1";
        const nO = LO.element.animate([{
          opacity: zO
        }, {
          opacity: 1
        }], 144);
        LO.fade = nO, LO.pop = LO.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * yO
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const dO = LO;
        nO.onfinish = () => {
          if (dO.fade !== nO) return;
          const OO = dO.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          OO.startTime = nO.startTime, dO.fade = OO, OO.onfinish = () => {
            dO.fade === OO && (dO.element.remove(), hO(this.arcs, dO))
          }
        }
      }
      drawArcAngle(OO) {
        const yO = OO.direction - this.cameraHeading;
        (null === OO.drawnAngle || Math.abs(yO - OO.drawnAngle) > .005) && (OO.drawnAngle = yO, OO.element.style.rotate = `${yO}rad`)
      }
      flashEdge(OO, yO) {
        var EO, kO, LO;
        if (!this.root) return;
        let zO = this.flashes.find((yO => null === yO.angle || null === OO ? yO.angle === OO : HO(yO.angle, OO) < .5));
        if (!zO) {
          const yO = document.createElement("div");
          yO.className = "DamageFeedbackFlash";
          const EO = yO.appendChild(document.createElement("div"));
          EO.className = "DamageFeedbackFlashGlow", this.root.insertBefore(yO, this.arcLayer), zO = {
            element: yO,
            glow: EO,
            angle: OO,
            level: 0,
            animation: null
          }, this.flashes.push(zO)
        }
        const nO = null === (EO = zO.animation) || void 0 === EO || null === (kO = EO.effect) || void 0 === kO ? void 0 : kO.getComputedTiming().progress,
          dO = null === nO || void 0 === nO ? 0 : zO.level * (1 - nO);
        zO.level = Math.min(1, Math.max(yO, dO + .6 * yO)), zO.angle = OO;
        const {
          x: BO,
          y: QO,
          rx: VO,
          ry: tO
        } = function(OO, yO) {
          const EO = window.innerWidth,
            kO = window.innerHeight;
          if (null === OO) return {
            x: EO / 2,
            y: kO / 2,
            rx: 0,
            ry: 0
          };
          const LO = Math.sin(OO),
            zO = -Math.cos(OO),
            nO = EO / 2 / Math.max(1e-6, Math.abs(LO)),
            dO = kO / 2 / Math.max(1e-6, Math.abs(zO)),
            BO = Math.min(nO, dO),
            HO = Math.round(EO / 2 + LO * BO),
            QO = Math.round(kO / 2 + zO * BO),
            hO = kO / 100 * (.85 + .25 * yO),
            VO = nO <= dO,
            tO = Math.round((VO ? 30 : 74) * hO),
            gO = Math.round((VO ? 58 : 26) * hO);
          return {
            x: HO,
            y: QO,
            rx: tO,
            ry: gO
          }
        }(OO, zO.level), {
          style: gO
        } = zO.glow;
        zO.glow.classList.toggle("Everywhere", null === OO), gO.setProperty("--glowX", `${BO}px`), gO.setProperty("--glowY", `${QO}px`), gO.setProperty("--glowRx", `${VO}px`), gO.setProperty("--glowRy", `${tO}px`), zO.element.style.transformOrigin = `${BO}px ${QO}px`, null === (LO = zO.animation) || void 0 === LO || LO.cancel();
        const wO = zO.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: zO.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * zO.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * zO.level
        });
        zO.animation = wO;
        const bO = zO;
        wO.onfinish = () => {
          bO.animation === wO && (bO.element.remove(), hO(this.flashes, bO))
        }
      }
      clearHits() {
        for (const kO of this.arcs) {
          var OO, yO;
          null === (OO = kO.fade) || void 0 === OO || OO.cancel(), kO.fade = null, null === (yO = kO.pop) || void 0 === yO || yO.cancel(), kO.element.remove()
        }
        this.arcs.length = 0;
        for (const kO of this.flashes) {
          var EO;
          null === (EO = kO.animation) || void 0 === EO || EO.cancel(), kO.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function HO(OO, yO) {
      return Math.abs(Math.atan2(Math.sin(OO - yO), Math.cos(OO - yO)))
    }

    function QO(OO) {
      return Math.max(0, Math.min(1, OO))
    }

    function hO(OO, yO) {
      const EO = OO.indexOf(yO); - 1 !== EO && OO.splice(EO, 1)
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);