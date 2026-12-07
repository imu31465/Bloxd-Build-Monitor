export const id = 251;
export const ids = [251];
export const modules = {
  39749: (bb, Lb, Qb) => {
    Qb.r(Lb), Qb.d(Lb, {
      GiftOpening: () => SL
    });
    var Yb = Qb(73),
      Vb = Qb(1385),
      Hb = Qb.n(Vb),
      Sb = Qb(1477),
      rb = Qb(23),
      fb = Qb(1852),
      mb = Qb(36893),
      Ab = Qb(6106),
      Fb = Qb(1811),
      wb = Qb(1729),
      Xb = Qb(3785),
      Gb = Qb(4325),
      Tb = Qb(3772),
      kb = Qb(1400),
      ib = Qb(5184),
      ab = Qb(1569);
    const lb = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Nb(bb) {
      let {
        wrap: Lb,
        className: Qb,
        rootRef: Yb,
        bodyRef: Vb,
        lidRef: Sb,
        seamRef: rb
      } = bb;
      const fb = lb[Lb];
      return (0, ab.jsxs)("div", {
        className: Hb()("GiftBox", `GiftBoxWrap_${Lb}`, Qb),
        ref: Yb,
        children: [(0, ab.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, ab.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Vb,
          children: [(0, ab.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, ab.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [fb && (0, ab.jsx)("span", {
                className: "GiftBoxPrint",
                children: fb
              }), "blocks" === Lb && (0, ab.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, ab.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, ab.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, ab.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, ab.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, ab.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Sb,
              children: [(0, ab.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, ab.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, ab.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, ab.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, ab.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, ab.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, ab.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, ab.jsx)("div", {
            className: "GiftBoxSeam",
            ref: rb
          })]
        })]
      })
    }
    var sb = Qb(5835),
      xb = Qb(4466),
      zb = Qb(3612);

    function Pb(bb, Lb) {
      const [Qb] = Lb.cosmeticPacks;
      return void 0 !== Qb ? (0, zb.e)(Qb) : Lb.superDays > 0 ? bb("paymentHistory:superRankDays", {
        count: Lb.superDays
      }) : Lb.hyperDays > 0 ? bb("paymentHistory:hyperRankDays", {
        count: Lb.hyperDays
      }) : bb("paymentHistory:premiumCurrency", {
        count: Lb.premiumCurrency
      })
    }

    function gb(bb) {
      var Lb, Qb;
      const {
        t: Yb
      } = (0, Sb.F)(), Vb = (0, xb.i)(null !== (Lb = bb.message) && void 0 !== Lb ? Lb : "");
      return null === Vb ? null : Yb(Vb.key, {
        name: bb.recipientName,
        tier: null !== (Qb = bb.tierLabel) && void 0 !== Qb ? Qb : ""
      })
    }

    function Jb(bb) {
      let {
        gift: Lb,
        shown: Qb
      } = bb;
      const {
        t: Yb
      } = (0, Sb.F)(), Vb = gb(Lb);
      return (0, ab.jsxs)("div", {
        className: Hb()("GiftOpeningCard", {
          GiftOpeningCardShown: Qb
        }),
        children: [(0, ab.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Pb(Yb, Lb.items)
        }), null !== Vb && (0, ab.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Vb
        }), (0, ab.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Lb.senderName
        })]
      })
    }

    function eb(bb) {
      let {
        gift: Lb
      } = bb;
      const Qb = gb(Lb);
      return null === Qb ? null : (0, ab.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Qb}"`
      })
    }

    function Kb(bb) {
      let {
        gift: Lb,
        preview: Qb,
        analyticsValue: Yb,
        onReplay: Vb,
        onClose: Hb
      } = bb;
      const {
        t: mb
      } = (0, Sb.F)(), {
        gameState: Ab
      } = (0, rb.m)(["gameState"]), Xb = !Qb && Lb.items.cosmeticPacks.length > 0 && !(0, rb.e)(Ab);
      return (0, ab.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Qb && (0, ab.jsxs)(Fb.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Vb,
          children: [(0, ab.jsx)(wb.b, {
            name: "rotate-right"
          }), " ", mb("giftOpening:replay")]
        }), Xb && (0, ab.jsx)(Fb.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, fb.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Yb
            }), (0, zb.k)(), Hb()
          },
          children: mb("general:customize")
        }), (0, ab.jsx)(Fb.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Xb,
          touchPressOn: "pointerup",
          onClick: Hb,
          children: mb(Qb ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var pb = Qb(39758);
    const Mb = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      ob = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      jb = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Ib(bb, Lb) {
      return "sting" === bb ? Mb[Lb] : ob[bb]
    }

    function Eb(bb, Lb) {
      let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        pb.b.play(Ib(bb, Lb), jb[bb]).rate(Math.pow(2, 2 * Qb / 12))
      } catch (Yb) {
        console.warn("[gift-opening] a sound failed to play", Yb)
      }
    }
    const Ob = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Bb {
      constructor(bb, Lb) {
        this.parts = bb, this.options = Lb, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(bb) {
        this.phase = bb, this.options.onPhase(bb)
      }
      at(bb, Lb) {
        this.timers.push(setTimeout(Lb, bb))
      }
      animate(bb, Lb, Qb) {
        this.animations.push(bb.animate(Lb, {
          fill: "forwards",
          ...Qb
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: bb,
          reducedMotion: Lb
        } = this.options, Qb = Lb ? [{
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
        this.animate(this.parts.body, Qb, {
          duration: Lb ? 200 : bb.arriveMs,
          fill: "none"
        }), this.at(Lb ? 200 : bb.arriveMs, (() => {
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
        }), Eb("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: bb,
          tier: Lb,
          fx: Qb
        } = this.options;
        this.setPhase("charge");
        const Yb = bb.wobbles,
          Vb = bb.burstAt,
          Hb = (bb.chargeMs - 80) / Yb.length,
          Sb = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Vb
          }];
        Yb.forEach(((bb, Qb) => {
          const Yb = 80 + Qb * Hb;
          Sb.push({
            transform: `rotate(${bb}deg) translateX(${.3*bb}px)`,
            offset: (Yb + .3 * Hb) / Vb
          }), Sb.push({
            transform: `rotate(${-bb}deg) translateX(${.3*-bb}px)`,
            offset: (Yb + .75 * Hb) / Vb
          }), this.at(Yb, (() => {
            Eb("wobble", Lb, Qb)
          }))
        })), Sb.push({
          transform: "rotate(0deg)",
          offset: bb.chargeMs / Vb
        }), Sb.push({
          transform: "scale(1.12, 0.84)",
          offset: (bb.chargeMs + 40) / Vb
        }), Sb.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Sb, {
          duration: Vb
        });
        const rb = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Yb.forEach(((bb, Lb) => {
          const Qb = (Lb + 1) / (Yb.length + .5);
          rb.push({
            opacity: Qb,
            transform: `translate(-50%, -50%) scale(${.7+.5*Qb})`,
            offset: (80 + (Lb + 1) * Hb) / Vb
          })
        })), rb.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, rb, {
          duration: Vb,
          easing: "linear"
        });
        const fb = this.parts.box.querySelector(".GiftBoxCracks");
        fb && this.animate(fb, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Vb,
          easing: "steps(3, end)"
        });
        const {
          x: mb,
          y: Ab
        } = this.boxCentre();
        null === Qb || void 0 === Qb || Qb.charge(mb, Ab, bb.chargeMs), this.at(Vb, (() => {
          this.burst(Vb)
        }))
      }
      boxCentre() {
        const bb = this.parts.box.getBoundingClientRect();
        return {
          x: bb.left + bb.width / 2,
          y: bb.top + .45 * bb.height,
          floorY: bb.bottom
        }
      }
      burst(bb) {
        const {
          timeline: Lb,
          tier: Qb,
          fx: Yb
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Vb = Lb => Math.max(0, Lb - bb),
          Hb = {
            duration: 620,
            easing: Ob
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Hb);
        for (const mb of this.parts.lid.querySelectorAll(":scope > *")) this.animate(mb, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Hb);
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
            easing: Ob
          }), Lb.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Lb.flashAlpha,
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
            easing: Ob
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
            easing: Ob
          }), Lb.kickPx > 0) {
          const bb = Lb.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${bb}px, ${-bb}px)`
          }, {
            transform: `translate(${.7*-bb}px, ${.5*bb}px)`
          }, {
            transform: `translate(${.4*bb}px, ${.3*bb}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Eb("pop", Qb), Eb("sparkle", Qb, 2);
        const {
          x: Sb,
          y: rb,
          floorY: fb
        } = this.boxCentre();
        null === Yb || void 0 === Yb || Yb.burst(Sb, rb, Lb.burstParticles, fb), this.at(Vb(Lb.revealAt), (() => {
          this.reveal()
        })), this.at(Vb(Lb.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Vb(Lb.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: bb,
          tier: Lb,
          fx: Qb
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
          easing: Ob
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
        }), Eb("sting", Lb), null === Qb || void 0 === Qb || Qb.linger(this.boxCentre().x, bb.buttonsAt - bb.revealAt + 1500, bb.rain)
      }
      skip() {
        var bb;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (bb = this.options.fx) || void 0 === bb || bb.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const bb of this.animations) bb.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const bb of this.timers) clearTimeout(bb);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var hb = Qb(4475);
    const tb = {
      2: 500,
      3: 1200
    };
    const Cb = {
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

    function qb(bb) {
      const Lb = Cb[bb];
      return {
        ...Lb,
        burstAt: Lb.chargeMs + Lb.hitStopMs
      }
    }
    const ub = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function cb(bb, Lb, Qb) {
      const Yb = document.createElement("canvas"),
        Vb = Math.ceil(bb * Lb);
      Yb.width = Vb, Yb.height = Vb;
      const Hb = Yb.getContext("2d");
      return Hb && Qb(Hb, Vb), {
        image: Yb
      }
    }

    function yb(bb, Lb) {
      return cb(16, Lb, ((Lb, Qb) => {
        Lb.fillStyle = bb, Lb.fillRect(.3 * Qb, 0, .4 * Qb, Qb)
      }))
    }

    function Wb(bb, Lb, Qb) {
      return cb(14, Qb, ((Qb, Yb) => {
        Qb.fillStyle = Lb, Qb.fillRect(0, 0, Yb, Yb), Qb.fillStyle = bb, Qb.fillRect(0, 0, Yb, .35 * Yb)
      }))
    }

    function Db(bb, Lb) {
      return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Lb, ((Lb, Qb) => {
        const Yb = Qb / 2;
        Lb.fillStyle = bb, Lb.beginPath();
        for (let bb = 0; bb < 10; bb++) {
          const Qb = bb % 2 === 0 ? Yb : .45 * Yb,
            Vb = -Math.PI / 2 + bb * Math.PI / 5;
          Lb.lineTo(Yb + Math.cos(Vb) * Qb, Yb + Math.sin(Vb) * Qb)
        }
        Lb.closePath(), Lb.fill()
      }))
    }

    function Ub(bb, Lb) {
      return cb(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Lb, ((Lb, Qb) => {
        const Yb = Lb.createRadialGradient(Qb / 2, Qb / 2, 0, Qb / 2, Qb / 2, Qb / 2);
        Yb.addColorStop(0, "rgba(255,255,255,1)"), Yb.addColorStop(.25, bb), Yb.addColorStop(1, "rgba(0,0,0,0)"), Lb.fillStyle = Yb, Lb.fillRect(0, 0, Qb, Qb)
      }))
    }
    const Zb = {
      classic: bb => [yb("#e63946", bb), yb("#ffffff", bb), yb("#ffd166", bb), yb("#2a9d8f", bb), Db("#ffd166", bb, 14)],
      blocks: bb => [Wb("#6abe30", "#8a5a33", bb), Wb("#8a5a33", "#6d4426", bb), Wb("#9da3a6", "#7b8083", bb), Wb("#7ff3f0", "#3fb7c0", bb)],
      sweater: bb => [Ub("#ffffff", bb, 18), Ub("#dff3ff", bb, 12), Db("#ffffff", bb, 12)],
      festive: bb => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Lb => function(bb, Lb) {
        return cb(26, Lb, ((Lb, Qb) => {
          Lb.font = `${Math.round(.8*Qb)}px sans-serif`, Lb.textAlign = "center", Lb.textBaseline = "middle", Lb.fillText(bb, Qb / 2, Qb / 2 + .05 * Qb)
        }))
      }(Lb, bb)))
    };
    const nb = {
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

    function vb(bb) {
      let [Lb, Qb] = bb;
      return Lb + Math.random() * (Qb - Lb)
    }

    function Rb(bb) {
      return bb[Math.floor(Math.random() * bb.length)]
    }
    class db {
      constructor(bb, Lb) {
        var Qb, Yb, Vb;
        this.canvas = bb, this.options = Lb, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.pF = bb => {
          const Lb = Math.min(bb - this.lastAt, 50);
          this.lastAt = bb, this.spawnLingering(Lb), this.step(Lb), this.draw();
          const Qb = bb < this.embersUntil || bb < this.rainUntil;
          this.frame = this.particles.length > 0 || Qb ? requestAnimationFrame(this.pF) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = bb.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Lb.phone ? 1.5 : 2), this.sprites = (Qb = Lb.wrap, Yb = ub[Lb.tier], Vb = this.scale, {
          burst: Zb[Qb](Vb),
          spark: Ub(Yb, Vb),
          rain: [Db("#ffc83d", Vb, 16), yb("#ffc83d", Vb), yb("#fff1b8", Vb)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: bb,
          clientHeight: Lb
        } = this.canvas;
        this.canvas.width = Math.round(bb * this.scale), this.canvas.height = Math.round(Lb * this.scale)
      }
      count(bb) {
        return Math.round(this.options.phone ? bb / 2 : bb)
      }
      add(bb) {
        this.particles.push({
          motion: "fall",
          HZ: 0,
          bZ: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: bb.x,
          fromY: bb.y,
          toX: bb.x,
          toY: bb.y,
          floorY: 1 / 0,
          additive: !1,
          ...bb,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(bb, Lb, Qb) {
        for (let Yb = 0; Yb < this.count(18 + 8 * this.options.tier); Yb++) {
          const Yb = Math.random() * Math.PI * 2,
            Vb = vb([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: bb,
            y: Lb,
            fromX: bb + Math.cos(Yb) * Vb,
            fromY: Lb + Math.sin(Yb) * Vb,
            size: vb([.5, 1]),
            lifeMs: Qb * vb([.55, 1]),
            additive: !0
          })
        }
      }
      burst(bb, Lb, Qb, Yb) {
        const Vb = nb[this.options.wrap];
        for (let Hb = 0; Hb < this.count(Qb); Hb++) {
          const Qb = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Hb = vb(Vb.speed);
          this.add({
            sprite: Rb(this.sprites.burst),
            x: bb + 30 * (Math.random() - .5),
            y: Lb,
            HZ: Math.cos(Qb) * Hb,
            bZ: Math.sin(Qb) * Hb,
            gravity: Vb.gravity,
            drag: Vb.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Vb.flutter ? vb([8, 16]) : 0,
            size: vb([.7, 1.15]),
            lifeMs: vb(Vb.lifeMs),
            floorY: Vb.bounce ? Yb : 1 / 0
          })
        }
        for (let Hb = 0; Hb < this.count(16 + 8 * this.options.tier); Hb++) {
          const Qb = Math.random() * Math.PI * 2,
            Yb = vb([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: bb,
            y: Lb,
            HZ: Math.cos(Qb) * Yb,
            bZ: Math.sin(Qb) * Yb,
            gravity: 200,
            drag: .05,
            size: vb([.4, .9]),
            lifeMs: vb([350, 700]),
            additive: !0
          })
        }
      }
      linger(bb, Lb, Qb) {
        const Yb = performance.now();
        this.embersX = bb, this.embersUntil = Yb + Lb, this.rainUntil = Qb ? Yb + Math.min(Lb, 1800) : 0, this.wake()
      }
      spawnLingering(bb) {
        const {
          clientWidth: Lb,
          clientHeight: Qb
        } = this.canvas, Yb = performance.now(), Vb = (Yb < this.embersUntil ? this.count(14) : 0) + (Yb < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Vb * bb / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Yb < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Rb(this.sprites.rain),
          x: Math.random() * Lb,
          y: -20,
          HZ: 60 * (Math.random() - .5),
          bZ: vb([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: vb([6, 12]),
          size: vb([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Lb, 420),
          y: Qb * vb([.55, .8]),
          HZ: 20 * (Math.random() - .5),
          bZ: -vb([30, 70]),
          drag: .6,
          size: vb([.3, .6]),
          lifeMs: vb([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var bb;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (bb = this.context) || void 0 === bb || bb.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.pF), this.canvas.style.visibility = "visible")
      }
      step(bb) {
        const Lb = bb / 1e3;
        let Qb = 0;
        for (const Yb of this.particles)
          if (Yb.ageMs += bb, !(Yb.ageMs >= Yb.lifeMs)) {
            if ("converge" === Yb.motion) {
              const bb = Yb.ageMs / Yb.lifeMs,
                Lb = bb * bb * bb;
              Yb.x = Yb.fromX + (Yb.toX - Yb.fromX) * Lb, Yb.y = Yb.fromY + (Yb.toY - Yb.fromY) * Lb
            } else {
              const bb = Math.pow(1 - Yb.drag, Lb);
              Yb.HZ *= bb, Yb.bZ = Yb.bZ * bb + Yb.gravity * Lb, Yb.x += Yb.HZ * Lb, Yb.y += Yb.bZ * Lb, Yb.y > Yb.floorY && Yb.bZ > 0 && (Yb.y = Yb.floorY, Yb.bZ *= -.35, Yb.HZ *= .6, Yb.floorY = 1 / 0)
            }
            Yb.rotation += Yb.spin * Lb, Yb.flutter += Yb.flutterSpeed * Lb, this.particles[Qb++] = Yb
          } this.particles.length = Qb
      }
      draw() {
        const bb = this.context;
        if (bb) {
          bb.setTransform(1, 0, 0, 1, 0, 0), bb.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Lb of this.particles) {
            const Qb = Lb.ageMs / Lb.lifeMs,
              Yb = "converge" === Lb.motion ? .35 + .65 * Qb : Math.min(1, 4 * (1 - Qb)),
              Vb = Lb.size,
              Hb = Math.cos(Lb.rotation) * Vb,
              Sb = Math.sin(Lb.rotation) * Vb,
              rb = 0 === Lb.flutterSpeed ? 1 : Math.cos(Lb.flutter);
            bb.globalAlpha = Yb, bb.globalCompositeOperation = Lb.additive ? "lighter" : "source-over", bb.setTransform(Hb * rb, Sb * rb, -Sb, Hb, Lb.x * this.scale, Lb.y * this.scale);
            const {
              image: fb
            } = Lb.sprite;
            bb.drawImage(fb, -fb.width / 2, -fb.height / 2)
          }
          bb.globalAlpha = 1, bb.globalCompositeOperation = "source-over"
        }
      }
    }
    var bL = Qb(3751),
      LL = Qb(1927),
      QL = Qb(1933),
      YL = Qb(2887);
    var VL = Qb(4423);
    const HL = 5e3;

    function SL(bb) {
      let {
        request: Lb
      } = bb;
      const {
        t: Qb
      } = (0, Sb.F)(), {
        userContext: Vb
      } = (0, kb.e)(), {
        gift: lb,
        preview: xb
      } = Lb, {
        isTouchScreen: zb
      } = (0, rb.m)(["isTouchScreen"]), Pb = function(bb) {
        var Lb;
        const Qb = hb.g.find((Lb => Lb.id === bb));
        return null !== (Lb = null === Qb || void 0 === Qb ? void 0 : Qb.id) && void 0 !== Lb ? Lb : "classic"
      }(lb.wrap), gb = (Mb = lb.gems) >= tb[3] ? 3 : Mb >= tb[2] ? 2 : 1;
      var Mb;
      const ob = `${Pb}:t${gb}`,
        [jb] = (0, Yb.useState)((() => function(bb, Lb) {
          const [Qb] = bb.cosmeticPacks;
          let Yb = null;
          if ((0, bL.h)(bb) ? Yb = "rank" : void 0 === Qb && bb.premiumCurrency > 0 && (Yb = "gems"), void 0 === Qb) return {
            cosmetics: Lb,
            badge: Yb
          };
          const Vb = (0, LL.e)(Qb),
            Hb = void 0 === Vb ? void 0 : QL.d[Vb];
          if (void 0 !== Hb) return {
            cosmetics: Hb.cosmetics,
            badge: Yb
          };
          const Sb = {
              ...Lb
            },
            rb = new Set;
          for (const fb of (0, YL.i)(Qb)) {
            const [bb, Lb] = fb.split("|");
            rb.has(bb) || (rb.add(bb), Sb[bb] = Lb)
          }
          return {
            cosmetics: Sb,
            badge: Yb
          }
        }(lb.items, {
          ...Vb.getPlayerCosmetics()
        }))),
        [Eb, Ob] = (0, Yb.useState)("arrive"),
        [Cb, cb] = (0, Yb.useState)(0),
        [yb, Wb] = (0, Yb.useState)(!1),
        [Db, Ub] = (0, Yb.useState)(!1),
        [Zb, nb] = (0, Yb.useState)(!1),
        vb = (0, Yb.useRef)(null),
        Rb = (0, Yb.useRef)(null),
        SL = {
          box: (0, Yb.useRef)(null),
          body: (0, Yb.useRef)(null),
          lid: (0, Yb.useRef)(null),
          seam: (0, Yb.useRef)(null),
          character: (0, Yb.useRef)(null),
          ring: (0, Yb.useRef)(null),
          beam: (0, Yb.useRef)(null),
          flash: (0, Yb.useRef)(null),
          shake: (0, Yb.useRef)(null),
          canvas: (0, Yb.useRef)(null)
        };
      (0, ib.e)("paused"), (0, Yb.useEffect)((() => {
        const bb = setTimeout((() => {
          nb(!0)
        }), HL);
        return () => {
          clearTimeout(bb)
        }
      }), []), (0, Yb.useEffect)((() => {
        const bb = (0, VL.d)(),
          Qb = SL.canvas.current,
          Yb = Qb && !bb ? new db(Qb, {
            wrap: Pb,
            tier: gb,
            phone: zb
          }) : null,
          Vb = () => {
            null === Yb || void 0 === Yb || Yb.resize()
          };
        window.addEventListener("resize", Vb),
          function(bb) {
            for (const Lb of ["wobble", "pop", "sparkle", "sting"]) pb.b.preload(Ib(Lb, bb))
          }(gb), Ob("arrive");
        const Hb = new Bb({
          box: SL.box.current,
          body: SL.body.current,
          lid: SL.lid.current,
          seam: SL.seam.current,
          character: SL.character.current,
          ring: SL.ring.current,
          beam: SL.beam.current,
          flash: SL.flash.current,
          shake: SL.shake.current
        }, {
          tier: gb,
          timeline: qb(gb),
          reducedMotion: bb,
          fx: Yb,
          onPhase: Ob,
          onOpened: () => {
            var bb;
            xb || ((0, fb.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ob
            }), null === (bb = Lb.onOpened) || void 0 === bb || bb.call(Lb))
          }
        });
        return Rb.current = Hb, Hb.arrive(), () => {
          window.removeEventListener("resize", Vb), Hb.dispose(), Yb && (! function(bb) {
            if (bb.frameMs.length < 10) return;
            const Lb = [...bb.frameMs].sort(((bb, Lb) => bb - Lb)),
              Qb = {
                frames: Lb.length,
                medianFps: Math.round(1e3 / Math.max(Lb[Math.floor(Lb.length / 2)], 1)),
                p95FrameMs: Math.round(Lb[Math.floor(.95 * Lb.length)])
              };
            window.giftOpeningFrames = Qb, console.info("[gift-opening] frames", Qb)
          }(Yb), Yb.stop())
        }
      }), [Cb]);
      const rL = () => {
          (0, sb.e)(Lb)
        },
        fL = () => {
          var bb;
          xb || (0, fb.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ob}:${Eb}`
          }), null === (bb = Rb.current) || void 0 === bb || bb.skip()
        },
        mL = yb || Db || Zb,
        AL = "arrive" === Eb || "wait" === Eb || "charge" === Eb,
        FL = "charge" === Eb || "reveal" === Eb || "card" === Eb || "wait" === Eb && mL,
        wL = {
          "--gift-tier": ub[gb]
        };
      return (0, ab.jsx)(Ab.d, {
        className: "GiftOpeningScreen",
        close: "done" === Eb ? rL : FL ? fL : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, ab.jsxs)("div", {
          className: Hb()("GiftOpening", `GiftOpeningTier${gb}`, `GiftOpeningPhase_${Eb}`, {
            GiftOpeningDrawn: yb
          }),
          style: wL,
          ref: SL.shake,
          children: [(0, ab.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, ab.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, ab.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, ab.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: SL.beam
            }), (0, ab.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: SL.character,
              children: [(0, ab.jsx)(Yb.Suspense, {
                fallback: null,
                children: (0, ab.jsx)(Gb.b, {
                  ref: vb,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: AL ? null : mb.c.store.yaw,
                  onNoWebGl: () => {
                    Ub(!0)
                  },
                  onReady: () => {
                    var bb, Lb;
                    null === (bb = vb.current) || void 0 === bb || bb.resetCamera(), null === (Lb = vb.current) || void 0 === Lb || Lb.setAllCosmetics(jb.cosmetics)
                  },
                  onDrawn: () => {
                    Wb(!0)
                  }
                })
              }), (Db || !AL && !yb) && (0, ab.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, ab.jsx)(Tb.c, {
                  cosmetics: jb.cosmetics
                })
              }), jb.badge && (0, ab.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === jb.badge ? (0, ab.jsx)(Xb.h, {}) : (0, ab.jsx)(wb.b, {
                  name: "bolt"
                })
              })]
            }), (0, ab.jsx)(Nb, {
              wrap: Pb,
              className: Hb()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Eb
              }),
              rootRef: SL.box,
              bodyRef: SL.body,
              lidRef: SL.lid,
              seamRef: SL.seam
            }), (0, ab.jsx)("div", {
              className: "GiftOpeningRing",
              ref: SL.ring
            })]
          }), (0, ab.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: SL.canvas
          }), (0, ab.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: SL.flash
          }), AL && (0, ab.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, ab.jsx)("div", {
              className: "SmallTextBold",
              children: Qb("giftOpening:sentYou", {
                name: lb.senderName
              })
            }), (0, ab.jsx)(eb, {
              gift: lb
            })]
          }), "wait" === Eb && mL && (0, ab.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Qb("giftOpening:tapToOpen")
          }), (0, ab.jsx)(Jb, {
            gift: lb,
            shown: "card" === Eb || "done" === Eb
          }), "done" !== Eb && (0, ab.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": Qb("giftOpening:tapToOpen"),
            onClick: () => {
              var bb;
              ("wait" !== Eb || mL) && (null === (bb = Rb.current) || void 0 === bb || bb.tap())
            }
          }), FL && (0, ab.jsxs)(Fb.f, {
            className: "GiftOpeningSkip",
            onClick: fL,
            children: [Qb("giftOpening:skip"), " ", (0, ab.jsx)(wb.b, {
              name: "arrow-right"
            })]
          }), "done" === Eb && (0, ab.jsx)(Kb, {
            gift: lb,
            preview: xb,
            analyticsValue: ob,
            onReplay: () => {
              cb(Cb + 1)
            },
            onClose: rL
          })]
        })
      })
    }
  },
  36893: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      c: () => Hb
    });
    const Yb = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Vb = {
        ...Yb,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Hb = {
        player: Yb,
        store: Vb,
        showcase: {
          ...Vb,
          target: [0, 1.9, 0]
        }
      }
  },
  39775: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      e: () => Hb,
      i: () => mb,
      k: () => Sb,
      m: () => rb
    });
    var Yb = Qb(745),
      Vb = Qb(2962);

    function Hb(bb) {
      return bb === (0, Vb.i)().T_ ? (0, Vb.i)().i_ : bb
    }

    function Sb(bb, Lb) {
      const Qb = Hb(Lb);
      return String(Qb) === String(bb.i_) ? bb.i_ : Qb
    }

    function rb(bb) {
      return !(0, Yb.I)(bb) && Hb(bb) === (0, Vb.i)().i_
    }
    const fb = "gravity";

    function mb() {
      return (0, Vb.i)().physics[fb][1]
    }
  },
  39758: (bb, Lb, Qb) => {
    Qb.d(Lb, {
      b: () => Jb
    });
    var Yb = Qb(39763),
      Vb = Qb(901),
      Hb = Qb(6887),
      Sb = Qb(39766),
      rb = Qb(39772),
      fb = Qb(39829),
      mb = Qb(39775),
      Ab = Qb(453),
      Fb = Qb.n(Ab),
      wb = Qb(2962),
      Xb = Qb(39827),
      Gb = Qb(30),
      Tb = Qb(23),
      kb = Qb(39777),
      ib = Qb(39785),
      ab = Qb(39792),
      lb = Qb(39799),
      Nb = Qb(39815),
      sb = Qb(39821),
      xb = Qb(39823);
    const zb = new Set(["note"]);
    const Pb = {
      stop: () => Pb,
      fade: () => Pb,
      rate: () => Pb,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Pb,
      setPannerAttr: () => Pb,
      setPosition: () => Pb,
      setMuffle: () => Pb
    };
    class gb {
      constructor(bb) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new fb.f, this._howl = (0, rb.countDecodesAs)(new Hb.Howl({
          src: [...(0, Yb.v)(bb).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let bb = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Lb = this._howl.play(Sb.c);
        bb && this._howl.loop(!0, Lb);
        let Qb = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Lb);
        const Yb = {
          stop: () => {
            var bb;
            return null === (bb = this.liveHowl()) || void 0 === bb || bb.stop(Lb), Yb
          },
          fade: (bb, Qb, Vb) => {
            var Hb;
            return null === (Hb = this.liveHowl()) || void 0 === Hb || Hb.fade(bb, Qb, Vb, Lb), Yb
          },
          rate: bb => {
            var Qb;
            return null === (Qb = this.liveHowl()) || void 0 === Qb || Qb.rate(bb, Lb), Yb
          },
          stopsAtOnce: () => this._howl.playing(Lb) && !this._howl._playLock,
          isAlive: () => {
            const bb = this._howl._soundById(Lb);
            return !this._loadFailed && !!bb && !bb._ended
          },
          getDurationMs: () => this._howl._soundById(Lb) ? 1e3 * this._howl.duration(Lb) / this._howl.rate(Lb) : 0,
          getVolume: () => Qb * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => Qb,
          setRelativeVolume: bb => {
            var Vb;
            if (bb > 1) throw new Error("Volume should be <= 1");
            return Qb = Tb.c.get("soundOnFromAd") ? bb : 0, null === (Vb = this.liveHowl()) || void 0 === Vb || Vb.volume(Math.min(1, Qb * this._volumeMultiplier.getTotalMultipliedVal()), Lb), Yb
          },
          setPannerAttr: bb => {
            let {
              coneInnerAngle: Qb,
              coneOuterAngle: Vb = 360,
              coneOuterGain: Hb,
              distanceModel: Sb,
              maxDistance: rb,
              panningModel: fb,
              refDistance: mb,
              rolloffFactor: Ab
            } = bb;
            return this._setPannerAttr({
              id: Lb,
              coneInnerAngle: Qb,
              coneOuterAngle: Vb,
              coneOuterGain: Hb,
              distanceModel: Sb,
              maxDistance: rb,
              panningModel: fb,
              refDistance: mb,
              rolloffFactor: Ab
            }), Yb
          },
          setPosition: bb => {
            var Qb;
            return null === (Qb = this.liveHowl()) || void 0 === Qb || Qb.pos(bb[2], bb[1], bb[0], Lb), Yb
          },
          setMuffle: bb => {
            const Qb = this.liveHowl();
            return Qb && (0, xb.e)(Qb, Lb, bb), Yb
          }
        };
        return Yb
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Sb.g)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(bb) {
        this._volumeMultiplier.setMultiplierType("globalVolume", bb), this._howl.volume(bb)
      }
      _setPannerAttr(bb) {
        let {
          id: Lb,
          coneInnerAngle: Qb = 360,
          coneOuterAngle: Yb = 360,
          coneOuterGain: Vb = 0,
          distanceModel: Hb = "inverse",
          maxDistance: Sb = 1e3,
          panningModel: rb = "HRTF",
          refDistance: fb = Xb.h,
          rolloffFactor: mb = 1
        } = bb;
        const Ab = this.liveHowl();
        if (null === Ab) return;
        Ab.pannerAttr({
          coneOuterAngle: Yb
        }, Lb);
        const Fb = {
          coneInnerAngle: Qb,
          coneOuterAngle: Yb,
          coneOuterGain: Vb,
          distanceModel: Hb,
          maxDistance: Sb,
          panningModel: rb,
          refDistance: fb,
          rolloffFactor: mb
        };
        Ab.pannerAttr(Fb, Lb)
      }
    }
    const Jb = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new kb.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gb.i.subscribe("appManagerUpdated|soundVolume", (bb => {
          const Lb = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const Qb of Lb) Qb.setGlobalVolume(bb)
        }))
      }
      play(bb, Lb) {
        var Qb;
        let Hb, Sb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Qb = (0, wb.i)()) || void 0 === Qb ? void 0 : Qb.i_,
          rb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Xb.d,
          fb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Xb.h,
          Ab = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gb;
        (0, wb.i)() ? Hb = !!Array.isArray(Sb) || (0, mb.e)(Sb) !== (null === (Gb = (0, wb.i)()) || void 0 === Gb ? void 0 : Gb.i_): Hb = !1;
        const Tb = (0, Yb.k)(bb),
          ib = this.loadSound(Hb ? this.spatialSounds : this.stereoSounds, bb);
        if (!Hb) {
          const bb = ib.play(Ab);
          return bb.setRelativeVolume(Lb), bb
        }
        const ab = (0, wb.i)(),
          lb = Array.isArray(Sb) ? Sb : ab.OE.KJ(Sb),
          Nb = ab.OE.KJ(ab.i_);
        if (!lb || Fb().sqrDist(lb, Nb) > rb * rb) return Pb;
        let xb;
        if (!Ab) {
          if (!this.spatialVoices.admit({
              group: zb.has(Tb) ? null : (0, kb.g)(bb),
              loudness: (0, kb.e)(Lb, Fb().CS(lb, Nb), fb),
              startMs: performance.now(),
              getDurationMs: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = xb) || void 0 === Lb ? void 0 : Lb.getDurationMs()) && void 0 !== bb ? bb : 0
              },
              isAlive: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = xb) || void 0 === Lb ? void 0 : Lb.isAlive()) && void 0 !== bb && bb
              },
              canStop: () => {
                var bb, Lb;
                return null !== (bb = null === (Lb = xb) || void 0 === Lb ? void 0 : Lb.stopsAtOnce()) && void 0 !== bb && bb
              },
              stop: () => {
                var bb;
                null === (bb = xb) || void 0 === bb || bb.stop()
              }
            })) return Pb
        }
        return xb = ib.play(Ab), xb.setRelativeVolume(Lb), xb.setPannerAttr({
          refDistance: fb
        }), xb.setPosition([lb[0], lb[1] + Vb.f.Xi * Vb.f.playerEyeToHeightRatio, lb[2]]), !Ab && (0, sb.h)() && (0, sb.d)(Tb, bb, lb[0] - Nb[0], lb[2] - Nb[2]), xb
      }
      preload(bb) {
        const Lb = (0, Yb.n)(bb) ? [bb] : (0, Yb.z)(bb);
        if (0 === Lb.length) throw new Error(`Invalid sound name ${bb} (no sound has it or starts with it)`);
        for (const Qb of Lb) this.loadSound(this.stereoSounds, Qb)
      }
      preloadAtIdle(bb) {
        let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lb.b;
        const Qb = bb.filter((bb => !this.idlePreloads.has(bb)));
        for (const Vb of Qb) this.idlePreloads.add(Vb);
        const Yb = this.idlePreloadGeneration;
        (0, ab.d)(Qb, {
          ...Lb,
          Hb: () => Yb !== this.idlePreloadGeneration,
          fetchFile: bb => {
            this.idlePreloads.delete(bb);
            try {
              return this.preload(bb), Promise.resolve()
            } catch (Lb) {
              return Promise.reject(Lb)
            }
          }
        })
      }
      loadSound(bb, Lb) {
        const Qb = bb[Lb];
        if (Qb) return Qb;
        const Vb = this.makeSound(bb, Lb);
        for (const Sb of null !== (Hb = (0, Yb.r)(Lb)) && void 0 !== Hb ? Hb : []) {
          var Hb;
          bb[Sb] || this.makeSound(bb, Sb)
        }
        return Vb
      }
      makeSound(bb, Lb) {
        (0, lb.e)(Lb);
        const Qb = new gb(Lb);
        return Qb.setGlobalVolume(Tb.c.get("soundVolume")), bb[Lb] = Qb, Qb
      }
      freeSoundsAfterGame() {
        (0, Nb.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const bb of [this.stereoSounds, this.spatialSounds])
          for (const [Lb, Qb] of Object.entries(bb)) !ib.e.has((0, Yb.k)(Lb)) && Qb.loaded() && (Qb.unloadOnceIdle(), delete bb[Lb])
      }
    }
  }
};
Object.freeze(modules);
for (const bb in modules) Object.freeze(modules[bb]);