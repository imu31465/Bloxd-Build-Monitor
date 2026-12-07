export const id = 251;
export const ids = [251];
export const modules = {
  39774: (xx, px, gx) => {
    gx.r(px), gx.d(px, {
      GiftOpening: () => bp
    });
    var Zx = gx(74),
      Px = gx(1352),
      Ux = gx.n(Px),
      bx = gx(1429),
      Fx = gx(24),
      fx = gx(1812),
      zx = gx(37019),
      kx = gx(6090),
      sx = gx(1770),
      ax = gx(1693),
      wx = gx(3840),
      Nx = gx(4364),
      lx = gx(3831),
      Ix = gx(1369),
      cx = gx(5168),
      vx = gx(1526);
    const dx = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Yx(xx) {
      let {
        wrap: px,
        className: gx,
        rootRef: Zx,
        bodyRef: Px,
        lidRef: bx,
        seamRef: Fx
      } = xx;
      const fx = dx[px];
      return (0, vx.jsxs)("div", {
        className: Ux()("GiftBox", `GiftBoxWrap_${px}`, gx),
        ref: Zx,
        children: [(0, vx.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, vx.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Px,
          children: [(0, vx.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, vx.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [fx && (0, vx.jsx)("span", {
                className: "GiftBoxPrint",
                children: fx
              }), "blocks" === px && (0, vx.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, vx.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, vx.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, vx.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, vx.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, vx.jsxs)("div", {
              className: "GiftBoxLid",
              ref: bx,
              children: [(0, vx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, vx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, vx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, vx.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, vx.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, vx.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, vx.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, vx.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Fx
          })]
        })]
      })
    }
    var qx = gx(5845),
      hx = gx(4522),
      nx = gx(3673);

    function ox(xx, px) {
      const [gx] = px.cosmeticPacks;
      return void 0 !== gx ? (0, nx.g)(gx) : px.superDays > 0 ? xx("paymentHistory:superRankDays", {
        count: px.superDays
      }) : px.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
        count: px.hyperDays
      }) : xx("paymentHistory:premiumCurrency", {
        count: px.premiumCurrency
      })
    }

    function Lx(xx) {
      var px, gx;
      const {
        t: Zx
      } = (0, bx.D)(), Px = (0, hx.d)(null !== (px = xx.message) && void 0 !== px ? px : "");
      return null === Px ? null : Zx(Px.key, {
        name: xx.recipientName,
        tier: null !== (gx = xx.tierLabel) && void 0 !== gx ? gx : ""
      })
    }

    function Tx(xx) {
      let {
        gift: px,
        shown: gx
      } = xx;
      const {
        t: Zx
      } = (0, bx.D)(), Px = Lx(px);
      return (0, vx.jsxs)("div", {
        className: Ux()("GiftOpeningCard", {
          GiftOpeningCardShown: gx
        }),
        children: [(0, vx.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: ox(Zx, px.items)
        }), null !== Px && (0, vx.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Px
        }), (0, vx.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: px.senderName
        })]
      })
    }

    function Cx(xx) {
      let {
        gift: px
      } = xx;
      const gx = Lx(px);
      return null === gx ? null : (0, vx.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${gx}"`
      })
    }

    function Hx(xx) {
      let {
        gift: px,
        preview: gx,
        analyticsValue: Zx,
        onReplay: Px,
        onClose: Ux
      } = xx;
      const {
        t: zx
      } = (0, bx.D)(), {
        gameState: kx
      } = (0, Fx.p)(["gameState"]), wx = !gx && px.items.cosmeticPacks.length > 0 && !(0, Fx.g)(kx);
      return (0, vx.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [gx && (0, vx.jsxs)(sx.g, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Px,
          children: [(0, vx.jsx)(ax.b, {
            name: "rotate-right"
          }), " ", zx("giftOpening:replay")]
        }), wx && (0, vx.jsx)(sx.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, fx.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Zx
            }), (0, nx.k)(), Ux()
          },
          children: zx("general:customize")
        }), (0, vx.jsx)(sx.g, {
          className: "GiftOpeningButton",
          padDefaultFocus: !wx,
          touchPressOn: "pointerup",
          onClick: Ux,
          children: zx(gx ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Bx = gx(39780);
    const ex = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Xx = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      yx = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Dx(xx, px) {
      return "sting" === xx ? ex[px] : Xx[xx]
    }

    function Jx(xx, px) {
      let gx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Bx.c.play(Dx(xx, px), yx[xx]).rate(Math.pow(2, 2 * gx / 12))
      } catch (Zx) {
        console.warn("[gift-opening] a sound failed to play", Zx)
      }
    }
    const Qx = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Kx {
      constructor(xx, px) {
        this.parts = xx, this.options = px, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(xx) {
        this.phase = xx, this.options.onPhase(xx)
      }
      at(xx, px) {
        this.timers.push(setTimeout(px, xx))
      }
      animate(xx, px, gx) {
        this.animations.push(xx.animate(px, {
          fill: "forwards",
          ...gx
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: xx,
          reducedMotion: px
        } = this.options, gx = px ? [{
          opacity: 0
        }, {
          opacity: 1
        }] : [{
          transform: "translateY(-140%) scale(0.9)",
          opacity: 0,
          easing: "cubic-bezier(0.55, 0, 1, 0.45)"
        }, {
          transform: "translateY(0) scale(1.14, 0.86)",
          opacity: 1,
          offset: .68
        }, {
          transform: "scale(0.95, 1.07)",
          offset: .84
        }, {
          transform: "none"
        }];
        this.animate(this.parts.body, gx, {
          duration: px ? 200 : xx.arriveMs,
          fill: "none"
        }), this.at(px ? 200 : xx.arriveMs, (() => {
          this.setPhase("wait")
        }))
      }
      tap() {
        switch (this.phase) {
          case "wait":
            return void(this.options.reducedMotion ? this.openQuietly() : this.charge());
          case "charge":
            return this.clearTimers(), this.cancelAnimations(), void this.burst(this.options.timeline.burstAt);
          case "reveal":
          case "card":
            return void this.skip()
        }
      }
      openQuietly() {
        this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
          opacity: 1
        }, {
          opacity: 0
        }], {
          duration: 300
        }), this.animate(this.parts.character, [{
          opacity: 0,
          transform: "scale(0.95)"
        }, {
          opacity: 1,
          transform: "none"
        }], {
          duration: 300
        }), Jx("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: xx,
          tier: px,
          fx: gx
        } = this.options;
        this.setPhase("charge");
        const Zx = xx.wobbles,
          Px = xx.burstAt,
          Ux = (xx.chargeMs - 80) / Zx.length,
          bx = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Px
          }];
        Zx.forEach(((xx, gx) => {
          const Zx = 80 + gx * Ux;
          bx.push({
            transform: `rotate(${xx}deg) translateX(${.3*xx}px)`,
            offset: (Zx + .3 * Ux) / Px
          }), bx.push({
            transform: `rotate(${-xx}deg) translateX(${.3*-xx}px)`,
            offset: (Zx + .75 * Ux) / Px
          }), this.at(Zx, (() => {
            Jx("wobble", px, gx)
          }))
        })), bx.push({
          transform: "rotate(0deg)",
          offset: xx.chargeMs / Px
        }), bx.push({
          transform: "scale(1.12, 0.84)",
          offset: (xx.chargeMs + 40) / Px
        }), bx.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, bx, {
          duration: Px
        });
        const Fx = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Zx.forEach(((xx, px) => {
          const gx = (px + 1) / (Zx.length + .5);
          Fx.push({
            opacity: gx,
            transform: `translate(-50%, -50%) scale(${.7+.5*gx})`,
            offset: (80 + (px + 1) * Ux) / Px
          })
        })), Fx.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Fx, {
          duration: Px,
          easing: "linear"
        });
        const fx = this.parts.box.querySelector(".GiftBoxCracks");
        fx && this.animate(fx, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Px,
          easing: "steps(3, end)"
        });
        const {
          x: zx,
          y: kx
        } = this.boxCentre();
        null === gx || void 0 === gx || gx.charge(zx, kx, xx.chargeMs), this.at(Px, (() => {
          this.burst(Px)
        }))
      }
      boxCentre() {
        const xx = this.parts.box.getBoundingClientRect();
        return {
          x: xx.left + xx.width / 2,
          y: xx.top + .45 * xx.height,
          floorY: xx.bottom
        }
      }
      burst(xx) {
        const {
          timeline: px,
          tier: gx,
          fx: Zx
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Px = px => Math.max(0, px - xx),
          Ux = {
            duration: 620,
            easing: Qx
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Ux);
        for (const zx of this.parts.lid.querySelectorAll(":scope > *")) this.animate(zx, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Ux);
        if (this.animate(this.parts.body, [{
            transform: "scale(1.12, 0.84)"
          }, {
            transform: "scale(0.94, 1.1)",
            offset: .35
          }, {
            transform: "none"
          }], {
            duration: 260,
            easing: "cubic-bezier(0.34, 1.56, 0.64, 1)"
          }), this.animate(this.parts.seam, [{
            opacity: 1,
            transform: "translate(-50%, -50%) scale(1.3)"
          }, {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(3)"
          }], {
            duration: 380,
            easing: Qx
          }), px.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: px.flashAlpha,
            offset: .2
          }, {
            opacity: 0
          }], {
            duration: 320,
            easing: "ease-out"
          }), this.animate(this.parts.ring, [{
            opacity: .9,
            transform: "translate(-50%, -50%) scale(0.2)"
          }, {
            opacity: 0,
            transform: "translate(-50%, -50%) scale(3.6)"
          }], {
            duration: 520,
            easing: Qx
          }), this.animate(this.parts.beam, [{
            opacity: 0,
            transform: "translateX(-50%) scaleY(0)"
          }, {
            opacity: 1,
            transform: "translateX(-50%) scaleY(1)",
            offset: .25
          }, {
            opacity: 0,
            transform: "translateX(-50%) scaleY(1) scaleX(0.3)"
          }], {
            duration: 900,
            easing: Qx
          }), px.kickPx > 0) {
          const xx = px.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${xx}px, ${-xx}px)`
          }, {
            transform: `translate(${.7*-xx}px, ${.5*xx}px)`
          }, {
            transform: `translate(${.4*xx}px, ${.3*xx}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Jx("pop", gx), Jx("sparkle", gx, 2);
        const {
          x: bx,
          y: Fx,
          floorY: fx
        } = this.boxCentre();
        null === Zx || void 0 === Zx || Zx.burst(bx, Fx, px.burstParticles, fx), this.at(Px(px.revealAt), (() => {
          this.reveal()
        })), this.at(Px(px.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Px(px.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: xx,
          tier: px,
          fx: gx
        } = this.options;
        this.setPhase("reveal"), this.animate(this.parts.character, [{
          opacity: 0,
          transform: "translateY(30%) scale(0.5)"
        }, {
          opacity: 1,
          transform: "translateY(-4%) scale(1.08)",
          offset: .6
        }, {
          opacity: 1,
          transform: "none"
        }], {
          duration: 520,
          easing: Qx
        }), this.animate(this.parts.body, [{
          opacity: 1,
          transform: "none"
        }, {
          opacity: 0,
          transform: "translateY(25%) scale(0.85)"
        }], {
          duration: 420,
          delay: 120,
          easing: "ease-in"
        }), Jx("sting", px), null === gx || void 0 === gx || gx.linger(this.boxCentre().x, xx.buttonsAt - xx.revealAt + 1500, xx.rain)
      }
      skip() {
        var xx;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (xx = this.options.fx) || void 0 === xx || xx.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const xx of this.animations) xx.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const xx of this.timers) clearTimeout(xx);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var Wx = gx(4525);
    const tx = {
      2: 500,
      3: 1200
    };
    const Ox = {
      1: {
        arriveMs: 450,
        wobbles: [5, 9],
        chargeMs: 500,
        hitStopMs: 80,
        revealAt: 700,
        cardAt: 1050,
        buttonsAt: 2400,
        burstParticles: 50,
        flashAlpha: .25,
        kickPx: 0,
        rain: !1
      },
      2: {
        arriveMs: 450,
        wobbles: [4, 7, 11],
        chargeMs: 720,
        hitStopMs: 100,
        revealAt: 950,
        cardAt: 1300,
        buttonsAt: 3e3,
        burstParticles: 90,
        flashAlpha: .35,
        kickPx: 0,
        rain: !1
      },
      3: {
        arriveMs: 450,
        wobbles: [4, 8, 13],
        chargeMs: 780,
        hitStopMs: 140,
        revealAt: 1050,
        cardAt: 1450,
        buttonsAt: 3400,
        burstParticles: 140,
        flashAlpha: .4,
        kickPx: 4,
        rain: !0
      }
    };

    function Vx(xx) {
      const px = Ox[xx];
      return {
        ...px,
        burstAt: px.chargeMs + px.hitStopMs
      }
    }
    const Mx = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Gx(xx, px, gx) {
      const Zx = document.createElement("canvas"),
        Px = Math.ceil(xx * px);
      Zx.width = Px, Zx.height = Px;
      const Ux = Zx.getContext("2d");
      return Ux && gx(Ux, Px), {
        image: Zx
      }
    }

    function Sx(xx, px) {
      return Gx(16, px, ((px, gx) => {
        px.fillStyle = xx, px.fillRect(.3 * gx, 0, .4 * gx, gx)
      }))
    }

    function ux(xx, px, gx) {
      return Gx(14, gx, ((gx, Zx) => {
        gx.fillStyle = px, gx.fillRect(0, 0, Zx, Zx), gx.fillStyle = xx, gx.fillRect(0, 0, Zx, .35 * Zx)
      }))
    }

    function ix(xx, px) {
      return Gx(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, px, ((px, gx) => {
        const Zx = gx / 2;
        px.fillStyle = xx, px.beginPath();
        for (let xx = 0; xx < 10; xx++) {
          const gx = xx % 2 === 0 ? Zx : .45 * Zx,
            Px = -Math.PI / 2 + xx * Math.PI / 5;
          px.lineTo(Zx + Math.cos(Px) * gx, Zx + Math.sin(Px) * gx)
        }
        px.closePath(), px.fill()
      }))
    }

    function rx(xx, px) {
      return Gx(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, px, ((px, gx) => {
        const Zx = px.createRadialGradient(gx / 2, gx / 2, 0, gx / 2, gx / 2, gx / 2);
        Zx.addColorStop(0, "rgba(255,255,255,1)"), Zx.addColorStop(.25, xx), Zx.addColorStop(1, "rgba(0,0,0,0)"), px.fillStyle = Zx, px.fillRect(0, 0, gx, gx)
      }))
    }
    const mx = {
      classic: xx => [Sx("#e63946", xx), Sx("#ffffff", xx), Sx("#ffd166", xx), Sx("#2a9d8f", xx), ix("#ffd166", xx, 14)],
      blocks: xx => [ux("#6abe30", "#8a5a33", xx), ux("#8a5a33", "#6d4426", xx), ux("#9da3a6", "#7b8083", xx), ux("#7ff3f0", "#3fb7c0", xx)],
      sweater: xx => [rx("#ffffff", xx, 18), rx("#dff3ff", xx, 12), ix("#ffffff", xx, 12)],
      festive: xx => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((px => function(xx, px) {
        return Gx(26, px, ((px, gx) => {
          px.font = `${Math.round(.8*gx)}px sans-serif`, px.textAlign = "center", px.textBaseline = "middle", px.fillText(xx, gx / 2, gx / 2 + .05 * gx)
        }))
      }(px, xx)))
    };
    const Ex = {
      classic: {
        gravity: 1e3,
        speed: [380, 760],
        lifeMs: [1e3, 1500],
        drag: .35,
        bounce: !1,
        flutter: !0
      },
      blocks: {
        gravity: 1500,
        speed: [320, 700],
        lifeMs: [1100, 1500],
        drag: .6,
        bounce: !0,
        flutter: !1
      },
      sweater: {
        gravity: 260,
        speed: [200, 480],
        lifeMs: [1600, 2200],
        drag: .2,
        bounce: !1,
        flutter: !1
      },
      festive: {
        gravity: 900,
        speed: [360, 700],
        lifeMs: [1100, 1500],
        drag: .35,
        bounce: !1,
        flutter: !1
      }
    };

    function jx(xx) {
      let [px, gx] = xx;
      return px + Math.random() * (gx - px)
    }

    function Rx(xx) {
      return xx[Math.floor(Math.random() * xx.length)]
    }
    class Ax {
      constructor(xx, px) {
        var gx, Zx, Px;
        this.canvas = xx, this.options = px, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Hs = xx => {
          const px = Math.min(xx - this.lastAt, 50);
          this.lastAt = xx, this.spawnLingering(px), this.step(px), this.draw();
          const gx = xx < this.embersUntil || xx < this.rainUntil;
          this.frame = this.particles.length > 0 || gx ? requestAnimationFrame(this.Hs) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = xx.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, px.phone ? 1.5 : 2), this.sprites = (gx = px.wrap, Zx = Mx[px.tier], Px = this.scale, {
          burst: mx[gx](Px),
          spark: rx(Zx, Px),
          rain: [ix("#ffc83d", Px, 16), Sx("#ffc83d", Px), Sx("#fff1b8", Px)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: xx,
          clientHeight: px
        } = this.canvas;
        this.canvas.width = Math.round(xx * this.scale), this.canvas.height = Math.round(px * this.scale)
      }
      count(xx) {
        return Math.round(this.options.phone ? xx / 2 : xx)
      }
      add(xx) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          pW: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: xx.x,
          fromY: xx.y,
          toX: xx.x,
          toY: xx.y,
          floorY: 1 / 0,
          additive: !1,
          ...xx,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(xx, px, gx) {
        for (let Zx = 0; Zx < this.count(18 + 8 * this.options.tier); Zx++) {
          const Zx = Math.random() * Math.PI * 2,
            Px = jx([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: xx,
            y: px,
            fromX: xx + Math.cos(Zx) * Px,
            fromY: px + Math.sin(Zx) * Px,
            size: jx([.5, 1]),
            lifeMs: gx * jx([.55, 1]),
            additive: !0
          })
        }
      }
      burst(xx, px, gx, Zx) {
        const Px = Ex[this.options.wrap];
        for (let Ux = 0; Ux < this.count(gx); Ux++) {
          const gx = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Ux = jx(Px.speed);
          this.add({
            sprite: Rx(this.sprites.burst),
            x: xx + 30 * (Math.random() - .5),
            y: px,
            vx: Math.cos(gx) * Ux,
            pW: Math.sin(gx) * Ux,
            gravity: Px.gravity,
            drag: Px.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Px.flutter ? jx([8, 16]) : 0,
            size: jx([.7, 1.15]),
            lifeMs: jx(Px.lifeMs),
            floorY: Px.bounce ? Zx : 1 / 0
          })
        }
        for (let Ux = 0; Ux < this.count(16 + 8 * this.options.tier); Ux++) {
          const gx = Math.random() * Math.PI * 2,
            Zx = jx([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: xx,
            y: px,
            vx: Math.cos(gx) * Zx,
            pW: Math.sin(gx) * Zx,
            gravity: 200,
            drag: .05,
            size: jx([.4, .9]),
            lifeMs: jx([350, 700]),
            additive: !0
          })
        }
      }
      linger(xx, px, gx) {
        const Zx = performance.now();
        this.embersX = xx, this.embersUntil = Zx + px, this.rainUntil = gx ? Zx + Math.min(px, 1800) : 0, this.wake()
      }
      spawnLingering(xx) {
        const {
          clientWidth: px,
          clientHeight: gx
        } = this.canvas, Zx = performance.now(), Px = (Zx < this.embersUntil ? this.count(14) : 0) + (Zx < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Px * xx / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Zx < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Rx(this.sprites.rain),
          x: Math.random() * px,
          y: -20,
          vx: 60 * (Math.random() - .5),
          pW: jx([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: jx([6, 12]),
          size: jx([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(px, 420),
          y: gx * jx([.55, .8]),
          vx: 20 * (Math.random() - .5),
          pW: -jx([30, 70]),
          drag: .6,
          size: jx([.3, .6]),
          lifeMs: jx([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var xx;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (xx = this.context) || void 0 === xx || xx.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Hs), this.canvas.style.visibility = "visible")
      }
      step(xx) {
        const px = xx / 1e3;
        let gx = 0;
        for (const Zx of this.particles)
          if (Zx.ageMs += xx, !(Zx.ageMs >= Zx.lifeMs)) {
            if ("converge" === Zx.motion) {
              const xx = Zx.ageMs / Zx.lifeMs,
                px = xx * xx * xx;
              Zx.x = Zx.fromX + (Zx.toX - Zx.fromX) * px, Zx.y = Zx.fromY + (Zx.toY - Zx.fromY) * px
            } else {
              const xx = Math.pow(1 - Zx.drag, px);
              Zx.vx *= xx, Zx.pW = Zx.pW * xx + Zx.gravity * px, Zx.x += Zx.vx * px, Zx.y += Zx.pW * px, Zx.y > Zx.floorY && Zx.pW > 0 && (Zx.y = Zx.floorY, Zx.pW *= -.35, Zx.vx *= .6, Zx.floorY = 1 / 0)
            }
            Zx.rotation += Zx.spin * px, Zx.flutter += Zx.flutterSpeed * px, this.particles[gx++] = Zx
          } this.particles.length = gx
      }
      draw() {
        const xx = this.context;
        if (xx) {
          xx.setTransform(1, 0, 0, 1, 0, 0), xx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const px of this.particles) {
            const gx = px.ageMs / px.lifeMs,
              Zx = "converge" === px.motion ? .35 + .65 * gx : Math.min(1, 4 * (1 - gx)),
              Px = px.size,
              Ux = Math.cos(px.rotation) * Px,
              bx = Math.sin(px.rotation) * Px,
              Fx = 0 === px.flutterSpeed ? 1 : Math.cos(px.flutter);
            xx.globalAlpha = Zx, xx.globalCompositeOperation = px.additive ? "lighter" : "source-over", xx.setTransform(Ux * Fx, bx * Fx, -bx, Ux, px.x * this.scale, px.y * this.scale);
            const {
              image: fx
            } = px.sprite;
            xx.drawImage(fx, -fx.width / 2, -fx.height / 2)
          }
          xx.globalAlpha = 1, xx.globalCompositeOperation = "source-over"
        }
      }
    }
    var xp = gx(3807),
      pp = gx(1883),
      gp = gx(1887),
      Zp = gx(2931);
    var Pp = gx(4473);
    const Up = 5e3;

    function bp(xx) {
      let {
        request: px
      } = xx;
      const {
        t: gx
      } = (0, bx.D)(), {
        userContext: Px
      } = (0, Ix.c)(), {
        gift: dx,
        preview: hx
      } = px, {
        isTouchScreen: nx
      } = (0, Fx.p)(["isTouchScreen"]), ox = function(xx) {
        var px;
        const gx = Wx.g.find((px => px.id === xx));
        return null !== (px = null === gx || void 0 === gx ? void 0 : gx.id) && void 0 !== px ? px : "classic"
      }(dx.wrap), Lx = (ex = dx.gems) >= tx[3] ? 3 : ex >= tx[2] ? 2 : 1;
      var ex;
      const Xx = `${ox}:t${Lx}`,
        [yx] = (0, Zx.useState)((() => function(xx, px) {
          const [gx] = xx.cosmeticPacks;
          let Zx = null;
          if ((0, xp.f)(xx) ? Zx = "rank" : void 0 === gx && xx.premiumCurrency > 0 && (Zx = "gems"), void 0 === gx) return {
            cosmetics: px,
            badge: Zx
          };
          const Px = (0, pp.e)(gx),
            Ux = void 0 === Px ? void 0 : gp.d[Px];
          if (void 0 !== Ux) return {
            cosmetics: Ux.cosmetics,
            badge: Zx
          };
          const bx = {
              ...px
            },
            Fx = new Set;
          for (const fx of (0, Zp.f)(gx)) {
            const [xx, px] = fx.split("|");
            Fx.has(xx) || (Fx.add(xx), bx[xx] = px)
          }
          return {
            cosmetics: bx,
            badge: Zx
          }
        }(dx.items, {
          ...Px.getPlayerCosmetics()
        }))),
        [Jx, Qx] = (0, Zx.useState)("arrive"),
        [Ox, Gx] = (0, Zx.useState)(0),
        [Sx, ux] = (0, Zx.useState)(!1),
        [ix, rx] = (0, Zx.useState)(!1),
        [mx, Ex] = (0, Zx.useState)(!1),
        jx = (0, Zx.useRef)(null),
        Rx = (0, Zx.useRef)(null),
        bp = {
          box: (0, Zx.useRef)(null),
          body: (0, Zx.useRef)(null),
          lid: (0, Zx.useRef)(null),
          seam: (0, Zx.useRef)(null),
          character: (0, Zx.useRef)(null),
          ring: (0, Zx.useRef)(null),
          beam: (0, Zx.useRef)(null),
          flash: (0, Zx.useRef)(null),
          shake: (0, Zx.useRef)(null),
          canvas: (0, Zx.useRef)(null)
        };
      (0, cx.f)("paused"), (0, Zx.useEffect)((() => {
        const xx = setTimeout((() => {
          Ex(!0)
        }), Up);
        return () => {
          clearTimeout(xx)
        }
      }), []), (0, Zx.useEffect)((() => {
        const xx = (0, Pp.e)(),
          gx = bp.canvas.current,
          Zx = gx && !xx ? new Ax(gx, {
            wrap: ox,
            tier: Lx,
            phone: nx
          }) : null,
          Px = () => {
            null === Zx || void 0 === Zx || Zx.resize()
          };
        window.addEventListener("resize", Px),
          function(xx) {
            for (const px of ["wobble", "pop", "sparkle", "sting"]) Bx.c.preload(Dx(px, xx))
          }(Lx), Qx("arrive");
        const Ux = new Kx({
          box: bp.box.current,
          body: bp.body.current,
          lid: bp.lid.current,
          seam: bp.seam.current,
          character: bp.character.current,
          ring: bp.ring.current,
          beam: bp.beam.current,
          flash: bp.flash.current,
          shake: bp.shake.current
        }, {
          tier: Lx,
          timeline: Vx(Lx),
          reducedMotion: xx,
          fx: Zx,
          onPhase: Qx,
          onOpened: () => {
            var xx;
            hx || ((0, fx.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Xx
            }), null === (xx = px.onOpened) || void 0 === xx || xx.call(px))
          }
        });
        return Rx.current = Ux, Ux.arrive(), () => {
          window.removeEventListener("resize", Px), Ux.dispose(), Zx && (! function(xx) {
            if (xx.frameMs.length < 10) return;
            const px = [...xx.frameMs].sort(((xx, px) => xx - px)),
              gx = {
                frames: px.length,
                medianFps: Math.round(1e3 / Math.max(px[Math.floor(px.length / 2)], 1)),
                p95FrameMs: Math.round(px[Math.floor(.95 * px.length)])
              };
            window.giftOpeningFrames = gx, console.info("[gift-opening] frames", gx)
          }(Zx), Zx.stop())
        }
      }), [Ox]);
      const Fp = () => {
          (0, qx.d)(px)
        },
        fp = () => {
          var xx;
          hx || (0, fx.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Xx}:${Jx}`
          }), null === (xx = Rx.current) || void 0 === xx || xx.skip()
        },
        zp = Sx || ix || mx,
        kp = "arrive" === Jx || "wait" === Jx || "charge" === Jx,
        sp = "charge" === Jx || "reveal" === Jx || "card" === Jx || "wait" === Jx && zp,
        ap = {
          "--gift-tier": Mx[Lx]
        };
      return (0, vx.jsx)(kx.b, {
        className: "GiftOpeningScreen",
        close: "done" === Jx ? Fp : sp ? fp : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, vx.jsxs)("div", {
          className: Ux()("GiftOpening", `GiftOpeningTier${Lx}`, `GiftOpeningPhase_${Jx}`, {
            GiftOpeningDrawn: Sx
          }),
          style: ap,
          ref: bp.shake,
          children: [(0, vx.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, vx.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, vx.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, vx.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: bp.beam
            }), (0, vx.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: bp.character,
              children: [(0, vx.jsx)(Zx.Suspense, {
                fallback: null,
                children: (0, vx.jsx)(Nx.e, {
                  ref: jx,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: kp ? null : zx.d.store.yaw,
                  onNoWebGl: () => {
                    rx(!0)
                  },
                  onReady: () => {
                    var xx, px;
                    null === (xx = jx.current) || void 0 === xx || xx.resetCamera(), null === (px = jx.current) || void 0 === px || px.setAllCosmetics(yx.cosmetics)
                  },
                  onDrawn: () => {
                    ux(!0)
                  }
                })
              }), (ix || !kp && !Sx) && (0, vx.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, vx.jsx)(lx.c, {
                  cosmetics: yx.cosmetics
                })
              }), yx.badge && (0, vx.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === yx.badge ? (0, vx.jsx)(wx.g, {}) : (0, vx.jsx)(ax.b, {
                  name: "bolt"
                })
              })]
            }), (0, vx.jsx)(Yx, {
              wrap: ox,
              className: Ux()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Jx
              }),
              rootRef: bp.box,
              bodyRef: bp.body,
              lidRef: bp.lid,
              seamRef: bp.seam
            }), (0, vx.jsx)("div", {
              className: "GiftOpeningRing",
              ref: bp.ring
            })]
          }), (0, vx.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: bp.canvas
          }), (0, vx.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: bp.flash
          }), kp && (0, vx.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, vx.jsx)("div", {
              className: "SmallTextBold",
              children: gx("giftOpening:sentYou", {
                name: dx.senderName
              })
            }), (0, vx.jsx)(Cx, {
              gift: dx
            })]
          }), "wait" === Jx && zp && (0, vx.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: gx("giftOpening:tapToOpen")
          }), (0, vx.jsx)(Tx, {
            gift: dx,
            shown: "card" === Jx || "done" === Jx
          }), "done" !== Jx && (0, vx.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": gx("giftOpening:tapToOpen"),
            onClick: () => {
              var xx;
              ("wait" !== Jx || zp) && (null === (xx = Rx.current) || void 0 === xx || xx.tap())
            }
          }), sp && (0, vx.jsxs)(sx.j, {
            className: "GiftOpeningSkip",
            onClick: fp,
            children: [gx("giftOpening:skip"), " ", (0, vx.jsx)(ax.b, {
              name: "arrow-right"
            })]
          }), "done" === Jx && (0, vx.jsx)(Hx, {
            gift: dx,
            preview: hx,
            analyticsValue: Xx,
            onReplay: () => {
              Gx(Ox + 1)
            },
            onClose: Fp
          })]
        })
      })
    }
  },
  37019: (xx, px, gx) => {
    gx.d(px, {
      d: () => Ux
    });
    const Zx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Px = {
        ...Zx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ux = {
        player: Zx,
        store: Px,
        showcase: {
          ...Px,
          target: [0, 1.9, 0]
        }
      }
  },
  39799: (xx, px, gx) => {
    gx.d(px, {
      e: () => Ux,
      i: () => zx,
      m: () => bx,
      p: () => Fx
    });
    var Zx = gx(757),
      Px = gx(3009);

    function Ux(xx) {
      return xx === (0, Px.g)().pM ? (0, Px.g)().rM : xx
    }

    function bx(xx, px) {
      const gx = Ux(px);
      return String(gx) === String(xx.rM) ? xx.rM : gx
    }

    function Fx(xx) {
      return !(0, Zx.P)(xx) && Ux(xx) === (0, Px.g)().rM
    }
    const fx = "gravity";

    function zx() {
      return (0, Px.g)().physics[fx][1]
    }
  },
  39780: (xx, px, gx) => {
    gx.d(px, {
      c: () => Tx
    });
    var Zx = gx(39782),
      Px = gx(909),
      Ux = gx(6900),
      bx = gx(39788),
      Fx = gx(39790),
      fx = gx(39846),
      zx = gx(39799),
      kx = gx(505),
      sx = gx.n(kx),
      ax = gx(3009),
      wx = gx(39840),
      Nx = gx(32),
      lx = gx(24),
      Ix = gx(39806),
      cx = gx(39815),
      vx = gx(39817),
      dx = gx(39819),
      Yx = gx(39831),
      qx = gx(39833),
      hx = gx(39836);
    const nx = new Set(["note"]);
    const ox = {
      stop: () => ox,
      fade: () => ox,
      rate: () => ox,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ox,
      setPannerAttr: () => ox,
      setPosition: () => ox,
      setMuffle: () => ox
    };
    class Lx {
      constructor(xx) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fx.m, this._howl = (0, Fx.countDecodesAs)(new Ux.Howl({
          src: [...(0, Zx.w)(xx).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const px = this._howl.play(bx.c);
        xx && this._howl.loop(!0, px);
        let gx = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), px);
        const Zx = {
          stop: () => {
            var xx;
            return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(px), Zx
          },
          fade: (xx, gx, Px) => {
            var Ux;
            return null === (Ux = this.liveHowl()) || void 0 === Ux || Ux.fade(xx, gx, Px, px), Zx
          },
          rate: xx => {
            var gx;
            return null === (gx = this.liveHowl()) || void 0 === gx || gx.rate(xx, px), Zx
          },
          stopsAtOnce: () => this._howl.playing(px) && !this._howl._playLock,
          isAlive: () => {
            const xx = this._howl._soundById(px);
            return !this._loadFailed && !!xx && !xx._ended
          },
          getDurationMs: () => this._howl._soundById(px) ? 1e3 * this._howl.duration(px) / this._howl.rate(px) : 0,
          getVolume: () => gx * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => gx,
          setRelativeVolume: xx => {
            var Px;
            if (xx > 1) throw new Error("Volume should be <= 1");
            return gx = lx.e.get("soundOnFromAd") ? xx : 0, null === (Px = this.liveHowl()) || void 0 === Px || Px.volume(Math.min(1, gx * this._volumeMultiplier.getTotalMultipliedVal()), px), Zx
          },
          setPannerAttr: xx => {
            let {
              coneInnerAngle: gx,
              coneOuterAngle: Px = 360,
              coneOuterGain: Ux,
              distanceModel: bx,
              maxDistance: Fx,
              panningModel: fx,
              refDistance: zx,
              rolloffFactor: kx
            } = xx;
            return this._setPannerAttr({
              id: px,
              coneInnerAngle: gx,
              coneOuterAngle: Px,
              coneOuterGain: Ux,
              distanceModel: bx,
              maxDistance: Fx,
              panningModel: fx,
              refDistance: zx,
              rolloffFactor: kx
            }), Zx
          },
          setPosition: xx => {
            var gx;
            return null === (gx = this.liveHowl()) || void 0 === gx || gx.pos(xx[2], xx[1], xx[0], px), Zx
          },
          setMuffle: xx => {
            const gx = this.liveHowl();
            return gx && (0, hx.b)(gx, px, xx), Zx
          }
        };
        return Zx
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, bx.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(xx) {
        this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
      }
      _setPannerAttr(xx) {
        let {
          id: px,
          coneInnerAngle: gx = 360,
          coneOuterAngle: Zx = 360,
          coneOuterGain: Px = 0,
          distanceModel: Ux = "inverse",
          maxDistance: bx = 1e3,
          panningModel: Fx = "HRTF",
          refDistance: fx = wx.h,
          rolloffFactor: zx = 1
        } = xx;
        const kx = this.liveHowl();
        if (null === kx) return;
        kx.pannerAttr({
          coneOuterAngle: Zx
        }, px);
        const sx = {
          coneInnerAngle: gx,
          coneOuterAngle: Zx,
          coneOuterGain: Px,
          distanceModel: Ux,
          maxDistance: bx,
          panningModel: Fx,
          refDistance: fx,
          rolloffFactor: zx
        };
        kx.pannerAttr(sx, px)
      }
    }
    const Tx = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Ix.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Nx.m.subscribe("appManagerUpdated|soundVolume", (xx => {
          const px = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const gx of px) gx.setGlobalVolume(xx)
        }))
      }
      play(xx, px) {
        var gx;
        let Ux, bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gx = (0, ax.g)()) || void 0 === gx ? void 0 : gx.rM,
          Fx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : wx.d,
          fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : wx.h,
          kx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Nx;
        (0, ax.g)() ? Ux = !!Array.isArray(bx) || (0, zx.e)(bx) !== (null === (Nx = (0, ax.g)()) || void 0 === Nx ? void 0 : Nx.rM): Ux = !1;
        const lx = (0, Zx.l)(xx),
          cx = this.loadSound(Ux ? this.spatialSounds : this.stereoSounds, xx);
        if (!Ux) {
          const xx = cx.play(kx);
          return xx.setRelativeVolume(px), xx
        }
        const vx = (0, ax.g)(),
          dx = Array.isArray(bx) ? bx : vx.ZH.Qq(bx),
          Yx = vx.ZH.Qq(vx.rM);
        if (!dx || sx().sqrDist(dx, Yx) > Fx * Fx) return ox;
        let hx;
        if (!kx) {
          if (!this.spatialVoices.admit({
              group: nx.has(lx) ? null : (0, Ix.h)(xx),
              loudness: (0, Ix.d)(px, sx().Gb(dx, Yx), fx),
              startMs: performance.now(),
              getDurationMs: () => {
                var xx, px;
                return null !== (xx = null === (px = hx) || void 0 === px ? void 0 : px.getDurationMs()) && void 0 !== xx ? xx : 0
              },
              isAlive: () => {
                var xx, px;
                return null !== (xx = null === (px = hx) || void 0 === px ? void 0 : px.isAlive()) && void 0 !== xx && xx
              },
              canStop: () => {
                var xx, px;
                return null !== (xx = null === (px = hx) || void 0 === px ? void 0 : px.stopsAtOnce()) && void 0 !== xx && xx
              },
              stop: () => {
                var xx;
                null === (xx = hx) || void 0 === xx || xx.stop()
              }
            })) return ox
        }
        return hx = cx.play(kx), hx.setRelativeVolume(px), hx.setPannerAttr({
          refDistance: fx
        }), hx.setPosition([dx[0], dx[1] + Px.f.hc * Px.f.playerEyeToHeightRatio, dx[2]]), !kx && (0, qx.h)() && (0, qx.f)(lx, xx, dx[0] - Yx[0], dx[2] - Yx[2]), hx
      }
      preload(xx) {
        const px = (0, Zx.r)(xx) ? [xx] : (0, Zx.z)(xx);
        if (0 === px.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
        for (const gx of px) this.loadSound(this.stereoSounds, gx)
      }
      preloadAtIdle(xx) {
        let px = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dx.d;
        const gx = xx.filter((xx => !this.idlePreloads.has(xx)));
        for (const Px of gx) this.idlePreloads.add(Px);
        const Zx = this.idlePreloadGeneration;
        (0, vx.b)(gx, {
          ...px,
          Fx: () => Zx !== this.idlePreloadGeneration,
          fetchFile: xx => {
            this.idlePreloads.delete(xx);
            try {
              return this.preload(xx), Promise.resolve()
            } catch (px) {
              return Promise.reject(px)
            }
          }
        })
      }
      loadSound(xx, px) {
        const gx = xx[px];
        if (gx) return gx;
        const Px = this.makeSound(xx, px);
        for (const bx of null !== (Ux = (0, Zx.s)(px)) && void 0 !== Ux ? Ux : []) {
          var Ux;
          xx[bx] || this.makeSound(xx, bx)
        }
        return Px
      }
      makeSound(xx, px) {
        (0, dx.f)(px);
        const gx = new Lx(px);
        return gx.setGlobalVolume(lx.e.get("soundVolume")), xx[px] = gx, gx
      }
      freeSoundsAfterGame() {
        (0, Yx.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const xx of [this.stereoSounds, this.spatialSounds])
          for (const [px, gx] of Object.entries(xx)) !cx.d.has((0, Zx.l)(px)) && gx.loaded() && (gx.unloadOnceIdle(), delete xx[px])
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);