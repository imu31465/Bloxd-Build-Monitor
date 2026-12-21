export const id = 279;
export const ids = [278, 279];
export const modules = {
  41876: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      GiftOpening: () => TR
    });
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(21),
      ck = jk(1995),
      yk = jk(4904),
      Uk = jk(6988),
      Ak = jk(1970),
      Ck = jk(1867),
      Ek = jk(4277),
      Gk = jk(4895),
      Lk = jk(4260),
      Dk = jk(1454),
      bk = jk(6115),
      Bk = jk(1413);
    const Ik = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function dk(kk) {
      let {
        wrap: Rk,
        className: jk,
        rootRef: rk,
        bodyRef: Yk,
        lidRef: wk,
        seamRef: Tk
      } = kk;
      const ck = Ik[Rk];
      return (0, Bk.jsxs)("div", {
        className: Qk()("GiftBox", `GiftBoxWrap_${Rk}`, jk),
        ref: rk,
        children: [(0, Bk.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Bk.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Yk,
          children: [(0, Bk.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Bk.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [ck && (0, Bk.jsx)("span", {
                className: "GiftBoxPrint",
                children: ck
              }), "blocks" === Rk && (0, Bk.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Bk.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Bk.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Bk.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Bk.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Bk.jsxs)("div", {
              className: "GiftBoxLid",
              ref: wk,
              children: [(0, Bk.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Bk.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Bk.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Bk.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Bk.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Bk.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Bk.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Bk.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Tk
          })]
        })]
      })
    }
    var lk = jk(6787),
      Sk = jk(5067),
      qk = jk(4070);

    function nk(kk, Rk) {
      const [jk] = Rk.cosmeticPacks;
      return void 0 !== jk ? (0, qk.e)(jk) : Rk.superDays > 0 ? kk("paymentHistory:superRankDays", {
        count: Rk.superDays
      }) : Rk.hyperDays > 0 ? kk("paymentHistory:hyperRankDays", {
        count: Rk.hyperDays
      }) : void 0 !== Rk.seasonPassLevel ? kk("paymentHistory:seasonPassLevel", {
        level: Rk.seasonPassLevel
      }) : kk("paymentHistory:premiumCurrency", {
        count: Rk.premiumCurrency
      })
    }

    function Kk(kk) {
      var Rk, jk;
      const {
        t: rk
      } = (0, wk.D)(), Yk = (0, Sk.e)(null !== (Rk = kk.message) && void 0 !== Rk ? Rk : "");
      return null === Yk ? null : rk(Yk.key, {
        name: kk.recipientName,
        tier: null !== (jk = kk.tierLabel) && void 0 !== jk ? jk : ""
      })
    }

    function ak(kk) {
      let {
        gift: Rk,
        shown: jk
      } = kk;
      const {
        t: rk
      } = (0, wk.D)(), Yk = Kk(Rk);
      return (0, Bk.jsxs)("div", {
        className: Qk()("GiftOpeningCard", {
          GiftOpeningCardShown: jk
        }),
        children: [(0, Bk.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: nk(rk, Rk.items)
        }), null !== Yk && (0, Bk.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Yk
        }), (0, Bk.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: Rk.senderName
        })]
      })
    }

    function pk(kk) {
      let {
        gift: Rk
      } = kk;
      const jk = Kk(Rk);
      return null === jk ? null : (0, Bk.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${jk}"`
      })
    }

    function zk(kk) {
      let {
        gift: Rk,
        preview: jk,
        analyticsValue: rk,
        onReplay: Yk,
        onClose: Qk
      } = kk;
      const {
        t: yk
      } = (0, wk.D)(), {
        gameState: Uk
      } = (0, Tk.p)(["gameState"]), Ek = !jk && Rk.items.cosmeticPacks.length > 0 && !(0, Tk.f)(Uk);
      return (0, Bk.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [jk && (0, Bk.jsxs)(Ak.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Yk,
          children: [(0, Bk.jsx)(Ck.e, {
            name: "rotate-right"
          }), " ", yk("giftOpening:replay")]
        }), Ek && (0, Bk.jsx)(Ak.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, ck.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: rk
            }), (0, qk.j)(), Qk()
          },
          children: yk("general:customize")
        }), (0, Bk.jsx)(Ak.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Ek,
          touchPressOn: "pointerup",
          onClick: Qk,
          children: yk(jk ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Fk = jk(38685);
    const Hk = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Zk = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      tk = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Xk(kk, Rk) {
      return "sting" === kk ? Hk[Rk] : Zk[kk]
    }

    function xk(kk, Rk) {
      let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Fk.soundManager.play(Xk(kk, Rk), tk[kk]).rate(Math.pow(2, 2 * jk / 12))
      } catch (rk) {
        console.warn("[gift-opening] a sound failed to play", rk)
      }
    }
    const Jk = "cubic-bezier(0.22, 1, 0.36, 1)";
    class Nk {
      constructor(kk, Rk) {
        this.parts = kk, this.options = Rk, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(kk) {
        this.phase = kk, this.options.onPhase(kk)
      }
      at(kk, Rk) {
        this.timers.push(setTimeout(Rk, kk))
      }
      animate(kk, Rk, jk) {
        this.animations.push(kk.animate(Rk, {
          fill: "forwards",
          ...jk
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: kk,
          reducedMotion: Rk
        } = this.options, jk = Rk ? [{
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
        this.animate(this.parts.body, jk, {
          duration: Rk ? 200 : kk.arriveMs,
          fill: "none"
        }), this.at(Rk ? 200 : kk.arriveMs, (() => {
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
        }), xk("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: kk,
          tier: Rk,
          fx: jk
        } = this.options;
        this.setPhase("charge");
        const rk = kk.wobbles,
          Yk = kk.burstAt,
          Qk = (kk.chargeMs - 80) / rk.length,
          wk = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Yk
          }];
        rk.forEach(((kk, jk) => {
          const rk = 80 + jk * Qk;
          wk.push({
            transform: `rotate(${kk}deg) translateX(${.3*kk}px)`,
            offset: (rk + .3 * Qk) / Yk
          }), wk.push({
            transform: `rotate(${-kk}deg) translateX(${.3*-kk}px)`,
            offset: (rk + .75 * Qk) / Yk
          }), this.at(rk, (() => {
            xk("wobble", Rk, jk)
          }))
        })), wk.push({
          transform: "rotate(0deg)",
          offset: kk.chargeMs / Yk
        }), wk.push({
          transform: "scale(1.12, 0.84)",
          offset: (kk.chargeMs + 40) / Yk
        }), wk.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, wk, {
          duration: Yk
        });
        const Tk = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        rk.forEach(((kk, Rk) => {
          const jk = (Rk + 1) / (rk.length + .5);
          Tk.push({
            opacity: jk,
            transform: `translate(-50%, -50%) scale(${.7+.5*jk})`,
            offset: (80 + (Rk + 1) * Qk) / Yk
          })
        })), Tk.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Tk, {
          duration: Yk,
          easing: "linear"
        });
        const ck = this.parts.box.querySelector(".GiftBoxCracks");
        ck && this.animate(ck, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Yk,
          easing: "steps(3, end)"
        });
        const {
          x: yk,
          y: Uk
        } = this.boxCentre();
        null === jk || void 0 === jk || jk.charge(yk, Uk, kk.chargeMs), this.at(Yk, (() => {
          this.burst(Yk)
        }))
      }
      boxCentre() {
        const kk = this.parts.box.getBoundingClientRect();
        return {
          x: kk.left + kk.width / 2,
          y: kk.top + .45 * kk.height,
          floorY: kk.bottom
        }
      }
      burst(kk) {
        const {
          timeline: Rk,
          tier: jk,
          fx: rk
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Yk = Rk => Math.max(0, Rk - kk),
          Qk = {
            duration: 620,
            easing: Jk
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Qk);
        for (const yk of this.parts.lid.querySelectorAll(":scope > *")) this.animate(yk, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Qk);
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
            easing: Jk
          }), Rk.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Rk.flashAlpha,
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
            easing: Jk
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
            easing: Jk
          }), Rk.kickPx > 0) {
          const kk = Rk.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${kk}px, ${-kk}px)`
          }, {
            transform: `translate(${.7*-kk}px, ${.5*kk}px)`
          }, {
            transform: `translate(${.4*kk}px, ${.3*kk}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        xk("pop", jk), xk("sparkle", jk, 2);
        const {
          x: wk,
          y: Tk,
          floorY: ck
        } = this.boxCentre();
        null === rk || void 0 === rk || rk.burst(wk, Tk, Rk.burstParticles, ck), this.at(Yk(Rk.revealAt), (() => {
          this.reveal()
        })), this.at(Yk(Rk.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Yk(Rk.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: kk,
          tier: Rk,
          fx: jk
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
          easing: Jk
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
        }), xk("sting", Rk), null === jk || void 0 === jk || jk.linger(this.boxCentre().x, kk.buttonsAt - kk.revealAt + 1500, kk.rain)
      }
      skip() {
        var kk;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (kk = this.options.fx) || void 0 === kk || kk.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const kk of this.animations) kk.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const kk of this.timers) clearTimeout(kk);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var vk = jk(5073);
    const fk = {
      2: 500,
      3: 1200
    };
    const ik = {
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

    function Vk(kk) {
      const Rk = ik[kk];
      return {
        ...Rk,
        burstAt: Rk.chargeMs + Rk.hitStopMs
      }
    }
    const sk = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function uk(kk, Rk, jk) {
      const rk = document.createElement("canvas"),
        Yk = Math.ceil(kk * Rk);
      rk.width = Yk, rk.height = Yk;
      const Qk = rk.getContext("2d");
      return Qk && jk(Qk, Yk), {
        image: rk
      }
    }

    function Pk(kk, Rk) {
      return uk(16, Rk, ((Rk, jk) => {
        Rk.fillStyle = kk, Rk.fillRect(.3 * jk, 0, .4 * jk, jk)
      }))
    }

    function mk(kk, Rk, jk) {
      return uk(14, jk, ((jk, rk) => {
        jk.fillStyle = Rk, jk.fillRect(0, 0, rk, rk), jk.fillStyle = kk, jk.fillRect(0, 0, rk, .35 * rk)
      }))
    }

    function hk(kk, Rk) {
      return uk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Rk, ((Rk, jk) => {
        const rk = jk / 2;
        Rk.fillStyle = kk, Rk.beginPath();
        for (let kk = 0; kk < 10; kk++) {
          const jk = kk % 2 === 0 ? rk : .45 * rk,
            Yk = -Math.PI / 2 + kk * Math.PI / 5;
          Rk.lineTo(rk + Math.cos(Yk) * jk, rk + Math.sin(Yk) * jk)
        }
        Rk.closePath(), Rk.fill()
      }))
    }

    function gk(kk, Rk) {
      return uk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Rk, ((Rk, jk) => {
        const rk = Rk.createRadialGradient(jk / 2, jk / 2, 0, jk / 2, jk / 2, jk / 2);
        rk.addColorStop(0, "rgba(255,255,255,1)"), rk.addColorStop(.25, kk), rk.addColorStop(1, "rgba(0,0,0,0)"), Rk.fillStyle = rk, Rk.fillRect(0, 0, jk, jk)
      }))
    }
    const ek = {
      classic: kk => [Pk("#e63946", kk), Pk("#ffffff", kk), Pk("#ffd166", kk), Pk("#2a9d8f", kk), hk("#ffd166", kk, 14)],
      blocks: kk => [mk("#6abe30", "#8a5a33", kk), mk("#8a5a33", "#6d4426", kk), mk("#9da3a6", "#7b8083", kk), mk("#7ff3f0", "#3fb7c0", kk)],
      sweater: kk => [gk("#ffffff", kk, 18), gk("#dff3ff", kk, 12), hk("#ffffff", kk, 12)],
      festive: kk => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Rk => function(kk, Rk) {
        return uk(26, Rk, ((Rk, jk) => {
          Rk.font = `${Math.round(.8*jk)}px sans-serif`, Rk.textAlign = "center", Rk.textBaseline = "middle", Rk.fillText(kk, jk / 2, jk / 2 + .05 * jk)
        }))
      }(Rk, kk)))
    };
    const Wk = {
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

    function Ok(kk) {
      let [Rk, jk] = kk;
      return Rk + Math.random() * (jk - Rk)
    }

    function Mk(kk) {
      return kk[Math.floor(Math.random() * kk.length)]
    }
    class kR {
      constructor(kk, Rk) {
        var jk, rk, Yk;
        this.canvas = kk, this.options = Rk, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.vA = kk => {
          const Rk = Math.min(kk - this.lastAt, 50);
          this.lastAt = kk, this.spawnLingering(Rk), this.step(Rk), this.draw();
          const jk = kk < this.embersUntil || kk < this.rainUntil;
          this.frame = this.particles.length > 0 || jk ? requestAnimationFrame(this.vA) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = kk.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Rk.phone ? 1.5 : 2), this.sprites = (jk = Rk.wrap, rk = sk[Rk.tier], Yk = this.scale, {
          burst: ek[jk](Yk),
          spark: gk(rk, Yk),
          rain: [hk("#ffc83d", Yk, 16), Pk("#ffc83d", Yk), Pk("#fff1b8", Yk)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: kk,
          clientHeight: Rk
        } = this.canvas;
        this.canvas.width = Math.round(kk * this.scale), this.canvas.height = Math.round(Rk * this.scale)
      }
      count(kk) {
        return Math.round(this.options.phone ? kk / 2 : kk)
      }
      add(kk) {
        this.particles.push({
          motion: "fall",
          Bx: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: kk.x,
          fromY: kk.y,
          toX: kk.x,
          toY: kk.y,
          floorY: 1 / 0,
          additive: !1,
          ...kk,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(kk, Rk, jk) {
        for (let rk = 0; rk < this.count(18 + 8 * this.options.tier); rk++) {
          const rk = Math.random() * Math.PI * 2,
            Yk = Ok([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: kk,
            y: Rk,
            fromX: kk + Math.cos(rk) * Yk,
            fromY: Rk + Math.sin(rk) * Yk,
            size: Ok([.5, 1]),
            lifeMs: jk * Ok([.55, 1]),
            additive: !0
          })
        }
      }
      burst(kk, Rk, jk, rk) {
        const Yk = Wk[this.options.wrap];
        for (let Qk = 0; Qk < this.count(jk); Qk++) {
          const jk = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Qk = Ok(Yk.speed);
          this.add({
            sprite: Mk(this.sprites.burst),
            x: kk + 30 * (Math.random() - .5),
            y: Rk,
            Bx: Math.cos(jk) * Qk,
            vy: Math.sin(jk) * Qk,
            gravity: Yk.gravity,
            drag: Yk.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Yk.flutter ? Ok([8, 16]) : 0,
            size: Ok([.7, 1.15]),
            lifeMs: Ok(Yk.lifeMs),
            floorY: Yk.bounce ? rk : 1 / 0
          })
        }
        for (let Qk = 0; Qk < this.count(16 + 8 * this.options.tier); Qk++) {
          const jk = Math.random() * Math.PI * 2,
            rk = Ok([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: kk,
            y: Rk,
            Bx: Math.cos(jk) * rk,
            vy: Math.sin(jk) * rk,
            gravity: 200,
            drag: .05,
            size: Ok([.4, .9]),
            lifeMs: Ok([350, 700]),
            additive: !0
          })
        }
      }
      linger(kk, Rk, jk) {
        const rk = performance.now();
        this.embersX = kk, this.embersUntil = rk + Rk, this.rainUntil = jk ? rk + Math.min(Rk, 1800) : 0, this.wake()
      }
      spawnLingering(kk) {
        const {
          clientWidth: Rk,
          clientHeight: jk
        } = this.canvas, rk = performance.now(), Yk = (rk < this.embersUntil ? this.count(14) : 0) + (rk < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Yk * kk / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, rk < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Mk(this.sprites.rain),
          x: Math.random() * Rk,
          y: -20,
          Bx: 60 * (Math.random() - .5),
          vy: Ok([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Ok([6, 12]),
          size: Ok([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Rk, 420),
          y: jk * Ok([.55, .8]),
          Bx: 20 * (Math.random() - .5),
          vy: -Ok([30, 70]),
          drag: .6,
          size: Ok([.3, .6]),
          lifeMs: Ok([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var kk;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (kk = this.context) || void 0 === kk || kk.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.vA), this.canvas.style.visibility = "visible")
      }
      step(kk) {
        const Rk = kk / 1e3;
        let jk = 0;
        for (const rk of this.particles)
          if (rk.ageMs += kk, !(rk.ageMs >= rk.lifeMs)) {
            if ("converge" === rk.motion) {
              const kk = rk.ageMs / rk.lifeMs,
                Rk = kk * kk * kk;
              rk.x = rk.fromX + (rk.toX - rk.fromX) * Rk, rk.y = rk.fromY + (rk.toY - rk.fromY) * Rk
            } else {
              const kk = Math.pow(1 - rk.drag, Rk);
              rk.Bx *= kk, rk.vy = rk.vy * kk + rk.gravity * Rk, rk.x += rk.Bx * Rk, rk.y += rk.vy * Rk, rk.y > rk.floorY && rk.vy > 0 && (rk.y = rk.floorY, rk.vy *= -.35, rk.Bx *= .6, rk.floorY = 1 / 0)
            }
            rk.rotation += rk.spin * Rk, rk.flutter += rk.flutterSpeed * Rk, this.particles[jk++] = rk
          } this.particles.length = jk
      }
      draw() {
        const kk = this.context;
        if (kk) {
          kk.setTransform(1, 0, 0, 1, 0, 0), kk.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Rk of this.particles) {
            const jk = Rk.ageMs / Rk.lifeMs,
              rk = "converge" === Rk.motion ? .35 + .65 * jk : Math.min(1, 4 * (1 - jk)),
              Yk = Rk.size,
              Qk = Math.cos(Rk.rotation) * Yk,
              wk = Math.sin(Rk.rotation) * Yk,
              Tk = 0 === Rk.flutterSpeed ? 1 : Math.cos(Rk.flutter);
            kk.globalAlpha = rk, kk.globalCompositeOperation = Rk.additive ? "lighter" : "source-over", kk.setTransform(Qk * Tk, wk * Tk, -wk, Qk, Rk.x * this.scale, Rk.y * this.scale);
            const {
              image: ck
            } = Rk.sprite;
            kk.drawImage(ck, -ck.width / 2, -ck.height / 2)
          }
          kk.globalAlpha = 1, kk.globalCompositeOperation = "source-over"
        }
      }
    }
    var RR = jk(4214),
      jR = jk(2080),
      rR = jk(2082),
      YR = jk(3282);
    var QR = jk(4824);
    const wR = 5e3;

    function TR(kk) {
      let {
        request: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)(), {
        userContext: Yk
      } = (0, Dk.d)(), {
        gift: Ik,
        preview: Sk
      } = Rk, {
        isTouchScreen: qk
      } = (0, Tk.p)(["isTouchScreen"]), nk = function(kk) {
        var Rk;
        const jk = vk.h.find((Rk => Rk.id === kk));
        return null !== (Rk = null === jk || void 0 === jk ? void 0 : jk.id) && void 0 !== Rk ? Rk : "classic"
      }(Ik.wrap), Kk = (Hk = Ik.gems) >= fk[3] ? 3 : Hk >= fk[2] ? 2 : 1;
      var Hk;
      const Zk = `${nk}:t${Kk}`,
        [tk] = (0, rk.useState)((() => function(kk, Rk) {
          const [jk] = kk.cosmeticPacks;
          let rk = null;
          if ((0, RR.h)(kk) ? rk = "rank" : void 0 === jk && kk.premiumCurrency > 0 && (rk = "gems"), void 0 === jk) return {
            cosmetics: Rk,
            badge: rk
          };
          const Yk = (0, jR.g)(jk),
            Qk = void 0 === Yk ? void 0 : rR.d[Yk];
          if (void 0 !== Qk) return {
            cosmetics: Qk.cosmetics,
            badge: rk
          };
          const wk = {
              ...Rk
            },
            Tk = new Set;
          for (const ck of (0, YR.i)(jk)) {
            const [kk, Rk] = ck.split("|");
            Tk.has(kk) || (Tk.add(kk), wk[kk] = Rk)
          }
          return {
            cosmetics: wk,
            badge: rk
          }
        }(Ik.items, {
          ...Yk.getPlayerCosmetics()
        }))),
        [xk, Jk] = (0, rk.useState)("arrive"),
        [ik, uk] = (0, rk.useState)(0),
        [Pk, mk] = (0, rk.useState)(!1),
        [hk, gk] = (0, rk.useState)(!1),
        [ek, Wk] = (0, rk.useState)(!1),
        Ok = (0, rk.useRef)(null),
        Mk = (0, rk.useRef)(null),
        TR = {
          box: (0, rk.useRef)(null),
          body: (0, rk.useRef)(null),
          lid: (0, rk.useRef)(null),
          seam: (0, rk.useRef)(null),
          character: (0, rk.useRef)(null),
          ring: (0, rk.useRef)(null),
          beam: (0, rk.useRef)(null),
          flash: (0, rk.useRef)(null),
          shake: (0, rk.useRef)(null),
          canvas: (0, rk.useRef)(null)
        };
      (0, bk.g)("paused"), (0, rk.useEffect)((() => {
        const kk = setTimeout((() => {
          Wk(!0)
        }), wR);
        return () => {
          clearTimeout(kk)
        }
      }), []), (0, rk.useEffect)((() => {
        const kk = (0, QR.b)(),
          jk = TR.canvas.current,
          rk = jk && !kk ? new kR(jk, {
            wrap: nk,
            tier: Kk,
            phone: qk
          }) : null,
          Yk = () => {
            null === rk || void 0 === rk || rk.resize()
          };
        window.addEventListener("resize", Yk),
          function(kk) {
            for (const Rk of ["wobble", "pop", "sparkle", "sting"]) Fk.soundManager.preload(Xk(Rk, kk))
          }(Kk), Jk("arrive");
        const Qk = new Nk({
          box: TR.box.current,
          body: TR.body.current,
          lid: TR.lid.current,
          seam: TR.seam.current,
          character: TR.character.current,
          ring: TR.ring.current,
          beam: TR.beam.current,
          flash: TR.flash.current,
          shake: TR.shake.current
        }, {
          tier: Kk,
          timeline: Vk(Kk),
          reducedMotion: kk,
          fx: rk,
          onPhase: Jk,
          onOpened: () => {
            var kk;
            Sk || ((0, ck.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Zk
            }), null === (kk = Rk.onOpened) || void 0 === kk || kk.call(Rk))
          }
        });
        return Mk.current = Qk, Qk.arrive(), () => {
          window.removeEventListener("resize", Yk), Qk.dispose(), rk && (! function(kk) {
            if (kk.frameMs.length < 10) return;
            const Rk = [...kk.frameMs].sort(((kk, Rk) => kk - Rk)),
              jk = {
                frames: Rk.length,
                medianFps: Math.round(1e3 / Math.max(Rk[Math.floor(Rk.length / 2)], 1)),
                p95FrameMs: Math.round(Rk[Math.floor(.95 * Rk.length)])
              };
            window.giftOpeningFrames = jk, console.info("[gift-opening] frames", jk)
          }(rk), rk.stop())
        }
      }), [ik]);
      const cR = () => {
          (0, lk.d)(Rk)
        },
        yR = () => {
          var kk;
          Sk || (0, ck.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Zk}:${xk}`
          }), null === (kk = Mk.current) || void 0 === kk || kk.skip()
        },
        UR = Pk || ek,
        AR = "arrive" === xk || "wait" === xk || "charge" === xk,
        CR = "charge" === xk || "reveal" === xk || "card" === xk || "wait" === xk && UR,
        ER = {
          "--gift-tier": sk[Kk]
        };
      return (0, Bk.jsx)(Uk.e, {
        className: "GiftOpeningScreen",
        close: "done" === xk ? cR : CR ? yR : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Bk.jsxs)("div", {
          className: Qk()("GiftOpening", `GiftOpeningTier${Kk}`, `GiftOpeningPhase_${xk}`),
          style: ER,
          ref: TR.shake,
          children: [(0, Bk.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Bk.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Bk.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Bk.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: TR.beam
            }), (0, Bk.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: TR.character,
              children: [(0, Bk.jsx)(Gk.d, {
                ref: Ok,
                framing: "store",
                owner: "other",
                turntableFromYaw: AR ? null : yk.e.store.yaw,
                onReady: () => {
                  var kk, Rk;
                  null === (kk = Ok.current) || void 0 === kk || kk.resetCamera(), null === (Rk = Ok.current) || void 0 === Rk || Rk.setAllCosmetics(tk.cosmetics)
                },
                onDrawn: () => {
                  mk(!0)
                },
                onSetupFailed: () => {
                  gk(!0)
                }
              }), !AR && hk && (0, Bk.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Bk.jsx)(Lk.d, {
                  cosmetics: tk.cosmetics
                })
              }), tk.badge && (0, Bk.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === tk.badge ? (0, Bk.jsx)(Ek.h, {}) : (0, Bk.jsx)(Ck.e, {
                  name: "bolt"
                })
              })]
            }), (0, Bk.jsx)(dk, {
              wrap: nk,
              className: Qk()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === xk
              }),
              rootRef: TR.box,
              bodyRef: TR.body,
              lidRef: TR.lid,
              seamRef: TR.seam
            }), (0, Bk.jsx)("div", {
              className: "GiftOpeningRing",
              ref: TR.ring
            })]
          }), (0, Bk.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: TR.canvas
          }), (0, Bk.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: TR.flash
          }), AR && (0, Bk.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Bk.jsx)("div", {
              className: "SmallTextBold",
              children: jk("giftOpening:sentYou", {
                name: Ik.senderName
              })
            }), (0, Bk.jsx)(pk, {
              gift: Ik
            })]
          }), "wait" === xk && UR && (0, Bk.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: jk("giftOpening:tapToOpen")
          }), (0, Bk.jsx)(ak, {
            gift: Ik,
            shown: "card" === xk || "done" === xk
          }), "done" !== xk && (0, Bk.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": jk("giftOpening:tapToOpen"),
            onClick: () => {
              var kk;
              ("wait" !== xk || UR) && (null === (kk = Mk.current) || void 0 === kk || kk.tap())
            }
          }), CR && (0, Bk.jsxs)(Ak.e, {
            className: "GiftOpeningSkip",
            onClick: yR,
            children: [jk("giftOpening:skip"), " ", (0, Bk.jsx)(Ck.e, {
              name: "arrow-right"
            })]
          }), "done" === xk && (0, Bk.jsx)(zk, {
            gift: Ik,
            preview: Sk,
            analyticsValue: Zk,
            onReplay: () => {
              uk(ik + 1)
            },
            onClose: cR
          })]
        })
      })
    }
  },
  38696: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Yk
    });
    var rk = jk(3354);

    function Yk(kk) {
      return kk === (0, rk.g)().kN ? (0, rk.g)().yN : kk
    }
  },
  38685: (kk, Rk, jk) => {
    jk.r(Rk), jk.d(Rk, {
      soundManager: () => zk,
      soundVolumes: () => Kk
    });
    var rk = jk(13244),
      Yk = jk(933),
      Qk = jk(7872),
      wk = jk(13239),
      Tk = jk(38692),
      ck = jk(38761),
      yk = jk(38696),
      Uk = jk(484),
      Ak = jk.n(Uk),
      Ck = jk(3354),
      Ek = jk(38757),
      Gk = jk(29),
      Lk = jk(21),
      Dk = jk(38705),
      bk = jk(38711),
      Bk = jk(38715),
      Ik = jk(38724),
      dk = jk(38730),
      lk = jk(38736),
      Sk = jk(38745),
      qk = jk(38751);
    const nk = new Set(["note"]),
      Kk = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ak = {
      stop: () => ak,
      fade: () => ak,
      rate: () => ak,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ak,
      setPannerAttr: () => ak,
      setPosition: () => ak,
      setMuffle: () => ak
    };
    class pk {
      constructor(kk, Rk) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new ck.g, this._volumeMultiplier.setMultiplierType("globalVolume", Rk), this._howl = (0, Tk.countDecodesAs)(new Qk.Howl({
          src: [...(0, rk.u)(kk).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Rk = this._howl.play(wk.d);
        kk && this._howl.loop(!0, Rk);
        let jk = 1;
        (0, wk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), Rk);
        const rk = {
          stop: () => {
            var kk;
            return null === (kk = this.liveHowl()) || void 0 === kk || kk.stop(Rk), rk
          },
          fade: (kk, jk, Yk) => {
            var Qk;
            return null === (Qk = this.liveHowl()) || void 0 === Qk || Qk.fade(kk, jk, Yk, Rk), rk
          },
          rate: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.rate(kk, Rk), rk
          },
          stopsAtOnce: () => this._howl.playing(Rk) && !this._howl._playLock,
          isAlive: () => {
            const kk = this._howl._soundById(Rk);
            return !this._loadFailed && !!kk && !kk._ended
          },
          getDurationMs: () => this._howl._soundById(Rk) ? 1e3 * this._howl.duration(Rk) / this._howl.rate(Rk) : 0,
          getVolume: () => jk * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => jk,
          setRelativeVolume: kk => {
            if (kk > 1) throw new Error("Volume should be <= 1");
            jk = Lk.c.get("soundOnFromAd") ? kk : 0;
            const Yk = this.liveHowl();
            return Yk && (0, wk.f)(Yk, Math.min(1, jk * this._volumeMultiplier.getTotalMultipliedVal()), Rk), rk
          },
          setPannerAttr: kk => {
            let {
              coneInnerAngle: jk,
              coneOuterAngle: Yk = 360,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            } = kk;
            return this._setPannerAttr({
              id: Rk,
              coneInnerAngle: jk,
              coneOuterAngle: Yk,
              coneOuterGain: Qk,
              distanceModel: wk,
              maxDistance: Tk,
              panningModel: ck,
              refDistance: yk,
              rolloffFactor: Uk
            }), rk
          },
          setPosition: kk => {
            var jk;
            return null === (jk = this.liveHowl()) || void 0 === jk || jk.pos(kk[2], kk[1], kk[0], Rk), rk
          },
          setMuffle: kk => {
            const jk = this.liveHowl();
            return jk && (0, qk.d)(jk, Rk, kk), rk
          }
        };
        return rk
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, wk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
      _setPannerAttr(kk) {
        let {
          id: Rk,
          coneInnerAngle: jk = 360,
          coneOuterAngle: rk = 360,
          coneOuterGain: Yk = 0,
          distanceModel: Qk = "inverse",
          maxDistance: wk = 1e3,
          panningModel: Tk = "HRTF",
          refDistance: ck = Ek.g,
          rolloffFactor: yk = 1
        } = kk;
        const Uk = this.liveHowl();
        if (null === Uk) return;
        Uk.pannerAttr({
          coneOuterAngle: rk
        }, Rk);
        const Ak = {
          coneInnerAngle: jk,
          coneOuterAngle: rk,
          coneOuterGain: Yk,
          distanceModel: Qk,
          maxDistance: wk,
          panningModel: Tk,
          refDistance: ck,
          rolloffFactor: yk
        };
        Uk.pannerAttr(Ak, Rk)
      }
    }
    const zk = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Dk.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.l.subscribe("appManagerUpdated|soundVolume", (kk => {
          const Rk = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const jk of Rk) jk.setGlobalVolume(kk)
        }))
      }
      play(kk, Rk) {
        var jk;
        let Qk, wk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (jk = (0, Ck.g)()) || void 0 === jk ? void 0 : jk.yN,
          Tk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ek.d,
          ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ek.g,
          Uk = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Gk;
        (0, Ck.g)() ? Qk = !!Array.isArray(wk) || (0, yk.e)(wk) !== (null === (Gk = (0, Ck.g)()) || void 0 === Gk ? void 0 : Gk.yN): Qk = !1;
        const Lk = (0, rk.l)(kk),
          bk = this.loadSound(Qk ? this.spatialSounds : this.stereoSounds, kk);
        if (!Qk) {
          const kk = bk.play(Uk);
          return kk.setRelativeVolume(Rk), kk
        }
        const Bk = (0, Ck.g)(),
          Ik = Array.isArray(wk) ? wk : Bk.jH.kS(wk),
          dk = Bk.jH.kS(Bk.yN);
        if (!Ik || Ak().sqrDist(Ik, dk) > Tk * Tk) return ak;
        let lk;
        if (!Uk) {
          if (!this.spatialVoices.admit({
              group: nk.has(Lk) ? null : (0, Dk.d)(kk),
              loudness: (0, Dk.c)(Rk, Ak().MT(Ik, dk), ck),
              startMs: performance.now(),
              getDurationMs: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.getDurationMs()) && void 0 !== kk ? kk : 0
              },
              isAlive: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.isAlive()) && void 0 !== kk && kk
              },
              canStop: () => {
                var kk, Rk;
                return null !== (kk = null === (Rk = lk) || void 0 === Rk ? void 0 : Rk.stopsAtOnce()) && void 0 !== kk && kk
              },
              stop: () => {
                var kk;
                null === (kk = lk) || void 0 === kk || kk.stop()
              }
            })) return ak
        }
        return lk = bk.play(Uk), lk.setRelativeVolume(Rk), lk.setPannerAttr({
          refDistance: ck
        }), lk.setPosition([Ik[0], Ik[1] + Yk.e.yE * Yk.e.playerEyeToHeightRatio, Ik[2]]), !Uk && (0, Sk.h)() && (0, Sk.d)(Lk, kk, Ik[0] - dk[0], Ik[2] - dk[2]), lk
      }
      preload(kk) {
        const Rk = (0, rk.p)(kk) ? [kk] : (0, rk.x)(kk);
        if (0 === Rk.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const jk of Rk) this.loadSound(this.stereoSounds, jk)
      }
      preloadAtIdle(kk) {
        let Rk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ik.f;
        const jk = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Yk of jk) this.idlePreloads.add(Yk);
        const rk = this.idlePreloadGeneration;
        (0, Bk.e)(jk, {
          ...Rk,
          ij: () => rk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (Rk) {
              return Promise.reject(Rk)
            }
          }
        })
      }
      loadSound(kk, Rk) {
        const jk = kk[Rk];
        if (jk) return jk;
        const Yk = this.makeSound(kk, Rk);
        for (const wk of null !== (Qk = (0, rk.r)(Rk)) && void 0 !== Qk ? Qk : []) {
          var Qk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Yk
      }
      makeSound(kk, Rk) {
        (0, dk.b)(Rk);
        const jk = new pk(Rk, Lk.c.get("soundVolume"));
        return kk[Rk] = jk, jk
      }
      freeSoundsAfterGame() {
        (0, lk.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const kk of [this.stereoSounds, this.spatialSounds])
          for (const [Rk, jk] of Object.entries(kk)) !bk.e.has((0, rk.l)(Rk)) && jk.loaded() && (jk.unloadOnceIdle(), delete kk[Rk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);