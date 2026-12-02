export const id = 243;
export const ids = [243];
export const modules = {
  39230: (UU, oU, yU) => {
    yU.r(oU), yU.d(oU, {
      GiftOpening: () => Vo
    });
    var qU = yU(68),
      RU = yU(1350),
      DU = yU.n(RU),
      VU = yU(1440),
      kU = yU(21),
      MU = yU(1833),
      ZU = yU(36501),
      nU = yU(5897),
      TU = yU(1799),
      hU = yU(1721),
      PU = yU(3711),
      pU = yU(4104),
      mU = yU(3673),
      CU = yU(1369),
      wU = yU(4977),
      KU = yU(1548);
    const FU = {
      festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
      sweater: "\u2744"
    };

    function eU(UU) {
      let {
        wrap: oU,
        className: yU,
        rootRef: qU,
        bodyRef: RU,
        lidRef: VU,
        seamRef: kU
      } = UU;
      const MU = FU[oU];
      return (0, KU.jsxs)("div", {
        className: DU()("GiftBox", `GiftBoxWrap_${oU}`, yU),
        ref: qU,
        children: [(0, KU.jsx)("div", {
          className: "GiftBoxPlinth"
        }), (0, KU.jsxs)("div", {
          className: "GiftBoxBody",
          ref: RU,
          children: [(0, KU.jsxs)("div", {
            className: "GiftBoxCube",
            children: [(0, KU.jsxs)("div", {
              className: "GiftBoxFace GiftBoxFront",
              children: [MU && (0, KU.jsx)("span", {
                className: "GiftBoxPrint",
                children: MU
              }), "blocks" === oU && (0, KU.jsxs)("svg", {
                className: "GiftBoxCracks",
                viewBox: "0 0 100 80",
                "aria-hidden": !0,
                children: [(0, KU.jsx)("polyline", {
                  points: "50,0 44,18 56,30 47,48 58,62 52,80"
                }), (0, KU.jsx)("polyline", {
                  points: "44,18 24,26 14,44"
                }), (0, KU.jsx)("polyline", {
                  points: "56,30 78,36 90,58"
                })]
              })]
            }), (0, KU.jsx)("div", {
              className: "GiftBoxFace GiftBoxSide"
            }), (0, KU.jsxs)("div", {
              className: "GiftBoxLid",
              ref: VU,
              children: [(0, KU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidFront"
              }), (0, KU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidSide"
              }), (0, KU.jsx)("div", {
                className: "GiftBoxFace GiftBoxLidTop"
              }), (0, KU.jsxs)("div", {
                className: "GiftBoxBow",
                children: [(0, KU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowLeft"
                }), (0, KU.jsx)("div", {
                  className: "GiftBoxBowLoop GiftBoxBowRight"
                }), (0, KU.jsx)("div", {
                  className: "GiftBoxBowKnot"
                })]
              })]
            })]
          }), (0, KU.jsx)("div", {
            className: "GiftBoxSeam",
            ref: kU
          })]
        })]
      })
    }
    var lU = yU(5637),
      sU = yU(4834),
      rU = yU(3521);

    function aU(UU, oU) {
      const [yU] = oU.cosmeticPacks;
      return void 0 !== yU ? (0, rU.g)(yU) : oU.superDays > 0 ? UU("paymentHistory:superRankDays", {
        count: oU.superDays
      }) : oU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
        count: oU.hyperDays
      }) : UU("paymentHistory:premiumCurrency", {
        count: oU.premiumCurrency
      })
    }

    function OU(UU) {
      var oU, yU;
      const {
        t: qU
      } = (0, VU.J)(), RU = sU.k.find((oU => oU.id === UU.message));
      return {
        message: void 0 === RU ? null : qU(RU.key, {
          name: UU.recipientName,
          level: null !== (oU = UU.senderLevel) && void 0 !== oU ? oU : 1,
          tier: null !== (yU = UU.tierLabel) && void 0 !== yU ? yU : ""
        }),
        level: null === UU.senderLevel || "levelFlex" === (null === RU || void 0 === RU ? void 0 : RU.kind) ? null : qU("giftOpening:gifterLevel", {
          level: UU.senderLevel
        })
      }
    }

    function JU(UU) {
      let {
        gift: oU,
        shown: yU
      } = UU;
      const {
        t: qU
      } = (0, VU.J)(), {
        message: RU,
        level: kU
      } = OU(oU);
      return (0, KU.jsxs)("div", {
        className: DU()("GiftOpeningCard", {
          GiftOpeningCardShown: yU
        }),
        children: [(0, KU.jsx)("div", {
          className: "GiftOpeningItem SmallTextBold",
          children: aU(qU, oU.items)
        }), null !== RU && (0, KU.jsx)("div", {
          className: "GiftOpeningCardMessage SmallTextLight",
          children: RU
        }), (0, KU.jsxs)("div", {
          className: "GiftOpeningFrom SmallTextLight",
          children: [oU.senderName, null !== kU && ` \xb7 ${kU}`]
        })]
      })
    }

    function GU(UU) {
      let {
        gift: oU
      } = UU;
      const {
        message: yU,
        level: qU
      } = OU(oU);
      return (0, KU.jsxs)(KU.Fragment, {
        children: [null !== yU && (0, KU.jsx)("div", {
          className: "GiftOpeningIntroMessage SmallTextLight",
          children: `"${yU}"`
        }), null !== qU && (0, KU.jsx)("div", {
          className: "GiftOpeningIntroLevel SmallTextBold",
          children: qU
        })]
      })
    }

    function YU(UU) {
      let {
        gift: oU,
        preview: yU,
        analyticsValue: qU,
        onReplay: RU,
        onClose: DU
      } = UU;
      const {
        t: ZU
      } = (0, VU.J)(), {
        gameState: nU
      } = (0, kU.q)(["gameState"]), PU = !yU && oU.items.cosmeticPacks.length > 0 && !(0, kU.h)(nU);
      return (0, KU.jsxs)("div", {
        className: "GiftOpeningButtons",
        children: [yU && (0, KU.jsxs)(TU.e, {
          className: "GiftOpeningButton",
          touchPressOn: "pointerup",
          onClick: RU,
          children: [(0, KU.jsx)(hU.c, {
            name: "rotate-right"
          }), " ", ZU("giftOpening:replay")]
        }), PU && (0, KU.jsx)(TU.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !0,
          touchPressOn: "pointerup",
          onClick: () => {
            (0, MU.reportAnalyticsClick)({
              id: "gift.open_customise",
              value: qU
            }), (0, rU.m)(), DU()
          },
          children: ZU("general:customize")
        }), (0, KU.jsx)(TU.e, {
          className: "GiftOpeningButton",
          padDefaultFocus: !PU,
          touchPressOn: "pointerup",
          onClick: DU,
          children: ZU(yU ? "giftOpening:back" : "giftOpening:done")
        })]
      })
    }
    var QU = yU(39235);
    const AU = {
        1: "harp_pling",
        2: "exp_levelup",
        3: "trumpetFlare"
      },
      HU = {
        wobble: "chestClose",
        pop: "chestOpen",
        sparkle: "exp_collect"
      },
      bU = {
        wobble: .55,
        pop: .8,
        sparkle: .4,
        sting: .7
      };

    function xU(UU, oU) {
      return "sting" === UU ? AU[oU] : HU[UU]
    }

    function NU(UU, oU) {
      let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
      try {
        QU.b.play(xU(UU, oU), bU[UU]).rate(Math.pow(2, 2 * yU / 12))
      } catch (qU) {
        console.warn("[gift-opening] a sound failed to play", qU)
      }
    }
    const zU = "cubic-bezier(0.22, 1, 0.36, 1)";
    class vU {
      constructor(UU, oU) {
        this.parts = UU, this.options = oU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
      }
      setPhase(UU) {
        this.phase = UU, this.options.onPhase(UU)
      }
      at(UU, oU) {
        this.timers.push(setTimeout(oU, UU))
      }
      animate(UU, oU, yU) {
        this.animations.push(UU.animate(oU, {
          fill: "forwards",
          ...yU
        }))
      }
      markOpened() {
        this.opened || (this.opened = !0, this.options.onOpened())
      }
      arrive() {
        const {
          timeline: UU,
          reducedMotion: oU
        } = this.options, yU = oU ? [{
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
        this.animate(this.parts.body, yU, {
          duration: oU ? 200 : UU.arriveMs,
          fill: "none"
        }), this.at(oU ? 200 : UU.arriveMs, (() => {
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
        }), NU("sting", this.options.tier), this.at(300, (() => {
          this.setPhase("done")
        }))
      }
      charge() {
        const {
          timeline: UU,
          tier: oU,
          fx: yU
        } = this.options;
        this.setPhase("charge");
        const qU = UU.wobbles,
          RU = UU.burstAt,
          DU = (UU.chargeMs - 80) / qU.length,
          VU = [{
            transform: "none",
            offset: 0
          }, {
            transform: "scale(1.06, 0.92)",
            offset: 80 / RU
          }];
        qU.forEach(((UU, yU) => {
          const qU = 80 + yU * DU;
          VU.push({
            transform: `rotate(${UU}deg) translateX(${.3*UU}px)`,
            offset: (qU + .3 * DU) / RU
          }), VU.push({
            transform: `rotate(${-UU}deg) translateX(${.3*-UU}px)`,
            offset: (qU + .75 * DU) / RU
          }), this.at(qU, (() => {
            NU("wobble", oU, yU)
          }))
        })), VU.push({
          transform: "rotate(0deg)",
          offset: UU.chargeMs / RU
        }), VU.push({
          transform: "scale(1.12, 0.84)",
          offset: (UU.chargeMs + 40) / RU
        }), VU.push({
          transform: "scale(1.12, 0.84)",
          offset: 1
        }), this.animate(this.parts.body, VU, {
          duration: RU
        });
        const kU = [{
          opacity: 0,
          transform: "translate(-50%, -50%) scale(0.6)"
        }];
        qU.forEach(((UU, oU) => {
          const yU = (oU + 1) / (qU.length + .5);
          kU.push({
            opacity: yU,
            transform: `translate(-50%, -50%) scale(${.7+.5*yU})`,
            offset: (80 + (oU + 1) * DU) / RU
          })
        })), kU.push({
          opacity: 1,
          transform: "translate(-50%, -50%) scale(1.3)"
        }), this.animate(this.parts.seam, kU, {
          duration: RU,
          easing: "linear"
        });
        const MU = this.parts.box.querySelector(".GiftBoxCracks");
        MU && this.animate(MU, [{
          opacity: 0
        }, {
          opacity: 1
        }], {
          duration: RU,
          easing: "steps(3, end)"
        });
        const {
          x: ZU,
          y: nU
        } = this.boxCentre();
        null === yU || void 0 === yU || yU.charge(ZU, nU, UU.chargeMs), this.at(RU, (() => {
          this.burst(RU)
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
          timeline: oU,
          tier: yU,
          fx: qU
        } = this.options;
        if (this.popped) return;
        this.popped = !0, this.markOpened();
        const RU = oU => Math.max(0, oU - UU),
          DU = {
            duration: 620,
            easing: zU
          };
        this.animate(this.parts.lid, [{
          transform: "translateY(-0.36em)"
        }, {
          transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
          offset: .55
        }, {
          transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
        }], DU);
        for (const ZU of this.parts.lid.querySelectorAll(":scope > *")) this.animate(ZU, [{
          opacity: 1
        }, {
          opacity: 1,
          offset: .55
        }, {
          opacity: 0
        }], DU);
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
            easing: zU
          }), oU.flashAlpha > 0 && this.animate(this.parts.flash, [{
            opacity: 0
          }, {
            opacity: oU.flashAlpha,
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
            easing: zU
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
            easing: zU
          }), oU.kickPx > 0) {
          const UU = oU.kickPx;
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
        NU("pop", yU), NU("sparkle", yU, 2);
        const {
          x: VU,
          y: kU,
          floorY: MU
        } = this.boxCentre();
        null === qU || void 0 === qU || qU.burst(VU, kU, oU.burstParticles, MU), this.at(RU(oU.revealAt), (() => {
          this.reveal()
        })), this.at(RU(oU.cardAt), (() => {
          this.setPhase("card")
        })), this.at(RU(oU.buttonsAt), (() => {
          this.setPhase("done")
        }))
      }
      reveal() {
        const {
          timeline: UU,
          tier: oU,
          fx: yU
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
          easing: zU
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
        }), NU("sting", oU), null === yU || void 0 === yU || yU.linger(this.boxCentre().x, UU.buttonsAt - UU.revealAt + 1500, UU.rain)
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
    const tU = {
      2: 500,
      3: 1200
    };
    const gU = {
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

    function LU(UU) {
      const oU = gU[UU];
      return {
        ...oU,
        burstAt: oU.chargeMs + oU.hitStopMs
      }
    }
    const IU = {
      1: "#5ab8ff",
      2: "#b673ff",
      3: "#ffc83d"
    };

    function BU(UU, oU, yU) {
      const qU = document.createElement("canvas"),
        RU = Math.ceil(UU * oU);
      qU.width = RU, qU.height = RU;
      const DU = qU.getContext("2d");
      return DU && yU(DU, RU), {
        image: qU
      }
    }

    function jU(UU, oU) {
      return BU(16, oU, ((oU, yU) => {
        oU.fillStyle = UU, oU.fillRect(.3 * yU, 0, .4 * yU, yU)
      }))
    }

    function SU(UU, oU, yU) {
      return BU(14, yU, ((yU, qU) => {
        yU.fillStyle = oU, yU.fillRect(0, 0, qU, qU), yU.fillStyle = UU, yU.fillRect(0, 0, qU, .35 * qU)
      }))
    }

    function dU(UU, oU) {
      return BU(18, oU, ((oU, yU) => {
        oU.fillStyle = UU, oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.85 * yU, .55 * yU), oU.lineTo(yU / 2, yU), oU.lineTo(.2 * yU, .45 * yU), oU.closePath(), oU.fill(), oU.fillStyle = "rgba(255,255,255,0.55)", oU.beginPath(), oU.moveTo(yU / 2, 0), oU.lineTo(.6 * yU, .5 * yU), oU.lineTo(.2 * yU, .45 * yU), oU.closePath(), oU.fill()
      }))
    }

    function uU(UU, oU) {
      return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, oU, ((oU, yU) => {
        const qU = yU / 2;
        oU.fillStyle = UU, oU.beginPath();
        for (let UU = 0; UU < 10; UU++) {
          const yU = UU % 2 === 0 ? qU : .45 * qU,
            RU = -Math.PI / 2 + UU * Math.PI / 5;
          oU.lineTo(qU + Math.cos(RU) * yU, qU + Math.sin(RU) * yU)
        }
        oU.closePath(), oU.fill()
      }))
    }

    function XU(UU, oU) {
      return BU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, oU, ((oU, yU) => {
        const qU = oU.createRadialGradient(yU / 2, yU / 2, 0, yU / 2, yU / 2, yU / 2);
        qU.addColorStop(0, "rgba(255,255,255,1)"), qU.addColorStop(.25, UU), qU.addColorStop(1, "rgba(0,0,0,0)"), oU.fillStyle = qU, oU.fillRect(0, 0, yU, yU)
      }))
    }
    const EU = {
      classic: UU => [jU("#e63946", UU), jU("#ffffff", UU), jU("#ffd166", UU), jU("#2a9d8f", UU), uU("#ffd166", UU, 14)],
      blocks: UU => [SU("#6abe30", "#8a5a33", UU), SU("#8a5a33", "#6d4426", UU), SU("#9da3a6", "#7b8083", UU), SU("#7ff3f0", "#3fb7c0", UU)],
      gems: UU => [dU("#b673ff", UU), dU("#ff7ad9", UU), dU("#6fe0ff", UU), dU("#ffffff", UU)],
      stars: UU => [uU("#fff6b0", UU), uU("#ffffff", UU, 14), uU("#9fd0ff", UU, 12), XU("#9fd0ff", UU, 16)],
      legend: UU => [jU("#ffc83d", UU), jU("#ff5d8f", UU), jU("#5ab8ff", UU), jU("#7cf29a", UU), uU("#ffc83d", UU), uU("#fff4c2", UU, 14)],
      sweater: UU => [XU("#ffffff", UU, 18), XU("#dff3ff", UU, 12), uU("#ffffff", UU, 12)],
      festive: UU => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((oU => function(UU, oU) {
        return BU(26, oU, ((oU, yU) => {
          oU.font = `${Math.round(.8*yU)}px sans-serif`, oU.textAlign = "center", oU.textBaseline = "middle", oU.fillText(UU, yU / 2, yU / 2 + .05 * yU)
        }))
      }(oU, UU)))
    };
    const WU = {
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

    function cU(UU) {
      let [oU, yU] = UU;
      return oU + Math.random() * (yU - oU)
    }

    function iU(UU) {
      return UU[Math.floor(Math.random() * UU.length)]
    }
    class fU {
      constructor(UU, oU) {
        var yU, qU, RU;
        this.canvas = UU, this.options = oU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = [], this.NT = UU => {
          const oU = Math.min(UU - this.lastAt, 50);
          this.lastAt = UU, this.spawnLingering(oU), this.step(oU), this.draw();
          const yU = UU < this.embersUntil || UU < this.rainUntil;
          this.frame = this.particles.length > 0 || yU ? requestAnimationFrame(this.NT) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
        }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, oU.phone ? 1.5 : 2), this.sprites = (yU = oU.wrap, qU = IU[oU.tier], RU = this.scale, {
          burst: EU[yU](RU),
          spark: XU(qU, RU),
          rain: [uU("#ffc83d", RU, 16), jU("#ffc83d", RU), jU("#fff1b8", RU)]
        }), this.resize()
      }
      resize() {
        const {
          clientWidth: UU,
          clientHeight: oU
        } = this.canvas;
        this.canvas.width = Math.round(UU * this.scale), this.canvas.height = Math.round(oU * this.scale)
      }
      count(UU) {
        return Math.round(this.options.phone ? UU / 2 : UU)
      }
      add(UU) {
        this.particles.push({
          motion: "fall",
          xI: 0,
          vy: 0,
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
      charge(UU, oU, yU) {
        for (let qU = 0; qU < this.count(18 + 8 * this.options.tier); qU++) {
          const qU = Math.random() * Math.PI * 2,
            RU = cU([120, 240]);
          this.add({
            sprite: this.sprites.spark,
            motion: "converge",
            x: UU,
            y: oU,
            fromX: UU + Math.cos(qU) * RU,
            fromY: oU + Math.sin(qU) * RU,
            size: cU([.5, 1]),
            lifeMs: yU * cU([.55, 1]),
            additive: !0
          })
        }
      }
      burst(UU, oU, yU, qU) {
        const RU = WU[this.options.wrap];
        for (let DU = 0; DU < this.count(yU); DU++) {
          const yU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
            DU = cU(RU.speed);
          this.add({
            sprite: iU(this.sprites.burst),
            x: UU + 30 * (Math.random() - .5),
            y: oU,
            xI: Math.cos(yU) * DU,
            vy: Math.sin(yU) * DU,
            gravity: RU.gravity,
            drag: RU.drag,
            spin: 14 * (Math.random() - .5),
            flutterSpeed: RU.flutter ? cU([8, 16]) : 0,
            size: cU([.7, 1.15]),
            lifeMs: cU(RU.lifeMs),
            floorY: RU.bounce ? qU : 1 / 0
          })
        }
        for (let DU = 0; DU < this.count(16 + 8 * this.options.tier); DU++) {
          const yU = Math.random() * Math.PI * 2,
            qU = cU([300, 900]);
          this.add({
            sprite: this.sprites.spark,
            x: UU,
            y: oU,
            xI: Math.cos(yU) * qU,
            vy: Math.sin(yU) * qU,
            gravity: 200,
            drag: .05,
            size: cU([.4, .9]),
            lifeMs: cU([350, 700]),
            additive: !0
          })
        }
      }
      linger(UU, oU, yU) {
        const qU = performance.now();
        this.embersX = UU, this.embersUntil = qU + oU, this.rainUntil = yU ? qU + Math.min(oU, 1800) : 0, this.wake()
      }
      spawnLingering(UU) {
        const {
          clientWidth: oU,
          clientHeight: yU
        } = this.canvas, qU = performance.now(), RU = (qU < this.embersUntil ? this.count(14) : 0) + (qU < this.rainUntil ? this.count(50) : 0);
        for (this.spawnCarry += RU * UU / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, qU < this.rainUntil && Math.random() < .75 ? this.add({
          sprite: iU(this.sprites.rain),
          x: Math.random() * oU,
          y: -20,
          xI: 60 * (Math.random() - .5),
          vy: cU([160, 320]),
          gravity: 500,
          drag: .2,
          spin: 8 * (Math.random() - .5),
          flutterSpeed: cU([6, 12]),
          size: cU([.6, 1]),
          lifeMs: 2200
        }) : this.add({
          sprite: this.sprites.spark,
          motion: "float",
          x: this.embersX + (Math.random() - .5) * Math.min(oU, 420),
          y: yU * cU([.55, .8]),
          xI: 20 * (Math.random() - .5),
          vy: -cU([30, 70]),
          drag: .6,
          size: cU([.3, .6]),
          lifeMs: cU([1200, 2e3]),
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
        0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.NT), this.canvas.style.visibility = "visible")
      }
      step(UU) {
        const oU = UU / 1e3;
        let yU = 0;
        for (const qU of this.particles)
          if (qU.ageMs += UU, !(qU.ageMs >= qU.lifeMs)) {
            if ("converge" === qU.motion) {
              const UU = qU.ageMs / qU.lifeMs,
                oU = UU * UU * UU;
              qU.x = qU.fromX + (qU.toX - qU.fromX) * oU, qU.y = qU.fromY + (qU.toY - qU.fromY) * oU
            } else {
              const UU = Math.pow(1 - qU.drag, oU);
              qU.xI *= UU, qU.vy = qU.vy * UU + qU.gravity * oU, qU.x += qU.xI * oU, qU.y += qU.vy * oU, qU.y > qU.floorY && qU.vy > 0 && (qU.y = qU.floorY, qU.vy *= -.35, qU.xI *= .6, qU.floorY = 1 / 0)
            }
            qU.rotation += qU.spin * oU, qU.flutter += qU.flutterSpeed * oU, this.particles[yU++] = qU
          } this.particles.length = yU
      }
      draw() {
        const UU = this.context;
        if (UU) {
          UU.setTransform(1, 0, 0, 1, 0, 0), UU.clearRect(0, 0, this.canvas.width, this.canvas.height);
          for (const oU of this.particles) {
            const yU = oU.ageMs / oU.lifeMs,
              qU = "converge" === oU.motion ? .35 + .65 * yU : Math.min(1, 4 * (1 - yU)),
              RU = oU.size,
              DU = Math.cos(oU.rotation) * RU,
              VU = Math.sin(oU.rotation) * RU,
              kU = 0 === oU.flutterSpeed ? 1 : Math.cos(oU.flutter);
            UU.globalAlpha = qU, UU.globalCompositeOperation = oU.additive ? "lighter" : "source-over", UU.setTransform(DU * kU, VU * kU, -VU, DU, oU.x * this.scale, oU.y * this.scale);
            const {
              image: MU
            } = oU.sprite;
            UU.drawImage(MU, -MU.width / 2, -MU.height / 2)
          }
          UU.globalAlpha = 1, UU.globalCompositeOperation = "source-over"
        }
      }
    }
    var Uo = yU(3639),
      oo = yU(1909),
      yo = yU(1913),
      qo = yU(3439);
    var Ro = yU(4935);
    const Do = 5e3;

    function Vo(UU) {
      let {
        request: oU
      } = UU;
      const {
        t: yU
      } = (0, VU.J)(), {
        userContext: RU
      } = (0, CU.c)(), {
        gift: FU,
        preview: rU
      } = oU, {
        isTouchScreen: aU
      } = (0, kU.q)(["isTouchScreen"]), OU = function(UU) {
        var oU;
        const yU = sU.l.find((oU => oU.id === UU));
        return null !== (oU = null === yU || void 0 === yU ? void 0 : yU.id) && void 0 !== oU ? oU : "classic"
      }(FU.wrap), AU = (HU = FU.gems) >= tU[3] ? 3 : HU >= tU[2] ? 2 : 1;
      var HU;
      const bU = `${OU}:t${AU}`,
        [NU] = (0, qU.useState)((() => function(UU, oU) {
          const [yU] = UU.cosmeticPacks;
          let qU = null;
          if ((0, Uo.f)(UU) ? qU = "rank" : void 0 === yU && UU.premiumCurrency > 0 && (qU = "gems"), void 0 === yU) return {
            cosmetics: oU,
            badge: qU
          };
          const RU = (0, oo.e)(yU),
            DU = void 0 === RU ? void 0 : yo.c[RU];
          if (void 0 !== DU) return {
            cosmetics: DU.cosmetics,
            badge: qU
          };
          const VU = {
              ...oU
            },
            kU = new Set;
          for (const MU of (0, qo.f)(yU)) {
            const [UU, oU] = MU.split("|");
            kU.has(UU) || (kU.add(UU), VU[UU] = oU)
          }
          return {
            cosmetics: VU,
            badge: qU
          }
        }(FU.items, {
          ...RU.getPlayerCosmetics()
        }))),
        [zU, gU] = (0, qU.useState)("arrive"),
        [BU, jU] = (0, qU.useState)(0),
        [SU, dU] = (0, qU.useState)(!1),
        [uU, XU] = (0, qU.useState)(!1),
        [EU, WU] = (0, qU.useState)(!1),
        cU = (0, qU.useRef)(null),
        iU = (0, qU.useRef)(null),
        Vo = {
          box: (0, qU.useRef)(null),
          body: (0, qU.useRef)(null),
          lid: (0, qU.useRef)(null),
          seam: (0, qU.useRef)(null),
          character: (0, qU.useRef)(null),
          ring: (0, qU.useRef)(null),
          beam: (0, qU.useRef)(null),
          flash: (0, qU.useRef)(null),
          shake: (0, qU.useRef)(null),
          canvas: (0, qU.useRef)(null)
        };
      (0, wU.f)("paused"), (0, qU.useEffect)((() => {
        const UU = setTimeout((() => {
          WU(!0)
        }), Do);
        return () => {
          clearTimeout(UU)
        }
      }), []), (0, qU.useEffect)((() => {
        const UU = (0, Ro.d)(),
          yU = Vo.canvas.current,
          qU = yU && !UU ? new fU(yU, {
            wrap: OU,
            tier: AU,
            phone: aU
          }) : null,
          RU = () => {
            null === qU || void 0 === qU || qU.resize()
          };
        window.addEventListener("resize", RU),
          function(UU) {
            for (const oU of ["wobble", "pop", "sparkle", "sting"]) QU.b.preload(xU(oU, UU))
          }(AU), gU("arrive");
        const DU = new vU({
          box: Vo.box.current,
          body: Vo.body.current,
          lid: Vo.lid.current,
          seam: Vo.seam.current,
          character: Vo.character.current,
          ring: Vo.ring.current,
          beam: Vo.beam.current,
          flash: Vo.flash.current,
          shake: Vo.shake.current
        }, {
          tier: AU,
          timeline: LU(AU),
          reducedMotion: UU,
          fx: qU,
          onPhase: gU,
          onOpened: () => {
            var UU;
            rU || ((0, MU.reportAnalyticsClick)({
              id: "gift.open_anim",
              value: bU
            }), null === (UU = oU.onOpened) || void 0 === UU || UU.call(oU))
          }
        });
        return iU.current = DU, DU.arrive(), () => {
          window.removeEventListener("resize", RU), DU.dispose(), qU && (! function(UU) {
            if (UU.frameMs.length < 10) return;
            const oU = [...UU.frameMs].sort(((UU, oU) => UU - oU)),
              yU = {
                frames: oU.length,
                medianFps: Math.round(1e3 / Math.max(oU[Math.floor(oU.length / 2)], 1)),
                p95FrameMs: Math.round(oU[Math.floor(.95 * oU.length)])
              };
            window.giftOpeningFrames = yU, console.info("[gift-opening] frames", yU)
          }(qU), qU.stop())
        }
      }), [BU]);
      const ko = () => {
          (0, lU.e)(oU)
        },
        Mo = () => {
          var UU;
          rU || (0, MU.reportAnalyticsClick)({
            id: "gift.open_skip",
            value: `${bU}:${zU}`
          }), null === (UU = iU.current) || void 0 === UU || UU.skip()
        },
        Zo = SU || uU || EU,
        no = "arrive" === zU || "wait" === zU || "charge" === zU,
        To = "charge" === zU || "reveal" === zU || "card" === zU || "wait" === zU && Zo,
        ho = {
          "--gift-tier": IU[AU]
        };
      return (0, KU.jsx)(nU.e, {
        className: "GiftOpeningScreen",
        close: "done" === zU ? ko : To ? Mo : () => {},
        togglePointerLock: !0,
        forcePointerUnlock: !0,
        globallyUniqueKey: "giftOpening",
        closeOnPressBackground: !1,
        children: (0, KU.jsxs)("div", {
          className: DU()("GiftOpening", `GiftOpeningTier${AU}`, `GiftOpeningPhase_${zU}`, {
            GiftOpeningDrawn: SU
          }),
          style: ho,
          ref: Vo.shake,
          children: [(0, KU.jsx)("div", {
            className: "GiftOpeningBackdrop"
          }), (0, KU.jsx)("div", {
            className: "GiftOpeningRays"
          }), (0, KU.jsxs)("div", {
            className: "GiftOpeningStage",
            children: [(0, KU.jsx)("div", {
              className: "GiftOpeningBeam",
              ref: Vo.beam
            }), (0, KU.jsxs)("div", {
              className: "GiftOpeningCharacter",
              ref: Vo.character,
              children: [(0, KU.jsx)(qU.Suspense, {
                fallback: null,
                children: (0, KU.jsx)(pU.e, {
                  ref: cU,
                  framing: "store",
                  owner: "other",
                  turntableFromYaw: no ? null : ZU.b.store.yaw,
                  onNoWebGl: () => {
                    XU(!0)
                  },
                  onReady: () => {
                    var UU, oU;
                    null === (UU = cU.current) || void 0 === UU || UU.resetCamera(), null === (oU = cU.current) || void 0 === oU || oU.setAllCosmetics(NU.cosmetics)
                  },
                  onDrawn: () => {
                    dU(!0)
                  }
                })
              }), (uU || !no && !SU) && (0, KU.jsx)("div", {
                className: "GiftOpeningHead",
                children: (0, KU.jsx)(mU.b, {
                  cosmetics: NU.cosmetics
                })
              }), NU.badge && (0, KU.jsx)("div", {
                className: "GiftOpeningBadge",
                children: "gems" === NU.badge ? (0, KU.jsx)(PU.e, {}) : (0, KU.jsx)(hU.c, {
                  name: "bolt"
                })
              })]
            }), (0, KU.jsx)(eU, {
              wrap: OU,
              className: DU()("GiftOpeningBox", {
                GiftOpeningBoxIdle: "wait" === zU
              }),
              rootRef: Vo.box,
              bodyRef: Vo.body,
              lidRef: Vo.lid,
              seamRef: Vo.seam
            }), (0, KU.jsx)("div", {
              className: "GiftOpeningRing",
              ref: Vo.ring
            })]
          }), (0, KU.jsx)("canvas", {
            className: "GiftOpeningFx",
            ref: Vo.canvas
          }), (0, KU.jsx)("div", {
            className: "GiftOpeningFlash",
            ref: Vo.flash
          }), no && (0, KU.jsxs)("div", {
            className: "GiftOpeningTitle",
            children: [(0, KU.jsx)("div", {
              className: "SmallTextBold",
              children: yU("giftOpening:sentYou", {
                name: FU.senderName
              })
            }), (0, KU.jsx)(GU, {
              gift: FU
            })]
          }), "wait" === zU && Zo && (0, KU.jsx)("div", {
            className: "GiftOpeningHint SmallTextBold",
            children: yU("giftOpening:tapToOpen")
          }), (0, KU.jsx)(JU, {
            gift: FU,
            shown: "card" === zU || "done" === zU
          }), "done" !== zU && (0, KU.jsx)("button", {
            type: "button",
            className: "GiftOpeningTap",
            "data-pad-default-focus": !0,
            "aria-label": yU("giftOpening:tapToOpen"),
            onClick: () => {
              var UU;
              ("wait" !== zU || Zo) && (null === (UU = iU.current) || void 0 === UU || UU.tap())
            }
          }), To && (0, KU.jsxs)(TU.g, {
            className: "GiftOpeningSkip",
            onClick: Mo,
            children: [yU("giftOpening:skip"), " ", (0, KU.jsx)(hU.c, {
              name: "arrow-right"
            })]
          }), "done" === zU && (0, KU.jsx)(YU, {
            gift: FU,
            preview: rU,
            analyticsValue: bU,
            onReplay: () => {
              jU(BU + 1)
            },
            onClose: ko
          })]
        })
      })
    }
  },
  36505: (UU, oU, yU) => {
    yU.d(oU, {
      c: () => kU,
      d: () => RU,
      e: () => TU
    });
    var qU = yU(1913);

    function RU(UU) {
      var oU;
      return {
        ...kU.store,
        yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
      }
    }
    const DU = {
        yaw: .61 * Math.PI,
        pitch: Math.PI / 2.05,
        radius: 30,
        target: [0, 0, 0]
      },
      VU = {
        ...DU,
        radius: 33,
        target: [0, 3.9, 0]
      },
      kU = {
        player: DU,
        store: VU,
        showcase: {
          ...VU,
          target: [0, 1.9, 0]
        }
      };

    function MU(UU, oU) {
      UU instanceof Promise ? UU.then(oU).catch((UU => {
        console.error("Couldn't open the preview", UU)
      })) : oU(UU)
    }
    class ZU {
      constructor(UU) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, MU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(this.size.width, this.size.height), null !== this.view && UU.show(this.view))
        }))
      }
      show(UU) {
        var oU;
        this.view = UU, null === (oU = this.opened) || void 0 === oU || oU.show(UU)
      }
      resize(UU, oU) {
        var yU;
        this.size = {
          width: UU,
          height: oU
        }, null === (yU = this.opened) || void 0 === yU || yU.resize(UU, oU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    class nU {
      constructor(UU) {
        this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(UU).then((UU => UU.ready)), MU(UU, (UU => {
          this.closed ? UU.close() : (this.opened = UU, null !== this.size && UU.resize(...this.size))
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var UU, oU;
        return null !== (UU = null === (oU = this.opened) || void 0 === oU ? void 0 : oU.isReady()) && void 0 !== UU && UU
      }
      setCosmetic(UU, oU) {
        var yU;
        null === (yU = this.opened) || void 0 === yU || yU.setCosmetic(UU, oU)
      }
      setNametag(UU) {
        var oU;
        null === (oU = this.opened) || void 0 === oU || oU.setNametag(UU)
      }
      playEmote(UU) {
        var oU;
        null === (oU = this.opened) || void 0 === oU || oU.playEmote(UU)
      }
      setOrbit(UU) {
        var oU;
        null === (oU = this.opened) || void 0 === oU || oU.setOrbit(UU)
      }
      resetCamera() {
        var UU;
        null === (UU = this.opened) || void 0 === UU || UU.resetCamera()
      }
      async untilDrawn(UU) {
        var oU;
        await this.ready, await (null === (oU = this.opened) || void 0 === oU ? void 0 : oU.untilDrawn(UU))
      }
      resize() {
        for (var UU, oU = arguments.length, yU = new Array(oU), qU = 0; qU < oU; qU++) yU[qU] = arguments[qU];
        this.size = yU, null === (UU = this.opened) || void 0 === UU || UU.resize(...yU)
      }
      close() {
        var UU;
        this.closed = !0, null === (UU = this.opened) || void 0 === UU || UU.close(), this.opened = null
      }
    }
    const TU = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(UU) {
        this.host = UU
      }
      setDefaultHost(UU) {
        this.makeDefault = UU
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(UU) {
        return new ZU(this.current().openMob(UU))
      }
      openPet(UU) {
        return new ZU(this.current().openPet(UU))
      }
      openMobLineup(UU) {
        return new ZU(this.current().openMobLineup(UU))
      }
      sharesCharacter() {
        return !0 === this.current().sharesCharacter
      }
      openCharacter(UU, oU) {
        return new nU(this.current().openCharacter(UU, oU))
      }
    }
  },
  36501: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => qU.c,
      d: () => qU.d,
      f: () => qU.e
    });
    var qU = yU(36505);
    class RU {
      constructor(UU) {
        this.load = UU, this.loaded = null, this.loading = null
      }
      run(UU) {
        return null !== this.loaded ? UU(this.loaded) : (this.loading ??= this.load().then((UU => (this.loaded = UU, UU)), (UU => {
          throw this.loading = null, UU
        })), this.loading.then(UU))
      }
    }
    class DU {
      constructor() {
        this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), yU.e(302), yU.e(318), yU.e(321), yU.e(97), yU.e(280), yU.e(120), yU.e(292), yU.e(222), yU.e(138), yU.e(96), yU.e(185)]).then((() => yU(44437))))), this.characterScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(176), yU.e(286), yU.e(302), yU.e(318), yU.e(321), yU.e(97), yU.e(239), yU.e(280), yU.e(120), yU.e(292), yU.e(222), yU.e(138), yU.e(267), yU.e(96), yU.e(303), yU.e(184)]).then((() => yU(44542)))))
      }
      openMob(UU) {
        return this.mobScene.run((oU => oU.openMobPreview(UU)))
      }
      openPet(UU) {
        return this.mobScene.run((oU => oU.openPetPreview(UU)))
      }
      openMobLineup(UU) {
        return this.mobScene.run((oU => oU.openMobLineupPreview(UU)))
      }
      openCharacter(UU, oU) {
        return this.characterScene.run((yU => yU.openCharacterPreview(UU, oU)))
      }
    }
    qU.e.setDefaultHost((() => new DU))
  },
  39265: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => DU,
      c: () => ZU,
      g: () => VU,
      k: () => kU
    });
    var qU = yU(734),
      RU = yU(2794);

    function DU(UU) {
      return UU === (0, RU.g)().FW ? (0, RU.g)().zW : UU
    }

    function VU(UU, oU) {
      const yU = DU(oU);
      return String(yU) === String(UU.zW) ? UU.zW : yU
    }

    function kU(UU) {
      return !(0, qU.P)(UU) && DU(UU) === (0, RU.g)().zW
    }
    const MU = "gravity";

    function ZU() {
      return (0, RU.g)().physics[MU][1]
    }
  },
  39235: (UU, oU, yU) => {
    yU.d(oU, {
      b: () => OU
    });
    var qU = yU(39243),
      RU = yU(224),
      DU = yU(6353),
      VU = yU(39252),
      kU = yU(39257),
      MU = yU(39314),
      ZU = yU(39265),
      nU = yU(422),
      TU = yU.n(nU),
      hU = yU(2794),
      PU = yU(39312),
      pU = yU(28),
      mU = yU(21),
      CU = yU(39269),
      wU = yU(39272),
      KU = yU(39280),
      FU = yU(39288),
      eU = yU(39295),
      lU = yU(39304);
    const sU = new Set(["note"]);
    const rU = {
      stop: () => rU,
      fade: () => rU,
      rate: () => rU,
      stopsAtOnce: () => !1,
      isAlive: () => !1,
      getDurationMs: () => 0,
      getVolume: () => 0,
      getRelativeVolume: () => 0,
      setRelativeVolume: () => rU,
      setPannerAttr: () => rU,
      setPosition: () => rU
    };
    class aU {
      constructor(UU) {
        this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new MU.j, this._howl = (0, kU.countDecodesAs)(new DU.Howl({
          src: [...(0, qU.v)(UU).src],
          pool: 15
        }), "sound"), this._howl.once("loaderror", (() => {
          this._loadFailed = !0
        }))
      }
      play() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        const oU = this._howl.play(VU.b);
        UU && this._howl.loop(!0, oU);
        let yU = 1;
        this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), oU);
        const qU = {
          stop: () => {
            var UU;
            return null === (UU = this.liveHowl()) || void 0 === UU || UU.stop(oU), qU
          },
          fade: (UU, yU, RU) => {
            var DU;
            return null === (DU = this.liveHowl()) || void 0 === DU || DU.fade(UU, yU, RU, oU), qU
          },
          rate: UU => {
            var yU;
            return null === (yU = this.liveHowl()) || void 0 === yU || yU.rate(UU, oU), qU
          },
          stopsAtOnce: () => this._howl.playing(oU) && !this._howl._playLock,
          isAlive: () => {
            const UU = this._howl._soundById(oU);
            return !this._loadFailed && !!UU && !UU._ended
          },
          getDurationMs: () => this._howl._soundById(oU) ? 1e3 * this._howl.duration(oU) / this._howl.rate(oU) : 0,
          getVolume: () => yU * this._volumeMultiplier.getTotalMultipliedVal(),
          getRelativeVolume: () => yU,
          setRelativeVolume: UU => {
            var RU;
            if (UU > 1) throw new Error("Volume should be <= 1");
            return yU = mU.e.get("soundOnFromAd") ? UU : 0, null === (RU = this.liveHowl()) || void 0 === RU || RU.volume(Math.min(1, yU * this._volumeMultiplier.getTotalMultipliedVal()), oU), qU
          },
          setPannerAttr: UU => {
            let {
              coneInnerAngle: yU,
              coneOuterAngle: RU = 360,
              coneOuterGain: DU,
              distanceModel: VU,
              maxDistance: kU,
              panningModel: MU,
              refDistance: ZU,
              rolloffFactor: nU
            } = UU;
            return this._setPannerAttr({
              id: oU,
              coneInnerAngle: yU,
              coneOuterAngle: RU,
              coneOuterGain: DU,
              distanceModel: VU,
              maxDistance: kU,
              panningModel: MU,
              refDistance: ZU,
              rolloffFactor: nU
            }), qU
          },
          setPosition: UU => {
            var yU;
            return null === (yU = this.liveHowl()) || void 0 === yU || yU.pos(UU[2], UU[1], UU[0], oU), qU
          }
        };
        return qU
      }
      liveHowl() {
        return this._unloaded ? null : this._howl
      }
      loaded() {
        return "loaded" === this._howl.state()
      }
      unloadOnceIdle() {
        (0, VU.c)(this._howl, (() => {
          this._unloaded = !0
        }))
      }
      setGlobalVolume(UU) {
        this._volumeMultiplier.setMultiplierType("globalVolume", UU), this._howl.volume(UU)
      }
      _setPannerAttr(UU) {
        let {
          id: oU,
          coneInnerAngle: yU = 360,
          coneOuterAngle: qU = 360,
          coneOuterGain: RU = 0,
          distanceModel: DU = "inverse",
          maxDistance: VU = 1e3,
          panningModel: kU = "HRTF",
          refDistance: MU = PU.i,
          rolloffFactor: ZU = 1
        } = UU;
        const nU = this.liveHowl();
        if (null === nU) return;
        nU.pannerAttr({
          coneOuterAngle: qU
        }, oU);
        const TU = {
          coneInnerAngle: yU,
          coneOuterAngle: qU,
          coneOuterGain: RU,
          distanceModel: DU,
          maxDistance: VU,
          panningModel: kU,
          refDistance: MU,
          rolloffFactor: ZU
        };
        nU.pannerAttr(TU, oU)
      }
    }
    const OU = new class {
      constructor() {
        this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new CU.e, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, pU.m.subscribe("appManagerUpdated|soundVolume", (UU => {
          const oU = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
          for (const yU of oU) yU.setGlobalVolume(UU)
        }))
      }
      play(UU, oU) {
        var yU;
        let DU, VU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (yU = (0, hU.g)()) || void 0 === yU ? void 0 : yU.zW,
          kU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : PU.f,
          MU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : PU.i,
          nU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        var pU;
        (0, hU.g)() ? DU = !!Array.isArray(VU) || (0, ZU.b)(VU) !== (null === (pU = (0, hU.g)()) || void 0 === pU ? void 0 : pU.zW): DU = !1;
        const mU = (0, qU.l)(UU),
          wU = this.loadSound(DU ? this.spatialSounds : this.stereoSounds, UU);
        if (!DU) {
          const UU = wU.play(nU);
          return UU.setRelativeVolume(oU), UU
        }
        const KU = (0, hU.g)(),
          FU = Array.isArray(VU) ? VU : KU.YG.SF(VU),
          eU = KU.YG.SF(KU.zW);
        if (!FU || TU().sqrDist(FU, eU) > kU * kU) return rU;
        let aU;
        if (!nU) {
          if (!this.spatialVoices.admit({
              group: sU.has(mU) ? null : (0, CU.i)(UU),
              loudness: (0, CU.h)(oU, TU().SV(FU, eU), MU),
              startMs: performance.now(),
              getDurationMs: () => {
                var UU, oU;
                return null !== (UU = null === (oU = aU) || void 0 === oU ? void 0 : oU.getDurationMs()) && void 0 !== UU ? UU : 0
              },
              isAlive: () => {
                var UU, oU;
                return null !== (UU = null === (oU = aU) || void 0 === oU ? void 0 : oU.isAlive()) && void 0 !== UU && UU
              },
              canStop: () => {
                var UU, oU;
                return null !== (UU = null === (oU = aU) || void 0 === oU ? void 0 : oU.stopsAtOnce()) && void 0 !== UU && UU
              },
              stop: () => {
                var UU;
                null === (UU = aU) || void 0 === UU || UU.stop()
              }
            })) return rU
        }
        return aU = wU.play(nU), aU.setRelativeVolume(oU), aU.setPannerAttr({
          refDistance: MU
        }), aU.setPosition([FU[0], FU[1] + RU.f.lw * RU.f.playerEyeToHeightRatio, FU[2]]), !nU && (0, lU.h)() && (0, lU.f)(mU, UU, FU[0] - eU[0], FU[2] - eU[2]), aU
      }
      preload(UU) {
        const oU = (0, qU.r)(UU) ? [UU] : (0, qU.w)(UU);
        if (0 === oU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
        for (const yU of oU) this.loadSound(this.stereoSounds, yU)
      }
      preloadAtIdle(UU) {
        let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FU.b;
        const yU = UU.filter((UU => !this.idlePreloads.has(UU)));
        for (const RU of yU) this.idlePreloads.add(RU);
        const qU = this.idlePreloadGeneration;
        (0, KU.b)(yU, {
          ...oU,
          MD: () => qU !== this.idlePreloadGeneration,
          fetchFile: UU => {
            this.idlePreloads.delete(UU);
            try {
              return this.preload(UU), Promise.resolve()
            } catch (oU) {
              return Promise.reject(oU)
            }
          }
        })
      }
      loadSound(UU, oU) {
        const yU = UU[oU];
        if (yU) return yU;
        const RU = this.makeSound(UU, oU);
        for (const VU of null !== (DU = (0, qU.u)(oU)) && void 0 !== DU ? DU : []) {
          var DU;
          UU[VU] || this.makeSound(UU, VU)
        }
        return RU
      }
      makeSound(UU, oU) {
        (0, FU.f)(oU);
        const yU = new aU(oU);
        return yU.setGlobalVolume(mU.e.get("soundVolume")), UU[oU] = yU, yU
      }
      freeSoundsAfterGame() {
        (0, eU.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
      }
      freeSounds() {
        for (const UU of [this.stereoSounds, this.spatialSounds])
          for (const [oU, yU] of Object.entries(UU)) !wU.b.has((0, qU.l)(oU)) && yU.loaded() && (yU.unloadOnceIdle(), delete UU[oU])
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);