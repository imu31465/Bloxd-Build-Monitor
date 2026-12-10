export const id = 258;
export const ids = [258];
export const modules = {
  40104: (ff, tf, If) => {
    If.r(tf), If.d(tf, {
      GiftOpening: () => dt
    });
    var bf = If(77),
      ef = If(1293),
      Lf = If.n(ef),
      nf = If(1379),
      Ef = If(22),
      af = If(1799),
      df = If(37471),
      sf = If(6271),
      Df = If(1768),
      zf = If(1686),
      uf = If(3920),
      Xf = If(4458),
      of = If(3914),
      Cf = If(1299),
      wf = If(5433),
      Uf = If(1474);
    const Jf = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function rf(ff) {
      let {
        wrap: tf,
        className: If,
        rootRef: bf,
        bodyRef: ef,
        lidRef: nf,
        seamRef: Ef
      } = ff;
      const af = Jf[tf];
      return (0, Uf.jsxs)("div", {
        className: Lf()("GiftBox", `GiftBoxWrap_${tf}`, If),
        ref: bf,
        children: [(0, Uf.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, Uf.jsxs)("div", {
          className: "GiftBoxBody",
          ref: ef,
          children: [(0, Uf.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, Uf.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [af && (0, Uf.jsx)("span", {
                className: "GiftBoxPrint",
                children: af
              }), "blocks" === tf && (0, Uf.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, Uf.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, Uf.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, Uf.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, Uf.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, Uf.jsxs)("div", {
              className: "GiftBoxLid",
              ref: nf,
              children: [(0, Uf.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, Uf.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, Uf.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, Uf.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, Uf.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, Uf.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, Uf.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, Uf.jsx)("div", {
            className: "GiftBoxSeam",
            ref: Ef
          })]
        })]
      })
    }
    var Tf = If(6085),
      Of = If(4593),
      kf = If(3737);

    function Kf(ff, tf) {
      const [If] = tf.cosmeticPacks;
      return void 0 !== If ? (0, kf.j)(If) : tf.superDays > 0 ? ff("paymentHistory:superRankDays", {
        count: tf.superDays
      }) : tf.hyperDays > 0 ? ff("paymentHistory:hyperRankDays", {
        count: tf.hyperDays
      }) : void 0 !== tf.seasonPassLevel ? ff("paymentHistory:seasonPassLevel", {
        level: tf.seasonPassLevel
      }) : ff("paymentHistory:premiumCurrency", {
        count: tf.premiumCurrency
      })
    }

    function lf(ff) {
      var tf, If;
      const {
        t: bf
      } = (0, nf.B)(), ef = (0, Of.g)(null !== (tf = ff.message) && void 0 !== tf ? tf : "");
      return null === ef ? null : bf(ef.key, {
        name: ff.recipientName,
        tier: null !== (If = ff.tierLabel) && void 0 !== If ? If : ""
      })
    }

    function Bf(ff) {
      let {
        gift: tf,
        shown: If
      } = ff;
      const {
        t: bf
      } = (0, nf.B)(), ef = lf(tf);
      return (0, Uf.jsxs)("div", {
        className: Lf()("GiftOpeningCard", {
          GiftOpeningCardShown: If
        }),
        children: [(0, Uf.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Kf(bf, tf.items)
        }), null !== ef && (0, Uf.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: ef
        }), (0, Uf.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: tf.senderName
        })]
      })
    }

    function Qf(ff) {
      let {
        gift: tf
      } = ff;
      const If = lf(tf);
      return null === If ? null : (0, Uf.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${If}"`
      })
    }

    function Yf(ff) {
      let {
        gift: tf,
        preview: If,
        analyticsValue: bf,
        onReplay: ef,
        onClose: Lf
      } = ff;
      const {
        t: df
      } = (0, nf.B)(), {
        gameState: sf
      } = (0, Ef.m)(["gameState"]), uf = !If && tf.items.cosmeticPacks.length > 0 && !(0, Ef.d)(sf);
      return (0, Uf.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [If && (0, Uf.jsxs)(Df.i, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: ef,
          children: [(0, Uf.jsx)(zf.b, {
            name: "rotate-right"
          }), " ", df("giftOpening:replay")]
        }), uf && (0, Uf.jsx)(Df.i, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, af.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: bf
            }), (0, kf.m)(), Lf()
          },
          children: df("general:customize")
        }), (0, Uf.jsx)(Df.i, {
          className: "GiftOpeningButton",
          padDefaultFocus: !uf,
          touchPressOn: "pointerup",
          onClick: Lf,
          children: df(If ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Af = If(40107);
    const Sf = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Vf = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      jf = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function Rf(ff, tf) {
      return "sting" === ff ? Sf[tf] : Vf[ff]
    }

    function Pf(ff, tf) {
      let If = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Af.c.play(Rf(ff, tf), jf[ff]).rate(Math.pow(2, 2 * If / 12))
      } catch (bf) {
        console.warn("[gift-opening] a sound failed to play", bf)
      }
    }
    const yf = "cubic-bezier(0.22, 1, 0.36, 1)";
    class mf {
      constructor(ff, tf) {
        this.parts = ff, this.options = tf, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ff) {
        this.phase = ff, this.options.onPhase(ff)
      }
      at(ff, tf) {
        this.timers.push(setTimeout(tf, ff))
      }
      animate(ff, tf, If) {
        this.animations.push(ff.animate(tf, {
          fill: "forwards",
          ...If
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ff,
          reducedMotion: tf
        } = this.options, If = tf ? [{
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
        this.animate(this.parts.body, If, {
          duration: tf ? 200 : ff.arriveMs,
          fill: "none"
        }), this.at(tf ? 200 : ff.arriveMs, (() => {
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
        }), Pf("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ff,
          tier: tf,
          fx: If
        } = this.options;
        this.setPhase("charge");
        const bf = ff.wobbles,
          ef = ff.burstAt,
          Lf = (ff.chargeMs - 80) / bf.length,
          nf = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / ef
          }];
        bf.forEach(((ff, If) => {
          const bf = 80 + If * Lf;
          nf.push({
            transform: `rotate(${ff}deg) translateX(${.3*ff}px)`,
            offset: (bf + .3 * Lf) / ef
          }), nf.push({
            transform: `rotate(${-ff}deg) translateX(${.3*-ff}px)`,
            offset: (bf + .75 * Lf) / ef
          }), this.at(bf, (() => {
            Pf("wobble", tf, If)
          }))
        })), nf.push({
          transform: "rotate(0deg)",
          offset: ff.chargeMs / ef
        }), nf.push({
          transform: "scale(1.12, 0.84)",
          offset: (ff.chargeMs + 40) / ef
        }), nf.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, nf, {
          duration: ef
        });
        const Ef = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        bf.forEach(((ff, tf) => {
          const If = (tf + 1) / (bf.length + .5);
          Ef.push({
            opacity: If,
            transform: `translate(-50%, -50%) scale(${.7+.5*If})`,
            offset: (80 + (tf + 1) * Lf) / ef
          })
        })), Ef.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, Ef, {
          duration: ef,
          easing: "linear"
        });
        const af = this.parts.box.querySelector(".GiftBoxCracks");
        af && this.animate(af, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: ef,
          easing: "steps(3, end)"
        });
        const {
          x: df,
          y: sf
        } = this.boxCentre();
        null === If || void 0 === If || If.charge(df, sf, ff.chargeMs), this.at(ef, (() => {
          this.burst(ef)
        }))
      }
      boxCentre() {
        const ff = this.parts.box.getBoundingClientRect();
        return {
          x: ff.left + ff.width / 2,
          y: ff.top + .45 * ff.height,
          floorY: ff.bottom
        }
      }
      burst(ff) {
        const {
          timeline: tf,
          tier: If,
          fx: bf
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const ef = tf => Math.max(0, tf - ff),
          Lf = {
            duration: 620,
            easing: yf
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Lf);
        for (const df of this.parts.lid.querySelectorAll(":scope > *")) this.animate(df, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Lf);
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
            easing: yf
          }), tf.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: tf.flashAlpha,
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
            easing: yf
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
            easing: yf
          }), tf.kickPx > 0) {
          const ff = tf.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ff}px, ${-ff}px)`
          }, {
            transform: `translate(${.7*-ff}px, ${.5*ff}px)`
          }, {
            transform: `translate(${.4*ff}px, ${.3*ff}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Pf("pop", If), Pf("sparkle", If, 2);
        const {
          x: nf,
          y: Ef,
          floorY: af
        } = this.boxCentre();
        null === bf || void 0 === bf || bf.burst(nf, Ef, tf.burstParticles, af), this.at(ef(tf.revealAt), (() => {
          this.reveal()
        })), this.at(ef(tf.cardAt), (() => {
          this.setPhase("card")
        })), this.at(ef(tf.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ff,
          tier: tf,
          fx: If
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
          easing: yf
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
        }), Pf("sting", tf), null === If || void 0 === If || If.linger(this.boxCentre().x, ff.buttonsAt - ff.revealAt + 1500, ff.rain)
      }
      skip() {
        var ff;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ff = this.options.fx) || void 0 === ff || ff.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ff of this.animations) ff.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ff of this.timers) clearTimeout(ff);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var hf = If(4599);
    const vf = {
      2: 500,
      3: 1200
    };
    const Nf = {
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

    function Gf(ff) {
      const tf = Nf[ff];
      return {
        ...tf,
        burstAt: tf.chargeMs + tf.hitStopMs
      }
    }
    const Zf = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function xf(ff, tf, If) {
      const bf = document.createElement("canvas"),
        ef = Math.ceil(ff * tf);
      bf.width = ef, bf.height = ef;
      const Lf = bf.getContext("2d");
      return Lf && If(Lf, ef), {
        image: bf
      }
    }

    function Mf(ff, tf) {
      return xf(16, tf, ((tf, If) => {
        tf.fillStyle = ff, tf.fillRect(.3 * If, 0, .4 * If, If)
      }))
    }

    function Wf(ff, tf, If) {
      return xf(14, If, ((If, bf) => {
        If.fillStyle = tf, If.fillRect(0, 0, bf, bf), If.fillStyle = ff, If.fillRect(0, 0, bf, .35 * bf)
      }))
    }

    function qf(ff, tf) {
      return xf(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, tf, ((tf, If) => {
        const bf = If / 2;
        tf.fillStyle = ff, tf.beginPath();
        for (let ff = 0; ff < 10; ff++) {
          const If = ff % 2 === 0 ? bf : .45 * bf,
            ef = -Math.PI / 2 + ff * Math.PI / 5;
          tf.lineTo(bf + Math.cos(ef) * If, bf + Math.sin(ef) * If)
        }
        tf.closePath(), tf.fill()
      }))
    }

    function gf(ff, tf) {
      return xf(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, tf, ((tf, If) => {
        const bf = tf.createRadialGradient(If / 2, If / 2, 0, If / 2, If / 2, If / 2);
        bf.addColorStop(0, "rgba(255,255,255,1)"), bf.addColorStop(.25, ff), bf.addColorStop(1, "rgba(0,0,0,0)"), tf.fillStyle = bf, tf.fillRect(0, 0, If, If)
      }))
    }
    const pf = {
      classic: ff => [Mf("#e63946", ff), Mf("#ffffff", ff), Mf("#ffd166", ff), Mf("#2a9d8f", ff), qf("#ffd166", ff, 14)],
      blocks: ff => [Wf("#6abe30", "#8a5a33", ff), Wf("#8a5a33", "#6d4426", ff), Wf("#9da3a6", "#7b8083", ff), Wf("#7ff3f0", "#3fb7c0", ff)],
      sweater: ff => [gf("#ffffff", ff, 18), gf("#dff3ff", ff, 12), qf("#ffffff", ff, 12)],
      festive: ff => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((tf => function(ff, tf) {
        return xf(26, tf, ((tf, If) => {
          tf.font = `${Math.round(.8*If)}px sans-serif`, tf.textAlign = "center", tf.textBaseline = "middle", tf.fillText(ff, If / 2, If / 2 + .05 * If)
        }))
      }(tf, ff)))
    };
    const Ff = {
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

    function Hf(ff) {
      let [tf, If] = ff;
      return tf + Math.random() * (If - tf)
    }

    function ft(ff) {
      return ff[Math.floor(Math.random() * ff.length)]
    }
    class tt {
      constructor(ff, tf) {
        var If, bf, ef;
        this.canvas = ff, this.options = tf, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.tD = ff => {
          const tf = Math.min(ff - this.lastAt, 50);
          this.lastAt = ff, this.spawnLingering(tf), this.step(tf), this.draw();
          const If = ff < this.embersUntil || ff < this.rainUntil;
          this.frame = this.particles.length > 0 || If ? requestAnimationFrame(this.tD) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ff.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, tf.phone ? 1.5 : 2), this.sprites = (If = tf.wrap, bf = Zf[tf.tier], ef = this.scale, {
          burst: pf[If](ef),
          spark: gf(bf, ef),
          rain: [qf("#ffc83d", ef, 16), Mf("#ffc83d", ef), Mf("#fff1b8", ef)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ff,
          clientHeight: tf
        } = this.canvas;
        this.canvas.width = Math.round(ff * this.scale), this.canvas.height = Math.round(tf * this.scale)
      }
      count(ff) {
        return Math.round(this.options.phone ? ff / 2 : ff)
      }
      add(ff) {
        this.particles.push({
          motion: "fall",
          tV: 0,
          kS: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ff.x,
          fromY: ff.y,
          toX: ff.x,
          toY: ff.y,
          floorY: 1 / 0,
          additive: !1,
          ...ff,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ff, tf, If) {
        for (let bf = 0; bf < this.count(18 + 8 * this.options.tier); bf++) {
          const bf = Math.random() * Math.PI * 2,
            ef = Hf([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ff,
            y: tf,
            fromX: ff + Math.cos(bf) * ef,
            fromY: tf + Math.sin(bf) * ef,
            size: Hf([.5, 1]),
            lifeMs: If * Hf([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ff, tf, If, bf) {
        const ef = Ff[this.options.wrap];
        for (let Lf = 0; Lf < this.count(If); Lf++) {
          const If = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Lf = Hf(ef.speed);
          this.add({
            sprite: ft(this.sprites.burst),
            x: ff + 30 * (Math.random() - .5),
            y: tf,
            tV: Math.cos(If) * Lf,
            kS: Math.sin(If) * Lf,
            gravity: ef.gravity,
            drag: ef.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: ef.flutter ? Hf([8, 16]) : 0,
            size: Hf([.7, 1.15]),
            lifeMs: Hf(ef.lifeMs),
            floorY: ef.bounce ? bf : 1 / 0
          })
        }
        for (let Lf = 0; Lf < this.count(16 + 8 * this.options.tier); Lf++) {
          const If = Math.random() * Math.PI * 2,
            bf = Hf([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ff,
            y: tf,
            tV: Math.cos(If) * bf,
            kS: Math.sin(If) * bf,
            gravity: 200,
            drag: .05,
            size: Hf([.4, .9]),
            lifeMs: Hf([350, 700]),
            additive: !0
          })
        }
      }
      linger(ff, tf, If) {
        const bf = performance.now();
        this.embersX = ff, this.embersUntil = bf + tf, this.rainUntil = If ? bf + Math.min(tf, 1800) : 0, this.wake()
      }
      spawnLingering(ff) {
        const {
          clientWidth: tf,
          clientHeight: If
        } = this.canvas, bf = performance.now(), ef = (bf < this.embersUntil ? this.count(14) : 0) + (bf < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += ef * ff / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, bf < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: ft(this.sprites.rain),
          x: Math.random() * tf,
          y: -20,
          tV: 60 * (Math.random() - .5),
          kS: Hf([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: Hf([6, 12]),
          size: Hf([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(tf, 420),
          y: If * Hf([.55, .8]),
          tV: 20 * (Math.random() - .5),
          kS: -Hf([30, 70]),
          drag: .6,
          size: Hf([.3, .6]),
          lifeMs: Hf([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ff;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ff = this.context) || void 0 === ff || ff.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.tD), this.canvas.style.visibility = "visible")
      }
      step(ff) {
        const tf = ff / 1e3;
        let If = 0;
        for (const bf of this.particles)
          if (bf.ageMs += ff, !(bf.ageMs >= bf.lifeMs)) {
            if ("converge" === bf.motion) {
              const ff = bf.ageMs / bf.lifeMs,
                tf = ff * ff * ff;
              bf.x = bf.fromX + (bf.toX - bf.fromX) * tf, bf.y = bf.fromY + (bf.toY - bf.fromY) * tf
            } else {
              const ff = Math.pow(1 - bf.drag, tf);
              bf.tV *= ff, bf.kS = bf.kS * ff + bf.gravity * tf, bf.x += bf.tV * tf, bf.y += bf.kS * tf, bf.y > bf.floorY && bf.kS > 0 && (bf.y = bf.floorY, bf.kS *= -.35, bf.tV *= .6, bf.floorY = 1 / 0)
            }
            bf.rotation += bf.spin * tf, bf.flutter += bf.flutterSpeed * tf, this.particles[If++] = bf
          } this.particles.length = If
      }
      draw() {
        const ff = this.context;
        if (ff) {
          ff.setTransform(1, 0, 0, 1, 0, 0), ff.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const tf of this.particles) {
            const If = tf.ageMs / tf.lifeMs,
              bf = "converge" === tf.motion ? .35 + .65 * If : Math.min(1, 4 * (1 - If)),
              ef = tf.size,
              Lf = Math.cos(tf.rotation) * ef,
              nf = Math.sin(tf.rotation) * ef,
              Ef = 0 === tf.flutterSpeed ? 1 : Math.cos(tf.flutter);
            ff.globalAlpha = bf, ff.globalCompositeOperation = tf.additive ? "lighter" : "source-over", ff.setTransform(Lf * Ef, nf * Ef, -nf, Lf, tf.x * this.scale, tf.y * this.scale);
            const {
              image: af
            } = tf.sprite;
            ff.drawImage(af, -af.width / 2, -af.height / 2)
          }
          ff.globalAlpha = 1, ff.globalCompositeOperation = "source-over"
        }
      }
    }
    var It = If(3897),
      bt = If(1894),
      et = If(1903),
      Lt = If(3013);
    var nt = If(4534);
    const Et = 5e3;

    function dt(ff) {
      let {
        request: tf
      } = ff;
      const {
        t: If
      } = (0, nf.B)(), {
        userContext: ef
      } = (0, Cf.c)(), {
        gift: Jf,
        preview: Of
      } = tf, {
        isTouchScreen: kf
      } = (0, Ef.m)(["isTouchScreen"]), Kf = function(ff) {
        var tf;
        const If = hf.k.find((tf => tf.id === ff));
        return null !== (tf = null === If || void 0 === If ? void 0 : If.id) && void 0 !== tf ? tf : "classic"
      }(Jf.wrap), lf = (Sf = Jf.gems) >= vf[3] ? 3 : Sf >= vf[2] ? 2 : 1;
      var Sf;
      const Vf = `${Kf}:t${lf}`,
        [jf] = (0, bf.useState)((() => function(ff, tf) {
          const [If] = ff.cosmeticPacks;
          let bf = null;
          if ((0, It.g)(ff) ? bf = "rank" : void 0 === If && ff.premiumCurrency > 0 && (bf = "gems"), void 0 === If) return {
            cosmetics: tf,
            badge: bf
          };
          const ef = (0, bt.f)(If),
            Lf = void 0 === ef ? void 0 : et.b[ef];
          if (void 0 !== Lf) return {
            cosmetics: Lf.cosmetics,
            badge: bf
          };
          const nf = {
              ...tf
            },
            Ef = new Set;
          for (const af of (0, Lt.k)(If)) {
            const [ff, tf] = af.split("|");
            Ef.has(ff) || (Ef.add(ff), nf[ff] = tf)
          }
          return {
            cosmetics: nf,
            badge: bf
          }
        }(Jf.items, {
          ...ef.getPlayerCosmetics()
        }))),
        [Pf, yf] = (0, bf.useState)("arrive"),
        [Nf, xf] = (0, bf.useState)(0),
        [Mf, Wf] = (0, bf.useState)(!1),
        [qf, gf] = (0, bf.useState)(!1),
        pf = (0, bf.useRef)(null),
        Ff = (0, bf.useRef)(null),
        Hf = {
          box: (0, bf.useRef)(null),
          body: (0, bf.useRef)(null),
          lid: (0, bf.useRef)(null),
          seam: (0, bf.useRef)(null),
          character: (0, bf.useRef)(null),
          ring: (0, bf.useRef)(null),
          beam: (0, bf.useRef)(null),
          flash: (0, bf.useRef)(null),
          shake: (0, bf.useRef)(null),
          canvas: (0, bf.useRef)(null)
        };
      (0, wf.e)("paused"), (0, bf.useEffect)((() => {
        const ff = setTimeout((() => {
          gf(!0)
        }), Et);
        return () => {
          clearTimeout(ff)
        }
      }), []), (0, bf.useEffect)((() => {
        const ff = (0, nt.d)(),
          If = Hf.canvas.current,
          bf = If && !ff ? new tt(If, {
            wrap: Kf,
            tier: lf,
            phone: kf
          }) : null,
          ef = () => {
            null === bf || void 0 === bf || bf.resize()
          };
        window.addEventListener("resize", ef),
          function(ff) {
            for (const tf of ["wobble", "pop", "sparkle", "sting"]) Af.c.preload(Rf(tf, ff))
          }(lf), yf("arrive");
        const Lf = new mf({
          box: Hf.box.current,
          body: Hf.body.current,
          lid: Hf.lid.current,
          seam: Hf.seam.current,
          character: Hf.character.current,
          ring: Hf.ring.current,
          beam: Hf.beam.current,
          flash: Hf.flash.current,
          shake: Hf.shake.current
        }, {
          tier: lf,
          timeline: Gf(lf),
          reducedMotion: ff,
          fx: bf,
          onPhase: yf,
          onOpened: () => {
            var ff;
            Of || ((0, af.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: Vf
            }), null === (ff = tf.onOpened) || void 0 === ff || ff.call(tf))
          }
        });
        return Ff.current = Lf, Lf.arrive(), () => {
          window.removeEventListener("resize", ef), Lf.dispose(), bf && (! function(ff) {
            if (ff.frameMs.length < 10) return;
            const tf = [...ff.frameMs].sort(((ff, tf) => ff - tf)),
              If = {
                frames: tf.length,
                medianFps: Math.round(1e3 / Math.max(tf[Math.floor(tf.length / 2)], 1)),
                p95FrameMs: Math.round(tf[Math.floor(.95 * tf.length)])
              };
            window.giftOpeningFrames = If, console.info("[gift-opening] frames", If)
          }(bf), bf.stop())
        }
      }), [Nf]);
      const ft = () => {
          (0, Tf.b)(tf)
        },
        dt = () => {
          var ff;
          Of || (0, af.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${Vf}:${Pf}`
          }), null === (ff = Ff.current) || void 0 === ff || ff.skip()
        },
        ct = Mf || qf,
        st = "arrive" === Pf || "wait" === Pf || "charge" === Pf,
        Dt = "charge" === Pf || "reveal" === Pf || "card" === Pf || "wait" === Pf && ct,
        zt = {
          "--gift-tier": Zf[lf]
        };
      return (0, Uf.jsx)(sf.e, {
        className: "GiftOpeningScreen",
        close: "done" === Pf ? ft : Dt ? dt : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, Uf.jsxs)("div", {
          className: Lf()("GiftOpening", `GiftOpeningTier${lf}`, `GiftOpeningPhase_${Pf}`, {
            GiftOpeningDrawn: Mf
          }),
          style: zt,
          ref: Hf.shake,
          children: [(0, Uf.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, Uf.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, Uf.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, Uf.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Hf.beam
            }), (0, Uf.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Hf.character,
              children: [(0, Uf.jsx)(bf.Suspense, {
                fallback: null,
                children: (0, Uf.jsx)(Xf.e, {
                  ref: pf,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: st ? null : df.e.store.yaw,
                  onReady: () => {
                    var ff, tf;
                    null === (ff = pf.current) || void 0 === ff || ff.resetCamera(), null === (tf = pf.current) || void 0 === tf || tf.setAllCosmetics(jf.cosmetics)
                  },
                  onDrawn: () => {
                    Wf(!0)
                  }
                })
              }), !st && !Mf && (0, Uf.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, Uf.jsx)(of.b, {
                  cosmetics: jf.cosmetics
                })
              }), jf.badge && (0, Uf.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === jf.badge ? (0, Uf.jsx)(uf.c, {}) : (0, Uf.jsx)(zf.b, {
                  name: "bolt"
                })
              })]
            }), (0, Uf.jsx)(rf, {
              wrap: Kf,
              className: Lf()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Pf
              }),
              rootRef: Hf.box,
              bodyRef: Hf.body,
              lidRef: Hf.lid,
              seamRef: Hf.seam
            }), (0, Uf.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Hf.ring
            })]
          }), (0, Uf.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Hf.canvas
          }), (0, Uf.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Hf.flash
          }), st && (0, Uf.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, Uf.jsx)("div", {
              className: "SmallTextBold",
              children: If("giftOpening:sentYou", {
                name: Jf.senderName
              })
            }), (0, Uf.jsx)(Qf, {
              gift: Jf
            })]
          }), "wait" === Pf && ct && (0, Uf.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: If("giftOpening:tapToOpen")
          }), (0, Uf.jsx)(Bf, {
            gift: Jf,
            shown: "card" === Pf || "done" === Pf
          }), "done" !== Pf && (0, Uf.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": If("giftOpening:tapToOpen"),
            onClick: () => {
              var ff;
              ("wait" !== Pf || ct) && (null === (ff = Ff.current) || void 0 === ff || ff.tap())
            }
          }), Dt && (0, Uf.jsxs)(Df.k, {
            className: "GiftOpeningSkip",
            onClick: dt,
            children: [If("giftOpening:skip"), " ", (0, Uf.jsx)(zf.b, {
              name: "arrow-right"
            })]
          }), "done" === Pf && (0, Uf.jsx)(Yf, {
            gift: Jf,
            preview: Of,
            analyticsValue: Vf,
            onReplay: () => {
              xf(Nf + 1)
            },
            onClose: ft
          })]
        })
      })
    }
  },
  37471: (ff, tf, If) => {
    If.d(tf, {
      e: () => Lf
    });
    const bf = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      ef = {
        ...bf,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Lf = {
        player: bf,
        store: ef,
        showcase: {
          ...ef,
          target: [0, 1.9, 0]
        }
      }
  },
  40130: (ff, tf, If) => {
    If.d(tf, {
      d: () => ef
    });
    var bf = If(3082);

    function ef(ff) {
      return ff === (0, bf.i)().qP ? (0, bf.i)().Iy : ff
    }
  },
  40107: (ff, tf, If) => {
    If.d(tf, {
      c: () => Bf
    });
    var bf = If(40113),
      ef = If(876),
      Lf = If(7033),
      nf = If(40118),
      Ef = If(40122),
      af = If(40183),
      df = If(40130),
      sf = If(459),
      Df = If.n(sf),
      zf = If(3082),
      uf = If(40181),
      Xf = If(28),
      of = If(22),
      Cf = If(40138),
      wf = If(40142),
      Uf = If(40146),
      Jf = If(40153),
      rf = If(40164),
      Tf = If(40167),
      Of = If(40173);
    const kf = new Set(["note"]);
    const Kf = {
      stop: () => Kf,
      fade: () => Kf,
      rate: () => Kf,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Kf,
      setPannerAttr: () => Kf,
      setPosition: () => Kf,
      setMuffle: () => Kf
    };
    class lf {
      constructor(ff) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new af.g, this._howl = (0, Ef.countDecodesAs)(new Lf.Howl({
          src: [...(0, bf.z)(ff).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ff = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const tf = this._howl.play(nf.d);
        ff && this._howl.loop(!0, tf);
        let If = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), tf);
        const bf = {
          stop: () => {
            var ff;
            return null === (ff = this.liveHowl()) || void 0 === ff || ff.stop(tf), bf
          },
          fade: (ff, If, ef) => {
            var Lf;
            return null === (Lf = this.liveHowl()) || void 0 === Lf || Lf.fade(ff, If, ef, tf), bf
          },
          rate: ff => {
            var If;
            return null === (If = this.liveHowl()) || void 0 === If || If.rate(ff, tf), bf
          },
          stopsAtOnce: () => this._howl.playing(tf) && !this._howl._playLock,
          isAlive: () => {
            const ff = this._howl._soundById(tf);
            return !this._loadFailed && !!ff && !ff._ended
          },
          getDurationMs: () => this._howl._soundById(tf) ? 1e3 * this._howl.duration(tf) / this._howl.rate(tf) : 0,
          getVolume: () => If * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => If,
          setRelativeVolume: ff => {
            var ef;
            if (ff > 1) throw new Error("Volume should be <= 1");
            return If = of.c.get("soundOnFromAd") ? ff : 0, null === (ef = this.liveHowl()) || void 0 === ef || ef.volume(Math.min(1, If * this._volumeMultiplier.getTotalMultipliedVal()), tf), bf
          },
          setPannerAttr: ff => {
            let {
              coneInnerAngle: If,
              coneOuterAngle: ef = 360,
              coneOuterGain: Lf,
              distanceModel: nf,
              maxDistance: Ef,
              panningModel: af,
              refDistance: df,
              rolloffFactor: sf
            } = ff;
            return this._setPannerAttr({
              id: tf,
              coneInnerAngle: If,
              coneOuterAngle: ef,
              coneOuterGain: Lf,
              distanceModel: nf,
              maxDistance: Ef,
              panningModel: af,
              refDistance: df,
              rolloffFactor: sf
            }), bf
          },
          setPosition: ff => {
            var If;
            return null === (If = this.liveHowl()) || void 0 === If || If.pos(ff[2], ff[1], ff[0], tf), bf
          },
          setMuffle: ff => {
            const If = this.liveHowl();
            return If && (0, Of.c)(If, tf, ff), bf
          }
        };
        return bf
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nf.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ff) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ff), this._howl.volume(ff)
      }
      _setPannerAttr(ff) {
        let {
          id: tf,
          coneInnerAngle: If = 360,
          coneOuterAngle: bf = 360,
          coneOuterGain: ef = 0,
          distanceModel: Lf = "inverse",
          maxDistance: nf = 1e3,
          panningModel: Ef = "HRTF",
          refDistance: af = uf.g,
          rolloffFactor: df = 1
        } = ff;
        const sf = this.liveHowl();
        if (null === sf) return;
        sf.pannerAttr({
          coneOuterAngle: bf
        }, tf);
        const Df = {
          coneInnerAngle: If,
          coneOuterAngle: bf,
          coneOuterGain: ef,
          distanceModel: Lf,
          maxDistance: nf,
          panningModel: Ef,
          refDistance: af,
          rolloffFactor: df
        };
        sf.pannerAttr(Df, tf)
      }
    }
    const Bf = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Cf.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Xf.f.subscribe("appManagerUpdated|soundVolume", (ff => {
          const tf = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const If of tf) If.setGlobalVolume(ff)
        }))
      }
      play(ff, tf) {
        var If;
        let Lf, nf = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (If = (0, zf.i)()) || void 0 === If ? void 0 : If.Iy,
          Ef = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : uf.d,
          af = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : uf.g,
          sf = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Xf;
        (0, zf.i)() ? Lf = !!Array.isArray(nf) || (0, df.d)(nf) !== (null === (Xf = (0, zf.i)()) || void 0 === Xf ? void 0 : Xf.Iy): Lf = !1;
        const of = (0, bf.o)(ff), wf = this.loadSound(Lf ? this.spatialSounds : this.stereoSounds, ff);
        if (!Lf) {
          const ff = wf.play(sf);
          return ff.setRelativeVolume(tf), ff
        }
        const Uf = (0, zf.i)(),
          Jf = Array.isArray(nf) ? nf : Uf.jK.PU(nf),
          rf = Uf.jK.PU(Uf.Iy);
        if (!Jf || Df().sqrDist(Jf, rf) > Ef * Ef) return Kf;
        let Of;
        if (!sf) {
          if (!this.spatialVoices.admit({
              group: kf.has(of) ? null : (0, Cf.l)(ff),
              loudness: (0, Cf.h)(tf, Df().Od(Jf, rf), af),
              startMs: performance.now(),
              getDurationMs: () => {
                var ff, tf;
                return null !== (ff = null === (tf = Of) || void 0 === tf ? void 0 : tf.getDurationMs()) && void 0 !== ff ? ff : 0
              },
              isAlive: () => {
                var ff, tf;
                return null !== (ff = null === (tf = Of) || void 0 === tf ? void 0 : tf.isAlive()) && void 0 !== ff && ff
              },
              canStop: () => {
                var ff, tf;
                return null !== (ff = null === (tf = Of) || void 0 === tf ? void 0 : tf.stopsAtOnce()) && void 0 !== ff && ff
              },
              stop: () => {
                var ff;
                null === (ff = Of) || void 0 === ff || ff.stop()
              }
            })) return Kf
        }
        return Of = wf.play(sf), Of.setRelativeVolume(tf), Of.setPannerAttr({
          refDistance: af
        }), Of.setPosition([Jf[0], Jf[1] + ef.d.Dz * ef.d.playerEyeToHeightRatio, Jf[2]]), !sf && (0, Tf.g)() && (0, Tf.f)(of, ff, Jf[0] - rf[0], Jf[2] - rf[2]), Of
      }
      preload(ff) {
        const tf = (0, bf.u)(ff) ? [ff] : (0, bf.D)(ff);
        if (0 === tf.length) throw new Error(`Invalid sound name ${ff} (no sound has it or starts with it)`);
        for (const If of tf) this.loadSound(this.stereoSounds, If)
      }
      preloadAtIdle(ff) {
        let tf = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Jf.e;
        const If = ff.filter((ff => !this.idlePreloads.has(ff)));
        for (const ef of If) this.idlePreloads.add(ef);
        const bf = this.idlePreloadGeneration;
        (0, Uf.c)(If, {
          ...tf,
          Ht: () => bf !== this.idlePreloadGeneration,
          fetchFile: ff => {
            this.idlePreloads.delete(ff);
            try {
              return this.preload(ff), Promise.resolve()
            } catch (tf) {
              return Promise.reject(tf)
            }
          }
        })
      }
      loadSound(ff, tf) {
        const If = ff[tf];
        if (If) return If;
        const ef = this.makeSound(ff, tf);
        for (const nf of null !== (Lf = (0, bf.w)(tf)) && void 0 !== Lf ? Lf : []) {
          var Lf;
          ff[nf] || this.makeSound(ff, nf)
        }
        return ef
      }
      makeSound(ff, tf) {
        (0, Jf.i)(tf);
        const If = new lf(tf);
        return If.setGlobalVolume(of.c.get("soundVolume")), ff[tf] = If, If
      }
      freeSoundsAfterGame() {
        (0, rf.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ff of [this.stereoSounds, this.spatialSounds])
          for (const [tf, If] of Object.entries(ff)) !wf.c.has((0, bf.o)(tf)) && If.loaded() && (If.unloadOnceIdle(), delete ff[tf])
      }
    }
  }
};
Object.freeze(modules);
for (const ff in modules) Object.freeze(modules[ff]);