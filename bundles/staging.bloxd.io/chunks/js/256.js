export const id = 256;
export const ids = [255, 256];
export const modules = {
  41024: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      GiftOpening: () => ny
    });
    var kO = EO(58),
      LO = EO(1230),
      zO = EO.n(LO),
      nO = EO(1358),
      dO = EO(21),
      BO = EO(1787),
      HO = EO(38235),
      QO = EO(6501),
      hO = EO(1768),
      VO = EO(1674),
      tO = EO(4038),
      gO = EO(4606),
      wO = EO(4028),
      bO = EO(1284),
      DO = EO(5658),
      UO = EO(1265);
    const RO = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function KO(OO) {
      let {
        wrap: yO,
        className: EO,
        rootRef: kO,
        bodyRef: LO,
        lidRef: nO,
        seamRef: dO
      } = OO;
      const BO = RO[yO];
      return (0, UO.jsxs)("div", {
        className: zO()("GiftBox", `GiftBoxWrap_${yO}`, EO),
        ref: kO,
        children: [(0, UO.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, UO.jsxs)("div", {
          className: "GiftBoxBody",
          ref: LO,
          children: [(0, UO.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, UO.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [BO && (0, UO.jsx)("span", {
                className: "GiftBoxPrint",
                children: BO
              }), "blocks" === yO && (0, UO.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, UO.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, UO.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, UO.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, UO.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, UO.jsxs)("div", {
              className: "GiftBoxLid",
              ref: nO,
              children: [(0, UO.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, UO.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, UO.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, UO.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, UO.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, UO.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, UO.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, UO.jsx)("div", {
            className: "GiftBoxSeam",
            ref: dO
          })]
        })]
      })
    }
    var cO = EO(6271),
      FO = EO(4756),
      fO = EO(3871);

    function GO(OO, yO) {
      const [EO] = yO.cosmeticPacks;
      return void 0 !== EO ? (0, fO.f)(EO) : yO.superDays > 0 ? OO("paymentHistory:superRankDays", {
        count: yO.superDays
      }) : yO.hyperDays > 0 ? OO("paymentHistory:hyperRankDays", {
        count: yO.hyperDays
      }) : void 0 !== yO.seasonPassLevel ? OO("paymentHistory:seasonPassLevel", {
        level: yO.seasonPassLevel
      }) : OO("paymentHistory:premiumCurrency", {
        count: yO.premiumCurrency
      })
    }

    function ZO(OO) {
      var yO, EO;
      const {
        t: kO
      } = (0, nO.B)(), LO = (0, FO.i)(null !== (yO = OO.message) && void 0 !== yO ? yO : "");
      return null === LO ? null : kO(LO.key, {
        name: OO.recipientName,
        tier: null !== (EO = OO.tierLabel) && void 0 !== EO ? EO : ""
      })
    }

    function vO(OO) {
      let {
        gift: yO,
        shown: EO
      } = OO;
      const {
        t: kO
      } = (0, nO.B)(), LO = ZO(yO);
      return (0, UO.jsxs)("div", {
        className: zO()("GiftOpeningCard", {
          GiftOpeningCardShown: EO
        }),
        children: [(0, UO.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: GO(kO, yO.items)
        }), null !== LO && (0, UO.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: LO
        }), (0, UO.jsx)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: yO.senderName
        })]
      })
    }

    function JO(OO) {
      let {
        gift: yO
      } = OO;
      const EO = ZO(yO);
      return null === EO ? null : (0, UO.jsx)("div", {
        className: "GiftOpeningIntroMessage SmallTextLight",
        children: `"${EO}"`
      })
    }

    function pO(OO) {
      let {
        gift: yO,
        preview: EO,
        analyticsValue: kO,
        onReplay: LO,
        onClose: zO
      } = OO;
      const {
        t: HO
      } = (0, nO.B)(), {
        gameState: QO
      } = (0, dO.r)(["gameState"]), tO = !EO && yO.items.cosmeticPacks.length > 0 && !(0, dO.h)(QO);
      return (0, UO.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [EO && (0, UO.jsxs)(hO.d, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: LO,
          children: [(0, UO.jsx)(VO.c, {
            name: "rotate-right"
          }), " ", HO("giftOpening:replay")]
        }), tO && (0, UO.jsx)(hO.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, BO.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: kO
            }), (0, fO.l)(), zO()
          },
          children: HO("general:customize")
        }), (0, UO.jsx)(hO.d, {
          className: "GiftOpeningButton",
          padDefaultFocus: !tO,
          touchPressOn: "pointerup",
          onClick: zO,
          children: HO(EO ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var mO = EO(37505);
    const jO = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      sO = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      oO = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function iO(OO, yO) {
      return "sting" === OO ? jO[yO] : sO[OO]
    }

    function lO(OO, yO) {
      let EO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        mO.soundManager.play(iO(OO, yO), oO[OO]).rate(Math.pow(2, 2 * EO / 12))
      } catch (kO) {
        console.warn("[gift-opening] a sound failed to play", kO)
      }
    }
    const TO = "cubic-bezier(0.22, 1, 0.36, 1)";
    class uO {
      constructor(OO, yO) {
        this.parts = OO, this.options = yO, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(OO) {
        this.phase = OO, this.options.onPhase(OO)
      }
      at(OO, yO) {
        this.timers.push(setTimeout(yO, OO))
      }
      animate(OO, yO, EO) {
        this.animations.push(OO.animate(yO, {
          fill: "forwards",
          ...EO
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: OO,
          reducedMotion: yO
        } = this.options, EO = yO ? [{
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
        this.animate(this.parts.body, EO, {
          duration: yO ? 200 : OO.arriveMs,
          fill: "none"
        }), this.at(yO ? 200 : OO.arriveMs, (() => {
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
        }), lO("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: OO,
          tier: yO,
          fx: EO
        } = this.options;
        this.setPhase("charge");
        const kO = OO.wobbles,
          LO = OO.burstAt,
          zO = (OO.chargeMs - 80) / kO.length,
          nO = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / LO
          }];
        kO.forEach(((OO, EO) => {
          const kO = 80 + EO * zO;
          nO.push({
            transform: `rotate(${OO}deg) translateX(${.3*OO}px)`,
            offset: (kO + .3 * zO) / LO
          }), nO.push({
            transform: `rotate(${-OO}deg) translateX(${.3*-OO}px)`,
            offset: (kO + .75 * zO) / LO
          }), this.at(kO, (() => {
            lO("wobble", yO, EO)
          }))
        })), nO.push({
          transform: "rotate(0deg)",
          offset: OO.chargeMs / LO
        }), nO.push({
          transform: "scale(1.12, 0.84)",
          offset: (OO.chargeMs + 40) / LO
        }), nO.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, nO, {
          duration: LO
        });
        const dO = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        kO.forEach(((OO, yO) => {
          const EO = (yO + 1) / (kO.length + .5);
          dO.push({
            opacity: EO,
            transform: `translate(-50%, -50%) scale(${.7+.5*EO})`,
            offset: (80 + (yO + 1) * zO) / LO
          })
        })), dO.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, dO, {
          duration: LO,
          easing: "linear"
        });
        const BO = this.parts.box.querySelector(".GiftBoxCracks");
        BO && this.animate(BO, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: LO,
          easing: "steps(3, end)"
        });
        const {
          x: HO,
          y: QO
        } = this.boxCentre();
        null === EO || void 0 === EO || EO.charge(HO, QO, OO.chargeMs), this.at(LO, (() => {
          this.burst(LO)
        }))
      }
      boxCentre() {
        const OO = this.parts.box.getBoundingClientRect();
        return {
          x: OO.left + OO.width / 2,
          y: OO.top + .45 * OO.height,
          floorY: OO.bottom
        }
      }
      burst(OO) {
        const {
          timeline: yO,
          tier: EO,
          fx: kO
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const LO = yO => Math.max(0, yO - OO),
          zO = {
            duration: 620,
            easing: TO
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], zO);
        for (const HO of this.parts.lid.querySelectorAll(":scope > *")) this.animate(HO, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], zO);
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
            easing: TO
          }), yO.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: yO.flashAlpha,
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
            easing: TO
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
            easing: TO
          }), yO.kickPx > 0) {
          const OO = yO.kickPx;
          this.animate(this.parts.shake, [{
            transform: "none"
          }, {
            transform: `translate(${OO}px, ${-OO}px)`
          }, {
            transform: `translate(${.7*-OO}px, ${.5*OO}px)`
          }, {
            transform: `translate(${.4*OO}px, ${.3*OO}px)`
          }, {
            transform: "none"
          }], {
            duration: 300,
            easing: "linear",
            fill: "none"
          })
        }
        lO("pop", EO), lO("sparkle", EO, 2);
        const {
          x: nO,
          y: dO,
          floorY: BO
        } = this.boxCentre();
        null === kO || void 0 === kO || kO.burst(nO, dO, yO.burstParticles, BO), this.at(LO(yO.revealAt), (() => {
          this.reveal()
        })), this.at(LO(yO.cardAt), (() => {
          this.setPhase("card")
        })), this.at(LO(yO.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: OO,
          tier: yO,
          fx: EO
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
          easing: TO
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
        }), lO("sting", yO), null === EO || void 0 === EO || EO.linger(this.boxCentre().x, OO.buttonsAt - OO.revealAt + 1500, OO.rain)
      }
      skip() {
        var OO;
        (this.clearTimers(), this.cancelAnimations(), this.popped) || (null === (OO = this.options.fx) || void 0 === OO || OO.clear());
        this.markOpened(), this.parts.body.style.opacity = "0", this.parts.character.style.opacity = "1", this.parts.character.style.transform = "none", this.setPhase("done")
      }
      cancelAnimations() {
        for (const OO of this.animations) OO.cancel();
        this.animations = []
      }
      clearTimers() {
        for (const OO of this.timers) clearTimeout(OO);
        this.timers = []
      }
      dispose() {
        this.clearTimers(), this.cancelAnimations(), this.parts.body.style.removeProperty("opacity"), this.parts.character.style.removeProperty("opacity"), this.parts.character.style.removeProperty("transform")
      }
    }
    var qO = EO(4760);
    const xO = {
      2: 500,
      3: 1200
    };
    const NO = {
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

    function IO(OO) {
      const yO = NO[OO];
      return {
        ...yO,
        burstAt: yO.chargeMs + yO.hitStopMs
      }
    }
    const YO = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function XO(OO, yO, EO) {
      const kO = document.createElement("canvas"),
        LO = Math.ceil(OO * yO);
      kO.width = LO, kO.height = LO;
      const zO = kO.getContext("2d");
      return zO && EO(zO, LO), {
        image: kO
      }
    }

    function aO(OO, yO) {
      return XO(16, yO, ((yO, EO) => {
        yO.fillStyle = OO, yO.fillRect(.3 * EO, 0, .4 * EO, EO)
      }))
    }

    function CO(OO, yO, EO) {
      return XO(14, EO, ((EO, kO) => {
        EO.fillStyle = yO, EO.fillRect(0, 0, kO, kO), EO.fillStyle = OO, EO.fillRect(0, 0, kO, .35 * kO)
      }))
    }

    function PO(OO, yO) {
      return XO(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, yO, ((yO, EO) => {
        const kO = EO / 2;
        yO.fillStyle = OO, yO.beginPath();
        for (let OO = 0; OO < 10; OO++) {
          const EO = OO % 2 === 0 ? kO : .45 * kO,
            LO = -Math.PI / 2 + OO * Math.PI / 5;
          yO.lineTo(kO + Math.cos(LO) * EO, kO + Math.sin(LO) * EO)
        }
        yO.closePath(), yO.fill()
      }))
    }

    function rO(OO, yO) {
      return XO(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, yO, ((yO, EO) => {
        const kO = yO.createRadialGradient(EO / 2, EO / 2, 0, EO / 2, EO / 2, EO / 2);
        kO.addColorStop(0, "rgba(255,255,255,1)"), kO.addColorStop(.25, OO), kO.addColorStop(1, "rgba(0,0,0,0)"), yO.fillStyle = kO, yO.fillRect(0, 0, EO, EO)
      }))
    }
    const WO = {
      classic: OO => [aO("#e63946", OO), aO("#ffffff", OO), aO("#ffd166", OO), aO("#2a9d8f", OO), PO("#ffd166", OO, 14)],
      blocks: OO => [CO("#6abe30", "#8a5a33", OO), CO("#8a5a33", "#6d4426", OO), CO("#9da3a6", "#7b8083", OO), CO("#7ff3f0", "#3fb7c0", OO)],
      sweater: OO => [rO("#ffffff", OO, 18), rO("#dff3ff", OO, 12), PO("#ffffff", OO, 12)],
      festive: OO => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((yO => function(OO, yO) {
        return XO(26, yO, ((yO, EO) => {
          yO.font = `${Math.round(.8*EO)}px sans-serif`, yO.textAlign = "center", yO.textBaseline = "middle", yO.fillText(OO, EO / 2, EO / 2 + .05 * EO)
        }))
      }(yO, OO)))
    };
    const AO = {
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

    function eO(OO) {
      let [yO, EO] = OO;
      return yO + Math.random() * (EO - yO)
    }

    function SO(OO) {
      return OO[Math.floor(Math.random() * OO.length)]
    }
    class MO {
      constructor(OO, yO) {
        var EO, kO, LO;
        this.canvas = OO, this.options = yO, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.xh = OO => {
          const yO = Math.min(OO - this.lastAt, 50);
          this.lastAt = OO, this.spawnLingering(yO), this.step(yO), this.draw();
          const EO = OO < this.embersUntil || OO < this.rainUntil;
          this.frame = this.particles.length > 0 || EO ? requestAnimationFrame(this.xh) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = OO.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, yO.phone ? 1.5 : 2), this.sprites = (EO = yO.wrap, kO = YO[yO.tier], LO = this.scale, {
          burst: WO[EO](LO),
          spark: rO(kO, LO),
          rain: [PO("#ffc83d", LO, 16), aO("#ffc83d", LO), aO("#fff1b8", LO)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: OO,
          clientHeight: yO
        } = this.canvas;
        this.canvas.width = Math.round(OO * this.scale), this.canvas.height = Math.round(yO * this.scale)
      }
      count(OO) {
        return Math.round(this.options.phone ? OO / 2 : OO)
      }
      add(OO) {
        this.particles.push({
          motion: "fall",
          Tm: 0,
          vy: 0,
          gravity: 0,
          drag: 0,
          rotation: Math.random() * Math.PI * 2,
          spin: 0,
          flutterSpeed: 0,
          fromX: OO.x,
          fromY: OO.y,
          toX: OO.x,
          toY: OO.y,
          floorY: 1 / 0,
          additive: !1,
          ...OO,
          flutter: Math.random() * Math.PI * 2,
          ageMs: 0
        }), this.wake()
      }
      charge(OO, yO, EO) {
        for (let kO = 0; kO < this.count(18 + 8 * this.options.tier); kO++) {
          const kO = Math.random() * Math.PI * 2,
            LO = eO([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: OO,
            y: yO,
            fromX: OO + Math.cos(kO) * LO,
            fromY: yO + Math.sin(kO) * LO,
            size: eO([.5, 1]),
            lifeMs: EO * eO([.55, 1]),
            additive: !0
          })
        }
      }
      burst(OO, yO, EO, kO) {
        const LO = AO[this.options.wrap];
        for (let zO = 0; zO < this.count(EO); zO++) {
          const EO = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            zO = eO(LO.speed);
          this.add({
            sprite: SO(this.sprites.burst),
            x: OO + 30 * (Math.random() - .5),
            y: yO,
            Tm: Math.cos(EO) * zO,
            vy: Math.sin(EO) * zO,
            gravity: LO.gravity,
            drag: LO.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: LO.flutter ? eO([8, 16]) : 0,
            size: eO([.7, 1.15]),
            lifeMs: eO(LO.lifeMs),
            floorY: LO.bounce ? kO : 1 / 0
          })
        }
        for (let zO = 0; zO < this.count(16 + 8 * this.options.tier); zO++) {
          const EO = Math.random() * Math.PI * 2,
            kO = eO([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: OO,
            y: yO,
            Tm: Math.cos(EO) * kO,
            vy: Math.sin(EO) * kO,
            gravity: 200,
            drag: .05,
            size: eO([.4, .9]),
            lifeMs: eO([350, 700]),
            additive: !0
          })
        }
      }
      linger(OO, yO, EO) {
        const kO = performance.now();
        this.embersX = OO, this.embersUntil = kO + yO, this.rainUntil = EO ? kO + Math.min(yO, 1800) : 0, this.wake()
      }
      spawnLingering(OO) {
        const {
          clientWidth: yO,
          clientHeight: EO
        } = this.canvas, kO = performance.now(), LO = (kO < this.embersUntil ? this.count(14) : 0) + (kO < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += LO * OO / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, kO < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: SO(this.sprites.rain),
          x: Math.random() * yO,
          y: -20,
          Tm: 60 * (Math.random() - .5),
          vy: eO([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: eO([6, 12]),
          size: eO([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(yO, 420),
          y: EO * eO([.55, .8]),
          Tm: 20 * (Math.random() - .5),
          vy: -eO([30, 70]),
          drag: .6,
          size: eO([.3, .6]),
          lifeMs: eO([1200, 2e3]),
          additive: !0
        })
      }
      clear() {
        var OO;
        this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (OO = this.context) || void 0 === OO || OO.clearRect(0, 0, this.canvas.width, this.canvas.height)
      }
      stop() {
        this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
      }
      wake() {
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.xh), this.canvas.style.visibility = "visible")
      }
      step(OO) {
        const yO = OO / 1e3;
        let EO = 0;
        for (const kO of this.particles)
          if (kO.ageMs += OO, !(kO.ageMs >= kO.lifeMs)) {
            if ("converge" === kO.motion) {
              const OO = kO.ageMs / kO.lifeMs,
                yO = OO * OO * OO;
              kO.x = kO.fromX + (kO.toX - kO.fromX) * yO, kO.y = kO.fromY + (kO.toY - kO.fromY) * yO
            } else {
              const OO = Math.pow(1 - kO.drag, yO);
              kO.Tm *= OO, kO.vy = kO.vy * OO + kO.gravity * yO, kO.x += kO.Tm * yO, kO.y += kO.vy * yO, kO.y > kO.floorY && kO.vy > 0 && (kO.y = kO.floorY, kO.vy *= -.35, kO.Tm *= .6, kO.floorY = 1 / 0)
            }
            kO.rotation += kO.spin * yO, kO.flutter += kO.flutterSpeed * yO, this.particles[EO++] = kO
          } this.particles.length = EO
      }
      draw() {
        const OO = this.context;
        if (OO) {
          OO.setTransform(1, 0, 0, 1, 0, 0), OO.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const yO of this.particles) {
            const EO = yO.ageMs / yO.lifeMs,
              kO = "converge" === yO.motion ? .35 + .65 * EO : Math.min(1, 4 * (1 - EO)),
              LO = yO.size,
              zO = Math.cos(yO.rotation) * LO,
              nO = Math.sin(yO.rotation) * LO,
              dO = 0 === yO.flutterSpeed ? 1 : Math.cos(yO.flutter);
            OO.globalAlpha = kO, OO.globalCompositeOperation = yO.additive ? "lighter" : "source-over", OO.setTransform(zO * dO, nO * dO, -nO, zO, yO.x * this.scale, yO.y * this.scale);
            const {
              image: BO
            } = yO.sprite;
            OO.drawImage(BO, -BO.width / 2, -BO.height / 2)
          }
          OO.globalAlpha = 1, OO.globalCompositeOperation = "source-over"
        }
      }
    }
    var Oy = EO(4004),
      yy = EO(1868),
      Ey = EO(1877),
      ky = EO(3074);
    var Ly = EO(4524);
    const zy = 5e3;

    function ny(OO) {
      let {
        request: yO
      } = OO;
      const {
        t: EO
      } = (0, nO.B)(), {
        userContext: LO
      } = (0, bO.d)(), {
        gift: RO,
        preview: FO
      } = yO, {
        isTouchScreen: fO
      } = (0, dO.r)(["isTouchScreen"]), GO = function(OO) {
        var yO;
        const EO = qO.j.find((yO => yO.id === OO));
        return null !== (yO = null === EO || void 0 === EO ? void 0 : EO.id) && void 0 !== yO ? yO : "classic"
      }(RO.wrap), ZO = (jO = RO.gems) >= xO[3] ? 3 : jO >= xO[2] ? 2 : 1;
      var jO;
      const sO = `${GO}:t${ZO}`,
        [oO] = (0, kO.useState)((() => function(OO, yO) {
          const [EO] = OO.cosmeticPacks;
          let kO = null;
          if ((0, Oy.f)(OO) ? kO = "rank" : void 0 === EO && OO.premiumCurrency > 0 && (kO = "gems"), void 0 === EO) return {
            cosmetics: yO,
            badge: kO
          };
          const LO = (0, yy.d)(EO),
            zO = void 0 === LO ? void 0 : Ey.b[LO];
          if (void 0 !== zO) return {
            cosmetics: zO.cosmetics,
            badge: kO
          };
          const nO = {
              ...yO
            },
            dO = new Set;
          for (const BO of (0, ky.f)(EO)) {
            const [OO, yO] = BO.split("|");
            dO.has(OO) || (dO.add(OO), nO[OO] = yO)
          }
          return {
            cosmetics: nO,
            badge: kO
          }
        }(RO.items, {
          ...LO.getPlayerCosmetics()
        }))),
        [lO, TO] = (0, kO.useState)("arrive"),
        [NO, XO] = (0, kO.useState)(0),
        [aO, CO] = (0, kO.useState)(!1),
        [PO, rO] = (0, kO.useState)(!1),
        WO = (0, kO.useRef)(null),
        AO = (0, kO.useRef)(null),
        eO = {
          box: (0, kO.useRef)(null),
          body: (0, kO.useRef)(null),
          lid: (0, kO.useRef)(null),
          seam: (0, kO.useRef)(null),
          character: (0, kO.useRef)(null),
          ring: (0, kO.useRef)(null),
          beam: (0, kO.useRef)(null),
          flash: (0, kO.useRef)(null),
          shake: (0, kO.useRef)(null),
          canvas: (0, kO.useRef)(null)
        };
      (0, DO.g)("paused"), (0, kO.useEffect)((() => {
        const OO = setTimeout((() => {
          rO(!0)
        }), zy);
        return () => {
          clearTimeout(OO)
        }
      }), []), (0, kO.useEffect)((() => {
        const OO = (0, Ly.b)(),
          EO = eO.canvas.current,
          kO = EO && !OO ? new MO(EO, {
            wrap: GO,
            tier: ZO,
            phone: fO
          }) : null,
          LO = () => {
            null === kO || void 0 === kO || kO.resize()
          };
        window.addEventListener("resize", LO),
          function(OO) {
            for (const yO of ["wobble", "pop", "sparkle", "sting"]) mO.soundManager.preload(iO(yO, OO))
          }(ZO), TO("arrive");
        const zO = new uO({
          box: eO.box.current,
          body: eO.body.current,
          lid: eO.lid.current,
          seam: eO.seam.current,
          character: eO.character.current,
          ring: eO.ring.current,
          beam: eO.beam.current,
          flash: eO.flash.current,
          shake: eO.shake.current
        }, {
          tier: ZO,
          timeline: IO(ZO),
          reducedMotion: OO,
          fx: kO,
          onPhase: TO,
          onOpened: () => {
            var OO;
            FO || ((0, BO.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: sO
            }), null === (OO = yO.onOpened) || void 0 === OO || OO.call(yO))
          }
        });
        return AO.current = zO, zO.arrive(), () => {
          window.removeEventListener("resize", LO), zO.dispose(), kO && (! function(OO) {
            if (OO.frameMs.length < 10) return;
            const yO = [...OO.frameMs].sort(((OO, yO) => OO - yO)),
              EO = {
                frames: yO.length,
                medianFps: Math.round(1e3 / Math.max(yO[Math.floor(yO.length / 2)], 1)),
                p95FrameMs: Math.round(yO[Math.floor(.95 * yO.length)])
              };
            window.giftOpeningFrames = EO, console.info("[gift-opening] frames", EO)
          }(kO), kO.stop())
        }
      }), [NO]);
      const SO = () => {
          (0, cO.d)(yO)
        },
        ny = () => {
          var OO;
          FO || (0, BO.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${sO}:${lO}`
          }), null === (OO = AO.current) || void 0 === OO || OO.skip()
        },
        dy = aO || PO,
        By = "arrive" === lO || "wait" === lO || "charge" === lO,
        Hy = "charge" === lO || "reveal" === lO || "card" === lO || "wait" === lO && dy,
        Qy = {
          "--gift-tier": YO[ZO]
        };
      return (0, UO.jsx)(QO.e, {
        className: "GiftOpeningScreen",
        close: "done" === lO ? SO : Hy ? ny : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, UO.jsxs)("div", {
          className: zO()("GiftOpening", `GiftOpeningTier${ZO}`, `GiftOpeningPhase_${lO}`, {
            GiftOpeningDrawn: aO
          }),
          style: Qy,
          ref: eO.shake,
          children: [(0, UO.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, UO.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, UO.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, UO.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: eO.beam
            }), (0, UO.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: eO.character,
              children: [(0, UO.jsx)(kO.Suspense, {
                fallback: null,
                children: (0, UO.jsx)(gO.b, {
                  ref: WO,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: By ? null : HO.d.store.yaw,
                  onReady: () => {
                    var OO, yO;
                    null === (OO = WO.current) || void 0 === OO || OO.resetCamera(), null === (yO = WO.current) || void 0 === yO || yO.setAllCosmetics(oO.cosmetics)
                  },
                  onDrawn: () => {
                    CO(!0)
                  }
                })
              }), !By && !aO && (0, UO.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, UO.jsx)(wO.d, {
                  cosmetics: oO.cosmetics
                })
              }), oO.badge && (0, UO.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === oO.badge ? (0, UO.jsx)(tO.d, {}) : (0, UO.jsx)(VO.c, {
                  name: "bolt"
                })
              })]
            }), (0, UO.jsx)(KO, {
              wrap: GO,
              className: zO()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === lO
              }),
              rootRef: eO.box,
              bodyRef: eO.body,
              lidRef: eO.lid,
              seamRef: eO.seam
            }), (0, UO.jsx)("div", {
              className: "GiftOpeningRing",
              ref: eO.ring
            })]
          }), (0, UO.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: eO.canvas
          }), (0, UO.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: eO.flash
          }), By && (0, UO.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, UO.jsx)("div", {
              className: "SmallTextBold",
              children: EO("giftOpening:sentYou", {
                name: RO.senderName
              })
            }), (0, UO.jsx)(JO, {
              gift: RO
            })]
          }), "wait" === lO && dy && (0, UO.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: EO("giftOpening:tapToOpen")
          }), (0, UO.jsx)(vO, {
            gift: RO,
            shown: "card" === lO || "done" === lO
          }), "done" !== lO && (0, UO.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": EO("giftOpening:tapToOpen"),
            onClick: () => {
              var OO;
              ("wait" !== lO || dy) && (null === (OO = AO.current) || void 0 === OO || OO.tap())
            }
          }), Hy && (0, UO.jsxs)(hO.g, {
            className: "GiftOpeningSkip",
            onClick: ny,
            children: [EO("giftOpening:skip"), " ", (0, UO.jsx)(VO.c, {
              name: "arrow-right"
            })]
          }), "done" === lO && (0, UO.jsx)(pO, {
            gift: RO,
            preview: FO,
            analyticsValue: sO,
            onReplay: () => {
              XO(NO + 1)
            },
            onClose: SO
          })]
        })
      })
    }
  },
  38235: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => zO
    });
    const kO = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      LO = {
        ...kO,
        radius: 33,
        target: [0, 3.9, 0]
      },
      zO = {
        player: kO,
        store: LO,
        showcase: {
          ...LO,
          target: [0, 1.9, 0]
        }
      }
  },
  37513: (OO, yO, EO) => {
    EO.d(yO, {
      d: () => LO
    });
    var kO = EO(3154);

    function LO(OO) {
      return OO === (0, kO.h)().vx ? (0, kO.h)().Nx : OO
    }
  },
  37505: (OO, yO, EO) => {
    EO.r(yO), EO.d(yO, {
      soundManager: () => JO,
      soundVolumes: () => GO
    });
    var kO = EO(12277),
      LO = EO(809),
      zO = EO(7338),
      nO = EO(12273),
      dO = EO(37510),
      BO = EO(37571),
      HO = EO(37513),
      QO = EO(412),
      hO = EO.n(QO),
      VO = EO(3154),
      tO = EO(37566),
      gO = EO(24),
      wO = EO(21),
      bO = EO(37517),
      DO = EO(37520),
      UO = EO(37528),
      RO = EO(37535),
      KO = EO(37546),
      cO = EO(37552),
      FO = EO(37559);
    const fO = new Set(["note"]),
      GO = {
        gunHeadshot: .96,
        bulletShellBounce: .18,
        firstPersonReload: .24,
        thirdPersonReload: .08,
        gunShot: .4
      };
    const ZO = {
      stop: () => ZO,
      fade: () => ZO,
      rate: () => ZO,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => ZO,
      setPannerAttr: () => ZO,
      setPosition: () => ZO,
      setMuffle: () => ZO
    };
    class vO {
      constructor(OO, yO) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new BO.i, this._volumeMultiplier.setMultiplierType("globalVolume", yO), this._howl = (0, dO.countDecodesAs)(new zO.Howl({
          src: [...(0, kO.x)(OO).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let OO = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const yO = this._howl.play(nO.e);
        OO && this._howl.loop(!0, yO);
        let EO = 1;
        (0, nO.g)(this._howl, this._volumeMultiplier.getTotalMultipliedVal(), yO);
        const kO = {
          stop: () => {
            var OO;
            return null === (OO = this.liveHowl()) || void 0 === OO || OO.stop(yO), kO
          },
          fade: (OO, EO, LO) => {
            var zO;
            return null === (zO = this.liveHowl()) || void 0 === zO || zO.fade(OO, EO, LO, yO), kO
          },
          rate: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.rate(OO, yO), kO
          },
          stopsAtOnce: () => this._howl.playing(yO) && !this._howl._playLock,
          isAlive: () => {
            const OO = this._howl._soundById(yO);
            return !this._loadFailed && !!OO && !OO._ended
          },
          getDurationMs: () => this._howl._soundById(yO) ? 1e3 * this._howl.duration(yO) / this._howl.rate(yO) : 0,
          getVolume: () => EO * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => EO,
          setRelativeVolume: OO => {
            if (OO > 1) throw new Error("Volume should be <= 1");
            EO = wO.e.get("soundOnFromAd") ? OO : 0;
            const LO = this.liveHowl();
            return LO && (0, nO.g)(LO, Math.min(1, EO * this._volumeMultiplier.getTotalMultipliedVal()), yO), kO
          },
          setPannerAttr: OO => {
            let {
              coneInnerAngle: EO,
              coneOuterAngle: LO = 360,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            } = OO;
            return this._setPannerAttr({
              id: yO,
              coneInnerAngle: EO,
              coneOuterAngle: LO,
              coneOuterGain: zO,
              distanceModel: nO,
              maxDistance: dO,
              panningModel: BO,
              refDistance: HO,
              rolloffFactor: QO
            }), kO
          },
          setPosition: OO => {
            var EO;
            return null === (EO = this.liveHowl()) || void 0 === EO || EO.pos(OO[2], OO[1], OO[0], yO), kO
          },
          setMuffle: OO => {
            const EO = this.liveHowl();
            return EO && (0, FO.b)(EO, yO, OO), kO
          }
        };
        return kO
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, nO.i)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(OO) {
        this._volumeMultiplier.setMultiplierType("globalVolume", OO), this._howl.volume(OO)
      }
      _setPannerAttr(OO) {
        let {
          id: yO,
          coneInnerAngle: EO = 360,
          coneOuterAngle: kO = 360,
          coneOuterGain: LO = 0,
          distanceModel: zO = "inverse",
          maxDistance: nO = 1e3,
          panningModel: dO = "HRTF",
          refDistance: BO = tO.e,
          rolloffFactor: HO = 1
        } = OO;
        const QO = this.liveHowl();
        if (null === QO) return;
        QO.pannerAttr({
          coneOuterAngle: kO
        }, yO);
        const hO = {
          coneInnerAngle: EO,
          coneOuterAngle: kO,
          coneOuterGain: LO,
          distanceModel: zO,
          maxDistance: nO,
          panningModel: dO,
          refDistance: BO,
          rolloffFactor: HO
        };
        QO.pannerAttr(hO, yO)
      }
    }
    const JO = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new bO.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, gO.l.subscribe("appManagerUpdated|soundVolume", (OO => {
          const yO = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const EO of yO) EO.setGlobalVolume(OO)
        }))
      }
      play(OO, yO) {
        var EO;
        let zO, nO = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (EO = (0, VO.h)()) || void 0 === EO ? void 0 : EO.Nx,
          dO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : tO.b,
          BO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tO.e,
          QO = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var gO;
        (0, VO.h)() ? zO = !!Array.isArray(nO) || (0, HO.d)(nO) !== (null === (gO = (0, VO.h)()) || void 0 === gO ? void 0 : gO.Nx): zO = !1;
        const wO = (0, kO.n)(OO),
          DO = this.loadSound(zO ? this.spatialSounds : this.stereoSounds, OO);
        if (!zO) {
          const OO = DO.play(QO);
          return OO.setRelativeVolume(yO), OO
        }
        const UO = (0, VO.h)(),
          RO = Array.isArray(nO) ? nO : UO.WG.oR(nO),
          KO = UO.WG.oR(UO.Nx);
        if (!RO || hO().sqrDist(RO, KO) > dO * dO) return ZO;
        let FO;
        if (!QO) {
          if (!this.spatialVoices.admit({
              group: fO.has(wO) ? null : (0, bO.i)(OO),
              loudness: (0, bO.f)(yO, hO().qB(RO, KO), BO),
              startMs: performance.now(),
              getDurationMs: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.getDurationMs()) && void 0 !== OO ? OO : 0
              },
              isAlive: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.isAlive()) && void 0 !== OO && OO
              },
              canStop: () => {
                var OO, yO;
                return null !== (OO = null === (yO = FO) || void 0 === yO ? void 0 : yO.stopsAtOnce()) && void 0 !== OO && OO
              },
              stop: () => {
                var OO;
                null === (OO = FO) || void 0 === OO || OO.stop()
              }
            })) return ZO
        }
        return FO = DO.play(QO), FO.setRelativeVolume(yO), FO.setPannerAttr({
          refDistance: BO
        }), FO.setPosition([RO[0], RO[1] + LO.i.Ot * LO.i.playerEyeToHeightRatio, RO[2]]), !QO && (0, cO.g)() && (0, cO.e)(wO, OO, RO[0] - KO[0], RO[2] - KO[2]), FO
      }
      preload(OO) {
        const yO = (0, kO.r)(OO) ? [OO] : (0, kO.y)(OO);
        if (0 === yO.length) throw new Error(`Invalid sound name ${OO} (no sound has it or starts with it)`);
        for (const EO of yO) this.loadSound(this.stereoSounds, EO)
      }
      preloadAtIdle(OO) {
        let yO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO.c;
        const EO = OO.filter((OO => !this.idlePreloads.has(OO)));
        for (const LO of EO) this.idlePreloads.add(LO);
        const kO = this.idlePreloadGeneration;
        (0, UO.d)(EO, {
          ...yO,
          xy: () => kO !== this.idlePreloadGeneration,
          fetchFile: OO => {
            this.idlePreloads.delete(OO);
            try {
              return this.preload(OO), Promise.resolve()
            } catch (yO) {
              return Promise.reject(yO)
            }
          }
        })
      }
      loadSound(OO, yO) {
        const EO = OO[yO];
        if (EO) return EO;
        const LO = this.makeSound(OO, yO);
        for (const nO of null !== (zO = (0, kO.t)(yO)) && void 0 !== zO ? zO : []) {
          var zO;
          OO[nO] || this.makeSound(OO, nO)
        }
        return LO
      }
      makeSound(OO, yO) {
        (0, RO.g)(yO);
        const EO = new vO(yO, wO.e.get("soundVolume"));
        return OO[yO] = EO, EO
      }
      freeSoundsAfterGame() {
        (0, KO.c)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const OO of [this.stereoSounds, this.spatialSounds])
          for (const [yO, EO] of Object.entries(OO)) !DO.b.has((0, kO.n)(yO)) && EO.loaded() && (EO.unloadOnceIdle(), delete OO[yO])
      }
    }
  }
};
Object.freeze(modules);
for (const OO in modules) Object.freeze(modules[OO]);