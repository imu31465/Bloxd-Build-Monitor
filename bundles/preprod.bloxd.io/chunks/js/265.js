export const id = 265;
export const ids = [265];
export const modules = {
  37346: (TT, wT, NT) => {
    NT.d(wT, {
      e: () => rT
    });
    var dT = NT(6498),
      yT = NT(6485);

    function rT(TT) {
      let {
        children: wT,
        showing: NT,
        globallyUniqueKey: rT,
        alwaysMountChildren: xT = !1,
        doGameplayStartStopOnShow: YT = !0,
        keepsMovement: GT = !1
      } = TT;
      return (0, yT.b)(!0, NT, rT, GT), (0, dT.e)(YT, NT), NT || xT ? wT : null
    }
  },
  37589: (TT, wT, NT) => {
    NT.d(wT, {
      A: () => MT,
      B: () => uT,
      E: () => mT,
      F: () => UT,
      c: () => AT,
      e: () => ST,
      g: () => FT,
      i: () => RT,
      m: () => GT,
      n: () => oT,
      r: () => VT,
      u: () => hT,
      w: () => DT
    });
    var dT = NT(78),
      yT = NT(4720),
      rT = NT(4203),
      xT = NT(32),
      YT = NT(6174);
    const GT = 8,
      oT = "InGameHeaderContainer",
      VT = "TopRightElements",
      hT = "TopRightAlerts";

    function mT(TT) {
      const [wT] = (0, yT.e)(), [NT, rT] = (0, dT.useState)(!1);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const wT = document.querySelector(`.${oT}`),
          NT = document.querySelector(`.${VT}`),
          dT = () => {
            const dT = TT.getBoundingClientRect(),
              yT = wT ? wT.getBoundingClientRect().right : 0,
              xT = NT ? NT.getBoundingClientRect().left : window.innerWidth,
              YT = dT.left < yT + GT,
              oT = dT.right > xT - GT;
            rT(YT || oT)
          };
        dT();
        const yT = new ResizeObserver(dT);
        return yT.observe(TT), wT && yT.observe(wT), NT && yT.observe(NT), () => {
          yT.disconnect()
        }
      }), [TT, wT]), NT
    }
    const WT = `.InGameUi .${oT}`,
      BT = [WT, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      FT = `.InGameUi .${VT}`,
      RT = `${FT} .${YT.c}`,
      ST = "cornerPushed",
      AT = 1e3;

    function DT(TT, wT, NT) {
      for (const dT of NT) wT.includes(dT) || TT.observe(dT);
      for (const dT of wT) NT.includes(dT) || TT.unobserve(dT);
      return NT
    }

    function MT(TT, wT) {
      return fT(TT).some((TT => kT(TT, wT)))
    }

    function uT(TT, wT) {
      return fT(TT).some((TT => {
        var NT;
        return TT.getBoundingClientRect().bottom > wT.top && 0 !== (null === (NT = TT.closest(`.${YT.h}-exit`)) || void 0 === NT ? void 0 : NT.getBoundingClientRect().height) && kT(TT, wT)
      }))
    }

    function fT(TT) {
      return Array.from(TT.querySelectorAll(`:scope > .${YT.h} .NotificationToast`))
    }

    function kT(TT, wT) {
      const NT = TT.getBoundingClientRect(),
        dT = new DOMMatrixReadOnly(getComputedStyle(TT).transform).m41;
      return NT.width > 0 && wT.left < NT.right - dT + GT && wT.right > NT.left - dT - GT
    }
    const XT = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function UT(TT) {
      let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TT,
        NT = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        yT = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [YT, oT] = (0, dT.useState)(XT), VT = (0, dT.useRef)(null);
      return (0, dT.useLayoutEffect)((() => {
        if (!TT) return;
        const dT = new ResizeObserver((() => {
          fT()
        }));
        dT.observe(TT), wT && wT !== TT && dT.observe(wT);
        let YT = [],
          mT = null;

        function ST(TT, wT, NT) {
          oT((dT => dT.top === TT && dT.bottom === wT && dT.belowToasts === NT ? dT : {
            top: TT,
            bottom: wT,
            belowToasts: NT
          }))
        }

        function uT(TT) {
          var NT, dT;
          const yT = null !== (NT = null === wT || void 0 === wT || null === (dT = wT.offsetParent) || void 0 === dT ? void 0 : dT.getBoundingClientRect().top) && void 0 !== NT ? NT : 0;
          return Math.ceil(TT + GT / 2) - Math.round(yT)
        }

        function fT() {
          var wT;
          const rT = TT.getBoundingClientRect(),
            xT = Math.ceil(rT.bottom),
            oT = function() {
              var TT, wT;
              const NT = BT.map((TT => document.querySelector(TT))).filter((TT => null !== TT));
              mT = yT ? document.querySelector(RT) : null;
              const rT = null === (TT = mT) || void 0 === TT ? void 0 : TT.closest(FT),
                xT = null === (wT = mT) || void 0 === wT ? void 0 : wT.closest(`.${hT}`);
              return YT = DT(dT, YT, mT && rT && xT ? [...NT, mT, rT, xT] : NT), NT
            }(),
            VT = function(TT) {
              if (!mT) return null;
              const wT = mT.getBoundingClientRect();
              return wT.height <= 0 ? null : MT(mT, TT) ? uT(wT.bottom) : null
            }(rT),
            AT = oT.filter((TT => {
              const wT = TT.getBoundingClientRect();
              return wT.width > 0 && wT.height > 0 && rT.left < wT.right + GT && rT.right > wT.left - GT
            }));
          if (0 === AT.length && !NT) return void ST(null, xT, VT);
          const fT = oT.find((TT => TT.matches(WT)));
          ST(uT(Math.max(null !== (wT = null === fT || void 0 === fT ? void 0 : fT.getBoundingClientRect().bottom) && void 0 !== wT ? wT : 0, ...AT.map((TT => TT.getBoundingClientRect().bottom)))), xT, VT)
        }
        VT.current = fT;
        const kT = setInterval(fT, AT);
        fT(), window.addEventListener("resize", fT);
        const XT = (0, xT.i)(rT.f, fT);
        return () => {
          VT.current = null, dT.disconnect(), clearInterval(kT), window.removeEventListener("resize", fT), XT()
        }
      }), [TT, wT, NT, yT]), (0, dT.useLayoutEffect)((() => {
        var TT;
        null === (TT = VT.current) || void 0 === TT || TT.call(VT)
      }), [YT.top, YT.belowToasts]), YT
    }
  },
  64483: (TT, wT, NT) => {
    NT.d(wT, {
      d: () => rT
    });
    var dT = NT(78),
      yT = NT(1513);
    const rT = (0, dT.memo)((function(TT) {
      let {
        controller: wT
      } = TT;
      return (0, yT.jsxs)("div", {
        className: "DamageFeedback",
        ref: wT.bindElement,
        children: [(0, yT.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, yT.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, yT.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  64475: (TT, wT, NT) => {
    NT.d(wT, {
      b: () => GT
    });
    var dT = NT(4088),
      yT = NT(32);
    const rT = "DamageFeedbackArcsShown",
      xT = .45,
      YT = .2;
    class GT {
      constructor(TT, wT) {
        let {
          arcs: NT = !0,
          edgeGlow: dT = !0,
          lowHealthShade: rT = !0,
          enabled: xT = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = TT, this.localPlayerId = wT, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.VT = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = TT => {
          var wT, NT;
          this.clearHits(), this.root = TT, this.lowLayer = null !== (wT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".DamageFeedbackLow")) && void 0 !== wT ? wT : null, this.arcLayer = null !== (NT = null === TT || void 0 === TT ? void 0 : TT.querySelector(".DamageFeedbackArcs")) && void 0 !== NT ? NT : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: NT,
          edgeGlow: dT,
          lowHealthShade: rT
        }, this.enabled = xT, this.token = yT.h.subscribe("damagedByOtherPlayer", (TT => {
          let {
            direction: wT,
            GT: NT
          } = TT;
          this.onHurt(wT, NT)
        })), this.syncHealth(), this.showCustomDamage()
      }
      PU(TT) {
        TT !== this.enabled && (this.enabled = TT, this.showCustomDamage(), TT || this.clearHits(), this.showRoot())
      }
      frame(TT) {
        this.syncHealth(), this.cameraHeading = TT;
        for (const wT of this.arcs) this.drawArcAngle(wT)
      }
      dispose() {
        yT.h.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(rT)
      }
      showCustomDamage() {
        document.body.classList.toggle(rT, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var TT;
        const wT = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          NT = null !== (TT = null === wT || void 0 === wT ? void 0 : wT.watchingId) && void 0 !== TT ? TT : null;
        NT !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = NT);
        const yT = (0, dT.e)(wT, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          rT = (0, dT.e)(wT, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          xT = (0, dT.e)(wT, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(yT, this.readHealth) && Object.is(rT, this.readShield) && Object.is(xT, this.readMaxHealth)) return;
        if (this.readHealth = yT, this.readShield = rT, this.readMaxHealth = xT, null === yT || void 0 === yT || !xT) return this.lastHealthPool = null, this.maxHealth = null, this.VT = 1, this.dead = !1, void this.drawLow();
        const YT = yT + (null !== rT && void 0 !== rT ? rT : 0);
        if (null !== this.lastHealthPool && YT < this.lastHealthPool) {
          const TT = performance.now(),
            wT = (this.lastHealthPool - YT) / xT;
          this.lastDrop = TT - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + wT,
            at: this.lastDrop.at
          } : {
            frac: wT,
            at: TT
          }
        }
        this.dead = yT <= 0, this.dead && this.clearHits(), this.lastHealthPool = YT, this.maxHealth = xT, this.VT = yT > 0 ? yT / xT : 1, this.drawLow()
      }
      onHurt(TT, wT) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const NT = Math.min(1, this.takeDamageFrac(wT) / .3);
        null !== TT && this.parts.arcs && this.showArc(TT, NT), this.parts.edgeGlow && this.flashEdge(null === TT ? null : TT - this.cameraHeading, .4 + .6 * NT)
      }
      takeDamageFrac(TT) {
        if (void 0 !== TT && this.maxHealth) return TT / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: wT
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, wT
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const TT = VT((xT - this.VT) / .25),
          wT = VT((YT - this.VT) / .15000000000000002),
          NT = this.VT < xT;
        this.lowLayer.classList.toggle("Active", NT), this.lowLayer.classList.toggle("Critical", this.VT < YT), this.lowLayer.style.opacity = String(NT ? .55 + .3 * TT + .15 * wT : 0)
      }
      showArc(TT, wT) {
        var NT, dT;
        if (!this.arcLayer) return;
        let yT = this.arcs.find((wT => oT(wT.direction, TT) < .6));
        if (!yT) {
          const wT = document.createElement("div");
          wT.className = "DamageFeedbackArc", wT.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(wT), yT = {
            element: wT,
            direction: TT,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(yT)
        }
        yT.direction = TT, this.drawArcAngle(yT);
        const rT = yT.fade ? Number(getComputedStyle(yT.element).opacity) : 0;
        null === (NT = yT.fade) || void 0 === NT || NT.cancel(), null === (dT = yT.pop) || void 0 === dT || dT.cancel(), yT.element.style.opacity = "1";
        const xT = yT.element.animate([{
          opacity: rT
        }, {
          opacity: 1
        }], 144);
        yT.fade = xT, yT.pop = yT.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * wT
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const YT = yT;
        xT.onfinish = () => {
          if (YT.fade !== xT) return;
          const TT = YT.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          TT.startTime = xT.startTime, YT.fade = TT, TT.onfinish = () => {
            YT.fade === TT && (YT.element.remove(), hT(this.arcs, YT))
          }
        }
      }
      drawArcAngle(TT) {
        const wT = TT.direction - this.cameraHeading;
        (null === TT.drawnAngle || Math.abs(wT - TT.drawnAngle) > .005) && (TT.drawnAngle = wT, TT.element.style.rotate = `${wT}rad`)
      }
      flashEdge(TT, wT) {
        var NT, dT, yT;
        if (!this.root) return;
        let rT = this.flashes.find((wT => null === wT.angle || null === TT ? wT.angle === TT : oT(wT.angle, TT) < .5));
        if (!rT) {
          const wT = document.createElement("div");
          wT.className = "DamageFeedbackFlash";
          const NT = wT.appendChild(document.createElement("div"));
          NT.className = "DamageFeedbackFlashGlow", this.root.insertBefore(wT, this.arcLayer), rT = {
            element: wT,
            glow: NT,
            angle: TT,
            level: 0,
            animation: null
          }, this.flashes.push(rT)
        }
        const xT = null === (NT = rT.animation) || void 0 === NT || null === (dT = NT.effect) || void 0 === dT ? void 0 : dT.getComputedTiming().progress,
          YT = null === xT || void 0 === xT ? 0 : rT.level * (1 - xT);
        rT.level = Math.min(1, Math.max(wT, YT + .6 * wT)), rT.angle = TT;
        const {
          x: GT,
          y: VT,
          rx: mT,
          ry: WT
        } = function(TT, wT) {
          const NT = window.innerWidth,
            dT = window.innerHeight;
          if (null === TT) return {
            x: NT / 2,
            y: dT / 2,
            rx: 0,
            ry: 0
          };
          const yT = Math.sin(TT),
            rT = -Math.cos(TT),
            xT = NT / 2 / Math.max(1e-6, Math.abs(yT)),
            YT = dT / 2 / Math.max(1e-6, Math.abs(rT)),
            GT = Math.min(xT, YT),
            oT = Math.round(NT / 2 + yT * GT),
            VT = Math.round(dT / 2 + rT * GT),
            hT = dT / 100 * (.85 + .25 * wT),
            mT = xT <= YT,
            WT = Math.round((mT ? 30 : 74) * hT),
            BT = Math.round((mT ? 58 : 26) * hT);
          return {
            x: oT,
            y: VT,
            rx: WT,
            ry: BT
          }
        }(TT, rT.level), {
          style: BT
        } = rT.glow;
        rT.glow.classList.toggle("Everywhere", null === TT), BT.setProperty("--glowX", `${GT}px`), BT.setProperty("--glowY", `${VT}px`), BT.setProperty("--glowRx", `${mT}px`), BT.setProperty("--glowRy", `${WT}px`), rT.element.style.transformOrigin = `${GT}px ${VT}px`, null === (yT = rT.animation) || void 0 === yT || yT.cancel();
        const FT = rT.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: rT.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * rT.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * rT.level
        });
        rT.animation = FT;
        const RT = rT;
        FT.onfinish = () => {
          RT.animation === FT && (RT.element.remove(), hT(this.flashes, RT))
        }
      }
      clearHits() {
        for (const dT of this.arcs) {
          var TT, wT;
          null === (TT = dT.fade) || void 0 === TT || TT.cancel(), dT.fade = null, null === (wT = dT.pop) || void 0 === wT || wT.cancel(), dT.element.remove()
        }
        this.arcs.length = 0;
        for (const dT of this.flashes) {
          var NT;
          null === (NT = dT.animation) || void 0 === NT || NT.cancel(), dT.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function oT(TT, wT) {
      return Math.abs(Math.atan2(Math.sin(TT - wT), Math.cos(TT - wT)))
    }

    function VT(TT) {
      return Math.max(0, Math.min(1, TT))
    }

    function hT(TT, wT) {
      const NT = TT.indexOf(wT); - 1 !== NT && TT.splice(NT, 1)
    }
  }
};
Object.freeze(modules);
for (const TT in modules) Object.freeze(modules[TT]);