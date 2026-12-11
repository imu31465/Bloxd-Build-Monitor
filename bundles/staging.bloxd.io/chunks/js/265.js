export const id = 265;
export const ids = [265];
export const modules = {
  40294: (xx, Ex, Hx) => {
    Hx.r(Ex), Hx.d(Ex, {
      GiftOpening: () => BE
    });
    var Kx = Hx(76),
      rx = Hx(1311),
      vx = Hx.n(rx),
      Bx = Hx(1391),
      ox = Hx(25),
      fx = Hx(1811),
      cx = Hx(37567),
      Tx = Hx(6412),
      px = Hx(1772),
      hx = Hx(1700),
      Px = Hx(3992),
      Zx = Hx(4537),
      jx = Hx(3978),
      Yx = Hx(1326),
      Sx = Hx(5572),
      dx = Hx(1482);
    const Gx = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function ux(xx) {
      let {
        wrap: Ex,
        className: Hx,
        rootRef: Kx,
        bodyRef: rx,
        lidRef: Bx,
        seamRef: ox
      } = xx;
      const fx = Gx[Ex];
      return (0, dx.jsxs)("div", {
        className: vx()("GiftBox", `GiftBoxWrap_${Ex}`, Hx),
        ref: Kx,
        children: [(0, dx.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, dx.jsxs)("div", {
          className: "GiftBoxBody",
          ref: rx,
          children: [(0, dx.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, dx.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [fx && (0, dx.jsx)("span", {
                className: "GiftBoxPrint",
                children: fx
              }), "blocks" === Ex && (0, dx.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, dx.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, dx.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, dx.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, dx.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, dx.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Bx,
              children: [(0, dx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, dx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, dx.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, dx.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, dx.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, dx.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, dx.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, dx.jsx)("div", {
            className: "GiftBoxSeam",
            ref: ox
          })]
        })]
      })
    }
    var ax = Hx(6232),
      Rx = Hx(4683),
      tx = Hx(3801);

    function Ax(xx, Ex) {
      const [Hx] = Ex.cosmeticPacks;
      return void 0 !== Hx ? (0, tx.h)(Hx) : Ex.superDays > 0 ? xx("paymentHistory:superRankDays", {
        count: Ex.superDays
      }) : Ex.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
        count: Ex.hyperDays
      }) : void 0 !== Ex.seasonPassLevel ? xx("paymentHistory:seasonPassLevel", {
        level: Ex.seasonPassLevel
      }) : xx("paymentHistory:premiumCurrency", {
        count: Ex.premiumCurrency
      })
    }

    function bx(xx) {
      var Ex, Hx;
      const {
        t: Kx
      } = (0, Bx.J)(), rx = (0, Rx.h)(null !== (Ex = xx.message) && void 0 !== Ex ? Ex : "");
      return null === rx ? null : Kx(rx.key, {
        name: xx.recipientName,
        tier: null !== (Hx = xx.tierLabel) && void 0 !== Hx ? Hx : ""
      })
    }

    function Qx(xx) {
      let {
        gift: Ex,
        shown: Hx
      } = xx;
      const {
        t: Kx
      } = (0, Bx.J)(), rx = bx(Ex);
      return (0, dx.jsxs)("div", {
        className: vx()("GiftOpeningCard", {
          GiftOpeningCardShown: Hx
        }),
        children: [(0, dx.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Ax(Kx, Ex.items)
        }), null !== rx && (0, dx.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: rx
        }), (0, dx.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Ex.senderName
        })]
      })
    }

    function nx(xx) {
      let {
        gift: Ex
      } = xx;
      const Hx = bx(Ex);
      return null === Hx ? null : (0, dx.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Hx}"`
      })
    }

    function wx(xx) {
      let {
        gift: Ex,
        preview: Hx,
        analyticsValue: Kx,
        onReplay: rx,
        onClose: vx
      } = xx;
      const {
        t: cx
      } = (0, Bx.J)(), {
        gameState: Tx
      } = (0, ox.j)(["gameState"]), Px = !Hx && Ex.items.cosmeticPacks.length > 0 && !(0, ox.g)(Tx);
      return (0, dx.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Hx && (0, dx.jsxs)(px.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: rx,
          children: [(0, dx.jsx)(hx.c, {
            name: "rotate-right"
          }), " ", cx("giftOpening:replay")]
        }), Px && (0, dx.jsx)(px.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, fx.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Kx
            }), (0, tx.j)(), vx()
          },
          children: cx("general:customize")
        }), (0, dx.jsx)(px.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Px,
          touchPressOn: "pointerup",
          onClick: vx,
          children: cx(Hx ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Dx = Hx(40301);
    const Fx = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Xx = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      qx = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function gx(xx, Ex) {
      return "sting" === xx ? Fx[Ex] : Xx[xx]
    }

    function Vx(xx, Ex) {
      let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Dx.e.play(gx(xx, Ex), qx[xx]).rate(Math.pow(2, 2 * Hx / 12))
      } catch (Kx) {
        console.warn("[gift-opening] a sound failed to play", Kx)
      }
    }
    const Ix = "cubic-bezier(0.22, 1, 0.36, 1)";
    class lx {
      constructor(xx, Ex) {
        this.parts = xx, this.options = Ex, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(xx) {
        this.phase = xx, this.options.onPhase(xx)
      }
      at(xx, Ex) {
        this.timers.push(setTimeout(Ex, xx))
      }
      animate(xx, Ex, Hx) {
        this.animations.push(xx.animate(Ex, {
          fill: "forwards",
          ...Hx
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: xx,
          reducedMotion: Ex
        } = this.options, Hx = Ex ? [{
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
        this.animate(this.parts.body, Hx, {
          duration: Ex ? 200 : xx.arriveMs,
          fill: "none"
        }), this.at(Ex ? 200 : xx.arriveMs, (() => {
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
        }), Vx("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: xx,
          tier: Ex,
          fx: Hx
        } = this.options;
        this.setPhase("charge");
        const Kx = xx.wobbles,
          rx = xx.burstAt,
          vx = (xx.chargeMs - 80) / Kx.length,
          Bx = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / rx
          }];
        Kx.forEach(((xx, Hx) => {
          const Kx = 80 + Hx * vx;
          Bx.push({
            transform: `rotate(${xx}deg) translateX(${.3*xx}px)`,
            offset: (Kx + .3 * vx) / rx
          }), Bx.push({
            transform: `rotate(${-xx}deg) translateX(${.3*-xx}px)`,
            offset: (Kx + .75 * vx) / rx
          }), this.at(Kx, (() => {
            Vx("wobble", Ex, Hx)
          }))
        })), Bx.push({
          transform: "rotate(0deg)",
          offset: xx.chargeMs / rx
        }), Bx.push({
          transform: "scale(1.12, 0.84)",
          offset: (xx.chargeMs + 40) / rx
        }), Bx.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Bx, {
          duration: rx
        });
        const ox = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Kx.forEach(((xx, Ex) => {
          const Hx = (Ex + 1) / (Kx.length + .5);
          ox.push({
            opacity: Hx,
            transform: `translate(-50%, -50%) scale(${.7+.5*Hx})`,
            offset: (80 + (Ex + 1) * vx) / rx
          })
        })), ox.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, ox, {
          duration: rx,
          easing: "linear"
        });
        const fx = this.parts.box.querySelector(".GiftBoxCracks");
        fx && this.animate(fx, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: rx,
          easing: "steps(3, end)"
        });
        const {
          x: cx,
          y: Tx
        } = this.boxCentre();
        null === Hx || void 0 === Hx || Hx.charge(cx, Tx, xx.chargeMs), this.at(rx, (() => {
          this.burst(rx)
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
          timeline: Ex,
          tier: Hx,
          fx: Kx
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const rx = Ex => Math.max(0, Ex - xx),
          vx = {
            duration: 620,
            easing: Ix
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], vx);
        for (const cx of this.parts.lid.querySelectorAll(":scope > *")) this.animate(cx, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], vx);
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
            easing: Ix
          }), Ex.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Ex.flashAlpha,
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
            easing: Ix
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
            easing: Ix
          }), Ex.kickPx > 0) {
          const xx = Ex.kickPx;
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
        Vx("pop", Hx), Vx("sparkle", Hx, 2);
        const {
          x: Bx,
          y: ox,
          floorY: fx
        } = this.boxCentre();
        null === Kx || void 0 === Kx || Kx.burst(Bx, ox, Ex.burstParticles, fx), this.at(rx(Ex.revealAt), (() => {
          this.reveal()
        })), this.at(rx(Ex.cardAt), (() => {
          this.setPhase("card")
        })), this.at(rx(Ex.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: xx,
          tier: Ex,
          fx: Hx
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
          easing: Ix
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
        }), Vx("sting", Ex), null === Hx || void 0 === Hx || Hx.linger(this.boxCentre().x, xx.buttonsAt - xx.revealAt + 1500, xx.rain)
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
    var yx = Hx(4686);
    const Ux = {
      2: 500,
      3: 1200
    };
    const kx = {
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

    function Mx(xx) {
      const Ex = kx[xx];
      return {
        ...Ex,
        burstAt: Ex.chargeMs + Ex.hitStopMs
      }
    }
    const Jx = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function ex(xx, Ex, Hx) {
      const Kx = document.createElement("canvas"),
        rx = Math.ceil(xx * Ex);
      Kx.width = rx, Kx.height = rx;
      const vx = Kx.getContext("2d");
      return vx && Hx(vx, rx), {
        image: Kx
      }
    }

    function mx(xx, Ex) {
      return ex(16, Ex, ((Ex, Hx) => {
        Ex.fillStyle = xx, Ex.fillRect(.3 * Hx, 0, .4 * Hx, Hx)
      }))
    }

    function Lx(xx, Ex, Hx) {
      return ex(14, Hx, ((Hx, Kx) => {
        Hx.fillStyle = Ex, Hx.fillRect(0, 0, Kx, Kx), Hx.fillStyle = xx, Hx.fillRect(0, 0, Kx, .35 * Kx)
      }))
    }

    function Ox(xx, Ex) {
      return ex(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Ex, ((Ex, Hx) => {
        const Kx = Hx / 2;
        Ex.fillStyle = xx, Ex.beginPath();
        for (let xx = 0; xx < 10; xx++) {
          const Hx = xx % 2 === 0 ? Kx : .45 * Kx,
            rx = -Math.PI / 2 + xx * Math.PI / 5;
          Ex.lineTo(Kx + Math.cos(rx) * Hx, Kx + Math.sin(rx) * Hx)
        }
        Ex.closePath(), Ex.fill()
      }))
    }

    function Wx(xx, Ex) {
      return ex(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Ex, ((Ex, Hx) => {
        const Kx = Ex.createRadialGradient(Hx / 2, Hx / 2, 0, Hx / 2, Hx / 2, Hx / 2);
        Kx.addColorStop(0, "rgba(255,255,255,1)"), Kx.addColorStop(.25, xx), Kx.addColorStop(1, "rgba(0,0,0,0)"), Ex.fillStyle = Kx, Ex.fillRect(0, 0, Hx, Hx)
      }))
    }
    const ix = {
      classic: xx => [mx("#e63946", xx), mx("#ffffff", xx), mx("#ffd166", xx), mx("#2a9d8f", xx), Ox("#ffd166", xx, 14)],
      blocks: xx => [Lx("#6abe30", "#8a5a33", xx), Lx("#8a5a33", "#6d4426", xx), Lx("#9da3a6", "#7b8083", xx), Lx("#7ff3f0", "#3fb7c0", xx)],
      sweater: xx => [Wx("#ffffff", xx, 18), Wx("#dff3ff", xx, 12), Ox("#ffffff", xx, 12)],
      festive: xx => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Ex => function(xx, Ex) {
        return ex(26, Ex, ((Ex, Hx) => {
          Ex.font = `${Math.round(.8*Hx)}px sans-serif`, Ex.textAlign = "center", Ex.textBaseline = "middle", Ex.fillText(xx, Hx / 2, Hx / 2 + .05 * Hx)
        }))
      }(Ex, xx)))
    };
    const zx = {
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

    function Nx(xx) {
      let [Ex, Hx] = xx;
      return Ex + Math.random() * (Hx - Ex)
    }

    function Cx(xx) {
      return xx[Math.floor(Math.random() * xx.length)]
    }
    class sx {
      constructor(xx, Ex) {
        var Hx, Kx, rx;
        this.canvas = xx, this.options = Ex, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.zp = xx => {
          const Ex = Math.min(xx - this.lastAt, 50);
          this.lastAt = xx, this.spawnLingering(Ex), this.step(Ex), this.draw();
          const Hx = xx < this.embersUntil || xx < this.rainUntil;
          this.frame = this.particles.length > 0 || Hx ? requestAnimationFrame(this.zp) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = xx.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Ex.phone ? 1.5 : 2), this.sprites = (Hx = Ex.wrap, Kx = Jx[Ex.tier], rx = this.scale, {
          burst: ix[Hx](rx),
          spark: Wx(Kx, rx),
          rain: [Ox("#ffc83d", rx, 16), mx("#ffc83d", rx), mx("#fff1b8", rx)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: xx,
          clientHeight: Ex
        } = this.canvas;
        this.canvas.width = Math.round(xx * this.scale), this.canvas.height = Math.round(Ex * this.scale)
      }
      count(xx) {
        return Math.round(this.options.phone ? xx / 2 : xx)
      }
      add(xx) {
        this.particles.push({
          motion: "fall",
          vx: 0,
          VV: 0,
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
      charge(xx, Ex, Hx) {
        for (let Kx = 0; Kx < this.count(18 + 8 * this.options.tier); Kx++) {
          const Kx = Math.random() * Math.PI * 2,
            rx = Nx([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: xx,
            y: Ex,
            fromX: xx + Math.cos(Kx) * rx,
            fromY: Ex + Math.sin(Kx) * rx,
            size: Nx([.5, 1]),
            lifeMs: Hx * Nx([.55, 1]),
            additive: !0
          })
        }
      }
      burst(xx, Ex, Hx, Kx) {
        const rx = zx[this.options.wrap];
        for (let vx = 0; vx < this.count(Hx); vx++) {
          const Hx = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            vx = Nx(rx.speed);
          this.add({
            sprite: Cx(this.sprites.burst),
            x: xx + 30 * (Math.random() - .5),
            y: Ex,
            vx: Math.cos(Hx) * vx,
            VV: Math.sin(Hx) * vx,
            gravity: rx.gravity,
            drag: rx.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: rx.flutter ? Nx([8, 16]) : 0,
            size: Nx([.7, 1.15]),
            lifeMs: Nx(rx.lifeMs),
            floorY: rx.bounce ? Kx : 1 / 0
          })
        }
        for (let vx = 0; vx < this.count(16 + 8 * this.options.tier); vx++) {
          const Hx = Math.random() * Math.PI * 2,
            Kx = Nx([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: xx,
            y: Ex,
            vx: Math.cos(Hx) * Kx,
            VV: Math.sin(Hx) * Kx,
            gravity: 200,
            drag: .05,
            size: Nx([.4, .9]),
            lifeMs: Nx([350, 700]),
            additive: !0
          })
        }
      }
      linger(xx, Ex, Hx) {
        const Kx = performance.now();
        this.embersX = xx, this.embersUntil = Kx + Ex, this.rainUntil = Hx ? Kx + Math.min(Ex, 1800) : 0, this.wake()
      }
      spawnLingering(xx) {
        const {
          clientWidth: Ex,
          clientHeight: Hx
        } = this.canvas, Kx = performance.now(), rx = (Kx < this.embersUntil ? this.count(14) : 0) + (Kx < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += rx * xx / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Kx < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Cx(this.sprites.rain),
          x: Math.random() * Ex,
          y: -20,
          vx: 60 * (Math.random() - .5),
          VV: Nx([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Nx([6, 12]),
          size: Nx([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Ex, 420),
          y: Hx * Nx([.55, .8]),
          vx: 20 * (Math.random() - .5),
          VV: -Nx([30, 70]),
          drag: .6,
          size: Nx([.3, .6]),
          lifeMs: Nx([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.zp), this.canvas.style.visibility = "visible")
      }
      step(xx) {
        const Ex = xx / 1e3;
        let Hx = 0;
        for (const Kx of this.particles)
          if (Kx.ageMs += xx, !(Kx.ageMs >= Kx.lifeMs)) {
            if ("converge" === Kx.motion) {
              const xx = Kx.ageMs / Kx.lifeMs,
                Ex = xx * xx * xx;
              Kx.x = Kx.fromX + (Kx.toX - Kx.fromX) * Ex, Kx.y = Kx.fromY + (Kx.toY - Kx.fromY) * Ex
            } else {
              const xx = Math.pow(1 - Kx.drag, Ex);
              Kx.vx *= xx, Kx.VV = Kx.VV * xx + Kx.gravity * Ex, Kx.x += Kx.vx * Ex, Kx.y += Kx.VV * Ex, Kx.y > Kx.floorY && Kx.VV > 0 && (Kx.y = Kx.floorY, Kx.VV *= -.35, Kx.vx *= .6, Kx.floorY = 1 / 0)
            }
            Kx.rotation += Kx.spin * Ex, Kx.flutter += Kx.flutterSpeed * Ex, this.particles[Hx++] = Kx
          } this.particles.length = Hx
      }
      draw() {
        const xx = this.context;
        if (xx) {
          xx.setTransform(1, 0, 0, 1, 0, 0), xx.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Ex of this.particles) {
            const Hx = Ex.ageMs / Ex.lifeMs,
              Kx = "converge" === Ex.motion ? .35 + .65 * Hx : Math.min(1, 4 * (1 - Hx)),
              rx = Ex.size,
              vx = Math.cos(Ex.rotation) * rx,
              Bx = Math.sin(Ex.rotation) * rx,
              ox = 0 === Ex.flutterSpeed ? 1 : Math.cos(Ex.flutter);
            xx.globalAlpha = Kx, xx.globalCompositeOperation = Ex.additive ? "lighter" : "source-over", xx.setTransform(vx * ox, Bx * ox, -Bx, vx, Ex.x * this.scale, Ex.y * this.scale);
            const {
              image: fx
            } = Ex.sprite;
            xx.drawImage(fx, -fx.width / 2, -fx.height / 2)
          }
          xx.globalAlpha = 1, xx.globalCompositeOperation = "source-over"
        }
      }
    }
    var xE = Hx(3960),
      EE = Hx(1884),
      HE = Hx(1891),
      KE = Hx(3052);
    var rE = Hx(4631);
    const vE = 5e3;

    function BE(xx) {
      let {
        request: Ex
      } = xx;
      const {
        t: Hx
      } = (0, Bx.J)(), {
        userContext: rx
      } = (0, Yx.c)(), {
        gift: Gx,
        preview: Rx
      } = Ex, {
        isTouchScreen: tx
      } = (0, ox.j)(["isTouchScreen"]), Ax = function(xx) {
        var Ex;
        const Hx = yx.l.find((Ex => Ex.id === xx));
        return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : "classic"
      }(Gx.wrap), bx = (Fx = Gx.gems) >= Ux[3] ? 3 : Fx >= Ux[2] ? 2 : 1;
      var Fx;
      const Xx = `${Ax}:t${bx}`,
        [qx] = (0, Kx.useState)((() => function(xx, Ex) {
          const [Hx] = xx.cosmeticPacks;
          let Kx = null;
          if ((0, xE.d)(xx) ? Kx = "rank" : void 0 === Hx && xx.premiumCurrency > 0 && (Kx = "gems"), void 0 === Hx) return {
            cosmetics: Ex,
            badge: Kx
          };
          const rx = (0, EE.d)(Hx),
            vx = void 0 === rx ? void 0 : HE.b[rx];
          if (void 0 !== vx) return {
            cosmetics: vx.cosmetics,
            badge: Kx
          };
          const Bx = {
              ...Ex
            },
            ox = new Set;
          for (const fx of (0, KE.h)(Hx)) {
            const [xx, Ex] = fx.split("|");
            ox.has(xx) || (ox.add(xx), Bx[xx] = Ex)
          }
          return {
            cosmetics: Bx,
            badge: Kx
          }
        }(Gx.items, {
          ...rx.getPlayerCosmetics()
        }))),
        [Vx, Ix] = (0, Kx.useState)("arrive"),
        [kx, ex] = (0, Kx.useState)(0),
        [mx, Lx] = (0, Kx.useState)(!1),
        [Ox, Wx] = (0, Kx.useState)(!1),
        ix = (0, Kx.useRef)(null),
        zx = (0, Kx.useRef)(null),
        Nx = {
          box: (0, Kx.useRef)(null),
          body: (0, Kx.useRef)(null),
          lid: (0, Kx.useRef)(null),
          seam: (0, Kx.useRef)(null),
          character: (0, Kx.useRef)(null),
          ring: (0, Kx.useRef)(null),
          beam: (0, Kx.useRef)(null),
          flash: (0, Kx.useRef)(null),
          shake: (0, Kx.useRef)(null),
          canvas: (0, Kx.useRef)(null)
        };
      (0, Sx.f)("paused"), (0, Kx.useEffect)((() => {
        const xx = setTimeout((() => {
          Wx(!0)
        }), vE);
        return () => {
          clearTimeout(xx)
        }
      }), []), (0, Kx.useEffect)((() => {
        const xx = (0, rE.b)(),
          Hx = Nx.canvas.current,
          Kx = Hx && !xx ? new sx(Hx, {
            wrap: Ax,
            tier: bx,
            phone: tx
          }) : null,
          rx = () => {
            null === Kx || void 0 === Kx || Kx.resize()
          };
        window.addEventListener("resize", rx),
          function(xx) {
            for (const Ex of ["wobble", "pop", "sparkle", "sting"]) Dx.e.preload(gx(Ex, xx))
          }(bx), Ix("arrive");
        const vx = new lx({
          box: Nx.box.current,
          body: Nx.body.current,
          lid: Nx.lid.current,
          seam: Nx.seam.current,
          character: Nx.character.current,
          ring: Nx.ring.current,
          beam: Nx.beam.current,
          flash: Nx.flash.current,
          shake: Nx.shake.current
        }, {
          tier: bx,
          timeline: Mx(bx),
          reducedMotion: xx,
          fx: Kx,
          onPhase: Ix,
          onOpened: () => {
            var xx;
            Rx || ((0, fx.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Xx
            }), null === (xx = Ex.onOpened) || void 0 === xx || xx.call(Ex))
          }
        });
        return zx.current = vx, vx.arrive(), () => {
          window.removeEventListener("resize", rx), vx.dispose(), Kx && (! function(xx) {
            if (xx.frameMs.length < 10) return;
            const Ex = [...xx.frameMs].sort(((xx, Ex) => xx - Ex)),
              Hx = {
                frames: Ex.length,
                medianFps: Math.round(1e3 / Math.max(Ex[Math.floor(Ex.length / 2)], 1)),
                p95FrameMs: Math.round(Ex[Math.floor(.95 * Ex.length)])
              };
            window.giftOpeningFrames = Hx, console.info("[gift-opening] frames", Hx)
          }(Kx), Kx.stop())
        }
      }), [kx]);
      const Cx = () => {
          (0, ax.e)(Ex)
        },
        BE = () => {
          var xx;
          Rx || (0, fx.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Xx}:${Vx}`
          }), null === (xx = zx.current) || void 0 === xx || xx.skip()
        },
        oE = mx || Ox,
        fE = "arrive" === Vx || "wait" === Vx || "charge" === Vx,
        cE = "charge" === Vx || "reveal" === Vx || "card" === Vx || "wait" === Vx && oE,
        TE = {
          "--gift-tier": Jx[bx]
        };
      return (0, dx.jsx)(Tx.b, {
        className: "GiftOpeningScreen",
        close: "done" === Vx ? Cx : cE ? BE : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, dx.jsxs)("div", {
          className: vx()("GiftOpening", `GiftOpeningTier${bx}`, `GiftOpeningPhase_${Vx}`, {
            GiftOpeningDrawn: mx
          }),
          style: TE,
          ref: Nx.shake,
          children: [(0, dx.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, dx.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, dx.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, dx.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Nx.beam
            }), (0, dx.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Nx.character,
              children: [(0, dx.jsx)(Kx.Suspense, {
                fallback: null,
                children: (0, dx.jsx)(Zx.d, {
                  ref: ix,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: fE ? null : cx.c.store.yaw,
                  onReady: () => {
                    var xx, Ex;
                    null === (xx = ix.current) || void 0 === xx || xx.resetCamera(), null === (Ex = ix.current) || void 0 === Ex || Ex.setAllCosmetics(qx.cosmetics)
                  },
                  onDrawn: () => {
                    Lx(!0)
                  }
                })
              }), !fE && !mx && (0, dx.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, dx.jsx)(jx.b, {
                  cosmetics: qx.cosmetics
                })
              }), qx.badge && (0, dx.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === qx.badge ? (0, dx.jsx)(Px.f, {}) : (0, dx.jsx)(hx.c, {
                  name: "bolt"
                })
              })]
            }), (0, dx.jsx)(ux, {
              wrap: Ax,
              className: vx()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Vx
              }),
              rootRef: Nx.box,
              bodyRef: Nx.body,
              lidRef: Nx.lid,
              seamRef: Nx.seam
            }), (0, dx.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Nx.ring
            })]
          }), (0, dx.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Nx.canvas
          }), (0, dx.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Nx.flash
          }), fE && (0, dx.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, dx.jsx)("div", {
              className: "SmallTextBold",
              children: Hx("giftOpening:sentYou", {
                name: Gx.senderName
              })
            }), (0, dx.jsx)(nx, {
              gift: Gx
            })]
          }), "wait" === Vx && oE && (0, dx.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Hx("giftOpening:tapToOpen")
          }), (0, dx.jsx)(Qx, {
            gift: Gx,
            shown: "card" === Vx || "done" === Vx
          }), "done" !== Vx && (0, dx.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Hx("giftOpening:tapToOpen"),
            onClick: () => {
              var xx;
              ("wait" !== Vx || oE) && (null === (xx = zx.current) || void 0 === xx || xx.tap())
            }
          }), cE && (0, dx.jsxs)(px.i, {
            className: "GiftOpeningSkip",
            onClick: BE,
            children: [Hx("giftOpening:skip"), " ", (0, dx.jsx)(hx.c, {
              name: "arrow-right"
            })]
          }), "done" === Vx && (0, dx.jsx)(wx, {
            gift: Gx,
            preview: Rx,
            analyticsValue: Xx,
            onReplay: () => {
              ex(kx + 1)
            },
            onClose: Cx
          })]
        })
      })
    }
  },
  37567: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      c: () => vx
    });
    const Kx = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      rx = {
        ...Kx,
        radius: 33,
        target: [0, 3.9, 0]
      },
      vx = {
        player: Kx,
        store: rx,
        showcase: {
          ...rx,
          target: [0, 1.9, 0]
        }
      }
  },
  40309: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => rx
    });
    var Kx = Hx(3130);

    function rx(xx) {
      return xx === (0, Kx.e)().XM ? (0, Kx.e)().gM : xx
    }
  },
  40301: (xx, Ex, Hx) => {
    Hx.d(Ex, {
      e: () => Qx
    });
    var Kx = Hx(12032),
      rx = Hx(873),
      vx = Hx(7234),
      Bx = Hx(12026),
      ox = Hx(40304),
      fx = Hx(40364),
      cx = Hx(40309),
      Tx = Hx(480),
      px = Hx.n(Tx),
      hx = Hx(3130),
      Px = Hx(40357),
      Zx = Hx(30),
      jx = Hx(25),
      Yx = Hx(40318),
      Sx = Hx(40327),
      dx = Hx(40329),
      Gx = Hx(40332),
      ux = Hx(40340),
      ax = Hx(40346),
      Rx = Hx(40354);
    const tx = new Set(["note"]);
    const Ax = {
      stop: () => Ax,
      fade: () => Ax,
      rate: () => Ax,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ax,
      setPannerAttr: () => Ax,
      setPosition: () => Ax,
      setMuffle: () => Ax
    };
    class bx {
      constructor(xx) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fx.h, this._howl = (0, ox.countDecodesAs)(new vx.Howl({
          src: [...(0, Kx.s)(xx).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ex = this._howl.play(Bx.d);
        xx && this._howl.loop(!0, Ex);
        let Hx = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ex);
        const Kx = {
          stop: () => {
            var xx;
            return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(Ex), Kx
          },
          fade: (xx, Hx, rx) => {
            var vx;
            return null === (vx = this.liveHowl()) || void 0 === vx || vx.fade(xx, Hx, rx, Ex), Kx
          },
          rate: xx => {
            var Hx;
            return null === (Hx = this.liveHowl()) || void 0 === Hx || Hx.rate(xx, Ex), Kx
          },
          stopsAtOnce: () => this._howl.playing(Ex) && !this._howl._playLock,
          isAlive: () => {
            const xx = this._howl._soundById(Ex);
            return !this._loadFailed && !!xx && !xx._ended
          },
          getDurationMs: () => this._howl._soundById(Ex) ? 1e3 * this._howl.duration(Ex) / this._howl.rate(Ex) : 0,
          getVolume: () => Hx * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Hx,
          setRelativeVolume: xx => {
            var rx;
            if (xx > 1) throw new Error("Volume should be <= 1");
            return Hx = jx.d.get("soundOnFromAd") ? xx : 0, null === (rx = this.liveHowl()) || void 0 === rx || rx.volume(Math.min(1, Hx * this._volumeMultiplier.getTotalMultipliedVal()), Ex), Kx
          },
          setPannerAttr: xx => {
            let {
              coneInnerAngle: Hx,
              coneOuterAngle: rx = 360,
              coneOuterGain: vx,
              distanceModel: Bx,
              maxDistance: ox,
              panningModel: fx,
              refDistance: cx,
              rolloffFactor: Tx
            } = xx;
            return this._setPannerAttr({
              id: Ex,
              coneInnerAngle: Hx,
              coneOuterAngle: rx,
              coneOuterGain: vx,
              distanceModel: Bx,
              maxDistance: ox,
              panningModel: fx,
              refDistance: cx,
              rolloffFactor: Tx
            }), Kx
          },
          setPosition: xx => {
            var Hx;
            return null === (Hx = this.liveHowl()) || void 0 === Hx || Hx.pos(xx[2], xx[1], xx[0], Ex), Kx
          },
          setMuffle: xx => {
            const Hx = this.liveHowl();
            return Hx && (0, Rx.c)(Hx, Ex, xx), Kx
          }
        };
        return Kx
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Bx.e)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(xx) {
        this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
      }
      _setPannerAttr(xx) {
        let {
          id: Ex,
          coneInnerAngle: Hx = 360,
          coneOuterAngle: Kx = 360,
          coneOuterGain: rx = 0,
          distanceModel: vx = "inverse",
          maxDistance: Bx = 1e3,
          panningModel: ox = "HRTF",
          refDistance: fx = Px.d,
          rolloffFactor: cx = 1
        } = xx;
        const Tx = this.liveHowl();
        if (null === Tx) return;
        Tx.pannerAttr({
          coneOuterAngle: Kx
        }, Ex);
        const px = {
          coneInnerAngle: Hx,
          coneOuterAngle: Kx,
          coneOuterGain: rx,
          distanceModel: vx,
          maxDistance: Bx,
          panningModel: ox,
          refDistance: fx,
          rolloffFactor: cx
        };
        Tx.pannerAttr(px, Ex)
      }
    }
    const Qx = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Yx.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zx.l.subscribe("appManagerUpdated|soundVolume", (xx => {
          const Ex = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Hx of Ex) Hx.setGlobalVolume(xx)
        }))
      }
      play(xx, Ex) {
        var Hx;
        let vx, Bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.gM,
          ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b,
          fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.d,
          Tx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Zx;
        (0, hx.e)() ? vx = !!Array.isArray(Bx) || (0, cx.e)(Bx) !== (null === (Zx = (0, hx.e)()) || void 0 === Zx ? void 0 : Zx.gM): vx = !1;
        const jx = (0, Kx.k)(xx),
          Sx = this.loadSound(vx ? this.spatialSounds : this.stereoSounds, xx);
        if (!vx) {
          const xx = Sx.play(Tx);
          return xx.setRelativeVolume(Ex), xx
        }
        const dx = (0, hx.e)(),
          Gx = Array.isArray(Bx) ? Bx : dx.uF.kG(Bx),
          ux = dx.uF.kG(dx.gM);
        if (!Gx || px().sqrDist(Gx, ux) > ox * ox) return Ax;
        let Rx;
        if (!Tx) {
          if (!this.spatialVoices.admit({
              group: tx.has(jx) ? null : (0, Yx.f)(xx),
              loudness: (0, Yx.e)(Ex, px().aB(Gx, ux), fx),
              startMs: performance.now(),
              getDurationMs: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.getDurationMs()) && void 0 !== xx ? xx : 0
              },
              isAlive: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.isAlive()) && void 0 !== xx && xx
              },
              canStop: () => {
                var xx, Ex;
                return null !== (xx = null === (Ex = Rx) || void 0 === Ex ? void 0 : Ex.stopsAtOnce()) && void 0 !== xx && xx
              },
              stop: () => {
                var xx;
                null === (xx = Rx) || void 0 === xx || xx.stop()
              }
            })) return Ax
        }
        return Rx = Sx.play(Tx), Rx.setRelativeVolume(Ex), Rx.setPannerAttr({
          refDistance: fx
        }), Rx.setPosition([Gx[0], Gx[1] + rx.f.oP * rx.f.playerEyeToHeightRatio, Gx[2]]), !Tx && (0, ax.f)() && (0, ax.e)(jx, xx, Gx[0] - ux[0], Gx[2] - ux[2]), Rx
      }
      preload(xx) {
        const Ex = (0, Kx.p)(xx) ? [xx] : (0, Kx.v)(xx);
        if (0 === Ex.length) throw new Error(`Invalid sound name ${xx} (no sound has it or starts with it)`);
        for (const Hx of Ex) this.loadSound(this.stereoSounds, Hx)
      }
      preloadAtIdle(xx) {
        let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx.e;
        const Hx = xx.filter((xx => !this.idlePreloads.has(xx)));
        for (const rx of Hx) this.idlePreloads.add(rx);
        const Kx = this.idlePreloadGeneration;
        (0, dx.d)(Hx, {
          ...Ex,
          SK: () => Kx !== this.idlePreloadGeneration,
          fetchFile: xx => {
            this.idlePreloads.delete(xx);
            try {
              return this.preload(xx), Promise.resolve()
            } catch (Ex) {
              return Promise.reject(Ex)
            }
          }
        })
      }
      loadSound(xx, Ex) {
        const Hx = xx[Ex];
        if (Hx) return Hx;
        const rx = this.makeSound(xx, Ex);
        for (const Bx of null !== (vx = (0, Kx.r)(Ex)) && void 0 !== vx ? vx : []) {
          var vx;
          xx[Bx] || this.makeSound(xx, Bx)
        }
        return rx
      }
      makeSound(xx, Ex) {
        (0, Gx.h)(Ex);
        const Hx = new bx(Ex);
        return Hx.setGlobalVolume(jx.d.get("soundVolume")), xx[Ex] = Hx, Hx
      }
      freeSoundsAfterGame() {
        (0, ux.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const xx of [this.stereoSounds, this.spatialSounds])
          for (const [Ex, Hx] of Object.entries(xx)) !Sx.e.has((0, Kx.k)(Ex)) && Hx.loaded() && (Hx.unloadOnceIdle(), delete xx[Ex])
      }
    }
  }
};
Object.freeze(modules);
for (const xx in modules) Object.freeze(modules[xx]);