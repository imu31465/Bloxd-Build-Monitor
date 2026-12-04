export const id = 246;
export const ids = [246];
export const modules = {
  39234: (ss, Ms, qs) => {
    qs.r(Ms), qs.d(Ms, {
      GiftOpening: () => vM
    });
    var Ps = qs(60),
      as = qs(1345),
      Ys = qs.n(as),
      bs = qs(1467),
      gs = qs(25),
      vs = qs(1814),
      Fs = qs(36498),
      zs = qs(5876),
      Xs = qs(1785),
      ds = qs(1713),
      os = qs(3769),
      Bs = qs(4123),
      Os = qs(3729),
      is = qs(1368),
      Ds = qs(4970),
      ts = qs(1552);
    const Gs = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function Zs(ss) {
      let {
        wrap: Ms,
        className: qs,
        rootRef: Ps,
        bodyRef: as,
        lidRef: bs,
        seamRef: gs
      } = ss;
      const vs = Gs[Ms];
      return (0, ts.jsxs)("div", {
        className: Ys()("GiftBox", `GiftBoxWrap_${Ms}`, qs),
        ref: Ps,
        children: [(0, ts.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, ts.jsxs)("div", {
          className: "GiftBoxBody",
          ref: as,
          children: [(0, ts.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, ts.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [vs && (0, ts.jsx)("span", {
                className: "GiftBoxPrint",
                children: vs
              }), "blocks" === Ms && (0, ts.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, ts.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, ts.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, ts.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, ts.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, ts.jsxs)("div", {
              className: "GiftBoxLid",
              ref: bs,
              children: [(0, ts.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, ts.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, ts.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, ts.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, ts.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, ts.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, ts.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, ts.jsx)("div", {
            className: "GiftBoxSeam",
            ref: gs
          })]
        })]
      })
    }
    var Us = qs(5630),
      Qs = qs(4835),
      Ws = qs(3543);

    function Es(ss, Ms) {
      const [qs] = Ms.cosmeticPacks;
      return void 0 !== qs ? (0, Ws.g)(qs) : Ms.superDays > 0 ? ss("paymentHistory:superRankDays", {
        count: Ms.superDays
      }) : Ms.hyperDays > 0 ? ss("paymentHistory:hyperRankDays", {
        count: Ms.hyperDays
      }) : ss("paymentHistory:premiumCurrency", {
        count: Ms.premiumCurrency
      })
    }

    function cs(ss) {
      var Ms, qs;
      const {
        t: Ps
      } = (0, bs.H)(), as = Qs.h.find((Ms => Ms.id === ss.message));
      return {
        message: void 0 === as ? null : Ps(as.key, {
          name: ss.recipientName,
          level: null !== (Ms = ss.senderLevel) && void 0 !== Ms ? Ms : 1,
          tier: null !== (qs = ss.tierLabel) && void 0 !== qs ? qs : ""
        }),
        level: null === ss.senderLevel || "levelFlex" === (null === as || void 0 === as ? void 0 : as.kind) ? null : Ps("giftOpening:gifterLevel", {
          level: ss.senderLevel
        })
      }
    }

    function Ss(ss) {
      let {
        gift: Ms,
        shown: qs
      } = ss;
      const {
        t: Ps
      } = (0, bs.H)(), {
        message: as,
        level: gs
      } = cs(Ms);
      return (0, ts.jsxs)("div", {
        className: Ys()("GiftOpeningCard", {
          GiftOpeningCardShown: qs
        }),
        children: [(0, ts.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: Es(Ps, Ms.items)
        }), null !== as && (0, ts.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: as
        }), (0, ts.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [Ms.senderName, null !== gs && ` \xb7 ${gs}`]
        })]
      })
    }

    function ps(ss) {
      let {
        gift: Ms
      } = ss;
      const {
        message: qs,
        level: Ps
      } = cs(Ms);
      return (0, ts.jsxs)(ts.Fragment, {
        children: [null !== qs && (0, ts.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${qs}"`
        }), null !== Ps && (0, ts.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: Ps
        })]
      })
    }

    function Hs(ss) {
      let {
        gift: Ms,
        preview: qs,
        analyticsValue: Ps,
        onReplay: as,
        onClose: Ys
      } = ss;
      const {
        t: Fs
      } = (0, bs.H)(), {
        gameState: zs
      } = (0, gs.p)(["gameState"]), os = !qs && Ms.items.cosmeticPacks.length > 0 && !(0, gs.g)(zs);
      return (0, ts.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [qs && (0, ts.jsxs)(Xs.c, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: as,
          children: [(0, ts.jsx)(ds.c, {
            name: "rotate-right"
          }), " ", Fs("giftOpening:replay")]
        }), os && (0, ts.jsx)(Xs.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, vs.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: Ps
            }), (0, Ws.m)(), Ys()
          },
          children: Fs("general:customize")
        }), (0, ts.jsx)(Xs.c, {
          className: "GiftOpeningButton",
          padDefaultFocus: !os,
          touchPressOn: "pointerup",
          onClick: Ys,
          children: Fs(qs ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var Ks = qs(39242);
    const ns = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      Is = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      ks = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function xs(ss, Ms) {
      return "sting" === ss ? ns[Ms] : Is[ss]
    }

    function Ls(ss, Ms) {
      let qs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        Ks.d.play(xs(ss, Ms), ks[ss]).rate(Math.pow(2, 2 * qs / 12))
      } catch (Ps) {
        console.warn("[gift-opening] a sound failed to play", Ps)
      }
    }
    const Ts = "cubic-bezier(0.22, 1, 0.36, 1)";
    class ls {
      constructor(ss, Ms) {
        this.parts = ss, this.options = Ms, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(ss) {
        this.phase = ss, this.options.onPhase(ss)
      }
      at(ss, Ms) {
        this.timers.push(setTimeout(Ms, ss))
      }
      animate(ss, Ms, qs) {
        this.animations.push(ss.animate(Ms, {
          fill: "forwards",
          ...qs
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: ss,
          reducedMotion: Ms
        } = this.options, qs = Ms ? [{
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
        this.animate(this.parts.body, qs, {
          duration: Ms ? 200 : ss.arriveMs,
          fill: "none"
        }), this.at(Ms ? 200 : ss.arriveMs, (() => {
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
        }), Ls("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: ss,
          tier: Ms,
          fx: qs
        } = this.options;
        this.setPhase("charge");
        const Ps = ss.wobbles,
          as = ss.burstAt,
          Ys = (ss.chargeMs - 80) / Ps.length,
          bs = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / as
          }];
        Ps.forEach(((ss, qs) => {
          const Ps = 80 + qs * Ys;
          bs.push({
            transform: `rotate(${ss}deg) translateX(${.3*ss}px)`,
            offset: (Ps + .3 * Ys) / as
          }), bs.push({
            transform: `rotate(${-ss}deg) translateX(${.3*-ss}px)`,
            offset: (Ps + .75 * Ys) / as
          }), this.at(Ps, (() => {
            Ls("wobble", Ms, qs)
          }))
        })), bs.push({
          transform: "rotate(0deg)",
          offset: ss.chargeMs / as
        }), bs.push({
          transform: "scale(1.12, 0.84)",
          offset: (ss.chargeMs + 40) / as
        }), bs.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, bs, {
          duration: as
        });
        const gs = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        Ps.forEach(((ss, Ms) => {
          const qs = (Ms + 1) / (Ps.length + .5);
          gs.push({
            opacity: qs,
            transform: `translate(-50%, -50%) scale(${.7+.5*qs})`,
            offset: (80 + (Ms + 1) * Ys) / as
          })
        })), gs.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, gs, {
          duration: as,
          easing: "linear"
        });
        const vs = this.parts.box.querySelector(".GiftBoxCracks");
        vs && this.animate(vs, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: as,
          easing: "steps(3, end)"
        });
        const {
          x: Fs,
          y: zs
        } = this.boxCentre();
        null === qs || void 0 === qs || qs.charge(Fs, zs, ss.chargeMs), this.at(as, (() => {
          this.burst(as)
        }))
      }
      boxCentre() {
        const ss = this.parts.box.getBoundingClientRect();
        return {
          x: ss.left + ss.width / 2,
          y: ss.top + .45 * ss.height,
          floorY: ss.bottom
        }
      }
      burst(ss) {
        const {
          timeline: Ms,
          tier: qs,
          fx: Ps
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const as = Ms => Math.max(0, Ms - ss),
          Ys = {
            duration: 620,
            easing: Ts
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], Ys);
        for (const Fs of this.parts.lid.querySelectorAll(":scope > *")) this.animate(Fs, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], Ys);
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
            easing: Ts
          }), Ms.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: Ms.flashAlpha,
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
            easing: Ts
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
            easing: Ts
          }), Ms.kickPx > 0) {
          const ss = Ms.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${ss}px, ${-ss}px)`
          }, {
            transform: `translate(${.7*-ss}px, ${.5*ss}px)`
          }, {
            transform: `translate(${.4*ss}px, ${.3*ss}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        Ls("pop", qs), Ls("sparkle", qs, 2);
        const {
          x: bs,
          y: gs,
          floorY: vs
        } = this.boxCentre();
        null === Ps || void 0 === Ps || Ps.burst(bs, gs, Ms.burstParticles, vs), this.at(as(Ms.revealAt), (() => {
          this.reveal()
        })), this.at(as(Ms.cardAt), (() => {
          this.setPhase("card")
        })), this.at(as(Ms.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: ss,
          tier: Ms,
          fx: qs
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
          easing: Ts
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
        }), Ls("sting", Ms), null === qs || void 0 === qs || qs.linger(this.boxCentre().x, ss.buttonsAt - ss.revealAt + 1500, ss.rain)
      }
      skip() {
        var ss;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (ss = this.options.fx) || void 0 === ss || ss.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const ss of this.animations) ss.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const ss of this.timers) clearTimeout(ss);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    const As = {
      2: 500,
      3: 1200
    };
    const fs = {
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

    function Rs(ss) {
      const Ms = fs[ss];
      return {
        ...Ms,
        burstAt: Ms.chargeMs + Ms.hitStopMs
      }
    }
    const ys = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function Cs(ss, Ms, qs) {
      const Ps = document.createElement("canvas"),
        as = Math.ceil(ss * Ms);
      Ps.width = as, Ps.height = as;
      const Ys = Ps.getContext("2d");
      return Ys && qs(Ys, as), {
        image: Ps
      }
    }

    function es(ss, Ms) {
      return Cs(16, Ms, ((Ms, qs) => {
        Ms.fillStyle = ss, Ms.fillRect(.3 * qs, 0, .4 * qs, qs)
      }))
    }

    function hs(ss, Ms, qs) {
      return Cs(14, qs, ((qs, Ps) => {
        qs.fillStyle = Ms, qs.fillRect(0, 0, Ps, Ps), qs.fillStyle = ss, qs.fillRect(0, 0, Ps, .35 * Ps)
      }))
    }

    function Ns(ss, Ms) {
      return Cs(18, Ms, ((Ms, qs) => {
        Ms.fillStyle = ss, Ms.beginPath(), Ms.moveTo(qs / 2, 0), Ms.lineTo(.85 * qs, .55 * qs), Ms.lineTo(qs / 2, qs), Ms.lineTo(.2 * qs, .45 * qs), Ms.closePath(), Ms.fill(), Ms.fillStyle = "rgba(255,255,255,0.55)", Ms.beginPath(), Ms.moveTo(qs / 2, 0), Ms.lineTo(.6 * qs, .5 * qs), Ms.lineTo(.2 * qs, .45 * qs), Ms.closePath(), Ms.fill()
      }))
    }

    function us(ss, Ms) {
      return Cs(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Ms, ((Ms, qs) => {
        const Ps = qs / 2;
        Ms.fillStyle = ss, Ms.beginPath();
        for (let ss = 0; ss < 10; ss++) {
          const qs = ss % 2 === 0 ? Ps : .45 * Ps,
            as = -Math.PI / 2 + ss * Math.PI / 5;
          Ms.lineTo(Ps + Math.cos(as) * qs, Ps + Math.sin(as) * qs)
        }
        Ms.closePath(), Ms.fill()
      }))
    }

    function Vs(ss, Ms) {
      return Cs(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Ms, ((Ms, qs) => {
        const Ps = Ms.createRadialGradient(qs / 2, qs / 2, 0, qs / 2, qs / 2, qs / 2);
        Ps.addColorStop(0, "rgba(255,255,255,1)"), Ps.addColorStop(.25, ss), Ps.addColorStop(1, "rgba(0,0,0,0)"), Ms.fillStyle = Ps, Ms.fillRect(0, 0, qs, qs)
      }))
    }
    const ws = {
      classic: ss => [es("#e63946", ss), es("#ffffff", ss), es("#ffd166", ss), es("#2a9d8f", ss), us("#ffd166", ss, 14)],
      blocks: ss => [hs("#6abe30", "#8a5a33", ss), hs("#8a5a33", "#6d4426", ss), hs("#9da3a6", "#7b8083", ss), hs("#7ff3f0", "#3fb7c0", ss)],
      gems: ss => [Ns("#b673ff", ss), Ns("#ff7ad9", ss), Ns("#6fe0ff", ss), Ns("#ffffff", ss)],
      stars: ss => [us("#fff6b0", ss), us("#ffffff", ss, 14), us("#9fd0ff", ss, 12), Vs("#9fd0ff", ss, 16)],
      legend: ss => [es("#ffc83d", ss), es("#ff5d8f", ss), es("#5ab8ff", ss), es("#7cf29a", ss), us("#ffc83d", ss), us("#fff4c2", ss, 14)],
      sweater: ss => [Vs("#ffffff", ss, 18), Vs("#dff3ff", ss, 12), us("#ffffff", ss, 12)],
      festive: ss => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Ms => function(ss, Ms) {
        return Cs(26, Ms, ((Ms, qs) => {
          Ms.font = `${Math.round(.8*qs)}px sans-serif`, Ms.textAlign = "center", Ms.textBaseline = "middle", Ms.fillText(ss, qs / 2, qs / 2 + .05 * qs)
        }))
      }(Ms, ss)))
    };
    const rs = {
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
      gems: {
        gravity: 900,
        speed: [420, 820],
        lifeMs: [800, 1200],
        drag: .3,
        bounce: !1,
        flutter: !1
      },
      stars: {
        gravity: 350,
        speed: [260, 560],
        lifeMs: [1100, 1600],
        drag: .25,
        bounce: !1,
        flutter: !1
      },
      legend: {
        gravity: 800,
        speed: [420, 860],
        lifeMs: [1100, 1600],
        drag: .3,
        bounce: !1,
        flutter: !0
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

    function ms(ss) {
      let [Ms, qs] = ss;
      return Ms + Math.random() * (qs - Ms)
    }

    function sM(ss) {
      return ss[Math.floor(Math.random() * ss.length)]
    }
    class MM {
      constructor(ss, Ms) {
        var qs, Ps, as;
        this.canvas = ss, this.options = Ms, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.iX = ss => {
          const Ms = Math.min(ss - this.lastAt, 50);
          this.lastAt = ss, this.spawnLingering(Ms), this.step(Ms), this.draw();
          const qs = ss < this.embersUntil || ss < this.rainUntil;
          this.frame = this.particles.length > 0 || qs ? requestAnimationFrame(this.iX) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = ss.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Ms.phone ? 1.5 : 2), this.sprites = (qs = Ms.wrap, Ps = ys[Ms.tier], as = this.scale, {
          burst: ws[qs](as),
          spark: Vs(Ps, as),
          rain: [us("#ffc83d", as, 16), es("#ffc83d", as), es("#fff1b8", as)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: ss,
          clientHeight: Ms
        } = this.canvas;
        this.canvas.width = Math.round(ss * this.scale), this.canvas.height = Math.round(Ms * this.scale)
      }
      count(ss) {
        return Math.round(this.options.phone ? ss / 2 : ss)
      }
      add(ss) {
        this.particles.push({
          motion: "fall",
          Py: 0,
          yR: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: ss.x,
          fromY: ss.y,
          toX: ss.x,
          toY: ss.y,
          floorY: 1 / 0,
          additive: !1,
          ...ss,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(ss, Ms, qs) {
        for (let Ps = 0; Ps < this.count(18 + 8 * this.options.tier); Ps++) {
          const Ps = Math.random() * Math.PI * 2,
            as = ms([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: ss,
            y: Ms,
            fromX: ss + Math.cos(Ps) * as,
            fromY: Ms + Math.sin(Ps) * as,
            size: ms([.5, 1]),
            lifeMs: qs * ms([.55, 1]),
            additive: !0
          })
        }
      }
      burst(ss, Ms, qs, Ps) {
        const as = rs[this.options.wrap];
        for (let Ys = 0; Ys < this.count(qs); Ys++) {
          const qs = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            Ys = ms(as.speed);
          this.add({
            sprite: sM(this.sprites.burst),
            x: ss + 30 * (Math.random() - .5),
            y: Ms,
            Py: Math.cos(qs) * Ys,
            yR: Math.sin(qs) * Ys,
            gravity: as.gravity,
            drag: as.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: as.flutter ? ms([8, 16]) : 0,
            size: ms([.7, 1.15]),
            lifeMs: ms(as.lifeMs),
            floorY: as.bounce ? Ps : 1 / 0
          })
        }
        for (let Ys = 0; Ys < this.count(16 + 8 * this.options.tier); Ys++) {
          const qs = Math.random() * Math.PI * 2,
            Ps = ms([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: ss,
            y: Ms,
            Py: Math.cos(qs) * Ps,
            yR: Math.sin(qs) * Ps,
            gravity: 200,
            drag: .05,
            size: ms([.4, .9]),
            lifeMs: ms([350, 700]),
            additive: !0
          })
        }
      }
      linger(ss, Ms, qs) {
        const Ps = performance.now();
        this.embersX = ss, this.embersUntil = Ps + Ms, this.rainUntil = qs ? Ps + Math.min(Ms, 1800) : 0, this.wake()
      }
      spawnLingering(ss) {
        const {
          clientWidth: Ms,
          clientHeight: qs
        } = this.canvas, Ps = performance.now(), as = (Ps < this.embersUntil ? this.count(14) : 0) + (Ps < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += as * ss / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Ps < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: sM(this.sprites.rain),
          x: Math.random() * Ms,
          y: -20,
          Py: 60 * (Math.random() - .5),
          yR: ms([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: ms([6, 12]),
          size: ms([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(Ms, 420),
          y: qs * ms([.55, .8]),
          Py: 20 * (Math.random() - .5),
          yR: -ms([30, 70]),
          drag: .6,
          size: ms([.3, .6]),
          lifeMs: ms([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var ss;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (ss = this.context) || void 0 === ss || ss.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.iX), this.canvas.style.visibility = "visible")
      }
      step(ss) {
        const Ms = ss / 1e3;
        let qs = 0;
        for (const Ps of this.particles)
          if (Ps.ageMs += ss, !(Ps.ageMs >= Ps.lifeMs)) {
            if ("converge" === Ps.motion) {
              const ss = Ps.ageMs / Ps.lifeMs,
                Ms = ss * ss * ss;
              Ps.x = Ps.fromX + (Ps.toX - Ps.fromX) * Ms, Ps.y = Ps.fromY + (Ps.toY - Ps.fromY) * Ms
            } else {
              const ss = Math.pow(1 - Ps.drag, Ms);
              Ps.Py *= ss, Ps.yR = Ps.yR * ss + Ps.gravity * Ms, Ps.x += Ps.Py * Ms, Ps.y += Ps.yR * Ms, Ps.y > Ps.floorY && Ps.yR > 0 && (Ps.y = Ps.floorY, Ps.yR *= -.35, Ps.Py *= .6, Ps.floorY = 1 / 0)
            }
            Ps.rotation += Ps.spin * Ms, Ps.flutter += Ps.flutterSpeed * Ms, this.particles[qs++] = Ps
          } this.particles.length = qs
      }
      draw() {
        const ss = this.context;
        if (ss) {
          ss.setTransform(1, 0, 0, 1, 0, 0), ss.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const Ms of this.particles) {
            const qs = Ms.ageMs / Ms.lifeMs,
              Ps = "converge" === Ms.motion ? .35 + .65 * qs : Math.min(1, 4 * (1 - qs)),
              as = Ms.size,
              Ys = Math.cos(Ms.rotation) * as,
              bs = Math.sin(Ms.rotation) * as,
              gs = 0 === Ms.flutterSpeed ? 1 : Math.cos(Ms.flutter);
            ss.globalAlpha = Ps, ss.globalCompositeOperation = Ms.additive ? "lighter" : "source-over", ss.setTransform(Ys * gs, bs * gs, -bs, Ys, Ms.x * this.scale, Ms.y * this.scale);
            const {
              image: vs
            } = Ms.sprite;
            ss.drawImage(vs, -vs.width / 2, -vs.height / 2)
          }
          ss.globalAlpha = 1, ss.globalCompositeOperation = "source-over"
        }
      }
    }
    var qM = qs(3696),
      PM = qs(1894),
      aM = qs(1900),
      YM = qs(3479);
    var bM = qs(4925);
    const gM = 5e3;

    function vM(ss) {
      let {
        request: Ms
      } = ss;
      const {
        t: qs
      } = (0, bs.H)(), {
        userContext: as
      } = (0, is.b)(), {
        gift: Gs,
        preview: Ws
      } = Ms, {
        isTouchScreen: Es
      } = (0, gs.p)(["isTouchScreen"]), cs = function(ss) {
        var Ms;
        const qs = Qs.k.find((Ms => Ms.id === ss));
        return null !== (Ms = null === qs || void 0 === qs ? void 0 : qs.id) && void 0 !== Ms ? Ms : "classic"
      }(Gs.wrap), ns = (Is = Gs.gems) >= As[3] ? 3 : Is >= As[2] ? 2 : 1;
      var Is;
      const ks = `${cs}:t${ns}`,
        [Ls] = (0, Ps.useState)((() => function(ss, Ms) {
          const [qs] = ss.cosmeticPacks;
          let Ps = null;
          if ((0, qM.d)(ss) ? Ps = "rank" : void 0 === qs && ss.premiumCurrency > 0 && (Ps = "gems"), void 0 === qs) return {
            cosmetics: Ms,
            badge: Ps
          };
          const as = (0, PM.i)(qs),
            Ys = void 0 === as ? void 0 : aM.b[as];
          if (void 0 !== Ys) return {
            cosmetics: Ys.cosmetics,
            badge: Ps
          };
          const bs = {
              ...Ms
            },
            gs = new Set;
          for (const vs of (0, YM.h)(qs)) {
            const [ss, Ms] = vs.split("|");
            gs.has(ss) || (gs.add(ss), bs[ss] = Ms)
          }
          return {
            cosmetics: bs,
            badge: Ps
          }
        }(Gs.items, {
          ...as.getPlayerCosmetics()
        }))),
        [Ts, fs] = (0, Ps.useState)("arrive"),
        [Cs, es] = (0, Ps.useState)(0),
        [hs, Ns] = (0, Ps.useState)(!1),
        [us, Vs] = (0, Ps.useState)(!1),
        [ws, rs] = (0, Ps.useState)(!1),
        ms = (0, Ps.useRef)(null),
        sM = (0, Ps.useRef)(null),
        vM = {
          box: (0, Ps.useRef)(null),
          body: (0, Ps.useRef)(null),
          lid: (0, Ps.useRef)(null),
          seam: (0, Ps.useRef)(null),
          character: (0, Ps.useRef)(null),
          ring: (0, Ps.useRef)(null),
          beam: (0, Ps.useRef)(null),
          flash: (0, Ps.useRef)(null),
          shake: (0, Ps.useRef)(null),
          canvas: (0, Ps.useRef)(null)
        };
      (0, Ds.g)("paused"), (0, Ps.useEffect)((() => {
        const ss = setTimeout((() => {
          rs(!0)
        }), gM);
        return () => {
          clearTimeout(ss)
        }
      }), []), (0, Ps.useEffect)((() => {
        const ss = (0, bM.d)(),
          qs = vM.canvas.current,
          Ps = qs && !ss ? new MM(qs, {
            wrap: cs,
            tier: ns,
            phone: Es
          }) : null,
          as = () => {
            null === Ps || void 0 === Ps || Ps.resize()
          };
        window.addEventListener("resize", as),
          function(ss) {
            for (const Ms of ["wobble", "pop", "sparkle", "sting"]) Ks.d.preload(xs(Ms, ss))
          }(ns), fs("arrive");
        const Ys = new ls({
          box: vM.box.current,
          body: vM.body.current,
          lid: vM.lid.current,
          seam: vM.seam.current,
          character: vM.character.current,
          ring: vM.ring.current,
          beam: vM.beam.current,
          flash: vM.flash.current,
          shake: vM.shake.current
        }, {
          tier: ns,
          timeline: Rs(ns),
          reducedMotion: ss,
          fx: Ps,
          onPhase: fs,
          onOpened: () => {
            var ss;
            Ws || ((0, vs.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ks
            }), null === (ss = Ms.onOpened) || void 0 === ss || ss.call(Ms))
          }
        });
        return sM.current = Ys, Ys.arrive(), () => {
          window.removeEventListener("resize", as), Ys.dispose(), Ps && (! function(ss) {
            if (ss.frameMs.length < 10) return;
            const Ms = [...ss.frameMs].sort(((ss, Ms) => ss - Ms)),
              qs = {
                frames: Ms.length,
                medianFps: Math.round(1e3 / Math.max(Ms[Math.floor(Ms.length / 2)], 1)),
                p95FrameMs: Math.round(Ms[Math.floor(.95 * Ms.length)])
              };
            window.giftOpeningFrames = qs, console.info("[gift-opening] frames", qs)
          }(Ps), Ps.stop())
        }
      }), [Cs]);
      const FM = () => {
          (0, Us.d)(Ms)
        },
        zM = () => {
          var ss;
          Ws || (0, vs.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ks}:${Ts}`
          }), null === (ss = sM.current) || void 0 === ss || ss.skip()
        },
        XM = hs || us || ws,
        dM = "arrive" === Ts || "wait" === Ts || "charge" === Ts,
        oM = "charge" === Ts || "reveal" === Ts || "card" === Ts || "wait" === Ts && XM,
        BM = {
          "--gift-tier": ys[ns]
        };
      return (0, ts.jsx)(zs.b, {
        className: "GiftOpeningScreen",
        close: "done" === Ts ? FM : oM ? zM : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, ts.jsxs)("div", {
          className: Ys()("GiftOpening", `GiftOpeningTier${ns}`, `GiftOpeningPhase_${Ts}`, {
            GiftOpeningDrawn: hs
          }),
          style: BM,
          ref: vM.shake,
          children: [(0, ts.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, ts.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, ts.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, ts.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: vM.beam
            }), (0, ts.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: vM.character,
              children: [(0, ts.jsx)(Ps.Suspense, {
                fallback: null,
                children: (0, ts.jsx)(Bs.c, {
                  ref: ms,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: dM ? null : Fs.c.store.yaw,
                  onNoWebGl: () => {
                    Vs(!0)
                  },
                  onReady: () => {
                    var ss, Ms;
                    null === (ss = ms.current) || void 0 === ss || ss.resetCamera(), null === (Ms = ms.current) || void 0 === Ms || Ms.setAllCosmetics(Ls.cosmetics)
                  },
                  onDrawn: () => {
                    Ns(!0)
                  }
                })
              }), (us || !dM && !hs) && (0, ts.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, ts.jsx)(Os.c, {
                  cosmetics: Ls.cosmetics
                })
              }), Ls.badge && (0, ts.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === Ls.badge ? (0, ts.jsx)(os.h, {}) : (0, ts.jsx)(ds.c, {
                  name: "bolt"
                })
              })]
            }), (0, ts.jsx)(Zs, {
              wrap: cs,
              className: Ys()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === Ts
              }),
              rootRef: vM.box,
              bodyRef: vM.body,
              lidRef: vM.lid,
              seamRef: vM.seam
            }), (0, ts.jsx)("div", {
              className: "GiftOpeningRing",
              ref: vM.ring
            })]
          }), (0, ts.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: vM.canvas
          }), (0, ts.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: vM.flash
          }), dM && (0, ts.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, ts.jsx)("div", {
              className: "SmallTextBold",
              children: qs("giftOpening:sentYou", {
                name: Gs.senderName
              })
            }), (0, ts.jsx)(ps, {
              gift: Gs
            })]
          }), "wait" === Ts && XM && (0, ts.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: qs("giftOpening:tapToOpen")
          }), (0, ts.jsx)(Ss, {
            gift: Gs,
            shown: "card" === Ts || "done" === Ts
          }), "done" !== Ts && (0, ts.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": qs("giftOpening:tapToOpen"),
            onClick: () => {
              var ss;
              ("wait" !== Ts || XM) && (null === (ss = sM.current) || void 0 === ss || ss.tap())
            }
          }), oM && (0, ts.jsxs)(Xs.d, {
            className: "GiftOpeningSkip",
            onClick: zM,
            children: [qs("giftOpening:skip"), " ", (0, ts.jsx)(ds.c, {
              name: "arrow-right"
            })]
          }), "done" === Ts && (0, ts.jsx)(Hs, {
            gift: Gs,
            preview: Ws,
            analyticsValue: ks,
            onReplay: () => {
              es(Cs + 1)
            },
            onClose: FM
          })]
        })
      })
    }
  },
  36511: (ss, Ms, qs) => {
    qs.d(Ms, {
      b: () => Ys
    });
    const Ps = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      as = {
        ...Ps,
        radius: 33,
        target: [0, 3.9, 0]
      },
      Ys = {
        player: Ps,
        store: as,
        showcase: {
          ...as,
          target: [0, 1.9, 0]
        }
      }
  },
  36505: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => as.b,
      e: () => Ys,
      g: () => Fs
    });
    var Ps = qs(1900),
      as = qs(36511);

    function Ys(ss) {
      var Ms;
      return {
        ...as.b.store,
        yaw: as.b.store.yaw + (null !== (Ms = Ps.b[ss].previewYaw) && void 0 !== Ms ? Ms : 0)
      }
    }

    function bs(ss, Ms) {
      ss instanceof Promise ? ss.then(Ms).catch((ss => {
        console.error("Couldn't open the preview", ss)
      })) : Ms(ss)
    }
    class gs {
      constructor(ss) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(this.size.width, this.size.height), null !== this.view && ss.show(this.view))
        }))
      }
      show(ss) {
        var Ms;
        this.view = ss, null === (Ms = this.opened) || void 0 === Ms || Ms.show(ss)
      }
      resize(ss, Ms) {
        var qs;
        this.size = {
          width: ss,
          height: Ms
        }, null === (qs = this.opened) || void 0 === qs || qs.resize(ss, Ms)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    class vs {
      constructor(ss) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ss).then((ss => ss.ready)), bs(ss, (ss => {
          this.closed ? ss.close() : (this.opened = ss, null !== this.size && ss.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var ss, Ms;
        return null !== (ss = null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.isReady()) && void 0 !== ss && ss
      }
      setCosmetic(ss, Ms) {
        var qs;
        null === (qs = this.opened) || void 0 === qs || qs.setCosmetic(ss, Ms)
      }
      setNametag(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setNametag(ss)
      }
      playEmote(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.playEmote(ss)
      }
      setOrbit(ss) {
        var Ms;
        null === (Ms = this.opened) || void 0 === Ms || Ms.setOrbit(ss)
      }
      resetCamera() {
        var ss;
        null === (ss = this.opened) || void 0 === ss || ss.resetCamera()
      }
      async untilDrawn(ss) {
        var Ms;
        await this.ready, await (null === (Ms = this.opened) || void 0 === Ms ? void 0 : Ms.untilDrawn(ss))
      }
      resize() {
        for (var ss, Ms = arguments.length, qs = new Array(Ms), Ps = 0; Ps < Ms; Ps++) qs[Ps] = arguments[Ps];
        this.size = qs, null === (ss = this.opened) || void 0 === ss || ss.resize(...qs)
      }
      close() {
        var ss;
        this.closed = !0, null === (ss = this.opened) || void 0 === ss || ss.close(), this.opened = null
      }
    }
    const Fs = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(ss) {
        this.host = ss
      }
      setDefaultHost(ss) {
        this.makeDefault = ss
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(ss) {
        return new gs(this.current().openMob(ss))
      }
      openPet(ss) {
        return new gs(this.current().openPet(ss))
      }
      openMobLineup(ss) {
        return new gs(this.current().openMobLineup(ss))
      }
      client() {
        return this.current().client
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(ss, Ms) {
        return new vs(this.current().openCharacter(ss, Ms))
      }
    }
  },
  36498: (ss, Ms, qs) => {
    qs.d(Ms, {
      c: () => Ps.c,
      e: () => Ps.e,
      h: () => Ps.g
    });
    var Ps = qs(36505);
    class as {
      constructor(ss) {
        this.load = ss, this.loaded = null, this.loading = null
      }
      run(ss) {
        return null !== this.loaded ? ss(this.loaded) : (this.loading ??= this.load().then((ss => (this.loaded = ss, ss)), (ss => {
          throw this.loading = null, ss
        })), this.loading.then(ss))
      }
    }
    class Ys {
      constructor() {
        this.client = "js", this.sharesCharacter = !0, this.mobScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(98), qs.e(186)]).then((() => qs(44557))))), this.characterScene = new as((() => Promise.all([qs.e(92), qs.e(291), qs.e(290), qs.e(315), qs.e(123), qs.e(316), qs.e(96), qs.e(93), qs.e(97), qs.e(313), qs.e(94), qs.e(95), qs.e(323), qs.e(317), qs.e(322), qs.e(320), qs.e(312), qs.e(340), qs.e(176), qs.e(287), qs.e(303), qs.e(318), qs.e(321), qs.e(99), qs.e(242), qs.e(280), qs.e(122), qs.e(293), qs.e(224), qs.e(140), qs.e(269), qs.e(98), qs.e(304), qs.e(184)]).then((() => qs(44660)))))
      }
      openMob(ss) {
        return this.mobScene.run((Ms => Ms.openMobPreview(ss)))
      }
      openPet(ss) {
        return this.mobScene.run((Ms => Ms.openPetPreview(ss)))
      }
      openMobLineup(ss) {
        return this.mobScene.run((Ms => Ms.openMobLineupPreview(ss)))
      }
      openCharacter(ss, Ms) {
        return this.characterScene.run((qs => qs.openCharacterPreview(ss, Ms)))
      }
    }
    Ps.g.setDefaultHost((() => new Ys))
  },
  39268: (ss, Ms, qs) => {
    qs.d(Ms, {
      e: () => Ys,
      i: () => Fs,
      j: () => bs,
      m: () => gs
    });
    var Ps = qs(766),
      as = qs(2779);

    function Ys(ss) {
      return ss === (0, as.h)().oN ? (0, as.h)().iN : ss
    }

    function bs(ss, Ms) {
      const qs = Ys(Ms);
      return String(qs) === String(ss.iN) ? ss.iN : qs
    }

    function gs(ss) {
      return !(0, Ps.F)(ss) && Ys(ss) === (0, as.h)().iN
    }
    const vs = "gravity";

    function Fs() {
      return (0, as.h)().physics[vs][1]
    }
  },
  39242: (ss, Ms, qs) => {
    qs.d(Ms, {
      d: () => Ss
    });
    var Ps = qs(39251),
      as = qs(902),
      Ys = qs(6575),
      bs = qs(39255),
      gs = qs(39263),
      vs = qs(39336),
      Fs = qs(39268),
      zs = qs(462),
      Xs = qs.n(zs),
      ds = qs(2779),
      os = qs(39329),
      Bs = qs(28),
      Os = qs(25),
      is = qs(39273),
      Ds = qs(39278),
      ts = qs(39287),
      Gs = qs(39292),
      Zs = qs(39303),
      Us = qs(39311),
      Qs = qs(39320);
    const Ws = new Set(["note"]);
    const Es = {
      stop: () => Es,
      fade: () => Es,
      rate: () => Es,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => Es,
      setPannerAttr: () => Es,
      setPosition: () => Es,
      setMuffle: () => Es
    };
    class cs {
      constructor(ss) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new vs.l, this._howl = (0, gs.countDecodesAs)(new Ys.Howl({
          src: [...(0, Ps.r)(ss).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const Ms = this._howl.play(bs.e);
        ss && this._howl.loop(!0, Ms);
        let qs = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ms);
        const Ps = {
          stop: () => {
            var ss;
            return null === (ss = this.liveHowl()) || void 0 === ss || ss.stop(Ms), Ps
          },
          fade: (ss, qs, as) => {
            var Ys;
            return null === (Ys = this.liveHowl()) || void 0 === Ys || Ys.fade(ss, qs, as, Ms), Ps
          },
          rate: ss => {
            var qs;
            return null === (qs = this.liveHowl()) || void 0 === qs || qs.rate(ss, Ms), Ps
          },
          stopsAtOnce: () => this._howl.playing(Ms) && !this._howl._playLock,
          isAlive: () => {
            const ss = this._howl._soundById(Ms);
            return !this._loadFailed && !!ss && !ss._ended
          },
          getDurationMs: () => this._howl._soundById(Ms) ? 1e3 * this._howl.duration(Ms) / this._howl.rate(Ms) : 0,
          getVolume: () => qs * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => qs,
          setRelativeVolume: ss => {
            var as;
            if (ss > 1) throw new Error("Volume should be <= 1");
            return qs = Os.d.get("soundOnFromAd") ? ss : 0, null === (as = this.liveHowl()) || void 0 === as || as.volume(Math.min(1, qs * this._volumeMultiplier.getTotalMultipliedVal()), Ms), Ps
          },
          setPannerAttr: ss => {
            let {
              coneInnerAngle: qs,
              coneOuterAngle: as = 360,
              coneOuterGain: Ys,
              distanceModel: bs,
              maxDistance: gs,
              panningModel: vs,
              refDistance: Fs,
              rolloffFactor: zs
            } = ss;
            return this._setPannerAttr({
              id: Ms,
              coneInnerAngle: qs,
              coneOuterAngle: as,
              coneOuterGain: Ys,
              distanceModel: bs,
              maxDistance: gs,
              panningModel: vs,
              refDistance: Fs,
              rolloffFactor: zs
            }), Ps
          },
          setPosition: ss => {
            var qs;
            return null === (qs = this.liveHowl()) || void 0 === qs || qs.pos(ss[2], ss[1], ss[0], Ms), Ps
          },
          setMuffle: ss => {
            const qs = this.liveHowl();
            return qs && (0, Qs.c)(qs, Ms, ss), Ps
          }
        };
        return Ps
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, bs.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(ss) {
        this._volumeMultiplier.setMultiplierType("globalVolume", ss), this._howl.volume(ss)
      }
      _setPannerAttr(ss) {
        let {
          id: Ms,
          coneInnerAngle: qs = 360,
          coneOuterAngle: Ps = 360,
          coneOuterGain: as = 0,
          distanceModel: Ys = "inverse",
          maxDistance: bs = 1e3,
          panningModel: gs = "HRTF",
          refDistance: vs = os.i,
          rolloffFactor: Fs = 1
        } = ss;
        const zs = this.liveHowl();
        if (null === zs) return;
        zs.pannerAttr({
          coneOuterAngle: Ps
        }, Ms);
        const Xs = {
          coneInnerAngle: qs,
          coneOuterAngle: Ps,
          coneOuterGain: as,
          distanceModel: Ys,
          maxDistance: bs,
          panningModel: gs,
          refDistance: vs,
          rolloffFactor: Fs
        };
        zs.pannerAttr(Xs, Ms)
      }
    }
    const Ss = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new is.b, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Bs.l.subscribe("appManagerUpdated|soundVolume", (ss => {
          const Ms = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const qs of Ms) qs.setGlobalVolume(ss)
        }))
      }
      play(ss, Ms) {
        var qs;
        let Ys, bs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (qs = (0, ds.h)()) || void 0 === qs ? void 0 : qs.iN,
          gs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : os.h,
          vs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : os.i,
          zs = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var Bs;
        (0, ds.h)() ? Ys = !!Array.isArray(bs) || (0, Fs.e)(bs) !== (null === (Bs = (0, ds.h)()) || void 0 === Bs ? void 0 : Bs.iN): Ys = !1;
        const Os = (0, Ps.i)(ss),
          Ds = this.loadSound(Ys ? this.spatialSounds : this.stereoSounds, ss);
        if (!Ys) {
          const ss = Ds.play(zs);
          return ss.setRelativeVolume(Ms), ss
        }
        const ts = (0, ds.h)(),
          Gs = Array.isArray(bs) ? bs : ts.pE.wG(bs),
          Zs = ts.pE.wG(ts.iN);
        if (!Gs || Xs().sqrDist(Gs, Zs) > gs * gs) return Es;
        let Qs;
        if (!zs) {
          if (!this.spatialVoices.admit({
              group: Ws.has(Os) ? null : (0, is.g)(ss),
              loudness: (0, is.f)(Ms, Xs().Qz(Gs, Zs), vs),
              startMs: performance.now(),
              getDurationMs: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = Qs) || void 0 === Ms ? void 0 : Ms.getDurationMs()) && void 0 !== ss ? ss : 0
              },
              isAlive: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = Qs) || void 0 === Ms ? void 0 : Ms.isAlive()) && void 0 !== ss && ss
              },
              canStop: () => {
                var ss, Ms;
                return null !== (ss = null === (Ms = Qs) || void 0 === Ms ? void 0 : Ms.stopsAtOnce()) && void 0 !== ss && ss
              },
              stop: () => {
                var ss;
                null === (ss = Qs) || void 0 === ss || ss.stop()
              }
            })) return Es
        }
        return Qs = Ds.play(zs), Qs.setRelativeVolume(Ms), Qs.setPannerAttr({
          refDistance: vs
        }), Qs.setPosition([Gs[0], Gs[1] + as.f.Bi * as.f.playerEyeToHeightRatio, Gs[2]]), !zs && (0, Us.g)() && (0, Us.f)(Os, ss, Gs[0] - Zs[0], Gs[2] - Zs[2]), Qs
      }
      preload(ss) {
        const Ms = (0, Ps.n)(ss) ? [ss] : (0, Ps.t)(ss);
        if (0 === Ms.length) throw new Error(`Invalid sound name ${ss} (no sound has it or starts with it)`);
        for (const qs of Ms) this.loadSound(this.stereoSounds, qs)
      }
      preloadAtIdle(ss) {
        let Ms = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.c;
        const qs = ss.filter((ss => !this.idlePreloads.has(ss)));
        for (const as of qs) this.idlePreloads.add(as);
        const Ps = this.idlePreloadGeneration;
        (0, ts.b)(qs, {
          ...Ms,
          PM: () => Ps !== this.idlePreloadGeneration,
          fetchFile: ss => {
            this.idlePreloads.delete(ss);
            try {
              return this.preload(ss), Promise.resolve()
            } catch (Ms) {
              return Promise.reject(Ms)
            }
          }
        })
      }
      loadSound(ss, Ms) {
        const qs = ss[Ms];
        if (qs) return qs;
        const as = this.makeSound(ss, Ms);
        for (const bs of null !== (Ys = (0, Ps.o)(Ms)) && void 0 !== Ys ? Ys : []) {
          var Ys;
          ss[bs] || this.makeSound(ss, bs)
        }
        return as
      }
      makeSound(ss, Ms) {
        (0, Gs.g)(Ms);
        const qs = new cs(Ms);
        return qs.setGlobalVolume(Os.d.get("soundVolume")), ss[Ms] = qs, qs
      }
      freeSoundsAfterGame() {
        (0, Zs.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const ss of [this.stereoSounds, this.spatialSounds])
          for (const [Ms, qs] of Object.entries(ss)) !Ds.c.has((0, Ps.i)(Ms)) && qs.loaded() && (qs.unloadOnceIdle(), delete ss[Ms])
      }
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);