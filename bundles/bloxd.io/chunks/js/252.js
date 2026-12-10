export const id = 252;
export const ids = [252];
export const modules = {
  37375: (ff, tf, If) => {
    If.d(tf, {
      c: () => Lf
    });
    var bf = If(6279),
      ef = If(6282);

    function Lf(ff) {
      let {
        children: tf,
        showing: If,
        globallyUniqueKey: Lf,
        alwaysMountChildren: nf = !1,
        doGameplayStartStopOnShow: Ef = !0,
        keepsMovement: af = !1
      } = ff;
      return (0, ef.d)(!0, If, Lf, af), (0, bf.b)(Ef, If), If || nf ? tf : null
    }
  },
  37571: (ff, tf, If) => {
    If.d(tf, {
      D: () => zf,
      G: () => lf,
      e: () => Uf,
      g: () => wf,
      k: () => of,
      l: () => Cf,
      m: () => af,
      n: () => df,
      q: () => sf,
      r: () => Df,
      s: () => Jf,
      v: () => rf,
      z: () => Tf
    });
    var bf = If(77),
      ef = If(4531),
      Lf = If(4089),
      nf = If(28),
      Ef = If(5975);
    const af = 8,
      df = "InGameHeaderContainer",
      sf = "TopRightElements",
      Df = "TopRightAlerts";

    function zf(ff) {
      const [tf] = (0, ef.b)(), [If, Lf] = (0, bf.useState)(!1);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const tf = document.querySelector(`.${df}`),
          If = document.querySelector(`.${sf}`),
          bf = () => {
            const bf = ff.getBoundingClientRect(),
              ef = tf ? tf.getBoundingClientRect().right : 0,
              nf = If ? If.getBoundingClientRect().left : window.innerWidth,
              Ef = bf.left < ef + af,
              df = bf.right > nf - af;
            Lf(Ef || df)
          };
        bf();
        const ef = new ResizeObserver(bf);
        return ef.observe(ff), tf && ef.observe(tf), If && ef.observe(If), () => {
          ef.disconnect()
        }
      }), [ff, tf]), If
    }
    const uf = `.InGameUi .${df}`,
      Xf = [uf, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      of = `.InGameUi .${sf}`,
      Cf = `${of} .${Ef.d}`,
      wf = "cornerPushed",
      Uf = 1e3;

    function Jf(ff, tf, If) {
      for (const bf of If) tf.includes(bf) || ff.observe(bf);
      for (const bf of tf) If.includes(bf) || ff.unobserve(bf);
      return If
    }

    function rf(ff, tf) {
      return Of(ff).some((ff => kf(ff, tf)))
    }

    function Tf(ff, tf) {
      return Of(ff).some((ff => {
        var If;
        return ff.getBoundingClientRect().bottom > tf.top && 0 !== (null === (If = ff.closest(`.${Ef.g}-exit`)) || void 0 === If ? void 0 : If.getBoundingClientRect().height) && kf(ff, tf)
      }))
    }

    function Of(ff) {
      return Array.from(ff.querySelectorAll(`:scope > .${Ef.g} .NotificationToast`))
    }

    function kf(ff, tf) {
      const If = ff.getBoundingClientRect(),
        bf = new DOMMatrixReadOnly(getComputedStyle(ff).transform).m41;
      return If.width > 0 && tf.left < If.right - bf + af && tf.right > If.left - bf - af
    }
    const Kf = {
      top: null,
      bottom: null,
      belowToasts: null
    };

    function lf(ff) {
      let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ff,
        If = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
        ef = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const [Ef, df] = (0, bf.useState)(Kf), sf = (0, bf.useRef)(null);
      return (0, bf.useLayoutEffect)((() => {
        if (!ff) return;
        const bf = new ResizeObserver((() => {
          Of()
        }));
        bf.observe(ff), tf && tf !== ff && bf.observe(tf);
        let Ef = [],
          zf = null;

        function wf(ff, tf, If) {
          df((bf => bf.top === ff && bf.bottom === tf && bf.belowToasts === If ? bf : {
            top: ff,
            bottom: tf,
            belowToasts: If
          }))
        }

        function Tf(ff) {
          var If, bf;
          const ef = null !== (If = null === tf || void 0 === tf || null === (bf = tf.offsetParent) || void 0 === bf ? void 0 : bf.getBoundingClientRect().top) && void 0 !== If ? If : 0;
          return Math.ceil(ff + af / 2) - Math.round(ef)
        }

        function Of() {
          var tf;
          const Lf = ff.getBoundingClientRect(),
            nf = Math.ceil(Lf.bottom),
            df = function() {
              var ff, tf;
              const If = Xf.map((ff => document.querySelector(ff))).filter((ff => null !== ff));
              zf = ef ? document.querySelector(Cf) : null;
              const Lf = null === (ff = zf) || void 0 === ff ? void 0 : ff.closest(of),
                nf = null === (tf = zf) || void 0 === tf ? void 0 : tf.closest(`.${Df}`);
              return Ef = Jf(bf, Ef, zf && Lf && nf ? [...If, zf, Lf, nf] : If), If
            }(),
            sf = function(ff) {
              if (!zf) return null;
              const tf = zf.getBoundingClientRect();
              return tf.height <= 0 ? null : rf(zf, ff) ? Tf(tf.bottom) : null
            }(Lf),
            Uf = df.filter((ff => {
              const tf = ff.getBoundingClientRect();
              return tf.width > 0 && tf.height > 0 && Lf.left < tf.right + af && Lf.right > tf.left - af
            }));
          if (0 === Uf.length && !If) return void wf(null, nf, sf);
          const Of = df.find((ff => ff.matches(uf)));
          wf(Tf(Math.max(null !== (tf = null === Of || void 0 === Of ? void 0 : Of.getBoundingClientRect().bottom) && void 0 !== tf ? tf : 0, ...Uf.map((ff => ff.getBoundingClientRect().bottom)))), nf, sf)
        }
        sf.current = Of;
        const kf = setInterval(Of, Uf);
        Of(), window.addEventListener("resize", Of);
        const Kf = (0, nf.g)(Lf.i, Of);
        return () => {
          sf.current = null, bf.disconnect(), clearInterval(kf), window.removeEventListener("resize", Of), Kf()
        }
      }), [ff, tf, If, ef]), (0, bf.useLayoutEffect)((() => {
        var ff;
        null === (ff = sf.current) || void 0 === ff || ff.call(sf)
      }), [Ef.top, Ef.belowToasts]), Ef
    }
  },
  64523: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    var bf = If(77),
      ef = If(1474);
    const Lf = (0, bf.memo)((function(ff) {
      let {
        controller: tf
      } = ff;
      return (0, ef.jsxs)("div", {
        className: "DamageFeedback",
        ref: tf.bindElement,
        children: [(0, ef.jsx)("div", {
          className: "DamageFeedbackLow",
          children: (0, ef.jsx)("div", {
            className: "DamageFeedbackShade"
          })
        }), (0, ef.jsx)("div", {
          className: "DamageFeedbackArcs"
        })]
      })
    }))
  },
  64515: (ff, tf, If) => {
    If.d(tf, {
      d: () => af
    });
    var bf = If(3959),
      ef = If(28);
    const Lf = "DamageFeedbackArcsShown",
      nf = .45,
      Ef = .2;
    class af {
      constructor(ff, tf) {
        let {
          arcs: If = !0,
          edgeGlow: bf = !0,
          lowHealthShade: Lf = !0,
          enabled: nf = !0
        } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.api = ff, this.localPlayerId = tf, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.maxHealth = null, this.Ie = 1, this.dead = !1, this.enabled = void 0, this.parts = void 0, this.cameraHeading = 0, this.token = void 0, this.readHealth = NaN, this.readShield = NaN, this.readMaxHealth = NaN, this.readWatching = void 0, this.bindElement = ff => {
          var tf, If;
          this.clearHits(), this.root = ff, this.lowLayer = null !== (tf = null === ff || void 0 === ff ? void 0 : ff.querySelector(".DamageFeedbackLow")) && void 0 !== tf ? tf : null, this.arcLayer = null !== (If = null === ff || void 0 === ff ? void 0 : ff.querySelector(".DamageFeedbackArcs")) && void 0 !== If ? If : null, this.showRoot(), this.drawLow()
        }, this.parts = {
          arcs: If,
          edgeGlow: bf,
          lowHealthShade: Lf
        }, this.enabled = nf, this.token = ef.f.subscribe("damagedByOtherPlayer", (ff => {
          let {
            direction: tf,
            fe: If
          } = ff;
          this.onHurt(tf, If)
        })), this.syncHealth(), this.showCustomDamage()
      }
      XT(ff) {
        ff !== this.enabled && (this.enabled = ff, this.showCustomDamage(), ff || this.clearHits(), this.showRoot())
      }
      frame(ff) {
        this.syncHealth(), this.cameraHeading = ff;
        for (const tf of this.arcs) this.drawArcAngle(tf)
      }
      dispose() {
        ef.f.unsubscribe(this.token), this.clearHits(), document.body.classList.remove(Lf)
      }
      showCustomDamage() {
        document.body.classList.toggle(Lf, this.enabled && this.parts.arcs)
      }
      showRoot() {
        this.root && (this.root.style.display = this.enabled ? "" : "none")
      }
      syncHealth() {
        var ff;
        const tf = this.api.getClientOption(this.localPlayerId, "_spectatorHud"),
          If = null !== (ff = null === tf || void 0 === tf ? void 0 : tf.watchingId) && void 0 !== ff ? ff : null;
        If !== this.readWatching && (void 0 !== this.readWatching && (this.readHealth = NaN, this.lastHealthPool = null, this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, this.clearHits()), this.readWatching = If);
        const ef = (0, bf.i)(tf, "_health", this.api.getClientOption(this.localPlayerId, "_health")),
          Lf = (0, bf.i)(tf, "_shield", this.api.getClientOption(this.localPlayerId, "_shield")),
          nf = (0, bf.i)(tf, "_totalMaxHealth", this.api.getClientOption(this.localPlayerId, "_totalMaxHealth"));
        if (Object.is(ef, this.readHealth) && Object.is(Lf, this.readShield) && Object.is(nf, this.readMaxHealth)) return;
        if (this.readHealth = ef, this.readShield = Lf, this.readMaxHealth = nf, null === ef || void 0 === ef || !nf) return this.lastHealthPool = null, this.maxHealth = null, this.Ie = 1, this.dead = !1, void this.drawLow();
        const Ef = ef + (null !== Lf && void 0 !== Lf ? Lf : 0);
        if (null !== this.lastHealthPool && Ef < this.lastHealthPool) {
          const ff = performance.now(),
            tf = (this.lastHealthPool - Ef) / nf;
          this.lastDrop = ff - this.lastDrop.at < 300 ? {
            frac: this.lastDrop.frac + tf,
            at: this.lastDrop.at
          } : {
            frac: tf,
            at: ff
          }
        }
        this.dead = ef <= 0, this.dead && this.clearHits(), this.lastHealthPool = Ef, this.maxHealth = nf, this.Ie = ef > 0 ? ef / nf : 1, this.drawLow()
      }
      onHurt(ff, tf) {
        if (this.syncHealth(), this.dead || !this.enabled) return;
        const If = Math.min(1, this.takeDamageFrac(tf) / .3);
        null !== ff && this.parts.arcs && this.showArc(ff, If), this.parts.edgeGlow && this.flashEdge(null === ff ? null : ff - this.cameraHeading, .4 + .6 * If)
      }
      takeDamageFrac(ff) {
        if (void 0 !== ff && this.maxHealth) return ff / this.maxHealth;
        if (performance.now() - this.lastDrop.at >= 300) return .12;
        const {
          frac: tf
        } = this.lastDrop;
        return this.lastDrop = {
          frac: 0,
          at: -1 / 0
        }, tf
      }
      drawLow() {
        if (!this.lowLayer || !this.parts.lowHealthShade) return;
        const ff = sf((nf - this.Ie) / .25),
          tf = sf((Ef - this.Ie) / .15000000000000002),
          If = this.Ie < nf;
        this.lowLayer.classList.toggle("Active", If), this.lowLayer.classList.toggle("Critical", this.Ie < Ef), this.lowLayer.style.opacity = String(If ? .55 + .3 * ff + .15 * tf : 0)
      }
      showArc(ff, tf) {
        var If, bf;
        if (!this.arcLayer) return;
        let ef = this.arcs.find((tf => df(tf.direction, ff) < .6));
        if (!ef) {
          const tf = document.createElement("div");
          tf.className = "DamageFeedbackArc", tf.appendChild(document.createElement("div")).className = "DamageFeedbackArcBand", this.arcLayer.appendChild(tf), ef = {
            element: tf,
            direction: ff,
            drawnAngle: null,
            fade: null,
            pop: null
          }, this.arcs.push(ef)
        }
        ef.direction = ff, this.drawArcAngle(ef);
        const Lf = ef.fade ? Number(getComputedStyle(ef.element).opacity) : 0;
        null === (If = ef.fade) || void 0 === If || If.cancel(), null === (bf = ef.pop) || void 0 === bf || bf.cancel(), ef.element.style.opacity = "1";
        const nf = ef.element.animate([{
          opacity: Lf
        }, {
          opacity: 1
        }], 144);
        ef.fade = nf, ef.pop = ef.element.animate([{
          scale: 1.1 + (1.16 - 1.1) * tf
        }, {
          scale: 1
        }], {
          duration: 160,
          easing: "cubic-bezier(0.2, 0.7, 0.3, 1)"
        });
        const Ef = ef;
        nf.onfinish = () => {
          if (Ef.fade !== nf) return;
          const ff = Ef.element.animate([{
            opacity: 1
          }, {
            opacity: 0
          }], {
            delay: 936,
            duration: 864,
            easing: "cubic-bezier(0.4, 0, 0.7, 1)",
            fill: "forwards"
          });
          ff.startTime = nf.startTime, Ef.fade = ff, ff.onfinish = () => {
            Ef.fade === ff && (Ef.element.remove(), Df(this.arcs, Ef))
          }
        }
      }
      drawArcAngle(ff) {
        const tf = ff.direction - this.cameraHeading;
        (null === ff.drawnAngle || Math.abs(tf - ff.drawnAngle) > .005) && (ff.drawnAngle = tf, ff.element.style.rotate = `${tf}rad`)
      }
      flashEdge(ff, tf) {
        var If, bf, ef;
        if (!this.root) return;
        let Lf = this.flashes.find((tf => null === tf.angle || null === ff ? tf.angle === ff : df(tf.angle, ff) < .5));
        if (!Lf) {
          const tf = document.createElement("div");
          tf.className = "DamageFeedbackFlash";
          const If = tf.appendChild(document.createElement("div"));
          If.className = "DamageFeedbackFlashGlow", this.root.insertBefore(tf, this.arcLayer), Lf = {
            element: tf,
            glow: If,
            angle: ff,
            level: 0,
            animation: null
          }, this.flashes.push(Lf)
        }
        const nf = null === (If = Lf.animation) || void 0 === If || null === (bf = If.effect) || void 0 === bf ? void 0 : bf.getComputedTiming().progress,
          Ef = null === nf || void 0 === nf ? 0 : Lf.level * (1 - nf);
        Lf.level = Math.min(1, Math.max(tf, Ef + .6 * tf)), Lf.angle = ff;
        const {
          x: af,
          y: sf,
          rx: zf,
          ry: uf
        } = function(ff, tf) {
          const If = window.innerWidth,
            bf = window.innerHeight;
          if (null === ff) return {
            x: If / 2,
            y: bf / 2,
            rx: 0,
            ry: 0
          };
          const ef = Math.sin(ff),
            Lf = -Math.cos(ff),
            nf = If / 2 / Math.max(1e-6, Math.abs(ef)),
            Ef = bf / 2 / Math.max(1e-6, Math.abs(Lf)),
            af = Math.min(nf, Ef),
            df = Math.round(If / 2 + ef * af),
            sf = Math.round(bf / 2 + Lf * af),
            Df = bf / 100 * (.85 + .25 * tf),
            zf = nf <= Ef,
            uf = Math.round((zf ? 30 : 74) * Df),
            Xf = Math.round((zf ? 58 : 26) * Df);
          return {
            x: df,
            y: sf,
            rx: uf,
            ry: Xf
          }
        }(ff, Lf.level), {
          style: Xf
        } = Lf.glow;
        Lf.glow.classList.toggle("Everywhere", null === ff), Xf.setProperty("--glowX", `${af}px`), Xf.setProperty("--glowY", `${sf}px`), Xf.setProperty("--glowRx", `${zf}px`), Xf.setProperty("--glowRy", `${uf}px`), Lf.element.style.transformOrigin = `${af}px ${sf}px`, null === (ef = Lf.animation) || void 0 === ef || ef.cancel();
        const of = Lf.element.animate([{
          opacity: 0,
          scale: .82,
          easing: "cubic-bezier(0.2, 0.8, 0.3, 1)"
        }, {
          opacity: Lf.level,
          scale: 1,
          offset: .12,
          easing: "linear"
        }, {
          opacity: .8 * Lf.level,
          offset: .38,
          easing: "cubic-bezier(0.4, 0, 0.7, 1)"
        }, {
          opacity: 0,
          scale: .92
        }], {
          duration: 520 + 180 * Lf.level
        });
        Lf.animation = of;
        const Cf = Lf;
        of.onfinish = () => {
          Cf.animation === of && (Cf.element.remove(), Df(this.flashes, Cf))
        }
      }
      clearHits() {
        for (const bf of this.arcs) {
          var ff, tf;
          null === (ff = bf.fade) || void 0 === ff || ff.cancel(), bf.fade = null, null === (tf = bf.pop) || void 0 === tf || tf.cancel(), bf.element.remove()
        }
        this.arcs.length = 0;
        for (const bf of this.flashes) {
          var If;
          null === (If = bf.animation) || void 0 === If || If.cancel(), bf.element.remove()
        }
        this.flashes.length = 0
      }
    }

    function df(ff, tf) {
      return Math.abs(Math.atan2(Math.sin(ff - tf), Math.cos(ff - tf)))
    }

    function sf(ff) {
      return Math.max(0, Math.min(1, ff))
    }

    function Df(ff, tf) {
      const If = ff.indexOf(tf); - 1 !== If && ff.splice(If, 1)
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);