export const id = 283;
export const ids = [282, 283];
export const modules = {
  42823: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      GiftOpening: () => we
    });
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(21),
      Gk = Ck(2043),
      Vk = Ck(5027),
      Yk = Ck(7714),
      dk = Ck(2007),
      uk = Ck(1917),
      Kk = Ck(4702),
      Qk = Ck(5016),
      Jk = Ck(4689),
      Pk = Ck(1414),
      xk = Ck(6709),
      ck = Ck(1402);
    const Ak = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function yk(kk) {
      let {
        wrap: ek,
        className: Ck,
        rootRef: Xk,
        bodyRef: Sk,
        lidRef: wk,
        seamRef: ik
      } = kk;
      const Gk = Ak[ek];
      return (0, ck.jsxs)("div", {
        className: Tk()("GiftBox", `GiftBoxWrap_${ek}`, Ck),
        ref: Xk,
        children: [(0, ck.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, ck.jsxs)("div", {
          className: "GiftBoxBody",
          ref: Sk,
          children: [(0, ck.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, ck.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [Gk && (0, ck.jsx)("span", {
                className: "GiftBoxPrint",
                children: Gk
              }), "blocks" === ek && (0, ck.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, ck.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, ck.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, ck.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, ck.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, ck.jsxs)("div", {
              className: "GiftBoxLid",
              ref: wk,
              children: [(0, ck.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, ck.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, ck.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, ck.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, ck.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, ck.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, ck.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, ck.jsx)("div", {
            className: "GiftBoxSeam",
            ref: ik
          })]
        })]
      })
    }
    var Uk = Ck(7466),
      Rk = Ck(5689),
      lk = Ck(4274);

    function pk(kk, ek) {
      const [Ck] = ek.cosmeticPacks;
      return void 0 !== Ck ? (0, lk.j)(Ck) : ek.superDays > 0 ? kk("paymentHistory:superRankDays", {
        count: ek.superDays
      }) : ek.hyperDays > 0 ? kk("paymentHistory:hyperRankDays", {
        count: ek.hyperDays
      }) : void 0 !== ek.seasonPassLevel ? kk("paymentHistory:seasonPassLevel", {
        level: ek.seasonPassLevel
      }) : kk("paymentHistory:premiumCurrency", {
        count: ek.premiumCurrency
      })
    }

    function nk(kk) {
      var ek, Ck;
      const {
        t: Xk
      } = (0, wk.D)(), Sk = (0, Rk.f)(null !== (ek = kk.message) && void 0 !== ek ? ek : "");
      return null === Sk ? null : Xk(Sk.key, {
        name: kk.recipientName,
        tier: null !== (Ck = kk.tierLabel) && void 0 !== Ck ? Ck : ""
      })
    }

    function fk(kk) {
      let {
        gift: ek,
        shown: Ck
      } = kk;
      const {
        t: Xk
      } = (0, wk.D)(), Sk = nk(ek);
      return (0, ck.jsxs)("div", {
        className: Tk()("GiftOpeningCard", {
          GiftOpeningCardShown: Ck
        }),
        children: [(0, ck.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: pk(Xk, ek.items)
        }), null !== Sk && (0, ck.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: Sk
        }), (0, ck.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: ek.senderName
        })]
      })
    }

    function Zk(kk) {
      let {
        gift: ek
      } = kk;
      const Ck = nk(ek);
      return null === Ck ? null : (0, ck.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${Ck}"`
      })
    }

    function ak(kk) {
      let {
        gift: ek,
        preview: Ck,
        analyticsValue: Xk,
        onReplay: Sk,
        onClose: Tk
      } = kk;
      const {
        t: Vk
      } = (0, wk.D)(), {
        gameState: Yk
      } = (0, ik.r)(["gameState"]), Kk = !Ck && ek.items.cosmeticPacks.length > 0 && !(0, ik.f)(Yk);
      return (0, ck.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [Ck && (0, ck.jsxs)(dk.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: Sk,
          children: [(0, ck.jsx)(uk.c, {
            name: "rotate-right"
          }), " ", Vk("giftOpening:replay")]
        }), Kk && (0, ck.jsx)(dk.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, Gk.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Xk
            }), (0, lk.t)(), Tk()
          },
          children: Vk("general:customize")
        }), (0, ck.jsx)(dk.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !Kk,
          touchPressOn: "pointerup",
          onClick: Tk,
          children: Vk(Ck ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var qk = Ck(39836);
    const bk = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      rk = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      Mk = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function jk(kk, ek) {
      return "sting" === kk ? bk[ek] : rk[kk]
    }

    function Lk(kk, ek) {
      let Ck = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        qk.soundManager.play(jk(kk, ek), Mk[kk]).rate(Math.pow(2, 2 * Ck / 12))
      } catch (Xk) {
        console.warn("[gift-opening] a sound failed to play", Xk)
      }
    }
    const zk = "cubic-bezier(0.22, 1, 0.36, 1)";
    class hk {
      constructor(kk, ek) {
        this.parts = kk, this.options = ek, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(kk) {
        this.phase = kk, this.options.onPhase(kk)
      }
      at(kk, ek) {
        this.timers.push(setTimeout(ek, kk))
      }
      animate(kk, ek, Ck) {
        this.animations.push(kk.animate(ek, {
          fill: "forwards",
          ...Ck
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: kk,
          reducedMotion: ek
        } = this.options, Ck = ek ? [{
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
        this.animate(this.parts.body, Ck, {
          duration: ek ? 200 : kk.arriveMs,
          fill: "none"
        }), this.at(ek ? 200 : kk.arriveMs, (() => {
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
        }), Lk("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: kk,
          tier: ek,
          fx: Ck
        } = this.options;
        this.setPhase("charge");
        const Xk = kk.wobbles,
          Sk = kk.burstAt,
          Tk = (kk.chargeMs - 80) / Xk.length,
          wk = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / Sk
          }];
        Xk.forEach(((kk, Ck) => {
          const Xk = 80 + Ck * Tk;
          wk.push({
            transform: `rotate(${kk}deg) translateX(${.3*kk}px)`,
            offset: (Xk + .3 * Tk) / Sk
          }), wk.push({
            transform: `rotate(${-kk}deg) translateX(${.3*-kk}px)`,
            offset: (Xk + .75 * Tk) / Sk
          }), this.at(Xk, (() => {
            Lk("wobble", ek, Ck)
          }))
        })), wk.push({
          transform: "rotate(0deg)",
          offset: kk.chargeMs / Sk
        }), wk.push({
          transform: "scale(1.12, 0.84)",
          offset: (kk.chargeMs + 40) / Sk
        }), wk.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, wk, {
          duration: Sk
        });
        const ik = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Xk.forEach(((kk, ek) => {
          const Ck = (ek + 1) / (Xk.length + .5);
          ik.push({
            opacity: Ck,
            transform: `translate(-50%, -50%) scale(${.7+.5*Ck})`,
            offset: (80 + (ek + 1) * Tk) / Sk
          })
        })), ik.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, ik, {
          duration: Sk,
          easing: "linear"
        });
        const Gk = this.parts.box.querySelector(".GiftBoxCracks");
        Gk && this.animate(Gk, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: Sk,
          easing: "steps(3, end)"
        });
        const {
          x: Vk,
          y: Yk
        } = this.boxCentre();
        null === Ck || void 0 === Ck || Ck.charge(Vk, Yk, kk.chargeMs), this.at(Sk, (() => {
          this.burst(Sk)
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
          timeline: ek,
          tier: Ck,
          fx: Xk
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const Sk = ek => Math.max(0, ek - kk),
          Tk = {
            duration: 620,
            easing: zk
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Tk);
        for (const Vk of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Vk, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Tk);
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
            easing: zk
          }), ek.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: ek.flashAlpha,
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
            easing: zk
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
            easing: zk
          }), ek.kickPx > 0) {
          const kk = ek.kickPx;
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
        Lk("pop", Ck), Lk("sparkle", Ck, 2);
        const {
          x: wk,
          y: ik,
          floorY: Gk
        } = this.boxCentre();
        null === Xk || void 0 === Xk || Xk.burst(wk, ik, ek.burstParticles, Gk), this.at(Sk(ek.revealAt), (() => {
          this.reveal()
        })), this.at(Sk(ek.cardAt), (() => {
          this.setPhase("card")
        })), this.at(Sk(ek.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: kk,
          tier: ek,
          fx: Ck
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
          easing: zk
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
        }), Lk("sting", ek), null === Ck || void 0 === Ck || Ck.linger(this.boxCentre().x, kk.buttonsAt - kk.revealAt + 1500, kk.rain)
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
    var Dk = Ck(5696);
    const Ek = {
      2: 500,
      3: 1200
    };
    const sk = {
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

    function Ik(kk) {
      const ek = sk[kk];
      return {
        ...ek,
        burstAt: ek.chargeMs + ek.hitStopMs
      }
    }
    const tk = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Wk(kk, ek, Ck) {
      const Xk = document.createElement("canvas"),
        Sk = Math.ceil(kk * ek);
      Xk.width = Sk, Xk.height = Sk;
      const Tk = Xk.getContext("2d");
      return Tk && Ck(Tk, Sk), {
        image: Xk
      }
    }

    function Hk(kk, ek) {
      return Wk(16, ek, ((ek, Ck) => {
        ek.fillStyle = kk, ek.fillRect(.3 * Ck, 0, .4 * Ck, Ck)
      }))
    }

    function vk(kk, ek, Ck) {
      return Wk(14, Ck, ((Ck, Xk) => {
        Ck.fillStyle = ek, Ck.fillRect(0, 0, Xk, Xk), Ck.fillStyle = kk, Ck.fillRect(0, 0, Xk, .35 * Xk)
      }))
    }

    function mk(kk, ek) {
      return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, ek, ((ek, Ck) => {
        const Xk = Ck / 2;
        ek.fillStyle = kk, ek.beginPath();
        for (let kk = 0; kk < 10; kk++) {
          const Ck = kk % 2 === 0 ? Xk : .45 * Xk,
            Sk = -Math.PI / 2 + kk * Math.PI / 5;
          ek.lineTo(Xk + Math.cos(Sk) * Ck, Xk + Math.sin(Sk) * Ck)
        }
        ek.closePath(), ek.fill()
      }))
    }

    function Ok(kk, ek) {
      return Wk(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, ek, ((ek, Ck) => {
        const Xk = ek.createRadialGradient(Ck / 2, Ck / 2, 0, Ck / 2, Ck / 2, Ck / 2);
        Xk.addColorStop(0, "rgba(255,255,255,1)"), Xk.addColorStop(.25, kk), Xk.addColorStop(1, "rgba(0,0,0,0)"), ek.fillStyle = Xk, ek.fillRect(0, 0, Ck, Ck)
      }))
    }
    const gk = {
      classic: kk => [Hk("#e63946", kk), Hk("#ffffff", kk), Hk("#ffd166", kk), Hk("#2a9d8f", kk), mk("#ffd166", kk, 14)],
      blocks: kk => [vk("#6abe30", "#8a5a33", kk), vk("#8a5a33", "#6d4426", kk), vk("#9da3a6", "#7b8083", kk), vk("#7ff3f0", "#3fb7c0", kk)],
      sweater: kk => [Ok("#ffffff", kk, 18), Ok("#dff3ff", kk, 12), mk("#ffffff", kk, 12)],
      festive: kk => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((ek => function(kk, ek) {
        return Wk(26, ek, ((ek, Ck) => {
          ek.font = `${Math.round(.8*Ck)}px sans-serif`, ek.textAlign = "center", ek.textBaseline = "middle", ek.fillText(kk, Ck / 2, Ck / 2 + .05 * Ck)
        }))
      }(ek, kk)))
    };
    const Nk = {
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

    function Bk(kk) {
      let [ek, Ck] = kk;
      return ek + Math.random() * (Ck - ek)
    }

    function Fk(kk) {
      return kk[Math.floor(Math.random() * kk.length)]
    }
    class ke {
      constructor(kk, ek) {
        var Ck, Xk, Sk;
        this.canvas = kk, this.options = ek, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.pd = kk => {
          const ek = Math.min(kk - this.lastAt, 50);
          this.lastAt = kk, this.spawnLingering(ek), this.step(ek), this.draw();
          const Ck = kk < this.embersUntil || kk < this.rainUntil;
          this.frame = this.particles.length > 0 || Ck ? requestAnimationFrame(this.pd) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = kk.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, ek.phone ? 1.5 : 2), this.sprites = (Ck = ek.wrap, Xk = tk[ek.tier], Sk = this.scale, {
          burst: gk[Ck](Sk),
          spark: Ok(Xk, Sk),
          rain: [mk("#ffc83d", Sk, 16), Hk("#ffc83d", Sk), Hk("#fff1b8", Sk)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: kk,
          clientHeight: ek
        } = this.canvas;
        this.canvas.width = Math.round(kk * this.scale), this.canvas.height = Math.round(ek * this.scale)
      }
      count(kk) {
        return Math.round(this.options.phone ? kk / 2 : kk)
      }
      add(kk) {
        this.particles.push({
          motion: "fall",
          dD: 0,
          iD: 0,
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
      charge(kk, ek, Ck) {
        for (let Xk = 0; Xk < this.count(18 + 8 * this.options.tier); Xk++) {
          const Xk = Math.random() * Math.PI * 2,
            Sk = Bk([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: kk,
            y: ek,
            fromX: kk + Math.cos(Xk) * Sk,
            fromY: ek + Math.sin(Xk) * Sk,
            size: Bk([.5, 1]),
            lifeMs: Ck * Bk([.55, 1]),
            additive: !0
          })
        }
      }
      burst(kk, ek, Ck, Xk) {
        const Sk = Nk[this.options.wrap];
        for (let Tk = 0; Tk < this.count(Ck); Tk++) {
          const Ck = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Tk = Bk(Sk.speed);
          this.add({
            sprite: Fk(this.sprites.burst),
            x: kk + 30 * (Math.random() - .5),
            y: ek,
            dD: Math.cos(Ck) * Tk,
            iD: Math.sin(Ck) * Tk,
            gravity: Sk.gravity,
            drag: Sk.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: Sk.flutter ? Bk([8, 16]) : 0,
            size: Bk([.7, 1.15]),
            lifeMs: Bk(Sk.lifeMs),
            floorY: Sk.bounce ? Xk : 1 / 0
          })
        }
        for (let Tk = 0; Tk < this.count(16 + 8 * this.options.tier); Tk++) {
          const Ck = Math.random() * Math.PI * 2,
            Xk = Bk([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: kk,
            y: ek,
            dD: Math.cos(Ck) * Xk,
            iD: Math.sin(Ck) * Xk,
            gravity: 200,
            drag: .05,
            size: Bk([.4, .9]),
            lifeMs: Bk([350, 700]),
            additive: !0
          })
        }
      }
      linger(kk, ek, Ck) {
        const Xk = performance.now();
        this.embersX = kk, this.embersUntil = Xk + ek, this.rainUntil = Ck ? Xk + Math.min(ek, 1800) : 0, this.wake()
      }
      spawnLingering(kk) {
        const {
          clientWidth: ek,
          clientHeight: Ck
        } = this.canvas, Xk = performance.now(), Sk = (Xk < this.embersUntil ? this.count(14) : 0) + (Xk < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += Sk * kk / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Xk < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: Fk(this.sprites.rain),
          x: Math.random() * ek,
          y: -20,
          dD: 60 * (Math.random() - .5),
          iD: Bk([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Bk([6, 12]),
          size: Bk([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(ek, 420),
          y: Ck * Bk([.55, .8]),
          dD: 20 * (Math.random() - .5),
          iD: -Bk([30, 70]),
          drag: .6,
          size: Bk([.3, .6]),
          lifeMs: Bk([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.pd), this.canvas.style.visibility = "visible")
      }
      step(kk) {
        const ek = kk / 1e3;
        let Ck = 0;
        for (const Xk of this.particles)
          if (Xk.ageMs += kk, !(Xk.ageMs >= Xk.lifeMs)) {
            if ("converge" === Xk.motion) {
              const kk = Xk.ageMs / Xk.lifeMs,
                ek = kk * kk * kk;
              Xk.x = Xk.fromX + (Xk.toX - Xk.fromX) * ek, Xk.y = Xk.fromY + (Xk.toY - Xk.fromY) * ek
            } else {
              const kk = Math.pow(1 - Xk.drag, ek);
              Xk.dD *= kk, Xk.iD = Xk.iD * kk + Xk.gravity * ek, Xk.x += Xk.dD * ek, Xk.y += Xk.iD * ek, Xk.y > Xk.floorY && Xk.iD > 0 && (Xk.y = Xk.floorY, Xk.iD *= -.35, Xk.dD *= .6, Xk.floorY = 1 / 0)
            }
            Xk.rotation += Xk.spin * ek, Xk.flutter += Xk.flutterSpeed * ek, this.particles[Ck++] = Xk
          } this.particles.length = Ck
      }
      draw() {
        const kk = this.context;
        if (kk) {
          kk.setTransform(1, 0, 0, 1, 0, 0), kk.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const ek of this.particles) {
            const Ck = ek.ageMs / ek.lifeMs,
              Xk = "converge" === ek.motion ? .35 + .65 * Ck : Math.min(1, 4 * (1 - Ck)),
              Sk = ek.size,
              Tk = Math.cos(ek.rotation) * Sk,
              wk = Math.sin(ek.rotation) * Sk,
              ik = 0 === ek.flutterSpeed ? 1 : Math.cos(ek.flutter);
            kk.globalAlpha = Xk, kk.globalCompositeOperation = ek.additive ? "lighter" : "source-over", kk.setTransform(Tk * ik, wk * ik, -wk, Tk, ek.x * this.scale, ek.y * this.scale);
            const {
              image: Gk
            } = ek.sprite;
            kk.drawImage(Gk, -Gk.width / 2, -Gk.height / 2)
          }
          kk.globalAlpha = 1, kk.globalCompositeOperation = "source-over"
        }
      }
    }
    var ee = Ck(4646),
      Ce = Ck(2114),
      Xe = Ck(2116),
      Se = Ck(3495);
    var oe = Ck(5044);
    const Te = 5e3;

    function we(kk) {
      let {
        request: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)(), {
        userContext: Sk
      } = (0, Pk.b)(), {
        gift: Ak,
        preview: Rk
      } = ek, {
        isTouchScreen: lk
      } = (0, ik.r)(["isTouchScreen"]), pk = function(kk) {
        var ek;
        const Ck = Dk.g.find((ek => ek.id === kk));
        return null !== (ek = null === Ck || void 0 === Ck ? void 0 : Ck.id) && void 0 !== ek ? ek : "classic"
      }(Ak.wrap), nk = (bk = Ak.gems) >= Ek[3] ? 3 : bk >= Ek[2] ? 2 : 1;
      var bk;
      const rk = `${pk}:t${nk}`,
        [Mk] = (0, Xk.useState)((() => function(kk, ek) {
          const [Ck] = kk.cosmeticPacks;
          let Xk = null;
          if ((0, ee.h)(kk) ? Xk = "rank" : void 0 === Ck && kk.premiumCurrency > 0 && (Xk = "gems"), void 0 === Ck) return {
            cosmetics: ek,
            badge: Xk
          };
          const Sk = (0, Ce.e)(Ck),
            Tk = void 0 === Sk ? void 0 : Xe.b[Sk];
          if (void 0 !== Tk) return {
            cosmetics: Tk.cosmetics,
            badge: Xk
          };
          const wk = {
              ...ek
            },
            ik = new Set;
          for (const Gk of (0, Se.j)(Ck)) {
            const [kk, ek] = Gk.split("|");
            ik.has(kk) || (ik.add(kk), wk[kk] = ek)
          }
          return {
            cosmetics: wk,
            badge: Xk
          }
        }(Ak.items, {
          ...Sk.getPlayerCosmetics()
        }))),
        [Lk, zk] = (0, Xk.useState)("arrive"),
        [sk, Wk] = (0, Xk.useState)(0),
        [Hk, vk] = (0, Xk.useState)(!1),
        [mk, Ok] = (0, Xk.useState)(!1),
        [gk, Nk] = (0, Xk.useState)(!1),
        Bk = (0, Xk.useRef)(null),
        Fk = (0, Xk.useRef)(null),
        we = {
          box: (0, Xk.useRef)(null),
          body: (0, Xk.useRef)(null),
          lid: (0, Xk.useRef)(null),
          seam: (0, Xk.useRef)(null),
          character: (0, Xk.useRef)(null),
          ring: (0, Xk.useRef)(null),
          beam: (0, Xk.useRef)(null),
          flash: (0, Xk.useRef)(null),
          shake: (0, Xk.useRef)(null),
          canvas: (0, Xk.useRef)(null)
        };
      (0, xk.h)("paused"), (0, Xk.useEffect)((() => {
        const kk = setTimeout((() => {
          Nk(!0)
        }), Te);
        return () => {
          clearTimeout(kk)
        }
      }), []), (0, Xk.useEffect)((() => {
        const kk = (0, oe.b)(),
          Ck = we.canvas.current,
          Xk = Ck && !kk ? new ke(Ck, {
            wrap: pk,
            tier: nk,
            phone: lk
          }) : null,
          Sk = () => {
            null === Xk || void 0 === Xk || Xk.resize()
          };
        window.addEventListener("resize", Sk),
          function(kk) {
            for (const ek of ["wobble", "pop", "sparkle", "sting"]) qk.soundManager.preload(jk(ek, kk))
          }(nk), zk("arrive");
        const Tk = new hk({
          box: we.box.current,
          body: we.body.current,
          lid: we.lid.current,
          seam: we.seam.current,
          character: we.character.current,
          ring: we.ring.current,
          beam: we.beam.current,
          flash: we.flash.current,
          shake: we.shake.current
        }, {
          tier: nk,
          timeline: Ik(nk),
          reducedMotion: kk,
          fx: Xk,
          onPhase: zk,
          onOpened: () => {
            var kk;
            Rk || ((0, Gk.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: rk
            }), null === (kk = ek.onOpened) || void 0 === kk || kk.call(ek))
          }
        });
        return Fk.current = Tk, Tk.arrive(), () => {
          window.removeEventListener("resize", Sk), Tk.dispose(), Xk && (! function(kk) {
            if (kk.frameMs.length < 10) return;
            const ek = [...kk.frameMs].sort(((kk, ek) => kk - ek)),
              Ck = {
                frames: ek.length,
                medianFps: Math.round(1e3 / Math.max(ek[Math.floor(ek.length / 2)], 1)),
                p95FrameMs: Math.round(ek[Math.floor(.95 * ek.length)])
              };
            window.giftOpeningFrames = Ck, console.info("[gift-opening] frames", Ck)
          }(Xk), Xk.stop())
        }
      }), [sk]);
      const ie = () => {
          (0, Uk.c)(ek)
        },
        Ge = () => {
          var kk;
          Rk || (0, Gk.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${rk}:${Lk}`
          }), null === (kk = Fk.current) || void 0 === kk || kk.skip()
        },
        Ve = Hk || gk,
        Ye = "arrive" === Lk || "wait" === Lk || "charge" === Lk,
        de = "charge" === Lk || "reveal" === Lk || "card" === Lk || "wait" === Lk && Ve,
        ue = {
          "--gift-tier": tk[nk]
        };
      return (0, ck.jsx)(Yk.e, {
        className: "GiftOpeningScreen",
        close: "done" === Lk ? ie : de ? Ge : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, ck.jsxs)("div", {
          className: Tk()("GiftOpening", `GiftOpeningTier${nk}`, `GiftOpeningPhase_${Lk}`),
          style: ue,
          ref: we.shake,
          children: [(0, ck.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, ck.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, ck.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, ck.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: we.beam
            }), (0, ck.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: we.character,
              children: [(0, ck.jsx)(Qk.e, {
                ref: Bk,
                framing: "store",
                owner: "other",
                turntableFromYaw: Ye ? null : Vk.d.store.yaw,
                onReady: () => {
                  var kk, ek;
                  null === (kk = Bk.current) || void 0 === kk || kk.resetCamera(), null === (ek = Bk.current) || void 0 === ek || ek.setAllCosmetics(Mk.cosmetics)
                },
                onDrawn: () => {
                  vk(!0)
                },
                onSetupFailed: () => {
                  Ok(!0)
                }
              }), !Ye && mk && (0, ck.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, ck.jsx)(Jk.e, {
                  cosmetics: Mk.cosmetics
                })
              }), Mk.badge && (0, ck.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Mk.badge ? (0, ck.jsx)(Kk.f, {}) : (0, ck.jsx)(uk.c, {
                  name: "bolt"
                })
              })]
            }), (0, ck.jsx)(yk, {
              wrap: pk,
              className: Tk()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Lk
              }),
              rootRef: we.box,
              bodyRef: we.body,
              lidRef: we.lid,
              seamRef: we.seam
            }), (0, ck.jsx)("div", {
              className: "GiftOpeningRing",
              ref: we.ring
            })]
          }), (0, ck.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: we.canvas
          }), (0, ck.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: we.flash
          }), Ye && (0, ck.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, ck.jsx)("div", {
              className: "SmallTextBold",
              children: Ck("giftOpening:sentYou", {
                name: Ak.senderName
              })
            }), (0, ck.jsx)(Zk, {
              gift: Ak
            })]
          }), "wait" === Lk && Ve && (0, ck.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: Ck("giftOpening:tapToOpen")
          }), (0, ck.jsx)(fk, {
            gift: Ak,
            shown: "card" === Lk || "done" === Lk
          }), "done" !== Lk && (0, ck.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-click-sound": "off",
            "data-pad-default-focus": !0,
            "aria-label": Ck("giftOpening:tapToOpen"),
            onClick: () => {
              var kk;
              ("wait" !== Lk || Ve) && (null === (kk = Fk.current) || void 0 === kk || kk.tap())
            }
          }), de && (0, ck.jsxs)(dk.g, {
            className: "GiftOpeningSkip",
            onClick: Ge,
            children: [Ck("giftOpening:skip"), " ", (0, ck.jsx)(uk.c, {
              name: "arrow-right"
            })]
          }), "done" === Lk && (0, ck.jsx)(ak, {
            gift: Ak,
            preview: Rk,
            analyticsValue: rk,
            onReplay: () => {
              Wk(sk + 1)
            },
            onClose: ie
          })]
        })
      })
    }
  },
  39836: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      soundManager: () => xk,
      soundVolumes: () => Jk
    });
    var Xk = Ck(14288),
      Sk = Ck(8679),
      Tk = Ck(14273),
      wk = Ck(39839),
      ik = Ck(39850),
      Gk = Ck(26),
      Vk = Ck(21),
      Yk = Ck(39841),
      dk = Ck(14296),
      uk = Ck(14299),
      Kk = Ck(14282),
      Qk = Ck(39844);
    const Jk = {
      gunHeadshot: .96,
      bulletShellBounce: .18,
      firstPersonReload: .24,
      thirdPersonReload: .08,
      gunShot: .4
    };
    class Pk {
      constructor(kk, ek) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new ik.h, this._volumeMultiplier.setMultiplierType("globalVolume", ek), this._howl = (0, wk.countDecodesAs)(new Sk.Howl({
          src: [...(0, Xk.q)(kk).src],
          pool: 15
        }), "sound")
      }
      play() {
        const kk = this._howl.play(Tk.b);
        (0, Tk.f)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), kk);
        const ek = {
          stop: () => {
            var Ck;
            return null === (Ck = this.liveHowl()) || void 0 === Ck || Ck.stop(kk), ek
          },
          fade: (Ck, Xk, Sk) => {
            var Tk;
            return null === (Tk = this.liveHowl()) || void 0 === Tk || Tk.fade(Ck, Xk, Sk, kk), ek
          },
          rate: Ck => {
            var Xk;
            return null === (Xk = this.liveHowl()) || void 0 === Xk || Xk.rate(Ck, kk), ek
          },
          setRelativeVolume: Ck => {
            if (Ck > 1) throw new Error("Volume should be <= 1");
            const Xk = Vk.b.get("soundOnFromAd") ? Ck : 0,
              Sk = this.liveHowl();
            return Sk && (0, Tk.f)(Sk, Math.min(1, Xk * this._volumeMultiplier.getTotalMultipliedVal()), kk), ek
          }
        };
        return ek
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, Tk.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(kk) {
        this._volumeMultiplier.setMultiplierType("globalVolume", kk), this._howl.volume(kk)
      }
    }
    const xk = new class {
      constructor() {
        this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Gk.k.subscribe("appManagerUpdated|soundVolume", (kk => {
          for (const ek of Object.values(this.stereoSounds)) ek.setGlobalVolume(kk)
        }))
      }
      play(kk, ek) {
        const Ck = this.loadSound(this.stereoSounds, kk).play();
        return Ck.setRelativeVolume(ek), Ck
      }
      preload(kk) {
        const ek = (0, Xk.m)(kk) ? [kk] : (0, Xk.r)(kk);
        if (0 === ek.length) throw new Error(`Invalid sound name ${kk} (no sound has it or starts with it)`);
        for (const Ck of ek) this.loadSound(this.stereoSounds, Ck)
      }
      preloadAtIdle(kk) {
        let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uk.h;
        const Ck = kk.filter((kk => !this.idlePreloads.has(kk)));
        for (const Sk of Ck) this.idlePreloads.add(Sk);
        const Xk = this.idlePreloadGeneration;
        (0, dk.c)(Ck, {
          ...ek,
          ik: () => Xk !== this.idlePreloadGeneration,
          fetchFile: kk => {
            this.idlePreloads.delete(kk);
            try {
              return this.preload(kk), Promise.resolve()
            } catch (ek) {
              return Promise.reject(ek)
            }
          }
        })
      }
      loadSound(kk, ek) {
        const Ck = kk[ek];
        if (Ck) return Ck;
        const Sk = this.makeSound(kk, ek);
        for (const wk of null !== (Tk = (0, Xk.n)(ek)) && void 0 !== Tk ? Tk : []) {
          var Tk;
          kk[wk] || this.makeSound(kk, wk)
        }
        return Sk
      }
      makeSound(kk, ek) {
        (0, Kk.h)(ek);
        const Ck = new Pk(ek, Vk.b.get("soundVolume"));
        return kk[ek] = Ck, Ck
      }
      freeSoundsAfterGame() {
        (0, Qk.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const [kk, ek] of Object.entries(this.stereoSounds)) !Yk.c.has((0, Xk.g)(kk)) && ek.loaded() && (ek.unloadOnceIdle(), delete this.stereoSounds[kk])
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);