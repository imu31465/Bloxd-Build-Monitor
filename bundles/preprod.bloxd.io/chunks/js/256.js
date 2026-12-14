export const id = 256;
export const ids = [255, 256];
export const modules = {
  41146: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      GiftOpening: () => Do
    });
    var Zp = gp(64),
      Tp = gp(1396),
      zp = gp.n(Tp),
      Op = gp(1521),
      Dp = gp(18),
      ap = gp(1981),
      Bp = gp(38399),
      Ip = gp(6654),
      lp = gp(1954),
      bp = gp(1875),
      jp = gp(4208),
      qp = gp(4764),
      Cp = gp(4191),
      ip = gp(1437),
      Up = gp(5898),
      rp = gp(1620);
    const dp = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Vp(pp) {
      let {
        wrap: op,
        className: gp,
        rootRef: Zp,
        bodyRef: Tp,
        lidRef: Op,
        seamRef: Dp
      } = pp;
      const ap = dp[op];
      return (0, rp.jsxs)("div", {
        className: zp()("GiftBox", `GiftBoxWrap_${op}`, gp),
        ref: Zp,
        children: [(0, rp.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, rp.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Tp,
          children: [(0, rp.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, rp.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [ap && (0, rp.jsx)("span", {
                className: "GiftBoxPrint",
                children: ap
              }), "blocks" === op && (0, rp.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, rp.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, rp.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, rp.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, rp.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, rp.jsxs)("div", {
              className: "GiftBoxLid",
              ref: Op,
              children: [(0, rp.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, rp.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, rp.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, rp.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, rp.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, rp.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, rp.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, rp.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Dp
          })]
        })]
      })
    }
    var vp = gp(6483),
      Sp = gp(4920),
      Rp = gp(4031);

    function Fp(pp, op) {
      const [gp] = op.cosmeticPacks;
      return void 0 !== gp ? (0, Rp.k)(gp) : op.superDays > 0 ? pp("paymentHistory:superRankDays", {
        count: op.superDays
      }) : op.hyperDays > 0 ? pp("paymentHistory:hyperRankDays", {
        count: op.hyperDays
      }) : void 0 !== op.seasonPassLevel ? pp("paymentHistory:seasonPassLevel", {
        level: op.seasonPassLevel
      }) : pp("paymentHistory:premiumCurrency", {
        count: op.premiumCurrency
      })
    }

    function Ap(pp) {
      var op, gp;
      const {
        t: Zp
      } = (0, Op.D)(), Tp = (0, Sp.f)(null !== (op = pp.message) && void 0 !== op ? op : "");
      return null === Tp ? null : Zp(Tp.key, {
        name: pp.recipientName,
        tier: null !== (gp = pp.tierLabel) && void 0 !== gp ? gp : ""
      })
    }

    function yp(pp) {
      let {
        gift: op,
        shown: gp
      } = pp;
      const {
        t: Zp
      } = (0, Op.D)(), Tp = Ap(op);
      return (0, rp.jsxs)("div", {
        className: zp()("GiftOpeningCard", {
          GiftOpeningCardShown: gp
        }),
        children: [(0, rp.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Fp(Zp, op.items)
        }), null !== Tp && (0, rp.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Tp
        }), (0, rp.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: op.senderName
        })]
      })
    }

    function sp(pp) {
      let {
        gift: op
      } = pp;
      const gp = Ap(op);
      return null === gp ? null : (0, rp.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${gp}"`
      })
    }

    function Jp(pp) {
      let {
        gift: op,
        preview: gp,
        analyticsValue: Zp,
        onReplay: Tp,
        onClose: zp
      } = pp;
      const {
        t: Bp
      } = (0, Op.D)(), {
        gameState: Ip
      } = (0, Dp.m)(["gameState"]), jp = !gp && op.items.cosmeticPacks.length > 0 && !(0, Dp.f)(Ip);
      return (0, rp.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [gp && (0, rp.jsxs)(lp.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Tp,
          children: [(0, rp.jsx)(bp.e, {
            name: "rotate-right"
          }), " ", Bp("giftOpening:replay")]
        }), jp && (0, rp.jsx)(lp.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, ap.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Zp
            }), (0, Rp.s)(), zp()
          },
          children: Bp("general:customize")
        }), (0, rp.jsx)(lp.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !jp,
          touchPressOn: "pointerup",
          onClick: zp,
          children: Bp(gp ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Lp = gp(37630);
    const kp = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Mp = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      np = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Xp(pp, op) {
      return "sting" === pp ? kp[op] : Mp[pp]
    }

    function mp(pp, op) {
      let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Lp.soundManager.play(Xp(pp, op), np[pp]).rate(Math.pow(2, 2 * gp / 12))
      } catch (Zp) {
        console.warn("[gift-opening] a sound failed to play", Zp)
      }
    }
    const Wp = "cubic-bezier(0.22, 1, 0.36, 1)";
    class cp {
      constructor(pp, op) {
        this.parts = pp, this.options = op, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(pp) {
        this.phase = pp, this.options.onPhase(pp)
      }
      at(pp, op) {
        this.timers.push(setTimeout(op, pp))
      }
      animate(pp, op, gp) {
        this.animations.push(pp.animate(op, {
          fill: "forwards",
          ...gp
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: pp,
          reducedMotion: op
        } = this.options, gp = op ? [{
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
        this.animate(this.parts.body, gp, {
          duration: op ? 200 : pp.arriveMs,
          fill: "none"
        }), this.at(op ? 200 : pp.arriveMs, (() => {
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
        }), mp("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: pp,
          tier: op,
          fx: gp
        } = this.options;
        this.setPhase("charge");
        const Zp = pp.wobbles,
          Tp = pp.burstAt,
          zp = (pp.chargeMs - 80) / Zp.length,
          Op = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Tp
          }];
        Zp.forEach(((pp, gp) => {
          const Zp = 80 + gp * zp;
          Op.push({
            transform: `rotate(${pp}deg) translateX(${.3*pp}px)`,
            offset: (Zp + .3 * zp) / Tp
          }), Op.push({
            transform: `rotate(${-pp}deg) translateX(${.3*-pp}px)`,
            offset: (Zp + .75 * zp) / Tp
          }), this.at(Zp, (() => {
            mp("wobble", op, gp)
          }))
        })), Op.push({
          transform: "rotate(0deg)",
          offset: pp.chargeMs / Tp
        }), Op.push({
          transform: "scale(1.12, 0.84)",
          offset: (pp.chargeMs + 40) / Tp
        }), Op.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, Op, {
          duration: Tp
        });
        const Dp = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Zp.forEach(((pp, op) => {
          const gp = (op + 1) / (Zp.length + .5);
          Dp.push({
            opacity: gp,
            transform: `translate(-50%, -50%) scale(${.7+.5*gp})`,
            offset: (80 + (op + 1) * zp) / Tp
          })
        })), Dp.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Dp, {
          duration: Tp,
          easing: "linear"
        });
        const ap = this.parts.box.querySelector(".GiftBoxCracks");
        ap && this.animate(ap, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Tp,
          easing: "steps(3, end)"
        });
        const {
          x: Bp,
          y: Ip
        } = this.boxCentre();
        null === gp || void 0 === gp || gp.charge(Bp, Ip, pp.chargeMs), this.at(Tp, (() => {
          this.burst(Tp)
        }))
      }
      boxCentre() {
        const pp = this.parts.box.getBoundingClientRect();
        return {
          x: pp.left + pp.width / 2,
          y: pp.top + .45 * pp.height,
          floorY: pp.bottom
        }
      }
      burst(pp) {
        const {
          timeline: op,
          tier: gp,
          fx: Zp
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Tp = op => Math.max(0, op - pp),
          zp = {
            duration: 620,
            easing: Wp
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], zp);
        for (const Bp of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Bp, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], zp);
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
            easing: Wp
          }), op.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: op.flashAlpha,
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
            easing: Wp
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
            easing: Wp
          }), op.kickPx > 0) {
          const pp = op.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${pp}px, ${-pp}px)`
          }, {
            transform: `translate(${.7*-pp}px, ${.5*pp}px)`
          }, {
            transform: `translate(${.4*pp}px, ${.3*pp}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        mp("pop", gp), mp("sparkle", gp, 2);
        const {
          x: Op,
          y: Dp,
          floorY: ap
        } = this.boxCentre();
        null === Zp || void 0 === Zp || Zp.burst(Op, Dp, op.burstParticles, ap), this.at(Tp(op.revealAt), (() => {
          this.reveal()
        })), this.at(Tp(op.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Tp(op.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: pp,
          tier: op,
          fx: gp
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
          easing: Wp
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
        }), mp("sting", op), null === gp || void 0 === gp || gp.linger(this.boxCentre().x, pp.buttonsAt - pp.revealAt + 1500, pp.rain)
      }
      skip() {
        var pp;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (pp = this.options.fx) || void 0 === pp || pp.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const pp of this.animations) pp.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const pp of this.timers) clearTimeout(pp);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var Gp = gp(4929);
    const wp = {
      2: 500,
      3: 1200
    };
    const Pp = {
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

    function Hp(pp) {
      const op = Pp[pp];
      return {
        ...op,
        burstAt: op.chargeMs + op.hitStopMs
      }
    }
    const Yp = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function xp(pp, op, gp) {
      const Zp = document.createElement("canvas"),
        Tp = Math.ceil(pp * op);
      Zp.width = Tp, Zp.height = Tp;
      const zp = Zp.getContext("2d");
      return zp && gp(zp, Tp), {
        image: Zp
      }
    }

    function Qp(pp, op) {
      return xp(16, op, ((op, gp) => {
        op.fillStyle = pp, op.fillRect(.3 * gp, 0, .4 * gp, gp)
      }))
    }

    function Ep(pp, op, gp) {
      return xp(14, gp, ((gp, Zp) => {
        gp.fillStyle = op, gp.fillRect(0, 0, Zp, Zp), gp.fillStyle = pp, gp.fillRect(0, 0, Zp, .35 * Zp)
      }))
    }

    function hp(pp, op) {
      return xp(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, op, ((op, gp) => {
        const Zp = gp / 2;
        op.fillStyle = pp, op.beginPath();
        for (let pp = 0; pp < 10; pp++) {
          const gp = pp % 2 === 0 ? Zp : .45 * Zp,
            Tp = -Math.PI / 2 + pp * Math.PI / 5;
          op.lineTo(Zp + Math.cos(Tp) * gp, Zp + Math.sin(Tp) * gp)
        }
        op.closePath(), op.fill()
      }))
    }

    function tp(pp, op) {
      return xp(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, op, ((op, gp) => {
        const Zp = op.createRadialGradient(gp / 2, gp / 2, 0, gp / 2, gp / 2, gp / 2);
        Zp.addColorStop(0, "rgba(255,255,255,1)"), Zp.addColorStop(.25, pp), Zp.addColorStop(1, "rgba(0,0,0,0)"), op.fillStyle = Zp, op.fillRect(0, 0, gp, gp)
      }))
    }
    const ep = {
      classic: pp => [Qp("#e63946", pp), Qp("#ffffff", pp), Qp("#ffd166", pp), Qp("#2a9d8f", pp), hp("#ffd166", pp, 14)],
      blocks: pp => [Ep("#6abe30", "#8a5a33", pp), Ep("#8a5a33", "#6d4426", pp), Ep("#9da3a6", "#7b8083", pp), Ep("#7ff3f0", "#3fb7c0", pp)],
      sweater: pp => [tp("#ffffff", pp, 18), tp("#dff3ff", pp, 12), hp("#ffffff", pp, 12)],
      festive: pp => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((op => function(pp, op) {
        return xp(26, op, ((op, gp) => {
          op.font = `${Math.round(.8*gp)}px sans-serif`, op.textAlign = "center", op.textBaseline = "middle", op.fillText(pp, gp / 2, gp / 2 + .05 * gp)
        }))
      }(op, pp)))
    };
    const fp = {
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

    function Kp(pp) {
      let [op, gp] = pp;
      return op + Math.random() * (gp - op)
    }

    function Np(pp) {
      return pp[Math.floor(Math.random() * pp.length)]
    }
    class po {
      constructor(pp, op) {
        var gp, Zp, Tp;
        this.canvas = pp, this.options = op, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.Ll = pp => {
          const op = Math.min(pp - this.lastAt, 50);
          this.lastAt = pp, this.spawnLingering(op), this.step(op), this.draw();
          const gp = pp < this.embersUntil || pp < this.rainUntil;
          this.frame = this.particles.length > 0 || gp ? requestAnimationFrame(this.Ll) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = pp.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, op.phone ? 1.5 : 2), this.sprites = (gp = op.wrap, Zp = Yp[op.tier], Tp = this.scale, {
          burst: ep[gp](Tp),
          spark: tp(Zp, Tp),
          rain: [hp("#ffc83d", Tp, 16), Qp("#ffc83d", Tp), Qp("#fff1b8", Tp)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: pp,
          clientHeight: op
        } = this.canvas;
        this.canvas.width = Math.round(pp * this.scale), this.canvas.height = Math.round(op * this.scale)
      }
      count(pp) {
        return Math.round(this.options.phone ? pp / 2 : pp)
      }
      add(pp) {
        this.particles.push({
          motion: "fall",
          rM: 0,
          gM: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: pp.x,
          fromY: pp.y,
          toX: pp.x,
          toY: pp.y,
          floorY: 1 / 0,
          additive: !1,
          ...pp,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(pp, op, gp) {
        for (let Zp = 0; Zp < this.count(18 + 8 * this.options.tier); Zp++) {
          const Zp = Math.random() * Math.PI * 2,
            Tp = Kp([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: pp,
            y: op,
            fromX: pp + Math.cos(Zp) * Tp,
            fromY: op + Math.sin(Zp) * Tp,
            size: Kp([.5, 1]),
            lifeMs: gp * Kp([.55, 1]),
            additive: !0
          })
        }
      }
      burst(pp, op, gp, Zp) {
        const Tp = fp[this.options.wrap];
        for (let zp = 0; zp < this.count(gp); zp++) {
          const gp = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            zp = Kp(Tp.speed);
          this.add({
            sprite: Np(this.sprites.burst),
            x: pp + 30 * (Math.random() - .5),
            y: op,
            rM: Math.cos(gp) * zp,
            gM: Math.sin(gp) * zp,
            gravity: Tp.gravity,
            drag: Tp.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Tp.flutter ? Kp([8, 16]) : 0,
            size: Kp([.7, 1.15]),
            lifeMs: Kp(Tp.lifeMs),
            floorY: Tp.bounce ? Zp : 1 / 0
          })
        }
        for (let zp = 0; zp < this.count(16 + 8 * this.options.tier); zp++) {
          const gp = Math.random() * Math.PI * 2,
            Zp = Kp([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: pp,
            y: op,
            rM: Math.cos(gp) * Zp,
            gM: Math.sin(gp) * Zp,
            gravity: 200,
            drag: .05,
            size: Kp([.4, .9]),
            lifeMs: Kp([350, 700]),
            additive: !0
          })
        }
      }
      linger(pp, op, gp) {
        const Zp = performance.now();
        this.embersX = pp, this.embersUntil = Zp + op, this.rainUntil = gp ? Zp + Math.min(op, 1800) : 0, this.wake()
      }
      spawnLingering(pp) {
        const {
          clientWidth: op,
          clientHeight: gp
        } = this.canvas, Zp = performance.now(), Tp = (Zp < this.embersUntil ? this.count(14) : 0) + (Zp < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Tp * pp / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Zp < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Np(this.sprites.rain),
          x: Math.random() * op,
          y: -20,
          rM: 60 * (Math.random() - .5),
          gM: Kp([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Kp([6, 12]),
          size: Kp([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(op, 420),
          y: gp * Kp([.55, .8]),
          rM: 20 * (Math.random() - .5),
          gM: -Kp([30, 70]),
          drag: .6,
          size: Kp([.3, .6]),
          lifeMs: Kp([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var pp;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (pp = this.context) || void 0 === pp || pp.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.Ll), this.canvas.style.visibility = "visible")
      }
      step(pp) {
        const op = pp / 1e3;
        let gp = 0;
        for (const Zp of this.particles)
          if (Zp.ageMs += pp, !(Zp.ageMs >= Zp.lifeMs)) {
            if ("converge" === Zp.motion) {
              const pp = Zp.ageMs / Zp.lifeMs,
                op = pp * pp * pp;
              Zp.x = Zp.fromX + (Zp.toX - Zp.fromX) * op, Zp.y = Zp.fromY + (Zp.toY - Zp.fromY) * op
            } else {
              const pp = Math.pow(1 - Zp.drag, op);
              Zp.rM *= pp, Zp.gM = Zp.gM * pp + Zp.gravity * op, Zp.x += Zp.rM * op, Zp.y += Zp.gM * op, Zp.y > Zp.floorY && Zp.gM > 0 && (Zp.y = Zp.floorY, Zp.gM *= -.35, Zp.rM *= .6, Zp.floorY = 1 / 0)
            }
            Zp.rotation += Zp.spin * op, Zp.flutter += Zp.flutterSpeed * op, this.particles[gp++] = Zp
          } this.particles.length = gp
      }
      draw() {
        const pp = this.context;
        if (pp) {
          pp.setTransform(1, 0, 0, 1, 0, 0), pp.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const op of this.particles) {
            const gp = op.ageMs / op.lifeMs,
              Zp = "converge" === op.motion ? .35 + .65 * gp : Math.min(1, 4 * (1 - gp)),
              Tp = op.size,
              zp = Math.cos(op.rotation) * Tp,
              Op = Math.sin(op.rotation) * Tp,
              Dp = 0 === op.flutterSpeed ? 1 : Math.cos(op.flutter);
            pp.globalAlpha = Zp, pp.globalCompositeOperation = op.additive ? "lighter" : "source-over", pp.setTransform(zp * Dp, Op * Dp, -Op, zp, op.x * this.scale, op.y * this.scale);
            const {
              image: ap
            } = op.sprite;
            pp.drawImage(ap, -ap.width / 2, -ap.height / 2)
          }
          pp.globalAlpha = 1, pp.globalCompositeOperation = "source-over"
        }
      }
    }
    var oo = gp(4166),
      go = gp(2067),
      Zo = gp(2073),
      To = gp(3254);
    var zo = gp(4674);
    const Oo = 5e3;

    function Do(pp) {
      let {
        request: op
      } = pp;
      const {
        t: gp
      } = (0, Op.D)(), {
        userContext: Tp
      } = (0, ip.d)(), {
        gift: dp,
        preview: Sp
      } = op, {
        isTouchScreen: Rp
      } = (0, Dp.m)(["isTouchScreen"]), Fp = function(pp) {
        var op;
        const gp = Gp.g.find((op => op.id === pp));
        return null !== (op = null === gp || void 0 === gp ? void 0 : gp.id) && void 0 !== op ? op : "classic"
      }(dp.wrap), Ap = (kp = dp.gems) >= wp[3] ? 3 : kp >= wp[2] ? 2 : 1;
      var kp;
      const Mp = `${Fp}:t${Ap}`,
        [np] = (0, Zp.useState)((() => function(pp, op) {
          const [gp] = pp.cosmeticPacks;
          let Zp = null;
          if ((0, oo.g)(pp) ? Zp = "rank" : void 0 === gp && pp.premiumCurrency > 0 && (Zp = "gems"), void 0 === gp) return {
            cosmetics: op,
            badge: Zp
          };
          const Tp = (0, go.f)(gp),
            zp = void 0 === Tp ? void 0 : Zo.d[Tp];
          if (void 0 !== zp) return {
            cosmetics: zp.cosmetics,
            badge: Zp
          };
          const Op = {
              ...op
            },
            Dp = new Set;
          for (const ap of (0, To.h)(gp)) {
            const [pp, op] = ap.split("|");
            Dp.has(pp) || (Dp.add(pp), Op[pp] = op)
          }
          return {
            cosmetics: Op,
            badge: Zp
          }
        }(dp.items, {
          ...Tp.getPlayerCosmetics()
        }))),
        [mp, Wp] = (0, Zp.useState)("arrive"),
        [Pp, xp] = (0, Zp.useState)(0),
        [Qp, Ep] = (0, Zp.useState)(!1),
        [hp, tp] = (0, Zp.useState)(!1),
        ep = (0, Zp.useRef)(null),
        fp = (0, Zp.useRef)(null),
        Kp = {
          box: (0, Zp.useRef)(null),
          body: (0, Zp.useRef)(null),
          lid: (0, Zp.useRef)(null),
          seam: (0, Zp.useRef)(null),
          character: (0, Zp.useRef)(null),
          ring: (0, Zp.useRef)(null),
          beam: (0, Zp.useRef)(null),
          flash: (0, Zp.useRef)(null),
          shake: (0, Zp.useRef)(null),
          canvas: (0, Zp.useRef)(null)
        };
      (0, Up.f)("paused"), (0, Zp.useEffect)((() => {
        const pp = setTimeout((() => {
          tp(!0)
        }), Oo);
        return () => {
          clearTimeout(pp)
        }
      }), []), (0, Zp.useEffect)((() => {
        const pp = (0, zo.b)(),
          gp = Kp.canvas.current,
          Zp = gp && !pp ? new po(gp, {
            wrap: Fp,
            tier: Ap,
            phone: Rp
          }) : null,
          Tp = () => {
            null === Zp || void 0 === Zp || Zp.resize()
          };
        window.addEventListener("resize", Tp),
          function(pp) {
            for (const op of ["wobble", "pop", "sparkle", "sting"]) Lp.soundManager.preload(Xp(op, pp))
          }(Ap), Wp("arrive");
        const zp = new cp({
          box: Kp.box.current,
          body: Kp.body.current,
          lid: Kp.lid.current,
          seam: Kp.seam.current,
          character: Kp.character.current,
          ring: Kp.ring.current,
          beam: Kp.beam.current,
          flash: Kp.flash.current,
          shake: Kp.shake.current
        }, {
          tier: Ap,
          timeline: Hp(Ap),
          reducedMotion: pp,
          fx: Zp,
          onPhase: Wp,
          onOpened: () => {
            var pp;
            Sp || ((0, ap.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Mp
            }), null === (pp = op.onOpened) || void 0 === pp || pp.call(op))
          }
        });
        return fp.current = zp, zp.arrive(), () => {
          window.removeEventListener("resize", Tp), zp.dispose(), Zp && (! function(pp) {
            if (pp.frameMs.length < 10) return;
            const op = [...pp.frameMs].sort(((pp, op) => pp - op)),
              gp = {
                frames: op.length,
                medianFps: Math.round(1e3 / Math.max(op[Math.floor(op.length / 2)], 1)),
                p95FrameMs: Math.round(op[Math.floor(.95 * op.length)])
              };
            window.giftOpeningFrames = gp, console.info("[gift-opening] frames", gp)
          }(Zp), Zp.stop())
        }
      }), [Pp]);
      const Np = () => {
          (0, vp.d)(op)
        },
        Do = () => {
          var pp;
          Sp || (0, ap.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Mp}:${mp}`
          }), null === (pp = fp.current) || void 0 === pp || pp.skip()
        },
        ao = Qp || hp,
        Bo = "arrive" === mp || "wait" === mp || "charge" === mp,
        Io = "charge" === mp || "reveal" === mp || "card" === mp || "wait" === mp && ao,
        bo = {
          "--gift-tier": Yp[Ap]
        };
      return (0, rp.jsx)(Ip.c, {
        className: "GiftOpeningScreen",
        close: "done" === mp ? Np : Io ? Do : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, rp.jsxs)("div", {
          className: zp()("GiftOpening", `GiftOpeningTier${Ap}`, `GiftOpeningPhase_${mp}`, {
            GiftOpeningDrawn: Qp
          }),
          style: bo,
          ref: Kp.shake,
          children: [(0, rp.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, rp.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, rp.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, rp.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Kp.beam
            }), (0, rp.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Kp.character,
              children: [(0, rp.jsx)(Zp.Suspense, {
                fallback: null,
                children: (0, rp.jsx)(qp.b, {
                  ref: ep,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: Bo ? null : Bp.c.store.yaw,
                  onReady: () => {
                    var pp, op;
                    null === (pp = ep.current) || void 0 === pp || pp.resetCamera(), null === (op = ep.current) || void 0 === op || op.setAllCosmetics(np.cosmetics)
                  },
                  onDrawn: () => {
                    Ep(!0)
                  }
                })
              }), !Bo && !Qp && (0, rp.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, rp.jsx)(Cp.d, {
                  cosmetics: np.cosmetics
                })
              }), np.badge && (0, rp.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === np.badge ? (0, rp.jsx)(jp.e, {}) : (0, rp.jsx)(bp.e, {
                  name: "bolt"
                })
              })]
            }), (0, rp.jsx)(Vp, {
              wrap: Fp,
              className: zp()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === mp
              }),
              rootRef: Kp.box,
              bodyRef: Kp.body,
              lidRef: Kp.lid,
              seamRef: Kp.seam
            }), (0, rp.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Kp.ring
            })]
          }), (0, rp.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Kp.canvas
          }), (0, rp.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Kp.flash
          }), Bo && (0, rp.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, rp.jsx)("div", {
              className: "SmallTextBold",
              children: gp("giftOpening:sentYou", {
                name: dp.senderName
              })
            }), (0, rp.jsx)(sp, {
              gift: dp
            })]
          }), "wait" === mp && ao && (0, rp.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: gp("giftOpening:tapToOpen")
          }), (0, rp.jsx)(yp, {
            gift: dp,
            shown: "card" === mp || "done" === mp
          }), "done" !== mp && (0, rp.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": gp("giftOpening:tapToOpen"),
            onClick: () => {
              var pp;
              ("wait" !== mp || ao) && (null === (pp = fp.current) || void 0 === pp || pp.tap())
            }
          }), Io && (0, rp.jsxs)(lp.f, {
            className: "GiftOpeningSkip",
            onClick: Do,
            children: [gp("giftOpening:skip"), " ", (0, rp.jsx)(bp.e, {
              name: "arrow-right"
            })]
          }), "done" === mp && (0, rp.jsx)(Jp, {
            gift: dp,
            preview: Sp,
            analyticsValue: Mp,
            onReplay: () => {
              xp(Pp + 1)
            },
            onClose: Np
          })]
        })
      })
    }
  },
  38399: (pp, op, gp) => {
    gp.d(op, {
      c: () => zp
    });
    const Zp = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      Tp = {
        ...Zp,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zp = {
        player: Zp,
        store: Tp,
        showcase: {
          ...Tp,
          target: [0, 1.9, 0]
        }
      }
  },
  37643: (pp, op, gp) => {
    gp.d(op, {
      e: () => Tp
    });
    var Zp = gp(3329);

    function Tp(pp) {
      return pp === (0, Zp.g)().iW ? (0, Zp.g)().dW : pp
    }
  },
  37630: (pp, op, gp) => {
    gp.r(op), gp.d(op, {
      soundManager: () => sp,
      soundVolumes: () => Fp
    });
    var Zp = gp(12324),
      Tp = gp(937),
      zp = gp(7501),
      Op = gp(12316),
      Dp = gp(37639),
      ap = gp(37691),
      Bp = gp(37643),
      Ip = gp(455),
      lp = gp.n(Ip),
      bp = gp(3329),
      jp = gp(37686),
      qp = gp(20),
      Cp = gp(18),
      ip = gp(37648),
      Up = gp(37651),
      rp = gp(37653),
      dp = gp(37658),
      Vp = gp(37664),
      vp = gp(37671),
      Sp = gp(37680);
    const Rp = new Set(["note"]),
      Fp = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const Ap = {
      stop: () => Ap,
      fade: () => Ap,
      rate: () => Ap,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Ap,
      setPannerAttr: () => Ap,
      setPosition: () => Ap,
      setMuffle: () => Ap
    };
    class yp {
      constructor(pp, op) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ap.f, this._volumeMultiplier.setMultiplierType("globalVolume", op), this._howl = (0, Dp.countDecodesAs)(new zp.Howl({
          src: [...(0, Zp.u)(pp).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let pp = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const op = this._howl.play(Op.e);
        pp && this._howl.loop(!0, op);
        let gp = 1;
        (0, Op.h)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), op);
        const Zp = {
          stop: () => {
            var pp;
            return null === (pp = this.liveHowl()) || void 0 === pp || pp.stop(op), Zp
          },
          fade: (pp, gp, Tp) => {
            var zp;
            return null === (zp = this.liveHowl()) || void 0 === zp || zp.fade(pp, gp, Tp, op), Zp
          },
          rate: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.rate(pp, op), Zp
          },
          stopsAtOnce: () => this._howl.playing(op) && !this._howl._playLock,
          isAlive: () => {
            const pp = this._howl._soundById(op);
            return !this._loadFailed && !!pp && !pp._ended
          },
          getDurationMs: () => this._howl._soundById(op) ? 1e3 * this._howl.duration(op) / this._howl.rate(op) : 0,
          getVolume: () => gp * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => gp,
          setRelativeVolume: pp => {
            if (pp > 1) throw new Error("Volume should be <= 1");
            gp = Cp.b.get("soundOnFromAd") ? pp : 0;
            const Tp = this.liveHowl();
            return Tp && (0, Op.h)(Tp, Math.min(1, gp * this._volumeMultiplier.getTotalMultipliedVal()), op), Zp
          },
          setPannerAttr: pp => {
            let {
              coneInnerAngle: gp,
              coneOuterAngle: Tp = 360,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            } = pp;
            return this._setPannerAttr({
              id: op,
              coneInnerAngle: gp,
              coneOuterAngle: Tp,
              coneOuterGain: zp,
              distanceModel: Op,
              maxDistance: Dp,
              panningModel: ap,
              refDistance: Bp,
              rolloffFactor: Ip
            }), Zp
          },
          setPosition: pp => {
            var gp;
            return null === (gp = this.liveHowl()) || void 0 === gp || gp.pos(pp[2], pp[1], pp[0], op), Zp
          },
          setMuffle: pp => {
            const gp = this.liveHowl();
            return gp && (0, Sp.e)(gp, op, pp), Zp
          }
        };
        return Zp
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Op.l)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(pp) {
        this._volumeMultiplier.setMultiplierType("globalVolume", pp), this._howl.volume(pp)
      }
      _setPannerAttr(pp) {
        let {
          id: op,
          coneInnerAngle: gp = 360,
          coneOuterAngle: Zp = 360,
          coneOuterGain: Tp = 0,
          distanceModel: zp = "inverse",
          maxDistance: Op = 1e3,
          panningModel: Dp = "HRTF",
          refDistance: ap = jp.g,
          rolloffFactor: Bp = 1
        } = pp;
        const Ip = this.liveHowl();
        if (null === Ip) return;
        Ip.pannerAttr({
          coneOuterAngle: Zp
        }, op);
        const lp = {
          coneInnerAngle: gp,
          coneOuterAngle: Zp,
          coneOuterGain: Tp,
          distanceModel: zp,
          maxDistance: Op,
          panningModel: Dp,
          refDistance: ap,
          rolloffFactor: Bp
        };
        Ip.pannerAttr(lp, op)
      }
    }
    const sp = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new ip.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, qp.e.subscribe("appManagerUpdated|soundVolume", (pp => {
          const op = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const gp of op) gp.setGlobalVolume(pp)
        }))
      }
      play(pp, op) {
        var gp;
        let zp, Op = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (gp = (0, bp.g)()) || void 0 === gp ? void 0 : gp.dW,
          Dp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : jp.e,
          ap = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : jp.g,
          Ip = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var qp;
        (0, bp.g)() ? zp = !!Array.isArray(Op) || (0, Bp.e)(Op) !== (null === (qp = (0, bp.g)()) || void 0 === qp ? void 0 : qp.dW): zp = !1;
        const Cp = (0, Zp.j)(pp),
          Up = this.loadSound(zp ? this.spatialSounds : this.stereoSounds, pp);
        if (!zp) {
          const pp = Up.play(Ip);
          return pp.setRelativeVolume(op), pp
        }
        const rp = (0, bp.g)(),
          dp = Array.isArray(Op) ? Op : rp.iJ.kS(Op),
          Vp = rp.iJ.kS(rp.dW);
        if (!dp || lp().sqrDist(dp, Vp) > Dp * Dp) return Ap;
        let Sp;
        if (!Ip) {
          if (!this.spatialVoices.admit({
              group: Rp.has(Cp) ? null : (0, ip.i)(pp),
              loudness: (0, ip.f)(op, lp().Wa(dp, Vp), ap),
              startMs: performance.now(),
              getDurationMs: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.getDurationMs()) && void 0 !== pp ? pp : 0
              },
              isAlive: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.isAlive()) && void 0 !== pp && pp
              },
              canStop: () => {
                var pp, op;
                return null !== (pp = null === (op = Sp) || void 0 === op ? void 0 : op.stopsAtOnce()) && void 0 !== pp && pp
              },
              stop: () => {
                var pp;
                null === (pp = Sp) || void 0 === pp || pp.stop()
              }
            })) return Ap
        }
        return Sp = Up.play(Ip), Sp.setRelativeVolume(op), Sp.setPannerAttr({
          refDistance: ap
        }), Sp.setPosition([dp[0], dp[1] + Tp.e.Hb * Tp.e.playerEyeToHeightRatio, dp[2]]), !Ip && (0, vp.l)() && (0, vp.i)(Cp, pp, dp[0] - Vp[0], dp[2] - Vp[2]), Sp
      }
      preload(pp) {
        const op = (0, Zp.n)(pp) ? [pp] : (0, Zp.w)(pp);
        if (0 === op.length) throw new Error(`Invalid sound name ${pp} (no sound has it or starts with it)`);
        for (const gp of op) this.loadSound(this.stereoSounds, gp)
      }
      preloadAtIdle(pp) {
        let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : dp.d;
        const gp = pp.filter((pp => !this.idlePreloads.has(pp)));
        for (const Tp of gp) this.idlePreloads.add(Tp);
        const Zp = this.idlePreloadGeneration;
        (0, rp.c)(gp, {
          ...op,
          Qo: () => Zp !== this.idlePreloadGeneration,
          fetchFile: pp => {
            this.idlePreloads.delete(pp);
            try {
              return this.preload(pp), Promise.resolve()
            } catch (op) {
              return Promise.reject(op)
            }
          }
        })
      }
      loadSound(pp, op) {
        const gp = pp[op];
        if (gp) return gp;
        const Tp = this.makeSound(pp, op);
        for (const Op of null !== (zp = (0, Zp.r)(op)) && void 0 !== zp ? zp : []) {
          var zp;
          pp[Op] || this.makeSound(pp, Op)
        }
        return Tp
      }
      makeSound(pp, op) {
        (0, dp.g)(op);
        const gp = new yp(op, Cp.b.get("soundVolume"));
        return pp[op] = gp, gp
      }
      freeSoundsAfterGame() {
        (0, Vp.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const pp of [this.stereoSounds, this.spatialSounds])
          for (const [op, gp] of Object.entries(pp)) !Up.b.has((0, Zp.j)(op)) && gp.loaded() && (gp.unloadOnceIdle(), delete pp[op])
      }
    }
  }
};
Object.freeze(modules);
for (const pp in modules) Object.freeze(modules[pp]);