export const id = 279;
export const ids = [278, 279];
export const modules = {
  42097: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      GiftOpening: () => pj
    });
    var nU = eU(70),
      FU = eU(1406),
      OU = eU.n(FU),
      pU = eU(1527),
      KU = eU(15),
      TU = eU(2004),
      wU = eU(4964),
      qU = eU(7146),
      uU = eU(1979),
      AU = eU(1899),
      lU = eU(4297),
      JU = eU(4954),
      WU = eU(4290),
      aU = eU(1468),
      zU = eU(6209),
      fU = eU(1435);
    const tU = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function HU(UU) {
      let {
        wrap: jU,
        className: eU,
        rootRef: nU,
        bodyRef: FU,
        lidRef: pU,
        seamRef: KU
      } = UU;
      const TU = tU[jU];
      return (0, fU.jsxs)("div", {
        className: OU()("GiftBox", `GiftBoxWrap_${jU}`, eU),
        ref: nU,
        children: [(0, fU.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, fU.jsxs)("div", {
          className: "GiftBoxBody",
          ref: FU,
          children: [(0, fU.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, fU.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [TU && (0, fU.jsx)("span", {
                className: "GiftBoxPrint",
                children: TU
              }), "blocks" === jU && (0, fU.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, fU.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, fU.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, fU.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, fU.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, fU.jsxs)("div", {
              className: "GiftBoxLid",
              ref: pU,
              children: [(0, fU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, fU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, fU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, fU.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, fU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, fU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, fU.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, fU.jsx)("div", {
            className: "GiftBoxSeam",
            ref: KU
          })]
        })]
      })
    }
    var DU = eU(6924),
      RU = eU(5182),
      LU = eU(4090);

    function SU(UU, jU) {
      const [eU] = jU.cosmeticPacks;
      return void 0 !== eU ? (0, LU.i)(eU) : jU.superDays > 0 ? UU("paymentHistory:superRankDays", {
        count: jU.superDays
      }) : jU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
        count: jU.hyperDays
      }) : void 0 !== jU.seasonPassLevel ? UU("paymentHistory:seasonPassLevel", {
        level: jU.seasonPassLevel
      }) : UU("paymentHistory:premiumCurrency", {
        count: jU.premiumCurrency
      })
    }

    function cU(UU) {
      var jU, eU;
      const {
        t: nU
      } = (0, pU.P)(), FU = (0, RU.h)(null !== (jU = UU.message) && void 0 !== jU ? jU : "");
      return null === FU ? null : nU(FU.key, {
        name: UU.recipientName,
        tier: null !== (eU = UU.tierLabel) && void 0 !== eU ? eU : ""
      })
    }

    function NU(UU) {
      let {
        gift: jU,
        shown: eU
      } = UU;
      const {
        t: nU
      } = (0, pU.P)(), FU = cU(jU);
      return (0, fU.jsxs)("div", {
        className: OU()("GiftOpeningCard", {
          GiftOpeningCardShown: eU
        }),
        children: [(0, fU.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: SU(nU, jU.items)
        }), null !== FU && (0, fU.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: FU
        }), (0, fU.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: jU.senderName
        })]
      })
    }

    function XU(UU) {
      let {
        gift: jU
      } = UU;
      const eU = cU(jU);
      return null === eU ? null : (0, fU.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${eU}"`
      })
    }

    function oU(UU) {
      let {
        gift: jU,
        preview: eU,
        analyticsValue: nU,
        onReplay: FU,
        onClose: OU
      } = UU;
      const {
        t: wU
      } = (0, pU.P)(), {
        gameState: qU
      } = (0, KU.p)(["gameState"]), lU = !eU && jU.items.cosmeticPacks.length > 0 && !(0, KU.h)(qU);
      return (0, fU.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [eU && (0, fU.jsxs)(uU.f, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: FU,
          children: [(0, fU.jsx)(AU.c, {
            name: "rotate-right"
          }), " ", wU("giftOpening:replay")]
        }), lU && (0, fU.jsx)(uU.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, TU.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: nU
            }), (0, LU.p)(), OU()
          },
          children: wU("general:customize")
        }), (0, fU.jsx)(uU.f, {
          className: "GiftOpeningButton",
          padDefaultFocus: !lU,
          touchPressOn: "pointerup",
          onClick: OU,
          children: wU(eU ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var EU = eU(38931);
    const BU = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      ZU = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      rU = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function YU(UU, jU) {
      return "sting" === UU ? BU[jU] : ZU[UU]
    }

    function IU(UU, jU) {
      let eU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        EU.soundManager.play(YU(UU, jU), rU[UU]).rate(Math.pow(2, 2 * eU / 12))
      } catch (nU) {
        console.warn("[gift-opening] a sound failed to play", nU)
      }
    }
    const GU = "cubic-bezier(0.22, 1, 0.36, 1)";
    class hU {
      constructor(UU, jU) {
        this.parts = UU, this.options = jU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(UU) {
        this.phase = UU, this.options.onPhase(UU)
      }
      at(UU, jU) {
        this.timers.push(setTimeout(jU, UU))
      }
      animate(UU, jU, eU) {
        this.animations.push(UU.animate(jU, {
          fill: "forwards",
          ...eU
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: UU,
          reducedMotion: jU
        } = this.options, eU = jU ? [{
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
        this.animate(this.parts.body, eU, {
          duration: jU ? 200 : UU.arriveMs,
          fill: "none"
        }), this.at(jU ? 200 : UU.arriveMs, (() => {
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
        }), IU("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: UU,
          tier: jU,
          fx: eU
        } = this.options;
        this.setPhase("charge");
        const nU = UU.wobbles,
          FU = UU.burstAt,
          OU = (UU.chargeMs - 80) / nU.length,
          pU = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / FU
          }];
        nU.forEach(((UU, eU) => {
          const nU = 80 + eU * OU;
          pU.push({
            transform: `rotate(${UU}deg) translateX(${.3*UU}px)`,
            offset: (nU + .3 * OU) / FU
          }), pU.push({
            transform: `rotate(${-UU}deg) translateX(${.3*-UU}px)`,
            offset: (nU + .75 * OU) / FU
          }), this.at(nU, (() => {
            IU("wobble", jU, eU)
          }))
        })), pU.push({
          transform: "rotate(0deg)",
          offset: UU.chargeMs / FU
        }), pU.push({
          transform: "scale(1.12, 0.84)",
          offset: (UU.chargeMs + 40) / FU
        }), pU.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, pU, {
          duration: FU
        });
        const KU = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        nU.forEach(((UU, jU) => {
          const eU = (jU + 1) / (nU.length + .5);
          KU.push({
            opacity: eU,
            transform: `translate(-50%, -50%) scale(${.7+.5*eU})`,
            offset: (80 + (jU + 1) * OU) / FU
          })
        })), KU.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, KU, {
          duration: FU,
          easing: "linear"
        });
        const TU = this.parts.box.querySelector(".GiftBoxCracks");
        TU && this.animate(TU, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: FU,
          easing: "steps(3, end)"
        });
        const {
          x: wU,
          y: qU
        } = this.boxCentre();
        null === eU || void 0 === eU || eU.charge(wU, qU, UU.chargeMs), this.at(FU, (() => {
          this.burst(FU)
        }))
      }
      boxCentre() {
        const UU = this.parts.box.getBoundingClientRect();
        return {
          x: UU.left + UU.width / 2,
          y: UU.top + .45 * UU.height,
          floorY: UU.bottom
        }
      }
      burst(UU) {
        const {
          timeline: jU,
          tier: eU,
          fx: nU
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const FU = jU => Math.max(0, jU - UU),
          OU = {
            duration: 620,
            easing: GU
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], OU);
        for (const wU of this.parts.lid.querySelectorAll(":scope > *")) this.animate(wU, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], OU);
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
            easing: GU
          }), jU.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: jU.flashAlpha,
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
            easing: GU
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
            easing: GU
          }), jU.kickPx > 0) {
          const UU = jU.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${UU}px, ${-UU}px)`
          }, {
            transform: `translate(${.7*-UU}px, ${.5*UU}px)`
          }, {
            transform: `translate(${.4*UU}px, ${.3*UU}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        IU("pop", eU), IU("sparkle", eU, 2);
        const {
          x: pU,
          y: KU,
          floorY: TU
        } = this.boxCentre();
        null === nU || void 0 === nU || nU.burst(pU, KU, jU.burstParticles, TU), this.at(FU(jU.revealAt), (() => {
          this.reveal()
        })), this.at(FU(jU.cardAt), (() => {
          this.setPhase("card")
        })), this.at(FU(jU.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: UU,
          tier: jU,
          fx: eU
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
          easing: GU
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
        }), IU("sting", jU), null === eU || void 0 === eU || eU.linger(this.boxCentre().x, UU.buttonsAt - UU.revealAt + 1500, UU.rain)
      }
      skip() {
        var UU;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (UU = this.options.fx) || void 0 === UU || UU.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const UU of this.animations) UU.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const UU of this.timers) clearTimeout(UU);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var VU = eU(5188);
    const yU = {
      2: 500,
      3: 1200
    };
    const iU = {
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

    function gU(UU) {
      const jU = iU[UU];
      return {
        ...jU,
        burstAt: jU.chargeMs + jU.hitStopMs
      }
    }
    const QU = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function CU(UU, jU, eU) {
      const nU = document.createElement("canvas"),
        FU = Math.ceil(UU * jU);
      nU.width = FU, nU.height = FU;
      const OU = nU.getContext("2d");
      return OU && eU(OU, FU), {
        image: nU
      }
    }

    function mU(UU, jU) {
      return CU(16, jU, ((jU, eU) => {
        jU.fillStyle = UU, jU.fillRect(.3 * eU, 0, .4 * eU, eU)
      }))
    }

    function kU(UU, jU, eU) {
      return CU(14, eU, ((eU, nU) => {
        eU.fillStyle = jU, eU.fillRect(0, 0, nU, nU), eU.fillStyle = UU, eU.fillRect(0, 0, nU, .35 * nU)
      }))
    }

    function sU(UU, jU) {
      return CU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, jU, ((jU, eU) => {
        const nU = eU / 2;
        jU.fillStyle = UU, jU.beginPath();
        for (let UU = 0; UU < 10; UU++) {
          const eU = UU % 2 === 0 ? nU : .45 * nU,
            FU = -Math.PI / 2 + UU * Math.PI / 5;
          jU.lineTo(nU + Math.cos(FU) * eU, nU + Math.sin(FU) * eU)
        }
        jU.closePath(), jU.fill()
      }))
    }

    function bU(UU, jU) {
      return CU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, jU, ((jU, eU) => {
        const nU = jU.createRadialGradient(eU / 2, eU / 2, 0, eU / 2, eU / 2, eU / 2);
        nU.addColorStop(0, "rgba(255,255,255,1)"), nU.addColorStop(.25, UU), nU.addColorStop(1, "rgba(0,0,0,0)"), jU.fillStyle = nU, jU.fillRect(0, 0, eU, eU)
      }))
    }
    const MU = {
      classic: UU => [mU("#e63946", UU), mU("#ffffff", UU), mU("#ffd166", UU), mU("#2a9d8f", UU), sU("#ffd166", UU, 14)],
      blocks: UU => [kU("#6abe30", "#8a5a33", UU), kU("#8a5a33", "#6d4426", UU), kU("#9da3a6", "#7b8083", UU), kU("#7ff3f0", "#3fb7c0", UU)],
      sweater: UU => [bU("#ffffff", UU, 18), bU("#dff3ff", UU, 12), sU("#ffffff", UU, 12)],
      festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((jU => function(UU, jU) {
        return CU(26, jU, ((jU, eU) => {
          jU.font = `${Math.round(.8*eU)}px sans-serif`, jU.textAlign = "center", jU.textBaseline = "middle", jU.fillText(UU, eU / 2, eU / 2 + .05 * eU)
        }))
      }(jU, UU)))
    };
    const xU = {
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

    function vU(UU) {
      let [jU, eU] = UU;
      return jU + Math.random() * (eU - jU)
    }

    function PU(UU) {
      return UU[Math.floor(Math.random() * UU.length)]
    }
    class dU {
      constructor(UU, jU) {
        var eU, nU, FU;
        this.canvas = UU, this.options = jU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.yu = UU => {
          const jU = Math.min(UU - this.lastAt, 50);
          this.lastAt = UU, this.spawnLingering(jU), this.step(jU), this.draw();
          const eU = UU < this.embersUntil || UU < this.rainUntil;
          this.frame = this.particles.length > 0 || eU ? requestAnimationFrame(this.yu) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, jU.phone ? 1.5 : 2), this.sprites = (eU = jU.wrap, nU = QU[jU.tier], FU = this.scale, {
          burst: MU[eU](FU),
          spark: bU(nU, FU),
          rain: [sU("#ffc83d", FU, 16), mU("#ffc83d", FU), mU("#fff1b8", FU)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: UU,
          clientHeight: jU
        } = this.canvas;
        this.canvas.width = Math.round(UU * this.scale), this.canvas.height = Math.round(jU * this.scale)
      }
      count(UU) {
        return Math.round(this.options.phone ? UU / 2 : UU)
      }
      add(UU) {
        this.particles.push({
          motion: "fall",
          fY: 0,
          dW: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: UU.x,
          fromY: UU.y,
          toX: UU.x,
          toY: UU.y,
          floorY: 1 / 0,
          additive: !1,
          ...UU,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(UU, jU, eU) {
        for (let nU = 0; nU < this.count(18 + 8 * this.options.tier); nU++) {
          const nU = Math.random() * Math.PI * 2,
            FU = vU([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: UU,
            y: jU,
            fromX: UU + Math.cos(nU) * FU,
            fromY: jU + Math.sin(nU) * FU,
            size: vU([.5, 1]),
            lifeMs: eU * vU([.55, 1]),
            additive: !0
          })
        }
      }
      burst(UU, jU, eU, nU) {
        const FU = xU[this.options.wrap];
        for (let OU = 0; OU < this.count(eU); OU++) {
          const eU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            OU = vU(FU.speed);
          this.add({
            sprite: PU(this.sprites.burst),
            x: UU + 30 * (Math.random() - .5),
            y: jU,
            fY: Math.cos(eU) * OU,
            dW: Math.sin(eU) * OU,
            gravity: FU.gravity,
            drag: FU.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: FU.flutter ? vU([8, 16]) : 0,
            size: vU([.7, 1.15]),
            lifeMs: vU(FU.lifeMs),
            floorY: FU.bounce ? nU : 1 / 0
          })
        }
        for (let OU = 0; OU < this.count(16 + 8 * this.options.tier); OU++) {
          const eU = Math.random() * Math.PI * 2,
            nU = vU([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: UU,
            y: jU,
            fY: Math.cos(eU) * nU,
            dW: Math.sin(eU) * nU,
            gravity: 200,
            drag: .05,
            size: vU([.4, .9]),
            lifeMs: vU([350, 700]),
            additive: !0
          })
        }
      }
      linger(UU, jU, eU) {
        const nU = performance.now();
        this.embersX = UU, this.embersUntil = nU + jU, this.rainUntil = eU ? nU + Math.min(jU, 1800) : 0, this.wake()
      }
      spawnLingering(UU) {
        const {
          clientWidth: jU,
          clientHeight: eU
        } = this.canvas, nU = performance.now(), FU = (nU < this.embersUntil ? this.count(14) : 0) + (nU < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += FU * UU / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, nU < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: PU(this.sprites.rain),
          x: Math.random() * jU,
          y: -20,
          fY: 60 * (Math.random() - .5),
          dW: vU([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: vU([6, 12]),
          size: vU([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(jU, 420),
          y: eU * vU([.55, .8]),
          fY: 20 * (Math.random() - .5),
          dW: -vU([30, 70]),
          drag: .6,
          size: vU([.3, .6]),
          lifeMs: vU([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var UU;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (UU = this.context) || void 0 === UU || UU.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.yu), this.canvas.style.visibility = "visible")
      }
      step(UU) {
        const jU = UU / 1e3;
        let eU = 0;
        for (const nU of this.particles)
          if (nU.ageMs += UU, !(nU.ageMs >= nU.lifeMs)) {
            if ("converge" === nU.motion) {
              const UU = nU.ageMs / nU.lifeMs,
                jU = UU * UU * UU;
              nU.x = nU.fromX + (nU.toX - nU.fromX) * jU, nU.y = nU.fromY + (nU.toY - nU.fromY) * jU
            } else {
              const UU = Math.pow(1 - nU.drag, jU);
              nU.fY *= UU, nU.dW = nU.dW * UU + nU.gravity * jU, nU.x += nU.fY * jU, nU.y += nU.dW * jU, nU.y > nU.floorY && nU.dW > 0 && (nU.y = nU.floorY, nU.dW *= -.35, nU.fY *= .6, nU.floorY = 1 / 0)
            }
            nU.rotation += nU.spin * jU, nU.flutter += nU.flutterSpeed * jU, this.particles[eU++] = nU
          } this.particles.length = eU
      }
      draw() {
        const UU = this.context;
        if (UU) {
          UU.setTransform(1, 0, 0, 1, 0, 0), UU.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const jU of this.particles) {
            const eU = jU.ageMs / jU.lifeMs,
              nU = "converge" === jU.motion ? .35 + .65 * eU : Math.min(1, 4 * (1 - eU)),
              FU = jU.size,
              OU = Math.cos(jU.rotation) * FU,
              pU = Math.sin(jU.rotation) * FU,
              KU = 0 === jU.flutterSpeed ? 1 : Math.cos(jU.flutter);
            UU.globalAlpha = nU, UU.globalCompositeOperation = jU.additive ? "lighter" : "source-over", UU.setTransform(OU * KU, pU * KU, -pU, OU, jU.x * this.scale, jU.y * this.scale);
            const {
              image: TU
            } = jU.sprite;
            UU.drawImage(TU, -TU.width / 2, -TU.height / 2)
          }
          UU.globalAlpha = 1, UU.globalCompositeOperation = "source-over"
        }
      }
    }
    var Uj = eU(4247),
      jj = eU(2089),
      ej = eU(2098),
      nj = eU(3361);
    var Fj = eU(4880);
    const Oj = 5e3;

    function pj(UU) {
      let {
        request: jU
      } = UU;
      const {
        t: eU
      } = (0, pU.P)(), {
        userContext: FU
      } = (0, aU.b)(), {
        gift: tU,
        preview: RU
      } = jU, {
        isTouchScreen: LU
      } = (0, KU.p)(["isTouchScreen"]), SU = function(UU) {
        var jU;
        const eU = VU.h.find((jU => jU.id === UU));
        return null !== (jU = null === eU || void 0 === eU ? void 0 : eU.id) && void 0 !== jU ? jU : "classic"
      }(tU.wrap), cU = (BU = tU.gems) >= yU[3] ? 3 : BU >= yU[2] ? 2 : 1;
      var BU;
      const ZU = `${SU}:t${cU}`,
        [rU] = (0, nU.useState)((() => function(UU, jU) {
          const [eU] = UU.cosmeticPacks;
          let nU = null;
          if ((0, Uj.g)(UU) ? nU = "rank" : void 0 === eU && UU.premiumCurrency > 0 && (nU = "gems"), void 0 === eU) return {
            cosmetics: jU,
            badge: nU
          };
          const FU = (0, jj.e)(eU),
            OU = void 0 === FU ? void 0 : ej.e[FU];
          if (void 0 !== OU) return {
            cosmetics: OU.cosmetics,
            badge: nU
          };
          const pU = {
              ...jU
            },
            KU = new Set;
          for (const TU of (0, nj.h)(eU)) {
            const [UU, jU] = TU.split("|");
            KU.has(UU) || (KU.add(UU), pU[UU] = jU)
          }
          return {
            cosmetics: pU,
            badge: nU
          }
        }(tU.items, {
          ...FU.getPlayerCosmetics()
        }))),
        [IU, GU] = (0, nU.useState)("arrive"),
        [iU, CU] = (0, nU.useState)(0),
        [mU, kU] = (0, nU.useState)(!1),
        [sU, bU] = (0, nU.useState)(!1),
        [MU, xU] = (0, nU.useState)(!1),
        vU = (0, nU.useRef)(null),
        PU = (0, nU.useRef)(null),
        pj = {
          box: (0, nU.useRef)(null),
          body: (0, nU.useRef)(null),
          lid: (0, nU.useRef)(null),
          seam: (0, nU.useRef)(null),
          character: (0, nU.useRef)(null),
          ring: (0, nU.useRef)(null),
          beam: (0, nU.useRef)(null),
          flash: (0, nU.useRef)(null),
          shake: (0, nU.useRef)(null),
          canvas: (0, nU.useRef)(null)
        };
      (0, zU.g)("paused"), (0, nU.useEffect)((() => {
        const UU = setTimeout((() => {
          xU(!0)
        }), Oj);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, nU.useEffect)((() => {
        const UU = (0, Fj.b)(),
          eU = pj.canvas.current,
          nU = eU && !UU ? new dU(eU, {
            wrap: SU,
            tier: cU,
            phone: LU
          }) : null,
          FU = () => {
            null === nU || void 0 === nU || nU.resize()
          };
        window.addEventListener("resize", FU),
          function(UU) {
            for (const jU of ["wobble", "pop", "sparkle", "sting"]) EU.soundManager.preload(YU(jU, UU))
          }(cU), GU("arrive");
        const OU = new hU({
          box: pj.box.current,
          body: pj.body.current,
          lid: pj.lid.current,
          seam: pj.seam.current,
          character: pj.character.current,
          ring: pj.ring.current,
          beam: pj.beam.current,
          flash: pj.flash.current,
          shake: pj.shake.current
        }, {
          tier: cU,
          timeline: gU(cU),
          reducedMotion: UU,
          fx: nU,
          onPhase: GU,
          onOpened: () => {
            var UU;
            RU || ((0, TU.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: ZU
            }), null === (UU = jU.onOpened) || void 0 === UU || UU.call(jU))
          }
        });
        return PU.current = OU, OU.arrive(), () => {
          window.removeEventListener("resize", FU), OU.dispose(), nU && (! function(UU) {
            if (UU.frameMs.length < 10) return;
            const jU = [...UU.frameMs].sort(((UU, jU) => UU - jU)),
              eU = {
                frames: jU.length,
                medianFps: Math.round(1e3 / Math.max(jU[Math.floor(jU.length / 2)], 1)),
                p95FrameMs: Math.round(jU[Math.floor(.95 * jU.length)])
              };
            window.giftOpeningFrames = eU, console.info("[gift-opening] frames", eU)
          }(nU), nU.stop())
        }
      }), [iU]);
      const Kj = () => {
          (0, DU.c)(jU)
        },
        Tj = () => {
          var UU;
          RU || (0, TU.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${ZU}:${IU}`
          }), null === (UU = PU.current) || void 0 === UU || UU.skip()
        },
        wj = mU || MU,
        qj = "arrive" === IU || "wait" === IU || "charge" === IU,
        uj = "charge" === IU || "reveal" === IU || "card" === IU || "wait" === IU && wj,
        Aj = {
          "--gift-tier": QU[cU]
        };
      return (0, fU.jsx)(qU.d, {
        className: "GiftOpeningScreen",
        close: "done" === IU ? Kj : uj ? Tj : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, fU.jsxs)("div", {
          className: OU()("GiftOpening", `GiftOpeningTier${cU}`, `GiftOpeningPhase_${IU}`),
          style: Aj,
          ref: pj.shake,
          children: [(0, fU.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, fU.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, fU.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, fU.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: pj.beam
            }), (0, fU.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: pj.character,
              children: [(0, fU.jsx)(JU.b, {
                ref: vU,
                framing: "store",
                owner: "other",
                turntableFromYaw: qj ? null : wU.b.store.yaw,
                onReady: () => {
                  var UU, jU;
                  null === (UU = vU.current) || void 0 === UU || UU.resetCamera(), null === (jU = vU.current) || void 0 === jU || jU.setAllCosmetics(rU.cosmetics)
                },
                onDrawn: () => {
                  kU(!0)
                },
                onSetupFailed: () => {
                  bU(!0)
                }
              }), !qj && sU && (0, fU.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, fU.jsx)(WU.b, {
                  cosmetics: rU.cosmetics
                })
              }), rU.badge && (0, fU.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === rU.badge ? (0, fU.jsx)(lU.h, {}) : (0, fU.jsx)(AU.c, {
                  name: "bolt"
                })
              })]
            }), (0, fU.jsx)(HU, {
              wrap: SU,
              className: OU()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === IU
              }),
              rootRef: pj.box,
              bodyRef: pj.body,
              lidRef: pj.lid,
              seamRef: pj.seam
            }), (0, fU.jsx)("div", {
              className: "GiftOpeningRing",
              ref: pj.ring
            })]
          }), (0, fU.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: pj.canvas
          }), (0, fU.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: pj.flash
          }), qj && (0, fU.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, fU.jsx)("div", {
              className: "SmallTextBold",
              children: eU("giftOpening:sentYou", {
                name: tU.senderName
              })
            }), (0, fU.jsx)(XU, {
              gift: tU
            })]
          }), "wait" === IU && wj && (0, fU.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: eU("giftOpening:tapToOpen")
          }), (0, fU.jsx)(NU, {
            gift: tU,
            shown: "card" === IU || "done" === IU
          }), "done" !== IU && (0, fU.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": eU("giftOpening:tapToOpen"),
            onClick: () => {
              var UU;
              ("wait" !== IU || wj) && (null === (UU = PU.current) || void 0 === UU || UU.tap())
            }
          }), uj && (0, fU.jsxs)(uU.i, {
            className: "GiftOpeningSkip",
            onClick: Tj,
            children: [eU("giftOpening:skip"), " ", (0, fU.jsx)(AU.c, {
              name: "arrow-right"
            })]
          }), "done" === IU && (0, fU.jsx)(oU, {
            gift: tU,
            preview: RU,
            analyticsValue: ZU,
            onReplay: () => {
              CU(iU + 1)
            },
            onClose: Kj
          })]
        })
      })
    }
  },
  38943: (UU, jU, eU) => {
    eU.d(jU, {
      b: () => FU
    });
    var nU = eU(3454);

    function FU(UU) {
      return UU === (0, nU.h)().WG ? (0, nU.h)().rG : UU
    }
  },
  38931: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      soundManager: () => XU,
      soundVolumes: () => SU
    });
    var nU = eU(13544),
      FU = eU(938),
      OU = eU(8051),
      pU = eU(13538),
      KU = eU(38939),
      TU = eU(38993),
      wU = eU(38943),
      qU = eU(486),
      uU = eU.n(qU),
      AU = eU(3454),
      lU = eU(38984),
      JU = eU(22),
      WU = eU(15),
      aU = eU(38947),
      zU = eU(38949),
      fU = eU(38957),
      tU = eU(38959),
      HU = eU(38969),
      DU = eU(38974),
      RU = eU(38980);
    const LU = new Set(["note"]),
      SU = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const cU = {
      stop: () => cU,
      fade: () => cU,
      rate: () => cU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => cU,
      setPannerAttr: () => cU,
      setPosition: () => cU,
      setMuffle: () => cU
    };
    class NU {
      constructor(UU, jU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new TU.e, this._volumeMultiplier.setMultiplierType("globalVolume", jU), this._howl = (0, KU.countDecodesAs)(new OU.Howl({
          src: [...(0, nU.r)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const jU = this._howl.play(pU.b);
        UU && this._howl.loop(!0, jU);
        let eU = 1;
        (0, pU.c)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), jU);
        const nU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(jU), nU
          },
          fade: (UU, eU, FU) => {
            var OU;
            return null === (OU = this.liveHowl()) || void 0 === OU || OU.fade(UU, eU, FU, jU), nU
          },
          rate: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.rate(UU, jU), nU
          },
          stopsAtOnce: () => this._howl.playing(jU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(jU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(jU) ? 1e3 * this._howl.duration(jU) / this._howl.rate(jU) : 0,
          getVolume: () => eU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => eU,
          setRelativeVolume: UU => {
            if (UU > 1) throw new Error("Volume should be <= 1");
            eU = WU.e.get("soundOnFromAd") ? UU : 0;
            const FU = this.liveHowl();
            return FU && (0, pU.c)(FU, Math.min(1, eU * this._volumeMultiplier.getTotalMultipliedVal()), jU), nU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: eU,
              coneOuterAngle: FU = 360,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            } = UU;
            return this._setPannerAttr({
              id: jU,
              coneInnerAngle: eU,
              coneOuterAngle: FU,
              coneOuterGain: OU,
              distanceModel: pU,
              maxDistance: KU,
              panningModel: TU,
              refDistance: wU,
              rolloffFactor: qU
            }), nU
          },
          setPosition: UU => {
            var eU;
            return null === (eU = this.liveHowl()) || void 0 === eU || eU.pos(UU[2], UU[1], UU[0], jU), nU
          },
          setMuffle: UU => {
            const eU = this.liveHowl();
            return eU && (0, RU.c)(eU, jU, UU), nU
          }
        };
        return nU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, pU.f)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: jU,
          coneInnerAngle: eU = 360,
          coneOuterAngle: nU = 360,
          coneOuterGain: FU = 0,
          distanceModel: OU = "inverse",
          maxDistance: pU = 1e3,
          panningModel: KU = "HRTF",
          refDistance: TU = lU.e,
          rolloffFactor: wU = 1
        } = UU;
        const qU = this.liveHowl();
        if (null === qU) return;
        qU.pannerAttr({
          coneOuterAngle: nU
        }, jU);
        const uU = {
          coneInnerAngle: eU,
          coneOuterAngle: nU,
          coneOuterGain: FU,
          distanceModel: OU,
          maxDistance: pU,
          panningModel: KU,
          refDistance: TU,
          rolloffFactor: wU
        };
        qU.pannerAttr(uU, jU)
      }
    }
    const XU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new aU.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, JU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
          const jU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const eU of jU) eU.setGlobalVolume(UU)
        }))
      }
      play(UU, jU) {
        var eU;
        let OU, pU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (eU = (0, AU.h)()) || void 0 === eU ? void 0 : eU.rG,
          KU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lU.d,
          TU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lU.e,
          qU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var JU;
        (0, AU.h)() ? OU = !!Array.isArray(pU) || (0, wU.b)(pU) !== (null === (JU = (0, AU.h)()) || void 0 === JU ? void 0 : JU.rG): OU = !1;
        const WU = (0, nU.j)(UU),
          zU = this.loadSound(OU ? this.spatialSounds : this.stereoSounds, UU);
        if (!OU) {
          const UU = zU.play(qU);
          return UU.setRelativeVolume(jU), UU
        }
        const fU = (0, AU.h)(),
          tU = Array.isArray(pU) ? pU : fU.OE.jR(pU),
          HU = fU.OE.jR(fU.rG);
        if (!tU || uU().sqrDist(tU, HU) > KU * KU) return cU;
        let RU;
        if (!qU) {
          if (!this.spatialVoices.admit({
              group: LU.has(WU) ? null : (0, aU.h)(UU),
              loudness: (0, aU.f)(jU, uU().Xq(tU, HU), TU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, jU;
                return null !== (UU = null === (jU = RU) || void 0 === jU ? void 0 : jU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = RU) || void 0 === UU || UU.stop()
              }
            })) return cU
        }
        return RU = zU.play(qU), RU.setRelativeVolume(jU), RU.setPannerAttr({
          refDistance: TU
        }), RU.setPosition([tU[0], tU[1] + FU.g.Tl * FU.g.playerEyeToHeightRatio, tU[2]]), !qU && (0, DU.m)() && (0, DU.i)(WU, UU, tU[0] - HU[0], tU[2] - HU[2]), RU
      }
      preload(UU) {
        const jU = (0, nU.m)(UU) ? [UU] : (0, nU.t)(UU);
        if (0 === jU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const eU of jU) this.loadSound(this.stereoSounds, eU)
      }
      preloadAtIdle(UU) {
        let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : tU.e;
        const eU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const FU of eU) this.idlePreloads.add(FU);
        const nU = this.idlePreloadGeneration;
        (0, fU.b)(eU, {
          ...jU,
          ZU: () => nU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (jU) {
              return Promise.reject(jU)
            }
          }
        })
      }
      loadSound(UU, jU) {
        const eU = UU[jU];
        if (eU) return eU;
        const FU = this.makeSound(UU, jU);
        for (const pU of null !== (OU = (0, nU.q)(jU)) && void 0 !== OU ? OU : []) {
          var OU;
          UU[pU] || this.makeSound(UU, pU)
        }
        return FU
      }
      makeSound(UU, jU) {
        (0, tU.i)(jU);
        const eU = new NU(jU, WU.e.get("soundVolume"));
        return UU[jU] = eU, eU
      }
      freeSoundsAfterGame() {
        (0, HU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [jU, eU] of Object.entries(UU)) !zU.d.has((0, nU.j)(jU)) && eU.loaded() && (eU.unloadOnceIdle(), delete UU[jU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);